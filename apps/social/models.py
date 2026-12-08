from django.conf import settings
from django.db import models

User = settings.AUTH_USER_MODEL


class Follow(models.Model):
    follower = models.ForeignKey(User, models.CASCADE, related_name='follows_out')
    followee = models.ForeignKey(User, models.CASCADE, related_name='follows_in')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['follower', 'followee'], name='uniq_follow'),
            models.CheckConstraint(
                condition=~models.Q(follower=models.F('followee')), name='no_self_follow',
            ),
        ]
        verbose_name = 'подписка'
        verbose_name_plural = 'подписки'


class Block(models.Model):
    """Блокировка: заблокированный не может писать блокирующему."""

    blocker = models.ForeignKey(User, models.CASCADE, related_name='blocks_out')
    blocked = models.ForeignKey(User, models.CASCADE, related_name='blocks_in')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['blocker', 'blocked'], name='uniq_block'),
            models.CheckConstraint(
                condition=~models.Q(blocker=models.F('blocked')), name='no_self_block',
            ),
        ]
        verbose_name = 'блокировка'
        verbose_name_plural = 'блокировки'


class Thread(models.Model):
    DIRECT, GROUP, CHANNEL = 'direct', 'group', 'channel'
    KINDS = [(DIRECT, 'Личный'), (GROUP, 'Группа'), (CHANNEL, 'Канал языка')]

    kind = models.CharField(max_length=7, choices=KINDS)
    title = models.CharField(max_length=120, blank=True)
    language = models.ForeignKey(
        'catalog.Language', models.CASCADE, null=True, blank=True, related_name='+',
        help_text='Для каналов языков',
    )
    direct_key = models.CharField(max_length=80, null=True, blank=True, unique=True)
    created_by = models.ForeignKey(User, models.SET_NULL, null=True, blank=True, related_name='+')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['language'], condition=models.Q(kind='channel'), name='uniq_channel_per_language',
            ),
        ]
        verbose_name = 'чат'
        verbose_name_plural = 'чаты'

    def __str__(self):
        return self.title or f'{self.kind} {self.pk}'


class ThreadMember(models.Model):
    ADMIN, MEMBER = 'admin', 'member'

    thread = models.ForeignKey(Thread, models.CASCADE, related_name='members')
    user = models.ForeignKey(User, models.CASCADE, related_name='thread_memberships')
    role = models.CharField(max_length=6, default=MEMBER)
    last_read_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['thread', 'user'], name='uniq_thread_member'),
        ]
        verbose_name = 'участник чата'
        verbose_name_plural = 'участники чатов'


class Message(models.Model):
    thread = models.ForeignKey(Thread, models.CASCADE, related_name='messages')
    sender = models.ForeignKey(User, models.SET_NULL, null=True, related_name='+')
    text = models.TextField(max_length=2000)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['id']
        indexes = [models.Index(fields=['thread', 'id'])]
        verbose_name = 'сообщение'
        verbose_name_plural = 'сообщения'


class Report(models.Model):
    """Жалоба на пользователя или сообщение — читает модератор в админке."""

    reporter = models.ForeignKey(User, models.CASCADE, related_name='+')
    target_user = models.ForeignKey(User, models.SET_NULL, null=True, blank=True, related_name='+')
    message = models.ForeignKey(Message, models.SET_NULL, null=True, blank=True, related_name='+')
    reason = models.CharField(max_length=300)
    created_at = models.DateTimeField(auto_now_add=True)
    is_resolved = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'жалоба'
        verbose_name_plural = 'жалобы'
