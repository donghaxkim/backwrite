// Values that came from the source carry a trail back to it.
import { MARK, STRICT, compileInner } from './compile.js'
import { builtin, exec, splitAt, trace, traceAll, traceEach, traceResult, template } from './regex.js'
import { keepJson } from './json.js'
import { createEdge, shy, twins } from './edge.js'
import { dateOps, trackDates } from './dates.js'
import { createNames } from './names.js'
import { bigOp, bigOps, isBig } from './bigint.js'
import { letterCode } from './letters.js'
import { borrow } from './inline.js'
import { LOST, TURNS, begin, count, trail, watch } from './budget.js'
import { asBound, pose, rawText, written as placeOf } from './functext.js'
import { writer } from './writing.js'
import { createEval } from './direct.js'
import { starters } from './aside.js'
import { cutOf, note, rejoined, shownText, unpadded } from './whole.js'

/** Taken before any program runs: one that puts its own in the place of a built-in (as polyfills do) must not change how
 *  trails are kept. Its Object.assign would make a text object out of a traced text. */
export const { assign } = Object

/** A traced value: `v` is the plain value; the rest says how it was made. `d` is how many steps lie under it at most (see budget.js). */
export class N {
  constructor(t, v) { this.t = t; this.v = v; this.d = 0 }
  valueOf() { return this.v }
  toString() { return String(this.v) }
  toJSON() { return N.hold ? N.hold(this) : this.v }
  [Symbol.toPrimitive]() { return this.v }
  get length() { return typeof this.v === 'string' ? this.v.length : undefined }
  [Symbol.iterator]() { if (typeof this.v !== 'string') throw new TypeError(this.v + ' is not iterable'); return chars(this)[Symbol.iterator]() }
}
// The letters one by one. The digits of a very long number each lead back to all of it, which helps nobody and costs a lot.
const chars = x => { let at = 0; if (x.t === 'fmt' && isBig(x.num.v) && x.v.length > 40) return Array.from(x.v); return Array.from(x.v, c => slice(x, at, at += c.length)) }
export const u = x => typeof x === 'object' && x instanceof N ? x.v : x
const most = list => { let d = 0; for (const x of list) if (x instanceof N && x.d > d) d = x.d; return d }
export const mk = (t, v, props) => { const n = assign(new N(t, v), props); if (props) n.d = props.args ? most(props.args) + 1 : props.parts ? most(props.parts) : (props.num || props.str || props.src)?.d || 0; return n }
export const K = v => new N('k', v)
/** A value without a trail that is nevertheless there to be read in the code, so nothing is missing when it is used. */
const given = v => { const n = K(v); n.given = true; return n }
const sum = x => x instanceof N && typeof x.v === 'number', plainly = x => typeof x === 'boolean' || x === null
/** Things a person does on a page. */
const USED = /^(click|dblclick|auxclick|contextmenu|input|change|submit|reset|focus|blur|key|pointer|mouse|touch|drag|drop|wheel|paste)/
const isObj = x => x !== null && (typeof x === 'object' || typeof x === 'function') && !(x instanceof N)
/** Proxies made by the program: they look like what they wrap, but can't be cloned. */
export const wraps = new WeakSet()
const wrap = x => x instanceof N ? x : K(x)

const OWN = { replace: Symbol.replace, replaceAll: Symbol.replace, split: Symbol.split, match: Symbol.match, matchAll: Symbol.matchAll, search: Symbol.search }
export const OPS = {
  '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b, '%': (a, b) => a % b, '**': (a, b) => a ** b,
  '|': (a, b) => a | b, '&': (a, b) => a & b, '^': (a, b) => a ^ b, '<<': (a, b) => a << b, '>>': (a, b) => a >> b, '>>>': (a, b) => a >>> b,
  neg: a => -a, '~': a => ~a, max: Math.max, min: Math.min,
}
const COMPARE = {
  '==': (a, b) => a == b, '!=': (a, b) => a != b, '===': (a, b) => a === b, '!==': (a, b) => a !== b,
  '<': (a, b) => a < b, '>': (a, b) => a > b, '<=': (a, b) => a <= b, '>=': (a, b) => a >= b,
  in: (a, b) => a in b, instanceof: (a, b) => a instanceof b,
}
for (const k of ['abs', 'round', 'floor', 'ceil', 'trunc', 'sqrt', 'cbrt', 'exp', 'expm1', 'log', 'log2', 'log10', 'log1p', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'atan2', 'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh', 'hypot', 'sign', 'fround', 'clz32', 'imul']) OPS[k] = Math[k]
assign(OPS, dateOps(), bigOps())

/** A step with one or two inputs. There are millions of these, so they hold as little as they can: what is the same for all
 *  is on the prototype, and the list of inputs is only made when asked for. */
function Step(op, v, a, b, d) { this.v = v; this.d = d; this.op = op; this.a = a; this.b = b }
/** Counting up: `by` in all since it started. */
function Count(op, v, a, b, d) { this.v = v; this.d = d; this.op = op; this.a = a; this.b = b }
const NONE = {}
Step.prototype = Object.create(N.prototype, {
  t: { value: 'op', writable: true }, list: { value: null, writable: true },
  args: { get() { return this.list === null ? this.list = this.b === NONE ? [wrap(this.a)] : [wrap(this.a), wrap(this.b)] : this.list }, set(l) { this.list = l } },
})
Count.prototype = Object.create(Step.prototype, { by: { get() { return this.b } } })
/** `a + b * c` and `a - b * c`, by far the most common sum in a loop, take one step. The product is there when asked for. */
function Fused(op, v, a, b, c, d) { this.v = v; this.d = d; this.op = op; this.a = a; this.b = b; this.c = c; this.pair = null }
Fused.prototype = Object.create(N.prototype, {
  t: { value: 'op', writable: true },
  args: { get() { if (this.pair === null) { const x = u(this.b), y = u(this.c); const e = Math.max(this.b instanceof N ? this.b.d : 0, this.c instanceof N ? this.c.d : 0) + 1; this.pair = [wrap(this.a), new Step('*', x * y, this.b, this.c, e)] } return this.pair }, set(l) { this.pair = l } },
})
/** The value is right, but how it was made is not kept. */
const lost = v => { const n = new N('k', v); n.d = LOST; return n }
function step(name, v, a, b, counts) {
  count()
  const x = a instanceof N ? a.d : 0, y = b instanceof N ? b.d : 0, d = (x > y ? x : y) + 1
  // Worked out from nothing but numbers that a library says: that is one more of them.
  if (d === 1 && a?.given === true && (b === NONE || b?.given === true) && !counts) { const n = given(v); n.lib = a.lib ?? b.lib; return n }
  return d > trail.deep ? lost(v) : counts ? new Count(name, v, a, b, d) : new Step(name, v, a, b, d)
}
export const op = (name, ...args) => {
  const a = args[0], b = args[1]
  if (args.length === 1) return a instanceof N ? step(name, OPS[name](a.v), a, NONE) : OPS[name](a)
  if (args.length === 2) return a instanceof N || b instanceof N ? step(name, OPS[name](u(a), u(b)), a, b) : OPS[name](a, b)
  return opList(name, args)
}
/** So many numbers at once that handing them over one by one would fill the stack. */
const all = (name, list) => { if (list.length < 5000 || name !== 'max' && name !== 'min') return OPS[name].apply(null, list); let v = OPS[name](); for (let i = 0; i < list.length; i += 5000) v = OPS[name](v, OPS[name].apply(null, list.slice(i, i + 5000))); return v }
function opList(name, args) {
  if (args.length === 1 || args.length === 2) return op(name, ...args)
  if (!args.some(a => a instanceof N)) return all(name, args)
  const n = mk('op', all(name, args.map(u)), { op: name, args: args.map(wrap) })
  count(); return n.d > trail.deep ? lost(n.v) : n
}

// ---- traced strings ----
// These too have all their fields from the start, so that the engine sees few kinds of things.
function Shown(v, num, f, plain) { this.v = v; this.d = num.d; this.num = num; this.f = f; this.plain = plain; this.spot = undefined; this.met = undefined }
function Joined(v, parts) { this.v = v; this.d = most(parts); this.parts = parts; this.pieces = undefined; this.holds = false; this.spot = undefined; this.met = undefined }
function Cut(v, src, s, e) { this.v = v; this.d = src.d; this.src = src; this.s = s; this.e = e; this.spot = undefined; this.met = undefined }
for (const [C, t] of [[Shown, 'fmt'], [Joined, 'cat'], [Cut, 'sub']]) C.prototype = Object.create(N.prototype, { t: { value: t, writable: true } })
const fmt = (num, f, plain) => new Shown(f(num.v), num, f, !!plain)
const joined = (v, parts) => new Joined(v, parts)
const cut = (v, src, s, e) => new Cut(v, src, s, e)
export const str = x => !(x instanceof N) ? x : typeof x.v === 'number' || isBig(x.v) ? fmt(x, String, true) : typeof x.v === 'string' ? x : mk(x.t, String(x.v), { o: x.o })
export function cat(parts) {
  const ps = new Array(parts.length)
  for (let i = 0; i < ps.length; i++) { const p = parts[i]; ps[i] = p instanceof N ? str(p) : K(`${p}`) }
  return glue(ps)
}
function glue(ps) {
  let v = '', holds = false; for (const p of ps) { v += p.v; if (p.holds) holds = true } // joined this way, a long text built bit by bit is not copied each time
  const n = joined(v, ps); if (holds) n.holds = true
  return n
}
/** All leaf pieces of a joined string, in order. */
export function flat(n) {
  if (n.t !== 'cat') return [n]
  if (n.pieces) return n.pieces
  const out = [], stack = [n]
  while (stack.length) {
    const x = stack.pop()
    if (x.t === 'cat') for (let i = x.parts.length - 1; i >= 0; i--) stack.push(x.parts[i])
    else if (x.v !== '') out.push(x)
  }
  return n.pieces = out
}
export function slice(n, s, e) {
  if (s <= 0 && e >= n.v.length) return n
  if (s >= e) return K('')
  if (n.t === 'k') return K(n.v.slice(s, e))
  if (n.t === 'cat') {
    const ps = flat(n), got = []
    if (!n.starts) { let at = 0; n.starts = ps.map(p => { const x = at; at += p.v.length; return x }) }
    let lo = 0, hi = ps.length - 1
    while (lo < hi) { const m = lo + hi + 1 >> 1; if (n.starts[m] <= s) lo = m; else hi = m - 1 }
    for (; lo < ps.length && n.starts[lo] < e; lo++) {
      const p = ps[lo], at = n.starts[lo], a = Math.max(s - at, 0), b = Math.min(e - at, p.v.length)
      if (a < b) got.push(slice(p, a, b))
    }
    if (n.holds) return cutOf(n, s, joined(n.v.slice(s, e), got))
    return got.length === 1 ? got[0] : joined(n.v.slice(s, e), got)
  }
  if (n.t === 'sub') return cut(n.v.slice(s, e), n.src, n.s + s, n.s + e)
  return cut(n.v.slice(s, e), n, s, e)
}
export const parseNode = (n, f) => {
  const p = flat(n)
  const v = f(n.v)
  if (p.length === 1 && p[0].t === 'fmt' && p[0].plain && Object.is(p[0].num.v, v)) return p[0].num
  return mk('parse', v, { str: n, f })
}
export const num = x => x instanceof N ? (typeof x.v === 'string' ? parseNode(x, Number) : typeof x.v === 'boolean' ? mk(x.t, Number(x.v), { o: x.o }) : x) : x

/** Which thing of the program a copy stands for. What a native function gives back may be the copy that it was handed. */
const originals = new WeakMap()
export const original = x => originals.get(x) ?? x
const makeArguments = function () { return arguments }, isArguments = x => x[Symbol.iterator] === Array.prototype.values && Object.prototype.toString.call(x) === '[object Arguments]'
/** Remove every trail, copying arrays and records only when they contain one. */
export function deep(x, seen = new Map()) {
  if (x instanceof N) return x.v
  if (typeof x !== 'object' || x === null) return x
  if (seen.has(x)) return seen.get(x)
  if (shy.has(x)) return x
  if (twins.has(x)) return twins.get(x)
  const arr = Array.isArray(x), proto = Object.getPrototypeOf(x)
  if (x instanceof Map) { const m = new Map(); let changed = false; seen.set(x, m); for (const [k, v] of Map.prototype.entries.call(x)) { const w = deep(v, seen); if (w !== v) changed = true; m.set(k, w) } if (!changed) seen.set(x, x); else originals.set(m, x); return changed ? m : x }
  if (!arr && proto !== Object.prototype && proto !== null) return x
  const args = !arr && proto !== null && isArguments(x), copy = arr ? [] : args ? makeArguments() : Object.create(proto)
  seen.set(x, copy)
  let changed = false
  for (const k of Object.keys(x)) { const d = Object.getOwnPropertyDescriptor(x, k); if (d.get) return seen.set(x, x), x; const v = deep(x[k], seen); if (v !== x[k]) changed = true; if (k === '__proto__') Object.defineProperty(copy, k, { ...d, value: v }); else copy[k] = v }
  if (arr || args) copy.length = x.length
  if (!changed) seen.set(x, x); else originals.set(copy, x)
  return changed ? copy : x
}

/** For showing: like `deep`, but instances of the program's own classes are copied too, since a console looks inside them. */
function shown(root) {
  const looks = x => typeof x === 'object' && x !== null && !shy.has(x) && !wraps.has(x) && (Array.isArray(x) || x instanceof Map || Object.prototype.toString.call(x) === '[object Object]' || !(x instanceof N) && typeof Object.getPrototypeOf(x)?.constructor === 'function' && rawText(Object.getPrototypeOf(x).constructor).includes(MARK) && !(x instanceof Error || x instanceof Date || x instanceof Set || x instanceof Promise || ArrayBuffer.isView(x)))
  const each = (x, f) => { if (x instanceof Map) Map.prototype.forEach.call(x, f); else for (const k of Object.keys(x)) { const d = Object.getOwnPropertyDescriptor(x, k); if ('value' in d) f(d.value) } }
  if (root instanceof N || typeof root !== 'object' || root === null) return u(root)
  const seen = new Set([root]), list = [root]; let any = false
  while (list.length && !any) { const x = list.pop(); if (looks(x)) each(x, v => { if (v instanceof N) any = true; else if (typeof v === 'object' && v !== null && !seen.has(v)) { seen.add(v); list.push(v) } }) }
  if (!any) return root
  const done = new Map(), go = x => {
    if (x instanceof N) return x.v
    if (!looks(x)) return x
    if (done.has(x)) return done.get(x)
    if (x instanceof Map) { const m = new Map(); Object.setPrototypeOf(m, Object.getPrototypeOf(x)); done.set(x, m); Map.prototype.forEach.call(x, (v, k) => Map.prototype.set.call(m, k, go(v))); return m }
    const copy = Array.isArray(x) ? new Array(x.length) : Object.create(Object.getPrototypeOf(x)), ds = Object.getOwnPropertyDescriptors(x)
    done.set(x, copy); if (Array.isArray(x) && copy.constructor !== x.constructor) Object.setPrototypeOf(copy, Object.getPrototypeOf(x))
    for (const k of Reflect.ownKeys(ds)) if ('value' in ds[k]) ds[k].value = go(ds[k].value)
    return Object.defineProperties(copy, ds)
  }
  try { return go(root) } catch { return deep(root) }
}
/** Is this the name of a place in a list or a text? That place, or -1: "2" and 2n are 2, but "02" and 1.5 are only names. */
export function placeAt(k) {
  if (typeof k === 'number') return Number.isInteger(k) && k >= 0 ? k : -1
  if (typeof k !== 'string' && typeof k !== 'bigint') return -1
  const x = Number(k); return Number.isInteger(x) && x >= 0 && String(x) === String(k) ? x : -1
}
/** Assignment as scripts do it: without "use strict", writing to something frozen is quietly ignored. */
const loosely = new Function('o', 'k', 'v', 'o[k] = v')

const nativeSet = new Map()
function hostSetter(o, k) {
  if (typeof o !== 'object' && typeof o !== 'function' || o === null) return false
  if (Object.prototype.hasOwnProperty.call(o, k)) return o.nodeType === undefined && typeof o.cssText === 'string'
  let p = Object.getPrototypeOf(o)
  if (p === Object.prototype || p === null || Array.isArray(o)) return false
  let m = nativeSet.get(p); if (!m) nativeSet.set(p, m = new Map())
  if (m.has(k)) return m.get(k)
  let r = false
  for (let q = p; q; q = Object.getPrototypeOf(q)) {
    const d = Object.getOwnPropertyDescriptor(q, k)
    if (d) { r = !!d.set && /\[native code\]/.test(rawText(d.set)); break }
  }
  m.set(k, r)
  return r
}

export function createRuntime(lits, opts = {}) {
  // What was compiled: the source, but for the types of TypeScript.
  const SRC = opts.text ?? opts.source
  // `blind` holds outputs we saw but can't change, so that a click on one can be answered.
  const written = new WeakMap(), ready = starters(opts.window || globalThis)
  // `phase` notes whether anything happens after the first run; `takes` holds the resolve and reject of a promise.
  const phase = { ticks: 0, calls: 0, done: false, late: false, timers: false }, takes = new WeakSet(), errors = new WeakMap()
  const blind = new Map(), carries = opts.carries || (x => x instanceof N)
  const outputs = new Map(), counts = new Map(), owner = new WeakMap(), last = new WeakMap(), cleanup = []
  /** What is known of the page's own HTML and not shown: data-price, the value of a hidden field, data in a script. */
  const stored = new WeakMap()
  /** What a part of the page was last made from. */
  const made = (el, slot) => { const key = written.get(el)?.get(slot); return key === undefined ? stored.get(el)?.get(slot) : outputs.get(key)?.node }
  const mine = new WeakMap(), nodes = new Array(lits.length)
  const limit = opts.maxLoops ?? TURNS, most = opts.maxCalls ?? Infinity, watched = watch()
  /** Ends the program. It may catch the error itself, so it is noted as well. */
  const stop = e => { phase.stopped ||= e; throw e }
  const look = () => { try { watched.look() } catch (e) { stop(e) } }
  begin(look)
  const busy = () => { stop(new Error('Stopped: it called its functions more than ' + most.toLocaleString('en-US') + ' times.')) }
  let ticks = 0, seed = 0x2f6e2b1, superArgs = null
  const today = () => (opts.now ?? 1767225600000) + Math.floor((opts.clock ?? opts.time)?.now() ?? 0)

  function record(site, info, node) {
    const n = counts.get(site) || 0; counts.set(site, n + 1)
    const key = site + ':' + n
    if (phase.done) { phase.late = true; info = { ...info, late: true, used: USED.test(G.event?.isTrusted && G.event.type) } }
    // Only the last thing written to an element is on the page.
    if (info.el) {
      let was = written.get(info.el); if (!was) written.set(info.el, was = new Map())
      const slot = info.kind + ' ' + (info.name || ''), old = was.get(slot)
      if (old !== undefined) { outputs.delete(old); blind.delete(old) }
      was.set(slot, key)
    }
    if (!(node instanceof N) && !info.always) { if (info.kind === 'text' || typeof node === 'number' || typeof node === 'string' && /^\s*[-.\d]/.test(node)) blind.set(key, { key, site, ...info, node: K(typeof node === 'number' ? node : String(node)), blind: true, get value() { return node } }); return }
    outputs.set(key, { key, site, ...info, node: node instanceof N ? node : null, get value() { return u(node) } })
  }
  const names = createNames(lits, id => rt.L(id))
  const ours = f => {
    let r = mine.get(f)
    if (r === undefined) mine.set(f, r = rawText(f).includes(MARK))
    return r
  }
  const cb = f => typeof f !== 'function' || ours(f) ? f : function (...a) { return invoke(f, this, a) }
  const truthy = f => typeof f !== 'function' ? f : function (...a) { return !!u(invoke(f, this, a)) }

  /** JavaScript's own object-to-primitive rule, keeping the trail when a class defines toString or valueOf. */
  const { toString: listText, join: nativeJoin } = Array.prototype
  function prim(o, hint = 'default') {
    if (o === null || typeof o !== 'object' && typeof o !== 'function' || o instanceof N) return o
    const ex = o[Symbol.toPrimitive]
    if (ex != null) { const r = directly(ex, o, [hint]); if (r instanceof N || r === null || typeof r !== 'object') return r; throw new TypeError('Cannot convert object to primitive value') }
    for (const k of hint === 'string' ? ['toString', 'valueOf'] : ['valueOf', 'toString']) {
      const f = o[k]
      if (typeof f === 'function') { const r = Array.isArray(o) && f === listText && o.join === AP.join ? invoke(AP.join, o, []) : directly(f, o, []); if (r instanceof N || r === null || typeof r !== 'object' && typeof r !== 'function') return r }
    }
    throw new TypeError('Cannot convert object to primitive value')
  }
  // Only this file can use a traced answer from the program's own toString or valueOf; the language itself needs a plain one.
  let direct = false
  const directly = (f, self, a, s) => { direct = true; try { return invoke(f, self, a, s) } finally { direct = false } }
  const text = x => { x = prim(x, 'string'); return x instanceof N ? str(x) : `${x}` }

  // ---- built-ins that keep the trail ----
  const special = new Map()
  const def = (o, names, f) => { for (const k of names.split(' ')) { const g = o && o[k]; if (g) special.set(g, typeof f === 'function' ? (self, a, s) => f(self, a, s, g, k) : f) } }
  // Array methods borrowed for a text see its letters. Those that change the list can't change a text, and the language says so.
  const items = x => { const n = x instanceof N ? x : edge.unboxed(x); return !(n instanceof N) ? x : typeof n.v === 'string' ? Array.from(n.v.split(''), (_, i) => slice(n, i, i + 1)) : u(x) }
  const raw = (self, a, s, f) => a.length === 1 ? f.call(items(self), cb(a[0])) : f.apply(items(self), a.map(cb))
  const AP = Array.prototype
  /** What is only put somewhere has to come out as the same thing, also when it is a function. */
  const kept = (self, a, s, f) => f.apply(u(self), a)
  /** A place in a list or a text, as the language reads it. */
  const int = x => Math.trunc(+x) || 0
  def(AP, 'map forEach reduce reduceRight flatMap', raw)
  def(AP, 'toSorted', (self, a, s, f) => { const by = u(a[0]); return f.call(items(self), typeof by !== 'function' ? by : (x, y) => u(invoke(by, undefined, [x, y]))) })
  def(AP, 'sort', (self, a, s, f) => {
    // Sorting by text asks every item for its text again and again; a traced one is slow to answer.
    if (a[0] === undefined && Array.isArray(self) && !edge.odd(self) && !Object.isFrozen(self) && traced(self)) { const l = Array.from(self, x => ({ x, k: u(x) })).sort((a, b) => a.k < b.k ? -1 : a.k > b.k ? 1 : 0); for (let i = 0; i < l.length; i++) self[i] = l[i].x; return self }
    const by = u(a[0]); return f.call(u(self), typeof by !== 'function' ? by : ours(by) ? (x, y) => u(by(x, y)) : cb(by))
  })
  /** Nothing but texts, some of them traced. */
  const traced = l => { let any = false; for (let i = 0; i < l.length; i++) { const x = l[i]; if (typeof x === 'string') continue; if (!(x instanceof N) || typeof x.v !== 'string') return false; any = true } return any }
  def(AP, 'push unshift reverse pop shift', kept)
  // The places may be traced numbers or anything that can be read as one; what is put there stays what it is.
  def(AP, 'splice', (self, a, s, f) => f.apply(u(self), a.map((x, i) => i < 2 ? u(x) : x)))
  def(AP, 'fill', (self, a, s, f) => f.call(u(self), a[0], u(a[1]), u(a[2])))
  def(AP, 'copyWithin', (self, a, s, f) => f.apply(u(self), a.map(u)))
  def(AP, 'concat', (self, a, s, f) => f.apply(self instanceof N ? edge.box(self) : self, a))
  def(AP, 'slice flat entries values at toReversed', (self, a, s, f) => f.apply(items(self), a.map(u)))
  def(AP, 'toSpliced', (self, a, s, f) => f.apply(items(self), a.map((x, i) => i < 2 ? u(x) : x)))
  def(AP, 'with', (self, a, s, f) => f.call(items(self), u(a[0]), a[1]))
  { const f = AP.push, old = special.get(f); special.set(f, (self, a, s) => a.length === 1 && typeof a[0] !== 'function' && Array.isArray(self) ? f.call(self, a[0]) : old(self, a, s, f)) }
  def(AP, 'filter find findIndex findLast findLastIndex some every', (self, a, s, f) => f.call(items(self), truthy(a[0]), a[1]))
  def(AP, 'includes indexOf lastIndexOf', (self, a, s, f, k) => {
    if (self === null || self === undefined) return f.apply(self, a)
    self = items(self)
    // An ordinary list is looked through as it stands; the rest is left to the language.
    if (Array.isArray(self) && !edge.odd(self) && a.length === 1 && k !== 'lastIndexOf') {
      const x = u(a[0]), L = self.length, any = k === 'includes'
      if (x === x && x !== undefined) { for (let i = 0; i < L; i++) { const y = self[i]; if (y === x || typeof y === 'object' && y instanceof N && y.v === x) return any || i } return any ? false : -1 }
    }
    const l = new Array(length(self)); for (let i = 0; i < l.length; i++) if (i in self) l[i] = u(self[i])
    return f.apply(l, a.map(u))
  })
  /** How many items something like a list says it has. */
  const length = x => Array.isArray(x) ? x.length : Math.min(Math.max(int(u(x.length)), 0), 2 ** 32 - 1)
  /** What f.apply(self, l) hands over: anything with places and a length. The language says what it thinks of the rest. */
  const listOf = l => {
    if (!isObj(l)) { FP.apply.call(() => {}, null, u(l)); return [] }
    if (Array.isArray(l) && !edge.odd(l)) return l.slice()
    const out = []; for (let i = 0, n = length(l); i < n; i++) out.push(l[i]); return out
  }
  // An array inside itself is shown as nothing.
  const joining = new Set()
  def(AP, 'join', (self, a) => {
    self = items(self)
    if (joining.size && joining.has(self)) return ''
    const n = length(self), sep = !a.length || a[0] === undefined ? ',' : typeof a[0] === 'string' ? a[0] : text(a[0])
    // Read once, in order: each item may be the answer of a getter.
    const list = new Array(n), later = []; let any = sep instanceof N && n > 1
    for (let i = 0; i < n; i++) {
      const x = self[i]
      if (x === null || x === undefined) list[i] = ''
      else if (typeof x === 'object' || typeof x === 'function' || typeof x === 'symbol') { if (x instanceof N) { list[i] = str(x); any = true } else { if (!later.length) joining.add(self); later.push(0); try { if ((list[i] = text(x)) instanceof N) any = true } catch (e) { joining.delete(self); throw e } } }
      else list[i] = x
    }
    if (later.length) joining.delete(self)
    if (!any) return nativeJoin.call(list, sep)
    const parts = [], by = sep instanceof N ? str(sep) : K(sep)
    for (let i = 0; i < n; i++) { if (i) parts.push(by); parts.push(list[i] instanceof N ? list[i] : K(`${list[i]}`)) }
    const r = glue(parts); return parts[0].t === 'sub' ? rejoined(r, list, u(sep)) : r
  })
  def(Array, 'from of', (self, a, s, f, k) => k === 'from' ? f.call(self, a[0] instanceof N && typeof a[0].v !== 'string' ? a[0].v : rt.it(a[0]), ...a.slice(1).map(cb)) : kept(self, a, s, f))
  special.set(Array, (self, a) => rt.new(Array, a))
  def(Array, 'isArray', (self, a, s, f) => f(a[0]))
  def(Number, 'isInteger isSafeInteger isFinite isNaN', (self, a, s, f) => f(u(a[0])))
  for (const k of ['isNaN', 'isFinite']) special.set(globalThis[k], (self, a, s, f) => { const x = a[0]; return f(typeof x === 'number' ? x : u(prim(x, 'number'))) })
  special.set(Object, (self, a) => a[0] instanceof N ? edge.box(a[0]) : Object(a[0]))
  const plainArgs = (self, a, s, f) => f.apply(u(self), a.map(x => u(x)))
  def(Object, Object.getOwnPropertyNames(Object).filter(k => typeof Object[k] === 'function').join(' '), plainArgs)
  def(Object.prototype, 'hasOwnProperty isPrototypeOf propertyIsEnumerable', plainArgs)
  // The program's own Symbol.toStringTag is asked by the language itself, which gets a plain answer; `tag` is what it was.
  let tag = null
  def(Object.prototype, 'toString', (self, a, s, f) => { tag = null; const r = f.call(u(self)), t = tag; tag = null; return t instanceof N && r === `[object ${t.v}]` ? cat(['[object ', str(t), ']']) : r })
  def(Reflect, Reflect.ownKeys(Reflect).filter(k => typeof k === 'string' && k !== 'apply').join(' '), (self, a, s, f, k) => f.apply(self, a.map((x, i) => k === 'set' && i === 2 ? x : x instanceof N ? x.v : x)))
  // The same call as f.call(self, ...list). Anything the language would refuse is left to it, for its own error.
  def(Reflect, 'apply', (self, a, s, f) => {
    if (typeof a[0] !== 'function' || !isObj(a[2])) return f.apply(self, a.map(u))
    return invoke(a[0], a[1], listOf(a[2]), s)
  })
  def(WeakSet.prototype, 'add has delete', plainArgs)
  def(WeakMap.prototype, 'get has delete', plainArgs)
  /** What a property is like: only its value may be traced. Read in the order of the language, as far as it is there. */
  const described = d => { if (!isObj(d)) return u(d); const out = {}; for (const k of ['enumerable', 'configurable', 'value', 'writable', 'get', 'set']) if (k in d) out[k] = k === 'value' ? d[k] : u(d[k]); return out }
  const describedAll = l => { if (!isObj(l)) return u(l); const out = {}; for (const k of Reflect.ownKeys(l)) if (Object.prototype.propertyIsEnumerable.call(l, k)) Object.defineProperty(out, k, { value: described(l[k]), enumerable: true }); return out }
  for (const o of [Object, Reflect]) def(o, 'defineProperty', (self, a, s, f) => isObj(a[0]) ? f.call(self, a[0], u(a[1]), described(a[2])) : f.apply(self, a.map(u)))
  def(Object, 'defineProperties create', (self, a, s, f) => f.apply(self, [u(a[0]), ...a.slice(1, 2).map(describedAll)]))
  keepJson(special, { invoke, text, window: opts.window })
  def(Object, 'assign', (self, a, s, f) => {
    if (a[0] == null || a[0] instanceof N) return f.apply(self, a.map(u))
    const t = Object(a[0])
    for (const o of a.slice(1)) if (o instanceof N ? typeof o.v === 'string' : o) {
      for (const k of Object.keys(u(o))) rt.set(t, names.name(o, k), rt.get(o, k), 'assign')
      if (typeof o === 'object' && !(o instanceof N)) for (const k of Object.getOwnPropertySymbols(o)) if (Object.prototype.propertyIsEnumerable.call(o, k)) t[k] = o[k]
    }
    return t
  })
  const IP = globalThis.Iterator?.prototype
  def(IP, 'filter some every find', (self, a, s, f) => f.call(self, truthy(a[0])))
  def(IP, 'map flatMap forEach reduce', raw)
  def(Map.prototype, 'get has delete', (self, a, s, f) => f.call(self, u(a[0])))
  def(Map.prototype, 'set', (self, a, s, f) => f.call(self, u(a[0]), a[1]))
  def(Map.prototype, 'forEach', raw)
  def(Set.prototype, 'add has delete', (self, a, s, f) => f.call(self, u(a[0])))
  def(Set.prototype, 'forEach', raw)
  def(WeakMap.prototype, 'set', (self, a, s, f) => f.call(self, u(a[0]), a[1]))
  def(Promise.prototype, 'then catch finally', raw)
  def(Promise, 'resolve reject all allSettled race any', kept)
  def(Promise, 'try', (self, a, s, f) => f.call(self, cb(a[0]), ...a.slice(1)))
  def(Promise, 'withResolvers', (self, a, s, f) => { const r = f.call(self); takes.add(r.resolve).add(r.reject); return r })
  def(Array, 'fromAsync', (self, a, s, f) => f.call(self, a[0], ...a.slice(1).map(cb)))
  def(Object.getPrototypeOf(async function* () {}).prototype, 'next return throw', raw)
  {
    const one = x => typeof x === 'number' ? x : num(prim(x, 'number'))
    for (const k of Object.getOwnPropertyNames(Math)) if (OPS[k]) {
      const takes = /^(max|min|hypot)$/.test(k) ? Infinity : Math[k].length
      def(Math, k, (self, a, s, f) => {
        const n = Math.min(a.length, takes)
        if (n === 1) return typeof a[0] === 'number' ? f(a[0]) : op(k, one(a[0]))
        if (n === 2) return typeof a[0] === 'number' && typeof a[1] === 'number' ? f(a[0], a[1]) : op(k, one(a[0]), one(a[1]))
        return opList(k, a.map(one))
      })
    }
  }
  def(Math, 'pow', (self, a, s, f) => a.some(x => isBig(u(x))) ? f(...a.map(u)) : rt.B('**', num(a[0]), num(a[1])))
  def(Math, 'random', () => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296 })
  def(Date, 'now', today)
  special.set(exec, (self, a, s, f) => {
    const m = f.apply(self, a.map(x => deep(x))), x = a[0]
    if (!(x instanceof N) || !m) return m
    const n = str(x)
    return traceResult(m, self, n.v, (s, e) => slice(n, s, e), n)
  })
  special.set(Number, (self, a) => a.length ? number(a[0]) : 0)
  special.set(BigInt, (self, a, s, f) => { const x = prim(a[0], 'number'); return !(x instanceof N) ? f(x) : typeof x.v === 'string' ? parseNode(x, BigInt) : isBig(x.v) ? x : big('BigInt', x) })
  def(BigInt, 'asIntN asUintN', (self, a, s, f, k) => isBig(u(a[1])) ? big(k, num(a[0]), a[1]) : f(...a.map(u)))
  special.set(parseFloat, (self, a) => numText(a[0], parseFloat))
  special.set(parseInt, (self, a) => a[0] instanceof N && typeof a[0].v === 'number' && Object.is(parseInt(a[0].v, u(a[1])), Math.trunc(a[0].v)) ? op('trunc', a[0]) : numText(a[0], s => parseInt(s, u(a[1]))))
  special.set(Number.parseFloat, special.get(parseFloat)); special.set(Number.parseInt, special.get(parseInt))
  special.set(String, (self, a) => a.length ? (typeof a[0] === 'symbol' ? invoke(Symbol.prototype.toString, a[0], []) : text(a[0])) : '')
  special.set(Boolean, (self, a) => !!u(a[0]))
  const numText = (x, f) => { x = prim(x, 'string'); return x instanceof N ? (typeof x.v !== 'number' ? parseNode(str(x), f) : Object.is(f(x.v), x.v) ? x : parseNode(str(x), f)) : f(x) }
  const number = x => { x = prim(x, 'number'); return x instanceof N ? isBig(x.v) ? big('Number', x) : num(x) : Number(x) }
  // A trail that gets too long is given up. When asked why, say so.
  const far = v => opts.carries ? mk('origin', v, { o: { kind: 'lost', far: true } }) : v, big = (k, ...a) => bigOp(far, k, ...a)
  const numeric = x => { x = prim(x, 'number'); return x instanceof N ? num(x) : typeof x === 'bigint' ? x : Number(x) }
  const dates = trackDates({ N, mk, op, u, deep, numeric, prim, def, special, invoke, clock: today })
  const FP = Function.prototype
  cleanup.push(pose()) // before anything asks for FP.toString
  def(FP, 'toString', (self, a, s, f) => typeof self === 'function' ? code(self, f, s) : f.apply(u(self), a))
  special.set(FP.call, (self, a, s) => invoke(self, a[0], a.slice(1), s))
  special.set(FP.apply, (self, a, s) => { if (typeof self !== 'function') throw new TypeError(where(s) + ' is not a function'); return invoke(self, a[0], a[1] === null || a[1] === undefined ? [] : listOf(a[1]), s) })
  special.set(FP.bind, (self, a) => {
    if (typeof self !== 'function') return FP.bind.apply(u(self), a)
    // The language binds a stand-in, so that names, lengths, `new`, `instanceof` and `extends` are its own work.
    const first = a.slice(1), stand = function (...r) {
      const l = first.length ? [...first, ...r] : r
      return !new.target ? invoke(self, a[0], l) : new.target !== stand ? Reflect.construct(self, ours(self) ? l : l.map(x => deep(x)), new.target) : ours(self) ? Reflect.construct(self, l) : rt.new(self, l)
    }
    if (Object.getOwnPropertyDescriptor(self, 'name')) Object.defineProperty(stand, 'name', { configurable: true, value: self.name }); else delete stand.name
    const L = Object.prototype.hasOwnProperty.call(self, 'length') ? self.length : 0; Object.defineProperty(stand, 'length', { configurable: true, value: typeof L === 'number' ? Math.max((Number.isFinite(L) ? Math.trunc(L) : L || 0) - first.length, 0) : 0 })
    stand.prototype = self.prototype
    const b = FP.bind.call(stand, undefined); Object.setPrototypeOf(b, Object.getPrototypeOf(self)); mine.set(b, true); return b
  })
  /** The text of a function. A number or text written inside it can be changed there. */
  const texts = new WeakMap()
  function code(f, ask, s) {
    if (texts.has(f)) return texts.get(f)
    const v = ask.call(f), at = placeOf(f), note = opts.carries && (text => mk('origin', text, { o: { kind: 'code', at: at?.home === opts.home ? at : opts.sites?.[s], own: !!at } }))
    if (at?.home !== opts.home || v !== SRC.slice(at.start, at.end)) return note ? note(v) : v
    const inside = lits.filter(l => l.start >= at.start && l.end <= at.end && l.role !== 'loop' && l.value !== '' && (l.kind === 'num' ? l.raw === String(l.value) && typeof l.value === 'number' : l.kind === 'str' ? l.raw.slice(1, -1) === l.value : l.kind === 'tpl' && l.raw === l.value))
    let r = note ? note(v) : v
    if (inside.length && inside.length <= 500) {
      const parts = [], put = to => { if (to > from) parts.push(note ? note(SRC.slice(from, to)) : SRC.slice(from, to)); from = to }; let from = at.start
      for (const l of inside.sort((a, b) => a.start - b.start)) { const q = l.kind === 'str' ? 1 : 0; put(l.start + q); parts.push(rt.L(l.id)); from = l.end - q }
      put(at.end); r = cat(parts)
    }
    texts.set(f, r); return r
  }
  const G = opts.window || globalThis
  // A checking run has a clock of its own; see later.js. What is passed along to the callback keeps its trail.
  for (const [k, clear, extra = 1] of [['setTimeout', 'clearTimeout', 2], ['setInterval', 'clearInterval', 2], ['setImmediate', 'clearImmediate'], ['requestAnimationFrame', 'cancelAnimationFrame'], ['requestIdleCallback', 'cancelIdleCallback']]) {
    const f = G[k], own = opts.clock
    if (!f) continue
    special.set(f, (self, a) => {
      phase.timers = true
      const g = cb(a[0]), go = typeof g !== 'function' ? u(g) : function (...x) { ticks = 0; watched.fresh(); return g.apply(this, x) }, rest = [...a.slice(1, extra).map(u), ...a.slice(extra)]
      const id = own ? own[k](go, ...rest) : f.call(G, go, ...rest)
      if (!own) cleanup.push(() => G[clear]?.(id))
      return id
    })
    if (own && G[clear]) special.set(G[clear], (self, a) => own[clear](u(a[0])))
  }
  if (opts.clock) { cleanup.push(() => opts.clock.stop()); if (G.performance) special.set(G.performance.now, () => opts.clock.now()) }
  if (G.queueMicrotask) special.set(G.queueMicrotask, (self, a) => G.queueMicrotask(cb(a[0])))
  // console.log handed over as a function: promise.then(console.log)
  if (typeof console !== 'undefined') for (const k of ['log', 'info', 'warn', 'error', 'debug']) special.set(console[k], (self, a, s) => rt.callm(console, k, a, s ?? k))
  // An error keeps the trail of its message.
  const noted = (x, a) => { if (x instanceof Error) { const m = a.find(n => n instanceof N && String(n.v) === x.message); if (m) errors.set(x, str(m)) } return x }
  const message = (o, v) => { const m = typeof v === 'string' && errors.get(o); return m && m.v === v ? m : v }
  def(Error.prototype, 'toString', (self, a, s, f) => {
    const m = isObj(self) && message(self, self.message); if (!(m instanceof N)) return f.call(u(self))
    const name = self.name === undefined ? 'Error' : text(self.name)
    return u(name) === '' ? m : m.v === '' ? name : cat([name, ': ', m])
  })
  names.builtins(special, cb)
  // `aside` stands for the window where the program is not on the page itself; see aside.js.
  const EP = G.EventTarget?.prototype, begins = x => x === G || x?.nodeType === 9, inform = a => [String(u(a[0])), u(a[1]), ...a.slice(2).map(x => deep(x))], heard = new Set()
  def(EP, 'addEventListener', (self, a, s, f) => {
    self ??= G; if (a.length < 2) return f.apply(self, a.map(u))
    const args = inform(a); if (begins(self)) ready.add(self, ...args)
    if (opts.aside && self === G) return opts.aside.add(...args)
    f.apply(self, args); if (opts.aside && self.nodeType === 9) opts.aside.last(args[0])
    // Taken away with the program, but not remembered for good where thousands come and go.
    if (heard.size < 1e4) heard.add([self, args])
  })
  def(EP, 'removeEventListener', (self, a, s, f) => { self ??= G; if (a.length < 2) return f.apply(self, a.map(u)); const args = inform(a); if (begins(self)) ready.remove(self, ...args); return opts.aside && self === G ? opts.aside.remove(...args) : f.apply(self, args) })
  def(EP, 'dispatchEvent', (self, a, s, f) => { self ??= G; return opts.aside && self === G ? opts.aside.send(u(a[0])) : f.apply(self, a.map(u)) })
  if (EP) { const { removeEventListener } = EP; cleanup.push(() => { for (const [o, args] of heard) removeEventListener.apply(o, args) }) }
  if (G.Element) {
    const E = G.Element.prototype
        const nodesIn = (self, a, s, f) => f.apply(self, a.map(x => { if (!(x instanceof N) && typeof x !== 'string' && typeof x !== 'number') return x; const t = G.document.createTextNode(u(x)); record(s, { kind: 'text', el: t }, str(x)); return t }))
    def(E, 'append prepend replaceChildren before after replaceWith', nodesIn)
    def(G.DocumentFragment?.prototype, 'append prepend replaceChildren', nodesIn)
    def(G.CharacterData?.prototype, 'before after replaceWith', nodesIn)
    def(G.Document.prototype, 'createTextNode', (self, a, s, f) => { const t = f.call(self, u(a[0])); record(s, { kind: 'text', el: t }, str(a[0])); return t })
    def(E, 'setAttribute', (self, a, s, f) => { f.call(self, u(a[0]), u(a[1])); attr(self, String(u(a[0])), str(a[1]), s) })
    def(E, 'setAttributeNS', (self, a, s, f) => { f.call(self, u(a[0]), u(a[1]), u(a[2])); attr(self, String(u(a[1])), str(a[2]), s) })
    def(G.CSSStyleDeclaration.prototype, 'setProperty', (self, a, s, f) => { f.apply(self, a.map(u)); record(s, { kind: 'style', el: owner.get(self), name: String(u(a[0])) }, str(a[1])) })
  }
  const edge = createEdge({ tells: !!opts.carries, G, def, special, invoke, text, truthy, ours, mine, record, reread, made, stored, written, outputs, blind, owner, html, front: names.front, get rt() { return rt } })
  function attr(el, name, node, site) {
    if (name === 'style' && carries(node)) { for (const d of styles(node.v)) record(site, { kind: 'style', el, name: d.name }, slice(node, d.s, d.e)) }
    else record(site, { kind: 'attr', el, name }, node)
  }

  function invoke(f, self, a, site) {
    if (typeof f !== 'function') throw new TypeError(where(site) + ' is not a function')
    if (ours(f)) return Reflect.apply(f, self, a)
    const s = special.get(f)
    if (s) return s(self, a, site, f)
    if (takes.has(f)) return f.apply(self, a)
    // ''.charAt.call(text, 3) is text.charAt(3).
    if (self instanceof N && typeof self.v === 'string' && typeof f.name === 'string' && String.prototype[f.name] === f) return primitive(self, f.name, a, site)
    return edge.call(f, self, a)
  }
  /** The code that was called, as error messages write it: `a.b(...).c`. */
  const where = s => {
    let x = opts.sites?.[s]; if (!x) return 'That value'
    let out = '', depth = 0, src = SRC; if (x.text) { x = x.text; src = x.src }
    for (const c of src.slice(...(x.of || [x.start, x.end]))) { if (c === ')' && !--depth) out += '(...)'; else if (c === '(') depth++; else if (!depth) out += c }
    return /^\(|[`'{]/.test(out) || depth ? 'That value' : out.trim() || 'That value'
  }

  // ---- methods on traced strings and numbers ----
  const isPlain = x => x === undefined || x === null || typeof x !== 'object' && typeof x !== 'function'
  function primitive(o, k, a, site) {
    const v = u(o), t = typeof v
    // Nothing traced goes in, so nothing traced comes out.
    if (t === 'string' && !(o instanceof N) && a.length < 3 && isPlain(a[0]) && isPlain(a[1])) { const f = v[k]; if (typeof f === 'function' && !ours(f)) return a.length === 1 ? f.call(v, a[0]) : a.length ? f.call(v, a[0], a[1]) : f.call(v) }
    if (t === 'number' || t === 'bigint') {
      if (['toFixed', 'toString', 'toLocaleString', 'toPrecision', 'toExponential'].includes(k)) {
        const pa = a.map(x => deep(x))
        return o instanceof N ? fmt(o, x => x[k](...pa), k === 'toString' && !pa.length) : v[k](...pa)
      }
      if (k === 'valueOf') return o
    }
    if (t === 'string') {
      const n = wrap(o), L = v.length, p = a.map(u)
      const idx = (i, d) => i === undefined ? d : (i = int(i)) < 0 ? Math.max(L + i, 0) : Math.min(i, L)
      // A program's own Symbol.replace, Symbol.split and the like get the text as it is, trail and all.
      if (o instanceof N && OWN[k] && isObj(a[0]) && !(a[0] instanceof RegExp)) { const f = a[0][OWN[k]]; if (typeof f === 'function' && ours(f)) return invoke(f, a[0], [o, ...a.slice(1)], site) }
      if (o instanceof N) switch (k) {
        case 'slice': return slice(n, idx(p[0], 0), idx(p[1], L))
        case 'substring': { const x = Math.min(Math.max(int(p[0]), 0), L), y = p[1] === undefined ? L : Math.min(Math.max(int(p[1]), 0), L); return slice(n, Math.min(x, y), Math.max(x, y)) }
        case 'substr': { const x = idx(p[0], 0); return slice(n, x, p[1] === undefined ? L : Math.min(L, x + Math.max(0, int(p[1])))) }
        case 'charAt': { const i = int(p[0]); return i >= 0 && i < L ? slice(n, i, i + 1) : '' }
        case 'at': { let i = int(p[0]); if (i < 0) i += L; return i >= 0 && i < L ? slice(n, i, i + 1) : undefined }
        case 'trim': case 'trimStart': case 'trimEnd': {
          const s = k === 'trimEnd' ? 0 : L - v.trimStart().length, e = k === 'trimStart' ? L : v.trimEnd().length
          return slice(n, s, Math.max(s, e))
        }
        case 'split':
          if (p[0] === '' && o.t === 'fmt' && isBig(o.num.v) && L > 40) return v.split(...p)
          if (!builtin(k, p[0])) break
          if (typeof p[0] === 'string') { let at = -p[0].length; return v.split(...p).map(x => { const i = at + p[0].length; return slice(n, i, at = i + x.length) }) }
          return splitAt(v.split(...p), p[0], v, (s, e) => slice(n, s, e))
        case 'match': case 'matchAll':
          if (builtin(k, p[0])) {
            const r = v[k](p[0]), cut = (s, e) => slice(n, s, e)
            return k === 'matchAll' ? traceEach(r, p[0], v, cut, o) : r && 'index' in r ? traceResult(r, p[0], v, cut, o) : traceAll(r, p[0], v, cut)
          }
          break
        case 'toUpperCase': case 'toLowerCase': { const r = v[k](); if (r.length === L) return mk('case', r, { src: n, f: x => x[k]() }); break }
        case 'toString': case 'valueOf': return o
        case 'toLocaleString': if (v[k] === OP.toLocaleString) return o
      }
      if (a.some(x => x instanceof N) || o instanceof N || typeof a[1] === 'function' && (k === 'replace' || k === 'replaceAll')) switch (k) {
        case 'concat': return cat([o, ...a.map(text)])
        case 'padStart': case 'padEnd': {
          const r = v[k](...p); if (!(o instanceof N) || r.length === L && !flat(o).some(p => dates.reads(p.t === 'fmt' ? p.num : p))) return o instanceof N ? unpadded(n, x => x[k](...p), k) : r
          const pad = K(k === 'padStart' ? r.slice(0, r.length - L) : r.slice(L))
          return mk('pad', r, { src: n, f: x => x[k](...p), pad: pad.v, side: k })
        }
        case 'replace': case 'replaceAll': {
          const by = p[1]
          if (!builtin(k, p[0]) || typeof by === 'object' || typeof by === 'symbol') break
          const out = [], hits = [], made = [], as = a[1] instanceof N ? str(a[1]) : K(String(by)), marks = typeof by === 'function' ? null : template(as.v); let at = 0
          // The language finds every match before it asks for the first replacement, so the order is the same.
          v[k](p[0], (...m) => {
            const named = typeof m[m.length - 1] === 'object' ? m.pop() : null, i = m[m.length - 2]
            hits.push([i, m[0].length, trace(m.slice(0, -2), named, p[0], v, i, (s, e) => slice(n, s, e)), named])
            return ''
          })
          for (const [i, len, [, ...groups], named] of hits) {
            out.push(slice(n, at, i)); at = i + len
            const here = slice(n, i, at), first = out.length; let from = 0
            if (!marks) { out.push(text(invoke(by, undefined, [here, ...groups, i, o, ...(named ? [named] : [])]))); made.push(u(out[out.length - 1])); continue }
            for (const { s, e, c, d, name } of marks) {
              let r, rest = ''
              if (c) r = c === '$' ? '$' : c === '&' ? here : c === '`' ? slice(n, 0, i) : slice(n, at, L)
              else if (d) { const g = +d <= groups.length && +d ? +d : +d[0] && +d[0] <= groups.length ? +d[0] : 0; if (!g) continue; r = groups[g - 1] ?? ''; rest = String(g) === d || '0' + g === d ? '' : d.slice(1) }
              else if (named) r = named[name] ?? ''; else continue
              out.push(slice(as, from, s), r, rest); from = e
            }
            out.push(slice(as, from, as.v.length)); made.push(out.slice(first).map(u).join(''))
          }
          out.push(slice(n, at, L))
          if (!(o instanceof N)) return out.some(x => x instanceof N && x.t !== 'k') ? cat(out) : out.map(u).join('')
          const f = marks && (x => x[k](typeof p[0] === 'string' ? p[0] : new RegExp(p[0]), as.v))
          return note(cat(out), { src: n, f, hits: hits.map(([i, len], j) => [i, len, made[j]]) })
        }
      }
    }
    const f = v[k]
    if (typeof f !== 'function') throw new TypeError(where(site) + ' is not a function')
    if (ours(f)) return Reflect.apply(f, !(o instanceof N) ? v : rawText(f).includes(STRICT) ? o : edge.box(o), a)
    const r = f.apply(v, a.map((x, i) => typeof x === 'function' && i === 1 && (k === 'replace' || k === 'replaceAll') ? (...y) => u(invoke(x, undefined, y)) : deep(x)))
    if (o instanceof N && t === 'string' && (k === 'charCodeAt' || k === 'codePointAt')) return letterCode(o, u(a[0]), r) ?? r
    return t === 'string' && edge.word(o, k, a, r) || r
  }

  const plus = op
  // Counting up in a loop is one addition, not a chain of thousands.
  const more = (x, d) => {
    if (isBig(u(x))) {
      d = BigInt(d)
      const on = x instanceof N && x.by !== undefined, r = on ? big('+', x.args[0], x.by + d) : big('+', x, d)
      if (r instanceof N) r.by = on ? x.by + d : d
      return r
    }
    if (!(x instanceof N)) return x + d
    if (x.by !== undefined) return step('+', x.v + d, x.a, x.by + d, true)
    return step('+', x.v + d, x, d, Number.isSafeInteger(x.v))
  }
  /** An operator on anything but two numbers. */
  function slow(o, a, b) {
    const c = COMPARE[o]
    if (c) {
      const x = u(a), y = u(b)
      if (o === 'in') names.see(y, a)
      if (o === 'instanceof') return edge.lineage(() => c(x, y))
      if (o === '===' || o === '!==' || o === 'in') return c(x, y)
      const ox = isObj(x), oy = isObj(y)
      if (!ox && !oy) return c(x, y)
      if (o === '==' || o === '!=') return ox && oy || x == null || y == null ? c(x, y) : c(u(prim(x)), u(prim(y)))
      return c(u(prim(x, 'number')), u(prim(y, 'number')))
    }
    if (isObj(a)) a = prim(a, o === '+' ? 'default' : 'number')
    if (isObj(b)) b = prim(b, o === '+' ? 'default' : 'number')
    if (!(a instanceof N) && !(b instanceof N)) return OPS[o](a, b)
    const x = u(a), y = u(b)
    if (typeof x === 'symbol' || typeof y === 'symbol') return OPS[o](x, y)
    if (o === '+' && (typeof x === 'string' || typeof y === 'string')) return cat([a, b])
    if (isBig(x) || isBig(y)) return big(o, num(a), num(b))
    return op(o, num(a), num(b))
  }
  /** A list, a record, or an instance of a class written in the program that has no built-in parent. */
  const simple = o => {
    if (typeof o !== 'object' || o === null) return false
    const p = Object.getPrototypeOf(o)
    if (p === AP) return Array.isArray(o)
    if (p === OP) return !acts
    if (p === lately) return true
    let r = tame.get(p)
    if (r === undefined) { r = p !== null; for (let q = p; r && q !== OP; q = Object.getPrototypeOf(q)) { const c = q && Object.getOwnPropertyDescriptor(q, 'constructor')?.value; r = typeof c === 'function' && ours(c) && c.prototype === q } if (acts) r = false; if (p !== null) tame.set(p, r) }
    if (r) lately = p
    return r
  }
  // A program may write objects that act like a part of a page.
  const tame = new WeakMap(), OP = Object.prototype, acts = opts.acts ?? /cssText|nodeType/.test(SRC); let lately = 0
  const called = () => { if ((++phase.calls & 1023) === 0) look(); return phase.calls > most }
  /** Methods that are looked at before they are called. */
  const ODD = new Set(['toString', 'valueOf', 'format', 'formatToParts'])
  /** The function of the program's own that was last called at each place: mostly the same one again. */
  const hot = [], cold = [], ways = []
  const LOG = new Set(['log', 'info', 'warn', 'error', 'debug'])
  const rt = {
    u, num: numeric, type: x => typeof u(x), t: x => typeof x === 'boolean' ? x : !!u(x),
    L: id => nodes[id] ||= mk('lit', lits[id].value, { id, tally: lits[id].tally }),
    tick() { phase.ticks++; if (++ticks > limit) stop(new Error('Stopped: a loop ran more than ' + limit.toLocaleString('en-US') + ' times.')); if ((ticks & 1023) === 0) look() },
    T: (ids, xs) => { const p = []; ids.forEach((id, i) => { p.push(rt.L(id)); if (i < xs.length) p.push(text(xs[i])) }); return cat(p) },
    B(o, a, b) {
      const p = typeof a === 'number' ? a : typeof a === 'object' && a instanceof N ? a.v : undefined
      if (typeof p === 'number') {
        const q = typeof b === 'number' ? b : typeof b === 'object' && b instanceof N ? b.v : undefined
        if (typeof q === 'number') {
          let v
          switch (o) {
            case '+': v = p + q; break; case '-': v = p - q; break; case '*': v = p * q; break; case '/': v = p / q; break; case '%': v = p % q; break
            case '<': return p < q; case '>': return p > q; case '<=': return p <= q; case '>=': return p >= q
            case '===': case '==': return p === q; case '!==': case '!=': return p !== q; case 'in': case 'instanceof': return slow(o, a, b)
            default: v = OPS[o](p, q)
          }
          return typeof a === 'number' && typeof b === 'number' ? v : step(o, v, a, b)
        }
      }
      return slow(o, a, b)
    },
    /** o is + or -: a + b * c. All three are there before anything is worked out, as the language has it. */
    F(o, a, b, c) {
      const x = typeof a === 'number' ? a : typeof a === 'object' && a instanceof N ? a.v : undefined, y = typeof b === 'number' ? b : typeof b === 'object' && b instanceof N ? b.v : undefined, z = typeof c === 'number' ? c : typeof c === 'object' && c instanceof N ? c.v : undefined
      if (typeof x !== 'number' || typeof y !== 'number' || typeof z !== 'number') return rt.B(o, a, rt.B('*', b, c))
      const r = typeof b !== 'number' || typeof c !== 'number', v = o === '+' ? x + y * z : x - y * z
      if (!r) return typeof a === 'number' ? v : step(o, v, a, y * z)
      // A number of a library says so in a way of its own; see `step`.
      if (b?.given === true || c?.given === true || a?.given === true) return rt.B(o, a, rt.B('*', b, c))
      count()
      const p = typeof b === 'number' ? 0 : b.d, q = typeof c === 'number' ? 0 : c.d, e = (p > q ? p : q) + 1, s = typeof a === 'number' ? 0 : a.d, d = (s > e ? s : e) + 1
      return d > trail.deep ? lost(v) : new Fused(o, v, a, b, c, d)
    },
    U(o, a) {
      if (isObj(a)) a = prim(a, 'number')
      if (!(a instanceof N)) return o === '-' ? -a : o === '+' ? +a : ~a
      if (isBig(a.v)) return o === '+' ? +a.v : big(o === '-' ? 'neg' : '~', a)
      return o === '+' ? num(a) : op(o === '-' ? 'neg' : '~', num(a))
    },
    lend: given => { cleanup.push(borrow(G, given)) },
    /** Numbers written in a library. They are never changed, so they have no trail, but nothing is missing where they are used. */
    given: list => list.map((v, i) => { const n = given(v); n.lib = i; return n }),
    /** `x || 0` where x is 0 already: it is x that shows, not the spare 0. */
    zero: (x, z) => Object.is(u(x), 0) ? x : z,
    inc: (x, d) => typeof x === 'number' ? x + d : more(numeric(x), d),
    /** The same where it can't happen twice (see once.js): a plain sum with a 1 that is written in the code. */
    once: (x, d) => { x = typeof x === 'number' ? x : numeric(x); return x instanceof N && typeof x.v === 'number' ? step('+', x.v + d, x, given(d)) : rt.inc(x, d) },
    /** A sum with true, false or null written in it. */
    sure: (o, a, b) => rt.B(o, sum(b) && plainly(a) ? given(Number(a)) : a, sum(a) && plainly(b) ? given(Number(b)) : b),
    ref: (o, k) => ({ o, k, v: rt.get(o, k) }),
    upd(o, k, d, prefix, s) { const old = numeric(rt.get(o, k)), next = rt.inc(old, d); rt.set(o, k, next, s); return prefix ? next : old },
    opset: (r, o, x, s) => rt.set(r.o, r.k, rt.B(o, r.v, x), s),
    /** Is this a list, where the way to a place in it doesn't matter? See dates.pick for when it does. */
    list: o => Array.isArray(o) && !dates.any() && !edge.odd(o),
    get(o, k) {
      // Lists and records remember nothing beside what is in them, so most reads end here. Which place in a list it is
      // doesn't matter either, unless a date picked it.
      if (typeof o === 'object' && o !== null) {
        if (typeof k !== 'object') { if (!edge.odd(o) && simple(o)) return o[k] } else if (k instanceof N && typeof k.v === 'number' && Array.isArray(o) && !dates.any() && !edge.odd(o)) return o[k.v]
      }
      const i = k; if (k instanceof N) { if (!(o instanceof N)) names.see(o, k); k = k.v }
      if (o instanceof N) { const i = typeof o.v === 'string' ? placeAt(k) : -1; return i >= 0 && i < o.v.length ? slice(o, i, i + 1) : o.v[k] }
      if (edge.odd(o)) return o[k]
      if (typeof o === 'object') { const n = edge.unboxed(o); if (n !== o && placeAt(k) >= 0) return rt.get(n, k) }
      // Off to one side, the document of the window is this program's own, and so is what is saved.
      if (o === G && opts.aside && typeof k === 'string' && /^(document|localStorage|sessionStorage)$/.test(k) && env[k] !== undefined) return env[k]
      const v = i instanceof N ? dates.pick(o, i, o[k]) : o[k]
      if (k === 'style' && o.nodeType === 1) owner.set(v, o)
      if (k === 'message' && isObj(o)) { const m = message(o, v); if (m instanceof N) return m }
      if (typeof v === 'string' && (k === 'innerHTML' || k === 'textContent' || k === 'outerHTML') && o.nodeType === 1) { const l = last.get(o); if (l && l.k === k && l.now === v) return l.node; return reread(o, k, v) }
      return edge.got(o, k, v)
    },
    set(o, k, v, site) {
      const key = k; k = u(k)
      if ((typeof key !== 'object' || typeof k === 'number' && Array.isArray(o)) && !edge.odd(o) && simple(o)) { if (typeof site !== 'number' || opts.sites?.[site]?.strict) o[k] = v; else loosely(o, k, v); return v }
      const put = typeof site !== 'number' || opts.sites?.[site]?.strict ? (o, k, v) => { o[k] = v } : loosely
      if (o instanceof N) { put(o.v, k, v); return v }
      if (edge.odd(o)) { put(o, k, v); return v }
      if (!hostSetter(o, k)) { put(o, k, v); if (key instanceof N) names.keep(o, key); if (ArrayBuffer.isView(o) || edge.rebuilds(o)) edge.set(o, k, v); return v }
      if (k === 'outerHTML' && o.nodeType === 1) { const s = str(v), near = o.parentNode && [o.previousSibling, o.nextSibling, o.parentNode], now = []; o[k] = u(s); if (near) for (let x = near[0] ? near[0].nextSibling : near[2].firstChild; x && x !== near[1]; x = x.nextSibling) now.push(x); html(now, s, site); return v }
      o[k] = v instanceof N ? v.v : deep(v)
      const s = str(v)
      if (o.nodeType === undefined && typeof o.cssText === 'string') { const el = owner.get(o); if (k === 'cssText') attr(el, 'style', s, site); else record(site, { kind: 'style', el, name: String(k).replace(/[A-Z]/g, c => '-' + c.toLowerCase()) }, s) }
      else if (o.nodeType) {
        if (k === 'innerHTML') html(edge.inside(o), s, site)
        else if (k === 'style') attr(o, 'style', s, site)
        else if (k === 'textContent' || k === 'innerText' || k === 'data' || k === 'nodeValue') record(site, { kind: 'text', el: o }, s)
        // <output>'s value is the text it shows.
        else if (k === 'value' && o.localName === 'output') record(site, { kind: 'text', el: o }, s)
        else record(site, { kind: 'attr', el: o, name: String(k) }, s)
        if (s instanceof N && (k === 'innerHTML' || k === 'textContent')) last.set(o, { k, now: o[k], node: s })
      } else edge.set(o, k, v)
      return v
    },
    // A function of the program's own is called right here: one step less on the stack, so recursion can go deeper.
    call: (f, a, s) => called() ? busy() : mine.get(f) === true ? Reflect.apply(f, undefined, a) : invoke(f, undefined, a, s),
    tag: (f, ids, raws, xs, s) => rt.call(f, [edge.strings(ids, raws), ...xs], s),
    tagm: (o, k, ids, raws, xs, s) => rt.callm(o, k, [edge.strings(ids, raws), ...xs], s),
    built: (x, a) => a.names ? names.gave(x, a) : x instanceof Date ? dates.built(x, a) : edge.built(noted(x, a), a),
    sup: (f, self, a, s) => typeof f === 'function' && /^(toString|valueOf)$/.test(f.name) ? directly(f, self, a, s) : invoke(f, self, a, s),
    asked: () => { const d = direct; direct = false; return d },
    give: (d, x) => { if (d === 0) tag = x; return d ? x : u(x) },
    /** What goes to a built-in parent class. It would take a traced value for an object. */
    base(P, a) {
      if (P === Map || P === Set) return names.bare(P, a)
      if (P === Date && !a.length) return [today()]
      if (P === Array) return a.length === 1 && a[0] instanceof N && typeof a[0].v === 'number' ? [a[0].v] : a
      return P === Number || P === String || P === Boolean || P?.BYTES_PER_ELEMENT ? a.map(x => deep(x)) : a
    },
    callref: (r, a, s) => edge.odd(r.o) ? rt.sup(r.v, r.o, a, s) : rt.callm(r.o, r.k, a, s, r.v),
    /** What `o.k(...)` is going to call. Nothing at all has no such thing, and the language says so. */
    look: (o, k) => u(o)[typeof k === 'object' ? u(k) : k],
    on() { if (called()) busy() },
    callm(o, k, a, s, given) {
      if (called()) busy()
      if (typeof k === 'object') k = u(k)
      if (typeof o === 'object' && o !== null && !(o instanceof N) && !ODD.has(k) && !edge.boxed() && (typeof console === 'undefined' || o !== console)) {
        const f = given ?? o[k]
        if (typeof f !== 'function') throw new TypeError(where(s) + ' is not a function')
        if (hot[s] === f) return Reflect.apply(f, o, a)
        if (mine.get(f) === true) { if (typeof s === 'number') hot[s] = f; return Reflect.apply(f, o, a) }
        if (typeof s === 'number') { if (cold[s] === f) return ways[s](o, a, s, f); const w = special.get(f); if (w) { cold[s] = f; ways[s] = w; return w(o, a, s, f) } }
        return invoke(f, o, a, s)
      }
      const v = u(o)
      if (typeof v === 'string' || typeof v === 'number' || isBig(v)) return primitive(o, k, a, s)
      if (typeof v === 'object') { const n = edge.unboxed(v); if (n !== v && v[k] === n.v[k]) return primitive(n, k, a, s) }
      if (typeof console !== 'undefined' && v === console && LOG.has(k)) {
        a.forEach(x => record(s, { kind: 'log', always: true, method: k, order: outputs.size }, x))
        opts.onLog?.(k, a.map(x => shown(x)), s)
        return
      }
      if (k === 'format' && v instanceof Intl.NumberFormat) return a[0] instanceof N ? fmt(num(a[0]), x => v.format(x)) : v.format(a[0])
      if ((k === 'format' || k === 'formatToParts') && v instanceof Intl.DateTimeFormat) return dates.format(v, k, a)
      const f = given ?? v[k]
      if (k === 'writeText' || typeof f !== 'function') { if (typeof f !== 'function') throw new TypeError(where(s) + ' is not a function') }
      return k === 'toString' || k === 'valueOf' ? directly(f, v, a, s) : mine.get(f) === true ? Reflect.apply(f, v, a) : invoke(f, v, a, s)
    },
    new(C, a, s) {
      if (typeof C !== 'function') throw new TypeError(where(s) + ' is not a constructor')
      if (ours(C)) { superArgs = null; const x = Reflect.construct(C, a); return x instanceof Error ? noted(x, superArgs ? [...superArgs, ...a] : a) : x }
      if (C === Array) return a.length === 1 ? new Array(typeof u(a[0]) === 'number' ? u(a[0]) : a[0]) : Array.of(...a)
      if (C === Map) return names.newMap(rt.it(a[0]))
      if (C === Set) return names.newSet(rt.it(a[0]))
      if (C === Promise && typeof a[0] === 'function') { const f = a[0]; return new Promise((yes, no) => { takes.add(yes).add(no); invoke(f, undefined, [yes, no]) }) }
      if (C === Promise) return new C(...a)
      if (C === Proxy) { const x = edge.build(C, a); wraps.add(x); return x }
      if (C === Date) return dates.make(a)
      return noted(edge.build(C, a), a)
    },
    /** What is passed to a parent constructor, seen so that an error of your own kind keeps its message. */
    sa: a => superArgs = a,
    it: x => { if (edge.odd(x)) return x; const y = names.it(x); return y === x ? edge.it(x) : y },
    O: names.made, nm: names.name, gone: names.gone,
    /** A template inside an eval: `tmpl` hands over its fixed pieces. */
    tmpl: list => list, X: (l, xs) => { const p = []; l.forEach((s, i) => { p.push(s); if (i < xs.length) p.push(text(xs[i])) }); return p.some(x => x instanceof N) ? cat(p) : p.join('') },
  }
  assign(rt, { as: opts.name, ...createEval({ opts, stop, look, count: () => { if (called()) busy() }, compile: compileInner, call: (f, a, s) => rt.call(f, a, s), evaluated: edge.evaluated }) })

  /** HTML read back from the page: put the traced pieces back where they are. */
  function reread(el, k, v) {
    if (!v || !el.ownerDocument) return v
    const node = made
    const textOf = x => node(x, 'text ') || (x.parentNode.childNodes.length === 1 ? node(x.parentNode, 'text ') : null)
    const list = edge.order(k === 'outerHTML' ? [el] : el.childNodes).filter(x => x.nodeType === 3 || x.nodeType === 1 && k !== 'textContent')[Symbol.iterator](), walker = { nextNode: () => list.next().value }, parts = []
    let x, at = 0, i = 0, any = false
    const put = (s, e, n) => { if (n && n.v === v.slice(s, e)) { parts.push(v.slice(at, s), n); at = e; any = true } }
    if (k === 'textContent') { let p = 0; while ((x = walker.nextNode())) { put(p, p + x.data.length, textOf(x)); p += x.data.length } }
    else {
      const toks = tokenize(v)
      while ((x = walker.nextNode())) {
        const text = x.nodeType === 3
        if (text && !x.data.trim()) continue
        while (i < toks.length && !(text ? toks[i].text && v.slice(toks[i].s, toks[i].e) === x.data : toks[i].tag === x.localName.toLowerCase())) i++
        if (i === toks.length) break
        const t = toks[i++]
        if (text) put(t.s, t.e, textOf(x)); else for (const a of t.attrs) put(a.s, a.e, node(x, 'attr ' + a.name))
      }
    }
    return any ? cat([...parts, v.slice(at)]) : v
  }
  /** Start-up handlers: the page has already loaded, so the browser will not call them. */
  function start(onload) {
    wrote()
    ready.fire(onload, opts.aside ? doc : G.document, (o, ...x) => opts.aside && o === G ? opts.aside.remove(...x) : o.removeEventListener(...x))
  }

  // ---- document.write, while the program starts (see writing.js) ----
  const told = []; let pen = null
  /** `holder` has the functions, `doc` is the document that is read, `root` is where it ends. */
  function paper(holder, doc, root) {
    const early = (self, f, a, go) => phase.done || self !== doc ? f.apply(self, a.map(x => u(text(x)))) : go()
    def(holder, 'write writeln', (self, a, s, f, k) => early(self, f, a, () => {
      const t = cat([...a.map(text), k === 'writeln' ? '\n' : '']); pen ||= writer(root); told.push([t, s]); pen.write(t.v)
    }))
    def(holder, 'open close', (self, a, s, f, k) => a.length > 2 ? f.apply(self, a.map(u)) : early(self, f, a, () => k === 'open' ? self : undefined))
  }
  if (G.Document && G.document?.body) paper(G.Document.prototype, G.document, opts.root || G.document.body)
  /** Once all is written: which text led to which part of the page. */
  function wrote() {
    if (!told.length) return
    const ends = []; let at = 0; for (const [t, s] of told) ends.push([at += t.v.length, s])
    html(pen.nodes(), cat(told.map(([t]) => t)), i => (ends.find(([e]) => i < e) || ends[ends.length - 1])[1], pen.made)
    told.length = 0
  }

  /** What the browser shows for "&amp;" and the like, asked in a document of its own. */
  const codes = new Map(); let inert
  const decode = c => { if (!codes.has(c)) { inert ||= G.document.implementation.createHTMLDocument('').createElement('textarea'); inert.innerHTML = c; codes.set(c, inert.value) } return codes.get(c) }

  /** Match the pieces of an HTML string to the page nodes the browser made from it. */
  function html(roots, s, site, real = x => x) {
    if (!carries(s)) return
    const toks = tokenize(s.v)
    let at = 0
    for (const x of edge.order(roots)) {
      if (x.nodeType !== 1 && x.nodeType !== 3) continue
      const text = x.nodeType === 3
      if (text && !x.data.trim()) continue
      let i = at, said = null
      const says = t => { const raw = s.v.slice(t.s, t.e); return raw === x.data ? said = slice(s, t.s, t.e) : raw.length > x.data.length && raw.includes('&') && (said = shownText(slice(s, t.s, t.e), x.data, decode)) }
      while (i < toks.length && !(text ? toks[i].text && says(toks[i]) : toks[i].tag === x.localName.toLowerCase())) i++
      if (i === toks.length) continue
      at = i + 1
      // The program has had its hands on this one since: what it did there is what shows.
      const el = real(x), from = typeof site === 'function' ? site(text ? toks[i].s : toks[i].at) : site
      if (!el || el !== x && written.has(el)) continue
      if (text) record(from, { kind: 'text', el }, said)
      else for (const a of toks[i].attrs) attr(el, a.name, slice(s, a.s, a.e), from)
    }
  }
  let doc = null, env = {}
  /** Texts and attributes that were in the page before the program ran, each made from one or more places in its HTML (see page.js).
   *  `hidden` ones are not shown, but the program may read them. What such an output says is what the page says now. */
  function printed(spots, first) {
    spots.forEach(({ el, kind, name, hidden, parts }, i) => {
      const n = parts.length === 1 ? rt.L(first + parts[0]) : cat(parts.map(p => typeof p === 'number' ? rt.L(first + p) : p)), slot = kind + ' ' + (name || ''), site = 'page' + i
      if (hidden || kind === 'attr' && name === 'style') { let m = stored.get(el); if (!m) stored.set(el, m = new Map()); m.set(slot, n) }
      if (hidden) return
      if (name === 'style') return attr(el, name, n, site)
      record(site, { kind, el, ...(name && { name }) }, n); const o = outputs.get(site + ':0'); if (!o) return
      o.html = true; Object.defineProperty(o, 'value', { configurable: true, get: () => el.isConnected === false && kind === 'text' ? undefined : kind === 'text' ? el.nodeType === 3 ? el.data : el.textContent : el.getAttribute(name) ?? undefined })
    })
  }
  return { rt, printed, start, aside: opts.aside, page: (d, e) => { doc = d; env = e ?? env; if (doc?.write?.root) paper(doc, doc, doc.write.root) }, phase, outputs, blind, ours, mine, special, record, timeOf: dates.timeOf, dispose: () => { while (cleanup.length) cleanup.pop()() } }
}

const styles = text => { const out = [], re = /([\w-]+)\s*:\s*([^;]*?)\s*(?:;|$)/g; let m; while ((m = re.exec(text)) && m[0]) { const s = m.index + m[0].indexOf(m[2], m[1].length + 1); out.push({ name: m[1].toLowerCase(), s, e: s + m[2].length }) } return out }

function tokenize(h) {
  const out = [], tag = /<!--[\s\S]*?-->|<\/[^>]*>|<([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g
  let at = 0, m
  const text = (s, e) => { if (h.slice(s, e).trim()) out.push({ text: true, s, e }) }
  while ((m = tag.exec(h))) {
    text(at, m.index); at = tag.lastIndex
    if (!m[1]) continue
    const attrs = [], base = m.index + 1 + m[1].length, re = /([^\s=\/"'>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g
    let a
    while ((a = re.exec(m[2]))) { const v = a[2] ?? a[3] ?? a[4], q = a[4] === undefined ? 1 : 0, e = base + re.lastIndex - q; attrs.push({ name: a[1].toLowerCase() === 'viewbox' ? 'viewBox' : a[1], s: e - v.length, e }) }
    out.push({ tag: m[1].toLowerCase(), at: m.index, attrs })
  }
  text(at, h.length)
  return out
}
