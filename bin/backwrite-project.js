#!/usr/bin/env node
// Runs a project from a folder and edits what it prints. It runs the code it is given, so only use it on code you trust.
import fs from 'node:fs'
import path from 'node:path'
import { project } from '../src/project.js'
import { collect, fromDisk } from '../src/project/disk.js'

const HELP = `backwrite-project <folder or file> [options]

  --entry <file>         the file to start with (default: main, index, src/main, src/index)
  --edit <key>=<value>   make an output read this; the key is a number (the first thing printed is 0) or return.<export>
  --write                write the changed files (without it, the change is only shown)
  --untraced <package>   run this library without following it
  --pack <file.json>     write { files, libs, entry } for project() in a browser: only the files that are used
`
const args = process.argv.slice(2), take = name => { const out = []; for (let i; (i = args.indexOf(name)) >= 0;) out.push(args.splice(i, 2)[1]); return out }, flag = name => { const i = args.indexOf(name); if (i >= 0) args.splice(i, 1); return i >= 0 }
const [entry] = take('--entry'), edits = take('--edit'), untraced = take('--untraced'), [pack] = take('--pack'), write = flag('--write'), from = args[0]
if (!from || flag('--help')) { console.log(HELP); process.exit(from ? 0 : 1) }

const given = fromDisk(from, entry)
let p = await project({ ...given, untraced })
const show = () => { for (const [i, o] of p.logged.entries()) console.log(`${i}\t${String(o.value).slice(0, 200)}`); for (const [k, o] of p.outputs) if (o.kind === 'return') console.log(`${k}\t${String(o.value).slice(0, 200)}`) }
if (p.error) { console.error(`${p.error.file ? `${p.error.file}:${p.error.line}: ` : ''}${p.error.message}`); process.exit(1) }
if (p.untraced.length) console.error(`Not followed: ${p.untraced.join(', ')}`)
if (pack) { fs.writeFileSync(pack, JSON.stringify(collect(p, given))); console.error(`Wrote ${pack}`) }
if (!edits.length) show()
const changed = {}
for (const e of edits) {
  const at = e.indexOf('='), key = e.slice(0, at), k = /^\d+$/.test(key) ? +key : key
  const r = p.late ? await p.editLater(k, e.slice(at + 1)) : p.edit(k, e.slice(at + 1))
  if (!r.ok) { console.error(`${key}: ${r.reason}`); process.exitCode = 1; continue }
  p = r.program; Object.assign(changed, r.files)
  if (r.change) console.log(`${r.change.file}:${r.change.line}  ${r.change.label ? r.change.label + ': ' : ''}${r.change.before} -> ${r.change.after}${r.note ? `  (${r.note})` : ''}`)
}
if (write) for (const [f, t] of Object.entries(changed)) { fs.writeFileSync(path.resolve(given.dir, f), t); console.error(`Wrote ${f}`) }
