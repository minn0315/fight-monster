'use strict';
// ===== 手続き型ドット絵ジェネレーター =====
// ファイモン/テイマー/アイコンを seed から自動生成。sprite.image にパスを入れると差し替え可能。
const Sprites = (() => {
  const N = 32;
  const cache = {};
  const ACC = {
    normal: ['#F2C38A', '#FFF1D6'], fire: ['#FF5A1F', '#FFE15A'], water: ['#3FA9F5', '#D8F3FF'], grass: ['#49B843', '#F7E36B'],
    electric: ['#2B2B2B', '#FFF27A'], ice: ['#BFF6FF', '#FFFFFF'], fighting: ['#E0322B', '#FFFFFF'], poison: ['#C45BD8', '#7CE05A'],
    ground: ['#F4E7C5', '#A8763E'], flying: ['#FFFFFF', '#FFC94A'], psychic: ['#FF3D7F', '#FFD6EC'], bug: ['#3C3C2C', '#E8F27A'],
    rock: ['#8A7A4A', '#D9CC98'], ghost: ['#B48AF0', '#FF5C9E'], dragon: ['#F3E6C8', '#FFCF3A'], dark: ['#E33B3B', '#2A2030'],
    steel: ['#7F8EA6', '#F2F5FA'], fairy: ['#FF8FC8', '#FFFFFF'],
  };
  const P = { BODY: 1, BELLY: 2, SEC: 3, ACC: 4, DARK: 5, EYEW: 6, PUPIL: 7, MOUTH: 8, ACC2: 9, CHEEK: 10, GOLD: 11 };

  function typeColor(t) { return (DB.type(t) || {}).color || '#999'; }

  function genMonster(sp) {
    const s = sp.sprite || {};
    const r = U.rng((s.seed || 1) >>> 0);
    const size = s.size || 1;
    const plan = s.plan || 'blob';
    const t1 = sp.types[0], t2 = sp.types[1] || null;
    const sc = [0, .74, .87, .97, 1.02][U.clamp(size, 1, 4)];
    const grid = new Uint8Array(N * N);
    const get = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? 0 : grid[y * N + x];
    const set = (x, y, p) => { if (x < 1 || y < 1 || x > N - 2 || y > N - 2) return; grid[y * N + x] = p; grid[y * N + (N - 1 - x)] = p; };
    const lift = (plan === 'floaty' || plan === 'bird' || plan === 'fish') ? 1.5 : 0;
    const GY = 30 - lift * sc;
    const toY = hh => GY - hh * sc;
    // 楕円（左右対称）
    function E(dx, hh, rx, ry, part, mode) {
      const cx = dx * sc, cy = toY(hh), Rx = Math.max(.9, rx * sc), Ry = Math.max(.9, ry * sc);
      for (let y = 0; y < N; y++) for (let x = 0; x < N / 2; x++) {
        const px = 16 - (x + .5), py = y + .5;
        const a = ((px - cx) / Rx) ** 2 + ((py - cy) / Ry) ** 2, b = ((px + cx) / Rx) ** 2 + ((py - cy) / Ry) ** 2;
        if (a <= 1 || b <= 1) {
          const cur = grid[y * N + x];
          if (mode === 'over' && cur === 0) continue;
          if (mode === 'under' && cur !== 0) continue;
          if (mode === 'body' && cur !== P.BODY) continue;
          set(x, y, part);
        }
      }
    }
    // 三角形（dx, hh 座標）
    function T(a, b, c, part, mode) {
      const pts = [a, b, c].map(p => [p[0] * sc, toY(p[1])]);
      const sign = (p1, p2, p3) => (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1]);
      for (let y = 0; y < N; y++) for (let x = 0; x < N / 2; x++) {
        const p = [16 - (x + .5), y + .5];
        const d1 = sign(p, pts[0], pts[1]), d2 = sign(p, pts[1], pts[2]), d3 = sign(p, pts[2], pts[0]);
        const neg = d1 < 0 || d2 < 0 || d3 < 0, pos = d1 > 0 || d2 > 0 || d3 > 0;
        if (!(neg && pos)) {
          const cur = grid[y * N + x];
          if (mode === 'over' && cur === 0) continue;
          if (mode === 'under' && cur !== 0) continue;
          set(x, y, part);
        }
      }
    }
    function L(a, b, part) {
      const x1 = 16 - a[0] * sc, y1 = toY(a[1]), x2 = 16 - b[0] * sc, y2 = toY(b[1]);
      const n = Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) * 1.5) + 1;
      for (let i = 0; i <= n; i++) { const t = i / n; set(Math.floor(x1 + (x2 - x1) * t), Math.floor(y1 + (y2 - y1) * t), part); }
    }
    let H = { h: 12, rx: 5, ry: 4 }; let B = { h: 6, rx: 6, ry: 5 };
    const rv = () => r();
    // ---- 体型 ----
    if (plan === 'blob') {
      const bw = 7.5 + rv() * 3.5, bh = 6.5 + rv() * 3.5;
      if (rv() < .5) E(bw * .95, bh * .85, 1.8, 2.6, P.BODY);
      E(bw * .5, 1.2, 2.3, 1.7, P.BODY);
      E(0, bh + .5, bw, bh, P.BODY);
      E(0, bh * .6, bw * .55, bh * .5, P.BELLY, 'body');
      B = { h: bh, rx: bw, ry: bh }; H = { h: bh * 1.15, rx: bw * .85, ry: bh * .9 };
    } else if (plan === 'biped') {
      const legH = 3 + rv() * 2, bry = 4.3 + rv() * 2, brx = 4.3 + rv() * 2.5;
      E(2.3 + rv() * 1.5, legH * .6, 2, legH * .7 + .6, P.BODY);
      const bh = legH + bry * .9;
      E(brx + .8, bh + .3, 1.7, 3.3, P.BODY);
      E(0, bh, brx, bry, P.BODY);
      E(0, bh - .5, brx * .6, bry * .7, P.BELLY, 'body');
      const hrx = 4.5 + rv() * 2.5, hry = 4 + rv() * 2, hh = bh + bry + hry * .55;
      E(0, hh, hrx, hry, P.BODY);
      B = { h: bh, rx: brx, ry: bry }; H = { h: hh, rx: hrx, ry: hry };
    } else if (plan === 'quad') {
      const brx = 8.5 + rv() * 2, bry = 3.8 + rv() * 1.5;
      E(3 + rv(), 1.6, 1.7, 2.4, P.BODY); E(brx - 1.5, 1.6, 1.7, 2.4, P.BODY);
      E(0, 4.6, brx, bry, P.BODY);
      E(0, 4, brx * .45, bry * .6, P.BELLY, 'body');
      const hrx = 5 + rv() * 1.6, hry = 4.4 + rv() * 1.2, hh = 4.6 + bry + hry * .7;
      E(0, hh, hrx, hry, P.BODY);
      E(0, hh - hry * .45, hrx * .45, hry * .35, P.BELLY, 'body');
      B = { h: 4.6, rx: brx, ry: bry }; H = { h: hh, rx: hrx, ry: hry };
    } else if (plan === 'bird') {
      const wspan = 12 + rv() * 2.5;
      T([3.5, 9], [wspan, 15 + rv() * 3], [7, 3], P.SEC);
      T([5, 8], [wspan - 1.5, 9 + rv() * 2], [7, 3], P.SEC);
      E(2, .8, 1.3, 1.1, P.ACC2);
      const brx = 4.6 + rv() * 1.6, bry = 5 + rv() * 1.5;
      E(0, 6.3, brx, bry, P.BODY);
      E(0, 5.8, brx * .6, bry * .7, P.BELLY, 'body');
      const hh = 6.3 + bry + 2.5;
      E(0, hh, 4.3 + rv(), 3.9 + rv() * .6, P.BODY);
      if (rv() < .6) T([0, hh + 3.2 + rv() * 3], [1.8, hh + 1.6], [0, hh + 1.5], P.BODY);
      B = { h: 6.3, rx: brx, ry: bry }; H = { h: hh, rx: 4.3, ry: 3.9, beak: true };
    } else if (plan === 'serpent') {
      E(0, 2.6, 8 + rv() * 2, 2.8, P.BODY);
      E(0, 7, 5.5 + rv(), 3, P.BODY);
      E(0, 11.5, 3.3, 4, P.BODY);
      E(0, 9, 1.8, 6, P.BELLY, 'body');
      const hh = 17.5 + rv() * 1.5;
      E(0, hh, 5 + rv() * 1.5, 4 + rv(), P.BODY);
      B = { h: 7, rx: 5.5, ry: 3 }; H = { h: hh, rx: 5, ry: 4 };
    } else if (plan === 'floaty') {
      const rx = 6.8 + rv() * 2.2, ry = 6.3 + rv() * 2;
      T([0, 8], [4.5, 9], [.6, 1], P.BODY);
      E(rx + 1.6, 12, 1.5, 2.3, P.BODY);
      E(0, 13.5, rx, ry, P.BODY);
      E(0, 11.5, rx * .55, ry * .5, P.BELLY, 'body');
      B = { h: 13.5, rx, ry }; H = { h: 14.5, rx, ry };
    } else if (plan === 'bug') {
      for (let i = 0; i < 3; i++) L([3, 4 + i * 2.6], [8 + i * 1.2, 1.5 + i * 3.2], P.DARK);
      if (rv() < .55) E(5.5, 12, 4, 5.5, P.SEC);
      E(0, 4.6, 5 + rv() * 1.5, 4.6, P.BODY);
      E(0, 10, 4, 3, P.BODY);
      const hh = 15, hrx = 4.2 + rv();
      E(0, hh, hrx, 3.8, P.BODY);
      L([1.5, hh + 3], [4 + rv() * 2, hh + 8 + rv() * 2], P.DARK);
      E(0, 4.6, 3, 2.5, P.BELLY, 'body');
      B = { h: 10, rx: 4, ry: 3 }; H = { h: hh, rx: hrx, ry: 3.8, noEars: true };
    } else { // fish
      T([5, 10], [11, 13.5], [10, 6], P.SEC);
      T([0, 3], [5.5, -.5], [0, 5], P.SEC);
      E(0, 9.5, 6 + rv(), 8 + rv(), P.BODY);
      T([0, 17], [2, 20.5], [0, 22.5], P.SEC);
      E(0, 7.5, 3.5, 5, P.BELLY, 'body');
      B = { h: 9.5, rx: 6, ry: 8 }; H = { h: 11.5, rx: 6, ry: 6, noEars: true };
    }
    const top = H.h + H.ry;
    // ---- ぞくせい別アクセサリー ----
    function acc(t, strong) {
      const q = rv();
      switch (t) {
        case 'normal':
          if (!H.noEars) { E(H.rx * .7, top - .5, 2.3, 2.3, P.BODY); E(H.rx * .7, top - .4, 1, 1, P.ACC, 'over'); }
          break;
        case 'fire':
          T([0, top + 4 + q * 3], [2.6, top - .5], [0, top - 1.5], P.ACC);
          T([0, top + 2 + q * 1.5], [1.2, top - .3], [0, top - 1], P.ACC2, 'over');
          if (strong) { T([B.rx + 1, B.h + 3], [B.rx + 3.5, B.h + 7], [B.rx + .5, B.h], P.ACC, 'under'); }
          break;
        case 'water':
          T([0, top + 3.5], [1.8, top - 1], [0, top - 1.5], P.SEC);
          if (!H.noEars) T([H.rx - .5, H.h + 1], [H.rx + 3, H.h + 2.8], [H.rx, H.h - 1.5], P.SEC, 'under');
          break;
        case 'grass':
          if (q < .5) { L([0, top - .5], [0, top + 1.5], P.ACC); E(1.6, top + 2.3, 1.7, 1.3, P.ACC); }
          else { E(B.rx * .7, B.h + B.ry * .8, 2.4, 2, P.ACC, 'under'); E(0, top + .6, 2.4, 1.6, P.ACC); E(0, top + .9, .9, .9, P.ACC2); }
          break;
        case 'electric':
          if (!H.noEars) {
            T([H.rx * .5, top - 1.2], [H.rx * .85 + 1.6, top + 5.5], [H.rx * .85 + .4, top - 2], P.BODY);
            T([H.rx * .85 + .9, top + 3.4], [H.rx * .85 + 1.6, top + 5.5], [H.rx * .85 + .4, top + 3.4], P.DARK, 'over');
          }
          E(H.rx * .62, H.h - 1.8, 1.2, 1, P.CHEEK, 'over');
          break;
        case 'ice':
          T([.4, top + 4.5 + q * 2], [2.2, top - 1], [0, top - 1], P.ACC);
          T([H.rx * .7, top + 2.5], [H.rx * .7 + 1.5, top - 1], [H.rx * .7 - 1, top - 1], P.ACC);
          break;
        case 'fighting': {
          const by = Math.round(toY(H.h + H.ry * .45));
          for (let x = 0; x < N / 2; x++) if (get(x, by) === P.BODY) set(x, by, P.ACC);
          if (strong) E(B.rx + 1.3, B.h - .5, 2.2, 2.2, P.BELLY);
          break;
        }
        case 'poison':
          for (let i = 0; i < 3; i++) E(rv() * B.rx * .9, B.h + (rv() - .4) * B.ry * 1.6, .9 + rv() * .6, .9 + rv() * .6, P.ACC, 'body');
          break;
        case 'ground':
          T([0, top + 2.8], [1.3, H.h + H.ry * .4], [0, H.h + H.ry * .2], P.ACC);
          if (strong) for (let i = 0; i < 3; i++) T([B.rx * .3 + i * 1.5, B.h + B.ry + 1.8], [B.rx * .3 + i * 1.5 + 1, B.h + B.ry - .8], [B.rx * .3 + i * 1.5 - 1, B.h + B.ry - .8], P.SEC, 'under');
          break;
        case 'flying':
          if (plan !== 'bird') T([B.rx * .6, B.h + 1.5], [B.rx + 5.5, B.h + 6], [B.rx + 2, B.h - 1.5], P.SEC, 'under');
          break;
        case 'psychic':
          E(0, H.h + H.ry * .5, 1.2, 1.2, P.ACC, 'over');
          if (strong || q < .4) { L([H.rx * .4, top - .5], [H.rx * .6 + 1, top + 3], P.DARK); E(H.rx * .6 + 1.2, top + 3.6, 1, 1, P.ACC); }
          break;
        case 'bug':
          if (plan !== 'bug') { L([1.2, top - .5], [3 + q * 2, top + 4], P.DARK); E(3.2 + q * 2, top + 4.4, .9, .9, P.ACC2); }
          break;
        case 'rock':
          E(B.rx * .85, B.h + B.ry * .5, 2.4, 2, P.SEC, 'under');
          if (strong) T([0, top + 3], [2.5, top - 1], [-.5, top - 1], P.SEC);
          break;
        case 'ghost': {
          // 下端を波打たせる
          let maxY = 0; for (let i = 0; i < grid.length; i++) if (grid[i]) maxY = Math.max(maxY, Math.floor(i / N));
          for (let x = 0; x < N / 2; x++) if ((x % 3) === 0) { set(x, maxY, 0); }
          if (strong) E(H.rx + 1.5, top + 1.5, 1.2, 1.6, P.ACC);
          break;
        }
        case 'dragon':
          T([H.rx * .4, top - 1], [H.rx * .6 + 2.2, top + 4.5], [H.rx * .6 + .8, top - 1.5], P.ACC);
          if (strong && plan !== 'bird') T([B.rx * .5, B.h + 2], [B.rx + 6, B.h + 7.5], [B.rx + 2.5, B.h - 1.5], P.SEC, 'under');
          break;
        case 'dark':
          if (!H.noEars) T([H.rx * .4, top - 1.5], [H.rx * .8 + 1.2, top + 4], [H.rx * .9, top - 2.5], P.BODY);
          break;
        case 'steel':
          E(0, B.h, 2, 1.8, P.SEC, 'body'); E(0, B.h, .7, .7, P.ACC2, 'over');
          if (strong) E(H.rx * .6, top - .3, 1.6, 1, P.SEC);
          break;
        case 'fairy':
          T([0, top + .5], [3.6, top + 3], [3.6, top - 1.6], P.ACC);
          E(0, top + .6, .8, .8, P.ACC2);
          E(H.rx * .6, H.h - 1.8, 1.1, .8, P.CHEEK, 'over');
          break;
      }
    }
    acc(t1, size >= 2);
    if (t2) acc(t2, false);
    if (size >= 3 && !sp.legendary) {
      const k = rv();
      if (k < .5) for (let i = 0; i < 2; i++) T([B.rx * .4 + i * 2, B.h + B.ry + 2.2], [B.rx * .4 + i * 2 + 1.2, B.h + B.ry - .6], [B.rx * .4 + i * 2 - 1.2, B.h + B.ry - .6], P.SEC, 'under');
    }
    if (sp.legendary) {
      // 光輪 / 王冠
      if (rv() < .5) { for (let i = 0; i < 3; i++) T([i * 1.6, top + 3.2 + (i === 0 ? 1 : 0)], [i * 1.6 + .9, top + .4], [i * 1.6 - .9, top + .4], P.GOLD); }
      else { const y = Math.round(toY(top + 3)); for (let x = 16 - Math.round(H.rx * sc) - 1; x < 16; x++) set(x, y, P.GOLD); }
      E(B.rx * .9, B.h + B.ry * .2, 1, 1, P.GOLD, 'over');
    }
    // ---- 顔 ----
    const eyeDx = Math.max(1.7, H.rx * .42);
    const big = size >= 3 ? 1 : 0;
    const ew = 2, eh = 2 + (sc > .7 ? 1 : 0);
    const ex = Math.round(16 - eyeDx * sc - ew / 2 - .5);
    const ey = Math.round(toY(H.h + (plan === 'bird' ? .5 : 0)) - eh / 2);
    const style = U.pick(['round', 'round', 'round', 'angry', 'dot', 'tall'], r);
    const pupilCol = (t1 === 'dark' || t1 === 'ghost' || (t2 === 'dark' && rv() < .5)) ? 'red' : 'normal';
    if (style === 'dot') {
      for (let y = ey; y < ey + eh; y++) set(ex + 1, y, P.PUPIL);
    } else {
      const hh = style === 'tall' ? eh + 1 : eh;
      for (let y = ey; y < ey + hh; y++) for (let x = ex; x < ex + ew; x++) set(x, y, P.EYEW);
      set(ex + ew - 1, ey + hh - 1, P.PUPIL); if (hh >= 3) set(ex + ew - 1, ey + hh - 2, P.PUPIL);
      if (big) set(ex, ey + hh - 1, P.PUPIL);
      if (style === 'angry') { set(ex + ew - 1, ey - 1, P.DARK); set(ex + ew, ey, P.DARK); }
    }
    if (H.beak) { T([0, H.h - .4], [1.5, H.h - .9], [0, H.h - 2.6], P.ACC2); }
    else {
      const my = ey + eh + 1;
      if (get(15, my) && get(15, my) !== P.EYEW) {
        set(15, my, P.MOUTH);
        if (rv() < .35 && get(14, my + 1)) set(14, my + 1, P.EYEW);
        else if (rv() < .5) set(14, my - 0, P.MOUTH);
      }
    }
    // ---- 色 ----
    const cr = U.rng(((s.seed || 1) * 31 + 7) >>> 0); // 色は進化しても同じになるよう別乱数
    const base = U.shade(typeColor(t1), (cr() - .5) * .2, (cr() - .5) * .25, (cr() - .5) * 60);
    const sec = t2 ? U.shade(typeColor(t2), (cr() - .5) * .08, 0, 0) : (cr() < .35 ? U.shade(base, .05, .05, 150 + cr() * 60) : U.shade(base, .16, -.08, cr() < .5 ? -28 : 28));
    const belly = cr() < .25 ? U.shade(sec, .22, -.15) : U.shade(base, .26, -.22);
    const acc1 = ACC[t1] ? ACC[t1][0] : '#fff', acc2 = ACC[t1] ? ACC[t1][1] : '#fff';
    const outline = U.shade(base, -.45, -.05);
    const pal = {
      1: base, 2: belly, 3: sec, 4: (t1 === 'electric' && false) ? '#222' : acc1, 5: '#2A2236', 6: '#FFFFFF',
      7: pupilCol === 'red' ? '#E8243C' : '#1C1B2B', 8: U.shade(base, -.38), 9: acc2, 10: '#FF7A7A', 11: '#FFD23F',
    };
    if (t1 === 'fire') pal[4] = '#FF5A1F';
    const cvs = document.createElement('canvas'); cvs.width = N; cvs.height = N;
    const ctx = cvs.getContext('2d');
    const img = ctx.createImageData(N, N);
    const put = (x, y, hex) => { const [R, G, Bc] = U.hexToRgb(hex); const i = (y * N + x) * 4; img.data[i] = R; img.data[i + 1] = G; img.data[i + 2] = Bc; img.data[i + 3] = 255; };
    const shadeCache = {};
    const sh = (hex, d) => { const k = hex + d; return shadeCache[k] || (shadeCache[k] = U.shade(hex, d)); };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const p = grid[y * N + x];
      if (p) {
        let c = pal[p];
        if ([1, 2, 3, 4, 9, 11].includes(p)) {
          const up = !get(x, y - 1) || !get(x - 1, y - 1), dn = !get(x, y + 1) || !get(x + 1, y + 1);
          let d = (.5 - y / N) * .08;
          if (up && !dn) d += .09; if (dn && !up) d -= .12; if (!get(x + 1, y) && !up) d -= .05;
          c = sh(c, Math.round(d * 50) / 50);
        }
        put(x, y, c);
      } else {
        if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) put(x, y, outline);
      }
    }
    ctx.putImageData(img, 0, 0);
    return cvs;
  }

  // ---- テイマー肖像 ----
  const SKIN = ['#FFE0C4', '#F6CFA9', '#E7B48A', '#C98E62', '#9A6644'];
  const HAIR = ['#2B2233', '#5A3A2A', '#8E5A2E', '#D9A441', '#E8E2D0', '#B7413E', '#3E5BA9', '#6B3FA0', '#2F7D4F', '#F07FB0'];
  function genPortrait(seed, typeId, gender, opts = {}) {
    const r = U.rng(seed >>> 0);
    const grid = new Uint8Array(N * N);
    const set = (x, y, p) => { if (x < 0 || y < 0 || x >= N || y >= N) return; grid[y * N + x] = p; grid[y * N + (N - 1 - x)] = p; };
    const get = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? 0 : grid[y * N + x];
    function E(dx, cy, rx, ry, part, mode) {
      for (let y = 0; y < N; y++) for (let x = 0; x < N / 2; x++) {
        const px = 16 - (x + .5), py = y + .5;
        if (((px - dx) / rx) ** 2 + ((py - cy) / ry) ** 2 <= 1 || ((px + dx) / rx) ** 2 + ((py - cy) / ry) ** 2 <= 1) {
          if (mode === 'over' && !grid[y * N + x]) continue;
          if (mode === 'under' && grid[y * N + x]) continue;
          set(x, y, part);
        }
      }
    }
    // 1 skin 2 hair 3 outfit 4 outfit2 5 dark 6 white 7 mouth 8 accent
    const style = opts.style || (gender === 'f' ? U.pick(['long', 'pony', 'bob', 'twin'], r) : U.pick(['short', 'spiky', 'cap', 'short'], r));
    if (style === 'long' || style === 'twin') E(6.2, 19, 2.6, style === 'twin' ? 6 : 8, 2);
    if (style === 'pony') E(7.8, 12, 2.2, 4, 2);
    E(0, 31, 12.5, 7.5, 3);
    E(0, 25.5, 3.2, 2.5, 4, 'over');
    E(0, 22.5, 2.2, 2, 1);
    E(0, 14, 6.3, 7, 1);
    if (style === 'prof') { E(0, 7.6, 6.6, 3.2, 2); E(6.4, 12, 1.5, 3.2, 2); E(3, 5.5, 2.5, 1.6, 2); }
    else E(0, 9.2, 7, 4.6, 2);
    if (style === 'spiky') for (let i = 0; i < 4; i++) { const dx = i * 2; for (let k = 0; k < 4; k++) set(16 - dx - 1 + (k > 1 ? 0 : 0), 4 - k + i % 2, 2); E(dx, 5, 1.3, 2.5, 2); }
    if (style === 'bob' || style === 'long' || style === 'twin') E(6, 13.5, 1.8, 4.5, 2);
    if (style === 'short' || style === 'spiky') E(6.3, 11.5, 1.2, 2.5, 2);
    if (style === 'cap') { E(0, 7.5, 7.2, 3.6, 8); for (let x = 7; x < 16; x++) set(x, 10, 8); E(0, 6.5, 2, 1.3, 6, 'over'); }
    // 目・口
    const ey = 14;
    set(12, ey, 5); set(12, ey + 1, 5); set(11, ey - 2, 2);
    if (gender === 'f') set(11, ey, 5);
    set(15, 18, 7);
    if (opts.glasses) { for (let x = 10; x < 14; x++) { set(x, 13, 5); set(x, 16, 5); } set(10, 14, 5); set(10, 15, 5); set(13, 14, 5); set(13, 15, 5); set(14, 14, 5); set(15, 14, 5); set(11, 14, 6); set(11, 15, 6); }
    const skin = opts.skin || U.pick(SKIN, r);
    const hair = opts.hair || U.pick(HAIR, r);
    const tcol = typeColor(typeId);
    const pal = { 1: skin, 2: hair, 3: opts.coat || tcol, 4: opts.shirt || U.shade(tcol, .3, -.1), 5: '#1E1B2A', 6: '#FFFFFF', 7: U.shade(skin, -.3, .2), 8: U.shade(tcol, -.1) };
    const outline = '#2A2433';
    const cvs = document.createElement('canvas'); cvs.width = N; cvs.height = N;
    const ctx = cvs.getContext('2d');
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const p = grid[y * N + x];
      if (p) {
        let c = pal[p];
        if (p !== 5 && p !== 6 && p !== 7) { if (!get(x, y - 1)) c = U.shade(c, .06); else if (!get(x, y + 1) || !get(x + 1, y)) c = U.shade(c, -.08); }
        ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1);
      } else if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) { ctx.fillStyle = outline; ctx.fillRect(x, y, 1, 1); }
    }
    return cvs;
  }

  // ---- マップアイコン (12x12) ----
  const ICONS = {
    wild: { c: { g: '#3FAE49', G: '#2C7A34', y: '#F4D35E' }, p: [
      '............', '.....g......', '..g..g..g...', '..g.gg..g...', '...ggg.gg.g.', '.g.gGg.gg.g.', '.gg.GGgGg.g.', '..ggGGGGggg.', '...gGGGGGg..', '..gGGGGGGGg.', '.GGGGGGGGGG.', '............'] },
    trainer: { c: { r: '#E0383E', s: '#FFD9B3', b: '#2E4C9A', k: '#222', w: '#fff' }, p: [
      '....rrrr....', '...rrrrrr...', '..rrrwwrrrr.', '...ssssss...', '...sksskss..', '...ssssss...', '....ssss....', '..bbbbbbbb..', '.sbbbbbbbbs.', '.sbbbbbbbbs.', '...bb..bb...', '...kk..kk...'] },
    shop: { c: { b: '#3B7DD8', d: '#24508F', w: '#fff', y: '#FFD23F' }, p: [
      '............', '....dddd....', '...d....d...', '...d....d...', '.bbbbbbbbbb.', '.bbbbbbbbbb.', '.bbbwwwwbbb.', '.bbbwyywbbb.', '.bbbwwwwbbb.', '.bbbbbbbbbb.', '.dddddddddd.', '............'] },
    center: { c: { p: '#F06292', d: '#C2185B', w: '#fff' }, p: [
      '............', '..pppppppp..', '.pppppppppp.', '.pppppwwppp.', '.pppppwwppp.', '.pppwwwwwwp.', '.pppwwwwwwp.', '.pppppwwppp.', '.pppppwwppp.', '.pppppppppp.', '..dddddddd..', '............'] },
    event: { c: { v: '#8E5BD6', w: '#fff', d: '#5B3596' }, p: [
      '............', '...vvvvvv...', '..vvwwwwvv..', '.vvwwvvwwvv.', '.vvvvvvwwvv.', '.vvvvvwwvvv.', '.vvvvwwvvvv.', '.vvvvwwvvvv.', '.vvvvvvvvvv.', '..vvvwwvvv..', '...dvwwvd...', '............'] },
    treasure: { c: { b: '#9A5B2B', d: '#5E3415', y: '#FFD23F', k: '#222' }, p: [
      '............', '............', '..dddddddd..', '.dbbbbbbbbd.', '.dbbbbbbbbd.', '.dyyyyyyyyd.', '.dbbbyybbbd.', '.dbbbkkbbbd.', '.dbbbbbbbbd.', '.dbbbbbbbbd.', '.dddddddddd.', '............'] },
    boss: { c: { y: '#FFD23F', o: '#E09A1B', r: '#E0383E', w: '#fff' }, p: [
      '............', '.y...yy...y.', '.yy..yy..yy.', '.yyy.yy.yyy.', '.yyyyyyyyyy.', '.yyryyyyryy.', '.yyyyyyyyyy.', '.oooooooooo.', '.owowowowoo.', '.oooooooooo.', '............', '............'] },
    legend: { c: { y: '#FFE36B', p: '#B06BFF', w: '#fff' }, p: [
      '.....y......', '.....yy.....', '....yyy.....', '.y..ywy..y..', '..yyywwyyy..', '.yywwwwwwyy.', '..yyywwyyy..', '.y..ywy..y..', '....yyy.....', '.....yy.....', '.....y......', '............'] },
  };
  function icon(name, scale = 4) {
    const k = 'icon:' + name + scale;
    if (cache[k]) return cache[k];
    const d = ICONS[name] || ICONS.event;
    const cvs = document.createElement('canvas'); cvs.width = 12; cvs.height = 12;
    const ctx = cvs.getContext('2d');
    d.p.forEach((row, y) => row.split('').forEach((ch, x) => { if (d.c[ch]) { ctx.fillStyle = d.c[ch]; ctx.fillRect(x, y, 1, 1); } }));
    return (cache[k] = cvs.toDataURL());
  }

  return {
    N, P,
    monURL(sp, flip, o = {}) {
      if (!sp) return '';
      const s = sp.sprite || {};
      if (s.image) {
        if (o.back && o.shiny && s.shinyBack) return s.shinyBack;
        if (o.back && s.back) return s.back;
        if (o.shiny && s.shiny) return s.shiny;
        return s.image;
      }
      if (o.shiny) flip = !!flip; // 自動生成絵のレアカラーは色相をずらして表現（CSS）
      const k = [sp.id, s.seed, s.plan, s.size, sp.types.join('/'), sp.legendary ? 1 : 0, s.style || '', flip ? 'f' : ''].join(':');
      if (!cache[k]) {
        let cvs = (s.style !== 'retro' && typeof MonArt !== 'undefined') ? MonArt.gen(sp) : genMonster(sp);
        if (flip) { const c2 = document.createElement('canvas'); c2.width = cvs.width; c2.height = cvs.height; const x = c2.getContext('2d'); x.translate(cvs.width, 0); x.scale(-1, 1); x.drawImage(cvs, 0, 0); cvs = c2; }
        cache[k] = cvs.toDataURL();
      }
      return cache[k];
    },
    // 人物（全身・背面）
    personKey(p, extra) { const pp = p.portrait || {}; return ['ps', pp.seed, p.id || '', p.role || '', p.gender, p.type, p.title || '', extra].join('|'); },
    trainerURL(person, back) {
      if (!person) return '';
      const pp = person.portrait || {};
      if (!back && pp.full) return pp.full;
      if (back && pp.back) return pp.back;
      const k = Sprites.personKey(person, back ? 'back' : 'front');
      if (!cache[k]) cache[k] = PersonArt.body(person, back).toDataURL();
      return cache[k];
    },
    // 戦闘で敵側（右上）に立つときの絵。右向きの絵は左右反転して主人公の方を向かせる
    foeURL(person) { const pp = (person && person.portrait) || {}; return pp.foe || Sprites.trainerURL(person); },
    foeFlip(person) { const pp = (person && person.portrait) || {}; return !!(pp.foe && pp.foeFlip); },
    walker(person) {
      const pp = (person && person.portrait) || {};
      if (pp.walk) { // 支給の歩行シート（3行：下/上/左 × 3コマ）
        const [C0, H0] = pp.walkCell || [64, 88];
        const CW = Math.round(C0 * .7), CH = Math.round(H0 * .7);
        const el = h('div', { class: 'walker2 hdwalk' });
        const sp = h('div', { class: 'wsheet', style: { backgroundImage: `url(${pp.walk})`, width: CW + 'px', height: CH + 'px', marginLeft: (-CW / 2) + 'px', backgroundSize: `${CW * 3}px ${CH * 3}px` } });
        el.appendChild(sp);
        let dir = 'down', walking = false, frame = 0;
        const rows = { down: 0, up: 1, left: 2, right: 2 };
        const draw = () => { const f = walking ? [1, 0, 2, 0][frame % 4] : 0; sp.style.backgroundPosition = `${-f * CW}px ${-rows[dir] * CH}px`; sp.style.transform = dir === 'right' ? 'scaleX(-1)' : ''; };
        const tick = setInterval(() => { if (!el.isConnected && frame > 4) { clearInterval(tick); return; } frame++; if (walking) draw(); }, 140);
        el.setDir = d => { dir = d; draw(); };
        el.setWalk = w => { walking = w; frame = 0; draw(); };
        draw();
        return el;
      }
      const k = Sprites.personKey(person, 'mini');
      if (!cache[k]) cache[k] = PersonArt.mini(person);
      const { sheet, W, H } = cache[k];
      const el = h('div', { class: 'walker2' });
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H; el.appendChild(cv);
      const ctx = cv.getContext('2d');
      let dir = 'down', walking = false, frame = 0;
      const rows = { down: 0, up: 1, left: 2, right: 2 };
      const draw = () => { ctx.clearRect(0, 0, W, H); const f = walking ? [1, 0, 2, 0][frame % 4] : 0; ctx.drawImage(sheet, f * W, rows[dir] * H, W, H, 0, 0, W, H); cv.style.transform = dir === 'right' ? 'scaleX(-1)' : ''; };
      const tick = setInterval(() => { if (!el.isConnected && frame > 4) { clearInterval(tick); return; } frame++; if (walking || frame % 8 === 0) draw(); }, 140);
      el.setDir = d => { dir = d; draw(); };
      el.setWalk = w => { walking = w; frame = 0; draw(); };
      draw();
      return el;
    },
    portraitURL(person, typeId) {
      if (!person) return '';
      const p = person.portrait || {};
      if (p.image) return p.image;
      const k = Sprites.personKey(person, 'face');
      if (!cache[k]) {
        const full = PersonArt.body(person, false);
        const c = document.createElement('canvas'); c.width = 40; c.height = 40;
        c.getContext('2d').drawImage(full, 20, 0, 40, 40, 0, 0, 40, 40);
        cache[k] = c.toDataURL();
      }
      return cache[k];
    },
    PROF: { id: 'prof', role: 'prof', name: 'せんせい', gender: 'f', type: 'psychic', portrait: { seed: 777, full: 'img/people/prof_full.webp?v=4', back: 'img/people/prof_back.webp?v=4', image: 'img/people/prof_face.webp?v=4', walk: 'img/people/prof_walk.webp?v=4' } },
    get prof() { const p = DB.data.professor; return p && p.portrait ? p : Sprites.PROF; },
    professorURL() { return Sprites.portraitURL(Sprites.prof); },
    professorFull() { return Sprites.trainerURL(Sprites.prof); },
    icon,
    clear() { for (const k in cache) delete cache[k]; },
  };
})();
