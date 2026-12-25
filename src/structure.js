// Removing and duplicating whole rows. Everything else in backwrite changes a value; this changes a list.
//
// 1. Which row? Every number and word on the page has a trail to literals. A literal sits inside an
//    element of an array (or on one line of a text table). The row is the one element this item leans on
//    and its neighbours do not.
// 2. Try it out of sight, on a detached page, and compare item by item (see `compare`).
// 3. Only then run it for real, compare again, and run the untouched plain program too.
import { Program, run } from './core.js'
import { N } from './runtime.js'

// A name read back from an object or a Set can stand for several rows, so it does not count as belonging to one.
const kids = n => n.t === 'key' ? [] : n.args || n.parts || (n.num ? [n.num] : n.str ? [n.str] : n.src ? [n.src] : [])
const memo = f => { const m = new WeakMap(); return x => { if (!m.has(x)) m.set(x, f(x)); return m.get(x) } }
const within = (a, b) => a.start >= b.start && a.end <= b.end
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`

// ---- lists in the source ----
/** Every array literal, and every text literal with several lines, as { start, end, els }. */
const listsOf = memo(p => {
  const src = p.source, out = []
  const wide = ({ start, end }) => { // include brackets around the element
    for (;;) { let a = start - 1, b = end; while (/\s/.test(src[a])) a--; while (/\s/.test(src[b])) b++; if (src[a] !== '(' || src[b] !== ')') return { start, end }; start = a; end = b + 1 }
  }
  const visit = (n, name, parent) => {
    if (n.type === 'VariableDeclarator') name = n.id.name || ''
    if (n.type === 'Property') name = n.key.name ?? String(n.key.value ?? '')
    if (n.type === 'ArrayExpression' && n.elements.length && n.elements.every(Boolean)) {
      const same = parent?.type === 'ArrayExpression' && parent.elements.length > 1 && n.elements.length > 1 && parent.elements.every(e => e?.type === 'ArrayExpression' && e.elements.length === n.elements.length)
      out.push({ kind: 'array', start: n.start, end: n.end, name, record: same, els: n.elements.map(wide) })
    }
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) { for (const x of v) if (x && typeof x.type === 'string') visit(x, name, n) } else if (v && typeof v.type === 'string') visit(v, name, n) }
  }
  visit(p.ast, '', null)
  for (const l of p.lits) {
    if (l.kind === 'num' || l.kind === 'key' || l.html || !l.value?.includes('\n') || l.value.includes('<') || l.raw.includes('\\\\')) continue
    if (l.kind === 'tpl' && (src[l.start - 1] !== '`' || src[l.end] !== '`')) continue
    const a = l.kind === 'tpl' ? l.start : l.start + 1, b = l.kind === 'tpl' ? l.end : l.end - 1
    const els = [], re = /\\n|\r?\n/g, raw = src.slice(a, b); let at = 0, v = 0, m
    const values = l.value.split('\n'), add = e => { const t = values[els.length] ?? ''; els.push({ start: a + at, end: a + e, vs: v, ve: v + t.length }); v += t.length + 1 }
    while ((m = re.exec(raw))) { add(m.index); at = re.lastIndex }
    add(raw.length)
    if (els.length === values.length) out.push({ kind: 'lines', start: l.start, end: l.end, name: l.label || src.slice(0, a).match(/([\w$]+)\s*=\s*[`'"]$/)?.[1] || '', lit: l.id, els })
  }
  return out.sort((x, y) => x.end - x.start - (y.end - y.start))
})
const homes = memo(p => {
  const lists = listsOf(p), seen = new Map()
  /** The [list, element index] pairs that a source position sits in. */
  return pos => {
    if (!seen.has(pos)) seen.set(pos, lists.flatMap(l => { if (pos < l.start || pos >= l.end) return []; const k = l.els.findIndex(e => pos >= e.start && (pos < e.end || pos === e.start)); return k < 0 ? [] : [[l, k]] }))
    return seen.get(pos)
  }
})

/** Source positions a value came from, and by how many routes. */
function trail(p, root) {
  const order = [], seen = new Set(), stack = [[root, 0]], count = new Map([[root, 1]]), out = new Map()
  if (!(root instanceof N)) return out
  const lines = new Map(listsOf(p).filter(l => l.kind === 'lines').map(l => [l.lit, l]))
  while (stack.length) {
    const top = stack[stack.length - 1], [n, i] = top
    if (!i && seen.has(n)) { stack.pop(); continue }
    seen.add(n)
    const ks = kids(n)
    if (i < ks.length) { top[1]++; if (!seen.has(ks[i])) stack.push([ks[i], 0]) } else { order.push(n); stack.pop() }
  }
  const add = (pos, c) => out.set(pos, Math.min((out.get(pos) || 0) + c, 1e9))
  for (const n of order.reverse()) {
    let from = n.t === 'sub' ? n.src : null
    while (from?.t === 'cat' && from.parts.length === 1) from = from.parts[0]
    const c = count.get(n), table = from?.t === 'lit' && lines.get(from.id)
    if (!c) continue // only reached through a line of a text table
    if (table) { for (const e of table.els) if (e.vs < n.e && e.ve > n.s) add(e.start, c); continue }
    if (n.t === 'lit') { const l = lines.get(n.id); if (l) l.els.forEach(e => add(e.start, c)); else add(p.lits[n.id].start, c) }
    for (const k of kids(n)) count.set(k, Math.min((count.get(k) || 0) + c, 1e9))
  }
  return out
}

// ---- items in the output ----
const mask = s => String(s).replace(/[-+]?\d[\d.,]*/g, '#').replace(/\s+/g, ' ').trim()
const rootOf = p => p.opts.root
const pathOf = (el, root) => { const path = []; for (; el !== root; el = el.parentNode) { if (!el?.parentNode) return null; path.unshift([...el.parentNode.children].indexOf(el)) } return path }
const follow = (path, root) => path.reduce((e, i) => e?.children[i], root)
const RULE = /^(br|hr|script|style)$/i

/** The items next to each other in one place: children of an element, printed lines, or a returned array. */
function look(p, where) {
  const items = []
  const item = (tag, more) => { const x = { tag, uses: new Map(), text: new Set(), free: '', ...more }; items.push(x); return x }
  const rooted = n => trail(p, n).size > 0
  const feed = (x, node, plain) => { for (const [pos, c] of trail(p, node)) { x.uses.set(pos, (x.uses.get(pos) || 0) + c); if (!plain) x.text.add(pos) } }
  if (where.kind === 'log') for (const o of p.logged) { const x = item('log ' + o.site, { key: o.key }); if (o.node && rooted(o.node)) feed(x, o.node); else x.free = mask(o.value) }
  if (where.kind === 'return') {
    let v = p.traced; for (const k of where.path) v = v?.[k]
    if (!Array.isArray(v)) return null
    const base = ['return', ...where.path].join('.') + '.'
    v.forEach((_, i) => { const x = item('row', { key: base + i }); for (const [k, o] of p.outputs) if (k === base + i || k.startsWith(base + i + '.')) feed(x, o.node) })
  }
  if (where.kind === 'page') {
    const box = follow(where.path, rootOf(p)); if (!box) return null
    const byEl = new Map(), latest = new Map()
    for (const el of box.children) if (!RULE.test(el.localName)) byEl.set(el, item(el.localName, { el }))
    for (const o of p.outputs.values()) {
      if (!o.el || o.node && !rooted(o.node)) continue
      let e = o.el; while (e && e.parentNode !== box) e = e.parentNode
      if (!byEl.has(e)) continue
      if (!latest.has(o.el)) latest.set(o.el, new Map())
      latest.get(o.el).set(o.kind + o.name, [byEl.get(e), o])
    }
    for (const m of latest.values()) for (const [x, o] of m.values()) if (o.node) feed(x, o.node, o.kind !== 'text')
    for (const x of items) { const w = x.el.ownerDocument.createTreeWalker(x.el, 4); let t; while ((t = w.nextNode())) if (!latest.get(t)?.has('textundefined') && !latest.get(t.parentNode)?.has('textundefined')) x.free += mask(t.data) + ' ' }
  }
  const home = homes(p), owners = new Map(), litAt = new Map(p.lits.map(l => [l.start, l]))
  for (const x of items) { x.by = new Map(); x.shape = new Set(); for (const [pos, c] of x.uses) { const h = home(pos); if (!h.length) x.shape.add(pos); for (const [l, k] of h) { if (!x.by.has(l)) x.by.set(l, []); x.by.get(l).push([pos, k, c]) } } }
  const lists = listsOf(p).filter(l => items.some(x => x.by.has(l)))
  /** Words used only in attributes, such as a palette. They may follow position rather than the row. */
  const deco = memo(l => l.kind === 'array' && items.every(x => (x.by.get(l) || []).every(([pos]) => { const t = litAt.get(pos); return t && t.kind === 'str' && !(parseFloat(t.value) === +t.value) && !x.text.has(pos) })))
  /** For each item, the index of the one element of `l` it stands for; -1 none, -2 unclear. */
  const own = l => {
    if (owners.has(l)) return owners.get(l)
    const peers = new Map()
    for (const x of items) if (x.by.has(l)) { if (!peers.has(x.tag)) peers.set(x.tag, []); peers.get(x.tag).push(x) }
    const users = new Map(), least = new Map()
    for (const [tag, list] of peers) { const n = new Map(); for (const x of list) for (const [pos] of x.by.get(l)) n.set(pos, (n.get(pos) || 0) + 1); users.set(tag, n)
      least.set(tag, (x, pos) => { let m = Infinity; for (const y of list) if (y !== x) m = Math.min(m, y.uses.get(pos) || 0); return m }) }
    const r = items.map(x => {
      const use = x.by.get(l); if (!use) return -1
      const one = list => { const s = new Set(list.map(e => e[1])); return s.size === 1 ? [...s][0] : null }
      if (one(use) !== null) return one(use)
      const top = Math.max(...use.map(e => e[2])), alone = peers.get(x.tag).length > 1
      return (alone ? one(use.filter(([pos]) => users.get(x.tag).get(pos) === 1)) : null) ?? one(use.filter(e => e[2] === top)) ?? (alone ? one(use.filter(([pos, , c]) => c > least.get(x.tag)(x, pos))) : null) ?? -2
    })
    owners.set(l, r); return r
  }
  return { items, lists, own, deco }
}

function levels(p, target) {
  if (target?.nodeType) {
    const root = rootOf(p), out = []
    let e = target.nodeType === 1 ? target : target.parentNode
    if (!root || !root.contains(e)) return null
    for (; e !== root; e = e.parentNode) if (!/^(td|th)$/.test(e.localName)) out.push({ where: { kind: 'page', path: pathOf(e.parentNode, root) }, el: e })
    return out.map(l => ({ where: l.where, is: x => x.el === l.el }))
  }
  const o = p.find(target); if (!o) return null
  if (o.el) return levels(p, o.el)
  if (o.kind === 'log') return [{ where: { kind: 'log' }, is: x => x.key === o.key }]
  const path = o.key.split('.').slice(1), out = []
  for (let i = path.length - 1; i >= 0; i--) if (/^\d+$/.test(path[i])) { const key = ['return', ...path.slice(0, i + 1)].join('.'); out.push({ where: { kind: 'return', path: path.slice(0, i) }, is: x => x.key === key }) }
  return out
}

/** Rows this target could stand for, nearest first. `why` explains when there are none. */
function candidates(p, target) {
  const ls = levels(p, target), out = []
  let why = 'This was not made from a row in a list, so there is no row to change. It may come from a counting loop, or be written directly in the code.'
  if (!ls) return { out, why: 'That is no longer on the page.' }
  for (const { where, is } of ls) {
    const v = look(p, where), i = v ? v.items.findIndex(is) : -1
    if (i < 0) continue
    for (const list of v.lists) {
      const own = v.own(list), k = own[i]
      if (k === -2 && !out.length) why = `This depends on several rows${list.name ? ' of ' + list.name : ''}, so it is not clear which one you mean.`
      if (k < 0 || list.record || v.deco(list)) continue
      const apart = l => !within(l, list) && !within(list, l) && !v.deco(l)
      let group = v.items.map((_, j) => j).filter(j => own[j] === k)
      if (v.lists.some(l => apart(l) && new Set(group.map(j => v.own(l)[j]).filter(x => x >= 0)).size > 1)) { if (!out.length) why = 'This is made from two lists crossed with each other, so removing a row from either would change other items too.'; continue }
      out.push({ where, i, list, k, group, with: [] })
      // Lists read side by side, such as names[i] and ages[i], lose the same row together.
      const pals = v.lists.filter(l => l !== list && l.kind === list.kind && l.els.length === list.els.length && !within(l, list) && !within(list, l) && inStep(v, list, l))
      for (const set of new Set([pals.filter(l => !v.deco(l)), pals])) if (set.length) out.push({ where, i, list, k, with: set, group: v.items.map((_, j) => j).filter(j => [list, ...set].some(l => v.own(l)[j] === k)) })
    }
  }
  return { out, why }
}
function inStep(v, a, b) {
  const A = v.own(a), B = v.own(b), both = A.map((x, j) => [x, B[j]]).filter(([x, y]) => x >= 0 && y >= 0)
  if (both.length) return both.every(([x, y]) => x === y)
  const s = A.map((x, j) => x >= 0 ? x : B[j]).filter(x => x >= 0)
  return s.every((x, j) => !j || x >= s[j - 1]) || s.every((x, j) => !j || x <= s[j - 1])
}

// ---- editing the text of a list ----
function comma(src, i, end) {
  while (i < end) {
    if (src.startsWith('//', i)) { i = src.indexOf('\n', i); if (i < 0) return -1 }
    else if (src.startsWith('/*', i)) i = src.indexOf('*/', i) + 2
    else if (src[i] === ',') return i
    else i++
  }
  return -1
}
function place(src, l, k) {
  const el = l.els[k], prev = l.els[k - 1], next = l.els[k + 1], close = l.end - 1
  const own = comma(src, el.end, next ? next.start : close), line = src.lastIndexOf('\n', el.start - 1) + 1
  let nl = src.indexOf('\n', own < 0 ? el.end : own + 1); if (nl < 0) nl = src.length
  const alone = line > l.start && !src.slice(line, el.start).trim() && nl < close && /^\s*(\/\*((?!\*\/).)*\*\/\s*)*(\/\/.*)?$/.test(src.slice(own < 0 ? el.end : own + 1, nl))
  return { el, prev, next, own, line, nl, alone, close }
}
/** Pieces of source to take out, in order. */
function cuts(src, l, k) {
  if (l.kind === 'lines') return k + 1 < l.els.length ? [[l.els[k].start, l.els[k + 1].start]] : [[l.els[k - 1].end, l.els[k].end]]
  const { el, prev, next, own, line, nl, alone, close } = place(src, l, k), stop = own < 0 ? el.end : own + 1
  if (!prev && !next && !(src.slice(l.start + 1, el.start) + src.slice(alone ? nl : stop, close)).trim()) return [[l.start + 1, close]]
  if (alone) {
    const above = at => { const s = src.lastIndexOf('\n', at - 2) + 1; return s > l.start && s < at && /^\s*(\/\/.*|\/\*((?!\*\/).)*\*\/\s*)$/.test(src.slice(s, at - 1)) ? s : at }
    let s = line; while (above(s) !== s) s = above(s)
    // A comment above goes too when it is about this row alone, not a heading over several.
    if (s !== line && next) { const n = src.lastIndexOf('\n', next.start - 1) + 1; if (n <= nl || above(n) === n) s = line }
    const c = !next && own < 0 && prev ? comma(src, prev.end, el.start) : -1
    return [...(c < 0 ? [] : [[c, c + 1]]), [s, nl + 1]]
  }
  if (!next && prev) {
    if (!/\/\//.test(src.slice(prev.end, el.start))) return [[prev.end, el.end]]
    const c = comma(src, prev.end, el.start); return [[c, c + 1], [el.start, el.end]]
  }
  let j = stop; while (src[j] === ' ' || src[j] === '\t') j++
  if (/[\r\n]/.test(src[j]) && prev && !src.slice(prev.end, el.start).includes('\n')) return [[comma(src, prev.end, el.start) + 1, stop]]
  return [[el.start, j]]
}
/** Pieces of source to put in, as [position, text], and how far into the last one the copy starts. */
function inserts(src, l, k) {
  const el = l.els[k], copy = src.slice(el.start, el.end)
  if (l.kind === 'lines') { const sep = k + 1 < l.els.length ? src.slice(el.end, l.els[k + 1].start) : src.slice(l.els[k - 1].end, el.start); return { put: [[el.end, sep + copy]], skip: sep.length } }
  const { own, line, nl, alone } = place(src, l, k)
  if (alone) { const crlf = src[nl - 1] === '\r', lead = (crlf ? '\r\n' : '\n') + src.slice(line, el.start), at = crlf ? nl - 1 : nl; return { put: own < 0 ? [[el.end, ','], [at, lead + copy]] : [[at, lead + copy + ',']], skip: lead.length } }
  const gaps = l.els.slice(1).map((e, i) => src.slice(l.els[i].end, e.start)).filter(g => /^,\s*$/.test(g))
  const sep = gaps.length && (gaps.every(g => g.includes('\n')) || !gaps[0].includes('\n')) ? gaps[0] : ', '
  return { put: [[el.end, sep + copy]], skip: sep.length }
}

/** The edited source, and how to translate positions from the shorter version to the longer one. */
function rewrite(src, c, act) {
  const lists = [c.list, ...c.with], gone = new Set(), spans = []
  let out = src
  if (act === 'remove') {
    for (const l of lists) { gone.add(l.els[c.k].start); spans.push(...cuts(src, l, c.k)) }
    spans.sort((a, b) => a[0] - b[0])
    for (const [s, e] of [...spans].reverse()) out = out.slice(0, s) + out.slice(e)
  } else {
    const all = lists.flatMap(l => { const { put, skip } = inserts(src, l, c.k); return put.map(([at, text], i) => ({ at, text, skip: i === put.length - 1 ? skip : -1 })) }).sort((a, b) => a.at - b.at)
    let add = 0
    for (const { at, text, skip } of all) { spans.push([at + add, at + add + text.length]); if (skip >= 0) gone.add(at + add + skip); add += text.length }
    for (const { at, text } of [...all].reverse()) out = out.slice(0, at) + text + out.slice(at)
  }
  return { source: out, gone, toLong: pos => { for (const [s, e] of spans) if (pos >= s) pos += e - s; return pos } }
}

// ---- checking ----
const visible = p => rootOf(p) ? rootOf(p).innerHTML : p.logs.join('\n') + [...p.outputs.values()].filter(o => o.kind === 'return').map(o => o.value).join('\n')
const broken = p => (visible(p).match(/\b(undefined|NaN)\b|Infinity/g) || [])
/**
 * The rule. `long` is the page with the row, `short` the page without it (for a duplicate, `long` is the new page).
 *  - the chosen item is in `long` and not in `short`;
 *  - every other item is still there, in the same order, and still made from its own row;
 *  - things made from no row of their own (headings, totals) keep the same fixed words;
 *  - only pieces of the same row, or data-free decoration drawn once per row, may go with it.
 * Numbers in other items may change: positions, shares, totals and scales depend on the list.
 */
function compare(long, i, group, gone, short, toLong, rows, primary) {
  const ownersOf = (v, map) => v.items.map((_, j) => { const m = new Map(); for (const l of v.lists) if (!v.deco(l)) { const k = v.own(l)[j]; if (k >= 0 && !gone.has(map(l.els[k].start))) m.set(map(l.start), map(l.els[k].start)) } return m })
  const id = x => x, A = ownersOf(long, id), B = ownersOf(short, toLong)
  const shape = (x, map) => [...x.shape].map(map).sort((a, b) => a - b).join()
  const sa = long.items.map(x => shape(x, id)), sb = short.items.map(x => shape(x, toLong))
  const same = (a, b) => { const x = long.items[a], y = short.items[b]; if (x.tag !== y.tag || x.free !== y.free) return false; if (!A[a].size) return sa[a] === sb[b]; for (const [l, e] of A[a]) if (B[b].get(l) !== e) return false; return true }
  const loose = a => group.includes(a) || !A[a].size && !long.items[a].by.has(primary)
  let at = new Set([0])
  for (let a = 0; a < long.items.length; a++) {
    const to = new Set()
    for (const b of at) { if (a === i || loose(a)) to.add(b); if (a !== i && b < short.items.length && same(a, b)) to.add(b + 1) }
    at = to
  }
  const count = (v, f) => { const m = new Map(); v.items.forEach((x, j) => f(j) && m.set(x.tag, (m.get(x.tag) || 0) + 1)); return m }
  const all = count(long, () => true), left = count(short, () => true), mine = count(long, j => group.includes(j)), idle = count(long, j => !group.includes(j) && loose(j))
  // An emptied list may say "nothing here" instead, as long as that is not the chosen item with a new value.
  const extra = rows === 1 && [...at].some(b => B.slice(b).every((m, j) => !m.size && !(short.items[b + j].tag === long.items[i].tag && sb[b + j] === sa[i])))
  if (!at.has(short.items.length) && !extra) return false
  for (const [tag, n] of all) if (n - (left.get(tag) || 0) > (mine.get(tag) || 0) + Math.ceil((idle.get(tag) || 0) / rows)) return false
  return true
}

/** Run a changed source without touching the visible page. */
function offstage(p, source) {
  const o = p.opts, quiet = { ...o, console: undefined }
  if (!o.root || !o.plainGlobals) return run(source, quiet)
  const { __html, __root, ...globals } = o.plainGlobals(undefined, source), body = globals.document.body
  return run(source, { ...quiet, globals: { ...o.globals, ...globals }, aside: true, reset: undefined, ran: undefined, page: undefined, html: undefined, root: o.root === o.root.ownerDocument.body ? body : body.firstElementChild })
}
const verb = { remove: 'Removing', duplicate: 'Duplicating' }
const snap = (p, c) => ({ view: look(p, c.where), bad: broken(p) })
/** Null when `q` is the old output (`was`) with exactly this change, otherwise the reason in plain words. */
function judge(was, q, c, act, w) {
  if (q.error) return `${verb[act]} this row stops the program with an error: ${q.error.message}`
  const bad = broken(q), had = was.bad
  if (bad.length > had.length) return `${verb[act]} this row makes the output show "${bad.find(x => !had.includes(x)) || bad[0]}".`
  const before = was.view, after = look(q, c.where)
  if (!after) return `${verb[act]} this row changes the layout of the page around it, so the result cannot be checked.`
  const rows = c.list.els.length
  if (act === 'remove') {
    if (compare(before, c.i, c.group, w.gone, after, w.toLong, rows, c.list)) return null
    const like = (v, map) => v.items.filter(x => x.tag === before.items[c.i].tag && [...x.shape].map(map).sort().join() === [...before.items[c.i].shape].sort().join()).length
    return like(after, w.toLong) >= like(before, x => x) ? 'Without that row this would still be there: something else takes its place.' : 'Removing that row would change other items too, not just this one.' + (before.lists.length > 1 ? ' They are made from more than one list.' : '')
  }
  const twin = l => l.els.findIndex(e => w.gone.has(e.start)), lists = after.lists.filter(l => twin(l) >= 0)
  const group = after.items.map((_, j) => j).filter(j => lists.some(l => after.own(l)[j] === twin(l)))
  const chosen = before.items[c.i], shape = [...chosen.shape].map(w.toLong).sort().join()
  const from = c.list.els[c.k].start, main = lists.find(l => l.start === w.toLong(c.list.start))
  const rel = (x, l, s) => (x.by.get(l) || []).map(([pos]) => pos - s).sort().join()
  const i = main ? group.find(j => { const x = after.items[j]; return x.tag === chosen.tag && [...x.shape].sort().join() === shape && rel({ by: new Map([[main, (x.by.get(main) || []).filter(e => e[1] === twin(main))]]) }, main, main.els[twin(main)].start) === rel({ by: new Map([[c.list, chosen.by.get(c.list).filter(e => e[1] === c.k)]]) }, c.list, from) }) : undefined
  if (i === undefined) return 'The copy would not show up in the output.'
  c.made = after.items[i]
  return compare(after, i, group, w.gone, before, w.toLong, rows + 1, main) ? null : 'Duplicating that row would change other items too, not just add one.'
}
function attempt(p, c, act) {
  const lits = p.lits.filter(l => [c.list, ...c.with].some(x => within(l, x.els[c.k])))
  if (act === 'remove' && lits.some(l => p.opts.locked?.(l))) return { why: 'Something in this row is locked.' }
  const w = rewrite(p.source, c, act)
  let q
  try { q = offstage(p, w.source) } catch (e) { return { why: `${verb[act]} this row stops the program with an error: ${e.message}` } }
  const why = judge(snap(p, c), q, c, act, w)
  q.dispose()
  return why ? { why } : { w }
}

/** Things outside the item that use the row, and the rows that other things show. */
function around(p, c) {
  const row = c.list.els[c.k], here = look(p, c.where), own = here.own(c.list), uses = x => [...x.keys()].some(pos => pos >= row.start && pos < row.end)
  const spots = new Set(outside(p, c.where).filter(o => uses(trail(p, o.node))).map(o => o.el || o.key))
  // Neighbours that depend on the whole list, such as a total, but not the other rows themselves.
  const totals = here.items.filter((x, j) => !c.group.includes(j) && own[j] === -2 && uses(x.uses))
  return spots.size + totals.length
}
function outside(p, where) {
  const box = where.kind === 'page' && follow(where.path, rootOf(p))
  return [...p.outputs.values()].filter(o => o.node && (o.el ? o.el.isConnected && !(box && box !== o.el && box.contains(o.el)) : where.kind !== o.kind))
}
/** Which row of the list starting at `start` each outside text shows, leaving out `gone`. */
function shown(p, where, start, gone, map = x => x) {
  return outside(p, where).filter(o => o.kind === 'text' || o.kind === 'log').map(o => {
    const s = new Set([...trail(p, o.node).keys()].flatMap(pos => homes(p)(pos).filter(([l]) => map(l.start) === start).map(([l, k]) => map(l.els[k].start))))
    return s.size === 1 ? [...s][0] : null
  }).filter(x => x !== null && !gone.has(x)).sort((a, b) => a - b).join()
}

const tell = (p, c) => { const e = c.list.els[c.k], text = p.source.slice(e.start, e.end); return { label: c.list.kind === 'lines' ? 'line ' + (c.k + 1) + (c.list.name ? ' of ' + c.list.name : '') : `${c.list.name || 'list'}[${c.k}]`, start: e.start, end: e.end, text, line: p.source.slice(0, e.start).split('\n').length } }
const refuse = (p, reason, program = p) => ({ ok: false, reason, source: p.source, program })

/** The row behind something in the output, found without changing anything. */
Program.prototype.item = function (target, act) {
  const { out, why } = candidates(this, target)
  let reason = null
  for (const a of act ? [act] : ['remove', 'duplicate']) for (const c of out.slice(0, 12)) {
    const r = attempt(this, c, a)
    if (r.w) return { ok: true, program: this, target, row: c, ...tell(this, c), els: c.group.map(j => look(this, c.where).items[j].el).filter(Boolean) }
    if (!reason || /other items/.test(r.why) && !/other items/.test(reason)) reason = r.why
  }
  return refuse(this, reason || why)
}
function change(p, target, act) {
  let it = target?.row && target.program === p ? target : null
  if (!it) { it = p.item(target?.row ? target.target : target, act); if (!it.ok) return it }
  const c = it.row, r = attempt(p, c, act)
  if (r.why) return refuse(p, r.why)
  const { w } = r, info = [c.list, ...c.with].map(list => tell(p, { ...c, list }))
  // The visible page is about to be replaced, so read the old one first.
  const was = snap(p, c), long = act === 'remove' ? x => x : w.toLong, start = long(c.list.start), also = around(p, c), had = shown(p, c.where, start, w.gone, long)
  const q = p.rerun(w.source), bad = judge(was, q, c, act, w) || (m => m && `Refused: tracing this program changes how it behaves (${m}).`)(q.mismatch())
  if (bad) { q.dispose(); return refuse(p, bad, p.rerun(p.source)) }
  const moved = had !== shown(q, c.where, start, w.gone, act === 'remove' ? w.toLong : x => x)
  const note = [also && act === 'remove' ? `It was also used in ${plural(also, 'other place')}, which changed or went too.` : '', moved ? 'Something else in the output now shows a different row.' : ''].filter(Boolean).join(' ')
  // Literals are numbered in order, so numbers after the row shift. `ids[old]` is the new number, or -1.
  const at = new Map(q.lits.map(l => [act === 'remove' ? w.toLong(l.start) : l.start, l.id])), ids = p.lits.map(l => at.get(act === 'remove' ? l.start : w.toLong(l.start)) ?? -1)
  const rows = act === 'remove' ? info : listsOf(q).flatMap(l => l.els.flatMap((e, k) => w.gone.has(e.start) ? [tell(q, { list: l, k })] : []))
  return { ok: true, source: q.source, program: q, structure: { act, rows, note, ids }, also, at: act === 'duplicate' && c.made?.el ? pathOf(c.made.el, rootOf(q)) : undefined }
}
/** Delete the row behind an output (a page element, an output key, or a console.log number). */
Program.prototype.remove = function (target) { return change(this, target, 'remove') }
/** Add a copy of that row straight after it. */
Program.prototype.duplicate = function (target) { return change(this, target, 'duplicate') }
