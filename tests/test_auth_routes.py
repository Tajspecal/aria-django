import json
from types import SimpleNamespace
from unittest.mock import patch

from django.core.cache import cache
from django.test import SimpleTestCase
from django.template.loader import render_to_string


class AuthPageTests(SimpleTestCase):
    def test_auth_pages_serve_the_application_shell(self):
        for path in (
            '/login',
            '/sign_up',
            '/forgot-password',
            '/reset-password/MQ/token',
        ):
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertEqual(response.status_code, 200)
                self.assertIn(b'id="main-view"', response.content)


class PasswordResetApiTests(SimpleTestCase):
    def setUp(self):
        cache.clear()

    def tearDown(self):
        cache.clear()

    def test_reset_email_links_to_the_confirmation_page(self):
        body = render_to_string('registration/password_reset_email.txt', {
            'user': SimpleNamespace(display_name='Sample', username='sample'),
            'protocol': 'https',
            'domain': 'aria.example',
            'uid': 'MQ',
            'token': 'reset-token',
        })

        self.assertIn('https://aria.example/reset-password/MQ/reset-token', body)

    @patch('apps.api.views_auth.PasswordResetForm')
    def test_reset_request_returns_generic_success(self, reset_form):
        reset_form.return_value.is_valid.return_value = True
        response = self.client.post(
            '/api/auth/password-reset',
            data=json.dumps({'email': 'unknown@example.test'}),
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {'ok': True})
        reset_form.return_value.save.assert_called_once()

    def test_invalid_reset_uid_is_rejected(self):
        response = self.client.post(
            '/api/auth/password-reset/confirm',
            data=json.dumps({
                'uid': '_',
                'token': 'invalid-token',
                'password': 'ExamplePassword42!',
                'passwordConfirmation': 'ExamplePassword42!',
            }),
            content_type='application/json',
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.json()['error'], 'invalid_reset_token')
