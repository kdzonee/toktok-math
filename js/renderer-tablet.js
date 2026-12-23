(function () {
  'use strict';
  const TokTok = window.TokTok;
  const U = TokTok.utils;

  TokTok.renderTablet = function (container, problems, ctx, onRegen) {
    const { sem, unit, lesson } = ctx;
    const userState = problems.map((p) => ({
      vals: p.answers.map(() => ''),
      status: 'idle' // idle | correct | wrong
    }));

    let activeCard = 0;
    let activeSlot = 0;

    function isCorrect(idx) {
      const p = problems[idx];
      const vals = userState[idx].vals.map((v) => String(v).trim());
      if (vals.some((v) => v === '')) return null;
      if (p.acceptAnySplitOf) {
        const a = parseInt(vals[0], 10);
        const b = parseInt(vals[1], 10);
        return !isNaN(a) && !isNaN(b) && a >= 1 && b >= 1 && a + b === p.acceptAnySplitOf;
      }
      return p.answers.every((ans, i) => vals[i] === String(ans));
    }

    function checkCard(idx) {
      const res = isCorrect(idx);
      if (res === null) {
        userState[idx].status = 'idle';
        return;
      }
      userState[idx].status = res ? 'correct' : 'wrong';
    }

    function moveNextEmpty() {
      for (let i = activeCard; i < problems.length; i++) {
        for (let s = (i === activeCard ? activeSlot + 1 : 0); s < problems[i].answers.length; s++) {
          if (userState[i].status !== 'correct') {
            activeCard = i;
            activeSlot = s;
            return;
          }
        }
      }
      for (let i = 0; i < problems.length; i++) {
        if (userState[i].status !== 'correct') {
          activeCard = i;
          activeSlot = 0;
          return;
        }
      }
    }

    function render() {
      const solvedCount = userState.filter((u) => u.status === 'correct').length;
      const pct = Math.round((solvedCount / problems.length) * 100);
      const allDone = solvedCount === problems.length;

      const rewardHtml = allDone ? `
        <div class="tb-reward">
          <div>🎉 모두 맞혔어요! (${solvedCount}/${problems.length}) 참 잘했어요!</div>
          <button type="button" class="tb-btn-regen" id="tb-regen-btn">🔄 새 문제 도전하기</button>
        </div>` : '';

      const cardsHtml = problems.map((p, idx) => {
        const st = userState[idx];
        const cls = ['tb-card', st.status === 'correct' ? 'is-correct' : '', st.status === 'wrong' ? 'is-wrong' : '', idx === activeCard ? 'is-active' : ''].filter(Boolean).join(' ');

        let inputHtml = '';
        if (p.choices && p.choices.length) {
          inputHtml = `<div class="tb-choices">${p.choices.map((ch) => {
            const sel = st.vals[0] === ch ? 'is-selected' : '';
            return `<button type="button" class="tb-choice-btn ${sel}" data-card="${idx}" data-choice="${ch}">${ch}</button>`;
          }).join('')}</div>`;
        } else {
          inputHtml = `<div class="tb-inputs">${p.answers.map((_, sIdx) => {
            const lbl = p.inputLabels && p.inputLabels[sIdx] ? `<span class="tb-in-lbl">${p.inputLabels[sIdx]}</span>` : '';
            const focusCls = idx === activeCard && sIdx === activeSlot ? 'is-focus' : '';
            return `
              <label class="tb-in-wrap">
                ${lbl}
                <input type="text" inputmode="numeric" readonly class="tb-input ${focusCls}" data-card="${idx}" data-slot="${sIdx}" value="${st.vals[sIdx]}" placeholder="?">
              </label>`;
          }).join('')}</div>`;
        }

        const badge = st.status === 'correct' ? '<span class="tb-badge ok">정답!</span>'
          : st.status === 'wrong' ? '<span class="tb-badge no">다시 해봐요</span>' : '';

        return `
          <div class="${cls}" data-card-box="${idx}">
            <div class="tb-card-head">
              <span class="tb-num">${U.circledNum(idx + 1)}</span>
              ${badge}
            </div>
            <div class="tb-prompt">${p.tabletPromptHtml || p.printHtml(false)}</div>
            ${inputHtml}
          </div>`;
      }).join('');

      const curP = problems[activeCard];
      const showNumpad = curP && !(curP.choices && curP.choices.length);

      container.innerHTML = `
        <div class="tb-header" style="--u-color:${unit.color}; --u-soft:${unit.soft};">
          <div>
            <div class="tb-title">${sem.label} · ${unit.no}단원 ${unit.title} · ${lesson.no}차시</div>
            <div class="tb-sub">${lesson.title} — ${lesson.guide}</div>
          </div>
          <div class="tb-progress-wrap">
            <div class="tb-prog-text">맞힌 문제 <b>${solvedCount}</b> / ${problems.length}</div>
            <div class="tb-prog-bar"><div class="tb-prog-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
        ${rewardHtml}
        <div class="tb-grid">${cardsHtml}</div>
        ${showNumpad ? `
          <div class="numpad-dock" id="tb-numpad">
            ${[1,2,3,4,5,6,7,8,9,0].map((d) => `<button type="button" class="np-key" data-digit="${d}">${d}</button>`).join('')}
            <button type="button" class="np-key del" data-act="del">지우기</button>
            <button type="button" class="np-key check" data-act="check">확인 ✓</button>
          </div>` : ''}
      `;

      // Bind events
      container.querySelectorAll('.tb-input').forEach((el) => {
        el.addEventListener('click', () => {
          activeCard = Number(el.dataset.card);
          activeSlot = Number(el.dataset.slot);
          render();
        });
      });

      container.querySelectorAll('.tb-choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const c = Number(btn.dataset.card);
          activeCard = c;
          activeSlot = 0;
          userState[c].vals[0] = btn.dataset.choice;
          checkCard(c);
          if (userState[c].status === 'correct') moveNextEmpty();
          render();
        });
      });

      const regenBtn = container.querySelector('#tb-regen-btn');
      if (regenBtn) regenBtn.addEventListener('click', onRegen);

      const dock = container.querySelector('#tb-numpad');
      if (dock) {
        dock.querySelectorAll('[data-digit]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const cur = userState[activeCard].vals[activeSlot] || '';
            const maxLen = Math.max(4, String(problems[activeCard].answers[activeSlot] || '').length);
            if (cur.length >= maxLen) return;
            userState[activeCard].vals[activeSlot] = cur + btn.dataset.digit;
            userState[activeCard].status = 'idle';
            // 자동 채점: 예상 자릿수에 도달했고 단일 슬롯이면 즉시 확인
            const p = problems[activeCard];
            if (!p.acceptAnySplitOf && p.answers.length === 1 && userState[activeCard].vals[0].length === String(p.answers[0]).length) {
              checkCard(activeCard);
              if (userState[activeCard].status === 'correct') moveNextEmpty();
            }
            render();
          });
        });
        const delBtn = dock.querySelector('[data-act="del"]');
        if (delBtn) {
          delBtn.addEventListener('click', () => {
            const cur = userState[activeCard].vals[activeSlot] || '';
            userState[activeCard].vals[activeSlot] = cur.slice(0, -1);
            userState[activeCard].status = 'idle';
            render();
          });
        }
        const chkBtn = dock.querySelector('[data-act="check"]');
        if (chkBtn) {
          chkBtn.addEventListener('click', () => {
            checkCard(activeCard);
            if (userState[activeCard].status === 'correct') moveNextEmpty();
            render();
          });
        }
      }
    }

    render();
  };
})();
