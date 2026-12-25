// From a downloaded page or project to something that can be run: { html, attrs, body, css } and one plain script, or files for project().
// Nothing of it is run here. Whatever has to be run (a Tailwind configuration) runs in the sandboxed page.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { build } from 'esbuild'; import { createRequire } from 'module'
import { DIR, readJSON, library, SILENT, PACKAGES_BEFORE } from './common.mjs'; import { setUp } from '../../../src/project.js'; import { ask, fresh } from './frame.mjs'
const read = f => fs.readFileSync(f, 'utf8'), there = f => fs.existsSync(f) && fs.statSync(f).isFile()
const curl = (url, out) => { fs.mkdirSync(path.dirname(out), { recursive: true }); execFileSync('curl', ['-sSfL', '--max-time', '90', '--max-filesize', '60000000', url, '-o', out], { stdio: 'pipe' }) }
export const home = r => `${DIR}/repos/${r.id}`
const get = (r, p) => { const f = path.join(home(r), p); if (!f.startsWith(home(r) + '/')) throw new Error('a path outside the repository'); if (!there(f)) curl(`https://raw.githubusercontent.com/${r.repo}/${r.commit}/${p.split('/').map(encodeURIComponent).join('/')}`, f); return read(f) }
/** All of a repository at one commit, without links and without node_modules. */
export function download(r) {
  const d = home(r), done = d + '/.done'; if (fs.existsSync(done)) return read(done); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); const t = `${DIR}/${r.id}.tgz`
  try {
    curl(`https://codeload.github.com/${r.repo}/tar.gz/${r.commit}`, t); execFileSync('tar', ['xzf', t, '-C', d, '--strip-components=1', '--no-same-owner', '--exclude=*/node_modules/*'], { stdio: 'pipe' })
    // An archive made by git says which commit it is.
    const id = execFileSync('sh', ['-c', 'gzip -dc "$1" 2>/dev/null | git get-tar-commit-id', 'sh', t], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); execFileSync('find', [d, '-type', 'l', '-delete']); fs.writeFileSync(done, id); return id
  } finally { fs.rmSync(t, { force: true }) }
}

// ---- Tailwind, from our own copy; the styles only decide what is visible ----
const EXTRA = `:root{--background:0 0% 100%;--foreground:222 47% 11%}`
async function config(text, dir) {
  if (!text) return {}
  try {
    const { outputFiles } = await build({ stdin: { contents: text, resolveDir: dir, loader: 'ts' }, bundle: true, write: false, format: 'iife', globalName: 'conf', platform: 'browser', logLevel: 'silent', tsconfigRaw: '{}', plugins: [{ name: 'none', setup(b) { b.onResolve({ filter: /^[^./]/ }, a => a.kind === 'entry-point' ? null : { path: a.path, namespace: 'none' }); b.onLoad({ filter: /.*/, namespace: 'none' }, () => ({ contents: 'const f = () => ({}); f.fontFamily = { sans: ["sans-serif"], mono: ["monospace"], serif: ["serif"] }; f.withOptions = () => f; module.exports = f; module.exports.default = f' })) } }] })
    await fresh(''); return JSON.parse(await ask(s => { const c = new Function('module', 'require', s + ';return conf')({}, () => () => ({})); return JSON.stringify({ theme: (c.default || c).theme, darkMode: (c.default || c).darkMode, prefix: (c.default || c).prefix }) }, outputFiles[0].text)) || {}
  } catch { return {} }
}
export async function styles(css, contents, conf, dir) {
  const four = /@import\s+["']tailwindcss/.test(css); if (!four && !/@tailwind\b/.test(css)) return css
  if (!four) {
    const req = createRequire(DIR + '/tools3/x.js'), postcss = req('postcss'), tw = req('tailwindcss'), c = await config(conf, dir); let text = css.replace(/@import\s+(url\()?["']?https?:[^;]*;/g, '')
    for (let k = 0; k < 40; k++) try { return (await postcss([tw({ ...c, content: contents.map(raw => ({ raw, extension: 'html' })), plugins: [req('tailwindcss-animate')] })]).process(text, { from: undefined })).css } catch (e) { const bad = e.message.match(/The `([^`]+)` class does not exist/)?.[1]; if (!bad) break; text = text.split(bad).join('') }
    return css
  }
  const { compile } = await import(DIR + '/tools4/node_modules/tailwindcss/dist/lib.mjs'), base = DIR + '/tools4/node_modules'
  const load = async id => { const f = id === 'tailwindcss' ? base + '/tailwindcss/index.css' : /^tailwindcss\//.test(id) ? `${base}/${id.replace(/(\.css)?$/, '.css')}` : id === 'tw-animate-css' ? base + '/tw-animate-css/dist/tw-animate.css' : null; return { path: id, base, content: f && there(f) ? read(f) : '' } }
  try { const c = await compile(css.replace(/@import\s+(url\()?["']?https?:[^;]*;/g, ''), { base, loadStylesheet: load, loadModule: async id => ({ path: id, base, module: () => {} }) }); return c.build([...new Set(contents.flatMap(t => t.split(/[\s"'`<>{}]+/)))]) } catch { return css }
}

// ---- (a) a page in one HTML file ----
/** Scripts that run. Others hold data that the page reads, and stay in its HTML. */
const CODE = /^(|module|text\/babel|text\/jsx|(text|application)\/(x-)?(java|ecma)script)$/i
const attrs = s => [...(s || '').matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m => [m[1], m[2] ?? m[3]])
const GLOBALS = { React: 'import React from "react";', ReactDOM: 'import ReactDOM from "react-dom";', Recharts: 'import * as Recharts from "recharts";', PropTypes: 'import PropTypes from "prop-types";' }
export async function makePage(r) {
  const whole = get(r, r.path), clean = whole.replace(/<!--[\s\S]*?-->/g, ''), parts = [], babel = [], libs = [], left = [], files = { [r.path]: whole }; let own = '', conf = '', wind = false
  if (/\{\{\s*\w|\{%\s|<\?php|<%/.test(clean.replace(/<script[\s\S]*?<\/script>/gi, ''))) throw new Error('a template for a server')
  for (const m of clean.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    const a = Object.fromEntries(attrs(m[1].replace(/=\s*([^\s"'>]+)/g, '="$1"'))), type = a.type || ''
    if (a.src && /^(https?:)?\/\//.test(a.src)) { files[a.src] = ''; if (/tailwind/.test(a.src)) { wind = true; files[a.src] = 'window.tailwind = {}' } else if (/babel/.test(a.src) || SILENT.test(a.src)) continue; else if (/\/(react|react-dom|recharts|prop-types)[@/]/.test(a.src)) left.push(a.src); else { const l = library(a.src); if (!l) throw new Error('a library that npm does not have unminified'); libs.push(l.name); parts.push(files[a.src] = l.text) } continue }
    if (type && !/^(module|text\/babel|text\/jsx|(text|application)\/(java|ecma)script)$/i.test(type)) continue
    const text = a.src ? get(r, path.posix.join(path.posix.dirname(r.path), a.src.replace(/[?#].*/, ''))) : m[2]; if (a.src) files[path.posix.join(path.posix.dirname(r.path), a.src.replace(/[?#].*/, ''))] = text; if (!text.trim()) continue
    if (/^\s*(window\.)?tailwind\.config\s*=/.test(text)) { conf = text.replace(/^\s*(window\.)?tailwind\.config\s*=/, 'export default '); wind = true; continue }
    own += text + '\n'; if (/babel|jsx/i.test(type)) babel.push(text); else if (/module/i.test(type)) { if (/^\s*import\b/m.test(text)) throw new Error('imports from an address'); parts.push(text) } else parts.push(text)
  }
  if (own.split('\n').filter(l => l.trim()).length < 20) throw new Error('hardly any script of its own')
  if (left.length && !babel.length) throw new Error('React without JSX')
  let css = ''; for (const m of clean.matchAll(/<link\b[^>]*>/gi)) { const h = m[0].match(/href\s*=\s*["']?([^"'\s>]+\.css)/i)?.[1]; if (h && !/^(https?:)?\/\//.test(h)) try { css += get(r, path.posix.join(path.posix.dirname(r.path), h)) + '\n' } catch {} }
  for (const m of clean.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) css += m[1] + '\n'
  if (wind) css = await styles('@tailwind base;@tailwind components;@tailwind utilities;\n', [clean], conf, home(r)) + css
  const open = clean.match(/<body\b([^>]*)>/i), body = (clean.match(/<body\b[^>]*>([\s\S]*?)(<\/body>|<\/html>|$)/i)?.[1] ?? clean.replace(/<head[\s\S]*?<\/head>/i, '').replace(/<!doctype[^>]*>|<\/?html[^>]*>/gi, '')).replace(/<script\b([^>]*)>[\s\S]*?<\/script\s*>/gi, (m, a) => CODE.test(a.match(/\btype\s*=\s*["']?([^"'\s>]*)/i)?.[1] ?? '') ? '' : m).replace(/<style\b[\s\S]*?<\/style>/gi, '')
  const a = { html: attrs(clean.match(/<html\b([^>]*)>/i)?.[1]), attrs: attrs(open?.[1]), body, css }
  if (!babel.length) return { ...a, src: parts.join('\n;\n'), text: { [r.path]: whole }, own, files: { files, page: r.path } }
  // JSX that the page translates in the browser: the same as a project of one file, with the libraries that its scripts name.
  if (parts.length) throw new Error('JSX together with other scripts')
  const js = babel.join('\n;\n'), head = Object.entries(GLOBALS).filter(([g]) => new RegExp(`\\b${g}\\b`).test(js)).map(([, i]) => i).join(''), d = `${home(r)}/__jsx`; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/main.jsx', head + js); fs.writeFileSync(d + '/package.json', JSON.stringify({ dependencies: { react: '18', 'react-dom': '18', recharts: '2', 'prop-types': '15' } }))
  return { ...a, ...await project(r, d, 'main.jsx', { css: a.css }), body, css: a.css, jsx: true, own, text: { [r.path]: whole } }
}

// ---- (b) Vite and React ----
const OWN = /\.([cm]?[jt]sx?|json|css)$/
function own(d) { const out = {}; (function walk(q) { for (const e of fs.readdirSync(path.join(d, q), { withFileTypes: true })) { const f = q ? q + '/' + e.name : e.name; if (e.isDirectory()) { if (!/^(node_modules|\..*|dist|build|coverage)$/.test(e.name) && f !== 'supabase') walk(f) } else if (e.isFile() && OWN.test(e.name) && !/(^|\/)(package-lock\.json|.*\.min\.js|.*\.d\.ts)$/.test(f) && fs.statSync(path.join(d, f)).size < 2e6) out[f] = read(path.join(d, f)) } })(''); return out }
export const settings = d => { const env = {}; for (const f of ['.env', '.env.production']) if (there(d + '/' + f)) for (const m of read(d + '/' + f).matchAll(/^\s*(VITE_\w+)\s*=\s*["']?(.*?)["']?\s*$/gm)) env[m[1]] = m[2]; return { MODE: 'production', PROD: true, DEV: false, SSR: false, BASE_URL: '/', ...env } }
/** One plain script by esbuild. `changed` holds files that an edit has rewritten. */
export async function bundle(d, entry, { env, changed = {}, outside, deps } = {}) {
  const files = new Set(), names = new Set(), at = there(d + '/vite.config.ts') || there(d + '/vite.config.js') ? { '@': d + '/src' } : {}
  const r = await build({ entryPoints: [d + '/' + entry], absWorkingDir: d, bundle: true, write: false, metafile: true, format: 'iife', platform: 'browser', target: 'esnext', charset: 'utf8', logLevel: 'silent', jsx: 'automatic', legalComments: 'none', alias: at, nodePaths: deps ? [deps] : [], conditions: ['production'], define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env': JSON.stringify(env), global: 'globalThis' },
    plugins: [{ name: 'ours', setup(b) {
      if (outside) b.onResolve({ filter: /^[^./]/ }, a => { if (a.kind === 'entry-point' || /^(@\/|~|\$|src\/|data:|https?:)/.test(a.path) || a.pluginData) return null; names.add(a.path.match(/^(@[^/]+\/)?[^/]+/)[0]); return { path: a.path, external: true } })
      b.onResolve({ filter: /^\// }, a => a.kind === 'entry-point' ? null : there(d + '/public' + a.path) ? { path: d + '/public' + a.path } : a.path.startsWith(d) ? null : { path: path.join(d, a.path) })
      b.onLoad({ filter: /\.(css|scss|sass|less)$/ }, a => { files.add(a.path); return { contents: /\.module\./.test(a.path) ? 'export default new Proxy({}, { get: (_, k) => String(k) })' : '', loader: 'js' } })
      b.onLoad({ filter: /\.(png|jpe?g|gif|svg|webp|avif|ico|mp[34]|woff2?|ttf|otf|pdf)$/i }, a => ({ contents: `export default ${JSON.stringify('/' + path.relative(d, a.path))}`, loader: 'js' }))
      b.onLoad({ filter: /\.([cm]?[jt]sx?|json)$/ }, a => { const k = path.relative(d, a.path); return k in changed ? { contents: changed[k], loader: /json$/.test(k) ? 'json' : /\.tsx?$/.test(k) ? k.endsWith('x') ? 'tsx' : 'ts' : 'jsx' } : /\.js$/.test(k) && !k.includes('node_modules') ? { contents: read(a.path), loader: 'jsx' } : null })
    } }] })
  return { src: r.outputFiles[0].text, css: [...files], names: [...names], inputs: Object.keys(r.metafile.inputs) }
}
const plainVersion = v => typeof v === 'string' && /^[\d^~<>=*x. |-]+[\w.+-]*$/.test(v) || v === 'latest'
/** Install, without running their scripts, the packages that the program imports. */
function install(r, d, names) {
  const at = `${DIR}/deps/${r.id}`, p = readJSON(d + '/package.json'), all = { ...p.devDependencies, ...p.dependencies }, want = Object.fromEntries(names.filter(n => plainVersion(all[n])).map(n => [n, all[n]])); if (all.react && !want.react) want.react = all.react; if (want.recharts) want['react-is'] ||= want.react
  if (!there(at + '/done')) { fs.mkdirSync(at, { recursive: true }); fs.writeFileSync(at + '/package.json', JSON.stringify({ private: true, dependencies: want })); execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--legacy-peer-deps', '--before=' + PACKAGES_BEFORE], { cwd: at, timeout: 240000, stdio: 'ignore' }); fs.writeFileSync(at + '/done', '') }
  return at + '/node_modules'
}
async function project(r, d, entry, { css } = {}) {
  const env = settings(d), deps = install(r, d, (await bundle(d, entry, { env, outside: true })).names), b = await bundle(d, entry, { env, deps }), files = own(d)
  if (css === undefined) { const one = f => read(f).replace(/@import\s+["'](\.[^"']+)["'][^;]*;/g, (m, q) => { try { return one(path.resolve(path.dirname(f), q)) } catch { return '' } }), conf = ['ts', 'js', 'cjs', 'mjs'].map(e => `${d}/tailwind.config.${e}`).find(there); css = await styles(b.css.map(one).join('\n'), Object.entries(files).filter(([k]) => !/css$/.test(k)).map(([, t]) => t), conf && read(conf), d) }
  return { css, src: b.src, dir: d, entry, env, deps, files, inputs: b.inputs }
}
export async function makeProject(r) {
  const d = path.join(home(r), r.path === '.' ? '' : r.path), whole = read(d + '/index.html').replace(/<!--[\s\S]*?-->/g, ''), all = [...whole.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"':]+\.(tsx|jsx|ts|js))["'][^>]*>/gi)], main = (all.find(m => /type\s*=\s*["']module/.test(m[0])) || all[0])?.[1]; if (!main) throw new Error('no start in index.html')
  const p = await project(r, d, main.replace(/^\.?\//, '')), body = (whole.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '').replace(/<(script|noscript)\b[\s\S]*?<\/\1\s*>/gi, '')
  let { css } = p; if (/cdn\.tailwindcss\.com/.test(whole)) css = await styles('@tailwind base;@tailwind components;@tailwind utilities;\n', Object.values(p.files), '', d) + css
  return { ...p, css, html: attrs(whole.match(/<html\b([^>]*)>/i)?.[1]), attrs: attrs(whole.match(/<body\b([^>]*)>/i)?.[1]), body, text: { ...Object.fromEntries(Object.entries(p.files).filter(([k]) => p.inputs.includes(k))), 'index.html': whole } }
}
const PICTURE = /\.(png|jpe?g|gif|svg|webp|avif|ico|mp[34]|woff2?|ttf|otf|pdf)$/i
/** What project() is given: only the files that take part. They are found by reading the imports; nothing is run. */
export function pack(a) {
  const seen = new Map(), text = q => { const m = /^node_modules\/(.*)$/.exec(q), f = m ? path.join(a.deps, m[1]) : path.join(a.dir, q); if (!f.startsWith((m ? a.deps : a.dir) + '/') || !there(f)) return undefined; const t = PICTURE.test(q) ? '' : read(f); seen.set(q, t); return t }
  const alias = there(a.dir + '/vite.config.ts') || there(a.dir + '/vite.config.js') ? { '@/': 'src/' } : {}, opts = { files: a.files, entry: a.entry, read: text, conditions: ['browser', 'production'], env: a.env, alias }, set = setUp({ ...opts, window: {} }), used = new Set(set.link.graph(set.text).all.map(r => r.path))
  return { files: { ...Object.fromEntries(Object.entries(a.files).filter(([k]) => used.has(k) || /(^|\/)(package|tsconfig[^/]*)\.json$/.test(k))), ...Object.fromEntries([...seen].filter(([k]) => !(k in a.files) && !k.startsWith('node_modules/'))) }, libs: Object.fromEntries([...seen].filter(([k]) => k.startsWith('node_modules/'))), entry: a.entry, env: a.env, alias, conditions: opts.conditions }
}
export const make = r => r.kind === 'page' ? makePage(r) : makeProject(r)
