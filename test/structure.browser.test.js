import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'
import { open } from './shot.mjs'
import { browser } from './structure-corpus.js'; import { holdout } from './structure-holdout.js'
let b, p, f, blank
before(async () => {
  ({ b, p, f } = await open())
  blank = await p.context().newPage(); await blank.goto('about:blank'); await blank.addScriptTag({ content: fs.readFileSync(new URL('../dist/backwrite.min.js', import.meta.url), 'utf8') })
}); after(() => b?.close())

for (const c of [...browser, ...holdout]) test('structure on a page: ' + c.name, async () => {
  const r = await blank.evaluate(({ src, at, act }) => {
    document.body.innerHTML = ''
    const app = backwrite.live(src, { onEdit() {} }), bad = app.program.error?.message || app.program.mismatch()
    if (bad) return { load: bad }
    const all = () => document.body.querySelectorAll('*').length, n = all()
    const r = app.program[act](document.querySelectorAll(at[0])[at[1]])
    const d = document.implementation.createHTMLDocument(''); new Function('document', r.source)(d)
    const out = { ok: r.ok, reason: r.reason, source: r.source, note: r.structure?.note, honest: d.body.innerHTML === document.body.innerHTML, grew: all() - n }
    app.destroy(); return out
  }, c)
  assert.equal(r.load, undefined); assert.ok(r.honest, 'the page must match the plain program')
  if (c.want.refuse) { assert.equal(r.ok, false, 'should refuse, gave:\n' + r.source); assert.match(r.reason, c.want.refuse); assert.equal(r.source, c.src); assert.equal(r.grew, 0); return }
  assert.ok(r.ok, r.reason); assert.equal(r.source, c.want); if (c.name !== 'empty message appears') assert.ok(c.act === 'remove' ? r.grew < 0 : r.grew > 0)
})

// ---- the playground, by hand ----
const code = () => p.inputValue('.editor textarea'), said = () => p.innerText('.receipt'), wait = n => p.waitForTimeout(n)
const demo = async n => { await p.click(`nav >> text=${n}`); await wait(200) }
const own = async src => { await p.click('nav >> text=Paste your own'); await p.fill('.editor textarea', src); await wait(350) }
const frames = () => f.locator('[data-backwrite=selected]').count()
async function honest() {
  const [shown, plain] = await f.evaluate(s => { const d = document.implementation.createHTMLDocument(''); new Function('document', s)(d); return [document.body.innerHTML, d.body.innerHTML] }, await code())
  assert.equal(shown, plain)
}
test('playground: click a bar, Delete, undo, duplicate', async () => {
  await demo('Chart'); const start = await code()
  await f.locator('rect').nth(1).click(); await wait(80); assert.equal(await frames(), 1); assert.match(await said(), /visits\[1\] on line 3/); assert.equal(await code(), start)
  await p.keyboard.press('Delete'); await wait(120); assert.equal(await code(), start.replace('  { day: "Tue", n: 1250 },\n', '')); assert.equal(await f.locator('rect').count(), 4); assert.equal(await f.innerText('h1'), 'Visits this week: 4600'); assert.equal(await frames(), 0); assert.match(await said(), /Removed/); await honest()
  await p.keyboard.press('Delete'); await wait(80); assert.equal(await f.locator('rect').count(), 4, 'a second Delete must do nothing')
  await p.click('#undo'); await wait(150); assert.equal(await code(), start); assert.equal(await f.locator('rect').count(), 5)
  await f.locator('rect').nth(4).click(); await p.keyboard.press('Control+d'); await wait(120); assert.equal(await f.locator('rect').count(), 6); assert.match(await code(), /"Fri", n: 1400 },\n  { day: "Fri", n: 1400 },\n\]/); assert.equal(await frames(), 1); await honest()
  await p.keyboard.press('Backspace'); await wait(120); assert.equal(await code(), start)
  await p.keyboard.press('Control+z'); await wait(150); assert.equal(await f.locator('rect').count(), 6)
})
test('playground: Escape clears, arrows move, dragging still works', async () => {
  await demo('Chart'); await f.locator('rect').nth(0).click(); await p.keyboard.press('ArrowRight'); await wait(60); assert.match(await said(), /visits\[1\]/); await p.keyboard.press('ArrowLeft'); await wait(60); assert.match(await said(), /visits\[0\]/)
  await p.keyboard.press('Escape'); await wait(60); assert.equal(await frames(), 0); const s = await code(); await p.keyboard.press('Delete'); await wait(60); assert.equal(await code(), s)
  const r = await f.locator('rect').nth(0).boundingBox(); await p.mouse.move(r.x + 20, r.y + 20); await p.mouse.down(); await p.mouse.move(r.x + 20, r.y - 10, { steps: 6 }); await p.mouse.up(); await wait(80); assert.notEqual(await code(), s); assert.equal(await frames(), 0); await honest()
})
test('playground: typing is never taken for a command', async () => {
  await own('const todo = ["Milk", "Eggs", "Tea"];\ndocument.body.innerHTML = "<ul>" + todo.map(t => `<li>${t}</li>`).join("") + "</ul>";'); const s = await code()
  await f.locator('li').nth(1).click(); await wait(60); assert.doesNotMatch(await said(), /Press Delete/); assert.ok(await p.isVisible('[data-row=remove]')); await p.keyboard.press('End'); await p.keyboard.press('Backspace'); await p.keyboard.press('Control+d'); assert.equal(await f.locator('li').count(), 3); assert.equal(await code(), s)
  await p.keyboard.press('Escape'); await wait(60); assert.equal(await frames(), 1); await p.keyboard.press('Delete'); await wait(120); assert.match(await code(), /\["Milk", "Tea"\]/); await honest()
  await f.locator('li').nth(1).click(); await p.keyboard.press('Control+a'); await p.keyboard.type('Jam'); await p.keyboard.press('Enter'); await wait(120); await p.keyboard.press('Backspace'); await wait(80); assert.match(await code(), /\["Milk", "Jam"\]/)
  await p.click('.editor textarea'); await p.keyboard.press('Control+End'); await p.keyboard.press('Backspace'); await wait(300); assert.equal(await f.locator('li').count(), 2)
})
test('playground: buttons alone are enough', async () => {
  await demo('CSV'); await p.click('[data-row=next]'); await wait(100); assert.match(await said(), /line 2 of csv/); await p.click('[data-row=next]'); await wait(100); await p.click('[data-row=remove]'); await wait(150); assert.doesNotMatch(await code(), /Pears/); assert.ok(await p.isHidden('[data-row=remove]')); await honest()
  await f.locator('em').nth(0).click(); await wait(60); await p.click('[data-row=duplicate]'); await wait(150); assert.equal((await code()).match(/Apples,83/g).length, 2); await honest()
})
test('playground: things without a row say why', async () => {
  await demo('Savings'); const s = await code(); await f.locator('rect').nth(3).click(); await wait(60); assert.equal(await frames(), 1); await p.keyboard.press('Delete'); await wait(100); assert.equal(await code(), s); assert.match(await said(), /not made from a row/)
  await demo('Face'); await p.click('[data-row=next]'); await wait(100); assert.match(await said(), /no rows/)
})
test('playground: locks follow their numbers', async () => {
  await demo('Chart'); await f.locator('text').nth(4).click(); await p.keyboard.press('Control+A'); await p.keyboard.type('950'); await p.keyboard.press('Enter'); await wait(120); await p.click('[data-lock]'); await wait(150)
  await f.locator('rect').nth(0).click(); await p.keyboard.press('Delete'); await wait(120); assert.doesNotMatch(await code(), /Mon/)
  await f.locator('rect').nth(1).click(); await p.keyboard.press('Delete'); await wait(120); assert.match(await code(), /"Wed", n: 950/); assert.match(await said(), /locked/)
})
test('no page errors', () => assert.deepEqual(p.errs, []))
