(function () {
  'use strict';
  const TokTok = window.TokTok;
  const U = TokTok.utils;
  const V = TokTok.visual;

  /* ================= 1단원: 세 자리 수 (6차시) ================= */
  const unit1Lessons = [
    {
      id: '2-1-u1-l1',
      no: 1,
      title: '백을 알아볼까요',
      guide: '수 모형이나 문장을 보고 100이 되는 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">90보다 10만큼 더 큰 수 → ${V.blank('?', false, 'sm')}</div>`,
        right: () => `<div class="p-text-q">90보다 10만큼 더 큰 수 → <span class="tt-ans-pill">100</span></div>`
      },
      generate(count, opts) {
        const templates = [
          { key: '90-10', text: (s) => `90보다 10만큼 더 큰 수는 ${V.blank(100, s, 'wide')}입니다.`, tq: '90보다 10만큼 더 큰 수는?', ans: 100 },
          { key: '99-1', text: (s) => `99보다 1만큼 더 큰 수는 ${V.blank(100, s, 'wide')}입니다.`, tq: '99보다 1만큼 더 큰 수는?', ans: 100 },
          { key: '10x10', text: (s) => `10이 10개이면 ${V.blank(100, s, 'wide')}입니다.`, tq: '10이 10개이면 얼마일까요?', ans: 100 },
          { key: '100-10s', text: (s) => `100은 10이 ${V.blank(10, s)}개입니다.`, tq: '100은 10이 몇 개인가요?', ans: 10 },
          { key: '90-need', text: (s) => `90 + ${V.blank(10, s)} = 100`, tq: '90에 얼마를 더하면 100일까요?', ans: 10 },
          { key: '99-need', text: (s) => `99 + ${V.blank(1, s)} = 100`, tq: '99에 얼마를 더하면 100일까요?', ans: 1 },
          { key: '80-need', text: (s) => `80 + ${V.blank(20, s)} = 100`, tq: '80에 얼마를 더하면 100일까요?', ans: 20 },
          { key: '70-need', text: (s) => `70 + ${V.blank(30, s)} = 100`, tq: '70에 얼마를 더하면 100일까요?', ans: 30 },
          { key: '60-need', text: (s) => `60 + ${V.blank(40, s)} = 100`, tq: '60에 얼마를 더하면 100일까요?', ans: 40 },
          { key: '50-need', text: (s) => `50 + ${V.blank(50, s)} = 100`, tq: '50에 얼마를 더하면 100일까요?', ans: 50 },
          { key: 'model-10t', visual: () => V.baseTenFull(0, 0, 10, 0, { compact: true }), text: (s) => `수 모형 → ${V.blank(100, s, 'wide')}`, tq: '십 모형 10개는 얼마인가요?', ans: 100 },
          { key: 'model-1h', visual: () => V.baseTenFull(0, 1, 0, 0, { compact: true }), text: (s) => `백 모형 1개 → ${V.blank(100, s, 'wide')}`, tq: '백 모형 1개는 얼마인가요?', ans: 100 }
        ];
        const picked = U.shuffle(templates);
        return U.unique(count, (idx) => {
          const item = picked[idx % picked.length];
          const showVisual = item.visual && opts.hint !== 'none';
          const vis = showVisual ? item.visual() : '';
          return {
            key: `${item.key}-${idx}`,
            answers: [String(item.ans)],
            printHtml: (showAns) => `<div class="p-col-center">${vis}<div class="p-text-q">${item.text(showAns)}</div></div>`,
            tabletPromptHtml: `${item.visual ? item.visual() : ''}<div class="tb-q-text is-lg">${item.tq}</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u1-l2',
      no: 2,
      title: '몇 백을 알아볼까요',
      guide: '백 모형이나 100원 동전을 세어 알맞은 수(몇 백)를 빈칸에 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.baseTenFull(0, 3, 0, 0, { compact: true })} <span class="ex-arr">→</span> ${V.blank('?', false, 'sm')}</div>`,
        right: () => `<div class="ex-inline">${V.baseTenFull(0, 3, 0, 0, { compact: true })} <span class="ex-arr">→</span> <span class="tt-ans-pill">300</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const h = U.randInt(2, 9);
          const n = h * 100;
          const variant = opts.hint === 'none' ? idx % 3 : idx % 2;
          if (variant === 0) {
            return {
              key: `m-${h}-${idx}`,
              answers: [String(n)],
              printHtml: (showAns) => `<div class="p-row-between">${V.baseTenFull(0, h, 0, 0, { compact: true })}<div class="p-eq-side">→ ${V.blank(n, showAns, 'wide')}</div></div>`,
              tabletPromptHtml: `${V.baseTenFull(0, h, 0, 0, { compact: true })}<div class="tb-q-text">백 모형이 ${h}개이면 얼마인가요?</div>`
            };
          }
          if (variant === 1) {
            return {
              key: `c-${h}-${idx}`,
              answers: [String(n)],
              printHtml: (showAns) => `<div class="p-row-between">${V.coins(h, 0, 0, { compact: true })}<div class="p-eq-side">${V.blank(n, showAns, 'wide')}원</div></div>`,
              tabletPromptHtml: `${V.coins(h, 0, 0)}<div class="tb-q-text">100원 동전이 모두 얼마인가요?</div>`
            };
          }
          return {
            key: `t-${h}-${idx}`,
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-text-q">100이 <b>${h}</b>개이면 ${V.blank(n, showAns, 'wide')}</div>`,
            tabletPromptHtml: `<div class="p-text-q is-lg">100이 <b>${h}</b>개이면 얼마인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u1-l3',
      no: 3,
      title: '세 자리 수를 알아볼까요',
      guide: '수 모형이나 동전을 세어 세 자리 수를 빈칸에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.baseTenFull(0, 2, 3, 4, { compact: true })} <span class="ex-arr">→</span> ${V.blank('?', false, 'sm')}</div>`,
        right: () => `<div class="ex-inline">${V.baseTenFull(0, 2, 3, 4, { compact: true })} <span class="ex-arr">→</span> <span class="tt-ans-pill">234</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const h = U.randInt(1, 6);
          const t = idx % 5 === 1 ? 0 : U.randInt(1, 7);
          const o = idx % 5 === 2 ? 0 : U.randInt(1, 7);
          const n = h * 100 + t * 10 + o;
          const variant = idx % 3;
          if (variant === 0) {
            return {
              key: `tr-${n}`,
              answers: [String(n)],
              printHtml: (showAns) => `
                <div class="p-col-center">
                  ${V.baseTenFull(0, h, t, o, { trays: 3, compact: true })}
                  <div class="p-eq-side">→ ${V.blank(n, showAns, 'wide')} <span class="mini-sub">(${showAns ? U.koRead(n) : '읽기: ________'})</span></div>
                </div>`,
              tabletPromptHtml: `${V.baseTenFull(0, h, t, o, { trays: 3, compact: true })}<div class="tb-q-text">수 모형이 나타내는 세 자리 수는?</div>`
            };
          }
          if (variant === 1) {
            return {
              key: `co-${n}`,
              answers: [String(n)],
              printHtml: (showAns) => `<div class="p-col-center">${V.coins(h, t, o, { compact: true })}<div class="p-eq-side">모두 ${V.blank(n, showAns, 'wide')}원</div></div>`,
              tabletPromptHtml: `${V.coins(h, t, o)}<div class="tb-q-text">동전이 모두 얼마인가요?</div>`
            };
          }
          const hintTxt = opts.hint === 'high' ? `<div class="p-step-hint">${h * 100} + ${t * 10} + ${o}</div>` : '';
          return {
            key: `tx-${n}`,
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-col-center"><div class="p-text-q">100이 <b>${h}</b>, 10이 <b>${t}</b>, 1이 <b>${o}</b> → ${V.blank(n, showAns, 'wide')}</div>${hintTxt}</div>`,
            tabletPromptHtml: `<div class="p-text-q is-lg">100이 <b>${h}</b>개, 10이 <b>${t}</b>개, 1이 <b>${o}</b>개인 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u1-l4',
      no: 4,
      title: '각 자리의 숫자는 얼마를 나타낼까요',
      guide: '각 자리의 숫자가 실제로 얼마를 나타내는지 빈칸에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'place_val', label: '자리의 값 쓰기' },
        { id: 'expand', label: '합으로 나타내기 (전개식)' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="p-text-q"><b>243</b>에서 4는 십의 자리 → ${V.blank('?', false, 'sm')}</div>`,
        right: () => `<div class="p-text-q"><b>243</b>에서 4는 십의 자리 → <span class="tt-ans-pill">40</span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const h = U.randInt(1, 5);
          const t = U.randInt(1, 6);
          const o = U.randInt(1, 6);
          const n = h * 100 + t * 10 + o;
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'place_val' : 'expand') : sub;
          const showModel = opts.hint === 'high';

          if (mode === 'place_val') {
            const place = idx % 3; // 0:백, 1:십, 2:일
            const digit = place === 0 ? h : place === 1 ? t : o;
            const pName = place === 0 ? '백' : place === 1 ? '십' : '일';
            const val = place === 0 ? h * 100 : place === 1 ? t * 10 : o;
            return {
              key: `pv-${n}-${place}`,
              answers: [String(val)],
              printHtml: (showAns) => `
                <div class="p-col-center">
                  ${showModel ? V.baseTenFull(0, h, t, o, { compact: true }) : ''}
                  <div class="p-text-q"><b class="p-big-num">${n}</b>에서 <b>${digit}</b>는 ${pName}의 자리 숫자이고, ${V.blank(val, showAns, 'wide')}을 나타냅니다.</div>
                </div>`,
              tabletPromptHtml: `${showModel ? V.baseTenFull(0, h, t, o, { compact: true }) : ''}<div class="p-text-q is-lg"><b>${n}</b>에서 <b>${digit}</b>(${pName}의 자리)는 얼마를 나타낼까요?</div>`
            };
          }
          // expand
          return {
            key: `ex-${n}`,
            answers: [String(h * 100), String(t * 10), String(o)],
            inputLabels: ['백의 자리', '십의 자리', '일의 자리'],
            answerDisplay: `${h * 100} + ${t * 10} + ${o}`,
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${showModel ? V.baseTenFull(0, h, t, o, { compact: true }) : ''}
                <div class="p-eq-line is-sm"><b>${n}</b> = ${V.blank(h * 100, showAns, 'wide')} + ${V.blank(t * 10, showAns, 'sm')} + ${V.blank(o, showAns, 'sm')}</div>
              </div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg"><b>${n}</b> = ? + ? + ?</div><div class="tb-q-text">각 자리 숫자가 나타내는 값을 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u1-l5',
      no: 5,
      title: '뛰어 세어 볼까요',
      guide: '얼마씩 뛰어 세었는지 규칙을 찾아 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      subtypes: [
        { id: 'by100', label: '100씩 뛰어 세기' },
        { id: 'by10', label: '10씩 뛰어 세기' },
        { id: 'by1', label: '1씩 뛰어 세기' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="tt-seq is-wide"><span class="seq-c">146</span><span class="seq-c">246</span><span class="seq-c is-blank">?</span><span class="seq-c">446</span></div>`,
        right: () => `<div class="tt-seq is-wide"><span class="seq-c">146</span><span class="seq-c">246</span><span class="seq-c is-ans">346</span><span class="seq-c">446</span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const step = sub === 'by100' ? 100 : sub === 'by10' ? 10 : sub === 'by1' ? 1 : [100, 10, 1][idx % 3];
          const maxStart = 999 - step * 3;
          const start = U.randInt(101, Math.min(maxStart, 650));
          const seq = [start, start + step, start + step * 2, start + step * 3];
          const blankIdx = U.randInt(1, 3);
          const ans = seq[blankIdx];
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">${step}씩 커져요</div>` : '';
          const render = (showAns) => `<div class="tt-seq is-wide">${seq.map((v, i) =>
            i === blankIdx
              ? `<span class="seq-c ${showAns ? 'is-ans' : 'is-blank'}">${showAns ? ans : ''}</span>`
              : `<span class="seq-c">${v}</span>`
          ).join('')}</div>`;
          return {
            key: `${step}-${start}-${blankIdx}`,
            answers: [String(ans)],
            printHtml: (showAns) => `<div class="p-col-center">${render(showAns)}${hint}</div>`,
            tabletPromptHtml: `${render(false)}${hint}<div class="tb-q-text">빈칸에 알맞은 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u1-l6',
      no: 6,
      title: '수의 크기를 비교해 볼까요',
      guide: '두 수의 크기를 비교하여 ○ 안에 > 또는 < 를 알맞게 써 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-cmp"><span>431</span><span class="cmp-o">○</span><span>413</span></div>`,
        right: () => `<div class="p-cmp"><span>431</span><span class="cmp-o is-ans">&gt;</span><span>413</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const sameH = idx % 3 === 1;
          const sameHT = idx % 3 === 2;
          const h1 = U.randInt(1, 9);
          const t1 = U.randInt(0, 9);
          const o1 = U.randInt(0, 9);
          let h2 = sameH || sameHT ? h1 : U.randInt(1, 9);
          let t2 = sameHT ? t1 : U.randInt(0, 9);
          let o2 = U.randInt(0, 9);
          let a = h1 * 100 + t1 * 10 + o1;
          let b = h2 * 100 + t2 * 10 + o2;
          while (a === b) {
            b = Math.min(999, Math.max(100, b + (U.randInt(0, 1) ? 1 : -1) * (sameHT ? 1 : sameH ? 10 : 100)));
          }
          const ans = a > b ? '>' : '<';
          const digits = (n) => [Math.floor(n / 100), Math.floor((n % 100) / 10), n % 10];
          const [ah, at, ao] = digits(a);
          const [bh, bt, bo] = digits(b);
          const cmpTable = opts.hint === 'high' ? `
            <table class="tt-cmp-tbl">
              <tr><th>백</th><th>십</th><th>일</th><th class="sep"></th><th>백</th><th>십</th><th>일</th></tr>
              <tr><td>${ah}</td><td>${at}</td><td>${ao}</td><td class="sep">vs</td><td>${bh}</td><td>${bt}</td><td>${bo}</td></tr>
            </table>` : '';
          return {
            key: `${a}-${b}`,
            answers: [ans],
            choices: ['>', '<'],
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o ${showAns ? 'is-ans' : ''}">${showAns ? ans : ''}</span><span class="cmp-n">${b}</span></div>
                ${cmpTable}
              </div>`,
            tabletPromptHtml: `<div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o">?</span><span class="cmp-n">${b}</span></div>${cmpTable}<div class="tb-q-text">알맞은 기호를 고르세요.</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 3단원: 덧셈과 뺄셈 (10차시) ================= */
  const unit3Lessons = [
    {
      id: '2-1-u3-l1',
      no: 1,
      title: '덧셈을 하는 여러 가지 방법을 알아볼까요(1)',
      guide: '일의 자리에서 받아올림이 있는 덧셈을 해 보세요. (낱개 10개는 십 모형 1개로 바꿔요)',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.verticalCalc(14, 8, '+', 22, false)}</div>`,
        right: () => `<div class="ex-inline">${V.verticalCalc(14, 8, '+', 22, true)}</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const t = U.randInt(1, 8);
          const o1 = U.randInt(2, 9);
          const o2 = U.randInt(10 - o1, 9);
          const flip = idx % 3 === 2;
          const a = flip ? o2 : t * 10 + o1;
          const b = flip ? t * 10 + o1 : o2;
          const ans = a + b;
          const showModel = opts.hint === 'high';
          const guide = opts.hint === 'medium' ? 'carry' : undefined;
          const isHoriz = opts.hint === 'none' && idx % 3 === 1;
          return {
            key: `${a}+${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => isHoriz
              ? `<div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(ans, showAns, 'wide')}</div>`
              : `<div class="p-row-between">${showModel ? V.baseTenAdd(a, b) : ''}${V.verticalCalc(a, b, '+', ans, showAns, { carryGuide: guide })}</div>`,
            tabletPromptHtml: `${showModel ? V.baseTenAdd(a, b) : ''}<div class="p-eq-line is-lg">${a} <span class="op-plus">+</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l2',
      no: 2,
      title: '덧셈을 하는 여러 가지 방법을 알아볼까요(2)',
      guide: '받아올림이 있는 두 자리 수 덧셈을 계산해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.verticalCalc(28, 17, '+', 45, false)}</div>`,
        right: () => `<div class="ex-inline">${V.verticalCalc(28, 17, '+', 45, true)}</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const t1 = U.randInt(1, 5);
          const t2 = U.randInt(1, 8 - t1); // t1+t2+1 <= 9 -> 합 < 100
          const o1 = U.randInt(2, 9);
          const o2 = U.randInt(10 - o1, 9);
          const a = t1 * 10 + o1;
          const b = t2 * 10 + o2;
          const ans = a + b;
          const showModel = opts.hint === 'high';
          const guide = opts.hint === 'medium' ? 'carry' : undefined;
          const isHoriz = opts.hint === 'none' && idx % 3 === 1;
          return {
            key: `${a}+${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => isHoriz
              ? `<div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(ans, showAns, 'wide')}</div>`
              : `<div class="p-row-between">${showModel ? V.baseTenAdd(a, b) : ''}${V.verticalCalc(a, b, '+', ans, showAns, { carryGuide: guide })}</div>`,
            tabletPromptHtml: `${showModel ? V.baseTenAdd(a, b) : ''}<div class="p-eq-line is-lg">${a} <span class="op-plus">+</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l3',
      no: 3,
      title: '덧셈을 해 볼까요',
      guide: '십의 자리에서 받아올림이 있는 덧셈(합 100 이상)을 계산해 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.verticalCalc(64, 61, '+', 125, false)}</div>`,
        right: () => `<div class="ex-inline">${V.verticalCalc(64, 61, '+', 125, true)}</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const t1 = U.randInt(3, 9);
          const t2 = U.randInt(Math.max(2, 10 - t1), 9);
          const o1 = U.randInt(1, 9);
          const o2 = U.randInt(1, Math.max(1, 9 - o1));
          const a = t1 * 10 + o1;
          const b = t2 * 10 + o2;
          const ans = a + b;
          const guide = opts.hint === 'high' ? 'carry' : undefined;
          const isHoriz = opts.hint === 'none' && idx % 3 === 1;
          return {
            key: `${a}+${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => isHoriz
              ? `<div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(ans, showAns, 'wide')}</div>`
              : `<div class="p-col-center">${V.verticalCalc(a, b, '+', ans, showAns, { carryGuide: guide })}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} <span class="op-plus">+</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l4',
      no: 4,
      title: '뺄셈을 하는 여러 가지 방법을 알아볼까요(1)',
      guide: '받아내림이 있는 뺄셈(몇십몇 − 몇)을 해 보세요. (십 모형 1개를 10으로 바꿔요)',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.verticalCalc(51, 9, '−', 42, false)}</div>`,
        right: () => `<div class="ex-inline">${V.verticalCalc(51, 9, '−', 42, true)}</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const t = U.randInt(2, 9);
          const o1 = U.randInt(1, 7);
          const o2 = U.randInt(o1 + 1, 9);
          const a = t * 10 + o1;
          const b = o2;
          const ans = a - b;
          const showModel = opts.hint === 'high' && t <= 6;
          const guide = opts.hint === 'medium' ? 'borrow' : undefined;
          const isHoriz = opts.hint === 'none' && idx % 3 === 1;
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => isHoriz
              ? `<div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns, 'wide')}</div>`
              : `<div class="p-row-between">${showModel ? V.baseTenSub(a, b, { compact: true }) : ''}${V.verticalCalc(a, b, '−', ans, showAns, { carryGuide: guide })}</div>`,
            tabletPromptHtml: `${showModel ? V.baseTenSub(a, b, { compact: true }) : ''}<div class="p-eq-line is-lg">${a} <span class="op-minus">−</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l5',
      no: 5,
      title: '뺄셈을 하는 여러 가지 방법을 알아볼까요(2)',
      guide: '받아내림이 있는 뺄셈(몇십 − 몇십몇)을 계산해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.verticalCalc(30, 25, '−', 5, false)}</div>`,
        right: () => `<div class="ex-inline">${V.verticalCalc(30, 25, '−', 5, true)}</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const t1 = U.randInt(3, 9);
          const t2 = U.randInt(1, t1 - 1);
          const o2 = U.randInt(1, 9);
          const a = t1 * 10;
          const b = t2 * 10 + o2;
          const ans = a - b;
          const showModel = opts.hint === 'high' && t1 <= 6;
          const guide = opts.hint === 'medium' ? 'borrow' : undefined;
          const isHoriz = opts.hint === 'none' && idx % 3 === 1;
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => isHoriz
              ? `<div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns, 'wide')}</div>`
              : `<div class="p-row-between">${showModel ? V.baseTenSub(a, b, { compact: true }) : ''}${V.verticalCalc(a, b, '−', ans, showAns, { carryGuide: guide })}</div>`,
            tabletPromptHtml: `${showModel ? V.baseTenSub(a, b, { compact: true }) : ''}<div class="p-eq-line is-lg">${a} <span class="op-minus">−</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l6',
      no: 6,
      title: '뺄셈을 해 볼까요',
      guide: '받아내림이 있는 두 자리 수 뺄셈을 계산해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.verticalCalc(42, 17, '−', 25, false)}</div>`,
        right: () => `<div class="ex-inline">${V.verticalCalc(42, 17, '−', 25, true)}</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const t1 = U.randInt(3, 9);
          const t2 = U.randInt(1, t1 - 1);
          const o1 = U.randInt(1, 7);
          const o2 = U.randInt(o1 + 1, 9);
          const a = t1 * 10 + o1;
          const b = t2 * 10 + o2;
          const ans = a - b;
          const showModel = opts.hint === 'high' && t1 <= 6;
          const guide = opts.hint === 'medium' ? 'borrow' : undefined;
          const isHoriz = opts.hint === 'none' && idx % 3 === 1;
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => isHoriz
              ? `<div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns, 'wide')}</div>`
              : `<div class="p-row-between">${showModel ? V.baseTenSub(a, b, { compact: true }) : ''}${V.verticalCalc(a, b, '−', ans, showAns, { carryGuide: guide })}</div>`,
            tabletPromptHtml: `${showModel ? V.baseTenSub(a, b, { compact: true }) : ''}<div class="p-eq-line is-lg">${a} <span class="op-minus">−</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l7',
      no: 7,
      title: '세 수의 계산을 해 볼까요',
      guide: '앞에서부터 두 수씩 차례대로 계산하여 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => V.stepCalc(73, '+', 4, '−', 8, 69, false, { showSteps: false }),
        right: () => `<div class="p-eq-line"><u>73 + 4</u> − 8 = 77 − 8 = <b class="tt-ans-txt">69</b></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const mode = idx % 3; // 0: a+b-c, 1: a-b+c, 2: a+b+c
          let a, op1, b, op2, c, ans;
          if (mode === 0) {
            a = U.randInt(15, 75);
            b = U.randInt(3, 9);
            c = U.randInt(2, Math.min(9, a + b - 1));
            op1 = '+'; op2 = '−'; ans = a + b - c;
          } else if (mode === 1) {
            a = U.randInt(20, 80);
            b = U.randInt(3, 9);
            c = U.randInt(2, 9);
            op1 = '−'; op2 = '+'; ans = a - b + c;
          } else {
            a = U.randInt(12, 60);
            b = U.randInt(3, 9);
            c = U.randInt(2, 9);
            op1 = '+'; op2 = '+'; ans = a + b + c;
          }
          const showSteps = opts.hint !== 'none';
          return {
            key: `${a}${op1}${b}${op2}${c}`,
            answers: [String(ans)],
            printHtml: (showAns) => V.stepCalc(a, op1, b, op2, c, ans, showAns, { showSteps }),
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} <span class="${op1 === '+' ? 'op-plus' : 'op-minus'}">${op1}</span> ${b} <span class="${op2 === '+' ? 'op-plus' : 'op-minus'}">${op2}</span> ${c} = ?</div><div class="tb-q-text">앞에서부터 차례대로 계산해 보세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l8',
      no: 8,
      title: '덧셈과 뺄셈의 관계를 식으로 나타내 볼까요',
      guide: '덧셈식을 보고 두 가지 뺄셈식의 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-col-center">${V.twinTenFrame20(9, 8, { mode: 'rel' })}<div class="p-eq-line is-sm">9 + 8 = 17 → 17 − ? = 8</div></div>`,
        right: () => `<div class="p-col-center"><div class="p-eq-line is-sm">17 − <b class="tt-ans-txt">9</b> = 8 &nbsp;|&nbsp; 17 − <b class="tt-ans-txt">8</b> = 9</div></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const a = U.randInt(5, 9);
          const b = U.randInt(11 - a, 9);
          const c = a + b;
          const showVisual = opts.hint !== 'none';
          return {
            key: `${a}+${b}`,
            answers: [String(a), String(b)],
            inputLabels: ['첫째 □', '둘째 □'],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${showVisual ? V.twinTenFrame20(a, b, { mode: 'rel' }) : ''}
                <div class="p-rel-box">
                  <div class="p-rel-eq"><b>${a}</b> <span class="op-plus">+</span> <b>${b}</b> = <b>${c}</b></div>
                  <div class="p-rel-eq">${c} <span class="op-minus">−</span> ${V.blank(a, showAns, 'sm')} = ${b}</div>
                  <div class="p-rel-eq">${c} <span class="op-minus">−</span> ${V.blank(b, showAns, 'sm')} = ${a}</div>
                </div>
              </div>`,
            tabletPromptHtml: `${V.twinTenFrame20(a, b, { mode: 'rel' })}<div class="p-eq-line is-lg">${a} + ${b} = ${c}</div><div class="tb-q-text">${c} − □ = ${b}, &nbsp; ${c} − □ = ${a}</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l9',
      no: 9,
      title: '□가 사용된 덧셈식을 만들고 □의 값을 구해 볼까요',
      guide: '덧셈식의 □ 안에 알맞은 수를 써 보세요. (필요하면 ○를 더 그려 보세요)',
      defaultCount: 8,
      cols: 2,
      subtypes: [
        { id: 'under20', label: '10칸 수판 (합 11~18)' },
        { id: 'two_digit', label: '두 자리 식 (□ 구하기)' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="p-eq-line">9 + ${V.blank('?', false, 'sm')} = 14</div>`,
        right: () => `<div class="p-eq-line">9 + <span class="tt-ans-pill">5</span> = 14</div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'under20' : 'two_digit') : sub;
          if (mode === 'under20') {
            const a = U.randInt(5, 9);
            const x = U.randInt(11 - a, 9);
            const total = a + x;
            const showTf = opts.hint !== 'none';
            return {
              key: `u20-${a}-${x}`,
              answers: [String(x)],
              printHtml: (showAns) => `
                <div class="p-col-center">
                  ${showTf ? V.twinTenFrame20(a, x, { mode: 'add_blank', showDashed: opts.hint === 'high' }) : ''}
                  <div class="p-eq-line">${a} <span class="op-plus">+</span> ${V.blank(x, showAns)} = ${total}</div>
                </div>`,
              tabletPromptHtml: `${V.twinTenFrame20(a, x, { mode: 'add_blank', showDashed: opts.hint === 'high' })}<div class="p-eq-line is-lg">${a} + □ = ${total}</div>`
            };
          }
          const a = U.randInt(11, 45);
          const x = U.randInt(11, 45);
          const total = a + x;
          const blankFirst = idx % 3 === 1;
          const ans = blankFirst ? a : x;
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">${total} − ${blankFirst ? x : a} = □</div>` : '';
          return {
            key: `2d-${a}-${x}-${blankFirst}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-eq-line">${blankFirst ? V.blank(a, showAns, 'wide') : a} <span class="op-plus">+</span> ${blankFirst ? x : V.blank(x, showAns, 'wide')} = ${total}</div>
                ${hint}
              </div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${blankFirst ? '□' : a} + ${blankFirst ? x : '□'} = ${total}</div>${hint}`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u3-l10',
      no: 10,
      title: '□가 사용된 뺄셈식을 만들고 □의 값을 구해 볼까요',
      guide: '뺄셈식의 □ 안에 알맞은 수를 써 보세요. (필요하면 ●를 지워 보세요)',
      defaultCount: 8,
      cols: 2,
      subtypes: [
        { id: 'under20', label: '10칸 수판 (십몇 − □)' },
        { id: 'two_digit', label: '두 자리 식 (□ 구하기)' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="p-eq-line">14 − ${V.blank('?', false, 'sm')} = 7</div>`,
        right: () => `<div class="p-eq-line">14 − <span class="tt-ans-pill">7</span> = 7</div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'under20' : 'two_digit') : sub;
          if (mode === 'under20') {
            const total = U.randInt(11, 18);
            const x = U.randInt(2, 9);
            const rem = total - x;
            const showTf = opts.hint !== 'none';
            return {
              key: `s20-${total}-${x}`,
              answers: [String(x)],
              printHtml: (showAns) => `
                <div class="p-col-center">
                  ${showTf ? V.twinTenFrame20(total, 0, { mode: 'sub_blank', crossCount: opts.hint === 'high' ? x : 0 }) : ''}
                  <div class="p-eq-line">${total} <span class="op-minus">−</span> ${V.blank(x, showAns)} = ${rem}</div>
                </div>`,
              tabletPromptHtml: `${V.twinTenFrame20(total, 0, { mode: 'sub_blank', crossCount: opts.hint === 'high' ? x : 0 })}<div class="p-eq-line is-lg">${total} − □ = ${rem}</div>`
            };
          }
          const total = U.randInt(35, 89);
          const x = U.randInt(11, total - 12);
          const rem = total - x;
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">${total} − ${rem} = □</div>` : '';
          return {
            key: `s2d-${total}-${x}`,
            answers: [String(x)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-eq-line">${total} <span class="op-minus">−</span> ${V.blank(x, showAns, 'wide')} = ${rem}</div>
                ${hint}
              </div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${total} − □ = ${rem}</div>${hint}`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 6단원: 곱셈 (6차시) ================= */
  const unit6Lessons = [
    {
      id: '2-1-u6-l1',
      no: 1,
      title: '여러 가지 방법으로 세어 볼까요',
      guide: '그림을 보고 전체 개수와 두 가지 묶음 방법을 빈칸에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.bundleGroups(4, 3, { style: 'array', color: '#f97316', size: 11 })} <span class="ex-arr">→</span> <span class="ex-q">모두 12개</span></div>`,
        right: () => `<div class="ex-col"><div>4씩 <b>3</b>묶음 / 3씩 <b>4</b>묶음</div></div>`
      },
      generate(count) {
        const pairs = [
          [2, 3], [2, 4], [2, 5], [2, 6],
          [3, 4], [3, 5], [3, 6], [4, 5],
          [4, 2], [5, 2], [5, 3], [3, 2]
        ];
        const shuffled = U.shuffle(pairs);
        return U.unique(count, (idx) => {
          const [per, rows] = shuffled[idx % shuffled.length];
          const total = per * rows;
          return {
            key: `${per}x${rows}-${idx}`,
            answers: [String(total), String(rows), String(per)],
            inputLabels: ['모두(개)', `${per}씩 묶음`, `${rows}씩 묶음`],
            answerDisplay: `${total}개, ${rows}묶음, ${per}묶음`,
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${V.bundleGroups(per, rows, { style: 'array', colors: ['#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#8b5cf6'], size: 12 })}
                <div class="p-multi-lines">
                  <div>모두 ${V.blank(total, showAns, 'sm')}개</div>
                  <div>${per}씩 ${V.blank(rows, showAns, 'sm')}묶음</div>
                  <div>${rows}씩 ${V.blank(per, showAns, 'sm')}묶음</div>
                </div>
              </div>`,
            tabletPromptHtml: `${V.bundleGroups(per, rows, { style: 'array', colors: ['#ef4444', '#f59e0b', '#10b981', '#0ea5e9'], size: 16 })}<div class="tb-q-text">모두 몇 개, ${per}씩 몇 묶음, ${rows}씩 몇 묶음인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u6-l2',
      no: 2,
      title: '묶어 세어 볼까요',
      guide: '같은 수씩 묶어 세거나 뛰어 세어 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'bundle', label: '몇씩 몇 묶음' },
        { id: 'skip', label: '뛰어 세기' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="ex-inline">${V.bundleGroups(2, 3, { color: '#ec4899', size: 10 })} <span class="ex-arr">→</span> 2씩 <b>3</b>묶음</div>`,
        right: () => `<div class="tt-seq"><span class="seq-c">2</span><span class="seq-c">4</span><span class="seq-c is-ans">6</span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'bundle' : 'skip') : sub;
          const per = U.randInt(2, 5);
          const groups = U.randInt(3, 5);
          if (mode === 'bundle') {
            return {
              key: `b-${per}-${groups}-${idx}`,
              answers: [String(per), String(groups)],
              inputLabels: ['몇씩', '몇 묶음'],
              answerDisplay: `${per}씩 ${groups}묶음`,
              printHtml: (showAns) => `
                <div class="p-col-center">
                  ${V.bundleGroups(per, groups, { color: '#0f172a', size: 9 })}
                  <div class="p-text-q">${V.blank(per, showAns, 'sm')}씩 ${V.blank(groups, showAns, 'sm')}묶음</div>
                </div>`,
              tabletPromptHtml: `${V.bundleGroups(per, groups, { color: '#0f172a', size: 12 })}<div class="tb-q-text">□씩 □묶음인지 쓰세요.</div>`
            };
          }
          const seq = Array.from({ length: groups }, (_, i) => per * (i + 1));
          const last = seq[seq.length - 1];
          const render = (showAns) => `<div class="tt-seq">${seq.map((v, i) =>
            i === seq.length - 1
              ? `<span class="seq-c ${showAns ? 'is-ans' : 'is-blank'}">${showAns ? last : ''}</span>`
              : `<span class="seq-c">${v}</span>`
          ).join('')}</div>`;
          return {
            key: `s-${per}-${groups}-${idx}`,
            answers: [String(last)],
            printHtml: (showAns) => `<div class="p-col-center">${V.bundleGroups(per, groups, { color: '#10b981', size: 8 })}${render(showAns)}</div>`,
            tabletPromptHtml: `${V.bundleGroups(per, groups, { color: '#10b981', size: 10 })}${render(false)}<div class="tb-q-text">${per}씩 뛰어 세면 마지막 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u6-l3',
      no: 3,
      title: '몇의 몇 배를 알아볼까요',
      guide: '묶음 그림을 보고 "몇씩 몇 묶음은 몇의 몇 배"를 완성해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">3씩 <b>2</b>묶음은 3의 <b>?</b>배</div>`,
        right: () => `<div class="p-text-q">3씩 <b>2</b>묶음은 3의 <span class="tt-ans-pill">2</span>배</div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const per = U.randInt(2, 5);
          const groups = U.randInt(2, 5);
          return {
            key: `${per}-${groups}-${idx}`,
            answers: [String(groups)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.bundleGroups(per, groups, { color: '#ec4899', size: 9 })}
                <div class="p-text-q">${per}씩 <b>${groups}</b>묶음은 ${per}의 ${V.blank(groups, showAns, 'sm')}배</div>
              </div>`,
            tabletPromptHtml: `${V.bundleGroups(per, groups, { color: '#ec4899', size: 12 })}<div class="tb-q-text">${per}씩 ${groups}묶음은 ${per}의 몇 배인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u6-l4',
      no: 4,
      title: '몇의 몇 배로 나타내 볼까요',
      guide: '주황색 연결큐브의 수는 초록색 연결큐브 수의 몇 배인지 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => V.bundleGroups(2, 2, { style: 'cubes' }),
        right: () => `<div class="p-text-q">주황색은 초록색의 <span class="tt-ans-pill">2</span>배</div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const per = U.randInt(2, 4);
          const times = U.randInt(2, 5);
          return {
            key: `cb-${per}-${times}-${idx}`,
            answers: [String(times)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.bundleGroups(per, times, { style: 'cubes' })}
                <div class="p-text-q">주황색은 초록색의 ${V.blank(times, showAns, 'sm')}배</div>
              </div>`,
            tabletPromptHtml: `${V.bundleGroups(per, times, { style: 'cubes' })}<div class="tb-q-text">주황색 큐브 수는 초록색 큐브 수의 몇 배인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u6-l5',
      no: 5,
      title: '곱셈을 알아볼까요',
      guide: '그림을 덧셈식과 곱셈식으로 나타내어 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-col">${V.bundleGroups(4, 3, { color: '#ec4899', size: 8 })}<div>4 + 4 + 4 = 12</div></div>`,
        right: () => `<div class="p-eq-line">4 × 3 = <b class="tt-ans-txt">12</b></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const per = U.randInt(2, 6);
          const groups = U.randInt(2, 5);
          const prod = per * groups;
          const addStr = Array.from({ length: groups }, () => per).join(' + ');
          const showAdd = opts.hint !== 'none';
          return {
            key: `m-${per}x${groups}-${idx}`,
            answers: [String(groups), String(prod)],
            inputLabels: ['묶음(배)', '곱'],
            answerDisplay: `${per} × ${groups} = ${prod}`,
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.bundleGroups(per, groups, { color: '#2563eb', size: 8 })}
                ${showAdd ? `<div class="p-step-hint">${addStr} = ${showAns ? prod : '□'}</div>` : ''}
                <div class="p-eq-line">${per} <span class="op-mul">×</span> ${V.blank(groups, showAns, 'sm')} = ${V.blank(prod, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${V.bundleGroups(per, groups, { color: '#2563eb', size: 11 })}<div class="p-eq-line is-lg">${per} × □ = □</div><div class="tb-q-text">빈칸에 알맞은 수를 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u6-l6',
      no: 6,
      title: '곱셈식으로 나타내 볼까요',
      guide: '그림을 보고 곱셈식의 빈칸을 완성해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-col">${V.bundleGroups(5, 3, { color: '#16a34a', size: 8 })}<div>5씩 3묶음</div></div>`,
        right: () => `<div class="p-eq-line">5 × 3 = <b class="tt-ans-txt">15</b></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const per = U.randInt(2, 8);
          const groups = U.randInt(2, 5);
          const prod = per * groups;
          const fullBlank = opts.hint === 'none';
          if (fullBlank) {
            return {
              key: `fb-${per}x${groups}-${idx}`,
              answers: [String(per), String(groups), String(prod)],
              inputLabels: ['몇씩', '묶음', '모두'],
              answerDisplay: `${per} × ${groups} = ${prod}`,
              printHtml: (showAns) => `
                <div class="p-col-center">
                  ${V.bundleGroups(per, groups, { color: '#0f172a', size: 8 })}
                  <div class="p-eq-line">${V.blank(per, showAns, 'sm')} <span class="op-mul">×</span> ${V.blank(groups, showAns, 'sm')} = ${V.blank(prod, showAns)}</div>
                </div>`,
              tabletPromptHtml: `${V.bundleGroups(per, groups, { color: '#0f172a', size: 10 })}<div class="p-eq-line is-lg">□ × □ = □</div><div class="tb-q-text">그림을 곱셈식으로 나타내세요.</div>`
            };
          }
          return {
            key: `pb-${per}x${groups}-${idx}`,
            answers: [String(groups), String(prod)],
            inputLabels: ['묶음', '모두'],
            answerDisplay: `${per} × ${groups} = ${prod}`,
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.bundleGroups(per, groups, { color: '#f97316', size: 8 })}
                <div class="mini-sub">${per}씩 ${showAns ? groups : '□'}묶음</div>
                <div class="p-eq-line">${per} <span class="op-mul">×</span> ${V.blank(groups, showAns, 'sm')} = ${V.blank(prod, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${V.bundleGroups(per, groups, { color: '#f97316', size: 10 })}<div class="p-eq-line is-lg">${per} × □ = □</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 2단원: 여러 가지 도형 (6차시) ================= */
  const unit2Lessons = [
    {
      id: '2-1-u2-l1',
      no: 1,
      title: '△을 알아볼까요',
      guide: '삼각형이면 O, 삼각형이 아니면 X에 ○표 해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.geoShape('tri_eq', { size: 54, fill: '#dcfce7' })} <span>→</span> <span class="tt-ans-pill">O</span></div>`,
        right: () => `<div class="ex-inline">${V.geoShape('not_tri_open', { size: 54, fill: '#fee2e2' })} <span>→</span> <span class="tt-ans-pill">X</span></div>`
      },
      generate(count, opts) {
        const pool = [
          { kind: 'tri_eq', ans: 'O', why: '곧은 선 3개, 닫힌 도형' },
          { kind: 'tri_right', ans: 'O', why: '곧은 선 3개, 꼭짓점 3개' },
          { kind: 'tri_obt', ans: 'O', why: '곧은 선 3개, 닫힌 도형' },
          { kind: 'tri_tilt', ans: 'O', why: '기울어져도 변이 3개' },
          { kind: 'not_tri_curve', ans: 'X', why: '굽은 선이 있음' },
          { kind: 'not_tri_open', ans: 'X', why: '끝이 열려 있음' },
          { kind: 'not_tri_pent', ans: 'X', why: '변이 5개(오각형)' },
          { kind: 'quad_sq', ans: 'X', why: '변이 4개(사각형)' },
          { kind: 'quad_trap', ans: 'X', why: '변이 4개(사각형)' },
          { kind: 'not_circ_sector', ans: 'X', why: '둥근 부분이 있음' }
        ];
        const picked = U.shuffle(pool);
        return U.unique(count, (idx) => {
          const item = picked[idx % picked.length];
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">삼각형은 곧은 선 3개, 꼭짓점 3개</div>` : '';
          return {
            key: `t-${item.kind}-${idx}`,
            answers: [item.ans],
            choices: ['O', 'X'],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.geoShape(item.kind, { size: 70, fill: '#f0fdf4', stroke: '#15803d' })}
                ${hint}
                <div class="p-ox-opts">
                  <span class="ox-pill ${showAns && item.ans === 'O' ? 'is-ans' : ''}">O</span>
                  <span class="ox-pill ${showAns && item.ans === 'X' ? 'is-ans' : ''}">X</span>
                </div>
              </div>`,
            tabletPromptHtml: `${V.geoShape(item.kind, { size: 96, fill: '#f0fdf4', stroke: '#15803d' })}${hint}<div class="tb-q-text">이 도형은 삼각형일까요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u2-l2',
      no: 2,
      title: '□을 알아볼까요',
      guide: '사각형이면 O, 사각형이 아니면 X에 ○표 해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.geoShape('quad_para', { size: 54, fill: '#dcfce7' })} <span>→</span> <span class="tt-ans-pill">O</span></div>`,
        right: () => `<div class="ex-inline">${V.geoShape('not_quad_curve', { size: 54, fill: '#fee2e2' })} <span>→</span> <span class="tt-ans-pill">X</span></div>`
      },
      generate(count, opts) {
        const pool = [
          { kind: 'quad_sq', ans: 'O' },
          { kind: 'quad_rect', ans: 'O' },
          { kind: 'quad_para', ans: 'O' },
          { kind: 'quad_trap', ans: 'O' },
          { kind: 'quad_diam', ans: 'O' },
          { kind: 'quad_tilt', ans: 'O' },
          { kind: 'not_quad_open', ans: 'X' },
          { kind: 'not_quad_curve', ans: 'X' },
          { kind: 'not_tri_pent', ans: 'X' },
          { kind: 'tri_eq', ans: 'X' }
        ];
        const picked = U.shuffle(pool);
        return U.unique(count, (idx) => {
          const item = picked[idx % picked.length];
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">사각형은 곧은 선 4개, 꼭짓점 4개</div>` : '';
          return {
            key: `q-${item.kind}-${idx}`,
            answers: [item.ans],
            choices: ['O', 'X'],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.geoShape(item.kind, { size: 70, fill: '#ecfdf5', stroke: '#047857' })}
                ${hint}
                <div class="p-ox-opts">
                  <span class="ox-pill ${showAns && item.ans === 'O' ? 'is-ans' : ''}">O</span>
                  <span class="ox-pill ${showAns && item.ans === 'X' ? 'is-ans' : ''}">X</span>
                </div>
              </div>`,
            tabletPromptHtml: `${V.geoShape(item.kind, { size: 96, fill: '#ecfdf5', stroke: '#047857' })}${hint}<div class="tb-q-text">이 도형은 사각형일까요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u2-l3',
      no: 3,
      title: '○을 알아볼까요',
      guide: '원이면 O, 원이 아니면 X에 ○표 해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.geoShape('circle_md', { size: 52, fill: '#dcfce7' })} <span>→</span> <span class="tt-ans-pill">O</span></div>`,
        right: () => `<div class="ex-inline">${V.geoShape('not_circ_oval', { size: 52, fill: '#fee2e2' })} <span>→</span> <span class="tt-ans-pill">X</span></div>`
      },
      generate(count, opts) {
        const pool = [
          { kind: 'circle_sm', ans: 'O' },
          { kind: 'circle_md', ans: 'O' },
          { kind: 'circle_lg', ans: 'O' },
          { kind: 'circle_md', ans: 'O' },
          { kind: 'not_circ_oval', ans: 'X' },
          { kind: 'not_circ_sector', ans: 'X' },
          { kind: 'not_circ_open', ans: 'X' },
          { kind: 'not_circ_bump', ans: 'X' },
          { kind: 'not_circ_star', ans: 'X' },
          { kind: 'not_tri_curve', ans: 'X' }
        ];
        const picked = U.shuffle(pool);
        return U.unique(count, (idx) => {
          const item = picked[idx % picked.length];
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">어느 쪽에서 보아도 똑같이 둥근 모양</div>` : '';
          return {
            key: `c-${item.kind}-${idx}`,
            answers: [item.ans],
            choices: ['O', 'X'],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.geoShape(item.kind, { size: 70, fill: '#f0fdf4', stroke: '#166534' })}
                ${hint}
                <div class="p-ox-opts">
                  <span class="ox-pill ${showAns && item.ans === 'O' ? 'is-ans' : ''}">O</span>
                  <span class="ox-pill ${showAns && item.ans === 'X' ? 'is-ans' : ''}">X</span>
                </div>
              </div>`,
            tabletPromptHtml: `${V.geoShape(item.kind, { size: 96, fill: '#f0fdf4', stroke: '#166534' })}${hint}<div class="tb-q-text">이 도형은 원일까요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u2-l4',
      no: 4,
      title: '칠교판으로 모양을 만들어 볼까요',
      guide: '칠교판을 보고 조각의 이름이나 개수를 알맞게 답해 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'identify', label: '조각 도형 맞히기' },
        { id: 'count', label: '칠교 조각 수 세기' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => V.tangram({ size: 72, highlight: [1] }),
        right: () => `<div class="p-text-q">①번 조각 → <span class="tt-ans-pill">삼각형</span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        const pieceNames = ['', '①', '②', '③', '④', '⑤', '⑥', '⑦'];
        const pieceTypes = { 1: '삼각형', 2: '삼각형', 3: '삼각형', 4: '사각형', 5: '삼각형', 6: '사각형', 7: '삼각형' };
        const countQs = [
          { k: 'all', q: '칠교 조각은 모두 몇 개인가요?', ans: 7, unit: '개', hi: [] },
          { k: 'tri', q: '칠교 조각 중 삼각형은 몇 개인가요?', ans: 5, unit: '개', hi: [1, 2, 3, 5, 7] },
          { k: 'quad', q: '칠교 조각 중 사각형은 몇 개인가요?', ans: 2, unit: '개', hi: [4, 6] },
          { k: 'big-t', q: '가장 큰 삼각형 조각은 몇 개인가요?', ans: 2, unit: '개', hi: [1, 2] },
          { k: 'sm-t', q: '가장 작은 삼각형 조각은 몇 개인가요?', ans: 2, unit: '개', hi: [3, 5] }
        ];
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'identify' : 'count') : sub;
          if (mode === 'identify') {
            const pId = ((idx % 7) + 1);
            const ans = pieceTypes[pId];
            return {
              key: `id-${pId}-${idx}`,
              answers: [ans],
              choices: ['삼각형', '사각형'],
              printHtml: (showAns) => `
                <div class="p-row-between">
                  ${V.tangram({ size: 84, highlight: [pId] })}
                  <div class="p-col-center">
                    <div class="p-text-q"><b>${pieceNames[pId]}번</b> 조각은?</div>
                    <div class="p-ox-opts">
                      <span class="ox-pill is-txt ${showAns && ans === '삼각형' ? 'is-ans' : ''}">삼각형</span>
                      <span class="ox-pill is-txt ${showAns && ans === '사각형' ? 'is-ans' : ''}">사각형</span>
                    </div>
                  </div>
                </div>`,
              tabletPromptHtml: `${V.tangram({ size: 120, highlight: [pId] })}<div class="tb-q-text">강조된 <b>${pieceNames[pId]}번</b> 조각은 어떤 도형인가요?</div>`
            };
          }
          const q = countQs[idx % countQs.length];
          const hi = opts.hint === 'high' ? q.hi : [];
          return {
            key: `cnt-${q.k}-${idx}`,
            answers: [String(q.ans)],
            answerDisplay: `${q.ans}${q.unit}`,
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${V.tangram({ size: 80, highlight: hi })}
                <div class="p-col-center">
                  <div class="p-word-q">${q.q}</div>
                  <div class="p-eq-side">${V.blank(q.ans, showAns, 'sm')}개</div>
                </div>
              </div>`,
            tabletPromptHtml: `${V.tangram({ size: 118, highlight: hi })}<div class="tb-q-text">${q.q}</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u2-l5',
      no: 5,
      title: '쌓은 모양을 알아볼까요',
      guide: '쌓기나무가 모두 몇 개인지 세어 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => V.stackBlocks([[1, 2], [1, 0]], { unit: 15 }),
        right: () => `<div class="p-eq-line">모두 <span class="tt-ans-pill">4</span>개</div>`
      },
      generate(count, opts) {
        const shapes = [
          [[2, 1], [1, 0]],
          [[2, 1], [1, 1]],
          [[3, 1], [1, 0]],
          [[2, 2], [1, 0]],
          [[1, 2, 1], [0, 1, 0]],
          [[2, 1, 1], [1, 0, 0]],
          [[3, 2], [1, 1]],
          [[2, 2, 1], [0, 1, 0]],
          [[1, 3], [1, 1]],
          [[2, 1], [2, 1]],
          [[3, 1, 1], [0, 1, 0]],
          [[2, 2], [1, 1]]
        ];
        const picked = U.shuffle(shapes);
        return U.unique(count, (idx) => {
          const grid = picked[idx % picked.length];
          const total = grid.flat().reduce((a, b) => a + b, 0);
          const base = grid.flat().filter((v) => v > 0).length;
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">바닥층 ${base}개 + 윗층 ${total - base}개</div>` : '';
          return {
            key: `st-${idx}-${total}`,
            answers: [String(total)],
            answerDisplay: `${total}개`,
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${V.stackBlocks(grid, { unit: 15, maxH: 88 })}
                <div class="p-col-center">
                  ${hint}
                  <div class="p-eq-side">모두 ${V.blank(total, showAns, 'sm')}개</div>
                </div>
              </div>`,
            tabletPromptHtml: `${V.stackBlocks(grid, { unit: 20, maxH: 130 })}${hint}<div class="tb-q-text">쌓기나무는 모두 몇 개인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u2-l6',
      no: 6,
      title: '여러 가지 모양으로 쌓아 볼까요',
      guide: '보기 모양과 같은 개수의 쌓기나무로 쌓은 모양을 ①, ②, ③에서 찾아보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.stackBlocks([[2, 1], [1, 0]], { unit: 12 })} <span>(4개)</span></div>`,
        right: () => `<div class="ex-inline">같은 개수 → ${V.stackBlocks([[1, 1], [1, 1]], { unit: 12 })}</div>`
      },
      generate(count, opts) {
        const bank = {
          4: [[[2, 1], [1, 0]], [[1, 1], [1, 1]], [[2, 2]], [[3, 1]], [[1, 1, 1], [0, 1, 0]]],
          5: [[[2, 2], [1, 0]], [[3, 1], [1, 0]], [[1, 2, 1], [0, 1, 0]], [[2, 1, 1], [1, 0, 0]], [[2, 1], [1, 1]]],
          6: [[[2, 2], [1, 1]], [[3, 2], [1, 0]], [[2, 1, 1], [1, 1, 0]], [[1, 2, 2], [0, 1, 0]], [[3, 1, 1], [0, 1, 0]]]
        };
        const nums = ['①', '②', '③'];
        return U.unique(count, (idx) => {
          const targetN = [4, 5, 6][idx % 3];
          const samePool = U.shuffle(bank[targetN]);
          const targetGrid = samePool[0];
          const rightGrid = samePool[1];
          const wrongNs = [4, 5, 6].filter((n) => n !== targetN);
          const wrong1 = U.pick(bank[wrongNs[0]]);
          const wrong2 = U.pick(bank[wrongNs[1]]);
          const optsArr = U.shuffle([
            { grid: rightGrid, ok: true },
            { grid: wrong1, ok: false },
            { grid: wrong2, ok: false }
          ]);
          const ansIdx = optsArr.findIndex((o) => o.ok);
          const ansSym = nums[ansIdx];
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">모두 ${targetN}개</div>` : '';
          const renderChoices = (showAns) => `
            <div class="p-stack-choices">
              ${optsArr.map((o, i) => `
                <div class="p-sc-item ${showAns && o.ok ? 'is-ans' : ''}">
                  <span class="p-sc-no">${nums[i]}</span>
                  ${V.stackBlocks(o.grid, { unit: 10, maxH: 52, topColor: '#93c5fd', leftColor: '#60a5fa', rightColor: '#2563eb', strokeColor: '#1e3a8a' })}
                </div>`).join('')}
            </div>`;
          return {
            key: `sm-${targetN}-${idx}`,
            answers: [ansSym],
            choices: nums,
            printHtml: (showAns) => `
              <div class="p-col-center" style="width:100%; gap:5px;">
                <div class="ex-inline">${V.stackBlocks(targetGrid, { unit: 12, maxH: 56 })} ${hint}</div>
                ${renderChoices(showAns)}
              </div>`,
            tabletPromptHtml: `<div class="p-col-center">${V.stackBlocks(targetGrid, { unit: 15, maxH: 80 })}${hint}${renderChoices(false)}</div><div class="tb-q-text">같은 개수의 쌓기나무를 고르세요.</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 5단원: 분류하기 (4차시) ================= */
  const unit5Lessons = [
    {
      id: '2-1-u5-l1',
      no: 1,
      title: '분류는 어떻게 할까요',
      guide: '두 모둠으로 나뉜 그림을 보고 알맞은 분류 기준에 ○표 해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">빨강 모둠 | 파랑 모둠</div>`,
        right: () => `<div class="p-text-q">기준: <span class="tt-ans-pill">색깔</span></div>`
      },
      generate(count) {
        const cases = [
          {
            k: 'color1',
            g1: `<span style="color:#ef4444">● ▲ ■</span>`,
            g2: `<span style="color:#2563eb">● ▲ ■</span>`,
            opts: ['색깔', '모양'], ans: '색깔'
          },
          {
            k: 'shape1',
            g1: `<span style="color:#ef4444">●</span> <span style="color:#2563eb">●</span> <span style="color:#16a34a">●</span>`,
            g2: `<span style="color:#ef4444">▲</span> <span style="color:#2563eb">▲</span> <span style="color:#16a34a">▲</span>`,
            opts: ['색깔', '모양'], ans: '모양'
          },
          {
            k: 'size1',
            g1: `<span style="font-size:1.55rem; color:#f59e0b">● ▲ ■</span>`,
            g2: `<span style="font-size:0.88rem; color:#f59e0b">● ▲ ■</span>`,
            opts: ['크기', '색깔'], ans: '크기'
          },
          {
            k: 'place1',
            g1: `🚗 🚲 🚌`,
            g2: `🚢 ⛵ 🚤`,
            opts: ['타는 곳', '크기'], ans: '타는 곳'
          },
          {
            k: 'leg1',
            g1: `🐶 🐮 🐴`,
            g2: `🐤 🐧 🦆`,
            opts: ['다리 개수', '색깔'], ans: '다리 개수'
          },
          {
            k: 'kind1',
            g1: `🍎 🍌 🍇`,
            g2: `🥕 🥒 🥦`,
            opts: ['과일·채소', '모양'], ans: '과일·채소'
          }
        ];
        const picked = U.shuffle(cases);
        return U.unique(count, (idx) => {
          const item = picked[idx % picked.length];
          const pair = U.shuffle(item.opts);
          return {
            key: `${item.k}-${idx}`,
            answers: [item.ans],
            choices: pair,
            printHtml: (showAns) => `
              <div class="p-col-center" style="width:100%; gap:6px;">
                <div class="tt-sort-split">
                  <div class="tt-ss-box">${item.g1}</div>
                  <div class="tt-ss-box">${item.g2}</div>
                </div>
                <div class="p-ox-opts">
                  <span class="ox-pill is-txt ${showAns && pair[0] === item.ans ? 'is-ans' : ''}">${pair[0]}</span>
                  <span class="ox-pill is-txt ${showAns && pair[1] === item.ans ? 'is-ans' : ''}">${pair[1]}</span>
                </div>
              </div>`,
            tabletPromptHtml: `<div class="tt-sort-split"><div class="tt-ss-box">${item.g1}</div><div class="tt-ss-box">${item.g2}</div></div><div class="tb-q-text">알맞은 분류 기준을 고르세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u5-l2',
      no: 2,
      title: '정해진 기준에 따라 분류해 볼까요',
      guide: '정해진 분류 기준에 맞는 그림이 모두 몇 개인지 세어 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">기준: <b>빨간색 도형</b></div>`,
        right: () => `<div class="p-eq-line"><span class="tt-ans-pill">4</span>개</div>`
      },
      generate(count, opts) {
        const colors = [
          { id: 'red', name: '빨간색', hex: '#ef4444' },
          { id: 'blue', name: '파란색', hex: '#2563eb' },
          { id: 'green', name: '초록색', hex: '#16a34a' }
        ];
        const shapes = [
          { id: 'dot', name: '원(●)' },
          { id: 'tri', name: '삼각형(▲)' },
          { id: 'star', name: '별(★)' }
        ];
        return U.unique(count, (idx) => {
          const total = U.randInt(8, 10);
          const items = Array.from({ length: total }, () => ({
            c: U.pick(colors),
            s: U.pick(shapes)
          }));
          const byColor = idx % 2 === 0;
          const target = byColor ? U.pick(colors) : U.pick(shapes);
          const ans = items.filter((it) => (byColor ? it.c.id === target.id : it.s.id === target.id)).length;
          const iconsHtml = items.map((it) => {
            const hi = opts.hint === 'high' && (byColor ? it.c.id === target.id : it.s.id === target.id);
            return `<span class="tt-sort-item ${hi ? 'is-hi' : ''}">${V.icon(it.s.id, it.c.hex, 20)}</span>`;
          }).join('');
          const criterion = byColor ? `${target.name} 도형` : `${target.name}`;
          return {
            key: `sc-${idx}-${ans}-${target.id}`,
            answers: [String(ans)],
            answerDisplay: `${ans}개`,
            printHtml: (showAns) => `
              <div class="p-col-center" style="width:100%;">
                <div class="tt-sort-tray">${iconsHtml}</div>
                <div class="p-text-q">기준: <b>${criterion}</b> → ${V.blank(ans, showAns, 'sm')}개</div>
              </div>`,
            tabletPromptHtml: `<div class="tt-sort-tray">${iconsHtml}</div><div class="tb-q-text"><b>${criterion}</b>은(는) 모두 몇 개인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u5-l3',
      no: 3,
      title: '분류하고 세어 볼까요',
      guide: '쟁반 안의 모양을 종류별로 분류하여 표의 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">● ● ★ ♥ ★ → 표로 세기</div>`,
        right: () => `<div class="p-text-q">● <b>2</b> · ★ <b>2</b> · ♥ <b>1</b></div>`
      },
      generate(count) {
        const sets = [
          [{ shape: 'star', color: '#f59e0b', name: '별' }, { shape: 'heart', color: '#ef4444', name: '하트' }, { shape: 'dot', color: '#0ea5e9', name: '동그라미' }],
          [{ shape: 'tri', color: '#10b981', name: '세모' }, { shape: 'dot', color: '#8b5cf6', name: '동그라미' }, { shape: 'star', color: '#f97316', name: '별' }]
        ];
        return U.unique(count, (idx) => {
          const cat = sets[idx % sets.length];
          const counts = [U.randInt(2, 4), U.randInt(2, 4), U.randInt(1, 3)];
          const pool = U.shuffle([
            ...Array.from({ length: counts[0] }, () => cat[0]),
            ...Array.from({ length: counts[1] }, () => cat[1]),
            ...Array.from({ length: counts[2] }, () => cat[2])
          ]);
          const trayHtml = pool.map((it) => V.icon(it.shape, it.color, 18)).join('');
          const tblHtml = (showAns) => `
            <table class="tt-data-tbl">
              <tr><th>모양</th>${cat.map((c) => `<th>${V.icon(c.shape, c.color, 15)}</th>`).join('')}</tr>
              <tr><th>수(개)</th>${counts.map((n) => `<td class="dt-blank ${showAns ? 'is-ans' : ''}">${showAns ? n : ''}</td>`).join('')}</tr>
            </table>`;
          return {
            key: `cls-${counts.join('-')}-${idx}`,
            answers: counts.map(String),
            inputLabels: cat.map((c) => c.name),
            answerDisplay: cat.map((c, i) => `${c.name} ${counts[i]}`).join(', '),
            printHtml: (showAns) => `<div class="p-col-center" style="width:100%; gap:5px;"><div class="tt-sort-tray is-dense">${trayHtml}</div>${tblHtml(showAns)}</div>`,
            tabletPromptHtml: `<div class="tt-sort-tray">${trayHtml}</div>${tblHtml(false)}<div class="tb-q-text">종류별 개수를 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-1-u5-l4',
      no: 4,
      title: '분류한 결과를 말해볼까요',
      guide: '분류한 표를 보고 물음에 알맞게 답해 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'most_least', label: '가장 많은·적은 것' },
        { id: 'calc', label: '전체 합·차 구하기' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="p-text-q">사과 5, 배 3, 포도 7</div>`,
        right: () => `<div class="p-text-q">가장 많은 것 → <span class="tt-ans-pill">포도</span></div>`
      },
      generate(count, opts) {
        const themes = [
          { title: '좋아하는 과일', items: ['사과', '바나나', '포도', '딸기'], unit: '명' },
          { title: '좋아하는 음식', items: ['피자', '치킨', '김밥', '떡볶이'], unit: '명' },
          { title: '키우는 동물', items: ['강아지', '고양이', '토끼', '햄스터'], unit: '마리' }
        ];
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const th = themes[idx % themes.length];
          const nums = U.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
          const maxV = Math.max(...nums);
          const minV = Math.min(...nums);
          const maxName = th.items[nums.indexOf(maxV)];
          const minName = th.items[nums.indexOf(minV)];
          const total = nums.reduce((a, b) => a + b, 0);
          const tbl = `
            <table class="tt-data-tbl">
              <tr>${th.items.map((n) => `<th>${n}</th>`).join('')}</tr>
              <tr>${nums.map((v) => `<td>${v}</td>`).join('')}</tr>
            </table>`;
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'most_least' : 'calc') : sub;
          if (mode === 'most_least') {
            const askMost = idx % 4 < 2;
            const ans = askMost ? maxName : minName;
            const qTxt = askMost ? `가장 <b>많은</b> 항목은?` : `가장 <b>적은</b> 항목은?`;
            return {
              key: `ml-${nums.join('')}-${askMost}`,
              answers: [ans],
              choices: th.items,
              printHtml: (showAns) => `
                <div class="p-col-center" style="width:100%; gap:5px;">
                  <div class="mini-sub">${th.title} (${th.unit})</div>
                  ${tbl}
                  <div class="p-text-q">${qTxt} → ${V.blank(ans, showAns, 'wide')}</div>
                </div>`,
              tabletPromptHtml: `<div class="mini-sub">${th.title} (${th.unit})</div>${tbl}<div class="tb-q-text">${qTxt}</div>`
            };
          }
          const askTotal = idx % 4 === 1;
          const ans = askTotal ? total : maxV - minV;
          const qTxt = askTotal ? `전체 합계는?` : `가장 많은 것과 적은 것의 차는?`;
          return {
            key: `cl-${nums.join('')}-${askTotal}`,
            answers: [String(ans)],
            answerDisplay: `${ans}${th.unit}`,
            printHtml: (showAns) => `
              <div class="p-col-center" style="width:100%; gap:5px;">
                <div class="mini-sub">${th.title} (${th.unit})</div>
                ${tbl}
                <div class="p-text-q">${qTxt} ${V.blank(ans, showAns, 'sm')}${th.unit}</div>
              </div>`,
            tabletPromptHtml: `<div class="mini-sub">${th.title} (${th.unit})</div>${tbl}<div class="tb-q-text">${qTxt}</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  TokTok.registerSemester({
    id: 'g2-s1',
    grade: 2,
    semester: 1,
    label: '2학년 1학기',
    units: [
      { id: '2-1-u1', no: 1, title: '세 자리 수', color: '#f97316', soft: '#fff7ed', lessons: unit1Lessons },
      { id: '2-1-u2', no: 2, title: '여러 가지 도형', color: '#22c55e', soft: '#f0fdf4', lessons: unit2Lessons },
      { id: '2-1-u3', no: 3, title: '덧셈과 뺄셈', color: '#14b8a6', soft: '#f0fdfa', lessons: unit3Lessons },
      { id: '2-1-u5', no: 5, title: '분류하기', color: '#a855f7', soft: '#faf5ff', lessons: unit5Lessons },
      { id: '2-1-u6', no: 6, title: '곱셈', color: '#ec4899', soft: '#fdf2f8', lessons: unit6Lessons }
    ]
  });
})();
