(function () {
  'use strict';
  const TokTok = window.TokTok;
  const U = TokTok.utils;

  const HINT_LABELS = { high: '힌트 많음', medium: '힌트 보통', none: '힌트 없음' };

  TokTok.renderPrint = function (container, pages, ctx) {
    const { sem, unit, lesson, school, student, showExample, includeAnswerKey } = ctx;
    const htmlParts = [];

    pages.forEach((pg, pageIdx) => {
      const pageTag = pages.length > 1 ? `${pageIdx + 1}/${pages.length}장 · ${HINT_LABELS[pg.hint]}` : HINT_LABELS[pg.hint];
      const exampleHtml = showExample && lesson.example ? `
        <div class="ws-example">
          <span class="ws-ex-tag">보기</span>
          <div class="ws-ex-body">
            <div class="ws-ex-side">${lesson.example.left()}</div>
            <div class="ws-ex-arrow">➜</div>
            <div class="ws-ex-side">${lesson.example.right()}</div>
          </div>
        </div>` : '';

      const cardsHtml = pg.problems.map((p, i) => `
        <div class="ws-card">
          <div class="ws-q-num">${U.circledNum(i + 1)}</div>
          <div class="ws-q-body">${p.printHtml(false)}</div>
        </div>`).join('');

      htmlParts.push(`
        <article class="worksheet-page" style="--u-color:${unit.color}; --u-soft:${unit.soft};">
          <header class="ws-header">
            <div class="ws-brand-row">
              <span class="ws-sem-badge">${sem.label} · 똑똑! 수학탐험대 계열</span>
              <span class="ws-unit-title">${unit.no}단원 ${unit.title}</span>
              <span class="ws-meta-right">${school || ''}</span>
            </div>
            <div class="ws-lesson-banner">
              <div class="ws-lesson-no">${lesson.no}</div>
              <h2 class="ws-lesson-title">${lesson.title}</h2>
              <span class="ws-page-tag">${pageTag}</span>
            </div>
            <div class="ws-info-row">
              <p class="ws-guide">※ ${lesson.guide}</p>
              <div class="ws-date-name">
                <span>____월 ____일</span>
                <span>이름: <b>${student || '________'}</b></span>
              </div>
            </div>
          </header>

          ${exampleHtml}

          <div class="ws-grid cols-${lesson.cols || 2} count-${pg.problems.length}">
            ${cardsHtml}
          </div>

          <footer class="ws-footer">
            <span>${sem.label} · ${unit.no}단원 ${unit.title} · ${lesson.no}차시</span>
            <span>똑똑수학탐험대 계열성 무한 학습지</span>
          </footer>
        </article>`);
    });

    if (includeAnswerKey) {
      const ansSections = pages.map((pg, pageIdx) => {
        const items = pg.problems.map((p, i) => {
          const ansText = p.acceptAnySplitOf
            ? `합이 ${p.acceptAnySplitOf} (예: ${p.answers.join(', ')})`
            : (p.answerDisplay || p.answers.join(' / '));
          return `<div class="ak-item"><span class="ak-no">${U.circledNum(i + 1)}</span><span class="ak-val">${ansText}</span></div>`;
        }).join('');
        return `
          <div class="ak-block">
            <div class="ak-block-title">${pages.length > 1 ? `${pageIdx + 1}장 (${HINT_LABELS[pg.hint]})` : '정답'}</div>
            <div class="ak-grid">${items}</div>
          </div>`;
      }).join('');

      htmlParts.push(`
        <article class="worksheet-page is-answer-sheet" style="--u-color:${unit.color}; --u-soft:${unit.soft};">
          <header class="ws-header">
            <div class="ws-brand-row">
              <span class="ws-sem-badge">교사용 정답지</span>
              <span class="ws-unit-title">${sem.label} · ${unit.no}단원 ${unit.title}</span>
              <span class="ws-meta-right">${school || ''}</span>
            </div>
            <div class="ws-lesson-banner">
              <div class="ws-lesson-no">정답</div>
              <h2 class="ws-lesson-title">${lesson.no}차시. ${lesson.title}</h2>
            </div>
          </header>
          <div class="ak-body">${ansSections}</div>
        </article>`);
    }

    container.innerHTML = htmlParts.join('');
  };
})();
