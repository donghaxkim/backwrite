// For Node: a project from a folder. It reads only the files that take part, and writes nothing.
import fs from 'node:fs'
import path from 'node:path'

/** A place that may not be looked at (see `node --permission`) is not there. */
const there = p => { try { return fs.existsSync(p) } catch { return false } }
const slashes = p => p.split(path.sep).join('/')
const OWN = /\.([cm]?[jt]sx?|json|css|txt|md|csv|svg|html)$/
/** The outermost folder that packages may come from: the nearest one with a lock file or a workspace, or that of the project. */
function roof(dir) { let best = dir; for (let d = dir; ; d = path.dirname(d)) { if (there(path.join(d, 'node_modules'))) best = d; if (there(path.join(d, '.git')) || d === path.dirname(d)) return best } }

/** Modules of Node itself that only work things out. The others reach outside, and have to be handed over on purpose. */
const CALM = /^(node:)?(assert|buffer|crypto|events|os|path|perf_hooks|process|punycode|querystring|string_decoder|tty|url|util)(\/.*)?$/
export const builtin = name => CALM.test(name) ? process.getBuiltinModule(name) : undefined

/**
 * Options for project(): files are read when they are asked for. `from` is a folder, or the file to start with.
 * A folder's own files are all that is not in node_modules; those of packages are libraries.
 */
export function fromDisk(from, entry) {
  let dir = path.resolve(from)
  if (fs.statSync(dir).isFile()) { entry = path.basename(dir); dir = path.dirname(dir); for (let d = dir; ; d = path.dirname(d)) { if (there(path.join(d, 'package.json'))) { entry = slashes(path.relative(d, path.join(dir, entry))); dir = d; break } if (d === path.dirname(d)) break } }
  const base = roof(dir), full = p => path.resolve(base, p), prefix = slashes(path.relative(base, dir)), seen = new Map()
  const text = p => { const f = full(p); if (path.relative(base, f).startsWith('..')) return undefined; try { return fs.statSync(f).isFile() ? fs.readFileSync(f, 'utf8') : undefined } catch { return undefined } }
  const files = {}, name = p => prefix ? prefix + '/' + p : p
  ;(function walk(d) {
    for (const e of fs.readdirSync(path.join(dir, d), { withFileTypes: true })) {
      const p = d ? d + '/' + e.name : e.name
      if (e.isDirectory()) { if (!/^(node_modules|\..*|dist|build|out|coverage)$/.test(e.name)) walk(p); continue }
      if (e.isFile() && OWN.test(e.name) && !/^(package-lock\.json|.*\.min\.js|.*\.d\.[cm]?ts)$/.test(e.name) && fs.statSync(path.join(dir, p)).size < 2e6) files[name(p)] = text(name(p))
    }
  })('')
  const read = p => { const t = text(p); if (t !== undefined) seen.set(p, t); return t }
  return { files, entry: entry && name(slashes(entry)), read, seen, host: builtin, root: slashes(base), dir: base, prefix }
}

/** The files that `p` (from project()) needs, as plain data that a browser can be given: { files, libs, entry }. */
export function collect(p, given) {
  const used = new Set(p.used), now = p.files
  return { files: Object.fromEntries(Object.entries(now).filter(([k]) => used.has(k) || /(^|\/)(package|tsconfig[^/]*)\.json$|\.html$/.test(k))), libs: Object.fromEntries([...given.seen].filter(([k]) => !(k in now))), entry: given.entry }
}
