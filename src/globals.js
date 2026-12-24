// What a program puts on `window` or `globalThis` would be found there by its next run, and by the plain run that checks it:
// `globalThis.cache ??= {}` would then hand traced values to the plain program. So each run starts without what another left.
const live = new Set()
const names = G => new Set(Reflect.ownKeys(G))
const drop = (G, k) => { try { return delete G[k] } catch { return false } }

/** Run `f`, and say which names are new on `G`: `leave()` takes them away again. */
export function noted(G, f) {
  const before = names(G), own = { G, names: [], leave() { live.delete(own); for (const k of own.names.splice(0)) drop(G, k) } }
  try { f(own) } finally { for (const k of Reflect.ownKeys(G)) if (!before.has(k)) own.names.push(k); if (own.names.length) live.add(own) }
  return own
}
/** Run `f` as if no program had left anything, and put it all back afterwards. */
export function clear(G, f) {
  const back = cleared(G)
  try { return f() } finally { back() }
}
/** The same in two halves: what this returns puts it all back. */
export function cleared(G) {
  const held = []
  for (const p of live) if (p.G === G) for (const k of p.names) { const d = Object.getOwnPropertyDescriptor(G, k); if (d && drop(G, k)) held.push([k, d]) }
  return () => { for (const [k, d] of held.splice(0)) try { Object.defineProperty(G, k, d) } catch {} }
}
