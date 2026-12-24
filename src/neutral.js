// Numbers that stand for "nothing yet", "none" or "the rest builds on this". They are right where they are written, whatever
// the program is about, so a person who edits a result hardly ever means them. Each can still be picked (see honest.js):
//   other    the 0 of `paid ? total / n : 0`, used when there is nothing to work out
//            also the 0 of `if (found === null) return 0`, and the 1 of `if (n === 1) return 1`, in a function that otherwise
//            works its answer out
//   floor    the 0 of `Math.max(0, left)` and the 1 of `Math.min(1, part)`
//   counter  the 0 or 1 of a name that a loop outside it steps by one: `let row = 1; while (...) { ...; row++ }`
//   tally    the 0 of `{ ok: 0, late: 0 }`, a list, a Map, a field or a name that is counted in later (see starts.js)
//   sum      the same for `totals[k] += price`, and `product` for the 1 of `f *= x`
//   fold     the 0 or 1 given to a function that hands it on as the start of a reduce: `foldr(f, [0, m], list)`
//   bottom   the 0 or 1 that a function gives back where it stops calling itself, and the same in a list it fills in
//   start    the 0 or 1 of names that a loop makes anew from their own old values: `let [a, b] = [0, 1]; while (...) [a, b] = [b, a + b]`,
//            also `const t = a + b; a = b; b = t`, and the [0, 1] of a list that goes on from its own last entries,
//            and `let most = 0; for (...) most = Math.max(most, x)`
//   spot     the 0 that a field of an object starts from, or goes back to, when the code moves it and reads a list at that place
//   entry    one number out of a long table that the code only looks things up in
// Three notes are not kinds of their own: `exponent`, `back` for a number that a function simply gives back, and `state` for a
// 0 or 1 that a function or loop hands out again and again, such as the 1 of `if (n === 3) next[y][x] = 1`. That may be an answer
// like any other, or part of a method. Which of the two is seen from what else changes with it (`method` in core.js).
import { scanCounts, scanTurns } from './starts.js'

const FN = /Function(Declaration|Expression)$/, LOOP = /^(For|ForOf|ForIn|While|DoWhile)Statement$/
const member = n => n.type === 'MemberExpression'
const called = (n, on, names) => n.type === 'CallExpression' && member(n.callee) && !n.callee.computed && names.test(n.callee.property.name) && (!on || n.callee.object.name === on)
const number = n => n.type === 'Literal' && /^(number|bigint)$/.test(typeof n.value) || n.type === 'UnaryExpression' && n.argument.type === 'Literal'
const inside = (a, b) => a.start >= b.start && a.end <= b.end
const MANY = 20
/** The function that a name is given: `n => ...`, or the one handed back by `(() => { const seen = []; return n => ... })()`. */
const made = n => FN.test(n.type) ? n : n.type === 'CallExpression' && FN.test(n.callee.type) && n.callee.body.type === 'BlockStatement' ? n.callee.body.body.flatMap(s => s.type === 'ReturnStatement' && s.argument && FN.test(s.argument.type) ? [s.argument] : [])[0] : undefined

export function scanNeutral(ast, children) {
  const counts = scanCounts(ast, children)
  const fns = new Map(), steps = [], spots = new Map(), moved = new Set(), turned = scanTurns(ast, children), inits = new Map(), uses = new Map(), sets = [], pushed = new Set(), path = []
  const has = (n, f) => f(n) || children(n).some(c => has(c, f)), one = n => number(n) && Number(n.value) === 1
  ;(function scan(n) {
    const p = path[path.length - 1], home = () => path.findLast(q => FN.test(q.type)) || ast
    if (n.type === 'FunctionDeclaration' && n.id) fns.set(n.id.name, n)
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init) { inits.set(n.id.name, inits.has(n.id.name) ? null : n.init); const f = made(n.init); if (f) fns.set(n.id.name, f) }
    const is = x => x.type === 'Identifier' && x.name
    const step = n.type === 'UpdateExpression' ? is(n.argument) : n.type !== 'AssignmentExpression' ? false : /^[-+]=$/.test(n.operator) && one(n.right) ? is(n.left)
      : n.operator === '=' && is(n.left) && n.right.type === 'BinaryExpression' && /^[-+]$/.test(n.right.operator) && (one(n.right.right) && is(n.right.left) === is(n.left) || n.right.operator === '+' && one(n.right.left) && is(n.right.right) === is(n.left)) && is(n.left)
    if (step) steps.push({ name: step, loops: path.filter(q => LOOP.test(q.type)) })
    // `this.at += 1` somewhere and `list[this.at]` somewhere else.
    const field = x => member(x) && !x.computed && x.property.type === 'Identifier' ? x.property.name : undefined
    if (n.type === 'UpdateExpression' && field(n.argument)) moved.add(n.argument.property.name)
    if (n.type === 'AssignmentExpression' && field(n.left) && (n.operator !== '=' || !number(n.right))) moved.add(n.left.property.name)
    if (member(n) && n.computed) has(n.property, x => { if (field(x) && !spots.has(field(x))) spots.set(field(x), n); return x.type === 'CallExpression' })
    if (n.type === 'AssignmentExpression' && n.operator === '=' && is(n.left) && called(n.right, 'Math', /^(max|min)$/) && n.right.arguments.some(a => is(a) === is(n.left)) && path.some(q => LOOP.test(q.type) || FN.test(q.type))) turned.add(is(n.left))
    if (n.type === 'AssignmentExpression' && n.operator === '=' && n.left.type === 'ArrayPattern' && path.some(q => LOOP.test(q.type))) { const all = n.left.elements.map(e => e && is(e)); for (const x of all) if (x && has(n.right, y => y.type === 'Identifier' && all.includes(y.name))) turned.add(x) }
    if (n.type === 'AssignmentExpression' && member(n.left) && n.left.computed && n.left.object.type === 'Identifier') sets.push({ name: n.left.object.name, right: n.right, fn: home() })
    if (called(n, null, /^push$/) && n.arguments[0]?.type === 'BinaryExpression' && has(n.arguments[0], x => member(x) && x.computed && x.object.name === n.callee.object.name)) pushed.add(n.callee.object.name)
    if (n.type === 'Identifier' && p && !(p.type === 'VariableDeclarator' && p.id === n) && !(member(p) && !p.computed && p.property === n) && !(p.type === 'Property' && !p.computed && p.key === n && !p.shorthand)) {
      // Read by a place that the code works out, asked for its size or its names: nothing here shows the table itself.
      const only = p.type === 'MemberExpression' && p.object === n && (p.computed ? p.property.type !== 'Literal' && !(path[path.length - 2]?.type === 'AssignmentExpression' && path[path.length - 2].left === p) : p.property.name === 'length') || called(p, 'Object', /^(keys|hasOwn)$/) || p.type === 'BinaryExpression' && p.operator === 'in'
      uses.set(n.name, (uses.get(n.name) ?? true) && only)
    }
    path.push(n); children(n).forEach(scan); path.pop()
  })(ast)

  const again = new Set([...fns].filter(([name, f]) => has(f.body, x => x.type === 'CallExpression' && x.callee.type === 'Identifier' && x.callee.name === name)).map(([, f]) => f))
  /** `f[i] = f[i - 1] + f[i - 2]` and `f.push(f[n - 1] + f[n - 2])`. */
  const goesOn = name => sets.some(s => s.name === name && s.right.type === 'BinaryExpression' && has(s.right, x => member(x) && x.computed && x.object.name === name)) || pushed.has(name)
  const nameOf = f => [...fns].find(([, g]) => g === f)?.[0]
  /** Is this worked out from what the function gives back for a smaller case, perhaps with names in between? */
  const deeper = (n, name, left = 4) => has(n, x => x.type === 'Identifier' && (x.name === name || left > 0 && inits.get(x.name) && !FN.test(inits.get(x.name).type) && deeper(inits.get(x.name), name, left - 1)))
  const memo = new Map()
  for (const { name, right, fn } of sets) for (const f of again) if ((f === fn || inside(fn, f)) && deeper(right, nameOf(f))) memo.set(name, nameOf(f))

  /** Does this function work its answer out, apart from this one `return`? */
  const answers = (f, but) => { let any = false; (function look(n) { if (n.type === 'ReturnStatement') { if (n !== but && n.argument && !(n.argument.type === 'Literal') && !number(n.argument) && !(n.argument.type === 'Identifier' && /^(undefined|NaN|Infinity)$/.test(n.argument.name))) any = true } else if (!FN.test(n.type)) children(n).forEach(look) })(f.body); return any }
  // Which argument of which function starts a reduce. `f => start => list => ...` takes one at each call.
  const folds = new Map()
  for (const [name, f] of fns) for (let g = f, depth = 0; g && FN.test(g.type); depth++) {
    const names = g.params.map(p => p.name)
    has(f.body, x => { if (called(x, null, /^reduce(Right)?$/) && x.arguments[1]?.type === 'Identifier' && names.includes(x.arguments[1].name)) folds.set(name + '/' + depth + '/' + names.indexOf(x.arguments[1].name), true); return false })
    const b = g.body; g = b.type !== 'BlockStatement' ? b : b.body.length === 1 && b.body[0].type === 'ReturnStatement' ? b.body[0].argument : null
  }

  /** The check in front of `return 0`. A 1 is only a special case beside a check on one number, such as `n === 1`. */
  const guard = (path, q, fn, v) => {
    const i = path.indexOf(q), at = path[i - 1]?.type === 'BlockStatement' && path[i - 1].body.length === 1 ? i - 1 : i, up = path[at - 1]
    if (!fn || up?.type !== 'IfStatement' || path.indexOf(fn) > at || !answers(fn, q)) return null
    if (v === 1 && !(up.test.type === 'BinaryExpression' && /^(===?|<=?)$/.test(up.test.operator) && (number(up.test.right) || number(up.test.left)) && [up.test.left, up.test.right].some(x => x.type === 'Identifier'))) return null
    return { test: up.test, when: up.consequent === path[at] }
  }

  return (node, value, path, named) => {
    const out = {}, p = path[path.length - 1], v = Number(value); if (!p) return out
    if ((p.type === 'BinaryExpression' && p.operator === '**' || p.type === 'AssignmentExpression' && p.operator === '**=') && p.right === node || called(p, 'Math', /^pow$/) && p.arguments[1] === node) out.exponent = true
    // Through `[1]`, `{ n: 1 }` and `x ? 1 : 2` up to the place that takes the value.
    let i = path.length - 1, child = node
    while (i >= 0 && (/^(Array|Object)Expression$|^Property$/.test(path[i].type) || path[i].type === 'ConditionalExpression' && path[i].test !== child)) child = path[i--]
    const q = path[i] || p, fn = path.findLast(q => FN.test(q.type))
    if (q.type === 'ReturnStatement' || q.type === 'ArrowFunctionExpression' && q.body === child) out.back = true

    if (q.type === 'VariableDeclarator' && child !== node && child.type !== 'ConditionalExpression' && q.id.type === 'Identifier') {
      const all = child.type === 'ArrayExpression' ? child.elements : child.type === 'ObjectExpression' ? child.properties.map(x => x.value) : []
      if (all.length >= MANY && all.every(x => x && number(x)) && uses.get(q.id.name)) out.soft = { why: 'entry', name: q.id.name, many: all.length }
    }
    if (v !== 0 && v !== 1) return out
    const often = path.some(x => LOOP.test(x.type) || FN.test(x.type))
    if (often && (out.back || q.type === 'AssignmentExpression' && q.operator === '=' && (q.left.type === 'Identifier' || member(q.left) && q.left.computed) || called(q, null, /^push$/))) out.state = true
    const soft = (why, at, more) => { out.soft = { why, at: at && [at.start, at.end], ...more } }
    if (out.back && again.has(fn) && (q !== fn || child.type === 'ConditionalExpression') && path.slice(path.indexOf(fn)).some(x => /^(If|Switch)Statement$|^ConditionalExpression$/.test(x.type))) soft('bottom', null, { name: nameOf(fn) })
    else if (q.type === 'VariableDeclarator' && memo.has(q.id.name) && child !== node) soft('memo', null, { name: memo.get(q.id.name) })
    else if (v === 0 && p.type === 'ConditionalExpression' && p.test !== node && !number(p.consequent === node ? p.alternate : p.consequent)) soft('other', p.test, { when: p.consequent === node })
    else if (q.type === 'ReturnStatement' && child === node && guard(path, q, fn, v)) { const { test, when } = guard(path, q, fn, v); soft('other', test, { when }) }
    else if (called(p, 'Math', /^(max|min)$/) && p.arguments.includes(node) && (v === 0 || p.callee.property.name === 'min') && p.arguments.some(a => a !== node && named(a))) soft('floor', p, { least: p.callee.property.name === 'max' })
    else if (q.type === 'CallExpression' && q.callee !== child) {
      let f = q.callee, depth = 0; while (f.type === 'CallExpression') { f = f.callee; depth++ }
      if (f.type === 'Identifier' && folds.has(f.name + '/' + depth + '/' + q.arguments.indexOf(child))) soft('fold', null, { name: f.name })
    }
    else if (q.type === 'VariableDeclarator' && q.id.type === 'ArrayPattern' && p === q.init && p.type === 'ArrayExpression' && turned.has(q.id.elements[p.elements.indexOf(node)]?.name)) soft('start', null, { name: q.id.elements[p.elements.indexOf(node)].name })
    else if (q.type === 'VariableDeclarator' && child === node && turned.has(q.id.name)) soft('start', null, { name: q.id.name })
    else if (v === 0 && child === node && q.type === 'AssignmentExpression' && q.operator === '=' && member(q.left) && !q.left.computed && moved.has(q.left.property.name) && spots.has(q.left.property.name)) soft('spot', spots.get(q.left.property.name).object, { name: q.left.property.name })
    else if (child === node && (q.type === 'VariableDeclarator' && q.id.type === 'Identifier' || q.type === 'AssignmentExpression' && q.operator === '=' && q.left.type === 'Identifier')) {
      const name = (q.id || q.left).name, scope = fn || ast
      if (!path.some(x => x.type === 'ForStatement' && x.init && inside(node, x.init)) && steps.some(s => s.name === name && s.loops.some(l => inside(l, scope) && !inside(node, l)))) soft('counter', null, { name })
    }
    if (!out.soft && q.type === 'VariableDeclarator' && q.id.type === 'Identifier' && child === p && p.type === 'ArrayExpression' && p.elements.length < 4 && p.elements.every(x => x && number(x)) && goesOn(q.id.name)) soft('start', null, { name: q.id.name })
    if (!out.soft) { const s = counts(node, path); if (s) soft(s.why, null, { name: s.name }) }
    return out
  }
}
