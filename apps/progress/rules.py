"""Правила прогресса.

Модуль не зависит от Django, поэтому его можно тестировать отдельно
(`python -m unittest discover -s tests`).
"""
from __future__ import annotations

from datetime import date, timedelta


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


