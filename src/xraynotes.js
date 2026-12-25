// Things that stand out, told as facts and never as accusations. A typed-in number isn't necessarily wrong. Each rule says
// something only when it can't well be read another way: these are easy to say too often.
//
//   instead    A check picks this number where the code would otherwise calculate another one.
//   limit      A typed-in maximum or minimum hides what was calculated.
//   constant   It is written as a sum, but only of typed-in numbers; or the data drops out of the formula; or it is a sum of one.
//   odd        The numbers beside it, made to look the same, are calculated, and this one goes into none of them.
//   disagrees  It is called a total (average, change, count) of numbers shown right there, and it isn't.
//   twice      The same words stand elsewhere with another, calculated number.
import { allLits } from './solve.js'

const TOTAL = /\b(total|totals|sum|overall|altogether|in all|together|gesamt|summe|totaal|somme)\b/i, PART = /\b(sub-?total|running|target|goal|budget|limit|max|last|previous|expected|planned|per|of)\b/i
const MEAN = /\b(average|avg|mean)\b/i, CHANGE = /\b(growth|change|increase|decrease|difference|grew|up|down)\b/i
const INPUT = /\b(target|goal|budget|plan(ned)?|limit|price|tax|vat|year|since|founded|version|capacity|max(imum)?|min(imum)?|quota|deadline|copyright|phone|page|step|id|no)\b/i
const box = x => !x.el ? null : x.el.nodeType === 1 ? x.el : x.el.parentNode
const words = t => t.replace(/[\d.,%$€£¥+−-]+/g, ' ').replace(/\s+/g, ' ').trim()
const unit = x => { const b = x.text.slice(0, x.at).match(/([$€£¥])\s*[-+−]?$/), a = x.text.slice(x.at + x.shows.length).match(/^\s*([%$€£¥]|[kKmMbB]\b)/); return (b?.[1] || '') + (a?.[1] || '') }
const cls = e => e.localName + [...e.classList].sort().map(c => '.' + c).join('')

/** What stands around a number: its own words, those beside it, and for a table the first cell of its row and the head of its column. */
function labelOf(x) {
  const own = words(x.text), e = box(x); if (!e) return own
  const cell = e.closest('td,th'); if (cell) { const row = cell.parentNode, table = cell.closest('table'), head = table?.querySelector('tr'); return [own, words(row.cells[0]?.textContent || ''), head !== row ? '| ' + words(head?.cells[cell.cellIndex]?.textContent || '') : ''].filter(Boolean).join(' ') }
  let t = own
  for (let n = e, i = 0; n && i < 3 && n.localName !== 'body'; i++, n = n.parentNode) {
    const s = words(n.textContent || ''); if (s.length > 60) break
    if (s && s !== own) { t = s; break }
    const before = n.previousElementSibling, b = before && words(before.textContent); if (b && b.length < 40 && !/\d/.test(before.textContent)) { t = b + ' ' + own; break }
  }
  return t.trim()
}
/** Numbers that are made to look the same: the same column, or the same kind of box. */
function groupOf(x) {
  const e = box(x); if (!e) return x.o?.kind === 'log' ? `log ${x.site} ${x.nth} ${x.o.order === undefined ? '' : ''}${words(x.text).split(' ').length}` : null
  const cell = e.closest('td,th'); if (cell) { const table = cell.closest('table'); return `table ${id(table)} ${cell.parentNode.cells.length - cell.cellIndex} ${x.nth}` }
  const way = []; for (let n = e, i = 0; n && n.localName !== 'body' && i < 3; i++, n = n.parentNode) way.push(cls(n).replace(/\.(up|down|good|bad|pos\w*|neg\w*|active|total)\b/g, ''))
  return way.join('<') + ' ' + x.nth
}
const ids = new WeakMap(); let next = 0
const id = o => { if (!ids.has(o)) ids.set(o, ++next); return ids.get(o) }
const digits = s => (s.split('.')[1] || '').length
const show = (v, like) => { const d = digits(like); return v.toLocaleString('en-US', { useGrouping: /,/.test(like), minimumFractionDigits: d, maximumFractionDigits: Math.max(d, Number.isInteger(v) ? d : 2) }) }

export function notes(items, p) {
  const out = new Map(), add = (x, n) => { if (!out.has(x)) out.set(x, []); out.get(x).push(n) }
  const live = items.filter(x => Number.isFinite(x.value)), groups = new Map()
  for (const x of live) { x.label = labelOf(x); x.unit = unit(x); const g = groupOf(x); x.group = g; if (g) groups.set(g, [...(groups.get(g) || []), x]) }
  const made = x => /^(calculated|counted|mixed)$/.test(x.kind)
  const feeds = new Set(live.filter(made).flatMap(x => x.ids || [])), input = x => x.ids.some(i => feeds.has(i)), refs = list => list.map(x => ({ key: x.key, nth: x.nth, shows: x.shows }))

  for (const x of live) {
    if (x.kind !== 'typed') continue
    const other = (x.checks || []).find(c => c.else?.kind === 'calculated' && c.else.value !== 0)
    // `if (pct > 100) return 100` is only an edge, and an empty list has to say something.
    if (other && x.value !== 0 && !(/[<>]/.test(other.text) && new RegExp(`(?<![\\d.])${x.value}(?![\\d.])`).test(other.text))) add(x, { kind: 'instead', line: other.line, says: `Without the check on line ${other.line} the code would calculate ${other.else.shows} here.` })
    // `if (list.length === 4 && list[0] === 3) return 7.5`, where the code would otherwise pick one from the list.
    const data = !other && (x.checks || []).find(c => c.else?.kind === 'typed' && /\]/.test(c.else.label || '') && /===?/.test(c.text) && !/\]/.test(x.from[0]?.label || ''))
    if (data) add(x, { kind: 'instead', line: data.line, says: `Without the check on line ${data.line} the code would show ${data.else.shows}, from \`${data.else.label}\`.` })
    if (x.limit && ![0, 1, 100].includes(x.value) && Number.isFinite(x.limit.value)) add(x, { kind: 'limit', line: x.limit.line, says: `The calculation gives ${show(x.limit.value, x.shows)}. A typed-in limit shows ${x.shows} instead.` })
    if (x.dropped) add(x, { kind: 'constant', says: 'It is written as a calculation, but the data in it has no effect.' })
    else if ((x.constant || x.split) && x.value !== 0 && !/^0\d/.test(x.shows) && !/π|constant|[a-z]\(/.test(x.is || '')) add(x, { kind: 'constant', says: x.split ? 'It is put together from typed-in pieces.' : 'It is written as a calculation, but only of typed-in numbers.' })
    else if (x.alone) add(x, { kind: 'constant', says: 'It is written as a sum, but there is only one number in it.' })
  }
  // One that is typed in among others that are not.
  for (const g of groups.values()) {
    const lone = g.filter(x => x.kind === 'typed' && !x.limit && Math.abs(x.value) > 1 && !input(x) && !INPUT.test(x.label)), like = x => !words(x.text) || g.every(y => words(y.text) === words(x.text)), rest = g.filter(made)
    if (lone.length === 1 && like(lone[0]) && rest.length >= 2 && g.filter(x => x.kind === 'typed').length <= rest.length) add(lone[0], { kind: 'odd', with: refs(rest), says: `The ${rest.length === 2 ? 'two' : rest.length} other numbers made to look like this one are ${rest.some(y => y.kind === 'counted') ? 'calculated or counted' : 'calculated'}. This one is typed in.` })
  }
  // One that is called the total, average or change of numbers that are right there.
  for (const x of live) {
    if (x.kind !== 'typed' || x.limit) continue
    const l = x.label.split('|')[0], total = TOTAL.test(l) && !PART.test(l.replace(/\b(out )?of (all|the)\b/i, '')), mean = MEAN.test(l), change = CHANGE.test(l) && /%/.test(x.unit)
    if (total || mean) {
      const table = /^table/.test(x.group || ''), all = [...groups].filter(([k, g]) => (!table || k === x.group) && (table || !g.includes(x))).map(([, g]) => g.filter(y => y !== x && !TOTAL.test(y.label.split('|')[0]) && !MEAN.test(y.label.split('|')[0]) && (y.unit === x.unit || !/[kmb]$/i.test(x.unit + y.unit) && (!y.unit || !x.unit && !/%/.test(y.unit))))).filter(g => g.length > 1)
      const want = g => { const s = g.reduce((a, y) => a + y.value, 0); return mean ? s / g.length : s }, slack = g => (mean ? 1 : g.length) * 0.5 * 10 ** -Math.min(...g.map(y => digits(y.shows))) + 0.5 * 10 ** -digits(x.shows) + 1e-9
      const fits = all.find(g => Math.abs(want(g) - x.value) <= (g.some(y => digits(y.shows)) || mean ? slack(g) : 1e-9)); if (fits) { x.agrees = true; continue }
      if (all.length !== 1) continue
      const g = all[0], v = want(g), beside = table ? [] : live.filter(y => y !== x && !g.includes(y) && y.unit === x.unit && !TOTAL.test(y.label)).slice(0, 6)
      // Tax, delivery or a discount shown beside it may be in it as well.
      const under = table ? [] : beside, sums = under.reduce((l, y) => l.flatMap(s => [s, s + y.value, s - y.value]), [v]); if (sums.some(s => Math.abs(s - x.value) <= 0.011)) continue
      if (v <= 0 || x.value > v * 1.5 || x.value < v / 1.5) continue // more likely the total of something else than a wrong one
      add(x, { kind: 'disagrees', with: refs(g), should: v, says: mean ? `The ${g.length} numbers shown average ${show(v, x.shows)}. This says ${x.shows}.` : `The ${g.length} numbers ${table ? 'above it' : 'shown'} add up to ${show(v, x.shows)}. This says ${x.shows}.` })
    } else if (change) {
      const two = [...groups.values()].map(g => g.filter(y => y !== x && !/%/.test(y.unit))).filter(g => g.length > 1)
      if (two.length !== 1 || two[0].length !== 2) continue
      const [a, b] = two[0]; if (!a.value || !b.value) continue
      const ways = [(b.value - a.value) / a.value, (a.value - b.value) / b.value].map(v => Math.abs(v * 100)), near = 0.5 * 10 ** -digits(x.shows) + 0.06
      if (!ways.some(w => Math.abs(w - x.value) <= near)) add(x, { kind: 'disagrees', with: refs([a, b]), should: (b.value - a.value) / a.value * 100, says: `From ${a.shows} to ${b.shows} is a change of ${show((b.value - a.value) / a.value * 100, x.shows)}%. This says ${x.shows}%.` })
    }
  }
  // "9 customers" above a list of four. A dashboard may well show a few of many, so only when it is close.
  const lists = new Map(); (function walk(n) { if (n.type === 'VariableDeclarator' && n.init?.type === 'ArrayExpression' && n.id.type === 'Identifier') lists.set(n.id.name.toLowerCase(), { n: n.init.elements.length, name: n.id.name, spread: n.init.elements.some(e => e?.type === 'SpreadElement'), start: n.init.start, end: n.init.end }); for (const k in n) { const v = n[k]; for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === 'string') walk(c) } })(p.ast)
  for (const x of live) if (x.kind === 'typed' && Number.isInteger(x.value) && !x.unit) {
    const noun = x.text.slice(x.at + x.shows.length).match(/^\s+(\p{L}+)/u)?.[1]?.toLowerCase(), list = noun && lists.get(noun)
    if (list && !list.spread && list.n > 1 && list.n !== x.value && x.value <= 3 * list.n && x.value > list.n && [...p.outputs.values()].some(o => o.node && [...allLits(o.node)].some(i => p.lits[i].start > list.start && p.lits[i].end < list.end))) add(x, { kind: 'disagrees', should: list.n, says: `The list \`${list.name}\` has ${list.n}. This says ${x.shows}.` })
  }
  const said = new Map(); for (const x of live) { const k = x.label.toLowerCase(); if (k.length > 3 && (TOTAL.test(k) || MEAN.test(k) || CHANGE.test(k))) said.set(k, [...(said.get(k) || []), x]) }
  for (const g of said.values()) for (const x of g) if (x.kind === 'typed') { const y = !input(x) && g.find(y => y.kind === 'calculated' && y.unit === x.unit && y.site !== x.site && y.value !== x.value); if (y && !out.get(x)?.some(n => n.kind === 'disagrees')) add(x, { kind: 'twice', with: refs([y]), says: `Elsewhere “${x.label}” is calculated, and says ${y.shows}.` }) }
  return out
}
