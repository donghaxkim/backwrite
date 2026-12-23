// EXPERIMENTAL. Turns one JSX file into a plain script and remembers where every
// piece came from, so that a literal found in the script can be edited in the JSX.
import { Parser } from 'acorn'
import jsx from 'acorn-jsx'
import entities from 'acorn-jsx/xhtml.js'

const JSX = Parser.extend(jsx())
const decode = s => s.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, h, d, n) => h ? String.fromCodePoint(parseInt(h, 16)) : d ? String.fromCodePoint(+d) : entities[n] ?? all)
const kids = n => Object.keys(n).filter(k => k !== 'type').flatMap(k => Array.isArray(n[k]) ? n[k] : [n[k]]).filter(c => c && typeof c.type === 'string').sort((a, b) => a.start - b.start)

/** Text as it must be written between two tags. */
export const writeJsxText = t => t.replace(/&(?=#?\w+;)/g, '&amp;').replace(/[<>{}]/g, c => ({ '<': '&lt;', '>': '&gt;', '{': '&#123;', '}': '&#125;' })[c])
/** Text as it must be written inside a quoted JSX attribute, which has no backslash escapes. */
export const writeJsxAttr = (t, q) => q + t.replace(/&(?=#?\w+;)/g, '&amp;').replaceAll(q, q === '"' ? '&quot;' : '&#39;') + q

/**
 * { js, locate(start, end) }: `locate` gives the original range of a literal in `js`,
 * with jsx: 'text' | 'attr' when it is written in JSX syntax, or null for text this step invented.
 */
export function fromJsx(src) {
  const ast = JSX.parse(src, { ecmaVersion: 'latest', sourceType: 'module' })
  let js = '', main = null
  const copied = [], exact = new Map()
  const put = t => { js += t }
  const copy = (s, e) => { if (e >= s) { copied.push({ at: js.length, s, n: e - s }); js += src.slice(s, e) } }
  const written = (value, start, end, kind) => { exact.set(js.length, { start, end, jsx: kind }); put(JSON.stringify(value).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')) }

  /** Copy a node as it is, except for the JSX inside it. */
  function plain(n) {
    if (n.type === 'JSXElement' || n.type === 'JSXFragment') return element(n)
    let at = n.start
    const seen = new Set()
    ;(function find(x) {
      for (const c of kids(x)) {
        if (seen.has(c.start + ':' + c.end + c.type)) continue // { a } has the same node as key and value
        seen.add(c.start + ':' + c.end + c.type)
        if (c.type === 'JSXElement' || c.type === 'JSXFragment') { copy(at, c.start); element(c); at = c.end } else find(c)
      }
    })(n)
    copy(at, n.end)
  }
  const value = n => { put('('); plain(n); put(')') }

  function element(n) {
    const open = n.openingElement
    put('__h(')
    if (!open) put('__F')
    else if (open.name.type === 'JSXIdentifier' && /^[a-z]|-/.test(open.name.name)) put(JSON.stringify(open.name.name))
    else if (open.name.type === 'JSXNamespacedName') throw new SyntaxError('Tags with a colon are not supported in JSX.')
    else copy(open.name.start, open.name.end)
    put(',{')
    for (const a of open?.attributes || []) {
      if (a.type === 'JSXSpreadAttribute') { put('...'); value(a.argument) }
      else {
        const name = a.name.type === 'JSXNamespacedName' ? a.name.namespace.name + ':' + a.name.name.name : a.name.name
        put(JSON.stringify(name) + ':')
        if (!a.value) put('true')
        else if (a.value.type === 'Literal') written(a.value.value, a.value.start, a.value.end, 'attr')
        else value(a.value.type === 'JSXExpressionContainer' ? a.value.expression : a.value)
      }
      put(',')
    }
    put('}')
    for (const c of n.children) {
      if (c.type === 'JSXText') text(c)
      else if (c.type === 'JSXExpressionContainer') { if (c.expression.type !== 'JSXEmptyExpression') { put(','); value(c.expression) } }
      else if (c.type === 'JSXSpreadChild') { put(',...'); value(c.expression) }
      else { put(','); element(c) }
    }
    put(')')
  }

  /** JSX drops line breaks and the indentation around them; what is left of each line is its own piece. */
  function text(c) {
    const lines = src.slice(c.start, c.end).split(/(\r\n|\n|\r)/), out = []
    let at = c.start
    lines.forEach((line, i) => {
      if (i % 2 === 0) {
        let s = 0, e = line.length
        if (i > 0) s = line.match(/^[ \t]*/)[0].length
        if (i < lines.length - 1) e = Math.max(s, line.match(/[ \t]*$/).index)
        if (e > s) out.push([at + s, at + e])
      }
      at += line.length
    })
    if (!out.length) return
    put(',(')
    out.forEach(([s, e], i) => { if (i) put('+" "+'); written(decode(src.slice(s, e)), s, e, 'text') })
    put(')')
  }

  put('"use strict";')
  let last = 0
  const names = d => d.id?.name || (d.declarations || []).map(x => x.id.name).filter(Boolean).pop()
  let found = null
  for (const s of ast.body) {
    copy(last, s.start); last = s.end
    let d = s
    if (s.type === 'ImportDeclaration') {
      if (s.source.value !== 'react') throw new SyntaxError(`Only imports from 'react' work in this experiment, not '${s.source.value}'.`)
      for (const i of s.specifiers) {
        const from = i.type === 'ImportSpecifier' && i.imported.name !== 'default' ? 'React.' + i.imported.name : 'React'
        if (i.local.name !== from) put(`const ${i.local.name}=${from};`)
      }
      continue
    }
    if (s.type === 'ExportNamedDeclaration') { if (s.source) throw new SyntaxError('Exporting from another file is not supported.'); if (!(d = s.declaration)) continue }
    if (s.type === 'ExportDefaultDeclaration') {
      d = s.declaration
      if (d.type === 'Identifier') { main = d.name; continue }
      if (d.id) main = d.id.name
      else { put('const __default='); value(d); put(';'); main = '__default'; continue }
    }
    if (/^[A-Z]/.test(names(d) || '')) found = names(d) === 'App' || found !== 'App' ? names(d) : found
    plain(d)
  }
  copy(last, src.length)
  main ||= found
  if (!main) throw new SyntaxError('No component to show. Add `export default` to one, or call it App.')
  put(`\n;__mount(__h(${main},{}));`)

  return {
    js, main,
    locate(start, end) {
      const e = exact.get(start)
      if (e) return e
      let hit = null
      for (const c of copied) { if (c.at > start) break; hit = c }
      return hit && end <= hit.at + hit.n ? { start: hit.s + start - hit.at, end: hit.s + end - hit.at } : null
    },
  }
}
