(function (AriaApp, AriaState, I18N) {
  'use strict';

  Object.assign(AriaApp, {
  /* =====================================================================
     TAB 1: УРОКИ
     ===================================================================== */
  renderLessonsHub(container) {
    const ui = AriaState.uiLang;
    const lang = this.getLangObj(AriaState.activeCourseIso);
    const lessons = AriaState.courseLessons[lang.iso] || AriaState.courseLessons.sgh;
    const completedCount = lessons.filter(l => l.status === 'completed').length;
    const pct = Math.round((completedCount / lessons.length) * 100);
    const activeLesson = lessons.find(l => l.status === 'active') || lessons[0];

    const offsets = ['translate-x-0', '-translate-x-9', 'translate-x-9', 'translate-x-0'];

    container.innerHTML = `
      <!-- Frosted Sky-Violet Hero Module Card -->
      <div class="aria-hero-banner border border-sky-200/80 dark:border-indigo-500/30 rounded-2xl p-4 text-inkPrimary dark:text-white shadow-sm space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-[10.5px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-sky-300">
              ${this.t('lessons.module_tag')} · ${this.esc(lang.name[ui])} (${lang.iso})
            </div>
            <h1 class="text-lg font-extrabold leading-snug mt-0.5 text-inkPrimary dark:text-white">
              ${this.esc(activeLesson.title[ui])}
            </h1>
          </div>

          <button
            type="button"
            onclick="AriaApp.openSubScreen('grammar_guide')"
            class="shrink-0 bg-inkPrimary dark:bg-white/15 hover:opacity-90 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shadow-2xs"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span>${this.t('lessons.grammar_btn')}</span>
          </button>
        </div>

        <!-- Frosted Sub-cards -->
        <div class="grid grid-cols-2 gap-2">
          <div class="bg-white/80 dark:bg-slateBg/60 backdrop-blur rounded-xl px-3 py-2 border border-white/60 dark:border-white/10">
            <div class="text-[10px] font-semibold text-inkMuted dark:text-slate-300">${this.t('lessons.level_progress')}</div>
            <div class="text-sm font-extrabold text-inkPrimary dark:text-white mt-0.5">${pct}% · ${completedCount}/${lessons.length}</div>
          </div>
          <div class="bg-white/80 dark:bg-slateBg/60 backdrop-blur rounded-xl px-3 py-2 border border-white/60 dark:border-white/10">
            <div class="text-[10px] font-semibold text-inkMuted dark:text-slate-300">${this.esc(lang.subgroup)}</div>
            <div class="text-sm font-extrabold text-cobaltBrand dark:text-sky-300 mt-0.5">${this.esc(lang.native)}</div>
          </div>
        </div>
      </div>

      <!-- Winding 3D Lesson Path -->
      <div class="py-5 flex flex-col items-center space-y-6 relative">
        ${lessons.map((les, idx) => {
          const offset = offsets[idx % offsets.length];
          const isCompleted = les.status === 'completed';
          const isActive = les.status === 'active';

          let circleStyle = 'bg-slate-200 dark:bg-slateSubtle text-slate-400 dark:text-slate-500';
          let iconHtml = '🔒';
          if (isCompleted) {
            circleStyle = 'bg-amberBrand text-white';
            iconHtml = '✓';
          } else if (isActive) {
            circleStyle = 'aria-gradient text-white ring-4 ring-skyAccent/30';
            iconHtml = '★';
          }

          return `
            <div class="flex flex-col items-center ${offset}">
              ${isActive ? `
                <div class="mb-2 px-3 py-1 rounded-xl bg-paperCard dark:bg-slateCard border border-cobaltBrand text-cobaltBrand dark:text-sky-300 text-[11px] font-extrabold tracking-wide shadow-sm">
                  ${this.t('lessons.start')}
                </div>
              ` : ''}

              <button
                type="button"
                onclick="AriaApp.startLesson('${les.id}')"
                class="w-16 h-16 rounded-full lesson-node-3d flex items-center justify-center text-2xl font-bold ${circleStyle}"
              >
                ${iconHtml}
              </button>

              <span class="mt-2 text-xs font-semibold text-center max-w-[165px] text-inkPrimary dark:text-slate-200">
                ${this.esc(les.title[ui])}
              </span>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Inline Course Switcher Card -->
      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-3.5 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">
            ${this.esc(lang.name[ui])} · ${this.esc(lang.native)}
          </div>
          <div class="text-[11px] text-inkMuted dark:text-slate-400">
            ${this.t('lessons.switch_course')}
          </div>
        </div>
        <button
          type="button"
          onclick="AriaApp.openSubScreen('course_picker')"
          class="shrink-0 px-3 py-2 rounded-xl bg-paperSubtle dark:bg-slateSubtle border border-paperBorder dark:border-slateBorder text-xs font-bold text-cobaltBrand dark:text-indigo-300 hover:border-cobaltBrand transition"
        >
          62 языка →
        </button>
      </div>
    `;
  },

  renderCoursePicker(container) {
    const ui = AriaState.uiLang;
    const q = AriaState.catalogSearch.trim().toLowerCase();
    const list = AriaState.languages.filter(l => l.isStudyLanguage !== false).filter(l => {
      if (AriaState.catalogBranchFilter !== 'all' && l.branch !== AriaState.catalogBranchFilter) return false;
      if (!q) return true;
      return (
        l.name[ui].toLowerCase().includes(q) ||
        l.name.ru.toLowerCase().includes(q) ||
        l.name.en.toLowerCase().includes(q) ||
        l.iso.includes(q) ||
        l.native.toLowerCase().includes(q)
      );
    });

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-bold text-inkMuted">62 языка</span>
      </div>

      <div>
        <h1 class="text-lg font-bold text-inkPrimary dark:text-white">${this.t('lessons.add_course_title')}</h1>
      </div>

      <input
        type="text"
        value="${this.esc(AriaState.catalogSearch)}"
        oninput="AriaState.catalogSearch = this.value; AriaApp.render();"
        placeholder="Поиск по названию или ISO (sgh, yai, bal, fas, oss...)"
        class="w-full px-3.5 py-2.5 bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl text-xs"
      />

      <div class="flex gap-1.5">
        ${[
          { id: 'all', label: 'Все (62)' },
          { id: 'eastern', label: 'Восточноиранские' },
          { id: 'western', label: 'Западноиранские' }
        ].map(f => `
          <button
            type="button"
            onclick="AriaState.catalogBranchFilter = '${f.id}'; AriaApp.render();"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              AriaState.catalogBranchFilter === f.id
                ? 'bg-cobaltBrand text-white border-cobaltBrand'
                : 'bg-paperCard dark:bg-slateCard border-paperBorder dark:border-slateBorder text-inkMuted'
            }"
          >
            ${f.label}
          </button>
        `).join('')}
      </div>

      <div class="space-y-2">
        ${list.map(lang => {
          const isCurrent = AriaState.activeCourseIso === lang.iso;
          const lvl = (AriaState.courseLevels[lang.iso] || 1.0).toFixed(1);
          return `
            <div class="bg-paperCard dark:bg-slateCard border ${isCurrent ? 'border-cobaltBrand' : 'border-paperBorder dark:border-slateBorder'} rounded-2xl p-3 flex items-center justify-between gap-2.5">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-10 h-10 rounded-xl aria-gradient-cobalt text-white font-bold text-xs flex items-center justify-center shrink-0">
                  ${this.esc(lang.glyph)}
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-inkPrimary dark:text-white truncate">
                    ${this.esc(lang.name[ui])} <span class="text-inkMuted font-mono">(${lang.iso})</span>
                  </div>
                  <div class="text-[11px] text-inkMuted dark:text-slate-400 truncate">
                    ${this.esc(lang.native)} · ${this.esc(lang.subgroup)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onclick="AriaApp.selectActiveCourse('${lang.iso}')"
                class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  isCurrent
                    ? 'bg-cobaltBrand/15 text-cobaltBrand dark:text-indigo-300'
                    : 'bg-cobaltBrand text-white hover:bg-cobaltHover'
                }"
              >
                ${isCurrent ? `✓ ${this.t('lessons.enrolled')} (${lvl})` : this.t('lessons.select_course')}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  selectActiveCourse(iso) {
    AriaState.activeCourseIso = iso;
    if (!AriaState.enrolledCourses.includes(iso)) {
      AriaState.enrolledCourses.push(iso);
    }
    if (!AriaState.courseLevels[iso]) {
      AriaState.courseLevels[iso] = 1.0;
    }
    if (!AriaState.courseLessons[iso]) {
      const lang = this.getLangObj(iso);
      AriaState.courseLessons[iso] = [
        {
          id: `${iso}_1`,
          title: { ru: `Введение: ${lang.name.ru}`, tgk: `Муқаддима: ${lang.name.tgk}`, en: `Intro: ${lang.name.en}` },
          status: 'active',
          xp: 50,
          prompt: `Самоназвание языка (${lang.iso}):`,
          targetWord: lang.native,
          ipa: `/${lang.iso}/`,
          options: [lang.native, 'Тоҷикӣ', 'فارسی', 'Хуғнӯн зив'],
          correct: 0
        }
      ];
    }
    const lang = this.getLangObj(iso);
    this.openSubScreen(null);
    this.showStatus(`✓ Активный курс: ${lang.name[AriaState.uiLang]} (${iso})`);
  },

  startLesson(lessonId) {
    AriaState.activeLessonId = lessonId;
    AriaState.lessonQuizChoice = null;
    AriaState.lessonQuizAnswered = false;
    this.openSubScreen('lesson_player');
  },

  renderLessonPlayer(container) {
    const ui = AriaState.uiLang;
    const lang = this.getLangObj(AriaState.activeCourseIso);
    const lessons = AriaState.courseLessons[lang.iso] || AriaState.courseLessons.sgh;
    const lesson = lessons.find(l => l.id === AriaState.activeLessonId) || lessons[0];

    container.innerHTML = `
      <div class="flex items-center justify-between">
        <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
          <span>←</span>
          <span>${this.t('common.back')}</span>
        </button>
        <span class="text-xs font-bold text-cobaltBrand dark:text-indigo-300">+${lesson.xp} XP</span>
      </div>

      <div class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-5 space-y-5 shadow-2xs">
        <div class="space-y-1">
          <div class="text-[11px] font-bold uppercase tracking-wider text-cobaltBrand dark:text-indigo-300">
            ${this.esc(lang.name[ui])} (${lang.iso}) · ${this.esc(lesson.title[ui])}
          </div>
          <h2 class="text-base font-bold text-inkPrimary dark:text-white">${this.esc(lesson.prompt)}</h2>
        </div>

        <div class="bg-paperSubtle dark:bg-slateSubtle rounded-2xl p-4 flex items-center justify-between">
          <div>
            <div class="text-xs text-inkMuted">Целевая форма</div>
            <div class="text-lg font-mono font-bold text-inkPrimary dark:text-white">${this.esc(lesson.ipa)}</div>
          </div>
          <button
            type="button"
            onclick="AriaApp.playAudio('${this.esc(lesson.targetWord)}')"
            class="px-3.5 py-2 rounded-xl bg-cobaltBrand text-white text-xs font-bold flex items-center gap-1.5"
          >
            <span>🔊</span>
            <span>${this.t('common.listen')}</span>
          </button>
        </div>

        <div class="space-y-2.5">
          ${lesson.options.map((opt, idx) => {
            const isSelected = AriaState.lessonQuizChoice === idx;
            let btnClass = 'bg-paperSubtle dark:bg-slateSubtle border-paperBorder dark:border-slateBorder text-inkPrimary dark:text-white';
            if (AriaState.lessonQuizAnswered) {
              if (idx === lesson.correct) btnClass = 'bg-cobaltBrand text-white border-cobaltBrand';
              else if (isSelected) btnClass = 'bg-red-600 text-white border-red-600';
            } else if (isSelected) {
              btnClass = 'border-cobaltBrand bg-cobaltBrand/10 text-cobaltBrand dark:text-indigo-300';
            }
            return `
              <button
                type="button"
                onclick="if (!AriaState.lessonQuizAnswered) { AriaState.lessonQuizChoice = ${idx}; AriaApp.render(); }"
                class="w-full text-left px-4 py-3 rounded-xl border text-sm font-bold transition ${btnClass}"
              >
                ${this.esc(opt)}
              </button>
            `;
          }).join('')}
        </div>

        ${!AriaState.lessonQuizAnswered ? `
          <button
            type="button"
            onclick="AriaApp.checkLessonQuiz()"
            ${AriaState.lessonQuizChoice === null ? 'disabled' : ''}
            class="w-full py-3 rounded-xl bg-cobaltBrand disabled:opacity-40 text-white text-xs font-bold transition"
          >
            ${this.t('lessons.check_answer')}
          </button>
        ` : `
          <button
            type="button"
            onclick="AriaApp.completeActiveLesson()"
            class="w-full py-3 rounded-xl aria-gradient text-white text-xs font-bold transition"
          >
            ${this.t('lessons.next_step')}
          </button>
        `}
      </div>
    `;
  },

  checkLessonQuiz() {
    if (AriaState.lessonQuizChoice === null) return;
    AriaState.lessonQuizAnswered = true;
    this.render();
  },

  completeActiveLesson() {
    const lang = this.getLangObj(AriaState.activeCourseIso);
    const lessons = AriaState.courseLessons[lang.iso] || AriaState.courseLessons.sgh;
    const idx = lessons.findIndex(l => l.id === AriaState.activeLessonId);
    if (idx >= 0) {
      lessons[idx].status = 'completed';
      if (lessons[idx + 1] && lessons[idx + 1].status === 'locked') {
        lessons[idx + 1].status = 'active';
      }
    }
    AriaState.userXP += 50;
    AriaState.courseLevels[lang.iso] = +((AriaState.courseLevels[lang.iso] || 1.0) + 0.1).toFixed(1);
    this.openSubScreen(null);
    this.showStatus('🎉 Урок пройден! +50 XP');
  },

  renderGrammarGuide(container) {
    const ui = AriaState.uiLang;
    const lang = this.getLangObj(AriaState.activeCourseIso);
    container.innerHTML = `
      <button type="button" onclick="AriaApp.openSubScreen(null)" class="inline-flex items-center gap-1.5 text-xs font-bold text-cobaltBrand dark:text-indigo-300">
        <span>←</span>
        <span>${this.t('common.back')}</span>
      </button>

      <article class="bg-paperCard dark:bg-slateCard border border-paperBorder dark:border-slateBorder rounded-2xl p-4 space-y-3">
        <h2 class="text-base font-bold text-inkPrimary dark:text-white">
          ${this.t('lessons.grammar_btn')}: ${this.esc(lang.name[ui])} (${lang.iso})
        </h2>
        <p class="text-xs text-inkMuted dark:text-slate-300 leading-relaxed">
          Язык <strong>${this.esc(lang.name[ui])}</strong> (${this.esc(lang.native)}) относится к группе «${this.esc(lang.subgroup)}». Ниже приведены базовые соответствия когнатов с таджикским и персидским языками:
        </p>
        <div class="bg-paperSubtle dark:bg-slateSubtle rounded-xl p-3 space-y-2 text-xs">
          <div class="flex justify-between"><span>Вода:</span><strong>об (tgk) ↔ хиц (sgh) ↔ хац (yai) ↔ آپ (bal)</strong></div>
          <div class="flex justify-between"><span>Мать:</span><strong>модар (tgk) ↔ мод (sgh) ↔ مات (bal)</strong></div>
          <div class="flex justify-between"><span>Солнце:</span><strong>офтоб (tgk) ↔ хӯр (sgh) ↔ روچ (bal)</strong></div>
        </div>
      </article>
    `;
  },
  });
})(window.AriaApp, window.AriaState, window.AriaI18N);
