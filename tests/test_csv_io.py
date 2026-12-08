import unittest

from apps.contributions import csv_io, prompt

HEADER = ','.join(csv_io.ENRICHED_COLUMNS)


def row(**kw):
    base = {c: '' for c in csv_io.ENRICHED_COLUMNS}
    base.update(id='17', meaning_en='water', part_of_speech='noun',
                category_code='nature', difficulty_level='1', ambiguous='no')
    base.update(kw)
    return ','.join(f'"{base[c]}"' for c in csv_io.ENRICHED_COLUMNS)


class ExportTests(unittest.TestCase):
    def test_export_has_bom_and_header(self):
        text = csv_io.export_rows([{'id': 1, 'ui_lang': 'ru', 'source_word': 'вода',
                                    'target_lang': 'sgh', 'target_word': 'хиц'}])
        self.assertTrue(text.startswith('﻿'))
        self.assertIn('id,ui_lang,source_word', text)
        self.assertIn('1,ru,вода,sgh,хиц', text)

    def test_export_roundtrips_commas(self):
        text = csv_io.export_rows([{'id': 2, 'source_word': 'a, b', 'note': 'x "q"'}])
        self.assertIn('"a, b"', text)


class ParseTests(unittest.TestCase):
    def parse(self, *rows, **kw):
        return csv_io.parse_enriched('\n'.join([HEADER, *rows]), known_categories={'nature'}, **kw)

    def test_valid_row(self):
        r = self.parse(row())
        self.assertEqual(r['file_errors'], [])
        self.assertEqual(r['rows'][0]['errors'], [])
        self.assertEqual(r['rows'][0]['data']['id'], 17)
        self.assertFalse(r['rows'][0]['data']['ambiguous'])

    def test_bom_and_crlf_accepted(self):
        text = '﻿' + HEADER + '\r\n' + row() + '\r\n'
        self.assertEqual(csv_io.parse_enriched(text, known_categories={'nature'})['rows'][0]['errors'], [])

    def test_semicolon_delimiter(self):
        text = HEADER.replace(',', ';') + '\n' + row().replace('","', '";"')
        r = csv_io.parse_enriched(text, known_categories={'nature'})
        self.assertEqual(r['rows'][0]['errors'], [])

    def test_missing_columns(self):
        r = csv_io.parse_enriched('id,meaning_en\n1,water')
        self.assertTrue(r['file_errors'])

    def test_bad_pos_and_missing_meaning(self):
        r = self.parse(row(part_of_speech='thing', meaning_en=''))
        errors = ' '.join(r['rows'][0]['errors'])
        self.assertIn('meaning_en', errors)
        self.assertIn('часть речи', errors)

    def test_new_category_uses_code_without_translations(self):
        r = self.parse(row(category_code='weather'))
        self.assertEqual(r['rows'][0]['errors'], [])
        self.assertTrue(any('новая категория' in w for w in r['rows'][0]['warnings']))

    def test_existing_concept_skips_new_meaning(self):
        r = self.parse(row(existing_concept_id='5', meaning_en='',
                           part_of_speech='', category_code=''),
                       known_concept_ids={5})
        self.assertEqual(r['rows'][0]['errors'], [])
        self.assertEqual(r['rows'][0]['data']['existing_concept_id'], 5)

    def test_unknown_existing_concept(self):
        r = self.parse(row(existing_concept_id='9'), known_concept_ids={5})
        self.assertIn('нет в базе', ' '.join(r['rows'][0]['errors']))

    def test_duplicate_ids_and_bad_id(self):
        r = self.parse(row(), row(), row(id='x'))
        self.assertIn('повторяется', ' '.join(r['rows'][1]['errors']))
        self.assertIn('не число', ' '.join(r['rows'][2]['errors']))

    def test_ambiguous_flag_and_difficulty(self):
        r = self.parse(row(ambiguous='да', difficulty_level='9'))
        data = r['rows'][0]
        self.assertTrue(data['data']['ambiguous'])
        self.assertEqual(data['data']['difficulty_level'], 1)
        self.assertEqual(len(data['warnings']), 2)

    def test_empty(self):
        self.assertTrue(csv_io.parse_enriched('')['file_errors'])
        self.assertTrue(csv_io.parse_enriched(HEADER)['file_errors'])


class PromptTests(unittest.TestCase):
    def test_prompt_mentions_columns_and_categories(self):
        text = prompt.build_ai_prompt(categories=['nature', 'family'])
        for col in csv_io.ENRICHED_COLUMNS:
            self.assertIn(col, text)
        self.assertIn('family, nature', text)
        self.assertIn('НЕ переводи', text)
        self.assertNotIn('meaning_ru', text)


if __name__ == '__main__':
    unittest.main()
