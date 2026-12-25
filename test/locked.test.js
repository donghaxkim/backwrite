// What the locked sets of real programs showed (test/real), as small programs.
import { test } from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'; import { ownTimers, views } from '../src/later.js'; import { parse } from 'acorn'
const good = (name, src, key, to, now, note) => test(name, () => { const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); const r = p.edit(key, to); assert.equal(r.ok, true, r.reason); assert.equal(r.source, src.replace(...now)); if (note) assert.equal(r.note, note) })
const refused = (name, src, key, to, reason) => test(name, () => { const p = run(src), r = p.edit(key, to); assert.equal(r.ok, false); assert.match(r.reason, reason); assert.equal(r.source, src) })

// A number that a parser reads letter by letter, with a point of its own between the digits.
const READER = (last = 'Number(a + "." + b)') => `const text = "12.50 * 4.25"; let i = 0; const out = []
const digits = () => { let s = ""; while (/\\d/.test(text[i] ?? "")) s += text[i++]; return s }
while (i < text.length) { if (!/\\d/.test(text[i])) { i++; continue } const a = digits(); if (text[i] === ".") { i++; const b = digits(); out.push(${last}) } else out.push(Number(a)) }
console.log(out[1]); console.log(out[0] * out[1])`
good('a number put together by a parser: its last digits', READER(), 0, '4.75', ['4.25', '4.75'])
good('a number put together by a parser: all of it', READER(), 0, '10.5', ['4.25', '10.5'])
good('a number put together by a parser: without a point', READER(), 0, '4', ['4.25', '4'])
good('a number put together by a parser, and worked with', READER(), 1, '62.5', ['4.25', '5'])
good('a number put together from lists of letters', READER('parseFloat([a.split(""), ".", b.split("")].flat().join(""))'), 0, '4.75', ['4.25', '4.75'])
test('two numbers from two texts are not one', () => { const p = run('const a = "4", b = "25"; console.log(Number(a + "." + b))'), r = p.edit(0, '5.5'); assert.equal(r.ok, false) })

good('a minus typed over a positive number', 'const a = 4\nconsole.log(a * 2)', 0, '-16', ['a = 4', 'a = -8'])
good('and taken away again', 'const a = -4\nconsole.log(a * 2)', 0, '16', ['a = -4', 'a = 8'])
refused('two of them are not a number', 'console.log(8)', 0, '--8', /can't read “--8” as one/)
refused('nor is a sum', 'console.log(8)', 0, '5-3', /can't read “5-3” as one/)

good('a number typed without its filling', 'const m = 65\nconsole.log(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`)', 0, '1:07', ['65', '67'])
good('the same, shorter: it says how it is written', 'const m = 65\nconsole.log(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`)', 0, '1:7', ['65', '67'], 'The program writes this as “1:07”.')
good('00 becomes 7', 'const cells = [0, 3]\nconsole.log(String(cells[0]).padStart(2, "0"))', 0, '7', ['[0', '[7'], 'The program writes this as “07”.')
refused('a filling of blanks is part of the text', 'const n = 5\nconsole.log("Nr " + String(n).padStart(4))', 0, 'Nr 7', /fixed width of 4/)
refused('zeros written in the code are too', 'const n = 5\nconsole.log("0" + n)', 0, '7', /./)

test('the window by another name: only its document is another one', () => {
  const doc = { it: 1 }, G = { document: { real: 1 }, n: 5 }, go = (src, names = {}) => { const all = { G, ...views(G, { document: doc, localStorage: doc }), document: doc, window: G, ...names }; return new Function(...Object.keys(all), 'return ' + ownTimers('(' + src + ')', parse('(' + src + ')', { ecmaVersion: 'latest' }), ['document']))(...Object.values(all)) }
  assert.equal(go('(g => g.document)(window)'), doc); assert.equal(go('(g => (g || 0).document.it)(G)'), 1); assert.equal(go('({ a: { document: 7 } }).a.document'), 7)
  assert.equal(go('window.document'), doc); assert.equal(go('(window => window.document)({ document: 3 })'), 3)
  assert.deepEqual(go('(g => { const { document: d, n } = g; return [d, n] })(G)'), [doc, 5]); assert.equal(go('(g => { const o = {}; o.document = 4; return o.document })()'), 4)
  assert.equal(go('(g => g?.document)(null)'), undefined); assert.equal(go('(g => g["localStorage"].it + g?.localStorage?.it)(G)'), 2); assert.equal(go('(g => g.document.document)({ document: { document: 6 } })'), 6)
})
