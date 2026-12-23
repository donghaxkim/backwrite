import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
/** The edit must work, and the new source must print it with no Backwrite at all. */
const edits = (name, src, at, value, has, opts) => test(name, () => {
  const p = run(src, opts); assert.equal(p.error, null); assert.equal(p.mismatch(), null)
  const r = p.edit(at, value); assert.ok(r.ok, r.reason)
  assert.equal(String(plain(r.source)[at]), String(value), r.source); for (const h of [].concat(has)) assert.ok(r.source.includes(h), r.source)
})
const refuses = (name, src, at, value, says) => test(name, () => { const p = run(src); assert.equal(p.mismatch(), null); const r = p.edit(at, value); assert.equal(r.ok, false, r.source); assert.equal(r.source, src); if (says) assert.match(r.reason, says) })
/** Print the same things, errors included, as the untouched program. */
const agrees = (name, src) => test(name, () => { const p = run(src), want = plain(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); assert.deepEqual(p.logged.map(o => typeof o.value === 'object' ? 0 : o.value), want.map(v => typeof v === 'object' && v !== null ? 0 : v)) })

// ---- parse ----
const shop = 'const raw = \'{"name":"Mug","price":4.5,"tags":["new","big"],"in":{"n":12}}\';\nconst o = JSON.parse(raw);\n'
edits('parse: a number', shop + 'console.log(o.price * 2);', 0, 12, '"price":6')
edits('parse: text inside a list', shop + 'console.log(`${o.name}: ${o.tags[1]}`);', 0, 'Mug: huge', '"huge"')
edits('parse: a nested number', shop + 'const { in: { n } } = o;\nconsole.log("n=" + n);', 0, 'n=15', '"n":15')
edits('parse: indented text in a template', 'const o = JSON.parse(`{\n  "size" : 10 ,\n  "unit" : "cm"\n}`);\nconsole.log(o.size + o.unit);', 0, '25cm', '"size" : 25 ,')
edits('parse: exponents', 'const o = JSON.parse(\'[1e3, -2.5E-1]\');\nconsole.log(o[0]);\nconsole.log(o[1]);', 1, -0.5, '[1e3, -0.5]')
edits('parse: a number on its own', 'console.log(JSON.parse(" 42 ") + 1);', 0, 51, '" 50 "')
edits('parse: of two equal keys, the last', 'const o = JSON.parse(\'{"a":1,"a":1}\');\nconsole.log(o.a);', 0, 7, '{"a":1,"a":7}')
edits('parse: the same number twice', 'const o = JSON.parse(\'{"a":5,"b":5}\');\nconsole.log(o.b);', 0, 6, '{"a":5,"b":6}')
edits('parse: empty text', 'const o = JSON.parse(\'{"a":""}\');\nconsole.log(o.a);', 0, 'hi', '{"a":"hi"}')
edits('parse: a new quote is escaped', shop + 'console.log(o.name);', 0, 'a "b" \\ c', '"price":4.5')
edits('parse: other escapes stay as written', String.raw`const o = JSON.parse('{"t":"caf\\u00e9\\n\\ud83d\\ude00 one"}');` + '\nconsole.log(o.t);', 0, 'café\n😀 two', String.raw`caf\\u00e9\\n\\ud83d\\ude00 two`)
edits('parse: an unescaped word beside an escape', String.raw`const o = JSON.parse('["a\\tb c"]');` + '\nconsole.log(o[0].split("\\t")[1]);', 0, 'x "c"', String.raw`a\\tx`)
edits('parse: text joined from numbers', 'const n = 3;\nconst o = JSON.parse(`{"n":${n},"s":"x${n}"}`);\nconsole.log(o.n + 1);', 0, 9, 'n = 8')
edits('parse: a number kept as text', 'const o = JSON.parse(\'{"n":"12"}\');\nconsole.log(Number(o.n) * 2);', 0, 30, '"n":"15"')
edits('parse: with a reviver', 'const o = JSON.parse(\'{"a":2,"b":[3]}\', (k, v) => typeof v === "number" ? v * 10 : v);\nconsole.log(o.b[0] + 1);', 0, 51, '"b":[5]')
edits('parse: handed over as a function', 'const l = [\'{"a":2}\', \'{"a":3}\'].map(JSON.parse);\nconsole.log(l[1].a);', 0, 8, '{"a":8}')
edits('parse: a data value before a formula', 'const o = JSON.parse(`{"c": 20}`);\nconsole.log(o.c * 9 / 5 + 32);', 0, 86, '"c": 30')

// ---- stringify ----
const cfg = 'const c = { name: "v1", n: 2, list: [1, "two"], skip: undefined, f() {} };\n'
edits('stringify: text', cfg + 'console.log(JSON.stringify(c));', 0, '{"name":"v2","n":2,"list":[1,"two"]}', '"v2"')
edits('stringify: a number, indented', cfg + 'console.log(JSON.stringify(c, null, 2));', 0, '{\n  "name": "v1",\n  "n": 2,\n  "list": [\n    4,\n    "two"\n  ]\n}', '[4, "two"]')
edits('stringify: chosen keys, in their own order', cfg + 'console.log(JSON.stringify(c, ["n", "name"]));', 0, '{"n":9,"name":"v1"}', 'n: 9')
edits('stringify: number keys that are listed out of order', 'const c = { 1: "a", b: 2 };\nconsole.log(JSON.stringify(c, ["b", 1]));', 0, '{"b":2,"1":"z"}', '1: "z"')
edits('stringify: a replacer', cfg + 'console.log(JSON.stringify(c, (k, v) => typeof v === "number" ? v * 2 : v));', 0, '{"name":"v1","n":10,"list":[2,"two"]}', 'n: 5')
edits('stringify: toJSON in a class', 'class M { constructor(a) { this.a = a } toJSON() { return "$" + this.a } }\nconsole.log(JSON.stringify({ m: new M(5) }));', 0, '{"m":"$8"}', 'new M(8)')
edits('stringify: toJSON that gives a traced value back, with chosen keys', 'class M { constructor(a) { this.a = a } toJSON() { return this.a } }\nconsole.log(JSON.stringify({ m: new M(5), z: 1 }, ["m"]));', 0, '{"m":8}', 'new M(8)')
edits('stringify: escaped text', 'const c = { t: "say \\"hi\\"\\n" };\nconsole.log(JSON.stringify(c));', 0, '{"t":"say \\"ho\\"\\n"}', 'ho')
edits('stringify: one piece of text on its own', 'const t = "ab";\nconsole.log(JSON.stringify(t));', 0, '"ac"', '"ac"')

// ---- copies ----
edits('copy: there and back', cfg + 'const d = JSON.parse(JSON.stringify(c));\nd.n += 1;\nconsole.log(d.n * 2 + " " + d.list[1]);', 0, '12 two', 'n: 5')
edits('copy: there and back, through escapes', 'const c = { t: "a\\tb" };\nconst d = JSON.parse(JSON.stringify(c));\nconsole.log(d.t);', 0, 'a\tz', 'a\\tz')
edits('structuredClone: records', 'const c = { n: 2, l: [{ t: "a" }] };\nconst d = structuredClone(c);\nd.n *= 3;\nconsole.log(`${c.n} ${d.n} ${d.l[0].t}`);', 0, '2 6 b', 't: "b"')
edits('structuredClone: inside a Map, a Set and a loop', 'const c = { n: 2, m: new Map([["k", { v: 5 }], ["j", 6]]), s: new Set([{ w: 7 }]), d: new Date(0) };\nc.me = c;\nconst d = structuredClone(c);\nconsole.log(d.me === d, d.d.getTime());\nconsole.log(`${d.m.get("k").v} ${d.m.get("j")} ${[...d.s][0].w}`);', 2, '5 6 9', 'w: 9')
edits('structuredClone: an instance becomes a record', 'class P { constructor(x) { this.x = x } get twice() { return this.x * 2 } }\nconst d = structuredClone(new P(4));\nconsole.log(d.twice, d instanceof P);\nconsole.log(d.x + 1);', 2, 10, 'new P(9)')

// ---- refused ----
refuses('refused: a number where JSON needs one', shop + 'console.log(o.price);', 0, 'lots', /number/)
refuses('refused: the brackets of the text', cfg + 'console.log(JSON.stringify(c));', 0, '{"name":"v1","n":2,"list":[1,"two"]', undefined)
refuses('refused: the name of a key', cfg + 'console.log(JSON.stringify({ n: c.n }));', 0, '{"m":2}', undefined)
refuses('refused: true inside JSON', 'const o = JSON.parse(\'{"on":true}\');\nconsole.log(o.on);', 0, 'false', /comes out of `JSON\.parse/)
refuses('refused: a broken escape', 'console.log(JSON.stringify({ a: "xy" }));', 0, '{"a":"x\\y"}', undefined)
refuses('refused: a bare quote would end the text', 'console.log(JSON.stringify({ a: "xy" }));', 0, '{"a":"x"y"}', undefined)
refuses('refused: a count of parsed rows', 'const o = JSON.parse("[1,2]");\nconsole.log(o.length);', 0, 5, /count/)
refuses('refused: one number shown twice in one clone', 'const a = structuredClone({ n: 2 });\nconsole.log(a.n + "/" + a.n);', 0, '2/3', undefined)

// ---- exactly like the browser's own ----
const say = 'const say = f => { try { const r = f(); console.log(typeof r === "string" ? r : JSON.stringify(r) + "|" + typeof r) } catch (e) { console.log(e.name + ": " + e.message) } };\n'
agrees('same errors: parse', say + ['""', '"{"', '"[1,]"', '"{\\"a\\":01}"', '"nul"', '"[1] x"', 'undefined', 'null', '5', '"\\"a\\nb\\""', 'Symbol("x")', '[7]', '{}', '"-"', '"\\"\\\\x\\""'].map(x => `say(() => JSON.parse(${x}));`).join('\n') + '\nsay(() => JSON.parse());')
agrees('same errors: stringify', say + 'const o = { a: { n: 1 } }; o.a.up = o;\nclass Z { constructor() { this.me = this } }\nsay(() => JSON.stringify(o)); say(() => JSON.stringify(new Z())); say(() => JSON.stringify([5n])); say(() => JSON.stringify({ toJSON() { throw new Error("no") } })); say(() => JSON.stringify(o, ["a", "up"]));')
agrees('same: odd values', say + 'const s = Symbol("q");\n' + ['undefined', '() => 1', 's', '[undefined, () => 1, s, NaN, -0, Infinity, 1e21, 1e-7]', '{ a: undefined, [s]: 1, b: new Date(0), c: new Map([[1, 2]]), d: /x/, e: null, f: new Number(3), g: new String("q"), h: Object(true) }', '"\\ud800 \\u2028 \\u0007 é"', '"\\ud83d" + "\\ude00"', 'Object.create({ z: 1 }, { y: { value: 2 }, x: { value: 3, enumerable: true } })', '[, 1]', '-0', 'NaN'].map(x => `say(() => JSON.stringify(${x})); say(() => JSON.stringify(${x}, null, 1)); say(() => JSON.stringify(${x}, null, "--")); say(() => JSON.stringify([${x}], ["a", "b", "y", 1, "1"]));`).join('\n'))
agrees('same: __proto__, number keys and equal keys', 'const o = JSON.parse(\'{"b":1,"2":"x","__proto__":{"q":5},"1":"y","b":{"c":3},"b":{"d":4,"c":3}}\');\nconsole.log(Object.keys(o).join(), Object.getPrototypeOf(o) === Object.prototype, o["__proto__"].q, o.q, o.b.c + o.b.d, JSON.stringify(o));\nconst c = structuredClone(o);\nconsole.log(Object.keys(c).join(), Object.getPrototypeOf(c) === Object.prototype, JSON.stringify(c));')
agrees('same: what a reviver is given', 'const seen = [];\nconst t = \'{"a":1.0,"b":[2,"x\\\\n",null,true],"c":{"d":1e2},"e":5,"f":[1]}\';\nconst r = JSON.parse(t, function (k, v, ctx) {\n  seen.push([k, typeof v, arguments.length, ctx && ctx.source, ctx && Object.keys(ctx).length, Array.isArray(this)].join());\n  if (k === "a") { this.e = 6; this.f = [1, 9]; this.g = 1 }\n  if (k === "0") return undefined;\n  return v;\n});\nconsole.log(seen.join("\\n"));\nconsole.log(JSON.stringify(r), 0 in r.b, r.b.length);')
agrees('same: what a replacer is given, once each', 'const seen = [];\nconst o = { get g() { seen.push("get"); return 4 }, d: new Date(0), l: [1, { z: "q" }], n: { toJSON(k) { seen.push("json " + k); return 5 } } };\nconsole.log(JSON.stringify(o, function (k, v) { seen.push([k, typeof v, this === o].join()); return k === "l" ? [8] : v }));\nconsole.log(seen.join("\\n"));')
agrees('same: structuredClone of everything else', say.replace('JSON.stringify(r) + "|" + typeof r', 'Object.prototype.toString.call(r)') + 'class E2 extends Error {}\nclass M2 extends Map {}\nclass A2 extends Array {}\nclass T { get [Symbol.toStringTag]() { return "Tee" } n = 3 }\n' + ['new Map([[1, 2]])', 'new Set([1])', 'new Date(5)', '/a/g', 'new E2("x")', 'new M2([[1, 2]])', 'A2.of(1, 2)', 'new T()', 'new Uint8Array(3)', 'null', '5', '"s"', 'Object(5)', 'new Proxy({ a: 1 }, {})', '{ p: new Proxy([1], {}) }', 'Symbol("x")', 'new WeakMap()', '[1].values()', '(function* () {})()', '[, 1]', 'Promise.resolve(1)', 'Object.create(null)'].map(x => `say(() => structuredClone(${x}));`).join('\n') + '\nsay(() => structuredClone());\ntry { structuredClone({ a: [() => 1] }) } catch (e) { console.log(e.name) }\nconst b = new ArrayBuffer(8), c = structuredClone({ b, n: 1 }, { transfer: [b] });\nconsole.log(b.byteLength, c.b.byteLength, c.n);\nconst e = structuredClone(new E2("why"));\nconsole.log(e.message, e instanceof E2, e instanceof Error);\nlet hits = 0;\nconst g = structuredClone({ get x() { return ++hits } });\nconsole.log(g.x, hits);\nconst a = [1, , 3]; a.extra = "e";\nconst d = structuredClone(a);\nconsole.log(1 in d, d.length, d.extra);')
agrees('same: shared parts stay shared', 'const p = { n: 1 }, c = structuredClone({ a: p, b: p, l: [p] });\nconsole.log(c.a === c.b, c.l[0] === c.a, c.a === p);\nc.a.n++;\nconsole.log(c.b.n, p.n);')

test('random JSON: same result as plain, and every edit of a value is right', () => {
  let s = 11; const R = n => (s = (s * 48271) % 2147483647) % n
  const word = () => Array.from({ length: R(5) }, () => ['a', 'B', ' ', '"', '\\', '\n', 'é', '😀', '\u0001', '/', '5', '\ud800'][R(12)]).join('')
  const num = () => ['0', '-0', '7', '-3.25', '1e3', '2E-2', '12345678901234567890', '1.50', '1e400'][R(9)]
  const quote = w => { let q = JSON.stringify(w); if (R(3) === 0) q = q.replace(/[aB5]/g, c => '\\u00' + c.charCodeAt(0).toString(16)).replace(/\//g, '\\/'); return q }
  const gap = () => ['', '', ' ', '\n\t'][R(4)]
  const json = d => { const k = R(d ? 8 : 5); if (k < 2) return num(); if (k < 4) return quote(word()); if (k === 4) return ['true', 'false', 'null'][R(3)]
    const items = Array.from({ length: R(4) }, () => gap() + (k < 6 ? '' : quote(['a', 'b', '1', '__proto__', '', word()][R(6)]) + gap() + ':') + gap() + json(d - 1) + gap()); return k < 6 ? '[' + items + ']' : '{' + items + '}' }
  let tried = 0, right = 0
  for (let i = 0; i < 500; i++) {
    const t = json(3), src = `const t = ${JSON.stringify(t)};\nconst v = JSON.parse(t);\nconsole.log(v, JSON.parse(t, (k, x) => x), JSON.stringify(v), JSON.stringify(v, ["b", "a", "1"], 2), structuredClone(v), JSON.parse(JSON.stringify(v)));\nconst all = [];\n(function go(x) { if (typeof x === "object" && x) Object.keys(x).forEach(k => go(x[k])); else if (typeof x === "string" || typeof x === "number") all.push(x) })(structuredClone(JSON.parse(JSON.stringify(v))));\nall.forEach(x => console.log(x));`
    const p = run(src); assert.equal(p.error, null, t); assert.equal(p.mismatch(), null, t)
    const outs = p.logged.slice(6); if (!outs.length) continue
    const j = R(outs.length), was = outs[j].value, want = typeof was === 'number' ? R(100) + 0.5 : 'x' + word(); if (was === want) continue
    tried++; const r = p.edit(6 + j, want); if (!r.ok) { assert.equal(was, '', r.reason); continue } // Empty text has no place of its own once it is joined into JSON.
    right++; assert.equal(plain(r.source)[6 + j], want, r.source)
  }
  console.log(`  random JSON: ${right} of ${tried} edits accepted and correct`); assert.ok(right > 300)
})
test('large JSON is quick', () => {
  const rows = JSON.stringify(Array.from({ length: 20000 }, (_, i) => ({ id: i, name: 'row "' + i + '"', v: i / 7, on: true }))), t = Date.now()
  const p = run(`const l = JSON.parse(${JSON.stringify(rows)});\nconst c = JSON.parse(JSON.stringify(structuredClone(l)));\nconsole.log(c[19999].v);`)
  const ms = Date.now() - t; console.log(`  ${(rows.length / 1e6).toFixed(1)} MB: ${ms} ms`)
  assert.equal(p.error, null); assert.equal(p.logged[0].value, 19999 / 7); assert.ok(ms < 8000, ms + ' ms')
})
