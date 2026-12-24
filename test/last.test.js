// Edits that were refused for a false reason, and changes that only looked right. Each rule is tried in both directions.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
const same = src => { const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); return p }
const works = (name, src, to, change, i = 0) => test('works: ' + name, () => { const r = same(src).edit(i, to); assert.equal(r.ok, true, r.reason); assert.equal(String(plain(r.source)[i]), String(to)); assert.ok(r.source.includes(change), r.source) })
/** `pick` is the literal that is offered instead; null means that nothing is. */
const says = (name, src, to, kind, reason, pick = null, i = 0) => test('says: ' + name, () => {
  const p = same(src), r = p.edit(i, to); assert.equal(r.ok, false, r.source); assert.match(r.reason, reason); assert.equal(r.kind, kind); assert.equal(r.source, src)
  if (pick === null) return assert.equal(r.choices?.length || 0, 0)
  const q = r.program.edit(i, to, { pick: r.choices.findIndex(c => c.before === pick) }); assert.ok(q.ok, q.reason); assert.equal(String(plain(q.source)[i]), String(to))
})

// ---- written in the code, so nothing is missing ----
works('true in a sum', 'console.log(7 - true);', 9, '10 - true')
works('null in a sum', 'console.log(null + 7);', 9, 'null + 9')
says('a check in a sum', 'const l = [1, 2];\nconsole.log(7 - l.includes(2));', 9, 'comparison', /yes\/no answer/)
works('one step, written once', 'let n = 4;\nn++;\nconsole.log(n);', 9, 'n = 8')
works('one step from 1', 'let n = 1;\nn = (n++, n);\nconsole.log(n);', 5, 'n = 4')
works('one step written as a sum', 'let n = 1;\nn += 1;\nconsole.log(n);', 5, 'n = 4')
works('a step inside a function, on its own argument', 'const up = n => { n++; return n };\nconsole.log(up(6));', 9, 'up(8)')
says('a step in a loop is a count', 'let n = 1;\nfor (const x of [5, 6]) n++;\nconsole.log(n);', 9, 'count', /kept by `n\+\+`/)
says('and in a function that is called again', 'let n = 1;\nconst hit = () => { n++ };\nhit(); hit();\nconsole.log(n);', 9, 'count', /kept by `n\+\+`/)
says('and a var in a loop', 'var n;\nfor (const x of [5, 6]) { var n = n || 1; n++ }\nconsole.log(n);', 9, 'count', /kept by `n\+\+`/)
says('steps from 0 count', 'let n = 0;\nif (Math.PI > 3) n++;\nif (Math.PI > 2) n += 1;\nconsole.log(n);', 9, 'count', /count/)

// ---- where a loop starts ----
says('the first number that a loop shows', 'for (let i = 10; i > 7; --i) console.log(i);', 11, 'formula', /`10` \(line 1\), where the loop starts to count `i`/, '10')
says('not the second', 'for (let i = 10; i > 7; --i) console.log(i);', 11, 'count', /kept by `--i`/, null, 1)
test('a start that is locked is not offered', () => { const r = run('for (let i = 10; i > 7; --i) console.log(i);', { locked: () => true }).edit(0, 11); assert.equal(r.ok, false); assert.equal(r.choices, undefined) })

// ---- numbers that can't be ----
says('too large', 'console.log(1.5e308);', '1.5e+400', 'number', /larger than the largest number/)
says('too close to 0', 'console.log(1.5e-300);', '1.5e-400', 'number', /closer to 0 than any number/)
says('not one number', 'console.log(12);', '1,2,3', 'number', /can't read “1,2,3” as one/)
says('a word', 'console.log(12);', 'twelve', 'number', /needs a number/)
says('one leftover for another', 'const y = (a, r) => Math.sin(a) * r;\nconsole.log(y(Math.PI, 10));', '1.2246467991473533e-30', 'none', /as good as 0/)
works('a small number that is meant', 'const a = 2e-13;\nconsole.log(a * 2);', '6e-13', '3e-13')
test('a leftover can become a real number', () => { const r = same('console.log(0.1 + 0.2 - 0.3);').edit(0, 1); assert.ok(r.ok, r.reason) })

// ---- what is said ----
test('a check that turns: what it then reads', () => { const r = same('const n = "123";\nconst ok = s => s.length === 3 && s < "2" ? "yes" : "no";\nconsole.log(n + " " + ok(n));').edit(0, '723 yes'); assert.equal(r.kind, 'branch'); assert.match(r.reason, /to “723” turns .* false\. Then different code runs, and this reads “723 no”/); assert.equal(r.choices[0].reads, '723 no') })
test('names inside a calculation are not named as parts', () => { const r = same('let n = 7, s = "";\ns += n;\ns += ".";\nn *= 10;\ns += n;\nconsole.log(s);').edit(0, '8.95'); assert.equal(r.kind, 'several'); assert.doesNotMatch(r.reason, /`s`|`n`/) })
const ago = 'const f = new Intl.RelativeTimeFormat("en");\nconsole.log("seen " + f.format(-1, "day"));'
test('the words that follow from a number', () => {
  const r = same(ago).edit(0, 'seen 4 day ago'); assert.equal(r.ok, false); assert.match(r.reason, /the code writes “4 days ago”/); assert.equal(r.choices[0].reads, 'seen 4 days ago')
  const q = r.program.edit(0, 'seen 4 day ago', { pick: 0 }); assert.ok(q.ok); assert.equal(plain(q.source)[0], 'seen 4 days ago')
})
works('typed as the code writes it', ago, 'seen 4 days ago', '-4')
test('nothing is offered for another word', () => { const r = same(ago).edit(0, 'seen 1 moon ago'); assert.equal(r.ok, false); assert.equal(r.choices, undefined) })

// ---- dates in JSON ----
const at = 'const d = new Date(Date.UTC(2011, 4, 6, 7, 8, 9));\n'
works('a date in JSON', at + 'console.log(JSON.stringify({ d, l: [d] }.l));', '["2011-05-06T07:08:30.000Z"]', '8, 30)')
works('a date in JSON, through a function', at + 'console.log(JSON.stringify([d], (k, v) => typeof v === "string" ? v.slice(0, 10) : v));', '["2011-05-09"]', '4, 9,')
test('a date in JSON is asked for no more than before', () => { same('let n = 0;\nconst d = new Date(5), o = { get d() { n++; return d } }, e = new Date(6), g = new Date(NaN);\ne.toJSON = () => { n += 10; return "e" };\nconsole.log(JSON.stringify([o, e, g, new Proxy({ d }, { get: (t, k) => { n += 100; return t[k] }, getOwnPropertyDescriptor: (t, k) => { n += 1000; return Reflect.getOwnPropertyDescriptor(t, k) } })]), n);') })

// ---- numbers that only make sense whole ----
works('another whole number, where that does it too', 'console.log(Math.clz32(1));', 32, 'clz32(0)')
const choose = 'const ways = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r };\n'
says('next to how often a loop runs', choose + 'console.log(ways(5, 3));', 11, 'formula', /among whole numbers/)
works('a whole answer there', choose + 'console.log(ways(5, 3));', 20, 'ways(6, 3)')
says('in a remainder', 'console.log((5 * 7) % 100);', 36, 'formula', /only whole numbers make sense/, '7')
says('in bit arithmetic', 'console.log((5 * 3) & 255);', 16, 'formula', /only whole numbers make sense/, '3')
works('a whole answer in bit arithmetic', 'console.log((5 * 3) & 255);', 20, '5 * 4')
works('a fraction beside a remainder', 'const wrap = a => (a * 1 + 350) % 360;\nconsole.log(wrap(20));', 10.5, 'wrap(20.5)')
says('one of a grid of whole numbers', 'const g = [[31, 97, 14], [8, 53, 6]];\nlet most = 0;\nfor (const r of g) { const p = r[0] * r[1] * r[2]; if (p > most) most = p }\nconsole.log(most);', 42099, 'formula', /among whole numbers/)
works('one of a list written with fractions', 'const g = [31.0, 97.0, 14.0];\nconsole.log(Math.round(g[0] * g[1]) + g[2] * 0);', 3008, '97.03')
works('a price', 'const cart = [5, 3, 8];\nconsole.log(cart[0] * 2);', 11, '[5.5, 3, 8]')
works('a side', 'const area = (a, b) => a * b;\nconsole.log(area(5, 6));', 31, '6.2')
works('a fraction was asked for', 'const l = [4, 6, 8];\nconsole.log(l.reduce((a, b) => a + b, 0) / l.length);', 6.5, '9.5')
test('one of the data of an average', () => { const r = same('const l = [2, 4, 4, 4, 5, 5, 7, 9];\nconst m = l.reduce((a, b) => a + b, 0) / l.length;\nconsole.log(Math.sqrt(l.reduce((s, x) => s + (x - m) ** 2, 0) / l.length));').edit(0, 4); assert.ok(r.ok, r.reason) })
works('a rounded number may be a fraction', 'const n = 7.5;\nconsole.log((n * 2 | 0) + 0.5);', 21.5, '10.5')

// ---- captions with a name in them ----
const made = 'const o = {};\nif (Reflect.defineProperty(o, "part1", { value: 4 })) {\n  console.log("part1 is there");\n}\n'
says('a name that the code writes as a text', made, 'part2 is there', 'caption', /The program uses `"part1"` on line 2/, '"part1 is there"')
says('a name of a property', 'const o = { part1: 4 };\nconst n = Object.keys(o).length;\nconst k = n * 2;\nconsole.log("part1 is there");', 'part2 is there', 'caption', /The program uses `part1` on line 1/, '"part1 is there"')
works('a name that is there as well', 'const o = { part1: 4, part2: 5 };\nconsole.log("part1 is there");', 'part2 is there', '"part2 is there"')
works('a name only in captions', 'console.log("part1 is there");\nconsole.log("nothing in part1");', 'part2 is there', '"part2 is there"')
works('a word of it', made, 'part1 is here', '"part1 is here"')

// ---- neutral starts ----
const vowels = 'const vowels = s => {\n  const m = s.match(/[aeiou]/g);\n  if (m === null) {\n    return 0;\n  }\n  return m.length;\n};\n'
says('the 0 for nothing found', vowels + 'console.log(vowels("shy"));', 3, 'formula', /`0` \(line 4\), which is used when `m === null` is true/, '0')
says('a special case', 'const half = n => { if (n === 1) return 1; return Math.floor(n / 2) };\nconsole.log(half(1));', 2, 'formula', /used when `n === 1` is true/, '1')
works('one of two answers that were chosen', 'const fee = t => { if (t > 50) return 0; return 5 };\nconsole.log(fee(80));', 2, 'return 2')
works('a 1 behind another check', 'const rate = (kind, x) => { if (kind === "flat") return 1; return x / 2 };\nconsole.log(rate("flat", 3));', 2, 'return 2')
const row = 'class Row {\n  constructor() { this.at = 0; this.all = [4, 5, 6] }\n  next() { this.at += 1; return this.all[this.at] }\n}\nconst r = new Row();\nconsole.log("at " + r.at);\nr.next();'
says('a place in a list', row, 'at 1', 'formula', /where `at` starts as a place in `this\.all`/, '0')
works('a field that is no place', 'class Jar { constructor() { this.sum = 0 } add(x) { this.sum += x } }\nconst j = new Jar();\nconsole.log("holds " + j.sum);\nj.add(3);', 'holds 7', 'this.sum = 7')
says('names that a loop makes from each other', 'let [a, b] = [0, 1];\nfor (let i = 0; i < 9; i++) [a, b] = [b, a + b];\nconsole.log(b);', 110, 'formula', /which `b` begins from/, '1')
works('names that are shown as they are', 'let [a, b] = [0, 1];\nconsole.log(b);\nfor (let i = 0; i < 9; i++) [a, b] = [b, a + b];', 3, '[0, 3]')
says('where a largest one starts', 'let most = 0;\nfor (const w of ["ab", "abc"]) most = Math.max(most, w.length);\nconsole.log(most);', 9, 'count', /number of letters in `w`/)
says('the same with nothing lost', 'const g = [[31, 97], [7, 53]];\nlet most = 0;\nfor (const [a, b] of g) most = Math.max(most, a * b);\nconsole.log(most);', 3009, 'formula', /whole numbers/)
