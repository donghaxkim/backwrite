// AI=<folder> node test/real/ai/xray.mjs A      What X-ray says about the numbers on ten pages: every one, with the place it points to, to be read next to the code.
import fs from 'fs'; import { DIR, readJSON, order } from './common.mjs'; import { make, pack, download } from './make.mjs'; import { open, close, traced, ask } from './frame.mjs'
const [, , set, only] = process.argv, loaded = new Set(readJSON(process.env.OUT || `${DIR}/results-${set}.json`).filter(r => r.load === 'ok' && r.texts.some(t => /\d/.test(t.t))).map(r => r.id)), list = readJSON(new URL(`list-${set}.json`, import.meta.url)).filter(r => loaded.has(r.id)), by = new Map(list.map(r => [r.id, r])), out = []; await open()
for (const id of order([...by.keys()], 'backwrite-ai-xray').filter(id => !only || id.startsWith(only)).slice(0, 10)) {
  const r = by.get(id), o = { id, at: r.repo + '/' + r.path }; out.push(o)
  try {
    if (r.kind === 'project') download(r); const a = await make(r); if (a.dir) a.pack = pack(a); await traced(a); const t = Date.now()
    Object.assign(o, await ask(() => { const P = H.app.program.program ?? H.app.program, x = P.xray({ ms: 6000 }), src = P.source; return { tried: x.tried, notes: x.notes, numbers: x.numbers.map(n => ({ shows: n.shows, text: String(n.text).slice(0, 80), kind: n.kind, says: n.says, why: n.why, from: (n.from || []).slice(0, 4).map(f => ({ line: f.line, html: f.html, text: String(f.text).slice(0, 60), code: f.html ? '' : (src.slice(src.lastIndexOf('\n', f.start) + 1).split('\n')[0] || '').trim().slice(0, 160) })) })) } }, null, 60000)); o.ms = Date.now() - t
  } catch (e) { o.failed = String(e.message).slice(0, 300); await open() }
  const c = {}; for (const n of o.numbers || []) c[n.kind] = (c[n.kind] || 0) + 1; console.log(id, o.failed || JSON.stringify(c), `${o.ms}ms`, 'notes', o.notes?.length); fs.writeFileSync(`${DIR}/xray-${set}.json`, JSON.stringify(out, null, 1))
}
await close(); process.exit()
