// A whole page as one source: its HTML can be edited like its code. In a real browser, which is what reads the HTML.
import { test, before, after } from 'node:test'; import assert from 'node:assert/strict'
import { build } from 'esbuild'; import playwright from 'playwright-core'
let b, engine
before(async () => {
  engine = (await build({ entryPoints: [new URL('../src/index.js', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'bw', write: false })).outputFiles[0].text
  const other = process.env.BROWSER; b = other ? await playwright[other].launch() : await playwright.chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => playwright.chromium.launch({ args: ['--no-sandbox'] }))
}); after(() => b?.close())
const blank = async () => { const p = await b.newPage(); await p.setContent('<!DOCTYPE html><body></body>'); await p.evaluate(engine); return p }

/** Loads the page as a browser does, scripts and all. */
const alone = async html => { const p = await b.newPage(); await p.setContent(html); const r = await p.evaluate(() => document.body.innerHTML); await p.close(); return r }
/** Edits the output that reads `from`. `as` is what the source has to have at the place that changed. */
async function edit(html, from, to, attr) {
  const p = await blank(), r = await p.evaluate(async ([html, from, to, attr]) => {
    const app = bw.live(html), P = app.program, bad = P.error ? P.error.message : P.mismatch(), shown = document.body.innerHTML
    const o = [...P.outputs.values(), ...P.blind.values()].filter(o => o.el?.isConnected && String(o.value).trim() === from && (attr ? o.name === attr : o.kind === 'text')).pop()
    if (!o) return { bad, shown, ok: false, reason: 'no such output' }
    const q = await app.edit(o.key, to); return { bad, shown, ok: q.ok, kind: q.kind, reason: q.reason, source: app.source, now: document.body.innerHTML, key: o.key }
  }, [html, from, to, attr])
  await p.close(); assert.equal(r.bad, null); return r
}
/** The only thing that may differ is `was`, which becomes `now`. */
const only = (html, source, was, now) => { assert.equal(html.split(was).length, 2, 'once'); assert.equal(source, html.replace(was, () => now)) }

for (const [name, html, from, to, was, now, attr] of [
  ['a plain text', '<!doctype html>\n<html lang=en>\n<head><title>Shop</title></head>\n<body class="x">\n  <h1>Our prices</h1>\n</body></html>', 'Our prices', 'Our Zebra', 'Our prices', 'Our Zebra'],
  ['codes that nobody touched stay', '<p>Caf&eacute;&nbsp;12 &amp; more</p>', 'Café\u00a012 & more', 'Café\u00a013 & more', 'Caf&eacute;&nbsp;12 &amp; more', 'Caf&eacute;&nbsp;13 &amp; more'],
  ['a typed < and & are written as codes', '<p>a or b</p>', 'a or b', 'a < b & c', 'a or b', 'a &lt; b &amp; c'],
  ['no code is made by accident', '<p>R&D</p>', 'R&D', 'R&amp;', 'R&D', 'R&amp;amp;'],
  ['a missing </p> and </li>', '<ul><li>One<li>Two<li>Three</ul><p>First<p>Second', 'Two', 'Deux', 'Two', 'Deux'],
  ['text between table rows, which goes before the table', '<table>loose<tr><td>cell</table>', 'loose', 'tight', 'loose', 'tight'],
  ['a cell without a tbody', '<table><tr><td>cell</table>', 'cell', 'room', 'cell', 'room'],
  ['wrongly nested tags', '<p><b>one<i>two</b>three</i>four', 'three', 'drei', 'three', 'drei'],
  ['line breaks from Windows', '<p>\r\n  Hello\r\n  you\r\n</p>', 'Hello\n  you', 'Hello there', 'Hello\r\n  you', 'Hello\r\n  there'],
  ['the same words twice', '<p>Same</p><p id="b">Same</p>', 'Same', 'Other', '"b">Same', '"b">Other'],
  ['an attribute', '<input placeholder="Your name">', 'Your name', 'Say "hi"', 'Your name', 'Say &quot;hi&quot;', 'placeholder'],
  ['an attribute without quotes', '<img alt=Cat>', 'Cat', 'A cat', 'alt=Cat', 'alt="A cat"', 'alt'],
  ['an attribute in single quotes', "<a title='it&#39;s'>x</a>", "it's", "it's 'me'", 'it&#39;s', 'it&#39;s &#39;me&#39;', 'title'],
  ['an & in an attribute that is no code', '<a title="?a=1&copy=2">x</a>', '?a=1&copy=2', '?a=1&copy=3', '&copy=2', '&copy=3', 'title'],
  ['an option', '<select><option>Red<option selected>Blue</select>', 'Blue', 'Green', 'Blue', 'Green'],
  ['a <textarea>', '<textarea>\nHello &lt;b></textarea>', 'Hello <b>', 'Hello <i>', '&lt;b>', '&lt;i>'],
  ['text after a comment that looks like a tag', '<p>a<!-- <b>x</b> --> z</p>', 'z', 'y', ' z<', ' y<'],
  ['text in an SVG', '<svg><title>t</title><text x=1 y=9>Bar</text></svg>', 'Bar', 'Baz', 'Bar', 'Baz'],
  ['a script that holds tags in a text', '<p>One</p><script>const s = "<p>One</p><\\/script>"</script>', 'One', 'Uno', '<p>One</p><script>', '<p>Uno</p><script>'],
]) test('text: ' + name, async () => { const r = await edit(html, from, to, attr); assert.equal(r.ok, true, r.reason); only(html, r.source, was, now); assert.equal(r.shown, await alone(html)); assert.equal(r.now, await alone(r.source)) })

for (const [name, html, from, to, was, now] of [
  ['the value of a field', '<input id="p" value="200"><b id="o"></b><script>o.textContent = "$" + document.getElementById("p").value * 3</script>', '$600', '$603', '"200"', '"201"'],
  ['a number shown in the HTML', '<b id="n">12</b> <i id="o"></i><script>document.getElementById("o").textContent = Number(document.getElementById("n").textContent) * 2</script>', '24', '26', '>12<', '>13<'],
  ['dataset', '<li data-unit-price="5" id="l"></li><script>l.textContent = l.dataset.unitPrice * 2 + " EUR"</script>', '10 EUR', '14 EUR', '"5"', '"7"'],
  ['getAttribute', '<li data-n=5 id="l"></li><script>l.textContent = l.getAttribute("data-n") * 2</script>', '10', '14', '=5', '=7'],
  ['a chosen option', '<select id="s"><option value="1">a<option value="4" selected>b</select><b id="o"></b><script>o.textContent = "x" + s.value * 2</script>', 'x8', 'x10', '"4"', '"5"'],
  ['an option without a value', '<select id="s"><option> 4 </select><b id="o"></b><script>o.textContent = "x" + s.value * 2</script>', 'x8', 'x10', ' 4 ', ' 5 '],
  ['valueAsNumber', '<input type="number" id="p" value="20"><b id="o"></b><script>o.textContent = "x" + p.valueAsNumber * 2</script>', 'x40', 'x50', '"20"', '"25"'],
  ['a <textarea>', '<textarea id="a">3 4</textarea><b id="o"></b><script>o.textContent = "s" + a.value.split(" ").reduce((s, x) => s + +x, 0)</script>', 's7', 's9', '3 4', '3 6'],
  ['FormData', '<form id="f"><input name="qty" value="6"><input name="p" value="2"></form><b id="o"></b><script>const d = new FormData(f); o.textContent = "n" + d.get("qty") * 7</script>', 'n42', 'n49', '"6"', '"7"'],
  ['every field of a form', '<form id="f"><input name="qty" value="6"><input name="p" value="2"></form><b id="o"></b><script>const d = Object.fromEntries(new FormData(f)); o.textContent = "n" + d.qty * 7</script>', 'n42', 'n49', '"6"', '"7"'],
  ['data in a script', '<script type="application/json" id="d">{ "rows": [3, 4], "unit": "kg" }</script><b id="o"></b><script>const x = JSON.parse(d.textContent); o.textContent = x.rows[1] * 10 + x.unit</script>', '40kg', '50kg', '4]', '5]'],
  ['a <template>', '<template id="t"><li>Row <b>5</b></li></template><ul id="u"></ul><script>u.append(t.content.cloneNode(true))</script>', 'Row', 'Line', 'Row', 'Line'],
  ['innerText over two lines', '<p id="p">Buy\n  milk</p><b id="o"></b><script>o.textContent = "To do: " + p.innerText</script>', 'To do: Buy milk', 'To do: Buy tea', 'milk', 'tea'],
  ['a number of the code', '<b id="o"></b>\n<script>\nconst price = 20\no.textContent = "$" + price * 3\n</script>\n<p>20</p>', '$60', '$66', 'price = 20', 'price = 22'],
  ['two scripts that share a name', '<script>const price = 20</script><b id="o"></b><script>o.textContent = "$" + price * 3</script>', '$60', '$66', '= 20', '= 22'],
  ['onload of the body', '<body onload="go(4)"><b id="o"></b><script>function go(n) { o.textContent = "n" + n * 2 }</script></body>', 'n8', 'n10', 'go(4)', 'go(5)'],
  ['on DOMContentLoaded', '<b id="o"></b><input id="p" value="7"><script>document.addEventListener("DOMContentLoaded", () => { o.textContent = "n" + p.value * 2 })</script>', 'n14', 'n16', '"7"', '"8"'],
]) test('worked out from the HTML: ' + name, async () => { const r = await edit(html, from, to); assert.equal(r.ok, true, r.reason); only(html, r.source, was, now); assert.equal(r.shown, await alone(html)); assert.equal(r.now, await alone(r.source)) })

test('a text that a script puts back is refused', async () => {
  const html = '<h1 id="h">Hi</h1><script>if (h.textContent !== "Hi") h.textContent = "Hi"</script>', r = await edit(html, 'Hi', 'Ho')
  assert.equal(r.ok, false); assert.equal(r.source, html); assert.equal(r.now, r.shown)
})
test('typed over on the page, with line breaks in the HTML', async () => {
  const html = '<!doctype html>\n<body><p style="margin:20px">\n  Buy some\n  milk today\n</p></body>', p = await blank()
  await p.evaluate(h => { window.app = bw.live(h, { onEdit: r => window.last = r }) }, html)
  await p.mouse.click(40, 30); const f = p.locator('input[data-backwrite]'); assert.equal(await f.inputValue(), 'Buy some milk today'); await f.fill('Buy some tea today'); await p.keyboard.press('Enter')
  assert.equal(await p.evaluate(() => app.source), html.replace('milk', 'tea')); assert.equal(await p.evaluate(() => last.changes[0].label), '<p>'); await p.close()
})
test('a bar in the HTML is dragged by the number in its style', async () => {
  const html = '<!doctype html><body style="margin:0"><div style="width:120px;height:40px;background:teal"></div></body>', p = await blank()
  await p.evaluate(h => { window.app = bw.live(h) }, html); await p.mouse.move(118, 20); await p.mouse.down(); await p.mouse.move(140, 20, { steps: 4 }); await p.mouse.move(158, 20, { steps: 4 }); await p.waitForTimeout(80); await p.mouse.up()
  assert.equal(await p.evaluate(() => app.source), html.replace('120px', '160px')); await p.close()
})
test('several files: only the one that holds the number changes', async () => {
  const p = await blank(), files = { 'index.html': '<!doctype html><link rel="stylesheet" href="look.css"><h1>Shop</h1><b id="o"></b><script src="./data.js"></script><script>o.textContent = "$" + price * qty.value</script><input id="qty" value="3">', 'data.js': 'const price = 20\n', 'look.css': 'h1 { color: rgb(1, 2, 3) }' }
  const r = await p.evaluate(async files => {
    const said = [], app = bw.live({ files }, { onEdit: r => said.push(r) }), P = app.program, find = t => [...app.program.outputs.values()].find(o => o.value === t).key
    const color = getComputedStyle(document.querySelector('h1')).color, bad = P.error?.message ?? P.mismatch()
    await app.edit(find('$60'), '$66'); await app.edit(document.querySelector('h1'), 'Market'); return { color, bad, said: said.map(r => [r.ok, r.reason, Object.keys(r.files), r.changes.map(c => [c.file, c.line, c.before, c.after])]), files: app.files }
  }, files)
  assert.equal(r.bad, null); assert.equal(r.color, 'rgb(1, 2, 3)')
  assert.deepEqual(r.said, [[true, undefined, ['data.js'], [['data.js', 1, '20', '22']]], [true, undefined, ['index.html'], [['index.html', 1, 'Shop', 'Market']]]].map(x => (x[1] = null, x)).map((x, i) => (r.said[i][1] ??= null, x)))
  assert.deepEqual(r.files, { ...files, 'data.js': 'const price = 22\n', 'index.html': files['index.html'].replace('Shop', 'Market') }); await p.close()
})
test('files in other folders, libraries by address, and scripts that are not there', async () => {
  const p = await blank(), r = await p.evaluate(async () => {
    const files = { 'blog/a/post.html': '<b id="o">x</b><script src="../../js/data.js?v=2"></script><script src="/js/more.js"></script><script src="https://x.test/lib.js"></script><script src="gone.js"></script><script>o.textContent = n + m + triple(5)</script>', 'js/data.js': 'const n = 100', 'js/more.js': 'const m = 20', 'https://x.test/lib.js': 'const triple = x => x * 3' }
    const app = bw.live({ files, page: 'blog/a/post.html' }), P = app.program, out = o.textContent, r = await app.edit(o, '137'); return { out, error: P.error?.message, ok: r.ok, missing: app.missing, lib: app.files['https://x.test/lib.js'] === files['https://x.test/lib.js'], same: app.program.mismatch() }
  })
  assert.deepEqual(r, { out: '135', error: undefined, ok: true, missing: ['gone.js'], lib: true, same: null }); await p.close()
})
test('html, js and css given by name', async () => {
  const p = await blank(), r = await p.evaluate(async () => { const app = bw.live({ html: '<h1></h1>', js: 'document.querySelector("h1").textContent = "n" + 5 * 4', css: 'h1 { color: rgb(4, 5, 6) }' }); await app.edit(document.querySelector('h1'), 'n24'); const color = getComputedStyle(document.querySelector('h1')).color; app.destroy(); return { color, files: app.files, left: document.head.querySelectorAll('style').length } })
  assert.equal(r.color, 'rgb(4, 5, 6)'); assert.equal(r.left, 0); assert.match(r.files['script.js'], /6 \* 4/); assert.equal(Object.keys(r.files).length, 3); await p.close()
})
test('the window of the document off to one side, and its document', async () => {
  const p = await blank(), r = await p.evaluate(() => { document.body.innerHTML = '<b id="o"></b>'; const app = bw.live('const w = document.defaultView; document.defaultView.document.getElementById("o").textContent = "$" + 20 * 3 + w.location.protocol.length + document.visibilityState + document.hidden + document.hasFocus.name'), before = document.body.innerHTML, bad = app.program.mismatch(); return { bad, same: before === document.body.innerHTML, before } })
  assert.deepEqual(r, { bad: null, same: true, before: '<b id="o">$606visiblefalsehasFocus</b>' }); await p.close()
})

test('pages made by chance, full of mistakes: every text and attribute, read again without Backwrite', async () => {
  const p = await blank(), r = await p.evaluate(async SEED => {
    let seed = SEED; const rnd = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n, pick = l => l[rnd(l.length)]
    const word = () => pick(['Milk', '5', '12.50', 'a &amp; b', 'caf&eacute;', 'x&nbsp;y', '&lt;3', 'R&D', '1 < 2', '&copy', '&#8364;5', '&notit;', 'two\n words', '\r\n so ', ' ', '\ue001icon', "it's"])
    const open = ['p', 'div', 'b', 'i', 'a', 'table', 'tr', 'td', 'ul', 'li', 'select', 'option', 'svg', 'text', 'title', 'template', 'h1', 'button', 'form', 'pre', 'tbody', 'caption', 'colgroup', 'span', 'textarea', 'style', 'math', 'dd', 'noscript', 'foreignObject', 'desc', 'nobr']
    const attr = () => pick(['', '', '', ' title="' + word().replace(/"/g, '') + '"', " alt='x'", ' placeholder=five', ' value="5" value="6"', ' TITLE=a&amp;b', ' title', ' title=""', ' aria-label = "k &gt; 3"', ' style="width:5px"', ' /', ' data-x=">"'])
    const piece = () => { const n = rnd(12); return n < 5 ? word() : n < 9 ? `<${pick(open)}${attr()}>` : n < 11 ? `</${pick(open)}>` : pick(['<!-- <p> c -->', '<!-->', '<br>', '</>', '<?x?>', '<![CDATA[q]]>', '</br>', '<input value=7>', '<script>1<2</' + 'script>', '<img alt="p&amp;q">']) }
    const texts = d => { const out = [], w = n => { if (n.nodeType === 3) out.push(n.data); if (n.nodeType === 1) out.push(n.nodeName + [...n.attributes].map(a => a.name + '=' + a.value)); for (const c of (n.content || n).childNodes) w(c) }; w(d.documentElement); return out }
    const parse = h => texts(new DOMParser().parseFromString(h, 'text/html')), wrong = []; let edits = 0, refused = 0, seen = 0, placed = 0
    for (let k = 0; k < 260; k++) {
      const html = '<!doctype html><body>' + Array.from({ length: 3 + rnd(14) }, piece).join(''); let app
      try { app = bw.live(html) } catch (e) { wrong.push([html, 'threw ' + e.stack]); continue }
      const bad = app.program.error?.message ?? app.program.mismatch(); if (bad) { wrong.push([html, bad]); app.destroy(); continue }
      const outs = [...app.program.outputs.values()].filter(o => o.kind === 'text' || o.kind === 'attr'), w = document.createTreeWalker(document.body, 4); let n
      while ((n = w.nextNode())) if (n.data.trim() && !n.parentNode.closest('style,script')) { seen++; if (outs.some(o => o.el === n)) placed++ }
      const o = outs.length && pick(outs); if (!o) { app.destroy(); continue }
      const was = String(o.value), to = pick(['Zebra', 'a<b', 'x & y', 'one "two"', '&amp;', was + '!', was.slice(1), 'Q' + was.slice(1)]) || 'Z', before = parse(html), q = await app.edit(o.key, to, { was })
      edits++
      if (!q.ok) { refused++; if (app.source !== html) wrong.push([html, 'changed though refused']); app.destroy(); continue }
      const now = parse(app.source), off = before.map((t, i) => [t, now[i]]).filter(([a, b]) => a !== b)
      if (before.length !== now.length || !off.length || off.some(([a, b]) => a.length - was.length !== b.length - to.length || !b.includes(to) && o.kind === 'text')) wrong.push([html, o.key, was, to, app.source])
      app.destroy()
    }
    return { wrong: wrong.slice(0, 5), count: wrong.length, edits, refused, seen, placed }
  }, +process.env.SEED || 7)
  await p.close(); assert.deepEqual(r.wrong, []); assert.ok(r.edits > 150); assert.ok(r.refused < r.edits / 20); assert.ok(r.placed / r.seen > 0.97)
})
test('X-ray and rows of a list, in a whole page', async () => {
  const p = await blank(), html = '<!doctype html>\n<p>Since 1998</p>\n<input id="q" value="4"><ul id="l"></ul><b id="s"></b>\n<script>\nconst rows = [\n  { n: "Pen", v: 3 },\n  { n: "Cup", v: 5 },\n]\nl.innerHTML = rows.map(r => `<li>${r.n}: ${r.v}</li>`).join("")\ns.textContent = "Sum " + rows.reduce((a, r) => a + r.v, 0) * q.value\n</script>'
  const r = await p.evaluate(html => { const app = bw.live(html), x = app.program.xray().numbers.map(n => [n.shows, n.kind, n.says]); app.select(document.querySelector('li')); const d = app.remove(); return { x, ok: d.ok, reason: d.reason, source: app.source, sum: s.textContent } }, html)
  assert.deepEqual(r.x.map(x => x.slice(0, 2)), [['1998', 'typed'], ['3', 'typed'], ['5', 'typed'], ['32', 'calculated']]); assert.match(r.x[0][2], /^Typed into the page's HTML, line 2\./); assert.match(r.x[3][2], /sum of .*lines 3, 6 and 7|3 numbers typed in on lines/)
  assert.equal(r.ok, true, r.reason); assert.equal(r.source, html.replace('  { n: "Pen", v: 3 },\n', '')); assert.equal(r.sum, 'Sum 20'); await p.close()
})
