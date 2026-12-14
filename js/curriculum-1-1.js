(function () {
  'use strict';
  const TokTok = window.TokTok;
  const U = TokTok.utils;
  const V = TokTok.visual;

  const SHAPES = [
    { shape: 'star', color: '#0ea5e9' },
    { shape: 'heart', color: '#ef4444' },
    { shape: 'dot', color: '#f97316' },
    { shape: 'tri', color: '#10b981' }
  ];

  /* ================= 1단원: 9까지의 수 (7차시) ================= */
  const unit1Lessons = [
    {
      id: '1-1-u1-l1',
      no: 1,
      title: '1, 2, 3, 4, 5를 알아볼까요',
      guide: '그림의 개수를 세어 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.objectGroup(3, { shape: 'star', color: '#0ea5e9', size: 18 })} <span class="ex-arr">→</span> ${V.blank('?', false)}</div>`,
        right: () => `<div class="ex-inline">${V.objectGroup(3, { shape: 'star', color: '#0ea5e9', size: 18 })} <span class="ex-arr">→</span> <span class="tt-ans-pill">3</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const n = U.randInt(1, 5);
          const s = SHAPES[idx % SHAPES.length];
          return {
            key: `${n}-${s.shape}-${idx % 2}`,
            answers: [String(n)],
            printHtml: (showAns) => `
              <div class="p-row-between">
                <div class="p-visual-box">${V.objectGroup(n, { shape: s.shape, color: s.color, size: 22 })}</div>
                <div class="p-eq-side">→ ${V.blank(n, showAns)}</div>
              </div>`,
            tabletPromptHtml: `<div class="p-visual-box">${V.objectGroup(n, { shape: s.shape, color: s.color, size: 28 })}</div><div class="tb-q-text">모두 몇 개인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u1-l2',
      no: 2,
      title: '6, 7, 8, 9를 알아볼까요',
      guide: '그림을 차근차근 세어 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.objectGroup(7, { shape: 'heart', color: '#ef4444', size: 16 })} <span class="ex-arr">→</span> ${V.blank('?', false)}</div>`,
        right: () => `<div class="ex-inline">${V.objectGroup(7, { shape: 'heart', color: '#ef4444', size: 16 })} <span class="ex-arr">→</span> <span class="tt-ans-pill">7</span></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const n = U.randInt(6, 9);
          const s = SHAPES[idx % SHAPES.length];
          return {
            key: `${n}-${s.shape}-${idx}`,
            answers: [String(n)],
            printHtml: (showAns) => `
              <div class="p-row-between">
                <div class="p-visual-box">${V.objectGroup(n, { shape: s.shape, color: s.color, size: 20, cols: 5 })}</div>
                <div class="p-eq-side">→ ${V.blank(n, showAns)}</div>
              </div>`,
            tabletPromptHtml: `<div class="p-visual-box">${V.objectGroup(n, { shape: s.shape, color: s.color, size: 26, cols: 5 })}</div><div class="tb-q-text">모두 몇 개인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u1-l3',
      no: 3,
      title: '수로 순서를 나타내 볼까요',
      guide: '왼쪽에서부터 세어 색칠된 모양이 몇째인지 빈칸에 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">왼쪽부터 ★ ☆ ☆ ☆ → <span class="tt-ans-pill">1</span>째</div>`,
        right: () => `<div class="ex-inline">왼쪽부터 ☆ ☆ ★ ☆ → <span class="tt-ans-pill">3</span>째</div>`
      },
      generate(count) {
        const ordinals = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째'];
        return U.unique(count, () => {
          const total = U.randInt(5, 9);
          const pos = U.randInt(1, total);
          const icons = Array.from({ length: total }, (_, i) =>
            V.icon(i + 1 === pos ? 'star' : 'hollow', i + 1 === pos ? '#f59e0b' : '#94a3b8', 20)
          ).join('');
          return {
            key: `${total}-${pos}`,
            answers: [String(pos)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-order-row"><span class="p-dir-tag">왼쪽→</span>${icons}</div>
                <div class="p-sub-eq">색칠된 별은 왼쪽에서 ${V.blank(pos, showAns)}째 (${showAns ? ordinals[pos] : '____'})</div>
              </div>`,
            tabletPromptHtml: `<div class="p-order-row"><span class="p-dir-tag">왼쪽→</span>${icons}</div><div class="tb-q-text">색칠된 별은 왼쪽에서 몇째인가요? (숫자)</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u1-l4',
      no: 4,
      title: '수의 순서를 알아볼까요',
      guide: '수의 순서에 맞게 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="tt-seq"><span class="seq-c">3</span><span class="seq-c is-blank">?</span><span class="seq-c">5</span><span class="seq-c">6</span></div>`,
        right: () => `<div class="tt-seq"><span class="seq-c">3</span><span class="seq-c is-ans">4</span><span class="seq-c">5</span><span class="seq-c">6</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const start = U.randInt(1, 5);
          const seq = [start, start + 1, start + 2, start + 3, start + 4];
          const blankIdx = U.randInt(0, 4);
          const ans = seq[blankIdx];
          const renderSeq = (showAns) =>
            `<div class="tt-seq">${seq.map((v, i) =>
              i === blankIdx
                ? `<span class="seq-c ${showAns ? 'is-ans' : 'is-blank'}">${showAns ? ans : ''}</span>`
                : `<span class="seq-c">${v}</span>`
            ).join('')}</div>`;
          return {
            key: `${start}-${blankIdx}`,
            answers: [String(ans)],
            printHtml: (showAns) => renderSeq(showAns),
            tabletPromptHtml: `${renderSeq(false)}<div class="tb-q-text">빈칸에 알맞은 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u1-l5',
      no: 5,
      title: '1만큼 더 큰 수와 1만큼 더 작은 수',
      guide: '가운데 수보다 1만큼 더 작은 수(왼쪽)와 1만큼 더 큰 수(오른쪽)를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="tt-neighbors"><span class="nb-box is-blank">?</span><span class="nb-arr">←</span><span class="nb-mid">5</span><span class="nb-arr">→</span><span class="nb-box is-blank">?</span></div>`,
        right: () => `<div class="tt-neighbors"><span class="nb-box is-ans">4</span><span class="nb-arr">←</span><span class="nb-mid">5</span><span class="nb-arr">→</span><span class="nb-box is-ans">6</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const n = U.randInt(2, 8);
          const render = (showAns) => `
            <div class="tt-neighbors">
              <div class="nb-col"><span class="nb-lbl">1 작은 수</span><span class="nb-box ${showAns ? 'is-ans' : 'is-blank'}">${showAns ? n - 1 : ''}</span></div>
              <span class="nb-arr">←</span>
              <span class="nb-mid">${n}</span>
              <span class="nb-arr">→</span>
              <div class="nb-col"><span class="nb-lbl">1 큰 수</span><span class="nb-box ${showAns ? 'is-ans' : 'is-blank'}">${showAns ? n + 1 : ''}</span></div>
            </div>`;
          return {
            key: String(n),
            answers: [String(n - 1), String(n + 1)],
            inputLabels: ['1 작은 수', '1 큰 수'],
            printHtml: (showAns) => render(showAns),
            tabletPromptHtml: `${render(false)}<div class="tb-q-text">${n}보다 1 작은 수와 1 큰 수를 쓰세요.</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u1-l6',
      no: 6,
      title: '0을 알아볼까요',
      guide: '접시(상자) 안에 있는 개수를 세어 빈칸에 알맞은 수(0~5)를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline"><div class="p-plate-empty">비어 있음</div> <span class="ex-arr">→</span> ${V.blank('?', false)}</div>`,
        right: () => `<div class="ex-inline"><div class="p-plate-empty">비어 있음</div> <span class="ex-arr">→</span> <span class="tt-ans-pill">0</span></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const n = idx % 3 === 0 ? 0 : U.randInt(0, 5);
          const s = SHAPES[idx % SHAPES.length];
          const box = n === 0
            ? `<div class="p-plate-empty"></div>`
            : `<div class="p-visual-box">${V.objectGroup(n, { shape: s.shape, color: s.color, size: 20 })}</div>`;
          return {
            key: `${n}-${idx}`,
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-row-between">${box}<div class="p-eq-side">→ ${V.blank(n, showAns)}</div></div>`,
            tabletPromptHtml: `${box}<div class="tb-q-text">상자 안에 몇 개가 있나요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u1-l7',
      no: 7,
      title: '수의 크기를 비교해볼까요',
      guide: '두 수의 크기를 비교하여 ○ 안에 > 또는 < 를 알맞게 써 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-cmp"><span>7</span><span class="cmp-o">○</span><span>4</span></div>`,
        right: () => `<div class="p-cmp"><span>7</span><span class="cmp-o is-ans">&gt;</span><span>4</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          let a = U.randInt(1, 9);
          let b = U.randInt(1, 9);
          while (a === b) b = U.randInt(1, 9);
          const ans = a > b ? '>' : '<';
          const showDots = opts.hint === 'high';
          return {
            key: `${a}-${b}`,
            answers: [ans],
            choices: ['>', '<'],
            printHtml: (showAns) => `
              <div class="p-col-center">
                <div class="p-cmp">
                  <span class="cmp-n">${a}</span>
                  <span class="cmp-o ${showAns ? 'is-ans' : ''}">${showAns ? ans : ''}</span>
                  <span class="cmp-n">${b}</span>
                </div>
                ${showDots ? `<div class="p-cmp-dots">${V.objectGroup(a, { color: '#0ea5e9', size: 11, cols: 5 })}<span></span>${V.objectGroup(b, { color: '#f97316', size: 11, cols: 5 })}</div>` : ''}
              </div>`,
            tabletPromptHtml: `<div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o">?</span><span class="cmp-n">${b}</span></div><div class="tb-q-text">알맞은 기호를 고르세요.</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 3단원: 덧셈과 뺄셈 (8차시) ================= */
  const unit3Lessons = [
    {
      id: '1-1-u3-l1',
      no: 1,
      title: '모으기와 가르기를 해 볼까요(1)',
      guide: '그림을 보고 모으기 또는 가르기를 해 보세요. (가르기는 남은 개수만큼 ○를 그려 보고 수를 써요)',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'split_obj', label: '★ 구체물 가르기 (○ 그리기)' },
        { id: 'pic_to_num', label: '★ 그림 → 수로 옮기기' },
        { id: 'gather_obj', label: '구체물 모으기' },
        { id: 'mix', label: '모으기·가르기(1) 혼합' }
      ],
      defaultSubtype: 'split_obj',
      example: {
        left: () => V.bondBox('split', {
          compact: true,
          topHtml: V.objectGroup(6, { shape: 'dot', color: '#f59e0b', size: 12, cols: 3 }),
          leftHtml: V.objectGroup(2, { shape: 'dot', color: '#f59e0b', size: 12 }),
          rightHtml: '<span class="ex-q">?</span>',
          rightCls: 'is-green-q'
        }),
        right: () => V.bondBox('split', {
          compact: true,
          topHtml: V.objectGroup(6, { shape: 'dot', color: '#f59e0b', size: 12, cols: 3 }),
          leftHtml: V.objectGroup(2, { shape: 'dot', color: '#f59e0b', size: 12 }),
          rightHtml: V.objectGroup(4, { shape: 'dot', color: '#f59e0b', size: 12, cols: 3 }),
          rightCls: 'is-ans-box'
        })
      },
      generate(count, opts) {
        const sub = opts.subtype || 'split_obj';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? ['split_obj', 'pic_to_num', 'gather_obj'][idx % 3] : sub;
          const total = U.randInt(4, 9);
          const left = U.randInt(1, total - 1);
          const right = total - left;

          if (mode === 'split_obj') {
            // 1-1 p.29 유형 2: 위에 점 total개, 왼쪽에 left개, 오른쪽 빈칸에 나머지 ○ 그리기 (힌트 많음이면 점선 가이드)
            const blankRight = opts.hint === 'high'
              ? V.objectGroup(right, { shape: 'dashed', color: '#94a3b8', size: 15, cols: 4 })
              : '';
            return {
              key: `so-${total}-${left}`,
              answers: [String(right)],
              printHtml: (showAns) => V.bondBox('split', {
                topHtml: V.objectGroup(total, { shape: 'dot', color: '#ef4444', size: 15, cols: 4 }),
                leftHtml: V.objectGroup(left, { shape: 'dot', color: '#ef4444', size: 15, cols: 4 }),
                rightHtml: showAns
                  ? `${V.objectGroup(right, { shape: 'dot', color: '#2563eb', size: 14, cols: 4 })}<span class="mini-ans">(${right})</span>`
                  : blankRight,
                rightCls: showAns ? 'is-ans-box' : 'is-blank-box'
              }),
              tabletPromptHtml: `${V.bondBox('split', {
                topHtml: V.objectGroup(total, { shape: 'dot', color: '#ef4444', size: 18, cols: 4 }),
                leftHtml: V.objectGroup(left, { shape: 'dot', color: '#ef4444', size: 18, cols: 4 }),
                rightHtml: '<span class="ex-q">?</span>',
                rightCls: 'is-blank-box'
              })}<div class="tb-q-text">위 ${total}개를 왼쪽 ${left}개와 오른쪽 몇 개로 가를까요?</div>`
            };
          }

          if (mode === 'pic_to_num') {
            // 1-1 p.29 유형 3: 빨강/파랑 하트 그림 → 숫자 가르기/모으기 옮겨 쓰기
            const isSplit = idx % 2 === 0;
            const picBond = isSplit
              ? V.bondBox('split', {
                  compact: true,
                  topHtml: V.splitObjectGroup(left, right, { shape: 'heart', size: 13 }),
                  leftHtml: V.objectGroup(left, { shape: 'heart', color: '#ef4444', size: 13 }),
                  rightHtml: V.objectGroup(right, { shape: 'heart', color: '#0ea5e9', size: 13 })
                })
              : V.bondBox('gather', {
                  compact: true,
                  leftHtml: V.objectGroup(left, { shape: 'heart', color: '#ef4444', size: 13 }),
                  rightHtml: V.objectGroup(right, { shape: 'heart', color: '#0ea5e9', size: 13 }),
                  bottomHtml: V.splitObjectGroup(left, right, { shape: 'heart', size: 13, inline: true })
                });
            const numBond = (showAns) => isSplit
              ? V.bondBox('split', {
                  compact: true,
                  topHtml: `<span class="tt-num">${total}</span>`,
                  leftHtml: showAns ? `<span class="tt-num is-ans">${left}</span>` : '',
                  rightHtml: showAns ? `<span class="tt-num is-ans">${right}</span>` : '',
                  leftCls: 'is-blank-box',
                  rightCls: 'is-blank-box'
                })
              : V.bondBox('gather', {
                  compact: true,
                  leftHtml: `<span class="tt-num">${left}</span>`,
                  rightHtml: `<span class="tt-num">${right}</span>`,
                  bottomHtml: showAns ? `<span class="tt-num is-ans">${total}</span>` : '',
                  bottomCls: 'is-blank-box'
                });
            return {
              key: `pn-${isSplit}-${total}-${left}`,
              answers: isSplit ? [String(left), String(right)] : [String(total)],
              inputLabels: isSplit ? ['빨강(왼쪽)', '파랑(오른쪽)'] : ['모은 수'],
              printHtml: (showAns) => `<div class="p-pair-arrow">${picBond}<span class="p-mid-arr">→</span>${numBond(showAns)}</div>`,
              tabletPromptHtml: `<div class="p-pair-arrow">${picBond}</div><div class="tb-q-text">${isSplit ? `하트 ${total}개를 빨강과 파랑으로 가르면?` : '두 수를 모으면 얼마인가요?'}</div>`
            };
          }

          // gather_obj
          return {
            key: `go-${left}-${right}`,
            answers: [String(total)],
            printHtml: (showAns) => V.bondBox('gather', {
              leftHtml: V.objectGroup(left, { shape: 'star', color: '#0ea5e9', size: 15, cols: 4 }),
              rightHtml: V.objectGroup(right, { shape: 'star', color: '#0ea5e9', size: 15, cols: 4 }),
              bottomHtml: showAns
                ? `${V.objectGroup(total, { shape: 'star', color: '#2563eb', size: 13, cols: 5 })}<span class="mini-ans">(${total})</span>`
                : '',
              bottomCls: showAns ? 'is-ans-box' : 'is-blank-box'
            }),
            tabletPromptHtml: `${V.bondBox('gather', {
              leftHtml: V.objectGroup(left, { shape: 'star', color: '#0ea5e9', size: 18, cols: 4 }),
              rightHtml: V.objectGroup(right, { shape: 'star', color: '#0ea5e9', size: 18, cols: 4 }),
              bottomHtml: '<span class="ex-q">?</span>',
              bottomCls: 'is-blank-box'
            })}<div class="tb-q-text">별을 모두 모으면 몇 개인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u3-l2',
      no: 2,
      title: '모으기와 가르기를 해 볼까요(2)',
      guide: '보기처럼 원형 가르기판이나 모으기·가르기 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      subtypes: [
        { id: 'circle_split', label: '★ 원형 가르기판 (9 이하)' },
        { id: 'multi_split', label: '★ 한 수 여러 가지로 가르기' },
        { id: 'dot_num_gather', label: '점+수 병행 모으기' },
        { id: 'mix', label: '모으기·가르기(2) 혼합' }
      ],
      defaultSubtype: 'circle_split',
      example: {
        left: () => V.circleBond('split', 5, 4, 1, { size: 84, questionMark: true }),
        right: () => V.circleBond('split', 5, 4, 1, { size: 84, showAns: true })
      },
      generate(count, opts) {
        const sub = opts.subtype || 'circle_split';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? ['circle_split', 'dot_num_gather', 'circle_split', 'multi_split'][idx % 4] : sub;
          const total = U.randInt(4, 9);
          const left = U.randInt(1, total - 1);
          const right = total - left;

          if (mode === 'circle_split') {
            const blankSide = idx % 3 === 2 ? 'left' : 'right';
            const ans = blankSide === 'right' ? right : left;
            const hintDots = opts.hint === 'high'
              ? `<div class="cb-hint">${V.objectGroup(total, { shape: 'dot', color: '#64748b', size: 11, cols: 5, crossed: blankSide === 'right' ? left : right })}</div>`
              : '';
            return {
              key: `cs-${total}-${left}-${blankSide}`,
              answers: [String(ans)],
              printHtml: (showAns) => `<div class="p-col-center">${V.circleBond('split', total, left, right, { size: 102, showAns, blankSide })}${hintDots}</div>`,
              tabletPromptHtml: `<div class="p-col-center">${V.circleBond('split', total, left, right, { size: 132, questionMark: true, blankSide })}${hintDots}</div><div class="tb-q-text">${total}을 ${blankSide === 'right' ? left : right}과(와) 무엇으로 가를까요?</div>`
            };
          }

          if (mode === 'multi_split') {
            const target = U.randInt(5, 9);
            const sampleA = U.randInt(1, target - 1);
            const sampleB = target - sampleA;
            return {
              key: `ms-${target}-${idx}`,
              answers: [String(sampleA), String(sampleB)],
              acceptAnySplitOf: target,
              inputLabels: ['왼쪽 수', '오른쪽 수'],
              printHtml: (showAns) => V.bondBox('split', {
                topHtml: `<span class="tt-num">${target}</span>`,
                leftHtml: showAns ? `<span class="tt-num is-ans">${sampleA}</span>` : '',
                rightHtml: showAns ? `<span class="tt-num is-ans">${sampleB}</span>` : '',
                leftCls: 'is-blank-box',
                rightCls: 'is-blank-box'
              }),
              tabletPromptHtml: `${V.bondBox('split', {
                topHtml: `<span class="tt-num">${target}</span>`,
                leftHtml: '<span class="ex-q">?</span>',
                rightHtml: '<span class="ex-q">?</span>',
                leftCls: 'is-blank-box',
                rightCls: 'is-blank-box'
              })}<div class="tb-q-text">${target}을 두 수로 자유롭게 갈라 보세요!</div>`
            };
          }

          // dot_num_gather (1-1 p.30)
          return {
            key: `dng-${left}-${right}`,
            answers: [String(total)],
            printHtml: (showAns) => `
              <div class="p-pair-arrow">
                ${V.bondBox('gather', {
                  compact: true,
                  leftHtml: V.objectGroup(left, { shape: 'dot', color: '#1e293b', size: 12, cols: 4 }),
                  rightHtml: V.objectGroup(right, { shape: 'dot', color: '#1e293b', size: 12, cols: 4 }),
                  bottomHtml: showAns ? V.objectGroup(total, { shape: 'dot', color: '#2563eb', size: 11, cols: 5 }) : '',
                  bottomCls: 'is-blank-box'
                })}
                <span class="p-mid-arr">→</span>
                ${V.bondBox('gather', {
                  compact: true,
                  leftHtml: `<span class="tt-num">${left}</span>`,
                  rightHtml: `<span class="tt-num">${right}</span>`,
                  bottomHtml: showAns ? `<span class="tt-num is-ans">${total}</span>` : '',
                  bottomCls: 'is-blank-box'
                })}
              </div>`,
            tabletPromptHtml: `${V.bondBox('gather', {
              leftHtml: `<span class="tt-num">${left}</span>`,
              rightHtml: `<span class="tt-num">${right}</span>`,
              bottomHtml: '<span class="ex-q">?</span>',
              bottomCls: 'is-blank-box'
            })}<div class="tb-q-text">${left}과(와) ${right}을(를) 모으면?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u3-l3',
      no: 3,
      title: '덧셈을 알아볼까요',
      guide: '그림을 보고 덧셈식을 완성해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.tenFrameAdd(1, 2, { compact: true })} <span>1 + 2 = ?</span></div>`,
        right: () => `<div class="ex-inline">${V.tenFrameAdd(1, 2, { compact: true })} <span>1 + 2 = <b class="tt-ans-txt">3</b></span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const total = U.randInt(3, 9);
          const a = U.randInt(1, total - 1);
          const b = total - a;
          return {
            key: `${a}+${b}`,
            answers: [String(total)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.tenFrameAdd(a, b, { compact: true })}
                <div class="p-eq-line"><span class="eq-pill is-blue">${a}</span> + <span class="eq-pill is-orange">${b}</span> = ${V.blank(total, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${V.tenFrameAdd(a, b)}<div class="p-eq-line is-lg"><span class="eq-pill is-blue">${a}</span> + <span class="eq-pill is-orange">${b}</span> = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u3-l4',
      no: 4,
      title: '덧셈을 해 볼까요',
      guide: '덧셈을 하여 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line"><span class="eq-pill is-blue">3</span> + <span class="eq-pill is-orange">4</span> = ${V.blank('?', false)}</div>`,
        right: () => `<div class="p-eq-line"><span class="eq-pill is-blue">3</span> + <span class="eq-pill is-orange">4</span> = <span class="tt-ans-pill">7</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const total = U.randInt(2, 9);
          const a = U.randInt(1, total - 1);
          const b = total - a;
          const showVisual = opts.hint !== 'none';
          return {
            key: `${a}+${b}`,
            answers: [String(total)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${showVisual ? V.tenFrameAdd(a, b, { compact: true }) : ''}
                <div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(total, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${showVisual ? V.tenFrameAdd(a, b) : ''}<div class="p-eq-line is-lg">${a} <span class="op-plus">+</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u3-l5',
      no: 5,
      title: '뺄셈을 알아볼까요',
      guide: '빗금 친 개수만큼 빼고 남은 개수를 세어 뺄셈식을 완성해 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.tenFrameSub(5, 2, { compact: true })} <span>5 − 2 = ?</span></div>`,
        right: () => `<div class="ex-inline">${V.tenFrameSub(5, 2, { compact: true })} <span>5 − 2 = <b class="tt-ans-txt">3</b></span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const a = U.randInt(3, 9);
          const b = U.randInt(1, a - 1);
          const ans = a - b;
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${V.tenFrameSub(a, b, { compact: true })}
                <div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${V.tenFrameSub(a, b)}<div class="p-eq-line is-lg">${a} <span class="op-minus">−</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u3-l6',
      no: 6,
      title: '뺄셈을 해 볼까요',
      guide: '뺄셈을 하여 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">7 <span class="op-minus">−</span> 3 = ${V.blank('?', false)}</div>`,
        right: () => `<div class="p-eq-line">7 <span class="op-minus">−</span> 3 = <span class="tt-ans-pill">4</span></div>`
      },
      generate(count, opts) {
        return U.unique(count, () => {
          const a = U.randInt(2, 9);
          const b = U.randInt(1, a - 1);
          const ans = a - b;
          const showVisual = opts.hint !== 'none';
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${showVisual ? V.tenFrameSub(a, b, { compact: true }) : ''}
                <div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${showVisual ? V.tenFrameSub(a, b) : ''}<div class="p-eq-line is-lg">${a} <span class="op-minus">−</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u3-l7',
      no: 7,
      title: '0이 있는 덧셈과 뺄셈을 해 볼까요',
      guide: '0을 더하거나 빼면 어떻게 되는지 생각하며 계산해 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">5 + 0 = ? &nbsp;|&nbsp; 4 − 4 = ?</div>`,
        right: () => `<div class="p-eq-line">5 + 0 = <b class="tt-ans-txt">5</b> &nbsp;|&nbsp; 4 − 4 = <b class="tt-ans-txt">0</b></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const kind = idx % 4;
          const n = U.randInt(1, 9);
          let a, b, op, ans;
          if (kind === 0) { a = n; b = 0; op = '+'; ans = n; }
          else if (kind === 1) { a = 0; b = n; op = '+'; ans = n; }
          else if (kind === 2) { a = n; b = 0; op = '−'; ans = n; }
          else { a = n; b = n; op = '−'; ans = 0; }
          return {
            key: `${a}${op}${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `<div class="p-eq-line">${a} <span class="${op === '+' ? 'op-plus' : 'op-minus'}">${op}</span> ${b} = ${V.blank(ans, showAns)}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} <span class="${op === '+' ? 'op-plus' : 'op-minus'}">${op}</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u3-l8',
      no: 8,
      title: '덧셈과 뺄셈을 해 볼까요',
      guide: '+ 기호와 − 기호를 잘 구별하며 계산해 보세요.',
      defaultCount: 12,
      cols: 2,
      example: {
        left: () => `<div class="p-eq-line">6 <span class="op-plus">+</span> 2 = ? &nbsp;|&nbsp; 8 <span class="op-minus">−</span> 3 = ?</div>`,
        right: () => `<div class="p-eq-line">6 <span class="op-plus">+</span> 2 = <b class="tt-ans-txt">8</b> &nbsp;|&nbsp; 8 <span class="op-minus">−</span> 3 = <b class="tt-ans-txt">5</b></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const isAdd = idx % 2 === 0;
          if (isAdd) {
            const total = U.randInt(3, 9);
            const a = U.randInt(1, total - 1);
            const b = total - a;
            return {
              key: `${a}+${b}`,
              answers: [String(total)],
              printHtml: (showAns) => `<div class="p-eq-line">${a} <span class="op-plus">+</span> ${b} = ${V.blank(total, showAns)}</div>`,
              tabletPromptHtml: `<div class="p-eq-line is-lg">${a} <span class="op-plus">+</span> ${b} = ?</div>`
            };
          }
          const a = U.randInt(3, 9);
          const b = U.randInt(1, a - 1);
          const ans = a - b;
          return {
            key: `${a}-${b}`,
            answers: [String(ans)],
            printHtml: (showAns) => `<div class="p-eq-line">${a} <span class="op-minus">−</span> ${b} = ${V.blank(ans, showAns)}</div>`,
            tabletPromptHtml: `<div class="p-eq-line is-lg">${a} <span class="op-minus">−</span> ${b} = ?</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  /* ================= 5단원: 50까지의 수 (7차시) ================= */
  const unit5Lessons = [
    {
      id: '1-1-u5-l1',
      no: 1,
      title: '10을 알아볼까요',
      guide: '10이 되도록 가르기·모으기 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => V.circleBond('split', 10, 6, 4, { size: 84, questionMark: true }),
        right: () => V.circleBond('split', 10, 6, 4, { size: 84, showAns: true })
      },
      generate(count, opts) {
        return U.unique(count, (idx) => {
          const a = U.randInt(1, 9);
          const b = 10 - a;
          const showTf = opts.hint !== 'none';
          return {
            key: `10-${a}-${idx % 2}`,
            answers: [String(b)],
            printHtml: (showAns) => `
              <div class="p-col-center">
                ${showTf ? V.tenFrameAdd(a, b, { compact: true, colorA: '#ef4444', shapeB: 'dashed', colorB: '#94a3b8' }) : ''}
                ${V.circleBond('split', 10, a, b, { size: 92, showAns, blankSide: 'right' })}
              </div>`,
            tabletPromptHtml: `${showTf ? V.tenFrameAdd(a, b, { colorA: '#ef4444', shapeB: 'dashed', colorB: '#94a3b8' }) : ''}${V.circleBond('split', 10, a, b, { size: 120, questionMark: true })}<div class="tb-q-text">10을 ${a}와(과) 무엇으로 가를까요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u5-l2',
      no: 2,
      title: '십몇을 알아볼까요',
      guide: '10개 묶음과 낱개를 세어 빈칸에 알맞은 수(11~19)를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.baseTen(1, 4, { compact: true })} <span class="ex-arr">→</span> ${V.blank('?', false)}</div>`,
        right: () => `<div class="ex-inline">${V.baseTen(1, 4, { compact: true })} <span class="ex-arr">→</span> <span class="tt-ans-pill">14</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const ones = U.randInt(1, 9);
          const n = 10 + ones;
          return {
            key: String(n),
            answers: [String(n)],
            printHtml: (showAns) => `
              <div class="p-row-between">
                ${V.baseTen(1, ones)}
                <div class="p-eq-side">→ ${V.blank(n, showAns)}</div>
              </div>`,
            tabletPromptHtml: `${V.baseTen(1, ones)}<div class="tb-q-text">10과 ${ones}이면 얼마인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u5-l3',
      no: 3,
      title: '모으기와 가르기를 해 볼까요 (십몇)',
      guide: '십몇(11~18)을 모으거나 갈라 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      subtypes: [
        { id: 'split_teen', label: '★ 십몇 가르기 (점·수)' },
        { id: 'circle_gather', label: '★ 원형 모으기판 (합 11~18)' },
        { id: 'mix', label: '십몇 모으기·가르기 혼합' }
      ],
      defaultSubtype: 'mix',
      example: {
        left: () => V.circleBond('gather', 12, 8, 4, { size: 84, questionMark: true }),
        right: () => V.circleBond('gather', 12, 8, 4, { size: 84, showAns: true })
      },
      generate(count, opts) {
        const sub = opts.subtype || 'mix';
        return U.unique(count, (idx) => {
          const mode = sub === 'mix' ? (idx % 2 === 0 ? 'split_teen' : 'circle_gather') : sub;
          const a = U.randInt(3, 9);
          const b = U.randInt(Math.max(2, 11 - a), 9);
          const whole = a + b;

          if (mode === 'split_teen') {
            const showDots = opts.hint === 'high';
            return {
              key: `st-${whole}-${a}`,
              answers: [String(b)],
              printHtml: (showAns) => V.bondBox('split', {
                topHtml: showDots
                  ? `<div class="p-col-center">${V.objectGroup(whole, { color: '#1e293b', size: 9, cols: 5 })}<span class="mini-sub">(${whole})</span></div>`
                  : `<span class="tt-num">${whole}</span>`,
                leftHtml: `<span class="tt-num">${a}</span>`,
                rightHtml: showAns ? `<span class="tt-num is-ans">${b}</span>` : '',
                rightCls: 'is-blank-box'
              }),
              tabletPromptHtml: `${V.bondBox('split', {
                topHtml: `<span class="tt-num">${whole}</span>`,
                leftHtml: `<span class="tt-num">${a}</span>`,
                rightHtml: '<span class="ex-q">?</span>',
                rightCls: 'is-blank-box'
              })}<div class="tb-q-text">${whole}을 ${a}와(과) 무엇으로 가를까요?</div>`
            };
          }

          return {
            key: `cg-${a}-${b}`,
            answers: [String(whole)],
            printHtml: (showAns) => `<div class="p-col-center">${V.circleBond('gather', whole, a, b, { size: 100, showAns })}</div>`,
            tabletPromptHtml: `<div class="p-col-center">${V.circleBond('gather', whole, a, b, { size: 132, questionMark: true })}</div><div class="tb-q-text">${a}와(과) ${b}을(를) 모으면?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u5-l4',
      no: 4,
      title: '10개씩 묶어 세어 볼까요',
      guide: '10개씩 묶음이 몇 개인지 세어 알맞은 수(20, 30, 40, 50)를 써 보세요.',
      defaultCount: 6,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.baseTen(3, 0, { compact: true })} <span class="ex-arr">→</span> ${V.blank('?', false)}</div>`,
        right: () => `<div class="ex-inline">${V.baseTen(3, 0, { compact: true })} <span class="ex-arr">→</span> <span class="tt-ans-pill">30</span></div>`
      },
      generate(count) {
        return U.unique(count, (idx) => {
          const tens = [2, 3, 4, 5, 1, 3][idx % 6];
          const n = tens * 10;
          return {
            key: `${tens}-${idx}`,
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-row-between">${V.baseTen(tens, 0)}<div class="p-eq-side">→ ${V.blank(n, showAns)}</div></div>`,
            tabletPromptHtml: `${V.baseTen(tens, 0)}<div class="tb-q-text">10개씩 묶음이 ${tens}개이면 얼마인가요?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u5-l5',
      no: 5,
      title: '50까지의 수를 세어 볼까요',
      guide: '수 모형을 보고 50까지의 수를 빈칸에 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="ex-inline">${V.baseTen(2, 6, { compact: true })} <span class="ex-arr">→</span> ${V.blank('?', false)}</div>`,
        right: () => `<div class="ex-inline">${V.baseTen(2, 6, { compact: true })} <span class="ex-arr">→</span> <span class="tt-ans-pill">26</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const tens = U.randInt(1, 4);
          const ones = U.randInt(1, 9);
          const n = tens * 10 + ones;
          return {
            key: String(n),
            answers: [String(n)],
            printHtml: (showAns) => `<div class="p-row-between">${V.baseTen(tens, ones, { compact: true })}<div class="p-eq-side">→ ${V.blank(n, showAns)}</div></div>`,
            tabletPromptHtml: `${V.baseTen(tens, ones)}<div class="tb-q-text">수 모형이 나타내는 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u5-l6',
      no: 6,
      title: '50까지의 수의 순서를 알아볼까요',
      guide: '수의 순서에 맞게 빈칸에 알맞은 수를 써 보세요.',
      defaultCount: 8,
      cols: 2,
      example: {
        left: () => `<div class="tt-seq"><span class="seq-c">28</span><span class="seq-c">29</span><span class="seq-c is-blank">?</span><span class="seq-c">31</span></div>`,
        right: () => `<div class="tt-seq"><span class="seq-c">28</span><span class="seq-c">29</span><span class="seq-c is-ans">30</span><span class="seq-c">31</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          const start = U.randInt(11, 45);
          const seq = [start, start + 1, start + 2, start + 3, start + 4];
          const blankIdx = U.randInt(1, 3);
          const ans = seq[blankIdx];
          const renderSeq = (showAns) =>
            `<div class="tt-seq">${seq.map((v, i) =>
              i === blankIdx
                ? `<span class="seq-c ${showAns ? 'is-ans' : 'is-blank'}">${showAns ? ans : ''}</span>`
                : `<span class="seq-c">${v}</span>`
            ).join('')}</div>`;
          return {
            key: `${start}-${blankIdx}`,
            answers: [String(ans)],
            printHtml: (showAns) => renderSeq(showAns),
            tabletPromptHtml: `${renderSeq(false)}<div class="tb-q-text">빈칸에 들어갈 수는?</div>`
          };
        }, (p) => p.key);
      }
    },
    {
      id: '1-1-u5-l7',
      no: 7,
      title: '수의 크기를 비교해 볼까요 (50까지)',
      guide: '두 수의 크기를 비교하여 ○ 안에 > 또는 < 를 써 보세요.',
      defaultCount: 10,
      cols: 2,
      example: {
        left: () => `<div class="p-cmp"><span>34</span><span class="cmp-o">○</span><span>29</span></div>`,
        right: () => `<div class="p-cmp"><span>34</span><span class="cmp-o is-ans">&gt;</span><span>29</span></div>`
      },
      generate(count) {
        return U.unique(count, () => {
          let a = U.randInt(12, 50);
          let b = U.randInt(12, 50);
          while (a === b) b = U.randInt(12, 50);
          const ans = a > b ? '>' : '<';
          return {
            key: `${a}-${b}`,
            answers: [ans],
            choices: ['>', '<'],
            printHtml: (showAns) => `<div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o ${showAns ? 'is-ans' : ''}">${showAns ? ans : ''}</span><span class="cmp-n">${b}</span></div>`,
            tabletPromptHtml: `<div class="p-cmp"><span class="cmp-n">${a}</span><span class="cmp-o">?</span><span class="cmp-n">${b}</span></div><div class="tb-q-text">알맞은 부등호를 고르세요.</div>`
          };
        }, (p) => p.key);
      }
    }
  ];

  TokTok.registerSemester({
    id: 'g1-s1',
    grade: 1,
    semester: 1,
    label: '1학년 1학기',
    units: [
      { id: '1-1-u1', no: 1, title: '9까지의 수', color: '#f59e0b', soft: '#fffbeb', lessons: unit1Lessons },
      { id: '1-1-u3', no: 3, title: '덧셈과 뺄셈', color: '#14b8a6', soft: '#f0fdfa', lessons: unit3Lessons },
      { id: '1-1-u5', no: 5, title: '50까지의 수', color: '#a855f7', soft: '#faf5ff', lessons: unit5Lessons }
    ]
  });
})();
