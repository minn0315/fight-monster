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
  get() { try { const v = JSON.parse(localStorage.getItem('fm_tickets')) || {}; return { t1: Math.max(0, v.t1 | 0), t10: Math.max(0, v.t10 | 0) }; } catch (e) { return { t1: 0, t10: 0 }; } },
  set(v) { localStorage.setItem('fm_tickets', JSON.stringify({ t1: Math.max(0, v.t1 | 0), t10: Math.max(0, v.t10 | 0) })); },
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
  // かぶりなら コインに かえる（返り値: もらったコイン数／0=NEW）
  give(id) {
    const o = GMons.owned(), m = DB.mon(id);
    if (o[id]) { o[id]++; localStorage.setItem('fm_gmons', JSON.stringify(o)); return Coins.add(Skins.REFUND[m ? m.gacha : 'N'] || 50); }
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
  // ガチャで手に入れる。かぶりなら コインに かえる（返り値: かぶりで もらったコイン数／0=NEW）
  give(id) {
    const o = Skins.owned();
    const c = Skins.char(id);
    if (o[id]) { o[id]++; localStorage.setItem('fm_chars', JSON.stringify(o)); return Coins.add(Skins.REFUND[c ? c.rarity : 'N'] || 50); }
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
    l.forEach(x => { if (!x.c && !x.m) { const c = pickChar(x.r); if (c) { x.c = c.id; Skins.give(c.id); n++; } } });
    if (n) { saveLog(l); UI.toast(`いままでの ガチャ ${n}かいぶんの キャラを うけとった！`, 3000); }
  }
  const roll = () => { let r = Math.random() * 100; for (const [k, w] of RATES) { if (r < w) return k; r -= w; } return 'N'; };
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
      h('div', { class: 'dextop' }, h('button', { class: 'btn sm cancel', onclick: () => Screens.title() }, '◀ もどる'), h('h2', null, 'ダイス ガチャ'), h('div', { class: 'gc-wallet' }, 'コイン ', coinEl, h('span', { class: 'gc-tk' }, `🎫${Tickets.get().t1}　🎟10れん${Tickets.get().t10}`))),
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
      const got = res.map(r => { const p = pickPrize(r); const refund = p.c ? Skins.give(p.c.id) : p.m ? GMons.give(p.m.id) : 0; return { r, c: p.c, m: p.m, refund }; });
      const l = log(); got.forEach(g => l.push(g.m ? { r: g.r, m: g.m.id, t: Date.now() } : { r: g.r, c: g.c && g.c.id, t: Date.now() })); saveLog(l);
      await spin(best);
      await showResult(got, best);
      busy = false;
      screen();
    }

    // ---- スロット演出 ----
    async function spin(best) {
      const m = el.querySelector('.gc-machine'), msg = el.querySelector('.gc-msg');
      const rk = RANK[best];
      const f = faces(best);
      const strips = [...el.querySelectorAll('.gc-strip')];
      Sound.se('lever');
      m.classList.add('spinning'); el.classList.add('go');
      strips.forEach(s => { s.style.transition = 'none'; s.style.transform = 'translateY(0)'; s.classList.add('spin'); });
      msg.textContent = 'ぐるぐる…';
      // 予告（レア度が高いほど出やすい）
      await wait(700);
      if (rk >= 2 && Math.random() < .5 + rk * .12) { chance(rk >= 3 ? 'げきアツ！' : 'チャンス！'); await wait(700); }
      if (rk >= 3) { flashScreen(rk >= 4 ? 'rainbow' : '#ffd23f'); Sound.se('chance'); await wait(500); }
      // 1・2本目を止める
      for (let i = 0; i < 3; i++) {
        if (i === 2 && f[0] === f[1]) {
          // リーチ！
          m.classList.add('reach'); msg.textContent = 'リーチ！'; banner('リーチ！', rk >= 3 ? 'hot' : '');
          Sound.se('reach');
          await wait(rk >= 3 ? 2200 : 1300);
          if (rk >= 4) { msg.textContent = '！？'; flashScreen('rainbow'); el.classList.add('shake'); Sound.se('chance'); await wait(900); el.classList.remove('shake'); }
        } else await wait(450 + i * 120);
        stopReel(strips[i], f[i]); Sound.se('reelstop');
        if (rk >= 3 && i < 2) el.querySelectorAll('.gc-reel')[i].classList.add('lit');
      }
      await wait(500);
      m.classList.remove('spinning', 'reach'); el.classList.remove('go');
      // 当たり演出
      if (rk >= 1) Sound.se(rk >= 3 ? 'bigwin' : 'coin');
      if (rk >= 2) { m.classList.add('win', 'r' + rk); confetti(rk); }
      if (rk >= 3) { banner(rk >= 4 ? 'ULTRA BONUS!!' : 'BIG BONUS!!', rk >= 4 ? 'ur' : 'big'); flashScreen(rk >= 4 ? 'rainbow' : '#ffd23f'); el.classList.add('shake'); await wait(400); el.classList.remove('shake'); }
      msg.textContent = { 0: 'ざんねん… でも なにか でた！', 1: 'そろった！', 2: 'スーパー そろい！', 3: '７７７！ だいあたり！', 4: 'にじいろ ７７７！！！' }[rk];
      await wait(rk >= 3 ? 1800 : rk >= 2 ? 1100 : 700);
      m.classList.remove('win', 'r2', 'r3', 'r4');
      el.querySelectorAll('.gc-reel').forEach(r => r.classList.remove('lit'));
    }
    function stopReel(strip, sym) {
      const k = SYMS.indexOf(sym) + SYMS.length * 3; // 3周目のその記号で止める
      strip.classList.remove('spin');
      strip.style.transition = 'transform .45s cubic-bezier(.2,1.4,.4,1)';
      strip.style.transform = `translateY(${-(k - 1) * 64}px)`;
    }
    function banner(text, cls) { const b = h('div', { class: 'gc-banner ' + (cls || '') }, text); el.appendChild(b); setTimeout(() => b.remove(), 1800); }
    function chance(text) { const b = h('div', { class: 'gc-chance' }, text); el.appendChild(b); Sound.se('chance'); setTimeout(() => b.remove(), 1200); }
    function flashScreen(c) { const f = h('div', { class: 'gc-flash' + (c === 'rainbow' ? ' rb' : '') , style: c === 'rainbow' ? {} : { background: c } }); el.appendChild(f); setTimeout(() => f.remove(), 700); }
    function confetti(rk) {
      const box = h('div', { class: 'gc-conf' });
      for (let i = 0; i < (rk >= 3 ? 90 : 40); i++) box.appendChild(h('i', { style: { left: Math.random() * 100 + '%', animationDelay: Math.random() * .8 + 's', animationDuration: (1.2 + Math.random() * 1.4) + 's', background: rk >= 4 ? `hsl(${Math.random() * 360},90%,60%)` : U.pick(['#ffd23f', '#fff', '#ff6a8a', '#6fd6ff']) } }));
      el.appendChild(box); setTimeout(() => box.remove(), 3200);
    }
    // ---- 結果 ----
    function showResult(got, best) {
      const res = got.map(g => g.r);
      return new Promise(resolve => {
        const grid = h('div', { class: 'gc-results' });
        const body = h('div', { class: 'gc-resbody' }, grid, h('p', { class: 'gc-note' }, 'キャラは タイトルの「キャラせってい」で しゅじんこうの みためにできる　ファイモンは つぎの ぼうけんから のらで あらわれる（かぶりは コインに かわる）'));
        const m = UI.modal(body, { title: res.length === 10 ? '10れん けっか' : 'けっか', cls: 'wide' });
        res.forEach((r, i) => {
          const g = got[i], c = g.c, mm = g.m;
          const card = mm ? h('div', { class: 'gc-card gc-mon r-' + r },
            UI.monImg(mm.id, 72, 'gc-face'),
            h('b', null, r), h('small', null, mm.name), h('span', { class: 'gc-type' }, mm.types.map(t => UI.typeBadge(t, true))),
            g.refund ? h('span', { class: 'gc-dup' }, `かぶり +${g.refund}🪙`) : h('span', { class: 'gc-new' }, 'NEW')) : h('div', { class: 'gc-card r-' + r, onclick: () => c && Screens.personInfo(Object.assign({ title: c.title, ability: (DB.data.heroes.find(x => x.type === c.type) || {}).ability }, c), {}) },
            c ? h('img', { class: 'gc-face', src: Sprites.portraitURL(c) }) : h('div', { class: 'gc-cap' }),
            h('b', null, r), h('small', null, c ? c.name : '？？？'), c ? h('span', { class: 'gc-type' }, UI.typeBadge(c.type, true)) : null,
            g.refund ? h('span', { class: 'gc-dup' }, `かぶり +${g.refund}🪙`) : h('span', { class: 'gc-new' }, 'NEW'));
          grid.appendChild(card);
          setTimeout(() => { card.classList.add('open'); Sound.se(RANK[r] >= 3 ? 'fanfare' : RANK[r] >= 2 ? 'itemget' : 'pop'); }, 250 + i * (res.length === 10 ? 220 : 0));
        });
        body.appendChild(h('button', { class: 'btn primary', onclick: () => m.close() }, 'OK'));
        m.onclose = resolve;
      });
    }
  }
  return { screen };
})();
