// Elements that a program makes itself: customElements.define("my-clock", class extends HTMLElement { ... }).
//
// A window keeps such a name for good, for one class. But a program starts anew with every edit, and the plain one that checks it
// runs on the same window, in a document where the browser gives life to no such element at all. So every run has a list of names
// of its own:
//
// - On the page the browser knows each name by a class of ours. What it calls is passed on to the class that the program of
//   today has under that name.
// - Off to one side, elements are brought to life here, right after whatever put them into that document.
//
// The program's class calls `super()`, and gets the element that is there already. That takes an HTMLElement that knows of this.
import { standFor } from './functext.js'

const windows = new WeakMap(), made = new WeakMap(), { getOwnPropertyDescriptor: own, defineProperty, setPrototypeOf } = Object
const CALLS = ['connectedCallback', 'disconnectedCallback', 'adoptedCallback', 'attributeChangedCallback', 'connectedMoveCallback', 'formAssociatedCallback', 'formDisabledCallback', 'formResetCallback', 'formStateRestoreCallback']
/** What can put elements into a document, or take them out. */
const MOVES = { Node: 'appendChild insertBefore replaceChild removeChild', Element: 'innerHTML outerHTML insertAdjacentHTML insertAdjacentElement append prepend replaceChildren before after replaceWith remove', CharacterData: 'before after replaceWith remove', ShadowRoot: 'innerHTML', DocumentFragment: 'append prepend replaceChildren' }
const NAME = /^[a-z][^A-Z\0\s/>]*-[^A-Z\0\s/>]*$/, KEPT = /^(annotation-xml|color-profile|font-face(-src|-uri|-format|-name)?|missing-glyph)$/

/**
 * A program that may name elements starts, in `doc`. To be called before anything else looks at the functions of the browser. Returns what ends it.
 */
export function tags(G, doc, source) {
  const registry = G?.customElements; if (!registry || !doc || !/\bcustomElements\b/.test(source)) return () => {}
  let w = windows.get(G); if (!w) windows.set(G, w = { runs: [], known: new Map(), undo: [] })
  const run = { doc, away: doc !== G.document, names: new Map(), classes: new Map(), waits: new Map(), live: new Set(), shadows: [], undo: [] }
  if (!w.runs.length) install(G, w)
  w.runs.push(run); if (run.away) away(G, run)
  return () => { const i = w.runs.indexOf(run); if (i < 0) return; w.runs.splice(i, 1); while (run.undo.length) run.undo.pop()(); if (!w.runs.length) while (w.undo.length) w.undo.pop()() }
}

const swap = (undo, o, k, how, part = 'value') => { const d = o && own(o, k); if (!d?.configurable || typeof d[part] !== 'function') return; const f = standFor(new Proxy(d[part], how), d[part]); defineProperty(o, k, { ...d, [part]: f }); undo.push(() => { if (own(o, k)?.[part] === f) defineProperty(o, k, d) }) }
/** An element comes to life: its class runs on it. `birth` is what `super()` has to give. */
let birth = null
function wake(el, d) {
  if (made.has(el)) return; made.set(el, d); const was = birth; birth = { el, C: d.C }
  try { Reflect.construct(d.C, []) } catch (e) { made.set(el, { C: d.C, seen: [] }); report(el, e) } finally { birth = was }
}
const report = (el, e) => { const G = el.ownerDocument.defaultView; if (G?.document === el.ownerDocument) G.reportError?.(e) }
const tell = (el, k, ...a) => { const d = made.get(el), f = d?.C.prototype[k]; if (typeof f !== 'function' || k === 'attributeChangedCallback' && !d.seen.includes(a[0])) return; try { Reflect.apply(f, el, a) } catch (e) { report(el, e) } }
/** Wake it and tell it what it missed. */
function start(el, d) { if (made.has(el)) return; wake(el, d); for (const a of [...el.attributes]) tell(el, 'attributeChangedCallback', a.name, null, a.value, a.namespaceURI) }

function install(G, w) {
  const Real = G.HTMLElement, R = G.CustomElementRegistry.prototype, top = () => w.runs.at(-1), page = () => w.runs.find(r => !r.away), fail = (text, name) => { throw new G.DOMException(`Failed to execute 'define' on 'CustomElementRegistry': ${text}`, name) }
  swap(w.undo, G, 'HTMLElement', { construct(Real, a, T) {
    if (birth?.el && birth.C === T) { const { el } = birth; birth.el = null; return setPrototypeOf(el, T.prototype) }
    const run = w.runs.find(r => r.classes.has(T)); if (!run) return Reflect.construct(Real, a, T)
    const d = run.classes.get(T), el = run.away ? run.raw(d.name) : Reflect.construct(Real, [], w.known.get(d.name)); made.set(el, d); return setPrototypeOf(el, T.prototype)
  } })
  /** The class that the browser gets to know. */
  function stand(name, d) {
    const S = class extends Real { constructor() { super(); const d = page()?.names.get(name); if (d) wake(this, d); else setPrototypeOf(this, Real.prototype) } }
    for (const k of CALLS) if (k === 'connectedCallback' || typeof d.C.prototype[k] === 'function') S.prototype[k] = function (...a) { tell(this, k, ...a) }
    S.prototype.attributeChangedCallback = function (...a) { tell(this, 'attributeChangedCallback', ...a) }
    S.prototype.disconnectedCallback = function (...a) { tell(this, 'disconnectedCallback', ...a) }
    S.observedAttributes = d.seen; S.formAssociated = !!d.C.formAssociated; if (d.C.disabledFeatures) S.disabledFeatures = [...d.C.disabledFeatures].map(String); S.seen = d.seen
    return S
  }
  swap(w.undo, R, 'define', { apply(f, self, a) {
    const run = top(), [n, C, how] = a, name = String(n); if (self !== G.customElements || !run || typeof C !== 'function' || how?.extends !== undefined) return Reflect.apply(f, self, a)
    if (!NAME.test(name) || KEPT.test(name)) fail(`"${name}" is not a valid custom element name`, 'SyntaxError')
    if (run.names.has(name)) fail(`the name "${name}" has already been used with this registry`, 'NotSupportedError')
    if (run.classes.has(C)) fail('this constructor has already been used with this registry', 'NotSupportedError')
    const d = { name, C, seen: [...(typeof C.prototype.attributeChangedCallback === 'function' && C.observedAttributes || [])].map(String) }
    if (!run.away) {
      const S = w.known.get(name)
      // Someone else on this page has this name, or it was made to hear of other attributes: then the browser says so.
      if (!S && G.customElements.get(name) || S && d.seen.some(k => !S.seen.includes(k))) return Reflect.apply(f, self, a)
      run.names.set(name, d); run.classes.set(C, d)
      if (!S) { const S = stand(name, d); w.known.set(name, S); Reflect.apply(f, self, [name, S]) }
      else for (const el of run.doc.querySelectorAll(name)) if (!made.has(el)) { start(el, d); tell(el, 'connectedCallback') }
    } else { run.names.set(name, d); run.classes.set(C, d); run.look() }
    run.waits.get(name)?.done(C)
  } })
  swap(w.undo, R, 'get', { apply: (f, self, a) => top()?.names.get(String(a[0]))?.C ?? (x => [...w.known.values()].includes(x) ? undefined : x)(Reflect.apply(f, self, a)) })
  swap(w.undo, R, 'getName', { apply: (f, self, a) => top()?.classes.get(a[0])?.name ?? Reflect.apply(f, self, a) })
  swap(w.undo, R, 'whenDefined', { apply(f, self, a) {
    const run = top(), name = String(a[0]), d = run?.names.get(name); if (d) return Promise.resolve(d.C); if (!run || !NAME.test(name)) return Reflect.apply(f, self, a)
    if (!run.waits.has(name)) { let done; const p = new Promise(r => { done = r }); run.waits.set(name, { p, done }) } return run.waits.get(name).p
  } })
  swap(w.undo, R, 'upgrade', { apply(f, self, a) { const run = top(); Reflect.apply(f, self, a); if (run) for (const el of [a[0], ...a[0].querySelectorAll('*')]) { const d = run.names.get(el.localName); if (d) start(el, d) } } })
}

/** For a document that the browser gives life to nothing in. */
function away(G, run) {
  const { doc, live, shadows, undo } = run, here = n => (n?.nodeType === 9 ? n : n?.ownerDocument) === doc
  const make = own(G.Document.prototype, 'createElement').value; run.raw = name => Reflect.apply(make, doc, [name])
  /** Bring to life what has come, and tell what has gone. */
  run.look = () => {
    if (!run.names.size) return
    for (const el of [...live]) if (!el.isConnected) { live.delete(el); tell(el, 'disconnectedCallback') }
    const names = [...run.names.keys()].join()
    for (const r of [doc, ...shadows]) if (r === doc || r.isConnected) for (const el of r.querySelectorAll(names)) if (!live.has(el) && el.isConnected) { live.add(el); start(el, run.names.get(el.localName)); if (live.has(el)) tell(el, 'connectedCallback') }
  }
  const after = { apply(f, self, a) { const mine = run.names.size && (here(self) || a.some(here)), r = Reflect.apply(f, self, a); if (mine) run.look(); return r } }
  for (const [on, all] of Object.entries(MOVES)) for (const k of all.split(' ')) swap(undo, G[on]?.prototype, k, after, own(G[on]?.prototype ?? {}, k)?.set ? 'set' : 'value')
  const born = { apply(f, self, a) { const r = Reflect.apply(f, self, a), d = here(self) && run.names.get(r.localName); if (d) wake(r, d); return r } }
  swap(undo, G.Document.prototype, 'createElement', born); swap(undo, G.Document.prototype, 'createElementNS', born)
  const copied = { apply(f, self, a) { const r = Reflect.apply(f, self, a); if (here(self) && self.nodeType !== 9 || self === doc) for (const el of [r, ...(r.querySelectorAll?.('*') ?? [])]) { const d = run.names.get(el.localName); if (d) start(el, d) } return r } }
  swap(undo, G.Node.prototype, 'cloneNode', copied); swap(undo, G.Document.prototype, 'importNode', copied)
  swap(undo, G.Element.prototype, 'attachShadow', { apply(f, self, a) { const r = Reflect.apply(f, self, a); if (here(self)) shadows.push(r); return r } })
  for (const k of ['setAttribute', 'removeAttribute', 'toggleAttribute']) swap(undo, G.Element.prototype, k, { apply(f, self, a) {
    if (!made.has(self) || !here(self)) return Reflect.apply(f, self, a)
    const name = String(a[0]).toLowerCase(), was = self.getAttribute(name), r = Reflect.apply(f, self, a), now = self.getAttribute(name); if (was !== null || now !== null) if (k === 'setAttribute' || was !== now) tell(self, 'attributeChangedCallback', name, was, now, null); return r
  } })
}
