// Every function that the language comes with, called with every kind of value, once plain and once traced.
//
// What comes out has to read the same, and has to BE the same: the object that went in, or a new one. So do the things that
// went in, afterwards. The programs are generated, one for each function; natives.same.test.js runs a part of them.
// Usage: node test/natives.mjs [part of a name] [calls for each function]
import { run } from '../src/index.js'

export const random = seed => () => { seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }

/** The things that go in. Each call gets new ones. */
const POOL = {
  o: '{ a: 1, b: { c: 2 } }', arr: '[3, 1, 2]', holes: '[1, , 3]', objs: '[{ v: 2 }, { v: 1 }]', pairs: '[["x", 1], ["y", 2]]', words: '["b", "a"]', m: 'new Map([["k", { q: 1 }], [2, 3]])', s: 'new Set([{ q: 1 }, 1, "z"])',
  str: '"abcb"', n: '2', neg: '-1', zero: '0', num: '"2"', nul: 'null', und: 'undefined', yes: 'true', sym: 'Symbol.for("sy" + 1)', big: '3n', d: 'new Date(2026, 1, 3)', re: '/b/g', f: 'function f(x, y) { return x }', add: '(x, y) => x + y', up: 'x => ({ x })',
  inst: 'new Own(4)', ta: 'new Uint8Array([1, 2, 3])', buf: 'new ArrayBuffer(4)', wm: 'new WeakMap()', ws: 'new WeakSet()', p: 'Promise.resolve(1)', it: '[4, 5].values()', gen: '(function* () { yield 1; yield { g: 2 } })()', ice: 'Object.freeze({ a: 1 })', px: 'new Proxy({ a: 1 }, {})',
  box: 'new String("ab")', five: 'new Number(5)', e: 'new RangeError("bad " + 1)', like: '{ length: 2, 0: "p", 1: { w: 3 } }', own: '{ valueOf() { return 7 }, toString() { return "own" } }', desc: '{ value: { z: 1 }, enumerable: true, configurable: true }', descs: '{ w: { value: 5, enumerable: true } }', trap: '{ get: (t, k) => k === "a" ? 9 : t[k] }',
  K: 'Own', arg: '(function () { return arguments })(1, "two")', opts: '{ maximumFractionDigits: 1 }', loc: '"en-US"', nul0: 'Object.assign(Object.create(null), { k: 1 })',
}
const NAMES = Object.keys(POOL)
const HEAD = `
class Own { constructor(v) { this.v = v } get twice() { return this.v * 2 } same() { return this } }
const names = ${JSON.stringify(NAMES)};
const make = () => [${NAMES.map(k => POOL[k]).join(', ')}];
const tagOf = Object.prototype.toString, keysOf = Object.getOwnPropertyNames, descOf = Object.getOwnPropertyDescriptor, protoOf = Object.getPrototypeOf, dateText = Date.prototype.getTime;
function show(x, pool, depth, top) {
  if (typeof x === "string") return JSON.stringify(x);
  if (typeof x === "symbol") return x.toString();
  if (typeof x === "bigint") return x + "n";
  if (x === null || typeof x !== "object" && typeof x !== "function") return 1 / x === -Infinity ? "-0" : String(x);
  if (!top) for (let i = 0; i < pool.length; i++) if (pool[i] === x) return "<" + names[i] + ">";
  if (depth > 3) return "...";
  if (typeof x === "function") return "function " + x.name + "/" + x.length;
  const tag = tagOf.call(x), out = [];
  if (tag === "[object Map]" && x instanceof Map) x.forEach((v, k) => { out.push(show(k, pool, depth + 1) + "=>" + show(v, pool, depth + 1)) });
  if (tag === "[object Set]" && x instanceof Set) x.forEach(v => { out.push(show(v, pool, depth + 1)) });
  if (tag === "[object Date]" && x instanceof Date) out.push(String(dateText.call(x)));
  if (tag === "[object RegExp]") out.push(String(x) + x.lastIndex);
  if (tag === "[object Error]") return tag + x.name + ":" + x.message;
  if (/Iterator|Generator/.test(tag) && typeof x.next === "function") { for (let i = 0; i < 5; i++) { const r = x.next(); if (r.done || r instanceof Promise) break; out.push(show(r.value, pool, depth + 1)) } }
  else for (const k of keysOf(x).slice(0, 20)) { const d = descOf(x, k); if (d) out.push(k + (d.enumerable ? "" : "-") + (d.writable ? "" : "!") + ":" + ("value" in d ? show(d.value, pool, depth + 1) : "get")) }
  const p = protoOf(x);
  return tag + (p === null ? "null" : p === Own.prototype ? "Own" : "") + (Object.isFrozen(x) ? "frozen" : "") + "{" + out.join() + "}";
}
let said = 0;
function call(label, go, ins) {
  const pool = make(); let r;
  try { const x = go(...ins.map(i => pool[i])); if (x instanceof Promise) Promise.prototype.then.call(x, () => {}, () => {}); r = show(x, pool, 0) } catch (e) { r = "throws " + (e && e.name) }
  let left = ""; for (const i of new Set(ins)) { try { left += " " + show(pool[i], pool, 0, true) } catch (e) { left += " ?" + e.name } }
  console.log(label + "(" + ins.map(i => names[i]).join() + ") = " + r + " |" + left);
}
`
// These wait, answer something else each time, or run text as code. What a bare iterator does is seen by the ones that use it.
const LEFT_OUT = /^(Atomics|Math\.random|Date\.now|Function|SharedArrayBuffer|FinalizationRegistry|WeakRef|new Function|new Date|Date|console|Promise\.withResolvers|.*\.toLocale(Date|Time)?String|Error\.(captureStackTrace|prepareStackTrace|isError)|Intl\.(DateTimeFormat|Collator|Segmenter|DurationFormat|Locale))$/
/** [name, how to reach it, does it need a `this`] for everything there is. */
export function functions() {
  const out = [], seen = new Set(), add = (name, at, kind) => { if (!LEFT_OUT.test(name) && !seen.has(name)) { seen.add(name); out.push({ name, at, kind }) } }
  for (const C of ['Object', 'Array', 'String', 'Number', 'Boolean', 'Symbol', 'BigInt', 'Math', 'JSON', 'Reflect', 'Map', 'Set', 'WeakMap', 'WeakSet', 'Promise', 'RegExp', 'Error', 'TypeError', 'AggregateError', 'Date', 'Uint8Array', 'Float64Array', 'ArrayBuffer', 'DataView', 'Proxy', 'Iterator', 'Function']) {
    const c = globalThis[C]; if (!c) continue
    if (typeof c === 'function') { add(C, C, 'static'); add('new ' + C, C, 'new') }
    for (const [o, at, kind] of [[c, C, 'static'], ...(typeof c === 'function' && c.prototype ? [[c.prototype, C + '.prototype', 'method']] : []), ...(C === 'Uint8Array' ? [[Object.getPrototypeOf(c), 'Object.getPrototypeOf(Uint8Array)', 'static'], [Object.getPrototypeOf(c.prototype), 'Object.getPrototypeOf(Uint8Array.prototype)', 'method']] : [])])
      for (const k of Reflect.ownKeys(o)) { const d = Object.getOwnPropertyDescriptor(o, k); if (typeof d.value === 'function' && k !== 'constructor') { const key = typeof k === 'symbol' ? `[${k.description}]` : `[${JSON.stringify(k)}]`; add(`${at}.${String(typeof k === 'symbol' ? k.description : k)}`, at + key, kind) } }
  }
  for (const k of ['parseInt', 'parseFloat', 'isNaN', 'isFinite', 'encodeURIComponent', 'decodeURI', 'escape', 'structuredClone', 'btoa']) add(k, k, 'static')
  return out
}
/** Which things are sensible for a method of this kind, so that not every call ends in an error. */
const FIT = { Array: ['arr', 'holes', 'objs', 'pairs', 'words', 'like', 'arg'], String: ['str', 'num', 'box', 'n'], Map: ['m'], Set: ['s'], WeakMap: ['wm'], WeakSet: ['ws'], Date: ['d'], RegExp: ['re'], Promise: ['p'], Function: ['f', 'add', 'K'], Number: ['n', 'five', 'neg'], Symbol: ['sym'], BigInt: ['big'], Error: ['e'], Object: ['o', 'inst', 'ice', 'arr', 'px', 'own', 'f'], Iterator: ['it', 'gen'], ArrayBuffer: ['buf'], Boolean: ['yes'], Uint8Array: ['ta'] }
const FITS = Object.keys(FIT)

/** A program that calls one function `n` times. */
export function program({ name, at, kind }, n, seed = 1) {
  let h = seed; for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const r = random(h), pick = l => l[Math.floor(r() * l.length)], own = FITS.find(k => at.startsWith(k + '.prototype') || k === 'Uint8Array' && at.includes('(Uint8Array.prototype)')), lines = [], done = new Set()
  for (let i = 0; i < n * 3 && lines.length < n; i++) {
    const k = i <= NAMES.length ? 1 : Math.floor(r() * 4), args = Array.from({ length: k }, (_, j) => i <= NAMES.length && i && !j ? NAMES[i - 1] : pick(NAMES)), self = kind !== 'method' ? [] : [own && r() < 0.85 ? pick(FIT[own]) : pick(NAMES)]
    const all = [...self, ...args], how = kind === 'new' ? 'new' : pick(kind === 'method' ? ['call', 'call', 'method', 'reflect', 'apply'] : ['plain', 'plain', 'spread', 'reflect']), id = how + all; if (done.has(id)) continue
    done.add(id)
    const ps = all.map((_, j) => 'p' + j), rest = ps.slice(self.length).join(', '), me = ps[0]
    const code = how === 'new' ? `new ${at}(${rest})` : how === 'plain' ? `${at}(${rest})` : how === 'spread' ? `${at}(...[${rest}])` : how === 'reflect' ? `Reflect.apply(F, ${kind === 'method' ? me : at.replace(/\[[^[]*\]$/, '')}, [${rest}])` : how === 'apply' ? `F.apply(${me}, [${rest}])` : how === 'method' ? `${me}${at.slice(at.lastIndexOf('['))}(${rest})` : `F.call(${[me, rest].filter(Boolean).join(', ')})`
    lines.push(`call("${how}", (${ps.join(', ')}) => ${code}, [${all.map(x => NAMES.indexOf(x))}]);`)
  }
  return `${HEAD}const F = ${at};\n${lines.join('\n')}`
}
export const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
/** Where the plain and the traced program differ: [call, plain, traced]. */
export function differ(src) {
  const a = plain(src), p = run(src, { verify: false }); p.dispose(); if (p.error) return [['the program', 'ran', String(p.error.stack).slice(0, 600)]]
  const b = p.logged.map(o => String(o.value)); return a.map((x, i) => [x.split(' = ')[0], x, b[i]]).filter(([, x, y]) => x !== y)
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  process.on('unhandledRejection', () => {})
  const [, , only = '', n = 200] = process.argv; let bad = 0, calls = 0
  for (const f of functions().filter(f => f.name.includes(only))) {
    let d; try { const src = program(f, +n); calls += +n; d = differ(src) } catch (e) { d = [['program', 'ran', String(e.stack).slice(0, 300)]] }
    if (d.length) { bad++; console.log(`${f.name}: ${d.length}`); for (const [, x, y] of d.slice(0, 3)) console.log('   plain  ' + x.slice(0, 260) + '\n   traced ' + String(y).slice(0, 260)) }
  }
  console.log(`${bad} functions differ, about ${calls} calls`); process.exit(bad ? 1 : 0)
}
