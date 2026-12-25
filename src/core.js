import { compile } from './compile.js'
import { createRuntime, deep, flat, N, str, u } from './runtime.js'
import { kids, leaves, allLits, solveLeaf, textGoals, moves, replay, depth, unwritten } from './solve.js'
import { plainSigns, respell, typedNumber, unread } from './formats.js'
import { isBig, typedBig, writeBig } from './bigint.js'
import { together } from './together.js'
import { fakes } from './faking.js'
import { never, onlyPicked, says } from './honest.js'
import { caption } from './caption.js'
import { empty } from './tally.js'
import { rank } from './choose.js'
import { EDIT, LOST, TURNS, TooLong, late, past, within } from './budget.js'
import { Clock, Halt, LIMITS, NAMES, SAYS, views, waits, ownTimers, settle } from './later.js'
import { clocked, dateGoals, measured, touched } from './datesolve.js'
import { addLabels, flipped, label, lockedReason, nameLit, onlyLabels, place, restless, snippet, why } from './explain.js'
import { aside, chosen, follow, homes, hunt, intact, letters, numeral, numerals, reader, whyNot } from './nearly.js'
import { compare } from './also.js'
import { apart, posing, standFor } from './functext.js'
import { offers, root, zeros } from './offers.js'
import { onLine } from './files.js'
import { parse } from 'acorn'
import { clear, cleared, noted } from './globals.js'
import { desk, named, put, spoken, stage } from './aside.js'
import { tags } from './tags.js'
import { keysFrom, onlyRenamed, taken, together as sameName, writeName, written } from './names.js'

const same = (a, b) => Object.is(a, b) || a === b
/** The lines of a printed `e.stack` say where the code that ran stands, and the traced code stands somewhere else than the plain one.
 *  They are left out of the comparison, and nothing else is. */
const FRAME = /(?:(?:\n|\\+n)[ \t]+at [^\n\\]*?|(?:^|\n|\\+n)[^\s\\"'@]*@[^\n\\]*?)(?:<anonymous>|&lt;anonymous&gt;|:\d+:\d+)\)*(?![,\d:)])/g
const calm = (source, x) => typeof x === 'string' && /\bstack\b/.test(source) ? x.replace(FRAME, '') : x
const show = v => typeof v === 'string' ? v : typeof v === 'function' ? posing(() => String(v)) : typeof v === 'object' && v !== null ? safeJson(v) : String(v)
const safeJson = v => {
  const seen = new Set()
  const go = x => {
    if (typeof x === 'string') return JSON.stringify(x)
    if (typeof x === 'function') return 'function'
    if (typeof x !== 'object' || x === null) return typeof x === 'bigint' ? x + 'n' : Object.is(x, -0) ? '-0' : String(x)
    if (x.nodeType) return '<' + x.nodeName + '>'
    if (seen.has(x)) return '(circular)'
    seen.add(x)
    const list = (l, a, b) => a + l.map(go).join(',') + b
    try {
      if (Array.isArray(x)) return list(x, '[', ']')
      if (x instanceof Map) return 'Map' + list([...x], '[', ']')
      if (x instanceof Set) return 'Set' + list([...x], '[', ']')
      if (x instanceof Date || x instanceof RegExp || x instanceof Error) return String(x)
      return '{' + Object.keys(x).map(k => k + ':' + go(deep(x[k]))).join(',') + '}'
    } finally { seen.delete(x) }
  }
  try { return go(v) } catch { return '(unreadable)' }
}

/** Does `text` hold a mark or word that `shown` doesn't? "--8" is not a loose way to write "-8". */
function extra(text, shown) {
  const marks = s => plainSigns(s).replace(/(\d)e[-+]?\d+/gi, '$1').replace(/[\d\s.,_+()]/g, ''), left = [...marks(shown)]
  return [...marks(text)].some(c => { const i = left.indexOf(c); if (i >= 0) left.splice(i, 1); return i < 0 })
}

/** The same for a number: one sign in front of it is a way to say it, not a mark too many. */
const odd = (text, v) => { const bare = s => plainSigns(String(s)).replace(/^\s*-(?=[\d.])/, ''); return extra(bare(text), bare(v)) }

// ---- writing literals back ----
function writeNumber(x, lit) {
  if (lit.json && !Number.isFinite(x)) return null
  if (isBig(x)) { const s = writeBig(x, lit.raw); return x < 0n && lit.tight ? `(${s})` : s }
  let s = String(x)
  if (/e/.test(s) && !/e/i.test(lit.raw)) s = x.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20, maximumSignificantDigits: 17 }).replace(/^(-?)0?\./, '$10.')
  if (Number(s) !== x) s = String(x)
  // 0x0f stays two digits long, 0xFFAA00 in capitals, and 0b0101 in ones and zeros.
  const base = lit.raw.match(/^-?\s*(0([xob]))([\da-f_]+)$/i)
  if (base && Number.isInteger(x)) {
    const caps = /[A-F]/.test(base[3]) && !/[a-f]/.test(base[3]), d = Math.abs(x).toString({ x: 16, o: 8, b: 2 }[base[2].toLowerCase()]).padStart(/^0|^[^_]{6}/.test(base[3]) ? base[3].replace(/_/g, '').length : 0, '0')
    s = (x < 0 ? '-' : '') + base[1] + (caps ? d.toUpperCase() : d)
  }
  else if (lit.raw.includes('_')) s = s.replace(/^(-?\d+)/, m => m.replace(/\B(?=(\d{3})+$)/g, '_'))
  return x < 0 && lit.tight ? `(${s})` : s
}
function writeText(text, lit) {
  if (lit.kind === 'tpl') return text.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
  const q = lit.raw[0]
  return q + text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').replaceAll(q, '\\' + q) + q
}
const splice = (src, e) => e.more?.length ? [e, ...e.more].sort((a, b) => b.start - a.start).reduce((s, x) => s.slice(0, x.start) + x.text + s.slice(x.end), src) : src.slice(0, e.start) + e.text + src.slice(e.end)
const textFor = (text, lit) => lit.write ? lit.write(text) : lit.kind === 'key' ? writeName(text, lit, t => writeText(t, { ...lit, raw: /^["']/.test(lit.raw) ? lit.raw : '"' }))
  : lit.kind !== 'tpl' && lit.raw.slice(1, -1) === lit.value && !/[\\\n\r"'`]/.test(text) ? lit.raw[0] + text + lit.raw[0] : writeText(text, lit)

/** A change to something that is also a name: every place that spells the same name changes with it. Null when that can't be done. */
function spread(e, key, text, first, lits) {
  const all = sameName(key, text, first, lits)
  if (!all) return null
  const made = [...all].map(([id, to]) => { const lit = lits[id]; return { lit, start: lit.start, end: lit.end, from: lit.value, to, before: lit.raw, text: typeof to === 'number' ? writeNumber(to, lit) : textFor(to, lit) } })
  if (made.some(m => m.text === null)) return null
  const own = made.find(m => m.lit === e.lit)
  return { ...e, text: own.text, to: e.kind === 'text' ? own.to : e.to, more: made.filter(m => m !== own), name: { key, from: String(key.v), to: text } }
}

/** Turn "this leaf becomes x" into a source edit. */
function editFor(leaf, x, lits) {
  if (leaf.t === 'lit') {
    const lit = lits[leaf.id]
    const text = writeNumber(x, lit); return text === null ? null : { lit, start: lit.start, end: lit.end, text, from: leaf.v, to: x, kind: 'number' }
  }
  // "03" stays two digits long, and so does the 14 of "2026-03-14".
  const was = leaf.str.v.match(/[-+]?(\d[\d.]*|\.\d+)(e[-+]?\d+)?/i)?.[0] ?? ''
  const write = date => { const s = respell(leaf.str.v, x, leaf.f, (date || /^0\d+$/.test(was)) && Number.isInteger(x) && x >= 0 ? String(x).padStart(was.length, '0') : String(x)); return s === null ? null : textGoals(leaf.str, s)[0] }
  let goal = write()
  if (!goal || !goal.lit) return null
  if (/^\d{4}-\d\d\b/.test(lits[goal.lit.id].value)) goal = write(true)
  if (!goal?.lit) return null
  const lit = lits[goal.lit.id], e = { lit, start: lit.start, end: lit.end, text: lit.write ? lit.write(goal.text) : writeText(goal.text, lit), from: leaf.v, to: x, kind: 'number', inText: true }
  return goal.key ? spread(e, goal.key, goal.name, { id: lit.id, at: goal.at, to: goal.text }, lits) : e
}

// ---- running ----
function execute(source, code, names, values, rt, scope) {
  // In a function of its own, so the program may reuse a name that the page also provides.
  const all = [...(rt ? [rt.as] : []), ...names], body = 'return (function () {' + code + '\n}).call(this)'
  // `scope` has the names that only the window gives. It is asked last.
  const f = scope ? new Function('__scope', `with (__scope) return function (${all.join()}) {${body}}`)(scope) : new Function(...all, body)
  return f.call(undefined, ...(rt ? [rt] : []), ...values)
}
/** Names of the language that code asks for again and again: handed over, they are not looked for in a scope first. */
const COMMON = ['undefined', 'Object', 'Array', 'String', 'Number', 'Boolean', 'Symbol', 'BigInt', 'JSON', 'Map', 'Set', 'WeakMap', 'WeakSet', 'Promise', 'RegExp', 'Error', 'TypeError', 'RangeError', 'NaN', 'Infinity', 'Reflect', 'Proxy', 'Intl', 'parseInt', 'parseFloat', 'isNaN', 'isFinite']

/** `throw 0` is a failure as well. */
const failure = e => { e = u(e); return e !== null && typeof e === 'object' && 'message' in e ? e : Object.assign(new Error('Uncaught ' + show(e)), { thrown: e }) }

/** Run the untouched program, to check that tracing changed nothing. With a `clock`, it can also be followed after the first run. */
const plainRun = (source, opts, clock) => apart(() => {
  const G = opts.window || globalThis, back = cleared(G), end = () => { r?.leave?.(); left?.leave(); back() }; let r, left
  // Followed after the first run as well, it keeps the window until `end` is called: nothing else runs meanwhile.
  try { left = noted(G, () => { r = plainly(source, opts, clock) }); if (clock) { r.end = end; return r } } catch (e) { end(); throw e }
  end(); return r
})
function plainly(source, opts, clock) {
  // Scripts that stand in a page are one program (see page.js); from here on it is like any other.
  const whole = source, page = opts.build?.page; if (page?.script) { opts = { ...opts, build: undefined, page: () => page.html(whole) }; source = page.script(whole) }
  if (opts.own || opts.window && !opts.build && (/[.[]\s*['"`]?(document|(local|session)Storage)\b/.test(source) || /\{[^{}]*\b(document|(local|session)Storage)\b[^{}]*\}\s*=/.test(source))) try { source = ownTimers(source, parse(source, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowHashBang: true }), opts.own ?? ['document']) } catch {}
  const env = opts.plainGlobals ? opts.plainGlobals(undefined, whole) : { ...(opts.globals || {}) }
  const logs = []
  let seed = 0x2f6e2b1
  const start = opts.now ?? 1767225600000, now = () => start + Math.floor((clock ?? opts.time)?.now() ?? 0)
  // What stands in for a function of the browser reads like it (see functext.js).
  const math = Object.create(Math, { random: { value: standFor(() => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296 }, Math.random) } })
  for (const k of Object.getOwnPropertyNames(Math)) if (k !== 'random') Object.defineProperty(math, k, { value: Math[k] })
  const D = new Proxy(Date, { construct: (T, a, C) => Reflect.construct(T, a.length ? a : [now()], C), get: (T, k) => k === 'now' ? now : Reflect.get(T, k) })
  standFor(now, Date.now); standFor(D, Date)
  const con = new Proxy(console, { get: (c, k) => ['log', 'info', 'warn', 'error', 'debug'].includes(k) ? standFor((...a) => { logs.push(...a.map(show)) }, c[k]) : c[k] })
  const quiet = f => typeof f === 'function' ? standFor(() => 0, f) : () => 0
  const all = { console: con, Math: math, Date: D, setTimeout: quiet(globalThis.setTimeout), setInterval: quiet(globalThis.setInterval), requestAnimationFrame: quiet(globalThis.requestAnimationFrame), ...env, ...opts.build?.env() }
  const linked = Object.values(all).find(x => x?.w && x.mods)?.w
  if (opts.window && env.document) { const v = views(opts.window, env); if (linked) Object.assign(linked, v); else Object.assign(all, v) }
  if (clock) for (const k of NAMES) if (linked && clock[k]) linked[k] = clock[k]
  if (clock) for (const k of NAMES) if (clock[k] && typeof clock.G[k] !== 'undefined' && (env[k] === undefined || env[k] === clock.G[k])) all[k] = clock[k]
  if (clock) clock.root = all.__root
  delete all.__html; delete all.__root; delete all.__play
  let value, error = null, ends = () => {}
  // The page is shared, so start-up handlers are collected here and other listeners are left out.
  const G = opts.window, onload = G?.onload, held = G?.EventTarget && env.document?.querySelectorAll ? stage(G, env.document, source, all, opts.build ? null : opts.page?.() ?? '', opts.root) : null, given = held?.env ?? all
  if (held?.scope) for (const k of COMMON) if (!(k in given) && source.includes(k) && k !== 'undefined') given[k] = globalThis[k]
  if (G) G.onload = null
  // `window.setInterval` is the same one as `setInterval`: the real one would go on calling this program for good.
  // Only while it starts: others on this window need theirs. What it says later is written by its own name (see ownTimers).
  const W = G || globalThis, own = ['setTimeout', 'setInterval', 'setImmediate', 'requestAnimationFrame', 'requestIdleCallback', ...(clock ? ['clearTimeout', 'clearInterval', 'clearImmediate', 'cancelAnimationFrame', 'cancelIdleCallback'] : [])].filter(k => typeof W[k] === 'function').map(k => put(W, k, { writable: true, enumerable: true, value: (clock ? clock[k] : quiet(W[k])) ?? W[k] })), free = () => { while (own.length) own.pop()() }
  try {
    const code = opts.build ? opts.build.plain(source) : source.replace(/^#!/, '//')
    ends = tags(G, env.document, code)
    value = execute(source, (held?.first ?? '') + code, Object.keys(given), Object.values(given), null, held?.scope)
    env.__play?.()
    if (held) held.start(G.onload); else if (typeof G?.onload === 'function') G.onload({ type: 'load' })
  } catch (e) { error = failure(e) } finally { free(); if (!clock) { held?.leave(); ends() } if (G) G.onload = onload }
  return { leave: clock && (() => { held?.leave(); ends() }), value: show(value), logs, error: error && String(error.message), html: env.__html?.(), page: () => env.__html?.() }
}

export class Program {
  constructor(source, opts, clock, most) {
    this.source = source; this.opts = opts; this.clock = clock; this.error = null; this.logs = []
    const x = opts.explain, b = opts.build, c = b ? b.traced(source, !!x) : compile(source, !!x, x ? null : opts.page?.() ?? null)
    this.lits = c.lits; this.code = c.code; this.ast = c.ast
    opts.reset?.(source)
    const env = { ...(x ? x.globals(c.ast) : opts.globals), ...b?.env() }
    // Not on the page itself; see aside.js.
    if (clock && env.__root) clock.root = env.__root
    const off = (x || opts.aside) && opts.window?.EventTarget && env.document?.querySelectorAll
    const unname = tags(opts.window, env.document ?? opts.window?.document, c.code)
    const r = createRuntime(c.lits, { aside: off ? desk(opts.window, env.document) : null, carries: x && (n => x.all ? n instanceof N : n instanceof N && !onlyLabels(n)), source, home: c.home, sites: c.sites, name: c.name, temps: c.temps, clock, text: c.text, acts: c.acts, maxLoops: most?.loops ?? opts.maxLoops, maxCalls: most?.calls, now: opts.now, time: opts.time, window: opts.window, onLog: (k, a) => { if (r.phase.done) r.phase.late = true; this.logs.push(...a.map(show)); if (opts.console) (opts.console[k] || opts.console.log)(...a) } })
    let left = null, lent = null; this.outputs = r.outputs; this.blind = r.blind; this.phase = r.phase; this.dispose = () => { lent?.(); lent = null; left?.leave(); r.dispose(); unname() }
    if (x) Object.assign(this, addLabels(r, { sites: c.sites, marks: c.marks, force: x.force }), { sites: c.sites, page: env.document })
    r.page(env.document, env)
    if (b?.page) r.printed(b.page.spots(env.__root ?? opts.root), c.spots.first); delete env.__root
    const G = opts.window, onload = G?.onload, began = Date.now()
    try {
      if (G) G.onload = null
      if (off) { const back = [named(G, env.document, source, opts.root).lend(), r.aside.handlers(source)]; lent = () => back.forEach(f => f()) }
      // Also when it fails, what it left behind has to go.
      let v; noted(G || globalThis, own => { left = own; v = execute(source, c.code, Object.keys(env), Object.values(env), r.rt); r.start(G?.onload) })
      opts.play?.(this)
      this.traced = v
      this.value = deep(v)
      this.#returned(v, 'return', r.record)
    } catch (e) { this.error = failure(e) } finally { if (G) G.onload = onload; if (!clock) { lent?.(); lent = null } }
    this.took = Date.now() - began
    if (r.phase.stopped) this.error = r.phase.stopped
    this.syncHtml = opts.html?.()
    opts.ran?.()
    r.phase.done = true
  }
  /** Does anything happen, or could anything happen, after the first run? */
  get late() { return this.phase.late || this.phase.timers || (this.waits ??= waits(this.source, this.ast)) }
  #returned(v, path, record, depth = 0) {
    if (v instanceof N) { this.outputs.set(path, { key: path, kind: 'return', node: v, get value() { return v.v } }); return }
    if (depth < 6 && v && typeof v === 'object' && (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype)) for (const k of Object.keys(v)) this.#returned(v[k], path + '.' + k, record, depth + 1)
  }
  /** Outputs of console.log, in order. */
  get logged() { return [...this.outputs.values()].filter(o => o.kind === 'log') }

  /** Compare with the untouched program. Returns null when they agree. */
  mismatch(plain) {
    if (this.opts.verify === false || this.opts.skipCheck?.(this.source)) return null
    const p = plain || plainRun(this.source, this.opts)
    const err = this.error && String(this.error.message)
    if (!!p.error !== !!err) return p.error ? 'the plain program failed: ' + p.error : 'only the traced program failed: ' + err
    if (p.error) return null
    const calmly = x => calm(this.source, x)
    if (calmly(p.value) !== calmly(show(this.value))) return `it returns ${p.value.slice(0, 60)}`
    if (p.logs.length !== this.syncLogs.length || p.logs.some((x, i) => calmly(x) !== calmly(this.syncLogs[i]))) return 'its printed output differs'
    if (p.html !== undefined && calmly(p.html) !== calmly(this.syncHtml)) return 'its page differs'
    return null
  }
  find(target) {
    if (typeof target === 'string') return this.outputs.get(target) || this.blind.get(target)
    if (typeof target === 'number') return this.logged[target]
    return target && this.find(target.key)
  }
  /** Pages draw themselves again after every click, and then each text is a new output. Here it is as it was drawn the first
   *  time: written by the same code, made from the same places in the source, and reading the same. Or, for a text that is
   *  simply one number or text of the source, wherever that was shown. */
  #again(old, was = show(old.value)) {
    const from = o => o.node ? [...allLits(o.node)].sort().join() : '', lits = from(old)
    const all = [...this.outputs.values(), ...this.blind.values()].filter(o => o.kind === old.kind && o.name === old.name && show(o.value) === was && from(o) === lits)
    const bare = n => { const p = n instanceof N ? flat(str(n)) : []; return p.length === 1 && (p[0].t === 'lit' || p[0].t === 'fmt' && p[0].plain && p[0].num.t === 'lit') }
    return all.find(o => o.site === old.site) || (old.kind === 'text' && bare(old.node) ? all.find(o => bare(o.node)) : undefined)
  }
  /** How many outputs really move if this number changes. */
  #reach(c) {
    const id = c.lit.id, outs = [...this.outputs.values()].filter(o => o.node)
    if (c.leaf && (c.leaf.t === 'lit' || c.leaf.data) && outs.length <= 400) return outs.filter(o => moves(o.node, c.leaf, c.to)).length
    if (!this.reach) { this.reach = new Map(); for (const o of this.outputs.values()) if (o.node) for (const i of allLits(o.node)) this.reach.set(i, (this.reach.get(i) || 0) + 1) }
    return this.reach.get(id) || 1
  }
  /** Every way this output could become `value`, best first. */
  options(target, value) {
    const out = this.find(target)
    if (!out || !out.node) return { goals: [], list: [], out }
    const n = out.node
    let goals
    if (n.d >= LOST && typeof n.v === 'number') return { goals: [], list: [], out, reason: MUCH, kind: 'much' }
    const clock = this.opts.now ?? 1767225600000
    if (typeof n.v === 'number') {
      const t = typeof value === 'number' ? value : typedNumber(value)
      if (typeof value === 'string' && value.trim() && Number(value) === n.v) return { goals: [], list: [], out, reason: `“${value.trim()}” is the same number as ${n.v}, so there is nothing to change.`, kind: 'number' }
      if (Number.isNaN(t) || typeof value !== 'number' && (odd(value, n.v) || !Number.isFinite(n.v) && /\d/.test(value) && /[a-z]/i.test(value))) return { goals: [], list: [], out, reason: unread(String(value)), kind: 'number' }
      goals = dateGoals(n, t, clock) || [{ num: n, target: t, accept: x => x === t }, { num: n, target: t, accept: x => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)), loose: true }]
    } else if (isBig(n.v)) {
      const t = typedBig(value)
      if (t === null) return { goals: [], list: [], out, reason: unread(String(value), true), kind: 'number' }
      goals = [{ num: n, target: t, accept: x => x === t }]
    } else goals = dateGoals(n, String(value), clock) || textGoals(n, String(value), together)
    // Its trail was too long to keep (see budget.js).
    if (goals.some(g => g.num?.d >= LOST)) { goals = goals.filter(g => !(g.num?.d >= LOST)); if (!goals.length) return { goals, out, list: [], reason: MUCH, kind: 'much' } }
    const found = this.solve([...goals, ...measured(goals.filter(g => g.num && g.accept && !g.test && !clocked(g.num, clock)))], n)
    if (found.clocked) return { goals, out, list: [], reason: 'This is measured from the current date and time, not only from numbers in your code.', kind: 'date' }
    // The first number that a loop shows is where it starts, and that can be read in the code. Only a person can say that it is meant.
    const starts = found.counted && !found.list.length ? found.loops.filter(c => c.leaf?.t === 'lit' && c.goal === c.leaf && !c.inText) : []
    if (starts.length) { for (const c of starts) { c.works = true; c.no = this.#silly('loop', c, { name: c.lit.label }) } return { goals, out, ...found, list: starts } }
    if (found.counted) return { goals, out, list: [], reason: goals.every(g => g.num && touched(n, String(value)).some(p => p === g.num || root(p).num === g.num)) ? 'This number comes from a counting loop. The only change Backwrite found for it is to where the loop starts, and that would change everything the loop does.' : 'The only change Backwrite found for this is to where a loop starts or stops, and that would change everything the loop does.', kind: 'formula' }
    // A count, a date or something lost feeds this: a change that would only fake it is not offered (see faking.js).
    const real = found.list.filter(c => !fakes(c, c.goal))
    const start = !real.length && found.list.find(c => c.lit.nil && c.from === 0 && !empty(n, c.leaf, true, kids))
    if (start) { const where = place(this.source, start.lit); return { goals, out, list: [], where, reason: `This comes from an empty list, so there is nothing to change yet. The ${start.lit.raw} on ${onLine(where)} is only what \`reduce\` starts from, and changing it would throw off every later answer.`, kind: 'formula' } }
    if (found.list.length && !real.length && unwritten(n) && !unwritten(n, false, true)) return { goals, out, list: [], reason: 'This is worked out from the numbers that letters have, and no one letter in your code makes it say that.', kind: 'none' }
    if (found.list.length && !real.length && !found.list.some(c => unwritten(c.goal || n))) return { goals, out, list: [], reason: 'Backwrite found no single number that goes into this and makes it say that. All it found is the 0 that the adding begins from, and changing that would only fake the answer.', kind: 'none' }
    if (found.list.length && !real.length)
      return { goals, out, list: [], reason: 'This is worked out from a count or another value that is not written in your code. The numbers left to change would only fake the answer.', kind: 'formula' }
    const no = real.map(c => never(c, n)), fair = real.filter((c, i) => !no[i])
    if (real.length && !fair.length) { const why = this.#silly(no[0], real[0]); return { goals, out, list: [], ...why, reason: real.length > 1 ? several(why.reason) : why.reason } }
    // How the answer is worked out comes after everything that goes in, and is only changed when someone picks it.
    // Locking what goes in says that the rest may change.
    if (!found.lockedOut) for (const c of fair) {
      const same = caption(this.ast, this.lits, c, n, this.opts.locked || (() => false)), soft = !same && onlyPicked(c, n)
      c.works = !!(same || soft)
      if (same) { const where = place(this.source, same); c.no = { kind: 'caption', where, reason: `This is only a caption. The program uses ${snippet(where.text)} on ${onLine(where)}, and that would stay as it is.` } } else if (soft) c.no = this.#silly(soft.why, c, soft)
    }
    return { goals, out, ...found, list: [...fair.filter(c => !c.works), ...fair.filter(c => c.works)] }
  }
  #silly(why, c, more) { return { kind: 'formula', reason: says[why](nameLit(this.source, /^(power|other|floor|counter|tally|sum|product|fold|bottom|memo|split|whole|start|spot|loop)$/.test(why) ? { ...c.lit, label: '' } : c.lit), more, ([a, b]) => snippet(this.source.slice(a, b))), where: place(this.source, c.lit), silly: true, ...(/^(whole|list)$/.test(why) && { sure: true }) } }
  /** Rank every literal change that meets one of these goals. */
  solve(goals, root) {
    const list = [], seen = new Set(), today = goals.filter(g => clocked(g.num || g.lit, this.opts.now ?? 1767225600000))
    if (today.length) goals = goals.filter(g => !today.includes(g))
    for (const g of goals) {
      if (g.lit) {
        const lit = this.lits[g.lit.id]
        let c = { lit, start: lit.start, end: lit.end, text: g.key ? '' : textFor(g.text, lit), from: lit.value, to: g.text, kind: 'text', guess: g.guess, ...(g.date && { date: true, node: g.lit, cost: g.cost || 0 }) }
        if (g.key) c = spread(c, g.key, g.name, { id: lit.id, at: g.at, to: g.text }, this.lits)
        if (c) list.push(c)
        continue
      }
      if (g.leaf) {
        // Judge it by the pieces it feeds, as if each had been edited alone.
        const e = editFor(g.leaf, g.to, this.lits), c = e && { ...e, leaf: g.leaf, guess: g.guess, role: e.lit.role }, fed = c ? flat(root).filter(p => g.leaf.t === 'lit' ? allLits(p).has(g.leaf.id) : leaves(p).includes(g.leaf)) : []
        if (c) list.push({ ...c, goal: fed.find(p => fakes(c, p)) })
        continue
      }
      for (const leaf of leaves(g.num)) {
        const id = leaf.t === 'lit' ? leaf.id : leaf
        if (seen.has(id)) continue
        const x = solveLeaf(g.num, leaf, g.target, g.accept)
        if (x === null || x === leaf.v || g.whole && Number.isInteger(leaf.v) && !Number.isInteger(x)) continue
        let e = editFor(leaf, x, this.lits)
        const key = e && leaf.t === 'lit' && (g.key || keysFrom(g.num, leaf)[0])
        if (key) e = spread(e, key, String(x), { id: leaf.id, to: x }, this.lits)
        if (e) { seen.add(id); list.push({ ...e, leaf, goal: g.num }) }
      }
    }
    const locked = this.opts.locked || (() => false)
    const counted = list.length > 0 && list.every(c => c.lit.role === 'loop')
    const looped = []
    for (let i = list.length; i--;) if (list[i].lit.role === 'loop') looped.unshift(...list.splice(i, 1))
    const held = c => [c, ...(c.more || [])].filter(e => locked(e.lit)), free = list.filter(c => !held(c).length), loops = looped.filter(c => !held(c).length)
    for (const c of [...free, ...loops]) Object.assign(c, { role: c.inText ? (!c.leaf.data && /[<>{:=]/.test(c.lit.value) && c.lit.kind === 'tpl' ? 'formula' : 'data') : c.lit.role, label: c.lit.label, reach: this.#reach(c), depth: c.leaf || c.node ? depth(root, c.leaf || c.node) : 0, before: c.lit.raw })
    return { list: [...rank(free.filter(c => c.kind === 'number' || c.date)), ...free.filter(c => c.kind === 'text' && !c.date)], counted, loops, clocked: today.length > 0 && !list.length, lockedOut: list.length > free.length ? list.flatMap(held).map(c => c.lit) : null }
  }
  /** Is this number part of a method, such as the 1 that the Game of Life writes for a cell that is born? A price or a rate can
   *  be used everywhere as well, but then its trail says what every output becomes. A rule of a method changes outputs that
   *  its trail doesn't lead to, or not to what they became, or it makes most of what is shown say one and the same. Gives how many others changed, or 0 when it isn't one. */
  #method(c, key, before, after) {
    if (c.kind !== 'number' || c.inText || c.leaf?.t !== 'lit' || !c.lit.state && c.lit.role !== 'formula' || before.size < 6 || before.size > 2000) return 0
    const changed = [...before].filter(([k, v]) => k !== key && after.get(k) !== v).map(([k]) => k), others = before.size - 1
    if (changed.length < 4 || !c.lit.state && changed.length * 2 <= others) return 0
    const site = this.outputs.get(key)?.site
    if (c.lit.state && changed.length * 2 > others && [...this.outputs.values()].some(o => o.site === site && show(o.value) === String(c.to))) return changed.length
    let odd = 0, left = 60
    for (const k of changed) { if (!left--) break; const n = this.outputs.get(k)?.node; if (!n || show(replay(n, c.leaf, c.to)) !== after.get(k)) odd++ }
    return odd && (c.lit.state || odd * 2 > Math.min(changed.length, 60)) ? changed.length : 0
  }
  /** For pins.js, which looks for several numbers at once. */
  matches(out, value, was) { return this.#matches(out, value, was) }
  snapshot() { return this.#snapshot() }
  back() { return this.#back() }
  /** What was asked for, as it will be displayed. */
  #matches(out, value, was) {
    if (!out) return false
    const v = out.value
    if (typeof v === 'number') { return v === (typeof value === 'number' ? value : odd(value, v) ? NaN : typedNumber(value)) }
    if (isBig(v)) return v === typedBig(value)
    if (v === String(value)) return true
    // "$600" is fine where the program prints "$600.00", but nothing looser than that.
    if (extra(String(value), v)) return false
    const left = out.node ? textGoals(out.node, String(value)) : []
    return left.length > 0 && left.every(g => g.num && g.fair !== false && g.accept(g.num.v)) || was !== undefined && v !== was && zeros(out.node, v, String(value))
  }
  // ---- saying why not ----
  /** The same program run off to one side with labels on. Null when that isn't safe or doesn't work. */
  #labelled(source = this.source, force, clock, empty, all) {
    const o = this.opts
    if (o.verify === false || o.noExplain?.(source)) return null
    if (!force && !empty && source === this.source && this.explained !== undefined) return this.explained
    const quiet = () => 0
    const globals = ast => {
      const env = { ...(!clock && { setTimeout: quiet, setInterval: quiet, requestAnimationFrame: quiet }), ...(o.plainGlobals ? o.plainGlobals(empty, source) : {}) }
      delete env.__html
      if (!o.plainGlobals) for (const [k, v] of Object.entries(o.globals || {})) { const at = firstUse(ast, k); env[k] = at ? label(v, { kind: 'outside', at }) : v }
      return env
    }
    let p = null
    try { p = clear(o.window || globalThis, () => new Program(source, { ...o, explain: { force, globals, all }, page: undefined, reset: undefined, ran: undefined, html: undefined, console: undefined }, clock, this.#most(source))); if (!clock) p.dispose(); if (p.error instanceof TooLong) return null } catch {}
    if (!force && !empty && source === this.source) this.explained = p
    return p
  }
  /** A run with labels for xray.js, never the kept one. `force` holds checks to other answers. In it every text is an output, also one with nothing
   *  from the source in it. Null when it can't be done off to one side. */
  labelled(source = this.source, force = new Map()) { return this.#labelled(source, force, undefined, undefined, true) }
  /** Why this output can't become `value` (or can't change at all, without one). Null when the cause isn't known. */
  why(target, value) { return attempt(() => this.#why(target, value)) }
  #why(target, value, fake) {
    const p = this.#labelled(), out = this.find(target), key = out ? out.key : target, e = p?.find(key) || p && out?.late && p.#again(out)
    if (!e || out && (e.kind !== out.kind || show(e.value) !== show(out.value))) return null
    return why(this.source, e.node, value, { lits: this.lits, locked: this.opts.locked, dates: p.dates, raw: e.value, fake })
  }
  #cause(kind, target, value) {
    const because = attempt(() => this.#why(target, value, kind === 'formula'))
    return kind !== 'formula' || ['count', 'date', 'random', 'lost', 'outside', 'comparison', 'name'].includes(because?.kind) || because?.sure ? because : null
  }
  /** The same for a dragged shape: `build` finds the number to move in a program, `to` says where it should go, `lit` is the number being changed. */
  whyMove(build, to, tol, lit) { return attempt(() => this.#whyMove(build, to, tol, lit)) }
  #whyMove(build, to, tol, lit) {
    const own = build(this); if (own?.d >= LOST) return { kind: 'much', reason: MUCH }
    const p = this.#labelled(), n = p && build(p)
    if (!(n instanceof N) || typeof n.v !== 'number' || u(own) !== n.v) return null
    const target = to(n.v), goal = { num: n, target, accept: x => Math.abs(x - target) <= tol }, { list, lockedOut } = this.solve([goal], n)
    if (!list.length && lockedOut) return lockedReason(this.source, lockedOut)
    const c = lit && list.find(c => c.lit.id === lit.id)
    if (c) return this.#flip(c, q => Math.abs(u(build(q)) - target) <= tol * 1.5)
    const fake = list.length > 0 && unwritten(own) && list.every(c => fakes(c, own))
    if (fake) { const because = why(this.source, n, undefined, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal, fake }); return because && because.kind !== 'none' && because.kind !== 'unknown' ? because : { kind: 'formula', reason: 'This is worked out from a count or another value that is not written in your code, so there is no number here to drag.' } }
    if (list.length && !lit) return null
    return why(this.source, n, undefined, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal, only: lit?.id })
  }
  #flip(c, works, key, asked) {
    if (this.clock) return null // each try would have to be followed to its end as well
    const src = splice(this.source, c), a = this.#labelled(), b = a && this.#labelled(src)
    return b ? flipped(this.source, c, a, b, force => this.#labelled(src, force), q => !!q && !q.error && works(q), key, asked) : null
  }
  /** Would changing this name hurt? It must not swallow another one, or leave behind code that still uses the old one. */
  #misnamed(c, p, key, before, after) {
    const { from, to } = c.name, no = (reason, at) => ({ kind: 'name', reason, ...(at ? { where: place(this.source, at) } : {}) })
    if (taken(c.name.key, to)) return no(`There is already a “${to}” here, so this would make two into one.`)
    const same = p && before.size === after.size && [...before.keys()].every(k => after.has(k))
    if (same) { const [a, b] = [new Map(before), new Map(after)]; a.delete(key.was); b.delete(key.now); if (onlyRenamed(a, b, from, to)) return null }
    const spots = written(this, [from, to], new Set([c, ...c.more].map(e => e.lit.id))).filter(w => this.source.slice(w.start, w.end).includes(w.name))
    const w = spots.find(w => w.name === from) || p && spots[0]
    if (w) { const at = place(this.source, w); return w.name === from ? no(`“${from}” is also used by name in \`${at.text.replace(/`/g, "'").slice(0, 60)}\` (${onLine(at)}), so changing it here would break that.`, w) : no(`“${to}” already means something in \`${at.text.replace(/`/g, "'").slice(0, 60)}\` (${onLine(at)}), so using it here would change other things.`, w) }
    return !p || same ? null : no(`Changing “${from}” would also change how many things are shown.`)
  }
  rerun(source, clock) {
    this.dispose()
    return run(source, this.opts, clock, this.#most(source))
  }
  /** A try that makes a loop endless should not cost seconds: allow far more turns and calls than today's, and no more. */
  #most(source) { return source === this.source ? undefined : { loops: Math.min(this.opts.maxLoops ?? TURNS, Math.max(1e5, this.phase.ticks * 20)), calls: Math.max(1e5, this.phase.calls * 20) } }

  /**
   * Make an output read `value` by rewriting the source.
   * Returns { ok, source, program, change, choices, also, note } or { ok:false, reason }.
   */
  edit(target, value, how) {
    const out = this.find(target)
    if (out?.late && show(out.value) !== String(value)) return this.#no({ kind: 'late', reason: SAYS.late })
    return this.#remember(this.#now(target, value, how), out?.key ?? target, value)
  }
  /** What a refusal offered can be picked from the program that it came with: `edit(target, value, { pick })`. */
  #remember(r, key, value) {
    if (r.program) r.program.offers = r.ok || !r.choices?.length || r.ask ? undefined : { source: r.program.source, key, value: String(value), list: r.choices }
    return r
  }
  #now(target, value, how) {
    const g = this.#edit(target, value, how), end = this.#end(), next = x => within(end, () => g.next(x))
    let ran = false
    try {
      let s = next()
      while (!s.done) {
        const { from, source, check, back } = s.value
        let x = null
        if (check) x = check.mismatch()
        else if (back) x = this.#back()
        else if (from) try { ran = true; x = within(end, () => from.rerun(source)) } catch (e) { s = g.throw(e); continue }
        s = next(x)
      }
      return s.value
    } catch (e) {
      if (!(e instanceof TooLong)) throw e
      return { ok: false, kind: 'slow', reason: SAYS.slow, source: this.source, program: ran ? this.#back() : this }
    }
  }
  /** When an edit has to be done. It leaves a moment to put a page back as it was. */
  #end() { return Date.now() + EDIT - (this.#page() ? Math.min(this.took, 1000) : 0) }
  #page() { const { window, reset, html, console } = this.opts; return !!(window || reset || html || console || this.late) }
  /** The program as it was, after others have run. Only a page, or something still waiting, has to be started again. */
  #back() { return this.#page() ? this.rerun(this.source) : this }
  /**
   * The same edit for a program that goes on after its first run. Every run is followed to its end (or, when it has
   * none, for a fixed number of steps), and so is the plain program it is checked against. Resolves to what `edit`
   * returns, plus `settled`: whether the program came to an end. Set `signal.stopped` and dispose of `signal.now` to give up.
   */
  async editLater(target, value, how) { const r = await this.#later(target, value, how); return r.program && r.kind !== 'stopped' ? this.#remember(r, r.asked ?? this.find(target)?.key ?? target, value) : r }
  async #later(target, value, { was, out: seen, signal = {}, ...how } = {}) {
    const old = this.find(target) || seen, G = this.opts.window || globalThis
    if (old && (same(old.value, value) || show(old.value) === String(value))) return this.edit(target, value)
    // Nothing here can come later, so there is nothing to wait for.
    if (old && !old.late && !this.clock && !this.late && !this.opts.window && !this.opts.html && (was === undefined || was === show(old.value))) return { ...this.edit(target, value, how), settled: true }
    const end = this.#end()
    if (was === undefined && old) was = show(old.value)
    let steps = LIMITS.steps, base = null, last = this
    const follow = async (source, from, until, strict = true) => {
      if (last !== from) last.dispose()
      const clock = new Clock(G, { root: this.opts.root })
      const p = signal.now = last = within(end, () => from.rerun(source, clock))
      p.after = p.error ? { errors: [], steps: 0, quiet: true } : await settle(clock, { steps, until: Math.min(until, end), strict, signal })
      p.lateHtml = this.opts.html?.()
      this.opts.ran?.()
      return p
    }
    const check = async p => {
      if (this.opts.verify === false || this.opts.skipCheck?.(p.source)) return null
      const clock = new Clock(G, { heard: p.clock?.told, plain: true }); let q
      try {
        const one = this.opts.build?.page?.script, own = this.opts.window && (!this.opts.build || one) ? [...NAMES, ...spoken(this.opts.window.document)] : NAMES
        q = one ? plainRun(p.source, { ...this.opts, own }, clock) : plainRun(ownTimers(p.source, p.ast, own), this.opts, clock)
        const logs = p.logs.length, first = p.mismatch(q); if (first || p.error) return first
        const end2 = await settle(clock, { steps, until: Math.min(Date.now() + LIMITS.one, end), strict: true, signal })
        if (clock.told.astray) return 'it watches other parts of the page'
        if (end2.errors.join('\n') !== p.after.errors.join('\n')) return end2.errors.length ? 'the plain program failed later: ' + end2.errors[0] : 'only the traced program failed later: ' + p.after.errors[0]
        if (end2.steps !== p.after.steps || end2.quiet !== p.after.quiet) return 'it waits a different number of times'
        if (q.logs.length !== logs || q.logs.some((x, i) => calm(p.source, x) !== calm(p.source, p.logs[i]))) return 'what it prints later differs'
        const html = q.page(); if (html !== undefined && calm(p.source, html) !== calm(p.source, p.lateHtml)) return 'its page differs later'
        return null
      } finally { clock.stop(); q?.end() }
    }
    // An ending program is shown as it ended. One without an end starts again, on the real clock.
    const done = r => {
      if (signal.stopped) throw new Halt('stopped')
      const p = r.program; signal.now = null
      if (p.clock) { if (p.after.quiet) p.clock.release(); else r.program = p.rerun(p.source) }
      return { ...r, settled: base ? base.after.quiet : undefined }
    }
    try {
      base = await follow(this.source, this, Date.now() + LIMITS.look, false)
      if (!base.after.quiet) steps = base.after.steps
      const out = base.find(target) || old && base.#again(old, was), no = (kind, k = kind) => done({ ...base.#no({ kind: k, reason: SAYS[kind] }) })
      const moving = async () => { await base.#labelLater(steps, signal, end); const p = base.explained, e = p && old && [...p.outputs.values(), ...p.blind.values()].reverse().find(o => o.key === old.key || o.site === old.site && o.kind === old.kind), r = e && attempt(() => restless(this.source, e.node)); return r ? done(base.#no(r)) : no('moving') }
      if (!out) return base.after.quiet ? old?.late ? no(old.used ? 'used' : 'outside', 'late') : no('gone') : old && !old.el ? no('endless', 'late') : moving()
      if (was !== undefined && show(out.value) !== was) return base.after.quiet ? no('differs') : moving()
      if (this.offers && this.offers.key === (old?.key ?? target)) base.offers = { ...this.offers, key: out.key }
      const g = base.#edit(out.key, value, how), next = x => within(end, () => g.next(x))
      let s = next()
      while (!s.done) {
        const { from, source, check: p, labels, back } = s.value
        let x = null
        if (p) x = await check(p)
        else if (back) { s = next(await follow(this.source, base, Date.now() + LIMITS.one)); continue }
        else if (labels) await base.#labelLater(steps, signal, end)
        else try {
          x = await follow(source, from, Date.now() + LIMITS.one)
          if (x.after.errors.length && x.after.errors.join('\n') !== base.after.errors.join('\n')) throw new Error(x.after.errors[0])
          if (base.after.quiet && !x.after.quiet) throw new Error('It no longer ends.')
        } catch (e) { if (e instanceof Halt) throw e; s = g.throw(e); continue }
        s = next(x)
      }
      return done({ ...s.value, asked: out.key })
    } catch (e) {
      if (!(e instanceof Halt || e instanceof TooLong)) throw e
      if (e.why === 'stopped') { last.dispose(); return { ok: false, kind: 'stopped', reason: SAYS.stopped, source: this.source, program: this } }
      return { ok: false, kind: 'slow', reason: SAYS.slow, source: this.source, program: last.rerun(this.source) }
    }
  }
  /** `why`, for an output that came later. */
  async whyLater(target, value) { await this.#labelLater(LIMITS.steps); return this.why(target, value) }
  async #labelLater(steps, signal, end = Infinity) {
    if (this.explained === null || this.explained?.after) return
    const clock = new Clock(this.opts.window || globalThis, { heard: this.clock?.told })
    this.explained = undefined
    const p = within(end, () => this.#labelled(this.source, undefined, clock))
    try { if (p) p.after = await settle(clock, { steps, until: Math.min(Date.now() + LIMITS.look, end), signal }) } finally { p?.dispose(); clock.stop() }
  }
  /** Finds the edit. Asks whoever drives it to run a program (`from`, `source`), to check one, or to get labels ready. */
  *#edit(target, value, { pick } = {}) {
    const out = this.find(target)
    if (!out) return this.#no(this.why(target, value) || { kind: 'gone', reason: 'That output no longer exists.' })
    if (same(out.value, value) || show(out.value) === String(value)) return { ok: true, unchanged: true, source: this.source, program: this, choices: [], also: [], note: '' }
    const unknown = { kind: 'unknown', reason: typeof out.value === 'boolean' ? 'This is a yes/no answer, so there is no single number to change.' : "This did not come from a number or text in your code that Backwrite can find." }
    const { goals, list, reason, kind, lockedOut, silly, where } = out.node ? this.options(target, value) : { goals: [], list: [] }, mode = this.opts.choose
    // One of the choices that came with a refusal was picked (see offers.js).
    const own = pick !== undefined && this.offers?.source === this.source && this.offers.key === out.key && this.offers.value === String(value) ? this.offers.list[pick] : undefined
    // With nothing to try, there may still be a guess worth a run (see nearly.js). If not, say why.
    if (!list.length && !own) {
      const ran = { n: 0 }, found = !lockedOut && !silly && mode === undefined && !/^(date|number)$/.test(kind) && (yield* this.#guess(out, value, goals, [], ran))
      if (found) return found
      const near = out.node && !lockedOut && !reason && !out.blind && (yield* this.#nearest(out, value, ran))
      let back = ran.n ? yield { back: true } : this
      yield { labels: true }
      const seen = !out.node ? this.why(target, value) || unknown : lockedOut ? lockedReason(this.source, lockedOut) : (!silly || unwritten(out.node)) && this.#cause(kind, target, value) || (reason ? { reason, kind, ...(where && { where }) } : out.blind ? unknown : { kind: 'none', reason: near || NONE })
      const because = near && seen.unsure ? { kind: 'none', reason: near } : seen
      const { reads, ...no } = /^(several|none|unknown)$/.test(because.kind) && !because.sure && this.#home(out, value, ran) || because
      const choices = lockedOut ? [] : reads === undefined ? offers(out.value, value, ran.home ? [ran.home] : []) : yield* this.#reading(out, reads)
      if (reads !== undefined) back = yield { back: true }
      return { ...this.#no(no), ...(choices.length && { choices }), program: back }
    }
    if (!own && mode === 'ask' && pick === undefined && (list.length > 1 || list[0].works)) return { ok: false, ask: true, reason: list.length > 1 ? 'More than one change would work. Pick one.' : list[0].no.kind === 'caption' || list[0].lit.role === 'loop' ? `${list[0].no.reason} Pick it if that is what you mean.` : 'Only a number inside a formula could do this. Pick it if that is what you mean.', choices: list, source: this.source, program: this }
    const goal = own?.reads ?? value, tries = own ? [own] : pick !== undefined ? [list[pick]].filter(Boolean) : typeof mode === 'function' ? [mode(list)].filter(Boolean) : list.filter((c, i) => !c.works && list.findIndex(o => o.start === c.start && o.text === c.text) === i).slice(0, 8)
    // Changes that only a person may pick are tried too, but only to know that they would do it before saying so.
    const only = pick !== undefined || typeof mode === 'function' ? [] : list.filter(c => c.works).slice(0, 3)
    tries.push(...only)
    const before = this.#snapshot(), tried = [], ran = { n: 0 }
    const does = []
    let why = '', because = null, fails = null, broke = null, soft = null
    // A change that works but makes another output go away is kept aside while others of about the same rank are tried: one
    // that loses nothing is better. Only when that costs no time worth mentioning.
    let kept = null, moved = false, slowed = false
    const until = Date.now() + 2500, near = c => o => o !== c && (o.score === undefined ? c.score === undefined : Math.abs(o.score - c.score) < 1)
    for (const c of tries) {
      if (kept) { if (Date.now() > kept.until || late() || only.includes(c)) break; if (!near(kept.c)(c)) continue; moved = true }
      if (past(until) || late()) { const back = yield { back: true }; return { ...this.#no({ kind: 'slow', reason: SAYS.slow }), program: back } }
      let edit = c, p, ok = false, key = out.key
      for (let round = 0; round < 4 && edit && (!round || !past(until)); round++) {
        const source = splice(round ? p.source : this.source, edit)
        try { p = yield { from: round ? p : this, source } } catch (e) { if (!round) tried.push({ c, error: String(e?.message ?? e) }); break }
        if (!round) tried.push(this.#seen(c, p, out))
        if (p.error instanceof TooLong) { slowed = true; break }
        if (p.error) { broke ||= { c, p }; if (!this.error) fails ||= failed(this.source, c, p.error); break }
        const now = p.find(out.key)
        if (own?.reads !== undefined) { ok = !!now && show(now.value) === goal; break }
        if (this.#matches(now, goal, out.value)) { ok = true; break }
        // Sorted by the value that changed: what was asked for is on the page, in a different place.
        // Not something that was there before: "1" is on an axis from 0 to 9 anyway, and also on one from -1.
        const reads = q => [...q.outputs.values()].filter(o => o.site === out.site && o.kind === out.kind && o.key !== key && o.node && this.#matches(o, value))
        const there = reads(p), elsewhere = there.length > reads(this).length && there.find(o => allLits(o.node).has(c.lit.id))
        if (elsewhere) { ok = true; key = elsewhere.key; break }
        // A maximum, a branch or a loop moved. Solve again on what really happened.
        edit = now?.node && c.leaf?.t === 'lit' && c.lit.role !== 'loop' ? p.options(out.key, value).list.find(o => o.lit.id === c.lit.id) : null
      }
      if (!ok) { if (c.name) because ||= this.#misnamed(c, null); continue }
      if (only.includes(c)) { soft ||= c; does.push(c); continue }
      const bad = yield { check: p }
      if (bad) { why = 'Refused: tracing this program changes how it behaves (' + bad + ').'; continue }
      const lit = p.lits[c.lit.id], after = p.#snapshot(), no = c.name && this.#misnamed(c, p, { was: out.key, now: key }, before, after)
      if (no) { because ||= no; continue }
      const wide = !own && pick === undefined && typeof mode !== 'function' && this.#method(c, out.key, before, after)
      if (wide) { c.works = true; c.no = { kind: 'formula', where: place(this.source, c.lit), sure: true, reason: `Changing ${nameLit(this.source, c.lit)} to ${c.text} would do that, but it is part of how the answers are worked out: ${wide} of the ${before.size - 1} other things shown would change with it.` }; soft ||= c; does.push(c); continue }
      const { also, note: rest } = compare(before, after, out.key, key), loses = also.some(a => a.to === undefined), says = show(p.find(key).value)
      // "5.0" typed where the program writes 5: the same number, but not what was typed.
      const note = [own || typeof value !== 'string' || typeof p.find(key).value !== 'string' || says === value ? '' : `The program writes this as “${says.trim()}”.`, rest].filter(Boolean).join(' ')
      if (kept && loses) continue
      const close = list.filter(o => o !== c && o.score !== undefined && c.score !== undefined && Math.abs(o.score - c.score) < 0.5).length > 0
      const r = { ok: true, source: p.source, program: p, change: { id: c.lit.id, label: c.label, start: lit.start, end: lit.end, before: c.before, after: lit.raw, ...(c.more?.length ? { more: c.more.map(e => { const l = p.lits[e.lit.id]; return { id: l.id, label: l.label, start: l.start, end: l.end, before: e.before, after: l.raw } }) } : {}) }, ...(own ? { choices: [], chosen: -1, ...(own.reads !== undefined && { reads: own.reads }) } : { choices: list, chosen: list.indexOf(c) }), close, also, note, key, moved: key !== out.key }
      if (!loses || this.took > 100 || !tries.slice(tries.indexOf(c) + 1).some(o => near(c)(o) && !only.includes(o))) return r
      kept = { c, r, until: Math.min(until, Date.now() + 500) }
    }
    // Nothing better: the first one after all. It has been checked, but others have run since.
    if (kept) return moved ? { ...kept.r, program: yield { from: this, source: kept.r.source } } : kept.r
    if (soft && !why && !because) {
      // Something that a person would do comes first, also when it takes a guess to find it.
      for (const aside of mode !== undefined ? [] : [...(tries.length > only.length ? [false] : []), ...(soft.no.kind !== 'caption' ? [true] : [])]) { const found = yield* this.#guess(out, value, goals, list, Object.assign(ran, { aside })); if (found) return found }
      const back = yield { back: true }
      yield { labels: true }
      const { silly, sure, ...no } = soft.no, reason = does.length > 1 ? several(no.reason) : no.reason, choices = does.filter(neat)
      return { ...this.#no(!sure && soft.no.kind !== 'caption' && this.#cause('formula', target, value) || { ...no, reason, ...(choices.length && { choices }) }), program: back }
    }
    const found = !why && !because && mode === undefined && pick === undefined && (yield* this.#guess(out, value, goals, list, ran))
    if (found) return found
    // The answer is known; a better reason may take a moment, but not more.
    const slow = late() || slowed, soon = Math.min(until, Date.now() + 1500)
    // With another start, every check in a loop is asked about something else: no single one is to blame.
    for (const c of why || because ? [] : tries.slice(0, 3).filter(c => c.lit.role !== 'loop')) if (Date.now() < soon && (because = within(soon, () => attempt(() => this.#flip(c, q => this.#matches(q.find(out.key), value), out.key, value))))) break
    const back = yield { back: true }
    // The page saved its own copy, and reads that instead of the code.
    if (!because && !why && !slow && this.opts.held?.()) for (const c of tries.slice(0, 3)) if (attempt(() => this.#matches(this.#labelled(splice(this.source, c), undefined, undefined, true)?.find(out.key), value))) { because = { kind: 'saved', where: place(this.source, c), reason: `Changing ${nameLit(this.source, c.lit)} would do that, but this page has saved a copy of it, and shows what it saved instead of what the code says.` }; break }
    if (!because && !why && broke && !tries.every(c => c.guess)) because = { kind: 'moved', where: place(this.source, broke.c), reason: `Changing ${nameLit(this.source, broke.c.lit)} to ${broke.c.text} makes the program fail: “${broke.p.error.message}”.` }
    // No one change explained every piece, so say that and not that one of the guesses failed.
    if (!because && !why && tries.every(c => c.guess)) because = this.#home(out, value, ran) || (w => w?.unsure ? null : w)(this.why(target, value))
    if (!because && !why) { const w = this.why(target, value); because = w?.sure ? w : fails }
    const close = own || why ? [] : offers(out.value, value, tried)
    if (because) return { ok: false, ...(close.length && { choices: close }), ...because, source: this.source, program: back }
    if (!why && slow) return { ok: false, kind: 'slow', reason: SAYS.slow, source: this.source, program: back }
    return { ok: false, kind: why ? 'unsafe' : 'moved', reason: why || attempt(() => whyNot(out.node, out.value, value, tried, l => nameLit(this.source, l))) || 'Changing the code to do that would also move something this output depends on, so it cannot reach that value.', ...(close.length && { choices: close }), source: this.source, program: back }
  }
  /** Changes that the trail doesn't lead to. Each is only a guess: it counts when the whole output then reads exactly as asked, and nothing else is lost. */
  *#guess(out, value, goals, list, ran) {
    const old = String(out.value), text = String(value), before = this.#snapshot(), locked = this.opts.locked || (() => false), until = Date.now() + 1200, done = new Set(list.map(c => c.start + ':' + c.text))
    if (out.late && !this.clock || old === text || old.length > 5000 || this.took > 250) return null
    // A guess has to be something a person would do, as well as right (see honest.js).
    const honest = c => { try { return !never(c, out.node) && !onlyPicked(c, out.node) && !caption(this.ast, this.lits, c, out.node, locked) } catch { return false } }
    const change = (lit, to) => ({ lit, start: lit.start, end: lit.end, text: textFor(to, lit), from: lit.value, to, kind: 'text' })
    // A program that is slow to run gets fewer guesses, or none.
    let cost = this.took
    const run = function* (c, home) {
      if (Date.now() + cost > until || late()) return null
      const t = Date.now(); ran.n++
      try { const p = yield { from: this, source: splice(this.source, c) }; if (home) ran.home ||= this.#seen(c, p, out); return p.error ? null : p } catch { return null } finally { cost = Math.max(cost, Date.now() - t) }
    }.bind(this)
    const attemptOne = function* (c, home) {
      const key = c.start + ':' + c.text; if (done.has(key) || locked(c.lit)) return null
      done.add(key)
      const p = yield* run(c, home), now = p?.find(out.key); if (!now || show(now.value) !== text) return null
      const after = p.#snapshot(); if (!intact(before, after) || (yield { check: p })) return null
      const lit = p.lits[c.lit.id], { also, note } = compare(before, after, out.key)
      c = { ...c, label: c.lit.label, role: c.lit.role, before: c.lit.raw }
      return { ok: true, source: p.source, program: p, change: { id: c.lit.id, label: c.label, start: lit.start, end: lit.end, before: c.before, after: lit.raw }, choices: [c, ...list], chosen: 0, close: false, also, note, key: out.key, moved: false }
    }.bind(this)
    if (ran.aside) {
      // What feeds the edited number has been tried. What feeds the numbers beside it in the same text has not.
      const lits = typeof out.value === 'string' && old.length <= 200 ? [...new Map(leaves(out.node).filter(l => l.t === 'lit').map(leaf => [leaf.id, { kind: 'number', leaf, lit: this.lits[leaf.id], from: leaf.v, role: this.lits[leaf.id].role }])).values()].filter(c => chosen(c) && Math.abs(c.from) > 1 && !c.lit.works && !c.lit.soft) : []
      for (const c of lits.sort((a, b) => Math.abs(b.from) - Math.abs(a.from)).slice(0, 3)) {
        const h = aside(c.from, old, text); let s = h.next()
        while (!s.done && Date.now() < until) { const p = yield* run(editFor(c.leaf, s.value, this.lits)); s = h.next(p?.find(out.key)?.value) }
        if (s.done && s.value !== null) { const r = yield* attemptOne(editFor(c.leaf, s.value, this.lits)); if (r) return r }
      }
      return null
    }
    // A text that is shown just as it is written has been judged by the trail already (see touching.js).
    const inPlace = new Set(out.node ? flat(out.node).filter(p => p.t === 'lit').map(p => p.id) : [])
    if (typeof out.value === 'string') {
      for (const [l, to] of homes(this.lits.filter(l => !inPlace.has(l.id)), old, text)) { const r = yield* attemptOne(change(l, to), true); if (r) return r }
      const more = out.node && attempt(() => { const goals = follow(out.node, text, textGoals); return this.solve(goals, out.node).list.filter(c => !c.more?.length && !fakes(c, c.goal) && honest(c)) }) || []
      for (const c of more.slice(0, 5)) { const r = yield* attemptOne(c); if (r) return r }
    }
    const read = reader(old, text), want = read(text)
    // Not only the ones with an answer on today's trail: any number that feeds this one.
    const feeds = [...new Set(goals.map(g => g.num).filter(Boolean))].slice(0, 2).flatMap(num => leaves(num).filter(l => l.t === 'lit').map(leaf => { const lit = this.lits[leaf.id]; return { kind: 'number', leaf, lit, from: leaf.v, role: lit.role, num } }))
    if (Number.isFinite(want) && Number.isFinite(read(old))) for (const c of feeds.filter((c, i) => chosen(c) && !fakes(c, c.num) && honest(c) && feeds.findIndex(o => o.lit === c.lit) === i).slice(0, 4)) {
      const h = hunt(c.from, read(old), want); let s = h.next()
      while (!s.done && Date.now() < until) { const p = yield* run(editFor(c.leaf, s.value, this.lits)), now = p?.find(out.key); s = h.next(now ? read(now.value) : NaN) }
      if (s.done && s.value !== null) { const r = yield* attemptOne(editFor(c.leaf, s.value, this.lits)); if (r) return r }
    }
    if (Number.isFinite(want) && Number.isFinite(read(old))) for (const lit of numerals(this.lits).filter(l => !locked(l) && !inPlace.has(l.id)).slice(0, 3)) {
      const h = numeral(lit.value, read(old), want); let s = h.next()
      while (!s.done && Date.now() < until) { const now = (yield* run(change(lit, s.value)))?.find(out.key); s = h.next(now ? read(now.value) : NaN) }
      if (s.done && s.value !== null) { const r = yield* attemptOne(change(lit, s.value)); if (r) return r }
    }
    if (typeof out.value === 'string') for (const { lit, probe, solve } of letters(this.lits, old, text)) {
      if (locked(lit)) continue
      const p = yield* run(change(lit, probe)), to = solve(p?.find(out.key)?.value), r = to && (yield* attemptOne(change(lit, to)))
      if (r) return r
    }
    return null
  }
  /** Changes that make this output read `reads`, each of them tried. */
  *#reading(out, reads) {
    const found = [], until = Date.now() + 1200
    for (const c of attempt(() => this.options(out.key, reads).list.filter(c => !c.works)) || []) {
      if (found.length === 2 || Date.now() > until || late()) break
      try { const p = yield { from: this, source: splice(this.source, c) }; if (!p.error && show(p.find(out.key)?.value) === reads) found.push({ ...c, reads }) } catch {}
    }
    return found
  }
  /** Nothing makes this number exactly, but something may come very close. Then say how close. */
  *#nearest(out, value, ran) {
    const n = out.node, t = typeof out.value === 'number' ? typeof value === 'number' ? value : typedNumber(value) : NaN
    if (!n || !Number.isFinite(t)) return null
    for (const e of [1e-12, 1e-9, 1e-7]) {
      const c = attempt(() => this.solve([{ num: n, target: t, accept: x => Math.abs(x - t) <= e * Math.max(1, Math.abs(t)) }], n).list[0]); if (!c) continue
      let says; try { ran.n++; const p = yield { from: this, source: splice(this.source, c) }; if (!p.error) says = p.find(out.key)?.value } catch {}
      return typeof says === 'number' && says !== out.value && Math.abs(says - t) <= 1e-6 * Math.max(1, Math.abs(t)) ? whyNot(n, out.value, t, [{ c, says }], l => nameLit(this.source, l)) : null
    }
    return null
  }
  /** The same words are written in the code, but changing them there showed something else. */
  #home(out, value, { home }) {
    const reason = home && String(home.says) !== String(out.value) && attempt(() => whyNot(out.node, out.value, value, [home], l => nameLit(this.source, l)))
    return reason ? { kind: 'moved', reason } : null
  }
  /** What a try showed, for `whyNot`. */
  #seen(c, p, out) { return { c, turns: p.phase.ticks !== this.phase.ticks, count: p.outputs.size !== this.outputs.size, ...(p.error ? { error: String(p.error.message) } : { says: p.find(out.key)?.value }) } }
  #no({ unsure, reads, ...because }) { return { ok: false, ...because, source: this.source, program: this } }
  /** What every output reads. `there` maps those that are on show now, and not only after a click, to their kind. */
  #snapshot() {
    const m = new Map([...this.outputs].map(([k, o]) => [k, show(o.value)]))
    m.there = new Map([...this.outputs].filter(([, o]) => (!o.late || this.clock && this.after?.quiet) && o.el?.isConnected !== false).map(([k, o]) => [k, o.kind]))
    return m
  }
}

/** The change that would do it, and what the program says to it. */
const failed = (source, c, e) => c.kind === 'number' && !c.more?.length && !/^Stopped/.test(e.message) ? { kind: 'moved', where: place(source, c.lit), reason: `Changing ${nameLit(source, c.lit)} to ${String(c.text).slice(0, 40)} would do it, but then the program stops: ${String(e.message).replace(/\.$/, '').slice(0, 120)}.` } : null

/** The same reason when there are other changes like it. */
const several = reason => reason.replace('The only change Backwrite found for this is to', 'That would take a change to')

/** Failing to find a reason must never turn a refusal into a crash. */
/** `x ** 2.1634376997` does it, but nobody would pick that from a list. */
const neat = c => String(c.to).replace(/\D/g, '').length <= 8
const NONE = 'Backwrite found no single number or text in your code that makes this say that.'
const attempt = f => { try { return f() } catch { return null } }
const MUCH = 'This number takes more steps to work out than Backwrite can follow, such as a very long sum, so it can\'t find what to change.'

/** Where the code first uses a name that was handed to it from outside. */
function firstUse(ast, name) {
  let at = null
  ;(function walk(n) {
    if (n.type === 'Identifier' && n.name === name && (!at || n.start < at.start)) at = { start: n.start, end: n.end }
    for (const k in n) { if (k === 'property' && !n.computed || k === 'key' && !n.computed && !n.shorthand) continue; const v = n[k]; for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === 'string') walk(c) }
  })(ast)
  return at
}

/** Run a program and remember where its output came from. */
export function run(source, opts = {}, clock, most) {
  const p = new Program(source, opts, clock, most)
  p.syncLogs = p.logs.slice()
  return p
}
export { splice as applyEdit, editFor, u }
