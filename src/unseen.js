// Names whose trail nobody could ever see, and functions that can be called without looking.
//
// Most of the work of following a program goes into numbers that never reach an output: the `i` of a loop is compared, counted
// up and used as a place in a list, and all of those need its value only. When every use of a name is like that, the plain
// language can do the work. Nothing is guessed: a name that is used in any other way anywhere is followed as always.
//
// This is only about speed, so the runs that explain a refusal don't use it: they want to know about the checks as well.
const FN = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/, SUM = /^(\*\*|[-+*/%&|^]|<<|>>>?)$/, RANK = /^([!=]==?|[<>]=?)$/
/** These read nothing but the number they are given. */
const MATHS = new Set(['floor', 'ceil', 'round', 'trunc', 'abs', 'min', 'max', 'sqrt', 'sign', 'pow'])

/** Who is meant by each name. Null when that can't be known (`eval`, `with`). */
function resolve(ast, children) {
  const scopes = new Map(), bindings = new Set(), of = new Map(), uses = []
  let bad = false
  const scope = (node, fn, up) => { const s = { node, fn, up, names: new Map() }; scopes.set(node, s); return s }
  const declare = (s, name, decl, odd) => { let b = s.names.get(name); if (!b) { s.names.set(name, b = { name, decls: [], odd: false, uses: [] }); bindings.add(b) } b.decls.push(decl); if (odd) b.odd = true }
  /** Names made by a pattern: `simple` is the declarator when it makes just this one. */
  const pattern = (p, make) => {
    if (!p) return
    if (p.type === 'Identifier') make(p.name)
    else if (p.type === 'ObjectPattern') p.properties.forEach(q => pattern(q.type === 'RestElement' ? q.argument : q.value, make))
    else if (p.type === 'ArrayPattern') p.elements.forEach(q => pattern(q, make))
    else if (p.type === 'AssignmentPattern') pattern(p.left, make)
    else if (p.type === 'RestElement') pattern(p.argument, make)
  }
  const outer = s => { while (!s.fn) s = s.up; return s }
  ;(function walk(n, s, parent) {
    if (n.type === 'WithStatement' || n.type === 'Identifier' && n.name === 'eval') bad = true
    if (FN.test(n.type)) {
      if (n.type === 'FunctionDeclaration') { declare(s, n.id.name, { fn: n }, !s.fn); if (!s.fn) declare(outer(s), n.id.name, { fn: n }, true) }
      if (n.type === 'FunctionExpression' && n.id) { s = scope({ of: n }, false, s); declare(s, n.id.name, { fn: n }, true) }
      const inner = scope(n, true, s); if (n.type !== 'ArrowFunctionExpression') declare(inner, 'arguments', {}, true)
      n.params.forEach(p => pattern(p, name => declare(inner, name, {}, true)))
      n.params.forEach(p => walk(p, inner, n))
      // The body shares the scope of the parameters: a name made in both is left alone.
      if (n.body.type === 'BlockStatement') { scopes.set(n.body, inner); n.body.body.forEach(c => walk(c, inner, n.body)) } else walk(n.body, inner, n)
      return
    }
    if (/^Class/.test(n.type) && n.type !== 'ClassBody') { if (n.type === 'ClassDeclaration') declare(s, n.id.name, {}, true); if (n.id) { s = scope(n, false, s); declare(s, n.id.name, {}, true) } }
    if (n.type === 'BlockStatement' || n.type === 'SwitchStatement' || n.type === 'ForStatement' || n.type === 'ForInStatement' || n.type === 'ForOfStatement' || n.type === 'CatchClause') { s = scope(n, false, s); if (n.type === 'CatchClause') pattern(n.param, name => declare(s, name, {}, true)) }
    if (n.type === 'StaticBlock') s = scope(n, true, s)
    if (n.type === 'VariableDeclaration') {
      const to = n.kind === 'var' ? outer(s) : s, loop = /^For(In|Of)Statement$/.test(parent.type) && parent.left === n
      for (const d of n.declarations) pattern(d.id, name => declare(to, name, { d, constant: n.kind === 'const' }, d.id.type !== 'Identifier' || loop || !/^(var|let|const)$/.test(n.kind)))
    }
    children(n).forEach(c => walk(c, s, n))
  })(ast, scope(ast, true, null), null)
  if (bad) return null
  // Now that all names are known: who uses them, and where.
  const path = []
  ;(function walk(n, s) {
    if (scopes.has(n)) s = scopes.get(n)
    if (n.type === 'Identifier') {
      let q = s; while (q && !q.names.has(n.name)) q = q.up
      const b = q?.names.get(n.name) ?? null; of.set(n, b); if (b) { b.uses.push({ n, path: path.slice(-40), long: path.length > 40 }) }
      return
    }
    path.push(n)
    if (n.type === 'FunctionExpression' && n.id) { const f = n; for (const c of children(f)) { if (c !== f.id) walk(c, scopes.get(f)) } }
    else for (const c of children(n)) {
      if (c === n.key && !n.computed && /^(Property|PropertyDefinition|MethodDefinition)$/.test(n.type) && !n.shorthand) continue
      if (c === n.property && !n.computed || c === n.label && /^(Break|Continue|Labeled)Statement$/.test(n.type) || c === n.id && FN.test(n.type)) continue
      if (n.type === 'Property' && n.shorthand && c === n.key && n.key !== n.value) continue
      walk(c, s)
    }
    path.pop()
  })(ast, scopes.get(ast))
  return { bindings, of, global: name => ![...bindings].some(b => b.name === name) }
}

/** `plain`: identifiers that hold plain values, `number` those that are certainly numbers; `maths`: calls such as Math.abs(x); `straight`: calls of functions that are certainly the program's own. */
export function scanUnseen(ast, children) {
  const none = { plain: new Set(), number: new Set(), straight: new Set(), maths: new Set() }, r = resolve(ast, children); if (!r) return none
  const { bindings, of } = r, math = r.global('Math')
  const single = b => !b.odd && b.decls.every(x => x.d)
  // What flows into each name, and which names it flows on to.
  const info = new Map()
  const isMath = n => math && n.type === 'CallExpression' && !n.optional && n.callee.type === 'MemberExpression' && !n.callee.computed && n.callee.object.type === 'Identifier' && n.callee.object.name === 'Math' && MATHS.has(n.callee.property.name) && n.arguments.every(a => a.type !== 'SpreadElement')
  for (const b of bindings) if (single(b)) {
    const x = { from: [], to: new Set(), place: false }; let ok = true
    for (const { d } of b.decls) if (d.init) x.from.push(d.init)
    for (const { n, path, long } of b.uses) {
      let c = n, i = path.length - 1, up = path[i]
      if (long) { ok = false; break }
      if (up.type === 'VariableDeclarator' && up.id === n) continue
      if (up.type === 'AssignmentExpression' && up.left === n) { x.from.push(up); c = up; up = path[--i] }
      else if (up.type === 'UpdateExpression') { c = up; up = path[--i] }
      // Follow the value outwards until it is used up.
      for (;; c = up, up = path[--i]) {
        if (!up) { ok = false; break }
        const t = up.type
        if (t === 'ExpressionStatement') break
        if (t === 'BinaryExpression') { if (RANK.test(up.operator)) break; if (SUM.test(up.operator)) continue; ok = false; break }
        if (t === 'UnaryExpression') { if (/^(!|typeof|void)$/.test(up.operator)) break; if (/^[-+~]$/.test(up.operator)) continue; ok = false; break }
        if (t === 'MemberExpression' && up.computed && up.property === c) { x.place = true; break }
        if (/^(If|While|DoWhile)Statement$/.test(t) && up.test === c) break
        if (t === 'ForStatement') break
        if (t === 'ConditionalExpression') { if (up.test === c) break; continue }
        if (t === 'LogicalExpression') continue
        if (t === 'SequenceExpression') { if (up.expressions[up.expressions.length - 1] !== c) break; continue }
        if (isMath(up)) continue
        if (t === 'VariableDeclarator' && up.init === c && up.id.type === 'Identifier') { const y = of.get(up.id); if (y) x.to.add(y); else ok = false; break }
        if (t === 'AssignmentExpression' && up.right === c && up.left.type === 'Identifier') { const y = of.get(up.left); if (!y) { ok = false; break } if (y !== b) x.to.add(y); continue }
        ok = false; break
      }
      if (!ok) break
    }
    if (ok) info.set(b, x)
  }
  // Is this a number that nothing but numbers went into? A name of a day, picked by a date, has to keep its trail; so has a key.
  let numbers = new Set(info.keys())
  const number = n => {
    switch (n.type) {
      case 'Literal': return typeof n.value === 'number'
      case 'Identifier': return numbers.has(of.get(n))
      case 'BinaryExpression': return SUM.test(n.operator) && number(n.left) && number(n.right)
      case 'UnaryExpression': return /^[-+~]$/.test(n.operator) && number(n.argument)
      case 'UpdateExpression': return number(n.argument)
      case 'MemberExpression': return !n.computed && n.property.name === 'length'
      case 'ConditionalExpression': return number(n.consequent) && number(n.alternate)
      case 'AssignmentExpression': return n.left.type === 'Identifier' && (n.operator === '=' ? number(n.right) : SUM.test(n.operator.slice(0, -1)) && number(n.right) && number(n.left))
      case 'CallExpression': return isMath(n) && n.arguments.every(number)
    }
    return false
  }
  for (let more = true; more;) {
    more = false
    for (const b of numbers) if (!info.get(b).from.every(number)) { numbers.delete(b); more = true }
  }
  for (let more = true; more;) {
    more = false
    for (const [b, x] of info) if (x.place && !numbers.has(b) || [...x.to].some(y => !info.has(y) || x.place !== info.get(y).place && info.get(y).place && !numbers.has(b))) { info.delete(b); more = true }
  }
  const plain = new Set(), number2 = new Set(), straight = new Set(), maths = new Set()
  for (const b of info.keys()) { for (const { n } of b.uses) { plain.add(n); if (numbers.has(b)) number2.add(n) } }
  const mine = b => b && b.decls.length === 1 && (b.decls[0].fn ? !b.odd : !b.odd && b.decls[0].constant && b.decls[0].d.init && FN.test(b.decls[0].d.init.type)) && !b.uses.some(({ n, path }) => { const up = path[path.length - 1]; return up.type === 'UpdateExpression' || up.type === 'AssignmentExpression' && up.left === n || /Pattern$|^For(In|Of)Statement$/.test(up.type) || up.type === 'Property' && path[path.length - 2].type === 'ObjectPattern' })
  const known = new Map()
  for (const b of bindings) if (!b.odd && mine(b)) known.set(b, true)
  ;(function walk(n) { if (isMath(n)) maths.add(n); if (n.type === 'CallExpression' && !n.optional && n.callee.type === 'Identifier' && known.has(of.get(n.callee))) straight.add(n); children(n).forEach(walk) })(ast)
  return { plain, number: number2, straight, maths }
}
