from django.db import migrations, models
import django.db.models.deletion
import django.utils.timezone


def copy_enrollments(apps, schema_editor):
    UserLanguage = apps.get_model('accounts', 'UserLanguage')
    CourseEnrollment = apps.get_model('progress', 'CourseEnrollment')
    database = schema_editor.connection.alias

    for enrollment in CourseEnrollment.objects.using(database).all().iterator():
        existing = UserLanguage.objects.using(database).filter(
            user_id=enrollment.user_id,
            language_id=enrollment.language_id,
        )
        if existing.exists():
            existing.update(
                is_studying=True,
                is_active=enrollment.is_active,
                created_at=enrollment.created_at,
            )
        else:
            UserLanguage.objects.using(database).create(
                user_id=enrollment.user_id,
                language_id=enrollment.language_id,
                level=None,
                is_studying=True,
                is_active=enrollment.is_active,
                created_at=enrollment.created_at,
            )


def restore_enrollments(apps, schema_editor):
    UserLanguage = apps.get_model('accounts', 'UserLanguage')
    CourseEnrollment = apps.get_model('progress', 'CourseEnrollment')
    database = schema_editor.connection.alias

    CourseEnrollment.objects.using(database).bulk_create([
        CourseEnrollment(
            user_id=language.user_id,
            language_id=language.language_id,
            is_active=language.is_active,
            created_at=language.created_at,
        )
        for language in UserLanguage.objects.using(database).filter(is_studying=True).iterator()
    ], ignore_conflicts=True)
    UserLanguage.objects.using(database).filter(level__isnull=True).delete()


class Migration(migrations.Migration):
    dependencies = [
        ('accounts', '0001_initial'),
        ('progress', '0002_remove_xp_and_streak_fields'),
    ]

    operations = [
        migrations.RenameModel(
            old_name='KnownLanguage',
            new_name='UserLanguage',
        ),
        migrations.AlterField(
            model_name='userlanguage',
            name='user',
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.CASCADE,
                related_name='languages',
                to='accounts.user',
            ),
        ),
        migrations.AlterField(
            model_name='userlanguage',
            name='level',
            field=models.CharField(
                blank=True,
                choices=[
                    ('native', 'Родной'),
                    ('c1', 'C1 · Свободно'),
                    ('b2', 'B2 · Разговорный'),
                    ('b1', 'B1 · Средний'),
                    ('a2', 'A2 · Начальный'),
                    ('a1', 'A1 · Азы'),
                ],
                max_length=6,
                null=True,
            ),
        ),
        migrations.AddField(
            model_name='userlanguage',
            name='is_studying',
            field=models.BooleanField(default=False),
        ),
        migrations.AddField(
            model_name='userlanguage',
            name='is_active',
            field=models.BooleanField(default=False),
        ),
        migrations.AddField(
            model_name='userlanguage',
            name='created_at',
            field=models.DateTimeField(default=django.utils.timezone.now),
        ),
        migrations.RemoveConstraint(
            model_name='userlanguage',
            name='uniq_known_language',
        ),
        migrations.AddConstraint(
            model_name='userlanguage',
            constraint=models.UniqueConstraint(
                fields=('user', 'language'),
                name='uniq_user_language',
            ),
        ),
        migrations.AddConstraint(
            model_name='userlanguage',
            constraint=models.CheckConstraint(
                condition=models.Q(is_active=False) | models.Q(is_studying=True),
                name='active_language_must_be_studying',
            ),
        ),
        migrations.RunPython(copy_enrollments, restore_enrollments),
    ]
