// The sandboxed page that everything of other people runs in: its own origin (CSP "sandbox allow-scripts"), no network, nothing loaded from anywhere.
import { chromium } from 'playwright-core'; import { build } from 'esbuild'; import { wait } from './common.mjs'
const root = new URL('../../../', import.meta.url).pathname
const engine = (await build({ stdin: { contents: `export { live } from './src/index.js'; export { live as liveProject } from './src/project.js'`, resolveDir: root }, bundle: true, format: 'iife', globalName: 'backwrite', write: false, alias: { acorn: root + 'node_modules/acorn/dist/acorn.mjs' } })).outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
export const NOW = 1767225600000

function harness(NOW) {
  const H = window.H = { edits: [], errs: [] }
  addEventListener('error', e => { if (!/ResizeObserver/.test(e.message)) H.errs.push(String(e.message)) }); addEventListener('unhandledrejection', e => e.preventDefault())
  // Storage and cookies are not allowed in a sandbox. A page of its own would have them, empty.
  for (const k of ['localStorage', 'sessionStorage']) { const m = new Map(); Object.defineProperty(window, k, { configurable: true, value: { getItem: k => m.has(String(k)) ? m.get(String(k)) : null, setItem: (k, v) => { m.set(String(k), String(v)) }, removeItem: k => { m.delete(String(k)) }, clear: () => m.clear(), key: i => [...m.keys()][i] ?? null, get length() { return m.size } } }) }
  let jar = ''; Object.defineProperty(document, 'cookie', { configurable: true, get: () => jar, set: v => { jar = String(v).split(';')[0] } })
  const ok = el => el && el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
  H.texts = () => { const w = document.createTreeWalker(document.body, 4), out = []; let n; while ((n = w.nextNode())) { const e = n.parentElement; if (!n.data.trim() || !ok(e) || e.closest('option,script,style,textarea,title,desc,noscript,[data-backwrite]')) continue; const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(); if (r.width > 1 && r.height > 1) out.push(n) } return out }
  /** The first screen: what a person sees without scrolling. */
  H.first = n => { const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(); return r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth }
  H.put = a => { for (const [k, v] of a.html || []) document.documentElement.setAttribute(k, v); for (const [k, v] of a.attrs || []) if (!/^on/i.test(k)) document.body.setAttribute(k, v); document.body.innerHTML = a.body; const w = document.createTreeWalker(document.body, 4), s = new Map(); let n; while ((n = w.nextNode())) s.set(n, n.data); H.inHtml = x => s.get(x) === x.data }
  /** Without Backwrite. The clock stands still and chance is seeded, exactly as they are when Backwrite runs a program. */
  H.plain = (a, src) => {
    H.put(a); let seed = 0x2f6e2b1; const D = Date
    Math.random = () => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296 }
    window.Date = new Proxy(D, { construct: (T, a, C) => Reflect.construct(T, a.length ? a : [NOW], C), apply: () => new D(NOW).toString(), get: (T, k) => k === 'now' ? () => NOW : Reflect.get(T, k) })
    try { new Function(src)(); document.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true })); window.dispatchEvent(new Event('load')) } catch (e) { return { error: String(e && e.message || e) } }
    return {}
  }
  H.live = async a => {
    H.put(a); const o = { console: { log() {} }, onEdit: r => H.edits.push(r) }
    try { H.app = a.pack ? await backwrite.liveProject({ ...a.pack, page: false }, { ...o, root: document.body })   : backwrite.live(a.files ?? a.src, o); const p = H.app.program; return { error: p.error && String(p.error.message || p.error), bad: p.error ? null : p.mismatch(), untraced: p.untraced } } catch (e) { return { error: 'threw: ' + String(e && e.message || e) } }
  }
  H.look = () => H.texts().map(n => ({ t: n.data, first: H.first(n), html: H.inHtml(n) }))
  /** The output that a text on the page belongs to. */
  H.own = n => { const P = H.app.program, all = [...P.outputs.values(), ...(P.program ?? P).blind.values()].filter(o => o.kind === 'text'); return all.find(o => o.el === n) || all.find(o => o.el === n.parentElement && (n.parentElement.childNodes.length === 1 || String(o.value).trim() === n.data.trim())) }
  /** What a text is made of, read off its trail. */
  H.trail = () => {
    const P = H.app.program.program ?? H.app.program, src = P.source, trees = l => l.map(x => x && typeof x === 'object' ? x : null)
    const under = n => trees(n.args || n.parts || (n.t === 'k' ? [] : [n.num, n.str, n.src, n.pad])).filter(Boolean)
    const flat = n => n.t === 'cat' ? n.parts.flatMap(flat) : n.v === '' ? [] : [n]
    return H.texts().map(n => {
      const o = H.own(n); if (!o) return { how: H.inHtml(n) ? 'html' : 'none' }
      if (o.blind || !o.node) return { how: 'blind', key: o.key }
      if (o.html) return { how: 'html', key: o.key }
      const ps = flat(o.node).filter(p => String(p.v).trim()), seen = new Set(), st = [o.node], ops = new Set(); let lits = 0, bare = 0, inTags = true; const tag = x => { const l = P.lits[x.id]; return l && l.kind !== 'tpl' && typeof l.value === 'string' && !/^["'`]/.test(src.slice(l.start, l.end)) }; while (st.length && seen.size < 20000) { const x = st.pop(); if (seen.has(x)) continue; seen.add(x); if (x.t === 'lit') { lits++; inTags &&= tag(x) } else if (x.t === 'k') bare += String(x.v).trim() ? 1 : 0; else if (x.t !== 'cat') ops.add(x.t === 'op' ? x.op : x.t === 'fmt' ? x.plain ? '' : 'format' : x.t); st.push(...under(x)) } ops.delete('')
      let p = ps.length === 1 ? ps[0] : null; const cut = p?.t === 'sub'; if (p?.t === 'fmt' && p.plain) p = p.num; if (cut) p = p.src
      const lit = p?.t === 'lit' ? P.lits[p.id] : null
      // Text between two tags that runs over several lines is several pieces of the code.
      if (!lit && lits && inTags && !ops.size && !bare) return { how: 'jsx', key: o.key }
      if (!lit) return { how: 'made', key: o.key, parts: ps.length, lits, bare, ops: [...ops].slice(0, 12) }
      if (lit.html) return { how: 'html', key: o.key }
      const raw = src.slice(lit.start, lit.end), jsx = lit.kind !== 'tpl' && typeof lit.value === 'string' && !/^["'`]/.test(raw)
      return { how: lit.value !== undefined && /[<>]/.test(String(lit.value)) && (cut || lit.kind === 'tpl') ? 'markup' : jsx ? 'jsx' : 'literal', key: o.key, label: lit.label, role: lit.role }
    })
  }
  H.edit = async (i, to) => {
    const n = H.texts()[i], own = H.own(n); if (!own) return { ok: false, kind: H.inHtml(n) ? 'html' : 'untracked', reason: 'No output is known for this text.' }
    const t = performance.now(), lead = String(own.value).match(/^\s*/)[0], tail = String(own.value).match(/\s*$/)[0], q = H.app.edit(own.key, lead + to.trim() + tail)
    await q; for (let k = 0; k < 600 && !H.edits.some(x => x.commit); k++) await new Promise(r => setTimeout(r, 50))
    const c = H.edits.filter(x => x.commit).pop(); if (!c) return { ok: false, kind: 'silent', reason: 'no answer' }
    return JSON.parse(JSON.stringify({ ok: c.ok, kind: c.kind, reason: c.reason, where: c.where && { file: c.where.file, line: c.where.line }, source: c.files ? undefined : c.source, files: c.files, changes: c.changes, note: c.note, ms: Math.round(performance.now() - t), offers: (c.choices || []).slice(0, 6).map(q => ({ reads: q.reads, label: q.label, before: String(q.before).slice(0, 80), after: String(q.after).slice(0, 80), line: q.line, file: q.file })) }))
  }
}
const html = (css, eng) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css.replace(/<\/style/gi, '')}</style></head><body></body>${eng ? `<script>${engine}</script>` : ''}<script>(${harness})(${NOW})</script></html>`
export let b, p; let now = ''
export async function open() {
  await b?.close().catch(() => {}); b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); p = await (await b.newContext({ viewport: { width: 1280, height: 900 }, offline: true })).newPage()
  await p.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', headers: { 'Content-Security-Policy': "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:; font-src data:" }, body: now }) : r.abort())
}
export const close = () => b?.close().catch(() => {})
export const lim = (q, ms, what = 'HANG') => { let t; return Promise.race([q, new Promise((_, no) => { t = setTimeout(() => no(new Error(what)), ms) })]).finally(() => clearTimeout(t)) }
export const ask = (f, a, ms = 8000) => lim(p.evaluate(f, a), ms)
/** A new, empty page. A page that hangs is thrown away with its browser. */
export async function fresh(css, eng) { now = html(css, eng); try { await lim(p.goto('about:blank').then(() => p.goto('http://app.test/')), 15000) } catch { await open(); await p.goto('http://app.test/') } }
export async function settled(ms = 1200) { await wait(ms); await ask(() => Promise.race([Promise.allSettled(document.getAnimations().filter(a => a.effect?.getComputedTiming().endTime < 6000).map(a => a.finished)), new Promise(r => setTimeout(r, 6000))]).then(() => {}), null, 12000); await wait(150) }
export async function plain(a, src, ms = 1200) { await fresh(a.css); const r = await ask(([a, s]) => H.plain(a, s), [{ html: a.html, attrs: a.attrs, body: a.body }, src], 12000); await settled(ms); return { error: r.error || (await ask(() => H.errs))[0], texts: await ask(() => H.look()) } }
export async function traced(a, ms = 90000) { await fresh(a.css, true); const t = Date.now(), r = await ask(a => H.live(a), { html: a.html, attrs: a.attrs, body: a.body, src: a.pack || a.files ? undefined : a.src, pack: a.pack, files: a.files?.files && a.files }, ms); r.ms = Date.now() - t; await settled(); return { ...r, texts: await ask(() => H.look(), null, 20000), errs: await ask(() => H.errs) } }
/** Why a program can't take part, by its plain version alone, or null. */
export async function usable(a, src) {
  try {
    const x = await plain(a, src); if (x.error) return 'throws'; if (x.texts.filter(t => t.first).length < 5) return 'fewer than 5 texts on the first screen'
    await wait(1000); const later = await ask(() => H.look()); if (JSON.stringify(later.map(t => t.t)) !== JSON.stringify(x.texts.map(t => t.t))) return 'keeps changing by itself'
    const y = await plain(a, src, 2000); return JSON.stringify(y.texts.map(t => t.t)) === JSON.stringify(x.texts.map(t => t.t)) ? null : 'not the same twice'
  } catch (e) { await open(); return e.message === 'HANG' ? 'hangs' : 'could not be shown' }
}
