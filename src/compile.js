// Turns ordinary JavaScript into the same JavaScript with every operation
// routed through a small runtime. Text is spliced, so lines stay where they were.
import { parse, Parser } from 'acorn'
import { scanStarts } from './faking.js'
import { scanTallies } from './tally.js'
import { scanPlaces } from './honest.js'
import { scanWhole } from './wholly.js'
import { scanOnce } from './once.js'
import { scanUnseen } from './unseen.js'
import { lend } from './inline.js'
import { home, noteFor } from './functext.js'

export const MARK = '/*backwrite*/'
/** The same in strict code, where `this` stays a bare number or text. */
export const STRICT = MARK + '/*strict*/'
/** What the generated code calls the runtime: a name that the program itself doesn't use anywhere. */
const nameFor = src => { let t = '__t'; while (src.includes(t)) t += '_'; return t }
/** Reads a text given to a direct eval. Where it stands decides whether super, new.target and #names are allowed, and that
 *  is left to the engine: all of them are written out again as they are. */
class Inner extends Parser {
  get allowNewDotTarget() { return true }
  get allowDirectSuper() { return true }
}
const FN = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'])
const SKIP = new Set(['type', 'start', 'end', 'loc', 'range', 'raw', 'regex', 'bigint', 'value_'])

const COMPARES = /^([!=]==?|[<>]=?|in|instanceof)$/
/** Does this check already note its own answer (a comparison, or built from them)? */
const checks = n => n.type === 'BinaryExpression' && COMPARES.test(n.operator) || n.type === 'LogicalExpression' || n.type === 'UnaryExpression' && n.operator === '!'

function children(node) {
  const out = []
  for (const k in node) {
    if (SKIP.has(k)) continue
    const v = node[k]
    if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === 'string') out.push(c) }
    else if (v && typeof v.type === 'string') out.push(v)
  }
  return out
}
const isNum = n => n.type === 'Literal' && (typeof n.value === 'number' || typeof n.value === 'bigint')
const isStr = n => n.type === 'Literal' && typeof n.value === 'string'
const isNeg = n => n.type === 'UnaryExpression' && n.operator === '-' && isNum(n.argument)

const wholeOf = (n, src) => [n.start + (n.static ? /^static(\s|\/\*[^]*?\*\/|\/\/.*)*/.exec(src.slice(n.start, n.end))[0].length : 0), n.end]

/** Find every editable literal, with a role (how likely a person means it) and a label. */
function annotate(ast, src, once) {
  // What a function's text is when that is more than the function itself: `get x() { }`, or a whole class for its body.
  const whole = new Map(), method = n => n.type === 'MethodDefinition' || n.type === 'Property' && (n.method || n.kind !== 'init')
  const lits = [], byNode = new Map(), reassigned = new Set(), names = []
  ;(function scan(n) {
    if (n.type === 'AssignmentExpression' && n.left.type === 'Identifier') reassigned.add(n.left.name)
    if (n.type === 'UpdateExpression' && n.argument.type === 'Identifier') reassigned.add(n.argument.name)
    children(n).forEach(scan)
  })(ast)

  const path = [], says = scanStarts(ast, src, children), tallies = scanTallies(ast, src, children, once), places = scanPlaces(ast, children), wholly = scanWhole(ast, children)
  function describe(node) {
    let role = null, label = '', begins = false, turns = false, bare = false, nil = false
    let child = node
    for (let i = path.length - 1; i >= 0; i--) {
      const p = path[i], s = says(p, child === node, child)
      nil ||= !!s.nil && (child === node || begins); begins ||= !!s.begins; turns ||= !!s.turns; bare ||= !!s.bare
      if (p.type === 'ArrayExpression') { role ??= 'data'; label = `[${p.elements.indexOf(child)}]` + label }
      else if (p.type === 'ObjectExpression') { /* key was added by Property */ }
      else if (p.type === 'Property' || p.type === 'PropertyDefinition') {
        // One record on its own is a set of named settings; records inside a list are data.
        role ??= path.some(q => q.type === 'ArrayExpression') || path.filter(q => q.type === 'ObjectExpression').length > 1 ? 'data' : 'setting'
        const k = p.key.name ?? p.key.value
        label = '.' + k + label
      }
      else if (p.type === 'VariableDeclarator') {
        // Where a counting loop starts is never what a person means.
        const loop = path.find(q => q.type === 'ForStatement' && q.init?.type === 'VariableDeclaration' && q.init.declarations.includes(p))
        if (loop) role = 'loop'
        role ??= p.id.type === 'Identifier' && reassigned.has(p.id.name) ? 'seed' : 'named'
        label = (p.id.name || '') + label
        break
      }
      else if (p.type === 'AssignmentPattern') { role ??= 'named'; label = (p.left.name || '') + label; break }
      else if (p.type === 'AssignmentExpression' && p.right === child) { role ??= 'named'; label = src.slice(p.left.start, p.left.end) + label; break }
      else if (p.type === 'CallExpression' || p.type === 'NewExpression') { role ??= 'arg'; if (label) label = src.slice(p.callee.start, Math.min(p.callee.end, p.callee.start + 24)) + '(…)' + label; break }
      else if (/^JSX/.test(p.type)) { role ??= 'arg'; if (p.type === 'JSXAttribute') label = '.' + p.name.name + label; else break }
      else { role ??= 'formula'; if (label) break; else break }
      child = p
    }
    return { role: role || 'formula', label: label.replace(/^\./, ''), begins, turns, bare, nil }
  }
  function add(node, kind, value, start, end) {
    const d = describe(node), parent = path[path.length - 1]
    const lit = { id: lits.length, kind, value, start, end, raw: src.slice(start, end), ...d, ...places(node, value, path), tally: tallies.get(node), whole: kind === 'num' ? wholly(node, value, path) : undefined, ...(node.also), tight: !!parent && (parent.type === 'BinaryExpression' || parent.type === 'UnaryExpression' || parent.type === 'MemberExpression') }
    lits.push(lit); byNode.set(node, lit)
  }
  ;(function walk(n, parent) {
    if (n.directive) return
    if (method(n)) whole.set(n.value, wholeOf(n, src))
    if (n.type === 'ClassBody') whole.set(n, [parent.start, parent.end])
    if (isNeg(n)) return add(n, 'num', -n.argument.value, n.start, n.end)
    if (isNum(n)) return add(n, 'num', n.value, n.start, n.end)
    if (isStr(n)) return add(n, 'str', n.value, n.start, n.end)
    if (n.type === 'TemplateElement') return add(n, 'tpl', n.value.cooked, n.start, n.end)
    path.push(n)
    for (const c of children(n)) {
      // Names written in { } can be read back as text. `__proto__: x` is not a name.
      if (n.type === 'Property' && parent.type === 'ObjectExpression' && c === n.key && !n.computed && (n.shorthand || n.method || (c.name ?? c.value) !== '__proto__')) names.push([c, { kind: 'key', value: String(c.name ?? c.value), start: c.start, end: c.end, raw: src.slice(c.start, c.end), short: n.shorthand, ...c.also, ...describe(c) }])
      if ((n.type === 'Property' || n.type === 'PropertyDefinition' || n.type === 'MethodDefinition') && c === n.key && !n.computed) continue
      if (n.type === 'Property' && n.shorthand && c === n.key) continue
      walk(c, n)
    }
    path.pop()
  })(ast, null)
  // Last, so that every other literal keeps its number.
  const nameIds = new Map(names.map(([node, l]) => [node, lits.push({ id: lits.length, ...l }) - 1]))
  return { lits, byNode, nameIds, whole }
}

/** What `annotate` found in several files, as one. */
function merge(all) {
  const lits = [], byNode = new Map(), nameIds = new Map(), whole = new Map()
  for (const a of all) {
    const n = lits.length
    for (const l of a.lits) { l.id += n; lits.push(l) }
    for (const [k, v] of a.byNode) byNode.set(k, v)
    for (const [k, v] of a.nameIds) nameIds.set(k, v + n)
    for (const [k, v] of a.whole) whole.set(k, v)
  }
  return { lits, byNode, nameIds, whole }
}

/** The same for a text that is not in the source: nothing in it can be edited. */
function unwritten(ast, src) {
  const whole = new Map()
  ;(function walk(n, parent) {
    if (n.type === 'MethodDefinition' || n.type === 'Property' && (n.method || n.kind !== 'init')) whole.set(n.value, wholeOf(n, src))
    if (n.type === 'ClassBody') whole.set(n, [parent.start, parent.end])
    for (const c of children(n)) walk(c, n)
  })(ast, null)
  return { lits: [], byNode: new Map(), nameIds: new Map(), whole }
}

/** `explain` adds the places of checks, counts and so on; see explain.js. Without it nothing extra is written.
 *  `page` is the HTML the program runs in, when that may use the program's names; see inline.js.
 *  `given`: the program stands in several places of the text; see page.js. */
export function compile(src, explain = false, page = null, given) { return make(src, explain, page, null, null, given) }

/**
 * The text of a direct eval, made into code that runs in the same place: `eval(T.code())` stays a direct eval, so scope, `this`,
 * leaking `var`s and the value of the last statement are the language's own work. Throws when the text can't be read.
 * `at`: { name: what the runtime is called there, strict, parent, from: the first free number for a temp, sites: the list to
 * add to, call: the site of the eval, tells: note where values are lost }.
 * Its numbers and texts are not in the source, so they are plain constants (evaluate.js can lead simple sums back).
 */
export const compileInner = (src, at) => make(src, false, null, at)

/**
 * Many files at once; see project.js. `unit`: { src, ast: its body holds one tree for each file, name: what the runtime is
 * called, hook(n, api): the code for things that a plain script doesn't have, or undefined, emit(api): all of the code,
 * lib: nothing in here can be edited, and `from`, `sites`, `marks`: where the numbering goes on }.
 */
export const compileUnit = (unit, explain) => make(unit.src, explain, null, null, unit)

function make(src, explain, page, inner, unit, given) {
  const T = inner ? inner.name : unit ? unit.name : nameFor(src), alien = inner || unit?.lib
  let ast
  try {
    ast = unit ? unit.ast : given ? given.ast : inner ? new Inner({ ecmaVersion: 'latest', sourceType: 'script', strict: inner.strict, allowSuperOutsideMethod: true, checkPrivateFields: false, allowHashBang: true }, src).parse() : parse(src, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowHashBang: true })
  } catch (e) {
    if (/'import' and 'export'/.test(e.message)) e.message = 'import and export are not supported yet. Paste a plain script.'
    throw e
  }
  const once = unit ? new Set(ast.body.flatMap(m => [...scanOnce(m, children)])) : scanOnce(ast, children)
  const { lits, byNode, nameIds, whole } = alien ? unwritten(ast, src) : unit ? merge(ast.body.map(m => annotate(m, src, once))) : annotate(ast, src, once), here = home(src)
  // Names that need no trail, and calls that need no look; see unseen.js.
  const unseen = explain || alien || unit ? { plain: new Set(), number: new Set(), straight: new Set(), maths: new Set() } : scanUnseen(ast, children)
  /** Goes right before the last } of a function or class; see functext.js. */
  const note = n => noteFor(here, ...(whole.get(n) || [n.start, n.end]))
  // Most programs never read names back, and then nothing has to be remembered about each object.
  const named = unit?.named || /\b(?:keys|entries|ownKeys|getOwnPropertyNames|in)\b/.test(src)
  const sites = inner ? inner.sites : unit ? [...unit.sites] : [], marks = unit ? [...unit.marks] : [], doc = unit?.lib ? { doc: src } : null
  // `strict`: is this code strict? `parent`: where the class being written keeps its parent. `gives`: is this a toString or valueOf, and what are its answers wrapped in?
  const own = ast.body.some(s => s.directive === 'use strict')
  // Functions that can't be called with `new`: methods, getters and setters.
  const plainMethods = new Set(); let maker = false
  let temps = [], tempN = inner ? inner.from : unit ? unit.from : 0, strict = own || !!inner?.strict, parent = inner?.parent ?? null, gives = null, special = null
  const temp = () => { const t = T + ++tempN; temps.push(t); return t }
  // Inside an eval the place in the source is that of the eval; `text` is where it really stands.
  const spots = n => ({ start: n.start, end: n.end, ...(n.type === 'CallExpression' && { of: [n.callee.start, n.callee.end], ...(n.callee.object && { on: [n.callee.object.start, n.callee.object.end] }), ...(n.arguments[0] && { arg: [n.arguments[0].start, n.arguments[0].end] }) }) })
  const site = n => { sites.push(inner ? { ...inner.call, strict, text: { src, ...spots(n) } } : { ...spots(n), strict, ...(doc && { ...doc, text: { src, ...spots(n) } }) }); return sites.length - 1 }
  // Does the value of a statement matter here? Only in an eval, and not inside its functions.
  let valued = !!inner
  const mark = (n, extra) => explain ? ',' + (marks.push({ start: n.start, end: n.end, ...extra, ...doc }) - 1) : ''
  /** Where a sum stands, for xray.js. */
  const sum = n => explain ? ',void 0' + mark(n) : ''
  const member = n => mark(n, { of: [n.object.start, n.object.end] })
  const decl = list => list.length ? `let ${list.join(',')};` : ''

  function splice(node, reps, from = node.start, to = node.end) {
    reps.sort((a, b) => a[0] - b[0] || a[1] - b[1])
    let out = '', at = from
    for (const [s, e, text] of reps) {
      out += src.slice(at, s)
      // Minified code: "return-5" must not become "return__t".
      if (/[\w$]$/.test(out) && /^[\w$]/.test(text) && !/[\w$]/.test(src[s] || '')) out += ' '
      out += text; at = e
    }
    return out + src.slice(at, to)
  }
  const rep = (n, text) => [n.start, n.end, text]
  const generic = (n, list = children(n)) => splice(n, list.map(c => rep(c, gen(c))))

  function pattern(n) {
    switch (n.type) {
      case 'AssignmentPattern': return splice(n, [rep(n.left, pattern(n.left)), rep(n.right, gen(n.right))])
      case 'ObjectPattern': return splice(n, n.properties.map(p => rep(p, pattern(p))))
      case 'Property': {
        if (n.shorthand) return pattern(n.value)
        const r = [rep(n.value, pattern(n.value))]
        if (n.computed) r.push(rep(n.key, `${T}.u(${gen(n.key)})`))
        return splice(n, r)
      }
      case 'ArrayPattern': return splice(n, n.elements.filter(Boolean).map(p => rep(p, pattern(p))))
      case 'RestElement': return splice(n, [rep(n.argument, pattern(n.argument))])
      case 'MemberExpression': return splice(n, [rep(n.object, gen(n.object)), ...(n.computed ? [rep(n.property, `${T}.u(${gen(n.property)})`)] : [])])
      default: return src.slice(n.start, n.end)
    }
  }

  /** Can this be called with `new`, and could it then give back a number or text? The language drops that and gives the new
   *  object, but it would take a traced value for one. */
  const makes = n => n.type !== 'ArrowFunctionExpression' && !n.generator && !n.async && !plainMethods.has(n)
  const OBJECTS = /^(Object|Array|Function|ArrowFunction|Class|New)Expression$|^ThisExpression$/
  function fn(n) {
    const outer = temps, was = [strict, gives, valued], before = maker
    maker = makes(n)
    valued = false
    strict ||= n.body.type === 'BlockStatement' && n.body.body.some(s => s.directive === 'use strict')
    gives = n.generator || n.async ? null : special; special = null
    const mine = gives, own = strict ? STRICT : MARK; gives = null
    const params = n.params.map(p => rep(p, pattern(p)))
    temps = []; gives = mine
    let text
    if (n.body.type === 'BlockStatement') {
      const dirs = n.body.body.filter(s => s.directive)
      const cut = dirs.length ? dirs[dirs.length - 1].end : n.body.start + 1
      const stmts = n.body.body.filter(s => !s.directive).map(s => rep(s, gen(s)))
      const head = [cut, cut, (dirs.length ? ';' : own) + (gives && gives !== 'plain' ? `const ${T}g=${T}.asked();` : '') + decl(temps)]
      const first = dirs.length ? [[n.body.start + 1, n.body.start + 1, own]] : []
      text = splice(n, [...params, ...first, head, ...stmts, [n.body.end - 1, n.body.end - 1, note(n)]])
    } else {
      const from = n.params.length ? n.params[n.params.length - 1].end : n.start
      const arrow = src.slice(from, n.body.start).lastIndexOf('=>') + from + 2
      const body = gen(n.body)
      const inner = (gives ? `${T}.give(${gives === 'plain' ? 0 : T + '.asked()'},` : '') + splice(n, [rep(n.body, body)], arrow, n.end) + (gives ? ')' : '')
      text = splice(n, [...params, [arrow, n.end, `{${own}${decl(temps)}return (${inner});${note(n)}}`]])
    }
    temps = outer; [strict, gives, valued] = was; maker = before
    return text
  }

  const key = m => m.computed ? unit?.lib && m.property.type === 'Literal' ? src.slice(m.property.start, m.property.end) : gen(m.property) : JSON.stringify(m.property.name)
  const native = m => m.object.type === 'Super' || m.property.type === 'PrivateIdentifier'
  /** Could working out these do anything that others notice? */
  const quiet = n => /^(Identifier|Literal|ThisExpression|TemplateElement|FunctionExpression|ArrowFunctionExpression|MetaProperty)$/.test(n.type) || !/^(Call|New|Assignment|Update|Yield|Await|TaggedTemplate|Import|Class)Expression$|^SpreadElement$/.test(n.type) && children(n).every(quiet)
  /** o.k(...): what is called is looked up before its arguments are worked out. That only matters when those do something. */
  function method(o, k, n) {
    if (n.arguments.every(quiet) || n.callee.object.type === 'Identifier' && /^(Math|console|JSON|Object|Number|Array|String|Promise)$/.test(n.callee.object.name)) return `${T}.callm(${o},${k},${args(n.arguments)},${site(n)})`
    const [a, b, c] = [temp(), temp(), temp()]
    return `(${a}=${o},${b}=${k},${c}=${T}.look(${a},${b}),${T}.callm(${a},${b},${args(n.arguments)},${site(n)},${c}))`
  }
  const args = list => '[' + list.map(gen).join(',') + ']'
  const test = n => explain ? `${T}.t(${gen(n)}${checks(n) ? '' : mark(n)})` : sure(n)

  // A comparison keeps no trail, so what goes into it needs none either: the language itself does the sum, on plain values.
  const SUM = /^(\*\*|[-+*/%&|^]|<<|>>>?)$/, RANK = /^([!=]==?|[<>]=?)$/
  const bare = n => {
    if (unseen.plain.has(n)) return ` ${n.name}`
    if (n.type === 'AssignmentExpression' && unseen.plain.has(n.left) || n.type === 'UpdateExpression' && unseen.plain.has(n.argument)) return gen(n)
    if (n.type === 'Literal' && (typeof n.value === 'number' || typeof n.value === 'string')) return ` ${src.slice(n.start, n.end)}`
    if (n.type === 'BinaryExpression' && (SUM.test(n.operator) || RANK.test(n.operator))) return `(${bare(n.left)}${n.operator} ${bare(n.right)})`
    if (n.type === 'UnaryExpression' && /^[-+~]$/.test(n.operator)) return `(${n.operator} ${bare(n.argument)})`
    if (n.type === 'UnaryExpression' && /^(typeof|!)$/.test(n.operator)) return gen(n)
    // Places keep their numbers, also where nothing is noted: an output is known by its number, with and without labels.
    if (unseen.maths.has(n)) { const text = ` ${src.slice(n.callee.start, n.callee.end)}(${n.arguments.map(bare).join()})`; site(n); return text }
    return `${T}.u(${gen(n)})`
  }
  /** One step instead of two; see F in runtime.js. */
  const fuses = (o, r) => !explain && (o === '+' || o === '-') && r.type === 'BinaryExpression' && r.operator === '*' && !known(r.left) && !known(r.right) && !byNode.has(r)
  /** `true` in a sum is a 1 that is written in the code, not the answer to some check. */
  const known = n => n.type === 'Literal' && (typeof n.value === 'boolean' || n.raw === 'null')
  /** Only whether it holds matters here. */
  const sure = n => n.type === 'LogicalExpression' && n.operator !== '??' ? `(${sure(n.left)}${n.operator}${sure(n.right)})`
    : n.type === 'UnaryExpression' && n.operator === '!' ? `(!${sure(n.argument)})`
    : n.type === 'BinaryExpression' && (SUM.test(n.operator) || RANK.test(n.operator)) ? bare(n) : `${T}.t(${gen(n)})`
  /** A sum inside [ ]: a place in a list needs no trail either, and whether it is a list is known only when it runs. */
  let twice = false
  const within = (n, re) => re.test(n.type) || children(n).some(c => within(c, re))
  /** Made of nothing but numbers without a trail and numbers in the code. */
  const counted = n => n.type === 'Identifier' ? unseen.number.has(n) : n.type === 'BinaryExpression' ? SUM.test(n.operator) && counted(n.left) && counted(n.right) : n.type === 'Literal' && typeof n.value === 'number'
  function spot(m) {
    const p = m.property, o = gen(m.object)
    if (m.computed && p.type === 'BinaryExpression' && counted(p)) return [o, bare(p)]
    if (explain || twice || !m.computed || p.type !== 'BinaryExpression' || !SUM.test(p.operator) || p.end - p.start > 60 || within(p, /^(Call|New|TaggedTemplate|Class|Function|ArrowFunction)Expression$/)) return [o, key(m)]
    twice = true
    try { const t = temp(); return [`(${t}=${o})`, `(${T}.list(${t})?${bare(p)}:${gen(p)})`] } finally { twice = false }
  }

  // `eval(x)` sees the names around it, but only when it is the real one, which is known when it runs. Then it stays what it is.
  const direct = n => n.callee.type === 'Identifier' && n.callee.name === 'eval' && !n.optional
  function evaluate(n) {
    const a = args(n.arguments), s = site(n); Object.assign(sites[s], { parent, spread: n.arguments.length === 1 && n.arguments[0].type === 'SpreadElement' })
    return `(${T}.ask(eval,${a},${s})?${T}.did(${T}.now(),eval(${T}.code())):${T}.other())`
  }

  function chain(n) {
    const conds = []
    const guard = (text, ref) => { const t = temp(); conds.push([t, text, ref]); return t }
    const walk = n => {
      if (n.type === 'MemberExpression') {
        let o = walk(n.object)
        if (n.optional) o = guard(o)
        if (n.property.type === 'PrivateIdentifier') return `${o}.#${n.property.name}`
        return `${T}.get(${o},${key(n)}${member(n)})`
      }
      if (n.type === 'CallExpression') {
        const c = n.callee
        if (direct(n)) return evaluate(n)
        if (c.type === 'MemberExpression' && !native(c)) {
          let o = walk(c.object)
          if (c.optional) o = guard(o)
          if (n.optional) { const r = guard(`${T}.ref(${o},${key(c)})`, true); return `${T}.callref(${r},${args(n.arguments)},${site(n)})` }
          return method(o, key(c), n)
        }
        let f = walk(c)
        if (n.optional) f = guard(f)
        return `${T}.call(${f},${args(n.arguments)},${site(n)})`
      }
      return gen(n)
    }
    const body = walk(n)
    return conds.reduceRight((acc, [t, text, ref]) => `((${t}=${text})${ref ? '.v' : ''}==null?undefined:${acc})`, body)
  }

  // A declaration has no value, so that `eval("for (...) x")` still gives that of x.
  const tick = () => valued ? `const ${T}z=${T}.tick();` : `${T}.tick();`
  function loop(n, reps) {
    reps.push(rep(n.body, `{${tick()}${gen(n.body)}}`))
    return splice(n, reps)
  }
  const semi = text => /;\s*$/.test(text) ? text : text + ';'

  // Which check decided that a true or false in the code is the one that ran.
  const branch = new Map()
  if (explain) (function walk(n, b) {
    if (n.type === 'Literal' && typeof n.value === 'boolean' && b) branch.set(n, b)
    for (const c of children(n)) walk(c, FN.has(c.type) ? null : (n.type === 'IfStatement' || n.type === 'ConditionalExpression') && c !== n.test ? { test: n.test, was: c === n.consequent } : b)
  })(ast, null)

  // In a library: a number that is worked with is kept as one that nobody may change. Where a loop starts it is only a count.
  const fixed = unit?.lib ? unit.fixed : null, starts = new Set()
  const keepNumber = n => { const v = isNeg(n) ? -n.argument.value : n.value, k = `${Object.is(v, -0) ? '-0' : v} ${unit.owner(n.start)}`; if (!fixed.has(k)) fixed.set(k, fixed.size); return `${T}c[${fixed.get(k)}]` }
  function gen(n) {
    const lit = byNode.get(n)
    if (lit) return `${T}.L(${lit.id})`
    if (unit) { const text = unit.hook(n, api); if (text !== undefined) return text }
    if (fixed && (isNum(n) || isNeg(n)) && typeof (n.value ?? n.argument.value) === 'number') return starts.has(n) ? src.slice(n.start, n.end) : keepNumber(n)
    if (inner?.tells && n.type === 'Literal' && /^(number|bigint|string|boolean)$/.test(typeof n.value)) return `${T}.lost(${src.slice(n.start, n.end)},${inner.at})`
    if (explain && n.type === 'Literal' && typeof n.value === 'boolean') { const b = branch.get(n); return `${T}.fixed(${n.value}${mark(n)}${b ? `${mark(b.test)},${b.was}` : ''})` }
    switch (n.type) {
      case 'ExpressionStatement':
        if (n.directive) return src.slice(n.start, n.end)
        if (!valued && n.expression.type === 'UpdateExpression' && n.expression.argument.type === 'Identifier') return update(n.expression, true) + ';'
        return semi(splice(n, [rep(n.expression, gen(n.expression))]))
      case 'VariableDeclaration': return semi(splice(n, n.declarations.map(d => rep(d, gen(d)))))
      case 'VariableDeclarator': if (n.init && unseen.plain.has(n.id)) return splice(n, [rep(n.init, bare(n.init))])
        return splice(n, [rep(n.id, pattern(n.id)), ...(n.init ? [rep(n.init, gen(n.init))] : [])])
      case 'ReturnStatement': if (gives && n.argument) return semi(splice(n, [rep(n.argument, `${T}.give(${gives === 'plain' ? 0 : T + 'g'},${gen(n.argument)})`)]))
        if (maker && n.argument && !OBJECTS.test(n.argument.type) && !(n.argument.type === 'Literal' && !byNode.has(n.argument))) { const t = temp(); return semi(splice(n, [rep(n.argument, `(${t}=${gen(n.argument)},new.target?${T}.u(${t}):${t})`)])) }
      // falls through
      case 'ThrowStatement': return semi(generic(n))
      case 'PropertyDefinition': return semi(splice(n, [...(n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : []), ...(n.value ? [rep(n.value, owned(n))] : [])]))
      case 'MethodDefinition': if (n.kind !== 'constructor') plainMethods.add(n.value)
        return splice(n, [...(n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : []), rep(n.value, owned(n))])
      case 'ClassDeclaration': case 'ClassExpression': {
        const was = [strict, parent]; strict = true
        try {
          const up = n.superClass && gen(n.superClass); parent = n.superClass ? temp() : null
          return splice(n, [...(up ? [rep(n.superClass, `(${parent}=${up})`)] : []), rep(n.body, gen(n.body))])
        } finally { [strict, parent] = was }
      }
      case 'ClassBody': return splice(n, [[n.start + 1, n.start + 1, MARK + (parent && !n.body.some(b => b.kind === 'constructor') ? `constructor(...a){${MARK}${T}.built(super(...(a=${T}.base(${parent},a))),a)}` : '')], ...n.body.map(b => rep(b, gen(b))), [n.end - 1, n.end - 1, note(n)]])
      case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression': return fn(n)
      case 'Property': {
        if (n.shorthand) return src.slice(n.start, n.end)
        if (n.method || n.kind !== 'init') plainMethods.add(n.value)
        return splice(n, [...(n.computed ? [rep(n.key, `${T}.u(${gen(n.key)})`)] : []), rep(n.value, !n.computed && !n.method && (n.key.name ?? n.key.value) === '__proto__' ? `${T}.u(${gen(n.value)})` : owned(n))])
      }
      case 'ObjectExpression': {
        const ids = [], more = [], from = text => { if (!named) return text; const t = temp(); more.push(t); return `${t}=${text}` }
        const text = splice(n, n.properties.map(p => {
          if (p.type === 'SpreadElement') return rep(p, `...${T}.u(${from(gen(p.argument))})`)
          if (nameIds.has(p.key)) ids.push(nameIds.get(p.key))
          return rep(p, p.computed ? splice(p, [rep(p.key, `${T}.u(${from(gen(p.key))})`), rep(p.value, gen(p.value))]) : gen(p))
        }))
        return named && (ids.length || more.length) ? `${T}.O(${text},[${ids}],[${more}])` : text
      }
      case 'SequenceExpression': return `(${generic(n)})`
      case 'TemplateLiteral': if (alien) return `${T}.X(${T}.tmpl${splice(n, n.expressions.map(e => rep(e, '0')))},[${n.expressions.map(gen).join(',')}])`
        return `${T}.T([${n.quasis.map(q => byNode.get(q).id)}],[${n.expressions.map(gen).join(',')}])`
      case 'TaggedTemplateExpression': if (n.tag.type !== 'MemberExpression' || !native(n.tag)) {
        const q = n.quasi, m = n.tag.type === 'MemberExpression'
        if (alien) return `${T}.call${m ? 'm' : ''}(${m ? gen(n.tag.object) + ',' + key(n.tag) : gen(n.tag)},[${T}.tmpl${splice(q, q.expressions.map(e => rep(e, '0')))}${q.expressions.map(e => ',' + gen(e)).join('')}],${site(n)})`
        return `${T}.tag${m ? 'm' : ''}(${m ? gen(n.tag.object) + ',' + key(n.tag) : gen(n.tag)},[${q.quasis.map(e => byNode.get(e).id)}],${JSON.stringify(q.quasis.map(e => e.value.raw))},${args(q.expressions)},${site(n)})`
      } return splice(n, [rep(n.tag, gen(n.tag)), ...n.quasi.expressions.map(e => rep(e, `${T}.u(${gen(e)})`))])
      case 'BinaryExpression':
        if (n.left.type === 'PrivateIdentifier') return splice(n, [rep(n.right, gen(n.right))])
        if (!explain && RANK.test(n.operator)) return bare(n)
        if (!explain && SUM.test(n.operator) && (known(n.left) || known(n.right))) return `${T}.sure(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right)})`
        if (fuses(n.operator, n.right)) return `${T}.F(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right.left)},${gen(n.right.right)})`
        return `${T}.B(${JSON.stringify(n.operator)},${gen(n.left)},${gen(n.right)}${COMPARES.test(n.operator) ? mark(n) : sum(n)})`
      case 'LogicalExpression': {
        const t = temp(), l = `${t}=${gen(n.left)}`, m = n.operator === '??' || checks(n.left) ? '' : mark(n.left)
        if (n.operator === '&&') return `(${T}.t(${l}${m})?${gen(n.right)}:${t})`
        if (n.operator === '||') return `(${T}.t(${l}${m})?${t}:${isNum(n.right) && Object.is(n.right.value, 0) ? `${T}.zero(${t},${gen(n.right)})` : gen(n.right)})`
        return `((${l})!=null?${t}:${gen(n.right)})`
      }
      case 'ConditionalExpression': return `(${test(n.test)}?${gen(n.consequent)}:${gen(n.alternate)})`
      case 'UnaryExpression':
        if (n.operator === 'typeof') return n.argument.type === 'Identifier' ? `(typeof ${n.argument.name}==="undefined"?"undefined":${T}.type(${n.argument.name}${mark(n)}))` : `${T}.type(${gen(n.argument)}${mark(n)})`
        if (n.operator === '!' && explain) return `${T}.not(${test(n.argument)}${mark(n)})`
        if (n.operator === '!') return `(!${test(n.argument)})`
        if (n.operator === 'delete') {
          const a = n.argument
          if (named && a.type === 'MemberExpression' && !native(a)) { const t = temp(); return `delete (${t}=${gen(a.object)})[${T}.gone(${t},${key(a)})]` }
          return a.type === 'MemberExpression' ? splice(n, [rep(a, pattern(a))]) : src.slice(n.start, n.end)
        }
        if (n.operator === 'void') return `(void ${gen(n.argument)})`
        return `${T}.U(${JSON.stringify(n.operator)},${gen(n.argument)})`
      case 'UpdateExpression': return update(n, false)
      case 'AssignmentExpression': return assign(n)
      case 'MemberExpression':
        if (native(n)) return splice(n, [...(n.object.type === 'Super' ? [] : [rep(n.object, gen(n.object))]), ...(n.computed ? [rep(n.property, `${T}.u(${gen(n.property)})`)] : [])])
        { const [o, k] = spot(n); return `${T}.get(${o},${k}${member(n)})` }
      case 'ChainExpression': return chain(n.expression)
      case 'CallExpression': {
        const c = n.callee
        if (direct(n)) return evaluate(n)
        if (c.type === 'MemberExpression' && c.object.type === 'Super') return `${T}.sup(${gen(c)},this,${args(n.arguments)},${site(n)})`
        if (c.type === 'Super' && n.arguments.length) { const t = temp(); return `${T}.built(super(...(${t}=${T}.base(${parent},${args(n.arguments)}))),${t})` }
        if (c.type === 'Super' || (c.type === 'MemberExpression' && native(c)))
          return splice(n, [...(c.type === 'Super' ? [] : [rep(c, gen(c))]), ...(c.type === 'Super' && n.arguments.length ? [[n.arguments[0].start, n.arguments[n.arguments.length - 1].end, `...${T}.sa(${args(n.arguments)})`]] : n.arguments.map(a => rep(a, gen(a))))])
        if (unseen.straight.has(n)) { const text = `(${T}.on(),${splice(n, n.arguments.map(a => rep(a, gen(a))))})`; site(n); return text }
        if (c.type === 'MemberExpression') return method(gen(c.object), key(c), n)
        return `${T}.call(${gen(c)},${args(n.arguments)},${site(n)})`
      }
      case 'NewExpression': return `${T}.new(${gen(n.callee)},${args(n.arguments)},${site(n.callee)}${mark(n)})`
      case 'YieldExpression': return n.delegate ? splice(n, [rep(n.argument, `${T}.it(${gen(n.argument)}${mark(n.argument)})`)]) : generic(n)
      case 'SpreadElement': return `...${T}.it(${gen(n.argument)}${mark(n.argument)})`
      case 'IfStatement': return splice(n, [rep(n.test, test(n.test)), rep(n.consequent, gen(n.consequent)), ...(n.alternate ? [rep(n.alternate, gen(n.alternate))] : [])])
      case 'WhileStatement': case 'DoWhileStatement': return loop(n, [rep(n.test, test(n.test))])
      case 'ForStatement': {
        if (fixed && n.init?.type === 'VariableDeclaration' && n.update) for (const d of n.init.declarations) if (d.init && isNum(d.init)) starts.add(d.init)
        const r = []
        if (n.init) r.push(rep(n.init, n.init.type === 'VariableDeclaration' ? gen(n.init).replace(/;$/, '') : gen(n.init)))
        if (n.test) r.push(rep(n.test, test(n.test)))
        if (n.update) r.push(rep(n.update, n.update.type === 'UpdateExpression' && n.update.argument.type === 'Identifier' ? update(n.update, true) : gen(n.update)))
        return loop(n, r)
      }
      case 'ForOfStatement': case 'ForInStatement': {
        const v = n.left.type === 'VariableDeclaration' ? n.left.declarations[0] : null, id = v ? v.id : n.left
        if (n.type === 'ForInStatement' && id.type === 'Identifier' && !v?.init) {
          const k = T + 'k' + ++tempN, o = temp(), name = `${T}.nm(${o},${k})`
          return splice(n, [rep(n.left, `const ${k}`), rep(n.right, `${o}=${T}.u(${gen(n.right)})`), rep(n.body, `{${tick()}${v ? n.left.kind + ' ' : valued ? `const ${T}y=` : ''}${id.name}=${explain ? `${T}.name(${name}${mark(n.right)})` : name};${gen(n.body)}}`)])
        }
        const left = n.left.type === 'VariableDeclaration' ? splice(n.left, n.left.declarations.map(d => rep(d.id, pattern(d.id)))) : pattern(n.left)
        return loop(n, [rep(n.left, left), rep(n.right, `${T}.${n.type === 'ForOfStatement' ? 'it' : 'u'}(${gen(n.right)}${n.type === 'ForOfStatement' ? mark(n.right) : ''})`)])
      }
      case 'SwitchStatement': return splice(n, [rep(n.discriminant, `${T}.u(${gen(n.discriminant)})`), ...n.cases.map(c => rep(c, gen(c)))])
      case 'SwitchCase': return splice(n, [...(n.test ? [rep(n.test, `${T}.u(${gen(n.test)})`)] : []), ...n.consequent.map(c => rep(c, gen(c)))])
      case 'CatchClause': return splice(n, [...(n.param ? [rep(n.param, pattern(n.param))] : []), rep(n.body, gen(n.body))])
      case 'LabeledStatement': return splice(n, [rep(n.body, gen(n.body))])
      case 'ImportExpression': case 'MetaProperty': case 'Identifier': case 'Literal': case 'Super': case 'ThisExpression':
      case 'BreakStatement': case 'ContinueStatement': case 'DebuggerStatement': case 'EmptyStatement':
        return src.slice(n.start, n.end)
      default: return generic(n)
    }
  }

  /** The value of a property. The language itself also calls or reads some of these, and it needs plain answers. */
  const PRIMS = /^(toString|valueOf|Symbol\.toPrimitive)$/
  function owned(n) {
    const k = n.computed ? src.slice(n.key.start, n.key.end) : n.key.name ?? n.key.value, f = FN.has(n.value.type)
    if (k === 'Symbol.toStringTag' && n.computed) { if (!f) return `${T}.u(${gen(n.value)})`; if (n.kind === 'get') special = 'plain' }
    else if (f && PRIMS.test(k) && n.kind !== 'get' && n.kind !== 'set') special = 'asked'
    return gen(n.value)
  }

  /** `this.#n`, to be read and then written: [the first time, after that]. What stands in front of the dot runs only once. */
  function secret(m) {
    const name = '.#' + m.property.name; if (/^(ThisExpression|Identifier)$/.test(m.object.type)) return [gen(m.object) + name, gen(m.object) + name]
    const t = temp(); return [`(${t}=${gen(m.object)})${name}`, t + name]
  }

  function update(n, discard) {
    const d = n.operator === '++' ? 1 : -1, a = n.argument, inc = once.has(n) ? 'once' : 'inc'
    if (unseen.plain.has(a)) return src.slice(n.start, n.end)
    if (a.type === 'Identifier') {
      if (n.prefix || discard) return `(${a.name}=${T}.${inc}(${a.name},${d}${mark(n)}))`
      const t = temp()
      return `(${t}=${T}.num(${a.name}),${a.name}=${T}.${inc}(${t},${d}${mark(n)}),${t})`
    }
    if (native(a)) {
      if (a.object.type === 'Super') return splice(n, [rep(a, gen(a))])
      const [on, name] = secret(a), t = temp()
      return n.prefix || discard ? `(${on}=${T}.${inc}(${name},${d}${mark(n)}))` : `(${t}=${T}.num(${on}),${name}=${T}.${inc}(${t},${d}${mark(n)}),${t})`
    }
    return `${T}.upd(${gen(a.object)},${key(a)},${d},${n.prefix},${site(n)}${mark(n)})`
  }

  function assign(n) {
    const { left, right, operator: op } = n
    const member = left.type === 'MemberExpression'
    if (unseen.plain.has(left)) return `(${left.name}${op}${bare(right)})`
    if (op === '=') {
      if (member && !native(left)) { const [o, k] = spot(left); return `${T}.set(${o},${k},${member && FN.has(right.type) && PRIMS.test(src.slice(left.property.start, left.property.end)) ? (special = 'asked', gen(right)) : gen(right)},${site(n)})` }
      return `(${splice(n, [rep(left, member ? gen(left) : pattern(left)), rep(right, gen(right))])})`
    }
    const bin = op.slice(0, -1), logical = bin === '&&' || bin === '||' || bin === '??'
    if (!member || native(left)) {
      // The place is worked out first, also when it is what is written to.
      const [on, L] = !member ? [left.name, left.name] : left.object.type === 'Super' ? [gen(left), gen(left)] : secret(left)
      if (!logical && fuses(bin, right)) return `(${on}=${T}.F(${JSON.stringify(bin)},${L},${gen(right.left)},${gen(right.right)}))`
      if (!logical) return `(${on}=${T}.B(${JSON.stringify(bin)},${L},${gen(right)}${sum(n)}))`
      if (on !== L) { const set = `(${L}=${gen(right)})`; return bin === '&&' ? `(${T}.t(${on})?${set}:${L})` : bin === '||' ? `(${T}.t(${on})?${L}:${set})` : `(${on}!=null?${L}:${set})` }
      const set = `(${L}=${gen(right)})`
      return bin === '&&' ? `(${T}.t(${L})?${set}:${L})` : bin === '||' ? `(${T}.t(${L})?${L}:${set})` : `(${L}!=null?${L}:${set})`
    }
    const ref = `${T}.ref(${gen(left.object)},${key(left)})`
    if (!logical) return `${T}.opset(${ref},${JSON.stringify(bin)},${gen(right)},${site(n)}${mark(n)})`
    const t = temp(), set = `${T}.set(${t}.o,${t}.k,${gen(right)},${site(n)})`
    return bin === '&&' ? `(${T}.t((${t}=${ref}).v)?${set}:${t}.v)` : bin === '||' ? `(${T}.t((${t}=${ref}).v)?${t}.v:${set})` : `((${t}=${ref}).v!=null?${t}.v:${set})`
  }

  // For `hook` and `emit`: how to write things so that they are traced.
  const api = {
    T, g: gen, u: n => `${T}.u(${gen(n)})`, type: n => `${T}.type(${gen(n)})`, plus: (a, b) => `${T}.B("+",${a},${b})`, slice: (a, b) => src.slice(a, b),
    call: (f, a, n) => `${T}.call(${f},[${a.join(',')}],${site(n)})`, callm: (o, k, a, n) => `${T}.callm(${o},${JSON.stringify(k)},[${a.join(',')}],${site(n)})`,
    /** The statements of one file, and the names it needs for itself. */
    body(m, sharp, more = () => '') {
      const was = [temps, strict]; temps = []; strict = sharp || m.body.some(s => s.directive === 'use strict')
      try { const code = splice(m, m.body.map(s => rep(s, gen(s) + more(s))), m.start, m.end); return { code, decl: decl(temps) } } finally { [temps, strict] = was }
    },
  }
  if (unit) { const code = unit.emit(api); return { name: T, temps: tempN, code, lits, sites, marks, ast, home: here, named } }

  const dirs = ast.body.filter(s => s.directive)
  const body = given ? given.regions.map(r => (r.pre ?? '') + splice(ast, r.list.map(s => rep(s, gen(s))), r.s, r.e) + (r.post ?? '')).join(given.join) : splice(ast, ast.body.map(s => rep(s, gen(s))), 0, src.length)
  const names = page === null ? '' : lend(ast, [page, ...lits.filter(l => typeof l.value === 'string').map(l => l.value)], T + '.lend')
  return { name: T, temps: tempN, code: (own ? '"use strict";' : '') + decl(temps) + names + body.replace(/^#!/, '//'), lits, sites, marks, ast, home: here }
}
