// document.write. A script in a page is run while the page is still being read, and then document.write puts text in the
// page right there. Backwrite runs a program when the page is finished, where the same call would wipe the page, with
// everything in it. So while a program starts, what it writes is read by a parser on the side, piece by piece, as a browser
// does ("<table>" now, its rows later), and what the parser makes is put at the end of the page.
// Written later, from a click or a timer, it wipes the page as always.

/** Writes into `root` as if the page were still being read. `made(x)` tells which node of the page stands for a parsed one. */
export function writer(root) {
  const doc = root.ownerDocument, real = new Map()
  let side = null, watch = null
  const inner = x => x.localName === 'template' && x.content || x
  /** A script in what is written is not run: nothing would be watching it. */
  const copy = x => { if (x.localName !== 'script') return doc.importNode(x, false); const d = doc.createElement('div'); d.innerHTML = '<script></script>'; const s = d.firstChild; for (const a of x.attributes) s.setAttribute(a.name, a.value); s.remove(); return s }
  function place(p) {
    const to = p === side.body ? root : real.get(p) && inner(real.get(p).node); if (!to) return
    let last = null
    for (const c of inner(p).childNodes) {
      let r = real.get(c)
      if (!r) {
        real.set(c, r = { node: copy(c), data: c.data })
        // The program may have moved what stood here.
        const next = last?.parentNode === to ? last.nextSibling : c.nextSibling && real.get(c.nextSibling)?.node
        to.insertBefore(r.node, next?.parentNode === to ? next : null)
        if (c.localName === 'template') watch.observe(c.content, { childList: true, characterData: true, subtree: true })
        place(c)
      }
      last = r.node
    }
  }
  function begin() {
    side = doc.implementation.createHTMLDocument(''); side.open(); side.write('<!DOCTYPE html><html><head></head><body>')
    watch = new (doc.defaultView || globalThis).MutationObserver(() => {})
    watch.observe(side.body, { childList: true, characterData: true, subtree: true })
  }
  return {
    write(text) {
      if (!side) begin()
      side.write(text)
      for (const m of watch.takeRecords()) {
        if (m.type === 'characterData') { const r = real.get(m.target); if (r && m.target.data !== r.data) { r.node.appendData(m.target.data.slice(r.data.length)); r.data = m.target.data } continue }
        for (const n of m.removedNodes) { const r = real.get(n); if (r && n.parentNode !== m.target) { r.node.remove(); real.delete(n) } }
        place(m.target)
      }
    },
    nodes: () => side ? [...side.body.childNodes] : [],
    made: x => real.get(x)?.node,
  }
}

/** Gives a document the same behaviour, for the program without tracing. Returns what takes it away again. */
export function writes(doc, root) {
  const w = writer(root), own = { write: (...a) => w.write(a.join('')), writeln: (...a) => w.write(a.join('') + '\n'), open: () => doc, close: () => {} }
  own.write.root = root
  for (const k of Object.keys(own)) Object.defineProperty(doc, k, { configurable: true, writable: true, value: own[k] })
  return () => { for (const k of Object.keys(own)) delete doc[k] }
}
