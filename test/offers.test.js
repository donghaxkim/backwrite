// What a refusal offers instead (src/offers.js): the edit close by, said in full, and done only when it is picked.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
/** Refused as typed, with a choice that reads `reads`; picking it shows exactly that, also without Backwrite. */
const offers = (name, src, to, reads, change, i = 0) => test('offered: ' + name, () => {
  const p = run(src), r = p.edit(i, to)
  assert.equal(r.ok, false); assert.equal(r.source, src); assert.ok(r.choices?.length, r.reason)
  const at = r.choices.findIndex(c => c.reads === reads); assert.ok(at >= 0, JSON.stringify(r.choices.map(c => c.reads)))
  const q = r.program.edit(i, to, { pick: at })
  assert.equal(q.ok, true, q.reason); assert.equal(q.reads, reads); assert.ok(q.source.includes(change), q.source); assert.equal(plain(q.source)[i], reads)
})
const none = (name, src, to, i = 0) => test('nothing offered: ' + name, () => { const r = run(src).edit(i, to); assert.equal(r.ok, false); assert.equal(r.choices?.length || 0, 0, JSON.stringify(r.choices?.map(c => c.reads))) })
const works = (name, src, to, shows, i = 0) => test('works: ' + name, () => { const r = run(src).edit(i, to); assert.equal(r.ok, true, r.reason); assert.equal(plain(r.source)[i], shows) })

// ---- shown twice ----
offers('a word shown twice', 'const w = "cod";\nconsole.log(w + " or " + w);', 'eel or cod', 'eel or eel', '"eel"')
offers('one word made two', 'const w = "cod";\nconsole.log(w + " or " + w);', 'sea bass or cod', 'sea bass or sea bass', '"sea bass"')
offers('a number and what follows from it', 'const n = 3;\nconsole.log(`${n} boxes, ${n * 4} tins`);', '5 boxes, 12 tins', '5 boxes, 20 tins', 'n = 5')
offers('counted on', 'let x = 3;\nconst y = x++;\nconsole.log("x:" + x + ", y:" + y);', 'x:6, y:3', 'x:6, y:5', 'x = 5')
offers('a number inside a text, read twice', 'const up = s => s.split(" ").map(w => isNaN(parseInt(w)) ? w : 1 + parseInt(w)).join(" "), s = "6 hens";\nconsole.log(up(s) + "\\n" + up(s));', '9 hens\n7 hens', '9 hens\n9 hens', '"8 hens"')
works('both retyped', 'const w = "cod";\nconsole.log(w + " or " + w);', 'eel or eel', 'eel or eel')
none('nothing like it comes out', 'const n = 4;\nconsole.log(n * n);', -6)
none('two things that have nothing to do with each other', 'const a = "cod", b = "eel";\nconsole.log(a + " or " + b);', 'ray or bass')
none('locked', 'const n = 4;\nconsole.log([n].length + " of " + [n].length);', '2 of 1')
test('nothing is changed by the offer itself, and an old offer is not used for another edit', () => {
  const src = 'const w = "cod";\nconsole.log(w + " or " + w);\nconst v = "ray";\nconsole.log(v + " or " + v);', p = run(src), r = p.edit(0, 'eel or cod')
  assert.equal(r.program.source, src); assert.deepEqual(r.program.logged.map(o => o.value), ['cod or cod', 'ray or ray'])
  const q = r.program.edit(1, 'eel or ray', { pick: 0 }); assert.equal(q.ok, false)
  const s = r.program.edit(0, 'eel or cod', { pick: 7 }); assert.equal(s.ok, false)
})
test('offered for output that comes later', async () => {
  const src = 'const w = "cod";\nsetTimeout(() => console.log(w + " or " + w), 5);', p = run(src); await new Promise(r => setTimeout(r, 30))
  const r = await p.editLater(0, 'eel or cod'); assert.equal(r.ok, false); assert.equal(r.choices?.[0]?.reads, 'eel or eel', r.reason)
  const q = await r.program.editLater(0, 'eel or cod', { pick: 0 }); assert.equal(q.ok, true, q.reason); assert.match(q.source, /"eel"/); q.program.dispose()
})

// ---- the weekday follows ----
offers('a day retyped, its weekday not', 'const d = new Date(2024, 4, 8);\nconsole.log(d.toDateString());', 'Wed May 09 2024', 'Thu May 09 2024', '(2024, 4, 9)')
offers('a year retyped in a date text', 'const d = new Date("May 8, 2024 10:00");\nconsole.log("On " + d.toDateString());', 'On Wed May 08 2026', 'On Fri May 08 2026', 'May 8, 2026')
none('no such day', 'const d = new Date(2024, 4, 8);\nconsole.log(d.toDateString());', 'Wed May 39 2024')

// ---- how the answer is worked out ----
test('a formula that was seen to do it can be picked', () => {
  const src = 'const r = Math.PI;\nconsole.log(r * 180 / Math.PI);', p = run(src), r = p.edit(0, 90)
  assert.equal(r.ok, false); assert.equal(r.choices.length, 1); assert.equal(r.choices[0].reads, undefined)
  const q = r.program.edit(0, 90, { pick: 0 }); assert.equal(q.ok, true); assert.match(q.source, /r \* 90/)
})

// ---- 7 for 7.00 ----
const money = 'const due = 0;\nconst show = n => { const [a, b] = n.toFixed(2).split("."); return "- " + a + "." + b };\nconsole.log(show(due));'
works('a whole number typed where the format adds zeros', money, '- 7', '- 7.00')
works('one decimal typed', money, '- 7.5', '- 7.50')
test('zeros that no format made are not left out', () => { const r = run('const v = "2", w = ".0";\nconsole.log("v" + v + w);').edit(0, 'v3'); assert.ok(!r.ok || plain(r.source)[0] === 'v3') })
