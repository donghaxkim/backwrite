// What stood in the way in set A, as small programs of our own. AI=<folder> node test/real/ai/repro.mjs
import * as f from './frame.mjs'
await f.open()
const go=async(name,body,src,want,ms)=>{const a={css:'',body,src,html:[],attrs:[]};try{const t=await f.traced(a);const i=t.texts.findIndex(x=>x.t.includes(want[0]));console.log('##',name,'|',t.error||t.bad||'loads',JSON.stringify(t.texts.map(x=>x.t)));const r=await f.ask(([i,to])=>H.edit(i,to),[i,want[1]],20000);console.log('   ',r.ok?'ACCEPTED '+JSON.stringify(r.changes.map(c=>c.before+' -> '+c.after)):r.kind+': '+r.reason)}catch(e){console.log('##',name,'FAILED',e.message)}}
await go('B input value','<input id="p" value="200"><b id="o"></b>',`o.textContent = '$' + p.value * 3`.replace('o.','document.getElementById("o").').replace('p.value','document.getElementById("p").value'),['$600','$603'])
await go('D html text','<h1>Our prices</h1><b id="o"></b>',`document.getElementById("o").textContent = 'x'`,['Our','Our Zebra'])
await go('C refresh interval','<b id="o"></b>',`const d = { n: 0, total: 40 }
async function load() { try { const r = await fetch('/api'); d.n = (await r.json()).n } catch (e) {} show() }
function show() { document.getElementById('o').textContent = d.total * 2 + ' items' }
show(); load(); setInterval(load, 30000)`,['80 items','90 items'])
await go('C2 interval only','<b id="o"></b>',`const total = 40
function show() { document.getElementById('o').textContent = total * 2 + ' items' }
show(); setInterval(show, 30000)`,['80 items','90 items'])
await go('C3 random mock','<b id="o"></b>',`function show() { document.getElementById('o').textContent = Math.floor(Math.random() * 100) + 5000 }
show(); setInterval(show, 30000)`,['5','5021'])
await go('E stack printed','<b id="o"></b>',`const total = 40
document.getElementById('o').textContent = total * 2 + ' items'
fetch('/api').catch(e => console.error({ message: String(e), details: e.stack }))`,['80 items','90 items'])
await go('E2 error printed','<b id="o"></b>',`const total = 40
document.getElementById('o').textContent = total * 2 + ' items'
fetch('/api').catch(e => console.error('failed', e))`,['80 items','90 items'])
await go('A defaultView','<b id="o"></b>',`const w = document.defaultView, path = w.location.pathname, price = 20
setTimeout(() => { document.getElementById('o').textContent = '$' + price * 3 }, 0)`,['$60','$66'])
await go('F shortened','<b id="o"></b>',`const t = 'Lovable Pro in Pakistan'
document.getElementById('o').textContent = t.length > 14 ? t.slice(0, 14) + '…' : t`,['Lovable','Zebra Pro in …'])
process.exit()
