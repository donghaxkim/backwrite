// Whole projects: several files, TypeScript, JSX, JSON and libraries from npm. Edit what they print or show, and the file
// that the number or text stands in is changed; all others stay as they are, byte for byte.
import { run } from './core.js'
import './structure.js'
import { live as onPage } from './live.js'
import { N, u } from './runtime.js'
import { kids, solveLeaf } from './solve.js'
import { fileAt, heading, split } from './files.js'
import { project as link } from './project/link.js'
import { dir, inPackage, join, resolver } from './project/resolve.js'
import { parseExpressionAt } from 'acorn'

/** tsconfig.json may have comments and commas too many. */
function loosely(text) {
  try { const go = n => n.type === 'ObjectExpression' ? Object.fromEntries(n.properties.map(p => [p.key.value ?? p.key.name, go(p.value)])) : n.type === 'ArrayExpression' ? n.elements.map(go) : n.type === 'UnaryExpression' ? -n.argument.value : n.value; return go(parseExpressionAt(text, 0, { ecmaVersion: 'latest' })) } catch { return {} }
}
const isText = x => typeof x === 'string'
/** "sideEffects" of package.json says which files may be left out when nothing of them is used. */
const glob = g => new RegExp('^' + g.replace(/^\.?\//, '').replace(/[.+^$()|[\]{}]/g, '\\$&').replace(/\*\*\/?|\*/g, m => m[1] ? '(?:.*)?' : '[^/]*') + '$')

/** Files, libraries and options as link.js wants them. */
export function setUp(opts) {
  const clean = p => p.replace(/^\.\//, ''), files = new Map(Object.entries(opts.files).filter(([, t]) => isText(t)).map(([p, t]) => [clean(p), t])), own = p => files.has(p)
  const extra = new Map(), named = new Map(), values = new Map()
  for (const [name, lib] of Object.entries(opts.libs || {})) {
    if (isText(lib)) { const plain = /node_modules\/|^\w+:\/\//.test(name); const at = plain ? name : `node_modules/${name}${/\/.*\.[cm]?js$/.test(name.replace(/^@[^/]+\//, '')) ? '' : '/index.js'}`; extra.set(at, lib); if (!plain) named.set(name, at) }
    else if (lib && typeof lib === 'object' && isText(lib['package.json'])) for (const [p, t] of Object.entries(lib)) extra.set(`node_modules/${name}/${clean(p)}`, t)
    else { values.set(name, lib); named.set(name, name) }
  }
  const text = p => files.get(p) ?? extra.get(p) ?? opts.read?.(p), seen = new Map(), packages = new Map()
  const there = p => { let r = seen.get(p); if (r === undefined) seen.set(p, r = values.has(p) || text(p.replace(/\?.*$/, '')) !== undefined); return r }
  const json = p => { if (!packages.has(p)) { const t = text(p); packages.set(p, t === undefined ? null : loosely(t)) } return packages.get(p) }
  /** The settings of tsconfig.json, with those of the ones it extends or refers to. */
  const config = (p, left = 5) => { const j = left && json(p); if (!j) return {}; const near = q => join(dir(p), /\.json$/.test(q) ? q : q + (/tsconfig[^/]*$/.test(q) ? '.json' : '/tsconfig.json')), on = [j.extends].flat().filter(q => isText(q) && q.startsWith('.')).map(near), to = (j.references || []).map(r => near(r.path)); return Object.assign({}, ...to.map(q => config(q, left - 1)).reverse(), ...on.map(q => config(q, left - 1)), j.compilerOptions) }
  const home = opts.entry?.replace(/^\.\//, '').split('/') || [], places = home.map((_, i) => home.slice(0, home.length - 1 - i).concat('').join('/')), top = places.find(d => json(d + 'tsconfig.json')) ?? '', ts = config(top + 'tsconfig.json'), base = join(top, ts.baseUrl || '.')
  const paths = [...Object.entries(opts.alias || {}), ...Object.entries(ts.paths || {}).map(([k, v]) => [k.replace(/\*$/, ''), join(base, v[0].replace(/\*$/, '')) + (/\/\*$/.test(v[0]) ? '/' : '')])]
  const web = typeof document !== 'undefined' || !!opts.window, mode = opts.env?.NODE_ENV || 'production', conditions = opts.conditions || [web ? 'browser' : 'node', mode]
  const resolve = resolver({ has: there, json, named, paths: paths.map(([a, b]) => [a, b.replace(/\/$/, '')]), conditions })
  const { factory, fragment, source } = opts.jsx || {}
  const uses = places.concat('').map(d => json(d + 'package.json')).find(Boolean), has = n => uses?.dependencies?.[n] || uses?.devDependencies?.[n]
  const how = { factory: factory ?? ts.jsxFactory, fragment: fragment ?? ts.jsxFragmentFactory, source: source ?? ts.jsxImportSource ?? (!factory && !ts.jsxFactory && !has('react') && has('preact') ? 'preact' : undefined) }
  const { untraced } = opts, skipped = new Set(), plainly = untraced === true ? () => true : Array.isArray(untraced) ? n => untraced.includes(n) : untraced || (() => false), entry = opts.entry ? clean(opts.entry) : ['main', 'index', 'src/main', 'src/index', 'app', 'src/app'].flatMap(p => ['.ts', '.tsx', '.js', '.jsx', '.mjs'].map(e => p + e)).find(own)
  if (!entry || !own(entry)) throw new Error(entry ? `There is no file ${entry}.` : 'Say which file to start with: { entry: "main.js" }.')
  const quiet = new Map()
  const host = {
    entry, own, u, how, mode, env: opts.env, root: opts.root,
    load: p => values.has(p) ? { value: values.get(p) } : (t => t === undefined ? null : { text: t })(text(p.replace(/\?.*$/, ''))),
    hint: p => { for (let d = inPackage(p)?.root ?? (p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : ''); ; d = d.includes('/') ? d.slice(0, d.lastIndexOf('/')) : '') { const j = json(d ? d + '/package.json' : 'package.json'); if (j) return j.type === 'module' ? 'module' : j.type === 'commonjs' || inPackage(p) ? 'commonjs' : undefined; if (!d || inPackage(p)) return undefined } },
    quiet(p) {
      if (own(p)) return false
      if (!quiet.has(p)) { const k = inPackage(p), j = k && json(k.root + '/package.json'), s = j?.sideEffects; quiet.set(p, s === false || Array.isArray(s) && !s.some(g => (g.includes('/') ? glob(g).test(p.slice(k.root.length + 1)) : glob(g).test(p.split('/').pop())))) }
      return quiet.get(p)
    },
    trace(p) { if (own(p)) return true; const name = inPackage(p)?.name ?? p; if (!skipped.has(name) && plainly(name)) skipped.add(name); return !skipped.has(name) },
    resolve(spec, from, way) {
      const p = resolve(spec, from, way); if (p !== undefined) return p === null ? null : p + (/^[^#]*\?/.test(spec) && !/^\w+:\/\//.test(p) ? spec.slice(spec.indexOf('?')) : '')
      const v = opts.host?.(spec); if (v !== undefined) { values.set(spec, v); return spec }
      return undefined
    },
  }
  return { files, host, skipped, link: link(host), text: [...files].map(([p, t]) => heading(p) + t).join('') }
}

/** Results of core.js, said in files. */
class Project {
  #p; #set
  constructor(set, program) { this.#set = set; this.#p = program }
  /** The program underneath, on which all files are one text. */
  get program() { return this.#p }
  /** `file` and `line` say where: in the project itself, also when a library is what complained. */
  get error() { const e = this.#p.error; if (e && !e.file) attempt(() => { const l = trace(e, this.#set, this.#p.source), at = l.find(x => !x.library) || l[0]; if (at) Object.assign(e, { file: at.file, line: at.line }) }); return e }
  /** Libraries that ran without being followed, because that took too long or because the option `untraced` said so. */
  get untraced() { return [...this.#set.skipped] }
  get outputs() { return this.#p.outputs }
  get logged() { return this.#p.logged }
  get logs() { return this.#p.logs }
  get exports() { return this.#p.value }
  get late() { return this.#p.late }
  /** All files as they are now. */
  get files() { return filesOf(this.#p.source) }
  /** Every file that takes part, libraries as well. */
  get used() { return this.#set.link.graph(this.#p.source).all.map(r => r.path) }
  find(k) { return this.#p.find(k) }
  mismatch() { return this.#p.mismatch() }
  dispose() { this.#p.dispose() }
  #say(r) { return told(r, this.#p, p => p === this.#p ? this : new Project(this.#set, p)) }
  #because(r, key, value) { return r.ok || r.ask ? r : { ...r, ...attempt(() => ofLibrary(this.#set, this.#p, r, key, value)) } }
  edit(key, value, how) { return this.#say(this.#because(this.#p.edit(key, value, how), key, value)) }
  async editLater(key, value, how) { return this.#say(this.#because(await this.#p.editLater(key, value, how), key, value)) }
  item(t) { return this.#say(this.#p.item(t)) }
  remove(t) { return this.#say(this.#p.remove(t)) }
  duplicate(t) { return this.#say(this.#p.duplicate(t)) }
}

/** Places in the one text as places in a file. */
const placed = (x, text) => { if (!x || x.start === undefined || x.library) return x; const { file, from } = fileAt(text, x.start); return { ...x, file, line: text.slice(from, x.start).split('\n').length, start: x.start - from, end: x.end - from, ...(x.more && { more: x.more.map(m => placed(m, text)) }) } }
function told(r, p, wrap) {
  if (!r) return r
  const was = p.source, now = r.program?.source ?? r.source ?? was, out = { ...r }
  delete out.source
  if (r.where) { const { from, ...w } = r.where; out.where = w.library ? w : { ...placed(w, was) } }
  if (r.choices) out.choices = r.choices.map(c => placed(c, was))
  if (r.change) out.change = placed(r.change, now)
  if (r.ok && r.start !== undefined && !r.change) Object.assign(out, placed({ start: r.start, end: r.end }, was))
  if (r.program || r.source) { const old = new Map(split(was).map(f => [f.name, was.slice(f.start, f.end)])); out.files = {}; if (r.ok) for (const f of split(now)) { const t = now.slice(f.start, f.end); if (t !== old.get(f.name)) out.files[f.name] = t } }
  if (r.program) out.program = wrap(r.program)
  return out
}
/** When a library has to do with it, say so. */
function ofLibrary(set, p, r, key, value) {
  if (r.kind === 'outside' && set.skipped.size && r.where && !r.where.library) return { reason: r.reason.replace(/, which gets it from outside your code\.$/, `. Backwrite did not follow ${set.skipped.size > 1 ? 'the libraries' : 'the library'} ${[...set.skipped].slice(0, 3).join(', ')}, so it can't tell which number that came from.`) }
  if (r.kind !== 'none' && r.kind !== 'unknown') return null
  for (const g of p.options(key, value).goals || []) for (const n of g.num ? written(g.num) : []) if (solveLeaf(g.num, n, g.target, g.accept) !== null) return { kind: 'library', reason: `Backwrite found no number in your code that does this, only one inside the library ${set.link.owner(n.lib)}, and it never changes a library.` }
}
/** Numbers in this trail that a library says. */
function written(root) { const seen = new Set(), stack = [root], out = []; while (stack.length && seen.size < 1e5) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (n.lib !== undefined) out.push(n); stack.push(...kids(n)) } return out.slice(0, 50) }

/** The lines of the project in the stack of an error, innermost first. */
function trace(e, set, text) {
  const out = []
  for (const m of String(e?.stack).matchAll(/(?:<anonymous>|Function|eval|anonymous)(?: line \d+ > Function)?:(\d+):\d+/g)) { const at = +m[1] > 2 && set.link.lineOf(text, +m[1] - 3); if (at) out.push(at) }
  return out
}
const attempt = f => { try { return f() } catch { return undefined } }

/**
 * Run a project and remember where its output came from.
 * { files: { path: text }, entry, libs: { name: text | { 'package.json': ..., 'index.js': ... } | object }, untraced, alias,
 *   jsx, env, conditions, host, read, root } and the options of `run`.
 */
export async function project(opts) {
  const set = setUp(opts), { files, libs, entry, untraced, alias, jsx, env, conditions, host, read, seen, root, locked, ...rest } = opts
  const go = () => run(set.text, { ...rest, build: set.link.build, ...(locked && { locked: l => locked({ ...l, file: set.link.fileOf(l.start) }) }) })
  // Following a library can take too long. Then the one that was busy runs as it is, and after a few of those all of them.
  let p = go()
  for (let n = 0; n < 4 && p.error && /^Stopped: (following|this took|a loop)/.test(p.error.message); n++) {
    const lib = n < 3 ? trace(p.error, set, p.source).find(x => x.library)?.file : null, left = set.link.graph(p.source).all.filter(r => !r.own && r.kind === 'code').map(r => inPackage(r.path)?.name ?? r.path).filter(x => !set.skipped.has(x))
    if (!left.length) break
    const name = lib && (inPackage(lib)?.name ?? lib); for (const x of name ? [name] : left) set.skipped.add(x)
    p.dispose(); p = go()
  }
  const out = new Project(set, p)
  // A file may wait for something at its top. Then what it shows comes later (see `editLater`).
  if (p.traced instanceof Promise) try { await p.traced } catch (e) { p.error = e }
  return out
}

/** What index.html says: its body, its style sheets, and the script that it starts with. */
function pageOf(html, at, win) {
  const d = new win.DOMParser().parseFromString(html, 'text/html'), local = p => p && !/^(\w+:)?\/\//.test(p) ? p.startsWith('/') ? p.slice(1) : join(dir(at), p) : null
  const scripts = [...d.querySelectorAll('script')], main = scripts.find(s => s.type === 'module' && s.src) || scripts.find(s => s.getAttribute('src')), sheets = [...d.querySelectorAll('link[rel=stylesheet]')].map(l => local(l.getAttribute('href'))).filter(Boolean), styles = [...d.querySelectorAll('style')].map(s => s.textContent)
  scripts.forEach(s => s.remove()); d.body.querySelectorAll('style').forEach(s => s.remove())
  return { entry: local(main?.getAttribute('src')), sheets, styles, body: d.body }
}

/**
 * The same on a page: click a text to retype it, drag a shape. `page` takes the options of `live`: root, onEdit, choose...
 * When there is an index.html (or `opts.page` names another one), its body and its style sheets are put on the page first.
 */
export async function live(opts, page = {}) {
  const win = page.window || window, doc = win.document, root = page.root || doc.body, at = opts.page ?? (isText(opts.files['index.html']) ? 'index.html' : null)
  const html = at && pageOf(opts.files[at], at, win), files = opts.files
  const set = setUp({ ...opts, window: win, entry: opts.entry ?? html?.entry })
  if (html) { root.innerHTML = html.body.innerHTML; if (root === doc.body) for (const a of html.body.attributes) if (!/^on/i.test(a.name)) root.setAttribute(a.name, a.value) }
  const own = doc.createElement('style'); own.setAttribute('data-backwrite', '')
  own.textContent = [...(html ? [...html.styles, ...html.sheets.map(p => files[p]).filter(isText)] : []), ...set.link.styles(set.text)].join('\n'); doc.head.append(own)
  const { locked, onEdit, onHover, ...rest } = page, lock = locked ?? opts.locked
  const say = r => onEdit?.({ ...r, source: undefined, files: filesOf(r.source), changes: (r.changes || []).map(c => placed(c, r.source)), ...(r.where && { where: placed(r.where, r.source) }), ...(r.row && { row: placed(r.row, r.source) }) })
  const app = onPage(set.text, { ...rest, root, ...(opts.maxLoops && { maxLoops: opts.maxLoops }), build: set.link.build, onEdit: say, onHover: l => onHover?.(l.map(x => placed(x, app?.source ?? set.text))),
    ...(lock && { locked: l => lock({ ...l, file: set.link.fileOf(l.start) }) }), run: (src, o) => run(src, { ...o, build: set.link.build }) })
  return {
    get program() { return new Project(set, app.program) }, get files() { return filesOf(app.source) },
    edit: async (k, v, o) => told(await app.edit(k, v, o), app.program, p => new Project(set, p)),
    pick: app.pick, select: app.select, selectNext: app.selectNext, remove: app.remove, duplicate: app.duplicate,
    destroy() { app.destroy(); own.remove() },
  }
}
const filesOf = text => Object.fromEntries(split(text).map(f => [f.name, text.slice(f.start, f.end)]))
