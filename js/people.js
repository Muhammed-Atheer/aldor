/* أشكال الناس: الشعر والملابس والمكملات */
/* ========== مكتبة الأشكال: كل شخص تركيبة من شعر وملابس ومكملات ونسب ========== */
TONE.push(['#F1CFB2', '#D9AC8C', '#AE7A5C'], ['#8E5C3E', '#6F452E', '#4B2B1B']);
const NOSES = {
  1: P2('M118 80c0 10-5 17-7 22 3 4 14 4 17 0'),
  2: P2('M119.500 88c0 6-2 9-3 12 2 3 8 3 10 .5'),
  3: P2('M117 80c1 8-6 16-7 21 2 4 9 3 12 2'),
};
const BRD = {
  goat: P2('M104 111c0 18 7 28 16 29 9-1 16-11 16-29-4 5-9 7-16 7s-12-2-16-7z'),
  long: P2('M90 88c-1 38 10 70 30 74 20-4 31-36 30-74-4 14-10 20-18 20-8-3-16-3-24 0-8 0-14-6-18-20z'),
  jaw: P2('M91 82c-1 36 11 56 29 57 18-1 30-21 29-57-2 12-4 20-7 25-3 12-12 19-22 19s-19-7-22-19c-3-5-5-13-7-25z'),
};
const MS = {
  thin: 'M106 110c4-5 10-5 14-2 4-3 10-3 14 2-5 1-9 1-14-1-5 2-9 2-14 1z',
  thick: 'M102 112c4-9 14-9 18-4 4-5 14-5 18 4-6 3-12 3-18 0-6 3-12 3-18 0z',
  walrus: 'M99 115c3-12 15-13 21-7 6-6 18-5 21 7-6 4-15 4-21 0-6 4-15 4-21 0z',
};
const dots = (a) => a.map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`).join(''),
  ring = (x, y, rx, ry, a, b, n, r) =>
    dots(
      Array.from({ length: n }, (_, i) => {
        const t = rad(a + ((b - a) * i) / (n - 1));
        return [+(x + Math.cos(t) * rx).toFixed(1), +(y + Math.sin(t) * ry).toFixed(1), r];
      }),
    );

/* الشعر: a اللون، h اللمعة */
const HAIR = {
  buzz: (a) => ({ back: [], front: [['M89 80c-4-32 11-46 31-46s35 14 31 46c-2-10-5-16-9-20-13-6-31-6-44 0-4 4-7 10-9 20z', a, 4]] }),
  crew: (a, h) => ({
    back: [],
    front: [
      ['M89 82c-5-30 6-44 12-46 12-6 28-6 38 1 9 6 16 18 12 45-2-11-4-17-8-21-6-5-12-6-22-6s-18 2-23 7c-4 4-7 10-9 20z', a, 4],
      ['M103 45c10-6 24-6 34 0-11-1-23-1-34 0z', h, 5],
    ],
  }),
  part: (a, h) => ({
    back: [],
    front: [
      ['M88 82c-6-36 10-51 33-51 24 0 36 17 31 51-2-11-5-18-9-23-16 3-29-1-39-9-3 9-10 13-16 32z', a, 4],
      ['M104 41c8 8 22 12 37 11-14 5-30 1-37-11z', h, 5],
    ],
  }),
  slick: (a, h) => ({
    back: [],
    front: [
      ['M88 82c-5-37 10-51 32-51s37 14 32 51c-3-13-6-21-10-26-5-6-13-9-22-9s-17 3-22 9c-4 5-7 13-10 26z', a, 4],
      ['M101 53c3-9 9-14 17-15M112 47c4-6 10-8 16-8M126 47c4-4 8-5 13-3', h, 5, 0, 0, 2.2],
    ],
  }),
  messy: (a, h) => ({
    back: [],
    front: [
      [
        'M87 85c-8-32 4-47 14-51-2 4-1 6 1 7 4-8 12-13 21-13-3 3-4 6-2 8 8-6 20-5 26 6-4 0-5 2-4 4 9 7 13 21 8 39-3-9-6-14-10-19-4 2-9 1-12-3-5 5-13 7-20 5-4 3-8 5-12 4-5 5-8 6-10 13z',
        a,
        4,
      ],
      ['M108 44c6-6 14-7 22-3-8 0-15 1-22 3z', h, 5],
    ],
  }),
  curl: (a, h) => ({
    back: [],
    front: [
      ['M89 80c-4-32 11-46 31-46s35 14 31 46c-2-10-5-16-9-20-13-6-31-6-44 0-4 4-7 10-9 20z', a, 4],
      [ring(120, 60, 31, 25, 176, 364, 10, 8.5) + ring(120, 50, 20, 12, 190, 350, 5, 9), a, 4],
      [ring(120, 47, 20, 12, 205, 335, 4, 3.8), h, 5],
    ],
  }),
  fade: (a, h) => ({
    back: [],
    front: [
      ['M90 86c-3-14-2-24 2-32l8 3c-5 9-6 18-10 29zM150 86c3-14 2-24-2-32l-8 3c5 9 6 18 10 29z', a + 'B8', 4],
      [
        ring(120, 52, 25, 14, 180, 360, 7, 11) +
          dots([
            [110, 42, 12],
            [130, 42, 12],
            [120, 37, 12],
            [120, 52, 13],
          ]),
        a,
        4,
      ],
      [
        dots([
          [108, 38, 4],
          [121, 31, 4],
          [133, 38, 4],
        ]),
        h,
        5,
      ],
    ],
  }),
  thin: (a) => ({
    back: [],
    front: [
      ['M89 88c-5-17-2-34 8-44-2 13-3 28-3 44zM151 88c5-17 2-34-8-44 2 13 3 28 3 44z', a, 4],
      ['M97 47c8-13 38-13 46 0-14-6-32-6-46 0z', a, 4],
    ],
  }),
  bob: (a, h) => ({
    back: [['M79 78c-2-39 16-57 41-57s43 18 41 57c0 22 2 34 5 47-8 9-21 9-28 3h-36c-7 6-20 6-28-3 3-13 5-25 5-47z', a, -4]],
    front: [
      ['M87 86c-4-36 11-52 34-52s36 16 32 52c-3-11-6-18-10-23-16 4-33 2-43-5-5 7-10 16-13 28z', a, 4],
      ['M102 45c10 7 26 9 38 6-12 6-29 4-38-6z', h, 5],
    ],
  }),
  bun: (a, h) => ({
    back: [
      [dots([[120, 21, 16]]), a, -5],
      ['M85 80c-3-36 14-49 35-49s38 13 35 49l-9 14H94z', a, -3],
    ],
    front: [
      ['M88 84c-4-36 11-49 32-49s36 13 32 49c-4-17-14-29-32-35-18 6-28 18-32 35z', a, 4],
      ['M112 17c4-5 12-6 17-1-6-1-11-1-17 1z', h, -5],
    ],
  }),
  pony: (a, h) => ({
    back: [
      ['M146 44c30 2 38 36 28 80-3 14-12 25-19 27 6-32 3-64-14-86z', a, -9],
      ['M85 80c-3-36 14-49 35-49s38 13 35 49l-9 14H94z', a, -3],
    ],
    front: [
      ['M88 84c-5-36 11-50 33-50 23 0 36 14 31 50-3-14-9-24-17-29-12 5-26 4-36-1-6 7-8 17-11 30z', a, 4],
      ['M104 44c10 5 22 6 34 3-11 6-26 5-34-3z', h, 5],
    ],
  }),
  wave: (a, h) => ({
    back: [
      [
        'M81 74c0-36 16-53 39-53s41 17 39 53c2 30 15 44 10 70 7 20-2 33-11 37-6-7-14-5-18-11h-40c-4 6-12 4-18 11-9-4-18-17-11-37-5-26 8-40 10-70z',
        a,
        -5,
      ],
    ],
    front: [
      ['M87 88c-5-37 10-53 33-53s38 16 33 53c-4-19-15-33-31-39-15 6-29 20-35 39z', a, 4],
      ['M98 50c6-7 12-10 20-11-7 5-13 10-20 11z', h, 5],
    ],
  }),
  big: (a, h) => ({
    back: [
      [ring(120, 76, 45, 46, 140, 400, 15, 17), a, -4],
      ['M76 50h88v68H76z', a, -4],
      [
        dots([
          [80, 112, 14],
          [160, 112, 14],
          [94, 116, 12],
          [146, 116, 12],
        ]),
        a,
        -4,
      ],
    ],
    front: [
      ['M89 80c-4-32 11-46 31-46s35 14 31 46c-2-10-5-16-9-20-13-6-31-6-44 0-4 4-7 10-9 20z', a, 4],
      [ring(120, 60, 32, 26, 176, 364, 10, 9), a, 4],
      [ring(120, 40, 24, 8, 200, 340, 5, 4), h, 5],
    ],
  }),
  sides: (a) => ({ back: [['M91 62c-7 8-8 24-4 36l8 4V64zM149 62c7 8 8 24 4 36l-8 4V64z', a, -3]], front: [] }),
};

/* الحجاب: لونه، ثم بطانته أو نقشته. والخمار أطول */
const scarf = (a, b, c, o = {}) => {
  const h = hijab(a, b, c);
  if (o.band) h.front.push(['M92.500 77c1-22 12-32 28.500-32s27 10 28 32', o.band, 3, 0, 0, 5]);
  if (o.pat) {
    h.top = [['pat', ...o.pat]];
    h.drape = [a, b, c, null, o.pat];
  }
  return h;
};
const khimar = (a, b, c) => {
  const h = hijab(a, b, c);
  h.drape = [a, b, c, P2('M80 132c16 28 64 29 80 0 25 12 38 44 42 92-56 38-108 38-164 0 4-48 17-80 42-92z')];
  return h;
};
const PATS = {
  dots(c, col) {
    c.fillStyle = col;
    for (let y = 14, i = 0; y < 250; y += 11, i++)
      for (let x = 50 + (i % 2) * 7; x < 196; x += 14) {
        c.beginPath();
        c.arc(x, y, 2.4, 0, TAU);
        c.fill();
      }
  },
  lines(c, col) {
    c.strokeStyle = col;
    c.lineWidth = 2.2;
    for (let i = -10; i < 22; i++) {
      c.beginPath();
      c.moveTo(40 + i * 13, 10);
      c.lineTo(100 + i * 13, 250);
      c.stroke();
    }
  },
  leaf(c, col) {
    c.fillStyle = col;
    for (let y = 16, i = 0; y < 250; y += 17, i++)
      for (let x = 48 + (i % 2) * 11; x < 198; x += 22) {
        c.beginPath();
        c.ellipse(x, y, 6, 2.6, 0.7, 0, TAU);
        c.ellipse(x + 5, y - 4, 5, 2.2, -0.7, 0, TAU);
        c.fill();
      }
  },
};

/* ما يوضع على الرأس */
const TOP = {
  pat(c, p, k, col) {
    c.save();
    c.clip(HJ[0], 'evenodd');
    PATS[k](c, col);
    c.restore();
  },
  turban(c, p, a, b) {
    c.fillStyle = a;
    c.fill(P2('M80 71c-6-33 13-51 41-51s46 18 39 51c-9-10-22-14-39-14s-32 4-41 14z'));
    c.strokeStyle = b;
    c.lineWidth = 2.6;
    c.lineCap = 'round';
    c.stroke(P2('M83 62c14-18 42-28 70-24M88 47c14-13 36-18 58-9M81 69c20-18 54-20 78-6M104 27c10-5 22-5 32 0'));
  },
  flatcap(c, p, a, b) {
    c.fillStyle = a;
    c.fill(P2('M83 66c-3-24 13-38 38-38 27 0 41 13 38 36-12-6-24-8-38-8s-26 3-38 10z'));
    c.fillStyle = b;
    c.fill(P2('M81 67c10-10 24-14 40-14 18 0 33 4 41 13-2 5-6 7-11 5-18-7-42-7-60 0-5 2-9 1-10-4z'));
    c.strokeStyle = b;
    c.lineWidth = 1.8;
    c.stroke(P2('M121 29v24M100 34c-4 6-6 12-6 20M142 34c4 6 6 12 6 18'));
  },
  cap(c, p, a, b, m) {
    c.fillStyle = a;
    c.fill(P2('M87 64c-1-23 13-34 33-34s34 11 33 34c-20-9-46-9-66 0z'));
    c.strokeStyle = b;
    c.lineWidth = 1.8;
    c.stroke(P2('M120 31v26M103 36c-4 6-6 12-6 24M137 36c4 6 6 12 6 24'));
    c.fillStyle = b;
    c.fill(P2('M83 65c20-11 54-11 74 0 4 8-2 12-8 10-19-7-39-7-58 0-6 2-12-2-8-10z'));
    c.fillStyle = m;
    c.beginPath();
    c.arc(120, 48, 6.5, 0, TAU);
    c.fill();
  },
  beanie(c, p, a, b) {
    c.fillStyle = a;
    c.fill(P2('M85 68c-3-32 13-45 35-45s38 13 35 45z'));
    c.strokeStyle = b;
    c.lineWidth = 2;
    c.stroke(P2('M104 30c-6 10-8 20-8 32M120 25v36M136 30c6 10 8 20 8 32'));
    c.fillStyle = b;
    c.fill(P2('M83 60q37-13 74 0l1 14q-38-13-76 0z'));
  },
  band(c, p, a) {
    c.strokeStyle = a;
    c.lineWidth = 8;
    c.lineCap = 'round';
    c.stroke(P2('M88 62q32-23 64 0'));
  },
  shades(c, p, a) {
    c.fillStyle = a;
    for (const x of [98, 122]) {
      rr(c, x, 38, 20, 14, 6);
      c.fill();
    }
    c.strokeStyle = a;
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(116, 43);
    c.lineTo(124, 43);
    c.moveTo(98, 43);
    c.lineTo(88, 50);
    c.moveTo(142, 43);
    c.lineTo(152, 50);
    c.stroke();
    c.fillStyle = '#FFFFFF38';
    for (const x of [101, 125]) {
      rr(c, x, 40.5, 8, 3.5, 1.7);
      c.fill();
    }
  },
  ear(c, p, a, r = 2.8) {
    for (const x of [90, 150]) {
      if (r > 3.5) {
        c.strokeStyle = a;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(x, 102, r, 0, TAU);
        c.stroke();
      } else {
        c.fillStyle = a;
        c.beginPath();
        c.arc(x, 99, r, 0, TAU);
        c.fill();
      }
    }
  },
};

/* الملابس: a القماش، b ظله، x اللون الثاني */
const BARE = { polo: 1, tshirt: 1, jersey: 1, scrubs: 1, overall: 1 };
const crew = (F, S, b, T) => {
  F(T[0], 'M103 156q17 28 34 0z');
  S(b, 3.6, 'M103 158q17 28 34 0');
};
const WEAR = {
  shirt(F, S, a, b, x, T, c, L) {
    if (L.plaid) {
      c.globalAlpha = 0.5;
      S(L.plaid, 5, 'M74 170v200M98 170v200M142 170v200M166 170v200M50 200h140M50 232h140M50 264h140M50 296h140M50 328h140');
      c.globalAlpha = 1;
    }
    F(T[0], 'M104 156l16 32 16-32z');
    S(b, 2.2, 'M120 186v180');
    F(
      b,
      'M124 206a2.200 2.200 0 1 0 .1 0zM124 234a2.200 2.200 0 1 0 .1 0zM124 262a2.200 2.200 0 1 0 .1 0zM124 290a2.200 2.200 0 1 0 .1 0z',
    );
    F(x, 'M104 154l-17 17 25 28 9-17zM136 154l17 17-25 28-9-17z');
    S(b, 1.7, 'M88 172l24 27 9-17M152 172l-24 27-9-17');
    if (L.pk) S(b, 2.2, 'M138 222h25v27h-25z');
  },
  tshirt(F, S, a, b, x, T, c, L) {
    if (L.pr === 'stripe') for (let y = 192; y < 366; y += 26) S(x, 9, `M48 ${y}q72 10 144 0`);
    if (L.pr === 'pad') {
      F(x, 'M101 238h38c9 0 14 9 15 22 0 9-3 13-8 13-6 0-8-10-14-10h-24c-6 0-8 10-14 10-5 0-8-4-8-13 1-13 6-22 15-22z');
      F(a, 'M103 245h5v5h5v5h-5v5h-5v-5h-5v-5h5zM130 246a3.200 3.200 0 1 0 .1 0zM138 253a3.200 3.200 0 1 0 .1 0z');
    }
    crew(F, S, b, T);
  },
  jersey(F, S, a, b, x, T, c, L) {
    F(x, 'M76 160h15v206H76zM112.500 160h15v206h-15zM149 160h15v206h-15z');
    F(T[0], 'M103 156l17 27 17-27z');
    S('#FFFDF7', 4.5, 'M102 156l18 29 18-29');
    F(a, 'M96 226h48v46H96z');
    c.fillStyle = '#FFFDF7';
    c.font = '700 52px Handjet,sans-serif';
    c.textAlign = 'center';
    c.direction = 'ltr';
    c.fillText(L.num || '10', 120, 266);
  },
  sweater(F, S, a, b, x, T, c, L) {
    F(x, 'M99 156l21 38 21-38z');
    F(T[0], 'M106 156l14 22 14-22z');
    if (L.tie) F(L.tie, 'M115 176h10l4 22-9 8-9-8z');
    S(x, 3.5, 'M104 156l16 24 16-24');
    S(b, 6, 'M98 158l22 42 22-42');
    c.globalAlpha = 0.45;
    S(b, 2, 'M62 236h116M62 262h116M62 288h116M62 314h116');
    c.globalAlpha = 1;
  },
  stripes(F, S, a, b, x, T) {
    for (let y = 200; y < 366; y += 21) S(x, 8, `M48 ${y}q72 11 144 0`);
    F(T[0], 'M97 156q23 36 46 0z');
    S(b, 3.6, 'M97 158q23 36 46 0');
  },
  jacket(F, S, a, b, x, T, c, L) {
    F(x, 'M100 156h40l3 210h-46z');
    F(T[0], 'M104 156q16 24 32 0z');
    S(b, 4, 'M100 164l-4 202M140 164l4 202');
    F(b, 'M104 154l-20 15 10 30 17-26zM136 154l20 15-10 30-17-26z');
    S(b, 2.8, 'M64 262l22-4M176 262l-22-4');
    if (L.st) {
      c.setLineDash([5, 4]);
      S(L.st, 1.6, 'M91 204l-1 158M149 204l1 158M62 218h26M152 218h26');
      c.setLineDash([]);
    }
  },
  puffer(F, S, a, b, x, T) {
    for (let y = 198; y < 366; y += 25) S(b, 3.6, `M48 ${y}q34 10 68 2M124 ${y + 2}q34 8 68-2`);
    S(x, 4, 'M120 182v184');
    F(b, 'M97 154q23 26 46 0l10 17q-33 29-66 0z');
    S(x, 2, 'M93 174q27 20 54 0');
  },
  overall(F, S, a, b, x, T, c, L) {
    crew(F, S, b, T);
    F(x, 'M90 218h60v42h38v108H52V260h38z');
    F(x, 'M83 158h13l5 62H89zM157 158h-13l-5 62h12z');
    F('#D8C9A3', 'M95 220a4.600 4.600 0 1 0 .1 0zM145 220a4.600 4.600 0 1 0 .1 0z');
    S(L.bs, 2.6, 'M104 238h32v24h-32zM120 280v88');
  },
  scrubs(F, S, a, b, x, T) {
    F(T[0], 'M102 156l18 36 18-36z');
    S(b, 5.5, 'M101 156l19 39 19-39');
    S(b, 2.4, 'M136 232h27v28h-27z');
    F('#FFFFFF', 'M143 222h4v16h-4z');
    F('#B5382B', 'M150 224h4v14h-4z');
  },
  lab(F, S, a, b, x, T, c, L) {
    F(x, 'M100 156h40l-12 100h-16z');
    F(T[0], 'M105 156l15 26 15-26z');
    F(L.tie || x, 'M115 180h10l5 52-10 14-10-14z');
    F(b, 'M104 154l-19 16 27 84 8-16zM136 154l19 16-27 84-8-16z');
    S(b, 2.6, 'M120 246v120');
    S(b, 2.4, 'M142 284h26v30h-26z');
    F('#3A7488', 'M144 226h4v18h-4z');
    F('#B5382B', 'M151 228h4v16h-4z');
  },
  blazer(F, S, a, b, x, T, c, L) {
    F(x, 'M99 156h42l-12 98h-18z');
    if (!L.drape) F(T[0], 'M103 156l17 34 17-34z');
    F(b, 'M104 154l-20 16 29 86 7-14zM136 154l20 16-29 86-7-14z');
    S(b, 2.8, 'M120 252v114M142 292h26M72 292h26');
    F('#F0D080', 'M124 268a3.800 3.800 0 1 0 .1 0z');
  },
  dress(F, S, a, b, x) {
    S(x, 3, 'M120 204v162M70 214q50 28 100 0');
    for (let y = 232; y < 366; y += 24) F(x, `M120 ${y - 8}l7 8-7 8-7-8z`);
  },
  galabeya(F, S, a, b, x, T) {
    F(T[0], 'M103 156q17 52 34 0z');
    S(x, 3.6, 'M103 158q17 52 34 0');
    S(x, 2.6, 'M120 198v42');
    S(b, 2.6, 'M86 226c5 50 3 96-2 140M154 226c-5 50-3 96 2 140');
  },
  susp(F, S, a, b, x, T, c, L) {
    WEAR.shirt(F, S, a, b, a, T, c, {});
    S(L.su, 9, 'M90 158l9 208M150 158l-9 208');
    F('#D8C9A3', 'M92 262h11v7H92zM137 262h11v7h-11z');
    F(L.bow, 'M120 187l-17-10v20zM120 187l17-10v20z');
    F(L.bow, 'M124 187a4 4 0 1 0-8 0 4 4 0 1 0 8 0z');
  },
  track(F, S, a, b, x, T) {
    F(T[0], 'M106 156l14 16 14-16z');
    F(b, 'M99 154l21 26 21-26 8 14-29 30-29-30z');
    S(x, 3, 'M120 196v170');
    S(x, 6.5, 'M71 180q-6 44 3 96M169 180q6 44-3 96');
  },
};

/* المكملات فوق الملابس */
const ACC = {
  tie(F, S, c, a) {
    F(a, 'M114 178h12l-3 11h-6z');
    F(a, 'M116 188h8l6 62-10 14-10-14z');
  },
  straps(F, S, c, a) {
    F(a, 'M78 158h15l-3 134H73zM162 158h-15l3 134h17z');
    F('#D8C9A3', 'M76 236h15v7H76zM149 236h15v7h-15z');
  },
  bag(F, S, c, a) {
    S(a, 9, 'M72 166L184 352');
  },
  lan(F, S, c, a) {
    S(a, 3.6, 'M100 160l20 90 20-90');
    F('#FFFDF6', 'M105 248h30v38h-30z');
    F(a, 'M105 248h30v9h-30z');
    F('#93ABA6', 'M113 262h14v13h-14z');
  },
  phones(F, S, c, a, b) {
    S(a, 7, 'M91 172q29 44 58 0');
    F(b, 'M80 176a10 14 0 1 0 20 0a10 14 0 1 0-20 0zM140 176a10 14 0 1 0 20 0a10 14 0 1 0-20 0z');
  },
  neck(F, S, c, a) {
    S(a, 2.4, 'M100 162q20 50 40 0');
    F(a, 'M124.500 190a4.500 4.500 0 1 0-9 0 4.500 4.500 0 1 0 9 0z');
  },
};

/* ما في اليد */
const PROP = {
  bag(c) {
    c.rotate(0.06);
    c.strokeStyle = '#26505C';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(14, -8, 9, Math.PI, 0);
    c.stroke();
    c.fillStyle = '#3A7488';
    rr(c, -8, -8, 44, 48, 3);
    c.fill();
    c.fillStyle = '#26505C';
    c.fillRect(-8, -8, 44, 7);
    c.fillStyle = '#F0D080';
    c.beginPath();
    c.arc(14, 20, 8, 0, TAU);
    c.fill();
  },
  card(c) {
    c.rotate(-0.12);
    c.fillStyle = '#2F7D5B';
    rr(c, -6, -30, 46, 30, 4);
    c.fill();
    c.fillStyle = '#1F5C42';
    c.fillRect(-6, -24, 46, 6);
    c.fillStyle = '#F0D080';
    rr(c, 0, -13, 10, 8, 2);
    c.fill();
    c.fillStyle = '#FFFFFF90';
    c.fillRect(16, -9, 18, 2.5);
  },
  router(c) {
    c.fillStyle = '#1B2A30';
    c.fillRect(-2, -46, 4, 26);
    c.fillRect(36, -46, 4, 26);
    rr(c, -10, -24, 58, 22, 5);
    c.fill();
    c.fillStyle = '#324850';
    c.fillRect(-10, -9, 58, 4);
    c.fillStyle = '#E0483A';
    c.beginPath();
    c.arc(-1, -15, 3, 0, TAU);
    c.fill();
    c.fillStyle = '#7FD1A8';
    for (const x of [9, 19]) {
      c.beginPath();
      c.arc(x, -15, 2.4, 0, TAU);
      c.fill();
    }
  },
  remote(c) {
    c.rotate(0.16);
    c.fillStyle = '#26323A';
    rr(c, -1, -42, 18, 56, 5);
    c.fill();
    c.fillStyle = '#E0483A';
    c.beginPath();
    c.arc(8, -34, 3.2, 0, TAU);
    c.fill();
    c.fillStyle = '#93ABA6';
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 2; j++) {
        rr(c, 3 + j * 7, -25 + i * 9, 5, 5, 1.5);
        c.fill();
      }
  },
  laptop(c) {
    c.rotate(0.05);
    c.fillStyle = '#4C616A';
    rr(c, -10, -36, 62, 42, 4);
    c.fill();
    c.fillStyle = '#34464E';
    c.fillRect(-10, 1, 62, 5);
    c.fillStyle = '#DCE6EA';
    c.beginPath();
    c.arc(21, -17, 6, 0, TAU);
    c.fill();
  },
  game(c) {
    c.rotate(0.1);
    c.fillStyle = '#7A4FA0';
    rr(c, -4, -42, 38, 50, 3);
    c.fill();
    c.fillStyle = '#F0D080';
    c.fillRect(-4, -42, 38, 10);
    c.fillStyle = '#FFFDF7';
    rr(c, 4, -22, 22, 14, 6);
    c.fill();
    c.fillStyle = '#7A4FA0';
    c.fillRect(8, -16.5, 6, 2);
    c.fillRect(10, -18.5, 2, 6);
    c.beginPath();
    c.arc(20, -15, 2, 0, TAU);
    c.fill();
  },
  gift(c) {
    c.fillStyle = '#8E3F4E';
    rr(c, -8, -34, 48, 40, 3);
    c.fill();
    c.fillStyle = '#F0D080';
    c.fillRect(12, -34, 8, 40);
    c.fillRect(-8, -19, 48, 7);
    c.strokeStyle = '#F0D080';
    c.lineWidth = 4;
    c.beginPath();
    c.ellipse(9, -39, 7, 5, 0.4, 0, TAU);
    c.ellipse(24, -39, 7, 5, -0.4, 0, TAU);
    c.stroke();
  },
};

/* ========== 32 شخصا ========== */
Object.assign(LOOK, {
  hasan: {
    s: 1,
    h: '#2E241E',
    ear: 1,
    g: 'shirt',
    c: ['#8FA9B8', '#6F8A9A', '#C3D3DB'],
    pk: 1,
    leg: '#3A4146',
    bw: 1.07,
    hw: 1.03,
    tall: 3,
    nose: 1,
    bt: 4.4,
    mst: ['#2E241E', MS.thick],
    ...HAIR.part('#2E241E', '#54433A'),
  },
  suad: {
    s: 0,
    h: '#6B5A4C',
    f: 1,
    age: 1,
    g: 'dress',
    c: ['#35565A', '#274245', '#C9A24E'],
    long: 1,
    wide: 1,
    bw: 1.06,
    glass: 2,
    gc: '#8A4A34',
    ...scarf('#D9C7AE', '#BFAA8D', '#A38D70', { pat: ['dots', '#A8674C'] }),
  },
  tarek: {
    s: 2,
    h: '#1F1612',
    ear: 1,
    g: 'overall',
    c: ['#D6D3C8', '#B4B1A5', '#3F6275'],
    bs: '#2C4756',
    leg: '#38586A',
    bw: 1.1,
    hw: 1.02,
    tall: 8,
    nose: 1,
    beard: ['#1F1612', 0.62, 'jaw'],
    ...HAIR.buzz('#2A1D17'),
  },
  zeinab: {
    s: 0,
    h: '#CFC9BF',
    f: 1,
    age: 1,
    g: 'abaya',
    c: ['#2C2A31', '#1F1D24', '#4A4652'],
    tall: -20,
    bw: 1.07,
    hw: 0.98,
    hh: 0.97,
    glass: 1,
    gc: '#6E5A48',
    ...khimar('#EFEAE0', '#D6CEBF', '#B9AF9D'),
  },
  maged: {
    s: 3,
    h: '#3B2B22',
    ear: 1,
    g: 'shirt',
    c: ['#B5534A', '#934037', '#CB6E62'],
    plaid: '#F0D9C0',
    leg: '#3C434A',
    tall: 5,
    bw: 0.92,
    hw: 0.97,
    hh: 1.03,
    glass: 2,
    beard: ['#8A5A40', 0.38],
    acc: [['straps', '#35464D']],
    ...HAIR.messy('#3B2B22', '#644B3C'),
  },
  dina: {
    s: 1,
    h: '#3A241C',
    f: 1,
    g: 'blazer',
    c: ['#C98A84', '#A96A65', '#F5EDE4'],
    leg: '#4A3B40',
    bw: 0.93,
    eye: 1.06,
    bt: 3,
    nose: 2,
    lip: '#A84A48',
    top: [['ear', '#E3B95B']],
    ...HAIR.bun('#3A241C', '#6A4738'),
  },
  nabil: {
    s: 1,
    h: '#BFBBB4',
    brow: '#A29D95',
    age: 1,
    ear: 1,
    g: 'suit',
    c: ['#6E5443', '#553F32', '#8E2F2A'],
    leg: '#4A382C',
    tall: 2,
    nose: 1,
    glass: 1,
    ...HAIR.part('#D5D2CB', '#F4F2EC'),
  },
  reem: {
    s: 0,
    h: '#3B2A24',
    f: 1,
    g: 'blazer',
    c: ['#2F4256', '#1F2E3E', '#EDE7DB'],
    leg: '#26323A',
    bw: 0.94,
    eye: 1.05,
    nose: 2,
    lip: '#A8505A',
    ...scarf('#8E3F4E', '#73303E', '#592430', { band: '#EFD9DC' }),
  },
  ghada: {
    s: 2,
    h: '#1E1512',
    f: 1,
    g: 'blouse',
    c: ['#D2A23E', '#B3862A', '#7A4F1E'],
    leg: '#3B3230',
    bw: 1.03,
    lip: '#8E3B34',
    top: [
      ['band', '#3F7D78'],
      ['ear', '#EBD9AC', 5],
    ],
    ...HAIR.big('#1E1512', '#42302A'),
  },
  ibrahim: {
    s: 4,
    h: '#8A8178',
    age: 1,
    ear: 1,
    g: 'galabeya',
    c: ['#7C93A3', '#627988', '#EDE7DA'],
    long: 1,
    wide: 1,
    bw: 1.12,
    hw: 1.04,
    tall: 5,
    nose: 1,
    bt: 4.4,
    beard: ['#958D84', 0.92],
    mst: ['#A39B92', MS.thick],
    back: [],
    front: [],
    top: [['turban', '#F6F3EC', '#CFC8BA']],
  },
  amal: {
    s: 1,
    h: '#4A352B',
    f: 1,
    g: 'cardigan',
    c: ['#E3D3B4', '#C7B593', '#4F7A6B'],
    acc: [['bag', '#8A5A34']],
    ...scarf('#4F7A6B', '#3C6256', '#2C4B41', { pat: ['leaf', '#8DB8A5'] }),
  },
  karim: {
    s: 3,
    h: '#4A3325',
    ear: 1,
    g: 'tshirt',
    c: ['#ECE8DD', '#CDC8BA', '#4F7F93'],
    pr: 'stripe',
    leg: '#3C4F63',
    bw: 1.04,
    beard: ['#4A3325', 0.86],
    ...HAIR.slick('#4A3325', '#7A5A46'),
  },
  nadia: {
    s: 3,
    h: '#9A8F84',
    f: 1,
    age: 1,
    g: 'blazer',
    c: ['#5B4A6B', '#433650', '#EFE6DA'],
    leg: '#3A3044',
    glass: 3,
    gc: '#7A2F3A',
    nose: 2,
    lip: '#A0474A',
    acc: [['neck', '#E3B95B']],
    ...HAIR.bob('#B9AFA3', '#DAD2C8'),
  },
  omar: {
    s: 2,
    h: '#1B1310',
    ear: 1,
    g: 'track',
    c: ['#2F7D6B', '#236154', '#F2F5F6'],
    leg: '#23282C',
    bw: 0.93,
    tall: 9,
    acc: [['phones', '#26323A', '#E0E4E6']],
    ...HAIR.fade('#1B1310', '#46332A'),
  },
  emad: {
    s: 1,
    h: '#5B4E44',
    age: 1,
    ear: 1,
    g: 'sweater',
    c: ['#7A3F3B', '#5E2E2B', '#EDE6DA'],
    leg: '#4B4640',
    bw: 1.09,
    hw: 1.05,
    hh: 0.98,
    nose: 1,
    glass: 1,
    mst: ['#5B4E44', MS.walrus],
    ...HAIR.thin('#5B4E44'),
  },
  nada: {
    s: 0,
    h: '#3B2A24',
    f: 1,
    g: 'jacket',
    c: ['#6C90B0', '#53758F', '#F4EFE6'],
    st: '#E8C274',
    leg: '#39424A',
    bw: 0.9,
    tall: -4,
    eye: 1.1,
    nose: 2,
    lip: '#B8635E',
    acc: [['straps', '#C4922F']],
    ...scarf('#E2B6BC', '#C9979E', '#AB7880'),
  },
  lamia: {
    s: 4,
    h: '#1D1411',
    f: 1,
    g: 'dress',
    c: ['#3B4E7A', '#2C3C60', '#E9B44C'],
    long: 1,
    wide: 1,
    bw: 1.04,
    lip: '#7E352F',
    ...scarf('#E0853F', '#BE6A2B', '#97501D', { pat: ['lines', '#F0B27A'] }),
  },
  badr: {
    s: 1,
    h: '#241813',
    ear: 1,
    g: 'jersey',
    c: ['#B5382B', '#8F2A20', '#8F2A20'],
    num: '7',
    leg: '#26323A',
    bw: 1.03,
    tall: 7,
    beard: ['#241813', 0.9, 'goat'],
    back: [],
    front: [['M89 88c-3-12-2-20 1-28h7c-4 9-5 18-8 28zM151 88c3-12 2-20-1-28h-7c4 9 5 18 8 28z', '#241813', 4]],
    top: [['cap', '#26323A', '#17232A', '#F0D080']],
  },
  raafat: {
    s: 3,
    h: '#E4E0D8',
    brow: '#CFCAC1',
    age: 1,
    ear: 1,
    g: 'susp',
    c: ['#DDE4E2', '#BEC9C6', '#7A3F3B'],
    su: '#7A3F3B',
    bow: '#2F4256',
    leg: '#6B6257',
    tall: -9,
    bw: 0.97,
    hw: 0.98,
    glass: 2,
    gc: '#8A6A3C',
    mst: ['#F1EEE7', MS.walrus],
    ...HAIR.sides('#E9E6DF'),
    top: [['flatcap', '#8C8574', '#6A6454']],
  },
  shaimaa: {
    s: 1,
    h: '#2A1A14',
    f: 1,
    g: 'scrubs',
    c: ['#4E9A93', '#3B7C76', '#FFFFFF'],
    leg: '#3B7C76',
    bw: 0.95,
    bt: 3,
    nose: 2,
    lip: '#A9544C',
    top: [['ear', '#F2EFE8']],
    ...HAIR.pony('#2A1A14', '#553A30'),
  },
  yasser: {
    s: 0,
    h: '#2B211D',
    ear: 1,
    g: 'jacket',
    c: ['#5A4634', '#3F3022', '#D9D4C8'],
    leg: '#2F3336',
    bw: 1.06,
    tall: 3,
    nose: 3,
    beard: ['#2B211D', 0.72, 'jaw'],
    ...HAIR.crew('#2B211D', '#50403A'),
  },
  hala: {
    s: 3,
    h: '#7A4A2A',
    f: 1,
    g: 'stripes',
    c: ['#F3EEE4', '#D8D1C2', '#2F5D6B'],
    leg: '#3A4F66',
    bt: 3,
    nose: 2,
    lip: '#B5524B',
    top: [['shades', '#26323A']],
    ...HAIR.wave('#8A5630', '#B98352'),
  },
  nasser: {
    s: 1,
    h: '#1E1815',
    ear: 1,
    g: 'suit',
    c: ['#24344A', '#192638', '#C4922F'],
    leg: '#1F2C3E',
    tall: 9,
    hw: 0.98,
    nose: 3,
    bt: 4.2,
    ...HAIR.slick('#1E1815', '#4A3E37'),
  },
  mina: {
    s: 3,
    h: '#3A2A20',
    ear: 1,
    g: 'tshirt',
    c: ['#4A3F63', '#362D4B', '#F0D080'],
    pr: 'pad',
    leg: '#2D3338',
    bw: 0.95,
    tall: 4,
    beard: ['#8A5A40', 0.42],
    back: [],
    front: [['M89 88c-3-12-2-18 1-26h7c-4 8-5 17-8 26zM151 88c3-12 2-18-1-26h-7c4 8 5 17 8 26z', '#3A2A20', 4]],
    top: [['beanie', '#C46A3A', '#A2532A']],
  },
  selim: {
    s: 2,
    h: '#1F1612',
    ear: 1,
    g: 'shirt',
    c: ['#C7A24A', '#A8852F', '#DDBE6E'],
    leg: '#3B3A36',
    bw: 1.02,
    beard: ['#1F1612', 0.8],
    ...HAIR.curl('#1F1612', '#46332A'),
  },
  anas: {
    s: 4,
    h: '#17100D',
    ear: 1,
    g: 'puffer',
    c: ['#D9772F', '#B65F20', '#F6E3C8'],
    leg: '#2F3A44',
    bw: 1.03,
    tall: 6,
    beard: ['#17100D', 0.4],
    acc: [['straps', '#2F4256']],
    ...HAIR.buzz('#17100D'),
  },
  rania: {
    s: 1,
    h: '#1F1613',
    f: 1,
    g: 'blouse',
    c: ['#3F7D78', '#2F625E', '#9CC7BF'],
    leg: '#2F3A44',
    bt: 3.2,
    lip: '#A53C3A',
    top: [['ear', '#F2EFE8']],
    ...HAIR.bob('#1F1613', '#46342C'),
  },
  adel: {
    s: 0,
    h: '#A9A299',
    brow: '#8C857C',
    age: 1,
    ear: 1,
    g: 'sweater',
    c: ['#4F6B52', '#3A513D', '#F4F1EA'],
    tie: '#7A2F3A',
    leg: '#4B4640',
    bw: 0.98,
    glass: 3,
    nose: 3,
    ...HAIR.slick('#B9B3AA', '#E2DED7'),
  },
  lobna: {
    s: 2,
    h: '#2A1D18',
    f: 1,
    g: 'cardigan',
    c: ['#B9736C', '#9B5953', '#F0E4D6'],
    lip: '#8E4038',
    ...scarf('#3F5F8A', '#30496D', '#233753', { band: '#C9D8EA' }),
  },
  morad: {
    s: 0,
    h: '#8F8A84',
    brow: '#6F6A64',
    age: 1,
    ear: 1,
    g: 'lab',
    c: ['#F7F7F4', '#D3D8D6', '#8FB3C4'],
    long: 1,
    tie: '#2F4256',
    tall: 4,
    glass: 1,
    beard: ['#9A958E', 0.88, 'goat'],
    mst: ['#9A958E', MS.thin],
    ...HAIR.part('#9A958E', '#C6C1BA'),
  },
  nour: {
    s: 3,
    h: '#5B4638',
    f: 1,
    g: 'blazer',
    c: ['#2F7D78', '#215955', '#F6EFE2'],
    leg: '#2F3A44',
    glass: 2,
    gc: '#3A4A50',
    nose: 2,
    acc: [['lan', '#B5382B']],
    ...scarf('#F4EEE2', '#DDD3C0', '#BEB29B'),
  },
  hazem: {
    s: 1,
    h: '#2A1F1A',
    ear: 1,
    g: 'shirt',
    c: ['#F4F4F0', '#D0D5D3', '#FFFFFF'],
    leg: '#33404C',
    tall: 4,
    beard: ['#2A1F1A', 0.85, 'goat'],
    mst: ['#2A1F1A', MS.thin],
    acc: [['tie', '#2F5D6B']],
    ...HAIR.messy('#2A1F1A', '#4F3F37'),
  },
});
for (const k in LOOK) {
  const L = LOOK[k];
  for (const f of ['back', 'front']) for (const e of L[f] || []) if (typeof e[0] === 'string') e[0] = P2(e[0]);
  if (L.mst && typeof L.mst[1] === 'string') L.mst[1] = P2(L.mst[1]);
}
