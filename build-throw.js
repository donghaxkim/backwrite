// The demo "Throw": one self-contained page, dist/throw.html.
import { build } from 'esbuild'
import fs from 'fs'
const b64 = f => fs.readFileSync(f).toString('base64')
const face = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${b64(f)}) format("woff2")}`
const fonts = face('Familjen Grotesk Variable', '400 700', 'node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2') + face('Commit Mono', 400, 'node_modules/@fontsource/commit-mono/files/commit-mono-latin-400-normal.woff2') + face('Commit Mono', 700, 'node_modules/@fontsource/commit-mono/files/commit-mono-latin-700-normal.woff2')
const js = async f => (await build({ entryPoints: [f], bundle: true, format: 'iife', minify: true, write: false, legalComments: 'none', charset: 'utf8' })).outputFiles[0].text
const lit = x => JSON.stringify(x).replace(/<\//g, '<\\/').replace(/<!--/g, '<\\!--').replace(/\u2028/g, '\\u2028')
const presets = Object.fromEntries([['Throw', 'throw'], ['Orbit', 'orbit'], ['Easing', 'slide']].map(([n, f]) => [n, fs.readFileSync(`demos/throw/${f}.js`, 'utf8')]))
const fill = { '/*FONTS*/': fonts, '/*PRESETS*/': lit(presets), '/*WORKER*/': lit(await js('demos/throw/worker.js')), '/*PAGE*/': (await js('demos/throw/page.js')).replace(/<\/script/gi, '<\\/script') }
let html = fs.readFileSync('demos/throw/page.html', 'utf8')
for (const k in fill) html = html.replace(k, () => fill[k])
fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync('dist/throw.html', html)
