// المطاردة: 3 مسارات، صخور وجواهر وبوابات عليها إجابات.
(function (root) {
  root.QUESTIONS = {};

  const SEG = 16, LAST = 7;
  let S = null;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function start(id, done) {
    const objs = [], gates = root.QUESTIONS[id].map((q, i) => ({ x: (i + 1) * SEG, q: q[0], right: q[1], labels: shuffle(q.slice(1)), seen: false }));
    gates.forEach((g, i) => {
      for (const at of [4, 8, 11.5]) {
        const x = i * SEG + at, open = Math.floor(Math.random() * 3), two = i > 0 && at !== 4 && Math.random() < .5;
        for (let l = 0; l < 3; l++) if (l !== open && (two || l === (open + 1) % 3)) objs.push({ x, lane: l, type: 'r' });
        for (let k = 0; k < 2; k++) objs.push({ x: x + k * .9 - .45, lane: open, type: 'g' });
      }
    });
    S = { id, done, objs, gates, x: 0, lane: 1, y: 1, gap: 3, gapY: 3, gems: 0, right: 0, combo: 0, best: 0, note: '', noteT: 0, hurt: 0, end: SEG * gates.length + LAST, time: 0, over: false };
    root.Chase.state = S;
  }
  function steer(d) { if (S && !S.over) S.lane = Math.max(0, Math.min(2, S.lane + d)); }
  function to(l) { if (S && !S.over) S.lane = l; }
  function hit(text) { S.gap--; S.combo = 0; S.hurt = .5; note(text); Draw.kick(); SOUND.bump(); if (S.gap <= 0) finish(false); }
  function note(t) { S.note = t; S.noteT = 1.8; }
  function finish(ok) { if (S.over) return; S.over = true; const s = S; setTimeout(() => { if (S === s) { S = null; root.Chase.state = null; s.done(ok, s); } }, 700); (ok ? SOUND.win : SOUND.lose)(); }
  function update(dt) {
    S.time += dt; S.noteT -= dt; S.hurt -= dt;
    S.y += (S.lane - S.y) * Math.min(1, dt * 14); S.gapY += (S.gap - S.gapY) * Math.min(1, dt * 5);
    if (S.over) return;
    S.x += dt * (2.5 + S.x / S.end * .9);
    const lane = Math.round(S.y);
    for (const o of S.objs) if (!o.gone && Math.abs(o.x - S.x) < .4 && o.lane === lane) {
      o.gone = true;
      if (o.type === 'g') { S.gems++; SOUND.take(); Draw.sparkAt(S, 'gem'); } else { Draw.sparkAt(S, 'rock'); hit('خبطة!'); if (S.over) return; }
    }
    for (const g of S.gates) if (!g.seen && S.x >= g.x) {
      g.seen = true; g.pick = lane;
      if (g.labels[lane] === g.right) { S.right++; S.combo++; S.best = Math.max(S.best, S.combo); S.gap = Math.min(3, S.gap + 1); note(S.combo > 1 ? `صح! ×${S.combo}` : 'صح!'); SOUND.open(); Draw.sparkAt(S, 'gem', 16); }
      else { hit('الصح: ⁨' + g.right + '⁩'); if (S.over) return; }
    }
    if (S.x >= S.end) finish(true);
  }
  root.Chase = { start, steer, to, state: null, update, quit() { S = null; root.Chase.state = null; } };
})(typeof window !== 'undefined' ? window : globalThis);
