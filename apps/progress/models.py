from django.conf import settings
from django.db import models


class UserStats(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, models.CASCADE, related_name='stats')
    xp = models.PositiveIntegerField(default=0)
    streak = models.PositiveIntegerField(default=0)
    best_streak = models.PositiveIntegerField(default=0)
    last_active = models.DateField(null=True, blank=True)
    counters = models.JSONField(
        default=dict, blank=True,
        help_text='Счётчики для достижений: cognate_compares, votes_cast...',
    )

    class Meta:
        verbose_name = 'статистика'
        verbose_name_plural = 'статистика'

    def __str__(self):
        return f'{self.user_id}: {self.xp} XP'


class CourseEnrollment(models.Model):
    """Курс (изучаемый язык) пользователя."""

    user = models.ForeignKey(settings.AUTH_USER_MODEL, models.CASCADE, related_name='enrollments')
    language = models.ForeignKey('catalog.Language', models.CASCADE, related_name='+')
    xp = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField('основной курс', default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['user', 'language'], name='uniq_enrollment'),
        ]
        verbose_name = 'курс пользователя'
        verbose_name_plural = 'курсы пользователей'


class LessonCompletion(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, models.CASCADE, related_name='completions')
    lesson = models.ForeignKey('learning.Lesson', models.CASCADE, related_name='completions')
    best_accuracy = models.FloatField(default=0)
    times = models.PositiveIntegerField(default=1)
    completed_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['user', 'lesson'], name='uniq_completion'),
        ]
        verbose_name = 'пройденный урок'
        verbose_name_plural = 'пройденные уроки'


class WordProgress(models.Model):
    """Повторение слов по системе Лейтнера."""

    user = models.ForeignKey(settings.AUTH_USER_MODEL, models.CASCADE, related_name='word_progress')
    entry = models.ForeignKey(
        'catalog.DictionaryEntry', models.CASCADE, related_name='+', db_constraint=False,
    )
    box = models.PositiveSmallIntegerField(default=1)
    correct_count = models.PositiveIntegerField(default=0)
    wrong_count = models.PositiveIntegerField(default=0)
    next_review = models.DateField(null=True, blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['user', 'entry'], name='uniq_word_progress'),
        ]
        indexes = [models.Index(fields=['user', 'next_review'])]
        verbose_name = 'прогресс по слову'
        verbose_name_plural = 'прогресс по словам'
