"""Данные словаря: загрузка, голосование, заявки на слова."""
from datetime import timedelta

from django.conf import settings
from django.db.models import Count, Q
from django.utils import timezone
from django.views.decorators.csrf import ensure_csrf_cookie

from apps.catalog.models import DictionaryEntry, Language
from apps.contributions import voting
from apps.contributions.models import Submission, WordVote
from apps.progress.services import bump_counter

from .payloads import (
    pending_queryset,
    serialize_concepts,
    serialize_entries,
    serialize_languages,
    serialize_me,
    serialize_pending,
    vote_summaries,
)
from .utils import ApiError, api, clean_str, int_param, read_json, ui_lang_of


def _viewer(request):
    return request.user if request.user.is_authenticated else None


@ensure_csrf_cookie
@api()
def bootstrap(request):
    """Минимальные справочные данные для запуска приложения."""
    return {
        'uiLangs': list(settings.ARIA_UI_LANGS),
        'languages': serialize_languages(),
        'me': serialize_me(request.user) if request.user.is_authenticated else None,
    }


@api()
def words(request):
    ui = ui_lang_of(request)
    viewer = _viewer(request)

    entries = DictionaryEntry.objects.all().order_by('id')
    pending = pending_queryset()

    lang = request.GET.get('lang')
    if lang:
        entries = entries.filter(language__code=lang)
        pending = pending.filter(target_language__code=lang)
    concept = request.GET.get('concept', '')
    concept_ids_param = request.GET.get('concept_ids')
    if concept_ids_param is not None:
        concept_ids = [
            int(value) for value in concept_ids_param.split(',')[:100] if value.isdigit()
        ]
        entries = entries.filter(concept_id__in=concept_ids) if concept_ids else entries.none()
        pending = pending.none()
    elif concept.isdigit():
        entries = entries.filter(concept_id=int(concept))
    q = request.GET.get('q', '').strip()[:60]
    if q:
        entries = entries.filter(Q(word_native__icontains=q) | Q(transcription__icontains=q))
        pending = pending.filter(Q(target_word__icontains=q) | Q(source_word__icontains=q))

    limit = int_param(request, 'limit', 100, 1, 500)
    offset = int_param(request, 'offset', 0, 0, 10_000_000)
    pending_total = pending.count()
    entry_total = entries.count()
    total = pending_total + entry_total
    if offset < pending_total:
        pending_list = list(pending[offset:offset + limit])
        entry_offset = 0
        entry_limit = limit - len(pending_list)
    else:
        pending_list = []
        entry_offset = offset - pending_total
        entry_limit = limit
    entry_list = list(entries[entry_offset:entry_offset + entry_limit])

    pending_words, pending_concepts = serialize_pending(pending_list, ui, viewer)
    data = {
        'words': pending_words + serialize_entries(entry_list, ui, viewer),
        'concepts': pending_concepts,
        'total': total,
    }
    if request.GET.get('include') == 'concepts':
        catalog = serialize_concepts()
        data['catalogConcepts'] = catalog['concepts']
        data['categories'] = catalog['categories']
        data['availableTranslationLanguages'] = list(
            DictionaryEntry.objects.values('language__code')
            .annotate(total_words=Count('id'))
            .order_by('-total_words', 'language__code')
            .values_list('language__code', flat=True)
        )
    return data


# ---------------------------------------------------------------------------
# Голосование
# ---------------------------------------------------------------------------
@api(methods=('POST',), auth=True)
def vote(request):
    data = read_json(request)
    user = request.user
    kind = data.get('kind')
    value = data.get('value')
    if value not in voting.VOTE_VALUES:
        raise ApiError('Некорректный голос')
    try:
        target_id = int(data.get('id'))
    except (TypeError, ValueError):
        raise ApiError('Некорректный идентификатор слова')
    suggestion = clean_str(data.get('suggestion'), 200, 'как правильно')

    since = timezone.now() - timedelta(days=1)
    if WordVote.objects.filter(user=user, created_at__gte=since).count() >= settings.ARIA_VOTES_PER_DAY:
        raise ApiError('Дневной лимит голосов исчерпан', 429, 'limit')

    if kind == 'submission':
        target = Submission.objects.filter(
            pk=target_id, status__in=[Submission.PENDING, Submission.EXPORTED],
        ).first()
        if target is None:
            raise ApiError('Слово не найдено или уже проверено', 404, 'not_found')
        if target.author_id == user.id:
            raise ApiError('Нельзя голосовать за своё слово', 403, 'own_word')
        language_id = target.target_language_id
        lookup = {'submission': target}
    elif kind == 'entry':
        target = DictionaryEntry.objects.filter(pk=target_id).first()
        if target is None:
            raise ApiError('Слово не найдено', 404, 'not_found')
        if target.created_by == user.id:
            raise ApiError('Нельзя голосовать за своё слово', 403, 'own_word')
        language_id = target.language_id
        lookup = {'entry': target}
    else:
        raise ApiError('Некорректный тип слова')

    _, created = WordVote.objects.update_or_create(
        user=user, **lookup,
        defaults={'value': value, 'suggestion': suggestion if value == voting.VOTE_NO else ''},
    )
    if created:
        bump_counter(user, 'votes_cast')

    summaries, mine = vote_summaries(kind, [target_id], {target_id: language_id}, user)
    tally = summaries[target_id]
    if kind == 'entry':
        DictionaryEntry.objects.filter(pk=target_id).update(
            is_verified=tally['status'] == voting.STATUS_CONFIRMED,
            confirmations_count=tally['speakerYes'],
        )
    return {
        'id': ('e' if kind == 'entry' else 's') + str(target_id),
        'votes': {'yes': tally['yes'], 'no': tally['no'], 'unsure': tally['unsure']},
        'status': tally['status'],
        'userVote': mine.get(target_id),
    }


# ---------------------------------------------------------------------------
# Заявки на слова
# ---------------------------------------------------------------------------
@api(auth=True)
def submission_check(request):
    """Подсказка о возможных дублях перед отправкой формы."""
    lang = request.GET.get('lang', '')
    word = request.GET.get('word', '').strip()[:100]
    if not lang or len(word) < 2:
        return {'matches': []}
    matches = []
    entries = DictionaryEntry.objects.filter(
        language__code=lang,
    ).filter(Q(word_native__iexact=word) | Q(word_native__icontains=word))[:5]
    for e in entries:
        matches.append({
            'kind': 'entry', 'word': e.word_native, 'dialect': e.dialect or '',
            'exact': e.word_native.lower() == word.lower(),
        })
    for s in Submission.objects.filter(
        target_language__code=lang, status__in=[Submission.PENDING, Submission.EXPORTED],
    ).filter(Q(target_word__iexact=word) | Q(target_word__icontains=word))[:5]:
        matches.append({
            'kind': 'submission', 'word': s.target_word, 'dialect': s.dialect,
            'exact': s.target_word.lower() == word.lower(),
        })
    return {'matches': matches[:8]}


@api(methods=('POST',), auth=True)
def submission_create(request):
    data = read_json(request)
    user = request.user

    ui = data.get('uiLang')
    if ui not in settings.ARIA_UI_LANGS:
        raise ApiError('Выберите язык слова-подсказки')
    source = clean_str(data.get('sourceWord'), 200, 'слово на языке интерфейса', True)
    target = clean_str(data.get('targetWord'), 200, 'слово на изучаемом языке', True)
    language = Language.objects.filter(code=data.get('lang')).first()
    if language is None:
        raise ApiError('Выберите изучаемый язык')
    script = data.get('script')
    if script not in dict(Submission.SCRIPTS):
        script = 'cyrillic'
    if not data.get('license'):
        raise ApiError('Нужно согласие на публикацию под лицензией CC BY-SA 4.0')

    since = timezone.now() - timedelta(days=1)
    if (not user.is_staff and
            Submission.objects.filter(author=user, created_at__gte=since).count()
            >= settings.ARIA_SUBMISSIONS_PER_DAY):
        raise ApiError('Дневной лимит добавлений исчерпан', 429, 'limit')

    if Submission.objects.filter(
        target_language=language, target_word__iexact=target,
        status__in=[Submission.PENDING, Submission.EXPORTED],
    ).exists():
        raise ApiError('Такое слово уже ожидает проверки — проголосуйте за него', 409, 'duplicate')

    sub = Submission.objects.create(
        author=user, ui_lang=ui, source_word=source, target_language=language, target_word=target,
        transcription=clean_str(data.get('transcription'), 200, 'транскрипция'),
        dialect=clean_str(data.get('dialect'), 80, 'диалект'),
        script_type=script,
        note=clean_str(data.get('note'), 300, 'пояснение'),
        example=clean_str(data.get('example'), 400, 'пример'),
        example_translation=clean_str(data.get('exampleTranslation'), 400, 'перевод примера'),
        license_accepted=True,
    )
    words_, concepts_ = serialize_pending([sub], ui, user)
    return {'id': sub.id, 'word': words_[0], 'concept': concepts_[0]}


@api(auth=True)
def submissions_mine(request):
    rows = Submission.objects.filter(author=request.user).select_related('target_language')[:100]
    return {'items': [
        {
            'id': s.id, 'sourceWord': s.source_word, 'targetWord': s.target_word,
            'lang': s.target_language.code, 'status': s.status, 'reviewNote': s.review_note,
            'createdAt': s.created_at.isoformat(),
        }
        for s in rows
    ]}


@api(methods=('POST',), auth=True)
def submission_withdraw(request, submission_id):
    sub = Submission.objects.filter(
        pk=submission_id, author=request.user, status=Submission.PENDING,
    ).first()
    if sub is None:
        raise ApiError('Заявку нельзя отозвать', 404, 'not_found')
    sub.status = Submission.WITHDRAWN
    sub.save(update_fields=['status'])
    return {'ok': True}


@api(methods=('POST',), auth=True)
def event(request):
    """Счётчики для достижений (например, сравнение когнатов)."""
    data = read_json(request)
    if data.get('type') == 'cognate_compare':
        bump_counter(request.user, 'cognate_compares')
    return {'ok': True}
