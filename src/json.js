// JSON and structuredClone with the trail kept. The browser's own functions always do the work and decide every
// shape, order and error; this only finds out where each value in their result came from and puts its trail back.
import { N, K, mk, u, str, cat, flat, slice, deep, wraps } from './runtime.js'
import { rawText } from './functext.js'

const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k)
const isNode = x => x instanceof N
const open = x => typeof x === 'object' && x !== null && !isNode(x)

// ---- text inside quotes ----
const enc = x => JSON.stringify(x).slice(1, -1)
const dec = x => JSON.parse('"' + x + '"')
/** The escaped text for an edited value, keeping the parts nobody touched as they were written. */
function respell(raw, text) {
  const at = [0], was = dec(raw); let i = 0
  while (i < raw.length) { i += raw[i] !== '\\' ? 1 : raw[i + 1] === 'u' ? 6 : 2; at.push(i) }
  let s = 0, e = 0
  while (s < was.length && s < text.length && was[s] === text[s]) s++
  while (e < was.length - s && e < text.length - s && was[was.length - 1 - e] === text[text.length - 1 - e]) e++
  const out = raw.slice(0, at[s]) + enc(text.slice(s, text.length - e)) + raw.slice(at[was.length - e])
  return dec(out) === text ? out : enc(text)
}
// `back` undoes `f`: given the new result, what the source text must be (null when no text gives it).
const WAYS = {
  enc: { f: enc, back: (n, t) => { try { const x = dec(t); return enc(x) === t ? x : null } catch { return null } } },
  dec: { f: x => { try { return dec(x) } catch { return NaN } }, back: (n, t) => respell(n.src.v, t) },
}
function through(way, n, v) {
  if (n.t === 'k') return K(v)
  if (n.t === 'fmt' && n.v === v) return n
  if (n.t === 'map' && n.way !== way && n.src.v === v) return n.src
  return mk('map', v, { src: n, way, ...WAYS[way] })
}
/** Escape or unescape a traced text piece by piece, so that joined text stays joined. */
function recode(way, n, v) {
  const ps = flat(n)
  if (ps.length > 1) {
    try { const vs = ps.map(p => WAYS[way].f(p.v)); if (vs.join('') === v) return cat(ps.map((p, i) => through(way, p, vs[i]))) } catch {}
  }
  return through(way, ps.length === 1 ? ps[0] : n, v)
}

// ---- parse ----
const number = s => /^-?(0|[1-9]\d*)(\.\d+)?([eE][-+]?\d+)?$/.test(s) ? Number(s) : NaN
function parsedNumber(n, v) {
  const p = flat(n)
  if (p.length === 1 && p[0].t === 'fmt' && p[0].plain && Object.is(p[0].num.v, v)) return p[0].num
  return mk('parse', v, { str: n, f: number, data: true })
}
/** Go through valid JSON text beside the object made from it, and tell `leaf` where each simple value is written. */
function walk(s, holder, leaf) {
  const stack = []
  let f = { o: holder, list: false, k: '', named: true }, i = 0
  const done = () => { if (f.list) f.k++; else f.named = false }
  while (i < s.length) {
    const c = s.charCodeAt(i)
    if (c === 123 || c === 91) {
      const v = f.o && own(f.o, f.k) ? f.o[f.k] : null
      stack.push(f); f = { o: open(v) ? v : null, list: c === 91, k: c === 91 ? 0 : '', named: false }; i++
    } else if (c === 125 || c === 93) { f = stack.pop(); done(); i++ }
    else if (c === 34) {
      let j = i + 1, d, esc = false
      while ((d = s.charCodeAt(j)) !== 34) if (d === 92) { esc = true; j += 2 } else j++
      const raw = s.slice(i + 1, j), v = esc ? dec(raw) : raw
      if (f.list || f.named) { if (f.o) leaf(f.o, f.k, v, i, j + 1); done() } else { f.k = v; f.named = true }
      i = j + 1
    } else if (c === 44 || c === 58 || c <= 32) i++
    else {
      let j = i + 1, d
      while (j < s.length && (d = s.charCodeAt(j)) > 32 && d !== 44 && d !== 93 && d !== 125) j++
      if (f.o) leaf(f.o, f.k, c === 116 ? true : c === 102 ? false : c === 110 ? null : Number(s.slice(i, j)), i, j)
      done(); i = j
    }
  }
}
const givesSource = (() => { let yes = false; JSON.parse('1', (k, v, c) => { yes = !!c && own(c, 'source') }); return yes })()

/** JSON.parse with a reviver, step for step as the standard says: the reviver must see traced values. */
function revive(holder, reviver, notes, invoke) {
  // A value counts as "as written" only while nothing has replaced it.
  const go = (h, k, note) => {
    const v = h[k], asWritten = !!note && Object.is(note.v, u(v))
    if (open(v)) {
      const kids = asWritten ? notes.get(v) : null
      const visit = p => {
        const r = go(v, p, kids?.get(p))
        if (u(r) === undefined) Reflect.deleteProperty(v, p)
        else Reflect.defineProperty(v, p, { value: r, writable: true, enumerable: true, configurable: true })
      }
      if (Array.isArray(v)) for (let i = 0, n = v.length; i < n; i++) visit(String(i)); else for (const p of Object.keys(v)) visit(p)
    }
    return invoke(reviver, h, givesSource ? [k, v, asWritten && note.src !== undefined ? { source: note.src } : {}] : [k, v])
  }
  return go(holder, '', notes.get(holder).get(''))
}

function traceParse(x, reviver, invoke) {
  const s = u(x), root = { '': JSON.parse(s) }, revives = typeof reviver === 'function', traced = isNode(x)
  if (!traced && !revives) return root['']
  walk(s, root, (o, k, v, a, b) => {
    // Written twice: only the last one is in the result.
    if (!traced || typeof v !== 'string' && typeof v !== 'number' || !own(o, k) || !Object.is(u(o[k]), v)) return
    if (typeof v === 'number') { const n = slice(x, a, b); if (n.t !== 'k') o[k] = parsedNumber(n, v); return }
    const n = v === '' && (x.t === 'lit' || x.t === 'sub') ? mk('sub', '', x.t === 'sub' ? { src: x.src, s: x.s + a + 1, e: x.s + a + 1 } : { src: x, s: a + 1, e: a + 1 }) : slice(x, a + 1, b - 1)
    if (n.t !== 'k') o[k] = recode('dec', n, v)
  })
  if (!revives) return root['']
  const notes = new Map(), note = (o, k, r) => { let m = notes.get(o); if (!m) notes.set(o, m = new Map()); m.set(String(k), r) }
  const objects = [root]
  while (objects.length) { const o = objects.pop(); notes.set(o, notes.get(o) || new Map()); for (const k of Object.keys(o)) { const v = o[k]; if (open(v)) { note(o, k, { v }); objects.push(v) } } }
  walk(s, root, (o, k, v, a, b) => { if (own(o, k) && Object.is(u(o[k]), v)) note(o, k, { v, src: traced ? slice(x, a, b) : s.slice(a, b) }) })
  return revive(root, reviver, notes, invoke)
}

// ---- stringify ----
const { toJSON, toISOString } = Date.prototype
let calls = 0
const salt = Math.random().toString(36).slice(2)
const jsonNumber = x => Number.isFinite(x) ? String(x) : 'null'
function written(n) {
  if (typeof n.v === 'number') return Number.isFinite(n.v) ? [mk('fmt', jsonNumber(n.v), { num: n, f: jsonNumber, plain: true })] : ['null']
  if (typeof n.v === 'string') return ['"', recode('enc', n, enc(n.v)), '"']
  return [str(n)]
}
/** An object holding only the listed keys, in the listed order. Null when objects can't keep that order. */
function picker(list) {
  const keys = [...new Set(list.map(k => typeof k === 'string' || typeof k === 'number' || k instanceof String || k instanceof Number ? String(k) : null).filter(k => k !== null))]
  if (Object.keys(Object.fromEntries(keys.map(k => [k, 0]))).some((k, i) => k !== keys[i])) return null
  const made = new Map()
  return v => {
    if (!open(v) || Array.isArray(v) || v instanceof String || v instanceof Number || v instanceof Boolean || Object.prototype.toString.call(v) === '[object BigInt]' || JSON.isRawJSON?.(v)) return v
    if (made.has(v)) return made.get(v)
    const o = Object.create(Object.getPrototypeOf(v)); made.set(v, o)
    for (const k of keys) Object.defineProperty(o, k, { value: v[k], enumerable: true })
    return o
  }
}
function traceStringify(a, invoke) {
  // Each traced value goes in as a marker, so its place in the finished text is known exactly.
  const tag = `@bw${salt}${++calls}:`, found = []
  const mark = v => !isNode(v) ? v : typeof v.v === 'string' || typeof v.v === 'number' || typeof v.v === 'boolean' ? tag + (found.push(v) - 1) + '@' : v.v
  let by = a[1], hold = x => x, r
  // A date is asked for its own text before anyone here sees it. Ask again, the same way, for that text with its trail.
  // Not where that could be noticed: a getter, a proxy, or a date with a text of its own.
  const seen = (o, k, v) => {
    const d = typeof v === 'string' && open(o) && !wraps.has(o) ? Object.getOwnPropertyDescriptor(o, k)?.value : null
    if (!open(d) || wraps.has(d) || !(d instanceof Date) || d.toJSON !== toJSON || d.toISOString !== toISOString) return v
    const n = invoke(toISOString, d, []); return isNode(n) && n.v === v ? n : v
  }
  if (typeof by === 'function') r = function (k, v) { return mark(invoke(by, this, [k, seen(this, k, v)])) }
  else if (Array.isArray(by)) { by = by.map(u); const pick = picker(by); if (pick) r = function (k, v) { return pick(mark(seen(this, k, v))) }; else { r = by; hold = mark } }
  else r = function (k, v) { return mark(seen(this, k, v)) }
  const was = N.hold; let out
  N.hold = hold
  try { out = JSON.stringify(a[0], r, u(a[2])) } finally { N.hold = was }
  if (out === undefined || !found.length) return out
  const parts = out.split(new RegExp(`"${tag}(\\d+)@"`)), all = []
  parts.forEach((p, i) => { if (i % 2) all.push(...written(found[p])); else if (p) all.push(p) })
  return all.some(isNode) ? cat(all) : all.join('')
}

// ---- structuredClone ----
const native = f => typeof f === 'function' && /\[native code\]/.test(rawText(f))
/** Is this an ordinary record or an instance of a class written in the program, with nothing hidden inside? */
function ordinary(x) {
  if (wraps.has(x)) return false
  for (let p = Object.getPrototypeOf(x); p; p = Object.getPrototypeOf(p)) {
    const c = Object.getOwnPropertyDescriptor(p, 'constructor')?.value
    if (native(c) && c.name !== 'Object') return false
  }
  return !/^\[object (?!Object|Arguments)/.test(Object.prototype.toString.call(x)) || own(Object.getPrototypeOf(x) || {}, 'constructor')
}
/** A copy with no trails for the browser to clone, and a note of which trail was where. Anything special (dates, errors, proxies...) goes in as it is. */
function strip(x, plain, kept) {
  if (isNode(x)) return x.v
  if (!open(x)) return x
  if (plain.has(x)) return plain.get(x)
  const map = x instanceof Map, set = x instanceof Set, arr = Array.isArray(x)
  if (wraps.has(x) || !map && !set && !arr && !ordinary(x)) return x
  // The browser has its own answer to these.
  if (Object.prototype.toString.call(x) === '[object Arguments]') return deep(x)
  const copy = map ? new Map() : set ? new Set() : arr ? new Array(x.length) : {}, note = []
  plain.set(x, copy)
  if (map) for (const [k, v] of Map.prototype.entries.call(x)) { note.push([k, v]); copy.set(strip(k, plain, kept), strip(v, plain, kept)) }
  else if (set) for (const v of Set.prototype.values.call(x)) { note.push([v, v]); copy.add(strip(v, plain, kept)) }
  else for (const k of Object.keys(x)) { const v = x[k]; note.push([k, v]); Object.defineProperty(copy, k, { value: strip(v, plain, kept), writable: true, enumerable: true, configurable: true }) }
  kept.set(x, note)
  return copy
}
function restore(x, clone, kept, done) {
  const note = open(x) && !done.has(x) && kept.get(x)
  if (!note || !open(clone)) return
  done.add(x)
  if (clone instanceof Map) {
    const now = [...clone]
    note.forEach(([k, v], i) => { restore(k, now[i][0], kept, done); if (!isNode(v)) restore(v, now[i][1], kept, done); else if (Object.is(now[i][1], v.v)) clone.set(now[i][0], v) })
  } else if (clone instanceof Set) { const now = [...clone]; note.forEach(([v], i) => restore(v, now[i], kept, done)) }
  else for (const [k, v] of note) if (own(clone, k)) { if (!isNode(v)) restore(v, clone[k], kept, done); else if (Object.is(clone[k], v.v)) clone[k] = v }
}
function traceClone(f, self, a) {
  if (!a.length) return f.call(self)
  const x = a[0], kept = new Map(), clone = f.call(self, strip(x, new Map(), kept), ...a.slice(1).map(y => deep(y)))
  if (isNode(x)) return x
  restore(x, clone, kept, new Set())
  return clone
}

export function keepJson(special, { invoke, text, window: G }) {
  special.set(JSON.parse, (self, a) => { const t = text(a[0]); return traceParse(t, a[1], invoke) })
  special.set(JSON.stringify, (self, a) => traceStringify(a, invoke))
  for (const f of new Set([globalThis.structuredClone, G?.structuredClone])) if (typeof f === 'function') special.set(f, (self, a) => traceClone(f, G && f === G.structuredClone ? G : undefined, a))
}
