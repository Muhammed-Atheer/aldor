/* المكان: الصالة، والشباك، والإضاءة، والكاميرا، والمؤثرات */
/* ========== الصالة: خلفية ثابتة مرسومة مرة، وفوقها كل ما يتحرك ========== */
const cv = $('#cv'),
  c = cv.getContext('2d');
let W = 0,
  H = 0,
  D = 1,
  S0 = 1,
  Yh = 0,
  CY = 0,
  BACK = 0,
  UIH = 250;
const MG = 330,
  cam = { x: sp(0, 34, 11), y: sp(0, 34, 11), z: sp(1, 60, 13), sh: 0 },
  WALL = 2.6,
  AR = '"IBM Plex Sans Arabic",sans-serif';
const per = (z) => S0 / (1 + 0.62 * z),
  px = (x, z) => W / 2 + (x - cam.x.v) * per(z);
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
  mixC = (a, b, t) => {
    const A = hex(a),
      B = hex(b);
    return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join()})`;
  };
const WIN = [
    [70, 300],
    [560, 340],
    [960, 340],
    [-760, 340],
    [-1160, 340],
  ],
  DOOR = [-345, 265];
let wallCv, outCv, shutCv;
const mk = (w, h) => {
  const k = document.createElement('canvas');
  k.width = Math.ceil(w * D);
  k.height = Math.ceil(h * D);
  return k;
};
function paintWall() {
  const Sw = per(WALL);
  wallCv = mk(W + 2 * MG, CY + 10);
  const g = wallCv.getContext('2d');
  g.setTransform(D * Sw, 0, 0, D * Sw, D * (W / 2 + MG), D * Yh);
  const top = -Yh / Sw - 20,
    L = -(W / 2 + MG + 10) / Sw,
    R = -L,
    F = (col, x, y, w, h) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    };
  F('#8FA7A2', L, top, R - L, 440 - top);
  let q = g.createLinearGradient(0, top, 0, 240);
  q.addColorStop(0, '#4F6B6955');
  q.addColorStop(0.5, '#8FA7A200');
  g.fillStyle = q;
  g.fillRect(L, top, R - L, 240 - top);
  F('#7C9692', L, 236, R - L, 190);
  F('#6B8784', L, 230, R - L, 8);
  for (let x = Math.floor(L / 92) * 92; x < R; x += 92) {
    g.strokeStyle = '#6E8985';
    g.lineWidth = 3;
    g.strokeRect(x + 10, 256, 72, 130);
  }
  F('#5F7A78', L, 402, R - L, 20);
  F('#6F8B87', L, top, R - L, -318 - top);
  F('#C4922F', L, -320, R - L, 5);
  for (const [x, w] of WIN) {
    g.clearRect(x, -282, w, 500);
    g.fillStyle = '#FFFFFF1C';
    g.beginPath();
    g.moveTo(x + w * 0.2, -282);
    g.lineTo(x + w * 0.42, -282);
    g.lineTo(x + w * 0.12, 218);
    g.lineTo(x - 0, 218);
    g.lineTo(x, -60);
    g.fill();
    g.strokeStyle = '#5F7A78';
    g.lineWidth = 13;
    g.strokeRect(x, -282, w, 500);
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(x + w / 2, -282);
    g.lineTo(x + w / 2, 218);
    g.moveTo(x, -196);
    g.lineTo(x + w, -196);
    g.stroke();
    F('#A9BFBB', x - 14, 218, w + 28, 12);
    F('#5F7A78', x - 14, 229, w + 28, 4);
  }
  g.clearRect(DOOR[0], -282, DOOR[1], 702);
  g.strokeStyle = '#4F6B69';
  g.lineWidth = 15;
  g.strokeRect(DOOR[0], -282, DOOR[1], 710);
  F('#4F6B69', DOOR[0] - 8, -226, DOOR[1] + 16, 14);
  /* ساعة الحائط */
  g.fillStyle = '#4F6B69';
  g.beginPath();
  g.arc(-6, -196, 52, 0, TAU);
  g.fill();
  g.fillStyle = '#F3F0E9';
  g.beginPath();
  g.arc(-6, -196, 44, 0, TAU);
  g.fill();
  g.fillStyle = '#17323A';
  for (let i = 0; i < 12; i++) {
    const a = (i * TAU) / 12;
    g.save();
    g.translate(-6, -196);
    g.rotate(a);
    g.fillRect(-1.5, -41, i % 3 ? 2 : 4, i % 3 ? 6 : 10);
    g.restore();
  }
  /* إطار موظف الشهر */
  F('#A87A1F', 398, -196, 134, 186);
  F('#E3B95B', 403, -191, 124, 176);
  F('#F3F0E9', 412, -182, 106, 158);
  g.fillStyle = '#17323A';
  champT(g, 465, -157);
  /* مقاعد الانتظار */
  for (const X of [-740, -655, -570, 940])
    for (const e of [0]) {
      F('#3A7488', X, 268, 72, 64);
      F('#2F6072', X, 330, 72, 16);
      F('#4F6B69', X + 8, 346, 7, 74);
      F('#4F6B69', X + 57, 346, 7, 74);
    }
  /* ملصق */
  F('#22464F', -398, -150, 44, 64);
  F('#C4922F', -392, -142, 32, 4);
  F('#8FA9A4', -392, -132, 26, 3);
  F('#8FA9A4', -392, -124, 30, 3);
  /* الأرضية */
  g.setTransform(D, 0, 0, D, 0, 0);
  const fy = Yh + 420 * Sw;
  q = g.createLinearGradient(0, fy, 0, CY);
  q.addColorStop(0, '#A9BDB6');
  q.addColorStop(1, '#8AA39D');
  g.fillStyle = q;
  g.fillRect(0, fy, W + 2 * MG, CY - fy + 12);
  g.strokeStyle = '#7C9692';
  g.lineWidth = 1.5;
  const cx = W / 2 + MG;
  for (let i = -14; i <= 14; i++) {
    g.beginPath();
    g.moveTo(cx + i * 170 * Sw, fy);
    g.lineTo(cx + i * 170 * S0 * 1.05, CY + 10);
    g.stroke();
  }
  for (const z of [2.1, 1.6, 1.15]) {
    const y = Yh + 420 * per(z);
    if (y < CY + 10) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(W + 2 * MG, y);
      g.stroke();
    }
  }
}
function paintOut() {
  const Sw = per(WALL);
  outCv = mk(W + 2 * MG, CY + 10);
  const g = outCv.getContext('2d');
  g.setTransform(D * Sw, 0, 0, D * Sw, D * (W / 2 + MG), D * Yh);
  const R = (W / 2 + MG + 10) / Sw;
  let seed = 7;
  const rn = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = '#9DB8BA';
  for (let x = -R; x < R;) {
    const w = 40 + rn() * 60,
      h = 90 + rn() * 170;
    g.fillRect(x, 230 - h, w, h + 200);
    if (rn() < 0.3) {
      g.fillRect(x + w * 0.45, 230 - h - 30, 4, 32);
    }
    x += w - 4;
  }
  const M = (x, s) => {
    g.save();
    g.translate(x, 232);
    g.scale(s, s);
    g.fillStyle = '#7F9DA0';
    g.fill(P2('M-10 0V-250h20V0zM-15-190h30v10h-30zM-14-250h28v8h-28zM-7-250v-36h14v36zM-9-286q9-34 18 0zM-1.500-318h3v18h-3z'));
    g.fill(P2('M26 0v-90h110V0zM36-90q45-92 90 0zM79-162h4v-24h-4z'));
    g.restore();
  };
  g.fillStyle = '#7F9DA0';
  for (let x = -R; x < R;) {
    const w = 52 + rn() * 70,
      h = 50 + rn() * 110;
    g.fillRect(x, 230 - h, w, h + 200);
    g.fillStyle = '#A9C3C2';
    for (let yy = 230 - h + 14; yy < 220; yy += 22)
      for (let xx = x + 9; xx < x + w - 10; xx += 18) if (rn() < 0.6) g.fillRect(xx, yy, 8, 11);
    g.fillStyle = '#7F9DA0';
    x += w + rn() * 16;
  }
  M(235, 0.92);
  M(-640, 1);
  M(1040, 0.95);
  /* الشارع خلف باب الدخول */
  g.fillStyle = '#B7C6BF';
  g.fillRect(-R, 250, 2 * R, 190);
  g.fillStyle = '#8FA39F';
  g.fillRect(-R, 292, 2 * R, 72);
  g.fillStyle = '#DCE4DE';
  for (let x = -R; x < R; x += 70) g.fillRect(x, 326, 34, 4);
  const palm = (x, y, s) => {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.strokeStyle = '#6F8B87';
    g.lineWidth = 9;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(6, -90, -2, -170);
    g.stroke();
    g.lineWidth = 7;
    for (const a of [-150, -115, -65, -30, -178, -2]) {
      g.beginPath();
      g.moveTo(-2, -170);
      const r = rad(a);
      g.quadraticCurveTo(-2 + Math.cos(r) * 42, -186 + Math.sin(r) * 34, -2 + Math.cos(r) * 74, -150 + Math.sin(r) * 22);
      g.stroke();
    }
    g.restore();
  };
  palm(-120, 272, 1.05);
  palm(330, 262, 0.95);
  palm(-470, 266, 1.1);
  palm(820, 266, 1);
}
/* ألوان اليوم: صباح، ظهر، غروب، ليل */
const DAY = [
  [0, '#A9D3DC', '#F1E6CC', '#FFF4DC', 0.1],
  [0.35, '#9FCBDA', '#E2EDE8', '#FFFFFF', 0],
  [0.7, '#A9C2C9', '#F3D9A6', '#FFD9A0', 0.16],
  [0.9, '#C98A6B', '#F2B06C', '#F0A35E', 0.3],
  [1, '#33485E', '#D98357', '#5B5F86', 0.42],
];
const dayAt = (t) => {
  let i = 0;
  while (i < DAY.length - 2 && t > DAY[i + 1][0]) i++;
  const A = DAY[i],
    B = DAY[i + 1],
    k = clamp((t - A[0]) / (B[0] - A[0]), 0, 1);
  return { top: mixC(A[1], B[1], k), bot: mixC(A[2], B[2], k), tint: mixC(A[3], B[3], k), a: lerp(A[4], B[4], k) };
};
const door = { v: sp(0, 46, 13), t: 0 },
  cars = [
    { x: -900, v: 150, c: '#C4922F' },
    { x: 500, v: -110, c: '#3A7488' },
    { x: 1500, v: -190, c: '#F3F0E9' },
  ],
  lamp = sp(0, 16, 1.3),
  leaf = sp(0, 14, 1.5);
let day = 0,
  clockT = 0;
const openDoor = () => {
  door.t = 1.5;
  door.v.t = 1;
};
function hallTick(dt) {
  door.t -= dt;
  if (door.t <= 0) door.v.t = 0;
  spring(door.v, dt);
  spring(lamp, dt);
  spring(leaf, dt);
  cs.t = champ;
  spring(cs, dt);
  leaf.s += Math.sin(clockT * 0.9) * dt * 0.6;
  clockT += dt;
  for (const k of cars) {
    k.x += k.v * dt;
    if (k.x > 1700) k.x = -1700;
    if (k.x < -1700) k.x = 1700;
  }
}
function drawHall() {
  const Sw = per(WALL),
    ox = -cam.x.v * Sw,
    s = dayAt(day),
    fy = Yh + 420 * Sw;
  let g = c.createLinearGradient(0, Yh - 300 * Sw, 0, Yh + 230 * Sw);
  g.addColorStop(0, s.top);
  g.addColorStop(1, s.bot);
  c.fillStyle = g;
  c.fillRect(-60, -60, W + 120, fy + 60);
  c.save();
  c.translate(W / 2 + ox, Yh);
  c.scale(Sw, Sw);
  const sx = lerp(420, -230, day),
    sy = lerp(-40, -250, Math.sin(day * Math.PI * 0.9)),
    r = day > 0.6 ? 46 : 34;
  c.fillStyle = day > 0.75 ? '#FFD08A' : '#FFF6DC';
  c.globalAlpha = 0.35;
  c.beginPath();
  c.arc(sx, lerp(sy, 120, clamp((day - 0.6) / 0.4, 0, 1)), r * 1.7, 0, TAU);
  c.fill();
  c.globalAlpha = 1;
  c.beginPath();
  c.arc(sx, lerp(sy, 120, clamp((day - 0.6) / 0.4, 0, 1)), r, 0, TAU);
  c.fill();
  c.strokeStyle = '#5F7A78';
  c.lineWidth = 3;
  c.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const bx = ((clockT * 26 + i * 210) % 1700) - 700,
      by = -190 + i * 34 + Math.sin(clockT + i) * 10,
      f = Math.sin(clockT * 7 + i) * 6;
    c.beginPath();
    c.moveTo(bx - 11, by - f);
    c.quadraticCurveTo(bx - 4, by - 4, bx, by);
    c.quadraticCurveTo(bx + 4, by - 4, bx + 11, by - f);
    c.stroke();
  }
  c.restore();
  c.drawImage(outCv, -MG + ox * 0.55, 0, W + 2 * MG, CY + 10);
  c.save();
  c.translate(W / 2 + ox * 0.8, Yh);
  c.scale(Sw, Sw);
  for (const k of cars) {
    c.save();
    c.translate(k.x, 344);
    if (k.v < 0) c.scale(-1, 1);
    c.fillStyle = k.c;
    c.fill(P2('M-62 0q-4-26 16-28l16-22q4-6 12-6h34q9 0 14 7l14 20q22 2 20 29z'));
    c.fillStyle = '#17323A';
    c.beginPath();
    c.arc(-32, 2, 12, 0, TAU);
    c.arc(34, 2, 12, 0, TAU);
    c.fill();
    c.fillStyle = '#DDEBEB';
    c.fill(P2('M-22-30l12-16h14v16zM10-46h16l12 16H10z'));
    if (day > 0.8) {
      c.fillStyle = '#FFE9A8';
      c.fillRect(58, -20, 10, 8);
    }
    c.restore();
  }
  /* لوحا الباب الزجاجي */
  const d = door.v.v * DOOR[1] * 0.42;
  for (const m of [0, 1]) {
    const w = DOOR[1] / 2,
      x = DOOR[0] + (m ? w + d : -d);
    c.save();
    c.beginPath();
    c.rect(DOOR[0], -212, DOOR[1], 640);
    c.clip();
    c.fillStyle = '#DDEBEB66';
    c.fillRect(x, -212, w, 640);
    c.fillStyle = '#FFFFFF55';
    c.beginPath();
    c.moveTo(x + w * 0.25, -212);
    c.lineTo(x + w * 0.55, -212);
    c.lineTo(x + w * 0.2, 428);
    c.lineTo(x - w * 0.1, 428);
    c.fill();
    c.strokeStyle = '#5F7A78';
    c.lineWidth = 11;
    c.strokeRect(x + 5, -207, w - 10, 630);
    c.fillStyle = '#C4922F';
    c.fillRect(m ? x + 14 : x + w - 20, 60, 6, 90);
    c.restore();
  }
  c.restore();
  c.drawImage(wallCv, -MG + ox, 0, W + 2 * MG, CY + 10);
  /* ضوء على الأرض من الباب والشبابيك */
  c.save();
  c.beginPath();
  c.rect(-20, fy, W + 40, CY - fy + 10);
  c.clip();
  const sl = lerp(-120, 150, day);
  for (const [x, w, al] of [...WIN.map((e) => [e[0], e[1], 0.2]), [DOOR[0], DOOR[1], 0.16 + door.v.v * 0.34]]) {
    const a = W / 2 + ox + x * Sw,
      b = a + w * Sw,
      l = (CY - fy) * 1.25;
    c.globalAlpha = al * (day > 0.92 ? 0.5 : 1);
    c.fillStyle = s.tint;
    c.beginPath();
    c.moveTo(a, fy);
    c.lineTo(b, fy);
    c.lineTo(b + sl + l * 0.5, fy + l);
    c.lineTo(a + sl - l * 0.5, fy + l);
    c.fill();
  }
  c.restore();
  c.globalAlpha = 1;
  /* عقارب الساعة */
  c.save();
  c.translate(W / 2 + ox - 6 * Sw, Yh - 196 * Sw);
  c.scale(Sw, Sw);
  const hr = 9 + 8 * day;
  c.lineCap = 'round';
  c.strokeStyle = '#17323A';
  c.lineWidth = 5.5;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(Math.sin((hr / 12) * TAU) * 23, -Math.cos((hr / 12) * TAU) * 23);
  c.stroke();
  c.lineWidth = 3.5;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(Math.sin((hr % 1) * TAU) * 36, -Math.cos((hr % 1) * TAU) * 36);
  c.stroke();
  c.fillStyle = '#B5382B';
  c.beginPath();
  c.arc(0, 0, 4.5, 0, TAU);
  c.fill();
  c.restore();
  if (champ > 0) drawChamp(ox, Sw);
  /* نبتة ومصابيح */
  c.save();
  c.translate(W / 2 + ox + 620 * Sw * 0.9, fy);
  c.scale(Sw, Sw);
  plant(1.25);
  c.restore();
  for (const x of [-250, 235, -900, 900]) {
    const X = px(x, 1.9),
      k = per(1.9);
    if (X < -90 || X > W + 90) continue;
    c.save();
    c.translate(X, -10);
    c.rotate(lamp.v * 0.16 + Math.sin(clockT * 0.8 + x) * 0.008);
    c.scale(k, k);
    const ln = Math.max(30, (Yh - 250 * k) / k);
    c.strokeStyle = '#3B5552';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, ln);
    c.stroke();
    c.fillStyle = '#C4922F';
    c.fill(P2(`M-13 ${ln}h26l30 40h-86z`));
    c.fillStyle = '#A87A1F';
    c.fill(P2(`M4 ${ln}h9l30 40h-24z`));
    c.fillStyle = '#FFF1C4';
    c.beginPath();
    c.ellipse(0, ln + 41, 30, 7, 0, 0, TAU);
    c.fill();
    c.globalAlpha = 0.1 + 0.16 * clamp((day - 0.6) / 0.4, 0, 1);
    c.fillStyle = '#FFE9A8';
    c.beginPath();
    c.moveTo(-40, ln + 42);
    c.lineTo(40, ln + 42);
    c.lineTo(150, ln + 420);
    c.lineTo(-150, ln + 420);
    c.fill();
    c.restore();
  }
}
function plant(s) {
  c.save();
  c.scale(s, s);
  c.lineCap = 'round';
  for (const [a, l, w] of [
    [-52, 120, 1],
    [-28, 150, 0.7],
    [-6, 168, 0.5],
    [18, 150, 0.8],
    [44, 124, 1.1],
  ]) {
    c.save();
    c.translate(0, -54);
    c.rotate(rad(a) + leaf.v * 0.1 * w);
    c.fillStyle = Math.abs(a) < 20 ? '#4E8468' : '#3F6F58';
    c.fill(P2(`M0 0C-16 ${-l * 0.4} -14 ${-l * 0.8} 0 ${-l}C14 ${-l * 0.8} 16 ${-l * 0.4} 0 0z`));
    c.strokeStyle = '#335C49';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, -6);
    c.lineTo(0, -l * 0.86);
    c.stroke();
    c.restore();
  }
  c.fillStyle = '#C4922F';
  c.fill(P2('M-32-60h64l-8 60h-48z'));
  c.fillStyle = '#A87A1F';
  c.fill(P2('M10-60h22l-8 60H6z'));
  c.fillRect(-36, -66, 72, 11);
  c.restore();
}
const tintHall = () => {
  const s = dayAt(day);
  if (s.a < 0.01) return;
  c.save();
  c.globalCompositeOperation = 'multiply';
  c.globalAlpha = s.a;
  c.fillStyle = s.tint;
  c.fillRect(-60, -60, W + 120, CY + 80);
  c.restore();
};

/* عنوان إطار موظف الشهر */
const champT = (g, x, y) => {
  g.textAlign = 'center';
  g.direction = LG ? 'ltr' : 'rtl';
  if (LG) {
    g.font = '700 14px ' + AR;
    g.fillText('Employee', x, y - 5);
    g.fillText('of the Month', x, y + 10);
  } else {
    g.font = '700 17.500px ' + AR;
    g.fillText('موظف الشهر', x, y);
  }
};
/* ========== الكاونتر وما عليه ========== */
const obj = {
  mug: { y: 0, v: 0, r: 0, w: 0 },
  stamp: { y: 0, v: 0, r: 0, w: 0 },
  plate: { y: 0, v: 0, r: 0, w: 0 },
  pot: { y: 0, v: 0, r: 0, w: 0 },
};
let plateName = '',
  plateGlow = 0;
const jolt = (k = 1) => {
  for (const n in obj) {
    const o = obj[n];
    o.v = -(150 + Math.random() * 170) * k;
    o.w = (Math.random() - 0.5) * 7 * k;
  }
  lamp.s += (Math.random() < 0.5 ? -1 : 1) * 1.5 * k;
  leaf.s += 2 * k;
  cam.sh = Math.max(cam.sh, k);
};
function objTick(dt) {
  for (const n in obj) {
    const o = obj[n];
    if (!o.v && !o.y && Math.abs(o.r) < 0.002) {
      o.r = 0;
      continue;
    }
    o.v += 1500 * dt;
    o.y += o.v * dt;
    o.r += o.w * dt;
    if (o.y >= 0) {
      o.y = 0;
      if (o.v > 70) {
        o.v *= -0.34;
        o.w *= -0.5;
        o.land && o.land();
      } else {
        o.v = 0;
        o.w = 0;
      }
    }
    o.r *= o.y === 0 ? Math.exp(-dt * 16) : 1;
  }
}
function drawCounterTop() {
  let g = c.createLinearGradient(0, BACK, 0, CY);
  g.addColorStop(0, '#5B8A90');
  g.addColorStop(1, '#3A6670');
  c.fillStyle = g;
  c.fillRect(-60, BACK, W + 120, CY - BACK + 2);
  c.fillStyle = '#8FB3B3';
  c.fillRect(-60, BACK, W + 120, 2);
}
const half = () => Math.min(W / 2, 430);
function drawObjects() {
  const Y = CY - 9,
    at = (o, x, f) => {
      c.save();
      c.fillStyle = '#0A1F2538';
      c.beginPath();
      c.ellipse(x, Y + 2, 24 * clamp(1 + o.y / 120, 0.4, 1), 5, 0, 0, TAU);
      c.fill();
      c.translate(x, Y + o.y);
      c.rotate(o.r);
      f();
      c.restore();
    };
  at(obj.mug, W / 2 - half() + 34, () => {
    c.strokeStyle = '#C4922F';
    c.lineWidth = 4.5;
    c.beginPath();
    c.arc(-13, -14, 7, Math.PI * 0.5, Math.PI * 1.5);
    c.stroke();
    c.fillStyle = '#E3B95B';
    rr(c, -13, -28, 27, 29, 5);
    c.fill();
    c.fillStyle = '#C4922F';
    rr(c, 5, -28, 9, 29, 4);
    c.fill();
    c.fillStyle = '#17323A';
    c.fillRect(-13, -18, 27, 5);
    c.strokeStyle = '#FFFFFF70';
    c.lineWidth = 2.4;
    c.lineCap = 'round';
    for (const i of [0, 1]) {
      c.beginPath();
      for (let k = 0; k <= 10; k++) {
        const y = -32 - k * 2.6,
          x = (i ? 5 : -4) + Math.sin(clockT * 2.4 + k * 0.6 + i * 2) * (1 + k * 0.28);
        k ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.globalAlpha = 0.55;
      c.stroke();
    }
    c.globalAlpha = 1;
  });
  at(obj.stamp, W / 2 - half() + 82, () => {
    c.fillStyle = '#7B3F2A';
    rr(c, -5.5, -32, 11, 20, 4);
    c.fill();
    c.beginPath();
    c.arc(0, -34, 8.5, 0, TAU);
    c.fill();
    c.fillStyle = '#9A5447';
    c.beginPath();
    c.arc(-2.5, -36.5, 3, 0, TAU);
    c.fill();
    c.fillStyle = '#17323A';
    rr(c, -15, -13, 30, 11, 3);
    c.fill();
    c.fillStyle = '#B5382B';
    c.fillRect(-13, -3, 26, 3.5);
  });
  if (W > 820) at(obj.pot, W / 2 + half() + 70, () => plant(0.42));
  at(obj.plate, W / 2 + half() - 62, () => {
    const w = clamp(plateName.length * 8.5 + 30, 84, 132);
    c.translate(-(w - 84) / 2 + 6, 0);
    c.fillStyle = '#8A6419';
    c.fill(P2(`M${-w / 2 - 4} 1L${-w / 2 + 5} -35H${w / 2 - 5}L${w / 2 + 4} 1z`));
    const g = c.createLinearGradient(-w / 2, -34, w / 2, 0);
    g.addColorStop(0, '#F0D080');
    g.addColorStop(0.45, '#D9A93F');
    g.addColorStop(1, '#B9862A');
    c.fillStyle = g;
    c.fill(P2(`M${-w / 2} -2L${-w / 2 + 7} -33H${w / 2 - 7}L${w / 2} -2z`));
    c.fillStyle = '#17323A';
    c.textAlign = 'center';
    c.direction = 'rtl';
    c.font = '700 15px ' + AR;
    c.fillText(plateName || '...', 0, -15);
    c.font = '600 9.500px ' + AR;
    c.fillText(tl('شباك 3', 'Window 3'), 0, -5);
    if (plateGlow > 0) {
      c.globalAlpha = plateGlow;
      c.fillStyle = '#FFFFFF';
      c.save();
      c.beginPath();
      c.rect(-w / 2, -34, w, 34);
      c.clip();
      c.beginPath();
      const u = lerp(w, -w, plateGlow);
      c.moveTo(u, -36);
      c.lineTo(u + 18, -36);
      c.lineTo(u + 4, 2);
      c.lineTo(u - 14, 2);
      c.fill();
      c.restore();
    }
  });
}
function drawFront() {
  let g = c.createLinearGradient(0, CY, 0, H);
  g.addColorStop(0, '#22464F');
  g.addColorStop(1, '#142D34');
  c.fillStyle = g;
  c.fillRect(-60, CY, W + 120, H - CY + 60);
  c.fillStyle = '#C4922F';
  c.fillRect(-60, CY - 1, W + 120, 5);
  c.fillStyle = '#F0D080';
  c.fillRect(-60, CY - 1, W + 120, 1.5);
  c.fillStyle = '#0A1F2550';
  c.fillRect(-60, CY + 4, W + 120, 4);
}
/* منحنى التوتر على حافة الشباك: كل فعل يترك علامته */
const DOT = { feel: '#E3B95B', ask: '#7CC0D4', bad: '#F0705F', ok: '#7FD1A8', hold: '#9FD0C4' };
function drawPulse(p, win = 26) {
  const w = Math.min(W - 24, 640),
    x0 = W / 2 - w / 2,
    y0 = CY + 13,
    h = 34;
  c.save();
  c.fillStyle = '#0B1F25';
  rr(c, x0, y0, w, h, 8);
  c.fill();
  c.clip();
  const Y = (v) => y0 + h - 4 - (v / 100) * (h - 8);
  c.fillStyle = '#B5382B40';
  c.fillRect(x0, y0, w, Y(HOT) - y0);
  c.strokeStyle = '#F0705F88';
  c.lineWidth = 1.2;
  c.setLineDash([4, 4]);
  c.beginPath();
  c.moveTo(x0, Y(HOT));
  c.lineTo(x0 + w, Y(HOT));
  c.stroke();
  c.setLineDash([]);
  if (p && p.tr.length) {
    const t0 = Math.max(0, p.seen - win * 0.9),
      X = (t) => (LG ? x0 + 8 + ((t - t0) / win) * (w - 16) : x0 + w - 8 - ((t - t0) / win) * (w - 16)),
      g = c.createLinearGradient(0, y0, 0, y0 + h);
    g.addColorStop(0, '#FF6B57');
    g.addColorStop(0.34, '#F0B95B');
    g.addColorStop(0.62, '#8FD6A8');
    g.addColorStop(1, '#6FC59A');
    c.beginPath();
    let f = 1;
    for (const q of p.tr)
      if (q[0] >= t0) {
        f ? c.moveTo(X(q[0]), Y(q[1])) : c.lineTo(X(q[0]), Y(q[1]));
        f = 0;
      }
    const hx = X(p.seen),
      hy = Y(p.heat);
    c.lineTo(hx, hy);
    c.strokeStyle = g;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.globalAlpha = 0.25;
    c.lineWidth = 8;
    c.stroke();
    c.globalAlpha = 1;
    c.lineWidth = 2.8;
    c.stroke();
    for (const e of p.ev)
      if (e.t >= t0) {
        c.fillStyle = DOT[e.k];
        c.strokeStyle = '#0B1F25';
        c.lineWidth = 2;
        c.beginPath();
        c.arc(X(e.t), Y(e.h), 5, 0, TAU);
        c.fill();
        c.stroke();
      }
    const u = (Math.sin(clockT * (p.heat >= HOT ? 16 : 6)) + 1) / 2;
    c.fillStyle = p.heat >= HOT ? '#FF6B57' : p.heat >= 40 ? '#F0B95B' : '#8FD6A8';
    c.globalAlpha = 0.3;
    c.beginPath();
    c.arc(hx, hy, 5 + u * 7, 0, TAU);
    c.fill();
    c.globalAlpha = 1;
    c.beginPath();
    c.arc(hx, hy, 3.8, 0, TAU);
    c.fill();
  }
  c.restore();
}

/* ========== باب الشباك المعدني ========== */
const shut = { y: 1, t: 1, v: 0, w: [], sign: sp(0, 30, 2), flip: 0, rattle: 0 },
  SL = 25;
function paintShutter() {
  shutCv = mk(W + 40, CY);
  const g = shutCv.getContext('2d');
  g.scale(D, D);
  for (let y = 0; y < CY; y += SL) {
    const k = g.createLinearGradient(0, y, 0, y + SL);
    k.addColorStop(0, '#88A29E');
    k.addColorStop(0.22, '#6F8B87');
    k.addColorStop(0.8, '#5B7673');
    k.addColorStop(1, '#3B5552');
    g.fillStyle = k;
    g.fillRect(0, y, W + 40, SL);
  }
  const cx = W / 2 + 20,
    fs = Math.min(W * 0.46, CY * 0.4, 250),
    y = CY * 0.55,
    tc = mk(W + 40, CY),
    t = tc.getContext('2d');
  t.scale(D, D);
  t.textAlign = 'center';
  t.direction = LG ? 'ltr' : 'rtl';
  t.fillStyle = '#F3F0E9';
  if (LG) {
    const q = Math.min(W * 0.27, CY * 0.25, 190);
    t.font = `400 ${q}px Lalezar,${AR}`;
    t.fillText('THE', cx, y - q * 0.86);
    t.fillText('QUEUE', cx, y + q * 0.06);
  } else {
    t.font = `400 ${fs}px Lalezar,${AR}`;
    t.fillText('الدور', cx, y);
  }
  t.globalCompositeOperation = 'source-atop';
  for (let q = 0; q < CY; q += SL) {
    const k = t.createLinearGradient(0, q, 0, q + SL);
    k.addColorStop(0, '#FFFDF6');
    k.addColorStop(0.7, '#E9E8E0');
    k.addColorStop(1, '#A3B1AE');
    t.fillStyle = k;
    t.fillRect(0, q, W + 40, SL);
  }
  g.globalAlpha = 0.95;
  g.drawImage(tc, 0, 0, W + 40, CY);
  g.globalAlpha = 1;
  let s = 11;
  const rn = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) {
    g.globalAlpha = 0.1 + rn() * 0.22;
    g.fillStyle = rn() < 0.5 ? '#3B5552' : '#A9BDB6';
    g.fillRect(rn() * (W + 40), rn() * CY, 8 + rn() * 44, 1 + rn() * 1.6);
  }
  g.globalAlpha = 1;
  g.fillStyle = '#2B4043';
  g.fillRect(0, 0, 12, CY);
  g.fillRect(W + 28, 0, 12, CY);
}
const knock = (x, y, a = 1) => {
  shut.w.push({ x, y, t: 0, a });
  shut.sign.s += (Math.random() - 0.5) * 5 * a;
  cam.sh = Math.max(cam.sh, 0.16 * a);
};
function shutTick(dt) {
  const d = shut.t - shut.y;
  if (Math.abs(d) > 0.002) {
    shut.v += ((d > 0 ? 5.5 : -3.4) - shut.v) * Math.min(1, dt * (d > 0 ? 5 : 3));
    shut.y += shut.v * dt;
    if ((d > 0 && shut.y >= shut.t) || (d < 0 && shut.y <= shut.t)) {
      shut.y = shut.t;
      shut.v = 0;
      if (d > 0) {
        knock(W / 2, CY - 40, 1.6);
        jolt(0.5);
        shut.onDown && shut.onDown();
      }
    }
    shut.rattle = 1;
  } else {
    shut.y = shut.t;
    shut.rattle *= Math.exp(-dt * 8);
  }
  for (const w of shut.w) w.t += dt;
  shut.w = shut.w.filter((w) => w.t < 1.1);
  spring(shut.sign, dt);
}
function drawShutter() {
  if (shut.y <= 0) return;
  const bot = lerp(-40, CY - (shut.gap || 0) + 2, shut.y),
    off = bot - CY,
    jx = shut.rattle > 0.1 ? (Math.random() - 0.5) * 2.4 * shut.rattle : 0;
  c.save();
  c.beginPath();
  c.rect(-60, -60, W + 120, bot + 60);
  c.clip();
  if (!shut.w.length) c.drawImage(shutCv, -20 + jx, off, W + 40, CY);
  else {
    const cw = 26;
    for (let r = 0; r * SL < CY; r++)
      for (let k = 0; k * cw < W + 40; k++) {
        const sx = k * cw,
          sy = r * SL;
        let dy = 0,
          sh = 0;
        for (const w of shut.w) {
          const d = Math.hypot(sx + cw / 2 - 20 - w.x, sy + off + SL / 2 - w.y),
            a = w.a * Math.exp(-w.t * 4.6 - d * 0.006) * Math.cos(w.t * 46 - d * 0.05);
          dy += a * 4.5;
          sh += a;
        }
        const ww = Math.min(cw, W + 40 - sx),
          hh = Math.min(SL, CY - sy);
        if (ww <= 0 || hh <= 0) continue;
        c.drawImage(shutCv, sx * D, sy * D, ww * D, hh * D, sx - 20 + jx, sy + off + dy, ww + 0.6, hh + 0.8);
        if (Math.abs(sh) > 0.05) {
          c.fillStyle = sh > 0 ? '#FFFFFF' : '#0A1F25';
          c.globalAlpha = Math.min(0.22, Math.abs(sh) * 0.16);
          c.fillRect(sx - 20 + jx, sy + off + dy, ww + 0.6, hh + 0.8);
          c.globalAlpha = 1;
        }
      }
  }
  c.restore();
  c.fillStyle = '#22383B';
  c.fillRect(-60, bot - 13, W + 120, 13);
  c.fillStyle = '#4F6B69';
  c.fillRect(-60, bot - 13, W + 120, 3);
  c.fillStyle = '#C4922F';
  rr(c, W / 2 - 34, bot - 11, 68, 7, 3);
  c.fill();
  c.fillStyle = '#0A1F2540';
  c.fillRect(-60, bot, W + 120, 8);
  /* لافتة معلقة */
  if (shut.y > 0.3) {
    const y = CY * 0.7 + off;
    c.save();
    c.translate(W / 2, y);
    c.rotate(shut.sign.v * 0.12);
    c.strokeStyle = '#22383B';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, -26);
    c.lineTo(-44, 2);
    c.moveTo(0, -26);
    c.lineTo(44, 2);
    c.stroke();
    c.fillStyle = '#22383B';
    c.beginPath();
    c.arc(0, -27, 4.5, 0, TAU);
    c.fill();
    const k = Math.cos(shut.flip * Math.PI);
    c.scale(1, Math.max(0.05, Math.abs(k)));
    const op = k < 0;
    c.fillStyle = '#0A1F2540';
    rr(c, -61, 5, 128, 46, 7);
    c.fill();
    c.fillStyle = op ? '#2F7D5B' : '#B5382B';
    rr(c, -64, 0, 128, 46, 7);
    c.fill();
    c.strokeStyle = '#F3F0E9';
    c.lineWidth = 2;
    rr(c, -59, 5, 118, 36, 4);
    c.stroke();
    c.fillStyle = '#F3F0E9';
    c.font = '700 23px ' + AR;
    c.textAlign = 'center';
    c.direction = 'rtl';
    c.fillText(op ? tl('مفتوح', 'OPEN') : tl('مغلق', 'CLOSED'), 0, 31);
    c.restore();
  }
}
/* أصابع تنقر على الشباك من تحت الباب المغلق */
const DRUM = [
  ['munir', 0.24, 0],
  ['umsara', 0.52, 1.7],
  ['rami', 0.8, 3.1],
];
function drawDrum() {
  if (!shut.gap) return;
  const y0 = CY - shut.gap;
  let g = c.createLinearGradient(0, y0, 0, BACK + 6);
  g.addColorStop(0, '#081519');
  g.addColorStop(1, '#1B3A42');
  c.fillStyle = g;
  c.fillRect(-60, y0 - 4, W + 120, BACK - y0 + 8);
  drawCounterTop();
  const w = Math.min(W, 560);
  for (const [id, x, o] of DRUM) {
    const L = LOOK[id],
      T = TONE[L.s],
      t = clockT + o,
      X = W / 2 + (x - 0.5) * w,
      b = t % 2.6 < 1.5 ? Math.abs(Math.sin(t * 9.5)) : 0;
    for (const m of [-1, 1]) {
      const up = m < 0 ? b * 7 : Math.abs(Math.sin(t * 9.5 + 1.4)) * (t % 2.6 < 1.5 ? 7 : 0),
        x1 = X + m * 25;
      c.fillStyle = L.c[0];
      limb(c, x1 - m * 4, y0 - 10, x1, CY - 26 - up, 14, 13);
      c.fill();
      c.save();
      c.translate(x1, CY - 17 - up);
      c.scale(1.15, 1.15);
      flatHand(c, T, m);
      c.restore();
    }
  }
}

/* ========== المؤثرات ========== */
let FXS = [];
const fx = (o) => {
  o.t = 0;
  o.l = o.l || 0.8;
  FXS.push(o);
  if (FXS.length > 260) FXS.shift();
};
const puff = (x, y, vx = 0, vy = -40, r = 9, col = '#FFFFFF', l = 0.9) => fx({ k: 'puff', x, y, vx, vy, r, col, l });
const sparks = (x, y, n, col, v = 260, r = 5) => {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU,
      s = v * (0.4 + Math.random() * 0.8);
    fx({
      k: 'star',
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 90,
      g: 520,
      r: r * (0.7 + Math.random() * 0.8),
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 12,
      col: Array.isArray(col) ? col[i % col.length] : col,
      l: 0.7 + Math.random() * 0.5,
    });
  }
};
const ringFx = (x, y, R, col, l = 0.7, w = 5) => fx({ k: 'ring', x, y, r: R, col, l, w });
const crack = (x, y) => {
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI + (i * Math.PI) / 8;
    fx({ k: 'crack', x, y, a, r: 26 + Math.random() * 30, l: 0.32, col: '#FFF4DC' });
  }
  for (let i = 0; i < 8; i++)
    puff(x + (Math.random() - 0.5) * 60, y, (Math.random() - 0.5) * 150, -20 - Math.random() * 60, 7, '#D9E4E0', 0.5);
};
const emote = (b, txt, col = '#17323A') => fx({ k: 'emote', b, txt, col, l: 1.25 });
const flyStar = (x, y, tx, ty, dl = 0, cb) =>
  fx({
    k: 'fly',
    x,
    y,
    tx,
    ty,
    l: 0.75,
    dl,
    cb,
    cx: lerp(x, tx, 0.5) + (Math.random() - 0.5) * 160,
    cy: Math.min(y, ty) + Math.abs(y - ty) * 0.15 - 30,
  });
const STAR = (c, r) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r * 0.46 : r;
    c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  c.closePath();
};
function fxTick(dt) {
  for (const o of FXS) {
    if (o.dl > 0) {
      o.dl -= dt;
      continue;
    }
    o.t += dt;
    if (o.vx || o.vy) {
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      o.vy += (o.g || 0) * dt;
      if (o.k === 'puff') {
        o.vx *= Math.exp(-dt * 2);
        o.vy *= Math.exp(-dt * 1.2);
      }
    }
    if (o.rot !== undefined) o.rot += o.vr * dt;
    if (o.k === 'fly' && o.t >= o.l && o.cb) {
      o.cb();
      o.cb = null;
    }
  }
  FXS = FXS.filter((o) => o.t < o.l);
}
function drawFx() {
  for (const o of FXS) {
    if (o.dl > 0) continue;
    const u = o.t / o.l;
    c.save();
    if (o.k === 'puff') {
      c.globalAlpha = (1 - u) * 0.62;
      c.fillStyle = o.col;
      c.beginPath();
      c.arc(o.x, o.y, o.r * (0.6 + u * 1.5), 0, TAU);
      c.fill();
    }
    if (o.k === 'star') {
      c.globalAlpha = 1 - u * u;
      c.translate(o.x, o.y);
      c.rotate(o.rot);
      c.fillStyle = o.col;
      STAR(c, o.r * (1 - u * 0.4));
      c.fill();
    }
    if (o.k === 'ring') {
      const e = 1 - Math.pow(1 - u, 3);
      c.globalAlpha = (1 - u) * 0.9;
      c.strokeStyle = o.col;
      c.lineWidth = o.w * (1 - u) + 0.6;
      c.beginPath();
      c.ellipse(o.x, o.y, o.r * e, o.r * e * (o.fl || 1), 0, 0, TAU);
      c.stroke();
    }
    if (o.k === 'crack') {
      const e = 1 - Math.pow(1 - u, 2);
      c.globalAlpha = 1 - u;
      c.strokeStyle = o.col;
      c.lineWidth = 4 * (1 - u) + 1;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(o.x + Math.cos(o.a) * (14 + o.r * e * 0.6), o.y + Math.sin(o.a) * (8 + o.r * e * 0.6));
      c.lineTo(o.x + Math.cos(o.a) * (18 + o.r * e * 1.5), o.y + Math.sin(o.a) * (10 + o.r * e * 1.5));
      c.stroke();
    }
    if (o.k === 'emote') {
      const s = per(o.b.z),
        X = px(o.b.x, o.b.z) + 66 * s,
        Y = Yh - (62 + (o.b.L.tall || 0)) * s - u * 12,
        e = u < 0.16 ? (u / 0.16) * 1.2 : u < 0.26 ? 1.2 - (u - 0.16) * 2 : 1;
      c.globalAlpha = u > 0.8 ? (1 - u) * 5 : 1;
      c.translate(X, Y);
      c.scale(e, e);
      c.fillStyle = '#FFFFFF';
      c.beginPath();
      c.arc(0, 0, 15, 0, TAU);
      c.moveTo(-12, 6);
      c.lineTo(-17, 18);
      c.lineTo(-3, 13);
      c.fill();
      c.fillStyle = o.col;
      c.font = '700 19px ' + AR;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(o.txt, 0, 1.5);
    }
    if (o.k === 'fly') {
      const e = u * u * (3 - 2 * u),
        k = 1 - e,
        X = k * k * o.x + 2 * k * e * o.cx + e * e * o.tx,
        Y = k * k * o.y + 2 * k * e * o.cy + e * e * o.ty;
      c.translate(X, Y);
      c.rotate(u * 7);
      c.fillStyle = '#F0C869';
      STAR(c, lerp(17, 10, e));
      c.fill();
      c.strokeStyle = '#A87A1F';
      c.lineWidth = 1.5;
      c.stroke();
    }
    c.restore();
  }
}
/* فقاعة الكلام: هادئة مستديرة، وغاضبة مسننة تهتز */
let jag = [],
  jagT = 0;
const jagTick = (dt) => {
  jagT -= dt;
  if (jagT <= 0) {
    jagT = 0.09;
    jag = Array.from({ length: 90 }, () => Math.random());
  }
};
function drawBubble(b) {
  if (!b || b.s.v < 0.03) return;
  const { x, y, w, h } = b.r,
    k = b.s.v;
  c.save();
  c.translate(b.tx, b.ty);
  c.scale(k, k);
  c.translate(-b.tx, -b.ty);
  const hot = clamp((b.heat - 62) / 38, 0, 1),
    me = b.me;
  c.fillStyle = '#0A1F2530';
  const shape = (o) => {
    c.beginPath();
    if (hot > 0.05) {
      const n = Math.round((w + h) / 15) * 2,
        P = 2 * (w + h);
      for (let i = 0; i < n; i++) {
        let d = (i / n) * P,
          X,
          Y,
          nx = 0,
          ny = 0;
        if (d < w) {
          X = x + d;
          Y = y;
          ny = -1;
        } else if (d < w + h) {
          X = x + w;
          Y = y + d - w;
          nx = 1;
        } else if (d < 2 * w + h) {
          X = x + w - (d - w - h);
          Y = y + h;
          ny = 1;
        } else {
          X = x;
          Y = y + h - (d - 2 * w - h);
          nx = -1;
        }
        const a = i % 2 ? (4 + 9 * hot) * (0.55 + 0.75 * (jag[i % 90] || 0.5)) : -2;
        X += nx * a;
        Y += ny * a + o;
        i ? c.lineTo(X, Y) : c.moveTo(X, Y);
      }
      c.closePath();
    } else c.roundRect(x, y + o, w, h, 18);
  };
  const tail = (o) => {
    const bx = clamp(b.tx, x + 34, x + w - 34),
      by = me ? y + h - 3 : y + h - 3;
    c.beginPath();
    c.moveTo(bx - 13, by + o);
    c.quadraticCurveTo(bx - 2, by + 10 + o, lerp(bx, b.tx, 0.8), lerp(by, b.ty, 0.72) + o);
    c.quadraticCurveTo(bx + 10, by + 8 + o, bx + 15, by + o);
    c.closePath();
  };
  shape(4);
  c.fill();
  c.fillStyle = me ? '#E3B95B' : '#FFFDF7';
  tail(0);
  c.fill();
  shape(0);
  c.fill();
  if (hot > 0.05) {
    c.strokeStyle = '#B5382B';
    c.lineWidth = 2.2;
    shape(0);
    c.stroke();
  }
  c.restore();
}
/* قوس الصبر فوق رأس من ينتظر */
function drawGauge(b, h) {
  const s = per(b.z),
    X = px(b.x, b.z),
    Y = Yh - (98 + (b.L.tall || 0)) * s,
    col = h < 40 ? '#8FD6A8' : h < HOT ? '#F0B95B' : '#FF6B57',
    p = h >= HOT ? 1 + Math.sin(clockT * 13) * 0.09 : 1;
  c.save();
  c.translate(X, Y);
  c.scale(p, p);
  c.fillStyle = '#0B1F25';
  c.beginPath();
  c.arc(0, 0, 13.5, 0, TAU);
  c.fill();
  c.lineWidth = 5;
  c.strokeStyle = '#33525A';
  c.beginPath();
  c.arc(0, 0, 8.5, 0, TAU);
  c.stroke();
  c.strokeStyle = col;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(0, 0, 8.5, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(h / 100, 0.02, 1));
  c.stroke();
  c.restore();
}

/* آخر اللعبة: الاسم يتعلق في إطار موظف الشهر */
let champ = 0;
const cs = sp(0, 190, 11);
function drawChamp(ox, Sw, lit) {
  c.save();
  c.translate(W / 2 + ox + 465 * Sw, Yh - 92 * Sw);
  if (lit) {
    c.save();
    c.scale(Sw, Sw);
    const g = c.createRadialGradient(0, -10, 20, 0, -10, 230);
    g.addColorStop(0, '#FFE9A8AA');
    g.addColorStop(1, '#FFE9A800');
    c.fillStyle = g;
    c.fillRect(-240, -250, 480, 480);
    c.fillStyle = '#E3B95B';
    c.fillRect(-62, -99, 124, 176);
    c.fillStyle = '#FFFDF6';
    c.fillRect(-53, -90, 106, 158);
    c.fillStyle = '#17323A';
    champT(c, 0, -65);
    c.restore();
  }
  c.scale(Sw * cs.v, Sw * cs.v);
  c.fillStyle = '#C4922F';
  STAR(c, 30);
  c.fill();
  c.fillStyle = '#17323A';
  c.font = `700 ${Math.min(24, (150 / Math.max(4, plateName.length)) * 1.25)}px ` + AR;
  c.textAlign = 'center';
  c.direction = 'rtl';
  c.fillText(plateName, 0, 56);
  c.restore();
}

function resize() {
  W = innerWidth;
  H = innerHeight;
  D = Math.min(2, devicePixelRatio || 1);
  const land = W > H * 1.15;
  UIH = land ? clamp(H * 0.33, 168, 236) : clamp(H * 0.33, 214, 268);
  CY = Math.round(H - UIH);
  const top = 54 + (land ? 58 : 92);
  S0 = clamp((CY - top) / (219 + 64), 0.5, 1.9);
  Yh = CY - 219 * S0;
  BACK = CY - 24 * Math.max(0.8, Math.min(S0, 1.3));
  cv.width = W * D;
  cv.height = H * D;
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  document.documentElement.style.setProperty('--ui', UIH + 'px');
  paintWall();
  paintOut();
  paintShutter();
}
