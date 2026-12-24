// Saved data, names used by inline handlers, and zeros that only stand in for nothing.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/core.js'
import { savedData, storage } from '../src/saved.js'
import { compile } from '../src/compile.js'
import { borrow } from '../src/inline.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a.map(String)) }); return out }

test('a stand-in behaves like localStorage', () => {
  const s = storage([['a', '1']])
  assert.equal(s.getItem('a'), '1'); assert.equal(s.getItem('b'), null); assert.equal(s.a, '1'); assert.equal(s.b, undefined)
  s.b = 2; assert.equal(s.getItem('b'), '2'); assert.equal(s.length, 2); assert.deepEqual(Object.keys(s), ['a', 'b']); assert.equal('b' in s, true)
  delete s.a; assert.equal(s.length, 1); assert.equal(s.key(0), 'b'); assert.equal(s.key(1), null); s.setItem('c', null); assert.equal(s.getItem('c'), 'null'); s.clear(); assert.equal(s.length, 0)
})
test('what a program saves while starting is taken back, what a person did is not', () => {
  const win = { localStorage: storage([['old', 'x']]) }, L = win.localStorage, d = savedData(win), src = 'localStorage'
  d.rewind(src); L.setItem('cats', 'Food'); L.setItem('list', '[]'); L.setItem('old', 'y'); d.note()
  L.setItem('list', '[1]')
  d.rewind(src); assert.equal(L.getItem('cats'), null); assert.equal(L.getItem('old'), 'x'); assert.equal(L.getItem('list'), '[1]'); assert.equal(d.held, true)
  const c = d.copies().localStorage; c.setItem('list', 'z'); assert.equal(L.getItem('list'), '[1]'); assert.equal(d.copies(true).localStorage.length, 0)
})
test('saved data is left alone when the program has none', () => {
  let reads = 0; const win = { localStorage: { get length() { reads++; return 0 }, key: () => null } }, d = savedData(win)
  d.rewind('console.log(1)'); d.note(); assert.equal(reads, 0)
})
test('a page without storage at all', () => {
  const d = savedData({ get localStorage() { throw new Error('SecurityError') } }); d.rewind('localStorage'); d.note(); assert.deepEqual(d.copies(), {})
})

test('names are lent only when the page has inline handlers that say them', () => {
  const src = 'function add() {}\nconst list = [1];\nlet n = 0;\nfunction other() {}'
  assert.ok(!compile(src, false, '<p>add</p>').code.includes('.lend('))
  const c = compile(src, false, '<b onclick="add(list, n)">x</b>').code; assert.match(c, /add:\[true/); assert.match(c, /list:\[false/); assert.ok(!c.includes('other:['))
  assert.ok(compile('"use strict";\n' + src, false, '<b onclick="add()">').code.startsWith('"use strict"'))
})
test('names go on the window and come off again', () => {
  const G = { name: 'win', close: 1 }; let n = 1
  const back = borrow(G, { add: [true, () => () => 5], n: [false, () => n, v => { n = v }], name: [false, () => 'mine'], close: [true, () => () => 'mine'] })
  assert.equal(G.add(), 5); G.n = 4; assert.equal(n, 4); assert.equal(G.name, 'win'); assert.equal(G.close(), 'mine')
  back(); assert.deepEqual(G, { name: 'win', close: 1 })
})

const refuses = (name, src, to, says) => test(name, () => { const r = run(src).edit(0, to); assert.equal(r.ok, false); assert.match(r.reason, says); assert.equal(r.source, src) })
const allows = (name, src, to, has) => test(name, () => { const r = run(src).edit(0, to); assert.ok(r.ok, r.reason); assert.equal(plain(r.source)[0], String(to)); assert.match(r.source, has) })
refuses('a total of an empty list', 'const spent = [];\nconsole.log("$" + spent.reduce((s, x) => s + x.cost, 0));', '$50', /comes from an empty list.*The 0 on line 2 is only what `reduce` starts from/)
refuses('a total kept in a record', 'const spent = [];\nconst t = spent.reduce((s, x) => { s.sum += x.cost; return s }, { sum: 0 });\nconsole.log(t.sum);', 3, /empty list/)
allows('a setting handed to a reduce', 'const spent = [5];\nconst t = spent.reduce((s, x) => ({ ...s, sum: s.sum + x }), { sum: 0, low: 0 });\nconsole.log(t.low);', 3, /low: 3/)
refuses('the same behind `|| 0`', 'const spent = [];\nconst total = spent.reduce((s, x) => s + x.cost, 0);\nconsole.log((total || 0).toFixed(2));', '7.00', /empty list/)
refuses('a count behind `|| 0`', 'const spent = [];\nconsole.log(spent.length || 0);', 3, /count of `spent`/)
refuses('`|| 0` stands for nothing here', 'const o = {};\nconsole.log(o.port || 0);', 80, /stands for “nothing here”/)
allows('a counter that starts at 0', 'let n = 0;\nfunction more() { n++ }\nconsole.log(n);', 4, /n = 4/)
allows('data in a total', 'const spent = [{ cost: 5 }];\nconsole.log(spent.reduce((s, x) => s + x.cost, 0));', 9, /cost: 9/)
test('`|| 0` keeps every value as it was', () => {
  const src = 'const v = [0, -0, null, undefined, NaN, "", 5, "a", false];\nconsole.log(v.map(x => Object.is(x || 0, -0) ? "minus" : String(x || 0)).join(","));'
  const p = run(src); assert.equal(p.mismatch(), null); assert.equal(p.logged[0].value, plain(src)[0])
})
refuses('a change that stops the program says so', 'const icon = { Food: "F", Rent: "R" };\nconst cats = ["Food", "Rent"];\nconsole.log(cats.map(c => icon[c].toLowerCase() + c).join(" "));', 'fMeals rRent', /Changing `cats\[0\]` \(line 2\) to "Meals" makes the program fail: “Cannot read/)
