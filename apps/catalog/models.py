"""Исходные таблицы Supabase: языки, понятия, словарь.

Все модели здесь `managed = False`: Django читает и пишет в уже существующие
таблицы, но никогда не создаёт, не меняет и не удаляет их.
Объявлены только колонки, которые есть в базе (8 таблиц + колонки миграции 001).
"""
from django.db import models
from django.utils import timezone


class LanguageFamily(models.Model):
    id = models.BigAutoField(primary_key=True)
    name_ru = models.TextField()
    name_en = models.TextField()

    class Meta:
        managed = False
        db_table = 'language_families'
        verbose_name = 'языковая семья'
        verbose_name_plural = 'языковые семьи'

    def __str__(self):
        return self.name_ru


class Branch(models.Model):
    id = models.BigAutoField(primary_key=True)
    family = models.ForeignKey(LanguageFamily, models.DO_NOTHING, related_name='branches')
    name_ru = models.TextField()
    name_en = models.TextField()

    class Meta:
        managed = False
        db_table = 'branches'
        verbose_name = 'ветвь'
        verbose_name_plural = 'ветви'

    def __str__(self):
        return self.name_ru


class LanguageGroup(models.Model):
    id = models.BigAutoField(primary_key=True)
    branch = models.ForeignKey(Branch, models.DO_NOTHING, related_name='groups')
    parent_group = models.ForeignKey(
        'self', models.DO_NOTHING, null=True, blank=True, related_name='children',
    )
    name_ru = models.TextField()
    name_en = models.TextField()

    class Meta:
        managed = False
        db_table = 'language_groups'
        verbose_name = 'группа языков'
        verbose_name_plural = 'группы языков'

    def __str__(self):
        return self.name_ru


class Language(models.Model):
    id = models.BigAutoField(primary_key=True)
    group = models.ForeignKey(
        LanguageGroup, models.DO_NOTHING, null=True, blank=True, related_name='languages',
    )
    code = models.TextField()
    name_ru = models.TextField()
    name_en = models.TextField()
    native_name = models.TextField(null=True, blank=True)

    class Meta:
        managed = False
        db_table = 'languages'
        ordering = ['name_ru']
        verbose_name = 'язык'
        verbose_name_plural = 'языки'

    @property
    def is_study_language(self):
        return self.code != 'rus'

    def __str__(self):
        return f'{self.name_ru} ({self.code})'


class Concept(models.Model):
    id = models.BigAutoField(primary_key=True)
    meaning_en = models.TextField()
    category_code = models.TextField(null=True, blank=True)
    part_of_speech = models.TextField(null=True, blank=True)
    difficulty_level = models.IntegerField(null=True, blank=True)

    class Meta:
        managed = False
        db_table = 'concepts'
        verbose_name = 'понятие'
        verbose_name_plural = 'понятия'

    def __str__(self):
        return self.meaning_en


class DictionaryEntry(models.Model):
    id = models.BigAutoField(primary_key=True)
    language = models.ForeignKey(Language, models.DO_NOTHING, related_name='entries')
    concept = models.ForeignKey(Concept, models.DO_NOTHING, related_name='entries')
    word_native = models.TextField()
    transcription = models.TextField(null=True, blank=True)
    audio_url = models.TextField(null=True, blank=True)
    # колонки из миграции 001
    dialect = models.TextField(null=True, blank=True)
    script_type = models.TextField(null=True, blank=True)
    created_by = models.UUIDField(null=True, blank=True)
    audio_author = models.UUIDField(null=True, blank=True, db_column='audio_author_id')
    is_verified = models.BooleanField(default=False)
    confirmations_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(default=timezone.now)

    class Meta:
        managed = False
        db_table = 'dictionary'
        verbose_name = 'слово'
        verbose_name_plural = 'словарь'

    def __str__(self):
        return self.word_native


class WordExample(models.Model):
    id = models.BigAutoField(primary_key=True)
    dictionary = models.ForeignKey(DictionaryEntry, models.DO_NOTHING, related_name='examples')
    example_text = models.TextField()
    translations = models.JSONField(null=True, blank=True)

    class Meta:
        managed = False
        db_table = 'word_examples'
        verbose_name = 'пример'
        verbose_name_plural = 'примеры'

    def __str__(self):
        return self.example_text


class WordLink(models.Model):
    id = models.BigAutoField(primary_key=True)
    word_id_1 = models.BigIntegerField()
    word_id_2 = models.BigIntegerField()
    link_type = models.TextField()

    class Meta:
        managed = False
        db_table = 'word_links'
        verbose_name = 'связь слов'
        verbose_name_plural = 'связи слов'

    def __str__(self):
        return f'{self.word_id_1} — {self.link_type} — {self.word_id_2}'


class LanguageMeta(models.Model):
    """Данные для интерфейса, которых нет в исходной таблице languages:
    значок, направление письма и системы письма языка. Хранятся отдельно,
    чтобы не менять вашу таблицу."""

    language = models.OneToOneField(Language, models.CASCADE, related_name='meta')
    glyph = models.CharField('значок', max_length=8, blank=True)
    name_tgk = models.CharField('название по-таджикски', max_length=80, blank=True)
    is_rtl = models.BooleanField('письмо справа налево', default=False)
    scripts = models.JSONField('системы письма', default=list, blank=True)

    class Meta:
        verbose_name = 'настройки языка'
        verbose_name_plural = 'настройки языков'

    def __str__(self):
        return f'{self.language.code}: {self.glyph}'
