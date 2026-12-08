(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  const applyMe = M.applyMe;
  const fillTitle = M.fillTitle;
  const loadCourse = M.loadCourse;

  function newRun(kind, extra) {
    S.run = Object.assign({
      kind, i: 0, correct: 0, total: 0, picked: null, checked: false, isCorrect: null,
      pm: null, streak: 0, loading: false, error: '', summary: null, exercises: [],
    }, extra);
    return S.run;
  }

  function initExercise(run) {
    run.picked = null;
    run.checked = false;
    run.isCorrect = null;
    const ex = run.exercises[run.i];
    run.pm = ex && (ex.type === 'match_pairs' || ex.type === 'cognate_pairs') ? { left: null, solved: [], mistakes: 0 } : null;
  }

  function rtlAttrs(script, extra) {
    const rtl = script === 'arabic';
    return { dir: rtl ? 'rtl' : 'ltr', cls: rtl ? 'font-arabic ' + (extra || '') : '' };
  }

  function pairsHtml(ex, pm, leftFn, rightFn) {
    const right = ex.rightOrder || ex.pairs.map((_, i) => i);
    const leftCol = ex.pairs.map((p, k) => {
      const solved = pm.solved.includes(k);
      const sel = pm.left === k;
      const r = rtlAttrs(p.script);
      return `<button type="button" ${solved ? 'disabled' : ''} onclick="${leftFn}(${k})" dir="${r.dir}"
        class="w-full py-3 px-3 rounded-xl border text-xs font-bold transition ${r.cls} ${
          solved ? 'opacity-35 bg-paperSubtle dark:bg-slateSubtle' :
          sel ? 'bg-cobaltBrand text-white border-cobaltBrand' : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder'
        }">${h(p.word)}</button>`;
    }).join('');
    const rightCol = right.map((k) => {
      const p = ex.pairs[k];
      const solved = pm.solved.includes(k);
      const r = rtlAttrs(p.rightScript);
      return `<button type="button" ${solved ? 'disabled' : ''} onclick="${rightFn}(${k})" dir="${r.dir}"
        class="w-full py-3 px-3 rounded-xl border text-xs font-bold transition ${r.cls} ${
          solved ? 'opacity-35 bg-paperSubtle dark:bg-slateSubtle' : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder hover:border-cobaltBrand'
        }">${h(p.meaning)}</button>`;
    }).join('');
    return `<div class="grid grid-cols-2 gap-2.5"><div class="space-y-2">${leftCol}</div><div class="space-y-2">${rightCol}</div></div>`;
  }

  function backBtn(action) {
    return `<button type="button" onclick="${action}" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300"><span>←</span><span>${h(A.t('common.back'))}</span></button>`;
  }

  function messageCard(title, text, backAction) {
    return `${backBtn(backAction)}
      <div class="${CARD_CLS} p-6 text-center space-y-2">
        <div class="text-2xl">🌱</div>
        <div class="text-sm font-bold text-inkPrimary dark:text-white">${h(title)}</div>
        ${text ? `<p class="text-xs text-inkMuted">${h(text)}</p>` : ''}
      </div>`;
  }

  function renderRunner(container, backAction) {
    const run = S.run;
    if (!run) { container.innerHTML = ''; return; }
    if (run.loading) {
      container.innerHTML = `${backBtn(backAction)}<div class="text-center text-xs text-inkMuted py-10">${h(run.kind === 'lesson' ? at('les.loading') : at('ui.loading'))}</div>`;
      return;
    }
    if (run.error) {
      container.innerHTML = messageCard(run.error, run.kind === 'blitz' ? at('game.no_words_hint') : '', backAction);
      return;
    }
    if (run.summary) {
      const s = run.summary;
      const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
      container.innerHTML = `
        <div class="${CARD_CLS} p-6 text-center space-y-4 shadow-2xs">
          <div class="text-4xl">${pct >= 80 ? '🎉' : '👏'}</div>
          <h2 class="text-lg font-extrabold text-inkPrimary dark:text-white">${h(run.kind === 'lesson' ? at('les.done_title') : at('game.done'))}</h2>
          <div class="grid grid-cols-2 gap-2">
            <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl py-3"><div class="text-lg font-extrabold text-cobaltBrand dark:text-indigo-300">+${s.xp}</div><div class="text-[10.5px] text-inkMuted font-semibold">${h(at('les.xp_gained'))}</div></div>
            <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl py-3"><div class="text-lg font-extrabold text-inkPrimary dark:text-white">${pct}%</div><div class="text-[10.5px] text-inkMuted font-semibold">${h(at('les.accuracy'))} · ${s.correct}/${s.total}</div></div>
          </div>
          <div class="grid ${run.kind === 'blitz' ? 'grid-cols-2' : 'grid-cols-1'} gap-2">
            ${run.kind === 'blitz' ? `<button type="button" onclick="AriaApp.openSubScreen('game_quiz')" class="py-3 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold">${h(at('les.again'))}</button>` : ''}
            <button type="button" onclick="AriaApp.openSubScreen(null)" class="${BTN_PRIMARY}">${h(at('les.finish'))}</button>
          </div>
        </div>`;
      return;
    }

    const ex = run.exercises[run.i];
    const pct = Math.round((run.i / run.exercises.length) * 100);
    const title = run.kind === 'lesson' ? (run.title[S.uiLang] || '') : A.t('games.quiz_title');
    const head = `
      <div class="flex items-center gap-3">
        ${backBtn(backAction)}
        <div class="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden"><div class="h-full aria-gradient rounded-full transition-all" style="width:${pct}%"></div></div>
        <span class="text-xs font-bold ${run.kind === 'blitz' ? 'text-amberBrand' : 'text-cobaltBrand dark:text-indigo-300'}">${
          run.kind === 'blitz' ? `${h(at('game.streak'))} ×${run.streak}` : `+${run.xp} XP`}</span>
      </div>`;

    let body;
    if (ex.type === 'match_pairs' || ex.type === 'cognate_pairs') {
      body = `
        <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">${h(title)}</div>
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">${h(at(ex.type === 'cognate_pairs' ? 'les.q_cognates' : 'les.q_match'))}</h2>
        ${pairsHtml(ex, run.pm, 'AriaApp.runMatchLeft', 'AriaApp.runMatchRight')}`;
    } else {
      const asksMeaning = ex.type === 'choose_translation' || ex.type === 'listen_choose';
      let prompt;
      if (asksMeaning) {
        const r = rtlAttrs(ex.prompt.script, 'text-4xl');
        prompt = `
          <div class="bg-paperSubtle dark:bg-slateSubtle rounded-2xl p-4 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <div dir="${r.dir}" class="text-3xl font-extrabold text-inkPrimary dark:text-white ${r.cls}">${h(ex.prompt.text)}</div>
              ${ex.prompt.ipa ? `<div class="text-sm font-mono text-inkMuted mt-1">${h(ex.prompt.ipa)}</div>` : ''}
            </div>
            <button type="button" onclick="AriaApp.runPlay()" class="shrink-0 px-3.5 py-2 rounded-xl bg-cobaltBrand text-white text-xs font-bold flex items-center gap-1.5"><span>🔊</span><span>${h(A.t('common.listen'))}</span></button>
          </div>`;
      } else {
        prompt = `<div class="bg-paperSubtle dark:bg-slateSubtle rounded-2xl p-4 text-2xl font-extrabold text-center text-inkPrimary dark:text-white">${h(ex.prompt.text)}</div>`;
      }
      const options = ex.options.map((o, idx) => {
        const r = rtlAttrs(o.script);
        let cls = 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder text-inkPrimary dark:text-white';
        if (run.checked) {
          if (idx === ex.correct) cls = 'bg-cobaltBrand text-white border-cobaltBrand';
          else if (idx === run.picked) cls = 'bg-red-600 text-white border-red-600';
        } else if (idx === run.picked) {
          cls = 'border-cobaltBrand bg-cobaltBrand/10 text-cobaltBrand dark:text-indigo-300';
        }
        return `<button type="button" onclick="AriaApp.runPick(${idx})" dir="${r.dir}"
          class="w-full ${r.dir === 'rtl' ? 'text-right' : 'text-left'} px-4 py-3 rounded-xl border text-sm font-bold transition ${r.cls} ${cls}">${h(o.text)}</button>`;
      }).join('');
      body = `
        <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">${h(title)}</div>
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">${h(at(asksMeaning ? 'les.q_translate' : 'les.q_word'))}</h2>
        ${prompt}
        <div class="space-y-2.5">${options}</div>`;
    }

    let footer = '';
    const isMatch = !!run.pm;
    if (run.checked) {
      const good = run.isCorrect;
      const answer = !isMatch && !good ? `<div class="text-xs mt-0.5">${h(at('les.right_answer'))} <strong>${h(ex.options[ex.correct].text)}</strong></div>` : '';
      footer = `
        <div class="px-4 py-3 rounded-xl border ${good ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300' : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'}">
          <div class="text-sm font-bold">${good ? '✓ ' + h(at('les.correct')) : '✕ ' + h(at('les.wrong'))}</div>${answer}
        </div>
        <button type="button" onclick="AriaApp.runNext()" class="w-full py-3 rounded-xl aria-gradient text-white text-xs font-bold">${h(at('les.next'))}</button>`;
    } else if (!isMatch && run.kind === 'lesson') {
      footer = `<button type="button" onclick="AriaApp.runCheck()" ${run.picked === null ? 'disabled' : ''} class="${BTN_PRIMARY}">${h(at('les.check'))}</button>`;
    }

    container.innerHTML = `${head}<div class="${CARD_CLS} p-5 space-y-4 shadow-2xs">${body}${footer}</div>`;
  }

  A.renderLessonPlayer = function (container) { renderRunner(container, 'AriaApp.openSubScreen(null)'); };
  A.renderGameQuiz = function (container) { renderRunner(container, 'AriaApp.openSubScreen(null)'); };

  A.runPlay = function () {
    const run = S.run;
    const ex = run && run.exercises[run.i];
    if (ex && ex.prompt) A.playUrl(ex.prompt.audioUrl, ex.prompt.text);
  };

  A.runPick = function (idx) {
    const run = S.run;
    if (!run || run.checked) return;
    run.picked = idx;
    if (run.kind === 'blitz') A.runCheck(); else A.render();
  };

  A.runCheck = function () {
    const run = S.run;
    const ex = run && run.exercises[run.i];
    if (!ex || run.checked || run.picked === null) return;
    run.checked = true;
    run.isCorrect = run.picked === ex.correct;
    run.total += 1;
    if (run.isCorrect) { run.correct += 1; run.streak += 1; } else { run.streak = 0; }
    A.render();
  };

  A.runMatchLeft = function (k) {
    const run = S.run;
    if (!run || !run.pm || run.checked) return;
    run.pm.left = k;
    A.render();
  };

  A.runMatchRight = function (k) {
    const run = S.run;
    if (!run || !run.pm || run.checked || run.pm.left === null) return;
    if (run.pm.left === k) {
      run.pm.solved.push(k);
      run.pm.left = null;
      const ex = run.exercises[run.i];
      if (run.pm.solved.length === ex.pairs.length) {
        run.checked = true;
        run.isCorrect = run.pm.mistakes === 0;
        run.total += 1;
        if (run.isCorrect) run.correct += 1;
      }
    } else {
      run.pm.mistakes += 1;
      run.pm.left = null;
      say('✕ ' + at('les.wrong'));
    }
    A.render();
  };

  A.runNext = function () {
    const run = S.run;
    if (!run || !run.checked) return;
    run.i += 1;
    if (run.i >= run.exercises.length) { runFinish(run); return; }
    initExercise(run);
    A.render();
    window.scrollTo({ top: 0 });
  };

  async function runFinish(run) {
    run.loading = true;
    A.render();
    try {
      let r;
      if (run.kind === 'lesson') {
        r = await api(`/api/lessons/${run.lessonId}/complete`, { body: { correct: run.correct, total: run.total } });
      } else {
        r = await api('/api/games/complete', { body: { game: 'blitz', correct: run.correct, lang: run.iso } });
      }
      applyMe(r.me);
      if (r.achievements) S.achievements = r.achievements;
      run.summary = { xp: r.xpGained, correct: run.correct, total: run.total };
      if (run.kind === 'lesson') { try { await loadCourse(run.iso); } catch (e) { /* список обновится позже */ } }
    } catch (e) {
      run.error = e.message;
    }
    run.loading = false;
    if (S.run === run) A.render();
  }

  A.startLesson = async function (lessonId) {
    const id = Number(lessonId);
    const iso = S.activeCourseIso;
    const les = (S.courseLessons[iso] || []).find((l) => l.id === id);
    if (les && les.status === 'locked') { say('🔒 ' + at('les.locked')); return; }
    S.activeLessonId = id;
    const run = newRun('lesson', { loading: true, iso, lessonId: id, title: les ? les.title : fillTitle({}), xp: les ? les.xp : 50 });
    A.openSubScreen('lesson_player');
    try {
      const d = await api(`/api/lessons/${id}?ui=${encodeURIComponent(S.uiLang)}`);
      run.exercises = d.exercises;
      if (!d.exercises.length) run.error = at('les.no_exercises'); else initExercise(run);
    } catch (e) { run.error = e.message; }
    run.loading = false;
    if (S.run === run) A.render();
  };

  M.newRun = newRun;
  M.initExercise = initExercise;
  M.rtlAttrs = rtlAttrs;
  M.pairsHtml = pairsHtml;
  M.backBtn = backBtn;
  M.messageCard = messageCard;

  /* ----------------------------------------------------------------------
     Игры
     ---------------------------------------------------------------------- */
})(window.AriaAdapter);
