// Several outputs changed at once. What comes out is always run here as plain JavaScript, without anything of Backwrite.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'
import { run, film, still } from '../src/index.js'
const plain = src => { const out = []; new Function('console', src)({ log: x => out.push(x) }); return out }
const names = r => r.changes.map(c => c.label).sort().join()
/** The same drawing program with a canvas made of nothing but this. Gives where each arc was, frame by frame. */
function drawn(src, frames) {
  const arcs = [[]], jobs = [], ctx = new Proxy({}, { get: (t, k) => k in t ? t[k] : (...a) => { if (k === 'arc') arcs.at(-1).push(a) }, set: (t, k, v) => { t[k] = v; return true } })
  const canvas = { width: 600, height: 400, getContext: () => ctx }
  new Function('document', 'requestAnimationFrame', src)({ querySelector: () => canvas, getElementById: () => canvas }, f => jobs.push(f))
  for (let i = 1; i <= frames && jobs.length; i++) { arcs.push([]); jobs.shift()(i * 1000 / 60) }
  return arcs
}
let seed = 11; const rnd = (a, b) => a + (seed = seed * 48271 % 2147483647) % (b - a + 1)

test('two outputs, two numbers', () => {
  const r = run('const a = 3, b = 4;\nconsole.log(a + b);\nconsole.log(a * 2 - b);').pin([{ key: 0, value: 12 }, { key: 1, value: 9 }])
  assert.ok(r.ok, r.reason); assert.deepEqual(plain(r.source), [12, 9]); assert.match(r.source, /a = 7, b = 5/)
})
test('one number is used when one will do', () => {
  const r = run('const a = 3, b = 4;\nconsole.log(a + b);\nconsole.log(a * 2 - b);').pin([{ key: 0, value: 10 }, { key: 1, value: 8 }])
  assert.equal(names(r), 'a'); assert.deepEqual(plain(r.source), [10, 8])
})
test('one changes while another stays', () => {
  const p = run('const price = 20, qty = 3;\nconsole.log("$" + price * qty);\nconsole.log(qty + " pieces");\nconsole.log("each $" + price);')
  const r = p.pin([{ key: 0, value: '$120' }], { keep: [1] }); assert.deepEqual(plain(r.source), ['$120', '3 pieces', 'each $40'])
  const s = p.pin([{ key: 0, value: '$120' }], { keep: [1, 2] }); assert.equal(s.ok, false); assert.equal(s.kind, 'conflict'); assert.equal(s.source, p.source)
  assert.deepEqual(s.conflicts.map(c => c.pin).sort(), [1, 2]); for (const c of s.conflicts) assert.equal(plain(c.without.source)[0], '$120')
})
test('all the numbers of one text', () => {
  const r = run('const a = 3, b = 4;\nconsole.log(`${a} plus ${b} is ${a + b}`)').pin([{ key: 0, value: '5 plus 6 is 11' }])
  assert.deepEqual(plain(r.source), ['5 plus 6 is 11'])
  const no = run('const a = 3, b = 4;\nconsole.log(`${a} plus ${b} is ${a + b}`)').pin([{ key: 0, value: '5 plus 6 is 12' }]); assert.equal(no.ok, false)
})
test('words and numbers together', () => {
  const r = run('const who = "Ann", n = 2;\nconsole.log("Hello " + who);\nconsole.log(n * 10);').pin([{ key: 0, value: 'Hello Bob\'s "dog"' }, { key: 1, value: 50 }])
  assert.deepEqual(plain(r.source), ['Hello Bob\'s "dog"', 50])
  const p = run('const w = "x";\nconsole.log(w + 1);\nconsole.log(w + 2);'), t = p.pin([{ key: 0, value: 'a1' }, { key: 1, value: 'b2' }])
  assert.equal(t.ok, false); assert.equal(t.kind, 'conflict')
})
test('parts of a logged record', () => {
  const r = run('const w = 30, h = 20;\nconsole.log({ area: w * h, round: 2 * (w + h) });').pin([{ key: 0, prop: 'area', value: 500 }, { key: 0, prop: 'round', value: 90 }])
  assert.ok(r.ok, r.reason); const [o] = plain(r.source); assert.deepEqual(o, { area: 500, round: 90 })
})
test('locked numbers, and numbers that say how it is worked out, stay', () => {
  const p = run('const base = 50, rate = 0.2;\nconsole.log(base * (1 + rate));\nconsole.log(base * rate * 100 / 100);'), ask = [{ key: 0, value: 66 }, { key: 1, value: 6 }]
  const r = p.pin(ask); assert.equal(names(r), 'base,rate'); assert.deepEqual(plain(r.source), [66, 6])
  const l = p.pin(ask, { locked: x => x.label === 'base' }); assert.equal(l.ok, false); assert.equal(l.source, p.source)
  const all = p.pin(ask, { locked: () => true }); assert.equal(all.kind, 'locked')
  const c = run('const r = 90;\nconsole.log(r * Math.PI / 180);').pin([{ key: 0, value: 3 }], { locked: x => x.label === 'r' }); assert.equal(c.ok, false)
})
test('an empty start is not what was added', () => {
  const r = run('const list = [3, 4];\nlet sum = 0;\nfor (const x of list) sum += x;\nconsole.log(sum);\nconsole.log(list[0]);').pin([{ key: 0, value: 10 }], { keep: [1] })
  assert.ok(r.ok, r.reason); assert.match(r.source, /\[3, 7\]/); assert.match(r.source, /sum = 0/)
})
test('counts and dates are not faked', () => {
  const r = run('const l = ["a", "b"];\nconsole.log(l.length * 2);\nconsole.log(l.length);').pin([{ key: 0, value: 6 }, { key: 1, value: 3 }])
  assert.equal(r.ok, false); assert.equal(r.kind, 'unknown')
})

test('300 random linear systems, checked without Backwrite', () => {
  let n = 0
  for (let i = 0; i < 300; i++) {
    const k = rnd(2, 3), v = Array.from({ length: k }, () => rnd(2, 40)), w = v.map(x => x + rnd(1, 30)), A = v.map(() => v.map(() => rnd(-9, 9) || 2)), name = 'abc'
    const det = k === 2 ? A[0][0] * A[1][1] - A[0][1] * A[1][0] : A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0])
    if (!det) continue
    const src = v.map((x, j) => `const ${name[j]} = ${x};`).join('\n') + '\n' + A.map(row => `console.log(${row.map((c, j) => `(${c}) * ${name[j]}`).join(' + ')});`).join('\n')
    const want = A.map(row => row.reduce((s, c, j) => s + c * w[j], 0)), r = run(src).pin(want.map((value, key) => ({ key, value }))); n++
    assert.ok(r.ok, src + '\n' + want + '\n' + r.reason); assert.deepEqual(plain(r.source), want, src)
  }
  assert.ok(n > 280)
})
test('random systems with fewer free numbers than pins: right, or refused', () => {
  let yes = 0
  for (let i = 0; i < 80; i++) {
    const [a, b, p, q, s, t] = Array.from({ length: 6 }, () => rnd(1, 12)), src = `const a = ${a}, b = ${b};\nconsole.log(a * ${p} + b);\nconsole.log(b * ${q} - a);\nconsole.log(a * b);`
    const possible = i % 2, w = possible ? [s * p + t, t * q - s, s * t] : [s * p + t, t * q - s, s * t + 1], r = run(src).pin(w.map((value, key) => ({ key, value })), { locked: l => !l.label })
    if (r.ok) { yes++; assert.deepEqual(plain(r.source), w) } else assert.ok(!possible, src + w + r.reason)
  }
  assert.ok(yes >= 40)
})

const THROW = fs.readFileSync(new URL('../demos/throw/throw.js', import.meta.url), 'utf8')
const ball = p => p.film.of(5).findIndex(s => s.kind === 'path')
test('a throw: any later moment can be put somewhere, and a run without Backwrite hits it', () => {
  const p = film(THROW, { width: 600, height: 400 }), i = ball(p); assert.equal(p.mismatch(), null)
  for (const [f, x, y] of [[30, 200, 150], [60, 300, 100], [60, 420, 90], [45, 150, 60], [75, 380, 250]]) {
    const r = p.pin([{ key: `${f}.${i}`, to: { x, y } }]); assert.ok(r.ok, `${f} ${x} ${y}: ${r.reason}`); assert.match(names(r), /^(angle,)?speed$/)
    assert.ok(drawn(r.source, f)[f].some(a => Math.hypot(a[0] - x, a[1] - y) < 0.8), r.source); for (const c of r.changes) assert.ok(c.after.length <= 6, c.after)
  }
})
test('a throw: a drag goes on from the last answer', () => {
  const p = film(THROW, { width: 600, height: 400 }), key = `50.${ball(p)}`, s = p.film.get(key), x = Number(u(s.part('x'))), y = Number(u(s.part('y')))
  let r = p.pin([{ key, to: { x: x + 30, y: y - 30 } }]); const { numbers } = r; assert.equal(names(r), 'angle,speed')
  for (let i = 1; i <= 12; i++) { r = p.pin([{ key, to: { x: x + 4 + i * 8, y: y - i * 4 } }], { prefer: numbers, warm: r, choices: false }); assert.ok(r.ok, r.reason); assert.deepEqual(r.numbers, numbers); assert.ok(drawn(r.source, 50)[50].some(a => Math.hypot(a[0] - x - 4 - i * 8, a[1] - y + i * 4) < 0.8)) }
})
const u = x => typeof x === 'object' && x !== null ? x.v : x
test('a throw: out of reach is refused, with the nearest place', () => {
  const p = film(THROW, { width: 600, height: 400 }), key = `60.${ball(p)}`, r = p.pin([{ key, to: { x: 590, y: 20 } }], { locked: l => l.label !== 'angle' })
  assert.equal(r.ok, false); assert.match(r.reason, /unlocked/); assert.equal(r.source, p.source)
  // No whole angle does more than a little better.
  const at = src => { const a = drawn(src, 60)[60].reduce((b, a) => Math.hypot(a[0] - 590, a[1] - 20) < Math.hypot(b[0] - 590, b[1] - 20) ? a : b); return Math.hypot(a[0] - 590, a[1] - 20) }
  const best = Math.min(...Array.from({ length: 360 }, (_, a) => at(p.source.replace(/angle = [\d.]+/, 'angle = ' + a)))); assert.ok(at(r.nearest.source) < best * 1.02, `${at(r.nearest.source)} ${best}`)
})
test('shapes under translate, rotate and scale know where they are', () => {
  const src = 'const ctx = document.querySelector("canvas").getContext("2d");\nconst far = 50;\nctx.translate(100, 80); ctx.rotate(Math.PI / 2); ctx.scale(2, 2);\nctx.beginPath(); ctx.arc(far, 10, 5, 0, 7); ctx.fill();'
  const p = film(src), s = p.film.get('0.0'); assert.ok(Math.abs(u(s.part('x')) - 80) < 1e-9 && Math.abs(u(s.part('y')) - 180) < 1e-9)
  const r = p.pin([{ key: '0.0', to: { y: 200 } }], { keep: [{ key: '0.0', prop: 'x' }] }); assert.ok(r.ok, r.reason); assert.match(r.source, /far = 60;/)
})
test('timers, text on the canvas, and things that are wiped', () => {
  const src = 'const c = document.getElementById("c"), ctx = c.getContext("2d"); let n = 0; const step = 5;\nconst id = setInterval(() => { n += step; ctx.clearRect(0, 0, c.width, c.height); ctx.fillText(`${n} points`, 10 + n, 20); if (n >= 40) clearInterval(id) }, 50);'
  const p = film(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); assert.ok(p.film.ended)
  const last = p.film.seen(p.film.frames - 1); assert.equal(last.length, 2); assert.equal(u(last[1].part('text')), '40 points'); assert.equal(still(last[1]).args[0], '40 points')
  const first = p.film.shapes.find(s => s.kind === 'text'), r = p.pin([{ key: first.key, value: '8 points' }]); assert.ok(r.ok, r.reason); assert.match(r.source, /step = 8/)
})
test('a program whose drawing goes wrong says so, and endless ones end', () => {
  assert.match(film('const ctx = document.querySelector("canvas").getContext("2d"); requestAnimationFrame(() => { nope() })').error.message, /nope/)
  assert.match(String(film('document.querySelector("canvas"); while (true) {}', { maxLoops: 1e4 }).error.message), /loop/)
})
test('of several ways, the one nearest to what is written, and `let` before `const`', () => {
  const p = film(THROW, { width: 600, height: 400 }), key = `69.${ball(p)}`, r = p.pin([{ key, to: { x: 473, y: 138 } }]); assert.equal(names(r), 'angle,speed', r.source)
  for (const least of [1, 2]) { const q = p.pin([{ key, to: { x: 473, y: 138 } }], { choices: false, least }); assert.equal(names(q), 'angle,speed'); assert.ok(Math.abs(q.values[0] - r.values[0]) < 1) }
  assert.ok(r.choices.length > 1); for (const c of r.choices) assert.ok(c.price >= r.price)
  // A pull so small that one of the two hardly changes says no less about which two are meant.
  const [x, y] = p.film.get(key).points[0].map(Number); assert.equal(p.pin([{ key, to: { x: x + 24, y: y - 24 } }], { choices: false, least: 2, within: 4 }).numbers.join(), r.numbers.join())
})
