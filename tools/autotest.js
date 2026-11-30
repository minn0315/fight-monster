// 自動通しプレイテスト（開発用）
// ブラウザのコンソールで: fetch('tools/autotest.js').then(r=>r.text()).then(eval); AUTOTEST.start({fast:40})
window.AUTOTEST = (() => {
  const T = { log: [], errors: [], steps: 0, running: false, nodes: {}, maxStage: 1 };
  window.addEventListener('error', e => T.errors.push(e.message + ' @' + e.filename + ':' + e.lineno));
  window.addEventListener('unhandledrejection', e => T.errors.push('rej: ' + (e.reason && e.reason.stack || e.reason)));
  const oe = console.error; console.error = (...a) => { T.errors.push('console: ' + a.map(x => x && x.stack || String(x)).join(' ')); oe(...a); };
  const vis = el => el && el.offsetParent !== null && !el.disabled;
  const clickText = (root, arr) => { const bs = [...root.querySelectorAll('button')].filter(vis); for (const t of arr) { const b = bs.find(b => b.textContent.includes(t)); if (b) { b.click(); return true; } } return false; };
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  function mapHeal() {
    const run = Game.run; if (!run) return false;
    for (const p of run.party) {
      const max = Eng.maxHp(p);
      if (p.hp <= 0 && run.bag.revive) { run.bag.revive--; if (!run.bag.revive) delete run.bag.revive; p.hp = Math.floor(max / 2); return true; }
      if (p.hp > 0 && p.hp < max * .6) for (const id of ['potion3', 'potion2', 'potion']) if (run.bag[id]) { run.bag[id]--; if (!run.bag[id]) delete run.bag[id]; p.hp = Math.min(max, p.hp + Math.floor(max * DB.item(id).effect.pct)); return true; }
    }
    return false;
  }
  async function tick() {
    T.steps++;
    const dl = document.querySelector('.dlayer'); if (dl) { dl.click(); return 'dlg'; }
    const layers = [...document.querySelectorAll('.mlayer')]; const top = layers[layers.length - 1];
    if (top) {
      const t = top.querySelector('.mtitle')?.textContent || '';
      if (t.includes('あたらしい わざ')) {
        if (clickText(top, ['これで けってい'])) return 'learn-ok';
        const picks = [...top.querySelectorAll('.mcard.pick:not(.locked):not(.chosen)')];
        const miss = picks.filter(p => p.classList.contains('miss'));
        if (picks.length) { rnd(miss.length ? miss : picks).click(); return 'learn-pick'; }
      }
      if (t.includes('しんか')) { if (clickText(top, ['しんかさせる', 'OK'])) return 'evo'; return 'evo-wait'; }
      if (t.includes('てもちが いっぱい')) {
        const c = [...top.querySelectorAll('.relcard')];
        const lv = c.map(x => +(x.querySelector('small').textContent.replace('Lv', '')));
        c[lv.indexOf(Math.min(...lv))].click(); return 'release';
      }
      if (t.includes('アイテムショップ')) {
        const rows = [...top.querySelectorAll('.shoprow')];
        const want = rows.filter(r => /きずぐすり|げんき|ホカクダイス|スーパーダイス/.test(r.textContent)).map(r => r.querySelector('button')).filter(vis);
        if (want.length && Math.random() < .7) { rnd(want).click(); return 'buy'; }
        clickText(top, ['みせを でる']); return 'shop';
      }
      if (t.includes('ファイモンセンター')) { if (clickText(top, ['かいふく する'])) return 'heal'; clickText(top, ['でる']); return 'center'; }
      if (t.includes('サイコロの目を')) { const b = [...top.querySelectorAll('.choices button')].filter(vis); b[Math.floor(Math.random() * 6)].click(); return 'choose'; }
      if (top.querySelector('.mclose') && !top.querySelector('.choices')) { if (!clickText(top, ['OK'])) top.querySelector('.mclose').click(); return 'close:' + t; }
      const ch = [...top.querySelectorAll('button')].filter(vis).filter(b => !b.classList.contains('mclose'));
      const pref = ch.find(b => !b.classList.contains('cancel')) || ch[0];
      if (pref) { pref.click(); return 'choose:' + t.slice(0, 14) + ':' + pref.textContent.slice(0, 14); }
      return 'modal-wait';
    }
    const hc = [...document.querySelectorAll('.herocard, .startercard')]; if (hc.length) { rnd(hc).click(); return 'pick'; }
    const cmd = document.querySelector('.bcmd');
    if (cmd && cmd.children.length) {
      const bs = [...cmd.querySelectorAll('button')].filter(vis);
      const S = Battle.state;
      const catchB = bs.find(b => b.textContent.includes('ホカクダイス'));
      const weakFoe = S && S.slots[1].some(b => b && b.hp > 0 && !b.gone && b.hp / b.maxHp < .5);
      if (catchB && (weakFoe || S.kind === 'legend') && Math.random() < .5 && Object.keys(Game.run.bag).some(k => DB.item(k) && DB.item(k).cat === 'dice')) { catchB.click(); return 'catch'; }
      const b = bs.find(b => b.textContent.includes('で いく')) || bs.find(b => b.textContent.includes('サイコロを')); if (b) { b.click(); return 'roll'; }
    }
    const nodes = [...document.querySelectorAll('.mnode.avail')];
    if (nodes.length) {
      if (mapHeal()) { Game.refreshHud(); return 'mapheal'; }
      const run = Game.run;
      const hurt = run.party.reduce((s, p) => s + p.hp / Eng.maxHp(p), 0) / run.party.length < .6;
      const pickN = (hurt && nodes.find(n => n.classList.contains('t-center'))) || rnd(nodes);
      T.nodes[pickN.className.split(' ')[1]] = (T.nodes[pickN.className.split(' ')[1]] || 0) + 1;
      T.maxStage = Math.max(T.maxStage, run.stage);
      pickN.click(); return 'node:' + run.stage;
    }
    if (UI.screen.className === 'scr-gameover' || UI.screen.className === 'scr-ending') return UI.screen.className;
    return 'idle';
  }
  T.start = async (opt = {}) => {
    const F = opt.fast || 40;
    UI.bsleep = ms => new Promise(r => setTimeout(r, ms / F));
    UI.sleep = ms => new Promise(r => setTimeout(r, ms / F));
    Settings.v.textSpeed = 3;
    T.running = true; T.end = null;
    Save.clearRun(); Game.newRun();
    while (T.running) {
      let r; try { r = await tick(); } catch (e) { r = 'boterr ' + e.message; }
      T.log.push(r); if (T.log.length > 300) T.log.shift();
      if (r === 'scr-gameover' || r === 'scr-ending') { T.running = false; T.end = r; break; }
      await new Promise(res => setTimeout(res, opt.delay || 30));
    }
    return T.report();
  };
  T.report = () => ({ end: T.end, stage: Game.run && Game.run.stage, steps: T.steps, errors: T.errors.slice(0, 8), nodes: T.nodes,
    party: Game.run && Game.run.party.map(p => DB.mon(p.sp).name + ' Lv' + p.lv), stats: Game.run && Game.run.stats, last: T.log.slice(-10) });
  return T;
})();
