// Dates that remember how they were made. The program keeps its real Date objects; beside each one
// we keep a traced number for its time value. Making a date and the set… methods are operations on that
// number, and everything read from a date (get…, to…, a formatter) is a function of it.
// Every calculation is done by the engine's own Date, so time zones and daylight saving are always its own.
const D = Date, P = D.prototype, YEAR = [-271821, 275760], M = [0, 11], DAY = [1, 31], H = [0, 23], MIN = [0, 59], MS = [0, 999]
const names = re => Object.getOwnPropertyNames(P).filter(k => re.test(k) && typeof P[k] === 'function')

/** The natural range of each argument. Past it a date rolls over, which nobody writes by hand: month 14 is not a month. */
const SLOTS = { local: [YEAR, M, DAY, H, MIN, MIN, MS], UTC: [YEAR, M, DAY, H, MIN, MIN, MS] }
for (const z of ['', 'UTC']) Object.assign(SLOTS, { [`set${z}FullYear`]: [, YEAR, M, DAY], [`set${z}Month`]: [, M, DAY], [`set${z}Date`]: [, DAY], [`set${z}Hours`]: [, H, MIN, MIN, MS], [`set${z}Minutes`]: [, MIN, MIN, MS], [`set${z}Seconds`]: [, MIN, MS], [`set${z}Milliseconds`]: [, MS] })

export function dateOps() {
  const ops = { 'Date.at': x => +new D(x), 'Date.parse': D.parse, 'Date.local': (...a) => +new D(...a), 'Date.UTC': D.UTC }
  for (const k of names(/^set(?!Time$)/)) { const f = P[k]; ops['Date.' + k] = (t, ...a) => f.apply(new D(t), a) }
  return ops
}
export const isDateOp = n => n.t === 'op' && n.op.startsWith('Date.')

/** Would this new value for `leaf` be out of place, such as day 45 in `new Date(2026, 0, 45)`? A sum such as `getDate() + 45` may roll over. */
export function misplaced(n, isLeaf, x) {
  const slots = isDateOp(n) && SLOTS[n.op.slice(5)]
  return !!slots && n.args.some((a, i) => {
    const r = slots[i], less = a.t === 'op' && a.op === '-' && a.args[1].v === 1 && isLeaf(a.args[0]) ? 1 : 0
    return r && (less || isLeaf(a)) && a.v >= r[0] && a.v <= r[1] && !(Number.isInteger(x) && x - less >= r[0] && x - less <= r[1])
  })
}

export function trackDates({ N, mk, op, u, deep, numeric, prim: plainly, def, special, invoke, clock }) {
  // While late output is followed, the clock moves on a little.
  const isNow = t => typeof t === 'number' && t >= clock() - 6e4 && t <= clock()
  let any = false
  const times = new WeakMap(), time = P.getTime
  const isDate = x => { try { time.call(x); return true } catch { return false } }
  const now = (v, from) => mk(from?.o ? 'origin' : 'k', v, { now: true, ...(from?.o && { o: from.o }) })
  /** The piece of a trail that is the current time, if there is one. */
  function current(root) {
    if (!(root instanceof N)) return isNow(root) ? now(root) : null
    const stack = [root], seen = []
    while (stack.length) {
      const n = stack.pop(); if (n.past) continue
      if (n.now || n.o?.now || n.t === 'k' && !n.d && isNow(n.v)) { for (const x of seen) x.past = false; return n }
      // A short trail only leaves a mark at its top; that is enough to stop at next time.
      if (seen.push(n) === 1) n.past = true; else if (seen.length > 40) { if (seen.length === 41) seen.forEach(x => { x.past = true }); else n.past = true }
      const l = n.args || n.parts; if (l) for (const x of l) stack.push(x); else { const x = n.num || n.str || n.src; if (x) stack.push(x) }
    }
    return null
  }
  /** The traced time of a date. Nothing if we never had one, or something else has moved the date since. */
  const timeOf = d => { const n = times.get(d); return n && Object.is(n.v, time.call(d)) ? n : undefined }
  function keep(d, n, from, set) {
    any = true
    const c = from.map(current).find(Boolean)
    if (c) { const moved = set || c.moved || !from.includes(c); n = now(time.call(d), c); if (moved) n.moved = true }
    if (n instanceof N && Object.is(n.v, time.call(d))) times.set(d, n); else times.delete(d)
    return d
  }
  function read(n, f, r) {
    if (!n || typeof r !== 'number' && typeof r !== 'string') return r
    const g = t => { try { return f(t) } catch { return undefined } }
    return Object.is(g(n.v), r) ? mk('when', r, { src: n, f: g }) : r
  }

  def(P, 'getTime valueOf', (self, a, s, f) => { const r = f.call(self); return timeOf(self) ?? r })
  def(P, names(/^(get(?!Time$)|to)/).join(' '), (self, a, s, f, k) => {
    const p = a.map(x => deep(x)), r = f.apply(self, p), n = isDate(self) ? read(timeOf(self), t => f.apply(new D(t), p), r) : r
    if (n instanceof N && k === 'getTimezoneOffset') n.zone = true
    return n
  })
  const prim = P[Symbol.toPrimitive]
  // The engine's own steps, one by one, so that a class or program with its own toString keeps its trail too.
  special.set(prim, (self, a) => {
    const hint = u(a[0])
    if (self === null || typeof self !== 'object' || !/^(default|string|number)$/.test(hint)) return prim.call(self, hint)
    for (const k of hint === 'number' ? ['valueOf', 'toString'] : ['toString', 'valueOf']) if (typeof self[k] === 'function') { const r = invoke(self[k], self, []); if (r instanceof N || r === null || typeof r !== 'object' && typeof r !== 'function') return r }
    throw new TypeError('Cannot convert object to primitive value')
  })
  def(P, names(/^set/).join(' '), (self, a, s, f, k) => {
    if (!isDate(self)) return f.apply(self, a.map(x => deep(x)))
    const was = timeOf(self), v = time.call(self), p = a.slice(0, f.length).map(numeric), r = f.apply(self, p.map(u))
    keep(self, k === 'setTime' ? op('Date.at', p[0]) : op('Date.' + k, was ?? v, ...p), k === 'setTime' ? p : [was, ...p], k !== 'setTime')
    return timeOf(self) ?? r
  })
  def(D, 'parse', (self, a, s, f) => a[0] instanceof N && typeof a[0].v === 'string' ? op('Date.parse', a[0]) : f.apply(self, a.map(x => deep(x))))
  def(D, 'UTC', (self, a, s, f) => { const p = a.slice(0, 7).map(numeric); return p.some(x => x instanceof N) ? op('Date.UTC', ...p) : f(...p) })

  /** Is this simply worked out from a part of a date, such as getMonth() + 1? */
  const reads = (n, deep = 0) => n instanceof N && (n.t === 'when' || deep < 6 && n.t === 'op' && !isDateOp(n) && n.args.some(a => reads(a, deep + 1)))

  return {
    timeOf, reads, any: () => any,
    /** A date made by a class of the program's own, from what it gave to super(...). */
    built(x, a) { if (isDate(x) && !times.has(x)) { const n = a.length ? timeOf(this.make(a)) : now(time.call(x)); if (n && Object.is(n.v, time.call(x))) { any = true; times.set(x, n) } } return x },
    make(a) {
      if (!a.length) return (t => keep(new D(t), now(t), []))(clock())
      if (a.length > 1) { const p = a.slice(0, 7).map(numeric); return keep(new D(...p.map(u)), op('Date.local', ...p), p) }
      if (isDate(a[0])) { const n = timeOf(a[0]), d = new D(time.call(a[0])); return n ? keep(d, n, [n]) : d }
      const x = plainly(a[0]), v = u(x), d = new D(v)
      return typeof v === 'string' || typeof v === 'number' ? keep(d, op(typeof v === 'string' ? 'Date.parse' : 'Date.at', x), [x]) : d
    },
    /** What an Intl.DateTimeFormat makes of a date. */
    format(v, k, a) {
      const x = a[0], n = x === undefined ? now(clock()) : x instanceof N ? x : typeof x === 'object' && x !== null && isDate(x) ? timeOf(x) : undefined
      const plain = x === undefined ? clock() : u(x), r = v[k](plain)
      if (!n || typeof n.v !== 'number') return r
      return k === 'format' ? read(n, t => v.format(t), r) : r.map((p, i) => ({ ...p, value: read(n, t => v.formatToParts(t)[i]?.value, p.value) }))
    },
    /** names[d.getDay()]: which word is shown depends on the date, so keep both. */
    pick(list, k, x) {
      if (!any) return x
      const v = u(x)
      return typeof v === 'string' && Array.isArray(list) && list.length < 400 && reads(k) ? mk('pick', v, { args: [k, x instanceof N ? x : mk('k', x)], list: list.map(u) }) : x
    },
  }
}
