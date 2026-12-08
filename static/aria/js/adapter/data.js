(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, BTN_PRIMARY, api, warn } = M;
  let CATS = {};
  let BASE_CONCEPTS = [];
  let PENDING_CONCEPTS = [];
  let wordObserver = null;

  function fillTitle(t) {
    t = t || {};
    const any = t.en || t.ru || t.tgk || t.fa || Object.values(t)[0] || '';
    const out = {};
    UI_LANGS.forEach((l) => { out[l] = t[l] || any; });
    return out;
  }

  function catName(code) {
    if (code === 'pending') return at('cat.pending');
    const c = CATS[code];
    return (c && (c[S.uiLang] || c.en)) || code;
  }

  function localizeConcepts() {
    S.concepts.forEach((c) => {
      if (c.code === undefined) c.code = c.category;
      c.category = catName(c.code);
    });
  }

  function rebuildConcepts() {
    S.concepts = BASE_CONCEPTS.concat(PENDING_CONCEPTS);
    localizeConcepts();
  }

  function applyMe(me) {
    S.me = me;
    S.userXP = me.xp;
    S.userStreak = me.streak;
    S.settings = Object.assign({ showIPA: true, autoAudio: true, notifications: true }, me.settings || {});
    S.knownLanguages = (me.knownLanguages || []).filter((k) => k.iso)
      .map((k) => ({ iso: k.iso, level: k.levelLabel, levelCode: k.level }));
    S.enrolledCourses = (me.enrolled || []).map((e) => e.iso).filter(Boolean);
    S.courseLevels = {};
    (me.enrolled || []).forEach((e) => { S.courseLevels[e.iso] = e.level; });
  }

  async function loadWords() {
    const language = S.activeCourseIso;
    const generation = ++WORD_PAGER.generation;
    Object.assign(WORD_PAGER, {
      language, offset: 0, total: 0, hasMore: false, loading: false, error: null,
    });
    S.words = [];
    S.concepts = [];
    S.comparisonWords = [];
    PENDING_CONCEPTS = [];
    COMPARISON_CACHE.clear();
    const d = await api('/api/words?ui=' + encodeURIComponent(S.uiLang) +
      '&lang=' + encodeURIComponent(language) + '&limit=' + WORD_PAGE_SIZE +
      '&offset=0&include=concepts');
    if (generation !== WORD_PAGER.generation || language !== S.activeCourseIso) return;
    S.words = d.words;
    PENDING_CONCEPTS = d.concepts;
    BASE_CONCEPTS = d.catalogConcepts || [];
    CATS = d.categories || {};
    S.availableTranslationLanguages = d.availableTranslationLanguages || [];
    WORD_PAGER.offset = d.words.length;
    WORD_PAGER.total = d.total;
    WORD_PAGER.hasMore = d.words.length > 0 && WORD_PAGER.offset < WORD_PAGER.total;
    rebuildConcepts();
    loadComparisonsForWords(S.words).catch(warn);
  }

  function resetDictionaryForCourse(language) {
    WORD_PAGER.generation += 1;
    Object.assign(WORD_PAGER, {
      language, offset: 0, total: 0, hasMore: false, loading: false, error: null,
    });
    if (wordObserver) {
      wordObserver.disconnect();
      wordObserver = null;
    }
    S.words = [];
    S.concepts = [];
    S.comparisonWords = [];
    S.dictLangFilter = language;
    S.dictPrimaryTarget = language;
    S.dictTargetLangs = [language];
    S.dictCatFilter = 'all';
    PENDING_CONCEPTS = [];
    BASE_CONCEPTS = [];
    CATS = {};
    COMPARISON_CACHE.clear();
    DATA_LOADS.words.loaded = false;
    DATA_LOADS.words.promise = null;
    DATA_LOADS.words.error = null;
  }

  async function loadMoreWords() {
    if (WORD_PAGER.loading || !WORD_PAGER.hasMore ||
        WORD_PAGER.language !== S.activeCourseIso) return;
    const language = WORD_PAGER.language;
    const generation = WORD_PAGER.generation;
    const offset = WORD_PAGER.offset;
    WORD_PAGER.loading = true;
    WORD_PAGER.error = null;
    if (S.activeTab === 'dictionary') A.render();

    try {
      const d = await api('/api/words?ui=' + encodeURIComponent(S.uiLang) +
        '&lang=' + encodeURIComponent(language) + '&limit=' + WORD_PAGE_SIZE +
        '&offset=' + offset);
      if (generation !== WORD_PAGER.generation || language !== S.activeCourseIso) return;
      const existing = new Set(S.words.map((word) => word.id));
      const newWords = d.words.filter((word) => !existing.has(word.id));
      S.words.push(...newWords);
      const existingPending = new Set(PENDING_CONCEPTS.map((concept) => concept.id));
      PENDING_CONCEPTS.push(...d.concepts.filter((concept) => !existingPending.has(concept.id)));
      WORD_PAGER.offset = offset + d.words.length;
      WORD_PAGER.total = d.total;
      WORD_PAGER.hasMore = d.words.length > 0 && WORD_PAGER.offset < WORD_PAGER.total;
      WORD_PAGER.loading = false;
      rebuildConcepts();
      if (S.activeTab === 'dictionary') A.render();
      loadComparisonsForWords(newWords).catch(warn);
    } catch (error) {
      if (generation !== WORD_PAGER.generation || language !== S.activeCourseIso) return;
      WORD_PAGER.loading = false;
      WORD_PAGER.error = error;
      if (S.activeTab === 'dictionary') A.render();
    }
  }

  function comparisonCache(language) {
    if (!COMPARISON_CACHE.has(language)) {
      COMPARISON_CACHE.set(language, { loaded: new Set(), inFlight: new Set() });
    }
    return COMPARISON_CACHE.get(language);
  }

  async function loadComparisonWords(language, conceptIds) {
    const generation = WORD_PAGER.generation;
    const cache = comparisonCache(language);
    const missing = conceptIds.filter((id) => !cache.loaded.has(id) && !cache.inFlight.has(id));
    if (!missing.length) return;
    missing.forEach((id) => cache.inFlight.add(id));
    try {
      const query = '/api/words?ui=' + encodeURIComponent(S.uiLang) +
        '&lang=' + encodeURIComponent(language) + '&concept_ids=' +
        encodeURIComponent(missing.join(',')) + '&limit=500&offset=0';
      const d = await api(query);
      if (generation !== WORD_PAGER.generation) return;
      const existing = new Set(S.comparisonWords.map((word) => word.id));
      S.comparisonWords.push(...d.words.filter((word) => !existing.has(word.id)));
      missing.forEach((id) => cache.loaded.add(id));
      if (S.activeTab === 'dictionary') A.render();
    } catch (error) {
      if (generation === WORD_PAGER.generation) warn(error);
    } finally {
      missing.forEach((id) => cache.inFlight.delete(id));
    }
  }

  async function loadComparisonsForWords(words) {
    const conceptIds = [...new Set(words
      .map((word) => word.conceptId)
      .filter((id) => /^c\d+$/.test(id))
      .map((id) => id.slice(1)))];
    const languages = S.dictTargetLangs.filter((iso) => iso !== WORD_PAGER.language);
    for (let i = 0; i < conceptIds.length; i += 100) {
      const batch = conceptIds.slice(i, i + 100);
      await Promise.all(languages.map((iso) => loadComparisonWords(iso, batch)));
    }
  }

  function attachWordPagination(container) {
    if (wordObserver) {
      wordObserver.disconnect();
      wordObserver = null;
    }
    const list = container.querySelector('#dict-word-list');
    if (!list || (!WORD_PAGER.hasMore && !WORD_PAGER.loading && !WORD_PAGER.error)) return;
    const sentinel = document.createElement('div');
    sentinel.id = 'dict-load-more';
    sentinel.className = 'text-center text-xs text-inkMuted py-4';
    sentinel.setAttribute('aria-live', 'polite');
    if (WORD_PAGER.error) {
      sentinel.innerHTML = `${h(WORD_PAGER.error.message || at('err.generic'))}<button type="button" onclick="AriaApp.loadMoreDictionaryWords()" class="${BTN_PRIMARY}">${h(at('ui.retry'))}</button>`;
    } else if (WORD_PAGER.loading) {
      sentinel.textContent = at('ui.loading');
    } else {
      sentinel.textContent = at('dict.load_more');
    }
    list.appendChild(sentinel);
    if (!WORD_PAGER.hasMore || WORD_PAGER.loading || WORD_PAGER.error) return;

    if (typeof IntersectionObserver === 'undefined') {
      sentinel.innerHTML = `<button type="button" onclick="AriaApp.loadMoreDictionaryWords()" class="${BTN_PRIMARY}">${h(at('dict.load_more'))}</button>`;
      return;
    }
    wordObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        wordObserver.disconnect();
        wordObserver = null;
        loadMoreWords();
      }
    }, { rootMargin: '100px' });
    wordObserver.observe(sentinel);
  }

  A.loadMoreDictionaryWords = function () {
    loadMoreWords();
  }

  async function loadCourse(iso) {
    const d = await api('/api/courses/' + encodeURIComponent(iso) + '/path');
    S.courseLessons[iso] = d.lessons.map((l) => ({
      id: l.id, title: fillTitle(l.title), status: l.status, xp: l.xp, unitId: l.unitId,
    }));
  }

  async function loadAchievements() {
    const d = await api('/api/me');
    if (d.achievements) S.achievements = d.achievements;
    if (d.me) applyMe(d.me);
  }

  function mergeUsers(list) {
    list.forEach((u) => {
      const card = { id: u.id, name: u.name, handle: u.handle, bio: u.bio || '', isFollowing: !!u.isFollowing, followsYou: !!u.followsYou };
      const ex = S.socialUsers.find((x) => x.id === u.id);
      if (ex) Object.assign(ex, card); else S.socialUsers.push(card);
    });
  }

  async function loadSocial() {
    const d = await api('/api/social');
    mergeUsers(d.following.concat(d.followers));
  }

  function initials(text) {
    return String(text || '?').trim().slice(0, 2).toUpperCase();
  }

  function fmtTime(iso) {
    try { return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; }
  }

  function msgView(m) {
    return {
      id: m.id,
      sender: m.mine ? at('chat.you') : (m.sender && m.sender.name) || '',
      text: m.text,
      time: fmtTime(m.time),
      mine: !!m.mine,
      rtl: ARABIC_RE.test(m.text),
    };
  }

  const blankMsg = () => ({ id: 0, sender: '', text: '', time: '', mine: false, rtl: false, blank: true });

  function mapThread(t, prev) {
    const isChannel = t.type === 'channel';
    const lang = isChannel && t.langIso ? S.languages.find((l) => l.iso === t.langIso) : null;
    const ui = S.uiLang;
    let messages = prev && prev.messages && prev.messages.some((m) => !m.blank) ? prev.messages : null;
    if (!messages) {
      messages = t.last
        ? [{ id: 0, sender: t.last.sender, text: t.last.text, time: fmtTime(t.last.time), mine: false, rtl: ARABIC_RE.test(t.last.text) }]
        : [blankMsg()];
    }
    return {
      id: isChannel ? 'ch_' + t.langIso : 't' + t.id,
      serverId: t.id,
      type: t.type,
      langIso: t.langIso || '',
      title: isChannel && lang ? `${lang.name[ui]} (${lang.iso}) — ${at('chat.channel')}` : t.title,
      badge: isChannel
        ? `${at('chat.channel')} · ${lang ? lang.subgroup : ''}`
        : (t.type === 'direct' ? at('chat.direct') : at('chat.group')),
      avatar: isChannel && lang ? lang.glyph : initials(t.title),
      rtl: lang ? !!lang.rtl : false,
      subscribers: t.subscribers,
      subscribed: t.subscribed,
      unread: t.unread,
      canPost: t.canPost,
      messages,
    };
  }

  async function loadThreads() {
    const d = await api('/api/threads');
    const prev = new Map(S.threads.map((t) => [t.id, t]));
    S.threads = d.threads.map((t) => {
      const key = t.type === 'channel' ? 'ch_' + t.langIso : 't' + t.id;
      return mapThread(t, prev.get(key));
    });
    updateChatDot();
  }

  const DATA_LOADERS = {
    words: loadWords,
    threads: loadThreads,
    social: loadSocial,
    achievements: loadAchievements,
  };

  function ensureData(key) {
    const state = DATA_LOADS[key];
    const loader = DATA_LOADERS[key];
    if (!state || !loader) throw new Error('Unknown lazy data: ' + key);
    if (state.loaded) return Promise.resolve();
    if (state.promise) return state.promise;

    state.error = null;
    const promise = loader().then(() => {
      if (state.promise === promise) state.loaded = true;
    }).catch((error) => {
      if (state.promise === promise) state.error = error;
      throw error;
    }).finally(() => {
      if (state.promise === promise) state.promise = null;
    });
    state.promise = promise;
    return promise;
  }

  function renderLazyData(container, key) {
    const state = DATA_LOADS[key];
    if (state.loaded) return false;
    const tab = S.activeTab;
    const screen = S.subScreen;
    if (!state.promise && !state.error) {
      ensureData(key).then(() => {
        if (S.activeTab === tab && S.subScreen === screen) A.render();
      }).catch(() => {
        if (S.activeTab === tab && S.subScreen === screen) A.render();
      });
    }

    const status = state.error
      ? `${h(state.error.message || at('err.generic'))}<button type="button" onclick="AriaApp.retryLazyData('${key}')" class="${BTN_PRIMARY}">${h(at('ui.retry'))}</button>`
      : h(at('ui.loading'));
    container.innerHTML = `<div class="text-center text-xs text-inkMuted py-10 space-y-3">${status}</div>`;
    return true;
  }

  function updateChatDot() {
    const any = S.threads.some((t) => t.subscribed && t.unread > 0);
    const dot = document.getElementById('chat-unread-dot');
    if (dot) dot.classList.toggle('hidden', !any);
  }

  function fixDictDefaults() {
    const have = new Set(S.languages.map((l) => l.iso));
    if (!have.has(S.activeCourseIso)) S.activeCourseIso = S.languages[0].iso;
    S.dictTargetLangs = [S.activeCourseIso];
    S.dictPrimaryTarget = S.activeCourseIso;
    S.dictLangFilter = S.activeCourseIso;
    S.dictCatFilter = 'all';
  }

  /* ----------------------------------------------------------------------
     Запуск
     ---------------------------------------------------------------------- */
  function resetDemoState() {
    S.words = []; S.concepts = []; S.comparisonWords = []; S.threads = []; S.courseLessons = {}; S.socialUsers = [];
    S.leaderboardEntries = []; S.achievements = []; S.knownLanguages = []; S.enrolledCourses = [];
    S.courseLevels = {}; S.userXP = 0; S.userStreak = 0; S.me = null;
    S.selectedConceptId = null; S.activeLessonId = null;
    WORD_PAGER.generation += 1;
    Object.assign(WORD_PAGER, {
      language: '', offset: 0, total: 0, hasMore: false, loading: false, error: null,
    });
    if (wordObserver) {
      wordObserver.disconnect();
      wordObserver = null;
    }
    COMPARISON_CACHE.clear();
    Object.keys(DATA_LOADS).forEach((key) => {
      DATA_LOADS[key].loaded = false;
      DATA_LOADS[key].promise = null;
      DATA_LOADS[key].error = null;
    });
  }

  function savedUi() {
    try {
      const v = localStorage.getItem('aria.ui');
      if (UI_LANGS.includes(v)) return v;
    } catch (e) { /* нет доступа к хранилищу */ }
    const nav = (navigator.language || 'ru').slice(0, 2).toLowerCase();
    if (nav === 'tg') return 'tgk';
    return UI_LANGS.includes(nav) ? nav : 'ru';
  }

  async function boot() {
    BOOT.phase = 'loading';
    A.render();
    try {
      const d = await api('/api/bootstrap?ui=' + encodeURIComponent(S.uiLang), { quiet401: true });
      if (!d.languages.length) throw new Error(at('auth.no_languages'));
      S.languages = d.languages;
      CATS = {};
      BASE_CONCEPTS = [];
      PENDING_CONCEPTS = [];
      fixDictDefaults();
      rebuildConcepts();
      if (d.me) {
        await startSession(d.me);
      } else {
        BOOT.phase = 'auth';
        if (location.pathname === '/') history.replaceState(null, '', '/login');
        A.render();
      }
    } catch (e) {
      BOOT.phase = 'error';
      BOOT.error = e.message;
      A.render();
    }
  }

  async function startSession(me) {
    applyMe(me);
    history.replaceState(null, '', '/');
    if (me.uiLang && me.uiLang !== S.uiLang) A.setUILang(me.uiLang);
    const enrolledActive = (me.enrolled || []).find((e) => e.active) || (me.enrolled || [])[0];
    if (enrolledActive && S.languages.some((l) => l.iso === enrolledActive.iso)) S.activeCourseIso = enrolledActive.iso;
    fixDictDefaults();
    BOOT.phase = 'ready';
    S.activeTab = 'lessons';
    S.subScreen = null;
    A.updateBottomNavUI();
    A.render();
    M.startPolling();
  }

  A.retryLazyData = function (key) {
    ensureData(key).then(() => A.render()).catch(() => A.render());
  };

  A.init = function () {
    resetDemoState();
    const route = M.authRouteFromLocation();
    BOOT.mode = route.mode;
    BOOT.resetUid = route.uid || '';
    BOOT.resetToken = route.token || '';
    try {
      if (localStorage.getItem('aria.dark') === '1') document.documentElement.classList.add('dark');
    } catch (e) { /* ignore */ }
    A.setUILang(savedUi());
    A.updateBottomNavUI();
    boot();
  };

  A.bootRetry = function () { boot(); };

  /* ----------------------------------------------------------------------
     render: экраны загрузки/входа, сохранение ввода и фокуса
     ---------------------------------------------------------------------- */
  M.fillTitle = fillTitle;
  M.localizeConcepts = localizeConcepts;
  M.applyMe = applyMe;
  M.loadWords = loadWords;
  M.resetDictionaryForCourse = resetDictionaryForCourse;
  M.loadMoreWords = loadMoreWords;
  M.loadComparisonsForWords = loadComparisonsForWords;
  M.attachWordPagination = attachWordPagination;
  M.loadCourse = loadCourse;
  M.loadSocial = loadSocial;
  M.loadThreads = loadThreads;
  M.mergeUsers = mergeUsers;
  M.initials = initials;
  M.fmtTime = fmtTime;
  M.msgView = msgView;
  M.blankMsg = blankMsg;
  M.mapThread = mapThread;
  M.ensureData = ensureData;
  M.renderLazyData = renderLazyData;
  M.updateChatDot = updateChatDot;
  M.resetDemoState = resetDemoState;
  M.startSession = startSession;
  M.addPendingConcept = function (concept) {
    PENDING_CONCEPTS.unshift(concept);
    rebuildConcepts();
  };
})(window.AriaAdapter);
