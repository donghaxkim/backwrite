import { live } from '../src/live.js'
let app = null, plain = false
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
        onEdit: r => send({ type: 'edit', r }), onHover: h => send({ type: 'hover', h }) })
      const p = app.program, bad = p.error ? null : p.mismatch()
      const line = p.error && (p.error.message)
      send({ type: 'ran', error: line || (bad ? 'backwrite cannot trace this program safely: ' + bad + '. Edits are off.' : null), outputs: [...p.outputs.values()].filter(o => o.el).length, logs: p.logged.length })
      if (bad) { const s = m.source; app.destroy(); app = null; document.body.innerHTML = ''; try { new Function(s)() } catch {} }
    } catch (x) { send({ type: 'ran', error: x.message }) }
  }
  if (m.type === 'edit' && app) m.drag ? app.pick(m.pick) : app.edit(m.key, m.value, { pick: m.pick })
})
send({ type: 'ready' })
