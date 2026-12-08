(function (AriaApp, AriaState, I18N) {
  'use strict';

  Object.assign(AriaApp, {
  /* =====================================================================
     TAB 5: ПРОФИЛЬ
     - Top header with 'Рейтинги' and 'Настройки' inline buttons
     - Known Languages ('Уже знаю'), Subscriptions ('На кого подписан'), Achievements
     ===================================================================== */
  renderProfile(container) {
    const ui = AriaState.uiLang;
    const isDark = document.documentElement.classList.contains('dark');
    const followingUsers = AriaState.socialUsers.filter(u => u.isFollowing);
    const followersCount = AriaState.socialUsers.filter(u => u.followsYou).length;
    const subscribedChannels = AriaState.threads.filter(t => t.type === 'channel' && t.subscribed);

    container.innerHTML = `
      <!-- Top Profile Bar with 'Рейтинги' and 'Настройки' buttons -->
      <div class="flex items-center justify-between gap-2">
        <h1 class="text-xl font-bold text-inkPrimary dark:text-white truncate">${this.t('nav.profile')}</h1>
        <div class="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onclick="AriaApp.openSubScreen('rankings')"
            class="px-3 py-1.5 rounded-xl bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand text-cobaltBrand dark:text-indigo-300 text-[11px] font-bold inline-flex items-center gap-1 transition shadow-2xs"
          >
            <span>🏆</span>
            <span>${this.t('profile.rankings_btn')}</span>
          </button>
          <button
            type="button"
            onclick="AriaApp.openSubScreen('settings')"
            class="px-3 py-1.5 rounded-xl aria-gradient text-white text-[11px] font-bold inline-flex items-center gap-1 transition shadow-2xs"
          >
            <span>⚙️</span>
            <span>${this.t('profile.settings_btn')}</span>
          </button>
        </div>
      </div>

      <!-- 1. User Header, Level Progress & Counters -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <div class="flex items-center gap-3.5">
          <!-- Custom Geometric Nested Diamond/Square Aria Emblem -->
          <div class="w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-sm">
            <svg viewBox="0 0 100 100" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="ariaIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#38BDF8" />
                  <stop offset="50%" stop-color="#4353D8" />
                  <stop offset="100%" stop-color="#7C3AED" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" rx="22" fill="url(#ariaIconGrad)" />
              <g fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linejoin="round">
                <polygon points="50,14 86,50 50,86 14,50" />
                <rect x="30" y="30" width="40" height="40" />
                <polygon points="50,30 70,50 50,70 30,50" />
                <rect x="40" y="40" width="20" height="20" />
              </g>
              <text x="50" y="55" text-anchor="middle" fill="#FFFFFF" font-family="Noto Sans, sans-serif" font-weight="800" font-size="15">A</text>
            </svg>
          </div>
          <div class="min-w-0 flex-1">
            <h2 class="text-sm font-extrabold text-inkPrimary dark:text-white leading-snug">MIRZOBOQI RAHIMZODA (Имрон)</h2>
            <p class="text-xs text-inkMuted dark:text-slate-400 truncate">@faridun_pamir · Хорог</p>
            <div class="flex items-center gap-2 mt-1 text-[11px] font-bold">
              <span class="text-amberBrand">🔥 —</span>
              <span class="text-inkMuted dark:text-slate-300">⚡ — XP</span>
            </div>
          </div>
        </div>


        <div class="grid grid-cols-3 gap-2 pt-1 border-t border-paperBorder dark:border-slateBorder">
          <button type="button" onclick="AriaState.socialListMode='following'; AriaApp.openSubScreen('social_list');" class="bg-paperSubtle dark:bg-slateSubtle hover:border-cobaltBrand/40 border border-transparent rounded-xl py-2.5 px-2 text-center transition">
            <div class="text-base font-extrabold text-inkPrimary dark:text-white">${followingUsers.length}</div>
            <div class="text-[10.5px] font-semibold text-inkMuted">${this.t('profile.following')}</div>
          </button>

          <button type="button" onclick="AriaState.socialListMode='followers'; AriaApp.openSubScreen('social_list');" class="bg-paperSubtle dark:bg-slateSubtle hover:border-cobaltBrand/40 border border-transparent rounded-xl py-2.5 px-2 text-center transition">
            <div class="text-base font-extrabold text-inkPrimary dark:text-white">${followersCount}</div>
            <div class="text-[10.5px] font-semibold text-inkMuted">${this.t('profile.followers')}</div>
          </button>

          <button type="button" onclick="AriaState.socialListMode='channels'; AriaApp.openSubScreen('social_list');" class="bg-paperSubtle dark:bg-slateSubtle hover:border-cobaltBrand/40 border border-transparent rounded-xl py-2.5 px-2 text-center transition">
            <div class="text-base font-extrabold text-cobaltBrand dark:text-indigo-300">${subscribedChannels.length}</div>
            <div class="text-[10.5px] font-semibold text-inkMuted">${this.t('profile.channels_count')}</div>
          </button>
        </div>
      </article>

      <!-- 2. LANGUAGES I ALREADY KNOW ('Уже знаю') -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-inkPrimary dark:text-white">🗣️ ${this.t('profile.known_langs_title')}</h2>
          <button type="button" onclick="AriaApp.openSubScreen('add_known_lang')" class="text-[11px] font-bold text-cobaltBrand dark:text-indigo-300">
            ${this.t('profile.add_known_btn')}
          </button>
        </div>

        <div class="space-y-2">
          ${AriaState.knownLanguages.map(kl => {
            const l = this.getLangObj(kl.iso);
            return `
              <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl px-3 py-2.5 flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-8 h-8 rounded-lg aria-gradient-cobalt text-white text-xs font-bold flex items-center justify-center shrink-0">
                    ${l.glyph}
                  </span>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(l.name[ui])} (${l.iso})</div>
                    <div class="text-[10.5px] text-inkMuted truncate">${this.esc(l.native)}</div>
                  </div>
                </div>
                <span class="shrink-0 px-2.5 py-0.5 rounded-full bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-[10.5px] font-bold">
                  ${this.esc(kl.level)}
                </span>
              </div>
            `;
          }).join('')}
        </div>
      </article>

      <!-- 3. SUBSCRIPTIONS ('На кого подписан и подписки') -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-sm font-bold text-inkPrimary dark:text-white">📌 ${this.t('profile.subscribed_to_title')}</h2>
          <div class="inline-flex bg-paperSubtle dark:bg-slateSubtle p-0.5 rounded-xl border border-paperBorder dark:border-slateBorder text-[10.5px] font-bold">
            <button
              type="button"
              onclick="AriaState.profileSubTab = 'users'; AriaApp.render();"
              class="px-2.5 py-1 rounded-lg transition ${
                AriaState.profileSubTab === 'users'
                  ? 'bg-cobaltBrand text-white'
                  : 'text-inkMuted dark:text-slate-400'
              }"
            >
              ${this.t('profile.followed_users_tab')} (${followingUsers.length})
            </button>
            <button
              type="button"
              onclick="AriaState.profileSubTab = 'channels'; AriaApp.render();"
              class="px-2.5 py-1 rounded-lg transition ${
                AriaState.profileSubTab === 'channels'
                  ? 'bg-cobaltBrand text-white'
                  : 'text-inkMuted dark:text-slate-400'
              }"
            >
              ${this.t('profile.followed_channels_tab')} (${subscribedChannels.length})
            </button>
          </div>
        </div>

        ${AriaState.profileSubTab === 'users' ? `
          <div class="space-y-2">
            ${followingUsers.length ? followingUsers.map(u => `
              <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(u.name)} <span class="font-normal text-inkMuted">${this.esc(u.handle)}</span></div>
                  <div class="text-[10.5px] text-inkMuted truncate">${this.esc(u.bio)}</div>
                </div>
                <button
                  type="button"
                  onclick="AriaApp.toggleUserFollow('${u.id}')"
                  class="shrink-0 px-2.5 py-1 rounded-lg bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-[10.5px] font-bold text-inkMuted hover:text-red-600 transition"
                >
                  Отписаться
                </button>
              </div>
            `).join('') : `<div class="text-xs text-inkMuted py-2">Вы пока ни на кого не подписаны</div>`}
          </div>
        ` : `
          <div class="space-y-2">
            ${subscribedChannels.length ? subscribedChannels.map(ch => `
              <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                <div onclick="AriaApp.switchTab('chats'); AriaApp.openChatThread('${ch.id}');" class="min-w-0 flex-1 cursor-pointer">
                  <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(ch.title)}</div>
                  <div class="text-[10.5px] text-inkMuted">${this.esc(ch.badge)} · ${ch.subscribers} подп.</div>
                </div>
                <button
                  type="button"
                  onclick="AriaApp.toggleChannelSub('${ch.id}')"
                  class="shrink-0 px-2.5 py-1 rounded-lg bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-[10.5px] font-bold text-inkMuted hover:text-red-600 transition"
                >
                  Отписаться
                </button>
              </div>
            `).join('') : `<div class="text-xs text-inkMuted py-2">Нет активных подписок на каналы</div>`}
          </div>
        `}
      </article>

      <!-- 4. CURRENTLY STUDYING LANGUAGES -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-inkPrimary dark:text-white">🎯 ${this.t('profile.studying_langs_title')}</h2>
          <button type="button" onclick="AriaApp.switchTab('dictionary')" class="text-[11px] font-bold text-cobaltBrand dark:text-indigo-300">
            62 языка →
          </button>
        </div>

        <div class="space-y-2">
          ${AriaState.enrolledCourses.map(iso => {
            const l = this.getLangObj(iso);
            const isActive = iso === AriaState.activeCourseIso;
            return `
              <button
                type="button"
                onclick="AriaApp.selectActiveCourse('${iso}'); AriaApp.switchTab('profile');"
                class="w-full px-3 py-2.5 rounded-xl border flex items-center justify-between text-left transition ${
                  isActive
                    ? 'bg-cobaltBrand/10 border-cobaltBrand dark:border-indigo-400'
                    : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'
                }"
              >
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-8 h-8 rounded-lg aria-gradient-cobalt text-white text-xs font-bold flex items-center justify-center shrink-0">
                    ${l.glyph}
                  </span>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(l.name[ui])} (${l.iso})</div>
                  </div>
                </div>
                <span class="text-[11px] font-bold ${isActive ? 'text-cobaltBrand dark:text-indigo-300' : 'text-inkMuted'}">
                  ${isActive ? '✓ Активен' : 'Выбрать'}
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </article>

      <!-- 5. ACHIEVEMENTS -->
      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3 shadow-2xs">
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">🏆 ${this.t('profile.achievements_title')}</h2>
        <p class="text-xs text-inkMuted dark:text-slate-400">Раздел достижений появится позже.</p>
      </article>
    `;
  },

  renderRankingsView(container) {
    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">🏆 ${this.t('rankings.title')}</h2>
      </div>

      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-6 text-center text-xs text-inkMuted">
        Раздел рейтингов появится позже.
      </div>
    `;
  },
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
