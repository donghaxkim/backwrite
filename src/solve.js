// Works backwards: given a trail and a wanted result, find new literal values.
import { N, OPS, flat } from './runtime.js'
import { spend } from './budget.js'
import { guesses } from './edge.js'
import { belongsToLost } from './faking.js'
import { misplaced } from './dates.js'
import { once, uncut, unpad, wholes } from './whole.js'
import { tallied } from './tally.js'
import { takes, takesAny } from './touching.js'
import { solveBig } from './bigint.js'
import { isLetter, single } from './letters.js'
import { alike, numberGoal, regrouped } from './formats.js'
import { LEAST, flips, lossy } from './least.js'

export const kids = n => n.t === 'op' || n.t === 'fn' || n.t === 'pick' ? n.args : n.t === 'cat' ? n.parts : n.t === 'fmt' ? [n.num] : n.t === 'parse' ? [n.str] : n.src ? [n.src] : []

/** Every literal (and every number written inside a string) that feeds a value. */
export function leaves(root) {
  const seen = new Set(), out = new Map(), stack = [root], letters = []
  while (stack.length) {
    const n = stack.pop()
    if (!(n instanceof N) || seen.has(n)) continue
    seen.add(n)
    if (isLetter(n)) { if (textSource(n.str)) letters.push(n); continue }
    if (n.t === 'lit' && (typeof n.v === 'number' || typeof n.v === 'bigint')) out.set(n, n)
    else if (n.t === 'parse' && textSource(n.str) && (Number.isFinite(n.v) || typeof n.v === 'bigint')) { out.set(n, n); continue }
    stack.push(...kids(n))
  }
  for (const l of single(letters)) out.set(l, l)
  spend(seen.size)
  return [...out.values()]
}
export function allLits(root) {
  const seen = new Set(), ids = new Set(), stack = [root]
  while (stack.length) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (n.t === 'lit') ids.add(n.id); stack.push(...kids(n)) }
  spend(seen.size)
  return ids
}
// "1,200" with its comma taken out is in pieces, but still one number written in one text. So is one that a reader takes letter by
// letter, and puts together with a "." of its own: where the digits come from is what counts.
export function textSource(n) { let p = flat(n); if (p.length !== 1) { const some = p.filter(x => /\d/.test(x.v)); if (some.length && p.every(x => some.includes(x) || /^[-+.,\s]*$/.test(x.v))) p = some; const l = p.map(textSource); return l[0] && l.every(x => x === l[0]) ? l[0] : null } n = p[0]; return n.t === 'lit' ? n : n.t === 'sub' || n.t === 'map' || n.t === 'key' ? textSource(n.src) : n.t === 'fn' && n.args.length === 1 && typeof n.args[0].v === 'string' ? textSource(n.args[0]) : null }

const GONE = {}
/** A search may ask for 10n ** 100000000n, which nothing can interrupt. */
const power = (a, b) => { if (typeof a === 'bigint' && typeof b === 'bigint' && a.toString(16).length * Number(b) > 2.5e5) throw GONE; return a ** b }
/** The part of the trail that depends on one leaf, ready to replay with other values. */
export function plan(root, leaf) {
  const dep = new Map(), order = [], stack = [[root, 0]]
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i] = top
    if (dep.has(n)) { stack.pop(); continue }
    if (n === leaf || n.t === 'lit' && leaf.t === 'lit' && n.id === leaf.id) { dep.set(n, true); stack.pop(); continue }
    const ks = kids(n)
    if (i < ks.length) { top[1]++; if (!dep.has(ks[i])) stack.push([ks[i], 0]); continue }
    const d = ks.some(k => dep.get(k))
    dep.set(n, d); if (d) order.push(n)
    stack.pop()
  }
  spend(dep.size)
  // Each step once, in order: `from` says where its inputs are, as a place in the list or, under 0, a value that stays as it is.
  const place = new Map(order.map((n, i) => [n, i + 1])), fixed = [], val = new Array(order.length + 1)
  const isLeaf = n => n === leaf || n.t === 'lit' && leaf.t === 'lit' && n.id === leaf.id
  const where = n => isLeaf(n) ? 0 : place.get(n) ?? -fixed.push(n.v)
  const kind = { op: 1, cat: 2, fn: 3, pick: 4, sub: 5 }, steps = []
  // With another value a step may have nothing to work on (a cut from a text that is no longer made). Then it gives
  // nothing, and so does every step that needs it: `run` never throws, and undefined means "can't tell".
  const get = p => { const v = p < 0 ? fixed[-p - 1] : val[p]; if (v === undefined) throw GONE; return v }
  const run = x => {
    if (!steps.length) for (const n of order) steps.push({ n, k: kind[n.t] || 0, f: n.t !== 'op' ? n.f : n.op === '**' ? power : OPS[n.op], from: kids(n).map(where) })
    val[0] = x
    for (let i = 0; i < steps.length; i++) {
      const { n, k, f, from } = steps[i]; let v
      try {
        if (k === 1) v = from.length === 2 ? f(get(from[0]), get(from[1])) : f(...from.map(get))
        else if (k === 2) { v = ''; for (const p of from) v += get(p) }
        else if (k === 3) v = f(...from.map(get))
        else if (k === 4) { const i = get(from[0]); v = i === n.args[0].v ? get(from[1]) : n.list[i] }
        else if (k === 5) v = get(from[0]).slice(n.s, n.e)
        else v = f(get(from[0]))
      } catch { v = undefined }
      val[i + 1] = v
    }
    return isLeaf(root) ? x : place.has(root) ? val[place.get(root)] : root.v
  }
  // Another value can make a step on the way fail, such as a slice of a text that is no longer there.
  const safely = x => { spend(order.length); try { return run(x) } catch { return undefined } }
  return { run: safely, dep, size: order.length, lossy: () => lossy(order, n => dep.get(n)), big: [leaf, root, ...order].some(n => typeof n.v === 'bigint'), isDep: n => dep.get(n) === true, odd: x => order.some(n => misplaced(n, a => a === leaf || a.t === 'lit' && leaf.t === 'lit' && a.id === leaf.id, x)) }
}

const turn = (c, half, ...ways) => ways.map(x => x + Math.round((c - x) / (half * Math.PI)) * half * Math.PI).sort((a, b) => Math.abs(a - c) - Math.abs(b - c))[0]
const INV = {
  '+': (t, i, o) => t - o, '-': (t, i, o) => i ? o - t : t + o, '*': (t, i, o) => t / o, '/': (t, i, o) => i ? o / t : t * o,
  '**': (t, i, o, c) => i ? Math.log(t) / Math.log(o) : (c < 0 && o % 2 === 0 ? -1 : 1) * (t < 0 && Math.abs(o % 2) === 1 ? -((-t) ** (1 / o)) : t ** (1 / o)),
  ...LEAST, // steps that throw something away
  neg: t => -t, abs: (t, i, o, c) => c < 0 ? -t : t, round: t => t, floor: t => t, ceil: t => t, trunc: t => t, fround: t => t,
  sqrt: t => t * t, 'Date.at': t => t, cbrt: t => t ** 3, exp: t => Math.log(t), log: t => Math.exp(t), log2: t => 2 ** t, log10: t => 10 ** t, expm1: t => Math.log1p(t), log1p: t => Math.expm1(t),
  asin: t => Math.sin(t), acos: t => Math.cos(t), atan: t => Math.tan(t), sinh: t => Math.asinh(t), cosh: (t, i, o, c) => c < 0 ? -Math.acosh(t) : Math.acosh(t), tanh: t => Math.atanh(t), asinh: t => Math.sinh(t), acosh: t => Math.cosh(t), atanh: t => Math.tanh(t),
  // These give the same number again and again. The nearest place to today's is meant.
  sin: (t, i, o, c) => turn(c, 2, Math.asin(t), Math.PI - Math.asin(t)), cos: (t, i, o, c) => turn(c, 2, Math.acos(t), -Math.acos(t)), tan: (t, i, o, c) => turn(c, 1, Math.atan(t)),
  max: t => t, min: t => t,
}

function algebra(root, leaf, p, target) {
  let n = root, t = target
  while (!(n === leaf || n.t === 'lit' && n.id === leaf.id)) {
    if (n.t !== 'op' || !INV[n.op]) return NaN
    const d = n.args.map((a, i) => p.isDep(a) ? i : -1).filter(i => i >= 0)
    if (d.length !== 1) return NaN
    const i = d[0], other = n.args.length === 2 ? n.args[1 - i].v : undefined
    t = INV[n.op](t, i, other, n.args[i].v)
    if (!Number.isFinite(t)) return NaN
    n = n.args[i]
  }
  return t
}

function search(g, x0, target) {
  const h = x => { const v = g(x); return typeof v === 'number' ? v - target : NaN }
  const h0 = h(x0)
  if (h0 === 0) return x0
  const unit = Math.max(Math.abs(x0), 1e-3)
  const between = (a, b, ha) => {
    for (let i = 0; i < 120; i++) {
      const m = (a + b) / 2
      if (m === a || m === b) break
      const hm = h(m)
      if (hm === 0) return m
      if (hm * ha < 0) b = m; else { a = m; ha = hm }
    }
    return Math.abs(h(a)) < Math.abs(h(b)) ? a : b
  }
  let L = x0, hL = h0, R = x0, hR = h0
  for (let k = 0; k < 90; k++) {
    const s = unit * 0.01 * 1.35 ** k
    for (const dir of x0 >= 0 ? [1, -1] : [-1, 1]) {
      const x = x0 + dir * s, hx = h(x)
      if (hx === 0) return x
      const prev = dir > 0 ? hR : hL, px = dir > 0 ? R : L
      if (Number.isFinite(hx) && Number.isFinite(prev) && hx * prev < 0) {
        return between(px, x, prev)
      }
      // Past an edge, such as asin(1.2), there is nothing. What is wanted may lie just before it.
      if (!Number.isFinite(hx) && Number.isFinite(prev)) {
        let a = px, b = x
        for (let i = 0; i < 60; i++) { const m = (a + b) / 2, hm = h(m); if (hm === 0) return m; if (!Number.isFinite(hm)) b = m; else if (hm * prev < 0) return between(a, m, prev); else a = m }
      }
      if (dir > 0) { R = x; hR = hx } else { L = x; hL = hx }
    }
  }
  return NaN
}

/** Straight on from how it moves near today's number. Finds what lies close to a place where the outcome jumps, such as a number that is packed into a few bits. */
function onward(g, x0, target) {
  let a = x0, x = x0 + Math.max(Math.abs(x0), 1e-3) * 0.01, ha = g(a) - target
  for (let i = 0; i < 12; i++) {
    const hx = g(x) - target
    if (hx === 0 || !Number.isFinite(hx) || hx === ha) return hx === 0 ? x : NaN
    const next = x - hx * (x - a) / (hx - ha); a = x; ha = hx; x = next
    if (x === a) return x
  }
  return x
}

/** The number with the fewest digits that is still accepted, nearest to x. */
export function shortest(x, accept) {
  if (!Number.isFinite(x)) return null
  if (x === 0) return accept(0) ? 0 : null
  const e = Math.floor(Math.log10(Math.abs(x)))
  for (let k = 1; k <= 17; k++) {
    const c = Number(x.toPrecision(k)), step = 10 ** (e - k + 1)
    const near = [c, Number((c + step).toPrecision(k)), Number((c - step).toPrecision(k))].sort((a, b) => Math.abs(a - x) - Math.abs(b - x))
    for (const y of near) if (accept(y)) return y === 0 ? 0 : y
  }
  return accept(x) ? x : null
}

/** How many digits a number needs, without the zeros at its end. */
const written = x => String(Math.abs(x)).replace(/0+$/, '').length

/** Find a new value for `leaf` so that `root` becomes acceptable (and `also(x)`, when given, agrees). */
export function solveLeaf(root, leaf, target, accept, also) {
  const p = plan(root, leaf)
  if (!p.isDep(root) && root !== leaf) return null
  // A price times a hundred may become a BigInt further on, but the price itself is an ordinary number.
  if (p.big && !(typeof leaf.v === 'number' && !Number.isInteger(leaf.v))) return solveBig(root, leaf, target, x => accept(x) && (!also || also(x)), p, INV)
  // A long trail and a target nothing can reach would otherwise take many seconds.
  let work = 1.2e7
  const aim = typeof target === 'bigint' ? Number(target) : target
  const run = x => (work -= p.size) > 0 ? p.run(x) : NaN, near = p.big ? x => { const v = run(x); return typeof v === 'bigint' ? Number(v) : v } : run
  const ok = x => { if (p.odd(x)) return false; const v = run(x); return v !== undefined && (typeof v === 'number' ? Number.isFinite(v) && accept(v) : accept(v)) && (!also || also(x)) }
  const loses = p.lossy(), turned = typeof root.v === 'number' && root.v < 0 !== aim < 0
  const guess = () => onward(near, leaf.v, aim)
  for (const get of [() => algebra(root, leaf, p, target), ...(loses ? [() => flips(leaf.v, ok) ?? NaN] : []), () => search(near, leaf.v, aim), guess]) {
    // 200 % 60 is 20 as well, but from 135 the way to it is 140. So making it shorter may not take it much further than the
    // change itself did, nor to the other side of 0.
    const x = get(), far = 2 * Math.abs(x - leaf.v), side = y => turned || !leaf.v || y < 0 === leaf.v < 0
    const plain = Number.isInteger(x) && Number.isInteger(leaf.v) && (loses || written(x) <= written(leaf.v)) && ok(x) // floor(135 / 60), 3 instead of 2: 180 and not 200
    const y = !loses ? plain ? x : shortest(x, ok) : plain && side(x) ? x : shortest(x, y => Math.abs(y - leaf.v) <= far && side(y) && ok(y))
    // The last way knows nothing of the numbers in between: 675248.001 is not a better seed than 675248.
    if (y === null || get === guess && Number.isInteger(leaf.v) && !Number.isInteger(y)) continue
    // Math.clz32(0.9) is Math.clz32(0): of a whole number make another one where that does it too.
    if (Number.isInteger(leaf.v) && !Number.isInteger(y)) for (const z of [Math.round(y), Math.floor(y), Math.ceil(y)]) if (z !== leaf.v && ok(z)) return z === 0 ? 0 : z
    return y
  }
  return null
}

// ---- text ----
export function diff(a, b) {
  let s = 0; while (s < a.length && s < b.length && a[s] === b[s]) s++
  let e = 0; while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++
  return { s, e: a.length - e, mid: b.slice(s, b.length - e) }
}
export function human(text) {
  const m = String(text).replace(/[\s,_\u00a0\u202f]/g, '').match(/^[^\d.+-]*\(?([-+\u2212]?)[^\d.]*(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+)[^\d]*$/i)
  if (!m) return NaN
  return (m[1] && m[1] !== '+' || /^\(.*\)$/.test(String(text).trim()) ? -1 : 1) * Number(m[2])
}

/** Ways to make a traced string read `text`: string literals to change, or numbers to solve. A number with `fair: false`
 *  is worth a try, but doesn't make today's text pass for `text`. `many` is asked when no one piece explains it. */
export function textGoals(n, text, many) {
  if (n.v === text) return []
  switch (n.t) {
    case 'lit': return typeof n.v === 'string' ? [{ lit: n, text }] : []
    case 'sub': { const g = textGoals(n.src, n.src.v.slice(0, n.s) + text + n.src.v.slice(n.e), many); if (g[0] && n.src.t === 'lit') g[0].at = [n.s, n.e, text]
      // The "50" cut out of "124.50" is not a "5", though 124.5 is the same number.
      return g.map(x => x.num && !(n.src.t === 'fmt' ? alike(n.src.f, text, n.v) : n.v === text) ? { ...x, fair: false } : x) }
    case 'key': return textGoals(n.src, text, many).map(g => ({ ...g, key: n, name: text }))
    case 'case': { const d = diff(n.v, text), s = n.src.v, mid = flat(n.src).some(p => p.t !== 'lit') && n.f(d.mid) === d.mid ? d.mid.toLowerCase() : d.mid; return textGoals(n.src, s.slice(0, d.s) + mid + s.slice(d.e), many) }
    case 'fn': return guesses(n, text).flatMap(([a, to]) => typeof to === 'string' ? textGoals(a, to, many) : [{ num: a, target: to, accept: x => n.f(...n.args.map(b => b === a ? x : b.v)) === text }])
    case 'pick': return n.list.includes(text) ? [] : textGoals(n.args[1], text, many)
    case 'map': { const s = n.back(n, text); return s === null ? [] : textGoals(n.src, s, many) }
    case 'pad': { const by = unpad(n.f, n.side, text, n.pad.length); if (by.length) return once(by.flatMap(x => textGoals(n.src, x, many)))
      const x = n.side === 'padStart' && text.startsWith(n.pad[0]) ? text.replace(new RegExp('^' + n.pad[0].replace(/\W/g, '\\$&') + '+(?=.)'), '') : n.side === 'padEnd' ? text.slice(0, text.length - n.pad.length) : text; return textGoals(n.src, x, many).map(g => g.num && n.pad[0] !== ' ' ? { ...g, fair: false } : g) }
    case 'fmt': { const g = numberGoal(n, text); return g ? [g] : [] }
    case 'cat': {
      // A step that reads the whole text can't be judged by its pieces alone (see whole.js).
      const [first, last] = n.holds ? wholes(n, text, textGoals) : [[], []]
      const parts = flat(n), d = diff(n.v, text), out = [], lost = belongsToLost(parts, d)
      let at = 0, between = false
      for (const [i, p] of parts.entries()) {
        const a = at, b = at + p.v.length; at = b
        if (a > d.s || b < d.e || lost && !p.num) continue
        // "5 and 5" to "55 and 55" looks like a longer " and ", so ask here too.
        if (a === d.s && b === d.e) between = true
        // The common start and end can swallow repeated characters, so widen to the whole piece.
        const now = text.slice(a, text.length - (n.v.length - b))
        if (!takes(parts, i, now)) out.push(...textGoals(p, now, many))
      }
      const one = uncut(parts, n.v, text) || (out.length ? out : joined(parts, n.v, text, d))
      let got = one.length ? one : regrouped(parts, n.v, text, d)
      if (many && (!got.length || between)) got = [...many(n, text).filter(g => !takesAny(parts, g)), ...got]
      return first.length || last.length ? once([...first, ...got, ...last]) : got
    }
  }
  return []
}

/** What `root` would be if `leaf` became x. */
export function replay(root, leaf, x) { const p = plan(root, leaf); return root === leaf ? x : p.isDep(root) ? p.run(x) : root.v }
/** Would this output change if `leaf` became x? */
export function moves(root, leaf, x) { const p = plan(root, leaf); return p.isDep(root) && p.run(x) !== root.v || root === leaf }
/** Fewest steps between an output and a leaf. */
export function depth(root, leaf) {
  let level = [root], d = 0; const seen = new Set(level)
  while (level.length) {
    const next = []
    for (const n of level) { if (n === leaf || n.t === 'lit' && n.id === leaf.id) return d; for (const k of kids(n)) if (!seen.has(k)) { seen.add(k); next.push(k) } }
    level = next; d++
  }
  return d
}

/** "New" made as "n".toUpperCase() + "ew": pieces of one text, side by side, changed together. */
function joined(parts, whole, text, d) {
  const home = n => { if (n.t === 'map') return n.src.v === n.v ? home(n.src) : null; if (n.t === 'case') { const h = home(n.src); return h && { ...h, up: n } } if (n.t === 'sub') { const h = home(n.src); return h && !h.up ? { lit: h.lit, s: h.s + n.s, e: h.s + n.e } : null } return n.t === 'lit' && typeof n.v === 'string' ? { lit: n, s: 0, e: n.v.length } : null }
  let at = 0, first = -1, last = -1; const starts = parts.map(p => { const x = at; at += p.v.length; return x })
  parts.forEach((p, i) => { if (starts[i] + p.v.length > d.s && starts[i] < Math.max(d.e, d.s + 1)) { if (first < 0) first = i; last = i } })
  if (first < 0) return []
  for (const [i, j] of [[first, last], [Math.max(first - 1, 0), last]]) {
    const homes = parts.slice(i, j + 1).map(home)
    // A "." that a reader of numbers put there itself, where the text it read has one as well.
    homes.forEach((h, k) => { const [a, b] = [homes[k - 1], homes[k + 1]]; if (a && b && a.lit === b.lit && h?.lit !== a.lit && a.lit.v.slice(a.e, b.s) === parts[i + k].v) homes[k] = { lit: a.lit, s: a.e, e: b.s } })
    if (homes.length < 2 || homes.some((h, k) => !h || h.lit !== homes[0].lit || k && h.s !== homes[k - 1].e)) continue
    const lit = homes[0].lit, end = homes[homes.length - 1].e
    let now = text.slice(starts[i], text.length - (whole.length - starts[j] - parts[j].v.length))
    const n = homes[0].e - homes[0].s
    if (homes[0].up && homes[0].up.v !== homes[0].up.src.v) now = homes[0].up.v === homes[0].up.v.toUpperCase() ? now.slice(0, n).toLowerCase() + now.slice(n) : now.slice(0, n).toUpperCase() + now.slice(n)
    return [{ lit, text: lit.v.slice(0, homes[0].s) + now + lit.v.slice(end) }]
  }
  return []
}
const KNOWN = new Set([Math, Number].flatMap(o => Object.getOwnPropertyNames(o).map(k => o[k])).filter(v => typeof v === 'number' && v !== 1))
/** Is part of this number a count, an index, a date or anything else that isn't written in the code? `lost` leaves out counts. */
export function unwritten(root, lost, letters) {
  const seen = new Set(), stack = [root]
  while (stack.length) {
    const n = stack.pop(); if (seen.has(n)) continue; seen.add(n)
    if (n.now || !letters && isLetter(n)) return true
    if (!lost && tallied(n)) return true
    if (n.t === 'op' && !(lost && n.by !== undefined) && n.args.some(a => a.t === 'k' && !a.given && /^(number|string|boolean|bigint)$/.test(typeof a.v) && !KNOWN.has(a.v))) return true
    stack.push(...kids(n))
  }
  spend(seen.size)
  return false
}
