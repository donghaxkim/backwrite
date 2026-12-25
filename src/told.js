// What a program hears from the browser alone: how large an element is, whether it is in view, that an animation has ended.
//
// To check an edit, the program is followed on a clock of its own (see later.js), and then the plain one, off to one side, in a
// document that nobody draws. There nothing has a size, nothing comes into view and no animation ever ends, so the two would
// part for a reason that has nothing to do with tracing. So while a clock is held:
//
// - What an observer tells the program on the page is written down, with the step at which it came, and the plain program is told
//   the same at the same step, about the same element of its own document.
// - What it measures (`offsetWidth`, `getBoundingClientRect()`...) is written down too, and the plain program that measures the
//   same element gets the same answers, in the same order.
// - An animation (`el.animate`) stands still, and ends on that clock like any other timer, in both.
//
// Once the check is over, everything is up to the browser again.
import { standFor } from './functext.js'

const windows = new WeakMap(), { defineProperty, getOwnPropertyDescriptor: own } = Object
/** The clock that is held for the program that runs now. */
const current = G => windows.get(G)?.clocks.at(-1)?.told
/** What is measured, and where that is kept. */
const SIZES = {
  Element: 'clientWidth clientHeight clientTop clientLeft scrollWidth scrollHeight scrollTop scrollLeft getBoundingClientRect getClientRects checkVisibility', HTMLElement: 'offsetWidth offsetHeight offsetTop offsetLeft',
  SVGGraphicsElement: 'getBBox getCTM getScreenCTM', SVGGeometryElement: 'getTotalLength getPointAtLength', SVGTextContentElement: 'getComputedTextLength getSubStringLength getNumberOfChars',
}
/** Put something else in front of a function of the browser: a proxy, so that it still counts as one. */
const front = (f, traps) => standFor(new Proxy(f, traps), f)
const swap = (o, k, how) => {
  const d = o && own(o, k), part = typeof d?.get === 'function' ? 'get' : typeof d?.value === 'function' ? 'value' : null; if (!d?.configurable || !part) return () => {}
  const f = front(d[part], how); defineProperty(o, k, { ...d, [part]: f }); return () => { if (own(o, k)?.[part] === f) defineProperty(o, k, d) }
}

/** From here on, until what this returns is called, this window asks `clock` first. */
function hold(G, clock) {
  if (!G.document || !G.Element) return () => {}
  let w = windows.get(G)
  if (!w) {
    windows.set(G, w = { clocks: [], undo: [] })
    const put = (...a) => w.undo.push(swap(...a)), measured = k => ({ apply: (f, el, a) => { const get = () => Reflect.apply(f, el, a), t = el?.nodeType === 1 && current(G); return t ? t.size(el, k + (a.length ? ' ' + a.join() : ''), get) : get() } })
    for (const k of ['ResizeObserver', 'IntersectionObserver']) put(G, k, { construct: (Real, a, T) => { const t = typeof a[0] === 'function' && current(G); if (T === own(G, k)?.value) T = Real; return t ? t.watch(Real, T, ...a) : Reflect.construct(Real, a, T) } })
    if (G.Animation) put(G, 'Animation', { construct: (Real, a, T) => { if (T === own(G, 'Animation')?.value) T = Real; const x = Reflect.construct(Real, a, T), t = current(G); return t && (!a[0]?.target || t.minds(a[0].target)) ? t.still(x) : x } })
    if (G.Animation) put(G.Element.prototype, 'animate', { apply: (f, el, a) => { const x = Reflect.apply(f, el, a), t = current(G); return t?.minds(el) ? t.still(x) : x } })
    for (const [on, all] of Object.entries(SIZES)) for (const k of all.split(' ')) put(G[on]?.prototype, k, measured(k))
    put(G, 'getComputedStyle', { apply: (f, self, a) => { const x = Reflect.apply(f, self, a), el = a[0], t = current(G); return t ? t.look(el, x, a[1] ? ' ' + a[1] : '') : x } })
  }
  w.clocks.push(clock)
  return () => { const i = w.clocks.indexOf(clock); if (i >= 0) w.clocks.splice(i, 1); if (!w.clocks.length && windows.get(G) === w) { windows.delete(G); for (const f of w.undo) f() } }
}

/** One clock's side of it. `heard`: that of another program, whose answers are given again. */
export class Told {
  #G; #clock; #log; #sizes; #at = 0; #seen = []; #heard = []; #new = false; #left = 30; #open = false; #still = new Set()
  /** What this program was told: [{ step, who, entries: [[number of the element, entry]] }]. */
  log = []
  /** What it measured: a kind of size and the way to the element -> all answers. */
  sizes = new Map()
  /** Set when there was nobody to tell. */
  astray = false
  constructor(G, clock, heard) { this.#G = G; this.#clock = clock; this.#log = heard?.log; this.#sizes = heard && new Map([...heard.sizes].map(([k, l]) => [k, l.values()])); this.done = hold(G, clock) }
  minds(el) { const { root } = this.#clock; return !el.isConnected || el.ownerDocument !== this.#G.document || !root || root.contains(el) }

  /** The way to an element from the part of the page that the program fills. */
  #way(el) {
    const d = el.ownerDocument, { root } = this.#clock; let way = ''
    for (let n = el; n; n = n.parentNode) {
      if (n === root || n === d.body) return (n === root ? 'root' : 'body') + way
      if (n === d.documentElement) return 'html' + way
      let i = 0; for (let p = n.previousElementSibling; p; p = p.previousElementSibling) i++
      way = '>' + i + n.localName + way
    }
    return 'apart' + way
  }
  /** One measure of an element. */
  size(el, kind, get) {
    const away = el.ownerDocument !== this.#G.document
    if (this.#open || (this.#log ? !away : !away && !this.minds(el) && !el.contains(this.#clock.root))) return get()
    const key = kind + ' ' + this.#way(el)
    if (this.#log) { const next = this.#sizes.get(key)?.next(); return !next || next.done ? get() : next.value }
    const v = get(); if (!this.sizes.has(key)) this.sizes.set(key, []); this.sizes.get(key).push(v); return v
  }
  /** The style that an element has in the end: every part that is asked for is a measure. */
  look(el, style, more) {
    if (this.#open || el?.nodeType !== 1) return style
    const part = (k, get) => this.size(el, k + ' style' + more, get)
    return new Proxy(style, {
      get: (t, k) => { const v = Reflect.get(t, k, t); return typeof k === 'symbol' || k === 'constructor' ? v : typeof v === 'function' ? standFor((...a) => part(k + '(' + a.join() + ')', () => Reflect.apply(v, t, a)), v) : part(k, () => v) },
      set: (t, k, v) => Reflect.set(t, k, v, t),
    })
  }

  watch(Real, T, f, how) {
    const told = this, w = { n: this.#seen.length, f, self: null, targets: [] }; this.#seen.push(w)
    const x = w.self = Reflect.construct(Real, [function (entries, self) { told.#hear(w, entries, this, self) }, ...(how === undefined ? [] : [how])], T), { observe } = Real.prototype
    defineProperty(x, 'observe', { configurable: true, writable: true, value: standFor(function (el) { const r = Reflect.apply(observe, this, arguments); if (!told.#open) { w.targets.push(el); told.#new = true } return r }, observe) })
    return x
  }
  #hear(w, entries, self, own) {
    // The plain program has its own document, that no browser looks at. What is heard here all the same belongs to the page around it.
    if (this.#open || this.#log) return Reflect.apply(w.f, self, [entries, own])
    this.#heard.push({ w, entries })
  }
  /** Is there anything left to tell at this step? */
  waits(step) { return this.#log ? this.#at < this.#log.length && this.#log[this.#at].step <= step : this.#heard.length > 0 }
  /** Tell the program one thing. */
  tell(step) {
    if (!this.#log) {
      const { w, entries } = this.#heard.shift(); this.log.push({ step, who: w.n, entries: entries.map(e => [w.targets.lastIndexOf(e.target), e]) })
      return void Reflect.apply(w.f, w.self, [entries, w.self])
    }
    const { who, entries } = this.#log[this.#at++], w = this.#seen[who]
    if (!w || entries.some(([k]) => !w.targets[k])) { this.astray = true; return }
    const list = entries.map(([k, e]) => new Proxy(e, { get: (t, p) => p === 'target' ? w.targets[k] : Reflect.get(t, p, t) }))
    return void Reflect.apply(w.f, w.self, [list, w.self])
  }
  /** Something new is being watched: the browser looks at it when it draws the next time. */
  get draws() { return this.#new && !this.#log && this.#left > 0 }
  async drawn() {
    this.#new = false; this.#left--
    const { G, real } = this.#clock
    await new Promise(done => { const t = real.setTimeout.call(G, done, 100); real.requestAnimationFrame.call(G, () => real.setTimeout.call(G, () => { G.clearTimeout(t); done() }, 0)) })
  }

  /** Hold this animation. It says the time of the clock, and ends when that has come. */
  still(a) {
    const G = this.#G, clock = this.#clock, P = own(G, 'Animation').value.prototype, real = k => own(P, k), speed = real('playbackRate'), time = real('currentTime'), all = this.#still, on = k => (...x) => Reflect.apply(P[k], a, x)
    if (!speed?.set || !time?.set || !P.finish) return a
    const idle = a.playState === 'idle', muted = { finish: 0, cancel: 0 }; let rate = a.playbackRate, from = clock.now(), base = idle ? null : 0, going = !idle, timer = 0; const end = Number(a.effect?.getComputedTiming().endTime)
    if (!(end >= 0)) return a
    const now = () => { if (base === null || !going) return base; const t = base + (clock.now() - from) * rate; return rate > 0 ? Math.min(t, end) : Math.max(t, 0) }, set = v => { base = v; from = clock.now(); plan() }
    // These two are sent by the browser when it draws. Here they come from the clock, and the browser's own are dropped.
    for (const k of ['finish', 'cancel']) a.addEventListener(k, e => { if (e.isTrusted && muted[k]) { muted[k]--; e.stopImmediatePropagation() } })
    const say = k => { muted[k]++; clock.soon(() => a.dispatchEvent(new G.AnimationPlaybackEvent(k, { currentTime: k === 'finish' ? time.get.call(a) : null }))) }
    const plan = () => { clock.never(timer); timer = 0; const ms = going && base !== null && rate ? (rate > 0 ? end - now() : now()) / Math.abs(rate) : Infinity; if (ms < Infinity) timer = clock.soon(finish, ms) }
    const free = () => { all.delete(mine); clock.never(timer); timer = 0; for (const k of Object.keys(shown)) delete a[k]; speed.set.call(a, rate) }
    const finish = () => { free(); on('finish')(); say('finish'); defineProperty(a, 'play', { configurable: true, writable: true, value: again }) }
    const again = () => { delete a.play; on('play')(); if (!this.#open) { base = rate < 0 ? end : 0; from = clock.now(); going = true; hold() } }
    const shown = {
      currentTime: { get: now, set: v => set(v === null ? null : Number(v)) },
      playbackRate: { get: () => rate, set: v => { const t = now(); rate = Number(v); set(t) } },
      startTime: { get: () => going && base !== null && rate ? from - base / rate : null, set: v => { real('startTime').set.call(a, v); if (v === null) { going = false; set(now()) } else { going = true; set((clock.now() - Number(v)) * rate) } } },
      ready: { get: () => Promise.resolve(a) },
      play: { value: () => { on('play')(); const t = now(); going = true; set(t === null || rate > 0 && t >= end ? 0 : rate < 0 && t <= 0 ? end : t) } },
      pause: { value: () => { on('pause')(); const t = now() ?? 0; going = false; set(t) } },
      finish: { value: () => { if (!rate || rate > 0 && end === Infinity) { free(); return on('finish')() } finish() } },
      cancel: { value: () => { const was = a.playState; free(); on('cancel')(); if (was !== 'idle') say('cancel') } },
    }
    const mine = { open: () => { const t = now(), paused = !going && t !== null; free(); try { if (t !== null) time.set.call(a, t); if (paused) on('pause')() } catch {} } }
    const hold = () => { speed.set.call(a, 0); for (const k in shown) defineProperty(a, k, { configurable: true, enumerable: true, ...('value' in shown[k] && { writable: true }), ...shown[k] }); all.add(mine); plan() }
    hold(); return a
  }

  /** From now on it is up to the browser. What it said meanwhile is passed on, unless the program is `over`. */
  open(over) {
    if (this.#open) return
    this.#open = true; this.done(); for (const a of [...this.#still]) try { a.open() } catch {}
    if (!over) for (const { w, entries } of this.#heard.splice(0)) Reflect.apply(w.f, w.self, [entries, w.self])
  }
}
