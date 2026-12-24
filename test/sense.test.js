// The change that a person would make, and not just one that comes out right: the nearest of many numbers (least.js), the 0
// that a count starts from (starts.js), and the rules of a method (`#method` in core.js). Each both ways: what must not be done,
// and what must go on working.
import test from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'

/** `src` prints; output `i` becomes `to`. The line that changed, or the kind of refusal. */
const edit = (src, i, to) => { const r = run(src).edit(i, to); if (r.ok) assert.equal(run(r.source).mismatch(), null); return r }
const makes = (src, i, to, want) => { const r = edit(src, i, to); assert.ok(r.ok, r.reason); assert.ok(r.source.includes(want), `${r.change.before} -> ${r.change.after}`); return r }
const refuses = (src, i, to, kind, says, offer) => { const r = edit(src, i, to); assert.equal(r.ok, false, r.change && `${r.change.label}: ${r.change.before} -> ${r.change.after}`); assert.equal(r.kind, kind, r.reason); if (says) assert.match(r.reason, says); if (offer) { assert.equal(r.choices?.[0]?.text, offer); assert.equal(r.program.edit(i, to, { pick: 0 }).ok, true) } return r }

test('a mask keeps the bits outside it, and the sign', () => {
  makes('const m = [119, 7]; console.log(m[0] & 255)', 0, 238, '[238, 7]')
  makes('const m = -7; console.log(m & 255)', 0, 250, 'm = -6')
  makes('const op = 21554; console.log((op & 3840) >> 8)', 0, 5, 'op = 21810')
  makes('const op = 21554; console.log(op >> 12)', 0, 7, 'op = 29746')
  makes('const op = 21554; console.log((op >> 4) & 15)', 0, 1, 'op = 21522')
  makes('const y = 1099511627781; console.log(y & 255)', 0, 6, 'y = 1099511627782')
  makes('const f = 6; console.log(~f)', 0, -9, 'f = 8')
  makes('const a = 64; console.log(a | 3)', 0, 131, 'a = 128')
  makes('const x = 0xff00ff00; console.log(x >>> 24)', 0, 254, 'x = 0xfe00ff00')
})
test('a mask that can never give the number says so', () => {
  refuses('const m = 119; console.log(m & 255)', 0, 256, 'none')
  refuses('const m = 119; console.log(m & 255)', 0, -5, 'none')
})
test('one part of a colour leaves the others alone, and hex stays hex', () => {
  makes('const c = 0x336699; console.log((c >> 16) & 255, (c >> 8) & 255, c & 255)', 1, 255, 'c = 0x33ff99')
  makes('const c = "#336699"; const n = parseInt(c.slice(1), 16); console.log((n >> 16) & 255)', 0, 52, '"#346699"')
  makes('const c = 0xFFAA00; console.log(c & 255)', 0, 171, 'c = 0xFFAAAB')
  makes('const h = 0x0f; console.log(h & 15)', 0, 3, 'h = 0x03')
  makes('const f = 0b0101; console.log(f | 0)', 0, 7, 'f = 0b0111')
  makes('const m = 0o755; console.log(m & 7)', 0, 7, 'm = 0o757')
})
test('a remainder keeps the whole times', () => {
  makes('const m = 135; console.log(m % 60)', 0, 20, 'm = 140')
  makes('const m = 135; console.log(m % 60)', 0, 0, 'm = 120')
  makes('const m = -7; console.log(m % 5)', 0, -3, 'm = -8')
  makes('const t = 135.7; console.log((t % 60).toFixed(1))', 0, '20.0', 't = 140')
  makes('const h = 400; console.log(`hsl(${h % 360})`)', 0, 'hsl(90)', 'h = 450')
  refuses('const m = 135; console.log(m % 60)', 0, 75, 'none')
})
test('rounding still takes the short number, but not further than it has to', () => {
  makes('const m = 135; console.log(Math.floor(m / 60))', 0, 3, 'm = 180')
  makes('const total = 95; console.log(Math.round(total / 10))', 0, 12, 'total = 120')
  makes('const v = 1234; console.log(Math.round(v / 1000) + "K")', 0, '2K', 'v = 2000')
  makes('const m = 7.6; console.log(Math.floor(m), m | 0)', 1, 12, 'm = 12')
  makes('const p = 12.3456; console.log(p.toFixed(2))', 0, '12.50', 'p = 12.5')
})

const START = /starts\. It goes up when there is something to count/
test('the 0 of a count that is kept in something is not changed unasked', () => {
  refuses('const c = { ok: 0, late: 0 }; for (const x of ["late", "late"]) c[x]++\nconsole.log(c.ok)', 0, 1, 'formula', START, '1')
  refuses('const c = { ok: 0, late: 0 }; for (const x of ["late"]) c[x]++\nconsole.log(JSON.stringify(c))', 0, '{"ok":1,"late":1}', 'formula', START)
  refuses('const n = [0, 0, 0]; for (const x of [1, 1]) n[x] += 1\nconsole.log(n[0])', 0, 1, 'formula', START)
  refuses('const n = new Array(3).fill(0); for (const x of [1, 1]) n[x]++\nconsole.log(n[0])', 0, 1, 'formula', START)
  refuses('const b = [[0, 0], [0, 0]]; for (const [r, c] of [[1, 1]]) b[r][c]++\nconsole.log(b[0][0])', 0, 1, 'formula', START)
  refuses('const m = new Map([["a", 0], ["b", 0]]); for (const k of ["a"]) m.set(k, m.get(k) + 1)\nconsole.log(m.get("b"))', 0, 1, 'formula', START)
  refuses('class S { n = 0; hit() { this.n++ } }\nconst s = new S(); for (const x of []) s.hit()\nconsole.log(s.n)', 0, 1, 'formula', START)
  refuses('class S { #n = 0; hit() { this.#n++ } get n() { return this.#n } }\nconst s = new S(); for (const x of []) s.hit()\nconsole.log(s.n)', 0, 1, 'formula', START)
  refuses('const g = { a: { n: 0 }, b: { n: 0 } }; for (const k of ["a"]) g[k].n++\nconsole.log(g.b.n)', 0, 1, 'formula', START)
  refuses('const c = { ok: 0 }; const add = k => { c[k]++ }; for (const k of []) add(k)\nconsole.log(c.ok)', 0, 1, 'formula', START)
})
test('"0 left" is a count, however it is kept', () => {
  refuses('const todos = [{ done: true }]; let left = 0; todos.forEach(t => { if (!t.done) left++ }); console.log(left + " left")', 0, '1 left', 'formula', START, '1')
  refuses('const s = { todos: [], left: 0 }; function draw() { s.left = s.todos.filter(t => !t.done).length } console.log(s.left + " left")', 0, '1 left', 'formula', START)
  refuses('const todos = []; console.log(todos.filter(t => !t.done).length + " left")', 0, '1 left', 'count')
})
test('sums: the start never, what was added always', () => {
  const src = 'const t = { food: 0, rent: 0, fun: 0 }; for (const [k, p] of [["food", 12], ["rent", 700]]) t[k] += p\nconsole.log(t.food, t.rent, "Fun: $" + t.fun.toFixed(2))'
  makes(src, 0, 25, '["food", 25]'); makes(src, 1, 720, '["rent", 720]')
  refuses(src, 2, 'Fun: $5.00', 'formula', /begins from\. What you want has to come from what is added to it/)
  refuses('const cart = []; let total = 0; for (const x of cart) total += x.price; console.log("Total: $" + total)', 0, 'Total: $5', 'formula', /added to it/, '5')
  makes('let p = 1; for (const x of [2, 3, 4]) p *= x; console.log(p)', 0, 48, '[2, 3, 8]')
})
test('a 0 that is no count stays open to change', () => {
  makes('const c = { ok: 0, late: 4 }; console.log(c.ok)', 0, 1, 'ok: 1')
  makes('const stock = { tea: 0, milk: 3 }; for (const k of ["milk"]) stock[k]--\nconsole.log(stock.tea)', 0, 5, 'tea: 5')
  makes('const s = { score: 0, level: 1 }; function win() { s.score += 10 } console.log("Score: " + s.score)', 0, 'Score: 5', 'score: 5')
  makes('let moves = 0; const click = () => { moves++ }; console.log(moves + " moves")', 0, '7 moves', 'moves = 7')
  makes('const items = [{ name: "tea", n: 0 }], stats = { n: 0 }; for (const x of [1]) stats.n++\nconsole.log(items[0].n)', 0, 3, 'name: "tea", n: 3')
  makes('const grid = [[0, 1], [0, 0]]; for (const r of grid) console.log(r.join(" "))', 0, '1 1', '[[1, 1], [0, 0]]')
})
test('a count in a private field says that it is one', () => {
  for (const step of ['++this.#n', 'this.#n++', 'this.#n += 1']) refuses(`class S { #n = 0; hit() { ${step} } get n() { return this.#n } }\nconst s = new S(); s.hit(); console.log(s.n)`, 0, 2, 'count', /This is a count, kept by/)
  makes('class T { #n = 5; tick() { return this.#n-- } get n() { return this.#n } }\nconst t = new T(); t.tick(); console.log(t.n)', 0, 9, '#n = 10')
})
test('steps on a private field do what the language does', () => {
  const p = run('class A { #n = 5; #o = null; #b = 1n; static calls = 0; self() { A.calls++; return this }\n go() { this.self().#n += 2; ++this.self().#n; const x = this.self().#n++; this.self().#o ??= 7; this.self().#o &&= 9; this.self().#o ||= 1; this.#b++; return [this.#n, x, this.#o, String(this.#b), A.calls, this.#n--, this.#n] } }\nconsole.log(new A().go().join())\nclass B { #s = "4"; go() { const x = this.#s++; return [typeof x, x, this.#s] } }\nconsole.log(new B().go().join())')
  assert.equal(p.error, null); assert.equal(p.mismatch(), null)
  assert.deepEqual(p.logged.map(o => o.value), ['9,8,9,2,6,9,8', 'number,4,5'])
})

test('the first numbers of a series are not what its answers are changed by', () => {
  const fib = 'function fib(n) { let a = 0, b = 1; for (let i = 0; i < n; i++) { const t = a + b; a = b; b = t } return a }\n'
  refuses(fib + 'console.log(fib(10))', 0, 110, 'formula', /`b` begins from/, '2')
  refuses('const f = [0, 1]; for (let i = 2; i < 12; i++) f[i] = f[i - 1] + f[i - 2]\nconsole.log(f[10])', 0, 110, 'formula', /`f` begins from/)
  refuses('const f = [1, 1]; while (f.length < 10) f.push(f[f.length - 1] + f[f.length - 2])\nconsole.log(f[9])', 0, 110, 'formula', /`f` begins from/)
  makes(fib + 'const price = 3; console.log(price * fib(10))', 0, 330, 'price = 6')
  makes('let x = 0, v = 1; for (let i = 0; i < 5; i++) { x = x + v; v = v * 0.9 } console.log(x.toFixed(2))', 0, '8.19', 'v = 2')
  makes('let bal = 100; for (let i = 0; i < 4; i++) { bal = bal * 1.05; console.log(bal.toFixed(2)) }', 0, '210.00', 'bal = 200')
})
const LIFE = `const next = g => g.map((row, y) => row.map((c, x) => { let n = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if ((i || j) && g[y + j]?.[x + i]) n++
  if (c && (n === 2 || n === 3)) return 1
  if (!c && n === 3) return 1
  return 0 }))
let s = [[0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0], [0, 0, 0, 0]]
for (const c of s.flat()) console.log(c)
for (let t = 0; t < 2; t++) { s = next(s); for (const c of s.flat()) console.log(c) }`
test('a rule of a method that would change most of what is shown is only offered', () => {
  const r = refuses(LIFE, 16, 1, 'formula', /part of how the answers are worked out: \d+ of the 47 other things shown would change with it/, '1')
  const q = r.program.edit(16, 1, { pick: 0 }), changed = q.program.logged.filter((o, i) => i !== 16 && o.value !== r.program.logged[i].value).length
  assert.equal(Number(r.reason.match(/(\d+) of the/)[1]), changed, 'the number in the reason is true')
  makes(LIFE, 0, 1, '[[1, 1, 0, 0]')
})
test('a price, a rate, a scale or a mark that is used everywhere can be changed', () => {
  assert.equal(makes('const RATE = 1.2; for (const p of [10, 20, 30, 40, 50, 60, 70]) console.log(p * RATE)', 0, 13, 'RATE = 1.3').also.length, 6)
  makes('const w = 300; for (const v of [1, 2, 3, 4, 5, 6]) console.log(v * w)', 0, 400, 'w = 400')
  makes('const price = 5; for (let q = 1; q < 8; q++) console.log(`${q} x ${price} = ${q * price}`)', 2, '3 x 6 = 18', 'price = 6')
  makes('const f = x => { if (x > 90) return 1; if (x > 80) return 2; return 3 }; for (const x of [95, 91, 93, 99, 97, 84, 70]) console.log(f(x))', 0, 4, 'return 4')
  makes('const rows = 5; console.log(rows * 10); for (let i = 0; i < 9; i++) console.log(i % rows)', 0, 60, 'rows = 6')
})
test('an axis that shows the wanted number already is not an answer', () => {
  // From 1 on this axis starts two lower, so with 1 it runs from -1 to 2. There is a 1 on it, but there was one before.
  const src = 'const d = [0, 3], s = d[0] >= 1 ? d[0] - 2 : d[0]; for (let i = 0; i < 4; i++) console.log(String(s + i))'
  const r = makes(src, 0, '1', '[3, 3]'); assert.equal(r.moved, false); assert.equal(r.program.logged[0].value, '1')
  makes('const l = [5, 3, 9]; for (const x of [...l].sort((a, b) => a - b)) console.log(x)', 0, 7, '[5, 7, 9]')
  makes('const l = [5, 3, 9]; for (const x of [...l].sort((a, b) => a - b)) console.log(x)', 0, 9, '[5, 9, 9]')
})

test('reasons: a word for a yes/no answer, and bytes out of a list', () => {
  refuses('const a = 3; console.log(a > 2)', 0, 'Zebra', 'comparison', /can only say true or false, not “Zebra”/)
  refuses('console.log(true)', 0, 'Zebra', 'fixed', /can only say true or false/)
  refuses('const a = 3; console.log(a > 2)', 0, 'false', 'comparison', /what can change is what goes into it/)
  refuses('const u = Uint8Array.from(atob("AQID"), c => c.charCodeAt(0))\nconsole.log(u[1])', 0, 3, 'lost', /byte 1 \(counted from 0\) of the 3 in `u` \(line 2\)/)
  makes('const u = new Uint8Array([4, 5]); console.log(u[1])', 0, 9, '[4, 9]')
})
