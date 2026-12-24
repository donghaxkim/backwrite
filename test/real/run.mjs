// REAL=<folder with mdn and rosetta> OUT=<file> node test/real/run.mjs list-1.json [part of a path]
import fs from 'fs'; import crypto from 'crypto'; import { work, DIR } from './select.mjs'
const [, , file, only] = process.argv, list = JSON.parse(fs.readFileSync(new URL(file, import.meta.url))).filter(r => !only || r.path.includes(only)), rows = [], todo = [...list]
const next = async () => { while (todo.length) {
  const r = todo.shift(), path = `${DIR}/${r.repo.startsWith('mdn') ? 'mdn' : 'rosetta'}/${r.path}`, row = { path: r.path, tier: r.tier, lines: r.lines, edits: [] }; rows.push(row)
  if (crypto.createHash('sha256').update(fs.readFileSync(path, 'utf8')).digest('hex') !== r.sha256) { row.load = 'changed file'; continue }
  const t = Date.now(), { said, err } = await work(path, 'run', 45000); row.took = Date.now() - t
  for (const x of said) if (x.load) Object.assign(row, x); else if (x.edit) row.edits.push(x.edit); else if (x.hang) { if (!row.load) row.load = 'HANG'; else row.edits.push({ result: 'HANG' }) }
  if (!row.load) { row.load = 'CRASH'; row.said = err.slice(0, 400) }
  for (const e of row.edits) if (e.ms > 10000) e.result = 'HANG'
} }
await Promise.all([next(), next()]); rows.sort((a, b) => list.findIndex(r => r.path === a.path) - list.findIndex(r => r.path === b.path))
if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(rows, null, 1))
const count = f => rows.reduce((n, r) => { for (const k of f(r)) n[k] = (n[k] || 0) + 1; return n }, {})
for (const t of ['examples', 'tasks']) { const mine = r => r.tier === t; console.log(t, 'load', JSON.stringify(count(r => mine(r) ? [r.load] : [])), 'edits', JSON.stringify(count(r => mine(r) ? r.edits.map(e => e.result + (e.reason ? ':' + e.reason : '')) : []))) }
for (const r of rows) { if (r.load !== 'ok' || only) console.log(r.load, r.path, r.took, (r.said || '').slice(0, 220)); for (const e of r.edits) if (!/RIGHT|REFUSED/.test(e.result) || only) console.log(' ', e.result, r.path, e.kind, JSON.stringify(e.from)?.slice(0, 90), '=>', JSON.stringify(e.to)?.slice(0, 90), 'shows', JSON.stringify(e.shows)?.slice(0, 90), (e.said || e.change?.join('; ') || '').slice(0, 220)) }
process.exit()
