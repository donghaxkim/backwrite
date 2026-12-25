// Reads one file: what it imports and exports, and a tree of ordinary JavaScript in which every place is where it was.
import { Parser } from 'acorn'
import jsx from 'acorn-jsx'
import entities from 'acorn-jsx/xhtml.js'
import { NotYet, strip } from './types.js'
import { kids, lets, names, uses, vars } from './scope.js'
import { NAMES, asks } from '../later.js'
import { writeJsxAttr, writeJsxText } from '../jsx.js'

const Loose = Parser.extend(P => class extends P { checkLocalExport() {} }) // `export { SomeType }` in TypeScript
const JSX = Parser.extend(jsx()), LooseJSX = Loose.extend(jsx())
const decode = s => s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, h, d, n) => h ? String.fromCodePoint(parseInt(h, 16)) : d ? String.fromCodePoint(+d) : entities[n] ?? all)

/** Where a place in a text is: { line, column }. */
export const spot = (text, pos) => { const from = text.lastIndexOf('\n', pos - 1) + 1; return { line: text.slice(0, pos).split('\n').length, column: pos - from + 1 } }
export function fail(path, text, pos, message) {
  if (pos !== undefined) pos = Number(pos)
  const e = new SyntaxError(`${path}:${pos === undefined ? '' : spot(text, pos).line + ':'} ${message}`)
  return Object.assign(e, { file: path, ...(pos !== undefined && spot(text, pos)) })
}

const wants = { ecmaVersion: 'latest', allowHashBang: true }
const at = (P, text, type, more) => P.parse(text, { ...wants, sourceType: type, ...(type === 'script' && { allowReturnOutsideFunction: true }), ...more })
const blank = s => s.replace(/[^\r\n]/g, ' ')

export const KIND = path => { const p = path.replace(/[?#].*$/, ''), q = path.slice(p.length); return /[?&](raw|inline)\b/.test(q) ? 'text' : /[?&]url\b/.test(q) ? 'asset' : /\.json$/.test(p) ? 'json' : /\.(css|scss|sass|less)$/.test(p) ? 'css' : /\.(svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|mp3|mp4|wasm)$/.test(p) ? 'asset' : /\.([cm]?[jt]sx?)$/.test(p) || /^\w+:\/\//.test(p) || !/\.\w+$/.test(p.split('/').pop()) ? 'code' : 'text' }

/** `hint`: 'module' or 'commonjs' when package.json says so. `how`: { factory, fragment, source } for JSX. */
export function read(path, source, { hint, how, own, mode }) {
  const kind = KIND(path), out = { path, kind, source, own, text: source, body: [], imports: [], stars: [], exports: new Map(), deps: [], dynamic: [], needs: [], refs: new Map(), changing: new Set(), wait: false }
  if (kind === 'json') {
    let e
    try { e = Parser.parseExpressionAt(source, 0, wants); if (source.slice(e.end).trim()) throw Object.assign(new SyntaxError('Unexpected text after the end'), { pos: e.end }); JSON.parse(source) } catch (x) { throw fail(path, source, x.pos ?? (/position (\d+)/.exec(x.message) || [])[1], 'This is not valid JSON.') }
    ;(function mark(n) {
      if (n.type === 'Literal' || n.type === 'UnaryExpression') n.also = { json: true, write: t => JSON.stringify(t) }
      if (n.type === 'Property') { n.key.also = { write: t => JSON.stringify(t) }; if (n.key.value === '__proto__') n.proto = true; return mark(n.value) }
      kids(n).forEach(mark)
    })(e)
    out.body = [{ type: 'VariableDeclarator', start: e.start, end: e.end, data: true, id: { type: 'Identifier', name: path.split('/').pop().replace(/\.json$/, ''), start: e.start, end: e.start }, init: e }]
    out.keys = e.type === 'ObjectExpression' ? e.properties.map(p => p.key.value) : []
    return out
  }
  if (kind !== 'code') return out
  const typed = /\.[cm]?tsx?$/.test(path), tags = /\.[jt]sx$/.test(path)
  let text = source.startsWith('#!') ? source.replace(/^.*/, blank) : source, ast, extras = [], inside = null, format = /\.[cm]?mjs$|\.mts$/.test(path) ? 'module' : /\.c[jt]s$/.test(path) ? 'commonjs' : null
  const say = e => { throw e instanceof SyntaxError && e.pos !== undefined ? fail(path, source, e.pos, e.message.replace(/ \(\d+:\d+\)$/, '')) : e }
  let P = typed ? tags ? LooseJSX : Loose : tags ? JSX : Parser, plain = text
  if (typed) try { const s = strip(text, tags); ({ extras, inside, plain } = s); text = s.text } catch (e) { say(e) }
  const tryAs = type => { try { return at(P, plain, type) } catch (e) { return e } }
  ast = tryAs(format === 'commonjs' ? 'script' : 'module')
  if (ast instanceof Error) {
    const first = ast
    if (!typed && !tags && /</.test(plain)) { P = JSX; ast = tryAs('module'); if (ast instanceof Error) P = Parser }
    if (ast instanceof Error && !format) { ast = tryAs('script'); if (!(ast instanceof Error)) format = 'commonjs' }
    if (ast instanceof Error) say(first)
  }
  const paint = (s, e) => { text = text.slice(0, s) + blank(text.slice(s, e)) + text.slice(e) }

  // ---- what TypeScript has beyond types ----
  const holes = new Map(extras.filter(x => x.start !== undefined).map(x => [x.start + 1, x])), untyped = new Set(extras.filter(x => x.kind === 'untyped').map(x => x.at)), fields = new Map(extras.filter(x => x.kind === 'fields').map(x => [x.at, x.names]))
  const expr = ([s, e]) => Parser.parseExpressionAt(text.slice(0, e), s, wants)
  function extra(n, x) {
    n.extra = x.kind; n.type = x.kind === 'enum' ? 'Enum' : x.kind === 'space' ? 'Space' : 'Alias'; n.name = x.name; n.end = x.end; n.exported = x.exported; n.own = []
    if (x.kind === 'enum') { n.own = x.members.map(m => m.name); n.items = x.members.map(m => ({ type: 'Property', kind: 'init', start: m.start, end: m.init ? m.init[1] : m.start, key: { type: 'Identifier', name: `${x.name}.${m.name}`, start: m.start, end: m.start }, name: m.name, value: m.init ? expr(m.init) : { type: 'Raw', start: m.start, end: m.start, text: '' }, bare: !m.init })) }
    if (x.kind === 'space') {
      const [s, e] = x.body, p = at(Loose, blank(plain.slice(0, s)) + inside(s, e).slice(s, e), 'module')
      n.list = []; n.gives = []; n.from = s; n.to = e
      for (const c of p.body) if (c.type === 'ExportNamedDeclaration' && c.declaration) { paint(c.start, c.declaration.start); n.list.push(c.declaration); n.gives.push([c.declaration, declared(c.declaration)]); if (c.declaration.type === 'VariableDeclaration' && c.declaration.kind !== 'const') c.declaration.loose = true } else n.list.push(c)
      n.list.forEach(settle); n.own = [...lets(n.list), ...n.list.flatMap(vars)]
      uses({ body: n.list }, () => {})
      const free = new Set(n.gives.filter(([d]) => d.loose).flatMap(([, l]) => l))
      if (free.size) uses({ type: 'Program', body: n.list }, (id, { write, deep }) => { if (write && free.has(id.name)) throw new NotYet(`Changing \`${id.name}\`, exported from a namespace, is not supported yet.`, id.start) })
      for (const c of n.list) if (c.extra && c.exported) n.gives.push([c, [c.name]])
    }
    if (x.kind === 'alias') { n.source = x.source; if (x.path) { n.path = x.path; n.value = expr([x.start + text.slice(x.start, x.end).lastIndexOf(x.path), x.start + text.slice(x.start, x.end).lastIndexOf(x.path) + x.path.length]) } }
  }
  const declared = d => d.type === 'VariableDeclaration' ? d.declarations.flatMap(x => names(x.id)) : d.extra ? [d.name] : names(d.id)
  /** Puts back what was painted over, all the way down. */
  function settle(n) {
    if (n.type === 'EmptyStatement' && holes.has(n.start)) { const x = holes.get(n.start); extra(n, x); return }
    if (/^Class[DE]/.test(n.type) && fields.size) for (const m of [...n.body.body]) if (m.kind === 'constructor' && fields.has(m.value.body.start)) {
      const list = m.value.body.body, k = n.superClass ? list.findIndex(s => s.type === 'ExpressionStatement' && s.expression.type === 'CallExpression' && s.expression.callee.type === 'Super') : list.findLastIndex(s => s.directive)
      if (n.superClass && k < 0) throw new NotYet('Backwrite needs super(...) as a statement of its own here.', m.start)
      const pos = k < 0 ? m.value.body.start + 1 : list[k].end
      const first = n.body.start + 1; n.body.body.unshift({ type: 'Raw', start: first, end: first, text: fields.get(m.value.body.start).map(x => x + ';').join('') })
      list.splice(k + 1, 0, { type: 'Raw', start: pos, end: pos, text: ';' + fields.get(m.value.body.start).map(x => `this.${x}=${x};`).join('') })
    }
    if (n.type === 'JSXElement' || n.type === 'JSXFragment') tag(n)
    kids(n).forEach(settle)
  }
  // ---- JSX: its texts are literals like any other, written another way ----
  function tag(n) {
    out.jsx = true
    if (n.openingElement?.name.type === 'JSXNamespacedName') throw new NotYet('Tags with a colon are not supported in JSX.', n.start)
    for (const a of n.openingElement?.attributes || []) if (a.value?.type === 'Literal') a.value.also = { jsx: true, write: t => writeJsxAttr(String(t), text[a.value.start]) }
    n.children = n.children.flatMap(c => {
      if (c.type !== 'JSXText') return c.type === 'JSXExpressionContainer' && c.expression.type === 'JSXEmptyExpression' ? [] : [c]
      // Line breaks and the indentation around them are dropped; what is left of each line is its own piece.
      const lines = text.slice(c.start, c.end).split(/(\r\n|\n|\r)/), parts = []; let from = c.start
      lines.forEach((line, i) => {
        if (i % 2 === 0) { let s = 0, e = line.length; if (i > 0) s = line.match(/^[ \t]*/)[0].length; if (i < lines.length - 1) e = Math.max(s, line.match(/[ \t]*$/).index)
          if (e > s) parts.push({ type: 'Literal', start: from + s, end: from + e, value: decode(line.slice(s, e)), raw: line.slice(s, e), also: { jsx: true, write: writeJsxText } }) }
        from += line.length
      })
      return parts.length ? [{ type: 'JSXText', start: c.start, end: c.end, parts }] : []
    })
  }

  // ---- imports and exports ----
  const isModule = () => ast.body.some(n => /^(Import|Export)/.test(n.type)) || extras.some(x => x.exported)
  const top = new Set(), add = (spec, n, kind) => { const d = { spec, at: n.start, kind }; out.deps.push(d); return d }
  const give = (name, what) => out.exports.set(name, what), word = n => n.name ?? n.value
  try {
    ast.body.forEach(settle)
    let module = isModule()
    const body = []
    for (const n of ast.body) {
      if (n.type === 'ImportDeclaration') {
        paint(n.start, n.end); if (typed && untyped.has(n.start)) continue
        const d = add(n.source.value, n, 'import'); d.bare = !n.specifiers.length
        for (const s of n.specifiers) out.imports.push({ dep: d, local: s.local.name, name: s.type === 'ImportSpecifier' ? word(s.imported) : s.type === 'ImportDefaultSpecifier' ? 'default' : '*', at: s.start })
      } else if (n.type === 'ExportAllDeclaration') {
        paint(n.start, n.end); const d = add(n.source.value, n, 'export')
        if (n.exported) give(word(n.exported), { dep: d, name: '*', at: n.start }); else { d.star = true; out.stars.push(d) }
      } else if (n.type === 'ExportNamedDeclaration') {
        if (n.declaration) { paint(n.start, n.declaration.start); body.push(n.declaration); for (const x of declared(n.declaration)) give(x, { local: x }) } else {
          paint(n.start, n.end); if (typed && untyped.has(n.start)) continue
          const d = n.source && add(n.source.value, n, 'export')
          for (const s of n.specifiers) give(word(s.exported), d ? { dep: d, name: word(s.local), at: s.start } : { local: word(s.local), at: s.start })
        }
      } else if (n.type === 'ExportDefaultDeclaration') {
        const d = n.declaration
        if (d.id && /Declaration$/.test(d.type)) { paint(n.start, d.start); body.push(d); give('default', { local: d.id.name }) }
        else { body.push({ type: 'VariableDeclarator', start: n.start, end: n.end, whole: true, early: d.type === 'FunctionDeclaration', id: { type: 'Identifier', name: 'default', start: n.start, end: n.start }, init: d.type === 'FunctionDeclaration' || d.type === 'ClassDeclaration' ? Object.assign(d, { type: d.type.replace('Declaration', 'Expression') }) : d }); give('default', { local: null }) }
      } else { body.push(n); if (n.extra && n.exported) give(n.name, { local: n.name }) }
    }
    out.body = body
    for (const x of [...lets(body), ...body.flatMap(vars)]) top.add(x)
    const local = new Set(out.imports.map(i => i.local)), free = new Set()
    out.evals = uses({ body }, (n, { write, deep }) => {
      if (local.has(n.name) && !top.has(n.name)) { if (!out.refs.has(n.name)) out.refs.set(n.name, []); out.refs.get(n.name).push(n) }
      else if (top.has(n.name)) { if (write && deep) out.changing.add(n.name) } else free.add(n.name)
    })
    out.top = top; out.free = free
    out.format = module ? 'module' : format ?? (hint === 'module' ? 'module' : hint === 'commonjs' || /^(require|module|exports)$/.test([...free].find(x => /^(require|module|exports)$/.test(x))) || !own ? 'commonjs' : 'module')
    // ---- what only a module has, and calls of require ----
    /** `process.env.NODE_ENV === 'production'`: one half of such an `if` never runs, and what it asks for is not needed. */
    const dead = n => { const t = n.test, s = t.type === 'BinaryExpression' && /^[!=]==?$/.test(t.operator) && [t.left, t.right]; if (!s || !free.has('process')) return null; const [e, l] = s[0].type === 'Literal' ? [s[1], s[0]] : s; return text.slice(e.start, e.end) === 'process.env.NODE_ENV' && l.type === 'Literal' ? (l.value === mode) === (t.operator[0] === '=') ? n.alternate : n.consequent : null }
    const set = new Set()
    ;(function walk(n, inside) {
      if (n.type === 'ImportExpression') { const lit = n.source.type === 'Literal' ? n.source.value : null; if (lit === null) out.anything = true; else { n.source.fixed = true; out.dynamic.push({ spec: lit, at: n.start, kind: 'dynamic' }) } }
      if (n.type === 'MemberExpression' && !n.computed && n.property.name === 'location' && n.object.type === 'Identifier' && n.object.name === 'document' && free.has('document')) n.place = true
      if (n.type === 'MemberExpression' && !n.computed && n.property.name === 'document') { const o = n.object; if (o.type === 'Identifier' && /^(window|self|globalThis)$/.test(o.name) && free.has(o.name)) n.mirror = 'document'; else if (o.type === 'MemberExpression' && !o.computed && o.property.name === 'defaultView' && !n.optional && !o.optional) n.mirror = 'own' }
      if (n.type === 'MemberExpression' && asks(n) && !n.mirror && !set.has(n)) n.mirror = 'ask'
      if (n.type === 'MemberExpression' && !n.computed && n.object.type === 'Identifier' && /^(window|self|globalThis)$/.test(n.object.name) && free.has(n.object.name) && NAMES.includes(n.property.name) && !set.has(n)) n.timer = n.property.name
      if (n.type === 'AssignmentExpression' || n.type === 'UpdateExpression' || n.type === 'UnaryExpression' && n.operator === 'delete') set.add(n.left ?? n.argument)
      if (n.type === 'MetaProperty' && n.meta.name === 'import') { out.meta = true; n.here = true }
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'require' && free.has('require') && n.arguments.length === 1 && n.arguments[0].type === 'Literal') { n.need = { spec: n.arguments[0].value, at: n.start, kind: 'require' }; out.needs.push(n.need) }
      if (n.type === 'Alias' && n.source) out.needs.push(n.need = { spec: n.source, at: n.start, kind: 'require' })
      if (!inside && (n.type === 'AwaitExpression' || n.type === 'ForOfStatement' && n.await)) out.wait = true
      const never = n.type === 'IfStatement' || n.type === 'ConditionalExpression' ? dead(n) : null
      for (const c of kids(n)) if (c !== never) walk(c, inside || /Function/.test(n.type) || n.type === 'PropertyDefinition' && c === n.value)
    })({ type: 'Program', body }, false)
    if (out.wait || out.meta) out.format = 'module'
    if (out.jsx) {
      const said = k => new RegExp(`@${k}\\s+([\\w$./@-]+)`).exec(source.slice(0, 3000))?.[1], f = said('jsx'), from = said('jsxImportSource')
      const j = f ? { factory: f, fragment: said('jsxFrag') || how.fragment } : from ? { source: from } : how.source || how.factory ? how : local.has('React') || top.has('React') ? { factory: 'React.createElement', fragment: 'React.Fragment' } : local.has('h') || top.has('h') ? { factory: 'h', fragment: 'Fragment' } : { source: out.imports.some(i => /^preact\b/.test(i.dep.spec)) ? 'preact' : 'react' }
      out.tags = j
      if (j.factory) { for (const x of [j.factory, j.fragment]) if (x && local.has(x.split('.')[0]) && !out.refs.has(x.split('.')[0])) out.refs.set(x.split('.')[0], []) } else { const d = add(j.source + '/jsx-runtime', { start: undefined }, 'import'); d.bare = true; out.tags = { ...j, dep: d } }
    }
  } catch (e) { say(e) }
  out.typed = typed; out.text = text
  return out
}
