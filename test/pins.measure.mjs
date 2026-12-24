// How often does `pin` find an answer? `node test/pins.measure.mjs`. Each program is pulled at three moments in six
// directions, and each answer is run with a bare canvas that knows nothing of Backwrite. Not a test: it prints a table.
import { film } from '../src/index.js'
const HEAD = 'const c = document.querySelector("canvas"), ctx = c.getContext("2d");\n', DOT = '(x, y) => { ctx.clearRect(0, 0, 600, 400); ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill() }'
const P = {
  'throw': `let angle = 50, speed = 9; const g = 9.8; let x = 1, y = 2, vx = speed * Math.cos(angle * Math.PI / 180), vy = speed * Math.sin(angle * Math.PI / 180); const dot = ${DOT};\nfunction f() { dot(x * 50, 370 - y * 50); x += vx / 60; y += vy / 60; vy -= g / 60; requestAnimationFrame(f) } f();`,
  'throw, bouncing': `let vx = 3, vy = -9, x = 40, y = 300; const g = 0.3, keep = 0.8, dot = ${DOT};\nfunction f() { dot(x, y); vy += g; x += vx; y += vy; if (y > 380) { y = 380; vy *= -keep } requestAnimationFrame(f) } f();`,
  'air drag': `const wind = -0.02, drag = 0.99; let p = { x: 50, y: 350 }, v = { x: 7, y: -11 }; const dot = ${DOT};\nsetInterval(() => { v.x = v.x * drag + wind; v.y = v.y * drag + 0.25; p.x += v.x; p.y += v.y; dot(p.x, p.y) }, 16);`,
  'orbit': `const M = 4000; let x = 300, y = 80, vx = 5.5, vy = 0; const dot = ${DOT};\nfunction f() { const dx = 300 - x, dy = 200 - y, d = Math.sqrt(dx * dx + dy * dy); vx += M * dx / (d * d * d); vy += M * dy / (d * d * d); x += vx; y += vy; dot(x, y); requestAnimationFrame(f) } f();`,
  'pendulum': `let length = 170, gravity = 0.4, angle = 0.9, speed = 0; const dot = ${DOT};\nfunction f() { speed -= gravity / length * Math.sin(angle); speed *= 0.998; angle += speed; dot(300 + length * Math.sin(angle), 40 + length * Math.cos(angle)); requestAnimationFrame(f) } f();`,
  'spring in two directions': `const k = 0.03, soft = 0.93, home = { x: 330, y: 180 }; let x = 80, y = 340, vx = 0, vy = 0; const dot = ${DOT};\nfunction f() { vx = (vx + (home.x - x) * k) * soft; vy = (vy + (home.y - y) * k) * soft; x += vx; y += vy; dot(x, y); requestAnimationFrame(f) } f();`,
  'walls': `let x = 90, y = 60, dx = 3.5, dy = 2.5; const dot = ${DOT};\nfunction f() { dot(x, y); if (x + dx > 592 || x + dx < 8) dx = -dx; if (y + dy > 392 || y + dy < 8) dy = -dy; x += dx; y += dy; requestAnimationFrame(f) } f();`,
  'Lissajous': `const a = 3, b = 2, wide = 220, high = 140; let t = 0; const dot = ${DOT};\nfunction f() { t += 0.02; dot(300 + wide * Math.sin(a * t), 200 + high * Math.sin(b * t)); requestAnimationFrame(f) } f();`,
  'easing from place to place': `const from = [60, 330], to = [500, 90], time = 2500; const dot = ${DOT}, ease = t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;\nfunction f(now) { const t = ease(Math.min(now / time, 1)); dot(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t); requestAnimationFrame(f) } requestAnimationFrame(f);`,
  'Bezier path': `const p = [[50, 350], [150, 40], [420, 60], [540, 300]]; let t = 0; const dot = ${DOT};\nfunction f() { t = Math.min(t + 0.006, 1); const u = 1 - t, w = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3]; dot(p.reduce((s, q, i) => s + q[0] * w[i], 0), p.reduce((s, q, i) => s + q[1] * w[i], 0)); requestAnimationFrame(f) } f();`,
  'steered by an angle': `let x = 100, y = 300, heading = -0.6; const turn = 0.012, speed = 3; const dot = ${DOT};\nfunction f() { heading += turn; x += Math.cos(heading) * speed; y += Math.sin(heading) * speed; dot(x, y); requestAnimationFrame(f) } f();`,
  'spiral': `let r = 10, a = 0; const grow = 0.9, turn = 0.05; const dot = ${DOT};\nfunction f() { r += grow; a += turn; dot(300 + r * Math.cos(a), 200 + r * Math.sin(a)); requestAnimationFrame(f) } f();`,
  'class with particles': `class P { constructor(x, y, vx, vy) { this.x = x; this.y = y; this.vx = vx; this.vy = vy } step() { this.vy += 0.15; this.x += this.vx; this.y += this.vy } } const one = new P(80, 320, 3, -9); const dot = ${DOT};\nfunction f() { one.step(); dot(one.x, one.y); requestAnimationFrame(f) } f();`,
  'chasing a target': `const goal = { x: 480, y: 120 }, lag = 0.04; let x = 60, y = 340; const dot = ${DOT};\nfunction f() { x += (goal.x - x) * lag; y += (goal.y - y) * lag; dot(x, y); requestAnimationFrame(f) } f();`,
}
const bare = (src, n) => { let at; const jobs = [], every = [], ctx = new Proxy({}, { get: (t, k) => k === 'arc' ? (x, y) => { at = [x, y] } : () => {}, set: () => true }); new Function('document', 'requestAnimationFrame', 'setInterval', src)({ querySelector: () => ({ width: 600, height: 400, getContext: () => ctx }) }, g => jobs.push(g), g => every.push({ g, due: 16 })); for (let i = 1; i <= n; i++) { for (const e of every) while (e.due <= i * 1000 / 60) { e.g(); e.due += 16 } const now = jobs.splice(0); now.forEach(g => g(i * 1000 / 60)) } return at }
const all = { asked: 0, ok: 0, wrong: 0, more: 0, dear: 0, far: [], ms: [], drag: [] }
for (const [name, body] of Object.entries(P)) {
  const src = HEAD + body, p = film(src), row = { asked: 0, ok: 0, wrong: 0, used: {} }; if (p.error || p.mismatch()) { console.log(name, 'LOAD', p.error || p.mismatch()); continue }
  for (const f of [20, 50, 100]) {
    const of = p.film.of(f), i = of.findIndex(s => s.kind === 'path'), key = f + '.' + i, [x, y] = of[i].points[0].map(Number); let warm = null
    for (const [dx, dy] of [[30, -30], [-40, 20], [15, 60], [-70, -50], [80, 10], [3, -2]]) {
      const to = { x: x + dx, y: y + dy }, t = process.cpuUsage(), r = p.pin([{ key, to }]), ms = (c => (c.user + c.system) / 1000)(process.cpuUsage(t)); row.asked++; all.ms.push(ms)
      if (!r.ok) continue
      const at = bare(r.source, f), hit = Math.hypot(at[0] - to.x, at[1] - to.y) < 0.8
      { const same = r.choices.filter(c => c.numbers.length === r.numbers.length), best = same.reduce((a, c) => c.distance < a.distance ? c : a, r); if (same.length > 1) all.more++; if (best.distance < r.distance - 1e-9) { all.dear++; if (r.distance - best.distance > 0.5) all.much = (all.much || 0) + 1; all.far.push(`${name} ${f} ${dx},${dy}: ${r.changes.map(c => c.label + ' ' + c.before + '>' + c.after).join(', ')} (${r.distance.toFixed(2)}) and not ${best.changes.map(c => c.label + ' ' + c.before + '>' + c.after).join(', ')} (${best.distance.toFixed(2)})`) } }
      hit ? row.ok++ : row.wrong++; const who = r.changes.map(c => c.label || 'unnamed').sort().join('+'); row.used[who] = (row.used[who] || 0) + 1; warm = r
      for (let k = 1; k <= 4; k++) { const c = process.cpuUsage(), q = p.pin([{ key, to: { x: to.x + 4 * k, y: to.y } }], { prefer: warm.numbers, warm, only: true, choices: false, within: 1 }); all.drag.push((c => (c.user + c.system) / 1000)(process.cpuUsage(c))); if (q.ok && !q.unchanged) warm = q }
    }
  }
  for (const k of ['asked', 'ok', 'wrong']) all[k] += row[k]
  console.log(`${name.padEnd(28)} ${row.ok}/${row.asked}${row.wrong ? ' WRONG ' + row.wrong : ''}  ${Object.entries(row.used).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${k} ×${v}`).join(', ')}`)
}
const at = (l, q) => l.sort((a, b) => a - b)[Math.floor(q * (l.length - 1))].toFixed(0)
console.log(`\n${all.ok} of ${all.asked} found, ${all.wrong} wrong. A full search: ${at(all.ms, 0.5)} ms (90%: ${at(all.ms, 0.9)}), a step of a drag: ${at(all.drag, 0.5)} ms (90%: ${at(all.drag, 0.9)}), in time of this process.`)
console.log(`Of ${all.more} answers with others of as many numbers beside them, ${all.dear} were not the ones that change least, ${all.much || 0} of them by more than 0.5 (a factor 1.6).`); if (process.argv[2]) console.log(all.far.join('\n'))
