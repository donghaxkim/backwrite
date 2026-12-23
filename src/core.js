import { compile } from './compile.js'
import { createRuntime, deep, N, u } from './runtime.js'
import { leaves, allLits, solveLeaf, textGoals, human, moves, depth, unwritten } from './solve.js'
import { rank } from './choose.js'
import { keysFrom, onlyRenamed, taken, together, writeName, written } from './names.js'
import { addLabels, flipped, label, lockedReason, onlyLabels, place, why } from './explain.js'

const same = (a, b) => Object.is(a, b) || a === b
const show = v => typeof v === 'string' ? v : typeof v === 'object' && v !== null ? safeJson(v) : String(v)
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

// ---- writing literals back ----
function writeNumber(x, lit) {
  let s = String(x)
  if (/e/.test(s) && !/e/i.test(lit.raw)) s = x.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20, maximumSignificantDigits: 17 }).replace(/^(-?)0?\./, '$10.')
  if (Number(s) !== x) s = String(x)
  if (/^-?0x/i.test(lit.raw) && Number.isInteger(x)) s = (x < 0 ? '-' : '') + '0x' + Math.abs(x).toString(16)
  else if (lit.raw.includes('_')) s = s.replace(/^(-?\d+)/, m => m.replace(/\B(?=(\d{3})+$)/g, '_'))
  return x < 0 && lit.tight ? `(${s})` : s
}
function writeText(text, lit) {
  if (lit.kind === 'tpl') return text.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
  const q = lit.raw[0]
  return q + text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').replaceAll(q, '\\' + q) + q
}
const splice = (src, e) => e.more?.length ? [e, ...e.more].sort((a, b) => b.start - a.start).reduce((s, x) => s.slice(0, x.start) + x.text + s.slice(x.end), src) : src.slice(0, e.start) + e.text + src.slice(e.end)
const textFor = (text, lit) => lit.kind === 'key' ? writeName(text, lit, t => writeText(t, { ...lit, raw: /^["']/.test(lit.raw) ? lit.raw : '"' }))
  : lit.kind !== 'tpl' && lit.raw.slice(1, -1) === lit.value && !/[\\\n\r"'`]/.test(text) ? lit.raw[0] + text + lit.raw[0] : writeText(text, lit)

/** A change to something that is also a name: every place that spells the same name changes with it. Null when that can't be done. */
function spread(e, key, text, first, lits) {
  const all = together(key, text, first, lits)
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
    return { lit, start: lit.start, end: lit.end, text: writeNumber(x, lit), from: leaf.v, to: x, kind: 'number' }
  }
  const goal = textGoals(leaf.str, leaf.str.v.replace(/[-+]?(\d[\d.]*|\.\d+)(e[-+]?\d+)?/i, () => String(x)))[0]
  if (!goal || !goal.lit) return null
  const lit = lits[goal.lit.id], e = { lit, start: lit.start, end: lit.end, text: writeText(goal.text, lit), from: leaf.v, to: x, kind: 'number', inText: true }
  return goal.key ? spread(e, goal.key, goal.name, { id: lit.id, at: goal.at, to: goal.text }, lits) : e
}

// ---- running ----
function execute(source, code, names, values, rt) {
  // In a function of its own, so the program may reuse a name that the page also provides.
  const f = new Function(...(rt ? ['__t'] : []), ...names, 'return (function () {' + code + '\n}).call(this)')
  return f.call(undefined, ...(rt ? [rt] : []), ...values)
}

/** Run the untouched program, to check that tracing changed nothing. */
function plainRun(source, opts) {
  const env = opts.plainGlobals ? opts.plainGlobals() : { ...(opts.globals || {}) }
  const logs = []
  let seed = 0x2f6e2b1
  const now = opts.now ?? 1767225600000
  const math = Object.create(Math, { random: { value: () => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296 } } })
  for (const k of Object.getOwnPropertyNames(Math)) if (k !== 'random') Object.defineProperty(math, k, { value: Math[k] })
  const D = new Proxy(Date, { construct: (T, a) => a.length ? new T(...a) : new T(now), get: (T, k) => k === 'now' ? () => now : Reflect.get(T, k) })
  const con = new Proxy(console, { get: (c, k) => ['log', 'info', 'warn', 'error', 'debug'].includes(k) ? (...a) => { logs.push(...a.map(show)) } : c[k] })
  const quiet = () => 0
  const all = { console: con, Math: math, Date: D, setTimeout: quiet, setInterval: quiet, requestAnimationFrame: quiet, ...env }
  delete all.__html
  let value, error = null
  // The page is shared, so start-up handlers are collected here and other listeners are left out.
  const G = opts.window, ready = [], listen = (type, f) => { if (/^(DOMContentLoaded|load|pageshow)$/.test(type)) ready.push([type, f]) }
  const own = G && Object.getOwnPropertyDescriptor(G, 'addEventListener'), onload = G?.onload
  if (G) { G.addEventListener = listen; G.onload = null; if (env.document) env.document.addEventListener = listen }
  try {
    value = execute(source, source.replace(/^#!/, '//'), Object.keys(all), Object.values(all))
    if (G) {
      if (typeof G.onload === 'function') ready.push(['onload', G.onload])
      ready.sort((a, b) => (a[0] !== 'DOMContentLoaded') - (b[0] !== 'DOMContentLoaded'))
      for (const [type, f] of ready) { const e = new G.Event(type === 'onload' ? 'load' : type); if (typeof f === 'function') f.call(G, e); else f?.handleEvent?.(e) }
    }
  } catch (e) { error = e } finally { if (G) { if (own) Object.defineProperty(G, 'addEventListener', own); else delete G.addEventListener; G.onload = onload } }
  return { value: show(value), logs, error: error && String(error.message), html: env.__html?.() }
}

export class Program {
  constructor(source, opts) {
    this.source = source; this.opts = opts; this.error = null; this.logs = []
    const x = opts.explain, c = compile(source, !!x)
    this.lits = c.lits; this.code = c.code; this.ast = c.ast
    opts.reset?.()
    const env = x ? x.globals(c.ast) : opts.globals || {}
    const r = createRuntime(c.lits, { carries: x && (n => n instanceof N && !onlyLabels(n)), source, sites: c.sites, maxLoops: opts.maxLoops, now: opts.now, window: opts.window, onLog: (k, a) => { this.logs.push(...a.map(show)); if (opts.console) (opts.console[k] || opts.console.log)(...a) } })
    this.outputs = r.outputs; this.blind = r.blind; this.dispose = r.dispose
    if (x) Object.assign(this, addLabels(r, { sites: c.sites, marks: c.marks, force: x.force }))
    const G = opts.window, onload = G?.onload
    try {
      if (G) G.onload = null
      const v = execute(source, c.code, Object.keys(env), Object.values(env), r.rt)
      r.start(G?.onload)
      this.traced = v
      this.value = deep(v)
      this.#returned(v, 'return', r.record)
    } catch (e) { this.error = e } finally { if (G) G.onload = onload }
    this.syncHtml = opts.html?.()
  }
  #returned(v, path, record, depth = 0) {
    if (v instanceof N) { this.outputs.set(path, { key: path, kind: 'return', node: v, get value() { return v.v } }); return }
    if (depth < 6 && v && typeof v === 'object' && (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype)) for (const k of Object.keys(v)) this.#returned(v[k], path + '.' + k, record, depth + 1)
  }
  /** Outputs of console.log, in order. */
  get logged() { return [...this.outputs.values()].filter(o => o.kind === 'log') }

  /** Compare with the untouched program. Returns null when they agree. */
  mismatch() {
    if (this.opts.verify === false || this.opts.skipCheck?.(this.source)) return null
    const p = plainRun(this.source, this.opts)
    const err = this.error && String(this.error.message)
    if (!!p.error !== !!err) return p.error ? 'the plain program failed: ' + p.error : 'only the traced program failed: ' + err
    if (p.error) return null
    if (p.value !== show(this.value)) return `it returns ${p.value.slice(0, 60)}`
    if (p.logs.length !== this.syncLogs.length || p.logs.some((x, i) => x !== this.syncLogs[i])) return 'its printed output differs'
    if (p.html !== undefined && p.html !== this.syncHtml) return 'its page differs'
    return null
  }
  find(target) {
    if (typeof target === 'string') return this.outputs.get(target) || this.blind.get(target)
    if (typeof target === 'number') return this.logged[target]
    return target && this.find(target.key)
  }
  /** How many outputs really move if this number changes. */
  #reach(c) {
    const id = c.lit.id, outs = [...this.outputs.values()].filter(o => o.node)
    if (c.leaf && c.leaf.t === 'lit' && outs.length <= 400) return outs.filter(o => moves(o.node, c.leaf, c.to)).length
    if (!this.reach) { this.reach = new Map(); for (const o of this.outputs.values()) if (o.node) for (const i of allLits(o.node)) this.reach.set(i, (this.reach.get(i) || 0) + 1) }
    return this.reach.get(id) || 1
  }
  /** Every way this output could become `value`, best first. */
  options(target, value) {
    const out = this.find(target)
    if (!out || !out.node) return { goals: [], list: [], out }
    const n = out.node
    let goals
    if (typeof n.v === 'number') {
      const t = typeof value === 'number' ? value : human(value)
      if (Number.isNaN(t)) return { goals: [], list: [], out, reason: 'This output is a number, so it needs a number.', kind: 'number' }
      goals = [{ num: n, target: t, accept: x => x === t }, { num: n, target: t, accept: x => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)), loose: true }]
    } else goals = textGoals(n, String(value))
    const found = this.solve(goals, n)
    if (found.counted) return { goals, out, list: [], reason: 'This number comes from a counting loop, so there is no single value to change.', kind: 'formula' }
    // A count or a date feeds this and nothing else could change: rewriting the formula would only fake it.
    if (found.list.length && found.list.every(c => c.kind === 'number' && (c.role === 'formula' || c.role === 'seed')) && goals.some(g => g.num && unwritten(g.num)))
      return { goals, out, list: [], reason: 'This is worked out from a count or another value that is not written in your code. Only the formula could change, and that would make it wrong.', kind: 'formula' }
    return { goals, out, ...found }
  }
  /** Rank every literal change that meets one of these goals. */
  solve(goals, root) {
    const list = [], seen = new Set()
    for (const g of goals) {
      if (g.lit) {
        const lit = this.lits[g.lit.id]
        let c = { lit, start: lit.start, end: lit.end, text: g.key ? '' : textFor(g.text, lit), from: lit.value, to: g.text, kind: 'text' }
        if (g.key) c = spread(c, g.key, g.name, { id: lit.id, at: g.at, to: g.text }, this.lits)
        if (c) list.push(c)
        continue
      }
      for (const leaf of leaves(g.num)) {
        const id = leaf.t === 'lit' ? leaf.id : leaf
        if (seen.has(id)) continue
        const x = solveLeaf(g.num, leaf, g.target, g.accept)
        if (x === null || x === leaf.v) continue
        let e = editFor(leaf, x, this.lits)
        const key = e && leaf.t === 'lit' && (g.key || keysFrom(g.num, leaf)[0])
        if (key) e = spread(e, key, String(x), { id: leaf.id, to: x }, this.lits)
        if (e) { seen.add(id); list.push({ ...e, leaf }) }
      }
    }
    const locked = this.opts.locked || (() => false)
    const counted = list.length > 0 && list.every(c => c.lit.role === 'loop')
    for (let i = list.length; i--;) if (list[i].lit.role === 'loop') list.splice(i, 1)
    const held = c => [c, ...(c.more || [])].filter(e => locked(e.lit)), free = list.filter(c => !held(c).length)
    for (const c of free) Object.assign(c, { role: c.inText ? (/[<>{:=]/.test(c.lit.value) && c.lit.kind === 'tpl' ? 'formula' : 'data') : c.lit.role, label: c.lit.label, reach: this.#reach(c), depth: c.leaf ? depth(root, c.leaf) : 0, before: c.lit.raw })
    return { list: [...rank(free.filter(c => c.kind === 'number')), ...free.filter(c => c.kind === 'text')], counted, lockedOut: list.length > free.length ? list.flatMap(held).map(c => c.lit) : null }
  }
  /** What was asked for, as it will be displayed. */
  #matches(out, value) {
    if (!out) return false
    const v = out.value
    if (typeof v === 'number') { const t = typeof value === 'number' ? value : human(value); return Math.abs(v - t) <= 1e-12 * Math.max(1, Math.abs(t)) }
    if (v === String(value)) return true
    // "$600" is fine where the program prints "$600.00", but nothing looser than that.
    const left = out.node ? textGoals(out.node, String(value)) : []
    return left.length > 0 && left.every(g => g.num && g.accept(g.num.v))
  }
  // ---- saying why not ----
  /** The same program run off to one side with labels on. Null when that isn't safe or doesn't work. */
  #labelled(source = this.source, force) {
    const o = this.opts
    if (o.verify === false || o.noExplain?.(source)) return null
    if (!force && source === this.source && this.explained !== undefined) return this.explained
    const quiet = () => 0
    const globals = ast => {
      const env = { setTimeout: quiet, setInterval: quiet, requestAnimationFrame: quiet, ...(o.plainGlobals ? o.plainGlobals() : {}) }
      delete env.__html
      if (!o.plainGlobals) for (const [k, v] of Object.entries(o.globals || {})) { const at = firstUse(ast, k); env[k] = at ? label(v, { kind: 'outside', at }) : v }
      return env
    }
    let p = null
    try { p = new Program(source, { ...o, explain: { force, globals }, reset: undefined, html: undefined, console: undefined }); p.dispose() } catch {}
    if (!force && source === this.source) this.explained = p
    return p
  }
  /** Why this output can't become `value` (or can't change at all, without one). Null when the cause isn't known. */
  why(target, value) { return attempt(() => this.#why(target, value)) }
  #why(target, value) {
    const p = this.#labelled(), out = this.find(target), key = out ? out.key : target, e = p?.find(key)
    if (!e || out && (e.kind !== out.kind || show(e.value) !== show(out.value))) return null
    return why(this.source, e.node, value, { lits: this.lits, locked: this.opts.locked, dates: p.dates, raw: e.value })
  }
  #cause(kind, target, value) {
    const because = this.why(target, value)
    return kind !== 'formula' || ['count', 'date', 'random', 'lost', 'outside', 'comparison'].includes(because?.kind) ? because : null
  }
  /** The same for a dragged shape: `build` finds the number to move in a program, `to` says where it should go, `lit` is the number being changed. */
  whyMove(build, to, tol, lit) { return attempt(() => this.#whyMove(build, to, tol, lit)) }
  #whyMove(build, to, tol, lit) {
    const p = this.#labelled(), n = p && build(p), own = build(this)
    if (!(n instanceof N) || typeof n.v !== 'number' || u(own) !== n.v) return null
    const target = to(n.v), goal = { num: n, target, accept: x => Math.abs(x - target) <= tol }, { list, lockedOut } = this.solve([goal], n)
    if (!list.length && lockedOut) return lockedReason(this.source, lockedOut)
    const c = lit && list.find(c => c.lit.id === lit.id)
    if (c) return this.#flip(c, q => Math.abs(u(build(q)) - target) <= tol * 1.5)
    const fake = list.length > 0 && list.every(c => c.role === 'formula' || c.role === 'seed') && unwritten(own)
    if (fake) { const because = why(this.source, n, undefined, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal }); return because && because.kind !== 'none' && because.kind !== 'unknown' ? because : { kind: 'formula', reason: 'This is worked out from a count or another value that is not written in your code, so there is no number here to drag.' } }
    if (list.length && !lit) return null
    return why(this.source, n, undefined, { lits: this.lits, locked: this.opts.locked, dates: p.dates, goal, only: lit?.id })
  }
  #flip(c, works) {
    const src = splice(this.source, c), a = this.#labelled(), b = a && this.#labelled(src)
    return b ? flipped(this.source, c.lit, a, b, force => this.#labelled(src, force), q => !!q && !q.error && works(q)) : null
  }
  /** Would changing this name hurt? It must not swallow another one, or leave behind code that still uses the old one. */
  #misnamed(c, p, key, before, after) {
    const { from, to } = c.name, no = (reason, at) => ({ kind: 'name', reason, ...(at ? { where: place(this.source, at) } : {}) })
    if (taken(c.name.key, to)) return no(`There is already a “${to}” here, so this would make two into one.`)
    const same = p && before.size === after.size && [...before.keys()].every(k => after.has(k))
    if (same) { const [a, b] = [new Map(before), new Map(after)]; a.delete(key.was); b.delete(key.now); if (onlyRenamed(a, b, from, to)) return null }
    const spots = written(this, [from, to], new Set([c, ...c.more].map(e => e.lit.id))).filter(w => this.source.slice(w.start, w.end).includes(w.name))
    const w = spots.find(w => w.name === from) || p && spots[0]
    if (w) { const at = place(this.source, w); return w.name === from ? no(`“${from}” is also used by name in \`${at.text.replace(/`/g, "'").slice(0, 60)}\` (line ${at.line}), so changing it here would break that.`, w) : no(`“${to}” already means something in \`${at.text.replace(/`/g, "'").slice(0, 60)}\` (line ${at.line}), so using it here would change other things.`, w) }
    return !p || same ? null : no(`Changing “${from}” would also change how many things are shown.`)
  }
  rerun(source) { this.dispose(); return run(source, this.opts) }

  /**
   * Make an output read `value` by rewriting the source.
   * Returns { ok, source, program, change, choices, also } or { ok:false, reason }.
   */
  edit(target, value, { pick } = {}) {
    const out = this.find(target)
    if (!out) return this.#no(this.why(target, value) || { kind: 'gone', reason: 'That output no longer exists.' })
    if (same(out.value, value) || show(out.value) === String(value)) return { ok: true, unchanged: true, source: this.source, program: this, choices: [], also: [] }
    const unknown = { kind: 'unknown', reason: typeof out.value === 'boolean' ? 'This is a yes/no answer, so there is no single number to change.' : "This did not come from a number or text in your code that Backwrite can find." }
    if (!out.node) return this.#no(this.why(target, value) || unknown)
    const { list, reason, kind, lockedOut } = this.options(target, value)
    if (!list.length) return this.#no(lockedOut ? lockedReason(this.source, lockedOut) : this.#cause(kind, target, value) || (reason ? { reason, kind } : out.blind ? unknown : { kind: 'none', reason: 'No single number or text in your code can make this say that.' }))
    const mode = this.opts.choose
    if (mode === 'ask' && pick === undefined && list.length > 1) return { ok: false, ask: true, reason: 'More than one change would work. Pick one.', choices: list, source: this.source, program: this }
    const tries = pick !== undefined ? [list[pick]] : typeof mode === 'function' ? [mode(list)].filter(Boolean) : list.slice(0, 8)
    const before = this.#snapshot()
    let why = '', because = null
    for (const c of tries) {
      let edit = c, p, ok = false, key = out.key
      for (let round = 0; round < 4 && edit; round++) {
        const source = splice(round ? p.source : this.source, edit)
        try { p = (round ? p : this).rerun(source) } catch { break }
        if (p.error) break
        const now = p.find(out.key)
        if (this.#matches(now, value)) { ok = true; break }
        // Sorted by the value that changed: what was asked for is on the page, in a different place.
        const elsewhere = [...p.outputs.values()].find(o => o.site === out.site && o.kind === out.kind && o.key !== key && this.#matches(o, value) && allLits(o.node).has(c.lit.id))
        if (elsewhere) { ok = true; key = elsewhere.key; break }
        // A maximum, a branch or a loop moved. Solve again on what really happened.
        edit = now?.node && c.leaf?.t === 'lit' ? p.options(out.key, value).list.find(o => o.lit.id === c.lit.id) : null
      }
      if (!ok) { if (c.name) because ||= this.#misnamed(c, null); continue }
      const bad = p.mismatch()
      if (bad) { why = 'Refused: tracing this program changes how it behaves (' + bad + ').'; continue }
      const lit = p.lits[c.lit.id], after = p.#snapshot(), no = c.name && this.#misnamed(c, p, { was: out.key, now: key }, before, after)
      if (no) { because ||= no; continue }
      const also = [...after].filter(([k, v]) => k !== key && before.has(k) && before.get(k) !== v).map(([k, v]) => ({ key: k, from: before.get(k), to: v }))
      const close = list.filter(o => o !== c && o.score !== undefined && c.score !== undefined && Math.abs(o.score - c.score) < 0.5).length > 0
      return { ok: true, source: p.source, program: p, change: { id: c.lit.id, label: c.label, start: lit.start, end: lit.end, before: c.before, after: lit.raw, ...(c.more?.length ? { more: c.more.map(e => { const l = p.lits[e.lit.id]; return { id: l.id, label: l.label, start: l.start, end: l.end, before: e.before, after: l.raw } }) } : {}) }, choices: list, chosen: list.indexOf(c), close, also, key, moved: key !== out.key }
    }
    for (const c of why || because ? [] : tries.slice(0, 3)) if ((because = attempt(() => this.#flip(c, q => this.#matches(q.find(out.key), value))))) break
    const back = this.rerun(this.source)
    if (because) return { ok: false, ...because, source: this.source, program: back }
    return { ok: false, kind: why ? 'unsafe' : 'moved', reason: why || 'Changing the code to do that would also move something this output depends on, so it cannot reach that value.', source: this.source, program: back }
  }
  #no(because) { return { ok: false, ...because, source: this.source, program: this } }
  #snapshot() { return new Map([...this.outputs].map(([k, o]) => [k, show(o.value)])) }
}

/** Failing to find a reason must never turn a refusal into a crash. */
const attempt = f => { try { return f() } catch { return null } }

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
export function run(source, opts = {}) {
  const p = new Program(source, opts)
  p.syncLogs = p.logs.slice()
  return p
}
export { splice as applyEdit, editFor, u }
