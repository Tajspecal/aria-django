(function (AriaApp, AriaState, I18N) {
  'use strict';

  Object.assign(AriaApp, {
  init() {
    this.initLanguageChannels();
    this.setUILang(AriaState.uiLang);
    this.updateBottomNavUI();
    this.render();
  },

  initLanguageChannels() {
    if (AriaState.threads.length > 0) return;
    AriaState.threads = AriaState.languages.map((lang, idx) => {
      const isPrimaryCourse = lang.iso === AriaState.activeCourseIso;
      return {
        id: `ch_${lang.iso}`,
        type: 'channel',
        langIso: lang.iso,
        title: `${lang.name.ru} (${lang.iso}) — Канал`,
        badge: `Канал · ${lang.subgroup}`,
        avatar: lang.glyph,
        rtl: lang.rtl,
        subscribers: 140 + ((idx * 37) % 860),
        subscribed: isPrimaryCourse,
        unread: isPrimaryCourse ? 1 : 0,
        messages: [
          {
            sender: `Администратор Aria (${lang.iso})`,
            text: `Добро пожаловать в официальный канал языка «${lang.name.ru}» (${lang.native}). Здесь публикуются новые лексемы, аудиозаписи носителей и грамматические заметки.`,
            time: 'Сегодня',
            mine: false,
            rtl: false
          }
        ]
      };
    });
  },

  t(key) {
    return (I18N[AriaState.uiLang] && I18N[AriaState.uiLang][key]) || I18N.ru[key] || key;
  },

  esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  getLangObj(iso) {
    return AriaState.languages.find(l => l.iso === iso) || AriaState.languages[0];
  },

  getConceptObj(id) {
    return AriaState.concepts.find(c => c.id === id) || AriaState.concepts[0];
  },

  setUILang(code) {
    AriaState.uiLang = code;
    document.documentElement.lang = code === 'tgk' ? 'tg' : code;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    this.render();
  },

  toggleTheme(forceDark) {
    const html = document.documentElement;
    const willBeDark = typeof forceDark === 'boolean' ? forceDark : !html.classList.contains('dark');
    html.classList.toggle('dark', willBeDark);
    this.render();
  },

  showStatus(msg) {
    const bar = document.getElementById('inline-status-bar');
    const txt = document.getElementById('inline-status-text');
    if (!bar || !txt) return;
    txt.textContent = msg;
    bar.classList.remove('hidden');
    clearTimeout(this._statusTimer);
    this._statusTimer = setTimeout(() => this.hideStatus(), 3500);
  },

  hideStatus() {
    document.getElementById('inline-status-bar')?.classList.add('hidden');
  },

  switchTab(tabName) {
    AriaState.activeTab = tabName;
    AriaState.subScreen = null;
    this.updateBottomNavUI();
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  openSubScreen(subName) {
    AriaState.subScreen = subName;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  updateBottomNavUI() {
    document.querySelectorAll('.bnav-item').forEach(btn => {
      const isCurrent = btn.getAttribute('data-tab') === AriaState.activeTab;
      const pill = btn.querySelector('.bnav-pill');
      const label = btn.querySelector('span:last-child');
      if (isCurrent) {
        pill.classList.add('bg-cobaltBrand', 'text-white', 'shadow-sm');
        pill.classList.remove('text-inkMuted', 'dark:text-slate-400');
        label.classList.add('text-cobaltBrand', 'dark:text-indigo-300', 'font-bold');
        label.classList.remove('text-inkMuted', 'dark:text-slate-400');
      } else {
        pill.classList.remove('bg-cobaltBrand', 'text-white', 'shadow-sm');
        pill.classList.add('text-inkMuted', 'dark:text-slate-400');
        label.classList.remove('text-cobaltBrand', 'dark:text-indigo-300', 'font-bold');
        label.classList.add('text-inkMuted', 'dark:text-slate-400');
      }
    });
  },

  renderTopBar() {
    const headerEl = document.getElementById('top-app-header');
    const leftSlot = document.getElementById('top-header-left');
    if (!headerEl || !leftSlot) return;

    if (AriaState.activeTab === 'lessons') {
      headerEl.classList.remove('hidden');
      const lang = this.getLangObj(AriaState.activeCourseIso);
      const lvl = (AriaState.courseLevels[lang.iso] || 1.0).toFixed(1);
      leftSlot.innerHTML = `
        <button
          type="button"
          onclick="AriaApp.openSubScreen('course_picker')"
          title="${this.t('lessons.switch_course')}"
          class="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-paperSubtle dark:bg-slateCard border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand transition"
        >
          <span class="px-1.5 py-0.5 rounded-md aria-gradient-cobalt text-white text-[11px] font-bold tracking-wide">
            ${this.esc(lang.glyph)}
          </span>
          <span class="text-xs font-extrabold text-inkPrimary dark:text-white">${lvl}</span>
          <svg class="w-3.5 h-3.5 text-inkMuted" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div class="flex items-center gap-3 text-xs font-bold">
          <span class="inline-flex items-center gap-1 text-amberBrand" title="Streak">
            <span>🔥</span>
            <span>${AriaState.userStreak}</span>
          </span>
          <span class="inline-flex items-center gap-1 text-cobaltBrand dark:text-indigo-300" title="XP">
            <span>⚡</span>
            <span>${AriaState.userXP}</span>
          </span>
        </div>
      `;
    } else {
      headerEl.classList.add('hidden');
      leftSlot.innerHTML = '';
    }
  },

  render() {
    this.renderTopBar();
    const main = document.getElementById('main-view');
    if (!main) return;
    main.classList.remove('screen-enter');
    void main.offsetWidth;
    main.classList.add('screen-enter');

    const tab = AriaState.activeTab;
    const sub = AriaState.subScreen;

    if (tab === 'lessons') {
      if (sub === 'course_picker') return this.renderCoursePicker(main);
      if (sub === 'lesson_player') return this.renderLessonPlayer(main);
      if (sub === 'grammar_guide') return this.renderGrammarGuide(main);
      return this.renderLessonsHub(main);
    }

    if (tab === 'games') {
      if (sub === 'game_flashcards') return this.renderGameFlashcards(main);
      if (sub === 'game_match') return this.renderGameMatch(main);
      if (sub === 'game_quiz') return this.renderGameQuiz(main);
      return this.renderGamesHub(main);
    }

    if (tab === 'dictionary') {
      if (sub === 'word_submit') return this.renderWordSubmit(main);
      if (sub === 'cognate_detail') return this.renderCognateDetail(main);
      return this.renderDictionary(main);
    }

    if (tab === 'chats') {
      if (sub === 'chat_thread') return this.renderChatThread(main);
      if (sub === 'create_group') return this.renderCreateGroup(main);
      return this.renderChatsHub(main);
    }

    if (tab === 'profile') {
      if (sub === 'social_list') return this.renderSocialList(main);
      if (sub === 'add_known_lang') return this.renderAddKnownLang(main);
      if (sub === 'rankings') return this.renderRankingsView(main);
      if (sub === 'settings') return this.renderSettingsView(main);
      return this.renderProfile(main);
    }
  },
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
