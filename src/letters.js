// Between a letter and its number: "A".charCodeAt(0) is 65, and String.fromCharCode(65) is "A".
//
// The number of one letter can be changed by changing that letter, which is what a person means when they retype a letter
// that came out of a cipher. A number made from many letters of one text (a checksum, a hash) is another matter: any letter
// could be bent until it fits, so none is offered.
import { mk, slice } from './runtime.js'
import { textSource } from './solve.js'

const visible = /^[!-~ ]$/, odd = /[\p{C}\p{Z}]/u
/** The letter with number `x`, if it is one that could stand in for `was`. */
const spell = (x, was) => {
  if (!Number.isInteger(x) || x < 0 || x > 0x10ffff) return null
  const s = String.fromCodePoint(x)
  return visible.test(was) ? visible.test(s) ? s : null : odd.test(s) && s !== ' ' ? null : s
}
const code = Object.assign(s => s.codePointAt(0), { spell })
export const isLetter = n => n.t === 'parse' && n.f === code

/** What charCodeAt or codePointAt gives for a traced text, or undefined when it can't be tied to one letter. */
export function letterCode(n, i, v) {
  i = Math.trunc(i) || 0
  if (!(v >= 0)) return undefined
  const s = slice(n, i, i + (v > 0xffff ? 2 : 1))
  return s.t !== 'k' && code(s.v) === v && !(v >= 0xd800 && v < 0xe000) ? mk('parse', v, { str: s, f: code }) : undefined
}
/** A number that is nothing but the number of one letter: that letter. */
export const letterOf = n => isLetter(n) ? n.str : null

/** Of the letters that feed a value, those that could each be what is meant: no two from one text. */
export function single(letters) {
  const by = new Map()
  for (const l of letters) { const s = textSource(l.str); by.set(s, by.has(s) ? null : l) }
  return [...by.values()].includes(null) || by.size > 2 ? [] : [...by.values()]
}
