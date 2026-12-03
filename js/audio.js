'use strict';
// ===== サウンド（携帯機世代風の内蔵シンセ音源 / 差し替えファイル対応） =====
// 金管・ストリングス・ハープ・ベル・ピアノ風の音色、ドラム、リバーブを WebAudio で合成。
// 曲はすべてオリジナル（モチーフ展開による自動作曲）。ファイモンの鳴き声も種族ごとに合成。
const Sound = (() => {
  let ctx = null, master, bgmBus, seBus, comp, revIn, revOut, noiseBuf;
  let cur = null, pendingKey = null;
  const fileCache = {};

  // ---------------- 初期化 ----------------
  function init() {
    if (ctx) { if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => { }); if (cur && cur.el && cur.el.paused && !document.hidden) cur.el.play().catch(() => { }); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    // iPhone：'ambient' にすると マナーモード中は 本体スピーカーから鳴らさず、イヤホン・ヘッドホン接続中は鳴る（iOS 標準の消音スイッチの動き）
    try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) { }
    // latencyHint 'playback'：バッファを大きくして 処理落ちによる プツプツ音（バッファ不足）を ふせぐ
    try { ctx = new AC({ latencyHint: 'playback' }); } catch (e) { ctx = new AC(); }
    if (ctx.state !== 'running') ctx.resume().catch(() => { });
    comp = ctx.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 3.5; comp.attack.value = .004; comp.release.value = .2;
    master = ctx.createGain(); bgmBus = ctx.createGain(); seBus = ctx.createGain();
    // リバーブ（生成インパルス）
    const conv = ctx.createConvolver(); conv.buffer = impulse(1.9, 2.6);
    revIn = ctx.createGain(); revOut = ctx.createGain(); revOut.gain.value = .5;
    revIn.connect(conv); conv.connect(revOut); revOut.connect(master);
    bgmBus.connect(master); seBus.connect(master); master.connect(comp);
    // 音が重なって 1 を こえたときの 音割れ（バリバリ）を やわらかく おさえる
    const clip = ctx.createWaveShaper(); const cv = new Float32Array(2048); for (let i = 0; i < 2048; i++) { const x = i / 1023.5 - 1; cv[i] = Math.tanh(x * 1.2) / Math.tanh(1.2); } clip.curve = cv; clip.oversample = 'none';
    const outG = ctx.createGain(); outG.gain.value = .92; comp.connect(outG); outG.connect(clip); clip.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    applyVolume();
    // iOS の電話・通知などで 'interrupted' になったら、次のタッチで再開できるよう印をつける
    ctx.onstatechange = () => { if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => { }); };
    // 無音を一瞬ならして 出力を確実に起こす（古い iOS Safari 対策）
    try { const b = ctx.createBuffer(1, 1, 22050), s0 = ctx.createBufferSource(); s0.buffer = b; s0.connect(ctx.destination); s0.start(0); } catch (e) { }
    if (pendingKey) { const k = pendingKey; pendingKey = null; playBgm(k); }
  }
  function impulse(sec, decay) {
    const len = ctx.sampleRate * sec, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * (i < 200 ? i / 200 : 1); }
    return b;
  }
  function applyVolume() {
    if (!ctx) return;
    const v = Settings.v;
    master.gain.value = v.master; bgmBus.gain.value = v.bgm * .5; seBus.gain.value = v.se * .75;
    if (cur && cur.el) cur.el.volume = v.master * v.bgm;
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  // ---------------- 音色 ----------------
  function out(dest, vol, t, attack, dur, release, rev = .25) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.setValueAtTime(vol, t + Math.max(attack, dur - release * .3)); g.gain.exponentialRampToValueAtTime(.0008, t + dur + release);
    g.connect(dest);
    if (rev > 0) { const s = ctx.createGain(); s.gain.value = rev; g.connect(s); s.connect(revIn); }
    return g;
  }
  function osc(type, f, t, end, dest, detune = 0) { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune; o.connect(dest); o.start(t); o.stop(end); return o; }
  function vibrato(o, t, rate = 5.5, depth = 7, delay = .18) { const l = ctx.createOscillator(), g = ctx.createGain(); l.frequency.value = rate; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(depth, t + delay + .15); l.connect(g); g.connect(o.detune); l.start(t); l.stop(t + 4); }
  const INST = {
    brass(dest, t, f, dur, vol) {
      const g = out(dest, vol, t, .025, dur, .09, .22);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2.5;
      lp.frequency.setValueAtTime(500, t); lp.frequency.linearRampToValueAtTime(3200, t + .05); lp.frequency.exponentialRampToValueAtTime(1700, t + .25); lp.connect(g);
      const e = t + dur + .12; const o1 = osc('sawtooth', f, t, e, lp, -7), o2 = osc('sawtooth', f, t, e, lp, 7); if (dur > .3) { vibrato(o1, t); vibrato(o2, t); }
    },
    lead(dest, t, f, dur, vol) {
      const g = out(dest, vol, t, .012, dur, .07, .2);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3800; lp.connect(g);
      const o = osc('square', f, t, t + dur + .1, lp); if (dur > .25) vibrato(o, t, 6, 9, .12);
    },
    strings(dest, t, f, dur, vol) {
      const g = out(dest, vol, t, .09, dur, .3, .45);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.connect(g);
      const e = t + dur + .35; [-11, 0, 9].forEach(dt => vibrato(osc('sawtooth', f, t, e, lp, dt), t, 5, 4, .3));
    },
    harp(dest, t, f, dur, vol) {
      const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + .9); g.connect(dest);
      const s = ctx.createGain(); s.gain.value = .35; g.connect(s); s.connect(revIn);
      osc('triangle', f, t, t + 1, g); const g2 = ctx.createGain(); g2.gain.value = .3; g2.connect(g); osc('sine', f * 2, t, t + .4, g2);
    },
    bell(dest, t, f, dur, vol) {
      const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + 1.4); g.connect(dest);
      const s = ctx.createGain(); s.gain.value = .4; g.connect(s); s.connect(revIn);
      osc('sine', f, t, t + 1.5, g); const g2 = ctx.createGain(); g2.gain.setValueAtTime(.4, t); g2.gain.exponentialRampToValueAtTime(.001, t + .4); g2.connect(g); osc('sine', f * 2.76, t, t + .5, g2);
    },
    epiano(dest, t, f, dur, vol) {
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(vol * .35, t + .3); g.gain.exponentialRampToValueAtTime(.0008, t + dur + .4); g.connect(dest);
      const s = ctx.createGain(); s.gain.value = .25; g.connect(s); s.connect(revIn);
      osc('sine', f, t, t + dur + .5, g); const g2 = ctx.createGain(); g2.gain.setValueAtTime(.25, t); g2.gain.exponentialRampToValueAtTime(.001, t + .25); g2.connect(g); osc('triangle', f * 4, t, t + .3, g2);
    },
    pluck(dest, t, f, dur, vol) {
      const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + Math.min(.5, dur + .2)); g.connect(dest);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(4000, t); lp.frequency.exponentialRampToValueAtTime(600, t + .3); lp.connect(g);
      osc('square', f, t, t + .6, lp);
    },
    bass(dest, t, f, dur, vol) {
      const g = out(dest, vol, t, .006, dur * .9, .05, 0);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 4; lp.frequency.setValueAtTime(1600, t); lp.frequency.exponentialRampToValueAtTime(380, t + .12); lp.connect(g);
      osc('sawtooth', f, t, t + dur + .1, lp); osc('triangle', f / 2, t, t + dur + .1, g);
    },
    pad(dest, t, f, dur, vol) {
      const g = out(dest, vol, t, .25, dur, .5, .6);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; lp.connect(g);
      osc('sawtooth', f, t, t + dur + .6, lp, -6); osc('triangle', f, t, t + dur + .6, lp, 6);
    },
  };
  function noiseHit(dest, t, dur, vol, hp, lp, rev = .15) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f1 = ctx.createBiquadFilter(); f1.type = 'highpass'; f1.frequency.value = hp;
    const f2 = ctx.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = lp;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    s.connect(f1); f1.connect(f2); f2.connect(g); g.connect(dest);
    if (rev) { const r = ctx.createGain(); r.gain.value = rev; g.connect(r); r.connect(revIn); }
    s.start(t, Math.random() * 1.5); s.stop(t + dur + .05);
  }
  const DRUM = {
    kick(d, t, v = .9) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .14); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g); g.connect(d); o.start(t); o.stop(t + .25); noiseHit(d, t, .015, v * .3, 2000, 8000, 0); },
    snare(d, t, v = .5) { noiseHit(d, t, .17, v, 1200, 9000, .3); const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + .08); g.gain.setValueAtTime(v * .7, t); g.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(g); g.connect(d); o.start(t); o.stop(t + .14); },
    hat(d, t, v = .12) { noiseHit(d, t, .035, v, 7500, 14000, 0); },
    ohat(d, t, v = .12) { noiseHit(d, t, .22, v, 6500, 14000, .1); },
    crash(d, t, v = .25) { noiseHit(d, t, 1.4, v, 4000, 13000, .5); },
    tom(d, t, v = .55, f = 110) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f * 1.4, t); o.frequency.exponentialRampToValueAtTime(f, t + .1); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .45); o.connect(g); g.connect(d); const r = ctx.createGain(); r.gain.value = .3; g.connect(r); r.connect(revIn); o.start(t); o.stop(t + .5); },
    shaker(d, t, v = .06) { noiseHit(d, t, .06, v, 5000, 11000, 0); },
  };

  // ---------------- 自動作曲（モチーフ展開） ----------------
  const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], HAR = [0, 2, 3, 5, 7, 8, 11], DOR = [0, 2, 3, 5, 7, 9, 10], MIX = [0, 2, 4, 5, 7, 9, 10];
  // style: 'battle' | 'march' | 'route' | 'town' | 'mystic' | 'gentle' | 'anthem' | 'fanfare'
  const SONGS = {
    title: { bpm: 128, root: 60, sc: MAJ, prog: [1, 5, 6, 4, 1, 5, 4, 5], b: [4, 2, 5, 1, 6, 5, 4, 5], style: 'anthem', lead: 'brass', seed: 3 },
    map1: { bpm: 126, root: 67, sc: MAJ, prog: [1, 4, 1, 5, 1, 4, 5, 1], b: [4, 5, 3, 6, 2, 5, 4, 5], style: 'route', lead: 'lead', seed: 14 },
    map2: { bpm: 112, root: 65, sc: MIX, prog: [1, 6, 2, 5, 1, 6, 4, 5], b: [4, 4, 3, 6, 2, 5, 1, 5], style: 'town', lead: 'epiano', seed: 23 },
    map3: { bpm: 88, root: 62, sc: DOR, prog: [1, 7, 4, 1, 1, 7, 4, 5], b: [4, 3, 7, 1, 6, 7, 4, 5], style: 'mystic', lead: 'bell', seed: 37 },
    map4: { bpm: 100, root: 64, sc: MIN, prog: [1, 6, 3, 7, 1, 6, 4, 5], b: [4, 5, 6, 7, 4, 3, 2, 5], style: 'march', lead: 'brass', seed: 41 },
    battle: { bpm: 166, root: 69, sc: MIN, prog: [1, 7, 6, 7, 1, 7, 6, 5], b: [4, 5, 6, 7, 4, 6, 2, 5], style: 'battle', lead: 'brass', seed: 52 },
    trainer: { bpm: 170, root: 64, sc: MIN, prog: [1, 4, 7, 3, 6, 4, 5, 5], b: [6, 7, 1, 1, 4, 5, 6, 5], style: 'battle', lead: 'lead', seed: 63 },
    boss: { bpm: 174, root: 62, sc: HAR, prog: [1, 6, 4, 5, 1, 6, 2, 5], b: [4, 5, 6, 5, 4, 2, 6, 5], style: 'battle', lead: 'brass', seed: 77 },
    legend: { bpm: 142, root: 66, sc: HAR, prog: [1, 1, 6, 5, 1, 1, 4, 5], b: [6, 7, 1, 5, 4, 4, 6, 5], style: 'battle', lead: 'strings', seed: 88 },
    champion: { bpm: 180, root: 60, sc: MIN, prog: [1, 6, 3, 7, 4, 6, 5, 5], b: [6, 4, 1, 5, 6, 7, 1, 5], style: 'battle', lead: 'brass', seed: 99 },
    center: { bpm: 96, root: 65, sc: MAJ, prog: [1, 6, 4, 5, 1, 6, 2, 5], b: [4, 5, 3, 6, 2, 5, 1, 1], style: 'gentle', lead: 'bell', seed: 104 },
    shop: { bpm: 118, root: 70, sc: MAJ, prog: [1, 4, 2, 5, 1, 4, 5, 1], b: [6, 2, 4, 5, 3, 6, 2, 5], style: 'town', lead: 'pluck', seed: 115 },
    victory: { bpm: 138, root: 67, sc: MAJ, prog: [1, 4, 5, 1, 1, 4, 5, 1], b: [6, 4, 5, 1, 2, 5, 4, 1], style: 'fanfare', lead: 'brass', seed: 126 },
    ending: { bpm: 104, root: 60, sc: MAJ, prog: [1, 5, 6, 3, 4, 1, 4, 5], b: [4, 5, 3, 6, 2, 5, 1, 1], style: 'anthem', lead: 'strings', seed: 137 },
    kakuhen: { bpm: 186, root: 65, sc: MIX, prog: [1, 4, 5, 1, 6, 4, 5, 5], b: [4, 5, 6, 5, 4, 5, 1, 5], style: 'battle', lead: 'lead', seed: 161 },
    gameover: { bpm: 70, root: 57, sc: MIN, prog: [1, 6, 4, 5], b: [1, 6, 4, 5], style: 'gentle', lead: 'bell', seed: 148, once: true },
  };
  const RHY = {
    battle: [[2, 2, 2, 2, 4, 4], [3, 3, 2, 4, 4], [2, 1, 1, 2, 2, 4, 4], [4, 2, 2, 8], [3, 3, 4, 2, 2, 2], [1, 1, 2, 2, 2, 8]],
    route: [[2, 2, 4, 2, 2, 4], [3, 1, 2, 2, 4, 4], [4, 4, 2, 2, 4], [2, 2, 2, 2, 8], [6, 2, 4, 4]],
    town: [[3, 3, 2, 4, 4], [2, 4, 2, 4, 4], [4, 2, 2, 6, 2], [2, 2, 4, 8]],
    mystic: [[8, 8], [4, 4, 8], [6, 2, 8], [4, 8, 4]],
    gentle: [[4, 4, 8], [6, 2, 8], [4, 4, 4, 4], [8, 8]],
    anthem: [[4, 2, 2, 8], [6, 2, 4, 4], [4, 4, 4, 4], [3, 3, 2, 8]],
    march: [[4, 2, 2, 4, 4], [6, 2, 8], [2, 2, 4, 8]],
    fanfare: [[2, 2, 4, 8], [4, 4, 4, 4], [2, 2, 2, 2, 8]],
  };
  function compose(song) {
    const r = U.rng(song.seed * 7907 + 13);
    const rh = RHY[song.style] || RHY.route;
    // 2小節モチーフを作り、A・Bセクションで展開
    const motif = () => {
      const notes = []; let pos = 0, contour = 0;
      for (let bar = 0; bar < 2; bar++) {
        const pat = U.pick(rh, r); pos = bar * 16;
        pat.forEach((len, i) => { contour += U.pick([-2, -1, -1, 0, 1, 1, 2, 3], r); contour = U.clamp(contour, -3, 6); notes.push({ pos, len, step: contour, strong: pos % 8 === 0, rest: i > 0 && r() < .08 }); pos += len; });
      }
      return notes;
    };
    const mA = motif(), mB = motif();
    const sec = (prog, m, varyEnd) => {
      const res = [];
      for (let ph = 0; ph < 4; ph++) {
        const bar0 = ph * 2;
        m.forEach((n, i) => {
          const bar = bar0 + Math.floor(n.pos / 16);
          const ch = prog[bar % prog.length] - 1;
          let deg = ch + 7 + n.step;
          if (n.strong) { const tones = [ch, ch + 2, ch + 4, ch + 7, ch + 9, ch + 11]; deg = tones.reduce((b, t) => Math.abs(t - deg) < Math.abs(b - deg) ? t : b, tones[0]); }
          if (ph === 3 && varyEnd && i >= m.length - 2) deg = i === m.length - 1 ? 7 : 8;
          res.push({ pos: bar * 16 + (n.pos % 16), len: n.len, deg: U.clamp(deg, 3, 16), rest: n.rest });
        });
      }
      return res;
    };
    const A = sec(song.prog, mA, true), B = sec(song.b || song.prog, mB, true);
    return { A, B, bars: 8 };
  }
  const deg2midi = (song, d, oct = 0) => { const o = Math.floor(d / 7), i = ((d % 7) + 7) % 7; return song.root - 12 + o * 12 + song.sc[i] + oct * 12; };

  // ---------- 曲の 進行（1ステップ＝16分音符） ----------
  // ・リアルタイムでも オフライン（さきに 音を つくっておく）でも 同じ ものを つかう
  function makeSeq(song, bus, t0) {
    if (!song._c) song._c = compose(song);
    const comp = song._c;
    const sd = 60 / song.bpm / 4;
    const introSteps = song.style === 'battle' ? 32 : song.style === 'fanfare' ? 32 : 0;
    const loopSteps = 16 * 16;                // A(8小節)+B(8小節)
    const byA = {}, byB = {}; comp.A.forEach(n => byA[n.pos] = n); comp.B.forEach(n => byB[n.pos] = n);
    const st = song.style;
    const L = INST[song.lead] || INST.lead;
    const leadVol = { brass: .11, lead: .07, strings: .08, bell: .12, epiano: .13, pluck: .1 }[song.lead] || .1;
    const endStep = song.once ? loopSteps / 2 : Infinity;
    const one = (step, t) => {
      if (step < introSteps) { intro(song, bus, t, step, sd); return; }
      const s = (step - introSteps) % loopSteps;
      const inB = s >= 128, ss = s % 128, bar = Math.floor(ss / 16), ib = ss % 16;
      const prog = inB ? (song.b || song.prog) : song.prog;
      const ch = prog[bar % prog.length] - 1;
      const n = (inB ? byB : byA)[ss];
      // メロディ
      if (n && !n.rest) L(bus, t, mtof(deg2midi(song, n.deg, 1)), n.len * sd * .95, leadVol);
      // ハーモニー（3度下を薄く）
      if (n && !n.rest && (st === 'battle' || st === 'anthem' || st === 'fanfare') && n.len >= 4) INST.strings(bus, t, mtof(deg2midi(song, n.deg - 2, 1)), n.len * sd, .03);
      // 和音
      const chord = [0, 2, 4].map(k => deg2midi(song, ch + k, 0));
      if (ib === 0) {
        if (st === 'mystic' || st === 'gentle') chord.forEach(m => INST.pad(bus, t, mtof(m), sd * 16, .035));
        else if (st === 'anthem' || st === 'march' || st === 'fanfare') chord.forEach(m => INST.strings(bus, t, mtof(m), sd * 15, .03));
        else if (st === 'town') chord.forEach(m => INST.epiano(bus, t, mtof(m), sd * 3, .045));
      }
      if (st === 'battle' && (ib === 0 || ib === 6 || ib === 12)) chord.forEach(m => INST.brass(bus, t, mtof(m), sd * 1.5, .025));
      if (st === 'town' && ib === 10) chord.forEach(m => INST.epiano(bus, t, mtof(m), sd * 2, .035));
      // アルペジオ
      if (st === 'route' && ib % 2 === 0) INST.pluck(bus, t, mtof(chord[[0, 1, 2, 1, 0, 2, 1, 2][ib / 2]] + 12), sd, .035);
      if ((st === 'mystic' || st === 'gentle') && ib % 2 === 0) INST.harp(bus, t, mtof(chord[(ib / 2) % 3] + 12 + (ib >= 8 ? 12 : 0)), sd * 2, .045);
      if (st === 'battle' && ib % 2 === 1) INST.pluck(bus, t, mtof(chord[(ib >> 1) % 3] + 12), sd, .02);
      // ベース
      const root = deg2midi(song, ch, -1);
      if (st === 'battle') { if (ib % 2 === 0) INST.bass(bus, t, mtof(root + (ib % 4 === 2 ? 12 : 0)), sd * 1.8, .16); }
      else if (st === 'route' || st === 'town' || st === 'fanfare') { if (ib % 4 === 0) INST.bass(bus, t, mtof(deg2midi(song, ch + [0, 4, 2, 4][ib / 4], -1)), sd * 3.6, .15); }
      else if (st === 'march' || st === 'anthem') { if (ib % 8 === 0 || ib === 14) INST.bass(bus, t, mtof(root), sd * (ib === 14 ? 2 : 6), .15); }
      else if (ib === 0) INST.bass(bus, t, mtof(root), sd * 14, .1);
      // ドラム
      const D = DRUM;
      if (st === 'battle') { if (ib % 8 === 0 || ib === 10) D.kick(bus, t, .7); if (ib === 4 || ib === 12) D.snare(bus, t, .38); D.hat(bus, t, ib % 2 ? .05 : .09); if (bar % 4 === 3 && ib >= 12) D.snare(bus, t, .22 + (ib - 12) * .05); if (ss === 0) D.crash(bus, t, .18); }
      else if (st === 'route') { if (ib === 0 || ib === 8) D.kick(bus, t, .5); if (ib === 4 || ib === 12) D.snare(bus, t, .22); if (ib % 2 === 0) D.shaker(bus, t, .05); }
      else if (st === 'town') { if (ib === 0 || ib === 10) D.kick(bus, t, .4); if (ib === 4 || ib === 12) D.snare(bus, t, .12); if (ib % 4 === 2) D.ohat(bus, t, .05); }
      else if (st === 'march' || st === 'anthem' || st === 'fanfare') { if (ib === 0) D.tom(bus, t, .45, 80); if (ib === 8) D.kick(bus, t, .45); if (ib === 4 || ib === 12) D.snare(bus, t, .2); if (ib === 14 || ib === 15) D.snare(bus, t, .1); if (ss === 0) D.crash(bus, t, .14); }
      else if (st === 'mystic') { if (ib === 0 && bar % 2 === 0) D.tom(bus, t, .3, 70); }
    };
    const seq = {
      step: 0, t: t0, sd, introSteps, loopSteps, done: false,
      loopStart: introSteps * sd, loopEnd: (song.once ? loopSteps / 2 : introSteps + loopSteps) * sd,
      run(until, maxStep = endStep) {
        while (seq.t < until) {
          if (seq.step >= Math.min(endStep, maxStep)) { seq.done = seq.step >= endStep; return; }
          one(seq.step, seq.t); seq.step++; seq.t += sd;
        }
      },
    };
    return seq;
  }

  // ---------- 曲を さきに まるごと 音に しておく（プツプツ・とぎれ たいさく） ----------
  // その場で 何百もの 音を 合成すると 端末が 重いときに 音が とぎれるので、
  // OfflineAudioContext で 1ループぶんを 1本の 音データに して、それを くりかえし ながす。
  const SR = 32000, bufCache = new Map(), rendering = {};
  const BUF_MAX = 8;
  function cacheBuf(key, buf) { bufCache.delete(key); bufCache.set(key, buf); while (bufCache.size > BUF_MAX) bufCache.delete(bufCache.keys().next().value); }
  function renderSong(key) {
    if (bufCache.has(key)) { const b = bufCache.get(key); cacheBuf(key, b); return Promise.resolve(b); }
    if (rendering[key]) return rendering[key];
    const song = SONGS[key];
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!song || !OAC || !ctx) return Promise.resolve(null);
    const sv = [ctx, revIn, revOut, noiseBuf];
    let off, seq;
    try {
      const probe = makeSeq(song, null, 0);
      const tail = song.once ? 2.5 : 3;
      off = new OAC(1, Math.ceil((probe.loopEnd + tail) * SR), SR);
      ctx = off;
      const conv = off.createConvolver(); conv.buffer = impulse(1.9, 2.6);
      revIn = off.createGain(); revOut = off.createGain(); revOut.gain.value = .9;
      revIn.connect(conv); conv.connect(revOut); revOut.connect(off.destination);
      noiseBuf = off.createBuffer(1, SR * 2, SR);
      const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
      const bus = off.createGain(); bus.connect(off.destination);
      seq = makeSeq(song, bus, 0);
      seq.run(Infinity, song.once ? Infinity : seq.introSteps + seq.loopSteps);
    } catch (e) { console.warn('bgm render', e); off = null; }
    finally { [ctx, revIn, revOut, noiseBuf] = sv; }
    if (!off) return Promise.resolve(null);
    const p = new Promise(res => {
      off.oncomplete = e => res(e.renderedBuffer);
      const r = off.startRendering();
      if (r && r.then) r.then(res, () => res(null));
    }).then(buf => {
      delete rendering[key];
      if (!buf) return null;
      // ループの おわりから はみ出た 余韻（リバーブ）を ループの はじめに かさねて、つなぎめを なめらかに
      if (!song.once) {
        const d = buf.getChannelData(0), a = Math.round(seq.loopStart * SR), b = Math.round(seq.loopEnd * SR);
        for (let i = 0; b + i < d.length && a + i < b; i++) d[a + i] += d[b + i];
      }
      buf._loopStart = seq.loopStart; buf._loopEnd = seq.loopEnd; buf._once = !!song.once;
      cacheBuf(key, buf);
      return buf;
    }, () => { delete rendering[key]; return null; });
    rendering[key] = p;
    return p;
  }
  // よく つかう 曲を ひまな ときに じゅんばんに 用意しておく
  let warmQ = null;
  function prewarm() {
    if (warmQ) return;
    warmQ = ['title', 'map1', 'battle', 'trainer', 'center', 'victory'];
    const next = () => {
      if (!warmQ.length) return;
      const k = warmQ.shift();
      if (bufCache.has(k) || (DB.data.audio && DB.data.audio.bgm && DB.data.audio.bgm[k])) return next();
      renderSong(k).then(() => setTimeout(next, 400));
    };
    setTimeout(next, 1500);
  }
  function startBuf(c, buf, when, offset) {
    const src = ctx.createBufferSource(); src.buffer = buf;
    if (!buf._once) { src.loop = true; src.loopStart = buf._loopStart; src.loopEnd = buf._loopEnd; }
    src.connect(c.bus); src.start(when, Math.max(0, offset));
    c.src = src;
  }

  function stopBgm(fade = .25) {
    if (!cur) return;
    if (cur.timer) clearInterval(cur.timer);
    if (cur.el) cur.el.pause();
    if (cur.bus) { const g = cur.bus, src = cur.src; try { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, fade / 3); setTimeout(() => { try { if (src) src.stop(); } catch (e) { } g.disconnect(); }, fade * 1000 + 400); } catch (e) { } }
    cur = null;
  }
  function playBgm(key) {
    if (!ctx) { pendingKey = key; return; }
    if (cur && cur.key === key) return;
    stopBgm();
    const file = DB.data.audio && DB.data.audio.bgm && DB.data.audio.bgm[key];
    if (file) {
      const el = fileCache[file] || (fileCache[file] = new Audio(file));
      el.loop = true; el.currentTime = 0; el.volume = Settings.v.master * Settings.v.bgm; el.play().catch(() => { });
      cur = { key, el }; return;
    }
    const song = SONGS[key]; if (!song) return;
    const bus = ctx.createGain(); bus.gain.value = 1; bus.connect(bgmBus);
    const t0 = ctx.currentTime + .08;
    const c = { key, bus, t0 };
    cur = c;
    prewarm();
    // 用意ずみなら 音データを ながすだけ
    if (bufCache.has(key)) { const buf = bufCache.get(key); cacheBuf(key, buf); startBuf(c, buf, t0, 0); return; }
    // まだなら その場で 合成して ならしつつ、裏で 音データを つくり、できたら そっと きりかえる
    const seq = makeSeq(song, bus, t0);
    const tick = () => {
      // 裏に回っていた等で予定より大きく遅れたら、たまった音を一気に鳴らさず いまの位置まで飛ばす
      if (seq.t < ctx.currentTime + .02) { const miss = Math.ceil((ctx.currentTime + .02 - seq.t) / seq.sd); seq.step += miss; seq.t += miss * seq.sd; }
      seq.run(ctx.currentTime + .5);
      if (seq.done) clearInterval(c.timer);
    };
    c.timer = setInterval(tick, 60); tick();
    renderSong(key).then(buf => {
      if (!buf || cur !== c) return;
      const sw = ctx.currentTime + .12, el = sw - c.t0;
      let off;
      if (buf._once) { if (el >= buf._loopEnd) return; off = el; }
      else off = el < buf._loopEnd ? el : buf._loopStart + ((el - buf._loopStart) % (buf._loopEnd - buf._loopStart));
      clearInterval(c.timer);
      const old = c.bus;
      old.gain.setValueAtTime(1, sw); old.gain.linearRampToValueAtTime(0, sw + .06);
      setTimeout(() => { try { old.disconnect(); } catch (e) { } }, 3500);
      const nb = ctx.createGain(); nb.gain.setValueAtTime(0, sw); nb.gain.linearRampToValueAtTime(1, sw + .06); nb.connect(bgmBus);
      c.bus = nb;
      startBuf(c, buf, sw, off);
    });
  }
  function intro(song, bus, t, step, sd) {
    // 戦闘曲：2小節の駆け上がり＋スネアロール
    const ch = song.prog[0] - 1;
    if (song.style === 'battle') {
      if (step < 16) { if (step % 2 === 0) INST.brass(bus, t, mtof(deg2midi(song, ch + (step / 2) % 7, 0) + 12), sd * 1.6, .06); DRUM.snare(bus, t, .08 + step * .012); }
      else { if (step === 16) { [0, 2, 4].forEach(k => INST.brass(bus, t, mtof(deg2midi(song, ch + k, 0)), sd * 6, .06)); DRUM.crash(bus, t, .2); DRUM.kick(bus, t, .8); }
        if (step >= 24 && step % 2 === 0) DRUM.tom(bus, t, .4, 140 - (step - 24) * 8); if (step % 2 === 0) INST.bass(bus, t, mtof(deg2midi(song, ch, -1)), sd * 1.6, .16); }
    } else if (song.style === 'fanfare') {
      const fan = [[0, 0, 4], [4, 0, 4], [8, 0, 4], [12, 4, 4], [16, 7, 8], [24, 9, 2], [26, 7, 2], [28, 9, 4]];
      fan.forEach(([p, d, l]) => { if (p === step) { INST.brass(bus, t, mtof(deg2midi(song, ch + d, 1)), sd * l, .1); INST.brass(bus, t, mtof(deg2midi(song, ch + d - 2, 1)), sd * l, .05); } });
      if (step % 4 === 0) DRUM.snare(bus, t, .15); if (step === 16) DRUM.crash(bus, t, .2);
    }
  }

  // ---------------- 効果音 ----------------
  const now = () => ctx.currentTime;
  function jingle(seq, inst = 'brass', bpm = 240, vol = .1) { const sd = 60 / bpm / 2; let t = now() + .01; seq.forEach(([m, l, harm]) => { if (m) { INST[inst](seBus, t, mtof(m), l * sd * .95, vol); if (harm) INST[inst](seBus, t, mtof(m - harm), l * sd * .95, vol * .5); } t += l * sd; }); }
  function blip(f, dur, type = 'square', vol = .07, slide) { const t = now(); const g = out(seBus, vol, t, .004, dur, .03, .12); const o = osc(type, f, t, t + dur + .05, g); if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + dur); }
  const SE = {
    cursor: () => blip(1760, .03, 'square', .035),
    select: () => { blip(1318, .05, 'square', .05); setTimeout(() => blip(1975, .07, 'square', .05), 55); },
    cancel: () => { blip(988, .05, 'square', .05); setTimeout(() => blip(659, .08, 'square', .05), 55); },
    hit: () => { const t = now(); noiseHit(seBus, t, .14, .55, 300, 3500, .1); const g = out(seBus, .5, t, .002, .1, .05, 0); const o = osc('sine', 180, t, t + .16, g); o.frequency.exponentialRampToValueAtTime(55, t + .14); },
    super: () => { const t = now(); noiseHit(seBus, t, .25, .7, 200, 6000, .2); noiseHit(seBus, t + .03, .1, .4, 3000, 12000, 0); const g = out(seBus, .6, t, .002, .16, .06, 0); const o = osc('sine', 220, t, t + .25, g); o.frequency.exponentialRampToValueAtTime(40, t + .22); DRUM.tom(seBus, t + .05, .4, 90); },
    weak: () => { const t = now(); noiseHit(seBus, t, .08, .3, 200, 1500, 0); const g = out(seBus, .3, t, .002, .06, .04, 0); osc('sine', 120, t, t + .1, g); },
    faint: () => { const t = now(); const g = out(seBus, .09, t, .01, .55, .2, .3); const lp = ctx.createBiquadFilter(); lp.frequency.value = 1800; lp.connect(g); const o = osc('square', 880, t, t + .8, lp); o.frequency.exponentialRampToValueAtTime(90, t + .6); noiseHit(seBus, t + .4, .4, .12, 300, 2000, .2); },
    dice: () => { const t = now(); for (let i = 0; i < 10; i++) { const tt = t + i * .055 + Math.random() * .02; noiseHit(seBus, tt, .02, .3, 2500 + Math.random() * 1500, 9000, 0); const g = out(seBus, .05, tt, .001, .02, .01, 0); osc('triangle', 900 + Math.random() * 600, tt, tt + .04, g); } },
    diceLand: () => { const t = now(); noiseHit(seBus, t, .06, .4, 600, 5000, .1); DRUM.tom(seBus, t, .25, 240); },
    toss: () => { const t = now(); noiseHit(seBus, t, .3, .15, 1500, 7000, .1); const g = out(seBus, .05, t, .01, .3, .05, .1); const o = osc('triangle', 600, t, t + .35, g); o.frequency.exponentialRampToValueAtTime(1600, t + .3); },
    shake: () => { const t = now(); noiseHit(seBus, t, .04, .35, 1500, 8000, 0); DRUM.tom(seBus, t + .02, .25, 180); },
    catch: () => { SE.shake(); setTimeout(() => jingle([[72, 1], [76, 1], [79, 1], [84, 2, 4], [0, 1], [79, 1], [84, 4, 4]], 'brass', 300, .09), 200); },
    levelup: () => jingle([[72, 1, 4], [76, 1, 4], [79, 1, 3], [84, 3, 5], [83, 1], [84, 4, 4]], 'brass', 300, .09),
    heal: () => jingle([[76, 1], [79, 1], [84, 1], [83, 1], [79, 1], [76, 1], [79, 2], [84, 4]], 'bell', 300, .12),
    buy: () => { blip(1568, .05, 'square', .05); setTimeout(() => INST.bell(seBus, now(), 2093, .3, .12), 70); },
    miss: () => { const t = now(); const g = out(seBus, .12, t, .005, .3, .1, .2); const o = osc('triangle', 420, t, t + .45, g); o.frequency.exponentialRampToValueAtTime(180, t + .35); },
    evolve: () => { const t = now(); for (let i = 0; i < 10; i++) INST.bell(seBus, t + i * .07, mtof(72 + [0, 4, 7, 12, 16, 19, 24, 19, 16, 12][i]), .2, .06); },
    buff: () => { const t = now(); for (let i = 0; i < 4; i++) blip(523 * Math.pow(1.26, i), .06, 'square', .04); const g = out(seBus, .05, t, .01, .3, .1, .2); const o = osc('square', 400, t, t + .4, g); o.frequency.exponentialRampToValueAtTime(1600, t + .3); },
    debuff: () => { const t = now(); const g = out(seBus, .06, t, .01, .35, .1, .2); const o = osc('square', 1400, t, t + .45, g); o.frequency.exponentialRampToValueAtTime(220, t + .35); },
    victory: () => jingle([[67, 1], [72, 1], [76, 1], [79, 3, 4], [76, 1], [79, 4, 4]], 'brass', 280, .1),
    fanfare: () => jingle([[72, 2, 4], [72, 1], [72, 1], [77, 2, 5], [81, 2, 4], [84, 6, 4]], 'brass', 260, .1),
    cutin: () => { const t = now(); noiseHit(seBus, t, .4, .3, 2000, 9000, .2); INST.brass(seBus, t + .18, mtof(62), .35, .1); INST.brass(seBus, t + .18, mtof(69), .35, .08); INST.brass(seBus, t + .18, mtof(74), .35, .06); },
    whoosh: () => noiseHit(seBus, now(), .3, .2, 900, 5000, .1),
    pop: () => { const t = now(); const g = out(seBus, .08, t, .002, .08, .05, .1); const o = osc('sine', 500, t, t + .14, g); o.frequency.exponentialRampToValueAtTime(1400, t + .08); },
    step: () => noiseHit(seBus, now(), .04, .12, 300, 1800, 0),
    // 「きらりん☆」：高い3音の上昇＋きらきらトリル＋余韻
    // ガチャ（スロット）用
    lever: () => { const t = now(); noiseHit(seBus, t, .12, .25, 200, 2500, 0); INST.bass(seBus, t + .05, mtof(40), .18, .2); [0, .06, .12, .18].forEach((d, i) => blip(300 + i * 120, .03, 'square', .05)); },
    reelstop: () => { const t = now(); noiseHit(seBus, t, .05, .35, 800, 6000, 0); INST.bass(seBus, t, mtof(45), .1, .22); INST.bell(seBus, t, mtof(84), .15, .06); },
    reach: () => { const t = now(); for (let i = 0; i < 8; i++) { INST.brass(seBus, t + i * .16, mtof(i % 2 ? 76 : 72), .14, .09); INST.bass(seBus, t + i * .16, mtof(40), .1, .2); } },
    chance: () => { const t = now(); [72, 76, 79, 84, 88, 91].forEach((n, i) => INST.bell(seBus, t + i * .045, mtof(n), .3, .08)); noiseHit(seBus, t, .4, .15, 3000, 12000, .3); },
    coin: () => { const t = now(); for (let i = 0; i < 6; i++) { INST.bell(seBus, t + i * .07, mtof(88), .12, .06); INST.bell(seBus, t + i * .07 + .03, mtof(95), .1, .05); } },
    bigwin: () => { const t = now(); jingle([[72, 1], [76, 1], [79, 1], [84, 2, 4], [79, 1], [84, 4, 4], [88, 6, 5]], 'brass', 300, .12); for (let i = 0; i < 16; i++) INST.bell(seBus, t + .2 + i * .06, mtof(84 + (i % 4) * 4), .15, .05); },
    shiny: () => {
      const t = now();
      [[88, 0], [95, .08], [100, .16]].forEach(([n, d]) => { INST.bell(seBus, t + d, mtof(n), .6, .11); INST.bell(seBus, t + d, mtof(n + 12), .4, .04); });
      for (let i = 0; i < 10; i++) INST.bell(seBus, t + .3 + i * .042, mtof(100 + [0, 4, 7, 12, 7][i % 5]), .3, .05 * (1 - i / 12));
      noiseHit(seBus, t + .28, .5, .05, 6000, 12000, .3);
    },
    // ---- ガチャ（パチスロ風）演出 ----
    kyuin: () => { const t = now(); const g = out(seBus, .12, t, .01, .75, .25, .35); const o1 = osc('sawtooth', 500, t, t + 1.1, g), o2 = osc('square', 1000, t, t + 1.1, g, 8); [o1, o2].forEach((o, i) => { o.frequency.setValueAtTime(500 * (i + 1), t); o.frequency.exponentialRampToValueAtTime(2600 * (i + 1), t + .55); o.frequency.setValueAtTime(2600 * (i + 1), t + .9); }); for (let i = 0; i < 8; i++) INST.bell(seBus, t + .5 + i * .05, mtof(96 + (i % 3) * 5), .3, .05); },
    blackout: () => { const t = now(); const g = out(seBus, .55, t, .005, .9, .6, .5); const o = osc('sine', 90, t, t + 1.6, g); o.frequency.exponentialRampToValueAtTime(28, t + 1.2); noiseHit(seBus, t, 1.2, .35, 40, 900, .6); DRUM.tom(seBus, t, .7, 50); },
    freeze: () => { const t = now(); noiseHit(seBus, t, .25, .7, 60, 3000, .4); const g = out(seBus, .6, t, .002, .25, .2, .3); const o = osc('square', 70, t, t + .5, g); o.frequency.exponentialRampToValueAtTime(30, t + .4); DRUM.kick(seBus, t, 1); },
    heartbeat: () => { const t = now(); DRUM.kick(seBus, t, .55); DRUM.kick(seBus, t + .2, .4); },
    swarm: () => { const t = now(); for (let i = 0; i < 22; i++) { const tt = t + i * .035; noiseHit(seBus, tt, .03, .22, 2000, 9000, 0); blip(700 + i * 45, .03, 'square', .025); } },
    cutin1: () => { const t = now(); noiseHit(seBus, t, .3, .3, 1500, 9000, .2); INST.lead(seBus, t + .12, mtof(76), .2, .07); INST.lead(seBus, t + .3, mtof(79), .3, .07); },
    cutin2: () => { const t = now(); noiseHit(seBus, t, .45, .45, 800, 9000, .3); [62, 69, 74].forEach(n => INST.brass(seBus, t + .15, mtof(n), .45, .09)); DRUM.crash(seBus, t + .15, .25); },
    cutin3: () => { const t = now(); noiseHit(seBus, t, .5, .5, 500, 12000, .3); DRUM.kick(seBus, t + .12, .9); DRUM.crash(seBus, t + .12, .35); [[67, 0], [72, .1], [76, .2], [79, .3], [84, .4]].forEach(([n, d]) => INST.brass(seBus, t + .12 + d, mtof(n), .35, .1)); SE.kyuin(); },
    roll: () => { const t = now(); for (let i = 0; i < 24; i++) DRUM.snare(seBus, t + i * .055, .08 + i * .012); DRUM.crash(seBus, t + 24 * .055, .3); },
    tenpai: () => { const t = now(); const g = out(seBus, .07, t, .02, .5, .2, .3); const o = osc('square', 880, t, t + .8, g); o.frequency.setValueAtTime(880, t); o.frequency.setValueAtTime(1175, t + .12); o.frequency.setValueAtTime(1397, t + .24); o.frequency.setValueAtTime(1760, t + .36); },
    kakuhen: () => { const t = now(); DRUM.crash(seBus, t, .4); [[72, 0], [79, .1], [84, .2], [88, .3], [91, .45]].forEach(([n, d]) => { INST.brass(seBus, t + d, mtof(n), .5, .1); INST.brass(seBus, t + d, mtof(n - 12), .5, .06); }); for (let i = 0; i < 12; i++) INST.bell(seBus, t + .6 + i * .05, mtof(91 + (i % 4) * 3), .2, .05); },
    jackpot: () => { const t = now(); SE.bigwin(); for (let i = 0; i < 40; i++) INST.bell(seBus, t + .4 + i * .045, mtof(84 + ((i * 5) % 12)), .12, .045); DRUM.crash(seBus, t, .4); DRUM.crash(seBus, t + 1.2, .35); },
    upgrade: () => { const t = now(); const g = out(seBus, .08, t, .01, .45, .2, .3); const o = osc('square', 400, t, t + .6, g); o.frequency.exponentialRampToValueAtTime(2400, t + .45); noiseHit(seBus, t + .4, .3, .3, 2000, 12000, .3); INST.bell(seBus, t + .45, mtof(96), .5, .1); },
    frag: () => { const t = now(); INST.bell(seBus, t, mtof(91), .25, .07); INST.bell(seBus, t + .07, mtof(98), .3, .06); },
    itemget: () => jingle([[79, 1], [84, 1], [88, 1], [91, 3, 4]], 'brass', 320, .09),
  };
  function se(key) {
    if (!ctx) return;
    const file = DB.data.audio && DB.data.audio.se && DB.data.audio.se[key];
    if (file) { const a = new Audio(file); a.volume = Settings.v.master * Settings.v.se; a.play().catch(() => { }); return; }
    if (SE[key]) try { SE[key](); } catch (e) { }
  }

  // ---------------- ファイモンの鳴き声（種族ごとに固有） ----------------
  function cry(sp) {
    if (!ctx || !sp) return;
    const file = sp.cry; if (file) { const a = new Audio(file); a.volume = Settings.v.master * Settings.v.se; a.play().catch(() => { }); return; }
    const r = U.rng(((sp.sprite && sp.sprite.seed) || 7) * 13 + 5);
    const size = (sp.sprite && sp.sprite.size) || 1;
    const t = now() + .01;
    const base = (sp.legendary ? 140 : [0, 620, 430, 300, 220][size]) * (.75 + r() * .6);
    const dur = (sp.legendary ? .9 : .32 + size * .12) * (.8 + r() * .4);
    const rough = ['dark', 'rock', 'ground', 'dragon', 'steel', 'fighting'].some(x => sp.types.includes(x));
    const g = out(seBus, .16, t, .02, dur, .12, sp.legendary ? .6 : .25);
    // フォルマント風フィルター
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2.2;
    bp.frequency.setValueAtTime(base * (2 + r() * 2), t); bp.frequency.linearRampToValueAtTime(base * (1.2 + r() * 3), t + dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4500; bp.connect(lp); lp.connect(g);
    const dry = ctx.createGain(); dry.gain.value = .6; dry.connect(g);
    const shape = U.pick([[1, 1.4, .9], [1.3, 1, .7], [.9, 1.2, 1.5], [1, .7, 1.1], [1.5, 1.2, .6]], r);
    const mk = (type, mult, det) => {
      const o = ctx.createOscillator(); o.type = type; o.detune.value = det;
      o.frequency.setValueAtTime(base * mult * shape[0], t);
      o.frequency.linearRampToValueAtTime(base * mult * shape[1], t + dur * .4);
      o.frequency.exponentialRampToValueAtTime(base * mult * shape[2], t + dur);
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 18 + r() * 22; lg.gain.value = 30 + r() * 80; lfo.connect(lg); lg.connect(o.detune); lfo.start(t); lfo.stop(t + dur + .2);
      o.connect(bp); o.connect(dry); o.start(t); o.stop(t + dur + .2);
    };
    mk(U.pick(['sawtooth', 'square'], r), 1, 0); mk('sawtooth', r() < .5 ? 1.5 : 2, 9);
    if (rough) noiseHit(seBus, t, dur, .12, 400, 3000, .2);
    if (sp.legendary) { mk('sawtooth', .5, -8); DRUM.tom(seBus, t, .4, 60); }
  }

  // タブ切替・アプリ切替：裏では止め、戻ったら再開（スマホで音が消えたままにならないように）
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) { ctx.suspend().catch(() => { }); if (cur && cur.el) cur.el.pause(); }
    else { ctx.resume().catch(() => { }); if (cur && cur.el) cur.el.play().catch(() => { }); }
  });
  window.addEventListener('pageshow', () => { if (ctx && !document.hidden) ctx.resume().catch(() => { }); });
  window.addEventListener('focus', () => { if (ctx && ctx.state !== 'running') ctx.resume().catch(() => { }); });
  return { songs: () => Object.keys(SONGS), seKeys: () => Object.keys(SE), init, playBgm, stopBgm, se, cry, applyVolume, renderSong, get key() { return cur ? cur.key : null; }, get info() { return { cached: [...bufCache.keys()], rendering: Object.keys(rendering), buffered: !!(cur && cur.src), state: ctx && ctx.state }; } };
})();
