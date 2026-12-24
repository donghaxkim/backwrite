// Tier three: pages. "node pages.mjs list" writes the candidates, "pick" keeps the ones that pass rule 1 and locks both sets,
// "run 1" runs a set. Uses the page tools of ../strangers.
import fs from 'fs'; import crypto from 'crypto'; import { order, edits, wait } from './rules.mjs'
const here = new URL('.', import.meta.url).pathname, S = process.env.STRANGERS, [, , cmd, set] = process.argv, J = f => JSON.parse(fs.readFileSync(f, 'utf8')), cand = here + 'candidates-pages.json'
const loose = s => String(s).replace(/(\d),(?=\d{3})/g, '$1').replace(/\d+\.?\d*/g, m => String(+m)).replace(/\s+/g, ' ').trim()
if (cmd === 'list') {
  const used = new Set(['list', 'list-fresh', 'list-drag'].flatMap(f => J(`${here}../strangers/${f}.json`)).map(r => r.author.toLowerCase())), pool = J(S + '/pool.json').filter(r => r.file && !used.has(r.author.toLowerCase())), by = new Map(pool.map(r => [r.repo + '/' + r.page, r])), seen = new Set(), out = []
  for (const k of order([...by.keys()])) { const r = by.get(k), a = r.author.toLowerCase(); if (seen.has(a)) continue; seen.add(a); out.push({ id: 'p-' + r.file, tier: 'pages', repo: r.repo, author: r.author, licence: r.licence, commit: r.sha, html: r.page, scripts: r.scripts, css: r.css, lines: r.lines, sha256: crypto.createHash('sha256').update(fs.readFileSync(`${S}/pool/${r.file}.js`)).digest('hex') }) }
  fs.writeFileSync(cand, JSON.stringify(out, null, 1)); console.log(out.length, 'candidates')
} else {
  process.env.LIST = cand; const rn = await import('../strangers/run.mjs'), { DIR } = await import('../strangers/fetch.mjs'); await rn.browser()
  const read = id => ['program.js', 'body.html', 'style.css'].map(f => fs.readFileSync(`${DIR}/${id}/${f}`, 'utf8')), lim = (q, ms) => Promise.race([q, wait(ms).then(() => { throw new Error('HANG') })])
  // Texts that fade in are not counted as shown until they have: wait for animations that end, however busy the machine is.
  const settled = async f => { await wait(500); await f.evaluate(() => Promise.race([Promise.allSettled(document.getAnimations().filter(a => a.effect?.getComputedTiming().endTime < 5000).map(a => a.finished)), new Promise(r => setTimeout(r, 5000))]).then(() => {})) }
  const show = async (src, body, css) => { const f = await rn.frame(css), a = await lim(f.evaluate(([b, s]) => H.plain(b, s, true, true), [body, src]), 10000); await settled(f); return { error: a.error, texts: await f.evaluate(() => H.texts().map(n => [n.data, H.made(n)])) } }
  if (cmd === 'pick') {
    const ok = [], skip = {}, no = w => { skip[w] = (skip[w] || 0) + 1 }
    for (const r of J(cand)) { if (ok.length >= 60) break; try { const [src, body, css] = read(r.id), a = await show(src, body, css); if (a.error) { no('throws'); continue } if (a.texts.filter(t => t[1]).length < 5) { no('fewer than 5 texts of its own'); continue } const b = await show(src, body, css); if (JSON.stringify(a.texts) !== JSON.stringify(b.texts)) { no('not the same twice'); continue } ok.push(r) } catch (e) { no(e.message === 'HANG' ? 'over 10 seconds' : 'could not be loaded'); await rn.browser() } }
    console.log(ok.length, JSON.stringify(skip)); const n = Math.min(30, Math.floor(ok.length / 2))
    for (const s of [1, 2]) fs.writeFileSync(`${here}pages-${s}.json`, '[\n' + ok.slice((s - 1) * n, s * n).map(x => JSON.stringify(x)).join(',\n') + '\n]\n')
  } else {
    const rows = [], OUT = process.env.OUT
    for (const r of J(`${here}pages-${set}.json`)) {
      const o = { path: `${r.repo}/${r.html}`, id: r.id, tier: 'pages', lines: r.lines, edits: [] }; rows.push(o)
      try {
        const [src, body, css] = read(r.id), a = await show(src, body, css), mine = a.texts.map((t, i) => t[1] ? t[0] : null), list = edits(mine)
        const start = async () => { const f = await rn.frame(css, true), l = await lim(f.evaluate(([b, s]) => H.live(b, s, true), [body, src]), 15000); await settled(f); return { f, l } }
        const { f, l } = await start(), now = await f.evaluate(() => H.texts().map(n => n.data))
        o.load = l.error ? 'NOTICED' : l.bad ? 'NOTICED' : JSON.stringify(now) === JSON.stringify(a.texts.map(t => t[0])) ? 'ok' : 'DIFFERENT'; o.said = l.error || l.bad || undefined
        if (o.load === 'ok') for (const [kind, i, to] of list) {
          const e = { kind, i, from: mine[i], to }; o.edits.push(e)
          try {
            const g = (await start()).f
            const x = await lim(g.evaluate(async ([i, to]) => {
              const n = H.texts()[i], P = H.app.program, own = [...P.outputs.values()].find(o => o.el === n && o.kind === 'text') || [...P.outputs.values()].find(o => o.kind === 'text' && o.el === n.parentElement && n.parentElement.childNodes.length === 1); if (!own) return { ok: false, kind: 'untracked', reason: 'Backwrite does not know where this text came from.' }
              H.app.edit(own.key, to); for (let k = 0; k < 80 && !H.edits.some(x => x.commit); k++) await new Promise(r => setTimeout(r, 100)); const c = H.edits.filter(x => x.commit).pop(); return c ? { ok: c.ok, kind: c.kind, reason: c.reason, source: c.source, changes: c.changes } : { ok: false, kind: 'silent', reason: 'no answer' } }, [i, to]), 15000)
            if (!x.ok) { e.result = 'REFUSED'; e.reason = x.kind; e.said = x.reason; continue }
            const v = await show(x.source, body, css); e.result = !v.error && (loose(v.texts[i]?.[0]) === loose(to) || v.texts.some((t, j) => loose(t[0]) === loose(to) && loose(a.texts[j]?.[0]) !== loose(to))) ? 'RIGHT' : 'WRONG'; if (e.result === 'WRONG') e.shows = v.error || v.texts[i]?.[0]
            e.change = x.changes.map(c => `${c.label}: ${c.before.slice(0, 80)} -> ${c.after.slice(0, 80)}`); const ln = x.source.slice(0, x.changes[0].start).split('\n').length; e.line = x.source.split('\n')[ln - 1].trim().slice(0, 160)
          } catch (q) { e.result = q.message === 'HANG' ? 'HANG' : 'CRASH'; e.said = q.message.slice(0, 300); await rn.browser() }
        }
      } catch (q) { o.load = q.message === 'HANG' ? 'HANG' : 'CRASH'; o.said = q.message.slice(0, 300); await rn.browser() }
      if (OUT) fs.writeFileSync(OUT, JSON.stringify(rows, null, 1)); console.log(o.id, o.load, (o.said || '').slice(0, 100), o.edits.map(e => e.result + (e.reason ? ':' + e.reason : '')).join(' '))
    }
  }
  await rn.b.close(); process.exit()
}
