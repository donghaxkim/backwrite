// Runs one climb of the ladder. node test/ladder/climb.mjs climb-1.txt [name]
// "Shown" is matched against what the plain program prints or puts on the page, after 60 ms, so late output counts.
import fs from 'fs'
import { run } from '../../src/index.js'
export const parse = file => fs.readFileSync(new URL(file, import.meta.url), 'utf8').split(/^=== /m).slice(1).map(b => {
  const nl = b.indexOf('\n'), [level, name, dom] = b.slice(0, nl).split(' '), at = b.lastIndexOf('\n---\n'), un = s => s.replace(/\\_/g, ' ')
  return { level: +level, name, dom: dom === 'dom', src: b.slice(nl + 1, at), edits: b.slice(at + 5).trimEnd().split('\n').map(l => { const i = l.lastIndexOf(' :: '), [a, z] = l.slice(0, i).split(' => '); return { from: un(a), to: un(z), want: l.slice(i + 4) } }) }
})
export const wait = ms => new Promise(r => setTimeout(r, ms))
export const loose = s => String(s).replace(/(\d),(?=\d{3})/g, '$1').replace(/\d+\.?\d*/g, m => String(+m))
export function judge(e, r, shownAfter, src) {
  if (!r.ok) return e.want.includes('REFUSE') || e.want === 'ANY' ? 'fair refusal' : 'REFUSED'
  if (!shownAfter.some(v => loose(v) === loose(e.to))) return 'WRONG'
  if (e.want === 'ANY') return 'right'
  if (e.want === 'REFUSE') return 'SILLY'
  return e.want.split(' || ').some(alt => alt.split(' && ').every(h => src.includes(h.trim()))) ? 'right' : 'SILLY'
}
async function plain(src) { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); await wait(60); return out.map(String) }
async function one(p) {
  const rows = []
  for (const e of p.edits) {
    const row = { level: p.level, name: p.name, ...e }; rows.push(row)
    try {
      const first = await plain(p.src); if (!first.includes(e.from)) { row.verdict = 'EXAM ERROR'; row.said = 'plain shows ' + JSON.stringify(first); continue }
      const q = run(p.src); if (q.error) throw q.error; await wait(60); const m = q.mismatch(); if (m) { row.verdict = 'LOAD'; row.said = m; continue }
      const all = q.logged, out = [...all].reverse().find(o => String(o.value) === e.from)
      if (!out) { row.verdict = 'LOAD'; row.said = 'traced shows ' + JSON.stringify(all.map(o => o.value)); continue }
      const r = await q.editLater(out.key, e.to); row.said = r.reason; row.change = r.change && `${r.change.label}: ${r.change.before} -> ${r.change.after}`
      row.verdict = judge(e, r, r.ok ? await plain(r.source) : [], r.source)
    } catch (x) { row.verdict = 'CRASH'; row.said = String(x.stack || x).split('\n').slice(0, 3).join(' ') }
  }
  return rows
}
async function pages(list) {
  if (!list.length) return []
  process.env.FRESH = '1'; const rn = await import('../strangers/run.mjs'); await rn.browser(); const rows = []
  const texts = () => { const o = [], w = document.createTreeWalker(document.body, 4); let n; while (n = w.nextNode()) if (n.data.trim()) o.push(n.data); for (const e of document.body.querySelectorAll('*')) if (e.children.length && [...e.childNodes].every(c => c.nodeType === 3)) o.push(e.textContent); return o }
  for (const p of list) for (const e of p.edits) {
    const row = { level: p.level, name: p.name, ...e }; rows.push(row)
    try {
      const g = await rn.frame(''); const v = await g.evaluate(s => H.plain('', s, true, true), p.src); await wait(250); const first = await g.evaluate(texts); if (v.error || !first.some(t => t.trim() === e.from.trim())) { row.verdict = 'EXAM ERROR'; row.said = (v.error || '') + ' plain shows ' + JSON.stringify(first); continue }
      const f = await rn.frame('', true), l = await f.evaluate(s => H.live('', s, true), p.src); await wait(300); if (l.error || l.bad) { row.verdict = 'LOAD'; row.said = l.error || l.bad; continue }
      const r = await f.evaluate(async ([a, z]) => { const P = H.app.program, o = [...P.outputs.values()].filter(o => o.el && o.kind === 'text' && String(o.value).trim() === a.trim()).pop(); if (!o) return { ok: false, reason: 'NO TRAIL: ' + JSON.stringify([...P.outputs.values()].map(o => o.kind + ' ' + o.value)).slice(0, 300) }; H.app.edit(o.key, z); await new Promise(r => setTimeout(r, 400)); const x = H.edits[H.edits.length - 1]; return x ? { ok: x.ok, reason: x.reason, source: x.source, change: x.changes?.map(c => `${c.label}: ${c.before} -> ${c.after}`).join('; ') } : { ok: false, reason: 'no answer' } }, [e.from, e.to])
      row.said = r.reason; row.change = r.change; let after = []
      if (r.ok) { const k = await rn.frame(''); await k.evaluate(s => H.plain('', s, true, true), r.source); await wait(250); after = await k.evaluate(texts) }
      row.verdict = judge(e, r, after, r.source || '')
    } catch (x) { row.verdict = 'CRASH'; row.said = x.message.slice(0, 200); await rn.browser() }
  }
  await rn.b.close(); return rows
}
if (process.argv[1]?.endsWith('ladder/climb.mjs')) {
  const file = './' + (process.argv[2] || 'climb-1.txt'), only = process.argv[3], list = parse(file).filter(p => !only || p.name === only), rows = []
  for (const p of list.filter(p => !p.dom)) rows.push(...await one(p)); rows.push(...await pages(list.filter(p => p.dom)))
  const ok = v => /^(right|fair refusal)$/.test(v), n = {}
  for (const r of rows) { n[r.verdict] = (n[r.verdict] || 0) + 1; if (!ok(r.verdict) || only) console.log(`${r.verdict.padEnd(11)} L${r.level} ${r.name} | ${JSON.stringify(r.from)} => ${JSON.stringify(r.to)} | ${r.change || ''} | ${r.said || ''}`) }
  console.log(rows.length + ' edits', JSON.stringify(n)); if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(rows, null, 1)); process.exit()
}
