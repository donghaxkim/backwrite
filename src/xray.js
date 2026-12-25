// Where does each number on the page come from? `program.xray()` says for every shown number whether it is typed in,
// calculated, counted, random, from outside or unknown, where in the source that is, and what was tried to check it.
//
//   trail    One labelled run, off to one side (the same as for a refusal, see explain.js), tells what each number is made of.
//   data     The numbers in the source are changed a bit and the program is run again. Not one by one: with n numbers,
//            2·log2(n) runs are enough for every typed-in number to have seen all the others change while it stayed as it was.
//   checks   `if (x === 5) return 42`: the 42 is typed in, but x has a say in it. Every check is turned round once, to see
//            which numbers it decides, and what would have been there instead.
// Nothing on the real page is touched, and with too little time it says how much was tried.
import { Program, applyEdit } from './core.js'
import { place, snippet } from './explain.js'
import { allLits, kids } from './solve.js'
import { N, u } from './runtime.js'
import { notes } from './xraynotes.js'
import { lineOf, lines, pieces, sentence, verdict, works } from './xraytrail.js'

/** The numbers in a text. One glued to a letter (Q3) is part of a word, and a date or a time is one thing. */
export const numbersIn = text => [...String(text).matchAll(/\d{4}-\d\d?-\d\d?|\d{1,2}([/.])\d{1,2}\1\d{4}|\d{1,2}:\d\d(?::\d\d)?|(?<![\p{L}\d_])(?:\d{1,3}(?:\.\d{3})+,\d\d?(?!\d)|\d+,(?:\d\d(?![\d,])|\d(?=\s?%))|(?:\d{1,3}(?:[,\u202f\u00a0]\d{3})+(?!\d)|\d{1,2}(?:,\d\d)+,\d{3}(?!\d)|\d+)(?:\.\d+)?)/gu)].map(m => ({ text: m[0], at: m.index }))
/** What it says: 1,200.50 and 1.200,50 are the same amount, and 12,50,000 is written the Indian way. */
const amount = t => /[-:/]|\..*\..*\d{4}/.test(t) ? NaN : Number(/,\d\d?$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t.replace(/[,\u202f\u00a0]/g, ''))
const sign = (t, at) => /(^|[\s(:$€£¥])[-−]\s?(?:[A-Z]{0,3}[$€£¥₹]\s?)?$/.test(t.slice(0, at)) ? -1 : 1
const SHOWN = /^(text|log|return)$/, FN = /Function(Expression|Declaration)$/
const kidsOf = n => { const out = []; for (const k in n) { const v = n[k]; for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === 'string') out.push(c) } return out }

/** The outputs of a run that hold a number, each number apart. */
function numbers(p, only) {
  const out = []
  for (const o of [...p.outputs.values(), ...p.blind.values()]) {
    if (only !== undefined && o.key !== only || !SHOWN.test(o.kind) || o.el && o.el.isConnected === false || o.el && hidden(o.el)) continue
    const text = String(u(o.value) ?? ''); if (typeof o.value === 'object' && o.value !== null && !(o.value instanceof N)) continue
    numbersIn(text).flatMap(m => apart(o.node, m)).forEach((m, i) => out.push({ o, key: o.key, nth: i, text, shows: m.text, at: m.at, value: amount(m.text) * sign(text, m.at) }))
  }
  return out
}
/** `(${x},${y})` reads like 0,80 but shows two numbers: the comma was put between two different ones. */
function apart(node, m) {
  if (!(node instanceof N) || !/^\d+,\d+$/.test(m.text)) return [m]
  const at = m.text.indexOf(','), [a, b] = [[m.at, m.at + at], [m.at + at + 1, m.at + m.text.length]].map(([s, e]) => attempt(() => pieces(node, s, e)) || []), one = l => l.length === 1 && (l[0].num || l[0].lit)
  return one(a) && one(b) && one(a) !== one(b) ? m.text.split(',').map((text, i) => ({ text, at: m.at + (i ? at + 1 : 0) })) : [m]
}
const hidden = el => !!(el.nodeType === 1 ? el : el.parentNode)?.closest?.('script,style,template,title,option,noscript')

/** Numbers that were in the page's HTML before the program ran. `known` are the elements the program wrote to. */
function given(p, first, known) {
  const doc = p.page; if (!doc?.body || first == null) return []
  const d = doc.implementation.createHTMLDocument(''); d.body.innerHTML = first
  const texts = root => { const w = doc.createTreeWalker(root, 4), l = []; let n; while ((n = w.nextNode())) if (n.data.trim() && !hidden(n)) l.push(n); return l }
  const was = new Set(texts(d.body).map(n => n.data.trim())), out = []; let k = 0
  for (const n of texts(doc.body)) {
    if (known.has(n) || known.has(n.parentNode)) continue
    const mine = was.has(n.data.trim())
    numbersIn(n.data).forEach((m, i) => {
      const s = first.indexOf(n.data), sure = mine && s >= 0 && first.indexOf(n.data, s + 1) < 0, start = s + m.at
      out.push({ el: n, key: 'html:' + k, nth: i, text: n.data, shows: m.text, at: m.at, value: amount(m.text) * sign(n.data, m.at), ...(mine ? { kind: 'typed', ids: [], odd: [], from: [{ html: true, ...(sure && { line: lineOf(first, start), start, end: start + m.text.length }), text: m.text }] } : { kind: 'unknown', from: [], ids: [], why: 'Backwrite did not see the code write it' }) })
    }); k++
  }
  return out
}

// ---- which numbers in the source are data ----
const HOW = /^(toFixed|toPrecision|toLocaleString|toString|padStart|padEnd|slice|substring|substr|setTimeout|setInterval|repeat|parseInt|NumberFormat|DateTimeFormat|format|charAt|at|splice|createElement\w*|setAttribute\w*|querySelector\w*|getContext|animate|scrollTo|add|push|log)$/
const LOOKS = /(digits|width|height|size|margin|padding|radius|opacity|index|delay|duration|speed|ease|color|zoom|font|stroke|dash|angle|\.[xyzr]\d?$)/i
/** Numbers to change: the ones that go in, not those that say how to work something out or how it looks. */
function dataOf(p) {
  const at = new Map(p.lits.map(l => [l.start, l])), skip = new Set()
  ;(function walk(n, inside) {
    if (n.type === 'CallExpression' || n.type === 'NewExpression') {
      const f = n.callee, name = f.type === 'MemberExpression' ? f.property.name : f.name, how = HOW.test(name || '') && name !== 'push' && name !== 'add' && name !== 'log'
      walk(f, inside); for (const a of n.arguments) walk(a, inside || how || f.type === 'MemberExpression' && /^(Literal|UnaryExpression)$/.test(a.type) && !/^(push|unshift|set|add|log|of|concat)$/.test(name)); return
    }
    if (inside && at.has(n.start) && /^(Literal|UnaryExpression)$/.test(n.type)) skip.add(at.get(n.start).id)
    if (FN.test(n.type)) inside = false
    kidsOf(n).forEach(c => walk(c, inside))
  })(p.ast, false)
  // Texts that a number is read out of, such as the lines of a table. Every step is seen once, however many numbers share it.
  const texts = new Set(), seen = new Set(), stack = [...p.outputs.values()].map(o => o.node).filter(Boolean)
  while (stack.length) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (n.t === 'parse') for (const id of allLits(n)) texts.add(id); stack.push(...kids(n)) }
  return p.lits.filter(l => l.kind === 'num' ? typeof l.value === 'number' && !works(l) && !skip.has(l.id) && !LOOKS.test((l.label || '').match(/\.?[^.]*$/)[0]) : texts.has(l.id) && /\d/.test(l.raw))
}
/** A bit more, and not the same bit for each, so that two changes don't cancel out. */
const more = (v, i, big) => { const f = big ? 2.3 : 1.08 + 0.32 * ((i * 0.618034) % 1), x = v * f; return v === 0 ? 1 + i % 3 : Number.isInteger(v) ? (Math.round(x) === v ? v + Math.sign(v) : Math.round(x)) : Number(x.toFixed((String(v).split('.')[1] || '').length + 1)) }
function changed(source, list) {
  for (const [l, i, big] of [...list].sort((a, b) => b[0].start - a[0].start)) {
    const text = l.kind === 'num' ? (x => x < 0 && l.tight ? `(${x})` : String(x))(more(l.value, i, big)) : (k => (l.write ?? (x => x))((l.write ? l.value : l.raw).replace(/\d{4}-\d\d-\d\d|(?<![\p{L}\d_.])\d+(?:\.\d+)?(?![\p{L}\d_])/gu, m => /-/.test(m) ? m : String(more(Number(m), i + k++, big)))))(0)
    source = applyEdit(source, { start: l.start, end: l.end, text })
  }
  return source
}

/** Every check that stands in the way of a literal: `if`, `? :`, `case`, `&&`, `||`, and an earlier `if (...) return`. */
function checksOf(p, start) {
  const path = []; let n = p.ast
  while (n) { path.push(n); n = kidsOf(n).find(c => c.start <= start && c.end > start) }
  const out = [], add = (at, how) => { if (!(at.start <= start && at.end > start)) out.push({ start: at.start, end: at.end, how, test: at }) }
  const leaves = s => s && (/^(Return|Throw|Continue|Break)Statement$/.test(s.type) || s.type === 'BlockStatement' && s.body.some(leaves))
  for (let i = path.length - 1; i > 0; i--) {
    const c = path[i], up = path[i - 1]
    if (FN.test(c.type)) break
    if (up.type === 'IfStatement' || up.type === 'ConditionalExpression') add(up.test, c === up.consequent)
    else if (up.type === 'LogicalExpression' && c === up.right) add(up.left, up.operator === '&&')
    else if (up.type === 'SwitchCase' && up.test) add(up.test, 'case')
    else if (up.body && Array.isArray(up.body)) for (const s of up.body) { if (s === c) break; if (s.type === 'IfStatement' && !s.alternate && leaves(s.consequent)) add(s.test, false) }
  }
  return out
}
/** Tests of loops: turning those round says nothing about a number. */
function loopTests(ast) { const out = new Set(); (function walk(n) { if (/^(For|While|DoWhile)Statement$/.test(n.type) && n.test) (function inner(t) { out.add(t.start + ':' + t.end); kidsOf(t).forEach(inner) })(n.test); kidsOf(n).forEach(walk) })(ast); return out }

/**
 * Facts about every number that the program shows. `key` limits it to one output.
 * { numbers: [{ key, nth, text, shows, value, kind, says, from, made, checks, moves, notes }], tried: { runs, changed, of, checks, done }, late }
 * `ms` is the most time the extra runs may take (default 1500; 0 for none).
 */
Program.prototype.xray = function (key, { ms = 1500 } = {}) {
  if (key !== null && typeof key === 'object') { ms = key.ms ?? ms; key = undefined }
  const own = key === undefined ? undefined : typeof key === 'string' && key.startsWith('html:') ? key : this.find(key)?.key
  if (key !== undefined && own === undefined) return { numbers: [], tried: { runs: 0, changed: 0, of: 0, checks: 0, done: true }, late: this.late }
  const p = attempt(() => this.labelled()), from = p && !p.error === !this.error ? p : null
  const items = [], until = Date.now() + ms
  // The labelled run tells most. What it doesn't have (written later, by a click or a timer) is read from this run's own trail.
  const seen = new Set()
  if (from) for (const x of numbers(from)) { const mine = this.find(x.key); if (mine && String(u(mine.value)) === x.text || x.o.kind === 'return' && !mine) { items.push(judge(from, x)); seen.add(x.key) } }
  for (const x of numbers(this)) if (!seen.has(x.key)) { const y = judge(this, x); items.push(y); if (y.kind === 'unknown' && !y.via && from && !x.o.late) y.why = 'it came out differently when the program was run a second time' }
  const known = new Set((from ? [...from.outputs.values(), ...from.blind.values()] : []).filter(o => o.kind === 'text').map(o => o.el))
  if (from?.page?.body && this.opts.root && !this.opts.build?.page) items.push(...given(from, this.opts.page?.() ?? null, known))
  order(items)

  const tried = { runs: 0, changed: 0, of: 0, checks: 0, done: true }
  if (from && ms > 0) { try { experiment(this, from, items, tried, until) } catch (e) { tried.done = false; tried.failed = String(e?.message ?? e) } } else tried.done = false
  const facts = attempt(() => notes(items, from || this)) || new Map()
  const out = items.filter(x => own === undefined || x.key === own).map(x => finish(this, x, facts.get(x)))
  return { numbers: out, tried, late: this.late }
}
/** Where one output comes from, for people and tools: { key, value, says, numbers } as plain JSON. */
Program.prototype.origin = function (key, how) {
  const html = typeof key === 'string' && key.startsWith('html:'), o = html ? null : this.find(key), x = this.xray(html ? key : o?.key ?? key, how)
  if (!o && !x.numbers.length) return null
  const says = x.numbers.length ? x.numbers.map(n => x.numbers.length > 1 ? `${n.shows}: ${n.says}` : n.says).join(' ') : attempt(() => { const p = this.labelled(), e = p?.find(o.key), v = e?.node && verdict(p, e.node, 0, String(e.value).length); return v && sentence({ ...v, shows: String(e.value) }, p.source) }) || 'Backwrite can\'t tell where this comes from.'
  return JSON.parse(JSON.stringify({ key: o?.key ?? key, value: o ? u(o.value) : x.numbers[0].text, says, numbers: x.numbers, tried: x.tried }))
}

const attempt = f => { try { return f() } catch { return null } }
const PLAIN = { from: [], ids: [], odd: [] }
function judge(p, x) {
  const node = x.o.node, v = node instanceof N && !x.o.blind ? attempt(() => verdict(p, node, x.at, x.at + x.shows.length)) : null
  return { ...x, el: x.o.el, site: x.o.site, ...PLAIN, ...(v || { kind: 'unknown', why: 'it reached the page without a trail' }) }
}
/** As they stand on the page, or in the order they were printed. */
function order(items) {
  const el = x => x.el?.nodeType ? x.el : null
  items.sort((a, b) => el(a) && el(b) && a.el !== b.el && a.el.ownerDocument === b.el.ownerDocument ? (a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1) : a.el === b.el && a.key === b.key ? a.nth - b.nth : 0)
}

// ---- trying ----
function experiment(self, p, items, tried, until) {
  const data = dataOf(p), index = new Map(data.map((l, i) => [l.id, i])), base = new Map(items.map(x => [x, x])), all = items.filter(x => x.o)
  const time = cost => Date.now() + cost < until
  let cost = p.took || 1
  const go = (source, force) => { const t = Date.now(), q = attempt(() => self.labelled(source, force)); cost = Math.max(cost, Date.now() - t); tried.runs++; return q && !q.error === !p.error ? q : null }
  const done = new Set(), read = q => { const m = new Map(); for (const x of numbers(q)) m.set(x.key + '#' + x.nth, x); return m }
  tried.of = data.length
  for (const x of all) { x.stood = new Set(); x.left = new Set(); x.went = false }
  /** How did each number do in this run, in which the numbers of `list` were changed? */
  const look = (q, list) => {
    const now = read(q), ids = new Set(list.map(l => l.id)); for (const i of ids) done.add(i)
    for (const x of all) {
      const y = now.get(x.key + '#' + x.nth), typed = x.kind === 'typed', own = x.ids.some(i => ids.has(i))
      if (!typed) { if (own && (!y || y.shows !== x.shows)) x.went = true; else if (own) x.quiet = (x.quiet || 0) + 1; continue }
      if (own) continue
      // A row that moved to another place is still there.
      if (y?.shows === x.shows || [...now.values()].some(z => z.o.site === x.site && z.shows === x.shows && z.o.node && x.ids.length && x.ids.every(i => attempt(() => allLits(z.o.node).has(i))))) for (const i of ids) x.stood.add(i)
      else x.left.add(ids)
    }
  }
  if (data.length > 1) {
    const bits = Math.ceil(Math.log2(data.length))
    for (let b = 0; b < bits; b++) for (const side of [0, 1]) {
      if (!time(cost)) { tried.done = false; break }
      const list = data.filter((l, i) => (i >> b & 1) === side), q = go(changed(p.source, list.map(l => [l, index.get(l.id)])))
      if (q) look(q, list); else tried.broke = (tried.broke || 0) + 1
    }
  } else if (data.length) { const q = time(cost) && go(changed(p.source, [[data[0], 0]])); if (q) look(q, data); else tried.done = false }
  // A calculated number that stood still each time gets one larger push: a small change can drown in the rounding.
  const still = all.filter(x => x.kind === 'calculated' && !x.went && x.ids.some(i => index.has(i)))
  if (still.length && time(cost)) { const list = data.filter(l => still.some(x => x.ids.includes(l.id))), q = go(changed(p.source, list.map(l => [l, index.get(l.id), true]))); if (q) { look(q, list); for (const x of still) x.pushed = true } }
  tried.changed = done.size
  // Which one moved a typed-in number? One at a time, for as long as there is time.
  const tests = new Map()
  for (const x of all) if (x.left?.size) {
    const could = data.filter(l => [...x.left].some(s => s.has(l.id)) && !x.stood.has(l.id)); x.movers = []
    for (const l of could.slice(0, 8)) {
      if (!tests.has(l.id)) { if (!time(cost)) { tried.done = false; break } const q = go(changed(p.source, [[l, index.get(l.id), false]])); tests.set(l.id, q && read(q)) }
      const now = tests.get(l.id), y = now?.get(x.key + '#' + x.nth); if (now && y?.shows !== x.shows) x.movers.push(l); else if (now) x.stood.add(l.id)
    }
  }
  // Turn every check round once. Those that stand around a typed-in number come first.
  const typed = all.filter(x => x.kind === 'typed'), loops = loopTests(p.ast)
  for (const x of typed) x.checks = [...new Map(x.from.filter(f => !f.html).flatMap(f => checksOf(p, f.start)).map(c => [c.start, c])).values()].slice(0, 6).map(c => ({ ...place(p.source, c), how: c.how }))
  const near = new Set(typed.flatMap(x => (x.checks || []).map(c => c.start))), turns = typed.length ? [...p.choices].filter(([k, c]) => c.at && c.seq.length && k[0] === 'm' && !loops.has(c.at.start + ':' + c.at.end)) : []
  turns.sort((a, b) => near.has(b[1].at.start) - near.has(a[1].at.start))
  const cases = [...new Map(typed.flatMap(x => (x.checks || []).filter(c => c.how === 'case')).map(c => [c.start, c])).values()].map(at => [at, p.lits.find(l => l.start === at.start && l.end === at.end)]).filter(([, l]) => l)
  for (const [k, c] of [...cases.map(([at, l]) => [null, { at, seq: ['case'], l }]), ...turns.slice(0, 24)]) {
    if (!time(cost)) { tried.done = false; break }
    // A `case` can't be turned round, but it can be made to fit nothing.
    const q = c.l ? go(applyEdit(p.source, { ...c.at, text: c.l.kind === 'num' ? String(c.l.value + 987654321) : JSON.stringify(c.l.value + '\u0001') })) : go(p.source, new Map([[k, c.seq.map(v => !v)]])); if (!q) continue
    tried.checks++
    const now = read(q)
    for (const x of typed) {
      const y = now.get(x.key + '#' + x.nth), hit = x.checks.find(h => h.start >= c.at.start && h.start < c.at.end || h.start <= c.at.start && h.end >= c.at.end)
      if (!y || y.shows === x.shows || y.text.replace(y.shows, '') !== x.text.replace(x.shows, '')) continue
      const v = attempt(() => verdict(q, y.o.node, y.at, y.at + y.shows.length)); if (v?.kind === 'typed' && v.ids.join() === x.ids.join()) continue
      const other = { shows: y.shows, value: y.value, kind: v?.kind || 'unknown', ...(v?.is && { is: v.is }), ...(v?.from?.[0]?.label && { label: v.from[0].label }) }
      if (hit) hit.else ??= other; else x.checks.push({ ...place(p.source, c.at), how: c.seq[0], else: other })
    }
  }
}

// ---- the answer ----
/** `rate` or one of 3 other numbers: what was changed, one at a time, and moved it. */
const movers = by => { const named = [...new Set(by.filter(l => l.label).map(l => `\`${l.label}\``))], shown = named.slice(0, 3), left = named.length - shown.length + by.filter(l => !l.label).length; return [...shown, ...(left ? [left === 1 ? shown.length ? 'another number' : 'a number' : `one of ${left} ${shown.length ? 'other ' : ''}numbers`] : [])].join(' or ') }
const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`
function finish(self, x, facts) {
  const says = [sentence(x, self.source)], checks = (x.checks || []).map(({ test, ...c }) => c), moves = !x.o ? null : x.kind === 'typed' ? { changed: x.stood?.size || 0, moved: !!x.movers?.length, by: (x.movers || []).map(l => ({ label: l.label, line: lineOf(self.source, l.start) })) } : x.kind === 'calculated' || x.kind === 'mixed' ? { moved: !!x.went, tried: !!(x.went || x.quiet) } : null
  if (x.kind === 'typed' && !x.limit) {
    const c = checks.find(c => c.else) || checks[0]
    if (c) says.push(c.how === 'case' ? `It is chosen by the \`case\` on line ${c.line}${c.else ? `. Without it, it would say ${c.else.shows}${c.else.kind === 'calculated' ? ', calculated' : ''}` : ''}.` : `It is chosen by a check on line ${c.line}, ${snippet(c.text)}${c.else ? `. The other way round, it would say ${c.else.shows}${c.else.kind === 'calculated' ? ', calculated' : c.else.kind === 'typed' ? ', also typed in' : ''}` : ''}.`)
    if (moves?.by.length) says.push(`It changes when ${movers(moves.by)} (${lines(moves.by.map(l => l.line))}) changes.`)
    else if (moves?.changed && !x.left?.size) says.push(`It stayed the same when ${moves.changed === 1 ? 'another number in the code was' : `${moves.changed} other numbers in the code were`} changed.`)
  }
  if (x.kind === 'calculated' && x.quiet && !x.went && x.pushed) says.push(`It stayed the same when ${x.from.length === 1 ? 'that was' : 'those were'} changed.`)
  const el = x.el && (x.o ? self.find(x.key)?.el : live(self, x.el)), n = {
    key: x.key, nth: x.nth, text: x.text, shows: x.shows, at: x.at, value: x.value, kind: x.kind, says: says.join(' '), from: x.from,
    ...(x.made && { made: x.made }), ...(x.is && { formula: x.is }), ...(x.limit && { limit: x.limit }), ...(checks.length && { checks }), ...(moves && { moves }), notes: facts || [],
  }
  for (const k of ['split', 'constant', 'dropped', 'alone', 'scaled']) if (x[k]) n[k] = true
  Object.defineProperty(n, 'el', { value: el || null, enumerable: false })
  return n
}
/** The same place on the real page: the page off to one side was built from the same HTML. */
function live(self, el) {
  const way = [], root = self.opts.root; let n = el
  const top = el.ownerDocument.body, stop = root === root.ownerDocument.body ? top : top.firstChild
  while (n && n !== stop) { way.unshift([...n.parentNode.childNodes].indexOf(n)); n = n.parentNode }
  let at = root; for (const i of way) at = at?.childNodes[i]
  return at?.data === el.data ? at : null
}
