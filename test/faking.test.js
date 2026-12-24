import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
// With an input missing, a nearby number must not be bent to fit. See src/faking.js for the rule.
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
// JSON.parse was the example of a lost value here until it kept its trail. Then bytes read through a DataView, and text through TextDecoder, were, until they kept theirs too. A list of bytes that was turned around still forgets.
const byte = (...xs) => xs.length > 1 ? `[${xs.map((_, i) => `new DataView(Uint8Array.of(${xs}).reverse().reverse().buffer).getUint8(${i})`)}]` : `new DataView(Uint8Array.of(${xs}).reverse().reverse().buffer).getUint8(0)`
const words = t => `new TextDecoder().decode(new TextEncoder().encode(${t}).reverse().reverse())`
const lost = 'const d = ' + byte(40) + ';\n'

const refuses = (name, src, value, kind, says, text, opts) => test('refused: ' + name, () => {
  const r = run(src, opts).edit(0, value)
  assert.equal(r.ok, false, r.source); assert.ok(kind.split(' ').includes(r.kind), r.kind + ': ' + r.reason); assert.match(r.reason, says)
  if (text) { assert.equal(r.where.text, text); assert.match(r.reason, new RegExp(`\\(line ${r.where.line}\\)`)) }
})
const allows = (name, src, value, has) => test('fair: ' + name, () => {
  const r = run(src).edit(0, value)
  assert.ok(r.ok, r.reason); assert.ok(r.source.includes(has), r.source)
  const got = plain(r.source)[0]; assert.ok(typeof value === 'number' ? Math.abs(got - value) < 1e-9 : got === value, String(got))
})
const parsed = /^Part of this comes .*only fake the answer/

refuses('a formula number, lost number', lost + 'console.log(d * 2);', 100, 'lost outside', parsed)
refuses('a formula number, lost text', 'const d = ' + words('"40"') + ';\nconsole.log(d * 2);', 100, 'lost outside', parsed)
refuses('a formula number added to a copy', 'const again = { cpu: ' + byte(8) + ' };\nconsole.log(again.cpu + 1);', 13, 'lost outside', parsed)
refuses('a power', lost + 'console.log(Math.pow(d, 2));', 1700, 'lost outside', parsed)
refuses('the 0 a reduce starts from', 'const d = ' + byte(1, 2) + ';\nconsole.log(d.reduce((a, b) => a + b, 0));', 9, 'lost outside', parsed)
refuses('the 1 a product starts from', 'const d = ' + byte(3, 2) + ';\nconsole.log(d.reduce((a, b) => a * b, 1));', 12, 'lost outside', parsed)
refuses('a total kept in an object', lost + 'const cart = { total: 0 };\ncart.total += d;\nconsole.log(cart.total);', 50, 'lost outside', parsed)
refuses('a total kept in a list', lost + 'const t = [0, 0];\nt[1] = t[1] + d;\nconsole.log(t[1]);', 50, 'lost outside', parsed)
refuses('a total in state that is copied', lost + 'const add = (s, n) => ({ ...s, count: s.count + n });\nconsole.log(add({ count: 0 }, d).count);', 50, 'lost outside', parsed)
refuses('a start given to a function', 'function sum(xs, acc) { for (const x of xs) acc += x; return acc }\nconsole.log(sum(' + byte(1, 2) + ', 0));', 7, 'lost outside', parsed)
refuses('a start given by default', 'const sum = (xs, acc = 0) => xs.length ? sum(xs.slice(1), acc + xs[0]) : acc;\nconsole.log(sum(' + byte(1, 2) + '));', 7, 'lost outside', parsed)
refuses('a balance that starts at 0 with a lost deposit', lost + 'let balance = 0;\nbalance += d;\nconsole.log(balance);', 50, 'lost outside', parsed)
refuses('a peak that starts at 0', lost + 'let peak = 0;\npeak = Math.max(peak, d);\nconsole.log(peak);', 50, 'lost outside', parsed)
refuses('a cap that is not the one showing', lost + 'const cap = 100;\nconsole.log(Math.min(cap, d));', 30, 'lost outside', parsed)
refuses('a static counter', 'class A {\n  static n = 0;\n  constructor() { A.n++; }\n}\nnew A();\nconsole.log(A.n);', 4, 'count', /This is a count, kept by `A\.n\+\+`/, 'A.n++')
refuses('a counter in a list', 'const t = new Array(2).fill(0);\nt[0]++;\nconsole.log(t[0]);', 5, 'count', /kept by/, 't[0]++')
refuses('where a while loop starts', 'let i = 5;\nwhile (i < 10) i++;\nconsole.log(i);', 12, 'count', /kept by `i\+\+`/, 'i++')
refuses('a digit typed against a lost number', lost + 'console.log("$" + d);', '$140', 'lost outside', /comes (out of|from)/)
refuses('letters typed against lost text', 'const n = ' + words('"Bob"') + ';\nconsole.log(n + "!");', 'Bobby!', 'lost outside', /comes (out of|from)/)
refuses('still, when we may not run the program again to ask why', lost + 'console.log(d * 2);', 100, 'formula', /not written in your code/, undefined, { noExplain: () => true })

allows('a start someone chose', lost + 'let score = 100;\nscore += d;\nconsole.log(score);', 150, 'score = 110')
allows('a start someone chose, then counted', 'let score = 100;\nscore++;\nconsole.log(score);', 111, 'score = 110')
allows('a named number, before one in the formula', lost + 'const fee = 5;\nconsole.log(d * 2 + fee);', 205, 'fee = 125')
allows('a named 0 that is never added to', lost + 'const bonus = 0;\nconsole.log(d + bonus);', 50, 'bonus = 10')
allows('a floor that is the one showing', lost + 'console.log(Math.max(60, d));', 70, 'Math.max(70, d)')
allows('a real deposit when nothing is lost', 'let balance = 0;\nfor (const x of [50, 20]) balance += x;\nconsole.log(balance);', 90, '[70, 20]')
allows('an opening balance when nothing is lost', 'let balance = 0;\nconsole.log(balance);', 25, 'balance = 25')
allows('fixed numbers such as EPSILON are not lost', 'console.log(Math.round((5.25 + Number.EPSILON) * 100) / 100);', 6.5, '(6.5 + ')
allows('a label beside a lost number', lost + 'console.log("$" + d);', '€40', '"€"')
allows('a space before a unit', lost + 'console.log(d + "px");', '40 px', '" px"')
allows('a longer unit', lost + 'console.log(d + " items");', '40 new items', '" new items"')
