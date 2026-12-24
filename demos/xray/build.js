// node demos/xray/build.js: writes dist/xray.html, the X-ray demo as one page that works offline.
import fs from 'fs'
import { build } from 'esbuild'
process.chdir(new URL('../..', import.meta.url).pathname)
const here = 'demos/xray/', b64 = f => fs.readFileSync(f).toString('base64'), face = (n, w, f) => `@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${b64(f)}) format("woff2")}`
const ui = face('Familjen Grotesk Variable', '400 700', 'node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2'), mono = [400, 700].map(w => face('Commit Mono', w, `node_modules/@fontsource/commit-mono/files/commit-mono-latin-${w}-normal.woff2`)).join('')
const js = async f => (await build({ entryPoints: [f], bundle: true, format: 'iife', minify: true, write: false, legalComments: 'none', charset: 'utf8' })).outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const lit = x => JSON.stringify(x).replace(/<\//g, '<\\/').replace(/<!--/g, '<\\!--').replace(/\u2028/g, '\\u2028'), read = f => fs.readFileSync(here + f, 'utf8')
let html = read('page.html')
const fill = { '/*FONTS*/': ui + mono, '/*DEMO*/': lit({ js: read('dashboard.js').trimEnd(), html: read('dashboard.html').trimEnd() }), '/*STAGE*/': lit({ css: ui, js: await js(here + 'stage.js') }), '/*PAGE*/': await js(here + 'page.js') }
for (const k in fill) html = html.replace(k, () => fill[k])
fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync('dist/xray.html', html)
