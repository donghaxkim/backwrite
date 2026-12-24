// Where each shown number comes from. The larger exam is in test/xray; this keeps the rules in place.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'
import { numbersIn } from '../src/xray.js'
import { all } from './xray/set.mjs'
const ray = (src, opts, how) => run(src, opts).xray(undefined, how), one = (src, i = 0, opts) => ray(src, opts).numbers[i]
const KIND = { t: 'typed', c: 'calculated', m: 'mixed', n: 'counted', r: 'random', d: 'date', o: 'outside', u: 'unknown' }

test('the exam: every number of every program without a page has the right kind, and no honest one gets a note', () => {
  for (const x of all.filter(x => !x.html)) {
    const r = ray(x.js); assert.equal(r.numbers.length, x.sees.length, x.id)
    r.numbers.forEach((n, i) => { const c = x.sees[i]; if (c !== '.') assert.equal(n.kind, KIND[c.toLowerCase()], `${x.id}: ${n.shows}`); if (c === c.toLowerCase()) assert.deepEqual(n.notes, [], `${x.id}: ${n.shows}`) })
  }
})
test('a typed-in number: its exact place, and what was tried', () => {
  const src = 'const items = [{ cost: 540 }, { cost: 220 }];\nconsole.log("Sum " + (items[0].cost + items[1].cost));\nconsole.log("Total: $900");', n = one(src, 1)
  assert.equal(n.kind, 'typed'); assert.equal(src.slice(n.from[0].start, n.from[0].end), '900'); assert.equal(n.from[0].line, 3); assert.equal(n.from[0].column, 22)
  assert.equal(n.moves.changed, 2); assert.match(n.says, /stayed the same when 2 other numbers/)
})
test('a calculated number: in words, with the line, and it moves', () => {
  const n = one('const rows = [{ qty: 3, price: 180 }, { qty: 2, price: 45 }];\nlet t = 0;\nfor (const r of rows) {\n  t += r.qty * r.price;\n}\nconsole.log(t);')
  assert.equal(n.formula, 'the sum of qty × price over 2 rows'); assert.equal(n.made.line, 4); assert.equal(n.from.length, 4); assert.equal(n.moves.moved, true)
  assert.equal(one('const a = [2, 4, 6]; console.log(a.reduce((x, y) => x + y) / a.length)').formula, 'the average of the 3 numbers in a')
  assert.equal(one('const m = { last: 40, now: 50 }; console.log(((m.now - m.last) / m.last * 100).toFixed(1) + "%")').formula, 'the change from last to now, in percent')
  assert.equal(one('const a = [2, 4]; console.log(a[1] - a[0])').formula, 'a[1] − a[0]')
  assert.equal(one('const p = 40, n = 3; console.log(Math.sqrt(p) * (n + 1))').formula, 'sqrt(p) × (n + 1)')
})
test('sums of different lengths are not called rows of the same thing', () => {
  assert.equal(one('const a = [{ v: 1 }, { v: 2 }, { v: 3 }], b = [{ v: 4 }, { v: 5 }], s = l => l.reduce((x, y) => x + y.v, 0); console.log(s(a) + s(b))').formula, '(the sum of v over 3 rows) + (the sum of v over 2 rows)')
})
test('chosen by a check: never called independent of what goes in', () => {
  const n = one('function f(x) { if (x === 5) return 42; return x * 2 }\nconst x = 5;\nconsole.log(f(x))')
  assert.equal(n.kind, 'typed'); assert.equal(n.checks[0].line, 1); assert.equal(n.checks[0].text, 'x === 5'); assert.equal(n.checks[0].else.shows, '10'); assert.equal(n.checks[0].else.kind, 'calculated')
  assert.match(n.says, /chosen by a check on line 1/); assert.match(n.says, /changes when `x`/); assert.doesNotMatch(n.says, /stayed the same/); assert.equal(n.notes[0].kind, 'instead')
  const s = one('const c = "a", t = [3, 5];\nswitch (c) {\n  case "a": console.log(9); break;\n  default: console.log(t[0] + t[1]);\n}'); assert.match(s.says, /`case` on line 3/)
})
test('honest checks get no note: steps in a price, an edge, an empty list', () => {
  for (const src of ['const q = 30; const off = q >= 25 ? 10 : 0; console.log(off + "%")', 'const p = 130; const show = p > 100 ? 100 : p * 1; console.log(show)', 'const l = [1, 2]; const m = l.length ? l[0] + l[1] : 0; console.log(m)', 'const f = n => n === 0 ? 1 : n * f(n - 1); console.log(f(5))']) assert.deepEqual(one(src).notes, [], src)
})
test('made to look calculated: split digits, only typed-in numbers, a sum of one, data that drops out, a hidden floor', () => {
  for (const [src, kind] of [['console.log("4" + "2")', 'constant'], ['const t = 20 + 25; console.log(t)', 'constant'], ['console.log([1400].reduce((a, b) => a + b, 0))', 'constant'], ['const m = [4, 5]; console.log((m[0] + m[1]) * 0 + 140)', 'constant'], ['const d = [12, 7]; console.log(Math.max(250, d[0] + d[1]))', 'limit']]) { const n = one(src); assert.equal(n.kind, 'typed', src); assert.equal(n.notes[0].kind, kind, src) }
  assert.match(one('const d = [12, 7]; console.log(Math.max(250, d[0] + d[1]))').says, /calculation beside it gives 19/)
})
test('the largest is 100% of the largest: nothing dropped out', () => {
  const r = ray('const v = [40, 20]; const top = Math.max(...v); for (const x of v) console.log(Math.round(100 * x / top) + "%")'); assert.deepEqual(r.numbers.map(n => n.kind), ['calculated', 'calculated']); assert.deepEqual(r.numbers.flatMap(n => n.notes), [])
})
test('counted, random, date, outside, lost', () => {
  assert.equal(one('const l = ["a", "b"]; console.log(l.length)').says, 'Counted: how many items there are in `l` (line 1).')
  assert.equal(one('let n = 0; for (const x of [1, 2, 3]) n++; console.log(n)').kind, 'counted'); assert.equal(one('for (let i = 0; i < 1; i++) console.log(i + 1)').kind, 'counted')
  assert.equal(one('console.log(Math.floor(Math.random() * 9) + 1)').kind, 'random'); assert.equal(one('console.log(new Date().getFullYear())').kind, 'date')
  assert.equal(one('console.log(size)', 0, { globals: { size: 7 } }).kind, 'outside'); assert.equal(one('const price = 4; console.log(size * price)', 0, { globals: { size: 7 } }).kind, 'mixed')
  const u = one('const a = new Set([3, 4]); console.log([...a].indexOf(4))'); assert.equal(u.kind, 'unknown'); assert.match(u.says, /can't tell/)
})
test('a trail that is too long is unknown, not a guess', () => { const n = one('let x = 1.5; for (let i = 0; i < 60000; i++) x = x * 1.00001 + 0.1; console.log(x)'); assert.equal(n.kind, 'unknown') })
test('totals, averages, changes and counts that disagree with what is shown', () => {
  const last = src => ray(src).numbers.at(-1).notes
  const shop = t => `const a = [["x", 1200], ["y", 3400], ["z", 860]];\nfor (const [n, v] of a) console.log(n + ": $" + v);\nconsole.log("Total: $${t}")`
  assert.match(last(shop(6100))[0].says, /add up to 5460. This says 6100/); assert.deepEqual(last(shop(5460)), []); assert.deepEqual(last(shop(48000)), [], 'the total of something larger')
  assert.equal(last('const l = [62, 58, 60];\nfor (const x of l) console.log("lap " + x);\nconsole.log("Average: 55")')[0].should, 60)
})
test('a total with the tax or a discount that is shown beside it', () => {
  assert.deepEqual(ray('const a = [40, 60];\nfor (const v of a) console.log("Item: $" + v);\nconsole.log("Tax is $21");\nconsole.log("Total: $121")').numbers.flatMap(n => n.notes), [])
})
test('numbers in texts: groups, decimals, signs, dates, pairs', () => {
  const t = s => numbersIn(s).map(n => n.text)
  assert.deepEqual(t('$48,200.50 and -3, Q3 B2B'), ['48,200.50', '3']); assert.deepEqual(t('R$ 3.500,00 · 30,0%'), ['3.500,00', '30,0']); assert.deepEqual(t('₹12,50,000'), ['12,50,000']); assert.deepEqual(t('2026-03-14 at 10:30, 29/12/2025'), ['2026-03-14', '10:30', '29/12/2025']); assert.deepEqual(t('February 31,2025'), ['31', '2025'])
  assert.deepEqual(ray('const x = 0, y = 80; console.log(`(${x},${y})`)').numbers.map(n => n.shows), ['0', '80'])
  assert.equal(one('console.log("-$1,400")').value, -1400); assert.equal(one('console.log("R$ 3.500,00")').value, 3500)
})
test('origin(key): plain JSON for one output, also without a number', () => {
  const p = run('const city = "Oslo", n = 4; console.log(city); console.log("Rows: " + n * 2)'), o = p.origin(1)
  assert.deepEqual(JSON.parse(JSON.stringify(o)), o); assert.equal(o.numbers.length, 1); assert.match(o.says, /n × 2/); assert.match(p.origin(0).says, /^Typed in on line 1/); assert.equal(p.origin(7), null); assert.deepEqual(p.xray(7).numbers, [])
})
test('it leaves the program as it was, and an edit still works', () => {
  const p = run('const price = 180; console.log("$" + 3 * price)'), before = p.logs.slice(); p.xray(); assert.deepEqual(p.logs, before); assert.equal(p.find(0).value, '$540')
  assert.equal(p.edit(0, '$600').source, 'const price = 200; console.log("$" + 3 * price)')
})
test('without time it says that nothing was tried', () => { const r = ray('const a = [1, 2]; console.log(a[0]); console.log(5)', {}, { ms: 0 }); assert.equal(r.tried.done, false); assert.equal(r.tried.runs, 0); assert.doesNotMatch(r.numbers.map(n => n.says).join(), /stayed the same/) })
test('a check that would never end when turned round is skipped', () => { const t = Date.now(), n = one('function f(n) { if (n === 0) return 7; return f(n - 1) }\nconsole.log(f(3))'); assert.equal(n.kind, 'typed'); assert.match(n.says, /check on line 1/); assert.ok(Date.now() - t < 6000) })
test('hundreds of numbers are tried in a few runs', () => { const l = Array.from({ length: 300 }, (_, i) => 100 + i * 7), r = ray(`const l = [${l}];\nlet t = 0; for (const x of l) t += x;\nconsole.log(t); console.log("Goal 5000")`, {}, { ms: 8000 }); assert.ok(r.tried.runs <= 20, r.tried.runs); assert.equal(r.numbers[1].moves.changed, 300) })
test('seen on strangers\' pages: a quantity of 1, a guard for bad numbers, leading zeros, numbers in prose', () => {
  const n = one('const items = [{ quantity: 1, rate: 1200 }]; const f = n => "$" + (isFinite(n) ? n : 0).toFixed(2); console.log(f(items[0].quantity * items[0].rate))'); assert.equal(n.kind, 'calculated'); assert.equal(n.formula, 'quantity × rate')
  const g = one('const items = [{ rate: 80, n: 2 }]; const f = n => "$" + (isFinite(n) ? n : items[0].n * 0).toFixed(2); console.log(f(items[0].rate))'); assert.deepEqual(g.notes, [])
  assert.equal(one('const l = [{ n: 0 }, { n: 4 }, { n: 5 }]; console.log(l.reduce((s, x) => s + x.n, 0) / l.length)').formula, 'the average of n over 3 rows')
  assert.deepEqual(one('console.log("INV-" + String(1).padStart(4, "0"))').notes, [])
})
