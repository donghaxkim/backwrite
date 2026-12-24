// node test/xray/exam.mjs tune|locked [-v]: what X-ray says about the exam, next to two simple ways of finding out.
//   grep    a number is typed in when it can be found in the source as it is shown (or without its commas)
//   rerun   a number is typed in when it stays the same while each number in the data (lists and records) is changed in turn
import fs from 'fs'
import { parse } from 'acorn'
import { all, numbersIn } from './set.mjs'
import { open } from './tools.mjs'
const [, , half = 'tune', v] = process.argv, KIND = { t: 'typed', c: 'calculated', m: 'mixed', n: 'counted', r: 'random', d: 'date', o: 'outside', u: 'unknown' }
const grep = (shown, text) => [shown, shown.replace(/,/g, ''), String(Number(shown.replace(/,/g, '')))].some(s => new RegExp(`(?<![\\d.,])${s.replace(/\./g, '\\.')}(?![\\d]|[.,]\\d)`).test(text))
/** The source with one number of its data changed, for each of them. */
function others(js) {
  const out = []; (function walk(n, data) { if (n.type === 'Literal' && typeof n.value === 'number' && data) { const x = Number.isInteger(n.value) ? Math.max(n.value + 1, Math.round(n.value * 1.3)) : n.value * 1.3; out.push(js.slice(0, n.start) + x + js.slice(n.end)) } for (const k in n) { const c = n[k]; for (const x of Array.isArray(c) ? c : [c]) if (x && typeof x.type === 'string') walk(x, /^(Array|Object)Expression$/.test(n.type) || n.type === 'Property' && data || n.type === 'UnaryExpression' && data) } })(parse(js, { ecmaVersion: 'latest' }), false); return out
}
const { b, frame } = await open(), f = await frame(), rows = []
for (const x of all.filter(x => half === 'all' || x.half === half)) {
  const r = await f.evaluate(([h, j]) => X.ray(h, j), [x.html, x.js]), base = await f.evaluate(([h, j]) => X.plain(h, j), [x.html, x.js]), nums = base.out.flatMap(l => numbersIn(l).map(n => n.text))
  const moved = nums.map(() => false); for (const js of others(x.js)) { const q = await f.evaluate(([h, j]) => X.plain(h, j), [x.html, js]); if (q.error) continue; const now = q.out.flatMap(l => numbersIn(l).map(n => n.text)); nums.forEach((n, i) => { if (now[i] !== n) moved[i] = true }) }
  if (v) console.log(`\n${x.id} ${r.bad || ''} ${JSON.stringify(r.tried)} ${r.ms} ms`)
  if (r.numbers.map(n => n.shows).join() !== nums.join()) console.log('   NOT THE SAME NUMBERS', x.id, r.numbers.map(n => n.shows).join(), 'and', nums.join())
  nums.forEach((shows, i) => { const c = x.sees[i], n = r.numbers[i] || { kind: 'none', notes: [], says: '' }; const row = { id: x.id, honest: x.honest, shows, want: KIND[c.toLowerCase()], fake: c !== '.' && c !== c.toLowerCase(), judged: c !== '.', got: n.kind, notes: n.notes.map(n => n.kind), grep: grep(shows, x.js + (x.html || '')), rerun: !moved[i] }; rows.push(row)
    if (v) console.log(' ', (row.judged && row.want !== row.got ? 'x ' : '  ') + (row.fake && !row.notes.length ? 'missed ' : !row.fake && row.notes.length ? 'FALSE ALARM ' : '') + shows, c, n.kind, '|', n.says, n.notes.map(n => `** ${n.kind}: ${n.says}`).join(' ')) })
}
await b.close()
const J = rows.filter(r => r.judged), pr = (list, says, is) => { const tp = list.filter(r => says(r) && is(r)).length, fp = list.filter(r => says(r) && !is(r)).length, fn = list.filter(r => !says(r) && is(r)).length; return { precision: tp + fp ? (tp / (tp + fp)).toFixed(2) : '-', recall: (tp / (tp + fn)).toFixed(2), right: tp, wrong: fp, missed: fn } }
const honest = says => { const p = [...new Set(rows.filter(r => r.honest).map(r => r.id))]; return `${p.filter(id => rows.some(r => r.id === id && says(r))).length} of ${p.length}` }
console.log(`\n${half}: ${new Set(rows.map(r => r.id)).size} programs, ${J.length} numbers, ${J.filter(r => r.fake).length} seeded fakes`)
console.log(`Kind named rightly: ${J.filter(r => r.want === r.got).length} of ${J.length}`)
console.log('\nIs it typed in?'); console.table({ xray: pr(J, r => r.got === 'typed', r => r.want === 'typed'), grep: pr(J, r => r.grep, r => r.want === 'typed'), rerun: pr(J, r => r.rerun, r => r.want === 'typed') })
console.log('Is it one of the seeded fakes?'); console.table({ xray: { ...pr(J, r => r.notes.length > 0, r => r.fake), 'honest programs with an alarm': honest(r => r.notes.length > 0) }, grep: { ...pr(J, r => r.grep, r => r.fake), 'honest programs with an alarm': honest(r => r.grep) }, rerun: { ...pr(J, r => r.rerun, r => r.fake), 'honest programs with an alarm': honest(r => r.rerun) } })
