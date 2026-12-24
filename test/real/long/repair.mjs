// Once, after the first look at set A: "import test from 'node:test'" got the wrong stand-in, so that some programs only printed the names of
// their tests. This puts the programs of BOTH sets together again with the right one, and checks them again by the same rules. It never loads
// Backwrite and prints only counts for set B. Programs that the repair does not change keep their hash.
import fs from 'fs'; import { DIR, readJSON, sha, lines, tier, makeConsole, work, clone, at } from './common.mjs'; const here = new URL('.', import.meta.url).pathname
for (const s of ['A', 'B']) {
  const l = readJSON(`${here}list-${s}.json`), out = [], n = { same: 0, changed: 0, dropped: 0, moved: 0 }
  for (const r of l) {
    if (r.how !== 'tests') { out.push(r); continue }
    if (!fs.existsSync(`${at(r.repo)}/${r.path}`)) { fs.rmSync(at(r.repo), { recursive: true, force: true }); clone(r.repo, r.commit) }
    const P = await makeConsole(r), h = sha(P.src); if (h === r.sha256) { n.same++; out.push(r); continue }
    const d = `${DIR}/programs/${r.id}`; fs.mkdirSync(d + '-new', { recursive: true }); fs.writeFileSync(d + '-new/program.js', P.src); const { hang, said: [x] } = await work(d + '-new/program.js', 'check', 11000), t = tier(lines(P.src))
    if (hang || !x || x.error || !x.same || x.n < 5 || !x.edits || !t) { n.dropped++; if (s === 'A') console.log('dropped', r.id, hang, JSON.stringify(x)); fs.rmSync(d + '-new', { recursive: true }); continue }
    n.changed++; if (t !== r.tier) n.moved++; const id = 'c-' + h.slice(0, 8); fs.rmSync(`${DIR}/programs/${id}`, { recursive: true, force: true }); fs.renameSync(d + '-new', `${DIR}/programs/${id}`); if (s === 'A') console.log(r.id, '->', id, x.n, 'outputs'); out.push({ ...r, id, tier: t, lines: lines(P.src), sha256: h, repaired: true })
  }
  fs.writeFileSync(`${here}list-${s}.json`, '[\n' + out.map(x => JSON.stringify(x)).join(',\n') + '\n]\n'); console.log(s, out.length, JSON.stringify(n))
}
process.exit()
