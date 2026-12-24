// The browser's own lists of names and its ways to take a shown value apart.
import { readBack } from './formats.js'

const attempt = f => { try { return f() } catch { return undefined } }
const AZ = [...'abcdefghijklmnopqrstuvwxyz'], two = AZ.flatMap(a => AZ.map(b => a + b)), listed = k => attempt(() => Intl.supportedValuesOf(k)) || []
const SCRIPTS = 'Arab Armn Beng Cyrl Deva Ethi Geor Grek Gujr Guru Hang Hani Hans Hant Hebr Hira Jpan Kana Khmr Knda Kore Laoo Latn Mlym Mong Mymr Orya Sinh Taml Telu Thaa Thai Tibt'.split(' ')
const CODES = { region: () => two.map(c => c.toUpperCase()), language: () => two, currency: () => listed('currency'), calendar: () => listed('calendar'), script: () => SCRIPTS }
/** "Canada" is CA: which code has this name in the list that `names` reads from? */
export const codesFor = (text, names) => (CODES[names.resolvedOptions().type]?.() || []).filter(c => names.of(c) === text).slice(0, 3)

/** Parts that say something. The rest is only what stands between them. */
const real = p => p.type !== 'literal'
/** One part of a shown value, in the parts that come out when something else is shown: only if no other part changes with it. */
export const partOf = (now, i, was) => now?.length === was.length && now.every((p, j) => p.type === was[j].type && (j === i || !real(p) || p.value === was[j].value)) ? now[i].value : undefined
/** The number that a format shows like this when one of its parts reads `text`. */
export const numberWith = (format, parts, i, text) => readBack(x => format.format(x), parts.map((p, j) => j === i ? text : p.value).join(''))?.v
