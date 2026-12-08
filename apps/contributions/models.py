from django.conf import settings
from django.db import models
from django.db.models import Q

User = settings.AUTH_USER_MODEL


class ExportBatch(models.Model):
    """Одна выгрузка заявок для обработки ИИ."""

    created_by = models.ForeignKey(User, models.SET_NULL, null=True, related_name='+')
    created_at = models.DateTimeField(auto_now_add=True)
    count = models.PositiveIntegerField(default=0)
    note = models.CharField(max_length=200, blank=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'выгрузка для ИИ'
        verbose_name_plural = 'выгрузки для ИИ'

    def __str__(self):
        return f'Выгрузка №{self.pk} ({self.count})'


class Submission(models.Model):
    """Пара слов от пользователя: слово на языке интерфейса и слово на изучаемом
    языке. Понятие определяется позже при обработке."""

    PENDING, EXPORTED, APPROVED, REJECTED, WITHDRAWN = (
        'pending', 'exported', 'approved', 'rejected', 'withdrawn',
    )
    STATUSES = [
        (PENDING, 'Новая'),
        (EXPORTED, 'Выгружена'),
        (APPROVED, 'Принята'),
        (REJECTED, 'Отклонена'),
        (WITHDRAWN, 'Отозвана'),
    ]
    SCRIPTS = [('cyrillic', 'Кириллица'), ('latin', 'Латиница'), ('arabic', 'Арабская графика')]

    author = models.ForeignKey(User, models.CASCADE, related_name='submissions')
    ui_lang = models.CharField('язык слова-подсказки', max_length=3)
    source_word = models.CharField('слово на языке интерфейса', max_length=200)
    target_language = models.ForeignKey(
        'catalog.Language', models.PROTECT, related_name='+', verbose_name='изучаемый язык',
    )
    target_word = models.CharField('слово на изучаемом языке', max_length=200)
    transcription = models.CharField(max_length=200, blank=True)
    dialect = models.CharField(max_length=80, blank=True)
    script_type = models.CharField(max_length=10, choices=SCRIPTS, default='cyrillic')
    note = models.CharField('пояснение', max_length=300, blank=True)
    example = models.CharField(max_length=400, blank=True)
    example_translation = models.CharField(max_length=400, blank=True)
    license_accepted = models.BooleanField(default=False)

    status = models.CharField(max_length=10, choices=STATUSES, default=PENDING, db_index=True)
    batch = models.ForeignKey(ExportBatch, models.SET_NULL, null=True, blank=True, related_name='submissions')
    created_at = models.DateTimeField(auto_now_add=True)
    reviewed_by = models.ForeignKey(User, models.SET_NULL, null=True, blank=True, related_name='+')
    reviewed_at = models.DateTimeField(null=True, blank=True)
    review_note = models.CharField(max_length=300, blank=True)
    resulting_entry_id = models.BigIntegerField(null=True, blank=True)
    resulting_concept_id = models.BigIntegerField(null=True, blank=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [models.Index(fields=['status', 'target_language'])]
        verbose_name = 'заявка на слово'
        verbose_name_plural = 'заявки на слова'

    def __str__(self):
        return f'{self.source_word} → {self.target_word}'


class WordVote(models.Model):
    """Голос «правильно / неправильно / не знаю». До принятия заявки голос
    привязан к заявке, после — к слову словаря (голоса переносятся)."""

    YES, NO, UNSURE = 'yes', 'no', 'unsure'
    VALUES = [(YES, 'Правильно'), (NO, 'Неправильно'), (UNSURE, 'Не знаю')]

    user = models.ForeignKey(User, models.CASCADE, related_name='votes')
    submission = models.ForeignKey(Submission, models.CASCADE, null=True, blank=True, related_name='votes')
    entry = models.ForeignKey(
        'catalog.DictionaryEntry', models.CASCADE, null=True, blank=True, related_name='+',
        db_constraint=False,
    )
    value = models.CharField(max_length=6, choices=VALUES)
    suggestion = models.CharField('как правильно', max_length=200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'submission'], condition=Q(submission__isnull=False),
                name='uniq_vote_user_submission',
            ),
            models.UniqueConstraint(
                fields=['user', 'entry'], condition=Q(entry__isnull=False),
                name='uniq_vote_user_entry',
            ),
            models.CheckConstraint(
                condition=(Q(submission__isnull=False, entry__isnull=True)
                           | Q(submission__isnull=True, entry__isnull=False)),
                name='vote_has_one_target',
            ),
        ]
        verbose_name = 'голос'
        verbose_name_plural = 'голоса'
