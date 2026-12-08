from django.contrib import admin

from .models import Lesson, LessonConcept, Unit


class LessonInline(admin.TabularInline):
    model = Lesson
    extra = 0
    fields = ('position', 'title', 'xp_reward')
    show_change_link = True


@admin.register(Unit)
class UnitAdmin(admin.ModelAdmin):
    list_display = ('__str__', 'language', 'position', 'category_code')
    list_filter = ('language',)
    search_fields = ('category_code',)
    raw_id_fields = ('language',)
    exclude = ('is_auto',)
    inlines = [LessonInline]


class LessonConceptInline(admin.TabularInline):
    model = LessonConcept
    extra = 0
    raw_id_fields = ('concept',)


@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ('__str__', 'unit', 'position', 'xp_reward')
    raw_id_fields = ('unit',)
    inlines = [LessonConceptInline]
