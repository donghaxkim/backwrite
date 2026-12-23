import { corpus } from './corpus.js'
import { run } from '../src/index.js'
export function gate(){ const rows=[]
for (const c of corpus) for (const [o,v,want] of c.edits){
  let r,bad=[]
  try{ const p=run(c.src); if(p.error) throw p.error; const m=p.mismatch(); if(m) throw Error('mismatch on load: '+m)
    r=p.edit(o,v)
    if(want.refuse===true? r.ok : !r.ok) bad.push(want.refuse?'should refuse':'refused: '+r.reason)
    if(r.ok){ for(const h of want.has||[]) if(!r.source.includes(h)) bad.push('missing '+h)
      for(const h of want.notHas||[]) if(r.source.includes(h)) bad.push('has '+h)
      if(want.oneOf&&!want.oneOf.some(h=>r.source.includes(h))) bad.push('none of '+want.oneOf)
      if(want.same===true&&r.source!==c.src) bad.push('should not change') }
  }catch(e){bad.push('threw '+(e.stack||e).split('\n').slice(0,3).join(' '))}
  rows.push({name:c.name,o,v,pass:!bad.length,bad,change:r?.change&&`${r.change.label}: ${r.change.before} → ${r.change.after}`,reason:r?.reason})
} return rows}
if (process.argv[1].endsWith('gate.js')){ const rows=gate(); for(const r of rows) console.log(r.pass?'ok  ':'FAIL',r.name,'|',r.o,JSON.stringify(r.v),'|',r.change||r.reason||'(no change)',r.bad.join('; ')); console.log(rows.filter(r=>r.pass).length+'/'+rows.length) }
