// Output that comes after the first run: promises, await, timers, animation frames.
//
// To check an edit, the program is run again, and what it shows late has to be reached quickly and in the same
// order every time. Timers can be faked: a checking run keeps them on a clock of its own and jumps from one to the
// next. Promises can't: JavaScript only runs them when the current task has ended. So a checking run is a loop that
// lets go of the task (all waiting promises then run), fires the next timer, and so on until nothing is left.
// The traced program and the plain one each get such a clock and are stopped after the same number of steps.

import { past } from './budget.js'
import { Told } from './told.js'
/** Longest check: steps of one run, and real time for finding the end, for one run and for a whole edit. */
export const LIMITS = { steps: 600, look: 400, one: 3000 }

const TIMERS = ['setTimeout', 'setInterval', 'setImmediate', 'requestAnimationFrame', 'requestIdleCallback'], CLEAR = ['clearTimeout', 'clearInterval', 'clearImmediate', 'cancelAnimationFrame', 'cancelIdleCallback']
export const NAMES = [...TIMERS, ...CLEAR, 'performance']
/** Does this program do anything that could finish later? Timers are noticed when they are used. */
const WAITS = /\b(async|await|Promise|then|queueMicrotask|fromAsync)\b/, WORD = new RegExp('^' + WAITS.source + '$')
export function waits(source, ast) {
  // The word "then" in a comment or a sentence means nothing. Code made from text can't be looked through.
  if (!WAITS.test(source) || !ast || /\b(eval|Function)\b/.test(source)) return WAITS.test(source)
  const stack = [ast]
  while (stack.length) {
    const n = stack.pop()
    if (n.async || n.await || n.type === 'AwaitExpression' || n.type === 'Identifier' && WORD.test(n.name) || n.type === 'Literal' && WORD.test(n.value) || n.type === 'TemplateElement' && WORD.test(n.value.cooked)) return true
    for (const k in n) { const v = n[k]; for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === 'string') stack.push(c) }
  }
  return false
}

/** Ends the current task, so that every promise that is ready runs first. */
const hop = () => new Promise(done => {
  if (typeof setImmediate === 'function') return setImmediate(done)
  const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); done() }; c.port2.postMessage(0)
})

/** Timers that wait for `step`, and after `release` belong to the real clock again. */
export class Clock {
  #list = []; #n = 0; #t = 0; #depth = 0; #real = null; #ids = new Map()
  /** `root` is the part of the page that the program fills; `heard` is what another program heard from the browser on its clock (see told.js).
   *  `plain`: for a program that knows nothing of this clock, and may ask the window for its timers. */
  constructor(G, { root, heard, plain } = {}) {
    this.G = G; this.root = root; this.plain = plain; this.web = !!G.document; this.real = Object.fromEntries(TIMERS.map(k => [k, G[k]]))
    for (const k of TIMERS) if (G[k]) this[k] = (f, ...a) => this.#add(k, f, a)
    for (const k of CLEAR) if (G[k]) this[k] = id => this.#clear(id)
    const p = G.performance
    if (p) this.performance = new Proxy(p, { get: (t, k) => k === 'now' ? () => this.now() : typeof t[k] === 'function' ? t[k].bind(t) : t[k] })
    this.told = new Told(G, this, heard)
  }
  now() { return this.#t + (this.#real === null ? 0 : Date.now() - this.#real) }
  #add(kind, f, a) {
    if (typeof f !== 'function') return this.real[kind].call(this.G, f, ...a) // the real one knows what to say
    const timed = kind === 'setTimeout' || kind === 'setInterval', e = { id: ++this.#n, kind, f, args: timed ? a.slice(1) : kind === 'setImmediate' ? a : [], depth: this.#depth + 1 }
    let ms = Math.trunc(Number(a[0])) || 0
    if (ms > 2147483647) ms = 1
    // Browsers and Node round short waits differently, and that decides the order.
    e.ms = !timed ? 0 : Math.max(ms, this.web ? (e.depth > 5 ? 4 : kind === 'setInterval' ? 1 : 0) : 1)
    this.#put(e)
    if (this.web || !timed && kind !== 'setImmediate') return e.id
    const h = { ref: () => h, unref: () => h, hasRef: () => true, refresh: () => { this.#drop(e); this.#put(e); return h }, close: () => { this.#drop(e); return h }, [Symbol.toPrimitive]: () => e.id }
    this.#ids.set(h, e.id); return h
  }
  /** For something of the browser's own that ends in `ms`. */
  soon(f, ms = 0) { const e = { id: ++this.#n, kind: '', f, args: [], depth: 1, ms }; this.#put(e); return e.id }
  never(id) { this.#clear(id) }
  #put(e) {
    const t = this.now(), frame = 1000 / 60
    e.due = e.kind === 'requestAnimationFrame' ? (Math.floor(t / frame + 1e-6) + 1) * frame : t + (e.kind === 'requestIdleCallback' ? 1 : e.ms)
    e.turn = ++this.#n; this.#list.push(e)
    if (this.#real !== null) this.#start(e)
  }
  #drop(e) { const i = this.#list.indexOf(e); if (i >= 0) this.#list.splice(i, 1); if (e.stop) { e.stop(); e.stop = null } e.gone = true }
  #clear(id) { id = this.#ids.get(id) ?? Number(id); const e = this.#list.find(x => x.id === id) || (this.#now?.id === id ? this.#now : null); if (e) this.#drop(e) }
  #now = null
  #fire(e) {
    const i = this.#list.indexOf(e); if (i < 0) return
    this.#list.splice(i, 1); e.gone = false; this.#now = e; this.#depth = e.depth
    const args = e.kind === 'requestAnimationFrame' ? [this.now()] : e.kind === 'requestIdleCallback' ? [{ didTimeout: false, timeRemaining: () => 50 }] : e.args
    try { e.f.apply(this.web ? this.G : undefined, args) } finally { this.#now = null; if (e.kind === 'setInterval' && !e.gone && !this.stopped) { e.depth++; this.#put(e) } }
  }
  get waiting() { return this.#list.length > 0 }
  /** Run `f`, and until it is done, the timers of the window are those of this clock. */
  lend(f) {
    if (!this.plain || !this.web) return f()
    const { G } = this, back = [...TIMERS, ...CLEAR].filter(k => typeof G[k] === 'function').map(k => { const d = Object.getOwnPropertyDescriptor(G, k); try { Object.defineProperty(G, k, { configurable: true, enumerable: true, writable: true, value: this[k] }) } catch { return () => {} } return () => { if (d) Object.defineProperty(G, k, d); else delete G[k] } })
    try { return f() } finally { back.forEach(b => b()) }
  }
  /** Jump to the next timer and run it. */
  step() {
    let e = this.#list[0]
    for (const x of this.#list) if (x.due < e.due || x.due === e.due && x.turn < e.turn) e = x
    this.#t = Math.max(this.#t, e.due); this.#fire(e)
  }
  #start(e) {
    const { G } = this
    if (e.kind === 'requestAnimationFrame') { const id = G.requestAnimationFrame(() => this.#fire(e)); e.stop = () => G.cancelAnimationFrame(id) }
    else { const id = G.setTimeout(() => this.#fire(e), Math.max(e.due - this.now(), 0)); e.stop = () => G.clearTimeout(id) }
  }
  /** The check is over: from here on, time is real. */
  release() { if (this.#real === null && !this.stopped) { this.#real = Date.now(); for (const e of this.#list) this.#start(e); this.told.open() } }
  stop() { this.stopped = true; this.told.open(true); for (const e of [...this.#list]) this.#drop(e) }
}

export class Halt extends Error { constructor(why) { super(why); this.why = why } }

/** Run everything that is still waiting. `until` is a real time; with `strict`, reaching it ends the whole edit. */
export async function settle(clock, { steps, until, strict, signal }) {
  const errors = [], { G } = clock, say = e => { errors.push(String(e?.message ?? e)) }
  const node = !G.document && typeof process !== 'undefined' && process.on ? process : null, heard = e => say(e.reason)
  if (node) node.on('unhandledRejection', say); else G.addEventListener?.('unhandledrejection', heard)
  let n = 0
  try {
    for (;;) {
      await hop()
      if (signal?.stopped || clock.stopped) throw new Halt('stopped')
      // No timer yet, but one task may still lead to the next, as in a page that is drawn bit by bit by messages to itself.
      for (let i = 0; i < 6 && !clock.waiting && !node; i++) await hop()
      if (signal?.stopped || clock.stopped) throw new Halt('stopped')
      const { told } = clock, more = told.waits(n)
      if (!more && told.draws) { await told.drawn(); continue }
      if (!more && !clock.waiting || n >= steps) break
      if (past(until)) { if (strict) throw new Halt('slow'); break }
      if (!more) n++
      try { clock.lend(() => more ? told.tell(n) : clock.step()) } catch (e) { say(e) }
    }
    if (!node) await hop() // browsers report a lost promise one task later
    if (signal?.stopped || clock.stopped) throw new Halt('stopped')
  } finally { if (node) node.off('unhandledRejection', say); else G.removeEventListener?.('unhandledrejection', heard) }
  return { errors, steps: n, quiet: !clock.waiting }
}

/** What a program off to one side has for itself, though it is found on the window. */
const APART = /^(document|localStorage|sessionStorage)$/
/** Is this `x.document` or `x["localStorage"]`? Then which of them. */
export const asks = n => { const k = n.type === 'MemberExpression' && (n.computed ? n.property.type === 'Literal' && n.property.value : n.property.name); return typeof k === 'string' && APART.test(k) ? k : null }
/** Does this pattern take one of them out? */
export const takes = p => p.type === 'ObjectPattern' && p.properties.some(q => !q.computed && APART.test(q.key?.name ?? q.key?.value))
/** Whether `x` is the window, as in `(function (global) { global.document... })(window)`, is only known when it runs: then these are asked. */
export const VIEW = { one: '__one$', win: '__win$' }
export const views = (G, env) => {
  const one = (o, k) => o === G && env[k] !== undefined && APART.test(k) ? env[k] : o?.[k]
  return { [VIEW.one]: one, [VIEW.win]: o => o === G ? new Proxy({}, { get: (t, k) => one(G, k), has: (t, k) => k in G }) : o }
}
/** The same program with `window.setTimeout` written as `setTimeout`, so that a plain run can be handed its own clock. Or `window.document`,
 *  for its own document: that one can't be replaced on a window. */
export function ownTimers(source, ast, which = NAMES) {
  const made = new Set(), at = [], back = [], ask = [], split = [], docs = which.includes('document'), viewed = n => n.type === 'MemberExpression' && !n.computed && n.property.name === 'document' && n.object.type === 'MemberExpression' && !n.object.computed && n.object.property.name === 'defaultView', names = n => { if (!n) return; if (n.type === 'Identifier') made.add(n.name); each(n, names) }
  const set = new Set(), own = new Set()
  const each = (n, f) => { for (const k in n) { const v = n[k]; for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === 'string') f(c) } }
  ;(function walk(n) {
    if (n.type === 'VariableDeclarator') names(n.id)
    if (/Function|^Class/.test(n.type)) { names(n.id); n.params?.forEach(names) }
    if (n.type === 'CatchClause') names(n.param)
    if (n.type === 'MemberExpression' && !n.computed && n.object.type === 'Identifier' && /^(window|self|globalThis)$/.test(n.object.name) && which.includes(n.property.name)) at.push(n)
    // `x.defaultView.document` is x again: a document off to one side has the window of the page.
    if (docs && viewed(n)) back.push(n)
    else if (docs && asks(n)) ask.push(n)
    if (n.type === 'AssignmentExpression' || n.type === 'UpdateExpression' || n.type === 'UnaryExpression' && n.operator === 'delete') set.add(n.left ?? n.argument)
    const [to, from] = n.type === 'VariableDeclarator' ? [n.id, n.init] : n.type === 'AssignmentExpression' ? [n.left, n.right] : []
    if (docs && from && takes(to)) split.push(from)
    each(n, walk)
  })(ast)
  const cuts = back.map(n => [n.object.object.end, n.end, '']), dot = n => source.lastIndexOf(n.optional ? '?.' : n.computed ? '[' : '.', n.property.start)
  for (const n of at) if (!made.has(n.object.name) && !made.has(n.property.name)) { cuts.push([n.start, n.end, n.property.name]); own.add(n) }
  for (const n of ask) if (!own.has(n) && !set.has(n)) cuts.push([n.start, n.start, VIEW.one + '('], [dot(n), n.end, `,"${asks(n)}")`])
  for (const n of split) cuts.push([n.start, n.start, VIEW.win + '(('], [n.end, n.end, '))'])
  let out = source
  for (const [s, e, text] of cuts.sort((a, b) => b[0] - a[0] || b[1] - a[1])) out = out.slice(0, s) + text + out.slice(e)
  return out
}

export const SAYS = {
  late: 'This appears only after the first run, so it needs an edit that waits (editLater).',
  outside: 'This appears only after waiting for something outside your code, so an edit to it cannot be checked.',
  used: 'This appeared after something was done on the page, such as a click. An edit starts the program again from the beginning, where this is not shown yet, so it cannot be checked.',
  endless: 'This program never stops, and this did not come up again in the part that was checked, so an edit to it cannot be checked.',
  moving: 'This keeps changing on its own, so there is no settled value to edit.',
  differs: 'This came out differently when the program was run again, so an edit to it cannot be checked.',
  slow: 'Checking this edit took too long, so nothing was changed.',
  stopped: 'This edit was given up, because something else came in between.',
  gone: 'That output no longer exists.',
}
