"""Подписки, рейтинг, чаты, жалобы и блокировки."""
from datetime import timedelta

from django.conf import settings
from django.db import IntegrityError, transaction
from django.db.models import Count, Q
from django.utils import timezone

from apps.accounts.models import User
from apps.catalog.models import Language
from apps.progress import rules
from apps.progress.models import CourseEnrollment, UserStats
from apps.social.models import Block, Follow, Message, Report, Thread, ThreadMember

from .utils import ApiError, api, clean_str, int_param, read_json

PAGE = 100


# ---------------------------------------------------------------------------
# Люди
# ---------------------------------------------------------------------------
def _cards(users, viewer) -> list:
    users = list(users)
    ids = [u.id for u in users]
    following = set(Follow.objects.filter(follower=viewer, followee_id__in=ids).values_list('followee_id', flat=True))
    followers = set(Follow.objects.filter(followee=viewer, follower_id__in=ids).values_list('follower_id', flat=True))
    return [
        {
            'id': u.username, 'username': u.username, 'handle': u.handle, 'name': u.display_name,
            'bio': u.bio, 'isFollowing': u.id in following, 'followsYou': u.id in followers,
        }
        for u in users
    ]


@api(auth=True)
def social_lists(request):
    user = request.user
    following = User.objects.filter(follows_in__follower=user, is_active=True).order_by('display_name')
    followers = User.objects.filter(follows_out__followee=user, is_active=True).order_by('display_name')
    return {
        'following': _cards(following, user),
        'followers': _cards(followers, user),
        'channelsCount': ThreadMember.objects.filter(user=user, thread__kind=Thread.CHANNEL).count(),
    }


@api(auth=True)
def users_search(request):
    q = request.GET.get('q', '').strip().lstrip('@')[:40]
    if len(q) < 2:
        return {'users': []}
    users = (User.objects.filter(is_active=True)
             .filter(Q(username__icontains=q) | Q(display_name__icontains=q))
             .exclude(pk=request.user.pk)
             .exclude(blocks_out__blocked=request.user)[:20])
    return {'users': _cards(users, request.user)}


def _target_user(username: str, me) -> User:
    target = User.objects.filter(username__iexact=str(username or '').lstrip('@'), is_active=True).first()
    if target is None:
        raise ApiError('Пользователь не найден', 404, 'not_found')
    if target.pk == me.pk:
        raise ApiError('Это вы', 400, 'self')
    return target


def _is_blocked(a, b) -> bool:
    return Block.objects.filter(Q(blocker=a, blocked=b) | Q(blocker=b, blocked=a)).exists()


@api(methods=('POST',), auth=True)
def follow_toggle(request):
    data = read_json(request)
    target = _target_user(data.get('username'), request.user)
    if _is_blocked(request.user, target):
        raise ApiError('Подписка недоступна', 403, 'blocked')
    existing = Follow.objects.filter(follower=request.user, followee=target)
    if existing.exists():
        existing.delete()
        return {'isFollowing': False}
    Follow.objects.get_or_create(follower=request.user, followee=target)
    return {'isFollowing': True}


@api(methods=('POST',), auth=True)
def block_toggle(request):
    data = read_json(request)
    target = _target_user(data.get('username'), request.user)
    if data.get('block', True):
        Block.objects.get_or_create(blocker=request.user, blocked=target)
        Follow.objects.filter(
            Q(follower=request.user, followee=target) | Q(follower=target, followee=request.user)
        ).delete()
        return {'blocked': True}
    Block.objects.filter(blocker=request.user, blocked=target).delete()
    return {'blocked': False}


@api(methods=('POST',), auth=True)
def report_create(request):
    data = read_json(request)
    reason = clean_str(data.get('reason'), 300, 'причина', True)
    target = None
    if data.get('username'):
        target = User.objects.filter(username__iexact=str(data['username']).lstrip('@')).first()
    message = None
    if data.get('messageId'):
        try:
            message = Message.objects.filter(pk=int(data['messageId'])).first()
        except (TypeError, ValueError):
            message = None
    if target is None and message is None:
        raise ApiError('Укажите пользователя или сообщение')
    Report.objects.create(reporter=request.user, target_user=target, message=message, reason=reason)
    return {'ok': True}


# ---------------------------------------------------------------------------
# Рейтинг
# ---------------------------------------------------------------------------
@api(auth=True)
def leaderboard(request):
    code = request.GET.get('lang', 'all')
    today = timezone.localdate()
    rows = []
    if code and code != 'all':
        qs = (CourseEnrollment.objects.filter(language__code=code, xp__gt=0)
              .select_related('user', 'language').order_by('-xp')[:50])
        user_ids = [e.user_id for e in qs]
        stats = {s.user_id: s for s in UserStats.objects.filter(user_id__in=user_ids)}
        for e in qs:
            s = stats.get(e.user_id)
            rows.append((e.user, e.xp, rules.effective_streak(s.last_active, today, s.streak) if s else 0, code))
    else:
        top = list(UserStats.objects.filter(xp__gt=0).select_related('user').order_by('-xp')[:50])
        best_course = {}
        for e in (CourseEnrollment.objects.filter(user_id__in=[s.user_id for s in top])
                  .select_related('language').order_by('-xp')):
            best_course.setdefault(e.user_id, e.language.code)
        for s in top:
            rows.append((
                s.user, s.xp, rules.effective_streak(s.last_active, today, s.streak),
                best_course.get(s.user_id, ''),
            ))
    return {'entries': [
        {
            'id': u.username, 'name': u.display_name, 'handle': u.handle, 'langIso': lang,
            'xp': xp, 'streak': streak, 'isCurrentUser': u.pk == request.user.pk,
        }
        for u, xp, streak, lang in rows
    ]}


# ---------------------------------------------------------------------------
# Чаты
# ---------------------------------------------------------------------------
def _message_card(m, me) -> dict:
    return {
        'id': m.id,
        'text': m.text,
        'time': m.created_at.isoformat(),
        'mine': m.sender_id == me.pk,
        'sender': {
            'username': m.sender.username if m.sender else '',
            'name': m.sender.display_name if m.sender else 'Удалённый пользователь',
        },
    }


def _can_post(thread, user) -> bool:
    if thread.kind == Thread.CHANNEL:
        return user.is_staff
    return ThreadMember.objects.filter(thread=thread, user=user).exists()


def _thread_card(thread, user, membership, member_names=None) -> dict:
    last = thread.messages.select_related('sender').order_by('-id').first()
    unread_qs = thread.messages.exclude(sender=user)
    if membership is not None and membership.last_read_at:
        unread_qs = unread_qs.filter(created_at__gt=membership.last_read_at)
    title = thread.title
    if thread.kind == Thread.DIRECT:
        other = (User.objects.filter(thread_memberships__thread=thread).exclude(pk=user.pk).first())
        title = other.display_name if other else 'Чат'
    return {
        'id': thread.id,
        'type': thread.kind,
        'title': title,
        'langIso': thread.language.code if thread.language_id and hasattr(thread, 'language') else '',
        'subscribed': membership is not None,
        'subscribers': getattr(thread, 'member_count', 0),
        'unread': unread_qs.count() if membership is not None else 0,
        'canPost': _can_post(thread, user),
        'last': {
            'text': last.text, 'time': last.created_at.isoformat(),
            'sender': last.sender.display_name if last.sender else '',
        } if last else None,
    }


@api(auth=True)
def threads_list(request):
    user = request.user
    memberships = {
        m.thread_id: m for m in ThreadMember.objects.filter(user=user)
        .select_related('thread', 'thread__created_by')
    }
    member_thread_ids = [
        thread_id for thread_id, membership in memberships.items()
        if membership.thread.kind != Thread.CHANNEL or user.is_staff or (
            membership.thread.created_by_id and membership.thread.created_by.is_staff
        )
    ]
    visible_channels = Q(kind=Thread.CHANNEL)
    if not user.is_staff:
        visible_channels &= Q(created_by__is_staff=True)
    threads = (Thread.objects
               .filter(Q(pk__in=member_thread_ids) | visible_channels)
               .select_related('language').annotate(member_count=Count('members')).order_by('id'))
    cards = [_thread_card(t, user, memberships.get(t.id)) for t in threads]
    return {'threads': cards, 'unreadTotal': sum(c['unread'] for c in cards)}


def _get_thread(thread_id, user, need_member=True):
    thread = Thread.objects.select_related('language').filter(pk=thread_id).first()
    if thread is None:
        raise ApiError('Чат не найден', 404, 'not_found')
    if (thread.kind == Thread.CHANNEL and not user.is_staff and
            not (thread.created_by_id and thread.created_by.is_staff)):
        raise ApiError('Канал не найден', 404, 'not_found')
    membership = ThreadMember.objects.filter(thread=thread, user=user).first()
    if thread.kind != Thread.CHANNEL and membership is None:
        raise ApiError('Нет доступа к чату', 403, 'forbidden')
    if need_member and membership is None:
        raise ApiError('Сначала подпишитесь на канал', 403, 'not_subscribed')
    return thread, membership


@api(auth=True)
def thread_messages(request, thread_id):
    thread, membership = _get_thread(thread_id, request.user, need_member=False)
    after = int_param(request, 'after', 0, 0, 10**12)
    qs = thread.messages.select_related('sender')
    if after:
        messages = list(qs.filter(id__gt=after).order_by('id')[:PAGE])
    else:
        messages = list(reversed(list(qs.order_by('-id')[:PAGE])))
    if membership is not None:
        membership.last_read_at = timezone.now()
        membership.save(update_fields=['last_read_at'])
    return {
        'threadId': thread.id,
        'canPost': _can_post(thread, request.user),
        'messages': [_message_card(m, request.user) for m in messages],
    }


@api(methods=('POST',), auth=True)
def thread_send(request, thread_id):
    user = request.user
    thread, _ = _get_thread(thread_id, user, need_member=False)
    if not _can_post(thread, user):
        raise ApiError('Публиковать в этом чате нельзя', 403, 'readonly')
    text = clean_str(read_json(request).get('text'), 2000, 'сообщение', True)

    since = timezone.now() - timedelta(minutes=1)
    if Message.objects.filter(sender=user, created_at__gte=since).count() >= settings.ARIA_MESSAGES_PER_MINUTE:
        raise ApiError('Слишком часто. Подождите минуту.', 429, 'limit')

    if thread.kind == Thread.DIRECT:
        other = User.objects.filter(thread_memberships__thread=thread).exclude(pk=user.pk).first()
        if other is not None and _is_blocked(user, other):
            raise ApiError('Сообщение не доставлено', 403, 'blocked')

    message = Message.objects.create(thread=thread, sender=user, text=text)
    ThreadMember.objects.filter(thread=thread, user=user).update(last_read_at=timezone.now())
    return {'message': _message_card(message, user)}


@api(methods=('POST',), auth=True)
def thread_direct(request):
    user = request.user
    target = _target_user(read_json(request).get('username'), user)
    if _is_blocked(user, target):
        raise ApiError('Чат недоступен', 403, 'blocked')
    key = ':'.join(sorted([str(user.id), str(target.id)]))
    with transaction.atomic():
        thread, created = Thread.objects.get_or_create(
            direct_key=key, defaults={'kind': Thread.DIRECT, 'created_by': user},
        )
        for member in (user, target):
            ThreadMember.objects.get_or_create(thread=thread, user=member)
    return {'threadId': thread.id}


@api(methods=('POST',), auth=True)
def thread_group(request):
    user = request.user
    data = read_json(request)
    title = clean_str(data.get('title'), 80, 'название группы', True)
    usernames = data.get('usernames') or []
    if not isinstance(usernames, list) or len(usernames) > 30:
        raise ApiError('Слишком много участников')
    members = User.objects.filter(
        username__in=[str(n).lstrip('@') for n in usernames], is_active=True,
    ).exclude(pk=user.pk).exclude(blocks_out__blocked=user).exclude(blocks_in__blocker=user)
    with transaction.atomic():
        thread = Thread.objects.create(kind=Thread.GROUP, title=title, created_by=user)
        ThreadMember.objects.create(thread=thread, user=user, role=ThreadMember.ADMIN)
        ThreadMember.objects.bulk_create([ThreadMember(thread=thread, user=m) for m in members])
    return {'threadId': thread.id}


@api(methods=('POST',), auth=True)
def channel_subscribe(request, iso):
    thread = Thread.objects.filter(
        kind=Thread.CHANNEL, language__code=iso, created_by__is_staff=True,
    ).first()
    if thread is None:
        raise ApiError('Канал не найден', 404, 'not_found')
    existing = ThreadMember.objects.filter(thread=thread, user=request.user)
    if existing.exists():
        existing.delete()
        return {'subscribed': False, 'threadId': thread.id}
    try:
        ThreadMember.objects.create(thread=thread, user=request.user, last_read_at=timezone.now())
    except IntegrityError:
        pass
    return {'subscribed': True, 'threadId': thread.id}
