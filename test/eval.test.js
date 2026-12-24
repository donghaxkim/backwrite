// Direct eval runs in the place where it stands, on traced values. Everything a program can see of that stays the same.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'

/** Prints what `f` gives, or the error it throws. */
const TELL = 'const tell = f => { try { const r = f(); console.log(typeof r, r) } catch (e) { console.log(e.name, e.message) } };\n'
const plain = src => { const out = [], c = Object.create(console, { log: { value: (...a) => out.push(...a) } }); new Function('console', src)(c); return out }
const text = v => typeof v === 'function' || typeof v === 'object' && v !== null ? undefined : String(v)
const same = (name, src, want) => test('same: ' + name, () => {
  const all = TELL + src, p = run(all)
  try {
    assert.equal(p.error, null); assert.equal(p.mismatch(), null)
    const out = plain(all); if (want) assert.deepEqual(out.map(String), want)
    p.logged.forEach((o, i) => { if (text(out[i]) !== undefined) assert.equal(String(o.value), text(out[i])) }); assert.equal(p.logged.length, out.length)
    assert.ok(!/backwrite|__t/.test(p.logs.join()))
  } finally { p.dispose() }
})

same('names around it', 'function t(x, p) { console.log(eval("-(x ** p)"), eval("x + p"), eval("`${x}/${p}`")) } t(5, 2); t("a", 1)')
same('this, arguments, new.target', `function F(a) { console.log(eval("this.k = a, this.k"), eval("arguments.length"), eval("new.target === F"), eval("arguments[0] = 9; a")) } new F(4)
const o = { k: 3, f() { return eval("this.k") }, g: () => eval("typeof this") }; console.log(o.f(), o.g())
function s() { "use strict"; return eval("this === undefined") } console.log(s())`)
same('var and function leak out of sloppy code only', `function a() { eval("var q = 3; function g() { return q + 1 }"); return q + g() } console.log(a())
function b() { "use strict"; eval("var q = 3"); return typeof q } console.log(b())
function c() { eval("'use strict'; var q = 3"); return typeof q } console.log(c())
function d() { eval("let q = 3; const r = 4; class K {}"); return [typeof q, typeof r, typeof K].join() } console.log(d())
function e() { eval("var q = 3"); const was = delete q; return was + typeof q } console.log(e())
const f = n => eval("var z = n * 2; z") + z; console.log(f(4))
function h(a = eval("var z = 5"), b = z) { return b } console.log(h())`)
same('assigning to names', `let n = 1; const k = 2; eval("n = 5; n++; n += 2"); console.log(n); tell(() => eval("k = 3")); tell(() => eval("missing")); tell(() => eval("typeof missing"))
{ let o = { a: [1, 2] }; eval("o.a[1]++; o.b = n; [n] = [7]; ({ a: [, n] } = o)"); console.log(JSON.stringify(o), n) }
tell(() => { "use strict"; eval("undeclared = 1") })`)
same('the value of statements', `const a = 1, l = [3, 4];
["var q = 3; q", "if (a) 1; else 2", "if (!a) 1", "", ";", "var x = 1", "1; var x = 2", "1; ;", "1; {}", "{ 5 }", "{ 5; let y = 6 }", "for (var i = 0; i < 3; i++) i * 2", "for (var i = 0; i < 3; i++);", "for (var i = 0; i < 3; i++) { if (i) continue; 7 }",
 "for (const x of l) x", "for (const x of l) { x; break }", "for (var k in { a: 1, b: 2 });", "for (var k in { a: 1, b: 2 }) k", "var k; for (k in { a: 1, b: 2 }) {}", "var i = 0; do { i++ } while (i < 4)", "var i = 0; do i++; while (i < 4)", "var i = 5; i++", "var i = 5; ++i", "var i = 5; i--; 1; i",
 "1; do { 2; break } while (0)", "x: { 4; break x }", "switch (a) { case 1: 8; break; default: 9 }", "switch (a) { case 1: }", "try { 1 } finally { 2 }", "try { throw 3 } catch (e) { e }", "1; function f() {}", "'use strict'", "'use strict'; var q", "'hello'", "1, 2", "while (false) 1", "2; while (false);", "({ a: 1 }).a", "{ a: 1 }", "[1, 2].length", "a ? 'yes' : 'no'", "3 // done", "/* c */ 4 /* d */", "5\\n6", "-0", "1 / -0", "0x10 + 0b11", "10n ** 20n", "1_000", "null", "undefined", "/a/g.source", "'a' + 1 + a", "\`t\${a}\`", "typeof a", "!a", "a && 0 || 'z'", "a ?? 5", "void 0", "Math.max(1, a, 3)", "l.map(x => x * a)[1]", "new Array(3).length", "l?.[0]", "l?.x?.y", "[...l].length", "#!x\\n4", "<!-- x\\n4", "throw 5"].forEach(s => { console.log(s); try { const r = eval(s); console.log(typeof r, 1 / r, String(r)) } catch (e) { console.log('E', String(e)) } })`)
same('errors are the engine\'s own', `const s = ["1 +", "return 1", "let a = 1; let a = 2", "var 1", "import x from 'y'", "await 1", "super.x", "super()", "this.#a", "a b", "'use strict'; with (Math) 1", "'use strict'; 010", "break", "x: x: 1", "/(/", "\`", "1++", "yield 1", "export default 1", "{", "}", "'\\n'", "new.target = 1", "let let = 1", "'use strict'; delete s", "for (let x of [], []) ;", "/a/gg", "({ a = 1 })", "async () => { await }", "class A { constructor() {} constructor() {} }"]
s.forEach(t => { console.log(t); tell(() => eval(t)) })
function strict() { "use strict"; s.concat("010", "with (Math) 1", "delete s", "var public = 1", "arguments = 1", "eval = 1").forEach(t => tell(() => eval(t))) } strict()
tell(() => { let y = 1; { eval("var y = 2") } }); tell(() => { let y = 1; { eval("function y() {}") } }); tell(() => { const y = 1; eval("let y = 2; y") })
tell(() => new (class { x = eval("arguments") })().x); tell(() => eval("null.x")); tell(() => eval("s.nope()")); tell(() => eval("undefined()")); tell(() => eval("y; let y = 1")); tell(() => eval("s.a.b.c")); tell(() => eval("s.nope.nope()"))`)
same('not a text', 'const o = { a: 1 }; console.log(eval(o) === o, eval(5), eval(), eval(null), eval([1, 2]).length, typeof eval(new String("1")), eval(undefined, "1"), eval("1", "2"), eval(true))', ['true', '5', 'undefined', 'null', '2', 'object', 'undefined', '1', 'true'])
same('only a direct eval sees them', `const hidden = 1, e = eval; tell(() => (0, eval)("typeof hidden")); tell(() => e("typeof hidden")); tell(() => eval?.("typeof hidden")); tell(() => new Function("return typeof hidden")()); tell(() => (eval)("typeof hidden")); tell(() => eval(...["typeof hidden"])); tell(() => eval("typeof hidden", ...[1])); tell(() => eval(...[], "typeof hidden")); tell(() => eval(...["typeof hidden"], 1)); tell(() => eval.call(null, "typeof hidden")); tell(() => ["typeof hidden"].map(eval)[0]); tell(() => eval\`1\`.length); tell(() => eval("hidden")?.toFixed(1)); tell(() => eval("({ a: hidden })").a); tell(() => eval("null")?.a.b)`)
same('a function of its own called eval', `function f(eval) { return eval("x", 2) } console.log(f((a, b) => a + b)); (function () { var eval = 3; tell(() => eval("1")) })(); (function () { function eval(x) { return [x] } console.log(eval("1 + 1")[0]) })(); (function () { var x = 6, eval = globalThis.eval; console.log(eval("x")) })()
with ({ eval: x => x + "!" }) console.log(eval("hey"))`)
same('what it makes keeps its text', `const y = 2, f = eval("(function  add(a) { return a + y /* kept */ })"), g = eval("(a)  =>  a * y"), C = eval("(class  A { static  m ( ) { return 1 } })"); console.log(f + "", g + "", C + "", C.m + "", f(1), g(4), f.name, g.name === "", C.name, f.length)
eval("function  h() { return  y }"); console.log(h + "", String(h), h())
console.log(eval("var o = { get  x() { return 1 }, m() { } }; Object.getOwnPropertyDescriptor(o, 'x').get + '' + o.m"))`)
same('in all kinds of functions', `const x = 4; function* g() { const y = 2; const a = yield eval("x * y"); yield eval(yield a) + y } const i = g(); console.log(i.next().value, i.next(3).value, i.next("y + 1").value)
class A { #p = 7; static s = eval("this.name + x"); f = eval("this.#p + x"); g() { return eval("this.#p++; this.#p") } has(o) { return eval("#p in o") } static { console.log(eval("this.s")) } get z() { return 5 } }
class B extends A { constructor() { eval("super()"); console.log(eval("super.z"), eval("super.g()")) } h() { return eval("() => super.z + 1")() } static t = eval("super.s") }
const b = new B(); console.log(b.f, b.g(), b.has(b), b.has({}), b.h(), B.t, A.s)
console.log(eval("class D extends A { h() { return super.g() } } new D().h()"), eval("class E extends Array {} new E(1, 2).length"))
var o = { __proto__: { v: 3 }, m() { return eval("super.v") } }; console.log(o.m())`)
same('inside itself', `const a = 3; console.log(eval("var b = 4; eval('var c = 5; a + b + c') + c")); function fact(n) { return n < 2 ? 1 : eval("n * fact(n - 1)") } console.log(fact(6), eval("eval('eval(\\"a\\")')"), eval(eval("'a' + '+ 1'"))); for (var i = 0; i < 3; i++) console.log(eval("i * a"), eval(i + " * a"))
class P { constructor(v) { this.v = v } } console.log(eval("class Q extends P { constructor() { eval('var z = a; super(z)') } } new Q().v"))`)
same('templates, tags and lists', `const a = 2, tag = (s, ...v) => s.raw.join("|") + v.join() + s.length + Object.isFrozen(s); console.log(eval("tag\`x\${a}\\\\n\${1}\`"), eval("({ tag }).tag\`y\`"), eval("var f = () => (s => s)\`q\`; f() === f()"), eval("(s => s)\`q\\\\u\`[0]"), eval("String.raw\`\\\\a\${a}\`"))
console.log(eval("var { p, ...r } = { p: 1, q: 2, s: a }; Object.keys(r).join() + p"), eval("var o = { a, b: 1, ['c' + a]: 3 }; delete o.b; JSON.stringify(o)"), eval("for (var k in { z: 1 }) k; k"))`)
test('the clock and chance', () => { const p = run('console.log(eval("Math.random()"), eval("Date.now()"), eval("new Date().getFullYear()"), eval("Math.random()"), eval("console.log(1); 2")); eval("setTimeout(() => console.log(9), 5)")'); assert.equal(p.error, null); assert.equal(p.mismatch(), null); assert.equal(p.logs[2], '1767225600000'); p.dispose() })
test('names of the instrumentation', () => {
  for (const src of ['console.log(eval("typeof __t"), eval("var __t1 = 4; __t1 + 1"), typeof __t)', 'const __t = 5, __t_ = 6; console.log(__t + eval("__t_ + (null || 1)"))', 'console.log(eval("Object.keys(this || {}).includes(\'__t\')"))']) {
    const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); p.dispose()
  }
  const p = run('const s = ["_", "_t"].join(""); try { console.log(eval("typeof " + s)) } catch { console.log("undefined") }')
  assert.match(p.error.message, /uses the name __t/); assert.ok(p.mismatch())
})
test('limits hold', () => {
  for (const src of ['eval("while (true) ;")', 'const a = 1; try { eval("for (;;) a") } catch {}']) assert.match(run(src, { maxLoops: 1e4 }).error.message, /a loop ran more than/)
})
test('late output', async () => {
  const p = run('async function f(n) { const s = await eval("Promise.resolve(n)"); console.log(eval("s + 1")) } f(4)'); await new Promise(r => setTimeout(r, 20))
  const r = await p.editLater(p.logged[0].key, '9'); assert.ok(r.ok, r.reason); assert.match(r.source, /f\(8\)/)
})

const edits = (name, src, nth, to, want) => test('edit: ' + name, () => {
  const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null)
  const o = p.logged[nth], r = p.edit(o.key, to)
  if (want instanceof RegExp) { assert.equal(r.ok, false); assert.match(r.reason, want); return }
  assert.ok(r.ok, r.reason); assert.equal(r.source, want); assert.equal(String(plain(r.source)[nth]), to)
})
const T = (a, b) => `function t(x, p) { console.log(eval("-(x ** p)")) } t(${a}, ${b})`
edits('a name around it', T(5, 2), 0, '-49', T(7, 2))
edits('printed by the text', 'let n = 3; eval("console.log(n * 2)")', 0, '10', 'let n = 5; eval("console.log(n * 2)")')
edits('set by the text', 'let n = 3, m; eval("m = n + 1"); console.log(m)', 0, '9', 'let n = 8, m; eval("m = n + 1"); console.log(m)')
edits('a word', 'const who = "Ann"; console.log(eval("`Hi ${who}!`"))', 0, 'Hi Bob!', 'const who = "Bob"; console.log(eval("`Hi ${who}!`"))')
edits('a sum in the text', 'console.log(eval("2 + 2 * 3"))', 0, '10', 'console.log(eval("2 + 2 * 4"))')
edits('a value handed through', 'console.log(eval(5))', 0, '6', 'console.log(eval(6))')
edits('a number of the text itself', 'console.log(eval("var q = 3; q"))', 0, '4', /./)
