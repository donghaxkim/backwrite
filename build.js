import { build } from 'esbuild'
const o = { entryPoints: ['src/index.js'], bundle: true, legalComments: 'none' }
await build({ ...o, format: 'esm', outfile: 'dist/backwrite.js' })
await build({ ...o, format: 'iife', globalName: 'backwrite', minify: true, outfile: 'dist/backwrite.min.js' })

// The playground: one self-contained page.
import fs from 'fs'
const b64 = f => fs.readFileSync(f).toString('base64')
const face = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${b64(f)}) format("woff2")}`
const ui = face('Familjen Grotesk Variable', '400 700', 'node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2')
const mono = [400, 700].map(w => face('Commit Mono', w, `node_modules/@fontsource/commit-mono/files/commit-mono-latin-${w}-normal.woff2`)).join('')
const js = async f => (await build({ entryPoints: [f], bundle: true, format: 'iife', minify: true, write: false, legalComments: 'none', charset: 'utf8' })).outputFiles[0].text
const lit = x => JSON.stringify(x).replace(/<\//g, '<\\/').replace(/<!--/g, '<\\!--').replace(/\u2028/g, '\\u2028')
const demos = Object.fromEntries([['Invoice', 'invoice'], ['Chart', 'chart'], ['Savings', 'savings'], ['CSV', 'csv'], ['Face', 'face']].map(([n, f]) => [n, fs.readFileSync(`demos/${f}.js`, 'utf8')]))
const fill = { '/*FONTS*/': ui + mono, '/*DEMOS*/': lit(demos), '/*STAGE*/': lit({ css: ui + fs.readFileSync('playground/stage.css', 'utf8'), js: (await js('playground/stage.js')).replace(/<\/script/gi, '<\\/script') }), '/*PAGE*/': (await js('playground/page.js')).replace(/<\/script/gi, '<\\/script') }
let html = fs.readFileSync('playground/page.html', 'utf8')
for (const k in fill) html = html.replace(k, () => fill[k])
fs.writeFileSync('dist/playground.html', html)

// The X-ray demo: another page, dist/xray.html.
await import('./demos/xray/build.js')
