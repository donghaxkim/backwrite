// Selecting a row on the page. A click on a shape selects it; Delete removes it, Ctrl or Cmd+D copies it.
import './structure.js'

export function selection({ win, doc, root, opts, finish, typing, busy = () => false, program }) {
  let now = null, press = null, boxes = []
  const color = opts.color || '#e8590c'
  const path = el => { const p = []; for (; el && el !== root; el = el.parentNode) p.unshift([...(el.parentNode?.children || [])].indexOf(el)); return el ? p : null }
  const follow = p => p.reduce((e, i) => e?.children[i], root)

  // ---- the outline ----
  const middle = r => [(r.left + r.right) / 2, (r.top + r.bottom) / 2]
  function draw() {
    let rects = now ? now.els.filter(e => e.isConnected).map(e => e.getBoundingClientRect()) : []
    if (rects.length > 1) {
      const all = { left: Math.min(...rects.map(r => r.left)), top: Math.min(...rects.map(r => r.top)), right: Math.max(...rects.map(r => r.right)), bottom: Math.max(...rects.map(r => r.bottom)) }
      // One frame around all the pieces, unless it would swallow something that is not selected.
      const near = [...now.els[0].parentNode.children].filter(e => !now.els.includes(e) && now.els.some(m => m.localName === e.localName))
      if (!near.some(e => { const [x, y] = middle(e.getBoundingClientRect()); return x > all.left && x < all.right && y > all.top && y < all.bottom })) rects = [all]
    }
    while (boxes.length > rects.length) boxes.pop().remove()
    rects.forEach((r, i) => {
      let b = boxes[i]
      if (!b) { b = boxes[i] = doc.createElement('div'); b.setAttribute('data-backwrite', 'selected'); doc.documentElement.append(b) }
      const m = 6
      b.style.cssText = `position:fixed;pointer-events:none;z-index:2147483645;box-sizing:border-box;border-radius:6px;border:2.5px ${now.item ? 'solid' : 'dashed'} ${color};background:color-mix(in srgb, ${color} 9%, transparent);opacity:${now.quiet ? 0.45 : 1};left:${r.left - m}px;top:${r.top - m}px;width:${r.right - r.left + 2 * m}px;height:${r.bottom - r.top + 2 * m}px`
    })
  }
  function tell() { const i = now?.item; opts.onSelect?.(now && { ok: !!i, typing: !!now.quiet, label: i?.label, line: i?.line, start: i?.start, end: i?.end, text: i?.text, reason: now.reason }) }
  function set(next) { if (!next && !now) return; now = next; draw(); tell() }
  const clear = () => set(null)

  function select(el, quiet) {
    if (!el || !root.contains(el) || el === root) { clear(); return null }
    const p = program(), item = p.item(el)
    if (item.ok) set({ el, path: path(el), els: item.els, item, quiet })
    // Something drawn by the code but not from a list: show it is selected, and say why on Delete.
    else if (!quiet && [...p.outputs.values()].some(o => o.el === el && o.kind !== 'text')) set({ el, path: path(el), els: [el], item: null, reason: item.reason })
    else clear()
    return now && now.item
  }
  /** After a rerun the page is new, so find the same spot again. */
  function refresh() { if (!now || now.el.isConnected) return; const el = follow(now.path), q = now.quiet; now = null; if (el) select(el, q); if (!now) { draw(); tell() } }

  function act(kind) {
    if (!now || busy()) return null
    const from = program().source, r = now.item ? program()[kind](now.item) : { ok: false, reason: now.reason }
    if (r.ok) set(null)
    finish(r, { from, structure: r.structure, also: r.also || 0, changes: [] })
    if (r.ok && kind === 'duplicate' && r.at) select(follow(r.at))
    return r
  }
  /** Move to the next row on the page (or the previous one). Works from the keyboard and by touch. */
  function next(step = 1) {
    refresh()
    const all = [...root.querySelectorAll('*')], mine = now ? now.els : []
    const inMine = e => mine.some(m => m === e || m.contains(e) || e.contains(m))
    let i = now ? step > 0 ? Math.max(...mine.map(m => all.indexOf(m))) : Math.min(...mine.map(m => all.indexOf(m))) : step > 0 ? -1 : all.length
    for (let n = 0; n < 400; n++) {
      i += step; if (i < 0 || i >= all.length) break
      if (inMine(all[i])) continue
      const item = program().item(all[i])
      if (item.ok && !item.els.some(e => mine.includes(e))) { set({ el: all[i], path: path(all[i]), els: item.els, item }); item.els[0]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); draw(); return item }
    }
    if (!now) opts.onSelect?.({ ok: false, reason: 'There are no rows from a list on this page.' })
    return now && now.item
  }

  // ---- mouse, touch and keys ----
  const ours = e => e.target.closest?.('[data-backwrite]')
  function down(e) { if (e.button || ours(e)) return; press = { x: e.clientX, y: e.clientY, el: e.target }; clear() }
  function up(e) {
    const p = press; press = null
    if (!p || e.type !== 'pointerup' || Math.hypot(e.clientX - p.x, e.clientY - p.y) >= 4) return
    const el = p.el.isConnected ? p.el : doc.elementFromPoint(p.x, p.y)
    if (typing()) select(el, true)
    else { select(el); if (now) win.focus() }
  }
  const field = el => el && (/^(input|textarea|select)$/i.test(el.localName) || el.isContentEditable)
  function key(e) {
    if (typing()) {
      // Leaving the text box with Escape keeps the row selected, as in a spreadsheet. Enter lets go of it.
      if (now && e.target === typing()) { if (e.key === 'Enter') clear(); if (e.key === 'Escape') set({ ...now, quiet: false }) }
      return
    }
    if (!now || now.quiet || field(e.target)) return
    const mod = e.ctrlKey || e.metaKey, plain = !mod && !e.altKey
    const go = plain && e.key === 'Escape' ? clear : plain && (e.key === 'Delete' || e.key === 'Backspace') ? () => act('remove')
      : mod && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'd' ? () => act('duplicate')
      : plain && /^Arrow(Right|Down)$/.test(e.key) ? () => next(1) : plain && /^Arrow(Left|Up)$/.test(e.key) ? () => next(-1) : null
    if (!go) return
    e.preventDefault(); e.stopPropagation()
    if (!e.repeat || /^Arrow/.test(e.key)) go()
  }
  const on = [[doc, 'pointerdown', down], [doc, 'pointerup', up], [doc, 'pointercancel', up], [doc, 'keydown', key], [doc, 'scroll', draw], [win, 'resize', draw]]
  for (const [t, k, f] of on) t.addEventListener(k, f, true)
  return { select, next, clear, refresh, remove: () => act('remove'), duplicate: () => act('duplicate'), destroy() { clear(); for (const [t, k, f] of on) t.removeEventListener(k, f, true) } }
}
