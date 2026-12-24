// Steps that read a whole text: padding, escaping, replacing, split and join, cutting long text (src/whole.js).
import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import playwright from 'playwright-core'
import { run } from '../src/index.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a.map(String)) }); return out }
const load = src => { const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); return p }
/** The edit works, changes exactly `from` to `to` in the source, and the plain new source prints it. */
const edits = (name, src, i, want, from, to) => test(name, () => {
  const r = load(src).edit(i, want)
  assert.ok(r.ok, r.reason)
  assert.equal(r.source, src.replace(from, () => to))
  assert.equal(plain(r.source)[i], String(want))
})
const refuses = (name, src, i, want) => test(name, () => { const p = load(src), r = p.edit(i, want); assert.equal(r.ok, false, r.source); assert.equal(r.source, src); assert.ok(r.reason) })
const agrees = (name, src) => test(name, () => { load(src) })

const esc = 'const e = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);\n'
const chain = 'const e = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");\n'
const slug = 'const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");\n'
const money = 'const m = n => "£" + n.toFixed(2).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");\n'
const cut = 'const cut = s => s.length > 10 ? s.slice(0, 9) + "…" : s;\n'
const pad = 'console.log("Build".padEnd(8, ".") + " 5")'

edits('escape: a new & is a new match', esc + 'console.log(e("Buy tape"))', 0, 'Buy glue &amp; tape', 'Buy tape', 'Buy glue & tape')
edits('escape: several signs, in a longer text', esc + 'console.log("<li>" + e("a &") + "</li>")', 0, '<li>a &amp; &lt;b&gt;</li>', '"a &"', '"a & <b>"')
edits('escape: a sign taken out leaves the escape function alone', esc + 'console.log(e("salt & pepper"))', 0, 'salt and pepper', 'salt & pepper', 'salt and pepper')
edits('escape: one step after another', chain + 'console.log(`<b>${e("Buy tape")}</b>`)', 0, '<b>Buy glue &amp; &lt;tape&gt;</b>', 'Buy tape', 'Buy glue & <tape>')
edits('escape: cut out of a longer text', esc + 'const s = e("Buy tape") + "|"; console.log(s.slice(0, -1))', 0, 'Buy &amp; tape', 'Buy tape', 'Buy & tape')
edits('escape: inside a template', esc + 'const d = { name: "Ann" }; console.log("Hi {name}!".replace(/\\{(\\w+)\\}/g, (_, k) => e(d[k])))', 0, 'Hi Ann &amp; Bob!', '"Ann"', '"Ann & Bob"')
refuses('escape: a bare & can never come out', esc + 'console.log(e("a b"))', 0, 'a & b')

edits('padding: a longer name gets less', pad, 0, 'Making.. 5', 'Build', 'Making')
edits('padding: a shorter name gets more', pad, 0, 'Fix..... 5', 'Build', 'Fix')
edits('padding: none left', pad, 0, 'Building 5', 'Build', 'Building')
edits('padding: none before, some now', 'console.log("Engineering".padEnd(8, ".") + " 5")', 0, 'Build... 5', 'Engineering', 'Build')
edits('padding: a number with zeros in front', 'const n = 7; console.log("#" + String(n).padStart(4, "0"))', 0, '#0012', 'n = 7', 'n = 12')
edits('padding: zeros that are part of the number', 'console.log("100".padStart(5, "0"))', 0, '00200', '100', '200')
edits('padding: a number too wide for it', 'const n = 1234; console.log(String(n).padStart(3, "0"))', 0, '012', 'n = 1234', 'n = 12')
refuses('padding: the wrong number of dots', pad, 0, 'Make... 5')

edits('slug: a new word is a word in the title', slug + 'console.log("/" + slug("Hello World"))', 0, '/hello-big-world', 'Hello World', 'Hello big World')
edits('replace: another separator everywhere is the separator', 'console.log("a b c".replace(/ /g, "-"))', 0, 'a+b+c', '"-"', '"+"')
edits('replace: new words use the same sign as the old ones', 'console.log("snake_case_name".replace(/_/g, " "))', 0, 'snake case long name', 'case_name', 'case_long_name')
edits('replace: capitals to dashes', 'console.log("borderColor".replace(/[A-Z]/g, c => "-" + c.toLowerCase()))', 0, 'border-top-color', 'borderColor', 'borderTopColor')
edits('replace: a line break', 'console.log("one\\ntwo".replace(/\\n/g, "<br>"))', 0, 'one<br>half<br>two', 'one\\ntwo', 'one\\nhalf\\ntwo')
edits('replace: what fills a template stays the source', 'console.log("Hi ?!".replace("?", "Ann"))', 0, 'Hi Bob!', 'Ann', 'Bob')
refuses('replace: a filled place is not written over', 'console.log("Hi {n}!".replace("{n}", "Ann"))', 0, 'Hello Bob!')
edits('replace: markup stays out of the text', 'console.log("a *b* c".replace(/\\*(\\w+)\\*/g, "<b>$1</b>"))', 0, 'a <b>brave</b> c', '*b*', '*brave*')
edits('thousands: more commas', money + 'const p = 899; console.log(m(p))', 0, '£1,200,450.00', '899', '1200450')
edits('thousands: fewer commas', money + 'const p = 1200450; console.log(m(p))', 0, '£899.00', '1200450', '899')

edits('split and join: a new item', 'console.log("red green".split(" ").join(", "))', 0, 'red, blue, green', 'red green', 'red blue green')
edits('split and join: the separator', 'console.log("red green blue".split(" ").join(", "))', 0, 'red / green / blue', '", "', '" / "')
edits('long text: short enough to show whole', cut + 'console.log("- " + cut("Hello big world"))', 0, '- Hi you', 'Hello big world', 'Hi you')
refuses('long text: the dots are not where the rest goes', cut + 'console.log("- " + cut("Hello big world"))', 0, '- Hello big world')

test('the callback of a replace is never run to find an edit', () => {
  globalThis.__runs = 0
  const src = 'console.log("a-b".replace(/-/g, c => { globalThis.__runs++; return "+" }))', p = load(src), n = globalThis.__runs
  p.options(0, 'a+x+b'); assert.equal(globalThis.__runs, n); delete globalThis.__runs
})
test('a pattern of the program keeps its place', () => { const p = load('const re = /a/g; const s = "banana".replace(re, "o"); re.lastIndex = 3; console.log(s); globalThis.__re = re'); p.options(0, 'bonono!'); assert.equal(Number(globalThis.__re.lastIndex), 3); p.dispose(); assert.equal(globalThis.__re, undefined) })
test('what a program leaves on globalThis is not found by its next run, nor by the plain one', () => { const p = load('globalThis.__box ??= { n: 5 }; __box.n += 1; console.log(__box.n); console.log(typeof __box.n)'); const r = p.edit(0, 9); assert.ok(r.ok, r.reason); assert.match(r.source, /n: 8/); assert.equal(r.program.mismatch(), null); r.program.dispose(); assert.equal(globalThis.__box, undefined) })
agrees('pieces of padded, replaced and joined text', 'const s = "abc".padEnd(2) + "x-y".replace("-", "") + "a b".split(" ").join("+"); console.log(s, s.length, [...s].join("|"), s.split("+"), s.at(-1), +"12".padStart(2, "0") + 1, "".padEnd(0), s.replace(/[a-z]/g, "").trim() || "none")')
test('many rows stay quick', () => {
  const src = esc + 'const rows = Array.from({ length: 3000 }, (_, i) => i); let s = ""; for (const i of rows) s += "<li>" + e("a & b") + "</li>"; console.log(s.length); console.log(s.slice(-14))'
  const t = Date.now(), p = load(src); p.options(1, '&amp; c</li>'); assert.ok(Date.now() - t < 4000)
})

// ---- on a page ----
let b, page
before(async () => {
  const js = (await build({ entryPoints: [new URL('../src/index.js', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'backwrite', write: false })).outputFiles[0].text
  b = await playwright.chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => playwright.chromium.launch({ args: ['--no-sandbox'] }))
  page = await b.newPage(); await page.goto('about:blank'); await page.addScriptTag({ content: js })
})
after(() => b?.close())
const shown = (name, src, was, want, from, to) => test('page: ' + name, async () => {
  const r = await page.evaluate(({ src, was, want }) => {
    document.body.innerHTML = ''
    const app = backwrite.live(src, { onEdit() {} }), p = app.program, bad = p.error?.message || p.mismatch(); if (bad) return { bad }
    const o = [...p.outputs.values()].find(o => o.kind === 'text' && o.value === was); if (!o) return { bad: 'not traced' }
    const r = p.edit(o.key, want), d = document.implementation.createHTMLDocument(''); new Function('document', r.source)(d)
    const texts = [...d.querySelectorAll('li')].map(x => x.textContent); app.destroy(); return { ok: r.ok, reason: r.reason, source: r.source, texts }
  }, { src, was, want })
  assert.equal(r.bad, undefined)
  if (!from) { assert.equal(r.ok, false, r.source); return }
  assert.ok(r.ok, r.reason); assert.equal(r.source, src.replace(from, () => to)); assert.ok(r.texts.includes(want), r.texts.join())
})
const list = 'document.body.innerHTML = `<ul>${["Buy tape", "Salt & oil 5"].map(t => `<li>${e(t)}</li>`).join("")}</ul>`'
shown('a new &', esc + list, 'Buy tape', 'Buy glue & tape', 'Buy tape', 'Buy glue & tape')
shown('text that has one already', esc + list, 'Salt & oil 5', 'Salt & <oil> 6', 'Salt & oil 5', 'Salt & <oil> 6')
shown('the & goes', chain + list, 'Salt & oil 5', 'Salt and oil 5', 'Salt & oil 5', 'Salt and oil 5')
shown('written as a code in the HTML', 'document.body.innerHTML = "<ul><li>Tom &amp; Ann &copy;</li></ul>"', 'Tom & Ann ©', 'Tom & Bob ©', 'Ann', 'Bob')
