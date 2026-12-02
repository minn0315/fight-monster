'use strict';
// ===== データベース / 設定 / セーブ =====
const DB = {
  custom: false,
  load() {
    localStorage.removeItem('fm_custom_data'); // 旧バージョンのローカル上書きは使わない（全員共通データ）
    DB.data = window.FM_DATA;
    DB.depunct(DB.data);
    DB.reindex();
  },
  // 句読点（、。）を取り除いてゲームらしい表記にする（文末の「。」は削除、文中は空白に）
  depunct(o) {
    const fix = t => t.replace(/。(?=$|[ 　」』）)\]！？…])/g, '').replace(/[。、]/g, ' ').replace(/ {2,}/g, ' ');
    const walk = v => {
      if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { if (typeof v[i] === 'string') v[i] = /[。、]/.test(v[i]) ? fix(v[i]) : v[i]; else if (v[i] && typeof v[i] === 'object') walk(v[i]); } }
      else if (v && typeof v === 'object') for (const k in v) { const x = v[k]; if (typeof x === 'string') { if (/[。、]/.test(x)) v[k] = fix(x); } else if (x && typeof x === 'object') walk(x); }
    };
    walk(o);
  },
  reindex() {
    const d = DB.data;
    DB.monMap = {}; d.monsters.forEach(m => DB.monMap[m.id] = m);
    DB.moveMap = {}; d.moves.forEach(m => DB.moveMap[m.id] = m);
    DB.itemMap = {}; d.items.forEach(m => DB.itemMap[m.id] = m);
    DB.typeMap = {}; d.types.forEach(t => DB.typeMap[t.id] = t);
    DB.heroMap = {}; d.heroes.forEach(x => DB.heroMap[x.id] = x);
    DB.prevo = {};
    d.monsters.forEach(m => { if (m.evo && m.evo.to) DB.prevo[m.evo.to] = m.id; });
    if (!DB.moveMap.miss) {
      const miss = { id: 'miss', name: 'ミス', type: 'normal', kind: 'miss', power: 0, tier: 0, target: 'front', missRisk: 0, desc: 'なにも おこらない' };
      d.moves.unshift(miss); DB.moveMap.miss = miss;
    }
  },
  mon(id) { return DB.monMap[id]; },
  move(id) { return DB.moveMap[id] || DB.moveMap.miss; },
  item(id) { return DB.itemMap[id]; },
  type(id) { return DB.typeMap[id] || { id, name: id, color: '#999' }; },
  get bal() { return DB.data.balance; },
  eff(atkType, defTypes) {
    const row = DB.data.typeChart[atkType] || {};
    let m = 1;
    for (const t of defTypes) if (row[t] != null) m *= row[t];
    return m;
  },
  baseForm(id) { let cur = id; let guard = 0; while (DB.prevo[cur] && guard++ < 5) cur = DB.prevo[cur]; return cur; },
  evoChain(id) {
    const out = [DB.baseForm(id)]; let guard = 0;
    while (guard++ < 5) { const m = DB.mon(out[out.length - 1]); if (m && m.evo && m.evo.to && DB.mon(m.evo.to)) out.push(m.evo.to); else break; }
    return out;
  },
};

const Settings = {
  def: {
    master: 0.8, bgm: 0.6, se: 0.8, textSpeed: 2, battleSpeed: 1, autoText: false,
    shake: true, flash: true, damageNum: true, fx: true, confirmDialog: true, showMoveNames: true, crt: false,
  },
  v: {},
  load() {
    try { Settings.v = Object.assign({}, Settings.def, JSON.parse(localStorage.getItem('fm_settings') || '{}')); }
    catch (e) { Settings.v = Object.assign({}, Settings.def); }
  },
  save() { localStorage.setItem('fm_settings', JSON.stringify(Settings.v)); },
};

const Save = {
  hasRun() { return !!localStorage.getItem('fm_run'); },
  saveRun(run) { try { localStorage.setItem('fm_run', JSON.stringify(run)); } catch (e) { console.error(e); } },
  loadRun() { try { return JSON.parse(localStorage.getItem('fm_run')); } catch (e) { return null; } },
  clearRun() { localStorage.removeItem('fm_run'); },
  dex() {
    try { return Object.assign({ reg: {}, seen: {}, clears: 0, runs: 0, best: 0, hof: [] }, JSON.parse(localStorage.getItem('fm_dex') || '{}')); }
    catch (e) { return { reg: {}, seen: {}, clears: 0, runs: 0, best: 0, hof: [] }; }
  },
  saveDex(d) { localStorage.setItem('fm_dex', JSON.stringify(d)); },
};
