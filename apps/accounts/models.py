import uuid

from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Пользователь Aria. Идентификатор — UUID: он же хранится в
    dictionary.created_by и dictionary.audio_author_id.
    username — публичный ник (@nick), email используется для входа."""

    UI_LANG_CHOICES = [('ru', 'Русский'), ('tgk', 'Тоҷикӣ'), ('en', 'English'), ('fa', 'فارسی')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email = models.EmailField('email', unique=True)
    display_name = models.CharField('отображаемое имя', max_length=60)
    bio = models.CharField('о себе', max_length=300, blank=True)
    native_language = models.ForeignKey(
        'catalog.Language', models.SET_NULL, null=True, blank=True, related_name='+',
        verbose_name='родной язык',
    )
    ui_lang = models.CharField('язык интерфейса', max_length=3, choices=UI_LANG_CHOICES, default='ru')
    license_accepted_at = models.DateTimeField('согласие с CC BY-SA', null=True, blank=True)
    settings_json = models.JSONField(
        'настройки', default=dict, blank=True,
        help_text='showIPA, autoAudio, notifications',
    )

    REQUIRED_FIELDS = ['email', 'display_name']

    class Meta:
        verbose_name = 'пользователь'
        verbose_name_plural = 'пользователи'

    def __str__(self):
        return self.display_name or self.username

    @property
    def handle(self) -> str:
        return '@' + self.username


class KnownLanguage(models.Model):
    """«Языковой паспорт»: языки, которые человек знает, и уровень."""

    LEVELS = [
        ('native', 'Родной'),
        ('c1', 'C1 · Свободно'),
        ('b2', 'B2 · Разговорный'),
        ('b1', 'B1 · Средний'),
        ('a2', 'A2 · Начальный'),
        ('a1', 'A1 · Азы'),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, models.CASCADE, related_name='known_languages')
    language = models.ForeignKey('catalog.Language', models.CASCADE, related_name='+')
    level = models.CharField(max_length=6, choices=LEVELS)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['user', 'language'], name='uniq_known_language'),
        ]
        verbose_name = 'известный язык'
        verbose_name_plural = 'известные языки'

    def __str__(self):
        return f'{self.user_id}: {self.language_id} {self.level}'
