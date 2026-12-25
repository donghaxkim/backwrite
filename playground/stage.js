import { live } from '../src/live.js'
import { storage } from '../src/saved.js'
import { alone as loner } from '../src/inline.js'
import { writes } from '../src/writing.js'
import { isPage } from '../src/html.js'
import { pageBuild } from '../src/page.js'
let app = null, plain = false
// A sandboxed frame has no saved storage, so give programs one that lasts as long as the page.
for (const name of ['localStorage', 'sessionStorage']) {
  Object.defineProperty(window, name, { configurable: true, value: storage() })
}
const defaults = document.querySelector('style'), touch = document.createElement('style')
touch.textContent = 'html{touch-action:none;-webkit-user-select:none;user-select:none}'
/** Lay out the page a program expects. Scripts in it never run; the program is the code in the editor. */
function page(html, whole) {
  for (const a of [...document.documentElement.attributes]) document.documentElement.removeAttribute(a.name)
  for (const a of [...document.body.attributes]) document.body.removeAttribute(a.name)
  localStorage.clear(); sessionStorage.clear()
  defaults.disabled = !!html || whole; if (html || whole) document.head.append(touch); else touch.remove()
  if (!html) { document.body.innerHTML = ''; return }
  const d = new DOMParser().parseFromString(html, 'text/html')
  d.querySelectorAll('script').forEach(s => s.remove())
  for (const a of d.body.attributes) if (!/^on/i.test(a.name)) document.body.setAttribute(a.name, a.value)
  if (d.documentElement.className) document.documentElement.className = d.documentElement.className
  document.body.innerHTML = [...d.head.querySelectorAll('style')].map(s => s.outerHTML).join('') + d.body.innerHTML
}
let back = null, own = null
function alone(source) { if (isPage(source)) { own = pageBuild(window).page; own.put(source, document.body); source = own.script(source) } window.onload = null; back?.(); back = null; const off = writes(document, document.body); try { back = loner(source, document.body.innerHTML, window)() } finally { off() } document.dispatchEvent(new Event('DOMContentLoaded')); window.dispatchEvent(new Event('load')) }
const moveLocks = (locked, ids) => locked.map(i => ids[i]).filter(i => i >= 0)
// Ctrl or Cmd+Z on the page itself undoes the last edit; inside a text box it stays the box's own.
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'z' && !/^(input|textarea)$/i.test(e.target.localName || '')) { e.preventDefault(); send({ type: 'undo' }) } })
const send = m => parent.postMessage({ backwrite: true, ...m }, '*')
const quietConsole = { log: (...a) => send({ type: 'log', text: a.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ') }) }
addEventListener('message', e => {
  const m = e.data; if (e.source !== parent || !m) return
  if (m.type === 'set') {
    if (app) { app.destroy(); app = null } back?.(); back = null; own?.clear(); own = null; page(m.html, isPage(m.source)); document.documentElement.style.cursor = ''
    plain = m.plain
    if (plain) { let error = null; try { alone(m.source) } catch (x) { error = x.message } return send({ type: 'ran', error, plain }) }
    try {
      app = live(m.source, { choose: m.ask ? 'ask' : undefined, locked: l => m.locked.includes(l.id), color: m.color || '#3546d6', console: quietConsole,
        onEdit: r => { if (r.structure) m.locked = moveLocks(m.locked, r.structure.ids); send({ type: 'edit', r }) }, onSelect: s => send({ type: 'select', s }), onHover: h => send({ type: 'hover', h }) })
      const p = app.program, bad = p.error ? null : p.mismatch()
      const line = p.error && (p.error.message)
      send({ type: 'ran', error: line || (bad ? 'backwrite cannot trace this program safely: ' + bad + '. Edits are off.' : null), outputs: [...p.outputs.values()].filter(o => o.el).length, logs: p.logged.length })
      if (bad) { const s = m.source; app.destroy(); app = null; page(m.html, isPage(s)); try { alone(s) } catch {} }
    } catch (x) { send({ type: 'ran', error: x.message }) }
  }
  if (m.type === 'row' && app) { if (m.act === 'next') app.selectNext(); else app[m.act]() }
  if (m.type === 'edit' && app) m.drag ? app.pick(m.pick) : app.edit(m.key, m.value, { pick: m.pick })
})
send({ type: 'ready' })
