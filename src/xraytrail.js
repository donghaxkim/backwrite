// What a shown number is made of, read off its trail in a labelled run (see explain.js), and the words for it.
// Every sentence made here has to be true. What the trail doesn't know is said to be unknown.
import { N, flat, str } from './runtime.js'
import { LOST } from './budget.js'
import { kids, replay } from './solve.js'
import { place, snippet } from './explain.js'

const and = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]
const some = (l, most = 4) => l.length > most ? and([...l.slice(0, most - 1), `${l.length - most + 1} more`]) : and(l)
export const lineOf = (source, at) => { let n = 1; for (let i = source.indexOf('\n'); i >= 0 && i < at; i = source.indexOf('\n', i + 1)) n++; return n }
export const lines = list => { const l = [...new Set(list)].sort((a, b) => a - b), out = []; for (const x of l) { const r = out[out.length - 1]; if (r && r[1] === x - 1) r[1] = x; else out.push([x, x]) } return (l.length > 1 ? 'lines ' : 'line ') + some(out.map(([a, b]) => a === b ? String(a) : `${a}–${b}`), 5) }

const DISPLAY = /^(round|floor|ceil|trunc|fround|BigInt|Number)$/
const isPow = v => v !== 0 && Number.isFinite(v) && Math.abs(Math.log10(Math.abs(v)) % 1) < 1e-12
/** Is this a number that says how something is worked out, and not one that goes in? */
export const works = lit => /^(formula|loop)$/.test(lit.role) || lit.role === 'seed' && Math.abs(lit.value) <= 1 || !!lit.nil

/** The number in a piece of text, or the place in the source where its digits are written. */
function piece(p, a, b) {
  for (let i = 0; i < 1000; i++) {
    if (p.t === 'fmt') return { num: p.num }
    if (p.t === 'lit') return typeof p.v === 'string' ? { lit: p, a, b } : { num: p }
    if (p.t === 'sub') { a += p.s; b += p.s; p = p.src; continue }
    if (p.t === 'case' || p.t === 'key') { p = p.src; continue }
    if (p.t === 'pad') { const by = p.side === 'padStart' ? p.pad.length : 0; a = Math.max(0, a - by); b = Math.min(p.src.v.length, b - by); if (b <= a) return null; p = p.src; continue }
    if (p.t === 'cat') { let at = 0, hit = null; for (const q of flat(p)) { const s = at, e = at += q.v.length; if (e > a && s < b) { if (hit) return { node: p }; hit = [q, Math.max(a - s, 0), Math.min(b, e) - s] } } if (!hit) return { node: p }; [p, a, b] = hit; continue }
    return { node: p }
  }
  return { node: p }
}
/** The pieces that the letters from `s` to `e` of an output come from. */
export function pieces(node, s, e) {
  if (typeof node.v !== 'string') return [{ num: node }]
  const out = [], any = /\d/.test(node.v.slice(s, e)); let at = 0
  for (const p of flat(str(node))) {
    const a = at, b = at += p.v.length; if (b <= s || a >= e) continue
    const from = Math.max(s, a) - a, to = Math.min(e, b) - a
    // The comma that a program puts between thousands itself is no part of the number, nor is the / in a date.
    if (any && !/\d/.test(p.v.slice(from, to))) continue
    const x = piece(p, from, to); const said = p.v.slice(from, to), old = x?.num && out.find(o => o.num === x.num); if (old) old.said += said; else if (x) out.push({ ...x, said })
  }
  return out
}

/** Take off what only changes how it looks: rounding, `+ 0`, `* 1`, `Math.round(x * 10) / 10`, toFixed and back. */
function bare(n, seen, lits) {
  // A 1 or 0 that stands in the formula itself, or where a sum starts. Not one that happens to be the answer so far.
  const start = l => l.tight || l.begins || l.nil || l.role === 'seed', one = x => x.t === 'k' && x.given || x.t === 'lit' && typeof x.v === 'number' && (x.v === 0 ? start(lits[x.id]) : works(lits[x.id]) && (lits[x.id].tight || !!lits[x.id].nil))
  for (let i = 0; i < 2000; i++) {
    if (n.t === 'op' && DISPLAY.test(n.op)) { seen.rounded = true; n = n.args[0]; continue }
    if (n.t === 'parse') { const p = flat(n.str); if (p.length === 1 && p[0].t === 'fmt') { n = p[0].num; continue } }
    if (n.t === 'op' && n.by === undefined && n.args.length === 2) {
      const [a, b] = n.args
      if (n.op === '+' && !n.args.some(x => x.tally)) { const z = [a, b].findIndex(x => one(x) && x.v === 0); if (z >= 0) { seen.sum = n; n = [a, b][1 - z]; continue } }
      if (n.op === '*') { const z = [a, b].findIndex(x => one(x) && x.v === 1); if (z >= 0) { n = [a, b][1 - z]; continue } }
      if ((n.op === '/' || n.op === '-') && one(b) && b.v === (n.op === '/' ? 1 : 0)) { n = a; continue }
      if (n.op === '/' && one(b) && isPow(b.v) && a.t === 'op' && /^(round|floor|ceil|trunc)$/.test(a.op) && a.args[0].t === 'op' && a.args[0].op === '*') { const m = a.args[0].args, k = m.findIndex(x => one(x) && x.v === b.v); if (k >= 0) { seen.rounded = true; n = m[1 - k]; continue } }
    }
    return n
  }
  return n
}

const isCount = n => n.t === 'op' && n.by !== undefined || n.t === 'origin' && n.o.kind === 'count'
/** What a number is made of. `stops` at counts and at numbers read out of a text. */
function parts(root, lits) {
  const seen = new Set(), stack = [root], r = { lits: [], texts: [], counts: [], odd: [], ops: 0 }
  while (stack.length) {
    const n = stack.pop(); if (!(n instanceof N) || seen.has(n)) continue
    seen.add(n)
    if (n.d >= LOST) { r.odd.push({ kind: 'lost', far: true }); continue }
    if (n.t === 'lit') { if (typeof n.v === 'string') r.texts.push({ node: n, lit: lits[n.id], a: 0, b: n.v.length }); else r.lits.push(n); continue }
    if (isCount(n)) { r.counts.push(n); if (n.t === 'op' && n.args[0].t !== 'lit') stack.push(n.args[0]); continue }
    if (n.t === 'origin') { if (n.o.kind !== 'fixed') r.odd.push(n.o); else r.fixed = n; continue }
    if (n.t === 'k') { if (!n.given && n.v !== '') r.odd.push({ kind: 'lost' }); continue }
    if (n.t === 'parse') { const x = written(n.str); if (x) { r.texts.push({ node: n, ...x, lit: lits[x.lit.id] }); continue } }
    if (n.t === 'op') { r.ops++; if (n.args.length === 2 && n.args.some(a => a.tally && /^(step|given|once)$/.test(a.tally.sort))) { r.counts.push(n); r.tally = true } }
    stack.push(...kids(n))
  }
  r.size = seen.size
  return r
}
const has = (root, f) => { const seen = new Set(), stack = [root]; while (stack.length) { const n = stack.pop(); if (seen.has(n)) continue; seen.add(n); if (f(n)) return true; stack.push(...kids(n)) } return false }
/** Is this text one that is written in the source as it stands? */
function written(s) { const x = piece(str(s), 0, s.v.length); return x?.lit ? x : null }

// ---- names and formulas ----
const SIGN = { '+': ' + ', '-': ' − ', '*': ' × ', '/': ' ÷ ', '%': ' mod ', '**': '^' }, RANK = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, '**': 3 }
export const family = lit => lit.label ? lit.label.replace(/\[\d+\]/g, '[*]') : null
/** `rows[2].price` is a price; `scores[1]` is a number in scores. */
export function nameOf(lit) {
  const l = lit.label; if (!l) return typeof lit.value === 'number' ? String(lit.value) : null
  const m = l.match(/([\w$]+)((?:\[\d+\])*)$/); if (!m) return snippet(l).replace(/`/g, '')
  return m[1] + (m[2] ? m[2] : '')
}
const tidy = lit => { const n = nameOf(lit); return n && n.replace(/\[\d+\]$/, '') }
export function painter(source, lits) {
  const shapes = new Map()
  const shape = (n, depth = 0) => {
    if (shapes.has(n)) return shapes.get(n)
    let s
    if (depth > 14) s = '…'
    else if (n.t === 'lit') s = 'L' + (family(lits[n.id]) || n.id)
    else if (n.t === 'parse') { const w = written(n.str); s = w ? 'P' + w.lit.id : 'p' + shape(n.str, depth + 1) }
    else if (isCount(n)) s = 'C' + (n.o?.at?.start ?? '')
    else if (n.t === 'origin') s = 'O' + n.o.kind + (n.o.at?.start ?? '')
    else if (n.t === 'k') s = 'K' + n.v
    else { const k = kids(n).map(x => shape(x, depth + 1)); s = n.op === '+' && sumOf(n) ? 'S' + sumOf(n).terms.length + '(' + shape(sumOf(n).terms[0], depth + 1) + ')' : (n.op || n.t) + '(' + k.join(',') + ')' }
    shapes.set(n, s); return s
  }
  /** A long addition of things made the same way: the terms, and whatever else was added. */
  const sums = new Map()
  function sumOf(n) {
    if (n.t !== 'op' || n.op !== '+' || n.by !== undefined) return null
    if (sums.has(n)) return sums.get(n)
    sums.set(n, null)
    const terms = [], stack = [n]; if (n.args.some(a => a.tally && a.tally.sort !== 'plus')) return null
    while (stack.length) { const x = stack.pop(); if (x.t === 'op' && x.op === '+' && x.by === undefined && !(x !== n && sums.get(x))) stack.push(x.args[1], x.args[0]); else if (x.v !== 0 || !(x.given || x.t === 'lit' && (works(lits[x.id]) || lits[x.id].begins))) terms.push(x) }
    const by = new Map(); for (const t of terms) { const k = shape(t); by.set(k, [...(by.get(k) || []), t]) }
    const best = [...by.values()].sort((a, b) => b.length - a.length)[0]
    const listed = best && (best[0].t !== 'lit' || /\]|\./.test(lits[best[0].id].label || ''))
    // One sum added to another, of something else.
    if (best && best.length < terms.length && n.args[1].t === 'op' && sumOf(n.args[1])) return null
    const r = best && best.length > 1 && listed && terms.length - best.length <= 2 ? { terms: best, more: terms.filter(t => !best.includes(t)) } : null
    sums.set(n, r); return r
  }
  const what = o => { const at = o.at?.of ?? null; return at ? snippet(source.slice(...at)).replace(/`/g, '') : null }
  const count = n => { const w = n.o && what(n.o); return w ? `the number of ${n.o.letters ? 'letters in ' : ''}${/^[\w$.]+$/.test(w) ? w : 'items'}` : 'a count' }
  const same = (a, b) => a === b || a.v === b.v && shape(a) === shape(b)
  /** In words when it is a sum, an average, a share or a change; else as a formula. */
  function say(n, outer = 0, depth = 0) {
    if (depth > 8) return '…'
    if (n.t === 'lit') return typeof n.v !== 'number' ? 'a text' : works(lits[n.id]) || !lits[n.id].label ? String(n.v) : tidy(lits[n.id]) || String(n.v)
    if (n.t === 'parse') { const w = written(n.str), l = w && lits[w.lit.id]; return l ? `a number in ${tidy(l) || 'a text'}` : say(kids(n)[0], outer, depth + 1) }
    if (isCount(n)) return count(n)
    if (n.t === 'origin') return ({ random: 'a random number', date: 'the current date and time', outside: 'something from outside the code', lost: 'something that can\'t be followed', fixed: n.v === Math.PI ? 'π' : 'a constant', name: 'a name', comparison: 'a yes/no answer' })[n.o.kind] || 'something'
    if (n.t === 'k') return n.given ? String(n.v) : 'something that can\'t be followed'
    if (n.t === 'fmt') return say(n.num, outer, depth)
    if (n.t !== 'op') return kids(n).length === 1 ? say(kids(n)[0], outer, depth + 1) : 'a step'
    if (DISPLAY.test(n.op)) return say(n.args[0], outer, depth + 1)
    const s = sumOf(n)
    if (s) { const t = `the sum of ${over(s.terms, depth)}` + s.more.map(m => ` + ${say(m, 1, depth + 1)}`).join(''); return outer ? `(${t})` : t }
    if (n.op === 'max' || n.op === 'min') { const f = new Set(n.args.map(a => shape(a))), t = f.size === 1 && n.args.length > 1 ? `the ${n.op === 'max' ? 'largest' : 'smallest'} of ${over(n.args, depth)}` : `the ${n.op === 'max' ? 'larger' : 'smaller'} of ${some(n.args.map(a => say(a, 0, depth + 1)))}`; return outer ? `(${t})` : t }
    if (n.op === '/') {
      const [a, b] = n.args, sum = sumOf(a)
      if (sum && !sum.more.length && b.v === sum.terms.length && (isCount(b) || b.t === 'lit')) { const t = `the average of ${over(sum.terms, depth)}`; return outer ? `(${t})` : t }
      if (a.t === 'op' && a.op === '-' && a.by === undefined && same(a.args[1], b)) { const [x, y] = apart(b, a.args[0], 1, depth), t = `the change from ${x} to ${y}`; return outer ? `(${t})` : t }
    }
    if (n.op === '*' && n.args.some(a => (a.t === 'lit' || a.given) && a.v === 100)) { const x = n.args.find(a => !((a.t === 'lit' || a.given) && a.v === 100)); if (x?.t === 'op' && (x.op === '/' || x.op === '-')) { const t = say(x, 0, depth + 1); return t.startsWith('the change') || t.startsWith('the average') ? (outer ? `(${t}, in percent)` : t + ', in percent') : (outer ? `(${t} × 100)` : t + ' × 100').replace(/^([^()]* [−+] [^()]*) × 100$/, '($1) × 100') } }
    if (n.op === 'neg') return '−' + say(n.args[0], 3, depth + 1)
    if (SIGN[n.op] && n.args.length === 2) {
      if (n.op === '+') { const z = n.args.findIndex(a => a.v === 0 && a.t === 'lit' && works(lits[a.id])); if (z >= 0) return say(n.args[1 - z], outer, depth + 1) }
      const r = RANK[n.op], [x, y] = apart(...n.args, r, depth), t = x + SIGN[n.op] + (/[-/%]/.test(n.op) ? say2(n.args[1], y, r + 0.5, depth) : y); return outer > r ? `(${t})` : t
    }
    if (!/^[a-z]+\d*$/.test(n.op) || /^(imul|clz)/.test(n.op)) return '…'
    return `${n.op}(${n.args.map(a => say(a, 0, depth + 1)).join(', ')})`
  }
  /** Two sides of a sum. `pts − pts` says nothing, so then with their places: players[1].pts − players[2].pts. */
  const apart = (a, b, r, depth) => { const x = say(a, r, depth + 1), y = say(b, r, depth + 1), f = n => n.t === 'lit' && lits[n.id].label; return x === y && f(a) && f(b) && f(a) !== f(b) ? [f(a), f(b)] : [x, y] }
  const say2 = (n, was, r, depth) => { const s = say(n, r, depth + 1); return s.startsWith('(') ? s : was }
  /** The 4 numbers in sales; price × qty over 3 rows. */
  function over(terms, depth) {
    const t = terms[0], l = t.t === 'lit' ? lits[t.id] : null, k = terms.length, w = t.t === 'parse' && written(t.str)
    if (w) { const x = lits[w.lit.id], one = terms.every(t => written(t.str)?.lit.id === x.id); return `${k} numbers in ${one ? tidy(x) || 'a text' : 'the data'}` }
    if (l && !/\[/.test(l.label || '')) return `${k} numbers` + (/\./.test(l.label || '') ? ` in ${l.label.replace(/\.[^.]*$/, '')}` : '')
    if (l && /\[\d+\]$/.test(l.label) && !/\[\d+\].*\[\d+\]$/.test(l.label)) return `the ${k} numbers in ${tidy(l) || 'a list'}`
    if (l && /\[\d+\]$/.test(l.label)) return `${k} numbers in ${l.label.replace(/\[.*$/, '') || 'a list'}`
    const each = say(t, 2, depth + 1).replace(/([\w$]+)\[\d+\](?=\[\d+\])/g, '$1[…]'); return `${/…(?!\])/.test(each) || each.length > 60 ? 'a longer formula' : each} over ${k} rows`
  }
  return { say, shape, sumOf, what }
}

// ---- the verdict ----
const spot = (source, lit, a = 0, b = Infinity) => {
  const quoted = lit.kind === 'str' ? 1 : 0, exact = typeof lit.value === 'string' && lit.raw.slice(quoted, lit.raw.length - quoted) === lit.value
  const start = exact ? lit.start + quoted + a : lit.start, end = exact ? lit.start + quoted + Math.min(b, lit.value.length) : lit.end
  return { ...place(source, { start, end }), column: start - source.lastIndexOf('\n', start - 1), label: lit.label || '', id: lit.id, ...(lit.html && { html: true }) }
}
const ODD = ['lost', 'name', 'comparison', 'code', 'outside', 'random', 'date'], KIND = { random: 'random', date: 'date', outside: 'outside' }

/** `kind`, and what it was made of. `from` are the places in the source; `is` says it in words, to be put after "This is". */
export function verdict(p, node, s, e) {
  const { source, lits } = p, got = pieces(node, s, e), paint = p.painter ||= painter(source, lits)
  if (!got.length) return { kind: 'unknown', from: [], why: 'Backwrite lost the trail of this one' }
  const each = got.map(x => one(x))
  if (each.length === 1) return each[0]
  const from = each.flatMap(x => x.from), kinds = new Set(each.map(x => x.kind))
  if (kinds.size === 1 && kinds.has('typed')) return { kind: 'typed', from, ids: each.flatMap(x => x.ids), split: true, odd: [] }
  if (kinds.size === 1 && each[0].kind !== 'calculated') return { ...each[0], from, ids: each.flatMap(x => x.ids || []) }
  if (kinds.has('unknown')) return { kind: 'unknown', from, why: 'Backwrite lost the trail of a part of this' }
  return { kind: kinds.size === 1 ? each[0].kind : 'mixed', from, ids: each.flatMap(x => x.ids || []), glued: true, odd: each.flatMap(x => x.odd || []), pieces: got.map((x, i) => ({ said: (x.said ?? String(node.v)).trim(), kind: each[i].kind, lines: each[i].from.map(f => f.line) })) }

  function one(x) {
    if (x.lit) return { kind: 'typed', from: [spot(source, lits[x.lit.id], x.a, x.b)], ids: [x.lit.id], odd: [] }
    if (!x.num) return strange(parts(x.node, lits))
    const seen = {}
    let n = bare(x.num, seen, lits), limit = null
    // Of a maximum with something calculated in it, only the one that shows counts, and the other is what it hides.
    for (let i = 0; i < 20 && n.t === 'op' && (n.op === 'max' || n.op === 'min') && n.args.length > 1; i++) {
      if (new Set(n.args.map(a => paint.shape(a))).size === 1) break
      const win = n.args.find(a => a.v === n.v), rest = n.args.filter(a => a !== win), top = bare(win, {}, lits)
      if (top.t !== 'lit' || !rest.some(a => bare(a, {}, lits).t === 'op')) break
      const other = p.OPS?.[n.op] ?? Math[n.op]
      limit = { op: n.op, at: n.at, value: rest.length ? other(...rest.map(a => a.v)) : undefined }; n = top
    }
    const made = n.made || seen.sum?.made || n.at || first(n)
    const base = { made: made ? place(source, made) : null, rounded: !!seen.rounded, odd: [], num: n, ...(limit && { limit: { op: limit.op, value: limit.value, ...(limit.at && place(source, limit.at)) } }) }
    if (n.t === 'lit' && lits[n.id].role === 'loop') return { ...base, kind: 'counted', loop: true, made: place(source, lits[n.id]), from: [], ids: [] }
    if (n.t === 'lit' && x.num !== n && !limit && lits[n.id].role === 'formula' && lits[n.id].tight) return { ...base, kind: 'typed', constant: true, from: [spot(source, lits[n.id])], ids: [n.id], is: paint.say(x.num) }
    if (n.t === 'lit') return { ...base, kind: 'typed', from: [spot(source, lits[n.id])], ids: [n.id], ...(seen.sum && !n.tally && /\]/.test(lits[n.id].label || '') && { alone: true }) }
    if (n.t === 'parse') { const w = written(n.str); if (w) return { ...base, kind: 'typed', from: [spot(source, lits[w.lit.id], w.a, w.b)], ids: [w.lit.id] } }
    const r = parts(n, lits)
    if (r.odd.length && r.odd.some(o => o.far)) return { ...base, kind: 'unknown', from: [], why: 'this took more steps than Backwrite can follow' }
    const data = r.lits.filter(l => !works(lits[l.id]) && !l.tally && !(l.v === 0 && lits[l.id].begins)), inputs = [...data.map(l => ({ id: l.id, node: l, at: spot(source, lits[l.id]) })), ...r.texts.map(t => ({ id: t.lit.id, node: t.node, at: spot(source, t.lit, t.a, t.b), text: true }))]
    const from = inputs.map(i => i.at).sort((a, b) => a.start - b.start), ids = [...new Set(inputs.map(i => i.id))], formula = r.lits.filter(l => works(lits[l.id]) && !l.tally && l.v !== 0)
    if (r.odd.length) return { ...base, ...strange(r), num: n, ...(inputs.length ? { kind: 'mixed', from, ids } : {}), odd: r.odd, is: paint.say(n) }
    if (!inputs.length && !r.odd.length && r.lits.length && r.lits.length <= 2 && r.ops <= 1 && r.lits.some(l => lits[l.id].role === 'loop') && r.lits.every(l => lits[l.id].role === 'loop' || Math.abs(l.v) <= 1)) return { ...base, kind: 'counted', loop: true, from: [], ids: [] }
    if (isCount(n) || r.counts.length && !inputs.length && (r.tally || !r.ops || r.counts.length === 1 && !formula.length)) { const o = r.counts[0]?.o; return { ...base, kind: 'counted', from: [], ids: [], ...(o?.at && { made: place(source, o.at) }), of: o && o.steps === undefined ? paint.what(o) : null, letters: !!o?.letters, placed: !!o?.nth } }
    if (n.v === 0 && !inputs.length && !r.counts.length && r.lits.some(l => l.v === 0 && lits[l.id].begins)) return { ...base, kind: 'typed', start: true, from: [spot(source, lits[r.lits.find(l => l.v === 0 && lits[l.id].begins).id])], ids: [] }
    if (!inputs.length && !r.counts.length && formula.length) return { ...base, kind: 'typed', constant: true, from: formula.map(l => spot(source, lits[l.id])).sort((a, b) => a.start - b.start), ids: formula.map(l => l.id), is: paint.say(n) }
    if (inputs.length === 1 && !r.counts.length && formula.every(l => isPow(l.v)) && r.lits.length - formula.length <= 1 && Math.abs(Math.log10(Math.abs(n.v / inputs[0].node.v)) % 1) % 1 < 1e-9 && only(n)) return { ...base, kind: 'typed', scaled: true, from, ids }
    // The data may be in the formula and still have no say in it: `sum * 0 + 1400`. That the largest is always 100% of the
    // largest is something else, so this looks for a 0 that is written there.
    const nil = n => n.t === 'op' && n.op === '*' && n.args.some(a => a.t === 'lit' && a.v === 0 && lits[a.id].tight), own = formula.find(l => l.v === n.v && l.v !== 0)
    const says = !own || !has(n, nil) || !inputs.length || inputs.length > 60 || inputs.some(i => typeof i.node.v !== 'number') || r.size > 5000 || inputs.some(i => [1.37, 2.1, 0.4].some(k => { const v = replay(n, i.node, i.node.v * k + 1); return v === undefined || !Object.is(v, n.v) }))
    if (!says) return { ...base, kind: 'typed', dropped: true, from: [spot(source, lits[own.id])], ids: [own.id], data: from }
    return { ...base, kind: 'calculated', from, ids, counts: r.counts.length, is: paint.say(n), sum: paint.sumOf(n)?.terms.length }
  }
  /** Only times or divided by, so that the digits stay as they are. */
  function only(n) { return n.t === 'lit' || n.t === 'parse' || n.t === 'k' || n.t === 'op' && (/^([*/]|neg)$/.test(n.op) || DISPLAY.test(n.op)) && n.args.every(only) }
  function strange(r) {
    const o = [...r.odd].sort((a, b) => ODD.indexOf(a.kind) - ODD.indexOf(b.kind))[0]
    if (!o) return { kind: r.texts.length === 1 ? 'typed' : 'unknown', from: r.texts.map(t => spot(source, t.lit, t.a, t.b)), ids: r.texts.map(t => t.lit.id), odd: [], why: 'Backwrite can\'t follow what the code does with this text' }
    const at = o.at && place(source, o.at)
    return { kind: KIND[o.kind] || 'unknown', from: [], ids: [], odd: r.odd, made: at, now: !!o.now, via: at && snippet(at.text) }
  }
  function first(n) { for (let i = 0; i < 50 && n?.t === 'op'; i++) { if (n.made) return n.made; n = n.args.find(a => a.t === 'op') } return null }
}

// ---- one sentence ----
const at = w => w ? ` (line ${w.line})` : ''
const HOW = { typed: 'typed in', calculated: 'calculated', counted: 'counted', random: 'random', date: 'from a date', outside: 'from outside the code', mixed: 'worked out partly from something that is not in the code' }
/** 10 and 5 are calculated, 0 is typed in on line 3. */
function together(list) {
  const by = new Map(); for (const p of list) by.set(p.kind, [...(by.get(p.kind) || []), p])
  return and([...by].map(([kind, l]) => `${some([...new Set(l.map(p => short(p.said)))])} ${new Set(l.map(p => p.said)).size > 1 ? 'are' : 'is'} ${HOW[kind] || 'unknown'}${kind === 'typed' ? ' on ' + lines(l.flatMap(p => p.lines)) : ''}`))
}
export function sentence(x, source) {
  const one = x.from[0], where = one && (one.html ? 'into the page\'s HTML' + (one.line ? `, line ${one.line}` : '') : `on ${lines(x.from.map(f => f.line))}`), named = one?.label && !one.html && /^[\w$][\w$.[\]]*$/.test(one.label) ? `, as \`${one.label.length > 60 ? '…' + one.label.slice(-60).replace(/^[\w$]*/, '') : one.label}\`` : ''
  switch (x.kind) {
    case 'typed': {
      if (x.limit) return `Typed in ${where}. The calculation beside it gives ${short(x.limit.value)}, and ${snippet(x.limit.text || 'Math.' + x.limit.op)} shows the ${x.limit.op === 'max' ? 'larger' : 'smaller'} of the two.`
      if (x.start) return `Typed in ${where}: the 0 it starts from. Nothing was added to it in this run.`
      if (x.split) return `Typed in ${where}, in ${x.from.length} pieces that the code puts together.`
      if (x.constant) return `Worked out from nothing but numbers typed in the formula ${where}${x.is && x.is.length < 40 && x.is !== String(x.value) ? `: ${x.is}` : ''}. None of the data goes into it.`
      if (x.dropped) return `Typed in ${where}. The formula there also reads data, but that has no effect on the result.`
      if (x.alone) return `A sum of only one number, typed in ${where}${named}.`
      if (x.scaled && one.text.replace(/^\D+/, '') !== x.shows) return `Typed in ${where}${named}, written there as ${one.text.slice(0, 24)}.`
      return `Typed ${one.html ? '' : 'in '}${where}${named}.`
    }
    case 'calculated': if (x.glued) return `Calculated, in pieces that the code puts together.${x.from.length ? ` It uses numbers typed in on ${lines(x.from.map(f => f.line))}.` : ''}`
      return `Calculated${x.is.length > 110 || /…(?!\])/.test(x.is) ? ' in a longer formula' : ': ' + x.is}${x.rounded ? ', rounded' : ''}${x.made ? at(x.made) : ''}.${x.from.length ? ` It uses ${x.from.length === 1 ? 'the number' : x.from.length + ' numbers'} typed in on ${lines(x.from.map(f => f.line))}.` : ''}`
    case 'mixed': return x.glued ? `Put together from pieces: ${together(x.pieces)}.` : `Worked out from numbers typed in on ${lines(x.from.map(f => f.line))} and from ${origins(x.odd, source)}.`
    case 'counted': return x.loop ? `Counted: the first turn of a loop${at(x.made)}.` : x.placed ? `Counted: the place of an item in a list${x.made ? at(x.made) : ''}.` : x.of ? `Counted: how many ${x.letters ? 'letters' : 'items'} there are in \`${x.of}\`${x.made ? at(x.made) : ''}.` : `Counted while the code runs${x.made ? at(x.made) : ''}.`
    case 'random': return `Random: it comes from ${x.via || 'a random number'}${x.made ? at(x.made) : ''} and changes every time.`
    case 'date': return `Comes from ${x.now ? 'the current date and time' : 'a date'}${x.via ? `, ${x.via}${at(x.made)}` : ''}.`
    case 'outside': return `Comes from outside the code${x.via ? `, through ${x.via}${at(x.made)}` : ''}.`
    default: return `Backwrite can't tell where this comes from${x.via ? `: the trail ends at ${x.via}${at(x.made)}` : x.why ? `: ${x.why}` : ''}.`
  }
}
const short = v => typeof v === 'number' ? String(Number(v.toPrecision(10))) : String(v)
function origins(odd, source) {
  const names = { random: 'a random number', date: 'the current date and time', outside: 'something from outside the code' }
  return and([...new Set(odd.map(o => (names[o.kind] || 'something Backwrite can\'t follow') + (o.at ? `, ${snippet(source.slice(o.at.start, o.at.end))} (line ${lineOf(source, o.at.start)})` : '')))].slice(0, 3))
}
