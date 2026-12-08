"""Курсы, уроки и игры."""
import random
from datetime import timedelta

from django.db.models import Q
from django.utils import timezone

from apps.catalog.models import DictionaryEntry, Language, WordExample
from apps.learning import exercises
from apps.learning.models import Lesson
from apps.learning.services import build_items, language_pool, meanings_for
from apps.progress import rules
from apps.progress.models import CourseEnrollment, LessonCompletion, WordProgress
from apps.progress.services import achievements_for, award_xp

from .payloads import serialize_me
from .utils import ApiError, api, int_param, read_json, ui_lang_of

MAX_EXERCISES = 40


def _language(code) -> Language:
    lang = Language.objects.filter(code=code).first()
    if lang is None:
        raise ApiError('Язык не найден', 404, 'not_found')
    return lang


def _clamp(value, low, high) -> int:
    try:
        number = int(value)
    except (TypeError, ValueError):
        number = low
    return max(low, min(number, high))


def _lesson_statuses(user, language) -> list:
    """[(lesson, unit, status)] по порядку курса: пройден → активный → закрыт."""
    lessons = list(
        Lesson.objects.filter(unit__language=language).select_related('unit')
        .order_by('unit__position', 'position', 'id')
    )
    done = set()
    if user is not None and user.is_authenticated:
        done = set(LessonCompletion.objects.filter(
            user=user, lesson__unit__language=language,
        ).values_list('lesson_id', flat=True))
    result, active_taken = [], False
    for lesson in lessons:
        if lesson.id in done:
            status = 'completed'
        elif not active_taken:
            status, active_taken = 'active', True
        else:
            status = 'locked'
        result.append((lesson, lesson.unit, status))
    return result


# ---------------------------------------------------------------------------
# Курсы
# ---------------------------------------------------------------------------
@api(methods=('POST',), auth=True)
def course_enroll(request):
    data = read_json(request)
    language = _language(data.get('iso'))
    if not language.is_study_language:
        raise ApiError('Выберите один из 62 иранских языков для изучения')
    enrollment, _ = CourseEnrollment.objects.get_or_create(user=request.user, language=language)
    if data.get('activate', True):
        CourseEnrollment.objects.filter(user=request.user).update(is_active=False)
        enrollment.is_active = True
        enrollment.save(update_fields=['is_active'])
    return {'me': serialize_me(request.user)}


@api()
def course_path(request, iso):
    language = _language(iso)
    flat, units = [], {}
    for lesson, unit, status in _lesson_statuses(request.user, language):
        item = {
            'id': lesson.id, 'title': lesson.title or {}, 'status': status,
            'xp': lesson.xp_reward, 'unitId': unit.id,
        }
        flat.append(item)
        units.setdefault(unit.id, {
            'id': unit.id, 'title': unit.title or {}, 'category': unit.category_code, 'lessons': [],
        })['lessons'].append(item)
    return {'iso': iso, 'units': list(units.values()), 'lessons': flat, 'hasCourse': bool(flat)}


@api(auth=True)
def lesson_detail(request, lesson_id):
    ui = ui_lang_of(request)
    lesson = Lesson.objects.select_related('unit__language').filter(pk=lesson_id).first()
    if lesson is None:
        raise ApiError('Урок не найден', 404, 'not_found')
    language = lesson.unit.language
    status = next(
        (s for les, _, s in _lesson_statuses(request.user, language) if les.id == lesson.id), 'locked',
    )
    if status == 'locked':
        raise ApiError('Сначала пройдите предыдущие уроки', 403, 'locked')

    concept_ids = list(lesson.lesson_concepts.values_list('concept_id', flat=True))
    entries = DictionaryEntry.objects.filter(
        language=language, concept_id__in=concept_ids,
    ).order_by('-is_verified', 'id')
    items = build_items(entries)
    pool = language_pool(language.id)
    lesson_exercises = exercises.generate_lesson(items, items + pool, random.Random())
    return {
        'lessonId': lesson.id, 'iso': language.code, 'title': lesson.title or {},
        'xp': lesson.xp_reward, 'status': status, 'exercises': lesson_exercises,
    }


@api(methods=('POST',), auth=True)
def lesson_complete(request, lesson_id):
    data = read_json(request)
    user = request.user
    lesson = Lesson.objects.select_related('unit__language').filter(pk=lesson_id).first()
    if lesson is None:
        raise ApiError('Урок не найден', 404, 'not_found')
    language = lesson.unit.language

    status = next(
        (s for les, _, s in _lesson_statuses(user, language) if les.id == lesson.id), 'locked',
    )
    if status == 'locked':
        raise ApiError('Урок ещё закрыт', 403, 'locked')

    total = _clamp(data.get('total'), 0, MAX_EXERCISES)
    correct = _clamp(data.get('correct'), 0, total)
    accuracy = correct / total if total else 0

    completion = LessonCompletion.objects.filter(user=user, lesson=lesson).first()
    first_time = completion is None
    recent_repeat = False
    if first_time:
        LessonCompletion.objects.create(user=user, lesson=lesson, best_accuracy=accuracy)
    else:
        recent_repeat = timezone.now() - completion.completed_at < timedelta(minutes=5)
        completion.times += 1
        completion.best_accuracy = max(completion.best_accuracy, accuracy)
        completion.save()

    CourseEnrollment.objects.get_or_create(user=user, language=language)
    xp = 0 if recent_repeat else rules.lesson_xp(lesson.xp_reward, correct, total, first_time)
    gained, _ = award_xp(user, xp, language.id)
    return {
        'xpGained': gained, 'firstTime': first_time,
        'me': serialize_me(user), 'achievements': achievements_for(user),
    }


# ---------------------------------------------------------------------------
# Игры
# ---------------------------------------------------------------------------
@api(auth=True)
def game_flashcards(request):
    ui = ui_lang_of(request)
    language = _language(request.GET.get('lang'))
    count = int_param(request, 'n', 15, 1, 50)
    difficulty = int_param(request, 'difficulty', 5, 1, 5)
    category = request.GET.get('category', '')

    qs = DictionaryEntry.objects.filter(language=language).filter(
        Q(concept__difficulty_level__isnull=True) | Q(concept__difficulty_level__lte=difficulty)
    ).select_related('concept')
    if category:
        qs = qs.filter(concept__category_code=category)
    candidates = list(qs.order_by('id')[:1500])

    today = timezone.localdate()
    progress = {
        wp.entry_id: wp for wp in WordProgress.objects.filter(
            user=request.user, entry_id__in=[e.id for e in candidates],
        )
    }
    due = [e for e in candidates if e.id in progress and (progress[e.id].next_review or today) <= today]
    new = [e for e in candidates if e.id not in progress]
    rng = random.Random()
    rng.shuffle(due)
    rng.shuffle(new)
    chosen = (due + new)[:count]

    meanings = meanings_for([e.concept_id for e in chosen])
    examples = {}
    for ex in WordExample.objects.filter(dictionary_id__in=[e.id for e in chosen]).order_by('id'):
        examples.setdefault(ex.dictionary_id, ex)

    cards = []
    for e in chosen:
        ex = examples.get(e.id)
        translations = (ex.translations or {}) if ex else {}
        cards.append({
            'entryId': e.id, 'word': e.word_native, 'ipa': e.transcription or '',
            'script': e.script_type or 'cyrillic', 'dialect': e.dialect or '',
            'audioUrl': e.audio_url or '', 'meaning': meanings.get(e.concept_id, ''),
            'example': ex.example_text if ex else '',
            'exampleTr': translations.get(ui) or translations.get('en') or translations.get('ru') or '',
            'box': progress[e.id].box if e.id in progress else 0,
        })
    return {'cards': cards, 'dueCount': len(due)}


@api(methods=('POST',), auth=True)
def flashcard_result(request):
    data = read_json(request)
    entry = DictionaryEntry.objects.filter(pk=_clamp(data.get('entryId'), 0, 2**62)).first()
    if entry is None:
        raise ApiError('Слово не найдено', 404, 'not_found')
    known = bool(data.get('known'))
    today = timezone.localdate()

    progress, _ = WordProgress.objects.get_or_create(user=request.user, entry=entry)
    old_box = progress.box
    progress.box = rules.next_box(old_box, known)
    if known:
        progress.correct_count += 1
        progress.next_review = rules.next_review_date(progress.box, today)
    else:
        progress.wrong_count += 1
        progress.next_review = today
    progress.save()

    xp = 2 if known and progress.box > old_box else 0
    gained, _ = award_xp(request.user, xp, entry.language_id, from_game=True)
    return {'box': progress.box, 'xpGained': gained}


@api(auth=True)
def game_match(request):
    """Пары слов. Без параметра with — слово ↔ значение; с with=<код языка> —
    когнаты: слова одного понятия на двух языках."""
    ui = ui_lang_of(request)
    language = _language(request.GET.get('lang'))
    count = int_param(request, 'n', 5, 3, 8)
    rng = random.Random()

    other_code = request.GET.get('with')
    if other_code:
        other = _language(other_code)
        mine = {}
        for e in DictionaryEntry.objects.filter(language=language).order_by('-is_verified', 'id')[:1500]:
            mine.setdefault(e.concept_id, e)
        theirs = {}
        for e in DictionaryEntry.objects.filter(
            language=other, concept_id__in=list(mine.keys()),
        ).order_by('-is_verified', 'id'):
            theirs.setdefault(e.concept_id, e)
        shared = list(theirs.keys())
        rng.shuffle(shared)
        pairs = [
            {
                'id': mine[cid].id, 'word': mine[cid].word_native,
                'script': mine[cid].script_type or 'cyrillic',
                'meaning': theirs[cid].word_native,
                'rightScript': theirs[cid].script_type or 'cyrillic',
            }
            for cid in shared[:count]
        ]
        if len(pairs) < 3:
            return {'exercise': None, 'reason': 'not_enough_shared_words'}
        order = list(range(len(pairs)))
        rng.shuffle(order)
        return {'exercise': {'type': 'cognate_pairs', 'pairs': pairs, 'rightOrder': order}}

    entries = DictionaryEntry.objects.filter(language=language).order_by('?')[:60]
    exercise = exercises.build_match_pairs(build_items(entries), rng, limit=count)
    return {'exercise': exercise, 'reason': None if exercise else 'not_enough_words'}


@api(auth=True)
def game_blitz(request):
    ui = ui_lang_of(request)
    language = _language(request.GET.get('lang'))
    entries = DictionaryEntry.objects.filter(language=language).order_by('?')[:40]
    items = build_items(entries)
    pool = language_pool(language.id)
    return {'exercises': exercises.generate_blitz(items, items + pool, random.Random(), 10)}


@api(methods=('POST',), auth=True)
def game_complete(request):
    data = read_json(request)
    game = data.get('game')
    if game not in ('flashcards', 'match', 'blitz'):
        raise ApiError('Неизвестная игра')
    correct = _clamp(data.get('correct'), 0, 30)
    xp = min(correct * 2, 30)
    language = Language.objects.filter(code=data.get('lang')).first()
    gained, _ = award_xp(request.user, xp, language.id if language else None, from_game=True)
    return {'xpGained': gained, 'me': serialize_me(request.user), 'achievements': achievements_for(request.user)}
