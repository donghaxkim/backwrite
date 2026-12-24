// Numbers kept as bytes: typed arrays, DataView and Atomics over an ArrayBuffer.
//
// What is remembered is not "this array holds that number" but "these bytes were written from that number", beside the
// buffer. So it makes no difference which view wrote them and which one reads them. A read of the very bytes that one
// number was written to gives that number. Any other read (one byte of a number, two bytes as one number) is worked out
// again from everything written there. What the browser read is always what the program gets: the trail is only added when
// it leads to exactly that value.
import { N, mk, u } from './runtime.js'

const KINDS = { Int8: 1, Uint8: 1, Uint8Clamped: 1, Int16: 2, Uint16: 2, Int32: 4, Uint32: 4, Float16: 2, Float32: 4, Float64: 8, BigInt64: 8, BigUint64: 8 }
const LIMITS = { Int8: [-128, 127], Uint8: [0, 255], Uint8Clamped: [0, 255], Int16: [-32768, 32767], Uint16: [0, 65535], Int32: [-2147483648, 2147483647], Uint32: [0, 4294967295], BigInt64: [-(2n ** 63n), 2n ** 63n - 1n], BigUint64: [0n, 2n ** 64n - 1n] }
const pad = new DataView(new ArrayBuffer(8)), room = new Uint8Array(pad.buffer), clamped = new Uint8ClampedArray(1)
/** This computer's own order of bytes, which typed arrays use. */
export const LOW = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1
function store(kind, x, low) { if (kind === 'Uint8Clamped') { clamped[0] = x; room[0] = clamped[0] } else pad['set' + kind](0, x, low) }
const fetch = (kind, low) => pad['get' + (kind === 'Uint8Clamped' ? 'Uint8' : kind)](0, low)
const FITS = Object.fromEntries(Object.keys(KINDS).map(k => [k, x => { store(k, x); return fetch(k) }]))
export const kindOf = name => name?.replace('Array', '')

/** `tells`: note which numbers fit, to be able to say why one doesn't. */
export function createBytes(tells) {
  const notes = new WeakMap() // buffer -> { at: [what was written from this byte on], one: the size they all have }
  const sound = (kind, n) => n instanceof N && typeof n.v === (kind.startsWith('Big') ? 'bigint' : 'number')
  function write(buf, i, kind, low, n) {
    let s = notes.get(buf); const good = sound(kind, n), size = KINDS[kind]
    if (!good && !s) return
    if (!s) notes.set(buf, s = { at: [], one: size })
    if (s.one !== size || i % size) { s.one = 0; for (let j = Math.max(i - 7, 0); j < i + size; j++) { const r = s.at[j]; if (r && j + r.size > i) delete s.at[j] } }
    if (good) s.at[i] = { n, i, kind, low, size }; else delete s.at[i]
  }
  function read(buf, i, kind, low, v) {
    const s = notes.get(buf); if (!s) return v
    const size = KINDS[kind], r = s.at[i]
    if (r && r.size === size && r.kind === kind && (size === 1 || r.low === low)) {
      const same = Object.is(r.n.v, v)
      if (!same && !Object.is(FITS[kind](r.n.v), v)) return v
      if (same && !tells) return r.n
      return r.out?.v === v ? r.out : r.out = mk('fn', v, { args: [r.n], f: FITS[kind], fits: LIMITS[kind], kind })
    }
    const all = []
    if (s.one === size && i % size === 0) { if (r) all.push(r) } else for (let j = Math.max(i - 7, 0); j < i + size; j++) { const r = s.at[j]; if (r && j + r.size > i) all.push(r) }
    if (!all.length) return v
    const base = new Uint8Array(buf, i, size).slice()
    const f = (...xs) => {
      const out = base.slice()
      all.forEach((r, k) => { store(r.kind, xs[k], r.low); for (let j = 0; j < r.size; j++) { const to = r.i + j - i; if (to >= 0 && to < size) out[to] = room[j] } })
      room.set(out); return fetch(kind, low)
    }
    return Object.is(f(...all.map(r => r.n.v)), v) ? mk('fn', v, { args: all.map(r => r.n), f }) : v
  }
  return {
    write, read, has: buf => notes.has(buf), forget: buf => notes.delete(buf),
    /** A new buffer that starts with a copy of these bytes. */
    copy(from, start, to) { const s = notes.get(from); if (s) for (const r of s.at) if (r && r.i >= start && r.i + r.size <= start + to.byteLength) write(to, r.i - start, r.kind, r.low, r.n) },
  }
}

/** The program's own ways to bytes that aren't an index: DataView, Atomics, a slice of a buffer, and text as UTF-8. */
export function byteMethods({ G, def, plain, bytes, put, at, invoke, letter, code, op, cat }) {
  const DV = DataView.prototype, has = x => x instanceof N, index = x => Math.trunc(u(x)) || 0
  for (const kind of Object.keys(KINDS)) if (DV['set' + kind]) {
    def(DV, 'set' + kind, (self, a, s, f) => { f.apply(self, a.map(plain)); if (has(a[1]) || bytes.has(self.buffer)) bytes.write(self.buffer, self.byteOffset + index(a[0]), kind, !!u(a[2]), a[1]) })
    def(DV, 'get' + kind, (self, a, s, f) => { const v = f.apply(self, a.map(plain)); return bytes.has(self.buffer) ? bytes.read(self.buffer, self.byteOffset + index(a[0]), kind, !!u(a[1]), v) : v })
  }
  for (const C of [G.ArrayBuffer, G.SharedArrayBuffer]) def(C?.prototype, 'slice', (self, a, s, f) => { const r = f.apply(self, a.map(plain)), i = index(a[0]); bytes.copy(self, i < 0 ? Math.max(self.byteLength + i, 0) : i, r); return r })
  if (typeof Atomics === 'object') {
    const how = { add: '+', sub: '-', and: '&', or: '|', xor: '^' }
    def(Atomics, 'load', (self, a, s, f) => { const v = f.apply(self, a.map(plain)), n = at(a[0], index(a[1])); return u(n) === v ? n : v })
    def(Atomics, 'store', (self, a, s, f) => { const v = f.apply(self, a.map(plain)); put(a[0], index(a[1]), a[2]); return has(a[2]) && a[2].v === v ? a[2] : v })
    def(Atomics, 'add sub and or xor exchange compareExchange', (self, a, s, f, k) => {
      const i = index(a[1]), old = at(a[0], i), v = f.apply(self, a.map(plain))
      if (k === 'compareExchange') { if (v === plain(a[2])) put(a[0], i, a[3]) } else put(a[0], i, k === 'exchange' ? a[2] : op(how[k], old, a[2]))
      return u(old) === v ? old : v
    })
  }
  // Letters of one byte. A longer one is left as it is.
  def(G.TextEncoder?.prototype, 'encode', (self, a, s, f) => {
    const r = f.apply(self, a.map(plain)), n = a[0]; if (!has(n) || typeof n.v !== 'string' || r.length > 1e4) return r
    let i = 0, k = 0; for (const c of n.v) { const x = c.codePointAt(0); if (x < 128) { const l = code(n, i, x); if (l) put(r, k, l) } i += c.length; k += x < 128 ? 1 : x < 2048 ? 2 : x < 65536 ? 3 : 4 }
    return r
  })
  def(G.TextDecoder?.prototype, 'decode', (self, a, s, f) => {
    const r = f.apply(self, a.map(plain)), o = a[0], view = ArrayBuffer.isView(o)
    if (self.encoding !== 'utf-8' || !o || !bytes.has(view ? o.buffer : o) || o.byteLength > 1e4) return r
    const from = new Uint8Array(view ? o.buffer : o, view ? o.byteOffset : 0, o.byteLength), out = []; let k = from[0] === 0xef && from[1] === 0xbb && from[2] === 0xbf && !self.ignoreBOM ? 3 : 0
    for (const c of r) { const x = c.codePointAt(0), n = x < 128 && at(from, k); out.push(has(n) && n.v === x ? letter(n) : c); k += x < 128 ? 1 : x < 2048 ? 2 : x < 65536 ? 3 : 4 }
    const all = out.some(has) && cat(out); return all && all.v === r ? all : r
  })
}
