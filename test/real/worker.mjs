// One program in a process of its own that may read files and nothing else. argv: file, "check" or "run".
import fs from 'fs'; import { plain, edits, prim, wait } from './rules.mjs'
const [, , file, mode] = process.argv, src = fs.readFileSync(file, 'utf8'), say = x => { process.stdout.write('\n@@' + JSON.stringify(x) + '\n') }
const shown = l => l.map(x => prim(x) || typeof x === 'boolean' || x == null ? String(x) : typeof x)
if (mode === 'check') {
  const a = await plain(src), b = a.error ? a : await plain(src)
  say({ error: a.error, same: JSON.stringify(shown(a.out)) === JSON.stringify(shown(b.out)), n: a.out.filter(prim).length, edits: a.error ? 0 : edits(a.out).length })
} else {
  const { run } = await import('../../src/index.js')
  const base = await plain(src), list = edits(base.out)
  const load = () => { const t = Date.now(), p = run(src); return [p, Date.now() - t] }
  let p, ms; try { [p, ms] = load() } catch (e) { say({ load: 'CRASH', said: String(e.stack).slice(0, 400) }); process.exit() }
  await wait(80); const seen = p.logged.map(o => o.value), bad = p.error ? 'traced run fails: ' + p.error.message : p.mismatch()
  const same = JSON.stringify(shown(seen)) === JSON.stringify(shown(base.out))
  say({ load: bad ? 'NOTICED' : same ? 'ok' : 'DIFFERENT', said: bad || (same ? undefined : JSON.stringify([shown(base.out), shown(seen)].map(l => l.filter((x, i) => shown(base.out)[i] !== shown(seen)[i]).slice(0, 3)))), ms, outputs: seen.length })
  if (!bad && same) for (const [kind, i, to] of list) {
    const e = { kind, i, from: String(base.out[i]), to }
    try {
      const q = run(src); await wait(80); const t = Date.now(), r = await q.editLater(q.logged[i].key, typeof base.out[i] === 'number' && String(+to) === to ? +to : to); e.ms = Date.now() - t
      if (r.ok) {
        const after = await plain(r.source, 150), v = after.out[i], loose = s => String(s).replace(/(\d),(?=\d{3})/g, '$1').replace(/\d+\.?\d*/g, m => String(+m))
        const there = loose(v) === loose(to) || r.moved && after.out.some(x => loose(x) === loose(to))
        e.result = after.error || !there ? 'WRONG' : 'RIGHT'; if (e.result === 'WRONG') e.shows = after.error || String(v)
        e.change = [r.change, ...(r.change.more || [])].map(c => `${c.label}: ${c.before.slice(0, 80)} -> ${c.after.slice(0, 80)}`); e.role = r.choices?.[r.chosen]?.role; e.also = r.also?.length
        const ln = r.source.slice(0, r.change.start).split('\n').length; e.line = r.source.split('\n')[ln - 1].trim().slice(0, 160)
      } else { e.result = 'REFUSED'; e.reason = r.kind; e.said = r.reason; if (r.choices?.length) e.offers = r.choices.map(c => c.reads ?? `${c.lit.raw.slice(0, 40)} -> ${c.text.slice(0, 40)}`) }
      q.dispose()
    } catch (x) { e.result = 'CRASH'; e.said = String(x.stack).split('\n').slice(0, 4).join(' ').slice(0, 500) }
    say({ edit: e })
  }
}
process.exit()
