// The rules of README.md, as code. Used by the selection and by the runner.
import crypto from 'crypto'
export const wait = ms => new Promise(r => setTimeout(r, ms))
export const order = (paths, seed = 'backwrite-real') => paths.map(p => [crypto.createHash('sha256').update(seed + p).digest('hex'), p]).sort((a, b) => a[0] < b[0] ? -1 : 1).map(x => x[1])
export const banned = /\brequire\s*\(|^\s*(import|export)\b|\bimport\s*\(|\bprocess\b|\bprompt\s*\(|\balert\s*\(|\bWScript\b|\bnew Worker|XMLHttpRequest|\bfetch\s*\(|\breadline\b|\bdocument\b|\bwindow\b|\bDeno\b|\bBun\b/m
/** Run a program with nothing of Backwrite's. Returns every text and number it printed. */
export async function plain(src, ms = 80) {
  const out = []; let error = null, seed = 0x2f6e2b1; const now = 1767225600000, D = Date
  const M = Object.create(Math, { random: { value: () => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296 } } }); for (const k of Object.getOwnPropertyNames(Math)) if (k !== 'random') Object.defineProperty(M, k, { value: Math[k] })
  const F = new Proxy(D, { construct: (T, a, C) => Reflect.construct(T, a.length ? a : [now], C), apply: () => new D(now).toString(), get: (T, k) => k === 'now' ? () => now : Reflect.get(T, k) })
  const put = (...a) => { out.push(...a) }, con = new Proxy({}, { get: (_, k) => ['log', 'info', 'warn', 'error', 'debug'].includes(k) ? put : () => {} })
  const bad = e => { error ??= 'later: ' + String(e?.message ?? e) }; globalThis.process?.on('unhandledRejection', bad); globalThis.process?.on('uncaughtException', bad)
  try { new Function('console', 'Math', 'Date', src)(con, M, F) } catch (e) { error = String(e?.message ?? e) }
  await wait(ms); globalThis.process?.off('unhandledRejection', bad); globalThis.process?.off('uncaughtException', bad)
  return { error, out }
}
export const prim = x => typeof x === 'string' || typeof x === 'number'
const NUM = /\d+(?:\.\d+)?/, WORD = /\p{L}{3,}/u
const bump = s => { const d = (s.split('.')[1] || '').length; return (+s + 10 ** -d).toFixed(d) }
/** Up to three edits: [kind, which output, what it should read]. */
export function edits(out) {
  const at = out.map((x, i) => [i, x]).filter(([, x]) => prim(x) && String(x).length <= 400 && !Number.isNaN(x)), num = at.filter(([, x]) => NUM.test(x)), word = at.filter(([, x]) => typeof x === 'string' && WORD.test(x)), got = []
  if (num.length) { const [i, x] = num[0]; got.push(['number', i, String(x).replace(NUM, bump)]) }
  if (word.length) { const [i, x] = word[Math.floor((word.length - 1) / 2)]; got.push(['word', i, x.replace(WORD, 'Zebra')]) }
  if (num.length) { const [i, x] = num[num.length - 1], s = String(x), all = [...s.matchAll(/\d+(?:\.\d+)?/g)], m = all[all.length - 1], d = (m[0].split('.')[1] || '').length, to = s.slice(0, m.index) + (+m[0] ? (+m[0] * 2).toFixed(d) : '7') + s.slice(m.index + m[0].length); if (Math.abs(+m[0]) < 1e15) got.push(['last', i, to]) }
  return got.filter(([, i, to], k) => to !== String(out[i]) && got.findIndex(g => g[1] === i && g[2] === to) === k)
}
