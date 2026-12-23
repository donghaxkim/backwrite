import { build } from 'esbuild'
const o = { entryPoints: ['src/index.js'], bundle: true, legalComments: 'none' }
await build({ ...o, format: 'esm', outfile: 'dist/tuptuo.js' })
await build({ ...o, format: 'iife', globalName: 'tuptuo', minify: true, outfile: 'dist/tuptuo.min.js' })
