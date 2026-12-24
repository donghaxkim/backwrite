// The only place that decides which source edit to prefer.
// Kept separate on purpose: pass your own `choose`, or 'ask' to never pick automatically.
const ROLE = { data: 0, setting: 0.35, named: 0.8, arg: 0.8, formula: 3.6, seed: 6 }
const digits = x => String(Math.abs(x)).replace(/e.*/, '').replace('.', '').replace(/^0+|0+$/g, '').length

/** What a change costs for moving many outputs at once. */
export const spread = c => 0.4 * Math.log2(Math.max(c.reach, 1))

/** What a change costs for making a number longer. A drag always does that, so it says nothing about what was meant,
 *  except for small whole numbers: a side, an index or a count is not meant to become 1.28. */
export const rough = c => Math.abs(c.from) < 10 ? 0 : (Number.isInteger(c.from) && !Number.isInteger(c.to) ? 1.5 : 0) + 0.3 * Math.min(Math.max(digits(c.to) - Math.max(digits(c.from), 2), 0), 5)

/** Whole numbers of any size are weighed as ordinary ones. */
const light = x => typeof x === 'bigint' ? Math.max(-1e300, Math.min(1e300, Number(x))) : x

export function score(c) {
  if (c.date) return c.cost + (ROLE[c.role] ?? 1) + spread(c) + 0.35 * Math.log2(1 + (c.depth || 0))
  if (c.kind === 'text') return 0
  const { role } = c, from = light(c.from), to = light(c.to)
  let s = ROLE[role] ?? 1
  if (Number.isInteger(from) && !Number.isInteger(to)) s += 1.5
  s += 0.3 * Math.min(Math.max(digits(to) - Math.max(digits(from), 2), 0), 5)
  s += spread(c)
  s += 0.35 * Math.log2(1 + (c.depth || 0))
  s += from === 0 ? (role === 'data' ? 0.5 : 3) : to === 0 || Math.sign(from) !== Math.sign(to) ? 2 : Math.min(Math.abs(Math.log(to / from)), 3)
  return s
}
export function rank(list) {
  for (const c of list) c.score = score(c)
  return list.sort((a, b) => Math.abs(a.score - b.score) > 1e-9 ? a.score - b.score : Math.abs(light(b.from)) - Math.abs(light(a.from)) || a.start - b.start)
}
