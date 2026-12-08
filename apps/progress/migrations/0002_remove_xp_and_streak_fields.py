from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [
        ('progress', '0001_initial'),
    ]

    operations = [
        migrations.RemoveField(model_name='userstats', name='xp'),
        migrations.RemoveField(model_name='userstats', name='streak'),
        migrations.RemoveField(model_name='userstats', name='best_streak'),
        migrations.RemoveField(model_name='userstats', name='last_active'),
        migrations.RemoveField(model_name='courseenrollment', name='xp'),
    ]
