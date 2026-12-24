import * as React from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { liveReact } from '../src/react.js'

const $ = s => document.querySelector(s), area = $('textarea'), said = $('#said'), react = { React, createRoot, flushSync }
let app = null, last = null
const say = (...x) => said.replaceChildren(...x)
const code = t => Object.assign(document.createElement('code'), { textContent: t })
const HELP = 'Click a number or some text on the right and retype it. Drag a bar to resize it.'

function show(source, mode = 'edit') {
  app?.destroy(); app = null; last = null
  $('#root').innerHTML = ''; area.value = source; say(HELP)
  try {
    app = liveReact(source, { react, root: $('#root'), strict: $('#strict').checked, color: '#3546d6', onEdit(r) {
      last = r; area.value = r.source
      const c = r.changes[0]
      if (!r.ok) return say(r.reason)
      if (c) { say(`${c.label ? c.label + ': ' : ''}${c.before} is now `, code(c.after), r.note ? '. ' + r.note : ''); if (document.activeElement !== area) { area.setSelectionRange(c.start, c.end) } }
    } })
    const p = app.program, bad = p.error ? p.error.message : p.mismatch()
    if (bad) say(p.error ? bad : 'Backwrite cannot trace this safely: ' + bad)
    setMode(mode)
  } catch (e) { say(e.message) }
}
function setMode(m) { if (app) app.mode = m; $('#edit').setAttribute('aria-pressed', m === 'edit'); $('#use').setAttribute('aria-pressed', m === 'use') }
$('#edit').onclick = () => setMode('edit'); $('#use').onclick = () => setMode('use')
$('#strict').onchange = () => show(area.value); area.oninput = () => { const at = area.selectionStart; show(area.value); area.setSelectionRange(at, at) }
for (const name in window.DEMOS) {
  const b = Object.assign(document.createElement('button'), { textContent: name })
  b.onclick = () => { for (const o of b.parentNode.children) o.setAttribute('aria-pressed', o === b); show(window.DEMOS[name]) }
  $('nav').append(b)
}
$('nav button').click()
window.demo = { show, react, get app() { return app }, get last() { return last } } // used by the tests
