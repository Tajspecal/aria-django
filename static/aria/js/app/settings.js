(function (AriaApp, AriaState, I18N) {
  'use strict';

  Object.assign(AriaApp, {
  renderSettingsView(container) {
    const ui = AriaState.uiLang;
    const isDark = document.documentElement.classList.contains('dark');
    const appLangs = [
      { code: 'ru', title: 'Русский', sub: 'Интерфейс на русском языке', tag: 'RU' },
      { code: 'tgk', title: 'Тоҷикӣ', sub: 'Интерфейс бо забони тоҷикӣ', tag: 'TGK' },
      { code: 'en', title: 'English', sub: 'Interface in English', tag: 'EN' },
      { code: 'fa', title: 'فارسی', sub: 'رابط به زبان فارسی', tag: 'FA' }
    ];

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">⚙️ ${this.t('settings.title')}</h2>
      </div>

      <!-- App Language -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <div>
          <h3 class="text-sm font-bold text-inkPrimary dark:text-white">🌐 ${this.t('profile.app_lang_title')}</h3>
          <p class="text-xs text-inkMuted dark:text-slate-400 mt-0.5">${this.t('profile.app_lang_desc')}</p>
        </div>

        <div class="space-y-2">
          ${appLangs.map(item => {
            const selected = ui === item.code;
            return `
              <button
                type="button"
                onclick="AriaApp.setUILang('${item.code}'); AriaApp.openSubScreen('settings'); AriaApp.showStatus('✓ ${item.title}');"
                class="w-full p-3 rounded-xl border flex items-center justify-between text-left transition ${
                  selected
                    ? 'bg-cobaltBrand/10 border-cobaltBrand dark:border-indigo-400'
                    : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'
                }"
              >
                <div class="flex items-center gap-3">
                  <span class="w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                    selected ? 'bg-cobaltBrand text-white' : 'bg-paperCard dark:bg-slateCard text-inkMuted'
                  }">
                    ${item.tag}
                  </span>
                  <div>
                    <div class="text-xs font-bold text-inkPrimary dark:text-white">${item.title}</div>
                    <div class="text-[11px] text-inkMuted dark:text-slate-400">${item.sub}</div>
                  </div>
                </div>
                <span class="text-xs font-bold ${selected ? 'text-cobaltBrand dark:text-indigo-300' : 'text-transparent'}">✓</span>
              </button>
            `;
          }).join('')}
        </div>
      </article>

      <!-- Theme -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-2.5 shadow-2xs">
        <h3 class="text-sm font-bold text-inkPrimary dark:text-white">${this.t('profile.theme_title')}</h3>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" onclick="AriaApp.toggleTheme(false); AriaApp.openSubScreen('settings');" class="py-2.5 rounded-xl border text-xs font-bold ${!isDark ? 'bg-cobaltBrand text-white border-cobaltBrand' : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'}">
            ☀️ ${this.t('profile.theme_light')}
          </button>
          <button type="button" onclick="AriaApp.toggleTheme(true); AriaApp.openSubScreen('settings');" class="py-2.5 rounded-xl border text-xs font-bold ${isDark ? 'bg-cobaltBrand text-white border-cobaltBrand' : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'}">
            🌙 ${this.t('profile.theme_dark')}
          </button>
        </div>
      </article>

      <!-- Display & Pronunciation Toggles -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <h3 class="text-sm font-bold text-inkPrimary dark:text-white">🔊 ${this.t('settings.display_title')}</h3>

        <label class="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <span class="text-xs font-semibold text-inkPrimary dark:text-slate-200">${this.t('settings.ipa_toggle')}</span>
          <input
            type="checkbox"
            ${AriaState.settings.showIPA ? 'checked' : ''}
            onchange="AriaState.settings.showIPA = this.checked; AriaApp.showStatus('✓ Настройки отображения обновлены');"
            class="w-4 h-4 rounded text-cobaltBrand"
          />
        </label>

        <label class="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <span class="text-xs font-semibold text-inkPrimary dark:text-slate-200">${this.t('settings.audio_toggle')}</span>
          <input
            type="checkbox"
            ${AriaState.settings.autoAudio ? 'checked' : ''}
            onchange="AriaState.settings.autoAudio = this.checked; AriaApp.showStatus('✓ Настройки произношения обновлены');"
            class="w-4 h-4 rounded text-cobaltBrand"
          />
        </label>
      </article>

      <!-- Notifications & Privacy -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <h3 class="text-sm font-bold text-inkPrimary dark:text-white">🔔 ${this.t('settings.privacy_title')}</h3>

        <label class="flex items-center justify-between gap-3 py-1 cursor-pointer">
          <span class="text-xs font-semibold text-inkPrimary dark:text-slate-200">${this.t('settings.notif_toggle')}</span>
          <input
            type="checkbox"
            ${AriaState.settings.notifications ? 'checked' : ''}
            onchange="AriaState.settings.notifications = this.checked; AriaApp.showStatus('✓ Настройки уведомлений сохранены');"
            class="w-4 h-4 rounded text-cobaltBrand"
          />
        </label>
      </article>
    `;
  },

  renderSocialList(container) {
    const mode = AriaState.socialListMode;
    const titles = {
      following: this.t('profile.following'),
      followers: this.t('profile.followers'),
      channels: this.t('profile.channels_count')
    };

    let itemsHtml = '';
    if (mode === 'channels') {
      const channels = AriaState.threads.filter(t => t.type === 'channel' && t.subscribed);
      itemsHtml = channels.map(ch => `
        <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(ch.title)}</div>
            <div class="text-[11px] text-inkMuted">${ch.subscribers} подписчиков · Админ-канал</div>
          </div>
          <button
            type="button"
            onclick="AriaApp.toggleChannelSub('${ch.id}')"
            class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder"
          >
            Отписаться
          </button>
        </div>
      `).join('');
    } else {
      const users = AriaState.socialUsers.filter(u => mode === 'following' ? u.isFollowing : u.followsYou);
      itemsHtml = users.map(u => `
        <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-bold text-inkPrimary dark:text-white">${this.esc(u.name)} <span class="font-normal text-inkMuted">${this.esc(u.handle)}</span></div>
            <div class="text-[11px] text-inkMuted truncate">${this.esc(u.bio)}</div>
          </div>
          <button
            type="button"
            onclick="AriaApp.toggleUserFollow('${u.id}')"
            class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold ${
              u.isFollowing ? 'bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder' : 'bg-cobaltBrand text-white'
            }"
          >
            ${u.isFollowing ? 'Подписан' : 'Подписаться'}
          </button>
        </div>
      `).join('');
    }

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${titles[mode]}</h2>
      </div>

      <div class="space-y-2.5">${itemsHtml}</div>
    `;
  },

  toggleUserFollow(userId) {
    const u = AriaState.socialUsers.find(x => x.id === userId);
    if (!u) return;
    u.isFollowing = !u.isFollowing;
    this.render();
  },

  renderAddKnownLang(container) {
    const ui = AriaState.uiLang;
    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <form onsubmit="AriaApp.handleAddKnownLang(event)" class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">${this.t('profile.known_langs_title')}</h2>

        <div>
          <label class="block text-[11px] font-bold mb-1">Язык</label>
          <select id="known-lang-iso" class="w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
            ${AriaState.languages.map(l => `<option value="${l.iso}">${l.name[ui]} (${l.iso})</option>`).join('')}
          </select>
        </div>

        <div>
          <label class="block text-[11px] font-bold mb-1">Уровень владения</label>
          <select id="known-lang-lvl" class="w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
            <option value="Родной / Native">Родной / Native</option>
            <option value="C2 · Носитель / Эксперт">C2 · Носитель / Эксперт</option>
            <option value="C1 · Свободно">C1 · Свободно</option>
            <option value="B2 · Разговорный">B2 · Разговорный</option>
            <option value="B1 · Базовый">B1 · Базовый</option>
          </select>
        </div>

        <button type="submit" class="w-full py-3 rounded-xl bg-cobaltBrand text-white text-xs font-bold">
          Сохранить в профиль
        </button>
      </form>
    `;
  },

  handleAddKnownLang(event) {
    event.preventDefault();
    const iso = document.getElementById('known-lang-iso').value;
    const level = document.getElementById('known-lang-lvl').value;
    const existing = AriaState.knownLanguages.find(k => k.iso === iso);
    if (existing) existing.level = level;
    else AriaState.knownLanguages.push({ iso, level });
    this.openSubScreen(null);
    this.showStatus('✓ Языковой паспорт профиля обновлён');
  },

  playAudio(word) {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(word);
        u.lang = 'ru-RU';
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
    this.showStatus(`🔊 ${word}`);
  }
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
