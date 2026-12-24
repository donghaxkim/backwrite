// Runs the program, away from the page, and works out what a drag asks for.
import { film, still } from '../../src/index.js'
import { probe } from '../../src/film.js'
import { Tape } from '../../src/tape.js'

const u = x => typeof x === 'object' && x !== null && 'v' in x ? x.v : x
let base = null, held = null, locked = new Set(), size = { width: 600, height: 400, frames: 240 }, last = null
/** Numbers without a name that stand in a formula, such as the 180 of a half turn, are left alone too: the page has no button for them. */
const lock = { locked: l => locked.has(l.id) || l.role === 'formula' && !l.label }
const spot = (p, key) => { const s = p.film.get(key); return s && s.points[s.main]?.map(u) }

/** Which shapes move, by their number in a frame, and the way each one goes. */
function paths(p) {
  const f = p.film, out = []
  for (let i = 0; i < 40; i++) {
    const way = []; let any = false
    for (let k = 0; k < f.frames; k++) { const s = f.get(k + '.' + i), at = s?.points[s.main]; if (!at) { way.push(null); continue } if (at.some(v => typeof v === 'object')) any = true; way.push(at.map(u)) }
    const on = way.filter(Boolean); if (!on.length || !any) continue
    const wide = Math.max(...[0, 1].map(j => Math.max(...on.map(a => a[j])) - Math.min(...on.map(a => a[j]))))
    // A box is placed by its corner, but a hand goes to its middle.
    const s = f.get(way.findIndex(Boolean) + '.' + i), box = s.kind === 'rect' && s.m.every((v, j) => u(v) === [1, 0, 0, 1, 0, 0][j]) ? [Number(u(s.args[2])) / 2, Number(u(s.args[3])) / 2] : [0, 0]
    if (f.frames < 3 || wide > 2) out.push({ index: i, way, box })
  }
  return out
}
const pack = p => ({ source: p.source, error: p.error ? String(p.error.message) : null, frames: p.film.frames, shapes: p.film.shapes.map(still), starts: p.film.starts, width: u(p.film.canvas?.width) || size.width, height: u(p.film.canvas?.height) || size.height, paths: paths(p) })
/** The named numbers that the moving shapes come from. */
function numbers(p, ways) {
  const ids = new Map(), f = p.film.frames >> 1
  for (const { index } of ways) { const s = p.film.get(f + '.' + index), at = (s?.points[s.main] || []).filter(v => typeof v === 'object'); if (at.length) for (const l of new Tape(at).leaves) { const lit = p.lits[+l.name.split(':')[0]]; if (lit?.label && lit.kind === 'num' && !lit.works && lit.role !== 'loop' && /^[\w$.]+$/.test(lit.label)) ids.set(lit.id, { id: lit.id, label: lit.label, raw: lit.raw, start: lit.start }) } }
  return [...ids.values()].sort((a, b) => a.start - b.start)
}
const keep = holds => holds.map(h => ({ key: h.key, to: h.place ? { x: undefined, y: undefined } : { y: undefined }, within: 1 }))
const brief = r => r && { ok: r.ok, kind: r.kind, reason: r.reason, changes: r.changes || [], choices: (r.choices || []).map(c => ({ source: c.source, changes: c.changes })), conflicts: r.conflicts?.map(c => ({ pin: c.pin })) }

/** Every place where the shape could be at this moment, for the numbers that a drag changes. */
function region(p, key, names, holds) {
  const lits = names.map(n => p.lits[+n]).filter(l => l?.kind === 'num'); if (!lits.length || lits.length > 2 || lits.length < names.length) return null
  const frame = +key.split('.')[0], f = probe(p, lits), n = lits.length === 1 ? 120 : 26; if (!f) return null
  const span = l => { const v = l.value || 1; return Array.from({ length: n }, (_, i) => v * 3 * i / (n - 1)) }, out = [], end = Date.now() + 120, [a, b] = lits.map(span)
  const fits = holds.map(h => [h, spot(p, h.key)])
  for (const x of a) for (const y of b || [0]) {
    if (Date.now() > end) return { dots: out, line: !b }
    const s = f([x, y].slice(0, lits.length), frame), at = s?.get(key); if (!at) continue
    if (fits.length) { const full = f([x, y].slice(0, lits.length)); if (!fits.every(([h, was]) => { const g = full?.get(h.key), q = g?.points[g.main]; return q && Math.abs(q[1] - was[1]) < 6 && (!h.place || Math.abs(q[0] - was[0]) < 6) })) continue }
    out.push(at.points[at.main].map(Number))
  }
  return { dots: out, line: !b }
}
/** The same place at another moment: a flatter throw gets there sooner, a higher one later. */
function others(p, key, to, holds) {
  const [f, i] = key.split('.').map(Number), out = [], names = numbers(p, paths(p)).filter(n => !locked.has(n.id))
  const say = (g, r) => { if (r.ok && !r.unchanged && !r.changes.some(c => c.from * c.to < 0) && !out.some(o => (o.frame < f) === (g < f))) out.push({ frame: g, source: r.source, changes: r.changes }) }
  if (held?.numbers?.length === 2) for (const k of [0.72, 0.8, 0.6, 1.35, 1.2, 1.6]) { const g = Math.round(f * k); if (g > 3 && g < p.film.frames && !out.some(o => (o.frame < f) === (g < f))) say(g, p.pin([{ key: g + '.' + i, to }], { ...lock, keep: keep(holds), prefer: held.numbers, only: true, choices: false, within: 1.5 })) }
  if (held?.numbers?.length === 1 || names.length === 1) {
    // One free number: look along the whole path of many throws for the ones that pass here.
    const id = +(held?.numbers?.[0] ?? names[0].id), l = p.lits[id], go = l && probe(p, [l]), v = l?.value || 1, near = []
    if (go) for (let k = 0; k < 90; k++) { const s = go([v * 3 * k / 89]); if (!s) continue; let b = null; for (let g = 2; g < s.frames; g++) { const q = s.get(g + '.' + i); if (!q) continue; const [x, y] = q.points[q.main], d = Math.hypot(x - to.x, y - to.y); if (!b || d < b.d) b = { g, d } } if (b) near.push(b) }
    near.forEach((b, k) => { if (b.d < 14 && !(near[k - 1]?.d < b.d) && !(near[k + 1]?.d <= b.d)) for (const g of [b.g, b.g - 1, b.g + 1]) say(g, p.pin([{ key: g + '.' + i, to }], { ...lock, keep: keep(holds), prefer: [String(id)], choices: false, within: 7, time: 200 })) })
  }
  return out
}

/** Something that can only go sideways follows the pointer sideways. */
const along = to => held.axis === 'x' ? { x: to.x, y: held.at[1] } : held.axis === 'y' ? { x: held.at[0], y: to.y } : to

const better = (a, b) => a.price < b.price - 0.2, apart = (a, b) => a.values.some((v, i) => Math.abs(v - b.values[i]) > 0.02 * Math.max(Math.abs(v), 0.01))
/** The best answer from today's numbers, as if nothing had been dragged yet. */
function fresh(to, proper) {
  const { key, holds, axis } = held, r = base.pin([{ key, to }], { ...lock, keep: keep(holds), most: 2, least: axis ? 1 : 2, within: 1, ...(proper ? { time: 700 } : { choices: false, time: 150 }), explain: false })
  return r.ok && !r.unchanged ? r : null
}

const act = {
  load({ source, locks }) { locked = new Set(locks || []); held = null; base = film(source, size); last = base; const f = pack(base); const bad = base.error ? null : base.mismatch(); return { film: f, bad, numbers: base.error ? [] : numbers(base, f.paths) } },
  /** Which numbers does pulling here change? Tried with a small pull to one side. */
  grab({ key, holds, locks }) {
    locked = new Set(locks); held = { key, holds, numbers: null, warm: null, steps: 0 }; const at = spot(base, key); if (!at) return {}
    const pull = (to, least) => { const r = base.pin([{ key, to }], { ...lock, keep: keep(holds), most: 2, least, within: 4, choices: false, explain: false, time: 500 }); if (!r.ok || !r.numbers.length) return false; held.numbers = r.numbers; return true } // the drag itself starts from today's values
    // With the top held only sideways may be possible, and each miss costs time.
    const [x, y] = at, ways = holds.length ? [[24, 0], [-24, 0]] : [[24, -24], [-24, 24]]
    if (!ways.some(([dx, dy]) => pull({ x: x + dx, y: y + dy }, 2)) && !holds.length) {
      // Some things can go only one way: nothing in the code that may change moves them the other way.
      const across = pull({ x: x + 24, y }) || pull({ x: x - 24, y }), one = { ...held }, up = pull({ x, y: y - 24 }) || pull({ x, y: y + 24 })
      if (across && !up) Object.assign(held, one, { axis: 'x', at }); else if (up && !across) Object.assign(held, { axis: 'y', at })
      else if (across && up) held.numbers = [...new Set([...one.numbers, ...held.numbers])].slice(0, 2)
    }
    if (!held.numbers) { const free = numbers(base, paths(base)).filter(n => !locked.has(n.id)); held.numbers = free.slice(0, 2).map(n => String(n.id)) }
    return { numbers: held.numbers, axis: held.axis }
  },
  drag({ to, want, rest }) {
    to = along(to)
    const t = performance.now(), { key, holds, numbers } = held
    if (!numbers.length) return { stuck: true, at: spot(base, key) }
    if (!held.steps) { held.steps = 0; const c = fresh(to); if (c) { held.numbers = c.numbers; held.warm = c } }
    const r = base.pin([{ key, to }], { ...lock, keep: keep(holds), prefer: held.numbers, only: true, warm: held.warm, choices: false, within: 1 }), far = p => { const q = p && spot(p, key); return q ? Math.hypot(q[0] - to.x, q[1] - to.y) : Infinity }
    let p = null, now = r.ok ? r : null
    // Going on from the step before is quick, but it stays with the same numbers and the same way of getting there, when by
    // now another may be nearer to what was written. So look afresh now and then, and properly when the pointer rests.
    if (rest || ++held.steps % 6 === 0) { const c = fresh(to, rest); if (c && (!r.ok || better(c, r))) { held.numbers = c.numbers; now = c } }
    if (now) p = now.program
    else if (r.nearest && far(r.nearest.program) < far(held.warm?.program || base) - 1) { p = r.nearest.program; now = r.nearest } // no jumping about for nothing
    if (now) { held.warm = r.unchanged ? { ...r, numbers: held.numbers, values: held.numbers.map(n => base.lits[+n]?.value) } : now; last = p }
    return { film: p && pack(p), changes: now ? now.changes : undefined, ok: !!now?.ok, off: far(last), region: !now?.ok && want ? region(base, key, held.numbers, holds) : undefined, ms: performance.now() - t }
  },
  drop({ to }) {
    to = along(to)
    const { key, holds, numbers, warm } = held, o = { ...lock, keep: keep(holds), within: 1, most: 2, time: 1400 }
    let r = base.pin([{ key, to }], o)
    // The same as what the drag showed, unless something clearly nearer has turned up.
    if (r.ok && !r.unchanged && warm?.ok) { const mine = base.pin([{ key, to }], { ...o, prefer: numbers, warm, only: true, choices: false }); if (mine.ok && !mine.unchanged && !better(r, mine)) r = { ...mine, choices: [mine, ...r.choices.filter(c => c.numbers.join() !== mine.numbers.join() || apart(c, mine))] } }
    if (r.unchanged) { last = base; return { ...brief(r), film: pack(base), to, axis: held.axis } }
    if (r.ok) { const p = r.program; { held.numbers = r.numbers; last = p; return { ...brief(r), film: pack(p), to, axis: held.axis } } }
    // Not with the numbers that were being changed. The shape stays as near as it got; anything else is only offered.
    const p = last, at = spot(p, key), changes = warm?.changes || []
    return { ...brief(r), to, ok: false, other: r.ok, film: pack(p), changes: p === base ? [] : changes, off: at && Math.hypot(at[0] - to.x, at[1] - to.y), choices: r.ok ? brief(r).choices : (r.kind === 'formula' ? brief(r).choices : []) }
  },
  settle() { base = last; return { numbers: numbers(base, paths(base)) } },
  others({ key, to, holds }) { return { others: others(base, key, to, holds) } },
}
self.onmessage = e => { const { id, type, ...m } = e.data; let r; try { r = act[type](m) } catch (x) { r = { crash: String(x.stack || x) } } self.postMessage({ id, ...r }) }
self.postMessage({ ready: true })
