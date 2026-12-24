// LONG=<folder> node test/real/long/why-page.mjs <id from list A>     Where the page with and without Backwrite differs, in the same sandboxed frame.
import fs from 'fs'; import * as rn from '../../strangers/run.mjs'; import { build } from 'esbuild'; import { DIR, readJSON } from './common.mjs'
// The engine once more, with its own run of the plain program in reach.
const engine = (await build({ stdin: { contents: `export * from './index.js'; export { plainRun } from './core.js'`, resolveDir: new URL('../../../src', import.meta.url).pathname }, bundle: true, format: 'iife', globalName: 'bw2', write: false, plugins: [{ name: 'reach', setup(b) { b.onLoad({ filter: /src\/core\.js$/ }, a => ({ contents: fs.readFileSync(a.path, 'utf8') + '\nexport { plainRun }' })) } }] })).outputFiles[0].text
const locked = readJSON(new URL('list-B.json', import.meta.url)).map(r => r.id); await rn.browser()
for (const id of process.argv.slice(2)) {
  if (locked.some(b => id.includes(b))) { console.log('set B is locked'); continue }
  const [src, body, css] = ['program.js', 'body.html', 'style.css'].map(f => { try { return fs.readFileSync(`${fs.existsSync(id) ? id : `${DIR}/programs/${id}`}/${f}`, 'utf8') } catch { return '' } })
  const f = await rn.frame(css, true); await f.evaluate(e => { (0, eval)(e); window.backwrite = window.bw2 }, engine)
  const x = await f.evaluate(([b, s]) => { const r = H.live(b, s, true), P = H.app?.program; if (!P || P.error) return { error: r.error, stack: P?.error?.stack?.split('\n').slice(0, 10) }; const q = bw2.plainRun(P.source, P.opts); return { bad: r.bad, plain: q.html ?? '', traced: P.syncHtml ?? '', plainError: q.error } }, [body, src])
  if (x.plain === undefined) { console.log(id, x); continue }
  let i = 0; while (i < x.plain.length && x.plain[i] === x.traced[i]) i++
  console.log(id, x.bad, x.plainError ?? '', x.plain === x.traced ? 'the same this time' : `\nPLAIN  ${x.plain.slice(Math.max(0, i - 150), i + 250)}\nTRACED ${x.traced.slice(Math.max(0, i - 150), i + 250)}`)
}
await rn.b.close(); process.exit()
