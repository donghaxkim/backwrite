import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
// Edits that would make the screen right and the program silly. See src/honest.js for the kinds.
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
const refuses = (name, src, i, value, says, pick) => test('refused: ' + name, () => {
  const p = run(src), r = p.edit(i, value)
  assert.equal(r.ok, false, r.source); assert.match(r.reason, says); assert.equal(r.source, src)
  if (!pick) return assert.equal(r.choices, undefined)
  const q = run(src).edit(i, value, { pick: r.choices.findIndex(c => c.before === pick) })
  assert.ok(q.ok, q.reason); assert.equal(String(plain(q.source)[i]), String(value))
})
const allows = (name, src, i, value, has) => test('fair: ' + name, () => {
  const r = run(src).edit(i, value)
  assert.ok(r.ok, r.reason); assert.ok(r.source.includes(has), r.source)
  const got = plain(r.source)[i]; assert.ok(typeof value === 'number' ? Math.abs(got - value) < 1e-9 * Math.max(1, Math.abs(value)) : got === value, String(got))
})
const formula = /only change Backwrite found for this is to `.*part of how the answer is worked out/

// A number that says how to work the answer out. Never by itself, but a person may pick it.
const turn = 'const turn = (x, y) => (Math.atan2(y, x) * 180) / Math.PI;\nconsole.log(turn(0, 4));'
refuses('degrees in half a circle', turn, 0, 180, formula, '180')
refuses('the 1 of a numbered list', 'for (let i = 0; i < 2; i++) console.log("Row " + (i + 1));', 0, 'Row 2', formula, '1')
test('asking shows the formula too, also when it is the only way', () => {
  const r = run(turn, { choose: 'ask' }).edit(0, 180)
  assert.equal(r.ask, true); assert.match(r.reason, /inside a formula/); assert.deepEqual(r.choices.map(c => c.before), ['180'])
})
allows('what goes in, before the formula', 'const turn = r => r * 180 / Math.PI;\nconsole.log(turn(Math.PI / 2 * 1));\nconst km = 10;\nconsole.log(km * 1000);', 1, 20000, 'km = 20')
allows('only numbers: any of them is as good', 'console.log(13 % 5);', 0, 4, '14 % 5')
allows('a number someone chose to start from', 'let used = 0;\nused++;\nconsole.log(10 - used);', 0, 19, '20 - used')
allows('what goes in is on show and was left alone', 'const n = 3;\nconsole.log(`${n} times ${n * 2}`);', 0, '3 times 9', 'n * 3')
test('what goes in is locked', () => { const r = run('const a = 5;\nconsole.log(a * 3);', { locked: l => l.label === 'a' }).edit(0, 20); assert.ok(r.ok, r.reason); assert.match(r.source, /a \* 4/) })

// The 0 or "" that stands for nothing.
refuses('|| 0', 'const show = n => "$" + Number(n || 0).toFixed(2);\nconsole.log(show(undefined));', 0, '$0.01', /stands for “nothing here”/)
refuses('?? ""', 'const [a, b] = "123".split(".");\nconsole.log(a + "." + (b ?? "").padEnd(2, "0"));', 0, '123.01', /./)
allows('a default with a value of its own', 'const n = undefined;\nconsole.log(n ?? 8);', 0, 9, '?? 9')
refuses('the total of an empty list', 'const list = [];\nconsole.log(list.reduce((s, x) => s + x.n, 0));', 0, 7, /Nothing was added up here|comes from an empty list/)
allows('the total of a list', 'console.log([4, 5].reduce((s, x) => s + x, 0));', 0, 10, '[4, 6]')
allows('an opening balance', 'let balance = 0;\nconsole.log(balance);', 0, 25, 'balance = 25')

// Where a table starts that is worked out from itself.
const way = 'const roads = [[0, 1, 4], [1, 2, 3]], best = [];\nbest[0] = 0;\nfor (const [a, b, d] of roads) { const next = best[a] + d; best[b] = next; }\nconsole.log(best[0]);\nconsole.log(best[2]);'
refuses('the first entry of a table', way, 0, 7, /empty start that everything after it builds on/)
allows('a road, not the start of the table', way, 1, 9, '[1, 2, 5]')
allows('a zero in a list nobody builds on', 'const left = [];\nleft[0] = 0;\nleft[1] = 6;\nconsole.log(left[0]);', 0, 3, 'left[0] = 3')

// Tables of letters, and rounding.
refuses('a digit out of a table of digits', 'const hex = n => "0123456789abcdef".charAt(n >> 4) + "0123456789abcdef".charAt(n & 15);\nconsole.log(hex(0x2f));', 0, '3f', /./)
refuses('a letter out of the alphabet', 'const abc = "abcdefghijklmnopqrstuvwxyz";\nconsole.log(abc[7 % 5]);', 0, 'x', /table of letters or digits/)
allows('a letter out of a word', 'const word = "Mozilla";\nconsole.log(word[2]);', 0, 'x', '"Moxilla"')
allows('all of the alphabet', 'const abc = "abcdefghijklmnopqrstuvwxyz";\nconsole.log(abc);', 0, 'bbcdefghijklmnopqrstuvwxyz', '"bbcdef')
const area = 'const step = 0.1;\nlet sum = 0;\nfor (let k = -40; k <= 40; k++) sum += step * Math.exp(-((k * step) ** 2));\nconsole.log(sum);'
test('refused: only rounding would change', () => { const was = plain(area)[0], r = run(area).edit(0, was + 4e-16 * 1); assert.equal(r.ok, false, r.source) })
allows('a small amount that is really there', 'const a = 1000.5, b = 0.25;\nconsole.log(a + b);', 0, 1000.75000001, '0000001')

// Reasons that are true.
const says = (name, src, i, value, want) => test('reason: ' + name, () => { const r = run(src).edit(i, value); assert.equal(r.ok, false, r.source); assert.equal(r.kind, 'count', r.reason); assert.match(r.reason, want) })
says('push counts the list, not the push', 'const l = ["a"];\nconst n = l.push("b");\nconsole.log(n);', 0, 5, /count of `l` \(line 2\)/)
says('letters, not a counter', 'const f = x => { const s = "" + x, last = s.length - 1; return "length " + (last + 1); };\nconsole.log(f(0));', 0, 'length 2', /number of letters in `s`/)
says('the place in a list', 'const l = ["a", "b"];\nl.forEach((x, i) => console.log(`${i + 1}. ${x}`));', 1, '5. b', /place of an item in the list, counted by `forEach` \(line 2\)/)
says('the place in a list, made wider', 'const l = ["a", "b"];\nconsole.log(l.map((x, i) => String(i).padStart(3, " ") + x).join());', 0, '  0a,  5b', /place of an item in the list, counted by `map` \(line 2\)/)
