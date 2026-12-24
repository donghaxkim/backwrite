// Names: the keys of objects and Maps, and the members of Sets.
// JavaScript keeps a key as a plain string, so its trail would end there. Here the trail is remembered
// beside the object, and given back when the program reads its names. The objects themselves stay native.
import { N, flat, str, u } from './runtime.js'
import { diff, textGoals } from './solve.js'

const id = x => x
const bare = n => { while (n.t === 'key') n = n.src; return n }
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k)

/** Which place in the code a value was written at, as text. Null when it was worked out some other way. */
function spot(n) {
  if (n.spot !== undefined) return n.spot
  let s = null, x
  if (n.t === 'lit') s = String(n.id)
  else if (n.t === 'key') s = spot(n.src)
  else if (n.t === 'fmt') s = n.plain && bare(n.num).t === 'lit' ? spot(n.num) : null
  else if (n.t === 'sub') s = (x = spot(n.src)) && `${x}[${n.s}-${n.e}]`
  else if (n.t === 'case') s = (x = spot(n.src)) && `${n.v}(${x})`
  else if (n.t === 'cat') { const p = flat(n); if (p.length <= 8 && p.some(q => q.t !== 'k')) { x = p.map(q => q.t === 'k' ? JSON.stringify(q.v) : spot(q)); if (x.every(Boolean)) s = x.join('+') } }
  return n.spot = s
}

export function createNames(lits, L) {
  // For each object: `own` holds keys made while running, `lit` the names written in its { } (shared by every object made there).
  const fronts = new WeakMap(), at = new WeakMap(), iters = new WeakMap(), tables = [], rings = new Map()
  const find = (r, k) => r.own?.get(k) ?? r.lit?.get(k)
  const isBag = o => o instanceof Map || o instanceof Set

  // Two places that met as the same key spell one name. They form a ring, so its size depends on the code, not on how long it runs.
  const ring = (s, n) => { let r = rings.get(s); if (!r) rings.set(s, r = new Map([[s, n]])); return r }
  function join(a, b) {
    const x = spot(a), y = spot(b)
    if (!x || !y || x === y) return
    let p = ring(x, a), q = ring(y, b)
    if (p === q) return
    if (p.size < q.size) [p, q] = [q, p]
    for (const [s, n] of q) { p.set(s, n); rings.set(s, p) }
  }
  const usable = k => k instanceof N && (typeof k.v === 'string' || typeof k.v === 'number')
  /** `k` was used to write to `o`. */
  function keep(o, k) {
    if (isBag(o)) {
      if (!usable(k)) return
      let r = at.get(o); if (!r) at.set(o, r = { own: null, lit: null })
      const old = find(r, k.v); if (old === k) return
      k = bare(k); if (old) { if (old !== k) join(old, k) } else (r.own ||= new Map()).set(k.v, k)
      return
    }
    if (!usable(k) || o === null || typeof o !== 'object' && typeof o !== 'function' || Array.isArray(o) || ArrayBuffer.isView(o)) return
    k = bare(k); if (!isBag(o)) k = str(k)
    let r = at.get(o); if (!r) at.set(o, r = { own: null, lit: null })
    const old = find(r, k.v)
    if (old) join(old, k); else (r.own ||= new Map()).set(k.v, k)
  }
  /** `k` was used to look something up in `o`: if the name is there, both spell the same one. */
  function see(o, k) {
    if (!usable(k) || typeof k.v === 'number' && Array.isArray(o)) return
    const r = at.get(o), old = r && find(r, isBag(o) ? k.v : String(k.v))
    if (old && old !== k && k.met !== old) { join(old, bare(k)); if (k.met !== undefined || 'met' in k) k.met = old }
  }
  function gone(o, k) {
    const v = u(k), r = at.get(o)
    if (r) { if (r.lit) { r.own = new Map([...r.lit, ...(r.own || [])]); r.lit = null } r.own?.delete(isBag(o) || typeof v === 'symbol' ? v : String(v)) }
    return v
  }
  /** A name read back from `o`, with its trail if it has one. The value is never different. */
  function name(o, k) {
    while (fronts.has(o)) o = fronts.get(o)
    const r = at.get(o), n = r && find(r, k)
    return n && Object.is(n.v, k) ? Object.assign(new N('key', k), { src: n, f: id, of: o, kin }) : k
  }
  const kin = n => { const r = rings.get(spot(n)); return r ? [...r].filter(([s]) => s !== spot(n)).map(([, m]) => m) : [] }
  function copy(from, to) { const r = at.get(from); if (r) for (const m of [r.lit, r.own]) if (m) for (const [k, n] of m) if (isBag(to) ? to.has(k) : own(to, k)) keep(to, n) }
  /** An object written as { }: `ids` are its written names, `more` what else gave it names. */
  function made(o, ids, more) {
    let t = null
    if (ids.length) t = tables[ids[0]] ||= ids.reduce((m, i) => { const n = L(i), old = m.get(n.v); if (old) join(old, n); else m.set(n.v, n); return m }, new Map())
    at.set(o, { own: null, lit: t })
    for (const x of more) if (x instanceof N) keep(o, x); else if (x !== null && typeof x === 'object') copy(x, o)
    return o
  }

  // ---- reading in order ----
  // `pair`: 0 gives names, 1 gives [name, value], 2 gives [name, name].
  const fix = ({ o, pair }, v) => { if (!pair) return name(o, v); v[0] = name(o, v[0]); if (pair === 2) v[1] = name(o, v[1]); return v }
  const walk = (i, r) => ({ next() { const s = i.next(); return s.done ? s : { done: false, value: fix(r, s.value) } }, [Symbol.iterator]() { return this } })
  const MP = Map.prototype, SP = Set.prototype, mapIt = MP.entries, setIt = SP.values, { set } = MP, { add } = SP
  function it(x) {
    if (x === null || typeof x !== 'object' || Array.isArray(x) || x instanceof N) return x
    const r = iters.get(x)
    if (r) return at.has(r.o) ? walk(x, r) : x
    if (!at.has(x)) return x
    if (x instanceof Map && x[Symbol.iterator] === mapIt) return walk(mapIt.call(x), { o: x, pair: 1 })
    if (x instanceof Set && x[Symbol.iterator] === setIt) return walk(setIt.call(x), { o: x, pair: 0 })
    return x
  }
  /** The same items, each passed through `f` on the way; nothing is read before it is needed. */
  const tap = (x, f) => x == null ? x : function* () { for (const e of it(x)) yield f(e) }()

  const pairs = (x, keys) => tap(x, e => { if (e === null || typeof e !== 'object' || e instanceof N) return u(e); const k = e[0]; keys.push(k); return [u(k), e[1]] })
  const newMap = x => { if (x instanceof Map && x[Symbol.iterator] === mapIt && MP.set === set) { const m = new Map(mapIt.call(x)); copy(x, m); return m }
    const keys = [], m = new Map(pairs(x, keys)); keys.forEach(k => keep(m, k)); return m }
  const newSet = x => { if (x instanceof Set && x[Symbol.iterator] === setIt && SP.add === add) { const s = new Set(setIt.call(x)); copy(x, s); return s }
    const keys = [], s = new Set(tap(x, k => (keys.push(k), u(k)))); keys.forEach(k => keep(s, k)); return s }

  /** The same, for a class that extends Map or Set: the parent gets plain names, and `gave` remembers them afterwards. */
  const bare2 = (P, a) => { const keys = [], x = a[0]; return Object.assign([x == null ? x : P === Map ? pairs(x, keys) : tap(x, k => (keys.push(k), u(k)))], { names: keys }) }
  const gave = (o, a) => { a.names.forEach(k => keep(o, k)); return o }

  /** Teach the built-ins that write or read names. */
  function builtins(special, cb) {
    const after = (o, names, g) => { for (const k of names.split(' ')) { const f = o?.[k], old = special.get(f) || ((self, a) => f.apply(self, a.map(u))); if (f) special.set(f, (self, a, s) => g(old(self, a, s, f), self, a)) } }
    const list = (r, self, [o]) => r.map(k => name(u(o), k))
    after(Object, 'keys getOwnPropertyNames', list)
    after(Reflect, 'ownKeys', list)
    after(Object, 'entries', (r, self, [o]) => { for (const e of r) e[0] = name(u(o), e[0]); return r })
    after(Object, 'hasOwn', (r, self, a) => (see(u(a[0]), a[1]), r))
    after(Reflect, 'has get', (r, self, a) => (see(u(a[0]), a[1]), r))
    after(Object.prototype, 'hasOwnProperty', (r, self, a) => (see(self, a[0]), r))
    special.set(Object.fromEntries, (self, a) => { const keys = [], o = Object.fromEntries(pairs(a[0], keys)); keys.forEach(k => keep(o, k)); return o })
    for (const C of [Object, Map]) if (C.groupBy) special.set(C.groupBy, (self, a) => {
      const keys = [], f = cb(a[1]), r = C.groupBy(it(a[0]), typeof f !== 'function' ? f : (x, i) => { const k = f(x, i); keys.push(k); return u(k) })
      keys.forEach(k => keep(r, k)); return r
    })
    // These run more often than anything else, so they do no more than they have to.
    for (const f of [MP.get, MP.has, SP.has]) special.set(f, (self, a) => { const k = a[0]; if (!(k instanceof N)) return f.call(self, k); const r = f.call(self, k.v); see(self, k); return r })
    special.set(set, (self, a) => { const k = a[0]; if (!(k instanceof N)) return set.call(self, k, a[1]); set.call(self, k.v, a[1]); keep(self, k); return self })
    special.set(add, (self, a) => { const k = a[0]; if (!(k instanceof N)) return add.call(self, k); add.call(self, k.v); keep(self, k); return self })
    for (const P of [MP, SP]) {
      after(P, 'delete', (r, self, a) => (gone(self, a[0]), r))
      after(P, 'clear', (r, self) => (at.delete(self), r))
      const each = P.forEach
      special.set(each, (self, a) => { const f = cb(a[0]); return each.call(self, typeof f !== 'function' ? f : function (v, k, m) { k = name(m, k); return f.call(this, P === SP ? k : v, k, m) }, a[1]) })
    }
    after(SP, 'union intersection difference symmetricDifference', (r, self, a) => (copy(self, r), copy(a[0], r), r))
    for (const [P, k, pair] of [[MP, 'keys', 0], [MP, 'entries', 1], [SP, 'values', 0], [SP, 'entries', 2]]) after(P, k, (r, self) => (iters.set(r, { o: self, pair }), r))
    for (const C of [Map, Set]) after(Object.getPrototypeOf(new C().values()), 'next', (r, self) => { const x = iters.get(self); if (x && !r.done) r.value = fix(x, r.value); return r })
  }
  /** A proxy shows the names of what is behind it. Its traps are never asked for this. */
  const front = (proxy, target) => { fronts.set(proxy, target) }
  return { front, bare: bare2, gave, keep, see, gone, name, made, it, newMap, newSet, builtins }
}

// ---- changing a name ----
/** The names in a trail whose text comes straight from `leaf`. */
export function keysFrom(root, leaf) {
  const seen = new Set(), stack = [root], out = []
  while (stack.length) {
    const n = stack.pop(); if (!(n instanceof N) || seen.has(n)) continue
    seen.add(n)
    if (n.t === 'key' && spot(n) && spot(n) === spot(leaf)) out.push(n)
    stack.push(...(n.args || n.parts || [n.num, n.str, n.src]))
  }
  return out
}

/**
 * A key stands for everything that was filed under it. Three rows that say "North" make one "North", so
 * all of them have to change, or the group would come apart. `first` is the change already chosen for the
 * place the key was read from: { id, at, to }. Returns the new value of each literal by id, or null.
 */
export function together(key, text, first, lits) {
  const all = [first]
  for (const m of key.kin(key.src)) {
    const n = m.t === 'fmt' ? bare(m.num) : m
    if (typeof n.v === 'number') { if (n.t !== 'lit' || String(+text) !== text) return null; all.push({ id: n.id, to: +text }); continue }
    const g = textGoals(n, text).find(g => g.lit)
    if (!g) return null
    all.push({ id: g.lit.id, at: g.at, to: g.text })
  }
  // A number that only starts a sum or a count is never what a name means.
  if (all.length > 1 && all.some(c => typeof c.to === 'number' && /^(loop|seed|formula)$/.test(lits[c.id].role))) return null
  const by = new Map(), out = new Map()
  for (const c of all) { if (!by.has(c.id)) by.set(c.id, []); by.get(c.id).push(c) }
  for (const [i, cs] of by) {
    const was = lits[i].value
    if (typeof was === 'number' || cs.length === 1) { if (cs.some(c => c.to !== cs[0].to)) return null; out.set(i, cs[0].to); continue }
    // Several places inside one piece of text.
    const cuts = cs.map(c => c.at || (d => [d.s, d.e, d.mid])(diff(was, c.to))).sort((a, b) => a[0] - b[0] || a[1] - b[1])
    let now = '', end = 0, last = null
    for (const [s, e, mid] of cuts) {
      if (last && last[0] === s && last[1] === e) { if (last[2] !== mid) return null; continue }
      if (s < end) return null
      now += was.slice(end, s) + mid; end = e; last = [s, e, mid]
    }
    out.set(i, now + was.slice(end))
  }
  return out
}

/** Can a property be called this? `__proto__` in { } sets something else. */
export const writeName = (text, lit, quote) => text === '__proto__' ? null
  : (lit.raw[0] !== '"' && lit.raw[0] !== "'" && (/^[\p{ID_Start}$_][\p{ID_Continue}$\u200c\u200d]*$/u.test(text) || /^(0|[1-9]\d{0,14})$/.test(text)) ? text : quote(text)) + (lit.short ? ': ' + lit.raw : '')

/** Places in the code that write one of these names, apart from the ones being changed. */
export function written(p, names, changed) {
  const out = p.lits.filter(l => names.includes(String(l.value)) && !changed.has(l.id)).map(l => ({ start: l.start, end: l.end, name: String(l.value) }))
  ;(function walk(n) {
    if (n.type === 'MemberExpression' && !n.computed && names.includes(n.property.name)) out.push({ start: n.start, end: n.end, name: n.property.name })
    if (n.type === 'ObjectPattern') for (const q of n.properties) if (q.key && !q.computed && names.includes(String(q.key.name ?? q.key.value))) out.push({ start: q.start, end: q.end, name: String(q.key.name ?? q.key.value) })
    for (const k in n) { const v = n[k]; for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === 'string') walk(c) }
  })(p.ast)
  return out
}

/** Did this object already hold something called `text`? Then a rename would make two into one. */
export function taken(key, text) {
  const o = key.of
  try { return o instanceof Map || o instanceof Set ? o.has(typeof key.v === 'number' ? +text : text) : own(o, text) } catch { return true }
}

/** Is every other change on the page only the new name, or the same lines in another order? */
export function onlyRenamed(before, after, from, to) {
  const left = [], right = [], site = k => k.split(':')[0]
  for (const [k, v] of before) if (after.get(k) !== v) left.push(site(k) + ' ' + v.replaceAll(from, () => to))
  for (const [k, v] of after) if (before.get(k) !== v) right.push(site(k) + ' ' + v)
  return left.sort().join('\n') === right.sort().join('\n')
}
