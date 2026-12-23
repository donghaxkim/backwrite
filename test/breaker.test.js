// Programs that once behaved differently when traced, edits that did not show what was asked, and edits that took too long.
import test from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'

function plain(src) {
  const out = []; let error = null
  try { new Function('console', src)({ ...console, log: (...a) => out.push(...a) }) } catch (e) { error = e }
  return { out, error }
}
/** Traced and plain must show the same, and Backwrite's own check must agree. */
function same(src) {
  const shown = [], p = run(src, { console: { log: (...a) => shown.push(...a) } }), q = plain(src)
  assert.equal(p.error ? String(p.error.message) : null, q.error ? String(q.error.message) : null)
  assert.deepEqual(shown, q.out)
  assert.equal(p.mismatch(), null)
  return p
}
const at = (p, from) => p.logged.find(o => String(o.value) === from).key
function edits(src, from, to) {
  const p = same(src), r = p.edit(at(p, from), to)
  assert.ok(r.ok, r.reason)
  assert.ok(plain(r.source).out.map(String).includes(to), r.source)
  return r.source
}
function refuses(src, from, to) { const p = same(src), r = p.edit(at(p, from), to); assert.equal(r.ok, false); return r }

test('without "use strict", writing to something frozen is ignored', () => {
  same('const o = Object.freeze({ a: 1 }); o.a = 2; o.b = 3; o.a++; o.a += 4; console.log(o.a, Object.keys(o))')
  same('const c = { get size() { return 3 } }; c.size = 9; console.log(c.size)')
  same('let s = "abc"; s.length = 1; s[0] = "z"; console.log(s)')
})
test('strict code still fails there, and so does a class', () => {
  same('"use strict"; const o = Object.freeze({ a: 1 }); try { o.a = 2 } catch (e) { console.log(e.message) }')
  same('const o = Object.freeze({ a: 1 }); class Q { static t() { try { o.a++ } catch (e) { return e.message } } } console.log(Q.t()); (function () { "use strict"; try { o.a = 1 } catch (e) { console.log(e.name) } })(); o.a = 7; console.log(o.a)')
  same('try { Object.assign(Object.freeze({ k: 1 }), { k: 3 }) } catch (e) { console.log(e.message) }')
})
test('classes that extend Map and Set', () => {
  const src = 'class Tally extends Map { get(k) { return super.get(k) ?? 0 } inc(k) { this.set(k, this.get(k) + 1); return this } }\nconst c = new Tally([["a", 5], ["b", 1]]); c.inc("a").inc("z"); console.log(c.get("a"), c.size, [...c.keys()].join())'
  assert.match(edits(src, '6', '9'), /\["a", 8\]/)
  assert.match(edits(src, 'a,b,z', 'a,bee,z'), /\["bee", 1\]/)
  same('class D extends Map { constructor(d, it) { super(it); this.d = d } get(k) { if (!this.has(k)) this.set(k, this.d()); return super.get(k) } } const m = new D(() => [], [["x", [1]]]); m.get("x").push(2); console.log(JSON.stringify([...m]))')
  same('class S extends Set { plus(o) { return new S([...this, ...o]) } } const s = new S([1, 2]).plus(new S([2, 3])); console.log(s.size, s.has(3), [...s].join("|"))')
})
test('classes that extend Array and lists of numbers', () => {
  same('class Stack extends Array { peek() { return this[this.length - 1] } } const s = Stack.from([1, 2, 3]); console.log(s instanceof Stack, s.peek(), s.map(x => x * 2) instanceof Stack, new Stack(3).length, Stack.of(7).peek())')
  same('class L extends Array { constructor(n, v) { super(n); this.fill(v) } static get [Symbol.species]() { return Array } } console.log(new L(3, 7).length, new L(3, 7).join("-"))')
  same('class V extends Float64Array { len() { return Math.hypot(...this) } } console.log(new V([3, 4]).len(), new V(2).length)')
})
test('mixins and parents of the program keep their own arguments', () => {
  assert.match(edits('const Fly = B => class extends B { fly() { return this.n + " flies" } }; class An { constructor(n) { this.n = n } } class Bird extends Fly(An) {}\nconsole.log(new Bird("Tit").fly())', 'Tit flies', 'Owl flies'), /Bird\("Owl"\)/)
})
test('toString and valueOf give the language itself plain answers', () => {
  same('class M { constructor(n) { this.n = n } valueOf() { return this.n } toString() { return `${this.n} kg` } } const a = new M(12), b = new M(3); console.log(Math.max(a, b), [b, a].sort() + "", { [a]: 1 }["12 kg"], "x".padEnd(new M(4)) + "|", isNaN(a), parseFloat(a))')
  same('const g = {}; class P { constructor(x) { this.x = x } toString() { return "p" + this.x } get [Symbol.toStringTag]() { return "Pt" } } g[new P(1)] = "wall"; console.log(g.p1, g[new P(1)], Object.prototype.toString.call(new P(2)))')
  same('const m = { [Symbol.toPrimitive]: h => h === "number" ? 42 : "s" }; console.log(+m, `${m}`, Math.max(m, 1), "abc".at(m - 41))')
  assert.match(edits('class M { constructor(n) { this.n = n } toString() { return this.n.toFixed(1) + " kg" } }\nconsole.log("" + new M(12.5))', '12.5 kg', '14.5 kg'), /M\(14\.5\)/)
})
test('parseInt reads what is written, not the number behind it', () => {
  same('const n = 12.7, m = 10; console.log(parseInt(String(n)), [10, 10, 10].map(parseInt), parseInt(`${m}`, 2), parseInt(0.0000005), parseInt(1e21))')
  assert.match(edits('const n = 12; console.log(parseInt(String(n)) * 2)', '24', '30'), /n = 15/)
})
test('iterator helpers get a real yes or no', t => {
  if (!globalThis.Iterator?.prototype.filter) return t.skip()
  same('function* g() { for (let i = 0; i < 6; i++) yield i } console.log(g().filter(x => x % 2).toArray(), g().some(x => x * 0), g().every(x => x + 1), g().find(x => x & 4), g().reduce((a, b) => a + b, 0))')
})
test('Object.assign copies symbols, and takes text and nothing', () => {
  same('const k = Symbol("k"), a = Object.assign({}, { [k]: 1, x: 2 }, "hi", null, [5]); console.log(a[k], a.x, a[0], a[1])')
})
test('array methods on text, arrays inside themselves, names of bound functions', () => {
  same('console.log(Array.prototype.map.call("abc", x => x + 1).join(""), [].filter.call("a1b", x => x > "a"))')
  same('const a = [1, 2]; a.push(a); console.log(String(a), a.join("-"))')
  same('const add = (a, b) => a + b; console.log(add.bind(null, 1).name, add.bind(null, 1).length)')
})
test('what is thrown can be anything', () => {
  for (const x of ['0', '"boom"', 'null', '{ a: 1 }']) { const p = run('console.log(1); throw ' + x); assert.ok(p.error); assert.equal(p.mismatch(), null) }
})
test('the console gets plain values, also inside instances', () => {
  let got; run('class P { constructor(n) { this.n = n; this.l = [n] } } const p = new P("x"); p.me = p; console.log(p)', { console: { log: x => { got = x } } })
  assert.equal(got.n, 'x'); assert.deepEqual(got.l, ['x']); assert.equal(got.me, got); assert.equal(got.constructor.name, 'P')
})
test('errors name the call that failed', () => {
  same('const o = { f: () => ({}) }; try { o.f(1).g(2) } catch (e) { console.log(e.message) } try { new o.f.x() } catch (e) { console.log(e.message) }')
})
test('a number must come out exactly, and words are not numbers', () => {
  refuses('console.log(7)', '7', '7x')
  refuses('console.log(1 / -0)', '-Infinity', '5-Infinity')
  // Only 40 could move, and no value of it gives 102334156 exactly.
  const src = 'const fib = n => n < 2 ? n : fib(n - 1) + fib(n - 2); const memo = { }; const f = n => memo[n] ??= n < 2 ? n : f(n - 1) + f(n - 2); console.log(f(40))'
  refuses(src.replace(/^.*?; /, ''), '102334155', '102334156')
})
test('text next to a number is not matched by the number', async () => {
  const src = 'const ids = [3, 1, 2]; ids.sort((a, b) => a - b); for (const id of ids) console.log(id, "x" + id)'
  const p = run(src), r = p.edit(at(p, 'x1'), 'x4')
  assert.ok(r.ok, r.reason); assert.equal(r.program.find(r.key).value, 'x4')
})
test('edits next to outputs without a trail, and of dates in pieces, do not crash', () => {
  for (const [src, from, to] of [['console.log("a".length > 3, [..."ab"].reverse().join(""), null)', 'ba', '5ba'], ['console.log(parseInt("2026-07-15".replace(/\\D+/g, ""), 10))', '20260715', '2026071']]) {
    const p = run(src), r = p.edit(at(p, from), to); if (r.ok) assert.ok(plain(r.source).out.map(String).includes(to))
  }
})
test('a try that never ends is given up quickly', () => {
  const t = Date.now()
  const src = 'let a = 2; for (let i = 0, j = 10; i < j; i++, j -= 2) a += i * j; console.log(a)', p = same(src), r = p.edit(at(p, '34'), '534')
  if (r.ok) assert.deepEqual(plain(r.source).out, [534])
  refuses('let i = 0; do { if (i === 3) { i += 2; continue } i++ } while (i < 8); while (true) { if (--i < 0) break } console.log(i)', '-1', '-4')
  assert.ok(Date.now() - t < 5000)
})
test('a try in which a step on the way fails does not crash', () => {
  const src = 'const hex = "3366ff", b = Uint8Array.from(hex.match(/../g), x => parseInt(x, 16)); console.log(`rgb(${b.join(", ")})`)', p = same(src), r = p.edit(at(p, 'rgb(51, 102, 255)'), 'rgb(51, 102, 0)')
  if (r.ok) assert.deepEqual(plain(r.source).out, ['rgb(51, 102, 0)'])
})
test('a long text built bit by bit is not copied each time', () => {
  const t = Date.now(), p = run('let s = ""; for (let i = 0; i < 15000; i++) s += "row " + i + "; "; console.log(s.length)')
  assert.equal(p.error, null); assert.ok(Date.now() - t < 1000)
})
test('recursion can go a few thousand deep', () => { same('const sum = n => n === 0 ? 0 : n + sum(n - 1); console.log(sum(1500))') })
