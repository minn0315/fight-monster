'use strict';
// ===== アカウント（セーブデータ・中断データ・ノート・ガチャなどを 端末どうしで 共有） =====
// アカウントは つくりたい人だけ。つくっていない人は これまでどおり この端末だけに 保存する。
// サーバーは Supabase（editor-app/tools/account.sql ＋ account_v2.sql の 関数）。
// ・データが かわったら すぐ（0.6秒後）あずける。ほかの端末の 新しいデータは 起動時・タイトルで 自動で とりこむ（ききかえさない）
// ・同じアカウントで 同時に あそべるのは 1台だけ。あとから ひらいた 端末が「あそぶ 端末」になり、前の端末は とめられる
const Account = (() => {
  const KEYS = ['fm_run', 'fm_dex', 'fm_coins', 'fm_gacha', 'fm_gmons', 'fm_chars', 'fm_skins', 'fm_tickets', 'fm_settings', 'fm_player', 'fm_hof_local', 'fm_scores_local'];
  const META = 'fm_account';
  const SP = Storage.prototype, rawSet = SP.setItem, rawRemove = SP.removeItem, rawGet = SP.getItem;
  const ls = () => window.localStorage;
  let applying = false, timer = null, pushing = null, checking = false, lastCheck = 0, blocked = false, blockModal = null, hb = null, booted = false;

  const meta = () => { try { return JSON.parse(rawGet.call(ls(), META)) || {}; } catch (e) { return {}; } };
  const saveMeta = m => { try { rawSet.call(ls(), META, JSON.stringify(m)); } catch (e) {} };
  // デバッグ版の おためしモード（サンドボックス）中は 同期しない
  const sandbox = () => { try { return rawGet.call(ls(), 'fm_dbg_backup') !== null; } catch (e) { return false; } };
  const logged = () => !!meta().token && !sandbox();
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
  function summary(data) {
    const j = k => { try { return JSON.parse(data[k]); } catch (e) { return null; } };
    const dex = j('fm_dex') || {}, run = j('fm_run');
    const reg = Object.keys(dex.reg || {}).length;
    return [`クリア ${dex.clears || 0}かい ・ ちょうせん ${dex.runs || 0}かい`, `ノート ${reg}ひき ・ コイン ${parseInt(data.fm_coins || '0', 10) || 0}`,
      run ? `中断データ: ${run.tower ? 'むげんの とう' : 'STAGE ' + run.stage}` : '中断データ: なし'];
  }

  // ---- 変更を みはる（fm_* が かわったら すぐ あずける） ----
  function touch() {
    if (applying || !logged()) return;
    const m = meta(); m.dirty = true; m.changedAt = Date.now(); saveMeta(m);
    if (blocked) return;
    clearTimeout(timer); timer = setTimeout(() => push(), 600);
  }
  SP.setItem = function (k, v) { rawSet.call(this, k, v); if (this === ls() && KEYS.includes(k)) touch(); };
  SP.removeItem = function (k) { rawRemove.call(this, k); if (this === ls() && KEYS.includes(k)) touch(); };

  // ---- あずける ----
  async function push(force = false, opt = {}) {
    if (!enabled() || !logged() || blocked) return { ok: false };
    if (pushing && !opt.keepalive) { pushing.then(() => { if (meta().dirty) { clearTimeout(timer); timer = setTimeout(() => push(), 300); } }); return pushing; }
    clearTimeout(timer);
    const run = async () => {
      const m = meta();
      const data = snapshot(), sent = JSON.stringify(data);
      try {
        const r = await rpc('fm_push', { p_token: m.token, p_data: data, p_base: m.rev || 0, p_force: !!force }, opt);
        const m2 = meta();
        if (r.ok) { m2.rev = r.rev; m2.syncedAt = Date.now(); if (JSON.stringify(snapshot()) === sent) m2.dirty = false; saveMeta(m2); }
        else if (r.err === 'conflict') { await resolve(); }
        else if (r.err === 'inactive') { block(); }
        else if (r.err === 'auth') { lostLogin(); }
        return r;
      } catch (e) { return { ok: false, err: 'net' }; }
    };
    if (opt.keepalive) return run();
    pushing = run().finally(() => { pushing = null; });
    return pushing;
  }
  // ---- うけとる ----
  async function pull() {
    const m = meta();
    const r = await rpc('fm_pull', { p_token: m.token });
    if (!r.ok) { if (r.err === 'auth') lostLogin(); return r; }
    const before = JSON.stringify(snapshot());
    apply(r.data || {});
    const m2 = meta(); m2.rev = r.rev; m2.dirty = false; m2.syncedAt = Date.now(); saveMeta(m2);
    r.changed = before !== JSON.stringify(snapshot());
    return r;
  }
  // サーバーの ほうが 新しいとき：あたらしい ほうを 自動で のこす（ききかえさない）
  async function resolve(info) {
    const m = meta();
    const p = info || await rpc('fm_peek', { p_token: m.token }).catch(() => null);
    if (!p || !p.ok) return;
    const srvAt = p.updated_at ? Date.parse(p.updated_at) : 0;
    if (m.dirty && (m.changedAt || 0) > srvAt) { await push(true); return; }
    const r = await pull();
    if (r.ok && r.changed) { UI.toast('ほかの たんまつの さいしんデータを よみこみました', 2000); setTimeout(() => location.reload(), 700); }
  }
  function lostLogin() { const m = meta(); delete m.token; saveMeta(m); stopHeartbeat(); UI.toast('ログインが きれました もういちど ログインしてください', 3000); }

  // ---- 同時プレイの ふせぎ ----
  function block() {
    if (blocked) return;
    blocked = true; clearTimeout(timer);
    const body = h('div', { class: 'acbox' },
      h('p', null, 'この アカウントは ほかの たんまつで あそばれています'),
      h('p', { class: 'muted' }, 'おなじ アカウントで あそべるのは 1だいだけです この たんまつで つづけると、ほかの たんまつの さいしんデータを よみこみ、ほかの たんまつは とまります'));
    blockModal = UI.modal(body, { title: 'ほかの たんまつで プレイちゅう', cls: 'small' });
    blockModal.layer.classList.add('acblock');
    body.appendChild(h('div', { class: 'acbtns' },
      h('button', { class: 'btn primary', onclick: async e => { e.currentTarget.disabled = true; await takeOver(); } }, 'この たんまつで あそぶ'),
      h('button', { class: 'btn cancel', onclick: () => { saveMeta({}); blocked = false; stopHeartbeat(); blockModal.close(); UI.toast('ログアウトしました（この たんまつだけで あそびます）', 2600); if (UI.screen.className === 'scr-title') Screens.title(); } }, 'ログアウトする')));
  }
  async function takeOver() {
    try {
      const m = meta();
      const c = await rpc('fm_claim', { p_token: m.token });
      if (!c.ok) { if (c.err === 'auth') lostLogin(); location.reload(); return; }
      await pull();
      location.reload();
    } catch (e) { UI.toast('つうしんが できませんでした'); location.reload(); }
  }
  async function beat() {
    if (!logged() || blocked || document.hidden) return;
    const p = await rpc('fm_peek', { p_token: meta().token }).catch(() => null);
    if (!p) return;
    if (!p.ok) { if (p.err === 'auth') lostLogin(); return; }
    if (p.active === false) block();
  }
  function startHeartbeat() { stopHeartbeat(); hb = setInterval(beat, 15000); }
  function stopHeartbeat() { if (hb) clearInterval(hb); hb = null; }
  document.addEventListener('visibilitychange', () => {
    if (!logged()) return;
    if (document.visibilityState === 'hidden') { if (!pushing && !blocked && meta().dirty) push(false, { keepalive: JSON.stringify(snapshot()).length < 60000 }); }
    else beat();
  });

  // ---- 起動時：この端末を「あそぶ端末」にして、新しい データが あれば とりこむ ----
  async function boot() {
    if (!enabled() || !logged()) return;
    try {
      const m = meta();
      const c = await rpc('fm_claim', { p_token: m.token });
      if (!c.ok) { if (c.err === 'auth') lostLogin(); return; }
      booted = true; lastCheck = Date.now();
      if (c.rev > (m.rev || 0)) await resolve(c);
      else if (m.dirty || c.rev < (m.rev || 0)) await push(c.rev < (m.rev || 0));
      startHeartbeat();
    } catch (e) { /* オフラインなら この端末の データで そのまま あそぶ */ }
  }
  // タイトルを ひらいた とき（ほかの端末の 新しい データを とりこむ）
  async function onTitle() {
    if (!booted || !enabled() || !logged() || blocked || checking || Date.now() - lastCheck < 5000) return;
    checking = true; lastCheck = Date.now();
    try {
      const m = meta();
      const p = await rpc('fm_peek', { p_token: m.token }).catch(() => null);
      if (!p) return;
      if (!p.ok) { if (p.err === 'auth') lostLogin(); return; }
      if (p.active === false) { block(); return; }
      if (p.rev > (m.rev || 0)) await resolve(p);
      else if (m.dirty) push();
    } finally { checking = false; }
  }

  // ログイン・登録の あとの さいしょの どうき（ここだけは、両方に データが あるとき 1どだけ えらんでもらう）
  async function firstSync(r) {
    saveMeta({ name: r.name, token: r.token, rev: 0, dirty: false });
    blocked = false; booted = true;
    await rpc('fm_claim', { p_token: r.token }).catch(() => null);
    startHeartbeat();
    if (!r.rev) { await push(true); UI.toast('この たんまつの データを あずけました'); return; }
    const s = await rpc('fm_pull', { p_token: r.token });
    if (!s.ok) return;
    if (!hasLocal()) { await pull(); UI.toast('データを よみこみました'); setTimeout(() => location.reload(), 600); return; }
    const v = await UI.choose('この たんまつにも データが あります どちらを つかいますか？（この あとは じどうで どうきします）', [
      { label: 'アカウントの データを つかう', value: 'server', desc: summary(s.data || {}).join(' / ') },
      { label: 'この たんまつの データを つかう', value: 'local', desc: summary(snapshot()).join(' / ') },
    ], { cls: 'wide' });
    if (v === 'server') { await pull(); UI.toast('アカウントの データを よみこみました'); setTimeout(() => location.reload(), 600); }
    else { const m = meta(); m.rev = s.rev; saveMeta(m); const x = await push(true); UI.toast(x.ok ? 'この たんまつの データを あずけました' : 'あずけられませんでした'); }
  }

  const ERR = { name: 'なまえは 2〜12もじで いれてください', pass: 'パスワードは 6〜64もじで いれてください', taken: 'その なまえは もう つかわれています',
    nouser: 'その なまえの アカウントは ありません', badpass: 'パスワードが ちがいます', locked: 'まちがいが おおいので 10ぷん まってください', net: 'つうしんが できませんでした', auth: 'ログインが きれています', inactive: 'ほかの たんまつで あそんでいます' };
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
          h('p', { class: 'muted' }, `さいごの どうき: ${t}${m.dirty ? '（どうき まち）' : ''}`),
          h('p', { class: 'muted' }, 'セーブ・中断データ・ノート・ガチャ・コインなどは すぐに じどうで どうきされます おなじ アカウントで あそべるのは 1だいだけです'),
          h('div', { class: 'acbtns' },
            h('button', { class: 'btn primary', onclick: async e => { e.target.disabled = true; await syncNow(); draw(); } }, 'いま どうき する'),
            h('button', { class: 'btn', onclick: () => passwd(draw) }, 'パスワード へんこう'),
            h('button', { class: 'btn cancel', onclick: async () => { if (!(await UI.confirm('ログアウトしますか？（この たんまつの データは のこります）'))) return; await push().catch(() => {}); rpc('fm_logout', { p_token: m.token }).catch(() => {}); saveMeta({}); stopHeartbeat(); draw(); if (UI.screen.className === 'scr-title') Screens.title(); } }, 'ログアウト'),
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
            await firstSync(r); draw(); if (UI.screen.className === 'scr-title') Screens.title();
          } catch (e) { msg.textContent = errText({ err: 'net' }); }
          finally { btn.disabled = false; }
        };
        const bl = h('button', { class: 'btn primary', onclick: e => go('fm_login', e.currentTarget) }, 'ログイン');
        const br = h('button', { class: 'btn', onclick: e => go('fm_register', e.currentTarget) }, 'あたらしく つくる');
        body.append(
          h('p', { class: 'muted' }, 'アカウントは つくらなくても あそべます つくると セーブデータや ノート、ガチャで でた ものを ほかの たんまつと きょうゆう できます'),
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
      if (p.active === false) { block(); return; }
      if (p.rev > (m.rev || 0)) { await resolve(p); return; }
      const r = await push(p.rev < (m.rev || 0));
      UI.toast(r.ok ? 'どうき しました' : errText(r));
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
        const mt = meta(); mt.token = r.token; saveMeta(mt);
        await rpc('fm_claim', { p_token: r.token }).catch(() => null);
        m.close(); UI.toast('パスワードを かえました（ほかの たんまつは ログアウト されます）', 2600); done && done();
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
        saveMeta({}); stopHeartbeat(); m.close(); parent.close(); UI.toast('アカウントを けしました');
        if (UI.screen.className === 'scr-title') Screens.title();
      } catch (e) { msg.textContent = errText({ err: 'net' }); }
    } }, 'けす'));
  }

  return { screen, boot, onTitle, push, pull, meta, logged, KEYS, snapshot, summary, get blocked() { return blocked; } };
})();
