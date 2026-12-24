const $ = s => document.querySelector(s), frame = $('iframe'), say = $('.say'), pre = $('pre'), sw = $('#switch'), box = $('dialog'), small = matchMedia('(max-width: 860px)')
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), code = s => esc(s).replace(/`([^`]*)`/g, '<code>$1</code>')
const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|\b(const|let|var|function|return|for|of|in|if|else|while|do|new|class|this|try|catch|throw|switch|case|break|continue|typeof|null|undefined|true|false)\b|(\b\d[\d_.]*\b)/g
let js = '', html = '', tab = 'js', numbers = [], at = null, on = false, ready = false, undo = [], edited = null, trouble = '', skipped = [], first = true

// ---- the source ----
function marksOf(n) {
  if (!n) return []
  const m = n.from.map(f => ({ ...f, c: 'typed', in: f.html ? 'html' : 'js' }))
  if (n.made && n.kind !== 'typed') m.push({ ...n.made, c: 'made', in: 'js' })
  for (const c of n.checks || []) m.push({ ...c, c: 'check', in: 'js' })
  return m.filter(x => x.start !== undefined)
}
function paint(marks = []) {
  const text = tab === 'js' ? js : html, cls = new Array(text.length).fill(''), hit = new Array(text.length).fill('')
  if (tab === 'js') { let m; TOK.lastIndex = 0; while ((m = TOK.exec(text))) { const c = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n'; let d = 0; for (let i = m.index; i < TOK.lastIndex; i++) { if (m[2]?.[0] === '`') { if (text[i] === '$' && text[i + 1] === '{') d++; else if (text[i - 1] === '}' && d) d-- } cls[i] = d ? '' : c } } }
  for (const c of ['made', 'check', 'typed']) for (const m of marks) if (m.c === c && m.in === tab) for (let i = m.start; i < m.end; i++) hit[i] = c
  let h = '', i = 0
  for (const line of text.split('\n')) {
    let out = '', lit = false; const end = i + line.length
    while (i < end) { let j = i; while (j < end && cls[j] === cls[i] && hit[j] === hit[i]) j++; let t = esc(text.slice(i, j)); if (cls[i]) t = `<span class="${cls[i]}">${t}</span>`; if (hit[i]) { lit = true; t = `<mark class="${hit[i]}">${t}</mark>` } out += t; i = j }
    h += `<div${lit ? ' class="lit"' : ''}>${out || ' '}</div>`; i = end + 1
  }
  const top = pre.scrollTop; pre.innerHTML = h; pre.scrollTop = top
}
function show(which) { tab = which; for (const b of document.querySelectorAll('[data-tab]')) b.setAttribute('aria-pressed', b.dataset.tab === which) }
/** Bring a line into view without moving the page itself. */
function to(line) { const d = pre.children[line - 1]; if (!d) return; const y = d.offsetTop - pre.offsetTop, h = pre.clientHeight; if (y < pre.scrollTop + 10 || y > pre.scrollTop + h - 50) pre.scrollTo({ top: Math.max(0, y - h / 3), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }

// ---- what is said ----
const KIND = { typed: 'typed', calculated: 'made', counted: 'made', mixed: 'made' }, c = n => KIND[n.kind] || 'other'
const WHAT = { typed: 'is typed in', calculated: 'is calculated', counted: 'is counted', mixed: 'is partly calculated', random: 'is random', date: 'comes from a date', outside: 'comes from outside the code', unknown: 'has no trail' }
function legend() {
  const n = k => numbers.filter(x => c(x) === k).length, l = $('.legend')
  l.innerHTML = !on ? '' : [['typed', 'typed in'], ['made', 'calculated or counted'], ['other', 'from elsewhere, or not known']].filter(([k]) => k !== 'other' || n(k)).map(([k, t]) => `<li class="${k}"><b>${n(k)}</b> ${t}</li>`).join('')
}
/** With nothing picked: what stands out. */
function overview() {
  at = null; paint(); legend()
  if (trouble) { say.innerHTML = `<h2>This page doesn't run here</h2><p>${esc(trouble)}</p>${skipped.length ? `<p>It also loads ${esc(skipped.join(', '))}, which is left out.</p>` : ''}<p><button class="go" data-own>Change the page</button></p>`; return }
  if (!on) { say.innerHTML = `<h2>They all look the same</h2><p>Switch on X-ray to see which numbers the code works out, and which ones somebody typed in.</p>`; return }
  const odd = numbers.map((n, i) => [n, i]).filter(([n]) => n.notes.length)
  const how = small.matches ? 'Tap a number to see where it comes from. Tap it again to change it.' : 'Point at a number to see where it comes from. Click it to change it.'
  say.innerHTML = !numbers.length ? '<h2>No numbers on this page</h2><p>X-ray only looks at numbers shown as text.</p>'
    : odd.length ? `<h2>${odd.length === 1 ? 'One number is' : `${odd.length} numbers are`} worth a look</h2><ul>${odd.slice(0, 12).map(([n, i]) => `<li><button data-i="${i}"><b>${esc(around(n))}</b><span>${code(n.notes[0].says)}</span></button></li>`).join('')}</ul><p>A typed-in number isn't necessarily wrong. ${how}</p>`
    : `<h2>Nothing stands out</h2><p>${how} A typed-in number isn't necessarily wrong: prices and targets have to be typed in somewhere.</p>`
}
/** The number with its sign and unit. */
const around = n => (n.text.slice(0, n.at).match(/[-−+]?\s?[$€£¥₹]?\s?$/)?.[0] || '').trim() + n.shows + (n.text.slice(n.at + n.shows.length).match(/^\s?[%$€£¥₹]/)?.[0] || '')
function tell(i) {
  const n = numbers[i]; if (!n) return overview()
  at = i; edited = null; const m = marksOf(n), here = m.filter(x => x.in === 'html').length ? 'html' : 'js'; if (m.length) show(here); paint(m)
  const spots = [...new Map(m.map(x => [x.line, x])).values()].sort((a, b) => (b.c === 'made') - (a.c === 'made') || a.line - b.line)
  say.innerHTML = `<h2><b class="${c(n) === 'typed' ? '' : c(n)}">${esc(around(n))}</b> ${WHAT[n.kind]}</h2>${n.notes.map(x => `<p class="flag">${code(x.says)}</p>`).join('')}<p>${code(n.says.replace(/^Calculated: the /, 'The '))}</p><p>${spots.length > 1 || small.matches && spots.length ? spots.slice(0, 5).map(x => `<button class="go" data-line="${x.line}">Line ${x.line}</button>`).join('') : ''}${on ? '<button class="go" data-all>Back to the list</button>' : ''}</p>`
  if (!small.matches && spots[0]) to(spots[0].line)
}
function changed(r) {
  if (r.unchanged) return
  if (!r.ok) { const w = r.where; paint(w ? [{ ...w, c: 'check', in: 'js' }] : []); if (w) to(w.line); say.innerHTML = `<h2>Nothing was changed</h2><p>${code(r.reason)}</p><p><button class="go" data-all>Back to the list</button></p>`; return true }
  if (!r.changes.length) return
  if (r.commit) undo.push(r.from); js = r.source; show('js'); paint(r.changes.map(x => ({ start: x.start, end: x.end, c: 'typed', in: 'js' })))
  const line = js.slice(0, r.changes[0].start).split('\n').length; to(line)
  say.innerHTML = `<h2>The code changed on line ${line}</h2><p>${r.changes.map(x => `${x.label ? `<code>${esc(x.label)}</code> ` : ''}<code class="was">${esc(x.before.slice(0, 40))}</code> is now <code class="now">${esc(x.after.slice(0, 40))}</code>`).join(', ')}.${r.also > 0 ? ` ${r.also} other ${r.also === 1 ? 'thing' : 'things'} on the page changed with it.` : ''}</p><p><button class="go" data-undo>Undo</button><button class="go" data-all>Back to the list</button></p>`
  return true
}

// ---- between the page and here ----
const post = m => frame.contentWindow.postMessage(m, '*')
function push() { trouble = ''; if (ready) { post({ type: 'set', source: js, html }); } }
function flip(to) { on = to; sw.setAttribute('aria-checked', on); post({ type: 'on', on }) }
addEventListener('message', e => {
  const m = e.data; if (e.source !== frame.contentWindow || !m?.xray) return
  if (m.type === 'ready') { ready = true; push() }
  if (m.type === 'trouble') trouble = m.error ? m.error : 'Watched step by step, this page doesn\'t do the same as on its own (' + m.differs + '), so X-ray leaves it alone.'
  if (m.type === 'found') { numbers = m.numbers; if (edited) { legend(); return } overview() }
  if ((m.type === 'found' || m.type === 'size') && m.height) frame.style.setProperty('--h', Math.min(m.height, 4000) + 'px')
  if (m.type === 'pick' && !(edited && Date.now() - edited < 900)) tell(m.i)
  if (m.type === 'edit' && changed(m.r)) edited = Date.now()
})
sw.onclick = () => { edited = null; flip(!on) }
say.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return
  if (b.dataset.i) post({ type: 'pick', i: +b.dataset.i })
  if (b.dataset.line) { to(+b.dataset.line); if (small.matches) pre.scrollIntoView({ block: 'center' }) }
  if ('all' in b.dataset) { edited = null; overview(); say.querySelector('button')?.focus({ preventScroll: true }) }
  if ('undo' in b.dataset) { js = undo.pop() ?? js; edited = null; push() }
  if ('own' in b.dataset) $('#own').click()
})
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { show(b.dataset.tab); paint(at === null ? [] : marksOf(numbers[at])) })
addEventListener('keydown', e => { if (e.key === 'Escape' && !box.open && on) { edited = null; overview() } })

// ---- your own page ----
/** A whole page: its scripts are the program, the rest is the page they run in. */
function split(text) {
  if (!/^\s*</.test(text)) return { js: text, html: '', left: [] }
  const d = new DOMParser().parseFromString(text, 'text/html'), all = [...d.querySelectorAll('script')], mine = all.filter(s => !s.src && /^(|text\/javascript|application\/javascript|module)$/i.test(s.type)), left = all.filter(s => s.src).map(s => s.getAttribute('src'))
  const src = mine.map(s => s.textContent.replace(/^\s*\n|\s+$/g, '')).join('\n\n'), pad = Math.min(...src.split('\n').filter(l => l.trim()).map(l => l.match(/^\s*/)[0].length))
  all.forEach(s => s.remove()); d.querySelectorAll('link').forEach(l => l.remove())
  return { js: pad && pad < 99 ? src.split('\n').map(l => l.slice(pad)).join('\n') : src, html: [...d.head.querySelectorAll('style')].map(s => s.outerHTML).join('\n') + d.body.innerHTML.trim(), left }
}
function load(page) { js = page.js; html = page.html; skipped = page.left || []; undo = []; edited = null; at = null; show(js.trim() ? 'js' : 'html'); pre.scrollTop = 0; push() }
$('#own').onclick = () => { $('.err').hidden = true; box.showModal() }
$('#close').onclick = () => box.close()
$('#back').onclick = () => { box.close(); load(DEMO) }
$('#show').onclick = () => { const t = $('dialog textarea').value; if (!t.trim()) { $('.err').textContent = 'Paste a page or some JavaScript first.'; $('.err').hidden = false; return } box.close(); load(split(t)); if (!on) flip(true) }

const tag = 'script'
js = DEMO.js; html = DEMO.html; overview()
frame.srcdoc = `<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'"><style>${STAGE.css}</style><body></body><${tag}>${STAGE.js}</${tag}>`
