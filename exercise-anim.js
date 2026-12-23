/* exercise-anim.js: a grey figure doing a lift, with the muscles it works in red.
   Drawn here in SVG (no images): each movement is two key poses of a jointed
   figure, played back and forth. Seen from the side for presses, rows, curls and
   legs; from the front (or back) for flyes, raises and overhead work, where the
   side view would hide the movement.

   ExAnim.svg(name, opts)      -> static SVG string (the thumbnail)
   ExAnim.play(el, name, opts) -> draws the looping animation into el
   ExAnim.info(name, opts)     -> { muscles:[{k,label,primary}] }
   opts: { muscles:'Chest · Front delts · Triceps', group:'chest', equip:'barbell' } */
(function () {
  'use strict';
  const L = { torso: 50, ua: 29, fa: 27, th: 38, sh: 36, ft: 13 };
  const BODY = '#9aa1ab', FAR = '#646b75', GEAR = '#4a5059', GEAR_HI = '#737b86';
  const RED = '#ef4444', RED2 = '#f59595';
  const r = a => a * Math.PI / 180;
  const V = (a, len, sx) => [Math.cos(r(a)) * len * (sx == null ? 1 : sx), Math.sin(r(a)) * len];
  const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const mul = (p, k) => [p[0] * k, p[1] * k];
  const f1 = n => Math.round(n * 10) / 10;
  const line = (a, b, w, c, op) => '<line x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (op != null ? ' opacity="' + op + '"' : '') + '/>';
  const circ = (p, rad, c, op) => '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + rad + '" fill="' + c + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>';
  const rect = (x, y, w, h, c, rx) => '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + (rx || 2) + '" fill="' + c + '"/>';

  /* ---------- muscles ---------- */
  const MUSCLE_LABEL = { chest: 'Chest', fdelt: 'Front delts', sdelt: 'Side delts', rdelt: 'Rear delts', triceps: 'Triceps', biceps: 'Biceps',
    forearms: 'Forearms', lats: 'Lats', midback: 'Mid back', lowback: 'Lower back', abs: 'Core', quads: 'Quads', glutes: 'Glutes', hams: 'Hamstrings', calves: 'Calves' };
  const WORD = [[/front delt/i, 'fdelt'], [/side delt|lateral delt/i, 'sdelt'], [/rear delt/i, 'rdelt'], [/chest|pec/i, 'chest'], [/tricep/i, 'triceps'],
    [/bicep/i, 'biceps'], [/forearm/i, 'forearms'], [/lat/i, 'lats'], [/mid back|upper back|trap|rhomb/i, 'midback'], [/lower back|erector/i, 'lowback'],
    [/core|abs|oblique/i, 'abs'], [/quad/i, 'quads'], [/glute/i, 'glutes'], [/hamstring/i, 'hams'], [/calf|calves/i, 'calves'], [/delt|shoulder/i, 'fdelt']];
  function parseMuscles(s) {
    const out = [];
    String(s || '').split(/[·,/]|\band\b/).forEach(part => {
      const w = WORD.find(x => x[0].test(part));
      if (w && out.indexOf(w[1]) < 0) out.push(w[1]);
    });
    return out;
  }

  /* ---------- the figure, side view (facing right) ---------- */
  // pose: hip | foot (ankle) | toe anchors the figure; angles in degrees, SVG
  // style (0 = right, 90 = down). ua/fa = near arm, ua2/fa2 = far arm,
  // th/sh = near leg, th2/sh2 = far leg, ft = foot. armRel: arm angles turn with the torso.
  function sidePoints(p, armRel) {
    let hip, knee, ankle, toe;
    const ft = p.ft || 0;
    if (p.toe) { toe = p.toe; ankle = sub(toe, V(ft, L.ft + 2)); knee = sub(ankle, V(p.sh, L.sh)); hip = sub(knee, V(p.th, L.th)); }
    else if (p.foot) { ankle = p.foot; knee = sub(ankle, V(p.sh, L.sh)); hip = sub(knee, V(p.th, L.th)); toe = add(ankle, V(ft, L.ft)); }
    else { hip = p.hip; knee = add(hip, V(p.th, L.th)); ankle = add(knee, V(p.sh, L.sh)); toe = add(ankle, V(ft, L.ft)); }
    const d = V(p.torso, 1);
    const nT = [-d[1], d[0]];
    const sh = add(hip, V(p.torso, 46)), neck = add(hip, V(p.torso, L.torso)), head = add(hip, V(p.torso, L.torso + 13));
    const ra = armRel ? p.torso : 0;
    const ua = p.ua + ra, fa = p.fa + ra;
    const ua2 = (p.ua2 != null ? p.ua2 : p.ua) + ra, fa2 = (p.fa2 != null ? p.fa2 : p.fa) + ra;
    const elbow = add(sh, V(ua, L.ua)), hand = add(elbow, V(fa, L.fa));
    const elbow2 = add(sh, V(ua2, L.ua)), hand2 = add(elbow2, V(fa2, L.fa));
    const th2 = p.th2 != null ? p.th2 : p.th, sh2 = p.sh2 != null ? p.sh2 : p.sh;
    const knee2 = p.th2 != null ? add(hip, V(th2, L.th)) : knee;
    const ankle2 = p.th2 != null ? add(knee2, V(sh2, L.sh)) : ankle;
    const toe2 = p.th2 != null ? add(ankle2, V(p.ft2 != null ? p.ft2 : 0, L.ft)) : toe;
    return { hip, knee, ankle, toe, knee2, ankle2, toe2, sh, neck, head, elbow, hand, elbow2, hand2, d, nT, view: 'side' };
  }
  // a muscle lying along a segment: side +1 = its front, -1 = its back
  function segMuscle(a, b, front, side, off, t0, t1, w, c, op) {
    const v = sub(b, a), len = Math.hypot(v[0], v[1]) || 1;
    const n = front === 'torso' ? [-v[1] / len, v[0] / len] : [v[1] / len, -v[0] / len];
    const o = mul(n, side * off);
    return line(add(add(a, mul(v, t0)), o), add(add(a, mul(v, t1)), o), w, c, op);
  }
  function sideMuscle(k, P, c, op) {
    const T = (s, o, t0, t1, w) => segMuscle(P.hip, P.neck, 'torso', s, o, t0, t1, w, c, op);
    const UA = (s, o, t0, t1, w) => segMuscle(P.sh, P.elbow, 'limb', s, o, t0, t1, w, c, op);
    const TH = (s, o, t0, t1, w) => segMuscle(P.hip, P.knee, 'limb', s, o, t0, t1, w, c, op);
    switch (k) {
      case 'chest': return T(1, 6, .64, .88, 10);
      case 'abs': return T(1, 7, .12, .56, 7);
      case 'lats': return T(-1, 5, .42, .8, 11);
      case 'midback': return T(-1, 6, .78, 1.02, 9);
      case 'lowback': return T(-1, 7, .08, .38, 7);
      case 'glutes': return T(-1, 7, -.1, .1, 13);
      case 'fdelt': return UA(1, 2.5, .02, .3, 10);
      case 'sdelt': return UA(0, 0, .0, .3, 12);
      case 'rdelt': return UA(-1, 2.5, .02, .3, 10);
      case 'biceps': return UA(1, 2.5, .32, .84, 7);
      case 'triceps': return UA(-1, 2.5, .3, .86, 8);
      case 'forearms': return segMuscle(P.elbow, P.hand, 'limb', 0, 0, .1, .6, 7, c, op);
      case 'quads': return TH(1, 3.5, .14, .88, 10);
      case 'hams': return TH(-1, 3.5, .16, .86, 9);
      case 'calves': return segMuscle(P.knee, P.ankle, 'limb', -1, 2.5, .1, .52, 8, c, op);
    }
    return '';
  }
  function drawSide(P, muscles) {
    let s = '';
    // far limbs, behind everything
    s += line(P.hip, P.knee2, 13, FAR) + line(P.knee2, P.ankle2, 10, FAR) + line(P.ankle2, P.toe2, 6, FAR);
    s += line(P.sh, P.elbow2, 10, FAR) + line(P.elbow2, P.hand2, 8, FAR);
    // torso, neck, head
    s += line(P.hip, add(P.hip, mul(P.d, 44)), 24, BODY) + line(P.neck, P.head, 8, BODY) + circ(P.head, 10, BODY);
    // near leg
    s += line(P.hip, P.knee, 15, BODY) + line(P.knee, P.ankle, 11, BODY) + line(P.ankle, P.toe, 7, BODY);
    const legSet = { quads: 1, hams: 1, calves: 1, glutes: 1 };
    muscles.forEach((m, i) => { if (legSet[m] || /chest|abs|lats|midback|lowback/.test(m)) s += sideMuscle(m, P, i === 0 ? RED : RED2, i === 0 ? .95 : .8); });
    // near arm on top
    s += line(P.sh, P.elbow, 11, BODY) + line(P.elbow, P.hand, 9, BODY) + circ(P.hand, 5, BODY);
    muscles.forEach((m, i) => { if (/delt|biceps|triceps|forearms/.test(m)) s += sideMuscle(m, P, i === 0 ? RED : RED2, i === 0 ? .95 : .8); });
    return s;
  }

  /* ---------- the figure, front / back view ---------- */
  // pose: pelvis [x,y]; ua/fa = arm on the viewer's right, mirrored for the left;
  // sx squeezes the arms toward / across the middle (an arm swinging to the front);
  // th/sh = legs, tl = how much of the thigh shows (seated: thighs point at you)
  function frontPoints(p) {
    const P = p.pelvis || [100, 104];
    const N = [P[0], P[1] - 50];
    const sR = [P[0] + 19, N[1] + 6], sL = [P[0] - 19, N[1] + 6];
    const sx = p.sx == null ? 1 : p.sx;
    const m = v => [-v[0], v[1]];
    const eR = add(sR, V(p.ua, L.ua, sx)), hR = add(eR, V(p.fa, L.fa, sx));
    const eL = add(sL, m(V(p.ua, L.ua, sx))), hL = add(eL, m(V(p.fa, L.fa, sx)));
    const tl = p.tl == null ? 1 : p.tl;
    const hipR = [P[0] + 9, P[1]], hipL = [P[0] - 9, P[1]];
    const kR = add(hipR, V(p.th, L.th * tl)), kL = add(hipL, m(V(p.th, L.th * tl)));
    const aR = add(kR, V(p.sh, L.sh)), aL = add(kL, m(V(p.sh, L.sh)));
    return { P, N, sR, sL, eR, hR, eL, hL, hipR, hipL, kR, kL, aR, aL, head: [P[0], N[1] - 13], view: 'front' };
  }
  function frontMuscle(k, F, back, c, op) {
    const both = fn => fn(F.sR, F.eR, F.hR, F.hipR, F.kR, F.aR, 1) + fn(F.sL, F.eL, F.hL, F.hipL, F.kL, F.aL, -1);
    const x = F.P[0], ny = F.N[1], py = F.P[1];
    switch (k) {
      case 'chest': return back ? '' : '<ellipse cx="' + (x + 9) + '" cy="' + (ny + 14) + '" rx="8.5" ry="6.5" fill="' + c + '" opacity="' + op + '"/><ellipse cx="' + (x - 9) + '" cy="' + (ny + 14) + '" rx="8.5" ry="6.5" fill="' + c + '" opacity="' + op + '"/>';
      case 'abs': return back ? '' : line([x, ny + 25], [x, py - 6], 10, c, op);
      case 'lats': return back ? line([x + 12, ny + 15], [x + 6, py - 12], 10, c, op) + line([x - 12, ny + 15], [x - 6, py - 12], 10, c, op)
                                : line([x + 15, ny + 16], [x + 12, ny + 32], 5, c, op) + line([x - 15, ny + 16], [x - 12, ny + 32], 5, c, op);
      case 'midback': return back ? '<path d="M' + x + ' ' + (ny - 3) + ' L' + (x + 16) + ' ' + (ny + 6) + ' L' + x + ' ' + (ny + 30) + ' L' + (x - 16) + ' ' + (ny + 6) + 'Z" fill="' + c + '" opacity="' + op + '"/>'
                                   : line([x + 4, ny], F.sR, 5, c, op) + line([x - 4, ny], F.sL, 5, c, op);
      case 'lowback': return back ? line([x, py - 20], [x, py - 6], 12, c, op) : '';
      case 'glutes': return back ? circ([x + 7, py + 3], 8, c, op) + circ([x - 7, py + 3], 8, c, op) : '';
      case 'fdelt': case 'sdelt': case 'rdelt':
        return both((s, e) => { const v = sub(e, s); return line(s, add(s, mul(v, .28)), 12, c, op); });
      case 'biceps': return both((s, e) => { const v = sub(e, s); return line(add(s, mul(v, .32)), add(s, mul(v, .85)), 7, c, op); });
      case 'triceps': return both((s, e) => { const v = sub(e, s); return line(add(s, mul(v, .3)), add(s, mul(v, .86)), 8, c, op); });
      case 'forearms': return both((s, e, h) => { const v = sub(h, e); return line(add(e, mul(v, .1)), add(e, mul(v, .6)), 7, c, op); });
      case 'quads': return back ? '' : both((s, e, h, hip, k) => { const v = sub(k, hip); return line(add(hip, mul(v, .12)), add(hip, mul(v, .88)), 11, c, op); });
      case 'hams': return !back ? '' : both((s, e, h, hip, k) => { const v = sub(k, hip); return line(add(hip, mul(v, .16)), add(hip, mul(v, .86)), 10, c, op); });
      case 'calves': return both((s, e, h, hip, k, a) => { const v = sub(a, k); return line(add(k, mul(v, .1)), add(k, mul(v, .5)), back ? 8 : 6, c, op); });
    }
    return '';
  }
  function drawFront(F, muscles, back) {
    const x = F.P[0], ny = F.N[1], py = F.P[1];
    let s = '';
    // legs
    s += line(F.hipR, F.kR, 15, BODY) + line(F.kR, F.aR, 11, BODY) + line(F.aR, add(F.aR, [6, 1]), 7, BODY);
    s += line(F.hipL, F.kL, 15, BODY) + line(F.kL, F.aL, 11, BODY) + line(F.aL, add(F.aL, [-6, 1]), 7, BODY);
    // torso: shoulders to waist to hips
    s += '<path d="M' + (x - 19) + ' ' + (ny + 3) + ' L' + (x + 19) + ' ' + (ny + 3) + ' L' + (x + 13) + ' ' + (py - 16) + ' L' + (x + 14) + ' ' + (py + 5) + ' L' + (x - 14) + ' ' + (py + 5) + ' L' + (x - 13) + ' ' + (py - 16) + 'Z" fill="' + BODY + '" stroke="' + BODY + '" stroke-width="7" stroke-linejoin="round"/>';
    s += line([x, ny + 2], [x, ny - 8], 8, BODY) + circ(F.head, 10, BODY);
    muscles.forEach((m, i) => { if (!/delt|biceps|triceps|forearms/.test(m)) s += frontMuscle(m, F, back, i === 0 ? RED : RED2, i === 0 ? .95 : .8); });
    // arms
    s += line(F.sR, F.eR, 11, BODY) + line(F.eR, F.hR, 9, BODY) + circ(F.hR, 5, BODY);
    s += line(F.sL, F.eL, 11, BODY) + line(F.eL, F.hL, 9, BODY) + circ(F.hL, 5, BODY);
    muscles.forEach((m, i) => { if (/delt|biceps|triceps|forearms/.test(m)) s += frontMuscle(m, F, back, i === 0 ? RED : RED2, i === 0 ? .95 : .8); });
    return s;
  }

  /* ---------- equipment ---------- */
  const disc = p => circ(p, 12, GEAR) + '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="12" fill="none" stroke="' + GEAR_HI + '" stroke-width="1.5"/>' + circ(p, 2.5, GEAR_HI);
  const dumb = p => line(add(p, [-7, 0]), add(p, [7, 0]), 4, GEAR_HI) + circ(add(p, [-7, 0]), 5.5, GEAR) + circ(add(p, [7, 0]), 5.5, GEAR);
  const cable = (from, to) => line(from, to, 1.6, GEAR_HI, .9) + circ(from, 4, GEAR) + line(add(to, [0, -4]), add(to, [0, 4]), 4, GEAR_HI);
  function heldSide(P, eq, at) {
    const p = at || P.hand;
    if (eq === 'dumbbell') return dumb(p);
    if (eq === 'barbell') return disc(p);
    if (eq === 'machine') return line(add(p, [0, -6]), add(p, [0, 6]), 5, GEAR_HI);
    return '';
  }
  function heldFront(F, eq) {
    if (eq === 'barbell') {
      const a = F.hL, b = F.hR, v = sub(b, a), len = Math.hypot(v[0], v[1]) || 1, u = mul(v, 1 / len);
      const e1 = sub(a, mul(u, 18)), e2 = add(b, mul(u, 18));
      return line(e1, e2, 3, GEAR_HI) + line(sub(a, mul(u, 12)), sub(a, mul(u, 16)), 14, GEAR) + line(add(b, mul(u, 12)), add(b, mul(u, 16)), 14, GEAR);
    }
    if (eq === 'dumbbell') return [F.hR, F.hL].map(h => line(add(h, [0, -7]), add(h, [0, 7]), 4, GEAR_HI) + rect(h[0] - 5, h[1] - 12, 10, 6, GEAR) + rect(h[0] - 5, h[1] + 6, 10, 6, GEAR)).join('');
    return '';
  }
  const bench = (x1, x2, y) => rect(x1, y, x2 - x1, 7, GEAR, 3) + line([x1 + 10, y + 7], [x1 + 10, 176], 4, GEAR) + line([x2 - 10, y + 7], [x2 - 10, 176], 4, GEAR);
  const floor = '<line x1="8" y1="177" x2="192" y2="177" stroke="' + GEAR + '" stroke-width="1.5" opacity=".6"/>';
  // a pad behind the torso (incline bench, seat back): offset to its back side
  function backPad(P, from, to, off) {
    const b = mul(P.nT, -(off || 14));
    return line(add(add(P.hip, mul(P.d, from)), b), add(add(P.hip, mul(P.d, to)), b), 7, GEAR);
  }

  /* ---------- movements ---------- */
  // each: view, two poses A (start) and B (end), muscles if the name gives none,
  // and the gear drawn behind (back) and in the hands (front)
  const PRESS = ['chest', 'fdelt', 'triceps'];
  const M = {
    bench: { view: 'side', mus: PRESS, eq: 'barbell',
      A: { hip: [118, 118], torso: 180, ua: 30, fa: -78, th: 25, sh: 95 }, B: { ua: -90, fa: -90 },
      back: () => bench(36, 130, 129) },
    incline: { view: 'side', mus: PRESS, eq: 'barbell',
      A: { hip: [122, 128], torso: -150, ua: 15, fa: -80, th: 5, sh: 95 }, B: { ua: -98, fa: -98 },
      back: P => backPad(P, -4, 50) + bench(96, 140, 138) },
    chestpress: { view: 'side', mus: PRESS, eq: 'machine',
      A: { hip: [78, 128], torso: -95, ua: 120, fa: -20, th: 0, sh: 90 }, B: { ua: 0, fa: 0 },
      back: P => backPad(P, -2, 50, 15) + bench(56, 104, 136) + line([44, 30], [44, 176], 5, GEAR) },
    pecdeck: { view: 'front', mus: ['chest', 'fdelt'],
      A: { pelvis: [100, 118], ua: 2, fa: -90, sx: 1, th: 90, sh: 90, tl: .35 }, B: { sx: -.52 },
      back: () => rect(76, 120, 48, 8, GEAR, 3) + line([100, 20], [100, 176], 6, GEAR),
      front: F => line(F.eR, F.hR, 7, GEAR_HI, .9) + line(F.eL, F.hL, 7, GEAR_HI, .9) },
    fly: { view: 'front', mus: ['chest', 'fdelt'],
      A: { ua: -15, fa: -10, sx: 1, th: 92, sh: 90 }, B: { ua: 35, fa: 45, sx: -.55 },
      front: F => cable([190, 18], F.hR) + cable([10, 18], F.hL) },
    revfly: { view: 'back', mus: ['rdelt', 'midback'],
      A: { ua: 4, fa: 4, sx: -.45, th: 92, sh: 90 }, B: { sx: 1 },
      front: F => cable([10, 52], F.hR) + cable([190, 52], F.hL) },
    latraise: { view: 'front', mus: ['sdelt'], eq: 'dumbbell',
      A: { ua: 82, fa: 84, th: 92, sh: 90 }, B: { ua: 2, fa: -2 } },
    frontraise: { view: 'side', mus: ['fdelt'], eq: 'dumbbell',
      A: { foot: [96, 176], torso: -90, ua: 86, fa: 86, th: 90, sh: 90 }, B: { ua: -6, fa: -8 }, back: () => floor },
    ohp: { view: 'front', mus: ['fdelt', 'triceps', 'sdelt'], eq: 'barbell',
      A: { ua: 25, fa: -92, th: 92, sh: 90 }, B: { ua: -78, fa: -86 } },
    ohpSeated: { view: 'front', mus: ['fdelt', 'triceps', 'sdelt'], eq: 'dumbbell',
      A: { pelvis: [100, 122], ua: 25, fa: -92, th: 90, sh: 90, tl: .35 }, B: { ua: -78, fa: -86 },
      back: () => rect(76, 124, 48, 8, GEAR, 3) },
    pushdown: { view: 'side', mus: ['triceps'],
      A: { foot: [96, 176], torso: -88, ua: 95, fa: -50, th: 90, sh: 90 }, B: { ua: 92, fa: 88 },
      front: P => cable([128, 8], P.hand) },
    ohtri: { view: 'side', mus: ['triceps'],
      A: { foot: [104, 176], torso: -84, ua: -100, fa: 100, th: 88, sh: 92, th2: 105, sh2: 95 }, B: { fa: 265 },
      front: P => cable([22, 120], P.hand) },
    skull: { view: 'side', mus: ['triceps'], eq: 'barbell',
      A: { hip: [118, 118], torso: 180, ua: -105, fa: -100, th: 25, sh: 95 }, B: { fa: -186 },
      back: () => bench(36, 130, 129) },
    dip: { view: 'side', mus: ['chest', 'triceps', 'fdelt'],
      A: { hip: [96, 96], torso: -84, ua: 95, fa: 90, th: 100, sh: 150 }, B: { hip: [99.6, 119], torso: -80, ua: 150, fa: 45 },
      back: () => line([86, 108], [120, 108], 5, GEAR) + line([116, 108], [116, 176], 4, GEAR) },
    curl: { view: 'side', mus: ['biceps', 'forearms'], eq: 'dumbbell',
      A: { foot: [96, 176], torso: -90, ua: 92, fa: 88, th: 90, sh: 90 }, B: { ua: 85, fa: -75 }, back: () => floor },
    preacher: { view: 'side', mus: ['biceps', 'forearms'], eq: 'barbell',
      A: { hip: [76, 130], torso: -86, ua: 45, fa: 40, th: 0, sh: 90 }, B: { fa: -95 },
      back: P => line(add(P.sh, [4, 14]), add(P.elbow, [2, 8]), 8, GEAR) + line(add(P.elbow, [-4, 10]), [104, 176], 4, GEAR) + bench(56, 100, 138) },
    pullup: { view: 'front', mus: ['lats', 'biceps', 'midback'], box: '0 -12 204 204',
      A: { pelvis: [100, 113], ua: -72, fa: -82, th: 92, sh: 98 }, B: { pelvis: [100, 66.5], ua: 40, fa: -105 },
      back: () => line([46, 14], [154, 14], 5, GEAR_HI) },
    pulldown: { view: 'front', mus: ['lats', 'biceps', 'midback'],
      A: { pelvis: [100, 128], ua: -72, fa: -82, th: 90, sh: 90, tl: .35 }, B: { ua: 40, fa: -105 },
      back: () => rect(76, 130, 48, 8, GEAR, 3),
      front: F => { const mid = [(F.hR[0] + F.hL[0]) / 2, (F.hR[1] + F.hL[1]) / 2]; return line([100, -4], mid, 1.6, GEAR_HI) + line(add(F.hL, [-14, 2]), add(F.hR, [14, 2]), 4, GEAR_HI); } },
    row: { view: 'side', mus: ['midback', 'lats', 'biceps', 'rdelt'], eq: 'barbell',
      A: { foot: [108, 176], torso: -35, ua: 90, fa: 90, th: 75, sh: 100 }, B: { ua: 195, fa: 75 }, back: () => floor },
    cablerow: { view: 'side', mus: ['midback', 'lats', 'biceps'],
      A: { hip: [62, 150], torso: -70, ua: 5, fa: 0, th: -14, sh: 10 }, B: { torso: -95, ua: 135, fa: 0 },
      back: () => rect(40, 156, 50, 7, GEAR, 3) + line([150, 128], [150, 176], 5, GEAR),
      front: P => cable([186, 150], P.hand) },
    squat: { view: 'side', mus: ['quads', 'glutes', 'hams'], eq: 'barbell', armRel: true, at: P => add(P.sh, mul(P.nT, -8)),
      A: { foot: [100, 176], torso: -88, th: 92, sh: 88, ua: 210, fa: -10 }, B: { torso: -48, th: 15, sh: 112 }, back: () => floor },
    hack: { view: 'side', mus: ['quads', 'glutes'], armRel: true,
      A: { foot: [112, 176], torso: -70, th: 85, sh: 95, ua: 160, fa: -40, ft: -10 }, B: { torso: -60, th: 20, sh: 120 },
      back: P => backPad(P, -6, 54, 15) + line([140, 178], [96, 160], 6, GEAR) },
    legpress: { view: 'side', mus: ['quads', 'glutes'],
      A: { hip: [70, 140], torso: -140, th: -62, sh: 25, ft: -75, ua: 80, fa: 10 }, B: { th: -28, sh: -32, ft: -122 },
      back: P => backPad(P, -6, 52) + line([62, 152], [62, 176], 5, GEAR),
      front: P => { const u = V(50, 17); return line(sub(P.ankle, u), add(P.ankle, u), 6, GEAR_HI); } },
    split: { view: 'side', mus: ['quads', 'glutes', 'hams'], eq: 'dumbbell',
      A: { foot: [118, 176], torso: -88, th: 85, sh: 95, th2: 130, sh2: 120, ft2: 60, ua: 92, fa: 90 }, B: { th: 12, sh: 105, th2: 110, sh2: 175, ft2: 90 },
      back: () => floor },
    rdl: { view: 'side', mus: ['hams', 'glutes', 'lowback'], eq: 'barbell',
      A: { foot: [104, 176], torso: -88, th: 92, sh: 88, ua: 92, fa: 90 }, B: { torso: -12, th: 76, sh: 95, ua: 90, fa: 90 }, back: () => floor },
    deadlift: { view: 'side', mus: ['hams', 'glutes', 'lowback', 'midback'], eq: 'barbell',
      A: { foot: [104, 176], torso: -30, th: 25, sh: 115, ua: 90, fa: 90 }, B: { torso: -88, th: 92, sh: 88 }, back: () => floor },
    hipthrust: { view: 'side', mus: ['glutes', 'hams'], eq: 'barbell', at: P => add(P.hip, [0, -12]),
      A: { foot: [150, 176], torso: -150, th: -35, sh: 75, ua: 50, fa: 20 }, B: { torso: -180, th: 0, sh: 90, ua: 20, fa: -20 },
      back: () => rect(36, 142, 42, 34, GEAR, 3) },
    calf: { view: 'side', mus: ['calves'],
      A: { toe: [112, 168], torso: -90, th: 90, sh: 90, ft: 0, ua: 92, fa: 90 }, B: { ft: 38 },
      back: () => rect(92, 169, 34, 8, GEAR, 2) + floor },
    legext: { view: 'side', mus: ['quads'],
      A: { hip: [80, 124], torso: -95, th: 0, sh: 90, ua: 100, fa: 60 }, B: { sh: -5 },
      back: P => backPad(P, -2, 48, 15) + bench(58, 116, 132),
      front: P => circ(add(P.ankle, [0, -6]), 6, GEAR_HI) },
    legcurl: { view: 'side', mus: ['hams'],
      A: { hip: [80, 124], torso: -100, th: 0, sh: 0, ua: 100, fa: 60 }, B: { sh: 95 },
      back: P => backPad(P, -2, 48, 15) + bench(58, 116, 132), front: P => circ(add(P.ankle, [0, -6]), 6, GEAR_HI) },
    legcurlLying: { view: 'side', mus: ['hams'],
      A: { hip: [96, 122], torso: -4, th: 180, sh: 180, ua: 100, fa: 10 }, B: { sh: 262 },
      back: () => bench(40, 176, 131), front: P => circ(add(P.ankle, [2, -4]), 6, GEAR_HI) },
    cablecrunch: { view: 'side', mus: ['abs'], armRel: true,
      A: { hip: [96, 128], torso: -80, th: 90, sh: 180, ua: 20, fa: 230 }, B: { torso: 15 },
      back: () => floor, front: P => cable([112, 4], P.hand) },
    legraise: { view: 'side', mus: ['abs'],
      A: { hip: [100, 112], torso: -90, ua: -90, fa: -90, th: 90, sh: 90 }, B: { th: -5, sh: 5 },
      back: () => line([70, 10], [150, 10], 5, GEAR_HI) },
    situp: { view: 'side', mus: ['abs'], armRel: true,
      A: { hip: [100, 160], torso: 180, th: -45, sh: 45, ua: 120, fa: -150 }, B: { torso: 238 },
      back: () => rect(30, 167, 150, 6, GEAR, 3) },
    plank: { view: 'side', mus: ['abs'],
      A: { hip: [96, 148], torso: -7, th: 176, sh: 178, ft: 90, ua: 95, fa: 0 }, B: { hip: [96, 144], torso: -9 },
      back: () => floor },
  };

  // name -> movement; the first that matches wins, so specific before general
  const RULES = [
    [/leg press/i, 'legpress'], [/hack/i, 'hack'], [/hip thrust|glute bridge/i, 'hipthrust'],
    [/reverse pec|rear delt|face pull|reverse fly/i, 'revfly'], [/pec ?deck|butterfly|machine fly/i, 'pecdeck'],
    [/lateral raise|side raise|lat raise|y-?raise/i, 'latraise'], [/front raise/i, 'frontraise'],
    [/\bfly|flye|crossover/i, 'fly'], [/skull|lying tri|french press/i, 'skull'],
    [/overhead.*(tri|ext)|tri.*overhead/i, 'ohtri'], [/push-?down|press-?down|tricep|kickback/i, 'pushdown'],
    [/dip/i, 'dip'], [/lying leg curl|ball.*curl|nordic|prone.*curl/i, 'legcurlLying'], [/leg curl|hamstring curl/i, 'legcurl'],
    [/leg ext/i, 'legext'], [/preacher|scott/i, 'preacher'], [/curl/i, 'curl'],
    [/pull-?up|chin-?up/i, 'pullup'], [/pull-?down|lat pull/i, 'pulldown'],
    [/seated.*row|cable row|low row|machine row/i, 'cablerow'], [/row/i, 'row'],
    [/seated.*(shoulder|overhead)|machine shoulder|arnold/i, 'ohpSeated'], [/shoulder press|overhead press|ohp|military|push press/i, 'ohp'],
    [/incline/i, 'incline'], [/chest press|machine press/i, 'chestpress'],
    [/split squat|lunge|bulgarian|step-?up/i, 'split'], [/squat/i, 'squat'],
    [/romanian|rdl|stiff|good morning/i, 'rdl'], [/deadlift/i, 'deadlift'], [/calf|calves/i, 'calf'],
    [/cable crunch|kneeling crunch/i, 'cablecrunch'], [/leg raise|toes.to.bar|knee raise/i, 'legraise'],
    [/plank|ab wheel|rollout/i, 'plank'], [/sit-?up|crunch|twist/i, 'situp'],
    [/bench|press|push-?up/i, 'bench'],
  ];
  // Portuguese gym names (as Hevy and most BR apps write them) -> the English words
  // the rules and the database use. Longest phrases first.
  const PT = [[/voador (na |no )?(maquina|peck? deck)|peck deck/g, 'pec deck'], [/tr[íi]ceps/g, 'triceps'], [/b[íi]ceps/g, 'biceps'], [/curvad[oa]/g, 'bent over'],
    [/eleva[çc][ãa]o lateral/g, 'lateral raise'], [/eleva[çc][ãa]o frontal/g, 'front raise'], [/(crucifixo|voador) invers[oa]/g, 'reverse fly'],
    [/cadeira extensora/g, 'leg extension'], [/mesa flexora/g, 'lying leg curl'], [/cadeira flexora/g, 'seated leg curl'], [/levantamento terra/g, 'deadlift'],
    [/barra fixa/g, 'pull up'], [/face pull/g, 'face pull'], [/puxada/g, 'lat pulldown'], [/remada/g, 'row'], [/rosca/g, 'curl'], [/supino/g, 'bench press'],
    [/desenvolvimento/g, 'shoulder press'], [/agachamento/g, 'squat'], [/afundo|avan[çc]o/g, 'lunge'], [/panturrilha/g, 'calf raise'], [/eleva[çc][ãa]o p[ée]lvica/g, 'hip thrust'],
    [/voador|crucifixo/g, 'fly'], [/paralelas?|mergulho/g, 'dip'], [/abdominal/g, 'crunch'], [/prancha/g, 'plank'], [/inclinad[oa]/g, 'incline'], [/declinad[oa]/g, 'decline'],
    [/halteres?/g, 'dumbbell'], [/barra/g, 'barbell'], [/polia|cabo/g, 'cable'], [/m[áa]quina/g, 'machine'], [/sentad[oa]/g, 'seated'], [/em p[ée]/g, 'standing'],
    [/unilateral/g, 'one arm'], [/martelo/g, 'hammer'], [/franc[êe]s/g, 'overhead triceps extension'], [/testa/g, 'skullcrusher'], [/corda/g, 'rope'], [/b[úu]lgaro/g, 'bulgarian split squat']];
  const PT_FILLER = /\b(com|no|na|nos|nas|de|do|da|em|alta|alto|livre|diret[oa]|tradicional|pegada)\b/g;
  function toEn(name) {
    let s = String(name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    PT.forEach(p => { s = s.replace(p[0], p[1]); });
    return s.replace(PT_FILLER, ' ');
  }
  const BY_GROUP = { chest: 'bench', shoulders: 'ohp', arms: 'curl', back: 'row', legs: 'squat', core: 'situp' };
  function equipFor(name, opts, mv) {
    const s = (toEn(name) + ' ' + (opts.equip || '')).toLowerCase();
    if (/cable|rope|pulley/.test(s)) return 'cable';
    if (/dumbbell|\bdb\b|hammer/.test(s)) return 'dumbbell';
    if (/smith|barbell|\bbb\b|ez|e-z|bar\b|t-bar|landmine/.test(s)) return 'barbell';
    if (/machine|pec deck|butterfly/.test(s)) return 'machine';
    if (/body only|bodyweight|pull-?up|chin|dip|push-?up/.test(s)) return 'none';
    return mv.eq || 'none';
  }
  function resolve(name, opts) {
    opts = opts || {};
    const n = toEn(name);
    const rule = RULES.find(x => x[0].test(n));
    const id = rule ? rule[1] : (BY_GROUP[opts.group] || 'bench');
    const mv = M[id];
    let mus = parseMuscles(opts.muscles);
    if (!mus.length) mus = mv.mus.slice();
    return { id, mv, mus, eq: equipFor(n, opts, mv) };
  }
  function lerpPose(A, B, t) {
    const o = {};
    Object.keys(A).forEach(k => {
      const a = A[k], b = B[k] == null ? a : B[k];
      o[k] = Array.isArray(a) ? [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] : (typeof a === 'number' ? a + (b - a) * t : a);
    });
    return o;
  }
  function frame(R, t) {
    const mv = R.mv, pose = lerpPose(mv.A, mv.B, t);
    let s = '';
    if (mv.view === 'side') {
      const P = sidePoints(pose, mv.armRel);
      if (mv.back) s += mv.back(P);
      s += drawSide(P, R.mus);
      if (R.eq !== 'cable' && R.eq !== 'none') s += heldSide(P, R.eq, mv.at ? mv.at(P) : null);
      if (mv.front) s += mv.front(P);
      else if (R.eq === 'cable') s += cable([P.hand[0] + 40, 176], P.hand);
    } else {
      const F = frontPoints(pose);
      if (mv.back) s += mv.back(F);
      s += drawFront(F, R.mus, mv.view === 'back');
      if (mv.front) s += mv.front(F);
      else if (R.eq === 'cable') s += cable([F.hR[0] - 70, 176], F.hR) + cable([F.hL[0] + 70, 176], F.hL);
      else s += heldFront(F, R.eq);
    }
    return s;
  }
  // frame the figure: a square around everything it touches during the rep
  // (the floor line aside), so it fills the thumbnail instead of floating small
  const boxCache = {};
  function fitBox(R) {
    const key = R.id + '|' + R.eq;
    if (boxCache[key]) return boxCache[key];
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    const X = v => { x0 = Math.min(x0, v); x1 = Math.max(x1, v); }, Y = v => { y0 = Math.min(y0, v); y1 = Math.max(y1, v); };
    [0, .25, .5, .75, 1].forEach(t => {
      const str = frame(R, t).split(floor).join('');
      str.replace(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="(-?[\d.]+)" height="(-?[\d.]+)"/g, (m, x, y, w, h) => { X(+x); X(+x + +w); Y(+y); Y(+y + +h); return m; });
      str.replace(/\b(?:x1|x2|cx)="(-?[\d.]+)"/g, (m, v) => { X(+v); return m; });
      str.replace(/\b(?:y1|y2|cy)="(-?[\d.]+)"/g, (m, v) => { Y(+v); return m; });
    });
    const pad = 14, side = Math.max(120, x1 - x0 + pad * 2, y1 - y0 + pad * 2);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    return (boxCache[key] = f1(cx - side / 2) + ' ' + f1(cy - side / 2) + ' ' + f1(side) + ' ' + f1(side));
  }
  const svgOpen = (R, cls) => '<svg class="' + (cls || 'exa') + '" viewBox="' + fitBox(R) + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';

  // the still: close to the hardest point of the rep, where the muscles work most
  function svg(name, opts) { const R = resolve(name, opts); return svgOpen(R, 'exa exa-thumb') + frame(R, opts && opts.t != null ? opts.t : .8) + '</svg>'; }
  // the loop: down and up with a short pause at each end, about 2.6 s a rep
  function play(el, name, opts) {
    const R = resolve(name, opts);
    el.innerHTML = svgOpen(R, 'exa exa-big') + '<g></g></svg>';
    const g = el.querySelector('g');
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { g.innerHTML = frame(R, .8); return () => {}; }
    let raf = 0, t0 = performance.now(), stopped = false;
    const PERIOD = 2600;
    function tick(now) {
      if (stopped || !el.isConnected) return;
      const ph = ((now - t0) % PERIOD) / PERIOD;
      // smooth out-and-back, holding a beat at the start and at the squeeze
      const x = Math.min(1, Math.max(0, (0.5 - 0.5 * Math.cos(ph * 2 * Math.PI)) * 1.16 - 0.08));
      g.innerHTML = frame(R, x * x * (3 - 2 * x));
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => { stopped = true; cancelAnimationFrame(raf); };
  }
  function info(name, opts) {
    const R = resolve(name, opts);
    return { movement: R.id, muscles: R.mus.map((k, i) => ({ k, label: MUSCLE_LABEL[k] || k, primary: i === 0 })) };
  }

  /* ---------- the exercise database (exercise-data.json) ----------
     1,324 lifts: names, target and secondary muscles, equipment, steps. Your
     lift's name is matched to the closest one; its muscles then replace the guess. */
  let DB = null, dbPromise = null;
  // the photo (still) and the animated GIF of each lift, pinned to one version
  const MEDIA = 'https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/7455efae41b330c265e7cd4b78dfa848e7ce5ebd/';
  const STOP = { with: 1, the: 1, on: 1, a: 1, of: 1, and: 1, to: 1, in: 1, grip: 0 };
  const KEEP_S = { press: 1, triceps: 1, biceps: 1, abs: 1, calves: 1, cross: 1, glutes: 1, quads: 1, lats: 1 };
  function norm(s) {
    s = ' ' + toEn(s).replace(/[()\[\],.\/]/g, ' ').replace(/-/g, ' ') + ' ';
    s = s.replace(/ pec deck | butterfly /g, ' lever seated fly ').replace(/ smith machine /g, ' smith ').replace(/ db /g, ' dumbbell ').replace(/ bb /g, ' barbell ')
      .replace(/ ohp /g, ' overhead press ').replace(/ tricep /g, ' triceps ').replace(/ bicep /g, ' biceps ').replace(/ push down /g, ' pushdown ')
      .replace(/ pull ups? /g, ' pull up ').replace(/ chin ups? /g, ' chin up ').replace(/ rdl /g, ' romanian deadlift ').replace(/ ez bar /g, ' ez barbell ')
      .replace(/ ext /g, ' extension ').replace(/ tri /g, ' triceps ').replace(/ machine /g, ' lever ').replace(/ e z /g, ' ez ');
    return s.split(/\s+/).filter(w => w && !STOP[w]).map(w => (w.length > 3 && w.endsWith('s') && !KEEP_S[w]) ? w.slice(0, -1) : w);
  }
  const GROUP_PARTS = { chest: ['chest'], shoulders: ['shoulders'], arms: ['upper arms', 'lower arms'], back: ['back'], legs: ['upper legs', 'lower legs'], core: ['waist'] };
  function loadData(url) {
    if (dbPromise) return dbPromise;
    dbPromise = fetch(url).then(r => r.ok ? r.json() : null).then(j => {
      if (!j || !j.rows) return null;
      DB = j.rows.map(r => ({ name: r[0], target: r[1], secondary: r[2], equipment: r[3], part: r[4], steps: r[5], media: r[6] || null, toks: new Set(norm(r[0])) }));
      return DB;
    }).catch(() => null);
    return dbPromise;
  }
  // lifts pinned to one entry, chosen by eye from reference pictures: the closest
  // look wins over the closest name
  // [name pattern, entry, unless, muscles if the move works them differently]
  const PINNED = [
    // JM press on the inner chest press machine: elbows down, pressing forward, so triceps lead
    [/\bjm press/, 'machine inner chest press', null, ['triceps', 'chest', 'fdelt']],
    [/bayesian/, 'cable one arm curl'],
    [/\bv\s?(grip|bar|handle)|triangle|triangulo/, 'cable low seated row'],
    [/lateral raise/, 'lever lateral raise', /rear|front|cable|band|landmine|lying|incline/],
    [/shoulder press/, 'lever shoulder press v. 3', /smith|barbell|band|cable|arnold|one arm|push press|curl/],
  ];
  const lookCache = {};
  function lookup(name, group) {
    if (!DB) return null;
    const key = name + '|' + (group || '');
    if (key in lookCache) return lookCache[key];
    const en = toEn(name);
    const pin = PINNED.find(p => p[0].test(en) && !(p[2] && p[2].test(en)));
    const pinned = pin && DB.find(d => d.name === pin[1]);
    if (pinned) return (lookCache[key] = pin[3] ? Object.assign({}, pinned, { pinMus: pin[3] }) : pinned);
    const q = norm(name), qs = new Set(q), parts = GROUP_PARTS[group];
    let best = null, bestScore = 0;
    DB.forEach(d => {
      let hit = 0; qs.forEach(w => { if (d.toks.has(w)) hit++; });
      if (!hit) return;
      const cov = hit / qs.size, extra = d.toks.size - hit;
      let sc = cov - 0.1 * extra;
      if (parts) sc += parts.indexOf(d.part) >= 0 ? 0.12 : -0.35;
      if (sc > bestScore) { bestScore = sc; best = d; }
    });
    return (lookCache[key] = bestScore >= 0.5 ? best : null);
  }
  // the database's words for muscles -> the figure's
  const DB_MUSCLE = [[/rear delt/i, 'rdelt'], [/lateral delt|side delt/i, 'sdelt'], [/pectoral|chest/i, 'chest'], [/^lats$|latissimus/i, 'lats'],
    [/upper back|rhomboid|^back$|trap|levator/i, 'midback'], [/lower back|spine/i, 'lowback'], [/tricep/i, 'triceps'], [/bicep|brachialis/i, 'biceps'],
    [/forearm|wrist|grip/i, 'forearms'], [/^abs$|abdominal|core|oblique|lower abs/i, 'abs'], [/quad/i, 'quads'], [/glute|abductor/i, 'glutes'],
    [/hamstring/i, 'hams'], [/calves|calf|soleus/i, 'calves'], [/delt|shoulder/i, 'fdelt']];
  function dbMuscles(rec, liftName) {
    if (rec.pinMus) return rec.pinMus.slice();
    const out = [];
    const put = m => { const w = DB_MUSCLE.find(x => x[0].test(m)); let k = w && w[1]; if (!k) return;
      // "delts" alone: which head depends on the move
      if (k === 'fdelt' && /^delts$|deltoids|shoulders/i.test(m)) k = /lateral|side|upright/i.test(toEn(liftName)) ? 'sdelt' : /rear|reverse|face pull/i.test(toEn(liftName)) ? 'rdelt' : 'fdelt';
      if (out.indexOf(k) < 0) out.push(k); };
    put(rec.target); (rec.secondary || []).forEach(put);
    return out;
  }
  // everything the database says about a lift, or null if it has no close match
  function details(name, opts) {
    opts = opts || {};
    const rec = lookup(name, opts.group);
    if (!rec) return null;
    return { name: rec.name, equipment: rec.equipment, steps: rec.steps || [], muscles: dbMuscles(rec, name),
      img: rec.media ? MEDIA + 'images/' + rec.media + '.jpg' : null, gif: rec.media ? MEDIA + 'videos/' + rec.media + '.gif' : null };
  }
  // the database's muscles win over the library's string and the movement's guess
  const _resolve = resolve;
  resolve = function (name, opts) {
    const R = _resolve(name, opts);
    const d = details(name, opts);
    if (d && d.muscles.length) R.mus = d.muscles.slice(0, 5);
    return R;
  };
  window.ExAnim = { svg, play, info, loadData, details, ready: () => !!DB, _moves: Object.keys(M) };
})();
