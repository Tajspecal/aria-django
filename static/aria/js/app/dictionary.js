(function (AriaApp, AriaState, I18N) {
  'use strict';

  Object.assign(AriaApp, {
  /* =====================================================================
     TAB 3: СЛОВАРЬ
     - Always-visible filter bar ('Все языки', 'Все категории', 'Перевод (N)')
     - Compact ISO code direction switcher (e.g. RU ⇄ TJ / FAS)
     - Inline community validation for newly added words ('На проверке' + voting)
     ===================================================================== */
  toggleTargetLang(iso) {
    const idx = AriaState.dictTargetLangs.indexOf(iso);
    if (idx >= 0) {
      if (AriaState.dictTargetLangs.length > 1) {
        AriaState.dictTargetLangs.splice(idx, 1);
      }
    } else {
      AriaState.dictTargetLangs.push(iso);
    }
    this.render();
  },

  swapDictDirection() {
    AriaState.dictDirectionMode = AriaState.dictDirectionMode === 'ui_to_target' ? 'target_to_ui' : 'ui_to_target';
    this.render();
  },

  voteWordEntry(wordId, choice) {
    const entry = AriaState.words.find(w => w.id === wordId);
    if (!entry || !entry.unverified) return;

    if (entry.userVote && entry.votes[entry.userVote] > 0) {
      entry.votes[entry.userVote] -= 1;
    }

    if (entry.userVote === choice) {
      entry.userVote = null;
    } else {
      entry.userVote = choice;
      entry.votes[choice] = (entry.votes[choice] || 0) + 1;
    }

    if (entry.votes.yes >= 3) {
      entry.unverified = false;
      entry.isNew = false;
      this.showStatus(`✓ Слово «${entry.word}» подтверждено сообществом!`);
    } else if (entry.votes.no >= 3) {
      AriaState.words = AriaState.words.filter(w => w.id !== wordId);
      this.showStatus(`✕ Запись «${entry.word}» отклонена голосованием сообщества`);
    }

    this.render();
  },

  renderDictionary(container) {
    const ui = AriaState.uiLang;
    const q = AriaState.dictSearch.trim().toLowerCase();
    const uiCodeMap = { ru: 'RU', tgk: 'TJ', en: 'EN', fa: 'FA' };
    const uiLangNames = { ru: 'Русский', tgk: 'Тоҷикӣ', en: 'English', fa: 'فارسی' };
    const primaryTargetObj = this.getLangObj(AriaState.activeCourseIso);
    const courseWords = AriaState.words.filter(w => w.lang === AriaState.activeCourseIso);
    const primaryTargetCode = primaryTargetObj.iso === 'tgk' ? 'TJ' : primaryTargetObj.iso.toUpperCase();
    const isReverse = AriaState.dictDirectionMode === 'target_to_ui';
    const comparisonLangs = AriaState.availableTranslationLanguages
      .map(iso => this.getLangObj(iso))
      .filter(Boolean);

    const leftDirCode = isReverse ? primaryTargetCode : uiCodeMap[ui];

    const filtered = AriaState.words.filter(w => {
      const c = this.getConceptObj(w.conceptId);
      if (AriaState.dictLangFilter !== 'all' && w.lang !== AriaState.dictLangFilter) return false;
      if (AriaState.dictCatFilter !== 'all' && c.category !== AriaState.dictCatFilter) return false;

      if (!q) return true;
      const allLabels = `${c.labels.ru} ${c.labels.tgk} ${c.labels.en}`.toLowerCase();
      const inLexeme = w.word.toLowerCase().includes(q) || w.ipa.toLowerCase().includes(q) || w.exampleTr.toLowerCase().includes(q);
      const inConcept = allLabels.includes(q);

      if (isReverse) {
        return (w.lang === AriaState.dictPrimaryTarget && inLexeme) || inConcept;
      }
      return inLexeme || inConcept;
    });

    container.innerHTML = `
      <!-- Compact Header -->
      <div class="flex items-center justify-between gap-2">
        <h1 class="text-lg font-bold text-inkPrimary dark:text-white truncate">${this.t('dict.title')}</h1>
        <button
          type="button"
          onclick="AriaApp.openSubScreen('word_submit')"
          class="shrink-0 px-3 py-1.5 rounded-xl bg-cobaltBrand hover:bg-cobaltHover text-white text-[11px] font-bold transition shadow-2xs"
        >
          ${this.t('dict.add_word_short')}
        </button>
      </div>

      <!-- Search Box + Compact ISO Code Direction Switcher (e.g. RU ⇄ TJ / FAS) -->
      <div class="space-y-2">
        <div class="flex items-center gap-1.5">
          <div class="relative flex-1 min-w-0">
            <input
              type="text"
              value="${this.esc(AriaState.dictSearch)}"
              oninput="AriaState.dictSearch = this.value; AriaApp.render();"
              dir="${isReverse && primaryTargetObj.rtl ? 'rtl' : 'ltr'}"
              placeholder="${isReverse ? `${primaryTargetObj.name[ui]}...` : `${uiLangNames[ui]}...`}"
              class="w-full pl-8 pr-2.5 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder focus:border-cobaltBrand rounded-xl text-xs ${isReverse && primaryTargetObj.rtl ? 'font-arabic text-sm' : ''}"
            />
            <svg class="w-3.5 h-3.5 text-inkMuted absolute left-2.5 top-2.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="M21 21l-4.35-4.35"></path>
            </svg>
          </div>

          <!-- Compact Code Direction Switcher (e.g. RU ⇄ TJ) -->
          <div class="shrink-0 inline-flex items-center bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-xl p-0.5 gap-0.5">
            <span class="px-1.5 text-[11px] font-extrabold font-mono text-inkPrimary dark:text-white">
              ${this.esc(leftDirCode)}
            </span>
            <button
              type="button"
              onclick="AriaApp.swapDictDirection()"
              title="Поменять направление"
              class="w-6 h-6 rounded-lg bg-cobaltBrand/12 hover:bg-cobaltBrand hover:text-white text-cobaltBrand dark:text-indigo-300 flex items-center justify-center font-bold text-xs transition"
            >
              ⇄
            </button>
            <span class="px-1 text-[11px] font-extrabold font-mono text-cobaltBrand dark:text-indigo-300">${this.esc(primaryTargetCode)}</span>
          </div>
        </div>

        <!-- Always-Visible Language, Category & Parallel Translation Filter Bar -->
        <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-2 space-y-2 shadow-2xs">
          <div class="grid grid-cols-2 gap-1.5 text-[11px]">
            <select onchange="AriaState.dictCatFilter = this.value; AriaApp.render();" class="px-2 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl">
              <option value="all" ${AriaState.dictCatFilter === 'all' ? 'selected' : ''}>${this.t('dict.all_cats')}</option>
              <option value="Природа" ${AriaState.dictCatFilter === 'Природа' ? 'selected' : ''}>Природа</option>
              <option value="Семья" ${AriaState.dictCatFilter === 'Семья' ? 'selected' : ''}>Семья</option>
              <option value="Числа" ${AriaState.dictCatFilter === 'Числа' ? 'selected' : ''}>Числа</option>
              <option value="Приветствия" ${AriaState.dictCatFilter === 'Приветствия' ? 'selected' : ''}>Приветствия</option>
            </select>

            <button
              type="button"
              onclick="AriaState.dictTargetMenuOpen = !AriaState.dictTargetMenuOpen; AriaApp.render();"
              class="px-2 py-2 rounded-xl border font-bold inline-flex items-center justify-between gap-1 transition ${
                AriaState.dictTargetMenuOpen
                  ? 'bg-cobaltBrand text-white border-cobaltBrand'
                  : 'bg-paperSubtle dark:bg-slateSubtle text-inkPrimary dark:text-white border-paperBorder dark:border-slateBorder'
              }"
            >
              <span class="truncate">Перевод (${AriaState.dictTargetLangs.length})</span>
              <svg class="w-3 h-3 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          ${AriaState.dictTargetMenuOpen ? `
            <div class="pt-1 border-t border-paperBorder dark:border-slateBorder space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-[10.5px] font-bold text-cobaltBrand dark:text-indigo-300">
                  Показывать перевод в карточках на:
                </span>
                <button type="button" onclick="AriaState.dictTargetMenuOpen = false; AriaApp.render();" class="text-xs font-bold text-inkMuted px-1">✕</button>
              </div>
              <div class="grid grid-cols-2 gap-1.5 max-h-40 overflow-y-auto">
                ${comparisonLangs.map(l => {
                  const checked = AriaState.dictTargetLangs.includes(l.iso);
                  return `
                    <label
                      onclick="event.preventDefault(); AriaApp.toggleTargetLang('${l.iso}');"
                      class="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs cursor-pointer transition select-none ${
                        checked
                          ? 'bg-cobaltBrand/10 border-cobaltBrand text-inkPrimary dark:text-white font-bold'
                          : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder text-inkMuted'
                      }"
                    >
                      <input type="checkbox" ${checked ? 'checked' : ''} class="rounded text-cobaltBrand pointer-events-none" />
                      <span class="truncate">${this.esc(l.name[ui])} (${l.iso})</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>

      <!-- Instant List of All Available Words with Live Parallel Translations & Inline Community Verification -->
      <div id="dict-word-list" class="space-y-3">
        ${filtered.length ? filtered.map(w => {
          const lang = this.getLangObj(w.lang);
          const concept = this.getConceptObj(w.conceptId);
          const isRTL = w.script === 'arabic';
          const isUnverified = Boolean(w.unverified);

          const selectedTranslations = AriaState.dictTargetLangs.map(targetIso => {
            const targetLang = this.getLangObj(targetIso);
            const source = targetIso === AriaState.activeCourseIso ? AriaState.words : AriaState.comparisonWords;
            const matches = source.filter(item => item.conceptId === w.conceptId && item.lang === targetIso);
            return { targetLang, matches };
          });

          return `
            <article
              onclick="AriaState.selectedConceptId = '${w.conceptId}'; AriaApp.openSubScreen('cognate_detail');"
              class="bg-paperCard dark:bg-slateCard border ${isUnverified ? 'border-amberBrand/50' : 'border-paperBorder dark:border-slateBorder'} rounded-2xl p-4 space-y-2.5 shadow-2xs cursor-pointer hover:border-cobaltBrand/50 transition"
            >
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="px-2 py-0.5 rounded-md bg-paperSubtle dark:bg-slateSubtle text-[11px] font-bold">
                    ${this.esc(lang.name[ui])} (${lang.iso})
                  </span>
                  <span class="text-[11px] text-inkMuted">· ${this.esc(w.dialect)}</span>
                  ${w.isNew ? `<span class="px-2 py-0.5 rounded-full bg-magentaBrand/15 text-magentaBrand text-[10px] font-bold">${this.t('common.new')}</span>` : ''}
                  ${isUnverified ? `<span class="px-2 py-0.5 rounded-full bg-amberBrand/15 text-amberBrand text-[10px] font-bold">⚠ ${this.t('dict.unverified_badge')}</span>` : ''}
                </div>
                <span class="text-[11px] font-bold text-cobaltBrand dark:text-indigo-300">
                  ${this.esc(concept.labels[ui])} ›
                </span>
              </div>

              ${isUnverified ? `
                <div class="px-2.5 py-1.5 rounded-xl bg-amberBrand/10 border border-amberBrand/30 text-[11px] text-amber-800 dark:text-amber-300 font-medium">
                  ⚠ ${this.t('dict.unverified_note')}
                </div>
              ` : ''}

              <div class="flex items-center justify-between">
                <div class="flex items-baseline gap-2.5">
                  <span dir="${isRTL ? 'rtl' : 'ltr'}" class="text-2xl font-bold text-inkPrimary dark:text-white ${isRTL ? 'font-arabic text-3xl' : ''}">
                    ${this.esc(w.word)}
                  </span>
                  <span class="text-xs font-mono text-inkMuted dark:text-slate-400">${this.esc(w.ipa)}</span>
                </div>
                <button
                  type="button"
                  onclick="event.stopPropagation(); AriaApp.playAudio('${this.esc(w.word)}')"
                  class="w-8 h-8 rounded-full bg-paperSubtle dark:bg-slateSubtle text-cobaltBrand dark:text-indigo-300 flex items-center justify-center text-xs"
                >
                  🔊
                </button>
              </div>

              <p class="text-xs text-inkMuted dark:text-slate-400">
                <span dir="${isRTL ? 'rtl' : 'ltr'}" class="font-medium text-inkPrimary dark:text-slate-200 ${isRTL ? 'font-arabic text-sm' : ''}">«${this.esc(w.example)}»</span> — ${this.esc(w.exampleTr)}
              </p>

              <!-- Checked Target Languages Parallel Translation Block -->
              <div class="pt-2.5 border-t border-paperBorder dark:border-slateBorder space-y-1.5">
                ${selectedTranslations.map(({ targetLang, matches }) => {
                  const translationText = matches.length
                    ? matches.map(m => m.word).join(' / ')
                    : (targetLang.iso === 'tgk' ? concept.labels.tgk : '—');
                  const hasArabicMatch = matches.some(m => m.script === 'arabic');

                  return `
                    <div class="flex items-center justify-between text-xs bg-paperSubtle/80 dark:bg-slateSubtle/80 px-2.5 py-1.5 rounded-lg">
                      <span class="text-[11px] font-semibold text-inkMuted dark:text-slate-400">
                        ${this.esc(targetLang.name[ui])} (${targetLang.iso})
                      </span>
                      <span dir="${hasArabicMatch ? 'rtl' : 'ltr'}" class="font-bold text-inkPrimary dark:text-white ${hasArabicMatch ? 'font-arabic text-sm' : ''}">
                        ${this.esc(translationText)}
                      </span>
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- Inline Community Validation Bar (Shown for newly added unverified words until 3 votes) -->
              ${isUnverified ? `
                <div onclick="event.stopPropagation()" class="pt-2.5 border-t border-paperBorder dark:border-slateBorder grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onclick="AriaApp.voteWordEntry('${w.id}', 'yes')"
                    class="py-1.5 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                      w.userVote === 'yes'
                        ? 'bg-cobaltBrand text-white border-cobaltBrand'
                        : 'bg-cobaltBrand/8 text-cobaltBrand dark:text-indigo-300 border-cobaltBrand/25 hover:bg-cobaltBrand/15'
                    }"
                  >
                    <span>✓</span>
                    <span>${this.t('dict.vote_yes')}</span>
                    <span class="opacity-80">(${w.votes.yes})</span>
                  </button>

                  <button
                    type="button"
                    onclick="AriaApp.voteWordEntry('${w.id}', 'no')"
                    class="py-1.5 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                      w.userVote === 'no'
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-red-500/8 text-red-600 dark:text-red-400 border-red-500/25 hover:bg-red-500/15'
                    }"
                  >
                    <span>✕</span>
                    <span>${this.t('dict.vote_no')}</span>
                    <span class="opacity-80">(${w.votes.no})</span>
                  </button>

                  <button
                    type="button"
                    onclick="AriaApp.voteWordEntry('${w.id}', 'unsure')"
                    class="py-1.5 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                      w.userVote === 'unsure'
                        ? 'bg-slate-600 text-white border-slate-600'
                        : 'bg-paperSubtle dark:bg-slateSubtle text-inkMuted dark:text-slate-300 border-paperBorder dark:border-slateBorder'
                    }"
                  >
                    <span>?</span>
                    <span>${this.t('dict.vote_unsure')}</span>
                    <span class="opacity-80">(${w.votes.unsure})</span>
                  </button>
                </div>
              ` : ''}
            </article>
          `;
        }).join('') : `
          <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-5 text-center text-xs text-inkMuted dark:text-slate-400">
            ${this.t(courseWords.length ? 'dict.no_matches' : 'dict.no_words')}
          </div>
        `}
      </div>
    `;
  },

  renderCognateDetail(container) {
    const ui = AriaState.uiLang;
    const concept = this.getConceptObj(AriaState.selectedConceptId);
    const selectedLanguages = new Set(AriaState.dictTargetLangs);
    const cognates = [...AriaState.words, ...AriaState.comparisonWords]
      .filter(w => w.conceptId === concept.id &&
        (w.lang === AriaState.activeCourseIso || selectedLanguages.has(w.lang)));

    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <div class="border-b border-paperBorder dark:border-slateBorder pb-3">
          <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">
            ${this.t('dict.cognates_title')} · ${this.esc(concept.category)}
          </div>
          <h2 class="text-xl font-bold text-inkPrimary dark:text-white mt-0.5">
            ${this.esc(concept.labels.ru)} · ${this.esc(concept.labels.tgk)} · ${this.esc(concept.labels.en)}
          </h2>
        </div>

        <div class="space-y-2.5">
          ${cognates.map(cog => {
            const lang = this.getLangObj(cog.lang);
            const isRTL = cog.script === 'arabic';

            return `
              <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl p-3.5 space-y-2">
                <div class="flex items-center justify-between">
                  <div>
                    <span class="text-xs font-bold text-inkPrimary dark:text-white">${this.esc(lang.name[ui])} (${lang.iso})</span>
                    <span class="text-[11px] text-inkMuted ml-1.5">[${this.esc(cog.dialect)}]</span>
                  </div>
                  ${cog.unverified ? `<span class="px-2 py-0.5 rounded-full bg-amberBrand/15 text-amberBrand text-[10px] font-bold">⚠ ${this.t('dict.unverified_badge')}</span>` : ''}
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-baseline gap-2">
                    <span dir="${isRTL ? 'rtl' : 'ltr'}" class="text-2xl font-bold text-inkPrimary dark:text-white ${isRTL ? 'font-arabic text-3xl' : ''}">${this.esc(cog.word)}</span>
                    <span class="text-xs font-mono text-inkMuted">${this.esc(cog.ipa)}</span>
                  </div>
                  <button type="button" onclick="AriaApp.playAudio('${this.esc(cog.word)}')" class="px-2.5 py-1 rounded-lg bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-xs font-semibold text-cobaltBrand dark:text-indigo-300">
                    🔊
                  </button>
                </div>

                <div class="text-xs text-inkMuted dark:text-slate-300">
                  <span dir="${isRTL ? 'rtl' : 'ltr'}" class="${isRTL ? 'font-arabic text-sm' : ''}">${this.esc(cog.example)}</span> — ${this.esc(cog.exampleTr)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </article>
    `;
  },
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
