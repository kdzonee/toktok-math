(function () {
  'use strict';

  const TokTok = (window.TokTok = window.TokTok || {});
  TokTok.semesters = TokTok.semesters || [];

  TokTok.registerSemester = function (semObj) {
    const idx = TokTok.semesters.findIndex((s) => s.id === semObj.id);
    if (idx >= 0) TokTok.semesters[idx] = semObj;
    else TokTok.semesters.push(semObj);
  };

  /* ================= 1. 난수 & 문제 중복 방지 유틸 ================= */
  const U = (TokTok.utils = {
    randInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    },
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    /** 중복 없는 문제 N개 생성 (keyFn으로 유일성 보장, 부족하면 허용) */
    unique(count, genFn, keyFn, maxTries = 400) {
      const seen = new Set();
      const out = [];
      let tries = 0;
      while (out.length < count && tries < maxTries) {
        tries++;
        const item = genFn(out.length);
        const k = keyFn ? keyFn(item) : JSON.stringify(item);
        if (!seen.has(k)) {
          seen.add(k);
          out.push(item);
        }
      }
      while (out.length < count) {
        out.push(genFn(out.length));
      }
      return out;
    },
    /** 원형 번호 ①②③... */
    circledNum(n) {
      const list = ['①','②','③','④','⑤','⑥','⑦','⑧','⑨','⑩','⑪','⑫','⑬','⑭','⑮','⑯','⑰','⑱','⑲','⑳'];
      return list[n - 1] || `(${n})`;
    },
    /** 한국어 수 읽기 (1~99) */
    koRead(n, style = 'sino') {
      if (style === 'native') {
        const map = { 0: '영', 1: '하나', 2: '둘', 3: '셋', 4: '넷', 5: '다섯', 6: '여섯', 7: '일곱', 8: '여덟', 9: '아홉', 10: '열' };
        if (map[n]) return map[n];
        const tens = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
        const t = Math.floor(n / 10);
        const o = n % 10;
        return tens[t] + (o ? map[o] : '');
      }
      const d = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
      if (n === 0) return '영';
      const t = Math.floor(n / 10);
      const o = n % 10;
      return (t ? (t === 1 ? '' : d[t]) + '십' : '') + d[o];
    }
  });

  /* ================= 2. 똑똑수학탐험대 SVG 시각 요소 빌더 ================= */
  const V = (TokTok.visual = {
    /** 단일 아이콘 SVG (dot, star, heart, tri, apple) */
    icon(shape, color, size = 16, crossed = false) {
      const s = size;
      let inner = '';
      if (shape === 'star') {
        inner = `<polygon points="12,2 15,9 22,9.5 16.5,14.2 18.2,21 12,17.3 5.8,21 7.5,14.2 2,9.5 9,9" fill="${color}"/>`;
      } else if (shape === 'heart') {
        inner = `<path d="M12 21s-7.5-4.7-9.6-9.1C.8 8.3 3.1 4.5 6.8 4.5c2.1 0 3.9 1.2 5.2 3 1.3-1.8 3.1-3 5.2-3 3.7 0 6 3.8 4.4 7.4C19.5 16.3 12 21 12 21z" fill="${color}"/>`;
      } else if (shape === 'tri') {
        inner = `<polygon points="12,3 22,20 2,20" fill="${color}"/>`;
      } else if (shape === 'hollow') {
        inner = `<circle cx="12" cy="12" r="8.2" fill="#ffffff" stroke="${color}" stroke-width="2.4"/>`;
      } else if (shape === 'dashed') {
        inner = `<circle cx="12" cy="12" r="8" fill="none" stroke="${color}" stroke-width="2.2" stroke-dasharray="3 2.5"/>`;
      } else {
        inner = `<circle cx="12" cy="12" r="8.8" fill="${color}"/>`;
      }
      const slash = crossed
        ? `<line x1="3" y1="21" x2="21" y2="3" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`
        : '';
      return `<svg class="tt-icon" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${inner}${slash}</svg>`;
    },

    /** 구체물 모음 (최대 5열 줄바꿈) */
    objectGroup(count, opts = {}) {
      const shape = opts.shape || 'dot';
      const color = opts.color || '#ef4444';
      const size = opts.size || 16;
      const cols = opts.cols || (count <= 5 ? Math.max(count, 1) : 5);
      const crossed = opts.crossed || 0; // 뒤에서 crossed개 빗금
      const items = [];
      for (let i = 0; i < count; i++) {
        const isCross = crossed > 0 && i >= count - crossed;
        items.push(V.icon(shape, color, size, isCross));
      }
      return `<div class="tt-obj-grid" style="grid-template-columns:repeat(${cols}, auto);">${items.join('')}</div>`;
    },

    /** 두 색이 섞인 구체물 모음 (예: 빨강 하트 a개 + 파랑 하트 b개) */
    splitObjectGroup(a, b, opts = {}) {
      const shape = opts.shape || 'heart';
      const colorA = opts.colorA || '#ef4444';
      const colorB = opts.colorB || '#0ea5e9';
      const size = opts.size || 15;
      const rowA = Array.from({ length: a }, () => V.icon(shape, colorA, size)).join('');
      const rowB = Array.from({ length: b }, () => V.icon(shape, colorB, size)).join('');
      if (opts.inline) {
        return `<div class="tt-obj-grid" style="grid-template-columns:repeat(${Math.min(a + b, 5)}, auto);">${rowA}${rowB}</div>`;
      }
      return `<div class="tt-split-rows"><div class="tt-obj-row">${rowA}</div><div class="tt-obj-row">${rowB}</div></div>`;
    },

    /**
     * 똑똑수학탐험대 모으기·가르기 카드
     * @param {'gather'|'split'} mode
     * @param {object} cfg { topHtml, leftHtml, rightHtml, bottomHtml, compact, highlight }
     */
    bondBox(mode, cfg) {
      const cls = ['tt-bond', `tt-bond-${mode}`, cfg.compact ? 'is-compact' : ''].filter(Boolean).join(' ');
      if (mode === 'gather') {
        return `
          <div class="${cls}">
            <div class="tt-bond-row">
              <div class="tt-box ${cfg.leftCls || ''}">${cfg.leftHtml}</div>
              <div class="tt-box ${cfg.rightCls || ''}">${cfg.rightHtml}</div>
            </div>
            <svg class="tt-bond-arrows" viewBox="0 0 140 26" aria-hidden="true">
              <defs><marker id="tt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs>
              <line x1="36" y1="2" x2="65" y2="23" stroke="#475569" stroke-width="2" marker-end="url(#tt-arr)"/>
              <line x1="104" y1="2" x2="75" y2="23" stroke="#475569" stroke-width="2" marker-end="url(#tt-arr)"/>
            </svg>
            <div class="tt-bond-row center">
              <div class="tt-box ${cfg.bottomCls || ''}">${cfg.bottomHtml}</div>
            </div>
          </div>`;
      }
      return `
        <div class="${cls}">
          <div class="tt-bond-row center">
            <div class="tt-box ${cfg.topCls || ''}">${cfg.topHtml}</div>
          </div>
          <svg class="tt-bond-arrows" viewBox="0 0 140 26" aria-hidden="true">
            <defs><marker id="tt-arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs>
            <line x1="65" y1="2" x2="36" y2="23" stroke="#475569" stroke-width="2" marker-end="url(#tt-arr-s)"/>
            <line x1="75" y1="2" x2="104" y2="23" stroke="#475569" stroke-width="2" marker-end="url(#tt-arr-s)"/>
          </svg>
          <div class="tt-bond-row">
            <div class="tt-box ${cfg.leftCls || ''}">${cfg.leftHtml}</div>
            <div class="tt-box ${cfg.rightCls || ''}">${cfg.rightHtml}</div>
          </div>
        </div>`;
    },

    /**
     * 똑똑수학탐험대 시그니처 원형 가르기·모으기판
     * @param {'split'|'gather'} mode
     * @param {string|number} whole
     * @param {string|number} left
     * @param {string|number} right
     * @param {object} opts { size, showAns, blankSide }
     */
    circleBond(mode, whole, left, right, opts = {}) {
      const size = opts.size || 104;
      const showAns = !!opts.showAns;
      const blankSide = opts.blankSide || (mode === 'split' ? 'right' : 'bottom');
      const txt = (val, isBlank) => {
        if (!isBlank) return `<text class="cb-num" x="0" y="0">${val}</text>`;
        if (showAns) return `<text class="cb-num cb-ans" x="0" y="0">${val}</text>`;
        if (opts.questionMark) return `<text class="cb-num cb-q" x="0" y="0">?</text>`;
        return '';
      };

      if (mode === 'split') {
        const leftBlank = blankSide === 'left';
        const rightBlank = blankSide === 'right';
        return `
          <svg class="tt-circle-bond" width="${size}" height="${size}" viewBox="0 0 120 120" aria-label="가르기 원형판">
            <path d="M 8,60 A 52,52 0 0,1 112,60 Z" fill="#99cc33" class="cb-top"/>
            <path d="M 8,60 A 52,52 0 0,0 60,112 L 60,60 Z" fill="${leftBlank ? '#ffffff' : '#ffd53d'}" class="cb-part"/>
            <path d="M 60,60 L 60,112 A 52,52 0 0,0 112,60 Z" fill="${rightBlank ? '#ffffff' : '#ffd53d'}" class="cb-part"/>
            <circle cx="60" cy="60" r="52" fill="none" stroke="#4b3f35" stroke-width="4.2"/>
            <line x1="8" y1="60" x2="112" y2="60" stroke="#4b3f35" stroke-width="3.6"/>
            <line x1="60" y1="60" x2="60" y2="112" stroke="#4b3f35" stroke-width="3.6"/>
            <g transform="translate(60, 41)">${txt(whole, false)}</g>
            <g transform="translate(38, 89)">${txt(left, leftBlank)}</g>
            <g transform="translate(82, 89)">${txt(right, rightBlank)}</g>
          </svg>`;
      }
      // gather mode: top-left & top-right green, bottom yellow/white
      const bottomBlank = blankSide === 'bottom';
      return `
        <svg class="tt-circle-bond" width="${size}" height="${size}" viewBox="0 0 120 120" aria-label="모으기 원형판">
          <path d="M 8,60 A 52,52 0 0,1 60,8 L 60,60 Z" fill="#99cc33" class="cb-top"/>
          <path d="M 60,8 A 52,52 0 0,1 112,60 L 60,60 Z" fill="#99cc33" class="cb-top"/>
          <path d="M 8,60 A 52,52 0 0,0 112,60 Z" fill="${bottomBlank ? '#ffffff' : '#ffd53d'}" class="cb-part"/>
          <circle cx="60" cy="60" r="52" fill="none" stroke="#4b3f35" stroke-width="4.2"/>
          <line x1="8" y1="60" x2="112" y2="60" stroke="#4b3f35" stroke-width="3.6"/>
          <line x1="60" y1="8" x2="60" y2="60" stroke="#4b3f35" stroke-width="3.6"/>
          <g transform="translate(38, 43)">${txt(left, false)}</g>
          <g transform="translate(82, 43)">${txt(right, false)}</g>
          <g transform="translate(60, 91)">${txt(whole, bottomBlank)}</g>
        </svg>`;
    },

    /**
     * 10칸 수판 (Ten-frame)
     * cells: 길이 0~10 배열, 각 원소는 { shape, color, crossed } 또는 null
     */
    tenFrame(cells, opts = {}) {
      const compact = opts.compact ? 'is-compact' : '';
      const iconSize = opts.compact ? 14 : 18;
      const html = [];
      for (let i = 0; i < 10; i++) {
        const c = cells[i];
        html.push(`<div class="tt-tf-cell">${c ? V.icon(c.shape || 'dot', c.color || '#0ea5e9', iconSize, !!c.crossed) : ''}</div>`);
      }
      return `<div class="tt-ten-frame ${compact}">${html.join('')}</div>`;
    },

    /** 덧셈/뺄셈용 10칸 수판 간편 생성 */
    tenFrameAdd(a, b, opts = {}) {
      const shapeA = opts.shapeA || 'dot';
      const shapeB = opts.shapeB || 'dot';
      const colorA = opts.colorA || '#0ea5e9';
      const colorB = opts.colorB || '#f97316';
      const cells = [];
      for (let i = 0; i < a; i++) cells.push({ shape: shapeA, color: colorA });
      for (let i = 0; i < b; i++) cells.push({ shape: shapeB, color: colorB });
      return V.tenFrame(cells, opts);
    },

    tenFrameSub(total, sub, opts = {}) {
      const color = opts.color || '#0ea5e9';
      const cells = [];
      for (let i = 0; i < total; i++) {
        cells.push({ shape: 'dot', color, crossed: i >= total - sub });
      }
      return V.tenFrame(cells, opts);
    },

    /** 받아올림/받아내림용 쌍둥이 10칸 수판 */
    twinTenFrame(a, b, mode = 'carry', opts = {}) {
      if (mode === 'carry_done') {
        const need = Math.max(0, 10 - a);
        const rem = Math.max(0, b - need);
        const left = [
          ...Array.from({ length: a }, () => ({ shape: 'dot', color: '#1e293b' })),
          ...Array.from({ length: need }, () => ({ shape: 'hollow', color: '#ea580c' }))
        ];
        const right = Array.from({ length: rem }, () => ({ shape: 'hollow', color: '#1e293b' }));
        return `<div class="tt-twin-tf">${V.tenFrame(left, { compact: true })}${V.tenFrame(right, { compact: true })}</div>`;
      }
      if (mode === 'carry') {
        const left = Array.from({ length: a }, () => ({ shape: 'dot', color: '#1e293b' }));
        const right = Array.from({ length: b }, () => ({ shape: 'hollow', color: '#1e293b' }));
        return `<div class="tt-twin-tf">${V.tenFrame(left, { compact: true })}${V.tenFrame(right, { compact: true })}</div>`;
      }
      // borrow: total = 10 + ones, subtract sub from first 10 (or from ones+ten)
      const ones = a - 10;
      const left = Array.from({ length: 10 }, (_, i) => ({
        shape: 'dot',
        color: '#0ea5e9',
        crossed: i >= 10 - b
      }));
      const right = Array.from({ length: ones }, () => ({ shape: 'dot', color: '#f97316' }));
      return `<div class="tt-twin-tf">${V.tenFrame(left, { compact: true })}${V.tenFrame(right, { compact: true })}</div>`;
    },

    /** 십 모형(막대) + 일 모형(낱개) */
    baseTen(tens, ones, opts = {}) {
      const rods = [];
      const crossTens = opts.crossTens || 0;
      const crossOnes = opts.crossOnes || 0;
      const rodColor = opts.rodColor || '#22c55e';
      const oneColor = opts.oneColor || '#f59e0b';

      for (let i = 0; i < tens; i++) {
        const isX = crossTens > 0 && i >= tens - crossTens;
        rods.push(`<div class="tt-rod ${isX ? 'is-crossed' : ''}" style="--rod-c:${rodColor}"></div>`);
      }
      const cubes = [];
      for (let i = 0; i < ones; i++) {
        const isX = crossOnes > 0 && i >= ones - crossOnes;
        cubes.push(`<div class="tt-cube ${isX ? 'is-crossed' : ''}" style="--cube-c:${oneColor}"></div>`);
      }
      return `
        <div class="tt-baseten ${opts.compact ? 'is-compact' : ''}">
          ${tens > 0 ? `<div class="tt-rods">${rods.join('')}</div>` : ''}
          ${ones > 0 ? `<div class="tt-cubes">${cubes.join('')}</div>` : ''}
        </div>`;
    },

    /** 두 자리 덧셈용 위/아래 수 모형 */
    baseTenAdd(a, b) {
      const t1 = Math.floor(a / 10), o1 = a % 10;
      const t2 = Math.floor(b / 10), o2 = b % 10;
      return `
        <div class="tt-baseten-stack">
          <div class="tt-bt-row">${V.baseTen(t1, o1, { compact: true, oneColor: '#22c55e' })}</div>
          <div class="tt-bt-plus">+</div>
          <div class="tt-bt-row">${V.baseTen(t2, o2, { compact: true, oneColor: '#f59e0b' })}</div>
        </div>`;
    },

    /** 세로셈 표기 */
    verticalCalc(a, b, op, ans, showAns) {
      const aStr = String(a).padStart(2, ' ');
      const bStr = String(b).padStart(2, ' ');
      const ansHtml = showAns
        ? `<span class="tt-ans-txt">${ans}</span>`
        : `<span class="tt-v-blank"></span>`;
      return `
        <div class="tt-vcalc">
          <div class="tt-v-row"><span class="tt-v-op"></span><span class="tt-v-d">${aStr[0].trim()}</span><span class="tt-v-d">${aStr[1]}</span></div>
          <div class="tt-v-row tt-v-line"><span class="tt-v-op ${op === '+' ? 'is-plus' : 'is-minus'}">${op}</span><span class="tt-v-d">${bStr[0].trim()}</span><span class="tt-v-d">${bStr[1]}</span></div>
          <div class="tt-v-ans">${ansHtml}</div>
        </div>`;
    },

    /** 빈칸 표시 (인쇄용) */
    blank(ans, showAns, wide = false) {
      return `<span class="tt-blank ${wide ? 'is-wide' : ''} ${showAns ? 'is-ans' : ''}">${showAns ? ans : ''}</span>`;
    }
  });
})();
