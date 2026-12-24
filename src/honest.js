// Changes that make the screen right but that no person would make. faking.js covers answers where something was lost on
// the way; these are silly with nothing lost at all. Found by reading every accepted edit on 300 programs by other people.
// Never made (`never` says why):
//   blank  the 0 or "" of `n || 0` and `text ?? ""`. It stands for "nothing", so a change shows up wherever there is nothing
//   first  the 0 or 1 that a reduce begins from. Shown on its own it means that the list was empty
//   base   the 0 that a table filled in from its own earlier entries begins from: `best[0] = 0`, `best[j] = best[i] + d`
//   table  one letter out of "0123456789..." or "abc...z". Two places would then stand for the same digit
//   noise  a change of the last few digits of a fraction, got by moving something else a lot. Those digits are rounding. Also
//          got by moving a whole number that a function gives back by next to nothing
//   dust   a whole number moved by next to nothing, so that rounding makes another whole number of the answer
//   power  a whole exponent that becomes a fraction
//   rest   anything that makes one leftover of rounding, such as sin(PI) = 1.2e-16, into another
//   prefix the 0 of "0x" in front of a hexadecimal number
// Made only when picked (`works`): a number that says how to work the answer out. `r * 180 / Math.PI`, `(a + b) / 2`,
// `i + 1` and the long constants of a series have something to work on, and that is what a person means. With no other
// way they are still handed back as `choices`, so a person can pick one. `13 % 5` has only numbers in it, so any of them
// is as good, and "10 - used" is a number someone chose to start from. The same goes for the starts and fallbacks in
// neutral.js, for a caption whose number the code uses as well (caption.js), and for a 1 that is added up many times and
// would become a long fraction, a number that only makes sense whole and would not stay so (wholly.js), or the start of a
// loop, when that is what is shown. Each is tried before the refusal says that it would work.
import { flat } from './runtime.js'
import { kids, leaves, replay, textSource } from './solve.js'
import { scanNeutral } from './neutral.js'
import { halved, pure } from './wholly.js'

const MATH = /^(\+|-|\*|\/|%|\*\*|<<|>>|>>>|&|\||\^)$/
const TABLE = /0123456789|abcdefghijklmnopqrstuvwxyz/i
// "346789" and "ABCDEFGHJKLMNPQRTUVWXY" are tables with some left out. No word is as long as that in order.
const inOrder = t => (/^\d{5,}$/.test(t) || /^([a-z]{10,}|[A-Z]{10,})$/.test(t)) && [...t].every((c, i) => !i || c > t[i - 1])
const table = t => inOrder(t) || TABLE.test(t) && /^[\w+/=.-]+$/.test(t) && new Set(t).size === t.length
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
  const tables = scanTables(ast, children), neutral = scanNeutral(ast, children)
  // Math.PI and Number.EPSILON are numbers too, not something to work on.
  const named = n => member(n) && !n.computed && /^(Math|Number)$/.test(n.object.name) ? false : n.type === 'Identifier' ? !/^(Infinity|NaN|undefined|Math|Number)$/.test(n.name) : children(n).some(named)
  return (node, value, path) => {
    const p = path[path.length - 1], out = /^(number|bigint)$/.test(typeof value) ? neutral(node, value, path, named) : {}
    if (!p) return out
    // `n *= 10`: how something grows, not what it is.
    if (p.type === 'AssignmentExpression' && p.operator !== '=') out.grows = true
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

/** Is this number only what rounding left over where the answer is 0, such as 0.1 + 0.2 - 0.3 or the sine of pi? */
export function rest(root) {
  if (typeof root.v !== 'number' || !root.v || Math.abs(root.v) > 1e-12) return false
  return within(root, x => x.t === 'op' && x.v !== 0 && (/^[-+]$/.test(x.op) && x.args.length === 2 && Math.abs(x.v) < 1e-14 * Math.abs(x.args[0].v)
    || x.op === '*' && x.args.some(a => /^(k|origin)$/.test(a.t) && a.v && Math.abs(a.v) < 1e-15 && a.v !== Number.EPSILON && a.v !== Number.MIN_VALUE)
    || /^(sin|cos|tan)$/.test(x.op) && Math.abs(x.args[0].v) > 1 && Math.abs(x.v) < 4e-16 * Math.abs(x.args[0].v)))
}

/** Why the change `c` to the output `root` should never be made, or null. */
export function never(c, root) {
  const { lit } = c
  if (typeof lit.value === 'string' && table(lit.value) && within(root, n => n.t === 'sub' && n.v.length === 1 && textSource(n)?.id === lit.id)) return 'table'
  if (lit.never && !(lit.never === 'first' && c.from !== lit.value)) return lit.never
  if (typeof lit.value === 'string' && /(^|[^\p{L}\p{N}])0[xob]$/iu.test(lit.value) && /\d[xob]$/i.test(c.to) && !/(^|\D)0[xob]$/i.test(c.to) && root) {
    const parts = flat(root), i = parts.findIndex(p => p.t === 'lit' && p.id === lit.id); if (/^[\da-f]/i.test(parts[i + 1]?.v)) return 'prefix'
  }
  const split = c.kind === 'number' && Number.isInteger(c.from) && !Number.isInteger(c.to) && typeof c.to === 'number', little = split && Math.abs(c.to - c.from)
  if (split && lit.exponent) return 'power'
  if (split && lit.back && little <= 1e-9 * Math.max(1, Math.abs(c.from))) return 'noise'
  if (c.kind !== 'number' || !c.leaf || !c.goal || c.goal === c.leaf) return null
  const was = c.goal.v, now = replay(c.goal, c.leaf, c.to)
  if (rest(c.goal) && (Math.abs(now) < 1e-9 || Math.abs(c.to) > 1e6 * Math.max(1, Math.abs(c.from)))) return 'rest'
  if (split && little <= 1e-6 && Number.isInteger(was) && Number.isInteger(now) && Math.abs(now - was) >= 1) return 'dust'
  return typeof was === 'number' && typeof now === 'number' && !Number.isInteger(was) && Math.abs(now - was) < 5e-14 * Math.abs(was) && Math.abs(c.to - c.from) * Math.abs(was) > 100 * Math.abs(now - was) * Math.abs(c.from) ? 'noise' : null
}

/** Is this a number that says how to work the answer out, used that way here? In "3 x 2 = 6" the 3 is on show as well, and
 *  was left alone: then a new answer can only mean the formula. */
export function works(c, root) {
  if (c.kind !== 'number' || !c.lit.works || c.inText || !within(c.goal || root, n => n.t === 'op')) return false
  const goesIn = c.goal ? leaves(c.goal).filter(l => l !== c.leaf && l.id !== c.lit.id) : []
  return !goesIn.length || !goesIn.every(l => within(root, n => n !== c.goal && (n === l || n.t === 'lit' && n.id === l.id), n => n.t === 'op' || n === c.goal))
}

/** A whole number, but for what rounding does to it. */
const nearly = x => typeof x === 'number' && Math.abs(x - Math.round(x)) <= 1e-9 * Math.max(1, Math.abs(x))

/** Why this change should only be made when a person picks it, or null: { why } with what `says` needs. */
export function onlyPicked(c, root) {
  if (works(c, root)) return { why: 'works' }
  if (c.kind !== 'number' || c.inText) return null
  const { soft } = c.lit, whole = c.goal || root, sums = () => within(whole, n => n.t === 'op')
  if (soft && (!/^(entry|start)$/.test(soft.why) || sums())) return soft
  if (c.lit.tally?.sort === 'once') return { why: 'works' }
  // One whole answer from another, by a fraction where a whole number belongs.
  if (Number.isInteger(c.from) && !Number.isInteger(c.to) && typeof c.to === 'number' && Number.isInteger(c.goal?.v) && nearly(replay(c.goal, c.leaf, c.to))) {
    if (c.lit.whole === 'use' || halved(c.goal, c.leaf)) return { why: 'whole', to: String(c.to) }
    if ((c.lit.whole === 'with' || c.lit.whole === 'list' && pure(c.goal, c.leaf)) && (String(c.to).split('.')[1] || '').length > 3) return { why: 'list', to: String(c.to) }
  }
  // 17 to 18 by turning a 1 into 1.0588235294117647: something that was added to itself over and over, or it would come out whole.
  if (c.from === 1 && !Number.isInteger(c.to) && String(c.to).length > 11 && c.goal && Number.isInteger(c.goal.v) && Number.isInteger(replay(c.goal, c.leaf, c.to)) && sums() && !within(c.goal, n => n.t === 'op' && n.op !== '+' || n.t === 'fn')) return { why: 'split', to: String(c.to) }
  return null
}

/** The reason to give when nothing else is left. `code` names the place, `o` is what `onlyPicked` found and `quote` shows a piece of the source. */
export const says = {
  blank: code => `This is ${code}, which stands for “nothing here”. The number or text you want has to come from what goes in.`,
  first: code => `Nothing was added up here, so this is only ${code}, which the sum begins from. It changes when there is something to add.`,
  base: code => `The only change Backwrite found for this is to ${code}, the empty start that everything after it builds on.`,
  table: code => `This letter is looked up in ${code}, a table of letters or digits. Changing it there would break the table.`,
  noise: () => 'Only the last digits would change, and those come from rounding, not from a number someone chose.',
  dust: code => `The only change Backwrite found for this is to ${code}, moving it by next to nothing. It only works because the answer is rounded.`,
  power: code => `The only change Backwrite found for this is to ${code}, making a fraction of a whole power. That is part of how the answer is worked out, not something that goes in.`,
  prefix: code => `${code} says that a number in another notation follows, such as hexadecimal. It only means that with a 0.`,
  other: (code, o, quote) => `The only change Backwrite found for this is to ${code}, which is used when ${quote(o.at)} is ${o.when}. It would then show up wherever that is so.`,
  floor: (code, o, quote) => `The only change Backwrite found for this is to ${code} in ${quote(o.at)}, which is there to keep it from going ${o.least ? 'below' : 'above'} that.`,
  counter: (code, o) => `The only change Backwrite found for this is to ${code}, where \`${o.name}\` starts to count. Everything counted after it would move as well.`,
  tally: (code, o) => `The only change Backwrite found for this is to ${code}, where the counting in \`${o.name}\` starts. It goes up when there is something to count.`,
  sum: (code, o) => `The only change Backwrite found for this is to ${code}, which \`${o.name}\` begins from. What you want has to come from what is added to it.`,
  product: (code, o) => `The only change Backwrite found for this is to ${code}, which \`${o.name}\` begins from. What you want has to come from what it is multiplied by.`,
  fold: (code, o) => `The only change Backwrite found for this is to ${code}, which \`${o.name}\` begins from. What you want has to come from what is added to it.`,
  bottom: (code, o) => `The only change Backwrite found for this is to ${code}, where \`${o.name}\` stops calling itself. All its other answers are built on that.`,
  memo: (code, o) => `The only change Backwrite found for this is to ${code}, which \`${o.name}\` begins from. All its other answers are built on that.`,
  entry: (code, o) => `The only change Backwrite found for this is to ${code}, one of the ${o.many} numbers in \`${o.name}\`. The code only looks things up in that table.`,
  split: (code, o) => `The only change Backwrite found for this is to ${code}, making it ${o.to}, a fraction that happens to come out right.`,
  whole: (code, o) => `The only change Backwrite found for this is to ${code}, making it ${o.to}, but the code uses it where only whole numbers make sense.`,
  list: (code, o) => `The only change Backwrite found for this is to ${code}, making it ${o.to}, but it stands among whole numbers.`,
  start: (code, o) => `The only change Backwrite found for this is to ${code}, which \`${o.name}\` begins from. Everything the loop makes of it is built on that.`,
  spot: (code, o, quote) => `The only change Backwrite found for this is to ${code}, where \`${o.name}\` starts as a place in ${quote(o.at)}. Everything read from there would move as well.`,
  loop: (code, o) => `This is ${code}, where the loop starts to count \`${o.name}\`. Changing it would change everything the loop does.`,
  rest: () => 'This is as good as 0, so its digits look like what rounding left over, not like something to change.',
  works: code => `The only change Backwrite found for this is to ${code}, which is part of how the answer is worked out, not something that goes in.`,
}
