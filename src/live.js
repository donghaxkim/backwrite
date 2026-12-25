// Makes a running page editable: click text to retype it, drag shapes to resize or move them.
import { run } from './core.js'
import { N, OPS, op, flat, parseNode, u } from './runtime.js'
import { allLits, leaves, solveLeaf, replay } from './solve.js'
import { fakes } from './faking.js'
import { editFor, applyEdit } from './core.js'
import { rough, spread } from './choose.js'
import { selection } from './select.js'
import { REACHED, savedData } from './saved.js'
import { SAYS } from './later.js'
import { place } from './explain.js'
import { beside } from './aside.js'
import { heading, split } from './files.js'
import { isPage } from './html.js'
import { pageBuild } from './page.js'
import { refit, seen } from './refit.js'
import { writes } from './writing.js'

const SVG = 'http://www.w3.org/2000/svg'
const MEASURES = /getBoundingClientRect|getComputedStyle|(client|offset|scroll)(Width|Height|Left|Top)|innerWidth|innerHeight|getBBox|measureText/
const GEOMETRY = /^([xy][12]?|c[xy]|r[xy]?|width|height|left|top|right|bottom|transform)$/

// Running these a second time to explain a refusal could change the real page or saved data.
const OUTSIDE = /indexedDB|\.cookie|\b(window|self|globalThis|parent|top|frames|defaultView)\s*(\?\.|\.|\[)\s*['"`]?document/

/** The number inside a traced string such as "120px", as something we can solve for. */
function numberIn(n) {
  if (!(n instanceof N)) return null
  if (typeof n.v === 'number') return { num: n, unit: '' }
  const parts = flat(n), nums = parts.filter(p => p.t === 'fmt')
  const rest = parts.filter(p => p.t !== 'fmt').map(p => p.v).join('').trim()
  if (nums.length === 1 && !/\d/.test(rest)) return { num: nums[0].num, unit: rest }
  if (!nums.length && /^-?[\d.]+[a-z%]*$/i.test(n.v.trim())) return { num: parseNode(n, parseFloat), unit: n.v.trim().replace(/^[-\d.]+/, '') }
  return null
}
function translateIn(n) {
  if (!(n instanceof N) || !/^\s*translate(3d)?\(/.test(n.v) || /\).*\(/.test(n.v)) return null
  const nums = flat(n).filter(p => p.t === 'fmt').map(p => p.num)
  return nums.length === 2 ? nums : null
}

/**
 * Runs a program in this page and makes what it shows editable. `source` is JavaScript, or a whole page as text: `live("<!doctype html>...")`.
 * Or `{ html, js, css }`, or `{ files: { 'index.html': ..., 'app.js': ... } }`, where the page loads its scripts and styles by name.
 * A file named by a whole address (`"https://..."`) is a library: it runs, and is never changed.
 */
export function live(source, opts = {}) {
  const win = opts.window || window, doc = win.document, root = opts.root || doc.body
  if (source && typeof source === 'object') return site(source, opts, win)
  const build = opts.build || (isPage(source) ? pageBuild(win) : undefined), page = build?.page, code = page?.script ?? (s => s)
  const first = root.innerHTML, headCount = doc.head.childNodes.length, attrsOf = el => [...el.attributes].map(a => [a.name, a.value]), bodyAttrs = attrsOf(doc.body), htmlAttrs = attrsOf(doc.documentElement)
  const saved = savedData(win)
  let was = null
  let lastHover = null, program = null, drag = null, offer = null, refused = null, box, input = null, dead = false, busy = null

  const runOpts = {
    window: win, root, choose: opts.choose, locked: opts.locked, maxLoops: opts.maxLoops, console: opts.console,
    build,
    reset(source) {
      saved.rewind(code(source))
      if (!page) root.innerHTML = first
      const extra = [...doc.head.childNodes].filter(n => !page?.keeps(n)); while (extra.length > headCount) extra.pop().remove()
      const back = (el, was) => { for (const a of [...el.attributes]) if (!was.some(([k]) => k === a.name)) el.removeAttribute(a.name); for (const [k, v] of was) if (el.getAttribute(k) !== v) el.setAttribute(k, v) }
      back(doc.body, bodyAttrs); if (page && root === doc.body) back(doc.documentElement, htmlAttrs)
      page?.put(source, root)
    },
    page: () => first, ran: saved.note, held: () => saved.held,
    html: () => root.innerHTML,
    skipCheck: s => MEASURES.test(s = code(s)) || REACHED.test(s),
    noExplain: s => OUTSIDE.test(s = code(s)) || REACHED.test(s),
    plainGlobals(empty, source) {
      const d = beside(win)
      let r = d.body
      if (root !== doc.body) { r = d.createElement(root.tagName); for (const a of root.attributes) r.setAttribute(a.name, a.value); d.body.append(r) }
      if (page) page.put(source, r); else r.innerHTML = first; writes(d, r)
      return { document: d, __root: r, ...saved.copies(empty), __html: () => r.innerHTML }
    },
  }
  /** Stop an edit that is still being checked: the page is about to be used for something else. */
  const giveUp = () => { if (busy) { busy.stopped = true; busy.now?.dispose(); busy = null } }
  const start = src => { giveUp(); program?.dispose(); program = (opts.run || run)(src, runOpts); offer = refused = null; hide(); return program }

  // ---- finding what is under the pointer ----
  const outs = () => [...program.outputs.values()].filter(o => o.el && o.node && o.el.isConnected)
  const rectOf = o => { if (o.el.nodeType === 1) return o.el.getBoundingClientRect(); const r = doc.createRange(); r.selectNodeContents(o.el); return r.getBoundingClientRect() }
  const edges = r => ({ top: r.top, bottom: r.bottom })
  const inside = (r, x, y, m = 2) => x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m
  const blind = () => [...program.blind.values()].filter(o => o.el?.isConnected)
  function textAt(el, x, y, from = outs()) {
    const c = from.filter(o => o.kind === 'text' && (o.el === el || o.el.parentNode === el))
    return c.find(o => inside(rectOf(o), x, y)) || (c.length === 1 && inside({ ...edges(rectOf(c[0])), left: -1e9, right: 1e9 }, x, y) && !outs().some(o => o.el === el && o.kind !== 'text') ? c[0] : null)
  }

  /** The label of a button in the page's HTML: a click is for the button. With Alt held down, it is for the label. */
  const presses = (o, e) => !!o?.html && !e.altKey && !!e.target.closest?.('button,select,[onclick],[role=button]')
  /** Where one end of a line is on the screen. */
  const tip = (el, i) => { const m = el.getScreenCTM?.(), x = el['x' + i]?.baseVal.value, y = el['y' + i]?.baseVal.value; return m && x !== undefined ? { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f } : null }
  const middle = r => ({ x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 })
  /** All the ways this element can be pulled, each tied to a traced number. */
  function handles(el, x, y, from = outs()) {
    const mine = from.filter(o => o.el === el && (o.kind === 'attr' || o.kind === 'style'))
    if (!mine.length) return []
    const list = [], svg = el.namespaceURI === SVG && el.localName !== 'svg'
    const get = (name, kind) => mine.filter(o => o.name === name && o.kind === kind).pop()
    const latest = (p, key) => (p.outputs.get(key) || p.blind.get(key))?.node
    if (svg) {
      const key = mine[0].key
      const m = (el.parentNode.getScreenCTM?.() || { a: 1, b: 0, c: 0, d: 1 }), det = m.a * m.d - m.b * m.c || 1
      const toLocal = (dx, dy) => ({ x: (m.d * dx - m.c * dy) / det, y: (m.a * dy - m.b * dx) / det })
      const px = Math.sqrt(Math.abs(det)) || 1
      const attr = name => {
        const o = get(name, 'attr') || get(name, 'style')
        if (o) return p => numberIn(latest(p, o.key))?.num
        const v = parseFloat(el.getAttribute(name)); return () => Number.isFinite(v) ? v : 0
      }
      const has = n => !!(get(n, 'attr') || get(n, 'style'))
      const add = (axis, build, far, edge) => list.push({ key, axis, build, far, sign: 1, toLocal, tol: 0.5 / px, edge: edge || (axis === 'x' ? 'left' : 'top') })
      const pair = (n, a, b) => { if (has(a) || has(b)) { const A = attr(a), B = attr(b); add(n, p => { const x = A(p), y = B(p); return x === undefined || y === undefined ? undefined : op('+', x, y) }, true, n === 'x' ? 'right' : 'bottom') } }
      const tag = el.localName
      if (tag === 'circle' || tag === 'ellipse') { if (has('cx')) add('x', attr('cx')); if (has('cy')) add('y', attr('cy')); list.forEach(h => { h.edge = h.axis === 'x' ? 'midX' : 'midY' }) }
      else if (tag === 'line') {
        for (const i of [2, 1]) { const at = tip(el, i), end = axis => { const h = list[list.length - 1]; h.edge = null; h.end = i; h.at = at?.[axis] }
          if (has('x' + i)) { add('x', attr('x' + i)); end('x') } if (has('y' + i)) { add('y', attr('y' + i)); end('y') } }
      } else {
        if (has('y')) add('y', attr('y')); if (has('x')) add('x', attr('x'))
        if (tag !== 'text') { pair('y', 'y', 'height'); pair('x', 'x', 'width') }
        // In a drawing that rescales itself, both ends can move. Follow the one under the pointer.
        const b = el.getBoundingClientRect(); list.forEach(h => { h.near = h.axis === 'x' ? (x - b.left < b.right - x ? 'left' : 'right') : y - b.top < b.bottom - y ? 'top' : 'bottom' })
      }
      const t = get('transform', 'attr') || get('transform', 'style')
      if (t && translateIn(t.node)) { add('x', p => translateIn(latest(p, t.key))?.[0]); add('y', p => translateIn(latest(p, t.key))?.[1]) }
      return list
    }
    const local = (dx, dy) => ({ x: dx, y: dy })
    const still = () => { for (const a of el.getAnimations?.() || []) try { a.finish() } catch {} return el.getBoundingClientRect() }
    /** Nudge one number and see which edges move, and how far. Layout decides that: centring, alignment, limits. */
    const slopes = (o, n) => {
      const st = el.style, v = n.num.v, step = n.unit && n.unit !== 'px' ? Math.abs(v) * 0.1 || 1 : 8, css = el.getAttribute('style'), attr = el.getAttribute(o.name)
      let moved = null
      for (const d of [step, -step]) {
        st.setProperty('transition', 'none', 'important'); st.setProperty('animation', 'none', 'important')
        const a = el.getBoundingClientRect(), to = v + d + (n.unit || '')
        if (o.kind === 'style') st.setProperty(o.name, to, 'important'); else el.setAttribute(o.name, to)
        const b = el.getBoundingClientRect()
        // Put it back while transitions are still off, and let the page settle. Otherwise the page animates its way back.
        if (o.kind === 'attr') el.setAttribute(o.name, attr); else st.setProperty(o.name, v + (n.unit || ''), 'important')
        el.getBoundingClientRect()
        el.setAttribute('style', css || ''); if (css === null) el.removeAttribute('style') // Chrome leaves style="" behind if it is only removed
        moved = { left: (b.left - a.left) / d, right: (b.right - a.right) / d, top: (b.top - a.top) / d, bottom: (b.bottom - a.bottom) / d }
        if (Object.values(moved).some(Math.abs)) break
      }
      return moved
    }
    const r = still(), found = []
    for (const [name, axis, size] of [['height', 'y', true], ['width', 'x', true], ['left', 'x'], ['top', 'y'], ['right', 'x'], ['bottom', 'y']]) {
      const o = get(name, 'style') || (size && get(name, 'attr')); if (!o) continue
      const n = numberIn(o.node); if (!n || typeof n.num.v !== 'number') continue
      const m = slopes(o, n), at = axis === 'x' ? x : y, pair = axis === 'x' ? ['left', 'right'] : ['top', 'bottom']
      const top = Math.max(...pair.map(e => Math.abs(m[e])))
      const edge = pair.sort((a, b) => Math.abs(at - r[a]) - Math.abs(at - r[b])).find(e => Math.abs(m[e]) > top * 0.3)
      if (!edge || top < 1e-4) continue
      found.push({ axis, size, edge, near: pair[0], sign: 1 / m[edge], tol: 0.5 / Math.abs(m[edge]), key: o.key, build: p => numberIn(latest(p, o.key))?.num, toLocal: local })
    }
    const t = get('transform', 'style')
    if (t && translateIn(t.node)) for (const [i, axis] of ['x', 'y'].entries()) found.push({ axis, edge: axis === 'x' ? 'left' : 'top', sign: 1, tol: 0.5, key: t.key, build: p => translateIn(latest(p, t.key))?.[i], toLocal: local })
    // Something that can move is moved from its middle and resized from its edge.
    const near = h => Math.abs((h.axis === 'x' ? x : y) - r[h.edge]) <= 7
    const resize = found.filter(h => h.size && near(h) && found.some(o => o.axis === h.axis && !o.size))
    if (resize.length) return resize
    list.push(...found.filter(h => !h.size || !found.some(o => o.axis === h.axis && !o.size)))
    return list
  }
  /** For each direction, the handle and literal a person most likely means. */
  function grips(el, x, y) {
    const best = {}, r = el.getBoundingClientRect()
    for (const h of handles(el, x, y)) {
      const n = h.build(program)
      if (!(n instanceof N) || typeof n.v !== 'number') continue
      const tol = h.tol
      for (const d of [6, -6]) {
        const target = n.v + d * tol * 2
        const c = program.solve([{ num: n, target, accept: x => Math.abs(x - target) <= tol }], n).list.filter(c => c.leaf).sort((a, b) => a.score - rough(a) - b.score + rough(b))[0]
        // Built on a count, a date or a random number: what is left to change would only fake it.
        if (!c || c.score >= 6.5 || fakes(c, n)) continue
        // The nearest edge wins unless its number is a much poorer guess.
        const reach = (h.edge && r[h.edge] !== undefined || h.at !== undefined) ? 0.8 * Math.abs((h.axis === 'x' ? x : y) - (h.at ?? r[h.edge])) / Math.max(h.axis === 'x' ? r.width : r.height, 1) : 0, cost = c.score - rough(c) + reach
        if (!best[h.axis] || cost < best[h.axis].cost - 1e-9) best[h.axis] = { ...h, cost, node: n, v0: n.v, leaf: c.leaf, lit: c.lit, score: c.score, clear: !h.far && c.role !== 'formula' && c.role !== 'seed' }
      }
    }
    return best
  }
  /** A shape with a size or place we know of, but no number that can move it. */
  function stuckAt(el, x, y) {
    const all = [...outs(), ...blind()]
    for (let e = el, i = 0; e && e.nodeType === 1 && e !== root && i < 6; e = e.parentNode, i++) { const hs = all.some(o => o.el === e && o.kind !== 'text') ? handles(e, x, y, all) : []; if (hs.length) return hs }
    return null
  }
  /** Say why, but only when the cause is known. */
  function explain(because) { if (because) opts.onEdit?.({ ok: false, ...because, source: program.source, changes: [], choices: [], also: 0, commit: true }) }
  function shapeAt(el, x, y) {
    for (let e = el, i = 0; e && e.nodeType === 1 && e !== root && i < 6; e = e.parentNode, i++) { if (outs().some(o => o.el === e && o.kind !== 'text')) { const g = grips(e, x, y); if (g.x || g.y) return { el: e, g, r: e.getBoundingClientRect() } } }
    return null
  }

  // ---- drawing on top of the page ----
  function layer() {
    if (box) return box
    box = doc.createElement('div')
    box.setAttribute('data-backwrite', '')
    box.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483646;border:1.5px solid ' + (opts.color || '#e8590c') + ';border-radius:4px;display:none;box-sizing:border-box'
    doc.documentElement.append(box)
    return box
  }
  function outline(r) { const b = layer(), m = 3; b.style.display = 'block'; b.style.left = r.left - m + 'px'; b.style.top = r.top - m + 'px'; b.style.width = r.width + 2 * m + 'px'; b.style.height = r.height + 2 * m + 'px' }
  function hide() { if (box) box.style.display = 'none' }

  // ---- results ----
  const range = lit => ({ start: lit.start, end: lit.end, label: lit.label })
  const brief = (c, src = program.source) => ({ label: c.label, before: c.before, after: c.text ?? c.after, from: c.from, to: c.to, ...(({ line, file }) => ({ line, ...(file !== undefined && { file }) }))(place(src, c)), ...(c.reads !== undefined && { reads: c.reads }) })
  function finish(r, info) {
    if (r.program) program = r.program
    // What a refusal offers instead stays open until something else is done.
    refused = !r.ok && !r.ask && r.choices?.length ? info : null
    hide(); lastHover = null
    picker?.refresh()
    opts.onEdit?.({ ok: r.ok, unchanged: !!r.unchanged, ask: !!r.ask, reason: r.reason, where: r.where, kind: r.kind, source: program.source, changes: r.change ? [r.change, ...(r.change.more || [])] : [], choices: (r.choices || []).map(c => brief(c)), chosen: r.chosen, close: r.close, also: (r.also || []).length, gone: (r.also || []).filter?.(a => a.from === undefined || a.to === undefined).length || 0, note: r.note || '', moved: !!r.moved, settled: r.settled, commit: true, ...info })
    return r
  }
  /** The output that an element, a text or one of its attributes belongs to. */
  const here = (el, attr) => { const all = [...program.outputs.values(), ...program.blind.values()]; return attr ? all.find(o => o.el === el && o.name === attr) : all.find(o => o.kind === 'text' && o.el === el) || (l => l.length === 1 ? l[0] : null)(all.filter(o => o.kind === 'text' && o.el?.parentNode === el && String(u(o.value)).trim())) }
  function edit(key, value, o) {
    if (busy) { const mine = busy; return mine.done.then(() => mine.stopped ? null : edit(key, value, o)) }
    if (key?.nodeType) { const own = here(key, o?.attr); if (!own) return finish({ ok: false, kind: 'unknown', reason: page ? 'Backwrite could not find the exact place of this in the HTML or the code.' : 'This was not made by the code.', source: program.source, program }, { value, from: program.source }); key = own.key }
    hide(); offer = refused = null; const from = program.source
    // Typed as it is seen: the line breaks around a text in the HTML stay.
    const at = program.find(key); if (at?.node && at.kind === 'text' && at.el && !(at.el.nodeType === 1 ? at.el : at.el.parentNode)?.closest?.('pre,textarea') && [...allLits(at.node)].every(i => program.lits[i].html) && o?.was === undefined && typeof value === 'string') value = refit(String(u(at.value) ?? ''), value)
    if (!program.find(key)) { const el = o?.el, now = el && outs().find(q => q.el === el && q.kind === 'text'); if (!now && program.late) return later(key, value, o, from); if (!now) return finish({ ok: false, kind: 'moving', reason: 'This keeps changing on its own, so there is no settled value to edit.', source: from, program }, { key, value, from }); key = now.key }
    if (program.late) return later(key, value, o, from)
    return finish(program.edit(key, value, o), { key, value, from }) }
  /** The program goes on after its first run, so the check has to wait for the rest of it. Until then the page takes no input. */
  function later(key, value, o, from) {
    const mine = busy = { stopped: false }
    return mine.done = program.editLater(key, value, { pick: o?.pick, was: o?.was, out: o?.out, signal: mine })
      .catch(e => { opts.onError?.(e); return { ok: false, kind: 'unsafe', reason: 'This edit could not be checked, so nothing was changed.', source: from, program: mine.stopped ? program : program.rerun(from) } })
      .then(r => { if (mine.stopped) return null; busy = null; return finish(r, { key: r.asked ?? key, value, from }) })
  }

  function openText(o) {
    const r = rectOf(o), host = o.el.nodeType === 1 ? o.el : o.el.parentNode, cs = win.getComputedStyle(host), text = String(u(o.node))
    // Line breaks inside a text are only in the HTML, and a field to type in has none.
    const folds = !/^(pre|break-spaces)/.test(cs.whiteSpace) && /\n/.test(text.trim())
    const lead = text.match(/^\s*/)[0], tail = text.trim() ? text.match(/\s*$/)[0] : '', shown = folds ? seen(text) : text.trim()
    input = doc.createElement('input')
    input.setAttribute('data-backwrite', ''); input.setAttribute('aria-label', 'Edit this output')
    input.value = shown
    const size = parseFloat(cs.fontSize) * (host.namespaceURI === SVG ? (host.getScreenCTM?.()?.d || 1) : 1), left = r.left - 7
    input.style.cssText = `position:fixed;z-index:2147483647;box-sizing:border-box;left:${left}px;top:${r.top - 4}px;height:${r.height + 8}px;width:${Math.min(Math.max(r.width + 40, 70), Math.max(win.innerWidth - left - 4, 70))}px;font:${cs.fontStyle} ${cs.fontWeight} ${size}px ${cs.fontFamily};letter-spacing:${cs.letterSpacing};color:#111;background:#fff;border:2px solid ${opts.color || '#e8590c'};border-radius:5px;padding:0 5px;outline:none;margin:0`
    doc.documentElement.append(input)
    input.focus()
    const m = shown.match(/-?\d[\d,. ]*\d|\d/); if (m) input.setSelectionRange(m.index, m.index + m[0].length); else input.select()
    let done = false
    const close = save => { if (done) return; done = true; const v = input.value; input.remove(); input = null; if (save && v !== shown) edit(o.key, folds ? refit(text, v) : lead + v + tail, { el: o.el, was: text, out: o }) }
    input.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') close(true); if (e.key === 'Escape') close(false) })
    input.addEventListener('blur', () => close(true))
    hide()
  }

  // ---- pointer ----
  /** Is there text under the pointer that was in the page before the program ran, and nothing there to press? */
  function given(e) {
    if (e.target.closest?.('a,button,input,select,textarea,label,summary,option,[onclick],[role=button],[tabindex],[contenteditable]') || win.getComputedStyle(e.target).cursor === 'pointer') return false
    const t = [...e.target.childNodes].find(n => n.nodeType === 3 && n.data.trim() && inside(rectOf({ el: n }), e.clientX, e.clientY))
    if (!t) return false
    if (page) return true
    if (was === null) { const d = doc.implementation.createHTMLDocument(''); d.body.innerHTML = first; was = d.body.textContent }
    return was.includes(t.data.trim())
  }
  const ours = e => e.target.closest?.('[data-backwrite]')
  function down(e) {
    if (e.button || dead || ours(e)) return
    if (input) input.blur()
    if (busy) return
    const over = textAt(e.target, e.clientX, e.clientY), text = presses(over, e) ? null : over, shape = shapeAt(e.target, e.clientX, e.clientY)
    if (!text && !shape) {
      const flat = textAt(e.target, e.clientX, e.clientY, blind()), hs = stuckAt(e.target, e.clientX, e.clientY)
      if (flat || hs) drag = { x: e.clientX, y: e.clientY, flat, hs }
      else if (e.isTrusted !== false && given(e)) drag = { x: e.clientX, y: e.clientY, html: true }
      return
    }
    drag = { x: e.clientX, y: e.clientY, text, shape, base: program, on: null, from: program.source, id: e.pointerId }
    if (shape) { e.preventDefault(); try { doc.documentElement.setPointerCapture(e.pointerId) } catch {} }
  }
  function move(e) {
    if (busy) return
    if (!drag || drag.flat || drag.hs || drag.html) return hover(e)
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y
    if (!drag.on) {
      if (Math.hypot(dx, dy) < 4 || !drag.shape) return
      const { x, y } = drag.shape.g, [ax, ay] = [Math.abs(dx), Math.abs(dy)], main = ax > ay ? x : y, other = ax > ay ? y : x
      if (x?.clear && y?.clear) drag.on = [x, y]
      else if (main && (main.clear || !other?.clear)) drag.on = [main]
      // The easy direction is not the one being pulled: wait until it is plain which is meant.
      else if (Math.max(ax, ay) < 10) return
      else drag.on = [main && Math.max(ax, ay) > 2 * Math.min(ax, ay) ? main : other]
      // One number cannot follow two directions at once.
      if (drag.on.length === 2 && drag.on[0].lit.id === drag.on[1].lit.id && drag.on[0].leaf === drag.on[1].leaf) drag.on = [Math.abs(dx) > Math.abs(dy) ? x : y]
    }
    e.preventDefault(); hide()
    drag.next = [dx, dy]
    // A drag runs the program again at every move, and a shape drawn late is not there yet when it does.
    if ((drag.late = drag.on.some(h => program.find(h.key)?.late))) return
    if (!drag.frame) drag.frame = win.requestAnimationFrame(() => { if (drag) { drag.frame = 0; pull(...drag.next) } })
  }
  const spot = (r, edge) => edge === 'midX' ? (r.left + r.right) / 2 : edge === 'midY' ? (r.top + r.bottom) / 2 : r[edge]
  /** How far the edge being pulled is from the pointer, on the real page. */
  function lag(h, dx, dy) {
    const el = program.outputs.get(h.key)?.el
    if (h.end && h.at !== undefined && el?.isConnected) { const now = tip(el, h.end); return now ? h.at + (h.axis === 'x' ? dx : dy) - now[h.axis] : 0 }
    if (!h.edge || !el?.isConnected) return 0
    for (const a of el.getAnimations?.() || []) try { a.finish() } catch {}
    return spot(drag.shape.r, h.edge) + (h.axis === 'x' ? dx : dy) - spot(el.getBoundingClientRect(), h.edge)
  }
  /** Pulled one way, but it swung off the other way instead: a tick on a dial whose angle changed. */
  function swung(h, d) {
    const el = program.outputs.get(h.key)?.el; if (!el?.isConnected || drag.on.length > 1) return false
    const was = middle(drag.shape.r), now = middle(el.getBoundingClientRect()), k = h.axis === 'x' ? 'y' : 'x'
    return Math.abs(now[k] - was[k]) > Math.max(20, 1.5 * Math.abs(d))
  }
  function pull(dx, dy, tries = 0) {
    const { base, on } = drag
    if (!tries) on.forEach(h => { h.more = 0 })
    const goals = on.map(h => { const t = h.v0 + h.sign * h.toLocal(dx + (h.axis === 'x' ? h.more : 0), dy + (h.axis === 'y' ? h.more : 0))[h.axis]; return { h, leaf: h.leaf, target: h.size ? Math.max(t, 0) : t } })
    drag.stuck = false
    const cant = goals.find(({ h, leaf, target }) => Math.abs(target - h.v0) >= 1e-9 && solveLeaf(h.node, leaf, target, v => Math.abs(v - target) <= h.tol) === null)
    const src = aim(base, goals)
    if (cant && src === base.source) { drag.stuck = cant; return }
    if (src === program.source) return
    const keep = program
    let p
    try { p = program.rerun(src) } catch (e) { opts.onError?.(e); return }
    offer = null
    p = settle(p, goals)
    if (!p) { program = keep.rerun(keep.source); drag.stuck = goals.find(g => g.leaf.t === 'lit') || goals[0]; return }
    program = p; drag.moved = true; drag.stuck = false; drag.goals = goals
    // The nudge tried one property. If the number behind it also moves the edge under the pointer, that is the edge to follow.
    for (const { h, target } of goals) {
      const el = h.near && h.near !== h.edge && program.outputs.get(h.key)?.el; if (!el?.isConnected) continue
      const went = spot(el.getBoundingClientRect(), h.near) - spot(drag.shape.r, h.near)
      if (Math.abs(went) > 2 && Math.abs(target - h.v0) > 1e-9) { h.edge = h.near; h.tol = 0.5 * Math.abs((target - h.v0) / went); h.sign = (target - h.v0) / h.toLocal(h.axis === 'x' ? went : 0, h.axis === 'y' ? went : 0)[h.axis]; return pull(dx, dy) }
    }
    // The page has the last word: lay it out, look, and correct.
    const off = on.map(h => h.size && goals.find(g => g.h === h).target === 0 ? 0 : lag(h, dx, dy)), swing = on.some(h => swung(h, h.axis === 'x' ? dx : dy)), far = swing || off.some(d => Math.abs(d) > 2)
    drag.off = far
    // Trying again only helps while it helps: at a limit, stop at once.
    const left = Math.max(...off.map(Math.abs)), better = !tries || left < drag.left - 0.5
    drag.left = left
    if (far && !swing && better && tries < 5) {
      // Aim by how far it really went. When it hardly went at all, just add what is missing.
      on.forEach((h, i) => { const want = h.axis === 'x' ? dx : dy, asked = want + h.more, went = want - off[i], gain = asked / went; h.more = Math.abs(went) > 1 && gain > 0.05 && gain < 50 ? want * gain - want : h.more + off[i] })
      return pull(dx, dy, tries + 1)
    }
    report(false)
  }
  /** The source with one number changed for each direction, so that each goal is met. */
  function aim(base, goals) {
    let edits = []
    for (const { h, leaf, target } of goals) {
      if (Math.abs(target - h.v0) < 1e-9) continue
      const x = solveLeaf(h.node, leaf, target, v => Math.abs(v - target) <= h.tol)
      if (x === null) continue
      const e = x === leaf.v ? null : editFor(leaf, x, base.lits)
      if (e) edits.push(e)
    }
    if (edits.length === 2 && edits[0].lit === edits[1].lit) edits = mergeText(edits)
    let src = base.source
    for (const e of [...edits].sort((a, b) => b.start - a.start)) src = applyEdit(src, e)
    return src
  }
  const missed = (p, { h, target }) => { const v = u(h.build(p)); return !(Math.abs(v - target) <= h.tol * 1.5) }
  /** The tallest bar, a branch or a loop may have moved: solve again on what really happened. */
  function settle(p, goals) {
    for (let i = 0; i < 4 && !p.error; i++) {
      const off = goals.find(g => g.leaf.t === 'lit' && missed(p, g))
      if (!off) break
      const n = off.h.build(p), leaf = n instanceof N && leaves(n).find(l => l.t === 'lit' && l.id === off.leaf.id)
      const x = leaf && solveLeaf(n, leaf, off.target, v => Math.abs(v - off.target) <= off.h.tol)
      const e = x != null && x !== false && editFor(leaf, x, p.lits)
      if (!e) { p.dispose(); return null }
      p = p.rerun(applyEdit(p.source, e))
    }
    if (p.error) { p.dispose(); return null }
    return p
  }
  function mergeText([a, b]) { const base = a.lit.raw, d = (x, y) => { let s = 0; while (x[s] === y[s] && s < x.length) s++; let e = 0; while (e < x.length - s && e < y.length - s && x[x.length - 1 - e] === y[y.length - 1 - e]) e++; return [s, x.length - e, y.slice(s, y.length - e)] }
    const [p, q] = [d(base, a.text), d(base, b.text)].sort((m, n) => n[0] - m[0]); let t = base; for (const [s, e, m] of [p, q]) t = t.slice(0, s) + m + t.slice(e); return [{ ...a, text: t }] }
  function report(commit, extra) { tell(drag.on.map(h => h.lit), { commit, from: drag.from, stuck: !!drag.stuck, ...extra }) }
  function tell(lits, info) {
    const changes = [...new Map(lits.map(l => [l.id, l])).values()].map(l => { const now = program.lits[l.id]; return { id: l.id, label: l.label, start: now.start, end: now.end, before: l.raw, after: now.raw } }).filter(c => c.before !== c.after)
    opts.onEdit?.({ ok: true, source: program.source, changes, choices: [], also: 0, drag: true, ...info })
  }

  // ---- other changes that would have put the shape in the same place ----
  /**
   * What else to offer for one direction of a drag, after the change that was used:
   * - it must leave the shape as the drag left it: same place and same size, so moving a bar's baseline is not an answer to stretching it;
   * - no small whole number in a list or a call turned into a fraction (an index, a side, a count), and nothing `score` calls far-fetched: loop starts, huge jumps
   *   (how many shapes it moves does not count: every bar of a chart sharing one scale is fine);
   * - an unnamed number inside a formula comes last and has to score well, unless there is nothing else to offer.
   */
  function rivals({ h, leaf, target }, { base, shape }, max) {
    const all = base.solve([{ num: h.node, target, accept: x => Math.abs(x - target) <= h.tol }], h.node).list
    const used = all.find(c => c.leaf === leaf || leaf.t === 'lit' && c.leaf.t === 'lit' && c.leaf.id === leaf.id)
    if (!used) return []
    const parts = [...base.outputs.values()].filter(o => o.el === shape.el && o.node && GEOMETRY.test(o.name)).flatMap(o => translateIn(o.node) || numberIn(o.node)?.num || [])
    const cost = c => c.score - spread(c), small = c => (!c.label || c.label.endsWith(']')) && c.role !== 'formula' && Number.isInteger(c.from) && Math.abs(c.from) < 10
    const bare = c => c.role === 'formula'
    const good = all.filter(c => c !== used && cost(c) < (bare(c) ? 6 : 5) && !(small(c) && !Number.isInteger(c.to))
      && parts.every(n => Math.abs(replay(n, c.leaf, c.to) - replay(n, used.leaf, used.to)) <= h.tol * 3))
    const best = [...good.filter(c => !bare(c)), ...good.filter(c => bare(c) && cost(c) < 5)]
    return [used, ...(best.length ? best : good).slice(0, max)]
  }
  /** Offers the choices. With two directions each has its own list, and changing one keeps the other. */
  function present(asking) {
    const two = offer.sides.filter(s => s.c).length > 1, open = asking ? [offer.ask[0]] : offer.sides
    offer.shown = open.flatMap(side => side.list.filter(c => asking || c !== side.c).map(c => ({ side, c })))
    const choices = offer.shown.map(({ side, c }) => ({ ...brief(c, offer.base.source), ...(two && { axis: side.h.axis }) }))
    if (asking) opts.onEdit?.({ ok: false, ask: true, reason: 'More than one change would work. Pick one.', source: program.source, changes: [], choices, also: 0, commit: false, drag: true, from: offer.base.source })
    else tell(offer.sides.map(s => (s.c || s.h).lit), { commit: true, from: offer.base.source, choices, chosen: -1, stuck: offer.stuck, ...(offer.stuck && offer.why) })
  }
  function dropped(why) {
    refused = null
    const max = drag.goals.length > 1 ? 2 : 3
    const sides = drag.goals.map(g => { const list = rivals(g, drag, max); return { ...g, list, c: list[0] } })
    offer = { base: drag.base, sides, stuck: !!drag.stuck, why, ask: opts.choose === 'ask' ? sides.filter(s => s.list.length > 1) : [] }
    if (offer.ask.length) program = program.rerun(drag.from)
    present(offer.ask.length > 0)
  }
  /** Use one of the choices offered after a drag. The result replaces what the drag did. */
  function pick(i) {
    const at = offer?.shown[i]
    if (!at) return
    at.side.c = at.c
    if (offer.ask.shift() && offer.ask.length) return present(true)
    offer.stuck = false
    const goals = offer.sides.map(s => ({ h: s.h, target: s.target, leaf: s.c?.leaf || s.leaf })), back = program.source
    let p = null, bad = null
    if (!offer.sides.some(s => s.c && opts.locked?.(s.c.lit))) try { p = settle(program.rerun(aim(offer.base, goals)), goals) } catch (e) { opts.onError?.(e) }
    if (!p || goals.some(g => missed(p, g)) || (bad = p.mismatch())) {
      p?.dispose(); program = program.rerun(back); offer = null
      opts.onEdit?.({ ok: false, reason: bad ? 'Refused: tracing this program changes how it behaves (' + bad + ').' : 'That number alone cannot move it there.', source: program.source, changes: [], choices: [], also: 0, commit: true, drag: true })
      return
    }
    program = p; hide()
    present(false)
  }
  function up(e) {
    if (!drag) return
    if (drag.html) { const far = Math.hypot(e.clientX - drag.x, e.clientY - drag.y); drag = null; if (e.type === 'pointerup' && far < 4) explain({ kind: 'html', reason: page ? 'Backwrite could not find the exact place of this text in the HTML.' : 'This text is written in the HTML, not in this code, so there is nothing here to change.' }); return }
    if (drag.flat || drag.hs) {
      const { flat, hs } = drag, dx = e.clientX - drag.x, dy = e.clientY - drag.y, far = Math.hypot(dx, dy)
      drag = null
      if (e.type !== 'pointerup') return
      if (flat && far < 4) return program.late ? void program.whyLater(flat.key).then(b => { if (!busy && !dead) explain(b || flat.used && { kind: 'late', reason: SAYS.used }) }) : explain(program.why(flat.key))
      return hs && far >= 6 && explain(whyStill(hs, dx, dy))
    }
    if (drag.late) { drag = null; return explain({ kind: 'late', reason: 'This is drawn after the first run, so it cannot be dragged yet. Its text can still be edited.' }) }
    if (drag.frame) { win.cancelAnimationFrame(drag.frame); if (e.type === 'pointerup') pull(...drag.next) }
    // It followed for a while and then stopped. Stopping at a maximum is what a person expects. Otherwise a half-done drag is not what was asked for.
    const why = drag.moved && drag.stuck && stuckWhy(drag), short = drag.moved && drag.stuck && !drag.off && why?.kind !== 'limit' && drag.on.some(h => Math.abs(lag(h, ...drag.next)) > 4)
    if (drag.moved && (drag.off || short)) {
      program = program.rerun(drag.from)
      opts.onEdit?.({ ok: false, kind: 'layout', reason: 'The page would not let this shape follow the pointer, so nothing was changed.', ...(short && why), source: program.source, changes: [], choices: [], also: 0, commit: true })
    } else if (drag.moved) {
      const bad = program.mismatch()
      if (bad) { program = program.rerun(drag.from); opts.onEdit?.({ ok: false, reason: 'Refused: tracing this program changes how it behaves (' + bad + ').', source: program.source, changes: [], choices: [], also: 0, commit: true }) }
      else if (program.source === drag.from) report(false)
      else dropped(why)
    } else if (drag.on && drag.stuck) explain(stuckWhy(drag) || { kind: 'none', reason: 'That number alone cannot move it there.' })
    else if (drag.on && e.type === 'pointerup') {
      // It can be pulled one way, but this was the other way.
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y
      const side = Math.abs(dx) > Math.abs(dy)
      if (!drag.shape.g[side ? 'x' : 'y']) explain(whyStill(stuckAt(drag.shape.el, drag.x, drag.y) || [], dx, dy) || { kind: 'none', reason: side ? 'Backwrite found no number in this code that moves it sideways. Try pulling it up or down.' : 'Backwrite found no number in this code that moves it up or down. Try pulling it sideways.' })
    }
    const text = !drag.on && e.type === 'pointerup' && drag.text
    drag = null
    if (!text) return
    // Drawn again between press and release, as a running clock does: take the text that is there now.
    const now = text.el.isConnected ? text : outs().find(o => o.kind === 'text' && o.key === text.key) || textAt(e.target, e.clientX, e.clientY)
    if (now) openText(now); else explain({ kind: 'moving', reason: SAYS.moving })
  }
  function whyStill(hs, dx, dy) {
    const axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y', h = hs.find(h => h.axis === axis)
    return h && program.whyMove(h.build, v => v + h.sign * h.toLocal(dx, dy)[axis], h.tol)
  }
  const stuckWhy = ({ stuck: { h, target } }) => program.whyMove(h.build, () => target, h.tol, h.leaf.t === 'lit' ? program.lits[h.lit.id] : undefined)
  function hover(e) {
    if (input || ours(e)) return
    const over = textAt(e.target, e.clientX, e.clientY), t = presses(over, e) ? null : over, s = t ? null : shapeAt(e.target, e.clientX, e.clientY), el = t ? t.el : s?.el || null
    if (el === lastHover && box?.style.display === 'block') return
    lastHover = el
    doc.documentElement.style.cursor = t ? 'text' : s ? (s.g.x && s.g.y && s.g.x.clear && s.g.y.clear ? 'move' : s.g.y && (!s.g.x || s.g.y.score <= s.g.x.score) ? 'ns-resize' : 'ew-resize') : ''
    if (!el) { hide(); opts.onHover?.([]); return }
    outline(t ? rectOf(t) : el.getBoundingClientRect())
    const lits = t ? [...allLits(t.node)].map(i => program.lits[i]).filter(l => l.kind !== 'tpl') : [s.g.x, s.g.y].filter(g => g && g.clear).map(g => g.lit)
    opts.onHover?.((lits.length ? lits : [s?.g.x || s?.g.y].filter(Boolean).map(g => g.lit)).map(range))
  }
  const leave = () => { if (!drag) { hide(); lastHover = null; opts.onHover?.([]) } }
  const cancelClick = e => { if (outs().some(o => o.kind === 'text' && o.el.parentNode === e.target) && e.target.closest?.('a, label, summary')) e.preventDefault(); else if (e.altKey && e.target.closest?.('button,[onclick],[role=button]') && outs().some(o => o.html && o.kind === 'text' && o.el.parentNode === e.target)) { e.preventDefault(); e.stopPropagation() } }
  const on = [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['click', cancelClick]]
  start(source)
  for (const [k, f] of on) doc.addEventListener(k, f, { passive: false, capture: true })
  doc.documentElement.addEventListener('pointerleave', leave)
  const picker = selection({ win, doc, root, opts, finish, typing: () => input, busy: () => !!busy, program: () => program })

  return {
    get program() { return program }, get source() { return program.source },
    /** Scripts that a page asks for and that were not given: what they do is not seen here. */
    get missing() { return page?.missing(program.source) ?? [] },
    set(src) { picker.clear(); start(src); return program },
    edit, pick: i => { if (busy) return; if (refused) return edit(refused.key, refused.value, { pick: i }); pick(i) }, select: picker.select, selectNext: picker.next, remove: () => { offer = null; return picker.remove() }, duplicate: () => { offer = null; return picker.duplicate() },
    destroy() { dead = true; giveUp(); picker.destroy(); program.dispose(); for (const [k, f] of on) doc.removeEventListener(k, f, { capture: true }); doc.documentElement.removeEventListener('pointerleave', leave); box?.remove(); input?.remove(); page?.clear() },
  }
}

/** A page in several files, each of them kept apart: `r.files` in `onEdit` holds those that changed. */
function site(given, opts, win) {
  const at = given.page ?? 'index.html', files = { ...given.files }
  if (given.html !== undefined) {
    // By themselves they belong to the page without being named in it: styles first, the script last.
    files[at] = given.html
    if (given.css !== undefined) files['style.css'] = given.css
    if (given.js !== undefined) files['script.js'] = given.js
  }
  if (typeof files[at] !== 'string') throw new Error(`There is no page called ${at}.`)
  const more = given.html === undefined ? undefined : { js: given.js !== undefined && 'script.js', css: given.css !== undefined && 'style.css' }
  const text = Object.entries(files).filter(([, t]) => typeof t === 'string').map(([k, t]) => heading(k) + t).join(''), all = s => Object.fromEntries(split(s).map(f => [f.name, s.slice(f.start, f.end)]))
  const put = (x, s) => { if (!x || x.start === undefined) return x; const f = split(s).find(f => x.start >= f.start && x.start <= f.end); return f ? { ...x, file: f.name, line: s.slice(f.start, x.start).split('\n').length, start: x.start - f.start, end: x.end - f.start } : x }
  const say = r => { const now = all(r.source), was = r.from === undefined ? now : all(r.from); opts.onEdit?.({ ...r, source: undefined, files: Object.fromEntries(Object.entries(now).filter(([k, t]) => t !== was[k])), changes: (r.changes || []).map(c => put(c, r.source)), ...(r.where && { where: put(r.where, r.source) }) }) }
  const lock = l => /^(\w+:)?\/\//.test(l.file) || !!opts.locked?.(l); let app = null
  app = live(text, { ...opts, ...((opts.locked || Object.keys(files).some(k => /^(\w+:)?\/\//.test(k))) && { locked: lock }), build: pageBuild(win, { file: at, more }), onEdit: say, onHover: l => opts.onHover?.(l.map(x => put(x, app?.source ?? text))) })
  return Object.defineProperties({ get files() { return all(app.source) } }, Object.getOwnPropertyDescriptors(app))
}
