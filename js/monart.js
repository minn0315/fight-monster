'use strict';
// ===== ファイモン ドット絵ジェネレーター v2（携帯機世代の高密度ドット風） =====
// 64x64 / 3/4斜め向き / 立体ライティング(4階調+色相シフト) / 色付きアウトライン / 内側の輪郭線
const MonArt = (() => {
  const N = 64;
  const LIGHT = (() => { const v = [-0.55, -0.7, 0.5]; const l = Math.hypot(...v); return v.map(x => x / l); })();

  const TYPE_ACC = {
    normal: ['#f4d9a8', '#fff4dc'], fire: ['#ff5a1f', '#ffe15a'], water: ['#5ac0ff', '#e0f6ff'], grass: ['#4cbf45', '#f2e46a'],
    electric: ['#2b2b33', '#fff27a'], ice: ['#c4f4ff', '#ffffff'], fighting: ['#e0322b', '#f4f0e8'], poison: ['#c45bd8', '#8ee05a'],
    ground: ['#f0e2bc', '#a8763e'], flying: ['#ffffff', '#ffc94a'], psychic: ['#ff3d7f', '#ffd6ec'], bug: ['#3c3c2c', '#e8f27a'],
    rock: ['#8a7a4a', '#d9cc98'], ghost: ['#b48af0', '#ff5c9e'], dragon: ['#f3e6c8', '#ffcf3a'], dark: ['#e33b3b', '#2a2030'],
    steel: ['#8a98b0', '#f2f5fa'], fairy: ['#ff8fc8', '#ffffff'],
  };
  const IRIS = ['#e8434a', '#3b7dd8', '#3fae49', '#ffb02e', '#8a5cff', '#2b2433', '#c8a000', '#00a8a8'];

  // ---------- 色ランプ（影は寒色・光は暖色へ色相シフト） ----------
  function ramp(hex) {
    const [h, s, l] = U.rgbToHsl(...U.hexToRgb(hex));
    const toward = (hh, target, k) => { let d = ((target - hh + 540) % 360) - 180; return hh + d * k; };
    return [
      U.hsl(toward(h, 245, .14), Math.min(1, s * 1.05 + .05), Math.max(.06, l - .24)),
      U.hsl(toward(h, 245, .06), s, Math.max(.1, l - .11)),
      U.hsl(h, s, l),
      U.hsl(toward(h, 55, .08), s * .95, Math.min(.92, l + .1)),
      U.hsl(toward(h, 55, .12), s * .7, Math.min(.97, l + .2)),
    ];
  }
  function outlineOf(hex) { const [h, s, l] = U.rgbToHsl(...U.hexToRgb(hex)); return U.hsl((h * .7 + 245 * .3), Math.min(1, s * .6 + .15), Math.min(.16, l * .3 + .05)); }

  function gen(sp) {
    const s = sp.sprite || {};
    const seed = (s.seed || 1) >>> 0;
    const r = U.rng(seed);
    const cr = U.rng((seed * 31 + 7) >>> 0);
    const t1 = sp.types[0], t2 = sp.types[1] || null;
    const size = U.clamp(s.size || 1, 1, 4);
    const plan = s.plan || 'blob';
    const sc = [0, .86, 1.0, 1.1, 1.14][size];
    const headK = [0, 1.22, 1.05, .92, .95][size];
    const GROUND = 60;

    // ---------- プリミティブ ----------
    const prims = [];
    const X = x => 32 + x * sc, Y = h => GROUND - h * sc, Z = z => z * sc;
    function E(x, h, z, rx, ry, rz, role, o = {}) { prims.push(Object.assign({ k: 'e', cx: X(x), cy: Y(h), cz: Z(z), rx: Math.max(.8, rx * sc), ry: Math.max(.8, ry * sc), rz: Math.max(.8, (rz || Math.min(rx, ry)) * sc), role }, o)); return prims.length - 1; }
    function C(x1, h1, z1, x2, h2, z2, ra, rb, role, o = {}) { prims.push(Object.assign({ k: 'c', ax: X(x1), ay: Y(h1), az: Z(z1), bx: X(x2), by: Y(h2), bz: Z(z2), ra: Math.max(.6, ra * sc), rb: Math.max(.45, rb * sc), role }, o)); return prims.length - 1; }
    function PG(pts, z, role, o = {}) { prims.push(Object.assign({ k: 'p', pts: pts.map(([x, h]) => [X(x), Y(h)]), z: Z(z), role }, o)); return prims.length - 1; }
    const rv = (a, b) => a + r() * (b - a);
    const chance = p => r() < p;

    // 骨格情報（アクセサリー配置用）
    let HEAD = null, BODY = null, TAILP = null, BACK = null, FACEDIR = -1;
    const far = { far: true };

    // ---------- 体型 ----------
    if (plan === 'biped') {
      const legH = rv(5, 9), bw = rv(8, 12), bh = rv(9, 13);
      C(2, legH, -5, 3, 1, -5, 3.2, 3, 'body', far); E(3.5, .8, -5, 4, 2, 3, 'body', far);           // 奥の足
      const bodyH = legH + bh * .8;
      BODY = { x: 1, h: bodyH, z: 0, rx: bw, ry: bh };
      E(1, bodyH, 0, bw, bh, bw * .9, 'body');
      E(-1.5, bodyH - 1, 4, bw * .62, bh * .7, bw * .5, 'belly');
      C(-3, legH, 5, -3.5, 1, 5, 3.6, 3.3, 'body'); E(-4.5, .9, 6, 4.6, 2.2, 3.2, 'body');            // 手前の足
      C(bw - 1, bodyH + bh * .4, -4, bw + 4, bodyH - 2, -4, 2.6, 2.2, 'body', far);                 // 奥の腕
      const hr = rv(9, 12) * headK, hh = bodyH + bh * .75 + hr * .7;
      HEAD = { x: -1.5, h: hh, z: 3, r: hr, ry: hr * rv(.85, 1) };
      E(HEAD.x, hh, 3, hr, HEAD.ry, hr, 'body', { head: true });
      C(-bw + 1, bodyH + bh * .35, 6, -bw - 3, bodyH - 3, 8, 2.8, 2.4, 'body');                       // 手前の腕
      E(-bw - 3.5, bodyH - 4, 8, 2.8, 2.6, 2.6, 'body');
      BACK = { x: bw * .6, h: bodyH + bh * .6 }; TAILP = { x: bw + 2, h: bodyH - bh * .4 };
    } else if (plan === 'quad') {
      const bl = rv(15, 19), bh = rv(7, 9), legH = rv(6, 9);
      const by = legH + bh * .7;
      C(9, by - 2, -5, 10, 1, -5, 2.8, 2.6, 'body', far); C(-6, by - 2, -5, -6.5, 1, -5, 2.8, 2.6, 'body', far);
      BODY = { x: 2, h: by, z: 0, rx: bl, ry: bh };
      E(2, by, 0, bl, bh, bh * 1.15, 'body');
      E(0, by - 3.5, 3, bl * .65, bh * .5, bh * .6, 'belly');
      C(11, by - 2, 5, 12, 1, 5, 3.1, 2.9, 'body'); C(-5, by - 2, 6, -6, 1, 6, 3.2, 3, 'body');
      E(12.5, .9, 5.5, 3.4, 1.6, 2.4, 'dark'); E(-6.5, .9, 6.5, 3.4, 1.6, 2.4, 'dark');
      const hr = rv(8, 10.5) * headK;
      HEAD = { x: -bl + 3, h: by + bh * .9 + hr * .45, z: 5, r: hr, ry: hr * .92 };
      C(-bl * .55, by + 2, 3, HEAD.x + 2, HEAD.h - 3, 4, bh * .7, hr * .6, 'body');
      E(HEAD.x, HEAD.h, HEAD.z, hr, HEAD.ry, hr, 'body', { head: true });
      E(HEAD.x - hr * .55, HEAD.h - hr * .35, HEAD.z + hr * .55, hr * .5, hr * .38, hr * .45, 'belly', { snout: true });
      BACK = { x: 4, h: by + bh * .85 }; TAILP = { x: bl + 1, h: by + 2 };
    } else if (plan === 'bird') {
      const bh = rv(9, 12);
      C(1, 7, -3, 3, 1, -3, 1, 1, 'dark', far); C(-2, 7, 3, -3, 1, 3, 1.1, 1.1, 'dark');
      E(3, .6, -3, 2.8, 1, 2, 'dark', far); E(-3.5, .6, 3, 2.8, 1, 2, 'dark');
      // 奥の翼
      PG([[6, 18], [22, 32], [25, 24], [18, 12], [8, 10]], -6, 'sec', far);
      BODY = { x: 1, h: 7 + bh, z: 0, rx: bh * .85, ry: bh };
      E(1, 7 + bh, 0, bh * .85, bh, bh * .8, 'body');
      E(-2, 5 + bh, 4, bh * .5, bh * .65, bh * .45, 'belly');
      // 尾羽
      PG([[8, 9 + bh * .5], [20, 4], [21, 9], [18, 13], [9, 12 + bh * .5]], -2, 'sec');
      const hr = rv(7.5, 9) * headK;
      HEAD = { x: -3, h: 7 + bh * 1.75 + hr * .5, z: 3, r: hr, ry: hr * .95 };
      E(HEAD.x, HEAD.h, HEAD.z, hr, HEAD.ry, hr, 'body', { head: true });
      C(HEAD.x - hr * .8, HEAD.h - 1, HEAD.z + 4, HEAD.x - hr - 6, HEAD.h - 2.5, HEAD.z + 4, 2.3, .5, 'acc2', { beak: true });
      // 手前の翼（持ち上げ）
      PG([[-4, 7 + bh * 1.2], [-22, 7 + bh * 2.2], [-25, 7 + bh * 1.4], [-20, 7 + bh * .7], [-8, 7 + bh * .4]], 7, 'sec');
      for (let i = 0; i < 3; i++) C(-8 - i * 5, 7 + bh * (.7 + i * .15), 7.5, -14 - i * 4, 7 + bh * (1.2 + i * .25), 7.5, .7, .4, 'sec2');
      BACK = { x: 4, h: 7 + bh * 1.6 }; TAILP = null;
    } else if (plan === 'serpent') {
      const w = rv(5, 7);
      E(4, 3.5, -2, 16, 4.5, 6, 'body', far);
      C(14, 5, 0, 6, 13, 2, w, w * .9, 'body');
      C(6, 13, 2, -6, 18, 3, w * .95, w * .85, 'body');
      C(-6, 18, 3, -2, 28, 3, w * .85, w * .75, 'body');
      C(-2, 28, 3, -6, 35, 4, w * .75, w * .7, 'body');
      C(10, 6, 5, 0, 12, 6, w * .45, w * .4, 'belly'); C(0, 14, 6, -3, 24, 6, w * .4, w * .35, 'belly');
      C(16, 3, 0, 26, 7, -2, w * .6, .6, 'body');
      const hr = rv(7.5, 9.5) * headK;
      HEAD = { x: -7, h: 37 + hr * .3, z: 5, r: hr, ry: hr * .8 };
      E(HEAD.x, HEAD.h, HEAD.z, hr * 1.1, HEAD.ry, hr, 'body', { head: true });
      E(HEAD.x - hr * .7, HEAD.h - hr * .3, HEAD.z + hr * .5, hr * .55, hr * .35, hr * .45, 'belly', { snout: true });
      BODY = { x: 0, h: 20, z: 3, rx: w * 2, ry: 16 }; BACK = { x: 2, h: 30 }; TAILP = { x: 26, h: 7 };
    } else if (plan === 'floaty') {
      const rr = rv(12, 15) * (size === 1 ? 1.05 : 1);
      const cy = 14 + rr;
      C(4, cy - rr * .6, -2, 14, 6, -3, rr * .55, 1.2, 'body');
      C(14, 6, -3, 20, 9, -3, 1.4, .6, 'body');
      BODY = { x: 0, h: cy, z: 0, rx: rr, ry: rr };
      E(0, cy, 0, rr, rr * .95, rr, 'body', { head: true });
      E(-3, cy - rr * .35, rr * .55, rr * .5, rr * .38, rr * .35, 'belly');
      E(rr + 1, cy - 2, -3, 3, 3.6, 2.5, 'body', far); E(-rr - 1.5, cy - 3, 5, 3.2, 3.8, 2.6, 'body');
      HEAD = { x: -2, h: cy + 1, z: 2, r: rr, ry: rr * .95, isBody: true };
      BACK = { x: 5, h: cy + rr * .8 }; TAILP = { x: 20, h: 9 };
    } else if (plan === 'bug') {
      for (let i = 0; i < 3; i++) { C(-2 + i * 6, 9, -3, 4 + i * 7, 1, -6, 1.1, .8, 'dark', far); C(-4 + i * 6, 9, 3, -8 + i * 6, 1, 6, 1.2, .9, 'dark'); }
      if (chance(.6)) { PG([[2, 18], [20, 34], [26, 26], [16, 14]], -7, 'wing', far); }
      E(9, 11, -2, 11, 8, 8, 'body');
      E(9, 9, 1, 7, 4, 6, 'belly');
      E(-2, 12, 2, 6.5, 6, 6, 'body2');
      const hr = rv(6.5, 8) * headK;
      HEAD = { x: -9, h: 16 + hr * .3, z: 4, r: hr, ry: hr * .9 };
      E(HEAD.x, HEAD.h, HEAD.z, hr, HEAD.ry, hr, 'body', { head: true });
      C(HEAD.x - hr * .6, HEAD.h - hr * .5, HEAD.z + 4, HEAD.x - hr - 4, HEAD.h - hr * .8, HEAD.z + 5, 1.3, .4, 'dark');
      C(HEAD.x - hr * .1, HEAD.h + hr * .7, HEAD.z, HEAD.x - hr * .6, HEAD.h + hr * 1.9, HEAD.z - 1, .7, .5, 'dark');
      C(HEAD.x + hr * .4, HEAD.h + hr * .7, HEAD.z - 2, HEAD.x + hr * .5, HEAD.h + hr * 1.9, HEAD.z - 3, .7, .5, 'dark', far);
      E(HEAD.x - hr * .6, HEAD.h + hr * 2, HEAD.z, 1.4, 1.4, 1.4, 'acc2');
      if (chance(.7)) PG([[-2, 16], [-14, 32], [-6, 34], [4, 20]], 8, 'wing');
      BODY = { x: 9, h: 11, z: 0, rx: 11, ry: 8 }; BACK = { x: 6, h: 18 }; TAILP = null;
    } else if (plan === 'fish') {
      const bl = rv(14, 17), bh = rv(10, 13), cy = 8 + bh;
      PG([[bl - 2, cy], [bl + 11, cy + 9], [bl + 8, cy], [bl + 11, cy - 9]], -1, 'sec');
      E(0, cy, 0, bl, bh, bh * .8, 'body', { head: true });
      E(-3, cy - bh * .4, 5, bl * .65, bh * .45, bh * .4, 'belly');
      PG([[-2, cy + bh - 1], [6, cy + bh + 8], [10, cy + bh - 1]], -1, 'sec');
      PG([[-4, cy - 3], [2, cy - 10], [5, cy - 4]], 7, 'sec');
      HEAD = { x: -bl * .45, h: cy + 2, z: 3, r: bh * .8, ry: bh * .7, isBody: true };
      BODY = { x: 0, h: cy, z: 0, rx: bl, ry: bh }; BACK = { x: 2, h: cy + bh }; TAILP = null;
    } else { // blob
      const rw = rv(13, 16), rh = rv(11, 14);
      E(-5, 1.2, 4, 4.4, 2.4, 3.2, 'body'); E(6, 1.2, -3, 4, 2.2, 3, 'body', far);
      BODY = { x: 0, h: rh + 1, z: 0, rx: rw, ry: rh };
      E(0, rh + 1, 0, rw, rh, rw * .9, 'body', { head: true });
      E(-3, rh * .75, rw * .5, rw * .55, rh * .5, rw * .35, 'belly');
      if (chance(.6)) { E(-rw - 1, rh * .8, 5, 3, 3.6, 2.6, 'body'); E(rw, rh * .9, -4, 2.6, 3.2, 2.4, 'body', far); }
      HEAD = { x: -3, h: rh * 1.25, z: 2, r: rw * .85, ry: rh * .8, isBody: true };
      BACK = { x: 4, h: rh * 2 }; TAILP = { x: rw, h: rh * .6 };
    }
    const top = HEAD.h + HEAD.ry;

    // ---------- しっぽ ----------
    function tail(kind) {
      if (!TAILP) return;
      const { x, h } = TAILP;
      if (kind === 'flame') { C(x, h, -4, x + 9, h + 8, -5, 2.6, 2, 'body'); flame(x + 10, h + 11, -5, 1.1); }
      else if (kind === 'ember') { C(x, h, -4, x + 9, h + 4, -5, 2.6, 1.6, 'body'); E(x + 10, h + 4.5, -5, 2.2, 2.2, 2, 'acc', { emit: true }); }
      else if (kind === 'plug') { C(x, h, -4, x + 7, h + 3, -4, 1.4, 1.4, 'dark'); C(x + 7, h + 3, -4, x + 11, h + 9, -4, 1.4, 1.4, 'dark'); E(x + 12, h + 11, -4, 3, 2.4, 2.4, 'metal'); C(x + 13, h + 12, -4, x + 15, h + 15, -4, .6, .6, 'acc2'); C(x + 11, h + 13, -4, x + 12, h + 16, -4, .6, .6, 'acc2'); }
      else if (kind === 'bolt') { C(x, h, -4, x + 6, h + 6, -4, 2, 2, 'body'); C(x + 6, h + 6, -4, x + 2, h + 10, -4, 2.2, 2.2, 'acc2'); C(x + 2, h + 10, -4, x + 10, h + 18, -4, 2.8, 3.4, 'acc2'); }
      else if (kind === 'leaf') { C(x, h, -4, x + 8, h + 6, -4, 2, 1.4, 'body'); leaf(x + 9, h + 10, -4, 1, .6); }
      else if (kind === 'fluff') { C(x, h, -4, x + 7, h + 6, -4, 2.2, 3, 'body'); E(x + 9, h + 9, -4, 5, 5, 4, 'belly'); }
      else if (kind === 'spike') { C(x, h, -4, x + 10, h + 3, -5, 3, 1.2, 'body'); C(x + 6, h + 4, -4, x + 8, h + 9, -4, 1.4, .3, 'horn'); }
      else { C(x, h, -4, x + 8, h + 5, -4, 2.4, 1.6, 'body'); C(x + 8, h + 5, -4, x + 12, h + 11, -4, 1.6, .7, 'body'); }
    }
    function flame(x, h, z, k = 1) {
      C(x, h - 3 * k, z, x - 1, h + 8 * k, z, 4 * k, .6, 'acc', { emit: true });
      C(x + 2.5 * k, h - 2 * k, z - 1, x + 4 * k, h + 5 * k, z - 1, 2.6 * k, .5, 'acc', { emit: true });
      C(x - 2.5 * k, h - 2 * k, z + 1, x - 4.5 * k, h + 4 * k, z + 1, 2.4 * k, .5, 'acc', { emit: true });
      C(x, h - 2.5 * k, z + 2, x, h + 3 * k, z + 2, 2.2 * k, .5, 'acc2', { emit: true });
    }
    function leaf(x, h, z, k = 1, tilt = 0) {
      const L = 9 * k;
      PG([[x, h], [x - L * .35 + tilt * 4, h + L * .5], [x + tilt * 6, h + L], [x + L * .35 + tilt * 4, h + L * .5]], z, 'acc');
      C(x, h, z + .5, x + tilt * 6, h + L * .9, z + .5, .45, .3, 'acc3');
    }
    function horn(x, h, z, dx, dh, w, role = 'horn') { C(x, h, z, x + dx, h + dh, z, w, .35, role); }
    function ear(x, h, z, dx, dh, w, inner = 'belly', f) { C(x, h, z, x + dx, h + dh, z, w, .5, 'body', f); if (!f) C(x + dx * .15, h + dh * .2, z + 1.2, x + dx * .75, h + dh * .7, z + 1.2, w * .5, .3, inner); }
    function spikesAlong(n, role = 'horn') { if (!BACK) return; for (let i = 0; i < n; i++) { const x = BACK.x - 4 + i * 4, h = BACK.h - i * 1.5; horn(x, h - 1, -3, 2.5, 5 + (i % 2) * 2, 1.8, role); } }

    // ---------- ぞくせい別パーツ ----------
    const hx = HEAD.x, hz = HEAD.z, hr = HEAD.r;
    function accessories(t, main) {
      const q = r();
      switch (t) {
        case 'normal':
          if (!HEAD.isBody || chance(.7)) { ear(hx - hr * .55, top - 2, hz + 1, -2, 6, 2.6); ear(hx + hr * .45, top - 2, hz - 3, 2, 6, 2.4, 'belly', far); }
          if (main) tail(q < .5 ? 'fluff' : 'plain');
          if (chance(.5)) { for (let i = 0; i < 3; i++) E(hx - 2 + i * 2.5, top - .5, hz - 1, 2.6, 2.2, 2, 'body2'); }
          break;
        case 'fire':
          if (q < .5) flame(hx + 1, top - 1, hz - 2, main ? 1 : .7);
          else for (let i = 0; i < 3; i++) flame(hx + 2 + i * 3, top - 2 - i, hz - 3 - i, .55);
          if (main && BACK) for (let i = 0; i < 3; i++) flame(BACK.x - 3 + i * 4.5, BACK.h - 1 - i, -3, .55 + (i === 1 ? .15 : 0));
          if (main) tail('ember');
          break;
        case 'water':
          PG([[hx + 2, top - 2], [hx + 8, top + 6], [hx + 10, top - 4]], hz - 2, 'sec');
          if (!HEAD.isBody) PG([[hx - hr * .9, HEAD.h], [hx - hr - 6, HEAD.h + 4], [hx - hr - 4, HEAD.h - 3]], hz + 3, 'sec');
          if (main && TAILP) PG([[TAILP.x, TAILP.h], [TAILP.x + 12, TAILP.h + 7], [TAILP.x + 10, TAILP.h - 4]], -3, 'sec');
          break;
        case 'grass':
          if (q < .5) { leaf(hx, top - 1, hz - 1, main ? 1.1 : .8, -.3); leaf(hx + 1, top - 1, hz - 2, .8, .5); }
          else { for (let i = 0; i < 5; i++) { const a = Math.PI * (.15 + i * .18); leaf(hx + Math.cos(a) * hr * 1.05 - 1, HEAD.h - hr * .75, hz - 2 + Math.sin(a) * 3, .55, Math.cos(a) * .9); } }
          if (BACK && chance(.5)) for (let i = 0; i < 3; i++) E(BACK.x - 3 + i * 4, BACK.h, -2, 3.2, 2, 2.6, 'acc3');
          if (main) tail('leaf');
          break;
        case 'electric':
          C(hx - hr * .3, top - 2, hz, hx - hr * .3 - 3, top + 7, hz, .8, .7, 'metal'); E(hx - hr * .3 - 3.2, top + 8.5, hz, 2.6, 2.6, 2.4, 'acc2', { emit: true });
          C(hx + hr * .35, top - 2, hz - 3, hx + hr * .35 + 3, top + 6, hz - 3, .8, .7, 'metal', far); E(hx + hr * .35 + 3.2, top + 7.5, hz - 3, 2.3, 2.3, 2.2, 'acc2', { emit: true, far: true });
          if (BODY) for (let i = 0; i < 2; i++) E(BODY.x + 2 - i * 5, BODY.h + 2 - i * 3, BODY.rx * .75, 3.5, 1, 1, 'acc2', { decal: true });
          if (main) tail('plug');
          break;
        case 'ice':
          for (let i = 0; i < 3; i++) horn(hx - 3 + i * 3.5, top - 2, hz - 1 - i, (i - 1) * 2, 7 - Math.abs(i - 1) * 2, 2.2, 'crystal');
          if (main && BACK) for (let i = 0; i < 3; i++) horn(BACK.x + i * 4, BACK.h - 1, -3, 1.5, 6, 2, 'crystal');
          break;
        case 'fighting':
          if (BODY) E(BODY.x - 1, BODY.h - BODY.ry * .35, 2, BODY.rx * 1.02, 2.2, BODY.rx * .95, 'band');
          C(hx - hr * .9, HEAD.h + hr * .45, hz + 1, hx + hr * .9, HEAD.h + hr * .45, hz - 1, 1.6, 1.6, 'band2');
          if (main) tail('plain');
          break;
        case 'poison':
          for (let i = 0; i < 5; i++) E(BODY.x + rv(-.6, .6) * BODY.rx, BODY.h + rv(-.5, .6) * BODY.ry, BODY.rx * .7, rv(1.6, 2.6), rv(1.6, 2.6), 1, 'acc', { decal: true });
          if (chance(.6)) for (let i = 0; i < 3; i++) horn(hx - 3 + i * 3, top - 1.5, hz - 1, (i - 1) * 2, 4, 1.8, 'acc');
          if (main) tail('spike');
          break;
        case 'ground':
          if (!HEAD.isBody) horn(hx - hr * .75, HEAD.h + 1, hz + hr * .6, -3, 7, 2.4); else horn(hx - 3, top - 1, hz, -1, 6, 2.6);
          if (BACK) for (let i = 0; i < 3; i++) E(BACK.x - 4 + i * 5, BACK.h, -2, 3.6, 2.6, 3, 'rock', { facet: true });
          if (main) tail('spike');
          break;
        case 'flying':
          if (plan !== 'bird') { PG([[BODY.x + 3, BODY.h + 3], [BODY.x + 20, BODY.h + 16], [BODY.x + 22, BODY.h + 8], [BODY.x + 16, BODY.h]], -6, 'wing', far); PG([[BODY.x - 3, BODY.h + 3], [BODY.x - 18, BODY.h + 15], [BODY.x - 20, BODY.h + 8], [BODY.x - 13, BODY.h]], 7, 'wing'); }
          for (let i = 0; i < 3; i++) C(hx + 1 + i * 1.5, top - 1, hz - 2, hx + 4 + i * 3, top + 5 - i, hz - 2, 1.3, .4, 'sec');
          break;
        case 'psychic':
          E(hx - hr * .35, HEAD.h + hr * .5, hz + hr * .85, 2.2, 2.2, 1.4, 'gem', { shiny: true });
          if (chance(.6)) { C(hx - 2, top - 1, hz, hx - 6, top + 6, hz, .8, .6, 'dark'); E(hx - 6.5, top + 7, hz, 2.2, 2.2, 2, 'gem', { shiny: true }); C(hx + 3, top - 1, hz - 3, hx + 6, top + 6, hz - 3, .8, .6, 'dark', far); E(hx + 6.5, top + 7, hz - 3, 2, 2, 2, 'gem', far); }
          if (main) tail('plain');
          break;
        case 'bug':
          if (plan !== 'bug') { C(hx - 2, top - 1, hz, hx - 6, top + 7, hz, .7, .5, 'dark'); E(hx - 6.5, top + 7.5, hz, 1.5, 1.5, 1.5, 'acc2'); C(hx + 2, top - 1, hz - 3, hx + 5, top + 7, hz - 3, .7, .5, 'dark', far); }
          if (plan !== 'bug' && BODY) PG([[BODY.x + 4, BODY.h + 4], [BODY.x + 16, BODY.h + 16], [BODY.x + 18, BODY.h + 6]], -7, 'wing', far);
          break;
        case 'rock':
          if (BACK) for (let i = 0; i < 4; i++) E(BACK.x - 6 + i * 4.5, BACK.h - 1 + (i % 2) * 2, -1, 3.6, 3, 3, 'rock', { facet: true });
          if (main) for (let i = 0; i < 2; i++) E(BODY.x + (i ? BODY.rx * .7 : -BODY.rx * .7), BODY.h + 2, 3, 3, 2.6, 2.4, 'rock', { facet: true });
          break;
        case 'ghost':
          if (TAILP && main) C(TAILP.x - 4, TAILP.h, -2, TAILP.x + 6, TAILP.h + 8, -2, 3, .5, 'body', { alpha: .85 });
          for (let i = 0; i < 2; i++) E(BODY.x + (i ? 14 : -14), BODY.h + 10 + i * 4, i ? -6 : 8, 2.4, 3, 2, 'acc', { emit: true, alpha: .8 });
          break;
        case 'dragon':
          horn(hx + hr * .1, top - 2.5, hz - 1, 5, 8, 2.2); horn(hx + hr * .55, top - 3.5, hz - 4, 6, 7, 1.9, 'horn');
          if (main) { spikesAlong(4, 'sec'); tail('spike'); }
          if (size >= 2 && plan !== 'bird' && BODY) { PG([[BODY.x + 4, BODY.h + 5], [BODY.x + 22, BODY.h + 22], [BODY.x + 24, BODY.h + 10], [BODY.x + 14, BODY.h + 2]], -7, 'wing', far); for (let i = 0; i < 2; i++) C(BODY.x + 4, BODY.h + 5, -6.5, BODY.x + 20 - i * 6, BODY.h + 21 - i * 8, -6.5, .8, .5, 'sec2', far); }
          break;
        case 'dark':
          if (!HEAD.isBody || chance(.6)) { ear(hx - hr * .5, top - 2.5, hz + 1, -3, 9, 2.6, 'dark2'); ear(hx + hr * .45, top - 2.5, hz - 3, 3, 8, 2.4, 'dark2', far); }
          E(hx - hr * .3, HEAD.h + hr * .15, hz + hr * .8, hr * .85, hr * .28, 1, 'mask', { decal: true });
          if (main) tail('plain');
          break;
        case 'steel':
          if (BODY) E(BODY.x - 2, BODY.h, 4, BODY.rx * .55, BODY.ry * .55, BODY.rx * .4, 'metal', { facet: true, shiny: true });
          for (let i = 0; i < 2; i++) E(hx + (i ? 3 : -4), top - .5, hz - i * 3, 2.6, 2, 2, 'metal', { shiny: true });
          if (main && BACK) for (let i = 0; i < 3; i++) horn(BACK.x - 3 + i * 4, BACK.h - 1, -3, 1, 5, 2, 'metal');
          break;
        case 'fairy':
          E(hx + 1, top + 1.5, hz - 1, 3.6, 2.4, 2, 'acc'); E(hx + 6.5, top + 1.5, hz - 2, 3.6, 2.4, 2, 'acc'); E(hx + 3.8, top + 1.4, hz, 1.6, 1.6, 1.6, 'acc2');
          E(hx - hr * .55, HEAD.h - hr * .38, hz + hr * .7, 2, 1.5, 1, 'cheek', { decal: true });
          if (main) tail('fluff');
          break;
      }
    }
    accessories(t1, true);
    if (t2) accessories(t2, false);
    if (size >= 3 && !sp.legendary && BACK && chance(.6)) spikesAlong(3, 'sec');
    if (sp.legendary) {
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .38; C(hx + Math.cos(a) * 4, top + 2, hz - 6, hx + Math.cos(a) * 12, top + 8 + Math.sin(-a) * 2, hz - 6, 1.4, .4, 'gold', { emit: true }); }
      E(BODY.x - 1, BODY.h + 1, BODY.rx * .7, 2.6, 2.6, 1.6, 'gem', { shiny: true });
    }

    // ---------- キャンバスに収まるよう自動フィット ----------
    {
      let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
      const ext = (x0, x1, y0, y1) => { minx = Math.min(minx, x0); maxx = Math.max(maxx, x1); miny = Math.min(miny, y0); maxy = Math.max(maxy, y1); };
      prims.forEach(p => {
        if (p.k === 'e') ext(p.cx - p.rx, p.cx + p.rx, p.cy - p.ry, p.cy + p.ry);
        else if (p.k === 'c') { ext(Math.min(p.ax - p.ra, p.bx - p.rb), Math.max(p.ax + p.ra, p.bx + p.rb), Math.min(p.ay - p.ra, p.by - p.rb), Math.max(p.ay + p.ra, p.by + p.rb)); }
        else p.pts.forEach(([x, y]) => ext(x, x, y, y));
      });
      const target = sp.legendary ? .98 : [0, .64, .8, .94, .98][size];
      const f = Math.min(58 / (maxx - minx), 57 * target / (maxy - miny), 1.6, 58 * (target + .12) / (maxx - minx) * 1.0);
      const mid = (minx + maxx) / 2;
      const tx = x => 32 + (x - mid) * f, ty = y => maxy + 1 > GROUND + 2 ? (GROUND + 1) - (maxy - y) * f : GROUND - (GROUND - y) * f;
      const bottom = Math.max(maxy, GROUND);
      const ty2 = y => (GROUND + 1) - (bottom - y) * f;
      prims.forEach(p => {
        if (p.k === 'e') { p.cx = tx(p.cx); p.cy = ty2(p.cy); p.rx *= f; p.ry *= f; p.rz *= f; p.cz *= f; }
        else if (p.k === 'c') { p.ax = tx(p.ax); p.bx = tx(p.bx); p.ay = ty2(p.ay); p.by = ty2(p.by); p.ra *= f; p.rb *= f; p.az *= f; p.bz *= f; }
        else { p.pts = p.pts.map(([x, y]) => [tx(x), ty2(y)]); p.z *= f; }
      });
      void ty;
    }

    // ---------- 配色 ----------
    const tc = DB.type(t1).color;
    const base = U.shade(tc, (cr() - .5) * .16, (cr() - .5) * .2, (cr() - .5) * 50);
    const secC = t2 ? U.shade(DB.type(t2).color, (cr() - .5) * .08) : U.shade(base, .12, -.05, cr() < .5 ? -35 : 35);
    const bellyC = cr() < .3 ? U.shade(secC, .25, -.2) : U.shade(base, .3, -.3);
    const acc = TYPE_ACC[t1] || ['#fff', '#fff'];
    const COLORS = {
      body: base, body2: U.shade(base, -.06, .05, 12), belly: bellyC, sec: secC, sec2: U.shade(secC, -.12), wing: U.shade(secC, .14, -.1),
      acc: acc[0], acc2: acc[1], acc3: U.shade(acc[0], -.18), acc4: U.shade(acc[0], .1, 0, 40), dark: '#4a4050', dark2: '#2b2433', horn: '#efe4c8', crystal: '#c8f4ff',
      band: U.shade(TYPE_ACC.fighting[0], 0), band2: '#f4f0e8', rock: '#9a8a5a', metal: '#b8c4d8', gem: t1 === 'psychic' ? '#ff3d7f' : '#e8434a', gold: '#ffd23f',
      cheek: t1 === 'fairy' ? '#ff8fc8' : '#ff5a4a', mask: '#2b2433',
    };
    if (t1 === 'fire') COLORS.acc2 = '#ffe15a';
    const RAMP = {}; for (const k in COLORS) RAMP[k] = ramp(COLORS[k]);

    // ---------- ラスタライズ（Zバッファ） ----------
    const depth = new Float32Array(N * N).fill(-1e9), pid = new Int16Array(N * N).fill(-1);
    const nxA = new Float32Array(N * N), nyA = new Float32Array(N * N), nzA = new Float32Array(N * N);
    const decalLayer = new Int16Array(N * N).fill(-1);
    function plot(x, y, z, nx, ny, nz, i, p) {
      if (x < 1 || y < 1 || x > N - 2 || y > N - 2) return;
      const k = y * N + x;
      if (p.decal) { if (pid[k] >= 0 && !prims[pid[k]].decal && Math.abs(depth[k] - z) < 6) decalLayer[k] = i; return; }
      if (z > depth[k]) { depth[k] = z; pid[k] = i; nxA[k] = nx; nyA[k] = ny; nzA[k] = nz; }
    }
    // デカールは最後に
    const order = prims.map((p, i) => i).sort((a, b) => (prims[a].decal ? 1 : 0) - (prims[b].decal ? 1 : 0));
    for (const i of order) {
      const p = prims[i];
      if (p.k === 'e') {
        const x0 = Math.floor(p.cx - p.rx), x1 = Math.ceil(p.cx + p.rx), y0 = Math.floor(p.cy - p.ry), y1 = Math.ceil(p.cy + p.ry);
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const dx = (x + .5 - p.cx) / p.rx, dy = (y + .5 - p.cy) / p.ry, d2 = dx * dx + dy * dy;
          if (d2 > 1) continue;
          const dz = Math.sqrt(1 - d2);
          let nx = dx, ny = dy, nz = dz * (p.rx / p.rz);
          plot(x, y, p.cz + p.rz * dz, nx, ny, nz, i, p);
        }
      } else if (p.k === 'c') {
        const minx = Math.floor(Math.min(p.ax - p.ra, p.bx - p.rb)), maxx = Math.ceil(Math.max(p.ax + p.ra, p.bx + p.rb));
        const miny = Math.floor(Math.min(p.ay - p.ra, p.by - p.rb)), maxy = Math.ceil(Math.max(p.ay + p.ra, p.by + p.rb));
        const vx = p.bx - p.ax, vy = p.by - p.ay, L2 = vx * vx + vy * vy || 1;
        for (let y = miny; y <= maxy; y++) for (let x = minx; x <= maxx; x++) {
          const px = x + .5, py = y + .5;
          const tt = U.clamp(((px - p.ax) * vx + (py - p.ay) * vy) / L2, 0, 1);
          const cx = p.ax + vx * tt, cy = p.ay + vy * tt, rr = p.ra + (p.rb - p.ra) * tt;
          const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy);
          if (d > rr) continue;
          const dz = Math.sqrt(Math.max(0, 1 - (d / rr) ** 2));
          plot(x, y, p.az + (p.bz - p.az) * tt + rr * dz, dx / rr, dy / rr, dz, i, p);
        }
      } else {
        const pts = p.pts; let minx = 99, maxx = -1, miny = 99, maxy = -1;
        pts.forEach(([x, y]) => { minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y); });
        for (let y = Math.floor(miny); y <= Math.ceil(maxy); y++) for (let x = Math.floor(minx); x <= Math.ceil(maxx); x++) {
          let inside = false; const px = x + .5, py = y + .5;
          for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
            const [xa, ya] = pts[a], [xb, yb] = pts[b];
            if ((ya > py) !== (yb > py) && px < (xb - xa) * (py - ya) / (yb - ya) + xa) inside = !inside;
          }
          if (inside) plot(x, y, p.z, -.15, -.35, .92, i, p);
        }
      }
    }

    // ---------- シェーディング ----------
    const out = new Array(N * N).fill(null);
    const toneOf = k => {
      const p = prims[pid[k]];
      let nx = nxA[k], ny = nyA[k], nz = nzA[k];
      if (p.facet) { nx = Math.round(nx * 1.6) / 1.6; ny = Math.round(ny * 1.6) / 1.6; nz = Math.max(.3, Math.round(nz * 1.6) / 1.6); }
      const l = Math.hypot(nx, ny, nz) || 1;
      let I = (nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) / l;
      if (p.far) I -= .28;
      if (p.emit) I = .6 + I * .4;
      let tone = I > .86 ? 4 : I > .6 ? 3 : I > .28 ? 2 : I > -.05 ? 1 : 0;
      if (p.shiny && I > .8) tone = 5;
      return tone;
    };
    for (let k = 0; k < N * N; k++) {
      if (pid[k] < 0) continue;
      const p = prims[pid[k]];
      let role = p.role;
      if (decalLayer[k] >= 0) role = prims[decalLayer[k]].role;
      const tone = toneOf(k);
      out[k] = tone === 5 ? '#ffffff' : RAMP[role][Math.min(4, tone)];
    }
    // 模様（しま・斑点）
    const pat = cr();
    if (pat < .35) {
      const freq = 4 + Math.floor(cr() * 3);
      for (let k = 0; k < N * N; k++) { if (pid[k] < 0) continue; const p = prims[pid[k]]; if (p.role !== 'body' || p.head && !HEAD.isBody) continue; const x = k % N, y = (k / N) | 0; if (((x + y * .3) / freq | 0) % 3 === 0 && nzA[k] > .2) out[k] = RAMP.body2[Math.max(0, toneOf(k) - 1)]; }
    }

    // ---------- 内側の輪郭線（奥行きの段差） ----------
    const lineCol = {};
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      const k = y * N + x; if (pid[k] < 0) continue;
      const pr = prims[pid[k]];
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const k2 = (y + dy) * N + x + dx;
        if (pid[k2] >= 0 && pid[k2] !== pid[k] && depth[k2] > depth[k] + 2.2 && prims[pid[k2]].role !== 'belly' && !prims[pid[k2]].decal) {
          out[k] = U.shade(RAMP[pr.role][0], -.08); break;
        }
      }
    }
    // ---------- 目・口 ----------
    const headIdx = prims.findIndex(p => p.head);
    function pix(x, y, c, onlyHead = true) { x = Math.round(x); y = Math.round(y); if (x < 1 || y < 1 || x > N - 2 || y > N - 2) return; const k = y * N + x; if (pid[k] < 0) return; if (onlyHead && pid[k] !== headIdx && !prims[pid[k]].snout) return; out[k] = c; }
    const H = prims[headIdx];
    const hcx = H.cx, hcy = H.cy, hrx = H.rx, hry = H.ry;
    const faceX = hcx - hrx * .3, eyeY = hcy - hry * (HEAD.isBody ? .15 : .05);
    const eyeStyle = U.pick(['round', 'round', 'tall', 'sharp', 'cute', 'sleepy'], r);
    const iris = (t1 === 'dark' || t1 === 'ghost') ? '#e8243c' : t1 === 'psychic' ? '#ffcf3a' : U.pick(IRIS, r);
    const eh = Math.max(3, Math.round((eyeStyle === 'tall' ? 5 : eyeStyle === 'cute' ? 5 : 4) * Math.max(.75, sc * headK * .9)));
    const ew = Math.max(2, Math.round((eyeStyle === 'cute' ? 4 : 3) * Math.max(.75, sc * headK * .85)));
    const outlineEye = U.shade(RAMP.body[0], -.12);
    function eye(cx, w, hgt, near) {
      const x0 = Math.round(cx - w / 2), y0 = Math.round(eyeY - hgt / 2);
      if (eyeStyle === 'sleepy') { for (let i = 0; i < w + 1; i++) pix(x0 + i, y0 + hgt - 2 + (i === 0 || i === w ? -1 : 0), '#2b2433'); return; }
      for (let y = 0; y < hgt; y++) for (let x = 0; x < w; x++) {
        const edge = (x === 0 || x === w - 1) && (y === 0 || y === hgt - 1);
        if (edge && hgt > 3) continue;
        pix(x0 + x, y0 + y, y >= hgt - 1 ? '#d8d4e4' : '#ffffff');
      }
      // 瞳
      const ix = near ? x0 + Math.max(0, w - 2) - (w > 3 ? 1 : 0) : x0;
      for (let y = 1; y < hgt; y++) for (let x = 0; x < Math.min(2, w); x++) pix(ix + x, y0 + y, y >= hgt - 2 ? '#1c1b2b' : iris);
      pix(ix, y0 + 1, '#ffffff');
      // まぶた・まゆ
      for (let x = -1; x <= w; x++) pix(x0 + x, y0 - 1, outlineEye);
      if (eyeStyle === 'sharp') { pix(x0 + (near ? w : -1), y0, outlineEye); pix(x0 + (near ? w - 1 : 0), y0, outlineEye); }
    }
    if (!(plan === 'fish' && false)) {
      eye(faceX - hrx * .42, Math.max(2, ew - 1), eh, false);
      eye(faceX + hrx * .2, ew, eh, true);
    }
    // 口
    const my = Math.round(eyeY + eh * .5 + 2 + (HEAD.isBody ? 2 : 1));
    const mouthStyle = U.pick(['smile', 'smile', 'fang', 'open', 'line'], r);
    const mx = Math.round(faceX - hrx * .12);
    const mcol = U.shade(RAMP.body[0], -.1);
    if (!prims.some(p => p.beak)) {
      if (mouthStyle === 'open') { for (let x = -1; x <= 2; x++) pix(mx + x, my, mcol); for (let x = 0; x <= 1; x++) { pix(mx + x, my + 1, '#b8283a'); } pix(mx, my + 2, '#ff8a9a'); pix(mx + 1, my + 2, mcol); pix(mx - 1, my + 1, mcol); pix(mx + 2, my + 1, mcol); }
      else if (mouthStyle === 'line') { for (let x = -1; x <= 1; x++) pix(mx + x, my, mcol); }
      else { pix(mx - 2, my - 1, mcol); pix(mx - 1, my, mcol); pix(mx, my, mcol); pix(mx + 1, my, mcol); pix(mx + 2, my - 1, mcol); if (mouthStyle === 'fang') { pix(mx - 1, my + 1, '#ffffff'); pix(mx + 1, my + 1, '#ffffff'); } }
    }
    // 鼻（スナウト）
    const sn = prims.findIndex(p => p.snout);
    if (sn >= 0) { const p = prims[sn]; pix(p.cx - p.rx * .6, p.cy - p.ry * .35, '#2b2433', false); pix(p.cx - p.rx * .6 + 1, p.cy - p.ry * .35, '#2b2433', false); }

    // ---------- 外側アウトライン ----------
    const final = out.slice();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = y * N + x; if (pid[k] >= 0) continue;
      let src = -1;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < N && yy < N && pid[yy * N + xx] >= 0) { src = yy * N + xx; break; } }
      if (src >= 0) { const role = prims[pid[src]].role; final[k] = lineCol[role] || (lineCol[role] = outlineOf(COLORS[role] || base)); }
    }
    // ---------- 出力 ----------
    const cvs = document.createElement('canvas'); cvs.width = N; cvs.height = N;
    const ctx = cvs.getContext('2d'); const img = ctx.createImageData(N, N);
    for (let k = 0; k < N * N; k++) {
      const c = final[k]; if (!c) continue;
      const [R, G, B] = U.hexToRgb(c);
      img.data[k * 4] = R; img.data[k * 4 + 1] = G; img.data[k * 4 + 2] = B;
      img.data[k * 4 + 3] = pid[k] >= 0 && prims[pid[k]].alpha ? Math.round(255 * prims[pid[k]].alpha) : 255;
    }
    ctx.putImageData(img, 0, 0);
    return cvs;
  }
  return { gen, N };
})();
