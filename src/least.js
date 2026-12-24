// Steps that give the same answer for many numbers: `x & 255`, `x >> 8`, `x % 60`. Asked for another answer, any of those
// numbers would do, and most of them are silly: 119 & 255 is 119, and -530 & 255 is 238, but a person writes 238. What is
// kept here is everything that the step throws away, so that only what shows changes:
//   &          the bits outside the mask stay as they are         21554 & 3840: only the four bits in the mask change
//   | with k   the bits that k sets anyway stay as they are
//   >> and >>> the bits that fall off stay as they are            0x5432 >> 8, one more: 0x5532
//   << and ^ ~ nothing is thrown away, or only what fell off the top
//   %          as many whole times as before, and the same sign   135 % 60, 20 instead of 15: 140, not 200
//   |0 floor round trunc ceil, toFixed: the answer itself, which is the shortest one there is
// Bits are those of a 32-bit number. A number too long for that keeps the part above it.
/** `n` is what 32 bits say. Written the way `c` is: -7 stays below zero, 0xff00ff00 above, and 2 ** 40 + 5 keeps its 2 ** 40. */
function like(n, c) {
  if (c >= -(2 ** 31) && c < 2 ** 31) return n | 0
  const low = c >= 0 ? c % 2 ** 32 : (c % 2 ** 32 + 2 ** 32) % 2 ** 32
  return c - low + (n >>> 0)
}
/** Can the number be told from its bits? A fraction loses its end, which is fine; NaN and the like have none. */
const bits = (t, o) => Number.isInteger(t) && Number.isInteger(o) && t >= -(2 ** 31) && t < 2 ** 32

/** step -> (wanted, which side is looked for, the other side, today's number) => the nearest number in meaning, or NaN. */
export const LEAST = {
  '&': (t, i, o, c) => bits(t, o) && !(t & ~o) ? like(c & ~o | t, Math.trunc(c)) : NaN,
  '|': (t, i, o, c) => o === 0 ? t : bits(t, o) && (t & o) === (o | 0) ? like(t & ~o | c & o, Math.trunc(c)) : NaN,
  '^': (t, i, o, c) => bits(t, o) ? like(t ^ o, Math.trunc(c)) : NaN,
  '~': t => ~t,
  '>>': (t, i, o, c) => i || !bits(t, o) ? NaN : (o & 31) === 0 ? t : like(t << o | c & (1 << o) - 1, Math.trunc(c)),
  '>>>': (t, i, o, c) => i || !bits(t, o) ? NaN : (o & 31) === 0 ? t : like(t << o | c & (1 << o) - 1, Math.trunc(c)),
  '<<': (t, i, o, c) => { if (i || !bits(t, o)) return NaN; const s = o & 31, top = s ? c & ~(-1 >>> s) : 0; return like(t >>> s | (c >= 0 && c < 2 ** (32 - s) ? 0 : top), Math.trunc(c)) },
  '%': (t, i, o, c) => { if (i) return NaN; const whole = Math.trunc(c / o) * o; return Math.abs(t) < Math.abs(o) && (!whole || !t || t < 0 === whole < 0) ? whole + t : NaN },
}

const LOSSY = /^(&|\||\^|~|<<|>>>?|%)$/
/** Does one of these steps stand between the two? `dep` says which pieces depend on the number that is looked for. */
export const lossy = (order, dep) => order.some(n => n.t === 'op' && LOSSY.test(n.op) && !(n.args.length === 2 && n.args[1].v === 0 && n.op !== '%') && dep(n))

/** When the way back is not one straight line, such as the turned bits of `x << 5 | x >>> 27`: the nearest number that has one
 *  or two other bits, or null. */
export function flips(c, ok) {
  if (!Number.isInteger(c) || Math.abs(c) >= 2 ** 31) return null
  const width = Math.min(31, Math.max(8, 32 - Math.clz32(Math.abs(c)) + 1)), all = []
  for (let i = 0; i < width; i++) { all.push(c ^ 1 << i); for (let j = 0; j < i; j++) all.push(c ^ 1 << i ^ 1 << j) }
  return all.filter(x => x >= 0 === c >= 0).sort((a, b) => Math.abs(a - c) - Math.abs(b - c)).find(ok) ?? null
}
