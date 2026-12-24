// Counts in other clothes. `n++` has no number to change, so a count kept that way was always refused. `n = n + 1`,
// `n += 1`, `c[k] = (c[k] ?? 0) + 1`, `c.set(k, (c.get(k) || 0) + 1)` and `reduce(a => a + 1, 0)` count too, but there the 1
// is written down, and a made-up `+ 1.5` or a start of 1 "explains" any total. What makes a 1 a tally mark is where it goes:
// it is added to the old value of the very thing being made. That is read off the code here:
//   step   added to its own old value, or by a function to what it gives back for the rest (`1 + len(rest)`), or the 1 that
//          a tally is first set to (`else c[k] = 1`)
//   once   the same, where it can't happen twice (see once.js). Then it is a plain sum, but its 1 is still only changed when
//          someone picks it: `if (a) n += 1; if (b) n += 1` counts too
//   given  the same, by the callback of a reduce
//   when   the 1 or 0 of `ok ? 1 : 0`. It is a tally mark only once it is added to something
//   plus   any other `x + 1`. It is a tally mark only if one trail went through that same 1 twice, or adds several in a row
// A step with another size (`score += 5`) or with a name (`const step = 1`) was chosen by someone, and stays open to change.
const FN = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/
const size = n => n.type === 'UnaryExpression' && n.operator === '-' ? size(n.argument) : n.type === 'Literal' && /^(number|bigint)$/.test(typeof n.value) ? Number(n.value) : NaN
const member = n => n.type === 'MemberExpression'
const calls = (n, name) => n.type === 'CallExpression' && member(n.callee) && !n.callee.computed && name.test(n.callee.property.name)

const EACH = /^(map|flatMap|from|fromAsync|forEach|filter|sort|toSorted|some|every|find\w*|then|replace(All)?)$/

/** Which 1s in this program count something: literal node -> { sort, start, end }, the place to show for it. */
export function scanTallies(ast, src, children, once = new Set()) {
  const found = new Map(), stepped = new Set(), text = n => src.slice(n.start, n.end), path = []
  const within = (n, f) => f(n) || children(n).some(c => within(c, f)), has = (n, t) => some(n, x => (x.type === 'Identifier' || member(x)) && text(x) === t), got = (n, set) => some(n, x => calls(x, /^get$/) && text(x.callee.object) === text(set.callee.object))
  const put = (n, sort, at, more) => { if (!found.has(n)) found.set(n, { sort: sort === 'step' && once.has(at) ? 'once' : sort, start: at.start, end: at.end, ...more }) }
  // `const n = c.get(k) ?? 0; c.set(k, n + 1)` and `const next = n + 1; n = next` are the same with a name in between.
  const made = new Map(), kept = []
  within(ast, n => {
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init) made.set(n.id.name, made.has(n.id.name) ? null : n.init)
    if (n.type === 'AssignmentExpression' && n.operator === '=' && n.right.type === 'Identifier') kept.push([n.right.name, old => has(old, text(n.left)), text(n.left)])
    if (calls(n, /^set$/) && n.arguments[1]?.type === 'Identifier') kept.push([n.arguments[1].name, old => got(old, n), text(n.callee)])
  })
  const some = (n, f) => within(n, f) || within(n, x => x.type === 'Identifier' && made.get(x.name) && within(made.get(x.name), f))
  /** `old` is what a 1 is added to. Where does the result go, and did `old` come from there? */
  function owner(old) {
    for (let i = path.length - 1; i >= 0; i--) {
      const p = path[i], up = path[i - 1]
      if (p.type === 'AssignmentExpression' && p.operator === '=' && has(old, text(p.left))) { stepped.add(text(p.left)); return ['step', p] }
      if (p.type === 'Property' && some(old, x => member(x) && (p.computed ? x.computed && text(x.property) === text(p.key) : !x.computed && x.property.name === p.key.name))) return ['step', p]
      if (calls(p, /^set$/) && got(old, p)) { stepped.add(text(p.callee)); return ['step', p] }
      if (p.type === 'VariableDeclarator') { const k = kept.find(([name, goes]) => name === p.id.name && goes(old)); if (k) { stepped.add(k[2]); return ['step', p] } }
      if (!FN.test(p.type)) continue
      const first = p.params[0], call = up && calls(up, /^reduce(Right)?$/) && up.arguments[0] === p
      if (call && first && some(old, x => x.type === 'Identifier' && some(first, y => y.type === 'Identifier' && y.name === x.name))) return ['given', up]
      // setCount(c => c + 1), but not list.map(x => x + 1): that is a new value for each, not one more.
      if (i === path.length - 2 && p.body === path[i + 1] && up?.type === 'CallExpression' && up.arguments.includes(p) && !calls(up, EACH) && first?.type === 'Identifier' && old.type === 'Identifier' && old.name === first.name) return ['step', up]
      const name = (p.id || (up?.type === 'VariableDeclarator' ? up.id : /^(Property|MethodDefinition|PropertyDefinition)$/.test(up?.type) ? up.key : null))?.name
      if (name && some(old, x => x.type === 'Identifier' && x.name === name)) return ['step', path[path.length - 1]]
    }
  }
  const later = []
  ;(function walk(n) {
    const p = path[path.length - 1], v = Math.abs(size(n))
    if (p && v === 1) {
      if (p.type === 'AssignmentExpression' && /^[-+]=$/.test(p.operator)) { stepped.add(text(p.left)); put(n, 'step', p) }
      else if (p.type === 'BinaryExpression' && (p.operator === '+' || p.operator === '-' && p.right === n)) { const o = owner(p.left === n ? p.right : p.left); put(n, ...(o || ['plus', p])) }
      else if (p.type === 'ArrowFunctionExpression' && p.body === n) put(n, 'when', p)
      // reduce((sum, kid) => sum + count(kid), 1) inside count: one for itself.
      else if (calls(p, /^reduce(Right)?$/) && p.arguments[1] === n) { const o = owner(p.arguments[0]); if (o) put(n, 'step', p) }
      else later.push([n, path.slice()])
    }
    if (p?.type === 'ConditionalExpression' && n !== p.test && v <= 1 && [p.consequent, p.alternate].every(b => Math.abs(size(b)) <= 1)) put(n, 'when', p.test, { is: size(p.consequent) !== 0 })
    if (n.type === 'UpdateExpression') stepped.add(text(n.argument))
    if (v >= 0) return
    path.push(n); children(n).forEach(walk); path.pop()
  })(ast)
  // `else c[k] = 1`, `c.set(k, 1)` and `c[k] ? c[k] + 1 : 1`: the first of the same tally.
  for (const [n, up] of later) {
    let i = up.length - 1; while (up[i].type === 'ConditionalExpression') i--
    const p = up[i], marks = i < up.length - 1 && some(p, x => /^(step|given)$/.test(found.get(x)?.sort))
    if (marks || p.type === 'AssignmentExpression' && p.operator === '=' && member(p.left) && p.left.computed && stepped.has(text(p.left)) || calls(p, /^set$/) && stepped.has(text(p.callee))) put(n, 'step', p, { first: true })
  }
  return found
}

/** Is this piece of a trail one more on a count? `any`: also one that is counted only once. */
export function tallied(n, any) {
  if (n.t === 'lit') return /^(step|given)$/.test(n.tally?.sort) || !!any && n.tally?.sort === 'once'
  if (n.t !== 'op' || n.op !== '+' && n.op !== '-') return false
  return n.by !== undefined || n.args.some(a => a.tally && (any || a.tally.sort !== 'once') && (a.tally.sort !== 'plus' || again(n, a)))
}
/** Was this same 1 already added on the way here, or another one with nothing but adding in between? */
function again(n, one) {
  const stack = n.args.filter(a => a !== one).map(a => [a, true])
  for (let left = 40; stack.length && left--;) {
    const [x, sum] = stack.pop()
    if (x === one || sum && x.tally) return true
    if (x.t === 'op') for (const a of x.args) stack.push([a, sum && (x.op === '+' || x.op === '-')])
  }
  return false
}
/** Is this the 0 that a count or a sum starts from? What was added to it is the real source, also when nothing is lost. */
export function empty(root, leaf, begins, kids) {
  return leaf?.v === 0 && within(root, kids, n => n.t === 'op' && (n.op === '+' && begins || tallied(n)) && n.args.some(a => a.t === 'lit' && a.id === leaf.id))
}

/** "10 - attempts": what a count is taken from was chosen by someone, even though it stands inside a formula. */
export function countedFrom(root, leaf, kids) {
  if (!Number.isInteger(leaf?.v) || Math.abs(leaf.v) <= 1) return false
  return within(root, kids, n => n.t === 'op' && n.op === '-' && n.args.length === 2 && n.args[0].t === 'lit' && n.args[0].id === leaf.id && tallied(n.args[1]))
}
function within(root, kids, f) {
  const seen = new Set(), stack = [root]
  while (stack.length) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (f(n)) return true; stack.push(...kids(n)) }
  return false
}
