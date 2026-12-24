// Which changes would only fake an answer. When something that fed a number was lost on the way (it came out of
// JSON.parse, a page address, a count...), the number a person means is probably the lost one. What is left nearby can
// still be bent until the screen looks right, so with an input missing these are never offered:
//  - a number inside a formula (`x * 2`, `Math.pow(x, 2)`): it says how to work the answer out, not what goes in;
//  - an empty start: the 0, 1 or -1 that a sum, a product or a counter begins from. It adds nothing of its own;
//  - where a loop's own variable starts: that changes how often the loop runs;
//  - a maximum or minimum that isn't the one showing: it only looks right because it hides the real value.
// Still fair with an input missing: any number with a name that is never counted up (`const fee = 0`), and a start
// someone chose (`let score = 100`). `let balance = 0` can't be told from an empty sum, so it is refused, and the reason
// says what was lost. With nothing missing ranking decides, except that the 1 of a count (see tally.js) and the 0 that a sum
// or a count starts from are never offered: what was added is the real source. The 0 handed to a reduce is always such a
// start, so it is not offered either when the list was empty and nothing was added. "10 - attempts" stays open: someone chose the 10.
import { LOST } from './budget.js'
import { flat } from './runtime.js'
import { kids, unwritten } from './solve.js'
import { isLetter } from './letters.js'
import { countedFrom, empty } from './tally.js'

/** `c` is a candidate change to a number, `root` the number being edited. */
export function fakes(c, root) {
  if (c.kind === 'number' && root && empty(root, c.leaf, c.lit.begins, kids)) return true
  if (c.kind === 'number' && c.lit.nil && c.from === 0) return true
  if (c.kind !== 'number' || !root || !unwritten(root)) return false
  // A letter is a fair thing to change, unless something is missing besides.
  if (c.leaf && isLetter(c.leaf)) return unwritten(root, false, true)
  const { lit } = c
  if (/^(step|given)$/.test(lit.tally?.sort)) return true
  if (c.role === 'formula' && countedFrom(root, c.leaf, kids)) return false
  if (c.role === 'formula' || c.role === 'loop') return true
  if (c.inText) return false
  if (lit.bare || lit.turns) return true
  // { name: "tea", qty: 1 } in a list is a quantity, also when one more was added.
  if (c.role === 'data' && Math.abs(c.from) === 1 && !unwritten(root, true)) return false
  if ((lit.begins || c.role === 'seed') && Number.isInteger(c.from) && Math.abs(c.from) <= 1) return true
  return hidden(root, c.leaf)
}

/** Does this number only feed the losing side of a max or min? */
function hidden(root, leaf) {
  const seen = new Set(), stack = [root]
  while (stack.length) {
    const n = stack.pop()
    if (n === leaf || n.t === 'lit' && n.id === leaf.id) return false
    if (seen.has(n)) continue
    seen.add(n)
    stack.push(...(n.t === 'op' && (n.op === 'max' || n.op === 'min') ? n.args.filter(a => a.v === n.v) : kids(n)))
  }
  return true
}

/**
 * "$" + lost: turning $40 into $140 must not write "$1" into the code. New letters or digits typed right against a lost
 * piece belong to that piece, not to the text beside it. `d` is what changed, `parts` the pieces of the whole text.
 */
export function belongsToLost(parts, d) {
  if (d.s !== d.e || !d.mid) return false
  const word = /[\p{L}\p{N}_]/u
  let at = 0
  for (const p of parts) {
    const a = at, b = at += p.v.length
    if (p.t !== 'k' && !(p.num?.d >= LOST)) continue
    if (b === d.s && word.test(p.v[p.v.length - 1]) && word.test(d.mid[0]) || a === d.s && word.test(p.v[0]) && word.test(d.mid[d.mid.length - 1])) return true
  }
  return false
}

const FN = /^(Arrow)?Function/
const keyOf = n => n.type === 'Identifier' || n.type === 'PrivateIdentifier' ? n.name : n.type === 'MemberExpression' ? keyOf(n.computed ? n.object : n.property) : undefined

/** Names that are counted up, added to or otherwise built from their own old value, and names that a loop checks. */
export function scanStarts(ast, src, children) {
  const grown = new Set(), tested = new Set(), text = n => src.slice(n.start, n.end)
  const names = n => { if (n.type === 'Identifier') tested.add(n.name); children(n).forEach(names) }
  ;(function scan(n) {
    if (n.type === 'UpdateExpression') grown.add(keyOf(n.argument))
    else if (n.type === 'AssignmentExpression') {
      if (n.operator === '=' ? n.left.type === 'Identifier' || n.left.type === 'MemberExpression' && text(n.right).includes(text(n.left)) : !/^(&&|\|\||\?\?)=$/.test(n.operator)) grown.add(keyOf(n.left))
    } else if (n.type === 'Property' && !n.computed && !n.shorthand && /^(Binary|Call)Expression$/.test(n.value.type) && text(n.value).includes('.' + n.key.name)) grown.add(n.key.name)
    else if (/^(For|While|DoWhile)Statement$/.test(n.type) && n.test) names(n.test)
    children(n).forEach(scan)
  })(ast)
  grown.delete(undefined)
  /** What the place a number is written in says about it. `direct`: nothing between the two. */
  return (p, direct, child) => {
    switch (p.type) {
      case 'Property': case 'PropertyDefinition': return { begins: grown.has(keyOf(p.key)) }
      case 'VariableDeclarator': return { begins: grown.has(p.id.name), turns: direct && grown.has(p.id.name) && tested.has(p.id.name) }
      case 'AssignmentExpression': { const k = keyOf(p.left); return p.operator === '=' ? { begins: grown.has(k), turns: direct && p.left.type === 'Identifier' && tested.has(k) } : {} }
      case 'AssignmentPattern': return { begins: direct }
      case 'NewExpression': return { begins: direct }
      case 'CallExpression': return { begins: direct || /^reduce(Right)?$/.test(p.callee.property?.name), nil: child === p.arguments[1] && /^reduce(Right)?$/.test(p.callee.property?.name) && !FN.test(child.type), bare: direct && p.callee.type === 'MemberExpression' && p.callee.object.name === 'Math' && !/^(max|min)$/.test(p.callee.property.name) }
    }
    return {}
  }
}
