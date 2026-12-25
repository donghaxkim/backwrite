// <button onclick="add(3)">: code written in the HTML can only see global names. In a page of its own a script's functions
// are global, but here the program runs inside a function, so such a button would only say that `add` is not defined.
// While the program is on the page, the names that its HTML uses are lent to the window, and given back afterwards.
import { parse } from 'acorn'
import { u } from './runtime.js'
import { rawText, standFor } from './functext.js'

const HANDLER = /\bon[a-z]{3,}\b/
const names = p => p.type === 'Identifier' ? [p.name] : p.type === 'ObjectPattern' ? p.properties.flatMap(q => names(q.value || q.argument)) : p.type === 'ArrayPattern' ? p.elements.filter(Boolean).flatMap(names) : p.type === 'AssignmentPattern' ? names(p.left) : p.type === 'RestElement' ? names(p.argument) : []

/**
 * Code that hands over what the program declares at its top level, for the names that inline handlers could mean:
 * those that stand in the page's HTML or in a text of the program. '' when there are none.
 */
export function lend(ast, texts, call) {
  if (!texts.some(t => HANDLER.test(t))) return ''
  const said = new Set(texts.flatMap(t => String(t).match(/[\w$]+/g) || [])), out = []
  for (const s of ast.body) {
    const list = s.type === 'FunctionDeclaration' ? [s.id.name] : s.type === 'ClassDeclaration' ? [s.id.name] : s.type === 'VariableDeclaration' ? s.declarations.flatMap(d => names(d.id)) : []
    for (const k of list) if (said.has(k)) out.push(`${k}:[${s.type === 'FunctionDeclaration'},()=>${k}${s.kind === 'const' ? '' : `,__v=>{${k}=__v}`}]`)
  }
  return out.length ? `${call}({${out.join(',')}});` : ''
}

/** Puts the names on the window. Returns what takes them off again. */
export function borrow(G, given) {
  const back = []
  for (const [k, [isFunction, get, set]] of Object.entries(given)) {
    // A function may take the place of one the window has, such as `close`, as it does on a real page. A value may not.
    const was = Object.getOwnPropertyDescriptor(G, k)
    if (was && (!isFunction || !was.configurable)) continue
    // Such a function is called by the page itself, which wants plain answers.
    const plain = new WeakMap(), out = v => { if (typeof v !== 'function' || /^class\b/.test(rawText(v))) return u(v); if (!plain.has(v)) plain.set(v, standFor(function () { 'use strict'; return u(Reflect.apply(v, this, arguments)) }, v)); return plain.get(v) }
    // `const app = ...; window.app = app`: a constant is no property of the window, so there may be one of the same name beside it.
    let beside = null
    try { Object.defineProperty(G, k, { configurable: true, enumerable: false, get: () => beside ? beside.v : out(get()), set: v => { if (set) set(v); else beside = { v } } }) } catch { continue }
    back.push(() => { if (was) Object.defineProperty(G, k, was); else delete G[k] })
  }
  return () => { while (back.length) back.pop()() }
}

/** The untouched program as a function that runs it with its names lent. */
export function alone(source, page, G) {
  const ast = parse(source, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowHashBang: true }), texts = [page]
  ;(function walk(n) { if (n.type === 'Literal' && typeof n.value === 'string') texts.push(n.value); if (n.type === 'TemplateElement') texts.push(n.value.raw); for (const k in n) for (const c of [n[k]].flat()) if (c && typeof c.type === 'string') walk(c) })(ast)
  const f = new Function('__lend', (ast.body.some(s => s.directive === 'use strict') ? '"use strict";' : '') + lend(ast, texts, '__lend') + source.replace(/^#!/, '//'))
  return () => { let back = null; f(given => { back = borrow(G, given) }); return back }
}
