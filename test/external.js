// Same-behaviour check on code we did not write. Usage: node test/external.js <30s dir> <test262 dir>
import fs from 'fs'; import path from 'path'
import { run } from '../src/index.js'
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)])
const [,,S,T]=process.argv
const log=console.log
if(S&&S!=='-'){ let ok=0,skip=0,bad=[],edits=0,edOk=0,edRef=0
 for(const f of walk(S).filter(f=>/\/js\//.test(f)&&f.endsWith('.md'))){
  const blocks=[...fs.readFileSync(f,'utf8').matchAll(/```js\s*\n([\s\S]*?)```/g)].map(m=>m[1]); if(!blocks.length)continue
  // Print the value of example lines such as `sum(1, 2); // 3`
  const src=blocks.join('\n').replace(/^([a-zA-Z_$][\w$.]*\(.*\));?\s*\/\/.*$/gm,'console.log($1);')
  let plainOK=true; try{ new Function('console','setTimeout','setInterval','requestAnimationFrame',src)({log(){},error(){},warn(){},table(){},info(){},time(){},timeEnd(){},group(){},groupEnd(){},dir(){}},()=>0,()=>0,()=>0)}catch{plainOK=false}
  if(!plainOK){skip++;continue}
  try{ const p=run(src,{globals:{setTimeout:()=>0,setInterval:()=>0,requestAnimationFrame:()=>0}}); const m=p.mismatch(); if(m){bad.push([f,m]);continue} ok++
   for(const o of p.logged.slice(0,6)){ if(!o.node||typeof o.value!=='number'||!Number.isFinite(o.value))continue; if(/random|Date|crypto|performance/.test(src))continue; edits++; const r=p.edit(o.key,o.value+3); if(r.ok){ let got=[]; new Function('console','setTimeout','setInterval','requestAnimationFrame',r.source)({log:(...a)=>got.push(...a),error(...a){got.push(...a)},warn(...a){got.push(...a)},info(...a){got.push(...a)},table(){},time(){},timeEnd(){},group(){},groupEnd(){},dir(){}},()=>0,()=>0,()=>0); const i=p.logged.indexOf(o); Math.abs(got[i]-(o.value+3))<1e-6?edOk++:bad.push([f,'EDIT WRONG '+o.value+' '+got[i]]) } else edRef++ }
  }catch(e){bad.push([f,'threw '+e.message])} }
 log(`30s: same ${ok}, different ${bad.length}, skipped (not runnable alone) ${skip}; edits ${edits}: right ${edOk}, refused ${edRef}`); bad.slice(0,30).forEach(b=>log('  ',path.basename(b[0]),b[1])) }
if(T){ const vm=await import('vm'), {build}=await import('esbuild')
 const b=await build({entryPoints:['src/index.js'],bundle:true,format:'iife',globalName:'Tup',write:false}); const engine=new vm.Script(b.outputFiles[0].text)
 const h=['assert.js','sta.js','compareArray.js','propertyHelper.js'].map(f=>fs.readFileSync(T+'/harness/'+f,'utf8')).join('\n')
 let ok=0,skip=0; const bad=[]; const files=walk(T+'/test/language').filter(f=>f.endsWith('.js')&&!f.includes('_FIXTURE'))
 const step=+process.env.STEP||1, onlyEval=!!process.env.EVAL
 // EVAL=1 runs the tests that use eval, which are left out otherwise.
 for(let i=+process.env.OFF||0;i<files.length;i+=step){const f=files[i]; const t=fs.readFileSync(f,'utf8')
  if(/\beval\b/.test(t)!==onlyEval||/^\s*(negative:|flags:.*(module|raw|async|onlyStrict|CanBlock))/m.test(t)||!onlyEval&&/^\s*flags:.*noStrict/m.test(t)||/\bwith\s*\(|import\(|\$262|fnGlobalObject|includes:.*(wellKnown|native|test262|async|tcoHelper|nans|deepEqual)|features:.*(import|decorators|explicit-resource|source-phase|tail-call)/.test(t)){skip++;continue}
  const src=h+'\n'+t, c=()=>vm.createContext({console:{log(){},error(){},warn(){}}})
  try{const x=c(); x.src=src; vm.runInContext('new Function(src)()',x,{timeout:2000})}catch{skip++;continue}
  try{const x=c(); x.src=src; engine.runInContext(x); const r=vm.runInContext('(()=>{const p=Tup.run(src,{maxLoops:1e6});return p.error?String(p.error.message||p.error):""})()',x,{timeout:4000}); r?bad.push([f,r.slice(0,130)]):ok++}catch(e){bad.push([f,'COMPILE '+String(e.message).slice(0,130)])} }
 log(`test262: pass ${ok}, fail ${bad.length}, skipped ${skip}`); const g={}; bad.forEach(b=>{const k=path.dirname(b[0]).replace(/.*language\//,'');(g[k]??=[]).push(b)})
 Object.entries(g).sort((a,b)=>b[1].length-a[1].length).slice(0,+process.env.SHOW||40).forEach(([k,v])=>log('  ',v.length,k,'|',path.basename(v[0][0]),'|',v[0][1].replace(/\n/g,' '))) }
process.exit(0)
