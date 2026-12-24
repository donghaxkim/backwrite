// What selection, fetching and running share: where things are, how a program is put together, and the edits.
import fs from 'fs'; import os from 'os'; import path from 'path'; import crypto from 'crypto'; import { execFileSync, spawn } from 'child_process'; import { build } from 'esbuild'; import { order } from '../rules.mjs'; import { edits, loose, wait, prim } from './edits.mjs'
export { order, edits, loose, wait, prim }
export const DIR = process.env.LONG || os.tmpdir() + '/backwrite-long', here = new URL('.', import.meta.url).pathname
export const readJSON = f => JSON.parse(fs.readFileSync(f, 'utf8')), sha = s => crypto.createHash('sha256').update(s).digest('hex')
export const lines = s => s.split('\n').filter(l => l.trim()).length, tier = n => n < 100 ? null : n < 250 ? 'L1' : n < 600 ? 'L2' : n < 1500 ? 'L3' : 'L4'
export const PACKAGES_BEFORE = '2026-12-20' // npm packages are taken as they were on this day, so that a program can be put together again

// ---- repositories: a shallow copy, links in it are not followed ----
export const at = repo => `${DIR}/repos/${repo.replace('/', '__')}`
const git = (a, ms = 90000) => execFileSync('git', ['-c', 'core.symlinks=false', '-c', 'core.hooksPath=/dev/null', '-c', 'core.quotePath=false', ...a], { encoding: 'utf8', maxBuffer: 1e8, timeout: ms, stdio: ['ignore', 'pipe', 'ignore'], env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_LFS_SKIP_SMUDGE: '1' } })
export function clone(repo, commit) {
  const d = at(repo); if (!fs.existsSync(d + '/.git')) { fs.rmSync(d, { recursive: true, force: true }); if (commit) { fs.mkdirSync(d, { recursive: true }); git(['-C', d, 'init', '-q']); git(['-C', d, 'fetch', '-q', '--depth', '1', 'https://github.com/' + repo, commit]); git(['-C', d, 'checkout', '-q', 'FETCH_HEAD']) } else git(['clone', '-q', '--depth', '1', 'https://github.com/' + repo, d]) }
  return { commit: git(['-C', d, 'rev-parse', 'HEAD']).trim(), files: git(['-C', d, 'ls-files']).split('\n').filter(Boolean) }
}

// ---- npm packages: copied next to the repository, their install scripts never run ----
const semver = v => typeof v === 'string' && /^[\d^~<>=*x. |-]+[\w.+-]*$/.test(v) || v === 'latest'
/** Install what a repository says it needs. Versions that are not plain npm versions are left out. */
export function install(repo) {
  const d = `${DIR}/deps/${repo.replace('/', '__')}`; if (fs.existsSync(d + '/done')) return fs.readFileSync(d + '/done', 'utf8') === 'ok'
  fs.mkdirSync(d, { recursive: true }); let ok = false
  try { const p = readJSON(at(repo) + '/package.json'), deps = Object.fromEntries(Object.entries({ ...p.dependencies }).filter(([, v]) => semver(v))); if (Object.keys(deps).length && Object.keys(deps).length <= 15) { fs.writeFileSync(d + '/package.json', JSON.stringify({ private: true, dependencies: deps })); execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--legacy-peer-deps', '--before=' + PACKAGES_BEFORE], { cwd: d, timeout: 90000, stdio: 'ignore' }); ok = true } } catch {}
  fs.writeFileSync(d + '/done', ok ? 'ok' : 'no'); return ok
}
/** One npm package by itself, for the libraries that a page loads from a CDN. Returns its folder and version. */
const versions = new Map()
export function pack(name, range = 'latest') {
  const k = name + '@' + range; if (versions.has(k)) return versions.get(k)
  const d = `${DIR}/libs/${k.replace(/[^\w.@-]/g, '_')}`; if (!fs.existsSync(d + '/node_modules/' + name)) { fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/package.json', '{"private":true}'); execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--before=' + PACKAGES_BEFORE, k], { cwd: d, timeout: 90000, stdio: 'ignore' }) }
  const r = { dir: d + '/node_modules/' + name, version: readJSON(`${d}/node_modules/${name}/package.json`).version }; versions.set(k, r); return r
}
/** Scripts from elsewhere that show nothing of the program's own (icons, counters, styles, help for very old browsers): left out. */
export const SILENT = /fontawesome|font-awesome|ionicons|feather-icons|googletagmanager|google-analytics|buttons\.github\.io|cdn\.tailwindcss|@tailwindcss|html5shiv|respond(\.min)?\.js|pagead|vercel-insights|cloudflareinsights/
/** The address of a library on a CDN -> npm package, version, file. */
export function cdn(url) {
  const u = url.replace(/^(https?:)?\/\//, ''); let m
  if ((m = u.match(/^d3js\.org\/d3\.v(\d+)(\.min)?\.js/))) return { name: 'd3', range: m[1], file: null }
  if ((m = u.match(/^(?:unpkg\.com|cdn\.jsdelivr\.net\/npm)\/((?:@[\w.-]+\/)?[\w.-]+)(?:@([\w.^~-]+))?(?:\/([^?#]*))?/))) return { name: m[1], range: m[2] || 'latest', file: m[3] || null }
  if ((m = u.match(/^code\.jquery\.com\/jquery-([\d.]+?)(\.slim)?(\.min)?\.js/))) return { name: 'jquery', range: m[1], file: 'dist/jquery.js' }
  if ((m = u.match(/^ajax\.googleapis\.com\/ajax\/libs\/jquery\/([\d.]+)\//))) return { name: 'jquery', range: m[1], file: 'dist/jquery.js' }
  if ((m = u.match(/^cdnjs\.cloudflare\.com\/ajax\/libs\/([\w.-]+)\/([\w.-]+)\/(.+?)(\?|#|$)/))) return { name: ({ 'Chart.js': 'chart.js', 'moment.js': 'moment', 'lodash.js': 'lodash', 'underscore.js': 'underscore', 'mustache.js': 'mustache', 'handlebars.js': 'handlebars' })[m[1]] || m[1], range: m[2], file: ({ jquery: 'dist/jquery.js', d3: 'dist/d3.js', lodash: 'lodash.js', moment: 'moment.js' })[m[1].replace(/\.js$/, '')] || 'dist/' + m[3] }
  return null
}
export function library(url) {
  const c = cdn(url); if (!c) return null
  try { const p = pack(c.name, c.range), j = readJSON(p.dir + '/package.json'), first = c.file || (typeof j.jsdelivr === 'string' && j.jsdelivr) || (typeof j.unpkg === 'string' && j.unpkg) || j.main
    for (const f of [first.replace(/[.-]min(?=\.js$)/, ''), first]) { const q = path.join(p.dir, f); if (q.startsWith(p.dir) && fs.existsSync(q) && fs.statSync(q).isFile()) { const text = fs.readFileSync(q, 'utf8'); return minified(text) ? null : { text, name: `${c.name}@${p.version}/${f}` } } } } catch {}
  return null
}
export const minified = s => { const l = s.split('\n').filter(x => x.trim()); return s.length / l.length > 150 || l.some(x => x.length > 5000 && !/data:|["'`]/.test(x)) }

// ---- bundling ----
const NODE = new Set(['fs', 'path', 'os', 'http', 'https', 'net', 'child_process', 'readline', 'crypto', 'util', 'events', 'stream', 'url', 'perf_hooks', 'worker_threads', 'assert', 'vm', 'zlib', 'buffer', 'process', 'tty', 'v8', 'module', 'string_decoder', 'querystring', 'timers', 'dns', 'cluster', 'inspector', 'async_hooks'])
/** Entry files of one repository -> one plain script, by esbuild, not minified. */
export async function bundle(repo, entries, { tests = false } = {}) {
  const root = at(repo), deps = `${DIR}/deps/${repo.replace('/', '__')}/node_modules`; let own; try { own = readJSON(root + '/package.json').name } catch {}
  const shim = here + 'expect.js', go = () => build({
    stdin: { contents: entries.map(e => `import ${JSON.stringify('./' + e)}`).join('\n'), resolveDir: root, sourcefile: 'entry.js' }, absWorkingDir: root, bundle: true, write: false, metafile: true, format: 'iife', platform: 'browser', target: 'esnext', charset: 'utf8', logLevel: 'silent', tsconfigRaw: '{}', nodePaths: [deps], legalComments: 'none', inject: tests ? [shim] : [],
    define: { 'process.env.NODE_ENV': '"development"', process: 'undefined', Buffer: 'undefined', global: 'globalThis' },
    plugins: [{ name: 'ours', setup(b) {
      if (tests) b.onResolve({ filter: /^(vitest|@jest\/globals|chai|assert|node:assert|assert\/strict|node:assert\/strict)$/ }, () => ({ path: shim }))
      if (tests) b.onResolve({ filter: /^node:test$/ }, () => ({ path: here + 'expect-test.js' }))
      if (own && /^[@\w./-]+$/.test(own)) b.onResolve({ filter: new RegExp('^' + own.replace(/[.\/]/g, '\\$&') + '$') }, a => a.pluginData === 'own' ? null : b.resolve('./', { resolveDir: root, kind: a.kind, importer: '', pluginData: 'own' }))
      b.onResolve({ filter: /^\// }, a => a.path === shim ? null : { errors: [{ text: 'absolute path' }] })
    } }],
  })
  let r; try { r = await go() } catch (e) {
    const missing = (e.errors || []).map(x => x.text.match(/^Could not resolve "([^"]+)"/)?.[1]).filter(Boolean)
    if (!missing.length || missing.some(m => /^[./]/.test(m) || m.startsWith('node:') || NODE.has(m.split('/')[0])) || !install(repo)) throw e
    r = await go()
  }
  const outside = Object.keys(r.metafile.inputs).filter(f => { const q = path.resolve(root, f); return !(q.startsWith(root + '/') || q.startsWith(path.dirname(deps) + '/') || q === shim || q === here + 'expect-test.js') && f !== 'entry.js' && !/^<|^\(/.test(f) }); if (outside.length) throw new Error('uses a file outside its repository')
  const used = [...new Set(Object.keys(r.metafile.inputs).map(f => f.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//)?.[1]).filter(Boolean))]
  // The comment that names our stand-in must not say where this folder is, or the hash would depend on it.
  return { src: r.outputFiles[0].text.replace(/^(\s*\/\/ )\S*\/(expect(-test)?\.js)$/gm, '$1$2').replace(/"[^"\n]*\/(expect(-test)?\.js)"\(/g, '"$1"('), packages: used, files: Object.keys(r.metafile.inputs).filter(f => !/node_modules/.test(f)).length }
}
export const NEEDS = /\brequire\s*\(|^\s*(import|export)\b|\bimport\s*\(|\bmodule\.exports\b|^\s*exports\.\w/m
export const FORBIDDEN = /\bprompt\s*\(|\balert\s*\(|\bconfirm\s*\(|\bWScript\b|\bnew (Shared)?Worker|XMLHttpRequest|\bfetch\s*\(|\breadline\b|\bDeno\b|\bBun\b|\bWebSocket\b|\bEventSource\b|\bimportScripts\b|\baxios\b|\$\.(ajax|get|post|getJSON)\b|\bd3\.(csv|json|tsv|text|xml)\s*\(|sendBeacon|serviceWorker/
/** Pages that unpack themselves from scrambled text, or that talk people into running a command. Not something to keep. */
export const HIDDEN = /paste (it|this|the command)?[^.<]{0,40}(terminal|powershell|command prompt|run dialog)|String\.fromCharCode\(parseInt\(\w+, ?16\)\)|\beval\(\s*(atob|unescape|function\s*\(p,a,c,k)|\bnew Function\(\s*atob/i
/** Files that may be a console program by themselves, and test files with what they test. */
export const consoleFiles = files => files.filter(f => /\.(js|mjs|cjs)$/.test(f) && !/(^|\/)(node_modules|dist|build|vendor|bower_components|coverage|lib\/vendor|third_party|\.\w+)\/|[.-]min\.|\.config\.|(^|\/)(gulpfile|Gruntfile|karma|webpack|rollup)|\.d\.js$/i.test(f))
export const isTest = f => /(\.|-|_)(test|spec)s?\.\w+$|(^|\/)(__tests__|tests?|specs?)\//i.test(f)
/** Put a console program together from its record: { repo, path, how }. */
export async function makeConsole(r) {
  const text = fs.readFileSync(`${at(r.repo)}/${r.path}`, 'utf8'); if (r.how === 'plain') return { src: text.replace(/^#!.*/, ''), packages: [], files: 1 }
  return bundle(r.repo, [r.path], { tests: r.how === 'tests' })
}
const join = (base, rel) => { const o = rel.startsWith('/') ? [] : base.split('/').slice(0, -1); for (const s of rel.replace(/[?#].*/, '').split('/')) { if (s === '..') o.pop(); else if (s && s !== '.') { try { o.push(decodeURIComponent(s)) } catch { o.push(s) } } } return o.join('/') }
/** Put a page together: { src, body, css }. Throws with the reason when that can't be done. */
export async function makePage(r) {
  const root = at(r.repo), read = p => { try { if (fs.statSync(`${root}/${p}`).size > 3e6) throw 0; return fs.readFileSync(`${root}/${p}`, 'utf8') } catch { throw new Error('missing file') } }
  const html = read(r.path), clean = html.replace(/<!--[\s\S]*?-->/g, ''), parts = [], modules = [], libs = []; let own = '', k = 0
  for (const m of clean.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = m[1].match(/\btype\s*=\s*["']?([^"'\s>]+)/i)?.[1]; if (type && !/^(module|(text|application)\/(java|ecma)script)$/i.test(type)) { if (/babel|jsx|importmap/i.test(type)) throw new Error('JSX or import map'); continue }
    const src = m[1].match(/\bsrc\s*=\s*["']?([^"'\s>]+)/i)?.[1]
    if (src && /^(https?:)?\/\//.test(src)) { if (SILENT.test(src)) continue; const l = library(src); if (!l) throw new Error('library that could not be found unminified on npm'); libs.push(l.name); parts.push(l.text); continue }
    const text = src ? read(join(r.path, src)) : m[2]; if (!text.trim()) continue; if (minified(text)) throw new Error('minified script'); own += text + '\n'
    if (/module/i.test(type || '')) { if (src) modules.push(join(r.path, src)); else { const f = `${path.dirname(r.path)}/__inline${k++}.js`.replace(/^\.\//, ''); fs.writeFileSync(`${root}/${f}`, text); modules.push(f) } } else parts.push(text)
  }
  if (!own.trim()) throw new Error('no script of its own'); if (HIDDEN.test(own) || HIDDEN.test(html)) throw new Error('hides its code, or tells people to paste a command'); if (FORBIDDEN.test(own)) throw new Error('uses the network, a dialog or a worker')
  let packages = libs, bundled = false; if (modules.length) { const b = await bundle(r.repo, modules); if (FORBIDDEN.test(b.src)) throw new Error('uses the network, a dialog or a worker'); parts.push(b.src); packages = [...libs, ...b.packages]; bundled = true }
  const css = []; for (const m of clean.matchAll(/<link\b[^>]*>/gi)) { const h = m[0].match(/href\s*=\s*["']?([^"'\s>]+\.css)/i)?.[1]; if (h && !/^(https?:)?\/\//.test(h)) try { css.push(read(join(r.path, h))) } catch {} }
  const body = (clean.match(/<body\b[^>]*>([\s\S]*?)(<\/body>|<\/html>|$)/i)?.[1] ?? clean.replace(/<head[\s\S]*?<\/head>/i, '').replace(/<!doctype[^>]*>|<\/?html[^>]*>/gi, '')).replace(/<script\b[\s\S]*?<\/script>/gi, '')
  return { src: parts.join('\n;\n'), body, css: css.join('\n') + [...clean.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m => '\n' + m[1]).join(''), packages, bundled, own: lines(own) }
}

// ---- a console program in a process of its own: it may read files, and has no network ----
export const work = (file, mode, ms) => new Promise(done => {
  const c = spawn('unshare', ['-n', process.execPath, '--permission', '--allow-fs-read=*', '--max-old-space-size=2048', '--no-warnings', here + 'worker.mjs', file, mode], { env: { PATH: process.env.PATH }, stdio: ['ignore', 'pipe', 'pipe'], detached: true }); let s = '', err = '', hang = false
  const t = setTimeout(() => { hang = true; try { process.kill(-c.pid, 'SIGKILL') } catch {} }, ms); c.stdout.on('data', d => { if (s.length < 5e6) s += d }); c.stderr.on('data', d => { if (err.length < 3000) err += d })
  c.on('close', () => { clearTimeout(t); done({ hang, err, said: s.split('\n').filter(l => l.startsWith('@@')).map(l => { try { return JSON.parse(l.slice(2)) } catch { return { garbled: true } } }) }) })
})
