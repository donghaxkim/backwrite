// A project on a page: real clicks, typing and dragging in Chrome.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import playwright from 'playwright-core'
import { build } from 'esbuild'

let b, p
before(async () => {
  const root = new URL('..', import.meta.url).pathname
  const js = (await build({ entryPoints: [root + 'src/project.js'], bundle: true, format: 'iife', globalName: 'backwrite', write: false, alias: { acorn: root + 'node_modules/acorn/dist/acorn.mjs' } })).outputFiles[0].text
  b = await playwright.chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => playwright.chromium.launch({ args: ['--no-sandbox'] }))
  p = await b.newPage(); await p.goto('about:blank'); await p.addScriptTag({ content: js })
})
after(() => b?.close())

const files = {
  'index.html': '<!doctype html><html><head><link rel="stylesheet" href="/look.css"></head><body class="shop"><h1></h1><div id="bars"></div><script type="module" src="/src/main.ts"></script></body></html>',
  'look.css': '#bars { display: flex; align-items: flex-end; height: 260px } #bars div { width: 40px; background: teal }',
  'src/main.ts': "import './more.css'\nimport { bars, type Bar } from './data'\nimport { scale } from 'tiny-scale'\nconst h1 = document.querySelector<HTMLHeadingElement>('h1')!\nh1.textContent = `Total ${bars.reduce((s: number, b: Bar) => s + b.v, 0)}`\nconst y = scale([0, 100], [0, 200])\nfor (const b of bars) {\n  const el = document.createElement('div')\n  el.style.height = y(b.v) + 'px'\n  document.getElementById('bars')!.append(el)\n}\n",
  'src/more.css': 'h1 { font-size: 30px }',
  'src/data.ts': 'export interface Bar { v: number }\nexport const bars: Bar[] = [\n  { v: 40 },\n  { v: 60 },\n]\n',
}
const libs = { 'tiny-scale': 'export function scale([a, b], [c, d]) { return x => c + (x - a) / (b - a) * (d - c) }' }
const start = () => p.evaluate(async ([files, libs]) => { window.app?.destroy(); window.said = []; window.app = await backwrite.live({ files, libs }, { onEdit: r => said.push(r) }); return { error: app.program.error?.message, mismatch: app.program.mismatch() } }, [files, libs])
const now = () => p.evaluate(() => ({ files: app.files, last: said[said.length - 1], text: document.querySelector('h1').textContent, heights: [...document.querySelectorAll('#bars div')].map(e => e.offsetHeight) }))
const box = async (sel, i = 0) => p.locator(sel).nth(i).boundingBox()

test('the page of index.html with its styles, and a text retyped', async () => {
  assert.deepEqual(await start(), { error: undefined, mismatch: null })
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('h1')).fontSize + document.body.className), '30pxshop')
  assert.deepEqual((await now()).heights, [80, 120])
  const r = await box('h1'); await p.mouse.click(r.x + 20, r.y + r.height / 2); await p.locator('input[data-backwrite]').fill('Total 130'); await p.keyboard.press('Enter'); await p.waitForTimeout(80)
  const n = await now(); assert.equal(n.text, 'Total 130'); assert.equal(n.last.ok, true); assert.equal(n.last.changes[0].file, 'src/data.ts')
  assert.deepEqual(Object.keys(files).filter(f => n.files[f] !== files[f]), ['src/data.ts']); assert.match(n.files['src/data.ts'], /^export interface Bar \{ v: number \}\nexport const bars: Bar\[\] = \[\n/)
})
test('a bar dragged through a scale from a library changes its row in the data file', async () => {
  await start(); const r = await box('#bars div', 1); await p.mouse.move(r.x + 10, r.y + 3); await p.mouse.down(); for (let i = 1; i <= 5; i++) { await p.mouse.move(r.x + 10, r.y + 3 - 8 * i); await p.waitForTimeout(25) } await p.mouse.up(); await p.waitForTimeout(100)
  // The end of the scale would do it as well. Both are offered, each with its file and line.
  let n = await now(); assert.equal(n.last.ok, true, n.last.reason); assert.equal(n.heights[1], 160)
  const own = n.last.choices.findIndex(c => c.label === 'bars[1].v'); assert.ok(own >= 0); assert.deepEqual([n.last.choices[own].file, n.last.choices[own].line], ['src/data.ts', 4]); assert.ok(n.last.choices.every(c => /^src/.test(c.file)))
  await p.evaluate(i => app.pick(i), own); await p.waitForTimeout(80); n = await now()
  assert.deepEqual(n.heights, [80, 160]); assert.equal(n.files['src/data.ts'], files['src/data.ts'].replace('60', '80')); assert.equal(n.files['src/main.ts'], files['src/main.ts'])
})
test('a row picked on the page and removed', async () => {
  await start(); await p.evaluate(() => { app.select(document.querySelector('#bars div')); app.remove() }); await p.waitForTimeout(80)
  const n = await now(); assert.equal(n.files['src/data.ts'], files['src/data.ts'].replace('  { v: 40 },\n', '')); assert.equal(n.text, 'Total 60')
})
test('it cleans up after itself', async () => { await p.evaluate(() => { app.destroy(); window.app = null }); assert.equal(await p.locator('style[data-backwrite]').count(), 0) })
