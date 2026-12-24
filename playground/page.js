const $ = s => document.querySelector(s)
const ta = $('textarea'), pre = $('.editor pre'), frame = $('iframe'), rec = $('.receipt'), log = $('.log'), nav = $('nav')
let source = '', original = '', marks = [], hits = [], causes = [], undo = [], locked = [], ready = false, timer, current = null, last = null
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|\b(const|let|var|function|return|for|of|in|if|else|while|do|new|class|extends|this|async|await|try|catch|finally|throw|switch|case|break|continue|typeof|null|undefined|true|false)\b|(\b\d[\d_.]*(?:e[+-]?\d+)?\b)/g

function paint() {
  const cls = new Array(source.length).fill('')
  let m; TOK.lastIndex = 0
  while ((m = TOK.exec(source))) { const c = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n'; for (let i = m.index; i < TOK.lastIndex; i++) cls[i] = c
    if (m[2]?.[0] === '`') { let d = 0; for (let i = m.index; i < TOK.lastIndex; i++) { if (source[i] === '$' && source[i + 1] === '{' && !d) { d = 1; cls[i] = cls[++i] = ''; continue } if (d) { if (source[i] === '{') d++; if (source[i] === '}') d--; cls[i] = '' } } } }
  const at = new Array(source.length).fill(0)
  for (const r of marks) for (let i = r.start; i < r.end; i++) at[i] = 1
  for (const r of hits) for (let i = r.start; i < r.end; i++) at[i] = 2
  for (const r of causes) for (let i = r.start; i < r.end; i++) at[i] = 3
  let h = '', i = 0
  while (i < source.length) { let j = i; while (j < source.length && at[j] === at[i] && cls[j] === cls[i]) j++; let t = esc(source.slice(i, j)); if (cls[i]) t = `<span class="${cls[i]}">${t}</span>`; if (at[i]) t = `<mark${at[i] === 2 ? ' class="hit"' : at[i] === 3 ? ' class="cause"' : ''}>${t}</mark>`; h += t; i = j }
  pre.innerHTML = h + '\n'
}
function show(src) { source = src; causes = []; if (ta.value !== src) ta.value = src; paint() }
const post = m => frame.contentWindow.postMessage(m, '*')
let html = '', tab = 'js', missing = [], failed = false
/** A whole pasted page: its scripts go in the editor, the rest becomes the page they run in. */
function splitPage(text) {
  const d = new DOMParser().parseFromString(text, 'text/html'), all = [...d.querySelectorAll('script')], code = all.filter(s => !s.src && /^(|text\/javascript|application\/javascript|module)$/i.test(s.type)), skipped = all.filter(s => s.src).map(s => s.getAttribute('src'))
  const start = d.body.getAttribute('onload'), links = [...d.querySelectorAll('link[rel~=stylesheet]')].length
  let js = code.map(s => s.textContent.replace(/^\s*\n|\s+$/g, '')).join('\n\n')
  const pad = Math.min(...js.split('\n').filter(l => l.trim()).map(l => l.match(/^\s*/)[0].length)); if (pad && pad < 99) js = js.split('\n').map(l => l.slice(pad)).join('\n')
  if (start) js += `\n\nwindow.onload = () => { ${start} };`
  all.forEach(s => s.remove()); d.querySelectorAll('link').forEach(l => l.remove()); d.body.removeAttribute('onload')
  return { js: js + '\n', html: '<!DOCTYPE html>\n' + d.documentElement.outerHTML, skipped, links }
}
function show2(which) { tab = which; $('.html').hidden = which !== 'html'; $('.editor').hidden = which === 'html'; for (const b of document.querySelectorAll('[data-tab]')) b.setAttribute('aria-pressed', b.dataset.tab === which) }
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => show2(b.dataset.tab))
$('.html').addEventListener('input', () => { html = $('.html').value; clearTimeout(timer); timer = setTimeout(push, 300) })
function push() { if (!ready) return; log.textContent = ''; post({ type: 'set', source, html, plain: $('#plain').checked, ask: $('#ask').checked, locked }) }
function load(src, name, page = '') { clearTimeout(timer); html = $('.html').value = page; missing = []; show2('js'); original = src; undo = []; lockAt = []; locked = []; marks = hits = []; last = null; current = name; show(src); $('#undo').disabled = true; [...nav.children].forEach(b => b.setAttribute('aria-current', b.textContent === name)); hint(name); push() }
const HINT = { Invoice: 'Click the big total, type a new amount, and press Enter.', Chart: 'Drag a bar up or down, or click it and press Delete. Click any number or word to retype it.', Savings: 'Drag the last bar to change the rate. Drag the first to change the starting amount.', CSV: 'Drag a bar. The number changes inside the text.', Face: 'Drag an eye, a pupil or the nose.' }
const hint = n => { rec.innerHTML = `<p>${esc(HINT[n] || 'Click text in the output to retype it, or drag a shape.')}</p>` }

const val = s => { s = String(s); if (/^-?\d+\.\d{7,}$/.test(s)) return s.slice(0, s.indexOf('.') + 5) + '…'; return s.length > 26 ? s.slice(0, 25) + '…' : s }
/** For long text, show only the part that differs. */
function pair(a, b) { if (a.length <= 26 && b.length <= 26) return [a, b]; let s = 0; while (s < a.length && a[s] === b[s]) s++; let e = 0; while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++; const word = /[\w.-]/; while (s > 0 && word.test(a[s - 1])) s--; while (e > 0 && word.test(a[a.length - e])) e--; return [a.slice(s, a.length - e), b.slice(s, b.length - e)] }
const line = (l, a, b) => { [a, b] = pair(String(a), String(b)); return `${l ? `<code>${esc(l)}</code> ` : ''}<code class="was">${esc(val(a))}</code> is now <code class="now">${esc(val(b))}</code>` }
// Refusals quote code between backticks, and point at the place in the source.
const say = s => esc(s).replace(/`([^`]*)`/g, '<code>$1</code>')
function point(r) { causes = r.where ? [r.where] : []; paint(); pre.querySelector('.cause')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }) }
function result(r) {
  if (r.unchanged) return
  if (r.structure) return rowResult(r)
  if (r.ask) { last = r; hits = marks = []; show(r.source); rec.innerHTML = `<p>More than one change would work${r.choices[0].axis ? ' ' + WAY[r.choices[0].axis] : ''}. Which one?</p><div class="row">${choices(r, -1)}</div>`; return }
  if (!r.ok) { hits = []; if (r.source && r.source !== source) show(r.source); /* a refused drag had shown its half-way numbers */ point(r); rec.innerHTML = `<p>${say(r.reason)}</p>${instead(r)}`; return }
  // Highlight only what differs inside a long piece of text.
  hits = r.changes.map(c => { if (c.end - c.start < 30) return c; const a = c.before, b = c.after; let s = 0; while (s < a.length && a[s] === b[s]) s++; let e = 0; while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++; const w = /[\w.-]/; while (s > 0 && w.test(b[s - 1])) s--; while (e > 0 && w.test(b[b.length - e])) e--; return { start: c.start + s, end: c.end - e } })
  marks = []; show(r.source)
  if (!r.changes.length && !r.commit) return hint(current)
  // Picking another change after a drag replaces that drag, so it is still one step to undo.
  if (r.commit) { if (undo[undo.length - 1] !== r.from) undo.push(r.from); $('#undo').disabled = false; last = r; pre.querySelector('.hit')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }) }
  const also = r.also - (r.gone || 0) // the others are in the note
  let h = '<p>' + r.changes.map(c => line(c.label, c.before, c.after)).join(', ') + (r.stuck ? '. That is as far as this number can take it' : '') + '.' + (also ? ` ${also} other output${also > 1 ? 's' : ''} changed too.` : '') + (r.note ? ' ' + esc(r.note) : '') + (r.moved ? ' It is in a new place now, because the list is in order.' : '') + (r.commit && r.stuck && r.reason ? ' ' + say(r.reason) : '') + '</p>'
  if (r.commit && r.changes.length) h += '<div class="row">' + others(r) + r.changes.map(c => `<button data-lock="${c.id}">Lock ${esc(c.label && c.label.length < 20 ? c.label : 'this number')}</button>`).join('') + (locked.length ? `<button data-unlock>Unlock ${locked.length}</button>` : '') + '</div>'
  rec.innerHTML = h
}
/** What a refusal offers instead: the whole output as it would read, or a number in a formula that does it. */
function instead(r) {
  if (!r.choices?.length || r.drag) return ''
  last = r
  if (r.choices[0].reads === undefined) return `<div class="row">Or change: ${choices(r, -1)}</div>`
  return `<div class="row">Or let it read: ${r.choices.map((c, i) => `<button data-pick="${i}" title="${esc(c.reads)}">${esc(part(r.value, c.reads))}</button>`).join('')}</div>`
}
/** The new text, or if it is long, the part of it that wasn't typed. */
function part(typed, reads) { if (reads.length <= 44) return reads.trim(); const b = pair(String(typed), reads)[1], at = reads.indexOf(b); return (at > 0 ? '…' : '') + val(b.length < 12 ? reads.slice(at > 0 ? at : 0).slice(0, 24) : b) + '…' }
const WAY = { x: 'sideways', y: 'up and down' }
/** After dragging in two directions, each direction has its own list. */
const others = r => [...new Set(r.choices.map(c => c.axis))].map(a => { const h = choices(r, r.chosen, a); return h && (a ? `Or, ${WAY[a]}, change: ` : 'Or change: ') + h }).join('')
const choices = (r, not, axis = r.choices[0]?.axis) => r.choices.map((c, i) => i === not || i > 5 || c.axis !== axis ? '' : (() => { const [a, b] = pair(c.before, c.after); return `<button data-pick="${i}">${esc(c.label || 'line ' + c.line)}: ${esc(val(a))} to ${esc(val(b))}</button>` })()).join('')
// ---- whole rows: select, remove, duplicate ----
let picked = null, lockAt = []
function rowResult(r) {
  const s = r.structure, list = s.rows.map(x => `<code>${esc(x.label)}</code> <code class="${s.act === 'remove' ? 'was' : 'now'}">${esc(x.text.length > 60 ? x.text.slice(0, 59) + '…' : x.text)}</code>`).join(' and ')
  marks = []; hits = s.act === 'duplicate' ? s.rows.map(x => ({ start: x.start, end: x.end })) : []
  lockAt[undo.length] = locked; locked = locked.map(i => s.ids[i]).filter(i => i >= 0)
  undo.push(r.from); $('#undo').disabled = false; last = null; show(r.source)
  pre.querySelector('.hit')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  rec.innerHTML = `<p>${s.act === 'remove' ? 'Removed' : 'Added a copy:'} ${list}.${s.note ? ' ' + esc(s.note) : ''}</p>`
}
function rowPicked(s) {
  const was = picked; picked = s?.ok || s?.typing === false ? s : null
  $('.rowtools').classList.toggle('on', !!picked)
  $('[data-row=next]').textContent = picked ? 'Next row' : 'Select a row'
  for (const b of document.querySelectorAll('[data-row=remove],[data-row=duplicate]')) b.hidden = !picked
  marks = s?.ok ? [{ start: s.start, end: s.end }] : []; paint()
  if (s && !picked) rec.innerHTML = `<p>${esc(s.reason)}</p>`
  if (s?.ok && !s.typing) { hits = []; paint(); rec.innerHTML = `<p data-picked>Selected <code>${esc(s.label)}</code> on line ${s.line}. Press Delete to remove it, or Ctrl+D (Cmd+D on a Mac) to duplicate it.</p>` }
  if (!s && was && rec.querySelector('[data-picked]')) hint(current)
}
document.querySelector('.rowtools').addEventListener('click', e => { const b = e.target.closest('[data-row]'); if (b) { post({ type: 'row', act: b.dataset.row }); if (b.dataset.row !== 'next') $('[data-row=next]').focus() } })
rec.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return
  if (b.dataset.pick !== undefined) { const r = last; if (r.drag) return post({ type: 'edit', drag: true, pick: +b.dataset.pick }); if (!r.ok && !r.ask) return post({ type: 'edit', key: r.key, value: r.value, pick: +b.dataset.pick }); if (!r.ask) undo.pop(); show(r.from); push(); post({ type: 'edit', key: r.key, value: r.value, pick: +b.dataset.pick }) }
  if (b.dataset.lock !== undefined) { locked.push(+b.dataset.lock); push(); rec.innerHTML = '<p>Locked. Edits will leave it alone until you change the code.</p><div class="row"><button data-unlock>Unlock</button></div>' }
  if (b.dataset.unlock !== undefined) { locked = []; push(); hint(current) }
})
addEventListener('message', e => {
  const m = e.data; if (e.source !== frame.contentWindow || !m?.backwrite) return
  if (m.type === 'ready') { ready = true; push() }
  if (m.type === 'edit') result(m.r)
  if (m.type === 'hover') { marks = m.h.length || !picked?.ok ? m.h : [{ start: picked.start, end: picked.end }]; paint() }
  if (m.type === 'select') rowPicked(m.s)
  if (m.type === 'undo') $('#undo').click()
  if (m.type === 'log') { log.textContent += m.text + '\n' }
  if (m.type === 'ran') { if (!m.error && failed) hint(current); failed = !!m.error; if (m.error) rec.innerHTML = `<p>${esc(m.error)}${!html && /\bnull\b/.test(m.error) ? '. If this code needs a page to work on, paste that under HTML.' : ''}${missing.length ? `. This page also loads ${esc(missing.join(', '))}, which is not here. Paste that code above the rest.` : ''}</p>`; else if (m.plain) rec.innerHTML = '<p>This is your program on its own, with no tracing. Same code, same result, nothing to grab.</p>'; else if (!m.outputs && !last && !html) rec.innerHTML = '<p>Nothing on the page yet. Add something to <code>document.body</code> to edit it.</p>' }
})
ta.addEventListener('input', () => {
  if (ta.value === source) return
  if (/^\s*<(!doctype|html|head|body|script|style|div|svg|main|section|table)\b/i.test(ta.value)) {
    const s = splitPage(ta.value); load(s.js, null, s.html); missing = s.skipped
    rec.innerHTML = `<p>Split your page: the code is here, and the rest is under HTML.${s.skipped.length ? ` Left out ${s.skipped.length} script file${s.skipped.length > 1 ? 's' : ''} it loads: ${esc(s.skipped.join(', '))}.` : ''}${s.links ? ' Style files it loads were left out too.' : ''}</p>`; return
  }
  source = ta.value; marks = hits = causes = []; locked = []; last = null; current = null; paint(); clearTimeout(timer); hint(); timer = setTimeout(() => { original = source; push() }, 180) })
ta.addEventListener('keydown', e => { if (e.key === 'Tab' && !e.shiftKey && ta.selectionStart !== undefined && !e.altKey && ta.dataset.esc !== '1') { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')) } ta.dataset.esc = e.key === 'Escape' ? '1' : '' })
$('#undo').onclick = () => { const s = undo.pop(); if (s === undefined) return; if (lockAt[undo.length]) { locked = lockAt[undo.length]; lockAt.length = undo.length } hits = marks = []; last = null; show(s); $('#undo').disabled = !undo.length; hint(current); push() }
$('#diff').onclick = () => { const a = original.split('\n'), b = source.split('\n'); let h = ''; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) h += (a[i] !== undefined ? `<div class="d">${esc(a[i])}</div>` : '') + (b[i] !== undefined ? `<div class="a">${esc(b[i])}</div>` : ''); rec.innerHTML = h ? `<p>Since you last typed code:</p><div class="diff">${h}</div>` : '<p>Nothing has changed since you last typed code.</p>' }
$('#plain').onchange = $('#ask').onchange = () => { hits = marks = causes = []; paint(); hint(current); push() }
const pack = async s => { const b = new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); let t = ''; for (const c of b) t += String.fromCharCode(c); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') }
const unpack = async s => new Response(new Blob([Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()
$('#share').onclick = async e => { const b = e.target; const u = location.href.split('#')[0] + '#code=' + await pack(source) + (html ? '&html=' + await pack(html) : ''); history.replaceState(null, '', u); try { await navigator.clipboard.writeText(u); b.textContent = 'Link copied' } catch { b.textContent = 'Link is in the address bar' } setTimeout(() => b.textContent = 'Copy link', 1800) }

for (const [n, s] of Object.entries(DEMOS)) { const b = document.createElement('button'); b.textContent = n; b.onclick = () => { history.replaceState(null, '', location.href.split('#')[0]); load(s, n) }; nav.append(b) }
const yours = document.createElement('button'); yours.textContent = 'Paste your own'; yours.onclick = () => { load('', 'Paste your own'); rec.innerHTML = '<p>Paste plain JavaScript, or a whole HTML page with its script. Imports and frameworks are not supported yet.</p>'; ta.focus() }; nav.append(yours)
const tag = 'script'
frame.srcdoc = `<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'"><style>${STAGE.css}</style><body></body><${tag}>${STAGE.js}</${tag}>`
const h = location.hash.match(/^#code=(.+)/)
if (h) Promise.all(h[1].split('&html=').map(unpack)).then(([s, page]) => load(s, null, page)).catch(() => load(DEMOS.Invoice, 'Invoice')); else load(DEMOS.Invoice, 'Invoice')
