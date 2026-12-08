import random
import unittest

from apps.learning import exercises as ex


def make_items(n=8):
    return [
        {'entry_id': i, 'concept_id': 100 + i, 'word': f'слово{i}', 'ipa': f'/w{i}/',
         'script': 'cyrillic', 'meaning': f'значение{i}', 'audio_url': None}
        for i in range(1, n + 1)
    ]


class ChooseTests(unittest.TestCase):
    def setUp(self):
        self.items = make_items()
        self.rng = random.Random(1)

    def test_translation_has_correct_option(self):
        e = ex.build_choose_translation(self.items[0], self.items, self.rng)
        self.assertEqual(len(e['options']), 4)
        self.assertEqual(e['options'][e['correct']]['text'], 'значение1')
        self.assertEqual(len({o['text'] for o in e['options']}), 4)

    def test_choose_word_has_correct_option(self):
        e = ex.build_choose_word(self.items[2], self.items, self.rng)
        self.assertEqual(e['options'][e['correct']]['text'], 'слово3')
        self.assertEqual(e['prompt']['text'], 'значение3')

    def test_not_enough_distractors(self):
        self.assertIsNone(ex.build_choose_translation(self.items[0], self.items[:1], self.rng))

    def test_same_concept_never_used_as_distractor(self):
        pool = self.items + [dict(self.items[0], entry_id=99, word='другое')]
        e = ex.build_choose_translation(self.items[0], pool, self.rng)
        self.assertEqual([o['text'] for o in e['options']].count('значение1'), 1)

    def test_duplicate_meaning_text_deduplicated(self):
        pool = make_items(3) + [dict(make_items(1)[0], entry_id=50, concept_id=500, meaning='значение2')]
        e = ex.build_choose_translation(pool[0], pool, self.rng)
        texts = [o['text'] for o in e['options']]
        self.assertEqual(len(texts), len(set(texts)))

    def test_listen_requires_audio(self):
        self.assertIsNone(ex.build_listen_choose(self.items[0], self.items, self.rng))
        item = dict(self.items[0], audio_url='http://a/1.mp3')
        self.assertEqual(ex.build_listen_choose(item, self.items, self.rng)['type'], 'listen_choose')


class LessonTests(unittest.TestCase):
    def test_generate_lesson_structure(self):
        items = make_items(5)
        lesson = ex.generate_lesson(items, make_items(8), random.Random(3))
        types = [e['type'] for e in lesson]
        self.assertEqual(types[:5], ['choose_translation'] * 5)
        self.assertEqual(types[5:10], ['choose_word'] * 5)
        self.assertEqual(types[-1], 'match_pairs')

    def test_deterministic_with_seed(self):
        a = ex.generate_lesson(make_items(5), make_items(8), random.Random(42))
        b = ex.generate_lesson(make_items(5), make_items(8), random.Random(42))
        self.assertEqual(a, b)

    def test_match_pairs_needs_three(self):
        self.assertIsNone(ex.build_match_pairs(make_items(2), random.Random(0)))
        m = ex.build_match_pairs(make_items(6), random.Random(0), limit=5)
        self.assertEqual(len(m['pairs']), 5)
        self.assertEqual(sorted(m['rightOrder']), [0, 1, 2, 3, 4])

    def test_blitz_alternates_directions(self):
        items = make_items(8)
        blitz = ex.generate_blitz(items, items, random.Random(5), count=6)
        self.assertEqual(len(blitz), 6)
        self.assertEqual({e['type'] for e in blitz}, {'choose_translation', 'choose_word'})


if __name__ == '__main__':
    unittest.main()
