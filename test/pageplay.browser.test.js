// The playground with a whole pasted page.
import { test, before, after } from 'node:test'; import assert from 'node:assert/strict'; import playwright from 'playwright-core'
let b, p, f
before(async () => { b = await playwright.chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => playwright.chromium.launch({ args: ['--no-sandbox'] })); p = await b.newPage({ viewport: { width: 1400, height: 900 } }); await p.goto('file://' + new URL('../dist/playground.html', import.meta.url).pathname); await p.waitForTimeout(600); f = p.frames().find(f => f !== p.mainFrame()) })
after(() => b?.close())
const paste = async s => { await p.click('nav >> text=Paste your own'); await p.fill('.editor textarea', s); await p.waitForTimeout(500) }, code = () => p.inputValue('.editor textarea'), said = () => p.innerText('.receipt')
const type = async (at, text) => { const r = await f.locator(at).boundingBox(); await p.mouse.click(r.x + 5, r.y + r.height / 2); await p.waitForTimeout(80); await p.keyboard.press('Control+A'); await p.keyboard.type(text); await p.keyboard.press('Enter'); await p.waitForTimeout(400) }
const PAGE = `<!DOCTYPE html>
<html lang="en">
<head><style>h1 { color: rgb(9, 8, 7) }</style></head>
<body>
  <h1>Loan &amp; more</h1>
  <input id="sum" value="200">
  <b id="out"></b>
  <script>
    const years = 3
    document.getElementById('out').textContent = '$' + document.getElementById('sum').value * years
  </script>
</body>
</html>`
test('a pasted page stays whole, and its HTML and its code can both be edited', async () => {
  await paste(PAGE); assert.equal(await code(), PAGE); assert.match(await said(), /whole page/); assert.equal(await p.isVisible('[data-tab=html]'), false)
  assert.equal(await f.evaluate(() => getComputedStyle(document.querySelector('h1')).color), 'rgb(9, 8, 7)')
  await type('h1', 'Loan & less'); const one = PAGE.replace('Loan &amp; more', 'Loan &amp; less'); assert.equal(await code(), one)
  await type('#out', '$660'); assert.equal(await code(), one.replace('"200"', '"220"')); assert.equal(await f.innerText('#out'), '$660')
  await p.click('#undo'); await p.waitForTimeout(300); assert.equal(await code(), one)
})
test('without tracing it is the same page, and a script after it leaves nothing behind', async () => {
  const was = await f.evaluate(() => document.body.innerHTML); await p.check('#plain'); await p.waitForTimeout(400); assert.equal(await f.evaluate(() => document.body.innerHTML), was); await p.uncheck('#plain')
  await p.click('nav >> text=Invoice'); await p.waitForTimeout(500); assert.equal(await f.evaluate(() => [...document.querySelectorAll('style')].some(s => /9, 8, 7/.test(s.textContent)) || document.documentElement.lang), ''); assert.equal(await p.isVisible('[data-tab=html]'), true)
})
