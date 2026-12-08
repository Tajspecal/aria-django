import unittest
from types import SimpleNamespace
from unittest.mock import patch

from apps.api.views_social import _can_post
from apps.social.models import Thread


class ChannelPermissionTests(unittest.TestCase):
    def test_only_staff_can_post_to_channels(self):
        channel = SimpleNamespace(kind=Thread.CHANNEL)
        regular_user = SimpleNamespace(is_staff=False)
        staff_user = SimpleNamespace(is_staff=True)

        with patch('apps.api.views_social.ThreadMember.objects.filter') as memberships:
            self.assertFalse(_can_post(channel, regular_user))
            self.assertTrue(_can_post(channel, staff_user))
            memberships.assert_not_called()

    def test_group_members_can_post(self):
        group = SimpleNamespace(kind=Thread.GROUP)
        member = SimpleNamespace(is_staff=False)

        with patch('apps.api.views_social.ThreadMember.objects.filter') as memberships:
            memberships.return_value.exists.return_value = True
            self.assertTrue(_can_post(group, member))
