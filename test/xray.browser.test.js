// The X-ray demo as a person uses it, and xray() on real page elements. Needs dist/xray.html (node build.js).
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import browsers from 'playwright-core'
const other = process.env.BROWSER, file = new URL('../dist/xray.html', import.meta.url).href
let b, p, f, errs
const launch = () => other ? browsers[other].launch() : browsers.chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-features=IsolateSandboxedIframes', '--disable-site-isolation-trials'] }).catch(() => browsers.chromium.launch({ args: ['--no-sandbox'] }))
async function open(opts) { const p = await (await b.newContext(opts)).newPage(); errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); await p.goto(file); await p.waitForTimeout(700); return p }
before(async () => { b = await launch(); p = await open({ viewport: { width: 1360, height: 850 } }); f = p.frames()[1] }); after(() => b?.close())
const said = () => p.innerText('.say'), marks = c => f.locator(`[data-marks] .${c}`).count(), until = async g => { for (let i = 0; i < 60; i++) { if (await g()) return; await p.waitForTimeout(100) } assert.fail('it did not happen: ' + await said()) }
const over = async (sel, dx = 12) => { await f.locator(sel).first().scrollIntoViewIfNeeded(); const r = await f.locator(sel).first().boundingBox(); await p.mouse.move(r.x + r.width - dx, r.y + r.height / 2); await p.waitForTimeout(150); return r }
const paste = async text => { await p.click('#own'); await p.fill('dialog textarea', text); await p.click('#show'); await p.waitForTimeout(900) }

test('the switch marks every number, and names what is worth a look', async () => {
  assert.equal(await f.locator('[data-marks]').count(), 0); await p.click('#switch'); await p.waitForTimeout(1100)
  assert.equal(await marks('typed'), 16); assert.equal(await marks('made'), 11); assert.match(await said(), /4 numbers are worth a look/); assert.match(await said(), /The 4 numbers above it add up to 107,500. This says 112,400/); assert.match(await said(), /isn't necessarily wrong/)
  assert.equal((await f.locator('[data-marks] span').allInnerTexts()).join(), '≠ 107,500')
})
test('pointing at a number lights up its places in the code', async () => {
  await over('tfoot td:last-child', 20); assert.match(await said(), /\$112,400\s*is typed in/); assert.equal(await p.innerText('pre mark.typed'), '112,400'); await p.waitForTimeout(700)
  const m = await p.locator('pre mark.typed').boundingBox(), box = await p.locator('pre').boundingBox(); assert.ok(m.x > box.x && m.x + m.width < box.x + box.width && m.y > box.y && m.y < box.y + box.height, 'it is in view')
  await f.locator('.value').nth(2).hover({ position: { x: 20, y: 15 } }); await p.waitForTimeout(150); assert.match(await said(), /is calculated/); assert.equal(await p.innerText('pre mark.made'), 'revenue / orders'); assert.equal(await p.locator('pre mark.typed').count(), 6)
})
test('typing over a calculated number changes the code, and undo takes it back', async () => {
  const r = await over('tbody td:last-child'); await p.mouse.click(r.x + r.width - 12, r.y + r.height / 2); await p.keyboard.press('Control+A'); await p.keyboard.type('$43,000'); await p.keyboard.press('Enter')
  await until(async () => /The code changed on line 12/.test(await said())); assert.equal(await f.innerText('tbody td:last-child >> nth=0'), '$43,000'); assert.match(await p.innerText('pre'), /tins: 2150, price: 20 /); await p.waitForTimeout(300)
  assert.equal((await f.locator('[data-marks] span').allInnerTexts()).join(), '≠ 111,800', 'it looked again')
  await p.click('[data-undo]'); await until(async () => /price: 18 /.test(await p.innerText('pre'))); assert.equal(await f.innerText('tbody td:last-child >> nth=0'), '$38,700')
})
test('with the keyboard only', async () => {
  await p.keyboard.press('Escape'); await p.focus('#switch'); await p.keyboard.press('Space'); await p.waitForTimeout(300); assert.equal(await p.getAttribute('#switch', 'aria-checked'), 'false'); await p.keyboard.press('Space'); await p.waitForTimeout(1000)
  for (let i = 0; i < 4 && !/2026/.test(await said()); i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(80) }
  assert.match(await said(), /is (typed in|calculated)/); const label = await f.evaluate(() => document.activeElement.getAttribute('aria-label')); assert.match(label, /typed in|calculated/)
  await p.keyboard.press('Tab'); await p.waitForTimeout(80); assert.match(await said(), /\$125,400\s*is calculated/)
  await p.keyboard.press('Enter'); await p.waitForTimeout(100); assert.equal(await f.locator('input[data-backwrite]').count(), 1); await p.keyboard.press('Escape'); await p.keyboard.press('Escape')
})
test('your own page: numbers in its HTML, a dark background, and what the code cannot know', async () => {
  await paste('<!DOCTYPE html><html><head><style>body{background:#111;color:#eee}</style></head><body><p>Members: <b id="m"></b></p><p>Renewed: <b>93%</b></p><p id="r"></p><script>\nconst members = ["a", "b", "c"];\ndocument.getElementById("m").textContent = members.length;\ndocument.getElementById("r").textContent = "Lucky number " + Math.floor(Math.random() * 90 + 10);\n</script></body></html>')
  assert.equal(await marks('typed'), 1); assert.equal(await marks('made'), 1); assert.equal(await marks('other'), 1); assert.equal(await f.locator('[data-marks] .dark').count(), 3)
  await over('p:nth-of-type(2) b', 5); assert.match(await said(), /Typed into the page's HTML, line/); assert.equal(await p.innerText('pre mark.typed'), '93'); await over('#r', 1).catch(() => {}); assert.match(await p.innerText('.legend'), /from elsewhere/)
})
test('your own page: only code, an error, nothing pasted, and back', async () => {
  await paste('document.body.innerHTML = "<p>" + 6 * 7 + "</p>"'); assert.equal(await f.innerText('p'), '42')
  await paste('const = 5'); assert.match(await said(), /doesn't run here[^]*Unexpected token/)
  await p.click('#own'); await p.fill('dialog textarea', ' '); await p.click('#show'); assert.match(await p.innerText('dialog'), /Paste a page/); await p.click('#back'); await until(async () => /4 numbers/.test(await said()))
})
test('what is pasted stays in the frame: no network, no way to the page around it', async () => {
  await paste('<p id="a">1</p><script>try { parent.document.title = "taken" } catch (e) { document.getElementById("a").textContent = "no 7" }\nconst i = new Image(); i.src = "https://example.com/x.png";</script>'); assert.notEqual(await p.title(), 'taken'); assert.equal(await f.innerText('#a'), 'no 7')
  errs = errs.filter(e => !/Content Security Policy|Refused|Blocked a frame|violates/i.test(e)); await p.click('#own'); await p.click('#back'); await p.waitForTimeout(500)
})
test('on a phone: the first tap tells, the second types, and nothing sticks out', async () => {
  assert.deepEqual(errs, []); if (other === 'firefox') return // it can't act as a phone
  const was = p; p = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: other !== 'webkit' }); f = p.frames()[1]
  try {
    await p.tap('#switch'); await p.waitForTimeout(1100); const v = f.locator('.value').first(), tap = () => v.tap({ position: { x: 30, y: 14 } })
    await tap(); await p.waitForTimeout(150); assert.match(await said(), /is calculated/); assert.equal(await f.locator('input[data-backwrite]').count(), 0); await tap(); await p.waitForTimeout(150); assert.equal(await f.locator('input[data-backwrite]').count(), 1)
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); assert.deepEqual(errs, [])
  } finally { p = was; f = p.frames()[1] }
})
