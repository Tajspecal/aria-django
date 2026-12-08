from django.contrib import admin

from .models import (
    Branch,
    Concept,
    DictionaryEntry,
    Language,
    LanguageFamily,
    LanguageGroup,
    LanguageMeta,
    WordExample,
    WordLink,
)


class LanguageMetaInline(admin.StackedInline):
    model = LanguageMeta
    extra = 0


@admin.register(Language)
class LanguageAdmin(admin.ModelAdmin):
    list_display = ('code', 'name_ru', 'name_en', 'native_name', 'group')
    search_fields = ('code', 'name_ru', 'name_en', 'native_name')
    list_filter = ('group',)
    raw_id_fields = ('group',)
    inlines = [LanguageMetaInline]


@admin.register(Concept)
class ConceptAdmin(admin.ModelAdmin):
    list_display = ('id', 'meaning_en', 'category_code', 'part_of_speech', 'difficulty_level')
    list_filter = ('category_code', 'part_of_speech', 'difficulty_level')
    search_fields = ('meaning_en',)
class WordExampleInline(admin.TabularInline):
    model = WordExample
    extra = 0


@admin.register(DictionaryEntry)
class DictionaryEntryAdmin(admin.ModelAdmin):
    list_display = ('word_native', 'language', 'concept', 'dialect', 'script_type',
                    'is_verified', 'confirmations_count')
    list_filter = ('language', 'is_verified', 'script_type')
    search_fields = ('word_native', 'transcription')
    raw_id_fields = ('language', 'concept')
    readonly_fields = ('created_by', 'audio_author', 'is_verified', 'confirmations_count',
                       'created_at', 'updated_at')
    inlines = [WordExampleInline]


@admin.register(WordLink)
class WordLinkAdmin(admin.ModelAdmin):
    list_display = ('word_id_1', 'link_type', 'word_id_2')
    list_filter = ('link_type',)


admin.site.register(LanguageFamily)
admin.site.register(Branch)
admin.site.register(LanguageGroup)
