// The edge between traced code and the browser's own functions.
//
// A native function takes plain values and gives back plain values, so a trail ends there. This file
// picks it up again on the other side, in one of three ways:
//   recipe  For a function known to depend on nothing but plain data, keep "the same call again" as a step (`fn`).
//           It is solved by guessing an argument and running the call: a guess counts only if the call gives the wanted text.
//   memory  An object that was handed one traced value, and later reads back exactly that value, gives the trail back.
//   echo    A text result that contains a traced argument, unchanged and exactly once, got that stretch from it.
// Memory and echo can only be wrong about where a value came from, never about the value itself. An edit is still
// checked by running the new source, so a wrong trail ends in a refusal. A recipe is never replayed with functions,
// getters or class instances among its arguments, so replaying it cannot run any of the program's own code.
import { assign, N, deep, slice, cat, num, op, original, placeAt, str, u } from './runtime.js'
import { LOW, byteMethods, createBytes, kindOf } from './bytes.js'
import { codesFor, numberWith, partOf } from './intl.js'
import { createSums } from './evaluate.js'
import { letterCode, letterOf } from './letters.js'
import { refit, seen as seenAs } from './refit.js'
import { diff, human } from './solve.js'

/** Proxies made by the program. Looking inside one runs its traps, so nothing here may peek. */
export const shy = new WeakSet()
/** Traced pieces of a tagged template, and the plain ones to hand to native code. */
export const twins = new WeakMap()
let anyShy = false

const isPrim = x => x === null || typeof x !== 'object' && typeof x !== 'function'
const make = (t, v, props) => assign(new N(t, v), props)
const attempt = f => { try { return f() } catch { return undefined } }
const isRecord = x => !isPrim(x) && !shy.has(x) && !Array.isArray(x) && (p => p === Object.prototype || p === null)(Object.getPrototypeOf(x))

/** A frozen copy of the arguments with the traced values still in it. Null when they hold anything but plain data. */
function snap(args) {
  const found = new Set(); let left = 400
  const go = x => {
    if (--left < 0) throw 0
    if (x instanceof N) { found.add(x); return x }
    if (isPrim(x)) return x
    const arr = Array.isArray(x); if (!arr && !isRecord(x) || shy.has(x)) throw 0
    const c = arr ? [] : Object.create(Object.getPrototypeOf(x))
    for (const k of Object.keys(x)) { const d = Object.getOwnPropertyDescriptor(x, k); if (d.get || d.set) throw 0; c[k] = go(d.value) }
    if (arr) c.length = x.length
    return c
  }
  try { return { shape: args.map(go), ns: [...found] } } catch { return null }
}
const fill = (x, val) => x instanceof N ? val(x) : isPrim(x) ? x : Array.isArray(x) ? assign(Array(x.length), Object.fromEntries(Object.keys(x).map(k => [k, fill(x[k], val)]))) : assign(Object.create(Object.getPrototypeOf(x)), Object.fromEntries(Object.keys(x).map(k => [k, fill(x[k], val)])))

/** `v` is what `run` gives for today's arguments. `run(val)` repeats it with other ones. `own` says which texts could come from them. */
function lift(v, ns, run, own = () => true) {
  if (!ns.length) return v
  const go = (x, path) => {
    if (typeof x === 'string' && own(x) || typeof x === 'number') return make('fn', x, { args: ns, f: (...vals) => attempt(() => path.reduce((o, k) => o[k], run(n => vals[ns.indexOf(n)]))) })
    if (Array.isArray(x)) return x.map((y, i) => go(y, [...path, i]))
    if (isRecord(x)) return Object.fromEntries(Object.keys(x).map(k => [k, go(x[k], [...path, k])]))
    return x
  }
  return go(v, [])
}

// ---- working backwards through a recipe ----
const form = s => new URLSearchParams([['', s]]).toString().slice(1)
const CODES = [[s => s, s => s], [encodeURIComponent, decodeURIComponent], [form, s => decodeURIComponent(s.replace(/\+/g, ' '))]]
const spots = (text, part) => { const out = []; for (let i = text.indexOf(part); i >= 0 && out.length < 60; i = text.indexOf(part, i + 1)) { out.push(i); if (i >= text.length) break } return out }

/** Arguments that would make this call give `text`, as [argument, new value]. Every one has been tried. */
export function guesses(n, text) {
  const out = [], v = n.v, d = diff(v, text); let left = 400
  for (const [i, a] of n.args.entries()) {
    const seen = new Set([a.v]), number = typeof a.v === 'number'
    const offer = to => {
      if (to === undefined || seen.has(to) || typeof to !== typeof a.v || number && !Number.isFinite(to) || --left < 0) return
      seen.add(to); if (n.f(...n.args.map(b => b === a ? to : b.v)) === text) out.push([a, to])
    }
    if (typeof a.v !== 'string' && !number) continue
    if (n.back) for (const to of [attempt(() => n.back(text, i, n.args.map(b => b.v), v))].flat()) offer(to)
    for (const [enc, dec] of number ? CODES.slice(0, 1) : CODES) attempt(() => {
      // The argument is inside the result: read its new value from the same place.
      const part = enc(String(a.v))
      if (part) for (const at of spots(v, part)) {
        const end = v.length - at - part.length, mid = text.slice(at, text.length - end)
        if (text.length >= at + end && text.slice(0, at) === v.slice(0, at) && text.slice(text.length - end) === v.slice(at + part.length)) offer(number ? mid.trim() ? Number(mid) : undefined : attempt(() => dec(mid)))
      }
      if (number) return
      // The result, or the bit of it that changed, is inside the argument: put the new text there.
      for (const [was, now] of [[v, text], [v.slice(d.s, d.e), d.mid], [v.slice(Math.max(d.s - 1, 0), d.e + 1), text.slice(Math.max(d.s - 1, 0), d.s + d.mid.length + 1)]]) {
        const w = enc(was), z = enc(now)
        if (w || was === v) for (const at of spots(a.v, w)) offer(a.v.slice(0, at) + z + a.v.slice(at + w.length))
      }
    })
    if (number) { const t = human(text); offer(t); offer(-t) }
  }
  return out
}

/** `c` is what the runtime shares: how to call things, and what is written on the page. */
export function createEdge(c) {
  const { G, def, special, invoke, text, truthy, ours, mine, record, reread, made: madeOf, stored, attr, written, outputs, blind, owner, html, front } = c
  const plain = x => typeof x === 'function' ? x : deep(x)
  const same = (a, b) => Object.is(a, b) || typeof a === 'object' && a && JSON.stringify(a) === JSON.stringify(b)
  const has = n => n instanceof N

  // ---- recipes: functions of plain data ----
  // Each entry: how many arguments it reads, and (if known) how to undo it.
  const pure = new Map(), recipe = (o, names, arity, back) => { for (const k of names.split(' ')) if (typeof o?.[k] === 'function') pure.set(o[k], { arity, back }) }
  recipe(G, 'encodeURIComponent', 1, t => decodeURIComponent(t)); recipe(G, 'encodeURI', 1, t => decodeURI(t)); recipe(G, 'escape', 1, t => unescape(t))
  recipe(G, 'decodeURIComponent', 1, t => encodeURIComponent(t)); recipe(G, 'decodeURI', 1, t => encodeURI(t)); recipe(G, 'unescape', 1, t => escape(t))
  recipe(G, 'btoa', 1, t => atob(t)); recipe(G, 'atob', 1, t => btoa(t)); recipe(G.CSS, 'escape', 1)
  recipe(Intl.ListFormat?.prototype, 'format', 1); recipe(Intl.RelativeTimeFormat?.prototype, 'format', 2)
  recipe(Intl.DisplayNames?.prototype, 'of', 1, (t, i, vals, v, me) => codesFor(t, me)); recipe(Intl, 'getCanonicalLocales', 1, t => t)
  const SP = String.prototype
  recipe(SP, 'normalize toWellFormed', 1)
  recipe(SP, 'toUpperCase toLowerCase toLocaleUpperCase toLocaleLowerCase', 1, (t, i, [s], v) => { const d = diff(v, t); return [s.length === v.length ? s.slice(0, d.s) + d.mid + s.slice(d.e) : undefined, t, t.toLowerCase(), t.toUpperCase()] })
  recipe(SP, 'repeat', 1, (t, i, vals, v) => { const s = vals.find(x => typeof x === 'string'); return typeof vals[i] === 'number' ? t.length / (s === undefined ? v.length / vals[i] : s.length) : t.slice(0, t.length / (v.length / s.length)) })
  const wordy = new Set('encodeURIComponent encodeURI escape decodeURIComponent decodeURI unescape btoa atob'.split(' ').map(k => G[k]).filter(Boolean)), worded = x => isPrim(x) || has(x) ? x : text(x)
  function again(f, self, a, r, { arity, back }) {
    // Array.map hands over an index and the whole list too; the function never looks at them.
    const s = snap([self instanceof N || isPrim(self) ? self : null, ...a.slice(0, arity)])
    if (!s || !s.ns.length || typeof r !== 'string' && !Array.isArray(r)) return r
    const me = u(self), n = lift(r, s.ns, val => { const [x, ...rest] = fill(s.shape, val)
      // A search tries any number, and a text of millions of letters is never the answer.
      if (f === SP.repeat && String(self instanceof N ? x : me).length * rest[0] > 1e5 + 20 * r.length) return undefined
      return Reflect.apply(f, self instanceof N ? x : me, rest) })
    for (const x of [n].flat()) x.back = back && ((...y) => back(...y, me))
    return n
  }
  // Letter by letter, so that one letter can be retyped.
  def(String, 'fromCharCode fromCodePoint', (self, a, s, f) => {
    const r = Reflect.apply(f, String, a.map(plain)); if (!a.some(has)) return r
    const out = cat(a.map(x => has(x) ? letterOf(x) || make('fn', f.call(String, x.v), { args: [x], f: v => attempt(() => f.call(String, v)), back: t => t.length === String.fromCodePoint(t.codePointAt(0)).length ? t.codePointAt(0) : undefined }) : f.call(String, plain(x))))
    return out.v === r ? out : r
  })
  def(String, 'raw', (self, a, s, f) => {
    const raw = a[0]?.raw; if (!Array.isArray(raw)) return call(f, self, a, s)
    const parts = raw.flatMap((x, i) => i && i < a.length ? [text(a[i]), text(x)] : [text(x)])
    return parts.some(has) ? cat(parts) : parts.join('')
  })
  // An array turned into text is its items joined, all the way down.
  const AP = Array.prototype
  def(AP, 'toString', (self, a, s, f) => { const j = self?.join; return typeof j === 'function' ? invoke(j, self, [], s) : Reflect.apply(f, u(self), []) })

  // ---- recipes: objects that hold plain data and can be built again from what was done to them ----
  const made = new WeakMap(), kinds = new Map()
  const kind = (C, reads, writes) => { if (C) kinds.set(C, { reads: new Map(reads.split(' ').map(k => [C.prototype[k], k])), writes: new Map(writes.split(' ').map(k => [C.prototype[k], k])) }) }
  kind(G.URLSearchParams, 'get getAll toString', 'set append delete sort'); kind(G.URL, 'toString toJSON', '')
  const reach = (o, path) => path.reduce((x, k) => x[k], o)
  const perform = (o, e, val) => { const t = reach(o, e.path), a = fill(e.shape, val); if (e.set) t[e.name] = a[0]; else t[e.name](...a) }
  const now = n => n.v
  function begin(C, x, a) {
    const s = snap(a.map(y => made.has(y) ? text(y) : y)), twin = s && attempt(() => new C(...fill(s.shape, now)))
    if (twin) made.set(x, { root: { C, twin, first: s, steps: [], ns: new Set(s.ns) }, path: [], kind: kinds.get(C) })
    return x
  }
  function step(o, name, a, set) {
    const m = made.get(o), s = snap(a)
    if (!s || m.root.steps.length >= 100) { m.root.dead = true; return }
    const e = { path: m.path, name, set, ...s }; m.root.steps.push(e); s.ns.forEach(n => m.root.ns.add(n))
    if (attempt(() => (perform(m.root.twin, e, now), true)) === undefined) m.root.dead = true
  }
  /** Read from such an object. The copy built from the recipe must agree, or something else has changed it. */
  function ask(o, r, read) {
    const { root, path } = made.get(o), upto = root.steps.length
    if (root.dead || !root.ns.size || !same(attempt(() => read(reach(root.twin, path))), r)) return r
    return lift(r, [...root.ns], val => { const x = new root.C(...fill(root.first.shape, val)); for (const e of root.steps.slice(0, upto)) perform(x, e, val); return read(reach(x, path)) })
  }
  const pairs = q => ask(q, [...q], x => [...x])
  if (G.URLSearchParams) {
    const Q = G.URLSearchParams.prototype, listed = pick => (self, a, s, f) => made.has(self) ? pairs(self).map(pick)[Symbol.iterator]() : call(f, self, a, s)
    def(Q, 'entries', listed(e => e)); def(Q, 'keys', listed(e => e[0])); def(Q, 'values', listed(e => e[1]))
    def(Q, 'forEach', (self, a, s, f) => { let i = 0; return f.call(self, function (v, k, q) { const e = made.has(self) && pairs(self)[i++], ok = e && u(e[0]) === k && u(e[1]) === v; return invoke(a[0], this, ok ? [e[1], e[0], q] : [v, k, q]) }, u(a[1])) })
    const from = special.get(Object.fromEntries)
    special.set(Object.fromEntries, (self, a, s, f) => made.has(a[0]) && from ? from(self, [pairs(a[0]).map(([k, v]) => [u(k), v])], s, f, 'fromEntries') : from(self, a, s, f, 'fromEntries'))
  }

  // ---- lists of bytes and the like: each place remembers what was put there ----
  // (see bytes.js; `sizes` holds the length of a buffer or a view, when the code says it)
  const store = createBytes(c.tells), sizes = new WeakMap(), BYTES = new Map(['Int8Array', 'Uint8Array', 'Uint8ClampedArray', 'Int16Array', 'Uint16Array', 'Int32Array', 'Uint32Array', 'Float16Array', 'Float32Array', 'Float64Array', 'BigInt64Array', 'BigUint64Array'].filter(k => G[k]).map(k => [G[k], kindOf(k)]))
  const TA = Object.getPrototypeOf(Uint8Array), TP = TA.prototype, typeOf = Object.getOwnPropertyDescriptor(TP, Symbol.toStringTag).get, kindAt = o => kindOf(typeOf.call(o))
  const shadow = { has: o => ArrayBuffer.isView(o) && store.has(o.buffer), delete: o => store.forget(o.buffer) }
  function put(o, i, n) {
    if (!has(n) && !shadow.has(o) || o.length > 1e4 || !(i >= 0 && i < o.length)) return
    store.write(o.buffer, o.byteOffset + i * o.BYTES_PER_ELEMENT, kindAt(o), LOW, n)
  }
  const at = (o, i) => shadow.has(o) && i >= 0 && i < o.length ? store.read(o.buffer, o.byteOffset + i * o.BYTES_PER_ELEMENT, kindAt(o), LOW, o[i]) : o[i]
  /** new ArrayBuffer(8), new Uint8Array(buffer, 2): how long these are was written in the code. */
  function measure(x, [first, from, count]) {
    const each = x.BYTES_PER_ELEMENT || 1, all = isPrim(first) || has(first) ? null : sizes.get(first)?.byteLength, by = (n, k) => k === 1 ? n : make('fn', n.v * k, { args: [n], f: v => v * k }), m = {}
    if (has(first) && typeof first.v === 'number') { m.byteLength = by(first, each); if (each > 1 || ArrayBuffer.isView(x)) m.length = first }
    else if ((first instanceof ArrayBuffer || typeof G.SharedArrayBuffer === 'function' && first instanceof G.SharedArrayBuffer) && (all || has(from) || has(count))) {
      if (has(from)) m.byteOffset = from
      if (has(count)) { m.length = count; m.byteLength = by(count, each) } else if (count === undefined) { const n = all && has(from) ? op('-', all, from) : all || op('-', first.byteLength, from); m.byteLength = n; m.length = by(n, 1 / each) }
    }
    sizes.set(x, m); return x
  }
  function bytes(C, a) {
    const x = new C(...a.map(plain)), from = a[0]
    if (Array.isArray(from) && !shy.has(from)) from.forEach((n, i) => put(x, i, n)); else if (shadow.has(from)) for (let i = 0; i < x.length; i++) put(x, i, at(from, i))
    return x
  }
  function* walk(o) { for (let i = 0; i < o.length; i++) yield at(o, i) }
  /** Wrap a callback so that it gets the traced item. Items are looked up when they are visited, as the native does. */
  const seeing = (self, g, seen) => typeof g !== 'function' ? g : function (v, i, l) { const r = invoke(g, this, [at(self, i), i, l]); return seen ? seen(r, i) : r }
  def(TP, 'forEach findIndex findLastIndex some every', (self, a, s, f, k) => f.call(self, seeing(self, a[0], r => k === 'forEach' ? r : !!u(r)), a[1]))
  def(TP, 'find findLast', (self, a, s, f) => { let hit; const r = f.call(self, seeing(self, a[0], (r, i) => { if (u(r)) hit = at(self, i); return !!u(r) }), a[1]); return u(hit) === r ? hit : r })
  def(TP, 'reduce reduceRight', (self, a, s, f) => {
    let first = a.length < 2 && at(self, f === TP.reduce ? 0 : self.length - 1)
    if (typeof a[0] !== 'function') return f.apply(self, a)
    const r = f.call(self, (t, v, i, l) => { if (has(first)) t = first; first = null; return invoke(a[0], undefined, [t, at(self, i), i, l]) }, ...a.slice(1))
    return has(first) && first.v === r ? first : r
  })
  def(TP, 'at', (self, a, s, f) => { const i = Math.trunc(u(a[0])) || 0, r = f.call(self, i), n = at(self, i < 0 ? self.length + i : i); return u(n) === r ? n : r })
  def(TP, 'join', (self, a, s, f) => { const r = f.apply(self, a.map(u)); if (!shadow.has(self)) return r; const n = invoke(AP.join, Array.from(walk(self)), a, s); return u(n) === r ? n : r })
  def(TP, 'map', (self, a, s, f) => { const got = [], r = f.call(self, seeing(self, a[0], (x, i) => { got[i] = x; return u(x) }), a[1]); got.forEach((n, i) => put(r, i, n)); return r })
  def(TP, 'filter', (self, a, s, f) => { const got = [], r = f.call(self, seeing(self, a[0], (x, i) => { if (u(x)) got.push(at(self, i)); return !!u(x) }), a[1]); got.forEach((n, i) => put(r, i, n)); return r })
  def(TP, 'slice subarray', (self, a, s, f) => { const r = f.apply(self, a.map(u)); if (shadow.has(self)) { const i = Math.trunc(u(a[0])) || 0, from = i < 0 ? Math.max(self.length + i, 0) : i; for (let j = 0; j < r.length; j++) put(r, j, at(self, from + j)) } return r })
  def(TP, 'set', (self, a, s, f) => { f.apply(self, a.map(plain)); const from = a[0], off = Math.trunc(u(a[1])) || 0; if (Array.isArray(from) && !shy.has(from) || !isPrim(from) && shadow.has(from)) for (let i = 0; i < from.length; i++) put(self, off + i, Array.isArray(from) ? from[i] : at(from, i)); else shadow.delete(self) })
  def(TP, 'fill', (self, a, s, f) => { const r = f.apply(self, a.map(u)), at = (x, d) => x === undefined || !isPrim(u(x)) ? d : (x = Math.trunc(u(x)) || 0) < 0 ? Math.max(self.length + x, 0) : x; if (has(a[0]) || shadow.has(self)) for (let i = at(a[1], 0), e = Math.min(at(a[2], self.length), self.length); i < e; i++) put(self, i, a[0]); return r })
  def(TP, 'sort', (self, a, s, f) => { shadow.delete(self); return f.call(self, typeof a[0] === 'function' ? (x, y) => u(invoke(a[0], undefined, [x, y])) : a[0]) })
  def(TP, 'reverse copyWithin', (self, a, s, f) => { shadow.delete(self); return f.apply(self, a.map(u)) })
  // Reading one after another. The list itself stays the browser's own.
  def(TP, 'values entries', (self, a, s, f, k) => {
    const r = f.call(self), next = r.next; let i = 0
    if (shadow.has(self)) Object.defineProperty(r, 'next', { configurable: true, writable: true, value() { const x = next.call(this), j = i++; if (!x.done) { if (k === 'values') x.value = at(self, j); else x.value[1] = at(self, j) } return x } })
    return r
  })
  def(TP, 'toLocaleString', (self, a, s, f) => local(f.apply(self, a.map(plain)), shadow.has(self) ? [...walk(self)] : [], a.map(plain)))
  def(AP, 'toLocaleString', (self, a, s, f) => Array.isArray(self) && !shy.has(self) ? local(f.apply(plain(self), a.map(plain)), self, a.map(plain)) : f.apply(u(self), a.map(plain)))
  /** The items as the language writes them, with a comma in between. */
  function local(r, list, a) {
    // A date says the same each time it is asked. Anything else the program made might not.
    const day = x => x instanceof Date && !shy.has(x) && x.toLocaleString === Date.prototype.toLocaleString
    if (!list.some(x => has(x) || day(x)) || list.some(x => !isPrim(x) && !has(x) && !day(x))) return r
    const out = cat(list.flatMap((x, i) => [i ? ',' : '', x == null ? '' : day(x) ? invoke(x.toLocaleString, x, a) : !has(x) ? x.toLocaleString(...a) : typeof x.v === 'string' ? x : make('fmt', x.v.toLocaleString(...a), { num: x, f: y => y.toLocaleString(...a) })]))
    return out.v === r ? out : r
  }
  byteMethods({ G, def, plain, bytes: store, put, at, invoke, letter: n => letterOf(n) || make('fn', String.fromCharCode(n.v), { args: [n], f: v => attempt(() => String.fromCodePoint(v)), back: t => t.length === 1 ? t.codePointAt(0) : undefined }), code: letterCode, op, cat })
  def(TA, 'from of', (self, a, s, f, k) => {
    if (!BYTES.has(self)) return Reflect.apply(f, self, a.map(plain))
    const list = k === 'of' ? a : isPrim(a[0]) || has(a[0]) ? null : Array.from(it(a[0]))
    if (!list) return Reflect.apply(f, self, a.map(plain))
    return bytes(self, [typeof a[1] === 'function' && k === 'from' ? list.map((x, i) => invoke(a[1], u(a[2]), [x, i])) : list])
  })

  // ---- a Buffer in Node: bytes made from a text, and turned into a text again ----
  if (typeof G.Buffer?.from === 'function') {
    const B = G.Buffer, told = new WeakMap(), whole = f => Object.is(f, undefined) || typeof f === 'string'
    def(B, 'from', (self, a, s, f) => {
      const p = a.map(plain), r = f.apply(self, p)
      if (has(a[0]) && typeof p[0] === 'string' && whole(p[1]) && r.length <= 1e5) told.set(r, { n: a[0], code: p[1], was: r.toString('latin1') })
      return r
    })
    def(B.prototype, 'toString', (self, a, s, f) => {
      const p = a.map(plain), r = f.apply(self, p), m = told.get(self)
      // Written to since, or only a part was asked for: then it is no longer that text.
      if (!m || p.length > 1 || !whole(p[0]) || f.call(self, 'latin1') !== m.was) return r
      return r === m.n.v ? m.n : make('fn', r, { args: [m.n], f: t => attempt(() => f.call(B.from(t, m.code), p[0])), back: t => B.from(t, p[0]).toString(m.code) })
    })
  }

  // ---- made once from plain data, and never changed ----
  // A pattern, a locale, a formatter: what it says about itself is worked out from what it was made of.
  const formed = new WeakMap(), FORMED = new Set([RegExp, ...Object.getOwnPropertyNames(Intl).map(k => Intl[k]).filter(f => typeof f === 'function' && f.prototype)]), sums = createSums(c)
  const parted = new Map(['NumberFormat', 'RelativeTimeFormat', 'ListFormat'].map(k => Intl[k]?.prototype).filter(p => p?.formatToParts).map(p => [p.formatToParts, p.formatToParts]))
  function said(o, r, read) {
    const m = formed.get(o); if (!m || !same(attempt(() => read(new m.C(...fill(m.shape, now)))), r)) return r
    const texts = m.ns.map(n => String(n.v).toLowerCase())
    return lift(r, m.ns, val => read(new m.C(...fill(m.shape, val))), x => { x = x.toLowerCase(); return !!x && texts.some(t => t && (t.includes(x) || x.includes(t))) })
  }
  /** What formatToParts gives, each part on its own. */
  function parts(f, me, a, r) {
    const s = snap(a); if (!s || !s.ns.length) return r
    return r.map((p, i) => ({ ...p, value: make('fn', p.value, { args: s.ns, f: (...vals) => attempt(() => partOf(f.apply(me, fill(s.shape, n => vals[s.ns.indexOf(n)])), i, r)), back: me instanceof Intl.NumberFormat ? t => numberWith(me, r, i, t) : undefined }) }))
  }

  // ---- text and numbers as objects, and symbols ----
  // Inside a method that a program adds to String.prototype, `this` is an object around the text.
  const boxes = new WeakMap(); let boxed = false
  const box = n => { const o = Object(n.v); boxes.set(o, n); boxed = true; return o }
  const unboxed = o => boxed && boxes.get(o) || o
  for (const C of [String, Number, BigInt]) def(C.prototype, 'valueOf toString', (self, a, s, f, k) => { const n = isPrim(self) ? self : unboxed(self); return n instanceof N && typeof n.v === C.name.toLowerCase() && (!a.length || k === 'valueOf') ? k === 'valueOf' ? n : str(n) : f.apply(u(self), a.map(plain)) })
  const labels = new Map(), known = x => typeof x === 'symbol' && labels.get(x)
  const labelled = (x, a) => { if (has(a[0]) && labels.size < 1e4) labels.set(x, str(a[0])); return x }
  special.set(Symbol, (self, a, s, f) => labelled(f(...a.map(plain)), a)); def(Symbol, 'for', (self, a, s, f) => { const x = f.call(Symbol, plain(a[0])); return known(x) ? x : labelled(x, a) })
  def(Symbol, 'keyFor', (self, a, s, f) => { const r = f.call(Symbol, u(a[0])); return r === undefined ? r : known(u(a[0])) || r })
  def(Symbol.prototype, 'toString', (self, a, s, f) => { const r = f.call(self), n = known(self); return n ? cat(['Symbol(', n, ')']) : r })

  // ---- the words of a text: each is a stretch of it ----
  let fields = null, listed = () => null
  const cutUp = new WeakMap(), word = (r, n) => { if (n && r) { r.segment = slice(n, r.index, r.index + r.segment.length); r.input = n } return r }
  if (Intl.Segmenter) {
    const P = Intl.Segmenter.prototype, list = Object.getPrototypeOf(new Intl.Segmenter().segment('')), steps = Object.getPrototypeOf(list[Symbol.iterator].call(new Intl.Segmenter().segment('')))
    def(P, 'segment', (self, a, s, f) => { const n = text(a[0]), r = f.call(self, u(n)); if (has(n)) cutUp.set(r, n); return r })
    def(list, 'containing', (self, a, s, f) => word(f.apply(self, a.map(plain)), cutUp.get(self)))
    special.set(list[Symbol.iterator], (self, a, s, f) => { const r = f.call(self); if (cutUp.has(self)) cutUp.set(r, cutUp.get(self)); return r })
    def(steps, 'next', (self, a, s, f) => { const r = f.call(self); word(r.value, cutUp.get(self)); return r })
  }
  function* words(x) { const n = cutUp.get(x); for (const r of x) yield word(r, n) }

  // ---- memory: what an object was handed, and what it reads back ----
  const kept = new WeakMap()
  const forgets = o => isPrim(o) || typeof o === 'function' || o.nodeType !== undefined || o === G || Array.isArray(o) || isRecord(o) || ArrayBuffer.isView(o) || /^\[object (Map|Set|Weak\w+|Date|RegExp|Promise|Intl\.\w+|Math|JSON|Console|console)\]$/.test(Object.prototype.toString.call(o))
  function keep(o, a, k) {
    if (shy.has(o) || forgets(o)) return
    const l = kept.get(o) || []; if (l.dead) return
    const go = (x, d) => { if (has(x)) l.push({ k, n: x }); else if (d && !isPrim(x) && (isRecord(x) || Array.isArray(x) && !shy.has(x))) for (const y of Object.keys(x).slice(0, 65)) { const p = Object.getOwnPropertyDescriptor(x, y); if (p && !p.get) go(p.value, d - 1) } }
    a.forEach(x => go(x, 2))
    // A drawing surface is told thousands of things and never asked about them.
    if (l.length > 64) { l.length = 0; l.dead = true }
    if (l.length || l.dead) kept.set(o, l)
  }
  function recall(o, v, k) {
    const l = kept.get(o); if (!l || v === '') return v
    const hits = l.filter(e => typeof v === 'number' ? k !== undefined && e.n.v === v : String(e.n.v) === v)
    for (const some of [hits.filter(e => k !== undefined && e.k === k), hits]) { const ns = new Set(some.map(e => e.n)); if (ns.size === 1) { const [n] = ns; return typeof v === 'number' ? n : str(n) } if (ns.size) return v }
    return v
  }

  // ---- echo: a traced argument inside a text result ----
  function echo(r, a) {
    const ns = snap(a)?.ns || a.filter(has), found = []
    for (const n of ns) {
      const t = String(n.v), i = r.indexOf(t)
      if (!t || typeof n.v !== 'string' && typeof n.v !== 'number' || i < 0 || r.indexOf(t, i + 1) >= 0) continue
      if (typeof n.v === 'number' ? /[\d.\-]$/.test(r.slice(0, i)) || /^[.,]?\d/.test(r.slice(i + t.length)) : t.length < 2 && r !== t) continue
      found.push([i, i + t.length, n])
    }
    found.sort((x, y) => x[0] - y[0])
    if (!found.length || found.some((x, i) => i && x[0] < found[i - 1][1])) return r
    const parts = []; let from = 0
    for (const [s, e, n] of found) { parts.push(r.slice(from, s), n); from = e }
    return cat([...parts, r.slice(from)])
  }

  /** Call a function that is not the program's own. */
  function call(f, self, a) {
    // These turn whatever they get into text. Do that here, so that a toString of the program's own keeps its trail.
    if (wordy.has(f)) a = a.slice(0, 1).map(worded)
    const o = u(self), args = a.map(plain), r = original(Reflect.apply(f, o, args))
    const traced = self instanceof N || args.some((x, i) => x !== a[i] && !(x !== x)), m = made.get(o)
    if (f === G.eval && has(a[0])) return sums.evaluated(r, a[0])
    if (f === Function) return sums.keep(r, a)
    if (typeof f === 'function' && sums.made(f)) return sums.called(f, r, a)
    if (!isPrim(o) && formed.has(o)) { if (parted.has(f)) return parts(f, o, a, r); if ((f.name === 'resolvedOptions' || f.name === 'toString') && !a.length) return said(o, r, x => x[f.name]()) }
    if (m) { const w = m.kind.writes.get(f), k = m.kind.reads.get(f); if (w) step(o, w, a); else if (k) return ask(o, r, x => x[k](...args)); return r }
    if (!isPrim(o) && kept.has(o) && typeof r === 'string') { const n = recall(o, r); if (has(n)) return n }
    if (!traced) return r
    if (bound.has(f) && has(a[0]) && (typeof a[0].v === 'number' || typeof a[0].v === 'bigint')) return make('fmt', r, { num: a[0], f: x => bound.get(f).format(x) })
    const p = pure.get(f); if (p) return again(f, self, a, r, p)
    if (typeof r === 'string') return echo(r, a)
    keep(o, a); if (r !== o && !isPrim(r)) keep(r, a)
    return r
  }
  /** `new` on something that is not the program's own. */
  function build(C, a) {
    if (C === Proxy) return proxy(...a)
    if (C === G.URL) a = a.map(worded)
    if (C === G.FormData && fields) return fields(new C(...a.map(plain)), a[0])
    if (kinds.has(C)) return begin(C, new C(...a.map(plain)), a)
    if (BYTES.has(C)) return measure(bytes(C, a), a)
    if (C === G.ArrayBuffer || C === G.SharedArrayBuffer || C === G.DataView) { const x = measure(new C(...a.map(plain)), a); if (C !== G.DataView) keep(x, a.slice(1)); return x }
    if (C === Function) return sums.keep(new C(...a.map(plain)), a)
    if (C === Object && !has(a[0])) return Object(a[0])
    if ((C === String || C === Number || C === Object) && has(a[0])) { const n = C === String ? str(a[0]) : C === Number ? num(a[0]) : a[0]; return typeof n.v === 'bigint' && C === Number ? new C(n.v) : box(n) }
    if (FORMED.has(C)) { const x = new C(...a.map(plain)), s = snap(a); if (s?.ns.length) formed.set(x, { C, ...s }); return x }
    if (errors.has(C)) a = a.map((y, i) => i ? y : worded(y))
    if (C === G.WeakRef) return new C(...a.map(u))
    // Both hold on to the very things that were in the list.
    if (C === WeakSet) return a[0] == null ? new C() : new C((function* () { for (const x of c.rt.it(a[0])) yield u(x) })())
    if (C === WeakMap) return a[0] == null ? new C() : new C((function* () { for (const e of c.rt.it(a[0])) yield isPrim(e) || has(e) ? u(e) : [u(e[0]), e[1]] })())
    if (C === G.AggregateError) return new C(...[c.rt.it(a[0]), a[1] === undefined ? undefined : worded(a[1]), a[2]].slice(0, a.length).map((x, i) => i === 1 ? u(x) : x))
    // These only carry something along, so they get the thing itself and not a copy.
    const x = new C(...a.map((y, i) => i && isRecord(y) && 'cause' in y ? y : i === 1 && C === G.CustomEvent && isRecord(y) && 'detail' in y ? { ...deep(y), detail: y.detail } : plain(y)))
    if (x?.nodeType) { const t = x.nodeType === 3 ? x : x.firstChild; if (t?.nodeType === 3 && a.length && has(a[0]) && t.data === String(a[0].v)) record('new', { kind: 'text', el: t }, str(a[0])) } else keep(x, a)
    return x
  }
  const errors = new Set([Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError])
  for (const C of [...errors, G.AggregateError].filter(Boolean)) special.set(C, (self, a) => build(C, a))
  def(G.Iterator, 'from', (self, a, s, f) => f.call(self, u(a[0])))

  // ---- proxies ----
  const YES = new Set(['has', 'set', 'deleteProperty', 'defineProperty', 'isExtensible', 'preventExtensions'])
  // Backwrite asks `instanceof` of everything it sees. Only when the program itself asks does the trap get to know.
  let asked = false
  const lineage = go => { asked = anyShy; try { return go() } finally { asked = false } }
  for (const o of [Object, Reflect]) def(o, 'getPrototypeOf', (self, a, s, f) => { const x = u(a[0]); return lineage(() => f(x)) })
  /** The traps answer the language itself, which needs plain yes/no answers and plain names. */
  function guard(target, handler) {
    return new Proxy({}, { get(_, name) {
      if (name === 'getPrototypeOf') { if (!asked) return undefined; asked = false }
      const f = handler[name]
      if (f == null && typeof target === 'function' && !ours(target)) { if (name === 'apply') return (t, self, a) => invoke(t, self, a); if (name === 'construct') return (t, a) => c.rt.new(t, a) }
      if (typeof f !== 'function') return f
      return (...a) => {
        const r = invoke(f, handler, a)
        return YES.has(name) ? !!u(r) : name === 'ownKeys' ? deep(r) : name === 'getOwnPropertyDescriptor' && r ? Object.fromEntries(Object.entries(r).map(([k, v]) => [k, k === 'value' ? v : u(v)])) : r
      }
    } })
  }
  function hide(p, target) { anyShy = true; shy.add(p); front(p, target); if (typeof target === 'function') mine.set(p, true); return p }
  function proxy(target, handler) { target = u(target); handler = u(handler); return isPrim(target) || isPrim(handler) ? new Proxy(target, handler) : hide(new Proxy(target, guard(target, handler)), target) }
  def(Proxy, 'revocable', (self, [target, handler], s, f) => { target = u(target); handler = u(handler); if (isPrim(target) || isPrim(handler)) return f.call(self, target, handler); const r = f.call(self, target, guard(target, handler)); hide(r.proxy, target); return r })
  /** Is this a proxy, or does it inherit from one? */
  function odd(o) { if (!anyShy || isPrim(o)) return false; for (; o; o = Object.getPrototypeOf(o)) if (shy.has(o)) return true; return false }

  // ---- the page ----
  const inside = n => (n.localName === 'template' && n.content || n).childNodes
  const order = nodes => { const out = [], stack = [...nodes].reverse(); while (stack.length) { const n = stack.pop(); out.push(n); stack.push(...[...inside(n)].reverse()) } return out }
  /** Which nodes appeared next to `el` when `go` ran. */
  function added(el, where, go) {
    const out = where === 'beforebegin' || where === 'afterend', p = out ? el.parentNode : el, l = where === 'beforebegin' ? el.previousSibling : where === 'afterend' ? el : where === 'beforeend' ? el.lastChild : null, r = where === 'beforebegin' ? el : where === 'afterend' ? el.nextSibling : where === 'afterbegin' ? el.firstChild : null
    go(); const got = []; for (let x = l ? l.nextSibling : p?.firstChild; x && x !== r; x = x.nextSibling) got.push(x)
    return got
  }
  /** A copy of part of the page shows the same values as the original. */
  function copied(from, to, site) {
    const a = order([from]), b = order([to]); if (a.length !== b.length) return to
    a.forEach((x, i) => { for (const key of [...(written.get(x)?.values() || [])]) { const o = outputs.get(key) || blind.get(key); if (o) record(site, { kind: o.kind, el: b[i], ...(o.name === undefined ? {} : { name: o.name }) }, o.blind ? o.value : o.node) } const more = stored.get(x); if (more) stored.set(b[i], new Map(more)) })
    return to
  }
  if (G.Element) {
    const E = G.Element.prototype
    def(E, 'insertAdjacentHTML', (self, a, s, f) => { const h = text(a[1]), w = u(a[0]); html(added(self, String(w).toLowerCase(), () => f.call(self, w, u(h))), h, s) })
    def(E, 'insertAdjacentText', (self, a, s, f) => { const h = text(a[1]), w = u(a[0]); for (const t of added(self, String(w).toLowerCase(), () => f.call(self, w, u(h)))) record(s, { kind: 'text', el: t }, h) })
    def(E, 'setHTMLUnsafe setHTML', (self, a, s, f) => { const h = text(a[0]); f.call(self, u(h), ...a.slice(1).map(plain)); html(inside(self), h, s) })
    def(E, 'getAttribute', (self, a, s, f) => { const r = f.call(self, u(a[0])); return typeof r === 'string' ? back(self, 'attr ' + u(a[0]), r) : r })
    def(G.Range?.prototype, 'createContextualFragment', (self, a, s, f) => { const h = text(a[0]), r = f.call(self, u(h)); html(r.childNodes, h, s); return r })
    def(G.DOMParser?.prototype, 'parseFromString', (self, a, s, f) => { const h = text(a[0]), r = f.call(self, u(h), u(a[1])); html(r.childNodes, h, s); return r })
    def(G.Node.prototype, 'cloneNode', (self, a, s, f) => { const r = f.call(self, !!u(a[0])); return u(a[0]) ? copied(self, r, s) : r })
    def(G.Document.prototype, 'importNode', (self, a, s, f) => { const r = f.call(self, a[0], !!u(a[1])); return u(a[1]) ? copied(a[0], r, s) : r })
  }
  /** What was last written to this place, if it still says so. */
  function back(el, slot, v) {
    const n = madeOf(el, slot); if (!n) return v
    return n.v === v ? n : typeof v === 'number' && n.t === 'fmt' && n.plain && n.num.v === v ? n.num : v
  }
  // ---- the fields of a form, all at once ----
  if (G.FormData) {
    const F = G.FormData.prototype, forms = new WeakMap(), own = (fd, k, v, nth = 0) => { const l = forms.get(fd)?.get(k) || [], n = l[nth]; return has(n) && String(n.v) === v ? str(n) : v }
    const all = fd => { const seen = new Map(); return [...F.entries.call(fd)].map(([k, v]) => { const i = seen.get(k) || 0; seen.set(k, i + 1); return [k, own(fd, k, v, i)] }) }
    fields = (fd, form) => { const m = new Map(); if (form?.elements) for (const el of form.elements) { const list = fd.getAll(el.name); if (!el.name || !list.length || el.disabled || /^(checkbox|radio)$/.test(el.type) && !el.checked || /^(submit|button|reset|file|image)$/.test(el.type)) continue; m.set(el.name, [...(m.get(el.name) || []), got(el, 'value', el.value)]) } forms.set(fd, m); return fd }
    def(F, 'get', (self, a, s, f) => own(self, String(u(a[0])), f.call(self, u(a[0]))))
    def(F, 'getAll', (self, a, s, f) => f.call(self, u(a[0])).map((v, i) => own(self, String(u(a[0])), v, i)))
    def(F, 'set append delete', (self, a, s, f, k) => { const m = forms.get(self), name = String(u(a[0])); f.apply(self, a.map(plain)); if (m) k === 'append' ? m.set(name, [...(m.get(name) || new Array(self.getAll(name).length - 1)), a[1]]) : k === 'set' ? m.set(name, [a[1]]) : m.delete(name) })
    def(F, 'entries', self => all(self)[Symbol.iterator]()); def(F, 'values', self => all(self).map(e => e[1])[Symbol.iterator]())
    def(F, 'forEach', (self, a) => { for (const [k, v] of all(self)) invoke(a[0], a[1], [v, k, self]) })
    listed = x => forms.has(x) ? all(x) : null
    const from = special.get(Object.fromEntries); special.set(Object.fromEntries, (self, a, s, f) => forms.has(a[0]) ? from ? from(self, [all(a[0])], s, f, 'fromEntries') : Object.fromEntries(all(a[0])) : from(self, a, s, f, 'fromEntries'))
  }
  const kebab = k => k.replace(/[A-Z]/g, c => '-' + c.toLowerCase())

  const sets = new WeakMap()
  /** Text of an element as something says it that leaves out the spaces around it: option.text, innerText. */
  function wordsOf(el, v) {
    const n = v && reread(el, 'textContent', el.textContent); if (!has(n)) return v
    const from = n.v.length - n.v.trimStart().length, x = slice(n, from, n.v.trimEnd().length)
    return x.v === v ? x : seenAs(x.v) === v ? make('map', v, { d: x.d, src: x, f: seenAs, back: (n, t) => refit(x.v, t) }) : v
  }
  /** What a field or a text says by another name than that of its attribute. */
  function shows(el, k, v) {
    const name = el.localName
    if (k === 'innerText' || k === 'outerText') return wordsOf(el, v)
    if (name === 'textarea' && /^(value|defaultValue)$/.test(k)) { const t = el.firstChild, n = t && madeOf(t, 'text '); return has(n) && n.v === v ? n : v }
    if (name === 'select' && k === 'value') { const o = el.selectedOptions[0]; return o ? got(o, 'value', v) : v }
    if (name === 'option' && /^(value|text|label)$/.test(k)) return k === 'value' && el.hasAttribute('value') ? v : wordsOf(el, v)
    if (name === 'input' && k === 'defaultValue') return back(el, 'attr value', v)
    if (name === 'input' && k === 'valueAsNumber' && v === v) { const n = back(el, 'attr value', el.value); return has(n) && Number(n.v) === v ? num(n) : v }
    if (name === 'script' && k === 'text') return reread(el, 'textContent', v)
    return v
  }
  /** A property was read. */
  function got(o, k, v) {
    const t = typeof v
    if (t === 'function') { if (k === 'format' && Intl.NumberFormat.prototype.isPrototypeOf(o)) bound.set(v, o); return v }
    if (t === 'object') { if (k === 'dataset' && v && o.nodeType === 1) sets.set(v, o); const m = k === 'searchParams' && made.get(o); if (m && !made.has(v)) made.set(v, { root: m.root, path: [...m.path, k], kind: kinds.get(G.URLSearchParams) }); return v === null ? v : original(v) }
    if (k === 'description' && typeof o === 'symbol') return known(o) || v
    if (t !== 'string' && t !== 'number' && t !== 'bigint' || isPrim(o)) return v
    if (t === 'number' && typeof k === 'string') { const n = sizes.get(o)?.[k]; if (n && n.v === v) return n }
    if (t === 'string' && formed.has(o)) return said(o, v, x => x[k])
    if (shadow.has(o)) { const i = placeAt(k); return i < 0 ? v : at(o, i) }
    if (typeof k !== 'string') return v
    const m = made.get(o); if (m) return t === 'string' && m.kind.reads.size ? ask(o, v, x => x[k]) : v
    const el = owner.get(o); if (el) return back(el, 'style ' + kebab(k), v)
    const set = sets.get(o); if (set) return back(set, 'attr data-' + kebab(k), v)
    if (o.nodeType === 1 || o.nodeType === 3) { const n = back(o, /^(data|nodeValue|innerText)$/.test(k) ? 'text ' : 'attr ' + (/^aria[A-Z]/.test(k) ? 'aria-' + k.slice(4).toLowerCase() : k), v); return has(n) || o.nodeType === 3 ? n : shows(o, k, v) }
    return recall(o, v, k)
  }
  const bound = new WeakMap()
  /** A property was written. */
  function put2(o, k, v) {
    if (made.has(o)) step(o, k, [v], true)
    else if (ArrayBuffer.isView(o)) { const i = placeAt(k); if (i >= 0) put(o, i, v) }
    else if (has(v) && typeof k === 'string' && !forgets(o)) keep(o, [v], k)
  }
  const it = x => isPrim(x) ? x : boxed && typeof boxes.get(x)?.v === 'string' ? boxes.get(x) : made.has(x) && kinds.get(G.URLSearchParams) === made.get(x).kind ? pairs(x) : shadow.has(x) ? walk(x) : cutUp.has(x) ? words(x) : listed(x) ?? x

  // ---- tagged templates ----
  const pieces = new Map()
  /** The list of pieces is one frozen object per place in the code, however often it runs. */
  function strings(ids, raws) {
    let s = pieces.get(ids[0]); if (s) return s
    const list = (cooked, raw) => { const l = [...cooked]; Object.defineProperty(l, 'raw', { value: Object.freeze([...raw]) }); return Object.freeze(l) }
    const ns = ids.map(id => { const n = c.rt.L(id); return typeof n.v === 'string' ? n : undefined })
    s = list(ns, raws.map((r, i) => ns[i]?.v === r ? ns[i] : r)); const p = list(ns.map(u), raws)
    twins.set(s, p); twins.set(s.raw, p.raw); pieces.set(ids[0], s); return s
  }
  return {
    evaluated: sums.evaluated,
    call, build, box, unboxed, boxed: () => boxed, odd, lineage, got, it, strings, added, order, inside,
    set: put2, rebuilds: o => made.has(o),
    /** A class of the program's own called super(...) on a built-in error. */
    built(x, a) { if (x instanceof Error) keep(x, a); return x },
    /** Methods of text that change it as a whole. */
    word: (o, k, a, r) => { const p = pure.get(SP[k]); return p && typeof r === 'string' ? again(SP[k], o, a, r, p) : undefined },
  }
}
