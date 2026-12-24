// Reads a typed text back into the number that a format would show that way.
//
// A format is any function from a number to text: toFixed(2), toString(16), Intl.NumberFormat with any options. None of
// them has an inverse in the language, so the format itself is asked. A few numbers with known digits show which signs it
// uses (base, decimal mark, grouping, digits). Then the typed digits are tried at every scale a format may use (as they
// stand, as a percentage, as thousands, millions...), and a number only counts if the format shows it as the typed text.
//
// "As the typed text" leaves room for the ways people write one and the same number, and for nothing else:
//  - zeros at the end of the decimals ("$600" for "$600.00") and a missing 0 before them (".5");
//  - no grouping where the format groups, or ordinary grouping where it doesn't ("1200" and "1,200");
//  - a currency, a unit or a % left off; spaces left out; a look-alike sign (¥ and ￥, - and −, a plain space).
// Other digits, a rounding, another base, a sign, brackets, a leading zero or an M for millions always have to agree.
import { isBig, readBig } from './bigint.js'

const attempt = f => { try { return f() } catch { return undefined } }
/** Signs that look alike, written one way. Marks that only set the direction of the text are left out. */
export const plainSigns = s => String(s).replace(/[\u200e\u200f\u061c]/g, '').replace(/[\s\u00a0\u202f]/g, ' ').replace(/[\u2212\u2010\u2011]/g, '-').replace(/\uffe5/g, '\u00a5').replace(/\u2019/g, "'")
const quote = c => c.replace(/[\\\]^-]/g, '\\$&')

const known = new WeakMap()
/** What the texts of this format look like. */
export function look(f) {
  let k = known.get(f)
  if (k) return k
  const show = x => plainSigns(attempt(() => f(x)) ?? '')
  k = { base: 10, zero: 48, dec: null, group: null }
  known.set(f, k)
  if (show(10) !== '10') for (let r = 2; r <= 36; r++) if (show(r) === '10' && show(r * r + 1) === '101') { k.base = r; return k }
  const one = show(1)
  if (!/\d/.test(one)) { const d = one.match(/\p{Nd}/gu); if (d) k.zero = Math.max(...d.map(c => c.codePointAt(0))) - 1 }
  // Below a thousand only a decimal mark can stand between two digits, so what else stands there groups them.
  const between = x => (latin(show(x), k).match(/\d[^\d\p{L}]+(?=\d)/gu) || []).map(s => s.slice(1)).filter(s => s.length === 1)
  // 1 is 1E0 in scientific notation, whatever a language writes there.
  k.power = latin(one, k).match(/^\D*1(?:[^\d\p{L}]0+)?(\D*[\p{L}\p{S}](?:10\^?)?)0\D*$/u)?.[1]
  const js = /^1(\.0+)?e\+21$/.test(show(1e21))
  k.dec = js ? '.' : between(1.2345)[0] ?? null
  k.group = js ? ',' : [...between(1234567), ...between(12345)].find(c => c !== k.dec) ?? { '.': ',', ',': '.' }[k.dec] ?? null
  if (k.group) k.dec ??= { ',': '.', '.': ',', ' ': ',' }[k.group] ?? '.'
  return k
}
const latin = (s, k) => k.zero === 48 ? s : [...s].map(c => { const d = c.codePointAt(0) - k.zero; return d >= 0 && d < 10 ? String(d) : /\d/.test(c) ? '\ufffd' : c }).join('')

/** A text in pieces: what stands before the number, its whole part, its decimals, its exponent, what stands after. */
export function split(text, k) {
  const g = k.group ? quote(k.group) : '', d = k.dec ? quote(k.dec) : ''
  k.shape ??= new RegExp(`^(\\D*?)(${d ? `(?:[${d}])?` : ''}\\d(?:[\\d${g}${d}]*\\d)?)(?:(?:[eE]${k.power ? '|' + k.power.replace(/[^\p{L}\d]/gu, '\\$&') : ''})([-+]?\\d+))?(\\D*)$`)
  const m = latin(plainSigns(text), k).match(k.shape); if (!m) return null
  const [whole, part = '', more] = k.dec ? m[2].split(k.dec) : [m[2]]
  if (more !== undefined || /\D/.test(part)) return null
  return { before: m[1], whole, part, exp: m[3] === undefined ? null : +m[3], after: m[4] }
}
const three = /^[1-9]\d{0,2}(\D\d{3})+$/
/** Is `t`, as typed, the same number written the same way as `p`, as shown? */
function agree(t, p, k, drop) {
  const digits = s => k.group ? s.split(k.group).join('') : s
  const sides = (a, b) => a === b || a === b.replace(/ /g, '') || drop && a === b.replace(/[^-+()]/g, '')
  return t.exp === p.exp && t.part.replace(/0+$/, '') === p.part.replace(/0+$/, '') && sides(t.before, p.before) && sides(t.after, p.after)
    && (t.whole === p.whole || t.whole === '' && p.whole === '0'
      || digits(t.whole) === digits(p.whole) && (digits(t.whole) === t.whole || digits(p.whole) === p.whole && three.test(t.whole)))
}
/** Are these the same number in this format, with only the freedom described above? Also for a piece cut out of such a text. */
export function alike(f, typed, shown) {
  if (typed === shown) return true
  const k = look(f), t = k.base === 10 && split(typed, k), p = t && split(shown, k)
  return !!p && agree(t, p, k, true)
}

/** The number in base `r`, or NaN. */
function inBase(text, r) {
  const m = text.match(/^(-?)([0-9a-z]+)(?:\.([0-9a-z]+))?$/); if (!m) return NaN
  const digit = c => { const d = parseInt(c, 36); return d < r ? d : NaN }
  let v = 0, low = 0
  for (const c of m[2]) v = v * r + digit(c)
  for (const c of [...m[3] || ''].reverse()) low = (low + digit(c)) / r
  return (m[1] ? -1 : 1) * (v + low)
}
const SCALES = [0, -2, 3, 6, 9, 12, 15, 4, 8, 5, 7, 10, 11, 13, 14]

/**
 * The number that `f` shows as `typed`: { v, shown }, where `shown` is exactly what `f` makes of it. Null when there is none.
 */
export function readBack(f, typed) {
  const k = look(f), show = v => attempt(() => f(v))
  if (k.base !== 10) { const v = inBase(typed, k.base); return Number.isFinite(v) && show(v) === typed ? { v, shown: typed } : null }
  const t = split(typed, k); if (!t) return null
  const digits = (k.group ? t.whole.split(k.group).join('') : t.whole) || '0'
  let near = null
  for (const e of SCALES) for (const sign of ['', '-']) {
    const v = Number(`${sign}${digits}.${t.part || 0}e${(t.exp || 0) + e}`), shown = Number.isFinite(v) ? show(v) : undefined
    if (shown === typed) return { v, shown }
    if (near || shown === undefined) continue
    const p = split(shown, k); if (p && agree(t, p, k, e <= 0)) near = { v, shown }
  }
  return near
}
/** A number typed over a bare number. NaN when it isn't one. */
export const typedNumber = text => readBack(String, String(text).trim())?.v ?? exactly(text)
/** A number is kept to about 17 digits. Typed with that many or more, it is the nearest one that can be kept, though it reads back with another last digit. */
export const exactly = text => { const t = String(text).trim().replace(/^\u2212/, '-'), v = Number(t); return /^-?\d+\.\d+(e[-+]?\d+)?$/i.test(t) && Number.isFinite(v) && t.replace(/e.*$/i, '').replace(/^-?0*\.?0*|\./g, '').length >= 17 ? v : NaN }
/** Why a text typed over a number can't be read as one. */
export function unread(text, whole) {
  const t = plainSigns(text).trim(), v = Number(t.replace(/[,_ ](?=\d{3})/g, ''))
  if (Math.abs(v) === Infinity && /\d/.test(t)) return `“${t}” is larger than the largest number JavaScript can hold, which is about 1.8e+308.`
  if (v === 0 && /[1-9]/.test(t.replace(/e.*$/i, ''))) return `“${t}” is closer to 0 than any number JavaScript can hold.`
  return /^\D{0,3}\d/.test(t) ? `This output is a ${whole ? 'whole ' : ''}number, and Backwrite can't read “${t.slice(0, 60)}” as one.` : `This output is a ${whole ? 'whole ' : ''}number, so it needs a ${whole ? 'whole ' : ''}number.`
}

/** Goal for a shown number: { target, accept }, with `fair` false when only a real run can tell whether the text comes out as typed. */
export function numberGoal(n, text) {
  const goal = (r, fair) => ({ num: n.num, target: r.v, accept: x => x !== undefined && attempt(() => n.f(x)) === r.shown, ...(!fair && { fair }) })
  const read = isBig(n.num.v) ? readBig : readBack, r = read(n.f, text); if (r) return goal(r, true)
  // Something further on may fill it up to a width or group its digits, though there was nothing to do for today's number.
  const bare = text.replace(/^( +|0+)(?=[\da-z])/, '').replace(/ +$/, ''), loose = three.test(bare.split(/[.,](?=\d{1,2}$)/)[0]) ? bare.replace(/[ '_](?=\d{3})/g, '') : bare
  const s = loose !== text && read(n.f, loose)
  return s ? goal(s, false) : null
}

/**
 * "1,140.00" made with toFixed(2).replace(/…/g, ","): pieces of one shown number with other signs put between them.
 * With more or fewer digits the pieces fall elsewhere, so take the signs out again and read the whole.
 */
export function regrouped(parts, shown, text, d) {
  let at = 0
  const starts = parts.map(p => { const x = at; at += p.v.length; return x })
  for (let i = 0; i < parts.length; i++) {
    const src = parts[i].t === 'sub' && parts[i].s === 0 && parts[i].src
    if (!src || src.t !== 'fmt') continue
    const signs = new Map(); let end = parts[i].e, last = i, put = '', ok = true
    for (let j = i + 1; j < parts.length && end < src.v.length; j++) {
      const p = parts[j]
      if (p.t !== 'sub' || p.src !== src || p.s < end) { put += p.v; continue }
      const gone = src.v.slice(end, p.s)
      if (!put || /\d/.test(put) || signs.has(put) && signs.get(put) !== gone) { ok = false; break }
      signs.set(put, gone); put = ''; end = p.e; last = j
    }
    const from = starts[i], to = starts[last] + parts[last].v.length
    if (!ok || !signs.size || end !== src.v.length || d.s < from || d.e > to) continue
    let typed = text.slice(from, text.length - (shown.length - to)).replace(/(\d)([., '_])(?=\d{3}(?!\d))/g, (m, a, c) => signs.has(c) ? m : a)
    typed = typed.split(/(\d+)/).map(s => signs.get(s) ?? s).join('')
    const r = (isBig(src.num.v) ? readBig : readBack)(src.f, typed)
    if (r) return [{ num: src.num, target: r.v, accept: x => x !== undefined && attempt(() => src.f(x)) === r.shown, fair: false }]
  }
  return []
}

/** A text such as "33" or "0x1F" that a program reads as a number, written so that it reads as `x`. The length is kept where it can be. */
export function respell(text, x, read, plain = String(x)) {
  if (read.spell) return read.spell(x, text)
  const good = s => attempt(() => read(s)) === x
  const decimal = text.replace(/[-+]?(\d[\d.]*|\.\d+)(e[-+]?\d+)?/i, () => plain)
  if (good(decimal) || !isBig(x) && !Number.isInteger(x)) return decimal
  const mark = text.match(/^\s*[-+]?0([xob])/i), r = mark ? { x: 16, o: 8, b: 2 }[mark[1].toLowerCase()] : attempt(() => read('10'))
  if (!(r >= 2 && r <= 36) || r === 10) return decimal
  const digits = r > 10 ? '[0-9a-z]+' : '[0-9]+'
  const s = text.replace(new RegExp(`^(\\s*)[-+]?(0[xob])?(${digits})`, 'i'), (m, a, b = '', c) => {
    const w = (x < 0 ? -x : x).toString(r).padStart(c.length, '0')
    return a + (x < 0 ? '-' : '') + b + (/[A-Z]/.test(c) ? w.toUpperCase() : w)
  })
  return good(s) ? s : decimal
}
