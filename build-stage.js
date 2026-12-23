// Builds the sandboxed output frame on its own, for pages that bring their own editor.
import { build } from 'esbuild'
await build({ entryPoints: ['playground/stage.js'], bundle: true, format: 'iife', minify: true, legalComments: 'none', charset: 'utf8', outfile: process.argv[2] || 'dist/stage.js' })
