import json
from pathlib import Path

from django.core.management.base import BaseCommand

from apps.catalog.models import Language, LanguageMeta

DATA_FILE = Path(__file__).resolve().parents[2] / 'data' / 'language_meta.json'


class Command(BaseCommand):
    help = (
        'Заполняет значки, направление письма, системы письма и таджикские названия '
        'языков по файлу data/language_meta.json. Языки ищутся по коду (languages.code).'
    )

    def handle(self, *args, **options):
        rows = json.loads(DATA_FILE.read_text(encoding='utf-8'))
        languages = {lang.code: lang for lang in Language.objects.all()}

        updated, missing = 0, []
        for row in rows:
            language = languages.get(row['iso'])
            if language is None:
                missing.append(row['iso'])
                continue
            LanguageMeta.objects.update_or_create(
                language=language,
                defaults={
                    'glyph': row['glyph'],
                    'is_rtl': row['rtl'],
                    'scripts': row['scripts'],
                    'name_tgk': row['name_tgk'],
                },
            )
            updated += 1

        self.stdout.write(self.style.SUCCESS(f'Обновлено языков: {updated}'))
        if missing:
            self.stdout.write(self.style.WARNING(
                'Нет в вашей таблице languages (другой код?): ' + ', '.join(missing)
            ))
            self.stdout.write(
                'Для них значок возьмётся из родного названия, а направление письма '
                'определится по системе письма слов. При желании поправьте вручную в админке.'
            )
        known = set(languages)
        extra = sorted(known - {row['iso'] for row in rows})
        if extra:
            self.stdout.write('Языки базы без данных в файле: ' + ', '.join(extra))
