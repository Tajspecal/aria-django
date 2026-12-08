from django.urls import path

from . import views_auth, views_content, views_learning, views_social

urlpatterns = [
    # --- вход и профиль ---
    path('auth/register', views_auth.register),
    path('auth/login', views_auth.login_view),
    path('auth/logout', views_auth.logout_view),
    path('auth/password-reset', views_auth.password_reset),
    path('auth/password-reset/confirm', views_auth.password_reset_confirm),
    path('me', views_auth.me),
    path('me/update', views_auth.update_me),
    path('me/known-languages', views_auth.known_language_set),
    path('me/known-languages/remove', views_auth.known_language_remove),

    # --- справочники и словарь ---
    path('bootstrap', views_content.bootstrap),
    path('words', views_content.words),
    path('votes', views_content.vote),
    path('submissions', views_content.submission_create),
    path('submissions/check', views_content.submission_check),
    path('submissions/mine', views_content.submissions_mine),
    path('submissions/<int:submission_id>/withdraw', views_content.submission_withdraw),
    path('events', views_content.event),

    # --- курсы и игры ---
    path('courses/enroll', views_learning.course_enroll),
    path('courses/<str:iso>/path', views_learning.course_path),
    path('lessons/<int:lesson_id>', views_learning.lesson_detail),
    path('lessons/<int:lesson_id>/complete', views_learning.lesson_complete),
    path('games/flashcards', views_learning.game_flashcards),
    path('games/flashcards/result', views_learning.flashcard_result),
    path('games/match', views_learning.game_match),
    path('games/blitz', views_learning.game_blitz),
    path('games/complete', views_learning.game_complete),

    # --- люди, рейтинг, чаты ---
    path('social', views_social.social_lists),
    path('users/search', views_social.users_search),
    path('users/follow', views_social.follow_toggle),
    path('users/block', views_social.block_toggle),
    path('reports', views_social.report_create),
    path('leaderboard', views_social.leaderboard),
    path('threads', views_social.threads_list),
    path('threads/direct', views_social.thread_direct),
    path('threads/group', views_social.thread_group),
    path('threads/<int:thread_id>/messages', views_social.thread_messages),
    path('threads/<int:thread_id>/send', views_social.thread_send),
    path('channels/<str:iso>/subscribe', views_social.channel_subscribe),
]
