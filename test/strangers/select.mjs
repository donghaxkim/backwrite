// Picks candidate programs from public GitHub repositories. Reads code; never runs it.
//
// THE RULES (written before anything was searched or run)
//  1. Repositories come from the fixed searches below, in GitHub's own "best match" order.
//  2. From each repository take the shallowest HTML page (index.html first) and the scripts it loads, in page order.
//  3. Automatic filters. Reject when the page
//       - loads a script from another site (a library), or has no script of its own
//       - uses import/export/require, async/await, fetch/XMLHttpRequest, canvas, workers, or type="module"/"text/babel"
//       - has under 12 or over 400 non-empty lines of script, or does not parse
//       - never writes to the page (innerHTML, textContent, append, createElement...)
//       - holds no numbers or text to edit (fewer than 5 literals)
//     localStorage, timers, DOMContentLoaded and random numbers are allowed: real pages use them.
//  4. Read what is left, in search order, and keep it only if it draws something from data in its own
//     code when it loads. Each skip gets a written reason. Whether Backwrite would cope is NOT a reason.
//  5. Fill each group's quota with the first that pass. One program per author.
//  6. The list is committed before any program is run. Nothing is swapped out afterwards.
import fs from 'fs'; import os from 'os'
import { execFileSync } from 'child_process'
import { parse } from 'acorn'
const DIR = process.env.STRANGERS || os.tmpdir() + '/backwrite-strangers'
export const GROUPS = {
  charts: { quota: 7, q: ['vanilla javascript bar chart', 'svg pie chart vanilla javascript', 'line chart svg javascript no library', 'bar chart from scratch html css javascript'] },
  tables: { quota: 4, q: ['javascript dynamic table from array', 'render table from json vanilla javascript', 'sortable table vanilla javascript'] },
  money: { quota: 5, q: ['invoice vanilla javascript', 'shopping cart vanilla javascript', 'expense tracker vanilla javascript', 'pricing calculator vanilla javascript'] },
  svg: { quota: 4, q: ['svg generator vanilla javascript', 'generative art svg javascript', 'svg clock javascript', 'svg gauge vanilla javascript'] },
  dashboards: { quota: 3, q: ['dashboard vanilla javascript', 'kpi dashboard html css javascript', 'progress dashboard vanilla javascript'] },
  lists: { quota: 4, q: ['product list render array javascript', 'javascript cards from array of objects', 'leaderboard vanilla javascript', 'menu render javascript array'] },
  tools: { quota: 3, q: ['calendar vanilla javascript', 'loan calculator vanilla javascript', 'timeline vanilla javascript'] },
}
// Round two, for groups the first searches could not fill. Same rules, same order. Run with ROUND=2.
export const MORE = {
  charts: { quota: 7, q: ['svg bar chart javascript', 'donut chart javascript svg', 'css bar chart javascript array'] },
  tables: { quota: 4, q: ['javascript array of objects html table', 'student marks table javascript', 'price table javascript'] },
  money: { quota: 5, q: ['shopping cart javascript products array', 'restaurant bill javascript', 'budget app javascript', 'product cart total javascript array', 'online store javascript products'] },
}
// Fresh exam. Same rules, written before searching. ROUND=3. No author from the first exam.
//   Shapes, 9 programs: the first that pass and whose script sets the size or place of a shape at load.
//   Round-one and round-two leftovers in the charts and svg groups come first, then these searches.
//   Text, 6 programs: the first leftovers that pass, two each from tables, money, and dashboards/tools/lists.
export const FRESH = {
  shapes: { quota: 5, q: ['horizontal bar chart vanilla javascript', 'column chart javascript div', 'svg chart plain javascript', 'progress bars javascript array', 'gantt chart vanilla javascript', 'scatter plot svg vanilla javascript', 'gauge svg javascript', 'poll results javascript bars', 'svg pattern generator javascript', 'skills bar javascript'] },
}
// The shape searches above gave too few, so more of them (added before running anything). ROUND=4.
export const FRESH2 = { shapes: { quota: 5, q: ['expenses chart component javascript', 'bar graph html css javascript', 'svg donut chart vanilla', 'sparkline svg javascript', 'sorting visualizer vanilla javascript', 'svg line graph vanilla javascript', 'bar chart javascript array div height', 'chart from scratch javascript no libraries', 'svg radar chart javascript', 'solar system javascript css array', 'seat map javascript svg', 'treemap vanilla javascript'] } }
// The drag exam. Same filters. ROUND=5. No author from either earlier exam. Written before searching.
//   Keep a program only if its script sets the size or place of a shape at load, from data or settings in its own code.
export const DRAG = { drag: { quota: 6, q: ['bar chart vanilla js', 'svg chart vanilla js', 'histogram javascript html css', 'survey results bars javascript', 'budget bars javascript html', 'range chart javascript svg', 'bubble chart svg javascript', 'stacked bar chart javascript css', 'floor plan svg javascript', 'timeline bars javascript array', 'population chart javascript html', 'weather chart javascript svg', 'thermometer javascript css', 'color blocks javascript array style', 'pyramid javascript div width', 'stats bars game javascript html', 'planets javascript array css', 'data visualization vanilla javascript', 'progress bar array vanilla js', 'dom chart javascript'] } }
// Too few again, so ROUND=6 (added before running anything) looks at up to 25 pages of a repository, shallowest first,
// and takes the first page that passes the filters and whose script matches SIZES.
export const SIZES = /\.style\.(width|height|left|top|bottom|transform)\s*=|style=["'][^"']*(width|height|left|top)\s*:\s*\$\{|<(rect|circle|line|ellipse)[^>]*\$\{|createElementNS/
export const DRAG2 = { drag: { quota: 8, q: ['vanilla javascript projects collection', '30 days vanilla javascript projects', '50 projects 50 days html css javascript', 'javascript exercises dom solutions', 'javascript30 solutions', 'vanilla js experiments', 'svg experiments javascript', 'javascript bar chart without library', 'codepen javascript collection', 'javascript dom practice projects', 'mini projects html css js', 'learning svg javascript', 'dataviz from scratch javascript', 'svg charts no dependencies', 'css grid javascript generated', 'frontend mentor expenses chart', 'frontend mentor results summary vanilla', 'freecodecamp javascript projects vanilla', 'javascript shapes div position', 'animated bars javascript', 'solar system svg javascript', 'chess board javascript div', 'tower of hanoi javascript', 'svg map javascript data', 'org chart vanilla javascript', 'calendar heatmap vanilla javascript', 'contribution graph javascript', 'box plot javascript svg', 'equalizer bars javascript', 'candlestick chart svg javascript'] } }
const sleep = ms => new Promise(r => setTimeout(r, ms))
const gh = (...a) => { try { return JSON.parse(execFileSync('gh', ['api', ...a], { encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'ignore'] })) } catch { return null } }
const raw = (r, sha, p) => { try { return execFileSync('curl', ['-sfL', '--max-time', '20', '--max-filesize', '400000', `https://raw.githubusercontent.com/${r}/${sha}/${p.split('/').map(encodeURIComponent).join('/')}`], { encoding: 'utf8', maxBuffer: 1e7 }) } catch { return null } }
const join = (base, rel) => { const o = base.split('/').slice(0, -1); for (const s of rel.replace(/[?#].*/, '').split('/')) { if (s === '..') o.pop(); else if (s && s !== '.') o.push(s) } return o.join('/') }
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
function look(repo) {
  // The repository API is closed to this session, so list files from a shallow, file-less clone (nothing is checked out).
  const tmp = `${DIR}/clones/t`; fs.rmSync(tmp, { recursive: true, force: true })
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1e8, timeout: 40000, stdio: ['ignore', 'pipe', 'ignore'], env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } })
  let sha, names
  try { git('clone', '-q', '--depth', '1', '--filter=blob:none', '--no-checkout', `https://github.com/${repo.full_name}`, tmp); sha = git('-C', tmp, 'rev-parse', 'HEAD').trim(); names = git('-C', tmp, '-c', 'core.quotePath=false', 'ls-tree', '-r', '--name-only', 'HEAD').split('\n').filter(Boolean) } catch { return { no: 'could not clone' } }
  const files = new Set(names)
  const pages = [...files].filter(f => /\.html?$/i.test(f) && !/node_modules|dist\/|build\/|docs\//.test(f)).sort((a, b) => a.split('/').length - b.split('/').length || /index\.html?$/i.test(b) - /index\.html?$/i.test(a) || (a < b ? -1 : 1))
  if (!pages.length) return { sha, no: 'no html page' }
  if (process.env.ROUND !== '6') return lookPage(repo, sha, files, pages[0])
  let first; for (const q of pages.slice(0, 25)) { const r = lookPage(repo, sha, files, q); if (r.js && !SIZES.test(r.js)) { delete r.js; r.no = 'script sizes no shape' } if (r.js) return r; first ||= r }
  return first
}
function lookPage(repo, sha, files, page) {
  const html = raw(repo.full_name, sha, page); if (!html) return { sha, page, no: 'page not readable' }
  const scripts = [], parts = []
  for (const m of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/type\s*=\s*["']?(module|text\/babel|text\/template)/i.test(m[1])) return { sha, page, no: 'module, JSX or template script' }
    const src = m[1].match(/\bsrc\s*=\s*["']?([^"'\s>]+)/i)?.[1]
    if (src && /^(https?:)?\/\//.test(src)) return { sha, page, no: 'library: ' + src.slice(0, 60) }
    if (src) { const p = join(page, src.replace(/^\//, '')); if (!files.has(p)) return { sha, page, no: 'missing script ' + src }; const t = raw(repo.full_name, sha, p); if (t === null) return { sha, page, no: 'unreadable or huge script ' + src }; scripts.push(p); parts.push(t) }
    else if (m[2].trim()) { scripts.push('(inline)'); parts.push(m[2]) }
  }
  const css = []
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) { const h = m[0].match(/href\s*=\s*["']?([^"'\s>]+\.css)/i)?.[1]; if (h && !/^(https?:)?\/\//.test(h)) { const p = join(page, h); if (files.has(p)) css.push(p) } }
  if (!parts.length) return { sha, page, no: 'no script' }
  const js = parts.join('\n;\n'), code = strip(js), n = code.split('\n').filter(l => l.trim()).length
  const info = { sha, page, scripts, css, lines: n }
  if (/^\s*(import|export)\b|\brequire\s*\(/m.test(code)) return { ...info, no: 'import/require' }
  if (/\bfetch\s*\(|XMLHttpRequest|\baxios\b|\basync\b|\bawait\b/.test(code)) return { ...info, no: 'network or async' }
  if (/<canvas/i.test(html) || /getContext\s*\(|new Worker/.test(code)) return { ...info, no: 'canvas or worker' }
  if (n < 12 || n > 400) return { ...info, no: `${n} lines` }
  if (!/innerHTML|textContent|innerText|insertAdjacentHTML|append|createElement|document\.write/.test(code)) return { ...info, no: 'never writes to the page' }
  let lits = 0; try { const s = JSON.stringify(parse(js, { ecmaVersion: 'latest', sourceType: 'script' })); lits = s.split('"type":"Literal"').length - 1 } catch (e) { return { ...info, no: 'does not parse: ' + e.message } }
  if (lits < 5) return { ...info, no: 'too few literals' }
  return { ...info, js, html }
}
if (process.argv[1]?.endsWith('select.mjs')) {
  const six = process.env.ROUND === '6', five = process.env.ROUND === '5' || six, four = process.env.ROUND === '4' || five, three = process.env.ROUND === '3' || four, two = process.env.ROUND === '2' || three
  const log = two ? JSON.parse(fs.readFileSync(`${DIR}/pool.json`, 'utf8')) : [], seen = new Set(log.map(r => r.repo))
  for (const [group, { q, quota }] of Object.entries(six ? DRAG2 : five ? DRAG : four ? FRESH2 : three ? FRESH : two ? MORE : GROUPS)) for (const query of q.slice(+process.env.FROM || 0)) {
    const res = gh('-X', 'GET', 'search/repositories', '-f', `q=${query}`, '-F', 'per_page=25'); await sleep(2200)
    let passed = 0
    for (const repo of res?.items || []) {
      if (seen.has(repo.full_name) || passed >= quota + 2) continue; seen.add(repo.full_name)
      const r = look(repo), { js, html, ...rest } = r
      const row = { group, query, repo: repo.full_name, author: repo.owner.login, licence: repo.license?.spdx_id || 'none stated', stars: repo.stargazers_count, ...rest }
      if (js) { row.file = log.length + ''; fs.writeFileSync(`${DIR}/pool/${row.file}.js`, js); fs.writeFileSync(`${DIR}/pool/${row.file}.html`, html); passed++ }
      log.push(row); fs.writeFileSync(`${DIR}/pool.json`, JSON.stringify(log, null, 1))
    }
    console.log(group, '|', query, '| found', res?.items?.length ?? 'error', '| passed filters', passed)
  }
}
