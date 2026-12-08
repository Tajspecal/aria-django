"""Правила прогресса: уровни, стрик, повторение слов, достижения.

Модуль не зависит от Django, поэтому его можно тестировать отдельно
(`python -m unittest discover -s tests`).
"""
from __future__ import annotations

from datetime import date, timedelta

XP_PER_LEVEL = 500  # как в макете фронтенда (getLevelInfo)


def level_info(xp: int) -> dict:
    safe = max(0, int(xp or 0))
    into = safe % XP_PER_LEVEL
    return {
        'level': safe // XP_PER_LEVEL + 1,
        'intoLevel': into,
        'xpPerLevel': XP_PER_LEVEL,
        'pct': round(into / XP_PER_LEVEL * 100),
    }


def course_level(course_xp: int) -> float:
    """Дробный уровень курса (1.0, 1.4, ...) для карточки курса."""
    safe = max(0, int(course_xp or 0))
    return round(1 + safe / 250, 1)


# ---------------------------------------------------------------------------
# Стрик
# ---------------------------------------------------------------------------
def next_streak(last_active: date | None, today: date, current: int) -> int:
    """Новое значение стрика после занятия сегодня."""
    if last_active is None:
        return 1
    if last_active == today:
        return max(current, 1)
    if last_active == today - timedelta(days=1):
        return max(current, 0) + 1
    return 1


def effective_streak(last_active: date | None, today: date, stored: int) -> int:
    """Стрик для показа: если вчера не занимались, он уже сгорел."""
    if last_active is None:
        return 0
    if last_active >= today - timedelta(days=1):
        return stored
    return 0


# ---------------------------------------------------------------------------
# XP за урок
# ---------------------------------------------------------------------------
def lesson_xp(base: int, correct: int, total: int, first_time: bool) -> int:
    """Первое прохождение: от 20% до 100% базы по точности. Повтор: четверть базы."""
    base = max(int(base), 0)
    total = max(int(total), 0)
    correct = min(max(int(correct), 0), total)
    if total == 0:
        return 0
    accuracy = correct / total
    if first_time:
        return max(round(base * (0.2 + 0.8 * accuracy)), 1)
    return max(round(base * 0.25 * accuracy), 0)


# ---------------------------------------------------------------------------
# Повторение слов (система Лейтнера, 5 коробок)
# ---------------------------------------------------------------------------
LEITNER_DAYS = {1: 0, 2: 1, 3: 3, 4: 7, 5: 14}
MAX_BOX = 5
LEARNED_BOX = 3  # слово считается выученным с 3-й коробки


def next_box(box: int, known: bool) -> int:
    if not known:
        return 1
    return min(max(int(box), 1) + 1, MAX_BOX)


def next_review_date(box: int, today: date) -> date:
    return today + timedelta(days=LEITNER_DAYS.get(box, 0))


# ---------------------------------------------------------------------------
# Достижения
# ---------------------------------------------------------------------------
ACHIEVEMENTS = [
    {
        'id': 'explorer', 'icon': '🏔️', 'metric': 'words_learned', 'target': 25,
        'title': {'ru': 'Исследователь', 'tgk': 'Муҳаққиқ', 'en': 'Explorer', 'fa': 'کاوشگر'},
        'desc': {'ru': 'Выучено 25 слов', 'tgk': '25 калима омӯхта шуд',
                 'en': '25 words learned', 'fa': '۲۵ واژه آموخته شد'},
    },
    {
        'id': 'cognate_keeper', 'icon': '🔗', 'metric': 'cognate_compares', 'target': 15,
        'title': {'ru': 'Хранитель когнатов', 'tgk': 'Нигаҳбони когнатҳо',
                  'en': 'Cognate Keeper', 'fa': 'نگهبان واژه‌های هم‌ریشه'},
        'desc': {'ru': '15 сравнений когнатов', 'tgk': '15 муқоисаи когнатҳо',
                 'en': '15 cognate comparisons', 'fa': '۱۵ مقایسهٔ واژه‌های هم‌ریشه'},
    },
    {
        'id': 'streak', 'icon': '🔥', 'metric': 'best_streak', 'target': 7,
        'title': {'ru': 'Ударная серия', 'tgk': 'Силсилаи рӯзҳо',
                  'en': 'Streak Master', 'fa': 'روزهای پیاپی'},
        'desc': {'ru': '7 дней подряд', 'tgk': '7 рӯзи пайдарпай',
                 'en': '7 days in a row', 'fa': '۷ روز پیاپی'},
    },
    {
        'id': 'diacritics', 'icon': '✍️', 'metric': 'words_with_ipa', 'target': 5,
        'title': {'ru': 'Мастер транскрипции', 'tgk': 'Устоди транскрипсия',
                  'en': 'Transcription Pro', 'fa': 'استاد آوانگاری'},
        'desc': {'ru': 'Добавлено 5 слов с транскрипцией',
                 'tgk': '5 калима бо транскрипсия илова шуд',
                 'en': '5 words added with transcription',
                 'fa': '۵ واژه با آوانگاری افزوده شد'},
    },
    {
        'id': 'checker', 'icon': '✅', 'metric': 'votes_cast', 'target': 20,
        'title': {'ru': 'Проверяющий', 'tgk': 'Санҷишгар', 'en': 'Checker', 'fa': 'بازبین'},
        'desc': {'ru': 'Проверено 20 слов', 'tgk': '20 калима санҷида шуд',
                 'en': '20 words checked', 'fa': '۲۰ واژه بررسی شد'},
    },
]


def compute_achievements(metrics: dict) -> list[dict]:
    """Прогресс по каждому достижению (0–100%) из словаря метрик."""
    result = []
    for item in ACHIEVEMENTS:
        current = max(int(metrics.get(item['metric'], 0) or 0), 0)
        target = item['target']
        result.append({
            'id': item['id'],
            'icon': item['icon'],
            'title': item['title'],
            'desc': item['desc'],
            'current': min(current, target),
            'target': target,
            'progress': min(round(current / target * 100), 100),
        })
    return result
