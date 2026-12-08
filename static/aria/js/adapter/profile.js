(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  const applyMe = M.applyMe;
  const ensureData = M.ensureData;

  const origProfile = A.renderProfile;
  A.renderProfile = function (container) {
    origProfile.call(this, container);
    const me = S.me;
    if (!me) return;
    ['social', 'threads', 'achievements'].forEach((key) => {
      const state = DATA_LOADS[key];
      if (!state.loaded) {
        ensureData(key).then(() => {
          if (S.activeTab === 'profile') A.render();
        }).catch(warn);
      }
    });
    const nameEl = Array.from(container.querySelectorAll('h2')).find((e) => e.textContent.includes('MIRZOBOQI'));
    if (nameEl) {
      nameEl.textContent = me.name;
      if (nameEl.nextElementSibling) nameEl.nextElementSibling.textContent = me.handle + (me.bio ? ' · ' + me.bio : '');
    }
    const langOpts = S.languages.map((l) => `<option value="${h(l.iso)}" ${l.iso === me.nativeLanguage ? 'selected' : ''}>${h(l.name[S.uiLang] || l.name.en)} (${h(l.iso)})</option>`).join('');
    container.insertAdjacentHTML('beforeend', `
      <article class="${CARD_CLS} p-4 space-y-3 shadow-2xs">
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">👤 ${h(at('prof.account'))}</h2>
        <div class="text-[11px] text-inkMuted">${h(me.email)}</div>
        <form onsubmit="AriaApp.saveProfile(event)" class="space-y-2.5">
          <div><label class="block text-[11px] font-bold mb-1">${h(at('prof.name'))}</label>
            <input id="pf-name" type="text" required maxlength="60" value="${h(me.name)}" class="${INPUT_CLS}" /></div>
          <div><label class="block text-[11px] font-bold mb-1">${h(at('prof.bio'))}</label>
            <input id="pf-bio" type="text" maxlength="300" value="${h(me.bio)}" class="${INPUT_CLS}" /></div>
          <div><label class="block text-[11px] font-bold mb-1">${h(at('prof.native'))}</label>
            <select id="pf-native" class="${INPUT_CLS}"><option value="">${h(at('auth.native_none'))}</option>${langOpts}</select></div>
          <button type="submit" class="${BTN_PRIMARY}">${h(at('prof.save'))}</button>
        </form>
        <div class="grid ${me.isStaff ? 'grid-cols-2' : 'grid-cols-1'} gap-2 pt-1">
          ${me.isStaff ? `<a href="/admin/" class="py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold text-center text-cobaltBrand dark:text-indigo-300">${h(at('prof.admin'))}</a>` : ''}
          <button type="button" onclick="AriaApp.logout()" class="py-2.5 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold text-red-600">${h(at('prof.logout'))}</button>
        </div>
      </article>`);
  };

  A.saveProfile = async function (event) {
    event.preventDefault();
    try {
      const d = await api('/api/me/update', {
        body: {
          name: document.getElementById('pf-name').value.trim(),
          bio: document.getElementById('pf-bio').value.trim(),
          nativeLanguage: document.getElementById('pf-native').value,
        },
      });
      applyMe(d.me);
      A.render();
      say('✓ ' + at('prof.saved'));
    } catch (e) { warn(e); }
  };

  const LEVEL_CODES = [['Родной', 'native'], ['C2', 'c1'], ['C1', 'c1'], ['B2', 'b2'], ['B1', 'b1'], ['A2', 'a2'], ['A1', 'a1']];
  A.handleAddKnownLang = async function (event) {
    event.preventDefault();
    const iso = document.getElementById('known-lang-iso').value;
    const label = document.getElementById('known-lang-lvl').value;
    const level = (LEVEL_CODES.find(([p]) => label.startsWith(p)) || [0, 'b1'])[1];
    try {
      const d = await api('/api/me/known-languages', { body: { iso, level } });
      applyMe(d.me);
      A.openSubScreen(null);
      say('✓ ' + A.t('profile.known_langs_title'));
    } catch (e) { warn(e); }
  };

  let settingsTimer = null;
  const origSettings = A.renderSettingsView;
  A.renderSettingsView = function (container) {
    origSettings.call(this, container);
    const keys = ['showIPA', 'autoAudio', 'notifications'];
    container.querySelectorAll('input[type="checkbox"]').forEach((box, idx) => {
      box.addEventListener('change', () => {
        clearTimeout(settingsTimer);
        settingsTimer = setTimeout(() => {
          api('/api/me/update', { body: { settings: { [keys[idx]]: box.checked } } }).catch(() => {});
        }, 150);
      });
    });
    // кнопка языка فارسی рядом с тремя исходными
    const buttons = container.querySelectorAll('button[onclick*="setUILang"]');
    const last = buttons[buttons.length - 1];
    if (last && !container.querySelector('button[onclick*="\'fa\'"]')) {
      const selected = S.uiLang === 'fa';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('onclick', "AriaApp.setUILang('fa'); AriaApp.openSubScreen('settings'); AriaApp.showStatus('✓ فارسی');");
      btn.className = last.className.replace(/bg-cobaltBrand\/10 border-cobaltBrand dark:border-indigo-400|bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder/, selected
        ? 'bg-cobaltBrand/10 border-cobaltBrand dark:border-indigo-400'
        : 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder');
      btn.innerHTML = `<div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${selected ? 'bg-cobaltBrand text-white' : 'bg-paperCard dark:bg-slateCard text-inkMuted'}">FA</span>
          <div><div class="text-xs font-bold text-inkPrimary dark:text-white">فارسی</div><div class="text-[11px] text-inkMuted dark:text-slate-400">رابط به زبان فارسی</div></div>
        </div><span class="text-xs font-bold ${selected ? 'text-cobaltBrand dark:text-indigo-300' : 'text-transparent'}">✓</span>`;
      last.insertAdjacentElement('afterend', btn);
    }
  };

  const origRankings = A.renderRankingsView;
  A.renderRankingsView = function (container) {
    const key = S.rankingLangFilter;
    if (M.leaderboardKey !== key) {
      M.leaderboardKey = key;
      api('/api/leaderboard?lang=' + encodeURIComponent(key)).then((d) => {
        S.leaderboardEntries = d.entries;
        if (S.activeTab === 'profile' && S.subScreen === 'rankings') A.render();
      }).catch(() => {});
    }
    return origRankings.call(this, container);
  };

  /* ----------------------------------------------------------------------
     Опрос сервера: новые сообщения и счётчик непрочитанного
     ---------------------------------------------------------------------- */
})(window.AriaAdapter);
