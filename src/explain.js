// Finds out why an edit can't be done, and where in the code the reason is.
// Runs only after a refusal: the program is run once more, off to one side, with labels on
// the values that normally carry none (counts, dates, random numbers...). Normal runs never use
// any of this, so it cannot change what a program does.
import { N, OPS, deep, flat, u } from './runtime.js'
import { clocked, touched } from './datesolve.js'
import { dateWhy } from './datewhy.js'
import { tallied } from './tally.js'
import { byteNote, calledNote, engineNote, filled, readNote, stepNote, typeNote } from './reasons.js'
import { typedBig } from './bigint.js'
import { rawText, written } from './functext.js'
import { readBack, typedNumber } from './formats.js'
import { around, mixed, picked } from './nearly.js'
import { rest } from './honest.js'
import { spelled } from './offers.js'
import { fileAt, onLine } from './files.js'
import { allLits, diff, human, leaves, solveLeaf } from './solve.js'

const isPrim = x => typeof x === 'number' || typeof x === 'bigint' || typeof x === 'string' || typeof x === 'boolean'
const isObj = x => x !== null && typeof x === 'object' && !(x instanceof N)
const isNative = f => { try { return /\[native code\]/.test(rawText(f)) } catch { return false } }
const AP = Array.prototype
// These hand back something they were given, so they are never where a value got lost.
const PASS = new Set([AP.pop, AP.shift, AP.find, AP.findLast, AP.at, AP.reduce, AP.reduceRight, AP.join, Map.prototype.get, WeakMap.prototype.get, Reflect.get, Reflect.apply, Function.prototype.call, Function.prototype.apply, Object.prototype.valueOf])
const PLACES = new Set([AP.map, AP.forEach, AP.flatMap])
const NAMES = new Set([Object.keys, Object.getOwnPropertyNames, Reflect.ownKeys])
const BUILTIN = [RegExp, Map, Set, ArrayBuffer, DataView, Date, Error, Promise, Function]

const origin = (v, o) => Object.assign(new N('origin', v), { o })
const plainObj = x => x !== null && typeof x === 'object' && (Array.isArray(x) || Object.getPrototypeOf(x) === Object.prototype)

/** A copy of outside data with every number and piece of text labelled. */
export function label(v, o, seen = new Map()) {
  if (isPrim(v)) return origin(v, o)
  if (!plainObj(v)) return v
  if (seen.has(v)) return seen.get(v)
  const copy = Array.isArray(v) ? [] : {}
  seen.set(v, copy)
  for (const k of Object.keys(v)) copy[k] = label(v[k], o, seen)
  return copy
}

/** Teach a runtime to label values and to note (or repeat) which way each condition went. */
export function addLabels({ rt, ours, mine, special, timeOf }, { sites, marks, force }) {
  const base = { ...rt }, dates = new WeakMap(), fed = new WeakMap(), thrown = new WeakSet(), choices = new Map()
  let cur = null, counting = null
  const mark = m => m === undefined ? cur : marks[m]
  const loose = x => isPrim(x)
  const known = x => x instanceof N || plainObj(x) && deep(x) !== x || ArrayBuffer.isView(x)
  const decide = (key, at, val) => {
    let c = choices.get(key); if (!c) choices.set(key, c = { at, seq: [] })
    const f = force?.get(key)
    if (f && c.seq.length < f.length) val = f[c.seq.length]
    if (c.seq.length < 1e5) c.seq.push(val) // enough to find the first that went another way
    return val
  }
  const dated = (x, hint) => x instanceof Date && dates.has(x) && !timeOf(x) ? origin(hint === 'number' ? +x : String(x), dates.get(x)) : x

  function inside(r, o, seen = new Set()) {
    if (seen.has(r)) return
    seen.add(r)
    for (const k of Object.keys(r)) { if (loose(r[k])) r[k] = origin(r[k], o); else if (plainObj(r[k])) inside(r[k], o, seen) }
  }
  function called(r, f, self, a, at) {
    if (typeof f !== 'function' || ours(f) || PASS.has(f)) return r
    if (NAMES.has(f) && Array.isArray(r)) return r.map(x => typeof x === 'string' ? origin(x, { kind: 'name', at }) : x)
    if (f === Object.entries) { for (const e of r) if (loose(e[0])) e[0] = origin(e[0], { kind: 'name', at }); return r }
    const all = [self, ...a], date = all.find(x => x instanceof Date && dates.has(x))
    // new URL(text).searchParams.get("max"): made from something in the code, so lost there rather than from outside.
    const note = loose(r) && calledNote(f, r, at); if (note) return origin(r, note)
    if (loose(r) && self instanceof Error && !thrown.has(self) && f === Error.prototype.toString) return origin(r, engineNote(at))
    if (f === Error || Object.getPrototypeOf(f) === Error) thrown.add(r)
    const keys = isObj(r) && stepNote(f, at); if (keys) { fed.set(r, keys); return r }
    const set = plainObj(r) && filled(f, at); if (set) { inside(r, set); return r }
    if (isObj(self) && fed.get(self)?.say && plainObj(r)) { inside(r, fed.get(self)); return r }
    if (fed.has(Object(self)) && loose(r)) return origin(r, { kind: 'lost', at })
    if (loose(r)) {
      const nth = all.filter(known); if (nth.length && nth.every(x => x.o?.nth)) return origin(r, nth[0].o)
      if (f === Math.random || f.name === 'randomUUID') return origin(r, { kind: 'random', at })
      if (f === Date.now || f === Date || f.name === 'now' && isNative(f)) return origin(r, { kind: 'date', now: true, at })
      if (date) return origin(r, dates.get(date))
      if (f === AP.push || f === AP.unshift) return origin(r, { kind: 'count', at, onto: true })
      // A library that calls something not followed is not "outside": it may have made that itself, out of what it was given.
      if (!isNative(f) && !a.some(ArrayBuffer.isView)) return special.has(f) ? r : origin(r, { kind: at?.doc ? 'lost' : 'outside', at })
      if (typeof r === 'boolean' && (Array.isArray(self) || all.some(known) || self instanceof Set || self instanceof Map)) return origin(r, { kind: 'comparison', at })
      return all.some(known) || Array.isArray(self) ? origin(r, { kind: 'lost', at }) : r
    }
    // A fresh result such as JSON.parse(...): label what is inside it.
    if (plainObj(r) && (!special.has(f) || f === RegExp.prototype.exec || f === JSON.parse || f.name === 'structuredClone') && isNative(f) && all.some(known)) {
      inside(r, { kind: 'lost', at })
    }
    // "...".matchAll(re) and the like hand their results over one at a time.
    if (isObj(r) && / Iterator\]$/.test(Object.prototype.toString.call(r)) && !special.has(f) && isNative(f) && all.some(known)) fed.set(r, at)
    return r
  }
  function* handed(x, o) { for (const e of x) { if (loose(e)) yield origin(e, o); else { if (plainObj(e)) inside(e, o); yield e } } }
  function* marked(x, at) {
    const tag = Object.prototype.toString.call(x), set = tag.includes('Set'), o = { kind: 'lost', at, via: set ? 'set' : 'map' }
    for (const e of base.it(x)) {
      if (loose(e)) yield origin(e, o)
      else if (!set && Array.isArray(e) && loose(e[0])) yield [origin(e[0], o), ...e.slice(1)]
      else yield e
    }
  }
  function hostGetter(o, k) {
    if (BUILTIN.some(C => o instanceof C) || ArrayBuffer.isView(o)) return false
    for (let p = o; p; p = Object.getPrototypeOf(p)) { const d = Object.getOwnPropertyDescriptor(p, k); if (d) return !!d.get && isNative(d.get) }
    return false
  }
  /** Its text as JSON: the names in it were put there by that call. */
  const named = (r, at) => { if (r instanceof N) for (const p of flat(r)) if (p.t === 'k') p.json = at; return r }
  const during = (at, go) => { const old = cur; cur = at; try { return go() } finally { cur = old } }

  const lostAt = at => at.say ? at : { kind: 'lost', at }
  Object.assign(rt, {
    type: (x, m) => { const r = base.type(x); return m === undefined ? r : origin(r, typeNote(r, marks[m])) },
    t(x, m) { const v = !!u(x); return m === undefined ? v : decide('m' + m, marks[m], v) },
    not: (x, m) => origin(!u(x), { kind: 'comparison', at: marks[m] }),
    fixed: (v, m, c, was) => origin(v, c === undefined ? { kind: 'fixed', at: marks[m] } : { kind: 'branch', at: marks[c], was }),
    name: (v, m) => v instanceof N ? v : origin(v, { kind: 'name', at: marks[m] }),
    B(o, a, b, m, s) {
      if (m === undefined) { const h = o === '+' ? 'string' : 'number', r = base.B(o, dated(a, h), dated(b, h)); if (s !== undefined && r instanceof N && r.t === 'op') r.made ??= marks[s]; return r }
      return origin(decide('m' + m, marks[m], base.B(o, a, b)), { kind: 'comparison', at: marks[m] })
    },
    opset: (r, o, x, s, m) => rt.set(r.o, r.k, rt.B(o, r.v, x, undefined, m), s),
    inc(x, d, m) { const r = base.inc(x, d); if (r instanceof N) r.steps = m === undefined ? counting : marks[m]; return r },
    once(x, d, m) { const r = base.once(x, d); if (r instanceof N) r.steps = marks[m]; return r },
    upd(o, k, d, prefix, s, m) { const old = counting; counting = marks[m]; try { return base.upd(o, k, d, prefix, s) } finally { counting = old } },
    U: (o, a) => base.U(o, dated(a, 'number')),
    T: (ids, xs) => base.T(ids, xs.map(x => dated(x, 'string'))),
    get(o, k, m) {
      const r = base.get(o, k), v = u(o), name = u(k)
      if (fed.has(Object(v)) && isObj(r) && !Array.isArray(r)) fed.set(r, true)
      if (m !== undefined && name === 'index' && r instanceof N && r.t === 'origin') { const o = readNote(v, name, r.v, marks[m]); if (o) r.o = o }
      if (m === undefined || !loose(r) || v == null) return r
      const at = marks[m]
      if (name === 'length' && (typeof v === 'string' || Array.isArray(v) || ArrayBuffer.isView(v))) return origin(r, { kind: 'count', at, letters: typeof v === 'string' })
      if (name === 'size' && (v instanceof Map || v instanceof Set)) return origin(r, { kind: 'count', at })
      const note = readNote(v, name, r, at); if (note) return origin(r, note)
      const byte = typeof r === 'number' && byteNote(v, name, at); if (byte) return origin(r, byte)
      if (/^(message|name)$/.test(name) && v instanceof Error && !thrown.has(v)) return origin(r, engineNote(at))
      if (v === Math) return origin(r, { kind: 'fixed', at })
      if (fed.has(Object(v))) return origin(r, { kind: 'lost', at })
      return (typeof v === 'object' || typeof v === 'function') && hostGetter(v, name) ? origin(r, { kind: 'outside', at }) : r
    },
    it: (x, m) => isObj(x) && (fed.get(x)?.start ?? fed.get(x)?.say) !== undefined ? handed(x, lostAt(fed.get(x))) : /^\[object (Set|Map)( Iterator)?\]$/.test(Object.prototype.toString.call(x)) ? marked(x, mark(m)) : base.it(x),
    // A text handed to eval: what is written in it is not in the source as code.
    did: (h, r) => called(base.did(h, r), eval, undefined, [h.text], sites[h.s]),
    lost: (v, s) => origin(v, { kind: 'lost', at: sites[s] }),
    X: (l, xs) => base.X(l, xs.map(x => dated(x, 'string'))),
    call: (f, a, s) => during(sites[s], () => called(base.call(f, a, s), f, undefined, a, sites[s])),
    callm(o, k, a, s, given) {
      return during(sites[s], () => {
        const v = u(o), f = given ?? v?.[u(k)]
        // A filter decides too: note what it answered for each item.
        if ((f === AP.filter || f === AP.some || f === AP.every || f === AP.find) && typeof a[0] === 'function') { const g = a[0]; a = [function (...x) { return decide('s' + s, sites[s], !!u(rt.sup(g, this, x))) }, ...a.slice(1)]; mine.set(a[0], true) }
        // Which item is this? map((x, i) => ...) counts them, and that number is written nowhere.
        const g = f === Array.from ? a[1] : PLACES.has(f) ? a[0] : null
        if (typeof g === 'function' && !isNative(g)) { const own = function (...x) { if (typeof x[1] === 'number') x[1] = origin(x[1], { kind: 'count', nth: u(k), at: sites[s] }); return rt.sup(g, this, x) }; mine.set(own, true); a = f === Array.from ? [a[0], own, ...a.slice(2)] : [own, ...a.slice(1)] }
        const r = base.callm(o, k, a, s, given)
        if (r instanceof N && r.t === 'op' && (f === Math.max || f === Math.min)) { r.at = sites[s]; return r }
        if (f === JSON.stringify && r instanceof N) return named(r, sites[s])
        return called(r, f, o, a, sites[s])
      })
    },
    // A class of the program's own that extends Date.
    built(x, a) { const r = base.built(x, a), n = r instanceof Date && timeOf(r); if (n) { if (n.now) { n.t = 'origin'; n.o ??= { kind: 'date', now: true, at: cur } } else n.at ??= cur; if (cur) dates.set(r, n.o || { kind: 'date', at: cur }) } return r },
    new(C, a, s, m) {
      const x = during(mark(m), () => base.new(C, a, s))
      if (x instanceof Error) thrown.add(x)
      if (C === Date) {
        const n = timeOf(x), o = n?.o?.kind === 'date' ? n.o : a[0] instanceof Date && dates.get(a[0]) || { kind: 'date', now: !a.length, at: mark(m) }
        if (n?.now) { n.t = 'origin'; n.o ??= o } else if (n) n.at ??= o.at
        dates.set(x, o)
      }
      else if (isObj(x) && !ours(C) && !plainObj(x) && !BUILTIN.some(B => x instanceof B) && a.some(known)) fed.set(x, true)
      return x
    },
  })
  return { dates, choices }
}

/** Would the runtime have carried this value at all without labels? */
export function onlyLabels(n) {
  const seen = new Set(), stack = [n]
  while (stack.length) { const x = stack.pop(); if (seen.has(x)) continue; seen.add(x); if (x.t === 'lit') return false; stack.push(...kids(x)) }
  return true
}
const kids = n => n.args || n.parts || [n.num, n.str, n.src].filter(Boolean)
function find(root, want) {
  const seen = new Set(), stack = [root], out = []
  while (stack.length) { const x = stack.pop(); if (seen.has(x)) continue; seen.add(x); if (want(x)) out.push(x); stack.push(...[...kids(x)].reverse()) }
  return out
}

// ---- words ----
/** Code short enough to sit inside a sentence. */
export function snippet(text) {
  let s = text.replace(/\s+(?=\??\.[a-zA-Z_$])/g, '').replace(/\s+/g, ' ')
  if (s.length > 34) {
    let out = '', depth = 0, q = ''
    for (let i = 0; i < s.length; i++) {
      const c = s[i]
      if (q) { if (c === '\\') { if (!depth) out += c + (s[i + 1] ?? ''); i++; continue } if (c === q) q = '' } else if (/["'`]/.test(c)) q = c
      else if (c === '(' && !depth++) { out += s[i + 1] === ')' ? '(' : '(…'; continue }
      else if (c === ')' && depth && !--depth) { out += ')'; continue }
      if (!depth) out += c
    }
    s = out.length > 60 ? out.slice(0, 59) + '…' : out
  }
  return '`' + s.replace(/`/g, "'") + '`'
}
/** `at.doc` is the text it is in, when that is not the program itself but a library it uses. */
export function place(source, at) {
  source = at.doc ?? source
  const { file, from } = fileAt(source, at.start)
  return { ...(file !== undefined && { file, from, ...(at.doc && { library: true }) }), line: source.slice(from, at.start).split('\n').length, start: at.start, end: at.end, text: source.slice(at.start, at.end) }
}
const and = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]
export const nameLit = (source, l) => `${l.label ? snippet(l.label) : snippet(l.raw)} (${onLine(place(source, l))})`

function sayOrigin(source, o, direct) {
  const w = o.at && place(source, o.at), code = w && snippet(w.text), on = w ? ` (${onLine(w)})` : ''
  const is = direct ? 'This is' : 'This is worked out from'
  let reason
  if (o.far) return { kind: 'lost', reason: `${is} so many steps, each using the last one again, that Backwrite can't follow them back to a number in your code.`.replace('This is so', 'This took so') }
  if (!w) return o.kind === 'code' ? { kind: 'code', reason: 'This is the text of a function that is not in your code.' } : null
  if (o.say) { const reason = o.say(code, on, is, ([a, b]) => snippet((o.at.doc ?? source).slice(a, b))); return { kind: o.kind, reason, where: w } }
  switch (o.kind) {
    case 'code': reason = o.own ? `This is the text of a function in your code (${onLine(w)}). Change it there; here Backwrite only changes numbers and text inside it.` : `This is the text of a function that is not in your code, asked for by ${code}${on}.`; break
    case 'count': {
      const of = o.at.of ? snippet((o.at.doc ?? source).slice(...o.at.of).replace(o.onto ? /\s*\??\.\s*(push|unshift)$/ : /$^/, '')) : null
      reason = o.nth ? `${is} the place of an item in the list, counted by \`${o.nth}\`${on}. That number is not written in your code.`
        : o.when !== undefined ? `${is} a count of how often ${code}${on} is ${o.when}.`
        : o.steps ? `${is} a count, kept by ${code}${on}. It changes when that runs more or fewer times.`
        : !of ? `${is} a count, given back by ${code}${on}. It changes when there are more or fewer of them.`
        : o.letters ? `${is} the number of letters in ${of}${on}. To change it, change that text.`
        : `${is} a count of ${of}${on}. It changes when there are more or fewer of them.`
      break
    }
    case 'comparison': reason = `${is} the yes/no answer to ${code}${on}, so what can change is what goes into it.`; break
    case 'branch': reason = `This shows because ${code}${on} was ${o.was ? 'true' : 'false'}. Change what goes into that check instead.`; break
    case 'fixed': reason = /^(true|false)$/.test(w.text) ? `${is} the word ${code}${on}. Backwrite changes numbers and text, not true or false.` : `${is} ${code}${on}, which is always the same.`; break
    case 'date': reason = o.moved ? `This date starts as the current date and time, ${code}${on}, and the code then changes it. Backwrite can't work backwards through that.` : o.now ? `This comes from the current date and time, ${code}${on}, not from a number in your code.` : direct ? `This is a whole date, ${code}${on}. Backwrite can change it once it is shown as text, such as with toDateString().` : `This comes from a date, ${code}${on}, and Backwrite can't find what in your code set it.`; break
    case 'random': reason = `This comes from a random number, ${code}${on}, so it is not written in your code.`; break
    case 'name': reason = `This is a name inside an object, read by ${code}${on}. Backwrite can't tell where that name was written.`; break
    case 'outside': reason = `This comes from ${code}${on}, which gets it from outside your code.`; break
    case 'lost': reason = o.via ? `This comes out of ${code}${on}, which is a ${o.via === 'set' ? 'Set' : 'Map'}. Backwrite can't work backwards through ${o.via === 'set' ? 'a Set' : 'the keys of a Map'}.` : `This comes out of ${code}${on}. Backwrite can't work backwards through that.`; break
  }
  return { kind: o.kind, reason, where: w }
}

/** Of a value that keeps changing: does chance or the clock have a hand in it? Then that is the reason. */
export function restless(source, node) {
  const o = node instanceof N && find(node, x => x.t === 'origin' && (x.o.kind === 'random' || x.o.kind === 'date' && x.o.now))[0]?.o, r = o && sayOrigin(source, o)
  return r ? { ...r, reason: `${r.reason} And it keeps changing on its own.` } : null
}

// ---- working out the reason ----
/**
 * Why can't `node` (from a labelled run) become `value`? Returns null when we don't know.
 * `goal` is { num, target, accept } when a shape was dragged; `only` limits it to one number.
 */
export function why(source, node, value, more) {
  const r = because(source, node, value, more), v = more.raw ?? node?.v
  // "true" to "Zebra": whatever the cause, no edit could have done that.
  if (!r || value === undefined || more.goal || !/^(comparison|branch|fixed)$/.test(r.kind) || !/^(true|false)$/.test(String(v).trim()) || /^(true|false)$/.test(String(value).trim())) return r
  const w = r.where && snippet(r.where.text), on = r.where && onLine(r.where)
  return { ...r, reason: r.kind === 'comparison' ? `This is the yes/no answer to ${w} (${on}), so it can only say true or false, not “${around(String(value).trim(), String(v))}”.` : `This is a yes/no answer, so it can only say true or false. ${r.reason}` }
}
function because(source, node, value, { lits, locked, goal, only, dates, raw, fake }) {
  const fn = typeof raw === 'function' && written(raw)
  if (fn && source.slice(fn.start, fn.end) === fn.home.source.slice(fn.start, fn.end)) return sayOrigin(source, { kind: 'code', at: fn, own: true })
  if (!(node instanceof N)) return raw instanceof Date && dates.has(raw) ? sayOrigin(source, dates.get(raw), true) : null
  const now = clocked(node) && find(node, x => x.o?.now)[0]
  if (now) return sayOrigin(source, { ...now.o, moved: now.moved })
  const day = value !== undefined && !goal && dateWhy(node, typeof node.v === 'number' ? typeof value === 'number' ? value : human(value) : String(value))
  if (day) { const w = place(source, day.at); return { kind: 'date', reason: `This comes from a date, ${snippet(w.text)} (${onLine(w)}). ${day.reason}`, where: w, ...(day.reads !== undefined && { reads: day.reads }) } }
  // Every piece of the text that was changed comes from the clock, such as months[now.getMonth()] + now.getFullYear().
  const clock = value === undefined || goal ? [] : touched(node, String(value)).map(p => find(p, x => x.o?.now)[0] || !(typeof p.v === 'string' && (!/\p{L}/u.test(p.v) || String(value).includes(p.v))) && null).filter(x => x !== false)
  if (clock.length && clock.every(Boolean)) return sayOrigin(source, { ...clock[0].o, moved: clock[0].moved })
  let parts = [node], wanted = [value]
  if (typeof node.v === 'string' && value !== undefined && !goal) {
    const text = String(value), d = diff(node.v, text), all = flat(node)
    let at = 0
    parts = []; wanted = []
    for (const p of all) { const a = at, b = at += p.v.length; if (a <= d.s && b >= d.e) { parts.push(p); wanted.push(text.slice(a, text.length - (node.v.length - b))) } }
    at = 0
    const hit = parts.length ? [] : all.filter(p => { const a = at, b = at += p.v.length; return b > d.s && a < d.e })
    if (mixed(hit)) return { kind: 'several', reason: 'Every part of this is worked out from many of the same values at once, as in a checksum, so one part can\'t change on its own.' }
    const from = picked(hit, lits)
    if (from) return { kind: 'several', reason: `These letters are picked out of ${nameLit(source, from)} one at a time, at places that the code works out. Backwrite can't tell what would pick other ones.` }
    if (!parts.length && all.length > 1) return { kind: 'several', reason: `That changes more than one part of this at once${both(source, all, d, lits)}. Try changing one part at a time.` }
  } else if (typeof node.v === 'string' && !goal) parts = flat(node)

  const key = value !== undefined && !goal && jsonName(source, node, String(value)); if (key) return key
  for (const p of parts) {
    if (allLits(p).size) { const r = value !== undefined && !goal && leftOver(p) || fake && sayMissing(source, p, lits); if (r) return r; continue }
    const o = find(p, x => x.t === 'origin')[0]
    if (o) { const top = p.t === 'fmt' ? p.num : p; const r = sayOrigin(source, o.o, top === o); if (r) return r }
  }
  if (value === undefined && !goal) return null
  for (const [i, p] of parts.entries()) {
    if (goal || !(typeof p.v === 'number' || p.t === 'fmt') || typeof wanted[i] === 'number' || !Number.isNaN(human(wanted[i])) || p.t === 'fmt' && readBack(p.f, String(wanted[i]))) continue
    const from = [...allLits(p)].map(i => lits[i])
    const one = from.length === 1 ? from[0] : null
    return { kind: 'number', reason: `This is a number${one ? `, from ${nameLit(source, one)}` : ''}, ${/\d/.test(wanted[i]) ? `and Backwrite can't read “${around(wanted[i], p.v)}” as ${typeof (p.num ?? p).v === 'bigint' ? 'a whole one' : 'one'}` : 'so it needs a number'}.`, ...(one ? { where: place(source, one) } : {}) }
  }
  if (parts.length === 1 && value !== undefined && !goal && typeof node.v === 'string' && typeof wanted[0] === 'string') {
    const s = spelled(parts[0], wanted[0]), at = s === null ? -1 : wholeAt(node, parts[0])
    if (at >= 0) return { kind: 'format', reason: `With that number the code writes “${around(s, wanted[0])}” here, so type that instead.`, reads: node.v.slice(0, at) + s + node.v.slice(at + parts[0].v.length) }
  }
  const tight = !goal && tooBig(source, parts, wanted); if (tight) return tight
  const goals = goal ? [goal] : parts.map((p, i) => {
    const num = p.t === 'fmt' ? p.num : typeof p.v === 'number' ? p : null
    if (!num || typeof num.v === 'bigint') return null
    const r = p.t === 'fmt' && readBack(p.f, String(wanted[i])), t = r ? r.v : typeof wanted[i] === 'number' ? wanted[i] : typedNumber(wanted[i])
    if (p.t === 'fmt') return r ? { num, target: t, accept: x => p.f(x) === r.shown } : null
    return { num, target: t, accept: x => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)) }
  }).filter(Boolean)
  const shown = !goals.length && parts.findIndex(p => p.t === 'fmt' && typeof p.num.v !== 'bigint')
  if (shown !== false && shown >= 0 && /^\D*[\d.]+(?:\s*[,;]\s*|\s+)\d/.test(wanted[shown]) && String(wanted[shown]).startsWith(parts[shown].v)) return { kind: 'format', reason: `“${wanted[shown]}” is more than one number. Backwrite can change the “${parts[shown].v}” that is here, but not put another one beside it.` }
  if (shown !== false && shown >= 0) return { kind: 'format', reason: `This is a number that the code shows as “${parts[shown].v}”. Shown that way, Backwrite found no number that reads “${wanted[shown]}”.` }
  const limit = inTheWay(source, goals, { lits, locked, only }); if (limit || goal) return limit
  // Nothing else is known, but if part of it was a count or got lost, say that much.
  for (const p of parts) { const r = allLits(p).size && sayMissing(source, p, lits, true); if (r) return { ...r, unsure: true } }
  return null
}

/** Where a piece stands in the text. */
function wholeAt(node, part) { let at = 0; for (const p of flat(node)) { if (p === part) return at; at += p.v.length } return -1 }

/** The changed text is a name in what JSON.stringify wrote. */
function jsonName(source, node, text) {
  if (typeof node.v !== 'string') return null
  const d = diff(node.v, text); let at = 0
  for (const p of flat(node)) {
    const from = at; at += p.v.length; if (!p.json) continue
    for (const m of p.v.matchAll(/"((?:[^"\\]|\\.)*)"\s*:/g)) { const s = from + m.index + 1; if (d.s >= s && d.e <= s + m[1].length) { const w = place(source, p.json); return { kind: 'name', where: w, reason: `This is the name of a property, written here by ${snippet(w.text)} (${onLine(w)}). Backwrite changes values in such text, not names.` } } }
  }
  return null
}

/** -1.6e-15 where the sum should have been 0. */
function leftOver(p) {
  const n = p.t === 'fmt' ? p.num : p; if (typeof n.v !== 'number' || !n.v || Math.abs(n.v) > 1e-12) return null
  return rest(n) ? { kind: 'none', sure: true, reason: 'This is as good as 0. Its digits are only what rounding left over.' } : null
}

/** A number kept in a few bytes: past a limit it turns into another one. */
function tooBig(source, parts, wanted) {
  for (const [i, p] of parts.entries()) {
    const n = p.t === 'fmt' && p.plain ? p.num : p; if (!n.fits) continue
    const to = typeof n.v === 'bigint' ? typedBig(wanted[i]) : typeof wanted[i] === 'number' ? wanted[i] : typedNumber(wanted[i]), [lo, hi] = n.fits
    if (to !== null && (to < lo || to > hi)) return { kind: 'limit', sure: true, reason: `This is kept as ${/^[IU8]/.test(n.kind) && !/^Uint/.test(n.kind) ? 'an' : 'a'} ${n.kind}, which only holds whole numbers from ${lo} to ${hi}.` }
  }
  return null
}

/** The two ends of a change, named when each comes from one place in the code. */
function both(source, all, d, lits) {
  let at = 0
  const hit = all.filter(p => { const a = at, b = at += p.v.length; return b > d.s && a < d.e }).filter(p => allLits(p).size)
  // A number that says how to work something out, such as the 10 of `n *= 10`, is not what this shows.
  const inner = l => !l.label || l.grows || l.works || l.tally || l.exponent || l.soft || l.never
  const [a, b] = [hit[0], hit[hit.length - 1]].map(p => { const ids = p ? [...allLits(p)] : []; return ids.length === 1 && !inner(lits[ids[0]]) ? lits[ids[0]] : null })
  return a && b && a !== b ? `: ${nameLit(source, a)} and ${nameLit(source, b)}` : ''
}

/** A count whose 1 is written down (see tally.js). */
function mark(x, top) {
  const t = (x.tally ? x : x.args.find(a => a.tally)).tally, direct = x === top || top.args?.includes(x) && tallied(top, true)
  return { kind: 'count', at: t, direct, first: t.first, plus: t.sort === 'plus', ...(t.is !== undefined ? { when: t.is } : { steps: t.sort !== 'given' }) }
}

/** Numbers in the code do feed this, but the part that matters was lost on the way (see faking.js): say which part. */
const LOST = ['lost', 'outside', 'random', 'date', 'name', 'count', 'comparison']
function sayMissing(source, p, lits, unsure) {
  const rank = o => LOST.indexOf(o.kind) + (o.first ? 0.5 : o.plus ? 0.7 : 0), top = p.t === 'fmt' ? p.num : p
  const from = find(p, x => x.t === 'origin' && LOST.includes(x.o.kind) || x.steps || tallied(x, true)).map(x => x.steps ? { kind: 'count', steps: true, at: x.steps, direct: x === top } : x.o || mark(x, top))
  const o = from.sort((a, b) => rank(a) - rank(b))[0], r = o && sayOrigin(source, o, o.direct)
  // A count is seldom all there is to it: an average is a sum as well. Don't send people off to change how many there are.
  if (r && o.kind === 'count' && !o.direct && leaves(p).some(l => l.t !== 'lit' || l.v !== 0 && !l.tally && !/^(loop|seed|formula)$/.test(lits[l.id].role) && !(lits[l.id].begins && Math.abs(Number(l.v)) <= 1 && !/^(data|setting|arg)$/.test(lits[l.id].role)))) r.reason = r.reason.replace(/\.( It changes when .*| That number is not .*)?$/, '') + ', and from numbers in your code as well. Backwrite can\'t tell which one you would change.'
  if (r && /^This comes/.test(r.reason)) r.reason = r.reason.replace('This', 'Part of this') + (unsure ? '' : ' Changing the numbers around it would only fake the answer.')
  return r
}

/** A maximum or minimum is to blame only if the edit would work without it, so try exactly that. */
function inTheWay(source, goals, { lits, locked, only }) {
  const until = Date.now() + 400
  const can = g => leaves(g.num).some(l => Date.now() < until && (only === undefined || l.id === only) && !(l.t === 'lit' && locked?.(lits[l.id])) && solveLeaf(g.num, l, g.target, g.accept) !== null)
  for (const g of goals) for (const m of find(g.num, x => x.t === 'op' && x.at && (x.op === 'max' || x.op === 'min')).slice(0, 40)) {
    const w = place(source, m.at), code = `${snippet(w.text)} (${onLine(w)})`, args = m.args
    let free = false
    m.t = 'k'; m.args = undefined
    try { free = can(g) } finally { m.t = 'op'; m.args = args }
    if (free) return { kind: 'limit', where: w, reason: `This depends on ${code}, which moves along with it, and Backwrite found no single number that gets it there.` }
    // The one that isn't showing sets the limit, so first try freeing the one that is.
    const order = args.length < 2 ? [] : args.map((_, i) => i).sort((a, b) => (args[b].v === m.v) - (args[a].v === m.v))
    for (const i of order) {
      if (Date.now() > until) break
      m.args = [args[i]]
      try { free = can(g) } finally { m.args = args }
      if (!free) continue
      const cap = OPS[m.op](...args.filter((_, j) => j !== i).map(a => a.v))
      return { kind: 'limit', where: w, reason: `${code} stops this from getting there: it never goes ${m.op === 'min' ? 'above' : 'below'} ${Number(cap.toPrecision(6))}.` }
    }
  }
  return null
}

/** Did a condition go the other way? Blame it only if holding it still would have made the edit work. `key` is the output, to say what it reads instead. */
export function flipped(source, change, before, after, again, works, key, asked) {
  const cands = []
  for (const [k, c] of before.choices) {
    const b = after.choices.get(k)?.seq || [], i = c.seq.findIndex((x, i) => i < b.length && x !== b[i])
    if (i >= 0) cands.push({ k, at: c.at, was: c.seq[i], seq: c.seq })
  }
  cands.sort((a, b) => (a.at.end - a.at.start) - (b.at.end - b.at.start))
  for (const c of cands.slice(0, 6)) {
    if (!works(again(new Map([[c.k, c.seq]])))) continue
    const w = place(source, c.at)
    const now = key === undefined ? undefined : after.error ? 'and the program stops' : after.find(key) ? `and this reads “${around(u(after.find(key).value), asked)}”` : 'and this is no longer shown'
    const to = !now ? '' : ` to ${change.kind === 'number' ? change.text : `“${around(change.to, change.from)}”`}`
    return { kind: 'branch', where: w, reason: `Changing ${nameLit(source, change.lit)}${to} turns ${snippet(w.text)} (${onLine(w)}) ${c.was ? 'false' : 'true'}. Then different code runs, ${now ?? 'so it would end up somewhere else'}.` }
  }
  return null
}

export function lockedReason(source, found) {
  const list = [...new Map(found.map(l => [l.id, l])).values()].sort((a, b) => a.start - b.start)
  return { kind: 'locked', where: place(source, list[0]), reason: `Everything that could change this is locked: ${and(list.slice(0, 3).map(l => nameLit(source, l)))}${list.length > 3 ? ` and ${list.length - 3} more` : ''}.` }
}
