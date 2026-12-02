'use strict';
// ===== アカウント（セーブデータ・中断データ・ノート・ガチャなどを 端末どうしで 共有） =====
// サーバーは Supabase（editor-app/tools/account.sql の 関数）。名前＋パスワードで ログインし、
// この端末の fm_* データを まるごと あずける／うけとる。
const Account = (() => {
  // 共有する データ
  const KEYS = ['fm_run', 'fm_dex', 'fm_coins', 'fm_gacha', 'fm_gmons', 'fm_chars', 'fm_skins', 'fm_tickets', 'fm_settings', 'fm_player', 'fm_hof_local', 'fm_scores_local'];
  const META = 'fm_account';
  const SP = Storage.prototype, rawSet = SP.setItem, rawRemove = SP.removeItem, rawGet = SP.getItem;
  const ls = () => window.localStorage;
  let applying = false, timer = null, pushing = null, checking = false, lastCheck = 0;

  const meta = () => { try { return JSON.parse(rawGet.call(ls(), META)) || {}; } catch (e) { return {}; } };
  const saveMeta = m => { try { rawSet.call(ls(), META, JSON.stringify(m)); } catch (e) {} };
  const logged = () => !!meta().token;
  const cfg = () => (DB.data && DB.data.online) || {};
  const enabled = () => cfg().provider === 'supabase' && cfg().url && cfg().key;

  // ---- 通信 ----
  async function rpc(fn, body, opt = {}) {
    const c = cfg();
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), opt.timeout || 12000);
    try {
      const r = await fetch(c.url.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, {
        method: 'POST', signal: ctl.signal, keepalive: !!opt.keepalive,
        headers: Object.assign({ apikey: c.key, 'Content-Type': 'application/json' }, /^eyJ/.test(c.key) ? { Authorization: 'Bearer ' + c.key } : {}),
        body: JSON.stringify(body),
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { clearTimeout(tm); }
  }

  // ---- この端末の データ ----
  function snapshot() { const o = {}; for (const k of KEYS) { const v = rawGet.call(ls(), k); if (v !== null) o[k] = v; } return o; }
  function hasLocal() { return KEYS.some(k => k !== 'fm_settings' && k !== 'fm_player' && rawGet.call(ls(), k) !== null); }
  function apply(data) {
    applying = true;
    try {
      for (const k of KEYS) rawRemove.call(ls(), k);
      for (const k of KEYS) if (data && typeof data[k] === 'string') rawSet.call(ls(), k, data[k]);
    } finally { applying = false; }
  }
  // データの ようす（どちらを のこすか えらぶ ときに 見せる）
  function summary(data) {
    const j = k => { try { return JSON.parse(data[k]); } catch (e) { return null; } };
    const dex = j('fm_dex') || {}, run = j('fm_run');
    const reg = Object.keys(dex.reg || {}).length;
    const st = run && DB.data.stages[(run.stage || 1) - 1];
    return [`クリア ${dex.clears || 0}かい ・ ちょうせん ${dex.runs || 0}かい`, `ノート ${reg}ひき ・ コイン ${parseInt(data.fm_coins || '0', 10) || 0}`,
      run ? `中断データ: ${run.tower ? 'むげんの とう' : 'STAGE ' + run.stage + (st ? ' ' + st.name : '')}` : '中断データ: なし'];
  }

  // ---- 変更を みはる（fm_* が かわったら すこし まって あずける） ----
  function touch() {
    if (applying || !logged()) return;
    const m = meta(); if (!m.dirty) { m.dirty = true; saveMeta(m); }
    if (m.conflict) return; // どちらを のこすか きまるまで あずけない
    clearTimeout(timer); timer = setTimeout(() => push(), 4000);
  }
  SP.setItem = function (k, v) { rawSet.call(this, k, v); if (this === ls() && KEYS.includes(k)) touch(); };
  SP.removeItem = function (k) { rawRemove.call(this, k); if (this === ls() && KEYS.includes(k)) touch(); };

  // ---- あずける ----
  async function push(force = false, opt = {}) {
    if (!enabled() || !logged()) return { ok: false };
    if (pushing && !opt.keepalive) return pushing;
    clearTimeout(timer);
    const run = async () => {
      const m = meta();
      const data = snapshot();
      try {
        const r = await rpc('fm_push', { p_token: m.token, p_data: data, p_base: m.rev || 0, p_force: !!force }, opt);
        const m2 = meta();
        if (r.ok) { m2.rev = r.rev; m2.syncedAt = Date.now(); if (JSON.stringify(snapshot()) === JSON.stringify(data)) m2.dirty = false; m2.conflict = false; saveMeta(m2); }
        else if (r.err === 'conflict') { m2.conflict = true; saveMeta(m2); }
        else if (r.err === 'auth') { lostLogin(); }
        return r;
      } catch (e) { return { ok: false, err: 'net' }; }
    };
    if (opt.keepalive) return run();
    pushing = run().finally(() => { pushing = null; if (meta().dirty && !meta().conflict && logged()) { clearTimeout(timer); timer = setTimeout(() => push(), 8000); } });
    return pushing;
  }
  // ---- うけとる ----
  async function pull() {
    const m = meta();
    const r = await rpc('fm_pull', { p_token: m.token });
    if (!r.ok) { if (r.err === 'auth') lostLogin(); return r; }
    apply(r.data || {});
    const m2 = meta(); m2.rev = r.rev; m2.dirty = false; m2.conflict = false; m2.syncedAt = Date.now(); saveMeta(m2);
    return r;
  }
  function lostLogin() { const m = meta(); delete m.token; saveMeta(m); UI.toast('ログインが きれました もういちど ログインしてください', 3000); }

  // どちらの データを のこすか えらぶ
  async function chooseSide(server, title) {
    const local = snapshot();
    const v = await UI.choose(title || 'ほかの たんまつの データと ちがいます どちらを つかいますか？', [
      { label: 'サーバーの データを つかう', value: 'server', desc: summary(server.data || {}).join(' / ') },
      { label: 'この たんまつの データを つかう', value: 'local', desc: summary(local).join(' / ') },
    ], { cls: 'wide', cancel: 'あとで きめる' });
    if (v === 'server') { await pull(); UI.toast('サーバーの データを よみこみました'); setTimeout(() => location.reload(), 600); return 'server'; }
    if (v === 'local') { const r = await push(true); UI.toast(r.ok ? 'この たんまつの データを あずけました' : 'あずけられませんでした'); return 'local'; }
    return null;
  }

  // タイトル画面を ひらいた ときの どうき（ほかの 端末の 新しい データを とりこむ）
  async function onTitle() {
    if (!enabled() || !logged() || checking || Date.now() - lastCheck < 15000) return;
    checking = true; lastCheck = Date.now();
    try {
      const m = meta();
      const p = await rpc('fm_peek', { p_token: m.token }).catch(() => null);
      if (!p) return;
      if (!p.ok) { if (p.err === 'auth') lostLogin(); return; }
      if (p.rev > (m.rev || 0)) {
        if (!m.dirty) { await pull(); UI.toast('ほかの たんまつの データを よみこみました', 2200); if (UI.screen.className === 'scr-title' && !document.querySelector('.mlayer')) Screens.title(); }
        else { const s = await rpc('fm_pull', { p_token: m.token }); if (s.ok) await chooseSide(s); }
      } else if (m.dirty || p.rev < (m.rev || 0)) push(p.rev < (m.rev || 0));
    } finally { checking = false; }
  }

  // ログイン・登録の あとの さいしょの どうき
  async function firstSync(r) {
    const m = { name: r.name, token: r.token, rev: 0, dirty: false };
    saveMeta(m);
    if (!r.rev) { await push(true); UI.toast('この たんまつの データを あずけました'); return; }
    const s = await rpc('fm_pull', { p_token: r.token });
    if (!s.ok) return;
    if (!hasLocal()) { await pull(); UI.toast('データを よみこみました'); setTimeout(() => location.reload(), 600); return; }
    const res = await chooseSide(s, 'この たんまつにも データが あります どちらを つかいますか？');
    if (!res) { const m2 = meta(); m2.rev = s.rev; m2.dirty = true; m2.conflict = true; saveMeta(m2); }
  }

  const ERR = { name: 'なまえは 2〜12もじで いれてください', pass: 'パスワードは 6〜64もじで いれてください', taken: 'その なまえは もう つかわれています',
    nouser: 'その なまえの アカウントは ありません', badpass: 'パスワードが ちがいます', locked: 'まちがいが おおいので 10ぷん まってください', net: 'つうしんが できませんでした', auth: 'ログインが きれています' };
  const errText = r => ERR[r && r.err] || ('エラー: ' + ((r && r.err) || '?'));

  // ---- 画面 ----
  function screen() {
    if (!enabled()) { UI.toast('オンラインが せっていされていません'); return; }
    const body = h('div', { class: 'acbox' });
    const mm = UI.modal(body, { title: 'アカウント', closable: true, cls: 'small' });
    const draw = () => {
      body.innerHTML = '';
      const m = meta();
      if (m.token) {
        const t = m.syncedAt ? new Date(m.syncedAt).toLocaleString('ja-JP') : 'まだ';
        body.append(
          h('p', null, h('b', null, m.name), ' で ログインちゅう'),
          h('p', { class: 'muted' }, `さいごの どうき: ${t}${m.dirty ? '（あずけて いない へんこうが あります）' : ''}`),
          h('p', { class: 'muted' }, 'セーブ・中断データ・ノート・ガチャ・コインなどは じどうで あずけられ、ほかの たんまつで おなじ アカウントに ログインすると つづきから あそべます'),
          h('div', { class: 'acbtns' },
            h('button', { class: 'btn primary', onclick: async e => { e.target.disabled = true; await syncNow(); draw(); } }, 'いま どうき する'),
            h('button', { class: 'btn', onclick: () => passwd(draw) }, 'パスワード へんこう'),
            h('button', { class: 'btn cancel', onclick: async () => { if (!(await UI.confirm('ログアウトしますか？（この たんまつの データは のこります）'))) return; await push().catch(() => {}); rpc('fm_logout', { p_token: m.token }).catch(() => {}); saveMeta({}); draw(); } }, 'ログアウト'),
            h('button', { class: 'btn sm cancel', onclick: () => delAccount(mm) }, 'アカウントを けす')));
      } else {
        const nm = h('input', { class: 'nameinp', maxlength: 12, placeholder: 'なまえ（2〜12もじ）', autocomplete: 'username' });
        const pw = h('input', { class: 'nameinp', type: 'password', maxlength: 64, placeholder: 'パスワード（6もじ いじょう）', autocomplete: 'current-password' });
        const msg = h('p', { class: 'acerr' });
        const go = async (fn, btn) => {
          msg.textContent = ''; btn.disabled = true;
          try {
            const r = await rpc(fn, { p_name: nm.value.trim(), p_pass: pw.value });
            if (!r.ok) { msg.textContent = errText(r); return; }
            await firstSync(r); draw();
          } catch (e) { msg.textContent = errText({ err: 'net' }); }
          finally { btn.disabled = false; }
        };
        const bl = h('button', { class: 'btn primary', onclick: e => go('fm_login', e.currentTarget) }, 'ログイン');
        const br = h('button', { class: 'btn', onclick: e => go('fm_register', e.currentTarget) }, 'あたらしく つくる');
        body.append(
          h('p', { class: 'muted' }, 'アカウントを つくると セーブデータや ノート、ガチャで でた ものを ほかの たんまつと きょうゆう できます'),
          nm, pw, msg, h('div', { class: 'acbtns' }, bl, br),
          h('p', { class: 'muted' }, '※ パスワードは わすれると もとに もどせません ほかの サービスと おなじ パスワードは つかわないでください'));
        setTimeout(() => nm.focus(), 50);
      }
    };
    draw();
  }
  async function syncNow() {
    const m = meta();
    try {
      const p = await rpc('fm_peek', { p_token: m.token });
      if (!p.ok) { UI.toast(errText(p)); if (p.err === 'auth') lostLogin(); return; }
      if (p.rev > (m.rev || 0)) {
        if (!m.dirty) { await pull(); UI.toast('ほかの たんまつの データを よみこみました'); setTimeout(() => location.reload(), 600); }
        else { const s = await rpc('fm_pull', { p_token: m.token }); if (s.ok) await chooseSide(s); }
      } else { const r = await push(p.rev < (m.rev || 0)); UI.toast(r.ok ? 'あずけました' : errText(r)); }
    } catch (e) { UI.toast(errText({ err: 'net' })); }
  }
  function passwd(done) {
    const o = h('input', { class: 'nameinp', type: 'password', placeholder: 'いまの パスワード', autocomplete: 'current-password' });
    const n = h('input', { class: 'nameinp', type: 'password', placeholder: 'あたらしい パスワード', autocomplete: 'new-password' });
    const msg = h('p', { class: 'acerr' });
    const body = h('div', { class: 'acbox' }, o, n, msg);
    const m = UI.modal(body, { title: 'パスワード へんこう', closable: true, cls: 'small' });
    body.appendChild(h('button', { class: 'btn primary', onclick: async () => {
      try {
        const r = await rpc('fm_passwd', { p_token: meta().token, p_old: o.value, p_new: n.value });
        if (!r.ok) { msg.textContent = errText(r); return; }
        const mt = meta(); mt.token = r.token; saveMeta(mt); m.close(); UI.toast('パスワードを かえました（ほかの たんまつは ログアウト されます）', 2600); done && done();
      } catch (e) { msg.textContent = errText({ err: 'net' }); }
    } }, 'かえる'));
  }
  function delAccount(parent) {
    const p = h('input', { class: 'nameinp', type: 'password', placeholder: 'パスワード', autocomplete: 'current-password' });
    const msg = h('p', { class: 'acerr' });
    const body = h('div', { class: 'acbox' }, h('p', null, 'アカウントと あずけた データを サーバーから けします（この たんまつの データは のこります） もとに もどせません'), p, msg);
    const m = UI.modal(body, { title: 'アカウントを けす', closable: true, cls: 'small' });
    body.appendChild(h('button', { class: 'btn cancel', onclick: async () => {
      try {
        const r = await rpc('fm_delete', { p_token: meta().token, p_pass: p.value });
        if (!r.ok) { msg.textContent = errText(r); return; }
        saveMeta({}); m.close(); parent.close(); UI.toast('アカウントを けしました');
      } catch (e) { msg.textContent = errText({ err: 'net' }); }
    } }, 'けす'));
  }

  // ページを とじる ときに のこりを あずける
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && !pushing && logged() && meta().dirty && !meta().conflict) push(false, { keepalive: JSON.stringify(snapshot()).length < 60000 }); });

  return { screen, onTitle, push, pull, meta, logged, KEYS, snapshot, summary };
})();
