// Works backwards through dates. "2026-02-14" is one text made of three numbers that all come from one
// time, so the time is found first (which moment makes the WHOLE text read as asked?), and then the
// numbers or date text in the code that lead to that moment.
import { flat } from './runtime.js'
import { diff, plan, solveLeaf, textGoals } from './solve.js'
import { isDateOp } from './dates.js'

const kids = n => n.args || n.parts || [n.num, n.str, n.src].filter(Boolean)
function walk(root, see) {
  const seen = new Set(), stack = [root]
  while (stack.length) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (see(n) !== false) stack.push(...kids(n)) }
}
/** The dates that are read (not just measured, as in `b - a`) to make a value. */
export function reads(root) {
  const out = new Set()
  walk(root, n => { if (n.t === 'when') { if (!n.zone && !n.src.now) out.add(n.src); return false } if (isDateOp(n)) return false })
  return out
}
/** Is this a date in the code measured against the current time? That is different every time it runs. */
export function clocked(root, clock) {
  let now = false, date = false
  walk(root, n => { if (n.now || n.o?.now || n.t === 'k' && !n.d && n.v >= clock && n.v < clock + 6e4) now = true; if (isDateOp(n)) date = true })
  return now && date
}
/** The pieces of a text that an edit changes. */
export function touched(n, text) {
  if (typeof n.v !== 'string') return [n]
  const d = diff(n.v, text), out = []; let at = 0
  for (const p of flat(n)) { const a = at, b = at += p.v.length; if (d.s === d.e ? a <= d.s && b >= d.s : a < d.e && b > d.s) out.push(p) }
  return out
}

// ---- calendars ----
const local = {
  of: t => { const d = new Date(t); return [d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds()] },
  to: f => { const d = new Date(2000, 0, 1, ...f.slice(3)); d.setFullYear(f[0], f[1], f[2]); d.setHours(...f.slice(3)); return d.getMonth() === f[1] && d.getDate() === f[2] ? +d : NaN },
}
const fixed = off => ({
  of: t => { const d = new Date(t + off); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds(), d.getUTCMilliseconds()] },
  to: f => { const d = new Date(0); d.setUTCFullYear(f[0], f[1], f[2]); d.setUTCHours(...f.slice(3)); return d.getUTCMonth() === f[1] && d.getUTCDate() === f[2] ? +d - off : NaN },
})
const utc = fixed(0), ZONES = [local, utc]
const upto = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const uniq = l => [...new Set(l)]

/** The moments nearest to `t0` for which `test` holds: change one part of the date first, then what the text names, then step away. */
function moments(t0, test, want) {
  const seen = new Set(), hits = []
  let left = 9000
  const near = list => {
    list = uniq(list).filter(t => Number.isFinite(t) && t !== t0 && !seen.has(t)).sort((a, b) => Math.abs(a - t0) - Math.abs(b - t0))
    for (const t of list) { if (left-- < 0) return; seen.add(t); if (test(t)) { hits.push(t); return } }
  }
  const nums = uniq((want.match(/\d+/g) || []).flatMap(s => s.length === 8 ? [s.slice(0, 4), s.slice(4, 6), s.slice(6)] : s.length === 6 ? [s, s.slice(0, 2), s.slice(2, 4), s.slice(4)] : [s]).map(Number))
  const within = (a, b) => nums.filter(n => n >= a && n <= b)
  const one = (f, i, l) => l.map(x => f.map((y, j) => j === i ? x : y))
  const all = (f, choices) => choices.reduce((rows, l, i) => l ? rows.flatMap(r => one(r, i, uniq([f[i], ...l]))) : rows, [f])
  const years = f => [...within(1000, 9999), ...within(0, 99).flatMap(n => [1900 + n, 2000 + n]), f[0] - 1, f[0] + 1]
  const hours = [0, 12, ...within(0, 23), ...within(1, 11).map(n => n + 12)], sixty = within(0, 59)
  const stages = [
    f => [[1, upto(0, 11)], [2, upto(1, 31)], [3, upto(0, 23)], [4, upto(0, 59)], [5, upto(0, 59)], [6, within(0, 999)], [0, [...years(f), ...upto(f[0] - 150, f[0] + 150)]]].flatMap(([i, l]) => one(f, i, l)),
    f => all(f, [years(f), upto(0, 11), within(1, 31)]),
    f => all(f, [, , , hours, sixty, sixty]),
    f => { const rows = all(f, [within(1000, 9999), /[^\W\d_]{3}/.test(want) ? upto(0, 11) : within(1, 12).map(n => n - 1), within(1, 31), hours, sixty]); return rows.length > 6000 ? [] : rows },
    f => [...upto(-400, 400).map(n => [f[0], f[1], f[2] + n]), ...upto(-120, 120).map(n => [f[0], f[1] + n, f[2]])].map(([y, m, d]) => { const c = new Date(Date.UTC(y, m, d)); return m !== f[1] && c.getUTCDate() !== d ? null : [c.getUTCFullYear(), c.getUTCMonth(), c.getUTCDate(), ...f.slice(3)] }).filter(Boolean),
  ]
  for (const s of stages) { for (const z of ZONES) near(s(z.of(t0)).map(z.to)); if (hits.length) return uniq(hits) }
  near([...upto(-48, 48).map(n => t0 + n * 36e5), ...upto(-120, 120).map(n => t0 + n * 6e4)])
  return hits
}

// ---- dates written as text ----
const MONTHS = 'January February March April May June July August September October November December'.split(' '), WEEK = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ')
const like = (w, name) => { const x = w.length <= 3 ? name.slice(0, 3) : w.length === 4 && name !== 'June' && name !== 'July' && !MONTHS.includes(w) ? name.slice(0, 4) : name; return w === w.toUpperCase() ? x.toUpperCase() : w === w.toLowerCase() ? x.toLowerCase() : x }
const which = (list, w) => w.length < 3 ? -1 : list.findIndex(n => n.toLowerCase().startsWith(w.toLowerCase()))
/** The same date text, in the same style, for another moment. Null when that style can't say it. */
export function respell(s, to) {
  const from = Date.parse(s), zone = s.match(/([+-])(\d\d):?(\d\d)$/), end = zone && /\d:\d/.test(s.slice(0, zone.index)) ? zone.index : s.length
  const off = end < s.length ? (zone[1] === '-' ? -1 : 1) * (zone[2] * 60 + +zone[3]) * 6e4 : null
  const head = s.slice(0, end), padded = /^\d{4}-\d\d\b/.test(s) || /(^|\D)0\d(\D|$)/.test(s)
  for (const z of off === null ? ZONES : [fixed(off)]) {
    const a = z.of(from), b = z.of(to), day = new Date(Date.UTC(b[0], b[1], b[2])).getUTCDay(), bits = head.split(/(\d+|[A-Za-z]+)/)
    const half = h => (h + 11) % 12 + 1
    const ways = bits.map((w, i) => {
      if (!(i % 2)) return [w]
      if (/\D/.test(w)) {
        if (which(MONTHS, w) === a[1]) return [like(w, MONTHS[b[1]])]
        if (which(WEEK, w) >= 0) return [like(w, WEEK[day])]
        if (/^[ap]m$/i.test(w)) return [w[0] === w[0].toUpperCase() ? (b[3] < 12 ? 'A' : 'P') + w[1] : (b[3] < 12 ? 'a' : 'p') + w[1]]
        return [w]
      }
      const n = +w, put = x => padded && w.length > 1 ? String(x).padStart(w.length, '0') : String(x), out = []
      if (n === a[0] && w.length > 2) out.push(String(b[0]).padStart(4, '0'))
      if (w.length < 3) for (const [x, y] of [[a[1] + 1, b[1] + 1], [a[2], b[2]], [a[3], b[3]], [half(a[3]), half(b[3])], [a[4], b[4]], [a[5], b[5]]]) if (n === x) out.push(put(y))
      if (w.length === 2 && n === a[0] % 100) out.push(put(b[0] % 100))
      if (w.length === 3 && n === a[6]) out.push(String(b[6]).padStart(3, '0'))
      return uniq([...out, w])
    })
    if (ways.reduce((n, l) => n * l.length, 1) > 4000) continue
    for (const l of ways.reduce((rows, l) => rows.flatMap(r => l.map(x => r + x)), [''])) if (Date.parse(l + s.slice(end)) === to) return l + s.slice(end)
  }
  return null
}
const texts = root => { const found = []; walk(root, n => { if (n.t === 'op' && n.op === 'Date.parse' && Number.isFinite(n.v)) found.push(n) }); return found }
const rewrite = (q, to) => { const s = respell(q.args[0].v, to), g = s === null ? [] : textGoals(q.args[0], s); return g.length === 1 && g[0].lit ? { ...g[0], date: true } : null }
function* written(T, t, test) {
  for (const q of texts(T)) {
    const p = q === T ? null : plan(T, q), go = x => p ? p.run(x) : x, gap = t - T.v, l = local.of(q.v), steps = [0, 1, -1, 2, -2, 3, -3]
    // A date worked out from this one (30 days later, next month) moves with it, give or take the length of a month.
    const tries = p ? uniq(steps.flatMap(k => [q.v + gap + k * 864e5, +new Date(l[0], l[1], l[2] + Math.round(gap / 864e5) + k, ...l.slice(3))])) : [t]
    const to = tries.find(x => go(x) === t) ?? tries.find(x => test(go(x)))
    const g = to === undefined ? null : rewrite(q, to)
    if (g) yield g
  }
}
/** Goals that are plain numbers, such as the days between two dates: the date text to change for each. */
export function measured(goals) {
  const out = []
  for (const { num, target, accept } of goals) if (num) for (const q of texts(num)) {
    const x = solveLeaf(num, q, target, accept), p = plan(num, q)
    if (x === null) continue
    // Of the two ends of a stretch of time, the later one is preferred.
    // Whole days first, keeping the time of day, on both sides of a clock change.
    const days = [0, 1, -1].flatMap(k => ZONES.map(z => { const f = z.of(q.v), d = new Date(Date.UTC(f[0], f[1], f[2] + Math.round((x - q.v) / 864e5) + k)); return z.to([d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), ...f.slice(3)]) }))
    for (const to of uniq([...days, x])) { const g = to !== q.v && accept(p.run(to)) && rewrite(q, to); if (g) { out.push({ ...g, cost: (to > q.v) === (target > num.v) ? 0 : 0.2 }); break } }
  }
  return out
}

/** The moments that would make this output read `want`, for each date it reads. */
function wanted(n, want) {
  const out = []
  for (const T of new Set(touched(n, want).flatMap(p => [...reads(p)]))) {
    const p = plan(n, T), test = t => p.run(t) === want
    if (Number.isFinite(T.v)) for (const t of moments(T.v, test, String(want))) out.push({ T, t, test })
  }
  return out
}
/** Goals for an output that reads a date, or null when the edited part doesn't. */
export function dateGoals(n, want, clock) {
  const parts = touched(n, want), today = parts.filter(p => clocked(p, clock))
  if (today.length) return today.map(num => ({ num }))
  if (!parts.some(p => reads(p).size)) return null
  const found = wanted(n, want), at = found.map(({ T, t, test }) => ({ num: T, target: t, accept: x => x === t, test }))
  const near = at.map(g => ({ ...g, accept: x => Math.abs(x - g.target) < 31 * 864e5 && g.test(x) }))
  // The exact moment first; then one close to it that reads right, so hours that aren't shown move only if they must.
  const goals = [...at.map(g => ({ ...g, whole: true })), ...near.map(g => ({ ...g, whole: true })), ...near]
  for (const { T, t, test } of found) goals.push(...written(T, t, test))
  if (goals.length) return goals
  // Renaming a word in a list of names, or a difference between two dates.
  return (typeof n.v === 'number' ? [{ num: n, target: want, accept: x => x === want }] : textGoals(n, want)).filter(g => g.lit || reads(g.num).size !== 1)
}

/** Why a date can't be made to read `want`: null when the edited part isn't from a date. */
export function dateWhy(n, want) {
  const parts = touched(n, want)
  if (!parts.some(p => reads(p).size)) return null
  let at = null; for (const p of parts) walk(p, x => { if (!at && isDateOp(x) && x.at) at = x.at })
  if (!at) return null
  const found = wanted(n, want)
  if (!found.length) return { at, reason: 'Backwrite found no date that reads that way here. Its parts, such as the day, the month and the weekday, have to agree.' }
  const moved = found.map(({ T, t }) => Math.min(...ZONES.map(z => { const a = z.of(T.v), b = z.of(t); return a.filter((x, i) => x !== b[i]).length })))
  return { at, reason: Math.min(...moved) > 1 ? 'That moves more than one part of it, and no single number or text in your code does that. Try changing one part at a time.' : 'No single number or text in your code can move it there.' }
}
