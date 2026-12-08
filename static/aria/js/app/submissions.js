(function (AriaApp, AriaState, I18N) {
  'use strict';

  Object.assign(AriaApp, {
  renderWordSubmit(container) {
    const ui = AriaState.uiLang;
    const isRTL = AriaState.subScript === 'arabic';
    const diacritics = ['ғ', 'ӣ', 'қ', 'ӯ', 'ҳ', 'ҷ', 'х̌', 'č', 'ɣ', 'θ', 'ā', 'ū'];

    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <form onsubmit="AriaApp.handleWordSubmit(event)" class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-4 shadow-2xs">
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">${this.t('submit.title')}</h2>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-bold mb-1">${this.t('submit.lang')}</label>
            <select id="f-sub-lang" onchange="AriaApp.checkDupInline()" class="w-full px-3 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
              ${AriaState.languages.map(l => `<option value="${l.iso}" ${l.iso === AriaState.activeCourseIso ? 'selected' : ''}>${l.name[ui]} (${l.iso})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold mb-1">${this.t('submit.dialect')}</label>
            <input id="f-sub-dialect" type="text" placeholder="хорогский, бартангский..." class="w-full px-3 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
          </div>
        </div>

        <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl p-3 space-y-2.5">
          <div class="flex items-center justify-between">
            <label class="text-[11px] font-bold">${this.t('submit.concept')}</label>
            <label class="inline-flex items-center gap-1.5 text-[11px] font-bold text-cobaltBrand dark:text-indigo-300 cursor-pointer">
              <input type="checkbox" ${AriaState.subNewConcept ? 'checked' : ''} onchange="AriaState.subNewConcept = this.checked; AriaApp.render();" class="rounded text-cobaltBrand" />
              <span>${this.t('submit.new_concept_toggle')}</span>
            </label>
          </div>

          ${!AriaState.subNewConcept ? `
            <select id="f-sub-concept" class="w-full px-3 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
              ${AriaState.concepts.map(c => `<option value="${c.id}">${c.labels[ui]} (${c.labels.ru} / ${c.labels.en})</option>`).join('')}
            </select>
          ` : `
            <div class="grid grid-cols-3 gap-1.5">
              <input id="f-new-ru" type="text" required placeholder="RU (Гора)" class="px-2.5 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-lg text-xs" />
              <input id="f-new-tgk" type="text" required placeholder="TGK (Кӯҳ)" class="px-2.5 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-lg text-xs" />
              <input id="f-new-en" type="text" required placeholder="EN (Mountain)" class="px-2.5 py-2 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-lg text-xs" />
            </div>
          `}
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <label class="text-[11px] font-bold">${this.t('submit.word')}</label>
            <div class="inline-flex bg-paperSubtle dark:bg-slateSubtle p-0.5 rounded-lg text-[10.5px] font-bold">
              ${['cyrillic', 'latin', 'arabic'].map(sc => `
                <button
                  type="button"
                  onclick="AriaState.subScript = '${sc}'; AriaApp.render();"
                  class="px-2 py-1 rounded-md transition ${AriaState.subScript === sc ? 'bg-paperCard dark:bg-slateCard text-cobaltBrand dark:text-indigo-300 shadow-2xs' : 'text-inkMuted'}"
                >
                  ${sc === 'cyrillic' ? 'Кириллица' : (sc === 'latin' ? 'Латиница' : 'Арабица (RTL)')}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="flex flex-wrap gap-1">
            ${diacritics.map(ch => `
              <button type="button" onclick="AriaApp.insertDiacritic('${ch}')" class="px-2 py-0.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded text-xs font-semibold hover:border-cobaltBrand">
                ${ch}
              </button>
            `).join('')}
          </div>

          <div class="grid grid-cols-2 gap-2">
            <input
              id="f-sub-word"
              type="text"
              required
              dir="${isRTL ? 'rtl' : 'ltr'}"
              oninput="AriaApp.checkDupInline()"
              placeholder="${isRTL ? 'کلمه را بنویسید...' : 'Слово (напр.: хиц)...'}"
              class="px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-sm font-bold ${isRTL ? 'font-arabic text-base' : ''}"
            />
            <input
              id="f-sub-ipa"
              type="text"
              placeholder="${this.t('submit.ipa')} (/xits/)"
              class="px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs font-mono"
            />
          </div>

          <div id="dup-warn-box" class="hidden bg-amberBrand/12 border border-amberBrand/40 rounded-xl p-2.5 text-xs text-amber-900 dark:text-amber-300 space-y-1">
            <div class="font-bold">⚠ ${this.t('submit.dup_warn')}</div>
            <div id="dup-warn-list" class="text-[11px]"></div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <input id="f-sub-ex" type="text" dir="${isRTL ? 'rtl' : 'ltr'}" placeholder="${this.t('submit.example')}" class="px-3 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs ${isRTL ? 'font-arabic' : ''}" />
          <input id="f-sub-extr" type="text" placeholder="${this.t('submit.example_tr')}" class="px-3 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs" />
        </div>

        <label class="flex items-start gap-2 text-[11.5px] text-inkMuted dark:text-slate-300 cursor-pointer">
          <input type="checkbox" required class="mt-0.5 rounded text-cobaltBrand" />
          <span>${this.t('submit.license')}</span>
        </label>

        <button type="submit" class="w-full py-3 rounded-xl bg-cobaltBrand hover:bg-cobaltHover text-white text-xs font-bold transition">
          ${this.t('submit.send_btn')}
        </button>
      </form>
    `;
  },

  insertDiacritic(ch) {
    const inp = document.getElementById('f-sub-word');
    if (!inp) return;
    inp.value += ch;
    inp.focus();
    this.checkDupInline();
  },

  checkDupInline() {
    const lang = document.getElementById('f-sub-lang')?.value;
    const val = document.getElementById('f-sub-word')?.value.trim().toLowerCase();
    const box = document.getElementById('dup-warn-box');
    const list = document.getElementById('dup-warn-list');
    if (!box || !list || !val) {
      if (box) box.classList.add('hidden');
      return;
    }
    const matches = AriaState.words.filter(w => w.lang === lang && (w.word.toLowerCase().includes(val) || val.includes(w.word.toLowerCase())));
    if (!matches.length) {
      box.classList.add('hidden');
      return;
    }
    list.innerHTML = matches.map(m => `• <strong>${this.esc(m.word)}</strong> ${this.esc(m.ipa)} [${this.esc(m.dialect)}]`).join('<br/>');
    box.classList.remove('hidden');
  },

  handleWordSubmit(event) {
    event.preventDefault();
    const lang = document.getElementById('f-sub-lang').value;
    const dialect = document.getElementById('f-sub-dialect').value.trim() || 'стандартный';
    const word = document.getElementById('f-sub-word').value.trim();
    const ipa = document.getElementById('f-sub-ipa').value.trim() || '/—/';
    const example = document.getElementById('f-sub-ex').value.trim() || word;
    const exampleTr = document.getElementById('f-sub-extr').value.trim() || 'Пользовательский пример';

    let conceptId = document.getElementById('f-sub-concept')?.value || 'c_water';
    if (AriaState.subNewConcept) {
      conceptId = 'c_' + Date.now();
      AriaState.concepts.push({
        id: conceptId,
        category: 'Природа',
        labels: {
          ru: document.getElementById('f-new-ru').value.trim(),
          tgk: document.getElementById('f-new-tgk').value.trim(),
          en: document.getElementById('f-new-en').value.trim()
        }
      });
    }

    AriaState.words.unshift({
      id: 'w_' + Date.now(),
      conceptId,
      lang,
      word,
      script: AriaState.subScript,
      ipa,
      dialect,
      isNew: true,
      unverified: true,
      votes: { yes: 0, no: 0, unsure: 0 },
      userVote: null,
      example,
      exampleTr
    });
    AriaState.userXP += 25;
    this.openSubScreen(null);
    this.showStatus(`✓ Слово «${word}» добавлено в словарь (+25 XP)`);
  },
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
