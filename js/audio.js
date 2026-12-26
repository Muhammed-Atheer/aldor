/* الصوت: الموسيقى والمؤثرات وأصوات العملاء، كلها مولدة بالكود */
/* ========== الصوت: كل شيء مولد في المتصفح ========== */
let AC,
  out,
  muted = false;
const mus = { on: 0, step: 0, next: 0, ten: 0, vol: null };
function audioOn() {
  try {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      out = AC.createGain();
      out.gain.value = muted ? 0 : 1.5;
      const k = AC.createDynamicsCompressor();
      k.threshold.value = -9;
      k.ratio.value = 8;
      k.knee.value = 8;
      k.attack.value = 0.002;
      k.release.value = 0.12;
      out.connect(k).connect(AC.destination);
      mus.vol = AC.createGain();
      mus.vol.gain.value = 0.8;
      mus.vol.connect(out);
      mus.echo = AC.createDelay(1);
      mus.echo.delayTime.value = 0.32;
      const fb = AC.createGain();
      fb.gain.value = 0.28;
      mus.echo.connect(fb).connect(mus.echo);
      fb.connect(mus.vol);
    }
    AC.resume();
  } catch (e) {
    AC = null;
  }
}
const tone = (f, d, v, o = {}) => {
  if (!AC) return;
  const s = (o.at || AC.currentTime) + (o.w || 0),
    a = AC.createOscillator(),
    g = AC.createGain();
  a.type = o.ty || 'sine';
  a.frequency.setValueAtTime(f, s);
  if (o.to) a.frequency.exponentialRampToValueAtTime(o.to, s + d);
  if (o.dt) a.detune.value = o.dt;
  g.gain.setValueAtTime(0.0001, s);
  g.gain.linearRampToValueAtTime(v, s + (o.a || 0.004));
  g.gain.exponentialRampToValueAtTime(0.0004, s + d);
  a.connect(g);
  g.connect(o.dst || out);
  if (o.echo) g.connect(mus.echo);
  a.start(s);
  a.stop(s + d + 0.03);
};
let nb;
const noise = (d, v, o = {}) => {
  if (!AC) return;
  if (!nb) {
    nb = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
    const q = nb.getChannelData(0);
    for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1;
  }
  const s = (o.at || AC.currentTime) + (o.w || 0),
    b = AC.createBufferSource(),
    f = AC.createBiquadFilter(),
    g = AC.createGain();
  b.buffer = nb;
  f.type = o.ty || 'bandpass';
  f.frequency.value = o.f || 2000;
  f.Q.value = o.q || 1;
  g.gain.setValueAtTime(v, s);
  g.gain.exponentialRampToValueAtTime(0.0004, s + d);
  b.connect(f)
    .connect(g)
    .connect(o.dst || out);
  b.start(s, Math.random() * 0.8, d + 0.02);
};
const snd = {
  pop() {
    tone(420, 0.08, 0.17, { to: 660, ty: 'triangle' });
  },
  tap() {
    tone(340, 0.06, 0.22, { to: 230, ty: 'triangle' });
    noise(0.025, 0.16, { f: 2600 });
  },
  ding() {
    tone(880, 0.5, 0.09);
    tone(660, 0.7, 0.09, { w: 0.2 });
  },
  knock() {
    for (let i = 0; i < 3; i++) {
      tone(210, 0.09, 0.26, { to: 110, w: i * 0.15 });
      tone(470, 0.05, 0.1, { to: 300, w: i * 0.15, ty: 'triangle' });
      noise(0.03, 0.12, { f: 900, w: i * 0.15 });
    }
  },
  slam() {
    tone(150, 0.3, 0.6, { to: 44 });
    tone(330, 0.12, 0.34, { to: 140, ty: 'triangle' });
    noise(0.14, 0.7, { ty: 'lowpass', f: 900 });
    noise(0.07, 0.3, { f: 1700 });
    for (let i = 0; i < 3; i++) tone(1500 + i * 420, 0.05, 0.05, { w: 0.09 + i * 0.06, ty: 'triangle' });
  },
  stamp() {
    tone(190, 0.14, 0.42, { to: 70 });
    tone(420, 0.07, 0.24, { to: 210, ty: 'triangle' });
    noise(0.05, 0.5, { ty: 'lowpass', f: 1500 });
  },
  card() {
    noise(0.04, 0.4, { f: 3000, q: 1.5 });
    tone(700, 0.03, 0.06, { ty: 'triangle' });
  },
  clue() {
    tone(660, 0.1, 0.15, { ty: 'triangle' });
    tone(990, 0.18, 0.14, { w: 0.07, ty: 'triangle' });
  },
  soothe() {
    tone(294, 0.5, 0.11, { ty: 'triangle' });
    tone(370, 0.55, 0.09, { ty: 'triangle', w: 0.07 });
    tone(440, 0.7, 0.08, { ty: 'triangle', w: 0.14 });
  },
  bad() {
    tone(196, 0.16, 0.14, { ty: 'triangle', to: 174 });
    tone(147, 0.3, 0.16, { ty: 'triangle', to: 120, w: 0.13 });
  },
  star(n) {
    const f = 784 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16][Math.min(7, n)] / 12);
    tone(f, 0.32, 0.18, { ty: 'triangle' });
    tone(f * 2, 0.22, 0.07, { w: 0.02 });
  },
  lost() {
    tone(330, 0.22, 0.13, { ty: 'triangle' });
    tone(262, 0.24, 0.13, { ty: 'triangle', w: 0.18 });
    tone(196, 0.5, 0.14, { ty: 'triangle', w: 0.38 });
  },
  gear() {
    noise(0.035, 0.5, { f: 1100 + Math.random() * 1200, q: 3 });
    tone(170 + Math.random() * 60, 0.04, 0.07, { ty: 'square' });
  },
  print() {
    tone(240, 0.03, 0.05, { ty: 'square' });
    noise(0.025, 0.22, { f: 3600 });
  },
  flip() {
    noise(0.03, 0.4, { f: 2200, q: 3 });
    tone(520, 0.04, 0.06, { ty: 'square' });
  },
  tick() {
    tone(1200, 0.03, 0.06);
  },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.4, 0.11, { w: i * 0.09, ty: 'triangle' }));
  },
  step(v = 0.1) {
    tone(170, 0.05, v * 1.4, { to: 95, ty: 'triangle' });
    noise(0.02, v * 0.9, { ty: 'lowpass', f: 800 });
  },
};
/* لكل شخص نبرة: مقطع قصير مع كل حركة فم */
const VOW = [
  [780, 1250],
  [340, 2200],
  [380, 820],
  [520, 1750],
  [540, 920],
];
function babble(b) {
  if (!AC || muted) return;
  const h = b.heat / 100,
    s = AC.currentTime,
    d = 0.055 + Math.random() * 0.035,
    o = AC.createOscillator(),
    g = AC.createGain(),
    V = VOW[(Math.random() * 5) | 0],
    k = b.wait ? 0.4 : 1;
  o.type = 'sawtooth';
  const f = b.L.vo * (0.93 + Math.random() * 0.16) * (1 + h * 0.22);
  o.frequency.setValueAtTime(f, s);
  o.frequency.linearRampToValueAtTime(f * (0.9 + Math.random() * 0.1), s + d);
  g.gain.setValueAtTime(0.0001, s);
  g.gain.linearRampToValueAtTime((0.34 + 0.26 * h) * k, s + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0006, s + d);
  for (const F of V) {
    const q = AC.createBiquadFilter();
    q.type = 'bandpass';
    q.frequency.value = F;
    q.Q.value = 6;
    o.connect(q).connect(g);
  }
  g.connect(out);
  o.start(s);
  o.stop(s + d + 0.02);
}
/* موسيقى انتظار: هادئة، وتسرع وتختل كلما ارتفع التوتر */
const CH = [
    [53, 57, 60, 64],
    [50, 53, 57, 60],
    [55, 58, 62, 65],
    [48, 52, 58, 62],
  ],
  BS = [53, 50, 55, 48],
  mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
function musicTick() {
  if (!AC || !mus.on || muted) return;
  if (mus.next < AC.currentTime - 0.3) mus.next = AC.currentTime + 0.05;
  const T = mus.ten;
  while (mus.next < AC.currentTime + 0.12) {
    const st = mus.step % 16,
      bar = Math.floor(mus.step / 16),
      ch = CH[bar % 4],
      at = mus.next,
      V = mus.vol,
      dt = T > 0.45 ? (Math.random() - 0.5) * 110 * (T - 0.45) : 0;
    if ([0, 3, 6, 10, 12].includes(st)) for (const n of ch) tone(mf(n), 0.22, 0.03, { at, ty: 'triangle', dst: V, dt });
    if (st === 0 || st === 6 || st === 8 || st === 14)
      tone(mf(BS[bar % 4] + (st === 8 || st === 14 ? 7 : 0)), 0.26, 0.12, { at, ty: 'triangle', dst: V });
    if (st % 2 === 0) noise(0.018, st % 4 === 2 ? 0.022 : 0.012, { at, ty: 'highpass', f: 7600, dst: V });
    if ([0, 6, 10].includes(st)) tone(1150, 0.02, 0.026, { at, to: 800, dst: V });
    if (bar % 2 && [2, 5, 8, 11].includes(st) && Math.random() < 0.72) {
      const n = ch[(Math.random() * 4) | 0] + 12 * (1 + (Math.random() < 0.35));
      tone(mf(n), 0.32, 0.045, { at, dst: V, echo: 1, dt });
    }
    if (T > 0.62 && st % 4 === 0) tone(62, 0.16, 0.2 * T, { at, to: 44, dst: V });
    mus.next += 60 / lerp(94, 136, clamp((T - 0.35) / 0.6, 0, 1)) / 4;
    mus.step++;
  }
}
const setMute = (v) => {
  muted = v;
  if (out) out.gain.setTargetAtTime(v ? 0 : 1.5, AC.currentTime, 0.03);
};
