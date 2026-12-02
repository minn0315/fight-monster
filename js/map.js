'use strict';
// ===== ロードマップ（あみだくじ型） =====
const MapGen = {
  LANES: 5,
  NODE_JP: { wild: 'やせいの ファイモン', trainer: 'トレーナー', shop: 'アイテムショップ', center: 'ファイモンセンター', event: 'ふしぎな できごと', treasure: 'たからばこ', boss: 'ボス' },
  gen(stageNo, seed) {
    const r = U.rng(seed);
    const st = DB.data.stages[stageNo - 1];
    const R = st.rows, LN = MapGen.LANES;
    const nodes = {}; const rows = [];
    for (let i = 0; i < R; i++) rows.push({});
    const edges = []; // [row, a, b]
    const node = (row, lane) => {
      const id = row + '_' + lane;
      if (!nodes[id]) { nodes[id] = { id, row, lane, type: null, next: [], done: false }; rows[row][lane] = nodes[id]; }
      return nodes[id];
    };
    const starts = U.shuffle([0, 1, 2, 3, 4], r).slice(0, 3);
    starts.push(U.ri(0, LN - 1, r));
    for (const s of starts) {
      let lane = s; node(0, lane);
      for (let row = 0; row < R - 1; row++) {
        const opts = U.shuffle([lane - 1, lane, lane + 1].filter(x => x >= 0 && x < LN), r);
        let nxt = lane;
        for (const c of opts) {
          const cross = edges.some(([er, a, b]) => er === row && ((a < lane && b > c) || (a > lane && b < c)));
          if (!cross) { nxt = c; break; }
        }
        if (!edges.some(([er, a, b]) => er === row && a === lane && b === nxt)) edges.push([row, lane, nxt]);
        const from = node(row, lane), to = node(row + 1, nxt);
        if (!from.next.includes(to.id)) from.next.push(to.id);
        lane = nxt;
      }
    }
    // 種類の割り当て
    const W = DB.bal.nodeWeights || { wild: 36, trainer: 26, shop: 11, center: 10, event: 12, treasure: 5 };
    const parents = {};
    Object.values(nodes).forEach(n => n.next.forEach(id => (parents[id] = parents[id] || []).push(n)));
    const mid = Math.floor(R / 2);
    for (let row = 0; row < R; row++) {
      Object.values(rows[row]).forEach(n => {
        if (row === 0) { n.type = 'wild'; return; }
        if (row === R - 1) { n.type = 'center'; return; }
        if (row === mid) { n.type = r() < .6 ? 'treasure' : 'shop'; return; }
        const ps = parents[n.id] || [];
        let t, guard = 0;
        do {
          t = U.weighted(Object.keys(W), k => W[k], r);
          guard++;
        } while (guard < 20 && (
          (row < 3 && (t === 'shop' || t === 'center')) ||
          (row === R - 2 && t === 'center') ||
          ((t === 'shop' || t === 'center' || t === 'treasure') && ps.some(p => p.type === t))));
        n.type = t;
        if (t === 'trainer' && row > R * .55) n.strong = true;
      });
    }
    // ボス連鎖
    const bossIds = [];
    st.bosses.forEach((b, i) => {
      const id = 'b' + i;
      nodes[id] = { id, row: R + i, lane: 2, type: 'boss', bossIdx: i, next: [], done: false };
      bossIds.push(id);
      if (i === 0) Object.values(rows[R - 1]).forEach(n => n.next.push(id));
      else nodes['b' + (i - 1)].next.push(id);
    });
    return { stage: stageNo, nodes, rows: R, bossIds };
  },
  available(run) {
    const m = run.map;
    if (!run.pos) return Object.values(m.nodes).filter(n => n.row === 0).map(n => n.id);
    return m.nodes[run.pos].next.slice();
  },
  progress(run, node) {
    const R = run.map.rows;
    return U.clamp(node.row / Math.max(1, R - 1), 0, 1);
  },

  render(run, onSelect) {
    const m = run.map;
    const st = DB.data.stages[run.stage - 1];
    const total = m.rows + m.bossIds.length;
    const pt = UI.portrait;
    const GAP = pt ? 86 : 78, W = UI.W, H = total * GAP + 140;
    const pos = n => n.type === 'boss' ? [W / 2, H - 70 - n.row * GAP] : (pt ? [62 + n.lane * 104, H - 70 - n.row * GAP] : [(W - 960) / 2 + 180 + n.lane * 150, H - 70 - n.row * GAP]);
    const wrap = h('div', { class: 'mapscroll th-' + st.theme });
    const inner = h('div', { class: 'mapinner', style: { height: H + 'px', width: W + 'px' } });
    // 背景
    const bg = h('canvas', { class: 'mapbg', width: W / 4, height: Math.ceil(H / 4) });
    MapGen.drawBg(bg, st.theme, m.stage * 99 + 7);
    inner.appendChild(bg);
    // ライン
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('class', 'maplines');
    const path = run.path || [];
    Object.values(m.nodes).forEach(n => n.next.forEach(id => {
      const t = m.nodes[id]; const [x1, y1] = pos(n), [x2, y2] = pos(t);
      const ln = document.createElementNS(svgNS, 'line');
      ln.setAttribute('x1', x1); ln.setAttribute('y1', y1); ln.setAttribute('x2', x2); ln.setAttribute('y2', y2);
      const walked = path.includes(n.id) && path.includes(id) && path.indexOf(id) === path.indexOf(n.id) + 1;
      ln.setAttribute('class', walked ? 'walked' : (run.pos === n.id ? 'next' : ''));
      svg.appendChild(ln);
    }));
    inner.appendChild(svg);
    const avail = MapGen.available(run);
    let focusY = H - 100;
    Object.values(m.nodes).forEach(n => {
      const [x, y] = pos(n);
      let icon = n.type;
      let label = MapGen.NODE_JP[n.type];
      if (n.type === 'boss') {
        const bk = st.bosses[n.bossIdx].kind;
        icon = bk === 'legend' ? 'legend' : 'boss';
        label = Game.bossLabel(bk, n.bossIdx);
      }
      const can = avail.includes(n.id);
      const cls = ['mnode', 't-' + n.type, can ? 'avail' : '', n.done ? 'done' : '', run.pos === n.id ? 'here' : '', n.strong ? 'strong' : ''].join(' ');
      const b = h('button', {
        class: cls, style: { left: x + 'px', top: y + 'px', animationDelay: (Math.random() * -1.2) + 's' }, title: label, disabled: !can,
        onclick: () => {
          if (!can || moving) return; moving = true;
          const wk = token.firstChild;
          const dx = x - parseFloat(token.style.left), dy = y - 34 - parseFloat(token.style.top);
          wk.setDir(Math.abs(dx) > Math.abs(dy) * 1.2 ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down')); wk.setWalk(true);
          token.style.left = x + 'px'; token.style.top = (y - 34) + 'px';
          setTimeout(() => { wk.setWalk(false); wk.setDir('down'); }, 600);
          b.classList.add('chosen');
          [0, 170, 340].forEach(d => setTimeout(() => Sound.se('step'), d));
          setTimeout(() => onSelect(n), 620);
        },
      }, h('img', { src: Sprites.icon(icon) }), n.type === 'boss' ? h('span', { class: 'blabel' }, label) : null);
      inner.appendChild(b);
      if (can) focusY = Math.min(focusY, y);
    });
    // 主人公コマ
    let moving = false;
    const hero = DB.heroMap[run.hero];
    const cur = run.pos ? m.nodes[run.pos] : null;
    const [tx0, ty0] = cur ? pos(cur) : [70, H - 40];
    const token = h('div', { class: 'mtoken', style: { left: tx0 + 'px', top: (ty0 - 34) + 'px' } }, Sprites.walker(hero));
    inner.appendChild(token);
    wrap.appendChild(inner);
    // 画面に表示されてから現在地（なければ次に選べるマス）へスクロール
    const focusOn = cur ? Math.min(ty0, focusY + 90) : focusY;
    const doScroll = (tries = 0) => {
      if (!wrap.isConnected || !wrap.clientHeight) { if (tries < 120) requestAnimationFrame(() => doScroll(tries + 1)); return; }
      wrap.scrollTop = Math.max(0, focusOn - wrap.clientHeight * .55);
    };
    requestAnimationFrame(() => doScroll());
    return wrap;
  },

  ambient(theme) {
    const box = h('div', { class: 'ambient am-' + theme });
    for (let i = 0; i < 22; i++) box.appendChild(h('i', { style: { left: (Math.random() * 100) + '%', top: (Math.random() * 100) + '%', animationDelay: (-Math.random() * 12) + 's', animationDuration: (8 + Math.random() * 8) + 's' } }));
    return box;
  },
  drawBg(cvs, theme, seed) {
    const r = U.rng(seed);
    const c = cvs.getContext('2d'); const W = cvs.width, H = cvs.height;
    const pal = {
      nature: ['#BDE8A0', '#9FD67F', '#5DAA4B', '#3E7F3A', '#F7F1C8'],
      city: ['#C9D3E6', '#AEB9D3', '#6B7AA6', '#3F4A73', '#FFE56B'],
      ruins: ['#E9D9B0', '#D8C392', '#A98D5B', '#6D5A3A', '#9FD3C7'],
      cave: ['#CFC6E8', '#A99CD6', '#6E5FAE', '#3E3470', '#FFF2A8'],
    }[theme] || ['#ccc', '#bbb', '#999', '#666', '#fff'];
    c.fillStyle = pal[0]; c.fillRect(0, 0, W, H);
    // 斑点
    for (let i = 0; i < W * H / 40; i++) { c.fillStyle = pal[1]; c.fillRect(Math.floor(r() * W), Math.floor(r() * H), 1 + Math.floor(r() * 2), 1); }
    // 小道
    c.fillStyle = pal[4]; c.globalAlpha = .35;
    for (let y = 0; y < H; y += 2) { const x = W / 2 + Math.sin(y / 23) * 30; c.fillRect(x - 10, y, 20, 2); }
    c.globalAlpha = 1;
    const deco = (x, y) => {
      if (theme === 'nature') { c.fillStyle = pal[3]; c.fillRect(x + 2, y + 6, 2, 3); c.fillStyle = pal[2]; c.beginPath(); c.arc(x + 3, y + 4, 4, 0, 7); c.fill(); c.fillStyle = pal[1]; c.fillRect(x + 1, y + 2, 2, 1); }
      else if (theme === 'city') { const hh = 6 + Math.floor(r() * 10); c.fillStyle = pal[3]; c.fillRect(x, y + 12 - hh, 6, hh); c.fillStyle = pal[4]; for (let k = 0; k < hh - 2; k += 3) { if (r() < .6) c.fillRect(x + 1, y + 13 - hh + k, 1, 1); if (r() < .6) c.fillRect(x + 4, y + 13 - hh + k, 1, 1); } }
      else if (theme === 'ruins') { c.fillStyle = pal[3]; c.fillRect(x + 1, y, 4, 10); c.fillStyle = pal[2]; c.fillRect(x, y, 6, 2); c.fillRect(x, y + 9, 6, 2); if (r() < .4) { c.fillStyle = pal[4]; c.fillRect(x + 2, y + 4, 2, 2); } }
      else { c.fillStyle = pal[3]; c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x + 3, y); c.lineTo(x + 6, y + 10); c.fill(); c.fillStyle = pal[4]; c.fillRect(x + 3, y + 3, 1, 3); }
    };
    for (let i = 0; i < W * H / 260; i++) {
      const x = Math.floor(r() * W), y = Math.floor(r() * H);
      if (Math.abs(x - W / 2) < 30) continue;
      deco(x, y);
    }
  },
};
