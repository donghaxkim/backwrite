// The text of a function. A program may print its own code, or look inside it, and then it has to see what was written and
// not what compile.js made of it.
//
// Every function and class carries, right before its last }, a note that says where it stands in which program. The language
// itself turns functions into text in too many places to catch (`f + ''`, /this/.test(f), names[f]...), but always by asking
// Function.prototype.toString. So while a program is alive, that is replaced by one which answers from the note. It gives the
// same answers for everything else, itself included, and goes away when the last program is disposed.
const FP = Function.prototype, native = FP.toString
/** The text a function really has, notes and all. */
export const rawText = f => Reflect.apply(native, f, [])

// Two copies of this file may be on one page, so each signs its notes.
const SIGN = '@' + Math.random().toString(36).slice(2, 8) + ':', NOTE = new RegExp(`/\\*${SIGN}(\\d+):(\\d+)-(\\d+)\\*/\\}$`)
const homes = new Map(); let last = 0
/** A program that is about to be compiled. Who runs it keeps this; its functions can be read for as long as that is so. */
export function home(source) {
  for (const [id, ref] of last % 50 ? [] : homes) if (!ref.deref()) homes.delete(id)
  const h = { id: ++last, source }; homes.set(h.id, new WeakRef(h)); return h
}
export const noteFor = (h, start, end) => `/*${SIGN}${h.id}:${start}-${end}*/`
const spot = text => { const m = NOTE.exec(text.slice(-90)), h = m && homes.get(+m[1])?.deref(); return h ? { home: h, start: +m[2], end: +m[3] } : null }
/** Where a function of a program is written: { home, start, end }. Null for all others. */
export const written = f => typeof f === 'function' ? spot(rawText(f)) : null

/** Functions made by Backwrite that take the place of another one, and read like it. */
const stands = new WeakMap(), BOUND = FP.bind.call(() => {})
export const standFor = (f, g) => { stands.set(f, g); return f }
export const asBound = f => standFor(f, BOUND)

const alive = new Set(); let before = null, inside = false
const posed = { toString() {
  // Something on the page may have wrapped this one, and be what is asked here.
  if (inside) return Reflect.apply(native, this, arguments)
  inside = true
  try {
    const was = before?.value ?? native, f = this === posed ? was : stands.get(this) ?? this
    const text = Reflect.apply(was, f, arguments), at = typeof text === 'string' && spot(text)
    return at ? at.home.source.slice(at.start, at.end) : text
  } finally { inside = false }
} }.toString

const now = () => Object.getOwnPropertyDescriptor(FP, 'toString')
/** Until what this returns is called, functions show the text they were written with. */
export function pose() {
  const own = {}, d = now()
  if (!d || typeof d.value !== 'function' || !d.configurable && !d.writable) return () => {}
  if (!alive.size) before = d
  // A program starts with the function as it is on a new page, whatever another one did to it.
  if (d.value !== posed && (!alive.size || written(d.value))) Object.defineProperty(FP, 'toString', { ...before, value: posed })
  alive.add(own)
  return () => {
    if (!alive.delete(own) || alive.size) return
    const d = now(), was = before; before = null
    // What the program put there goes with it. What the page put there meanwhile is not ours to remove.
    if (d?.value === posed || written(d?.value)) Object.defineProperty(FP, 'toString', was)
  }
}
export const posing = f => { const end = pose(); try { return f() } finally { end() } }
/** Run `f`, which may put something else there, and put back what was there. */
export function apart(f) {
  const end = pose(), d = now()
  try { if (d?.configurable && alive.size) Object.defineProperty(FP, 'toString', { ...d, value: posed }); return f() } finally { try { Object.defineProperty(FP, 'toString', d) } catch {} end() }
}
