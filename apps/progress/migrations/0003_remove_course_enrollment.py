from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [
        ('accounts', '0002_merge_user_languages'),
        ('progress', '0002_remove_xp_and_streak_fields'),
    ]

    operations = [
        migrations.DeleteModel(
            name='CourseEnrollment',
        ),
    ]
