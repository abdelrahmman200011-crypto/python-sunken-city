const $ = id => document.getElementById(id), KEY = 'python-city-v1';
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
let save = { at: 'dock', done: {}, code: {}, hints: {}, plan: {}, gems: 0, best: {}, used: [], mute: false };
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (_) {} };
const DS = DATA.districts, CASES = DS.flatMap(d => d.cases.map(c => Object.assign(c, { d }))), byId = Object.fromEntries(CASES.map(c => [c.id, c]));
const BOOK = { dock: 'basics', power: 'numbers', radio: 'str', port: 'list', museum: 'set', records: 'dict', workshop: 'builtins', factory: 'oop', heart: 'basics' };
DS.forEach(d => { QUESTIONS[d.id] = d.quiz; });
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const solved = d => d.cases.filter(c => save.done[c.id]).length, full = d => solved(d) === d.cases.length;
const starsOf = c => (save.done[c.id] || []).filter(Boolean).length, wait = ms => new Promise(f => setTimeout(f, ms));
// `كود` جوه الكلام و **تقيل**
function rich(node, text) { node.replaceChildren(...text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map(p => p[0] === '`' ? Object.assign(el('code', p.slice(1, -1)), { dir: 'ltr' }) : p.startsWith('**') ? el('b', p.slice(2, -2)) : p)); return node; }

/* ---------- صوت ---------- */
let audio;
function beep(...notes) {
  if (save.mute) return;
  try { audio = audio || new AudioContext(); for (const [f, at = 0, len = .1, type = 'triangle'] of notes) { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len); } } catch (_) {}
}
const SOUND = { take: () => beep([880], [1175, .07, .15]), open: () => beep([392], [523, .09], [659, .18, .2]), bump: () => beep([110, 0, .18, 'square']), win: () => beep([523], [659, .1], [784, .2], [1047, .3, .4]), lose: () => beep([247, 0, .15], [185, .14, .3]), tick: () => beep([300, 0, .05]) };
const muteUi = () => { $('mute').textContent = save.mute ? 'الصوت مقفول' : 'الصوت شغال'; };
$('mute').onclick = () => { save.mute = !save.mute; keep(); muteUi(); };
const purse = () => { $('purse').textContent = `${Object.keys(save.done).length} من ${CASES.length} قضية · ${save.gems} جوهرة`; };

/* ---------- الخريطة ---------- */
const hero = { x: 0, y: 0, flip: false, set: false }; let spots = [];
$('spots').append(...DS.map(d => { const b = el('button'); b.style.gridArea = d.id; b.dataset.id = d.id; b.onclick = () => { save.at = d.id; keep(); SOUND.tick(); map(); if (innerWidth <= 860) $('mapView').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }; return b; }));
function map() {
  const d = DS.find(x => x.id === save.at) || DS[0];
  for (const b of $('spots').children) { const x = DS.find(k => k.id === b.dataset.id), s = el('span', x.name); s.append(el('small', `${solved(x)}/${x.cases.length}`)); b.replaceChildren(s); b.setAttribute('aria-pressed', x === d); }
  $('dName').textContent = d.name; $('dTopic').textContent = d.topic; $('dIntro').textContent = d.intro; $('dPage').textContent = full(d) ? d.page : '';
  $('dBook').href = '#book-' + BOOK[d.id]; $('dBest').textContent = save.best[d.id] ? `أحسن مطاردة: ${save.best[d.id]} نقطة` : '';
  const next = d.cases.find(c => !save.done[c.id]);
  $('cases').replaceChildren(...d.cases.map(c => { const li = el('li'), a = el('a', c.title, c === next ? 'next' : ''), n = starsOf(c); a.href = '#' + c.id; a.append(el('span', n ? '★'.repeat(n) + '☆'.repeat(3 - n) : c === next ? 'ابدأ' : '', 'st')); li.append(a); return li; }));
  layout();
}
function layout() {
  if (!$('spots').offsetHeight) return; // المباني مخفية وقت المطاردة
  const r = $('stage').getBoundingClientRect();
  spots = [...$('spots').children].map(b => { const q = b.getBoundingClientRect(), d = DS.find(x => x.id === b.dataset.id), big = d.id === 'heart', h = q.height - 44; return { kind: d.kind, x: q.left - r.left + q.width / 2, y: q.top - r.top + h, u: big ? Math.min(h / 1.8, q.width * .8) : Math.min(h / .95, q.width * .78), lit: full(d), id: d.id }; });
}

/* ---------- المحرر ---------- */
const code = $('code'); let cur = null, scene = null, busy = false, leaveTab = false;
const esc = s => s.replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
function paint() {
  const re = /(#[^\n]*)|("[^"\n]*"?|'[^'\n]*'?)|\b(for|in|while|if|elif|else|def|return|and|or|not|is|True|False|None|break|continue|class|self|cls|import|from|as|try|except|finally|raise|with|yield|lambda|nonlocal|global|pass|match|case)\b|\b(\d+)\b|\b([A-Za-z_]\w*)(?=\()/g, src = code.value;
  let html = '', i = 0; for (const m of src.matchAll(re)) { html += esc(src.slice(i, m.index)) + `<span class="${m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'n' : 'f'}">${esc(m[0])}</span>`; i = m.index + m[0].length; }
  $('paint').innerHTML = html + esc(src.slice(i)) + '\n'; $('nums').textContent = src.split('\n').map((_, k) => k + 1).join('\n'); sync();
}
function sync() { $('paint').scrollTop = $('nums').scrollTop = code.scrollTop; $('paint').scrollLeft = code.scrollLeft; $('mark').style.transform = `translateY(${-code.scrollTop}px)`; }
function mark(line, bad) { $('mark').hidden = !line; if (!line) return; const y = 12 + (line - 1) * 26; $('mark').className = bad ? 'bad' : ''; $('mark').style.top = y + 'px'; if (y < code.scrollTop || y + 40 > code.scrollTop + code.clientHeight) code.scrollTop = Math.max(0, y - 80); }
function changed() { save.code[cur.id] = code.value; keep(); mark(0); paint(); }
function insert(t, back = 0) { const a = code.selectionStart; code.setRangeText(t, a, code.selectionEnd, 'end'); code.selectionStart = code.selectionEnd = a + t.length - back; changed(); }
code.addEventListener('input', changed); code.addEventListener('scroll', sync);
code.addEventListener('keydown', e => {
  if (e.key === 'Escape') { leaveTab = true; return; }
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); return; }
  if (e.isComposing || code.readOnly) return;
  const a = code.selectionStart, b = code.selectionEnd, v = code.value, ls = v.lastIndexOf('\n', a - 1) + 1;
  if (e.key === 'Tab' && !leaveTab) {
    e.preventDefault(); let end = v.indexOf('\n', b); if (end < 0) end = v.length;
    if (e.shiftKey || v.slice(a, b).includes('\n')) { const old = v.slice(ls, end), t = old.split('\n').map(l => e.shiftKey ? l.replace(/^ {1,4}/, '') : '    ' + l).join('\n'); code.setRangeText(t, ls, end, 'select'); if (a === b) code.selectionStart = code.selectionEnd = Math.max(ls, a + t.length - old.length); changed(); } else insert('    ');
  } else if (e.key === 'Enter') { e.preventDefault(); const l = v.slice(ls, a); insert('\n' + l.match(/^ */)[0] + (/:\s*(#.*)?$/.test(l) ? '    ' : '')); }
  else if (e.key === 'Backspace' && a === b && a > ls && /^ +$/.test(v.slice(ls, a))) { e.preventDefault(); code.setRangeText('', a - ((a - ls) % 4 || 4), a, 'end'); changed(); }
  if (e.key !== 'Shift') leaveTab = false;
});
$('keys').append(...['⇥', '()', '[]', '{}', '""', ':', '=', '_', '.', ','].map(k => { const b = el('button', k); b.setAttribute('aria-label', k === '⇥' ? 'مسافة بادئة' : k); b.onclick = () => { if (code.readOnly) return; insert(k === '⇥' ? '    ' : k, k.length === 2 ? 1 : 0); code.focus(); }; return b; }));

/* ---------- القضية ---------- */
function openCase(c) {
  cur = c; save.at = c.d.id; keep(); busy = false; code.readOnly = false;
  scene = { kind: c.d.kind, lit: c.tests.map(() => null), shot: null, gap: 3, hurt: false, won: false };
  $('back').textContent = '→ ' + c.d.name; $('cTitle').textContent = c.title; rich($('cAsk'), c.ask);
  code.value = save.code[c.id] ?? c.start; code.scrollTop = 0; mark(0); paint(); say(); closeDebug(); $('results').replaceChildren(); $('reset').textContent = 'ابدأ من جديد';
  plan(); hints(); pyStatus();
}
let order = [];
function plan(fresh = true) {
  const st = save.plan[cur.id] || (save.plan[cur.id] = { got: [], miss: 0 }), steps = cur.plan, can = i => steps.every(([g], j) => g >= steps[i][0] || st.got.includes(j));
  if (fresh) { order = steps.map((_, i) => i); do for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } while (order.length > 1 && order.every((v, i) => v === i)); }
  $('plan').replaceChildren(...st.got.map(i => rich(el('li'), steps[i][1])));
  $('pool').replaceChildren(...order.filter(i => !st.got.includes(i)).map(i => {
    const b = el('button', steps[i][1]);
    b.onclick = () => { if (can(i)) { st.got.push(i); SOUND.take(); keep(); plan(false); } else { st.miss++; keep(); SOUND.bump(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); $('planSay').textContent = 'فيه خطوة لازم تيجي قبلها.'; } };
    return b;
  }));
  $('planSay').textContent = st.got.length === steps.length ? 'الخطة جاهزة. حوّل كل خطوة لكود.' : '';
}
function hints() {
  const n = save.hints[cur.id] || 0;
  $('hints').replaceChildren(...(n ? [rich(el('p'), cur.hint)] : []), ...(n > 1 ? [Object.assign(el('pre', cur.sol), { dir: 'ltr' })] : []));
  $('hint').hidden = n > 0; $('hint').textContent = save.gems >= 5 ? 'تلميح بـ5 جواهر' : 'تلميح (بيشيل نجمة)'; $('give').hidden = n !== 1; $('give').textContent = 'وريني الحل (بيشيل نجمة)';
}
$('hint').onclick = () => { if (save.gems >= 5) { save.gems -= 5; (save.paid = save.paid || {})[cur.id] = 1; } save.hints[cur.id] = 1; keep(); hints(); purse(); };
$('give').onclick = () => { save.hints[cur.id] = 2; if (save.paid) delete save.paid[cur.id]; keep(); hints(); };
let sure = 0;
$('reset').onclick = () => { if (busy) return; if (Date.now() - sure > 4000) { sure = Date.now(); $('reset').textContent = 'الكود هيتمسح. دوس تاني للتأكيد'; return; } sure = 0; $('reset').textContent = 'ابدأ من جديد'; code.value = cur.start; changed(); };
function pyStatus() {
  const m = Py_state(); $('py').textContent = m; if (typeof Py !== 'undefined' && Py.failed && !location.hostname.endsWith('github.io')) { const l = el('a', ' العب النسخة الشغالة من هنا'); l.href = 'https://abdelrahmman200011-crypto.github.io/python-sunken-city/'; l.target = '_blank'; l.rel = 'noopener'; $('py').append(l); } for (const id of ['run', 'step', 'labRun']) $(id).disabled = !!m || busy;
}
function Py_state() { return typeof Py === 'undefined' || (!Py.api && !Py.failed) ? 'بايثون بيتحمّل، أول مرة بس (حوالي 13 ميجا). اقرا المسألة ورتّب خطتك.' : Py.failed ? 'بايثون ماتحمّلش هنا. جرّب تحديث الصفحة.' : ''; }

const ERR = {
  TooLong: ['الكود مش بيخلص', 'فيه تكرار شرطه عمره ما بيبقى غلط، أو الحل بطيء جدًا. اتأكد إن المتغير بيتغيّر جوه الـwhile.'],
  NameError: ['بايثون مش عارف الاسم ده', 'راجع الحروف، وهل المتغير اتعرّف قبل ما تستخدمه؟ ولو ده كلام حطّه بين تنصيص.'],
  SyntaxError: ['الجملة مكتوبة غلط', 'بص على السطر ده واللي قبله: نقطتين ناقصة، قوس أو تنصيص مش مقفول، أو = بدل ==.'],
  IndentationError: ['المسافات مش مظبوطة', 'السطور اللي جوه نفس البلوك لازم تبدأ بنفس عدد المسافات.'],
  TypeError: ['نوع أو عدد القيم غلط', 'يا إما خلطت نوعين زي نص ورقم، يا إما ناديت الدالة بعدد قيم مش مظبوط.'],
  ValueError: ['القيمة مش مناسبة', 'النوع صح بس القيمة نفسها ماتنفعش، زي int("x").'],
  IndexError: ['المكان ده برّه القائمة', 'العد بيبدأ من 0، وآخر عنصر مكانه len ناقص 1. القائمة ممكن تكون فاضية؟'],
  KeyError: ['المفتاح مش في القاموس', 'استخدم get أو اسأل بـin الأول.'],
  AttributeError: ['الاسم ده مش موجود في الكائن', 'راجع اسم الميثود. ولو الكائن None يبقى فيه ميثود زي sort رجّعت None. وفي الكلاس اتأكد من self.'],
  ZeroDivisionError: ['قسمة على صفر', 'فكّر في الحالة اللي العدد فيها صفر أو القائمة فاضية.'],
  RecursionError: ['الدالة بتنادي نفسها للأبد', 'محتاجة شرط توقف. وفي الـsetter خزّن في اسم مختلف زي self._speed.'],
  UnboundLocalError: ['استخدمت المتغير قبل ما ياخد قيمة', 'لو المتغير بتاع الدالة الخارجية، اكتب nonlocal.'],
  NotImplementedError: ['فيه ميثود لسه ماتكتبتش', 'اكتبها في الكلاس الابن.'],
};
function say(title, body, raw) { $('message').replaceChildren(...(title ? [el('strong', title), rich(el('div'), body), ...(raw ? [Object.assign(el('code', raw), { dir: 'ltr' })] : [])] : [])); }
function sayError(e) { const m = ERR[e.type === 'TabError' ? 'IndentationError' : e.type] || ['بايثون وقف هنا', 'اقرا الرسالة الأصلية، غالبًا فيها اسم المشكلة.']; say(m[0] + (e.line ? ` (سطر ${e.line})` : ''), m[1], e.msg ? `${e.type}: ${e.msg}` : ''); mark(e.line, true); }
function card(t, r) {
  const [src, want] = t, d = el('div', null, 'test' + (r.ok ? '' : ' bad')); d.append(el('b', r.ok ? 'صح' : 'غلط'), Object.assign(el('pre', src), { dir: 'ltr' }));
  const dl = el('dl'), row = (k, v) => dl.append(el('dt', k), el('dd', v)); row('المطلوب', want); if (!r.ok) row('طلع', r.err ? r.err.type : r.got); if (r.out) row('print', r.out.trimEnd()); d.append(dl); return d;
}
async function run() {
  if (busy || !Py.api || !cur) return;
  const c = cur, src = code.value; busy = true; code.readOnly = true; pyStatus(); $('run').textContent = 'الآلة شغالة…'; say(); mark(0); closeDebug(); $('results').replaceChildren();
  scene.lit = c.tests.map(() => null); scene.hurt = scene.won = false; await wait(30);
  let res; try { res = Py.call('run_tests', src, JSON.stringify(c.tests)); } catch (e) { res = [{ ok: false, err: { type: 'Error', msg: String(e).slice(-200), line: 0 }, out: '' }]; }
  for (const [i, r] of res.entries()) {
    const t0 = performance.now(), ms = calm ? 0 : 330; SOUND.tick();
    while (cur === c && performance.now() - t0 < ms) { scene.shot = { i, p: (performance.now() - t0) / ms }; await new Promise(f => document.hidden ? setTimeout(f, 30) : requestAnimationFrame(f)); }
    if (cur !== c) { return; }
    scene.shot = null; scene.lit[i] = r.ok; const at = scene.at ? scene.at(i) : [0, 0];
    if (r.ok) { Draw.burst(at[0], at[1], 'open', 10); beep([440 + i * 90, 0, .1]); } else { Draw.kick(); Draw.burst(at[0], at[1], 'rock', 12); SOUND.bump(); }
    if (!r.ok) break;
  }
  busy = false; code.readOnly = false; $('run').textContent = 'شغّل الآلة'; pyStatus();
  const badAt = res.findIndex(r => !r.ok);
  if (badAt < 0) return won(src, res);
  const r = res[badAt], t = c.tests[badAt]; scene.gap = Math.max(0, scene.gap - 1); scene.hurt = true; SOUND.lose(); setTimeout(() => { if (scene) scene.hurt = false; }, 900);
  if (r.err) sayError(r.err);
  else if (r.got === 'None') say('الدالة ماردّتش بحاجة', 'رجعت `None`. غالبًا ناقص `return`، أو كتبت `print` مكانها.');
  else if (r.got === t[1]) say('القيمة شكلها صح بس نوعها مختلف', 'راجع النوع: نص ولا رقم؟ قائمة ولا tuple؟');
  else say(badAt ? `نجح في ${badAt} ووقع في الحالة دي` : 'النتيجة مش هي المطلوبة', 'جرّب «خطوة بخطوة» وشوف قيمة كل متغير وهي بتتغيّر.');
  $('results').replaceChildren(card(t, r), ...res.slice(0, badAt).map((x, i) => card(c.tests[i], x))); lastBad = badAt;
  $('message').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
}
let lastBad = 0;
function won(src, res) {
  scene.won = true; scene.gap = 3; SOUND.win(); for (let i = 0; i < 3; i++) Draw.burst(10 + i * 4, 3, 'gem', 14);
  const st = save.plan[cur.id], got = [true, st.got.length === cur.plan.length && st.miss === 0, !save.hints[cur.id] || !!(save.paid || {})[cur.id]], old = save.done[cur.id], wasFull = full(cur.d);
  save.done[cur.id] = got.map((g, i) => g || !!(old && old[i])); if (!old) save.gems += 5;
  try { save.used = [...new Set([...save.used, ...Py.call('methods_used', src)])]; } catch (_) {}
  keep(); purse(); hints(); lastBad = 0;
  const all = CASES.every(c => save.done[c.id]), done = full(cur.d) && !wasFull, i = CASES.indexOf(cur), next = CASES.slice(i + 1).concat(CASES.slice(0, i)).find(c => !save.done[c.id]);
  $('wTitle').textContent = all && done ? 'النور رجع للمدينة' : done ? `${cur.d.name} نوّر` : 'الآلة اشتغلت';
  $('stars').replaceChildren(...[`نجح في ${res.length} اختبارات`, 'رتّبت الخطة من غير غلط', 'من غير تلميح مجاني'].map((t, k) => el('li', t, got[k] ? '' : 'no')));
  $('wPage').hidden = !done; $('wPage').textContent = done ? cur.d.page : ''; $('model').textContent = cur.sol; $('win').querySelector('details').open = false;
  $('go').textContent = next ? (next.d === cur.d ? 'القضية الجاية: ' : `${next.d.name}: `) + next.title : 'ارجع للخريطة'; $('go').onclick = () => { $('win').close(); location.hash = next ? next.id : 'map'; };
  $('results').replaceChildren(...res.map((x, k) => card(cur.tests[k], x))); $('win').showModal(); $('go').focus();
}
$('stay').onclick = () => $('win').close(); $('run').onclick = run;

/* ---------- خطوة بخطوة ---------- */
let film = null, at = 0;
function closeDebug() { film = null; $('debug').hidden = true; mark(0); }
$('closeDebug').onclick = closeDebug;
$('step').onclick = () => {
  if (busy || !Py.api) return; say(); const t = cur.tests[lastBad] || cur.tests[0], r = Py.call('run_steps', code.value, t[0]);
  if (!r.steps.length) { closeDebug(); if (r.err) sayError(r.err); else say('مفيش خطوات أعرضها', 'اكتب كود جوه الدالة الأول.'); return; }
  film = r; at = 0; $('debug').hidden = false; $('stepTest').textContent = t[0]; show(); $('debug').scrollIntoView({ block: 'nearest' });
};
function show() {
  const s = film.steps[at], p = film.steps[at - 1], old = p && p.fn === s.fn ? p.vars : {}; mark(s.line);
  const rows = Object.entries(s.vars); if ('ret' in s) rows.push(['return', s.ret]);
  $('vars').replaceChildren(...rows.map(([k, v]) => { const tr = el('tr', null, old[k] !== v ? 'new' : ''); tr.append(el('td', k), el('td', v)); return tr; }));
  $('stepNo').textContent = `${at + 1} من ${film.steps.length}` + (film.steps.length === 400 ? ' (أول 400 بس)' : ''); $('prev').disabled = !at; $('nextStep').disabled = at === film.steps.length - 1;
  if (at === film.steps.length - 1 && film.err) sayError(film.err); else say();
}
$('prev').onclick = () => { at--; show(); }; $('nextStep').onclick = () => { at++; show(); };

/* ---------- المطاردة ---------- */
let chaseId = '';
function chase() {
  chaseId = save.at; $('caught').close(); document.body.classList.add('chase'); Draw.clear(); Draw.size(); $('view').focus({ preventScroll: true });
  Chase.start(chaseId, (ok, s) => {
    leave(); const score = s.gems * 10 + s.right * 50, old = save.best[chaseId] || 0; save.gems += s.gems; if (ok && score > old) save.best[chaseId] = score; keep(); purse(); map();
    $('caughtTitle').textContent = ok ? 'هربت!' : 'أبيب مسكك'; $('score').textContent = `${s.right} من ${s.gates.length} بوابات صح. كسبت ${s.gems} جوهرة تشتري بيها تلميحات. ${score} نقطة` + (ok && score > old && old ? '، رقم قياسي جديد.' : '.'); $('caught').showModal();
  });
}
function leave() { Chase.quit(); document.body.classList.remove('chase'); Draw.clear(); Draw.size(); }
$('chase').onclick = $('retry').onclick = chase; $('leave').onclick = () => $('caught').close(); $('skip').onclick = leave;
addEventListener('keydown', e => { if (!Chase.state) return; const d = { ArrowUp: -1, KeyW: -1, ArrowDown: 1, KeyS: 1 }[e.code]; if (d) { e.preventDefault(); if (!e.repeat) Chase.steer(d); } if (e.code === 'Escape') leave(); });
$('view').addEventListener('pointerdown', e => { if (Chase.state) Chase.to(Draw.laneAt(e.clientY - $('view').getBoundingClientRect().top)); });

/* ---------- الكتاب ---------- */
let tab = 'basics';
const nice = n => n.split(/[\s/]+/).map(x => x.replace(/^@|\(\)|^math\.|\W+$/g, ''));
const usedIt = n => nice(n).some(x => x.length > 1 && save.used.includes(x));
$('tabs').append(...DATA.book.map(b => { const t = el('button', b.name); t.dataset.id = b.id; t.onclick = () => { $('search').value = ''; tab = b.id; book(); }; return t; }));
function book() {
  const q = $('search').value.trim().toLowerCase(), list = DATA.book.filter(b => q || b.id === tab).flatMap(b => b.items.map(i => [b, ...i])).filter(([b, n, d, c]) => !q || (n + ' ' + d + ' ' + b.name).toLowerCase().includes(q));
  for (const t of $('tabs').children) t.setAttribute('aria-pressed', !q && t.dataset.id === tab);
  $('entries').replaceChildren(...list.map(([b, n, d, c, o]) => { const a = el('article', null, 'entry'), t = el('button', 'جرّب', 'plain'); t.onclick = () => { $('labCode').value = c; $('labOut').textContent = o; $('lab').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); $('labCode').focus({ preventScroll: true }); }; a.append(el('h3', q ? `${n}  ·  ${b.id}` : n), el('p', d), Object.assign(el('pre', c), { dir: 'ltr' }), Object.assign(el('pre', o, 'o'), { dir: 'ltr' })); if (usedIt(n)) a.append(el('span', 'استخدمتها في حلولك', 'got')); a.append(t); return a; }));
  if (!list.length) $('entries').append(el('p', 'مفيش نتيجة. جرّب اسم الميثود بالإنجليزي أو كلمة تانية.'));
  const every = DATA.book.flatMap(b => b.items); $('found').textContent = `استخدمت ${every.filter(i => usedIt(i[0])).length} من ${every.length}`;
}
$('search').oninput = book;
$('labRun').onclick = () => { if (!Py.api) return; const r = Py.call('run_free', $('labCode').value); $('labOut').textContent = (r.out + (r.err ? `${r.err.type}: ${r.err.msg}${r.err.line ? ` (line ${r.err.line})` : ''}` : '')) || 'مفيش ناتج. استخدم print().'; };

/* ---------- التنقل والرسم ---------- */
function route() {
  const h = decodeURIComponent(location.hash.slice(1)), c = byId[h], b = h.startsWith('book'); if (Chase.state) leave(); for (const d of document.querySelectorAll('dialog[open]')) d.close();
  document.body.classList.toggle('case', !!c); document.body.classList.toggle('book', b); $('mapView').hidden = !!c || b; $('caseView').hidden = !c; $('bookView').hidden = !b;
  for (const a of document.querySelectorAll('nav a')) a.toggleAttribute('aria-current', a.hash === (b ? '#book' : '#map'));
  if (c) openCase(c); else { cur = scene = null; if (b) { if (DATA.book.some(x => 'book-' + x.id === h)) tab = h.slice(5); $('search').value = ''; book(); pyStatus(); } else map(); }
  Draw.size(); scrollTo(0, 0);
}
let then = 0;
function loop(t) {
  const dt = Math.min(.05, (t - then) / 1000), q = calm ? 0 : t; then = t;
  if (Chase.state) { Chase.update(dt); if (Chase.state) Draw.chase(Chase.state, t); }
  else if (scene) Draw.scene(scene, q);
  else if (!$('mapView').hidden && spots.length) {
    const s = spots.find(k => k.id === save.at) || spots[0], tx = s.x + s.u * .1, ty = s.y - s.u * (s.kind === 'heart' ? .62 : .5) - 8, k = hero.set && !calm ? Math.min(1, dt * 3) : 1;
    if (Math.abs(tx - hero.x) > 4) hero.flip = tx < hero.x; hero.x += (tx - hero.x) * k; hero.y += (ty - hero.y) * k; hero.set = true;
    Draw.map(spots, hero, DS.filter(full).length / DS.length, q);
  }
  requestAnimationFrame(loop);
}
function start(data) {
  try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (_) {}
  if (data && data.save) save = { ...save, ...data.save };
  muteUi(); purse(); addEventListener('hashchange', route); route();
  new ResizeObserver(() => { Draw.size(); if (!$('mapView').hidden) layout(); }).observe($('stage')); requestAnimationFrame(loop);
}
window.claude?.hot?.snapshot?.(() => ({ save }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start({});
