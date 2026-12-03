'use strict';
// ===== 無限の塔（英雄認定後のエンドコンテンツ） =====
// ・ほかのプレイヤー（＋初期100組）の英雄認定パーティと連戦
// ・階が上がるほど相手のレベルが上がる（Lv100 以降は HP 倍率が上がる）
// ・体力は自動回復しない。勝つと経験値・お金、数階ごとに道具
// ・負けるか リタイアで終了 → レートを算出してランキングへ
const Tower = {
  pool: null, poolOnline: false,

  lvAt(floor) { const b = DB.bal; return Math.min(100, (b.towerLvBase ?? 50) + (b.towerLvStep ?? 2) * (floor - 1)); },
  hpMultAt(floor) {
    const b = DB.bal; const step = b.towerLvStep ?? 2;
    const f100 = Math.ceil((100 - (b.towerLvBase ?? 50)) / step) + 1;
    return 1 + Math.max(0, floor - f100) * (b.towerHpStep ?? .04);
  },

  async start(run) {
    // 塔に入る前に全回復
    run.party.forEach(p => { p.hp = Eng.maxHp(p); p.status = null; });
    run.tower = { floor: 1, startAt: Date.now(), started: false, tickets: 0, tkAt: 0 };
    // 塔の おかねは 0から。おわったときに ふつうの ばいりつで コインに なる
    run.money = 0; run.coinsAwarded = false;
    Game.run = run; Game.save();
    await Tower.askName();
    await Tower.lobby();
  },

  askName() {
    const p = Online.me();
    if (p.name) return Promise.resolve();
    return new Promise(res => {
      const hero = DB.heroMap[Game.run.hero] || {};
      const inp = h('input', { class: 'nameinp', maxlength: 10, value: hero.name || '', placeholder: 'テイマーめい' });
      const body = h('div', { class: 'namebox' }, h('p', null, 'ランキングに のる テイマーめいを きめてください（10もじまで）'), inp);
      const m = UI.modal(body, { title: 'テイマーめい', cls: 'small' });
      body.appendChild(h('button', { class: 'btn primary', onclick: () => { Online.setName(inp.value.trim() || hero.name || 'テイマー'); m.close(); } }, 'けってい'));
      m.onclose = res;
      setTimeout(() => inp.focus(), 50);
    });
  },

  async loadPool() {
    if (Tower.pool) return;
    const r = await Online.towerPool();
    Tower.pool = r.list; Tower.poolOnline = r.online;
  },

  // その階の相手（同じ冒険・同じ階では同じ相手）
  opponent(floor) {
    const run = Game.run;
    const r = U.rng((run.seed || 1) * 31 + floor * 7919);
    const e = Tower.pool[Math.floor(r() * Tower.pool.length)];
    const hero = Skins.heroFor(e.hero); // その人が設定していた見た目で登場
    const L = Tower.lvAt(floor);
    const team = e.party.slice(0, 3).map(m => {
      const mon = Eng.createMon(m.sp, L, { miss: 0, shiny: !!m.shiny });
      if (Array.isArray(m.moves) && m.moves.length === 6 && m.moves.every(id => DB.move(id))) mon.moves = m.moves.slice();
      if (m.held && DB.item(m.held)) mon.held = m.held;
      mon.hp = Eng.maxHp(mon);
      return mon;
    });
    return {
      name: e.name || 'テイマー', title: `えいゆうにんてい テイマー`, gender: hero.gender, type: hero.type,
      portrait: hero.portrait, portraitUrl: Sprites.portraitURL(hero), ability: hero.ability, effects: (hero.ability && hero.ability.effects) || [],
      team, intro: U.pick(['てんどういりの ちから みせてあげる！', 'この とうの うえで まっていたよ！', 'さあ さいこうの バトルを しよう！', 'ここから さきへは いかせない！']),
      lose: U.pick(['まけた… きみは ほんものだ！', 'つぎの かいでも がんばって！', 'くやしい！ でも たのしかった！']), fromOnline: !e.seed,
    };
  },

  async lobby() {
    const run = Game.run, t = run.tower;
    Sound.playBgm('map4');
    await Tower.loadPool();
    const opp = Tower.opponent(t.floor);
    const L = Tower.lvAt(t.floor), hm = Tower.hpMultAt(t.floor);
    const alive = run.party.filter(p => p.hp > 0).length;
    const partyEl = h('div', { class: 'tw-party' }, run.party.slice().sort((a, b) => a.slot - b.slot).map(p =>
      h('div', { class: 'tw-mon' + (p.hp <= 0 ? ' fainted' : '') }, UI.monImg(p, 56), h('small', null, `${DB.mon(p.sp).name} Lv${p.lv}`), UI.hpBar(p.hp, Eng.maxHp(p)))));
    const best = Online.myBest();
    const ready = !Tower.started(t); // のぼりはじめる まえだけ どうぐ・ならびかえ OK
    const el = h('div', { class: 'tower' },
      h('div', { class: 'tw-sky' }), h('div', { class: 'tw-pillar' }),
      h('div', { class: 'tw-head' }, h('small', null, '無限の塔'), h('b', null, `${t.floor}F`),
        h('span', { class: 'tw-rate' }, `いまの レート ${Online.rateOf(t.floor - 1)}`), best ? h('span', { class: 'tw-best' }, `じこベスト ${best.rate}（${best.floor}F）`) : null),
      h('div', { class: 'tw-vs' },
        h('img', { class: 'tw-opp', src: Sprites.trainerURL(opp) }),
        h('div', { class: 'tw-oppinfo' }, h('small', null, opp.fromOnline ? 'ほかの プレイヤーの えいゆうにんてい' : 'えいゆうにんてい テイマー'), h('b', null, opp.name),
          h('div', { class: 'tw-oteam' }, opp.team.map(m => h('div', null, UI.monImg(m, 48), h('small', null, `${DB.mon(m.sp).name}`)))),
          h('small', null, `あいての レベル ${L}` + (hm > 1 ? `・HP ×${hm.toFixed(2)}` : '')))),
      partyEl,
      h('div', { class: 'tw-stat' }, h('span', null, `¥${run.money}（おわると 🪙${Math.floor(run.money * .01)}）`), h('span', null, `🎫 ${t.tickets || 0}まい ゲット`), h('small', null, `つぎの チケット: ${Math.ceil((t.floor + 1) / 10) * 10}F とうたつ`)),
      h('div', { class: 'tw-note' + (ready ? ' ready' : '') }, ready ? 'のぼる まえに「はいち・もちもの」と「バッグ」で じゅんびできます（1Fに いどむと もう かえられません）' : 'とうの なかでは たいりょくは かいふく せず どうぐも つかえません'),
      h('div', { class: 'tw-btns' },
        h('button', { class: 'btn primary big', disabled: !alive, onclick: () => Tower.fight(opp) }, `${t.floor}F に いどむ`),
        ready ? h('button', { class: 'btn', onclick: () => Screens.party('center').then(() => { Game.save(); Tower.lobby(); }) }, 'はいち・もちもの') : h('button', { class: 'btn', onclick: () => Screens.party('locked').then(() => Tower.lobby()) }, 'てもち'),
        ready ? h('button', { class: 'btn', onclick: () => Screens.bag({ cats: ['special', 'held'] }).then(() => { Game.save(); Tower.lobby(); }) }, 'バッグ') : null,
        h('button', { class: 'btn cancel', onclick: () => Tower.retire() }, 'リタイア'),
        h('button', { class: 'btn sm', onclick: () => { Game.save(); Game.run = null; Screens.title(); } }, 'セーブして おわる')),
      Tower.poolOnline ? null : h('div', { class: 'tw-off' }, Online.enabled() ? 'オンラインに つながりません（この端末の きろくで あそべます）' : 'オフライン：この端末の きろく＋ 100くみの テイマー'));
    UI.setScreen(el, 'scr-tower', 'fade');
  },

  async fight(opp) {
    const run = Game.run, t = run.tower;
    t.started = true; Game.save();
    UI.setScreen(h('div', { class: 'vsscr boss' }, h('img', { class: 'vsp', src: Sprites.trainerURL(opp) }), h('div', { class: 'vsname' }, h('small', null, `無限の塔 ${t.floor}F`), opp.name)), 'scr-vs');
    Sound.se('cutin');
    await UI.sleep(1100);
    await UI.dialog([opp.intro], { name: opp.name, portrait: opp.portraitUrl });
    const ok = await Game.battle({ kind: 'trainer', enemies: opp.team, trainer: opp, bgm: t.floor % 10 === 0 ? 'champion' : 'boss', tower: true, noItems: true, hpMult: Tower.hpMultAt(t.floor) });
    if (!ok) return; // 負けは Game.battle → Tower.finish
    await Tower.advance();
  },

  started(t) { return !!t.started || t.floor > 1; },
  // 1かい のぼる。10かいごとに とうたつすると ガチャチケット1まい
  async advance() {
    const run = Game.run, t = run.tower;
    t.floor++;
    let tk = false;
    if (t.floor % 10 === 0 && (t.tkAt || 0) < t.floor) { t.tkAt = t.floor; t.tickets = (t.tickets || 0) + 1; Tickets.add('t1'); tk = true; }
    Game.save();
    if (tk) { Sound.se('fanfare'); await Game.say([`${t.floor}F に とうたつ！ 🎫 ガチャチケットを 1まい てにいれた！`]); }
    if (!run.party.some(p => p.hp > 0)) return Tower.finish(false);
    await Tower.lobby();
  },

  async retire() {
    if (!await UI.confirm(`ここで リタイア しますか？ ${Game.run.tower.floor - 1}かい とっぱ で レートが けってい します`)) return;
    await Tower.finish(true);
  },

  async finish(retired) {
    const run = Game.run, t = run.tower;
    const cleared = t.floor - 1;
    const coins = Coins.award(run);
    Save.clearRun();
    UI.setScreen(h('div', { class: 'tw-result' }, h('h1', null, '集計中…')), 'scr-towerres');
    const r = await Online.submitScore(run, cleared);
    Online.submitHof(run, 'tower'); // 塔を終えたパーティも ほかの プレイヤーの 塔に 登場する
    Sound.playBgm(retired ? 'victory' : 'gameover');
    if (r.best) Sound.se('fanfare');
    const el = h('div', { class: 'tw-result' },
      h('h1', null, retired ? '無限の塔 リタイア' : '無限の塔 ちょうせん しゅうりょう'),
      h('div', { class: 'tw-score' }, h('div', null, h('small', null, 'とうたつ'), h('b', null, `${cleared}かい とっぱ`)),
        h('div', null, h('small', null, 'レート'), h('b', { class: 'big' }, r.rate)), h('div', null, h('small', null, 'じゅんい'), h('b', { class: 'big' }, `${r.rank}位`))),
      r.best ? h('div', { class: 'tw-new' }, 'じこベスト こうしん！') : h('div', { class: 'tw-sub' }, `じこベスト ${r.bestRate}`),
      h('div', { class: 'goparty' }, run.party.map(p => h('div', null, UI.monImg(p, 64), h('small', null, `${DB.mon(p.sp).name} Lv${p.lv}`)))),
      coins ? h('div', { class: 'coinget' }, `🪙 ${coins} コインを てにいれた！`) : null,
      t.tickets ? h('div', { class: 'coinget' }, `🎫 ガチャチケット ${t.tickets}まいを てにいれた！`) : null,
      h('div', { class: 'tw-off' }, Online.enabled() ? (r.online || !r.best ? 'ランキングに とうろく しました' : 'オンラインに つながらず この端末に きろく しました') : 'オフライン：この端末の ランキングに きろく しました'),
      h('div', { class: 'tw-btns' }, h('button', { class: 'btn primary big', onclick: () => Screens.ranking() }, 'ランキングを みる'), h('button', { class: 'btn big', onclick: () => { Game.run = null; Screens.title(); } }, 'タイトルへ')));
    UI.setScreen(el, 'scr-towerres');
    Game.run = null;
  },
};
