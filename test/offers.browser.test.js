// The same offers as buttons in the real playground, and text that a page writes while it starts.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { open } from './shot.mjs'
let b, p, f
before(async () => { ({ b, p, f } = await open()) })
after(() => b.close())
const said = () => p.innerText('.receipt'), code = () => p.inputValue('.editor textarea')
const paste = async page => { await p.click('nav >> text=Paste your own'); await p.fill('.editor textarea', page); await p.waitForTimeout(450) }
const until = async was => { for (let i = 0; i < 60 && await said() === was; i++) await p.waitForTimeout(100); await p.waitForTimeout(60) }
const retype = async (sel, to) => { await f.locator(sel).first().click(); await f.locator('input[data-backwrite]').fill(to); const was = await said(); await p.keyboard.press('Enter'); await until(was) }
const choose = async text => { const was = await said(); await p.click(`.receipt button >> text=${text}`); await until(was) }
const page = (body, js) => `<!DOCTYPE html><html><body>${body}<script>\n${js}\n</script></body></html>`

test('a word shown twice: one button changes both, and undo takes it back', async () => {
  const src = 'const from = "Oslo";\ndocument.body.innerHTML = "<h2>" + from + " to " + from + "</h2>";'
  await paste(src); await retype('h2', 'Bergen to Oslo')
  assert.match(await said(), /used in 2 parts/); assert.match(await said(), /Or let it read:\s*Bergen to Bergen/); assert.equal(await code(), src)
  await choose('Bergen to Bergen')
  assert.equal(await f.innerText('h2'), 'Bergen to Bergen'); assert.match(await code(), /from = "Bergen"/); assert.match(await said(), /is now/)
  await p.click('#undo'); await p.waitForTimeout(300); assert.equal(await code(), src); assert.equal(await f.innerText('h2'), 'Oslo to Oslo')
})
test('a date whose weekday was not retyped', async () => {
  await paste('const day = new Date(2024, 4, 8);\ndocument.body.innerHTML = `<p>${day.toDateString()}</p>`;'); await retype('p', 'Wed May 09 2024')
  assert.match(await said(), /Or let it read:\s*Thu May 09 2024/); await choose('Thu May 09 2024')
  assert.equal(await f.innerText('p'), 'Thu May 09 2024'); assert.match(await code(), /2024, 4, 9/)
})
test('a number in a formula, when nothing else does it', async () => {
  await paste('const turn = Math.PI;\ndocument.body.innerHTML = `<p>${turn * 180 / Math.PI}</p>`;'); await retype('p', '90')
  assert.match(await said(), /part of how the answer is worked out/); assert.match(await said(), /Or change:/); await choose('180 to 90')
  assert.equal(await f.innerText('p'), '90'); assert.match(await code(), /\* 90/)
})
test('an offer is gone once something else was done', async () => {
  await paste('const from = "Oslo", by = "bus";\ndocument.body.innerHTML = `<h2>${from} to ${from}</h2><p>${by}</p>`;'); await retype('h2', 'Bergen to Oslo'); await retype('p', 'train')
  assert.match(await code(), /"Oslo", by = "train"/); assert.doesNotMatch(await said(), /Bergen/)
})
test('document.write while the page starts', async () => {
  await paste(page('<h1 id="top">Shop</h1>', 'const items = [["tea", 4], ["jam", 6]];\ndocument.write("<table><tr>");\ndocument.write("<th>What</th><th>Cost</th></tr>");\nfor (const [name, cost] of items) { document.write("<tr class=row><td>" + name); document.write("</td><td>$" + cost + "</td></tr>") }\ndocument.write("</table><p>All: <b>$" + items.reduce((s, i) => s + i[1], 0) + "</b> &amp; no more</p>");\ndocument.querySelector("b").title = "sum";'))
  assert.doesNotMatch(await said(), /cannot trace/)
  assert.equal(await f.innerText('#top'), 'Shop', 'what the page had is still there'); assert.equal(await f.locator('table tr').count(), 3); assert.equal(await f.locator('table').count(), 1)
  await retype('.row td', 'coffee'); assert.match(await code(), /\["coffee", 4\]/); assert.equal(await f.innerText('.row td'), 'coffee')
  await retype('b', '$12'); assert.equal(await f.innerText('b'), '$12'); assert.doesNotMatch(await code(), /, 0\)\)? \+ 2/)
  await retype('th', 'Item'); assert.match(await code(), /<th>Item<\/th>/); assert.equal(await f.locator('h1').count(), 1)
  await p.check('#plain'); await p.waitForTimeout(300); assert.equal(await f.innerText('.row td'), 'coffee'); assert.equal(await f.innerText('#top'), 'Shop'); await p.uncheck('#plain'); await p.waitForTimeout(300)
})
test('why written text cannot change', async () => {
  await paste('const l = ["a", "b"];\ndocument.write("<p>" + l.length + " in all</p>");\ndocument.querySelector("p").className = "seen";'); const was = await said(); await f.click('.seen', { position: { x: 12, y: 8 } }); await f.locator('input[data-backwrite]').fill('5 in all'); await p.keyboard.press('Enter'); await until(was); assert.match(await said(), /count of l \(line 2\)/)
})
test('what was written and then changed belongs to the change', async () => {
  await paste('document.write("<p id=a>one</p><p>two</p>");\nconst better = "three";\ndocument.getElementById("a").textContent = better;'); await retype('#a', 'four'); assert.match(await code(), /better = "four"/); assert.match(await code(), />one</)
})
test('the number beside a slider', async () => {
  await paste(page('<label>Size <output></output><input type="range" min="0" max="9000"></label>', 'const size = 4500;\ndocument.querySelector("input").value = size;\ndocument.querySelector("output").value = Math.round(size).toLocaleString("en-US");'))
  await retype('output', '5,500'); assert.match(await code(), /size = 5500/); assert.equal(await f.innerText('output'), '5,500')
  assert.deepEqual(p.errs, [])
})
