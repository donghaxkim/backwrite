// Which names in a file mean something from the file's own top level, and which are other things with the same name.
const FN = /^(FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/
const skip = new Set(['type', 'start', 'end', 'loc', 'range', 'raw', 'regex'])
export const kids = n => { const out = []; for (const k in n) if (!skip.has(k)) for (const c of Array.isArray(n[k]) ? n[k] : [n[k]]) if (c && typeof c.type === 'string') out.push(c); return out }

/** The names that a pattern makes. */
export const names = n => !n ? [] : n.type === 'Identifier' ? [n.name] : n.type === 'ObjectPattern' ? n.properties.flatMap(p => names(p.value || p)) : n.type === 'ArrayPattern' ? n.elements.flatMap(names) : n.type === 'AssignmentPattern' ? names(n.left) : n.type === 'RestElement' ? names(n.argument) : []
/** `let`, `const`, classes and functions right in this list of statements. */
export const lets = list => list.flatMap(s => s.type === 'VariableDeclaration' && s.kind !== 'var' ? s.declarations.flatMap(d => names(d.id)) : s.type === 'ClassDeclaration' || s.type === 'FunctionDeclaration' ? names(s.id) : s.extra ? [s.name] : [])
/** `var`s, however deep, but not those of functions inside. */
export const vars = n => (n.type === 'VariableDeclaration' && n.kind === 'var' ? n.declarations.flatMap(d => names(d.id)) : []).concat(kids(n).filter(c => !FN.test(c.type) && c.type !== 'ClassBody').flatMap(vars))

/**
 * Calls `found(node, { parent, write, deep })` for every use of a name that no function or block inside the file has made its own.
 * `deep`: inside a function, so it may happen later. Returns whether the file has a direct eval, which could use any name.
 */
export function uses(root, found) {
  let evals = false
  const scopes = []
  const own = name => scopes.some(s => s.has(name))
  const within = (list, go) => { scopes.push(new Set(list)); go(); scopes.pop() }
  const use = (n, parent, deep, write) => { if (!own(n.name)) found(n, { parent, write: !!write, deep }) }
  /** What stands to the left of `=`, or where a parameter or a new name stands. */
  function target(n, deep, makes) {
    if (!n) return
    switch (n.type) {
      case 'Identifier': if (!makes) use(n, null, deep, true); return
      case 'ObjectPattern': for (const p of n.properties) if (p.type === 'RestElement') target(p.argument, deep, makes); else { if (p.computed) walk(p.key, deep, p); target(p.value, deep, makes) } return
      case 'ArrayPattern': for (const e of n.elements) target(e, deep, makes); return
      case 'AssignmentPattern': target(n.left, deep, makes); return walk(n.right, deep, n)
      case 'RestElement': return target(n.argument, deep, makes)
      default: return walk(n, deep, null)
    }
  }
  const all = (list, deep, parent) => { for (const c of list) if (c) walk(c, deep, parent) }
  function func(n) {
    within([...(n.type === 'FunctionExpression' && n.id ? [n.id.name] : []), ...n.params.flatMap(names), ...(n.type === 'ArrowFunctionExpression' ? [] : ['arguments'])], () => {
      for (const p of n.params) target(p, true, true)
      if (n.body.type !== 'BlockStatement') return walk(n.body, true, n)
      within([...vars(n.body), ...lets(n.body.body)], () => all(n.body.body, true, n.body))
    })
  }
  function walk(n, deep, parent) {
    if (FN.test(n.type)) return func(n)
    if (n.extra) return within(n.own, () => all(kids(n), deep, n)) // an enum or a namespace
    switch (n.type) {
      case 'Identifier': return use(n, parent, deep)
      case 'JSXIdentifier': return
      case 'JSXElement': {
        let t = n.openingElement.name; const member = t.type === 'JSXMemberExpression'; while (t.type === 'JSXMemberExpression') t = t.object
        if (t.type === 'JSXIdentifier' && (member || !/^[a-z]|-/.test(t.name))) use(t, n, deep)
        for (const a of n.openingElement.attributes) { if (a.type === 'JSXSpreadAttribute') walk(a.argument, deep, a); else if (a.value) walk(a.value, deep, a) }
        return all(n.children, deep, n)
      }
      case 'MemberExpression': walk(n.object, deep, n); if (n.computed) walk(n.property, deep, n); return
      case 'Property': if (n.computed) walk(n.key, deep, n); return walk(n.value, deep, n)
      case 'MethodDefinition': if (n.computed) walk(n.key, deep, n); return walk(n.value, deep, n)
      case 'PropertyDefinition': if (n.computed) walk(n.key, deep, n); if (n.value) walk(n.value, true, n); return
      case 'StaticBlock': return within([...n.body.flatMap(vars), ...lets(n.body)], () => all(n.body, deep, n))
      case 'ClassDeclaration': case 'ClassExpression': return within(n.id ? [n.id.name] : [], () => { if (n.superClass) walk(n.superClass, deep, n); all(n.body.body, deep, n) })
      case 'VariableDeclarator': target(n.id, deep, true); if (n.init) walk(n.init, deep, n); return
      case 'AssignmentExpression': target(n.left, deep); return walk(n.right, deep, n)
      case 'UpdateExpression': return target(n.argument, deep)
      case 'BlockStatement': return within(lets(n.body), () => all(n.body, deep, n))
      case 'SwitchStatement': walk(n.discriminant, deep, n); return within(lets(n.cases.flatMap(c => c.consequent)), () => all(n.cases, deep, n))
      case 'ForStatement': return within(n.init?.type === 'VariableDeclaration' ? lets([n.init]) : [], () => all([n.init, n.test, n.update, n.body], deep, n))
      case 'ForOfStatement': case 'ForInStatement': return within(n.left.type === 'VariableDeclaration' ? lets([n.left]) : [], () => { if (n.left.type === 'VariableDeclaration') target(n.left.declarations[0].id, deep, true); else target(n.left, deep); walk(n.right, deep, n); walk(n.body, deep, n) })
      case 'CatchClause': return within(names(n.param), () => { target(n.param, deep, true); walk(n.body, deep, n) })
      case 'LabeledStatement': return walk(n.body, deep, n)
      case 'BreakStatement': case 'ContinueStatement': case 'MetaProperty': return
      case 'CallExpression': if (n.callee.type === 'Identifier' && n.callee.name === 'eval' && !own('eval')) evals = true; break
      case 'ExportNamedDeclaration': case 'ExportAllDeclaration': case 'ImportDeclaration': return
      case 'ExportDefaultDeclaration': return walk(n.declaration, deep, n)
    }
    all(kids(n), deep, n)
  }
  all(root.body, false, root)
  return evals
}
