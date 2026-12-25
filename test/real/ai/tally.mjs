// node test/real/ai/tally.mjs results.json      Counts only.
import fs from 'fs'
const rows = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), pct = (a, b) => b ? `${Math.round(100 * a / b)}%` : '-', KINDS = ['html', 'markup', 'literal', 'computed', 'count', 'date', 'outside', 'unknown']
const count = (l, f) => { const n = {}; for (const x of l) { const k = f(x); n[k] = (n[k] || 0) + 1 } return n }
const of = (name, l) => {
  const ok = l.filter(r => r.load === 'ok'), T = ok.flatMap(r => r.texts), E = ok.flatMap(r => r.edits), all = l.flatMap(r => r.texts); if (!l.length) return
  console.log(`\n## ${name}: ${l.length} pages, load ${JSON.stringify(count(l, r => r.load))}, ${T.length} texts on those that loaded (${all.length} on all)`)
  console.log('kind      texts share  once-in-source | edits RIGHT WRONG REFUSED other | replace: right, wrong/breaks, several, absent')
  let est = 0, est2 = 0
  for (const k of [...KINDS, 'ALL']) {
    const t = T.filter(x => k === 'ALL' || x.kind === k), e = E.filter(x => k === 'ALL' || x.kind === k); if (!t.length) continue; const n = r => e.filter(x => x.result === r).length, p = r => e.filter(x => r.includes(x.replace)).length
    if (k !== 'ALL' && e.length) { est += t.length * n('RIGHT') / e.length; est2 += t.length * p(['right']) / e.length }
    console.log(k.padEnd(9), String(t.length).padStart(5), pct(t.length, T.length).padStart(5), pct(t.filter(x => x.inSource === 1).length, t.length).padStart(8), '        |', String(e.length).padStart(4), String(n('RIGHT')).padStart(5), `(${pct(n('RIGHT'), e.length)})`, String(n('WRONG') + n('BREAKS')).padStart(4), String(n('REFUSED')).padStart(6), String(e.length - n('RIGHT') - n('WRONG') - n('BREAKS') - n('REFUSED')).padStart(5), '|', p(['right']), p(['wrong', 'breaks']), p(['several places']), p(['not in the source']))
  }
  console.log(`weighted by how often each kind is seen: Backwrite does it for ${pct(est, T.length)} of the texts, find-and-replace for ${pct(est2, T.length)}`)
  const both = (a, b) => E.filter(e => (e.result === 'RIGHT') === a && (e.replace === 'right') === b).length; console.log(`edits: both ${both(true, true)}, only Backwrite ${both(true, false)}, only find-and-replace ${both(false, true)}, neither ${both(false, false)}`)
  console.log('refused:', JSON.stringify(count(E.filter(e => e.result === 'REFUSED'), e => e.kind + '/' + e.why))); const ms = E.map(e => e.ms).filter(Boolean).sort((a, b) => a - b), ls = ok.map(r => r.ms).sort((a, b) => a - b); console.log(`edit ms: median ${ms[ms.length >> 1]}, 90% ${ms[Math.floor(ms.length * .9)]}; load ms: median ${ls[ls.length >> 1]}, slowest ${ls[ls.length - 1]}`)
}
of('all', rows); of('single pages', rows.filter(r => r.kind === 'page')); of('projects', rows.filter(r => r.kind === 'project'))
for (const t of new Set(rows.map(r => r.tool))) console.log(t, JSON.stringify(count(rows.filter(r => r.tool === t), r => r.load)))
