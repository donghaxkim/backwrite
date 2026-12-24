// Why a date can't be made to read what was typed, in words that say what to type instead.
// "Fri Dec 20 2019" with only the day changed to 21 is not a date: the 21st was a Saturday. So look for the moment that
// was probably meant, one where everything that was typed holds and the words that follow from it (the weekday, AM or PM)
// may differ, and show how it reads. If there is none, find out which part of the date was changed, by moving the date a
// little and watching the text, and say how far that part goes.
import { ZONES, moments, reads, touched, walk, wanted } from './datesolve.js'
import { isDateOp } from './dates.js'
import { plan } from './solve.js'

const bits = s => String(s).split(/(\d+|\p{L}+)/u), digits = s => /^\d+$/.test(s)
const alike = (a, b) => digits(a) && digits(b) ? +a === +b : a.toLowerCase() === b.toLowerCase()
const UNITS = ['year', 'month', 'day of the month', 'hour', 'minutes', 'seconds', 'milliseconds']

/** The moment that was probably meant, as this program writes it. */
function meant(T, p, was, want) {
  const a = bits(was), w = bits(want)
  if (a.length !== w.length || a.some((x, i) => !(i % 2) && x !== w[i])) return null
  const typed = i => !alike(a[i], w[i])
  if (!a.some((_, i) => i % 2 && typed(i))) return String(was) === want ? null : { reads: String(was), same: true }
  // Typed numbers: the month stays, and only what follows from them moves. A typed weekday: the nearest day that has it.
  const words = a.every((x, i) => !(i % 2) || !typed(i) || !digits(w[i]) && !digits(x)), month = a.map((x, i) => i % 2 === 1 && !digits(x) && !typed(i) && unit(T, p, was, i)?.k === 1)
  const loose = words ? () => true : i => !digits(a[i]) && !month[i]
  const fits = v => { if (v === undefined) return false; const b = bits(v); return b.length === w.length && b.every((x, i) => !(i % 2) || alike(x, w[i]) || !typed(i) && loose(i)) }
  const t = moments(T.v, t => fits(p.run(t)), want)[0]
  return t === undefined ? null : { reads: String(p.run(t)), others: bits(p.run(t)).some((x, i) => i % 2 && !typed(i) && !alike(x, a[i])) }
}

/** Which part of the date is piece `i` of the text? */
function unit(T, p, was, i) {
  const a = bits(was)[i], n = +a, hits = []
  for (const z of ZONES) {
    const f = z.of(T.v)
    for (let k = 0; k < 7; k++) for (const d of k === 3 ? [1, -1, 12, -12] : [1, -1, 2, -2]) {
      const t = z.to(f.map((x, j) => j === k ? x + d : x)), b = Number.isFinite(t) && t !== T.v && z.of(t).every((x, j) => j === k || x === f[j]) ? bits(p.run(t))[i] : undefined
      if (b === undefined || b === a) continue
      if (!digits(a)) hits.push({ k: k === 1 ? 1 : k === 2 ? 7 : k === 3 ? 3 : -1, f })
      else if (k === 1 && (n === f[1] || n === f[1] + 1)) hits.push({ k, f, from: n - f[1], to: n - f[1] + 11 })
      else if (k === 2 && n === f[2]) hits.push({ k, f, from: 1, to: new Date(Date.UTC(f[0], f[1] + 1, 0)).getUTCDate() })
      else if (k === 2 && was === n && n === new Date(Date.UTC(f[0], f[1], f[2])).getUTCDay()) hits.push({ k: 7, f, from: 0, to: 6 })
      else if (k === 3 && n === f[3]) hits.push({ k, f, from: /[ap]\.?m\b/i.test(was) ? 1 : 0, to: /[ap]\.?m\b/i.test(was) ? 12 : 23 })
      else if (k === 3 && n === (f[3] + 11) % 12 + 1) hits.push({ k, f, from: 1, to: 12 })
      else if (k > 3 && n === f[k]) hits.push({ k, f, from: 0, to: k === 6 ? 999 : 59 })
      else if (k === 0 && (n === f[0] || n === f[0] % 100)) hits.push({ k, f })
      break
    }
  }
  return hits.sort((x, y) => y.k - x.k)[0] || null
}

/** In a long text, only the part around the date. */
const near = (s, i) => s.length <= 90 ? s : (i > 30 ? '…' : '') + s.slice(i > 30 ? i - 30 : 0, i + 60) + (i + 60 < s.length ? '…' : '')

function impossible(T, p, was, want) {
  const m = meant(T, p, was, want), s = String(was); let c = 0; while (c < s.length && s[c] === want[c]) c++
  if (m) return !m.others ? `A date like that reads “${near(m.reads, c)}” here, so type that instead.` : { reads: m.reads, reason: `Its parts have to agree. A date like that reads “${near(m.reads, c)}” here, so type that instead.` }
  const a = bits(was), w = bits(want), like = `A date is always written like “${near(s, c)}” here.`
  if (a.length !== w.length) return like
  let day = 0
  for (let i = 1; i < a.length; i += 2) if (!alike(a[i], w[i])) {
    const x = unit(T, p, was, i)
    if (!x) return `The “${a[i]}” is not the day, the month or any other part of the date itself, so a new date can’t change it.`
    if (!digits(a[i])) return x.k === 7 ? `“${w[i]}” is not a day of the week here.` : x.k === 1 ? `“${w[i]}” is not a month here.` : x.k === 3 ? `“${w[i]}” is not a half of the day here, like “${a[i]}”.` : like
    if (!digits(w[i])) return like
    if (x.k === 2 && +w[i] > 28 && +w[i] <= 31) day = +w[i]
    if (x.to === undefined || +w[i] >= x.from && +w[i] <= x.to) continue
    if (x.k === 2 && x.to < 31 && +w[i] <= 31) return `That month has only ${x.to} days, and the parts of a date have to agree.`
    return `That part is the ${x.k === 7 ? 'day of the week' : UNITS[x.k]}, which ${x.k > 3 && x.k < 7 ? 'go' : 'goes'} from ${x.from} to ${x.to}.`
  }
  return day ? `That month has no day ${day}, and the parts of a date have to agree.` : like
}

/** Why a date can't be made to read `want`: null when the edited part isn't from a date. */
export function dateWhy(n, want) {
  const parts = touched(n, want), from = parts.flatMap(p => [...reads(p)])
  if (!from.length) return null
  let at = null; for (const p of parts) walk(p, x => { if (!at && isDateOp(x) && x.at) at = x.at })
  if (!at) return null
  const found = wanted(n, want)
  if (!found.length) {
    const T = from.find(T => Number.isFinite(T.v))
    const no = T && impossible(T, plan(n, T), n.v, String(want))
    if (no?.reads) return { at, ...no }
    return { at, reason: no || 'This is not a valid date, so there is no day to change.' }
  }
  const moved = found.map(({ T, t }) => Math.min(...ZONES.map(z => { const a = z.of(T.v), b = z.of(t); return a.filter((x, i) => x !== b[i]).length })))
  return { at, reason: Math.min(...moved) > 1 ? 'That moves more than one part of it, and Backwrite found no single number or text in your code that does that. Try changing one part at a time.' : 'Backwrite found no single number or text in your code that moves it there.' }
}
