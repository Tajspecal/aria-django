"""Сборка упражнений из слов словаря.

Работает с обычными словарями Python и не зависит от Django.
Слово (item):
    {'entry_id': int, 'concept_id': int, 'word': str, 'ipa': str | None,
     'script': str | None, 'meaning': str, 'audio_url': str | None}
Новая игра добавляется функцией-строителем и записью в BUILDERS.
"""
from __future__ import annotations

import random
from typing import Callable

OPTIONS_COUNT = 4


def _norm(text: str) -> str:
    return (text or '').strip().lower()


def _pick_distractors(item: dict, pool: list, key: str, rng: random.Random, count: int) -> list:
    """Неправильные варианты: другие понятия, без повторов по тексту."""
    banned = {_norm(item[key])}
    candidates = []
    for other in pool:
        if other['concept_id'] == item['concept_id']:
            continue
        text = _norm(other[key])
        if not text or text in banned:
            continue
        banned.add(text)
        candidates.append(other)
    rng.shuffle(candidates)
    return candidates[:count]


def _word_view(item: dict) -> dict:
    return {
        'text': item['word'],
        'ipa': item.get('ipa'),
        'script': item.get('script'),
        'audioUrl': item.get('audio_url'),
    }


def build_choose_translation(item: dict, pool: list, rng: random.Random):
    """Слово на изучаемом языке → выбрать значение."""
    distractors = _pick_distractors(item, pool, 'meaning', rng, OPTIONS_COUNT - 1)
    if not distractors:
        return None
    options = [{'text': item['meaning']}] + [{'text': d['meaning']} for d in distractors]
    rng.shuffle(options)
    correct = next(i for i, o in enumerate(options) if o['text'] == item['meaning'])
    return {
        'type': 'choose_translation',
        'entryId': item['entry_id'],
        'conceptId': item['concept_id'],
        'prompt': _word_view(item),
        'options': options,
        'correct': correct,
    }


def build_choose_word(item: dict, pool: list, rng: random.Random):
    """Значение → выбрать слово на изучаемом языке."""
    distractors = _pick_distractors(item, pool, 'word', rng, OPTIONS_COUNT - 1)
    if not distractors:
        return None
    options = [{'text': item['word'], 'script': item.get('script')}] + [
        {'text': d['word'], 'script': d.get('script')} for d in distractors
    ]
    rng.shuffle(options)
    correct = next(i for i, o in enumerate(options) if o['text'] == item['word'])
    return {
        'type': 'choose_word',
        'entryId': item['entry_id'],
        'conceptId': item['concept_id'],
        'prompt': {'text': item['meaning']},
        'options': options,
        'correct': correct,
    }


def build_match_pairs(items: list, rng: random.Random, limit: int = 5):
    """Соединить слова с их значениями."""
    chosen, seen = [], set()
    for item in items:
        key = (_norm(item['word']), _norm(item['meaning']))
        if key in seen:
            continue
        seen.add(key)
        chosen.append(item)
        if len(chosen) == limit:
            break
    if len(chosen) < 3:
        return None
    pairs = [
        {'id': item['entry_id'], 'word': item['word'], 'script': item.get('script'),
         'meaning': item['meaning']}
        for item in chosen
    ]
    right_order = list(range(len(pairs)))
    rng.shuffle(right_order)
    return {'type': 'match_pairs', 'pairs': pairs, 'rightOrder': right_order}


def build_listen_choose(item: dict, pool: list, rng: random.Random):
    """По аудио выбрать значение (только для слов с audio_url)."""
    if not item.get('audio_url'):
        return None
    exercise = build_choose_translation(item, pool, rng)
    if exercise:
        exercise['type'] = 'listen_choose'
    return exercise


BUILDERS: dict[str, Callable] = {
    'choose_translation': build_choose_translation,
    'choose_word': build_choose_word,
    'listen_choose': build_listen_choose,
}


def generate_lesson(items: list, pool: list, rng: random.Random) -> list:
    """Урок: сначала знакомство (слово → значение), затем обратное направление,
    в конце пары. Упражнения без достаточного числа вариантов пропускаются."""
    exercises = []
    for item in items:
        ex = build_choose_translation(item, pool, rng)
        if ex:
            exercises.append(ex)

    second = []
    for item in items:
        ex = build_choose_word(item, pool, rng)
        if ex:
            second.append(ex)
    rng.shuffle(second)
    exercises.extend(second)

    pairs = build_match_pairs(items, rng)
    if pairs:
        exercises.append(pairs)
    return exercises


def generate_blitz(items: list, pool: list, rng: random.Random, count: int = 10) -> list:
    """Быстрый тест: смесь двух направлений."""
    pool_items = list(items)
    rng.shuffle(pool_items)
    result = []
    for index, item in enumerate(pool_items[:count]):
        builder = build_choose_translation if index % 2 == 0 else build_choose_word
        ex = builder(item, pool, rng)
        if ex:
            result.append(ex)
    return result
