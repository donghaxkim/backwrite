import { prim } from '../rules.mjs'
export { prim }
export const wait = ms => new Promise(r => setTimeout(r, ms))
// ---- the edits: five per program, by rule ----
const NUM = /\d+(?:\.\d+)?/, WORD = /\p{L}{3,}/u, bump = s => { const d = (s.split('.')[1] || '').length; return (+s + 10 ** -d).toFixed(d) }
/** [kind, which output, what it should read] from the texts and numbers that the plain program shows. */
export function edits(out) {
  const ok = out.map((x, i) => [i, x]).filter(([, x]) => prim(x) && !Number.isNaN(x)), short = ok.filter(([, x]) => String(x).length <= 400), num = short.filter(([, x]) => NUM.test(x)), word = short.filter(([, x]) => typeof x === 'string' && WORD.test(x)), got = [], mid = l => l[Math.floor((l.length - 1) / 2)]
  if (num.length) { const [i, x] = num[0]; got.push(['first', i, String(x).replace(NUM, bump)]) }
  if (word.length) { const [i, x] = mid(word); got.push(['word', i, x.replace(WORD, 'Zebra')]) }
  if (num.length) { const [i, x] = num[num.length - 1], s = String(x), m = [...s.matchAll(/\d+(?:\.\d+)?/g)].pop(), d = (m[0].split('.')[1] || '').length; if (+m[0] < 1e15) got.push(['last', i, s.slice(0, m.index) + (+m[0] ? (+m[0] * 2).toFixed(d) : '7') + s.slice(m.index + m[0].length)]) }
  if (num.length) { const [i, x] = mid(num); got.push(['middle', i, String(x).replace(NUM, bump)]) }
  const long = ok.filter(([, x]) => typeof x === 'string' && WORD.test(x) && x.length <= 5000).sort((a, b) => b[1].length - a[1].length || a[0] - b[0])[0]; if (long) got.push(['longest', long[0], long[1].replace(WORD, 'Zebra')])
  return got.filter(([, i, to], k) => to !== String(out[i]) && got.findIndex(g => g[1] === i && g[2] === to) === k)
}
export const loose = s => String(s).replace(/(\d),(?=\d{3})/g, '$1').replace(/\d+\.?\d*/g, m => String(+m)).replace(/\s+/g, ' ').trim()

