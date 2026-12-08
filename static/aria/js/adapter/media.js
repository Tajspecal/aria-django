(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;

  const origPlay = A.playAudio;
  A.playAudio = function (word) {
    const hit = S.words.find((w) => w.word === word && w.audioUrl);
    if (hit) {
      try {
        new Audio(hit.audioUrl).play();
        say('🔊 ' + word);
        return;
      } catch (e) { /* падаем на синтезатор речи */ }
    }
    return origPlay.call(this, word);
  };

  A.playUrl = function (url, word) {
    if (url) {
      try { new Audio(url).play(); say('🔊 ' + word); return; } catch (e) { /* дальше */ }
    }
    origPlay.call(A, word);
  };

  /* ----------------------------------------------------------------------
     Курсы и уроки
     ---------------------------------------------------------------------- */
})(window.AriaAdapter);
