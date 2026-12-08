(function (M) {
  'use strict';
  const { A, S, at, api, say, warn } = M;
  const applyMe = M.applyMe;
  const resetDictionaryForCourse = M.resetDictionaryForCourse;

  A.selectActiveCourse = async function (iso) {
    try {
      const d = await api('/api/courses/enroll', { body: { iso } });
      applyMe(d.me);
      S.activeCourseIso = iso;
      resetDictionaryForCourse(iso);
      A.openSubScreen(null);
      say('✓ ' + at('st.course', { l: `${A.getLangObj(iso).name[S.uiLang]} (${iso})` }));
    } catch (e) {
      warn(e);
    }
  };
})(window.AriaAdapter);
