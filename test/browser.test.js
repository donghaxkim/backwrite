import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'
import { open } from './shot.mjs'
let b, p, f
before(async () => { ({ b, p, f } = await open()) }); after(() => b?.close())
const code = () => p.inputValue('.editor textarea'), said = () => p.innerText('.receipt')
const demo = async n => { await p.click(`nav >> text=${n}`); await p.waitForTimeout(200) }
const own = async src => { await p.click('nav >> text=Paste your own'); await p.fill('.editor textarea', src); await p.waitForTimeout(350) }
async function drag(sel, dx, dy, at = [0.5, 0.5], i = 0) {
  const r = await f.locator(sel).nth(i).boundingBox(), x = r.x + r.width * at[0], y = r.y + r.height * at[1]
  await p.mouse.move(x, y); await p.mouse.down(); for (let k = 1; k <= 8; k++) { await p.mouse.move(x + dx * k / 8, y + dy * k / 8); await p.waitForTimeout(20) }
  await p.waitForTimeout(40); await p.mouse.up(); await p.waitForTimeout(80)
  return { before: r, after: await f.locator(sel).nth(i).boundingBox() }
}
async function retype(sel, text, i = 0) { await f.locator(sel).nth(i).click(); await p.keyboard.press('Control+A'); await p.keyboard.type(text); await p.keyboard.press('Enter'); await p.waitForTimeout(120) }
/** The page must equal what the plain program draws. */
async function honest() {
  const src = await code(), shown = await f.evaluate(() => document.body.innerHTML)
  const plain = await f.evaluate(s => { const d = document.implementation.createHTMLDocument(''); new Function('document', s)(d); return d.body.innerHTML }, src)
  assert.equal(shown, plain)
}

test('invoice: the clip, start to finish', async () => {
  await demo('Invoice'); await retype('h2', '$600'); assert.match(await code(), /price = 200/); await honest()
  await p.fill('.editor textarea', (await code()).replace('qty * price', 'qty * price * 0.9')); await p.waitForTimeout(350)
  assert.equal(await f.innerText('h2'), '$540')
  await retype('h2', '$810'); assert.match(await code(), /price = 300;/); assert.match(await code(), /\* 0\.9/); assert.equal(await f.innerText('h2'), '$810'); await honest()
})
test('invoice: choices, undo and words', async () => {
  await demo('Invoice'); await retype('h2', '$720'); assert.match(await code(), /price = 240/)
  await p.click('.receipt >> text=qty: 3 to 4'); await p.waitForTimeout(200); assert.match(await code(), /qty = 4;\nconst price = 180/)
  await p.click('#undo'); await p.waitForTimeout(150); assert.match(await code(), /qty = 3;\nconst price = 180/)
  await retype('p', '3 chairs at $180 each'); assert.match(await code(), /chairs at/); await honest()
})
test('chart: drag a bar, and it stays under the pointer', async () => {
  await demo('Chart'); const r = await drag('rect', 0, -60, [0.5, 0.1], 0)
  assert.ok(Math.abs(r.before.y - 60 - r.after.y) < 2, `top moved ${r.before.y - r.after.y}`); assert.match(await code(), /"Mon", n: 9\d\d /); assert.match(await code(), /scale = 0\.16/); await honest()
})
test('chart: retype the sum, a label and a value', async () => {
  await demo('Chart'); await retype('h1', 'Visits this week: 6000'); assert.equal(await f.innerText('h1'), 'Visits this week: 6000')
  await retype('text', 'Sun', 1); assert.match(await code(), /"Sun"/); await retype('text', '800', 0); assert.match(await code(), /"Sun", n: 800/); await honest()
})
test('savings: last bar moves the rate, first bar moves the start', async () => {
  await demo('Savings'); await drag('rect', 0, -50, [0.5, 0.2], 29); assert.match(await code(), /start = 1000/); assert.doesNotMatch(await code(), /rate = 0\.05;/); assert.doesNotMatch(await p.innerText('.receipt p'), /10/); await honest()
  await demo('Savings'); await drag('rect', 0, -20, [0.5, 0.2], 0); assert.doesNotMatch(await code(), /start = 1000;/); assert.match(await code(), /rate = 0\.05;/); await honest()
})
test('csv: drag and retype inside a string', async () => {
  await demo('CSV'); const r = await drag('b', 48, 0, [0.8, 0.5], 0); assert.ok(Math.abs(r.after.width - r.before.width - 48) < 2); assert.match(await code(), /Apples,103/); await retype('em', '50', 1); assert.match(await code(), /Pears,50/); await honest()
})
test('face: two directions at once, mirrored', async () => {
  await demo('Face'); const r = await drag('circle', 20, 30, [0.15, 0.5], 2); assert.ok(Math.abs(r.after.x - r.before.x - 20) < 2 && Math.abs(r.after.y - r.before.y - 30) < 2); assert.match(await code(), /middle = 200/); await honest()
  await drag('circle', 0, 25, [0.5, 0.5], 4); assert.match(await code(), /nose = \{ y: 2[12]/); await honest()
})
test('own code: flex bars that grow upward', async () => {
  await own(`const data = [40, 90, 60];\nconst wrap = document.createElement("div");\nwrap.style.cssText = "display:flex;align-items:flex-end;gap:8px;height:260px";\nfor (const v of data) {\n  const bar = document.createElement("div");\n  bar.className = "bar";\n  bar.style.width = "50px";\n  bar.style.height = v * 2 + "px";\n  bar.style.background = "teal";\n  wrap.appendChild(bar);\n}\ndocument.body.appendChild(wrap);`)
  const r = await drag('.bar', 0, -40, [0.5, 0.2], 0); assert.ok(Math.abs(r.after.height - r.before.height - 40) < 2); assert.match(await code(), /\[60, 90, 60\]/); await honest()
})
test('own code: bars scaled to the tallest', async () => {
  const src = `const data = [40, 80, 100];\nconst max = Math.max(...data);\ndocument.body.innerHTML = '<div style="display:flex;align-items:flex-end;gap:8px;height:300px">' + data.map(v => \`<div class="bar" style="width:50px;background:teal;height:\${v / max * 200}px"></div>\`).join("") + "</div>";`
  await own(src); await drag('.bar', 0, -40, [0.5, 0.2], 0); assert.match(await code(), /\[60, 80, 100\]/); await honest()
  await own(src); const r = await drag('.bar', 0, 60, [0.5, 0.2], 2); assert.ok(Math.abs(r.before.height - r.after.height - 60) < 2, await code()); await honest()
})
test('own code: moving with translate and left/top', async () => {
  await own(`const dot = { x: 60, y: 40 };\ndocument.body.innerHTML = \`<div id="d" style="width:40px;height:40px;background:teal;transform:translate(\${dot.x}px, \${dot.y}px)"></div>\`;`)
  await drag('#d', 30, 20); assert.match(await code(), /x: 90, y: 60/); await honest()
  await own(`const pos = [80, 120];\nconst el = document.createElement("div");\nObject.assign(el.style, { position: "absolute", width: "40px", height: "40px", background: "teal", left: pos[0] + "px", top: pos[1] + "px" });\nel.id = "d";\ndocument.body.append(el);`)
  await drag('#d', 50, -30); assert.match(await code(), /\[130, 90\]/); await honest()
})
test('own code: resize a box from its edge, keeping the unit', async () => {
  await own(`const el = document.createElement("div");\nObject.assign(el.style, { position: "absolute", width: "80px", height: "80px", background: "teal", left: "90px", top: "120px" });\nel.id = "d";\ndocument.body.append(el);`)
  const r = await drag('#d', 40, 0, [0.97, 0.5]); assert.ok(Math.abs(r.after.width - 120) < 2); assert.match(await code(), /width: "120px", height: "80px"/); await honest()
  await drag('#d', 0, 30); assert.match(await code(), /left: "90px", top: "150px"/)
})
test('refusals explain themselves', async () => {
  await own('const list = ["a", "b"];\ndocument.body.innerHTML = "<h2>" + list.length + " items</h2>";'); await retype('h2', '5 items'); assert.match(await said(), /count of list \(line 2\)/); assert.equal(await p.innerText('.editor .cause'), 'list.length'); await honest()
  // A refusal is cleared by the next change to the code.
  await p.fill('.editor textarea', 'const x = 1;'); assert.equal(await p.locator('.editor .cause').count(), 0)
  await own('const x = 1;\nthrow new Error("boom");'); assert.match(await said(), /boom/)
  await own('const = 5'); assert.match(await said(), /Unexpected token/)
  await own('let i = 0; while (true) { i++ }'); await p.waitForFunction(() => /Stopped/.test(document.querySelector('.receipt').innerText), null, { timeout: 15000 })
})
test('drags and clicks that cannot work say why, and where', async () => {
  const cause = async () => (await p.locator('.editor .cause').allInnerTexts()).join('')
  const bar = h => `const list = ["a", "b", "c"];\nconst scores = [40, 60];\nconst top = Math.max(...scores);\ndocument.body.innerHTML = \`<div class="bar" style="width:60px;background:teal;height:\${${h}}px"></div>\`;`
  await own(bar('list.length')); await drag('.bar', 0, 40, [0.5, 0.5]); assert.match(await said(), /count of list \(line 4\)/); assert.equal(await cause(), 'list.length'); await honest()
  await own(bar('Math.min(80, scores[1])')); await drag('.bar', 0, 90, [0.5, 0.5]); assert.match(await said(), /never goes above 80/); assert.equal(await cause(), ''); await honest()
  await own(`const list = ["a", "b"];\nconst h = document.createElement("h2");\nh.textContent = list.length;\ndocument.body.append(h);`)
  await f.click('h2'); await p.waitForTimeout(150); assert.equal(await f.locator('input').count(), 0); assert.match(await said(), /count of list \(line 3\)/); assert.equal(await cause(), 'list.length'); await honest()
  await own('const n = 80;\ndocument.body.innerHTML = `<div class="bar" style="background:teal;height:20px;width:${n}px"></div>`;'); await drag('.bar', 40, 0); assert.match(await code(), /n = 120/)
  await p.click('.receipt >> text=Lock n'); await p.waitForTimeout(200); await drag('.bar', 40, 0); assert.match(await said(), /locked: n \(line 1\)/); assert.equal(await cause(), '120'); await honest()
})
test('always ask, and run without backwrite', async () => {
  await demo('Invoice'); await p.check('#ask'); await retype('h2', '$720'); assert.match(await said(), /Which one/); assert.match(await code(), /price = 180/)
  await p.click('.receipt >> text=qty: 3 to 4'); await p.waitForTimeout(200); assert.match(await code(), /qty = 4/); await p.uncheck('#ask')
  await demo('Invoice'); await p.check('#plain'); await p.waitForTimeout(150); assert.equal(await f.innerText('h2'), '$540'); await f.click('h2'); assert.equal(await f.locator('input').count(), 0); await p.uncheck('#plain')
})
const pickable = () => p.locator('.receipt [data-pick]').allInnerTexts()
test('drag: the other changes are offered, picked, and undone in one step', async () => {
  await demo('Chart'); const start = await code(), r = await drag('rect', 0, -60, [0.5, 0.1], 0)
  const offered = await pickable(); assert.equal(offered.length, 1, offered.join()); assert.match(offered[0], /^scale: 0\.16 to 0\.2/)
  await p.click('.receipt >> text=/^scale: /'); await p.waitForTimeout(150)
  assert.match(await code(), /"Mon", n: 700 /); assert.match(await code(), /scale = 0\.2/); await honest()
  assert.ok(Math.abs(r.before.y - 60 - (await f.locator('rect').nth(0).boundingBox()).y) < 2)
  const back = await pickable(); assert.equal(back.length, 1); assert.match(back[0], /^visits\[0\]\.n: 700 to 9/)
  await p.click('.receipt [data-pick]'); await p.waitForTimeout(150); assert.match(await code(), /"Mon", n: 9\d\d /); assert.match(await code(), /scale = 0\.16/); await honest()
  await p.click('#undo'); await p.waitForTimeout(150); assert.equal(await code(), start); assert.ok(await p.isDisabled('#undo'))
})
test('drag: poor changes are not offered', async () => {
  await demo('Savings'); await drag('rect', 0, -50, [0.5, 0.2], 29); assert.deepEqual((await pickable()).map(s => s.split(':')[0]), ['start', 'line 11'])
  await demo('CSV'); await drag('b', 48, 0, [0.8, 0.5], 0); const o = await pickable(); assert.equal(o.length, 1); assert.match(o[0], /^line 14: 2\.4 to/)
})
test('drag: a change that moves the tallest bar is solved again when picked', async () => {
  await own(`const data = [40, 80, 100];\nconst max = Math.max(...data);\ndocument.body.innerHTML = '<div style="display:flex;align-items:flex-end;gap:8px;height:300px">' + data.map(v => \`<div class="bar" style="width:50px;background:teal;height:\${v / max * 200}px"></div>\`).join("") + "</div>";`)
  const r = await drag('.bar', 0, 40, [0.5, 0.2], 0); await p.click('.receipt >> text=/^data\\[2\\]: /'); await p.waitForTimeout(150)
  assert.match(await code(), /\[40, 80, 200\]/); assert.ok(Math.abs(r.before.height - 40 - (await f.locator('.bar').nth(0).boundingBox()).height) < 2); await honest()
})
test('drag: two directions each have their own choices, and changing one keeps the other', async () => {
  await demo('Face'); const start = await code(), r = await drag('circle', 20, 30, [0.15, 0.5], 2); assert.match(await said(), /Or, sideways, change/); assert.deepEqual((await pickable()).map(s => s.split(':')[0]), ['middle']); assert.match(await code(), /middle = 200/)
  const y = (await code()).match(/y: (\d+), size: 34/)[1]; assert.notEqual(y, '130')
  await p.click('.receipt >> text=/^middle: /'); await p.waitForTimeout(150)
  assert.match(await code(), new RegExp(`x: 70, y: ${y}, size: 34`)); assert.doesNotMatch(await code(), /middle = 200/); await honest()
  const now = await f.locator('circle').nth(2).boundingBox(); assert.ok(Math.abs(now.x - r.before.x - 20) < 2 && Math.abs(now.y - r.before.y - 30) < 2)
  await p.click('#undo'); await p.waitForTimeout(150); assert.equal(await code(), start)
})
test('drag: always ask leaves the code alone until answered', async () => {
  await demo('Chart'); await p.check('#ask'); await p.waitForTimeout(150); const start = await code(), box = await f.locator('rect').nth(0).boundingBox()
  await p.mouse.move(box.x + 20, box.y + 8); await p.mouse.down(); await p.mouse.move(box.x + 20, box.y - 30, { steps: 5 }); await p.waitForTimeout(60)
  assert.notEqual(await code(), start, 'previews while dragging'); await p.mouse.up(); await p.waitForTimeout(100)
  assert.equal(await code(), start); assert.ok(await p.isDisabled('#undo')); assert.match(await said(), /Which one/); assert.equal((await pickable()).length, 2); await honest()
  await p.click('.receipt >> text=/^scale: /'); await p.waitForTimeout(150); assert.doesNotMatch(await code(), /scale = 0\.16/); assert.match(await code(), /"Mon", n: 700 /); await honest()
  await p.click('#undo'); await p.waitForTimeout(150); assert.equal(await code(), start)
  await drag('text', 0, 0); await p.keyboard.press('Escape') // a click still opens the text
  await p.uncheck('#ask')
})
test('drag: always ask, one direction at a time', async () => {
  const src = `const pad = 40, gap = 30, top = 20, drop = 50;\ndocument.body.innerHTML = \`<svg width="400" height="300"><circle cx="\${pad + gap}" cy="\${top + drop}" r="20" /></svg>\`;`
  await own(src); await p.check('#ask'); await p.waitForTimeout(150); await drag('circle', 40, 24)
  assert.equal(await code(), src); assert.match(await said(), /sideways\. Which one/); await p.click('.receipt >> text=/^gap: /'); await p.waitForTimeout(100)
  assert.equal(await code(), src); assert.match(await said(), /up and down\. Which one/); await p.click('.receipt >> text=/^top: /'); await p.waitForTimeout(150)
  assert.match(await code(), /pad = 40, gap = 70, top = 44, drop = 50/); await honest()
  await p.click('#undo'); await p.waitForTimeout(150); assert.equal(await code(), src); await p.uncheck('#ask')
})
test('drag: a locked number is never offered', async () => {
  await demo('Chart'); await drag('rect', 0, -30, [0.5, 0.1], 0); await p.click('.receipt >> text=/^scale: /'); await p.waitForTimeout(150)
  await p.click('.receipt >> text=Lock scale'); await p.click('#undo'); await p.waitForTimeout(150)
  await drag('rect', 0, -30, [0.5, 0.1], 0); assert.match(await code(), /"Mon", n: 8\d\d /); assert.equal((await pickable()).length, 0)
  await p.check('#ask'); await p.waitForTimeout(150); await drag('rect', 0, -30, [0.5, 0.1], 1); assert.doesNotMatch(await code(), /n: 1250/); await p.uncheck('#ask') // only one left, so nothing to ask
})
test('drag: dropped where it started changes nothing', async () => {
  await demo('Chart'); const start = await code(), b = await f.locator('rect').nth(0).boundingBox()
  await p.mouse.move(b.x + 20, b.y + 8); await p.mouse.down(); await p.mouse.move(b.x + 20, b.y - 30, { steps: 4 }); await p.waitForTimeout(40); await p.mouse.move(b.x + 20, b.y + 8, { steps: 4 }); await p.waitForTimeout(40); await p.mouse.up(); await p.waitForTimeout(80)
  assert.equal(await code(), start); assert.ok(await p.isDisabled('#undo'))
})
test('removing a bar leaves no old outline behind', async () => {
  await demo('Chart'); const r = await f.locator('rect').nth(1).boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await p.keyboard.press('Delete'); await p.waitForTimeout(250)
  assert.equal(await f.locator('rect').count(), 4)
  assert.equal(await f.evaluate(() => [...document.querySelectorAll('html > [data-backwrite]')].filter(e => e.offsetWidth && getComputedStyle(e).display !== 'none').length), 0)
})
test('a whole pasted page: its HTML, styles, start-up events and ids', async () => {
  await p.click('nav >> text=Paste your own')
  await p.fill('.editor textarea', `<!DOCTYPE html><html><head><style>.bar{width:50px;background:teal}</style><script src="https://x.test/lib.js"></script></head><body class="app"><h2 id="total"></h2><div id="bars" style="display:flex;align-items:flex-end;height:260px"></div>\n<script>\n  const total = 540;\n  document.addEventListener("DOMContentLoaded", () => {\n    document.getElementById("total").textContent = "$" + total;\n    for (const v of [80, 120]) { const b = document.createElement("div"); b.className = "bar"; b.style.height = v + "px"; document.getElementById("bars").append(b); }\n    localStorage.setItem("seen", 1);\n  });\n</script></body></html>`)
  await p.waitForTimeout(400); assert.match(await said(), /your whole page.*lib\.js/s); assert.match(await code(), /^<!DOCTYPE html>[^]*const total = 540;/)
  assert.equal(await f.evaluate(() => getComputedStyle(document.querySelector('.bar')).backgroundColor), 'rgb(0, 128, 128)')
  await retype('h2', '$600'); assert.match(await code(), /total = 600/)
  const r = await drag('.bar', 0, -30, [0.5, 0.2], 0); assert.ok(Math.abs(r.before.y - 30 - r.after.y) < 2); assert.match(await code(), /\[110, 120\]/)
  await p.click('#share'); await p.waitForTimeout(250); const q = await p.context().newPage(); await q.goto(p.url()); await q.waitForTimeout(600); assert.equal(await q.frames()[1].innerText('h2'), '$600'); assert.equal(await q.frames()[1].locator('.bar').count(), 2); await q.close()
})
test('own code: the edge under the pointer is the one that follows', async () => {
  await own('const v = 30;\ndocument.body.innerHTML = `<div style="padding-top:200px"><div class="bar" style="width:60px;background:teal;height:${v * 4}px;margin-top:${-v * 3}px"></div></div>`;')
  const r = await drag('.bar', 0, 30, [0.5, 0.08]); const top = r.after.y - r.before.y
  assert.ok(Math.abs(top - 30) < 3 || top === 0, `top moved ${top}`); await honest()
})
test('own code: a whole style set at once can still be dragged', async () => {
  await own('const n = 80;\nconst b = document.createElement("div");\nb.className = "bar";\nb.style = "background:teal;width:60px;height:" + n + "px";\ndocument.body.append(b);')
  await drag('.bar', 0, 40, [0.5, 0.95]); assert.match(await code(), /n = 120/); await honest()
})
test('no page errors', () => assert.deepEqual(p.errs, []))
test('a shared link opens the same code, and that code cannot reach the network or the page around it', async () => {
  await own('const n = 7;\ndocument.body.innerHTML = `<h2>${n}</h2>`;'); await p.click('#share'); await p.waitForTimeout(200)
  const url = p.url(); assert.match(url, /#code=/)
  const q = await p.context().newPage(); await q.route('https://example.com/**', r => r.fulfill({ contentType: 'image/svg+xml', headers: { 'access-control-allow-origin': '*' }, body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>' })); await q.goto(url); await q.waitForTimeout(500); assert.match(await q.inputValue('.editor textarea'), /const n = 7/); assert.equal(await q.frames()[1].innerText('h2'), '7')
  const out = await q.frames()[1].evaluate(async () => { const r = []; try { await fetch('https://example.com'); r.push('fetched') } catch { r.push('blocked') } try { parent.document.title; r.push('read parent') } catch { r.push('blocked') } await new Promise(d => { const i = new Image(); i.onload = () => { r.push('loaded'); d() }; i.onerror = () => { r.push('blocked'); d() }; i.src = 'https://example.com/x.png' }); return r }); assert.deepEqual(out, ['blocked', 'blocked', 'blocked']); await q.close()
})
test('drag: a bar with a CSS transition stops under the pointer', async () => {
  await own('document.body.innerHTML = "<style>.bar{width:60px;background:teal;position:absolute;bottom:20px;transition:height .4s}</style>" + [90, 150].map((n, i) => `<div class="bar" style="left:${20 + i * 80}px;height:${n}px"></div>`).join("");'); await p.waitForTimeout(500)
  const r = await drag('.bar', 0, -30, [0.5, 0.15], 1); await p.waitForTimeout(500); const box = await f.locator('.bar').nth(1).boundingBox()
  assert.ok(Math.abs(r.before.y - 30 - box.y) < 2, `top moved ${r.before.y - box.y}`); assert.match(await code(), /\[90, 180\]/)
})
test('drag: a shape in a shrunken, centred drawing still stays under the pointer', async () => {
  await own('const w = 1900;\ndocument.body.innerHTML = `<svg width="400" height="300" viewBox="0 0 ${w + 100} 4000"><rect x="0" y="100" width="${w}" height="400" fill="teal"/></svg>`;')
  const r = await drag('rect', 30, 0, [0.85, 0.5]); assert.ok(Math.abs(r.after.x + r.after.width - r.before.x - r.before.width - 30) < 2.5, `right edge moved ${r.after.x + r.after.width - r.before.x - r.before.width}`); await honest()
})
test('drag: a shape that cannot keep up is put back', async () => {
  const src = 'const w = 300;\ndocument.body.innerHTML = `<div style="width:320px"><div class="bar" style="background:teal;height:40px;max-width:100%;width:${w}px"></div></div>`;'
  await own(src); await drag('.bar', 60, 0, [0.9, 0.5]); await p.waitForTimeout(300); assert.equal(await code(), src); assert.match(await said(), /would not let this shape follow|cannot move it there/)
})
test('drag: pulling the way nothing can move says so', async () => {
  await own('document.body.innerHTML = [90].map(n => `<div class="bar" style="background:teal;height:${n}px"></div>`).join("");'); await drag('.bar', 30, 0, [0.8, 0.5]); assert.match(await said(), /Backwrite found no number in this code that moves it sideways/)
})
test('drag: the end of a line follows the pointer, and a tick on a dial does not swing away', async () => {
  await own('document.body.innerHTML = `<svg width="300" height="200"><line x1="40" y1="100" x2="${200}" y2="100" stroke="black" stroke-width="12"/></svg>`;'); const r = await drag('line', 40, 0, [0.9, 0.5])
  assert.match(await code(), /\$\{240\}/); assert.ok(Math.abs(r.after.width - r.before.width - 40) < 2); await honest()
  const dial = 'const start = -10;\nconst at = (a, r) => [150 + r * Math.cos(a * Math.PI / 180), 150 + r * Math.sin(a * Math.PI / 180)];\nconst [x1, y1] = at(start, 90), [x2, y2] = at(start, 130);\ndocument.body.innerHTML = `<svg width="400" height="320"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="black" stroke-width="12"/></svg>`;'
  await own(dial); const q = await drag('line', -30, 0, [0.5, 0.5]); const c = r => [r.x + r.width / 2, r.y + r.height / 2]; assert.ok(Math.abs(c(q.after)[1] - c(q.before)[1]) <= 46, 'swung ' + (c(q.after)[1] - c(q.before)[1]))
})
test('text inside a label can be retyped, though a click on it also focuses its button', async () => {
  await own('document.body.innerHTML = ["Lima", "Quito"].map(o => `<label><input type="radio" name="q"> ${o}</label>`).join("");')
  await f.locator('label').nth(1).click({ position: { x: 40, y: 10 } }); await p.keyboard.press('ControlOrMeta+A'); await p.keyboard.type('Cusco'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); assert.match(await code(), /"Cusco"/)
})
test('what an edit takes off the page is said in words', async () => {
  await own('const score = 15, tax = score * 2;\nlet h = "<h2>Score " + score + "</h2><p>" + tax + "</p>";\nif (score > 10) h += "<b>High!</b>";\ndocument.body.innerHTML = h;')
  await retype('h2', 'Score 5'); assert.match(await code(), /score = 5/); await honest()
  assert.match(await said(), /1 other output changed too\. “High!” is no longer shown\./); assert.equal(await f.locator('b').count(), 0)
  await retype('h2', 'Score 20'); assert.match(await said(), /1 other output changed too\. “High!” is now shown as well\./)
})
test('a page that shows its own code, through every door of the browser', async () => {
  await own('const cube = x => x * 3;\nclass Box { open() { return "lid" } }\ndocument.body.innerHTML = `<pre>${cube}</pre><i></i>`;\ndocument.querySelector("i").textContent = Box;\nconst b = document.createElement("b"); b.append(Box.prototype.open); b.title = cube; document.body.append(b);')
  assert.doesNotMatch(await said(), /cannot trace/); assert.deepEqual([await f.innerText('i'), await f.innerText('b'), await f.getAttribute('b', 'title')], ['class Box { open() { return "lid" } }', 'open() { return "lid" }', 'x => x * 3'])
  await retype('pre', 'x => x * 4'); assert.match(await code(), /cube = x => x \* 4/); assert.equal(await f.getAttribute('b', 'title'), 'x => x * 4')
})
