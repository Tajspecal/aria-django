from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [
        ('learning', '0002_alter_unit_is_auto'),
    ]

    operations = [
        migrations.RemoveField(model_name='lesson', name='xp_reward'),
    ]
