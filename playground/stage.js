import { live } from '../src/live.js'
let app = null, plain = false
const moveLocks = (locked, ids) => locked.map(i => ids[i]).filter(i => i >= 0)
// Ctrl or Cmd+Z on the page itself undoes the last edit; inside a text box it stays the box's own.
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'z' && !/^(input|textarea)$/i.test(e.target.localName || '')) { e.preventDefault(); send({ type: 'undo' }) } })
const send = m => parent.postMessage({ backwrite: true, ...m }, '*')
const quietConsole = { log: (...a) => send({ type: 'log', text: a.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ') }) }
addEventListener('message', e => {
  const m = e.data; if (e.source !== parent || !m) return
  if (m.type === 'set') {
    if (app) { app.destroy(); app = null } document.body.innerHTML = ''; document.documentElement.style.cursor = ''
    plain = m.plain
    if (plain) { let error = null; try { new Function(m.source)() } catch (x) { error = x.message } return send({ type: 'ran', error, plain }) }
    try {
      app = live(m.source, { choose: m.ask ? 'ask' : undefined, locked: l => m.locked.includes(l.id), color: m.color || '#3546d6', console: quietConsole,
        onEdit: r => { if (r.structure) m.locked = moveLocks(m.locked, r.structure.ids); send({ type: 'edit', r }) }, onSelect: s => send({ type: 'select', s }), onHover: h => send({ type: 'hover', h }) })
      const p = app.program, bad = p.error ? null : p.mismatch()
      const line = p.error && (p.error.message)
      send({ type: 'ran', error: line || (bad ? 'backwrite cannot trace this program safely: ' + bad + '. Edits are off.' : null), outputs: [...p.outputs.values()].filter(o => o.el).length, logs: p.logged.length })
      if (bad) { const s = m.source; app.destroy(); app = null; document.body.innerHTML = ''; try { new Function(s)() } catch {} }
    } catch (x) { send({ type: 'ran', error: x.message }) }
  }
  if (m.type === 'row' && app) { if (m.act === 'next') app.selectNext(); else app[m.act]() }
  if (m.type === 'edit' && app) m.drag ? app.pick(m.pick) : app.edit(m.key, m.value, { pick: m.pick })
})
send({ type: 'ready' })
