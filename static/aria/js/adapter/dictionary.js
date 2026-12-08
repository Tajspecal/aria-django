(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  const renderLazyData = M.renderLazyData;
  const attachWordPagination = M.attachWordPagination;
  const loadComparisonsForWords = M.loadComparisonsForWords;

  const origDictionary = A.renderDictionary;
  A.renderDictionary = function (container) {
    if (renderLazyData(container, 'words')) return;
    origDictionary.call(this, container);
    const names = [];
    S.concepts.forEach((c) => { if (c.category && !names.includes(c.category)) names.push(c.category); });
    names.sort((a, b) => a.localeCompare(b));
    container.querySelectorAll('select').forEach((sel) => {
      if (!(sel.getAttribute('onchange') || '').includes('dictCatFilter')) return;
      sel.innerHTML = `<option value="all" ${S.dictCatFilter === 'all' ? 'selected' : ''}>${h(A.t('dict.all_cats'))}</option>` +
        names.map((n) => `<option value="${h(n)}" ${S.dictCatFilter === n ? 'selected' : ''}>${h(n)}</option>`).join('');
    });
    // подпись направления для интерфейса на фарси
    if (S.uiLang === 'fa') {
      const input = container.querySelector('input[oninput*="dictSearch"]');
      if (input && /undefined/.test(input.placeholder)) input.placeholder = 'فارسی…';
      container.querySelectorAll('span.font-mono').forEach((s) => { if (s.textContent.trim() === 'undefined') s.textContent = 'FA'; });
    }
    attachWordPagination(container);
  };

  const origToggleTargetLang = A.toggleTargetLang;
  A.toggleTargetLang = function (iso) {
    origToggleTargetLang.call(this, iso);
    if (S.dictTargetLangs.includes(iso) && iso !== WORD_PAGER.language) {
      loadComparisonsForWords(S.words).catch(warn);
    }
  };

  A.voteWordEntry = async function (wordId, choice) {
    const w = S.words.find((x) => x.id === wordId);
    if (!w) return;
    if (w.userVote === choice) { say(at('vote.same')); return; }
    try {
      const r = await api('/api/votes', { body: { kind: w.kind, id: w.rawId, value: choice } });
      w.votes = r.votes;
      w.userVote = r.userVote;
      w.status = r.status;
      if (!w.pending && r.status === 'confirmed') {
        w.unverified = false;
        w.isNew = false;
        say(at('vote.confirmed', { w: w.word }));
      } else {
        say('✓ ' + at('vote.thanks'));
      }
    } catch (e) { warn(e); }
    A.render();
  };
})(window.AriaAdapter);
