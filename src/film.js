// Canvas programs, followed call by call.
//
// A canvas keeps no shapes, only dots, so there is nothing on it to take hold of. Here the program gets a stand-in for the
// page: a canvas that writes down what is drawn on it, and a clock that jumps from frame to frame. A second of animation is
// then worked out in a few milliseconds, every shape of every frame knows which numbers in the code it came from, and
// `program.pin` (see pins.js) can move the ball of frame 80. It needs no page, so it also runs in a worker.
//
//   const p = film(source, { width: 600, height: 400, frames: 240 })
//   p.film.frames          how many frames there are; frame 0 is what is drawn before the first one
//   p.film.shapes          every fill, stroke and text, in order: { key, frame, kind, ... }
//   p.film.get('80.2')     the third shape of frame 80
//   shape.part('x')        a traced number: where it is on the canvas, with translate, rotate and scale worked in
//   paint(ctx, shapes)     draws them on a real canvas
//
// The untouched program is given the same stand-ins, and has to draw exactly the same.
import { MARK } from './compile.js'
import { num, op, u, N } from './runtime.js'
import { run } from './core.js'

/** Functions that are handed traced values as they are, like those of the program itself. */
const traced = new Function('f', `return function (...a) {${MARK} return f.apply(this, a) }`)
const add = (a, b) => a === 0 ? b : b === 0 ? a : op('+', a, b), mul = (a, b) => a === 1 ? b : b === 1 ? a : a === 0 || b === 0 ? 0 : op('*', a, b)
const number = x => typeof x === 'number' ? x : num(x) instanceof N ? num(x) : Number(u(x))
const ONE = [1, 0, 0, 1, 0, 0]
/** First n, then m. */
const times = (m, n) => m === ONE ? n : [add(mul(m[0], n[0]), mul(m[2], n[1])), add(mul(m[1], n[0]), mul(m[3], n[1])), add(mul(m[0], n[2]), mul(m[2], n[3])), add(mul(m[1], n[2]), mul(m[3], n[3])), add(add(mul(m[0], n[4]), mul(m[2], n[5])), m[4]), add(add(mul(m[1], n[4]), mul(m[3], n[5])), m[5])]
const put = (m, x, y) => m === ONE ? [x, y] : [add(add(mul(m[0], x), mul(m[2], y)), m[4]), add(add(mul(m[1], x), mul(m[3], y)), m[5])]

const PATH = { moveTo: 1, lineTo: 1, arc: 1, ellipse: 1, rect: 1, roundRect: 1, bezierCurveTo: 1, quadraticCurveTo: 1, arcTo: 1, closePath: 0 }
const STYLE = { fillStyle: '#000000', strokeStyle: '#000000', lineWidth: 1, font: '10px sans-serif', textAlign: 'start', textBaseline: 'alphabetic', globalAlpha: 1, lineCap: 'butt', lineJoin: 'miter', miterLimit: 10, lineDashOffset: 0, shadowBlur: 0, shadowColor: 'rgba(0, 0, 0, 0)', shadowOffsetX: 0, shadowOffsetY: 0, globalCompositeOperation: 'source-over', filter: 'none', imageSmoothingEnabled: true, direction: 'inherit', letterSpacing: '0px' }

class Shape {
  constructor(o) { Object.assign(this, o) }
  /** Points that can be taken hold of: [x, y] pairs of traced numbers. */
  get points() {
    if (this.spots) return this.spots
    if (this.kind === 'rect' || this.kind === 'text') { const [x, y] = this.kind === 'rect' ? this.args : this.args.slice(1); return this.spots = [put(this.m, number(x), number(y))] }
    const out = []
    for (const [k, a, m] of this.path) {
      if (k === 'arcTo') out.push(put(m, number(a[0]), number(a[1])))
      else if (k !== 'closePath' && k !== 'svg') { const at = k === 'bezierCurveTo' ? 4 : k === 'quadraticCurveTo' ? 2 : 0; out.push(put(m, number(a[at]), number(a[at + 1]))) }
    }
    return this.spots = out
  }
  /** A round thing or a box is held by its middle or corner, and not by the `moveTo` in front of it. */
  get main() { if (this.kind !== 'path') return 0; let i = 0; for (const [k] of this.path) { if (k === 'svg' || k === 'closePath') continue; if (/^(arc|ellipse|rect|roundRect)$/.test(k)) return i; i++ } return 0 }
  /** x and y, x2 and y2 for another point of a path, r (the radius), w, h and text. */
  part(name) {
    if (name === 'text') return this.kind === 'text' ? this.args[0] : undefined
    const at = /^([xy])(\d*)$/.exec(name)
    if (at) return this.points[at[2] === '' ? this.main : +at[2]]?.[at[1] === 'x' ? 0 : 1]
    const box = this.kind === 'rect' ? this.args : this.path?.find(p => /^(rect|roundRect)$/.test(p[0]))?.[1], round = this.path?.find(p => /^(arc|ellipse)$/.test(p[0]))?.[1]
    return name === 'w' && box ? number(box[2]) : name === 'h' && box ? number(box[3]) : name === 'r' && round ? number(round[2]) : undefined
  }
  get value() { return this.kind }
}

class Path {
  constructor(from) { this.ops = from instanceof Path ? [...from.ops] : from === undefined ? [] : [['svg', [String(u(from))], ONE]] }
}
for (const k of Object.keys(PATH)) Path.prototype[k] = traced(function (...a) { this.ops.push([k, a, ONE]) })
Path.prototype.addPath = traced(function (p) { this.ops.push(...p.ops) })

class Context {
  constructor(stage, canvas, seen) { this.canvas = canvas; Object.defineProperty(this, '$', { value: { stage, seen, m: ONE, style: { ...STYLE }, dash: [], clips: [], path: [], stack: [], shared: false } }) }
}
const CP = Context.prototype, way = (k, f) => { Object.defineProperty(CP, k, { value: traced(f), writable: true, configurable: true }) }
for (const k of Object.keys(STYLE)) Object.defineProperty(CP, k, { get() { return this.$.style[k] }, set(v) { const s = this.$; if (s.shared) { s.style = { ...s.style }; s.shared = false } s.style[k] = v } })
for (const k of Object.keys(PATH)) way(k, function (...a) { const s = this.$; if (!a.every(x => Number.isFinite(Number(u(x))) || typeof u(x) !== 'number')) return; s.path.push([k, a, s.m]) })
const paints = (kind, paint) => function (...a) {
  const s = this.$; let path
  if (kind === 'path') { const own = a[0] instanceof Path ? a.shift() : null; path = own ? own.ops.map(([k, b, m]) => [k, b, m === ONE ? s.m : times(s.m, m)]) : s.path; if (!path.length) return }
  s.shared = true
  s.stage.draw({ kind, paint, args: a, path: path && [...path], m: s.m, style: s.style, dash: s.dash, clips: s.clips }, s.seen)
}
way('beginPath', function () { this.$.path = [] })
way('fill', paints('path', 'fill')); way('stroke', paints('path', 'stroke'))
way('fillRect', paints('rect', 'fill')); way('strokeRect', paints('rect', 'stroke')); way('clearRect', paints('rect', 'clear'))
way('fillText', paints('text', 'fill')); way('strokeText', paints('text', 'stroke'))
way('save', function () { const s = this.$; s.shared = true; s.stack.push([s.m, s.style, s.dash, s.clips]) })
way('restore', function () { const s = this.$, was = s.stack.pop(); if (was) { [s.m, s.style, s.dash, s.clips] = was; s.shared = true } })
way('translate', function (x, y) { this.$.m = times(this.$.m, [1, 0, 0, 1, number(x), number(y)]) })
way('scale', function (x, y) { this.$.m = times(this.$.m, [number(x), 0, 0, number(y), 0, 0]) })
way('rotate', function (r) { r = number(r); this.$.m = times(this.$.m, [op('cos', r), op('sin', r), op('neg', op('sin', r)), op('cos', r), 0, 0]) })
way('transform', function (...m) { this.$.m = times(this.$.m, m.map(number)) })
way('setTransform', function (...m) { this.$.m = m.length === 6 ? m.map(number) : ONE })
way('resetTransform', function () { this.$.m = ONE })
way('getTransform', function () { const [a, b, c, d, e, f] = this.$.m.map(u); return { a, b, c, d, e, f } })
way('setLineDash', function (l) { this.$.dash = Array.from(l, x => u(x)) })
way('getLineDash', function () { return [...this.$.dash] })
way('clip', function (p) { const s = this.$; s.clips = [...s.clips, p instanceof Path ? p.ops : [...s.path]] })
const gradient = kind => function (...a) { return { kind, args: a, stops: [], addColorStop: traced(function (at, c) { this.stops.push([at, c]) }) } }
way('createLinearGradient', gradient('linear')); way('createRadialGradient', gradient('radial')); way('createConicGradient', gradient('conic'))
way('createPattern', () => null)
way('drawImage', () => {}); way('putImageData', () => {})
way('getImageData', (x, y, w, h) => ({ width: u(w), height: u(h), data: new Uint8ClampedArray(4 * u(w) * u(h)) }))
way('createImageData', (w, h) => ({ width: u(w), height: u(h), data: new Uint8ClampedArray(4 * u(w) * u(h)) }))
way('isPointInPath', () => false); way('isPointInStroke', () => false)
let ruler
way('measureText', function (t) {
  const font = String(u(this.$.style.font)), text = String(u(t)), size = parseFloat(font.match(/([\d.]+)px/)?.[1] ?? 10)
  if (ruler === undefined) try { ruler = new OffscreenCanvas(1, 1).getContext('2d') } catch { ruler = null }
  if (ruler) ruler.font = font
  return { width: ruler ? ruler.measureText(text).width : text.length * size * 0.55, actualBoundingBoxAscent: size * 0.75, actualBoundingBoxDescent: size * 0.2 }
})

/** The parts of a page that a drawing program touches, and time. */
export class Stage {
  constructor({ width = 600, height = 400, frames = 240, keep }) {
    this.width = width; this.height = height; this.most = frames; this.shapes = []; this.starts = [0]; this.frame = 0; this.time = 0; this.ended = false
    this.a = 0x811c9dc5; this.b = 0x1000193; this.keep = keep
    const jobs = [], stage = this; let id = 0; this.jobs = jobs
    const later = (f, ms, every, args) => { if (typeof f === 'function') jobs.push({ id: ++id, f, due: stage.time + Math.max(Number(u(ms)) || 0, every === undefined ? 0 : 1), every, args, turn: id }); return id }
    const drop = traced(i => { const at = jobs.findIndex(j => j.id === u(i)); if (at >= 0) jobs.splice(at, 1) })
    const nothing = traced(() => {}), noList = { add: nothing, remove: nothing, toggle: nothing, contains: traced(() => false) }
    const made = new Map(); let first = null
    const element = name => {
      if (made.has(name)) return made.get(name)
      let w = width, h = height, ctx = null
      const el = {
        id: name, style: {}, dataset: {}, classList: noList, textContent: '', innerHTML: '', value: '', children: [],
        get width() { return w }, set width(v) { w = v; again() }, get height() { return h }, set height(v) { h = v; again() },
        get clientWidth() { return u(w) }, get clientHeight() { return u(h) }, get offsetWidth() { return u(w) }, get offsetHeight() { return u(h) },
        getContext: traced(kind => { if (u(kind) !== '2d') return null; first ||= el; if (!ctx) { ctx = new Context(stage, el, el === first); if (el === first) stage.canvas = el } return ctx }),
        getBoundingClientRect: traced(() => ({ left: 0, top: 0, x: 0, y: 0, width: u(w), height: u(h), right: u(w), bottom: u(h) })),
        addEventListener: nothing, removeEventListener: nothing, setAttribute: traced((k, v) => { if (/^(width|height)$/.test(u(k))) el[u(k)] = number(v) }), append: nothing, appendChild: traced(x => x), remove: nothing, focus: nothing, prepend: nothing, setPointerCapture: nothing, querySelector: traced(s => element(String(u(s)))),
      }
      // A canvas that is given a size is wiped, and all its settings start anew.
      const again = () => { if (ctx) { Object.assign(ctx.$, { m: ONE, style: { ...STYLE }, dash: [], clips: [], path: [], stack: [], shared: false }); if (el === first) stage.draw({ kind: 'rect', paint: 'clear', args: [0, 0, 1e9, 1e9], m: ONE, style: STYLE, dash: [], clips: [] }, true) } }
      made.set(name, el); return el
    }
    const plain = s => String(u(s)).replace(/^#/, ''), find = traced(s => element(plain(s))); let n = 0
    const document = { getElementById: find, querySelector: find, querySelectorAll: traced(s => [element(plain(s))]), getElementsByTagName: traced(s => [element(plain(s))]), createElement: traced(s => element(u(s) + ' ' + ++n)), addEventListener: nothing, removeEventListener: nothing, body: element('body'), documentElement: element('html'), hidden: false, visibilityState: 'visible' }
    const names = {
      document, performance: { now: traced(() => stage.time) }, Path2D: Path, devicePixelRatio: 1, innerWidth: width, innerHeight: height,
      requestAnimationFrame: traced(f => { if (typeof f !== 'function') return 0; jobs.push({ id: ++id, f, frame: true, due: 0, turn: id }); return id }), cancelAnimationFrame: drop,
      setTimeout: traced((f, ms, ...a) => later(f, ms, undefined, a)), clearTimeout: drop, setInterval: traced((f, ms, ...a) => later(f, ms, Math.max(Number(u(ms)) || 0, 1), a)), clearInterval: drop,
      addEventListener: nothing, removeEventListener: nothing, onload: null, onresize: null,
      // The usual page of such a program holds one canvas, and an id is a name of its own there.
      canvas: element('canvas'),
    }
    this.names = { ...names, window: { ...names } }; delete this.names.onload; delete this.names.onresize
  }
  draw(o, seen) {
    if (!seen) return
    if (this.shapes.length >= 2e5) throw new Error('Stopped: this draws more than 200,000 shapes.')
    this.note(o)
    if (this.keep !== undefined && this.frame !== this.keep) { this.shapes.length++; return }
    const s = new Shape(o); s.frame = this.frame; s.key = this.frame + '.' + (this.shapes.length - this.starts[this.frame]); this.shapes.push(s)
  }
  // ---- a running sum of all that is drawn, to compare two runs ----
  mix(x) { x |= 0; this.a = Math.imul(this.a ^ x, 0x01000193); this.b = Math.imul(this.b ^ (x >>> 7 | x << 25), 0x5bd1e995) + 0x9e37 | 0 }
  say(v) {
    v = u(v)
    if (typeof v === 'number') { F[0] = v; this.mix(I[0]); this.mix(I[1]) }
    else if (v && v.stops) { this.say(v.kind); v.args.forEach(x => this.say(x)); v.stops.flat().forEach(x => this.say(x)) }
    else { v = String(v); let h = WORDS.get(v); if (h === undefined) { h = v.length; for (let i = 0; i < v.length; i++) h = Math.imul(h ^ v.charCodeAt(i), 0x01000193) + i | 0; if (WORDS.size > 5000) WORDS.clear(); WORDS.set(v, h) } this.mix(h) }
  }
  note(o) {
    if (this.keep !== undefined) return
    this.mix(this.frame); this.say(o.kind); this.say(o.paint)
    for (const x of o.args) this.say(x)
    if (o.m !== ONE) for (const x of o.m) this.say(x)
    if (o.path) for (const [k, a, m] of o.path) { this.say(k); for (const x of a) this.say(x); if (m !== ONE) for (const x of m) this.say(x) }
    if (o.style !== this.told) { this.told = o.style; for (const k in o.style) this.say(o.style[k]) }
    for (const x of o.dash) this.say(x)
    this.mix(o.clips.length); for (const c of o.clips) for (const [, a] of c) for (const x of a) this.say(x)
  }
  sum() { return `${this.shapes.length} shapes in ${this.frame} frames, ${this.a >>> 0}.${this.b >>> 0}` }
  /** From one frame to the next, sixty a second, until nothing is waiting. */
  run(until = this.most) {
    if (typeof this.names.window.onload === 'function') { const f = this.names.window.onload; this.names.window.onload = null; f({ type: 'load' }) }
    while (this.frame < until && this.jobs.length) {
      const t = (this.frame + 1) * 1000 / 60, waiting = this.jobs.filter(j => j.frame)
      this.frame++; this.starts[this.frame] = this.shapes.length
      for (let left = 1e4; left--;) {
        let j = null; for (const x of this.jobs) if (!x.frame && x.due <= t && (!j || x.due < j.due || x.due === j.due && x.turn < j.turn)) j = x
        if (!j) break
        this.time = Math.max(this.time, j.due)
        if (j.every === undefined) this.jobs.splice(this.jobs.indexOf(j), 1); else j.due += j.every
        j.f(...j.args)
      }
      this.time = t
      for (const j of waiting) { const at = this.jobs.indexOf(j); if (at >= 0) { this.jobs.splice(at, 1); j.f(t) } }
    }
    this.ended = !this.jobs.length
  }
  get frames() { return this.frame + 1 }
  get(key) { const [f, i] = String(key).split('.'), at = this.starts[f]; return at === undefined || at + +i >= (this.starts[+f + 1] ?? this.shapes.length) ? undefined : this.shapes[at + +i] }
  of(frame) { return this.shapes.slice(this.starts[frame], this.starts[frame + 1] ?? this.shapes.length) }
  /** What can be seen when this frame has been drawn: everything since the canvas was last wiped. */
  seen(frame) {
    const end = this.starts[frame + 1] ?? this.shapes.length; let from = 0
    for (let i = end - 1; i >= 0; i--) if (this.wipes(this.shapes[i])) { from = i; break }
    return this.shapes.slice(from, end)
  }
  wipes(s) {
    if (s.kind !== 'rect' || s.paint === 'stroke' || s.clips.length || s.paint === 'fill' && (u(s.style.globalAlpha) !== 1 || typeof u(s.style.fillStyle) !== 'string' || /rgba|hsla|\/|^#(.{4}|.{8})$|transparent/.test(u(s.style.fillStyle)))) return false
    const [x, y, w, h] = s.args.map(v => Number(u(v))), a = put(s.m.map(u), x, y).map(u), b = put(s.m.map(u), x + w, y + h).map(u)
    return Math.min(a[0], b[0]) <= 0 && Math.min(a[1], b[1]) <= 0 && Math.max(a[0], b[0]) >= u(this.canvas.width) && Math.max(a[1], b[1]) >= u(this.canvas.height)
  }
}
const WORDS = new Map(), F = new Float64Array(1), I = new Int32Array(F.buffer)

const flatten = l => l.map(x => u(x))
/** A shape without its trail, small enough to send from a worker. */
export const still = s => ({ key: s.key, frame: s.frame, kind: s.kind, paint: s.paint, args: flatten(s.args), m: s.m === ONE ? null : flatten(s.m), dash: s.dash, style: s.plain ||= Object.fromEntries(Object.entries(s.style).filter(([k, v]) => v !== STYLE[k]).map(([k, v]) => [k, colour(v)])), clips: s.clips.map(bare), ...(s.path && { path: bare(s.path) }), points: s.points.map(flatten), main: s.main })
const bare = p => p.map(([k, a, m]) => [k, flatten(a), m === ONE ? null : flatten(m)])
const colour = v => v && v.stops ? { kind: v.kind, args: flatten(v.args), stops: v.stops.map(flatten) } : u(v)

/** Draws shapes made by `still` on a real canvas. `base` is the transform that everything goes through. */
export function paint(ctx, shapes, base = [1, 0, 0, 1, 0, 0], change) {
  const to = m => { ctx.setTransform(...base); if (m) ctx.transform(...m) }
  const trace = p => { let own = null; ctx.beginPath(); for (const [k, a, m] of p) { to(m); if (k === 'svg') own = new Path2D(a[0]); else ctx[k]?.(...a) } return own }
  const ink = v => { if (!v?.stops) return v; const g = ctx[{ linear: 'createLinearGradient', radial: 'createRadialGradient', conic: 'createConicGradient' }[v.kind]](...v.args); for (const s of v.stops) g.addColorStop(...s); return g }
  for (const s of shapes) {
    ctx.save()
    for (const c of s.clips) { const own = trace(c); own ? ctx.clip(own) : ctx.clip() }
    to(s.m)
    for (const k in s.style) ctx[k] = ink(s.style[k])
    if (s.dash.length) ctx.setLineDash(s.dash)
    change?.(ctx, s)
    try {
      if (s.kind === 'path') { const own = trace(s.path); to(s.m); own ? ctx[s.paint](own) : ctx[s.paint](...s.args.filter(a => typeof a === 'string')) }
      else ctx[s.paint + (s.kind === 'rect' ? 'Rect' : 'Text')](...s.args)
    } catch {}
    ctx.restore()
  }
}

/** Run a canvas program for a number of frames and remember where every shape came from. */
export function film(source, { width, height, frames, ...opts } = {}) {
  let now = null
  const size = { width, height, frames }, fresh = more => now = new Stage({ ...size, ...more })
  return run(source, {
    ...opts, film: size,
    get globals() { return { ...opts.globals, ...fresh().names } },
    plainGlobals() { const s = fresh(); return { ...opts.globals, ...s.names, __play: () => s.run(), __html: () => s.sum() } },
    play(p) { p.film = now; now.run() }, html: () => now.sum(), time: { now: () => now?.time ?? 0 },
    probe,
  })
}

/**
 * The untouched program as a function of some of its numbers, to look around quickly: `probe(program, literals)` gives
 * `f(values, frame)`, which draws up to that frame and returns the stage, or null when it fails. It only suggests where to
 * look; what it finds is always run and checked again.
 */
export function probe(p, lits) {
  const { film: size, globals: given, probe: _, ...rest } = p.opts
  if (!size || /\b(random|Date|eval|Function)\b/.test(p.source)) return null
  const cuts = lits.map((l, i) => [l.start, l.end, `(__p[${i}])`])
  ;(function walk(n) {
    if (/^(For|While|DoWhile)/.test(n.type)) { const b = n.body; if (b.type === 'BlockStatement') cuts.push([b.start + 1, b.start + 1, '__p.t();']); else cuts.push([b.start, b.start, '{__p.t();'], [b.end, b.end, '}']) }
    for (const k in n) { const v = n[k]; for (const c of Array.isArray(v) ? v : [v]) if (c && typeof c.type === 'string') walk(c) }
  })(p.ast)
  let src = p.source.replace(/^#!/, '//'); for (const [s, e, t] of cuts.sort((a, b) => b[0] - a[0] || b[1] - a[1])) src = src.slice(0, s) + t + src.slice(e)
  const names = Object.keys(new Stage(size).names), most = Math.max(1e5, p.phase.ticks * 20), quiet = { log() {}, info() {}, warn() {}, error() {}, debug() {} }
  let f; try { f = new Function(...names, 'console', '__p', 'return (function () {' + src + '\n}).call(this)') } catch { return null }
  return (values, frame) => {
    const s = new Stage({ ...size, keep: frame }), v = [...values]; let n = 0; v.t = () => { if (++n > most) throw new Error('too long') }
    try { f.call(undefined, ...names.map(k => s.names[k]), quiet, v); s.run(frame); return s } catch { return null }
  }
}
