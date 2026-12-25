// Pages used the way a person uses them: buttons and forms first, then edits. In the real playground.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { open } from './shot.mjs'
let b, p, f
before(async () => { ({ b, p, f } = await open()) })
after(() => b.close())
const said = () => p.innerText('.receipt'), code = () => p.inputValue('.editor textarea')
const paste = async page => { await p.click('nav >> text=Paste your own'); await p.fill('.editor textarea', page); await p.waitForTimeout(450) }
const retype = async (sel, to) => { await f.locator(sel).first().click(); await f.locator('input[data-backwrite]').fill(to); const was = await said(); await p.keyboard.press('Enter'); for (let i = 0; i < 40 && await said() === was; i++) await p.waitForTimeout(100); await p.waitForTimeout(100) }
const page = (body, js) => `<!DOCTYPE html><html><body>${body}<script>\n${js}\n</script></body></html>`

test('buttons that call functions by name from the HTML', async () => {
  await paste(page('<button id="b" onclick="add(2); log(\'x\')">Add</button><p id="t"></p><div id="l"></div>', 'const price = 5;\nlet n = 0;\nfunction add(k) { n += k; show() }\nconst log = s => { document.title = s };\nfunction show() { document.getElementById("t").textContent = "$" + price; document.getElementById("l").innerHTML = `<i onclick="add(1)">${n} in all</i>` }\nshow();'))
  await f.click('#b'); assert.equal(await f.innerText('#l'), '2 in all'); assert.equal(await f.title(), 'x')
  await f.locator('#l i').evaluate(e => e.click()); assert.equal(await f.innerText('#l'), '3 in all')
  await retype('#t', '$7'); assert.match(await code(), /price = 7/); await f.click('#b'); assert.equal(await f.innerText('#l'), '2 in all')
  await p.check('#plain'); await p.waitForTimeout(300); await f.click('#b'); assert.equal(await f.innerText('#l'), '2 in all'); await p.uncheck('#plain'); await p.waitForTimeout(300)
  await p.click('nav >> text=Invoice'); await p.waitForTimeout(400); assert.equal(await f.evaluate(() => typeof add), 'undefined')
})
const shop = page('<form id="form"><input id="what"><button>Save</button></form><h2>My list</h2><ul id="list"></ul><p id="tags"></p><p id="sum"></p>', `const things = JSON.parse(localStorage.getItem("things")) || [];
const tags = JSON.parse(localStorage.getItem("tags")) || ["Home", "Work"];
function show() {
  localStorage.setItem("things", JSON.stringify(things)); localStorage.setItem("tags", JSON.stringify(tags));
  document.getElementById("list").innerHTML = things.map(t => "<li>" + t + "</li>").join("");
  document.getElementById("tags").innerHTML = tags.map(t => "<b>" + t + "</b>").join(" ");
  document.getElementById("sum").textContent = "Total " + things.reduce((s, t) => s + t.length, 0);
}
document.getElementById("form").onsubmit = e => { e.preventDefault(); things.push(document.getElementById("what").value); show() };
show();`)
test('a form that handles its own submit, and saved data that does not hide an edit', async () => {
  await paste(shop)
  await f.fill('#what', 'Lamp'); await f.click('#form button'); assert.equal(await f.innerText('#list'), 'Lamp')
  await retype('#tags b', 'House'); assert.match(await code(), /\["House", "Work"\]/); assert.equal(await f.innerText('#tags b'), 'House'); assert.equal(await f.innerText('#list'), 'Lamp', 'what was added is still there')
  await retype('#tags b', 'Garden'); assert.match(await code(), /\["Garden", "Work"\]/)
})
test('after a click has drawn everything again, its texts can still be edited', async () => {
  await paste(page('<button id="b" onclick="only(90)">90 or more</button><ul id="l"></ul><p id="n"></p>', 'const all = [{ name: "Ada", mark: 95 }, { name: "Bo", mark: 71 }];\nfunction row(s) { return `<li><b>${s.name}</b> <i>${s.mark}</i> <u>of 100</u></li>` }\nfunction show(list) { document.getElementById("l").innerHTML = list.map(row).join(""); document.getElementById("n").textContent = list.length + " shown" }\nfunction only(k) { show(all.filter(s => s.mark >= k)) }\nshow(all);'))
  await f.click('#b'); assert.equal(await f.innerText('#n'), '1 shown')
  await retype('#l b', 'Eve'); assert.match(await code(), /name: "Eve", mark: 95/); assert.equal(await f.innerText('#n'), '2 shown')
  await f.click('#b'); await retype('#l i', '97'); assert.match(await code(), /name: "Eve", mark: 97/)
  await f.click('#b'); await retype('#l u', 'of 50'); assert.match(await code(), /of 50/)
  await f.click('#b'); await retype('#n', '3 shown'); assert.match(await said(), /after something was done on the page/)
})
test('refusals say what is really in the way', async () => {
  await paste(shop)
  await retype('#sum', 'Total 9'); assert.match(await said(), /empty list/)
  await f.fill('#what', 'Lamp'); await f.click('#form button'); await retype('#list li', 'Bulb'); assert.match(await said(), /after something was done on the page|localStorage\.getItem\("things"\) \(line \d+\)/)
  await f.click('h2', { position: { x: 8, y: 12 } }); assert.equal(await f.locator('input[data-backwrite]').count(), 1); await p.keyboard.press('Escape')
  const before = await said(); await f.click('#form button'); assert.equal(await said(), before, 'nothing is said about a button'); assert.equal(await f.locator('input[data-backwrite]').count(), 0)
  const r = await f.locator('#form button').boundingBox(); await p.keyboard.down('Alt'); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await p.keyboard.up('Alt'); assert.equal(await f.locator('input[data-backwrite]').count(), 1, 'Alt is for its label'); await p.keyboard.press('Escape')
})
test('a text that is drawn again under the pointer still answers', async () => {
  await paste(page('<div id="t"></div>', 'const word = "Hours";\nsetInterval(() => { document.getElementById("t").innerHTML = new Date().getHours() + "<br><span>" + word + "</span>" });'))
  await p.waitForTimeout(200); const r = await f.locator('#t span').boundingBox().catch(() => null) || await f.locator('#t').boundingBox()
  await p.mouse.move(r.x + 10, r.y + r.height - 6); await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up(); await p.waitForTimeout(80)
  assert.ok(await f.locator('input[data-backwrite]').count() || /keeps changing/.test(await said()), await said())
})
test('an error from pasting the code first goes away once its HTML is there', async () => {
  await p.click('nav >> text=Paste your own'); await p.fill('.editor textarea', 'document.getElementById("t").textContent = "Hi";'); await p.waitForTimeout(400); assert.match(await said(), /null.*under HTML/s)
  await p.click('[data-tab=html]'); await p.fill('.html', '<p id="t"></p>'); await p.waitForTimeout(500); assert.doesNotMatch(await said(), /null/); assert.equal(await f.innerText('#t'), 'Hi')
})
