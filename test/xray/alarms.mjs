// node test/xray/alarms.mjs: how often does X-ray say that something stands out on pages that nobody wrote for it? Runs over the pool of
// public pages that the exam of strangers' programs drew from ($STRANGERS/pool). Prints every note, to be read.
import fs from 'fs'
import { open, wait } from './tools.mjs'
const D = process.env.STRANGERS || '/tmp/backwrite-strangers', { b, p, frame } = await open(), t = { pages: 0, shown: 0, numbers: 0, notes: 0, with: 0, crashed: 0, odd: [] }, kinds = {}
const body = h => (h.match(/<body[^>]*>([\s\S]*?)(<\/body>|$)/i)?.[1] ?? h).replace(/<script\b[\s\S]*?<\/script\s*>/gi, '')
for (const f of fs.readdirSync(D + '/pool').filter(f => f.endsWith('.js')).sort((a, b) => parseInt(a) - parseInt(b))) {
  const id = f.slice(0, -3); let html = ''; try { html = body(fs.readFileSync(`${D}/pool/${id}.html`, 'utf8')) } catch {}
  let r; try { const w = await frame(); r = await Promise.race([w.evaluate(([h, j]) => X.ray(h, j), [html, fs.readFileSync(`${D}/pool/${f}`, 'utf8')]), wait(20000).then(() => null)]) } catch (e) { r = { crash: e.message.split('\n').slice(0, 3).join(' ') } }
  t.pages++; if (!r || r.crash) { t.crashed++; console.log(id, 'CRASH', r?.crash || 'hang'); continue }
  if (r.numbers.length) t.shown++; t.numbers += r.numbers.length; let any = false
  for (const n of r.numbers) { kinds[n.kind] = (kinds[n.kind] || 0) + 1; for (const x of n.notes) { t.notes++; any = true; console.log(`${id} ${x.kind} | ${JSON.stringify(n.text.trim().slice(0, 60))} ${n.shows} | ${x.says} | ${n.says.slice(0, 160)}`) } }
  if (any) t.with++
}
await b.close(); console.log(t, kinds)
