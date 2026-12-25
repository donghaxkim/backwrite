// A program that runs off to one side: the plain one that every edit is checked with, and the labelled one that explains.
//
// It gets a document of its own, but a page has only one window. What it does there must not reach the program that is on
// the page, and must happen all the same: `window.dispatchEvent(new CustomEvent("cart"))` calls the listeners of this
// program and no others, an event that starts in its document bubbles up to its own listeners on the window, and
// `window.total`, for <p id="total">, is the element in its own document.
import { parse } from 'acorn'
import { borrow, lend } from './inline.js'
import { seen } from './refit.js'
import { standFor } from './functext.js'

const START = /^(DOMContentLoaded|load|pageshow)$/, capturing = o => typeof o === 'object' && o !== null ? !!o.capture : !!o
const own = (o, k) => Object.getOwnPropertyDescriptor(o, k)
/** Give `o` this property for a while. Returns what puts back the old one. */
export const put = (o, k, d) => { const was = own(o, k); try { Object.defineProperty(o, k, { configurable: true, ...d }) } catch { return () => {} } return () => { if (was) Object.defineProperty(o, k, was); else delete o[k] } }
const call = (f, self, e) => typeof f === 'function' ? f.call(self, e) : f?.handleEvent?.(e)

/** Listeners for the page being ready. It has been for a while, so the browser won't call them. */
export function starters(G) {
  const list = []
  return {
    add(target, type, f, o) { if (START.test(type) && f && !list.some(l => !l.gone && l.target === target && l.type === type && l.f === f && l.capture === capturing(o))) list.push({ target, type, f, capture: capturing(o), once: !!o?.once, signal: o?.signal }) },
    remove(target, type, f, o) { const l = list.find(l => !l.gone && l.target === target && l.type === type && l.f === f && l.capture === capturing(o)); if (l) l.gone = true },
    /** `leave(target, type, f, capture)` takes away one that wanted to be called once. */
    fire(onload, doc, leave) {
      list.sort((a, b) => (a.type !== 'DOMContentLoaded') - (b.type !== 'DOMContentLoaded'))
      const E = G.Event || class { constructor(type) { this.type = type } }, go = (type, f, self) => { const e = new E(type); for (const [k, v] of [['target', doc], ['currentTarget', self]]) Object.defineProperty(e, k, { configurable: true, value: v }); call(f, self, e) }
      for (let i = 0; i < list.length; i++) { const l = list[i]; if (l.gone || l.signal?.aborted) continue; if (l.once) leave?.(l.target, l.type, l.f, l.capture); go(l.type, l.f, l.target) }
      if (typeof onload === 'function') go('load', onload, G)
    },
  }
}

/** A document off to one side. By itself it has no window, and code that asks for one (`document.defaultView.location`) would
 *  only fail there. It gets that of the page; what says `defaultView.document` is led back to this one (see ownTimers). */
export function beside(G) {
  const d = G.document.implementation.createHTMLDocument('')
  try {
    Object.defineProperty(d, 'defaultView', { configurable: true, value: G })
    // Such a document counts as hidden, and many programs do less while they can't be seen.
    for (const k of ['hidden', 'visibilityState', 'referrer', 'webkitHidden', 'webkitVisibilityState']) if (k in G.document) Object.defineProperty(d, k, { configurable: true, get: () => G.document[k] })
    Object.defineProperty(d, 'hasFocus', { configurable: true, writable: true, value: standFor({ hasFocus() { return G.document.hasFocus() } }.hasFocus, G.document.hasFocus) })
  } catch {}
  return d
}

/** The events of the window, kept to one program. `doc` is its document. */
export function desk(G, doc) {
  const list = [], through = new Set(), set = new Map()
  const drop = l => { const i = list.indexOf(l); if (i >= 0) list.splice(i, 1) }
  const on = type => { const f = set.get('on' + type) ?? null; return typeof f === 'function' ? [{ type, f, capture: false, on: true }] : [] }
  function tell(l, e) {
    if (!l.on && !list.includes(l)) return
    if (l.once) drop(l)
    const back = [put(e, 'currentTarget', { value: G }), ...(e.target?.nodeType ? [] : [put(e, 'target', { value: G })])]
    try { const r = call(l.f, G, e); if (l.on && r === false) e.preventDefault() } finally { back.forEach(f => f()) }
  }
  // An event on its way out of the document comes to the window last, or first when it is still on its way in.
  const out = e => { if (e.bubbles && !e.cancelBubble) for (const l of [...list.filter(l => l.type === e.type && !l.capture), ...on(e.type)]) tell(l, e) }
  const inward = e => { for (const l of list.filter(l => l.type === e.type && l.capture)) tell(l, e) }
  const { addEventListener: add, removeEventListener: remove } = G.EventTarget.prototype
  const last = type => { if (doc && through.has(type)) { remove.call(doc, type, out); add.call(doc, type, out) } }
  const listen = type => { if (doc && !through.has(type) && !START.test(type)) { through.add(type); add.call(doc, type, inward, true); last(type) } }
  return {
    last,
    add(type, f, o) {
      const capture = capturing(o); if (f === null || f === undefined || o?.signal?.aborted || list.some(l => l.type === type && l.f === f && l.capture === capture)) return
      const l = { type, f, capture, once: !!o?.once }; list.push(l); listen(type); o?.signal?.addEventListener('abort', () => drop(l))
    },
    remove(type, f, o) { const l = list.find(l => l.type === type && l.f === f && l.capture === capturing(o)); if (l) drop(l) },
    /** The browser does the sending, to something nobody else listens to. */
    send(e) {
      const to = new G.EventTarget(), type = e?.type
      for (const l of [...list.filter(l => l.type === type && l.capture), ...list.filter(l => l.type === type && !l.capture), ...on(type)]) to.addEventListener(type, e => tell(l, e))
      return to.dispatchEvent(e)
    },
    /** `window.onresize = f`, for the handlers that this code names. */
    handlers(source) {
      const names = [...new Set(source.match(/\bon[a-z]{3,}\b/g) || [])].filter(k => k !== 'onload' && k in G)
      const back = names.map(k => put(G, k, { get: () => set.get(k) ?? null, set: f => { set.set(k, typeof f === 'function' ? f : null); listen(k.slice(2)) } }))
      return () => back.forEach(f => f())
    },
  }
}

/** Is there something else called this on every window? Then an element can't be reached by it. */
const taken = (G, k) => !!own(G, k) || !!G.Window && own(G.Window.prototype, k) !== undefined || k in G.EventTarget.prototype
/** Elements by the names that a window gives them: those in the page and those that this code may make. */
export function named(G, doc, source, root) {
  const said = source.match(/\bid\s*[=:,]\s*\\?["'`]?\s*([A-Za-z_$][\w$]*)/g) || [], names = new Set(said.map(s => /([A-Za-z_$][\w$]*)$/.exec(s)[1]))
  for (const el of doc.querySelectorAll('[id]')) names.add(el.id)
  for (const k of [...names]) if (!/^[A-Za-z_$][\w$]*$/.test(k) || taken(G, k)) names.delete(k)
  // What stands outside the part that the program fills is not in its document.
  const find = k => doc.getElementById(k) ?? (el => el && root && !root.contains(el) ? el : null)(G.document?.getElementById(k))
  const written = new Set()
  return {
    names,
    /** To stand around the code, for a bare name. */
    scope: new Proxy(Object.create(null), {
      has: (t, k) => typeof k === 'string' && names.has(k) && !written.has(k) && !!find(k),
      get: (t, k) => typeof k === 'string' ? find(k) : undefined,
      set: (t, k, v) => { written.add(k); put(G, k, { value: v, writable: true, enumerable: true }); return true },
    }),
    /** On the window, while the program starts. */
    lend() { const back = [...names].map(k => put(G, k, { get: () => find(k) ?? undefined, set: v => { written.add(k); Object.defineProperty(G, k, { configurable: true, writable: true, enumerable: true, value: v }) } })); return () => back.forEach(f => f()) },
  }
}

/** What a program says as `window.something`, that has to be found by its own name when it runs on after the start. */
export const spoken = doc => ['document', 'addEventListener', 'removeEventListener', 'dispatchEvent', ...[...doc?.querySelectorAll?.('[id]') || []].map(e => e.id)]

const ACTS = /\.\s*(click|dispatchEvent|submit|requestSubmit|reset)\s*\(/
/** Everything a plain run needs on a page: { source, env, wrap, ready, leave }. */
export function stage(G, doc, source, env, page, root) {
  const mine = desk(G, doc), ready = starters(G), els = named(G, doc, source, root), P = G.EventTarget.prototype, undo = [mine.handlers(source)]
  // Handed over by name as well: what is called later still finds them.
  env = { ...env }
  const as = (o, k, f) => { undo.push(put(o, k, { writable: true, value: standFor(f, P[k]) })); if (o === G && !(k in env)) env[k] = o[k] }
  as(G, 'addEventListener', (type, f, o) => { type = String(type); ready.add(G, type, f, o); mine.add(type, f, o) })
  as(G, 'removeEventListener', (type, f, o) => { type = String(type); ready.remove(G, type, f, o); mine.remove(type, f, o) })
  as(G, 'dispatchEvent', e => mine.send(e))
  as(doc, 'addEventListener', (type, f, o) => { P.addEventListener.call(doc, type, f, o); type = String(type); ready.add(doc, type, f, o); mine.last(type) })
  as(doc, 'removeEventListener', (type, f, o) => { P.removeEventListener.call(doc, type, f, o); ready.remove(doc, String(type), f, o) })
  undo.push(els.lend())
  // Nothing in this document is drawn, and then innerText is not what it would be on a page. For one line of text that is known.
  const H = G.HTMLElement?.prototype, inner = H && own(H, 'innerText')
  if (inner?.get && /\.\s*innerText\b/.test(source)) undo.push(put(H, 'innerText', { ...inner, get: standFor(function () { return this.ownerDocument === doc && !/^(pre|textarea|select|option)$/.test(this.localName) && !this.querySelector('*') ? seen(this.textContent) : inner.get.call(this) }, inner.get) }))
  // <button onclick="add(2)">, pressed by the program itself: a document off to one side never reads such code.
  let first = ''
  const types = page !== null && ACTS.test(source) ? [...new Set((page + source).match(/\bon[a-z]{3,}(?=\s*=)/g) || [])] : []
  if (types.length) try {
    const ast = parse(source, { ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true, allowHashBang: true }), texts = [page], keys = Object.keys(env), seen = new WeakMap()
    ;(function walk(n) { if (n.type === 'Literal' && typeof n.value === 'string') texts.push(n.value); if (n.type === 'TemplateElement') texts.push(n.value.raw); for (const k in n) for (const c of [n[k]].flat()) if (c && typeof c.type === 'string') walk(c) })(ast)
    first = lend(ast, texts, '__lend')
    if (first) env = { ...env, __lend: given => undo.push(borrow(G, given)) }
    const read = e => { for (const el of e.composedPath()) { const k = 'on' + e.type, text = el.getAttribute?.(k); if (text == null || seen.get(el)?.[k] === text) continue; seen.set(el, { ...seen.get(el), [k]: text }); try { const f = new G.Function(...keys, 'event', `with(document)with(this){${text}\n}`); el[k] = function (event) { return f.call(this, ...keys.map(q => env[q]), event) } } catch {} } }
    for (const k of types) P.addEventListener.call(doc, k.slice(2), read, true)
  } catch {}
  // A program that starts with "use strict" keeps doing so.
  const strict = first && /^\s*(\/\*[^]*?\*\/\s*|\/\/.*\s*)*(["'])use strict\2/.test(source)
  return { env, scope: els.names.size ? els.scope : null, first: (strict ? '"use strict";' : '') + first, start: onload => ready.fire(onload, doc, (t, type, f, c) => t.removeEventListener(type, f, c)), leave: () => { while (undo.length) undo.pop()() } }
}
