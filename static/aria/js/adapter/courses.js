(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  const applyMe = M.applyMe;
  const loadCourse = M.loadCourse;
  const resetDictionaryForCourse = M.resetDictionaryForCourse;

  const origHub = A.renderLessonsHub;
  A.renderLessonsHub = function (container) {
    const iso = S.activeCourseIso;
    const lessons = S.courseLessons[iso];
    if (lessons === undefined) {
      container.innerHTML = `<div class="text-center text-xs text-inkMuted py-10">${h(at('ui.loading'))}</div>`;
      if (!COURSE_LOADING[iso]) {
        COURSE_LOADING[iso] = true;
        loadCourse(iso).catch(() => { S.courseLessons[iso] = []; }).then(() => { COURSE_LOADING[iso] = false; A.render(); });
      }
      return;
    }
    if (!lessons.length) {
      const lang = A.getLangObj(iso);
      container.innerHTML = `
        <div class="${CARD_CLS} p-6 text-center space-y-3 shadow-2xs">
          <div class="text-3xl">🌱</div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">${h(lang.name[S.uiLang])} (${h(lang.iso)})</div>
          <h2 class="text-base font-bold text-inkPrimary dark:text-white">${h(at('les.empty_title'))}</h2>
          <p class="text-xs text-inkMuted dark:text-slate-400 leading-relaxed">${h(at('les.empty_text'))}</p>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button type="button" onclick="AriaApp.openSubScreen('course_picker')" class="py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold">${h(at('les.change_course'))}</button>
            <button type="button" onclick="AriaApp.switchTab('dictionary')" class="py-2.5 rounded-xl bg-cobaltBrand text-white text-xs font-bold">${h(at('les.open_dict'))}</button>
          </div>
        </div>`;
      return;
    }
    return origHub.call(this, container);
  };

  A.selectActiveCourse = async function (iso) {
    try {
      const d = await api('/api/courses/enroll', { body: { iso } });
      applyMe(d.me);
      S.activeCourseIso = iso;
      resetDictionaryForCourse(iso);
      try { await loadCourse(iso); } catch (e) { S.courseLessons[iso] = []; }
      A.openSubScreen(null);
      say('✓ ' + at('st.course', { l: `${A.getLangObj(iso).name[S.uiLang]} (${iso})` }));
    } catch (e) { warn(e); }
  };

  /* ----------------------------------------------------------------------
     Раннер упражнений (уроки и «Блиц»)
     ---------------------------------------------------------------------- */
})(window.AriaAdapter);
