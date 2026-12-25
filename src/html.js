// Reads the text of an HTML page into its tags and texts, each with its place.
const WHOLE = /^(script|style|xmp|iframe|noembed|noframes)$/, WORDS = /^(title|textarea)$/
export const SPACE = /[ \t\n\f\r]/
/**
 * Tags and texts of h[from..to), as a browser reads them: { tag, s, e, name: where its name ends, attrs: [{ name, s, e, q }] },
 * { close, s, e } and { text: 'data' | 'words' | 'whole', s, e }. `words` is text in which only &amp; and the like count, `whole` one in which
 * nothing does.
 */
export function tokens(h, from = 0, to = h.length) {
  const out = [], foreign = []; let i = from, at = from
  const text = (s, e, kind = 'data') => { if (e > s) out.push({ text: kind, s, e }) }
  const skip = (mark, k) => { const p = h.indexOf(mark, k); return p < 0 || p >= to ? to : p + mark.length }
  const inside = () => foreign[foreign.length - 1]
  while (i < to) {
    const lt = h.indexOf('<', i); if (lt < 0 || lt >= to) break
    const c = h[lt + 1] ?? '', end = c === '/', first = end ? h[lt + 2] ?? '' : c
    if (c === '!' || c === '?' || end && !/[a-z]/i.test(first)) {
      if (end && !first) break
      text(at, lt)
      if (h.startsWith('<!--', lt)) { const m = /^<!--(?:-?>|[^]*?(?:--!?>))/.exec(h.slice(lt, to)); i = m ? lt + m[0].length : to }
      else if (/svg|math/.test(inside()) && h.startsWith('<![CDATA[', lt)) { i = skip(']]>', lt); text(lt + 9, Math.max(lt + 9, i - 3), 'whole') }
      else i = skip('>', lt)
      at = i; continue
    }
    if (!/[a-z]/i.test(first)) { i = lt + 1; continue }
    // ---- a tag ----
    let k = lt + (end ? 2 : 1); while (k < to && !/[ \t\n\f\r/>]/.test(h[k])) k++
    const name = h.slice(lt + (end ? 2 : 1), k).toLowerCase(), named = k, attrs = []; let closed = false
    for (;;) {
      while (k < to && (SPACE.test(h[k]) || h[k] === '/')) k++
      if (k >= to) break
      if (h[k] === '>') { closed = true; break }
      const a = k++; while (k < to && !/[ \t\n\f\r/>=]/.test(h[k])) k++
      const key = h.slice(a, k).toLowerCase(); let j = k; while (j < to && SPACE.test(h[j])) j++
      if (h[j] !== '=' || j >= to) continue
      j++; while (j < to && SPACE.test(h[j])) j++
      const q = h[j]; let s, e
      if (q === '"' || q === "'") { s = j + 1; e = h.indexOf(q, s); if (e < 0 || e >= to) { k = to; break } k = e + 1 }
      else if (q === '>') { k = j; continue } else { s = e = j; while (e < to && !/[ \t\n\f\r>]/.test(h[e])) e++; k = e }
      if (!attrs.some(x => x.name === key)) attrs.push({ name: key, s, e, q: q === '"' || q === "'" ? q : '' })
    }
    text(at, lt)
    if (!closed) { at = i = to; break }
    const self = h[k - 1] === '/'; i = at = k + 1
    if (end) { out.push({ close: name, s: lt, e: i }); const n = foreign.lastIndexOf(name); if (n >= 0) foreign.length = n; continue }
    out.push({ tag: name, s: lt, e: i, name: named, attrs })
    if (/^(svg|math)$/.test(name) || /^(svg|math)$/.test(inside()) && /^(foreignobject|desc|title)$/.test(name)) { if (!self) foreign.push(name) }
    if (/^(svg|math)$/.test(inside())  || !WHOLE.test(name) && !WORDS.test(name) && name !== 'plaintext' || inside() === name) continue
    const stop = name === 'plaintext' ? to : closing(h, name, i, to)
    text(i, stop, WORDS.test(name) ? 'words' : 'whole'); i = at = stop
  }
  text(at, to)
  return out
}
/** Where the text of a <script>, <style> or <title> ends. */
function closing(h, name, from, to) {
  const re = name === 'script' ? /<!--|-->|<(\/?)script(?=[ \t\n\f\r/>])/gi : new RegExp(`<(/)${name}(?=[ \\t\\n\\f\\r/>])`, 'gi'); let m, hidden = false, twice = false
  re.lastIndex = from
  while ((m = re.exec(h)) && m.index < to) {
    if (m[0] === '<!--') hidden = true; else if (m[0] === '-->') hidden = twice = false
    else if (!m[1]) { if (hidden) twice = true } else if (twice) twice = false; else return m.index
  }
  return to
}

/** Does this text start like a page, and not like a program? */
export const isPage = text => /^\ufeff?\s*(?:<!--[^]*?-->\s*)*<(?:!doctype\b|[a-z][\w-]*[\s/>])/i.test(text)
