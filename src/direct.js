// Direct eval: `eval("a + b")` sees the names of the place where it stands, and can add to them.
//
// Nothing outside that place can do this for it, so in the generated code it stays a direct eval. It is only handed another
// text: what compile.js makes of the one it was given. The names around it hold traced values, and the code runs on those.
//
//   ask(eval, [...], s)   is this the real eval, with a text to run? Readies the text if so
//   did(now(), eval(code()))   runs it, and leads the answer of a simple sum back to its text (see evaluate.js)
//   other()               everything else: a function of the program's own called eval, or a value that is no text
import { tokenizer } from 'acorn'
import { N, u } from './runtime.js'

const EVAL = globalThis.eval
/** Does this engine count `eval(...list)`, with nothing after it, as direct? The language says so, V8 does not. */
const SPREADS = (() => { try { return new Function('var a = 1; return eval(...["typeof a"])')() === 'number' } catch { return false } })()
/** Only numbers and operators: no names, no loops, nothing to follow. */
const SUM = /^[\d\s.+*/%()<>=!&|^~?:,-]*$/

function strictly(text) {
  try { for (const t of tokenizer(text, { ecmaVersion: 'latest' })) { if (t.type.label === 'string') { if (text.slice(t.start + 1, t.end - 1) === 'use strict') return true } else if (t.type.label !== ';') return false } } catch {}
  return false
}

export function createEval({ opts, stop, look, count, compile, call, evaluated }) {
  const { sites, name: T } = opts, known = new Map(), homes = []
  let temps = opts.temps ?? 0, next = null
  const ours = T && new RegExp(`(?<![\\w$])${T}([a-z]?\\d*)(?![\\w$])`)
  function made(text, s) {
    if (SUM.test(text)) return text
    const key = s + '\n' + text; let code = known.get(key)
    if (code !== undefined) return code
    look()
    if (ours.test(text)) stop(new Error(`Stopped: the text given to eval uses the name ${ours.exec(text)[0]}, which Backwrite needs for itself.`))
    const { strict, parent, spread, text: at, ...where } = sites[s]
    let c = null
    try { c = compile(text, { name: T, strict, parent, from: temps, sites, call: where, at: s, tells: !!opts.carries }) } catch (e) { if (!(e instanceof SyntaxError)) throw e }
    if (c) { temps = c.temps; code = c.code; if (code.includes('/*backwrite*/')) homes.push(c.home) }
    // The engine says what is wrong with it, before anything runs. If it finds nothing wrong, this is something too new to follow.
    else code = (strictly(text) ? '"use strict";' : '') + `${T}.odd();` + text.replace(/^#!/, '//')
    if (known.size > 500) known.clear()
    known.set(key, code); return code
  }
  return {
    ask(f, a, s) {
      count()
      const text = u(a[0])
      if (f === EVAL && typeof text === 'string' && !(sites[s].spread && !SPREADS)) { next = { text: a[0], s, code: made(text, s) }; return true }
      next = () => f === EVAL && typeof text !== 'string' ? a[0] : call(f, a, s)
      return false
    },
    now: () => next,
    code: () => next.code,
    other: () => next(),
    did(h, r) {
      if (r instanceof N && !opts.carries) return r
      const v = evaluated(u(r), h.text); return v instanceof N ? v : r
    },
    odd: () => stop(new Error('Stopped: a text given to eval is written in a way that Backwrite cannot read yet.')),
  }
}
