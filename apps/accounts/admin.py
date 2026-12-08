from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin
from django.contrib.auth.forms import UserChangeForm, UserCreationForm

from .models import User, UserLanguage

admin.site.site_header = 'Aria · модерация'
admin.site.site_title = 'Aria'
admin.site.index_title = 'Управление приложением'


class AriaUserCreationForm(UserCreationForm):
    class Meta(UserCreationForm.Meta):
        model = User
        fields = ('username', 'email', 'display_name')


class AriaUserChangeForm(UserChangeForm):
    class Meta(UserChangeForm.Meta):
        model = User
        fields = '__all__'


class UserLanguageInline(admin.TabularInline):
    model = UserLanguage
    extra = 0
    raw_id_fields = ('language',)
    fields = ('language', 'level', 'is_studying', 'is_active', 'created_at')
    readonly_fields = ('created_at',)


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    form = AriaUserChangeForm
    add_form = AriaUserCreationForm
    list_display = ('username', 'display_name', 'email', 'ui_lang', 'is_staff', 'is_active', 'date_joined')
    search_fields = ('username', 'display_name', 'email')
    list_filter = ('is_staff', 'is_active', 'ui_lang')
    raw_id_fields = ('native_language',)
    fieldsets = DjangoUserAdmin.fieldsets + (
        ('Aria', {'fields': ('display_name', 'bio', 'native_language', 'ui_lang',
                             'license_accepted_at', 'settings_json')}),
    )
    add_fieldsets = DjangoUserAdmin.add_fieldsets + (
        ('Aria', {'fields': ('email', 'display_name')}),
    )
    inlines = [UserLanguageInline]
