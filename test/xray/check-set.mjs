// Runs the exam's programs with no Backwrite and prints each number next to the letter it was given. For checking the exam itself.
import { all, numbersIn } from './set.mjs'
import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await b.newPage()
let bad = 0
for (const x of all) {
  await p.setContent('<body>' + (x.html || ''))
  const lines = await p.evaluate(js => { const out = [], c = console.log; console.log = (...a) => out.push(a.join(' ')); new Function(js)(); console.log = c; const w = document.createTreeWalker(document.body, 4); let n; while ((n = w.nextNode())) if (n.data.trim()) out.push(n.data.trim()); return out }, x.js)
  const nums = lines.flatMap(l => numbersIn(l).map(n => n.text)), ok = nums.length === x.sees.length; if (!ok) bad++
  console.log((ok ? 'ok ' : 'BAD') + ' ' + x.half + ' ' + x.id + ': ' + (ok ? nums.map((n, i) => n + x.sees[i]).join(' ') : nums.length + ' numbers, ' + x.sees.length + ' letters: ' + nums.join(' ')))
}
await b.close(); console.log(all.length, 'programs,', bad, 'bad')
