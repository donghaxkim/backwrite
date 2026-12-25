// A page's HTML as source, like the code: every text and every attribute that a person sees has a place in it, and so can be
// changed there. All other characters stay as they are.
//
// Where does a text of the page stand in the HTML? Browsers repair what is wrong in HTML (a missing </p>, a row without a
// tbody, text between two rows of a table, which goes in front of it), so looking for the text is not enough. The browser is asked
// instead: it reads the page twice, once as it is and once with a number in every tag and with every word replaced by a
// number. The second page has the same shape, and shows for every place where it was written. What doesn't agree in the two,
// letter for letter, has no place, and an edit to it is refused.
//
// Scripts in the page run one after the other once all of it is there, as one program (see `script`).
import { Parser } from 'acorn'
import { compile } from './compile.js'
import { split } from './files.js'
import { SPACE, tokens } from './html.js'

// ---- &amp; and the like ----
const CODE = /&(?:#(?:x[\da-f]+|\d+);?|[a-z][a-z\d]*;?)|\r\n?/gi
/** What the browser makes of such codes, asked in a document of its own. In an attribute, `&copy=1` is not one. */
function decoder(doc) {
  const known = new Map(), area = doc.createElement('textarea'), box = doc.createElement('div')
  return (code, next, attr) => {
    if (code[0] === '\r') return '\n'
    const k = attr && !code.endsWith(';') && /[=a-z\d]/i.test(next) ? next : '', key = code + k + (attr ? '"' : ''); let r = known.get(key)
    if (r === undefined) {
      if (attr) { box.innerHTML = `<i title="x${code}${k}"></i>`; r = box.firstChild.getAttribute('title').slice(1); if (k) r = r.slice(0, -1) } else { area.innerHTML = 'x' + code; r = area.value.slice(1) }
      known.set(key, r)
    }
    return r
  }
}
/** What a stretch of HTML says, and where each letter of it starts: { value, at }, with `at` null when they are the same. */
function read(raw, decode, attr) {
  if (!/[&\r]/.test(raw)) return { value: raw, at: null }
  let value = '', from = 0; const at = [], plain = (s, e) => { for (let i = s; i < e; i++) at.push(i); value += raw.slice(s, e) }
  for (const m of raw.matchAll(CODE)) {
    const v = decode(m[0], raw[m.index + m[0].length] ?? '', attr); if (v === m[0]) continue
    plain(from, m.index); from = m.index + m[0].length
    for (let i = 0; i < v.length; i++) at.push(i ? -1 : m.index); value += v
  }
  plain(from, raw.length); at.push(raw.length)
  return { value, at }
}
const MARKS = { '&': '&amp;', '<': '&lt;', '\u00a0': '&nbsp;', '\r': '&#13;', '"': '&quot;', "'": '&#39;' }
/** The HTML for a changed text. What nobody touched stays as it was written. */
function writer(raw, how, decode) {
  const attr = how.q !== undefined, marks = attr ? how.q ? new RegExp(`[&\u00a0\\r${how.q}]`, 'g') : /[&\u00a0\r"]/g : /[&<\u00a0\r]/g
  const spell = t => t.replace(marks, c => MARKS[c])
  return text => {
    if (how.whole) return text.replace(new RegExp(`</(?=${how.whole})`, 'gi'), '<\\/')
    const { value, at } = read(raw, decode, attr), put = i => at ? at[i] : i; let s = 0, e = 0
    while (s < value.length && s < text.length && value[s] === text[s]) s++
    while (e < value.length - s && e < text.length - s && value[value.length - 1 - e] === text[text.length - 1 - e]) e++
    while (s && put(s) < 0) s--
    while (e && put(value.length - e) < 0) e--
    let out = raw.slice(0, put(s)) + spell(text.slice(s, text.length - e)) + raw.slice(put(value.length - e))
    // "R&" and "amp;" next to each other would be one sign.
    if (read(out, decode, attr).value !== text) out = spell(text)
    return attr && !how.q && (/[\s"'`=<>]/.test(out) || !out) ? `"${out.replace(/"/g, '&quot;')}"` : out
  }
}

// ---- which place belongs to which part of the page ----
const inner = n => n.localName === 'template' && n.content || n
/** All nodes in order, with what is in a <template>. */
const nodes = root => { const out = [], stack = [root]; while (stack.length) { const n = stack.pop(); out.push(n); const l = inner(n).childNodes; for (let i = l.length - 1; i >= 0; i--) stack.push(l[i]) } return out }
const FROM = 0xe000, STEP = 4096, sign = k => String.fromCharCode(FROM + Math.floor(k / STEP), FROM + k % STEP)
/** Attributes that say how something is made and never what is shown or worked with. */
const BUILT = /^(id|class|type|name|for|on.*|href|src|srcset|rel|target|role|xmlns.*|charset|method|action|lang|dir|tabindex|content|http-equiv|media|sizes|integrity|crossorigin|loading|decoding|autocomplete|pattern|accept|fill|stroke|d|points|viewbox|xlink:.*)$/
const SHOWN = /^(value|placeholder|alt|title|aria-label|label)$/, SHAPE = /^(style|width|height|[xy][12]?|c[xy]|r[xy]?|transform)$/, JS = /^(|module|(text|application)\/(x-)?(java|ecma)script)$/i

/** One version of a page: { doc, spots, lits, scripts, missing }. `files` are the others that belong to it, by name. */
function parsed(html, from, to, win, files) {
  const make = new win.DOMParser(), text = html.slice(from, to), doc = make.parseFromString(text, 'text/html'), decode = decoder(win.document.implementation.createHTMLDocument(''))
  const toks = tokens(html, from, to), words = [], lits = [], spots = [], add = (s, e, value, label, how) => { const raw = html.slice(s, e), l = { kind: 'html', html: true, value, start: s, end: e, raw, label, role: 'named', write: writer(raw, how, decode) }; return lits.push(l) - 1 }
  const nonce = 'bw' + Math.random().toString(36).slice(2, 8)
  let second = '', at = from
  for (const [i, t] of toks.entries()) {
    if (t.tag) { second += html.slice(at, t.name) + ` ${nonce}="${i}"`; at = t.name }
    if (t.text !== 'data') continue
    const r = t.read = read(html.slice(t.s, t.e), decode, false)
    second += html.slice(at, t.s) + r.value.replace(/[^ \t\n\f\r]+/g, (w, p) => { words.push({ t, p, w }); return sign(words.length - 1) }); at = t.e
  }
  second += html.slice(at, to)
  const twin = make.parseFromString(second, 'text/html'), A = nodes(doc), B = nodes(twin), used = new Set(), scripts = [], missing = [], told = new Set()
  const same = A.length === B.length && A.every((n, i) => n.nodeType === B[i].nodeType && n.nodeName === B[i].nodeName)
  if (same && words.length < STEP * 4096) for (const [i, n] of A.entries()) {
    const m = B[i], up = n.parentNode?.nodeType === 11 ? null : n.parentNode
    if (n.nodeType === 3) {
      if (!n.data.trim() || up && /^(script|style|title|textarea)$/.test(up.localName) && up.namespaceURI.endsWith('xhtml')) continue
      const parts = place(n.data, m.data, up); if (parts) spots.push({ i, kind: 'text', parts })
    } else if (n.nodeType === 1 && m.hasAttribute(nonce)) {
      const k = +m.getAttribute(nonce), t = toks[k], own = toks[k + 1], label = `<${n.localName}>`
      if (t?.tag !== n.localName.toLowerCase()) continue
      if (n.localName === 'script' && !told.has(k)) { told.add(k); script(n, t, own) }
      for (const a of t.attrs) {
        if (BUILT.test(a.name) && !(a.name === 'onload' && n === doc.body)) continue
        const was = n.getAttributeNames().find(x => x.toLowerCase() === a.name), { value } = read(html.slice(a.s, a.e), decode, true); if (was === undefined || n.getAttribute(was) !== value) continue
        if (a.name === 'onload') { if (value === html.slice(a.s, a.e)) scripts.push({ s: a.s, e: a.e, pre: 'window.onload=function(event){', post: '\n}' }); continue }
        const hidden = !SHOWN.test(a.name) && !SHAPE.test(a.name) || a.name === 'value' && !(/^(input|button)$/.test(n.localName) && !/^(hidden|checkbox|radio|file|image)$/i.test(n.getAttribute('type'))) || a.name === 'title' && n.localName === 'link'
        spots.push({ i, kind: 'attr', name: was, hidden, parts: [add(a.s, a.e, value, `<${n.localName} ${was}>`, { q: a.q })] })
      }
      // <textarea>, and data in a <script> or a <style>: one text, that starts after a first line break.
      if (/^(script|style|title|textarea)$/.test(n.localName) && n.namespaceURI.endsWith('xhtml') && own?.text && n.childNodes.length === 1) {
        const rc = own.text === 'words'; let s = own.s; if (n.localName === 'textarea' && /[\r\n]/.test(html[s])) s += html.startsWith('\r\n', s) ? 2 : 1
        const r = read(html.slice(s, own.e), decode, false), value = rc ? r.value : html.slice(s, own.e)
        if (value === n.firstChild.data && value.trim()) spots.push({ i: i + 1, kind: 'text', hidden: n.localName !== 'textarea', parts: [add(s, own.e, value, label, rc ? {} : { whole: n.localName })] })
      }
    }
  }
  /** The places of a text on the page: numbers of lits, and what stands between them. Null when they don't fit. */
  function place(data, signs, up) {
    const parts = [], label = up ? `<${up.localName}>` : ''; let open = null, at = 0, k = 0
    const close = () => { if (open) { const r = open.t.read, put = x => r.at ? r.at[x] : x, s = put(open.from), e = put(open.to); if (s < 0 || e < 0) return false; parts.push(add(open.t.s + s, open.t.s + e, r.value.slice(open.from, open.to), label, {})) } open = null; return true }
    while (k < signs.length) {
      const c = signs.charCodeAt(k)
      if (c < FROM || c >= FROM + STEP) { // white space: with the word next to it, when it is that text's own
        const from = k; while (k < signs.length && SPACE.test(signs[k])) k++
        if (k === from) return null
        const gap = signs.slice(from, k); if (data.slice(at, at + gap.length) !== gap) return null
        at += gap.length; const next = signs.length > k && words[(signs.charCodeAt(k) - FROM) * STEP + signs.charCodeAt(k + 1) - FROM]
        if (open && open.t.read.value.startsWith(gap, open.to)) open.to += gap.length
        else if (next && next.t.read.value.slice(Math.max(0, next.p - gap.length), next.p) === gap && next.p >= gap.length) { if (!close()) return null; open = { t: next.t, from: next.p - gap.length, to: next.p } }
        else { if (!close()) return null; parts.push(gap) }
        continue
      }
      const id = (c - FROM) * STEP + signs.charCodeAt(k + 1) - FROM, w = words[id]; k += 2
      if (!w || used.has(id) || data.slice(at, at + w.w.length) !== w.w) return null
      used.add(id); at += w.w.length
      if (!open || open.t !== w.t || open.to !== w.p) { if (!close()) return null; open = { t: w.t, from: w.p, to: w.p } }
      open.to = w.p + w.w.length
    }
    return at === data.length && close() ? parts : null
  }
  function script(n, t, own) {
    const src = n.getAttribute('src'); if (!JS.test(n.getAttribute('type') ?? '') || n.namespaceURI.endsWith('svg')) return
    if (src === null) { if (own?.text) scripts.push({ s: own.s, e: own.e }); return }
    const f = files(src); if (f) scripts.push({ s: f.start, e: f.end }); else missing.push(src)
  }
  // <body onload> is called after everything else, however early it stands.
  scripts.sort((a, b) => !!a.pre - !!b.pre)
  return { doc, spots, lits, scripts, missing, html: text, at: new Map(A.map((n, i) => [n, i])) }
}

/** Scripts and other parts for a document that is there already. The scripts have been read, and never run by themselves. */
function copies(doc, list, sheet) {
  const holder = doc.createElement('div'), out = [...list].map(n => doc.importNode(n, true))
  const still = s => { holder.innerHTML = '<script></script>'; const c = holder.firstChild; c.remove(); for (const a of s.attributes) c.setAttribute(a.name, a.value); c.textContent = s.textContent; return c }
  const fix = n => {
    if (n.nodeType !== 1 && n.nodeType !== 11) return n
    if (n.localName === 'script') return still(n)
    const css = n.localName === 'link' && /\bstylesheet\b/i.test(n.rel) && sheet(n.getAttribute('href'))
    if (typeof css === 'string') { const s = doc.createElement('style'); s.textContent = css; return s }
    for (const c of [...inner(n).childNodes]) { const x = fix(c); if (x !== c) c.replaceWith(x) }
    return n
  }
  return out.map(fix)
}

// ---- a page as something to run (see `build` in core.js) ----
const placed = new WeakMap(), JOIN = '\n;\n'
/**
 * `file` says which of several files is the page (see files.js); without it, the whole text is. `inside` is the `build` of a
 * project, which has scripts of its own: then only the texts of the page are added. `more`: { js, css } are files that belong to the page
 * though it doesn't name them, `styles(text)` gives the style sheets that the code of a project asks for.
 */
export function pageBuild(win, { file, inside, more } = {}) {
  const kept = new Map(), near = (p, dir) => { p = p.replace(/[?#].*$/, ''); const out = p.startsWith('/') ? [] : dir.split('/').slice(0, -1); for (const x of p.split('/')) if (x === '..') out.pop(); else if (x && x !== '.') out.push(x); return out.join('/') }
  const find = text => { const all = file === undefined ? [] : split(text), own = all.find(f => f.name === file); return { own: own ?? { start: 0, end: text.length }, all } }
  function get(text) {
    let r = kept.get(text); if (r) { kept.delete(text); kept.set(text, r); return r }
    const { own, all } = find(text), dir = file?.includes('/') ? file.slice(0, file.lastIndexOf('/') + 1) : '', named = p => !p ? undefined : /^(\w+:|\/\/)/.test(p) ? all.find(f => f.name === p) : all.find(f => f.name === near(p, dir))
    r = parsed(text, own.start, own.end, win, named); const plus = more?.js && all.find(f => f.name === more.js), look = more?.css && all.find(f => f.name === more.css)
    if (plus && !r.scripts.some(x => x.s === plus.start)) r.scripts.splice(r.scripts.findLastIndex(x => !x.pre) + 1, 0, { s: plus.start, e: plus.end })
    if (look && ![...r.doc.querySelectorAll('link')].some(l => named(l.getAttribute('href')) === look)) { const s = r.doc.createElement('style'); s.textContent = text.slice(look.start, look.end); r.doc.head.append(s) }
    if (more?.styles) { const s = r.doc.createElement('style'); s.setAttribute('data-backwrite', ''); s.textContent = more.styles(text).join('\n'); r.doc.head.append(s) }
    r.sheet = href => { const f = named(href); return f && text.slice(f.start, f.end) }
    kept.set(text, r); if (kept.size > 6) kept.delete(kept.keys().next().value)
    return r
  }
  const script = text => get(text).scripts.map(r => (r.pre ?? '') + text.slice(r.s, r.e) + (r.post ?? '')).join(JOIN)
  const note = (root, p, pairs) => placed.set(root, p.spots.filter(s => pairs.has(s.i)).map(s => ({ ...s, el: pairs.get(s.i) })))
  let head = null
  const page = {
    html: text => get(text).html, missing: text => get(text).missing,
    /** Put the page into `root`: the whole of it when that is the body, or else what stands in its body. */
    put(text, root) {
      const p = get(text), doc = root.ownerDocument, whole = root === doc.body, { documentElement: H, body, head: heads } = p.doc, at = p.at, pairs = new Map()
      const pair = (from, to) => { const a = [...from].flatMap(nodes), b = to.flatMap(nodes); if (a.length === b.length) a.forEach((n, i) => { if (n.nodeName === b[i].nodeName) pairs.set(at.get(n), b[i]) }) }
      if (whole) { for (const a of H.attributes) doc.documentElement.setAttribute(a.name, a.value); for (const a of body.attributes) if (a.name !== 'onload') doc.body.setAttribute(a.name, a.value) }
      const inHead = heads.innerHTML, still = head && head.doc === doc && head.inHead === inHead && head.list.every((n, i) => n.nodeType !== 1 || n.outerHTML === head.was[i])
      const list = still ? head.list : copies(doc, heads.childNodes, p.sheet)
      if (!still && head?.doc === doc) for (const n of head.list) n.remove()
      if (!still || list.some(n => n.parentNode !== doc.head)) doc.head.append(...list)
      if (doc === win.document) head = { doc, inHead, list, was: list.map(n => n.outerHTML) }
      pair(heads.childNodes, list)
      const own = copies(doc, body.childNodes, p.sheet); root.replaceChildren(...own); pair(body.childNodes, own)
      note(root, p, pairs)
    },
    /** Is this one of the parts that `put` keeps in the head? */
    keeps: n => !!head?.list.includes(n),
    clear() { for (const n of head?.list || []) n.remove(); head = null },
    spots: root => placed.get(root) || [],
    ...(!inside && { script }),
  }
  /** Lits of the page, numbered after those of the code. */
  function join(c, text) { const first = c.lits.length; for (const l of get(text).lits) c.lits.push({ ...l, id: c.lits.length }); if (file !== undefined && !inside) for (const f of find(text).all) for (const l of c.lits) if (l.start >= f.start && l.end <= f.end) l.file = f.name; return { ...c, spots: { first } } }
  return {
    page,
    traced(text, explain) {
      if (inside) return join(inside.traced(text, explain), text)
      const { scripts, html } = get(text), body = [], regions = []
      for (const [i, r] of scripts.entries()) {
        const ast = new Parser({ ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowHashBang: false }, text.slice(0, r.e), r.s).parse()
        // Only the first of them can make the program strict, for they are one.
        if (i || r.pre) for (const s of ast.body) delete s.directive
        body.push(...ast.body); regions.push({ ...r, list: ast.body })
      }
      return join(compile(text, explain, explain ? null : html, { ast: { type: 'Program', sourceType: 'script', start: 0, end: text.length, body }, regions, join: JOIN }), text)
    },
    plain: text => inside ? inside.plain(text) : script(text),
    env: () => inside ? inside.env() : {},
  }
}
