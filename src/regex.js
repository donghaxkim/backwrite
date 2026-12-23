// Where in the text did a regular expression match, and where is each of its groups?
// The program's own regex always makes the one real call. The positions come from a private copy (flag `d`), so the
// program's lastIndex, flags, result shape and patched methods are never touched. If the copy disagrees, nothing is traced.
const RP = RegExp.prototype, SP = String.prototype, R = RegExp
export const exec = RP.exec
const own = {}, FLAGS = []
for (const [f, k] of [['g', 'global'], ['i', 'ignoreCase'], ['m', 'multiline'], ['s', 'dotAll'], ['u', 'unicode'], ['v', 'unicodeSets'], ['y', 'sticky']]) { const get = Object.getOwnPropertyDescriptor(RP, k)?.get; if (get) FLAGS.push([f, get]) }
const source = Object.getOwnPropertyDescriptor(RP, 'source').get
for (const k of ['match', 'matchAll', 'replace', 'replaceAll', 'split']) own[k] = [SP[k], Symbol[k === 'replaceAll' ? 'replace' : k], RP[Symbol[k === 'replaceAll' ? 'replace' : k]]]

/** Is this method on this pattern the browser's own from end to end? */
export const builtin = (k, p) => {
  if (!own[k] || SP[k] !== own[k][0]) return false
  if (typeof p === 'string') return true
  try { source.call(p) } catch { return false }
  return p !== RP && p.exec === exec && p[own[k][1]] === own[k][2]
}
const flagsOf = p => { let s = ''; for (const [f, get] of FLAGS) if (get.call(p)) s += f; return s }

const copies = new Map()
/** A private copy with the flags in `add` on and `drop` off. A string is a pattern here, as it is in match(). */
function copy(p, add, drop) {
  const src = typeof p === 'string' ? p : source.call(p), flags = (typeof p === 'string' ? '' : flagsOf(p)).replace(drop, '') + add, key = flags + '/' + src
  let c = copies.get(key)
  if (c === undefined) {
    if (copies.size > 500) copies.clear()
    try { c = new R(src, flags) } catch { c = null } // no `d` in this browser
    copies.set(key, c)
  }
  return c
}
const from = (c, text, i) => { c.lastIndex = i; return exec.call(c, text) }
const wide = FLAGS.filter(([f]) => f === 'u' || f === 'v')
const next = (c, text, i) => i + (wide.some(([, get]) => get.call(c)) && text.codePointAt(i) > 0xffff ? 2 : 1)

/** [start, end] of the whole match and of each group, for a match known to begin at `at`. */
function spans(p, text, at, whole) {
  const c = copy(p, 'dy', /[gy]/g), m = c && from(c, text, at)
  return m && m[0] === whole ? m.indices : [[at, at + whole.length]]
}
/** Swap the plain texts of one match for traced slices of the same text, in place. */
export function trace(m, groups, p, text, at, cut) {
  const s = typeof p === 'string' ? [[at, at + m[0].length]] : spans(p, text, at, m[0])
  const one = (x, r) => r && x === text.slice(r[0], r[1]) ? cut(r[0], r[1]) : x
  for (let i = 0; i < m.length; i++) m[i] = one(m[i], s[i])
  if (groups && s.groups) for (const k of Object.keys(s.groups)) groups[k] = one(groups[k], s.groups[k])
  return m
}
/** The result of exec, or of match without `g`. */
export function traceResult(m, p, text, cut, input) {
  if (!m) return m
  trace(m, m.groups, typeof p === 'string' ? new R(p) : p, text, m.index, cut); m.input = input
  return m
}
/** The result of match with `g`: only the texts are given, so walk the text again. */
export function traceAll(found, p, text, cut) {
  const c = found && copy(p, '', /$^/)
  if (!c) return found
  const out = []; let at = 0, m
  while (out.length < found.length && (m = from(c, text, at))) { if (m[0] !== found[out.length]) return found; out.push(cut(m.index, m.index + m[0].length)); at = m[0] ? c.lastIndex : next(c, text, c.lastIndex) }
  return out.length === found.length ? out : found
}
/** matchAll stays lazy: each match is traced when it is asked for. */
export function traceEach(it, p, text, cut, input) {
  const step = it.next, q = typeof p === 'string' ? p : copy(p, '', /$^/)
  Object.defineProperty(it, 'next', { configurable: true, writable: true, value() { const r = step.call(this); if (!r.done && q !== null) traceResult(r.value, q, text, cut, input); return r } })
  return it
}
/** split by a regex: walk the text as the language says, and keep the walk only if it gives the same pieces. */
export function splitAt(parts, p, text, cut) {
  const c = copy(p, 'dg', /[gy]/g), out = [], limit = parts.length
  if (!c || !text) return text ? parts : parts.map(() => cut(0, 0))
  let p0 = 0, q = 0, m
  while (out.length < limit && q < text.length && (m = from(c, text, q)) && m.index < text.length) {
    const e = Math.min(c.lastIndex, text.length)
    if (e === p0) { q = next(c, text, Math.max(q, m.index)); continue }
    out.push([p0, m.index], ...m.indices.slice(1)); p0 = q = e
  }
  if (out.length < limit) out.push([p0, text.length])
  return parts.map((x, i) => { const r = out[i]; return r && x === text.slice(r[0], r[1]) ? cut(r[0], r[1]) : x })
}
/** The $1, $&, $<name>... marks in a replacement text. */
export function template(s) {
  const re = /\$(?:([$&`'])|(\d\d?)|<([^>]*)>)/g, out = []; let m
  while ((m = from(re, s, re.lastIndex))) out.push({ s: m.index, e: re.lastIndex, c: m[1], d: m[2], name: m[3] })
  return out
}
