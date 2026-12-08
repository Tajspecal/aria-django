(function (M) {
  'use strict';
  const { A, S, UI_LANGS, h, ARABIC_RE, at, BOOT, COURSE_LOADING, DATA_LOADS, WORD_PAGE_SIZE, WORD_PAGER, COMPARISON_CACHE, EMBLEM, INPUT_CLS, CARD_CLS, BTN_PRIMARY, api, say, warn } = M;
  const I18N = window.AriaI18N;
  let REG_STEP = 1;
  let REG_DRAFT = {
    name: '', username: '', email: '', password: '', license: false,
    nativeLanguage: '', studyLanguage: '',
  };

  const origSetUi = A.setUILang;
  A.setUILang = function (code) {
    const next = I18N[code] ? code : 'ru';
    if (BOOT.phase === 'auth' && S.uiLang !== next) BOOT.uiLangExplicit = true;
    return origSetUi.call(this, next);
  };

  const origRender = A.render;
  let lastScreenKey = '';

  function authRouteFromLocation() {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const resetMatch = path.match(/^\/reset-password\/([^/]+)\/([^/]+)$/);
    if (resetMatch) {
      return {
        mode: 'reset',
        uid: decodeURIComponent(resetMatch[1]),
        token: decodeURIComponent(resetMatch[2]),
      };
    }
    if (path === '/sign_up') return { mode: 'register' };
    if (path === '/forgot-password') return { mode: 'forgot' };
    return { mode: 'login' };
  }

  window.addEventListener('popstate', function () {
    if (BOOT.phase !== 'auth') return;
    const route = authRouteFromLocation();
    BOOT.mode = route.mode;
    BOOT.resetUid = route.uid || '';
    BOOT.resetToken = route.token || '';
    BOOT.authError = '';
    BOOT.authInfo = '';
    BOOT.resetSent = false;
    BOOT.uiLangExplicit = false;
    REG_STEP = 1;
    A.render();
  });

  function screenKey() {
    return [BOOT.phase, BOOT.mode, REG_STEP, S.activeTab, S.subScreen].join('|');
  }

  function snapshotFields(main) {
    const fields = Array.from(main.querySelectorAll('input, textarea'));
    const active = document.activeElement;
    return {
      values: fields.map((f) => ({ type: f.type, value: f.value })),
      focusIndex: fields.indexOf(active),
      selStart: active && active.selectionStart,
      selEnd: active && active.selectionEnd,
    };
  }

  function restoreFields(main, snap) {
    const fields = Array.from(main.querySelectorAll('input, textarea'));
    if (fields.length !== snap.values.length) return;
    const textual = ['text', 'search', 'password', 'email', 'textarea', 'tel', 'url'];
    fields.forEach((f, i) => {
      const old = snap.values[i];
      if (old.type !== f.type || !textual.includes(f.type)) return;
      if (f.value !== old.value) f.value = old.value;
    });
    if (snap.focusIndex >= 0 && fields[snap.focusIndex]) {
      const f = fields[snap.focusIndex];
      f.focus();
      try { f.setSelectionRange(snap.selStart, snap.selEnd); } catch (e) { /* не текстовое поле */ }
    }
  }

  function chrome(visible) {
    const nav = document.querySelector('nav[aria-label="Bottom Navigation"]');
    if (nav) nav.classList.toggle('hidden', !visible);
    if (!visible) {
      const header = document.getElementById('top-app-header');
      if (header) header.classList.add('hidden');
    }
  }

  A.render = function () {
    const main = document.getElementById('main-view');
    if (!main) return;
    const key = screenKey();
    const snap = key === lastScreenKey ? snapshotFields(main) : null;

    if (BOOT.phase !== 'ready') {
      chrome(false);
      renderBoot(main);
    } else {
      chrome(true);
      origRender.call(this);
    }
    if (snap) restoreFields(main, snap);
    lastScreenKey = key;
  };

  function langSwitcher() {
    const labels = { ru: 'RU', tgk: 'TGK', en: 'EN', fa: 'FA' };
    return `<div class="flex justify-center gap-1.5">${UI_LANGS.map((l) => `
      <button type="button" onclick="AriaApp.setUILang('${l}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
        S.uiLang === l ? 'bg-cobaltBrand text-white border-cobaltBrand' : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder text-inkMuted'
      }">${labels[l]}</button>`).join('')}</div>`;
  }

  function brandHeader() {
    return `
      <div class="flex flex-col items-center gap-2 pt-6">
        <div class="w-16 h-16 rounded-2xl overflow-hidden shadow-sm">${EMBLEM}</div>
        <h1 class="text-2xl font-extrabold text-inkPrimary dark:text-white tracking-tight">Aria</h1>
        <p class="text-xs text-inkMuted dark:text-slate-400 text-center">${h(at('auth.tagline'))}</p>
      </div>`;
  }

  function renderBoot(main) {
    if (BOOT.phase === 'loading') {
      main.innerHTML = `${brandHeader()}<div class="text-center text-xs text-inkMuted py-8">${h(at('ui.loading'))}</div>`;
      return;
    }
    if (BOOT.phase === 'error') {
      main.innerHTML = `${brandHeader()}
        <div class="${CARD_CLS} p-5 space-y-3 text-center">
          <div class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.load_error'))}</div>
          <div class="text-xs text-inkMuted">${h(BOOT.error)}</div>
          <button type="button" onclick="AriaApp.bootRetry()" class="${BTN_PRIMARY}">${h(at('ui.retry'))}</button>
        </div>`;
      return;
    }
    renderAuth(main);
  }

  function renderAuth(main) {
    const reg = BOOT.mode === 'register';
    const forgot = BOOT.mode === 'forgot';
    const reset = BOOT.mode === 'reset';
    const nativeOptions = S.languages.map((l) =>
      `<option value="${h(l.iso)}" ${REG_DRAFT.nativeLanguage === l.iso ? 'selected' : ''}>${h(l.name[S.uiLang] || l.name.en)} (${h(l.iso)})</option>`
    ).join('');
    const studyOptions = S.languages.filter((l) => l.isStudyLanguage !== false).map((l) =>
      `<option value="${h(l.iso)}" ${REG_DRAFT.studyLanguage === l.iso ? 'selected' : ''}>${h(l.name[S.uiLang] || l.name.en)} (${h(l.iso)})</option>`
    ).join('');
    const profileStep = reg && REG_STEP === 1;
    let fields;
    let submitLabel;
    if (reg) {
      fields = profileStep ? `
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.step_profile_title'))}</h2>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.name'))}</label>
          <input id="au-name" type="text" required maxlength="60" value="${h(REG_DRAFT.name)}" oninput="AriaApp.authDraft('name', this.value)" autocomplete="name" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.username'))}</label>
          <input id="au-username" type="text" required minlength="3" maxlength="30" pattern="[A-Za-z0-9_@]{3,31}" value="${h(REG_DRAFT.username)}" oninput="AriaApp.authDraft('username', this.value)" autocomplete="username" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.email'))}</label>
          <input id="au-email" type="email" required maxlength="254" value="${h(REG_DRAFT.email)}" oninput="AriaApp.authDraft('email', this.value)" autocomplete="email" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.password'))}</label>
          <input id="au-pass" type="password" required minlength="8" value="${h(REG_DRAFT.password)}" oninput="AriaApp.authDraft('password', this.value)" autocomplete="new-password" class="${INPUT_CLS}" /></div>
        <label class="flex items-start gap-2 text-[11.5px] text-inkMuted dark:text-slate-300 cursor-pointer">
          <input id="au-license" type="checkbox" required ${REG_DRAFT.license ? 'checked' : ''} onchange="AriaApp.authDraft('license', this.checked)" class="mt-0.5 rounded text-cobaltBrand" />
          <span>${h(at('auth.license'))}</span>
        </label>` : `
        <h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.step_learning_title'))}</h2>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.native'))}</label>
          <select id="au-native" onchange="AriaApp.authDraft('nativeLanguage', this.value)" class="${INPUT_CLS}">
            <option value="" ${REG_DRAFT.nativeLanguage ? '' : 'selected'}>${h(at('auth.native_none'))}</option>${nativeOptions}
          </select></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.learning_language'))}</label>
          <select id="au-study" required onchange="AriaApp.authDraft('studyLanguage', this.value)" class="${INPUT_CLS}">
            <option value="" disabled ${REG_DRAFT.studyLanguage ? '' : 'selected'}>${h(at('auth.learning_choose'))}</option>${studyOptions}
          </select>
          <p class="mt-1 text-[11px] text-inkMuted dark:text-slate-400">${h(at('auth.study_hint'))}</p>
        </div>
        <button type="button" onclick="AriaApp.authBackToProfile()" class="w-full py-2 rounded-xl border border-paperBorder dark:border-slateBorder text-xs font-bold">${h(at('auth.back_step'))}</button>`;
      submitLabel = at(profileStep ? 'auth.next_step' : 'auth.register_btn');
    } else if (forgot) {
      fields = `<h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.forgot_title'))}</h2>
        <p class="text-xs text-inkMuted dark:text-slate-400">${h(at('auth.forgot_help'))}</p>
        ${BOOT.resetSent
          ? `<p class="rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">${h(at('auth.reset_sent'))}</p>`
          : `<div><label class="block text-[11px] font-bold mb-1">${h(at('auth.email'))}</label>
              <input id="au-reset-email" type="email" required maxlength="254" autocomplete="email" class="${INPUT_CLS}" /></div>`}`;
      submitLabel = at('auth.send_reset');
    } else if (reset) {
      fields = `<h2 class="text-sm font-bold text-inkPrimary dark:text-white">${h(at('auth.reset_title'))}</h2>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.password'))}</label>
          <input id="au-pass" type="password" required minlength="8" autocomplete="new-password" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.password_confirm'))}</label>
          <input id="au-pass-confirm" type="password" required minlength="8" autocomplete="new-password" class="${INPUT_CLS}" /></div>`;
      submitLabel = at('auth.save_password');
    } else {
      fields = `<div><label class="block text-[11px] font-bold mb-1">${h(at('auth.login_field'))}</label>
          <input id="au-login" type="text" required autocomplete="username" class="${INPUT_CLS}" /></div>
        <div><label class="block text-[11px] font-bold mb-1">${h(at('auth.password'))}</label>
          <input id="au-pass" type="password" required autocomplete="current-password" class="${INPUT_CLS}" /></div>`;
      submitLabel = at('auth.login_btn');
    }

    const authLinks = reg
      ? `<a href="/login" onclick="AriaApp.authNavigate('login', event)" class="text-xs font-semibold text-cobaltBrand">${h(at('auth.back_login'))}</a>`
      : (forgot || reset)
        ? `<a href="/login" onclick="AriaApp.authNavigate('login', event)" class="text-xs font-semibold text-cobaltBrand">${h(at('auth.back_login'))}</a>`
        : `<div class="pt-1 text-center text-xs">
            <p class="text-inkMuted">${h(at('auth.signup_prompt'))}
              <a href="/sign_up" onclick="AriaApp.authNavigate('register', event)" class="font-bold text-cobaltBrand">${h(at('auth.register_tab'))}</a>
            </p>
            <a href="/forgot-password" onclick="AriaApp.authNavigate('forgot', event)" class="mt-2 inline-block font-semibold text-cobaltBrand">${h(at('auth.forgot_link'))}</a>
          </div>`;
    main.innerHTML = `
      ${brandHeader()}
      ${langSwitcher()}
      ${reg ? `
          <div class="grid grid-cols-2 gap-2 text-center text-[10.5px] font-bold">
            <div class="rounded-xl border px-2 py-2 ${profileStep ? 'border-cobaltBrand bg-cobaltBrand/10 text-cobaltBrand' : 'border-paperBorder dark:border-slateBorder text-inkMuted'}">
              1. ${h(at('auth.step_profile'))}
            </div>
            <div class="rounded-xl border px-2 py-2 ${!profileStep ? 'border-cobaltBrand bg-cobaltBrand/10 text-cobaltBrand' : 'border-paperBorder dark:border-slateBorder text-inkMuted'}">
              2. ${h(at('auth.step_learning'))}
            </div>
          </div>
      ` : ''}
      <form onsubmit="AriaApp.authSubmit(event)" class="${CARD_CLS} p-4 space-y-3 shadow-2xs">
        ${BOOT.authInfo ? `<div class="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11.5px] text-emerald-700 dark:text-emerald-300 font-medium">${h(BOOT.authInfo)}</div>` : ''}
        ${BOOT.authError ? `<div class="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-[11.5px] text-red-600 dark:text-red-400 font-medium">${h(BOOT.authError)}</div>` : ''}
        ${fields}
        ${!(forgot && BOOT.resetSent) ? `<button type="submit" ${BOOT.busy ? 'disabled' : ''} class="${BTN_PRIMARY}">${h(submitLabel)}</button>` : ''}
        <div class="text-center">${authLinks}</div>
      </form>`;
  }

  A.authDraft = function (field, value) {
    if (Object.prototype.hasOwnProperty.call(REG_DRAFT, field)) REG_DRAFT[field] = value;
  };

  A.authBackToProfile = function () {
    REG_STEP = 1;
    BOOT.authError = '';
    A.render();
  };

  A.authNavigate = function (mode, event) {
    if (event) event.preventDefault();
    const routes = { login: '/login', register: '/sign_up', forgot: '/forgot-password' };
    if (!routes[mode]) return;
    history.pushState(null, '', routes[mode]);
    BOOT.mode = mode;
    BOOT.authError = '';
    BOOT.authInfo = '';
    BOOT.resetSent = false;
    BOOT.resetUid = '';
    BOOT.resetToken = '';
    BOOT.uiLangExplicit = false;
    REG_STEP = 1;
    REG_DRAFT = {
      name: '', username: '', email: '', password: '', license: false,
      nativeLanguage: '', studyLanguage: '',
    };
    A.render();
  };

  A.authMode = function (mode) { A.authNavigate(mode); };

  A.authSubmit = async function (event) {
    event.preventDefault();
    const val = (id) => (document.getElementById(id) || {}).value || '';
    const reg = BOOT.mode === 'register';
    if (BOOT.mode === 'forgot') {
      BOOT.busy = true;
      BOOT.authError = '';
      A.render();
      try {
        await api('/api/auth/password-reset', { body: { email: val('au-reset-email').trim() } });
        BOOT.resetSent = true;
      } catch (e) {
        BOOT.authError = e.message;
      }
      BOOT.busy = false;
      A.render();
      return;
    }
    if (BOOT.mode === 'reset') {
      BOOT.busy = true;
      BOOT.authError = '';
      A.render();
      try {
        await api('/api/auth/password-reset/confirm', {
          body: {
            uid: BOOT.resetUid, token: BOOT.resetToken,
            password: val('au-pass'), passwordConfirmation: val('au-pass-confirm'),
          },
        });
        history.replaceState(null, '', '/login');
        BOOT.mode = 'login';
        BOOT.authInfo = at('auth.reset_success');
        BOOT.resetUid = '';
        BOOT.resetToken = '';
      } catch (e) {
        BOOT.authError = e.message;
      }
      BOOT.busy = false;
      A.render();
      return;
    }
    if (reg && REG_STEP === 1) {
      REG_DRAFT.name = val('au-name').trim();
      REG_DRAFT.username = val('au-username').trim();
      REG_DRAFT.email = val('au-email').trim();
      REG_DRAFT.password = val('au-pass');
      REG_DRAFT.license = !!(document.getElementById('au-license') || {}).checked;
      REG_STEP = 2;
      BOOT.authError = '';
      A.render();
      return;
    }
    if (reg) {
      REG_DRAFT.nativeLanguage = val('au-native');
      REG_DRAFT.studyLanguage = val('au-study');
      if (!REG_DRAFT.studyLanguage) {
          BOOT.authError = at('auth.learning_choose');
          A.render();
          return;
      }
    }
    BOOT.busy = true;
    BOOT.authError = '';
    try {
      let d;
      if (reg) {
        d = await api('/api/auth/register', {
          quiet401: true,
          body: {
            email: REG_DRAFT.email, username: REG_DRAFT.username, name: REG_DRAFT.name,
            password: REG_DRAFT.password, nativeLanguage: REG_DRAFT.nativeLanguage,
            studyLanguage: REG_DRAFT.studyLanguage, uiLang: S.uiLang, license: REG_DRAFT.license,
          },
        });
      } else {
        const loginBody = { login: val('au-login').trim(), password: val('au-pass') };
        if (BOOT.uiLangExplicit) loginBody.uiLang = S.uiLang;
        d = await api('/api/auth/login', { quiet401: true, body: loginBody });
      }
      BOOT.busy = false;
      BOOT.uiLangExplicit = false;
      REG_STEP = 1;
      REG_DRAFT = {
        name: '', username: '', email: '', password: '', license: false,
        nativeLanguage: '', studyLanguage: '',
      };
      BOOT.phase = 'loading';
      A.render();
      await startSession(d.me);
    } catch (e) {
      BOOT.busy = false;
      BOOT.phase = 'auth';
      BOOT.authError = e.message;
      A.render();
    }
  };

  A.logout = async function () {
    try { await api('/api/auth/logout', { body: {} }); } catch (e) { /* всё равно выходим */ }
    location.reload();
  };

  /* ----------------------------------------------------------------------
     Язык интерфейса, тема
     ---------------------------------------------------------------------- */
  M.authRouteFromLocation = authRouteFromLocation;
})(window.AriaAdapter);
