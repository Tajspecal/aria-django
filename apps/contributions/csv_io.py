"""CSV для обработки заявок искусственным интеллектом.

Поток: модератор выгружает заявки (EXPORT_COLUMNS) → отправляет ИИ вместе
с инструкцией (prompt.py) → ИИ возвращает CSV (ENRICHED_COLUMNS) →
parse_enriched() проверяет его, и только потом данные попадают в словарь.
Модуль не зависит от Django.
"""
from __future__ import annotations

import csv
import io
import re

EXPORT_COLUMNS = [
    'id', 'ui_lang', 'source_word', 'target_lang', 'target_word',
    'transcription', 'dialect', 'script_type', 'note',
    'example', 'example_translation',
    'votes_yes', 'votes_no', 'votes_unsure', 'author_is_speaker',
]

ENRICHED_COLUMNS = [
    'id', 'existing_concept_id',
    'meaning_en',
    'part_of_speech', 'category_code',
    'difficulty_level', 'ambiguous', 'comment',
]

DEFAULT_PARTS_OF_SPEECH = (
    'noun', 'verb', 'adjective', 'adverb', 'pronoun', 'numeral',
    'preposition', 'postposition', 'conjunction', 'particle',
    'interjection', 'phrase',
)

CATEGORY_RE = re.compile(r'^[a-z][a-z0-9_]{1,40}$')
TRUE_VALUES = {'1', 'true', 'yes', 'y', 'да', 'ха', 'бале', 'بله'}


def _clean(value) -> str:
    return (value or '').strip()


def to_csv(columns: list, rows: list) -> str:
    """Строка CSV с BOM (Excel открывает кириллицу и фарси без искажений)."""
    buffer = io.StringIO()
    writer = csv.DictWriter(buffer, fieldnames=columns, extrasaction='ignore', lineterminator='\n')
    writer.writeheader()
    for row in rows:
        writer.writerow({col: ('' if row.get(col) is None else row.get(col)) for col in columns})
    return '﻿' + buffer.getvalue()


def export_rows(submissions: list) -> str:
    return to_csv(EXPORT_COLUMNS, submissions)


def _detect_delimiter(text: str) -> str:
    header = text.split('\n', 1)[0]
    if header.count(';') > header.count(',') and header.count(';') > header.count('\t'):
        return ';'
    if header.count('\t') > header.count(','):
        return '\t'
    return ','


def parse_enriched(
    text: str,
    allowed_pos=DEFAULT_PARTS_OF_SPEECH,
    known_categories=(),
    known_concept_ids=None,
) -> dict:
    """Разбирает и проверяет ответ ИИ.

    Возвращает {'rows': [...], 'file_errors': [...]}; у каждой строки есть
    'errors' (строка нельзя импортировать), 'warnings' и 'data'.
    """
    text = (text or '').lstrip('﻿').replace('\r\n', '\n').replace('\r', '\n')
    result = {'rows': [], 'file_errors': []}
    if not text.strip():
        result['file_errors'].append('Файл пустой.')
        return result

    reader = csv.DictReader(io.StringIO(text), delimiter=_detect_delimiter(text))
    headers = [h.strip() for h in (reader.fieldnames or [])]
    missing = [c for c in ('id', 'meaning_en', 'part_of_speech', 'category_code') if c not in headers]
    if missing:
        result['file_errors'].append('Нет обязательных колонок: ' + ', '.join(missing))
        return result

    pos_allowed = {p.lower() for p in allowed_pos}
    categories = set(known_categories)
    seen_ids = set()

    for line_no, raw in enumerate(reader, start=2):
        row = {(k or '').strip(): _clean(v) for k, v in raw.items() if k}
        errors, warnings = [], []
        data = {col: row.get(col, '') for col in ENRICHED_COLUMNS}

        # --- id заявки ---
        try:
            data['id'] = int(row.get('id', ''))
        except ValueError:
            errors.append('id заявки не число')
            data['id'] = None
        if data['id'] is not None:
            if data['id'] in seen_ids:
                errors.append('id повторяется в файле')
            seen_ids.add(data['id'])

        # --- понятие: существующее или новое ---
        existing = row.get('existing_concept_id', '')
        data['existing_concept_id'] = None
        if existing:
            try:
                data['existing_concept_id'] = int(existing)
            except ValueError:
                errors.append('existing_concept_id не число')
            else:
                if known_concept_ids is not None and data['existing_concept_id'] not in known_concept_ids:
                    errors.append(f"понятия {data['existing_concept_id']} нет в базе")

        if data['existing_concept_id'] is None:
            if not row.get('meaning_en'):
                errors.append('нет meaning_en')
            pos = row.get('part_of_speech', '').lower()
            data['part_of_speech'] = pos
            if pos not in pos_allowed:
                errors.append(f'часть речи «{pos}» не из списка')
            code = row.get('category_code', '').lower()
            data['category_code'] = code
            if not CATEGORY_RE.match(code):
                errors.append('category_code: латиница, цифры и _ (2–41 символ)')
            elif code not in categories:
                warnings.append(f'новая категория «{code}»')

        # --- сложность ---
        raw_level = row.get('difficulty_level', '')
        try:
            level = int(raw_level) if raw_level else 1
        except ValueError:
            level = 1
            warnings.append('difficulty_level не число, взято 1')
        if not 1 <= level <= 5:
            warnings.append('difficulty_level вне диапазона 1–5, взято 1')
            level = 1
        data['difficulty_level'] = level

        data['ambiguous'] = row.get('ambiguous', '').lower() in TRUE_VALUES
        if data['ambiguous']:
            warnings.append('ИИ сомневается — проверьте вручную')

        result['rows'].append({
            'line': line_no, 'data': data, 'errors': errors, 'warnings': warnings,
        })

    if not result['rows']:
        result['file_errors'].append('В файле нет строк с данными.')
    return result
