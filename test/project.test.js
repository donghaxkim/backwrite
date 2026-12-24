import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { format } from 'node:util'
import { spawnSync } from 'node:child_process'
import { project } from '../src/project.js'
import { modules, typed } from './modules.js'

const wait = ms => new Promise(r => setTimeout(r, ms))
/** What Node prints for these files. */
function real(files, entry, ...flags) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bw-'))
  try {
    for (const [p, t] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, p)), { recursive: true }); fs.writeFileSync(path.join(dir, p), t) }
    const r = spawnSync(process.execPath, ['--no-warnings', ...flags, path.join(dir, entry)], { encoding: 'utf8' })
    return { out: r.stdout.trimEnd(), failed: r.status !== 0, err: r.stderr }
  } finally { fs.rmSync(dir, { recursive: true }) }
}
for (const [set, list, flags] of [['modules', modules, []], ['TypeScript', typed, ['--experimental-transform-types']]]) for (const [name, files] of Object.entries(list)) test(`${set}: ${name} runs as in Node`, async () => {
  const entry = Object.keys(files)[0], want = real(files, entry, ...flags), out = []
  const p = await project({ files, entry, console: { log: (...a) => out.push(format(...a)) } })
  await wait(20)
  try {
    assert.equal(!!p.error, want.failed, String(p.error || want.err))
    if (p.error) assert.ok(want.err.includes(p.error.message), want.err)
    assert.equal(out.join('\n'), want.out)
    if (!p.late) assert.equal(p.mismatch(), null)
  } finally { p.dispose() }
})

const logs = async (files, more) => { const p = await project({ files, ...more }); try { if (p.error) throw p.error; assert.equal(p.mismatch(), null); return p.logs } finally { p.dispose() } }
test('an import of nothing but types is dropped, as TypeScript itself does', async () => {
  assert.deepEqual(await logs({
    'main.ts': `import { type T, Shape } from './types'\nimport type { Q } from './nowhere'\nconst s: Shape = { k: 1 } as Shape\nlet x = s as any\n;[1, 2].forEach((n: number): void => { x = n })\nconsole.log(x, <number>x)\nfunction over(a: string): string\nfunction over(a: number): number\nfunction over(a: any) { return a }\nconsole.log(over(1), over('s'))\nexport type { Q }\nexport { s, Shape }`,
    'types.ts': `console.log('types runs')\nexport interface Shape { k: number }\nexport type T = 1` }), ['2', '2', '1', 's'])
})
