(function () {
  'use strict';
  const TokTok = window.TokTok;
  const U = TokTok.utils;
  const V = TokTok.visual;

  /* ================= 1단원: 100까지의 수 (6차시) ================= */
  const unit1Lessons = [
    {
      id: '1-2-u1-l1',
      no: 1,
      title: '60, 70, 80, 90을 알아볼까요',
      guide: '10개씩 묶음이 몇 개인지 세어 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.baseTen(6, 0, { compact: true })} <span class="ex-arr">→</span> ${V.blank('?', false)}</div>`,
        right: () => `<div class="ex-inline">${V.baseTen(6, 0, { compact: true })} <span class="ex-arr">→</span> <span class="tt-ans-pill">60</span></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const tens = [6, 7, 8, 9, 6, 8, 7, 9][idx % 8];
          const n = tens * 10;
          return {
            key: `${tens}-${idx}`,
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-row-between">${V.baseTen(tens, 0, { compact: true })}<div class="p-eq-side">→ ${V.blank(n, showAns)}</div></div>`,
            tabletPromptHtml: `${V.baseTen(tens, 0, { compact: true })}<div class="tb-q-text">10개씩 묶음이 ${tens}개이면 얼마인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u1-l2',
      no: 2,
      title: '99까지의 수를 알아볼까요',
      guide: '수 모형을 세어 99까지의 수를 빈칸에 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.baseTen(6, 4, { compact: true })} <span class="ex-arr">→</span> ${V.blank('?', false)}</div>`,
        right: () => `<div class="ex-inline">${V.baseTen(6, 4, { compact: true })} <span class="ex-arr">→</span> <span class="tt-ans-pill">64</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const tens = U.randInt(5, 9);
          const ones = U.randInt(1, 9);
          const n = tens * 10 + ones;
          return {
            key: String(n),
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-row-between">${V.baseTen(tens, ones, { compact: true })}<div class="p-eq-side">→ ${V.blank(n, showAns)}</div></div>`,
            tabletPromptHtml: `${V.baseTen(tens, ones, { compact: true })}<div class="tb-q-text">수 모형이 나타내는 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u1-l3',
      no: 3,
      title: '수를 넣어 이야기해 볼까요 (자릿값)',
      guide: '10개씩 묶음과 낱개의 수를 보고 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="p-text-q">10개씩 묶음 <b>7</b>개와 낱개 <b>5</b>개 → ${V.blank('?', false)}</div>`,
        right: () => `<div class="p-text-q">10개씩 묶음 <b>7</b>개와 낱개 <b>5</b>개 → <span class="tt-ans-pill">75</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const tens = U.randInt(5, 9);
          const ones = U.randInt(1, 9);
          const n = tens * 10 + ones;
          return {
            key: String(n),
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-text-q">10개씩 묶음 <b>${tens}</b>개와 낱개 <b>${ones}</b>개 → ${V.blank(n, showAns)}</div>`,
            tabletPromptHtml: `<div class="p-text-q is-lg">10개씩 묶음 <b>${tens}</b>개와 낱개 <b>${ones}</b>개는 어떤 수일까요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u1-l4',
      no: 4,
      title: '수의 순서를 알아볼까요 (100까지)',
      guide: '수의 순서에 맞게 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="tt-seq"><span class="seq-c">68</span><span class="seq-c">69</span><span class="seq-c is-blank">?</span><span class="seq-c">71</span></div>`,
        right: () => `<div class="tt-seq"><span class="seq-c">68</span><span class="seq-c">69</span><span class="seq-c is-ans">70</span><span class="seq-c">71</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const start = U.randInt(51, 95);
          const seq = [start, start + 1, start + 2, start + 3, start + 4];
          const blankIdx = U.randInt(1, 3);
          const ans = seq[blankIdx];
          const render = (showAns) => `<div class="tt-seq">${seq.map((v, i) =>
            i === blankIdx
              ? `<span class="seq-c ${showAns ? 'is-ans' : 'is-blank'}">${showAns ? ans : ''}</span>`
              : `<span class="seq-c">${v}</span>`
          ).join('')}</div>`;
          return {
            key: `${start}-${blankIdx}`,
            answers: [String(ans)],
            printHtml: (showAns) => render(showAns),
            tabletPromptHtml: `${render(false)}<div class="tb-q-text">빈칸에 알맞은 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u1-l5',
      no: 5,
      title: '수의 크기를 비교해볼까요 (100까지)',
      guide: '두 수의 크기를 비교하여 ○ 안에 > 또는 < 를 써 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-cmp"><span>82</span><span class="cmp-o">○</span><span>79</span></div>`,
        right: () => `<div class="p-cmp"><span>82</span><span class="cmp-o is-ans">&gt;</span><span>79</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          let a = U.randInt(51, 99);
          let b = U.randInt(51, 99);
          while (a === b) b = U.randInt(51, 99);
          const ans = a > b ? '>' : '<';
          return {
            key: `${a}-${b}`,
            answers: [ans],
            choices: ['>', '<'],
            printHtml: (showAns) => `<div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o ${showAns ? 'is-ans' : ''}">${showAns ? ans : ''}</span><span class="cmp-n">${b}</span></div>`,
            tabletPromptHtml: `<div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o">?</span><span class="cmp-n">${b}</span></div><div class="tb-q-text">알맞은 기호를 고르세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u1-l6',
      no: 6,
      title: '짝수와 홀수를 알아볼까요',
      guide: '둘씩 짝을 지을 수 있으면 짝수, 1개가 남으면 홀수입니다. 알맞은 말에 ○표 하세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eo"><b>14</b> → ( 짝수 , 홀수 )</div>`,
        right: () => `<div class="p-eo"><b>14</b> → ( <span class="tt-ans-pill">짝수</span> , 홀수 )</div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const n = U.randInt(5, 99);
          const ans = n % 2 === 0 ? '짝수' : '홀수';
          return {
            key: String(n),
            answers: [ans],
            choices: ['짝수', '홀수'],
            printHtml: (showAns) => `
              <div class="p-eo">
                <span class="eo-num">${n}</span>
                <span class="eo-opts">
                  <span class="eo-opt ${showAns && ans === '짝수' ? 'is-ans' : ''}">짝수</span>
                  <span class="eo-opt ${showAns && ans === '홀수' ? 'is-ans' : ''}">홀수</span>
                </span>
              </div>`,
            tabletPromptHtml: `<div class="eo-num is-lg">${n}</div><div class="tb-q-text">${n}은(는) 짝수일까요, 홀수일까요?</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 2단원: 덧셈과 뺄셈(1) (5차시) ================= */
  const unit2Lessons = [
    {
      id: '1-2-u2-l1',
      no: 1,
      title: '세 수의 덧셈을 해 볼까요',
      guide: '앞의 두 수를 먼저 더한 뒤, 남은 수를 차례대로 더해 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">2 + 3 + 4 = ${V.blank('?', false)}</div>`,
        right: () => `<div class="p-eq-line"><u>2 + 3</u> + 4 = 5 + 4 = <b class="tt-ans-txt">9</b></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const a = U.randInt(1, 4);
          const b = U.randInt(1, 4);
          const c = U.randInt(1, Math.min(4, 10 - a - b));
          const ans = a + b + c;
          const stepHint = opts.hint === 'high' ? `<div class="p-step-hint">먼저 ${a} + ${b} = □, 그다음 + ${c}</div>` : '';
          return {
            key: `${a}+${b}+${c}`,
            answers: [String(ans)],
            printHtml: (showAns) => `<div class="p-col-center"><div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} <span class="op-plus">+</span> ${c} = ${V.blank(ans, showAns)}</div>${stepHint}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} <span class="op-plus">+</span> ${b} <span class="op-plus">+</span> ${c} = ?</div>${stepHint}`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u2-l2',
      no: 2,
      title: '세 수의 뺄셈을 해 볼까요',
      guide: '앞에서부터 차례대로 빼어 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">9 − 3 − 2 = ${V.blank('?', false)}</div>`,
        right: () => `<div class="p-eq-line"><u>9 − 3</u> − 2 = 6 − 2 = <b class="tt-ans-txt">4</b></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const a = U.randInt(6, 10);
          const b = U.randInt(1, a - 2);
          const c = U.randInt(1, a - b - 1);
          const ans = a - b - c;
          const stepHint = opts.hint === 'high' ? `<div class="p-step-hint">먼저 ${a} − ${b} = □, 그다음 − ${c}</div>` : '';
          return {
            key: `${a}-${b}-${c}`,
            answers: [String(ans)],
            printHtml: (showAns) => `<div class="p-col-center"><div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} <span class="op-minus">−</span> ${c} = ${V.blank(ans, showAns)}</div>${stepHint}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} <span class="op-minus">−</span> ${b} <span class="op-minus">−</span> ${c} = ?</div>${stepHint}`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u2-l3',
      no: 3,
      title: '10이 되는 더하기를 해 볼까요',
      guide: '그림(●과 ▲)을 보고 합이 10이 되도록 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.tenFrameAdd(6, 4, { compact: true, colorA: '#ef4444', shapeB: 'tri', colorB: '#0ea5e9' })} <span>6 + ? = 10</span></div>`,
        right: () => `<div class="ex-inline">${V.tenFrameAdd(6, 4, { compact: true, colorA: '#ef4444', shapeB: 'tri', colorB: '#0ea5e9' })} <span>6 + <b class="tt-ans-txt">4</b> = 10</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const a = U.randInt(1, 9);
          const b = 10 - a;
          const showVisual = opts.hint !== 'none';
          const blankFirst = idx % 3 === 2;
          const ans = blankFirst ? a : b;
          return {
            key: `10add-${a}-${blankFirst}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${showVisual ? V.tenFrameAdd(a, b, { compact: true, colorA: '#ef4444', shapeB: 'tri', colorB: '#0ea5e9' }) : ''}
                <div class="p-eq-line">${blankFirst ? V.blank(a, showAns) : a} <span class="op-plus">+</span> ${blankFirst ? b : V.blank(b, showAns)} = 10</div>
              </div>`,
            tabletPromptHtml: `${showVisual ? V.tenFrameAdd(a, b, { colorA: '#ef4444', shapeB: 'tri', colorB: '#0ea5e9' }) : ''}<div class="p-eq-line is-lg">${blankFirst ? '?' : a} + ${blankFirst ? b : '?'} = 10</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u2-l4',
      no: 4,
      title: '10에서 빼 볼까요',
      guide: '10에서 주어진 수를 빼고 남은 수를 빈칸에 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.tenFrameSub(10, 3, { compact: true })} <span>10 − 3 = ?</span></div>`,
        right: () => `<div class="ex-inline">${V.tenFrameSub(10, 3, { compact: true })} <span>10 − 3 = <b class="tt-ans-txt">7</b></span></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const b = U.randInt(1, 9);
          const ans = 10 - b;
          const showVisual = opts.hint !== 'none';
          return {
            key: `10-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${showVisual ? V.tenFrameSub(10, b, { compact: true }) : ''}
                <div class="p-eq-line">10 <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${showVisual ? V.tenFrameSub(10, b) : ''}<div class="p-eq-line is-lg">10 <span class="op-minus">−</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u2-l5',
      no: 5,
      title: '10을 만들어 더해 볼까요',
      guide: '더해서 10이 되는 두 수를 먼저 찾아 묶어 계산해 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line"><b>6</b> + <b>4</b> + 5 = ?</div>`,
        right: () => `<div class="p-eq-line"><span class="eq-pill is-blue">10</span> + 5 = <b class="tt-ans-txt">15</b></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const p1 = U.randInt(1, 9);
          const p2 = 10 - p1;
          const extra = U.randInt(1, 9);
          const pattern = idx % 3;
          const nums = pattern === 0 ? [p1, p2, extra] : pattern === 1 ? [extra, p1, p2] : [p1, extra, p2];
          const ans = 10 + extra;
          const hint = opts.hint === 'high' ? `<div class="p-step-hint">10 짝꿍: ${p1} + ${p2} = 10 → 10 + ${extra}</div>` : '';
          return {
            key: nums.join('+'),
            answers: [String(ans)],
            printHtml: (showAns) => `<div class="p-col-center"><div class="p-eq-line">${nums[0]} <span class="op-plus">+</span> ${nums[1]} <span class="op-plus">+</span> ${nums[2]} = ${V.blank(ans, showAns)}</div>${hint}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${nums[0]} + ${nums[1]} + ${nums[2]} = ?</div>${hint}`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 4단원: 덧셈과 뺄셈(2) — 받아올림·받아내림 (6차시) ================= */
  const unit4Lessons = [
    {
      id: '1-2-u4-l1',
      no: 1,
      title: '덧셈을 알아볼까요 (10 만들어 더하기)',
      guide: '쌍둥이 10칸 수판에서 10을 만들어 덧셈을 해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-col">${V.twinTenFrame(8, 4, 'carry')}<div>8 + 4 = ?</div></div>`,
        right: () => `<div class="ex-col">${V.twinTenFrame(8, 4, 'carry_done')}<div>8 + 4 = <b class="tt-ans-txt">12</b></div></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const a = U.randInt(7, 9);
          const b = U.randInt(11 - a, 9);
          const ans = a + b;
          return {
            key: `${a}+${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.twinTenFrame(a, b, 'carry')}
                <div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(ans, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${V.twinTenFrame(a, b, 'carry')}<div class="p-eq-line is-lg">${a} + ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u4-l2',
      no: 2,
      title: '덧셈을 해 볼까요 (받아올림 합 11~18)',
      guide: '뒤의 수를 갈라 10을 만든 뒤 남은 수를 더해 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">7 + 6 = ?</div>`,
        right: () => `<div class="p-eq-line">7 + (3 + 3) = 10 + 3 = <b class="tt-ans-txt">13</b></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const a = U.randInt(4, 9);
          const b = U.randInt(11 - a, 9);
          const ans = a + b;
          const need = 10 - a;
          const rem = b - need;
          const hint = opts.hint === 'high'
            ? `<div class="p-step-hint">${b}를 ${need}와 ${rem}로 가르기 → 10 + ${rem}</div>`
            : opts.hint === 'medium'
              ? `<div class="p-step-hint">${a} + □ = 10 만들기</div>`
              : '';
          return {
            key: `${a}+${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `<div class="p-col-center"><div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(ans, showAns)}</div>${hint}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} + ${b} = ?</div>${hint}`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u4-l3',
      no: 3,
      title: '여러 가지 덧셈을 해 볼까요',
      guide: '가로셈과 세로셈으로 받아올림 덧셈을 계산해 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">5 + 8 = ?</div>`,
        right: () => `<div class="p-eq-line">5 + 8 = <b class="tt-ans-txt">13</b></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const a = U.randInt(2, 9);
          const b = U.randInt(11 - a, 9);
          const ans = a + b;
          const isVert = idx % 2 === 1;
          return {
            key: `${a}+${b}-${isVert}`,
            answers: [String(ans)],
            printHtml: (showAns) => isVert
              ? `<div class="p-col-center">${V.verticalCalc(a, b, '+', ans, showAns)}</div>`
              : `<div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(ans, showAns)}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} + ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u4-l4',
      no: 4,
      title: '뺄셈을 알아볼까요 (받아내림)',
      guide: '10칸 수판에서 먼저 빼고 남은 수와 낱개를 더해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-col">${V.twinTenFrame(13, 5, 'borrow')}<div>13 − 5 = ?</div></div>`,
        right: () => `<div class="ex-col">${V.twinTenFrame(13, 5, 'borrow')}<div>13 − 5 = <b class="tt-ans-txt">8</b></div></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const a = U.randInt(11, 18);
          const b = U.randInt(a - 9, 9);
          const ans = a - b;
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.twinTenFrame(a, b, 'borrow')}
                <div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${V.twinTenFrame(a, b, 'borrow')}<div class="p-eq-line is-lg">${a} − ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u4-l5',
      no: 5,
      title: '뺄셈을 해 볼까요 (십몇 − 몇)',
      guide: '십몇을 10과 낱개로 갈라서 계산해 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">14 − 6 = ?</div>`,
        right: () => `<div class="p-eq-line">(10 − 6) + 4 = 4 + 4 = <b class="tt-ans-txt">8</b></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const a = U.randInt(11, 18);
          const b = U.randInt(a - 9, 9);
          const ans = a - b;
          const ones = a - 10;
          const hint = opts.hint === 'high'
            ? `<div class="p-step-hint">${a}를 10과 ${ones}로 가르기 → (10 − ${b}) + ${ones}</div>`
            : '';
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `<div class="p-col-center"><div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns)}</div>${hint}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} − ${b} = ?</div>${hint}`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u4-l6',
      no: 6,
      title: '여러 가지 뺄셈을 해 볼까요',
      guide: '가로셈과 세로셈으로 받아내림 뺄셈을 정확히 계산해 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">15 − 8 = ?</div>`,
        right: () => `<div class="p-eq-line">15 − 8 = <b class="tt-ans-txt">7</b></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const a = U.randInt(11, 18);
          const b = U.randInt(a - 9, 9);
          const ans = a - b;
          const isVert = idx % 2 === 1;
          return {
            key: `${a}-${b}-${isVert}`,
            answers: [String(ans)],
            printHtml: (showAns) => isVert
              ? `<div class="p-col-center">${V.verticalCalc(a, b, '−', ans, showAns)}</div>`
              : `<div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns)}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} − ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 6단원: 덧셈과 뺄셈(3) — 받아올림/내림 없는 두 자리 (3차시) ================= */
  const unit6Lessons = [
    {
      id: '1-2-u6-l1',
      no: 1,
      title: '덧셈을 알아볼까요 (두 자리)',
      guide: '십 모형은 십 모형끼리, 일 모형은 일 모형끼리 더해 보세요.',
      defaultCount: 8,
      cols: 2,
      subtypes: [
        { id: 'ab_c', label: '몇십몇 + 몇' },
        { id: 'a0_b0', label: '몇십 + 몇십' },
        { id: 'ab_cd', label: '몇십몇 + 몇십몇' },
        { id: 'mix', label: '두 자리 덧셈 혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="ex-inline">${V.baseTenAdd(23, 4)} <span>23 + 4 = ?</span></div>`,
        right: () => `<div class="ex-inline">${V.baseTenAdd(23, 4)} <span>23 + 4 = <b class="tt-ans-txt">27</b></span></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? ['ab_c', 'a0_b0', 'ab_cd'][idx % 3] : sub;
          let a, b;
          if (mode === 'ab_c') {
            const t = U.randInt(1, 5), o1 = U.randInt(1, 6), o2 = U.randInt(1, 9 - o1);
            a = t * 10 + o1; b = o2;
          } else if (mode === 'a0_b0') {
            const t1 = U.randInt(1, 5), t2 = U.randInt(1, 9 - t1);
            a = t1 * 10; b = t2 * 10;
          } else {
            const t1 = U.randInt(1, 5), t2 = U.randInt(1, 9 - t1);
            const o1 = U.randInt(1, 6), o2 = U.randInt(1, 9 - o1);
            a = t1 * 10 + o1; b = t2 * 10 + o2;
          }
          const ans = a + b;
          const showBlocks = opts.hint === 'high';
          return {
            key: `${a}+${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${showBlocks ? V.baseTenAdd(a, b) : ''}
                ${V.verticalCalc(a, b, '+', ans, showAns)}
              </div>`,
            tabletPromptHtml: `${showBlocks ? V.baseTenAdd(a, b) : ''}<div class="p-eq-line is-lg">${a} + ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u6-l2',
      no: 2,
      title: '뺄셈을 알아볼까요 (두 자리)',
      guide: '십의 자리끼리, 일의 자리끼리 맞추어 뺄셈을 해 보세요.',
      defaultCount: 8,
      cols: 2,
      subtypes: [
        { id: 'ab_c', label: '몇십몇 − 몇' },
        { id: 'a0_b0', label: '몇십 − 몇십' },
        { id: 'ab_cd', label: '몇십몇 − 몇십몇' },
        { id: 'mix', label: '두 자리 뺄셈 혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => `<div class="p-eq-line">37 − 12 = ?</div>`,
        right: () => `<div class="p-eq-line">37 − 12 = <b class="tt-ans-txt">25</b></div>`
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? ['ab_c', 'a0_b0', 'ab_cd'][idx % 3] : sub;
          let a, b;
          if (mode === 'ab_c') {
            const t = U.randInt(1, 6), o1 = U.randInt(3, 9), o2 = U.randInt(1, o1 - 1);
            a = t * 10 + o1; b = o2;
          } else if (mode === 'a0_b0') {
            const t1 = U.randInt(3, 9), t2 = U.randInt(1, t1 - 1);
            a = t1 * 10; b = t2 * 10;
          } else {
            const t1 = U.randInt(3, 8), t2 = U.randInt(1, t1 - 1);
            const o1 = U.randInt(3, 9), o2 = U.randInt(1, o1 - 1);
            a = t1 * 10 + o1; b = t2 * 10 + o2;
          }
          const ans = a - b;
          const showBlocks = opts.hint === 'high';
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${showBlocks ? V.baseTen(Math.floor(a / 10), a % 10, { compact: true, crossTens: Math.floor(b / 10), crossOnes: b % 10 }) : ''}
                ${V.verticalCalc(a, b, '−', ans, showAns)}
              </div>`,
            tabletPromptHtml: `${showBlocks ? V.baseTen(Math.floor(a / 10), a % 10, { compact: true, crossTens: Math.floor(b / 10), crossOnes: b % 10 }) : ''}<div class="p-eq-line is-lg">${a} − ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-2-u6-l3',
      no: 3,
      title: '덧셈과 뺄셈을 해 볼까요 (두 자리 혼합)',
      guide: '+ 기호와 − 기호를 확인하며 두 자리 수 덧셈과 뺄셈을 해 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">42 + 15 = ? &nbsp;|&nbsp; 68 − 23 = ?</div>`,
        right: () => `<div class="p-eq-line">42 + 15 = <b class="tt-ans-txt">57</b> &nbsp;|&nbsp; 68 − 23 = <b class="tt-ans-txt">45</b></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const isAdd = idx % 2 === 0;
          if (isAdd) {
            const t1 = U.randInt(1, 5), t2 = U.randInt(1, 9 - t1);
            const o1 = U.randInt(1, 6), o2 = U.randInt(1, 9 - o1);
            const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a + b;
            return {
              key: `${a}+${b}`,
              answers: [String(ans)],
              printHtml: (showAns) => idx % 4 === 0
                ? `<div class="p-col-center">${V.verticalCalc(a, b, '+', ans, showAns)}</div>`
                : `<div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(ans, showAns)}</div>`,
              tabletPromptHtml: `<div class="p-eq-line is-lg">${a} + ${b} = ?</div>`
            };
          }
          const t1 = U.randInt(3, 9), t2 = U.randInt(1, t1 - 1);
          const o1 = U.randInt(3, 9), o2 = U.randInt(1, o1 - 1);
          const a = t1 * 10 + o1, b = t2 * 10 + o2, ans = a - b;
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => idx % 4 === 1
              ? `<div class="p-col-center">${V.verticalCalc(a, b, '−', ans, showAns)}</div>`
              : `<div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns)}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} − ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  TokTok.registerSemester({
    id: 'g1-s2',
    grade: 1,
    semester: 2,
    label: '1학년 2학기',
    units: [
      { id: '1-2-u1', no: 1, title: '100까지의 수', color: '#f59e0b', soft: '#fffbeb', lessons: unit1Lessons },
      { id: '1-2-u2', no: 2, title: '덧셈과 뺄셈(1)', color: '#0ea5e9', soft: '#f0f9ff', lessons: unit2Lessons },
      { id: '1-2-u4', no: 4, title: '덧셈과 뺄셈(2)', color: '#ec4899', soft: '#fdf2f8', lessons: unit4Lessons },
      { id: '1-2-u6', no: 6, title: '덧셈과 뺄셈(3)', color: '#84cc16', soft: '#f7fee7', lessons: unit6Lessons }
    ]
  });
})();
