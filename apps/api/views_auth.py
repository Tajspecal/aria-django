"""Регистрация, вход и профиль."""
import re
import smtplib

from django.conf import settings
from django.contrib.auth import authenticate, login, logout, password_validation
from django.contrib.auth.forms import PasswordResetForm, SetPasswordForm
from django.contrib.auth.tokens import default_token_generator
from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import IntegrityError, transaction
from django.utils.encoding import force_str
from django.utils.http import urlsafe_base64_decode
from django.utils import timezone
from django.views.decorators.csrf import ensure_csrf_cookie

from apps.accounts.models import User, UserLanguage
from apps.catalog.models import Language

from .payloads import serialize_me
from .utils import ApiError, api, clean_str, read_json

USERNAME_RE = re.compile(r'^[A-Za-z0-9_]{3,30}$')
LOGIN_ATTEMPTS = 10
LOGIN_WINDOW = 15 * 60
PASSWORD_RESET_ATTEMPTS = 5
PASSWORD_RESET_WINDOW = 15 * 60


def _language_or_none(code):
    if not code:
        return None
    lang = Language.objects.filter(code=code).first()
    if lang is None:
        raise ApiError('Такого языка нет в каталоге')
    return lang


@api(methods=('POST',))
def register(request):
    data = read_json(request)
    email = clean_str(data.get('email'), 254, 'email', True).lower()
    try:
        validate_email(email)
    except ValidationError:
        raise ApiError('Некорректный email')

    username = clean_str(data.get('username'), 30, 'ник', True).lstrip('@')
    if not USERNAME_RE.match(username):
        raise ApiError('Ник: 3–30 символов, латиница, цифры и _')
    name = clean_str(data.get('name') or username, 60, 'имя', True)
    password = str(data.get('password') or '')

    if not data.get('license'):
        raise ApiError('Нужно согласие на публикацию вклада под лицензией CC BY-SA 4.0')
    if User.objects.filter(email__iexact=email).exists():
        raise ApiError('Этот email уже зарегистрирован', 409, 'email_taken')
    if User.objects.filter(username__iexact=username).exists():
        raise ApiError('Этот ник занят', 409, 'username_taken')

    try:
        password_validation.validate_password(password, User(username=username, email=email))
    except ValidationError as exc:
        raise ApiError(' '.join(exc.messages))

    ui = data.get('uiLang')
    ui = ui if ui in settings.ARIA_UI_LANGS else 'ru'
    native = _language_or_none(data.get('nativeLanguage'))
    study_language = _language_or_none(data.get('studyLanguage'))
    if study_language is None:
        raise ApiError('Выберите язык для изучения')
    if not study_language.is_study_language:
        raise ApiError('Выберите один из 62 иранских языков для изучения')

    try:
        with transaction.atomic():
            user = User.objects.create_user(
                username=username, email=email, password=password,
                display_name=name, ui_lang=ui, native_language=native,
                license_accepted_at=timezone.now(),
            )
            if native is not None:
                UserLanguage.objects.create(user=user, language=native, level='native')
            enrollment, _ = UserLanguage.objects.get_or_create(
                user=user,
                language=study_language,
                defaults={'level': None},
            )
            enrollment.is_studying = True
            enrollment.is_active = True
            enrollment.save(update_fields=['is_studying', 'is_active'])
    except IntegrityError:
        raise ApiError('Этот email или ник уже занят', 409, 'taken')

    login(request, user)
    return {'me': serialize_me(user)}


@api(methods=('POST',))
def login_view(request):
    data = read_json(request)
    ident = clean_str(data.get('login'), 254, 'email или ник', True)
    password = str(data.get('password') or '')
    ui_lang = data.get('uiLang')

    key = f"login:{request.META.get('REMOTE_ADDR', '')}:{ident.lower()}"
    attempts = cache.get(key, 0)
    if attempts >= LOGIN_ATTEMPTS:
        raise ApiError('Слишком много попыток. Подождите 15 минут.', 429, 'too_many_attempts')

    user = (User.objects.filter(email__iexact=ident).first()
            or User.objects.filter(username__iexact=ident.lstrip('@')).first())
    authenticated = authenticate(request, username=user.username, password=password) if user else None
    if authenticated is None:
        cache.set(key, attempts + 1, LOGIN_WINDOW)
        raise ApiError('Неверный логин или пароль', 401, 'bad_credentials')

    cache.delete(key)
    if ui_lang in settings.ARIA_UI_LANGS:
        authenticated.ui_lang = ui_lang
        authenticated.save(update_fields=['ui_lang'])
    login(request, authenticated)
    return {'me': serialize_me(authenticated)}


@api(methods=('POST',), auth=True)
def course_enroll(request):
    data = read_json(request)
    language = _language_or_none(data.get('iso'))
    if language is None:
        raise ApiError('Такого языка нет в каталоге')
    if not language.is_study_language:
        raise ApiError('Выберите один из 62 иранских языков для изучения')

    enrollment, _ = UserLanguage.objects.get_or_create(
        user=request.user,
        language=language,
        defaults={'level': None},
    )
    enrollment.is_studying = True
    if data.get('activate', True):
        UserLanguage.objects.filter(
            user=request.user, is_studying=True,
        ).exclude(pk=enrollment.pk).update(is_active=False)
        enrollment.is_active = True
    enrollment.save(update_fields=['is_studying', 'is_active'])
    return {'me': serialize_me(request.user)}


@api(methods=('POST',))
def password_reset(request):
    key = f"password-reset:{request.META.get('REMOTE_ADDR', '')}"
    attempts = cache.get(key, 0)
    if attempts >= PASSWORD_RESET_ATTEMPTS:
        raise ApiError('Слишком много запросов. Попробуйте позже.', 429, 'too_many_attempts')
    cache.set(key, attempts + 1, PASSWORD_RESET_WINDOW)

    data = read_json(request)
    email = clean_str(data.get('email'), 254, 'email', True).lower()
    form = PasswordResetForm({'email': email})
    if not form.is_valid():
        raise ApiError('Введите корректный email')
    try:
        form.save(
            request=request,
            use_https=request.is_secure(),
            from_email=settings.DEFAULT_FROM_EMAIL,
            subject_template_name='registration/password_reset_subject.txt',
            email_template_name='registration/password_reset_email.txt',
        )
    except (OSError, smtplib.SMTPException):
        raise ApiError('Не удалось отправить письмо. Попробуйте позже.', 503, 'email_unavailable')
    return {'ok': True}


@api(methods=('POST',))
def password_reset_confirm(request):
    data = read_json(request)
    uidb64 = clean_str(data.get('uid'), 128, 'uid', True)
    token = clean_str(data.get('token'), 128, 'token', True)
    try:
        user_id = force_str(urlsafe_base64_decode(uidb64))
    except (TypeError, ValueError, UnicodeDecodeError, OverflowError):
        raise ApiError('Ссылка восстановления недействительна или устарела', 400, 'invalid_reset_token')

    user = User.objects.filter(pk=user_id).first()
    if user is None or not default_token_generator.check_token(user, token):
        raise ApiError('Ссылка восстановления недействительна или устарела', 400, 'invalid_reset_token')

    form = SetPasswordForm(user, {
        'new_password1': data.get('password', ''),
        'new_password2': data.get('passwordConfirmation', ''),
    })
    if not form.is_valid():
        errors = [str(error) for messages in form.errors.values() for error in messages]
        raise ApiError(' '.join(errors) or 'Пароль не прошёл проверку')
    form.save()
    return {'ok': True}


@api(methods=('POST',))
def logout_view(request):
    logout(request)
    return {'ok': True}


@ensure_csrf_cookie
@api()
def me(request):
    if not request.user.is_authenticated:
        return {'me': None}
    return {'me': serialize_me(request.user)}


@api(methods=('POST',), auth=True)
def update_me(request):
    data = read_json(request)
    user = request.user

    if 'name' in data:
        user.display_name = clean_str(data['name'], 60, 'имя', True)
    if 'bio' in data:
        user.bio = clean_str(data['bio'], 300, 'о себе')
    if data.get('uiLang') in settings.ARIA_UI_LANGS:
        user.ui_lang = data['uiLang']
    if 'nativeLanguage' in data:
        user.native_language = _language_or_none(data['nativeLanguage'])
    if isinstance(data.get('settings'), dict):
        merged = dict(user.settings_json or {})
        for key in ('showIPA', 'autoAudio', 'notifications'):
            if key in data['settings']:
                merged[key] = bool(data['settings'][key])
        user.settings_json = merged
    user.save()
    return {'me': serialize_me(user)}


@api(methods=('POST',), auth=True)
def known_language_set(request):
    data = read_json(request)
    lang = _language_or_none(data.get('iso'))
    if lang is None:
        raise ApiError('Укажите язык')
    level = data.get('level')
    if level not in dict(UserLanguage.LEVELS):
        raise ApiError('Некорректный уровень')
    UserLanguage.objects.update_or_create(
        user=request.user, language=lang, defaults={'level': level},
    )
    return {'me': serialize_me(request.user)}


@api(methods=('POST',), auth=True)
def known_language_remove(request):
    data = read_json(request)
    languages = UserLanguage.objects.filter(user=request.user, language__code=data.get('iso'))
    languages.filter(is_studying=True).update(level=None)
    languages.filter(is_studying=False).delete()
    return {'me': serialize_me(request.user)}
