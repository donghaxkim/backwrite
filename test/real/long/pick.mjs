// LONG=<folder> node test/real/long/pick.mjs console   (and: pages)   goes through the repositories in a fixed random order and keeps
// what passes. "pick.mjs lock" writes list-A.json and list-B.json. Never loads Backwrite. It prints counts only, so that set B stays unread.
import fs from 'fs'; import { DIR, readJSON, order, sha, lines, tier, clone, makeConsole, makePage, consoleFiles, isTest, NEEDS, FORBIDDEN, work, minified, at } from './common.mjs'; import { banned } from '../rules.mjs'
const [, , cmd] = process.argv, ROOM = 14, PER_TOPIC = 3, TRIES = 10, LIBS = 5, here = new URL('.', import.meta.url).pathname, HOURS = +process.env.HOURS || 2
const kept = k => { try { return readJSON(`${DIR}/kept-${k}.json`) } catch { return [] } }
if (cmd === 'lock') {
  const sets = { A: [], B: [] }
  for (const kind of ['console', 'pages']) for (const t of ['L1', 'L2', 'L3', 'L4']) { const cell = kept(kind).filter(r => r.tier === t); const by = new Map(cell.map(r => [r.id, r])); order([...by.keys()]).slice(0, 14).forEach((id, i) => sets[i % 2 ? 'B' : 'A'].push(by.get(id))) }
  for (const [s, l] of Object.entries(sets)) { fs.writeFileSync(`${here}list-${s}.json`, '[\n' + l.map(x => JSON.stringify(x)).join(',\n') + '\n]\n'); const c = {}; for (const r of l) c[r.kind + ' ' + r.tier] = (c[r.kind + ' ' + r.tier] || 0) + 1; console.log(s, l.length, JSON.stringify(c)) }
} else {
  const kind = cmd, got = [], skip = {}, no = w => { skip[w] = (skip[w] || 0) + 1 }, end = Date.now() + HOURS * 36e5, page = kind === 'pages' ? await import('./page.mjs') : null; await page?.open()
  const cell = t => got.filter(g => g.tier === t), room = (t, r, libs) => t && cell(t).length < ROOM && cell(t).filter(g => g.topic === r.topic).length < PER_TOPIC && !got.some(g => g.tier === t && g.author === r.author) && !(libs && cell(t).filter(g => g.packages.length).length >= LIBS), of = new Map(), seen = new Set()
  for (const r of readJSON(DIR + '/repos.json')) if (r.kind === kind) { if (!of.has(r.topic)) of.set(r.topic, new Map()); of.get(r.topic).set(r.repo, r) }
  const queue = [...of.values()].map(m => order([...m.keys()], 'backwrite-long').map(k => m.get(k))); let n = 0
  while (queue.some(q => q.length) && Date.now() < end && ['L1', 'L2', 'L3', 'L4'].some(t => cell(t).length < ROOM)) for (const q of queue) {
    const r = q.shift(); if (!r) continue; if (!['L1', 'L2', 'L3', 'L4'].some(t => room(t, r))) { no('no room for this subject'); continue }
    let c; try { c = clone(r.repo) } catch { no('could not be downloaded'); fs.rmSync(at(r.repo), { recursive: true, force: true }); continue } n++
    const files = kind === 'pages' ? c.files.filter(f => /\.html?$/i.test(f) && !/(^|\/)(node_modules|dist|build|coverage|test|tests)\//.test(f)) : consoleFiles(c.files); let tries = 0, mine = got.filter(g => g.author === r.author).length, keep = false
    for (const f of order(files, r.repo + '/').slice(0, 80)) {
      if (tries >= TRIES || mine >= 2 || Date.now() > end) break
      const rec = { kind, topic: r.topic, repo: r.repo, author: r.author, licence: r.licence, commit: c.commit, path: f }; let P
      try {
        if (kind === 'pages') P = await makePage(rec)
        else {
          const text = fs.readFileSync(`${at(r.repo)}/${f}`, 'utf8'); if (text.length > 1e6 || minified(text)) { no('minified or huge'); continue }
          rec.how = isTest(f) && NEEDS.test(text) ? 'tests' : NEEDS.test(text) ? 'bundle' : 'plain'
          if (rec.how === 'tests' ? !/['"]\.\.?\//.test(text) : !/console\.\w+/.test(text)) { no('prints nothing'); continue }
          if (FORBIDDEN.test(text) || rec.how === 'plain' && banned.test(text)) { no('uses something the rules leave out'); continue }
          P = await makeConsole(rec); if (FORBIDDEN.test(P.src)) { no('uses something the rules leave out'); continue }
        }
      } catch (e) { no(kind === 'pages' && !e.errors ? e.message.slice(0, 60) : 'could not be put together'); continue }
      const size = lines(P.src), t = tier(size), h = sha(P.src); if (!t) { no('under 100 lines'); continue } if (seen.has(h)) { no('seen before'); continue } seen.add(h); if (!room(t, r, P.packages.length)) { no('no room in this size'); continue }
      tries++; const id = `${kind[0]}-${h.slice(0, 8)}`, d = `${DIR}/programs/${id}`; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/program.js', P.src); if (page) { fs.writeFileSync(d + '/body.html', P.body); fs.writeFileSync(d + '/style.css', P.css) }
      let bad; if (page) bad = await page.check(P); else { const { hang, said: [x] } = await work(d + '/program.js', 'check', 11000); bad = hang || !x ? 'over 5 seconds, or stopped' : x.error ? 'throws' : !x.same ? 'not the same twice' : x.n < 5 || !x.edits ? 'fewer than 5 outputs' : null }
      if (bad) { no(bad); fs.rmSync(d, { recursive: true, force: true }); continue }
      got.push({ id, tier: t, lines: size, ...rec, ...(P.own !== undefined ? { own: P.own } : { files: P.files }), ...(P.bundled ? { bundled: true } : {}), packages: P.packages, sha256: h }); mine++; keep = true; fs.writeFileSync(`${DIR}/kept-${kind}.json`, JSON.stringify(got))
    }
    if (!keep) fs.rmSync(at(r.repo), { recursive: true, force: true })
    if (n % 10 === 0) console.log(n, 'repositories', ['L1', 'L2', 'L3', 'L4'].map(t => t + ':' + cell(t).length).join(' '), JSON.stringify(skip))
  }
  console.log('END', n, 'repositories', ['L1', 'L2', 'L3', 'L4'].map(t => t + ':' + cell(t).length).join(' '), JSON.stringify(skip)); await page?.close(); process.exit()
}
