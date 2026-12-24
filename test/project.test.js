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

// ---- edits land in the file where the number or text stands ----
const shop = {
  'main.ts': `import { items, type Item } from './data'\nimport { money } from './format'\nimport cfg, { title } from './cfg.json'\nenum Size { Small = 5, Large }\nconst total: number = items.reduce((s: number, i: Item) => s + i.price * i.qty, 0)\nconsole.log(title + ': ' + money(total))\nconsole.log(cfg.tax * 2)\nconsole.log(Size.Small, Size.Large)\nexport const half = total / 2\n`,
  'data.js': `// prices\nexport const items = [\n  { price: 10, qty: 2 },\n  { price: 7, qty: 3 },\n]\n`,
  'format.ts': `const sign: string = '$'\nexport function money(n: number): string { return sign + (n as number).toFixed(2) }\n`,
  'cfg.json': `{\n  "title": "Shop",\n  "tax": 21\n}\n`,
}
/** Edit, check that only `file` changed and that Node agrees, and give the result. */
async function edited(files, key, value, file, more) {
  const p = await project({ files, ...more }); assert.equal(p.error, null); assert.equal(p.mismatch(), null)
  const r = p.edit(key, value); assert.ok(r.ok, r.reason)
  assert.deepEqual(Object.keys(r.files), [file]); assert.equal(r.change.file, file)
  assert.equal(r.files[file].split('\n')[r.change.line - 1].includes(r.change.after), true)
  assert.equal(r.files[file].slice(r.change.start, r.change.end), r.change.after)
  for (const f in files) if (f !== file) assert.equal(r.program.files[f], files[f])
  p.dispose(); r.program.dispose(); return r
}
test('a price in another file', async () => { const r = await edited(shop, 0, 'Shop: $51.00', 'data.js'); assert.equal(r.files['data.js'], shop['data.js'].replace('10', '15')); assert.equal(r.change.line, 3) })
test('a sign in a TypeScript file: only the sign changes', async () => { const r = await edited(shop, 0, 'Shop: €41.00', 'format.ts'); assert.equal(r.files['format.ts'], shop['format.ts'].replace("'$'", "'€'")) })
test('text and numbers in a JSON file, which stays JSON', async () => {
  assert.equal((await edited(shop, 0, 'Say "hi"\t: $41.00', 'cfg.json')).files['cfg.json'], shop['cfg.json'].replace('"Shop"', JSON.stringify('Say "hi"\t')))
  assert.equal((await edited(shop, 1, -50, 'cfg.json')).files['cfg.json'], shop['cfg.json'].replace('21', '-25'))
})
test('an enum member; the one after it has no number of its own', async () => {
  assert.equal((await edited(shop, 2, 9, 'main.ts')).files['main.ts'], shop['main.ts'].replace('Small = 5', 'Small = 9'))
  const p = await project({ files: shop }), r = p.edit(3, 9); assert.equal(r.ok, false); assert.deepEqual(r.files, {}); p.dispose()
})
test('what the first file exports can be edited too', async () => { const p = await project({ files: shop }); assert.equal(p.exports.half, 20.5); const r = p.edit('return.half', 25); assert.ok(r.ok, r.reason); assert.equal(r.program.exports.half, 25); r.program.dispose() })
test('edits go on from the result, in several files', async () => {
  let p = await project({ files: shop })
  for (const [k, v] of [[0, 'Shop: $51.00'], [0, 'Store: $51.00'], [1, 60]]) { const r = p.edit(k, v); assert.ok(r.ok, r.reason); p = r.program }
  assert.deepEqual(p.logs, ['Store: $51.00', '60', '5', '6']); assert.deepEqual(p.files, { ...shop, 'data.js': shop['data.js'].replace('10', '15'), 'cfg.json': shop['cfg.json'].replace('Shop', 'Store').replace('21', '30') }); p.dispose()
})
test('the reasons name the file', async () => {
  const p = await project({ files: { 'main.js': "import { list } from './list.js'\nimport { n } from './list.js'\nconsole.log(list.length)\nconsole.log(n > 3)", 'list.js': '\n\nexport const list = [1, 2]\nexport const n = 5' } })
  const r = p.edit(0, 3); assert.match(r.reason, /a count of `list` \(line 3 of main\.js\)/); assert.equal(r.where.file, 'main.js'); assert.equal(r.where.line, 3); p.dispose()
})
test('a file can be locked', async () => {
  const p = await project({ files: shop, locked: l => l.file === 'cfg.json' }), r = p.edit(0, 'Store: $41.00'); assert.equal(r.ok, false); assert.equal(r.kind, 'locked'); assert.match(r.reason, /line 2 of cfg\.json/); p.dispose()
})
test('rows of a list in another file can be removed and duplicated', async () => {
  const files = { 'main.js': "import { rows } from './rows.json.js'\nfor (const r of rows) console.log(r.name)", 'rows.json.js': 'export const rows = [\n  { name: "a" },\n  { name: "b" },\n  { name: "c" },\n]\n' }
  const p = await project({ files }), r = p.remove(1); assert.ok(r.ok, r.reason); assert.equal(r.files['rows.json.js'], files['rows.json.js'].replace('  { name: "b" },\n', '')); assert.deepEqual(r.program.logs, ['a', 'c'])
  const d = r.program.duplicate(0); assert.ok(d.ok, d.reason); assert.deepEqual(d.program.logs, ['a', 'a', 'c']); d.program.dispose()
})
test('a value typed so that it looks like the start of a file changes nothing else', async () => { const r = await edited({ 'main.js': 'console.log("a")', 'b.js': '1' }, 0, '//@ b.js\n// file', 'main.js'); assert.equal(r.program.files['b.js'], '1') })

// ---- JSX ----
test('texts and attributes in JSX are changed the way JSX writes them', async () => {
  const files = { 'main.tsx': "import { h, show } from './h'\nconst n: number = 4\nconst Card = ({ title, children }: { title: string; children?: any }) => <section title={title}>{children}</section>\nconsole.log(show(<Card title=\"Tea &amp; cake\">\n  Costs {n * 2} euros,\n  <b>really</b>\n</Card>))", 'h.js': 'export const h = (type, props, ...kids) => typeof type === "function" ? type({ ...props, children: kids }) : { type, props, kids }\nexport const show = x => Array.isArray(x) ? x.map(show).join("") : typeof x === "object" ? `<${x.type}${x.props?.title ? ` title="${x.props.title}"` : ""}>${x.kids.map(show).join("")}</${x.type}>` : String(x)' }
  const shown = '<section title="Tea & cake">Costs 8 euros,<b>really</b></section>'
  const p = await project({ files, jsx: { factory: 'h' } }); assert.deepEqual(p.logs, [shown]); assert.equal(p.mismatch(), null)
  const to = async (a, b, was, now) => { const r = p.edit(0, shown.replace(a, b)); assert.ok(r.ok, r.reason); assert.equal(r.files['main.tsx'], files['main.tsx'].replace(was, now)); assert.deepEqual(r.program.logs, [shown.replace(a, b)]); r.program.dispose() }
  await to('really', 'a {b} < c', 'really', 'a &#123;b&#125; &lt; c'); await to('Tea & cake', 'Milk & "x"', 'Tea &amp; cake', 'Milk & &quot;x&quot;'); await to('8', '10', 'n: number = 4', 'n: number = 5')
  p.dispose()
})

// ---- libraries ----
const lib = { 'package.json': '{"name":"calc","exports":{".":{"import":"./es/index.js","require":"./no.cjs"},"./more/*":"./es/*.js"},"sideEffects":false}', 'es/index.js': 'export * from "./sum.js"\nexport { scale } from "./scale.js"\nexport * from "./broken.js"', 'es/sum.js': 'export function sum(list, f = x => x) { let s = 0; for (let i = 0; i < list.length; ++i) s += +f(list[i]); return s }', 'es/scale.js': 'const HALF = 2 * 0.25\nexport const scale = n => n * HALF + 100 * 0\nexport const fixed = () => HALF * 14', 'es/broken.js': 'throw new Error("not needed, so never run")' }
test('trails go through a library, and a library is never changed', async () => {
  const files = { 'main.js': "import { sum, scale } from 'calc'\nimport { fixed } from 'calc/more/scale'\nconst xs = [1, 2, 3]\nconsole.log(sum(xs))\nconsole.log(scale(8))\nconsole.log(fixed())" }
  const p = await project({ files, libs: { calc: lib } }); assert.equal(p.error, null); assert.deepEqual(p.logs, ['6', '4', '7']); assert.equal(p.mismatch(), null)
  assert.deepEqual(p.used.filter(f => /calc/.test(f)).sort(), ['node_modules/calc/es/scale.js', 'node_modules/calc/es/sum.js'])
  assert.equal(p.edit(0, 9).files['main.js'].split('\n')[2], 'const xs = [1, 2, 6]')
  const r = (await project({ files, libs: { calc: lib } })).edit(1, 5); assert.ok(r.ok); assert.match(r.files['main.js'], /scale\(10\)/)
  const no = r.program.edit(2, 8); assert.equal(no.ok, false); assert.equal(no.kind, 'library'); assert.match(no.reason, /inside the library calc/); r.program.dispose()
})
test('no number of a library is ever a candidate, whatever is asked', async () => {
  const p = await project({ files: { 'main.js': "import { fixed, scale } from 'calc/more/scale'\nconsole.log(fixed() + 1)\nconsole.log(scale(3) + 'px')" }, libs: { calc: lib } })
  assert.ok(p.program.lits.every(l => p.program.source.slice(l.start, l.end) === l.raw))
  for (const [k, v] of [[0, 9], [0, 100], [1, '7px'], [1, '3em']]) { const r = p.edit(k, v); for (const f of Object.keys(r.files)) assert.equal(f, 'main.js'); for (const c of r.choices || []) assert.equal(c.file, 'main.js') }
  p.dispose()
})
test('a library can be given as one text, by its address, or as an object, and be left alone', async () => {
  const src = 'export const twice = n => n * 2'
  const main = from => ({ 'main.js': `import { twice } from '${from}'\nconsole.log(twice(4))` })
  for (const [from, libs] of [['twice', { twice: src }], ['https://esm.sh/twice@1', { 'https://esm.sh/twice@1': src }]]) assert.match((await edited(main(from), 0, 10, 'main.js', { libs })).files['main.js'], /twice\(5\)/)
  for (const more of [{ libs: { twice: src }, untraced: ['twice'] }, { libs: { twice: { twice: n => n * 2 } } }]) { const p = await project({ files: main('twice'), ...more }); assert.deepEqual(p.logs, ['8']); assert.equal(p.mismatch(), null); const r = p.edit(0, 10); assert.equal(r.ok, false); assert.equal(r.kind, 'outside'); if (more.untraced) assert.match(r.reason, /did not follow the library twice/); p.dispose() }
})
test('a library that keeps the machine busy runs without being followed', { timeout: 60000 }, async () => {
  const p = await project({ files: { 'main.js': "import { spin } from 'spin'\nimport { sum } from 'calc'\nconsole.log(spin(3))\nconsole.log(sum([1, 2]))" }, libs: { calc: lib, spin: 'export function spin(n) { let s = 0; for (let i = 0; i < 3e7; i++) s = (s + i * n) % 1000; return s }' } })
  assert.equal(p.error, null); assert.deepEqual(p.untraced, ['spin']); assert.ok(p.edit(1, 5).ok); p.dispose()
})

// ---- what goes wrong is said with its place ----
test('errors name the file and the line', async () => {
  const at = async (files, more) => { try { const p = await project({ files, ...more }); p.dispose(); return p.error } catch (e) { return e } }
  const is = (e, file, line, text) => { assert.ok(e, 'an error'); assert.deepEqual([e.file, e.line], [file, line]); assert.match(e.message, text) }
  is(await at({ 'main.ts': "import './b'", 'b.ts': 'let a = 1\nlet x: number = ;' }), 'b.ts', 2, /Unexpected token/)
  is(await at({ 'main.js': "\nimport { g } from './b'", 'b.js': 'export const f = 1' }), 'main.js', 2, /no export called “g”/)
  is(await at({ 'main.js': "import x from './nope'" }), 'main.js', 1, /There is no file “\.\/nope”/)
  is(await at({ 'main.js': "import x from 'left-pad'" }), 'main.js', 1, /not given the package “left-pad”/)
  is(await at({ 'main.js': "import { f } from './b'\nf()", 'b.ts': 'type A = {\n  x: 1\n}\nexport function f() {\n  return (null as any).x\n}' }), 'b.ts', 5, /reading 'x'/)
  is(await at({ 'main.ts': '\n@dec class A {}' }), 'main.ts', 2, /Decorators/)
  is(await at({ 'main.js': "import d from './d.json'", 'd.json': '{\n "a": 1,\n}' }), 'd.json', 3, /not valid JSON/)
})
test('files that wait at their top: what they show is edited with editLater', async () => {
  const p = await project({ files: { 'main.js': "import { n } from './n.js'\nconsole.log(n * 2)", 'n.js': 'export const n = await Promise.resolve(4)' } })
  await wait(10); assert.deepEqual(p.logs, ['8']); assert.equal(p.edit(0, 10).ok, false); const r = await p.editLater(0, 10); assert.ok(r.ok, r.reason); assert.deepEqual(Object.keys(r.files), ['n.js']); r.program.dispose()
})
test('style sheets, pictures and texts', async () => {
  const p = await project({ files: { 'main.js': "import './a.css'\nimport s from './b.module.css'\nimport pic from './p.svg'\nimport raw from './t.txt?raw'\nconsole.log(s.big, pic, raw)", 'a.css': 'b{}', 'b.module.css': '.big { color: red }', 'p.svg': '<svg/>', 't.txt': 'hello' } })
  assert.deepEqual(p.logs, ['big', 'p.svg', 'hello']); p.dispose()
})
test('paths of tsconfig.json, with comments in it', async () => {
  assert.deepEqual(await logs({ 'src/main.ts': "import { a } from '@/lib/a'\nconsole.log(a)", 'src/lib/a.ts': 'export const a = 3', 'tsconfig.json': '{ // c\n "compilerOptions": { "baseUrl": ".", "paths": { "@/*": ["./src/*"] }, } }' }), ['3'])
})

// ---- from a folder ----
test('the command reads a folder, and writes only when asked', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bw-')), put = (p, t) => { fs.mkdirSync(path.dirname(path.join(dir, p)), { recursive: true }); fs.writeFileSync(path.join(dir, p), t) }
  const go = (...a) => spawnSync(process.execPath, [new URL('../bin/backwrite-project.js', import.meta.url).pathname, dir, ...a], { encoding: 'utf8' })
  try {
    put('src/main.ts', "import { sum } from 'calc'\nimport { xs } from './xs'\nconsole.log(sum(xs) as number)"); put('src/xs.ts', 'export const xs: number[] = [1, 2]'); for (const f in lib) put('node_modules/calc/' + f, lib[f])
    assert.match(go().stdout, /^0\t3\n/)
    const r = go('--edit', '0=7'); assert.match(r.stdout, /src\/xs\.ts:1 {2}xs\[\d\]: \d -> \d/, r.stderr); assert.equal(fs.readFileSync(path.join(dir, 'src/xs.ts'), 'utf8'), 'export const xs: number[] = [1, 2]')
    go('--edit', '0=7', '--write', '--pack', path.join(dir, 'pack.json')); assert.match(go().stdout, /^0\t7\n/)
    const pack = JSON.parse(fs.readFileSync(path.join(dir, 'pack.json'), 'utf8')); fs.rmSync(path.join(dir, 'node_modules'), { recursive: true }); const p = await project(pack); assert.deepEqual(p.logs, ['3']); p.dispose()
  } finally { fs.rmSync(dir, { recursive: true }) }
})
