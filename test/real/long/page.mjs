// The page side of this exam, with the sandboxed frame of ../../strangers/run.mjs.
import * as rn from '../../strangers/run.mjs'; import { edits, loose, wait } from './common.mjs'
export const open = () => rn.browser(), close = () => rn.b.close().catch(() => {})
const lim = (q, ms) => Promise.race([q, wait(ms).then(() => { throw new Error('HANG') })])
/** Animations that end have ended. */
const settled = async (f, ms = 500) => { await wait(ms); await lim(f.evaluate(() => Promise.race([Promise.allSettled(document.getAnimations().filter(a => a.effect?.getComputedTiming().endTime < 5000).map(a => a.finished)), new Promise(r => setTimeout(r, 5000))]).then(() => {})), 9000) }
const texts = f => lim(f.evaluate(() => H.texts().map(n => [n.data, H.made ? H.made(n) : true])), 5000)
const memory = async () => { try { const c = await rn.p.context().newCDPSession(rn.p); const { metrics } = await c.send('HeapProfiler.enable').then(() => c.send('HeapProfiler.collectGarbage')).then(() => c.send('Performance.enable')).then(() => c.send('Performance.getMetrics')); await c.detach(); return Math.round(metrics.find(m => m.name === 'JSHeapUsedSize').value / 1e6) } catch { return null } }
async function show(P, ms = 500) { const f = await rn.frame(P.css), a = await lim(f.evaluate(([b, s]) => { const t = performance.now(), r = H.plain(b, s, true, true); return { error: r.error, ms: Math.round(performance.now() - t) } }, [P.body, P.src]), 5000); await settled(f, ms); return { ...a, f, texts: await texts(f) } }
/** What the plain page is like: a reason to leave it out, or null. */
export async function check(P) {
  try {
    const a = await show(P); if (a.error) return 'throws'; if (a.texts.filter(t => t[1]).length < 5) return 'fewer than 5 texts of its own'
    await wait(800); if (JSON.stringify(await texts(a.f)) !== JSON.stringify(a.texts)) return 'keeps changing by itself'
    const b = await show(P, 900); if (JSON.stringify(a.texts) !== JSON.stringify(b.texts)) return 'not the same twice'
    return edits(a.texts.map(t => t[1] ? t[0] : null)).length ? null : 'nothing to edit'
  } catch (e) { await open(); return e.message === 'HANG' ? 'over 5 seconds' : 'could not be shown' }
}
export async function runPage(P, LIMIT) {
  const o = { edits: [] }, until = Date.now() + LIMIT, left = ms => Math.max(1, Math.min(ms, until - Date.now()))
  try {
    const a = await show(P), mine = a.texts.map(t => t[1] ? t[0] : null), list = edits(mine); o.plainMs = a.ms; o.plainMB = await memory(); o.plan = list.length; o.outputs = mine.filter(Boolean).length
    const start = async () => { const f = await rn.frame(P.css, true), l = await lim(f.evaluate(([b, s]) => { const t = performance.now(), r = H.live(b, s, true); return { error: r.error, bad: r.bad, ms: Math.round(performance.now() - t) } }, [P.body, P.src]), left(45000)); await settled(f); return { f, l } }
    let { f, l } = await start(); const now = (await texts(f)).map(t => t[0]), was = a.texts.map(t => t[0]); o.ms = l.ms; o.tracedMB = await memory()
    o.load = l.error || l.bad ? 'NOTICED' : JSON.stringify(now) === JSON.stringify(was) ? 'ok' : 'DIFFERENT'; o.said = l.error || l.bad || (o.load === 'DIFFERENT' ? JSON.stringify([was.length, now.length, was.map((x, i) => [i, x, now[i]]).filter(x => x[1] !== x[2]).slice(0, 3)]).slice(0, 600) : undefined)
    if (o.load === 'ok') for (const [k, [kind, i, to]] of list.entries()) {
      const e = { kind, i, from: mine[i].slice(0, 1500), to: to.slice(0, 1500) }; if (Date.now() > until) { e.result = 'NO TIME LEFT'; o.edits.push(e); continue } o.edits.push(e)
      try {
        if (k) f = (await start()).f; const t = Date.now()
        const x = await lim(f.evaluate(async ([i, to]) => {
          const n = H.texts()[i], P = H.app.program, all = [...P.outputs.values(), ...P.blind.values()].filter(o => o.kind === 'text'), own = all.find(o => o.el === n) || all.find(o => o.el === n.parentElement && (n.parentElement.childNodes.length === 1 || String(o.value).trim() === n.data.trim())); if (!own) return { ok: false, kind: 'untracked', reason: 'Backwrite does not know where this text came from.' }
          H.app.edit(own.key, to); for (let k = 0; k < 150 && !H.edits.some(x => x.commit); k++) await new Promise(r => setTimeout(r, 100)); const c = H.edits.filter(x => x.commit).pop(); return c ? { ok: c.ok, kind: c.kind, reason: c.reason, source: c.source, changes: c.changes, note: c.note, where: c.where?.line, offers: c.ok ? undefined : c.choices?.slice(0, 5).map(q => q.reads ?? `${q.lit?.raw ?? q.before} -> ${q.text ?? q.after}`) } : { ok: false, kind: 'silent', reason: 'no answer' } }, [i, to]), left(20000)); e.ms = Date.now() - t
        if (!x.ok) { e.result = 'REFUSED'; e.reason = x.kind; e.said = x.reason; e.where = x.where; if (x.offers?.length) e.offers = x.offers; continue }
        const v = await show({ ...P, src: x.source }), re = v.texts[i]?.[0]; e.result = !v.error && (loose(re) === loose(to) || v.texts.some((t, j) => loose(t[0]) === loose(to) && loose(a.texts[j]?.[0]) !== loose(to))) ? 'RIGHT' : 'WRONG'; if (e.result === 'WRONG') e.shows = v.error || re
        e.others = v.texts.filter((t, j) => j !== i && t[0] !== was[j]).length; e.note = x.note; e.change = x.changes.map(c => `${c.label}: ${c.before.slice(0, 80)} -> ${c.after.slice(0, 80)}`); e.at = x.source.slice(0, x.changes[0].start).split('\n').length; e.line = x.source.split('\n')[e.at - 1].trim().slice(0, 200)
      } catch (q) { e.result = q.message === 'HANG' ? Date.now() >= until ? 'NO TIME LEFT' : 'HANG' : 'CRASH'; e.said = q.message.slice(0, 400); await open() }
    }
  } catch (q) { o.load ??= q.message === 'HANG' ? 'HANG' : 'CRASH'; o.said ??= q.message.slice(0, 400); await open() }
  return o
}
