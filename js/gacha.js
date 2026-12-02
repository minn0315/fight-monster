'use strict';
// ===== コイン と ガチャ（スロット風の演出） =====
// ・ゲーム終了時（全滅・殿堂入り・無限の塔の終了）に 所持金の1%（切り捨て）がコインになる
// ・ガチャ：1回 1000コイン / 10連 9500コイン。景品の中身は未実装（結果のレア度だけ記録しておく）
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

const Gacha = (() => {
  const RATES = [['UR', 1], ['SSR', 4], ['SR', 12], ['R', 28], ['N', 55]];
  const RANK = { N: 0, R: 1, SR: 2, SSR: 3, UR: 4 };
  const COL = { N: '#b8b8c8', R: '#6fb1ff', SR: '#c77dff', SSR: '#ffd23f', UR: 'rainbow' };
  const SYMS = ['7', 'BAR', '★', '🎲', '🍒', '◆'];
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
    Sound.playBgm('shop');
    const coinEl = h('b', { class: 'gc-coin' }, Coins.get());
    const hist = log();
    const counts = { N: 0, R: 0, SR: 0, SSR: 0, UR: 0 }; hist.forEach(x => counts[x.r] = (counts[x.r] || 0) + 1);
    const el = h('div', { class: 'gacha' },
      h('div', { class: 'gc-neon' }),
      h('div', { class: 'dextop' }, h('button', { class: 'btn sm cancel', onclick: () => Screens.title() }, '◀ もどる'), h('h2', null, 'ダイス ガチャ'), h('div', { class: 'gc-wallet' }, 'コイン ', coinEl)),
      h('div', { class: 'gc-machine' },
        h('div', { class: 'gc-top' }, h('span', null, 'FIGHT'), h('span', { class: 'gc-big' }, 'SLOT'), h('span', null, 'BONUS')),
        h('div', { class: 'gc-lamps' }, [...Array(14)].map((_, i) => h('i', { style: { animationDelay: (i * .08) + 's' } }))),
        h('div', { class: 'gc-reels' }, [0, 1, 2].map(i => h('div', { class: 'gc-reel' }, h('div', { class: 'gc-strip' }, [...Array(30)].map((_, k) => h('div', { class: 'gc-sym s' + (k % SYMS.length) }, SYMS[k % SYMS.length])))))),
        h('div', { class: 'gc-line' }),
        h('div', { class: 'gc-msg' }, 'レバーを ひいて ガチャを まわそう！')),
      h('div', { class: 'gc-btns' },
        h('button', { class: 'btn primary big gc-pull', disabled: Coins.get() < 1000, onclick: () => pull(1) }, '1かい', h('small', null, '1000コイン')),
        h('button', { class: 'btn primary big gc-pull gc-ten', disabled: Coins.get() < 9500, onclick: () => pull(10) }, '10れん', h('small', null, '9500コイン（おとく）'))),
      h('div', { class: 'gc-info' }, 'はいしゅつりつ UR 1% ・ SSR 4% ・ SR 12% ・ R 28% ・ N 55%　けいひんは じゅんびちゅう（けっかは きろく されます）'),
      h('div', { class: 'gc-hist' }, `これまで ${hist.length}かい ・ UR ${counts.UR} ・ SSR ${counts.SSR} ・ SR ${counts.SR} ・ R ${counts.R} ・ N ${counts.N}`));
    UI.setScreen(el, 'scr-gacha', 'fade');
    let busy = false;

    async function pull(n) {
      if (busy) return;
      const cost = n === 10 ? 9500 : 1000;
      if (Coins.get() < cost) { UI.toast('コインが たりない'); return; }
      busy = true;
      Coins.set(Coins.get() - cost); coinEl.textContent = Coins.get();
      el.querySelectorAll('.gc-pull').forEach(b => b.disabled = true);
      const res = [...Array(n)].map(roll);
      if (n === 10 && !res.some(r => RANK[r] >= 2)) res[9] = 'SR'; // 10連は SR以上 1つ確定
      const best = res.reduce((a, b) => RANK[b] > RANK[a] ? b : a, 'N');
      const l = log(); res.forEach(r => l.push({ r, t: Date.now() })); saveLog(l);
      await spin(best);
      await showResult(res, best);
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
    function showResult(res, best) {
      return new Promise(resolve => {
        const grid = h('div', { class: 'gc-results' });
        const body = h('div', { class: 'gc-resbody' }, grid, h('p', { class: 'gc-note' }, 'けいひんは じゅんびちゅう！ けっかは きろく されています'));
        const m = UI.modal(body, { title: res.length === 10 ? '10れん けっか' : 'けっか', cls: 'wide' });
        res.forEach((r, i) => {
          const card = h('div', { class: 'gc-card r-' + r }, h('div', { class: 'gc-cap' }), h('b', null, r), h('small', null, '？？？'));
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
