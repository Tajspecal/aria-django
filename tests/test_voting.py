import unittest

from apps.contributions import voting as v


class SpeakerTests(unittest.TestCase):
    def test_native_language_counts(self):
        self.assertTrue(v.is_speaker(7, {}, 7))

    def test_levels(self):
        self.assertTrue(v.is_speaker(None, {7: 'c1'}, 7))
        self.assertTrue(v.is_speaker(None, {7: 'b2'}, 7))
        self.assertFalse(v.is_speaker(None, {7: 'a2'}, 7))

    def test_other_language_does_not_count(self):
        self.assertFalse(v.is_speaker(3, {5: 'native'}, 7))
        self.assertFalse(v.is_speaker(3, {}, None))


class TallyTests(unittest.TestCase):
    def test_empty_is_new(self):
        self.assertEqual(v.tally([])['status'], v.STATUS_NEW)

    def test_confirmed(self):
        votes = [('yes', True)] * 3 + [('unsure', False)] * 4
        t = v.tally(votes)
        self.assertEqual(t['status'], v.STATUS_CONFIRMED)
        self.assertEqual((t['yes'], t['unsure'], t['speakerYes']), (3, 4, 3))

    def test_non_speaker_votes_do_not_count(self):
        t = v.tally([('yes', False)] * 10)
        self.assertEqual(t['yes'], 10)
        self.assertEqual(t['status'], v.STATUS_NEW)

    def test_disputed(self):
        t = v.tally([('yes', True)] * 3 + [('no', True)] * 2)
        self.assertEqual(t['status'], v.STATUS_DISPUTED)

    def test_confirmed_wins_with_high_ratio(self):
        t = v.tally([('yes', True)] * 10 + [('no', True)] * 2)
        self.assertEqual(t['status'], v.STATUS_CONFIRMED)

    def test_single_no_is_not_disputed(self):
        self.assertEqual(v.tally([('no', True)])['status'], v.STATUS_NEW)

    def test_unknown_values_ignored(self):
        t = v.tally([('maybe', True), ('yes', True)])
        self.assertEqual(t['yes'], 1)


if __name__ == '__main__':
    unittest.main()
