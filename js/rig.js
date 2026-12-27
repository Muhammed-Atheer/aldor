/* الأشخاص: الرسم، والمفاصل، وتعبيرات الوجه، والحركة */
/* ========== أدوات ========== */
const TAU = Math.PI * 2,
  rad = (d) => (d * Math.PI) / 180;
const sp = (v = 0, k = 120, d = 15) => ({ v, t: v, s: 0, k, d });
const spring = (q, dt) => {
  q.s += ((q.t - q.v) * q.k - q.s * q.d) * dt;
  q.v += q.s * dt;
};
const P2 = (d) => new Path2D(d);
const limb = (c, x1, y1, x2, y2, r1, r2) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  c.beginPath();
  c.arc(x1, y1, r1, a + Math.PI / 2, a - Math.PI / 2);
  c.arc(x2, y2, r2, a - Math.PI / 2, a + Math.PI / 2);
  c.closePath();
};
{
  const K = CanvasRenderingContext2D.prototype;
  K.roundRect =
    K.roundRect ||
    function (x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r);
      this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r);
      this.arcTo(x, y, x + w, y, r);
      this.closePath();
    };
}
const rr = (c, x, y, w, h, r) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
};
const line = (c, w, col, ...p) => {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.stroke();
};
/* ذراع من عظمتين: نحدد مكان اليد، والكوع يتحسب */
const ik = (sx, sy, tx, ty, l1, l2, b) => {
  let dx = tx - sx,
    dy = ty - sy,
    d = Math.hypot(dx, dy) || 1;
  const m = (l1 + l2) * 0.997,
    n = Math.abs(l1 - l2) + 10;
  const g = d > m ? m / d : d < n ? n / d : 1;
  dx *= g;
  dy *= g;
  d *= g;
  const e = Math.atan2(dy, dx) + b * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [sx + Math.cos(e) * l1, sy + Math.sin(e) * l1, sx + dx, sy + dy];
};

/* ========== الأشخاص ========== */
const TONE = [
  ['#E8BE9A', '#CF9C76', '#A66E4F'],
  ['#D6A078', '#B98059', '#8D573B'],
  ['#B9835A', '#99653F', '#70442A'],
];
const HEAD = P2('M91 78C89 50 104 38 120 38s31 12 29 40c-1 32-12 56-29 58-17-2-28-26-29-58z');
const HSH = P2('M130 36c14 4 24 18 22 42-1 32-12 58-32 60 10-13 16-27 16-47 2-21 0-39-6-55z');
const HJ = [
  'M80 98C75 44 97 22 121 22s45 21 40 76c-2 34-9 55-25 64h-31c-16-9-23-30-25-64zM121 45c-21 0-29 15-29 37 0 29 12 50 29 50s28-21 28-50c0-22-8-37-28-37z',
  'M143 31c16 16 21 44 17 74-3 32-11 50-24 57 9-12 14-30 14-58 6-28 3-52-7-73z',
].map(P2);
const DR = [
  'M88 140c15 19 49 20 64 0 17 9 28 27 32 54-34 24-94 24-128 0 4-27 15-45 32-54z',
  'M152 140c17 9 28 27 32 54-13 9-28 14-44 17 13-22 17-44 12-71z',
  'M86 149c18 19 50 19 68 1M72 168c28 23 70 23 98 3M63 187c34 19 80 19 112 2',
].map(P2);
const hijab = (a, b, c) => ({
  back: [['M84 100h74l20 84H64z', b, -3]],
  front: [
    [HJ[0], a, 3, 'evenodd'],
    [HJ[1], b, 3],
  ],
  drape: [a, b, c],
});
const GH = [
  'M80 200C70 90 76 26 120 24c45 2 51 66 41 176l-20 6h-42z',
  'M88 80c0-31 12-44 32-44s32 13 32 44c-5-17-16-23-32-23s-27 6-32 23z',
  'M88 76c-8 26-10 72-12 118l21 7c-6-40-7-82-5-112z',
  'M152 76c8 26 10 72 12 118l-21 7c6-40 7-82 5-112z',
].map(P2);
const ghutra = (a, b, x) => ({
  back: [[GH[0], b, -4]],
  front: [
    [GH[1], a, 4],
    [GH[2], a, 2, 0, 'l'],
    [GH[3], b, 2, 0, 'r'],
  ],
  agal: 1,
  check: x,
});
const LOOK = {
  noha: { s: 0, h: '#5A4334', f: 1, g: 'cardigan', c: ['#B4946A', '#947750', '#EDE6DA'], ...hijab('#6D8B83', '#587269', '#4B625A') },
  munir: {
    s: 0,
    h: '#7C736B',
    age: 1,
    ear: 1,
    g: 'suit',
    c: ['#3C4A52', '#2B373E', '#7B2F2A'],
    leg: '#2D3940',
    my: 3,
    tall: 4,
    back: [['M91 58c-8 8-9 26-5 40l9 5V60zM149 58c8 8 9 26 5 40l-9 5V60z', '#8E857C', -4]],
    front: [],
    mst: ['#6A6058', 'M103 111c4-8 13-8 17-3 4-5 13-5 17 3-6 3-12 3-17 0-5 3-11 3-17 0z'],
  },
  umsara: { s: 1, h: '#3B2A24', f: 1, age: 1, g: 'abaya', c: ['#33303B', '#24222B', '#8D6E93'], ...hijab('#6A4259', '#523346', '#412636') },
  yousef: {
    s: 1,
    h: '#231A17',
    ear: 1,
    g: 'polo',
    c: ['#5C7B95', '#48637A', '#7392AB'],
    leg: '#2C3238',
    tall: 10,
    back: [],
    beard: ['#231A17', 0.74],
    front: [
      ['M89 80c-6-39 15-51 37-48 21 1 31 20 25 48-3-12-7-18-13-22-16 3-30 2-40-3-4 6-7 15-9 25z', '#231A17', 4],
      ['M100 43c12-8 30-8 40 4-14-4-28-5-40-4z', '#46352D', 5],
    ],
  },
  khaled: {
    s: 1,
    h: '#231A17',
    g: 'thobe',
    c: ['#F3F0E9', '#D3CCBE', '#C4922F'],
    tall: 6,
    beard: ['#231A17', 0.8],
    ...ghutra('#FAF8F3', '#DAD4C8'),
  },
  sami: {
    s: 0,
    h: '#CFC9BF',
    age: 1,
    ear: 1,
    g: 'vest',
    c: ['#66755A', '#505D46', '#EEEBE4'],
    leg: '#77694F',
    tall: -12,
    back: [['M91 68c-6 8-7 22-3 36l7 3V70zM149 68c6 8 7 22 3 36l-7 3V70z', '#DAD5CD', -4]],
    beard: ['#EDEAE4', 1],
    front: [
      ['M88 73c-1-29 12-40 32-40s33 11 32 40q-32-10-64 0z', '#F3F0E9', 4],
      ['M88 72q32-10 64 0v6q-32-10-64 0z', '#8A7B5C', 4],
    ],
    glass: 1,
  },
  layla: {
    s: 1,
    h: '#2E1D18',
    f: 1,
    g: 'blouse',
    c: ['#9A5447', '#7D4238', '#5B3A2C'],
    leg: '#2F3A44',
    back: [
      ['M84 70c0-32 16-48 37-48s39 16 38 50c0 36 8 66 15 96-14 12-30 10-35 4h-40c-8 6-22 6-31-4 8-30 16-62 16-98z', '#38241D', -5],
      ['M146 30c14 12 14 30 13 44 0 36 8 64 15 94-10 8-22 10-28 6 8-48 9-100 0-144z', '#2A1A15', -5],
    ],
    front: [['M88 84c-2-34 12-48 34-47 20 0 32 14 29 47-4-15-12-26-22-32-12 12-28 14-41 32z', '#38241D', 4]],
  },
  rami: {
    s: 0,
    h: '#4A3325',
    ear: 1,
    g: 'hoodie',
    c: ['#4C5F6C', '#3A4A56', '#5E7381'],
    leg: '#34302C',
    tall: 2,
    back: [],
    front: [
      ['M88 82c-6-38 12-50 33-49 22 0 34 15 30 49-2-11-4-15-8-19-8-2-14-6-18-10-8 6-20 8-28 8-4 4-7 11-9 21z', '#4A3325', 4],
      ['M104 43c8-6 24-6 32 2-10-2-22-3-32-2z', '#6B4C38', 5],
    ],
    glass: 1,
  },
  huda: { s: 2, h: '#241813', f: 1, g: 'coat', c: ['#CFC5B4', '#AFA48F', '#F1ECE2'], ...hijab('#33475C', '#273749', '#1E2C3B') },
  fahd: {
    s: 0,
    h: '#2B211D',
    g: 'thobe',
    c: ['#DDD6C8', '#BDB4A2', '#8A7B5C'],
    my: 2,
    tall: 4,
    mst: ['#2B211D', 'M104 111c4-6 12-6 16-2 4-4 12-4 16 2-5 2-11 2-16 0-5 2-11 2-16 0z'],
    ...ghutra('#EAD0CA', '#CDA39B', '#A5453A'),
  },
};
for (const k in LOOK) {
  const L = LOOK[k];
  for (const f of ['back', 'front']) for (const e of L[f] || []) if (typeof e[0] === 'string') e[0] = P2(e[0]);
  if (L.mst) L.mst[1] = P2(L.mst[1]);
}
const BEARD = P2('M91 86c0 32 12 51 29 52 17-1 29-20 29-52-4 15-10 21-17 21-8-3-16-3-24 0-7 0-13-6-17-21z'),
  CHECK = P2(
    'M96 48l50 18M92 60l58 6M106 40l36 24M100 66l12-28M116 60l6-24M134 60l-4-24M83 110l10 4M81 130l12 4M79 150l14 4M77 172l16 4M157 110l-10 4M159 130l-12 4M161 150l-14 4M163 172l-16 4M88 100l2 90M152 100l-2 90',
  ),
  AGAL = P2('M85 58q35-22 70 0M86 66q34-20 68 0'),
  NOSE = P2('M118 82c0 8-3 14-5 19 2 4 10 4 13 1');
const TORSO = P2('M103 164C88 170 70 171 60 184 54 210 64 246 64 280c0 26-6 50-6 84h124c0-34-6-58-6-84 0-34 10-70 4-96-10-13-28-14-43-20z');
const TSH = P2('M146 166c20 6 31 6 37 18 6 26-4 62-4 96 0 26 6 50 6 84h-34c10-60 6-130-5-198z');

/* وضعيات اليدين للذراع اليسرى على الشاشة، والأخرى مرآتها: [الكوع x, y, اليد x, y, شكل اليد, زاويتها, على الشباك؟] */
const HN = {
  down: [54, 270, 54, 346, 'rest', 92],
  table: [48, 260, 84, 292, 'flat', 90, 1],
  wide: [33, 254, 58, 292, 'flat', 90, 1],
  cross: [58, 262, 148, 250, 'rest', 4],
  hip: [22, 256, 64, 302, 'fist', 40],
  chin: [78, 238, 107, 160, 'fist', -72],
  finger: [42, 246, 32, 166, 'point', -90],
  palm: [48, 252, 12, 200, 'open', -128],
  stop: [44, 248, 62, 176, 'open', -90],
  up: [28, 196, 50, 116, 'fist', -86],
  phone: [50, 262, 100, 238, 'hold', -60],
  show: [44, 252, 58, 188, 'hold', -78],
  heart: [42, 256, 110, 222, 'rest', -12],
  wave: [30, 234, 12, 152, 'open', -98],
  thumb: [46, 256, 72, 210, 'thumb', -8],
  watch: [42, 248, 110, 236, 'fist', -4],
  scratch: [20, 150, 80, 56, 'rest', -30],
  face: [42, 204, 92, 112, 'rest', -60],
};
function Person(id) {
  const L = LOOK[id],
    q = {
      lean: sp(0, 70, 12),
      bob: sp(0, 140, 14),
      roll: sp(0, 80, 11),
      sq: sp(0, 260, 13),
      sh: sp(0, 120, 14),
      yaw: sp(0, 75, 13),
      pit: sp(0, 100, 14),
      hr: sp(0, 80, 11),
      lx: sp(0, 320, 30),
      ly: sp(0, 320, 30),
      bA: sp(0, 190, 19),
      bY: sp(0, 190, 19),
      sm: sp(0.2, 130, 17),
      op: sp(0, 420, 26),
      lid: sp(1, 520, 34),
      fl: sp(0, 16, 8),
      tail: sp(0, 60, 5),
    };
  for (const s of 'lr') {
    const d = HN.down,
      m = s === 'l';
    q[s + 'u'] = sp(m ? d[0] : 240 - d[0], 170, 20);
    q[s + 'v'] = sp(d[1], 170, 20);
    q[s + 'x'] = sp(m ? d[2] : 240 - d[2], 125, 13.5);
    q[s + 'y'] = sp(d[3], 125, 13.5);
    q[s + 'a'] = sp(d[5], 105, 11);
    q[s + 't'] = sp(0, 200, 26);
  }
  return {
    id,
    L,
    q,
    t: Math.random() * 20,
    x: 0,
    z: 2.6,
    tx: 0,
    tz: 2.6,
    sp: 0,
    ph: 0,
    heat: 20,
    mood: '',
    moodT: 0,
    talk: 0,
    lip: 0,
    syl: 0,
    blink: 1 + Math.random() * 3,
    hs: { l: 'rest', r: 'rest' },
    prop: null,
    propH: 'r',
    l: 'down',
    r: 'down',
    act: null,
    actT: 0,
    next: 1 + Math.random() * 2,
    face: 0,
    look: [0, 0],
    alpha: 1,
    jit: 0,
  };
}
const setHand = (p, s, k) => {
  p[s] = k;
  const h = HN[k],
    q = p.q,
    m = s === 'l';
  q[s + 'u'].t = m ? h[0] : 240 - h[0];
  q[s + 'v'].t = h[1];
  q[s + 'x'].t = m ? h[2] : 240 - h[2];
  q[s + 'y'].t = h[3];
  q[s + 'a'].t = h[5];
  q[s + 't'].t = h[6] ? 1 : 0;
  p.hs[s] = h[4];
};
/* حركة قصيرة لها بداية ونهاية، ثم يعود الشخص إلى وقفته */
const doAct = (p, k, t = 1.4, o = {}) => {
  p.act = k;
  p.actT = t;
  p.actL = t;
  Object.assign(p, o);
};
const kick = (p, v = 1) => {
  p.q.sq.s -= v * 2.2;
  p.q.bob.s -= v * 160;
};

function updatePerson(p, dt) {
  const q = p.q,
    h = p.heat,
    hot = clamp((h - 40) / 50, 0, 1);
  p.t += dt;
  p.jit = Math.random();
  /* المشي */
  const dx = p.tx - p.x,
    dz = p.tz - p.z,
    far = Math.hypot(dx / 120, dz),
    moving = far > 0.02;
  if (moving) {
    const v = ((p.run || 1) * 1.15 * Math.min(1, far * 3 + 0.25) * dt) / far;
    p.x += dx * Math.min(1, v);
    p.z += dz * Math.min(1, v);
    p.sp += (1 - p.sp) * Math.min(1, dt * 7);
    p.ph += dt * (p.run > 1.4 ? 13.5 : 9.6);
  } else {
    p.sp += (0 - p.sp) * Math.min(1, dt * 7);
    if (p.sp > 0.05) p.ph += dt * 9.6 * p.sp;
  }
  /* الوقفة حسب التوتر */
  if (p.actT > 0) {
    p.actT -= dt;
    if (p.actT <= 0) {
      p.act = null;
      p.next = 0.4 + Math.random() * 1.2;
    }
  }
  const a = p.act,
    T = p.t;
  let L = 'down',
    R = 'down',
    yaw = p.face,
    pit = 0,
    roll = 0,
    lean = 0,
    sh = 0;
  if (p.active) {
    lean = lerp(0, 0.9, hot);
    L = h > 66 ? 'wide' : h > 40 ? 'table' : 'down';
    R = h > 40 ? (h > 66 ? 'wide' : 'table') : 'table';
  } else if (p.wait) {
    L = h > 58 ? 'cross' : 'down';
    R = h > 58 ? 'cross' : p.prop ? 'phone' : 'down';
    if (h > 84) {
      L = 'hip';
      R = 'wave';
    }
  }
  if (p.sp > 0.3) {
    L = R = 'down';
    if (p.prop) R = 'phone';
  }
  if (a === 'palms') {
    L = R = 'palm';
    roll = Math.sin(T * 3) * 0.05;
    sh = 0.8;
  }
  if (a === 'finger') {
    R = 'finger';
    lean += 0.3;
  }
  if (a === 'open') {
    R = 'palm';
  }
  if (a === 'stop') {
    R = 'stop';
    yaw = Math.sin((p.actL - p.actT) * 13) * 0.5 * Math.min(1, p.actT);
    lean = -0.2;
  }
  if (a === 'no') {
    L = R = 'palm';
    yaw = Math.sin((p.actL - p.actT) * 13) * 0.55 * Math.min(1, p.actT);
  }
  if (a === 'think') {
    R = 'chin';
    pit = -0.55;
    yaw = 0.4;
    roll = 0.07;
  }
  if (a === 'heart') {
    R = 'heart';
    pit = 0.25;
    lean = -0.1;
    sh = -0.9;
  }
  if (a === 'show') {
    R = 'show';
    yaw = -0.15;
  }
  if (a === 'thumb') {
    R = 'thumb';
    pit = Math.sin(T * 9) * 0.16;
  }
  if (a === 'wave') {
    R = 'wave';
  }
  if (a === 'watch') {
    L = 'watch';
    pit = 0.7;
    yaw = -0.3;
  }
  if (a === 'scratch') {
    R = 'scratch';
    roll = -0.1;
    yaw = 0.2;
    pit = 0.1;
  }
  if (a === 'head') {
    R = 'face';
    pit = 0.6;
  }
  if (a === 'take') {
    R = 'show';
    lean = 0.35;
  }
  if (a === 'slam') {
    const u = p.actL - p.actT;
    if (u < 0.26) {
      L = R = 'up';
      lean = -0.35;
      sh = 1;
    } else {
      L = R = 'wide';
      lean = 1.25;
    }
  }
  if (a === 'jump') {
    sh = 1;
  }
  if (p.l !== L) setHand(p, 'l', L);
  if (p.r !== R) setHand(p, 'r', R);
  if (a === 'slam' && p.actL - p.actT > 0.26 && !p.hit) {
    p.hit = 1;
    for (const s of 'lr') {
      q[s + 'y'].s = 1100;
      q[s + 'v'].s = 500;
    }
    if (p.onSlam) p.onSlam(p);
  }
  if (a !== 'slam') p.hit = 0;
  /* تفاصيل حية فوق الوقفة: تلويح، نقر أصابع، اهتزاز اليد مع الكلام */
  if (p.r === 'wave') {
    q.ra.t = HN.wave[5] + Math.sin(T * 11) * 22;
    q.rx.t = 240 - HN.wave[2] + Math.sin(T * 11) * 11;
  }
  if (p.r === 'finger') q.ra.t = HN.finger[5] + Math.sin(T * 15) * (p.talk > 0 ? 13 : 3);
  if (p.r === 'finger') q.ry.t = HN.finger[3] + (p.talk > 0 ? Math.sin(T * 15) * 4 : 0);
  if (p.r === 'palm' || p.l === 'palm') {
    const u = p.talk > 0 ? Math.sin(T * 8) * 9 : 0;
    q.ry.t = HN[p.r][3] + u;
    q.ly.t = HN[p.l][3] - u * 0.6;
  }
  if (p.r === 'table' && h > 44 && !p.talk) q.ry.t = HN.table[3] - Math.max(0, Math.sin(T * (8 + hot * 8))) * 5;
  if (p.sp > 0.05 && !p.act && p.l === 'down') {
    const w = Math.sin(p.ph) * p.sp;
    q.ly.t = HN.down[3] - Math.max(0, w) * 30;
    q.lv.t = HN.down[1] - Math.max(0, w) * 12;
    if (p.r === 'down') {
      q.ry.t = HN.down[3] - Math.max(0, -w) * 30;
      q.rv.t = HN.down[1] - Math.max(0, -w) * 12;
    }
  }
  /* نظرات وسلوك أثناء الانتظار */
  p.next -= dt;
  if (p.next < 0 && !p.act && p.sp < 0.2 && !p.talk) {
    p.next = 1.5 + Math.random() * 3;
    const r = Math.random();
    if (p.wait) {
      if (h < 58) r < 0.4 ? ((p.lookT = 1.8), (p.lk = [r < 0.2 ? -1 : 1, 0.1])) : r < 0.65 ? doAct(p, 'watch', 1.6) : (p.lookT = 0);
      else r < 0.45 ? doAct(p, 'watch', 1.5) : r < 0.7 ? doAct(p, 'palms', 1.1) : ((p.lookT = 1.5), (p.lk = [0, 0]));
    } else if (p.active) {
      r < 0.35
        ? ((p.lookT = 1.1), (p.lk = [r < 0.17 ? -0.9 : 0.9, -0.3]))
        : h > 86 && r < 0.75
          ? doAct(p, 'slam', 1.15)
          : h > 60 && r < 0.7
            ? doAct(p, 'watch', 1.3)
            : 0;
    }
  }
  p.lookT = (p.lookT || 0) - dt;
  if (p.lookT > 0 && !p.act) {
    yaw += p.lk[0] * 0.55;
    pit += p.lk[1] * 0.5;
  }
  /* الجسم */
  const br = Math.sin(T * lerp(1.9, 5.2, hot));
  const ws = Math.sin(p.ph) * p.sp;
  q.lean.t = lean;
  q.sh.t = sh + hot * 0.5 + br * 0.12;
  q.bob.t = br * lerp(0.8, 2.2, hot);
  q.roll.t = roll * 0.4 + ws * 0.045 + (p.wait ? Math.sin(T * 0.9 + p.x) * 0.018 : 0);
  q.yaw.t = clamp(yaw, -1, 1);
  q.pit.t = clamp(pit + (p.talk > 0 ? Math.sin(T * 7) * 0.12 * (1 + hot) : 0), -1, 1);
  q.hr.t = roll + (p.talk > 0 ? Math.sin(T * 4.3) * 0.045 * (1 + hot) : 0) + ws * -0.03;
  const pv = q.yaw.v;
  for (const k in q) if (k !== 'tail') spring(q[k], dt);
  q.tail.t = 0;
  q.tail.s -= (q.yaw.v - pv) * 30 + ws * dt * 14;
  spring(q.tail, dt);
  /* الوجه */
  p.moodT -= dt;
  const m = p.moodT > 0 ? p.mood : '';
  let bA = lerp(-3, 17, h / 100),
    bY = lerp(-1.4, 3.6, h / 100),
    sm = lerp(0.45, -0.85, h / 100),
    lid = lerp(1, 0.8, h / 100),
    lx = q.yaw.t * 0.9,
    ly = q.pit.t * 0.9;
  if (m === 'happy') {
    bA = -9;
    bY = -4;
    sm = 1;
    lid = 0.55;
  }
  if (m === 'wow') {
    bA = -10;
    bY = -6;
    sm = 0;
    lid = 1.3;
  }
  if (m === 'relief') {
    bA = -12;
    bY = -1;
    sm = 0.3;
    lid = 0.5;
  }
  if (m === 'sad') {
    bA = -16;
    bY = 0;
    sm = -0.6;
    lid = 0.75;
  }
  if (p.act === 'think') {
    bA = -5;
    bY = -3;
    ly = -1;
    lx = 0.7;
    sm = -0.1;
  }
  q.bA.t = bA;
  q.bY.t = bY;
  q.sm.t = sm;
  p.ex = p.ex || sp(0, 300, 28);
  p.ey = p.ey || sp(0, 300, 28);
  p.ex.t = lx;
  p.ey.t = ly;
  spring(p.ex, dt);
  spring(p.ey, dt);
  p.blink -= dt;
  if (p.blink < 0) p.blink = 1.6 + Math.random() * 3.5;
  q.lid.t = p.blink < 0.12 ? 0 : lid;
  q.fl.t = clamp((h - 45) / 55, 0, 1);
  p.talk = Math.max(0, p.talk - dt);
  if (p.lip > 0) {
    p.lip -= dt;
    p.syl -= dt;
    if (p.syl < 0) {
      p.syl = 0.12 + Math.random() * 0.08;
      q.op.t = Math.random() < 0.24 ? 0.05 : lerp(0.3, 0.9, Math.random()) * lerp(0.6, 1.15, h / 100);
    }
  } else q.op.t = m === 'wow' ? 0.5 : m === 'happy' ? 0.28 : h > 92 ? 0.2 : 0;
}

/* ========== الرسم ========== */
function drawHand(c, k, T, m) {
  const [a, b] = T;
  c.save();
  c.scale(1, m);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  if (k === 'open') {
    line(c, 8, a, 4, -6, 10, -16, 15, -21);
    c.fillStyle = a;
    rr(c, -4, -11, 25, 22, 8);
    c.fill();
    [
      [34, -14],
      [39, -5],
      [38, 4],
      [32, 12],
    ].forEach(([x, y], i) => line(c, 7, a, 15, -7.5 + 5 * i, x, y));
    line(c, 1.5, b, 19, -4.5, 23, -4.8);
    line(c, 1.5, b, 19, 0.5, 24, 0.4);
    line(c, 1.5, b, 18, 5.5, 23, 6);
    line(c, 1.5, b, 3, -3, 11, 3);
  } else if (k === 'fist' || k === 'point' || k === 'thumb') {
    if (k === 'point') line(c, 8, a, 12, -7, 39, -9);
    if (k === 'thumb') line(c, 8.5, a, 7, -5, 8, -25);
    c.fillStyle = a;
    rr(c, -4, -12, 27, 24, 9);
    c.fill();
    for (const y of [-4.5, 1.5, 7]) line(c, 1.6, b, 22, y, 13, y);
    if (k !== 'thumb') {
      line(c, 7, a, 3, -7, 14, -4);
      line(c, 1.6, b, 5, -2.5, 15, 0.5);
    }
  } else if (k === 'hold') {
    c.fillStyle = a;
    rr(c, -4, -10, 20, 20, 8);
    c.fill();
    for (const y of [-6, -1, 4, 8.5]) line(c, 5.6, a, 8, y, 17, y);
    for (const y of [-3.5, 1.5, 6]) line(c, 1.4, b, 18, y, 10, y);
  } else {
    line(c, 18, a, 3, 0, 13, 0);
    line(c, 14, a, 13, 0, 27, 2);
    line(c, 7, a, 5, -7, 15, -11);
    line(c, 1.5, b, 19, -2, 31, 0);
    line(c, 1.5, b, 19, 3, 29, 5.5);
  }
  c.restore();
}
const flatHand = (c, T, m) => {
  const [a, b] = T;
  c.lineCap = 'round';
  c.fillStyle = '#0A1F2540';
  c.beginPath();
  c.ellipse(1, 11, 21, 6, 0, 0, TAU);
  c.fill();
  line(c, 7.5, a, m * 12, 0, m * 18, 8);
  c.fillStyle = a;
  c.beginPath();
  c.ellipse(0, 1, 15, 9, 0, 0, TAU);
  c.fill();
  for (let i = 0; i < 4; i++) line(c, 7, a, -9 + 6 * i, 3, -11 + 7.3 * i, [10, 12.5, 12.5, 10][i]);
  for (let i = 0; i < 3; i++) line(c, 1.3, b, -6 + 6 * i, 5, -7.3 + 7.3 * i, 11);
};
function drawProp(c, k, no) {
  c.save();
  if (k === 'phone' || k === 'broken') {
    c.rotate(0.12);
    c.fillStyle = '#1B2A30';
    rr(c, -2, -30, 24, 46, 5);
    c.fill();
    c.fillStyle = '#BFE6EA';
    rr(c, 1, -26, 18, 36, 2);
    c.fill();
    if (k === 'broken') {
      c.lineCap = 'round';
      line(c, 1.2, '#1B2A30', 4, -24, 10, -12, 16, -6);
      line(c, 1.2, '#1B2A30', 10, -12, 5, -2);
    }
  } else if (k === 'paper') {
    c.rotate(0.1);
    c.fillStyle = '#FFFDF6';
    c.fillRect(-4, -40, 36, 52);
    c.fillStyle = '#9FB0AE';
    for (let i = 0; i < 5; i++) c.fillRect(2, -33 + i * 7, i % 2 ? 16 : 23, 2.5);
    c.fillStyle = '#B5382B';
    c.fillRect(2, 2, 14, 4);
  } else if (k === 'box') {
    c.fillStyle = '#C4922F';
    rr(c, -6, -34, 46, 40, 3);
    c.fill();
    c.fillStyle = '#A87A1F';
    c.fillRect(-6, -34, 46, 9);
    c.fillStyle = '#F6E9C9';
    c.fillRect(12, -34, 10, 40);
  } else if (PROP[k]) PROP[k](c);
  else {
    c.rotate(0.14);
    c.fillStyle = '#FFFDF6';
    rr(c, -2, -34, 28, 40, 2);
    c.fill();
    c.fillStyle = '#17323A';
    c.font = '700 17px "IBM Plex Sans Arabic",sans-serif';
    c.textAlign = 'center';
    c.direction = 'ltr';
    c.fillText(no || '41', 12, -13);
    c.fillStyle = '#C4922F';
    c.fillRect(3, -4, 18, 3);
  }
  c.restore();
}
function drawFace(c, p) {
  const L = p.L,
    T = TONE[L.s],
    q = p.q,
    Y = q.yaw.v,
    Pp = q.pit.v,
    op = clamp(q.op.v, 0, 1.3),
    at = (d, f) => {
      c.save();
      c.translate(Y * d, Pp * d * 0.65);
      f();
      c.restore();
    };
  c.lineCap = 'round';
  c.lineJoin = 'round';
  if (L.ear)
    at(-4, () => {
      c.fillStyle = T[0];
      c.beginPath();
      c.ellipse(90.5, 88, 5.5, 9, 0, 0, TAU);
      c.fill();
      c.fillStyle = T[1];
      c.beginPath();
      c.ellipse(149.5, 88, 5.5, 9, 0, 0, TAU);
      c.fill();
    });
  at(2, () => {
    c.translate(120, 60);
    c.scale(1 - 0.05 * Math.abs(Y), 1 + op * 0.035);
    c.translate(-120, -60);
    c.fillStyle = T[0];
    c.fill(HEAD);
    c.save();
    c.clip(HEAD);
    c.globalAlpha = 0.7;
    c.fillStyle = T[1];
    c.translate(Y * 8, 0);
    c.fill(HSH);
    c.restore();
    const f = q.fl.v;
    if (f > 0.02) {
      c.globalAlpha = f * 0.3;
      c.fillStyle = '#B5382B';
      c.fill(HEAD);
      c.globalAlpha = 1;
    }
  });
  if (L.age)
    at(7, () => {
      c.lineWidth = 1.8;
      c.strokeStyle = T[1];
      c.stroke(P2('M106 58q14-4 28 0M103 100q-3 6-1 12M137 100q3 6 1 12'));
    });
  if (L.beard)
    at(6, () => {
      c.globalAlpha = L.beard[1];
      c.fillStyle = L.beard[0];
      c.translate(0, op * 3);
      c.fill(L.beard[2] ? BRD[L.beard[2]] : BEARD);
      c.globalAlpha = 1;
    });
  at(13, () => {
    c.strokeStyle = T[2];
    c.lineWidth = 2.2;
    c.stroke(L.nose ? NOSES[L.nose] : NOSE);
  });
  /* العينان */
  at(9, () => {
    for (const s of [-1, 1]) {
      const x = 120 + s * 12.6,
        w = 6.8 * (L.eye || 1) * (1 - 0.2 * Y * s),
        o = Math.max(0, q.lid.v),
        hh = 8 * o * (L.eye || 1),
        cheek = clamp(q.sm.v - 0.5, 0, 0.5) * 4;
      if (o < 0.16) {
        c.strokeStyle = '#2A1C16';
        c.lineWidth = 2.2;
        c.beginPath();
        c.moveTo(x - w, 84.5);
        c.quadraticCurveTo(x, 87.5, x + w, 84.5);
        c.stroke();
        continue;
      }
      c.save();
      c.beginPath();
      c.moveTo(x - w, 85);
      c.bezierCurveTo(x - w * 0.45, 85 - hh, x + w * 0.45, 85 - hh, x + w, 85);
      c.bezierCurveTo(x + w * 0.45, 85 + hh * 0.62 - cheek, x - w * 0.45, 85 + hh * 0.62 - cheek, x - w, 85);
      c.fillStyle = '#F8F4EE';
      c.fill();
      c.clip();
      c.fillStyle = '#2A1C16';
      c.beginPath();
      c.arc(x + p.ex.v * 2.7, 84 + p.ey.v * 2, 3.3, 0, TAU);
      c.fill();
      c.fillStyle = '#FFFFFFD0';
      c.beginPath();
      c.arc(x + p.ex.v * 2.7 - 1.1, 82.7 + p.ey.v * 2, 1, 0, TAU);
      c.fill();
      c.restore();
      c.strokeStyle = '#2A1C16';
      c.lineWidth = L.f ? 2.7 : 2.2;
      c.beginPath();
      c.moveTo(x - w - (L.f && s < 0 ? 2 : 0), 85 - (L.f && s < 0 ? 1.5 : 0));
      c.quadraticCurveTo(x - w * 0.8, 85, x - w * 0.9, 84.5);
      c.bezierCurveTo(x - w * 0.45, 85 - hh, x + w * 0.45, 85 - hh, x + w, 84.5);
      if (L.f && s > 0) c.lineTo(x + w + 2.3, 82.8);
      c.stroke();
    }
    c.strokeStyle = L.brow || L.h;
    c.lineWidth = L.bt || 3.7;
    for (const s of [-1, 1]) {
      c.save();
      c.translate(120 + s * 13, 75.5 + q.bY.v);
      c.rotate(-s * rad(q.bA.v));
      c.beginPath();
      c.moveTo(-s * 7, 0.8);
      c.quadraticCurveTo(s * 1, -3.6, s * 8, 0.6);
      c.stroke();
      c.restore();
    }
    const an = clamp((p.heat - 68) / 25, 0, 1);
    if (an && p.moodT <= 0) {
      c.globalAlpha = an * 0.8;
      line(c, 1.7, T[2], 117.5, 71, 118.2, 77);
      line(c, 1.7, T[2], 122.5, 71, 121.8, 77);
      c.globalAlpha = 1;
    }
  });
  if (L.glass)
    at(10.5, () => {
      c.strokeStyle = L.gc || '#26323A';
      c.lineWidth = L.glass === 3 ? 3.6 : 2.3;
      for (const x of [97.5, 123]) {
        if (L.glass === 2) {
          c.beginPath();
          c.arc(x + 10 - (x < 120 ? 0.6 : -0.6), 85, 10.2, 0, TAU);
        } else rr(c, x, 76.5, 20, 16.5, L.glass === 3 ? 3 : 6.5);
        if (L.glass === 2) {
          c.fillStyle = '#FFFFFF1F';
          c.fill();
        }
        c.stroke();
      }
      c.beginPath();
      c.moveTo(117.5, 83);
      c.lineTo(123, 83);
      c.stroke();
    });
  at(10, () => {
    const y = 115.5 + (L.my || 0) + op,
      s = q.sm.v,
      w = 10.5 + Math.max(0, s) * 2.6 - op * 1.5,
      cy = y - s * 2.6,
      hh = op * 12.5 + Math.max(0, s) * 1.5;
    c.beginPath();
    c.moveTo(120 - w, cy);
    if (hh > 1.2) {
      c.quadraticCurveTo(120, y + s * 3.2 - op * 3, 120 + w, cy);
      c.bezierCurveTo(120 + w * 0.86, cy + hh * 0.95 + 2, 120 + w * 0.45, y + s * 3 + hh + 2, 120, y + s * 3 + hh + 2);
      c.bezierCurveTo(120 - w * 0.45, y + s * 3 + hh + 2, 120 - w * 0.86, cy + hh * 0.95 + 2, 120 - w, cy);
    } else c.quadraticCurveTo(120, y + s * 5.5, 120 + w, cy);
    if (hh > 1.2) {
      c.closePath();
      c.fillStyle = '#5B2320';
      c.fill();
      c.save();
      c.clip();
      c.fillStyle = '#FBF7F0';
      c.fillRect(120 - w, cy - 6, w * 2, 6 + Math.min(4, hh * 0.34) + Math.max(0, s) * 3);
      if (op > 0.5) {
        c.fillStyle = '#B9574D';
        c.beginPath();
        c.ellipse(120, y + hh + 3, 7.5, 4, 0, 0, TAU);
        c.fill();
      }
      c.restore();
    }
    c.strokeStyle = L.lip || T[2];
    c.lineWidth = L.lip ? 2.8 : 2.2;
    c.stroke();
    if (L.mst) {
      c.fillStyle = L.mst[0];
      c.translate(0, -op * 1.2);
      c.fill(L.mst[1]);
    }
  });
}
function headSpace(c, p, f) {
  const q = p.q,
    ln = q.lean.v;
  c.save();
  c.translate(120 + q.yaw.v * 4, 150 + ln * 11 + q.bob.v * 0.6);
  c.rotate(q.hr.v);
  c.scale(((1 + ln * 0.05) * (p.L.hw || 1)) / (p.L.bw || 1), (1 + ln * 0.05) * (p.L.hh || 1));
  c.translate(-120, -150);
  f();
  c.restore();
}
const layer = (c, p, e) => {
  const [d, fill, k, rule, side] = e,
    q = p.q;
  c.save();
  c.translate(q.yaw.v * k, q.pit.v * k * 0.6);
  if (side) {
    c.translate(120, 60);
    c.rotate(clamp(q.tail.v * 0.05, -0.22, 0.22));
    c.translate(-120, -60);
  }
  if (e[5]) {
    c.strokeStyle = fill;
    c.lineWidth = e[5];
    c.lineCap = c.lineJoin = 'round';
    c.stroke(d);
  } else {
    c.fillStyle = fill;
    c.fill(d, rule || 'nonzero');
  }
  c.restore();
};
function garment(c, p) {
  const {
      g,
      c: [a, b, x],
    } = p.L,
    T = TONE[p.L.s],
    y = p.q.yaw.v * 5;
  c.fillStyle = a;
  c.fill(TORSO);
  c.save();
  c.clip(TORSO);
  c.fillStyle = b;
  c.fill(TSH);
  c.translate(y, 0);
  const F = (col, d) => {
      c.fillStyle = col;
      c.fill(P2(d));
    },
    S = (col, w, d) => {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.lineCap = 'round';
      c.stroke(P2(d));
    };
  if (g === 'suit') {
    F('#EEEBE4', 'M100 160l20 86 20-86z');
    F(x, 'M114 182h12l5 58-11 18-11-18z');
    F(b, 'M101 160l19 100-9 62-34-86 9-12-13-9zM139 160l-19 100 9 62 34-86-9-12 13-9z');
    S('#1F292F', 2, 'M120 262v90');
    F('#1F292F', 'M126 292a3 3 0 1 0 .1 0z');
  }
  if (g === 'abaya') {
    S(x, 3, 'M120 206v160');
    S(b, 2.5, 'M84 230c6 40 4 90 0 134M156 230c-6 40-4 90 0 134');
  }
  if (g === 'polo') {
    F(T[0], 'M103 160l17 40 17-40z');
    S(b, 2, 'M120 200v32');
    F(x, 'M103 158l-14 18 27 30 5-12zM137 158l14 18-27 30-5-12z');
    F('#EEF2F4', 'M122 212a2 2 0 1 0 .1 0zM122 224a2 2 0 1 0 .1 0z');
  }
  if (g === 'thobe') {
    F(b, 'M102 160q18 16 36 0l4 10q-22 18-44 0z');
    S(b, 2.2, 'M120 176v190');
    F(b, 'M134 206h30v28h-30z');
    F(a, 'M135.500 207.500h27v25h-27z');
    S(x, 2.6, 'M143 201v14');
    F(x, 'M122 192a2 2 0 1 0 .1 0zM122 210a2 2 0 1 0 .1 0z');
  }
  if (g === 'vest') {
    F(x, 'M100 158l20 60 20-60z');
    S(b, 2.5, 'M120 218v140');
    S(b, 5, 'M100 162l20 60M140 162l-20 60');
    F('#D8C9A3', 'M124 240a2.500 2.500 0 1 0 .1 0zM124 262a2.500 2.500 0 1 0 .1 0zM124 284a2.500 2.500 0 1 0 .1 0z');
  }
  if (g === 'blouse') {
    F(T[0], 'M98 158q22 40 44 0z');
    S(b, 2.2, 'M98 160q22 42 44 0');
    S(x, 7, 'M78 176q30 80 92 116');
    F('#C4922F', 'M127 243a4 4 0 1 0 .1 0z');
  }
  if (g === 'hoodie') {
    F(x, 'M88 164q32 34 64 0l8 10q-40 40-80 0z');
    S('#DDE4E8', 2.6, 'M109 190v40M131 190v40');
    F(b, 'M86 292h68l10 46H76z');
  }
  if (g === 'coat') {
    F(x, 'M104 160l16 60 16-60z');
    F(b, 'M103 160l17 72-8 60-32-72zM137 160l-17 72 8 60 32-72z');
    S(b, 2.5, 'M120 240v124');
  }
  if (g === 'cardigan') {
    F(x, 'M106 160h28v204h-28z');
    S(b, 4, 'M106 170v194M134 170v194');
    F('#EDE6DA', 'M100 260a3 3 0 1 0 .1 0zM100 290a3 3 0 1 0 .1 0z');
  }
  if (WEAR[g]) WEAR[g](F, S, a, b, x, T, c, p.L);
  for (const [k, ...o] of p.L.acc || []) ACC[k](F, S, c, ...o);
  c.restore();
}
const SHO = [66, 174];
function armAt(p, s) {
  const q = p.q,
    i = s === 'l' ? 0 : 1,
    up = q.sh.v * 7 - q.bob.v * 0.5,
    tb = q[s + 't'].v;
  return { sx: SHO[i], sy: 188 - up, ex: q[s + 'u'].v, ey: q[s + 'v'].v - up * 0.5, hx: q[s + 'x'].v, hy: q[s + 'y'].v, m: i ? -1 : 1 };
}
/* آخر الكم مستو، وأوله مستدير عند الكوع */
const sleeve = (c, x1, y1, x2, y2, r1, r2) => {
  const a = Math.atan2(y2 - y1, x2 - x1),
    n = a + Math.PI / 2,
    k = Math.cos(n),
    l = Math.sin(n);
  c.beginPath();
  c.arc(x1, y1, r1, n, a - Math.PI / 2);
  c.lineTo(x2 - k * r2, y2 - l * r2);
  c.quadraticCurveTo(x2 + Math.cos(a) * 3, y2 + Math.sin(a) * 3, x2 + k * r2, y2 + l * r2);
  c.closePath();
};
function drawUpper(c, p, s) {
  const A = armAt(p, s),
    L = p.L,
    [a, b] = L.sl || L.c,
    T = TONE[L.s],
    R = s === 'r',
    mx = lerp(A.sx, A.ex, 0.66),
    my = lerp(A.sy, A.ey, 0.66);
  if (BARE[L.g]) {
    c.fillStyle = T[1];
    limb(c, A.sx + 1, A.sy + 2, A.ex + 1.5, A.ey + 1, 15, 13.5);
    c.fill();
    c.fillStyle = T[0];
    limb(c, A.sx, A.sy, A.ex - 1, A.ey, 14, 12);
    c.fill();
    c.fillStyle = b;
    sleeve(c, A.sx + A.m * 1.5 + 1, A.sy + 2, mx + 1, my + 1, 19.5, 20);
    c.fill();
    c.fillStyle = a;
    sleeve(c, A.sx - (R ? 3 : 0), A.sy, mx - (R ? 3 : 0), my - 1.5, R ? 15 : 18.5, R ? 15.5 : 18.5);
    c.fill();
    return;
  }
  c.fillStyle = b;
  limb(c, A.sx + A.m * 1.5 + 1, A.sy + 2, A.ex + 2, A.ey + 1, 19.5, 17.5);
  c.fill();
  c.fillStyle = R ? b : a;
  limb(c, A.sx, A.sy, A.ex, A.ey, 18.5, 16);
  c.fill();
  if (R) {
    c.fillStyle = a;
    limb(c, A.sx - 3, A.sy, A.ex - 3.5, A.ey, 15, 12);
    c.fill();
  }
}
function drawFore(c, p, s) {
  const A = armAt(p, s),
    L = p.L,
    [a, b] = L.sl || L.c,
    x = L.c[2],
    T = TONE[L.s],
    q = p.q,
    bare = BARE[L.g],
    w = L.g === 'abaya' || L.g === 'thobe' || L.g === 'coat' || L.wide ? 18 : 14.5,
    an = Math.atan2(A.hy - A.ey, A.hx - A.ex),
    wx = A.hx - Math.cos(an) * 3,
    wy = A.hy - Math.sin(an) * 3,
    ha = rad(q[s + 'a'].v),
    sh = p.hs[s],
    tb = q[s + 't'].v > 0.5 && sh === 'flat';
  const hand = () => {
    c.save();
    c.translate(A.hx + Math.cos(an) * (tb ? 5 : 4), A.hy + Math.sin(an) * (tb ? 4 : 4));
    if (tb) flatHand(c, T, A.m);
    else {
      const g = s === 'l' ? ha : Math.PI - ha;
      if (p.prop && s === p.propH && sh === 'hold') {
        c.save();
        c.translate(2, -10);
        drawProp(c, p.prop, p.no);
        c.restore();
      }
      c.rotate(g);
      drawHand(c, sh === 'flat' ? 'rest' : sh, T, s === 'l' ? 1 : -1);
    }
    c.restore();
  };
  if (bare) {
    c.fillStyle = T[1];
    limb(c, A.ex + 1.5, A.ey + 2, wx + 1, wy + 1.5, 13.5, 10);
    c.fill();
    c.fillStyle = T[0];
    limb(c, A.ex, A.ey, wx, wy, 12.5, 9.5);
    c.fill();
    hand();
    return;
  }
  hand();
  const col = L.g === 'vest' ? x : a,
    sd = L.g === 'vest' ? '#CFC8B8' : b;
  c.fillStyle = sd;
  sleeve(c, A.ex + 1.5, A.ey + 2, wx + 1, wy + 1.5, 17, w);
  c.fill();
  c.fillStyle = col;
  sleeve(c, A.ex, A.ey, wx - 1, wy - 0.5, 15.5, w - 2);
  c.fill();
  if (L.cuff) {
    const u = 0.8,
      cx = lerp(A.ex, wx, u),
      cy = lerp(A.ey, wy, u);
    c.fillStyle = L.cuff;
    sleeve(c, cx, cy, wx - 0.5, wy, w - 3.5, w - 2.5);
    c.fill();
  }
}
function legs(c, p) {
  const L = p.L,
    w = Math.sin(p.ph) * p.sp,
    long = L.long || { abaya: 1, thobe: 1, coat: 1, cardigan: 1 }[L.g];
  c.lineCap = 'round';
  for (const s of [-1, 1]) {
    const u = Math.max(0, w * s),
      x = 120 + s * 24,
      y = 500 - u * 26;
    c.fillStyle = '#1B262B';
    c.beginPath();
    c.ellipse(x + s * 3, y + 4, 17, 8 + u * 3, 0, 0, TAU);
    c.fill();
    if (!long) {
      c.fillStyle = L.leg;
      limb(c, x - s * 2, 352, x, y - 6, 25, 14);
      c.fill();
    }
  }
  if (long) {
    c.fillStyle = L.c[0];
    c.fill(P2(`M60 340C58 400 ${56 + w * 4} 450 ${54 + w * 5} 490q66 ${14 + Math.abs(w) * 5} 132 0C${184 + w * 4} 450 182 400 180 340z`));
    c.fillStyle = L.c[1];
    c.fill(P2(`M152 340c8 60 6 110 0 156 14-1 24-3 34-6 0-44-4-100-6-150z`));
  }
}
/* part: body = كل شيء عدا الساعدين، arms = الساعدان فقط */
function drawPerson(c, p, X, Yh, s, part) {
  const q = p.q,
    k = q.sq.v,
    up = p.L.tall || 0;
  c.save();
  c.globalAlpha *= p.alpha;
  c.translate(X, Yh);
  c.scale(s, s);
  c.translate(-120, -85 - up + q.bob.v - Math.abs(Math.sin(p.ph)) * 7 * p.sp);
  c.translate(120, 340);
  c.rotate(q.roll.v);
  c.scale((1 - k * 0.5) * (1 + q.lean.v * 0.035) * (p.L.bw || 1), (1 + k) * (1 + q.lean.v * 0.02));
  c.translate(-120, -340);
  if (part !== 'l' && part !== 'r') {
    if (p.z > 0.3) legs(c, p);
    headSpace(c, p, () => {
      for (const e of p.L.back || []) layer(c, p, e);
    });
    garment(c, p);
    drawUpper(c, p, 'l');
    drawUpper(c, p, 'r');
    const T = TONE[p.L.s];
    c.fillStyle = T[1];
    rr(c, 105, 116, 30, 58, 12);
    c.fill();
    c.fillStyle = T[2];
    c.globalAlpha *= 0.5;
    c.beginPath();
    c.ellipse(120, 140, 15, 10, 0, 0, TAU);
    c.fill();
    c.globalAlpha = p.alpha;
    headSpace(c, p, () => {
      drawFace(c, p);
      for (const e of p.L.front || []) layer(c, p, e);
      const Y = q.yaw.v * 4;
      c.translate(Y, q.pit.v * 2.5);
      if (p.L.check) {
        c.globalAlpha *= 0.75;
        c.strokeStyle = p.L.check;
        c.lineWidth = 1.7;
        c.stroke(CHECK);
        c.globalAlpha = p.alpha;
      }
      if (p.L.agal) {
        c.strokeStyle = '#1A1614';
        c.lineWidth = 5;
        c.lineCap = 'round';
        c.stroke(AGAL);
      }
      if (p.L.top) for (const [k, ...o] of p.L.top) TOP[k](c, p, ...o);
    });
    const d = p.L.drape;
    if (d) {
      c.save();
      c.translate(q.yaw.v * 2, q.lean.v * 6);
      c.fillStyle = d[0];
      c.fill(d[3] || DR[0]);
      c.fillStyle = d[1];
      c.fill(DR[1]);
      c.strokeStyle = d[2];
      c.lineWidth = 2.6;
      c.lineCap = 'round';
      c.stroke(DR[2]);
      if (d[4]) {
        c.clip(d[3] || DR[0]);
        PATS[d[4][0]](c, d[4][1]);
      }
      c.restore();
    }
  }
  if (part === 'l' || part === 'r') drawFore(c, p, part);
  else if (part !== 'body') {
    drawFore(c, p, 'l');
    drawFore(c, p, 'r');
  }
  c.restore();
}
