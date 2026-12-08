from django.contrib import admin

from .models import LessonCompletion, UserStats, WordProgress


@admin.register(UserStats)
class UserStatsAdmin(admin.ModelAdmin):
    list_display = ('user',)
    search_fields = ('user__username',)
    raw_id_fields = ('user',)


@admin.register(LessonCompletion)
class LessonCompletionAdmin(admin.ModelAdmin):
    list_display = ('user', 'lesson', 'times', 'best_accuracy', 'completed_at')
    raw_id_fields = ('user', 'lesson')


@admin.register(WordProgress)
class WordProgressAdmin(admin.ModelAdmin):
    list_display = ('user', 'entry', 'box', 'correct_count', 'wrong_count', 'next_review')
    raw_id_fields = ('user', 'entry')
