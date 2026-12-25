// From files to one program. Every file becomes a function, and what a file imports becomes a name in it:
//   - usually a plain `const x = ...` at its top, taken once the other file has run. That is exact unless the value can
//     still change (`export let n`, assigned in a function) or the two files need each other;
//   - then every use of the name asks the other file again.
// The code is written twice, once to be traced and once plain, by the same function (`hook`), so the two can't drift apart.
import { VIEW, asks } from '../later.js'
import { compileUnit } from '../compile.js'
import { fileAt, heading, split } from '../files.js'
import { kids } from './scope.js'
import { fail, read, spot } from './read.js'
import { linker } from './linker.js'
import { inPackage } from './resolve.js'
import { NotYet } from './types.js'

const shift = (rec, to) => {
  const d = to - (rec.moved || 0); rec.moved = to; if (!d) return
  const seen = new Set(); (function go(n) { if (seen.has(n)) return; seen.add(n); n.start += d; n.end += d; if (n.from !== undefined && n.extra) { n.from += d; n.to += d } kids(n).forEach(go); if (n.id && n.whole) return })({ type: 'x', start: 0, end: 0, body: rec.body })
}
/** The same file once more, `by` places further on. A program keeps the tree it was made from, so each version needs its own. */
function copy(rec, by) {
  const now = new Map(), go = x => {
    if (Array.isArray(x)) return x.map(go)
    if (x === null || typeof x !== 'object' || typeof x.type !== 'string') return x
    let c = now.get(x); if (c) return c
    now.set(x, c = {}); for (const k in x) c[k] = k === 'also' || k === 'regex' || k === 'value' && typeof x.value !== 'object' ? x[k] : go(x[k])
    c.start += by; c.end += by; if (c.extra && c.from !== undefined) { c.from += by; c.to += by }
    return c
  }
  const again = l => l.map(d => now.get(d) ?? d)
  const body = go(rec.body), refs = new Map([...rec.refs].map(([k, l]) => [k, again(l)]))
  // What `require` and `import` ask for is noted on the tree as well as in a list.
  const same = new Map(), need = d => { let c = same.get(d); if (!c) same.set(d, c = { ...d }); return c }
  for (const [old, n] of now) if (old.need) n.need = need(old.need)
  return { ...rec, body, refs, needs: rec.needs.map(need), exports: new Map(rec.exports), moved: by, at: by }
}
const lines = s => '\n'.repeat(s.split('\n').length - 1)
const uName = s => 'the package “' + s + '”'

/**
 * `host`: { resolve(spec, from, how), load(path) -> { text } or { value }, own(path), quiet(path): may be left out if nothing
 * of it is used, trace(path), hint(path), how, env, entry }.
 */
export function project(host) {
  const known = new Map(), numbers = new Map(), idOf = p => { if (!numbers.has(p)) numbers.set(p, numbers.size); return numbers.get(p) }
  const compiled = new Map(), parsed = new Map(); let last = null, below = {}

  /** Everything about one version of the files: `text` is all of them in one (see files.js). */
  function graph(text) {
    if (last?.text === text) return last
    const own = new Map(split(text).map(f => [f.name, f])), recs = new Map()
    const get = path => {
      let r = recs.get(path); if (r) return r
      const f = own.get(path)
      if (f) { const t = text.slice(f.start, f.end); let was = parsed.get(path); if (was?.source !== t) parsed.set(path, was = read(path, t, { hint: host.hint(path), how: host.how, mode: host.mode, own: true })); r = copy(was, f.start) }
      else if (known.has(path)) r = known.get(path)
      else { const got = host.load(path); if (!got) throw new Error(`There is no file ${path}.`); r = 'value' in got ? { path, kind: 'host', value: got.value, body: [], imports: [], stars: [], exports: new Map(), deps: [], dynamic: [], needs: [], refs: new Map(), changing: new Set() } : read(path, got.text, { hint: host.hint(path), how: host.how, mode: host.mode, own: false }); known.set(path, r) }
      r.id = idOf(path); recs.set(path, r); return r
    }
    /** The file that a dependency means. */
    const to = (rec, d) => {
      const seen = rec.found ||= new Map(), key = d.kind + d.spec
      if (!seen.has(key)) seen.set(key, host.resolve(d.spec, rec.path, d.kind === 'require' ? 'require' : 'import'))
      const p = seen.get(key)
      if (p === undefined) throw fail(rec.path, rec.source, d.at, /^\.{0,2}\//.test(d.spec) ? `There is no file “${d.spec}”.` : `Backwrite was not given ${uName(d.spec)}.`)
      return p === null ? { path: '(empty)', kind: 'host', value: {}, id: idOf('(empty)'), body: [], imports: [], stars: [], exports: new Map(), deps: [], dynamic: [], needs: [], refs: new Map(), changing: new Set() } : get(p)
    }
    const esm = r => r.kind === 'code' && r.format === 'module'
    /** Where an exported name really lives: { rec, name } or { rec, all: true }. Null when there is no such name. */
    function source(rec, name, seen = new Set()) {
      if (!esm(rec)) return { rec, name }
      const key = rec.id + ' ' + name; if (seen.has(key)) return null; seen.add(key)
      const e = rec.exports.get(name)
      if (e) {
        if (e.dep) { const r = to(rec, e.dep); return e.name === '*' ? { rec: r, all: true } : source(r, e.name, seen) }
        if (e.local !== null && !rec.top.has(e.local)) { const i = rec.imports.find(i => i.local === e.local); return i ? i.name === '*' ? { rec: to(rec, i.dep), all: true } : source(to(rec, i.dep), i.name, seen) : null }
        return { rec, name }
      }
      if (name === 'default') return null
      let hit = null
      for (const s of rec.stars) { const o = to(rec, s); if (!esm(o)) { if (o.kind !== 'json' || o.keys.includes(name)) hit ||= { rec: o, name }; continue } const r = source(o, name, seen); if (r && hit && (hit.rec !== r.rec || hit.name !== r.name)) return null; hit ||= r }
      return hit
    }
    // ---- which files take part ----
    const used = new Map(), queue = []
    const need = rec => { if (!used.has(rec.path)) { used.set(rec.path, rec); rec.on = []; rec.binds = new Map(); queue.push(rec) } return rec }
    const on = (rec, d) => { need(d); if (!rec.on.includes(d)) rec.on.push(d) }
    /** Members that are read off `import * as x`, when it is used for nothing else. */
    const members = (rec, i) => { if (rec.evals) return null; const refs = rec.refs.get(i.local) || [], out = new Set(); for (const n of refs) { if (!n.from) return null; out.add(n.from) } return out }
    const start = need(get(host.entry))
    if (start.kind !== 'code') throw new Error(`${host.entry} is not a file with code.`)
    while (queue.length) {
      const rec = queue.shift()
      for (const list of rec.refs.values()) for (const n of list) n.from = undefined
      if (rec.imports.some(i => i.name === '*')) (function walk(n) { if (n.type === 'MemberExpression' && !n.computed && n.object.type === 'Identifier') n.object.from = n.property.name; kids(n).forEach(walk) })({ type: 'x', body: rec.body })
      for (const d of rec.deps) {
        const names = rec.imports.filter(i => i.dep === d), live = names.filter(i => !rec.typed || rec.refs.has(i.local) || rec.evals || [...rec.exports.values()].some(e => e.local === i.local && !rec.top.has(i.local) && valued(rec, i)))
        // TypeScript drops an import whose names are only types.
        if (d.kind === 'import' && names.length && !live.length) { if (!rec.typed) on(rec, to(rec, d)); continue }
        const j = to(rec, d), free = esm(j) && host.quiet(j.path)
        if (d.kind === 'export') {
          const list = [...rec.exports].filter(([, e]) => e.dep === d)
          if (d.star || !free) on(rec, j)
          for (const [name, e] of list) { if (e.name === '*') { on(rec, j); continue } const s = source(j, e.name); if (!s) { if (rec.typed) { rec.exports.delete(name); continue } throw fail(rec.path, rec.source, e.at, `“${d.spec}” has no export called “${e.name}”.`) } on(rec, s.rec) }
          continue
        }
        if (!free || d.bare) on(rec, j)
        for (const i of live) {
          let s
          if (i.name === '*') { const some = free && members(rec, i); if (some) { s = { some: [...some].map(k => [k, source(j, k)]).filter(([, x]) => x) }; for (const [, x] of s.some) on(rec, x.rec) } else s = { rec: j, all: true } }
          else s = source(j, i.name)
          if (!s) { if (rec.typed && !rec.refs.has(i.local)) continue; throw fail(rec.path, rec.source, i.at, `“${d.spec}” has no export called “${i.name}”.`) }
          if (s.rec) on(rec, s.rec)
          rec.binds.set(i.local, s)
        }
      }
      for (const d of [...rec.needs, ...rec.dynamic]) { let j; try { j = to(rec, d) } catch (e) { if (rec.own && d.kind === 'require') throw e; continue } d.id = j.id; need(j) }
      // `import(name)`: it could be any of the project's own files.
      if (rec.anything && rec.own) for (const [p] of own) if (/\.([cm]?[jt]sx?|json)$/.test(p) && !/\.d\.[cm]?ts$/.test(p)) need(get(p))
    }
    function valued(rec, i) { const s = i.name === '*' ? true : source(to(rec, i.dep), i.name); return !!s }
    // ---- files that need each other ----
    const all = [...used.values()]; let n = 0
    for (const r of all) { r.index = undefined; r.cyclic = r.on.includes(r) }
    const stack = []
    const visit = r => {
      r.index = r.low = n++; stack.push(r); r.open = true
      for (const d of r.on) if (d.index === undefined) { visit(d); r.low = Math.min(r.low, d.low) } else if (d.open) r.low = Math.min(r.low, d.index)
      if (r.low === r.index) { const set = []; let x; do { x = stack.pop(); x.open = false; set.push(x) } while (x !== r); if (set.length > 1) for (const x of set) if (esm(x)) x.cyclic = true }
    }
    for (const r of all) if (r.index === undefined) visit(r)
    return last = { text, own, all, get, start, source, to, esm }
  }

  // ---- writing the code ----
  function writer(g, T, plainly) {
    const { esm, to } = g, N = r => `${T}N${r.id}`, L = `${T}L`, id = k => /^[A-Za-z_$][\w$]*$/.test(k), dot = (o, k) => id(k) ? `${o}.${k}` : `${o}[${JSON.stringify(k)}]`
    const strictly = r => /\.m[jt]s$/.test(r.path) || host.hint(r.path) === 'module'
    /** How `rec` gets at a name of another file. */
    function reach(rec, s) {
      if (s.some) return `{${s.some.map(([k, x]) => `get ${id(k) ? k : JSON.stringify(k)}(){return ${reach(rec, x)}}`).join(',')}}`
      if (s.all) return N(s.rec)
      if (esm(s.rec) || s.rec.kind === 'json') return dot(N(s.rec), s.name)
      return s.name === 'default' ? `${L}.d(${s.rec.id},${strictly(rec)})` : dot(`${L}.e(${s.rec.id})`, s.name)
    }
    const changes = s => s.rec && !s.all && esm(s.rec) && (s.rec.evals || s.rec.changing.has(s.rec.exports.get(s.name)?.local))
    /** Which uses of imported names have to ask again each time. */
    function prepare(rec) {
      const once = []
      for (const [name, s] of rec.binds) { const text = reach(rec, s), live = !s.some && !(s.all && !rec.cyclic) && (rec.cyclic || changes(s)); for (const n of rec.refs.get(name) || []) n.ref = live ? text : null; if (!live) once.push(`const ${name}=${text};`); else (rec.live ||= new Map()).set(name, text) }
      rec.once = once
    }
    /** Code for whatever a plain script doesn't have. Undefined for all the rest. As many lines as were written, so that an error can be placed. */
    function hook(n, api, rec) {
      const text = code(n, api, rec); if (text === undefined || !/^(Enum|Space|JSX)/.test(n.type)) return text
      return text + '\n'.repeat(Math.max(0, lines(api.slice(n.start, n.end)).length - lines(text).length))
    }
    function code(n, api, rec) {
      if (n.ref) return `(0,${n.ref})`
      switch (n.type) {
        case 'Raw': return n.text
        // The copy of the page that the plain run draws on has no address of its own; it is that of the window. And the window's document is not that copy.
        case 'MemberExpression': if (n.mirror === 'ask' && !api.T) return `(${L}.w.${VIEW.one}??((o,k)=>o?.[k]))(${api.g(n.object)},"${asks(n)}")`; if (n.mirror && !api.T) return n.mirror === 'document' ? 'document' : api.g(n.object.object); return n.place && !api.T ? 'location'
          // Nor are the timers of the window its own: while it is followed after its start, it has a clock.
          : n.timer && !api.T ? `(${L}.w.${n.timer}??${api.g(n.object)}.${n.timer})` : undefined
        case 'Literal': return n.also?.jsx ? JSON.stringify(n.value) : undefined
        case 'Property': if (n.shorthand && n.value.ref) return `${n.value.name}:${n.value.ref}`; if (n.proto) return `["__proto__"]:${api.g(n.value)}`; return
        case 'UnaryExpression': if (n.operator === 'typeof' && n.argument.ref) return api.type(n.argument); return
        case 'VariableDeclarator': if (n.whole) return n.early ? '' : `const ${T}D=({default:${api.g(n.init)}}).default;`; if (n.data) return api.g(n.init); return
        case 'ImportExpression': return `${L}.imp(${rec().id},${api.u(n.source)})`
        case 'MetaProperty': return n.here ? `${L}.meta(${rec().id})` : undefined
        case 'CallExpression': return n.need?.id !== undefined ? `${L}.r(${n.need.id})` : undefined
        case 'Alias': return n.source ? `const ${n.name}=${L}.r(${n.need.id});` : `const ${n.name}=${api.g(n.value)};`
        case 'Enum': return `var ${n.name}=(function(${T}E){${n.items.map((m, i) => { const base = n.items.slice(0, i).findLastIndex(x => !x.bare), at = i - base, b = n.items[base], first = b && b.value
          // The next one is one more. When that number is not written in the code, it has nothing to be changed by.
          const v = !m.bare ? api.g(m.value) : !b ? String(i) : first.type === 'Literal' && typeof first.value === 'number' ? String(first.value + at) : `Number(${api.u({ type: 'Identifier', ref: `${T}E[${JSON.stringify(b.name)}]` })})+${at}`
          return `${id(m.name) ? `const ${m.name}=` : ''}${L}.en(${T}E,${JSON.stringify(m.name)},${v});` }).join('')}return ${T}E})(${n.name}||{});`
        case 'Space': { const { code, decl } = api.body({ body: n.list, start: n.from, end: n.to }, true, c => { const g = n.gives.find(([d]) => d === c); return g ? g[1].map(x => `;${T}S.${x}=${x};`).join('') : '' }); return `var ${n.name}=(function(${T}S){${decl}${code};return ${T}S})(${n.name}||{});` }
        case 'JSXElement': case 'JSXFragment': return tag(n, api, rec())
      }
    }
    // ---- JSX ----
    const within = (rec, path) => { const [first, ...rest] = path.split('.'); return [rec.live?.get(first) ?? first, ...rest] }
    function tag(n, api, rec) {
      const { factory, fragment, dep } = rec.tags, open = n.openingElement, call = (parts, a) => parts.length === 1 ? api.call(`(0,${parts[0]})`, a, n) : api.callm(parts.slice(0, -1).join('.'), parts.at(-1), a, n)
      const auto = dep && `${esm(to(rec, dep)) ? N(to(rec, dep)) : `${L}.e(${to(rec, dep).id})`}`
      const name = t => t.type === 'JSXMemberExpression' ? `${name(t.object)}.${t.property.name}` : t.ref ?? t.name
      const type = !open ? auto ? auto + '.Fragment' : within(rec, fragment || 'React.Fragment').join('.') : open.name.type === 'JSXIdentifier' && /^[a-z]|-/.test(open.name.name) ? JSON.stringify(open.name.name) : name(open.name)
      const value = v => v.type === 'JSXExpressionContainer' ? `(${api.g(v.expression)})` : api.g(v), props = []; let key
      for (const a of open?.attributes || []) {
        if (a.type === 'JSXSpreadAttribute') { props.push(`...${api.u(a.argument)}`); continue }
        const k = a.name.type === 'JSXNamespacedName' ? a.name.namespace.name + ':' + a.name.name.name : a.name.name, v = a.value ? value(a.value) : 'true'
        if (k === 'key' && auto) key = v; else props.push(`${JSON.stringify(k)}:${v}`)
      }
      const inner = n.children.map(c => c.type === 'JSXText' ? `(${c.parts.map(p => api.g(p)).reduce((a, b) => api.plus(api.plus(a, '" "'), b))})` : c.type === 'JSXSpreadChild' ? `...${api.u(c.expression)}` : value(c))
      if (!auto) return call(within(rec, factory), [type, props.length ? `{${props.join(',')}}` : 'null', ...inner])
      if (inner.length) props.push(`children:${inner.length > 1 ? `[${inner.join(',')}]` : inner[0]}`)
      return api.call(`(0,${auto}.${inner.length > 1 ? 'jsxs' : 'jsx'})`, [type, `{${props.join(',')}}`, ...(key ? [key] : [])], n)
    }
    /** One file as a function. No line breaks but its own and one before the end. */
    function file(rec, api) {
      const mod = { body: rec.body, start: rec.at, end: rec.at + rec.text.length }, id = rec.id
      if (rec.kind === 'json') return `${L}.j(${id},function(){return ${api.body(mod, true).code}\n});`
      const { code, decl } = api.body(mod, esm(rec))
      if (!esm(rec)) return `${L}.c(${id},function(module,exports,require,__filename,__dirname){${rec.body.some(s => s.directive === 'use strict') ? '"use strict";' : ''}${decl}${code}\n});`
      const gives = [...rec.exports].map(([name, e]) => { const s = e.dep || e.local !== null && !rec.top.has(e.local) ? g.source(rec, name) : null; if (!s && (e.dep || e.local !== null && !rec.top.has(e.local))) return ''; return [name, s ? reach(rec, s) : e.local === null ? `${T}D` : e.local] }).filter(Boolean)
      for (const s of rec.stars) { const add = (r, seen) => { if (!esm(r) || seen.has(r)) return; seen.add(r); for (const k of r.exports.keys()) if (k !== 'default' && !gives.some(([x]) => x === k)) { const s = g.source(rec, k); if (s) gives.push([k, reach(rec, s)]) } for (const d of r.stars) add(to(r, d), seen) }; add(to(rec, s), new Set()) }
      const early = rec.body.find(n => n.early)
      return `${L}.m(${id},${rec.wait ? 'async ' : ''}function${rec.cyclic ? '*' : ''}(){"use strict";${rec.free.has('module') && /\bmodule\.hot\b/.test(rec.source) ? 'const module={};' : ''}${decl}${L}.x(${id},{${gives.map(([k, v]) => `get ${JSON.stringify(k)}(){return ${v}}`).join(',')}});${early ? `const ${T}D=({default:${api.g(early.init)}}).default;` : ''}${rec.cyclic ? 'yield;' : ''}${rec.once.join('')}${code}\n});`
    }
    return { hook, file, prepare, heads: list => list.map(r => `const ${N(r)}=${L}.n(${r.id});`).join('') }
  }

  /** The same code as it was written, but for what only a project has. */
  function plainApi(src, hook) {
    const hot = new WeakMap(), special = n => n.ref || /^(Raw|ImportExpression|MetaProperty|Enum|Space|Alias|JSXElement|JSXFragment)$/.test(n.type) || n.whole || n.data || n.proto || n.need || n.place || n.mirror || n.timer || n.also?.jsx
    const inner = n => n.type === 'Property' && n.shorthand ? [n.value] : kids(n)
    const warm = n => { let r = hot.get(n); if (r === undefined) hot.set(n, r = !!special(n) || inner(n).some(warm)); return r }
    const splice = (list, s, e, more) => { let out = '', at = s; for (const c of list.filter(warm).sort((a, b) => a.start - b.start || a.end - b.end)) { out += src.slice(at, c.start) + api.g(c) + (more?.(c) ?? ''); at = c.end } return out + src.slice(at, e) }
    const api = {
      slice: (a, b) => src.slice(a, b),
      g: n => hook(n, api) ?? (warm(n) ? splice(inner(n), n.start, n.end) : src.slice(n.start, n.end)),
      u: n => `(${api.g(n)})`, type: n => `typeof ${api.g(n)}`, plus: (a, b) => `${a}+${b}`, call: (f, a) => `${f}(${a.join(',')})`, callm: (o, k, a) => `${o}.${k}(${a.join(',')})`,
      body: (m, strict, more) => ({ code: more ? m.body.reduce(([out, at], c) => [out + src.slice(at, c.start) + api.g(c) + more(c), c.end], ['', m.start]).reduce((a, b) => a + src.slice(b, m.end)) : splice(m.body, m.start, m.end), decl: '' }),
    }
    return api
  }

  const nameFor = text => { let t = '__t'; while (text.includes(t)) t += '_'; return t }
  /** All the code for one version. `traced`: go through the runtime; `explain`: with labels (see explain.js). */
  function build(text, traced, explain) {
    const g = graph(text), libs = g.all.filter(r => !r.own && /^(code|json)$/.test(r.kind)).sort((a, b) => a.id - b.id), mine = g.all.filter(r => r.own)
    // The libraries never change, so they are read and compiled once for all versions of the project.
    const set = libs.map(r => `${r.id}${r.cyclic ? 'c' : ''}${host.trace(r.path) ? '' : 'p'}`).join()
    let shelf = compiled.get(set)
    if (!shelf) { let at = 0, doc = ''; for (const r of libs) { doc += heading(r.path); at = doc.length; shift(r, at); r.at = at; doc += r.text } compiled.clear(); compiled.set(set, shelf = { doc, free: nameFor(doc) }) }
    const T = [nameFor(text), shelf.free].sort((a, b) => b.length - a.length)[0], w = writer(g, T)
    for (const r of g.all) w.prepare(r)
    const key = `${T}${traced ? explain ? 'e' : 't' : 'p'}`
    const emit = list => api => list.map(r => w.file(r, host.trace(r.path) || !api.T ? api : plainApi(shelf.doc, whose(list)))).join('\n')
    const whose = list => (n, api) => w.hook(n, api, () => list.find(r => n.start >= r.at && n.start <= r.at + r.text.length))
    const tree = list => ({ type: 'Program', start: 0, end: 0, body: list.filter(r => /^(code|json)$/.test(r.kind)).map(r => ({ type: 'Module', body: r.body, start: r.at, end: r.at + r.text.length })) })
    if (!shelf[key]) {
      if (!traced) shelf[key] = { code: libs.length ? emit(libs)(plainApi(shelf.doc, whose(libs))) : '' }
      else if (!libs.length) shelf[key] = { code: '', sites: [], marks: [], temps: 0 }
      else {
        const fixed = new Map(), owner = at => { const f = fileAt(shelf.doc, at).file; return inPackage(f)?.name ?? f }, c = compileUnit({ src: shelf.doc, ast: tree(libs), name: T, hook: whose(libs), emit: emit(libs), lib: true, fixed, owner, from: 0, sites: [], marks: [] }, explain)
        c.code = (fixed.size ? `const ${T}c=${T}.given([${[...fixed.keys()].map(k => k.split(' ')[0]).join(',')}]);` : '') + c.code
        c.owners = [...fixed.keys()].map(k => k.slice(k.indexOf(' ') + 1))
        shelf[key] = c
      }
    }
    const lib = shelf[key], src = blanked(g), code = mine.filter(r => /^(code|json)$/.test(r.kind))
    /** Own files where they stand, with as many line breaks before each as there are in the text. */
    const laid = api => { let out = '', at = 0; for (const r of code.sort((a, b) => a.at - b.at)) { out += lines(text.slice(at, r.at)) + w.file(r, api).replace(/\n\}\);$/, '});'); at = r.at + r.text.length; if (/\/\/[^\n]*$/.test(r.text)) out = out.replace(/\}\);$/, '\n});') } return out }
    const wrap = body => `${w.heads(g.all)}${lib.code}${body}\nreturn ${T}L.run(${g.start.id},${JSON.stringify([...g.start.exports.keys()])});`
    below = { before: lines(lib.code).length, doc: shelf.doc, owners: lib.owners || below.owners }
    if (!traced) return { code: wrap(laid(plainApi(src, whose(code)))), name: T }
    const c = compileUnit({ src, ast: tree(code), name: T, hook: whose(code), emit: laid, lib: false, named: lib.named, from: lib.temps, sites: lib.sites, marks: lib.marks }, explain)
    return { ...c, code: wrap(c.code), text: src, acts: /(cssText|nodeType)["']?\s*(:|=[^=])/.test(src) || (shelf.acts ??= /(cssText|nodeType)["']?\s*(:|=[^=])/.test(shelf.doc)) }
  }
  /** The whole text without types and without `import` and `export`: what the trees were read from. */
  function blanked(g) { let out = '', at = 0; for (const r of g.all.filter(r => r.own).sort((a, b) => a.at - b.at)) { out += g.text.slice(at, r.at) + r.text; at = r.at + r.text.length } for (const r of g.all) if (r.own) shift(r, r.at); return out + g.text.slice(at) }

  let name = null
  return {
    graph,
    /** Which library the number with this place in the list of `given` is written in. */
    owner: i => below.owners?.[i],
    /** Where a line of the generated code comes from: { file, line }, with `library` when it is not the project's own. */
    lineOf(text, n) {
      const lib = n < below.before, src = lib ? below.doc : text
      let at = 0; for (let i = lib ? n + 2 : n - below.before; i > 0; i--) { at = src.indexOf('\n', at) + 1; if (!at) return null }
      const { file, from } = fileAt(src, at + 1); return file === undefined ? null : { file, line: src.slice(from, at).split('\n').length, ...(lib && { library: true }) }
    },
    /** The style sheets that take part, in the order they are asked for. */
    styles: text => graph(text).all.filter(r => r.kind === 'css').map(r => r.source),
    fileOf: at => last && fileAt(last.text, at).file,
    /** For core.js: how to run one version of the text, traced or plain. */
    build: {
      traced(text, explain) { const c = build(text, true, explain); name = c.name; return c },
      plain(text) { const c = build(text, false); name = c.name; return c.code },
      env() {
        const g = last, table = new Map(g.all.map(r => [r.id, { path: r.path, kind: r.kind, format: r.format, deps: r.format === 'commonjs' ? [] : r.on.map(x => x.id), cyclic: r.cyclic, wait: r.wait, value: r.kind === 'host' ? r.value : value(r), stars: r.stars.map(s => g.to(r, s)).filter(x => !g.esm(x)).map(x => x.id) }]))
        const byId = new Map(g.all.map(r => [r.id, r])), find = (from, spec, kind) => { const j = g.to(byId.get(from), { spec, kind }); if (!table.has(j.id)) throw new Error(`Cannot find module '${spec}'`); return j.id }
        // Packages ask this in which mode they run, and in a browser there is no such thing.
        const mode = typeof process === 'undefined' && g.all.some(r => r.kind === 'code' && /\bprocess\.env\b/.test(r.source)) ? { process: { env: { NODE_ENV: host.mode, ...host.env }, browser: true } } : {}
        return { ...mode, [name + 'L']: linker(table, host.u, find, host.env, host.root) }
      },
    },
  }
}

/** What a file that isn't code gives: a style sheet its text (or the names of its classes), a picture its address. */
function value(r) {
  if (r.kind === 'text') return r.source
  if (r.kind === 'asset') return r.path.replace(/[?].*$/, '')
  if (r.kind === 'css') return /\.module\.\w+$/.test(r.path) ? Object.fromEntries([...r.source.matchAll(/\.(-?[A-Za-z_][\w-]*)/g)].map(m => [m[1], m[1]])) : r.source
}
export { spot, NotYet }
