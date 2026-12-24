// Several outputs of a real page changed at once: SVG and styled boxes.
import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'
import browsers from 'playwright-core'; import { build } from 'esbuild'
const { chromium } = browsers
let b, p
before(async () => {
  b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => chromium.launch({ args: ['--no-sandbox'] })); p = await b.newPage()
  await p.setContent('<body><div id="out"></div></body>'); await p.addScriptTag({ content: (await build({ entryPoints: [new URL('../src/index.js', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'backwrite', write: false })).outputFiles[0].text })
}); after(() => b?.close())
const pin = (src, f) => p.evaluate(([src, f]) => { window.L?.destroy?.(); const L = window.L = backwrite.live(src, { root: document.querySelector('#out') }), r = new Function('p', '$', 'return ' + f)(L.program, s => document.querySelector('#out ' + s)); r.program.pin; return { ok: r.ok, reason: r.reason, source: r.source, html: document.querySelector('#out').innerHTML, back: r.program.source } }, [src, f])
const SVG = 'const left = 40, gap = 30, top = 60, r = 8;\ndocument.querySelector("#out").innerHTML = `<svg width="400" height="200"><circle cx="${left}" cy="${top}" r="${r}"/><circle cx="${left + gap}" cy="${top * 1.5}" r="${r}"/></svg><p>${gap} apart</p>`;'
test('two circles, each to its own place', async () => {
  const r = await pin(SVG, 'p.pin([{ key: $("circle"), prop: "cx", value: 100 }, { key: $("circle:last-of-type"), to: { cx: 180, cy: 120 } }])')
  assert.ok(r.ok, r.reason); assert.match(r.html, /cx="100" cy="80".*cx="180" cy="120"/); assert.match(r.source, /left = 100, gap = 80, top = 80/)
})
test('one moves, the other and the caption stay', async () => {
  const r = await pin(SVG, 'p.pin([{ key: $("circle"), prop: "cy", value: 90 }], { keep: [[...p.outputs.values()].find(o => String(o.value).includes("apart") || o.value === "30").key] })'); assert.ok(r.ok, r.reason); assert.match(r.source, /gap = 30, top = 90/)
  const no = await pin(SVG, 'p.pin([{ key: $("circle"), prop: "cx", value: 90 }], { keep: [$("circle:last-of-type"), $("p")], most: 2 })'); assert.equal(no.ok, false); assert.equal(no.back, SVG); assert.match(no.html, /cx="40".*cx="70"/)
})
test('boxes placed by style', async () => {
  const src = 'const w = 50, n = 3;\ndocument.querySelector("#out").innerHTML = [1, 2].map(i => `<div style="position:absolute;left:${i * w + n}px;width:${w}px">x</div>`).join("");'
  const r = await pin(src, 'p.pin([{ key: $("div"), prop: "left", value: 90 }, { key: $("div:last-child"), prop: "left", value: 170 }])'); assert.ok(r.ok, r.reason); assert.match(r.source, /w = 80, n = 10/)
})
