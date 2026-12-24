// One change that explains several: "25C is 77F" to "30C is 86F" is one temperature, and every
// "-" in "1-4-9" is one separator. Pieces that don't depend on a literal can't be moved by it, so
// for each literal they pin down where the other pieces must sit in the new text. What it finds is
// only ever a proposal: the edit still has to run and show the new text exactly.
import { N, cat } from './runtime.js'
import { readBack, respell } from './formats.js'
import { typedBig } from './bigint.js'
import { depth, diff, human, kids, leaves, plan, solveLeaf, textGoals, textSource, unwritten } from './solve.js'

const STEPS = 3000, WAYS = 8, WORK = 2e6

/** Like `flat`, but keeps empty pieces: join("") has a separator too. */
function pieces(root) {
  const out = [], stack = [root]
  while (stack.length) { const x = stack.pop(); if (x.t === 'cat') for (let i = x.parts.length - 1; i >= 0; i--) stack.push(x.parts[i]); else out.push(x) }
  return out
}
function literals(roots) {
  const seen = new Set(), out = new Map(), stack = [...roots]
  while (stack.length) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (n.t === 'lit') out.set(n.id, n); stack.push(...kids(n)) }
  return { out, size: seen.size }
}

/** Ways to cut `text` so that the fixed strings stay where they are: gaps[i] sits between fixed[i] and fixed[i + 1]. */
function cuts(gaps, fixed, text) {
  const n = gaps.length, head = fixed[0], tail = fixed[n], stop = text.length - tail.length, ways = []
  if (!text.startsWith(head) || !text.endsWith(tail) || stop < head.length) return ways
  let at = head.length
  for (let i = 1; i < n; i++) { at = text.indexOf(fixed[i], at); if (at < 0) return ways; at += fixed[i].length }
  if (at > stop) return ways
  let steps = 0
  // Deep joins are common (hundreds of rows), so this keeps its own stack.
  const got = new Array(n), said = new Map(), stack = [], ends = (i, from) => {
    if (i === n - 1) return [stop]
    const old = gaps[i].v.length, was = said.get(gaps[i].key), list = []
    if (was !== undefined) return text.startsWith(fixed[i + 1], from + was.length) ? [from + was.length] : []
    for (let e = text.indexOf(fixed[i + 1], from); e >= 0 && e <= stop && list.length < 12; e = text.indexOf(fixed[i + 1], e + 1)) { list.push(e); if (++steps > STEPS) break }
    return list.sort((a, b) => Math.abs(a - from - old) - Math.abs(b - from - old))
  }
  stack.push({ from: head.length, list: ends(0, head.length), k: 0, own: false })
  while (stack.length && ways.length < WAYS && ++steps < STEPS) {
    const i = stack.length - 1, top = stack[i], gap = gaps[i]
    if (top.own) { said.delete(gap.key); top.own = false }
    if (top.k === top.list.length) { stack.pop(); continue }
    const e = top.list[top.k++], want = text.slice(top.from, e)
    if (e < top.from || said.has(gap.key) && said.get(gap.key) !== want || !gap.fits(want)) continue
    if (!said.has(gap.key)) { said.set(gap.key, want); top.own = true }
    got[i] = want
    if (i === n - 1) { ways.push(got.slice()); continue }
    const from = e + fixed[i + 1].length
    stack.push({ from, list: ends(i + 1, from), k: 0, own: false })
  }
  return ways
}

/** Goals for literals that would each, changed alone, turn the whole of `root` into `text`. */
export function together(root, text) {
  const parts = pieces(root), d = diff(root.v, text), front = [], back = []
  let at = 0
  for (const p of parts) { const a = at, b = at += p.v.length; if (a <= d.s && b >= d.s) front.push(p); if (a <= d.e && b >= d.e) back.push(p) }
  // Whatever explains it all must feed both the first and the last thing that changed.
  const one = literals(front), two = literals(back).out, both = [...one.out.values()].filter(l => two.has(l.id))
  if (!both.length) return []
  const most = Math.max(4, Math.min(200, WORK / literals([root]).size | 0)), exact = [], maybe = []
  for (const lit of both.slice(0, most)) {
    const word = typeof lit.v === 'string', p = plan(root, lit), gaps = [], fixed = ['']
    let moving = 0
    for (const x of parts) {
      if (!p.isDep(x)) { fixed[fixed.length - 1] += x.v; continue }
      moving++
      // Neighbours cut from one text ("n".toUpperCase() + "ew") are read as one.
      if (word && gaps.length && !fixed[fixed.length - 1]) { gaps[gaps.length - 1].of.push(x); continue }
      gaps.push({ of: [x] }); fixed.push('')
    }
    if (moving < 2) continue
    for (const g of gaps) {
      const x = g.node = g.of.length > 1 ? cat(g.of) : g.of[0]
      g.v = x.v; g.key = x.t === 'lit' ? x.id : g.of.length > 1 ? g : x.t === 'fmt' && x.plain ? x.num : x
      g.fits = x.t !== 'fmt' ? () => true : x.plain ? w => w !== '' && String(typeof x.num.v === 'bigint' ? typedBig(w) : human(w)) === w : (seen => w => { if (!seen.has(w)) seen.set(w, readBack(x.f, w) !== null); return seen.get(w) })(new Map())
    }
    const works = x => p.run(x) === text, seen = new Set()
    const add = (x, more, far) => {
      if (x === null || x === undefined || x === lit.v || seen.has(x)) return
      seen.add(x)
      const goal = word ? { lit, text: x } : { leaf: lit, to: x, ...more }
      if (works(x)) exact.push(goal); else maybe.push({ goal: { ...goal, guess: true }, far })
    }
    // The same literal, unchanged, k times over: its new length is plain arithmetic.
    const only = parts.filter(x => p.isDep(x))
    if (word && only.every(x => x === only[0] || x.t === 'lit')) {
      const size = lit.v.length + (text.length - root.v.length) / only.length
      if (Number.isInteger(size) && size >= 0 && text.startsWith(fixed[0])) { const x = text.slice(fixed[0].length, fixed[0].length + size); if (works(x)) { add(x); continue } }
    }
    for (const way of cuts(gaps, fixed, text)) {
      const ends = [...new Map(gaps.map((g, i) => [g.key, { x: g.node, want: way[i] }])).values()].filter(e => e.want !== e.x.v)
      // The first and last to move, then the one written with the most digits: it says the most about the number behind it.
      const tries = [...new Set([ends[0], ends[ends.length - 1], ends.reduce((a, b) => b && (!a || b.want.length > a.want.length) ? b : a, null)])].filter(Boolean)
      for (const { x, want } of tries) for (const g of textGoals(x, want)) {
        if (g.lit) { if (word && g.lit.id === lit.id) add(g.text, null, depth(x, lit)); continue }
        for (const leaf of word ? leaves(g.num).filter(l => l.t === 'parse' && textSource(l.str)?.id === lit.id) : [lit]) {
          // The number may be shown rounded here and in full elsewhere, so look for one that suits every piece first.
          const change = y => leaf === lit ? y : inside(leaf, y)
          let y = solveLeaf(g.num, leaf, g.target, g.accept, y => works(change(y)))
          if (y === null) y = solveLeaf(g.num, leaf, g.target, g.accept)
          if (y !== null && y !== leaf.v) add(change(y), { num: ends.map(e => e.x.num).find(q => q && unwritten(q)) || g.num, target: g.target, accept: () => false }, depth(x, lit))
        }
      }
    }
  }
  // A branch or a loop may move, so replaying isn't the last word. Without an exact answer, let a few be run for real.
  return exact.length ? exact : maybe.sort((a, b) => a.far - b.far).slice(0, 4).map(m => m.goal)
}

/** The text a number was read from, with another number in it. */
function inside(leaf, y) {
  const s = respell(leaf.str.v, y, leaf.f)
  return s === null ? undefined : textGoals(leaf.str, s)[0]?.text
}
