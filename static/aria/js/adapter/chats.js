(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  const blankMsg = M.blankMsg;
  const renderLazyData = M.renderLazyData;
  const mergeUsers = M.mergeUsers;
  const updateChatDot = M.updateChatDot;
  const msgView = M.msgView;
  const loadThreads = M.loadThreads;
  const ensureData = M.ensureData;

  function normalizeBlank() {
    S.threads.forEach((t) => { if (!t.messages.length) t.messages = [blankMsg()]; });
  }

  let userQuery = '';
  let userTimer = null;
  const origChats = A.renderChatsHub;
  A.renderChatsHub = function (container) {
    if (renderLazyData(container, 'threads')) return;
    normalizeBlank();
    const q = S.chatSearch.trim();
    if (q.length >= 2 && q !== userQuery) {
      clearTimeout(userTimer);
      userTimer = setTimeout(async () => {
        userQuery = q;
        try {
          const d = await api('/api/users/search?q=' + encodeURIComponent(q));
          mergeUsers(d.users);
          if (S.chatSearch.trim() === q && S.activeTab === 'chats' && !S.subScreen) A.render();
        } catch (e) { /* ничего */ }
      }, 300);
    }
    return origChats.call(this, container);
  };

  const origThread = A.renderChatThread;
  A.renderChatThread = function (container) {
    const th = S.threads.find((t) => t.id === S.activeChatId);
    if (!th) { S.subScreen = null; return A.render(); }
    th.messages = th.messages.filter((m) => !m.blank);
    origThread.call(this, container);
    if (th.type === 'channel' && th.canPost) {
      container.insertAdjacentHTML('beforeend', `
        <form onsubmit="AriaApp.sendThreadMessage(event)" class="flex items-center gap-2 pt-2">
          <input id="thread-msg-input" type="text" required placeholder="${h(A.t('chats.input_ph'))}" class="flex-1 px-3.5 py-2.5 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
          <button type="submit" class="px-4 py-2.5 rounded-xl bg-cobaltBrand text-white text-xs font-bold">${h(A.t('chats.send'))}</button>
        </form>`);
    }
  };

  async function loadMessages(th, scroll) {
    const d = await api(`/api/threads/${th.serverId}/messages`);
    th.messages = d.messages.map(msgView);
    th.canPost = d.canPost;
    th.unread = 0;
    updateChatDot();
    if (S.activeChatId === th.id && S.subScreen === 'chat_thread') {
      A.render();
      if (scroll) window.scrollTo({ top: document.body.scrollHeight });
    }
  }

  A.openChatThread = function (threadId) {
    if (!DATA_LOADS.threads.loaded) {
      ensureData('threads').then(() => A.openChatThread(threadId)).catch(warn);
      return;
    }
    const th = S.threads.find((t) => t.id === threadId);
    S.activeChatId = threadId;
    if (th) { th.unread = 0; updateChatDot(); }
    A.openSubScreen('chat_thread');
    if (th) loadMessages(th, true).catch(warn);
  };

  A.startDirectChatWithUser = async function (userId) {
    try {
      const d = await api('/api/threads/direct', { body: { username: userId } });
      await loadThreads();
      S.chatSearch = ''; S.chatSearchOpen = false; S.chatComposeOpen = false;
      A.openChatThread('t' + d.threadId);
    } catch (e) { warn(e); }
  };

  A.toggleChannelSub = async function (channelId) {
    const th = S.threads.find((t) => t.id === channelId);
    if (!th) return;
    try {
      const d = await api(`/api/channels/${encodeURIComponent(th.langIso)}/subscribe`, { body: {} });
      th.subscribed = d.subscribed;
      th.serverId = d.threadId;
      th.subscribers += d.subscribed ? 1 : -1;
      A.render();
      say((d.subscribed ? '✓ ' + at('chat.sub_on', { t: th.title }) : at('chat.sub_off', { t: th.title })));
    } catch (e) { warn(e); }
  };

  A.sendThreadMessage = async function (event) {
    event.preventDefault();
    const inp = document.getElementById('thread-msg-input');
    const th = S.threads.find((t) => t.id === S.activeChatId);
    if (!inp || !th) return;
    const text = inp.value.trim();
    if (!text) return;
    inp.value = '';
    try {
      const d = await api(`/api/threads/${th.serverId}/send`, { body: { text } });
      th.messages = th.messages.filter((m) => !m.blank);
      th.messages.push(msgView(d.message));
      A.render();
      window.scrollTo({ top: document.body.scrollHeight });
    } catch (e) { inp.value = text; warn(e); }
  };

  const origMarkRead = A.markAllChatsRead;
  A.markAllChatsRead = function () {
    const unread = S.threads.filter((t) => t.subscribed && t.unread > 0).slice(0, 15);
    origMarkRead.call(this);
    unread.forEach((t) => api(`/api/threads/${t.serverId}/messages`).catch(() => {}));
  };

  const origCreateGroup = A.renderCreateGroup;
  A.renderCreateGroup = function (container) {
    origCreateGroup.call(this, container);
    const sel = container.querySelector('#new-grp-lang');
    if (sel && sel.parentElement) {
      sel.parentElement.innerHTML = `<label class="block text-[11px] font-bold mb-1">${h(at('chat.members'))}</label>
        <input id="new-grp-members" type="text" placeholder="@nigora, @kambiz" class="${INPUT_CLS}" />`;
    }
  };

  A.handleCreateGroup = async function (event) {
    event.preventDefault();
    const title = document.getElementById('new-grp-title').value.trim();
    const raw = (document.getElementById('new-grp-members') || {}).value || '';
    const usernames = raw.split(/[\s,;]+/).map((s) => s.replace(/^@/, '')).filter(Boolean);
    try {
      const d = await api('/api/threads/group', { body: { title, usernames } });
      await loadThreads();
      A.openChatThread('t' + d.threadId);
      say('✓ ' + at('chat.group_made'));
    } catch (e) { warn(e); }
  };

  A.toggleUserFollow = async function (userId) {
    const u = S.socialUsers.find((x) => x.id === userId);
    if (!u) return;
    try {
      const d = await api('/api/users/follow', { body: { username: userId } });
      u.isFollowing = d.isFollowing;
      A.render();
    } catch (e) { warn(e); }
  };

  /* ----------------------------------------------------------------------
     Профиль, настройки, рейтинг
     ---------------------------------------------------------------------- */
})(window.AriaAdapter);
