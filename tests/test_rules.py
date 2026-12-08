import unittest
from datetime import date

from apps.progress import rules


class LeitnerTests(unittest.TestCase):
    def test_boxes(self):
        self.assertEqual(rules.next_box(1, True), 2)
        self.assertEqual(rules.next_box(5, True), 5)
        self.assertEqual(rules.next_box(4, False), 1)

    def test_review_date(self):
        self.assertEqual(rules.next_review_date(3, date(2026, 12, 7)), date(2026, 12, 10))


if __name__ == '__main__':
    unittest.main()
