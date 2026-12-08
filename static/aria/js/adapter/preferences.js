(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  const loadWords = M.loadWords;
  const loadThreads = M.loadThreads;
  const localizeConcepts = M.localizeConcepts;

  const origSetUi = A.setUILang;
  A.setUILang = function (code) {
    if (!I18N[code]) code = 'ru';
    const changed = S.uiLang !== code;
    S.uiLang = code;
    localizeConcepts();
    if (changed) S.dictCatFilter = 'all';
    document.documentElement.dir = code === 'fa' ? 'rtl' : 'ltr';
    try { localStorage.setItem('aria.ui', code); } catch (e) { /* ignore */ }
    origSetUi.call(this, code);
    if (changed && S.me && BOOT.phase === 'ready') {
      S.me.uiLang = code;
      api('/api/me/update', { body: { uiLang: code } }).catch(() => {});
      const refreshes = [];
      if (DATA_LOADS.words.loaded) refreshes.push(loadWords());
      if (DATA_LOADS.threads.loaded) refreshes.push(loadThreads());
      Promise.all(refreshes).then(() => A.render()).catch(warn);
    }
  };

  const origTheme = A.toggleTheme;
  A.toggleTheme = function (forceDark) {
    origTheme.call(this, forceDark);
    try { localStorage.setItem('aria.dark', document.documentElement.classList.contains('dark') ? '1' : '0'); } catch (e) { /* ignore */ }
  };

  /* ----------------------------------------------------------------------
     Словарь: категории, голосование, форма «пара слов»
     ---------------------------------------------------------------------- */
})(window.AriaAdapter);
