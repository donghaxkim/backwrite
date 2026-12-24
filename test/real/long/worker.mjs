// One console program in a process of its own. argv: file, then "check" (plain, twice), "plain" (time and memory), "why" (what goes wrong) or "run".
import fs from 'fs'; import { edits, prim, loose, wait } from './edits.mjs'
const [, , file, mode] = process.argv, src = fs.readFileSync(file, 'utf8'), say = x => { process.stdout.write('\n@@' + JSON.stringify(x) + '\n') }
const shown = l => l.map(x => prim(x) || typeof x === 'boolean' || x == null ? String(x) : typeof x), mb = () => Math.round(process.resourceUsage().maxRSS / 1024)
let late = null; for (const k of ['unhandledRejection', 'uncaughtException']) process.on(k, e => { late ??= String(e?.message ?? e) })
/** As in ../rules.mjs, but it says how long the program took. */
async function plain(src, ms) {
  const out = []; let error = null, seed = 0x2f6e2b1; const now = 1767225600000, D = Date; late = null
  const M = Object.create(Math, { random: { value: () => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296 } } }); for (const k of Object.getOwnPropertyNames(Math)) if (k !== 'random') Object.defineProperty(M, k, { value: Math[k] })
  const F = new Proxy(D, { construct: (T, a, C) => Reflect.construct(T, a.length ? a : [now], C), apply: () => new D(now).toString(), get: (T, k) => k === 'now' ? () => now : Reflect.get(T, k) })
  const put = (...a) => { out.push(...a) }, con = new Proxy({}, { get: (_, k) => ['log', 'info', 'warn', 'error', 'debug'].includes(k) ? put : () => {} }), t = performance.now()
  try { new Function('console', 'Math', 'Date', src)(con, M, F) } catch (e) { error = String(e?.message ?? e) }
  const took = Math.round(performance.now() - t); await wait(ms); return { error: error ?? late, out, took }
}
if (mode === 'check') { const a = await plain(src, 100), b = a.error ? a : await plain(src, 400); say({ error: a.error || b.error, same: JSON.stringify(shown(a.out)) === JSON.stringify(shown(b.out)), n: a.out.filter(prim).length, edits: a.error ? 0 : edits(a.out).length }) }
else if (mode === 'plain') { const a = await plain(src, 100); say({ plainMs: a.took, plainMB: mb() }) }
else if (mode === 'why') { // where a traced run stops, and which outputs differ
  const { run } = await import('../../../src/index.js'), base = await plain(src, 100), p = run(src); await wait(100); const A = shown(base.out), B = shown(p.logged.map(o => o.value))
  say({ error: p.error ? String(p.error.stack).split('\n').slice(0, 14) : null, mismatch: p.error ? null : p.mismatch(), n: [A.length, B.length], differ: A.map((x, i) => [i, x.slice(0, 300), B[i]?.slice(0, 300)]).filter(x => x[1] !== B[x[0]]?.slice(0, 300)).slice(0, 6) })
} else {
  const { run } = await import('../../../src/index.js'), base = await plain(src, 100), list = edits(base.out)
  let p; const t = Date.now(); try { p = run(src) } catch (e) { say({ load: 'CRASH', said: String(e.stack).slice(0, 600) }); process.exit() }
  const ms = Date.now() - t; await wait(100); const seen = p.logged.map(o => o.value), bad = p.error ? 'traced run fails: ' + p.error.message : p.mismatch(), A = shown(base.out), B = shown(seen), same = JSON.stringify(A) === JSON.stringify(B)
  say({ load: bad ? 'NOTICED' : same ? 'ok' : 'DIFFERENT', said: bad || (same ? undefined : JSON.stringify([A.length, B.length, A.map((x, i) => [i, x, B[i]]).filter(x => x[1] !== x[2]).slice(0, 3)]).slice(0, 600)), ms, tracedMB: mb(), outputs: seen.length, plan: list.length })
  if (!bad && same) for (const [k, [kind, i, to]] of list.entries()) {
    const e = { kind, i, from: String(base.out[i]).slice(0, 1500), to: to.slice(0, 1500) }
    try {
      const q = k ? run(src) : p; if (k) await wait(100); const t = Date.now(), r = await q.editLater(q.logged[i].key, typeof base.out[i] === 'number' && String(+to) === to ? +to : to); e.ms = Date.now() - t
      if (r.ok) {
        const after = await plain(r.source, 200), v = after.out[i], there = loose(v) === loose(to) || r.moved && after.out.some(x => loose(x) === loose(to))
        e.result = after.error || !there ? 'WRONG' : 'RIGHT'; if (e.result === 'WRONG') e.shows = after.error || String(v).slice(0, 1500)
        e.change = [r.change, ...(r.change.more || [])].map(c => `${c.label}: ${c.before.slice(0, 80)} -> ${c.after.slice(0, 80)}`); e.role = r.choices?.[r.chosen]?.role; e.also = r.also?.length; e.others = after.out.filter((x, j) => j !== i && String(x) !== String(base.out[j])).length; e.note = r.note
        const ln = r.source.slice(0, r.change.start).split('\n').length; e.at = ln; e.line = r.source.split('\n')[ln - 1].trim().slice(0, 200)
      } else { e.result = 'REFUSED'; e.reason = r.kind; e.said = r.reason; e.where = r.where?.line; if (r.choices?.length) e.offers = r.choices.slice(0, 5).map(c => c.reads?.slice?.(0, 200) ?? `${c.lit?.raw.slice(0, 40)} -> ${c.text?.slice(0, 40)}`) }
      if (k) q.dispose()
    } catch (x) { e.result = 'CRASH'; e.said = String(x.stack).split('\n').slice(0, 5).join(' ').slice(0, 700) }
    say({ edit: e })
  }
}
process.exit()
