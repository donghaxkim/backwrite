// Several traced numbers at once, as a list of plain steps that can be worked out again with other values, together with how
// fast each of them changes when a number in the source does (reverse differentiation). A position after 200 turns of a
// loop is some thousand steps, which takes a few microseconds.
import { N, OPS, flat } from './runtime.js'
import { textSource } from './solve.js'
import { isLetter } from './letters.js'
import { spend } from './budget.js'

const CODE = { '+': 1, '-': 2, '*': 3, '/': 4, neg: 5, sin: 6, cos: 7, sqrt: 8, '**': 9, '%': 10, max: 11, min: 12, abs: 13, round: 14, floor: 14, ceil: 14, trunc: 14, fround: 14, 'Date.at': 14, exp: 15, log: 16, atan2: 17, tan: 18 }
const ANY = 30
/** Where a number written inside a text begins: "120" in "40,120" is at 3. */
const spot = n => { const p = flat(n.str)[0]; return p?.t === 'sub' ? p.s : 0 }
/** A name for a number in the source that is the same in every run: its place in the list of literals, and in its text. */
export const nameOf = leaf => leaf.t === 'lit' ? leaf.id + '' : (textSource(leaf.str)?.id ?? '?') + ':' + spot(leaf)
const isLeaf = n => n.t === 'lit' ? typeof n.v === 'number' : n.t === 'parse' && typeof n.v === 'number' && Number.isFinite(n.v) && !!textSource(n.str)

/** The numeric inputs of a step, and how to work it out from them. Null for one that is taken as it is. */
function stepOf(n) {
  if (n.t === 'op') { const { args } = n; return args.every(a => typeof u(a) === 'number') ? { args, f: OPS[n.op], code: CODE[n.op] ?? ANY } : null }
  if (n.t === 'parse') { const p = flat(n.str), at = p.findIndex(x => x.t === 'fmt'); if (at < 0 || p.some((x, i) => i !== at && x.t !== 'k' && x.t !== 'lit') || typeof p[at].num.v !== 'number') return null; const a = p.slice(0, at).map(x => x.v).join(''), b = p.slice(at + 1).map(x => x.v).join(''); return { args: [p[at].num], f: v => n.f(a + p[at].f(v) + b), code: ANY } }
  if (n.t === 'pick' && typeof n.args[1]?.v === 'number') return { args: [n.args[1]], f: v => v, code: 14 }
  if (n.t === 'fn' && n.args.some(a => typeof a.v === 'number')) { const on = n.args.filter(a => typeof a.v === 'number'); return { args: on, f: (...v) => { let i = 0; return n.f(...n.args.map(a => typeof a.v === 'number' ? v[i++] : a.v)) }, code: ANY } }
  return null
}
const u = x => x instanceof N ? x.v : x

export class Tape {
  /** `roots` are traced numbers. */
  constructor(roots) {
    const at = new Map(), names = new Map(), code = [], a = [], b = [], fs = [], more = [], first = [], leaves = []
    this.names = names; this.leaves = leaves
    const slot = (c, x, y, v, f, list) => { code.push(c); a.push(x); b.push(y); first.push(v); fs.push(f); more.push(list); return code.length - 1 }
    const consts = new Map(), fixed = v => { let i = consts.get(v); if (i === undefined) consts.set(v, i = slot(0, 0, 0, v)); return i }
    // `dep` slots are those that a number in the source can move.
    const dep = this.dep = []
    const visit = root => {
      const stack = [[root, null, 0]]
      while (stack.length) {
        const top = stack[stack.length - 1], n = top[0]
        if (at.has(n)) { stack.pop(); continue }
        if (top[1] === null) {
          if (isLeaf(n) && !isLetter(n)) { const k = nameOf(n); let i = names.get(k); if (i === undefined) { names.set(k, i = slot(0, 0, 0, n.v)); dep[i] = true; leaves.push({ name: k, leaf: n, slot: i }) } at.set(n, i); stack.pop(); continue }
          top[1] = stepOf(n); if (!top[1]) { at.set(n, fixed(n.v)); stack.pop(); continue }
        }
        const s = top[1], args = s.args
        while (top[2] < args.length && (!(args[top[2]] instanceof N) || at.has(args[top[2]]))) top[2]++
        if (top[2] < args.length) { stack.push([args[top[2]], null, 0]); continue }
        stack.pop()
        const ins = args.map(x => x instanceof N ? at.get(x) : fixed(x))
        if (!ins.some(i => dep[i])) { at.set(n, fixed(n.v)); continue }
        const two = args.length <= 2 && s.code !== ANY, i = slot(two ? s.code : ANY, ins[0], ins[1] ?? -1, n.v, s.f, two ? null : ins)
        dep[i] = true; at.set(n, i)
      }
    }
    for (const r of roots) visit(r)
    spend(code.length)
    this.roots = roots.map(r => at.get(r)); this.n = code.length
    this.code = Uint8Array.from(code); this.a = Int32Array.from(a); this.b = Int32Array.from(b); this.fs = fs; this.more = more
    this.val = Float64Array.from(first); this.adj = new Float64Array(this.n); this.first = Float64Array.from(first)
  }
  /** Works everything out anew. `slots` are the places of the numbers that are given in `x`; the others stay as they are. */
  run(slots, x) {
    const { code, a, b, fs, more, val, n } = this
    for (let i = 0; i < slots.length; i++) val[slots[i]] = x[i]
    for (let i = 0; i < n; i++) {
      const c = code[i]; if (c === 0) continue
      const p = val[a[i]]
      switch (c) {
        case 1: val[i] = p + val[b[i]]; break
        case 2: val[i] = p - val[b[i]]; break
        case 3: val[i] = p * val[b[i]]; break
        case 4: val[i] = p / val[b[i]]; break
        case 5: val[i] = -p; break
        case 6: val[i] = Math.sin(p); break
        case 7: val[i] = Math.cos(p); break
        case ANY: { let v; try { v = fs[i](...more[i].map(k => val[k])) } catch { v = NaN } val[i] = typeof v === 'number' ? v : NaN; break }
        default: val[i] = b[i] < 0 ? fs[i](p) : fs[i](p, val[b[i]])
      }
    }
    spend(n >> 3)
    return this.roots.map(r => val[r])
  }
  reset() { this.val.set(this.first) }
  /** How root number `g` moves with each of `slots`, where `run` was last. */
  slope(g, slots) {
    const { code, a, b, fs, more, val, adj, dep } = this, top = this.roots[g]
    adj.fill(0, 0, top + 1); adj[top] = 1
    for (let i = top; i >= 0; i--) {
      const d = adj[i], c = code[i]; if (d === 0 || c === 0) continue
      const x = a[i], y = b[i], p = val[x], q = y < 0 ? 0 : val[y]
      switch (c) {
        case 1: adj[x] += d; adj[y] += d; break
        case 2: adj[x] += d; adj[y] -= d; break
        case 3: adj[x] += d * q; adj[y] += d * p; break
        case 4: adj[x] += d / q; adj[y] -= d * p / (q * q); break
        case 5: adj[x] -= d; break
        case 6: adj[x] += d * Math.cos(p); break
        case 7: adj[x] -= d * Math.sin(p); break
        case 8: adj[x] += d * 0.5 / (val[i] || 1e-9); break
        case 9: if (dep[x]) adj[x] += d * q * p ** (q - 1); if (dep[y] && p > 0) adj[y] += d * val[i] * Math.log(p); break
        case 10: adj[x] += d; adj[y] -= d * Math.trunc(p / q); break
        case 11: case 12: adj[val[i] === p ? x : y] += d; break
        case 13: adj[x] += p < 0 ? -d : d; break
        case 14: adj[x] += d; break
        case 15: adj[x] += d * val[i]; break
        case 16: adj[x] += d / p; break
        case 17: { const r = p * p + q * q || 1e-9; adj[x] += d * q / r; adj[y] -= d * p / r; break }
        case 18: adj[x] += d * (1 + val[i] * val[i]); break
        default: { // measured, over a step wide enough to see past rounding
          const l = more[i] || (y < 0 ? [x] : [x, y]), v = l.map(k => val[k])
          for (let j = 0; j < l.length; j++) if (dep[l[j]]) { const h = Math.max(Math.abs(v[j]) * 1e-3, 1e-3) * (Number.isInteger(val[i]) ? 1e3 : 1), at = z => { const w = [...v]; w[j] = z; try { return Number(fs[i](...w)) } catch { return NaN } }, s = (at(v[j] + h) - at(v[j] - h)) / (2 * h); if (Number.isFinite(s)) adj[l[j]] += d * s }
        }
      }
    }
    return slots.map(s => s <= top ? adj[s] : 0)
  }
  /** For numbers that are angles: how much of a radian one of it is (1, or pi / 180). An angle goes into every sine that it
   *  reaches in the same measure, which a speed of turning does not. */
  angles() {
    const { code, a, dep, leaves } = this, all = []; for (let i = 0; i < this.n; i++) if ((code[i] === 6 || code[i] === 7 || code[i] === 18) && dep[a[i]]) all.push(a[i])
    const some = all.length <= 8 ? all : Array.from({ length: 8 }, (_, i) => all[Math.floor(i * (all.length - 1) / 7)]), out = new Map(), odd = new Set(), roots = this.roots; if (!some.length) return out
    this.reset(); this.roots = some
    some.forEach((_, i) => { const d = this.slope(i, leaves.map(l => l.slot)); leaves.forEach((l, j) => { const x = Math.abs(d[j]); if (!x) return; if (out.has(l.name) && Math.abs(out.get(l.name) - x) > 1e-9 * x) odd.add(l.name); out.set(l.name, x) }) })
    this.roots = roots; for (const n of odd) out.delete(n)
    // One step alone says little: speed * time looks like an angle in a single frame.
    for (const [n, x] of out) if (Math.abs(x - 1) > 1e-9 && Math.abs(x - Math.PI / 180) > 1e-9) out.delete(n)
    return out
  }
}
