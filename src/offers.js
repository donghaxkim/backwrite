// "Paris to Paris" with only the first one retyped can't be done: it is one word in the code, shown twice. But there is an
// edit close by, "change both", and that is likely what was meant. The same goes for "Fri Dec 20" with the 20 made 21: the
// day after is a Saturday. Neither may be done unasked, since the output would then not read as typed. So the refusal
// comes with choices that say what the whole output would read, and picking one does exactly that or nothing.
import { flat, u } from './runtime.js'
import { diff, human } from './solve.js'

const bits = s => String(s).split(/(\d+(?:\.\d+)?|\p{L}+)/u)
const number = s => /^\d/.test(s), alike = (a, b) => a === b || number(a) && number(b) && +a === +b
const loose = s => s.replace(/\s+/g, ' ')

/** Does `says` have everything that was typed, in its place, and is all else as it was but for values that came along? Gives how many did, or 0. */
export function along(was, asked, says) {
  if (says === asked || says === was) return 0
  const a = bits(was), b = bits(asked), c = bits(says); let more = 0, typed = 0
  if (a.length === b.length && a.length === c.length) {
    const fits = a.every((x, i) => {
      if (!alike(x, b[i])) { typed++; return alike(b[i], c[i]) }
      if (alike(x, c[i])) return true
      if (i % 2) { more++; return true }
      return loose(x) === loose(c[i])
    })
    if (fits && typed) return more
  }
  // Several words, or none, where there was one: every copy of the old text became the new one.
  const d = diff(was, asked), word = /[\p{L}\p{N}]/u; let { s, e } = d
  while (s > 0 && word.test(was[s - 1])) s--
  while (e < was.length && word.test(was[e])) e++
  const old = was.slice(s, e), now = asked.slice(s, asked.length - (was.length - e)), n = old ? was.split(old).length - 1 : 0
  return n > 1 && word.test(old) && was.split(old).join(now) === says ? n - 1 : 0
}

/** From changes that were tried and what each made the output read, the ones to offer: { ...change, reads }. */
export function offers(was, asked, tried) {
  if (typeof was !== 'string') return []
  const out = new Map()
  for (const { c, says, count } of tried) {
    if (typeof says !== 'string' || count || says.length > 2000 || c.kind === 'number' && String(c.to).replace(/\D/g, '').length > 12) continue
    const more = along(was, String(asked), says); if (more && !out.has(says)) out.set(says, { ...c, reads: says, more_: more })
  }
  return [...out.values()].sort((a, b) => a.more_ - b.more_).slice(0, 3).map(({ more_, ...c }) => c)
}

/** "2 day ago" typed over "1 day ago": how the code writes the number that was typed, when only words around it differ. */
export function spelled(p, now) {
  const x = human(now), attempt = f => { try { return f() } catch { return undefined } }
  const ways = p.t === 'fmt' && !p.plain && typeof p.num.v === 'number' ? [p.f] : p.t === 'fn' ? p.args.filter(a => typeof a.v === 'number').map(a => y => p.f(...p.args.map(b => b === a ? y : b.v))) : []
  if (Number.isFinite(x) && /\p{L}/u.test(p.v)) for (const f of ways) for (const y of [x, -x]) { const s = attempt(() => f(y)); if (typeof s === 'string' && along(p.v, now, s)) return s }
  return null
}

/** The number format or literal that a piece was cut or padded from. */
export const root = n => { while (n.src && n.t !== 'fmt') n = n.src; return n }
/** Were the zeros in front of this put there to fill it up, as by `padStart(2, "0")`? */
const filled = n => { for (; n; n = n.src) if (n.t === 'pad') return /^0+$/.test(u(n.pad)) ; return false }
/** "7" typed where the code writes "7.00" or "07": the same text but for zeros that a number format put behind the point, or a filling in front? */
export function zeros(node, shown, typed) {
  const a = bits(shown), b = bits(typed); if (!node || a.length !== b.length) return false
  let at = 0, any = false
  const spans = a.map(x => [at, at += x.length]), parts = []; at = 0
  for (const p of flat(node)) parts.push([at, at += p.v.length, p])
  return a.every((x, i) => {
    if (x === b[i]) return true
    if (!number(x) || !number(b[i]) || +x !== +b[i]) return false
    const front = !x.startsWith(b[i]); if (front && !x.endsWith(b[i])) return false
    const [from, to] = front ? [spans[i][0], spans[i][1] - b[i].length] : [spans[i][0] + b[i].length, spans[i][1]], made = parts.filter(([s, e]) => e > from && s < to).map(([, , p]) => p)
    return any = made.length > 0 && made.some(p => front ? filled(p) : root(p).t === 'fmt' && !root(p).plain)
  }) && any
}
/** How many separate things in this text use a literal. The two halves of one split number are one. */
export const uses = (node, has) => new Set(flat(node).filter(has).map((p, i) => root(p).t === 'fmt' ? root(p) : i)).size
