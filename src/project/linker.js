// Runs the files of a project in the order that the language asks for. The generated code hands over one function for each
// file; this calls them. It is not part of the traced program: both the traced run and the plain one get one of their own.

/**
 * `table`: id -> { path, kind, deps: ids that run first, cyclic, wait, names, value }.
 * `root` is the folder that all paths begin from. `u` takes the trail off a value, `find(id, spec)` gives the id of a file that import() asks for.
 */
export function linker(table, u, find, env, root = '') {
  const mods = new Map()
  const at = id => { let m = mods.get(id); if (!m) mods.set(id, m = { id, ns: Object.create(null), ...table.get(id) }); return m }
  const fixed = (o, more) => { for (const k of Object.keys(more).sort()) Object.defineProperty(o, k, { enumerable: true, configurable: true, get: Object.getOwnPropertyDescriptor(more, k).get }); return o }
  const sealed = m => { if (!m.sealed) { m.sealed = true; Object.defineProperty(m.ns, Symbol.toStringTag, { value: 'Module' }) } return m.ns }
  const full = m => /^(\/|\w+:)/.test(m.path) ? m.path : root + '/' + m.path
  const isObj = x => x !== null && (typeof x === 'object' || typeof x === 'function')
  /** What `import * as x` gives for something that isn't a module. */
  function outward(m, all) {
    const e = m.exports, o = {}
    if (isObj(e) && !Array.isArray(e)) for (const k of all ? Object.keys(Object.getOwnPropertyDescriptors(e)).concat(allNames(e)) : Object.keys(e)) if (k !== 'default') Object.defineProperty(o, k, { configurable: true, enumerable: true, get: () => m.exports[k] })
    Object.defineProperty(o, 'default', { configurable: true, enumerable: true, get: () => m.exports })
    fixed(m.ns, o); sealed(m)
  }
  const allNames = e => { const out = []; for (const k in e) out.push(k); return out }
  const L = {
    /** A file with import and export. In a cycle it is a generator: its functions exist before anything runs. */
    m(id, run) { at(id).run = run },
    c(id, run) { at(id).run = run },
    j(id, make) { const m = at(id); m.run = () => { const v = m.exports = make(), o = { get default() { return v } }; if (isObj(v) && !Array.isArray(v)) for (const k of Object.keys(v)) if (k !== 'default') Object.defineProperty(o, k, { enumerable: true, get: () => v[k] }); fixed(m.ns, o); sealed(m) } },
    x(id, getters) { const m = at(id); fixed(m.ns, getters); sealed(m) },
    n: id => at(id).ns,
    e: id => at(id).exports,
    /** `import x from` a file that has no export: what it put in module.exports, or its `default` if it was a module once. */
    d(id, strictly) { const e = at(id).exports; return !strictly && isObj(e) && e.__esModule && 'default' in e ? e.default : e },
    /** Names that `export *` finds only once the other file has run. */
    s(id, from) { const m = at(id), o = at(from); for (const k of Object.keys(o.ns)) if (k !== 'default' && !(k in m.ns)) Object.defineProperty(m.ns, k, { enumerable: true, configurable: true, get: () => o.ns[k] }) },
    r(id) { const m = at(id); start(m); return m.kind === 'code' && m.format === 'module' ? m.old ||= Object.defineProperty(fixed({}, m.ns), '__esModule', { value: true }) : m.exports },
    require: from => { const f = spec => { const id = find(from, String(u(spec)), 'require'); return L.r(id) }; return f },
    imp(from, spec) { spec = String(u(spec)); return Promise.resolve().then(() => { const m = at(find(from, spec, 'dynamic')); return Promise.resolve(run(m)).then(() => m.ns) }) },
    meta(id) { const m = at(id); return m.meta ||= Object.assign(Object.create(null), { url: /^\w+:/.test(m.path) ? m.path : 'file://' + full(m), ...(env && { env: { ...env } }) }) },
    /** One member of an enum. */
    en(e, name, v) { e[name] = v; if (typeof u(v) !== 'string') e[u(v)] = name; return v },
    run(id, names) {
      const m = at(id), give = () => { const o = {}; for (const k of Object.keys(m.ns)) if (!names || names.includes(k)) try { const v = m.ns[k]; o[k] = v } catch {} return o }
      const r = run(m); return r ? r.then(give) : give()
    },
    /** Timers of a clock, for code that asks the window for them. */
    w: {}, mods,
  }
  // ---- order ----
  function ready(m, seen = new Set()) {
    if (seen.has(m.id)) return; seen.add(m.id)
    if (m.cyclic && !m.gen && !m.state) { m.gen = (0, m.run)(); m.first = m.gen.next() }
    for (const d of m.deps) ready(at(d), seen)
  }
  function order(m, out = [], seen = new Set()) { if (seen.has(m.id)) return out; seen.add(m.id); for (const d of m.deps) order(at(d), out, seen); out.push(m); return out }
  function go(m) {
    if (m.kind === 'host') { m.exports = m.value; outward(m, true); return }
    if (m.kind === 'text' || m.kind === 'css' || m.kind === 'asset') { m.exports = m.value; outward(m); return }
    if (m.kind === 'json') return m.run()
    if (m.format === 'commonjs') {
      const module = { exports: {} }; Object.defineProperty(m, 'exports', { configurable: true, get: () => module.exports })
      Object.defineProperty(m.ns, 'default', { enumerable: true, configurable: true, get: () => module.exports })
      m.run.call(module.exports, module, module.exports, L.require(m.id), full(m), full(m).replace(/\/[^/]*$/, '')); outward(m); return
    }
    const after = r => { for (const s of m.stars || []) L.s(m.id, s); return r }
    if (m.cyclic) { const r = m.gen.next(); return m.wait ? r.then(after) : after() }
    const r = (0, m.run)(); return m.wait ? r.then(after) : after()
  }
  function start(m) { const r = run(m); if (r) throw new Error(`${m.path} waits while it loads, so it can't be loaded with require().`) }
  /** Run a file after all that it needs. Gives a promise when one of them has to be waited for. */
  function run(m) {
    ready(m)
    for (const x of order(m)) {
      if (x.state) continue
      const on = x.deps.map(d => at(d).promise).filter(Boolean)
      x.state = 'done'
      if (!on.length && !x.wait) { try { go(x) } catch (e) { x.failed = { e }; throw e } continue }
      x.promise = (on.length ? Promise.all(on).then(() => go(x)) : (async () => go(x))())
      x.promise.then(() => { x.promise = null }, e => { x.failed = { e } })
    }
    const bad = order(m).find(x => x.failed); if (bad) throw bad.failed.e
    const all = order(m).map(x => x.promise).filter(Boolean)
    return all.length ? Promise.all(all) : null
  }
  return L
}
