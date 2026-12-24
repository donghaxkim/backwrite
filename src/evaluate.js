// Sums written as text and worked out while the program runs: eval("2 + 2"), new Function("a", "b", "return a + b").
//
// The browser always does the real work. If the text is nothing but arithmetic (numbers, names of the function's own
// arguments, operators, Math), it is then worked out a second time over the traced text, so that each number in it leads
// to where it was written. Anything else in the text, and nothing is traced: this never runs a piece of the program twice.
import { parse } from 'acorn'
import { exec } from './regex.js'
import { N, OPS, K, parseNode, slice, u } from './runtime.js'

const read = src => { try { return parse(src, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true }).body } catch { return [] } }
const known = new Map()
/** The one sum in this text, or null. */
function sum(src, inside) {
  const key = inside + src; let e = known.get(key)
  if (e === undefined) {
    const body = src.length > 5000 ? [] : read(src).filter(s => !(inside && s.directive) && s.type !== 'EmptyStatement')
    e = body.length !== 1 ? null : inside ? body[0].type === 'ReturnStatement' && body[0].argument : body[0].type === 'ExpressionStatement' && body[0].expression
    if (known.size > 500) known.clear()
    known.set(key, e ||= null)
  }
  return e
}

export function createSums(c) {
  const made = new WeakMap()
  /** `text` is the traced text, `names` what the function was given. Gives `v` back, with a trail if there is one. */
  function again(v, text, names, inside) {
    if (typeof v !== 'number' && typeof v !== 'string' || RegExp.prototype.exec !== exec) return v
    const e = sum(u(text), inside); if (!e) return v
    const go = n => {
      switch (n.type) {
        case 'Literal': {
          if (typeof n.value === 'number') { const r = text instanceof N ? parseNode(slice(text, n.start, n.end), Number) : n.value; return Object.is(u(r), n.value) ? r : K(n.value) }
          if (typeof n.value === 'string') return text instanceof N && n.raw.slice(1, -1) === n.value ? slice(text, n.start + 1, n.end - 1) : n.value
          if (typeof n.value === 'boolean') return n.value
          break
        }
        case 'Identifier': if (names.has(n.name)) { const x = names.get(n.name); if (x === null || !/^(object|function)$/.test(typeof u(x))) return x } break
        case 'UnaryExpression': if (/^[-+~]$/.test(n.operator)) return c.rt.U(n.operator, go(n.argument)); if (n.operator === '!') return !u(go(n.argument)); break
        case 'BinaryExpression': if (!/^in/.test(n.operator)) return c.rt.B(n.operator, go(n.left), go(n.right)); break
        case 'LogicalExpression': { const l = go(n.left), x = u(l); return (n.operator === '&&' ? x : n.operator === '||' ? !x : x == null) ? go(n.right) : l }
        case 'ConditionalExpression': return u(go(n.test)) ? go(n.consequent) : go(n.alternate)
        case 'MemberExpression': if (ofMath(n) && typeof Math[n.property.name] === 'number') return Math[n.property.name]; break
        case 'CallExpression': if (ofMath(n.callee) && (OPS[n.callee.property.name] || n.callee.property.name === 'pow')) return c.rt.callm(Math, n.callee.property.name, n.arguments.map(go)); break
      }
      throw 0
    }
    const ofMath = n => n.type === 'MemberExpression' && !n.computed && n.object.type === 'Identifier' && n.object.name === 'Math' && !names.has('Math')
    try { const r = go(e); return r instanceof N && Object.is(r.v, v) ? r : v } catch { return v }
  }
  return {
    evaluated: (v, text) => again(v, text, new Map(), false),
    /** `f` was made from these texts: the names of its arguments, and what it does. */
    keep(f, a) { if (a.every(x => typeof u(x) === 'string')) made.set(f, { names: a.slice(0, -1).map(u).join(',').split(',').map(s => s.trim()), text: a.length ? a[a.length - 1] : '' }); return f },
    made: f => made.has(f),
    called(f, v, a) { const m = made.get(f); return again(v, m.text, new Map(m.names.map((k, i) => [k, a[i]])), true) },
  }
}
