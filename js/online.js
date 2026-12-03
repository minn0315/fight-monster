'use strict';
// ===== 英雄認定パーティ・レートの共有 =====
// data.online = { provider: 'supabase', url: 'https://xxxx.supabase.co', key: '<anon key>' } を設定すると全プレイヤーで共有。
// 未設定のときは この端末内の記録 ＋ 初期データ（towerSeeds）で動く。
const Online = (() => {
  const LS_HOF = 'fm_hof_local', LS_SCORE = 'fm_scores_local', LS_ME = 'fm_player';
  const cfg = () => (DB.data.online || {});
  const enabled = () => cfg().provider === 'supabase' && cfg().url && cfg().key;
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  // ---- プレイヤー（端末ごとのID＋表示名） ----
  function me() {
    let p = load(LS_ME, null);
    if (!p || !p.pid) { p = { pid: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), name: '' }; store(LS_ME, p); }
    return p;
  }
  function setName(name) { const p = me(); p.name = String(name || '').slice(0, 10); store(LS_ME, p); return p; }

  // ---- 通信（Supabase REST） ----
  async function api(path, opt = {}) {
    const c = cfg();
    // デバッグ版では 共有データ（英雄認定・ランキング）に 書きこまない
    if (window.DBG && (opt.method || 'GET') !== 'GET') throw new Error('debug');
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch(c.url.replace(/\/$/, '') + '/rest/v1/' + path, {
        method: opt.method || 'GET', signal: ctl.signal,
        // 旧形式の anon キー（eyJ…）は Authorization にも入れる。新形式の publishable キー（sb_publishable_…）は apikey のみ
        headers: Object.assign({ apikey: c.key, 'Content-Type': 'application/json' }, /^eyJ/.test(c.key) ? { Authorization: 'Bearer ' + c.key } : {}, opt.headers || {}),
        body: opt.body ? JSON.stringify(opt.body) : undefined,
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return { data: r.status === 204 ? null : await r.json().catch(() => null), headers: r.headers };
    } finally { clearTimeout(tm); }
  }

  // パーティを保存用の形に
  const packParty = party => party.slice().sort((a, b) => (a.slot ?? 0) - (b.slot ?? 0)).slice(0, 3)
    .map(p => ({ sp: p.sp, lv: p.lv, moves: p.moves.slice(), shiny: !!p.shiny, held: p.held || null }));

  // ---- 英雄認定 ----
  async function submitHof(run, src = 'hof') {
    const p = me();
    const entry = { pid: p.pid, name: p.name || (DB.heroMap[run.hero] || {}).name || 'テイマー', hero: Skins.heroField(run), party: packParty(run.party), created_at: new Date().toISOString() };
    const local = load(LS_HOF, []); local.push(entry); store(LS_HOF, local.slice(-50));
    if (!enabled()) return { online: false };
    try { await api('hof', { method: 'POST', body: entry, headers: { Prefer: 'return=minimal' } }); return { online: true }; }
    catch (e) { return { online: false, error: e.message }; }
  }
  // 塔の対戦相手の候補（自分以外）
  async function towerPool() {
    const mine = me().pid;
    const seeds = (DB.data.towerSeeds || []).map(s => Object.assign({ seed: true }, s));
    let shared = [];
    if (enabled()) {
      try { const r = await api('hof?select=pid,name,hero,party&order=created_at.desc&limit=300'); shared = (r.data || []).filter(e => e.pid !== mine); }
      catch (e) { shared = []; }
    }
    const valid = e => e && Array.isArray(e.party) && e.party.length && e.party.every(m => DB.mon(m.sp));
    return { list: shared.filter(valid).concat(seeds.filter(valid)), online: enabled() && shared.length > 0 };
  }

  // ---- レート・ランキング ----
  const rateOf = cleared => 1000 + cleared * 40 + Math.round(cleared * cleared * 1.5);
  async function submitScore(run, cleared) {
    const p = me();
    const rate = rateOf(cleared);
    const entry = { pid: p.pid, name: p.name || (DB.heroMap[run.hero] || {}).name || 'テイマー', hero: Skins.heroField(run), rate, floor: cleared, party: packParty(run.party), updated_at: new Date().toISOString() };
    const scores = load(LS_SCORE, {});
    const prev = scores[p.pid];
    const best = !prev || prev.rate < rate;
    if (best) { scores[p.pid] = entry; store(LS_SCORE, scores); }
    let online = false;
    if (enabled() && best) {
      try { await api('scores?on_conflict=pid', { method: 'POST', body: entry, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' } }); online = true; } catch (e) { online = false; }
    }
    const rank = await rankOf(rate);
    return { rate, best, bestRate: best ? rate : prev.rate, online, rank };
  }
  function seedScores() { return (DB.data.towerSeeds || []).map(s => ({ pid: s.id, name: s.name, hero: s.hero, rate: s.rate, floor: s.floor, party: s.party, seed: true })); }
  async function ranking(limit = 50) {
    let list = [], online = false;
    if (enabled()) {
      try { const r = await api(`scores?select=pid,name,hero,rate,floor,party&order=rate.desc&limit=${limit}`); list = r.data || []; online = true; } catch (e) { online = false; }
    }
    if (!online) list = Object.values(load(LS_SCORE, {}));
    list = list.concat(seedScores()).sort((a, b) => b.rate - a.rate).slice(0, limit);
    return { list, online };
  }
  async function rankOf(rate) {
    let above = seedScores().filter(s => s.rate > rate).length;
    if (enabled()) {
      try { const r = await api(`scores?select=pid&rate=gt.${rate}`, { headers: { Prefer: 'count=exact', Range: '0-0' } }); const cr = r.headers.get('content-range'); above += cr ? +cr.split('/')[1] || 0 : 0; return above + 1; } catch (e) {}
    }
    above += Object.values(load(LS_SCORE, {})).filter(s => s.rate > rate).length;
    return above + 1;
  }
  function myBest() { return load(LS_SCORE, {})[me().pid] || null; }

  return { enabled, me, setName, submitHof, towerPool, submitScore, ranking, rankOf, rateOf, myBest, packParty };
})();
