import { paint } from '../../src/film.js'
const $ = s => document.querySelector(s), PRESETS = window.PRESETS
const ta = $('textarea'), pre = $('.editor pre'), say = $('.say'), nav = $('nav'), cv = $('canvas'), ctx = cv.getContext('2d'), time = $('#time'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches
let source = '', film = null, frame = 0, index = null, playing = 0, holds = [], locks = new Set(), names = [], hits = [], undo = [], current = null, timer
let goal = null, drag = null, dots = null, target = null, hover = null, offers = [], scale = 1
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

// ---- the worker ----
let worker, n = 0, waiting = new Map(), dog
function hire() {
  worker?.terminate(); waiting.clear()
  worker = new Worker(URL.createObjectURL(new Blob([window.WORKER], { type: 'text/javascript' })))
  worker.onmessage = e => { const f = waiting.get(e.data.id); if (!f) return; waiting.delete(e.data.id); if (!waiting.size) clearTimeout(dog); if (e.data.crash) console.error(e.data.crash); f(e.data) }
}
const ask = (type, m = {}) => new Promise(done => {
  const id = ++n; waiting.set(id, done); worker.postMessage({ id, type, ...m }); clearTimeout(dog)
  dog = setTimeout(() => { hire(); drag = null; tell('<p>This took too long, so it was stopped.</p>'); if (film) load(film.source, { quiet: true }) }, 12000)
})

// ---- the code ----
const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|\b(const|let|var|function|return|for|of|in|if|else|while|do|new|class|extends|this|async|await|try|catch|finally|throw|switch|case|break|continue|typeof|null|undefined|true|false)\b|(\b\d[\d_.]*(?:e[+-]?\d+)?\b)/g
function show(src) {
  source = src; if (ta.value !== src) ta.value = src
  let h = '', at = 0, m; const plain = (a, b) => { // `a` to `b` of the source, with the changed numbers marked
    let out = ''; for (const c of hits) if (c.start >= a && c.end <= b) { out += esc(src.slice(a, c.start)) + `<mark>${esc(src.slice(c.start, c.end))}</mark>`; a = c.end } return out + esc(src.slice(a, b))
  }
  hits.sort((a, b) => a.start - b.start); TOK.lastIndex = 0
  while ((m = TOK.exec(src))) { h += plain(at, m.index) + `<span class="${m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n'}">${plain(m.index, TOK.lastIndex)}</span>`; at = TOK.lastIndex }
  pre.innerHTML = h + plain(at, src.length) + '\n'
}
const reveal = () => { const m = pre.querySelector('mark'), b = $('.editor'); if (m && b.scrollHeight > b.clientHeight + 4) { const y = m.offsetTop; if (y < b.scrollTop || y > b.scrollTop + b.clientHeight - 30) b.scrollTop = y - 60 } }
const tell = html => { say.innerHTML = html }
const label = c => c.label ? `<code>${esc(c.label)}</code>` : `the ${esc(c.before)} on line ${c.line}`
const changed = l => l.map(c => `${label(c)} <code class="was">${esc(c.before)}</code> <code class="now">${esc(c.after)}</code>`).join(' and ')
const short = l => l.map(c => `${c.label || 'line ' + c.line}: ${c.before} to ${c.after}`).join(', ')
const LOCK = '<svg viewBox="0 0 11 12" aria-hidden="true"><path d="M2.5 5V3.6a3 3 0 0 1 6 0V5M1 5h9v6H1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
function lockRow() {
  const row = $('.locks'); row.hidden = !names.length
  row.innerHTML = '<span>Leave alone:</span>' + names.map(x => `<button data-lock="${x.id}" aria-pressed="${locks.has(x.id)}">${locks.has(x.id) ? LOCK : ''}${esc(x.label)}</button>`).join('')
}

// ---- the picture ----
const at = (f, i = index) => film?.paths.find(p => p.index === i)?.way[f]
const shapesOf = f => film.shapes.slice(film.starts[f], film.starts[f + 1] ?? film.shapes.length)
const wipes = s => s.kind === 'rect' && s.paint !== 'stroke' && s.args[0] <= 0 && s.args[1] <= 0 && s.args[2] >= film.width && s.args[3] >= film.height
function seen(f) { const end = film.starts[f + 1] ?? film.shapes.length; let from = 0; for (let i = end - 1; i >= 0; i--) if (wipes(film.shapes[i])) { from = i; break } return film.shapes.slice(from, end) }
function size() {
  const box = $('.stage').getBoundingClientRect(), small = innerWidth <= 800, w = film?.width || 600, h = film?.height || 400
  scale = Math.min(box.width / w, small ? 1e9 : box.height / h); const r = devicePixelRatio || 1
  cv.style.width = w * scale + 'px'; cv.style.height = h * scale + 'px'; cv.width = Math.round(w * scale * r); cv.height = Math.round(h * scale * r); draw()
}
function draw() {
  if (!film) return
  const r = cv.width / film.width, base = [r, 0, 0, r, 0, 0]
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height)
  paint(ctx, seen(frame), base)
  ctx.setTransform(...base); ctx.lineCap = 'round'
  if (film.frames > 2) for (const { index: i, way, box } of film.paths) {
    if (dots && drag && i !== index) continue
    // Where it has been and will be: a ghost now and then, and small steps in between.
    ctx.fillStyle = '#3546d6'; let from = null
    way.forEach((p, f) => { if (!p) return; if (!from || Math.hypot(p[0] - from[0], p[1] - from[1]) > 9 / scale) { ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(p[0] + box[0], p[1] + box[1], 1.5 / Math.sqrt(scale), 0, 7); ctx.fill(); from = p } })
    let g = null; way.forEach((p, f) => { if (!p || f === frame) return; if (!g || Math.hypot(p[0] - g[0], p[1] - g[1]) > 46) { g = p; const s = shapesOf(f)[i]; if (s) paint(ctx, [s], base, c => { c.globalAlpha *= 0.22 }) } }); ctx.setTransform(...base)
  }
  if (dots) {
    ctx.globalAlpha = 0.3; ctx.fillStyle = ctx.strokeStyle = '#3546d6'
    if (dots.line) { ctx.globalAlpha = 0.75; ctx.lineWidth = 2 / scale; ctx.beginPath(); dots.dots.forEach(([x, y], i) => { const b = dots.dots[i - 1]; b && Math.hypot(b[0] - x, b[1] - y) < 90 ? ctx.lineTo(x, y) : ctx.moveTo(x, y) }); ctx.stroke() }
    else for (const [x, y] of dots.dots) { ctx.beginPath(); ctx.arc(x, y, 2 / scale, 0, 7); ctx.fill() }
  }
  ctx.globalAlpha = 1
  for (const h of holds) { const [f, i] = h.key.split('.').map(Number), p = at(f, i); if (!p) continue; pinMark(p, h.place) }
  const p = at(frame), on = hover || (drag && p ? { p } : null) || (document.activeElement === cv && p ? { p } : null)
  if (on && on.p) { ctx.lineWidth = 2.5 / scale; ctx.strokeStyle = '#3546d6'; ctx.beginPath(); const box = film.paths.find(p => p.index === (hover?.i ?? index))?.box || [0, 0]; ctx.arc(on.p[0] + box[0], on.p[1] + box[1], 17 / Math.max(scale, 0.7), 0, 7); ctx.stroke() }
  // After a drag the run starts again: a cross where it was asked to go, and a ring that opens as it gets there.
  if (goal && playing) {
    const near = film.paths.find(q => q.index === index)?.box || [0, 0], x = goal.x + near[0], y = goal.y + near[1], d = 5 / scale, gone = frame - play.rest
    ctx.strokeStyle = '#20296b'; ctx.lineWidth = 1.8 / scale; ctx.beginPath(); ctx.moveTo(x - d, y); ctx.lineTo(x + d, y); ctx.moveTo(x, y - d); ctx.lineTo(x, y + d); ctx.stroke()
    if (gone >= 0 && gone < 24) { ctx.globalAlpha = 1 - gone / 24; ctx.lineWidth = 3 / scale; ctx.beginPath(); ctx.arc(x, y, (16 + gone * 1.6) / Math.max(scale, 0.7), 0, 7); ctx.stroke(); ctx.globalAlpha = 1 }
  }
  if (target && p) { ctx.strokeStyle = '#c92a2a'; ctx.lineWidth = 2 / scale; ctx.setLineDash([5 / scale, 5 / scale]); ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(target.x, target.y); ctx.stroke(); ctx.setLineDash([]); const d = 6 / scale; ctx.beginPath(); ctx.moveTo(target.x - d, target.y - d); ctx.lineTo(target.x + d, target.y + d); ctx.moveTo(target.x + d, target.y - d); ctx.lineTo(target.x - d, target.y + d); ctx.stroke() }
}
function pinMark([x, y], place) {
  const k = 1 / scale; ctx.strokeStyle = ctx.fillStyle = '#20296b'; ctx.lineWidth = 1.5 * k
  if (!place) { ctx.setLineDash([2 * k, 4 * k]); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(film.width, y); ctx.stroke(); ctx.setLineDash([]) }
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 24 * k); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - 28 * k, 6 * k, 0, 7); ctx.fill(); ctx.fillStyle = '#ffe45c'; ctx.beginPath(); ctx.arc(x, y - 28 * k, 2.5 * k, 0, 7); ctx.fill()
}
function go(f) { frame = Math.max(0, Math.min(film.frames - 1, f)); time.value = frame; draw() }
function stop() { playing = 0; goal = null; $('#play').textContent = 'Play' }
/** Once through, and then back to the moment that was changed. */
function play(from = 0, rest = null, hit = null) {
  if (!film || film.frames < 3) return
  const mine = playing = playing + 1 || 1, t0 = performance.now(); $('#play').textContent = 'Stop'; let last = film.frames - 1
  // No need to watch an empty sheet.
  const way = film.paths.find(p => p.index === index)?.way; if (way) { while (last > 1 && (!way[last] || way[last][0] < -40 || way[last][0] > film.width + 40)) last-- }
  if (hit) last = Math.min(last, rest + 45)
  goal = hit; play.rest = rest; const id = Symbol(); play.id = id
  const tick = t => { if (!playing || play.id !== id) return; const f = from + Math.floor((t - t0) * 60 / 1000); if (f >= last) { stop(); goal = null; return go(rest ?? last) } go(Math.max(0, f)); requestAnimationFrame(tick) }
  requestAnimationFrame(tick)
}

// ---- loading ----
const HINT = {
  Throw: 'This throw falls short. Take hold of the ball anywhere on its path and pull it into the hoop.',
  Orbit: 'Take hold of the planet at any point of its orbit and pull it somewhere else.',
  Easing: 'Take hold of a square at any moment, also while it overshoots, and pull it left or right.',
}
async function load(src, { name, quiet, rest } = {}) {
  clearTimeout(timer); stop(); target = dots = hover = null; offers = []
  if (name !== undefined) { current = name; hits = []; undo = []; holds = []; locks = new Set(); index = null; frame = 0;[...nav.children].forEach(b => b.setAttribute('aria-current', b.textContent === name)) }
  show(src); $('#undo').disabled = !undo.length
  const r = await ask('load', { source: src, locks: [...locks] }); if (source !== src) return
  if (!r.film || r.film.error && !r.film.shapes.length) { tell(`<p>The code stops with an error: ${esc(r.film?.error || 'it could not be read')}</p>`); return }
  film = r.film; names = r.numbers; lockRow(); time.max = film.frames - 1; time.disabled = $('#play').disabled = film.frames < 3
  if (!film.paths.some(p => p.index === index)) index = film.paths[0]?.index ?? null
  if (r.bad) film.paths = []
  topButton(); size(); go(rest ?? frame)
  if (!quiet) tell(`<p>${esc(film.error ? 'The code stops with an error: ' + film.error : r.bad ? 'This program draws something else when it is being followed, so nothing in it can be dragged.' : !film.paths.length ? 'Nothing here moves by numbers from the code, so there is nothing to take hold of.' : HINT[current] || 'Take hold of a shape anywhere on its path and pull it somewhere else.')}</p>`)
  return true
}
function accept(r, before) {
  if (r.film && r.film.source !== before) { undo.push(before); $('#undo').disabled = false }
}

// ---- holding the top of an arc ----
function top(i = index) { const way = film?.paths.find(p => p.index === i)?.way; if (!way) return null; for (let f = 3; f < way.length - 3; f++) { const [a, p, b] = [way[f - 1], way[f], way[f + 1]]; if (a && p && b && p[1] < a[1] && p[1] <= b[1]) return f } return null }
function topButton() { const b = $('#hold'); b.hidden = !film?.paths.length || /^(Easing|Orbit)$/.test(current) || !holds.length && top() === null; b.setAttribute('aria-pressed', holds.length > 0); b.textContent = holds.length ? 'Let go of the top' : 'Hold the top' }
$('#hold').onclick = () => {
  if (holds.length) { holds = []; tell('<p>The top may move again.</p>') } else { const f = top(); if (f === null) return; holds = [{ key: f + '.' + index }]; tell('<p>The top keeps its height. Now pull a later moment, such as the landing, left or right.</p>') }
  topButton(); draw()
}

// ---- dragging ----
const place = e => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) / scale, y: (e.clientY - b.top) / scale } }
/** How far a place is from a box, or inside one a little for how far it is from the middle. */
const beside = (x, y, [w, h]) => Math.hypot(Math.max(Math.abs(x) - Math.abs(w), 0), Math.max(Math.abs(y) - Math.abs(h), 0)) + (w ? Math.hypot(x, y) / 1e3 : 0)
/** The nearest moment on any path. What is on show now wins when it is about as near. */
function find(p, reach) {
  let best = null
  for (const { index: i, way, box } of film?.paths || []) way.forEach((q, f) => { if (!q) return; const d = beside(q[0] + box[0] - p.x, q[1] + box[1] - p.y, box) - (f === frame ? 9 / scale : 0); if (d < (best?.d ?? reach / scale)) best = { d, f, i, p: q } })
  return best
}
function begin(got, from) {
  stop(); hover = target = dots = null; offers = []; index = got.i; go(got.f); cv.classList.add('held')
  const mine = drag = { key: got.f + '.' + got.i, from, off: { x: got.p[0] - from.x, y: got.p[1] - from.y }, before: source, busy: true, next: null, times: [] }
  drag.ready = ask('grab', { key: mine.key, holds, locks: [...locks] }).then(() => { mine.busy = false; pump(mine) })
  return mine
}
/** One question at a time; what the pointer did in between is skipped. */
async function pump(d) {
  if (d.busy || drag !== d) return
  clearTimeout(d.wait); const rest = !d.next && d.idle; d.idle = false
  if (!d.next && !rest) { if (d.done !== d.to) d.wait = setTimeout(() => { d.idle = true; pump(d) }, 90); return }
  const to = d.next || d.to; d.next = null; d.busy = true; if (rest) d.done = d.to
  const r = await ask('drag', { to, rest, want: !dots }); d.busy = false; d.times.push(r.ms); window.TIMES = d.times
  if (drag !== d) return
  if (r.film) { film = r.film; hits = r.changes || []; show(film.source) }
  if (r.region) dots = r.region
  if (r.ok) dots = null
  target = r.ok ? null : to
  if (r.changes?.length) tell(`<p>${changed(r.changes)}</p>`); else if (r.film) tell('<p>Back to where it was.</p>')
  draw(); pump(d)
}
function moveTo(p) { if (!drag) return; drag.to = { x: p.x + drag.off.x, y: p.y + drag.off.y }; drag.next = drag.to; pump(drag) }
async function finish() {
  const d = drag; if (!d) return; cv.classList.remove('held')
  if (!d.to) { drag = null; draw(); return }
  await d.ready; while (d.busy) await new Promise(r => setTimeout(r, 4))
  if (drag !== d) return
  clearTimeout(d.wait); d.next = null; const r = await ask('drop', { to: d.to }); if (drag !== d) return
  drag = null; if (!r.film) return
  film = r.film; hits = r.changes; show(film.source); accept(r, d.before); reveal(); lately = d
  const s = await ask('settle'); names = s.numbers || names; lockRow(); topButton()
  offers = r.choices.filter(c => c.source !== film.source).slice(0, 2)
  if (r.ok) {
    target = dots = null; const flat = r.axis && ` Nothing in the code that may change moves it ${r.axis === 'x' ? 'up or down' : 'sideways'}.`
    tell(`<p>${hits.length ? changed(hits) + (flat ? '.' + flat : '. The run now passes there at this moment.') : (flat || 'It is where it was, so nothing changed.')}</p>`)
    if (hits.length && film.frames > 2) { if (calm) draw(); else play(0, frame, r.to) }
  } else {
    target = r.to; const far = Math.round(r.off), held = r.conflicts?.some(c => c.pin > 0) && !r.conflicts.some(c => c.pin === 0 && !holds.length)
    const why = r.other ? 'Not with the numbers that you were changing.' : held ? 'Backwrite found no way to do that while the top is held. Without holding it, it works.' : r.kind === 'locked' ? 'Everything that could do this is to be left alone.' : offers.length ? 'Backwrite found only far-fetched ways to put it there at this moment.'
      : `Backwrite found no way to put it there at this moment ${locks.size ? 'without touching the locked numbers' : 'by changing one or two numbers'}${r.kind === 'slow' ? ', in the time it had' : ''}.`
    tell(`<p>${why} ${far < 1 ? '' : `This is as near as it got, ${far} pixels away.`}${dots?.dots.length ? dots.line ? ' The line shows where it can be.' : ' The dots show places where it can be.' : ''}</p>`)
  }
  row(); draw()
  if (r.to && (!r.ok || hits.length) && film.frames > 2) {
    const src = film.source, o = await ask('others', { key: d.key, to: r.to, holds }); if (film.source !== src || drag) return
    const f = +d.key.split('.')[0]; for (const x of (o.others || []).sort((a, b) => a.frame - b.frame)) offers.push({ ...x, to: r.to, says: current === 'Throw' ? x.frame < f ? 'A flatter throw' : 'A higher throw' : x.frame < f ? 'Get there sooner' : 'Get there later' }); row()
  }
}
let lately = null
function row() {
  say.querySelector('.row')?.remove(); if (!offers.length) return
  say.insertAdjacentHTML('beforeend', `<div class="row"><span>Or:</span>${offers.map((o, i) => `<button data-offer="${i}" title="${esc(short(o.changes))}">${esc(o.says ? `${o.says} (${short(o.changes).replace(/: \S+ to /g, ' ')})` : short(o.changes))}</button>`).join('')}</div>`)
}
say.addEventListener('click', async e => {
  const o = offers[e.target.closest('[data-offer]')?.dataset.offer]; if (!o) return
  const rest = o.frame ?? frame, was = source; undo.push(was); hits = o.changes
  if (await load(o.source, { quiet: true, rest })) { tell(`<p>${changed(o.changes)}</p>`); if (!calm) play(0, rest, o.to) }
})
$('.locks').addEventListener('click', e => { const b = e.target.closest('[data-lock]'); if (!b) return; const id = +b.dataset.lock; locks.has(id) ? locks.delete(id) : locks.add(id); lockRow(); $(`[data-lock="${id}"]`).focus(); target = dots = null; offers = []; draw(); tell(`<p>${locks.size ? 'The locked numbers stay as they are when you drag.' : 'Every number may change again.'}</p>`) })

cv.addEventListener('pointerdown', e => { if (e.button || drag) return; const p = place(e), got = find(p, e.pointerType === 'touch' ? 34 : 22); if (!got) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); begin(got, p) })
cv.addEventListener('pointermove', e => { const p = place(e); if (drag) { if (drag.to || Math.hypot(p.x - drag.from.x, p.y - drag.from.y) > 3 / scale) moveTo(p); return } if (e.pointerType === 'touch' || playing) return; const h = find(p, 22); cv.classList.toggle('near', !!h); if (h?.f !== hover?.f || h?.i !== hover?.i) { hover = h; draw() } })
cv.addEventListener('pointerup', finish); cv.addEventListener('pointercancel', finish)
cv.addEventListener('pointerleave', () => { if (!drag && hover) { hover = null; draw() } })
// A finger on the path drags; anywhere else it scrolls the page.
cv.addEventListener('touchstart', e => { const t = e.touches[0]; if (t && (drag || find(place(t), 34))) e.preventDefault() }, { passive: false })
cv.addEventListener('keydown', e => {
  const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!k || index === null) return
  e.preventDefault(); const by = e.shiftKey ? 20 : 5, p = at(frame); if (!p) return
  if (!drag) begin({ f: frame, i: index, p }, { x: p[0], y: p[1] })
  const now = drag.to || { x: p[0], y: p[1] }; drag.to = drag.next = { x: now.x + k[0] * by, y: now.y + k[1] * by }; pump(drag); clearTimeout(cv.rest); cv.rest = setTimeout(finish, 500)
})
cv.addEventListener('focus', draw); cv.addEventListener('blur', draw)
time.addEventListener('input', () => { stop(); target = dots = null; go(+time.value) })
$('#play').onclick = () => playing ? stop() : (target = dots = null, play(0, frame))
$('#undo').onclick = () => { const s = undo.pop(); if (s === undefined) return; hits = []; holds = []; load(s, { quiet: true, rest: frame }).then(() => tell('<p>Back to the code before that.</p>')) }
ta.addEventListener('input', () => { hits = []; holds = []; locks = new Set(); show(ta.value); clearTimeout(timer); timer = setTimeout(() => load(ta.value), 350) })
ta.addEventListener('keydown', e => { if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')) } })
new ResizeObserver(size).observe($('.stage')); addEventListener('resize', size)

const OWN = `// Paste a program that draws on a canvas.
const ctx = document.querySelector("canvas").getContext("2d");
let x = 100, y = 50, dx = 3, dy = 2;
const r = 14;

function draw() {
  ctx.clearRect(0, 0, 600, 400);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  if (x + dx > 600 - r || x + dx < r) dx = -dx;
  if (y + dy > 400 - r || y + dy < r) dy = -dy;
  x += dx;
  y += dy;
  requestAnimationFrame(draw);
}
draw();
`
// For the tests: where things are.
window.moment = (i, f) => { const p = at(f, i ?? film.paths[0].index), { box } = film.paths.find(q => q.index === (i ?? film.paths[0].index)) ?? {}, b = cv.getBoundingClientRect(); return p && { x: b.left + (p[0] + box[0]) * scale, y: b.top + (p[1] + box[1]) * scale, scale } }; window.look = () => ({ frame, index, frames: film?.frames, busy: !!drag || waiting.size > 0 || !!playing, paths: film?.paths.map(p => p.index), top: top() })
hire()
for (const [k, src] of [...Object.entries(PRESETS), ['Your own code', OWN]]) { const b = document.createElement('button'); b.textContent = k; b.onclick = () => load(src, { name: k, rest: MOMENT[k] ?? 0 }).then(ok => ok && !calm && film.frames > 2 && k !== 'Your own code' && play(0, MOMENT[k])); nav.append(b) }
const MOMENT = { Throw: 66, Orbit: 40, Easing: 50 }
nav.children[0].click()
