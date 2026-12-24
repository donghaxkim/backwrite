// How long programs take with every step followed, and how long they take by themselves.
// Usage: node test/bench.mjs [part of a name] [src folder of another version, to compare with]
const [, , only = '', other] = process.argv
export const PROGRAMS = {
  // Maps with text keys, small lists taken apart, a sum in the middle.
  maps: `const R = [[0, 1], [1, 0], [0, -1], [-1, 0]], N = 9, states = new Set(); for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) states.add(x + "," + y);
const go = (s, [dx, dy]) => { const [x, y] = s.split(",").map(Number), t = \`\${x + dx},\${y + dy}\`; return states.has(t) ? t : s; };
const T = new Map(); for (const s of states) T.set(s, new Map(R.map((d, i) => [i, [[0.8, go(s, d)], [0.1, go(s, R[(i + 1) % 4])], [0.1, go(s, R[(i + 3) % 4])]]])));
let U = new Map([...states].map(s => [s, 0])); for (let k = 0; k < 90; k++) { const V = new Map(U); let delta = 0; for (const s of states) { let best = -Infinity; for (const a of T.get(s).keys()) { let sum = 0; for (const [p, t] of T.get(s).get(a)) sum += p * V.get(t); if (sum > best) best = sum; } U.set(s, (s === "8,8" ? 1 : -0.04) + 0.9 * best); delta = Math.max(delta, Math.abs(U.get(s) - V.get(s))); } if (delta < 1e-9) break; }
console.log(U.get("0,0"));`,
  // Lists turned into text to be compared.
  keys: `const moves = [[-1, 0], [0, -1], [1, 0], [0, 1]], inside = ([x, y]) => x >= 1 && x <= 3 && y >= 1 && y <= 3; let n = 0;
for (let b = 0; b < 700; b++) { const walls = new Set([[[1, 1], [1, 2]], [[2, 2], [b % 3 + 1, 2]]].map(e => e.map(String).sort().join("|"))); let c = [3, 3]; const seen = new Set([String(c)]);
  const legal = ([x, y]) => moves.filter(([dx, dy]) => inside([x + dx, y + dy]) && !walls.has([[x, y], [x + dx, y + dy]].map(String).sort().join("|"))).map(String).join(" ");
  for (let i = 0; i < 6; i++) { const next = moves.filter(m => legal(c).split(" ").includes(String(m))).map(([dx, dy]) => [c[0] + dx, c[1] + dy]).filter(m => !seen.has(String(m))); if (!next.length) break; c = next[0]; seen.add(String(c)); n++; } }
console.log(n);`,
  queens: `let n = 0; const N = 8, cols = []; const ok = (r, c) => { for (let i = 0; i < r; i++) if (cols[i] === c || Math.abs(cols[i] - c) === r - i) return false; return true; }; const put = r => { if (r === N) { n++; return; } for (let c = 0; c < N; c++) if (ok(r, c)) { cols[r] = c; put(r + 1); } }; put(0); put(0); console.log(n);`,
  heap: `class Heap { constructor() { this.a = []; } push(x) { const a = this.a; a.push(x); let i = a.length - 1; while (i > 0) { const p = i - 1 >> 1; if (a[p].cost <= a[i].cost) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } } pop() { const a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { let l = 2 * i + 1, m = i; if (l < a.length && a[l].cost < a[m].cost) m = l; if (l + 1 < a.length && a[l + 1].cost < a[m].cost) m = l + 1; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return top; } get size() { return this.a.length; } }
const h = new Heap(); let s = 7; for (let i = 0; i < 12000; i++) { s = (s * 31 + 11) % 10007; h.push({ cost: s, id: i }); } let out = 0; while (h.size) out = (out * 3 + h.pop().cost) % 1009; console.log(out);`,
  matrix: `const n = 60, A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i * 0.5 + j)), B = A.map(r => r.map(x => x - 3)); const C = []; for (let i = 0; i < n; i++) { C.push([]); for (let j = 0; j < n; j++) { let s = 0; for (let k = 0; k < n; k++) s += A[i][k] * B[k][j]; C[i][j] = s; } } console.log(C[3][4], C[n - 1][n - 1]);`,
  sieve: `const N = 200000, p = new Array(N + 1).fill(true); for (let i = 2; i * i <= N; i++) if (p[i]) for (let j = i * i; j <= N; j += i) p[j] = false; let c = 0; for (let i = 2; i <= N; i++) if (p[i]) c++; console.log(c);`,
  sorting: `const names = ["ann", "bob", "cid", "dan"], rows = []; let s = 3; for (let i = 0; i < 6000; i++) { s = (s * 97 + 13) % 9973; rows.push({ name: names[s % 4], n: s, i }); } rows.sort((a, b) => a.n - b.n || a.i - b.i); const by = {}; for (const r of rows) (by[r.name] ||= []).push(r.n); console.log(Object.entries(by).map(([k, v]) => k + ":" + v.reduce((a, b) => a + b, 0)).join(), [...rows].sort((a, b) => a.name.localeCompare(b.name) || b.n - a.n)[5].n);`,
  words: `const text = "the quick brown fox jumps over the lazy dog and runs away from the bear ".repeat(120), count = {}; for (const w of text.split(/\\s+/)) if (w) count[w] = (count[w] || 0) + 1; let up = ""; for (let i = 0; i < text.length; i++) { const c = text[i]; up += c >= "a" && c <= "m" ? c.toUpperCase() : c; } let h = 0; for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0; console.log(JSON.stringify(count).length, up.slice(0, 40), h);`,
  recursion: `const fib = n => n < 2 ? n : fib(n - 1) + fib(n - 2); console.log(fib(24)); const hanoi = (n, a, b, c) => n === 0 ? 0 : hanoi(n - 1, a, c, b) + 1 + hanoi(n - 1, c, b, a); console.log(hanoi(15, "A", "B", "C"));`,
  chains: `let total = 0; for (let k = 0; k < 60; k++) { const xs = Array.from({ length: 300 }, (_, i) => i + k); total += xs.filter(x => x % 3 === 0).map(x => ({ x, y: x * 2 })).reduce((s, { x, y }) => s + x * y, 0) % 1000; } console.log(total);`,
  life: `let g = Array.from({ length: 40 }, (_, y) => Array.from({ length: 40 }, (_, x) => (x * 7 + y * 13) % 5 === 0 ? 1 : 0)); for (let k = 0; k < 12; k++) g = g.map((r, y) => r.map((c, x) => { let n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) n += g[y + dy]?.[x + dx] ?? 0; return n === 3 || c && n === 2 ? 1 : 0; })); console.log(g.flat().reduce((a, b) => a + b));`,
  search: `class Node { constructor(state, parent, cost) { this.state = state; this.parent = parent; this.cost = cost; } expand() { return next(this.state).map(s => new Node(s, this, this.cost + 1)); } }
const next = s => { const i = s.indexOf("_"), out = []; for (const d of [-3, 3, -1, 1]) { const j = i + d; if (j < 0 || j > 8 || Math.abs(d) === 1 && Math.floor(i / 3) !== Math.floor(j / 3)) continue; const a = [...s]; [a[i], a[j]] = [a[j], a[i]]; out.push(a.join("")); } return out; };
const seen = new Set(["1234567_8"]), q = [new Node("1234567_8", null, 0)]; let last; for (let h = 0; h < q.length && seen.size < 5000; h++) for (const c of q[h].expand()) if (!seen.has(c.state)) { seen.add(c.state); q.push(c); last = c; } console.log(last.state, last.cost);`,
}
// Each measurement has a process of its own, so that one can't warm up another; the quickest of several counts.
const best = (n, f) => { let b = Infinity; for (let i = 0; i < n; i++) { const c = process.cpuUsage(); f(); const d = process.cpuUsage(c); b = Math.min(b, (d.user + d.system) / 1000) } return b }
if (process.env.ONE) {
  const [name, src] = process.env.ONE.split(' '), code = PROGRAMS[name]
  if (!src) { const f = new Function('console', code); console.log(best(6, () => f({ log() {} }))) }
  else { const { run } = await import(new URL(src + '/index.js', 'file:///')); console.log(best(5, () => { const p = run(code, { verify: false }); if (p.error) console.error(name, p.error.message); p.dispose() })) }
} else if (process.argv[1] === new URL(import.meta.url).pathname) {
  const { execFileSync } = await import('child_process'), names = Object.keys(PROGRAMS).filter(k => k.includes(only)), here = new URL('../src', import.meta.url).pathname
  const time = (name, src) => +execFileSync(process.execPath, [process.argv[1]], { env: { ...process.env, ONE: name + ' ' + src }, encoding: 'utf8' }), engines = [...(other ? [other.replace(/\/$/, '')] : []), here]; let gain = 0
  for (const name of names) {
    const all = engines.map(() => Infinity); for (let i = 0; i < 2; i++) engines.forEach((e, j) => { all[j] = Math.min(all[j], time(name, e)) })
    const t = time(name, ''); gain += Math.log(all[0] / all[all.length - 1])
    console.log(name.padEnd(10), 'plain', t.toFixed(1).padStart(6), ' followed', all.map(x => x.toFixed(0).padStart(6)).join(' -> '), ' times', all.map(x => (x / t).toFixed(0).padStart(4)).join(' -> '))
  }
  if (other) console.log('on average', Math.exp(gain / names.length).toFixed(2), 'times as fast')
}
