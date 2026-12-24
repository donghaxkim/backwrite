// Whole numbers of any size: `2n ** 64n`, BigInt("…"), and what is worked out from them.
//
// They go through the same trails as other numbers, but none of the ways back in solve.js can be used: those work with
// fractions and round after 17 digits. Here every step is undone exactly (`BACK`), and where a step can't be undone the
// number is looked for by doubling and halving. Either way an answer counts only if replaying the trail gives exactly the
// wanted value.
//
// Such numbers are mostly found in long mixing work (hashes, random numbers, powers modulo a prime), where each step uses
// the last one twice. No single number in the code gives another outcome there, and the trail would grow without end, so a
// trail stops after `FAR` steps.
import { N, OPS, mk, K, u } from './runtime.js'
import { alike, look, split } from './formats.js'

export const FAR = 1000
export const isBig = x => typeof x === 'bigint'
export const bigOps = () => ({ BigInt: x => BigInt(x), Number: x => Number(x), asIntN: (b, x) => BigInt.asIntN(b, x), asUintN: (b, x) => BigInt.asUintN(b, x) })

/** Like `op` in runtime.js. `far` says what to give back when the trail gets too long. */
export function bigOp(far, name, ...args) {
  let size = 1
  for (const a of args) if (a instanceof N) size += a.size || 1
  const v = OPS[name](...args.map(u))
  return size === 1 ? v : size > FAR ? far(v) : mk('op', v, { op: name, args: args.map(a => a instanceof N ? a : K(a)), size })
}

const abs = x => x < 0n ? -x : x, attempt = f => { try { return f() } catch { return undefined } }
function root(t, n) {
  if (n < 1n || t < 0n && n % 2n === 0n) return null
  let lo = 0n, hi = 1n; const a = abs(t); while (hi ** n < a) hi *= 2n
  while (lo < hi) { const m = (lo + hi) / 2n; if (m ** n < a) lo = m + 1n; else hi = m }
  return t < 0n ? -lo : lo
}
/** t: what the step should give. i: which side is being changed. o: the other side. c: this side today. */
const BACK = {
  '+': (t, i, o) => t - o, '-': (t, i, o) => i ? o - t : t + o, '*': (t, i, o) => o && t % o === 0n ? t / o : null,
  '/': (t, i, o, c) => i ? t && o / t : t * o + c % o, '%': (t, i, o, c) => i ? null : c / o * o + t, '**': (t, i, o, c) => i ? null : (x => x !== null && c < 0n && o % 2n === 0n ? -x : x)(root(t, o)),
  '<<': (t, i, o) => i ? null : t >> o, '>>': (t, i, o, c) => i ? null : (t << o) + (c - (c >> o << o)), '^': (t, i, o) => t ^ o, '&': (t, i, o, c) => (t & o) === t ? c & ~o | t : null, '|': (t, i, o) => (t & o) === o ? t & ~o : null,
  neg: t => -t, '~': t => ~t, BigInt: t => t, Number: t => t, asIntN: (t, i, o, c) => i ? t + c - BigInt.asIntN(o, c) : null, asUintN: (t, i, o, c) => i ? t + c - BigInt.asUintN(o, c) : null,
}
/** The same value as the kind of number that `like` is, or null. */
const as = (x, like) => x === null || x === undefined ? null : typeof x === typeof like ? x : isBig(like) ? Number.isFinite(x) ? BigInt(Math.round(x)) : null : Math.abs(Number(x)) <= Number.MAX_SAFE_INTEGER ? Number(x) : null

function undo(from, leaf, p, target, INV) {
  let n = from, t = as(target, n.v)
  while (n !== leaf && !(n.t === 'lit' && n.id === leaf.id)) {
    if (t === null || n.t !== 'op' && n.t !== 'fn') return null
    const d = n.args.map((a, i) => p.isDep(a) ? i : -1).filter(i => i >= 0)
    if (d.length !== 1) return null
    const i = d[0], a = n.args[i], o = n.args.length === 2 ? n.args[1 - i].v : undefined
    const back = n.t === 'fn' ? t => t : isBig(n.v) || isBig(a.v) ? BACK[n.op] : INV[n.op]
    if (!back) return null
    t = as(attempt(() => back(t, i, o, a.v)), a.v); n = a
  }
  return t
}
/** The value may only go up, or only go down, with the number behind it: look on the side where it gets nearer. */
function hunt(run, x0, target, room) {
  const at = x => { const v = room() ? run(as(x, x0)) : undefined; return typeof v === 'bigint' || typeof v === 'number' && v === v ? v < target ? -1 : v > target ? 1 : 0 : null }
  const start = BigInt(x0), s0 = at(start); if (!s0) return null
  for (const dir of [1n, -1n]) {
    let near = start, d = 1n, s = at(start + dir)
    if (s === s0) { const a = run(as(start, x0)), b = run(as(start + dir, x0)); if (typeof a !== typeof b || (s0 < 0 ? b < a : b > a)) continue }
    while (s === s0 && d < 1n << 1100n) { near = start + dir * d; d *= 2n; s = at(start + dir * d) }
    if (s === null) continue
    let far = start + dir * d
    while (s && abs(far - near) > 1n) { const m = (near + far) / 2n, h = at(m); if (h === null) break; if (h === s0) near = m; else { far = m; s = h } }
    if (s === 0) return as(far, x0)
  }
  return null
}
/** Find a new value for `leaf` that makes `from` acceptable. `p` is the trail between the two (see solve.js). */
export function solveBig(from, leaf, target, accept, p, INV) {
  if (typeof leaf.v === 'number' && !Number.isInteger(leaf.v)) return null
  let work = 2e6
  const room = () => (work -= p.size + 1) > 0
  const ok = x => { if (x === null || x === leaf.v || typeof x === 'number' && !Number.isInteger(x)) return false; const v = p.run(x); return v !== undefined && accept(v) }
  for (const get of [() => undo(from, leaf, p, target, INV), () => hunt(p.run, leaf.v, target, room)]) { const x = attempt(get) ?? null; if (ok(x)) return x }
  return null
}

// ---- as text ----
function digits(text, base) {
  let v = 0n; const b = BigInt(base)
  for (const c of text) { const d = parseInt(c, 36); if (!(d < base)) return null; v = v * b + BigInt(d) }
  return v
}
/** The whole number that `f` shows as `typed`, as `readBack` in formats.js: { v, shown }. */
export function readBig(f, typed) {
  const k = look(f), m = k.base !== 10 && typed.match(/^(-?)([\da-z]+)$/), t = !m && k.base === 10 && split(typed, k)
  if (!m && (!t || t.exp !== null || /[1-9]/.test(t.part))) return null
  const v = m ? digits(m[2], k.base) : digits((k.group ? t.whole.split(k.group).join('') : t.whole) || '0', 10)
  if (v !== null) for (const x of [v, -v]) { const shown = attempt(() => f(x)); if (shown === typed || shown !== undefined && !m && alike(f, typed, shown)) return { v: x, shown } }
  return null
}
/** What was typed over such a number shown bare, with or without its n. Null when it isn't one. */
export const typedBig = x => isBig(x) ? x : typeof x === 'number' ? Number.isInteger(x) ? BigInt(x) : null : readBig(String, String(x).trim().replace(/(\d)n$/, '$1'))?.v ?? null

/** The number as it is written in code, in the style of what stood there. */
export function writeBig(x, raw) {
  const hex = raw.match(/^-?0([xob])/i), r = hex ? { x: 16, o: 8, b: 2 }[hex[1].toLowerCase()] : 10
  let s = abs(x).toString(r); if (/[A-F]/.test(raw)) s = s.toUpperCase()
  if (raw.includes('_')) s = s.replace(hex ? /\B(?=(\w{4})+$)/g : /\B(?=(\d{3})+$)/g, '_')
  return (x < 0n ? '-' : '') + (hex ? hex[0].replace('-', '') : '') + s + 'n'
}
