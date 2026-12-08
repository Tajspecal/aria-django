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
    const normalized = I18N[code] ? code : 'ru';
    AriaState.uiLang = normalized;
    document.documentElement.lang = normalized === 'tgk' ? 'tg' : normalized;
    document.documentElement.dir = normalized === 'fa' ? 'rtl' : 'ltr';
    try { localStorage.setItem('aria.ui', normalized); } catch (e) { /* ignore */ }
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
          <span class="max-w-24 truncate text-xs font-extrabold text-inkPrimary dark:text-white">
            ${this.esc(lang.name[AriaState.uiLang] || lang.name.en)}
          </span>
          <svg class="w-3.5 h-3.5 text-inkMuted" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <div class="flex items-center gap-3 text-xs font-bold">
          <span class="inline-flex items-center gap-1 text-amberBrand" title="Streak">
            <span>🔥</span>
            <span>—</span>
          </span>
          <span class="inline-flex items-center gap-1 text-cobaltBrand dark:text-indigo-300" title="XP">
            <span>⚡</span>
            <span>—</span>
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
      return this.renderUnavailableFeature(main, 'lessons');
    }

    if (tab === 'games') {
      return this.renderUnavailableFeature(main, 'games');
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

  renderUnavailableFeature(container, feature) {
    const isLessons = feature === 'lessons';
    container.innerHTML = `
      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-6 text-center space-y-3 shadow-2xs">
        <div class="text-4xl">${isLessons ? '📚' : '🎮'}</div>
        <h1 class="text-lg font-extrabold text-inkPrimary dark:text-white">
          ${this.t(isLessons ? 'lessons.placeholder_title' : 'games.placeholder_title')}
        </h1>
        <p class="text-xs text-inkMuted dark:text-slate-400 leading-relaxed">
          ${this.t(isLessons ? 'lessons.placeholder_text' : 'games.placeholder_text')}
        </p>
      </div>
    `;
  },

  renderCoursePicker(container) {
    const ui = AriaState.uiLang;
    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <h1 class="text-sm font-bold text-inkPrimary dark:text-white">
          ${this.t('lessons.add_course_title')}
        </h1>
      </div>

      <div class="grid grid-cols-1 gap-2">
        ${AriaState.languages.map(lang => {
          const selected = lang.iso === AriaState.activeCourseIso;
          const name = lang.name[ui] || lang.name.en || lang.name.ru;
          return `
            <button
              type="button"
              onclick="AriaApp.selectActiveCourse('${lang.iso}');"
              class="w-full px-3 py-3 rounded-xl border flex items-center justify-between text-left transition ${
                selected
                  ? 'bg-cobaltBrand/10 border-cobaltBrand dark:border-indigo-400'
                  : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder'
              }"
            >
              <span class="flex items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-lg aria-gradient-cobalt text-white text-xs font-bold flex items-center justify-center shrink-0">
                  ${this.esc(lang.glyph)}
                </span>
                <span class="min-w-0">
                  <span class="block text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(name)}</span>
                  <span class="block text-[10.5px] text-inkMuted">${this.esc(lang.iso)} · ${this.esc(lang.native)}</span>
                </span>
              </span>
              <span class="text-xs font-bold ${selected ? 'text-cobaltBrand dark:text-indigo-300' : 'text-transparent'}">✓</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  },
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
