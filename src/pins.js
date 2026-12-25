// Several outputs at once: "put the ball of frame 80 there, and let the top of the arc stay where it is".
//
//   program.pin([{ key, value } | { key, prop, value, within } | { key, to: { x, y }, within }], options)
//
// Each pin says what one output has to be. The fewest numbers in the source that do it together are looked for: one, then
// two, then three. An output is a formula over those numbers (its trail), so it is known how fast each pin moves with each
// number, and a few steps of least squares lead to an answer. That formula only holds while every check in the code goes the
// same way. So the program is run with what was found, the pins are read again, and if a ball now bounces a frame sooner it
// goes on from there. Nothing counts until a real run shows every pin where it was asked for, and the untouched program
// agrees with that run.
// `choices` come best first: `distance` is how far the numbers are from what was written (see `apart`), and `price` adds to
// that how unlikely they are to be meant, such as a `const` where a `let` would do.
//
// Options:
//   keep     outputs that stay as they are: keys, or { key, prop, within }
//   locked   literal => true for numbers that must not change. The program's own `locked` holds as well
//   most     the most numbers to change at once (3)
//   least    how many to begin with (1). For a drag 2 is better: it is about to go in two directions
//   within   how far a shape may be from where it was asked for, for pins that don't say it (0.5)
//   choices  false: the first good answer will do. Otherwise up to four are given, such as a high and a low arc
//   prefer   names of numbers to try before any others, as `result.numbers` gives them
//   only     true: those in `prefer` and no others, and no search for which pin is in the way. For while a shape is dragged
//   warm     an earlier result of the same program to go on from, which makes a drag quick
//   time     the longest it may look, in ms (1500)
import { Program, applyEdit, editFor } from './core.js'
import { flat, N, parseNode, u } from './runtime.js'
import { textGoals } from './solve.js'
import { numberGoal, typedNumber } from './formats.js'
import { together } from './together.js'
import { never, onlyPicked, works } from './honest.js'
import { fakes } from './faking.js'
import { caption } from './caption.js'
import { compare } from './also.js'
import { keysFrom } from './names.js'
import { snippet, nameLit } from './explain.js'
import { EDIT, LOST, TooLong, within } from './budget.js'
import { Tape, nameOf } from './tape.js'

/** `FAR`: a price for each number at which nobody would believe that this was meant. */
const WITHIN = 0.5, MANY = 4, FAR = 6
const attempt = f => { try { return f() } catch (e) { if (e instanceof TooLong) throw e; return undefined } }

// ---- what is pinned ----
/** The number in a text such as "120px". */
function numberIn(n) {
  if (!(n instanceof N) || typeof n.v === 'number') return n
  const parts = flat(n), nums = parts.filter(p => p.t === 'fmt')
  if (nums.length === 1 && typeof nums[0].num.v === 'number' && !/\d/.test(parts.filter(p => p !== nums[0]).map(p => p.v).join(''))) return nums[0].num
  return !nums.length && /^\s*-?[\d.]+[a-z%]*\s*$/i.test(n.v) ? parseNode(n, parseFloat) : undefined
}
/** What a pin is stuck in, in this run: a traced value, a plain one, or undefined when it is not there. */
function look(p, { key, prop }) {
  const shape = p.film && typeof key === 'string' && p.film.get(key)
  if (shape) return shape.part(prop ?? 'text')
  const out = p.find(key); if (!out) return undefined
  if (prop === undefined) return out.node ?? out.value
  if (out.el) return numberIn([...p.outputs.values()].filter(o => o.el === out.el && o.name === prop && o.node).pop()?.node)
  let v = out.value; for (const k of String(prop).split('.')) { if (v === null || typeof v !== 'object') return undefined; v = v[k] }
  return v
}
function list(p, pins, keep, tol) {
  const out = []
  const one = (pin, i, held) => {
    let key = pin.key ?? pin; const props = pin.to ? Object.entries(pin.to) : [[pin.prop, pin.value]]
    if (typeof key === 'number') key = p.find(key)?.key ?? key
    else if (typeof key === 'object') key = [...p.outputs.values()].find(o => o.el === key || o.key === key.key)?.key ?? key.key
    for (const [prop, to] of props) {
      const o = { i, held, key, prop }, now = look(p, o)
      const value = held && to === undefined ? u(now) : to, place = prop !== undefined && prop !== 'text' && typeof u(now) === 'number' && (p.film?.get(key) || p.find(key)?.el)
      out.push({ ...o, value, was: u(now), missing: now === undefined, within: pin.within ?? (place ? tol : null) })
    }
  }
  pins.forEach((x, i) => one(x, i, false))
  keep.forEach((k, j) => {
    const key = k?.key ?? k, el = p.find(key)?.el, i = pins.length + j
    // A whole shape: everything that gives it its place and size.
    const all = k?.prop !== undefined || k?.to || !(p.film?.get(key) || el) ? null : p.film?.get(key) ? ['text', 'x', 'y', 'r', 'w', 'h'].filter(n => p.film.get(key).part(n) !== undefined) : [...new Set([...p.outputs.values()].filter(o => o.el === el && o.name && typeof u(numberIn(o.node)) === 'number').map(o => o.name))]
    if (all?.length) all.forEach(prop => one({ key, prop, within: k?.within }, i, true)); else one(k, i, true)
  })
  return out
}
/** The numbers of a text one by one: "3 x 4 = 20" says that the 3 and the 4 stay. */
function pieces(n, text) {
  const parts = flat(n), slots = parts.filter(p => p.t === 'fmt'); if (!slots.length) return null
  const m = new RegExp('^' + parts.map(p => p.t === 'fmt' ? '(.+?)' : p.v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$', 's').exec(text); if (!m) return null
  const out = slots.map((p, i) => m[i + 1] === p.v ? { num: p.num, target: p.num.v, accept: x => attempt(() => p.f(x)) === p.v } : numberGoal(p, m[i + 1]))
  return out.every(g => g && typeof g.num.v === 'number') ? out : null
}
/** What the numbers behind a pin have to become, in this run. Null when the pin can't be met here. */
function goalsOf(p, pin) {
  const n = look(p, pin), size = v => Math.max(Math.abs(v), 1e-6) * 1e-6; if (n === undefined) return null
  if (!(n instanceof N)) return stands(p, pin) ? [] : null
  const v = n.v
  if (typeof v === 'number') {
    const target = typeof pin.value === 'number' ? pin.value : typedNumber(String(pin.value)); if (!Number.isFinite(target)) return null
    return pin.within ? [{ pin, num: n, target, accept: x => Math.abs(x - target) <= pin.within, w: pin.within, far: true }] : [{ pin, num: n, target, accept: x => x === target, w: size(target || v), far: true }]
  }
  if (typeof v !== 'string') return stands(p, pin) ? [] : null
  const text = String(pin.value), got = pieces(n, text)
  if (got) return got.map(g => ({ ...g, pin, w: size(g.target) }))
  if (text === v) return []
  const all = textGoals(n, text, together), lit = all.find(g => g.lit && !g.key), num = all.find(g => g.num && g.accept && typeof g.num.v === 'number')
  return lit ? [{ pin, lit: lit.lit, text: lit.text }] : num ? [{ ...num, pin, w: size(num.target) }] : null
}
function stands(p, pin) {
  const n = look(p, pin); if (n === undefined) return false
  const v = u(n)
  if (pin.within) return typeof v === 'number' && Math.abs(v - pin.value) <= pin.within
  if (v === pin.value) return true
  return p.matches({ value: v, node: n instanceof N ? n : null }, pin.value)
}

// ---- which numbers may change ----
function declared(ast) {
  const how = new Map(); let lets = 0
  ;(function walk(n, kind) {
    if (n.type === 'VariableDeclaration') { kind = n.kind; for (const d of n.declarations) if (d.init) { const x = d.init.type === 'UnaryExpression' ? d.init.argument : d.init; if (typeof x.value === 'number') { if (n.kind === 'let') lets++ } how.set(x.start, n.kind) } }
    if (n.type === 'AssignmentExpression') how.set(n.right.start, n.operator === '=' ? 'set' : 'step')
    for (const k in n) { const v = n[k]; for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === 'string') walk(c) }
  })(ast)
  return { how, lets }
}
/** Names of things that are what they are: G, MAX_SPEED, gravity, mass. */
const FIXED = /^[A-Z][A-Z0-9_]*$|^(g|grav|gravity|mass|friction|fps|dt|delta|timestep)$/
const ROLE = { data: 0, setting: 0.35, named: 0.8, arg: 2, formula: 3.6, seed: 1.2 }
/** Numbers that may be changed, the likeliest first, and those that only a person may pick. */
function candidates(p, tape, goals, feeds, locked, pins) {
  const { how, lets } = declared(p.ast), fair = [], soft = [], shut = []
  // A later moment was taken hold of: what moves the start of the picture about as much is less likely to be meant.
  // And what stands still in every frame is the scene, not what happens in it: `const ground = 360`.
  const early = new Set(), scene = new Set(), when = p.film && Math.max(...pins.filter(x => !x.held).map(x => +String(x.key).split('.')[0]))
  if (p.film && p.film.frames > 2) {
    const [mid, far] = [p.film.frames >> 1, when > 0 ? when : p.film.frames - 1]
    const moved = (tape, l) => Math.max(...tape.roots.map((_, i) => Math.abs(tape.slope(i, [l.slot])[0])))
    const later = new Map(tape.leaves.map(l => [l.name, moved(tape, l)])), same = (a, b) => a && b && a.points.length === b.points.length && a.points.every((p, i) => p.every((v, j) => u(v) === u(b.points[i][j])))
    let start = 0; while (start < when && !p.film.of(start).length) start++ // a timer draws nothing before its first turn
    for (const [i, s] of p.film.of(start).entries()) {
      const own = s.points.flat().filter(n => n instanceof N); if (!own.length) continue
      const t = new Tape(own), still = same(s, p.film.get(far + '.' + i)) && same(s, p.film.get(mid + '.' + i))
      for (const l of t.leaves) if (still) scene.add(l.name); else if (when > start && moved(t, l) > 0.25 * (later.get(l.name) ?? 0)) early.add(l.name)
    }
  }
  // `sun.mass` belongs to the scene a little as well, when `sun.x` does.
  const owner = l => /^(.+)\.[^.]+$/.exec(l?.label ?? '')?.[1], owners = new Set([...scene].map(n => owner(p.lits[+n.split(':')[0]])).filter(Boolean))
  const angles = tape.angles()
  for (const { name, leaf, slot } of tape.leaves) {
    const id = +name.split(':')[0], lit = p.lits[id]; if (!lit || lit.role === 'loop' || lit.never || leaf.t === 'lit' && keysFrom(goals[0].num, leaf)[0]) continue
    if (locked(lit)) { shut.push(lit); continue }
    const inText = leaf.t !== 'lit', c = { kind: 'number', leaf, lit, from: leaf.v, inText, role: inText ? (!leaf.data && /[<>{:=]/.test(lit.value) && lit.kind === 'tpl' ? 'formula' : 'data') : lit.role, label: lit.label }
    const roots = goals.filter((g, i) => feeds[i].has(name)).map(g => ({ ...c, goal: g.num })), v = { name, leaf, slot, lit, c, angle: angles.get(name), early: early.has(name) }
    v.cost = (ROLE[c.role] ?? 1) + (c.role === 'seed' && leaf.v === 0 ? 1.5 : 0) + (early.has(name) ? 1.5 : 0) + (lets && how.get(lit.start) === 'const' ? 0.5 : 0) + (FIXED.test(lit.label.replace(/^.*\./, '')) ? 0.3 : 0) + ({ set: 2.5, step: 1.5 }[how.get(lit.start)] ?? 0) + (leaf.v === 0 || Math.abs(leaf.v) === 1 ? 0.4 : 0) + (owners.has(owner(lit)) ? 1 : 0)
    v.fixed = lets > 0 && how.get(lit.start) === 'const'
    if (roots.some(r => fakes(r, r.goal))) continue
    if (scene.has(name)) { v.scene = true; soft.push(v); continue }
    if (lit.works && roots.some(r => works(r, r.goal)) || lit.soft) soft.push(v); else fair.push(v)
  }
  const sort = l => l.sort((a, b) => a.cost - b.cost || a.lit.start - b.lit.start)
  return { fair: sort(fair), soft: sort(soft), shut }
}

/** From `a` to `b`: twice as much is as far as half as much, the other side of 0 is far, and an angle counts by how far it turns. */
export function apart(a, b, angle) {
  if (a === b) return 0
  if (angle) return Math.abs(b - a) * angle
  if (a === 0) return Math.log1p(Math.abs(b))
  if (b === 0) return 2
  return Math.abs(Math.log(Math.abs(b / a))) + (a * b < 0 ? 3 : 0)
}

// ---- finding values ----
function linear(A, b) {
  const n = b.length
  for (let i = 0; i < n; i++) {
    let m = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r
    if (!(Math.abs(A[m][i]) > 0)) return null
    ;[A[i], A[m]] = [A[m], A[i]]; [b[i], b[m]] = [b[m], b[i]]
    for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; if (f) { for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i] } }
  }
  for (let i = n; i--;) { for (let c = i + 1; c < n; c++) b[i] -= A[i][c] * b[c]; b[i] /= A[i][i] }
  return b
}
const off = (goals, v) => { let s = 0; for (let i = 0; i < goals.length; i++) { const d = (v[i] - goals[i].target) / goals[i].w * (goals[i].hard || 1); s += d * d } return Number.isNaN(s) ? Infinity : s }
/** Least squares with a brake (Levenberg-Marquardt), from `x`. */
function descend(tape, goals, slots, x, turns = 40) {
  let v = tape.run(slots, x), err = off(goals, v), brake = 1e-3
  x = [...x]
  for (let t = 0; t < turns && err > 1e-6; t++) {
    const J = goals.map((g, i) => tape.slope(i, slots).map(d => d / g.w * (g.hard || 1))), r = goals.map((g, i) => (v[i] - g.target) / g.w * (g.hard || 1)), k = slots.length
    if (J.some(row => row.some(d => !Number.isFinite(d)))) break
    const H = slots.map((_, i) => slots.map((_, j) => J.reduce((s, row) => s + row[i] * row[j], 0))), b = slots.map((_, i) => -J.reduce((s, row, g) => s + row[i] * r[g], 0))
    let better = false
    for (let tries = 0; tries < 8; tries++) {
      const d = linear(H.map((row, i) => row.map((h, j) => i === j ? h * (1 + brake) + 1e-300 : h)), [...b])
      if (d) { const y = x.map((a, i) => { const far = 1.5 * Math.max(Math.abs(a), 1); return a + Math.max(-far, Math.min(far, d[i])) }), w = tape.run(slots, y), e = off(goals, w); if (e < err) { better = err - e > 1e-9 * err; x = y; v = w; err = e; brake = Math.max(brake / 8, 1e-12); break } }
      brake = Math.max(brake * 6, 1e-6)
    }
    if (!better) break
    if (k === 0) break
    tape.run(slots, x)
  }
  return { x, err }
}
const digits = (x, d) => Number(x.toFixed(Math.min(Math.max(d, 0), 100)))
/** The values with the fewest digits that still do it. `good` says whether what the tape shows is all right. */
function shorten(tape, goals, slots, x, from, good) {
  const least = x.map(a => a === 0 ? 0 : Math.max(0, -Math.floor(Math.log10(Math.abs(a))))), k = x.length, loose = goals.every(g => g.far && g.pin.within)
  const near = (a, d) => { const c = digits(a, d), s = 10 ** -d; return [c, digits(c + s, d), digits(c - s, d)] }
  const ok = y => y.every(Number.isFinite) && good(tape.run(slots, y))
  const all = function* (lists, i = 0, head = []) { if (i === k) { yield head; return } for (const y of lists[i]) yield* all(lists, i + 1, [...head, y]) }
  const best = lists => { let b = null, e = Infinity; for (const y of all(lists)) if (ok(y)) { const n = off(goals, tape.roots.map(r => tape.val[r])); if (n < e) { e = n; b = y } } return b }
  const shares = function* (n, sum) { if (n === 1) { yield [sum]; return } for (let i = 0; i <= sum; i++) for (const r of shares(n - 1, sum - i)) yield [i, ...r] }
  if (loose) {
    // How far each digit moves things is known, so most of these need no try.
    tape.run(slots, x); const J = goals.map((g, i) => tape.slope(i, slots).map(d => d / g.w)), r0 = goals.map((g, i) => (tape.val[tape.roots[i]] - g.target) / g.w)
    const might = y => goals.every((g, i) => { let r = r0[i]; for (let j = 0; j < k; j++) r += J[i][j] * (y[j] - x[j]); return !(Math.abs(r) > Math.abs(r0[i]) + 1.2) })
    for (let sum = 0; sum <= 5 * k; sum++) {
      let found = null, e = Infinity
      for (const more of shares(k, sum)) for (const y of all(x.map((a, i) => near(a, least[i] + more[i])))) if (might(y) && ok(y)) { const n = off(goals, tape.roots.map(r => tape.val[r])); if (n < e) { e = n; found = y } }
      if (found) return found
    }
  } else for (let d = 0; d <= 16; d++) { const y = best(x.map((a, i) => near(a, least[i] + d))); if (y) return y }
  if (ok(x)) return x
  // The last bits decide whether a sum comes out exactly.
  const bits = a => { const s = Math.max(Math.abs(a), 1e-300) * 2 ** -53, l = [a]; for (let i = 1; i <= 3; i++) l.push(a + i * s, a - i * s); return l }
  return best(x.map(bits))
}
const STEPS = [-1, -0.4, 0.1, 0.3, 0.5, 0.7, 0.85, 1.15, 1.35, 1.6, 2, 2.6, 3.5], FEW = [-1, 0.3, 0.6, 1.5, 2.2], LONE = [...STEPS, ...Array.from({ length: 15 }, (_, i) => i < 7 ? -1.5 - i / 2 : i - 3)]
const around = (v, l) => v === 0 ? [0, 0.1, -0.1, 1, -1, 5, -5, 30, -30].slice(0, l.length) : [v, ...l.map(s => v * s)]

class Search {
  constructor(p, pins, opts) {
    const own = p.opts.locked || (() => false), more = opts.locked || (() => false)
    Object.assign(this, { base: p, pins, opts, locked: l => !!own(l) || !!more(l), end: Date.now() + (opts.time ?? 1500), last: p, runs: 0, tried: 0, closest: null, seen: new Map() })
  }
  get over() { return Date.now() > this.end }
  run(source) { this.runs++; return this.last = this.last.rerun(source) }
  /** What each pin asks for in this run. */
  ask(p, held) {
    const all = this.pins.map(x => goalsOf(p, x)); if (all.some(g => !g)) return null
    const goals = all.flat(), nums = goals.filter(g => g.num)
    return { nums, texts: goals.filter(g => g.lit), tape: nums.length ? new Tape(nums.map(g => g.num)) : null }
  }
  write(vars, x) {
    const edits = [], texts = this.texts || []
    for (const [i, v] of vars.entries()) { if (x[i] === v.leaf.v) continue; const e = editFor(v.leaf, x[i], this.base.lits); if (!e || e.more?.length) return null; edits.push(e) }
    for (const g of texts) { const lit = this.base.lits[g.lit.id], q = lit.kind === 'tpl' ? null : lit.raw[0]; edits.push({ lit, start: lit.start, end: lit.end, text: lit.write ? lit.write(g.text) : q ? JSON.stringify(g.text).slice(1, -1).replace(/\\"/g, '"').replaceAll(q, '\\' + q).replace(/^|$/g, q) : g.text.replace(/[\\`]|\$\{/g, '\\$&'), from: lit.value, to: g.text, kind: 'text' }) }
    if (!edits.length) return null
    const [first, ...more] = edits
    return { edits, source: applyEdit(this.base.source, { ...first, more }) }
  }
  /**
   * From these values to ones that a real run agrees with. `near`: as close as it gets, when nothing does it.
   * Gives { program, x, source, edits } or null.
   */
  settle(vars, x, from = null, near = false) {
    let p = from || this.base, left = Infinity, best = null
    // Far from today's values other checks may hold, so its own run says more.
    if (!from && vars.some((v, i) => x[i] !== v.leaf.v)) { const w = this.write(vars, x); if (!w) return null; try { p = this.run(w.source) } catch (e) { if (e instanceof TooLong) throw e; return null } if (p.error && !this.base.error) return null }
    for (let turn = 0, most = this.opts.only ? 5 : 8; turn < most; turn++) {
      const a = this.ask(p); if (!a?.tape) break
      const slots = vars.map(v => a.tape.names.get(v.name)); if (slots.some(s => s === undefined)) break
      const goals = near ? a.nums.map(g => g.pin.held || !g.far ? { ...g, hard: 50 } : { ...g, w: g.pin.within || Math.max(Math.abs(g.target), 1) * 0.01 }) : a.nums
      const got = descend(a.tape, goals, slots, x)
      const most = Math.sqrt(got.err) + 0.15, good = near ? v => goals.every((g, i) => !g.hard || g.accept(v[i])) && Math.sqrt(off(goals, v)) <= most : v => goals.every((g, i) => g.accept(v[i]))
      const y = got.x.every(Number.isFinite) && shorten(a.tape, goals, slots, got.x, vars.map(v => v.leaf.v), good)
      if (!near && !y && got.err > goals.length) { this.note(vars, got.x, got.err); break }
      const z = y || got.x, w = this.write(vars, z); if (!w) break
      let q; try { q = this.run(w.source) } catch (e) { if (e instanceof TooLong) throw e; break }
      if (q.error && !this.base.error) break
      if (!near && this.pins.every(pin => stands(q, pin))) return { program: q, x: z, ...w }
      const b = this.ask(q); if (!b) break
      const e = off(near ? b.nums.map(g => g.pin.held || !g.far ? { ...g, hard: 50 } : g) : b.nums, b.nums.map(g => g.num.v))
      if (near && this.pins.every(pin => !pin.held || stands(q, pin)) && (!best || e < best.err)) best = { program: q, x: z, err: e, ...w }
      if (!(e < left * 0.7) && turn > 1 || this.over) break
      left = Math.min(left, e); p = q; x = z
    }
    return near ? best : null
  }
  note(vars, x, err) {  const l = this.near ||= []; l.push({ vars, x, err }); l.sort((a, b) => a.err - b.err); if (l.length > 6) l.pop() }
  /** How far a set of values is from today's, and how likely its numbers are to be meant: the lower the better. A share
   *  such as 0.98 stays below 1, and a small whole number without a name, an index or a side, whole. */
  price(vars, x) { return vars.reduce((s, v, i) => { const a = v.leaf.v, b = x[i]; return s + v.cost + apart(a, b, v.angle) + (Number.isInteger(a) && !Number.isInteger(b) ? v.lit.whole || Math.abs(a) < 10 && v.c.role === 'data' && /^$|\]$/.test(v.lit.label) ? 2 : 0.2 : 0) + (Math.abs(a) < 1 && Math.abs(a) > 0.5 && Math.abs(b) >= 1 ? 1.5 : 0) }, 0) }
  /** Would a person make this change? See honest.js. */
  fair(vars, x) {
    if (vars.some((v, i) => v.fixed && v.leaf.v * x[i] < 0)) return 'soft'
    for (const [i, v] of vars.entries()) for (const g of this.first.nums) {
      const c = { ...v.c, to: x[i], goal: g.num }
      if (!new Set(v.on).has(g)) continue
      const root = look(this.base, g.pin)
      if (never(c, root) || fakes(c, g.num)) return 'never'
      if (onlyPicked(c, root) || attempt(() => caption(this.base.ast, this.base.lits, c, root, this.locked))) return 'soft'
    }
    return 'fair'
  }
  take(vars, r, list, asked) {
    if (!r) return
    if (!asked && !(this.opts.least > 1) && vars.some((v, i) => r.x[i] === v.leaf.v)) return // fewer numbers do it as well, and those have been tried
    const kind = this.fair(vars, r.x); if (kind === 'never') return
    const film = r.program.film, reads = film ? film.shapes.flatMap(s => s.points.flatMap(p => p.map(Number))) : JSON.stringify([...r.program.snapshot()]), price = this.price(vars, r.x)
    const alike = o => film ? o.vars.map(v => v.name).join() === vars.map(v => v.name).join() && o.reads.length === reads.length && reads.every((v, i) => Math.abs(v - o.reads[i]) < 3) : o.reads === reads, same = list.find(alike)
    if (same && same.price <= price) return
    // With only one answer asked for, `pin` itself checks it last.
    const bad = this.opts.choices === false && this.base.film ? null : r.program.mismatch(); if (bad) { this.unsafe = bad; return }
    if (same) list.splice(list.indexOf(same), 1)
    // A start on the other side of 0, such as below the ground, is as far-fetched as a price past `FAR`.
    list.push({ vars, x: r.x, source: r.source, edits: r.edits, program: r.program, price, reads, soft: kind === 'soft' || price > FAR * vars.length || vars.some((v, i) => v.early && v.leaf.v * r.x[i] < 0), wild: kind !== 'soft' })
  }
  *sets(l, k, from = 0, head = []) { if (head.length === k) { yield head; return } for (let i = from; i < l.length; i++) if (!head.some(h => h.lit === l[i].lit)) yield* this.sets(l, k, i + 1, [...head, l[i]]) }
  /** Places to start from: where the picture, really drawn, is nearest to what was asked. */
  starts(vars, few) {
    const { tape, nums } = this.first, slots = vars.map(v => v.slot), keys = new Map(), l = few ? FEW : vars.length === 1 ? LONE : STEPS
    const axes = vars.map(v => around(v.leaf.v, l).sort((a, b) => a - b)), size = axes.map(a => a.length)
    const draw = few ? null : this.base.opts.probe?.(this.base, vars.map(v => v.lit)), frame = Math.max(...this.pins.map(x => +String(x.key).split('.')[0])), easy = draw && vars.every(v => v.leaf.t === 'lit') && this.pins.every(x => x.within && String(x.key).split('.')[0] == frame)
    const err = x => {
      if (easy) { const s = draw(x, frame); if (!s) return Infinity; let e = 0; for (const pin of this.pins) { const v = u(s.get(pin.key)?.part(pin.prop)); e += typeof v === 'number' ? ((v - pin.value) / pin.within) ** 2 : Infinity } return e }
      return off(nums, tape.run(slots, x))
    }
    const at = i => { let k = i; return axes.map((a, j) => { const v = k % size[j]; k = Math.floor(k / size[j]); return v }) }, total = size.reduce((a, b) => a * b, 1), e = new Array(total)
    for (let i = 0; i < total; i++) { if ((i & 15) === 0 && this.over) return []; e[i] = err(at(i).map((v, j) => axes[j][v])) }
    let step = 1; const steps = size.map(s => { const x = step; step *= s; return x }), out = []
    for (let i = 0; i < total; i++) { const v = at(i); if (Number.isFinite(e[i]) && v.every((c, j) => (c === 0 || e[i - steps[j]] >= e[i]) && (c === size[j] - 1 || e[i + steps[j]] >= e[i]))) out.push({ e: e[i], x: v.map((c, j) => axes[j][c]) }) }
    return out.sort((a, b) => a.e - b.e).slice(0, few ? 2 : 4).map(o => o.x)
  }
  find() {
    const { base: p, opts } = this, first = this.first = this.ask(p), most = opts.most ?? 3
    if (!first) return { list: [] }
    this.texts = [...new Map(first.texts.map(g => [g.lit.id, g])).values()]
    if (first.texts.some(g => this.texts.find(t => t.lit.id === g.lit.id).text !== g.text)) return { list: [], torn: true }
    const lit = this.texts.map(g => p.lits[g.lit.id]).find(this.locked); if (lit) return { list: [], shut: [lit] }
    // Words are held to the same rules as in `edit`.
    for (const g of this.texts) { const l = p.lits[g.lit.id], c = { kind: 'text', lit: l, start: l.start, end: l.end, from: l.value, to: g.text, text: '' }, root = look(p, g.pin); if (never(c, root) || attempt(() => caption(p.ast, p.lits, c, root, this.locked))) return { list: [], caption: l } }
    if (this.texts.length) { const w = this.write([], []), q = w && this.run(w.source); if (q && !q.error && this.pins.every(x => stands(q, x)) && !q.mismatch()) return { list: [{ vars: [], x: [], ...w, program: q, price: 0 }] } }
    if (!first.tape || !first.tape.leaves.length) return { list: [] }
    // Which pins each number can move at all.
    const feeds = first.nums.map(g => new Set(new Tape([g.num]).leaves.map(l => l.name)))
    const { fair, soft, shut } = candidates(p, first.tape, first.nums, feeds, this.locked, this.pins), miss = first.nums.filter(g => !g.accept(g.num.v))
    for (const v of [...fair, ...soft]) v.on = first.nums.filter((g, i) => feeds[i].has(v.name))
    this.fairs = fair; this.shut = shut
    let l = fair
    if (opts.prefer?.length) {
      const vars = opts.prefer.map(n => fair.find(v => v.name === n)), found = []
      if (vars.every(Boolean)) {
        const w = opts.warm, warm = w?.program && w.numbers?.join() === opts.prefer.join() ? w : null
        this.take(vars, this.settle(vars, warm ? warm.values : vars.map(v => v.leaf.v), warm?.program), found, true)
        if (!found.length && warm) this.take(vars, this.settle(vars, vars.map(v => v.leaf.v)), found, true)
        if (found.length && opts.choices === false) return { list: found }
        this.own = found[0]
      }
      if (opts.only) { this.fairs = vars.filter(Boolean); this.warm = opts.warm; return { list: found, shut } }
    }
    const search = (l, most) => {
      const list = this.own ? [this.own] : []
      for (let k = this.own ? this.own.vars.length : opts.least ?? 1; k <= Math.min(most, l.length); k++) {
        const sets = [...this.sets(l.slice(0, k === 3 ? 9 : 16), k)].filter(s => miss.every(g => s.some(v => v.on.includes(g))) && s.every(v => v.on.length)).sort((a, b) => a.reduce((s, v) => s + v.cost, 0) - b.reduce((s, v) => s + v.cost, 0)).slice(0, 80)
        const had = list.length, sum = s => s.reduce((n, v) => n + v.cost, 0)
        // A set can't be better than what its numbers cost to begin with, so past that point the best has been seen.
        const done = s => this.over || list.length - had >= (opts.choices === false ? 1 : MANY) && (!s || sum(s) >= Math.min(...list.map(r => r.price)))
        const rough = function* () { for (const s of sets) yield { s, ...descend((first.tape.reset(), first.tape), first.nums, s.map(v => v.slot), s.map(v => v.leaf.v), 20) } }
        for (const { s, x, err } of rough()) { if (done(s)) break; if (s === this.own?.vars) continue; if (err > first.nums.length * 1.5 && !this.bends(s)) { this.note(s, x, err); continue } this.tried++; this.take(s, this.settle(s, s.map(v => v.leaf.v)), list) }
        // Nothing near today's values: look further away.
        if (list.length === had) for (const s of sets.slice(0, 24)) { if (done(s)) break; for (const x of this.starts(s, k > 2)) { if (done()) break; this.take(s, this.settle(s, x), list) } }
        if (list.length && opts.choices !== false) for (const s of new Set([sets[0], [...list].sort((a, b) => a.price - b.price)[0].vars])) if (s.length === k) for (const x of this.starts(s, k > 2)) if (!this.over) this.take(s, this.settle(s, x), list)
        // One number is better than two, but not when it is one that nobody would think of.
        if (list.some(r => !r.soft && r.price < 1.8 + 1.2 * k) || this.over) break
      }
      return list.sort((a, b) => (b === this.own) - (a === this.own) || a.price - b.price)
    }
    let found = search(l, most)
    const ok = found.filter(r => !r.soft)
    if (ok.length) return { list: ok.filter(r => r.price < ok[0].price + 2).slice(0, MANY + 1), shut }
    if (!found.length && soft.length && !this.over && opts.choices !== false) { this.own = null; found = search([...fair, ...soft].slice(0, 8), Math.min(most, 2)).map(r => ({ ...r, soft: true })) }
    return { list: [], soft: found, shut }
  }
  /** Checks in the code can go another way, so that today's formula says little. Worth a run when the program is small. */
  bends() { return !!this.base.film && this.runs < 12 }
  /** As close as it gets. */
  reach() {
    const l = this.near || []; let best = null
    if (this.opts.only) {
      const vars = this.fairs, w = this.warm, on = w?.program && w.numbers.length === vars.length
      const r = vars.length && (on && this.settle(vars, w.values, w.program, true) || this.settle(vars, vars.map(v => v.leaf.v), null, true))
      return r && this.fair(vars, r.x) !== 'never' && !r.program.mismatch() ? { ...r, vars } : null
    }
    for (const s of this.fairs?.length ? [...this.sets(this.fairs.slice(0, 4), Math.min(this.opts.most ?? 3, this.fairs.length, 2))].slice(0, 4) : []) if (!l.some(o => o.vars.map(v => v.name).join() === s.map(v => v.name).join())) l.push({ vars: s, x: s.map(v => v.leaf.v), err: Infinity })
    for (const { vars, x } of l.slice(0, 5)) for (const from of [x, vars.map(v => v.leaf.v), ...(best && vars.length > 1 || this.over ? [] : this.starts(vars, vars.length > 2).slice(0, 2))]) {
      if (this.over && best) break
      if (!from.every(Number.isFinite)) continue
      const r = this.settle(vars, from, null, true); if (!r) continue
      // Of two that are as good as equally near, the likelier one.
      const price = this.price(vars, r.x); if (price > FAR * vars.length) continue
      r.far = Math.sqrt(r.err) * (1 + 0.003 * price)
      if (r.far >= (best?.far ?? Infinity) || this.fair(vars, r.x) !== 'fair' || r.program.mismatch()) continue
      best = { ...r, vars }
    }
    return best
  }
}

const line = (src, at) => src.slice(0, at).split('\n').length
/** What changed, with places in the new source. */
function told(p, r, program) {
  const now = program?.lits
  return r.edits.map(e => { const l = now?.[e.lit.id] ?? e.lit; return { id: e.lit.id, label: e.lit.label, start: l.start, end: l.end, before: e.lit.raw, after: now ? l.raw : e.text, from: e.from, to: e.to, line: line(p.source, e.start) } })
}
const shape = (p, r) => ({ source: r.source, price: r.price, distance: r.vars.reduce((s, v, i) => s + apart(v.leaf.v, r.x[i], v.angle), 0), changes: told(p, r, r.program), numbers: r.vars.map(v => v.name), values: r.x, ...(r.soft && { works: true }) })

/** See the top of this file. */
Program.prototype.pin = function (pins, opts = {}) {
  const base = this, end = Date.now() + Math.max(EDIT, (opts.time ?? 1500) + 2000), all = list(this, [].concat(pins), [].concat(opts.keep ?? []), opts.within ?? WITHIN)
  const no = o => ({ ok: false, ...o, source: base.source })
  const quit = r => { full(); return { program: size ? base : base.back(), ...r } }
  const lost = all.find(x => x.missing)
  if (lost) return { ...no({ kind: 'gone', reason: 'That output no longer exists.' }), program: this }
  if (this.late && !this.film) return { ...no({ kind: 'late', reason: 'This program goes on after its first run, and several outputs at once can only be changed in one that is done.' }), program: this }
  if (all.every(x => stands(this, x))) return { ok: true, unchanged: true, source: this.source, program: this, changes: [], choices: [], numbers: [], values: [] }
  const size = this.film && this.opts.film, frames = size?.frames, full = () => { if (size) size.frames = frames }
  try {
    return within(end, () => {
      // While looking, a film need not run past the last frame that is pinned.
      if (size && !opts.only) size.frames = Math.max(...all.map(x => +String(x.key).split('.')[0]))
      const s = new Search(this, all, opts), { list: found, soft, shut, torn, caption: only } = s.find()
      while (found.length) {
        const r = found[0]
        if (size) size.frames = frames
        const q = (!size || opts.only) && s.last === r.program ? r.program : s.run(r.source)
        // It may still go wrong after that frame.
        if (size && (q.error && !this.error || !all.every(x => stands(q, x)) || q.mismatch())) { found.shift(); continue }
        const also = q.film ? [] : compare(this.snapshot(), q.snapshot(), all[0].key).also.filter(a => !all.some(x => x.key === a.key))
        return { ok: true, ...shape(this, r), program: q, choices: found.map(f => shape(this, f)), chosen: 0, also, runs: s.runs }
      }
      if (opts.explain === false) return quit(no({ kind: 'none', reason: 'Backwrite found no numbers in your code that do this.' }))
      return quit(this.film || !s.unsafe ? refuse(this, all, opts, s, { soft, shut, torn, only }, no) : no({ kind: 'unsafe', reason: `Refused: tracing this program changes how it behaves (${s.unsafe}).` }))
    })
  } catch (e) {
    if (!(e instanceof TooLong)) throw e
    return quit(no({ kind: 'slow', reason: 'Checking this took too long, so nothing was changed.' }))
  } finally { full() }
}

function refuse(p, all, opts, s, { soft = [], shut = [], torn, only }, no) {
  if (only) return no({ kind: 'caption', reason: `${nameLit(p.source, only).replace(/^./, c => c.toUpperCase())} is only a caption or a table that the code looks things up in, so changing it alone would leave the rest as it is.` })
  const plain = all.filter(x => !stands(p, x)).find(x => { const n = look(p, x); return !(n instanceof N) || !torn && !s.fairs?.length && !shut.length && !soft.length })
  if (plain) { const n = look(p, plain); return no({ kind: n?.d >= LOST ? 'much' : 'unknown', reason: n?.d >= LOST ? 'This number takes more steps to work out than Backwrite can follow, so it can\'t find what to change.' : 'This did not come from a number or text in your code that Backwrite can find.' }) }
  if (!s.fairs?.length && shut.length && !soft.length) return no({ kind: 'locked', reason: shut.length === 1 ? `This can only come from ${nameLit(p.source, shut[0])}, which is locked.` : 'Everything that could change this is locked.' })
  const most = Math.min(opts.most ?? 3, Math.max(s.fairs?.length ?? 0, 1)), open = shut.length ? 'unlocked ' : '', late = s.over
  // Which pin stands in the way? Leave each out in turn and really solve the rest.
  const groups = [...new Set(all.map(x => x.i))], conflicts = []
  if (groups.length > 1 && !opts.only) for (const g of groups) {
    const rest = all.filter(x => x.i !== g); if (rest.every(x => stands(p, x))) continue
    const t = new Search(p, rest, { ...opts, choices: false, prefer: undefined, time: 500 }); t.last = s.last
    const { list: got } = t.find(); s.last = t.last
    if (got.length) conflicts.push({ pin: g, held: all.find(x => x.i === g).held, without: shape(p, got[0]) })
  }
  // Holding still what holds still already leaves nothing to solve, so then the pins that ask for something are the ones in the way.
  s.end = Date.now() + (opts.only ? 150 : 700)
  const r = torn ? null : s.reach()
  const nearest = r && { ...shape(p, r), program: r.program, pins: all.map(x => ({ key: x.key, prop: x.prop, asked: x.value, value: u(look(r.program, x)), held: x.held })) }
  const extra = { ...(conflicts.length && { conflicts }), ...(nearest && { nearest }) }
  if (soft.length) {
    const b = soft[0], i = Math.max(b.vars.findIndex((v, i) => v.scene || v.fixed && v.leaf.v * b.x[i] < 0 || v.lit.works || v.lit.soft), 0), v = b.vars[i], c = b.edits[i]
    const why = b.wild ? 'and by so much that it is hardly what is meant' : v.scene ? 'and that would also move things that stand still' : v.fixed && v.leaf.v * b.x[i] < 0 ? `making it ${b.x[i]}, the other side of 0` : 'which is part of how the answer is worked out'
    return no({ kind: 'formula', reason: `All that Backwrite found for this is to change ${c.lit.label ? snippet(c.lit.label) : c.lit.raw} on line ${line(p.source, c.start)}${b.edits.length > 1 ? ' together with another number' : ''}, ${why}.`, choices: soft.slice(0, MANY).map(x => shape(p, x)), ...extra })
  }
  if (torn) return no({ kind: 'conflict', reason: 'Two of these come from the same words in your code, and can\'t read differently.', ...extra })
  const words = most === 1 ? `no ${open}number` : `no set of up to ${['', 'one', 'two', 'three'][most] ?? most} ${open}numbers`, time = late ? ' in the time it had' : ''
  if (conflicts.length) return no({ kind: 'conflict', reason: `Backwrite found ${words} that does all of this at once${time}. ${conflicts.length === 1 ? 'Without one of the pins it works.' : `It works without any one of ${conflicts.length} pins.`}`, ...extra })
  return no({ kind: late ? 'slow' : 'none', reason: `Backwrite found ${words} in your code that does this${time}.`, ...extra })
}
