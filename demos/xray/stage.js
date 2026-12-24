// The page being looked at, in its own closed-off frame: runs it with live(), asks xray() about it, and draws a mark on every number.
import { live } from '../../src/live.js'
import '../../src/xray.js'
import { storage } from '../../src/saved.js'
for (const name of ['localStorage', 'sessionStorage']) Object.defineProperty(window, name, { configurable: true, value: storage() })
const send = m => parent.postMessage({ xray: true, ...m }, '*'), still = matchMedia('(prefers-reduced-motion: reduce)')
let app = null, found = [], on = false, picked = null, lay = null
const css = document.createElement('style')
css.textContent = `
html.xr body{filter:grayscale(1)}
/* No stacking of its own, so that the yellow can blend with the page and the number stays readable. */
[data-marks] button{position:absolute;z-index:2147483000;box-sizing:border-box;margin:0;padding:0;border:0;background:none;pointer-events:none;border-radius:0;appearance:none}
[data-marks] .typed{border:1.5px solid #12173d;border-bottom-width:4px;border-radius:4px;background:#ffe45c;mix-blend-mode:multiply}
[data-marks] .made{border-bottom:5px double #3546d6}
[data-marks] .other{border-bottom:3px dotted #12173d}
[data-marks] .dark.typed{border-color:#ffe45c;background:#ffe45c38;mix-blend-mode:normal}[data-marks] .dark.made{border-color:#b3bfff}[data-marks] .dark.other{border-color:#fff}
[data-marks] .on::after,[data-marks] :focus-visible::after{content:"";position:absolute;inset:-6px;border:2.5px solid #3546d6;border-radius:7px}
[data-marks] .dark.on::after,[data-marks] .dark:focus-visible::after{border-color:#fff}
[data-marks] button:focus{outline:none}
[data-marks] span{position:absolute;font:700 13px/1 "Familjen Grotesk Variable",system-ui,sans-serif;background:#ff9d7a;color:#12173d;padding:4px 6px 5px;border-radius:4px;white-space:nowrap;font-variant-numeric:tabular-nums}
[data-beam]{position:fixed;left:0;right:0;top:0;height:3px;background:#3546d6;box-shadow:0 0 0 1px #fff,0 -26px 34px 6px #3546d640;z-index:2147483001;pointer-events:none}`
document.head.append(css)

/** Lay out the page a program expects. Scripts in it never run: the program is the code beside it. */
function page(html) {
  for (const a of [...document.body.attributes]) document.body.removeAttribute(a.name)
  document.documentElement.removeAttribute('class'); localStorage.clear(); sessionStorage.clear()
  const d = new DOMParser().parseFromString(html, 'text/html'); d.querySelectorAll('script').forEach(s => s.remove())
  for (const a of d.body.attributes) if (!/^on/i.test(a.name)) document.body.setAttribute(a.name, a.value)
  if (d.documentElement.className) document.documentElement.className = d.documentElement.className
  document.body.innerHTML = [...d.head.querySelectorAll('style')].map(s => s.outerHTML).join('') + d.body.innerHTML
}
const CLASS = { typed: 'typed', calculated: 'made', counted: 'made', mixed: 'made' }
/** The number with its sign and unit: -$1,200 or 12.5%. */
const wide = (s, at, len) => [at - s.slice(0, at).match(/[-−+]?\s?[$€£¥₹]?\s?$/)[0].trimStart().length, at + len + (s.slice(at + len).match(/^[%$€£¥₹]/)?.[0].length || 0)]
/** Where a number stands on the page. */
function rect(n) {
  const el = n.el; if (!el?.isConnected) return null
  const texts = []; if (el.nodeType === 3) texts.push(el); else { const w = document.createTreeWalker(el, 4); let t; while ((t = w.nextNode())) texts.push(t) }
  for (const t of texts) { const at = t.data.startsWith(n.shows, n.at) ? n.at : t.data.indexOf(n.shows); if (at < 0) continue; const r = document.createRange(); const [a, z] = wide(t.data, at, n.shows.length); r.setStart(t, a); r.setEnd(t, z); const b = r.getBoundingClientRect(), p = t.parentElement; return b.width && p.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }) !== false ? b : null }
  return null
}
const luma = c => { const m = c.match(/[\d.]+/g)?.map(Number); return !m || m[3] === 0 ? null : (m[0] * .3 + m[1] * .59 + m[2] * .11) * (m[3] ?? 1) + 255 * (1 - (m[3] ?? 1)) }
/** Is it on a dark background? A picture or gradient can't be read, so then the colour of the text decides. */
function dark(el) { for (let e = el.nodeType === 1 ? el : el.parentElement; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage !== 'none') break; const l = luma(s.backgroundColor); if (l !== null) return l < 110 } return (luma(getComputedStyle(el.nodeType === 1 ? el : el.parentElement).color) ?? 0) > 150 }
function draw() {
  if (!on || !lay) return
  for (const [i, n] of found.entries()) {
    const b = lay.children[i], r = rect(n); b.hidden = !r; if (!r) continue
    const c = CLASS[n.kind] || 'other', pad = c === 'typed' ? [4, 1, 4, 3] : [1, 0, 1, 4]
    b.className = c + (dark(n.el) ? ' dark' : '') + (picked === i ? ' on' : '')
    b.style.cssText = `left:${r.left + scrollX - pad[0]}px;top:${r.top + scrollY - pad[1]}px;width:${r.width + pad[0] + pad[2]}px;height:${r.height + pad[1] + pad[3]}px`
    const tag = b.firstChild; if (tag) { const right = r.right > innerWidth / 2; tag.style.cssText = `top:calc(100% + 5px);${right ? 'right:-2px' : 'left:-2px'}` }
  }
}
const like = (v, s) => v.toLocaleString('en-US', { useGrouping: /,/.test(s), maximumFractionDigits: 1 })
function look(sweep) {
  lay?.remove(); lay = null; document.documentElement.classList.toggle('xr', on); found = []; if (!app) return send({ type: 'found', numbers: [], height: document.documentElement.scrollHeight })
  const r = app.program.xray(undefined, { ms: 1200 }); found = r.numbers.filter(n => rect(n))
  if (picked !== null && !found[picked]) picked = null
  if (on) {
    lay = document.createElement('div'); lay.dataset.marks = ''; lay.setAttribute('role', 'group'); lay.setAttribute('aria-label', 'Numbers on this page')
    found.forEach((n, i) => { const b = document.createElement('button'), off = n.notes.find(x => x.kind === 'disagrees'); b.type = 'button'; b.setAttribute('aria-label', `${n.shows}, ${n.kind === 'typed' ? 'typed in' : n.kind}${off ? '. ' + off.says : ''}`); if (off && Number.isFinite(off.should)) { const s = document.createElement('span'); s.textContent = '≠ ' + like(off.should, n.shows); b.append(s) } b.onfocus = () => { pick(i); if (b.matches(':focus-visible')) { const q = b.getBoundingClientRect(); if (q.top < 20 || q.bottom > innerHeight - 20) scrollBy(0, q.top - innerHeight / 2) } }; b.onclick = () => type(i); lay.append(b) })
    document.documentElement.append(lay); draw(); if (sweep && !still.matches) beam()
  }
  send({ type: 'found', numbers: JSON.parse(JSON.stringify(found)), hidden: r.numbers.length - found.length, tried: r.tried, height: document.documentElement.scrollHeight })
}
/** The light goes down the page once, and each mark shows as it passes. */
function beam() {
  const b = document.createElement('div'); b.dataset.beam = ''; document.documentElement.append(b)
  const ms = 750, h = innerHeight; b.animate([{ transform: 'translateY(-10px)' }, { transform: `translateY(${h + 40}px)` }], { duration: ms, easing: 'linear' }).onfinish = () => b.remove()
  for (const m of lay.children) if (!m.hidden) { const y = Math.max(0, m.getBoundingClientRect().top); if (y < h) m.animate([{ opacity: 0 }, { opacity: 0, offset: .99 }, { opacity: 1 }], { duration: Math.max(1, y / h * ms), fill: 'backwards' }) }
}
function pick(i) { if (picked === i) return; if (lay) { lay.children[picked]?.classList.remove('on'); lay.children[i]?.classList.add('on') } picked = i; send({ type: 'pick', i }) }
/** Open the box to type over a number, as a click does. */
function type(i) { const n = found[i], r = rect(n); if (!r) return; const el = n.el.nodeType === 1 ? n.el : n.el.parentElement, e = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, button: 0, pointerId: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', e)); el.dispatchEvent(new PointerEvent('pointerup', e)) }
const near = (x, y) => { let best = null, d = 1; for (const [i, n] of found.entries()) { const r = rect(n); if (!r) continue; const q = Math.hypot(Math.max(r.left - x, x - r.right, 0), Math.max(r.top - y, y - r.bottom, 0)); if (q < 9 && (best === null || q < d)) { best = i; d = q } } return best }
// Before live() hears of it: on a touch screen the first tap tells about a number, and the second types over it.
let swallow = false
addEventListener('pointerdown', e => { swallow = false; if (!on || e.target.closest?.('[data-backwrite]')) return; const i = near(e.clientX, e.clientY); if (i !== null && e.pointerType === 'touch' && picked !== i) { pick(i); swallow = true; e.stopImmediatePropagation() } }, true)
addEventListener('pointerup', e => { if (swallow) { swallow = false; e.stopImmediatePropagation() } }, true)
addEventListener('pointermove', e => { if (on && e.pointerType !== 'touch') { const i = near(e.clientX, e.clientY); if (i !== null) pick(i) } }, true)
addEventListener('scroll', () => requestAnimationFrame(draw), true); addEventListener('resize', () => { draw(); send({ type: 'size', height: document.documentElement.scrollHeight }) }); document.fonts?.ready.then(draw)

function start(m) {
  app?.destroy(); app = null; picked = null; lay?.remove(); lay = null; found = []; page(m.html)
  try {
    app = live(m.source, { color: '#3546d6', onEdit: r => { send({ type: 'edit', r }); if (r.ok && r.commit && !r.unchanged) look() } })
    const p = app.program, bad = p.error ? p.error.message : p.mismatch(); if (p.error || bad) send({ type: 'trouble', error: p.error?.message, differs: p.error ? null : bad })
    if (bad && !p.error) { app.destroy(); app = null }
  } catch (e) { send({ type: 'trouble', error: e.message }) }
  look()
}
addEventListener('message', e => {
  const m = e.data; if (e.source !== parent || !m) return
  if (m.type === 'set') start(m)
  if (m.type === 'on') { on = m.on; look(true) }
  if (m.type === 'pick') { const r = found[m.i] && rect(found[m.i]); if (r && (r.top < 0 || r.bottom > innerHeight)) scrollBy(0, r.top - innerHeight / 2); picked = null; pick(m.i) }
})
send({ type: 'ready' })
