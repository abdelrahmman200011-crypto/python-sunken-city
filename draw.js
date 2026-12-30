// الرسم كله: الخريطة، ومشهد القضية، والمطاردة.
const Draw = (() => {
  const cv = document.getElementById('view'), c = cv.getContext('2d');
  let W = 0, H = 0;
  function size() {
    const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * k; cv.height = H * k; c.setTransform(k, 0, 0, k, 0, 0);
  }
  const rnd = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return n - Math.floor(n); };
  const poly = (pts, fill) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = fill; c.fill(); };
  const oval = (x, y, a, b, fill) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fillStyle = fill; c.fill(); };
  const box = (x, y, w, h, r, fill) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); };
  /* ---------- المدينة الغرقانة: ورق مقصوص فوق بعضه ---------- */
  function columns(col, h, gap, off, w) {
    c.fillStyle = col;
    for (let i = Math.floor(off / gap) - 1; i * gap - off < W + gap; i++) {
      const x = i * gap - off, k = h * (.55 + rnd(i, gap) * .45), broken = rnd(gap, i) > .5;
      c.fillRect(x - w * .75, H - 16, w * 1.5, 20); c.fillRect(x - w / 2, H - k, w, k);
      if (broken) poly([[x - w / 2, H - k + 1], [x + w / 2, H - k + 1], [x + w * .2, H - k - w * .4]], col);
      else { c.fillRect(x - w * .8, H - k - w * .3, w * 1.6, w * .32); c.fillRect(x - w * .62, H - k - w * .05, w * 1.24, w * .2); }
    }
  }
  const seaItems = {
    g(u, t) {
      const b = Math.sin(t / 420) * u * .03; oval(0, u * .3, u * .2, u * .055, '#0d4a5230');
      const ring = (r, q) => Array.from({ length: 8 }, (_, i) => [Math.cos((i + .5) * Math.PI / 4) * r, Math.sin((i + .5) * Math.PI / 4) * r + b - u * .02 + q]);
      poly(ring(u * .25, 0), '#c93b6a'); poly(ring(u * .25, -u * .02), '#f0648c'); poly(ring(u * .14, -u * .02), '#ffc2d2');
    },
    s(u, t) {
      c.lineCap = 'round'; c.lineJoin = 'round';
      const path = q => { c.beginPath(); for (let i = 0; i <= 16; i++) { const x = -u * .24 + i * u * .042, y = q + Math.sin(i * .75 - t / 190) * u * .1 * Math.min(1, i / 4); i ? c.lineTo(x, y) : c.moveTo(x, y); } };
      c.lineWidth = u * .23; c.strokeStyle = '#4a2468'; path(0); c.stroke(); c.lineWidth = u * .15; c.strokeStyle = '#7d46a6'; path(0); c.stroke();
      c.lineWidth = u * .035; c.strokeStyle = '#f7c948'; path(-u * .02); c.stroke();
      oval(-u * .27, 0, u * .17, u * .13, '#4a2468'); oval(-u * .27, 0, u * .13, u * .095, '#7d46a6');
      oval(-u * .3, -u * .04, u * .038, u * .038, '#fff'); oval(-u * .31, -u * .04, u * .018, u * .018, '#1b1024');
      poly([[-u * .43, u * .015], [-u * .3, u * .035], [-u * .33, u * .085]], '#fff');
    },
    r(u) {
      oval(0, u * .3, u * .36, u * .07, '#0d4a5230');
      poly([[-u * .38, u * .28], [-u * .34, -u * .02], [-u * .16, -u * .26], [u * .14, -u * .3], [u * .34, -u * .06], [u * .38, u * .28]], '#3f5f6e');
      poly([[-u * .34, -u * .02], [-u * .16, -u * .26], [u * .14, -u * .3], [u * .02, u * .02]], '#6d919d');
      c.strokeStyle = '#ff7a59'; c.lineWidth = u * .06; c.lineCap = 'round'; c.beginPath();
      for (const [a, b, d, e] of [[.16, .24, .16, -.02], [.16, .12, .28, 0], [.16, .06, .06, -.08]]) { c.moveTo(u * a, u * b); c.lineTo(u * d, u * e); } c.stroke();
    },
    t(u) {
      poly([[-u * .28, u * .3], [-u * .28, -u * .3], [u * .1, -u * .34], [u * .28, -u * .2], [u * .28, u * .3]], '#8fa9a6'); poly([[-u * .23, u * .26], [-u * .23, -u * .25], [u * .08, -u * .29], [u * .23, -u * .17], [u * .23, u * .26]], '#e9f1ea');
      c.fillStyle = '#28606b'; for (let i = 0; i < 4; i++) c.fillRect(-u * .16, -u * .15 + i * u * .1, u * (i % 2 ? .22 : .32), u * .04);
    },
    D(u) {
      box(-u * .46, -u * .5, u * .92, u, u * .12, '#8c3d2b'); box(-u * .4, -u * .44, u * .8, u * .88, u * .1, '#e0704f');
      oval(0, 0, u * .27, u * .27, '#8c3d2b'); oval(0, 0, u * .2, u * .2, '#bff0ea'); c.strokeStyle = '#8c3d2b'; c.lineWidth = u * .05; c.beginPath(); c.moveTo(-u * .2, 0); c.lineTo(u * .2, 0); c.moveTo(0, -u * .2); c.lineTo(0, u * .2); c.stroke();
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) oval(a * u * .31, b * u * .35, u * .04, u * .04, '#ffd9a8');
    },
    E(u, t) {
      const a = .3 + Math.sin(t / 500) * .08; poly([[-u * .5, u * .5], [u * .5, u * .5], [u * .32, -u * 1.3], [-u * .32, -u * 1.3]], `rgba(255,255,240,${a})`); poly([[-u * .32, u * .5], [u * .32, u * .5], [u * .2, -u * 1.3], [-u * .2, -u * 1.3]], `rgba(255,250,205,${a + .2})`);
      oval(0, u * .1, u * .3, u * .3, '#fffbe0');
    },
  };
  function dolphin(u, walk, hurt) {
    const w = Math.sin(walk * 12) * u * .06, back = hurt ? '#d9553f' : '#2f74bd', dark = hurt ? '#a8392a' : '#1f5796';
    const shape = (fill, f) => { c.beginPath(); f(); c.closePath(); c.fillStyle = fill; c.fill(); };
    shape(dark, () => { c.moveTo(-u * .3, w * .5); c.quadraticCurveTo(-u * .4, w - u * .04, -u * .48, w - u * .2); c.quadraticCurveTo(-u * .32, w - u * .16, -u * .3, w); c.quadraticCurveTo(-u * .34, w + u * .12, -u * .47, w + u * .16); c.quadraticCurveTo(-u * .36, w + u * .08, -u * .28, w * .5 + u * .05); });
    shape(dark, () => { c.moveTo(u * .06, -u * .18); c.quadraticCurveTo(-u * .04, -u * .36, -u * .17, -u * .38); c.quadraticCurveTo(-u * .1, -u * .26, -u * .13, -u * .14); });
    shape(back, () => { c.moveTo(-u * .36, w * .6); c.bezierCurveTo(-u * .2, -u * .2, u * .02, -u * .28, u * .2, -u * .2); c.quadraticCurveTo(u * .3, -u * .15, u * .31, -u * .05); c.quadraticCurveTo(u * .4, -u * .06, u * .46, -u * .01); c.quadraticCurveTo(u * .46, u * .04, u * .34, u * .05); c.bezierCurveTo(u * .2, u * .22, -u * .1, u * .2, -u * .36, w * .6); });
    shape('#d6ecf7', () => { c.moveTo(u * .44, u * .025); c.quadraticCurveTo(u * .38, u * .05, u * .33, u * .055); c.bezierCurveTo(u * .2, u * .22, -u * .08, u * .19, -u * .3, w * .6 + u * .03); c.bezierCurveTo(-u * .08, u * .1, u * .1, u * .03, u * .28, u * .02); });
    shape(dark, () => { c.moveTo(u * .08, u * .08); c.quadraticCurveTo(u * .02, u * .26, -u * .12, u * .31); c.quadraticCurveTo(-u * .08, u * .18, -u * .05, u * .08); });
    oval(u * .2, -u * .05, u * .036, u * .036, '#fff'); oval(u * .21, -u * .05, u * .022, u * .022, '#10243f');
  }
  const sea = {
    items: seaItems, hero: dolphin, tiles: ['#fbeed2', '#f7e6c4', '#fdf3de'], joint: '#e3cda0', rim: '#ff7a59', side: '#b8452b', spark: { gem: '#ff9db8', rock: '#6d919d', open: '#ffd9a8' },
    back(t, sx) {
      c.fillStyle = '#a9e4dc'; c.fillRect(-20, -20, W + 40, H + 40);
      ['#8ed6d0', '#6fc4c3', '#55b0b5'].forEach((col, k) => { c.fillStyle = col; const y0 = H * (.24 + k * .2), o = sx * (.15 + k * .1) + k * 90; c.beginPath(); c.moveTo(-20, H + 20); for (let x = -20; x <= W + 20; x += 14) c.lineTo(x, y0 + Math.sin((x + o) / 85 + t / 2600) * 13); c.lineTo(W + 20, H + 20); c.fill(); if (k === 1) columns('#4fa3ab', H * .5, 210, sx * .3 + 60, 40); });
      columns('#378c98', H * .3, 330, sx * .6 + 10, 54);
      c.strokeStyle = '#ffffffa0'; c.lineWidth = 2; for (let i = 0; i < 16; i++) { const r = 3 + rnd(i, 2) * 6, y = H + 20 - ((t * (.02 + rnd(i, 5) * .03) + rnd(i, 9) * H) % (H + 40)), x = ((rnd(i, 1) * W - sx * .5) % W + W) % W; c.beginPath(); c.arc(x + Math.sin(t / 700 + i) * 6, y, r, 0, 7); c.stroke(); }
    },
  };
  const P = sea;

  /* ---------- مؤثرات ---------- */
  let sparks = [], shake = 0, last = 0;
  // المكان بالمربعات في الغرف، وبالبكسل في المطاردة
  function burst(x, y, kind, n = 12) { if (calm) return; for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = 1 + Math.random() * 2.5; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, life: .7, r: .04 + Math.random() * .06, col: P.spark[kind] }); } }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kick = () => { if (!calm) shake = 1; };
  function drawSparks(dt, X, Y, u) { sparks = sparks.filter(s => (s.life -= dt) > 0); for (const s of sparks) { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 4 * dt; c.globalAlpha = Math.min(1, s.life * 2.5); oval(X + s.x * u, Y + s.y * u, s.r * u, s.r * u, s.col); } c.globalAlpha = 1; }
  function begin(t) { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; shake = Math.max(0, shake - dt * 4); c.save(); if (shake) c.translate(Math.sin(t / 14) * shake * 7, Math.cos(t / 11) * shake * 5); return dt; }
  const code = (px, w = 400) => { c.font = `${w} ${px}px JB,Marhey,Plex,Consolas,monospace`; c.direction = 'ltr'; c.textAlign = 'center'; c.textBaseline = 'middle'; };

  /* ---------- مباني المدينة: القاعدة عند y=0 والعرض تقريبًا 1 ---------- */
  const rows = (lit, xs, ys, w, h, r = 0) => xs.forEach(x => ys.forEach(y => box(x - w / 2, y, w, h, r, lit ? '#ffe28a' : '#1d5b69')));
  const build = {
    dock(l, t) { box(-.5, -.12, 1, .1, .02, '#8c3d2b'); for (const x of [-.4, -.13, .13, .4]) box(x - .03, -.12, .06, .14, 0, '#6b2b1e'); box(-.42, -.52, .4, .42, .03, '#ffd9a8'); poly([[-.48, -.5], [-.22, -.72], [.04, -.5]], '#ff7a59'); rows(l, [-.31, -.13], [-.4], .1, .13, .02); const b = Math.sin(t / 700) * .015; poly([[.08, -.26 + b], [.48, -.26 + b], [.4, -.12 + b], [.16, -.12 + b]], '#2f74bd'); box(.2, -.36 + b, .16, .1, .02, l ? '#ffe28a' : '#fdf6ea'); },
    power(l, t) { box(-.45, -.45, .56, .45, .03, '#fdf3de'); box(-.45, -.45, .56, .07, .02, '#ff7a59'); rows(l, [-.34, -.17, 0], [-.3], .1, .18, .02); for (const x of [.2, .38]) { poly([[x - .08, 0], [x - .05, -.7], [x + .05, -.7], [x + .08, 0]], '#c98f6b'); box(x - .06, -.62, .12, .07, 0, '#b8452b'); if (l) oval(x + Math.sin(t / 600 + x) * .03, -.8, .06, .05, '#ffffff90'); } poly([[-.14, -.8], [-.26, -.6], [-.18, -.6], [-.24, -.47], [-.06, -.66], [-.15, -.66]], l ? '#ffe28a' : '#1d5b69'); },
    radio(l, t) { poly([[-.26, 0], [-.05, -.72], [.05, -.72], [.26, 0], [.17, 0], [0, -.55], [-.17, 0]], '#b8452b'); for (const y of [-.18, -.38]) box(-.17 - y * .28 - .06, y, .34 + y * .56 + .12, .04, 0, '#ff7a59'); box(-.5, -.24, .3, .24, .03, '#fdf3de'); rows(l, [-.41, -.29], [-.17], .07, .09, .01); oval(0, -.76, .05, .05, l ? '#ffe28a' : '#1d5b69'); if (l) { c.strokeStyle = '#ffe28a'; c.lineWidth = .025; for (const r of [.13, .22]) { c.beginPath(); c.arc(0, -.76, r + Math.sin(t / 400) * .01, -.9, .9); c.stroke(); c.beginPath(); c.arc(0, -.76, r + Math.sin(t / 400) * .01, Math.PI - .9, Math.PI + .9); c.stroke(); } } },
    port(l, t) { box(-.5, -.16, .3, .16, .01, '#ff7a59'); box(-.18, -.16, .3, .16, .01, '#2f74bd'); box(-.36, -.33, .3, .16, .01, '#f7c948'); box(.22, -.75, .07, .75, 0, '#8c3d2b'); box(-.3, -.76, .78, .07, 0, '#b8452b'); box(.17, -.62, .17, .15, .02, l ? '#ffe28a' : '#fdf3de'); const h = .14 + Math.sin(t / 900) * .03; box(-.215, -.7, .02, h, 0, '#12323c'); box(-.27, -.7 + h, .13, .08, .01, '#e0704f'); },
    museum(l) { box(-.5, -.07, 1, .07, 0, '#e3cda0'); box(-.44, -.13, .88, .06, 0, '#f7e6c4'); for (const x of [-.36, -.18, 0, .18, .36]) box(x - .045, -.46, .09, .34, .01, '#fdf6ea'); rows(l, [-.27, -.09, .09, .27], [-.4], .06, .27); box(-.46, -.52, .92, .07, 0, '#f7e6c4'); poly([[-.5, -.51], [0, -.78], [.5, -.51]], '#ff7a59'); oval(0, -.6, .06, .06, l ? '#ffe28a' : '#8c3d2b'); },
    records(l) { box(-.4, -.72, .8, .72, .03, '#c98f6b'); box(-.45, -.76, .9, .08, .02, '#8c3d2b'); for (const x of [-.32, -.09, .14]) for (const y of [-.62, -.44, -.26]) { box(x, y, .19, .14, .015, '#fdf3de'); box(x + .06, y + .05, .07, .04, .01, l ? '#e0a020' : '#1d5b69'); } box(-.08, -.1, .16, .1, 0, '#6b2b1e'); },
    workshop(l, t) { box(-.46, -.4, .92, .4, .02, '#fdf3de'); poly([[-.46, -.4], [-.46, -.6], [-.16, -.4], [-.16, -.6], [.14, -.4], [.14, -.6], [.46, -.4]], '#2c8a96'); rows(l, [-.3, -.08], [-.3], .14, .14, .02); c.save(); c.translate(.26, -.2); c.rotate(l ? t / 1200 : .2); for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); box(-.035, -.19, .07, .08, .01, '#b8452b'); } oval(0, 0, .14, .14, '#ff7a59'); oval(0, 0, .055, .055, l ? '#ffe28a' : '#fdf3de'); c.restore(); },
    factory(l, t) { box(-.5, -.34, .62, .34, .02, '#f7e6c4'); c.beginPath(); c.ellipse(-.19, -.34, .31, .2, 0, Math.PI, 0); c.fillStyle = '#ff7a59'; c.fill(); rows(l, [-.39, -.19, .01], [-.24], .11, .12, .02); const b = Math.sin(t / 800) * .02; oval(.3, -.2 + b, .2, .1, '#f7c948'); box(.24, -.38 + b, .1, .12, .02, '#e0a020'); box(.32, -.42 + b, .02, .08, 0, '#8c3d2b'); oval(.38, -.2 + b, .045, .045, l ? '#ffe28a' : '#1d5b69'); poly([[.12, -.2 + b], [.05, -.28 + b], [.05, -.12 + b]], '#e0a020'); },
    heart(l, t, power = 0) {
      if (power) { for (const s of [-1, 1]) { const a = Math.sin(t / 2200) * .16; const g = c.createLinearGradient(0, 0, s * 2.4, 0); g.addColorStop(0, `rgba(255,240,170,${.25 + power * .5})`); g.addColorStop(1, 'rgba(255,240,170,0)'); poly([[0, -1.42], [s * 2.4, -1.62 + a - .32], [s * 2.4, -1.62 + a + .32]], g); } }
      poly([[-.42, 0], [-.3, -.16], [.3, -.16], [.42, 0]], '#8c3d2b'); poly([[-.27, -.16], [-.16, -1.26], [.16, -1.26], [.27, -.16]], '#fdf6ea');
      for (const [y, h] of [[-.42, .2], [-.84, .2]]) { const f = q => .16 + (q + 1.26) * .1; poly([[-f(y), y], [-f(y - h), y - h], [f(y - h), y - h], [f(y), y]], '#ff7a59'); }
      box(-.06, -.34, .12, .18, .06, '#6b2b1e'); rows(l || power > .3, [0], [-.74], .08, .12, .04); box(-.22, -1.31, .44, .06, .01, '#8c3d2b'); box(-.13, -1.52, .26, .22, .02, power ? '#fff3b8' : '#1d5b69'); poly([[-.18, -1.51], [0, -1.7], [.18, -1.51]], '#b8452b');
    },
  };
  function put(kind, x, y, u, lit, t, power) { c.save(); c.translate(x, y); c.scale(u, u); build[kind](lit, t, power); c.restore(); }
  function ground(y) { c.fillStyle = '#f7e6c4'; c.beginPath(); c.moveTo(-20, H + 20); for (let x = -20; x <= W + 20; x += 20) c.lineTo(x, y + Math.sin(x / 130) * 7); c.lineTo(W + 20, H + 20); c.fill(); c.fillStyle = '#e8cf9c'; for (let i = 0; i < W / 40; i++) oval(rnd(i, 3) * W, y + 16 + rnd(i, 4) * Math.max(10, H - y - 20), 3 + rnd(i, 6) * 4, 1.6, '#e3c78f'); }

  // spots: [{ kind, x, y, u, lit, on }] من مكان الأزرار، hero: {x, y, flip}
  function map(spots, hero, power, t) {
    begin(t); P.back(t, 0);
    for (const s of spots) { const w = s.u * .72; if (s.kind !== 'heart') { oval(s.x, s.y + 5, w, s.u * .13, '#c9a566'); oval(s.x, s.y, w, s.u * .12, '#f7e6c4'); } }
    const h = spots.find(s => s.kind === 'heart'); if (h) { oval(h.x, h.y + 6, h.u * .95, h.u * .16, '#c9a566'); oval(h.x, h.y, h.u * .95, h.u * .15, '#f7e6c4'); put('heart', h.x, h.y, h.u, h.lit, t, power); }
    for (const s of spots) if (s.kind !== 'heart') put(s.kind, s.x, s.y, s.u, s.lit, t);
    c.save(); c.translate(hero.x, hero.y + Math.sin(t / 420) * 5); if (hero.flip) c.scale(-1, 1); P.hero(78, t / 1100, false); c.restore(); c.restore();
  }
  // s: { kind, lit: [null|true|false], shot: null|{ i, p }, gap: 0..3, hurt, won }
  function scene(s, t) {
    const dt = begin(t); P.back(t, 120); const gy = H - 34; ground(gy);
    const u = Math.min(H * .74, W * .3), bx = W * .76, hx = W * .34, hy = H * .5;
    put(s.kind, bx, gy + 4, s.kind === 'heart' ? u * .56 : u, s.won, t, s.won ? 1 : 0);
    const n = s.lit.length, gap = Math.min(46, W * .5 / n), mid = Math.min(bx, W - 26 - (n - 1) / 2 * gap), lx = i => mid + (i - (n - 1) / 2) * gap, ly = 30;
    c.strokeStyle = '#12323c'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx(0), ly); c.lineTo(lx(n - 1), ly); c.stroke();
    s.lit.forEach((v, i) => { const r = Math.min(15, gap * .36); if (v) oval(lx(i), ly, r * 1.7, r * 1.7, '#ffe28a70'); oval(lx(i), ly, r + 3, r + 3, '#12323c'); oval(lx(i), ly, r, r, v === true ? '#ffe28a' : v === false ? '#d9432f' : '#3b7c88'); if (v === false) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx(i) - 5, ly - 5); c.lineTo(lx(i) + 5, ly + 5); c.moveTo(lx(i) + 5, ly - 5); c.lineTo(lx(i) - 5, ly + 5); c.stroke(); } });
    const eel = Math.min(H * .34, W * .12), ex = hx - eel * 1.1 - (hx - eel * 1.6) * (s.gap / 3) * .9;
    if (!s.won) { c.save(); c.translate(ex, hy + 14); c.scale(-1.5, 1.5); P.items.s(eel, t * 1.3); c.restore(); }
    c.save(); c.translate(hx, hy + Math.sin(t / 420) * 5); P.hero(Math.min(H * .46, W * .2), t / 1000, s.hurt); c.restore();
    if (s.shot) { const p = s.shot.p, x0 = hx + 40, x = x0 + (lx(s.shot.i) - x0) * p, y = hy + (ly - hy) * p - Math.sin(p * Math.PI) * 26; oval(x, y, 11, 11, '#ffffff90'); oval(x, y, 7, 7, '#ff9db8'); }
    drawSparks(dt, 0, 0, 40); c.restore(); s.at = i => [lx(i) / 40, ly / 40];
  }

  /* ---------- المطاردة ---------- */
  const geo = () => { const top = 118, gap = Math.min(150, (H - top - 40) / 3), u = Math.min(gap * .86, W / 6, 112), y0 = top + (H - top - 20 - gap * 3) / 2 + gap / 2; return { top, gap, u, hx: Math.max(W * .3, u * 2), y: l => y0 + l * gap }; };
  function sparkAt(s, kind, n) { const g = geo(); burst(g.hx / g.u, g.y(s.y) / g.u, kind, n); }
  const laneAt = y => { const g = geo(); return Math.max(0, Math.min(2, Math.round((y - g.y(0)) / g.gap))); };
  function chase(s, t) {
    const dt = begin(t), g = geo(), { u, gap, hx } = g, X = x => hx + (x - s.x) * u * 1.25;
    P.back(t, s.x * u);
    for (let l = 0; l < 3; l++) { c.fillStyle = P.side; c.fillRect(-20, g.y(l) + gap * .4, W + 40, 10); c.fillStyle = P.rim; c.fillRect(-20, g.y(l) + gap * .4, W + 40, 4); }
    const gate = s.gates.find(k => !k.seen), ex = X(s.end);
    if (ex < W + u * 2) { c.save(); c.translate(ex, g.y(1)); c.scale(2, 2.4); P.items.E(u, t); c.restore(); }
    for (const o of s.objs) { const x = X(o.x); if (o.gone || x < -u || x > W + u) continue; c.save(); c.translate(x, g.y(o.lane)); P.items[o.type](o.type === 'g' ? u * .75 : u, t + o.x * 90); c.restore(); }
    for (const k of s.gates) {
      const near = X(k.x); if (near < -u * 3 || (k !== gate && !k.seen)) continue;
      for (let l = 0; l < 3; l++) {
        if (k.seen && k.pick === l && k.labels[l] === k.right) continue;
        const fs = Math.max(14, Math.min(22, W / 34)); code(fs); const tw = Math.min(W * .5, c.measureText(k.labels[l]).width + 28), x = k.seen ? near : Math.min(near, W - tw / 2 - 10), y = g.y(l);
        if (near < W + u) { c.fillStyle = P.side; c.fillRect(near - 5, y - gap * .4, 10, gap * .8); }
        box(x - tw / 2, y - 23, tw, 46, 8, P.side); box(x - tw / 2 + 3, y - 20, tw - 6, 40, 6, k.seen && k.labels[l] === k.right ? '#bff0c0' : '#fffaf0'); c.fillStyle = '#1d1a26'; c.fillText(k.labels[l], x, y + 1, tw - 16);
      }
    }
    c.save(); c.translate(hx - u * (.95 + s.gapY * .5) - (s.over && s.gap <= 0 ? -u * .5 : 0), g.y(s.y * .85 + .15)); c.scale(-1.75, 1.75); P.items.s(u, t * 1.6); c.restore();
    c.save(); c.translate(hx, g.y(s.y)); c.rotate((s.lane - s.y) * .5); P.hero(u, s.time * 1.2, s.hurt > 0); c.restore();
    drawSparks(dt, 0, 0, u);
    // السؤال والعدّاد
    const q = gate ? gate.q : s.over ? '' : 'على النور!';
    if (q) { code(Math.max(16, Math.min(28, W / 26))); const tw = Math.min(W - 24, c.measureText(q).width + 44); box(W / 2 - tw / 2, 52, tw, 52, 10, '#1d1a26'); c.fillStyle = '#ffe9a8'; if (/[ء-ي]/.test(q)) c.direction = 'rtl'; c.fillText(q, W / 2, 79, tw - 24); c.direction = 'ltr'; }
    for (let i = 0; i < 3; i++) { c.save(); c.translate(30 + i * 34, 28); c.globalAlpha = i < s.gap ? 1 : .22; P.hero(36, 0, false); c.restore(); }
    code(18); c.save(); c.translate(146, 28); P.items.g(38, 0); c.restore(); box(164, 14, 40, 28, 6, '#1d1a26'); c.fillStyle = '#fff'; c.fillText(String(s.gems), 184, 29);
    if (s.noteT > 0 && s.note) { code(20); const tw = c.measureText(s.note).width + 30, y = Math.max(128, g.y(s.y) - u * .75); box(Math.max(6, hx - tw / 2), y - 18, tw, 36, 8, s.hurt > 0 || s.note.startsWith('الصح') ? '#a8321f' : '#17694f'); c.fillStyle = '#fff'; c.direction = 'rtl'; c.fillText(s.note, Math.max(6 + tw / 2, hx), y + 1); }
    if (s.time < 3) { code(17); const m = 'فوق وتحت بالأسهم، أو دوس على المسار', tw = c.measureText(m).width + 30; box(W / 2 - tw / 2, H - 44, tw, 34, 8, '#1d1a26'); c.fillStyle = '#fff'; c.direction = 'rtl'; c.fillText(m, W / 2, H - 26); }
    c.restore();
  }
  size(); addEventListener('resize', size);
  return { map, scene, chase, size, burst, sparkAt, kick, laneAt, clear() { sparks = []; } };
})();
