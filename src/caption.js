// "First 20:" is only words. When just its 20 becomes 21, the program still lists 20 of them, and the page contradicts
// itself. So a caption whose number the code beside it uses too is changed only when a person picks that. "Beside" is meant
// strictly, for the same number is often in a program by chance:
//  - the text is shown as it is written, and the code hands it straight to the console or the page (a text that some
//    function gets must end in a colon). A name, a list or a record may hold data, such as "Cupcakes (6 Pack)";
//  - the number stands in the same statement or one of the next three, up to the next caption. From 10 on also in what the
//    names in that statement were set to. A smaller number has to count something ("8 letters"), and 0, 1 and 2 have to be
//    compared or begin a range ("> 0", "[1..7]"): they are everywhere. Twenty may also be written as `i <= 19`;
//  - a name such as "polygon2" is no chance, so it is looked for in the whole function around it, also as the name of a
//    property or as a text of its own;
//  - "polygon2" and "2021-10-27" are looked for whole, as a name and in another text.
// Changing any word of it is always fine, and so is a number that the code already has: then the caption was out of date.
import { flat } from './runtime.js'

const member = n => n.type === 'MemberExpression', TEXT = /^(textContent|innerText|innerHTML)$/, LAYOUT = /^(pad(Start|End)|repeat|to(Fixed|Precision|String))$/
const printing = n => n.type === 'CallExpression' && member(n.callee) && (n.callee.object.name === 'console' || n.callee.object.name === 'document' && /^write/.test(n.callee.property.name))
const words = s => /\p{L}{2}/u.test(s)
const inside = (a, b) => a.start >= b.start && a.end <= b.end

const children = n => Object.values(n).flatMap(v => Array.isArray(v) ? v : [v]).filter(c => c && typeof c.type === 'string')
const all = (n, f, out = []) => { if (f(n)) out.push(n); for (const c of children(n)) all(c, f, out); return out }
const spoken = n => all(n, x => x.type === 'Literal' && typeof x.value === 'string' && words(x.value) || x.type === 'TemplateElement' && words(x.value.cooked ?? '')).length > 0

/** The statement that shows this literal as a caption, with what follows it. Null when it may be something else. */
function beside(ast, lit) {
  const path = []
  for (let n = ast; n;) { path.push(n); n = children(n).find(c => inside(lit, c)) }
  let i = path.length - 1, passed = false, at = null
  if (path[i].type !== 'Literal' && path[i].type !== 'TemplateElement') return null
  for (let child = path[i--]; i >= 0 && !at; child = path[i--]) {
    const p = path[i]
    if (printing(p)) at = p
    else if (p.type === 'AssignmentExpression') { if (p.right !== child || !member(p.left) || !TEXT.test(p.left.property.name)) return null; at = p }
    else if (p.type === 'CallExpression') { if (p.callee !== child) passed = true }
    else if (!/^(BinaryExpression|ConditionalExpression|LogicalExpression|TemplateLiteral|ArrayExpression|MemberExpression)$/.test(p.type)) return null
  }
  if (!at || passed && !/[:\uff1a]\s*$/.test(lit.value)) return null
  const k = path.findIndex(n => n.type === 'ExpressionStatement' && n.expression === at), body = k > 0 && path[k - 1].body
  const next = []
  if (Array.isArray(body)) for (const s of body.slice(body.indexOf(path[k]) + 1, body.indexOf(path[k]) + 4)) { if (s.type === 'ExpressionStatement' && printing(s.expression) && spoken(s)) break; next.push(s) }
  const home = path.slice(0, i + 1).findLast(n => /Function(Declaration|Expression)$/.test(n.type)) || ast
  return { at, next, home }
}

/** Numbers in `from` that are different in `to`: null when anything else is different too. */
function numbers(from, to) {
  if (from.replace(/\d+/g, '#') !== to.replace(/\d+/g, '#')) return null
  const now = [...to.matchAll(/\d+/g)]
  return [...from.matchAll(/\d+/g)].map((m, i) => ({ s: m.index, was: m[0], now: now[i][0], at: now[i].index })).filter(m => m.was !== m.now)
}
/** The whole number or word around a place, such as 1.5, polygon2 or 2021-10-27. */
const around = (text, s) => { let e = s; while (s > 0 && /[\p{L}\p{N}_$.-]/u.test(text[s - 1]) && !/\.\.$|--$/.test(text.slice(0, s))) s--; while (e < text.length && /[\p{L}\p{N}_$.-]/u.test(text[e]) && !/^(\.\.|--)/.test(text.slice(e))) e++; return text.slice(s, e).replace(/^[-.]+|[-.]+$/g, '') }

/** What in the code says the same number as this caption did, and would go on doing so: { start, end }, or null. */
export function caption(ast, lits, c, root, locked) {
  const { lit, from, to } = c
  if (c.kind !== 'text' || c.more?.length || !/^(str|tpl)$/.test(lit.kind) || typeof from !== 'string' || !words(from) || !root || !flat(root).some(p => p.t === 'lit' && p.id === lit.id)) return null
  const changed = numbers(from, to), place = changed?.length && beside(ast, lit); if (!place) return null
  const { at, next, home } = place, near = [at, ...next], names = new Set(all(at, n => n.type === 'Identifier').map(n => n.name))
  const made = all(ast, n => n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && names.has(n.id.name) && !!n.init && !/^(Array|Object)Expression$/.test(n.init.type)).map(n => n.init)
  const layout = new Set(near.concat(made).flatMap(r => all(r, n => n.type === 'CallExpression' && member(n.callee) && LAYOUT.test(n.callee.property.name))).flatMap(n => n.arguments.map(a => a.start)))
  const written = (n, where) => lits.find(l => l !== lit && l.kind === 'num' && Number(l.value) === n && !l.works && !layout.has(l.start) && !locked(l) && where.some(r => inside(l, r)))
  // Twenty of them is also `i <= 19` from 0, or `i < 21` from 1.
  const upTo = (n, where) => where.flatMap(r => all(r, x => x.type === 'BinaryExpression' && x.right.type === 'Literal' && (x.operator === '<=' && x.right.value === n - 1 || x.operator === '<' && x.right.value === n + 1)))[0]
  for (const { s, was, now, at: t } of changed) {
    const word = around(from, s), then = around(to, t)
    if (/^[\p{L}_$][\p{L}_$]+\d/u.test(word)) {
      const find = (w, where) => where.flatMap(r => all(r, n => n.type === 'Identifier' && n.name.includes(w)))[0], n = find(word, near)
      if (n) { if (!find(then, near)) return n; continue }
      const own = w => all(home, n => (n.type === 'Identifier' ? n.name : n.type === 'Literal' ? n.value : null) === w)[0], m = own(word), l = m && lits.find(l => l.kind === 'str' && l.start === m.start)
      if (m && !(l && locked(l)) && !own(then)) return m
    } else if (/^\d+([-/.:]\d+){2,}$/.test(word)) {
      const find = w => lits.find(l => l !== lit && l.kind === 'str' && l.value === w && !locked(l) && near.some(r => inside(l, r))), l = find(word)
      if (l && !find(then)) return l
    } else {
      const n = Number(word.match(/^\d+(\.\d+)?/)?.[0]), m = Number(then.match(/^\d+(\.\d+)?/)?.[0]); if (!/^\d/.test(word) || Number.isNaN(n)) continue
      const before = from.slice(0, s), after = from.slice(s + was.length)
      const bound = /[<>=\u2264\u2265]\s*$/.test(before) || /^\s*(\.\.+|[-\u2013\u2014]|to\b)\s*\d/.test(after) || /\d\s*(\.\.+|[-\u2013\u2014]|to)\s*$/.test(before)
      if (n < 10 && !bound && (n < 3 || !/^\s+\p{L}{2}/u.test(after))) continue
      const where = n < 3 ? [at] : n < 10 ? near : [...near, ...made], l = written(n, where), last = !l && n >= 10 && upTo(n, near)
      if (l && !written(m, where)) return l
      if (last && !written(m, where) && !upTo(m, near)) return last
      // "terms 1-30": the 30 is the code's, so the 1 is where the code begins.
      const other = Number(after.match(/^\s*(?:\.\.+|[-\u2013\u2014]|to\b)\s*(\d+)/)?.[1]), end = other >= 10 && changed.length === 1 && written(other, near)
      if (end) return end
    }
  }
  return null
}
