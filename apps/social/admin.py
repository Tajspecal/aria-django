from django.contrib import admin

from .models import Block, Follow, Message, Report, Thread, ThreadMember


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = ('id', 'reporter', 'target_user', 'reason', 'is_resolved', 'created_at')
    list_filter = ('is_resolved',)
    search_fields = ('reason', 'reporter__username', 'target_user__username')
    raw_id_fields = ('reporter', 'target_user', 'message')
    actions = ['mark_resolved', 'deactivate_targets']

    @admin.action(description='Отметить жалобы обработанными')
    def mark_resolved(self, request, queryset):
        self.message_user(request, f'Обработано: {queryset.update(is_resolved=True)}')

    @admin.action(description='Заблокировать аккаунты, на которые пожаловались')
    def deactivate_targets(self, request, queryset):
        from apps.accounts.models import User

        ids = set(queryset.exclude(target_user=None).values_list('target_user_id', flat=True))
        count = User.objects.filter(pk__in=ids, is_staff=False).update(is_active=False)
        queryset.update(is_resolved=True)
        self.message_user(request, f'Заблокировано аккаунтов: {count}')


class ThreadMemberInline(admin.TabularInline):
    model = ThreadMember
    extra = 0
    raw_id_fields = ('user',)


@admin.register(Thread)
class ThreadAdmin(admin.ModelAdmin):
    list_display = ('id', 'kind', 'title', 'language', 'created_at')
    list_filter = ('kind',)
    search_fields = ('title',)
    raw_id_fields = ('language', 'created_by')
    inlines = [ThreadMemberInline]

    def save_model(self, request, obj, form, change):
        if obj.kind == Thread.CHANNEL:
            if obj.created_by_id is None or not obj.created_by.is_staff:
                obj.created_by = request.user
            if not obj.title and obj.language_id:
                obj.title = obj.language.name_ru
        super().save_model(request, obj, form, change)


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ('id', 'thread', 'sender', 'short_text', 'created_at')
    search_fields = ('text', 'sender__username')
    raw_id_fields = ('thread', 'sender')

    def save_model(self, request, obj, form, change):
        if obj.sender_id is None:
            obj.sender = request.user
        super().save_model(request, obj, form, change)

    @admin.display(description='Текст')
    def short_text(self, obj):
        return obj.text[:60]


admin.site.register(Follow)
admin.site.register(Block)
