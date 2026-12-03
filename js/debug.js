'use strict';
// ===== デバッグ版の 入口（管理者だけ） =====
// 本体（js/debug.dat）は パスワードで 暗号化してあり、正しい パスワードを いれた ときだけ ひらいて 動く。
// ひらきかた：URL に ?debug を つける、または タイトル右下の「Ver.」を 7かい つづけて タップ。
// 「おためしモード」では はじめる まえの データを とっておき、おわると もとに もどす（そのあいだ アカウント同期は とまる）。
// デバッグ中は 英雄認定・ランキングなど ほかの プレイヤーと 共有する データには 書きこまない（online.js 側でも ふせぐ）。
const FMDebug = (() => {
  const SKEY = 'fm_dbg_key', BK = 'fm_dbg_backup';
  const ss = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } },
    del(k) { try { sessionStorage.removeItem(k); } catch (e) { } },
  };
  const b64d = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const b64e = u => { let s = ''; new Uint8Array(u).forEach(c => s += String.fromCharCode(c)); return btoa(s); };
  let loaded = false, banner = null;
  const sandbox = () => { try { return localStorage.getItem(BK) !== null; } catch (e) { return false; } };

  async function blob() {
    const r = await fetch('js/debug.dat?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }
  async function derive(pass, b) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64d(b.salt), iterations: b.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
  }
  async function decrypt(key, b) {
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(b.iv) }, key, b64d(b.ct));
    return new TextDecoder().decode(pt);
  }

  // ---- 小さな ダイアログ（ゲームの 画面とは べつに 前面に 出す） ----
  function dlg(build) {
    return new Promise(res => {
      const lay = document.createElement('div');
      lay.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;font:15px/1.5 sans-serif';
      const box = document.createElement('div');
      box.style.cssText = 'background:#1d2230;color:#fff;border:2px solid #f5a623;border-radius:12px;padding:18px;width:min(340px,92vw);box-shadow:0 8px 30px #000';
      lay.appendChild(box); document.body.appendChild(lay);
      build(box, v => { lay.remove(); res(v); });
    });
  }
  const btnCss = 'display:block;width:100%;margin-top:8px;padding:10px;border:0;border-radius:8px;font-size:15px;font-weight:bold;cursor:pointer';
  function mkBtn(text, bg, fn) { const b = document.createElement('button'); b.textContent = text; b.style.cssText = btnCss + ';background:' + bg + ';color:#fff'; b.onclick = fn; return b; }

  async function prompt() {
    if (loaded) { if (window.DBGUI) window.DBGUI.open(); return; }
    if (!window.crypto || !crypto.subtle) { alert('この ブラウザでは つかえません（https で ひらいてください）'); return; }
    await dlg((box, done) => {
      box.innerHTML = '<b style="color:#f5a623">🐞 デバッグ版（管理者のみ）</b><p style="margin:8px 0;font-size:13px;opacity:.8">パスワードを いれてください</p>';
      const inp = document.createElement('input'); inp.type = 'password'; inp.autocomplete = 'current-password';
      inp.style.cssText = 'width:100%;box-sizing:border-box;padding:10px;font-size:16px;border-radius:8px;border:1px solid #666;background:#0d1018;color:#fff';
      const msg = document.createElement('div'); msg.style.cssText = 'min-height:20px;color:#ff7b7b;font-size:13px;margin-top:6px';
      const go = mkBtn('ひらく', '#e07a00', async () => {
        go.disabled = true; msg.style.color = '#ccc'; msg.textContent = 'かくにん ちゅう…';
        try { const ok = await unlock(inp.value); if (ok) { done(true); return; } msg.style.color = '#ff7b7b'; msg.textContent = 'パスワードが ちがいます'; }
        catch (e) { msg.style.color = '#ff7b7b'; msg.textContent = 'ひらけませんでした: ' + e.message; }
        go.disabled = false;
      });
      inp.onkeydown = e => { if (e.key === 'Enter') go.click(); };
      box.append(inp, msg, go, mkBtn('やめる', '#555', () => done(false)));
      setTimeout(() => inp.focus(), 50);
    });
  }
  async function unlock(pass) {
    const b = await blob();
    const key = await derive(pass, b);
    let code;
    try { code = await decrypt(key, b); } catch (e) { return false; }
    ss.set(SKEY, b64e(await crypto.subtle.exportKey('raw', key)));
    await start(code, true);
    return true;
  }
  async function auto() {
    const k = ss.get(SKEY); if (!k) return false;
    try {
      const b = await blob();
      const key = await crypto.subtle.importKey('raw', b64d(k), 'AES-GCM', false, ['decrypt']);
      await start(await decrypt(key, b), false);
      return true;
    } catch (e) { ss.del(SKEY); return false; }
  }
  async function start(code, first) {
    if (loaded) return;
    if (first && !sandbox()) {
      const mode = await dlg((box, done) => {
        box.innerHTML = '<b style="color:#f5a623">🐞 どちらで はじめますか？</b><p style="margin:8px 0;font-size:13px;opacity:.85">おためしモードは いまの データを とっておき、おわると もとに もどします（そのあいだ アカウント同期は とまります）</p>';
        box.append(mkBtn('おためしモード（おすすめ）', '#2b8a3e', () => done('sandbox')), mkBtn('本番データを そのまま いじる', '#b02a37', () => done('live')));
      });
      if (mode === 'sandbox') backup();
    }
    loaded = true;
    window.DBG = window.DBG || {};
    if (banner) { banner.remove(); banner = null; }
    new Function(code)();
  }

  // ---- おためしモード ----
  function backup() {
    const snap = (typeof Account !== 'undefined' && Account.snapshot) ? Account.snapshot() : {};
    localStorage.setItem(BK, JSON.stringify(snap));
  }
  function restore() {
    let bk = null; try { bk = JSON.parse(localStorage.getItem(BK)); } catch (e) { }
    if (!bk) return;
    const keys = (typeof Account !== 'undefined' && Account.KEYS) || Object.keys(bk);
    for (const k of keys) localStorage.removeItem(k);
    for (const k in bk) localStorage.setItem(k, bk[k]);
    localStorage.removeItem(BK);
    ss.del('fm_dbg_flags');
    location.reload();
  }
  // おためしで かえた データを 本番に する（とっておいた データを すてて 同期を さいかい）
  function keep() {
    localStorage.removeItem(BK);
    try { if (Account.logged()) Account.push(true); } catch (e) { }
  }
  // 鍵を わすれる（ロック）
  function lock() { ss.del(SKEY); location.reload(); }

  function showBanner() {
    if (banner || loaded || !sandbox()) return;
    banner = document.createElement('div');
    banner.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99999;background:#b02a37;color:#fff;font:12px sans-serif;padding:4px 8px;display:flex;gap:8px;align-items:center;justify-content:center';
    banner.innerHTML = '<span>🐞 デバッグの おためしモード中（同期 ていし中）</span>';
    const a = mkBtn('ひらく', '#e07a00', prompt), r = mkBtn('もとに もどす', '#333', () => { if (confirm('おためしモードを おわって もとの データに もどしますか？')) restore(); });
    [a, r].forEach(b => { b.style.cssText = 'padding:2px 10px;border:0;border-radius:6px;color:#fff;font-size:12px;cursor:pointer;background:' + b.style.background; });
    banner.append(a, r); document.body.appendChild(banner);
  }

  // ---- 入口 ----
  let taps = [], wantPrompt = /(^|[?&#])debug\b/.test(location.search + location.hash);
  document.addEventListener('click', e => {
    if (!e.target.closest || !e.target.closest('.tfoot span')) return;
    const now = Date.now(); taps = taps.filter(t => now - t < 3000); taps.push(now);
    if (taps.length >= 7) { taps = []; prompt(); }
  }, true);
  window.addEventListener('DOMContentLoaded', () => setTimeout(async () => {
    if (await auto()) return;
    if (wantPrompt) await prompt();
    showBanner();
  }, 300));

  return { prompt, restore, keep, lock, sandbox, get loaded() { return loaded; } };
})();
