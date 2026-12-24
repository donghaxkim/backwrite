// Programs that do a lot of work: exact values, bounded time and memory, and honest refusals.
import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
import { EDIT, LOAD } from '../src/budget.js'
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
const load = src => { const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); assert.deepEqual(p.logged.map(o => o.value), plain(src)); return p }
const timed = f => { const t = Date.now(), r = f(); assert.ok(Date.now() - t < 2 * EDIT, 'took ' + (Date.now() - t)); return r }

test('more than two million turns are fine', () => {
  const src = 'const rate = 0.5;\nlet n = 0;\nfor (let i = 0; i < 2500000; i++) if (i % 5 === 0) n++;\nconsole.log("found " + n);\nconsole.log("rate " + rate);'
  const p = load(src), r = p.edit(1, 'rate 0.75'); assert.ok(r.ok, r.reason); assert.deepEqual(plain(r.source), ['found 500000', 'rate 0.75'])
})
test('a limit that was asked for still holds', () => assert.match(run('for (let i = 0; i < 5000; i++) {}', { maxLoops: 1000 }).error.message, /more than 1,000 times/))
test('a loop without an end stops, also when the program catches everything', () => {
  for (const src of ['while (true) {}', 'let i = 0; while (true) { try { i++ } catch {} if (i < 0) break }', 'const f = () => { let n = 0; for (;;) n = Math.max(n, 1) }; try { f() } catch { console.log("on") }']) {
    const t = Date.now(), p = run(src, { verify: false }); assert.match(p.error.message, /^Stopped/); assert.ok(Date.now() - t < 4 * LOAD)
  }
})

test('a very long sum keeps its value and loses its trail', () => {
  const src = 'const rate = 0.07;\nlet sum = 0;\nfor (let i = 0; i < 120000; i++) sum += i * rate;\nconsole.log("sum " + sum.toFixed(2));\nconsole.log("rate " + rate * 100);\nconsole.log(sum);\nconsole.log("$" + Math.round(sum));'
  const p = load(src), v = p.logged[0].value
  for (const [i, to] of [[0, 'sum 1.00'], [2, 5], [3, '$' + '1' + p.logged[3].value.slice(1)]]) {
    const r = timed(() => p.edit(i, to)); assert.equal(r.ok, false); assert.equal(r.kind, 'much', r.reason); assert.equal(r.source, src)
  }
  let r = p.edit(1, 'rate 8'); assert.ok(r.ok, r.reason); assert.equal(plain(r.source)[1], 'rate 8')
  r = p.edit(0, v.replace('sum', 'total')); assert.ok(r.ok, r.reason); assert.equal(plain(r.source)[0], v.replace('sum', 'total'))
})
test('what is worked out from a lost number is lost as well, not blamed on the last step', () => {
  const p = load('let x = 3;\nconst step = 0.25;\nfor (let i = 0; i < 100000; i++) x = x + step;\nconst fee = 5;\nconsole.log(x + fee);')
  const r = p.edit(0, p.logged[0].value + 1); assert.equal(r.ok, false); assert.equal(r.kind, 'much')
})
test('an ordinary sum still finds its number', () => {
  const p = load('const rate = 2;\nlet sum = 0;\nfor (let i = 1; i <= 1000; i++) sum += i * rate;\nconsole.log(sum);'), r = p.edit(0, 1501500)
  assert.ok(r.ok, r.reason); assert.match(r.source, /rate = 3;/); assert.deepEqual(plain(r.source), [1501500])
})

test('an edit nobody can solve ends in time', () => {
  // Every number feeds a sum that jumps about, so searching never gets closer.
  const src = 'function mix(n) {\n  let h = 17;\n' + Array.from({ length: 60 }, (_, i) => `  h = (h * ${31 + i} + n * ${7 + i}) % ${100003 + i};`).join('\n') + '\n  return h;\n}\nlet t = 0;\nfor (let i = 1; i <= 400; i++) t = (t * 3 + mix(t + i)) % 1000003;\nconsole.log(t);'
  const p = load(src), r = timed(() => p.edit(0, p.logged[0].value + 0.5)); assert.equal(r.ok, false); assert.equal(r.source, src); assert.equal(p.logged[0].value, plain(src)[0])
})
test('a search does not write texts of millions of letters', () => {
  const p = load('const width = 3;\nconst bar = "#".repeat(width);\nconsole.log(bar.length + parseInt("1" + "0".repeat(width), 2));\nconsole.log(bar);')
  const r = timed(() => p.edit(0, 1e6 + 1)); if (r.ok) assert.equal(plain(r.source)[0], 1e6 + 1)
  const s = p.edit(1, '#####'); assert.ok(s.ok, s.reason); assert.equal(plain(s.source)[1], '#####')
})
test('words in a comment do not make a program wait', async () => {
  const p = run('// If it rains then we await the Promise of sun.\nconst n = 4;\nconsole.log("n " + n);'); assert.equal(p.late, false)
  const r = await p.editLater(0, 'n 5'); assert.ok(r.ok); assert.equal(r.settled, true)
  assert.equal(run('Promise.resolve(1).then(console.log)').late, true); assert.equal(run('const p = { ["then"]: 1 };').late, true)
})

// Comparisons and places in a list are worked out by the language itself. They have to come out the same.
for (const [name, src] of Object.entries({
  'comparisons with objects, texts and nothing': 'const m = { valueOf() { return 7 } }, t = { toString() { return "b" } }, vals = [0, -0, 1, "1", "", null, undefined, NaN, true, [2], "b", 5n];\nfor (const a of vals) for (const b of vals) console.log([a < b, a >= b, a == b, a === b, a != b].join());\nconsole.log(m > 6, m + 1 == 8, t < "c", t == "b", [3] > 2, -"3" < -2, 2 ** 3 ** 1 > (-2) ** 2, 7 % 4 === 3, ~5 === -6);',
  'the order things happen in': 'const log = [], f = x => (log.push(x), x);\nif (f(1) + f(2) < f(4) && !(f(5) > f(6)) || f(7)) f(8);\nconst a = [1, 2, 3, 4], o = () => (log.push("o"), a);\no()[f(1) + f(1)] = f(9); console.log(o()[f(4) - f(2)], a.join(), log.join());',
  'a class that is compared by value': 'class Cm { constructor(n) { this.n = n } valueOf() { return this.n * 10 } }\nconst a = new Cm(2), b = new Cm(3); console.log(a < b, a - b < 0, a == 20, `${a + b}`, Math.max(a, b));',
  'errors stay errors': 'for (const f of [() => 1n + 1 > 0, () => Symbol() + 1 > 0, () => null[1 + 1], () => { undefined[2 - 1] = 1 }]) try { f() } catch (e) { console.log(e.name) }',
  'lists with names, holes and odd places': 'const a = [1, , 3], w = 2, i = 1; a["x" + i] = 5; console.log(a[i * w], a[i - w], a["x" + i], a[i + 0.5], i + 1 in a, 2 - i in a); a[i * w + 4] = 9; console.log(a.length);',
  'getters and setters of a class': 'let n = 0; class A { #v = 1; get v() { n++; return this.#v } set v(x) { n++; this.#v = x * 2 } }\nclass B extends A { get w() { return this.v + 1 } } const b = new B(); b.v = 4; b.v += 1; console.log(b.v, b.w, n);',
  'writing to something frozen': 'const o = Object.freeze({ a: 1 }), l = Object.freeze([1]); o.a = 2; l[0 + 0] = 5; o.b = 3; console.log(o.a, l[0], o.b); (() => { "use strict"; try { o.a = 2 } catch (e) { console.log(e.name) } })();',
})) test('same as plain: ' + name, () => load(src))

test('a name found through a sum still points to its place', () => {
  const src = 'const names = ["Mon", "Tue", "Wed"], i = 1;\nconsole.log(names[i + 1]);', p = load(src), r = p.edit(0, 'Fri')
  assert.ok(r.ok, r.reason); assert.deepEqual(plain(r.source), ['Fri'])
})
test('a weekday picked with a sum still moves the date', () => {
  const src = 'const names = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];\nconst d = new Date(2026, 2, 10);\nconsole.log(names[(d.getDay() + 6) % 7]);', p = load(src), r = p.edit(0, 'Wed')
  assert.ok(r.ok, r.reason); assert.deepEqual(plain(r.source), ['Wed']); assert.match(r.source, /2026, 2, 11/)
})
