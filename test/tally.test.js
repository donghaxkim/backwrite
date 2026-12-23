import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
// Counts in other clothes (src/tally.js), and whose a typed character is (src/touching.js).
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
const refuses = (name, src, value, says) => test('refused: ' + name, () => {
  const p = run(src); assert.equal(p.mismatch(), null)
  const r = p.edit(0, value)
  assert.equal(r.ok, false, r.source)
  if (says) { assert.equal(r.kind, 'count', r.reason); assert.ok(r.reason.includes(says), r.reason); assert.match(r.reason, /\(line \d+\)/) }
})
const allows = (name, src, value, has) => test('fair: ' + name, () => {
  const p = run(src); assert.equal(p.mismatch(), null)
  const r = p.edit(0, value)
  assert.ok(r.ok, r.reason); assert.ok(r.source.includes(has), r.source); assert.equal(plain(r.source)[0], value)
})
const words = 'const c = {}, m = new Map();\nfor (const w of ["a", "b", "a"]) '

refuses('a tally with ??', words + 'c[w] = (c[w] ?? 0) + 1;\nconsole.log("a " + c.a);', 'a 3', 'kept by `c[w] = (c[w] ?? 0) + 1` (line 2)')
refuses('a tally with ||, ten times as many', words + 'c[w] = (c[w] || 0) + 1;\nconsole.log(c.a);', 20, 'kept by `c[w] =')
refuses('something counted only once', words + 'c[w] = (c[w] ?? 0) + 1;\nconsole.log(c.b);', 2, 'kept by `c[w] =')
refuses('a tally in a Map', words + 'm.set(w, (m.get(w) ?? 0) + 1);\nconsole.log(m.get("a"));', 3, 'kept by `m.set(')
refuses('a tally in a Map, with a name in between', words + '{ const n = m.get(w) ?? 0; m.set(w, n + 1) }\nconsole.log(m.get("b"));', 2, 'kept by `m.set(')
refuses('the 1 a tally is first set to', words + 'if (c[w]) c[w]++; else c[w] = 1;\nconsole.log(c.b);', 2, 'kept by `c[w] = 1`')
refuses('a tally with a check inside', words + 'c[w] = c[w] ? c[w] + 1 : 1;\nconsole.log(c.a);', 3, 'kept by')
refuses('n = n + 1', 'let n = 0;\nfor (const x of [1, 2]) n = n + 1;\nconsole.log(n);', 3, 'kept by `n = n + 1` (line 2)')
refuses('n = 1 + n', 'let n = 0;\nfor (const x of [1, 2]) n = 1 + n;\nconsole.log(n);', 3, 'kept by')
refuses('n += 1', 'let n = 0;\nfor (const x of [1, 2]) n += 1;\nconsole.log(n + " found");', '3 found', 'kept by `n += 1`')
refuses('counting in a reduce', 'console.log([5, 6, 7].reduce((a) => a + 1, 0));', 4, 'given back by `[5, 6, 7].reduce(')
refuses('counting beside a sum', 'const [s, n] = [3, 5].reduce(([s, n], x) => [s + x, n + 1], [0, 0]);\nconsole.log(n);', 3, 'reduce(')
refuses('how often something is so', 'console.log([4, 6, 8].reduce((a, x) => a + (x > 5 ? 1 : 0), 0));', 3, 'a count of how often `x > 5` (line 1) is true')
refuses('one for each', 'console.log([4, 6].map(() => 1).reduce((a, b) => a + b, 0));', 3, 'kept by `() => 1`')
refuses('true counted as 1', 'let n = 0;\nfor (const x of [4, 6]) n += x > 5;\nconsole.log(n);', 2)
refuses('a new value made from the old one', 'let s = 0;\nconst set = f => { s = f(s) };\nset(c => c + 1);\nconsole.log(s);', 5, 'kept by `set(c => c + 1)`')
refuses('state that is copied', 'const add = s => ({ ...s, n: s.n + 1 });\nconsole.log(add(add({ n: 0 })).n);', 5, 'kept by `n: s.n + 1`')
refuses('a private field', 'class C { #n = 0; hit() { this.#n += 1; return this } get n() { return this.#n } }\nconsole.log(new C().hit().n);', 4, 'kept by `this.#n += 1`')
refuses('a function that counts by calling itself', 'const len = l => l.length ? 1 + len(l.slice(1)) : 0;\nconsole.log(len([4, 5]));', 3, 'kept by `1 + len(')
refuses('a histogram', 'const h = [0, 0];\nfor (const x of [0, 1, 1]) h[x] += 1;\nconsole.log(h.join(" "));', '1 12', 'kept by `h[x] += 1`')
refuses('a percentage of a count', 'let y = 0;\nfor (const x of [1, 0]) if (x) y += 1;\nconsole.log(y / 2 * 100 + "%");', '80%', 'worked out from a count')
refuses('the 0 of a sum, when the data is shown as well', 'const q = [1, 1];\nconsole.log(q.join(" + ") + " = " + q.reduce((a, b) => a + b, 0));', '1 + 1 = 5')

allows('a running total', 'let s = 0;\nfor (const x of [10, 20]) s += x;\nconsole.log(s);', 50, '[10, 40]')
allows('an average with a count in it', 'let s = 0, n = 0;\nfor (const x of [10, 20]) { s += x; n = n + 1 }\nconsole.log(s / n);', 20, '[10, 30]')
allows('a step someone chose', 'let v = 0;\nfor (let i = 0; i < 3; i++) v += 5;\nconsole.log(v);', 30, 'v += 10')
allows('a start someone chose', 'let id = 100;\nid = id + 1;\nconsole.log("#" + id);', '#201', 'id = 200')
allows('what a count is taken from', 'let used = 0;\nused++; used++;\nconsole.log(`try ${used}, ${10 - used} left`);', 'try 2, 18 left', '20 - used')
allows('a quantity in a list, with one more added', 'const cart = [{ name: "tea", qty: 1 }];\ncart[0].qty += 1;\nconsole.log(cart[0].qty);', 5, 'qty: 4')
allows('the page a 1 is added to', 'const page = 2;\nconsole.log(`Page ${page + 1} of 5`);', 'Page 4 of 5', 'page = 3')
allows('1 added to each in a list', 'console.log([1, 2].map(x => x + 1).join());', '2,9', '[1, 8]')
allows('a 1 that is only shown', 'const hard = true;\nconsole.log("Lives " + (hard ? 1 : 0));', 'Lives 2', '? 2 : 0')
allows('ones that are data', 'console.log([1, 1, 1].reduce((a, b) => a + b, 0));', 5, '[1, 1, 3]')

const count = 'let n = 0;\nn++; n++;\n'
for (const to of ['Total 12 left', 'Total 20 left', 'Total -2 left', 'Total 2.5 left', 'Total 2,000 left', 'Total 2 000 left', 'Total12 left']) refuses('typed against a number: ' + to, count + 'console.log(`Total ${n} left`);', to)
for (const [to, has] of [['Total: 2 left', '`Total: '], ['Total no. 2 left', '`Total no. '], ['Total #2 left', '#${n}'], ['Total 2% left', '}% left'], ['Total 2. left', '}. left'], ['Total 2 are left', '} are left'], ['Total2 left', '`Total$']]) allows('the label beside a number: ' + to, count + 'console.log(`Total ${n} left`);', to, has)
refuses('a minus before an amount', count + 'console.log("$" + n);', '-$2')
refuses('a padding 0 that would turn into a 1', 'const m = 3;\nconsole.log("0" + m);', '13')
refuses('digits in the text between numbers', 'let a = 0, b = 0;\na++; b++;\nconsole.log([a, b, a].join(", "));', '1, 11, 11')
allows('a dash for another dash', 'const a = 1, b = 5;\nconsole.log(`${a}–${b}`);', '1-5', '}-$')
allows('a number inside the label', count + 'console.log("v2." + n);', 'v3.2', '"v3."')
allows('letters typed against a word', 'const n = "Bob";\nconsole.log("Hi " + n + "!");', 'Hi McBob!', '"McBob"')
allows('a word before a word', 'const n = "Bob";\nconsole.log("Hi " + n + "!");', 'Hi old Bob!', '"Hi old "')
allows('a digit typed against a number that can change', 'const n = 7;\nconsole.log("ok, " + n + " left");', 'ok, 17 left', 'n = 17')
