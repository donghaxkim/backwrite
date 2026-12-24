// LONG=<folder> OUT=<file> node test/real/long/exam.mjs A [part of an id or path]      One program at a time, 60 seconds each at most.
import fs from 'fs'; import { DIR, readJSON, sha, work, wait } from './common.mjs'
const [, , set, only] = process.argv, LIMIT = 60000, list = readJSON(new URL(`list-${set}.json`, import.meta.url)).filter(r => !only || only.split(',').some(x => r.id.startsWith(x) || r.path.includes(x))), rows = []; let page
for (const r of list) {
  const d = `${DIR}/programs/${r.id}`, row = { id: r.id, kind: r.kind, tier: r.tier, lines: r.lines, topic: r.topic, path: `${r.repo}/${r.path}` }, src = fs.existsSync(d + '/program.js') ? fs.readFileSync(d + '/program.js', 'utf8') : ''; rows.push(row); const t = Date.now()
  if (sha(src) !== r.sha256) { row.load = 'NOT THE SAME FILE'; row.edits = []; continue }
  if (r.kind === 'pages') { if (!page) { page = await import('./page.mjs'); await page.open() } Object.assign(row, await Promise.race([page.runPage({ src, body: fs.readFileSync(d + '/body.html', 'utf8'), css: fs.readFileSync(d + '/style.css', 'utf8') }, LIMIT), wait(LIMIT + 30000).then(() => ({ load: 'HANG', said: 'the browser no longer answers', edits: [] }))])); if (row.load === 'HANG') await page.open() }
  else {
    row.edits = []; const a = await work(d + '/program.js', 'plain', 15000); Object.assign(row, a.said[0]); const { hang, said, err } = await work(d + '/program.js', 'run', LIMIT)
    for (const x of said) if (x.load) Object.assign(row, x); else if (x.edit) { if (x.edit.ms > 10000) x.edit.slow = true; row.edits.push(x.edit) }
    if (!row.load) { row.load = hang ? 'HANG' : 'CRASH'; row.said = err.slice(0, 800) } else if (row.load === 'ok' && row.edits.length < row.plan) for (let k = row.edits.length, first = true; k < row.plan; k++, first = false) row.edits.push(first ? { result: hang ? 'NO TIME LEFT' : 'CRASH', said: err.slice(0, 600) } : { result: 'NO TIME LEFT' })
  }
  row.took = Date.now() - t; if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(rows, null, 1))
  console.log(r.id, r.tier, r.lines, row.load, `${row.plainMs}->${row.ms}ms ${row.plainMB}->${row.tracedMB}MB`, (row.said || '').slice(0, 160).replace(/\n/g, ' '), row.edits.map(e => e.result + (e.reason ? ':' + e.reason : '')).join(' '))
}
const count = (l, f) => { const n = {}; for (const x of l) for (const k of f(x)) n[k] = (n[k] || 0) + 1; return JSON.stringify(n) }
for (const k of ['console', 'pages']) for (const t of ['L1', 'L2', 'L3', 'L4']) { const l = rows.filter(r => r.kind === k && r.tier === t); if (l.length) console.log(k, t, 'load', count(l, r => [r.load]), 'edits', count(l, r => r.edits.map(e => e.result))) }
await page?.close(); process.exit()
