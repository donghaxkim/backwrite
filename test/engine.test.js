import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
import { gate, printed } from './gate.js'
import { corpus } from './corpus.js'
import { corpus as holdout } from './holdout.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }

// "North: 120" had to be refused when this exam was written, because a Map's keys could not be changed. Now both East rows
// become North together, and the plain program prints exactly that. The exam itself stays as it was.
const NOW = new Set(['R2 revenue by region|1|North: 120'])
test('one name in two rows changes in both', () => { const c = corpus.find(c => c.name.startsWith('R2')), r = run(c.src).edit(1, 'North: 120'); assert.ok(r.ok, r.reason); assert.equal(r.source.match(/"North"/g).length, 2); assert.equal(printed(r.source)[1], 'North: 120') })
test('frozen corpus: 13 programs, 65 edits', () => { for (const r of gate().filter(r => !NOW.has(`${r.name}|${r.o}|${r.v}`))) assert.ok(r.pass, `${r.name} ${r.o} ${r.v}: ${r.bad}`) })

test('second exam: every accepted edit shows what was asked', () => { const rows = gate(holdout); for (const r of rows) assert.ok(!r.bad.some(b => /SHOWS|threw/.test(b)), r.bad.join()); assert.ok(rows.filter(r => r.pass).length >= 30) })
test('an edit that moves the line elsewhere is not accepted', () => {
  const r = run('const p = [["A", 9], ["B", 5]];\np.sort((a, b) => b[1] - a[1]).forEach((x, i) => console.log((i + 1) + ". " + x[0] + " " + x[1]));').edit(1, '2. B 50')
  if (r.ok) assert.equal(r.program.logged[1].value, '2. B 50'); else assert.match(r.reason, /cannot reach/)
})
test('random formulas: every accepted edit is right in the plain program', () => {
  let s = 7; const R = n => (s = (s * 48271) % 2147483647) % n
  let ok = 0, refused = 0
  const expr = d => { if (d === 0 || R(5) === 0) return ['a', 'b', 'c', String(R(9) + 1), (R(90) / 10 + 0.1).toFixed(1)][R(5)]
    const f = R(9); if (f < 6) return `(${expr(d - 1)} ${'+-*/+*'[f]} ${expr(d - 1)})`; return ['Math.round', 'Math.abs', 'Math.max'][f - 6] + `(${expr(d - 1)}${f === 8 ? ', ' + expr(d - 1) : ''})` }
  for (let i = 0; i < 1500; i++) {
    const src = `const a = ${R(50) + 1}, b = ${R(20) + 1}, c = ${(R(100) / 10 + 0.5).toFixed(1)};\nconst out = ${expr(3)};\nconsole.log(${i % 2 ? 'out.toFixed(2)' : 'out'});`
    const v = plain(src)[0]; if (!Number.isFinite(+v)) continue
    const want = i % 2 ? (+v + R(500) / 10 - 20).toFixed(2) : Math.round(+v + R(100) - 30)
    const r = run(src).edit(0, want)
    if (!r.ok) { refused++; continue }
    ok++
    const got = plain(r.source)[0]
    if (i % 2) assert.equal(+got, +want, src + '\n=>\n' + r.source); else assert.ok(Math.abs(got - want) <= 1e-9 * Math.max(1, Math.abs(want)), src + '\n=>\n' + r.source)
  }
  console.log(`  random formulas: ${ok} accepted and correct, ${refused} refused`)
  assert.ok(ok > 900)
})

const edits = (name, src, target, value, expect, opts) => test(name, () => { const r = run(src, opts).edit(target, value); assert.ok(r.ok, r.reason); assert.equal(r.source, expect); assert.equal(plain(r.source)[0] + '', value + '') })
edits('negative number after a minus', 'console.log(10 - 4)', 0, 13, 'console.log(13 - 4)'.replace('13 - 4', '17 - 4'))
edits('negative literal in place', 'const x = -4;\nconsole.log(x * 2);', 0, -10, 'const x = -5;\nconsole.log(x * 2);')
edits('negative to positive', 'const x = -4;\nconsole.log(x);', 0, 4, 'const x = 4;\nconsole.log(x);')
edits('keeps number separators', 'const x = 1_000_000;\nconsole.log(x);', 0, 2500000, 'const x = 2_500_000;\nconsole.log(x);')
edits('keeps hex', 'const x = 0xff;\nconsole.log(x);', 0, 16, 'const x = 0x10;\nconsole.log(x);')
edits('escapes quotes', "const s = 'hi';\nconsole.log(s);", 0, "it's", "const s = 'it\\'s';\nconsole.log(s);")
edits('escapes templates', 'const n = 1;\nconsole.log(`a${n}`);', 0, 'a`${b}1', 'const n = 1;\nconsole.log(`a\\`\\${b}${n}`);')
edits('class with its own toString', 'class M { constructor(n) { this.n = n } toString() { return "$" + this.n } }\nconsole.log(`${new M(5)}`);', 0, '$8', 'class M { constructor(n) { this.n = n } toString() { return "$" + this.n } }\nconsole.log(`${new M(8)}`);')

test('a subtraction that needs a negative stays valid', () => { const r = run('const a = [3];\nconsole.log(5 - a[0]);', { locked: l => l.value === 5 }).edit(0, 9); assert.match(r.source, /\[-4\]/); const q = run('const a = 5;\nconsole.log(a-3);', { locked: l => l.label === 'a' }).edit(0, 9); assert.match(q.source, /a-\(-4\)/) })
test('locks are respected', () => { const src = 'const price = 180, qty = 3;\nconsole.log(price * qty);'; const r = run(src, { locked: l => l.label === 'price' }).edit(0, 720); assert.match(r.source, /qty = 4/); assert.match(run(src, { locked: () => true }).edit(0, 720).reason, /locked/) })
test('ask mode never picks', () => { const src = 'const price = 180, qty = 3;\nconst p = price * qty;\nconsole.log(p);'; const p = run(src, { choose: 'ask' }); const r = p.edit(0, 720); assert.equal(r.ok, false); assert.equal(r.ask, true); assert.equal(r.choices.length, 2); const i = r.choices.findIndex(c => c.label === 'qty'); assert.match(p.edit(0, 720, { pick: i }).source, /qty = 4/) })
test('reports what else changed', () => { const r = run('const tax = 0.1;\nconsole.log(100 * tax);\nconsole.log(200 * tax);').edit(0, 20); assert.equal(r.also.length, 1) })
test('returned records can be edited by path', () => { const r = run('const p = 5;\nreturn { items: [{ total: p * 2 }] };').edit('return.items.0.total', 20); assert.match(r.source, /p = 10/) })
test('runaway loops stop', () => { assert.match(run('while (true) {}', { maxLoops: 1000 }).error.message, /Stopped/) })
test('random programs that are not repeatable are refused', () => { const r = run('const a = 2;\nconsole.log(a * 3, crypto.randomUUID());').edit(0, 12); assert.equal(r.ok, false); assert.match(r.reason, /Refused/) })
test('overlapping async calls do not share temporaries', async () => {
  const seen = []; run(`const get = id => new Promise(r => setTimeout(() => r(id), 5 - id));
  const f = async (c, id) => { const v = c || await get(id); return v + ":" + (c || id); };
  Promise.all([f(0, 1), f(0, 2), f(9, 3)]).then(r => done(r.map(String)));`, { globals: { done: r => seen.push(...r), setTimeout }, verify: false })
  await new Promise(r => setTimeout(r, 30)); assert.deepEqual(seen, ['1:1', '2:2', '9:9'])
})
