// Steps that read a text as a whole: padding, escaping, replacing, splitting and joining.
//
// The trail of `"Buy tape".replace(/&/g, "&amp;")` is in pieces: this bit came from here, that bit from there. That says
// where each letter came from, but not what a new letter would do: an & typed into it is a new match, and a longer name
// gets fewer dots of padding. So such a step also leaves a note on the joined text (`whole`): the text that went in
// (`src`), the matches (`hits`) and, when it runs none of the program's own code, the step itself (`f`).
//
// Working backwards is then a small search: keep the letters outside the change, propose a few inputs for the changed
// part (undo what the step is seen to do, or take the letters as typed), and keep the ones that `f` turns into exactly the
// wanted text. Without `f` the proposals go to the real run, which has the last word either way.
//
// Which comes first, the text that went in or the step's own replacement? A changed "Ann" in "Hi {name}" is the name, and
// a "-" that became "+" everywhere is the separator. Anything else around plain marks ("-", ",", "&amp;") is the text.
import { mk, slice } from './runtime.js'
import { diff } from './solve.js'

const MAX = 24, KEEP = 2, WORD = /[\p{L}\p{N}]/u
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' }, ENTITY = /&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi
const unhtml = s => s.replace(ENTITY, (m, d, x, n) => { const c = d ? +d : x ? parseInt(x, 16) : 0; return n ? NAMED[n] ?? m : c && c < 0x110000 ? String.fromCodePoint(c) : m })
const attempt = f => { try { return f() } catch { return undefined } }

/** Leave a note on a joined text about the step that made it. */
export const note = (n, whole) => { n.whole = whole; n.holds = true; return n }

/** Part of a joined text that holds such notes: remember what it was cut from. */
export function cutOf(n, s, r) { r.holds = true; r.cut = n.cut ? [n.cut[0], n.cut[1] + s] : [n, s]; return r }

// ---- the steps ----
/** Text that was already long enough: padding did nothing, but would if it got shorter. */
export const unpadded = (o, f, side) => note(mk('cat', o.v, { parts: [o] }), { src: o, f, side })

/** `parts` were joined by `sep`. If they are one text that was split, joining is a replacement of what was split on. */
export function rejoined(joined, items, sep) {
  if (typeof sep !== 'string' || !sep || items.length < 2) return joined
  const a = items[0], hits = []; let gap
  for (const [i, x] of items.entries()) {
    if (x?.t !== 'sub' || x.src !== a.src) return joined
    if (!i) continue
    const from = items[i - 1].e, g = x.src.v.slice(from, x.s)
    if (x.s < from || i > 1 && g !== gap) return joined
    gap = g; hits.push([from, g.length, sep])
  }
  if (a.s !== 0 || items[items.length - 1].e !== a.src.v.length) return joined
  return note(joined, { src: a.src, hits, f: x => (gap ? x.split(gap) : Array.from(x)).join(sep) })
}

/** Text between tags, as the page shows it: `raw` is the HTML, `shown` what the browser made of it. Null if they don't agree. */
export function shownText(raw, shown, decode) {
  if (!raw.v.includes('&')) return null
  const re = /&(?:#x?[\da-f]+|[a-z][a-z\d]*);?/gi, parts = [], hits = []; let at = 0, m
  while ((m = re.exec(raw.v))) {
    const c = decode(m[0]); if (c === m[0]) continue
    parts.push(slice(raw, at, m.index)); at = re.lastIndex
    parts.push(mk('map', c, { src: slice(raw, m.index, at), f: decode, back: (n, t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;') })); hits.push([m.index, m[0].length, c])
  }
  parts.push(slice(raw, at, raw.v.length))
  const v = parts.map(p => p.v).join('')
  return v === shown ? note(mk('cat', v, { parts }), { src: raw, hits, f: s => s.replace(re, decode), undo: [['&', '&amp;'], ['<', '&lt;']] }) : null
}

// ---- backwards ----
/** Inputs that padding turns into `text`, with as much padding gone as can go. Zeros may be part of a number, so there the old amount is tried first. */
export function unpad(f, side, text, padding) {
  const start = side === 'padStart', out = [], n = Math.min(text.length, 500), cut = k => start ? text.slice(k) : text.slice(0, text.length - k)
  const ok = x => attempt(() => f(x)) === text
  if (padding && padding <= n && WORD.test(start ? text[0] : text[text.length - 1]) && ok(cut(padding)) && cut(padding)) out.push(cut(padding))
  for (let k = n; k >= 0 && out.length < KEEP; k--) { const x = cut(k); if (x && ok(x) && !out.includes(x)) { out.push(x); break } }
  return out.length || !ok('') ? out : ['']
}

/** What undoes this step, as [what it wrote, what was there]. */
function rules({ hits, f, undo }) {
  const out = new Map(undo), add = (made, was) => { if (made && made !== was && !out.has(made)) out.set(made, was) }
  const seen = [...new Map(hits.slice(0, 500).map(h => [h.was + '\0' + h.made, h])).values()].sort((a, b) => (b.was === ' ') - (a.was === ' ') || a.was.length - b.was.length)
  for (const { was, made } of seen) {
    if (coded(was, made) || !letters(was) && !letters(made)) { add(made, was); continue }
    // "aB" to "a B" only puts something in between.
    const d = diff(was, made); if (d.s === d.e && !WORD.test(d.mid)) add(d.mid, '')
    // "C" to "-c": the same mark goes before any other capital.
    const mark = made.slice(0, -1); if (/^[A-Z]$/.test(was) && mark && !WORD.test(mark) && made === mark + was.toLowerCase()) for (let c = 97; c < 123; c++) add(mark + String.fromCharCode(c), String.fromCharCode(c - 32))
  }
  if (f) for (const c of ' _-.,;:/\\|\'"&<>()[]{}+*=!?#%@~^$`\n\t') add(attempt(() => f(c)), c)
  else for (const k of ['amp', 'lt', 'gt', 'quot', 'apos']) add(`&${k};`, NAMED[k])
  if (!f) { add('&#39;', "'"); add('&#039;', "'") }
  return [...out].sort((a, b) => b[0].length - a[0].length)
}
const coded = (was, made) => was !== made && (unhtml(made) === was || unhtml(was) === made)
/** Marks that became marks, or a sign and its code: the step is about how the text is written, not about what it says. */
const plain = (was, made) => coded(was, made) || letters(was) === letters(made)
const letters = s => s.replace(/<\/?[a-z][^>]*>/gi, '').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase()

/** What the changed part may have looked like before the step. */
function mids(text, w) {
  const spots = [], undo = rules(w)
  for (let i = 0; i < text.length;) { const r = undo.find(r => text.startsWith(r[0], i)); if (r) { spots.push([i, ...r]); i += r[0].length } else i++ }
  const build = use => { let s = '', at = 0; spots.forEach(([i, made, was], k) => { if (use(k, made)) { s += text.slice(at, i) + was; at = i + made.length } }); return s + text.slice(at) }
  const out = new Set([build(() => true), text])
  for (const kind of new Set(spots.map(s => s[1]))) out.add(build((k, made) => made === kind))
  if (spots.length <= 4) for (let bits = 1; bits < 1 << spots.length; bits++) out.add(build(k => bits >> k & 1))
  return [...out].slice(0, MAX)
}

/** Did only the replacement itself change, the same way everywhere? */
function respelled(hits, v, text) {
  const made = hits[0]?.made, size = made === undefined ? NaN : made.length + (text.length - v.length) / hits.length
  if (!Number.isInteger(size) || size < 0 || hits.some(h => h.made !== made || coded(h.was, made))) return false
  const now = text.slice(hits[0].s, hits[0].s + size); let s = '', at = 0
  if (letters(made) !== letters(now)) return false
  for (const h of hits) { s += v.slice(at, h.s) + now; at = h.e }
  return s + v.slice(at) === text
}

/** Inputs that would make this step say `text`, best first, and whether they come before changing the pieces themselves. */
function inputs(w, v, text) {
  if (w.side) return { list: unpad(w.f, w.side, text, 0), first: true }
  let moved = 0
  const hits = w.hits.map(([i, len, made]) => { const s = i + moved; moved += made.length - len; return { i, end: i + len, was: w.src.v.slice(i, i + len), made, s, e: s + made.length } })
  const d = diff(v, text); let { s, e } = d
  const hit = hits.filter(h => h.s < e && h.e > s)
  if (hit.some(h => !plain(h.was, h.made))) return { list: [] }
  if (hit.length) { s = Math.min(s, hit[0].s); e = Math.max(e, hit[hit.length - 1].e) }
  const back = (p, end) => { let q = p; for (const h of hits) { if (h.s > p || h.s === p && (end || h.e > p)) break; q = h.end + p - h.e } return q }
  const src = w.src.v, a = back(s), b = Math.max(back(e, true), a), mid = text.slice(s, text.length - (v.length - e)), list = []
  // "<b>bold</b>" made from "*bold*": taking it as typed would write the step's own marks into the text that went in.
  const baked = hit.some(h => letters(h.made) && !coded(h.was, h.made))
  for (const m of mids(mid, { ...w, hits })) {
    if (baked && m === mid) continue
    const x = src.slice(0, a) + m + src.slice(b)
    if (x !== src && !list.includes(x) && (!w.f || attempt(() => w.f(x)) === text) && list.push(x) === KEEP) break
  }
  return { list, first: !respelled(hits, v, text) }
}

/** Every noted step whose text holds the whole change, the innermost first. */
function around(root, d) {
  const out = [], stack = [{ n: root, at: 0, from: 0, to: root.v.length }]
  while (stack.length) {
    const { n, at, from, to } = stack.pop(), a = Math.max(from, at), b = Math.min(to, at + n.v.length)
    if (!n.holds || a > d.s || b < d.e) continue
    if (n.cut) { stack.push({ n: n.cut[0], at: at - n.cut[1], from: a, to: b }); continue }
    if (n.whole) out.push({ w: n.whole, v: n.v, at, a, b })
    let x = at; for (const p of n.parts) { if (p.holds) stack.push({ n: p, at: x, from: a, to: b }); x += p.v.length }
  }
  return out.reverse()
}

let nested = 0
/** Goals for the texts that went into such steps: [to try before the pieces, to try after them]. */
export function wholes(root, text, goals) {
  const before = [], after = [], d = diff(root.v, text)
  if (nested > 5) return [before, after]
  nested++
  try {
    for (const { w, v, at, a, b } of around(root, d).slice(0, 6)) {
      const { list, first } = inputs(w, v, v.slice(0, a - at) + text.slice(a, text.length - (root.v.length - b)) + v.slice(b - at))
      for (const x of nested > 2 ? list.slice(0, 1) : list) (first ? before : after).push(...goals(w.src, x))
    }
  } finally { nested-- }
  return [before, after]
}

/**
 * "Hello wor…" to "Hi": the cut and its mark are gone, so what was typed is the text itself. The mark is never made to say
 * the rest: that would put the same ending on every long text. Undefined when this isn't such a change.
 */
export function uncut(parts, whole, text) {
  const d = diff(whole, text); let at = 0
  for (const [i, p] of parts.entries()) {
    const a = at, mark = parts[i + 1]; at += p.v.length
    if (p.t !== 'sub' || p.s !== 0 || p.e >= p.src.v.length || p.src.t !== 'lit' || !mark || !/^\s*(…|\.{2,})$/.test(mark.v)) continue
    const end = at + mark.v.length, now = text.slice(a, text.length - (whole.length - end))
    if (a > d.s || end < d.e || !now || now.endsWith(mark.v)) continue
    const more = now.startsWith(p.v) ? now.slice(p.v.length) : 'x'
    if (more && WORD.test(more)) return now === p.src.v ? [] : [{ lit: p.src, text: now }]
  }
}
/** The same change once. */
export const once = goals => goals.filter((g, i) => !g.lit || g.key || goals.findIndex(h => !h.key && h.lit?.id === g.lit.id && h.text === g.text) === i)
