'use strict';
// ===== ゲーム進行 =====
const Game = {
  run: null,
  busy: false,

  init() {
    DB.load(); Settings.load(); Skins.apply(); UI.init();
    // 画面の向きが変わったら、作り直せる画面は描き直す
    UI.onLayoutChange = () => {
      const c = UI.screen.className;
      if (document.querySelector('.mlayer')) return;
      if (c === 'scr-map' && Game.run) Game.showMap();
      else if (c === 'scr-title') Screens.title();
      else if (c === 'scr-tower' && Game.run) Tower.lobby();
      else if (c === 'scr-rank') Screens.ranking();
      else if (c === 'scr-chars') Screens.chars();
      else if (c === 'scr-gacha') Gacha.screen();
    };
    Screens.title();
    Account.boot();
  },
  vars() {
    const r = Game.run; if (!r) return {};
    const org = DB.data.evilOrgs.find(o => o.id === r.orgId);
    const leg = DB.mon(r.legendId);
    const hero = DB.heroMap[r.hero];
    return { hero: hero ? hero.name : '', starter: r.starter ? DB.mon(r.starter).name : '', org: org ? org.org : '', legend: leg ? leg.name : '' };
  },
  prof(lines) { return UI.dialog(lines, { name: DB.data.story.professor || 'せんせい', portrait: Sprites.professorURL(), vars: Game.vars() }); },
  say(lines, name) { return UI.dialog(lines, { name, vars: Game.vars() }); },
  giveItem(id, n = 1) { const b = Game.run.bag; b[id] = (b[id] || 0) + n; },
  takeItem(id, n = 1) { const b = Game.run.bag; b[id] = (b[id] || 0) - n; if (b[id] <= 0) delete b[id]; },
  heroEff() { return Eng.effList(DB.heroMap[Game.run.hero]); },
  save() { if (Game.run) Save.saveRun(Game.run); },

  // ---------- 新しいバージョンの けんしゅつ ----------
  // タイトルを ひらいたとき、公開中の index.html の ファイルの ばんごう（?v=）と くらべて、
  // ちがっていたら データを あずけてから よみこみなおす（古い ファイルの まま あそばないように）
  verSig(list) { return list.filter(x => /\?v=/.test(x)).map(x => x.replace(/^\.\//, '')).sort().join('|'); },
  async checkVersion() {
    if (Game._verChecking || Date.now() - (Game._verAt || 0) < 20000 || !/^https?:$/.test(location.protocol)) return;
    Game._verChecking = true; Game._verAt = Date.now();
    try {
      const cur = Game.verSig([...document.querySelectorAll('script[src],link[href]')].map(e => e.getAttribute('src') || e.getAttribute('href')));
      const res = await fetch(location.pathname + '?vc=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) return;
      const html = await res.text();
      const live = Game.verSig([...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]));
      if (!live || !cur || live === cur) return;
      if (sessionStorage.getItem('fm_reload_to') === live) return; // いちど よみこみなおしても かわらなければ くりかえさない
      if (UI.screen.className !== 'scr-title' || document.querySelector('.mlayer')) return;
      sessionStorage.setItem('fm_reload_to', live);
      UI.toast('あたらしい バージョンが あります よみこみなおします…', 3000);
      try { if (Account.logged() && Account.meta().dirty) await Promise.race([Account.push(), UI.sleep(2500)]); } catch (e) { }
      await UI.sleep(900);
      const u = new URL(location.href); u.searchParams.set('r', Date.now().toString(36));
      location.replace(u.toString());
    } catch (e) { } finally { Game._verChecking = false; }
  },

  // ---------- 開始 ----------
  async newRun() {
    if (Save.hasRun() && !(await UI.confirm('中断データが あります けして はじめから あそびますか？'))) return;
    Save.clearRun(); Game.busy = false;
    const d = DB.data;
    const types = d.types.map(t => t.id);
    const run = Game.run = {
      v: 1, seed: U.ri(1, 2 ** 30), hero: null, party: [], bag: {}, money: DB.bal.startMoney || 1000, stage: 1, map: null, pos: null, path: [],
      stats: { battles: 0, caught: 0, start: Date.now() },
    };
    run.gymId = U.pick(d.gymLeaders).id;
    run.orgId = U.pick(d.evilOrgs).id;
    // しんわ：ガチャで でた しんわが いれば 6わりで そちらが 出る
    const gLeg = GMons.wildPool().filter(m => m.legendary);
    run.legendId = (gLeg.length && Math.random() < .6 ? U.pick(gLeg) : U.pick(d.monsters.filter(m => m.legendary && !m.gacha))).id;
    const el = U.shuffle(d.eliteFour).slice(0, 4);
    run.eliteIds = el.map(x => x.id);
    run.champId = U.pick(d.champions.filter(c => !el.some(e => e.type === c.type)).concat(d.champions).slice(0, 18)).id;
    const dex = Save.dex(); dex.runs++; Save.saveDex(dex);
    // 主人公
    const cands = U.shuffle(d.heroes).slice(0, 3);
    run.hero = await Screens.pickHero(cands);
    Sound.playBgm('center');
    UI.setScreen(h('div', { class: 'labbg' }, h('img', { class: 'profbig', src: Sprites.professorFull() })), 'scr-lab');
    await Game.prof(d.story.intro);
    // 御三家
    const starters = d.monsters.filter(m => m.starter).length >= 3 ? d.monsters.filter(m => m.starter) : d.monsters.filter(m => !m.gacha && (m.starter || m.evo && !DB.prevo[m.id] && DB.evoChain(m.id).length === 3));
    const picks = []; const usedT = new Set();
    const ht = (DB.heroMap[run.hero] || {}).type; // 主人公のぞくせいの御三家は必ず候補に入る
    const own = starters.find(m => m.starter && m.types[0] === ht);
    if (own) { picks.push(own.id); usedT.add(ht); }
    for (const m of U.shuffle(starters)) { if (!usedT.has(m.types[0])) { picks.push(m.id); usedT.add(m.types[0]); } if (picks.length === 3) break; }
    run.starter = await Screens.pickStarter(picks);
    const mon = Eng.createMon(run.starter, DB.bal.starterLevel || 6, { miss: 0 });
    mon.slot = 1; mon.own = true;
    run.party.push(mon);
    UI.setScreen(h('div', { class: 'labbg' }, h('img', { class: 'profbig', src: Sprites.professorFull() }), UI.monImg(run.starter, 160, 'labmon')), 'scr-lab');
    Sound.se('fanfare');
    await Game.prof(d.story.afterStarter);
    const si = DB.bal.startItems || { dice_basic: 5, potion: 3 };
    for (const k in si) if (DB.item(k)) Game.giveItem(k, si[k]);
    await Game.startStage(1);
  },
  continueRun() {
    const r = Save.loadRun();
    if (!r) { UI.toast('データが ありません'); return; }
    // データ整合性チェック
    r.party = r.party.filter(p => DB.mon(p.sp)); r.party.forEach(p => p.own = true);
    if (!r.party.length || (!r.map && !r.tower)) { UI.toast('データが こわれています'); Save.clearRun(); return; }
    Game.run = r; Game.busy = false;
    if (r.battle) { Game.resumeBattle(); return; }
    if (r.tower) { Tower.lobby(); return; }
    Game.showMap();
  },
  async startStage(n) {
    const run = Game.run;
    run.stage = n;
    run.map = MapGen.gen(n, run.seed + n * 101);
    run.pos = null; run.path = [];
    const st = DB.data.stages[n - 1];
    Sound.playBgm('map' + n);
    const card = h('div', { class: 'stagecard th-' + st.theme }, h('div', { class: 'sc-no' }, `STAGE ${n}`), h('div', { class: 'sc-name' }, st.name), h('div', { class: 'sc-sub' }, st.sub));
    UI.setScreen(card, 'scr-stagecard', 'wipe');
    await UI.sleep(1800);
    const lines = (DB.data.story.stage || {})[String(n)];
    if (lines && lines.length) await Game.say(lines);
    Game.showMap();
  },

  // ---------- マップ ----------
  showMap() {
    const run = Game.run;
    Game.save();
    Sound.playBgm('map' + run.stage);
    const st = DB.data.stages[run.stage - 1];
    const hud = h('div', { class: 'hud' });
    Game.hudEl = hud;
    const scr = h('div', { class: 'mapscr' }, hud, MapGen.render(run, n => Game.enterNode(n)), MapGen.ambient(st.theme));
    UI.setScreen(scr, 'scr-map', Game._mapFade ? 'fade' : null); Game._mapFade = true;
    Game.refreshHud();
  },
  refreshHud() {
    const run = Game.run, hud = Game.hudEl;
    if (!hud || !run) return;
    const st = DB.data.stages[run.stage - 1];
    const hero = DB.heroMap[run.hero];
    hud.innerHTML = '';
    hud.append(
      h('div', { class: 'hstage' }, h('small', null, `STAGE ${run.stage}`), h('b', null, st.name)),
      h('button', { class: 'hhero', onclick: () => Screens.personInfo(hero, { hero: true, team: run.party }) }, h('img', { src: Sprites.portraitURL(hero) }), h('div', null, h('b', null, hero.name), h('small', null, '★' + hero.ability.name))),
      h('div', { class: 'hparty' }, [0, 1, 2].map(slot => {
        const p = run.party.find(x => x.slot === slot);
        return h('button', { class: 'hmon' + (p && p.hp <= 0 ? ' fainted' : ''), onclick: () => Screens.party('view').then(() => Game.refreshHud()) },
          p ? [UI.monImg(p, 40), h('div', { class: 'hinfo' }, h('small', null, 'Lv' + p.lv), UI.hpBar(p.hp, Eng.maxHp(p)))] : h('small', { class: 'muted' }, 'あき'));
      })),
      h('div', { class: 'hmoney' }, '¥', run.money),
      h('div', { class: 'hbtns' },
        h('button', { class: 'btn sm', onclick: () => Screens.party('view').then(() => Game.refreshHud()) }, 'てもち'),
        h('button', { class: 'btn sm', onclick: () => Screens.bag() }, 'バッグ'),
        h('button', { class: 'btn sm', onclick: () => Game.bossPreview() }, 'ボス'),
        h('button', { class: 'btn sm', onclick: () => Game.menu() }, 'メニュー')));
  },
  async menu() {
    const v = await UI.choose('メニュー', [
      { label: 'せってい', value: 'set' }, { label: 'あそびかた', value: 'help' },
      { label: 'セーブして タイトルへ', value: 'save' }, { label: 'ぼうけんを あきらめる', value: 'quit', cls: 'cancel' },
    ], { cancel: 'とじる' });
    if (v === 'set') Screens.settings(true);
    if (v === 'help') Screens.help();
    if (v === 'save') { Game.save(); Game.run = null; Screens.title(); }
    if (v === 'quit' && await UI.confirm('ほんとうに あきらめますか？ 中断データは きえます')) { Save.clearRun(); Game.run = null; Screens.title(); }
  },

  // このステージのボス情報
  bossDef(kind, idx) {
    const run = Game.run, d = DB.data;
    const org = d.evilOrgs.find(o => o.id === run.orgId) || d.evilOrgs[0];
    if (kind === 'gym') return d.gymLeaders.find(x => x.id === run.gymId);
    if (kind === 'evilExec') return (run.stage >= 3 && org.exec2) || org.exec;
    if (kind === 'evilBoss') return org.boss;
    if (kind === 'elite') { const ei = d.stages[run.stage - 1].bosses.slice(0, idx).filter(b => b.kind === 'elite').length; return d.eliteFour.find(x => x.id === run.eliteIds[ei]); }
    if (kind === 'champ') return d.champions.find(x => x.id === run.champId);
    return null;
  },
  bossPreview() {
    const st = DB.data.stages[Game.run.stage - 1];
    const list = h('div', { class: 'bosslist' });
    st.bosses.forEach((b, i) => {
      const p = Game.bossDef(b.kind, i);
      if (!p) { list.appendChild(h('div', { class: 'bossrow' }, h('div', { class: 'bq' }, '？'), h('div', null, h('b', null, 'しんわの ファイモン'), h('small', null, ` Lv${b.lv}前後`), h('p', { class: 'muted' }, 'すがたは まだ わからない…')))); return; }
      list.appendChild(h('button', { class: 'bossrow', onclick: () => Screens.personInfo(p, { teamHidden: (p.team || []).length }) },
        h('img', { src: Sprites.portraitURL(p) }),
        h('div', null, h('small', null, p.title), h('b', null, ' ', p.name), ' ', p.type ? UI.typeBadge(p.type, true) : null, h('small', null, ` Lv${b.lv}前後`),
          h('p', null, '★', p.ability.name, '：', p.ability.desc))));
    });
    UI.modal(list, { title: `STAGE ${Game.run.stage} の ボス`, closable: true, cls: 'wide' });
  },
  bossLabel(kind, idx) {
    const run = Game.run; const d = DB.data;
    const org = d.evilOrgs.find(o => o.id === run.orgId);
    if (kind === 'gym') { const g = d.gymLeaders.find(x => x.id === run.gymId); return g ? `${g.title} ${g.name}` : 'アリーナマスター'; }
    if (kind === 'evilExec') return `${org ? org.org : ''} かんぶ`;
    if (kind === 'evilBoss') return `${org ? org.org : ''} ボス`;
    if (kind === 'legend') return 'しんわの ファイモン';
    if (kind === 'elite') { const bosses = d.stages[run.stage - 1].bosses; const ei = bosses.slice(0, idx).filter(b => b.kind === 'elite').length; const e = d.eliteFour.find(x => x.id === (run.eliteIds || [])[ei]); return `よつぼし${ei + 1}` + (e ? ` ${e.name}（${(DB.type(e.type) || {}).name}）` : ''); }
    if (kind === 'champ') return 'おうじゃ';
    return 'ボス';
  },

  // 戦闘の途中から再開（リロード対策）
  async resumeBattle() {
    const run = Game.run, b = run.battle;
    Game.busy = true;
    try {
      const st = b.state;
      const cfg = Object.assign({}, b.cfg, { resume: st || null, enemies: st ? st.enemies : b.cfg.enemies });
      UI.toast('たたかいの とちゅうから さいかい します', 2200);
      Sound.playBgm(cfg.bgm || 'battle');
      const ok = await Game.battle(cfg);
      if (!ok) return;
      if (cfg.tower && run.tower) { Game.busy = false; return Tower.advance(); }
      const node = run.map && run.map.nodes[b.node];
      if (node && node.type === 'boss' && !node.next.length) {
        if (run.stage >= DB.data.stages.length) { await Game.ending(); return; }
        await Game.startStage(run.stage + 1); return;
      }
      Game.showMap();
    } finally { Game.busy = false; }
  },

  // ---------- マス ----------
  async enterNode(node) {
    if (Game.busy) return; Game.busy = true;
    const run = Game.run;
    try {
      run.pos = node.id; run.path.push(node.id); node.done = true;
      if (node.type === 'treasure' || node.type === 'event') Game.save(); // リロードで たからばこ・イベントを ひきなおせないように
      const prog = MapGen.progress(run, node);
      let ok = true;
      switch (node.type) {
        case 'wild': ok = await Game.wildBattle(prog); break;
        case 'trainer': ok = await Game.trainerBattle(prog, node.strong); break;
        case 'shop': await Screens.shop(); break;
        case 'center': await Screens.center(); break;
        case 'event': ok = await Events.run(prog); break;
        case 'treasure': await Game.treasure(); break;
        case 'boss': ok = await Game.bossBattle(node); break;
      }
      if (!ok) return;
      if (node.type === 'boss' && !node.next.length) {
        if (run.stage >= DB.data.stages.length) { await Game.ending(); return; }
        await Game.startStage(run.stage + 1);
        return;
      }
      Game.showMap();
    } catch (e) {
      console.error(e);
      UI.toast('エラーが はっせい しました: ' + e.message, 4000);
      Game.showMap();
    } finally { Game.busy = false; }
  },

  DOPE_CAP: { hp: 40, atk: 20, def: 20, spd: 20 },
  async treasure() {
    const run = Game.run;
    const pool = DB.data.items.filter(i => i.id !== 'dice_master' && i.rarity <= run.stage + 2);
    const got = [];
    const n = U.ri(1, 2);
    for (let i = 0; i < n; i++) { const it = U.weighted(pool, x => ({ 1: 6, 2: 6, 3: 4, 4: 2, 5: .5 }[x.rarity] || 1) * (x.effect && x.effect.dope ? 1.5 : 1)); got.push(it); Game.giveItem(it.id); }
    if (Math.random() < .25) { const d = DB.item(U.pick(['dope_hp', 'dope_atk', 'dope_def', 'dope_spd'])); if (d) { got.push(d); Game.giveItem(d.id); } }
    const money = U.ri(80, 200) * run.stage;
    run.money += money;
    Game.save();
    Sound.se('catch');
    const body = h('div', { class: 'treasure' }, h('div', { class: 'chest' }, h('img', { src: Sprites.icon('treasure') })),
      h('p', null, 'たからばこを あけた！'), got.map(it => h('div', { class: 'got' }, h('b', null, it.name), ' を てにいれた！', h('small', null, it.desc))), h('div', { class: 'got' }, `¥${money} を ひろった！`));
    // ごくまれに ガチャチケット
    const tk = run.tower ? null : Tickets.roll('treasure');
    if (tk) { body.appendChild(h('div', { class: 'got ticketget' }, `🎫 ${Tickets.NAME[tk]} を てにいれた！（ガチャで つかえる）`)); setTimeout(() => Sound.se('shiny'), 300); }
    await new Promise(res => { const m = UI.modal(body, { title: 'たからばこ', closable: true }); m.onclose = res; body.appendChild(h('button', { class: 'btn primary', onclick: () => m.close() }, 'OK')); });
  },

  // ---------- バトル ----------
  async wildBattle(prog, opt = {}) {
    const run = Game.run;
    let n = 1;
    const r = Math.random();
    if (run.stage === 1) n = prog < .3 ? 1 : (r < .55 ? 1 : 2);
    else if (r < .4) n = 1; else if (r < .85) n = 2; else n = 3;
    const enemies = []; for (let i = 0; i < n; i++) enemies.push(Eng.pickWild(run.stage, prog, opt));
    return Game.battle({ kind: 'wild', enemies, canCatch: true, canRun: true, bgm: 'battle' });
  },
  async trainerBattle(prog, strong) {
    const run = Game.run;
    const t = Eng.genCommonTrainer(run.stage, prog, strong, DB.data.evilOrgs.find(o => o.id === run.orgId));
    t.portraitUrl = Sprites.portraitURL(t);
    UI.setScreen(h('div', { class: 'vsscr' }, h('img', { class: 'vsp', src: Sprites.trainerURL(t) }), h('div', { class: 'vsname' }, h('small', null, t.title), t.name)), 'scr-vs');
    await UI.dialog([t.intro], { name: `${t.title} ${t.name}`, portrait: t.portraitUrl });
    return Game.battle({ kind: 'trainer', enemies: t.team, trainer: t, bgm: 'trainer' });
  },
  mkBoss(def, lv, miss, kind, line = 'intro', loseKey = 'lose') {
    return {
      name: def.name, title: def.title, gender: def.gender, type: def.type, portrait: def.portrait, portraitUrl: Sprites.portraitURL(def),
      ability: def.ability, effects: (def.ability && def.ability.effects) || [],
      team: Eng.teamFromList(def.team && def.team.length ? def.team : Eng.genCommonTrainer(Game.run.stage, 1).team.map(m => m.sp), lv, miss, 2),
      intro: def[line] || def.intro, lose: def[loseKey] || def.lose,
    };
  },
  async bossBattle(node) {
    const run = Game.run; const d = DB.data;
    const st = d.stages[run.stage - 1];
    const b = st.bosses[node.bossIdx];
    const org = d.evilOrgs.find(o => o.id === run.orgId) || d.evilOrgs[0];
    const missB = Eng.bossMiss(b.kind, run.stage);
    let t = null, bgm = 'boss', res;
    if (b.kind === 'legend') {
      await Game.say(d.story.legendIntro || []);
      const mon = Eng.createMon(run.legendId, b.lv, { miss: 0, shiny: Eng.rollShiny(2) });
      UI.flash('#fff');
      res = await Game.battle({ kind: 'legend', enemies: [mon], canCatch: true, canRun: false, bgm: 'legend', hpMult: DB.bal.legendHpMult || 3, actions: DB.bal.legendActions || 2 });
      if (!res) return false;
      return true;
    }
    if (b.kind === 'gym') { t = Game.mkBoss(d.gymLeaders.find(x => x.id === run.gymId), b.lv, missB); }
    else if (b.kind === 'evilExec') { const second = run.stage >= 3; t = (second && org.exec2) ? Game.mkBoss(org.exec2, b.lv, missB, 'exec') : Game.mkBoss(org.exec, b.lv, missB, 'exec', second ? 'intro2' : 'intro', second ? 'lose2' : 'lose'); }
    else if (b.kind === 'evilBoss') { t = Game.mkBoss(org.boss, b.lv, missB, 'boss'); }
    else if (b.kind === 'elite') {
      const ei = st.bosses.slice(0, node.bossIdx).filter(x => x.kind === 'elite').length;
      t = Game.mkBoss(d.eliteFour.find(x => x.id === run.eliteIds[ei]) || d.eliteFour[ei], b.lv, missB);
      if (ei === 0) await Game.say(['てんくうの せいでんに ついた…！', 'ここから さきは よつぼしが まちうけている かくごを きめよう！']);
    }
    else if (b.kind === 'champ') { t = Game.mkBoss(d.champions.find(x => x.id === run.champId) || d.champions[0], b.lv, missB); bgm = 'champion'; }
    UI.setScreen(h('div', { class: 'vsscr boss' }, h('img', { class: 'vsp', src: Sprites.trainerURL(t) }), h('div', { class: 'vsname' }, h('small', null, t.title), t.name),
      t.ability ? h('div', { class: 'vsabil' }, h('b', null, '★ ', t.ability.name), h('div', null, t.ability.desc)) : null), 'scr-vs');
    Sound.playBgm(bgm);
    await UI.dialog([t.intro], { name: `${t.title} ${t.name}`, portrait: t.portraitUrl });
    res = await Game.battle({ kind: 'boss', enemies: t.team, trainer: t, bgm, bossKind: b.kind });
    if (!res) return false;
    // ボス連戦の合間は少し回復
    if (node.next.length) {
      run.party.forEach(p => { const mx = Eng.maxHp(p); p.hp = p.hp > 0 ? Math.min(mx, p.hp + Math.floor(mx * .5)) : Math.floor(mx * .25); p.status = null; });
      await Game.say(['いきを ととのえた （てもちの HPが 50% かいふくし たおれた ファイモンも すこし げんきに なった）']);
    }
    return true;
  },

  async battle(cfg) {
    const run = Game.run;
    if (!cfg.resume) run.stats.battles++;
    // 戦闘中の状態を保存しておき、リロードしても戦闘の途中から再開する（戦闘前に戻ってやり直せないように）
    if (!cfg.resume) { const c = Object.assign({}, cfg); delete c.resume; run.battle = { cfg: JSON.parse(JSON.stringify(c)), node: run.pos, state: null }; }
    Game.save();
    const res = await Battle.start(cfg);
    if (Game.run === run) delete run.battle;
    if (res.result === 'lose') { if (run.tower) await Tower.finish(false); else await Game.gameOver(); return false; }
    if (res.result === 'ran') { Game.save(); return true; }
    // つかまえた時点で戦闘終了：経験値・お金は もらえない
    if (res.result === 'caught') {
      if (cfg.kind === 'legend') await Game.say(DB.data.story.legendCaught || []);
      for (const mon of res.caught) { run.stats.caught++; await Game.addMon(mon); }
      Game.save();
      return true;
    }
    // テイマーの負けセリフ
    if (cfg.trainer) {
      await UI.dialog([cfg.trainer.lose], { name: `${cfg.trainer.title} ${cfg.trainer.name}`, portrait: cfg.trainer.portraitUrl });
    }
    if (cfg.kind === 'legend') {
      if (res.caught.length) await Game.say(DB.data.story.legendCaught || []);
      else await Game.say(DB.data.story.legendWin || []);
    }
    await Game.rewards(res, cfg);
    for (const mon of res.caught) { run.stats.caught++; await Game.addMon(mon); }
    Game.save();
    return true;
  },

  // たおれた ファイモンの 経験値の わりあい: 1ターン目で たおれると 10%、生きた ターン 1つごとに +8%（さいだい 50%）／ はじめから たおれていたら 5%
  faintExpRate(p) {
    const [b, per, cap, none] = DB.bal.faintExp || [.1, .08, .5, .05];
    if (!p.ftn) return none;
    return Math.min(cap, b + per * (p.ftn - 1));
  },
  async rewards(res, cfg) {
    const run = Game.run;
    const he = Game.heroEff();
    const defeated = res.defeated.concat(res.caught);
    // 経験値
    const base = (DB.bal.expMult || 1) * Eng.sumEff(he, 'expMult', 'mult', 1);
    const lines = [];
    // パーティ全体の取り分（1体だけ 1.3倍 ／ 2体 合計1.9倍 ／ 3体 合計2.4倍）を レベルの比で分ける（レベルが高いほど 多め）
    const party = run.party;
    const n = party.length;
    const T = (DB.bal.expShare || [1.3, 1.9, 2.4])[Math.min(n, 3) - 1] || 1;
    const raw = party.map(p => defeated.reduce((s, d) => s + Eng.expGain(d, p, cfg.kind, base), 0));
    const pool = raw.reduce((a, b) => a + b, 0) / Math.max(1, n) * T;
    const wsum = party.reduce((s, p) => s + p.lv, 0) || 1;
    const gains = party.map(p => {
      const held = p.held && DB.item(p.held);
      const m = (held && held.effect.expMult || 1) * (p.fileus ? (DB.bal.fileusExp || 1.2) : 1);
      let g = Math.max(1, Math.floor(pool * p.lv / wsum * m));
      // たおれた ファイモンは 大きく へる（生きのこった ターンが 長いほど 多め）
      if (p.hp <= 0) g = Math.floor(g * Game.faintExpRate(p));
      return { p, g };
    });
    party.forEach(p => delete p.ftn);
    // お金
    let money = 0;
    res.defeated.forEach(d => money += d.lv * (cfg.kind === 'wild' ? 6 : cfg.kind === 'boss' ? 40 : 16));
    money = Math.round(money * (DB.bal.moneyMult || 1) * Eng.sumEff(he, 'moneyMult', 'mult', 1) * (run.party.some(p => p.held === 'h_coin') ? 1.5 : 1));
    run.money += money;
    // アイテム
    const items = [];
    // テイマーに勝つと たまに ドーピングアイテム（ボスは かならず）
    if (cfg.kind === 'trainer' && !run.tower && Math.random() < .12) items.push(U.pick(['dope_hp', 'dope_atk', 'dope_def', 'dope_spd']));
    if (cfg.kind === 'boss') items.push(Math.random() < .15 ? 'dope_all' : U.pick(['dope_hp', 'dope_atk', 'dope_def', 'dope_spd']));
    if (cfg.kind === 'trainer' && Math.random() < .3) items.push(U.weighted(DB.data.items.filter(i => i.shop && i.rarity <= run.stage + 1), x => ({ 1: 6, 2: 4, 3: 2 }[x.rarity] || .5)).id);
    if (cfg.kind === 'boss') {
      const pool = DB.data.items.filter(i => i.rarity >= 2 && i.id !== 'dice_master');
      items.push(U.pick(pool).id, U.pick(pool).id);
      if (cfg.bossKind === 'evilBoss') items.push('dice_master');
      if (cfg.bossKind === 'gym' || cfg.bossKind === 'evilExec') items.push('candy');
    }
    items.filter(id => DB.item(id)).forEach(id => Game.giveItem(id));
    // テイマー・ボスに勝つと ごくまれに ガチャチケット
    const ticket = !run.tower && (cfg.kind === 'trainer' || cfg.kind === 'boss') ? Tickets.roll(cfg.kind) : null;
    // 表示
    const body = h('div', { class: 'reward' },
      h('div', { class: 'rexp' }, gains.map(({ p, g }) => h('div', { class: 'rrow' }, UI.monImg(p, 48), h('span', null, DB.mon(p.sp).name), h('b', null, `+${g} EXP`), p.fileus ? h('span', { class: 'fbadge' }, 'FV') : null))),
      money ? h('div', { class: 'rmoney' }, `¥${money} を てにいれた！`) : null,
      items.length ? h('div', { class: 'ritems' }, items.map(id => h('div', null, `${DB.item(id).name} を もらった！`))) : null,
      ticket ? h('div', { class: 'ticketget' }, `🎫 ${Tickets.NAME[ticket]} を てにいれた！（ガチャで つかえる）`) : null);
    if (ticket) setTimeout(() => Sound.se('shiny'), 300);
    await new Promise(r => { let m = null; body.appendChild(h('button', { class: 'btn primary', onclick: () => m && m.close() }, 'OK')); m = UI.modal(body, { title: 'しょうり！', cls: 'rewardm' }); m.onclose = r; });
    // レベルアップ処理
    for (const { p, g } of gains) await Game.addExp(p, g);
    // 戦闘後回復スキル
    // 通常の戦闘後は 自動で回復しない（スキルによる回復だけ。たおれた ファイモンは 復活しない）
    const ab = Eng.sumEff(he, 'afterBattleHeal', 'pct', 0, 'add') + (DB.bal.postBattleRegen || 0);
    if (ab > 0 && !run.tower) // 無限の塔では回復しない
      run.party.forEach(p => { if (p.hp > 0) p.hp = Math.min(Eng.maxHp(p), p.hp + Math.max(1, Math.floor(Eng.maxHp(p) * ab))); });
  },

  async addExp(p, g) {
    p.exp += g;
    let ups = 0;
    while (p.exp >= Eng.expToNext(p) && p.lv < 100) {
      p.exp -= Eng.expToNext(p);
      const before = Eng.stats(p);
      p.lv++; ups++;
      const after = Eng.stats(p);
      if (p.hp > 0) p.hp = Math.min(after.hp, p.hp + (after.hp - before.hp));
      Sound.se('levelup');
      await Game.levelUpModal(p, before, after);
      const learn = Eng.randomLearn(p);
      if (learn) await Game.learnFlow(p, learn);
      await Game.evolveCheck(p);
    }
    if (p.lv >= 100) p.exp = 0;
  },
  levelUpModal(p, before, after) {
    return new Promise(r => {
      const body = h('div', { class: 'lvup' }, UI.monImg(p, 96, 'bob'), h('h3', null, `${DB.mon(p.sp).name}は Lv${p.lv}に あがった！`),
        h('table', { class: 'sttable' }, ['hp', 'atk', 'def', 'spd'].map((k, i) => { const v = h('td', null, before[k]); setTimeout(() => UI.countTo(v, before[k], after[k], 600), 300 + i * 120); return h('tr', { class: 'rowin', style: { animationDelay: (i * 90) + 'ms' } }, h('td', null, Eng.STAT_JP[k]), v, h('td', { class: 'up' }, `+${after[k] - before[k]}`)); })),
        h('div', { class: 'lvsparkle' }));
      let m = null;
      body.appendChild(h('button', { class: 'btn primary', onclick: () => m && m.close() }, 'OK')); // 先に入れて、表示後に大きさが変わらないように
      m = UI.modal(body, { title: 'レベルアップ！', cls: 'lvmodal' });
      m.onclose = r;
    });
  },
  // アーツ習得：+ミスなら2スロット必要
  learnFlow(p, learn) {
    return new Promise(resolve => {
      const sp = DB.mon(p.sp);
      const mv = DB.move(learn.move);
      let step = 0, slotA = null, slotB = null;
      const body = h('div', { class: 'learn' });
      const m = UI.modal(body, { title: 'あたらしい アーツ', cls: 'wide' });
      m.onclose = () => resolve();
      const draw = () => {
        body.innerHTML = '';
        body.append(h('div', { class: 'lhead' }, UI.monImg(p, 72),
          h('div', null, h('p', null, `${sp.name}は あたらしく`), UI.moveCard(learn.move, null, { cls: 'new' }), Eng.isExtraMove(p, learn.move) ? h('div', { class: 'xmove' }, '★ レアカラーの ちからで ほんらい おぼえない アーツを ひらめいた！') : null, learn.needMiss ? h('div', { class: 'plusmiss' }, '＋ ', UI.moveCard('miss', null)) : null,
            h('p', null, learn.needMiss ? 'を おぼえようとしている！（つよい アーツなので「ミス」も いっしょに おぼえる ひつようが ある）' : 'を おぼえようとしている！'))));
        const prompt = step === 0 ? `「${mv.name}」を いれる スロット（1〜6）を えらんでね` : '「ミス」を いれる スロットを えらんでね（べつの スロット）';
        body.appendChild(h('div', { class: 'lprompt' }, prompt));
        const list = h('div', { class: 'lslots' });
        p.moves.forEach((id, i) => {
          let shown = id; let cls = 'pick';
          if (slotA === i) { shown = learn.move; cls += ' chosen'; }
          if (slotB === i) { shown = 'miss'; cls += ' chosen'; }
          list.appendChild(UI.moveCard(shown, i + 1, {
            cls: cls + (step === 1 && slotA === i ? ' locked' : ''), onclick: () => {
              if (step === 0) { slotA = i; step = learn.needMiss ? 1 : 2; }
              else if (step === 1) { if (i === slotA) return; slotB = i; step = 2; }
              Sound.se('select'); draw();
            },
          }));
        });
        body.appendChild(list);
        const btns = h('div', { class: 'lbtns' });
        if (step === 2) btns.appendChild(h('button', {
          class: 'btn primary', onclick: () => {
            p.moves[slotA] = learn.move; if (learn.needMiss && slotB != null) p.moves[slotB] = 'miss';
            m.close(); UI.toast(`${sp.name}は ${mv.name}を おぼえた！`);
          },
        }, 'これで けってい'));
        if (step > 0) btns.appendChild(h('button', { class: 'btn', onclick: () => { step = 0; slotA = slotB = null; draw(); } }, 'やりなおす'));
        btns.appendChild(h('button', { class: 'btn cancel', onclick: async () => { if (await UI.confirm(`${mv.name}を おぼえずに おわりますか？`)) m.close(); } }, 'おぼえない'));
        body.appendChild(btns);
      };
      draw();
    });
  },
  async evolveCheck(p) {
    const sp = DB.mon(p.sp);
    if (!sp.evo || !DB.mon(sp.evo.to) || p.lv < sp.evo.level) return;
    const to = DB.mon(sp.evo.to);
    const ok = await new Promise(resolve => {
      const imgA = UI.monImg(p, 160), imgB = UI.monImg(to.id, 160, 'evoB', false, { shiny: p.shiny });
      const stage = h('div', { class: 'evostage' }, imgA, imgB);
      const txt = h('p', null, `おや…？ ${sp.name}の ようすが…！`);
      const btns = h('div', { class: 'lbtns' });
      const body = h('div', { class: 'evolve' }, h('div', { class: 'rays' }), stage, txt, btns,
        h('small', { class: 'muted' }, '進化すると つよくなるが レベルアップに ひつような けいけんちが ふえる'));
      const m = UI.modal(body, { title: 'しんか' });
      Sound.se('evolve');
      btns.append(
        h('button', {
          class: 'btn primary', onclick: async () => {
            btns.innerHTML = '';
            stage.classList.add('evolving'); Sound.se('evolve');
            body.classList.add('evobg');
            // だんだん速くなる点滅
            const [ia, ib] = stage.querySelectorAll('img');
            let gap = 420, flip = false;
            const t0 = Date.now();
            while (Date.now() - t0 < 3000) { flip = !flip; ia.style.opacity = flip ? 0 : 1; ib.style.opacity = flip ? 1 : 0; await UI.sleep(gap); gap = Math.max(50, gap * .8); }
            ia.style.opacity = ''; ib.style.opacity = '';
            stage.classList.remove('evolving'); stage.classList.add('done');
            UI.flash('#fff'); Sound.se('fanfare');
            txt.textContent = `おめでとう！ ${sp.name}は ${to.name}に しんかした！`;
            btns.appendChild(h('button', { class: 'btn primary', onclick: () => { m.close(); resolve(true); } }, 'OK'));
          },
        }, 'しんかさせる'),
        h('button', { class: 'btn cancel', onclick: () => { m.close(); resolve(false); } }, 'キャンセル'));
    });
    if (!ok) { UI.toast(`${sp.name}は しんか しなかった`); return; }
    const before = Eng.maxHp(p);
    p.sp = to.id;
    const after = Eng.maxHp(p);
    if (p.hp > 0) p.hp = Math.min(after, p.hp + (after - before));
    const dex = Save.dex(); dex.seen[to.id] = 1; Save.saveDex(dex);
  },

  async addMon(mon) {
    const run = Game.run;
    const max = DB.bal.partyMax || 3;
    const dex = Save.dex(); dex.seen[mon.sp] = 1; Save.saveDex(dex);
    if (!mon.own) { const r0 = mon.hp / Eng.maxHp(mon); mon.own = true; mon.hp = Math.max(1, Math.round(Eng.maxHp(mon) * r0)); }
    if (run.party.length < max) {
      const used = run.party.map(p => p.slot);
      mon.slot = [0, 1, 2].find(s => !used.includes(s));
      run.party.push(mon);
      UI.toast(`${DB.mon(mon.sp).name}が なかまに なった！`);
      return;
    }
    const all = run.party.concat([mon]);
    const pick = await new Promise(resolve => {
      const body = h('div', { class: 'release' }, h('p', null, 'てもちが いっぱいです！ にがす ファイモンを 1体 えらんでください'),
        h('div', { class: 'relrow' }, all.map(p => h('button', { class: 'relcard' + (p === mon ? ' new' : ''), onclick: () => resolve(p) },
          p === mon ? h('span', { class: 'newtag' }, 'NEW') : null, UI.monImg(p, 80), h('b', null, DB.mon(p.sp).name), h('small', null, 'Lv' + p.lv), UI.moveStrip(p)))),
        h('button', { class: 'btn sm', onclick: () => Screens.monDetailPopup(mon) }, 'あたらしい ファイモンを くわしく みる'));
      const m = UI.modal(body, { title: 'てもちが いっぱい', cls: 'wide' });
      const orig = resolve; resolve = v => { m.close(); orig(v); };
    });
    if (await UI.confirm(`${DB.mon(pick.sp).name}を にがしますか？`)) {
      if (pick === mon) { UI.toast(`${DB.mon(mon.sp).name}を にがした`); return; }
      if (pick.held) Game.giveItem(pick.held);
      mon.slot = pick.slot;
      run.party = run.party.filter(p => p !== pick);
      run.party.push(mon);
      UI.toast(`${DB.mon(pick.sp).name}に わかれを つげた… ${DB.mon(mon.sp).name}が なかまに なった！`, 2600);
    } else return Game.addMon(mon);
  },

  // マップでのアイテム使用
  async useItemOnMap(id) {
    const run = Game.run; const it = DB.item(id); const e = it.effect;
    const hm = Eng.sumEff(Game.heroEff(), 'healItemMult', 'mult', 1);
    const party = run.party.slice().sort((a, b) => a.slot - b.slot);
    if (it.cat === 'held') {
      const uid = await UI.choose(`${it.name}を だれに もたせる？`, party.map(p => ({ label: `${DB.mon(p.sp).name} Lv${p.lv}`, desc: p.held ? `いま: ${DB.item(p.held).name}` : 'もちもの なし', value: p.uid })), { cancel: 'やめる' });
      if (!uid) return;
      const p = party.find(x => x.uid === uid);
      if (p.held) Game.giveItem(p.held);
      Game.takeItem(id); p.held = id; p.hp = Math.min(p.hp, Eng.maxHp(p));
      UI.toast(`${DB.mon(p.sp).name}に ${it.name}を もたせた`);
      return;
    }
    if (e.all) {
      party.forEach(p => { if (p.hp > 0) p.hp = Math.min(Eng.maxHp(p), p.hp + Math.floor(Eng.maxHp(p) * e.pct * hm)); });
      Game.takeItem(id); Sound.se('heal'); UI.toast('みんなの HPが かいふくした！'); return;
    }
    const uid = await UI.choose(`${it.name}を だれに つかう？`, party.map(p => {
      const max = Eng.maxHp(p);
      let ok = true;
      if (e.revive) ok = p.hp <= 0;
      else if (e.pct) ok = p.hp > 0 && p.hp < max;
      else if (e.cure) ok = e.cure.includes(p.status);
      else if (e.eraseMiss) ok = p.moves.includes('miss');
      else if (e.dope) ok = Object.keys(e.dope).some(k => ((p.bonus || {})[k] || 0) < Game.DOPE_CAP[k]);
      return { label: `${DB.mon(p.sp).name} Lv${p.lv}  HP ${p.hp}/${max}${p.status ? ' ' + Eng.STATUS_JP[p.status] : ''}`, value: p.uid, disabled: !ok };
    }), { cancel: 'やめる' });
    if (!uid) return;
    const p = party.find(x => x.uid === uid); const max = Eng.maxHp(p);
    if (e.revive) { p.hp = Math.max(1, Math.floor(max * Math.min(1, e.revive * hm))); Sound.se('heal'); }
    else if (e.pct) { p.hp = Math.min(max, p.hp + Math.floor(max * e.pct * hm)); Sound.se('heal'); }
    if (e.cure && e.cure.includes(p.status)) { p.status = null; Sound.se('heal'); }
    Game.takeItem(id);
    if (e.levelUp) { for (let i = 0; i < (e.levelUp | 0) && p.lv < 100; i++) await Game.addExp(p, Math.max(0, Eng.expToNext(p) - p.exp)); }
    if (e.dope) {
      p.bonus = p.bonus || {};
      const ups = [];
      for (const k in e.dope) {
        const before = p.bonus[k] || 0, after = Math.min(Game.DOPE_CAP[k], before + e.dope[k]);
        if (after > before) { p.bonus[k] = after; ups.push(`${Eng.STAT_JP[k]} +${after - before}`); if (k === 'hp') p.hp = Math.min(Eng.maxHp(p), p.hp + (after - before)); }
      }
      Sound.se('levelup');
      await Game.say([ups.length ? `${DB.mon(p.sp).name}の のうりょくが ずっと あがった！ ${ups.join(' ')}` : 'これいじょう あがらない…']);
    }
    if (e.learnMove) { const l = Eng.randomLearn(p); if (l) await Game.learnFlow(p, l); }
    if (e.eraseMiss) {
      const idxs = p.moves.map((id, i) => id === 'miss' ? i : -1).filter(i => i >= 0);
      const i = U.pick(idxs);
      const sp = DB.mon(p.sp);
      const pool = sp.learnset.filter(x => !p.moves.includes(x)).map(x => DB.move(x));
      const mv = pool.length ? U.weighted(pool, x => Eng.learnWeight(x.tier, p.lv, DB.mon(p.sp))) : DB.move(U.pick(sp.learnset));
      p.moves[i] = mv.id;
      Sound.se('levelup');
      await Game.say([`スロット${i + 1}の「ミス」が きえて ${sp.name}は ${mv.name}を おぼえた！`]);
    }
    Game.refreshHud();
  },

  // ---------- 終了 ----------
  async gameOver() {
    const run = Game.run;
    const coins = Coins.award(run);
    Sound.playBgm('gameover');
    const dex = Save.dex(); dex.best = Math.max(dex.best || 0, run.stage); Save.saveDex(dex);
    Save.clearRun();
    const el = h('div', { class: 'gameover' }, h('h1', null, 'GAME OVER'), h('p', null, (DB.data.story.gameover || ['てもちが ぜんめつして ぼうけんは ここで おわった…'])[0]),
      h('div', { class: 'goinfo' }, h('div', null, `とうたつ: STAGE ${run.stage} ${DB.data.stages[run.stage - 1].name}`), h('div', null, `バトル ${run.stats.battles}かい ・ つかまえた ${run.stats.caught}ひき`)),
      h('div', { class: 'goparty' }, run.party.map(p => h('div', null, UI.monImg(p, 64, 'gray'), h('small', null, `${DB.mon(p.sp).name} Lv${p.lv}`)))),
      coins ? h('div', { class: 'coinget' }, `🪙 ${coins} コインを てにいれた！`) : null,
      h('button', { class: 'btn primary big', onclick: () => { Game.run = null; Screens.title(); } }, 'タイトルへ'));
    UI.setScreen(el, 'scr-gameover');
  },
  async ending() {
    const run = Game.run;
    Sound.playBgm('ending');
    const dex = Save.dex();
    const newly = [];
    run.party.forEach(p => { if (!dex.reg[p.sp]) newly.push(p.sp); dex.reg[p.sp] = 1; });
    dex.clears++; dex.best = 5;
    dex.hof.push({ date: new Date().toLocaleDateString('ja-JP'), hero: run.hero, party: run.party.map(p => ({ sp: p.sp, lv: p.lv })) });
    Save.saveDex(dex);
    Save.clearRun();
    const hofSend = Online.submitHof(run); // 英雄認定パーティを共有（無限の塔の対戦相手になる）
    const coins = Coins.award(run);
    UI.setScreen(h('div', { class: 'ending' }, h('div', { class: 'confetti' }), h('h1', null, 'えいゆうにんてい'), h('div', { class: 'hofparty' }, run.party.map(p => h('div', { class: 'hofmon' }, UI.monImg(p, 128, 'bob'), h('b', null, DB.mon(p.sp).name), h('small', null, 'Lv' + p.lv))))), 'scr-ending');
    Sound.se('fanfare');
    await UI.sleep(1200);
    await Game.say(DB.data.story.ending || []);
    const el = h('div', { class: 'ending' }, h('div', { class: 'confetti' }), h('h1', null, 'CONGRATULATIONS!'),
      h('div', { class: 'hofparty' }, run.party.map(p => h('div', { class: 'hofmon' }, UI.monImg(p, 128, 'bob'), h('b', null, DB.mon(p.sp).name), h('small', null, 'Lv' + p.lv), newly.includes(p.sp) ? h('span', { class: 'newtag' }, 'ノート とうろく！') : null))),
      h('p', null, `クリアタイム ${Math.round((Date.now() - run.stats.start) / 60000)}ふん ・ バトル ${run.stats.battles}かい ・ つかまえた ${run.stats.caught}ひき`),
      h('div', { class: 'credits' }, h('b', null, 'ファイトモンスター'), h('div', null, 'Game Design / Program / Pixel Art / Music: Fight Monster Project'), h('div', null, 'Thank you for playing!')),
      h('div', { class: 'endbtns' },
        h('button', { class: 'btn primary big tower-go', onclick: () => Tower.start(run) }, '無限の塔に ちょうせん！'),
        h('button', { class: 'btn big', onclick: () => { Game.run = null; Screens.title(); } }, 'タイトルへ')),
      coins ? h('div', { class: 'coinget' }, `🪙 ${coins} コインを てにいれた！`) : null,
      h('small', { class: 'hofsend' }, 'えいゆうにんてい パーティを とうろく ちゅう…'));
    UI.setScreen(el, 'scr-ending');
    hofSend.then(r => { const s = el.querySelector('.hofsend'); if (s) s.textContent = r.online ? 'えいゆうにんてい パーティが みんなの 無限の塔に とうろく されました！' : 'えいゆうにんてい パーティを この端末に きろく しました'; });
  },
};

Screens.monDetailPopup = (mon, foe) => UI.modal(Screens.monDetail(mon), { title: (foe ? 'あいての ' : '') + DB.mon(mon.sp).name, closable: true, cls: 'xwide' });

window.addEventListener('DOMContentLoaded', () => Game.init());
