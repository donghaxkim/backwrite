// AI=<folder> node test/real/ai/fetch.mjs A      Downloads a set and our own copies of Tailwind. exam.mjs checks the hashes.
import fs from 'fs'; import { execFileSync } from 'child_process'; import { DIR, readJSON } from './common.mjs'
for (const [d, ...names] of [['tools3', 'tailwindcss@3', 'tailwindcss-animate'], ['tools4', 'tailwindcss@4', 'tw-animate-css']]) if (!fs.existsSync(`${DIR}/${d}/node_modules`)) { fs.mkdirSync(`${DIR}/${d}`, { recursive: true }); fs.writeFileSync(`${DIR}/${d}/package.json`, '{"private":true}'); execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', ...names], { cwd: `${DIR}/${d}`, stdio: 'ignore' }) }
const { make, download } = await import('./make.mjs'), { open, close } = await import('./frame.mjs'); await open()
for (const r of readJSON(new URL(`list-${process.argv[2]}.json`, import.meta.url))) try { if (r.kind === 'project') download(r); await make(r); console.log(r.id, 'ok') } catch (e) { console.log(r.id, 'FAILED', String(e.message).slice(0, 200)) }
await close(); process.exit()
