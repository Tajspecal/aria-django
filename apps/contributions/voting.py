"""Подсчёт голосов «Правильно / Неправильно / Не знаю» и статус слова.

Не зависит от Django. В статус входят только голоса носителей языка слова;
остальные голоса сохраняются и показываются, но на статус не влияют.
"""
from __future__ import annotations

VOTE_YES = 'yes'
VOTE_NO = 'no'
VOTE_UNSURE = 'unsure'
VOTE_VALUES = (VOTE_YES, VOTE_NO, VOTE_UNSURE)

# Уровни владения, при которых человек считается способным оценить слово
SPEAKER_LEVELS = frozenset({'native', 'c1', 'b2'})

CONFIRM_MIN_YES = 3        # минимум голосов «правильно» от носителей
CONFIRM_RATIO = 0.7        # и доля «правильно» среди yes+no не ниже
DISPUTE_MIN_NO = 2         # минимум голосов «неправильно» от носителей
DISPUTE_RATIO = 0.4        # и доля «неправильно» среди yes+no не ниже

STATUS_NEW = 'new'
STATUS_CONFIRMED = 'confirmed'
STATUS_DISPUTED = 'disputed'


def is_speaker(native_language_id, known_levels: dict, language_id) -> bool:
    """known_levels: {language_id: level}. Носитель — родной язык в профиле
    или достаточный уровень в «языковом паспорте»."""
    if language_id is None:
        return False
    if native_language_id is not None and native_language_id == language_id:
        return True
    return known_levels.get(language_id) in SPEAKER_LEVELS


def tally(votes) -> dict:
    """votes: итерируемое из пар (value, is_speaker)."""
    counts = {VOTE_YES: 0, VOTE_NO: 0, VOTE_UNSURE: 0}
    speaker = {VOTE_YES: 0, VOTE_NO: 0, VOTE_UNSURE: 0}
    for value, speaker_flag in votes:
        if value not in counts:
            continue
        counts[value] += 1
        if speaker_flag:
            speaker[value] += 1
    return {
        'yes': counts[VOTE_YES],
        'no': counts[VOTE_NO],
        'unsure': counts[VOTE_UNSURE],
        'speakerYes': speaker[VOTE_YES],
        'speakerNo': speaker[VOTE_NO],
        'speakerUnsure': speaker[VOTE_UNSURE],
        'status': status_from_speaker_votes(speaker[VOTE_YES], speaker[VOTE_NO]),
    }


def status_from_speaker_votes(yes: int, no: int) -> str:
    decided = yes + no
    if decided == 0:
        return STATUS_NEW
    if yes >= CONFIRM_MIN_YES and yes / decided >= CONFIRM_RATIO:
        return STATUS_CONFIRMED
    if no >= DISPUTE_MIN_NO and no / decided >= DISPUTE_RATIO:
        return STATUS_DISPUTED
    return STATUS_NEW
