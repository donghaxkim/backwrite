// How much work Backwrite may do before it gives up. Nobody should wait more than about five seconds.
//
//   time    A program may be busy for LOAD ms. An edit has one clock for everything it does (solving, running the new
//           code, checking it, finding a reason): `within` starts it, and whatever does a lot of work asks `spend` or `late`.
//   trail   Each traced number knows how many steps lie under it at most (`d`). `sum += x` a million times would be a
//           trail of a million steps, which fills the memory and which no edit could search in time. Past `trail.deep`
//           a number keeps its exact value but loses its trail, for good: whatever is worked out from it is lost as well,
//           so that an edit is refused and never based on the last part of a sum.
export const LOAD = 4500, EDIT = 5000
/** Depth of a lost trail: more than any other, so that it wins from every step that uses it. */
export const LOST = 1e9
const DEEP = 5e4, SHALLOW = 1000, MANY = 4e6
export const trail = { deep: DEEP, made: 0, pulse: null }
/** A program starts. `pulse` is called now and then while it makes traced values. */
export function begin(pulse) { trail.deep = DEEP; trail.made = 0; trail.pulse = pulse }
/** Count one more traced value. After millions of them, only short trails are kept, so that they still fit. */
export function count() {
  const n = ++trail.made
  if ((n & 4095) === 0) { if (n > MANY) trail.deep = SHALLOW; trail.pulse?.() }
}

export class TooLong extends Error { constructor() { super('Stopped: this took too long.') } }
// Time is measured by the clock on the wall, and a busy machine must not turn an answer into "this took too long". So when the
// time is up, a small fixed piece of work shows how much slower the machine is now than at its best, and the limit grows by
// that much: never to more than twice as long, so that no page stays frozen.
const time = () => globalThis.performance ? performance.now() : Date.now()
const spin = () => { const t = time(); let x = 1; for (let i = 0; i < 2e5; i++) x = (x * 31 + i) % 1000003; return time() - t + (x < 0 ? 1 : 0) }
let quickest = Infinity, asked = -Infinity, factor = 1
/** How many times slower than at its best is this machine now? From 1 to 2. */
export function slowness() {
  if (Date.now() - asked < 1000) return factor
  let sum = 0; for (let i = 0; i < 16; i++) { const t = spin(); sum += t; quickest = Math.min(quickest, t) }
  const s = sum / 16 / Math.max(quickest, 0.01); asked = Date.now(); factor = s < 1.25 ? 1 : Math.min(s, 2)
  return factor
}
let known = 0, more = 0
/** Is it later than `end`, the end of `span` ms? */
export function past(end, span = 2500) {
  if (end === Infinity || Date.now() <= end) return false
  if (known !== end) { known = end; more = (slowness() - 1) * span }
  return Date.now() > end + more
}
let until = Infinity, left = 0
/** Run `f` with a time at which it has to end. */
export function within(end, f) { const was = until; until = Math.min(was, end); left = 0; try { return f() } finally { until = was } }
export const late = () => past(until, EDIT)
/** `n` steps of searching are done. Throws when the time is up. */
export function spend(n) { left -= n + 20; if (left < 0) { left = 5e4; if (late()) throw new TooLong() } }

/** How full the memory is, from 0 to 1. Undefined in browsers that don't say. */
export const full = (() => {
  try {
    if (typeof process !== 'undefined' && process.getBuiltinModule) { const v8 = process.getBuiltinModule('v8'), most = v8.getHeapStatistics().heap_size_limit; return () => v8.getHeapStatistics().used_heap_size / most }
    if (globalThis.performance?.memory?.jsHeapSizeLimit) return () => performance.memory.usedJSHeapSize / performance.memory.jsHeapSizeLimit
  } catch {}
  return () => undefined
})()
/** The most turns of loops, whatever the time: a loop that only fills a list could run out of memory first. */
export const TURNS = full() === undefined ? 1.5e7 : 2e7

// Where it is known, only the time that this program itself was running counts, and not that of others on the same machine.
const spent = typeof process !== 'undefined' && process.cpuUsage ? () => { const c = process.cpuUsage(); return (c.user + c.system) / 1000 } : Date.now
/** The clock of one running program: `look` is called when it does some work, `fresh` when it starts anew. */
export function watch() {
  let busy = 0, at = Date.now(), ran = spent(), looked = 0, most = LOAD
  if (quickest === Infinity) for (let i = 0; i < 4; i++) quickest = Math.min(quickest, spin())
  return {
    // Time between two events of a page is not work, so one stretch never counts for much.
    look() {
      const now = Date.now()
      if (late()) throw new TooLong()
      if (now - at < 40) return
      const cpu = spent(); busy += Math.min(now - at, cpu - ran, 500); at = now; ran = cpu
      if (busy > most && (most > LOAD || busy > (most = LOAD * slowness()))) throw new Error(`Stopped: following every step of this program takes more than ${LOAD / 1000} seconds.`)
      if (now - looked > 100) { looked = now; const f = full(); if (f > 0.6) trail.deep = SHALLOW; if (f > 0.85) throw new Error('Stopped: following every step of this program takes too much memory.') }
    },
    fresh() { busy = 0; most = LOAD; at = Date.now(); ran = spent() },
  }
}
