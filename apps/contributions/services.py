"""Выгрузка заявок для ИИ и загрузка обработанного CSV в словарь."""
from django.db import transaction
from django.utils import timezone

from apps.accounts.models import UserLanguage
from apps.catalog.models import Concept, DictionaryEntry, WordExample

from . import csv_io, voting
from .models import ExportBatch, Submission, WordVote

OPEN_STATUSES = (Submission.PENDING, Submission.EXPORTED)


def _known_levels(user_ids):
    levels = {}
    for uid, lid, level in UserLanguage.objects.filter(
        user_id__in=user_ids, level__isnull=False,
    ).values_list(
        'user_id', 'language_id', 'level',
    ):
        levels.setdefault(uid, {})[lid] = level
    return levels


def export_submissions(queryset, moderator, note: str = '') -> tuple:
    """Строка CSV для ИИ. Заявки помечаются выгруженными и попадают в пакет."""
    submissions = list(queryset.select_related('author', 'target_language'))
    levels = _known_levels({s.author_id for s in submissions})

    votes = {}
    for sid, value in WordVote.objects.filter(
        submission_id__in=[s.id for s in submissions],
    ).values_list('submission_id', 'value'):
        votes.setdefault(sid, {'yes': 0, 'no': 0, 'unsure': 0})[value] += 1

    rows = []
    for s in submissions:
        tally = votes.get(s.id, {'yes': 0, 'no': 0, 'unsure': 0})
        rows.append({
            'id': s.id, 'ui_lang': s.ui_lang, 'source_word': s.source_word,
            'target_lang': s.target_language.code, 'target_word': s.target_word,
            'transcription': s.transcription, 'dialect': s.dialect,
            'script_type': s.script_type, 'note': s.note,
            'example': s.example, 'example_translation': s.example_translation,
            'votes_yes': tally['yes'], 'votes_no': tally['no'], 'votes_unsure': tally['unsure'],
            'author_is_speaker': 'yes' if voting.is_speaker(
                s.author.native_language_id, levels.get(s.author_id, {}), s.target_language_id,
            ) else 'no',
        })

    batch = None
    if submissions:
        batch = ExportBatch.objects.create(created_by=moderator, count=len(submissions), note=note)
        Submission.objects.filter(pk__in=[s.id for s in submissions]).update(
            status=Submission.EXPORTED, batch=batch,
        )
    return csv_io.export_rows(rows), batch


def existing_concepts_csv() -> str:
    rows = [
        {'id': c.id, 'meaning_en': c.meaning_en, 'category_code': c.category_code,
         'part_of_speech': c.part_of_speech}
        for c in Concept.objects.order_by('id')
    ]
    return csv_io.to_csv(['id', 'meaning_en', 'category_code', 'part_of_speech'], rows)


def known_values() -> tuple:
    """Что уже есть в базе: категории, части речи, id понятий."""
    categories = set(
        Concept.objects.exclude(category_code__isnull=True).values_list('category_code', flat=True).distinct()
    )
    parts = set(csv_io.DEFAULT_PARTS_OF_SPEECH) | {
        p.lower() for p in Concept.objects.exclude(part_of_speech__isnull=True)
        .values_list('part_of_speech', flat=True).distinct()
    }
    return categories, parts, set(Concept.objects.values_list('id', flat=True))


def parse_and_check(text: str) -> dict:
    """Разбирает ответ ИИ и сверяет строки с заявками в базе (без записи)."""
    categories, parts, concept_ids = known_values()
    parsed = csv_io.parse_enriched(
        text, allowed_pos=parts, known_categories=categories, known_concept_ids=concept_ids,
    )
    ids = [r['data']['id'] for r in parsed['rows'] if r['data']['id'] is not None]
    subs = {
        s.id: s for s in Submission.objects.filter(pk__in=ids).select_related('target_language')
    }
    for row in parsed['rows']:
        sub = subs.get(row['data']['id'])
        row['submission'] = sub
        if row['data']['id'] is not None:
            if sub is None:
                row['errors'].append('заявки с таким id нет в базе')
            elif sub.status not in OPEN_STATUSES:
                row['errors'].append(f'заявка уже обработана ({sub.get_status_display()})')
    return parsed


def _resolve_concept(data: dict) -> tuple:
    """Существующее понятие или новое. Возвращает (понятие, создано_ли)."""
    if data['existing_concept_id'] is not None:
        return Concept.objects.get(pk=data['existing_concept_id']), False

    concept = Concept.objects.filter(meaning_en__iexact=data['meaning_en']).first()
    created = concept is None
    if created:
        concept = Concept.objects.create(
            meaning_en=data['meaning_en'], category_code=data['category_code'],
            part_of_speech=data['part_of_speech'], difficulty_level=data['difficulty_level'],
        )
    return concept, created


def _move_votes(submission: Submission, entry: DictionaryEntry) -> None:
    """Голоса за заявку переходят к слову словаря."""
    for vote in WordVote.objects.filter(submission=submission):
        if WordVote.objects.filter(user_id=vote.user_id, entry=entry).exists():
            vote.delete()
        else:
            vote.submission = None
            vote.entry = entry
            vote.save(update_fields=['submission', 'entry'])


def _refresh_entry_status(entry: DictionaryEntry) -> None:
    from apps.api.payloads import vote_summaries  # локально: избегаем цикла импортов

    summaries, _ = vote_summaries('entry', [entry.id], {entry.id: entry.language_id}, None)
    tally = summaries[entry.id]
    DictionaryEntry.objects.filter(pk=entry.pk).update(
        is_verified=tally['status'] == voting.STATUS_CONFIRMED,
        confirmations_count=tally['speakerYes'],
    )


@transaction.atomic
def apply_rows(parsed_rows: list, moderator, include_ambiguous: bool = False) -> dict:
    """Записывает проверенные строки в словарь. Всё или ничего: при ошибке
    базы транзакция откатывается целиком."""
    summary = {'concepts': 0, 'entries': 0, 'attached': 0, 'skipped': 0, 'errors': []}
    now = timezone.now()

    for row in parsed_rows:
        data = row['data']
        if row['errors'] or (data['ambiguous'] and not include_ambiguous):
            summary['skipped'] += 1
            continue
        sub = Submission.objects.select_for_update().filter(pk=data['id'], status__in=OPEN_STATUSES).first()
        if sub is None:
            summary['errors'].append(f"заявка {data['id']} уже обработана")
            continue

        concept, concept_created = _resolve_concept(data)
        summary['concepts'] += int(concept_created)

        entry = DictionaryEntry.objects.filter(
            language=sub.target_language, concept=concept, word_native__iexact=sub.target_word,
        ).first()
        if entry is None:
            entry = DictionaryEntry.objects.create(
                language=sub.target_language, concept=concept, word_native=sub.target_word,
                transcription=sub.transcription or None, dialect=sub.dialect or None,
                script_type=sub.script_type, created_by=sub.author_id,
            )
            summary['entries'] += 1
        else:
            summary['attached'] += 1

        if sub.example and not WordExample.objects.filter(dictionary=entry, example_text=sub.example).exists():
            WordExample.objects.create(
                dictionary=entry, example_text=sub.example,
                translations={sub.ui_lang: sub.example_translation} if sub.example_translation else {},
            )

        _move_votes(sub, entry)
        _refresh_entry_status(entry)

        sub.status = Submission.APPROVED
        sub.reviewed_by = moderator
        sub.reviewed_at = now
        sub.resulting_entry_id = entry.id
        sub.resulting_concept_id = concept.id
        sub.save(update_fields=['status', 'reviewed_by', 'reviewed_at',
                                'resulting_entry_id', 'resulting_concept_id'])
    return summary
