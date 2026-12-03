'use strict';
// ===== UI 共通部品 =====
const UI = {
  W: 960, H: 600,
  init() {
    const app = $('#app');
    UI.stage = h('div', { id: 'stage' });
    UI.screen = h('div', { id: 'screen' });
    UI.overlay = h('div', { id: 'overlay' });
    UI.toastBox = h('div', { id: 'toast' });
    UI.stage.append(UI.screen, UI.overlay, UI.toastBox);
    app.appendChild(UI.stage);
    // 縦長の画面（スマホ縦持ち）では 540×960 の縦レイアウトに切り替える
    UI.portrait = null;
    const typing = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA)$/.test(a.tagName); };
    const fit = () => {
      if (typing()) return; // 文字入力中はキーボードで画面の高さが一時的に縮むので、拡大率を変えない
      const vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
      if (!vw || !vh) return;
      const pt = vh > vw * 1.15;
      // スマホ横持ち（高さが低い横長画面）：横幅を端末の比率に合わせて広げ、左右の黒帯をなくす＋文字やボタンを大きめに
      const ml = !pt && vh < 600 && vw / vh > 1.65 && (matchMedia('(pointer: coarse)').matches || vh < 480);
      // 縦画面は端末の縦横比に合わせて高さを決める（上下の余白をなくす）
      const ph = pt ? Math.round(U.clamp(540 * vh / vw, 860, 1200)) : 600;
      const pw = pt ? 540 : ml ? Math.round(U.clamp(600 * vw / vh, 960, 1400)) : 960;
      const mode = pt ? 'pt' : ml ? 'ml' : 'pc';
      if (mode !== UI.mode || Math.abs(ph - UI.H) > 40 || Math.abs(pw - UI.W) > 40) {
        const first = UI.mode == null;
        const flip = mode !== UI.mode || Math.abs(pw - UI.W) > 40;
        UI.mode = mode; UI.portrait = pt; UI.W = pw; UI.H = ph;
        UI.stage.classList.toggle('pt', pt);
        UI.stage.classList.toggle('ml', ml);
        UI.stage.style.width = UI.W + 'px'; UI.stage.style.height = UI.H + 'px';
        document.documentElement.classList.toggle('touch', matchMedia('(pointer: coarse)').matches);
        if (!first && flip && UI.onLayoutChange) UI.onLayoutChange();
      }
      const s = Math.min(vw / UI.W, vh / UI.H);
      UI.stage.style.transform = `translate(-50%,-50%) scale(${s})`;
      UI.scale = s;
    };
    // スマホはアドレスバーの出し入れ・キーボード・回転で 寸法の報告が遅れることがあるので、少し後にも測り直す
    const refit = () => { fit(); setTimeout(fit, 120); setTimeout(fit, 450); setTimeout(fit, 1000); };
    window.addEventListener('resize', refit);
    window.addEventListener('orientationchange', refit);
    window.addEventListener('pageshow', refit);
    window.addEventListener('focus', refit);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refit(); });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', refit);
    document.addEventListener('focusout', e => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) setTimeout(refit, 50); });
    UI.refit = refit;
    fit();
    // 音の開始：ブラウザは「ユーザー操作の中」でしか音を出せないので、いろいろな操作で起動・再開する
    ['pointerdown', 'touchstart', 'touchend', 'click'].forEach(ev => document.addEventListener(ev, () => Sound.init(), { capture: true }));
    document.addEventListener('keydown', () => Sound.init(), { capture: true });
    document.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b && !b.disabled && !b.dataset.nosnd) Sound.se(b.classList.contains('cancel') ? 'cancel' : 'select');
    }, true);
    // 長押しメニュー・ドラッグ・ダブルタップ選択の抑止
    document.addEventListener('contextmenu', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
    document.addEventListener('selectstart', e => { if (!e.target.closest || !e.target.closest('input,textarea')) e.preventDefault(); });
    document.addEventListener('dragstart', e => e.preventDefault());
    document.addEventListener('dblclick', e => { if (window.getSelection) window.getSelection().removeAllRanges(); });
    // キーボード: スペース/Enter でバトルのメインボタン
    document.addEventListener('keydown', e => {
      if (![' ', 'Enter'].includes(e.key) || $('.dlayer') || $('.mlayer')) return;
      const b = $('.bcmd .btn.primary');
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    });
    UI.applyFx();
  },
  applyFx() { document.body.classList.toggle('crt', !!Settings.v.crt); },
  setScreen(el, cls = '', trans) {
    const swap = () => {
      UI.screen.innerHTML = ''; UI.screen.className = cls;
      UI.screen.appendChild(el);
      UI.screen.scrollTop = 0;
      el.classList.add('scr-in');
    };
    if (!trans) { swap(); return; }
    // 画面切り替え演出（覆う → 中身を差し替え → 開く）
    const cover = h('div', { class: 'trans t-' + trans });
    if (trans === 'battle') for (let i = 0; i < 8; i++) cover.appendChild(h('i', { style: { animationDelay: (i * 35) + 'ms', top: (i * 12.5) + '%' } }));
    UI.stage.appendChild(cover);
    if (trans === 'battle') Sound.se('whoosh');
    setTimeout(swap, trans === 'battle' ? 520 : 260);
    setTimeout(() => cover.remove(), trans === 'battle' ? 1150 : 620);
  },
  sleep(ms) { return new Promise(r => setTimeout(r, ms)); },
  bsleep(ms) { return new Promise(r => setTimeout(r, ms / (Settings.v.battleSpeed || 1))); },
  typeBadge(t, small) {
    const ty = DB.type(t);
    return h('span', { class: 'tbadge' + (small ? ' sm' : ''), style: { background: ty.color } }, ty.name);
  },
  statusBadge(s) { return s ? h('span', { class: 'sbadge', style: { background: Eng.STATUS_COL[s] } }, Eng.STATUS_JP[s]) : null; },
  // spId には種族ID または 個体（{sp, shiny}）を渡せる。o.back で背面（味方側）
  monImg(spId, size = 96, cls = '', flip, o = {}) {
    const ind = spId && typeof spId === 'object' ? spId : null;
    const sp = DB.mon(ind ? ind.sp : spId);
    const shiny = !!(o.shiny ?? (ind && ind.shiny));
    const real = !!(sp && sp.sprite && sp.sprite.image);
    const back = !!(o.back && real && sp.sprite.back);
    const src = Sprites.monURL(sp, back ? false : flip, { shiny, back });
    const el = h('img', { class: 'mimg ' + cls + (real ? ' hd' : '') + (shiny ? ' shiny' : '') + (shiny && !real ? ' shue' : ''), src, width: size, height: size, draggable: 'false', alt: sp ? sp.name : '' });
    // 読みこみに 失敗したら 2回まで 取りなおし、それでも だめなら 自動生成の 絵に きりかえる（名前の 文字だけに ならないように）
    if (real) {
      let tries = 0;
      el.onerror = () => {
        tries++;
        if (tries <= 2) { setTimeout(() => { el.src = src + (src.includes('?') ? '&' : '?') + 'retry=' + tries + '_' + Date.now(); }, 400 * tries); return; }
        el.onerror = null;
        el.classList.remove('hd');
        el.src = Sprites.monURL(Object.assign({}, sp, { sprite: Object.assign({}, sp.sprite, { image: null }) }), flip);
      };
    }
    return el;
  },
  hpBar(cur, max, wide) {
    const p = max > 0 ? U.clamp(cur / max, 0, 1) : 0;
    const col = p > .5 ? 'g' : p > .2 ? 'y' : 'r';
    return h('div', { class: 'hpbar' + (wide ? ' wide' : '') }, h('span', { class: 'lbl' }, 'HP'), h('div', { class: 'track' }, h('div', { class: 'lag', style: { width: (p * 100) + '%' } }), h('div', { class: 'fill ' + col, style: { width: (p * 100) + '%' } })));
  },
  setHp(bar, cur, max) {
    const p = max > 0 ? U.clamp(cur / max, 0, 1) : 0;
    const f = bar.querySelector('.fill');
    const lag = bar.querySelector('.lag');
    if (lag) { const prev = parseFloat(lag.style.width) || 0; lag.classList.toggle('heal', p * 100 > prev); lag.style.width = (p * 100) + '%'; }
    f.style.width = (p * 100) + '%';
    f.className = 'fill ' + (p > .5 ? 'g' : p > .2 ? 'y' : 'r');
  },
  countTo(el, from, to, ms = 500, fmt = v => v) {
    const t0 = performance.now();
    const step = t => { const f = Math.min(1, (t - t0) / ms); el.textContent = fmt(Math.round(from + (to - from) * (1 - Math.pow(1 - f, 3)))); if (f < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  },
  banner(text, cls = '') {
    const b = h('div', { class: 'banner ' + cls }, h('span', null, text));
    (UI.screen.querySelector('.bfield') || UI.stage).appendChild(b);
    setTimeout(() => b.remove(), 1300 / (Settings.v.battleSpeed || 1));
  },
  stars(n) { return '★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n)); },

  // ---------- 会話ウィンドウ ----------
  dialog(lines, opt = {}) {
    if (!Array.isArray(lines)) lines = [lines];
    return new Promise(resolve => {
      const box = h('div', { class: 'dialog' + (opt.top ? ' top' : '') });
      const por = opt.portrait ? h('img', { class: 'dportrait', src: opt.portrait }) : null;
      const name = opt.name ? h('div', { class: 'dname' }, opt.name) : null;
      const text = h('div', { class: 'dtext' });
      const arrow = h('div', { class: 'darrow' }, '▼');
      box.append(...[por, h('div', { class: 'dbody' }, name, text, arrow)].filter(Boolean));
      const layer = h('div', { class: 'dlayer' }, box);
      UI.overlay.appendChild(layer);
      let i = 0, typing = false, timer = null, full = '', autoT = null;
      const speed = [40, 22, 10, 0][Settings.v.textSpeed ?? 2];
      const show = () => {
        full = U.fmt(lines[i], opt.vars || {});
        text.textContent = ''; arrow.style.visibility = 'hidden';
        if (!speed) { text.textContent = full; done(); return; }
        typing = true; let k = 0;
        timer = setInterval(() => {
          k++; text.textContent = full.slice(0, k);
          if (k % 2 === 0) Sound.se('cursor');
          if (k >= full.length) { clearInterval(timer); done(); }
        }, speed);
      };
      const done = () => {
        typing = false; arrow.style.visibility = 'visible';
        if (Settings.v.autoText) autoT = setTimeout(next, 1400);
      };
      const next = () => {
        clearTimeout(autoT);
        if (typing) { clearInterval(timer); text.textContent = full; done(); return; }
        i++;
        if (i >= lines.length) { cleanup(); resolve(); } else show();
      };
      const key = e => { if (['Enter', ' ', 'z', 'Z'].includes(e.key)) { e.preventDefault(); next(); } };
      const cleanup = () => { document.removeEventListener('keydown', key); layer.remove(); };
      layer.addEventListener('click', next);
      document.addEventListener('keydown', key);
      show();
    });
  },

  // ---------- モーダル ----------
  modal(content, opt = {}) {
    const box = h('div', { class: 'modal ' + (opt.cls || '') });
    if (opt.title) box.appendChild(h('div', { class: 'mtitle' }, opt.title));
    const body = h('div', { class: 'mbody' }); box.appendChild(body);
    if (content) body.appendChild(content);
    const layer = h('div', { class: 'mlayer' }, box);
    UI.overlay.appendChild(layer);
    const api = {
      el: box, body, layer,
      close() { layer.remove(); if (api.onclose) api.onclose(); },
    };
    if (opt.closable) {
      const x = h('button', { class: 'mclose cancel', onclick: () => api.close() }, '×');
      box.appendChild(x);
      layer.addEventListener('click', e => { if (e.target === layer) api.close(); });
    }
    return api;
  },
  choose(title, options, opt = {}) {
    return new Promise(resolve => {
      const list = h('div', { class: 'choices' + (opt.grid ? ' grid' : '') });
      const m = UI.modal(list, { title, cls: opt.cls || 'small' });
      options.forEach(o => {
        list.appendChild(h('button', {
          class: 'btn' + (o.cls ? ' ' + o.cls : ''), disabled: o.disabled,
          onclick: () => { m.close(); resolve(o.value); },
        }, o.label, o.desc ? h('small', null, o.desc) : null));
      });
      if (opt.cancel) list.appendChild(h('button', { class: 'btn cancel', onclick: () => { m.close(); resolve(null); } }, opt.cancel));
    });
  },
  confirm(msg, yes = 'はい', no = 'いいえ') {
    return UI.choose(msg, [{ label: yes, value: true }, { label: no, value: false, cls: 'cancel' }]).then(v => !!v);
  },
  toast(msg, ms = 1800) {
    const t = h('div', { class: 'toastmsg' }, msg);
    UI.toastBox.appendChild(t);
    setTimeout(() => t.classList.add('out'), ms);
    setTimeout(() => t.remove(), ms + 400);
  },
  flash(color = '#fff') {
    if (!Settings.v.flash) return;
    const f = h('div', { class: 'flash', style: { background: color } });
    UI.overlay.appendChild(f); setTimeout(() => f.remove(), 400);
  },
  shake(el) {
    if (!Settings.v.shake || !el) return;
    el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
  },

  // ---------- 6面ダイス ----------
  dieFace(n, cls = '') {
    const pips = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] }[n] || [];
    const d = h('div', { class: 'die ' + cls + (n === 1 ? ' one' : '') });
    for (let i = 1; i <= 9; i++) d.appendChild(h('span', { class: pips.includes(i) ? 'pip' : '' }));
    return d;
  },
  // アーツスロット（1〜6）表示
  moveStrip(mon, hl) {
    const row = h('div', { class: 'mstrip' });
    mon.moves.forEach((id, i) => {
      const mv = DB.move(id);
      const col = mv.kind === 'miss' ? '#bbb' : DB.type(mv.type).color;
      row.appendChild(h('span', { class: 'mslot' + (hl === i + 1 ? ' hl' : '') + (mv.kind === 'miss' ? ' miss' : ''), style: { background: col }, title: `${i + 1}: ${mv.name}` }, String(i + 1)));
    });
    return row;
  },
  moveCard(id, idx, opt = {}) {
    const mv = DB.move(id);
    const isMiss = mv.kind === 'miss';
    const ty = DB.type(mv.type);
    const kindJ = { attack: 'こうげき', buff: 'のうりょく', debuff: 'のうりょく', heal: 'かいふく', inflict: 'じょうたい', cleanse: 'かいふく', revive: 'ふっかつ', miss: '—' }[mv.kind] || '';
    return h('div', { class: 'mcard' + (isMiss ? ' miss' : '') + (opt.cls ? ' ' + opt.cls : ''), style: { borderColor: isMiss ? '#aaa' : ty.color }, onclick: opt.onclick },
      idx != null ? h('div', { class: 'mnum' }, h('span', null, idx)) : null,
      h('div', { class: 'minfo' },
        h('div', { class: 'mname' }, mv.name, isMiss ? null : UI.typeBadge(mv.type, true)),
        isMiss ? h('div', { class: 'mdesc' }, 'この目が出ると なにもしない') :
          h('div', { class: 'mdesc' }, h('b', null, `${kindJ}${mv.power ? ' 威力' + mv.power : ''}`), ' ', '★'.repeat(mv.tier), ' ', mv.desc)));
  },
};
