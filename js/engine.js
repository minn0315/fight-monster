'use strict';
// ===== ゲームロジック（UI非依存） =====
const Eng = {
  STAT_JP: { hp: 'たいりょく', atk: 'こうげき', def: 'ぼうぎょ', spd: 'すばやさ' },
  STATUS_JP: { poison: 'ちゅうどく', burn: 'ねっしょう', paralyze: 'しびれ', sleep: 'すいみん', freeze: 'とうけつ' },
  STATUS_COL: { poison: '#A33EA1', burn: '#EE8130', paralyze: '#D4A800', sleep: '#7A7A8C', freeze: '#4CB8C4' },
  LEARN_W: { 0: 0, 1: 100, 2: 45, 3: 18, 4: 7, 5: 2.5 },

  // ---------- ステータス ----------
  stats(mon) {
    const sp = DB.mon(mon.sp); const L = mon.lv; const b = sp.base;
    const s = {
      hp: Math.floor(b.hp * 2 * L / 100) + L + 10,
      atk: Math.floor(b.atk * 2 * L / 100) + 5,
      def: Math.floor(b.def * 2 * L / 100) + 5,
      spd: Math.floor(b.spd * 2 * L / 100) + 5,
    };
    if (mon.bonus) for (const x in mon.bonus) if (s[x] != null) s[x] += mon.bonus[x]; // ドーピング（永続）
    if (mon.shiny) { const k = DB.bal.shinyStatMult ?? 1.12; for (const x in s) s[x] = Math.floor(s[x] * k); } // レアカラーボーナス
    if (mon.own) { const k = DB.bal.ownStatMult ?? 1.25; for (const x in s) s[x] = Math.floor(s[x] * k); } // テイマーボーナス
    const it = mon.held && DB.item(mon.held);
    if (it && it.effect.statMult) for (const k in it.effect.statMult) s[k] = Math.floor(s[k] * it.effect.statMult[k]);
    return s;
  },
  maxHp(mon) { return Eng.stats(mon).hp; },
  expMultStage(sp) {
    if (sp.legendary) return 1.8;
    let n = 0, cur = sp.id; while (DB.prevo[cur] && n < 5) { n++; cur = DB.prevo[cur]; }
    if (n === 0) return sp.evo ? 1 : 1.2;
    return 1 + n * .35;
  },
  expToNext(mon) {
    const sp = DB.mon(mon.sp);
    return Math.floor((4 * mon.lv + 15 + mon.lv * mon.lv / 22) * Eng.expMultStage(sp));
  },

  // ---------- 個体生成 ----------
  // レアカラーは本来覚えられない技（ほかのぞくせいの技）も候補に入る
  learnPool(mon) {
    const sp = DB.mon(mon.sp);
    const base = sp.learnset.map(id => DB.move(id)).filter(m => m && m.id !== 'miss');
    if (!mon.shiny) return base;
    if (!mon.xpool) {
      const own = new Set(sp.learnset);
      const others = DB.data.moves.filter(m => m.id !== 'miss' && !own.has(m.id));
      mon.xpool = U.shuffle(others).slice(0, DB.bal.shinyExtraMoves ?? 14).map(m => m.id);
    }
    return base.concat(mon.xpool.map(id => DB.move(id)).filter(Boolean));
  },
  isExtraMove(mon, id) { return !!(mon.shiny && !DB.mon(mon.sp).learnset.includes(id)); },
  isStarterLine(id) { let c = id, g = 0; while (DB.prevo[c] && g++ < 5) c = DB.prevo[c]; return !!(DB.mon(c) || {}).starter; },
  rollShiny(bonus = 1) { return Math.random() < (DB.bal.shinyRate ?? 1 / 128) * bonus; },
  // ガチャファイモンは レア度が 高いほど 強い（★の多い）アーツが 出やすい（最初から いる ファイモンは R と同じ）
  GACHA_TIER: { N: -.08, R: 0, SR: .12, SSR: .25, UR: .4 },
  learnWeight(tier, lv, sp) {
    const k = sp && sp.gacha ? (Eng.GACHA_TIER[sp.gacha] || 0) : 0;
    return (Eng.LEARN_W[tier] || 1) * (1 + lv * .025 * tier) * Math.max(.3, 1 + k * (tier - 1));
  },
  genMoves(spId, lv, missCount, mon) {
    const sp = DB.mon(spId);
    const pool = mon ? Eng.learnPool(mon) : sp.learnset.map(id => DB.move(id)).filter(m => m && m.id !== 'miss');
    const n = 6 - missCount;
    const chosen = [];
    let avail = pool.slice();
    for (let i = 0; i < n; i++) {
      if (!avail.length) avail = pool.slice();
      if (!avail.length) break;
      const m = U.weighted(avail, x => Eng.learnWeight(x.tier, lv, sp) * (sp.types.includes(x.type) ? 1.6 : 1) * (x.kind === 'attack' ? 1 : .3));
      chosen.push(m.id); avail = avail.filter(x => x !== m);
    }
    while (chosen.length < 6) chosen.push('miss');
    // ミスはランダムな位置に
    return U.shuffle(chosen);
  },
  createMon(spId, lv, opt = {}) {
    lv = U.clamp(Math.round(lv), 1, 100);
    const sp = DB.mon(spId);
    const mon = { uid: U.uid(), sp: spId, lv, exp: 0, hp: 1, moves: null, held: null, status: null, fileus: false };
    if (opt.shiny) mon.shiny = true;
    mon.moves = Eng.genMoves(spId, lv, opt.miss != null ? opt.miss : 2, mon);
    mon.hp = Eng.maxHp(mon);
    if (opt.held) mon.held = opt.held;
    return mon;
  },
  normalizeSpecies(spId, lv, allowStay = false) {
    let cur = spId, g = 0;
    while (g++ < 5) {
      const m = DB.mon(cur);
      if (m && m.evo && m.evo.to && DB.mon(m.evo.to) && lv >= m.evo.level) {
        if (allowStay && Math.random() < .15) break;
        cur = m.evo.to;
      } else break;
    }
    g = 0;
    while (g++ < 5) {
      const pv = DB.prevo[cur];
      if (pv && lv < DB.mon(pv).evo.level) cur = pv; else break;
    }
    return cur;
  },

  // ---------- アーツ習得 ----------
  randomLearn(mon) {
    const all = Eng.learnPool(mon);
    let pool = all.filter(m => !mon.moves.includes(m.id));
    if (!pool.length) pool = all;
    if (!pool.length) return null;
    const m = U.weighted(pool, x => Eng.learnWeight(x.tier, mon.lv, DB.mon(mon.sp)) * (x.kind === 'attack' ? 1 : .5));
    const needMiss = Math.random() < (m.missRisk || 0);
    return { move: m.id, needMiss };
  },

  // ---------- 経験値 ----------
  // 返り値: [{mon, gained, levels:[{from,to,diff}]}]
  expGain(defeated, participant, kind, mult) {
    const sp = DB.mon(defeated.sp);
    const E = defeated.lv, Pl = participant.lv;
    let g = (sp.expYield || 25) * (E + 6) / 8;
    if (kind !== 'wild') g *= 1.5;
    g *= Math.pow((2 * E + 10) / (E + Pl + 10), 2.5);
    g *= mult;
    return Math.max(1, Math.floor(g));
  },

  // ---------- 捕獲 ----------
  catchChance(target, maxHp, dice, ctx) {
    const sp = DB.mon(target.sp);
    const e = dice.effect || {};
    if (e.mult >= 999) return 1;
    const base = sp.legendary ? .07 : ({ 1: .85, 2: .65, 3: .48, 4: .32, 5: .2 }[sp.rarity] || .5);
    let m = e.mult || 1;
    if (e.types && sp.types.some(t => e.types.includes(t))) m *= e.typeMult || 3;
    if (e.quickMult && ctx.turn === 1) m *= e.quickMult;
    if (e.pinchMult && target.hp / maxHp <= .25) m *= e.pinchMult;
    if (e.rareMult && sp.rarity >= 4) m *= e.rareMult;
    const hpF = 1 - .7 * (target.hp / maxHp);
    let st = 1;
    if (target.status === 'sleep' || target.status === 'freeze') st = 2; else if (target.status) st = 1.5;
    const lvF = U.clamp(1.15 - target.lv / 120, .55, 1.15);
    return U.clamp(base * m * hpF * st * lvF * (ctx.catchMult || 1) * (DB.bal.catchMult || 1), 0, 1);
  },

  // ---------- のら・テイマー生成 ----------
  RAR_W: { 1: 40, 2: 28, 3: 16, 4: 8, 5: 3 },
  pickWild(stage, progress, opt = {}) {
    const st = DB.data.stages[stage - 1];
    const lvBase = st.lv[0] + (st.lv[1] - st.lv[0]) * progress;
    const lv = Math.max(2, Math.round(lvBase + U.ri(-1, 2)));
    // 御三家（最初のパートナーの系統）はのらに出ない
    // ガチャで でた ファイモン（手に入れた すがたの まま 出てくる。しんわは ステージ2から まれに）
    const gp = GMons.wildPool();
    if (gp.length) {
      const leg = gp.filter(m => m.legendary), nor = gp.filter(m => !m.legendary);
      let gs = null;
      if (leg.length && stage >= 2 && Math.random() < .015) gs = U.pick(leg);
      else if (nor.length && Math.random() < Math.min(.35, .12 + nor.length * .005)) {
        const tc = nor.filter(m => m.types.some(t => st.wildTypes.includes(t)));
        gs = U.pick(tc.length && Math.random() < .7 ? tc : nor);
      }
      if (gs) {
        const miss = [[2, 3], [2, 3], [1, 2], [0, 1], [0, 1]][Math.min(4, stage)];
        let id = gs.id; const g0 = DB.mon(id);
        if (g0.evo && lv >= g0.evo.level && Math.random() < .5) id = g0.evo.to;
        return Eng.createMon(id, lv + (opt.lvBonus || 0), { miss: gs.legendary ? 0 : U.ri(miss[0], miss[1]), shiny: Eng.rollShiny(opt.shinyBonus || 1) });
      }
    }
    const pool = DB.data.monsters.filter(m => !m.gacha && !m.legendary && !DB.prevo[m.id] && !Eng.isStarterLine(m.id));
    const useStageTypes = Math.random() < .88;
    let cand = useStageTypes ? pool.filter(m => m.types.some(t => st.wildTypes.includes(t))) : pool;
    if (!cand.length) cand = pool;
    const rb = opt.rareBoost || 0;
    const single = m => !m.evo && !DB.prevo[m.id];
    const sp = U.weighted(cand, m => Eng.RAR_W[m.rarity] * (1 + rb * (m.rarity - 1)) * (single(m) ? (stage === 1 ? .25 : .7) : 1));
    const id = Eng.normalizeSpecies(sp.id, lv, true);
    const L = lv + (opt.lvBonus || 0) - (single(sp) && stage === 1 ? 1 : 0);
    // のらのミス：ステージが進むほど減る（1: 2〜3 / 2: 1〜2 / 3: 0〜1 / 4: 0〜1）
    const miss = [[2, 3], [2, 3], [1, 2], [0, 1], [0, 1]][Math.min(4, stage)];
    return Eng.createMon(id, Math.max(2, L), { miss: U.ri(miss[0], miss[1]), shiny: Eng.rollShiny(opt.shinyBonus || 1) });
  },
  teamFromList(list, lv, miss, spread = 0) {
    return list.map((id, i) => {
      const L = lv - spread + Math.round(i * spread / Math.max(1, list.length - 1)) + (i === list.length - 1 ? 1 : 0);
      return Eng.createMon(Eng.normalizeSpecies(id, L), L, { miss });
    });
  },
  // テイマーの「ミス」の数：ステージが進むほど・格が上がるほど減る（後半の強敵はミスなし）
  trainerMiss(stage, strong) { return Math.max(0, [2, 2, 1, 1, 0][Math.min(4, stage)] - (strong ? 1 : 0)); },
  bossMiss(kind, stage) { return { gym: stage <= 1 ? 1 : 0, evilExec: stage <= 2 ? 1 : 0, evilBoss: 0, elite: 0, champ: 0 }[kind] ?? 0; },
  // 一般テイマーの名前：毎回ランダム。同じ冒険の中では なるべく同じ名前を使わない
  freshName(gender) {
    const d = DB.data, list = d.trainerNames[gender] || d.trainerNames.m;
    const run = typeof Game !== 'undefined' && Game.run;
    const used = run ? (run.usedNames = run.usedNames || []) : [];
    let cand = list.filter(n => !used.includes(n));
    if (!cand.length) { used.length = 0; cand = list.slice(); }
    const n = U.pick(cand);
    used.push(n);
    return n;
  },
  genCommonTrainer(stage, progress, strong, org) {
    const d = DB.data;
    // ステージ2〜3では 悪の組織の したっぱ が出てくる
    if (org && org.grunts && org.grunts.length && (stage === 2 || stage === 3) && Math.random() < (d.balance.gruntRate ?? .3)) {
      const g = U.pick(org.grunts);
      const st = d.stages[stage - 1];
      const lv = Math.round(st.lv[0] + (st.lv[1] - st.lv[0]) * progress) + (strong ? 2 : 0);
      const pool = d.monsters.filter(m => !m.gacha && !m.legendary && !DB.prevo[m.id] && !Eng.isStarterLine(m.id) && m.types.some(t => org.types.includes(t)));
      const team = [];
      for (let i = 0, n = U.ri(2, 3); i < n; i++) {
        const sp = U.weighted(pool, m => Eng.RAR_W[m.rarity]); const L = Math.max(2, lv + U.ri(-2, 0));
        team.push(Eng.createMon(Eng.normalizeSpecies(sp.id, L), L, { miss: Eng.trainerMiss(stage, strong) }));
      }
      return { name: 'したっぱ', title: `${org.org}`, gender: g.gender, type: org.types[0], portrait: g.portrait, role: 'exec',
        intro: U.pick([`${org.org}の じゃまを する きか！`, 'ボスの めいれいだ！ ここは とおさないよ！', 'こどもは おうちに かえりな！']),
        lose: U.pick(['ちっ… かんぶに ほうこくだ！', 'うそでしょ… したっぱとはいえ まけるなんて…', 'おぼえてろよ！']), team, effects: [] };
    }
    const cls = U.pick(d.trainerClasses);
    const st = d.stages[stage - 1];
    const lv = Math.round(st.lv[0] + (st.lv[1] - st.lv[0]) * progress) + (strong ? 2 : 0);
    const types = cls.types && cls.types.length ? cls.types : U.shuffle(d.types.map(t => t.id)).slice(0, 2);
    const pool = d.monsters.filter(m => !m.gacha && !m.legendary && !DB.prevo[m.id] && !Eng.isStarterLine(m.id) && m.types.some(t => types.includes(t)));
    const n = stage === 1 ? (progress < .3 ? 1 : progress < .6 ? U.ri(1, 2) : 2) : U.ri(2, 3);
    const team = [];
    for (let i = 0; i < n; i++) {
      const sp = U.weighted(pool.length ? pool : d.monsters.filter(m => !m.gacha && !m.legendary), m => Eng.RAR_W[m.rarity]);
      const L = Math.max(2, lv + U.ri(-2, 0));
      team.push(Eng.createMon(Eng.normalizeSpecies(sp.id, L), L, { miss: Eng.trainerMiss(stage, strong) }));
    }
    return {
      name: Eng.freshName(cls.gender), title: cls.title, gender: cls.gender, type: types[0], portrait: cls.portrait && cls.portrait.full ? cls.portrait : { seed: U.ri(1, 1e9) },
      intro: U.pick(d.trainerLines.intro), lose: U.pick(d.trainerLines.lose), team, effects: [],
    };
  },

  // ---------- 相手テイマーの持ち物 ----------
  // 性格（ぞくせい）・格・ステージで中身が変わり、毎回ランダムに組み直される
  TR_STYLE: { normal: 'heal', water: 'heal', grass: 'heal', fairy: 'heal', bug: 'heal', fire: 'atk', fighting: 'atk', dragon: 'atk', ice: 'atk',
    rock: 'def', steel: 'def', ground: 'def', electric: 'spd', flying: 'spd', poison: 'trick', dark: 'trick', ghost: 'trick', psychic: 'trick' },
  genTrainerBag(tr, rank, stage) {
    const has = id => !!DB.item(id);
    const bag = {};
    const add = id => { if (has(id)) bag[id] = (bag[id] || 0) + 1; };
    const N = { common: stage <= 1 ? U.pick([0, 0, 1, 1]) : U.pick([0, 1, 1, 2]), gym: stage <= 1 ? 1 : 2, evilExec: U.ri(2, 3), evilBoss: 3, elite: 3, champ: 4 }[rank] ?? 1;
    const healId = () => stage <= 1 ? 'potion' : stage <= 2 ? U.pick(['potion', 'potion2']) : stage <= 3 ? 'potion2' : U.pick(['potion2', 'potion3']);
    const style = Eng.TR_STYLE[tr.type] || 'heal';
    const styleItem = {
      heal: () => U.pick([healId(), 'potion_all', healId()]),
      atk: () => U.pick(['xatk', 'xatk', 'xspd']),
      def: () => U.pick(['xdef', 'xdef', healId()]),
      spd: () => U.pick(['xspd', 'xspd', 'xatk']),
      trick: () => U.pick(['spray_atk', 'spray_def', 'spray_spd']),
    }[style];
    for (let i = 0; i < N; i++) {
      const r = Math.random();
      if (r < .45) add(healId());
      else if (r < .85) add(styleItem());
      else if (rank === 'champ' || rank === 'elite' || rank === 'evilBoss') add(U.pick(['xall', 'fullheal', 'potion3']));
      else add(U.pick(['fullheal', 'xatk', 'xdef', 'xspd', 'spray_atk', 'spray_spd']));
    }
    return bag;
  },

  // ---------- アビリティ効果 ----------
  effList(src) { return (src && src.ability && src.ability.effects) || []; },
  sumEff(list, k, field, init, op = 'mul', filter) {
    let v = init;
    for (const e of list) if (e.k === k && (!filter || filter(e))) v = op === 'mul' ? v * (e[field] ?? 1) : v + (e[field] ?? 0);
    return v;
  },
  hasEff(list, k) { return list.some(e => e.k === k); },

  effText(e) {
    const T = t => (DB.type(t) || {}).name || t, S = Eng.STAT_JP, ST = Eng.STATUS_JP, P = x => Math.round(x * 100) + '%';
    switch (e.k) {
      case 'typePower': return `${T(e.type)}ぞくせいの アーツの いりょく ×${e.mult}`;
      case 'allPower': return `すべての アーツの いりょく ×${e.mult}`;
      case 'startStage': return `せんとう かいし時 みかたの ${S[e.stat]} ${e.n > 0 ? '+' : ''}${e.n}`;
      case 'enemyStartStage': return `せんとう かいし時 あいての ${S[e.stat]} ${e.n > 0 ? '+' : ''}${e.n}`;
      case 'turnHeal': return `まいターン みかたの HPが ${P(e.pct)} かいふく`;
      case 'afterBattleHeal': return `せんとう後 みかたの HPが ${P(e.pct)} かいふく`;
      case 'shopDiscount': return `ショップの ねだんが ${P(e.pct)} やすい`;
      case 'expMult': return `もらえる けいけんち ×${e.mult}`;
      case 'moneyMult': return `もらえる おかね ×${e.mult}`;
      case 'catchMult': return `つかまえやすさ ×${e.mult}`;
      case 'healItemMult': return `かいふく アイテムの こうか ×${e.mult}`;
      case 'critUp': return `クリティカルりつ アップ（+${e.n}だんかい）`;
      case 'inflictOnHit': return `こうげき時 ${P(e.chance)}で あいてを ${ST[e.status]}に する`;
      case 'damageTaken': return `うける ダメージ ×${e.mult}`;
      case 'endure': return `たおれる ダメージを ${P(e.chance)}で HP1で たえる`;
      case 'statusImmune': return `${(e.statuses || []).map(x => ST[x]).join('・')} に ならない`;
      case 'reroll': return `1せんとうに ${e.n}かい サイコロを ふりなおせる`;
      case 'chooseDice': return `1せんとうに ${e.n}かい サイコロの 目を えらべる`;
      case 'missReroll': return `「ミス」が でても ${P(e.chance)}で べつの アーツを だす`;
      case 'firstStrike': return 'つねに 先攻を とる';
      default: return e.k;
    }
  },
  stageMult(n) { return n >= 0 ? (2 + n) / 2 : 2 / (2 - n); },
};
