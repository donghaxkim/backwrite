// LONG=<folder> node test/real/long/fetch.mjs A      Downloads the programs of a list at their pinned commits and puts them together again.
import fs from 'fs'; import { DIR, readJSON, sha, clone, makeConsole, makePage } from './common.mjs'
for (const r of readJSON(new URL(`list-${process.argv[2]}.json`, import.meta.url))) {
  const d = `${DIR}/programs/${r.id}`; if (fs.existsSync(d + '/program.js') && sha(fs.readFileSync(d + '/program.js', 'utf8')) === r.sha256) continue
  try { clone(r.repo, r.commit); const P = await (r.kind === 'pages' ? makePage : makeConsole)(r); if (sha(P.src) !== r.sha256) throw new Error('differs from the pinned one'); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/program.js', P.src); if (P.body !== undefined) { fs.writeFileSync(d + '/body.html', P.body); fs.writeFileSync(d + '/style.css', P.css) } console.log(r.id) } catch (e) { console.log(r.id, 'left out:', String(e.message).slice(0, 100)) }
}
process.exit()
