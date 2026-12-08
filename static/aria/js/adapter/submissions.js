(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;

  const origOpen = A.openSubScreen;
  A.openSubScreen = function (name) {
    if (name === 'game_flashcards') M.startFlashcards();
    else if (name === 'game_quiz') M.startBlitz();
    else if (name === 'game_match') M.startMatch();
    else if (name === 'rankings') M.leaderboardKey = null;
    else if (name === 'word_submit') S.subDraft = null;
    else if (name === 'cognate_detail') api('/api/events', { body: { type: 'cognate_compare' } }).catch(() => {});
    return origOpen.call(this, name);
  };

  function draft() {
    if (!S.subDraft) {
      S.subDraft = {
        uiLang: S.uiLang, sourceWord: '', lang: S.activeCourseIso, dialect: '', word: '',
        ipa: '', note: '', example: '', exampleTr: '', license: false,
      };
    }
    return S.subDraft;
  }

  A.subSet = function (key, value) {
    draft()[key] = value;
    if (key === 'word' || key === 'lang') A.checkDupInline();
  };

  A.renderWordSubmit = function (container) {
    const ui = S.uiLang;
    const d = draft();
    const isRTL = S.subScript === 'arabic';
    const diacritics = ['ғ', 'ӣ', 'қ', 'ӯ', 'ҳ', 'ҷ', 'х̌', 'č', 'ɣ', 'θ', 'ā', 'ū'];
    const langOpts = S.languages.map((l) => `<option value="${h(l.iso)}" ${l.iso === d.lang ? 'selected' : ''}>${h(l.name[ui] || l.name.en)} (${h(l.iso)})</option>`).join('');
    const uiOpts = [['ru', 'Русский'], ['tgk', 'Тоҷикӣ'], ['en', 'English'], ['fa', 'فارسی']]
      .map(([c, n]) => `<option value="${c}" ${c === d.uiLang ? 'selected' : ''}>${n}</option>`).join('');
    const scriptName = { cyrillic: 'Кириллица', latin: 'Latin', arabic: 'العربية (RTL)' };

    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span><span>${h(A.t('common.back'))}</span>
      </button>

      <form onsubmit="AriaApp.handleWordSubmit(event)" class="${CARD_CLS} p-4 space-y-4 shadow-2xs">
        <div>
          <h2 class="text-base font-bold text-inkPrimary dark:text-white">${h(at('sub.title'))}</h2>
          <p class="text-[11.5px] text-inkMuted dark:text-slate-400 mt-1">${h(at('sub.help'))}</p>
        </div>

        <div class="bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl p-3 space-y-2.5">
          <div class="grid grid-cols-2 gap-2.5">
            <div>
              <label class="block text-[11px] font-bold mb-1">${h(at('sub.ui_lang'))}</label>
              <select onchange="AriaApp.subSet('uiLang', this.value)" class="${INPUT_CLS}">${uiOpts}</select>
            </div>
            <div>
              <label class="block text-[11px] font-bold mb-1">${h(at('sub.source'))}</label>
              <input type="text" required maxlength="200" value="${h(d.sourceWord)}" oninput="AriaApp.subSet('sourceWord', this.value)" placeholder="${h(at('sub.source_ph'))}" class="${INPUT_CLS}" />
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-bold mb-1">${h(at('sub.target_lang'))}</label>
            <select id="f-sub-lang" onchange="AriaApp.subSet('lang', this.value)" class="${INPUT_CLS}">${langOpts}</select>
          </div>
          <div>
            <label class="block text-[11px] font-bold mb-1">${h(at('sub.dialect'))}</label>
            <input type="text" maxlength="80" value="${h(d.dialect)}" oninput="AriaApp.subSet('dialect', this.value)" class="${INPUT_CLS}" />
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <label class="text-[11px] font-bold">${h(at('sub.word'))}</label>
            <div class="inline-flex bg-paperSubtle dark:bg-slateSubtle p-0.5 rounded-lg text-[10.5px] font-bold">
              ${['cyrillic', 'latin', 'arabic'].map((sc) => `
                <button type="button" onclick="AriaState.subScript = '${sc}'; AriaApp.render();" class="px-2 py-1 rounded-md transition ${
                  S.subScript === sc ? 'bg-paperCard dark:bg-slateCard text-cobaltBrand dark:text-indigo-300 shadow-2xs' : 'text-inkMuted'
                }">${scriptName[sc]}</button>`).join('')}
            </div>
          </div>

          <div class="flex flex-wrap gap-1">
            ${diacritics.map((ch) => `
              <button type="button" onclick="AriaApp.insertDiacritic('${ch}')" class="px-2 py-0.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded text-xs font-semibold hover:border-cobaltBrand">${ch}</button>`).join('')}
          </div>

          <div class="grid grid-cols-2 gap-2">
            <input id="f-sub-word" type="text" required maxlength="200" dir="${isRTL ? 'rtl' : 'ltr'}" value="${h(d.word)}"
              oninput="AriaApp.subSet('word', this.value)"
              class="px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-sm font-bold ${isRTL ? 'font-arabic text-base' : ''}" />
            <input type="text" maxlength="200" value="${h(d.ipa)}" oninput="AriaApp.subSet('ipa', this.value)" placeholder="${h(at('sub.ipa'))} /xits/"
              class="px-3 py-2.5 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs font-mono" />
          </div>

          <div id="dup-warn-box" class="hidden bg-amberBrand/12 border border-amberBrand/40 rounded-xl p-2.5 text-xs text-amber-900 dark:text-amber-300 space-y-1">
            <div class="font-bold">⚠ ${h(at('sub.dup_title'))}</div>
            <div id="dup-warn-list" class="text-[11px]"></div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <input type="text" maxlength="400" dir="${isRTL ? 'rtl' : 'ltr'}" value="${h(d.example)}" oninput="AriaApp.subSet('example', this.value)" placeholder="${h(A.t('submit.example'))}" class="${INPUT_CLS} ${isRTL ? 'font-arabic' : ''}" />
          <input type="text" maxlength="400" value="${h(d.exampleTr)}" oninput="AriaApp.subSet('exampleTr', this.value)" placeholder="${h(A.t('submit.example_tr'))}" class="${INPUT_CLS}" />
        </div>
        <input type="text" maxlength="300" value="${h(d.note)}" oninput="AriaApp.subSet('note', this.value)" placeholder="${h(at('sub.note'))}" class="${INPUT_CLS}" />

        <label class="flex items-start gap-2 text-[11.5px] text-inkMuted dark:text-slate-300 cursor-pointer">
          <input type="checkbox" required ${d.license ? 'checked' : ''} onchange="AriaApp.subSet('license', this.checked)" class="mt-0.5 rounded text-cobaltBrand" />
          <span>${h(A.t('submit.license'))}</span>
        </label>

        <button type="submit" class="${BTN_PRIMARY}">${h(at('sub.send'))}</button>
      </form>`;
  };

  A.insertDiacritic = function (ch) {
    const inp = document.getElementById('f-sub-word');
    if (!inp) return;
    inp.value += ch;
    draft().word = inp.value;
    inp.focus();
    A.checkDupInline();
  };

  let dupTimer = null;
  A.checkDupInline = function () {
    clearTimeout(dupTimer);
    dupTimer = setTimeout(async () => {
      const d = draft();
      const box = document.getElementById('dup-warn-box');
      const list = document.getElementById('dup-warn-list');
      if (!box || !list) return;
      if (!d.word || d.word.trim().length < 2) { box.classList.add('hidden'); return; }
      try {
        const r = await api('/api/submissions/check?lang=' + encodeURIComponent(d.lang) + '&word=' + encodeURIComponent(d.word.trim()));
        if (!r.matches.length) { box.classList.add('hidden'); return; }
        list.innerHTML = r.matches.map((m) =>
          `• <strong>${h(m.word)}</strong> ${m.dialect ? '[' + h(m.dialect) + ']' : ''} ` +
          `${m.exact ? '— ' + h(at('sub.exact')) : ''} ${m.kind === 'submission' ? '(' + h(at('sub.pending_tag')) + ')' : ''}`
        ).join('<br/>');
        box.classList.remove('hidden');
      } catch (e) { box.classList.add('hidden'); }
    }, 350);
  };

  A.handleWordSubmit = async function (event) {
    event.preventDefault();
    const d = draft();
    try {
      const r = await api('/api/submissions', {
        body: {
          uiLang: d.uiLang, sourceWord: d.sourceWord, lang: d.lang, targetWord: d.word,
          transcription: d.ipa, dialect: d.dialect, script: S.subScript, note: d.note,
          example: d.example, exampleTranslation: d.exampleTr, license: !!d.license,
        },
      });
      S.words.unshift(r.word);
      M.addPendingConcept(r.concept);
      S.subDraft = null;
      A.openSubScreen(null);
      say('✓ ' + at('sub.sent', { w: r.word.word }));
    } catch (e) { warn(e); }
  };

  /* ----------------------------------------------------------------------
     Звук
     ---------------------------------------------------------------------- */
})(window.AriaAdapter);
