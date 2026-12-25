// What stood in the way on pages that AI tools wrote (test/real/ai), as small programs.
import { test } from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
const good = (src, key, to, now) => { const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); const r = p.edit(key, to); assert.equal(r.ok, true, r.reason); assert.equal(r.source, now); r.program.dispose() }

test('a printed error stack does not stop an edit', () => {
  for (const show of ['e.stack', '{ message: String(e), details: e.stack }', '"at " + e.stack + "!"']) good(`const total = 40\nfunction load() { try { null.x } catch (e) { console.error(${show}) } }\nload()\nconsole.log(total * 2 + " items")`, 1, '90 items', `const total = 45\nfunction load() { try { null.x } catch (e) { console.error(${show}) } }\nload()\nconsole.log(total * 2 + " items")`)
})
test('only the places in a stack are left out of the comparison', () => {
  // The first line, and whatever else the program prints, still has to be the same.
  const p = run('const s = new Error("a").stack.split("\\n")[0]; console.log(s, new Error("b").stack)'), fake = { ...{ error: null, value: 'undefined', html: undefined }, logs: p.logs.map(x => x.replace('Error: b', 'Error: c')) }
  assert.equal(p.mismatch({ ...fake, logs: p.logs }), null); assert.match(p.mismatch(fake), /printed output/)
})
test('chance on a page with a timer: the reason is chance', async () => {
  const p = run('function show() { console.log(Math.floor(Math.random() * 100)) }\nshow(); setInterval(show, 1000)'), r = await p.editLater(0, '7')
  assert.equal(r.kind, 'random'); assert.match(r.reason, /random number.*line 1/); r.program.dispose()
})
test('a polyfill of a built-in does not change how trails are kept', () => {
  const src = "Object.assign = function (t) { const T = Object(t); for (let i = 1; i < arguments.length; i++) for (const k of Object.keys(arguments[i])) T[k] = arguments[i][k]; return T }\nconst slot = false, tag = slot ? 'a' : 'button'\nconsole.log(typeof tag, tag === 'button')\nconsole.log(Object.assign({}, { n: tag + 5 }).n)", was = Object.assign
  good(src, 2, 'button6', src.replace("+ 5", "+ 6")); assert.equal(Object.assign, was)
})
test('what a program adds to the language is gone in its next run, and before the plain one', () => {
  good('Number.prototype.tax ??= function () { return this * 1.5 }\nconsole.log((10).tax())', 0, 20, 'Number.prototype.tax ??= function () { return this * 2 }\nconsole.log((10).tax())'); assert.equal((1).tax, undefined)
  const p = run('Array.prototype.last ??= function () { return this[this.length - 1] }; setTimeout(() => {}, 1e6); globalThis.ask = () => [1, 2].last()'); assert.equal(p.mismatch(), null); assert.equal(Number(globalThis.ask()), 2, 'still there while the program is'); p.dispose(); assert.equal([].last, undefined)
})
test('lists of bytes where the browser has no SharedArrayBuffer', () => {
  const S = Object.getOwnPropertyDescriptor(globalThis, 'SharedArrayBuffer'); delete globalThis.SharedArrayBuffer
  try { good('const b = new Uint8Array([1, 2]); console.log(b[1] * 3)', 0, 9, 'const b = new Uint8Array([1, 3]); console.log(b[1] * 3)') } finally { Object.defineProperty(globalThis, 'SharedArrayBuffer', S) }
})
test('X-ray says what each piece is', () => {
  const says = src => run(src).xray().numbers.map(n => n.says).pop()
  assert.match(says("const a = { dur: 605 }, f = s => `${Math.floor(s / 60)}:${s % 60 < 10 ? '0' : ''}${s % 60}`; console.log(f(a.dur))"), /^Put together from pieces: 10 and 5 are calculated and 0 is typed in on line 1\./)
  assert.match(says('const l = [1, 2, 3], m = 25; console.log(l.length + ":" + m)'), /3 is counted and 25 is typed in on line 1/)
  const s = says("const r = [[1, 5], [2, 6], [3, 7]]\nconst t = r.map(([a, b]) => a * b).reduce((a, b) => a + b, 0)\nlet out = ['n 7', 'n 8']; if (t > 30) out = ['n 9', 'n 8']\nconsole.log(out[0])"); assert.doesNotMatch(s, /a number or a number/)
})
