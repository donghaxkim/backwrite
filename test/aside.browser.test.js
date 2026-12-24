// Events and element names on the window: on the page, in the plain run that checks it, and in a page without Backwrite.
import { test, before, after } from 'node:test'; import assert from 'node:assert/strict'
import { build } from 'esbuild'; import playwright from 'playwright-core'
const CASES = [
['self id','<p id="label">a</p>','const n=5; self.label.innerHTML="x"+n;',['x5','x6']],
['window id','<p id="label">a</p>','const n=5; window.label.textContent="x"+n;',['x5','x6']],
['globalThis computed','<p id="a1">a</p><p id="a2">a</p>','for(const i of [1,2]) window["a"+i].textContent="v"+i*3;'],
['bare id','<p id="label">a</p>','label.textContent="n"+3; const k=typeof nothere; label.title=k'],
['id named like a window thing','<p id="name">a</p><p id="top">b</p>','document.getElementById("name").textContent = typeof name + typeof top.document'],
['id made later','<div id="box"></div>','box.innerHTML="<b id=fresh>1</b>"; fresh.textContent="q"+7; window.fresh.title="t"; box.innerHTML="<b id=fresh>2</b>"; fresh.textContent+="z"',],
['id overwritten','<p id="label">a</p>','const p=label; window.label=5; p.textContent=String(label+1)'],
['window.document','<p id="t">a</p>','window.document.getElementById("t").textContent="w"+4;'],
['doc custom','<p id="t"></p>','document.addEventListener("cart",e=>{t.textContent="got "+e.detail.n+" "+(e.target===document)}); document.dispatchEvent(new CustomEvent("cart",{detail:{n:4}}));',['got 4 true','got 9 true']],
['win custom','<p id="t"></p>','let k=0; function f(e){k++; t.textContent="k"+k*10+(this===window)+(e.target===window)+(e.currentTarget===window)} window.addEventListener("cart",f); window.dispatchEvent(new Event("cart")); dispatchEvent(new Event("cart")); removeEventListener("cart",f); dispatchEvent(new Event("cart"));'],
['once, signal, double','<p id="t"></p>','const out=[]; const c=new AbortController(); const f=()=>out.push("f"); window.addEventListener("a",f); window.addEventListener("a",f); window.addEventListener("a",()=>out.push("once"),{once:true}); window.addEventListener("a",()=>out.push("sig"),{signal:c.signal}); window.addEventListener("a",{handleEvent(){out.push("obj"+(this!==window))}}); for(let i=0;i<3;i++){dispatchEvent(new Event("a")); if(i==1)c.abort()} t.textContent=out.join()'],
['bubble to window','<p id="t"></p><ul id="l"><li>x</li></ul>','const o=[]; window.addEventListener("z",()=>o.push("w")); window.addEventListener("z",()=>o.push("wc"),true); document.addEventListener("z",()=>o.push("d")); l.addEventListener("z",()=>o.push("l")); l.firstChild.dispatchEvent(new Event("z",{bubbles:true})); l.dispatchEvent(new Event("z")); document.dispatchEvent(new Event("z")); l.addEventListener("z",e=>e.stopPropagation()); l.firstChild.dispatchEvent(new Event("z",{bubbles:true})); t.textContent=o.join()'],
['prevent','<p id="t"></p>','window.addEventListener("a",e=>e.preventDefault()); t.textContent=dispatchEvent(new Event("a",{cancelable:true}))+" "+dispatchEvent(new Event("a"))'],
['on handlers','<p id="t"></p>','let s=""; window.onresize=()=>{s+="r"}; dispatchEvent(new Event("resize")); dispatchEvent(new Event("resize")); window.onresize=null; dispatchEvent(new Event("resize")); document.onkeydown=e=>{s+=e.key}; document.dispatchEvent(new KeyboardEvent("keydown",{key:"q",bubbles:true})); t.textContent=s'],
['created','<div id="t"></div>','const b=document.createElement("button"); let n=0; b.addEventListener("click",()=>{n+=2;b.textContent="n"+n}); b.onclick=()=>{n+=5}; t.append(b); b.click(); b.click(); b.dispatchEvent(new MouseEvent("click",{bubbles:true}))'],
['inline attr','<button id="b" onclick="add(3, this)">x</button><p id="t"></p>','let n=0; function add(k,el){n+=k; document.getElementById("t").textContent="n "+n; el.title=event.type} document.getElementById("b").click(); document.querySelector("button").click();'],
['inline made','<div id="box"></div>','function hit(i){document.getElementById("o"+i).textContent="hit"+i*2} document.getElementById("box").innerHTML=[1,2].map(i=>`<i id="o${i}" onclick="hit(${i})">_</i>`).join(""); document.querySelectorAll("i").forEach(x=>x.click())'],
['ready','<p id="t"></p>','const o=[]; const no=()=>o.push("no"); document.addEventListener("DOMContentLoaded",function(e){o.push("a"+(this===document)+(e.target===document))}); window.addEventListener("load",()=>{o.push("l"); t.textContent=o.join()}); document.addEventListener("DOMContentLoaded",no); document.removeEventListener("DOMContentLoaded",no); window.addEventListener("DOMContentLoaded",()=>o.push("w"),{once:true});'],
['EventTarget class','<p id="t"></p>','class Bus extends EventTarget{ say(n){this.dispatchEvent(new CustomEvent("x",{detail:n}))}} const b=new Bus(); b.addEventListener("x",e=>{t.textContent+="d"+e.detail}); b.say(4); b.say(5);',['d4d5','d4d6']],
['strict','<button onclick="go()">x</button><p id="t"></p>','"use strict"; function go(){ t.textContent = this === undefined ? "strict" : "loose" } document.querySelector("button").click()'],
['form','<form id="f" onsubmit="return done(event)"><input name="q" value="a"></form><p id="t"></p>','function done(e){t.textContent="sent "+f.q.value;return false} f.requestSubmit(); f.dispatchEvent(new Event("submit",{cancelable:true}))'],
]
let b, engine
before(async () => {
  engine = (await build({ entryPoints: [new URL('../src/index.js', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'bw', write: false })).outputFiles[0].text
  const other = process.env.BROWSER; b = other ? await playwright[other].launch() : await playwright.chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }).catch(() => playwright.chromium.launch({ args: ['--no-sandbox'] }))
}); after(() => b?.close())
const page = async body => { const p = await b.newPage(); await p.setContent('<!DOCTYPE html><body>' + body + '</body>'); return p }

for (const [name, body, src, edit] of CASES) test(name, async () => {
  let p = await page(body)
  const alone = await p.evaluate(s => { const x = document.createElement('script'); x.textContent = s; document.head.append(x); document.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true })); dispatchEvent(new Event('load')); return document.body.innerHTML }, src)
  await p.close(); p = await page(body); await p.evaluate(engine)
  const r = await p.evaluate(([s, e]) => {
    const app = bw.live(s), P = app.program, shown = document.body.innerHTML, bad = P.error ? P.error.message : P.mismatch(), after = document.body.innerHTML
    const o = e && [...P.outputs.values()].find(o => String(o.value) === e[0]), q = e && P.edit(o.key, e[1]); app.destroy()
    return { shown, bad, after, edit: q && (q.ok || q.reason) }
  }, [src, edit])
  await p.close()
  assert.equal(r.shown, alone); assert.equal(r.bad, null); assert.equal(r.after, r.shown, 'the check leaves the page alone'); if (edit) assert.equal(r.edit, true)
})
