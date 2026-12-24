// TypeScript without its types. Every type is painted over with spaces, so that all that is left stands where it stood and
// a change to it can be written straight into the .ts file. Three things are more than types: enums, namespaces and
// parameter properties. Those are kept in `extras`, and links.js writes code for them.
//
//   strip(text, jsx) -> { text, plain, extras }
//     text    the file without types, but with enums and namespaces still in it
//     plain   the same with those painted over as well: this is ordinary JavaScript, and is read again as such
//     inside  the same for what stands inside a namespace: only what is between these places
import { Parser, tokTypes } from 'acorn'
import { tsPlugin } from '@sveltejs/acorn-typescript'

const parsers = {}
/** What the plugin gets wrong. Names declared twice and so on are left to the second reading, which knows what is a type. */
const mended = P => class extends P {
  raiseRecoverable() {}
  tsTryParseTypeParameters(modifiers = this.tsParseConstModifier) { return super.tsTryParseTypeParameters(modifiers) }
  // `a ? (b) : c => d` is read as an arrow function (b): c => d first, and then there is no other half.
  shouldParseArrow(list) { return !(this.bare && this.type === tokTypes.colon) && super.shouldParseArrow(list) }
  parseConditional(...a) {
    if (this.type !== tokTypes.question) return a[0]
    const r = this.tryParse(() => super.parseConditional(...a)); if (r.node) return r.node
    const was = this.bare; this.bare = true
    try { return super.parseConditional(...a) } catch { throw r.error } finally { this.bare = was }
  }
}
const parserFor = jsx => parsers[!!jsx] ||= mended(Parser.extend(tsPlugin(jsx ? { jsx: {} } : undefined)))

const skip = new Set(['type', 'start', 'end', 'loc', 'range'])
const kids = n => { const out = []; for (const k in n) if (!skip.has(k)) for (const c of Array.isArray(n[k]) ? n[k] : [n[k]]) if (c && typeof c.type === 'string') out.push(c); return out }
export class NotYet extends SyntaxError { constructor(message, pos) { super(message); this.pos = pos } }

/** Only about types: nothing of it runs. */
const GONE = /^TS(Interface|TypeAlias|DeclareFunction|DeclareMethod|IndexSignature|NamespaceExport|Abstract\w+)/
/** Does a namespace hold anything that runs? */
const runs = n => !n ? false : n.type === 'TSModuleBlock' ? n.body.some(runs) : n.type === 'TSModuleDeclaration' ? !n.declare && runs(n.body) : /^Export\w+Declaration$/.test(n.type) && n.declaration ? runs(n.declaration) : n.type === 'ImportDeclaration' || n.declare || GONE.test(n.type) || n.type === 'EmptyStatement' ? false : !(/^Export/.test(n.type) && n.exportKind === 'type')

export function strip(src, jsx) {
  const ast = parserFor(jsx).parse(src, { ecmaVersion: 'latest', sourceType: 'module', allowReturnOutsideFunction: true, allowHashBang: true })
  const cuts = [], extras = [], closed = new Set()
  /** Paint over. `flat`: a line break here would mean something, so it goes too. `mark`: what to leave at the start. */
  const cut = (s, e, flat, mark) => { if (e > s) cuts.push({ s, e, flat, mark }) }
  /** The next place from `at` on that is neither space nor comment. */
  const solid = at => { for (;;) { const m = /^(?:\s+|\/\/[^\n]*|\/\*[^]*?\*\/)/.exec(src.slice(at, at + 2000)); if (!m) return at; at += m[0].length } }
  const statement = n => cut(n.start, n.end, false, ';')
  /** `abstract`, `private` and the like, before a name. Words that JavaScript knows too stay. */
  function modifiers(from, to) {
    for (let at = solid(from); at < to;) {
      const w = /^[a-z]+/.exec(src.slice(at, to))?.[0]; if (!w) return
      if (/^(public|private|protected|readonly|override|abstract|declare)$/.test(w)) cut(at, at + w.length); else if (!/^(static|async|accessor)$/.test(w)) return
      at = solid(at + w.length)
    }
  }
  /** `?` or `!` and a type, after a name that ends at `at`. */
  function after(n, at, to) { if (n.optional || n.definite) { const p = solid(at); if (/[?!]/.test(src[p]) && p < to) cut(p, p + 1) } if (n.typeAnnotation) cut(n.typeAnnotation.start, n.typeAnnotation.end) }
  const list = (l, except) => l && l.forEach(c => c && c !== except && walk(c))
  function func(n, arrow) {
    if (n.typeParameters) cut(n.typeParameters.start, n.typeParameters.end, arrow)
    n.params.forEach((p, i) => {
      if (i || p.type !== 'Identifier' || p.name !== 'this') return walk(p)
      const next = solid(p.end); cut(p.start, src[next] === ',' ? next + 1 : p.end)
    })
    if (n.returnType) { let s = n.returnType.start; if (arrow) while (/\s/.test(src[s - 1])) s--; cut(s, n.returnType.end, arrow) }
    walk(n.body)
  }
  function klass(n) {
    if (n.abstract) { const at = src.indexOf('abstract', n.start); cut(at, at + 8) }
    if (n.decorators?.length) throw new NotYet('Decorators are not supported yet.', n.start)
    for (const t of [n.typeParameters, n.superTypeParameters, n.superTypeArguments]) if (t) cut(t.start, t.end)
    if (n.superClass) walk(n.superClass)
    if (n.implements?.length) {
      const from = Math.max(...[n.id, n.typeParameters, n.superClass, n.superTypeParameters, n.superTypeArguments].filter(Boolean).map(x => x.end), n.start + 5)
      cut(src.indexOf('implements', from), n.body.start)
    }
    for (const m of n.body.body) {
      if (m.decorators?.length) throw new NotYet('Decorators are not supported yet.', m.start)
      if (GONE.test(m.type) || m.abstract || m.declare || m.type === 'MethodDefinition' && !m.value?.body) { statement(m); continue }
      if (m.type === 'StaticBlock') { list(m.body); continue }
      modifiers(m.start, m.key.start)
      if (m.computed) walk(m.key)
      const end = m.computed ? solid(m.key.end) + 1 : m.key.type === 'Identifier' ? m.key.start + /^#?(?:[\w$\u0080-\uffff]|\\u(?:\w{4}|\{\w+\}))+/.exec(src.slice(m.key.start, m.end))[0].length : m.key.end
      after(m, end, m.end)
      if (m.typeParameters) cut(m.typeParameters.start, m.typeParameters.end)
      if (m.type === 'MethodDefinition') {
        const props = []
        for (const [i, p] of m.value.params.entries()) if (p.type === 'TSParameterProperty') {
          const x = p.parameter.type === 'AssignmentPattern' ? p.parameter.left : p.parameter
          modifiers(p.start, x.start); props.push(x.name); m.value.params[i] = p.parameter
        }
        if (props.length) extras.push({ kind: 'fields', at: m.value.body.start, names: props })
        func(m.value)
      } else { if (m.value) walk(m.value); closing(m, m) }
    }
  }
  /** Without its type a statement may run on into the next line, as in `x = y as any` before `(z)`. */
  const closing = (n, inner) => { if (src[n.end - 1] !== ';') closed.add(inner.end) }
  function walk(n) {
    if (!n) return
    if (n.decorators?.length) throw new NotYet('Decorators are not supported yet.', n.start)
    if (GONE.test(n.type)) return statement(n)
    if (n.declare && /Declaration$/.test(n.type)) return statement(n)
    switch (n.type) {
      case 'ImportDeclaration': case 'ExportNamedDeclaration': case 'ExportAllDeclaration': {
        if (n.importKind === 'type' || n.exportKind === 'type' && !(n.declaration && !GONE.test(n.declaration.type) && !n.declaration.declare)) return statement(n)
        const d = n.declaration
        if (d) { if (GONE.test(d.type) || d.declare || d.type === 'TSModuleDeclaration' && !runs(d)) return statement(n); walk(d); if (/^TS/.test(d.type)) Object.assign(extras[extras.length - 1], { start: n.start, exported: true }); return }
        const typed = (n.specifiers || []).filter(s => s.importKind === 'type' || s.exportKind === 'type')
        for (const s of typed) { const next = solid(s.end); cut(s.start, src[next] === ',' ? next + 1 : s.end) }
        if (typed.length && typed.length === n.specifiers.length) extras.push({ kind: 'untyped', at: n.start })
        return
      }
      case 'ExportDefaultDeclaration': if (GONE.test(n.declaration.type) || n.declaration.declare) return statement(n); walk(n.declaration); return closing(n, n.declaration)
      case 'TSImportEqualsDeclaration':
        if (n.importKind === 'type') return statement(n)
        extras.push({ kind: 'alias', start: n.start, end: n.end, name: n.id.name, exported: !!n.isExport, ...(n.moduleReference.type === 'TSExternalModuleReference' ? { source: n.moduleReference.expression.value } : { path: src.slice(n.moduleReference.start, n.moduleReference.end) }) }); return
      case 'TSExportAssignment': throw new NotYet('`export =` is not supported. Use `export default`.', n.start)
      case 'TSEnumDeclaration': extras.push({ kind: 'enum', start: n.start, end: n.end, name: n.id.name, members: (n.members || n.body.members).map(m => { if (m.initializer) walk(m.initializer); return { name: m.id.name ?? m.id.value, start: m.start, init: m.initializer && [m.initializer.start, m.initializer.end] } }) }); return
      case 'TSModuleDeclaration': {
        if (!runs(n)) return statement(n)
        let names = [], b = n
        while (b.type === 'TSModuleDeclaration') { if (b.id.type === 'TSQualifiedName') throw new NotYet('A namespace with a dotted name is not supported yet.', b.start); names.push(b.id.name); b = b.body }
        if (names.length > 1) throw new NotYet('A namespace with a dotted name is not supported yet.', n.start)
        list(b.body)
        extras.push({ kind: 'space', start: n.start, end: n.end, name: names[0], body: [b.start + 1, b.end - 1] }); return
      }
      case 'ClassDeclaration': case 'ClassExpression': return klass(n)
      case 'FunctionDeclaration': case 'FunctionExpression': if (!n.body) return statement(n); return func(n)
      case 'ArrowFunctionExpression': return func(n, true)
      case 'Identifier': { if (n.typeAnnotation || n.optional) after(n, n.start + /^(?:[\w$\u0080-\uffff]|\\u(?:\w{4}|\{\w+\}))+/.exec(src.slice(n.start, n.end))[0].length, n.end); return }
      case 'ObjectPattern': case 'ArrayPattern': case 'RestElement': {
        const t = n.typeAnnotation; list(kids(n), t)
        if (n.optional) { const at = t ? src.lastIndexOf('?', t.start) : n.end - 1; if (src[at] === '?') cut(at, at + 1) }
        if (t) cut(t.start, t.end); return
      }
      case 'VariableDeclarator': {
        walk(n.id); if (n.definite) { const at = src.indexOf('!', n.id.type === 'Identifier' ? n.id.start + n.id.name.length : n.id.start); cut(at, at + 1) }
        return walk(n.init)
      }
      case 'TSAsExpression': case 'TSSatisfiesExpression': {
        walk(n.expression)
        let at = n.expression.end; while (!/^(as|satisfies)\b/.test(src.slice(at, at + 12))) { at = solid(at); if (src[at] === ')') at++; else if (!/^(as|satisfies)\b/.test(src.slice(at, at + 12))) throw new NotYet('This type could not be read.', at) }
        return cut(at, n.end)
      }
      case 'TSNonNullExpression': walk(n.expression); return cut(n.end - 1, n.end)
      case 'TSTypeAssertion': { let at = solid(n.typeAnnotation.end) + 1; while (/\s/.test(src[at])) at++; cut(n.start, at, true); return walk(n.expression) }
      case 'TSInstantiationExpression': { walk(n.expression); const t = n.typeArguments || n.typeParameters; return cut(t.start, t.end) }
      case 'ExpressionStatement': walk(n.expression); return closing(n, n)
      case 'VariableDeclaration': list(n.declarations); return closing(n, n)
      // The parts of a `for` have their own semicolons.
      case 'ForStatement': case 'ForOfStatement': case 'ForInStatement': for (const c of kids(n)) c.type === 'VariableDeclaration' ? list(c.declarations) : walk(c); return
      case 'ReturnStatement': case 'ThrowStatement': walk(n.argument); return closing(n, n)
    }
    for (const t of [n.typeArguments, n.typeParameters]) if (t?.type) cut(t.start, t.end)
    for (const c of kids(n)) if (!/^TS(TypeParameter|TypeAnnotation)/.test(c.type)) { if (/^TS.*(Keyword|Type|Reference)$/.test(c.type)) cut(c.start, c.end); else walk(c) }
  }
  list(ast.body)
  cuts.sort((a, b) => a.s - b.s || b.e - a.e)
  const paint = more => {
    let out = '', at = 0
    for (const { s, e, flat, mark } of [...cuts, ...more].sort((a, b) => a.s - b.s || b.e - a.e)) {
      if (s < at) continue
      const end = closed.has(e) && !mark
      let text = src.slice(s, e).replace(flat ? /[^]/g : /[^\r\n]/g, ' ')
      if (mark) text = mark + text.slice(mark.length); else if (end) text = text.slice(0, -1) + ';'
      out += src.slice(at, s) + text; at = e
    }
    return out + src.slice(at)
  }
  // Two semicolons: the first may end the line before, and the second is then a statement of its own to stand for this.
  const big = extras.filter(x => x.start !== undefined).map(x => ({ s: x.start, e: x.end, mark: ';;' }))
  return { text: paint(big.map(b => ({ ...b, e: b.s + 1, mark: ';' }))), plain: paint(big), extras, inside: (s, e) => paint(big.filter(b => b.s >= s && b.e <= e)) }
}
