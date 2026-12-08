(function (AriaApp, AriaState, I18N) {
  'use strict';

  Object.assign(AriaApp, {
  /* =====================================================================
     TAB 2: ИГРЫ
     ===================================================================== */
  renderGamesHub(container) {
    const ui = AriaState.uiLang;
    const lang = this.getLangObj(AriaState.activeCourseIso);
    const cards = [
      {
        sub: 'game_flashcards',
        badge: '3D',
        title: this.t('games.fc_title'),
        desc: this.t('games.fc_desc'),
        accent: 'aria-gradient'
      },
      {
        sub: 'game_match',
        badge: '62',
        title: this.t('games.match_title'),
        desc: this.t('games.match_desc'),
        accent: 'aria-gradient-cobalt'
      },
      {
        sub: 'game_quiz',
        badge: 'XP',
        title: this.t('games.quiz_title'),
        desc: this.t('games.quiz_desc'),
        accent: 'bg-magentaBrand'
      }
    ];

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-inkPrimary dark:text-white">${this.t('games.title')}</h1>
        <span class="px-2.5 py-1 rounded-full bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-[11px] font-bold">
          ${this.esc(lang.name[ui])} (${lang.iso})
        </span>
      </div>

      <div class="space-y-3">
        ${cards.map(c => `
          <article
            onclick="AriaApp.openSubScreen('${c.sub}')"
            class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand/50 rounded-2xl p-4 flex items-center justify-between gap-3.5 shadow-2xs cursor-pointer transition"
          >
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="w-12 h-12 rounded-2xl ${c.accent} text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                ${c.badge}
              </div>
              <div class="min-w-0">
                <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${c.title}</h2>
                <p class="text-xs text-inkMuted dark:text-slate-400 line-clamp-2 mt-0.5">${c.desc}</p>
              </div>
            </div>
            <span class="shrink-0 text-xs font-bold text-cobaltBrand dark:text-indigo-300">${this.t('games.play_btn')}</span>
          </article>
        `).join('')}
      </div>
    `;
  },

  renderGameFlashcards(container) {
    const ui = AriaState.uiLang;
    const deck = AriaState.words.filter(w => w.lang === AriaState.activeCourseIso);
    const activeDeck = deck.length ? deck : AriaState.words;
    const card = activeDeck[AriaState.fcIndex % activeDeck.length];
    const lang = this.getLangObj(card.lang);
    const concept = this.getConceptObj(card.conceptId);
    const isRTL = card.script === 'arabic';

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-mono text-inkMuted">${(AriaState.fcIndex % activeDeck.length) + 1} / ${activeDeck.length}</span>
      </div>

      <div class="perspective-1000 h-64 cursor-pointer" onclick="AriaState.fcFlipped = !AriaState.fcFlipped; AriaApp.render();">
        <div class="flashcard-inner ${AriaState.fcFlipped ? 'is-flipped' : ''}">
          <div class="flashcard-face bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-6 flex flex-col justify-between shadow-sm">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-full bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-xs font-bold">
                ${this.esc(lang.name[ui])} (${lang.iso})
              </span>
              <span class="text-[11px] text-inkMuted">${this.esc(card.dialect)}</span>
            </div>

            <div class="text-center space-y-1.5">
              <div dir="${isRTL ? 'rtl' : 'ltr'}" class="text-4xl font-bold text-inkPrimary dark:text-white ${isRTL ? 'font-arabic text-5xl' : ''}">
                ${this.esc(card.word)}
              </div>
              <div class="text-sm font-mono text-inkMuted dark:text-slate-400">${this.esc(card.ipa)}</div>
            </div>

            <div class="text-center text-[11px] text-inkMuted">${this.t('games.flip_hint')}</div>
          </div>

          <div class="flashcard-face flashcard-back aria-gradient rounded-2xl p-6 flex flex-col justify-between text-white shadow-sm">
            <div class="text-xs font-bold uppercase tracking-wider opacity-85">${this.esc(concept.category)}</div>
            <div class="text-center space-y-2">
              <div class="text-2xl font-extrabold">${this.esc(concept.labels[ui])}</div>
              <p dir="${isRTL ? 'rtl' : 'ltr'}" class="text-sm opacity-95 ${isRTL ? 'font-arabic text-base' : ''}">«${this.esc(card.example)}»</p>
              <p class="text-xs opacity-85">${this.esc(card.exampleTr)}</p>
            </div>
            <div class="text-center text-[11px] opacity-85">RU: ${this.esc(concept.labels.ru)} · TGK: ${this.esc(concept.labels.tgk)}</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button type="button" onclick="AriaState.fcIndex++; AriaState.fcFlipped=false; AriaApp.render();" class="py-3 rounded-xl bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-xs font-bold">
          ↻ ${this.t('games.repeat')}
        </button>
        <button type="button" onclick="AriaState.fcIndex++; AriaState.fcFlipped=false; AriaState.userXP+=10; AriaApp.render(); AriaApp.showStatus('+10 XP');" class="py-3 rounded-xl bg-cobaltBrand text-white text-xs font-bold">
          ✓ ${this.t('games.know')} (+10 XP)
        </button>
      </div>
    `;
  },

  renderGameMatch(container) {
    const pairs = [
      { id: 'm1', left: 'хиц (sgh)', right: 'Вода · об (tgk)' },
      { id: 'm2', left: 'мод (sgh)', right: 'Мать · модар (tgk)' },
      { id: 'm3', left: 'хӯр (sgh)', right: 'Солнце · خورشید (fas)' },
      { id: 'm4', left: 'آپ (bal)', right: 'Вода · хац (yai)' }
    ];
    const shuffledRight = [pairs[2], pairs[0], pairs[3], pairs[1]];

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-bold text-cobaltBrand dark:text-indigo-300">${AriaState.matchSolved.length} / ${pairs.length}</span>
      </div>

      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3">
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${this.t('games.match_title')}</h2>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="space-y-2">
            ${pairs.map(p => {
              const solved = AriaState.matchSolved.includes(p.id);
              const sel = AriaState.matchSelectedLeft === p.id;
              return `
                <button
                  type="button"
                  ${solved ? 'disabled' : ''}
                  onclick="AriaState.matchSelectedLeft = '${p.id}'; AriaApp.render();"
                  class="w-full py-3 px-3 rounded-xl border text-xs font-bold transition ${
                    solved ? 'opacity-35 bg-paperSubtle dark:bg-slateSubtle' :
                    sel ? 'bg-cobaltBrand text-white border-cobaltBrand' :
                    'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'
                  }"
                >
                  ${this.esc(p.left)}
                </button>
              `;
            }).join('')}
          </div>

          <div class="space-y-2">
            ${shuffledRight.map(p => {
              const solved = AriaState.matchSolved.includes(p.id);
              return `
                <button
                  type="button"
                  ${solved ? 'disabled' : ''}
                  onclick="AriaApp.handleMatchRight('${p.id}')"
                  class="w-full py-3 px-3 rounded-xl border text-xs font-bold transition ${
                    solved ? 'opacity-35 bg-paperSubtle dark:bg-slateSubtle' :
                    'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder hover:border-cobaltBrand'
                  }"
                >
                  ${this.esc(p.right)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  },

  handleMatchRight(rightId) {
    if (!AriaState.matchSelectedLeft) return;
    if (AriaState.matchSelectedLeft === rightId) {
      AriaState.matchSolved.push(rightId);
      AriaState.matchSelectedLeft = null;
      AriaState.userXP += 15;
      if (AriaState.matchSolved.length === 4) {
        this.showStatus('🎉 Все когнаты соединены! +60 XP');
        AriaState.matchSolved = [];
      }
    } else {
      AriaState.matchSelectedLeft = null;
      this.showStatus('Попробуйте другую пару');
    }
    this.render();
  },

  renderGameQuiz(container) {
    const ui = AriaState.uiLang;
    const w = AriaState.words[AriaState.quizIndex % AriaState.words.length];
    const lang = this.getLangObj(w.lang);
    const correctConcept = this.getConceptObj(w.conceptId);
    const choices = AriaState.concepts.slice(0, 4);
    if (!choices.some(c => c.id === correctConcept.id)) choices[0] = correctConcept;

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-bold text-amberBrand">Серия ×${AriaState.quizStreak}</span>
      </div>

      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-5 space-y-4">
        <div class="text-xs font-bold text-cobaltBrand dark:text-indigo-300">${this.esc(lang.name[ui])} (${lang.iso}) · ${this.esc(w.ipa)}</div>
        <div dir="${w.script === 'arabic' ? 'rtl' : 'ltr'}" class="text-3xl font-extrabold text-center py-3 text-inkPrimary dark:text-white ${w.script === 'arabic' ? 'font-arabic text-4xl' : ''}">
          ${this.esc(w.word)}
        </div>

        <div class="grid grid-cols-2 gap-2">
          ${choices.map(ch => `
            <button
              type="button"
              onclick="AriaApp.answerBlitz('${ch.id}', '${correctConcept.id}')"
              class="py-3 px-3 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder hover:border-cobaltBrand text-xs font-bold transition"
            >
              ${this.esc(ch.labels[ui])}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  },

  answerBlitz(pickedId, correctId) {
    if (pickedId === correctId) {
      AriaState.quizStreak++;
      AriaState.userXP += 15;
      this.showStatus(`✓ Верно! +15 XP`);
    } else {
      AriaState.quizStreak = 0;
      this.showStatus('Неверно — серия сброшена');
    }
    AriaState.quizIndex++;
    this.render();
  },
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
