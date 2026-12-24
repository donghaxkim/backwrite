// A program that prints its own code sees what was written, not what Backwrite made of it.
import test from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'
const native = Function.prototype.toString
const same = (name, src) => test('same: ' + name, () => { const p = run(src); try { assert.equal(p.error, null); assert.equal(p.mismatch(), null); assert.ok(!/backwrite|__t/.test(p.logs.join())) } finally { p.dispose() } assert.equal(Function.prototype.toString, native) })
const edit = (src, i, to, check) => { const r = run(src).edit(i, to); try { check(r) } finally { r.program.dispose() } }
const gives = (name, src, i, to, want) => test(name, () => edit(src, i, to, r => { assert.ok(r.ok, r.reason); assert.equal(r.source, want) }))
const refuses = (name, src, i, to, kind, says) => test(name, () => edit(src, i, to, r => { assert.equal(r.ok, false); assert.equal(r.kind, kind); assert.match(r.reason, says) }))

same('every way to turn a function into text', 'function add(a, b) {\n  // both\n  return a+b;\n}\nconsole.log(add.toString(), add + "", `${add}`, String(add), [add, add].join(";"), Function.prototype.toString.call(add), "x".concat(add), {[add]: 1}[add], encodeURIComponent(add), add)')
same('the language asks by itself', 'const f = () => { xyz }; console.log(/xyz/.test(f), f == "() => { xyz }", "() => { xyz }!".startsWith(f), f.toString().length)')
same('methods, getters, classes', `class A { static /* s */ make ( ) { return 1 } get x(){ return 2 } set x( v ){} async *g(a = () => { return 1 }){ yield a } ['a' + 'b'] () {} static s = x=>x+x; "two words"(){} static static(){} constructor(){ this.f = ()=>( {a:1} ) } }
class B extends A { z(){ return "}" } }
const x = Object.getOwnPropertyDescriptor(A.prototype, 'x'), o = { m(a,b) { return a+b }, async n(){}, *g(){ yield* [1] }, get p(){ return 3 }, ['q' + 1]: function(){ 'use strict'; return 1 }, ar: async x => { await x } }
console.log(String(A), B + '', A.make + '', x.get + '', x.set + '', A.prototype.g + '', A.prototype.ab + '', A.s + '', A.prototype['two words'] + '', A.static + '', new A().f + '')
console.log(o.m + '', o.n + '', o.g + '', Object.getOwnPropertyDescriptor(o, 'p').get + '', o.q1 + '', o.ar + '')`)
same('built-in and bound functions', 'const f = x => x; console.log(Math.abs + "", f.bind(null) + "", Date + "", Math.random + "", console.log + "", new Function("a", "return a") + "", new Proxy(f, {}) + "")')
same('a program that prints itself', '(function q(){ console.log("(" + q + ")()") })()')
same('the asking function itself', 'const t = Function.prototype.toString; console.log(t + "", t.name, t.length, "prototype" in t, Object.getOwnPropertyDescriptor(Function.prototype, "toString").enumerable); try { t.call({}) } catch (e) { console.log(e.message) }')
same('a program with a toString of its own', 'const old = Function.prototype.toString; Function.prototype.toString = function () { return old.call(this) + "!" }; const f = () => 1; console.log(f + "", String(f))')
same('functions that are only passed along stay the same', 'const a = [], w = new WeakSet([Math.abs]), m = new WeakMap([[a, Math.min]]); a.push(Math.abs, Math.max); m.set(w, Math.max); console.log(a[0] === Math.abs, w.has(Math.abs), m.get(w) === Math.max, [1].fill(Math.abs)[0] === Math.abs, Array.of(Math.abs)[0] === Math.abs, Object.getOwnPropertyDescriptor(Math.max, "length").value, a[1] + "")')

test('nothing stays behind, also with several programs at once', () => {
  const a = run('const f = () => 1; console.log(f + "")'), b = run('const g = () => 2; console.log(g + "")')
  a.dispose(); assert.deepEqual([a.logs, b.logs], [['() => 1'], ['() => 2']]); assert.notEqual(Function.prototype.toString, native)
  b.dispose(); assert.equal(Function.prototype.toString, native); assert.equal(String(run.bind(null)), native.call(run.bind(null)))
})
test('a page that wraps the asking function while a program lives keeps its own', () => {
  const p = run('console.log(1)'), was = Function.prototype.toString, mine = function () { return was.call(this) + '?' }
  Function.prototype.toString = mine
  try { p.dispose(); assert.equal(Function.prototype.toString, mine); const q = run('console.log((() => 1) + "")'); q.dispose(); assert.equal(Function.prototype.toString, mine); assert.equal(`${() => 5}`, '() => 5?') } finally { Function.prototype.toString = native }
})
gives('a number in the text of a function', 'const f = x => x * 3\nconsole.log(f + "")', 0, 'x => x * 5', 'const f = x => x * 5\nconsole.log(f + "")')
gives('a text in the text of a function', 'const f = x => x + " cups"\nconsole.log("Code: " + f)', 0, 'Code: x => x + " pots"', 'const f = x => x + " pots"\nconsole.log("Code: " + f)')
refuses('other code', '\nfunction sum(a) { return a }\nconsole.log(sum.toString())', 0, 'function total(a) { return a }', 'code', /text of a function in your code \(line 2\)/)
refuses('a function logged as it is', 'const f = a => a\nconsole.log(f)', 0, 'b => b', 'code', /line 1/)
refuses('a built-in function', 'console.log(Math.abs + "")', 0, 'x', 'code', /not in your code/)

// ---- others that said "unknown" ----
refuses('the name of a function', 'const go = () => 1; console.log(go.name)', 0, 'run', 'name', /name of a function/)
refuses('the name of a built-in', 'console.log(Uint8Array.name)', 0, 'x', 'name', /built into JavaScript/)
refuses('how many parameters', 'const go = (a, b) => 1; console.log(go.length)', 0, 3, 'count', /parameters/)
refuses('+false', 'console.log(+false)', 0, 7, 'fixed', /`false`/)
gives('Symbol.toStringTag', 'class V { get [Symbol.toStringTag]() { return "Van" } }\nconsole.log(Object.prototype.toString.call(new V()), `${new V()}`)', 1, '[object Car]', 'class V { get [Symbol.toStringTag]() { return "Car" } }\nconsole.log(Object.prototype.toString.call(new V()), `${new V()}`)')
same('Symbol.toStringTag is asked once', 'let n = 0; class V { get [Symbol.toStringTag]() { n++; return "Van" } } console.log(Object.prototype.toString.call(new V()), n, Object.prototype.toString.call(null), Object.prototype.toString.call(5), {}.toString.call([]))')
gives('Reflect.apply', 'console.log(Reflect.apply(Math.floor, undefined, [1.75]))', 0, 2, 'console.log(Reflect.apply(Math.floor, undefined, [2]))')
gives('a word cut out by Intl.Segmenter', 'const t = "one two"\nfor (const s of new Intl.Segmenter("en", { granularity: "word" }).segment(t)) console.log(s.segment)', 2, 'six', 'const t = "one six"\nfor (const s of new Intl.Segmenter("en", { granularity: "word" }).segment(t)) console.log(s.segment)')
same('Intl.Segmenter', 'const l = new Intl.Segmenter("en", { granularity: "word" }).segment("one two"), i = l[Symbol.iterator](); console.log(JSON.stringify(i.next()), JSON.stringify([...l]), JSON.stringify(l.containing(5)), l.containing(50), Object.keys(l.containing(1)).join())')
