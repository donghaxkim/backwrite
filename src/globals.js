// What a program puts on `window` or `globalThis` would be found there by its next run, and by the plain run that checks it:
// `globalThis.cache ??= {}` would then hand traced values to the plain program. So each run starts without what another left.
// The same goes for what it adds to the language itself: `Array.prototype.last ??= ...` would keep the function of an older run.
const live = new Set()
const names = G => new Set(ownKeys(G))
/** The language's own things, and those of the page, that a program may add to or replace: `Array.prototype.last = ...`. */
const KINDS = ['Object', 'Function', 'Array', 'String', 'Number', 'Boolean', 'Symbol', 'BigInt', 'Math', 'JSON', 'Map', 'Set', 'WeakMap', 'WeakSet', 'Promise', 'RegExp', 'Date', 'Error', 'Reflect', 'Intl', 'Iterator', 'Element', 'HTMLElement', 'SVGElement', 'Node', 'NodeList', 'HTMLCollection', 'EventTarget', 'Document', 'DocumentFragment', 'CharacterData', 'Event', 'URLSearchParams']
const own = Object.getOwnPropertyDescriptor, { ownKeys } = Reflect, set = Object.defineProperty
const things = G => { const out = new Set(); for (const k of KINDS) { const x = own(G, k)?.value ?? (k === 'Object' ? Object : undefined); if (x) { out.add(x); if (typeof x === 'function' && x.prototype) out.add(x.prototype) } } return [...out] }
// The text of functions has a keeper of its own; see functext.js.
const kept = (o, k) => o === Function.prototype && k === 'toString'
const look = list => list.map(o => [o, new Map(ownKeys(o).map(k => [k, own(o, k)]))])
const same = (a, b) => a === b || !!a && !!b && Object.is(a.value, b.value) && a.get === b.get && a.set === b.set
/** What is different now: [thing, name, how it was, how it is]. */
const changes = seen => seen.flatMap(([o, was]) => { const keys = ownKeys(o), out = []; for (const k of keys) { const now = own(o, k), old = was.get(k); if (!same(old, now) && !kept(o, k)) out.push([o, k, old, now]) } if (keys.length < was.size || out.length) for (const [k, old] of was) if (!own(o, k) && !kept(o, k)) out.push([o, k, old, undefined]); return out })
const put = (o, k, d) => { try { if (d) set(o, k, d); else delete o[k] } catch {} }
const drop = (G, k) => { try { return delete G[k] } catch { return false } }

/** Run `f`, and say which names are new on `G`: `leave()` takes them away again. */
export function noted(G, f) {
  const before = names(G), seen = look(things(G)), mine = { G, names: [], patches: [], leave() { live.delete(mine); for (const k of mine.names.splice(0)) drop(G, k); for (const [o, k, was, now] of mine.patches.splice(0).reverse()) if (same(own(o, k), now)) put(o, k, was) } }
  try { f(mine) } finally { for (const k of ownKeys(G)) if (!before.has(k)) mine.names.push(k); mine.patches = changes(seen); if (mine.names.length || mine.patches.length) live.add(mine) }
  return mine
}
/** Run `f` as if no program had left anything, and put it all back afterwards. */
export function clear(G, f) {
  const back = cleared(G)
  try { return f() } finally { back() }
}
/** The same in two halves: what this returns puts it all back. */
export function cleared(G) {
  const held = [], parted = []
  for (const p of live) if (p.G === G) for (const k of p.names) { const d = Object.getOwnPropertyDescriptor(G, k); if (d && drop(G, k)) held.push([k, d]) }
  for (const p of [...live].reverse()) if (p.G === G) for (const [o, k, was, now] of p.patches) if (same(own(o, k), now)) { put(o, k, was); parted.push([o, k, now]) }
  return () => { for (const [o, k, d] of parted.splice(0).reverse()) put(o, k, d); for (const [k, d] of held.splice(0)) try { Object.defineProperty(G, k, d) } catch {} }
}
