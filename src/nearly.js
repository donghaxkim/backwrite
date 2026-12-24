// What to do when working backwards along the trail didn't make an edit.
//
// 1. More to try. The trail says where a letter came from, not what the whole program would say. These changes are only
//    guesses, and only a real run that shows the whole text exactly as typed makes one of them count:
//      home     "attack at dawn" is written in the code, was encoded and decoded, and came out the same. So change it there.
//      follow   "Item 1 is y" to "Item 2 is z": change the 1 and see whether the rest follows.
//      hunt     fib(10) = 55 to 89: the trail of today's run doesn't say what fib(11) is, but running it does.
//      letters  "hello" shown as "khoor": each letter became another one, so ask the program what it makes of the alphabet.
//    None of them may touch a formula, a loop's start, a zero or a one that something counts from, or lose another output.
// 2. Saying why not. What the changed program really showed is the reason, so that is what gets said.
import { flat, N } from './runtime.js'
import { allLits, diff, kids, leaves, moves } from './solve.js'
import { along, uses } from './offers.js'

const LETTER = /\p{L}/u
const texts = lits => lits.filter(l => typeof l.value === 'string' && l.kind !== 'key' && l.value.length <= 5000)

/** Texts in the code that hold, letter for letter, the part of the output that was edited: [literal, its new text], longest first. */
export function homes(lits, old, text) {
  const d = diff(old, text), out = [], low = s => { const r = s.toLowerCase(); return r.length === s.length ? r : s }, seen = low(old)
  for (const l of texts(lits)) {
    const v = l.value; if (v.length < 4 || !LETTER.test(v) || v.length > old.length + 200) continue // a shorter one could be there by chance
    for (let i = seen.indexOf(low(v)), n = 0; i >= 0 && n < 20; i = seen.indexOf(low(v), i + 1), n++) {
      if (i > d.s || i + v.length < d.e) continue
      let now = text.slice(i, text.length - (old.length - i - v.length))
      // Shown in capitals, but written small: write the new one small too.
      if (old.slice(i, i + v.length) !== v) now = v === v.toLowerCase() ? now.toLowerCase() : v === v.toUpperCase() ? now.toUpperCase() : now
      if (now && now !== v) out.push([l, now, v.length])
      break
    }
  }
  return out.sort((a, b) => b[2] - a[2]).slice(0, 4)
}

/** Of several changed pieces, what the first and the last alone would have to read. Goals for those. */
export function follow(root, text, goals) {
  const parts = flat(root), d = diff(root.v, text), out = []; if (parts.length < 2) return out
  let at = 0
  const from = parts.map(p => { const x = at; at += p.v.length; return x }), end = i => from[i] + parts[i].v.length
  const first = parts.findIndex((p, i) => end(i) > d.s), last = parts.findLastIndex((p, i) => from[i] < d.e)
  if (first < 0 || last <= first) return out
  const k = text.indexOf(parts[first + 1].v, from[first] + 1), to = text.length - (root.v.length - end(last)), b = text.lastIndexOf(parts[last - 1].v, to - 1 - parts[last - 1].v.length)
  if (k > 0) out.push([parts[first], text.slice(from[first], k)])
  if (b >= 0) out.push([parts[last], text.slice(b + parts[last - 1].v.length, to)])
  return out.filter(([p, now]) => now && now !== p.v).flatMap(([p, now]) => goals(p, now))
}

/** May a real run try other whole numbers here? Only for a number someone chose: not one in a formula, or where counting starts. */
export const chosen = c => c.kind === 'number' && !c.inText && !c.more?.length && c.leaf?.t === 'lit' && Number.isInteger(c.from) && c.from !== 0 && /^(data|named|arg|setting)$/.test(c.role) && !(c.lit.begins && Math.abs(c.from) <= 1) && !c.lit.turns && !c.lit.tally

/**
 * Look for the whole number that makes a program say `want`, by running it. `read(x)` is asked for the number shown with x,
 * NaN when there is none. It must keep going one way, so that steps can double and then halve. Yields each x to run.
 */
export function* hunt(x0, y0, want) {
  let left = 14
  const ask = function* (x) { left--; const y = yield x; return y }
  let dir = 0, near = x0, far = null
  for (const s of [1, -1]) {
    const y = yield* ask(x0 + s); if (y === want) return x0 + s
    if (Number.isFinite(y) && y !== y0 && (y > y0) === (want > y0)) { dir = s; near = x0 + s; if ((y > want) === (want > y0)) return null; break }
  }
  if (!dir) return null
  for (let step = 2; left > 0; step *= 2) {
    const x = near + dir * step, y = yield* ask(x); if (y === want) return x
    if (!Number.isFinite(y) || (y > want) === (want > y0)) { far = x; break }
    near = x
  }
  while (far !== null && left > 0 && Math.abs(far - near) > 1) {
    const x = Math.round((near + far) / 2), y = yield* ask(x); if (y === want) return x
    if (!Number.isFinite(y) || (y > want) === (want > y0)) far = x; else near = x
  }
  return null
}
/**
 * "17 remainder 2" to "18 remainder 2", where only a check in the code ties the 17 to the 580 that was divided. The 580 does
 * feed the other number in this text, so try that one: first until the 17 is an 18, then by as much as the other number is
 * off. `read(x)` is asked for the whole text with x. Yields each x to run, and returns one that shows exactly `text`.
 */
export function* aside(x0, old, text) {
  const NUM = /-?\d+(?:\.\d+)?/g, bare = s => s.replace(NUM, '#'), nums = s => (s.match(NUM) || []).map(Number), was = nums(old), want = nums(text)
  const off = want.map((n, i) => n !== was[i] ? i : -1).filter(i => i >= 0), k = off[0]
  if (bare(old) !== bare(text) || off.length !== 1 || was.length < 2 || ![...was, ...want].every(Number.isInteger)) return null
  const up = want[k] > was[k], seen = new Map(); let left = 34
  const ask = function* (x) { if (!seen.has(x)) { left--; const v = yield x; seen.set(x, typeof v === 'string' && bare(v) === bare(old) ? { v, n: nums(v) } : null) } return seen.get(x) }
  const past = r => !r || (up ? r.n[k] >= want[k] : r.n[k] <= want[k])
  for (const dir of [1, -1]) {
    let near = x0, far = null
    for (let step = 1; step <= 4096 && far === null && left > 8; step *= 2) { const r = yield* ask(x0 + dir * step); if (r && (up ? r.n[k] < was[k] : r.n[k] > was[k])) break; if (past(r)) far = x0 + dir * step; else near = x0 + dir * step }
    while (far !== null && Math.abs(far - near) > 1 && left > 4) { const x = Math.round((near + far) / 2); if (past(yield* ask(x))) far = x; else near = x }
    const r = far !== null && (yield* ask(far)); if (!r || r.n[k] !== want[k]) continue
    if (r.v === text) return far
    for (const d of new Set(want.map((n, i) => n - r.n[i]).filter(Boolean).flatMap(d => [d, -d]))) if (left > 0 && (yield* ask(far + d))?.v === text) return far + d
  }
  return null
}
/** The number standing where the edited number stood, in what the program shows now. */
export function reader(old, text) {
  const d = diff(old, text), digit = /[\d.]/; let s = d.s, e = d.e
  while (s > 0 && digit.test(old[s - 1])) s--; if (/[-\u2212]/.test(old[s - 1] ?? '') && !/[\w)]/.test(old[s - 2] ?? '')) s--
  while (e < old.length && digit.test(old[e])) e++
  const before = old.slice(0, s), after = old.slice(e), num = t => /^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/.test(t) ? Number(t) : NaN
  return v => { v = String(v); return v.length >= before.length + after.length && v.startsWith(before) && v.endsWith(after) ? num(v.slice(before.length, v.length - after.length)) : NaN }
}

const ABC = 'abcdefghijklmnopqrstuvwxyz'
/** Texts in the code whose letters each became one other letter of the output: { lit, probe, solve }. `solve` gets what the output says for `probe`. */
export function letters(lits, old, text) {
  const d = diff(old, text), out = []
  for (const l of texts(lits)) {
    const v = l.value, n = v.length; if (n < 3 || !LETTER.test(v) || n > old.length || n > 400) continue
    for (let s = Math.max(0, d.e - n); s <= Math.min(d.s, old.length - n) && out.length < 3; s++) for (const turned of [false, true]) {
      const seen = new Map(), back = new Map(), w = turned ? [...old.slice(s, s + n)].reverse().join('') : old.slice(s, s + n)
      if (w === v && !turned || w.length !== n || ![...w].every((c, i) => (seen.get(v[i]) ?? c) === c && (back.get(c) ?? v[i]) === v[i] && (seen.set(v[i], c), back.set(c, v[i])))) continue
      if ([...seen.keys()].filter(c => LETTER.test(c)).length < 3) continue
      const after = old.slice(s + n), asked = text.slice(s, text.length - after.length), sets = /[a-z]/.test(v) ? [ABC, ABC.toUpperCase()] : [ABC.toUpperCase(), ABC]
      const probe = [...new Set(v + sets.join('') + '0123456789')].join('')
      out.push({ lit: l, probe, solve(says) {
        if (typeof says !== 'string' || !says.startsWith(old.slice(0, s)) || !says.endsWith(after) || says.length !== s + probe.length + after.length) return null
        let m = [...says.slice(s, s + probe.length)]; if (turned) m.reverse()
        const was = new Map(); m.forEach((c, i) => { if (!was.has(c)) was.set(c, probe[i]) })
        const now = [...asked].map(c => was.get(c)); if (turned) now.reverse()
        return now.length && now.every(c => c !== undefined) ? now.join('') : null
      } })
      break
    }
  }
  return out
}

/**
 * Texts in the code that the program itself reads as a number, sign by sign, such as "1011" or "+-0++0+". What each place
 * is worth is learned by running the program with one sign changed. Only when every place is worth the same number of times
 * more than the last is it a numeral at all, and not a list of votes or a check digit. Yields a text to run and is given the
 * number shown; returns the new text, or null.
 */
export const numerals = lits => texts(lits).filter(l => /^[-+\d]{3,16}$/.test(l.value) && signs(l.value).length < 5 && signs(l.value).length > 1 && l.value.length * (signs(l.value).length - 1) <= 32)
const signs = v => [...new Set(/^[01]+$/.test(v) ? '01' : v)]
export function* numeral(v, now, want) {
  const all = signs(v), worth = [...v].map(() => []), groups = new Map()
  for (let i = v.length - 1; i >= 0; i--) for (const s of all) if (s !== v[i]) {
    const got = (yield v.slice(0, i) + s + v.slice(i + 1)) - now; if (!Number.isFinite(got) || !got) return null
    worth[i].push([s, got]); const k = v[i] + s; if (!groups.has(k)) groups.set(k, []); groups.get(k).push([i, Math.abs(got)])
  }
  let base = 0
  for (const g of groups.values()) for (let j = 1; j < g.length; j++) { const r = (g[j][1] / g[j - 1][1]) ** (1 / (g[j - 1][0] - g[j][0])); if (!(r >= 1.99 || r <= 0.51) || base && Math.abs(r - base) > 1e-6 * r) return null; base = r }
  if (!base) return null
  let ways = new Map([[0, ['', 0]]])
  for (const [i, c] of [...v].entries()) {
    const next = new Map(), put = (sum, text, n) => { const old = next.get(sum); if (!old || old[1] > n) next.set(sum, [text, n]) }
    for (const [sum, [text, n]] of ways) { put(sum, text + c, n); for (const [s, w] of worth[i]) put(sum + w, text + s, n + 1) }
    if (next.size > 2e4) return null
    ways = next
  }
  return ways.get(want - now)?.[0] ?? null
}

/** Did the other outputs survive? The same ones are there, and none of them turned into nothing. */
export const intact = (before, after) => before.size === after.size && [...before].every(([k, v]) => after.has(k) && !(/\b(undefined|NaN)\b/.test(after.get(k)) && !/\b(undefined|NaN)\b/.test(v)))

// ---- the reason ----
const short = (s, n = 44) => { s = String(s).replace(/\s*\n\s*/g, ' ⏎ '); return s.length > n ? s.slice(0, n - 1) + '…' : s }
/** The part of `says` around where it stops being what was asked for. */
export function around(says, asked) {
  says = String(says); if (says.length <= 50) return short(says, 60)
  const { s } = diff(says, String(asked)), from = Math.max(0, Math.min(s - 18, says.length - 44))
  return (from ? '…' : '') + short(says.slice(from), 46)
}
const off = (says, asked) => { const d = diff(says, asked); return Math.max(d.e - d.s, d.mid.length) }

/** The width that a piece of this text is filled up to, and with what. */
function filled(root, d) {
  let at = 0
  for (const p of flat(root)) { const a = at; at += p.v.length; if (p.t === 'pad' && a <= d.s && at >= d.e && p.pad) return { fill: p.pad, width: p.v.length } }
  const stack = [root], seen = new Set()
  while (stack.length && seen.size < 2000) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (n.whole?.side) return { fill: ' ', width: n.v.length, whole: true }; if (n.t === 'pad' && n.pad) return { fill: n.pad, width: n.v.length }; if (n.t === 'cat') stack.push(...n.parts); else if (n.t === 'sub') stack.push(n.src) }
  return null
}

/**
 * Every change that was tried came out wrong. `tried` holds { c, says } or { c, error }, and `name` names a literal.
 * `turns` tells whether the loops ran as often as before. Returns a sentence that these runs have shown to be true.
 */
export function whyNot(root, old, asked, tried, name) {
  const num = typeof old === 'number', text = String(asked), was = String(old)
  const to = c => c.kind === 'number' ? String(c.to) : `“${around(c.to, c.from)}”`, change = c => `Changing ${c.inText ? `the ${c.from} in ` : ''}${name(c.lit)} to ${to(c)}`
  const ran = tried.filter(t => t.says !== undefined)
  if (!ran.length) {
    const t = tried.find(t => t.error) || tried[0]; if (!t) return null
    if (t.error === undefined) return `${change(t.c)} doesn't work: this would not be shown any more.`
    if (/^It no longer ends/.test(t.error)) return `${change(t.c)} makes the program run without end, so it cannot reach that value.`
    if (/^Stopped: /.test(t.error)) return `${change(t.c)} makes the program run far longer than it does now, so Backwrite stopped it.`
    return `${change(t.c)} makes the program fail: “${short(t.error, 80).replace(/\.$/, '')}”.`
  }
  if (num) {
    const far = t => Math.abs(Number(t.says) - Number(asked)), t = ran.reduce((a, b) => far(b) < far(a) ? b : a)
    if (typeof t.says === 'number' && far(t) <= 1e-6 * Math.max(1, Math.abs(asked))) return `With ${name(t.c.lit)} at ${to(t.c)} this reads ${t.says}. That is close, but Backwrite found nothing that gives exactly ${asked}.`
    return `${change(t.c)} cannot reach that: this would read ${around(t.says, text)}.${rounds(t)}`
  }
  const t = ran.reduce((a, b) => off(String(b.says), text) < off(String(a.says), text) ? b : a), says = String(t.says)
  if (says === was) return `${change(t.c)} makes no difference in the end: this still reads “${around(says, text)}”.${rounds(t)}`
  if (t.count) return `${change(t.c)} also changes how many things are shown.${rounds(t)}`
  const pad = root && filled(root, diff(was, text)), bare = s => s.split(pad.fill[0]).join('')
  if (pad && bare(says) === bare(text)) return `The code fills this up to a fixed width${pad.whole ? '' : ` of ${pad.width}`}, so with ${name(t.c.lit)} at ${to(t.c)} it reads “${around(says, text)}”. Type it that way, with the filling.`
  const more = along(was, text, says), n = root && more ? uses(root, p => allLits(p).has(t.c.lit.id)) : 0
  return `${change(t.c)} ${n > 1 ? `changes more than that, because it is used in ${n} parts of this text` : more ? 'changes more than that' : 'cannot reach that'}: it would read “${around(says, text)}”.${rounds(t)}`
}
const rounds = t => t.turns ? ' The loops in the code would also run a different number of times.' : ''

const BITS = /^(&|\||\^|<<|>>|>>>|~)$/
/** Is each of these pieces worked out from the same values with bit arithmetic, as in a checksum, so that they all move together? */
export function mixed(parts) {
  parts = parts.filter(p => p.t !== 'lit' && p.t !== 'k').slice(0, 8)
  if (parts.length < 2) return false
  const sets = parts.map(allLits), shared = [...sets[0]].filter(i => sets.every(s => s.has(i)))
  if (!shared.length) return false
  const seen = new Set(), stack = [parts[0]]; let bits = 0
  while (stack.length && bits < 8) { const n = stack.pop(); if (!(n instanceof N) || seen.has(n)) continue; seen.add(n); if (n.t === 'op' && BITS.test(n.op)) bits++; stack.push(...kids(n)) }
  if (bits < 8) return false
  const tries = leaves(parts[0]).filter(l => l.t === 'lit' && Number.isInteger(l.v) && shared.includes(l.id)).slice(0, 12)
  let all = 0; for (const l of tries) if (parts.every(p => moves(p, l, l.v + 1)) && ++all > 1) return true
  return false
}
/** Letters picked one at a time out of one text, such as "0123456789abcdef": that text, if this is so. */
export function picked(parts, lits) {
  const p = parts[0]?.src
  return parts.length > 1 && p?.t === 'lit' && parts.every((q, i) => q.t === 'sub' && q.src === p && q.v.length === 1) && parts.some((q, i) => i && q.s !== parts[i - 1].e) ? lits[p.id] : null
}
