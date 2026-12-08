from django.contrib import admin

from .models import CourseEnrollment, LessonCompletion, UserStats, WordProgress


@admin.register(UserStats)
class UserStatsAdmin(admin.ModelAdmin):
    list_display = ('user', 'xp', 'streak', 'best_streak', 'last_active')
    search_fields = ('user__username',)
    raw_id_fields = ('user',)


@admin.register(CourseEnrollment)
class CourseEnrollmentAdmin(admin.ModelAdmin):
    list_display = ('user', 'language', 'xp', 'is_active')
    list_filter = ('language',)
    raw_id_fields = ('user', 'language')


@admin.register(LessonCompletion)
class LessonCompletionAdmin(admin.ModelAdmin):
    list_display = ('user', 'lesson', 'times', 'best_accuracy', 'completed_at')
    raw_id_fields = ('user', 'lesson')


@admin.register(WordProgress)
class WordProgressAdmin(admin.ModelAdmin):
    list_display = ('user', 'entry', 'box', 'correct_count', 'wrong_count', 'next_review')
    raw_id_fields = ('user', 'entry')
