/* القواعد: التوتر، والنجوم، وقياس المهارات، واختيار العملاء */

const HOT = 70;
function Engine(list, { shift = 0, arrive = [0, 0, 0, 0, 0], clock = true, pace = 1 } = {}) {
  const cl = (v) => Math.max(4, Math.min(100, v));
  const S = {
    t: 0,
    shift,
    clock,
    q: list.map((c) => ({
      c,
      heat: c.h,
      clues: 0,
      feel: 0,
      out: [],
      st: 'wait',
      score: 0,
      hold: 0,
      held: 0,
      tr: [],
      ev: [],
      seen: 0,
      first: null,
      peak: c.h,
      tried: 0,
      known: null,
    })),
    on: [],
    act: null,
    over: false,
    log: { askHot: 0, blind: 0, spam: 0, wrong: 0, lost: 0, left: 0, held: 0 },
  };
  const next = () => S.q.find((p) => p.st === 'wait'),
    mark = (p, k) => p.ev.push({ t: p.seen, h: p.heat, k });
  const seat = (ev) => {
    let p;
    while ((p = next()) && S.on.length < 3 && (S.on.length === 0 || S.t >= arrive[S.q.indexOf(p)])) {
      p.st = 'on';
      S.on.push(p);
      ev.push({ k: 'in', p });
      if (!S.act) S.act = p;
    }
  };
  const gone = (p, st) => {
    p.st = st;
    p.tr.push([p.seen, p.heat]);
    S.on = S.on.filter((x) => x !== p);
    if (S.act === p) S.act = null;
  };
  S.step = (dt, talk) => {
    const ev = [];
    if (S.over) return ev;
    S.t += dt;
    for (const p of [...S.on]) {
      p.seen += dt;
      if (!p.tr.length || p.seen - p.tr[p.tr.length - 1][0] > 0.25) p.tr.push([p.seen, p.heat]);
      if (!S.clock || (p === S.act && talk)) continue;
      p.hold = Math.max(0, p.hold - dt);
      p.heat += dt * pace * (p === S.act ? 0.4 : p.hold > 0 ? 0.25 : 1.25);
      p.peak = Math.max(p.peak, p.heat);
      if (p.heat >= 100) {
        p.heat = 100;
        gone(p, 'lost');
        S.log.lost++;
        ev.push({ k: 'lost', p });
      }
    }
    seat(ev);
    if (!S.act && S.on.length) S.act = [...S.on].sort((a, b) => b.heat - a.heat)[0];
    if ((!S.on.length && !next()) || (S.clock && S.t >= S.shift)) {
      S.over = true;
      S.log.left = S.q.filter((p) => p.st === 'on' || p.st === 'wait').length;
      ev.push({ k: 'end' });
    }
    return ev;
  };
  S.pick = (p) => {
    if (S.on.includes(p)) S.act = p;
  };
  S.reassure = (p) => {
    if (!S.on.includes(p) || p === S.act) return;
    p.held++;
    p.heat = cl(p.heat - (p.held === 1 ? 9 : 3));
    p.hold = p.held === 1 ? 16 : 8;
    S.log.held++;
    mark(p, 'hold');
  };
  const first = (p, k) => {
    if (p.first === null) p.first = { k, h: p.heat };
  };
  S.feel = () => {
    const p = S.act,
      n = p.feel++;
    first(p, 'feel');
    mark(p, 'feel');
    if (n === 0) p.heat -= p.heat >= 40 ? 36 : 12;
    else if (n === 1) p.heat -= 12;
    else {
      p.heat += 7;
      S.log.spam++;
    }
    p.heat = cl(p.heat);
    return { k: 'feel', n };
  };
  S.ask = () => {
    const p = S.act;
    first(p, 'ask');
    mark(p, 'ask');
    if (p.heat >= HOT) {
      p.heat = cl(p.heat + 11);
      S.log.askHot++;
      p.hotAsk = 1;
      return { k: 'askHot' };
    }
    if (p.clues < 2) {
      p.clues++;
      p.heat = cl(p.heat - 3);
      return { k: 'clue', i: p.clues - 1 };
    }
    p.heat = cl(p.heat + 5);
    return { k: 'askDone' };
  };
  S.fix = (i) => {
    const p = S.act;
    first(p, 'fix');
    p.tried++;
    if (p.known === null) p.known = p.clues;
    if (p.c.fix[i][2]) {
      mark(p, 'ok');
      p.score = p.heat < 40 ? 3 : p.heat < HOT ? 2 : 1;
      p.clean = p.tried === 1;
      gone(p, 'done');
      return { k: 'solved', p };
    }
    mark(p, 'bad');
    p.out.push(i);
    p.heat = cl(p.heat + 26);
    S.log.wrong++;
    if (p.clues < 2) S.log.blind++;
    return { k: 'wrong', i };
  };
  return S;
}
/* اختيار عملاء الوردية من أعلى مهارتين احتياجا. met: من قابلهم اللاعب بالترتيب، فلا يعود أحد قبل أن يظهر الجميع */
function compose(top, pool, met = [], rnd = Math.random) {
  const sh = (a) =>
      a
        .map((v) => [rnd(), v])
        .sort((x, y) => x[0] - y[0])
        .map((v) => v[1]),
    age = (c) => met.indexOf(c.id),
    old = (a) => [...a].sort((x, y) => age(x) - age(y)),
    by = (k) => old(sh(pool.filter((c) => c.k === k))),
    real = top.filter((k) => k !== 'queue'),
    press = top.includes('queue'),
    A = by(real[0] || 'calm');
  let L;
  if (press) {
    const o = ['calm', 'ask', 'limit'].filter((k) => k !== (real[0] || 'calm'));
    L = [...A.slice(0, 3), by(o[0])[0], by(o[1])[0]];
  } else L = [...A.slice(0, 3), ...by(real[1]).slice(0, 2)];
  const fresh = sh(pool.filter((c) => age(c) < 0 && !L.includes(c)));
  L = L.map((c) => (age(c) < 0 || !fresh.length ? c : fresh.shift()));
  L = sh(L);
  const i = L.findIndex((c) => c.h < HOT);
  if (i > 0) L.unshift(L.splice(i, 1)[0]);
  return { list: L, arrive: press ? [0, 1.5, 6, 22, 38] : [0, 3, 14, 30, 46] };
}
/* قياس المهارات الأربع نفسها داخل الوردية */
function perform(G) {
  const lim = (v) => Math.max(0.05, Math.min(1, v)),
    pc = (a, f) => (a.length ? Math.round((a.reduce((s, p) => s + f(p), 0) / a.length) * 100) : null),
    met = G.q.filter((p) => p.first),
    hot = met.filter((p) => p.first.h >= 60);
  return {
    calm: pc(hot, (p) => (p.first.k === 'feel' ? (p.hotAsk ? 0.6 : 1) : p.hotAsk ? 0.05 : 0.35)),
    ask: pc(
      met.filter((p) => p.known !== null),
      (p) => (p.known === 2 ? 1 : p.known === 1 ? 0.45 : 0.1),
    ),
    limit: pc(
      met.filter((p) => p.c.k === 'limit' && p.tried),
      (p) => (p.clean && p.st === 'done' ? 1 : p.st === 'done' ? 0.45 : 0.1),
    ),
    queue: Math.round(
      lim(
        1 - 0.3 * (G.log.lost + G.log.left) - 0.12 * G.q.filter((p) => p.st !== 'lost' && p.peak >= 88).length - (G.log.held ? 0 : 0.12),
      ) * 100,
    ),
  };
}
