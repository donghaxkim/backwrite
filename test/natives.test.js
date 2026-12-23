// The edge between traced code and native functions (src/edge.js). Every accepted edit is checked by running the new source plainly.
import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'
import { build } from 'esbuild'; import playwright from 'playwright-core'
import { run } from '../src/index.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }
/** Same behaviour first, then the edit. `want` is a piece of the new code, or null for "must refuse". */
function edits(name, src, ...tries) {
  test(name, () => {
    const shown = plain(src), p = run(src)
    assert.equal(p.error, null, String(p.error?.stack)); assert.equal(p.mismatch(), null); assert.deepEqual(p.logged.map(o => String(o.value)), shown.map(String))
    for (const [from, to, want] of tries) {
      const i = shown.findIndex(x => String(x) === String(from)); assert.ok(i >= 0, `plain shows ${JSON.stringify(shown)}`)
      const r = run(src).edit(i, to)
      if (want === null) { assert.equal(r.ok, false, r.source); assert.equal(r.source, src); continue }
      assert.ok(r.ok, `${from} => ${to}: ${r.reason}`); assert.equal(String(plain(r.source)[i]), String(to)); assert.ok(r.source.includes(want), r.source)
    }
  })
}

// ---- tagged templates ----
edits('a tag of your own', 'const b = (s, ...v) => s.reduce((t, p, i) => t + p + (i < v.length ? "<" + v[i] + ">" : ""), "");\nconst n = 6;\nconsole.log(b`sat ${n * 2} hours`);', ['sat <12> hours', 'sat <16> hours', 'n = 8'], ['sat <12> hours', 'sat <12> days', '} days`'])
edits('a tag that is a method keeps its `this`', 'const h = { x: 2, t(s, v) { return s[0] + this.x * v; } };\nconsole.log(h.t`a${3}b`);', ['a6', 'a12', 'x: 4'])
edits('the pieces are one frozen list per place', 'const seen = new Map();\nconst t = s => { seen.set(s, (seen.get(s) || 0) + 1); return s[0]; };\nfor (let i = 0; i < 3; i++) t`hi`;\nconst [s] = seen.keys();\nconsole.log(seen.size, seen.get(s), Object.isFrozen(s), Object.isFrozen(s.raw), Array.isArray(s.raw), t`yo`);', ['yo', 'ye', '`ye`'])
edits('String.raw', 'const p = "docs";\nconsole.log(String.raw`C:\\new${1}/${p}`);', ['C:\\new1/docs', 'C:\\new1/text', 'p = "text"'], ['C:\\new1/docs', 'C:\\old1/docs', null])

// ---- things built from an error ----
edits('the message of an error', 'try { throw new Error("late " + 5) } catch (e) { console.log(`caught ${e.message}`) }', ['caught late 5', 'caught early 5', '"early "'], ['caught late 5', 'caught late 9', '+ 9'])
edits('an error class of your own', 'class Bad extends TypeError { constructor(f, n) { super(`${f} is over ${n}`); this.f = f; } }\ntry { throw new Bad("age", 99) } catch (e) { console.log(e.message, String(e), e instanceof Bad) }', ['age is over 99', 'age is over 120', '120)'], ['age is over 99', 'size is over 99', '"size"'])
edits('a cause is the same object', 'const c = { code: 7 }, e = new Error("x", { cause: c });\nconsole.log(e.cause.code, e.cause === c);', [7, 9, 'code: 9'])
edits('two arguments with one value: not guessed', 'const e = new Error("same");\ne.name = "same";\nconsole.log(new Error("a" + "b").message.length, [..."xy"].map(encodeURIComponent).length);', [2, 5, null])

// ---- addresses ----
edits('reading a query', 'const q = new URLSearchParams("page=2&size=25&name=Ann%20Lee");\nconsole.log(q.get("name"));\nconsole.log(Number(q.get("page")) * q.get("size"));\nconsole.log(q.has("zz"), q.get("zz"));', ['Ann Lee', 'Bo & Lee', 'name=Bo%20%26%20Lee'], [50, 100, '='])
edits('writing a query', 'const page = 3;\nconst q = new URLSearchParams({ page, q: "red shoes" });\nq.append("n", page * 2);\nq.delete("none");\nconsole.log("/s?" + q);', ['/s?page=3&q=red+shoes&n=6', '/s?page=3&q=blue+shoes&n=6', '"blue shoes"'], ['/s?page=3&q=red+shoes&n=6', '/s?page=3&q=red+shoes&n=9', '* 3'], ['/s?page=3&q=red+shoes&n=6', '/s?page=x&q=red+shoes&n=6', null])
edits('walking a query', 'for (const [k, v] of new URLSearchParams("w=3&h=4")) console.log(k + v * 2);\nconst o = Object.fromEntries(new URLSearchParams("w=5&h=9"));\nconsole.log(o.w * 10);\nnew URLSearchParams("z=8").forEach((v, k, all) => console.log(v + k + all.get("z")));', ['w6', 'w10', 'w=5&h=4'], [50, 70, 'w=7&h=9'], ['8z8', '9z8', null])
edits('an address changed along the way', 'const u = new URL("/list?max=40#top", "https://shop.test");\nu.searchParams.set("min", 3);\nu.pathname = "/x" + 1;\nconsole.log(`${u}`);\nconsole.log(u.host);', ['https://shop.test/x1?max=40&min=3#top', 'https://shop.test/x2?max=40&min=3#top', '"/x" + 2'], ['https://shop.test/x1?max=40&min=3#top', 'https://shop.test/x1?max=50&min=3#top', 'max=50'], ['shop.test', 'shop.example', 'https://shop.example'])
edits('encoding', 'const n = "a b&c";\nconsole.log("x=" + encodeURIComponent(n));\nconsole.log(btoa("hey"));\nconsole.log(atob("aGVsbG8="));', ['x=a%20b%26c', 'x=a%20z%26c', '"a z&c"'], ['aGV5', 'eW91', '"you"'], ['aGV5', '!!!', null], ['hello', 'help!', 'aGVscCE='])

// ---- lists of bytes ----
edits('bytes', 'const b = new Uint8Array([72, 105, 33]);\nconsole.log(String.fromCharCode(...b));\nconsole.log(b.reduce((x, y) => x + y));\nlet s = 1; for (const x of b) s += x;\nconsole.log(s);\nconsole.log(b.join("-"));', ['Hi!', 'Ho!', '111'], [210, 211, 'Uint8Array(['], [211, 212, 'Uint8Array(['], ['72-105-33', '72-105-34', '34]'], ['72-105-33', '72-105-333', null])
edits('bytes that are written while they are read', 'const b = new Int16Array([1, 1, 1, 1]);\nb.forEach((v, i, all) => { if (i < 3) all[i + 1] += v; });\nconsole.log(b.join());\nb.sort((x, y) => y - x);\nconsole.log(b[0], b.some(x => 0), b.map(x => x * 2) instanceof Int16Array);', ['1,2,3,4', '1,2,3,9', '1, 6]'], [4, 8, null])

// ---- text made by natives ----
edits('repeat', 'const n = 3;\nconsole.log("★".repeat(n) + "☆".repeat(5 - n));\nconsole.log("ab".repeat(n));', ['ababab', 'abab', 'n = 2'], ['ababab', 'cdcdcd', '"cd"'], ['ababab', 'ababax', null])
edits('lists, letters and nested arrays as text', 'const who = ["Ann", "Bo", "Cy"], m = [[1, [2, 3]], [], [null, "x"]];\nconsole.log(new Intl.ListFormat("en").format(who));\nconsole.log(m.toString());\nconsole.log("straße".toUpperCase());\nconsole.log([1, , 2].join());', ['Ann, Bo, and Cy', 'Ann, Bo, and Di', '"Di"'], ['1,2,3,,,x', '1,2,7,,,x', '[2, 7]'], ['STRASSE', 'STRASSEN', 'STRASSEN'])
edits('one letter from a count is not faked', 'let s = "";\nfor (let i = 0; i < 3; i++) s += String.fromCharCode(65 + i);\nconsole.log(s);', ['ABC', 'ABD', null])
edits('what goes into a holder comes out again', 'const f = new FormData();\nf.append("name", "Ann"); f.append("age", 30);\nconsole.log(f.get("name"));\nconsole.log(f.get("age") * 2);\nconst w = new WeakRef(f);\nconsole.log(w.deref() === f);', ['Ann', 'Bea', '"Bea"'], [60, 80, '40'])
edits('your own toString is run once, and only by the program', 'let calls = 0;\nconst o = { toString() { calls++; return "a b"; } };\nconsole.log(encodeURIComponent(o));\nconsole.log(new Error(o).message + "!");\nconsole.log(calls);', ['a%20b', 'z%20b', '"z b"'], ['a b!', 'a c!', '"a c"'], [2, 5, null])

// ---- proxies ----
edits('a proxy', 'const log = [];\nconst p = new Proxy({ hp: 80 }, { get(t, k) { log.push(k); return k in t ? t[k] : 0; }, set(t, k, v) { t[k] = Math.min(100, v); return true; } });\np.hp -= 25;\np.style; p.x?.(); p.textContent;\nconsole.log(p.hp, p.xp);\nconsole.log(log.join(" "));'.replace('p.x?.(); ', ''), [55, 60, 'hp: 85'], ['hp style textContent hp xp', 'hp style textContent hp yp', null])
edits('no trap runs more often than it should', 'const log = [];\nconst p = new Proxy({ a: 1, b: 2 }, new Proxy({}, { get(t, trap) { log.push(trap); } }));\np.a += 5; p.style; p.b++; ({ ...p }); delete p.b; "a" in p; p.foo?.(); p instanceof Array; Object.getPrototypeOf(p);\nconst l = new Proxy([3, 4], { get(t, k) { log.push(String(k)); return t[k]; } });\nconsole.log(l.join("-"), l.map(x => x + 1).length, p.a);\nconsole.log(log.join(" "));', ['3-4', '3-9', '[3, 9]'])
edits('traps answer the language with plain values', 'const p = new Proxy({ a: 1, b: 2 }, { ownKeys: () => ["b"], has: () => 0, getOwnPropertyDescriptor: (t, k) => ({ value: t[k], enumerable: 1, configurable: 1 }), getPrototypeOf: () => Array.prototype });\nconsole.log(Object.keys(p).join(), "a" in p, p instanceof Array, p.b * 2);', [4, 10, 'b: 5'])
edits('proxies of functions and classes', 'class A { constructor(n) { this.n = n } }\nconst f = new Proxy((a, b) => a * b, { apply: (t, s, a) => t(...a) + 1 }), g = new Proxy(Math.max, {}), B = new Proxy(A, { construct: (t, a) => new t(a[0] * 2) });\nconsole.log(f(3, 4), g(2, 5), new B(4).n);', [13, 16, '5'], [5, 7, '7'], [8, 10, 'B(5)'])

// ---- the page ----
const cases = [
  ['insertAdjacentHTML', 'const n = 4;\ndocument.body.innerHTML = "<ul><li>mid</li></ul>";\nconst li = document.querySelector("li");\nli.insertAdjacentHTML("beforebegin", `<li>${n} up</li>`);\nli.insertAdjacentHTML("afterend", "<li>" + n * 2 + " down</li>");\nli.insertAdjacentHTML("afterbegin", "<b>in</b>");\nli.insertAdjacentHTML("BeforeEnd", "<i title=\'t\'>end</i>");', ['4 up', '6 up', 'n = 6'], ['8 down', '10 down', 'n = 5'], ['in', 'on', '<b>on</b>'], ['end', 'fin', '>fin<']],
  ['insertAdjacentText and text nodes', 'document.body.insertAdjacentText("beforeend", "one");\nconst t = new Text("two"), b = document.createElement("b");\nb.append(t); document.body.append(b);\nt.after(" and " + 3);\nconst s = document.createElement("select"); s.append(new Option("pick", 1)); document.body.append(s);', ['one', 'uno', '"uno"'], ['two', 'deux', '"deux"'], ['and 3', 'and 7', '+ 7'], ['pick', 'choose', '"choose"']],
  ['outerHTML, written and read', 'document.body.innerHTML = "<p>a</p><p>b</p>";\ndocument.querySelector("p").outerHTML = "<h1>" + 5 + " new</h1><h2>more</h2>";\nconst d = document.createElement("div"); d.innerHTML = "<em>" + 12 + "</em>";\ndocument.body.innerHTML += d.outerHTML;', ['5 new', '6 new', '6 +'], ['12', '15', '15 +'], ['more', 'less', '<h2>less']],
  ['cloneNode, template and importNode', 'const t = document.createElement("template");\nt.innerHTML = `<li><b>Row</b> <i>x</i></li>`;\nfor (const [n, p] of [["Mug", 12], ["Pot", 40]]) { const c = t.content.cloneNode(true); c.querySelector("i").textContent = n + " " + p; document.body.append(c); }\nconst d = document.createElement("div"); d.textContent = "same";\ndocument.body.append(d.cloneNode(true), document.importNode(d, true));', ['Mug 12', 'Mug 15', '15]'], ['Row', 'Line', '<b>Line</b>'], ['same', 'equal', '"equal"']],
  ['fragments and parsed documents', 'const f = document.createRange().createContextualFragment("<p>" + 7 + " days</p>");\ndocument.body.append(f);\nconst x = new DOMParser().parseFromString("<b>deep</b>", "text/html");\nconst h = document.createElement("h3"); h.textContent = x.querySelector("b").textContent; document.body.append(h);', ['7 days', '9 days', '9 +'], ['deep', 'dark', '<b>dark</b>']],
  ['reading back what was written', 'const i = document.createElement("input"), o = document.createElement("output"), d = document.createElement("div");\ni.value = 6; i.setAttribute("data-n", 5); d.style.width = 30 + "px"; document.body.append(i, d);\no.textContent = `${i.value * 2} ${i.getAttribute("data-n") * 3} ${parseFloat(d.style.width) * 2}`; document.body.append(o);', ['12 15 60', '14 15 60', 'i.value = 7'], ['12 15 60', '12 18 60', '"data-n", 6'], ['12 15 60', '12 15 80', '40 + "px"'], ['12 15 60', '12 15 lots', null]],
]
let b, p
before(async () => {
  const js = (await build({ entryPoints: [new URL('../src/index.js', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'backwrite', write: false })).outputFiles[0].text
  b = await playwright.chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => playwright.chromium.launch({ args: ['--no-sandbox'] }))
  p = await b.newPage(); await p.addScriptTag({ content: js })
}); after(() => b?.close())
for (const [name, src, ...tries] of cases) test('page: ' + name, async () => {
  for (const [from, to, want] of tries) {
    const r = await p.evaluate(({ src, from, to }) => {
      document.body.innerHTML = ''
      const app = backwrite.live(src, { onEdit() {} }), bad = app.program.error?.message || app.program.mismatch(); if (bad) return { bad }
      const o = [...app.program.outputs.values()].filter(o => o.kind === 'text' && o.el.isConnected && String(o.value).trim() === from).pop(); if (!o) return { bad: 'no trail for ' + from + ' in ' + document.body.innerHTML }
      const lead = String(o.value).match(/^\s*/)[0], r = app.program.edit(o.key, lead + to), d = document.implementation.createHTMLDocument(''); new Function('document', r.source)(d)
      const out = { ok: r.ok, reason: r.reason, source: r.source, same: d.body.innerHTML === document.body.innerHTML, has: d.body.textContent.includes(to) }; app.destroy(); return out
    }, { src, from, to })
    assert.equal(r.bad, undefined); assert.ok(r.same, 'the page must match the plain program')
    if (want === null) { assert.equal(r.ok, false); assert.equal(r.source, src); continue }
    assert.ok(r.ok, `${from} => ${to}: ${r.reason}`); assert.ok(r.has); assert.ok(r.source.includes(want), r.source)
  }
})
