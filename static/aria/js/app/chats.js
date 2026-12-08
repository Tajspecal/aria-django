(function (AriaApp, AriaState, I18N) {
  'use strict';

  Object.assign(AriaApp, {
  /* =====================================================================
     TAB 4: ЧАТЫ
     - Top Search button searches both users & all 62 channels/groups
     - Top Pencil button opens chat operations & Create Group action
     ===================================================================== */
  markAllChatsRead() {
    AriaState.threads.forEach(t => { t.unread = 0; });
    document.getElementById('chat-unread-dot')?.classList.add('hidden');
    AriaState.chatComposeOpen = false;
    this.render();
    this.showStatus('✓ Все сообщения отмечены как прочитанные');
  },

  startDirectChatWithUser(userId) {
    const user = AriaState.socialUsers.find(u => u.id === userId);
    if (!user) return;
    const threadId = `dm_${user.id}`;
    let existing = AriaState.threads.find(t => t.id === threadId);
    if (!existing) {
      existing = {
        id: threadId,
        type: 'direct',
        title: user.name,
        badge: `Личный чат · ${user.handle}`,
        avatar: user.name.slice(0, 2).toUpperCase(),
        rtl: false,
        subscribers: 0,
        subscribed: true,
        unread: 0,
        messages: [
          {
            sender: user.name,
            text: `Салом! ${user.bio}. Готов(а) пообщаться и обсудить лексику!`,
            time: 'Сейчас',
            mine: false,
            rtl: false
          }
        ]
      };
      AriaState.threads.unshift(existing);
    }
    AriaState.chatSearch = '';
    AriaState.chatSearchOpen = false;
    AriaState.chatComposeOpen = false;
    this.openChatThread(threadId);
  },

  renderChatsHub(container) {
    const q = AriaState.chatSearch.trim().toLowerCase();

    const visibleThreads = AriaState.threads.filter(th => th.type !== 'channel' || th.subscribed);

    const matchedUsers = q
      ? AriaState.socialUsers.filter(u =>
          u.name.toLowerCase().includes(q) ||
          u.handle.toLowerCase().includes(q) ||
          u.bio.toLowerCase().includes(q)
        )
      : [];

    const matchedChannelsAndGroups = q
      ? AriaState.threads.filter(th =>
          th.title.toLowerCase().includes(q) ||
          (th.langIso && th.langIso.toLowerCase().includes(q))
        )
      : [];

    container.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h1 class="text-xl font-bold text-inkPrimary dark:text-white">${this.t('chats.title')}</h1>
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            onclick="AriaState.chatSearchOpen = !AriaState.chatSearchOpen; if (AriaState.chatSearchOpen) AriaState.chatComposeOpen = false; if (!AriaState.chatSearchOpen) AriaState.chatSearch = ''; AriaApp.render();"
            class="px-3 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1.5 transition ${
              AriaState.chatSearchOpen
                ? 'aria-gradient text-white border-transparent shadow-2xs'
                : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder text-cobaltBrand dark:text-indigo-300'
            }"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="M21 21l-4.35-4.35"></path>
            </svg>
            <span>Поиск</span>
          </button>

          <!-- Pencil Action Button for Chat Operations & Creating a Group -->
          <button
            type="button"
            onclick="AriaState.chatComposeOpen = !AriaState.chatComposeOpen; if (AriaState.chatComposeOpen) { AriaState.chatSearchOpen = false; AriaState.chatSearch = ''; } AriaApp.render();"
            title="Действия с чатами и создание группы"
            class="w-8 h-8 rounded-xl border flex items-center justify-center transition ${
              AriaState.chatComposeOpen
                ? 'aria-gradient text-white border-transparent shadow-2xs'
                : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder text-cobaltBrand dark:text-indigo-300 hover:border-cobaltBrand'
            }"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 3.487a2.121 2.121 0 113 3L7.5 18.85 3 20l1.15-4.5L16.862 3.487z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Pencil Operations Menu (Create Group, Write to User, Mark All Read) -->
      ${AriaState.chatComposeOpen ? `
        <div class="bg-paperCard dark:bg-slateCard border border-cobaltBrand/40 rounded-2xl p-3 space-y-2 shadow-xs">
          <div class="flex items-center justify-between px-1">
            <span class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">Операции с чатами</span>
            <button type="button" onclick="AriaState.chatComposeOpen = false; AriaApp.render();" class="text-xs font-bold text-inkMuted px-1">✕</button>
          </div>

          <div class="grid grid-cols-1 gap-1.5 text-xs">
            <button
              type="button"
              onclick="AriaState.chatComposeOpen = false; AriaApp.openSubScreen('create_group');"
              class="w-full px-3 py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle hover:bg-cobaltBrand/10 border border-paperBorder dark:border-slateBorder flex items-center justify-between text-left transition"
            >
              <span class="font-bold text-inkPrimary dark:text-white">👥 Создать группу сообщества</span>
              <span class="text-cobaltBrand dark:text-indigo-300 font-bold">›</span>
            </button>

            <button
              type="button"
              onclick="AriaState.chatComposeOpen = false; AriaState.chatSearchOpen = true; AriaApp.render();"
              class="w-full px-3 py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle hover:bg-cobaltBrand/10 border border-paperBorder dark:border-slateBorder flex items-center justify-between text-left transition"
            >
              <span class="font-bold text-inkPrimary dark:text-white">✉️ Написать пользователю</span>
              <span class="text-cobaltBrand dark:text-indigo-300 font-bold">›</span>
            </button>

            <button
              type="button"
              onclick="AriaApp.markAllChatsRead()"
              class="w-full px-3 py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle hover:bg-cobaltBrand/10 border border-paperBorder dark:border-slateBorder flex items-center justify-between text-left transition"
            >
              <span class="font-bold text-inkPrimary dark:text-white">✓ Прочитать все чаты</span>
              <span class="text-inkMuted text-[11px]">Сбросить счётчик</span>
            </button>
          </div>
        </div>
      ` : ''}

      <!-- Top Search Bar for Users & 62 Language Channels -->
      ${AriaState.chatSearchOpen ? `
        <div class="relative">
          <input
            type="text"
            autofocus
            value="${this.esc(AriaState.chatSearch)}"
            oninput="AriaState.chatSearch = this.value; AriaApp.render();"
            placeholder="${this.t('chats.search_ph')}"
            class="w-full pl-9 pr-8 py-2.5 bg-paperCard dark:bg-slateCard border border-cobaltBrand rounded-2xl text-xs shadow-2xs focus:outline-none"
          />
          <svg class="w-4 h-4 text-cobaltBrand absolute left-3 top-2.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="M21 21l-4.35-4.35"></path>
          </svg>
          ${AriaState.chatSearch ? `
            <button type="button" onclick="AriaState.chatSearch = ''; AriaApp.render();" class="absolute right-2.5 top-2 text-xs font-bold text-inkMuted px-1">✕</button>
          ` : ''}
        </div>
      ` : ''}

      ${q ? `
        <!-- Live Search Results: Users + All 62 Channels & Groups -->
        <div class="space-y-3">
          ${matchedUsers.length ? `
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-inkMuted px-1">Пользователи (${matchedUsers.length})</div>
              ${matchedUsers.map(u => `
                <div
                  onclick="AriaApp.startDirectChatWithUser('${u.id}')"
                  class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand/50 rounded-2xl p-3 flex items-center justify-between gap-2.5 cursor-pointer transition"
                >
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-10 h-10 rounded-xl aria-gradient text-white font-bold text-xs flex items-center justify-center shrink-0">
                      ${this.esc(u.name.slice(0, 2).toUpperCase())}
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(u.name)} <span class="font-normal text-inkMuted">${this.esc(u.handle)}</span></div>
                      <div class="text-[10.5px] text-inkMuted truncate">${this.esc(u.bio)}</div>
                    </div>
                  </div>
                  <span class="shrink-0 px-2.5 py-1 rounded-xl bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-[11px] font-bold">
                    Написать
                  </span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${matchedChannelsAndGroups.length ? `
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-inkMuted px-1">Каналы и группы (${matchedChannelsAndGroups.length})</div>
              ${matchedChannelsAndGroups.map(ch => `
                <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3 flex items-center justify-between gap-2.5">
                  <div onclick="AriaApp.openChatThread('${ch.id}')" class="flex items-center gap-2.5 min-w-0 cursor-pointer flex-1">
                    <div class="w-10 h-10 rounded-xl aria-gradient-cobalt text-white font-bold text-xs flex items-center justify-center shrink-0 ${ch.rtl ? 'font-arabic text-base' : ''}">
                      ${this.esc(ch.avatar)}
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(ch.title)}</div>
                      <div class="text-[10.5px] text-inkMuted">${this.esc(ch.badge)} · ${ch.subscribers} подп.</div>
                    </div>
                  </div>
                  ${ch.type === 'channel' ? `
                    <button
                      type="button"
                      onclick="AriaApp.toggleChannelSub('${ch.id}')"
                      class="shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                        ch.subscribed
                          ? 'bg-paperSubtle dark:bg-slateSubtle text-inkPrimary dark:text-white border border-paperBorder dark:border-slateBorder'
                          : 'bg-cobaltBrand text-white hover:bg-cobaltHover'
                      }"
                    >
                      ${ch.subscribed ? 'Отписаться' : this.t('chats.subscribe')}
                    </button>
                  ` : `
                    <button
                      type="button"
                      onclick="AriaApp.openChatThread('${ch.id}')"
                      class="shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-cobaltBrand text-white"
                    >
                      Открыть
                    </button>
                  `}
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${!matchedUsers.length && !matchedChannelsAndGroups.length ? `
            <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-6 text-center text-xs text-inkMuted">
              Ничего не найдено по запросу «${this.esc(AriaState.chatSearch)}»
            </div>
          ` : ''}
        </div>
      ` : `
        <!-- Subscribed Channels & Active Chats List -->
        <div class="space-y-2.5">
          ${!visibleThreads.length ? `
            <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-8 text-center space-y-2">
              <div class="text-2xl">💬</div>
              <div class="text-xs font-bold text-inkPrimary dark:text-white">Здесь пока пусто</div>
              <p class="text-[11px] text-inkMuted">Нажмите «Поиск» сверху, чтобы найти пользователя или подписаться на канал любого из 62 языков.</p>
            </div>
          ` : visibleThreads.map(th => {
            const lastMsg = th.messages[th.messages.length - 1];
            const isChannel = th.type === 'channel';

            return `
              <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3.5 shadow-2xs space-y-2.5">
                <div
                  onclick="AriaApp.openChatThread('${th.id}')"
                  class="flex items-center gap-3 cursor-pointer"
                >
                  <div class="w-12 h-12 rounded-2xl aria-gradient-cobalt text-white font-bold text-sm flex items-center justify-center shrink-0 ${th.rtl ? 'font-arabic text-base' : ''}">
                    ${this.esc(th.avatar)}
                  </div>

                  <div class="flex-1 min-w-0 space-y-0.5">
                    <div class="flex items-center justify-between gap-2">
                      <h2 class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(th.title)}</h2>
                      ${th.unread ? `<span class="px-1.5 py-0.2 rounded-full bg-magentaBrand text-white text-[10px] font-bold">${th.unread}</span>` : ''}
                    </div>

                    <div class="flex items-center gap-1.5 text-[10.5px]">
                      <span class="px-1.5 py-0.2 rounded bg-paperSubtle dark:bg-slateSubtle font-semibold ${isChannel ? 'text-cobaltBrand dark:text-indigo-300' : 'text-magentaBrand'}">
                        ${this.esc(th.badge)}
                      </span>
                      ${isChannel ? `<span class="text-inkMuted">· ${th.subscribers} подп.</span>` : ''}
                    </div>

                    <p dir="${lastMsg.rtl ? 'rtl' : 'ltr'}" class="text-xs text-inkMuted dark:text-slate-400 truncate ${lastMsg.rtl ? 'font-arabic' : ''}">
                      ${this.esc(lastMsg.text)}
                    </p>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;
  },

  toggleChannelSub(channelId) {
    const ch = AriaState.threads.find(t => t.id === channelId);
    if (!ch) return;
    ch.subscribed = !ch.subscribed;
    ch.subscribers += ch.subscribed ? 1 : -1;
    this.render();
    this.showStatus(ch.subscribed ? `✓ Вы подписались на «${ch.title}»` : `Вы отписались от «${ch.title}»`);
  },

  openChatThread(threadId) {
    AriaState.activeChatId = threadId;
    const th = AriaState.threads.find(t => t.id === threadId);
    if (th) th.unread = 0;
    const hasUnread = AriaState.threads.some(t => t.subscribed && t.unread > 0);
    document.getElementById('chat-unread-dot')?.classList.toggle('hidden', !hasUnread);
    this.openSubScreen('chat_thread');
  },

  renderChatThread(container) {
    const th = AriaState.threads.find(t => t.id === AriaState.activeChatId) || AriaState.threads[0];
    const isChannel = th.type === 'channel';

    container.innerHTML = `
      <div class="flex items-center justify-between border-b border-paperBorder dark:border-slateBorder pb-2.5 gap-2">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300 shrink-0">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <div class="text-right min-w-0">
          <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">${this.esc(th.title)}</div>
          <div class="text-[10px] text-inkMuted">${this.esc(th.badge)} ${isChannel ? `· ${th.subscribers} подписчиков` : ''}</div>
        </div>
      </div>

      <div class="space-y-2.5 min-h-[48vh]">
        ${th.messages.map(m => `
          <div class="flex flex-col ${m.mine ? 'items-end' : 'items-start'}">
            <span class="text-[10px] text-inkMuted mb-0.5 px-1">${this.esc(m.sender)} · ${m.time}</span>
            <div
              dir="${m.rtl ? 'rtl' : 'ltr'}"
              class="max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${m.rtl ? 'font-arabic text-sm' : ''} ${
                m.mine
                  ? 'bg-cobaltBrand text-white rounded-br-sm'
                  : 'bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-inkPrimary dark:text-slate-100 rounded-bl-sm'
              }"
            >
              ${this.esc(m.text)}
            </div>
          </div>
        `).join('')}
      </div>

      ${isChannel ? `
        <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3 flex items-center justify-between gap-2">
          <span class="text-[11px] text-inkMuted dark:text-slate-400">${this.t('chats.channel_readonly')}</span>
          <button
            type="button"
            onclick="AriaApp.toggleChannelSub('${th.id}')"
            class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold ${
              th.subscribed
                ? 'bg-paperSubtle dark:bg-slateSubtle text-inkPrimary dark:text-white border border-paperBorder dark:border-slateBorder'
                : 'bg-cobaltBrand text-white'
            }"
          >
            ${th.subscribed ? '✓ ' + this.t('chats.subscribed') : '+ ' + this.t('chats.subscribe')}
          </button>
        </div>
      ` : `
        <form onsubmit="AriaApp.sendThreadMessage(event)" class="flex items-center gap-2 pt-2">
          <input id="thread-msg-input" type="text" required placeholder="${this.t('chats.input_ph')}" class="flex-1 px-3.5 py-2.5 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
          <button type="submit" class="px-4 py-2.5 rounded-xl bg-cobaltBrand text-white text-xs font-bold">
            ${this.t('chats.send')}
          </button>
        </form>
      `}
    `;
  },

  sendThreadMessage(event) {
    event.preventDefault();
    const inp = document.getElementById('thread-msg-input');
    const text = inp.value.trim();
    if (!text) return;
    const th = AriaState.threads.find(t => t.id === AriaState.activeChatId);
    const hasArabic = /[\u0600-\u06FF]/.test(text);
    th.messages.push({
      sender: 'Вы (Фаридун К.)',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mine: true,
      rtl: hasArabic
    });
    this.render();
  },

  renderCreateGroup(container) {
    const ui = AriaState.uiLang;
    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <form onsubmit="AriaApp.handleCreateGroup(event)" class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">Создать группу сообщества</h2>

        <div>
          <label class="block text-[11px] font-bold mb-1">Название группы *</label>
          <input id="new-grp-title" type="text" required placeholder="Напр.: Бартангский диалект и фольклор" class="w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
        </div>

        <div>
          <label class="block text-[11px] font-bold mb-1">Основной язык группы</label>
          <select id="new-grp-lang" class="w-full px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
            ${AriaState.languages.map(l => `<option value="${l.iso}">${l.name[ui]} (${l.iso})</option>`).join('')}
          </select>
        </div>

        <button type="submit" class="w-full py-3 rounded-xl bg-cobaltBrand text-white text-xs font-bold">
          Создать группу сообщества
        </button>
      </form>
    `;
  },

  handleCreateGroup(event) {
    event.preventDefault();
    const title = document.getElementById('new-grp-title').value.trim();
    const iso = document.getElementById('new-grp-lang').value;
    const newId = 'grp_' + Date.now();
    AriaState.threads.unshift({
      id: newId,
      type: 'group',
      title: `Сообщество: ${title}`,
      badge: `Группа · ${iso}`,
      avatar: iso.toUpperCase(),
      rtl: false,
      subscribers: 1,
      subscribed: true,
      unread: 0,
      messages: [
        { sender: 'Вы (Фаридун К.)', text: 'Группа сообщества создана! Добро пожаловать к обсуждению.', time: 'Сейчас', mine: true, rtl: false }
      ]
    });
    this.openChatThread(newId);
    this.showStatus('✓ Группа сообщества создана');
  },
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
