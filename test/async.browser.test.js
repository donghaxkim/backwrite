// Late output on a real page: typed edits wait for it, and nothing else on the page gets in the way.
import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'
import * as rn from './strangers/run.mjs'
before(() => rn.browser()); after(() => rn.b?.close())
const wait = ms => new Promise(r => setTimeout(r, ms))
const list = `document.body.innerHTML = "<ul id='list'></ul><p id='status'>...</p>";
const load = () => new Promise(r => window.setTimeout(() => r([{ t: "Milk", c: 3 }, { t: "Bread", c: 4.5 }]), 10));
load().then(items => {
  for (const { t, c } of items) { const li = document.createElement("li"); li.append(t, " ", c.toFixed(2)); document.querySelector("#list").append(li); }
  document.getElementById("status").textContent = items.length + " items, " + items.reduce((s, i) => s + i.c, 0).toFixed(2) + " total";
});`
async function open(src) { const f = await rn.frame('', true), l = await f.evaluate(s => H.live('', s, true), src); assert.equal(l.error || l.bad, null); await wait(150); return f }
async function plain(src) { const f = await rn.frame(''); await f.evaluate(s => H.plain('', s, true, true), src); await wait(150); return f.evaluate(() => document.body.innerHTML) }
const type = async (f, at, text) => { const r = await f.locator(at).boundingBox(); await rn.p.mouse.click(r.x + 6, r.y + r.height / 2); await wait(30); await rn.p.keyboard.press('Control+A'); await rn.p.keyboard.type(text); await rn.p.keyboard.press('Enter'); await wait(300); return f.evaluate(() => ({ ...H.edits[H.edits.length - 1], html: document.body.innerHTML, count: H.edits.length })) }

test('typing over text that came late', async () => {
  const f = await open(list), r = await type(f, 'li >> nth=0', 'Oats')
  assert.ok(r.ok, r.reason); assert.match(r.source, /"Oats"/)
  const q = await type(f, '#status', '2 items, 9.00 total'); assert.ok(q.ok, q.reason); assert.equal(q.count, 2)
  assert.equal(r.html, await plain(r.source)); assert.equal(q.html, await plain(q.source)) // this opens another page
})
test('a refused edit puts the page back, late parts included', async () => {
  const f = await open(list), r = await type(f, '#status', '3 items, 7.50 total')
  assert.equal(r.ok, false); assert.equal(r.source, list); assert.equal(r.html, await plain(list))
})
test('a page that keeps moving: a still part can be edited, the moving part cannot', async () => {
  const src = 'document.body.innerHTML = "<h1>Clock</h1><b></b>";\nlet n = 0;\nsetInterval(() => { document.querySelector("b").textContent = "tick " + n++; }, 30);'
  const f = await open(src), a = await type(f, 'b', 'tock 1'); assert.equal(a.ok, false); assert.match(a.reason, /keeps changing/)
  const r = await type(f, 'h1', 'Watch'); assert.ok(r.ok, r.reason); assert.match(r.source, /Watch/); const was = r.html; await wait(200); assert.notEqual(await f.evaluate(() => document.body.innerHTML), was)
})
test('new code while an edit is being checked wins', async () => {
  const f = await open(list), r = await f.evaluate(async () => {
    const o = [...H.app.program.outputs.values()].find(o => String(o.value).includes('total')), n = H.edits.length
    const going = H.app.edit(o.key, '2 items, 9.00 total'); H.app.set('document.body.innerHTML = "<p>new</p>";'); await going; await new Promise(r => setTimeout(r, 200)); return { html: document.body.innerHTML, more: H.edits.length - n }
  }); assert.deepEqual(r, { html: '<p>new</p>', more: 0 })
})
test('a bar drawn late is not dragged, and the page says so', async () => {
  const f = await open('setTimeout(() => { document.body.innerHTML = `<div style="height:${40 * 3}px;width:80px;background:teal"></div>`; }, 5);'), r = await f.locator('div').boundingBox()
  await rn.p.mouse.move(r.x + 40, r.y + r.height - 3); await rn.p.mouse.down(); await rn.p.mouse.move(r.x + 40, r.y + r.height + 20, { steps: 5 }); await wait(50); await rn.p.mouse.up(); await wait(50)
  const e = await f.evaluate(() => H.edits[H.edits.length - 1]); assert.equal(e.ok, false); assert.match(e.reason, /cannot be dragged yet/)
})
test('a page that draws itself bit by bit, by messages to itself, is not taken for finished', async () => {
  const src = `const c = new MessageChannel(); let left = 4;\nc.port1.onmessage = () => { if (--left) c.port2.postMessage(0); else { document.body.innerHTML = "<h1>" + 20 * 3 + " items</h1>"; setTimeout(() => document.querySelector("h1").append("!"), 50); c.port1.close() } };\ndocument.body.innerHTML = "<h1>...</h1>"; c.port2.postMessage(0);`
  const f = await open(src), r = await type(f, 'h1', '66 items'); assert.ok(r.ok, r.reason); assert.match(r.source, /22 \* 3/)
})
