// What else an edit did: outputs that read differently, that are gone, or that are new.
//
// Outputs are numbered per place in the code. When a line prints less often, all that come after the missing one move up a
// number, so there the two lists are laid side by side first. Otherwise the wrong ones would be called gone.
const site = key => key.slice(0, key.lastIndexOf(':') + 1) || key
const group = keys => { const m = new Map(); for (const k of keys) { const s = site(k); if (!m.has(s)) m.set(s, []); m.get(s).push(k) } return m }

/** Pairs of what was and what is: [old key, new key], with undefined where one has no other half. */
function align(a, b, before, after) {
  const eq = (i, j) => before.get(a[i]) === after.get(b[j]), out = [], n = a.length, m = b.length
  const side = (i, i2, j, j2) => { for (; i < i2 || j < j2; i++, j++) out.push([i < i2 ? a[i] : undefined, j < j2 ? b[j] : undefined]) }
  let s = 0, e = 0
  while (s < n && s < m && eq(s, s)) s++
  while (e < n - s && e < m - s && eq(n - 1 - e, m - 1 - e)) e++
  side(0, s, 0, s)
  const N = n - e, M = m - e; let i = s, j = s
  if ((N - s) * (M - s) <= 250000) {
    // The longest run of equal ones, in order.
    const w = M - s + 1, best = new Uint32Array((N - s + 1) * w), at = (i, j) => (i - s) * w + j - s
    for (let x = N - 1; x >= s; x--) for (let y = M - 1; y >= s; y--) best[at(x, y)] = eq(x, y) ? best[at(x + 1, y + 1)] + 1 : Math.max(best[at(x + 1, y)], best[at(x, y + 1)])
    let x = s, y = s
    while (x < N && y < M) if (eq(x, y)) { side(i, x, j, y); out.push([a[x], b[y]]); i = ++x; j = ++y } else if (best[at(x + 1, y)] >= best[at(x, y + 1)]) x++; else y++
  }
  side(i, N, j, M)
  for (let k = e; k > 0; k--) out.push([a[n - k], b[m - k]])
  return out
}

/**
 * `before` and `after` map each output's key to what it reads; their `there` maps the ones that are really on show to their
 * kind. `was` and `now` are the keys of the output that was edited. Returns a list of { key, from, to }, where `from` is
 * undefined for a new output and `to` for one that is gone, and `note`: the gone and new ones in words, or ''.
 */
export function compare(before, after, was, now = was) {
  const also = [], A = group(before.keys()), B = group(after.keys()), gone = [], came = []
  const add = (k, l) => {
    if (k === was && l === now) return
    const from = k === undefined ? undefined : before.get(k), to = l === undefined ? undefined : after.get(l)
    if (from === to) return
    also.push({ key: l ?? k, from, to })
    if (l === undefined) gone.push(k); else if (k === undefined) came.push(l)
  }
  for (const s of new Set([...A.keys(), ...B.keys()])) {
    const a = A.get(s) || [], b = B.get(s) || []
    if (a.length === b.length && a.every(k => after.has(k))) { for (const k of a) if (k !== now) add(k, k); continue }
    const on = (l, m, own) => l.filter(k => k === own || m.there.has(k)), x = on(a, before, was), y = on(b, after, now), i = x.indexOf(was), j = y.indexOf(now)
    // The edited one is itself, whatever it reads now.
    const parts = i >= 0 && j >= 0 ? [[x.slice(0, i), y.slice(0, j)], [x.slice(i + 1), y.slice(j + 1)]] : [[x, y]]
    for (const [p, q] of parts) for (const [k, l] of align(p, q, before, after)) add(k, l)
  }
  return { also, note: [words(gone, before, after, now, 'no longer shown'), words(came, after, before, was, 'now shown as well')].filter(Boolean).join(' ') }
}

const short = s => { s = s.trim().replace(/\s*\n\s*/g, ' ⏎ '); return s.length > 40 ? s.slice(0, 39) + '…' : s }
/** “Hi” is no longer shown. When the same words can still be seen elsewhere, it says that only one of them is. */
function words(keys, mine, other, own, what) {
  const still = new Set([...other.there.keys()].filter(k => k !== own).map(k => other.get(k))), edited = other.get(own)
  const names = keys.filter(k => /^(text|log|return)$/.test(mine.there.get(k)) && (mine.get(k).trim() || mine.there.get(k) === 'log')).map(k => {
    const t = mine.get(k); return !t.trim() ? 'an empty line' : (still.has(t) || t === edited ? 'one ' : '') + `“${short(t)}”`
  })
  if (!names.length) return ''
  const list = names.length > 3 ? [...names.slice(0, 2), `${names.length - 2} other outputs`] : names
  const said = (list.length > 1 ? list.slice(0, -1).join(', ') + ' and ' : '') + list[list.length - 1]
  return said[0].toUpperCase() + said.slice(1) + (names.length > 1 ? ' are ' : ' is ') + what + '.'
}
