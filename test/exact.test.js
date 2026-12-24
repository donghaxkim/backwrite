// Numbers and text that JavaScript keeps in its own forms: BigInt, bytes, letter codes, symbols, patterns, sums written
// as text, and what a method added to String.prototype sees as `this`. Every accepted edit is checked by running the new
// source plainly, and refusals must leave the source alone.
import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
/** `want` is a piece of the new code; a RegExp is what a refusal must say. */
function edits(name, src, ...tries) {
  test(name, () => {
    const shown = plain(src), p = run(src)
    assert.equal(p.error, null, String(p.error?.stack)); assert.equal(p.mismatch(), null); assert.deepEqual(p.logged.map(o => String(o.value)), shown.map(String))
    for (const [i, to, want] of tries) {
      const r = run(src).edit(i, to)
      if (want instanceof RegExp) { assert.equal(r.ok, false, r.source); assert.equal(r.source, src); assert.match(r.reason, want); continue }
      assert.ok(r.ok, `${shown[i]} => ${to}: ${r.reason}`); assert.equal(String(plain(r.source)[i]), String(to)); assert.ok(r.source.includes(want), r.source)
    }
  })
}
const none = /No single number or text/, log = xs => xs.map(x => `console.log(${x});`).join('\n')

// ---- BigInt ----
edits('big numbers are exact', 'const a = 9007199254740993n, b = 10n;\n' + log(['a', 'a * b', 'a + b', 'a - b', 'a / b', 'a % b', '-a', 'b ** 20n', '`${a}!`']),
  [0, '9007199254740995', '9007199254740995n'], [1, '90071992547409950', '9007199254740995n'], [1, '90071992547409951', none], [2, '9007199254741004', '9007199254740994n'], [3, '9007199254740984', '9007199254740994n'],
  [6, '-9007199254740995', '9007199254740995n'], [7, '1000000000000000000000', '21n'], [8, '12345678901234567890!', 'a = 12345678901234567890n'], [0, '1.5', /whole number/], [0, 'word', /whole number/])
edits('powers and shifts', log(['2n ** 64n', '(1n << 20n) - 1n', '2n ** 64n / 3n', '-7n % 4n', '5n & 7n', '~5n', '5n ^ 1n']), [0, '36893488147419103232', '65n'], [0, '5', none], [1, '2097151', '21n'], [3, '-2', '-6n'], [5, '-9', '8n'], [6, '8', '9n'])
edits('big numbers as text', 'const n = 1_234_567n, h = 0xffn;\n' + log(['n.toString()', 'n.toLocaleString("en-US")', 'n.toLocaleString("de-DE")', 'h.toString(16)', 'n.toString().length', 'String(h).padStart(5, "0")', 'n.toString().replace(/\\B(?=(\\d{3})+$)/g, " ")']),
  [0, '7654321', '7_654_321n'], [1, '1,234,999', '1_234_999n'], [2, '1.234.999', '1_234_999n'], [3, 'fe', '0xfen'], [5, '00254', '0xfen'], [6, '1 234 999', '1_234_999n'])
edits('to and from ordinary numbers', 'const seed = 41, t = "0x1F", b = BigInt(seed), c = BigInt(t);\n' + log(['b * 2n', 'Number(b) / 2', 'c + 1n', 'BigInt.asUintN(8, 300n)', 'BigInt.asIntN(8, 200n)', 'parseInt(b) + 1']), [0, '84', 'seed = 42'], [0, '83', none], [1, '21.5', 'seed = 43'], [2, '33', '0x20'], [3, '45', '301n'], [4, '-55', '201n'], [5, '43', 'seed = 42'])
edits('counting and adding up big numbers', 'let f = 1n; for (let i = 1n; i <= 5n; i++) f *= i;\nconst fees = [10n, 20n, 30n]; let sum = 0n; for (const x of fees) sum += x;\nlet k = 3n; k++; ++k;\n' + log(['f', 'sum', 'k', 'typeof k', 'k === 5n', 'k == 5', '[3n, 1n].sort().join()']), [1, '61', '31n'], [2, '9', '7n'], [3, 'number', /what kind of value/])
edits('errors stay the same', 'const tries = [() => 1n + 1, () => +1n, () => Math.max(1n), () => BigInt(1.5), () => BigInt("x"), () => JSON.stringify({ a: 1n }), () => 1n >>> 0n, () => 1n / 0n, () => Math.pow(2n, 2n)];\nfor (const f of tries) try { console.log(String(f())) } catch (e) { console.log(e.name + ": " + e.message) }', [0, 'x', /./])
edits('a number that was mixed for too long', 'let x = 5n;\nfor (let i = 0; i < 300; i++) x = (x * x + x + 3n) % 1000003n;\nconsole.log(Number(x) + 0);\nconsole.log(x);', [0, '9', /so many steps|No single/], [1, '9', /so many steps|No single/])
edits('big numbers in lists of bytes', 'const b = new BigInt64Array(2);\nb[0] = 611879395362n; b.set([100n], 1);\n' + log(['b[0]', 'b[1] * 2n', 'b.byteLength', 'b.byteOffset']), [0, '7', '= 7n'], [1, '300', '150n'], [2, '24', 'Array(3)'], [0, '9223372036854775808', /only holds whole numbers from -9223372036854775808 to 9223372036854775807/], [3, '8', /JavaScript works out by itself/])

// ---- bytes ----
edits('a view on a buffer', 'const buffer = new ArrayBuffer(16), v = new DataView(buffer);\nv.setInt16(1, 32000); v.setFloat64(4, 2.5, true); v.setUint8(12, 200);\n' + log(['v.getInt16(1)', 'v.getFloat64(4, true) * 2', 'v.getUint8(12)', 'new Uint8Array(buffer)[12]', 'v.getInt8(12)', 'new DataView(buffer, 12, 4).byteOffset', 'new Uint8Array(buffer, 2).byteLength', 'new Uint16Array(3).byteLength']),
  [0, '500', '1, 500)'], [0, '40000', /Int16, which only holds whole numbers from -32768 to 32767/], [1, '7', '3.5'], [2, '256', /Uint8/], [3, '201', '201)'], [4, '-55', '201)'], [5, '13', /makes the program fail: /], [5, '8', '8, 4)'], [6, '15', 'ArrayBuffer(17)'], [7, '8', 'Uint16Array(4)'])
edits('bytes that were written over', 'const v = new DataView(new ArrayBuffer(8));\nv.setUint32(0, 7); v.setUint8(3, 9); v.setUint16(4, 258);\n' + log(['v.getUint32(0)', 'v.getUint8(3)', 'v.getUint16(4)', 'v.getUint32(2)', 'new DataView(v.buffer.slice(4)).getUint16(0)']), [1, '11', '3, 11)'], [0, '12', '3, 12)'], [2, '300', '4, 300)'], [4, '300', '4, 300)'])
edits('atomics', 'const u = new Uint8Array(new SharedArrayBuffer(4));\nu[0] = 7;\n' + log(['Atomics.add(u, 0, 2)', 'Atomics.load(u, 0)', 'Atomics.exchange(u, 0, 30)', 'Atomics.compareExchange(u, 0, 30, 40)', 'u[0]', 'Atomics.store(u, 1, 5)', 'Atomics.compareExchange(u, 1, 9, 6)', 'u[1]']), [0, '8', '= 8'], [4, '41', '41)'], [5, '6', '1, 6)'], [7, '8', '1, 8)'])
edits('one byte after another', 'const u = new Uint8Array([10, 20, 30]), it = u.values(); it.next();\nconsole.log(it.next().value);\nfor (const [i, x] of u.entries()) console.log(i * 100 + x);\nconsole.log(Object.prototype.toString.call(it), [...it].length, u.toLocaleString("en-US"));', [0, '21', '21, 30'], [3, '231', '31]'], [6, '10,20,31', '31]'])
edits('lists as a language writes them', log(['new Uint32Array([500, 8123]).toLocaleString("en-US")', '[1234.5, "a", null, [2]].toLocaleString("en-US")', '[1234.5, "a", null].toLocaleString("de-DE")', '[1n, 20000n].toLocaleString("en-US")']), [0, '500,9,000', '9000]'], [2, '1.235,5,a,', '1235.5'], [3, '1,30,000', '30000n'])
edits('text as bytes', 'const e = new TextEncoder().encode("né!");\n' + log(['e[0]', 'e.length', 'new TextDecoder().decode(e)', 'new TextDecoder().decode(new Uint8Array([72, 105]))']), [0, '109', '"mé!"'], [2, 'né?', '"né?"'], [3, 'Ho', '111'])

// ---- letters ----
edits('the number of a letter', 'const s = "☃★♲", k = "b";\n' + log(['s.codePointAt(1)', 'k.charCodeAt(0) - 96', '"😀".codePointAt(0)', '"😀".charCodeAt(0)', '"ab".charCodeAt(9)', '"a".charCodeAt()']), [0, '9734', '"☃☆♲"'], [1, '5', 'k = "e"'], [1, '900', /no one letter/], [1, '2.5', /no one letter/], [2, '128513', '"😁"'], [5, '98', '"b"'])
edits('a cipher', 'const text = "HELLO", shift = 3;\nlet out = "";\nfor (let i = 0; i < text.length; i++) out += String.fromCharCode((text.charCodeAt(i) - 65 + shift) % 26 + 65);\nconsole.log(out);', [0, 'KHOOP', '"HELLM"'], [0, 'KHO', '"HEL"'])
edits('a checksum is not bent to fit', 'const s = "backwrite";\nlet h = 0, t = 0;\nfor (const c of s) { h = (h * 31 + c.charCodeAt(0)) | 0; t += c.charCodeAt(0); }\nconsole.log(h);\nconsole.log(t);', [0, '5', /./], [1, '960', /./])

// ---- made from text ----
edits('sums written as text', 'const price = { A: 1.5, B: 20 };\n' + log(['eval("2 + 2 * 3")', 'eval("A*2+B".replace(/[AB]/g, k => price[k]))', 'new Function("a", "b", "return a + b")(2, 6)', 'Function("return Math.max(3, 4) * 7")()', 'eval("var q = 3; q")', 'eval(5)', 'eval("\'ab\'")']), [0, '9', '2 + 2 * 3'.replace('2 +', '3 +')], [1, '24', 'B: 21'], [2, '9', '7)'], [3, '35', '5'], [4, '9', /can't work backwards/], [6, 'cd', "'cd'"])
edits('text is worked out once', 'let n = 0;\nconst f = new Function("g", "return g()");\nconsole.log(f(() => ++n), n);\nconsole.log(eval("(function () { return 7 })()"));', [1, '9', /count|./])
edits('symbols', 'const s = Symbol("desc");\n' + log(['s.description', 's.toString()', 'String(Symbol("a" + 1))', 'Symbol.for("foo").description', 'Symbol.keyFor(Symbol.for("foo"))', 'Symbol.iterator.description', 'String(Symbol().description)']), [0, 'name', '"name"'], [1, 'Symbol(name)', '"name"'], [2, 'Symbol(b1)', '"b"'], [3, 'bar', '"bar"'], [5, 'x', /always the same/])
edits('patterns', 'const r = new RegExp("ab+", "g");\n' + log(['r.source', 'r.flags', 'String(r)', '/xy/.source', 'r.test("zabb") && r.lastIndex']), [0, 'abc', '"abc"'], [1, 'gi', '"gi"'], [2, '/cd/g', '"cd"'], [3, 'z', /doesn't change patterns/], [4, '9', /goes on searching/])

// ---- languages ----
edits('what a locale says', 'const l = new Intl.Locale("ko", { region: "KR", hourCycle: "h23" }), j = new Intl.Locale("ja-JP-u-hc-h12"), o = new Intl.NumberFormat("de-DE").resolvedOptions();\n' + log(['l.hourCycle', 'l.baseName', 'j.hourCycle', 'o.locale', 'o.numberingSystem']), [0, 'h12', '"h12"'], [1, 'ko-US', '"US"'], [2, 'h23', 'hc-h23'], [3, 'fr-FR', '"fr-FR"'], [4, 'x', /filled this in/])
edits('names of places', 'const d = new Intl.DisplayNames(["en"], { type: "region" });\nconsole.log(d.of("US"));', [0, 'Canada', '"CA"'], [0, 'Zebra', none])
edits('a shown value in parts', 'const p = new Intl.RelativeTimeFormat("en").formatToParts(10, "seconds"), q = new Intl.NumberFormat("en").formatToParts(1234.5);\n' + log(['p[1].value', 'q[0].value', 'q[2].value', 'q.at(-1).value', 'q.map(x => x.value).join("")']), [0, '11', '(11,'], [1, '2', '2234.5'], [2, '235', '1235.5'], [3, '7', '1234.7'])

// ---- `this` around a text or a number ----
edits('methods added to text', 'String.prototype.times = function (n) { return new Array(1 + (n || 0)).join(this) };\nString.prototype.back = function () { "use strict"; return this.split("").reverse().join("") + typeof this };\nNumber.prototype.twice = function () { return this * 2 + typeof this };\nString.prototype.cap = function () { return this[0].toUpperCase() + this.slice(1) };\nString.prototype.each = function (f) { for (const c of this) f(c) };\nclass A { static of(x) { return x.me() } }\nString.prototype.me = function () { return this };\nconsole.log("ha".times(3)); console.log("abc".back()); console.log((4).twice()); console.log("bob".cap()); "xy".each(c => console.log(c));\nconsole.log("q".me() + "r", typeof "q".me(), "q".me() instanceof String, "q".me() === "q", new Number(5) + 1);',
  [0, 'hohoho', '"ho"'], [1, 'xbastring', '"abx"'], [2, '10object', '(5)'], [3, 'Rob', '"rob"'], [5, 'z', '"xz"'], [6, 'sr', '"s"'], [10, '9', 'Number(8)'])

// ---- positions and other things with nothing to change ----
edits('positions say so', 'const s = "table football", a = [3, 5, 7], k = a.keys(); k.next();\n' + log(['s.indexOf("foo")', 'a.findLastIndex(x => x > 3)', 's.search(/zz/)', '/foo/.exec(s).index', 'k.next().value', '`at ${a.indexOf(7) + 1}`', 'new Uint8Array(a).indexOf(5)']),
  [0, '7', /where `"foo"` was found in `s`/], [1, '0', /last item that passes/], [2, '3', /-1 that means `\/zz\/` was not found/], [3, '1', /where the pattern was found/], [4, '4', /a position in `a`/], [5, 'at 9', /where `7` was found in `a`/], [6, '2', /where `5` was found/])
edits('things that are always the same', 'try { null.x } catch (e) { console.log(e.message) }\ntry { throw new Error("mine") } catch (e) { console.log(e.message) }\nconsole.log(Number.MAX_SAFE_INTEGER);\nconsole.log(typeof []);', [0, 'x', /JavaScript's own error message/], [1, 'yours', '"yours"'], [2, '5', /always the same/], [3, 'array', /what kind of value/])
edits('the other half of the hyperbolic functions', log(['Math.acosh(2.5)', 'Math.asinh(0)', 'Math.imul(3, 4)', 'Math.clz32(1)']), [0, '2', '3.76'], [1, '1', '1.17'], [2, '20', '5'])
