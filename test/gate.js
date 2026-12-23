import { corpus as main } from './corpus.js'
import { run } from '../src/index.js'
// Independent check: run the new source with no backwrite at all and read what it prints.
const strip=s=>String(s).replace(/(\d),(?=\d{3})/g,'$1').replace(/\d+\.?\d*/g,m=>String(+m))
export function printed(src){ const out=[]; new Function('console',src)({log:(...a)=>out.push(...a)}); return out }
export function gate(corpus=main){ const rows=[]
for (const c of corpus) for (const [o,v,want] of c.edits){
  let r,bad=[]
  try{ const p=run(c.src); if(p.error) throw p.error; const m=p.mismatch(); if(m) throw Error('mismatch on load: '+m)
    r=p.edit(o,v)
    if(want.refuse===true? r.ok : want.refuse!==null&&!r.ok) bad.push(want.refuse?'should refuse':'refused: '+r.reason)
    if(r.ok){ const got=printed(r.source)[o]; if(typeof v==='number'?Math.abs(got-v)>1e-9*Math.max(1,Math.abs(v)):strip(got)!==strip(v)) bad.push('SHOWS '+got)
      for(const h of want.has||[]) if(!r.source.includes(h)) bad.push('missing '+h)
      for(const h of want.notHas||[]) if(new RegExp(h.includes('[^')?h:h.replace(/\W/g,'\\$&')).test(r.source)) bad.push('has '+h)
      if(want.oneOf&&!want.oneOf.some(h=>r.source.includes(h))) bad.push('none of '+want.oneOf)
      if(want.same===true&&r.source!==c.src) bad.push('should not change') }
  }catch(e){bad.push('threw '+(e.stack||e).split('\n').slice(0,3).join(' '))}
  rows.push({name:c.name,o,v,pass:!bad.length,bad,change:r?.change&&`${r.change.label}: ${r.change.before} → ${r.change.after}`,reason:r?.reason})
} return rows}
if (process.argv[1].endsWith('gate.js')){ const rows=gate(process.argv[2]?(await import('./holdout.js')).corpus:main); for(const r of rows) console.log(r.pass?'ok  ':'FAIL',r.name,'|',r.o,JSON.stringify(r.v),'|',r.change||r.reason||'(no change)',r.bad.join('; ')); console.log(rows.filter(r=>r.pass).length+'/'+rows.length) }
