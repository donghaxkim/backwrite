// Numbers that only make sense whole: how often a loop runs, a place in a list, how many times a text is repeated, what a
// remainder or a bit operation is taken of. 5 over 3 is 10, and 5.1237 over 3 comes out as 11, but nobody means that.
// So when one whole answer should become another, such a number is made a fraction only if a person picks that. When a
// fraction was asked for, or the answer was one already, a fraction may well be meant, and nothing here applies.
//   use   the code uses it, by name or by what a function does with its argument, where only whole numbers make sense
//   list  one of a list of whole numbers that are only added and multiplied, and that would become a long fraction. 5 to 5.5
//         is fine: that may be a price. So is anything behind a division or a root, as in an average
//   with  handed to a function along with a number that has to be whole, and it would become a long fraction
import { kids, plan } from './solve.js'

const FN = /Function(Declaration|Expression)$/, BITS = /^(%|&|\||\^|<<|>>>?)$/, member = n => n.type === 'MemberExpression'
const COUNTS = /^(repeat|charAt|charCodeAt|codePointAt|at|slice|splice|substring|substr|padStart|padEnd|toFixed|toPrecision)$/
/** Written whole as well: 12.0 says that there may be a fraction. */
const whole = n => n?.type === 'Literal' ? !/\./.test(n.raw) && (Number.isInteger(n.value) || typeof n.value === 'bigint') : n?.type === 'UnaryExpression' && /^[-+]$/.test(n.operator) && whole(n.argument)

/** Says of each number in the code whether it is used as a whole one. */
export function scanWhole(ast, children) {
  const fns = new Map(), params = f => f.params.map(p => p.type === 'AssignmentPattern' ? p.left.name : p.name)
  const each = (n, f) => { f(n); for (const c of children(n)) each(c, f) }
  each(ast, n => { if (n.type === 'FunctionDeclaration' && n.id) fns.set(n.id.name, n); if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init && FN.test(n.init.type)) fns.set(n.id.name, n.init) })
  // `x | 0` and `x >> 0` are ways to round, so there x may be anything.
  const rounds = n => /^(\||\^|>>>?|<<)$/.test(n.operator) && n.right.type === 'Literal' && n.right.value === 0
  const step = n => n?.type === 'UpdateExpression' || n?.type === 'AssignmentExpression' && /^([-+*]|<<|>>>?)=$/.test(n.operator) && whole(n.right) || n?.type === 'SequenceExpression' && n.expressions.some(step)
  /** The names that a sum is made of. A division or a call may take a fraction. */
  const parts = n => n.type === 'Identifier' ? [n.name] : n.type === 'BinaryExpression' && /^([-+*%&|^]|<<|>>>?)$/.test(n.operator) || n.type === 'UnaryExpression' && /^[-+]$/.test(n.operator) ? children(n).flatMap(parts) : []
  /** Every expression in here that has to be whole. */
  function* spots(scope) {
    const list = []; each(scope, n => list.push(n))
    for (const n of list) {
      if (n.type === 'ForStatement' && step(n.update) && n.test) { const t = []; each(n.test, c => { if (c.type === 'BinaryExpression' && /^[<>]=?$/.test(c.operator)) t.push(c.left, c.right) }); yield* t }
      else if (member(n) && n.computed) yield n.property
      else if ((n.type === 'BinaryExpression' && BITS.test(n.operator) || n.type === 'AssignmentExpression' && BITS.test(n.operator.slice(0, -1))) && !rounds(n)) { yield n.left; yield n.right }
      else if (/^(Call|New)Expression$/.test(n.type)) {
        if (/^(BigInt|Array)$/.test(n.callee.name) && n.arguments.length === 1) yield n.arguments[0]
        else if (member(n.callee) && !n.callee.computed && COUNTS.test(n.callee.property.name)) yield* n.arguments
      }
    }
  }
  const used = new Map() // function or program -> names in it that have to be whole
  for (const f of [ast, ...fns.values()]) used.set(f, new Set([...spots(f)].flatMap(parts)))
  const calls = new Map([ast, ...fns.values()].map(f => { const l = []; each(f, n => { if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && fns.has(n.callee.name)) l.push(n) }); return [f, l] }))
  // Handed on to a function that needs it whole.
  for (let more = true, left = 5; more && left--;) { more = false; for (const [f, l] of calls) for (const c of l) { const g = fns.get(c.callee.name), own = params(g); c.arguments.forEach((a, i) => { if (used.get(g).has(own[i])) for (const x of parts(a)) if (!used.get(f).has(x)) { used.get(f).add(x); more = true } }) } }
  const places = new Set(spots(ast))

  return (node, value, path) => {
    if (!whole(node)) return undefined
    let i = path.length - 1, child = node
    // A sum with it has to be whole as well.
    while (i >= 0 && !places.has(child) && path[i].type === 'BinaryExpression' && /^[-+*]$/.test(path[i].operator)) child = path[i--]
    const p = path[i]; if (!p) return undefined
    if (places.has(child)) return 'use'
    if (p.type === 'CallExpression' && p.callee.type === 'Identifier' && fns.has(p.callee.name)) { const g = fns.get(p.callee.name); const own = params(g); if (used.get(g).has(own[p.arguments.indexOf(child)])) return 'use'; return p.arguments.length > 1 && p.arguments.every(whole) && own.some(x => used.get(g).has(x)) ? 'with' : undefined }
    if (p.type === 'VariableDeclarator' && p.id.type === 'Identifier') { const f = path.findLast(q => used.has(q)) || ast; if (used.get(f).has(p.id.name)) return 'use' }
    if (p.type !== 'ArrayExpression') return undefined
    const up = path[i - 1], rows = up?.type === 'ArrayExpression' ? up.elements.filter(e => e?.type === 'ArrayExpression').flatMap(e => e.elements) : p.elements
    return rows.length > 2 && rows.every(whole) ? 'list' : undefined
  }
}

/** Is `root` made from this number by nothing but adding and multiplying? */
export function pure(root, leaf) {
  const p = plan(root, leaf), seen = new Set(), stack = [root]
  while (stack.length) { const n = stack.pop(); if (seen.has(n) || n === leaf || !p.isDep(n) || n.t === 'lit') continue; seen.add(n); if (n.t !== 'op' || !/^([-+*]|neg|max|min)$/.test(n.op)) return false; stack.push(...kids(n)) }
  return true
}

/** Does this number go into a remainder or a bit operation on its way to `root`? */
export function halved(root, leaf) {
  const seen = new Map(), is = n => n === leaf || n.t === 'lit' && leaf.t === 'lit' && n.id === leaf.id, stack = [[root, 0]]
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i] = top, below = kids(n)
    if (seen.has(n) || is(n)) { if (!seen.has(n)) seen.set(n, 1); stack.pop(); continue }
    if (i < below.length) { top[1]++; if (!seen.has(below[i])) stack.push([below[i], 0]); continue }
    const from = below.filter(k => seen.get(k)); stack.pop()
    seen.set(n, !from.length ? 0 : from.some(k => seen.get(k) === 2) || n.t === 'op' && (BITS.test(n.op) || /^(clz32|imul)$/.test(n.op)) && !(n.args.length === 2 && /^[|^<>]/.test(n.op) && n.args[1].v === 0) && from.some(k => Number.isInteger(k.v)) ? 2 : 1)
  }
  return seen.get(root) === 2
}
