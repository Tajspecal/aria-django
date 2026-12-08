from pathlib import Path

from django.conf import settings
from django.contrib import admin
from django.http import HttpResponse
from django.urls import include, path, re_path
from django.views.decorators.cache import never_cache
from django.views.decorators.csrf import ensure_csrf_cookie

FRONTEND_DIR = Path(settings.BASE_DIR) / 'static' / 'aria'


@never_cache
@ensure_csrf_cookie
def index(request):
    """Отдаёт одностраничное приложение и ставит cookie с CSRF-токеном."""
    html = (FRONTEND_DIR / 'index.html').read_text(encoding='utf-8')
    return HttpResponse(html, content_type='text/html; charset=utf-8')


def healthz(request):
    return HttpResponse('ok', content_type='text/plain')


urlpatterns = [
    path('', index),
    path('login', index),
    path('sign_up', index),
    path('forgot-password', index),
    re_path(r'^reset-password/[^/]+/[^/]+$', index),
    path('healthz', healthz),
    path('admin/', admin.site.urls),
    path('api/', include('apps.api.urls')),
]
