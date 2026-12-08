"""Общие помощники JSON API (без DRF)."""
import json
from functools import wraps

from django.conf import settings
from django.http import HttpResponse, JsonResponse


class ApiError(Exception):
    def __init__(self, message='', status=400, code='bad_request'):
        super().__init__(message)
        self.status = status
        self.code = code


def api(methods=('GET',), auth=False):
    """Декоратор: проверка метода и входа, перехват ApiError, ответ в JSON."""
    allowed = tuple(m.upper() for m in methods)

    def decorator(view):
        @wraps(view)
        def wrapper(request, *args, **kwargs):
            if request.method not in allowed:
                return JsonResponse({'error': 'method_not_allowed'}, status=405)
            if auth and not request.user.is_authenticated:
                return JsonResponse(
                    {'error': 'auth_required', 'message': 'Войдите в аккаунт'}, status=401,
                )
            try:
                data = view(request, *args, **kwargs)
            except ApiError as exc:
                return JsonResponse({'error': exc.code, 'message': str(exc)}, status=exc.status)
            if isinstance(data, HttpResponse):
                return data
            return JsonResponse(data, safe=False, json_dumps_params={'ensure_ascii': False})

        return wrapper

    return decorator


def read_json(request) -> dict:
    try:
        data = json.loads(request.body.decode('utf-8') or '{}')
    except (ValueError, UnicodeDecodeError):
        raise ApiError('Некорректный JSON')
    if not isinstance(data, dict):
        raise ApiError('Ожидался объект JSON')
    return data


def clean_str(value, max_len: int, label: str, required: bool = False) -> str:
    text = ('' if value is None else str(value)).strip()
    if required and not text:
        raise ApiError(f'Заполните поле: {label}')
    if len(text) > max_len:
        raise ApiError(f'Поле «{label}» длиннее {max_len} символов')
    return text


def int_param(request, name: str, default: int, minimum: int = 0, maximum: int = 5000) -> int:
    try:
        value = int(request.GET.get(name, default))
    except (TypeError, ValueError):
        value = default
    return max(minimum, min(value, maximum))


def ui_lang_of(request) -> str:
    """Язык интерфейса: параметр ui, иначе настройка пользователя, иначе ru."""
    wanted = request.GET.get('ui')
    if wanted in settings.ARIA_UI_LANGS:
        return wanted
    user = getattr(request, 'user', None)
    if user is not None and user.is_authenticated and user.ui_lang in settings.ARIA_UI_LANGS:
        return user.ui_lang
    return 'ru'
