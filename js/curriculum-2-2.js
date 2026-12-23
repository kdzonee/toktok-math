(function () {
  'use strict';
  const TokTok = window.TokTok;
  const U = TokTok.utils;
  const V = TokTok.visual;

  /** 공통 구구단 차시 빌더 */
  function makeDanLesson(id, no, title, guide, dans, defaultCount = 8) {
    return {
      id,
      no,
      title,
      guide,
      defaultCount,
      cols: 2,
      subtypes: dans.length > 1
        ? [
            { id: `d${dans[0]}`, label: `${dans[0]}단` },
            { id: `d${dans[1]}`, label: `${dans[1]}단` },
            { id: 'mix', label: `${dans[0]}단·${dans[1]}단 혼합` }
          ]
        : undefined,
      defaultSubtype: dans.length > 1 ? 'mix' : undefined,
      example: {
        left: () => `<div class="p-eq-line">${dans[0]} × 3 = ${V.blank('?', false, 'sm')}</div>`,
        right: () => `<div class="p-eq-line">${dans[0]} × 3 = <span class="tt-ans-pill">${dans[0] * 3}</span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        const poolDans = sub === `d${dans[0]}` ? [dans[0]] : sub === `d${dans[1]}` ? [dans[1]] : dans;
        const combos = [];
        poolDans.forEach((d) => {
          for (let m = 1; m <= 9; m++) combos.push([d, m]);
        });
        const picked = U.shuffle(combos);
        return U.unique(count, (idx) => {
          const [d, m] = picked[idx % picked.length];
          const prod = d * m;
          const blankFactor = opts.hint === 'none' ? idx % 4 === 2 : idx % 3 === 2;
          const ans = blankFactor ? m : prod;
          const showVis = opts.hint === 'high' && m <= 6 && d <= 6;
          return {
            key: `${d}x${m}-${blankFactor}-${idx}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${showVis ? V.bundleGroups(d, m, { color: '#0ea5e9', size: 7 }) : ''}
                <div class="p-eq-line">${d} <span class="op-mul">×</span> ${blankFactor ? V.blank(m, showAns, 'sm') : m} = ${blankFactor ? prod : V.blank(prod, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${showVis ? V.bundleGroups(d, m, { color: '#0ea5e9', size: 10 }) : ''}<div class="p-eq-line is-lg">${d} × ${blankFactor ? '□' : m} = ${blankFactor ? prod : '□'}</div>`
          };
        }, (p) => p.key);
      }
    };
  }

  /* ================= 1단원: 네 자리 수 (6차시) ================= */
  const unit1Lessons = [
    {
      id: '2-2-u1-l1',
      no: 1,
      title: '천을 알아볼까요',
      guide: '1000이 되는 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">900보다 100만큼 더 큰 수 → ${V.blank('?', false, 'sm')}</div>`,
        right: () => `<div class="p-text-q">900보다 100만큼 더 큰 수 → <span class="tt-ans-pill">1000</span></div>`
      },
      generate(count, opts) {
        const templates = [
          { key: '900+100', text: (s) => `900보다 100만큼 더 큰 수는 ${V.blank(1000, s, 'xl')}입니다.`, tq: '900보다 100만큼 더 큰 수는?', ans: 1000 },
          { key: '990+10', text: (s) => `990보다 10만큼 더 큰 수는 ${V.blank(1000, s, 'xl')}입니다.`, tq: '990보다 10만큼 더 큰 수는?', ans: 1000 },
          { key: '999+1', text: (s) => `999보다 1만큼 더 큰 수는 ${V.blank(1000, s, 'xl')}입니다.`, tq: '999보다 1만큼 더 큰 수는?', ans: 1000 },
          { key: '100x10', text: (s) => `100이 10개이면 ${V.blank(1000, s, 'xl')}입니다.`, tq: '100이 10개이면 얼마일까요?', ans: 1000 },
          { key: '900-need', text: (s) => `900 + ${V.blank(100, s, 'wide')} = 1000`, tq: '900에 얼마를 더하면 1000일까요?', ans: 100 },
          { key: '990-need', text: (s) => `990 + ${V.blank(10, s, 'sm')} = 1000`, tq: '990에 얼마를 더하면 1000일까요?', ans: 10 },
          { key: '999-need', text: (s) => `999 + ${V.blank(1, s, 'sm')} = 1000`, tq: '999에 얼마를 더하면 1000일까요?', ans: 1 },
          { key: '800-need', text: (s) => `800 + ${V.blank(200, s, 'wide')} = 1000`, tq: '800에 얼마를 더하면 1000일까요?', ans: 200 },
          { key: '700-need', text: (s) => `700 + ${V.blank(300, s, 'wide')} = 1000`, tq: '700에 얼마를 더하면 1000일까요?', ans: 300 },
          { key: 'tray-1k', visual: () => V.baseTenFull(1, 0, 0, 0, { trays: 4, compact: true }), text: (s) => `천 모형 1개 → ${V.blank(1000, s, 'xl')}`, tq: '천 모형 1개가 나타내는 수는?', ans: 1000 },
          { key: 'bill-1k', visual: () => V.coins(0, 0, 0, { k1000: 1 }), text: (s) => `지폐 금액 → ${V.blank(1000, s, 'xl')}원`, tq: '지폐는 얼마인가요?', ans: 1000 },
          { key: 'coins-10h', visual: () => V.coins(10, 0, 0, { compact: true }), text: (s) => `100원 10개 → ${V.blank(1000, s, 'xl')}원`, tq: '100원 동전 10개는 얼마인가요?', ans: 1000 }
        ];
        const shuffled = U.shuffle(templates);
        return U.unique(count, (idx) => {
          const item = shuffled[idx % shuffled.length];
          const vis = item.visual && opts.hint !== 'none' ? item.visual() : '';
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
      id: '2-2-u1-l2',
      no: 2,
      title: '몇 천을 알아볼까요',
      guide: '천 모형과 수 모형을 보고 몇 천인지 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-col">${V.baseTenFull(3, 0, 0, 0, { trays: 4, compact: true })}</div>`,
        right: () => `<div class="tt-ans-pill">3000</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const th = U.randInt(2, 9);
          const n = th * 1000;
          const variant = idx % 3;
          if (variant === 0) {
            return {
              key: `k-${th}-${idx}`,
              answers: [String(n)],
              printHtml: (showAns) => `
                <div class="p-col-center">
                  ${V.baseTenFull(th, 0, 0, 0, { trays: 4, compact: true })}
                  <div class="p-eq-side">→ ${V.blank(n, showAns, 'xl')}</div>
                </div>`,
              tabletPromptHtml: `${V.baseTenFull(th, 0, 0, 0, { trays: 4, compact: true })}<div class="tb-q-text">천 모형이 ${th}개이면 얼마인가요?</div>`
            };
          }
          if (variant === 1) {
            return {
              key: `b-${th}-${idx}`,
              answers: [String(n)],
              printHtml: (showAns) => `<div class="p-col-center">${V.coins(0, 0, 0, { k1000: th })}<div class="p-eq-side">모두 ${V.blank(n, showAns, 'xl')}원</div></div>`,
              tabletPromptHtml: `${V.coins(0, 0, 0, { k1000: th })}<div class="tb-q-text">1000원 지폐 ${th}장은 얼마인가요?</div>`
            };
          }
          const hExtra = opts.hint !== 'none' ? 10 : 0;
          if (hExtra === 10 && th <= 8) {
            const tot = (th + 1) * 1000;
            return {
              key: `kh-${th}-${idx}`,
              answers: [String(tot)],
              printHtml: (showAns) => `
                <div class="p-col-center">
                  ${V.baseTenFull(th, 10, 0, 0, { trays: 4, compact: true })}
                  <div class="p-eq-side">→ ${V.blank(tot, showAns, 'xl')}</div>
                </div>`,
              tabletPromptHtml: `${V.baseTenFull(th, 10, 0, 0, { trays: 4, compact: true })}<div class="tb-q-text">천 모형 ${th}개와 백 모형 10개는 얼마인가요?</div>`
            };
          }
          return {
            key: `t-${th}-${idx}`,
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-text-q">1000이 <b>${th}</b>개이면 ${V.blank(n, showAns, 'xl')}</div>`,
            tabletPromptHtml: `<div class="p-text-q is-lg">1000이 <b>${th}</b>개이면 얼마인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u1-l3',
      no: 3,
      title: '네 자리 수를 알아볼까요',
      guide: '천·백·십·일 모형이나 설명을 보고 네 자리 수를 빈칸에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-col">${V.baseTenFull(2, 4, 5, 1, { trays: 4, compact: true })}</div>`,
        right: () => `<div class="tt-ans-pill">2451</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const th = U.randInt(1, 6);
          const h = idx % 5 === 1 ? 0 : U.randInt(1, 6);
          const t = idx % 5 === 2 ? 0 : U.randInt(1, 6);
          const o = idx % 5 === 3 ? 0 : U.randInt(1, 7);
          const n = th * 1000 + h * 100 + t * 10 + o;
          const useText = opts.hint === 'none' && idx % 2 === 1;
          if (useText) {
            return {
              key: `tx-${n}`,
              answers: [String(n)],
              printHtml: (showAns) => `<div class="p-text-q">1000이 <b>${th}</b>, 100이 <b>${h}</b>, 10이 <b>${t}</b>, 1이 <b>${o}</b> → ${V.blank(n, showAns, 'xl')}</div>`,
              tabletPromptHtml: `<div class="p-text-q is-lg">1000이 <b>${th}</b>, 100이 <b>${h}</b>, 10이 <b>${t}</b>, 1이 <b>${o}</b>인 수는?</div>`
            };
          }
          return {
            key: `tr-${n}`,
            answers: [String(n)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.baseTenFull(th, h, t, o, { trays: 4, compact: true })}
                <div class="p-eq-side">→ ${V.blank(n, showAns, 'xl')} <span class="mini-sub">(${showAns ? U.koRead(n) : '읽기: _________'})</span></div>
              </div>`,
            tabletPromptHtml: `${V.baseTenFull(th, h, t, o, { trays: 4, compact: true })}<div class="tb-q-text">수 모형이 나타내는 네 자리 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u1-l4',
      no: 4,
      title: '각 자리의 숫자는 얼마를 나타낼까요',
      guide: '네 자리 수에서 각 자리의 숫자가 얼마를 나타내는지 빈칸에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'place_val', label: '자리의 값' },
        { id: 'expand', label: '전개식 완성' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="p-text-q"><b>3245</b>에서 2는 백의 자리 → ${V.blank('?', false, 'sm')}</div>`,
        right: () => `<div class="p-text-q"><b>3245</b> = 3000 + <b class="tt-ans-txt">200</b> + 40 + 5</div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const th = U.randInt(1, 9);
          const h = U.randInt(1, 9);
          const t = U.randInt(1, 9);
          const o = U.randInt(1, 9);
          const n = th * 1000 + h * 100 + t * 10 + o;
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'place_val' : 'expand') : sub;
          if (mode === 'place_val') {
            const p = idx % 4;
            const pNames = ['천', '백', '십', '일'];
            const digs = [th, h, t, o];
            const vals = [th * 1000, h * 100, t * 10, o];
            return {
              key: `pv-${n}-${p}`,
              answers: [String(vals[p])],
              printHtml: (showAns) => `
                <div class="p-col-center">
                  <div class="p-text-q"><b class="p-big-num">${n}</b>에서 <b>${digs[p]}</b>(${pNames[p]}의 자리) → ${V.blank(vals[p], showAns, 'xl')}</div>
                </div>`,
              tabletPromptHtml: `<div class="p-text-q is-lg"><b>${n}</b>에서 <b>${digs[p]}</b>(${pNames[p]}의 자리)는 얼마를 나타낼까요?</div>`
            };
          }
          const blankPos = opts.hint === 'high' ? idx % 4 : (idx % 3); // 0~3
          const vals = [th * 1000, h * 100, t * 10, o];
          const pNames = ['천의 자리', '백의 자리', '십의 자리', '일의 자리'];
          const showAll = opts.hint === 'none' && idx % 2 === 0;
          if (showAll) {
            return {
              key: `exA-${n}`,
              answers: [String(vals[0]), String(vals[1]), String(vals[2]), String(vals[3])],
              inputLabels: pNames,
              answerDisplay: `${vals[0]} + ${vals[1]} + ${vals[2]} + ${vals[3]}`,
              printHtml: (showAns) => `
                <div class="p-col-center">
                  <div class="p-big-num">${n}</div>
                  <div class="p-expand-row">${V.blank(vals[0], showAns, 'wide')} + ${V.blank(vals[1], showAns, 'sm')} + ${V.blank(vals[2], showAns, 'sm')} + ${V.blank(vals[3], showAns, 'sm')}</div>
                </div>`,
              tabletPromptHtml: `<div class="p-big-num">${n}</div><div class="tb-q-text">□ + □ + □ + □ 형태로 나타내 보세요.</div>`
            };
          }
          return {
            key: `ex1-${n}-${blankPos}`,
            answers: [String(vals[blankPos])],
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-text-q"><b class="p-big-num">${n}</b> = ${vals.map((v, i) => i === blankPos ? V.blank(v, showAns, i === 0 ? 'xl' : 'wide') : `<span>${v}</span>`).join(' + ')}</div>
              </div>`,
            tabletPromptHtml: `<div class="p-text-q is-lg"><b>${n}</b> = ${vals.map((v, i) => i === blankPos ? '□' : v).join(' + ')}</div><div class="tb-q-text">빈칸에 알맞은 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u1-l5',
      no: 5,
      title: '뛰어 세어 볼까요',
      guide: '얼마씩 커지거나 작아지는지 규칙을 찾아 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      subtypes: [
        { id: 'by1000', label: '1000씩' },
        { id: 'by100', label: '100씩' },
        { id: 'by10', label: '10씩' },
        { id: 'by1', label: '1씩' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="tt-seq is-wide"><span class="seq-c">2415</span><span class="seq-c">3415</span><span class="seq-c is-blank">?</span><span class="seq-c">5415</span></div>`,
        right: () => `<div class="tt-seq is-wide"><span class="seq-c">2415</span><span class="seq-c">3415</span><span class="seq-c is-ans">4415</span><span class="seq-c">5415</span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const stepMag = sub === 'by1000' ? 1000 : sub === 'by100' ? 100 : sub === 'by10' ? 10 : sub === 'by1' ? 1 : [1000, 100, 10, 1][idx % 4];
          const isDown = idx % 3 === 2;
          const step = isDown ? -stepMag : stepMag;
          let start;
          if (isDown) {
            start = U.randInt(1000 + stepMag * 3 + 10, 9500);
          } else {
            start = U.randInt(1005, 9990 - stepMag * 3);
          }
          const seq = [start, start + step, start + step * 2, start + step * 3];
          const blankIdx = U.randInt(1, 3);
          const ans = seq[blankIdx];
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">${stepMag}씩 ${isDown ? '작아져요' : '커져요'}</div>` : '';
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
      id: '2-2-u1-l6',
      no: 6,
      title: '수의 크기를 비교해 볼까요',
      guide: '두 네 자리 수의 크기를 비교하여 ○ 안에 > 또는 < 를 써 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-cmp"><span>3525</span><span class="cmp-o">○</span><span>1746</span></div>`,
        right: () => `<div class="p-cmp"><span>3525</span><span class="cmp-o is-ans">&gt;</span><span>1746</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const same = idx % 4; // 0:다른천, 1:같은천, 2:같은천백, 3:같은천백십
          const th1 = U.randInt(1, 9), h1 = U.randInt(0, 9), t1 = U.randInt(0, 9), o1 = U.randInt(0, 9);
          let th2 = same >= 1 ? th1 : U.randInt(1, 9);
          let h2 = same >= 2 ? h1 : U.randInt(0, 9);
          let t2 = same >= 3 ? t1 : U.randInt(0, 9);
          let o2 = U.randInt(0, 9);
          const a = th1 * 1000 + h1 * 100 + t1 * 10 + o1;
          let b = th2 * 1000 + h2 * 100 + t2 * 10 + o2;
          while (a === b) {
            b = Math.min(9999, Math.max(1000, b + (U.randInt(0, 1) ? 1 : -1) * [1000, 100, 10, 1][same]));
          }
          const ans = a > b ? '>' : '<';
          const digs = (n) => [Math.floor(n / 1000), Math.floor((n % 1000) / 100), Math.floor((n % 100) / 10), n % 10];
          const da = digs(a), db = digs(b);
          const tbl = opts.hint === 'high' ? `
            <table class="tt-cmp-tbl">
              <tr><th>천</th><th>백</th><th>십</th><th>일</th><th class="sep"></th><th>천</th><th>백</th><th>십</th><th>일</th></tr>
              <tr><td>${da[0]}</td><td>${da[1]}</td><td>${da[2]}</td><td>${da[3]}</td><td class="sep">vs</td><td>${db[0]}</td><td>${db[1]}</td><td>${db[2]}</td><td>${db[3]}</td></tr>
            </table>` : '';
          return {
            key: `${a}-${b}`,
            answers: [ans],
            choices: ['>', '<'],
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o ${showAns ? 'is-ans' : ''}">${showAns ? ans : ''}</span><span class="cmp-n">${b}</span></div>
                ${tbl}
              </div>`,
            tabletPromptHtml: `<div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o">?</span><span class="cmp-n">${b}</span></div>${tbl}<div class="tb-q-text">알맞은 기호를 고르세요.</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 2단원: 곱셈구구 (9차시) ================= */
  const unit2Lessons = [
    makeDanLesson('2-2-u2-l1', 1, '2단 곱셈구구를 알아볼까요', '2단 곱셈구구를 완성하여 빈칸에 알맞은 수를 써 보세요.', [2], 8),
    makeDanLesson('2-2-u2-l2', 2, '5단 곱셈구구를 알아볼까요', '5단 곱셈구구를 완성하여 빈칸에 알맞은 수를 써 보세요.', [5], 8),
    makeDanLesson('2-2-u2-l3', 3, '3단, 6단 곱셈구구를 알아볼까요', '3단과 6단 곱셈구구의 빈칸에 알맞은 수를 써 보세요.', [3, 6], 10),
    makeDanLesson('2-2-u2-l4', 4, '4단, 8단 곱셈구구를 알아볼까요', '4단과 8단 곱셈구구의 빈칸에 알맞은 수를 써 보세요.', [4, 8], 10),
    makeDanLesson('2-2-u2-l5', 5, '7단 곱셈구구를 알아볼까요', '7단 곱셈구구를 완성하여 빈칸에 알맞은 수를 써 보세요.', [7], 8),
    makeDanLesson('2-2-u2-l6', 6, '9단 곱셈구구를 알아볼까요', '9단 곱셈구구를 완성하여 빈칸에 알맞은 수를 써 보세요.', [9], 8),
    {
      id: '2-2-u2-l7',
      no: 7,
      title: '1단 곱셈구구와 0의 곱을 알아볼까요',
      guide: '어떤 수에 1이나 0을 곱하면 얼마가 되는지 생각하며 빈칸을 채워 보세요.',
      defaultCount: 10,
      cols: 2,
      subtypes: [
        { id: 'd1', label: '1단 곱셈구구' },
        { id: 'd0', label: '0과의 곱' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="p-eq-line">1 × 4 = ? &nbsp;|&nbsp; 0 × 5 = ?</div>`,
        right: () => `<div class="p-eq-line">1 × 4 = <b class="tt-ans-txt">4</b> &nbsp;|&nbsp; 0 × 5 = <b class="tt-ans-txt">0</b></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const isZero = sub === 'd0' ? true : sub === 'd1' ? false : idx % 2 === 1;
          const n = U.randInt(1, 9);
          const a = isZero ? (idx % 4 === 1 ? 0 : n) : 1;
          const b = isZero ? (idx % 4 === 1 ? n : 0) : n;
          const prod = a * b;
          return {
            key: `${a}x${b}-${idx}`,
            answers: [String(prod)],
            printHtml: (showAns) => `<div class="p-eq-line">${a} <span class="op-mul">×</span> ${b} = ${V.blank(prod, showAns)}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} × ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u2-l8',
      no: 8,
      title: '곱셈표를 만들어 볼까요',
      guide: '곱셈표의 빈칸을 채우거나 여러 단의 곱셈구구를 풀어 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'table', label: '미니 곱셈표 빈칸' },
        { id: 'all_mix', label: '2~9단 종합 실전' }
      ],
      defaultSubtype: 'table',
      example: {
        left: () => V.miniMultTable([3, 4], [2, 3, 4], [[4, 3]], false),
        right: () => V.miniMultTable([3, 4], [2, 3, 4], [[4, 3]], true)
      },
      generate(count, opts) {
        const sub = opts.subtype || 'table';
        if (sub === 'all_mix') {
          return U.unique(count, (idx) => {
            const a = U.randInt(2, 9);
            const b = U.randInt(2, 9);
            const prod = a * b;
            const blankF = opts.hint === 'none' && idx % 4 === 2;
            return {
              key: `${a}x${b}-${blankF}`,
              answers: [String(blankF ? b : prod)],
              printHtml: (showAns) => `<div class="p-eq-line">${a} <span class="op-mul">×</span> ${blankF ? V.blank(b, showAns, 'sm') : b} = ${blankF ? prod : V.blank(prod, showAns)}</div>`,
              tabletPromptHtml: `<div class="p-eq-line is-lg">${a} × ${blankF ? '□' : b} = ${blankF ? prod : '□'}</div>`
            };
          }, (p) => p.key);
        }
        return U.unique(count, () => {
          const rStart = U.randInt(2, 7);
          const cStart = U.randInt(2, 6);
          const rows = [rStart, rStart + 1];
          const cols = [cStart, cStart + 1, cStart + 2];
          const b1 = [rows[0], cols[U.randInt(0, 2)]];
          const b2 = [rows[1], cols[U.randInt(0, 2)]];
          const blanks = [b1, b2];
          const ans1 = b1[0] * b1[1];
          const ans2 = b2[0] * b2[1];
          return {
            key: `mt-${rStart}-${cStart}-${b1.join('')}-${b2.join('')}`,
            answers: [String(ans1), String(ans2)],
            inputLabels: [`${b1[0]}×${b1[1]}`, `${b2[0]}×${b2[1]}`],
            answerDisplay: `${ans1}, ${ans2}`,
            printHtml: (showAns) => V.miniMultTable(rows, cols, blanks, showAns),
            tabletPromptHtml: `${V.miniMultTable(rows, cols, blanks, false)}<div class="tb-q-text">빈칸 2곳의 곱을 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u2-l9',
      no: 9,
      title: '곱셈구구를 이용하여 문제를 해결해 볼까요',
      guide: '문제를 잘 읽고 곱셈구구를 이용하여 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-word-q">연필 1자루는 8cm입니다. 2자루의 길이는?</div>`,
        right: () => `<div class="p-eq-line">8 × 2 = <b class="tt-ans-txt">16</b>cm</div>`
      },
      generate(count, opts) {
        const gens = [
          () => {
            const len = U.randInt(4, 9), n = U.randInt(2, 6);
            return { k: `p-${len}-${n}`, q: `연필 한 자루의 길이는 <b>${len}cm</b>입니다. 연필 <b>${n}</b>자루를 이어 붙인 길이는?`, unit: 'cm', ans: len * n, h: `${len} × ${n}` };
          },
          () => {
            const b = U.randInt(2, 6), c = U.randInt(2, 7);
            return { k: `car-${b}-${c}`, q: `장난감 자동차 한 대에 건전지가 <b>${b}</b>개 들어갑니다. <b>${c}</b>대에 필요한 건전지는?`, unit: '개', ans: b * c, h: `${b} × ${c}` };
          },
          () => {
            const per = U.randInt(3, 8), bag = U.randInt(2, 8);
            return { k: `bag-${per}-${bag}`, q: `귤이 한 봉지에 <b>${per}</b>개씩 들어 있습니다. <b>${bag}</b>봉지에 담긴 귤은 모두 몇 개?`, unit: '개', ans: per * bag, h: `${per} × ${bag}` };
          },
          () => {
            const age = U.randInt(6, 9), t = U.randInt(4, 6);
            return { k: `age-${age}-${t}`, q: `민수는 <b>${age}</b>살입니다. 이모의 나이는 민수 나이의 <b>${t}</b>배입니다. 이모는 몇 살?`, unit: '살', ans: age * t, h: `${age} × ${t}` };
          },
          () => {
            const a = U.randInt(3, 6), b = U.randInt(2, 5), e = U.randInt(1, 5);
            return { k: `add-${a}-${b}-${e}`, q: `사탕이 <b>${a}</b>개씩 <b>${b}</b>봉지 있고, 낱개로 <b>${e}</b>개 더 있습니다. 모두 몇 개?`, unit: '개', ans: a * b + e, h: `(${a} × ${b}) + ${e}` };
          },
          () => {
            const a = U.randInt(4, 7), b = U.randInt(3, 6), e = U.randInt(1, 4);
            return { k: `sub-${a}-${b}-${e}`, q: `젤리가 <b>${a}</b>개씩 <b>${b}</b>줄 있었는데 <b>${e}</b>개를 먹었습니다. 남은 젤리는?`, unit: '개', ans: a * b - e, h: `(${a} × ${b}) − ${e}` };
          }
        ];
        return U.unique(count, (idx) => {
          const item = gens[idx % gens.length]();
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">식: ${item.h} = □</div>` : '';
          return {
            key: item.k,
            answers: [String(item.ans)],
            answerDisplay: `${item.ans}${item.unit}`,
            printHtml: (showAns) => `
              <div class="p-col-center p-word-wrap">
                <div class="p-word-q">${item.q}</div>
                ${hint}
                <div class="p-eq-side">${V.blank(item.ans, showAns, 'wide')} <span>${item.unit}</span></div>
              </div>`,
            tabletPromptHtml: `<div class="p-word-q is-lg">${item.q}</div>${hint}<div class="tb-q-text">답(${item.unit})을 숫자로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 3단원: 길이 재기 (3차시 — PDF 1, 3, 4차시) ================= */
  const unit3Lessons = [
    {
      id: '2-2-u3-l1',
      no: 1,
      title: 'cm보다 더 큰 단위를 알아볼까요',
      guide: '1m = 100cm임을 기억하여 알맞은 수를 빈칸에 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">100cm → ${V.blank('?', false, 'sm')}m</div>`,
        right: () => `<div class="p-eq-line">100cm → <span class="tt-ans-pill">1</span>m</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const mode = idx % 4;
          if (mode === 0) {
            const m = U.randInt(2, 9);
            return {
              key: `c2m-${m}`,
              answers: [String(m)],
              answerDisplay: `${m}m`,
              printHtml: (showAns) => `<div class="p-eq-line">${m * 100}cm → ${V.blank(m, showAns, 'sm')}m</div>`,
              tabletPromptHtml: `<div class="p-eq-line is-lg">${m * 100}cm = □ m</div>`
            };
          }
          if (mode === 1) {
            const m = U.randInt(1, 9);
            return {
              key: `m2c-${m}`,
              answers: [String(m * 100)],
              answerDisplay: `${m * 100}cm`,
              printHtml: (showAns) => `<div class="p-eq-line">${m}m → ${V.blank(m * 100, showAns, 'wide')}cm</div>`,
              tabletPromptHtml: `<div class="p-eq-line is-lg">${m}m = □ cm</div>`
            };
          }
          const m = U.randInt(1, 8);
          const cm = U.randInt(5, 95);
          if (mode === 2) {
            return {
              key: `mix1-${m}-${cm}`,
              answers: [String(m), String(cm)],
              inputLabels: ['m', 'cm'],
              answerDisplay: `${m}m ${cm}cm`,
              printHtml: (showAns) => `<div class="p-eq-line is-sm">${m * 100 + cm}cm = ${V.blank(m, showAns, 'sm')}m ${V.blank(cm, showAns, 'sm')}cm</div>`,
              tabletPromptHtml: `<div class="p-eq-line is-lg">${m * 100 + cm}cm = □m □cm</div>`
            };
          }
          return {
            key: `mix2-${m}-${cm}`,
            answers: [String(m * 100 + cm)],
            answerDisplay: `${m * 100 + cm}cm`,
            printHtml: (showAns) => `<div class="p-eq-line is-sm">${m}m ${cm}cm = ${V.blank(m * 100 + cm, showAns, 'wide')}cm</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${m}m ${cm}cm = □ cm</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u3-l3',
      no: 3,
      title: '길이의 합을 구해 볼까요',
      guide: 'm는 m끼리, cm는 cm끼리 더하여 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line is-sm">1m 24cm + 1m 10cm</div>`,
        right: () => `<div class="p-eq-line is-sm"><b class="tt-ans-txt">2</b>m <b class="tt-ans-txt">34</b>cm</div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const allowCarry = opts.hint === 'none';
          const m1 = U.randInt(1, 4);
          const m2 = U.randInt(1, 4);
          let c1, c2;
          if (allowCarry) {
            c1 = U.randInt(45, 85);
            c2 = U.randInt(100 - c1 + 5, 85);
          } else {
            c1 = U.randInt(10, 60);
            c2 = U.randInt(10, 95 - c1);
          }
          const totalCm = (m1 + m2) * 100 + c1 + c2;
          const am = Math.floor(totalCm / 100);
          const ac = totalCm % 100;
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">${m1}m+${m2}m, ${c1}cm+${c2}cm</div>` : '';
          return {
            key: `${m1}-${c1}+${m2}-${c2}`,
            answers: [String(am), String(ac)],
            inputLabels: ['m', 'cm'],
            answerDisplay: `${am}m ${ac}cm`,
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-eq-line is-sm">${m1}m ${c1}cm <span class="op-plus">+</span> ${m2}m ${c2}cm</div>
                ${hint}
                <div class="p-eq-side">= ${V.blank(am, showAns, 'sm')}m ${V.blank(ac, showAns, 'wide')}cm</div>
              </div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${m1}m ${c1}cm + ${m2}m ${c2}cm</div>${hint}<div class="tb-q-text">몇 m 몇 cm인지 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u3-l4',
      no: 4,
      title: '길이의 차를 구해 볼까요',
      guide: 'm는 m끼리, cm는 cm끼리 빼어 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line is-sm">3m 50cm − 1m 20cm</div>`,
        right: () => `<div class="p-eq-line is-sm"><b class="tt-ans-txt">2</b>m <b class="tt-ans-txt">30</b>cm</div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const allowBorrow = opts.hint === 'none';
          let m1, c1, m2, c2;
          if (allowBorrow) {
            m1 = U.randInt(3, 7);
            m2 = U.randInt(1, m1 - 2);
            c1 = U.randInt(10, 40);
            c2 = U.randInt(c1 + 10, 85);
          } else {
            m1 = U.randInt(3, 8);
            m2 = U.randInt(1, m1 - 1);
            c1 = U.randInt(35, 90);
            c2 = U.randInt(10, c1 - 5);
          }
          const diffCm = (m1 * 100 + c1) - (m2 * 100 + c2);
          const am = Math.floor(diffCm / 100);
          const ac = diffCm % 100;
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">${m1}m−${m2}m, ${c1}cm−${c2}cm</div>` : '';
          return {
            key: `${m1}-${c1}-${m2}-${c2}`,
            answers: [String(am), String(ac)],
            inputLabels: ['m', 'cm'],
            answerDisplay: `${am}m ${ac}cm`,
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-eq-line is-sm">${m1}m ${c1}cm <span class="op-minus">−</span> ${m2}m ${c2}cm</div>
                ${hint}
                <div class="p-eq-side">= ${V.blank(am, showAns, 'sm')}m ${V.blank(ac, showAns, 'wide')}cm</div>
              </div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${m1}m ${c1}cm − ${m2}m ${c2}cm</div>${hint}<div class="tb-q-text">몇 m 몇 cm인지 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 4단원: 시각과 시간 (5차시) ================= */
  const unit4Lessons = [
    {
      id: '2-2-u4-l1',
      no: 1,
      title: '몇 시 몇 분을 읽어 볼까요(1)',
      guide: '시계의 짧은바늘(시)과 긴바늘(분)을 보고 5분 단위 시각을 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => V.analogClock(12, 5, { size: 78, showMinHelper: true }),
        right: () => `<div class="p-eq-line"><b class="tt-ans-txt">12</b>시 <b class="tt-ans-txt">5</b>분</div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const h = U.randInt(1, 12);
          const m = U.randInt(1, 11) * 5;
          const helper = opts.hint === 'high';
          return {
            key: `5m-${h}-${m}`,
            answers: [String(h), String(m)],
            inputLabels: ['시', '분'],
            answerDisplay: `${h}시 ${m}분`,
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${V.analogClock(h, m, { size: 98, showMinHelper: helper })}
                <div class="p-eq-side">${V.blank(h, showAns, 'sm')}시 ${V.blank(m, showAns, 'sm')}분</div>
              </div>`,
            tabletPromptHtml: `${V.analogClock(h, m, { size: 128, showMinHelper: helper })}<div class="tb-q-text">몇 시 몇 분인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u4-l2',
      no: 2,
      title: '몇 시 몇 분을 읽어 볼까요(2)',
      guide: '작은 눈금 1칸은 1분입니다. 시계가 가리키는 시각을 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => V.analogClock(3, 17, { size: 78, showMinHelper: true }),
        right: () => `<div class="p-eq-line"><b class="tt-ans-txt">3</b>시 <b class="tt-ans-txt">17</b>분</div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const h = U.randInt(1, 12);
          let m = U.randInt(1, 59);
          while (m % 5 === 0) m = U.randInt(1, 59);
          const helper = opts.hint === 'high';
          return {
            key: `1m-${h}-${m}`,
            answers: [String(h), String(m)],
            inputLabels: ['시', '분'],
            answerDisplay: `${h}시 ${m}분`,
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${V.analogClock(h, m, { size: 98, showMinHelper: helper })}
                <div class="p-eq-side">${V.blank(h, showAns, 'sm')}시 ${V.blank(m, showAns, 'sm')}분</div>
              </div>`,
            tabletPromptHtml: `${V.analogClock(h, m, { size: 128, showMinHelper: helper })}<div class="tb-q-text">몇 시 몇 분인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u4-l3',
      no: 3,
      title: '여러 가지 방법으로 시각을 읽어 볼까요',
      guide: '시각을 "몇 시 몇 분 전"으로 나타내어 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.analogClock(3, 50, { size: 74 })} <span>3시 50분</span></div>`,
        right: () => `<div class="p-eq-line">4시 <span class="tt-ans-pill">10</span>분 전</div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const h = U.randInt(1, 12);
          const nextH = h === 12 ? 1 : h + 1;
          const m = U.pick([40, 45, 50, 55, 42, 48, 52, 57]);
          const beforeMin = 60 - m;
          const helper = opts.hint === 'high';
          return {
            key: `bf-${h}-${m}`,
            answers: [String(nextH), String(beforeMin)],
            inputLabels: ['몇 시', '몇 분 전'],
            answerDisplay: `${nextH}시 ${beforeMin}분 전`,
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${V.analogClock(h, m, { size: 92, showMinHelper: helper })}
                <div class="p-col-center">
                  <div class="mini-sub">${h}시 ${m}분</div>
                  <div class="p-eq-side">${V.blank(nextH, showAns, 'sm')}시 ${V.blank(beforeMin, showAns, 'sm')}분 전</div>
                </div>
              </div>`,
            tabletPromptHtml: `${V.analogClock(h, m, { size: 120, showMinHelper: helper })}<div class="tb-q-text">${h}시 ${m}분은 □시 □분 전인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u4-l4',
      no: 4,
      title: '1시간을 알아볼까요',
      guide: '1시간 = 60분임을 이용하여 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line is-sm">80분 = ?시간 ?분</div>`,
        right: () => `<div class="p-eq-line is-sm"><b class="tt-ans-txt">1</b>시간 <b class="tt-ans-txt">20</b>분</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const toMin = idx % 2 === 1;
          const hr = U.randInt(1, 3);
          const min = U.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
          const total = hr * 60 + min;
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">1시간 = 60분</div>` : '';
          if (toMin) {
            return {
              key: `tm-${hr}-${min}`,
              answers: [String(total)],
              answerDisplay: `${total}분`,
              printHtml: (showAns) => `<div class="p-col-center"><div class="p-eq-line is-sm">${hr}시간 ${min}분 = ${V.blank(total, showAns, 'wide')}분</div>${hint}</div>`,
              tabletPromptHtml: `<div class="p-eq-line is-lg">${hr}시간 ${min}분 = □분</div>${hint}`
            };
          }
          return {
            key: `th-${hr}-${min}`,
            answers: [String(hr), String(min)],
            inputLabels: ['시간', '분'],
            answerDisplay: `${hr}시간 ${min}분`,
            printHtml: (showAns) => `<div class="p-col-center"><div class="p-eq-line is-sm">${total}분 = ${V.blank(hr, showAns, 'sm')}시간 ${V.blank(min, showAns, 'sm')}분</div>${hint}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${total}분 = □시간 □분</div>${hint}`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u4-l5',
      no: 5,
      title: '걸린 시간을 알아볼까요',
      guide: '시작한 시각과 끝난 시각을 보고 걸린 시간을 구해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="tt-clock-pair">${V.analogClock(8, 0, { size: 58 })}<span class="ex-arr">→</span>${V.analogClock(9, 10, { size: 58 })}</div>`,
        right: () => `<div class="p-eq-line is-sm"><b class="tt-ans-txt">1</b>시간 <b class="tt-ans-txt">10</b>분</div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const sh = U.randInt(1, 9);
          const sm = U.pick([0, 10, 15, 20, 30, 40, 45]);
          const durMin = U.pick([20, 30, 40, 50, 70, 80, 90, 100, 110]);
          const startTotal = sh * 60 + sm;
          const endTotal = startTotal + durMin;
          const eh = Math.floor(endTotal / 60);
          const em = endTotal % 60;
          const dH = Math.floor(durMin / 60);
          const dM = durMin % 60;
          const helper = opts.hint === 'high';
          const showTextTime = opts.hint !== 'none';
          const clocks = `
            <div class="tt-clock-pair">
              <div class="tc-side">${V.analogClock(sh, sm, { size: 68, showMinHelper: helper })}${showTextTime ? `<span class="mini-sub">${sh}시 ${sm === 0 ? '' : sm + '분'}</span>` : ''}</div>
              <span class="p-mid-arr">→</span>
              <div class="tc-side">${V.analogClock(eh, em, { size: 68, showMinHelper: helper })}${showTextTime ? `<span class="mini-sub">${eh}시 ${em === 0 ? '' : em + '분'}</span>` : ''}</div>
            </div>`;
          if (dH === 0) {
            return {
              key: `el-${sh}-${sm}-${durMin}`,
              answers: [String(dM)],
              answerDisplay: `${dM}분`,
              printHtml: (showAns) => `<div class="p-col-center">${clocks}<div class="p-eq-side">걸린 시간: ${V.blank(dM, showAns, 'sm')}분</div></div>`,
              tabletPromptHtml: `${clocks}<div class="tb-q-text">걸린 시간은 몇 분인가요?</div>`
            };
          }
          return {
            key: `el-${sh}-${sm}-${durMin}`,
            answers: [String(dH), String(dM)],
            inputLabels: ['시간', '분'],
            answerDisplay: `${dH}시간 ${dM}분`,
            printHtml: (showAns) => `<div class="p-col-center">${clocks}<div class="p-eq-side">${V.blank(dH, showAns, 'sm')}시간 ${V.blank(dM, showAns, 'sm')}분</div></div>`,
            tabletPromptHtml: `${clocks}<div class="tb-q-text">걸린 시간은 몇 시간 몇 분인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u4-l6',
      no: 6,
      title: '하루의 시간을 알아볼까요',
      guide: '하루 = 24시간(오전 12시간 + 오후 12시간)임을 이용하여 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line is-sm">24시간 = ${V.blank('?', false, 'sm')}일</div>`,
        right: () => `<div class="p-eq-line is-sm">24시간 = <span class="tt-ans-pill">1</span>일</div>`
      },
      generate(count, opts) {
        const dayBar = `<div class="tt-daybar"><span class="db-am">오전 12시간</span><span class="db-pm">오후 12시간</span></div>`;
        return U.unique(count, (idx) => {
          const mode = idx % 3;
          const showBar = opts.hint === 'high';
          if (mode === 0) {
            const d = U.randInt(1, 2);
            const h = U.pick([2, 4, 6, 8, 10, 12, 15, 18]);
            const tot = d * 24 + h;
            return {
              key: `dh-${tot}`,
              answers: [String(d), String(h)],
              inputLabels: ['일', '시간'],
              answerDisplay: `${d}일 ${h}시간`,
              printHtml: (showAns) => `<div class="p-col-center">${showBar ? dayBar : ''}<div class="p-eq-line is-sm">${tot}시간 = ${V.blank(d, showAns, 'sm')}일 ${V.blank(h, showAns, 'sm')}시간</div></div>`,
              tabletPromptHtml: `${dayBar}<div class="p-eq-line is-lg">${tot}시간 = □일 □시간</div>`
            };
          }
          if (mode === 1) {
            const d = U.randInt(1, 2);
            const h = U.pick([3, 5, 6, 8, 10, 12]);
            const tot = d * 24 + h;
            return {
              key: `hd-${tot}`,
              answers: [String(tot)],
              answerDisplay: `${tot}시간`,
              printHtml: (showAns) => `<div class="p-col-center">${showBar ? dayBar : ''}<div class="p-eq-line is-sm">${d}일 ${h}시간 = ${V.blank(tot, showAns, 'wide')}시간</div></div>`,
              tabletPromptHtml: `${dayBar}<div class="p-eq-line is-lg">${d}일 ${h}시간 = □시간</div>`
            };
          }
          const d = U.randInt(2, 4);
          return {
            key: `ed-${d}-${idx}`,
            answers: [String(d * 24)],
            answerDisplay: `${d * 24}시간`,
            printHtml: (showAns) => `<div class="p-col-center">${showBar ? dayBar : ''}<div class="p-eq-line is-sm">${d}일 = ${V.blank(d * 24, showAns, 'wide')}시간</div></div>`,
            tabletPromptHtml: `${dayBar}<div class="p-eq-line is-lg">${d}일 = □시간</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u4-l7',
      no: 7,
      title: '달력을 알아볼까요',
      guide: '달력을 완성하거나 질문에 알맞은 날짜·수를 빈칸에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'fill', label: '달력 빈 날짜 채우기' },
        { id: 'read', label: '달력 날짜 읽기' },
        { id: 'period', label: '1주일·1년 변환' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="p-text-q">1주일 = ${V.blank('?', false, 'sm')}일 &nbsp;|&nbsp; 1년 = ${V.blank('?', false, 'sm')}개월</div>`,
        right: () => `<div class="p-text-q">1주일 = <b class="tt-ans-txt">7</b>일 &nbsp;|&nbsp; 1년 = <b class="tt-ans-txt">12</b>개월</div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        const dows = ['일', '월', '화', '수', '목', '금', '토'];
        const months = [
          { m: 3, days: 31 }, { m: 4, days: 30 }, { m: 5, days: 31 },
          { m: 6, days: 30 }, { m: 7, days: 31 }, { m: 9, days: 30 }, { m: 10, days: 31 }
        ];
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? ['fill', 'read', 'period'][idx % 3] : sub;
          if (mode === 'period') {
            const pKind = idx % 4;
            if (pKind === 0) {
              const w = U.randInt(2, 5);
              return {
                key: `pw-${w}-${idx}`,
                answers: [String(w * 7)],
                answerDisplay: `${w * 7}일`,
                printHtml: (showAns) => `<div class="p-eq-line is-sm">${w}주일 = ${V.blank(w * 7, showAns, 'sm')}일</div>`,
                tabletPromptHtml: `<div class="p-eq-line is-lg">${w}주일 = □일</div><div class="tb-q-text">1주일은 7일입니다.</div>`
              };
            }
            if (pKind === 1) {
              const w = U.randInt(2, 5);
              return {
                key: `wd-${w}-${idx}`,
                answers: [String(w)],
                answerDisplay: `${w}주일`,
                printHtml: (showAns) => `<div class="p-eq-line is-sm">${w * 7}일 = ${V.blank(w, showAns, 'sm')}주일</div>`,
                tabletPromptHtml: `<div class="p-eq-line is-lg">${w * 7}일 = □주일</div>`
              };
            }
            if (pKind === 2) {
              const y = U.randInt(2, 4);
              return {
                key: `py-${y}-${idx}`,
                answers: [String(y * 12)],
                answerDisplay: `${y * 12}개월`,
                printHtml: (showAns) => `<div class="p-eq-line is-sm">${y}년 = ${V.blank(y * 12, showAns, 'sm')}개월</div>`,
                tabletPromptHtml: `<div class="p-eq-line is-lg">${y}년 = □개월</div><div class="tb-q-text">1년은 12개월입니다.</div>`
              };
            }
            const y = U.randInt(1, 3), m = U.randInt(1, 11), tot = y * 12 + m;
            return {
              key: `ym-${y}-${m}`,
              answers: [String(y), String(m)],
              inputLabels: ['년', '개월'],
              answerDisplay: `${y}년 ${m}개월`,
              printHtml: (showAns) => `<div class="p-eq-line is-sm">${tot}개월 = ${V.blank(y, showAns, 'sm')}년 ${V.blank(m, showAns, 'sm')}개월</div>`,
              tabletPromptHtml: `<div class="p-eq-line is-lg">${tot}개월 = □년 □개월</div>`
            };
          }

          const mo = U.pick(months);
          const startDow = U.randInt(0, 6);
          if (mode === 'fill') {
            const b1 = U.randInt(5, 13);
            const b2 = U.randInt(18, 27);
            return {
              key: `cf-${mo.m}-${startDow}-${b1}-${b2}`,
              answers: [String(b1), String(b2)],
              inputLabels: ['첫째 빈칸', '둘째 빈칸'],
              answerDisplay: `${b1}일, ${b2}일`,
              printHtml: (showAns) => V.calendarGrid(mo.m, startDow, mo.days, { blanks: [b1, b2], showAns, compact: true }),
              tabletPromptHtml: `${V.calendarGrid(mo.m, startDow, mo.days, { blanks: [b1, b2] })}<div class="tb-q-text">달력의 빈칸 날짜 2개를 차례로 쓰세요.</div>`
            };
          }
          // read
          const askType = idx % 3;
          if (askType === 0) {
            return {
              key: `cr-last-${mo.m}-${startDow}-${idx}`,
              answers: [String(mo.days)],
              answerDisplay: `${mo.days}일`,
              printHtml: (showAns) => `
                <div class="p-col-center" style="gap:4px;">
                  ${V.calendarGrid(mo.m, startDow, mo.days, { compact: true })}
                  <div class="p-text-q">${mo.m}월의 마지막 날은 ${V.blank(mo.days, showAns, 'sm')}일</div>
                </div>`,
              tabletPromptHtml: `${V.calendarGrid(mo.m, startDow, mo.days)}<div class="tb-q-text">${mo.m}월의 마지막 날은 며칠인가요?</div>`
            };
          }
          if (askType === 1) {
            const d = U.randInt(2, 18);
            const dowName = dows[(startDow + d - 1) % 7];
            return {
              key: `cr-w-${mo.m}-${startDow}-${d}`,
              answers: [String(d + 7)],
              answerDisplay: `${d + 7}일`,
              printHtml: (showAns) => `
                <div class="p-col-center" style="gap:4px;">
                  ${V.calendarGrid(mo.m, startDow, mo.days, { highlightDays: [d], compact: true })}
                  <div class="p-text-q">${d}일(${dowName})의 1주일 뒤는 ${V.blank(d + 7, showAns, 'sm')}일</div>
                </div>`,
              tabletPromptHtml: `${V.calendarGrid(mo.m, startDow, mo.days, { highlightDays: [d] })}<div class="tb-q-text">${d}일(${dowName})의 1주일 뒤는 며칠인가요?</div>`
            };
          }
          const targetDow = U.randInt(0, 6);
          const first = 1 + ((targetDow - startDow + 7) % 7);
          const second = first + 7;
          return {
            key: `cr-2nd-${mo.m}-${startDow}-${targetDow}`,
            answers: [String(second)],
            answerDisplay: `${second}일`,
            printHtml: (showAns) => `
              <div class="p-col-center" style="gap:4px;">
                ${V.calendarGrid(mo.m, startDow, mo.days, { compact: true })}
                <div class="p-text-q">둘째 주 ${dows[targetDow]}요일은 ${V.blank(second, showAns, 'sm')}일</div>
              </div>`,
            tabletPromptHtml: `${V.calendarGrid(mo.m, startDow, mo.days)}<div class="tb-q-text">${mo.m}월의 둘째 주 ${dows[targetDow]}요일은 며칠인가요?</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 5단원: 표와 그래프 (5차시) ================= */
  const unit5Lessons = [
    {
      id: '2-2-u5-l1',
      no: 1,
      title: '자료를 보고 표로 나타내 볼까요',
      guide: '그림 자료를 세어 각 항목의 수와 합계를 표에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">자료 세기 → 표 완성</div>`,
        right: () => `<div class="p-text-q">항목별 수 + <b>합계</b></div>`
      },
      generate(count) {
        const cats = [
          [{ shape: 'star', color: '#f59e0b', name: '별' }, { shape: 'heart', color: '#ef4444', name: '하트' }, { shape: 'dot', color: '#0ea5e9', name: '원' }],
          [{ shape: 'tri', color: '#10b981', name: '세모' }, { shape: 'dot', color: '#ec4899', name: '원' }, { shape: 'star', color: '#6366f1', name: '별' }]
        ];
        return U.unique(count, (idx) => {
          const cat = cats[idx % cats.length];
          const c = [U.randInt(2, 4), U.randInt(2, 4), U.randInt(1, 3)];
          const sum = c[0] + c[1] + c[2];
          const pool = U.shuffle([...Array(c[0]).fill(cat[0]), ...Array(c[1]).fill(cat[1]), ...Array(c[2]).fill(cat[2])]);
          const tray = pool.map((it) => V.icon(it.shape, it.color, 17)).join('');
          const tbl = (showAns) => `
            <table class="tt-data-tbl">
              <tr><th>종류</th>${cat.map((x) => `<th>${V.icon(x.shape, x.color, 14)}</th>`).join('')}<th>합계</th></tr>
              <tr><th>수</th>${c.map((v) => `<td class="dt-blank ${showAns ? 'is-ans' : ''}">${showAns ? v : ''}</td>`).join('')}<td class="dt-blank ${showAns ? 'is-ans' : ''}">${showAns ? sum : ''}</td></tr>
            </table>`;
          return {
            key: `tg-${c.join('')}-${idx}`,
            answers: [...c.map(String), String(sum)],
            inputLabels: [...cat.map((x) => x.name), '합계'],
            answerDisplay: `${c.join(', ')} (합계 ${sum})`,
            printHtml: (showAns) => `<div class="p-col-center" style="width:100%; gap:5px;"><div class="tt-sort-tray is-dense">${tray}</div>${tbl(showAns)}</div>`,
            tabletPromptHtml: `<div class="tt-sort-tray">${tray}</div>${tbl(false)}<div class="tb-q-text">항목별 수와 합계를 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u5-l2',
      no: 2,
      title: '자료를 조사하여 표로 나타내 볼까요',
      guide: '조사한 결과표를 보고 각 항목의 학생 수와 합계를 표에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">민수:축구 · 지아:줄넘기 …</div>`,
        right: () => `<div class="p-text-q">종류별 수와 <b>합계</b> 계산</div>`
      },
      generate(count) {
        const themes = [
          { title: '좋아하는 운동', items: ['줄넘기', '축구', '야구'] },
          { title: '좋아하는 과일', items: ['사과', '포도', '딸기'] },
          { title: '가고 싶은 곳', items: ['바다', '산', '공원'] }
        ];
        const names = ['민수', '지아', '서준', '하은', '도윤', '서연', '시우', '예린', '지호', '수아', '유준', '채원'];
        return U.unique(count, (idx) => {
          const th = themes[idx % themes.length];
          const c = [U.randInt(2, 4), U.randInt(2, 4), U.randInt(2, 3)];
          const sum = c[0] + c[1] + c[2];
          const picks = U.shuffle([...Array(c[0]).fill(th.items[0]), ...Array(c[1]).fill(th.items[1]), ...Array(c[2]).fill(th.items[2])]);
          const cards = picks.map((v, i) => `<span class="tt-survey-chip"><b>${names[i]}</b>:${v}</span>`).join('');
          const tbl = (showAns) => `
            <table class="tt-data-tbl">
              <tr>${th.items.map((x) => `<th>${x}</th>`).join('')}<th>합계</th></tr>
              <tr>${c.map((v) => `<td class="dt-blank ${showAns ? 'is-ans' : ''}">${showAns ? v : ''}</td>`).join('')}<td class="dt-blank ${showAns ? 'is-ans' : ''}">${showAns ? sum : ''}</td></tr>
            </table>`;
          return {
            key: `sv-${idx}-${c.join('')}`,
            answers: [...c.map(String), String(sum)],
            inputLabels: [...th.items, '합계'],
            answerDisplay: `${th.items.map((n, i) => `${n} ${c[i]}`).join(', ')} (합계 ${sum})`,
            printHtml: (showAns) => `<div class="p-col-center" style="width:100%; gap:5px;"><div class="tt-survey-grid">${cards}</div>${tbl(showAns)}</div>`,
            tabletPromptHtml: `<div class="tt-survey-grid">${cards}</div>${tbl(false)}<div class="tb-q-text">항목별 수와 합계를 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u5-l3',
      no: 3,
      title: '자료를 분류하여 그래프로 나타내 볼까요',
      guide: '표를 보고 그래프의 빈 칸에 알맞은 개수만큼 ○를 그려 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">사과 3 → 사과 칸에 ○ 3개</div>`,
        right: () => V.dotGraph('', ['사과', '배'], [3, 2], { maxVal: 4, compact: true })
      },
      generate(count) {
        const themes = [
          { title: '좋아하는 과일', items: ['사과', '바나나', '포도'] },
          { title: '좋아하는 꽃', items: ['장미', '백합', '튤립'] },
          { title: '좋아하는 색', items: ['빨강', '파랑', '노랑'] }
        ];
        return U.unique(count, (idx) => {
          const th = themes[idx % themes.length];
          const c = [U.randInt(1, 5), U.randInt(1, 5), U.randInt(1, 5)];
          const blankCol = idx % 3;
          const tbl = `
            <table class="tt-data-tbl is-sm">
              <tr>${th.items.map((x) => `<th>${x}</th>`).join('')}</tr>
              <tr>${c.map((v) => `<td>${v}</td>`).join('')}</tr>
            </table>`;
          return {
            key: `dg-${idx}-${c.join('')}`,
            answers: [String(c[blankCol])],
            answerDisplay: `${th.items[blankCol]} ○ ${c[blankCol]}개`,
            printHtml: (showAns) => `
              <div class="p-col-center" style="width:100%; gap:4px;">
                ${tbl}
                ${V.dotGraph('', th.items, c, { maxVal: 5, blankCols: [blankCol], showAns, compact: true })}
              </div>`,
            tabletPromptHtml: `${tbl}${V.dotGraph(th.title, th.items, c, { maxVal: 5, blankCols: [blankCol] })}<div class="tb-q-text"><b>${th.items[blankCol]}</b> 칸에 ○를 몇 개 그려야 할까요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u5-l4',
      no: 4,
      title: '표와 그래프를 보고 무엇을 알 수 있을까요',
      guide: '그래프를 보고 질문에 알맞게 답해 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'item', label: '가장 많은·적은 항목' },
        { id: 'calc', label: '차이·합계 구하기' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => V.dotGraph('', ['장미', '백합', '목련'], [3, 2, 5], { maxVal: 5, compact: true }),
        right: () => `<div class="p-text-q">가장 많은 꽃 → <span class="tt-ans-pill">목련</span></div>`
      },
      generate(count, opts) {
        const themes = [
          { title: '좋아하는 꽃', items: ['장미', '백합', '목련', '튤립'] },
          { title: '좋아하는 과일', items: ['사과', '포도', '딸기', '수박'] },
          { title: '좋아하는 동물', items: ['강아지', '고양이', '토끼', '판다'] }
        ];
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const th = themes[idx % themes.length];
          const nums = U.shuffle([1, 2, 3, 4, 5]).slice(0, 4);
          const maxV = Math.max(...nums);
          const minV = Math.min(...nums);
          const maxName = th.items[nums.indexOf(maxV)];
          const minName = th.items[nums.indexOf(minV)];
          const sum = nums.reduce((a, b) => a + b, 0);
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'item' : 'calc') : sub;
          const graph = V.dotGraph('', th.items, nums, { maxVal: 5, compact: true });
          if (mode === 'item') {
            const askMost = idx % 4 < 2;
            const ans = askMost ? maxName : minName;
            const q = askMost ? '가장 많은 것은?' : '가장 적은 것은?';
            return {
              key: `gi-${nums.join('')}-${askMost}`,
              answers: [ans],
              choices: th.items,
              printHtml: (showAns) => `<div class="p-col-center" style="width:100%; gap:4px;">${graph}<div class="p-text-q">${q} ${V.blank(ans, showAns, 'wide')}</div></div>`,
              tabletPromptHtml: `${V.dotGraph(th.title, th.items, nums, { maxVal: 5 })}<div class="tb-q-text">${q}</div>`
            };
          }
          const askDiff = idx % 4 === 1;
          const ans = askDiff ? maxV - minV : sum;
          const q = askDiff ? '가장 많은 것과 적은 것의 차?' : '전체 합계는?';
          return {
            key: `gc-${nums.join('')}-${askDiff}`,
            answers: [String(ans)],
            answerDisplay: `${ans}명`,
            printHtml: (showAns) => `<div class="p-col-center" style="width:100%; gap:4px;">${graph}<div class="p-text-q">${q} ${V.blank(ans, showAns, 'sm')}명</div></div>`,
            tabletPromptHtml: `${V.dotGraph(th.title, th.items, nums, { maxVal: 5 })}<div class="tb-q-text">${q}</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u5-l5',
      no: 5,
      title: '표와 그래프로 나타내 볼까요',
      guide: '그래프를 보고 각 항목의 수와 합계를 표의 빈칸에 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => V.dotGraph('', ['A', 'B', 'C'], [2, 4, 1], { maxVal: 4, compact: true }),
        right: () => `<div class="p-text-q">A 2 · B 4 · C 1 · 합계 <b>7</b></div>`
      },
      generate(count) {
        const themes = [
          ['줄넘기', '달리기', '축구'],
          ['사과', '바나나', '키위'],
          ['버스', '지하철', '자전거']
        ];
        return U.unique(count, (idx) => {
          const items = themes[idx % themes.length];
          const nums = [U.randInt(1, 5), U.randInt(1, 5), U.randInt(1, 5)];
          const sum = nums[0] + nums[1] + nums[2];
          const graph = V.dotGraph('', items, nums, { maxVal: 5, compact: true });
          const tbl = (showAns) => `
            <table class="tt-data-tbl is-sm">
              <tr>${items.map((x) => `<th>${x}</th>`).join('')}<th>합계</th></tr>
              <tr>${nums.map((v) => `<td class="dt-blank ${showAns ? 'is-ans' : ''}">${showAns ? v : ''}</td>`).join('')}<td class="dt-blank ${showAns ? 'is-ans' : ''}">${showAns ? sum : ''}</td></tr>
            </table>`;
          return {
            key: `g2t-${idx}-${nums.join('')}`,
            answers: [...nums.map(String), String(sum)],
            inputLabels: [...items, '합계'],
            answerDisplay: `${nums.join(', ')} (합계 ${sum})`,
            printHtml: (showAns) => `<div class="p-col-center" style="width:100%; gap:4px;">${graph}${tbl(showAns)}</div>`,
            tabletPromptHtml: `${V.dotGraph('', items, nums, { maxVal: 5 })}${tbl(false)}<div class="tb-q-text">각 항목의 수와 합계를 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 6단원: 규칙 찾기 (6차시) ================= */
  const unit6Lessons = [
    {
      id: '2-2-u6-l1',
      no: 1,
      title: '무늬에서 규칙을 찾아볼까요(1)',
      guide: '반복되는 무늬의 규칙을 찾아 빈칸에 알맞은 모양을 골라 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => V.patternStrip([
          { sym: '●', color: '#ec4899' }, { sym: '▲', color: '#f97316' },
          { sym: '●', color: '#ec4899' }, { sym: '▲', color: '#f97316' },
          { sym: '●', color: '#ec4899' }
        ], 4, false, { compact: true }),
        right: () => `<div class="p-text-q">규칙: ● ▲ → <span class="tt-ans-pill">●</span></div>`
      },
      generate(count, opts) {
        const syms = [
          { sym: '●', color: '#ec4899' },
          { sym: '▲', color: '#f97316' },
          { sym: '■', color: '#0ea5e9' },
          { sym: '★', color: '#eab308' }
        ];
        const templates = [
          { idxSeq: [0, 1, 0, 1, 0, 1, 0], blank: 6, hint: '2개씩 반복' },
          { idxSeq: [0, 0, 1, 0, 0, 1, 0], blank: 5, hint: '3개씩 반복' },
          { idxSeq: [0, 1, 2, 0, 1, 2, 0], blank: 4, hint: '3개씩 반복' },
          { idxSeq: [0, 1, 1, 0, 1, 1, 0], blank: 6, hint: '3개씩 반복' },
          { idxSeq: [0, 1, 2, 0, 1, 2, 0], blank: 6, hint: '3개씩 반복' },
          { idxSeq: [0, 1, 0, 1, 0, 1, 0], blank: 3, hint: '2개씩 반복' }
        ];
        return U.unique(count, (idx) => {
          const picked = U.shuffle(syms).slice(0, 3);
          const tpl = templates[idx % templates.length];
          const tokens = tpl.idxSeq.map((i) => picked[i]);
          const ansSym = tokens[tpl.blank].sym;
          const choiceSyms = Array.from(new Set(tokens.map((t) => t.sym)));
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">${tpl.hint}</div>` : '';
          return {
            key: `pt-${idx}-${ansSym}-${tpl.blank}`,
            answers: [ansSym],
            choices: choiceSyms,
            printHtml: (showAns) => `
              <div class="p-col-center" style="width:100%; gap:5px;">
                ${V.patternStrip(tokens, tpl.blank, showAns)}
                ${hint}
                <div class="p-ox-opts">${choiceSyms.map((s) => `<span class="ox-pill ${showAns && s === ansSym ? 'is-ans' : ''}">${s}</span>`).join('')}</div>
              </div>`,
            tabletPromptHtml: `${V.patternStrip(tokens, tpl.blank, false)}${hint}<div class="tb-q-text">빈칸에 알맞은 모양을 고르세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u6-l2',
      no: 2,
      title: '무늬에서 규칙을 찾아볼까요(2)',
      guide: '돌아가거나 커지는 규칙을 찾아 빈칸에 알맞게 답해 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'rotate', label: '방향 회전 무늬' },
        { id: 'grow', label: '커지는 사각형 수' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => V.patternStrip([
          { sym: '▲', color: '#f59e0b' }, { sym: '▶', color: '#f59e0b' },
          { sym: '▼', color: '#f59e0b' }, { sym: '◀', color: '#f59e0b' }
        ], 3, false, { compact: true }),
        right: () => `<div class="p-text-q">시계 방향 회전 → <span class="tt-ans-pill">◀</span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'rotate' : 'grow') : sub;
          if (mode === 'rotate') {
            const dirs = ['▲', '▶', '▼', '◀'];
            const start = U.randInt(0, 3);
            const rev = idx % 4 === 2;
            const seq = Array.from({ length: 6 }, (_, i) => ({
              sym: dirs[(start + (rev ? -i : i) + 12) % 4],
              color: '#ea580c'
            }));
            const blank = U.pick([3, 4, 5]);
            const ans = seq[blank].sym;
            const hint = opts.hint === 'high' ? `<div class="p-step-hint">${rev ? '반시계' : '시계'} 방향으로 돌아가요</div>` : '';
            return {
              key: `rot-${start}-${rev}-${blank}`,
              answers: [ans],
              choices: dirs,
              printHtml: (showAns) => `
                <div class="p-col-center" style="gap:5px;">
                  ${V.patternStrip(seq, blank, showAns)}
                  ${hint}
                  <div class="p-ox-opts">${dirs.map((d) => `<span class="ox-pill ${showAns && d === ans ? 'is-ans' : ''}">${d}</span>`).join('')}</div>
                </div>`,
              tabletPromptHtml: `${V.patternStrip(seq, blank, false)}${hint}<div class="tb-q-text">빈칸에 알맞은 방향을 고르세요.</div>`
            };
          }
          const start = U.randInt(1, 3);
          const step = U.randInt(2, 4);
          const seq = [start, start + step, start + step * 2, start + step * 3];
          const ans = seq[3];
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">+${step}개씩 커져요</div>` : '';
          const box = (n, isBlank, showAns) => isBlank
            ? `<span class="seq-c is-blank ${showAns ? 'is-ans' : ''}">${showAns ? n : ''}</span>`
            : `<span class="seq-c">${n}</span>`;
          return {
            key: `gr-${start}-${step}`,
            answers: [String(ans)],
            answerDisplay: `${ans}개`,
            printHtml: (showAns) => `
              <div class="p-col-center" style="gap:5px;">
                <div class="tt-seq">${box(seq[0], false, false)}<span class="ex-arr">→</span>${box(seq[1], false, false)}<span class="ex-arr">→</span>${box(seq[2], false, false)}<span class="ex-arr">→</span>${box(ans, true, showAns)}</div>
                ${hint}
                <div class="mini-sub">넷째 번 칸 수는?</div>
              </div>`,
            tabletPromptHtml: `<div class="tt-seq">${box(seq[0])}<span class="ex-arr">→</span>${box(seq[1])}<span class="ex-arr">→</span>${box(seq[2])}<span class="ex-arr">→</span>${box('?', true, false)}</div>${hint}<div class="tb-q-text">넷째 번에 올 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u6-l3',
      no: 3,
      title: '쌓은 모양에서 규칙을 찾아볼까요',
      guide: '쌓기나무가 늘어나는 규칙을 찾아 넷째 모양의 쌓기나무 개수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.stackBlocks([[1]], { unit: 10 })} → ${V.stackBlocks([[1, 1]], { unit: 10 })} → ${V.stackBlocks([[1, 1, 1]], { unit: 10 })}</div>`,
        right: () => `<div class="p-text-q">넷째 모양 → <span class="tt-ans-pill">4</span>개</div>`
      },
      generate(count, opts) {
        const seqs = [
          { k: 'plus1', grids: [[[1]], [[1, 1]], [[1, 1, 1]]], ans: 4, hint: '1개씩 늘어나요' },
          { k: 'plus2-row', grids: [[[1, 1]], [[1, 1], [1, 1]], [[1, 1], [1, 1], [1, 1]]], ans: 8, hint: '2개씩 늘어나요' },
          { k: 'plus2-L', grids: [[[1]], [[2, 1]], [[3, 1, 1]]], ans: 7, hint: '2개씩 늘어나요 (1, 3, 5, □)' },
          { k: 'stairs', grids: [[[1]], [[2, 1]], [[3, 2, 1]]], ans: 10, hint: '1+2+3+4' },
          { k: 'tower', grids: [[[2]], [[2, 2]], [[2, 2, 2]]], ans: 8, hint: '2층씩 1줄씩 늘어나요' },
          { k: 'plus2-b', grids: [[[1, 1]], [[2, 2]], [[3, 3]]], ans: 8, hint: '2개씩 높아져요 (2, 4, 6, □)' }
        ];
        return U.unique(count, (idx) => {
          const item = seqs[idx % seqs.length];
          const vis = `
            <div class="tt-stack-seq">
              ${item.grids.map((g) => V.stackBlocks(g, { unit: 9, maxH: 48 })).join('<span class="ex-arr">→</span>')}
              <span class="ex-arr">→</span><span class="ps-cell is-blank">?</span>
            </div>`;
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">${item.hint}</div>` : '';
          return {
            key: `${item.k}-${idx}`,
            answers: [String(item.ans)],
            answerDisplay: `${item.ans}개`,
            printHtml: (showAns) => `<div class="p-col-center" style="gap:4px;">${vis}${hint}<div class="p-text-q">넷째 모양: ${V.blank(item.ans, showAns, 'sm')}개</div></div>`,
            tabletPromptHtml: `${vis}${hint}<div class="tb-q-text">넷째 모양에 필요한 쌓기나무는 몇 개인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u6-l4',
      no: 4,
      title: '덧셈표에서 규칙을 찾아볼까요',
      guide: '덧셈표의 규칙을 찾아 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => V.miniAddTable([3, 4], [2, 3, 4], [[4, 3]], false),
        right: () => V.miniAddTable([3, 4], [2, 3, 4], [[4, 3]], true)
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const rStart = U.randInt(1, 7);
          const cStart = U.randInt(1, 6);
          const rows = [rStart, rStart + 1];
          const cols = [cStart, cStart + 1, cStart + 2];
          const b1 = [rows[0], cols[U.randInt(0, 2)]];
          const b2 = [rows[1], cols[U.randInt(0, 2)]];
          const a1 = b1[0] + b1[1];
          const a2 = b2[0] + b2[1];
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">오른쪽·아래로 갈수록 1씩 커져요</div>` : '';
          return {
            key: `at-${rStart}-${cStart}-${b1.join('')}-${b2.join('')}`,
            answers: [String(a1), String(a2)],
            inputLabels: [`${b1[0]}+${b1[1]}`, `${b2[0]}+${b2[1]}`],
            answerDisplay: `${a1}, ${a2}`,
            printHtml: (showAns) => `<div class="p-col-center" style="gap:4px;">${V.miniAddTable(rows, cols, [b1, b2], showAns)}${hint}</div>`,
            tabletPromptHtml: `${V.miniAddTable(rows, cols, [b1, b2], false)}${hint}<div class="tb-q-text">덧셈표 빈칸 2곳의 합을 차례로 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u6-l5',
      no: 5,
      title: '곱셈표에서 규칙을 찾아볼까요',
      guide: '곱셈표에서 규칙을 찾아 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">4단에서 오른쪽으로 갈수록 <b>?</b>씩 커져요</div>`,
        right: () => `<div class="p-text-q">→ <span class="tt-ans-pill">4</span>씩 커져요</div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const dan = U.randInt(2, 9);
          if (idx % 2 === 0) {
            const cStart = U.randInt(2, 5);
            const cols = [cStart, cStart + 1, cStart + 2];
            const bCol = cols[U.randInt(0, 2)];
            const ans = dan * bCol;
            return {
              key: `mr-t-${dan}-${cStart}-${bCol}`,
              answers: [String(ans)],
              printHtml: (showAns) => `
                <div class="p-col-center" style="gap:4px;">
                  ${V.miniMultTable([dan], cols, [[dan, bCol]], showAns)}
                  <div class="mini-sub"><b>${dan}</b>씩 커지는 규칙</div>
                </div>`,
              tabletPromptHtml: `${V.miniMultTable([dan], cols, [[dan, bCol]], false)}<div class="tb-q-text">${dan}단 규칙을 이용해 빈칸 수를 쓰세요.</div>`
            };
          }
          const isRow = idx % 4 === 1;
          return {
            key: `mr-s-${dan}-${isRow}-${idx}`,
            answers: [String(dan)],
            printHtml: (showAns) => `
              <div class="p-text-q">곱셈표 <b>${dan}단</b>에서 ${isRow ? '오른쪽' : '아래쪽'}으로 갈수록 ${V.blank(dan, showAns, 'sm')}씩 커집니다.</div>`,
            tabletPromptHtml: `<div class="p-text-q is-lg">곱셈표 <b>${dan}단</b>에서 ${isRow ? '오른쪽' : '아래쪽'}으로 갈수록 얼마씩 커지나요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '2-2-u6-l6',
      no: 6,
      title: '생활에서 규칙을 찾아볼까요',
      guide: '생활 속 규칙을 찾아 빈칸에 알맞은 색·요일·수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'color', label: '줄무늬 색 규칙' },
        { id: 'num_day', label: '수·요일 규칙' },
        { id: 'mix', label: '혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="tt-stripes"><span class="st-c" style="background:#ef4444"></span><span class="st-c" style="background:#3b82f6"></span><span class="st-c" style="background:#ef4444"></span><span class="st-c is-blank">?</span></div>`,
        right: () => `<div class="p-text-q">다음 색 → <span class="tt-ans-pill">파랑</span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        const palette = [
          { name: '빨강', hex: '#ef4444' },
          { name: '파랑', hex: '#3b82f6' },
          { name: '노랑', hex: '#eab308' },
          { name: '초록', hex: '#22c55e' }
        ];
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'color' : 'num_day') : sub;
          if (mode === 'color') {
            const p = U.shuffle(palette).slice(0, 3);
            const ab = idx % 4 === 0;
            const seq = ab ? [p[0], p[1], p[0], p[1], p[0], p[1]] : [p[0], p[1], p[2], p[0], p[1], p[2]];
            const blank = ab ? 5 : 4;
            const ans = seq[blank].name;
            const chs = ab ? [p[0].name, p[1].name] : [p[0].name, p[1].name, p[2].name];
            const strip = (showAns) => `<div class="tt-stripes">${seq.map((c, i) =>
              i === blank
                ? `<span class="st-c is-blank ${showAns ? 'is-ans' : ''}" ${showAns ? `style="background:${c.hex}"` : ''}>${showAns ? '' : '?'}</span>`
                : `<span class="st-c" style="background:${c.hex}"></span>`
            ).join('')}</div>`;
            return {
              key: `lc-${ab}-${p.map((x) => x.name).join('')}-${idx}`,
              answers: [ans],
              choices: chs,
              printHtml: (showAns) => `
                <div class="p-col-center" style="gap:5px;">
                  ${strip(showAns)}
                  <div class="p-ox-opts">${chs.map((n) => `<span class="ox-pill is-txt ${showAns && n === ans ? 'is-ans' : ''}">${n}</span>`).join('')}</div>
                </div>`,
              tabletPromptHtml: `${strip(false)}<div class="tb-q-text">물음표(?) 자리에 올 색은 무엇인가요?</div>`
            };
          }
          if (idx % 4 === 1) {
            const start = U.randInt(101, 200);
            const step = U.pick([2, 3, 5, 10]);
            const seq = [start, start + step, start + step * 2, start + step * 3];
            const ans = seq[3];
            const hint = opts.hint === 'high' ? `<div class="p-step-hint">${step}씩 커지는 규칙</div>` : '';
            return {
              key: `ln-${start}-${step}`,
              answers: [String(ans)],
              printHtml: (showAns) => `<div class="p-col-center"><div class="tt-seq is-wide"><span class="seq-c">${seq[0]}</span><span class="seq-c">${seq[1]}</span><span class="seq-c">${seq[2]}</span><span class="seq-c is-blank ${showAns ? 'is-ans' : ''}">${showAns ? ans : ''}</span></div>${hint}</div>`,
              tabletPromptHtml: `<div class="tt-seq is-wide"><span class="seq-c">${seq[0]}</span><span class="seq-c">${seq[1]}</span><span class="seq-c">${seq[2]}</span><span class="seq-c is-blank">?</span></div>${hint}<div class="tb-q-text">다음에 올 수는?</div>`
            };
          }
          const days = ['월', '수', '금', '월', '수', '금'];
          const dsets = [
            { seq: ['월', '수', '금', '월', '수', '금'], ans: '금', ch: ['월', '수', '금'] },
            { seq: ['화', '목', '토', '화', '목', '토'], ans: '토', ch: ['화', '목', '토'] },
            { seq: ['월', '화', '월', '화', '월', '화'], ans: '화', ch: ['월', '화', '수'] }
          ];
          const ds = dsets[idx % dsets.length];
          return {
            key: `ld-${ds.ans}-${idx}`,
            answers: [ds.ans],
            choices: ds.ch,
            printHtml: (showAns) => `
              <div class="p-col-center" style="gap:4px;">
                <div class="tt-seq">${ds.seq.map((d, i) => i === 5 ? `<span class="seq-c is-blank ${showAns ? 'is-ans' : ''}">${showAns ? ds.ans : ''}</span>` : `<span class="seq-c">${d}</span>`).join('')}</div>
                <div class="mini-sub">요일 규칙</div>
              </div>`,
            tabletPromptHtml: `<div class="tt-seq">${ds.seq.slice(0, 5).map((d) => `<span class="seq-c">${d}</span>`).join('')}<span class="seq-c is-blank">?</span></div><div class="tb-q-text">다음에 올 요일은?</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  TokTok.registerSemester({
    id: 'g2-s2',
    grade: 2,
    semester: 2,
    label: '2학년 2학기',
    units: [
      { id: '2-2-u1', no: 1, title: '네 자리 수', color: '#f59e0b', soft: '#fffbeb', lessons: unit1Lessons },
      { id: '2-2-u2', no: 2, title: '곱셈구구', color: '#84cc16', soft: '#f7fee7', lessons: unit2Lessons },
      { id: '2-2-u3', no: 3, title: '길이 재기', color: '#0ea5e9', soft: '#f0f9ff', lessons: unit3Lessons },
      { id: '2-2-u4', no: 4, title: '시각과 시간', color: '#8b5cf6', soft: '#f5f3ff', lessons: unit4Lessons },
      { id: '2-2-u5', no: 5, title: '표와 그래프', color: '#14b8a6', soft: '#f0fdfa', lessons: unit5Lessons },
      { id: '2-2-u6', no: 6, title: '규칙 찾기', color: '#f43f5e', soft: '#fff1f2', lessons: unit6Lessons }
    ]
  });
})();
