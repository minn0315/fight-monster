'use strict';
// ===== 人物ドット絵ジェネレーター（携帯機世代のトレーナー全身絵風） =====
// 80x80 全身（正面／背面）・顔アップ切り抜き・マップ用ミニキャラ（歩行アニメ）
const PersonArt = (() => {
  const N = 80;
  const LIGHT = (() => { const v = [-0.55, -0.6, 0.58]; const l = Math.hypot(...v); return v.map(x => x / l); })();
  const SKIN = ['#ffe2c8', '#f8d0aa', '#eab88c', '#cf9a6a', '#a8714a', '#7c5236'];
  const HAIR = ['#2b2433', '#4a3328', '#7a4a2a', '#b07a3a', '#e8c070', '#e8e4d8', '#c0403a', '#3a5ab0', '#6a3aa0', '#2f7d4f', '#f088b8', '#5a6a7a'];
  const EYE = ['#2b2433', '#4a3a8a', '#2a6a4a', '#7a4a2a', '#3a5ab0'];

  function ramp(hex) {
    const [h, s, l] = U.rgbToHsl(...U.hexToRgb(hex));
    const tw = (hh, t, k) => hh + (((t - hh + 540) % 360) - 180) * k;
    return [U.hsl(tw(h, 245, .14), Math.min(1, s * 1.05 + .04), Math.max(.06, l - .22)), U.hsl(tw(h, 245, .06), s, Math.max(.1, l - .1)), U.hsl(h, s, l),
      U.hsl(tw(h, 55, .08), s * .95, Math.min(.93, l + .09)), U.hsl(tw(h, 55, .12), s * .75, Math.min(.97, l + .17))];
  }
  const outlineOf = hex => { const [h, s, l] = U.rgbToHsl(...U.hexToRgb(hex)); return U.hsl(h * .7 + 245 * .3, Math.min(1, s * .5 + .12), Math.min(.15, l * .28 + .05)); };

  // ---------- 見た目の決定 ----------
  function roleOf(p) {
    if (p.role) return p.role;
    const id = p.id || '', t = p.title || '';
    if (id.startsWith('hero_')) return 'hero';
    if (t.includes('チャンピオン')) return 'champ';
    if (t.includes('してんのう')) return 'elite';
    if (t.includes('ジムリーダー')) return 'gym';
    if (t.includes('かんぶ')) return 'exec';
    if (t.includes('ボス')) return 'evilboss';
    return 'common';
  }
  const LOOK = new Map();
  function lookOf(p) {
    const key = [(p.portrait && p.portrait.seed) || 1, p.role || '', p.id || '', p.gender, p.type, p.title, p.portrait && p.portrait.hair].join('|');
    if (LOOK.has(key)) return LOOK.get(key);
    const seed = ((p.portrait && p.portrait.seed) || 1) >>> 0;
    const r = U.rng(seed);
    const role = roleOf(p), g = p.gender || 'm', t = p.title || '';
    const tc = DB.type(p.type || 'normal').color;
    const L = {
      role, g, skin: (p.portrait && p.portrait.skin) || U.pick(SKIN, r), hair: (p.portrait && p.portrait.hair) || U.pick(HAIR, r), eye: U.pick(EYE, r),
      top: U.shade(tc, (r() - .5) * .1, 0, (r() - .5) * 20), top2: U.shade(tc, .25, -.2, 30), bottom: U.pick(['#3a4a6a', '#2b2b36', '#5a4a3a', '#4a5a7a', '#6a6a72'], r),
      shoes: U.pick(['#e8434a', '#2b2433', '#5a3a2a', '#f4f4f4', '#3b7dd8'], r), hairStyle: g === 'f' ? U.pick(['long', 'pony', 'bob', 'twin'], r) : U.pick(['short', 'spiky', 'short', 'swept'], r),
      hat: null, glasses: false, coat: null, cape: null, skirt: g === 'f' && r() < .55, shorts: r() < .2, bag: false, scarf: null, beard: false, belt: r() < .5, gloves: false, age: 'adult', pose: U.pick(['side', 'hip', 'point'], r), extra: null,
    };
    if (role === 'hero') { L.hat = r() < .6 ? 'cap' : null; L.bag = true; L.pose = 'side'; L.age = 'teen'; L.top2 = '#f4f4f4'; L.hatC = U.shade(tc, -.05); }
    if (role === 'prof') { L.coat = '#f6f6f6'; L.hair = p.portrait && p.portrait.hair || '#e8e4d8'; L.hairStyle = 'swept'; L.glasses = true; L.top = '#4a78c8'; L.bottom = '#5a4a3a'; L.age = 'old'; L.beard = true; L.pose = 'hip'; L.skirt = false; }
    if (role === 'gym') { L.belt = true; L.gloves = r() < .5; L.scarf = r() < .4 ? U.shade(tc, -.15) : null; }
    if (role === 'elite') { L.coat = U.shade(tc, -.18); L.gloves = true; L.pose = U.pick(['hip', 'point'], r); }
    if (role === 'champ') { L.coat = U.shade(tc, -.2); L.cape = U.shade(tc, -.28); L.gold = true; L.gloves = true; L.pose = 'point'; }
    if (role === 'exec' || role === 'evilboss') {
      L.top = U.shade(tc, -.25, -.1); L.top2 = '#e8e4d8'; L.bottom = '#2b2433'; L.shoes = '#2b2433'; L.gloves = true; L.emblem = U.shade(tc, .1);
      if (role === 'evilboss') { L.cape = '#2b2433'; L.coat = U.shade(tc, -.35); L.pose = 'hip'; L.age = r() < .5 ? 'old' : 'adult'; }
      else L.hat = r() < .5 ? 'visor' : null;
    }
    if (role === 'common') {
      const has = k => t.includes(k);
      if (has('むし') || has('キッズ')) { L.hat = 'cap'; L.age = 'kid'; L.shorts = true; L.extra = 'net'; }
      else if (has('つり')) { L.hat = 'bucket'; L.extra = 'rod'; L.top = '#6a8a4a'; }
      else if (has('やま') || has('たんけん')) { L.hat = 'wide'; L.bag = true; L.beard = g === 'm' && r() < .6; L.top = '#a86a3a'; }
      else if (has('けんぽう')) { L.top = '#f4f4f4'; L.bottom = '#f4f4f4'; L.belt = true; L.beltC = '#2b2433'; L.shoes = '#f4d0a0'; L.hairStyle = 'short'; }
      else if (has('ゆうれい') || has('かんなぎ') || has('ちょうのう')) { L.coat = has('かんなぎ') ? '#f4f4f4' : '#4a3a6a'; L.skirt = true; L.bottom = has('かんなぎ') ? '#d83a3a' : '#3a2a4a'; }
      else if (has('りゅう')) { L.cape = '#3a2a6a'; L.gloves = true; }
      else if (has('ゆきやま')) { L.hat = 'beanie'; L.scarf = '#e8434a'; L.top = '#5ab0e8'; }
      else if (has('じょしゅ')) { L.coat = '#f6f6f6'; L.glasses = true; }
      else if (has('ロッカー') || has('ふりょう')) { L.hairStyle = 'spiky'; L.top = '#2b2433'; L.glasses = r() < .5 ? 'shades' : false; L.top2 = '#e8434a'; }
      else if (has('おやしき')) { L.skirt = true; L.long = true; L.hat = 'wide'; L.hatC = '#f4e0e8'; L.top = '#f088b8'; L.bottom = '#f088b8'; }
      else if (has('マドロス')) { L.hat = 'sailor'; L.top = '#f4f4f4'; L.stripes = '#3b7dd8'; L.bottom = '#2a3a6a'; }
      else if (has('ガーデナー')) { L.hat = 'wide'; L.hatC = '#e8c870'; L.apron = '#7ac74c'; }
      else if (has('こうざん')) { L.hat = 'helmet'; L.hatC = '#ffd23f'; L.top = '#e88a2a'; }
      else if (has('ジョギング') || has('ステップ')) { L.hairStyle = 'pony'; L.shorts = true; L.skirt = false; }
      else if (has('バード')) { L.hat = 'wide'; L.hatC = '#7a9a4a'; L.extra = 'binoc'; }
      else if (has('ひのたま')) { L.hat = 'cap'; L.age = 'kid'; L.shorts = true; }
    }
    if (L.hat && !L.hatC) L.hatC = U.shade(tc, -.08);
    if (L.age === 'old' && role !== 'prof') L.hair = U.pick(['#e8e4d8', '#b8b4b0', '#8a8a92'], r);
    LOOK.set(key, L);
    return L;
  }

  // ---------- 3D風ラスタライズ ----------
  function rasterize(prims, COLORS, faceFn) {
    const depth = new Float32Array(N * N).fill(-1e9), pid = new Int16Array(N * N).fill(-1);
    const nxA = new Float32Array(N * N), nyA = new Float32Array(N * N), nzA = new Float32Array(N * N);
    const plot = (x, y, z, nx, ny, nz, i) => { if (x < 1 || y < 1 || x > N - 2 || y > N - 2) return; const k = y * N + x; if (z > depth[k]) { depth[k] = z; pid[k] = i; nxA[k] = nx; nyA[k] = ny; nzA[k] = nz; } };
    prims.forEach((p, i) => {
      if (p.k === 'e') {
        for (let y = Math.floor(p.cy - p.ry); y <= Math.ceil(p.cy + p.ry); y++) for (let x = Math.floor(p.cx - p.rx); x <= Math.ceil(p.cx + p.rx); x++) {
          const dx = (x + .5 - p.cx) / p.rx, dy = (y + .5 - p.cy) / p.ry, d2 = dx * dx + dy * dy; if (d2 > 1) continue;
          const dz = Math.sqrt(1 - d2); plot(x, y, p.cz + p.rz * dz, dx, dy, dz * (p.rx / p.rz), i);
        }
      } else if (p.k === 'c') {
        const vx = p.bx - p.ax, vy = p.by - p.ay, L2 = vx * vx + vy * vy || 1;
        for (let y = Math.floor(Math.min(p.ay - p.ra, p.by - p.rb)); y <= Math.ceil(Math.max(p.ay + p.ra, p.by + p.rb)); y++)
          for (let x = Math.floor(Math.min(p.ax - p.ra, p.bx - p.rb)); x <= Math.ceil(Math.max(p.ax + p.ra, p.bx + p.rb)); x++) {
            const px = x + .5, py = y + .5, tt = U.clamp(((px - p.ax) * vx + (py - p.ay) * vy) / L2, 0, 1);
            const cx = p.ax + vx * tt, cy = p.ay + vy * tt, rr = p.ra + (p.rb - p.ra) * tt, dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy);
            if (d > rr) continue; const dz = Math.sqrt(Math.max(0, 1 - (d / rr) ** 2));
            plot(x, y, p.az + (p.bz - p.az) * tt + rr * dz, dx / rr, dy / rr, dz, i);
          }
      } else {
        const pts = p.pts; let x0 = 99, x1 = 0, y0 = 99, y1 = 0; pts.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
        for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
          let ins = false; const px = x + .5, py = y + .5;
          for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) { const [xa, ya] = pts[a], [xb, yb] = pts[b]; if ((ya > py) !== (yb > py) && px < (xb - xa) * (py - ya) / (yb - ya) + xa) ins = !ins; }
          if (ins) plot(x, y, p.z, (px - (x0 + x1) / 2) / ((x1 - x0) || 1) * .8, -.2, .85, i);
        }
      }
    });
    const RAMP = {}; for (const k in COLORS) RAMP[k] = ramp(COLORS[k]);
    const out = new Array(N * N).fill(null);
    for (let k = 0; k < N * N; k++) {
      if (pid[k] < 0) continue;
      const p = prims[pid[k]]; const l = Math.hypot(nxA[k], nyA[k], nzA[k]) || 1;
      let I = (nxA[k] * LIGHT[0] + nyA[k] * LIGHT[1] + nzA[k] * LIGHT[2]) / l;
      if (p.far) I -= .25;
      const tone = I > .84 ? 4 : I > .56 ? 3 : I > .24 ? 2 : I > -.08 ? 1 : 0;
      out[k] = (RAMP[p.role] || RAMP.top)[tone];
    }
    // 奥行き段差の線
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      const k = y * N + x; if (pid[k] < 0) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const k2 = (y + dy) * N + x + dx;
        if (pid[k2] >= 0 && pid[k2] !== pid[k] && depth[k2] > depth[k] + 2 && prims[pid[k2]].role !== prims[pid[k]].role) { out[k] = U.shade((RAMP[prims[pid[k]].role] || RAMP.top)[0], -.06); break; }
      }
    }
    if (faceFn) faceFn(out, pid, prims);
    const fin = out.slice(); const lc = {};
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = y * N + x; if (pid[k] >= 0) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && yy >= 0 && xx < N && yy < N && pid[yy * N + xx] >= 0) { const role = prims[pid[yy * N + xx]].role; fin[k] = lc[role] || (lc[role] = outlineOf(COLORS[role] || '#555')); break; }
      }
    }
    const cvs = document.createElement('canvas'); cvs.width = N; cvs.height = N;
    const ctx = cvs.getContext('2d'); const img = ctx.createImageData(N, N);
    fin.forEach((c, k) => { if (!c) return; const [R, G, B] = U.hexToRgb(c); img.data.set([R, G, B, 255], k * 4); });
    ctx.putImageData(img, 0, 0);
    return cvs;
  }

  // ---------- 全身 ----------
  function body(p, back) {
    const L = lookOf(p);
    const prims = [];
    const kid = L.age === 'kid' ? .86 : L.age === 'teen' ? .95 : 1;
    const G = 78, CX = 40;
    const X = x => CX + (x - CX) * kid, Y = y => G - (G - y) * kid;
    const E = (x, y, z, rx, ry, rz, role, o = {}) => prims.push(Object.assign({ k: 'e', cx: X(x), cy: Y(y), cz: z * kid, rx: rx * kid, ry: ry * kid, rz: (rz || Math.min(rx, ry)) * kid, role }, o));
    const C = (x1, y1, z1, x2, y2, z2, ra, rb, role, o = {}) => prims.push(Object.assign({ k: 'c', ax: X(x1), ay: Y(y1), az: z1 * kid, bx: X(x2), by: Y(y2), bz: z2 * kid, ra: ra * kid, rb: rb * kid, role }, o));
    const PG = (pts, z, role, o = {}) => prims.push(Object.assign({ k: 'p', pts: pts.map(([x, y]) => [X(x), Y(y)]), z: z * kid, role }, o));
    const far = { far: true };
    const S = back ? -1 : 1; // 背面は左右・奥行きを反転
    // マント（体の後ろ）
    if (L.cape) PG([[31, 28], [49, 28], [55, 72], [25, 72]], back ? 8 : -8, 'cape');
    // 脚
    const legTop = L.shorts ? 'bottom' : 'bottom';
    const legLow = L.shorts || (L.skirt && !L.long) ? 'skin' : 'bottom';
    C(44, 47, -2 * S, 44.5, 58, -2 * S, 3.7, 3.3, legTop, far); C(44.5, 58, -2 * S, 45, 72, -2 * S, 3.3, 2.9, legLow, far);
    C(36, 47, 2 * S, 35.5, 58, 2 * S, 3.8, 3.4, legTop); C(35.5, 58, 2 * S, 35, 72, 2 * S, 3.4, 3, legLow);
    E(45.5, 74.5, -1 * S, 4, 2.5, 3.2, 'shoes', far); E(34.5, 74.8, 3 * S, 4.4, 2.7, 3.4, 'shoes');
    if (L.skirt) E(40, L.long ? 58 : 50, 0, L.long ? 12 : 11, L.long ? 15 : 6.5, 8.5, 'bottom');
    // 胴体
    C(40, 31, 0, 40, 46, 0, 8.8, 8.2, 'top');
    if (L.stripes) for (let i = 0; i < 3; i++) C(32, 33 + i * 4, 6, 48, 33 + i * 4, 6, .8, .8, 'stripe');
    if (!back && L.top2 && !L.coat && L.role !== 'exec' && L.role !== 'evilboss') C(40, 29, 6.5, 40, 44, 6.5, 2.6, 2, 'top2');
    if (L.apron) C(40, 34, 7, 40, 54, 7, 5.5, 7, 'apron');
    if (L.belt) C(31.5, 46, 4, 48.5, 46, 4, 1.4, 1.4, L.beltC ? 'beltC' : 'belt');
    if (L.coat) { const cz = back ? -1 : 1; C(33.5, 30, cz, 32, 58, cz + 1, 4.4, 5.5, 'coat'); C(46.5, 30, cz, 48, 58, cz + 1, 4.4, 5.5, 'coat'); if (back) C(40, 30, -2, 40, 58, -2, 8.5, 9.5, 'coat'); }
    if (L.emblem && !back) E(40, 36, 9.2, 2.6, 2.6, 1, 'emblem');
    if (L.gold) { C(33, 30, 2, 33, 58, 3, .8, .8, 'gold'); C(47, 30, 2, 47, 58, 3, .8, .8, 'gold'); }
    if (L.bag) { if (back) E(40, 38, -9, 7, 8, 4, 'bag'); else { C(34, 29, 8, 47, 45, 7, .9, .9, 'bag'); E(48, 46, 4, 3.8, 4, 3, 'bag'); } }
    // 首・頭
    C(40, 24, 0, 40, 29, 0, 2.8, 2.8, 'skin');
    // 腕
    const pose = back ? 'throw' : L.pose;
    const sleeve = L.coat ? 'coat' : 'top', hand = L.gloves ? 'glove' : 'skin';
    // 奥の腕
    if (pose === 'throw') { C(48, 31, 0, 53, 24, 2, 2.9, 2.6, sleeve); C(53, 24, 2, 55, 15, 3, 2.6, 2.3, sleeve); E(55.5, 13, 3, 2.6, 2.6, 2.4, hand); }
    else { C(48.5, 31, -3 * S, 51, 39, -3 * S, 2.9, 2.6, sleeve, far); C(51, 39, -3 * S, 50.5, 47, -3 * S, 2.6, 2.3, sleeve, far); E(50.3, 49, -3 * S, 2.4, 2.4, 2.2, hand, far); }
    // 手前の腕
    if (pose === 'point') { C(31.5, 31, 3, 25, 27, 6, 3, 2.7, sleeve); C(25, 27, 6, 18, 23, 8, 2.7, 2.4, sleeve); E(16.5, 22, 8.5, 2.6, 2.5, 2.4, hand); }
    else if (pose === 'hip') { C(31.5, 31, 3, 26, 38, 3, 3, 2.7, sleeve); C(26, 38, 3, 31.5, 44, 5, 2.7, 2.4, sleeve); E(32.5, 45, 6, 2.5, 2.5, 2.4, hand); }
    else { C(31.5, 31, 3 * S, 29, 39, 3 * S, 3, 2.7, sleeve); C(29, 39, 3 * S, 29.5, 47, 3 * S, 2.7, 2.4, sleeve); E(29.7, 49, 3 * S, 2.5, 2.5, 2.4, hand); }
    if (L.extra === 'rod' && !back) C(29.5, 49, 5, 14, 8, 2, .8, .6, 'rod');
    if (L.extra === 'net' && !back) { C(29.5, 49, 5, 20, 20, 2, .8, .7, 'rod'); E(18, 16, 1, 5, 5, 3, 'net'); }
    if (L.scarf) { C(33, 27, 5, 47, 27, 5, 2.4, 2.4, 'scarf'); C(44, 28, 6, 47, 37, 6, 2, 1.6, 'scarf'); }
    // 頭
    const HX = 40, HY = 15.5;
    E(HX, HY, 2, 8.4, 9.2, 8, back ? 'hair' : 'skin', { head: true });
    if (!back) E(31.6, 17, 0, 1.6, 2.3, 1.5, 'skin');
    // 髪
    const hs = L.hairStyle;
    if (L.age === 'old' && L.role !== 'prof' && hs !== 'long') { E(HX, 10.5, 1.5, 8.8, 4.5, 8.4, 'hair'); }
    else {
      E(HX, 11, 2.3, 9.2, 6, 8.8, 'hair');
      if (hs === 'long' || hs === 'bob' || hs === 'twin') E(HX, back ? 22 : 20, -3, 10.2, hs === 'long' ? 13 : 9, 6, 'hair');
      if (hs === 'long') { C(31.5, 13, 3, 30.5, 30, 2, 2.4, 2, 'hair'); C(48.5, 13, 1, 49.5, 30, 0, 2.4, 2, 'hair', far); }
      if (hs === 'bob') { C(31.5, 12, 3, 31.5, 22, 3, 2.6, 2.4, 'hair'); C(48.5, 12, 1, 48.5, 22, 1, 2.6, 2.4, 'hair', far); }
      if (hs === 'pony') C(48, 9, -5, 54, 27, -6, 3, 2, 'hair');
      if (hs === 'twin') { C(32, 12, -2, 27, 30, -3, 2.8, 2, 'hair'); C(48, 12, -2, 53, 30, -3, 2.8, 2, 'hair', far); }
      if (hs === 'spiky') for (let i = 0; i < 5; i++) C(33 + i * 3.5, 9, 0, 30 + i * 5, 1 + (i % 2) * 2, -1, 2.6, .6, 'hair');
      if (hs === 'swept') C(46, 8, 1, 52, 11, -1, 3.4, 1, 'hair');
      if (!back) { for (let i = 0; i < 4; i++) C(34.5 + i * 3.3, 8.5, 9.4, 33.5 + i * 3.3 + (hs === 'swept' ? -1 : 0), 12.5 + (i % 2), 9.6, 2, .9, 'hair'); C(32.3, 11, 6, 32, 18, 5.5, 1.6, 1.2, 'hair'); }
    }
    if (L.beard && !back) { E(HX - 1, 22.5, 7, 5, 3.2, 3, 'hair'); }
    // 帽子
    if (L.hat === 'cap') { E(HX, 9.5, 2.5, 9.6, 5, 9.1, 'hat'); if (!back) E(HX - 4, 12.3, 8.5, 7, 1.6, 5.5, 'hat'); E(HX - 1, 8.5, 10.5, 2.4, 2, 1, 'top2'); }
    if (L.hat === 'visor') { E(HX, 10, 2.5, 9.4, 4, 9, 'hat'); if (!back) E(HX - 2, 13, 9, 8, 1.4, 4, 'emblem'); }
    if (L.hat === 'beanie') { E(HX, 9, 2.4, 9.6, 6, 9.1, 'hat'); E(HX, 2.5, 0, 2.6, 2.4, 2.4, 'top2'); }
    if (L.hat === 'wide' || L.hat === 'bucket') { E(HX, 11.5, 1, L.hat === 'wide' ? 15 : 12, 2.2, 11, 'hat'); E(HX, 7.5, 1.5, 8.4, 5, 8, 'hat'); }
    if (L.hat === 'sailor') { E(HX, 8.5, 2, 9, 3.5, 8.6, 'hat'); E(HX, 11.2, 2, 9.6, 1.6, 9, 'stripe'); }
    if (L.hat === 'helmet') { E(HX, 9.5, 2.2, 10, 6, 9.4, 'hat'); E(HX - 2, 6, 10, 2, 1.6, 1, 'top2'); }

    const COLORS = {
      skin: L.skin, hair: L.hair, top: L.top, top2: L.top2, bottom: L.bottom, shoes: L.shoes, hat: L.hatC || L.top, coat: L.coat || L.top, cape: L.cape || '#2b2433',
      belt: '#5a3a2a', beltC: L.beltC || '#2b2433', bag: '#c8743a', glove: L.gloves ? (L.role === 'evilboss' || L.role === 'exec' ? '#2b2433' : '#f4f4f4') : L.skin,
      scarf: L.scarf || '#e8434a', emblem: L.emblem || '#ffd23f', gold: '#ffd23f', stripe: L.stripes || '#3b7dd8', rod: '#8a6a3a', net: '#e8e8f0', apron: L.apron || '#7ac74c',
    };
    // 顔
    const faceFn = back ? null : (out, pid) => {
      const headIdx = prims.findIndex(q => q.head);
      const put = (x, y, c) => { x = Math.round(X(x)); y = Math.round(Y(y)); const k = y * N + x; if (pid[k] === headIdx) out[k] = c; };
      const eyeY = 15.5;
      const lash = '#2b2433';
      for (const [ex, near] of [[36.3, true], [42.6, false]]) {
        const w = near ? 2 : 2;
        for (let i = -1; i < w + (L.g === 'f' ? 1 : 0); i++) put(ex + i, eyeY - 1, lash);
        put(ex, eyeY, '#ffffff'); put(ex + 1, eyeY, L.eye); put(ex, eyeY + 1, L.eye); put(ex + 1, eyeY + 1, '#1c1b2b');
        if (L.age !== 'old') put(ex, eyeY, '#ffffff');
      }
      put(38.6, 18.7, U.shade(L.skin, -.12));
      const mc = L.g === 'f' ? U.shade('#e86a7a', -.05) : U.shade(L.skin, -.3);
      put(38, 21, mc); put(39, 21, mc);
      if (L.glasses) {
        const gc = L.glasses === 'shades' ? '#2b2433' : '#3a3a4a';
        for (const ex of [35.5, 41.8]) { for (let i = 0; i < 4; i++) { put(ex + i, 13.8, gc); put(ex + i, 17.4, gc); } put(ex - .5, 15, gc); put(ex - .5, 16.3, gc); put(ex + 3.5, 15, gc); put(ex + 3.5, 16.3, gc); if (L.glasses === 'shades') for (let i = 0; i < 3; i++) { put(ex + i, 15, gc); put(ex + i, 16.3, gc); } }
      }
      if (L.age === 'old') { put(35, 13.3, '#9a9aa2'); put(36, 13, '#9a9aa2'); put(42, 13, '#9a9aa2'); put(43, 13.3, '#9a9aa2'); }
    };
    return rasterize(prims, COLORS, faceFn);
  }

  // ---------- マップ用ミニキャラ（16x20, 3方向×3コマ） ----------
  function mini(p) {
    const L = lookOf(p);
    const W = 18, H = 22;
    const dirs = ['down', 'up', 'left'];
    const sheet = document.createElement('canvas'); sheet.width = W * 3; sheet.height = H * 3;
    const sx = sheet.getContext('2d');
    const C = { s: L.skin, h: L.hair, c: L.coat || L.top, d: U.shade(L.coat || L.top, -.15), p: L.bottom, b: L.shoes, k: L.hatC || L.top, w: '#ffffff', e: '#2b2433', g: L.bag ? '#c8743a' : null };
    dirs.forEach((dir, di) => {
      for (let f = 0; f < 3; f++) {
        const g = new Array(W * H).fill(null);
        const R = (x, y, w, hh, col) => { if (!col) return; for (let j = y; j < y + hh; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < W && j < H) g[j * W + i] = col; };
        const step = f === 0 ? 0 : f === 1 ? 1 : -1;
        const bob = f === 0 ? 0 : 1;
        // 脚
        if (dir === 'left') { R(7 - step, 16, 2, 3 - Math.max(0, -step), C.p); R(10 + step, 16, 2, 3 - Math.max(0, step), C.p); R(6 - step, 19 - Math.max(0, -step), 3, 1, C.b); R(9 + step, 19 - Math.max(0, step), 3, 1, C.b); }
        else { R(6, 16, 2, 3 - (step > 0 ? 1 : 0), C.p); R(10, 16, 2, 3 - (step < 0 ? 1 : 0), C.p); R(6, 19 - (step > 0 ? 1 : 0), 2, 1, C.b); R(10, 19 - (step < 0 ? 1 : 0), 2, 1, C.b); }
        // 胴
        const by = 10 + bob;
        R(5, by, 8, 6, C.c); R(5, by + 4, 8, 1, C.d);
        if (dir === 'left') { R(8 - step, by + 1, 2, 4, C.d); R(8 - step, by + 5, 2, 1, C.s); }
        else { R(4, by + 1 - (step > 0 ? 1 : 0), 1, 4, C.c); R(13, by + 1 - (step < 0 ? 1 : 0), 1, 4, C.c); R(4, by + 5 - (step > 0 ? 1 : 0), 1, 1, C.s); R(13, by + 5 - (step < 0 ? 1 : 0), 1, 1, C.s); }
        if (C.g && dir === 'up') R(6, by + 1, 6, 4, C.g);
        // 頭
        const hy = 2 + bob;
        R(4, hy + 1, 10, 7, C.s); R(5, hy, 8, 1, C.s); R(5, hy + 8, 8, 1, C.s);
        // 髪
        R(4, hy, 10, 3, C.h); R(5, hy - 1, 8, 1, C.h);
        if (dir === 'up') R(4, hy, 10, 9, C.h);
        else if (dir === 'left') { R(8, hy, 6, 7, C.h); R(4, hy + 3, 2, 1, C.s); }
        else { R(4, hy + 3, 1, 3, C.h); R(13, hy + 3, 1, 3, C.h); }
        if (L.g === 'f' && (L.hairStyle === 'long' || L.hairStyle === 'twin')) { if (dir !== 'left') { R(3, hy + 3, 1, 7, C.h); R(14, hy + 3, 1, 7, C.h); } else R(12, hy + 3, 3, 7, C.h); }
        if (L.hairStyle === 'pony' && dir !== 'down') R(dir === 'left' ? 14 : 8, hy + 2, 2, 6, C.h);
        // 帽子
        if (L.hat) { R(4, hy - 1, 10, 3, C.k); if (dir === 'down') R(3, hy + 2, 12, 1, C.k); if (dir === 'left') R(2, hy + 2, 6, 1, C.k); }
        // 目
        if (dir === 'down') { R(6, hy + 4, 1, 2, C.e); R(11, hy + 4, 1, 2, C.e); }
        if (dir === 'left') R(5, hy + 4, 1, 2, C.e);
        // 陰影＋アウトライン
        const img = sx.createImageData(W, H);
        const fin = g.slice();
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const k = y * W + x;
          if (g[k]) { if (!g[k + 1] || x === W - 1 || !g[k + W]) fin[k] = U.shade(g[k], -.1); continue; }
          if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const xx = x + a, yy = y + b; return xx >= 0 && yy >= 0 && xx < W && yy < H && g[yy * W + xx]; })) fin[k] = '#2b2433';
        }
        fin.forEach((c, k) => { if (!c) return; const [r, gg, b] = U.hexToRgb(c); img.data.set([r, gg, b, 255], k * 4); });
        sx.putImageData(img, f * W, di * H);
      }
    });
    return { sheet, W, H };
  }

  return { body, mini, lookOf, roleOf, N };
})();
