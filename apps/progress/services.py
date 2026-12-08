"""Начисление XP, стрик, счётчики и метрики достижений."""
from django.db import transaction
from django.db.models import F
from django.utils import timezone

from apps.contributions.models import Submission

from . import rules
from .models import CourseEnrollment, UserStats, WordProgress

GAME_XP_DAILY_CAP = 150  # XP за игры в сутки: защита от накрутки рейтинга


@transaction.atomic
def award_xp(user, amount: int, language_id=None, from_game: bool = False):
    """Начисляет XP и обновляет стрик. Возвращает (начислено, статистика)."""
    UserStats.objects.get_or_create(user=user)
    stats = UserStats.objects.select_for_update().get(user=user)
    today = timezone.localdate()
    amount = max(int(amount), 0)

    if from_game:
        counters = dict(stats.counters or {})
        day = counters.get('games_xp_day') or {}
        used = day.get('xp', 0) if day.get('date') == today.isoformat() else 0
        amount = max(0, min(amount, GAME_XP_DAILY_CAP - used))
        counters['games_xp_day'] = {'date': today.isoformat(), 'xp': used + amount}
        stats.counters = counters

    stats.xp += amount
    stats.streak = rules.next_streak(stats.last_active, today, stats.streak)
    stats.best_streak = max(stats.best_streak, stats.streak)
    stats.last_active = today
    stats.save()

    if language_id is not None and amount:
        CourseEnrollment.objects.filter(user=user, language_id=language_id).update(xp=F('xp') + amount)
    return amount, stats


def bump_counter(user, key: str, by: int = 1) -> None:
    with transaction.atomic():
        UserStats.objects.get_or_create(user=user)
        stats = UserStats.objects.select_for_update().get(user=user)
        counters = dict(stats.counters or {})
        counters[key] = int(counters.get(key, 0)) + by
        stats.counters = counters
        stats.save(update_fields=['counters'])


def achievement_metrics(user) -> dict:
    stats, _ = UserStats.objects.get_or_create(user=user)
    counters = stats.counters or {}
    return {
        'words_learned': WordProgress.objects.filter(user=user, box__gte=rules.LEARNED_BOX).count(),
        'cognate_compares': counters.get('cognate_compares', 0),
        'best_streak': stats.best_streak,
        'words_with_ipa': Submission.objects.filter(author=user).exclude(transcription='').count(),
        'votes_cast': counters.get('votes_cast', 0),
    }


def achievements_for(user) -> list:
    return rules.compute_achievements(achievement_metrics(user))
