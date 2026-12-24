// Once, after the first look at set A and before set B was ever run. It never loads Backwrite, and for set B it prints only counts.
//   1. "import test from 'node:test'" got the wrong stand-in, so that some programs only printed the names of their tests. (Done: 3 in A, 1 in B.)
//   2. The hash of a bundled test depended on the folder this repository is in. Only the name of our stand-in changes; the id stays.
//   3. A page in A turned out to be scrambled code that shows a "paste this into your terminal" text. Such pages are now left out by rule
//      (HIDDEN in common.mjs), here from both sets.
import fs from 'fs'; import { DIR, readJSON, sha, clone, at, makeConsole, HIDDEN } from './common.mjs'; const here = new URL('.', import.meta.url).pathname
for (const s of ['A', 'B']) {
  const out = [], n = { same: 0, comment: 0, left_out: 0, other: 0 }
  for (const r of readJSON(`${here}list-${s}.json`)) {
    const d = `${DIR}/programs/${r.id}`, was = fs.readFileSync(d + '/program.js', 'utf8')
    if (r.kind === 'pages') { if (HIDDEN.test(was) || HIDDEN.test(fs.readFileSync(d + '/body.html', 'utf8'))) { n.left_out++; fs.rmSync(d, { recursive: true }); fs.rmSync(at(r.repo), { recursive: true, force: true }); if (s === 'A') console.log('left out', r.id) } else { n.same++; out.push(r) } continue }
    if (r.how !== 'tests') { n.same++; out.push(r); continue }
    if (!fs.existsSync(`${at(r.repo)}/${r.path}`)) { fs.rmSync(at(r.repo), { recursive: true, force: true }); clone(r.repo, r.commit) }
    const P = await makeConsole(r), h = sha(P.src), code = t => t.replace(/^\s*\/\/ \S*expect(-test)?\.js$/gm, '').replace(/"[^"\n]*expect(-test)?\.js"\(/g, ''); if (code(P.src) !== code(was)) n.other++; else n.comment++
    fs.writeFileSync(d + '/program.js', P.src); out.push({ ...r, sha256: h })
  }
  fs.writeFileSync(`${here}list-${s}.json`, '[\n' + out.map(x => JSON.stringify(x)).join(',\n') + '\n]\n'); console.log(s, out.length, JSON.stringify(n))
}
process.exit()
