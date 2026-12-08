from django.db import models


class Unit(models.Model):
    """Раздел курса («Природа», «Семья»), создаваемый вручную в админке."""

    language = models.ForeignKey('catalog.Language', models.CASCADE, related_name='+')
    position = models.PositiveIntegerField(default=0)
    category_code = models.CharField(max_length=60, blank=True)
    title = models.JSONField(
        'название', default=dict, help_text='{"ru": "...", "tgk": "...", "en": "...", "fa": "..."}',
    )
    is_auto = models.BooleanField(
        'создан автоматически', default=False,
        help_text='Историческая отметка старых автоматически созданных разделов.',
    )

    class Meta:
        ordering = ['language_id', 'position']
        verbose_name = 'раздел курса'
        verbose_name_plural = 'разделы курса'

    def __str__(self):
        return self.title.get('ru') or self.category_code or f'Раздел {self.pk}'


class Lesson(models.Model):
    unit = models.ForeignKey(Unit, models.CASCADE, related_name='lessons')
    position = models.PositiveIntegerField(default=0)
    title = models.JSONField('название', default=dict)
    xp_reward = models.PositiveIntegerField('XP за урок', default=50)

    class Meta:
        ordering = ['unit_id', 'position']
        verbose_name = 'урок'
        verbose_name_plural = 'уроки'

    def __str__(self):
        return self.title.get('ru') or f'Урок {self.pk}'


class LessonConcept(models.Model):
    """Понятия урока: слова на изучаемом языке берутся из словаря по паре
    (язык раздела, понятие)."""

    lesson = models.ForeignKey(Lesson, models.CASCADE, related_name='lesson_concepts')
    concept = models.ForeignKey('catalog.Concept', models.CASCADE, related_name='+')
    position = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['lesson_id', 'position']
        constraints = [
            models.UniqueConstraint(fields=['lesson', 'concept'], name='uniq_lesson_concept'),
        ]
        verbose_name = 'понятие урока'
        verbose_name_plural = 'понятия урока'
