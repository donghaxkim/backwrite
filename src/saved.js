// Saved data: localStorage and sessionStorage.
//
// An edit runs the program again from the start, and many pages begin by saving their own defaults and later prefer
// the saved copy: `JSON.parse(localStorage.getItem("cats")) || ["Food", "Rent"]`. The second run would then read back
// what the first one saved, and no change to the code would ever show. So before a run, what the last run saved while
// starting up is taken back, unless something has changed it since: what a person did on the page stays.
//
// The plain program (to check that tracing changes nothing) and the labelled one (to explain a refusal) run beside the
// real page. They get a copy of what was saved before the run, and never touch the real thing.
import { u } from './runtime.js'

const NAMES = ['localStorage', 'sessionStorage']
/** Reached some other way than by its own name, saved data can't be replaced by a copy. */
export const REACHED = /\.\s*(local|session)Storage\b|\[\s*['"`](local|session)Storage/

/** Something that behaves like localStorage, starting with these entries. */
export function storage(entries = []) {
  const m = new Map(entries), text = x => String(u(x))
  const api = { getItem: k => m.get(text(k)) ?? null, setItem: (k, v) => { m.set(text(k), text(v)) }, removeItem: k => { m.delete(text(k)) }, clear: () => m.clear(), key: i => [...m.keys()][u(i)] ?? null }
  const own = k => typeof k === 'string' && !(k in api) && k !== 'length'
  return new Proxy(Object.create({}, Object.fromEntries(Object.entries(api).map(([k, value]) => [k, { value, writable: true, configurable: true }]))), {
    get: (t, k) => k === 'length' ? m.size : own(k) && m.has(k) ? m.get(k) : Reflect.get(t, k),
    set: (t, k, v) => own(k) ? (m.set(k, text(v)), true) : Reflect.set(t, k, v),
    has: (t, k) => own(k) && m.has(k) || k === 'length' || Reflect.has(t, k),
    deleteProperty: (t, k) => own(k) ? (m.delete(k), true) : Reflect.deleteProperty(t, k),
    ownKeys: () => [...m.keys()],
    getOwnPropertyDescriptor: (t, k) => own(k) && m.has(k) ? { value: m.get(k), writable: true, enumerable: true, configurable: true } : undefined,
  })
}

const read = s => { const m = new Map(); for (let i = 0; i < s.length; i++) { const k = s.key(i); m.set(k, s.getItem(k)) } return m }

/** Follows the saved data of a page from run to run. */
export function savedData(win) {
  const all = NAMES.map(name => { try { const s = win[name]; return s && typeof s.key === 'function' ? { name, s, before: new Map(), after: null } : null } catch { return null } }).filter(Boolean)
  let on = false
  const each = f => { for (const x of all) try { f(x) } catch {} }
  return {
    /** Before a run: take back what the last one saved by itself. */
    rewind: source => each(x => {
      if (!(on = /Storage\b/.test(source)) && !x.after) return
      const now = read(x.s)
      if (x.after) for (const k of new Set([...x.before.keys(), ...x.after.keys()])) {
        const was = x.before.get(k), left = x.after.get(k)
        if (left !== was && now.get(k) === left) was === undefined ? x.s.removeItem(k) : x.s.setItem(k, was)
      }
      x.before = read(x.s); x.after = null
    }),
    /** After a run: remember what it saved. */
    note: () => on && each(x => { x.after = read(x.s) }),
    /** Was anything there before the last run? */
    get held() { return all.some(x => x.before.size > 0) },
    /** Stand-ins holding what was saved before the last run, or nothing. */
    copies: empty => Object.fromEntries(all.map(x => [x.name, storage(empty ? [] : x.before)])),
  }
}
