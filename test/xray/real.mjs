// node test/xray/real.mjs [part of an id, or all] [list]: what X-ray says about the public pages that fetch.mjs kept, for reading. Writes $XRAY/said/<id>.txt.
import fs from 'fs'
import { open, wait } from './tools.mjs'
const D = process.env.XRAY || '/tmp/backwrite-xray', here = new URL('.', import.meta.url).pathname, only = process.argv[2] === 'all' ? '' : process.argv[2], list = process.argv[3] || 'pages.json'
fs.mkdirSync(D + '/said', { recursive: true })
const { b, p, frame } = await open(), read = (id, f) => fs.readFileSync(`${D}/pages/${id}/${f}`, 'utf8')
for (const x of JSON.parse(fs.readFileSync(here + list, 'utf8')).filter(x => !only || x.id.includes(only))) {
  const f = await frame(read(x.id, 'style.css')); let r
  try { r = await Promise.race([f.evaluate(([h, j]) => X.ray(h, j), [read(x.id, 'body.html'), read(x.id, 'program.js')]), wait(30000).then(() => ({ bad: 'HANG' }))]) } catch (e) { r = { bad: e.message.slice(0, 200) } }
  const n = r.numbers || [], kinds = {}; for (const y of n) kinds[y.kind] = (kinds[y.kind] || 0) + 1
  // Two checks that need no reader: is the number really written at the place that is named, and did a calculated one move?
  const digits = s => String(s).replace(/\D/g, '').replace(/^0+|0+$/g, ''), off = n.filter(y => y.kind === 'typed' && !y.constant && !y.split && !digits(y.from.map(z => z.text).join('')).includes(digits(y.shows))), still = n.filter(y => y.kind === 'calculated' && y.moves?.tried && !y.moves.moved)
  const head = `${x.id}: ${n.length} numbers ${JSON.stringify(kinds)}, ${n.filter(y => y.notes.length).length} with a note, ${r.els} found on the page, ${r.ms} ms, ${JSON.stringify(r.tried)}${off.length ? ` | typed in, but not found there: ${off.map(y => y.shows)}` : ''}${still.length ? ` | calculated, but did not move: ${still.map(y => y.shows)}` : ''}${r.bad ? ' | ' + r.bad : ''}`
  console.log(head); fs.writeFileSync(`${D}/said/${x.id}.txt`, head + '\n' + n.map(y => `${JSON.stringify(y.text.trim().slice(0, 50))} ${y.shows} | ${y.says}${y.notes.map(z => ` ** ${z.kind}: ${z.says}`).join('')}`).join('\n') + '\n')
  await p.screenshot({ path: `${D}/said/${x.id}.png` })
}
await b.close()
