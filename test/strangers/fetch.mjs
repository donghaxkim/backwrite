// Downloads the 30 programs at their pinned commits into a cache outside this repository.
// Other people's code is never committed here. Usage: node test/strangers/fetch.mjs
import fs from 'fs'; import os from 'os'; import crypto from 'crypto'
import { execFileSync } from 'child_process'
export const DIR = (process.env.STRANGERS || os.tmpdir() + '/backwrite-strangers') + '/programs'
export const list = JSON.parse(fs.readFileSync(new URL(process.env.LIST ? process.env.LIST : process.env.DRAG ? './list-drag.json' : process.env.FRESH ? './list-fresh.json' : './list.json', import.meta.url)))
const get = (r, p) => execFileSync('curl', ['-sfL', '--max-time', '30', `https://raw.githubusercontent.com/${r.repo}/${r.commit}/${p.split('/').map(encodeURIComponent).join('/')}`], { encoding: 'utf8', maxBuffer: 1e7 })
if (process.argv[1]?.endsWith('fetch.mjs')) for (const r of list) try {
  const d = `${DIR}/${r.id}`; fs.mkdirSync(d, { recursive: true })
  const html = get(r, r.html), clean = html.replace(/<!--[\s\S]*?-->/g, '')
  const inline = [...clean.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m => !/\bsrc\s*=/i.test(m[1]) && m[2].trim()).map(m => m[2])
  const js = r.scripts.map(s => s === '(inline)' ? inline.shift() : get(r, s)).join('\n;\n')
  if (crypto.createHash('sha256').update(js).digest('hex') !== r.sha256) throw new Error(r.id + ': downloaded script differs from the pinned one')
  const css = r.css.map(c => get(r, c)).join('\n') + [...clean.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m => '\n' + m[1]).join('')
  const body = (html.match(/<body\b[^>]*>([\s\S]*?)(<\/body>|<\/html>|$)/i)?.[1] ?? html.replace(/<head[\s\S]*?<\/head>/i, '').replace(/<!doctype[^>]*>|<\/?html[^>]*>/gi, '')).replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b[\s\S]*?<\/script>/gi, '')
  fs.writeFileSync(`${d}/page.html`, html)
  // The same page as one file, for pasting: its own scripts and styles put in place of the links to them.
  let whole = html; for (const f of r.scripts.filter(f => f !== '(inline)')) { const t = get(r, f), name = f.split('/').pop().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); whole = whole.replace(new RegExp(`<script\\b[^>]*src\\s*=\\s*["']?[^"'>]*${name}[^>]*>\\s*</script>`, 'i'), () => '<script>\n' + t + '\n</script>') }
  for (const c of r.css) { const t = get(r, c), name = c.split('/').pop().replace(/\./g, '\\.'); whole = whole.replace(new RegExp(`<link\\b[^>]*${name}[^>]*>`, 'i'), () => '<style>\n' + t + '\n</style>') }
  fs.writeFileSync(`${d}/whole.html`, whole)
  fs.writeFileSync(`${d}/program.js`, js); fs.writeFileSync(`${d}/body.html`, body); fs.writeFileSync(`${d}/style.css`, css)
  console.log(r.id, js.length)
} catch (e) { if (!process.env.LIST) throw e; console.log(r.id, 'left out:', String(e.message).slice(0, 80)) }
