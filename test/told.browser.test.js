// What only the browser can do for a program: elements that it makes itself, sizes, what is in view, animations that end. On a
// page without Backwrite, on the page with it, in the plain run off to one side, and after an edit.
import { test, before, after } from 'node:test'; import assert from 'node:assert/strict'
import { build } from 'esbuild'; import playwright from 'playwright-core'
const CASES = [
['an element of its own', '<my-price n="3"></my-price>', 'const rate = 40\nclass P extends HTMLElement { connectedCallback() { this.textContent = "costs " + rate * 3 + this.getAttribute("n") } }\ncustomElements.define("my-price", P)', ['costs 1203', 'costs 1503']],
['made in every way', '<div id="box"></div>', `const log = []
class T extends HTMLElement {
  static observedAttributes = ["say"]
  constructor() { super(); this.n = 5; log.push("new") }
  connectedCallback() { log.push("in"); this.show() }
  disconnectedCallback() { log.push("out") }
  attributeChangedCallback(k, a, b) { log.push(k + a + b); if (this.isConnected) this.show() }
  show() { this.textContent = (this.getAttribute("say") || "none") + this.n * 2 }
}
const early = document.createElement("x-tag"); early.setAttribute("say", "early"); box.append(early)
log.push(customElements.get("x-tag") === undefined, early.textContent)
customElements.define("x-tag", T); log.push(customElements.get("x-tag") === T, early instanceof T)
const a = document.createElement("x-tag"); a.setAttribute("say", "a"); box.append(a)
const b = new T(); b.n = 7; box.appendChild(b); b.setAttribute("say", "b"); b.setAttribute("other", "c"); b.removeAttribute("say")
box.insertAdjacentHTML("beforeend", '<p><x-tag say="c"></x-tag></p>'); a.remove(); box.append(a)
const c = box.querySelector("p x-tag").cloneNode(true); box.prepend(c)
let twice; try { customElements.define("x-tag", class extends HTMLElement {}) } catch (e) { twice = e.name }
let bare; try { new (class extends HTMLElement {})() } catch (e) { bare = e.constructor.name }
const p = document.createElement("p"); p.textContent = log.join() + twice + bare; box.append(p); customElements.whenDefined("x-tag").then(C => { p.title = String(C === T) })`, ['c10', 'c14']],
['with a shadow', '<w-card></w-card>', 'const rate = 4\ncustomElements.define("w-card", class extends HTMLElement { constructor() { super(); this.attachShadow({ mode: "open" }) } connectedCallback() { this.shadowRoot.innerHTML = "<b></b><slot></slot>"; this.shadowRoot.querySelector("b").textContent = "in " + rate; const s = document.createElement("i"); s.textContent = "out " + rate * 2; this.append(s) } })', ['out 8', 'out 10']],
['the window by another name', '<p id="t"></p>', '(function (global, factory) { factory(global, global.document) })(typeof window !== "undefined" ? window : this, function (g, d) { const n = 6; d.getElementById("t").innerHTML = "<b>n" + n + "</b>"; g.document.querySelector("b").title = "x" + (g.document.body === document.body); const { document: e } = g; e.getElementById("t").append("!") })', ['n6', 'n9']],
['a constant, and a property of the window', '<button id="k" onclick="app.hit()">k</button><p id="t"></p>', 'const app = { n: 5, hit() { t.textContent = "hit" + this.n } }\nwindow.app = app\nt.textContent = "app " + window.app.n * 2', ['app 10', 'app 14']],
['told how large it is', '<div id="box" style="width:200px;height:20px"></div><p id="t">?</p>', 'const each = 50, box = document.getElementById("box"), t = document.getElementById("t")\nnew ResizeObserver(([e]) => { const n = e.contentRect.width / each; t.textContent = "fits " + n + " of " + box.offsetWidth + " " + (e.target === box) + getComputedStyle(box).display; requestAnimationFrame(() => { t.title = Math.round(box.getBoundingClientRect().height) }) }).observe(box)', ['fits 4 of 200 trueblock', 'fits 5 of 200 trueblock'], 'later'],
['told that it is in view', '<h2 id="h" style="margin:0">a</h2><p id="t">?</p>', 'const start = 30, h = document.getElementById("h"), t = document.getElementById("t"), o = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { t.textContent = "seen " + (start + 5); o.unobserve(e.target) } }, { threshold: 0.1 }); o.observe(h)', ['seen 35', 'seen 45'], 'later'],
['an animation that ends', '<p id="t">?</p>', `const n = 12, t = document.getElementById("t"), a = t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 80, fill: "both" })
t.title = a.playState + a.playbackRate
a.onfinish = e => { t.style.opacity = "1"; t.textContent = "done " + n * 3 + e.type + a.playState; a.cancel() }`, ['done 36finishfinished', 'done 60finishfinished'], 'later'],
['animations one after the other, and one for ever', '<p id="t">?</p><i id="i">*</i>', `const n = 7, t = document.getElementById("t"), log = []
document.getElementById("i").animate({ opacity: [0, 1] }, { duration: 100, iterations: Infinity })
const a = new Animation(new KeyframeEffect(t, { transform: ["none", "translateX(5px)"] }, { duration: 60 })); log.push(a.playState); a.play(); log.push(a.playState)
a.finished.then(() => { log.push("one"); return t.animate({ opacity: [1, 0.5] }, 40).finished }).then(() => { t.textContent = log.join() + " " + n * 2 })`, ['idle,running,one 14', 'idle,running,one 16'], 'later'],
]
let b, engine
before(async () => {
  engine = (await build({ entryPoints: [new URL('../src/index.js', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'bw', write: false })).outputFiles[0].text
  const other = process.env.BROWSER; b = other ? await playwright[other].launch() : await playwright.chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => playwright.chromium.launch({ args: ['--no-sandbox'] }))
}); after(() => b?.close())
const page = async body => { const p = await b.newPage(); await p.setContent('<!DOCTYPE html><body>' + body + '</body>'); return p }
const settled = p => p.waitForTimeout(500)

for (const [name, body, src, [was, to], later] of CASES) test(name, async () => {
  let p = await page(body)
  await p.evaluate(s => { const x = document.createElement('script'); x.textContent = s; document.head.append(x) }, src); await settled(p)
  const alone = await p.evaluate(() => document.body.innerHTML); await p.close()
  p = await page(body); await p.evaluate(engine); await p.evaluate(s => { window.FOUND = () => [HTMLElement, customElements.define, Element.prototype.animate, Element.prototype.append, ResizeObserver, IntersectionObserver, Element.prototype.getBoundingClientRect, getComputedStyle, Animation, setTimeout]; window.found = FOUND(); window.app_ = bw.live(s, { onError: e => { window.oops = e.stack } }); window.bad = app_.program.error ? app_.program.error.message : app_.program.mismatch() }, src); await settled(p)
  assert.equal(await p.evaluate(() => window.bad), null)
  assert.equal(await p.evaluate(() => document.body.innerHTML), alone, 'with and without')
  // Twice: each edit runs the program anew, on the same window.
  for (const [from, now] of [[was, to], [to, was]]) {
    const r = await p.evaluate(async ([from, now]) => { const P = app_.program, o = [...P.outputs.values()].find(o => String(o.value) === from); if (!o) return { reason: 'not shown: ' + [...P.outputs.values()].map(o => o.value) }; const r = await app_.edit(o.key, now); return { ok: r.ok, reason: r.reason, source: r.source, oops: window.oops } }, [from, now])
    assert.equal(r.ok, true, r.reason + (r.oops ?? '')); await settled(p)
    const q = await page(body); await q.evaluate(s => { const x = document.createElement('script'); x.textContent = s; document.head.append(x) }, r.source); await settled(q)
    assert.equal(await p.evaluate(() => document.body.innerHTML), await q.evaluate(() => document.body.innerHTML), 'after the edit'); await q.close()
  }
  // Nothing of it stays behind.
  assert.equal(await p.evaluate(() => { app_.destroy(); return FOUND().every((f, i) => f === found[i]) }), true); await p.close()
})
test('what the page around it watches and animates goes on while an edit is checked', async () => {
  const p = await page('<div id="own" style="width:100px"></div><div id="root"><b id="out"></b></div>'); await p.evaluate(engine)
  const r = await p.evaluate(async () => {
    const own = document.getElementById('own'), app = bw.live('const n = 4, o = document.getElementById("out"); o.textContent = "n" + n * 2; setTimeout(() => { o.title = "t" }, 5)', { root: document.getElementById('root') }), o = [...app.program.outputs.values()].find(o => o.value.v === 'n8' || String(o.value) === 'n8')
    const heard = [], edit = app.edit(o.key, 'n12'); await Promise.resolve()
    const ended = new Promise(done => { own.animate({ opacity: [0, 1] }, 30).onfinish = done }), sized = new Promise(done => { new ResizeObserver(l => done(l[0].contentRect.width)).observe(own) })
    const q = await edit; await ended; heard.push(await sized); return [q.ok || q.reason, ...heard, own.getBoundingClientRect().width]
  }); assert.deepEqual(r, [true, 100, 100]); await p.close()
})
test('a library that asks the window for its timers, for its document and for the size of things', async () => {
  const p = await page(''), lib = `(function (g, f) { typeof module === "object" ? module.exports = f(g) : g.grow = f(g) })(typeof window !== "undefined" ? window : this, function (g) {
  class Bar extends g.HTMLElement { connectedCallback() { this.title = "bar" } }
  if (!g.customElements.get("a-bar")) g.customElements.define("a-bar", Bar)
  return function (text, each) {
    const el = g.document.createElement("a-bar"), c = new MessageChannel(); el.style.cssText = "display:block;width:120px;height:9px"; g.document.body.append(el)
    c.port1.onmessage = () => { c.port1.close(); new ResizeObserver(() => { window.cancelAnimationFrame(0); window.requestAnimationFrame(() => { window.setTimeout(() => { el.textContent = text + " " + el.offsetWidth / each + el.title }, 20) }) }).observe(el) }
    c.port2.postMessage(0)
  }
})`, engine = (await build({ entryPoints: [new URL('../src/project.js', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'bwp', write: false })).outputFiles[0].text
  await p.evaluate(engine)
  await p.evaluate(async lib => { window.app_ = await bwp.live({ files: { 'main.js': 'import grow from "grow"\nconst each = 40\ngrow("fits", each)' }, libs: { grow: lib } }, {}); window.bad = app_.program.error?.message ?? app_.program.mismatch() }, lib); await settled(p)
  assert.equal(await p.evaluate(() => window.bad), null); assert.equal(await p.evaluate(() => document.body.innerText.trim()), 'fits 3bar')
  for (const to of ['holds 3bar', 'takes 3bar']) {
    const r = await p.evaluate(async to => { const P = app_.program, o = [...P.outputs.values()].find(o => /3bar/.test(o.value)), r = await app_.edit(o.key, to); return [r.ok, r.reason, r.files] }, to)
    assert.equal(r[0], true, r[1]); assert.match(r[2]['main.js'], new RegExp(`grow\\("${to.split(' ')[0]}", each`)); await settled(p); assert.equal(await p.evaluate(() => document.body.innerText.trim()), to)
  }
  await p.close()
})
test('saved data, asked of the window', async () => {
  const p = await b.newPage(); await p.route('**/*', r => r.fulfill({ contentType: 'text/html', body: '<!DOCTYPE html><body><p id="t"></p><p id="n"></p></body>' })); await p.goto('http://app.test/'); await p.evaluate(engine)
  const src = `const w = window, list = JSON.parse(window.localStorage.getItem("list") || "null") || ["Food", "Rent"]
w.localStorage.setItem("list", JSON.stringify(list)); window["localStorage"].runs = 1 + Number(w?.localStorage.runs || 0); window.sessionStorage.setItem("a", "b")
document.getElementById("t").textContent = list.join(" + "); document.getElementById("n").textContent = list.length + " kinds, run " + localStorage.runs`
  const r = await p.evaluate(async s => {
    const app = bw.live(s), out = [app.program.mismatch(), localStorage.runs], at = t => [...app.program.outputs.values(), ...app.program.blind.values()].find(o => String(o.value).includes(t))
    let q = await app.edit(at('Food').key, 'Food + Bills'); out.push(q.ok || q.reason, document.getElementById('t').textContent, localStorage.runs, localStorage.getItem('list'))
    q = await app.edit(at('kinds').key, '3 kinds, run 1'); out.push(q.kind, localStorage.runs); app.destroy(); return out
  }, src)
  assert.deepEqual(r, [null, '1', true, 'Food + Bills', '1', '["Food","Bills"]', 'count', '1']); await p.close()
})
