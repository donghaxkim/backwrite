// The demo "Throw" (npm run build first), dragged with a real mouse and with a finger.
import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'
import browsers from 'playwright-core'
const { chromium } = browsers, url = new URL('../dist/throw.html', import.meta.url).href
let b, p, errs = []
const open = async o => { const c = await b.newContext(o), p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(url); await idle(p); return p }
const idle = async p => { let calm = 0; for (let i = 0; i < 400 && calm < 3; i++) { await p.waitForTimeout(40); calm = await p.evaluate(() => window.look().busy) ? 0 : calm + 1 } assert.ok(calm === 3, 'it settles') }
before(async () => { b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => chromium.launch({ args: ['--no-sandbox'] })); p = await open({ viewport: { width: 1360, height: 800 } }) }); after(() => b?.close())
const code = () => p.inputValue('.editor textarea'), said = () => p.innerText('.say'), value = async n => +(await code()).match(new RegExp(n + '\\b\\s*[=:] (-?[\\d.]+)'))[1]
const preset = async n => { await p.click(`nav >> text=${n}`); await idle(p) }
/** Pull moment `f` to a place on the drawing (or by [dx, dy] with `by`). Gives how far it is from there afterwards. */
async function drag(f, to, by, i) {
  const a = await p.evaluate(([f, i]) => window.moment(i, f), [f, i]), r = await p.locator('canvas').boundingBox(), x = by ? a.x + to[0] * a.scale : r.x + to[0] * a.scale, y = by ? a.y + to[1] * a.scale : r.y + to[1] * a.scale
  await p.mouse.move(a.x, a.y); await p.mouse.down(); for (let k = 1; k <= 12; k++) { await p.mouse.move(a.x + (x - a.x) * k / 12, a.y + (y - a.y) * k / 12); await p.waitForTimeout(25) } await p.mouse.up(); await p.waitForTimeout(60); await idle(p)
  const n = await p.evaluate(([f, i]) => window.moment(i, f), [f, i]); return Math.hypot(n.x - x, n.y - y) / a.scale
}
/** Where the ball is in frame `f` when the code is run with a bare canvas and nothing of Backwrite. */
const bare = f => code().then(src => { const at = [], jobs = [], ctx = new Proxy({}, { get: (t, k) => k === 'arc' ? (x, y) => { at.push([x, y]) } : () => {}, set: () => true }); new Function('document', 'requestAnimationFrame', src)({ querySelector: () => ({ width: 600, height: 400, getContext: () => ctx }) }, g => jobs.push(g)); for (let i = 0; i < f; i++) jobs.shift()(); return at.at(-1) })

test('into the hoop: angle and speed change, and the plain program goes there', async () => {
  assert.ok(await drag(75, [473, 140]) < 1.5); assert.notEqual(await value('angle'), 52); assert.notEqual(await value('speed'), 8); assert.equal(await value('gravity'), 9.8)
  const [x, y] = await bare(75); assert.ok(Math.hypot(x - 473, y - 140) < 1.5); assert.equal(await p.locator('.editor mark').count(), 2); assert.match(await said(), /angle.*speed/s)
  await p.click('#undo'); await idle(p); assert.equal(await value('angle'), 52)
})
test('a first try: whatever moment is taken, angle and speed change, the least that does it, and letting go changes nothing', async () => {
  for (const [f, wait] of [[40, 200], [56, 0], [68, 200], [69, 0], [80, 200], [90, 0]]) {
    await preset('Throw'); const a = await p.evaluate(f => window.moment(undefined, f), f), r = await p.locator('canvas').boundingBox(), x = r.x + 473 * a.scale, y = r.y + 138 * a.scale
    await p.mouse.move(a.x, a.y); await p.mouse.down(); for (let k = 1; k <= 20; k++) await p.mouse.move(a.x + (x - a.x) * k / 20, a.y + (y - a.y) * k / 20); await p.waitForTimeout(wait + 60)
    const held = await code(); await p.mouse.up(); await p.waitForTimeout(80); assert.ok(await p.evaluate(() => window.look().busy), 'the run is shown again'); await idle(p)
    assert.equal(await value('gravity'), 9.8, `moment ${f}: ${await said()}`); assert.notEqual(await value('angle'), 52); assert.notEqual(await value('speed'), 8); if (wait) assert.equal(await code(), held, `moment ${f}`)
    const at = await bare(f); assert.ok(Math.hypot(at[0] - 473, at[1] - 138) < 1.5)
  }
})
test('other throws through the same place', async () => {
  await preset('Throw'); await drag(75, [473, 140]); const angle = await value('angle'); await p.click('[data-offer] >> text=higher throw'); await idle(p)
  assert.ok(await value('angle') > angle); const at = await Promise.all(Array.from({ length: 180 }, (_, f) => bare(f + 1))); assert.ok(Math.min(...at.map(([x, y]) => Math.hypot(x - 473, y - 140))) < 2.5)
})
test('with the top held, the landing moves and the top stays', async () => {
  await preset('Throw'); const { top } = await p.evaluate(() => window.look()), [, was] = await bare(top); await p.click('#hold')
  assert.ok(await drag(92, [60, 0], true) < 2); const [, now] = await bare(top); assert.ok(Math.abs(now - was) < 1.5, `${was} ${now}`)
})
test('under the floor is refused, with the nearest place', async () => {
  await preset('Throw'); assert.ok(await drag(85, [430, 393]) > 15); const t = await said(); assert.match(t, /found (no way|only far-fetched)|Not with the numbers/); assert.match(t, /as near as it got/); assert.ok((await bare(85))[1] < 372)
})
test('locked numbers stay', async () => {
  await preset('Throw'); for (const n of ['speed', 'gravity', 'bounce', 'scale', 'floor', 'x', 'y']) await p.click(`.locks >> text=/^${n}$/`)
  await drag(60, [330, 240]); assert.equal(await value('speed'), 8); assert.equal(await value('gravity'), 9.8); assert.notEqual(await value('angle'), 52); assert.match(await said(), /line shows where it can be/)
  assert.ok(await p.locator('[data-offer]').count() >= 2, await said())
})
test('other programs: an orbit, an easing, and one that is typed in', async () => {
  await preset('Orbit'); assert.ok(await drag(60, [25, 25], true) < 1.5); assert.match(await said(), /planet|sun/)
  await preset('Easing'); assert.ok(await drag((await p.evaluate(() => window.look())).frame, [60, 0], true) < 1.5); assert.match(await said(), /up or down/)
  // A square is taken anywhere on it.
  await preset('Easing'); { const a = await p.evaluate(() => window.moment(2, window.look().frame)), x = a.x + 12 * a.scale, y = a.y + 9 * a.scale; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 20, y, { steps: 4 }); await p.mouse.move(x + 40 * a.scale, y, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(60); await idle(p); const n = await p.evaluate(() => window.moment(2, window.look().frame)); assert.ok(Math.abs(n.x - a.x - 40 * a.scale) < 2 * a.scale, `${n.x - a.x}`) }
  await p.click('nav >> text=Your own code'); await idle(p)
  await p.fill('.editor textarea', 'const ctx = document.getElementById("c").getContext("2d");\nlet t = 0;\nconst radius = 120, turn = 0.03;\nfunction go() {\n  t += turn;\n  ctx.clearRect(0, 0, 600, 400);\n  ctx.save(); ctx.translate(300, 200); ctx.rotate(t);\n  ctx.fillRect(radius, -10, 20, 20);\n  ctx.restore();\n  requestAnimationFrame(go);\n}\ngo();'); await p.waitForTimeout(600); await idle(p)
  assert.ok(await drag(20, [-30, 30], true) < 1.5, await said()); assert.notEqual(await value('radius'), 120)
  await p.fill('.editor textarea', 'let a = ;'); await p.waitForTimeout(600); await idle(p); assert.match(await said(), /error/)
})
test('an endless program is stopped, and the page goes on', async () => {
  await p.fill('.editor textarea', 'while (true) {}'); await p.waitForTimeout(1000); await idle(p); assert.match(await said(), /error|too long/); await preset('Throw'); assert.match(await said(), /hoop/)
})
test('the arrow keys move it too', async () => {
  await preset('Throw'); await p.focus('canvas'); for (let i = 0; i < 6; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700); await idle(p); assert.notEqual(await value('speed'), 8)
})
test('a phone: with a finger, without motion, and nothing sticks out', async () => {
  const q = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' }), cdp = await q.context().newCDPSession(q), send = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  assert.equal(await q.evaluate(() => document.documentElement.scrollWidth), 390)
  const a = await q.evaluate(() => window.moment(undefined, 72)), r = await q.locator('canvas').boundingBox(), x = r.x + 473 * a.scale, y = r.y + 140 * a.scale
  await send('touchStart', a.x, a.y); for (let k = 1; k <= 10; k++) { await send('touchMove', a.x + (x - a.x) * k / 10, a.y + (y - a.y) * k / 10); await q.waitForTimeout(40) } await send('touchEnd'); await q.waitForTimeout(100); await idle(q)
  const n = await q.evaluate(() => window.moment(undefined, 72)); assert.ok(Math.hypot(n.x - x, n.y - y) < 1.5); await q.context().close()
})
test('no errors on the page', () => assert.deepEqual(errs, []))
