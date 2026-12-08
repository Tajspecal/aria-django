import unittest
from datetime import date

from apps.progress import rules


class LevelTests(unittest.TestCase):
    def test_level_boundaries(self):
        self.assertEqual(rules.level_info(0)['level'], 1)
        self.assertEqual(rules.level_info(499)['level'], 1)
        self.assertEqual(rules.level_info(500)['level'], 2)
        self.assertEqual(rules.level_info(1240), {'level': 3, 'intoLevel': 240, 'xpPerLevel': 500, 'pct': 48})

    def test_negative_and_none(self):
        self.assertEqual(rules.level_info(-5)['level'], 1)
        self.assertEqual(rules.level_info(None)['level'], 1)

    def test_course_level(self):
        self.assertEqual(rules.course_level(0), 1.0)
        self.assertEqual(rules.course_level(100), 1.4)


class StreakTests(unittest.TestCase):
    def test_first_day(self):
        self.assertEqual(rules.next_streak(None, date(2026, 12, 7), 0), 1)

    def test_same_day_keeps(self):
        self.assertEqual(rules.next_streak(date(2026, 12, 7), date(2026, 12, 7), 5), 5)

    def test_next_day_increments(self):
        self.assertEqual(rules.next_streak(date(2026, 12, 6), date(2026, 12, 7), 5), 6)

    def test_gap_resets(self):
        self.assertEqual(rules.next_streak(date(2026, 12, 4), date(2026, 12, 7), 9), 1)

    def test_effective_streak_expires(self):
        today = date(2026, 12, 7)
        self.assertEqual(rules.effective_streak(date(2026, 12, 6), today, 4), 4)
        self.assertEqual(rules.effective_streak(date(2026, 12, 5), today, 4), 0)
        self.assertEqual(rules.effective_streak(None, today, 0), 0)


class XpTests(unittest.TestCase):
    def test_first_time_scales_with_accuracy(self):
        self.assertEqual(rules.lesson_xp(50, 10, 10, True), 50)
        self.assertEqual(rules.lesson_xp(50, 0, 10, True), 10)
        self.assertEqual(rules.lesson_xp(50, 5, 10, True), 30)

    def test_repeat_is_quarter(self):
        self.assertEqual(rules.lesson_xp(40, 10, 10, False), 10)

    def test_clamps_bad_input(self):
        self.assertEqual(rules.lesson_xp(50, 99, 10, True), 50)
        self.assertEqual(rules.lesson_xp(50, 5, 0, True), 0)


class LeitnerTests(unittest.TestCase):
    def test_boxes(self):
        self.assertEqual(rules.next_box(1, True), 2)
        self.assertEqual(rules.next_box(5, True), 5)
        self.assertEqual(rules.next_box(4, False), 1)

    def test_review_date(self):
        self.assertEqual(rules.next_review_date(3, date(2026, 12, 7)), date(2026, 12, 10))


class AchievementTests(unittest.TestCase):
    def test_progress_capped(self):
        items = {a['id']: a for a in rules.compute_achievements({'words_learned': 100, 'best_streak': 3})}
        self.assertEqual(items['explorer']['progress'], 100)
        self.assertEqual(items['explorer']['current'], 25)
        self.assertEqual(items['streak']['progress'], 43)
        self.assertEqual(items['checker']['progress'], 0)

    def test_all_have_four_languages(self):
        for a in rules.ACHIEVEMENTS:
            self.assertEqual(set(a['title']), {'ru', 'tgk', 'en', 'fa'})
            self.assertEqual(set(a['desc']), {'ru', 'tgk', 'en', 'fa'})


if __name__ == '__main__':
    unittest.main()
