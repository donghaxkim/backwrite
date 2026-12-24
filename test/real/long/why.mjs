// LONG=<folder> node test/real/long/why.mjs <id from list A, or a file of your own>...    What goes wrong when a console program is loaded, in the same sandbox as the exam.
import fs from 'fs'; import { DIR, readJSON, work } from './common.mjs'
const locked = readJSON(new URL('list-B.json', import.meta.url)).map(r => r.id)
for (const a of process.argv.slice(2)) { if (locked.some(b => a.includes(b))) { console.log('set B is locked'); continue } const r = await work(fs.existsSync(a) ? a : `${DIR}/programs/${a}/program.js`, 'why', 30000); console.log(a, JSON.stringify(r.said[0] ?? r, null, 1)) }
process.exit()
