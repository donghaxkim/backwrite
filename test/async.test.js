// Output that comes after the first run: promises, await, timers, intervals.
import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
import { Clock, ownTimers, settle } from '../src/later.js'

const wait = ms => new Promise(r => setTimeout(r, ms))
/** The program on its own, with real timers. */
async function plain(src, ms = 50) { const out = []; new Function('console', src)({ log: (...a) => { out.push(...a.map(String)) } }); await wait(ms); return out }
async function open(src, shown, opts) {
  const p = run(src, opts); assert.equal(p.error, null); await wait(50)
  const o = [...p.logged].reverse().find(o => String(o.value) === String(shown))
  assert.ok(o, 'shows ' + p.logged.map(o => o.value)); return [p, o.key]
}
const changes = (name, src, from, to, has) => test(name, async () => {
  assert.ok((await plain(src)).includes(String(from)))
  const [p, key] = await open(src, from), r = await p.editLater(key, to)
  assert.ok(r.ok, r.reason); assert.ok(r.source.includes(has), r.source); assert.equal(r.settled, true)
  assert.equal(String(r.program.find(r.key).value), String(to))
  assert.deepEqual(await plain(r.source), r.program.logs)
})
const refuses = (name, src, from, to, kind, says) => test(name, async () => {
  const [p, key] = await open(src, from), r = await p.editLater(key, to); r.program.dispose()
  assert.equal(r.ok, false); assert.equal(r.source, src); assert.equal(r.kind, kind, r.reason); assert.match(r.reason, says)
})

const later = 'const later = (ms, v) => new Promise(done => setTimeout(done, ms, v));\n'
changes('a chain of promises', 'const get = n => new Promise(r => setTimeout(() => r({ n }), 5));\nget(3).then(x => x.n * 2).then(x => console.log("got " + x)).finally(() => console.log("done"));', 'got 6', 'got 10', 'get(5)')
changes('await, through an async function', 'const load = async () => { await null; return { price: 12 }; };\n(async () => { const { price } = await load(); console.log("$" + price.toFixed(2)); })();\nconsole.log("loading");', '$12.00', '$15.50', 'price: 15.5')
changes('a value handed over by setTimeout', 'setTimeout((a, b) => console.log(a + b), 4, 10, 5);', 15, 18, '4, 13, 5')
changes('Promise.all and for await', later + '(async () => { let s = 0; for await (const x of await Promise.all([later(6, 10), later(2, 20)])) s += x; console.log("sum " + s); })();', 'sum 30', 'sum 35', '25')
changes('Promise.race', later + 'Promise.race([later(9, "slow"), later(2, "fast")]).then(v => console.log(v + "!"));', 'fast!', 'quick!', '"quick"')
changes('an async generator', 'async function* g() { for (const x of [1, 2, 3]) { await null; yield x * 10; } }\n(async () => { for await (const v of g()) console.log("v" + v); })();', 'v30', 'v50', '[1, 2, 5]')
changes('the message of a caught error', '(async () => { try { await Promise.reject(new Error("too late")); } catch (e) { console.log(`caught ${e.message}`); } })();', 'caught too late', 'caught too early', '"too early"')
changes('an error class of its own, as text', 'class AppError extends Error { constructor(c) { super(`Code ${c}`); this.name = "AppError"; } }\nPromise.reject(new AppError(404)).catch(e => console.log(String(e)));', 'AppError: Code 404', 'AppError: Code 500', 'AppError(500)')
changes('console.log handed over as a function', 'Promise.resolve("hi").then(console.log);\nsetTimeout(console.log, 3, "bye");', 'bye', 'see you', '"see you"')
changes('an interval that stops', 'let i = 0;\nconst steps = ["one", "two", "three"];\nconst id = setInterval(() => { console.log(steps[i++]); if (i === 3) clearInterval(id); }, 3);', 'three', 'four', '"four"')
changes('the timer is read from window', 'globalThis.setTimeout(() => console.log("n " + 5), 5);', 'n 5', 'n 9', '"n " + 9')
changes('the first line of a program that goes on', 'console.log("title");\nsetTimeout(() => console.log("body"), 5);', 'title', 'heading', '"heading"')
changes('a wait that is also shown', 'const ms = 4;\nsetTimeout(() => console.log("after " + ms), ms);\nsetTimeout(() => console.log("six"), 6);', 'after 4', 'after 12', 'ms = 12')

refuses('a count', 'const l = [1, 2];\nsetTimeout(() => console.log(l.length + " items"), 2);', '2 items', '3 items', 'count', /count of `l` \(line 2\)/)
refuses('what comes later is random', 'console.log("title");\nsetTimeout(() => console.log(crypto.randomUUID()), 2);', 'title', 'name', 'unsafe', /later differs/)
test('the change makes the program fail later', async () => {
  // The test runner listens for lost promises too, and would take this one for a failure of the test.
  const others = process.listeners('unhandledRejection'); process.removeAllListeners('unhandledRejection')
  try {
    const src = 'const items = { a: 1 }, key = "a";\n(async () => { await null; console.log(items[key].toFixed(0)); console.log(key); })();', [p, key] = await open(src, 'a'), r = await p.editLater(key, 'c')
    assert.equal(r.ok, false); assert.equal(r.kind, 'moved'); assert.equal(r.source, src); assert.deepEqual(r.program.logs, ['1', 'a'])
  } finally { for (const f of others) process.on('unhandledRejection', f) }
})
refuses('the change makes the program never end', 'let n = 0;\nconst by = 1;\nconst id = setInterval(() => { n += by; if (n === 3) { clearInterval(id); console.log("by " + by); } }, 2);', 'by 1', 'by 2', 'moved', /cannot reach/)
test('timing decides what is shown', async () => {
  const p = run('const t = performance.now(), n = 5;\nsetTimeout(() => console.log("took " + (performance.now() - t) + " " + n), 3);'); await wait(30)
  const r = await p.editLater(0, String(p.logged[0].value).replace(/5$/, '6')); assert.equal(r.ok, false); assert.match(r.reason, /came out differently/)
})

test('a real wait on something outside cannot be repeated', async () => {
  const src = 'realSoon(() => console.log("n " + 5));', [p, key] = await open(src, 'n 5', { globals: { realSoon: f => { wait(20).then(f) } } }), r = await p.editLater(key, 'n 6')
  assert.equal(r.ok, false); assert.match(r.reason, /outside your code/)
})
test('a program that never ends: what came is checked, the rest is said to be open', async () => {
  const src = 'let n = 0;\nconst id = setInterval(() => { n += 2; console.log("t " + n); }, 4);\nglobalThis.stopIt = () => clearInterval(id);'
  const [p, key] = await open(src, 't 4'), r = await p.editLater(key, 't 6'); globalThis.stopIt(); r.program.dispose()
  assert.ok(r.ok, r.reason); assert.equal(r.settled, false); assert.match(r.source, /n \+= 3/)
  const out = await plain(r.source, 40); globalThis.stopIt(); assert.equal(out[1], 't 6')
})
test('an endless program that is also slow stops at the time limit', async () => {
  const [p, key] = await open('console.log("hey");\n(function f() { const t = performance.timeOrigin + performance.now(); let s = 0; for (let i = 0; i < 2e5; i++) s += i % 7; setTimeout(f, 1); })();', 'hey'), t = Date.now()
  const r = await p.editLater(key, 'you'); r.program.dispose(); assert.ok(Date.now() - t < 10000); assert.equal(r.settled, false)
})
test('edit() stays synchronous, and says so when it cannot wait', async () => {
  const [p, key] = await open('console.log("a");\nsetTimeout(() => console.log("b"), 2);', 'b'), r = p.edit(key, 'c')
  assert.equal(r.ok, false); assert.equal(r.kind, 'late'); assert.equal(r.program, p)
  assert.equal(p.edit(0, 'z').ok, true)
})
test('a second edit can follow the first', async () => {
  const [p, key] = await open(later + 'later(3, 20).then(v => console.log("v " + v));', 'v 20')
  let r = await p.editLater(key, 'v 30'); assert.ok(r.ok); r = await r.program.editLater(key, 'v 41'); assert.ok(r.ok); assert.deepEqual(await plain(r.source), ['v 41'])
})
test('an edit can be given up half-way', async () => {
  const said = [], [p, key] = await open(later + 'later(3, 20).then(v => console.log("v " + v));', 'v 20', { console: { log: x => said.push(x) } }), signal = {}
  const r = p.editLater(key, 'v 30', { signal }); signal.stopped = true; signal.now.dispose(); assert.equal((await r).kind, 'stopped'); const n = said.length; await wait(20); assert.equal(said.length, n)
})
test('a timer that keeps going does not use up the loop limit', async () => {
  const p = run('let n = 0;\nconst id = setInterval(() => { for (let i = 0; i < 400; i++) n++; if (n >= 4000) { clearInterval(id); console.log("n " + n); } }, 1);', { maxLoops: 1000 })
  await wait(80); assert.deepEqual(p.logs, ['n 4000'])
})
test('tracing does not change what resolve is given', async () => {
  const src = 'const o = { n: 1 };\nnew Promise(r => setTimeout(r, 1, o)).then(x => console.log(x === o));\nnew Promise(r => r(o)).then(x => console.log(x === o));'
  const p = run(src); await wait(20); assert.deepEqual(p.logs, await plain(src))
})
test('the clock of a check fires in the order of the real one', async () => {
  let s = 11; const R = n => (s = s * 48271 % 2147483647) % n
  for (let i = 0; i < 12; i++) {
    let id = 0
    const job = d => { const me = ++id, ms = R(5) * 25, say = `console.log(${me});`, inner = d ? job(d - 1) + job(d - 1) : ''
      return [`setTimeout(() => { ${say} ${inner} }, ${ms});`, `Promise.resolve().then(() => { ${say} ${inner} });`, `(async () => { await null; ${say} await new Promise(r => setTimeout(r, ${ms})); console.log("${me}b"); ${inner} })();`, `{ let n = 0; const k = setInterval(() => { console.log("${me}." + n); if (++n === 2) clearInterval(k); }, ${ms + 25}); }`][R(4)] }
    // Whole steps of 25 ms, each timer nudged by its own number, so that a busy machine cannot swap two of them.
    const src = job(2) + job(1), out = [], clock = new Clock(globalThis)
    new Function('console', 'setTimeout', 'setInterval', 'clearInterval', src)({ log: x => out.push(String(x)) }, clock.setTimeout, clock.setInterval, clock.clearInterval)
    const r = await settle(clock, { steps: 500, until: Date.now() + 5000 }); assert.ok(r.quiet)
    const p = run(src); await wait(450)
    assert.deepEqual([...p.logs].sort(), [...out].sort(), src)
    // Timers that end up on the same moment by different routes may swap in real life; one route never does.
    if (!/setTimeout[\s\S]*setTimeout|setInterval/.test(src)) assert.deepEqual(p.logs, out, src)
  }
})
test('only real window timers are renamed for the plain run', async () => {
  const { parse } = await import('acorn'), go = s => ownTimers(s, parse(s, { ecmaVersion: 'latest' }))
  assert.equal(go('window.setTimeout(f, 1); a.setTimeout(f); window.open()'), 'setTimeout(f, 1); a.setTimeout(f); window.open()')
  assert.equal(go('function g(setTimeout) { window.setTimeout(f) }'), 'function g(setTimeout) { window.setTimeout(f) }')
})
