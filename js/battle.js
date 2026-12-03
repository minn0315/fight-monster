'use strict';
// ===== バトル =====
const Battle = (() => {
  let S = null; // 現在のバトル状態

  const alive = b => b && b.hp > 0 && !b.gone;
  const nameOf = b => (b.side === 1 && S.kind === 'wild' ? 'のらの ' : b.side === 1 && S.trainer ? 'あいての ' : '') + DB.mon(b.mon.sp).name;
  const field = side => S.slots[side].filter(Boolean);
  const sideEff = side => side === 0 ? S.pEff : S.eEff;
  const heldEff = b => { const it = b.mon.held && DB.item(b.mon.held); return it ? it.effect : {}; };
  const typesOf = b => DB.mon(b.mon.sp).types;
  // デバッグ版（管理者のみ）：window.DBG が ないときは なにもしない
  const god = b => !!(window.DBG && window.DBG.god && b.side === 0);
  const dm = (b, d) => god(b) ? 0 : d;

  function mkBattler(mon, side, slot, mult = 1) {
    const st = Eng.stats(mon);
    const b = { mon, side, slot, stages: { atk: 0, def: 0, spd: 0 }, sashUsed: false, mult, maxHp: Math.round(st.hp * mult), hp: 0, actions: 1, enteredTurn: 0 };
    b.hp = mult !== 1 ? Math.round(mon.hp / st.hp * b.maxHp) : mon.hp;
    b.hp = U.clamp(b.hp, 0, b.maxHp);
    return b;
  }
  function syncHp(b) { if (b.side === 0) b.mon.hp = U.clamp(Math.round(b.hp), 0, Eng.maxHp(b.mon)); }

  // ---------- 描画 ----------
  function slotEl(b) {
    const sp = DB.mon(b.mon.sp);
    const plate = h('div', { class: 'plate' },
      h('div', { class: 'pname' }, h('span', { class: 'nm' }, sp.name, b.mon.shiny ? h('span', { class: 'shinymark', title: 'レアカラー' }, '★') : null), h('span', { class: 'lv' }, 'Lv' + b.mon.lv)),
      h('div', { class: 'ptypes' }, sp.types.map(t => UI.typeBadge(t, true)), h('span', { class: 'pst' }), b.mon.fileus ? h('span', { class: 'fbadge' }, 'FV') : null),
      UI.hpBar(b.hp, b.maxHp),
      b.side === 0 ? h('div', { class: 'hpnum' }, `${Math.ceil(b.hp)}/${b.maxHp}`) : null,
      UI.moveStrip(b.mon));
    const img = UI.monImg(b.mon, b.mult > 1 ? 192 : 128, 'bspr', b.side === 0, { back: b.side === 0 });
    const wrap = h('div', { class: 'spritewrap' }, h('div', { class: 'shadow' }), img, h('div', { class: 'mvlabel' }));
    const el = h('div', { class: 'bslot s' + b.slot + (b.side === 0 ? ' mine' : ' foe') + (sp.legendary ? ' legend' : '') }, b.side === 1 ? [plate, wrap] : [wrap, plate]);
    el.addEventListener('mouseenter', () => showTip(b, el));
    el.addEventListener('click', () => { hideTip(); Screens.monDetailPopup(b.mon, b.side === 1); });
    el.addEventListener('mouseleave', hideTip);
    b.el = el; b.img = img; b.plate = plate;
    refresh(b);
    return el;
  }
  // ---------- バトルログ ----------
  function addLog(t) {
    if (!S || !S.log || !t) return;
    const last = S.log[S.log.length - 1];
    if (last && last.t === t && last.n === S.turn) return;
    S.log.push({ n: S.turn, t });
    if (S.log.length > 400) S.log.splice(0, S.log.length - 400);
  }
  function showLog() {
    if (!S || !S.log) return;
    hideTip();
    const list = h('div', { class: 'blog' });
    let cur = null;
    if (!S.log.length) list.appendChild(h('p', { class: 'muted' }, 'まだ なにも おきていない'));
    for (const e of S.log) {
      if (e.n !== cur) { cur = e.n; list.appendChild(h('div', { class: 'blog-turn' }, e.n ? `ターン ${e.n}` : 'はじまり')); }
      list.appendChild(h('div', { class: 'blog-line' }, e.t));
    }
    const m = UI.modal(list, { title: 'バトルログ', closable: true, cls: 'wide blogm' });
    requestAnimationFrame(() => { m.body.scrollTop = m.body.scrollHeight; });
  }
  let tipEl = null;
  function showTip(b, el) {
    hideTip();
    const sp = DB.mon(b.mon.sp);
    const st = Eng.stats(b.mon);
    const stg = k => b.stages[k] ? ` (${b.stages[k] > 0 ? '+' : ''}${b.stages[k]})` : '';
    tipEl = h('div', { class: 'btip' + (b.side === 1 ? ' foe' : '') },
      h('div', { class: 'tt' }, sp.name, ' Lv', b.mon.lv),
      h('div', { class: 'ts' }, `こうげき ${st.atk}${stg('atk')}  ぼうぎょ ${st.def}${stg('def')}  すばやさ ${st.spd}${stg('spd')}`),
      b.mon.held ? h('div', { class: 'ts' }, 'もちもの: ', DB.item(b.mon.held).name) : null,
      h('div', { class: 'tmoves' }, b.mon.moves.map((id, i) => { const m = DB.move(id); return h('div', { class: m.kind === 'miss' ? 'miss' : '' }, h('b', null, i + 1), ' ', m.name, m.power ? ` (${m.power})` : '', m.kind !== 'miss' ? h('i', { style: { background: DB.type(m.type).color } }) : null); })));
    S.root.appendChild(tipEl);
    const r = el.getBoundingClientRect(), rr = S.root.getBoundingClientRect();
    const sc = UI.scale || 1;
    let x = (r.left - rr.left) / sc + r.width / sc / 2 - 130;
    let y = b.side === 1 ? (r.bottom - rr.top) / sc - 10 : (r.top - rr.top) / sc - 200;
    tipEl.style.left = U.clamp(x, 4, UI.W - 264) + 'px'; tipEl.style.top = U.clamp(y, 4, UI.H - 210) + 'px';
  }
  function hideTip() { if (tipEl) { tipEl.remove(); tipEl = null; } }

  function refresh(b) {
    if (!b.el) return;
    UI.setHp(b.plate.querySelector('.hpbar'), b.hp, b.maxHp);
    const n = b.plate.querySelector('.hpnum');
    if (n) { const nv = Math.max(0, Math.ceil(b.hp)); const ov = b._shownHp ?? nv; b._shownHp = nv; if (ov !== nv) UI.countTo(n, ov, nv, 450 / (Settings.v.battleSpeed || 1), v => `${v}/${b.maxHp}`); else n.textContent = `${nv}/${b.maxHp}`; }
    const st = b.plate.querySelector('.pst'); st.innerHTML = ''; if (b.mon.status) st.appendChild(UI.statusBadge(b.mon.status));
    const stg = Object.entries(b.stages).filter(([k, v]) => v);
    stg.forEach(([k, v]) => st.appendChild(h('span', { class: 'stg ' + (v > 0 ? 'up' : 'dn') }, { atk: 'A', def: 'B', spd: 'S' }[k] + (v > 0 ? '+' : '') + v)));
    b.el.classList.toggle('fainted', b.hp <= 0);
  }
  // 復活：たおれた ときの アニメ（灰色・とうめい）を 確実に 消して 描きなおす
  // （ブラウザに よっては クラスを はずしても アニメの さいごの すがたが のこることがある）
  function revived(b) {
    b.fainting = false;
    b.el.classList.remove('fainting', 'fainted');
    for (const el of [b.img, b.plate]) {
      if (!el) continue;
      try { (el.getAnimations ? el.getAnimations() : []).forEach(a => a.cancel()); } catch (e) { }
      el.style.animation = 'none'; el.style.filter = ''; el.style.opacity = '';
      void el.offsetWidth;
      el.style.animation = '';
    }
    b.el.classList.remove('revive'); void b.el.offsetWidth; b.el.classList.add('revive');
    setTimeout(() => b.el && b.el.classList.remove('revive'), 900);
    refresh(b);
  }
  function highlightRoll(side, n) {
    field(side).forEach(b => {
      const strip = b.plate.querySelector('.mstrip');
      strip.replaceWith(UI.moveStrip(b.mon, n));
      const lab = b.el.querySelector('.mvlabel');
      if (n && alive(b)) { const mv = DB.move(b.mon.moves[n - 1]); lab.textContent = mv.name; lab.className = 'mvlabel show' + (mv.kind === 'miss' ? ' miss' : ''); lab.style.background = mv.kind === 'miss' ? '' : DB.type(mv.type).color; }
      else { lab.className = 'mvlabel'; }
    });
  }
  function popup(b, text, cls) {
    if (!Settings.v.damageNum && /^\d/.test(text)) return;
    const p = h('div', { class: 'popup ' + (cls || '') }, text);
    b.el.querySelector('.spritewrap').appendChild(p);
    setTimeout(() => p.remove(), 1100 / (Settings.v.battleSpeed || 1) + 200);
  }
  async function msg(t, wait = 650) {
    S.msgEl.textContent = t;
    addLog(t);
    S.msgEl.classList.remove('pop'); void S.msgEl.offsetWidth; S.msgEl.classList.add('pop');
    await UI.bsleep(wait);
  }
  async function anim(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    el.style.animationDuration = (ms / (Settings.v.battleSpeed || 1)) + 'ms';
    await UI.bsleep(ms);
    el.classList.remove(cls); el.style.animationDuration = '';
  }

  // ---------- 先攻判定 ----------
  function speedSum(side) {
    return field(side).filter(alive).reduce((s, b) => {
      let v = Eng.stats(b.mon).spd * Eng.stageMult(b.stages.spd);
      if (b.mon.status === 'paralyze') v *= .5;
      return s + v;
    }, 0);
  }
  function playerFirst() {
    const pf = Eng.hasEff(S.pEff, 'firstStrike'), ef = Eng.hasEff(S.eEff, 'firstStrike');
    if (pf && !ef) return true; if (ef && !pf) return false;
    const a = speedSum(0), b = speedSum(1);
    if (a === b) return Math.random() < .5;
    return a > b;
  }
  function updateInit() {
    const a = Math.round(speedSum(0)), b = Math.round(speedSum(1));
    const first = S.firstCache = playerFirst();
    S.initEl.innerHTML = '';
    S.initEl.append(h('span', { class: first ? 'me on' : 'me' }, `あなた ${a}`), h('span', { class: 'vs' }, first ? '◀ 先攻' : '先攻 ▶'), h('span', { class: !first ? 'en on' : 'en' }, `${b} あいて`));
  }

  // ---------- サイコロ ----------
  async function rollDie(el, fixed) {
    Sound.se('dice');
    el.classList.add('rolling');
    const spins = 8;
    for (let i = 0; i < spins; i++) {
      el.replaceChildren(...UI.dieFace(U.ri(1, 6)).childNodes);
      await UI.bsleep(55);
    }
    const fx = window.DBG && (el === S.pDie ? window.DBG.pDice : el === S.eDie ? window.DBG.eDice : 0);
    const n = fixed || fx || U.ri(1, 6);
    el.replaceChildren(...UI.dieFace(n).childNodes);
    el.classList.toggle('one', n === 1);
    el.classList.remove('rolling');
    el.classList.add('landed'); setTimeout(() => el.classList.remove('landed'), 600);
    const box = el.closest('.dieBox'); if (box) { box.classList.remove('lit'); void box.offsetWidth; box.classList.add('lit'); }
    Sound.se('diceLand');
    el.dataset.n = n;
    return n;
  }

  // ---------- 行動 ----------
  function pickTargets(b, tgt, foeSide) {
    const foes = field(foeSide).filter(alive);
    if (!foes.length) return [];
    if (tgt === 'all') return foes;
    if (tgt === 'lowest') return [foes.slice().sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp)[0]];
    if (tgt === 'random') return [U.pick(foes)];
    const f = foes.find(x => x.slot === b.slot); if (f) return [f];
    const adj = foes.filter(x => Math.abs(x.slot - b.slot) === 1); if (adj.length) return [U.pick(adj)];
    return [foes.slice().sort((x, y) => Math.abs(x.slot - b.slot) - Math.abs(y.slot - b.slot))[0]];
  }
  function statusImmune(t, status) {
    const ty = typesOf(t);
    if (status === 'burn' && ty.includes('fire')) return true;
    if (status === 'freeze' && ty.includes('ice')) return true;
    if (status === 'poison' && (ty.includes('poison') || ty.includes('steel'))) return true;
    if (status === 'paralyze' && ty.includes('electric')) return true;
    for (const e of sideEff(t.side)) if (e.k === 'statusImmune' && (e.statuses || []).includes(status)) return true;
    return false;
  }
  async function tryStatus(t, status, chance, silent) {
    if (!alive(t) || t.mon.status || statusImmune(t, status)) return false;
    if (Math.random() >= chance) return false;
    t.mon.status = status;
    if (status === 'sleep') t.mon.sleepT = U.ri(1, 3);
    refresh(t);
    popup(t, Eng.STATUS_JP[status], 'st');
    Sound.se('debuff');
    await msg(`${nameOf(t)}は ${Eng.STATUS_JP[status]}に なった！`, 550);
    return true;
  }
  async function changeStage(t, stats) {
    for (const k in stats) {
      const n = stats[k];
      const before = t.stages[k];
      t.stages[k] = U.clamp(before + n, -6, 6);
      const d = t.stages[k] - before;
      refresh(t);
      if (d === 0) { await msg(`${nameOf(t)}の ${Eng.STAT_JP[k]}は もう ${n > 0 ? 'あがらない' : 'さがらない'}！`, 450); continue; }
      Sound.se(d > 0 ? 'buff' : 'debuff');
      popup(t, `${Eng.STAT_JP[k]}${d > 0 ? '↑' : '↓'}`, d > 0 ? 'up' : 'dn');
      await msg(`${nameOf(t)}の ${Eng.STAT_JP[k]}が ${Math.abs(d) >= 2 ? 'ぐーんと ' : ''}${d > 0 ? 'あがった' : 'さがった'}！`, 450);
    }
  }
  async function heal(t, amt) {
    if (!alive(t)) return;
    const before = t.hp;
    t.hp = Math.min(t.maxHp, t.hp + amt);
    syncHp(t); refresh(t);
    const d = Math.round(t.hp - before);
    if (d > 0) popup(t, '+' + d, 'heal');
  }

  function calcDamage(b, t, mv, ctx = {}) {
    const us = Eng.stats(b.mon), ts = Eng.stats(t.mon);
    const A = us.atk * Eng.stageMult(b.stages.atk) * (b.mon.status === 'burn' ? .75 : 1);
    const D = ts.def * Eng.stageMult(t.stages.def);
    const L = b.mon.lv;
    let pw = mv.power || 0;
    if (mv.diceScale) pw += (ctx.roll || 1) * mv.diceScale;
    if (mv.lowHpBoost && b.hp <= b.maxHp / 3) pw *= 2;
    if (mv.statusBoost && t.mon.status) pw *= 2;
    const base = Math.floor((2 * L / 5 + 2) * pw * A / Math.max(1, D) / (DB.bal.damageDiv || 42)) + 1;
    const eff = DB.eff(mv.type, typesOf(t));
    const stab = typesOf(b).includes(mv.type) ? 1.5 : 1;
    const se = sideEff(b.side), te = sideEff(t.side), he = heldEff(b);
    let pm = Eng.sumEff(se, 'typePower', 'mult', 1, 'mul', e => e.type === mv.type) * Eng.sumEff(se, 'allPower', 'mult', 1);
    if (he.typePower && he.typePower.type === mv.type) pm *= he.typePower.mult;
    if (he.allPower) pm *= he.allPower;
    const dt = Eng.sumEff(te, 'damageTaken', 'mult', 1);
    const critN = Eng.sumEff(se, 'critUp', 'n', 0, 'add') + (he.critUp || 0) + (mv.crit ? 2 : 0);
    const crit = Math.random() < (DB.bal.critBase || .0625) * (1 + critN);
    const rnd = .85 + Math.random() * .15;
    let dmg = base * stab * eff * pm * dt * rnd * (crit ? 1.5 : 1);
    if (mv.fixedLevel) dmg = L * (crit ? 1.5 : 1);
    dmg = eff === 0 ? 0 : Math.max(1, Math.floor(dmg));
    if (window.DBG && eff !== 0) { if (god(t)) dmg = 0; else if (window.DBG.ohko && t.side === 1) dmg = Math.max(dmg, Math.ceil(t.hp)); else if (window.DBG.dmgMult) dmg = Math.max(1, Math.floor(dmg * window.DBG.dmgMult)); }
    return { dmg, eff, crit };
  }

  async function hitOne(b, t, mv, ctx = {}) {
    const { dmg, eff, crit } = calcDamage(b, t, mv, ctx);
    if (eff === 0) { popup(t, 'むこう', 'weak'); await msg(`${nameOf(t)}には こうかが ないようだ…`, 550); return 0; }
    let d = dmg;
    if (d >= t.hp) {
      const he = heldEff(t);
      if (he.sash && !t.sashUsed && t.hp >= t.maxHp) { t.sashUsed = true; d = t.hp - 1; S.pendingMsgs.push(`${nameOf(t)}は ${DB.item(t.mon.held).name}で もちこたえた！`); }
      else {
        const ch = Eng.sumEff(sideEff(t.side), 'endure', 'chance', 0, 'add');
        if (ch > 0 && Math.random() < ch) { d = t.hp - 1; S.pendingMsgs.push(`${nameOf(t)}は ふしぎなちからで もちこたえた！`); }
      }
    }
    t.hp = Math.max(0, t.hp - d); syncHp(t);
    Sound.se(eff > 1 ? 'super' : eff < 1 ? 'weak' : 'hit');
    anim(t.img, t.side === 0 ? 'knock-down' : 'knock-up', 420);
    if (eff > 1) UI.banner('よくきいた！', 'super'); else if (eff < 1) UI.banner('いまいち…', 'weak');
    if (crit) UI.banner('クリティカル！', 'crit');
    await UI.bsleep(eff > 1 || crit ? 90 : 45);
    if (eff > 1 || crit) UI.shake(S.root);
    popup(t, String(d), (eff > 1 ? 'super' : eff < 1 ? 'weak' : '') + (crit ? ' crit' : ''));
    refresh(t);
    await UI.bsleep(ctx.quick ? 120 : 300);
    if (crit) await msg('クリティカルヒット！', 450);
    if (eff > 1) await msg('よく きいている！', 500); else if (eff < 1) await msg('あまり きいていない…', 500);
    while (S.pendingMsgs.length) await msg(S.pendingMsgs.shift(), 500);
    return d;
  }

  async function act(b, n, extraLabel) {
    if (!alive(b)) return;
    const m = b.mon;
    // 状態異常チェック
    if (m.status === 'sleep') {
      if ((m.sleepT || 0) > 0) { m.sleepT--; popup(b, 'Zzz', 'st'); await msg(`${nameOf(b)}は ぐうぐう ねむっている…`, 550); return; }
      m.status = null; refresh(b); await msg(`${nameOf(b)}は めを さました！`, 450);
    }
    if (m.status === 'freeze') {
      if (Math.random() < .3) { m.status = null; refresh(b); await msg(`${nameOf(b)}の こおりが とけた！`, 450); }
      else { await msg(`${nameOf(b)}は こおって うごけない！`, 550); return; }
    }
    if (m.status === 'paralyze' && Math.random() < .25) { await msg(`${nameOf(b)}は からだが しびれて うごけない！`, 550); return; }
    let mv = DB.move(m.moves[n - 1]);
    if (mv.kind === 'miss') {
      const ch = Math.max(Eng.sumEff(sideEff(b.side), 'missReroll', 'chance', 0, 'add'), heldEff(b).missDodge || 0);
      const others = m.moves.filter(id => DB.move(id).kind !== 'miss');
      if (others.length && Math.random() < ch) {
        mv = DB.move(U.pick(others));
        await msg(`${nameOf(b)}は ミスを ふみとどまった！`, 450);
      } else {
        Sound.se('miss'); popup(b, 'MISS', 'miss');
        await anim(b.img, 'wobble', 500);
        await msg(`${nameOf(b)}の ミス！ なにも おこらなかった…`, 500);
        return;
      }
    }
    const foeSide = 1 - b.side;
    await msg(`${extraLabel || ''}${nameOf(b)}の ${mv.name}！`, 380);
    const fxName = mv.fx || 'hit';
    const fxColor = DB.type(mv.type).color;
    const fxPlay = (targets, name = fxName, quick) => FX.play(name, b.img, targets.map(t => t.img), { color: fxColor, roll: n, spec: quick ? null : mv.fxs, moveName: mv.name, side: b.side, type: mv.type, kind: mv.kind, tier: mv.tier });
    if (mv.kind === 'attack') {
      let targets = pickTargets(b, mv.target, foeSide);
      if (!targets.length) return;
      if (mv.diceScale) await msg(`サイコロの 目 ${n}！ いりょく ${mv.power + n * mv.diceScale}！`, 400);
      anim(b.img, b.side === 0 ? 'lunge-up' : 'lunge-down', 260);
      await UI.bsleep(120);
      let total = 0;
      const hits = mv.hits ? U.ri(mv.hits[0], mv.hits[1]) : 1;
      let done = 0;
      const struck = new Set();
      for (let hi = 0; hi < hits; hi++) {
        if (hi > 0) {
          if (mv.target === 'random') targets = pickTargets(b, 'random', foeSide);
          else targets = targets.filter(alive);
          if (!targets.length) targets = pickTargets(b, mv.target === 'all' ? 'all' : 'front', foeSide);
          if (!targets.length) break;
        }
        await fxPlay(targets, hi > 0 ? 'multi' : fxName, hi > 0);
        for (const t of targets) {
          if (!alive(t)) continue;
          const d = await hitOne(b, t, mv, { roll: n, quick: hits > 1 });
          total += d; struck.add(t);
          if (d > 0 && alive(t)) {
            if (mv.status) await tryStatus(t, mv.status, mv.chance || 0);
            if (mv.targetDebuff && Math.random() < (mv.targetDebuff.chance || 1)) await changeStage(t, { [mv.targetDebuff.stat]: mv.targetDebuff.n });
            for (const e of sideEff(b.side)) if (e.k === 'inflictOnHit') await tryStatus(t, e.status, e.chance);
          }
          if (t.hp <= 0) await faint(t);
        }
        done++;
        if (!field(foeSide).some(alive)) break;
      }
      if (hits > 1) await msg(`${done}かい あたった！`, 450);
      if (mv.drain && total > 0 && alive(b)) { await heal(b, Math.max(1, Math.floor(total * mv.drain))); await msg(`${nameOf(b)}は たいりょくを すいとった！`, 400); }
      if (mv.recoil && total > 0 && alive(b)) {
        const rc = dm(b, Math.max(1, Math.floor(total * mv.recoil)));
        b.hp = Math.max(0, b.hp - rc); syncHp(b); refresh(b); popup(b, String(rc), 'weak');
        await msg(`${nameOf(b)}は はんどうで ダメージを うけた！`, 450);
        if (b.hp <= 0) await faint(b);
      }
      if (mv.selfStats && alive(b)) await changeStage(b, mv.selfStats);
    } else if (mv.kind === 'buff') {
      const ts = mv.target === 'allies' ? field(b.side).filter(alive) : [b];
      anim(b.img, 'pulse', 350); await fxPlay(ts);
      for (const t of ts) await changeStage(t, mv.stats || {});
    } else if (mv.kind === 'debuff') {
      const ts = mv.target === 'all' ? field(foeSide).filter(alive) : pickTargets(b, 'front', foeSide);
      anim(b.img, 'pulse', 300); await fxPlay(ts);
      for (const t of ts) await changeStage(t, mv.stats || {});
    } else if (mv.kind === 'heal') {
      let ts = mv.target === 'allies' ? field(b.side).filter(alive) : [b];
      if (mv.target === 'lowestAlly') ts = [field(b.side).filter(alive).sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp)[0]];
      Sound.se('heal'); await fxPlay(ts);
      for (const t of ts) await heal(t, Math.floor(t.maxHp * (mv.pct || .3)));
      await msg(mv.target === 'allies' ? 'みかたの たいりょくが かいふくした！' : `${nameOf(ts[0])}の たいりょくが かいふくした！`, 450);
    } else if (mv.kind === 'cleanse') {
      const ts = field(b.side).filter(alive);
      Sound.se('heal'); await fxPlay(ts);
      for (const t of ts) { if (t.mon.status) t.mon.status = null; t.mon.sleepT = 0; for (const k in t.stages) if (t.stages[k] < 0) t.stages[k] = 0; refresh(t); }
      await msg('みかたの じょうたいが きれいに なった！', 450);
    } else if (mv.kind === 'revive') {
      // 条件つきで たおれた みかたを 復活させる
      const fallen = b.side === 0 ? field(0).filter(x => x.hp <= 0) : S.slots[1].filter(x => x && x.gone && x.hp <= 0);
      const others = field(b.side).filter(x => x !== b && alive(x));
      let why = fallen.length ? '' : 'たおれた みかたが いない';
      if (!why && mv.cond === 'give' && b.hp < b.maxHp / 2) why = 'HPが はんぶん いじょう ないと つかえない';
      if (!why && mv.cond === 'turn' && S.turn < 5) why = 'ターン5に なるまで ちからが たまらない';
      if (!why && mv.cond === 'last' && others.length) why = 'まだ たたかえる なかまが いる';
      if (why) { popup(b, 'しっぱい', 'miss'); await anim(b.img, 'wobble', 400); await msg(`しかし うまく いかなかった…（${why}）`, 650); return; }
      anim(b.img, 'pulse', 350);
      if (mv.cond === 'give') {
        const c = dm(b, Math.max(1, Math.floor(b.maxHp / 4)));
        b.hp = Math.max(1, b.hp - c); syncHp(b); refresh(b); popup(b, String(c), 'weak');
        await msg(`${nameOf(b)}は じぶんの いのちを わけあたえた！`, 450);
      }
      const targets = mv.reviveAll ? fallen : [fallen.slice().sort((x, y) => y.mon.lv - x.mon.lv)[0]];
      Sound.se('heal'); await fxPlay(targets);
      for (const t of targets) {
        if (t.side === 1) { t.gone = false; t.el.classList.remove('gone'); const i = S.defeated.indexOf(t.mon); if (i >= 0) S.defeated.splice(i, 1); }
        t.hp = Math.max(1, Math.floor(t.maxHp * Math.min(1, mv.revPct || .3))); syncHp(t);
        t.stages = { atk: 0, def: 0, spd: 0 };
        if (mv.cure) { t.mon.status = null; t.mon.sleepT = 0; }
        if (t.side === 0) delete t.mon.ftn;
        revived(t); popup(t, 'ふっかつ', 'heal'); Sound.se('levelup');
        await msg(`${nameOf(t)}が ふっかつ した！`, 550);
      }
      if (mv.cond === 'sacrifice') {
        await msg(`${nameOf(b)}は ちからを つかいはたした…`, 450);
        b.hp = 0; syncHp(b); refresh(b); await faint(b);
      }
    } else if (mv.kind === 'inflict') {
      const ts = mv.target === 'all' ? field(foeSide).filter(alive) : pickTargets(b, 'front', foeSide);
      anim(b.img, 'pulse', 300);
      await FX.play('status', b.img, ts.map(t => t.img), { color: Eng.STATUS_COL[mv.status] || fxColor, spec: mv.fxs, moveName: mv.name, side: b.side, type: mv.type, kind: mv.kind, tier: mv.tier });
      let any = false;
      for (const t of ts) any = (await tryStatus(t, mv.status, mv.chance || 1)) || any;
      if (!any) await msg('しかし うまく きまらなかった！', 450);
    }
    // へんかアーツの追加効果
    if (mv.kind !== 'attack' && alive(b)) {
      if (mv.healPct && b.hp < b.maxHp) { await heal(b, Math.max(1, Math.floor(b.maxHp * mv.healPct))); await msg(`${nameOf(b)}の たいりょくが すこし かいふくした！`, 400); }
      if (mv.selfStats) await changeStage(b, mv.selfStats);
    }
  }

  async function faint(t) {
    if (t.fainting) return; t.fainting = true;
    Sound.se('faint');
    t.el.classList.add('fainting');
    FX.play('mist', t.img, [t.img], { spec: { car: 'mist', c: ['#d8d0c0', '#ffffff', '#b8b0a0'], n: 2, sz: 8, imp: [], shk: 0, fl: 0 } });
    await UI.bsleep(450);
    refresh(t);
    await msg(`${nameOf(t)}は たおれた！`, 550);
    t.fainting = false;
    if (t.side === 0) t.mon.ftn = S.turn; // たおれた ターン（経験値の けいさんに つかう）
    if (t.side === 1) {
      S.defeated.push(t.mon);
      t.gone = true;
      t.el.classList.add('gone');
      // 控えを出す
      if (S.bench.length) {
        const mon = S.bench.shift();
        const nb = mkBattler(mon, 1, t.slot, S.hpMult);
        nb.enteredTurn = S.turn;
        applyStartStages(nb, 1);
        S.slots[1][t.slot] = nb;
        const el = slotEl(nb);
        el.classList.add('enter'); setTimeout(() => el.classList.remove('enter'), 600);
        t.el.replaceWith(el);
        refreshBench();
        await msg(`${S.trainer.name}は ${DB.mon(mon.sp).name}を くりだした！`, 600);
      }
    }
  }
  function applyStartStages(b, side) {
    for (const e of sideEff(side)) if (e.k === 'startStage') b.stages[e.stat] = U.clamp(b.stages[e.stat] + e.n, -6, 6);
    for (const e of sideEff(1 - side)) if (e.k === 'enemyStartStage') b.stages[e.stat] = U.clamp(b.stages[e.stat] + e.n, -6, 6);
  }
  function refreshBench() {
    if (!S.benchEl) return;
    S.benchEl.innerHTML = '';
    const total = S.enemyAll.length;
    const down = S.defeated.length + S.caught.length;
    for (let i = 0; i < total; i++) S.benchEl.appendChild(h('span', { class: 'ball' + (i < total - down ? '' : ' down') }));
  }

  function checkEnd() {
    const eAlive = field(1).some(alive) || S.bench.length;
    const pAlive = field(0).some(alive);
    if (!eAlive) return 'win';
    if (!pAlive) return 'lose';
    return null;
  }

  async function endOfTurn() {
    for (const side of [0, 1]) for (const b of field(side)) {
      if (!alive(b)) continue;
      const s = b.mon.status;
      if (s === 'poison' || s === 'burn') {
        const d = dm(b, Math.max(1, Math.floor(b.maxHp / (s === 'poison' ? 8 : 16))));
        b.hp = Math.max(0, b.hp - d); syncHp(b); refresh(b); popup(b, String(d), 'st');
        anim(b.img, 'hit', 300);
        await msg(`${nameOf(b)}は ${Eng.STATUS_JP[s]}の ダメージを うけた！`, 450);
        if (b.hp <= 0) { await faint(b); continue; }
      }
      const he = heldEff(b);
      if (he.selfDmg) { const d = dm(b, Math.max(1, Math.floor(b.maxHp * he.selfDmg))); b.hp = Math.max(0, b.hp - d); syncHp(b); refresh(b); popup(b, String(d), 'weak'); if (b.hp <= 0) { await faint(b); continue; } }
      let hp = Eng.sumEff(sideEff(side), 'turnHeal', 'pct', 0, 'add') + (he.turnHeal || 0);
      if (hp > 0 && b.hp < b.maxHp) await heal(b, Math.max(1, Math.floor(b.maxHp * hp)));
    }
    // 長期戦：10ターン目から毎ターン 全員が最大HPの10%（以後1ターンごとに+5%）のダメージ
    if (S.turn >= 10) {
      const pct = .10 + .05 * (S.turn - 10);
      Sound.se('weak');
      await msg(`ながびく たたかいで みんな つかれている！（HP -${Math.round(pct * 100)}%）`, 600);
      const hitList = [];
      for (const side of [0, 1]) for (const b of field(side)) {
        if (!alive(b)) continue;
        hitList.push(b);
        const d = dm(b, Math.max(1, Math.floor(b.maxHp * pct)));
        b.hp = Math.max(0, b.hp - d); syncHp(b); refresh(b); popup(b, String(d), 'st'); anim(b.img, 'hit', 300);
      }
      await UI.bsleep(350);
      for (const b of hitList) if (b.hp <= 0) await faint(b);
    }
    S.turn++;
    S.turnEl.textContent = `ターン ${S.turn}`;
    S.turnEl.classList.toggle('late', S.turn >= 10);
    S.turnEl.classList.remove('bump'); void S.turnEl.offsetWidth; S.turnEl.classList.add('bump');
  }

  // ---------- コマンド ----------
  function setCmd(buttons) {
    S.cmdEl.innerHTML = '';
    return new Promise(resolve => {
      S.cmdResolve = v => { S.cmdEl.innerHTML = ''; resolve(v); };
      buttons.forEach(bt => {
        if (!bt) return;
        S.cmdEl.appendChild(h('button', { class: 'btn ' + (bt.cls || ''), disabled: bt.disabled, onclick: () => { S.cmdEl.innerHTML = ''; resolve(bt.value); } }, bt.label, bt.sub ? h('small', null, bt.sub) : null));
      });
    });
  }

  async function playerRoll() {
    let fixed = null;
    const canChoose = S.chooseLeft > 0 || S.itemChoose;
    if (canChoose) {
      const v = await UI.choose('サイコロの目を えらびますか？', [1, 2, 3, 4, 5, 6].map(n => ({ label: String(n), value: n })).concat([{ label: 'ふつうに ふる', value: 0, cls: 'cancel' }]), { grid: true });
      if (v) { fixed = v; if (S.itemChoose) S.itemChoose = false; else S.chooseLeft--; }
    }
    let n = await rollDie(S.pDie, fixed);
    highlightRoll(0, n);
    while (!fixed && (S.rerollLeft > 0 || S.itemReroll)) {
      const v = await setCmd([{ label: `${n} で いく！`, value: 'ok', cls: 'primary' }, { label: 'ふりなおす', sub: S.itemReroll ? 'どうぐ' : `のこり${S.rerollLeft}`, value: 're' }]);
      if (v !== 're') break;
      if (S.itemReroll) S.itemReroll = false; else S.rerollLeft--;
      n = await rollDie(S.pDie); highlightRoll(0, n);
    }
    return n;
  }

  async function runSides(pRoll, eRoll) {
    const first = playerFirst();
    const order = first ? [0, 1] : [1, 0];
    for (const side of order) {
      const roll = side === 0 ? pRoll : eRoll;
      if (roll == null) continue;
      const actors = field(side).slice().sort((a, b) => a.slot - b.slot);
      for (const b of actors) {
        if (!alive(b) || b.enteredTurn === S.turn) continue;
        if (S.slots[b.side][b.slot] !== b) continue;
        b.el.classList.add('acting');
        for (let a = 0; a < (b.actions || 1); a++) {
          let n = roll, label = '';
          if (a > 0) { n = await rollDie(S.eDie); highlightRoll(1, n); label = 'れんぞくこうどう！ '; }
          await act(b, n, label);
          if (checkEnd()) { b.el.classList.remove('acting'); return; }
        }
        b.el.classList.remove('acting');
      }
    }
  }

  async function useItemMenu() {
    const run = Game.run;
    const ids = Object.keys(run.bag).filter(id => run.bag[id] > 0 && DB.item(id) && ['heal', 'status', 'battle'].includes(DB.item(id).cat));
    if (!ids.length) { UI.toast('つかえる どうぐが ない'); return false; }
    const id = await UI.choose('どうぐを えらぶ', ids.map(id => { const it = DB.item(id); return { label: `${it.name} ×${run.bag[id]}`, desc: it.desc, value: id }; }), { cancel: 'もどる', cls: 'wide' });
    if (!id) return false;
    const it = DB.item(id), e = it.effect;
    const hm = Eng.sumEff(S.pEff, 'healItemMult', 'mult', 1);
    if (it.cat === 'battle') {
      if (e.stats) { for (const b of field(0).filter(alive)) await changeStage(b, e.stats); }
      if (e.foeStats) { for (const b of field(1).filter(alive)) await changeStage(b, e.foeStats); }
      if (e.chooseDice) { S.itemChoose = true; UI.toast('このターン サイコロの目を えらべる！'); }
      if (e.reroll) { S.itemReroll = true; UI.toast('このターン サイコロを ふりなおせる！'); }
    } else {
      const targets = field(0);
      const tid = e.all ? 1 : await UI.choose(`${it.name}を だれに つかう？`, targets.map(b => {
        const ok = e.revive ? b.hp <= 0 : (b.hp > 0 && ((e.pct && b.hp < b.maxHp) || (e.cure && (e.cure.includes(b.mon.status) || (e.clearDebuff && Object.values(b.stages).some(v => v < 0))))));
        return { label: `${DB.mon(b.mon.sp).name} Lv${b.mon.lv}  HP ${Math.ceil(b.hp)}/${b.maxHp}`, value: b.slot + 1, disabled: e.all ? false : !ok };
      }), { cancel: 'もどる' });
      if (!tid) return false;
      const tb = e.all ? null : field(0).find(b => b.slot === tid - 1);
      if (e.all) { for (const b of field(0).filter(alive)) await heal(b, Math.floor(b.maxHp * e.pct * hm)); }
      else if (e.revive) { tb.hp = Math.max(1, Math.floor(tb.maxHp * Math.min(1, e.revive * hm))); syncHp(tb); revived(tb); popup(tb, 'ふっかつ', 'heal'); }
      else if (e.pct) await heal(tb, Math.floor(tb.maxHp * e.pct * hm));
      if (tb && e.cure && e.cure.includes(tb.mon.status)) { tb.mon.status = null; refresh(tb); }
      if (tb && e.clearDebuff) { for (const k in tb.stages) if (tb.stages[k] < 0) tb.stages[k] = 0; refresh(tb); }
      Sound.se('heal');
    }
    run.bag[id]--; if (run.bag[id] <= 0) delete run.bag[id];
    await msg(`${it.name}を つかった！`, 500);
    return true;
  }

  // ---------- レアカラーのきらきら演出（アーツエフェクトOFFでも表示） ----------
  function shinyFx(b) {
    const wrap = b.img && b.img.parentElement; if (!wrap) return;
    const fx = h('div', { class: 'shinyfx' });
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2, r = 46 + Math.random() * 30;
      fx.appendChild(h('i', { style: { left: `calc(50% + ${Math.cos(a) * r}px)`, top: `calc(50% + ${Math.sin(a) * r * .7}px)`, animationDelay: (i % 4) * 90 + Math.random() * 60 + 'ms', '--s': (.6 + Math.random() * .8).toFixed(2) } }));
    }
    wrap.appendChild(fx);
    b.img.classList.remove('shinyflash'); void b.img.offsetWidth; b.img.classList.add('shinyflash');
    if (FX.sparkle) FX.sparkle(b.img);
    Sound.se('shiny');
    setTimeout(() => fx.remove(), 1700);
  }

  // ---------- 相手テイマーの道具 ----------
  function renderEBag() {
    if (!S.eBagEl) return;
    const n = Object.values(S.eBag).reduce((a, b) => a + b, 0);
    S.eBagEl.textContent = n ? `どうぐ ×${n}` : '';
  }
  function decideEnemyItem() {
    const bag = S.eBag, has = id => bag[id] > 0;
    const foes = field(1).filter(alive), mine = field(0).filter(alive);
    if (!foes.length) return null;
    const style = Eng.TR_STYLE[S.trainer.type] || 'heal';
    // 回復：性格で使い始める HP が変わる（回復好きは早め、攻め好きはギリギリ）
    const th = { heal: .5, def: .4, trick: .35, spd: .3, atk: .28 }[style] + (Math.random() - .5) * .12;
    const low = foes.filter(b => b.hp / b.maxHp < th).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);
    if (low.length) {
      if (low.length >= 2 && has('potion_all')) return { id: 'potion_all' };
      for (const id of ['potion3', 'potion2', 'potion']) if (has(id)) return { id, t: low[0] };
    }
    // 状態異常の回復
    const sick = foes.find(b => b.mon.status);
    if (sick && has('fullheal') && Math.random() < .7) return { id: 'fullheal', t: sick };
    // 序盤はバフ・デバフ（タイミングは毎回ゆらぐ）
    const early = S.turn <= 1 + U.ri(0, 2);
    if (early && Math.random() < .75) {
      const buffs = ['xall', 'xatk', 'xdef', 'xspd'].filter(has);
      const debuffs = ['spray_atk', 'spray_def', 'spray_spd'].filter(has).filter(id => mine.some(b => b.stages[id.slice(6)] > -3));
      const prefDebuff = style === 'trick' ? .75 : .35;
      if (debuffs.length && (Math.random() < prefDebuff || !buffs.length)) return { id: U.pick(debuffs) };
      if (buffs.length) {
        const id = U.pick(buffs); const st = DB.item(id).effect.stats || {};
        if (foes.some(b => Object.keys(st).some(k => b.stages[k] < 3))) return { id };
      }
    }
    return null;
  }
  async function enemyItem() {
    if (!S.trainer || S.enemyItemTurn === S.turn) return;
    const d = decideEnemyItem();
    if (!d) return;
    S.enemyItemTurn = S.turn;
    const it = DB.item(d.id), e = it.effect;
    S.eBag[d.id]--; if (S.eBag[d.id] <= 0) delete S.eBag[d.id];
    renderEBag();
    const card = S.root.querySelector('.tcard');
    if (card) { card.classList.remove('useitem'); void card.offsetWidth; card.classList.add('useitem'); }
    Sound.se('itemget');
    await msg(`${S.trainer.name}は ${it.name}を つかった！`, 650);
    const hm = Eng.sumEff(S.eEff, 'healItemMult', 'mult', 1);
    if (e.all && e.pct) { for (const b of field(1).filter(alive)) await heal(b, Math.floor(b.maxHp * e.pct * hm)); Sound.se('heal'); }
    else if (e.pct && d.t) { await heal(d.t, Math.floor(d.t.maxHp * e.pct * hm)); Sound.se('heal'); await msg(`${nameOf(d.t)}の HPが かいふくした！`, 450); }
    if (e.cure && d.t) { if (e.cure.includes(d.t.mon.status)) { d.t.mon.status = null; refresh(d.t); await msg(`${nameOf(d.t)}は げんきに なった！`, 450); } if (e.clearDebuff) { for (const k in d.t.stages) if (d.t.stages[k] < 0) d.t.stages[k] = 0; refresh(d.t); } }
    if (e.stats) for (const b of field(1).filter(alive)) await changeStage(b, e.stats);
    if (e.foeStats) for (const b of field(0).filter(alive)) await changeStage(b, e.foeStats);
  }

  async function tryCatch() {
    const run = Game.run;
    const ids = Object.keys(run.bag).filter(id => run.bag[id] > 0 && DB.item(id) && DB.item(id).cat === 'dice');
    if (!ids.length) { UI.toast('ホカクダイスを もっていない！'); return null; }
    const foes = field(1).filter(alive);
    let target = foes[0];
    const id = await UI.choose('どのダイスを なげる？', ids.map(id => {
      const it = DB.item(id);
      const best = Math.max(...foes.map(t => Eng.catchChance({ sp: t.mon.sp, hp: t.hp, lv: t.mon.lv, status: t.mon.status }, t.maxHp, it, { turn: S.turn, catchMult: Eng.sumEff(S.pEff, 'catchMult', 'mult', 1) })));
      return { label: `${it.name} ×${run.bag[id]}`, desc: `${it.desc}（めやす ${Math.round(best * 100)}%）`, value: id };
    }), { cancel: 'もどる', cls: 'wide' });
    if (!id) return null;
    if (foes.length > 1) {
      const s = await UI.choose('どれを ねらう？', foes.map(t => ({ label: `${DB.mon(t.mon.sp).name} Lv${t.mon.lv}`, value: t.slot + 1 })), { cancel: 'もどる' });
      if (!s) return null;
      target = foes.find(t => t.slot === s - 1);
    }
    const it = DB.item(id);
    run.bag[id]--; if (run.bag[id] <= 0) delete run.bag[id];
    const chance = Eng.catchChance({ sp: target.mon.sp, hp: target.hp, lv: target.mon.lv, status: target.mon.status }, target.maxHp, it, { turn: S.turn, catchMult: Eng.sumEff(S.pEff, 'catchMult', 'mult', 1) });
    await msg(`${it.name}を なげた！`, 400);
    // 演出
    const dice = h('div', { class: 'throwdice' }, UI.dieFace(6, 'cap'));
    target.el.querySelector('.spritewrap').appendChild(dice);
    Sound.se('dice');
    await UI.bsleep(450);
    target.img.classList.add('sucked');
    await UI.bsleep(400);
    const p = Math.pow(chance, 1 / 3);
    let shakes = 0;
    for (let i = 0; i < 3; i++) {
      Sound.se('shake');
      dice.classList.remove('wob'); void dice.offsetWidth; dice.classList.add('wob');
      await UI.bsleep(650);
      if (Math.random() < p || (window.DBG && window.DBG.catchAll)) shakes++; else break;
    }
    if (shakes === 3) {
      Sound.se('catch');
      dice.classList.add('caught');
      await msg(`やった！ ${DB.mon(target.mon.sp).name}を つかまえた！`, 1000);
      target.gone = true;
      target.mon.hp = Math.max(1, Math.ceil(target.hp / target.mult));
      if (target.mult !== 1) target.mon.hp = Math.max(1, Math.ceil(Eng.maxHp(target.mon) * target.hp / target.maxHp));
      if (it.effect.heal) { target.mon.hp = Eng.maxHp(target.mon); target.mon.status = null; }
      if (it.effect.levelUp) { target.mon.lv = Math.min(100, target.mon.lv + it.effect.levelUp); target.mon.hp = Math.min(Eng.maxHp(target.mon), target.mon.hp + 5 * it.effect.levelUp); }
      target.mon.status = target.mon.status === 'sleep' || target.mon.status === 'freeze' ? null : target.mon.status;
      target.mon.sleepT = 0;
      S.caught.push(target.mon);
      target.el.classList.add('gone');
      refreshBench();
      return true;
    }
    dice.remove();
    target.img.classList.remove('sucked');
    Sound.se('cancel');
    await msg(['ああっ！ ダイスから でてしまった！', 'あと すこしで つかまえられたのに！', 'おしい！ もうすこしだった！'][Math.min(2, shakes)], 700);
    return false;
  }

  async function tryRun() {
    S.runTries = (S.runTries || 0) + 1;
    const ch = Math.min(1, S.runTries / 5); // 1回目 1/5、2回目 2/5 … 5回目で かならず にげられる
    if (Math.random() < ch || (window.DBG && window.DBG.runAll)) { await msg('うまく にげきれた！', 600); return true; }
    await msg('にげられない！', 600);
    return false;
  }

  // ---------- メインループ ----------
  async function start(cfg) {
    const run = Game.run;
    const hero = DB.heroMap[run.hero];
    S = {
      kind: cfg.kind, trainer: cfg.trainer || null, turn: 1, defeated: [], caught: [], pendingMsgs: [],
      pEff: Eng.effList(hero), eEff: (cfg.trainer && cfg.trainer.effects) || [],
      hpMult: cfg.hpMult || 1, slots: [[null, null, null], [null, null, null]], bench: [], enemyAll: cfg.enemies.slice(),
      rerollLeft: Eng.sumEff(Eng.effList(hero), 'reroll', 'n', 0, 'add'), chooseLeft: Eng.sumEff(Eng.effList(hero), 'chooseDice', 'n', 0, 'add'),
      itemChoose: false, itemReroll: false, log: (cfg.resume && Array.isArray(cfg.resume.log)) ? cfg.resume.log.slice(-400) : [],
      eBag: cfg.resume && cfg.resume.eBag ? cfg.resume.eBag : cfg.noItems ? {} : cfg.trainer ? (cfg.trainer.bag || Eng.genTrainerBag(cfg.trainer, cfg.bagRank || (cfg.kind === 'boss' ? (cfg.bossKind || 'gym') : 'common'), run.stage)) : {},
    };
    if (cfg.resume) {
      S.turn = cfg.resume.turn || 1; S.defeated = cfg.resume.defeated || []; S.caught = cfg.resume.caught || [];
      S.enemyAll = cfg.enemies.concat(S.defeated, S.caught);
    }
    // たおれた ターンの きろく（はじめから たおれていた ファイモンは 0）
    if (!cfg.resume) run.party.forEach(mon => { if (mon.hp <= 0) mon.ftn = 0; else delete mon.ftn; });
    // 配置
    run.party.forEach(mon => { const b = mkBattler(mon, 0, mon.slot ?? 0); S.slots[0][b.slot] = b; });
    const en = cfg.enemies.slice();
    const onField = en.splice(0, 3);
    S.bench = en;
    const layout = onField.length === 1 ? [1] : onField.length === 2 ? (Math.random() < .5 ? [0, 1] : [1, 2]) : [0, 1, 2];
    onField.forEach((mon, i) => { const b = mkBattler(mon, 1, layout[i], S.hpMult); if (cfg.actions) b.actions = cfg.actions; S.slots[1][b.slot] = b; });
    for (const b of field(0)) applyStartStages(b, 0);
    for (const b of field(1)) applyStartStages(b, 1);
    // ノート seen
    const dex = Save.dex(); dex.shiny = dex.shiny || {}; cfg.enemies.forEach(m => { dex.seen[m.sp] = 1; if (m.shiny) dex.shiny[m.sp] = 1; }); Save.saveDex(dex);

    // DOM
    const theme = DB.data.stages[run.stage - 1].theme;
    const root = h('div', { class: 'battle th-' + theme + (cfg.kind === 'legend' ? ' legendbg' : '') });
    S.root = root;
    const eRow = h('div', { class: 'brow foe' }), pRow = h('div', { class: 'brow mine' });
    for (let i = 0; i < 3; i++) {
      eRow.appendChild(S.slots[1][i] ? slotEl(S.slots[1][i]) : h('div', { class: 'bslot empty s' + i }));
      pRow.appendChild(S.slots[0][i] ? slotEl(S.slots[0][i]) : h('div', { class: 'bslot empty s' + i }));
    }
    S.pDie = UI.dieFace(1, 'pdie'); S.eDie = UI.dieFace(1, 'edie');
    S.initEl = h('div', { class: 'initbar' });
    S.turnEl = h('div', { class: 'turnlbl' }, 'ターン 1');
    const mid = h('div', { class: 'bmid' },
      h('div', { class: 'dieBox me' }, h('span', null, 'あなた'), S.pDie),
      h('div', { class: 'midinfo' }, S.turnEl, S.initEl),
      h('div', { class: 'dieBox en' }, S.eDie, h('span', null, 'あいて')));
    S.msgEl = h('div', { class: 'bmsg', title: 'タップで バトルログ', onclick: () => showLog() });
    S.cmdEl = h('div', { class: 'bcmd' });
    const top = [];
    if (S.trainer) {
      S.benchEl = h('div', { class: 'benchballs' });
      top.push(h('div', { class: 'tcard', onclick: () => Screens.personInfo(S.trainer, { teamHidden: S.enemyAll.length }) }, h('img', { src: S.trainer.portraitUrl }), h('div', null, h('small', null, S.trainer.title), h('b', null, S.trainer.name), S.benchEl, S.eBagEl = h('div', { class: 'ebag' })),
        S.trainer.ability ? h('div', { class: 'tabil', title: S.trainer.ability.desc }, '★', S.trainer.ability.name) : null));
    }
    const heroCard = h('div', { class: 'hcard', onclick: () => Screens.personInfo(hero, { hero: true, team: Game.run.party }) }, h('img', { src: Sprites.portraitURL(hero) }), h('div', null, h('b', null, hero.name), h('small', null, '★' + hero.ability.name)));
    root.append(h('div', { class: 'bfield' }, top, eRow, mid, pRow, heroCard), h('div', { class: 'bbottom' }, S.msgEl, S.cmdEl));
    root.classList.add('intro');
    UI.setScreen(root, 'scr-battle', 'battle');
    FX.attach(root.querySelector('.bfield'));
    refreshBench(); renderEBag();
    Sound.playBgm(cfg.bgm || 'battle');
    await UI.sleep(560);

    // ---------- 登場演出 ----------
    const fieldEl = root.querySelector('.bfield');
    const layer = h('div', { class: 'introlayer' });
    const heroImg = h('img', { class: 'ihero', src: Sprites.trainerURL(hero, true) });
    layer.appendChild(heroImg);
    let trImg = null;
    if (S.trainer) { trImg = h('img', { class: 'itrainer' + (Sprites.foeFlip(S.trainer) ? ' flipx' : ''), src: Sprites.foeURL(S.trainer) }); layer.appendChild(trImg); }
    fieldEl.appendChild(layer);
    const show = (b, cls) => { b.el.classList.add('shown', cls); Sound.cry && Sound.cry(DB.mon(b.mon.sp)); if (b.mon.shiny) setTimeout(() => shinyFx(b), cls === 'pop-in' ? 420 : 1000); };
    const names = side => field(side).map(b => DB.mon(b.mon.sp).name).join('と ');
    await UI.bsleep(450);
    if (cfg.kind === 'wild' || cfg.kind === 'legend') {
      field(1).forEach((b, i) => setTimeout(() => show(b, cfg.kind === 'legend' ? 'legend-in' : 'wild-in'), i * 160));
      if (cfg.kind === 'legend') { UI.flash('#fff'); UI.shake(fieldEl); }
      await UI.bsleep(900);
      if (cfg.kind === 'wild') await msg(`あっ！ のらの ${names(1)}が とびだしてきた！`, 900);
      if (field(1).some(b => b.mon.shiny)) await msg('…！？ きらきら ひかっている！ レアカラーだ！', 900);
      else await msg(`${names(1)}が たちはだかる！`, 1000);
    } else {
      await msg(`${S.trainer.title}の ${S.trainer.name}が しょうぶを しかけてきた！`, 900);
      trImg.classList.add('toss');
      for (const b of field(1)) { FX.toss(trImg, b.img); await UI.bsleep(170); }
      await UI.bsleep(300);
      field(1).forEach(b => show(b, 'pop-in'));
      trImg.classList.add('leave');
      await msg(`${S.trainer.name}は ${names(1)}を くりだした！`, 750);
    }
    await msg(`いってこい！ ${field(0).filter(alive).map(b => DB.mon(b.mon.sp).name).join('！ ')}！`, 300);
    heroImg.classList.add('toss');
    for (const b of field(0)) { FX.toss(heroImg, b.img); await UI.bsleep(150); }
    await UI.bsleep(320);
    field(0).forEach(b => show(b, 'pop-in'));
    heroImg.classList.add('leave');
    await UI.bsleep(600);
    root.classList.remove('intro');
    layer.remove();
    if (S.pEff.some(e => e.k === 'startStage' || e.k === 'enemyStartStage')) await msg(`${hero.name}の スキル「${hero.ability.name}」が はつどう！`, 600);
    if (S.eEff.some(e => e.k === 'startStage' || e.k === 'enemyStartStage')) await msg(`${S.trainer.name}の スキル「${S.trainer.ability.name}」が はつどう！`, 600);
    [...field(0), ...field(1)].forEach(refresh);

    // 戦闘の状態を保存（ターンの区切りごと）
    const persist = () => {
      const run = Game.run; if (!run || !run.battle) return;
      const remain = [];
      for (const b of field(1)) {
        if (!alive(b)) continue;
        const st = Eng.stats(b.mon).hp;
        b.mon.hp = Math.max(1, Math.round(b.hp / b.maxHp * st));
        remain.push(b.mon);
      }
      run.battle.state = { turn: S.turn, enemies: remain.concat(S.bench), defeated: S.defeated, caught: S.caught, eBag: S.eBag, log: S.log.slice(-200) };
      field(0).forEach(syncHp);
      Game.save();
    };
    S.turnEl.textContent = `ターン ${S.turn}`;
    persist();
    let result = null;
    let itemUsed = false;
    while (!result) {
      updateInit();
      highlightRoll(0, 0); highlightRoll(1, 0);
      S.msgEl.textContent = 'どうする？';
      const canCatch = cfg.canCatch;
      const v = await setCmd([
        { label: '🎲 サイコロを ふる', value: 'roll', cls: 'primary big' },
        { label: 'どうぐ', value: 'item', disabled: itemUsed || cfg.noItems, sub: cfg.noItems ? 'とうでは つかえない' : itemUsed ? 'このターンは つかった' : '1ターン1かい' },
        canCatch ? { label: 'ホカクダイス', value: 'catch', cls: 'catch' } : null,
        cfg.canRun ? { label: 'にげる', value: 'run', cls: 'cancel' } : null,
      ]);
      if (v === 'dbg') { [...field(0), ...field(1)].forEach(refresh); result = S.forceResult || checkEnd(); S.forceResult = null; if (result) break; persist(); continue; }
      if (v === 'item') { const used = await useItemMenu(); if (used) itemUsed = true; continue; }
      let pRoll = null, skipPlayer = false;
      if (v === 'run') { if (await tryRun()) { result = 'ran'; break; } skipPlayer = true; }
      if (v === 'catch') {
        const r = await tryCatch();
        if (r === null) continue;
        if (r) {
          const rest = field(1).filter(alive).concat(S.bench || []);
          if (rest.length) {
            field(1).filter(alive).forEach(b => { b.el.classList.add('gone'); });
            await msg('のこりの ファイモンは にげていった！', 800);
          }
          result = 'caught'; break;
        }
        skipPlayer = true;
      }
      if (!skipPlayer) pRoll = await playerRoll();
      const eRoll = await rollDie(S.eDie); highlightRoll(1, eRoll);
      await UI.bsleep(250);
      await enemyItem();
      await runSides(pRoll, eRoll);
      result = checkEnd();
      if (result) break;
      await endOfTurn();
      result = checkEnd();
      if (!result) persist();
      itemUsed = false; S.itemChoose = false; S.itemReroll = false;
    }
    hideTip();
    // 後処理
    for (const b of field(0)) syncHp(b); // 戦闘後は HP・状態異常とも そのまま（能力の変化だけ もとにもどる）
    if (result === 'win' || result === 'caught') {
      Sound.playBgm('victory');
      if (result === 'caught') { /* つかまえて おわり */ } else
      if (S.kind === 'wild') await msg('のらの ファイモンとの しょうぶに かった！', 900);
      else if (S.kind === 'legend') await msg('しんわの ファイモンを しずめた！', 900);
      else await msg(`${S.trainer.name}との しょうぶに かった！`, 900);
    } else if (result === 'lose') {
      await msg('てもちの ファイモンが ぜんめつした…', 1200);
    }
    return { result, defeated: S.defeated, caught: S.caught, kind: S.kind, msg };
  }

  // デバッグ版から つかう（コマンド待ちの ときだけ はたらく）
  const dbg = {
    get waiting() { return !!(S && S.cmdEl && S.cmdEl.childElementCount); },
    field, refresh, alive,
    end(result) {
      if (!dbg.waiting) return false;
      if (result === 'win') { for (const b of field(1)) if (alive(b)) { b.hp = 0; S.defeated.push(b.mon); b.el.classList.add('fainted'); } S.bench.forEach(m => S.defeated.push(m)); S.bench = []; refreshBench(); }
      if (result === 'lose') for (const b of field(0)) { b.hp = 0; syncHp(b); }
      S.forceResult = result; S.cmdResolve('dbg'); return true;
    },
    redraw() {
      if (!S) return;
      [...field(0), ...field(1)].forEach(b => {
        if (b.side === 0) { b.maxHp = Eng.maxHp(b.mon); b.hp = U.clamp(b.mon.hp, 0, b.maxHp); } else b.hp = U.clamp(b.hp, 0, b.maxHp);
        if (b.hp > 0 && b.el && b.el.classList.contains('fainted')) revived(b); else refresh(b);
      });
      if (dbg.waiting) S.cmdResolve('dbg');
    },
  };
  return { start, dbg, get state() { return S; } };
})();
