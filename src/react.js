// EXPERIMENTAL. Backwrite for small React components, as a separate entry.
// Your components are traced. React is not: it only ever receives plain values.
// Which traced value reached which page node is read back from what React committed.
import { Program } from './core.js'
import { N, u, str, cat } from './runtime.js'
import { MARK } from './compile.js'
import { live } from './live.js'
import { fromJsx, writeJsxText, writeJsxAttr } from './jsx.js'

/** Marks a function as one that understands traced values. */
const own = f => new Function('f', `return function(...a){${MARK}return f.apply(this,a)}`)(f)
const same = (a, b) => Object.is(a, b) || (a instanceof N || b instanceof N) && Object.is(u(a), u(b))
const isEl = x => x !== null && typeof x === 'object' && x.$$typeof && x.props

/** What traced code sees as `React`, plus the element maker for JSX. */
function facade(R) {
  const traces = new WeakMap(), made = new WeakMap(), wrapped = new WeakMap(), setters = new WeakMap(), outer = new WeakSet()
  // A piece of text. It adds nothing to the page, and lets us find the text node React made for it.
  const T = function BackwriteText(p) { return u(p.v) }

  /** Children that React can take: every piece of text becomes a T. */
  function kids(x, i) {
    if (x instanceof N || typeof x === 'string' || typeof x === 'number') return R.createElement(T, i === undefined ? { v: x } : { v: x, key: 'bw' + i })
    if (Array.isArray(x)) return x.map((c, j) => kids(c, j))
    if (typeof x === 'function') return (...a) => kids(x(...a))
    return x
  }
  const flatText = x => Array.isArray(x) ? x.map(flatText) : u(x)
  const PLAIN = new Set(['option', 'title', 'textarea', 'style', 'script'])

  /** A user's component, returning something React can take. */
  function component(C) {
    if (typeof C !== 'function' || C.prototype?.isReactComponent) return C
    let W = wrapped.get(C)
    if (!W) { wrapped.set(C, W = (...a) => kids(C(...a))); Object.defineProperty(W, 'name', { value: C.name }); W.displayName = C.displayName }
    return W
  }
  function host(type, given, children) {
    const props = {}, attrs = {}, styles = {}
    for (const k of Object.keys(given)) {
      const v = given[k]
      if (k === 'style' && v && typeof v === 'object' && !(v instanceof N)) {
        props.style = {}
        for (const s of Object.keys(v)) { props.style[s] = u(v[s]); if (v[s] instanceof N) styles[s] = v[s] }
      } else if (k === 'dangerouslySetInnerHTML' && v) props[k] = { __html: u(v.__html) }
      else { props[k] = u(v); if (v instanceof N) attrs[k] = v }
    }
    const e = R.createElement(type, props, ...children.map(c => PLAIN.has(type) ? flatText(c) : kids(c)))
    traces.set(e.props, { attrs, styles })
    return e
  }
  const h = own((type, given, ...children) => {
    type = u(type)
    const props = { ...given }
    if ('key' in props) props.key = u(props.key)
    if (!children.length && 'children' in props) children = [props.children]
    delete props.children
    let e
    if (typeof type === 'string') e = host(type, props, children)
    else if (typeof type === 'function' || outer.has(type)) {
      if (type.defaultProps && +R.version.split('.')[0] < 19) for (const k in type.defaultProps) if (props[k] === undefined) props[k] = type.defaultProps[k]
      if (children.length) {
        R.createElement('i', null, ...children.filter(isEl)) // tells React these need no keys
        props.children = children.length === 1 ? children[0] : children
      }
      if (type.prototype?.isReactComponent) for (const k in props) props[k] = k === 'children' ? kids(props[k]) : u(props[k])
      e = R.createElement(component(type), props)
    } else e = R.createElement(type, props, ...children.map(c => kids(c)))
    made.set(e, [type, props, children])
    return e
  })

  const setter = set => { let f = setters.get(set); if (!f) setters.set(set, f = own(a => set(prev => { const next = typeof a === 'function' ? a(prev) : a; return same(prev, next) ? prev : next }))); return f }
  const F = {}
  for (const k of Object.keys(R)) F[k] = typeof R[k] === 'function' && !R[k].prototype?.isReactComponent ? own(R[k]) : R[k]
  const deps = (k, i) => { F[k] = own((...a) => { if (Array.isArray(a[i])) a[i] = a[i].map(u); return R[k](...a) }) }
  for (const k of ['useEffect', 'useLayoutEffect', 'useInsertionEffect', 'useMemo', 'useCallback']) deps(k, 1)
  deps('useImperativeHandle', 2)
  const over = {
    createElement: h,
    cloneElement: (e, more, ...c) => { const m = made.get(e); if (!m) return R.cloneElement(e, more, ...c); const p = { ...m[1], ...more }; if (e.key != null && !more?.key) p.key = e.key; delete p.children; return h(m[0], p, ...(c.length ? c : more?.children !== undefined ? [more.children] : m[2])) },
    useState: init => { const [v, set] = R.useState(init); return [v, setter(set)] },
    useReducer: (r, a, f) => {
      const [v, send] = R.useReducer((s, x) => { const n = r(s, x); return same(s, n) ? s : n }, a, ...(f ? [f] : []))
      let g = setters.get(send); if (!g) setters.set(send, g = own(x => send(x)))
      return [v, g]
    },
    useDeferredValue: v => R.useDeferredValue(u(v)),
    useSyncExternalStore: (s, get, server) => R.useSyncExternalStore(s, () => u(get()), server && (() => u(server()))),
    memo: (C, eq) => mark(R.memo(component(C), eq || ((a, b) => { const k = Object.keys(a); return k.length === Object.keys(b).length && k.every(x => same(a[x], b[x])) }))),
    forwardRef: C => mark(R.forwardRef(component(C))),
  }
  const mark = t => { outer.add(t); return t }
  for (const k in over) F[k] = own(over[k])
  F.Children = {}
  for (const k of Object.keys(R.Children)) F.Children[k] = own((c, ...a) => R.Children[k](flatText(c), ...a))
  return { React: F, h, T, traces }
}

/** Put a component on the page and wait until React has nothing left to do. */
function mounter({ React: R, createRoot, flushSync }, box, opts) {
  const state = { root: null, error: null }
  const settle = f => {
    if (!R.act) return flushSync(f)
    const g = globalThis, was = g.IS_REACT_ACT_ENVIRONMENT
    g.IS_REACT_ACT_ENVIRONMENT = true
    try { R.act(() => { f() }) } finally { g.IS_REACT_ACT_ENVIRONMENT = was }
  }
  state.mount = el => {
    state.root = createRoot(box, { onUncaughtError: e => { state.error ??= e } })
    settle(() => state.root.render(opts.strict ? R.createElement(R.StrictMode, null, el) : el))
    if (state.error) throw state.error
    // What the person did to the running page, done again.
    for (const e of opts.events || []) {
      const t = e.path.reduce((n, i) => n?.childNodes[i], box)
      if (!t) break
      settle(() => {
        if (e.type === 'click') return t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
        Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t), 'value').set.call(t, e.value)
        t.dispatchEvent(new Event('input', { bubbles: true }))
      })
      if (state.error) throw state.error
    }
  }
  state.unmount = () => { const r = state.root; state.root = null; if (r) settle(() => r.unmount()) }
  return state
}

class ReactProgram extends Program {
  #jsx; #given
  constructor(source, given) {
    const jsx = fromJsx(source), f = facade(given.react.React), m = mounter(given.react, given.root, given)
    given.now?.unmount(); given.now = m // an attempt that failed may still be on the page
    const plain = () => { const { __box, ...env } = given.plainGlobals(), p = mounter(given.react, __box, given); return { ...env, React: given.react.React, __F: given.react.React.Fragment, __h: given.react.React.createElement, __mount: p.mount, __html: () => { try { return env.__html() } finally { p.unmount() } } } }
    super(jsx.js, {
      ...given,
      globals: { ...given.globals, React: f.React, __F: given.react.React.Fragment, __h: f.h, __mount: own(m.mount) },
      plainGlobals: plain,
      locked: l => l.made || !!given.locked?.(l),
    })
    this.#jsx = jsx; this.#given = given
    this.source = source
    for (const l of this.lits) {
      const at = jsx.locate(l.start, l.end)
      l.label = l.label.replace(/^__h\(…\)\.?/, '')
      if (at) Object.assign(l, at, { raw: source.slice(at.start, at.end) }); else l.made = true
      if (l.kind === 'key') l.made = true // the name of a JSX attribute looks the same from here
    }
    const stop = this.dispose
    this.dispose = () => { m.unmount(); stop() }
    // Outputs are read again after every commit, whatever caused it.
    let seen = null, map = this.outputs
    const logs = new Map(map)
    Object.defineProperty(this, 'outputs', { get() {
      const now = m.root?._internalRoot?.current
      if (now && now !== seen) { seen = now; map = new Map(logs); for (const o of committed(now, f)) map.set(o.key, o) }
      return map
    } })
    this.syncLogs = this.logs.slice()
  }
  rerun(source) { this.dispose(); return new ReactProgram(source, this.#given) }
  /** React decides itself when to draw, so late output is not followed here. */
  get late() { return false }
  async editLater(...a) { return this.edit(...a) }
  mismatch() { const s = this.source; this.source = this.#jsx.js; try { return super.mismatch() } finally { this.source = s } }
  solve(goals, root) {
    const r = super.solve(goals, root)
    r.list = r.list.filter(c => {
      const { jsx, raw } = c.lit
      if (c.more?.length && [c, ...c.more].some(e => e.lit.jsx)) return false
      if (!jsx) return true
      if (c.kind === 'text') { c.text = jsx === 'text' ? writeJsxText(c.to) : writeJsxAttr(c.to, raw[0]); return true }
      return jsx === 'attr' && !/[\\&\n]/.test(raw)
    })
    return r
  }
}

/** Every traced value on the page, read from React's committed tree. */
function* committed(top, { T, traces }) {
  const out = (key, kind, el, name, v) => { const node = v instanceof N ? str(v) : null; return { key, kind, el, name, node, value: node ? node.v : String(u(v)) } }
  function* walk(f, path) {
    for (; f; f = f.sibling) {
      const at = path + '/' + (f.key ?? f.index)
      if (f.type === T) { if (f.child?.stateNode) yield out(at, 'text', f.child.stateNode, undefined, f.memoizedProps.v); continue }
      const t = typeof f.type === 'string' && traces.get(f.memoizedProps)
      if (t) {
        for (const k in t.attrs) yield out(`${at}@${k}`, 'attr', f.stateNode, k, t.attrs[k])
        for (const k in t.styles) {
          const v = t.styles[k], name = k.startsWith('--') ? k : k.replace(/[A-Z]/g, c => '-' + c.toLowerCase())
          const px = typeof v.v === 'number' && f.stateNode.style.getPropertyValue(name).endsWith('px')
          yield out(`${at}:${name}`, 'style', f.stateNode, name, px ? cat([v, 'px']) : v)
        }
      }
      yield* walk(f.child, at)
    }
  }
  yield* walk(top.child, '')
}

/**
 * Run a React file and make its page editable.
 * `react` is { React, createRoot, flushSync } from your own copy of React.
 * `mode` 'edit' edits; 'use' lets clicks and typing through, and remembers them so an edit can repeat them.
 */
export function liveReact(source, { react, root, strict = false, globals, ...opts }) {
  const events = [], given = { react, root, strict, globals, events }
  let mode = 'edit'
  const app = live(source, { ...opts, root, run: (src, o) => new ReactProgram(src, {
    ...given, ...o,
    plainGlobals: () => { const g = o.plainGlobals(), b = g.document.body; return { ...g, __box: root === root.ownerDocument.body ? b : b.lastElementChild } },
  }) })
  const win = root.ownerDocument.defaultView
  const path = n => { const p = []; for (; n && n !== root; n = n.parentNode) p.unshift([...n.parentNode.childNodes].indexOf(n)); return p }
  const inside = e => root.contains(e.target)
  const watch = e => {
    if (!e.isTrusted || !inside(e)) return
    if (mode === 'edit') { if (e.type === 'click') { e.preventDefault(); e.stopImmediatePropagation() } return }
    if (e.type === 'click') events.push({ type: 'click', path: path(e.target) })
    if (e.type === 'input' && 'value' in e.target) events.push({ type: 'input', path: path(e.target), value: e.target.value })
  }
  const pause = e => { if (mode === 'use' && inside(e)) e.stopImmediatePropagation() }
  const on = [['click', watch], ['input', watch], ['pointerdown', pause], ['pointermove', pause]]
  for (const [k, f] of on) win.addEventListener(k, f, true)
  return {
    get program() { return app.program }, get source() { return app.source },
    set(src) { events.length = 0; return app.set(src) },
    edit: app.edit,
    get mode() { return mode }, set mode(m) { mode = m },
    destroy() { for (const [k, f] of on) win.removeEventListener(k, f, true); app.destroy() },
  }
}
