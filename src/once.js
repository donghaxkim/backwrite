// `x++` is a count when it runs again and again. Written outside every loop, for a name of its own function, it runs at most
// once in the life of that name: `let x = 1; x++` is 1 + 1, and the first 1 is as good a number to change as any other.
const FN = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/, LOOP = /^(For|ForOf|ForIn|While|DoWhile)Statement$/
const simple = n => n?.type === 'Identifier'

/** The names that a pattern makes. */
const names = n => !n ? [] : n.type === 'Identifier' ? [n.name] : n.type === 'ObjectPattern' ? n.properties.flatMap(p => names(p.value || p)) : n.type === 'ArrayPattern' ? n.elements.flatMap(names) : n.type === 'AssignmentPattern' ? names(n.left) : n.type === 'RestElement' ? names(n.argument) : []

/** Every `x++`, `x += 1` and `x = x + 1` that can't run twice for the same x. */
export function scanOnce(ast, children) {
  const found = new Set(), frames = []
  const lets = list => list.flatMap(s => s.type === 'VariableDeclaration' && s.kind !== 'var' ? s.declarations.flatMap(d => names(d.id)) : s.type === 'ClassDeclaration' || s.type === 'FunctionDeclaration' ? names(s.id) : [])
  const vars = n => (n.type === 'VariableDeclaration' && n.kind === 'var' ? n.declarations.flatMap(d => names(d.id)) : []).concat(children(n).filter(c => !FN.test(c.type) && c.type !== 'ClassBody').flatMap(vars))
  const inside = (kind, list, go) => { frames.push({ kind, names: new Set(list) }); go(); frames.pop() }
  const single = name => { for (let i = frames.length - 1; i >= 0; i--) { const f = frames[i]; if (f.names.has(name) || !i) return true; if (f.kind) return false } return false }
  function walk(n) {
    const target = n.type === 'UpdateExpression' ? n.argument : n.type === 'AssignmentExpression' ? n.left : null
    if (simple(target) && single(target.name)) found.add(n)
    const all = list => list.filter(Boolean).forEach(walk)
    if (FN.test(n.type)) return inside('function', [...n.params.flatMap(names), ...vars(n.body)], () => all([...n.params, n.body]))
    if (n.type === 'ForStatement') return inside(null, n.init?.type === 'VariableDeclaration' ? lets([n.init]) : [], () => { all([n.init]); inside('loop', [], () => all([n.test, n.update, n.body])) })
    if (n.type === 'ForOfStatement' || n.type === 'ForInStatement') { all([n.right]); return inside('loop', n.left.type === 'VariableDeclaration' ? lets([n.left]) : [], () => all([n.left, n.body])) }
    if (LOOP.test(n.type)) return inside('loop', [], () => all([n.test, n.body]))
    if (n.type === 'BlockStatement' || n.type === 'SwitchStatement') return inside(null, lets(n.body || n.cases.flatMap(c => c.consequent)), () => all(children(n)))
    all(children(n))
  }
  frames.push({ kind: 'function', names: new Set() }); walk(ast)
  return found
}
