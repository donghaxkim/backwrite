// Changes that make the screen right but that no person would make. faking.js covers answers where something was lost on
// the way; these are silly with nothing lost at all. Found by reading every accepted edit on 300 programs by other people.
// Never made (`never` says why):
//   blank  the 0 or "" of `n || 0` and `text ?? ""`. It stands for "nothing", so a change shows up wherever there is nothing
//   first  the 0 or 1 that a reduce begins from. Shown on its own it means that the list was empty
//   base   the 0 that a table filled in from its own earlier entries begins from: `best[0] = 0`, `best[j] = best[i] + d`
//   table  one letter out of "0123456789..." or "abc...z". Two places would then stand for the same digit
//   noise  a change of the last few digits of a fraction, got by moving something else a lot. Those digits are rounding
// Made only when picked (`works`): a number that says how to work the answer out. `r * 180 / Math.PI`, `(a + b) / 2`,
// `i + 1` and the long constants of a series have something to work on, and that is what a person means. With no other
// way they are still handed back as `choices`, so a person can pick one. `13 % 5` has only numbers in it, so any of them
// is as good, and "10 - used" is a number someone chose to start from.
import { kids, leaves, replay, textSource } from './solve.js'

const MATH = /^(\+|-|\*|\/|%|\*\*|<<|>>|>>>|&|\||\^)$/
const TABLE = /0123456789|abcdefghijklmnopqrstuvwxyz/i
const table = t => TABLE.test(t) && /^[\w+/=.-]+$/.test(t) && new Set(t).size === t.length
const FN = /Function(Declaration|Expression)$/
const member = n => n.type === 'MemberExpression', owner = n => member(n) ? owner(n.object) : n.type === 'Identifier' ? n.name : undefined

/** Names of lists and tables whose entries are worked out from their own other entries. */
function scanTables(ast, children) {
  const made = new Map(), sets = [], out = new Set(), has = (n, name) => n.type === 'Identifier' && n.name === name || children(n).some(c => has(c, name))
  ;(function scan(n) {
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init) made.set(n.id.name, n.init)
    if (n.type === 'AssignmentExpression' && member(n.left) && n.left.computed && owner(n.left)) sets.push([owner(n.left), n.right])
    children(n).forEach(scan)
  })(ast)
  for (const [name, right] of sets) if (has(right.type === 'Identifier' && made.get(right.name) || right, name)) out.add(name)
  return out
}

/** Says of each literal what the code around it makes of it. */
export function scanPlaces(ast, children) {
  const tables = scanTables(ast, children)
  // Math.PI and Number.EPSILON are numbers too, not something to work on.
  const named = n => member(n) && !n.computed && /^(Math|Number)$/.test(n.object.name) ? false : n.type === 'Identifier' ? !/^(Infinity|NaN|undefined|Math|Number)$/.test(n.name) : children(n).some(named)
  return (node, value, path) => {
    const p = path[path.length - 1], out = {}
    if (!p) return out
    if (p.type === 'LogicalExpression' && p.operator !== '&&' && p.right === node && (value === 0 || value === '')) out.never = 'blank'
    else if (typeof value !== 'number') return out
    else if (p.type === 'CallExpression' && Math.abs(value) <= 1 && Number.isInteger(value) && p.arguments[1] === node && member(p.callee) && /^reduce(Right)?$/.test(p.callee.property.name)) out.never = 'first'
    else if (value === 0 && p.type === 'AssignmentExpression' && p.operator === '=' && member(p.left) && p.left.computed && tables.has(owner(p.left))) out.never = 'base'
    for (let i = path.length - 1, child = node; i >= 0; child = path[i--]) {
      const q = path[i]
      if (q.type === 'UnaryExpression') continue
      if (q.type !== 'BinaryExpression' || !MATH.test(q.operator)) break
      if (named(q.left === child ? q.right : q.left)) { out.works = !(q.operator === '-' && q.left === node && Math.abs(value) > 1); break }
    }
    if (!Number.isInteger(value) && String(value).replace(/e.*|^-?0?\.0*|\D/g, '').length >= 14 && path.some(q => FN.test(q.type)) && !path.some(q => q.type === 'Property')) out.works = true
    return out
  }
}

function within(root, f, stop) {
  const seen = new Set(), stack = [root]
  while (stack.length) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (f(n)) return true; if (!stop?.(n)) stack.push(...kids(n)) }
  return false
}

/** Why the change `c` to the output `root` should never be made, or null. */
export function never(c, root) {
  const { lit } = c
  if (typeof lit.value === 'string' && table(lit.value) && within(root, n => n.t === 'sub' && n.v.length === 1 && textSource(n)?.id === lit.id)) return 'table'
  if (lit.never && !(lit.never === 'first' && c.from !== lit.value)) return lit.never
  if (c.kind !== 'number' || !c.leaf || !c.goal || c.goal === c.leaf) return null
  const was = c.goal.v, now = replay(c.goal, c.leaf, c.to)
  return typeof was === 'number' && typeof now === 'number' && !Number.isInteger(was) && Math.abs(now - was) < 5e-14 * Math.abs(was) && Math.abs(c.to - c.from) * Math.abs(was) > 100 * Math.abs(now - was) * Math.abs(c.from) ? 'noise' : null
}

/** Is this a number that says how to work the answer out, used that way here? In "3 x 2 = 6" the 3 is on show as well, and
 *  was left alone: then a new answer can only mean the formula. */
export function works(c, root) {
  if (c.kind !== 'number' || !c.lit.works || c.inText || !within(c.goal || root, n => n.t === 'op')) return false
  const goesIn = c.goal ? leaves(c.goal).filter(l => l !== c.leaf && l.id !== c.lit.id) : []
  return !goesIn.length || !goesIn.every(l => within(root, n => n !== c.goal && (n === l || n.t === 'lit' && n.id === l.id), n => n.t === 'op' || n === c.goal))
}

/** The reason to give when nothing else is left. `code` names the place. */
export const says = {
  blank: code => `This is ${code}, which stands for “nothing here”. The number or text you want has to come from what goes in.`,
  first: code => `Nothing was added up here, so this is only ${code}, which the sum begins from. It changes when there is something to add.`,
  base: code => `The only change Backwrite found for this is to ${code}, the empty start that everything after it builds on.`,
  table: code => `This letter is looked up in ${code}, a table of letters or digits. Changing it there would break the table.`,
  noise: () => 'Only the last digits would change, and those come from rounding, not from a number someone chose.',
  works: code => `The only change Backwrite found for this is to ${code}, which is part of how the answer is worked out, not something that goes in.`,
}
