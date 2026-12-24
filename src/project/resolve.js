// Which file does `import x from "y"` mean? As Node and the usual bundlers do it, on a table of files instead of a disk.
export const dir = p => /^\w+:\/\//.test(p) ? p.replace(/[^/]*([?#].*)?$/, '') : p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : ''
export const isUrl = p => /^(https?:)?\/\//.test(p)
export function join(base, rel) {
  if (isUrl(base)) return new URL(rel, base.replace(/\/?$/, '/')).href
  const out = rel.startsWith('/') ? [] : base.split('/').filter(Boolean)
  for (const s of rel.split('/')) if (s === '..') { if (!out.length || out[out.length - 1] === '..') out.push('..'); else out.pop() } else if (s && s !== '.') out.push(s)
  return (base.startsWith('/') || rel.startsWith('/') && base === '/' ? '/' : '') + out.join('/')
}
export const inPackage = p => { const m = /^(.*\/)?node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(p); return m ? { root: (m[1] || '') + 'node_modules/' + m[2], name: m[2] } : null }

const ENDS = ['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs', '.json']
const SWAP = { '.js': ['.ts', '.tsx'], '.jsx': ['.tsx'], '.mjs': ['.mts'], '.cjs': ['.cts'] }

/** The target of an entry of `exports` or `imports` in package.json for these conditions. */
function pick(t, on, star) {
  if (typeof t === 'string') return t.replaceAll('*', star)
  if (Array.isArray(t)) { for (const x of t) { const r = pick(x, on, star); if (r) return r } return undefined }
  if (t && typeof t === 'object') for (const k in t) if (k === 'default' || on.has(k)) { const r = pick(t[k], on, star); if (r !== undefined) return r }
  return t === null ? null : undefined
}
function entry(map, key, on) {
  if (map === undefined) return undefined
  if (typeof map === 'string' || Array.isArray(map) || !Object.keys(map).some(k => /^[.#]/.test(k))) map = { '.': map }
  if (map[key] !== undefined && !key.includes('*')) return pick(map[key], on, '')
  let best = null
  for (const k of Object.keys(map)) if (k.includes('*')) { const [a, b] = k.split('*'); if (key.startsWith(a) && key.endsWith(b) && key.length >= k.length - 1 && (!best || a.length > best.a.length)) best = { a, b, t: map[k] } }
  return best ? pick(best.t, on, key.slice(best.a.length, key.length - best.b.length)) : undefined
}

/**
 * `has(path)`: is there such a file? `json(path)`: a package.json, read. `named`: things given by name or address.
 * `paths`: [[prefix, folder], ...] from tsconfig. `conditions`: which of a package's builds to use.
 */
export function resolver({ has, json, named, paths, conditions }) {
  const file = p => { if (has(p)) return p
    const e = /\.[cm]?jsx?$/.exec(p)?.[0]; if (e) for (const x of SWAP[e] || []) if (has(p.slice(0, -e.length) + x)) return p.slice(0, -e.length) + x
    for (const x of ENDS) if (has(p + x)) return p + x }
  const folder = p => { const j = json(p + '/package.json'), m = j && main(p, j); if (m) return m; for (const x of ENDS) if (has(p + '/index' + x)) return p + '/index' + x }
  const any = p => (p && file(p)) || folder(p || '.') || (p === '' ? folder('') : undefined)
  const browser = conditions.includes('browser')
  function main(root, j) { for (const f of [browser && typeof j.browser === 'string' && j.browser, j.module, j.main, 'index']) if (f) { const r = any(join(root, f)); if (r) return swapped(root, j, r) } }
  /** `"browser": { "./node.js": "./web.js" }` */
  const swapped = (root, j, p) => { if (!browser || typeof j?.browser !== 'object' || !j.browser) return p; const k = './' + p.slice(root.length + 1), t = j.browser[k] ?? j.browser[k.replace(/\.js$/, '')]; return t === false ? null : t ? any(join(root, t)) ?? p : p }
  /** How the spec was written decides which build a package gives: `import` or `require`. */
  return (spec, from, how) => {
    const on = new Set([...conditions, how === 'require' ? 'require' : 'import', 'module']), clean = spec.replace(/[?#].*$/, m => spec.startsWith('#') ? m : '')
    if (named.has(spec)) return named.get(spec)
    if (isUrl(spec)) return has(spec) ? spec : undefined
    if (/^\.{0,2}\//.test(clean) || clean === '.' || clean === '..') {
      if (isUrl(from)) { const p = new URL(clean, from).href; return has(p) ? p : undefined }
      const p = clean.startsWith('/') ? any(clean) ?? any(clean.slice(1)) ?? any('public' + clean) : any(join(dir(from), clean)), pkg = inPackage(from)
      return p && pkg ? swapped(pkg.root, json(pkg.root + '/package.json'), p) : p
    }
    const home = inPackage(from)?.root ?? null
    if (clean.startsWith('#')) { for (let d = home ?? dir(from); ; d = dir(d)) { const j = json(join(d, 'package.json')); if (j?.imports) { const t = entry(j.imports, clean, on); return t ? /^\./.test(t) ? any(join(d, t)) : find(t, from, on) : undefined } if (!d || home) return undefined } }
    if (!home) for (const [a, b] of paths) if (a.endsWith('/') ? clean.startsWith(a) : clean === a) { const p = any(join(b, clean.slice(a.length))); if (p) return p }
    return find(clean, from, on)
  }
  function find(spec, from, on) {
    const [, name, sub] = /^((?:@[^/]+\/)?[^/]+)(\/.*)?$/.exec(spec) || []; if (!name) return undefined
    const own = inPackage(from), pj = own && json(own.root + '/package.json')
    if (own && browser && pj?.browser && pj.browser[spec] === false) return null
    for (let d = dir(from); ; d = dir(d)) {
      if (!/(^|\/)node_modules$/.test(d)) {
        const root = join(d, 'node_modules/' + name), j = json(root + '/package.json')
        if (j) {
          if (j.exports !== undefined) { const t = entry(j.exports, '.' + (sub || ''), on); if (t) { const p = file(join(root, t)); if (p) return swapped(root, j, p) } if (t !== undefined || sub) return undefined }
          return sub ? (p => p && swapped(root, j, p))(any(root + sub)) : main(root, j)
        }
        if (!sub) { const p = folder(root); if (p) return p } else { const p = any(root + sub); if (p) return p }
      }
      if (!d || d === '/') return undefined
    }
  }
}
