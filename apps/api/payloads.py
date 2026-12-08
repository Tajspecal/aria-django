"""Сборка данных в том виде, в котором их ждёт фронтенд."""
from collections import defaultdict
from datetime import timedelta

from django.conf import settings
from django.utils import timezone

from apps.accounts.models import KnownLanguage, User
from apps.catalog.models import (
    Concept,
    Language,
    LanguageGroup,
    LanguageMeta,
    WordExample,
)
from apps.contributions import voting
from apps.contributions.models import Submission, WordVote
from apps.progress import rules
from apps.progress.models import CourseEnrollment, UserStats

UI = settings.ARIA_UI_LANGS
DEFAULT_SCRIPTS = ['cyrillic', 'latin']


# ---------------------------------------------------------------------------
# Языки
# ---------------------------------------------------------------------------
def _root_branch(chain) -> str:
    """eastern / western / other по названию корневой группы."""
    if not chain:
        return 'other'
    root = chain[0]
    text = f'{root.name_en} {root.name_ru}'.lower()
    if 'east' in text or 'восточ' in text:
        return 'eastern'
    if 'west' in text or 'запад' in text:
        return 'western'
    return 'other'


def serialize_languages() -> list:
    groups = {g.id: g for g in LanguageGroup.objects.all()}
    metas = {m.language_id: m for m in LanguageMeta.objects.all()}
    result = []
    for lang in Language.objects.all().order_by('name_ru'):
        chain, seen, group = [], set(), groups.get(lang.group_id)
        while group is not None and group.id not in seen:
            chain.insert(0, group)
            seen.add(group.id)
            group = groups.get(group.parent_group_id)
        meta = metas.get(lang.id)
        native = lang.native_name or ''
        result.append({
            'id': lang.id,
            'iso': lang.code,
            'isStudyLanguage': lang.is_study_language,
            'name': {
                'ru': lang.name_ru,
                'tgk': (meta.name_tgk if meta and meta.name_tgk else lang.name_ru),
                'en': lang.name_en,
                'fa': lang.name_en,
            },
            'native': native,
            'glyph': (meta.glyph if meta and meta.glyph else (native or lang.code)[:3]),
            'rtl': bool(meta.is_rtl) if meta else False,
            'scripts': (meta.scripts if meta and meta.scripts else DEFAULT_SCRIPTS),
            'branch': _root_branch(chain),
            'subgroup': chain[-1].name_ru if chain else '',
            'groupPath': [g.name_ru for g in chain],
        })
    return result


def _fill(mapping: dict, fallback: str) -> dict:
    """Дополняет словарь по языкам интерфейса: недостающее берём из en, затем fallback."""
    base = mapping.get('en') or fallback
    return {lang: (mapping.get(lang) or base) for lang in UI}


def serialize_concepts() -> dict:
    concepts = list(Concept.objects.all().order_by('id'))
    category_names = {}
    items = []
    for c in concepts:
        code = c.category_code or 'other'
        category_names.setdefault(code, {lang: code for lang in UI})
        items.append({
            'id': f'c{c.id}',
            'rawId': c.id,
            'category': code,
            'pos': c.part_of_speech or '',
            'difficulty': c.difficulty_level or 1,
            'labels': _fill({}, c.meaning_en),
        })
    return {'concepts': items, 'categories': category_names}


# ---------------------------------------------------------------------------
# Голоса
# ---------------------------------------------------------------------------
def _speaker_data(user_ids):
    """{user_id: (native_language_id, {language_id: level})}."""
    natives = dict(User.objects.filter(id__in=user_ids).values_list('id', 'native_language_id'))
    known = defaultdict(dict)
    for uid, lid, level in KnownLanguage.objects.filter(user_id__in=user_ids).values_list(
        'user_id', 'language_id', 'level',
    ):
        known[uid][lid] = level
    return {uid: (natives.get(uid), known.get(uid, {})) for uid in user_ids}


def vote_summaries(kind: str, target_ids, language_by_target: dict, viewer):
    """Сводка голосов по словам или заявкам.

    kind: 'entry' | 'submission'. Возвращает ({target_id: tally}, {target_id: мой голос})."""
    field = 'entry_id' if kind == 'entry' else 'submission_id'
    rows = list(
        WordVote.objects.filter(**{f'{field}__in': list(target_ids)}).values_list(field, 'user_id', 'value')
    )
    speakers = _speaker_data({r[1] for r in rows})
    grouped = defaultdict(list)
    mine = {}
    for target_id, user_id, value in rows:
        native, known = speakers.get(user_id, (None, {}))
        flag = voting.is_speaker(native, known, language_by_target.get(target_id))
        grouped[target_id].append((value, flag))
        if viewer is not None and user_id == viewer.id:
            mine[target_id] = value
    summaries = {tid: voting.tally(grouped.get(tid, [])) for tid in target_ids}
    return summaries, mine


def _author_card(users: dict, user_id):
    if not user_id or user_id not in users:
        return None
    u = users[user_id]
    return {'name': u.display_name, 'handle': u.handle}


def _pick_translation(translations, ui: str):
    if not isinstance(translations, dict):
        return ''
    return translations.get(ui) or translations.get('en') or translations.get('ru') or next(
        iter(translations.values()), '',
    ) or ''


# ---------------------------------------------------------------------------
# Слова словаря
# ---------------------------------------------------------------------------
def serialize_entries(entries, ui: str, viewer) -> list:
    entries = list(entries)
    if not entries:
        return []
    ids = [e.id for e in entries]
    lang_by_id = {e.id: e.language_id for e in entries}
    codes = dict(Language.objects.filter(id__in={e.language_id for e in entries}).values_list('id', 'code'))

    first_example = {}
    for ex in WordExample.objects.filter(dictionary_id__in=ids).order_by('id'):
        first_example.setdefault(ex.dictionary_id, ex)

    summaries, mine = vote_summaries('entry', ids, lang_by_id, viewer)
    authors = {
        u.id: u for u in User.objects.filter(
            id__in={e.created_by for e in entries if e.created_by}
        )
    }
    fresh_after = timezone.now() - timedelta(days=7)

    result = []
    for e in entries:
        tally = summaries[e.id]
        ex = first_example.get(e.id)
        has_votes = (tally['yes'] + tally['no'] + tally['unsure']) > 0
        # слово подтверждено голосами носителей либо вручную модератором (пока голосов нет)
        confirmed = tally['status'] == voting.STATUS_CONFIRMED or (bool(e.is_verified) and not has_votes)
        result.append({
            'id': f'e{e.id}',
            'rawId': e.id,
            'kind': 'entry',
            'conceptId': f'c{e.concept_id}',
            'lang': codes.get(e.language_id, ''),
            'word': e.word_native,
            'script': e.script_type or 'cyrillic',
            'ipa': e.transcription or '',
            'dialect': e.dialect or '',
            'audioUrl': e.audio_url or '',
            'isNew': e.created_at >= fresh_after if e.created_at else False,
            'unverified': not confirmed,
            'pending': False,
            'status': voting.STATUS_CONFIRMED if confirmed else tally['status'],
            'votes': {'yes': tally['yes'], 'no': tally['no'], 'unsure': tally['unsure']},
            'userVote': mine.get(e.id),
            'example': ex.example_text if ex else '',
            'exampleTr': _pick_translation(ex.translations, ui) if ex else '',
            'author': _author_card(authors, e.created_by),
        })
    return result


def serialize_pending(submissions, ui: str, viewer):
    """Заявки, ожидающие проверки, в виде слов и временных понятий."""
    submissions = list(submissions)
    if not submissions:
        return [], []
    ids = [s.id for s in submissions]
    lang_by_id = {s.id: s.target_language_id for s in submissions}
    codes = dict(
        Language.objects.filter(id__in={s.target_language_id for s in submissions}).values_list('id', 'code')
    )
    summaries, mine = vote_summaries('submission', ids, lang_by_id, viewer)
    authors = {u.id: u for u in User.objects.filter(id__in={s.author_id for s in submissions})}

    words, concepts = [], []
    for s in submissions:
        tally = summaries[s.id]
        words.append({
            'id': f's{s.id}',
            'rawId': s.id,
            'kind': 'submission',
            'conceptId': f's{s.id}',
            'lang': codes.get(s.target_language_id, ''),
            'word': s.target_word,
            'script': s.script_type,
            'ipa': s.transcription,
            'dialect': s.dialect,
            'audioUrl': '',
            'isNew': True,
            'unverified': True,
            'pending': True,
            'status': tally['status'],
            'votes': {'yes': tally['yes'], 'no': tally['no'], 'unsure': tally['unsure']},
            'userVote': mine.get(s.id),
            'example': s.example,
            'exampleTr': s.example_translation,
            'author': _author_card(authors, s.author_id),
            'mine': bool(viewer is not None and s.author_id == viewer.id),
        })
        concepts.append({
            'id': f's{s.id}',
            'rawId': None,
            'category': 'pending',
            'pos': '',
            'difficulty': 1,
            'labels': {lang: s.source_word for lang in UI},
        })
    return words, concepts


def pending_queryset():
    return Submission.objects.filter(
        status__in=[Submission.PENDING, Submission.EXPORTED],
    ).order_by('-created_at')


# ---------------------------------------------------------------------------
# Пользователь
# ---------------------------------------------------------------------------
def get_stats(user) -> UserStats:
    stats, _ = UserStats.objects.get_or_create(user=user)
    return stats


def serialize_me(user) -> dict:
    stats = get_stats(user)
    today = timezone.localdate()
    streak = rules.effective_streak(stats.last_active, today, stats.streak)
    lang_codes = dict(Language.objects.values_list('id', 'code'))
    known = [
        {'iso': lang_codes.get(k.language_id, ''), 'level': k.level, 'levelLabel': k.get_level_display()}
        for k in KnownLanguage.objects.filter(user=user).order_by('id')
    ]
    enrolled = [
        {
            'iso': lang_codes.get(e.language_id, ''),
            'xp': e.xp,
            'level': rules.course_level(e.xp),
            'active': e.is_active,
        }
        for e in CourseEnrollment.objects.filter(user=user).order_by('id')
    ]
    user_settings = {'showIPA': True, 'autoAudio': True, 'notifications': True}
    user_settings.update(user.settings_json or {})
    return {
        'id': str(user.id),
        'username': user.username,
        'handle': user.handle,
        'name': user.display_name,
        'email': user.email,
        'bio': user.bio,
        'uiLang': user.ui_lang,
        'nativeLanguage': lang_codes.get(user.native_language_id, ''),
        'settings': user_settings,
        'xp': stats.xp,
        'streak': streak,
        'bestStreak': stats.best_streak,
        'levelInfo': rules.level_info(stats.xp),
        'knownLanguages': known,
        'enrolled': enrolled,
        'isStaff': bool(user.is_staff),
    }
