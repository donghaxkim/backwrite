// EXPERIMENTAL. Builds dist/react-demo.html, one self-contained page with React inside, and reports sizes.
import { build } from 'esbuild'
import fs from 'fs'
import { gzipSync } from 'zlib'
const o = { bundle: true, format: 'iife', minify: true, write: false, legalComments: 'none', charset: 'utf8', alias: { acorn: './node_modules/acorn/dist/acorn.mjs' } } // acorn-jsx would otherwise bring a second copy of acorn
const b64 = f => fs.readFileSync(f).toString('base64')
const face = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${b64(f)}) format("woff2")}`
const fonts = face('Familjen Grotesk Variable', '400 700', 'node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2') + face('Commit Mono', 400, 'node_modules/@fontsource/commit-mono/files/commit-mono-latin-400-normal.woff2')
// React's development build: it is what a dev server serves, and the one with StrictMode checks.
const page = (await build({ ...o, entryPoints: ['playground/react-page.js'], define: { 'process.env.NODE_ENV': '"development"' } })).outputFiles[0].text
const demos = Object.fromEntries([['Invoice', 'invoice'], ['Bars', 'bars'], ['SVG', 'svg']].map(([n, f]) => [n, fs.readFileSync(`demos/react/${f}.jsx`, 'utf8')]))
const fill = { '/*FONTS*/': fonts, '/*DEMOS*/': JSON.stringify(demos).replace(/<\//g, '<\\/'), '/*PAGE*/': page.replace(/<\/script/gi, '<\\/script') }
let html = fs.readFileSync('playground/react-page.html', 'utf8')
for (const k in fill) html = html.replace(k, () => fill[k])
fs.writeFileSync('dist/react-demo.html', html)
const size = async f => { const t = (await build({ ...o, entryPoints: [f] })).outputFiles[0].contents; return `${t.length} bytes minified, ${gzipSync(t).length} gzipped` }
console.log('core  ', await size('src/index.js')); console.log('react ', await size('src/react.js'), '(core included, React not)')
