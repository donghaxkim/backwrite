// Whose is a character typed between two pieces? "3, " + 7 with a 1 typed before the 7 could be a longer label (", 1") or
// a bigger number. On screen both look right, but nobody types a digit against a number to change the label. So what is
// typed right against a number or a word belongs to it, and the piece next door may not take it, even if the number
// can't change: then the edit is refused. The label keeps everything else: "Total 5" to "Total: 5", "5px" to "5 px".
const WORD = /[\p{L}\p{N}_]/u, DIGIT = /\d/, OPEN = /[\s(:=,;[\p{Sc}]/u

/** Piece `i` of a text would now read `now`. Does that take something that belongs to a piece beside it? */
export function takes(parts, i, now) {
  const p = parts[i], was = p.v, left = parts[i - 1], right = parts[i + 1]
  if (p.num || !now || now === was) return false
  if (right) {
    const c = now[now.length - 1], own = was[was.length - 1], next = right.v[0], fresh = c !== own || now.length > was.length && now.endsWith(was.slice(-1)) && now.startsWith(was)
    const before = now.length > 1 ? now[now.length - 2] : left ? left.v[left.v.length - 1] : ''
    const number = DIGIT.test(next) || right.num
    if (number && fresh) {
      if (DIGIT.test(c) && (!DIGIT.test(own) || /(^|\D)0+$/.test(was))) return true
      if (/[-\u2212.]/.test(c) && DIGIT.test(next) && (!before || OPEN.test(before))) return true
    }
    // "-$5" is a smaller amount, not another sign for dollars.
    if (number && /(^|[\s(:=,;])[-\u2212]\p{Sc}$/u.test(now) && !/[-\u2212]\p{Sc}$/u.test(was)) return true
    if (!right.num && fresh && WORD.test(next) && WORD.test(c) && !WORD.test(own)) return true
  }
  if (left) {
    const c = now[0], own = was[0], last = left.v[left.v.length - 1], fresh = c !== own || now.length > was.length && now.endsWith(was)
    if (left.num || DIGIT.test(last)) {
      if (DIGIT.test(c) && fresh && !DIGIT.test(own)) return true
      if (DIGIT.test(last) && /^[.,]\d/.test(now) && !/^[.,]\d/.test(was)) return true
      if (/(^|\D)\d{1,3}$/.test(left.v) && /^[\s'_]\d{3}(?!\d)/.test(now) && !/^[\s'_]\d/.test(was)) return true
    }
    if (!left.num && fresh && WORD.test(last) && WORD.test(c) && !WORD.test(own)) return true
  }
  return false
}
/** The same for a change to one literal, wherever it is shown in this text. */
export const takesAny = (parts, g) => !!g.lit && typeof g.text === 'string' && !g.key && parts.some((p, i) => p.t === 'lit' && p.id === g.lit.id && takes(parts, i, g.text))
