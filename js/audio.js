'use strict';
// ===== サウンド（WebAudio チップチューン / 差し替えファイル対応） =====
const Sound = (() => {
  let ctx = null, master, bgmGain, seGain, comp;
  let noiseBuf = null, pulse25 = null, pulse12 = null;
  let cur = null; // {key, timer, el}
  const fileCache = {};

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    master = ctx.createGain(); bgmGain = ctx.createGain(); seGain = ctx.createGain();
    bgmGain.connect(master); seGain.connect(master); master.connect(comp); comp.connect(ctx.destination);
    applyVolume();
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    pulse25 = makePulse(.25); pulse12 = makePulse(.125);
    if (pendingKey) { const k = pendingKey; pendingKey = null; playBgm(k); }
  }
  function makePulse(duty) {
    const n = 32, re = new Float32Array(n), im = new Float32Array(n);
    for (let i = 1; i < n; i++) im[i] = (2 / (i * Math.PI)) * Math.sin(i * Math.PI * duty);
    return ctx.createPeriodicWave(re, im);
  }
  function applyVolume() {
    if (!ctx) return;
    const v = Settings.v;
    master.gain.value = v.master;
    bgmGain.gain.value = v.bgm * .55;
    seGain.gain.value = v.se * .8;
    if (cur && cur.el) cur.el.volume = v.master * v.bgm;
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  function tone(dest, t, freq, dur, { wave = 'square', vol = .15, attack = .005, release = .05, slide = 0, pw = null } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    if (wave === 'p25') o.setPeriodicWave(pulse25); else if (wave === 'p12') o.setPeriodicWave(pulse12); else o.type = wave;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.setValueAtTime(vol, t + Math.max(attack, dur - release));
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + .02);
  }
  function noise(dest, t, dur, { vol = .2, hp = 1000, lp = 12000 } = {}) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f1 = ctx.createBiquadFilter(); f1.type = 'highpass'; f1.frequency.value = hp;
    const f2 = ctx.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = lp;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    s.connect(f1); f1.connect(f2); f2.connect(g); g.connect(dest);
    s.start(t, Math.random() * .5); s.stop(t + dur + .02);
  }
  function kick(dest, t, vol = .5) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(40, t + .12);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .15);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + .17);
  }

  // ---------- 曲定義（手続き生成） ----------
  const MAJOR = [0, 2, 4, 5, 7, 9, 11], MINOR = [0, 2, 3, 5, 7, 8, 10], DORIAN = [0, 2, 3, 5, 7, 9, 10], HARM = [0, 2, 3, 5, 7, 8, 11];
  const SONGS = {
    title: { bpm: 112, root: 60, scale: MAJOR, prog: [1, 5, 6, 4], bpc: 1, lead: 'p25', bass: 'pulse8', drum: 'rock', arp: 'up16', seed: 11 },
    map1: { bpm: 122, root: 67, scale: MAJOR, prog: [1, 4, 1, 5, 6, 4, 2, 5], bpc: 1, lead: 'p25', bass: 'walk', drum: 'light', arp: 'none', seed: 21 },
    map2: { bpm: 128, root: 69, scale: MINOR, prog: [1, 6, 3, 7], bpc: 1, lead: 'p12', bass: 'pulse8', drum: 'rock', arp: 'up16', seed: 31 },
    map3: { bpm: 92, root: 62, scale: DORIAN, prog: [1, 4, 1, 5], bpc: 2, lead: 'triangle', bass: 'long', drum: 'light', arp: 'up8', seed: 41 },
    map4: { bpm: 100, root: 64, scale: MINOR, prog: [1, 6, 7, 1, 4, 6, 5, 5], bpc: 1, lead: 'p25', bass: 'long', drum: 'march', arp: 'up8', seed: 51 },
    battle: { bpm: 156, root: 69, scale: MINOR, prog: [1, 7, 6, 7], bpc: 1, lead: 'p25', bass: 'drive', drum: 'drive', arp: 'up16', seed: 61 },
    trainer: { bpm: 164, root: 64, scale: MINOR, prog: [1, 4, 7, 3, 6, 4, 5, 5], bpc: 1, lead: 'p12', bass: 'drive', drum: 'drive', arp: 'up16', seed: 71 },
    boss: { bpm: 172, root: 62, scale: HARM, prog: [1, 6, 4, 5], bpc: 1, lead: 'p25', bass: 'drive', drum: 'drive', arp: 'up16', seed: 81 },
    legend: { bpm: 140, root: 66, scale: HARM, prog: [1, 1, 6, 5], bpc: 1, lead: 'square', bass: 'drive', drum: 'march', arp: 'up16', seed: 91 },
    champion: { bpm: 178, root: 60, scale: MINOR, prog: [1, 6, 3, 7, 4, 6, 5, 5], bpc: 1, lead: 'p25', bass: 'drive', drum: 'drive', arp: 'up16', seed: 101 },
    center: { bpm: 96, root: 65, scale: MAJOR, prog: [1, 6, 4, 5], bpc: 1, lead: 'triangle', bass: 'walk', drum: 'none', arp: 'up8', seed: 111 },
    shop: { bpm: 118, root: 70, scale: MAJOR, prog: [1, 4, 2, 5], bpc: 1, lead: 'p25', bass: 'walk', drum: 'light', arp: 'none', seed: 121 },
    ending: { bpm: 104, root: 60, scale: MAJOR, prog: [1, 5, 6, 3, 4, 1, 4, 5], bpc: 1, lead: 'p25', bass: 'long', drum: 'light', arp: 'up8', seed: 131 },
    gameover: { bpm: 70, root: 57, scale: MINOR, prog: [1, 6, 4, 5], bpc: 1, lead: 'triangle', bass: 'long', drum: 'none', arp: 'none', seed: 141 },
  };
  const RHY = [[4, 4, 4, 4], [2, 2, 4, 2, 2, 4], [3, 3, 2, 4, 4], [2, 2, 2, 2, 4, 4], [6, 2, 4, 4], [4, 2, 2, 8], [2, 2, 2, 2, 2, 2, 4], [8, 4, 4], [3, 3, 4, 2, 4], [4, 4, 8]];
  function buildMelody(song) {
    const r = U.rng(song.seed * 7919);
    const bars = Math.max(8, song.prog.length * song.bpc);
    const notes = []; // {step, len, deg}
    let deg = 7 + Math.floor(r() * 3); // スケール度数（オクターブ込み）
    const barNotes = [];
    for (let b = 0; b < bars; b++) {
      const half = bars / 2;
      const chAt = x => song.prog[Math.floor(x / song.bpc) % song.prog.length];
      if (b >= half && b < bars - 1 && chAt(b) === chAt(b - half) && r() < .8) { barNotes.push(barNotes[b - half].map(n => ({ ...n }))); continue; }
      const chord = song.prog[Math.floor(b / song.bpc) % song.prog.length] - 1;
      const rh = (b === bars - 1) ? U.pick([[4, 4, 8], [8, 8], [4, 4, 4, 4]], r) : U.pick(RHY, r);
      const arr = []; let pos = 0;
      rh.forEach((len, i) => {
        const strong = pos % 8 === 0;
        if (strong) {
          const tones = [chord, chord + 2, chord + 4, chord + 7, chord + 9, chord + 11];
          let best = tones[0], bd = 99;
          tones.forEach(t => { const dd = Math.abs(t - deg) + r() * 2.5; if (dd < bd) { bd = dd; best = t; } });
          deg = best;
        } else {
          deg += U.pick([-2, -1, -1, 1, 1, 2, 0], r);
        }
        deg = U.clamp(deg, 4, 14);
        if (b === bars - 1 && i === rh.length - 1) deg = 7;
        const rest = !strong && r() < .12;
        arr.push({ pos, len, deg, rest });
        pos += len;
      });
      barNotes.push(arr);
    }
    barNotes.forEach((arr, b) => arr.forEach(n => notes.push({ step: b * 16 + n.pos, len: n.len, deg: n.deg, rest: n.rest })));
    return { bars, notes };
  }
  const degToMidi = (song, d, oct = 0) => {
    const sc = song.scale; const o = Math.floor(d / 7); const i = ((d % 7) + 7) % 7;
    return song.root - 12 + o * 12 + sc[i] + oct * 12;
  };

  let pendingKey = null;
  function stopBgm() {
    if (!cur) return;
    if (cur.timer) clearInterval(cur.timer);
    if (cur.el) { cur.el.pause(); }
    if (cur.out) { const g = cur.out; try { g.gain.setTargetAtTime(0, ctx.currentTime, .05); setTimeout(() => g.disconnect(), 400); } catch (e) { } }
    cur = null;
  }
  function playBgm(key) {
    if (!ctx) { pendingKey = key; return; }
    if (cur && cur.key === key) return;
    stopBgm();
    const file = DB.data.audio && DB.data.audio.bgm && DB.data.audio.bgm[key];
    if (file) {
      const el = fileCache[file] || (fileCache[file] = new Audio(file));
      el.loop = true; el.currentTime = 0; el.volume = Settings.v.master * Settings.v.bgm;
      el.play().catch(() => { });
      cur = { key, el }; return;
    }
    const song = SONGS[key] || SONGS.map1;
    if (!song._mel) song._mel = buildMelody(song);
    const mel = song._mel;
    const out = ctx.createGain(); out.gain.value = 1; out.connect(bgmGain);
    const stepDur = 60 / song.bpm / 4;
    const totalSteps = mel.bars * 16;
    const byStep = {}; mel.notes.forEach(n => (byStep[n.step] = n));
    let step = 0, t = ctx.currentTime + .08;
    const loopOnce = key === 'gameover';
    const sched = () => {
      while (t < ctx.currentTime + .15) {
        const s = step % totalSteps;
        if (loopOnce && step >= totalSteps) { clearInterval(c.timer); return; }
        const bar = Math.floor(s / 16), inBar = s % 16;
        const chord = song.prog[Math.floor(bar / song.bpc) % song.prog.length] - 1;
        const n = byStep[s];
        if (n && !n.rest) tone(out, t, mtof(degToMidi(song, n.deg, 1)), n.len * stepDur * .92, { wave: song.lead, vol: song.lead === 'triangle' ? .2 : .085 });
        // bass
        const bRoot = degToMidi(song, chord, -1);
        if (song.bass === 'pulse8' && inBar % 2 === 0) tone(out, t, mtof(bRoot), stepDur * 1.8, { wave: 'triangle', vol: .22 });
        if (song.bass === 'drive' && inBar % 2 === 0) tone(out, t, mtof(bRoot + (inBar % 8 === 6 ? 12 : 0)), stepDur * 1.7, { wave: 'triangle', vol: .25 });
        if (song.bass === 'walk' && inBar % 4 === 0) { const w = [0, 4, 7, 4][inBar / 4]; tone(out, t, mtof(degToMidi(song, chord + (w === 4 ? 2 : w === 7 ? 4 : 0), -1)), stepDur * 3.6, { wave: 'triangle', vol: .24 }); }
        if (song.bass === 'long' && inBar === 0) tone(out, t, mtof(bRoot), stepDur * 15, { wave: 'triangle', vol: .22, release: .3 });
        // arp
        if (song.arp !== 'none') {
          const every = song.arp === 'up16' ? 1 : 2;
          if (inBar % every === 0) {
            const idx = (inBar / every) % 4; const d = chord + [0, 2, 4, 7][idx];
            tone(out, t, mtof(degToMidi(song, d, 0)), stepDur * every * .7, { wave: 'p12', vol: .03 });
          }
        }
        // drums
        const dr = song.drum;
        if (dr !== 'none') {
          if (dr === 'light') { if (inBar % 8 === 0) kick(out, t, .3); if (inBar % 4 === 2) noise(out, t, .03, { vol: .05, hp: 7000 }); }
          if (dr === 'rock') { if (inBar === 0 || inBar === 6 || inBar === 8) kick(out, t, .45); if (inBar === 4 || inBar === 12) noise(out, t, .12, { vol: .16, hp: 1500 }); if (inBar % 2 === 0) noise(out, t, .03, { vol: .05, hp: 8000 }); }
          if (dr === 'drive') { if (inBar % 4 === 0) kick(out, t, .5); if (inBar === 4 || inBar === 12) noise(out, t, .12, { vol: .18, hp: 1500 }); noise(out, t, .02, { vol: inBar % 2 ? .03 : .06, hp: 9000 }); }
          if (dr === 'march') { if (inBar % 8 === 0) kick(out, t, .5); if (inBar % 4 === 2 || inBar === 15) noise(out, t, .08, { vol: .12, hp: 1800 }); }
        }
        step++; t += stepDur;
      }
    };
    const c = { key, out };
    c.timer = setInterval(sched, 25); sched();
    cur = c;
  }

  // ---------- 効果音 ----------
  function jingle(notes, { wave = 'p25', vol = .12, bpm = 240 } = {}) {
    const sd = 60 / bpm / 2; let t = ctx.currentTime + .01;
    notes.forEach(([m, l]) => { if (m) tone(seGain, t, mtof(m), l * sd * .95, { wave, vol }); t += l * sd; });
  }
  const SE = {
    cursor: () => tone(seGain, ctx.currentTime, 1320, .035, { wave: 'p25', vol: .06 }),
    select: () => { const t = ctx.currentTime; tone(seGain, t, 880, .05, { wave: 'p25', vol: .08 }); tone(seGain, t + .05, 1320, .07, { wave: 'p25', vol: .08 }); },
    cancel: () => { const t = ctx.currentTime; tone(seGain, t, 660, .05, { wave: 'p25', vol: .08 }); tone(seGain, t + .05, 440, .08, { wave: 'p25', vol: .08 }); },
    hit: () => { const t = ctx.currentTime; noise(seGain, t, .12, { vol: .35, hp: 400 }); tone(seGain, t, 220, .1, { wave: 'square', vol: .1, slide: .4 }); },
    super: () => { const t = ctx.currentTime; noise(seGain, t, .2, { vol: .45, hp: 300 }); tone(seGain, t, 330, .16, { wave: 'square', vol: .14, slide: .3 }); tone(seGain, t + .06, 160, .2, { wave: 'square', vol: .1, slide: .4 }); },
    weak: () => { const t = ctx.currentTime; noise(seGain, t, .08, { vol: .18, hp: 200, lp: 2000 }); },
    faint: () => tone(seGain, ctx.currentTime, 700, .55, { wave: 'p25', vol: .1, slide: .12 }),
    dice: () => { const t = ctx.currentTime; for (let i = 0; i < 9; i++) noise(seGain, t + i * .06 + Math.random() * .02, .025, { vol: .25, hp: 2500 }); },
    diceLand: () => { const t = ctx.currentTime; noise(seGain, t, .06, { vol: .35, hp: 800, lp: 5000 }); tone(seGain, t, 180, .06, { wave: 'triangle', vol: .25 }); },
    shake: () => { const t = ctx.currentTime; tone(seGain, t, 300, .06, { wave: 'triangle', vol: .2 }); noise(seGain, t, .05, { vol: .15, hp: 1500 }); },
    catch: () => jingle([[72, 1], [76, 1], [79, 1], [84, 3]], { bpm: 300 }),
    levelup: () => jingle([[72, 1], [72, 1], [72, 1], [77, 3]], { bpm: 320, wave: 'square', vol: .1 }),
    heal: () => jingle([[72, 1], [76, 1], [79, 1], [84, 1], [88, 2]], { bpm: 420, wave: 'p12', vol: .1 }),
    buy: () => { const t = ctx.currentTime; tone(seGain, t, 1568, .06, { wave: 'p25', vol: .08 }); tone(seGain, t + .07, 2093, .15, { wave: 'p25', vol: .08 }); },
    miss: () => tone(seGain, ctx.currentTime, 400, .3, { wave: 'triangle', vol: .25, slide: .5 }),
    evolve: () => jingle([[67, 1], [71, 1], [74, 1], [79, 1], [83, 1], [86, 4]], { bpm: 260, wave: 'p12', vol: .1 }),
    buff: () => tone(seGain, ctx.currentTime, 400, .25, { wave: 'p25', vol: .08, slide: 3 }),
    debuff: () => tone(seGain, ctx.currentTime, 900, .25, { wave: 'p25', vol: .08, slide: .3 }),
    cutin: () => { const t = ctx.currentTime; noise(seGain, t, .35, { vol: .25, hp: 2500 }); tone(seGain, t, 220, .35, { wave: 'square', vol: .08, slide: 4 }); tone(seGain, t + .25, 880, .25, { wave: 'p25', vol: .08 }); },
    whoosh: () => noise(seGain, ctx.currentTime, .25, { vol: .18, hp: 1200, lp: 6000 }),
    pop: () => tone(seGain, ctx.currentTime, 600, .08, { wave: 'p25', vol: .08, slide: 2 }),
    step: () => tone(seGain, ctx.currentTime, 300, .05, { wave: 'triangle', vol: .15, slide: .7 }),
    victory: () => jingle([[67, 1], [72, 1], [76, 1], [79, 2], [76, 1], [79, 4], [0, 1], [81, 1], [79, 1], [77, 1], [79, 5]], { bpm: 300 }),
    fanfare: () => jingle([[72, 2], [72, 1], [72, 1], [77, 2], [81, 2], [84, 6]], { bpm: 260, wave: 'square', vol: .1 }),
  };
  function se(key) {
    if (!ctx) return;
    const file = DB.data.audio && DB.data.audio.se && DB.data.audio.se[key];
    if (file) { const a = new Audio(file); a.volume = Settings.v.master * Settings.v.se; a.play().catch(() => { }); return; }
    if (SE[key]) try { SE[key](); } catch (e) { }
  }
  return { init, playBgm, stopBgm, se, applyVolume, get key() { return cur ? cur.key : null; } };
})();
