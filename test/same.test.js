// A followed program does what the plain one does: identity, the order of things, many arguments at once, and programs made by chance.
import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
import { past, slowness } from '../src/budget.js'
import { differ as calls, functions, program } from './natives.mjs'
import { differ, make, text } from './fuzz.mjs'
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a.map(String)) }); return out }
const same = (name, src) => test(name, () => { const out = plain(src), p = run(src); assert.equal(p.error, null, String(p.error?.stack)); assert.deepEqual(p.logged.map(o => String(o.value)), out); assert.equal(p.mismatch(), null) })

test('every function of the language, called with every kind of thing', () => { for (const f of functions()) assert.deepEqual(calls(program(f, 30, 7)), [], f.name) })
test('programs made by chance', async () => { for (let s = 1; s <= 120; s++) { const d = await differ(text(make(s))); assert.ok(d === null || d === 'odd', `seed ${s}: ${d}`) } })

same('Object(x) is x, and what is written through it is there', 'const o = { a: 1 }, l = [2, 3]; const p = Object(o), q = new Object(l); p.b = 4; q.push(5); console.log(p === o, q === l, o.b, l.join(), Object(7) + 1, typeof Object("t"), Array(o)[0] === o);')
same('things kept by native objects are the things themselves', 'const o = { a: 1 }, k = { b: 2 }, w = new WeakMap([[k, o]]); console.log(w.get(k) === o, new WeakSet([o]).has(o), new AggregateError([o], "m " + 1).errors[0] === o, Object.freeze(o) === o, [o].concat([[k]])[1][0] === k, Object.assign(k, { z: 1 }) === k, structuredClone(o) === o);')
same('descriptors with numbers for yes and no', 'const o = {}; Object.defineProperty(o, "a", { value: 3, enumerable: 0, writable: 1 }); o.a = 4; Reflect.defineProperty(o, "b", { value: 3, enumerable: 1 }); class D { get enumerable() { return true } get value() { return 9 } } Object.defineProperty(o, "c", new D()); const c = Object.create({ z: 1 }, { q: { value: 8, enumerable: 0 } }); console.log(o.a, Object.keys(o).join(), o.c, c.q, c.z, Object.keys(c).length);')
same('a constructor that gives back a number', 'function A(v) { this.v = v; return 5 } class B extends A {} console.log(new A(3).v, new B(4).v, A(1));')
same('bound functions', 'function A(v, w) { this.v = v; this.w = w } A.prototype.sum = function () { return this.v + this.w }; const C = A.bind(null, 4), c = new C(3); console.log(c.sum(), c instanceof A, c instanceof C, C.name, C.length, "prototype" in C, Math.max.bind(null, 3)(2, 9), Math.max.bind(null, ...Array.from({ length: 1e5 }, (_, i) => i))());')
same('a hundred thousand arguments', 'const a = []; for (let i = 0; i < 100000; i++) a.push(i * 2); const b = []; b.push(...a); b.push.apply(b, a); b.unshift(...a); b.splice(0, 0, ...a); console.log(Math.min.apply(null, a), Math.max(...a), Reflect.apply(Math.max, null, a), b.length, String.fromCharCode(...a).length, String.fromCharCode.apply(null, a).length, [].concat(...a).length);')
same('what is called is looked up before its arguments', 'const log = [], f = x => (log.push(x), x); const o = { get m() { log.push("get"); return () => 1 } }; o.m(f(1)); let n = null; try { n.m(f(2)) } catch (e) { log.push(e.name) } const q = { m: () => "old" }; log.push(q.m(q.m = () => "new")); try { q.none(f(3)) } catch (e) { log.push(e.name) } console.log(log.join());')
same('names of places', 'const s = "hey" + 1, t = new Uint8Array([5, 6]); t[1n] = 9; t["01"] = 3; console.log(s[1n], s["01"], s["1"], s[1.5], s[-0], t[1n], t["01"], new String("ab")[1], "abc".charAt(1.7), "abcd".substring("x", 2.9));')
same('counting names that are used in other ways as well', 'const out = [], xs = [4, 2, 7], later = []; for (let i = 0; i < 3; i++) later.push(() => i); for (var i = 0, j = 5; i < j; i++, j--) out.push(xs[i + 1]); { let k = 0; k += "z"; out.push(k) } let m = 2; [m, i] = [i, m]; out.push(m, i, xs[m]); let d = xs.length - 1; while (d--) out.push(xs[d]); function f(i) { return i + 1 } let g = 1; g = f(g) > 1 ? g : 0; out.push(g); console.log(out.join(), later.map(q => q()).join());')
test('a number used only for counting takes nothing away from what is shown', () => {
  const p = run('const price = 3, names = ["Ann", "Bo"]; let sum = 0;\nfor (let i = 0; i < names.length; i++) { sum += price * names[i].length; console.log(names[i]); }\nconsole.log(sum);')
  let r = p.edit(1, 'Cy'); assert.ok(r.ok, r.reason); assert.match(r.source, /"Cy"/); r = p.edit(2, 20); assert.ok(r.ok, r.reason); assert.match(r.source, /price = 4/)
})
test('more time on a busy machine, but never more than twice', () => { const s = slowness(); assert.ok(s >= 1 && s <= 2); assert.equal(past(Infinity), false); assert.equal(past(Date.now() + 1000), false); assert.equal(past(Date.now() - 5001, 2500), true) })
test('the plain run starts no real timers', async () => {
  globalThis.__ticked = 0; const p = run('globalThis.setTimeout(() => { globalThis.__ticked++ }, 1); const f = globalThis["set" + "Interval"]; f(() => { globalThis.__ticked += 100 }, 1); console.log(1 + 1);'); p.dispose()
  assert.equal(p.mismatch(), null); await new Promise(r => setTimeout(r, 30)); assert.equal(globalThis.__ticked, 0); delete globalThis.__ticked
})
