// The only place that decides which source edit to prefer.
// Kept separate on purpose: pass your own `choose`, or 'ask' to never pick automatically.
const ROLE = { data: 0, named: 0.8, arg: 0.8, formula: 2.6, seed: 6 }
const digits = x => String(Math.abs(x)).replace(/e.*/, '').replace('.', '').replace(/^0+|0+$/g, '').length

/** What a change costs for moving many outputs at once. */
export const spread = c => 0.4 * Math.log2(Math.max(c.reach, 1))

export function score(c) {
  if (c.kind === 'text') return 0
  const { from, to, role } = c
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
  return list.sort((a, b) => Math.abs(a.score - b.score) > 1e-9 ? a.score - b.score : Math.abs(b.from) - Math.abs(a.from) || a.start - b.start)
}
