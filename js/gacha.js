'use strict';
// ===== コイン と ガチャ（スロット風の演出） =====
// ・ゲーム終了時（全滅・英雄認定・無限の塔の終了）に 所持金の1%（切り捨て）がコインになる
// ・ガチャ：1回 1000コイン / 10連 9500コイン。ガチャチケット1枚で1回（10枚で10連）、10連チケット1枚で10連
const Coins = {
  get() { return Math.max(0, parseInt(localStorage.getItem('fm_coins') || '0', 10) || 0); },
  set(v) { localStorage.setItem('fm_coins', String(Math.max(0, Math.floor(v)))); },
  add(v) { v = Math.floor(v); if (v > 0) Coins.set(Coins.get() + v); return v; },
  // ゲーム終了時に呼ぶ。もらったコイン数を返す（同じ冒険で2回もらわないように印をつける）
  award(run) {
    if (!run || run.coinsAwarded) return 0;
    run.coinsAwarded = true;
    return Coins.add(Math.floor((run.money || 0) * 0.01));
  },
};

// ===== ガチャチケット（宝箱・テイマー戦で ごくまれに手に入る。冒険が おわっても なくならない） =====
// t1：ガチャ1回ぶん（10枚で10連も OK）／ t10：10連チケット
const Tickets = {
  get() { try { const v = JSON.parse(localStorage.getItem('fm_tickets')) || {}; return { t1: Math.max(0, v.t1 | 0), t10: Math.max(0, v.t10 | 0), frag: Math.max(0, v.frag | 0) }; } catch (e) { return { t1: 0, t10: 0, frag: 0 }; } },
  set(v) { localStorage.setItem('fm_tickets', JSON.stringify({ t1: Math.max(0, v.t1 | 0), t10: Math.max(0, v.t10 | 0), frag: Math.max(0, v.frag | 0) })); },
  // チケットのかけら（ガチャの かぶりで もらえる）。10こ たまると ガチャチケット1まいに かわる。返り値: かわった まいすう
  addFrag(n) { const v = Tickets.get(); v.frag += n; const conv = Math.floor(v.frag / 10); v.t1 += conv; v.frag %= 10; Tickets.set(v); return conv; },
  add(k, n = 1) { const v = Tickets.get(); v[k] += n; Tickets.set(v); },
  use(k, n = 1) { const v = Tickets.get(); if (v[k] < n) return false; v[k] -= n; Tickets.set(v); return true; },
  // ドロップ判定（src: 'treasure' | 'trainer' | 'boss'）。手に入ったら 'gacha_t1' / 'gacha_t10' を返す
  roll(src) {
    const p = { treasure: [.04, .006], trainer: [.02, .003], boss: [.08, .015] }[src] || [0, 0];
    if (Math.random() < p[1]) { Tickets.add('t10'); return 'gacha_t10'; }
    if (Math.random() < p[0]) { Tickets.add('t1'); return 'gacha_t1'; }
    return null;
  },
  NAME: { gacha_t1: 'ガチャチケット', gacha_t10: '10れんガチャチケット' },
};

// ===== ガチャファイモン：ガチャで でると、つぎの冒険から のらとして 出てくるようになる（冒険が おわっても なくならない） =====
const GMons = {
  owned() { try { return JSON.parse(localStorage.getItem('fm_gmons')) || {}; } catch (e) { return {}; } },
  has(id) { return !!GMons.owned()[id]; },
  all() { return (DB.data.monsters || []).filter(m => m.gacha); },
  // 手に入れた ガチャファイモン（のら・しんわの でばんに つかう）
  wildPool() { const o = GMons.owned(); return GMons.all().filter(m => o[m.id]); },
  // かぶりなら チケットのかけら1こ（返り値: 1=かぶり／0=NEW。かけらは よびだしがわで まとめて たす）
  give(id) {
    const o = GMons.owned();
    if (o[id]) { o[id]++; localStorage.setItem('fm_gmons', JSON.stringify(o)); return 1; }
    o[id] = 1; localStorage.setItem('fm_gmons', JSON.stringify(o)); return 0;
  },
};

// ===== ガチャキャラ（主人公の見た目）：所持・属性ごとの設定 =====
const Skins = {
  REFUND: { N: 50, R: 100, SR: 300, SSR: 1000, UR: 3000 },
  load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } },
  owned() { return Skins.load('fm_chars', {}); },
  equipped() { return Skins.load('fm_skins', {}); },
  char(id) { return (DB.data.gachaChars || []).find(c => c.id === id) || null; },
  // ガチャで手に入れる。かぶりなら チケットのかけら（返り値: 1=かぶり／0=NEW）
  give(id) {
    const o = Skins.owned();
    if (o[id]) { o[id]++; localStorage.setItem('fm_chars', JSON.stringify(o)); return 1; }
    o[id] = 1; localStorage.setItem('fm_chars', JSON.stringify(o)); return 0;
  },
  equip(type, id) { const e = Skins.equipped(); if (id) e[type] = id; else delete e[type]; localStorage.setItem('fm_skins', JSON.stringify(e)); Skins.apply(); },
  // 元の主人公データを覚えておき、設定された見た目（名前・性別・絵）を上書きする
  apply() {
    const d = DB.data; if (!d || !d.heroes) return;
    if (!DB.heroBase) { DB.heroBase = {}; d.heroes.forEach(h => DB.heroBase[h.id] = { name: h.name, gender: h.gender, portrait: h.portrait }); }
    const e = Skins.equipped(), o = Skins.owned();
    d.heroes.forEach(h => {
      const b = DB.heroBase[h.id], c = e[h.type] && o[e[h.type]] ? Skins.char(e[h.type]) : null;
      if (c && c.type === h.type) { h.name = c.name; h.gender = c.gender; h.portrait = c.portrait; h.skin = c.id; }
      else { h.name = b.name; h.gender = b.gender; h.portrait = b.portrait; delete h.skin; }
    });
    if (typeof Sprites !== 'undefined' && Sprites.clear) Sprites.clear();
  },
  // ほかのプレイヤーの主人公（"hero_fire|gc_fire_03" の形で見た目も記録される）
  heroFor(heroField) {
    const [hid, sid] = String(heroField || '').split('|');
    const base = DB.heroMap[hid] || DB.data.heroes[0];
    const b = (DB.heroBase || {})[base.id] || base;
    const c = sid ? Skins.char(sid) : null;
    return Object.assign({}, base, { name: b.name, gender: b.gender, portrait: b.portrait }, c ? { name: c.name, gender: c.gender, portrait: c.portrait } : {});
  },
  heroField(run) { const hh = DB.heroMap[run.hero] || {}; return run.hero + (hh.skin ? '|' + hh.skin : ''); },
};

const Gacha = (() => {
  const RATES = [['UR', 1], ['SSR', 4], ['SR', 12], ['R', 28], ['N', 55]];
  const RANK = { N: 0, R: 1, SR: 2, SSR: 3, UR: 4 };
  const COL = { N: '#b8b8c8', R: '#6fb1ff', SR: '#c77dff', SSR: '#ffd23f', UR: 'rainbow' };
  const SYMS = ['7', 'BAR', '★', '🎲', '🍒', '◆'];
  // レア度から そのレア度の キャラを1人えらぶ
  const pickChar = r => { const pool = (DB.data.gachaChars || []).filter(c => c.rarity === r); return pool.length ? U.pick(pool) : null; };
  // 景品：そのレア度の キャラ と ガチャファイモン から 1つ
  const pickPrize = r => {
    const cs = (DB.data.gachaChars || []).filter(c => c.rarity === r), ms = GMons.all().filter(m => m.gacha === r);
    const k = U.ri(0, cs.length + ms.length - 1);
    return k < cs.length ? { c: cs[k] } : { m: ms[k - cs.length] };
  };
  // 以前（景品が未実装だったころ）に引いた分を キャラに 交換する
  function migrate() {
    const l = log(); let n = 0;
    let fr = 0; l.forEach(x => { if (!x.c && !x.m) { const c = pickChar(x.r); if (c) { x.c = c.id; fr += Skins.give(c.id); n++; } } }); if (fr) Tickets.addFrag(fr);
    if (n) { saveLog(l); UI.toast(`いままでの ガチャ ${n}かいぶんの キャラを うけとった！`, 3000); }
  }
  const roll = () => { if (window.DBG && window.DBG.gachaRar) return window.DBG.gachaRar; let r = Math.random() * 100; for (const [k, w] of RATES) { if (r < w) return k; r -= w; } return 'N'; };
  const log = () => { try { return JSON.parse(localStorage.getItem('fm_gacha') || '[]'); } catch (e) { return []; } };
  const saveLog = l => localStorage.setItem('fm_gacha', JSON.stringify(l.slice(-500)));
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // 出目（最高レア度で決まる）：N=ばらばら R=2つそろい SR=3つそろい(★) SSR=777 UR=虹の777
  function faces(best) {
    const p = () => U.pick(SYMS.filter(s => s !== '7'));
    if (best === 'UR' || best === 'SSR') return ['7', '7', '7'];
    if (best === 'SR') { const s = U.pick(['★', 'BAR', '◆']); return [s, s, s]; }
    if (best === 'R') { const s = p(); let t = p(); while (t === s) t = p(); return U.shuffle([s, s, t]).sort(() => 0); }
    let a = p(), b = p(), c = p(); while (b === a) b = p(); while (c === a || c === b) c = p(); return [a, b, c];
  }

  function screen() {
    migrate();
    Sound.playBgm('shop');
    const coinEl = h('b', { class: 'gc-coin' }, Coins.get());
    const hist = log();
    const counts = { N: 0, R: 0, SR: 0, SSR: 0, UR: 0 }; hist.forEach(x => counts[x.r] = (counts[x.r] || 0) + 1);
    const el = h('div', { class: 'gacha' },
      h('div', { class: 'gc-neon' }),
      h('div', { class: 'dextop' }, h('button', { class: 'btn sm cancel', onclick: () => Screens.title() }, '◀ もどる'), h('h2', null, 'ダイス ガチャ'), h('div', { class: 'gc-wallet' }, 'コイン ', coinEl, h('span', { class: 'gc-tk' }, `🎫${Tickets.get().t1}　🎟10れん${Tickets.get().t10}　🧩かけら${Tickets.get().frag}/10`))),
      h('div', { class: 'gc-machine' },
        h('div', { class: 'gc-top' }, h('span', null, 'FIGHT'), h('span', { class: 'gc-big' }, 'SLOT'), h('span', null, 'BONUS')),
        h('div', { class: 'gc-lamps' }, [...Array(14)].map((_, i) => h('i', { style: { animationDelay: (i * .08) + 's' } }))),
        h('div', { class: 'gc-reels' }, [0, 1, 2].map(i => h('div', { class: 'gc-reel' }, h('div', { class: 'gc-strip' }, [...Array(30)].map((_, k) => h('div', { class: 'gc-sym s' + (k % SYMS.length) }, SYMS[k % SYMS.length])))))),
        h('div', { class: 'gc-line' }),
        h('div', { class: 'gc-msg' }, 'レバーを ひいて ガチャを まわそう！')),
      (tk => h('div', { class: 'gc-btns' + (tk.t1 || tk.t10 ? ' withtk' : '') },
        h('button', { class: 'btn primary big gc-pull', disabled: Coins.get() < 1000, onclick: () => pull(1) }, '1かい', h('small', null, '1000コイン')),
        h('button', { class: 'btn primary big gc-pull gc-ten', disabled: Coins.get() < 9500, onclick: () => pull(10) }, '10れん', h('small', null, '9500コイン（おとく）')),
        tk.t1 || tk.t10 ? [
        h('button', { class: 'btn big gc-pull gc-tkt', disabled: tk.t1 < 1, onclick: () => pull(1, 't1') }, 'チケットで1かい', h('small', null, `チケット 1まい（のこり ${tk.t1}）`)),
        h('button', { class: 'btn big gc-pull gc-tkt', disabled: tk.t1 < 10, onclick: () => pull(10, 't1') }, 'チケットで10れん', h('small', null, 'チケット 10まい')),
        tk.t10 ? h('button', { class: 'btn big gc-pull gc-tkt gc-ten', onclick: () => pull(10, 't10') }, '10れんチケット', h('small', null, `10れんチケット 1まい（のこり ${tk.t10}）`)) : null] : null))(Tickets.get()),
      h('div', { class: 'gc-info' }, 'はいしゅつりつ UR 1% ・ SSR 4% ・ SR 12% ・ R 28% ・ N 55%　キャラ か ファイモンが でる（ファイモンは のらで あらわれるように なる）'),
      h('div', { class: 'gc-hist' }, `キャラ ${Object.keys(Skins.owned()).length} / ${(DB.data.gachaChars || []).length}　・　ファイモン ${GMons.wildPool().length} / ${GMons.all().length}　・　これまで ${hist.length}かい`, h('button', { class: 'btn sm', onclick: () => Screens.chars() }, 'キャラせってい')));
    UI.setScreen(el, 'scr-gacha', 'fade');
    let busy = false;

    async function pull(n, pay) {
      if (busy) return;
      if (pay === 't1' || pay === 't10') {
        if (!Tickets.use(pay, pay === 't10' ? 1 : n)) { UI.toast('チケットが たりない'); return; }
        busy = true;
      } else {
        const cost = n === 10 ? 9500 : 1000;
        if (Coins.get() < cost) { UI.toast('コインが たりない'); return; }
        busy = true;
        Coins.set(Coins.get() - cost); coinEl.textContent = Coins.get();
      }
      el.querySelectorAll('.gc-pull').forEach(b => b.disabled = true);
      const res = [...Array(n)].map(roll);
      if (n === 10 && !res.some(r => RANK[r] >= 2)) res[9] = 'SR'; // 10連は SR以上 1つ確定
      const best = res.reduce((a, b) => RANK[b] > RANK[a] ? b : a, 'N');
      const got = res.map(r => { const p = pickPrize(r); const dup = p.c ? Skins.give(p.c.id) : p.m ? GMons.give(p.m.id) : 0; return { r, c: p.c, m: p.m, dup }; });
      const frags = got.reduce((s, g) => s + g.dup, 0);
      const conv = frags ? Tickets.addFrag(frags) : 0;
      const l = log(); got.forEach(g => l.push(g.m ? { r: g.r, m: g.m.id, t: Date.now() } : { r: g.r, c: g.c && g.c.id, t: Date.now() })); saveLog(l);
      skip = false;
      const sk = h('button', { class: 'btn sm gc-skip', onclick: () => { skip = true; sk.remove(); } }, 'スキップ ▶▶');
      el.appendChild(sk);
      try { await spin(best); } finally { sk.remove(); clearFx(); }
      await showResult(got, best);
      if (frags) {
        Sound.se('frag');
        await UI.dialog([`かぶりが ${frags}こ あったので チケットのかけらが ${frags}こ ふえた！` + (conv ? ` かけらが 10こ たまって ガチャチケットが ${conv}まいに なった！` : `（いま ${Tickets.get().frag}/10）`)], { name: 'ガチャ' });
        if (conv) Sound.se('itemget');
      }
      busy = false;
      screen();
    }

    // ---------- パチスロ風の演出 ----------
    // 期待度: 予告の色 青 < 緑 < 赤 < 金（SR以上確定）< 虹（UR確定）／キュイン音＝SR以上確定／暗転→確変突入＝SSR以上／フリーズ＝UR確定
    let skip = false;
    const W = ms => new Promise(r => setTimeout(r, skip ? Math.min(ms, 40) : ms));
    let cur = 0, bgmChanged = false;
    const P = arr => Math.random() < arr[cur];
    function pickCut(rk) {
      const tbl = [[['blue', 18], ['green', 4]], [['blue', 25], ['green', 15], ['red', 4]], [['green', 25], ['red', 35], ['gold', 18]], [['red', 35], ['gold', 40], ['rainbow', 4]], [['red', 15], ['gold', 30], ['rainbow', 45]]][rk];
      let r = Math.random() * 100; for (const [c, w] of tbl) { if (r < w) return c; r -= w; } return null;
    }
    const CUT = { blue: ['チャンス？', 'cutin1'], green: ['チャンス！', 'cutin1'], red: ['げきアツ！！', 'cutin2'], gold: ['かくてい！！', 'cutin3'], rainbow: ['ちょう げきアツ', 'cutin3'] };
    function cutin(color) {
      const [txt, se] = CUT[color];
      const b = h('div', { class: 'gc-cutin c-' + color }, h('div', { class: 'gc-cutin-in' }, h('span', { class: 'gc-cutin-dice' }, '🎲'), txt));
      el.appendChild(b); Sound.se(se); setTimeout(() => b.remove(), skip ? 100 : 1400);
    }
    function swarm() {
      const box = h('div', { class: 'gc-swarm' });
      for (let i = 0; i < 26; i++) box.appendChild(h('i', { style: { top: (Math.random() * 90) + '%', animationDelay: (Math.random() * .6) + 's', fontSize: (24 + Math.random() * 30) + 'px' } }, U.pick(['🎲', '🎲', '⭐', '7'])));
      el.appendChild(box); Sound.se('swarm'); setTimeout(() => box.remove(), 1800);
    }
    function clearFx() {
      el.classList.remove('dark', 'kakuhen', 'freeze', 'go', 'urmode');
      const m = el.querySelector('.gc-machine'); if (m) m.classList.remove('spinning', 'reach', 'spreach', 'kakutei', 'win', 'r2', 'r3', 'r4');
      el.querySelectorAll('.gc-reel').forEach(r => r.classList.remove('lit', 'focus'));
      if (bgmChanged) { Sound.playBgm('shop'); bgmChanged = false; }
    }
    async function spin(best) {
      const m = el.querySelector('.gc-machine'), msg = el.querySelector('.gc-msg');
      const rk = RANK[best]; cur = rk;
      const f = faces(best);
      const strips = [...el.querySelectorAll('.gc-strip')], reels = [...el.querySelectorAll('.gc-reel')];
      const freeze = rk === 4 && Math.random() < .3;
      const kyuin = !freeze && P([0, 0, .12, .35, .55]);
      const blackout = !freeze && P([.02, .03, .1, .45, .6]);
      const doSwarm = P([.05, .12, .3, .5, .65]);
      const cut = pickCut(rk);
      const reach = f[0] === f[1];
      const sp = reach && (rk >= 3 ? true : rk === 2 ? Math.random() < .6 : Math.random() < .2);
      const startSpin = () => { strips.forEach(s => { s.style.transition = 'none'; s.style.transform = 'translateY(0)'; s.classList.add('spin'); }); };

      // ---- フリーズ（UR確定のプレミア演出）----
      if (freeze) {
        Sound.stopBgm(.05); bgmChanged = true;
        el.classList.add('freeze'); Sound.se('freeze'); msg.textContent = '';
        await W(1800);
        msg.textContent = '……'; await W(1200);
        Sound.se('freeze'); el.classList.add('shake'); await W(400); el.classList.remove('shake');
        el.classList.remove('freeze'); el.classList.add('urmode');
        flashScreen('rainbow'); banner('PREMIUM', 'ur'); Sound.se('kyuin'); await W(600); Sound.se('kakuhen');
        Sound.playBgm('kakuhen');
        await W(1600);
      }
      // ---- レバーON ----
      Sound.se('lever');
      m.classList.add('spinning'); el.classList.add('go');
      startSpin();
      msg.textContent = 'ぐるぐる…';
      if (kyuin) { await W(180); Sound.se('kyuin'); m.classList.add('kakutei'); msg.textContent = '！'; }
      await W(700);
      // ---- 予告 ----
      if (doSwarm) { swarm(); msg.textContent = 'ダイスが あつまってきた…！'; await W(1500); }
      if (cut) { cutin(cut); msg.textContent = CUT[cut][0]; await W(1500); }
      if (blackout) {
        el.classList.add('dark'); Sound.se('blackout'); msg.textContent = '！？';
        await W(1500);
        if (rk >= 3) {
          el.classList.remove('dark'); el.classList.add('kakuhen'); flashScreen(rk >= 4 ? 'rainbow' : '#ff3a3a');
          banner('かくへん とつにゅう！！', 'kh'); Sound.se('kakuhen'); el.classList.add('shake'); await W(400); el.classList.remove('shake');
          if (!bgmChanged) { Sound.playBgm('kakuhen'); bgmChanged = true; }
          await W(1500);
        } else { el.classList.remove('dark'); msg.textContent = '…ざんねん？'; await W(500); }
      }
      // ---- リールを とめる ----
      for (let i = 0; i < 3; i++) {
        if (i === 2 && reach) {
          m.classList.add('reach'); msg.textContent = 'リーチ！'; banner('リーチ！', rk >= 3 ? 'hot' : ''); Sound.se('tenpai');
          await W(900);
          if (sp) {
            // SPリーチ：3本目に ズーム、こどう音
            m.classList.add('spreach'); reels[2].classList.add('focus'); msg.textContent = rk >= 3 ? 'くる…！ くる…！！' : 'くるか…！？';
            Sound.se('reach');
            const beats = rk >= 3 ? 6 : 4;
            for (let k = 0; k < beats; k++) { Sound.se('heartbeat'); await W(Math.max(260, 620 - k * 70)); }
            if (rk >= 4 && !freeze) { msg.textContent = '！？'; flashScreen('rainbow'); el.classList.add('shake', 'urmode'); Sound.se('kyuin'); await W(900); el.classList.remove('shake'); }
            else if (rk >= 3) { Sound.se('roll'); await W(1300); }
          } else { Sound.se('reach'); await W(rk >= 2 ? 1300 : 900); }
        } else await W(450 + i * 120);
        stopReel(strips[i], f[i]); Sound.se('reelstop');
        if (rk >= 3 && i < 2) reels[i].classList.add('lit');
      }
      await W(450);
      m.classList.remove('spinning', 'reach', 'spreach'); el.classList.remove('go'); reels[2].classList.remove('focus');
      // ---- あたり ----
      if (rk >= 4) Sound.se('jackpot'); else if (rk >= 3) Sound.se('bigwin'); else if (rk >= 1) Sound.se('coin');
      if (rk >= 2) { m.classList.add('win', 'r' + rk); confetti(rk); }
      if (rk >= 3) {
        banner(rk >= 4 ? 'ULTRA BONUS!!' : 'BIG BONUS!!', rk >= 4 ? 'ur' : 'big'); flashScreen(rk >= 4 ? 'rainbow' : '#ffd23f');
        el.classList.add('shake'); await W(400); el.classList.remove('shake');
        if (rk >= 4) { await W(500); confetti(4); flashScreen('rainbow'); }
      }
      msg.textContent = { 0: 'ざんねん… でも なにか でた！', 1: 'そろった！', 2: 'スーパー そろい！', 3: '７７７！ だいあたり！', 4: 'にじいろ ７７７！！！' }[rk];
      await W(rk >= 3 ? 2000 : rk >= 2 ? 1100 : 700);
    }
    function stopReel(strip, sym) {
      const k = SYMS.indexOf(sym) + SYMS.length * 3; // 3周目のその記号で止める
      strip.classList.remove('spin');
      strip.style.transition = 'transform .45s cubic-bezier(.2,1.4,.4,1)';
      strip.style.transform = `translateY(${-(k - 1) * 64}px)`;
    }
    function banner(text, cls) { const b = h('div', { class: 'gc-banner ' + (cls || '') }, text); el.appendChild(b); setTimeout(() => b.remove(), skip ? 100 : 1800); }
    function flashScreen(c) { const f = h('div', { class: 'gc-flash' + (c === 'rainbow' ? ' rb' : ''), style: c === 'rainbow' ? {} : { background: c } }); el.appendChild(f); setTimeout(() => f.remove(), 700); }
    function confetti(rk) {
      const box = h('div', { class: 'gc-conf' });
      for (let i = 0; i < (rk >= 3 ? 90 : 40); i++) box.appendChild(h('i', { style: { left: Math.random() * 100 + '%', animationDelay: Math.random() * .8 + 's', animationDuration: (1.2 + Math.random() * 1.4) + 's', background: rk >= 4 ? `hsl(${Math.random() * 360},90%,60%)` : U.pick(['#ffd23f', '#fff', '#ff6a8a', '#6fd6ff']) } }));
      el.appendChild(box); setTimeout(() => box.remove(), 3200);
    }
    // ---------- 結果（めくり演出・昇格演出） ----------
    function showResult(got) {
      const res = got.map(g => g.r);
      return new Promise(resolve => {
        const grid = h('div', { class: 'gc-results' + (res.length === 1 ? ' one' : '') });
        const body = h('div', { class: 'gc-resbody' }, grid, h('p', { class: 'gc-note' }, 'キャラは「キャラせってい」で しゅじんこうの みためにできる　ファイモンは つぎの ぼうけんから のらで あらわれる（かぶりは チケットのかけらに なり、10こで ガチャチケット1まい）'));
        const m = UI.modal(body, { title: res.length === 10 ? '10れん けっか' : 'けっか', cls: 'wide' });
        const lower = { SR: 'R', SSR: 'SR', UR: 'SSR' };
        let t = 250;
        res.forEach((r, i) => {
          const g = got[i], c = g.c, mm = g.m;
          // SR以上は たまに ひとつ下の色で 出てから 昇格する
          const promo = !skip && RANK[r] >= 2 && Math.random() < (r === 'UR' ? .6 : .35);
          const shown = promo ? lower[r] : r;
          const tag = h('b', null, shown);
          const dupEl = () => g.dup ? h('span', { class: 'gc-dup' }, 'かぶり → かけら+1') : h('span', { class: 'gc-new' }, 'NEW');
          const card = mm ? h('div', { class: 'gc-card gc-mon r-' + shown },
            UI.monImg(mm.id, 72, 'gc-face'),
            tag, h('small', null, mm.name), h('span', { class: 'gc-type' }, mm.types.map(t => UI.typeBadge(t, true))), dupEl())
            : h('div', { class: 'gc-card r-' + shown, onclick: () => c && Screens.personInfo(Object.assign({ title: c.title, ability: (DB.data.heroes.find(x => x.type === c.type) || {}).ability }, c), {}) },
              c ? h('img', { class: 'gc-face', src: Sprites.portraitURL(c) }) : h('div', { class: 'gc-cap' }),
              tag, h('small', null, c ? c.name : '？？？'), c ? h('span', { class: 'gc-type' }, UI.typeBadge(c.type, true)) : null, dupEl());
          // めくる前の オーラ（SSR以上は 金・虹で もえる）
          if (RANK[r] >= 3 && !promo) card.classList.add('aura-' + r);
          grid.appendChild(card);
          const at = skip ? 30 + i * 30 : t;
          setTimeout(() => {
            card.classList.add('open'); Sound.se(RANK[shown] >= 3 ? 'fanfare' : RANK[shown] >= 2 ? 'itemget' : 'pop');
            if (promo) setTimeout(() => { card.classList.remove('r-' + shown); card.classList.add('r-' + r, 'promo'); tag.textContent = r; Sound.se('upgrade'); if (r === 'UR') Sound.se('kyuin'); }, 650);
          }, at);
          t += (res.length === 10 ? 230 : 0) + (RANK[r] >= 3 ? 500 : 0) + (promo ? 750 : 0);
        });
        body.appendChild(h('button', { class: 'btn primary', onclick: () => m.close() }, 'OK'));
        m.onclose = resolve;
      });
    }
  }
  return { screen };
})();
