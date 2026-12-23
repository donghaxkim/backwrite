// Names used as keys: objects, Maps and Sets that are read back as text.
import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }

/** Edit line `at` to say `value`. `lines` is everything the new source must print, run on its own. */
const edits = (name, src, at, value, lines, has) => test(name, () => {
  const p = run(src); assert.equal(p.mismatch(), null)
  const r = p.edit(at, value); assert.ok(r.ok, r.reason)
  assert.deepEqual(plain(r.source), lines, r.source); assert.equal(String(lines[at]), String(value))
  for (const h of [has || []].flat()) assert.ok(r.source.includes(h), r.source)
})
const refuses = (name, src, at, value, says, opts) => test(name, () => {
  const r = run(src, opts).edit(at, value); assert.equal(r.ok, false, r.source); assert.match(r.reason, says); assert.equal(r.source, src)
})
const rows = 'const rows = [{ g: "North", n: 1 }, { g: "South", n: 2 }, { g: "North", n: 3 }];\n'

// ---- a key worked out while running: everything filed under it changes together ----
edits('three ways to fill a group: check first', rows + 'const m = {};\nfor (const r of rows) { if (!m[r.g]) m[r.g] = 0; m[r.g] += r.n; }\nfor (const k in m) console.log(k + " " + m[k]);', 0, 'East 4', ['East 4', 'South 2'], ['g: "East", n: 1', 'g: "East", n: 3'])
edits('three ways to fill a group: reduce', rows + 'const m = rows.reduce((a, r) => { (a[r.g] ||= []).push(r.n); return a; }, {});\nObject.entries(m).forEach(([k, v]) => console.log(`${k}: ${v}`));', 0, 'East: 1,3', ['East: 1,3', 'South: 2'])
edits('three ways to fill a group: groupBy', rows + 'for (const [k, v] of Object.entries(Object.groupBy(rows, r => r.g))) console.log(k, v.length);', 0, 'East', ['East', 2, 'South', 1])
edits('Map.groupBy', rows + 'for (const [k, v] of Map.groupBy(rows, r => r.g)) console.log(k + v.length);', 0, 'East2', ['East2', 'South1'])
edits('Map counts, with forEach', rows + 'const m = new Map();\nfor (const r of rows) m.set(r.g, (m.get(r.g) || 0) + 1);\nm.forEach((n, k) => console.log(k + "=" + n));', 0, 'East=2', ['East=2', 'South=1'])
edits('Set members, once each', rows + 'console.log([...new Set(rows.map(r => r.g))].join(" & "));', 0, 'East & South', ['East & South'], ['g: "East", n: 1', 'g: "East", n: 3'])
edits('several places in one text', 'const t = "Mon,1;Mon,2;Tue,3".split(";").map(r => r.split(","));\nfor (const d of new Set(t.map(r => r[0]))) console.log(d + " " + t.filter(r => r[0] === d).length);', 0, 'Sunday 2', ['Sunday 2', 'Tue 1'], '"Sunday,1;Sunday,2;Tue,3"')
edits('a key made of two values', 'const l = [["a", "x"], ["b", "x"], ["a", "x"]], m = {};\nfor (const [p, q] of l) m[p + "-" + q] = (m[p + "-" + q] || 0) + 1;\nfor (const k in m) console.log(k + ":" + m[k]);', 0, 'a-y:2', ['a-y:2', 'b-x:1'])
edits('number keys', 'const m = {};\nfor (const x of [4, 6, 4]) m[x] = (m[x] || 0) + 1;\nfor (const k in m) console.log(k + " x" + m[k]);', 0, '5 x2', ['5 x2', '6 x1'], '[5, 6, 5]')
edits('a Set of numbers, added up', 'let t = 0;\nfor (const x of new Set([3, 5, 3])) t += x;\nconsole.log(t);', 0, 10, [10])
edits('a look-up elsewhere is the same name', 'const price = { pen: 2, cup: 5 };\nfor (const c of ["pen", "cup", "pen"]) console.log(price[c]);\nconsole.log(Object.keys(price).join());', 3, 'ink,cup', [2, 5, 2, 'ink,cup'], ['{ ink: 2', '["ink", "cup", "ink"]'])
edits('fromEntries, assign and spread pass names on', 'const a = Object.fromEntries([["red", 1]]), b = Object.assign({}, a, { blue: 2 }), c = { ...b, tan: 3 };\nconsole.log(Object.keys(c).join());', 0, 'pink,blue,tan', ['pink,blue,tan'])
edits('a Map inside a class, through yield*', 'class A { m = new Map(); add(k, v) { this.m.set(k, v); return this; } *[Symbol.iterator]() { yield* this.m; } }\nfor (const [k, v] of new A().add("a", 1).add("b", 2)) console.log(k + v);', 0, 'c1', ['c1', 'b2'])
edits('keys().next()', 'const m = new Map([["a", 1]]);\nconsole.log(m.keys().next().value);', 0, 'z', ['z'])

// ---- a name written in the code ----
const menu = 'const menu = { mains: { pasta: 14, soup: 9 } };\n'
edits('a property name', menu + 'for (const [k, v] of Object.entries(menu.mains)) console.log(k + " " + v);', 0, 'penne 14', ['penne 14', 'soup 9'], '{ penne: 14')
edits('a name that needs quotes', menu + 'for (const k in menu.mains) console.log(k);', 0, 'hot "soup"', ['hot "soup"', 'soup'], '"hot \\"soup\\"": 14')
edits('quotes stay', "const o = { 'a b': 1 };\nconsole.log(Object.keys(o)[0]);", 0, 'ab', ['ab'], "{ 'ab': 1 }")
edits('shorthand', 'const pasta = 3, o = { pasta };\nconsole.log(Object.keys(o)[0], o.soup);', 0, 'penne', ['penne', undefined], '{ penne: pasta }')
edits('a year', 'const o = { 2023: 3, 2024: 4 };\nconsole.log(Object.keys(o).join());', 0, '2023,2025', ['2023,2025'], '2025: 4')
edits('a column heading changes in every row', 'const rows = [{ name: "A", price: 3 }, { name: "B", price: 4 }], h = Object.keys(rows[0]);\nconsole.log(h.join());\nfor (const r of rows) console.log(h.map(k => r[k]).join());', 0, 'name,cost', ['name,cost', 'A,3', 'B,4'], ['"A", cost: 3', '"B", cost: 4'])
edits('sorted names: the line may move', 'const m = { b: 1, a: 2 };\nfor (const k of Object.keys(m).sort()) console.log(k + m[k]);', 1, 'c1', ['a2', 'c1'])

refuses('used by name elsewhere: it would stop the program', 'const m = { pasta: { p: 3 } };\nconsole.log(Object.keys(m)[0]);\nconsole.log(m.pasta.p);', 0, 'penne', /“pasta” is also used by name in `m\.pasta` \(line 3\)/)
refuses('used by name elsewhere: it would quietly show NaN', 'const m = { pasta: 3 };\nconsole.log(Object.keys(m)[0]);\nconsole.log(m.pasta + 1);', 0, 'penne', /used by name in `m\.pasta` \(line 3\)/)
refuses('used by name in a pattern', 'const m = { pasta: 3 }, { pasta } = m;\nconsole.log(Object.keys(m)[0]);\nconsole.log(pasta);', 0, 'penne', /used by name/)
refuses('compared with text elsewhere', 'const s = new Set(["Ann", "Bo"]);\nfor (const n of s) { console.log(n); console.log(n === "Ann" ? "boss" : "-"); }', 0, 'Amy', /“Ann” is also used by name in `"Ann"`/)
refuses('two names would become one: object', menu + 'for (const k in menu.mains) console.log(k);', 0, 'soup', /already a “soup” here/)
refuses('two names would become one: groups', rows + 'const m = {};\nfor (const r of rows) m[r.g] = 1;\nfor (const k in m) console.log(k);', 0, 'South', /already a “South” here/)
refuses('two names would become one: Set', 'console.log([...new Set(["a", "b"])].join());', 0, 'b,b', /already a “b” here/)
refuses('two names would become one: Set of numbers', 'for (const x of new Set([3, 5])) console.log(x);', 0, 5, /already a “5” here/)
refuses('__proto__ is not a name', 'const m = { a: 1 };\nconsole.log(Object.keys(m)[0]);', 0, '__proto__', /./)
refuses('names made by a counting loop', 'const m = {};\nfor (let i = 0; i < 3; i++) m["k" + i] = i;\nconsole.log(Object.keys(m).join());', 0, 'k5,k1,k2', /./)
refuses('a locked row holds the whole group', rows + 'console.log([...new Set(rows.map(r => r.g))][0]);', 0, 'East', /locked/, { locked: l => l.label === 'rows[2].g' })

test('the change lists every place', () => {
  const r = run(rows + 'console.log([...new Set(rows.map(r => r.g))][0]);').edit(0, 'East')
  for (const c of [r.change, ...r.change.more]) { assert.equal(r.source.slice(c.start, c.end), '"East"'); assert.equal(c.before, '"North"') }
  assert.equal(r.change.more.length, 1)
})

// ---- traced programs behave like plain ones ----
const same = {
  'key order': 'const o = { b: 1, 2: 1, a: 1, 1: 1 }; const k = "z"; o[k] = 1; o[0] = 2; console.log(Object.keys(o).join(), JSON.stringify(o)); for (const k in o) console.log(k, typeof k)',
  'deleting and adding again': 'const o = { a: 1, b: 2 }; const k = "a"; console.log(delete o[k], delete o.zz); o[k] = 3; console.log(Object.keys(o).join()); for (const q in o) { delete o.a; console.log(q) } const m = new Map([["a", 1], ["b", 2]]); m.delete("a"); m.set("a", 3); console.log([...m.keys()].join()); m.clear(); console.log(m.size, [...m].length)',
  'prototypes': 'const base = { x: 1 }, o = Object.create(base); o["y"] = 2; const s = []; for (const k in o) s.push(k); console.log(s.join(), Object.keys(o).join()); const p = { __proto__: base, z: 1 }; console.log(Object.keys(p).join(), p.x, "x" in p, Object.hasOwn(p, "x")); const n = Object.create(null); n["__proto__"] = 5; console.log(Object.keys(n).join())',
  'frozen': 'const o = Object.freeze({ a: 1 }); console.log(Object.keys(o).join(), Object.isFrozen(o)); (function () { "use strict"; try { o["c"] = 1 } catch (e) { console.log(e.name) } try { delete o.a } catch (e) { console.log(e.name) } })()',
  'keys are plain inside': 'const m = new Map(); for (const k of ["1", 1, "a", "a"]) m.set(k, typeof k); console.log(m.size, m.get("1"), m.get(1), m.has("a")); const s = new Set([1, "1", NaN, NaN, -0, 0]); console.log(s.size, [...s].map(x => typeof x + Object.is(x, -0)).join())',
  'iterators stay native': 'const m = new Map([["a", 1], ["b", 2], ["c", 3]]), i = m.keys(); for (const k of i) { console.log(k); break } console.log([...i].join(), i.next().done, String(m.entries()), String(new Set(["q"]).values())); for (const [k] of m) { if (k === "a") m.set("d", 4); console.log(k) } const e = new Set(["x"]).entries(); console.log(e.next().value.join())',
  'odd keys': 'const y = Symbol("s"), o = { [y]: 1, [1 + 1]: 2, ["a" + 1]: 3, [{}]: 4, get g() { return 5 }, m() { return 6 } }; console.log(Reflect.ownKeys(o).map(String).join(), o[y], o.g, o.m()); const a = ["p", "q"]; for (const i in a) console.log(i, typeof i); console.log({ ...["u", "v"] }[1], Object.keys({ ...new Map([["a", 1]]) }).length, JSON.stringify({ ..."hi" }), JSON.stringify({ ...null }))',
  'reading keys as text and numbers': 'const o = { 10: "x", 9: "y", ab: "z" }; const k = Object.keys(o); console.log(k.map(Number).filter(x => x).reduce((a, b) => a + b), k.sort().join(), k.includes("ab"), k.indexOf("9"), k[2].length, k[2][0], JSON.stringify(k), /a/.test(k[2])); switch (k[2]) { case "ab": console.log("yes") }',
  'loops': 'var k; for (k in { a: 1, b: 2 }); console.log(k); for (var j in { c: 1 }) console.log(j); console.log(j); const f = []; for (let q in { a: 1, b: 2 }) f.push(() => q); console.log(f.map(g => g()).join()); out: for (const p in { a: 1, b: 2 }) for (const r in { c: 1, d: 2 }) { if (r === "d") continue out; console.log(p + r) } for (const z in null) console.log(z)',
  'a proxy sees the same calls': 'const log = [], p = new Proxy({ a: 1 }, { get(t, k) { log.push("get " + String(k)); return t[k] }, has(t, k) { log.push("has " + String(k)); return k in t } }); const k = "a"; p[k]; k in p; console.log(log.join())',
  'subclasses and other iterators': 'class M extends Map { *[Symbol.iterator]() { yield "mine" } } const m = new M(); m.set("a", 1); console.log([...m].join(), m.get("a")); class S extends Set { add(x) { return super.add(x + "!") } } const s = new S(); s.add("a"); console.log([...s].join())',
  'bad arguments': 'for (const f of [() => new Map([1]), () => new Map(5), () => Object.fromEntries(), () => new Set(5), () => Object.keys(null), () => new Map().forEach(1), () => { const o = null; delete o.a }]) try { f(); console.log("fine") } catch (e) { console.log(e.name) } console.log(new Map(null).size, new Set().size, new Set("hello").size)',
}
for (const [name, src] of Object.entries(same)) test('same as plain: ' + name, async () => {
  const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null, JSON.stringify([p.logs, plain(src).map(String)]))
  p.why('none'); assert.deepEqual(p.explained?.logs, p.logs)
})
test('remembering names costs little in a long run', () => {
  const p = run('const c = {};\nfor (let i = 0; i < 200000; i++) { const k = i % 2 ? "x" : "y", o = { a: i }; c[k] = (c[k] || 0) + Object.keys(o).length; }\nconsole.log(Object.keys(c).join());')
  assert.equal(p.error, null); assert.deepEqual(plain(p.edit(0, 'z,x').source), ['z,x'])
})
test('random groups: an accepted rename shows exactly that, and nothing else changes', () => {
  let s = 11, ok = 0, no = 0; const R = n => (s = (s * 48271) % 2147483647) % n, W = ['ann', 'bo', 'cy', 'di', '7', '12', 'x y']
  const make = [
    'const m = {}; for (const r of rows) m[r[0]] = (m[r[0]] || 0) + r[1];', 'const m = {}; for (const [k, v] of rows) { if (!(k in m)) m[k] = 0; m[k] += v; }',
    'const m = Object.fromEntries(rows);', 'const m = Object.groupBy(rows, r => r[0]); for (const k in m) m[k] = m[k].length;',
    'const c = new Map(); for (const [k, v] of rows) c.set(k, (c.get(k) ?? 0) + v); const m = Object.fromEntries(c);', 'const m = { ...base }; for (const [k, v] of rows) m[k] = v;',
  ], read = ['for (const k in m) console.log(k + "=" + m[k]);', 'Object.entries(m).sort((a, b) => a[1] - b[1]).forEach(([k, v]) => console.log(`${k}=${v}`));', 'for (const [k, v] of new Map(Object.entries(m))) console.log(k + "=" + v);', 'for (const k of [...new Set(Object.keys(m))].sort()) console.log(k + "=" + m[k]);']
  for (let i = 0; i < 600; i++) {
    const rows = Array.from({ length: 2 + R(4) }, () => [W[R(W.length)], R(9) + 1])
    const src = `const base = { ann: 1, "x y": 2, 12: 5 };\nconst rows = ${JSON.stringify(rows)};\n${make[R(make.length)]}\n${read[R(read.length)]}\n${R(3) ? '' : 'console.log(m.ann, m["bo"], m[7]);'}`
    const was = plain(src).map(String), lines = was.filter(l => l.includes('=')), at = R(lines.length), [k, v] = lines[at].split('='), to = R(4) ? ['zed', 'a-b', '3'][R(3)] : W[R(W.length)]
    if (to === k) continue
    const p = run(src); assert.equal(p.mismatch(), null, src)
    const r = p.edit(at, `${to}=${v}`); if (!r.ok) { no++; continue }
    ok++; const now = plain(r.source).map(String), want = was.map(l => l === `${k}=${v}` ? `${to}=${v}` : l)
    assert.deepEqual(now.slice().sort(), want.sort(), src + '\n=>\n' + r.source)
  }
  console.log(`  random groups: ${ok} accepted and exact, ${no} refused`); assert.ok(ok > 300)
})
