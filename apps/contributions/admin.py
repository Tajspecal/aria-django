from datetime import date

from django.contrib import admin, messages
from django.core.exceptions import PermissionDenied
from django.http import HttpResponse
from django.shortcuts import redirect, render
from django.urls import path
from django.utils import timezone

from . import prompt, services
from .models import ExportBatch, Submission, WordVote


def _csv_response(text: str, filename: str) -> HttpResponse:
    response = HttpResponse(text, content_type='text/csv; charset=utf-8')
    response['Content-Disposition'] = f'attachment; filename="{filename}"'
    return response


@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display = ('id', 'source_word', 'target_word', 'target_language', 'ui_lang',
                    'status', 'author', 'created_at')
    list_filter = ('status', 'target_language', 'ui_lang')
    search_fields = ('source_word', 'target_word', 'author__username')
    raw_id_fields = ('author', 'target_language', 'reviewed_by', 'batch')
    readonly_fields = ('created_at', 'reviewed_by', 'reviewed_at', 'resulting_entry_id',
                       'resulting_concept_id', 'license_accepted')
    actions = ['export_selected', 'reject_selected']
    change_list_template = 'admin/contributions/submission/change_list.html'

    # --- проверка прав для собственных страниц ---
    def _require_change(self, request):
        if not self.has_change_permission(request):
            raise PermissionDenied

    def _context(self, request, title):
        return {**self.admin_site.each_context(request), 'title': title, 'opts': self.model._meta}

    # --- действия над выбранными строками ---
    @admin.action(description='Выгрузить выбранные заявки в CSV для ИИ')
    def export_selected(self, request, queryset):
        queryset = queryset.filter(status__in=services.OPEN_STATUSES)
        if not queryset.exists():
            self.message_user(request, 'Среди выбранных нет необработанных заявок.', messages.WARNING)
            return None
        text, batch = services.export_submissions(queryset, request.user)
        return _csv_response(text, f'aria_submissions_{date.today().isoformat()}_batch{batch.pk}.csv')

    @admin.action(description='Отклонить выбранные заявки')
    def reject_selected(self, request, queryset):
        count = queryset.filter(status__in=services.OPEN_STATUSES).update(
            status=Submission.REJECTED, reviewed_by=request.user, reviewed_at=timezone.now(),
            review_note='Отклонено модератором',
        )
        self.message_user(request, f'Отклонено заявок: {count}')

    # --- страницы выгрузки и загрузки ---
    def get_urls(self):
        wrap = self.admin_site.admin_view
        custom = [
            path('export-new/', wrap(self.export_new_view), name='contributions_submission_export_new'),
            path('import/', wrap(self.import_view), name='contributions_submission_import'),
            path('prompt/', wrap(self.prompt_view), name='contributions_submission_prompt'),
            path('existing-concepts/', wrap(self.concepts_view), name='contributions_submission_concepts'),
        ]
        return custom + super().get_urls()

    def export_new_view(self, request):
        self._require_change(request)
        queryset = Submission.objects.filter(status=Submission.PENDING).order_by('id')
        if not queryset.exists():
            self.message_user(request, 'Новых заявок нет.', messages.INFO)
            return redirect('..')
        text, batch = services.export_submissions(queryset, request.user)
        return _csv_response(text, f'aria_submissions_{date.today().isoformat()}_batch{batch.pk}.csv')

    def concepts_view(self, request):
        self._require_change(request)
        return _csv_response(services.existing_concepts_csv(), 'existing_concepts.csv')

    def prompt_view(self, request):
        self._require_change(request)
        categories, parts, _ = services.known_values()
        text = prompt.build_ai_prompt(categories=categories, parts_of_speech=sorted(parts))
        if request.GET.get('download'):
            response = HttpResponse(text, content_type='text/plain; charset=utf-8')
            response['Content-Disposition'] = 'attachment; filename="aria_ai_instruction.txt"'
            return response
        context = self._context(request, 'Инструкция для ИИ')
        context['prompt_text'] = text
        return render(request, 'admin/contributions/prompt.html', context)

    def import_view(self, request):
        self._require_change(request)
        context = self._context(request, 'Загрузка ответа ИИ')

        if request.method == 'POST':
            step = request.POST.get('step')
            text = request.POST.get('csv_text', '')
            upload = request.FILES.get('csv_file')
            if upload is not None:
                text = upload.read().decode('utf-8-sig', errors='replace')

            parsed = services.parse_and_check(text)

            if step == 'apply':
                if parsed['file_errors']:
                    self.message_user(request, ' '.join(parsed['file_errors']), messages.ERROR)
                    return redirect('.')
                summary = services.apply_rows(
                    parsed['rows'], request.user,
                    include_ambiguous=bool(request.POST.get('include_ambiguous')),
                )
                self.message_user(
                    request,
                    f"Готово: новых понятий {summary['concepts']}, новых слов {summary['entries']}, "
                    f"привязано к существующим {summary['attached']}, пропущено {summary['skipped']}.",
                    messages.SUCCESS,
                )
                for error in summary['errors']:
                    self.message_user(request, error, messages.WARNING)
                return redirect('..')

            rows = parsed['rows']
            context.update({
                'parsed': parsed,
                'csv_text': text,
                'importable': sum(1 for r in rows if not r['errors'] and not r['data']['ambiguous']),
                'ambiguous': sum(1 for r in rows if not r['errors'] and r['data']['ambiguous']),
                'failed': sum(1 for r in rows if r['errors']),
            })
        return render(request, 'admin/contributions/import.html', context)


@admin.register(ExportBatch)
class ExportBatchAdmin(admin.ModelAdmin):
    list_display = ('id', 'created_at', 'created_by', 'count', 'note')
    raw_id_fields = ('created_by',)
    readonly_fields = ('created_at', 'count')


@admin.register(WordVote)
class WordVoteAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'value', 'submission', 'entry', 'suggestion', 'updated_at')
    list_filter = ('value',)
    search_fields = ('user__username', 'suggestion')
    raw_id_fields = ('user', 'submission', 'entry')
