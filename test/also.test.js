// What an edit did to the other outputs: changed, gone or new.
import test from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'
const t = (name, src, i, to, also, note, line) => test(name, () => {
  const p = run(src), before = p.logs.length, r = p.edit(i, to); assert.ok(r.ok, r.reason)
  assert.deepEqual(r.also.map(a => [a.from, a.to]), also); assert.equal(r.note, note); if (line) assert.equal(r.source.split('\n')[0], line)
  // The list accounts for every line.
  assert.equal(r.program.logs.length, before + also.filter(a => a[0] === undefined).length - also.filter(a => a[1] === undefined).length)
})
const _ = undefined
t('a line that goes away', 'let x = 1; if (x === 1) { console.log("Hi") } console.log(x)', 1, 2, [['Hi', _]], '“Hi” is no longer shown.')
t('one that reads the same as the edited line now', 'let x = 1; if (x === 1) { console.log(2) } console.log(x)', 1, 2, [['2', _]], 'One “2” is no longer shown.')
t('another line instead', 'const score = 15\nif (score > 10) console.log("High!"); else console.log("Low")\nconsole.log("Score " + score)', 1, 'Score 5', [['High!', _], [_, 'Low']], '“High!” is no longer shown. “Low” is now shown as well.')
t('the missing one is in the middle of a loop', 'const min = 3; for (const n of [5, 3, 8]) if (n >= min) console.log(n); console.log("min " + min)', 3, 'min 4', [['3', _]], '“3” is no longer shown.')
t('fewer lines, and the others changed', 'const l = [1, 2, 3], m = 2; for (const x of l) if (x * m > 3) console.log(x * m); console.log("m is " + m)', 2, 'm is 1.5', [['4', '4.5'], ['6', _]], '“6” is no longer shown.')
t('many new ones', 'const k = 1; for (let i = 0; i < k; i++) console.log("line " + i); console.log("k=" + k)', 1, 'k=5', [[_, 'line 1'], [_, 'line 2'], [_, 'line 3'], [_, 'line 4']], '“line 1”, “line 2” and 2 other outputs are now shown as well.')
t('only changed', 'const tax = 0.1; console.log(100 * tax); console.log(200 * tax)', 0, 20, [['20', '40']], '')
t('of two like changes, the one that loses nothing', 'const a = 12, b = 12\nif (a > 10) console.log("High!")\nconsole.log(a * b)', 1, 72, [], '', 'const a = 12, b = 6')
t('when both lose something, the first', 'const a = 12, b = 12\nif (a > 10) console.log("A")\nif (b > 10) console.log("B")\nconsole.log(a * b)', 2, 72, [['A', _]], '“A” is no longer shown.', 'const a = 6, b = 12')
t('a far-fetched one is no better', 'const score = 15, n = 7\nif (score > 10) console.log("High!")\nconsole.log(score * n)', 1, 35, [['High!', _]], '“High!” is no longer shown.', 'const score = 5, n = 7')
test('later lines', async () => {
  const r = await run('let x = 1; setTimeout(() => { if (x === 1) console.log("Hi"); console.log(x) }, 5)').editLater('1:0', 2, { was: '1' })
  assert.ok(r.ok, r.reason); assert.deepEqual(r.also.map(a => [a.from, a.to]), [['Hi', undefined]]); assert.equal(r.note, '“Hi” is no longer shown.'); r.program.dispose()
})

test('a number that the program writes in another way is mentioned', () => {
  const r = run('const a = 4.5;\nconsole.log("x " + a);').edit(0, 'x 5.0')
  assert.ok(r.ok); assert.equal(r.note, 'The program writes this as “x 5”.')
  assert.equal(run('const a = 4.5;\nconsole.log("x " + a);').edit(0, 'x 5').note, '')
})
