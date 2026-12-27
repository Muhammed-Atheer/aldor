/* سير اللعبة: المشاهد، والأزرار، والحوار، والتقرير */
/* ========== الحالة ========== */
const world = $('#world'),
  ui = $('#ui'),
  RM = matchMedia('(prefers-reduced-motion:reduce)').matches,
  KEYS = Object.keys(SKILL);
const U = { name: '', who: null, shifts: 0, prev: null, stars: 0, streak: 0, best: 0, hard: 0, seen: {} };
let G = null,
  mode = 'cover',
  busy = 0,
  solving = 0,
  hit = 0,
  folks = [],
  cur = null,
  timers = [],
  dayT = 0,
  tut = 0,
  ended = 0;
/* من قابلهم اللاعب، الأقدم أولا. يبقى محفوظا بين مرة وأخرى */
const MKEY = 'aldor.met';
U.met = [];
try {
  U.met = (localStorage.getItem(MKEY) || '').split(',').filter((i) => POOL.some((c) => c.id === i));
} catch (e) {}
const meet = (id) => {
  U.met = [...U.met.filter((i) => i !== id), id];
  try {
    localStorage.setItem(MKEY, U.met.join());
  } catch (e) {}
};
const GOAL = 13,
  wait = (s) => new Promise((r) => timers.push({ t: s, r }));
const ico = (k, s = 26) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k] || k}"/></svg>`;
const LEDH = 54,
  Z = () => cam.z.v,
  sx = (x) => W / 2 + (x - W / 2) * Z(),
  sy = (y) => CY - 10 + cam.y.v + (y - CY + 10) * Z();
const headXY = (b) => [sx(px(b.x, b.z)), sy(Yh - (68 + (b.L.tall || 0)) * per(b.z))],
  chest = (b) => [sx(px(b.x, b.z)), sy(Yh + 120 * per(b.z))];
const shake = (v) => {
    if (!RM) cam.sh = Math.max(cam.sh, v);
  },
  buzz = (v) => {
    try {
      navigator.vibrate && navigator.vibrate(v);
    } catch (e) {}
  };

/* ========== الكلام ==========
   الجملة تظهر كاملة مع نقرة واحدة، والفم يتحرك لحظة ثم يسكن. */
const mkB = (el, me) => ({ el, me, s: sp(0, 340, 21), r: { x: 0, y: 0, w: 0, h: 0 }, tx: 0, ty: 0, heat: 0, b: null, life: 0 }),
  B1 = mkB($('#say'), 0),
  B2 = mkB($('#me'), 1);
const fill = (B, text) => {
  B.txt = text;
  B.el.textContent = text;
  B.r.w = B.el.offsetWidth;
  B.r.h = B.el.offsetHeight;
};
function put(B, text, b, life) {
  B.b = b;
  B.heat = B.me ? 0 : b.heat;
  B.life = life;
  B.s.v = 0.5;
  B.s.s = 0;
  B.s.t = 1;
  fill(B, text);
  if (b) snd.mood(b.heat);
}
const drop = (B) => {
  B.s.t = 0;
  B.life = 0;
};
const say = (b, t) => {
    const d = Math.min(2.3, 0.35 + t.length * 0.034);
    b.talk = d;
    b.lip = Math.min(1.1, 0.3 + t.length * 0.014);
    put(B1, t, b, 99);
    return d;
  },
  me = (t) => put(B2, t, null, Math.min(1.7, 0.75 + t.length * 0.018));
function bubTick(dt) {
  for (const B of [B1, B2]) {
    if (B.life < 90) {
      B.life -= dt;
      if (B.life <= 0 && B.s.t) drop(B);
    }
    if (B === B1 && B.b && !folks.includes(B.b)) drop(B);
    spring(B.s, dt);
    const { w, h } = B.r;
    if (B.me) {
      B.tx = W / 2;
      B.ty = CY - 14;
      B.r.x = W / 2 - w / 2;
      B.r.y = CY - 62 - h;
    } else if (B.b) {
      B.heat = B.b.heat;
      const [X, Y] = headXY(B.b);
      B.tx = clamp(X, 24, W - 24);
      B.ty = Y - 2;
      B.r.x = clamp(X - w / 2, 12, W - 12 - w);
      B.r.y = Math.max(LEDH + 10, Y - h - 26);
      if (H < 480) {
        B.r.x = clamp(X + 58 * per(B.b.z), 12, W - 12 - w);
        B.r.y = LEDH + 12;
        B.ty = B.r.y + h + 16;
      }
    }
    const k = Math.max(0, B.s.v);
    B.el.style.opacity = k > 0.45 ? 1 : 0;
    B.el.style.transformOrigin = `${B.tx - B.r.x}px ${B.ty - B.r.y}px`;
    B.el.style.transform = `translate(${B.r.x.toFixed(1)}px,${B.r.y.toFixed(1)}px) scale(${k.toFixed(3)})`;
  }
}
const toast = (t, cl = '') => {
  const e = document.createElement('div');
  e.className = 'toast ' + cl;
  e.textContent = t;
  e.style.top = (cl.includes('big') ? CY * 0.42 : CY - (W > 820 ? 120 : 112)) + 'px';
  world.append(e);
  const k = (W - 26) / e.offsetWidth;
  if (k < 1) e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * k + 'px';
  setTimeout(() => e.remove(), 1500);
};
const HNT = { t: '', sel: null },
  hint = (t, sel) => {
    HNT.t = t || '';
    HNT.sel = sel;
    const h = $('#hint');
    document.querySelectorAll('.pulse').forEach((e) => e.classList.remove('pulse'));
    if (!t) {
      h.hidden = true;
      return;
    }
    h.textContent = t;
    h.hidden = false;
    const e = sel && $(sel);
    if (e) {
      e.classList.add('pulse');
      const r = e.getBoundingClientRect(),
        w = h.offsetWidth;
      h.style.left = clamp(r.left + r.width / 2 - w / 2, 10, W - 10 - w) + 'px';
      h.style.top = r.top - h.offsetHeight - 13 + 'px';
      h.style.setProperty('--ax', clamp(r.left + r.width / 2 - clamp(r.left + r.width / 2 - w / 2, 10, W - 10 - w), 16, w - 16) + 'px');
    } else {
      h.style.left = (W - h.offsetWidth) / 2 + 'px';
      h.style.top = CY + 52 + 'px';
      h.style.setProperty('--ax', '-3000px');
    }
  };
const flip = (el, v) => {
  if (el.textContent === String(v)) return;
  el.textContent = v;
  el.classList.remove('fl');
  void el.offsetWidth;
  el.classList.add('fl');
};

/* ========== دخول الناس وخروجهم ========== */
const slots = () => (W > 820 ? [-255, 255] : [-150, 150]);
let turn = 42;
function spawn(id, x = -212, z = 2.8) {
  const b = Person(id);
  b.x = b.tx = x;
  b.z = b.tz = z;
  b.onSlam = slam;
  folks.push(b);
  return b;
}
function slam(b) {
  if (b.p && G && b.p !== G.act) return;
  const X = sx(W / 2);
  snd.slam();
  buzz(45);
  hit = 0.055;
  shake(1);
  jolt(1);
  for (const m of [-1, 1]) crack(X + m * 84 * S0, CY - 14);
  for (const o of folks)
    if (o !== b && o.wait) {
      kick(o, 1);
      emote(o, '!', '#B5382B');
      o.moodT = 0.7;
      o.mood = 'wow';
    }
}
function admit(p) {
  p.no = p.c.id === 'munir' ? 41 : turn++;
  const b = spawn(p.c.id);
  b.heat = p.heat;
  b.prop = p.c.prop;
  b.no = p.no;
  b.p = p;
  p.b = b;
  if (!tut) meet(p.c.id);
  openDoor();
  snd.ding();
  if (p !== G.act) toSlot(p);
}
function toSlot(p) {
  const used = G.on.filter((q) => q !== p && q !== G.act && q.slot != null).map((q) => q.slot);
  p.slot = used.includes(0) ? 1 : 0;
  const b = p.b;
  b.wait = 1;
  b.active = 0;
  b.tx = slots()[p.slot];
  b.tz = 1;
  b.run = 1.5;
  b.face = p.slot ? -0.25 : 0.25;
}
function toDesk(p) {
  const b = p.b;
  p.slot = null;
  b.wait = 0;
  b.active = 1;
  b.tx = 0;
  b.tz = 0;
  b.face = 0;
  b.run = 1.7;
  b.act = null;
  b.actT = 0;
}
function leave(b, how) {
  b.active = b.wait = 0;
  b.gone = 1;
  const s = folks.some((o) => o.wait && o.tx < 0) ? 1 : -1;
  b.side = s;
  b.tx = s * (W / 2 / per(0.3) + 170);
  b.tz = 0.3;
  b.face = s * 0.95;
  b.run = how === 'angry' ? 3.1 : 1.9;
  b.angry = how === 'angry';
  if (how !== 'angry') {
    b.heat = 8;
    b.mood = 'happy';
    b.moodT = 4;
  }
}

/* ========== الأفعال الثلاثة ========== */
const lockUI = (v) => {
  const a = $('#acts');
  if (a) a.classList.toggle('lock', !!v);
};
const gone = (p) => !G || p.st !== 'on';
async function act(k, i, el) {
  if (busy || !G || !G.act || !G.act.ready || G.over || solving) return;
  const p = G.act,
    b = p.b;
  busy = 1;
  lockUI(1);
  hint();
  buzz(12);
  if (k === 'feel') {
    const n = p.feel;
    snd.tap();
    me(n ? tl('أقدر صبرك معنا.', 'Thank you for your patience.') : p.c.feel[0]);
    await wait(0.72);
    if (gone(p)) return free();
    G.feel();
    if (n < 2) {
      snd.soothe();
      const [X, Y] = chest(b);
      for (let j = 0; j < 3; j++)
        fx({ k: 'ring', x: X, y: CY - 20, r: (120 + j * 70) * S0, col: '#F0D080', l: 0.95, w: 9, fl: 0.62, dl: j * 0.11 });
      for (let j = 0; j < 14; j++)
        fx({
          k: 'star',
          x: X + (Math.random() - 0.5) * 150 * S0,
          y: CY - 20,
          vx: (Math.random() - 0.5) * 50,
          vy: -120 - Math.random() * 150,
          g: 60,
          r: 4 + Math.random() * 4,
          rot: 0,
          vr: 3,
          col: '#F0D080',
          l: 0.9,
        });
      b.mood = 'relief';
      b.moodT = 1.7;
      doAct(b, 'heart', 1.7);
      b.q.sq.s -= 1.4;
    } else {
      snd.bad();
      doAct(b, 'no', 1.1);
    }
    say(
      b,
      n === 0
        ? p.c.feel[1]
        : n === 1
          ? tl('حسنا، وما الحل؟', 'OK, so what’s the solution?')
          : tl('كلام جميل، لكن أين الحل؟', 'Nice words. But where’s the solution?'),
    );
    await wait(0.45);
    free('feel', p);
  }
  if (k === 'ask') {
    const n = p.clues;
    snd.tap();
    me(n < 2 ? p.c.q[n] : tl('هل هناك شيء آخر؟', 'Is there anything else?'));
    await wait(0.66);
    if (gone(p)) return free();
    const r = G.ask();
    if (r.k === 'askHot') {
      snd.bad();
      shake(0.45);
      doAct(b, 'stop', 1.4);
      emote(b, '!', '#B5382B');
      say(b, (p.c.f ? HOTASKF : HOTASK)[G.log.askHot % 3]);
      await wait(0.7);
      free('askHot', p);
    } else if (r.k === 'clue') {
      doAct(b, 'think', 0.62);
      emote(b, tl('؟', '?'), '#3A7488');
      await wait(0.5);
      if (gone(p)) return free();
      doAct(b, b.prop ? 'show' : 'open', 1.5);
      b.propH = 'r';
      say(b, p.c.a[r.i]);
      await wait(0.42);
      noteFly(p.c.note[r.i], r.i);
      await wait(0.3);
      free('clue', p);
    } else {
      doAct(b, 'palms', 1);
      say(b, tl('أخبرتك بكل ما عندي.', 'I’ve told you everything.'));
      await wait(0.4);
      free('askDone', p);
    }
  }
  if (k === 'fix') {
    cardFly(el);
    await wait(0.36);
    if (gone(p)) return free();
    const r = G.fix(i),
      f = p.c.fix[i];
    const [X, Y] = chest(b);
    if (r.k === 'solved') {
      solving = 1;
      hit = 0.05;
      snd.stamp();
      shake(0.4);
      const s = obj.stamp;
      s.v = -330;
      s.w = 5;
      ringFx(X, Y, 150 * S0, '#7FD1A8', 0.6, 10);
      sparks(X, Y, 16, ['#F0D080', '#7FD1A8', '#FFFDF7'], 300, 7);
      b.heat = Math.min(b.heat, 14);
      b.mood = 'happy';
      b.moodT = 5;
      doAct(b, p.score === 3 ? 'thumb' : 'heart', 1.5);
      kick(b, 1);
      say(b, f[1]);
      seal();
      award(p, X, Y);
      await wait(1.45);
      drop(B1);
      b.act = 'wave';
      b.actT = 2.5;
      b.actL = 2.5;
      b.p = null;
      leave(b);
      solving = 0;
      busy = 0;
      lockUI(0);
      if (tut) tutDone();
      return;
    } else {
      snd.bad();
      hit = 0.05;
      shake(0.6);
      buzz(30);
      doAct(b, p.heat >= HOT ? 'slam' : 'no', 1.2);
      b.hit = 0;
      kick(b, 1);
      emote(b, '!', '#B5382B');
      for (let j = 0; j < 10; j++)
        fx({
          k: 'star',
          x: X,
          y: Y,
          vx: (Math.random() - 0.5) * 380,
          vy: -60 - Math.random() * 220,
          g: 900,
          r: 6,
          rot: 0,
          vr: 9,
          col: '#B5382B',
          l: 0.6,
        });
      say(b, f[1]);
      await wait(0.7);
      free('wrong', p);
    }
  }
}
function free(k, p) {
  busy = 0;
  lockUI(0);
  if (k && p) guide(k, p);
}
function award(p, X, Y) {
  U.streak = p.score >= 2 ? U.streak + 1 : 0;
  U.best = Math.max(U.best, U.streak);
  const t = $('#sc').getBoundingClientRect();
  for (let i = 0; i < p.score; i++)
    flyStar(X + (i - 1) * 34, Y - 30, t.left + t.width / 2, t.top + t.height / 2, 0.18 + i * 0.14, () => {
      U.stars++;
      flip($('#sc'), U.stars);
      snd.star(i + (U.streak > 1 ? U.streak : 0));
      if (U.stars === GOAL && !tut) {
        toast(tl('موظف الشهر!', 'Employee of the Month!'), 'big gold');
        snd.win();
        sparks(t.left + t.width / 2, t.top + 30, 40, ['#F0D080', '#FFFDF7', '#7FD1A8'], 420, 8);
      }
    });
  if (!tut)
    setTimeout(() => {
      const f = p.c.f;
      toast(
        U.streak > 1
          ? tl(`سلسلة رضا ×${U.streak}`, `Happy streak ×${U.streak}`)
          : p.score === 3
            ? tl(f ? 'خرجت راضية' : 'خرج راضيا', 'Left happy')
            : p.score === 2
              ? tl(f ? 'خرجت هادئة' : 'خرج هادئا', 'Left calm')
              : tl(f ? 'خرجت بحل' : 'خرج بحل', 'Left with a fix'),
        p.score === 3 || U.streak > 1 ? 'gold' : '',
      );
    }, 420);
}
const seal = () => {
  const n = $('#notes');
  if (!n) return;
  const e = document.createElement('b');
  e.className = 'seal';
  e.textContent = tl('تم', 'Done');
  n.append(e);
};
function noteFly(t, i) {
  const e = document.createElement('div'),
    to = $('#f' + i);
  if (!to) return;
  e.className = 'nt on ghost';
  e.textContent = t;
  world.append(e);
  const a = { x: B1.r.x + B1.r.w / 2 - 70, y: B1.r.y + B1.r.h - 10 },
    r = to.getBoundingClientRect();
  e.style.width = r.width + 'px';
  e.style.height = r.height + 'px';
  e.animate(
    [
      { transform: `translate(${a.x}px,${a.y}px) scale(.3) rotate(-14deg)`, opacity: 0 },
      {
        transform: `translate(${a.x}px,${a.y - 26}px) scale(1.08) rotate(7deg)`,
        opacity: 1,
        offset: 0.32,
        easing: 'cubic-bezier(.5,0,.9,.5)',
      },
      { transform: `translate(${r.left}px,${r.top}px) scale(1) rotate(0)`, opacity: 1 },
    ],
    { duration: RM ? 60 : 560, easing: 'ease-out', fill: 'forwards' },
  )
    .finished.then(() => {
      e.remove();
      const z = $('#f' + i);
      if (z && G && G.act && G.act.clues > i) {
        z.textContent = G.act.c.note[i];
        z.className = 'nt on stick';
        snd.clue();
      }
    })
    .catch(() => e.remove());
}
function cardFly(el) {
  snd.card();
  const r = el.getBoundingClientRect(),
    e = el.cloneNode(true),
    [X, Y] = chest(G.act.b);
  e.className = 'card fly';
  e.style.cssText = `left:0;top:0;width:${r.width}px;height:${r.height}px`;
  world.append(e);
  el.style.visibility = 'hidden';
  e.animate(
    [
      { transform: `translate(${r.left}px,${r.top}px)` },
      { transform: `translate(${lerp(r.left, X - r.width / 2, 0.4)}px,${r.top - 70}px) scale(1.08) rotate(-9deg)`, offset: 0.35 },
      { transform: `translate(${X - r.width / 2}px,${Y - r.height / 2}px) scale(.42) rotate(14deg)`, opacity: 0.9 },
    ],
    { duration: 360, easing: 'cubic-bezier(.4,0,.7,1)', fill: 'forwards' },
  ).finished.then(() => e.remove());
  closeSols();
}
async function reassure(p) {
  if (!G || busy || solving || !G.on.includes(p) || p === G.act) return;
  busy = 1;
  lockUI(1);
  snd.tap();
  hint();
  const b = p.b,
    n = p.held;
  me(tl(`${p.c.nn[0]}، رأيتك. دورك قريب.`, `${p.c.nn[1]}, I see you. You’re almost up.`));
  await wait(0.5);
  if (p.st === 'on') {
    G.reassure(p);
    const [X, Y] = headXY(b);
    ringFx(X, Y + 34, 70, '#9FD0C4', 0.7, 7);
    emote(b, n ? '...' : '✓', n ? '#566C71' : '#2F7D5B');
    doAct(b, n ? 'watch' : 'thumb', 1.2);
    if (!n) {
      b.mood = 'relief';
      b.moodT = 1.2;
    }
    snd.clue();
    U.seen.wait = 1;
  }
  free();
}

/* ========== لوحة اللعب ========== */
const NOTE = () => tl('معلومة ناقصة', 'Missing info'),
  panel = (cls, h) => {
    ui.className = cls;
    ui.innerHTML = h;
    ui.style.animation = 'none';
    void ui.offsetWidth;
    ui.style.animation = '';
  };
function playPanel() {
  panel(
    'play',
    `<div id="notes"><div id="f0" class="nt">${NOTE()}</div><div id="f1" class="nt">${NOTE()}</div></div><div id="acts"><button id="bFeel" class="k kf">${ico('M12 20.500C5 16 2.500 12 2.500 8.500 2.500 5.500 4.800 3.500 7.300 3.500c2 0 3.700 1.100 4.700 3 1-1.900 2.700-3 4.700-3 2.500 0 4.800 2 4.800 5 0 3.500-2.500 7.500-9.500 12z')}<b>${tl('تعاطف', 'Empathize')}</b></button><button id="bAsk" class="k ka">${ico('M4 4h16v12h-8l-5 4v-4H4zM9.700 8.300a2.400 2.400 0 1 1 3.400 2.300c-.7.4-1.100.8-1.100 1.500M12 13.700h.010')}<b>${tl('استفسر', 'Ask')}</b></button><button id="bFix" class="k kx">${ico('M20 6L9 17l-5-5')}<b>${tl('اعرض حلا', 'Offer a fix')}</b></button></div><div id="sols" hidden></div>`,
  );
  $('#bFeel').onclick = () => act('feel');
  $('#bAsk').onclick = () => act('ask');
  $('#bFix').onclick = () => {
    if (busy || !G || !G.act || !G.act.ready || solving) return;
    openSols();
  };
}
function openSols() {
  const p = G.act,
    s = $('#sols');
  snd.card();
  hint();
  $('#acts').hidden = true;
  s.hidden = false;
  s.innerHTML = '';
  const ord = p.ord || (p.ord = mix([0, 1, 2]));
  ord.forEach((i, n) => {
    const b = document.createElement('button');
    b.className = 'card';
    b.style.setProperty('--n', n - 1);
    b.style.animationDelay = n * 0.06 + 's';
    b.innerHTML = ico(p.c.fix[i][3], 28) + `<b>${p.c.fix[i][0]}</b>`;
    b.disabled = p.out.includes(i);
    b.onclick = () => {
      if (b.disabled || busy) return;
      act('fix', i, b);
    };
    s.append(b);
  });
  const x = document.createElement('button');
  x.className = 'x';
  x.setAttribute('aria-label', tl('رجوع', 'Back'));
  x.innerHTML = ico('M6 6l12 12M18 6L6 18', 18);
  x.onclick = () => {
    closeSols();
    if (G && G.act) guide('back', G.act);
  };
  s.append(x);
  if (tut) hint(tl('أي حل يناسب المعلومتين؟', 'Which fix matches both notes?'), '#notes');
}
function closeSols() {
  const s = $('#sols');
  if (!s) return;
  s.hidden = true;
  s.innerHTML = '';
  $('#acts').hidden = false;
}
function clearNotes() {
  for (const i of [0, 1]) {
    const e = $('#f' + i);
    if (e) {
      e.className = 'nt';
      e.textContent = NOTE();
    }
  }
  const s = document.querySelector('.seal');
  if (s) s.remove();
}
cv.addEventListener('click', () => {
  if ($('#sols') && !$('#sols').hidden && !busy) {
    closeSols();
    if (tut && G.act) guide('back', G.act);
  }
});
/* التعليم داخل اللعب: عميلة هادئة، ثم تلميح واحد في وقته لكل قاعدة */
function guide(k, p) {
  if (tut) {
    const on = (id) => document.querySelectorAll('#acts .k').forEach((b) => (b.disabled = !!id && b.id !== id));
    if (k === 'start') {
      on('bAsk');
      hint(tl('هي هادئة. اسألها عما حدث', 'She’s calm. Ask her what happened'), '#bAsk');
    } else if (p.clues < 2) {
      on('bAsk');
      hint(tl('اسأل مرة أخرى لتكتمل الصورة', 'Ask once more to get the full picture'), '#bAsk');
    } else if (k === 'wrong') {
      on('bFix');
      hint(tl('راجع المعلومتين، وجرب حلا آخر', 'Check both notes, and try another fix'), '#bFix');
    } else {
      on('bFix');
      hint(tl('اكتملت الصورة. اعرض حلا', 'You have the full picture. Offer a fix'), '#bFix');
    }
    return;
  }
  if (!p || p.st !== 'on') return;
  if (p.heat >= HOT && (!U.seen.hot || k === 'askHot')) {
    U.seen.hot = 1;
    hint(
      tl(
        `فوق الخط الأحمر لا ${p.c.f ? 'تسمع' : 'يسمع'} أسئلتك. ${p.c.f ? 'هدئها' : 'هدئه'} أولا`,
        `Above the red line, ${p.c.f ? 'she' : 'he'} won’t hear questions. Calm ${p.c.f ? 'her' : 'him'} down first`,
      ),
      '#bFeel',
    );
  }
}

/* ========== المشاهد ========== */
function cover() {
  mode = 'cover';
  shut.gap = Math.round(46 * Math.max(0.9, S0));
  panel(
    'cover',
    `<p>${tl('خلف هذا الشباك 41 شخصا، ولكل واحد منهم قصة. هدئهم، وافهمهم، وحل مشكلتهم.', 'There are 41 people behind this window, and each one has a story. Calm them, understand them, and solve their problem.')}</p><button class="cta" id="go">${tl('افتح الشباك', 'Open the window')}</button><small>${tl('تصميم محمد أيمن. لعبة تدريب لموظفي خدمة العملاء', 'A customer service training game by Muhammed Ayman')}</small>`,
  );
  $('#go').onclick = () => {
    audioOn();
    snd.tap();
    buzz(15);
    naming();
  };
}
function naming() {
  const was = mode === 'name' && $('#nm') ? $('#nm').value : U.name;
  mode = 'name';
  panel(
    'name',
    `<label for="nm">${tl('اكتب اسمك على لوحة الشباك', 'Write your name on the window sign')}</label><div class="row"><input id="nm" maxlength="14" autocomplete="off" enterkeyhint="go" placeholder="${tl('مثال: محمد', 'e.g. Muhammed')}"><button class="cta" id="ok" disabled>${tl('علقها', 'Hang it up')}</button></div>`,
  );
  const n = $('#nm'),
    b = $('#ok');
  n.value = was;
  plateName = was.trim();
  b.disabled = !plateName;
  n.oninput = () => {
    const v = n.value.trim();
    b.disabled = !v;
    if (v.length !== plateName.length) {
      snd.print();
      obj.plate.v = -90;
      obj.plate.w = (Math.random() - 0.5) * 3;
    }
    plateName = v;
  };
  n.onkeydown = (e) => {
    if (e.key === 'Enter' && !b.disabled) b.click();
  };
  if (innerWidth > 820) n.focus();
  b.onclick = async () => {
    U.name = plateName = n.value.trim();
    n.blur();
    b.disabled = true;
    snd.stamp();
    plateGlow = 1;
    obj.plate.v = -300;
    obj.plate.w = 5;
    sparks(W / 2 + half() - 62, CY - 26, 16, ['#F0D080', '#FFFDF7'], 240, 5);
    await wait(0.55);
    choose();
  };
}
async function lift() {
  shut.gap = 0;
  signTo = 1;
  snd.flip();
  await wait(0.42);
  shut.t = 0;
  snd.slam();
  await wait(0.95);
}
let signTo = 0,
  picked = 0;
/* الأشخاص بترتيب الأزرار، فيقف كل واحد فوق زره في اللغتين */
const whoX = (i) => (W > 820 ? [330, 110, -110, -330] : [180, 60, -60, -180])[i] * (LG ? -1 : 1);
const whoPanel = () =>
  panel(
    'who',
    `<h2>${tl(`من أصعب عميل عليك يا ${esc(U.name)}؟`, `Who’s your hardest customer, ${esc(U.name)}?`)}</h2><div class="four">${WHO.map((w, i) => `<button data-i="${i}">${w.t}</button>`).join('')}</div><button class="skip" data-i="-1">${tl('فاجئني', 'Surprise me')}</button>`,
  );
async function choose() {
  mode = 'who';
  picked = 0;
  const z = W > 820 ? 0.9 : 1.38;
  folks = WHO.map((w, i) => {
    const b = spawn(w.id, whoX(i), z);
    b.wait = 1;
    b.heat = w.h;
    b.w = w;
    b.prop = w.id === 'munir' ? 'ticket' : w.id === 'layla' ? 'phone' : null;
    b.no = 41;
    b.next = 99;
    return b;
  });
  whoPanel();
  const pick = async (i) => {
    if (picked) return;
    picked = 1;
    const w = i < 0 ? null : WHO[i];
    U.who = w ? w.k : null;
    snd.tap();
    buzz(15);
    ui.querySelectorAll('.four button').forEach((b, j) => b.classList.toggle('sel', j === i));
    if (w) {
      const b = folks[i];
      cam.x.t = b.x * 0.42;
      cam.z.t = 1.12;
      kick(b, 1.4);
      b.heat = w.h;
      doAct(b, w.a, 2);
      say(b, w.say);
      if (w.k === 'queue')
        folks.forEach((o) => {
          if (o !== b) {
            doAct(o, 'palms', 1.8);
            o.talk = 1.6;
            o.lip = 0.8;
            emote(o, '!');
          }
        });
      else
        folks.forEach((o) => {
          if (o !== b) {
            o.lookT = 2;
            o.lk = [o.x < b.x ? 1 : -1, 0];
            o.moodT = 1.5;
            o.mood = 'wow';
          }
        });
      await wait(2);
    } else {
      folks.forEach((b, j) => {
        kick(b, 1);
        emote(b, tl('؟', '?'));
      });
      await wait(0.7);
    }
    drop(B1);
    cam.x.t = 0;
    cam.z.t = 1;
    folks.forEach((b, j) => {
      b.w = null;
      leave(b);
      b.mood = '';
      const d = (j < 2 ? 1 : -1) * (LG ? -1 : 1);
      b.tx = d * (W / 2 / per(0.6) + 190);
      b.face = d * 0.95;
      b.tz = 0.7;
      b.run = 2.6;
    });
    ui.classList.add('out');
    await wait(0.9);
    tutorial();
  };
  ui.onclick = (e) => {
    const b = e.target.closest('button[data-i]');
    if (b) pick(+b.dataset.i);
  };
  choose.pick = pick;
  mus.on = 1;
  await lift();
  world.classList.add('on');
  folks.forEach((b, i) => {
    b.loop = 1;
  });
}
function tutorial() {
  ui.onclick = null;
  mode = 'play';
  tut = 1;
  playPanel();
  U.stars = 0;
  U.streak = 0;
  flip($('#sc'), 0);
  G = Engine([WARM], { clock: false });
  day = 0;
  dayT = 0;
  cur = null;
  world.classList.add('on');
}
async function tutDone() {
  tut = 0;
  hint();
  U.stars = 0;
  G = null;
  cur = null;
  await wait(0.9);
  clearNotes();
  document.querySelectorAll('#acts .k').forEach((b) => (b.disabled = false));
  shift();
}
function shift() {
  U.shifts++;
  mode = 'play';
  ended = 0;
  busy = solving = 0;
  U.stars = 0;
  U.streak = 0;
  U.best = 0;
  flip($('#sc'), 0);
  const top = U.next || [U.who || 'calm', (U.who || 'calm') === 'calm' ? 'ask' : 'calm'],
    K = compose(top, POOL, U.met);
  U.top = top;
  G = Engine(K.list, { shift: 125, arrive: K.arrive, pace: 1 + 0.2 * U.hard });
  cur = null;
  if (U.shifts === 1)
    setTimeout(() => {
      if (mode === 'play') toast(tl(`${GOAL} نجمة ليعلق اسمك`, `${GOAL} stars: your name on the wall`));
    }, 1500);
  toast(
    U.shifts === 1 ? tl('9:00 فتح الفرع', '9:00 We’re open') : U.hard ? tl('وردية أصعب', 'Harder shift') : tl('وردية جديدة', 'New shift'),
    'big',
  );
  snd.ding();
}
async function closing() {
  mode = 'closing';
  hint();
  closeSols();
  await wait(0.6);
  let j = 0;
  for (const b of folks)
    if (!b.gone) {
      b.p = null;
      b.act = null;
      if (!j++) say(b, tl('أغلق الفرع قبل أن يأتي دوري؟', 'You closed before my turn?'));
      b.heat = Math.min(b.heat, 60);
      const w = b.wait;
      await wait(w ? 0.2 : 0.9);
      leave(b);
      b.mood = 'sad';
    }
  while (folks.length) await wait(0.1);
  mus.on = 0;
  drop(B1);
  panel('blank', '');
  toast(tl('انتهت الوردية', 'Shift over'), 'big');
  mus.ten = 0;
  const from = day;
  for (let i = 1; i <= 30; i++) {
    dayT = lerp(from, 1, i / 30);
    await wait(0.045);
  }
  flip($('#no'), '--');
  if (G.q.reduce((a, p) => a + p.score, 0) >= GOAL) await crown();
  shut.sign.s = 6;
  shut.t = 1;
  await wait(0.95);
  signTo = 0;
  snd.flip();
  await wait(0.5);
  receipt();
}

/* الاسم يتعلق في الإطار الفاضي الذي كان على الحائط من أول اليوم */
async function crown() {
  const z = 1.95,
    Sw = per(WALL),
    fy = Yh - 103 * Sw;
  cam.x.t = 465;
  cam.z.t = z;
  cam.y.t = CY * 0.5 - (CY - 10 + (fy - CY + 10) * z);
  await wait(1);
  champ = 1;
  snd.stamp();
  shake(0.4);
  buzz(30);
  snd.win();
  sparks(W / 2, CY * 0.5, 46, ['#F0D080', '#FFFDF7', '#7FD1A8'], 380, 8);
  ringFx(W / 2, CY * 0.5, 190, '#F0D080', 0.8, 9);
  await wait(1.9);
  cam.x.t = cam.y.t = 0;
  cam.z.t = 1;
  await wait(0.6);
}

/* ========== الإيصال: تقرير الوردية يخرج مطبوعا ========== */
let RP = null;
function receipt() {
  mode = 'end';
  world.classList.remove('on');
  const P = perform(G),
    seen = KEYS.filter((k) => P[k] !== null),
    low = [...seen].sort((a, b) => P[a] - P[b])[0],
    all = seen.every((k) => P[k] >= 85),
    tot = G.q.reduce((a, p) => a + p.score, 0),
    ok = G.q.filter((p) => p.st === 'done').length;
  RP = { P, seen, low, all, tot, ok, q: G.q, w: U.who, n: U.shifts, top: U.top[0], prev: U.prev, done: 0 };
  U.next = [low, ...[U.who, 'calm', 'ask'].filter((k) => k && k !== low)].slice(0, 2);
  U.hard = all ? U.hard + 1 : 0;
  U.prev = { ...(U.prev || {}), ...Object.fromEntries(seen.map((k) => [k, P[k]])) };
  receiptView(1);
}
function receiptView(first) {
  const { P, seen, low, all, tot, ok, q, w, n, top, prev } = RP,
    S = (k) => tl(`«${SKILL[k]}»`, `“${SKILL[k]}”`),
    R =
      tot >= GOAL
        ? tl('موظف الشهر', 'Employee\nof the Month')
        : tot >= 10
          ? tl('موظف متمكن', 'Strong shift')
          : tot >= 6
            ? tl('بداية قوية', 'Good start')
            : tl('يوم صعب', 'Tough day'),
    opened = $('#how') && !$('#how').hidden,
    at = $('#paper').scrollTop;
  const line =
    n > 1
      ? prev && P[top] !== null
        ? P[top] > prev[top]
          ? tl(`${S(top)} تحسنت من ${prev[top]}% إلى ${P[top]}%.`, `${S(top)} went from ${prev[top]}% to ${P[top]}%.`)
          : tl(`${S(top)} ما زالت عند ${P[top]}%.`, `${S(top)} is at ${P[top]}% this time.`)
        : ''
      : !w
        ? tl(`أضعف مهارة في هذه الوردية: ${S(low)}.`, `Your weakest skill this shift: ${S(low)}.`)
        : all
          ? tl(`توقعت أن ${S(w)} ستصعب عليك. لم يصعب عليك شيء اليوم.`, `You expected ${S(w)} to be hard. Nothing was hard for you today.`)
          : low === w
            ? tl(`توقعت أن ${S(w)} هي الأصعب، والوردية أكدت ذلك.`, `You expected ${S(w)} to be the hardest, and the shift agreed.`)
            : tl(
                `توقعت أن ${S(w)} هي الأصعب. الوردية تقول إنها ${S(low)}.`,
                `You expected ${S(w)} to be the hardest. The shift says it’s ${S(low)}.`,
              );
  const res = (p) =>
      p.st === 'done'
        ? '★'.repeat(p.score) + `<s>${'★'.repeat(3 - p.score)}</s>`
        : p.st === 'lost'
          ? `<em>${tl(p.c.f ? 'غادرت غاضبة' : 'غادر غاضبا', 'Left angry')}</em>`
          : `<em class="g">${tl('انتهى الوقت', 'Out of time')}</em>`,
    how = tl(
      [
        'أن يختار الموظف رد الفعل المناسب لحالة العميل: يهدئ، ثم يفهم، ثم يحل، ويرفض حين يجب مع بديل.',
        'سؤال واحد عما يخشاه الموظف. بعده تقيسه اللعبة وهو يلعب دون اختبار، ثم تقارن توقعه بما فعله.',
        'ثلاثة أفعال ثابتة، يتغير أثرها حسب توتر العميل وما نعرفه عنه. المنحنى يعرض الأثر لحظة حدوثه.',
        'أربع مهارات في كل وردية، والوردية التالية تبنى على أضعفها.',
      ],
      [
        'The employee picks the right response for the customer’s state: calm first, then understand, then solve, and say no when needed, with another option.',
        'One question about what the employee fears most. The game then measures them as they play, with no test, and compares their guess with what they did.',
        'Three fixed actions. Their effect changes with the customer’s stress and with what you know so far. The curve shows each effect as it happens.',
        'Four skills in every shift, and the next shift is built around the weakest one.',
      ],
    ),
    H = tl(['الهدف:', 'تحليل الاحتياج:', 'الفكرة:', 'القياس:'], ['Goal:', 'Needs analysis:', 'Idea:', 'Measurement:']);
  $('#paper').innerHTML =
    `<div class="roll"><header><b>${tl('شباك 3', 'Window 3')}</b><span>${new Date().toLocaleDateString(tl('ar-EG-u-nu-latn', 'en-US'), { day: 'numeric', month: 'long', year: 'numeric' })}</span></header><h1>${tl('وردية <span id="hn"></span>', '<span id="hn"></span>’s shift')}</h1><div class="big"><b>${tot}</b><span>${tl(`من 15 نجمة<br>${ok} من 5 خرجوا بحل`, `out of 15 stars<br>${ok} of 5 helped`)}</span></div><p class="ln">${line}</p>${KEYS.map((k) => `<div class="sk"><span>${SKILL[k]}</span>${P[k] === null ? `<i>${tl('لم تظهر اليوم', 'Didn’t come up today')}</i>` : `<i class="bl" style="--v:${P[k]}%;--c:${P[k] < 50 ? '#B5382B' : P[k] < 80 ? '#C4922F' : '#2F7D5B'}">${prev && prev[k] != null ? `<u style="inset-inline-start:${prev[k]}%"></u>` : ''}</i><b>${P[k]}%</b>`}</div>`).join('')}<div class="cs" id="cs"></div><p class="met"><span>${tl(`قابلت ${U.met.length} من ${POOL.length} عميلا`, `You’ve met ${U.met.length} of ${POOL.length} customers`)}</span><i style="--v:${(U.met.length / POOL.length) * 100}%"></i></p><p class="tip"><b>${all ? tl('الوردية القادمة أصعب', 'The next shift is harder') : tl('جرب في الوردية القادمة', 'Try this next shift')}</b>${all ? tl('العملاء يتوترون أسرع، والطابور لا يهدأ.', 'Customers lose patience faster, and the queue never stops.') : TIP[low]}</p><section id="how" hidden><h2>${tl('كيف صممت؟', 'Design notes')}</h2>${how.map((x, i) => `<p><b>${H[i]}</b> ${x}</p>`).join('')}</section><footer>${tl('تصميم محمد أيمن', 'By Muhammed Ayman')}</footer></div>`;
  $('#hn').textContent = U.name;
  if (opened) $('#how').hidden = false;
  const cs = $('#cs');
  for (const p of q) {
    const d = document.createElement('div');
    d.innerHTML = `<canvas width="88" height="88"></canvas><b>${p.c.n}</b><span class="st">${res(p)}</span><svg></svg>`;
    cs.append(d);
    const k = d.firstChild.getContext('2d'),
      m = Person(p.c.id);
    m.heat = p.st === 'done' ? [0, 60, 34, 10][p.score] : p.st === 'lost' ? 96 : p.heat;
    m.blink = 9;
    if (p.score === 3) {
      m.mood = 'happy';
      m.moodT = 9;
    }
    for (let i = 0; i < 50; i++) updatePerson(m, 1 / 60);
    k.fillStyle = '#93ABA6';
    k.fillRect(0, 0, 88, 88);
    drawPerson(k, m, 44, 42 + (m.L.tall || 0) * 0.62, 0.62, 'body');
    if (p.seen > 0) spark(d.lastChild, p);
    else d.lastChild.remove();
  }
  panel(
    'end',
    `<button class="cta" id="again">${all ? tl('وردية أصعب', 'Harder shift') : tl('وردية ثانية', 'Another shift')}</button><div class="row"><button class="sec" id="cp">${tl('نسخ التقرير', 'Copy report')}</button><button class="sec" id="hb">${tl('كيف صممت؟', 'Design notes')}</button><button class="sec lgb" id="lge"></button></div>`,
  );
  chromeUI();
  const pp = $('#paper'),
    roll = pp.firstChild;
  pp.hidden = false;
  const stampIt = () => {
    const e = document.createElement('div');
    e.className = 'rank' + (tot >= GOAL ? ' top' : '');
    e.textContent = R;
    roll.append(e);
  };
  if (first) {
    pp.scrollTop = 0;
    const show = Math.min(roll.offsetHeight, pp.clientHeight);
    let y = show;
    roll.style.transform = `translateY(${show}px)`;
    (async () => {
      if (!RM)
        while (y > 0) {
          y = Math.max(0, y - 16 - Math.random() * 16);
          roll.style.transform = `translateY(${y}px)`;
          snd.print();
          await wait(0.034 + (Math.random() < 0.14 ? 0.09 : 0));
        }
      roll.style.transform = '';
      await wait(0.12);
      if (!roll.isConnected) return;
      RP.done = 1;
      stampIt();
      snd.stamp();
      buzz(35);
      shake(0.7);
      hit = 0.04;
      if (tot >= 6) {
        await wait(0.12);
        snd.win();
        sparks(W / 2, CY * 0.4, tot >= GOAL ? 60 : 26, ['#F0D080', '#7FD1A8', '#FFFDF7', '#7CC0D4'], 420, 8);
      }
    })();
  } else {
    pp.scrollTop = at;
    RP.done = 1;
    stampIt();
  }
  $('#again').onclick = async () => {
    snd.tap();
    pp.hidden = true;
    pp.innerHTML = '';
    panel('blank', '');
    day = dayT = 0;
    mus.on = 1;
    await lift();
    playPanel();
    world.classList.add('on');
    clearNotes();
    shift();
  };
  $('#hb').onclick = () => {
    const h = $('#how');
    h.hidden = !h.hidden;
    if (!h.hidden) h.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' });
  };
  $('#cp').onclick = async () => {
    const t =
      tl(`وردية ${U.name}: ${tot} من 15 (${R})`, `${U.name}’s shift: ${tot} of 15 (${R.replace('\n', ' ')})`) +
      '\n' +
      seen.map((k) => `${SKILL[k]}: ${P[k]}%`).join('\n') +
      `\n${line}`;
    let ok = false;
    try {
      await navigator.clipboard.writeText(t);
      ok = true;
    } catch (e) {
      const a = document.createElement('textarea');
      a.value = t;
      a.style.cssText = 'position:fixed;opacity:0';
      document.body.append(a);
      a.select();
      try {
        ok = document.execCommand('copy');
      } catch (e) {}
      a.remove();
    }
    const q = $('#cp');
    if (q) q.textContent = ok ? tl('تم النسخ', 'Copied') : tl('النسخ غير متاح', 'Can’t copy here');
  };
}
/* تبديل اللغة في أي لحظة: يعاد رسم ما على الشاشة من حالته، واللعب مستمر */
function relang() {
  if (B2.s.t) drop(B2);
  if (B1.s.t && B1.txt) fill(B1, swap(B1.txt));
  document.querySelectorAll('.toast').forEach((e) => e.remove());
  const t = swap(HNT.t),
    sel = HNT.sel,
    up = !$('#hint').hidden;
  if (mode === 'cover') cover();
  else if (mode === 'name') naming();
  else if (mode === 'who') {
    const sel = ui.querySelector('.sel'),
      out = ui.classList.contains('out');
    whoPanel();
    ui.style.animation = 'none';
    if (sel) ui.querySelectorAll('.four button')[sel.dataset.i].classList.add('sel');
    if (out) ui.classList.add('out');
    if (!picked)
      folks.forEach((b, i) => {
        b.x = b.tx = whoX(i);
      });
  } else if (mode === 'end') receiptView(0);
  else if ((mode === 'play' || mode === 'closing') && $('#acts')) {
    const open = !$('#sols').hidden,
      off = [...document.querySelectorAll('#acts .k')].map((b) => b.disabled),
      lock = $('#acts').classList.contains('lock'),
      done = document.querySelector('.seal'),
      p = cur;
    playPanel();
    ui.style.animation = 'none';
    document.querySelectorAll('#acts .k').forEach((b, i) => (b.disabled = off[i]));
    lockUI(lock);
    if (p)
      for (let i = 0; i < p.clues; i++) {
        const e = $('#f' + i);
        e.textContent = p.c.note[i];
        e.className = 'nt on';
      }
    if (done) seal();
    if (open && G && G.act) openSols();
  }
  if (up && t) hint(t, sel);
}
const spark = (s, p) => {
  const w = 300,
    h = 40,
    T = Math.max(8, p.seen),
    X = (t) => (LG ? 5 + (t / T) * (w - 10) : w - 5 - (t / T) * (w - 10)),
    Y = (v) => h - 4 - (v / 100) * (h - 8);
  s.setAttribute('viewBox', `0 0 ${w} ${h}`);
  s.setAttribute('preserveAspectRatio', 'none');
  s.innerHTML = `<path d="M0 ${Y(HOT)}H${w}" stroke="#B5382B" stroke-dasharray="4 4" opacity=".6"/><polyline points="${p.tr.map((q) => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ')}" fill="none" stroke="#17323A" stroke-width="2.200" vector-effect="non-scaling-stroke"/>`;
};

/* ========== الحلقة ========== */
let last = 0,
  steam = 0,
  foot = 0;
function tick(dt) {
  for (const t of timers) t.t -= dt;
  const due = timers.filter((t) => t.t <= 0);
  if (due.length) {
    timers = timers.filter((t) => t.t > 0);
    due.forEach((t) => t.r());
  }
  hallTick(dt);
  objTick(dt);
  shutTick(dt);
  jagTick(dt);
  fxTick(dt);
  if (shut.flip !== signTo) {
    const k = signTo - shut.flip,
      v = dt * 3.6;
    shut.flip = Math.abs(k) < v ? signTo : shut.flip + Math.sign(k) * v;
  }
  if (plateGlow > 0) plateGlow = Math.max(0, plateGlow - dt * 1.5);
  if (shut.y > 0 && shut.y < 1 && Math.random() < dt * 26) snd.gear();
  if (mode === 'cover' || mode === 'name') {
    knockT -= dt;
    if (knockT < 0) {
      knockT = 1.7 + Math.random() * 1.6;
      const x = W * (0.2 + Math.random() * 0.6),
        y = CY * (0.55 + Math.random() * 0.3);
      for (let i = 0; i < 3; i++)
        setTimeout(() => {
          if (mode === 'cover' || mode === 'name') knock(x, y, 0.9);
        }, i * 150);
      if (AC) snd.knock();
    }
  }
  if (G && mode === 'play') {
    if (!solving)
      for (const e of G.step(dt, busy || (G.act && G.act.b && (!G.act.ready || G.act.b.talk > 0)))) {
        if (e.k === 'in') admit(e.p);
        if (e.k === 'lost') lose(e.p);
        if (e.k === 'end' && !tut && !ended) {
          ended = 1;
          closing();
        }
      }
    if (!solving && G.act && G.act !== cur) {
      cur = G.act;
      clearNotes();
      closeSols();
      if (cur.b) toDesk(cur);
      flip($('#no'), cur.no || '--');
    }
    const p = G.act;
    if (p && p.b && !p.ready && p.b.z < 0.1 && !solving) {
      p.ready = 1;
      flip($('#no'), p.no);
      say(p.b, p.c.open);
      if (p.b.heat >= HOT) {
        doAct(p.b, 'slam', 1.15);
      } else doAct(p.b, p.b.prop ? 'show' : 'open', 1.4);
      if (tut) wait(1).then(() => guide('start', p));
      else wait(1.1).then(() => guide('in', p));
    }
    if (!tut) {
      dayT = 0.02 + 0.9 * clamp(G.t / G.shift, 0, 1);
      if (!U.seen.wait && !busy) {
        const q = G.on.find((q) => q !== G.act && q.heat > 62 && q.b && q.b.z < 1.15);
        if (q && $('#hint').hidden) {
          U.seen.wait = 1;
          hint(
            tl(
              `${q.c.nn[0]} ${q.c.f ? 'تنتظر' : 'ينتظر'}. اضغط ${q.c.f ? 'عليها لتطمئنها' : 'عليه لتطمئنه'}`,
              `${q.c.nn[1]} is waiting. Tap to reassure ${q.c.f ? 'her' : 'him'}`,
            ),
          );
        }
      }
    }
    let T = 0;
    for (const q of G.on) T = Math.max(T, q === G.act ? q.heat : q.heat * 0.92);
    mus.ten += ((tut ? 0.1 : T / 100) - mus.ten) * Math.min(1, dt * 1.6);
    cam.z.t = p && p.ready && p.heat >= HOT ? 1.055 : 1;
  }
  day += (dayT - day) * Math.min(1, dt * 6);
  const hr = 9 + 8 * day,
    mm = Math.floor((hr % 1) * 6) * 10;
  const tm = `${((Math.floor(hr) - 1) % 12) + 1}:${String(mm).padStart(2, '0')}`;
  if ($('#tm').textContent !== tm) {
    $('#tm').textContent = tm;
    if (day > 0.8 && mode === 'play') snd.tick();
  }
  for (const b of folks) {
    if (b.p) b.heat += (b.p.heat - b.heat) * Math.min(1, dt * 7);
    if (b.w && b.loop && b.actT <= 0 && !b.talk && Math.random() < dt * 1.4) doAct(b, b.w.a, 1.3 + Math.random());
    const ph = b.ph;
    updatePerson(b, dt);
    if (b.sp > 0.5 && Math.sin(ph) > 0 !== Math.sin(b.ph) > 0) {
      snd.step(b.angry ? 0.24 : 0.06 * (1 - Math.min(0.8, b.z * 0.3)));
      if (b.angry) {
        shake(0.22);
        puff(px(b.x, b.z), CY - 26, 0, -20, 8, '#D9E4E0', 0.4);
      }
    }
  }
  steam -= dt;
  if (steam < 0) {
    steam = 0.16;
    for (const b of folks)
      if (b.heat > 84 && !b.gone && (b.active || b.wait)) {
        const s = per(b.z),
          [X] = headXY(b),
          Y = sy(Yh - 6 * s);
        for (const m of [-1, 1]) puff(X + m * 40 * s, Y, m * 46 * s, -34 * s, 6 * s, '#FFFFFF', 0.7);
      }
  }
  folks = folks.filter(
    (b) =>
      !(
        b.gone &&
        (Math.abs(b.x - b.tx) < 6 || (Math.abs(px(b.x, b.z) - W / 2) > W / 2 + 120 * per(b.z) && Math.sign(b.x) === Math.sign(b.tx)))
      ),
  );
  bubTick(dt);
  spring(cam.x, dt);
  spring(cam.y, dt);
  spring(cam.z, dt);
  cam.sh *= Math.exp(-dt * 5.5);
  for (const i of [0, 1]) {
    const h = $('#h' + i),
      p = G && mode === 'play' && !tut ? G.on.find((q) => q !== G.act && q.slot === i && q.b && q.b.z < 1.4) : null;
    if (!p) {
      if (!h.hidden) h.hidden = true;
      continue;
    }
    h.hidden = false;
    h.p = p;
    const s = per(1),
      X = sx(px(p.b.x, 1)),
      w = Math.max(84, 104 * s);
    h.style.transform = `translate(${X - w / 2}px,${sy(Yh - 118 * s)}px)`;
    h.style.width = w + 'px';
    h.style.height = 270 * s + 'px';
    h.setAttribute('aria-label', tl(`طمئن ${p.c.nn[0]}`, `Reassure ${p.c.nn[1]}`));
  }
}
let knockT = 0.8;
function lose(p) {
  const b = p.b;
  snd.lost();
  buzz([40, 40, 80]);
  U.streak = 0;
  drop(B2);
  world.classList.add('red');
  setTimeout(() => world.classList.remove('red'), 450);
  if (p === cur) {
    closeSols();
    clearNotes();
    hint();
  }
  b.p = null;
  b.heat = 100;
  say(b, tl('يكفي! لن أعود إلى هنا.', 'That’s it! I’m never coming back.'));
  b.active = b.wait = 0;
  doAct(b, 'palms', 0.9);
  solving = p === cur ? 1 : solving;
  const act = p === cur;
  wait(0.75).then(() => {
    leave(b, 'angry');
    if (act) {
      solving = 0;
      busy = 0;
      lockUI(0);
    }
    wait(0.8).then(() => {
      snd.slam();
      shake(0.6);
      jolt(0.35);
    });
  });
}
function draw() {
  c.setTransform(D, 0, 0, D, 0, 0);
  const s = cam.sh * cam.sh * 15,
    q = cam.sh > 0.02 && !RM;
  world.style.transform = q
    ? `translate(${((Math.random() - 0.5) * s).toFixed(1)}px,${((Math.random() - 0.5) * s).toFixed(1)}px) rotate(${((Math.random() - 0.5) * s * 0.05).toFixed(3)}deg)`
    : '';
  const zoom = () => {
      c.translate(W / 2, CY - 10 + cam.y.v);
      c.scale(Z(), Z());
      c.translate(-W / 2, 10 - CY);
    },
    open = shut.y < 1;
  if (open) {
    c.save();
    zoom();
    drawHall();
    const L = [...folks].sort((a, b) => b.z - a.z);
    for (const b of L) {
      const X = px(b.x, b.z),
        k = per(b.z);
      drawPerson(c, b, X, Yh, k, 'body');
      if (b.z > 0.16 || b.gone) {
        drawPerson(c, b, X, Yh, k, 'arms');
      }
    }
    tintHall();
    if (champ && mode === 'closing') drawChamp(-cam.x.v * per(WALL), per(WALL), 1);
    c.restore();
    for (const b of L) if (b.wait && b.p && b.z < 1.5) drawGauge(b, b.heat);
    drawCounterTop();
    for (const b of L)
      if (b.z <= 0.16 && !b.gone)
        for (const a of 'lr') {
          c.save();
          c.beginPath();
          c.rect(-60, -60, W + 120, lerp(BACK, CY + 7, clamp(b.q[a + 't'].v, 0, 1)) + 60);
          c.clip();
          zoom();
          drawPerson(c, b, px(b.x, b.z), Yh, per(b.z), a);
          c.restore();
        }
  }
  if (shut.gap && shut.y >= 1) drawDrum();
  else if (!open) drawCounterTop();
  drawObjects();
  drawShutter();
  drawBubble(B1);
  drawFx();
  drawBubble(B2);
  drawFront();
  if (mode === 'play' && G) drawPulse(G.act && G.act.ready ? G.act : null);
}
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.034, (now - last) / 1000 || 0);
  last = now;
  if (hit > 0) {
    hit -= dt;
    dt *= 0.05;
  }
  tick(dt);
  musicTick();
  draw();
}
$('#mute').onclick = () => {
  setMute(!muted);
  $('#wv').style.display = muted ? 'none' : '';
  $('#mute').setAttribute('aria-pressed', muted);
};
for (const i of [0, 1]) {
  $('#h' + i).onclick = (e) => {
    if (e.currentTarget.p) reassure(e.currentTarget.p);
  };
}
let rz;
addEventListener('resize', () => {
  clearTimeout(rz);
  rz = setTimeout(() => {
    resize();
    if (mode === 'cover' || mode === 'name') shut.gap = Math.round(46 * Math.max(0.9, S0));
    hint();
  }, 80);
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('.lgb');
  if (!b) return;
  audioOn();
  snd.flip();
  setLang(!LG);
});
{
  const a = location.search + location.hash,
    en = /[?&]lang=en|#en\b/.test(a),
    ar = /[?&]lang=ar|#ar\b/.test(a);
  let v = en;
  try {
    if (!en && !ar && localStorage.getItem(LKEY) === 'en') v = 1;
  } catch (e) {}
  setLang(v, 1);
}
resize();
cover();
document.fonts &&
  document.fonts.ready.then(() => {
    paintShutter();
    paintWall();
  });
document.fonts &&
  Promise.all(['الدور', 'QUEUE'].map((x) => document.fonts.load('80px Lalezar', x)))
    .then(() => paintShutter())
    .catch(() => {});
requestAnimationFrame(frame);
