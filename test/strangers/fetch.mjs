// Downloads the 30 programs at their pinned commits into a cache outside this repository.
// Other people's code is never committed here. Usage: node test/strangers/fetch.mjs
import fs from 'fs'; import crypto from 'crypto'
import { execFileSync } from 'child_process'
export const DIR = (process.env.STRANGERS || '/tmp/backwrite-strangers') + '/programs'
export const list = JSON.parse(fs.readFileSync(new URL('./list.json', import.meta.url)))
const get = (r, p) => execFileSync('curl', ['-sfL', '--max-time', '30', `https://raw.githubusercontent.com/${r.repo}/${r.commit}/${p.split('/').map(encodeURIComponent).join('/')}`], { encoding: 'utf8', maxBuffer: 1e7 })
if (process.argv[1]?.endsWith('fetch.mjs')) for (const r of list) {
  const d = `${DIR}/${r.id}`; fs.mkdirSync(d, { recursive: true })
  const html = get(r, r.html), clean = html.replace(/<!--[\s\S]*?-->/g, '')
  const inline = [...clean.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m => !/\bsrc\s*=/i.test(m[1]) && m[2].trim()).map(m => m[2])
  const js = r.scripts.map(s => s === '(inline)' ? inline.shift() : get(r, s)).join('\n;\n')
  if (crypto.createHash('sha256').update(js).digest('hex') !== r.sha256) throw new Error(r.id + ': downloaded script differs from the pinned one')
  const css = r.css.map(c => get(r, c)).join('\n') + [...clean.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m => '\n' + m[1]).join('')
  const body = (html.match(/<body\b[^>]*>([\s\S]*?)(<\/body>|<\/html>|$)/i)?.[1] ?? html.replace(/<head[\s\S]*?<\/head>/i, '').replace(/<!doctype[^>]*>|<\/?html[^>]*>/gi, '')).replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b[\s\S]*?<\/script>/gi, '')
  fs.writeFileSync(`${d}/program.js`, js); fs.writeFileSync(`${d}/body.html`, body); fs.writeFileSync(`${d}/style.css`, css)
  console.log(r.id, js.length)
}
