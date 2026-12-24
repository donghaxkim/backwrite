// Picks the programs by the rules in README.md and writes list-1.json and list-2.json. Never loads Backwrite.
import fs from 'fs'; import crypto from 'crypto'; import { spawn, execFileSync } from 'child_process'
import { order, banned } from './rules.mjs'; import { parse } from 'acorn'
export const DIR = process.env.REAL, here = new URL('.', import.meta.url).pathname
/** Run worker.mjs on a file. Resolves to what it said, or to { hang: true }. */
export const work = (file, mode, ms) => new Promise(done => { let s = ''; const c = spawn('node', ['--permission', '--allow-fs-read=*', '--max-old-space-size=900', '--no-warnings', here + 'worker.mjs', file, mode], { env: { PATH: process.env.PATH }, stdio: ['ignore', 'pipe', 'pipe'] }), t = setTimeout(() => { c.kill('SIGKILL') ; s += '\n@@{"hang":true}\n' }, ms); let err = ''; c.stdout.on('data', d => { if (s.length < 5e6) s += d }); c.stderr.on('data', d => { if (err.length < 2000) err += d }); c.on('close', () => { clearTimeout(t); done({ said: s.split('\n').filter(l => l.startsWith('@@')).map(l => { try { return JSON.parse(l.slice(2)) } catch { return { garbled: true } } }), err }) }) })
if (process.argv[1]?.endsWith('select.mjs')) {
  const files = (d, re) => execFileSync('git', ['-C', `${DIR}/${d}`, '-c', 'core.quotePath=false', 'ls-files'], { encoding: 'utf8', maxBuffer: 1e8 }).split('\n').filter(f => re.test(f)), head = d => execFileSync('git', ['-C', `${DIR}/${d}`, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
  // SET=3: the next 150 of each, in the same order.
  const most = process.env.SET ? 150 * process.env.SET : 300, got = [], skipped = {}
  for (const [tier, d, repo, re, min] of [['examples', 'mdn', 'mdn/interactive-examples', /^live-examples\/js-examples\/.*\.js$/, 1], ['tasks', 'rosetta', 'acmeism/RosettaCodeData', /^Task\/.*\/JavaScript\/.*\.js$/, 4]]) {
    const commit = head(d), todo = order(files(d, re)); let n = 0; const skip = skipped[tier] = {}
    const no = w => { skip[w] = (skip[w] || 0) + 1 }
    const next = async () => { while (n < most && todo.length) { const f = todo.shift(), path = `${DIR}/${d}/${f}`; let src; try { src = fs.readFileSync(path, 'utf8') } catch { no('unreadable'); continue }
      if (banned.test(src)) { no('uses something the rules leave out'); continue } if (src.split('\n').filter(l => l.trim()).length < min) { no('too short'); continue } try { parse(src, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowHashBang: true }) } catch { no('does not parse'); continue }
      const { said: [r] } = await work(path, 'check', 2500); if (!r || r.hang) { no('over 2 seconds'); continue } if (r.error) { no('throws'); continue } if (!r.same) { no('not the same twice'); continue } if (!r.edits) { no('prints no text or number'); continue }
      n++; got.push({ tier, repo, commit, path: f, sha256: crypto.createHash('sha256').update(src).digest('hex'), lines: src.split('\n').filter(l => l.trim()).length }) } }
    await Promise.all([next(), next()]); console.log(tier, n, JSON.stringify(skip))
  }
  const rank = new Map(order(got.map(g => g.path)).map((p, i) => [p, i])); got.sort((a, b) => rank.get(a.path) - rank.get(b.path))
  if (process.env.SET) { const had = new Set([1, 2].flatMap(k => JSON.parse(fs.readFileSync(`${here}list-${k}.json`))).map(x => x.path)); fs.writeFileSync(`${here}list-${process.env.SET}.json`, '[\n' + ['examples', 'tasks'].flatMap(t => got.filter(g => g.tier === t && !had.has(g.path)).slice(0, 150)).map(x => JSON.stringify(x)).join(',\n') + '\n]\n') }
  else for (const s of [1, 2]) { const l = ['examples', 'tasks'].flatMap(t => { const all = got.filter(g => g.tier === t); return s === 1 ? all.slice(0, 150) : all.slice(150, 300) }); fs.writeFileSync(`${here}list-${s}.json`, '[\n' + l.map(x => JSON.stringify(x)).join(',\n') + '\n]\n'); console.log('set', s, l.length) }
}
