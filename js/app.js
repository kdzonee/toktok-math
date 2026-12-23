(function () {
  'use strict';
  const TokTok = window.TokTok;

  const state = {
    mode: 'print', // print | tablet
    semId: 'g1-s1',
    unitId: '1-1-u3',
    lessonId: '1-1-u3-l1', // 기본값: 모으기와 가르기(1) — 가르기 집중!
    subtype: 'split_obj',
    hint: 'high', // high | medium | none
    count: 6,
    volume: 'single', // single | master3 | week5 | repeat5
    school: '가덕초등학교 1학년',
    student: '',
    colorMode: true,
    showExample: true,
    includeAnswerKey: false
  };

  let currentPages = [];

  function getSelected() {
    const sem = TokTok.semesters.find((s) => s.id === state.semId) || TokTok.semesters[0];
    const unit = sem.units.find((u) => u.id === state.unitId) || sem.units[0];
    const lesson = unit ? (unit.lessons.find((l) => l.id === state.lessonId) || unit.lessons[0]) : null;
    return { sem, unit, lesson };
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 1800);
  }

  function buildPages() {
    const { lesson } = getSelected();
    if (!lesson) return [];

    let hintSeq = [state.hint];
    if (state.mode === 'print') {
      if (state.volume === 'master3') hintSeq = ['high', 'medium', 'none'];
      else if (state.volume === 'week5') hintSeq = ['high', 'high', 'medium', 'medium', 'none'];
      else if (state.volume === 'repeat5') hintSeq = [state.hint, state.hint, state.hint, state.hint, state.hint];
    }

    return hintSeq.map((h) => ({
      hint: h,
      problems: lesson.generate(state.count, { hint: h, subtype: state.subtype })
    }));
  }

  function renderSelectors() {
    const { sem, unit, lesson } = getSelected();

    // 1. 학기 탭
    const semEl = document.getElementById('sem-tabs');
    semEl.innerHTML = TokTok.semesters.map((s) => `
      <button type="button" class="sem-tab ${s.id === sem.id ? 'active' : ''} ${s.comingSoon ? 'is-soon' : ''}" data-sem="${s.id}">
        ${s.label}
      </button>`).join('');

    semEl.querySelectorAll('.sem-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = TokTok.semesters.find((s) => s.id === btn.dataset.sem);
        if (target.comingSoon) {
          showToast('2학년 PDF를 첨부해 주시면 바로 추가할 수 있어요!');
          return;
        }
        state.semId = target.id;
        state.unitId = target.units[0].id;
        state.lessonId = target.units[0].lessons[0].id;
        syncLessonDefaults();
        renderAll(true);
      });
    });

    // 2. 단원 카드
    const unitEl = document.getElementById('unit-pills');
    unitEl.innerHTML = sem.units.map((u) => `
      <button type="button" class="unit-pill ${u.id === unit.id ? 'active' : ''}" style="--u-color:${u.color}; --u-soft:${u.soft};" data-unit="${u.id}">
        <span class="u-no">${u.no}단원</span> ${u.title}
        <span class="u-cnt">${u.lessons.length}차시</span>
      </button>`).join('');

    unitEl.querySelectorAll('.unit-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const u = sem.units.find((x) => x.id === btn.dataset.unit);
        state.unitId = u.id;
        state.lessonId = u.lessons[0].id;
        syncLessonDefaults();
        renderAll(true);
      });
    });

    // 3. 차시 목록
    const lessonEl = document.getElementById('lesson-pills');
    lessonEl.innerHTML = unit.lessons.map((l) => `
      <button type="button" class="lesson-pill ${l.id === lesson.id ? 'active' : ''}" style="--u-color:${unit.color}; --u-soft:${unit.soft};" data-lesson="${l.id}">
        <span class="l-no">${l.no}</span> ${l.title}
      </button>`).join('');

    lessonEl.querySelectorAll('.lesson-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lessonId = btn.dataset.lesson;
        syncLessonDefaults();
        renderAll(true);
      });
    });

    // 4. 세부 유형 (있을 때만 표시)
    const subRow = document.getElementById('sub-row');
    const subEl = document.getElementById('sub-pills');
    if (lesson && lesson.subtypes && lesson.subtypes.length) {
      subRow.style.display = 'flex';
      subEl.innerHTML = lesson.subtypes.map((st) => `
        <button type="button" class="opt-pill ${st.id === state.subtype ? 'active' : ''}" data-sub="${st.id}">${st.label}</button>`).join('');
      subEl.querySelectorAll('.opt-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.subtype = btn.dataset.sub;
          renderAll(true);
        });
      });
    } else {
      subRow.style.display = 'none';
    }

    // 5. 힌트 수준
    const hintEl = document.getElementById('hint-pills');
    const isAutoHint = state.mode === 'print' && (state.volume === 'master3' || state.volume === 'week5');
    document.getElementById('hint-auto-note').style.display = isAutoHint ? 'inline' : 'none';
    hintEl.innerHTML = [
      { id: 'high', label: '힌트 많음 (그림·가이드)' },
      { id: 'medium', label: '보통' },
      { id: 'none', label: '없음 (실전)' }
    ].map((h) => `
      <button type="button" class="opt-pill ${h.id === state.hint ? 'active' : ''}" ${isAutoHint ? 'disabled' : ''} data-hint="${h.id}">${h.label}</button>`).join('');
    hintEl.querySelectorAll('.opt-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.hint = btn.dataset.hint;
        renderAll(true);
      });
    });

    // 6. 문제 수
    const cntEl = document.getElementById('count-pills');
    cntEl.innerHTML = [6, 8, 10, 12].map((c) => `
      <button type="button" class="opt-pill ${c === state.count ? 'active' : ''}" data-cnt="${c}">${c}문제</button>`).join('');
    cntEl.querySelectorAll('.opt-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.count = Number(btn.dataset.cnt);
        renderAll(true);
      });
    });
  }

  function syncLessonDefaults() {
    const { lesson } = getSelected();
    if (!lesson) return;
    state.count = lesson.defaultCount || 8;
    state.subtype = lesson.defaultSubtype || (lesson.subtypes ? lesson.subtypes[0].id : null);
  }

  function renderWorkspace() {
    const { sem, unit, lesson } = getSelected();
    const printArea = document.getElementById('print-area');
    const tabletArea = document.getElementById('tablet-area');
    document.body.classList.toggle('bw-mode', !state.colorMode);

    if (state.mode === 'print') {
      printArea.style.display = 'flex';
      tabletArea.style.display = 'none';
      TokTok.renderPrint(printArea, currentPages, {
        sem, unit, lesson,
        school: state.school,
        student: state.student,
        showExample: state.showExample,
        includeAnswerKey: state.includeAnswerKey
      });
    } else {
      printArea.style.display = 'none';
      tabletArea.style.display = 'block';
      TokTok.renderTablet(tabletArea, currentPages[0].problems, { sem, unit, lesson }, () => {
        renderAll(true);
        showToast('새로운 문제를 만들었어요!');
      });
    }
  }

  function renderAll(regenerate) {
    renderSelectors();
    if (regenerate || !currentPages.length) {
      currentPages = buildPages();
    }
    renderWorkspace();
  }

  function updateBrandBadge() {
    const badge = document.querySelector('.brand-badge');
    if (!badge) return;
    const total = TokTok.semesters.reduce((sum, s) => {
      return sum + (s.units || []).reduce((uSum, u) => uSum + (u.lessons ? u.lessons.length : 0), 0);
    }, 0);
    if (total > 0) badge.textContent = `1·2학년 총 ${total}차시`;
  }

  function init() {
    updateBrandBadge();
    // 모드 전환
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderAll(true);
      });
    });

    // 출력 분량
    const selVol = document.getElementById('sel-volume');
    selVol.addEventListener('change', () => {
      state.volume = selVol.value;
      renderAll(true);
    });

    // 학교 / 이름
    const inpSchool = document.getElementById('inp-school');
    const inpStudent = document.getElementById('inp-student');
    inpSchool.addEventListener('input', () => { state.school = inpSchool.value; renderWorkspace(); });
    inpStudent.addEventListener('input', () => { state.student = inpStudent.value; renderWorkspace(); });

    // 체크박스
    const chkColor = document.getElementById('chk-color');
    const chkEx = document.getElementById('chk-example');
    const chkAns = document.getElementById('chk-ans');
    chkColor.addEventListener('change', () => { state.colorMode = chkColor.checked; renderWorkspace(); });
    chkEx.addEventListener('change', () => { state.showExample = chkEx.checked; renderWorkspace(); });
    chkAns.addEventListener('change', () => { state.includeAnswerKey = chkAns.checked; renderWorkspace(); });

    // 버튼
    document.getElementById('btn-regen').addEventListener('click', () => {
      renderAll(true);
      showToast('새 문제로 바꿨어요!');
    });
    document.getElementById('btn-print').addEventListener('click', () => {
      if (state.mode !== 'print') {
        state.mode = 'print';
        document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === 'print'));
        renderAll(false);
      }
      window.print();
    });

    renderAll(true);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
