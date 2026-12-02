'use strict';
// ===== アーツエフェクト（パーティクル演出） =====
// アーツデータの fx に下記の名前を指定すると その演出が出る（エディタで変更可）
const FX = (() => {
  let cvs = null, ctx = null, field = null, parts = [], raf = null, last = 0;
  let W = 960, H = 480;
  const spd = () => Settings.v.battleSpeed || 1;
  const wait = ms => UI.bsleep(ms);
  const R = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  function attach(fieldEl) {
    field = fieldEl; parts = [];
    W = UI.W; H = UI.portrait ? UI.H - 200 : 480;
    cvs = document.createElement('canvas'); cvs.width = W; cvs.height = H; cvs.className = 'fxcanvas'; cvs.style.width = W + 'px'; cvs.style.height = H + 'px';
    fieldEl.appendChild(cvs); ctx = cvs.getContext('2d');
  }
  function center(el, dy = 0) {
    const r = el.getBoundingClientRect(), fr = field.getBoundingClientRect(), s = UI.scale || 1;
    return { x: (r.left - fr.left + r.width / 2) / s, y: (r.top - fr.top + r.height * .62) / s + dy };
  }
  function add(p) {
    parts.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0, drag: 1, life: 0, max: 500, size: 6, grow: 0, color: '#fff', shape: 'circle', rot: 0, vr: 0, alpha: 1, glow: false, delay: 0, lw: 3 }, p));
    if (!raf) { last = 0; raf = requestAnimationFrame(loop); }
  }
  function loop(t) {
    const dt = Math.min(48, last ? t - last : 16) * spd(); last = t;
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter(p => {
      if (p.delay > 0) { p.delay -= dt; return true; }
      p.life += dt; if (p.life >= p.max) return false;
      const k = dt / 16;
      p.vx += p.ax * k; p.vy += p.ay * k;
      if (p.drag !== 1) { const d = Math.pow(p.drag, k); p.vx *= d; p.vy *= d; }
      p.x += p.vx * k; p.y += p.vy * k; p.rot += p.vr * k;
      if (p.follow) p.follow(p);
      draw(p); return true;
    });
    if (parts.length && cvs && cvs.isConnected) raf = requestAnimationFrame(loop);
    else { raf = null; parts = []; }
  }
  function draw(p) {
    const f = p.life / p.max;
    const a = p.alpha * (p.fade === false ? 1 : f < .65 ? 1 : 1 - (f - .65) / .35);
    const s = Math.max(.2, p.size + p.grow * p.life / 16);
    ctx.save(); ctx.globalAlpha = Math.max(0, a);
    if (p.glow) ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = ctx.strokeStyle = p.color; ctx.lineWidth = p.lw; ctx.lineCap = 'round';
    if (p.shape === 'bolt') {
      ctx.beginPath(); p.pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke();
      ctx.lineWidth = p.lw / 3; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); return;
    }
    if (p.shape === 'beam') {
      ctx.lineWidth = s; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x2, p.y2); ctx.stroke();
      ctx.lineWidth = s / 3; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); return;
    }
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    switch (p.shape) {
      case 'circle': ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.fill(); break;
      case 'square': ctx.fillRect(-s / 2, -s / 2, s, s); break;
      case 'ring': ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.stroke(); break;
      case 'bubble': ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(-s * .5, -s * .5, s * .35, s * .35); break;
      case 'star': ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .35 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.fill(); break;
      case 'leaf': ctx.beginPath(); ctx.ellipse(0, 0, s, s * .42, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#0003'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.stroke(); break;
      case 'shard': ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * .6, s * .45); ctx.lineTo(-s * .6, -s * .45); ctx.fill(); break;
      case 'line': ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.stroke(); break;
      case 'arc': ctx.beginPath(); ctx.arc(0, 0, s, -1.1, 1.1); ctx.stroke(); break;
      case 'plus': ctx.fillRect(-s / 2, -s / 6, s, s / 3); ctx.fillRect(-s / 6, -s / 2, s / 3, s); break;
      case 'arrow': ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .8, 0); ctx.lineTo(s * .3, 0); ctx.lineTo(s * .3, s); ctx.lineTo(-s * .3, s); ctx.lineTo(-s * .3, 0); ctx.lineTo(-s * .8, 0); ctx.fill(); break;
      case 'drop': ctx.beginPath(); ctx.arc(0, s * .3, s * .6, 0, Math.PI); ctx.lineTo(0, -s); ctx.closePath(); ctx.fill(); break;
      case 'fist': ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.fill(); ctx.strokeStyle = '#2b2433'; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); for (let i = -1; i <= 1; i++) { ctx.moveTo(i * s * .35, -s * .7); ctx.lineTo(i * s * .35, -s * .1); } ctx.stroke(); break;
      case 'die': { ctx.fillStyle = '#fff'; ctx.fillRect(-s, -s, s * 2, s * 2); ctx.strokeStyle = '#2b2433'; ctx.lineWidth = 2; ctx.strokeRect(-s, -s, s * 2, s * 2); ctx.fillStyle = p.color2 || '#e8434a'; const n = p.n || 1, d = s * .5; const P = { 1: [[0, 0]], 2: [[-d, -d], [d, d]], 3: [[-d, -d], [0, 0], [d, d]], 4: [[-d, -d], [d, -d], [-d, d], [d, d]], 5: [[-d, -d], [d, -d], [0, 0], [-d, d], [d, d]], 6: [[-d, -d], [d, -d], [-d, 0], [d, 0], [-d, d], [d, d]] }[n]; P.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, s * .17, 0, 7); ctx.fill(); }); break; }
      case 'text': ctx.font = `bold ${s}px DotGothic16, sans-serif`; ctx.textAlign = 'center'; ctx.fillText(p.text, 0, s / 3); break;
      case 'flame': ctx.beginPath(); ctx.moveTo(0, -s * 1.4); ctx.quadraticCurveTo(s, -s * .2, s * .7, s * .5); ctx.arc(0, s * .4, s * .7, 0, Math.PI); ctx.quadraticCurveTo(-s, -s * .2, 0, -s * 1.4); ctx.fill();
        ctx.fillStyle = p.color2 || '#fff6b0'; ctx.beginPath(); ctx.arc(0, s * .35, s * .38, 0, 7); ctx.fill(); break;
      case 'crystal': ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .5, 0); ctx.lineTo(0, s); ctx.lineTo(-s * .5, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffffaa'; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(-s * .5, 0); ctx.lineTo(0, 0); ctx.fill(); break;
      case 'feather': ctx.beginPath(); ctx.ellipse(0, 0, s, s * .3, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#0003'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-s * 1.2, 0); ctx.lineTo(s, 0); ctx.stroke();
        for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * s * .3, 0); ctx.lineTo(i * s * .3 - s * .2, -s * .28); ctx.stroke(); } break;
      case 'rockchip': ctx.beginPath(); ctx.moveTo(-s, -s * .3); ctx.lineTo(-s * .3, -s); ctx.lineTo(s * .7, -s * .6); ctx.lineTo(s, s * .3); ctx.lineTo(s * .2, s); ctx.lineTo(-s * .8, s * .6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffff44'; ctx.beginPath(); ctx.moveTo(-s, -s * .3); ctx.lineTo(-s * .3, -s); ctx.lineTo(0, 0); ctx.fill(); ctx.strokeStyle = '#0005'; ctx.lineWidth = 1.5; ctx.stroke(); break;
      case 'wisp': ctx.beginPath(); ctx.arc(0, 0, s * .7, 0, Math.PI, true); ctx.quadraticCurveTo(-s * .4, s * 1.2, 0, s * 1.6); ctx.quadraticCurveTo(s * .4, s * 1.2, s * .7, 0); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillRect(-s * .35, -s * .2, s * .2, s * .25); ctx.fillRect(s * .15, -s * .2, s * .2, s * .25); break;
      case 'scale': ctx.beginPath(); ctx.arc(0, 0, s, Math.PI, 0); ctx.lineTo(0, s * .8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#fff8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, s * .6, Math.PI, 0); ctx.stroke(); break;
      case 'crescent': ctx.beginPath(); ctx.arc(0, 0, s, .5, Math.PI * 2 - .5); ctx.arc(s * .45, 0, s * .75, Math.PI * 2 - .9, .9, true); ctx.closePath(); ctx.fill(); break;
      case 'gear': ctx.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? s : s * .72; const an = i * Math.PI / 8; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#2b2433'; ctx.beginPath(); ctx.arc(0, 0, s * .3, 0, 7); ctx.fill(); break;
      case 'heart': ctx.beginPath(); ctx.moveTo(0, s * .9); ctx.bezierCurveTo(-s * 1.3, -s * .1, -s * .5, -s * 1.1, 0, -s * .35); ctx.bezierCurveTo(s * .5, -s * 1.1, s * 1.3, -s * .1, 0, s * .9); ctx.fill(); break;
      case 'sparkle': ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .18 : s; const an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.fill(); break;
      case 'spark': ctx.lineWidth = Math.max(2, s / 4); ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(-s * .2, -s * .3); ctx.lineTo(s * .2, s * .3); ctx.lineTo(s, 0); ctx.stroke(); break;
      case 'petal': ctx.beginPath(); ctx.ellipse(0, 0, s, s * .5, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff66'; ctx.beginPath(); ctx.ellipse(-s * .3, -s * .1, s * .4, s * .18, 0, 0, 7); ctx.fill(); break;
      case 'smoke': ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.arc(s * .7, s * .2, s * .7, 0, 7); ctx.arc(-s * .6, s * .3, s * .6, 0, 7); ctx.fill(); break;
    }
    ctx.restore();
  }

  // ---------- プリミティブ ----------
  function burst(c, o = {}) {
    const n = o.n || 12;
    for (let i = 0; i < n; i++) {
      const an = o.angle != null ? o.angle + R(-o.spread || -.5, o.spread || .5) : R(0, Math.PI * 2);
      const sp = R(o.min || 1.5, o.speed || 5);
      add({ x: c.x + R(-4, 4), y: c.y + R(-4, 4), vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, drag: o.drag || .9, ay: o.grav || 0, size: R(o.size * .6 || 3, o.size || 6), grow: o.grow || 0,
        color: Array.isArray(o.color) ? pick(o.color) : (o.color || '#fff'), shape: o.shape || 'circle', max: o.max || R(350, 600), glow: o.glow, vr: o.spin ? R(-.3, .3) : 0, rot: R(0, 6), lw: o.lw || 3 });
    }
  }
  function ring(c, color, o = {}) { add({ x: c.x, y: c.y, shape: 'ring', size: o.size || 6, grow: o.grow || 2.6, color, max: o.max || 360, lw: o.lw || 4, glow: o.glow }); }
  function flash(c, color = '#fff', size = 30) { add({ x: c.x, y: c.y, size: 6, grow: size / 14, color, max: 200, glow: true, alpha: .8 }); }
  async function proj(a, b, o) {
    const dur = o.dur || 320, n = o.count || 1;
    for (let i = 0; i < n; i++) {
      const off = n > 1 ? R(-14, 14) : 0;
      add({ x: a.x, y: a.y, shape: o.shape, color: Array.isArray(o.color) ? pick(o.color) : o.color, size: o.size || 9, max: dur, delay: i * 70, glow: o.glow, vr: o.spin || 0, fade: false,
        follow: p => {
          const f = Math.min(1, p.life / dur);
          p.x = a.x + (b.x - a.x) * f + Math.sin(f * 10 + i) * (o.wobble || 0) + off * Math.sin(f * Math.PI);
          p.y = a.y + (b.y - a.y) * f - Math.sin(f * Math.PI) * (o.arc || 0);
          if (o.aim) p.rot = Math.atan2(b.y - a.y, b.x - a.x);
          if (o.trail && Math.random() < .7) add({ x: p.x + R(-3, 3), y: p.y + R(-3, 3), shape: o.trailShape || 'circle', size: p.size * .6, grow: -.12, max: 260, color: o.trailColor || p.color, glow: o.glow });
        } });
    }
    await wait(dur + (n - 1) * 70);
  }
  const each = (ts, fn) => Promise.all(ts.map((t, i) => fn(t, i)));

  // ---------- 演出ライブラリ ----------
  const T = {
    hit: async (u, ts, c) => { ts.forEach(t => { flash(t, '#fff', 26); burst(t, { n: 10, color: ['#fff', c], shape: 'star', speed: 6, size: 7 }); ring(t, '#fff'); }); await wait(170); },
    star: async (u, ts, c) => { await each(ts, t => proj(u, t, { shape: 'star', color: '#fff6b0', size: 10, spin: .4, trail: true, trailShape: 'star', glow: true })); T.hit(u, ts, c); await wait(80); },
    punch: async (u, ts, c) => {
      ts.forEach(t => { add({ x: t.x - 40, y: t.y + 20, shape: 'fist', size: 14, grow: .5, color: '#ffe0c0', max: 220, vx: 3.2, vy: -1.4, fade: false }); });
      await wait(200);
      ts.forEach(t => { flash(t, '#fff', 40); ring(t, c, { lw: 6 }); burst(t, { n: 14, color: ['#fff', '#ffd23f', c], shape: 'star', speed: 7, size: 8 }); });
      UI.shake(field); await wait(120);
    },
    kick: async (u, ts, c) => {
      ts.forEach(t => { for (let i = 0; i < 5; i++) add({ x: t.x - 70 + i * 6, y: t.y + 30 - i * 6, shape: 'line', size: 18, color: '#fff', lw: 4, rot: -.6, max: 220, delay: i * 25, vx: 5, vy: -5 }); });
      await wait(190);
      ts.forEach(t => { flash(t, c, 36); burst(t, { n: 16, color: ['#fff', c], shape: 'square', speed: 7, size: 7 }); });
      UI.shake(field); await wait(100);
    },
    claw: async (u, ts, c) => {
      ts.forEach(t => { for (let i = -1; i <= 1; i++) add({ x: t.x + i * 14, y: t.y, shape: 'line', size: 4, grow: 2.2, rot: 1.1, color: '#fff', lw: 5, max: 260, delay: (i + 1) * 50, glow: true }); });
      await wait(230); ts.forEach(t => burst(t, { n: 8, color: c, shape: 'shard', speed: 5, spin: true })); await wait(60);
    },
    slash: async (u, ts, c) => {
      ts.forEach(t => { add({ x: t.x, y: t.y, shape: 'line', size: 6, grow: 3.4, rot: -.7, color: '#fff', lw: 6, max: 240, glow: true }); add({ x: t.x, y: t.y, shape: 'line', size: 6, grow: 3.4, rot: .7, color: c, lw: 5, max: 240, delay: 90, glow: true }); });
      await wait(240); ts.forEach(t => burst(t, { n: 10, color: ['#fff', c], shape: 'shard', speed: 6, spin: true })); await wait(60);
    },
    bite: async (u, ts, c) => {
      ts.forEach(t => {
        add({ x: t.x, y: t.y - 40, shape: 'arc', size: 26, rot: Math.PI / 2, color: '#fff', lw: 7, max: 220, vy: 2.6, fade: false });
        add({ x: t.x, y: t.y + 40, shape: 'arc', size: 26, rot: -Math.PI / 2, color: '#fff', lw: 7, max: 220, vy: -2.6, fade: false });
      });
      await wait(210); ts.forEach(t => { flash(t, c, 30); burst(t, { n: 12, color: ['#fff', '#e8434a', c], shape: 'shard', speed: 6, spin: true }); }); UI.shake(field); await wait(80);
    },
    fireball: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'circle', color: '#ffb02e', size: 12, trail: true, trailColor: '#ff5a1f', glow: true })); ts.forEach(t => { flash(t, '#ffcf3a', 50); burst(t, { n: 22, color: ['#ff5a1f', '#ffb02e', '#ffe15a'], speed: 7, size: 8, grow: -.15, glow: true, grav: -.1 }); }); await wait(120); },
    flame: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 26; i++) add({ x: t.x + R(-40, 40), y: t.y + R(10, 50), vy: R(-4.5, -2), vx: R(-.5, .5), size: R(6, 12), grow: -.18, color: pick(['#ff5a1f', '#ffb02e', '#ffe15a']), glow: true, max: R(400, 650), delay: R(0, 200) }); });
      await wait(380);
    },
    bubble: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'bubble', color: '#8fd6ff', size: 8, count: 4, wobble: 8, lw: 2 })); ts.forEach(t => burst(t, { n: 14, color: ['#8fd6ff', '#fff'], shape: 'bubble', speed: 4, size: 6, lw: 2 })); await wait(100); },
    wave: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 4; i++) add({ x: t.x - 90, y: t.y + 20 - i * 14, vx: 6.5, shape: 'arc', size: 22, rot: 0, color: pick(['#3fa9f5', '#8fd6ff', '#fff']), lw: 6, max: 420, delay: i * 70 }); burst(t, { n: 14, color: ['#8fd6ff', '#fff'], shape: 'drop', speed: 5, grav: .25, size: 6, max: 600 }); });
      await wait(380);
    },
    leaf: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'leaf', color: ['#49b843', '#7ee06a'], size: 9, count: 5, spin: .5, arc: 30 })); ts.forEach(t => burst(t, { n: 12, color: ['#49b843', '#7ee06a'], shape: 'leaf', speed: 5, spin: true })); await wait(80); },
    petal: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 18; i++) { const r0 = R(20, 60), a0 = R(0, 6); add({ shape: 'leaf', size: R(5, 8), color: pick(['#ff9ac8', '#ffd6ec', '#fff']), max: 600, vr: .3, delay: R(0, 150), follow: p => { const f = p.life / p.max; const an = a0 + f * 8; const r = r0 * (1 - f * .7); p.x = t.x + Math.cos(an) * r; p.y = t.y + Math.sin(an) * r * .6; } }); } });
      await wait(450);
    },
    spark: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'star', color: '#fff27a', size: 9, wobble: 14, trail: true, glow: true })); ts.forEach(t => burst(t, { n: 14, color: ['#fff27a', '#fff'], shape: 'line', speed: 7, size: 6, lw: 2, glow: true })); await wait(80); },
    thunder: async (u, ts) => {
      ts.forEach(t => { for (let k = 0; k < 2; k++) { const pts = []; let x = t.x + R(-30, 30); for (let y = -10; y < t.y; y += 22) { pts.push([x, y]); x += R(-18, 18); } pts.push([t.x, t.y]); add({ shape: 'bolt', pts, color: '#ffe94a', lw: 7, max: 260, glow: true, delay: k * 90 }); } });
      await wait(200); ts.forEach(t => { flash(t, '#fff7a0', 60); burst(t, { n: 14, color: ['#fff27a', '#fff'], shape: 'line', speed: 8, size: 7, lw: 2, glow: true }); }); UI.shake(field); await wait(100);
    },
    ice: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'shard', color: ['#bff6ff', '#ffffff', '#7fd8e8'], size: 11, count: 3, aim: true, trail: true, trailShape: 'square', trailColor: '#e8fbff' })); ts.forEach(t => burst(t, { n: 16, color: ['#bff6ff', '#fff'], shape: 'shard', speed: 6, spin: true })); await wait(80); },
    snow: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 30; i++) add({ x: t.x + R(-70, 70), y: t.y - R(60, 130), vy: R(2, 4), vx: R(-1, 1), shape: 'square', size: R(3, 6), color: pick(['#fff', '#d8f6ff']), max: R(450, 650), delay: R(0, 200) }); ring(t, '#bff6ff', { lw: 5, max: 450 }); });
      await wait(420); ts.forEach(t => burst(t, { n: 10, color: ['#bff6ff', '#fff'], shape: 'shard', speed: 5, spin: true }));
    },
    sludge: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'circle', color: '#b04fd0', size: 10, arc: 60, trail: true, trailColor: '#7c2d9a' })); ts.forEach(t => burst(t, { n: 16, color: ['#b04fd0', '#7ce05a', '#7c2d9a'], shape: 'drop', speed: 5, grav: .3, size: 7, max: 600 })); await wait(80); },
    poison: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 20; i++) add({ x: t.x + R(-40, 40), y: t.y + R(0, 40), vy: R(-2.5, -1), shape: 'bubble', size: R(4, 9), lw: 2, color: pick(['#c45bd8', '#7ce05a', '#a33ea1']), max: R(400, 650), delay: R(0, 220) }); });
      await wait(380);
    },
    mud: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'circle', color: '#8a5a2e', size: 10, count: 3, arc: 50 })); ts.forEach(t => burst(t, { n: 16, color: ['#8a5a2e', '#c9a06a'], shape: 'square', speed: 5, grav: .35, size: 6, max: 600 })); await wait(80); },
    quake: async (u, ts) => {
      UI.shake(field); setTimeout(() => UI.shake(field), 200 / spd());
      ts.forEach(t => { for (let i = 0; i < 16; i++) add({ x: t.x + R(-60, 60), y: t.y + 50, vy: R(-7, -3), vx: R(-1.5, 1.5), ay: .35, shape: 'square', size: R(4, 9), color: pick(['#a8763e', '#e2bf65', '#6d5a3a']), max: 700, delay: R(0, 200), vr: .2 }); });
      await wait(400);
    },
    wind: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'arc', color: '#e8f2ff', size: 14, count: 3, spin: .5, lw: 4 })); ts.forEach(t => burst(t, { n: 10, color: ['#fff', '#d8e6ff'], shape: 'line', speed: 6, size: 8, lw: 2 })); await wait(80); },
    storm: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 22; i++) { const r0 = R(10, 70), a0 = R(0, 6), h0 = R(-50, 40); add({ shape: i % 3 ? 'line' : 'leaf', size: R(5, 10), lw: 2, color: pick(['#fff', '#d8e6ff', '#a98ff3']), max: 650, delay: R(0, 150), follow: p => { const f = p.life / p.max; const an = a0 + f * 12; p.x = t.x + Math.cos(an) * r0; p.y = t.y + h0 - f * 40 + Math.sin(an) * 10; p.rot = an; } }); } });
      await wait(480);
    },
    psy: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 4; i++) add({ x: t.x, y: t.y, shape: 'ring', size: 4, grow: 2.2, color: pick(['#ff5fa2', '#ffb3d6', '#c46bff']), lw: 4, max: 420, delay: i * 90, glow: true }); add({ x: t.x, y: t.y, size: 20, grow: -.2, color: '#ff5fa2', max: 400, glow: true, alpha: .5 }); });
      await wait(400);
    },
    sting: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'line', color: '#e8f27a', size: 9, count: 3, aim: true, lw: 3, dur: 250 })); ts.forEach(t => burst(t, { n: 8, color: ['#a6b91a', '#fff'], shape: 'star', speed: 5, size: 6 })); await wait(60); },
    swarm: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 24; i++) { const a0 = R(0, 6), r0 = R(15, 55), sp0 = R(6, 14); add({ shape: 'square', size: R(3, 5), color: pick(['#3c3c2c', '#a6b91a', '#e8f27a']), max: 600, delay: R(0, 120), follow: p => { const f = p.life / 1000; p.x = t.x + Math.cos(a0 + f * sp0) * r0; p.y = t.y + Math.sin(a0 * 2 + f * sp0 * 1.3) * r0 * .5; } }); } });
      await wait(450);
    },
    rock: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'square', color: ['#8a7a4a', '#b6a136', '#6d5a3a'], size: 14, spin: .3, arc: 40 })); ts.forEach(t => { burst(t, { n: 14, color: ['#8a7a4a', '#d9cc98'], shape: 'square', speed: 6, grav: .3, size: 7, spin: true, max: 600 }); }); UI.shake(field); await wait(80); },
    rockfall: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 6; i++) add({ x: t.x + R(-40, 40), y: -20, vy: 9, shape: 'square', size: R(12, 20), color: pick(['#8a7a4a', '#b6a136', '#6d5a3a']), vr: .15, max: Math.max(120, (t.y + 20) / 9 * 16), delay: i * 60, fade: false }); });
      await wait(380); ts.forEach(t => burst(t, { n: 18, color: ['#d9cc98', '#8a7a4a'], shape: 'square', speed: 6, grav: .3, size: 6, max: 600 })); UI.shake(field);
    },
    shadow: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 10; i++) { const a0 = R(0, 6), r0 = R(60, 90); add({ shape: 'circle', size: R(6, 11), color: pick(['#735797', '#3b2a5a', '#b48af0']), max: 380, delay: i * 18, follow: p => { const f = p.life / p.max; p.x = t.x + Math.cos(a0 + f * 3) * r0 * (1 - f); p.y = t.y + Math.sin(a0 + f * 3) * r0 * (1 - f) * .7; } }); } });
      await wait(380); ts.forEach(t => { flash(t, '#b48af0', 40); burst(t, { n: 14, color: ['#735797', '#b48af0', '#2a2030'], speed: 6, size: 7 }); }); await wait(80);
    },
    dragon: async (u, ts) => {
      await each(ts, t => proj(u, t, { shape: 'circle', color: '#8a5cff', size: 13, trail: true, trailColor: '#4fd0ff', glow: true, wobble: 10 }));
      ts.forEach(t => { ring(t, '#c9a8ff', { lw: 6, glow: true }); ring(t, '#4fd0ff', { lw: 4, grow: 3.4, glow: true }); burst(t, { n: 20, color: ['#6f35fc', '#4fd0ff', '#fff'], speed: 8, size: 8, glow: true }); });
      UI.shake(field); await wait(120);
    },
    dark: async (u, ts) => {
      ts.forEach(t => { add({ x: t.x, y: t.y, shape: 'line', size: 6, grow: 3, rot: .8, color: '#2a2030', lw: 9, max: 300 }); add({ x: t.x, y: t.y, shape: 'line', size: 6, grow: 3, rot: -.8, color: '#e33b3b', lw: 4, max: 300, delay: 70 }); });
      await wait(240); ts.forEach(t => burst(t, { n: 14, color: ['#2a2030', '#705746', '#e33b3b'], shape: 'shard', speed: 6, spin: true })); await wait(60);
    },
    metal: async (u, ts) => { await each(ts, t => proj(u, t, { shape: 'star', color: '#dfe6f2', size: 11, spin: .6, trail: true, trailShape: 'square', trailColor: '#9aa6bd' })); ts.forEach(t => { flash(t, '#fff', 36); burst(t, { n: 16, color: ['#dfe6f2', '#9aa6bd', '#fff27a'], shape: 'line', speed: 8, size: 7, lw: 2 }); }); UI.shake(field); await wait(80); },
    sparkle: async (u, ts) => {
      ts.forEach(t => { for (let i = 0; i < 16; i++) add({ x: t.x + R(-50, 50), y: t.y + R(-50, 40), shape: 'star', size: 2, grow: .5, color: pick(['#ff8fc8', '#fff', '#ffe36b']), max: 420, delay: R(0, 250), glow: true, vr: .1 }); });
      await wait(380); ts.forEach(t => { flash(t, '#ffd6ec', 40); burst(t, { n: 10, color: ['#ff8fc8', '#fff'], shape: 'star', speed: 5, size: 6, glow: true }); });
    },
    beam: async (u, ts, c) => {
      ts.forEach(t => add({ x: u.x, y: u.y, x2: t.x, y2: t.y, shape: 'beam', size: 18, grow: -.3, color: c, max: 420, glow: true }));
      await wait(160); ts.forEach(t => { flash(t, '#fff', 50); burst(t, { n: 18, color: ['#fff', c], speed: 8, size: 7, glow: true }); }); UI.shake(field); await wait(160);
    },
    blast: async (u, ts, c) => {
      ts.forEach(t => { flash(t, '#fff', 70); ring(t, '#ffe15a', { lw: 7, grow: 3.4 }); ring(t, c, { lw: 4, grow: 2.2 }); burst(t, { n: 28, color: ['#ffe15a', '#ff8a3a', '#fff', c], speed: 9, size: 9, grow: -.1, glow: true }); burst(t, { n: 10, color: '#8888', speed: 3, size: 12, grow: .2, max: 700 }); });
      UI.shake(field); await wait(220);
    },
    multi: async (u, ts, c) => { ts.forEach(t => { burst({ x: t.x + R(-20, 20), y: t.y + R(-20, 20) }, { n: 8, color: ['#fff', c], shape: 'star', speed: 5, size: 6 }); flash(t, '#fff', 18); }); await wait(110); },
    dice: async (u, ts, c, o) => {
      await each(ts, t => proj(u, t, { shape: 'die', color: '#fff', size: 9, spin: .5, arc: 70, dur: 380 }));
      ts.forEach(t => { add({ x: t.x, y: t.y - 30, shape: 'die', n: o.roll || 6, size: 14, vy: -1.2, max: 700, fade: true }); burst(t, { n: 14, color: ['#fff', '#e8434a', c], shape: 'star', speed: 6, size: 7 }); });
      await wait(140);
    },
    drain: async (u, ts, c) => {
      ts.forEach(t => { flash(t, '#7ef08a', 30); burst(t, { n: 10, color: ['#7ef08a', c], speed: 5, size: 6 }); });
      await wait(120);
      ts.forEach(t => { for (let i = 0; i < 8; i++) { const ox = R(-15, 15), oy = R(-15, 15); add({ shape: 'circle', size: 5, color: '#7ef08a', glow: true, max: 450, delay: i * 40, follow: p => { const f = p.life / p.max; p.x = t.x + ox + (u.x - t.x - ox) * f; p.y = t.y + oy + (u.y - t.y - oy) * f - Math.sin(f * Math.PI) * 30; } }); } });
      await wait(120);
    },
    heal: async (u, ts) => { ts.forEach(t => { for (let i = 0; i < 12; i++) add({ x: t.x + R(-35, 35), y: t.y + R(0, 40), vy: R(-2.5, -1.2), shape: i % 2 ? 'plus' : 'star', size: R(7, 12), color: pick(['#7ef08a', '#c8ffb8', '#fff']), max: 600, delay: R(0, 200), glow: true }); }); await wait(350); },
    cleanse: async (u, ts) => { ts.forEach(t => { ring(t, '#fff', { lw: 5, glow: true }); for (let i = 0; i < 10; i++) add({ x: t.x + R(-30, 30), y: t.y + R(0, 30), vy: R(-3, -1.5), shape: 'star', size: R(4, 8), color: pick(['#fff', '#bff6ff']), max: 520, delay: R(0, 150), glow: true }); }); await wait(320); },
    buff: async (u, ts) => { ts.forEach(t => { for (let i = 0; i < 6; i++) add({ x: t.x + R(-35, 35), y: t.y + 30, vy: -3, shape: 'arrow', size: 8, color: pick(['#ff6a6f', '#ffb0b0']), max: 500, delay: i * 50 }); ring(t, '#ff6a6f', { lw: 3 }); }); await wait(300); },
    debuff: async (u, ts) => { ts.forEach(t => { for (let i = 0; i < 6; i++) add({ x: t.x + R(-35, 35), y: t.y - 40, vy: 3, rot: Math.PI, shape: 'arrow', size: 8, color: pick(['#6fa8ff', '#b0d0ff']), max: 500, delay: i * 50 }); }); await wait(300); },
    status: async (u, ts, c) => { ts.forEach(t => { for (let i = 0; i < 16; i++) add({ x: t.x + R(-40, 40), y: t.y + R(-20, 40), vx: R(-.6, .6), vy: R(-1.2, -.3), shape: 'circle', size: R(6, 12), grow: .1, color: c, alpha: .45, max: 600, delay: R(0, 150) }); }); await wait(350); },
  };
  const LIST = Object.keys(T);

  // ================= アーツごとの個別エフェクト（fxs 仕様から組み立て） =================
  const C3 = s => s.c && s.c.length ? s.c : ['#fff', '#ffd23f', '#e8434a'];
  const col = s => pick(C3(s));
  function pathPos(a, b, f, path, i, n) {
    let x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f;
    const nx = -(b.y - a.y), ny = (b.x - a.x), L = Math.hypot(nx, ny) || 1;
    let off = 0;
    if (path === 'arc') y -= Math.sin(f * Math.PI) * 70;
    else if (path === 'zig') off = ((Math.floor(f * 6) % 2) ? 1 : -1) * 16 * Math.sin(f * Math.PI);
    else if (path === 'wave') off = Math.sin(f * 14 + i) * 14;
    else if (path === 'loop') { off = Math.sin(f * Math.PI * 2) * 40; y -= Math.sin(f * Math.PI) * 30; }
    if (n > 1) off += (i - (n - 1) / 2) * 10 * Math.sin(f * Math.PI);
    return { x: x + nx / L * off, y: y + ny / L * off };
  }
  function trailP(p, s) { if (s.tr && Math.random() < .75) add({ x: p.x + R(-3, 3), y: p.y + R(-3, 3), shape: 'circle', size: p.size * .45, grow: -.08, max: 280, color: col(s), glow: s.glow }); }
  async function projSpec(a, b, s, count, delayStep = 70, shape) {
    const dur = s.dur || 320;
    for (let i = 0; i < count; i++) {
      add({ x: a.x, y: a.y, shape: shape || s.sh, color: col(s), color2: C3(s)[2], size: s.sz, max: dur, delay: i * delayStep, glow: s.glow, vr: s.spin || 0, fade: false,
        follow: p => { const q = pathPos(a, b, Math.min(1, p.life / dur), s.path, i, count); p.x = q.x; p.y = q.y; trailP(p, s); } });
    }
    await wait(dur + (count - 1) * delayStep);
  }
  const CAR = {
    none: async () => { await wait(60); },
    proj: (u, ts, s) => each(ts, t => projSpec(u, t, s, Math.min(3, Math.max(1, s.n - 1)))),
    volley: (u, ts, s) => each(ts, t => projSpec(u, t, s, Math.max(3, s.n), 55)),
    spiral: (u, ts, s) => each(ts, async t => {
      const dur = (s.dur || 320) + 80;
      for (let k = 0; k < 2; k++) add({ x: u.x, y: u.y, shape: s.sh, color: C3(s)[k], size: s.sz * .8, max: dur, glow: true, fade: false,
        follow: p => { const f = Math.min(1, p.life / dur); const an = f * 18 + k * Math.PI; p.x = u.x + (t.x - u.x) * f + Math.cos(an) * 16; p.y = u.y + (t.y - u.y) * f + Math.sin(an) * 16; trailP(p, s); } });
      await wait(dur);
    }),
    beam: async (u, ts, s) => {
      ts.forEach(t => { add({ x: u.x, y: u.y, x2: t.x, y2: t.y, shape: 'beam', size: s.sz * 1.7, grow: -.25, color: C3(s)[0], max: 460, glow: true });
        for (let i = 0; i < 10; i++) add({ shape: s.sh, size: s.sz * .5, color: col(s), max: 300, delay: i * 25, glow: true, follow: p => { const f = p.life / p.max; p.x = u.x + (t.x - u.x) * f; p.y = u.y + (t.y - u.y) * f + Math.sin(f * 20 + i) * 6; } }); });
      await wait(200);
    },
    pillar: async (u, ts, s) => {
      ts.forEach(t => { add({ x: t.x, y: t.y - 120, x2: t.x, y2: t.y + 40, shape: 'beam', size: 4, grow: 2.2, color: C3(s)[0], max: 420, glow: true, alpha: .8 });
        for (let i = 0; i < s.n * 3; i++) add({ x: t.x + R(-22, 22), y: t.y + 40, vy: R(-7, -4), shape: s.sh, size: R(s.sz * .4, s.sz * .8), color: col(s), max: 450, delay: R(0, 150), glow: s.glow, vr: s.spin }); });
      await wait(260);
    },
    rain: async (u, ts, s) => {
      ts.forEach(t => { for (let i = 0; i < s.n * 3; i++) add({ x: t.x + R(-50, 50), y: t.y - R(90, 160), vy: R(6, 9), vx: R(-1, 1), shape: s.sh, size: R(s.sz * .5, s.sz), color: col(s), max: R(260, 380), delay: R(0, 220), glow: s.glow, vr: s.spin, rot: R(0, 6) }); });
      await wait(380);
    },
    rise: async (u, ts, s) => {
      ts.forEach(t => { for (let i = 0; i < s.n * 4; i++) add({ x: t.x + R(-40, 40), y: t.y + R(20, 50), vy: R(-4.5, -2), shape: s.sh, size: R(s.sz * .5, s.sz), grow: -.08, color: col(s), color2: C3(s)[2], glow: s.glow, max: R(380, 600), delay: R(0, 220) }); });
      await wait(360);
    },
    sweep: async (u, ts, s) => {
      ts.forEach(t => { for (let i = 0; i < 4; i++) add({ x: t.x - 100, y: t.y + 24 - i * 14, vx: 7, shape: 'arc', size: 22, color: col(s), lw: 6, max: 420, delay: i * 70 });
        for (let i = 0; i < s.n * 2; i++) add({ x: t.x - 90, y: t.y + R(-30, 30), vx: R(5, 8), shape: s.sh, size: s.sz * .6, color: col(s), max: 420, delay: R(0, 200) }); });
      await wait(380);
    },
    orbit: async (u, ts, s) => {
      ts.forEach(t => { for (let i = 0; i < s.n * 3; i++) { const r0 = R(25, 70), a0 = R(0, 6), dir = s.spin >= 0 ? 1 : -1; add({ shape: s.sh, size: R(s.sz * .5, s.sz * .9), color: col(s), max: 560, delay: R(0, 150), glow: s.glow, follow: p => { const f = p.life / p.max; const an = a0 + f * 9 * dir; const r = r0 * (1 - f * .75); p.x = t.x + Math.cos(an) * r; p.y = t.y + Math.sin(an) * r * .6; p.rot = an; } }); } });
      await wait(460);
    },
    converge: async (u, ts, s) => {
      ts.forEach(t => { for (let i = 0; i < s.n * 3; i++) { const a0 = R(0, 6), r0 = R(70, 110); add({ shape: s.sh, size: s.sz * .7, color: col(s), max: 380, delay: i * 15, glow: s.glow, follow: p => { const f = p.life / p.max; p.x = t.x + Math.cos(a0 + f * 2) * r0 * (1 - f); p.y = t.y + Math.sin(a0 + f * 2) * r0 * (1 - f) * .7; } }); } });
      await wait(400);
    },
    twinkle: async (u, ts, s) => {
      ts.forEach(t => { for (let i = 0; i < s.n * 4; i++) add({ x: t.x + R(-55, 55), y: t.y + R(-55, 40), shape: s.sh, size: 2, grow: s.sz / 26, color: col(s), max: 420, delay: R(0, 260), glow: true, vr: .1 }); });
      await wait(400);
    },
    ripple: async (u, ts, s) => { ts.forEach(t => { for (let i = 0; i < 4; i++) add({ x: t.x, y: t.y, shape: 'ring', size: 4, grow: 2.4, color: col(s), lw: 4, max: 420, delay: i * 90, glow: true }); }); await wait(380); },
    bolt: async (u, ts, s) => {
      ts.forEach(t => { for (let k = 0; k < 2 + (s.big || 0); k++) { const pts = []; let x = t.x + R(-30, 30); for (let y = -10; y < t.y; y += 20) { pts.push([x, y]); x += R(-18, 18); } pts.push([t.x, t.y]); add({ shape: 'bolt', pts, color: C3(s)[0], lw: 5 + s.sz / 3, max: 260, glow: true, delay: k * 80 }); } });
      await wait(220);
    },
    ground: async (u, ts, s) => {
      UI.shake(field); setTimeout(() => UI.shake(field), 220 / spd());
      ts.forEach(t => { for (let i = 0; i < s.n * 4; i++) add({ x: t.x + R(-60, 60), y: t.y + 50, vy: R(-7, -3), vx: R(-1.5, 1.5), ay: .35, shape: s.sh, size: R(s.sz * .5, s.sz), color: col(s), max: 700, delay: R(0, 200), vr: .2 }); });
      await wait(380);
    },
    slashes: async (u, ts, s) => {
      const n = Math.min(4, Math.max(1, s.n - 1));
      ts.forEach(t => { for (let i = 0; i < n; i++) { const rot = (s.spin >= 0 ? 1 : -1) * (.6 + i * .25); add({ x: t.x + (i - (n - 1) / 2) * 12, y: t.y, shape: 'line', size: 4, grow: 2.6 + s.sz / 10, rot, color: i % 2 ? C3(s)[0] : '#fff', lw: 4 + s.sz / 4, max: 260, delay: i * 60, glow: true }); } });
      await wait(160 + n * 60);
    },
    fist: async (u, ts, s) => { ts.forEach(t => add({ x: t.x - 50, y: t.y + 24, shape: 'fist', size: s.sz + 4, grow: .5, color: C3(s)[0] === '#ffffff' ? '#ffe0c0' : '#ffe0c0', max: 230, vx: 3.6, vy: -1.6, fade: false })); await wait(210); },
    kick: async (u, ts, s) => { ts.forEach(t => { for (let i = 0; i < 6; i++) add({ x: t.x - 80 + i * 7, y: t.y + 34 - i * 7, shape: 'line', size: 18, color: col(s), lw: 4, rot: -.6, max: 220, delay: i * 22, vx: 5, vy: -5, glow: s.glow }); }); await wait(190); },
    bite: async (u, ts, s) => { ts.forEach(t => { add({ x: t.x, y: t.y - 44, shape: 'arc', size: 28, rot: Math.PI / 2, color: '#fff', lw: 8, max: 220, vy: 2.8, fade: false }); add({ x: t.x, y: t.y + 44, shape: 'arc', size: 28, rot: -Math.PI / 2, color: '#fff', lw: 8, max: 220, vy: -2.8, fade: false }); }); await wait(210); },
    dice: async (u, ts, s, o) => { await each(ts, t => proj(u, t, { shape: 'die', color: '#fff', size: 9, spin: .5, arc: 70, dur: 380 })); ts.forEach(t => add({ x: t.x, y: t.y - 30, shape: 'die', n: o.roll || 6, size: 14, vy: -1.2, max: 700, color2: C3(s)[0] })); },
    drain: async (u, ts, s) => {
      await wait(60);
      ts.forEach(t => { for (let i = 0; i < 10; i++) { const ox = R(-15, 15), oy = R(-15, 15); add({ shape: s.sh, size: s.sz * .5, color: '#7ef08a', glow: true, max: 480, delay: 120 + i * 35, follow: p => { const f = p.life / p.max; p.x = t.x + ox + (u.x - t.x - ox) * f; p.y = t.y + oy + (u.y - t.y - oy) * f - Math.sin(f * Math.PI) * 34; } }); } });
    },
    up: async (u, ts, s) => { ts.forEach(t => { for (let i = 0; i < s.n * 3; i++) add({ x: t.x + R(-38, 38), y: t.y + R(10, 40), vy: R(-3, -1.5), shape: pick(['arrow', 'plus', s.sh]), size: R(6, 11), color: col(s), max: 600, delay: R(0, 220), glow: true }); add({ x: t.x, y: t.y, shape: 'ring', size: 6, grow: 2, color: C3(s)[0], lw: 3, max: 380, glow: true }); }); await wait(360); },
    down: async (u, ts, s) => { ts.forEach(t => { for (let i = 0; i < s.n * 2 + 2; i++) add({ x: t.x + R(-38, 38), y: t.y - 44, vy: 3, rot: Math.PI, shape: 'arrow', size: 8, color: pick(['#6fa8ff', '#b0d0ff', C3(s)[0]]), max: 520, delay: i * 45 }); }); await wait(320); },
    mist: async (u, ts, s) => { ts.forEach(t => { for (let i = 0; i < 14; i++) add({ x: t.x + R(-40, 40), y: t.y + R(-20, 40), vx: R(-.6, .6), vy: R(-1.2, -.3), shape: 'smoke', size: R(6, 11), grow: .12, color: col(s), alpha: .5, max: 620, delay: R(0, 150) }); }); await wait(350); },
  };
  const IMP = {
    burst: (t, s) => burst(t, { n: 10 + s.sz, color: C3(s), shape: s.ish, speed: 6, size: s.sz * .7, glow: s.glow, spin: true }),
    ring: (t, s) => { ring(t, C3(s)[0], { lw: 5, grow: 2.6, glow: s.glow }); ring(t, '#fff', { lw: 2, grow: 3.4 }); },
    stars: (t, s) => burst(t, { n: 10, color: ['#fff', '#ffe36b', C3(s)[0]], shape: 'sparkle', speed: 6, size: 9, glow: true }),
    cross: (t, s) => { add({ x: t.x, y: t.y, shape: 'line', size: 4, grow: 3, rot: .8, color: '#fff', lw: 6, max: 260, glow: true }); add({ x: t.x, y: t.y, shape: 'line', size: 4, grow: 3, rot: -.8, color: C3(s)[0], lw: 6, max: 260, glow: true, delay: 40 }); },
    splash: (t, s) => burst(t, { n: 16, color: C3(s), shape: 'drop', speed: 6, grav: .3, size: 6, max: 650 }),
    shatter: (t, s) => burst(t, { n: 14, color: C3(s), shape: 'shard', speed: 7, size: 8, spin: true, grav: .15, max: 650 }),
    implode: (t, s) => { for (let i = 0; i < 12; i++) { const a0 = R(0, 6); add({ shape: 'circle', size: 4, color: col(s), glow: true, max: 260, follow: p => { const f = p.life / p.max; p.x = t.x + Math.cos(a0) * 70 * (1 - f); p.y = t.y + Math.sin(a0) * 70 * (1 - f); } }); } setTimeout(() => flash(t, C3(s)[0], 50), 240 / spd()); },
    explode: (t, s) => { flash(t, '#fff', 80); ring(t, '#ffe15a', { lw: 7, grow: 3.6 }); burst(t, { n: 26, color: ['#ffe15a', '#ff8a3a', '#fff', C3(s)[0]], speed: 9, size: 9, grow: -.1, glow: true }); burst(t, { n: 8, color: '#8888', shape: 'smoke', speed: 2.5, size: 10, grow: .15, max: 800 }); },
    spiral: (t, s) => { for (let i = 0; i < 14; i++) { const a0 = i / 14 * Math.PI * 2; add({ shape: s.ish, size: s.sz * .5, color: col(s), max: 520, glow: s.glow, follow: p => { const f = p.life / p.max; const an = a0 + f * 5; p.x = t.x + Math.cos(an) * f * 80; p.y = t.y + Math.sin(an) * f * 55; } }); } },
    shock: (t, s) => { for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; add({ x: t.x, y: t.y, vx: Math.cos(an) * 7, vy: Math.sin(an) * 7, shape: 'spark', rot: an, size: 9, color: C3(s)[0], max: 300, glow: true, drag: .88 }); } },
    petals: (t, s) => { for (let i = 0; i < 12; i++) add({ x: t.x + R(-40, 40), y: t.y - R(20, 50), vy: R(.6, 1.6), vx: R(-1, 1), shape: 'petal', size: R(4, 7), color: col(s), max: 800, vr: .15, rot: R(0, 6) }); },
    sparks: (t, s) => burst(t, { n: 14, color: ['#fff', C3(s)[0]], shape: 'line', speed: 8, size: 7, lw: 2, glow: true }),
  };
  // ---- 演出用DOM（カットイン・暗転） ----
  function dim(on, color) {
    if (!field) return;
    let d = field.querySelector('.fxdim');
    if (!d) { d = document.createElement('div'); d.className = 'fxdim'; field.appendChild(d); }
    d.style.background = color || 'radial-gradient(circle, #0000 30%, #000a)';
    d.classList.toggle('on', on);
  }
  async function cutin(img, name, colors, side) {
    if (!field || !img) return;
    const c = document.createElement('div');
    c.className = 'cutin' + (side === 1 ? ' foe' : '');
    c.style.setProperty('--c1', colors[0]); c.style.setProperty('--c2', colors[1] || '#fff');
    c.innerHTML = `<div class="cbar"><img src="${img.src}"><span>${U.esc(name)}</span></div>`;
    field.appendChild(c);
    if (typeof Sound !== 'undefined') Sound.se('cutin');
    await wait(900);
    c.classList.add('out'); await wait(200); c.remove();
  }
  // =====================================================================
  // ぞくせい別の「シグネチャー演出」と「場の雰囲気」
  //  ・同じぞくせいでも技ごとに 4種類から選ばれる（技名で固定）
  //  ・攻撃技のときは ぞくせいごとに 画面全体の色・動き（雰囲気）が変わる
  // =====================================================================
  const FW = () => W, FH = () => H;
  // --- 汎用パーツ（ぞくせいごとに形・色・動きを変えて使う） ---
  const G = {
    // 画面全体を横切る嵐（風・吹雪・砂嵐・葉っぱ・虫の群れ など）
    storm(ts, o) {
      const n = o.n || 46;
      for (let i = 0; i < n; i++) {
        const fromLeft = o.dir !== 'left';
        const y0 = R(0, FH()), x0 = fromLeft ? R(-120, -10) : FW() + R(10, 120);
        add({ x: x0, y: y0, vx: (fromLeft ? 1 : -1) * R(o.speed || 10, (o.speed || 10) * 1.6), vy: o.vy != null ? R(o.vy - 1, o.vy + 1) : R(-1, 1.5),
          shape: o.shape, size: R(o.size * .6, o.size), color: pick(o.colors), max: R(500, 800), delay: R(0, 420), glow: o.glow, vr: o.spin ? R(-.3, .3) : 0, rot: o.rot || 0, lw: o.lw || 3, alpha: o.alpha || 1 });
      }
    },
    // 空から降ってくる（隕石・岩・つらら・雨）
    skyFall(ts, o) {
      ts.forEach(t => { for (let i = 0; i < (o.count || 5); i++) {
        const x = t.x + R(-50, 50), big = o.big && i === 0;
        add({ x: x + 60, y: -40 - R(0, 60), vx: -2.2, vy: big ? 9 : R(9, 13), shape: o.shape, size: big ? o.size * 2.2 : R(o.size * .6, o.size), color: pick(o.colors), color2: o.colors[2], max: 520, delay: i * 70, glow: o.glow, vr: .2, rot: R(0, 6),
          follow: p => { if (p.y >= t.y + 10 && !p.hit) { p.hit = 1; p.vy = 0; p.vx = 0; p.max = p.life + 80; burst({ x: p.x, y: t.y + 10 }, { n: big ? 14 : 6, color: o.colors, shape: o.chip || 'square', speed: big ? 7 : 4, size: big ? 7 : 4, grav: .3, max: 500 }); if (big) UI.shake(field); } } });
      } });
    },
    // 地面から突き上がる（岩のトゲ・つらら・ツル・ほのおの柱）
    groundRise(ts, o) {
      ts.forEach(t => { for (let i = 0; i < (o.count || 5); i++) {
        const x = t.x + (i - (o.count || 5) / 2) * 16 + R(-4, 4);
        add({ x, y: t.y + 56, vy: -R(5, 8), drag: .86, shape: o.shape, size: R(o.size * .7, o.size * 1.2), rot: o.rot != null ? o.rot : -Math.PI / 2, color: pick(o.colors), color2: o.colors[2], max: 560, delay: i * 45, glow: o.glow, lw: o.lw || 4 });
      } });
    },
    // 柱（ほのおの柱・水柱・光の柱）
    column(ts, o) {
      ts.forEach(t => {
        add({ x: t.x, y: t.y - 160, x2: t.x, y2: t.y + 50, shape: 'beam', size: 6, grow: o.width || 3, color: o.colors[0], max: 520, glow: true, alpha: .85 });
        for (let i = 0; i < (o.n || 24); i++) add({ x: t.x + R(-26, 26), y: t.y + 50, vy: R(-9, -5), shape: o.shape, size: R(o.size * .5, o.size), color: pick(o.colors), color2: o.colors[2], max: 520, delay: R(0, 220), glow: o.glow, vr: o.spin ? .2 : 0 });
      });
    },
    // 渦（うずしお・竜巻・念力）
    vortex(ts, o) {
      ts.forEach(t => { for (let i = 0; i < (o.n || 26); i++) { const a0 = R(0, 6), r0 = R(20, 80), dir = o.dir || 1;
        add({ shape: o.shape, size: R(o.size * .5, o.size), color: pick(o.colors), max: 700, delay: R(0, 200), glow: o.glow,
          follow: p => { const f = p.life / p.max; const an = a0 + f * 10 * dir; const r = r0 * (o.out ? f : 1 - f * .8); p.x = t.x + Math.cos(an) * r; p.y = t.y + Math.sin(an) * r * .55 - (o.lift ? f * 60 : 0); p.rot = an; } }); } });
    },
    // 放射状に広がる（爆発・オーラ・ハート）
    nova(ts, o) {
      ts.forEach(t => {
        for (let k = 0; k < (o.rings || 2); k++) add({ x: t.x, y: t.y, shape: 'ring', size: 8, grow: 3.4, color: o.colors[k % o.colors.length], lw: 6 - k * 2, max: 420, delay: k * 110, glow: true });
        for (let i = 0; i < (o.n || 18); i++) { const an = i / (o.n || 18) * Math.PI * 2; add({ x: t.x, y: t.y, vx: Math.cos(an) * (o.speed || 6), vy: Math.sin(an) * (o.speed || 6) * .7, drag: .93, shape: o.shape, size: o.size, rot: an, color: pick(o.colors), max: 600, delay: 60, glow: o.glow, vr: o.spin ? .2 : 0 }); }
      });
    },
    // 大きな物体（つき・ひのたま・りゅうせい）が落ちてくる／ふくらむ
    bigObj(ts, o) {
      ts.forEach(t => {
        add({ x: t.x + (o.fromSide ? -260 : 0), y: o.fromTop ? t.y - 220 : t.y, vx: o.fromSide ? 13 : 0, vy: o.fromTop ? 11 : 0, shape: o.shape, size: o.size, grow: o.grow || 0, color: o.colors[0], color2: o.colors[2], max: o.fromTop || o.fromSide ? 280 : 520, glow: o.glow, fade: false, vr: o.spin || 0,
          follow: p => { if ((o.fromTop && p.y >= t.y) || (o.fromSide && p.x >= t.x)) { p.vx = 0; p.vy = 0; p.x = t.x; p.y = t.y; } } });
        setTimeout(() => { flash(t, o.colors[1] || '#fff', 90); burst(t, { n: 24, color: o.colors, shape: o.chip || o.shape, speed: 8, size: o.size * .3, glow: true, spin: true }); if (o.shake) UI.shake(field); }, (o.fromTop || o.fromSide ? 280 : 420) / spd());
      });
    },
    // 連打（パンチラッシュ・つつく・ひっかき連打）
    rush(ts, o) {
      ts.forEach(t => { for (let i = 0; i < (o.n || 7); i++) { const x = t.x + R(-34, 34), y = t.y + R(-30, 24);
        add({ x, y, shape: o.shape, size: o.size, grow: .6, color: pick(o.colors), max: 160, delay: i * 70, rot: R(-1, 1), fade: false, glow: o.glow, lw: o.lw || 4 });
        add({ x, y, shape: 'ring', size: 4, grow: 2.2, color: '#fff', lw: 3, max: 200, delay: i * 70 + 60, glow: true });
      } });
    },
    // 鎖状の稲妻（相手から相手へ）
    chain(u, ts, o) {
      const pts = [u].concat(ts);
      for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1];
        for (let k = 0; k < 3; k++) { const P = []; const n = 8; for (let j = 0; j <= n; j++) { const f = j / n; P.push([a.x + (b.x - a.x) * f + (j && j < n ? R(-14, 14) : 0), a.y + (b.y - a.y) * f + (j && j < n ? R(-14, 14) : 0)]); }
          add({ shape: 'bolt', pts: P, color: pick(o.colors), lw: 4, max: 220, delay: i * 90 + k * 50, glow: true }); }
      }
    },
    // 画面いっぱいの波（なみのり系）
    wave(ts, o) {
      const y0 = ts.length ? ts.reduce((a, t) => a + t.y, 0) / ts.length : FH() / 2;
      for (let row = 0; row < 7; row++) for (let i = 0; i < 16; i++) {
        add({ x: -60 - i * 26, y: y0 + 60 - row * 22 + Math.sin(i) * 8, vx: 12, shape: o.shape, size: R(o.size * .6, o.size), color: pick(o.colors), max: 700, delay: row * 25, glow: o.glow, alpha: .85 });
      }
    },
    // 糸・つる・くさり（相手に巻き付く）
    bind(ts, o) {
      ts.forEach(t => { for (let k = 0; k < (o.n || 3); k++) { const ph = R(0, 6);
        for (let i = 0; i < 18; i++) add({ shape: 'circle', size: o.size || 3, color: pick(o.colors), max: 620, delay: k * 80 + i * 14, glow: o.glow,
          follow: p => { const f = Math.min(1, p.life / 400); const an = ph + i * .5 + f * 3; p.x = t.x + Math.cos(an) * 36; p.y = t.y + 40 - i * 4.4 * f + Math.sin(an) * 8; } }); } });
    },
  };
  // --- ぞくせい別の色 ---
  const TC = {
    normal: ['#ffffff', '#f2efe4', '#bdb8a6'], fire: ['#ff6a1a', '#ffd23f', '#ff2d1a'], water: ['#3fa9f5', '#bfe9ff', '#1d5fd1'], grass: ['#5fd06a', '#c8f7a0', '#2f8f3a'],
    electric: ['#ffe14a', '#ffffff', '#ffb800'], ice: ['#bff3ff', '#ffffff', '#6fd6ff'], fighting: ['#ff5a3a', '#ffe0c0', '#c22e28'], poison: ['#b04fd0', '#e1a8ff', '#6d2a8a'],
    ground: ['#c9a06a', '#f0d8a8', '#8a5a2e'], flying: ['#cfe6ff', '#ffffff', '#8fb4f0'], psychic: ['#ff6ab8', '#ffd0ec', '#b04fd0'], bug: ['#a6d11a', '#e8f27a', '#5a7a10'],
    rock: ['#b6a136', '#e6d8a0', '#6d5a3a'], ghost: ['#8a6ad0', '#d8c8ff', '#3b2a6a'], dragon: ['#7a4bff', '#ffd23f', '#3b1fb0'], dark: ['#5a4a6a', '#c8b8d8', '#1d1a24'],
    steel: ['#c8d0e0', '#ffffff', '#7a8296'], fairy: ['#ff9ad8', '#ffffff', '#ff5aa8'],
  };
  // --- ぞくせい別シグネチャー（各4種） ---
  const SIG = {
    normal: [ts => G.nova(ts, { shape: 'star', colors: TC.normal, n: 14, size: 7, glow: true }), ts => G.rush(ts, { shape: 'star', colors: TC.normal, size: 12, glow: true }),
      (ts, u) => G.chain(u, ts, { colors: ['#fff', '#fffbe0'] }), ts => G.storm(ts, { shape: 'line', colors: ['#ffffff', '#ffffffaa'], size: 22, speed: 22, n: 30, lw: 3 })],
    fire: [ts => G.column(ts, { shape: 'flame', colors: TC.fire, size: 13, width: 3.4, n: 30, glow: true }), ts => G.vortex(ts, { shape: 'flame', colors: TC.fire, size: 11, glow: true, lift: true }),
      ts => G.bigObj(ts, { shape: 'circle', colors: TC.fire, size: 30, fromTop: true, glow: true, chip: 'flame', shake: true }), ts => G.storm(ts, { shape: 'flame', colors: TC.fire, size: 12, speed: 9, n: 40, glow: true, vy: -1.5 })],
    water: [ts => G.wave(ts, { shape: 'circle', colors: TC.water, size: 14, glow: false }), ts => G.column(ts, { shape: 'drop', colors: TC.water, size: 9, width: 3, n: 34 }),
      ts => G.vortex(ts, { shape: 'bubble', colors: TC.water, size: 9, dir: -1 }), ts => G.skyFall(ts, { shape: 'drop', colors: TC.water, size: 9, count: 12, chip: 'drop' })],
    grass: [ts => G.storm(ts, { shape: 'leaf', colors: TC.grass, size: 10, speed: 11, n: 50, spin: true }), ts => G.bind(ts, { colors: TC.grass, n: 3, size: 4 }),
      ts => G.groundRise(ts, { shape: 'leaf', colors: TC.grass, size: 16, count: 7 }), ts => G.nova(ts, { shape: 'petal', colors: ['#ff9ad8', '#fff', '#c8f7a0'], n: 20, size: 8, spin: true })],
    electric: [(ts, u) => G.chain(u, ts, { colors: TC.electric }), ts => { for (const t of ts) for (let k = 0; k < 5; k++) { const P = []; let x = t.x + R(-70, 70); for (let y = -10; y < t.y; y += 18) { P.push([x, y]); x += R(-20, 20); } P.push([t.x + R(-20, 20), t.y]); add({ shape: 'bolt', pts: P, color: pick(TC.electric), lw: 6, max: 240, delay: k * 70, glow: true }); } },
      ts => G.nova(ts, { shape: 'spark', colors: TC.electric, n: 22, size: 10, speed: 8, glow: true }), ts => G.vortex(ts, { shape: 'spark', colors: TC.electric, size: 9, glow: true, out: true })],
    ice: [ts => G.storm(ts, { shape: 'sparkle', colors: TC.ice, size: 7, speed: 12, n: 60, glow: true, vy: 1.5 }), ts => G.groundRise(ts, { shape: 'crystal', colors: TC.ice, size: 18, count: 6, rot: 0, glow: true }),
      ts => G.skyFall(ts, { shape: 'shard', colors: TC.ice, size: 13, count: 6, chip: 'crystal', glow: true }), ts => G.nova(ts, { shape: 'crystal', colors: TC.ice, n: 12, size: 10, speed: 5, glow: true })],
    fighting: [ts => G.rush(ts, { shape: 'fist', colors: ['#ffe0c0'], size: 13, n: 8 }), ts => G.nova(ts, { shape: 'line', colors: TC.fighting, n: 16, size: 16, speed: 9, glow: true, rings: 3 }),
      ts => G.storm(ts, { shape: 'line', colors: ['#ffffffcc', '#ff5a3a88'], size: 30, speed: 26, n: 26, lw: 4 }), ts => G.rush(ts, { shape: 'star', colors: TC.fighting, size: 14, n: 5, glow: true })],
    poison: [ts => G.vortex(ts, { shape: 'smoke', colors: TC.poison, size: 13, out: true }), ts => G.skyFall(ts, { shape: 'drop', colors: TC.poison, size: 10, count: 9, chip: 'drop' }),
      ts => G.wave(ts, { shape: 'smoke', colors: TC.poison, size: 16 }), ts => G.groundRise(ts, { shape: 'bubble', colors: TC.poison, size: 12, count: 8 })],
    ground: [ts => { UI.shake(field); setTimeout(() => UI.shake(field), 200 / spd()); G.groundRise(ts, { shape: 'rockchip', colors: TC.ground, size: 14, count: 8, rot: 0 }); },
      ts => G.storm(ts, { shape: 'square', colors: TC.ground, size: 5, speed: 14, n: 80, alpha: .8 }), ts => G.vortex(ts, { shape: 'square', colors: TC.ground, size: 6, lift: true }),
      ts => { for (const t of ts) for (let i = 0; i < 6; i++) add({ x: t.x - 70 + i * 26, y: t.y + 50, shape: 'line', size: 6, grow: 1.4, rot: R(-.6, .6), color: '#5a3a1a', lw: 4, max: 600, delay: i * 40 }); UI.shake(field); }],
    flying: [ts => G.storm(ts, { shape: 'arc', colors: TC.flying, size: 20, speed: 18, n: 30, lw: 4 }), ts => G.vortex(ts, { shape: 'feather', colors: TC.flying, size: 10, lift: true }),
      ts => G.storm(ts, { shape: 'feather', colors: ['#ffffff', '#cfe6ff', '#ffe9b0'], size: 10, speed: 8, n: 40, spin: true }), ts => G.nova(ts, { shape: 'arc', colors: TC.flying, n: 10, size: 18, speed: 7 })],
    psychic: [ts => { for (const t of ts) for (let i = 0; i < 6; i++) add({ x: t.x, y: t.y, shape: 'ring', size: 4, grow: 3, color: pick(TC.psychic), lw: 5, max: 520, delay: i * 80, glow: true }); field.classList.remove('warp'); void field.offsetWidth; field.classList.add('warp'); },
      ts => G.vortex(ts, { shape: 'circle', colors: TC.psychic, size: 6, glow: true }), ts => G.bigObj(ts, { shape: 'circle', colors: TC.psychic, size: 6, grow: 1.6, glow: true }),
      ts => G.nova(ts, { shape: 'sparkle', colors: TC.psychic, n: 16, size: 10, glow: true, rings: 3 })],
    bug: [ts => G.vortex(ts, { shape: 'circle', colors: ['#2b2433', '#5a7a10', '#a6d11a'], size: 3, dir: 1 }), ts => G.bind(ts, { colors: ['#ffffff', '#f0f0f0'], n: 4, size: 2 }),
      ts => G.storm(ts, { shape: 'circle', colors: ['#3a3a20', '#a6d11a'], size: 3, speed: 9, n: 70, vy: 0 }), ts => G.rush(ts, { shape: 'shard', colors: TC.bug, size: 10, n: 9 })],
    rock: [ts => G.skyFall(ts, { shape: 'rockchip', colors: TC.rock, size: 16, count: 6, big: true, chip: 'rockchip' }), ts => G.groundRise(ts, { shape: 'shard', colors: TC.rock, size: 20, count: 6 }),
      ts => G.bigObj(ts, { shape: 'rockchip', colors: TC.rock, size: 34, fromSide: true, spin: .2, chip: 'rockchip', shake: true }), ts => G.nova(ts, { shape: 'rockchip', colors: TC.rock, n: 14, size: 9, speed: 7, spin: true })],
    ghost: [ts => G.groundRise(ts, { shape: 'wisp', colors: TC.ghost, size: 14, count: 5, rot: 0, glow: true }), ts => G.vortex(ts, { shape: 'wisp', colors: TC.ghost, size: 11, glow: true }),
      ts => { for (const t of ts) { add({ x: t.x - 18, y: t.y - 30, shape: 'circle', size: 5, color: '#ff3a5a', max: 500, glow: true }); add({ x: t.x + 18, y: t.y - 30, shape: 'circle', size: 5, color: '#ff3a5a', max: 500, glow: true }); } G.nova(ts, { shape: 'smoke', colors: TC.ghost, n: 12, size: 10, speed: 4 }); },
      ts => G.storm(ts, { shape: 'wisp', colors: TC.ghost, size: 10, speed: 6, n: 24, glow: true })],
    dragon: [ts => G.skyFall(ts, { shape: 'star', colors: TC.dragon, size: 14, count: 8, glow: true, chip: 'sparkle', big: true }), ts => G.vortex(ts, { shape: 'scale', colors: TC.dragon, size: 10, glow: true }),
      (ts, u) => { for (const t of ts) for (let i = 0; i < 20; i++) add({ x: u.x, y: u.y, vx: (t.x - u.x) / 22 + R(-1.5, 1.5), vy: (t.y - u.y) / 22 + R(-1.5, 1.5), shape: 'flame', size: R(8, 14), grow: .3, color: pick(TC.dragon), max: 420, delay: i * 15, glow: true }); },
      ts => G.nova(ts, { shape: 'scale', colors: TC.dragon, n: 16, size: 10, glow: true, rings: 3 })],
    dark: [ts => { for (const t of ts) for (let i = 0; i < 3; i++) add({ x: t.x, y: t.y, shape: 'crescent', size: 26, rot: i * 1.2, color: pick(TC.dark), max: 320, delay: i * 90, vr: .25, glow: false }); },
      ts => G.vortex(ts, { shape: 'smoke', colors: TC.dark, size: 12 }), ts => G.rush(ts, { shape: 'line', colors: ['#ffffff', '#c8b8d8'], size: 20, n: 6, lw: 5 }),
      ts => G.bigObj(ts, { shape: 'circle', colors: ['#1d1a24', '#5a4a6a', '#000000'], size: 8, grow: 1.4 })],
    steel: [ts => G.vortex(ts, { shape: 'gear', colors: TC.steel, size: 12, out: true }), ts => G.nova(ts, { shape: 'shard', colors: TC.steel, n: 16, size: 10, speed: 8, glow: true }),
      ts => G.skyFall(ts, { shape: 'gear', colors: TC.steel, size: 18, count: 4, big: true, chip: 'shard' }), ts => G.storm(ts, { shape: 'shard', colors: TC.steel, size: 10, speed: 18, n: 30, glow: true })],
    fairy: [ts => G.bigObj(ts, { shape: 'crescent', colors: ['#fff6b0', '#ffffff', '#ff9ad8'], size: 34, fromTop: true, glow: true, chip: 'sparkle' }), ts => G.nova(ts, { shape: 'heart', colors: TC.fairy, n: 14, size: 10, glow: true }),
      ts => G.storm(ts, { shape: 'sparkle', colors: ['#ffffff', '#ffd0ec', '#fff6b0'], size: 8, speed: 7, n: 50, glow: true }), ts => G.vortex(ts, { shape: 'heart', colors: TC.fairy, size: 8, glow: true, lift: true })],
  };
  // --- アーツごとの固有シグネチャー（データの fxs.sg で 種類・形・強さ・向きが決まる。同じぞくせいでも 1つずつ ちがう） ---
  const GEN = {
    storm: (ts, u, o) => G.storm(ts, { shape: o.sh, colors: o.c, size: 9 * o.k, speed: 10 * o.k, n: Math.round(40 * o.k), glow: o.glow, spin: true, dir: o.dir > 0 ? 'right' : 'left' }),
    stormL: (ts, u, o) => G.storm(ts, { shape: o.sh, colors: o.c, size: 12 * o.k, speed: 6, n: Math.round(26 * o.k), glow: o.glow, vy: -2 * o.dir, dir: o.dir > 0 ? 'left' : 'right' }),
    rain: (ts, u, o) => G.skyFall(ts, { shape: o.sh, colors: o.c, size: 10 * o.k, count: Math.round(8 * o.k), chip: o.sh, glow: o.glow, big: o.k > 1.05 }),
    spikes: (ts, u, o) => G.groundRise(ts, { shape: o.sh, colors: o.c, size: 15 * o.k, count: Math.round(6 * o.k), rot: o.dir > 0 ? -Math.PI / 2 : 0, glow: o.glow }),
    column: (ts, u, o) => G.column(ts, { shape: o.sh, colors: o.c, size: 10 * o.k, width: 2.4 * o.k, n: Math.round(26 * o.k), glow: o.glow, spin: true }),
    vortexIn: (ts, u, o) => G.vortex(ts, { shape: o.sh, colors: o.c, size: 9 * o.k, n: Math.round(26 * o.k), dir: o.dir, glow: o.glow }),
    vortexOut: (ts, u, o) => G.vortex(ts, { shape: o.sh, colors: o.c, size: 9 * o.k, n: Math.round(24 * o.k), dir: o.dir, glow: o.glow, out: true }),
    vortexLift: (ts, u, o) => G.vortex(ts, { shape: o.sh, colors: o.c, size: 9 * o.k, n: Math.round(24 * o.k), dir: o.dir, glow: o.glow, lift: true }),
    nova: (ts, u, o) => G.nova(ts, { shape: o.sh, colors: o.c, n: Math.round(16 * o.k), size: 9 * o.k, speed: 5 + 3 * o.k, glow: o.glow, rings: o.dir > 0 ? 2 : 3, spin: true }),
    meteor: (ts, u, o) => G.bigObj(ts, { shape: o.sh, colors: o.c, size: 26 * o.k, fromTop: true, glow: o.glow, chip: o.sh, shake: true, spin: .1 * o.dir }),
    ram: (ts, u, o) => G.bigObj(ts, { shape: o.sh, colors: o.c, size: 28 * o.k, fromSide: true, glow: o.glow, chip: o.sh, shake: true, spin: .2 * o.dir }),
    swell: (ts, u, o) => G.bigObj(ts, { shape: o.sh, colors: o.c, size: 6, grow: 1.2 + .5 * o.k, glow: o.glow, chip: o.sh }),
    rush: (ts, u, o) => G.rush(ts, { shape: o.sh, colors: o.c, size: 12 * o.k, n: Math.round(6 * o.k), glow: o.glow }),
    chain: (ts, u, o) => { G.chain(u, ts, { colors: o.c }); G.nova(ts, { shape: o.sh, colors: o.c, n: 8, size: 7 * o.k, speed: 5, rings: 1, glow: true }); },
    wave: (ts, u, o) => G.wave(ts, { shape: o.sh, colors: o.c, size: 12 * o.k, glow: o.glow }),
    bind: (ts, u, o) => { G.bind(ts, { colors: o.c, n: Math.round(3 * o.k), size: 3 + o.k, glow: o.glow }); G.rush(ts, { shape: o.sh, colors: o.c, size: 8, n: 3 }); },
    bolts: (ts, u, o) => { for (const t of ts) for (let k = 0; k < Math.round(4 * o.k); k++) { const P = []; let x = t.x + R(-70, 70); for (let y = -10; y < t.y; y += 18) { P.push([x, y]); x += R(-20, 20); } P.push([t.x + R(-20, 20), t.y]); add({ shape: 'bolt', pts: P, color: pick(o.c), lw: 5, max: 240, delay: k * 70, glow: true }); } G.nova(ts, { shape: o.sh, colors: o.c, n: 8, size: 7, speed: 5, rings: 1 }); },
    rings: (ts, u, o) => { for (const t of ts) for (let i = 0; i < Math.round(5 * o.k); i++) add({ x: t.x, y: t.y, shape: 'ring', size: 4, grow: 2.6 * o.k, color: pick(o.c), lw: 5, max: 520, delay: i * 80, glow: true }); G.vortex(ts, { shape: o.sh, colors: o.c, size: 6, n: 10, dir: o.dir }); },
    eyes: (ts, u, o) => { for (const t of ts) { add({ x: t.x - 18, y: t.y - 30, shape: o.sh, size: 6 * o.k, color: o.c[0], max: 520, glow: true }); add({ x: t.x + 18, y: t.y - 30, shape: o.sh, size: 6 * o.k, color: o.c[0], max: 520, glow: true }); } G.nova(ts, { shape: 'smoke', colors: o.c, n: 12, size: 10, speed: 4 }); },
    crescents: (ts, u, o) => { for (const t of ts) for (let i = 0; i < Math.round(3 * o.k); i++) add({ x: t.x, y: t.y, shape: 'crescent', size: 24 * o.k, rot: i * 1.2, color: pick(o.c), max: 320, delay: i * 90, vr: .25 * o.dir }); G.rush(ts, { shape: o.sh, colors: o.c, size: 8, n: 3 }); },
    cracks: (ts, u, o) => { for (const t of ts) for (let i = 0; i < Math.round(6 * o.k); i++) add({ x: t.x - 70 + i * 24, y: t.y + 50, shape: 'line', size: 6, grow: 1.4, rot: R(-.6, .6), color: o.c[3] || '#5a3a1a', lw: 4, max: 600, delay: i * 40 }); G.groundRise(ts, { shape: o.sh, colors: o.c, size: 10, count: 4 }); UI.shake(field); },
    breath: (ts, u, o) => { for (const t of ts) for (let i = 0; i < Math.round(20 * o.k); i++) add({ x: u.x, y: u.y, vx: (t.x - u.x) / 22 + R(-1.5, 1.5), vy: (t.y - u.y) / 22 + R(-1.5, 1.5), shape: o.sh, size: R(7, 13) * o.k, grow: .3, color: pick(o.c), max: 420, delay: i * 15, glow: o.glow }); },
    spiralOut: (ts, u, o) => { for (const t of ts) for (let i = 0; i < 16; i++) { const a0 = i / 16 * Math.PI * 2; add({ shape: o.sh, size: 7 * o.k, color: pick(o.c), max: 600, glow: o.glow, delay: i * 12, follow: p => { const f = p.life / p.max; const an = a0 + f * 6 * o.dir; p.x = t.x + Math.cos(an) * f * 90 * o.k; p.y = t.y + Math.sin(an) * f * 60 * o.k; p.rot = an; } }); } },
    cross: (ts, u, o) => { for (const t of ts) { for (let k = 0; k < 2; k++) add({ x: t.x, y: t.y, shape: 'line', size: 6, grow: 3.4 * o.k, rot: k ? .8 : -.8, color: o.c[k], lw: 7, max: 320, delay: k * 120, glow: true }); } G.nova(ts, { shape: o.sh, colors: o.c, n: 10, size: 8, speed: 7, rings: 1 }); },
    fountain: (ts, u, o) => { for (const t of ts) for (let i = 0; i < Math.round(22 * o.k); i++) add({ x: t.x + R(-10, 10), y: t.y + 30, vx: R(-3, 3), vy: R(-9, -5), ay: .35, shape: o.sh, size: R(5, 9) * o.k, color: pick(o.c), max: 700, delay: i * 18, glow: o.glow }); },
    halo: (ts, u, o) => { for (const t of ts) { add({ x: t.x, y: t.y - 56, shape: 'ring', size: 16 * o.k, grow: .2, color: o.c[0], lw: 4, max: 700, glow: true }); for (let i = 0; i < 10; i++) add({ x: t.x + R(-30, 30), y: t.y - 60, vy: R(1, 2.5), shape: o.sh, size: 6 * o.k, color: pick(o.c), max: 600, delay: i * 40, glow: true }); } },
  };
  function playSig(sg, type, s, ts, u) {
    const g = GEN[sg.g]; if (!g) return false;
    const base = TC[type] || TC.normal;
    const c = [C3(s)[0], base[0], C3(s)[1] || base[1], base[2]];
    g(ts, u, { sh: sg.sh || s.sh, c, k: sg.k || 1, dir: sg.dir || 1, glow: s.glow });
    return true;
  }
  const hashStr = t => { let x = 7; for (const c of String(t || '')) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  // 場の雰囲気（DOMオーバーレイ）
  function atmos(type, strong) {
    if (!field || !type) return;
    const d = document.createElement('div');
    d.className = 'fxatm t-' + type + (strong ? ' strong' : '');
    field.appendChild(d);
    setTimeout(() => d.remove(), 1300 / spd());
  }

  async function playSpec(s, userEl, targetEls, opt) {
    const u = center(userEl), ts = targetEls.filter(Boolean).map(t => center(t));
    if (s.big >= 2) await cutin(userEl, opt.moveName || '', C3(s), opt.side);
    if (s.big >= 1) dim(true);
    // 予備動作
    if (s.pre && s.pre !== 'none' && userEl) {
      userEl.classList.remove('pre-' + s.pre); void userEl.offsetWidth; userEl.classList.add('pre-' + s.pre);
      userEl.style.animationDuration = (420 / spd()) + 'ms';
      if (s.pre === 'charge') for (let i = 0; i < 12; i++) { const a0 = R(0, 6); add({ shape: 'circle', size: 3, color: col(s), glow: true, max: 380, delay: i * 18, follow: p => { const f = p.life / p.max; p.x = u.x + Math.cos(a0) * 60 * (1 - f); p.y = u.y + Math.sin(a0) * 60 * (1 - f); } }); }
      if (s.pre === 'glow') ring(u, C3(s)[0], { lw: 4, glow: true, grow: 2 });
      await wait(380);
      userEl.classList.remove('pre-' + s.pre); userEl.style.animationDuration = '';
    }
    const attack = opt.kind === 'attack';
    // ぞくせいの雰囲気（攻撃技のみ。強い技ほど濃く）
    if (attack && opt.type) atmos(opt.type, (opt.tier || 1) >= 3);
    const car = CAR[s.car] || CAR.proj;
    await car(u, ts, s, opt);
    // アーツごとの固有シグネチャー（なければ ぞくせい別の4種から）
    try {
      if (!(s.sg && opt.type && playSig(s.sg, opt.type, s, ts, u))) {
        const sigs = attack && SIG[opt.type];
        if (sigs) sigs[(s.sig != null ? s.sig : hashStr(opt.moveName)) % sigs.length](ts, u);
      }
    } catch (e) { console.warn('sig', e); }
    // 着弾
    ts.forEach(t => { if (s.fl) flash(t, '#fff', 30 + s.sz * 2); (s.imp || ['burst']).forEach(k => (IMP[k] || IMP.burst)(t, s)); });
    if (s.shk >= 1) UI.shake(field);
    if (s.shk >= 2 && field.parentElement) { field.classList.remove('punch'); void field.offsetWidth; field.classList.add('punch'); }
    await wait(120 + (s.shk || 0) * 40);
    if (s.big >= 1) setTimeout(() => dim(false), 250 / spd());
  }

  async function play(name, user, targets, opt = {}) {
    if (!Settings.v.fx || !cvs || !field) return;
    try {
      if (opt.spec) return await playSpec(opt.spec, user, targets, opt);
      const fn = T[name] || T.hit;
      const u = center(user, 0);
      const ts = targets.filter(Boolean).map(t => center(t, 0));
      await fn(u, ts, opt.color || '#fff', opt);
    } catch (e) { console.warn('fx', e); }
  }
  // サイコロを投げてファイモンを繰り出す
  async function toss(fromEl, toEl) {
    if (!cvs || !field || !fromEl || !toEl) return;
    const a = center(fromEl, -40), b = center(toEl);
    if (typeof Sound !== 'undefined') Sound.se('toss');
    await proj(a, b, { shape: 'die', color: '#fff', size: 8, spin: .7, arc: 90, dur: 430 });
    flash(b, '#fff', 46); burst(b, { n: 14, color: ['#fff', '#ffe36b', '#ffd6ec'], shape: 'sparkle', speed: 5, size: 7, glow: true });
    if (typeof Sound !== 'undefined') Sound.se('pop');
  }
  // レアカラー登場のきらめき
  function sparkle(el) {
    if (!cvs || !field || !el) return;
    const c = center(el);
    for (let i = 0; i < 3; i++) setTimeout(() => burst({ x: c.x + (Math.random() - .5) * 70, y: c.y + (Math.random() - .5) * 60 }, { n: 8, color: ['#fff', '#fff6a8', '#bfe9ff'], shape: 'sparkle', speed: 3, size: 9, glow: true }), i * 140);
  }
  return { attach, play, toss, sparkle, SIG_TYPES: Object.keys(SIG), GENS: Object.keys(GEN), LIST, CARRIERS: Object.keys(CAR), IMPACTS: Object.keys(IMP), dim };
})();
