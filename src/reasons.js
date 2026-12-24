// Values that JavaScript works out or fills in by itself. There is nothing in the code to change for them, and saying what
// they are is worth more than saying that they are lost. Each is a note for explain.js: the kind of refusal, and `say`.
import { rawText, written } from './functext.js'
const AP = Array.prototype, SP = String.prototype, TP = Object.getPrototypeOf(Uint8Array.prototype)
const all = (names, ...from) => new Set(names.split(' ').flatMap(k => from.map(o => o[k])).filter(Boolean))
const SEARCH = all('indexOf lastIndexOf search', AP, SP, TP), TEST = all('findIndex findLastIndex', AP, TP), KEYS = all('keys', AP, TP), PARTED = /^(resolvedOptions|formatToParts)$/
const LAST = all('lastIndexOf findLastIndex', AP, SP, TP)
const SYMBOLS = new Set(Object.getOwnPropertyNames(Symbol).map(k => Symbol[k]).filter(x => typeof x === 'symbol'))

/** `f` gave back the number `r`: is it a position, or something else with a better name than "lost"? `at` is the call. */
export function calledNote(f, r, at) {
  if (typeof r !== 'number' || !at) return null
  if (SEARCH.has(f) || TEST.has(f)) return { kind: 'lost', at, say(code, on, is, show) {
    const what = at.arg && show(at.arg), where = at.on && show(at.on); if (!what || !where) return `${is} a position, found by ${code}${on}. It changes when what is searched changes.`
    if (r === -1) return TEST.has(f) ? `${is} the -1 that means no item of ${where} passes ${what}${on}.` : `${is} the -1 that means ${what} was not found in ${where}${on}.`
    return `${is} the place where ${TEST.has(f) ? `the ${LAST.has(f) ? 'last' : 'first'} item that passes ${what}` : what} was found in ${where}${on}. It changes when what is searched changes.`
  } }
  return null
}
/** What an iterator of positions hands over. */
export const stepNote = (f, at) => KEYS.has(f) && at ? { kind: 'lost', at, say: (code, on, is, show) => `${is} a position in ${at.on ? show(at.on) : 'a list'}, counted by ${code}${on}. No number in your code sets it.` } : null
export const filled = (f, at) => PARTED.test(f?.name) && at ? { kind: 'outside', at, say: (code, on) => `The browser filled this in for ${code}${on}. Your code doesn't set it.` } : null

/** The same for something that was read: `v[name]` gave `r`. */
export function readNote(v, name, r, at) {
  const note = (kind, say) => ({ kind, at, say })
  if (typeof v === 'symbol') return name === 'description' && SYMBOLS.has(v) ? note('fixed') : null
  if (v === Number && typeof r === 'number') return note('fixed')
  if (typeof v === 'function' && typeof r === 'string' && name === 'name') return note('name', (code, on) => /\[native code\]/.test(rawText(v)) && !written(v) ? `This is the name of something built into JavaScript, read by ${code}${on}.` : `This is the name of a function or class in your code, read by ${code}${on}. Backwrite changes values, not those names.`)
  if (typeof v === 'function' && typeof r === 'number' && name === 'length') return note('count', (code, on, is) => `${is} the number of parameters of a function, read by ${code}${on}.`)
  if (v === null || typeof v !== 'object') return null
  if (v instanceof RegExp) return name === 'lastIndex' ? note('lost', (code, on, is) => `${is} ${code}${on}: the place where the pattern goes on searching. JavaScript moves it after each match.`)
    : name === 'source' || name === 'flags' ? note('fixed', (code, on) => `This is part of a search pattern, read by ${code}${on}. Backwrite doesn't change patterns.`) : null
  if (name === 'index' && Array.isArray(v) && 'input' in v) return note('lost', (code, on, is) => `${is} the place where the pattern was found, read by ${code}${on}. It changes when the text that is searched changes.`)
  if (typeof r === 'number' && /^byte(Offset|Length)$|^BYTES_PER_ELEMENT$/.test(name) && (ArrayBuffer.isView(v) || /ArrayBuffer\]$/.test(Object.prototype.toString.call(v)))) return note('outside', (code, on, is) => `${is} ${code}${on}: a number of bytes that JavaScript works out by itself.`)
  return null
}
/** One number out of a typed array that nothing followed was written to: often a file or an encoded text that was read. */
export const byteNote = (v, name, at) => ArrayBuffer.isView(v) && /^\d+$/.test(String(name)) ? { kind: 'lost', at, say(code, on, is, show) {
  const list = at.of ? show(at.of) : 'a list', what = v.BYTES_PER_ELEMENT === 1 ? 'byte' : 'number'
  return `${is} ${what} ${name} (counted from 0) of the ${v.length} in ${list}${on}. Backwrite can't follow what was put there, such as a file or an encoded text, back to one place in your code.`
} } : null
export const typeNote = (r, at) => ({ kind: 'fixed', at, say: (code, on) => `This is what kind of value it is, asked by ${code}${on}. JavaScript has fixed names for that, such as “${r}”.` })
export const engineNote = at => ({ kind: 'outside', at, say: (code, on) => `This is JavaScript's own error message, read by ${code}${on}. It isn't written in your code.` })
