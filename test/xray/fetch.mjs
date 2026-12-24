// node test/xray/fetch.mjs [how many] [list to write] [list to leave out]
// Fetches public repositories (test/xray/candidates.json) from codeload.github.com and keeps the pages that can be tried:
// at most 2 per repository (4 from the two that are collections of dashboards), in the order found, that run plainly without an error and show at least 8 numbers. Nothing here judges a page by what X-ray
// says of it. Their code stays outside this repository, in $XRAY (default /tmp/backwrite-xray), and runs only in a sandboxed frame with no network.
import fs from 'fs'; import path from 'path'
import { execFileSync } from 'child_process'
import { parse } from 'acorn'
import { open, wait } from './tools.mjs'
import { numbersIn } from './set.mjs'
const here = new URL('.', import.meta.url).pathname, D = process.env.XRAY || '/tmp/backwrite-xray', most = +process.argv[2] || 18, out = process.argv[3] || 'pages.json', had = new Set(process.argv[4] ? JSON.parse(fs.readFileSync(here + process.argv[4], 'utf8')).map(x => x.repo + x.page) : [])
const files = (d, out = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.isSymbolicLink() || /^(node_modules|\.git|dist|vendor)$/.test(e.name)) continue; const f = path.join(d, e.name); if (e.isDirectory()) files(f, out); else if (/\.html?$/i.test(e.name)) out.push(f) } return out }
/** The page as one text without its scripts, and its own scripts as one program. */
export function split(file, top) {
  let html = fs.readFileSync(file, 'utf8'), js = '', css = '', left = [], no = null
  const local = src => { const f = path.resolve(path.dirname(file), src.split(/[?#]/)[0]); return !/^(https?:)?\/\//.test(src) && f.startsWith(top) && fs.existsSync(f) && !fs.lstatSync(f).isSymbolicLink() ? fs.readFileSync(f, 'utf8') : null }
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi, (m, a, body) => {
    const src = a.match(/\bsrc\s*=\s*["']?([^"'\s>]+)/i)?.[1], type = a.match(/\btype\s*=\s*["']?([^"'\s>]+)/i)?.[1] || ''
    if (/module|babel|jsx/i.test(type)) no = 'module or JSX'; if (type && !/javascript/i.test(type)) return ''
    if (src) { const t = local(src); if (t === null || /\.min\.js/.test(src) || t.length > 3e5) left.push(src); else js += t + '\n;\n' } else js += body + '\n;\n'
    return ''
  }).replace(/<link\b[^>]*href\s*=\s*["']?([^"'\s>]+)[^>]*>/gi, (m, h) => { if (/\.css/.test(h)) css += local(h) || ''; return '' })
  for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) css += m[1]
  return { html: (html.match(/<body[^>]*>([\s\S]*?)(<\/body>|$)/i)?.[1] ?? html.replace(/<head[\s\S]*?<\/head>/i, '')).trim(), js, css, left, no }
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const { b, frame } = await open(), kept = [], log = []
  for (const repo of JSON.parse(fs.readFileSync(here + 'candidates.json', 'utf8'))) {
    if (kept.length >= most) break
    const dir = `${D}/repos/${repo.replace('/', '__')}`
    try { if (!fs.existsSync(dir)) { fs.mkdirSync(dir); execFileSync('sh', ['-c', 'curl -sSfL --max-time 60 --max-filesize 60000000 "$1" -o "$2/a.tgz" && tar xzf "$2/a.tgz" -C "$2" --strip-components=1 --no-same-owner && rm "$2/a.tgz"', 'sh', `https://codeload.github.com/${repo}/tar.gz/HEAD`, dir], { stdio: 'pipe' }) } } catch (e) { log.push([repo, 'could not be fetched']); continue }
    let mine = 0
    for (const file of files(dir).sort((a, b) => a.split('/').length - b.split('/').length || (a < b ? -1 : 1)).slice(0, 40)) {
      if (mine === (/report-dashboard|admin-dashboards/.test(repo) ? 4 : 2) || kept.length >= most) break
      const name = file.slice(dir.length + 1), no = w => log.push([repo, name, w])
      if (had.has(repo + name)) { mine++; continue }
      if (/login|sign-?(in|up)|404|error|form|crop|blank|landing/i.test(name)) { no('not a report, by its name'); continue }
      try {
        const s = split(file, dir); if (s.no) { no(s.no); continue } if (/\{\{|\{%/.test(s.html)) { no('a template for a server'); continue } if (s.js.trim().length < 200) { no('hardly any script'); continue } if (/\b(fetch|XMLHttpRequest|axios)\b/.test(s.js)) { no('network'); continue }
        parse(s.js, { ecmaVersion: 'latest', allowReturnOutsideFunction: true })
        const f = await frame(s.css), r = await Promise.race([f.evaluate(([h, j]) => X.plain(h, j, true), [s.html, s.js]), wait(8000).then(() => ({ error: 'too slow' }))]); if (r.error) { no('throws: ' + r.error.slice(0, 60)); continue }
        const n = r.out.flatMap(numbersIn).length; if (n < 8) { no(n + ' numbers'); continue }
        const id = `${repo.replace('/', '-').slice(0, 40)}-${name.replace(/[^\w]+/g, '-').replace(/-html?$/, '')}`.slice(0, 60); fs.mkdirSync(`${D}/pages/${id}`, { recursive: true })
        for (const [k, v] of [['body.html', s.html], ['program.js', s.js], ['style.css', s.css]]) fs.writeFileSync(`${D}/pages/${id}/${k}`, v)
        kept.push({ id, repo, page: name, numbers: n, scriptLines: s.js.split('\n').filter(l => l.trim()).length, left: s.left }); mine++; no('KEPT, ' + n + ' numbers')
      } catch (e) { no('does not parse: ' + String(e.message).slice(0, 50)) }
    }
  }
  await b.close(); fs.writeFileSync(D + '/log.txt', log.map(l => l.join(' | ')).join('\n')); fs.writeFileSync(here + out, JSON.stringify(kept, null, 1) + '\n'); console.log(kept.map(k => `${k.id} ${k.numbers} numbers, ${k.scriptLines} lines${k.left.length ? ', without ' + k.left.length + ' library files' : ''}`).join('\n'))
}
