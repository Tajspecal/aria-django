(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  const applyMe = M.applyMe;
  const newRun = M.newRun;
  const initExercise = M.initExercise;
  const rtlAttrs = M.rtlAttrs;
  const pairsHtml = M.pairsHtml;
  const backBtn = M.backBtn;
  const messageCard = M.messageCard;

  async function startBlitz() {
    const iso = S.activeCourseIso;
    const run = newRun('blitz', { loading: true, iso });
    try {
      const d = await api(`/api/games/blitz?lang=${encodeURIComponent(iso)}&ui=${encodeURIComponent(S.uiLang)}`);
      run.exercises = d.exercises;
      if (!d.exercises.length) run.error = at('game.no_words'); else initExercise(run);
    } catch (e) { run.error = e.message; }
    run.loading = false;
    if (S.run === run) A.render();
  }

  // --- карточки ---
  async function startFlashcards() {
    const iso = S.activeCourseIso;
    const fc = S.fc = { loading: true, cards: [], i: 0, flipped: false, known: 0, summary: null, error: '', iso };
    try {
      const d = await api(`/api/games/flashcards?lang=${encodeURIComponent(iso)}&ui=${encodeURIComponent(S.uiLang)}&n=15`);
      fc.cards = d.cards;
      if (!d.cards.length) fc.error = at('game.no_words');
    } catch (e) { fc.error = e.message; }
    fc.loading = false;
    if (S.fc === fc) A.render();
  }

  A.renderGameFlashcards = function (container) {
    const fc = S.fc;
    const back = 'AriaApp.openSubScreen(null)';
    if (!fc || fc.loading) { container.innerHTML = `${backBtn(back)}<div class="text-center text-xs text-inkMuted py-10">${h(at('ui.loading'))}</div>`; return; }
    if (fc.error) { container.innerHTML = messageCard(fc.error, at('game.no_words_hint'), back); return; }
    if (fc.summary) {
      container.innerHTML = `
        <div class="${CARD_CLS} p-6 text-center space-y-4 shadow-2xs">
          <div class="text-4xl">🎉</div>
          <h2 class="text-lg font-extrabold text-inkPrimary dark:text-white">${h(at('game.done'))}</h2>
          <div class="grid grid-cols-2 gap-2">
            <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl py-3"><div class="text-lg font-extrabold text-cobaltBrand dark:text-indigo-300">+${fc.summary.xp}</div><div class="text-[10.5px] text-inkMuted font-semibold">XP</div></div>
            <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl py-3"><div class="text-lg font-extrabold text-inkPrimary dark:text-white">${fc.known}/${fc.cards.length}</div><div class="text-[10.5px] text-inkMuted font-semibold">${h(A.t('games.know'))}</div></div>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="AriaApp.openSubScreen('game_flashcards')" class="py-3 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold">${h(at('les.again'))}</button>
            <button type="button" onclick="AriaApp.openSubScreen(null)" class="${BTN_PRIMARY}">${h(at('les.finish'))}</button>
          </div>
        </div>`;
      return;
    }
    const ui = S.uiLang;
    const card = fc.cards[fc.i];
    const lang = A.getLangObj(fc.iso);
    const r = rtlAttrs(card.script, 'text-5xl');
    container.innerHTML = `
      <div class="flex items-center justify-between">
        ${backBtn(back)}
        <span class="text-xs font-mono text-inkMuted">${fc.i + 1} / ${fc.cards.length}</span>
      </div>
      <div class="perspective-1000 h-64 cursor-pointer" onclick="AriaApp.fcFlip()">
        <div class="flashcard-inner ${fc.flipped ? 'is-flipped' : ''}">
          <div class="flashcard-face bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-6 flex flex-col justify-between shadow-sm">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-full bg-cobaltBrand/12 text-cobaltBrand dark:text-indigo-300 text-xs font-bold">${h(lang.name[ui])} (${h(lang.iso)})</span>
              <span class="text-[11px] text-inkMuted">${h(card.dialect)}</span>
            </div>
            <div class="text-center space-y-1.5">
              <div dir="${r.dir}" class="text-4xl font-bold text-inkPrimary dark:text-white ${r.cls}">${h(card.word)}</div>
              <div class="text-sm font-mono text-inkMuted dark:text-slate-400">${h(card.ipa)}</div>
            </div>
            <div class="text-center text-[11px] text-inkMuted">${h(A.t('games.flip_hint'))}</div>
          </div>
          <div class="flashcard-face flashcard-back aria-gradient rounded-2xl p-6 flex flex-col justify-center text-white shadow-sm">
            <div class="text-center space-y-2">
              <div class="text-2xl font-extrabold">${h(card.meaning)}</div>
              ${card.example ? `<p dir="${r.dir}" class="text-sm opacity-95 ${r.cls}">«${h(card.example)}»</p>` : ''}
              ${card.exampleTr ? `<p class="text-xs opacity-85">${h(card.exampleTr)}</p>` : ''}
            </div>
          </div>
        </div>
      </div>
      <button type="button" onclick="AriaApp.playUrl(${JSON.stringify(card.audioUrl || '').replace(/"/g, '&quot;')}, ${JSON.stringify(card.word).replace(/"/g, '&quot;')})" class="w-full py-2.5 rounded-xl bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-xs font-bold text-cobaltBrand dark:text-indigo-300">🔊 ${h(A.t('common.listen'))}</button>
      <div class="grid grid-cols-2 gap-3">
        <button type="button" onclick="AriaApp.fcAnswer(false)" class="py-3 rounded-xl bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder text-xs font-bold">↻ ${h(A.t('games.repeat'))}</button>
        <button type="button" onclick="AriaApp.fcAnswer(true)" class="py-3 rounded-xl bg-cobaltBrand text-white text-xs font-bold">✓ ${h(A.t('games.know'))}</button>
      </div>`;
  };

  A.fcFlip = function () { if (S.fc) { S.fc.flipped = !S.fc.flipped; A.render(); } };

  A.fcAnswer = async function (known) {
    const fc = S.fc;
    if (!fc || fc.summary) return;
    const card = fc.cards[fc.i];
    api('/api/games/flashcards/result', { body: { entryId: card.entryId, known } }).catch(() => {});
    if (known) fc.known += 1;
    fc.i += 1;
    fc.flipped = false;
    if (fc.i < fc.cards.length) { A.render(); return; }
    try {
      const r = await api('/api/games/complete', { body: { game: 'flashcards', correct: fc.known, lang: fc.iso } });
      applyMe(r.me);
      if (r.achievements) S.achievements = r.achievements;
      fc.summary = { xp: r.xpGained };
    } catch (e) { fc.summary = { xp: 0 }; }
    if (S.fc === fc) A.render();
  };

  // --- когнаты / слово ↔ значение ---
  async function startMatch(withIso) {
    const iso = S.activeCourseIso;
    const prev = S.gm;
    if (withIso === undefined) {
      const known = S.knownLanguages.find((k) => k.iso !== iso);
      withIso = prev && prev.iso === iso ? prev.withIso : (known ? known.iso : '');
    }
    const gm = S.gm = { loading: true, iso, withIso, ex: null, pm: { left: null, solved: [], mistakes: 0 }, done: null, error: '' };
    try {
      const url = `/api/games/match?lang=${encodeURIComponent(iso)}&ui=${encodeURIComponent(S.uiLang)}` + (withIso ? `&with=${encodeURIComponent(withIso)}` : '');
      const d = await api(url);
      gm.ex = d.exercise;
    } catch (e) { gm.error = e.message; }
    gm.loading = false;
    if (S.gm === gm) A.render();
  }

  A.gmSetWith = function (iso) { startMatch(iso); A.render(); };

  A.renderGameMatch = function (container) {
    const gm = S.gm;
    const back = 'AriaApp.openSubScreen(null)';
    if (!gm) { container.innerHTML = ''; return; }
    const ui = S.uiLang;
    const selectHtml = `
      <div class="flex items-center gap-2">
        <span class="text-[11px] font-bold text-inkMuted shrink-0">${h(at('game.match_with'))}</span>
        <select onchange="AriaApp.gmSetWith(this.value)" class="flex-1 min-w-0 px-2.5 py-2 bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder rounded-xl text-xs">
          <option value="" ${gm.withIso === '' ? 'selected' : ''}>${h(at('game.match_values'))}</option>
          ${S.languages.filter((l) => l.iso !== gm.iso).map((l) => `<option value="${h(l.iso)}" ${gm.withIso === l.iso ? 'selected' : ''}>${h(l.name[ui] || l.name.en)} (${h(l.iso)})</option>`).join('')}
        </select>
      </div>`;

    let inner;
    if (gm.loading) {
      inner = `<div class="text-center text-xs text-inkMuted py-8">${h(at('ui.loading'))}</div>`;
    } else if (gm.error) {
      inner = `<div class="text-center text-xs text-red-600 py-6">${h(gm.error)}</div>`;
    } else if (!gm.ex) {
      inner = `<div class="text-center space-y-1 py-6"><div class="text-2xl">🌱</div><div class="text-xs font-bold text-inkPrimary dark:text-white">${h(gm.withIso ? at('game.match_few') : at('game.no_words'))}</div></div>`;
    } else if (gm.done) {
      inner = `
        <div class="text-center space-y-3 py-3">
          <div class="text-3xl">🎉</div>
          <div class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('game.done'))} +${gm.done.xp} XP</div>
          <button type="button" onclick="AriaApp.gmSetWith('${h(gm.withIso)}')" class="${BTN_PRIMARY}">${h(at('les.again'))}</button>
        </div>`;
    } else {
      inner = pairsHtml(gm.ex, gm.pm, 'AriaApp.gmLeft', 'AriaApp.gmRight');
    }

    container.innerHTML = `
      <div class="flex items-center justify-between">
        ${backBtn(back)}
        <span class="text-xs font-bold text-cobaltBrand dark:text-indigo-300">${gm.ex ? gm.pm.solved.length + ' / ' + gm.ex.pairs.length : ''}</span>
      </div>
      <div class="${CARD_CLS} p-4 space-y-3">
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(A.t('games.match_title'))}</h2>
        ${selectHtml}
        ${inner}
      </div>`;
  };

  A.gmLeft = function (k) {
    const gm = S.gm;
    if (!gm || !gm.ex || gm.done) return;
    gm.pm.left = k;
    A.render();
  };

  A.gmRight = async function (k) {
    const gm = S.gm;
    if (!gm || !gm.ex || gm.done || gm.pm.left === null) return;
    if (gm.pm.left !== k) {
      gm.pm.mistakes += 1;
      gm.pm.left = null;
      say('✕ ' + at('les.wrong'));
      A.render();
      return;
    }
    gm.pm.solved.push(k);
    gm.pm.left = null;
    if (gm.pm.solved.length < gm.ex.pairs.length) { A.render(); return; }
    gm.done = { xp: 0 };
    A.render();
    try {
      const correct = Math.max(gm.ex.pairs.length - gm.pm.mistakes, 0);
      const r = await api('/api/games/complete', { body: { game: 'match', correct, lang: gm.iso } });
      applyMe(r.me);
      if (r.achievements) S.achievements = r.achievements;
      gm.done = { xp: r.xpGained };
    } catch (e) { /* без начисления */ }
    if (S.gm === gm) A.render();
  };

  M.startBlitz = startBlitz;
  M.startFlashcards = startFlashcards;
  M.startMatch = startMatch;

  /* ----------------------------------------------------------------------
     Чаты
     ---------------------------------------------------------------------- */
})(window.AriaAdapter);
