// AI=<folder> OUT=<file> node test/real/ai/exam.mjs A [part of an id or repo]      One page at a time; at most 5 minutes each.
import fs from 'fs'; import { createHash } from 'crypto'; import { DIR, readJSON, sha, wait } from './common.mjs'; import { make, download, pack, bundle } from './make.mjs'; import { open, close, plain, traced, ask, lim } from './frame.mjs'
export const CAP = 60, SAMPLE = 8, MORE = 12, LIMIT = 300000
const NUM = /\d[\d,]*(?:\.\d+)?/, WORD = /\p{L}{3,}/u
/** The edit for a text, by rule: its first number one higher in its last place, or else its first word becomes "Zebra". */
export function wanted(t) {
  const s = t.trim(), m = s.match(NUM); if (!m) return WORD.test(s) ? s.replace(WORD, 'Zebra') : null
  const d = (m[0].split('.')[1] || '').length, raw = m[0].replace(/,+$/, ''), n = Number(raw.replace(/,/g, '')) + 10 ** -d; if (!(n < 1e15)) return null
  let out = n.toFixed(d); if (/\d,\d{3}/.test(raw)) out = out.replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, ','); else if (/^0\d/.test(raw)) out = out.padStart(raw.length, '0')
  return s.slice(0, m.index) + out + s.slice(m.index + raw.length)
}
export const loose = s => String(s ?? '').replace(/(\d),(?=\d{3})/g, '$1').replace(/\d+\.?\d*/g, m => String(+m)).replace(/\s+/g, ' ').trim()
/** Every place in the source where the shown text stands literally, as whole words, line breaks and &amp; forgiven. */
export function places(files, shown) {
  const t = shown.trim(), one = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+'), esc = t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), re = new RegExp(`(?<![\\p{L}\\d_]${/^\d/.test(t) ? '|\\d[.,]' : ''})(?:${[...new Set([t, esc])].map(one).join('|')})(?![\\p{L}\\d_]${/\d$/.test(t) ? '|[.,]\\d' : ''})`, 'gu'), out = []
  for (const [f, s] of Object.entries(files)) if (!/\.css$|(^|\/)(package|tsconfig[^/]*|components)\.json$/.test(f)) for (const m of s.matchAll(re)) out.push({ f, at: m.index, end: m.index + m[0].length }); return out
}
/** kind of a text: html, markup (in code), literal, computed, count, date, outside, unknown */
const kindOf = (h, why) => h.how === 'html' ? 'html' : h.how === 'jsx' || h.how === 'markup' ? 'markup' : h.how === 'literal' ? 'literal' : h.how === 'made' && h.lits ? 'computed' : ({ count: 'count', date: 'date', random: 'outside', outside: 'outside', saved: 'outside', fixed: 'literal', comparison: 'computed', name: 'literal', html: 'html' })[why] || 'unknown'
const spread = (l, n) => l.length <= n ? l : Array.from({ length: n }, (_, k) => l[Math.round(k * (l.length - 1) / (n - 1))])
/** Up to eight, one of each kind by turns, in the order of a hash. */
export function sample(id, rows) {
  const by = new Map(); for (const r of [...rows].filter(r => r.to).sort((a, b) => sha(id + a.i) < sha(id + b.i) ? -1 : 1)) { if (!by.has(r.kind)) by.set(r.kind, []); by.get(r.kind).push(r) }
  const out = []; while (out.length < SAMPLE && [...by.values()].some(l => l.length)) for (const k of ['computed', 'literal', 'markup', 'html', 'count', 'unknown', 'date', 'outside']) { const r = by.get(k)?.shift(); if (r && out.length < SAMPLE) out.push(r) } return out
}
const short = (s, n = 160) => String(s ?? '').slice(0, n)
export async function examine(r) {
  const o = { id: r.id, kind: r.kind, tool: r.tool, subject: r.subject, at: `${r.repo}/${r.path}`, lines: r.lines, texts: [], edits: [] }, until = Date.now() + LIMIT; let a, base
  try {
    if (r.kind === 'project') download(r); a = await make(r); if (sha(JSON.stringify(a.text)) !== r.sha256) { o.load = 'NOT THE SAME FILES'; return o }
    base = await plain(a, a.src); const first = base.texts.map((t, i) => ({ ...t, i })).filter(t => t.first); o.onScreen = first.length
    o.texts = spread(first, CAP).map(t => ({ i: t.i, t: short(t.t.trim(), 200), to: t.t.length < 400 ? wanted(t.t) : null, inSource: places(a.text, t.t).length, ...(t.html && { kind: 'html' }) }))
  } catch (e) { o.load = 'EXAM FAILED'; o.said = short(e.stack, 500); await open(); return o }
  try {
    const t0 = Date.now(); if (a.dir) a.pack = pack(a); o.readMs = Date.now() - t0; o.modules = a.pack && Object.keys(a.pack.files).length + Object.keys(a.pack.libs).length
    const t = await traced(a); Object.assign(o, { ms: t.ms, untraced: t.untraced?.length ? t.untraced : undefined }); const was = base.texts.map(x => x.t); let now, same
    // A page may go on by itself, such as a word that changes every other second. Then the two were seen at different moments: look again.
    for (let k = 0; ; k++) { now = t.texts.map(x => x.t); same = JSON.stringify(was) === JSON.stringify(now); if (same || t.error || t.bad || k === 5) break; await wait(700); t.texts = await ask(() => H.look(), null, 20000) }
    o.load = t.error ? 'ERROR' : t.bad ? 'NOTICED' : !same ? 'DIFFERENT' : 'ok'; o.said = t.error || t.bad || (same ? undefined : short(JSON.stringify([was.length, now.length, was.map((x, i) => [x, now[i]]).filter(([x, y]) => x !== y).slice(0, 4)]), 600)); if (t.errs.length) o.errs = t.errs.slice(0, 3).map(e => short(e, 300)); if (o.load !== 'ok') return o
    const trail = await ask(() => H.trail(), null, 30000), asked = new Map()
    for (const x of o.texts) {
      const h = trail[x.i]; let why; if (h.how === 'none' && x.kind === 'html') h.how = 'html'; x.how = h.how; if (h.ops?.length) x.ops = h.ops; if (h.parts > 1) x.parts = h.parts; if (h.label) x.label = h.label
      if ((h.how === 'blind' || h.how === 'made' && !h.lits) && h.key) { const site = h.key.split(':')[0]; if (!asked.has(site + x.t)) asked.set(site + x.t, await ask(async k => { try { const P = H.app.program, r = (P.program ?? P).late ? await P.editLater(k, 'Zebra 7') : P.edit(k, 'Zebra 7'); return [r.kind, r.reason] } catch (e) { return ['threw', e.message] } }, h.key, 25000).catch(() => ['hang'])); [why, x.why] = asked.get(site + x.t) }
      x.kind = kindOf(h, why)
    }
  } catch (e) { o.load ||= e.message === 'HANG' ? 'HANG' : 'ERROR'; o.said ||= short(e.message, 400); await open(); if (o.load !== 'ok') return o }
  const check = async files => { const src = a.dir ? (await bundle(a.dir, a.entry, { env: a.env, deps: a.deps, changed: files })).src : files, v = await plain(a, src); return v }
  const first8 = sample(r.id, o.texts), more = o.texts.filter(x => x.kind === 'computed' && x.to && !first8.includes(x)).slice(0, MORE); if (more.length) o.more = []
  for (const x of [...first8, ...more]) {
    const e = { i: x.i, kind: x.kind, from: x.t, to: x.to, inSource: x.inSource }, was = base.texts.map(t => t.t); (first8.includes(x) ? o.edits : o.more).push(e); if (Date.now() > until) { e.result = 'NO TIME LEFT'; continue }
    const judge = v => { const got = v.texts[x.i]?.t; return v.error ? 'breaks' : loose(got) === loose(x.to) || v.texts.some((t, j) => loose(t.t) === loose(x.to) && loose(was[j]) !== loose(x.to)) ? 'right' : 'wrong' }
    try {
      await traced(a); const t = Date.now(), q = await ask(([i, to]) => H.edit(i, to), [x.i, x.to], 45000); e.ms = Date.now() - t
      if (!q.ok) { e.result = 'REFUSED'; e.why = q.kind; e.said = short(q.reason, 400); if (q.where) e.where = q.where; if (q.offers?.length) e.offers = q.offers }
      else {
        const v = a.dir ? await check(q.files) : await changed(r, q.files), j = judge(v); e.result = j.toUpperCase(); if (j !== 'right') e.shows = v.error || short(v.texts[x.i]?.t); e.note = q.note || undefined
        e.change = q.changes.map(c => ({ label: c.label, before: short(c.before), after: short(c.after), file: c.file, line: c.line ?? (q.source || '').slice(0, c.start).split('\n').length })); const others = v.texts.map((t, k) => [was[k], t.t, k]).filter(([p, n, k]) => p !== n && k !== x.i); e.others = others.length; if (v.texts.length === was.length) e.also = others.slice(0, 5).map(([p, n]) => `${short(p, 40)} -> ${short(n, 40)}`)
        e.offers = q.offers.slice(0, 4)
      }
    } catch (z) { e.result = z.message === 'HANG' ? 'HANG' : 'CRASH'; e.said = short(z.message, 300); await open() }
    // The same wish without Backwrite: replace the shown text in the source, if it stands there exactly once.
    try { const l = places(a.text, x.t); if (l.length !== 1) e.replace = l.length ? 'several places' : 'not in the source'; else { const [{ f, at, end }] = l, s = a.text[f], made = s.slice(0, at) + x.to + s.slice(end); let v
      if (a.dir && f !== 'index.html' && !a.jsx) v = await check({ [f]: made }); else { const { makePage } = await import('./make.mjs'); v = await replaced(r, f, made, makePage) } e.replace = v ? judge(v) : 'not tried' } } catch (z) { e.replace = 'breaks' }
  }
  return o
}
/** A page made again from the files that an edit changed: put together by make.mjs, as the first time, and with no Backwrite in it. */
async function changed(r, files) { const list = Object.entries(files); if (list.length !== 1) return { error: `${list.length} files changed`, texts: [] }; const { makePage } = await import('./make.mjs'); return replaced(r, list[0][0], list[0][1], makePage) }
/** A page made again from a changed file. The downloaded file is put back at once. */
async function replaced(r, f, made, makePage) { if (r.kind !== 'page') return null; const { home } = await import('./make.mjs'), at = home(r) + '/' + f, was = fs.readFileSync(at, 'utf8'); let b; try { fs.writeFileSync(at, made); b = await makePage(r) } finally { fs.writeFileSync(at, was) } return plain(b, b.src) }
if (process.argv[1]?.endsWith('exam.mjs')) {
  const [, , set, only] = process.argv, OUT = process.env.OUT || `${DIR}/results-${set}.json`, rows = only && fs.existsSync(OUT) ? readJSON(OUT) : []; await open()
  for (const r of readJSON(new URL(`list-${set}.json`, import.meta.url)).filter(r => !only || only.split(',').some(x => r.id.startsWith(x) || r.repo.includes(x)))) {
    const t = Date.now(); let o; try { o = await lim(examine(r), LIMIT + 240000, 'took too long') } catch (e) { o = { id: r.id, kind: r.kind, tool: r.tool, load: 'HANG', said: e.message, texts: [], edits: [] }; await open() } o.took = Date.now() - t
    const k = rows.findIndex(x => x.id === o.id); if (k < 0) rows.push(o); else rows[k] = o; fs.writeFileSync(OUT, JSON.stringify(rows, null, 1))
    const c = {}; for (const x of o.texts) c[x.kind] = (c[x.kind] || 0) + 1; console.log(o.id, o.kind, o.tool, o.load, `${o.ms}ms`, short(o.said, 140).replace(/\n/g, ' '), JSON.stringify(c), o.edits.map(e => `${e.kind}:${e.result}${e.why ? '(' + e.why + ')' : ''}/${e.replace}`).join(' '), Math.round(o.took / 1000) + 's')
  }
  await close(); process.exit()
}
