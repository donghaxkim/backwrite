// Runs the 30 programs with and without Backwrite and tries the edits described in docs/testing.md.
import fs from 'fs'
import { chromium } from 'playwright-core'; import { build } from 'esbuild'
import { DIR, list } from './fetch.mjs'
/** FRESH=1: the second set of programs, run as they are. The plain page gets the start events a browser would send; Backwrite gets nothing extra. */
const FRESH = !!process.env.FRESH
const OUT = process.env.OUT || new URL(FRESH ? './results-fresh.json' : './results.json', import.meta.url).pathname
const engine = (await build({ entryPoints: [new URL('../../src/index.js', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'backwrite', write: false })).outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
/** PATCH=1 tries small fixes on an in-memory copy of the engine, to see what the first failures were hiding. src/ is not touched. */
const patch = s => { const sub = (a, b) => { if (!s.includes(a)) throw new Error('patch does not apply: ' + a); s = s.replaceAll(a, () => b) }
  sub('a.map(deep)', 'a.map((x) => deep(x))')
  sub('...ids(d), __html', '...Object.fromEntries(Object.entries(ids(d)).filter(([k]) => !new RegExp("\\\\b(?:const|let|class)\\\\s[^;]*?\\\\b" + k.replace(/\\$/g, "\\\\$") + "\\\\b").test(program ? program.source : source))), __html')
  sub('out += src.slice(at2, s) + text;', 'out += src.slice(at2, s); if (/[\\w$]$/.test(out) && /^[\\w$]/.test(text)) out += " "; out += text;'); return s }
const ENGINE = process.env.PATCH ? patch(engine) : engine
const wait = ms => new Promise(r => setTimeout(r, ms))
const within = (p, ms, what) => Promise.race([p, wait(ms).then(() => { throw new Error('HANG: ' + what) })])
export const START = { dcl: ['document.dispatchEvent(new Event("DOMContentLoaded"));'], load: ['window.dispatchEvent(new Event("load"));'], onload: ['window.onload();'] }
const helped = r => r.start ? '\n;' + (START[r.start] || [r.start.replace('body:', '') + '();'])[0] : ''

// ---- lives inside the sandboxed frame ----
function harness() {
  const H = window.H = { edits: [], errs: [] }
  addEventListener('error', e => H.errs.push(e.message))
  const shown = r => r.width > 1 && r.height > 1
  const ok = el => el && el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
  H.store = () => { const m = new Map(); Object.defineProperty(window, 'localStorage', { configurable: true, value: { getItem: k => m.has(String(k)) ? m.get(String(k)) : null, setItem: (k, v) => { m.set(String(k), String(v)) }, removeItem: k => { m.delete(String(k)) }, clear: () => m.clear(), key: i => [...m.keys()][i] ?? null, get length() { return m.size } } }) }
  H.texts = () => { const w = document.createTreeWalker(document.body, 4), out = []; let n; while ((n = w.nextNode())) { if (!n.data.trim() || !ok(n.parentElement) || n.parentElement.closest('option,script,style,textarea,title,desc')) continue; const g = document.createRange(); g.selectNodeContents(n); if (shown(g.getBoundingClientRect())) out.push(n) } return out }
  const GEO = ['width', 'height', 'left', 'top', 'right', 'bottom', 'transform']
  H.shapes = () => [...document.body.querySelectorAll('*')].filter(e => (e.namespaceURI.endsWith('svg') ? /^(rect|circle|ellipse|line|path|polygon|polyline)$/.test(e.localName) && !e.closest('defs,clipPath,mask,pattern,marker,symbol') : GEO.some(k => e.style[k])) && ok(e) && (r => r.width > 1 || r.height > 1)(e.getBoundingClientRect()))
  const attrs = e => [...e.attributes].map(a => a.name + '=' + a.value).join('|')
  H.plain = (body, src, store, fire) => {
    document.body.innerHTML = body; if (store) H.store()
    const stat = new Map(); for (const e of document.body.querySelectorAll('*')) stat.set(e, attrs(e)); const w = document.createTreeWalker(document.body, 4); let n; while ((n = w.nextNode())) stat.set(n, n.data)
    H.made = x => stat.get(x) !== (x.nodeType === 3 ? x.data : attrs(x))
    let seed = 0x2f6e2b1; const now = 1767225600000, D = Date
    Math.random = () => { seed = seed * 1664525 + 1013904223 >>> 0; return seed / 4294967296 }
    window.Date = new Proxy(D, { construct: (T, a) => a.length ? new T(...a) : new T(now), get: (T, k) => k === 'now' ? () => now : Reflect.get(T, k) })
    let error = null; try { new Function(src)(); if (fire) { document.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true })); window.dispatchEvent(new Event('load')) } } catch (e) { error = String(e && e.message || e) }
    return { error, html: document.body.innerHTML }
  }
  H.list = () => ({ html: document.body.innerHTML, texts: H.texts().map(n => ({ t: n.data, made: H.made ? H.made(n) : null })), shapes: H.shapes().map(e => { const r = e.getBoundingClientRect(); return { tag: e.localName, made: H.made ? H.made(e) : null, w: r.width, h: r.height } }) })
  H.live = (body, src, store) => {
    document.body.innerHTML = body; if (store) H.store()
    let error = null, bad = null
    try { H.app = backwrite.live(src, { console: { log() {} }, onEdit: r => H.edits.push(JSON.parse(JSON.stringify(r))) }); const p = H.app.program; error = p.error && String(p.error.message || p.error); const html = document.body.innerHTML; bad = p.error ? null : p.mismatch(); return { error, bad, html, outputs: p.outputs.size, measures: /getBoundingClientRect|getComputedStyle|(client|offset|scroll)(Width|Height|Left|Top)|innerWidth|innerHeight|getBBox|localStorage|measureText/.test(src) } } catch (e) { return { error: 'threw: ' + e.message, bad, html: document.body.innerHTML, outputs: 0 } }
  }
  H.trail = () => {
    const lit = root => { const seen = new Set(), st = [root]; while (st.length) { const n = st.pop(); if (!n || typeof n !== 'object' || seen.has(n)) continue; seen.add(n); if (n.t === 'lit') return true; st.push(...(n.args || n.parts || [n.num, n.str, n.src])) } return false }
    const outs = H.app ? [...H.app.program.outputs.values()].filter(o => o.el && o.node && o.el.isConnected && lit(o.node)) : [], T = new Set(outs.filter(o => o.kind === 'text').map(o => o.el))
    const G = new Set(outs.filter(o => o.kind !== 'text' && /^(x|y|cx|cy|r|rx|ry|x1|x2|y1|y2|width|height|left|top|right|bottom|transform|points|d)$/.test(o.name)).map(o => o.el))
    const only = n => T.has(n) || (T.has(n.parentElement) && n.parentElement.childNodes.length === 1)
    return { texts: H.texts().map(only), shapes: H.shapes().map(e => G.has(e)) }
  }
  H.textBox = i => { const n = H.texts()[i]; if (!n) return null; n.parentElement.scrollIntoView({ block: 'center', inline: 'center' }); const g = document.createRange(); g.selectNodeContents(n); const r = g.getClientRects()[0]; return { x: r.left + r.width / 2, y: r.top + r.height / 2, t: n.data, under: (e => e && (e === n.parentElement || n.parentElement.contains(e) || e.contains(n.parentElement)))(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) } }
  H.reach = i => { const q = H.textBox(i); return !!q && !!q.under }
  H.shapeBox = i => {
    const e = H.shapes()[i]; if (!e) return null; e.scrollIntoView({ block: 'center', inline: 'center' }); const r = e.getBoundingClientRect(), tall = r.height > r.width, box = { left: r.left, top: r.top, right: r.right, bottom: r.bottom, tall, tag: e.localName }
    if (r.width < 6 || r.height < 6) return { ...box, no: 'small' }
    const tries = tall ? [[.5, .15], [.5, .5]] : [[.85, .5], [.5, .5]], pts = tries.map(([a, b]) => ({ x: r.left + r.width * a, y: r.top + r.height * b }))
    if (e.getPointAtLength && e.getScreenCTM) try { const L = e.getTotalLength(), m = e.getScreenCTM(); for (const k of [.5, .3, .7]) { const p = e.getPointAtLength(L * k).matrixTransform(m); pts.push({ x: p.x, y: p.y }) } } catch {}
    const all = H.shapes(); const hit = pts.find(p => { const u = document.elementFromPoint(p.x, p.y); return u && (u === e || e.contains(u)) })
    if (hit) { let u = document.elementFromPoint(hit.x, hit.y); while (u !== e && !all.includes(u)) u = u.parentElement; if (u !== e) return { ...box, no: 'a shape on top of it', on: all.indexOf(u) } }
    return hit ? { ...box, ...hit } : { ...box, no: 'covered' }
  }
  H.rect = i => { const e = H.shapes()[i]; if (!e) return null; const r = e.getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom } }
}
const page = (css, eng) => `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:; font-src data:"><style>${css.replace(/<\/style/gi, '')}</style></head><body></body>${eng ? `<script>${ENGINE}</script>` : ''}<script>(${harness})()</script></html>`

export let b, p
export async function browser() { await b?.close().catch(() => {}); b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-features=IsolateSandboxedIframes', '--disable-site-isolation-trials'] }); p = await (await b.newContext({ viewport: { width: 1280, height: 900 }, offline: true })).newPage() }
/** A fresh sandboxed frame, the same kind the playground uses. */
export async function frame(css, eng) {
  await p.goto('about:blank'); await p.setContent('<style>body{margin:0}iframe{border:0;width:1280px;height:900px;display:block}</style><iframe sandbox="allow-scripts"></iframe>')
  await p.evaluate(h => { document.querySelector('iframe').srcdoc = h }, page(css, eng))
  for (let i = 0; i < 100; i++) { const f = p.frames()[1]; if (f && await f.evaluate(() => !!window.H).catch(() => false)) return f; await wait(30) }
  throw new Error('frame did not start')
}
const NUM = /^\s*[^\d]{0,12}?(-?\d[\d.,]*\d|\d)[^\d]{0,12}\s*$/
/** The same number 10% higher, written the same way. */
export function raise(t) {
  const m = t.match(NUM); if (!m) return null
  const s = m[1], dot = s.match(/[.,](\d+)$/), sep = /,\d{3}/.test(s) || /\d\.\d{3}([.,]|$)/.test(s) && dot?.[1].length === 3
  const dec = dot && !(dot[1].length === 3 && sep) ? dot[1].length : 0, mark = dec ? s[s.length - dec - 1] : '', group = sep ? (s.match(/[.,]/)[0]) : ''
  const v = Number(s.replace(/[^\d-]/g, '')) / 10 ** dec; let x = Math.round(v * 1.1 * 10 ** dec) / 10 ** dec; if (x === v) x = v + 10 ** -dec
  let [i, d = ''] = x.toFixed(dec).split('.'); if (group) i = i.replace(/\d{1,2},\d{2},\d{3}/.test(s) ? /\B(?=(\d{2})*\d{3}$)/g : /\B(?=(\d{3})+$)/g, group); if (/^0\d/.test(s)) i = i.padStart(s.length, '0')
  const at = t.indexOf(s); return t.slice(0, at) + i + (dec ? mark + d : '') + t.slice(at + s.length)
}
const SETTLE = 900
async function one(r) {
  const at = `${DIR}/${r.id}/`, src = fs.readFileSync(at + 'program.js', 'utf8'), body = fs.readFileSync(at + 'body.html', 'utf8'), css = fs.readFileSync(at + 'style.css', 'utf8'), full = src + helped(r), o = { id: r.id }
  // 1. pasted into the real playground
  const paste = async text => { await p.goto('about:blank'); await p.goto(new URL('../../dist/playground.html', import.meta.url).href); await wait(400); await p.click('nav >> text=Paste your own'); await p.fill('.editor textarea', text); await wait(1500)
    const q = await within(p.frames()[1].evaluate(() => ({ text: document.body.innerText.trim().slice(0, 80), els: document.body.querySelectorAll('*').length })), 20000, 'pasted'); q.said = (await p.innerText('.receipt')).slice(0, 200); return q }
  if (FRESH) { for (const [k, f] of [['pastedFile', 'page.html'], ['pastedWhole', 'whole.html']]) try { o[k] = await paste(fs.readFileSync(at + f, 'utf8')); await p.screenshot({ path: `${DIR}/${r.id}/${k}.png` }) } catch (e) { o[k] = { failed: e.message.slice(0, 200) }; await browser() } }
  else o.pasted = await paste(src)
  // 2. with its own page
  const base = async (s, store) => { let f = await frame(css); const a = await within(f.evaluate(([b, s, t, f]) => H.plain(b, s, t, f), [body, s, store, FRESH]), 15000, 'plain'); await wait(SETTLE); const A = await f.evaluate(() => H.list()); A.reach = await f.evaluate(() => H.texts().map((_, i) => H.reach(i))); f = await frame(css, true); const x = await within(f.evaluate(([b, s, t]) => H.live(b, s, t), [body, s, store]), 20000, 'traced'); await wait(SETTLE); const X = await f.evaluate(() => H.list()), t = await f.evaluate(() => H.trail()); return { a, A, x, X, t, late: await f.evaluate(() => H.errs) } }
  const s1 = FRESH ? null : await base(src, false); if (s1) o.asis = { plainError: s1.a.error, error: s1.x.error, bad: s1.x.bad, made: s1.A.texts.filter(t => t.made).length + s1.A.shapes.filter(t => t.made).length }
  // 3. helped
  const s2 = await base(full, true), { a, A, x, X, t } = s2
  const same = A.html === X.html
  o.helped = { plainError: a.error, error: x.error, bad: x.bad, measures: x.measures, outputs: x.outputs, sameAtOnce: a.html === x.html, same, late: s2.late }
  if (!same) { let i = 0; while (A.html[i] === X.html[i]) i++; o.helped.diff = [A.html.slice(Math.max(0, i - 60), i + 80), X.html.slice(Math.max(0, i - 60), i + 80)] }
  const made = (l, i) => l[i]?.made, tx = A.texts.map((_, i) => i).filter(i => made(A.texts, i) && A.reach[i]), sh = A.shapes.map((_, i) => i).filter(i => made(A.shapes, i))
  o.texts = { made: tx.length, trail: tx.filter(i => t.texts[i]).length, lost: tx.filter(i => !t.texts[i]).slice(0, 12).map(i => A.texts[i].t.trim().slice(0, 40)) }
  o.shapes = { made: sh.length, trail: sh.filter(i => t.shapes[i]).length, tags: [...new Set(sh.map(i => A.shapes[i].tag))].slice(0, 6) }
  // the edits
  const nums = tx.filter(i => raise(A.texts[i].t)).slice(0, 3), label = tx.find(i => /\p{L}{2}/u.test(A.texts[i].t) && !/\d/.test(A.texts[i].t))
  const jobs = [...nums.map(i => ({ kind: 'number', i, from: A.texts[i].t, to: raise(A.texts[i].t) })), ...(label === undefined ? [] : [{ kind: 'label', i: label, from: A.texts[label].t, to: A.texts[label].t.replace(/\S[\s\S]*\S|\S/, 'Renamed') }]), ...(sh.length ? [{ kind: 'drag' }] : [])]
  o.edits = []
  for (const j of jobs) {
    const e = { ...j, trail: j.kind !== 'drag' ? t.texts[j.i] : undefined }; o.edits.push(e)
    try {
      let f = await frame(css, true); const start = await within(f.evaluate(([b, s, t]) => H.live(b, s, t), [body, full, true]), 20000, 'traced'); await wait(SETTLE)
      if (start.error) { e.result = 'trace failed'; e.said = start.error; continue }
      if (start.bad) { e.result = 'edits off'; e.said = start.bad; if (j.kind === 'drag') { delete e.i } continue }
      let before, scroll
      if (j.kind === 'drag') {
        await wait(1600)
        for (const i of sh) { let k = i, q = await f.evaluate(i => H.shapeBox(i), k); for (let n = 0; n < 6 && q?.on !== undefined; n++) { k = q.on; q = await f.evaluate(i => H.shapeBox(i), k) } if (q && !q.no) { before = q; e.i = k; break } }
        if (!before) { o.edits.pop(); o.noShape = true; continue }
        scroll = await f.evaluate(() => [...document.querySelectorAll('*')].map((e, i) => [i, e.scrollLeft, e.scrollTop]).filter(a => a[1] || a[2])); e.tag = before.tag; e.dir = before.tall ? 'up' : 'right'; e.trail = t.shapes[e.i]; const dx = before.tall ? 0 : 30, dy = before.tall ? -30 : 0
        await p.mouse.move(before.x, before.y); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(before.x + dx * k / 10, before.y + dy * k / 10); await wait(25) } await wait(60); await p.mouse.up(); await wait(150)
      } else {
        const q = await f.evaluate(i => H.textBox(i), j.i); if (!q) { e.result = 'text not there when traced'; continue }
        e.reachable = q.under; if (q.t !== j.from) e.differs = q.t
        await p.mouse.move(q.x, q.y); await p.mouse.down(); await p.mouse.up(); await wait(80)
        const open = await f.evaluate(() => document.querySelector('input[data-backwrite]')?.value ?? null)
        if (open === null) { e.result = 'no editor'; continue }
        e.opened = open; await p.keyboard.press('Control+A'); await p.keyboard.type(j.to.trim()); await p.keyboard.press('Enter'); await wait(200)
        for (let k = 0; k < 60 && !await within(f.evaluate(() => H.edits.some(x => x.commit)), 20000, 'edit'); k++) await wait(200)
      }
      const got = await within(f.evaluate(() => ({ edits: H.edits, source: H.app.source, error: H.app.program.error && String(H.app.program.error.message) })), 20000, 'edit'), last = got.edits.filter(x => x.commit).pop()
      await wait(SETTLE); const T = await f.evaluate(() => H.list())
      if (!last) { e.result = got.edits.length ? 'moved, not finished' : 'nothing happened'; continue }
      e.said = last.reason; e.changes = last.changes.map(c => ({ label: c.label, before: c.before.slice(0, 160), after: c.after.slice(0, 160), line: got.source.slice(0, c.start).split('\n').length })); e.choices = last.choices.length; e.also = last.also
      if (!last.ok) { e.result = 'refused'; continue }
      // accepted: read the new source with no Backwrite
      f = await frame(css); const v = await within(f.evaluate(([b, s, t, f]) => H.plain(b, s, t, f), [body, got.source, true, FRESH]), 15000, 'check'); await wait(SETTLE); const V = await f.evaluate(() => H.list())
      e.plainError = v.error; e.pageSame = V.html === T.html
      if (j.kind === 'drag') { await wait(1600); await f.evaluate(s => { const all = document.querySelectorAll('*'); for (const [i, x, y] of s) all[i]?.scrollTo({ left: x, top: y, behavior: 'instant' }) }, scroll); const n = await f.evaluate(i => H.rect(i), e.i); e.moved = n && Object.fromEntries(['left', 'top', 'right', 'bottom'].map(k => [k, +(n[k] - before[k]).toFixed(1)])); if (n) e.size = [+(n.right - n.left - before.right + before.left).toFixed(1), +(n.bottom - n.top - before.bottom + before.top).toFixed(1)]; e.result = 'accepted' }
      else { e.shows = V.texts[j.i]?.t; e.result = e.shows === j.to ? 'accepted' : /* a sorted list puts it elsewhere, and Backwrite says so */ last?.moved && V.texts.some(q => q.t === j.to) ? 'accepted' : 'WRONG'; e.others = V.texts.filter((q, i) => i !== j.i && A.texts[i] && q.t !== A.texts[i].t).length }
    } catch (x) { e.result = /HANG|closed|crashed/.test(x.message) ? 'crash' : 'harness error'; e.said = x.message.slice(0, 200); await browser() }
  }
  return o
}
if (process.argv[1]?.endsWith('run.mjs')) {
  const only = process.argv.slice(2), all = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT)) : []
  await browser()
  for (const r of list.filter(r => !only.length || only.includes(r.id))) {
    let o; try { o = await within(one(r), 240000, 'whole program') } catch (e) { o = { id: r.id, failed: e.message.slice(0, 300) }; await browser() }
    const i = all.findIndex(x => x.id === r.id); i < 0 ? all.push(o) : all[i] = o
    fs.writeFileSync(OUT, JSON.stringify(all, null, 1) + '\n')
    console.log(r.id, o.failed || `same=${o.helped.same} err=${o.helped.error} bad=${o.helped.bad} text ${o.texts.trail}/${o.texts.made} shapes ${o.shapes.trail}/${o.shapes.made} | ` + o.edits.map(e => `${e.kind}:${e.result}`).join(', '))
  }
  await b.close(); process.exit(0)
}
