import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
// Exact edits that nobody would make: captions that would contradict the code, neutral starts, bent formulas and tables.
// The rules are in src/caption.js, src/neutral.js and src/honest.js. `pick`: a person may still mean it, so it is offered.
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
const refuses = (name, src, i, value, says, pick, line) => test('refused: ' + name, () => {
  const p = run(src), r = p.edit(i, value)
  assert.equal(r.ok, false, r.source); assert.match(r.reason, says); assert.equal(r.source, src); if (line) assert.equal(r.where.line, line)
  if (!pick) return
  const q = run(src).edit(i, value, { pick: r.choices.findIndex(c => c.before === pick) })
  assert.ok(q.ok, q.reason); assert.equal(String(plain(q.source)[i]), String(value))
})
const allows = (name, src, i, value, has, opts) => test('fair: ' + name, () => {
  const r = run(src, opts).edit(i, value)
  assert.ok(r.ok, r.reason); assert.ok(r.source.includes(has), r.source); assert.equal(String(plain(r.source)[i]), String(value))
})
const uses = x => new RegExp('only a caption. The program uses `' + x + '` on line')

// ---- captions ----
const loop = 'console.log("First 20 squares:");\nfor (let i = 1; i <= 20; i++) console.log(i * i);'
refuses('a heading over a loop', loop, 0, 'First 21 squares:', uses('20'), '"First 20 squares:"', 2)
refuses('a heading in the same call', 'const top = (n, l) => l.slice(0, n);\nconsole.log("The first 3 letters: " + top(3, "abcdef"));', 0, 'The first 4 letters: abc', uses('3'))
refuses('a heading that names what it shows', 'const first12 = [...Array(12)].map((_, i) => i);\nconsole.log("First 12:", ...first12);', 0, 'First 13:', uses('12'))
refuses('a heading in a list of lines', 'const twice = (n, f) => Array.from({ length: n }, f);\nconsole.log(["After 15 throws:", twice(15, () => "x").join("")].join("\\n"));', 0, 'After 16 throws:\nxxxxxxxxxxxxxxx', uses('15'))
refuses('a check in words', 'const n = 0;\nconsole.log(n === 0 ? "Guests must be > 0" : "ok");', 0, 'Guests must be > 1', uses('0'))
refuses('a range that starts at 1', 'const range = (a, b) => a + b;\nconsole.log("Sum of [1..7]: " + range(1, 7));', 0, 'Sum of [2..7]: 8', uses('1'))
refuses('a name in the code', 'const shape2 = { area: () => "big" };\nconsole.log("shape2 is", shape2.area());', 0, 'shape3 is', uses('shape2'))
refuses('a date in the code', 'const days = (a, b) => (Date.parse(b) - Date.parse(a)) / 864e5;\nconsole.log("From 2021-10-27 on:", days("2021-10-27", "2021-10-30"));', 0, 'From 2022-10-27 on:', uses("\"2021-10-27\""))
refuses('text around a value', 'const l = [3, 16, 18];\nconsole.log(`${l.filter(x => x >= 15).length} of them are >= 15`);', 0, '2 of them are >= 30', uses('15'), ' of them are >= 15')
refuses('twenty, counted from 0', 'console.log("First 20 squares:");\nfor (let i = 0; i <= 19; i++) console.log(i * i);', 0, 'First 21 squares:', uses('i <= 19'))
refuses('the start of a range that the code ends', 'const take = (n, l) => l.slice(0, n);\nconst l = Array.from({ length: 40 }, (_, i) => i * i);\nconsole.log("Squares 1-30: " + take(30, l).length);', 0, 'Squares 2-30: 30', uses('30'))
allows('any word of a caption', loop, 0, 'First 20 numbers:', '"First 20 numbers:"')
allows('a word and the number', loop, 0, 'The first 21 squares:', '"The first 21 squares:"')
allows('a caption that was out of date', 'console.log("First 10 squares:");\nfor (let i = 1; i <= 20; i++) console.log(i * i);', 0, 'First 20 squares:', '"First 20 squares:"')
allows('a number that the code does not have', 'console.log("Chapter 12: numbers");\nconsole.log(7 + 1);', 0, 'Chapter 13: numbers', 'Chapter 13')
allows('a step beside a loop from 1', 'console.log("Step 1:");\nfor (let i = 1; i <= 3; i++) console.log(i);', 0, 'Step 2:', '"Step 2:"')
allows('a test number beside the same number', 'console.log("Test 3:", Math.max(3, 4));', 0, 'Test 5:', '"Test 5:"')
allows('the name of a product', 'const cakes = [{ name: "Cupcakes (6 Pack)", price: 6 }];\nfor (const c of cakes) console.log(c.name, c.price);', 0, 'Cupcakes (7 Pack)', '(7 Pack)')
allows('a name handed to a function', 'const show = (name, price) => { console.log(name); console.log(price); };\nshow("Screen 24 inch", 24);', 0, 'Screen 27 inch', 'Screen 27 inch')
allows('a file name', 'const files = ["notes_10.txt", "b.txt"];\nconsole.log(files[0]);\nconsole.log(files.length * 10);', 0, 'notes_11.txt', 'notes_11')
allows('a size that is read later', 'const size = "1440x900 pixels";\nconst [w] = size.split("x");\nconsole.log(size);\nconsole.log(w - 1440);', 0, '1441x900 pixels', '"1441x900')
allows('a width in the layout', 'console.log("Room 20 is free".padEnd(20) + "|");', 0, 'Room 21 is free     |', 'Room 21')
allows('the number in the code is locked', loop, 0, 'First 21 squares:', 'First 21', { locked: l => l.value === 20 })
test('asking says that it is a caption', () => { const r = run(loop, { choose: 'ask' }).edit(0, 'First 21 squares:'); assert.equal(r.ask, true); assert.match(r.reason, uses('20')); assert.equal(r.choices.length, 1) })

// ---- neutral starts ----
const mean = 'const mean = l => l.length > 0 ? l.reduce((a, b) => a + b, 0) / l.length : 0;\nconsole.log(mean([]).toFixed(2));\nconsole.log(mean([4, 6]));'
refuses('the 0 for nothing to divide', mean, 0, '7.00', /`0` \(line 1\), which is used when `l\.length > 0` is false/, '0')
allows('a mean of something', mean, 1, 7, '[4, 10]')
allows('one of two chosen fees', 'const total = 80;\nconst fee = total > 50 ? 0 : 5;\nconsole.log(fee);', 0, 2, '? 2 : 5')
const floor = 'const bills = [];\nconst left = l => Math.max(0, l.length - 3);\nconsole.log(left(bills));'
refuses('the floor of a remainder', floor, 0, 7, /count of `l`/)
allows('what is left, not the floor', 'const bills = [70, 50];\nconst left = (n, l) => Math.max(0, n - l[0] - l[1]);\nconsole.log(left(100, bills));', 0, 7, 'Math.max(0,')
refuses('a floor that hides something', 'const owed = x => Math.max(0, -Math.abs(x));\nconsole.log(owed(4));', 0, 7, /`0` \(line 1\) in `Math\.max\(0, .*keep it from going below that/, '0')
allows('a floor that someone chose', 'const owed = x => Math.max(5, -Math.abs(x));\nconsole.log(owed(4));', 0, 7, 'Math.max(7,')
allows('a plain maximum', 'console.log(Math.max(0, -4));', 0, 7, '7')
const rows = 'const l = ["a", "b"];\nlet row = 1, i = 0;\nwhile (i < l.length) {\n  console.log(row + " " + l[i]);\n  i++;\n  row = 1 + row;\n}'
refuses('a row number', rows, 0, '2 a', /count|`1` \(line 2\), where `row` starts to count/)
allows('a counter that someone started at 100', rows.replace('row = 1,', 'row = 100,'), 0, '200 a', 'row = 200')
allows('a level that is not counted in a loop', 'let level = 1;\nconsole.log(level);\nlevel++;', 0, 5, 'level = 5')
const fold = 'const foldr = (f, a, xs) => xs.reduceRight((x, y) => f(y, x), a);\nconst split = (m, n) => {\n  const steps = []; let i = 1, x = n;\n  while (x <= m) { steps.push([i, x]); i += i; x += x; }\n  return foldr(([i, x], [q, r]) => x <= r ? [q + i, r - x] : [q, r], [0, m], steps);\n};\nconsole.log(JSON.stringify(split(100, 7)));'
allows('what was divided, not where the sum starts', fold, 0, '[15,2]', 'split(107, 7)')
refuses('the start of a curried fold', 'const fold = f => a => xs => xs.reduce(f, a);\nconst both = fold(([n, s], w) => [n, s + w])([1, ""])(["x", "y"]);\nconsole.log(both[0]);', 0, 3, /which `fold` begins from/, '1')
refuses('where a function stops calling itself', 'const row = n => {\n  if (n <= 1) return [1];\n  const up = row(n - 1);\n  return [0, ...up].map((x, i) => (up[i] || 0) + x);\n};\nconsole.log(row(1).join(" "));', 0, '2', /`1` \(line 2\), where `row` stops calling itself/, '1')
refuses('the first of a list that a function fills in', 'const row = (() => {\n  const seen = [[1], [1]];\n  return n => {\n    if (seen[n]) return seen[n];\n    const up = row(n - 1), next = [0, ...up];\n    seen[n] = next.map((x, i) => (up[i] || 0) + x);\n    return seen[n];\n  };\n})();\nconsole.log(row(1).join(" "));', 0, '2', /which `row` begins from/, '1')
allows('a result that a function gives back', 'const level = x => { if (x > 3) return 1; return 4; };\nconsole.log(level(5));', 0, 2, 'return 2')
allows('the start of a series that someone writes down', 'const fib = [0, 1];\nfor (let i = 2; i < 6; i++) fib[i] = fib[i - 1] + fib[i - 2];\nconsole.log(fib[1]);', 0, 3, '[0, 3]')

// ---- formulas, tables and prefixes ----
const dist = 'const far = (a, b) => Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));\nconsole.log([[3, 4]].map(p => far(...p))[0]);'
test('a whole power stays whole', () => { const r = run(dist).edit(0, 5.000001); if (r.ok) assert.match(r.source, /Math\.pow\(a, 2\).*Math\.pow\(b, 2\)/) })
refuses('the power 0', 'let a = 9;\na = JSON.parse("9");\nconsole.log((a **= 0));', 0, 2, /./)
allows('another whole power', 'console.log(10 ** 3);', 0, 10000, '10 ** 4')
refuses('next to nothing, then rounded', 'const next = s => (s * 1103515245 + 12345) & 0x7fffffff;\nconsole.log(next(0));', 0, 12346, /part of how the answer is worked out/, '12345')
refuses('a number that a function gives back, by its last digit', 'const part = n => [2, 1];\nlet t = 0;\nfor (let n = 20; n > 0; n--) { const [a, b] = part(n); t = b / (a + t); }\nconsole.log(t);', 0, 0.4142135623730952, /./)
refuses('a hexadecimal sign', 'const hex = n => "0x" + n.toString(16);\nconsole.log(hex(255));', 0, '1xff', /number in another notation/)
allows('another sign for hexadecimal', 'const hex = n => "0x" + n.toString(16);\nconsole.log(hex(255));', 0, '#ff', '"#"')
allows('a zoom of 0x', 'console.log("Zoom: 0x");', 0, 'Zoom: 2x', 'Zoom: 2x')
refuses('one of a set of digits', 'const set = "346789".split("");\nconsole.log(set[7 % 4] + "-");', 0, '5-', /table of letters or digits/)
const table = n => 'const worth = { ' + 'abcdefghijklmnopqrstuvwxyz'.slice(0, n).split('').map((c, i) => c + ': ' + (i % 9 + 2)).join(', ') + ' };\n'
const sum = 'let n = 0;\nfor (const c of "cab") n += worth[c];\nconsole.log(n);'
refuses('one of a long table', table(26) + sum, 0, 12, /one of the 26 numbers in `worth`/, '4')
allows('one of a short list of prices', table(5) + sum, 0, 12, 'b: 6')
allows('a number of a long table that is shown itself', table(26) + 'const k = "c";\nconsole.log(worth[k]);', 0, 12, 'c: 12')
allows('a long table that is shown elsewhere', table(26) + 'for (const c in worth) console.log(worth[c]);\nconsole.log(Object.entries(worth).length > 3);\nconst k = "c";\nconsole.log(worth[k] + 1);', 2, 12, 'c: 12')
