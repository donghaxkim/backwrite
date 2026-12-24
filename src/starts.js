// Where a count or a sum starts, when that is not simply `let n = 0; for (...) n++` (see `counter` in neutral.js):
//   const c = { ok: 0, late: 0 }; ... c[x]++      new Array(4).fill(0) ... counts[i]++       this.n = 0 ... this.n += 1
//   new Map([["a", 0]]) ... m.set(k, m.get(k) + 1)      { food: 0 } ... totals[k] += price     let sum = 0; list.forEach(x => sum += x)
//   let left = 0 ... left = todos.filter(...).length
// Such a 0 says "nothing yet". Shown as it is, nothing was counted, and a 1 written there would make every later answer one
// too high. What makes it one is the step: it has to be able to run again and again, in a loop, in what forEach and the like
// are given, or in a function that is called from there. `state.score += 10` in a click handler is no such thing: there the 0
// is where a game begins, and that is a choice. So is { tea: 0, milk: 3 }: a count starts everywhere from the same 0.
const FN = /Function(Declaration|Expression)$/, LOOP = /^(For|ForOf|ForIn|While|DoWhile)Statement$/, EACH = /^(forEach|map|flatMap|filter|some|every|find\w*|reduce(Right)?|from|sort)$/
const member = n => n?.type === 'MemberExpression'
const number = n => n.type === 'Literal' && /^(number|bigint)$/.test(typeof n.value)
const one = n => number(n) && Number(n.value) === 1, zero = n => number(n) && Number(n.value) === 0
/** The name that is nearest to a place: `counts` for `this.counts[i]`, nothing for `this`. */
const nameOf = n => n?.type === 'Identifier' ? n.name : n?.type === 'PrivateIdentifier' ? '#' + n.name : n?.type === 'Literal' ? String(n.value) : member(n) ? nameOf(n.computed ? n.object : n.property) : undefined
const method = n => n.type === 'CallExpression' && member(n.callee) && !n.callee.computed ? n.callee.property.name : undefined

/** Can this node run many times over? Gives the loops and callbacks around it. */
export const turns = path => path.filter((q, i) => LOOP.test(q.type) || FN.test(q.type) && EACH.test(method(path[i - 1] || q)) && path[i - 1].arguments.includes(q))

export function scanCounts(ast, children) {
  const steps = [], calls = new Map(), made = new Map(), path = [], has = (n, f) => f(n) || children(n).some(c => has(c, f))
  const same = (a, b) => a.type === b.type && (a.type === 'ThisExpression' || (member(a) ? a.computed === b.computed && same(a.object, b.object) && same(a.property, b.property) : a.type === 'Literal' ? a.value === b.value : a.name !== undefined && a.name === b.name))
  /** What a new value for `at` does: count, add up, multiply, or nothing of the kind. */
  const kind = (right, old) => right.type === 'BinaryExpression' && /^[-+]$/.test(right.operator) && has(right.left, old) ? one(right.right) ? 'count' : 'sum'
    : right.type === 'BinaryExpression' && right.operator === '+' && has(right.right, old) ? one(right.left) ? 'count' : 'sum'
    : right.type === 'BinaryExpression' && right.operator === '*' && (has(right.left, old) && !number(right.right) || has(right.right, old) && !number(right.left)) ? 'product' : null
  ;(function scan(n) {
    let at = null, how = null, whenever = false
    if (n.type === 'UpdateExpression') { at = n.argument; how = 'count' }
    else if (n.type === 'AssignmentExpression' && (n.left.type === 'Identifier' || member(n.left))) {
      at = n.left; const r = n.right
      if (/^[-+]=$/.test(n.operator)) how = one(r) ? 'count' : 'sum'
      else if (n.operator === '*=') how = number(r) ? null : 'product'
      else if (n.operator === '=') how = kind(r, x => same(x, at)) || (member(r) && !r.computed && /^(length|size)$/.test(r.property.name) || /^reduce(Right)?$/.test(method(r)) ? (whenever = true, 'count') : null)
    } else if (method(n) === 'set' && n.arguments.length === 2) { how = kind(n.arguments[1], x => method(x) === 'get' && same(x.callee.object, n.callee.object)); at = { type: 'MemberExpression', computed: true, object: n.callee.object, property: n.arguments[0] } }
    if (how) steps.push({ how, whenever, base: nameOf(member(at) ? at.object : at), key: member(at) ? at.computed && at.property.type !== 'Literal' ? null : nameOf(at.property) : undefined, turns: turns(path), fn: path.findLastIndex(q => FN.test(q.type)) >= 0 ? path.findLast(q => FN.test(q.type)) : null, home: path.slice() })
    if (n.type === 'CallExpression') { const name = nameOf(n.callee), all = turns(path); if (name && all.length) calls.set(name, [...(calls.get(name) || []), ...all]) }
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init) made.set(n.id.name, n.init)
    path.push(n); children(n).forEach(scan); path.pop()
  })(ast)
  // A step in `add(k)` runs again and again when `add` is called in a loop.
  for (const s of steps) if (s.fn) { const up = s.home[s.home.indexOf(s.fn) - 1], name = nameOf(s.fn.id || (/^(MethodDefinition|Property|PropertyDefinition)$/.test(up?.type) ? up.key : up?.type === 'VariableDeclarator' ? up.id : null)); if (name) s.turns = [...s.turns, ...(calls.get(name) || [])] }
  const inside = (a, b) => a.start >= b.start && a.end <= b.end
  const alike = n => children(n).every(c => number(c) ? zero(c) : c.type === 'UnaryExpression' ? false : /^(Object|Array)Expression$/.test(n.type) && FN.test(c.type) || alike(c))

  /** The step that this 0 (or the 1 of a product) is the start of: { why, name }, or null. */
  return (node, path) => {
    const v = Number(node.value); if (v !== 0 && v !== 1 || !number(node)) return null
    const keys = []; let i = path.length - 1, child = node, box = null
    for (; i >= 0; child = path[i--]) {
      const p = path[i]
      if (p.type === 'Property') { if (p.value !== child) return null; keys.push(p.computed ? null : nameOf(p.key)) }
      else if (/^(Object|Array)Expression$/.test(p.type)) box = p
      else if (p.type === 'NewExpression' && p.callee.name === 'Map' || method(p) === 'fill' && p.arguments[0] === child || method(p) === 'from' && p.arguments[1] === child || method(p) === 'map' && p.arguments[0] === child || FN.test(p.type) && p.body === child) { box ||= method(p) === 'fill' ? child : p }
      else if (p.type === 'CallExpression' && member(p.callee) && p.callee === path[i + 1]) continue
      else if (member(p) && p.object === child) continue
      else break
    }
    const q = path[i]; if (!q) return null
    let name
    if (q.type === 'VariableDeclarator' && q.init === child) name = nameOf(q.id)
    else if (q.type === 'AssignmentExpression' && q.operator === '=' && q.right === child) name = nameOf(q.left)
    else if (q.type === 'PropertyDefinition' && q.value === child) name = nameOf(q.key)
    else return null
    if (name === undefined || path.some(x => x.type === 'ForStatement' && x.init && inside(node, x.init))) return null
    // `this.n = 0` and `n = 0` in a class: `n` is a field of something.
    const field = q.type === 'PropertyDefinition' || member(q.left) && !q.left.computed
    const fits = s => {
      if (v === 1 !== (s.how === 'product') || !s.whenever && !s.turns.some(l => !inside(node, l))) return false
      if (s.key === undefined) return !box && !field && s.base === name
      if (s.key === null) return !!box && (s.base === name || keys.includes(s.base)) && alike(box)
      // `c.ok++`: this 0 is called `ok`, and not in an object of its own that `c` isn't.
      if (keys.length ? keys.find(k => k !== null) !== s.key : box || !field || name !== s.key) return false
      return !s.base || !keys.length || s.base === name || keys.includes(s.base) || !/^(Object|Array)Expression$/.test(made.get(s.base)?.type)
    }
    const s = steps.find(fits); if (!s) return null
    return { why: s.how === 'count' ? 'tally' : s.how, name: (s.key && keys.length === 1 ? name + '.' + s.key : name).replace(/^#/, 'this.#') }
  }
}

/** Names that hand their values on to each other in a loop, as in `const t = a + b; a = b; b = t`: neither was ever a number of its own. */
export function scanTurns(ast, children) {
  const out = new Set()
  const ids = n => n.type === 'Identifier' ? [n.name] : children(n).flatMap(ids)
  ;(function scan(n) {
    if (LOOP.test(n.type)) {
      const sets = [], temps = new Map()
      ;(function look(x) {
        if (x.type === 'VariableDeclarator' && x.id.type === 'Identifier' && x.init) temps.set(x.id.name, x.init)
        if (x.type === 'AssignmentExpression' && x.operator === '=' && x.left.type === 'Identifier') sets.push([x.left.name, x.right])
        if (!FN.test(x.type)) children(x).forEach(look)
      })(n.body)
      const names = new Set(sets.map(s => s[0])), from = new Map([...names].map(k => [k, new Set()]))
      for (const [k, right] of sets) { const seen = new Set(), go = r => { for (const i of ids(r)) { if (seen.has(i)) continue; seen.add(i); if (names.has(i)) from.get(k).add(i); if (temps.has(i)) go(temps.get(i)) } }; go(right) }
      const leads = (a, b, seen = new Set()) => [...from.get(a)].some(c => c === b || !seen.has(c) && (seen.add(c), leads(c, b, seen)))
      for (const [a, right] of sets) if (right.type === 'Identifier' && right.name !== a && names.has(right.name) && leads(right.name, a)) { out.add(a); out.add(right.name) }
    }
    children(n).forEach(scan)
  })(ast)
  return out
}
