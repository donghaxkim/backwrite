// Reasons that claimed more than was known, and values that built-ins used to lose. Each with its opposite.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
const same = src => { const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); return p }
const works = (name, src, to, change, i = 0) => test('works: ' + name, () => { const r = same(src).edit(i, to); assert.equal(r.ok, true, r.reason); assert.equal(String(plain(r.source)[i]), String(to)); assert.ok(r.source.includes(change), r.source) })
const says = (name, src, to, kind, reason, i = 0) => test('says: ' + name, () => { const r = same(src).edit(i, to); assert.equal(r.ok, false, r.source); assert.match(r.reason, reason); assert.equal(r.kind, kind) })

// ---- true reasons ----
works('a hexadecimal number', 'const n = 0x1f2e;\nconsole.log("0x" + n.toString(16));', '0x1f2f', '0x1f2f')
says('a hexadecimal number is a number', 'const mix = s => [...s].reduce((a, c) => (a * 31 ^ c.charCodeAt(0)) >>> 0, 7);\nconsole.log("0x" + mix("salt").toString(16));', '0x1abcde', 'none', /found no single number or text/)
says('a word is not', 'const n = 0x1f2e;\nconsole.log("0x" + n.toString(16));', '0xwhy', 'number', /needs a number/)
says('today, moved', 'const d = new Date();\nd.setFullYear(2015, 5, 3);\nconsole.log(d.toISOString().slice(0, 10));', '2016-06-03', 'date', /starts as the current date and time, `new Date\(\)` \(line 1\), and the code then changes it/)
says('today as it is', 'const d = new Date();\nconsole.log(d.toISOString().slice(0, 10));', '2016-06-03', 'date', /comes from the current date and time/)
says('letters that a loop makes', 'for (let j = 1; j < 3; j++) console.log("key " + [2, 5].map(x => String.fromCharCode(64 + x * j)).join("") + "!");', 'key Zed!', 'several', /^(?!.*This number)/)
says('a rest that rounding left', 'const list = [0.1, 0.2, -0.3];\nconsole.log(list.reduce((a, b) => a + b));', 5.551115123125784e-17, 'none', /as good as 0/)
says('an average is more than a count', 'const mid = l => l.reduce((a, b) => a + b) / l.length;\nconsole.log("mid " + mid([4, 5, 9].map(x => x % 2)).toFixed(3));', 'mid 7', 'count', /count of `l` \(line 1\), and from numbers in your code as well/)
says('a count alone', 'const l = [4, 5];\nconsole.log(l.length * 2);', 7, 'count', /changes when there are more or fewer/)
says('the name of a function', 'const lunch = () => 1;\nconsole.log(`run ${lunch.name}1`);', 'run dinner1', 'name', /name of a function/)
says('a name that JSON writes', 'const o = { width: 3 };\nconsole.log(JSON.stringify([o]));', '[{"height":3}]', 'name', /name of a property.*JSON\.stringify/)
works('a value beside it', 'const o = { width: "wide" };\nconsole.log(JSON.stringify([o]));', '[{"width":"slim"}]', '"slim"')
says('only the start of a sum is left', 'const need = [3, 5], have = [4, 4], got = [];\nfor (const n of need) { const k = Math.min(n, have[0]); have[0] -= k; got.push(k) }\nconsole.log(got.reduce((a, b) => a + b, 0));', 50, 'limit', /^(?!.*not written in your code)/)
says('the change goes further than the text typed', 'const n = 2;\nconst t = (n * n).toFixed(2);\nconsole.log(t + " of " + n);', '9.00 of 2', 'moved', /used in 2 parts.*9\.00 of 3/)

// ---- one right input that was missed ----
works('a class made from Date', 'class Day extends Date { show() { return this.getDate() + "/" + this.getFullYear() } }\nconsole.log(new Day("March 4, 2011 08:00").show());', '9/2011', 'March 9, 2011')
says('and its own today', 'class Day extends Date { show() { return "in " + this.getFullYear() } }\nconsole.log(new Day().show());', 'in 1990', 'date', /current date and time/)
works('through a sine', 'const at = 30;\nconsole.log(Math.asin(at / 100).toFixed(4));', '0.5236', 'at = 50')
works('near the edge of what asin takes', 'const long = 10;\nconsole.log(Math.asin(6 / long).toFixed(3));', '1.287', '6.25')
works('a price packed into bits', 'const lon = -20.25;\nconst n = BigInt(Math.floor(lon * 100 + 18000)), a = Number(n >> 7n), b = Number(n & 127n);\nconst back = Number(BigInt(a) << 7n | BigInt(b));\nconsole.log(((back - 18000) / 100).toFixed(2));', '-95.50', '-95.5')
works('a numeral the program reads itself', 'const read = s => { let n = 0; for (const c of s) n = n * 2 + (c === "1" ? 1 : 0); return n };\nconsole.log("n=" + read("10011"));', 'n=22', '"10110"')
says('a list of votes is not one', 'const votes = "1011";\nlet yes = 0;\nfor (const v of votes) if (v === "1") yes++;\nconsole.log("yes: " + yes);', 'yes: 2', 'count', /count/)
test('nor is a check digit', () => { const r = same('const id = "101101";\nlet s = 0;\nfor (let i = 0; i < 6; i++) s += (id[i] === "1" ? 1 : 0) * (i % 2 ? 3 : 1);\nconsole.log("check " + (s % 10));').edit(0, 'check 7'); assert.match(r.source, /"101101"/) })
says('a seed does not become a fraction', 'const next = s => Number(String(s ** 2).substring(1, 5));\nconsole.log(next(3141));', 8659, 'none', /./)

// ---- through built-ins ----
works('Reflect.apply on a built-in', 'console.log(Reflect.apply(Math.floor, undefined, [6.5]));', 9, '[9]')
works('Reflect.apply on a function of the program', 'function f(a) { return this.k * a }\nconsole.log(Reflect.apply(f, { k: 3 }, [5]));', 21, '7')
works('a text method called on another text', 'console.log("".slice.call("sandwich", 4));', 'wish', 'sandwish')
test('Reflect.apply fails as it always did', () => {
  for (const x of ['Reflect.apply(1, null, [])', 'Reflect.apply(Math.max, null)', 'Reflect.apply(Math.max, null, 3)']) same(`try { console.log(${x}) } catch (e) { console.log(e.constructor.name, e.message) }`)
  assert.deepEqual(same('console.log(Reflect.apply(Math.max, null, { length: 2, 0: 4, 1: 9 }), Reflect.apply(function () { return arguments.length }, null, { length: "3" }));').logged.map(o => o.value), [9, 3])
})
works('toLocaleString of a text', 'console.log("7.50".toLocaleString("de"));', '8.50', '"8.50"')
works('toLocaleString of a list with a date', 'const l = [1, "a", new Date(Date.UTC(2001, 2, 4, 5))];\nconsole.log(l.toLocaleString("en", { timeZone: "UTC" }));', '1,b,3/4/2001, 5:00:00 AM', '"b"')
works('toLocaleString of a list: the date', 'const l = [1, "a", new Date(Date.UTC(2001, 2, 4, 5))];\nconsole.log(l.toLocaleString("en", { timeZone: "UTC" }));', '1,a,3/9/2001, 5:00:00 AM', '2, 9')
test('an item with a toLocaleString of its own is asked once', () => { same('let n = 0;\nconst x = { toLocaleString() { return "x" + ++n } };\nconsole.log([1, x].toLocaleString(), n);') })
works('words from Intl.Segmenter', 'const s = new Intl.Segmenter("en", { granularity: "word" });\nconsole.log([...s.segment("two red hens")].filter(x => x.isWordLike).map(x => x.segment).join("|"));', 'two|big|hens', 'two big hens')
works('one at a time', 'const it = new Intl.Segmenter("en", { granularity: "word" }).segment("red hen")[Symbol.iterator]();\nconsole.log(it.next().value.segment);', 'blue', '"blue hen"')
test('Segmenter gives what it always gave', () => { same('const g = new Intl.Segmenter("en").segment("hé!");\nfor (const x of g) console.log(x.index, x.segment, x.input, Object.keys(x).join());\nconsole.log(g.containing(1).segment, g.containing(9), Object.prototype.toString.call(g[Symbol.iterator]()));') })
works('a Buffer from base64', 'const b = Buffer.from("cGVhcg==", "base64");\nconsole.log(b.toString());', 'plum', 'cGx1bQ==')
works('a Buffer to hex', 'console.log(Buffer.from("pear").toString("hex"));', '706c756d', '"plum"')
test('a Buffer that was written to is no longer that text', () => { const p = same('const b = Buffer.from("pear");\nb[0] = 98;\nconsole.log(b.toString());'); assert.equal(p.edit(0, 'plum').ok, false) })
works('the keys of a proxy', 'const p = new Proxy({ legs: 4, wings: 2 }, { ownKeys: t => Reflect.ownKeys(t).slice(0, 1) });\nconsole.log(Object.keys(p).join());', 'feet', '{ feet: 4')
test('a trap is not asked more often than before', () => { same('let n = 0;\nconst p = new Proxy({ a: 1 }, { ownKeys(t) { n++; return ["a"] }, getOwnPropertyDescriptor(t, k) { n += 10; return Reflect.getOwnPropertyDescriptor(t, k) } });\nconsole.log(Object.keys(p).join(), n);') })
