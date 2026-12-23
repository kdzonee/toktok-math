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
    /** 한국어 수 읽기 (0~9999) */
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
      const th = Math.floor(n / 1000);
      const h = Math.floor((n % 1000) / 100);
      const t = Math.floor((n % 100) / 10);
      const o = n % 10;
      return (
        (th ? (th === 1 ? '' : d[th]) + '천' : '') +
        (h ? (h === 1 ? '' : d[h]) + '백' : '') +
        (t ? (t === 1 ? '' : d[t]) + '십' : '') +
        d[o]
      );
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

    /** 정확한 10칸 십 모형 SVG (어떤 배율/인쇄에서도 항상 정확히 10칸) */
    tenRod(opts = {}) {
      const color = opts.color || '#22c55e';
      const stroke = opts.borrow ? '#dc2626' : '#15803d';
      const dash = opts.borrow ? ' stroke-dasharray="3 2"' : '';
      const cls = ['tt-rod-svg', opts.compact ? 'is-compact' : '', opts.crossed ? 'is-crossed' : '', opts.borrow ? 'is-borrow' : ''].filter(Boolean).join(' ');
      const lines = [11, 21, 31, 41, 51, 61, 71, 81, 91]
        .map((y) => `<line x1="1.6" y1="${y}" x2="12.4" y2="${y}" stroke="#ffffff" stroke-width="${y === 51 ? '2' : '1.1'}"/>`)
        .join('');
      const slash = opts.crossed
        ? `<line x1="1" y1="101" x2="13" y2="1" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>`
        : '';
      return `<svg class="${cls}" viewBox="0 0 14 102" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect x="1" y="1" width="12" height="100" rx="1.6" fill="${color}" stroke="${stroke}" stroke-width="1.4"${dash}/>${lines}${slash}</svg>`;
    },

    /** 정확한 10×10=100칸 백 모형 SVG */
    hundredFlat(opts = {}) {
      const cls = ['tt-hund-svg', opts.compact ? 'is-compact' : ''].filter(Boolean).join(' ');
      const lines = [11, 21, 31, 41, 51, 61, 71, 81, 91]
        .map((p) => {
          const sw = p === 51 ? '1.8' : '0.9';
          return `<line x1="${p}" y1="1.5" x2="${p}" y2="100.5" stroke="#ffffff" stroke-width="${sw}" stroke-opacity="0.88"/><line x1="1.5" y1="${p}" x2="100.5" y2="${p}" stroke="#ffffff" stroke-width="${sw}" stroke-opacity="0.88"/>`;
        })
        .join('');
      return `<svg class="${cls}" viewBox="0 0 102 102" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect x="1" y="1" width="100" height="100" rx="2" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>${lines}</svg>`;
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
        rods.push(V.tenRod({ color: rodColor, compact: opts.compact, crossed: isX }));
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

    /** 천 모형 (3D 등각 큐브 SVG) */
    thousandCube(size = 34) {
      return `<svg class="tt-thou" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">
        <polygon points="20,3 36,11 20,19 4,11" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.3"/>
        <polygon points="4,11 20,19 20,37 4,29" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.3"/>
        <polygon points="36,11 20,19 20,37 36,29" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.3"/>
        <line x1="12" y1="7" x2="28" y2="15" stroke="#bfdbfe" stroke-width="0.7"/>
        <line x1="28" y1="7" x2="12" y2="15" stroke="#bfdbfe" stroke-width="0.7"/>
        <line x1="4" y1="20" x2="20" y2="28" stroke="#93c5fd" stroke-width="0.7"/>
        <line x1="36" y1="20" x2="20" y2="28" stroke="#93c5fd" stroke-width="0.7"/>
        <line x1="12" y1="15" x2="12" y2="33" stroke="#93c5fd" stroke-width="0.7"/>
        <line x1="28" y1="15" x2="28" y2="33" stroke="#93c5fd" stroke-width="0.7"/>
      </svg>`;
    },

    /** 천·백·십·일 모형 (trays: 3 또는 4이면 자리판 박스 형태) */
    baseTenFull(thousands, hundreds, tens, ones, opts = {}) {
      const compact = !!opts.compact;
      const thSize = compact ? 22 : 30;
      const thHtml = Array.from({ length: thousands }, () => V.thousandCube(thSize)).join('');
      const hHtml = Array.from({ length: hundreds }, () => V.hundredFlat({ compact })).join('');
      const tHtml = Array.from({ length: tens }, () => V.tenRod({ compact })).join('');
      const oHtml = Array.from({ length: ones }, () => `<div class="tt-cube"></div>`).join('');

      if (opts.trays === 4) {
        return `
          <div class="tt-pv-trays is-4 ${compact ? 'is-compact' : ''}">
            <div class="tt-pv-col is-th">
              <div class="tt-pv-lbl">${opts.labels ? opts.labels[0] : '천'}</div>
              <div class="tt-pv-area tt-th-grid">${thHtml}</div>
            </div>
            <div class="tt-pv-col is-h">
              <div class="tt-pv-lbl">${opts.labels ? opts.labels[1] : '백'}</div>
              <div class="tt-pv-area tt-h-grid">${hHtml}</div>
            </div>
            <div class="tt-pv-col is-t">
              <div class="tt-pv-lbl">${opts.labels ? opts.labels[2] : '십'}</div>
              <div class="tt-pv-area tt-rods">${tHtml}</div>
            </div>
            <div class="tt-pv-col is-o">
              <div class="tt-pv-lbl">${opts.labels ? opts.labels[3] : '일'}</div>
              <div class="tt-pv-area tt-cubes">${oHtml}</div>
            </div>
          </div>`;
      }
      if (opts.trays === 3) {
        return `
          <div class="tt-pv-trays is-3 ${compact ? 'is-compact' : ''}">
            <div class="tt-pv-col is-h">
              <div class="tt-pv-lbl">${opts.labels ? opts.labels[0] : '백 모형'}</div>
              <div class="tt-pv-area tt-h-grid">${hHtml}</div>
            </div>
            <div class="tt-pv-col is-t">
              <div class="tt-pv-lbl">${opts.labels ? opts.labels[1] : '십 모형'}</div>
              <div class="tt-pv-area tt-rods">${tHtml}</div>
            </div>
            <div class="tt-pv-col is-o">
              <div class="tt-pv-lbl">${opts.labels ? opts.labels[2] : '일 모형'}</div>
              <div class="tt-pv-area tt-cubes">${oHtml}</div>
            </div>
          </div>`;
      }
      return `
        <div class="tt-baseten-full ${compact ? 'is-compact' : ''}">
          ${thousands > 0 ? `<div class="tt-th-grid">${thHtml}</div>` : ''}
          ${hundreds > 0 ? `<div class="tt-h-grid">${hHtml}</div>` : ''}
          ${tens > 0 ? `<div class="tt-rods">${tHtml}</div>` : ''}
          ${ones > 0 ? `<div class="tt-cubes">${oHtml}</div>` : ''}
        </div>`;
    },

    /** 동전·지폐 묶음 SVG (1000원 지폐 옵션 k1000) */
    coins(h100, t10, o1, opts = {}) {
      const k1000 = opts.k1000 || 0;
      const coinSvg = (val, fill, stroke, txtColor, size = 24) => `
        <svg class="tt-coin" width="${size}" height="${size}" viewBox="0 0 28 28" aria-hidden="true">
          <circle cx="14" cy="14" r="12.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
          <circle cx="14" cy="14" r="9.4" fill="none" stroke="${stroke}" stroke-width="0.7" stroke-dasharray="2 1.5"/>
          <text x="14" y="14.6" text-anchor="middle" dominant-baseline="central" font-size="${val === 100 ? '8.5' : '9.5'}" font-weight="900" fill="${txtColor}">${val}</text>
        </svg>`;
      const billSvg = () => `
        <svg class="tt-bill" width="44" height="22" viewBox="0 0 48 24" aria-hidden="true">
          <rect x="1" y="1" width="46" height="22" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
          <rect x="4" y="4" width="40" height="16" rx="1.5" fill="none" stroke="#60a5fa" stroke-width="0.8"/>
          <text x="24" y="12.6" text-anchor="middle" dominant-baseline="central" font-size="9.5" font-weight="900" fill="#1e40af">1000</text>
        </svg>`;
      const size = opts.compact ? 21 : 24;
      const groups = [];
      if (k1000 > 0) {
        groups.push(`<div class="tt-coin-grp">${Array.from({ length: k1000 }, billSvg).join('')}</div>`);
      }
      if (h100 > 0) {
        groups.push(`<div class="tt-coin-grp">${Array.from({ length: h100 }, () => coinSvg(100, '#e2e8f0', '#64748b', '#1e293b', size)).join('')}</div>`);
      }
      if (t10 > 0) {
        groups.push(`<div class="tt-coin-grp">${Array.from({ length: t10 }, () => coinSvg(10, '#fde68a', '#b45309', '#78350f', size)).join('')}</div>`);
      }
      if (o1 > 0) {
        groups.push(`<div class="tt-coin-grp">${Array.from({ length: o1 }, () => coinSvg(1, '#fed7aa', '#c2410c', '#7c2d12', Math.max(18, size - 2))).join('')}</div>`);
      }
      return `<div class="tt-coins ${opts.compact ? 'is-compact' : ''}">${groups.join('')}</div>`;
    },

    /** 받아내림용 수 모형 (마지막 십 모형 1개 강조 지원) */
    baseTenSub(a, b, opts = {}) {
      const tens = Math.floor(a / 10);
      const ones = a % 10;
      const borrowHighlight = opts.borrowHighlight !== false && (ones < b % 10 || (b >= 10 && ones < b % 10));
      const rodColor = opts.rodColor || '#22c55e';
      const oneColor = opts.oneColor || '#f59e0b';
      const rods = [];
      for (let i = 0; i < tens; i++) {
        const isBorrow = borrowHighlight && i === tens - 1;
        rods.push(V.tenRod({ color: rodColor, compact: opts.compact, borrow: isBorrow }));
      }
      const cubes = [];
      for (let i = 0; i < ones; i++) {
        cubes.push(`<div class="tt-cube" style="--cube-c:${oneColor}"></div>`);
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

    /** 세로셈 표기 (2~3자리 피연산자 및 3자리 합, 받아올림/받아내림 보조 안내 지원) */
    verticalCalc(a, b, op, ans, showAns, opts = {}) {
      const cols = Math.max(2, String(a).length, String(b).length, String(ans).length);
      const aStr = String(a).padStart(cols, ' ');
      const bStr = String(b).padStart(cols, ' ');
      const is3d = cols >= 3;
      const guideRow = opts.carryGuide
        ? `<div class="tt-v-guide-row"><span class="tt-v-op"></span>${Array.from({ length: cols }, (_, i) =>
            opts.carryGuide === 'carry' && i < cols - 1
              ? `<span class="tt-v-gcell" title="받아올림 메모"></span>`
              : opts.carryGuide === 'borrow' && i === cols - 1
                ? `<span class="tt-v-gcell is-b">10</span>`
                : `<span class="tt-v-gcell is-empty"></span>`
          ).join('')}</div>`
        : '';
      const aDigits = aStr.split('').map((ch) => `<span class="tt-v-d">${ch.trim()}</span>`).join('');
      const bDigits = bStr.split('').map((ch) => `<span class="tt-v-d">${ch.trim()}</span>`).join('');
      const ansHtml = showAns
        ? `<span class="tt-v-blank ${is3d ? 'is-3d' : ''} is-ans">${ans}</span>`
        : `<span class="tt-v-blank ${is3d ? 'is-3d' : ''}"></span>`;
      const isPlus = op === '+';
      return `
        <div class="tt-vcalc ${is3d ? 'is-3d' : ''}">
          ${guideRow}
          <div class="tt-v-row"><span class="tt-v-op"></span>${aDigits}</div>
          <div class="tt-v-row tt-v-line"><span class="tt-v-op ${isPlus ? 'is-plus' : 'is-minus'}">${op}</span>${bDigits}</div>
          <div class="tt-v-ans">${ansHtml}</div>
        </div>`;
    },

    /** 세 수의 단계별 계산 가지 (PDF 2-1 3단원 7차시 p.40) */
    stepCalc(a, op1, b, op2, c, finalAns, showAns, opts = {}) {
      const mid = op1 === '+' ? a + b : a - b;
      const cls1 = op1 === '+' ? 'op-plus' : 'op-minus';
      const cls2 = op2 === '+' ? 'op-plus' : 'op-minus';
      const eqRow = `
        <div class="p-eq-line">
          <span class="sc-n">${a}</span>
          <span class="${cls1}">${op1}</span>
          <span class="sc-n">${b}</span>
          <span class="${cls2}">${op2}</span>
          <span class="sc-n">${c}</span>
          <span>=</span>
          ${V.blank(finalAns, showAns, 'wide')}
        </div>`;
      if (!opts.showSteps) {
        return `<div class="tt-stepcalc is-flat">${eqRow}</div>`;
      }
      return `
        <div class="tt-stepcalc">
          ${eqRow}
          <div class="sc-guides">
            <div class="sc-branch sc-b1">
              <div class="sc-bracket-top"></div>
              <div class="sc-mid-box">${V.blank(mid, showAns, 'sm')}</div>
            </div>
            <div class="sc-branch-label"><span class="${cls2}">${op2}</span> ${c} → 위 빈칸에 쓰기</div>
          </div>
        </div>`;
    },

    /** 쌍둥이 10칸 수판 20칸 (PDF 2-1 3단원 8~10차시) */
    twinTenFrame20(blackCount, hollowCount, opts = {}) {
      const mode = opts.mode || 'rel';
      const crossCount = opts.crossCount || 0;
      const cells = [];
      for (let i = 0; i < 20; i++) {
        if (mode === 'rel') {
          if (i < blackCount) cells.push({ shape: 'dot', color: '#1e293b' });
          else if (i < blackCount + hollowCount) cells.push({ shape: 'hollow', color: '#475569' });
          else cells.push(null);
        } else if (mode === 'add_blank') {
          if (i < blackCount) cells.push({ shape: 'dot', color: '#1e293b' });
          else if (opts.showDashed && i < blackCount + hollowCount) cells.push({ shape: 'dashed', color: '#ea580c' });
          else cells.push(null);
        } else {
          // sub_blank
          if (i < blackCount) {
            cells.push({
              shape: 'dot',
              color: '#1e293b',
              crossed: crossCount > 0 && i >= blackCount - crossCount
            });
          } else {
            cells.push(null);
          }
        }
      }
      return `<div class="tt-twin-tf">${V.tenFrame(cells.slice(0, 10), { compact: true })}${V.tenFrame(cells.slice(10, 20), { compact: true })}</div>`;
    },

    /** 묶음 그림 / 격자 배열 / 연결큐브 (2-1 6단원, 2-2 2단원) */
    bundleGroups(perGroup, groupCount, opts = {}) {
      const shape = opts.shape || 'dot';
      const color = opts.color || '#1e293b';
      const size = opts.size || 10;
      const style = opts.style || 'bundle';

      if (style === 'array') {
        const rows = [];
        for (let r = 0; r < groupCount; r++) {
          const items = Array.from({ length: perGroup }, () => V.icon(shape, opts.colors ? opts.colors[r % opts.colors.length] : color, size)).join('');
          rows.push(`<div class="tt-arr-row">${items}</div>`);
        }
        return `<div class="tt-array">${rows.join('')}</div>`;
      }

      if (style === 'cubes') {
        const makeStrip = (cls) => `<div class="tt-cube-strip ${cls}">${Array.from({ length: perGroup }, () => `<span class="tt-cs-cell"></span>`).join('')}</div>`;
        const orangeStrips = Array.from({ length: groupCount }, () => makeStrip('is-orange')).join('');
        return `
          <div class="tt-cube-compare">
            <div class="tt-cc-side">
              <span class="tt-cc-lbl">초록</span>
              ${makeStrip('is-green')}
            </div>
            <div class="tt-cc-side">
              <span class="tt-cc-lbl">주황</span>
              <div class="tt-cc-group">${orangeStrips}</div>
            </div>
          </div>`;
      }

      // default: bundle boxes
      const boxes = [];
      const cols = perGroup <= 4 ? perGroup : Math.min(5, Math.ceil(perGroup / 2));
      for (let g = 0; g < groupCount; g++) {
        const dots = Array.from({ length: perGroup }, () => V.icon(shape, color, size)).join('');
        boxes.push(`<div class="tt-bundle-box" style="grid-template-columns:repeat(${cols}, auto);">${dots}</div>`);
      }
      return `<div class="tt-bundles ${groupCount >= 7 ? 'is-many' : ''}">${boxes.join('')}</div>`;
    },

    /** 미니 곱셈표 (2-2 2단원 8차시) */
    miniMultTable(rowNums, colNums, blankCells, showAns) {
      const blankMap = new Set(blankCells.map((c) => `${c[0]},${c[1]}`));
      const head = `<tr><th class="mt-op">×</th>${colNums.map((c) => `<th>${c}</th>`).join('')}</tr>`;
      const body = rowNums.map((r) => {
        const cells = colNums.map((c) => {
          const isBlank = blankMap.has(`${r},${c}`);
          const prod = r * c;
          if (!isBlank) return `<td>${prod}</td>`;
          return `<td class="mt-blank-cell ${showAns ? 'is-ans' : ''}">${showAns ? prod : ''}</td>`;
        }).join('');
        return `<tr><th>${r}</th>${cells}</tr>`;
      }).join('');
      return `<table class="tt-mtable"><thead>${head}</thead><tbody>${body}</tbody></table>`;
    },

    /** 아날로그 시계 SVG (2-2 4단원) */
    analogClock(hour, minute, opts = {}) {
      const size = opts.size || 104;
      const showMinHelper = !!opts.showMinHelper;
      const hAngle = ((hour % 12) + minute / 60) * 30;
      const mAngle = minute * 6;
      const ticks = [];
      for (let i = 0; i < 60; i++) {
        const rad = (i * 6 - 90) * (Math.PI / 180);
        const isHour = i % 5 === 0;
        const r1 = isHour ? 40 : 42.5;
        const r2 = 45.5;
        ticks.push(`<line x1="${(50 + Math.cos(rad) * r1).toFixed(2)}" y1="${(50 + Math.sin(rad) * r1).toFixed(2)}" x2="${(50 + Math.cos(rad) * r2).toFixed(2)}" y2="${(50 + Math.sin(rad) * r2).toFixed(2)}" stroke="${isHour ? '#0f172a' : '#64748b'}" stroke-width="${isHour ? '1.8' : '0.9'}" stroke-linecap="round"/>`);
      }
      const nums = [];
      const minHelpers = [];
      for (let i = 1; i <= 12; i++) {
        const rad = (i * 30 - 90) * (Math.PI / 180);
        const x = (50 + Math.cos(rad) * 32.5).toFixed(2);
        const y = (50 + Math.sin(rad) * 32.5).toFixed(2);
        nums.push(`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="9.5" font-weight="900" fill="#1e293b">${i}</text>`);
        if (showMinHelper) {
          const mx = (50 + Math.cos(rad) * 53.5).toFixed(2);
          const my = (50 + Math.sin(rad) * 53.5).toFixed(2);
          minHelpers.push(`<text x="${mx}" y="${my}" text-anchor="middle" dominant-baseline="central" font-size="6.4" font-weight="800" fill="#2563eb">${i * 5 === 60 ? '0' : i * 5}</text>`);
        }
      }
      const vb = showMinHelper ? '-9 -9 118 118' : '0 0 100 100';
      return `
        <svg class="tt-clock" width="${size}" height="${size}" viewBox="${vb}" aria-label="${hour}시 ${minute}분 시계">
          <circle cx="50" cy="50" r="47" fill="#ffffff" stroke="#0ea5e9" stroke-width="3.6"/>
          ${ticks.join('')}
          ${nums.join('')}
          ${minHelpers.join('')}
          <g transform="rotate(${hAngle} 50 50)">
            <line x1="50" y1="50" x2="50" y2="27" stroke="#db2777" stroke-width="3.8" stroke-linecap="round"/>
          </g>
          <g transform="rotate(${mAngle} 50 50)">
            <line x1="50" y1="50" x2="50" y2="14" stroke="#65a30d" stroke-width="2.5" stroke-linecap="round"/>
          </g>
          <circle cx="50" cy="50" r="3" fill="#0f172a"/>
        </svg>`;
    },

    /** 빈칸 표시 (인쇄용) - boolean wide 하위 호환 + 'wide'|'xl'|'sm' */
    blank(ans, showAns, size = false) {
      let sizeCls = '';
      if (size === true || size === 'wide') sizeCls = 'is-wide';
      else if (size === 'xl') sizeCls = 'is-xl';
      else if (size === 'sm') sizeCls = 'is-sm';
      return `<span class="tt-blank ${sizeCls} ${showAns ? 'is-ans' : ''}">${showAns ? ans : ''}</span>`;
    },

    /** 평면도형 SVG (2-1 2단원: 삼각형·사각형·원 및 비도형 판별) */
    geoShape(kind, opts = {}) {
      const size = opts.size || 74;
      const stroke = opts.stroke || '#1e293b';
      const fill = opts.fill || '#fef3c7';
      const sw = opts.strokeWidth || 2.8;
      const map = {
        tri_eq: `<polygon points="50,14 86,80 14,80" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        tri_right: `<polygon points="18,18 18,82 84,82" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        tri_obt: `<polygon points="12,72 88,78 38,26" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        tri_tilt: `<polygon points="22,16 88,46 36,86" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        not_tri_curve: `<path d="M50,14 Q86,52 84,80 Q50,86 16,80 Q14,52 50,14 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        not_tri_open: `<polyline points="16,78 50,16 84,78" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`,
        not_tri_pent: `<polygon points="50,12 88,38 74,84 26,84 12,38" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        quad_sq: `<rect x="18" y="18" width="64" height="64" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        quad_rect: `<rect x="12" y="28" width="76" height="44" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        quad_para: `<polygon points="26,24 88,24 72,76 10,76" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        quad_trap: `<polygon points="28,24 72,24 88,76 12,76" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        quad_diam: `<polygon points="50,12 84,50 50,88 16,50" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        quad_tilt: `<polygon points="18,22 76,14 86,74 28,86" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        not_quad_open: `<polyline points="18,78 18,24 82,24 82,78" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`,
        not_quad_curve: `<path d="M18,22 L82,22 L82,66 Q50,92 18,66 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        circle_sm: `<circle cx="50" cy="50" r="24" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
        circle_md: `<circle cx="50" cy="50" r="34" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
        circle_lg: `<circle cx="50" cy="50" r="40" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
        not_circ_oval: `<ellipse cx="50" cy="50" rx="40" ry="23" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
        not_circ_sector: `<path d="M50,50 L50,12 A38,38 0 1,1 14,62 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`,
        not_circ_open: `<path d="M74,22 A36,36 0 1,0 84,58" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`,
        not_circ_bump: `<path d="M50,12 C68,12 82,28 84,48 C86,70 68,86 48,86 C26,86 14,72 16,52 C18,30 30,12 50,12 Z M50,12 Q64,34 84,48" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`,
        not_circ_star: `<polygon points="50,10 61,35 88,38 68,57 74,84 50,70 26,84 32,57 12,38 39,35" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
      };
      return `<svg class="tt-geo" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${map[kind] || map.tri_eq}</svg>`;
    },

    /** 정통 7조각 칠교판 SVG (①② 큰삼각, ③⑤ 작은삼각, ④ 정사각, ⑥ 평행사변형, ⑦ 중간삼각) */
    tangram(opts = {}) {
      const size = opts.size || 104;
      const hi = new Set(opts.highlight || []);
      const pieces = [
        { id: 1, d: '0,0 100,0 50,50', fill: '#4f9e85', tx: 50, ty: 20 },
        { id: 2, d: '100,0 100,100 50,50', fill: '#e07a5f', tx: 80, ty: 50 },
        { id: 3, d: '0,0 25,25 0,50', fill: '#3d5a80', tx: 9, ty: 25 },
        { id: 4, d: '25,25 50,50 25,75 0,50', fill: '#f2cc8f', tx: 25, ty: 50 },
        { id: 5, d: '50,50 75,75 25,75', fill: '#81b29a', tx: 50, ty: 67 },
        { id: 6, d: '25,75 75,75 100,100 50,100', fill: '#9872b3', tx: 62, ty: 88 },
        { id: 7, d: '0,50 25,75 50,100 0,100', fill: '#e76f51', tx: 18, ty: 83 }
      ];
      const circled = ['', '①', '②', '③', '④', '⑤', '⑥', '⑦'];
      const polys = pieces.map((p) => {
        const isHi = hi.has(p.id);
        const dim = hi.size > 0 && !isHi;
        return `<polygon points="${p.d}" fill="${p.fill}" fill-opacity="${dim ? '0.28' : '1'}" stroke="${isHi ? '#dc2626' : '#ffffff'}" stroke-width="${isHi ? '3.4' : '1.6'}" stroke-linejoin="round"/>`;
      }).join('');
      const labels = pieces.map((p) => {
        const isHi = hi.has(p.id);
        const dim = hi.size > 0 && !isHi;
        return `<text x="${p.tx}" y="${p.ty}" text-anchor="middle" dominant-baseline="central" font-size="${isHi ? '15' : '11.5'}" font-weight="900" fill="${isHi ? '#111827' : '#ffffff'}" fill-opacity="${dim ? '0.4' : '1'}" stroke="${isHi ? '#ffffff' : 'none'}" stroke-width="${isHi ? '2.5' : '0'}" paint-order="stroke">${circled[p.id]}</text>`;
      }).join('');
      return `<svg class="tt-tangram" width="${size}" height="${size}" viewBox="-3 -3 106 106" aria-label="칠교판">${polys}${labels}</svg>`;
    },

    /** 등각투영 3D 쌓기나무 SVG (grid: 2D 높이 배열, 뒤→앞·아래→위 렌더링) */
    stackBlocks(grid, opts = {}) {
      const unit = opts.unit || 16;
      const topC = opts.topColor || '#86efac';
      const leftC = opts.leftColor || '#4ade80';
      const rightC = opts.rightColor || '#16a34a';
      const strokeC = opts.strokeColor || '#14532d';
      const rows = grid.length;
      const cols = Math.max(...grid.map((r) => r.length));
      const maxH = Math.max(1, ...grid.flat());

      const dx = unit * 0.86;
      const dy = unit * 0.48;
      const dz = unit * 0.92;

      const proj = (r, c, z) => [
        (c - r) * dx,
        (c + r) * dy - z * dz
      ];

      const cubes = [];
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      const track = (x, y) => {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      };

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const h = grid[r][c] || 0;
          for (let z = 0; z < h; z++) {
            const p001 = proj(r, c, z + 1);
            const p011 = proj(r, c + 1, z + 1);
            const p111 = proj(r + 1, c + 1, z + 1);
            const p101 = proj(r + 1, c, z + 1);
            const p100 = proj(r + 1, c, z);
            const p110 = proj(r + 1, c + 1, z);
            const p010 = proj(r, c + 1, z);
            [p001, p011, p111, p101, p100, p110, p010].forEach(([x, y]) => track(x, y));
            const fmt = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
            cubes.push(`
              <polygon points="${fmt(p001)} ${fmt(p011)} ${fmt(p111)} ${fmt(p101)}" fill="${topC}" stroke="${strokeC}" stroke-width="1.1" stroke-linejoin="round"/>
              <polygon points="${fmt(p101)} ${fmt(p111)} ${fmt(p110)} ${fmt(p100)}" fill="${leftC}" stroke="${strokeC}" stroke-width="1.1" stroke-linejoin="round"/>
              <polygon points="${fmt(p111)} ${fmt(p011)} ${fmt(p010)} ${fmt(p110)}" fill="${rightC}" stroke="${strokeC}" stroke-width="1.1" stroke-linejoin="round"/>`);
          }
        }
      }
      if (!cubes.length) return '';
      const pad = 4;
      const vw = maxX - minX + pad * 2;
      const vh = maxY - minY + pad * 2;
      const scale = opts.maxH ? Math.min(1.25, opts.maxH / vh) : 1;
      const w = (vw * scale).toFixed(0);
      const h = (vh * scale).toFixed(0);
      return `<svg class="tt-stack" width="${w}" height="${h}" viewBox="${(minX - pad).toFixed(1)} ${(minY - pad).toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" aria-label="쌓기나무">${cubes.join('')}</svg>`;
    },

    /** 달력 표 (2-2 4단원 7차시) */
    calendarGrid(month, startDow, daysInMonth, opts = {}) {
      const blanks = new Set(opts.blanks || []);
      const hi = new Set(opts.highlightDays || []);
      const showAns = !!opts.showAns;
      const days = ['일', '월', '화', '수', '목', '금', '토'];
      const head = days.map((d, i) => `<th class="${i === 0 ? 'cal-sun' : i === 6 ? 'cal-sat' : ''}">${d}</th>`).join('');
      const cells = [];
      for (let i = 0; i < startDow; i++) cells.push('<td class="cal-empty"></td>');
      for (let d = 1; d <= daysInMonth; d++) {
        const dow = (startDow + d - 1) % 7;
        const dowCls = dow === 0 ? 'cal-sun' : dow === 6 ? 'cal-sat' : '';
        if (blanks.has(d)) {
          cells.push(`<td class="cal-blank-td"><span class="cal-blank ${showAns ? 'is-ans' : ''}">${showAns ? d : ''}</span></td>`);
        } else {
          cells.push(`<td class="${dowCls} ${hi.has(d) ? 'is-hi' : ''}">${d}</td>`);
        }
      }
      while (cells.length % 7 !== 0) cells.push('<td class="cal-empty"></td>');
      const rows = [];
      for (let i = 0; i < cells.length; i += 7) {
        rows.push(`<tr>${cells.slice(i, i + 7).join('')}</tr>`);
      }
      return `
        <div class="tt-cal-wrap ${opts.compact ? 'is-compact' : ''}">
          <div class="tt-cal-title">${month}월</div>
          <table class="tt-cal"><thead><tr>${head}</tr></thead><tbody>${rows.join('')}</tbody></table>
        </div>`;
    },

    /** ○ 점 그래프 표 (2-2 5단원) */
    dotGraph(title, labels, counts, opts = {}) {
      const maxVal = opts.maxVal || Math.max(5, ...counts);
      const blankCols = new Set(opts.blankCols || []);
      const showAns = !!opts.showAns;
      const rows = [];
      for (let v = maxVal; v >= 1; v--) {
        const tds = labels.map((_, cIdx) => {
          const isBlank = blankCols.has(cIdx);
          const hasDot = counts[cIdx] >= v;
          if (isBlank) {
            return `<td class="dg-blank-col">${showAns && hasDot ? '<span class="dg-dot is-ans">○</span>' : ''}</td>`;
          }
          return `<td>${hasDot ? '<span class="dg-dot">○</span>' : ''}</td>`;
        }).join('');
        rows.push(`<tr><th class="dg-y">${v}</th>${tds}</tr>`);
      }
      const xHead = labels.map((l) => `<th class="dg-x">${l}</th>`).join('');
      return `
        <div class="tt-dgraph-wrap ${opts.compact ? 'is-compact' : ''}">
          ${title ? `<div class="tt-dg-title">${title}</div>` : ''}
          <table class="tt-dgraph">
            <tbody>${rows.join('')}</tbody>
            <tfoot><tr><th class="dg-corner">수</th>${xHead}</tr></tfoot>
          </table>
        </div>`;
    },

    /** 무늬 규칙 띠 (2-2 6단원 1·2차시) */
    patternStrip(tokens, blankIdx, showAns, opts = {}) {
      const cells = tokens.map((tok, i) => {
        if (i === blankIdx) {
          const content = showAns
            ? `<span class="ps-tok is-ans" style="color:${tok.color || '#2563eb'}">${tok.sym}</span>`
            : `<span class="ps-q"></span>`;
          return `<span class="ps-cell is-blank ${showAns ? 'is-ans' : ''}">${content}</span>`;
        }
        return `<span class="ps-cell"><span class="ps-tok" style="color:${tok.color || '#0f172a'}">${tok.sym}</span></span>`;
      }).join('');
      return `<div class="tt-pstrip ${opts.compact ? 'is-compact' : ''}">${cells}</div>`;
    },

    /** 미니 덧셈표 (2-2 6단원 4차시) */
    miniAddTable(rowNums, colNums, blankCells, showAns) {
      const blankMap = new Set(blankCells.map((c) => `${c[0]},${c[1]}`));
      const head = `<tr><th class="at-op">+</th>${colNums.map((c) => `<th>${c}</th>`).join('')}</tr>`;
      const body = rowNums.map((r) => {
        const cells = colNums.map((c) => {
          const isBlank = blankMap.has(`${r},${c}`);
          const sum = r + c;
          if (!isBlank) return `<td>${sum}</td>`;
          return `<td class="mt-blank-cell ${showAns ? 'is-ans' : ''}">${showAns ? sum : ''}</td>`;
        }).join('');
        return `<tr><th>${r}</th>${cells}</tr>`;
      }).join('');
      return `<table class="tt-mtable tt-atable"><thead>${head}</thead><tbody>${body}</tbody></table>`;
    }
  });
})();
