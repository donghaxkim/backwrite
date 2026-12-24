// Builds dist/backwrite-project.js: whole projects with several files, TypeScript and libraries. Reports sizes.
import { build } from 'esbuild'
import { gzipSync } from 'zlib'
const o = { bundle: true, legalComments: 'none', alias: { acorn: './node_modules/acorn/dist/acorn.mjs' } } // the plugins would otherwise bring a second copy of acorn
await build({ ...o, entryPoints: ['src/project.js'], format: 'esm', outfile: 'dist/backwrite-project.js' })
const size = async f => { const t = (await build({ ...o, entryPoints: [f], format: 'esm', minify: true, write: false })).outputFiles[0].contents; return `${t.length} bytes minified, ${gzipSync(t).length} gzipped` }
console.log('core   ', await size('src/index.js')); console.log('project', await size('src/project.js'), '(core included)')
