// The drag exam. Rules fixed, and list-drag.json committed, before any program was run.
//
//  - Shapes: those the program itself sized or placed, at least 12 by 6 px or 6 by 12 px, not moving by themselves. Three per
//    program: the first, the middle one and the last, in page order.
//  - Pulls: up to four per shape, 30 px each. Pressed 15% in from the top (pulled up), the bottom (down), the right (right)
//    and the left (left). A side is skipped when something else is on top of that point, or the shape is under 12 px that way.
//  - Every pull starts from the original program, with a real mouse.
//  - Accepted pulls are checked by running the new source with no Backwrite. RIGHT: the edge nearest the pointer moved 30 px
//    the way it was pulled, give or take 4, and the page is the same as the one Backwrite shows. Anything else is WRONG.
//  - Refused pulls must leave the page and the source exactly as they were. If not: WRONG.
//  - Refusals are then read by a person: fair, or should have worked. Right ones too: right, or silly.
import fs from 'fs'
import { DIR } from './fetch.mjs'
process.env.FRESH = '1'
const run = await import('./run.mjs'), { browser, frame } = run
const list = JSON.parse(fs.readFileSync(new URL('./list-drag.json', import.meta.url))), OUT = process.env.OUT || new URL('./results-drag.json', import.meta.url).pathname
const wait = ms => new Promise(r => setTimeout(r, ms)), within = (q, ms, what) => Promise.race([q, wait(ms).then(() => { throw new Error('HANG: ' + what) })])
const SIDES = { top: [.5, .15, 0, -30], bottom: [.5, .85, 0, 30], right: [.85, .5, 30, 0], left: [.15, .5, -30, 0] }
const spot = ([i, side, [a, c]]) => {
  const all = H.shapes(), e = all[i]; if (!e) return { no: 'gone' }
  e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(), box = { left: r.left, top: r.top, right: r.right, bottom: r.bottom }
  if ((side === 'top' || side === 'bottom' ? r.height : r.width) < 12) return { ...box, no: 'thin' }
  const x = r.left + r.width * a, y = r.top + r.height * c; let u = document.elementFromPoint(x, y); while (u && !all.includes(u)) u = u.parentElement
  return u === e ? { ...box, x, y } : { ...box, no: 'covered' }
}
async function start(r, eng) {
  const at = `${DIR}/${r.id}/`, [src, body, css] = ['program.js', 'body.html', 'style.css'].map(f => fs.readFileSync(at + f, 'utf8'))
  const f = await frame(css, eng), a = await within(eng ? f.evaluate(([b, s]) => H.live(b, s, true), [body, src]) : f.evaluate(([b, s]) => H.plain(b, s, true, true), [body, src]), 20000, 'start')
  await wait(1700); return { f, a, src, body, css }
}
async function one(r) {
  const o = { id: r.id, pulls: [] }, P = await start(r), A = await P.f.evaluate(() => H.list()), first = await P.f.evaluate(() => H.shapes().map((_, i) => H.rect(i))); await wait(400); const again = await P.f.evaluate(() => H.shapes().map((_, i) => H.rect(i)))
  const still = i => again[i] && ['left', 'top', 'right', 'bottom'].every(k => Math.abs(first[i][k] - again[i][k]) < .5)
  const X = await start(r, true), B = await X.f.evaluate(() => H.list())
  o.plainError = P.a.error; o.error = X.a.error; o.bad = X.a.bad; o.same = A.html === B.html
  const good = A.shapes.map((s, i) => i).filter(i => A.shapes[i].made && Math.min(A.shapes[i].w, A.shapes[i].h) >= 6 && Math.max(A.shapes[i].w, A.shapes[i].h) >= 12)
  o.shapes = good.length; o.moving = good.filter(i => !still(i)).length
  const ok = good.filter(still), pick = [...new Set([ok[0], ok[Math.floor((ok.length - 1) / 2)], ok[ok.length - 1]])].filter(i => i !== undefined)
  if (o.error || o.bad) return o
  for (const i of pick) for (const side in SIDES) {
    const e = { i, side, tag: B.shapes[i]?.tag }; let S
    try {
      S = await start(r, true); const f = S.f, html = await f.evaluate(() => document.body.innerHTML), q = await f.evaluate(spot, [i, side, SIDES[side]])
      if (q.no) { (o.skipped ||= []).push(`${i} ${side}: ${q.no}`); continue }
      o.pulls.push(e)
      const scroll = await f.evaluate(() => [...document.querySelectorAll('*')].map((e, i) => [i, e.scrollLeft, e.scrollTop]).filter(a => a[1] || a[2])), [, , dx, dy] = SIDES[side], page = run.p
      await page.mouse.move(q.x, q.y); await page.mouse.down(); for (let k = 1; k <= 10; k++) { await page.mouse.move(q.x + dx * k / 10, q.y + dy * k / 10); await wait(25) } await wait(60); await page.mouse.up(); await wait(900)
      const got = await within(f.evaluate(() => ({ edits: H.edits, source: H.app.source, html: document.body.innerHTML })), 20000, 'pull'), last = got.edits.filter(x => x.commit).pop()
      if (!last || !last.ok) { e.result = last ? 'refused' : 'nothing'; e.said = last?.reason; if (got.source !== S.src) e.result = 'WRONG: source changed after a refusal'; else if (got.html !== html) { e.result = 'WRONG: page changed after a refusal'; let n = 0; while (html[n] === got.html[n]) n++; e.diff = [html.slice(Math.max(0, n - 50), n + 60), got.html.slice(Math.max(0, n - 50), n + 60)] } continue }
      e.changes = last.changes.map(c => ({ label: c.label, before: c.before.slice(0, 120), after: c.after.slice(0, 120), line: got.source.slice(0, c.start).split('\n').length, text: got.source.split('\n')[got.source.slice(0, c.start).split('\n').length - 1].trim().slice(0, 140) })); e.choices = last.choices.length
      const g = await frame(S.css), v = await within(g.evaluate(([b, s]) => H.plain(b, s, true, true), [S.body, got.source]), 15000, 'check'); await wait(1700)
      const V = await g.evaluate(() => document.body.innerHTML); await g.evaluate(s => { const all = document.querySelectorAll('*'); for (const [i, x, y] of s) all[i]?.scrollTo({ left: x, top: y, behavior: 'instant' }) }, scroll)
      const n = await g.evaluate(i => H.rect(i), i); e.moved = n && Object.fromEntries(['left', 'top', 'right', 'bottom'].map(k => [k, +(n[k] - q[k]).toFixed(1)]))
      e.pageSame = V === got.html; e.plainError = v.error
      e.result = e.pageSame && n && Math.abs(e.moved[side] - (dx || dy)) <= 4 ? 'right' : 'WRONG'
    } catch (x) { e.result = 'CRASH'; e.said = x.message.slice(0, 200); if (!o.pulls.includes(e)) o.pulls.push(e); await browser() }
  }
  return o
}
const only = process.argv.slice(2), all = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT)) : []
await browser()
for (const r of list.filter(r => !only.length || only.includes(r.id))) {
  let o; try { o = await within(one(r), 400000, 'program') } catch (e) { o = { id: r.id, failed: e.message.slice(0, 300), pulls: [] }; await browser() }
  const i = all.findIndex(x => x.id === r.id); i < 0 ? all.push(o) : all[i] = o
  fs.writeFileSync(OUT, JSON.stringify(all, null, 1) + '\n')
  const n = {}; for (const e of o.pulls) n[e.result.split(':')[0]] = (n[e.result.split(':')[0]] || 0) + 1
  console.log(r.id, o.failed || `same=${o.same} err=${o.error} bad=${o.bad} shapes=${o.shapes} moving=${o.moving}`, JSON.stringify(n))
}
await run.b.close(); process.exit(0)
