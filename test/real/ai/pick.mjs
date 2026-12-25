// AI=<folder> node test/real/ai/pick.mjs page   (and: project)   goes through found.json in a fixed random order and keeps what passes.
// "pick.mjs lock" writes list-A.json and list-B.json. Never runs Backwrite on anything, and prints counts only, so that set B stays unread.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { DIR, readJSON, order, sha, HIDDEN } from './common.mjs'; import { make, download, home } from './make.mjs'; import { open, close, usable, lim } from './frame.mjs'
const cmd = process.argv[2], here = new URL('.', import.meta.url).pathname, ROOM = 30, HOURS = +process.env.HOURS || 1.5, file = k => `${DIR}/kept-${k}.json`
/** Where a project may stand in its repository, the first that is one. */
const PLACES = ['', 'frontend/', 'client/', 'web/', 'app/']
const SAYS = { claude: /(generated|built|made|created|written|coded|crafted|developed)\s+(\w+\s+){0,2}(by|with|using)\s+(\[)?(anthropic'?s?\s+)?claude\b/i, chatgpt: /(generated|built|made|created|written|coded|developed)\s+(\w+\s+){0,2}(by|with|using)\s+(\[)?(openai'?s?\s+)?chat-?gpt\b/i }
/** The page must say it of itself: in a comment, in <meta>, or in its footer or a credit line. Pages that only talk about an AI tool, or show texts or pictures made with one, don't count. */
function credit(t, tool) {
  for (const m of t.matchAll(new RegExp(SAYS[tool], 'gi'))) {
    const before = t.slice(0, m.index), last = s => before.toLowerCase().lastIndexOf(s), said = m[0].toLowerCase().replace(/\s+/g, ' '), near = before.slice(Math.max(last('>'), last('<!--') + 3) + 1).replace(/\s+/g, ' ').slice(-60), open = before.slice(last('<')) + t.slice(m.index).split('>')[0]
    if (last('<script') > last('</script') || /\b(content|contents|texts?|images?|pictures?|photos?|stories|colou?r|summar\w+|answers?|teams?|code|examples?|not|if|are|is|were)\b[^.•·|]*$/i.test(near)) continue
    if (last('<!--') > last('-->')) return `a comment says "${said}"`; if (/^<meta\b/i.test(open)) return `<meta> says "${said}"`
    if (last('<footer') > last('</footer') || /<\w+[^<>]*\b(class|id)=["'][^"']*(footer|credit|watermark|badge|attribution|generated)[^"']*["'][^<>]*>[^<]*$/i.test(before)) return `its footer or credit line says "${said}"`
  }
  return null
}
/** Of a repository whose commit has the trailer: its only HTML file with a script. */
function onlyPage(r) { r.commit = download(r) || r.commit; const l = execFileSync('find', [home(r), '-name', '*.html', '-size', '-3000k', '-not', '-path', '*/node_modules/*'], { encoding: 'utf8' }).split('\n').filter(Boolean).filter(f => (fs.readFileSync(f, 'utf8').match(/<script\b[^>]*>[\s\S]*?<\/script/gi) || []).join('\n').split('\n').length >= 20); return l.length === 1 ? path.relative(home(r), l[0]) : null }
/** The mark in the repository that says an AI tool made it, in a few words, or null. */
function proof(r) {
  if (r.by === 'commits') return r.trailer ? 'commit with a Co-Authored-By: Claude trailer' : null
  if (r.kind === 'page') return credit(fs.readFileSync(path.join(home(r), r.path), 'utf8'), r.tool)
  const d = home(r), t = f => { try { return fs.readFileSync(d + '/' + f, 'utf8') } catch { return '' } }, pkg = t(path.join(r.path, 'package.json')), readme = t('README.md') + t(path.join(r.path, 'README.md'))
  if (/lovable-tagger/.test(pkg)) return 'lovable-tagger in package.json'; if (/lovable\.dev\/projects\//.test(readme)) return 'README links to its Lovable project'
  if (fs.existsSync(path.join(d, r.path, '.bolt')) || fs.existsSync(d + '/.bolt')) return 'a .bolt folder'; if (/"vite-react-typescript-starter"/.test(pkg)) return "Bolt's name in package.json"
  if (/v0\.dev\/chat|(built|generated|created|made|designed) (with|by|using|in) \[?v0\b/i.test(readme)) return 'README says v0'
  return null
}
if (cmd === 'lock') {
  const sets = { A: [], B: [] }, named = r => ({ ...r, tool: /ovable/.test(r.proof) ? 'lovable' : /olt/.test(r.proof) ? 'bolt' : /v0/.test(r.proof) ? 'v0' : r.tool })
  for (const kind of ['page', 'project']) { const by = new Map(readJSON(file(kind)).map(r => [r.id, named(r)])); order([...by.keys()], 'backwrite-ai-lock').forEach((id, i) => sets[i % 2 ? 'B' : 'A'].push(by.get(id))) }
  for (const [s, l] of Object.entries(sets)) { fs.writeFileSync(`${here}list-${s}.json`, '[\n' + l.map(x => JSON.stringify(x)).join(',\n') + '\n]\n'); console.log(s, l.length, l.filter(r => r.kind === 'page').length, 'pages') }
} else {
  await open(); const got = fs.existsSync(file(cmd)) ? readJSON(file(cmd)) : [], done = new Set(fs.existsSync(`${DIR}/seen-${cmd}.json`) ? readJSON(`${DIR}/seen-${cmd}.json`) : []), skip = {}, no = w => { skip[w] = (skip[w] || 0) + 1; if (process.env.LOG) fs.appendFileSync(process.env.LOG, w + '\n') }, end = Date.now() + HOURS * 36e5; let tried = 0
  // One queue for each tool (projects) or subject (pages), taken by turns.
  const of = new Map(); for (const r of readJSON(DIR + '/found.json')) if (r.kind === cmd) { const k = cmd === 'page' ? r.subject : r.tool; if (!of.has(k)) of.set(k, new Map()); of.get(k).set(r.repo + ' ' + (r.path || ''), r) }
  const queues = [...of.values()].map(m => order([...m.keys()], 'backwrite-ai').map(k => m.get(k))), room = r => cmd === 'page' ? got.filter(g => g.subject === r.subject).length < 4 : got.filter(g => g.tool === r.tool).length < 10
  while (queues.some(q => q.length) && got.length < ROOM && Date.now() < end) for (const q of queues) {
    const r = q.shift(); if (!r || got.length >= ROOM) continue; const key = r.repo + ' ' + (r.path || ''); if (done.has(key)) continue; done.add(key)
    if (got.some(g => g.author === r.author)) { no('author already there'); continue } if (!room(r)) { no('no room'); q.length = 0; continue }
    r.id = sha(key).slice(0, 10); tried++
    try {
      if (cmd === 'page' && !r.commit) { no('no commit'); continue }
      if (cmd === 'page' && r.by === 'commits') { if (!proof(r)) { no('no proof'); continue } const f = onlyPage(r); if (!f) { no('not one page in the repository'); continue } r.path = f }
      if (cmd === 'project') {
        // Look at package.json first: most of what the searches find is something else.
        const at = r.commit || 'HEAD', raw = f => { try { return JSON.parse(execFileSync('curl', ['-sSfL', '--max-time', '30', `https://raw.githubusercontent.com/${r.repo}/${at}/${f}`], { encoding: 'utf8', maxBuffer: 1e7, stdio: ['ignore', 'pipe', 'ignore'] })) } catch { return null } }
        const dir = PLACES.find(d => { const p = raw(d + 'package.json'), x = { ...p?.dependencies, ...p?.devDependencies }; return x.vite && x.react && !x.next }); if (dir === undefined) { no('not Vite and React'); continue }
        r.path = dir.slice(0, -1) || '.'; r.commit = download({ ...r, commit: at }) || r.commit; if (!/^[0-9a-f]{40}$/.test(r.commit)) { no('no commit'); continue } if (!fs.existsSync(path.join(home(r), r.path, 'index.html'))) { no('no index.html'); continue }
      } else if (!fs.existsSync(path.join(home(r), r.path))) { fs.mkdirSync(path.dirname(path.join(home(r), r.path)), { recursive: true }); execFileSync('curl', ['-sSfL', '--max-time', '60', '--max-filesize', '3000000', `https://raw.githubusercontent.com/${r.repo}/${r.commit}/${r.path.split('/').map(encodeURIComponent).join('/')}`, '-o', path.join(home(r), r.path)], { stdio: 'pipe' }) }
      r.proof ||= proof(r); if (!r.proof) { no('no proof'); continue }
    } catch (e) { if (process.env.LOG) fs.appendFileSync(process.env.LOG, String(e.message).slice(0, 300) + '\n'); no('could not be downloaded'); continue }
    let a; try { a = await lim(make(r), 300000, 'took too long') } catch (e) { no(e.errors ? 'could not be put together' : /ETIMEDOUT|npm/.test(e.message) ? 'packages could not be installed' : e.message.slice(0, 60)); if (process.env.LOG) fs.appendFileSync(process.env.LOG, `${r.id} ${String(e.message).slice(0, 300)}\n`); continue }
    if (HIDDEN.test(a.own ?? Object.values(a.text).join('\n'))) { no('hides its code'); continue }
    const why = await usable(a, a.src); if (why) { no(why); continue }
    const text = Object.entries(a.text).filter(([k]) => !/\.css$|json$/.test(k)).map(([, t]) => t).join('\n'); got.push({ id: r.id, kind: r.kind, tool: r.tool, proof: r.proof, subject: r.subject, repo: r.repo, author: r.author, commit: r.commit, path: r.path, ...(a.jsx && { jsx: true }), lines: text.split('\n').filter(l => l.trim()).length, sha256: sha(JSON.stringify(a.text)) })
    fs.writeFileSync(file(cmd), JSON.stringify(got, null, 1)); console.log(cmd, 'tried', tried, 'kept', got.length)
  }
  fs.writeFileSync(`${DIR}/seen-${cmd}.json`, JSON.stringify([...done])); fs.writeFileSync(`${DIR}/skipped-${cmd}.json`, JSON.stringify(skip, null, 1)); console.log(cmd, 'tried', tried, 'kept', got.length, JSON.stringify(skip)); await close(); process.exit()
}
