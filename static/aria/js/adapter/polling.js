(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  const loadThreads = M.loadThreads;
  const msgView = M.msgView;

  let pollStarted = false;
  function startPolling() {
    if (pollStarted) return;
    pollStarted = true;
    let tick = 0;
    setInterval(async () => {
      if (BOOT.phase !== 'ready' || document.visibilityState !== 'visible' ||
          S.activeTab !== 'chats' || !DATA_LOADS.threads.loaded) return;
      tick += 1;
      try {
        const th = S.threads.find((t) => t.id === S.activeChatId);
        if (S.activeTab === 'chats' && S.subScreen === 'chat_thread' && th) {
          const real = th.messages.filter((m) => !m.blank && m.id);
          const lastId = real.length ? real[real.length - 1].id : 0;
          const d = await api(`/api/threads/${th.serverId}/messages?after=${lastId}`);
          if (d.messages.length) {
            th.messages = th.messages.filter((m) => !m.blank).concat(d.messages.map(msgView));
            A.render();
            window.scrollTo({ top: document.body.scrollHeight });
          }
        } else if (tick % 3 === 0) {
          await loadThreads();
          if (S.activeTab === 'chats' && !S.subScreen) A.render();
        }
      } catch (e) { /* следующий опрос повторит */ }
    }, 6000);
  }
  M.startPolling = startPolling;
})(window.AriaAdapter);
