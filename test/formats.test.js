// A typed text read back into a number, through whatever format the program shows it in.
import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
import { plan, leaves } from '../src/solve.js'
import { alike, readBack } from '../src/formats.js'

/** The new source must print the text on its own, with no Backwrite. `shown` is given where the program writes the same number more fully. */
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(a.join(' ')) }); return out }
function edits(name, src, to, has, shown = to) {
  test(name, () => {
    const p = run(src); assert.equal(p.mismatch(), null)
    const r = p.edit(0, to); assert.equal(r.ok, true, r.reason)
    assert.equal(plain(r.source)[0], shown); assert.ok(r.source.includes(has), r.source)
  })
}
function refuses(name, src, ...tos) {
  test('refused: ' + name, () => { for (const to of tos) { const r = run(src).edit(0, to); assert.equal(r.ok, false, `${to}: ${r.source}`); assert.equal(r.source, src); assert.ok(r.reason) } })
}
const intl = (v, loc, o) => `const c = ${v};\nconsole.log(new Intl.NumberFormat("${loc}", ${JSON.stringify(o)}).format(c));`
const eur = { style: 'currency', currency: 'EUR' }, usd = { style: 'currency', currency: 'USD' }

// other bases
edits('hex', 'const c = 255;\nconsole.log("#" + c.toString(16));', '#40', 'c = 64')
edits('binary', 'console.log((5).toString(2));', '11', '(3)')
edits('hex, padded', 'console.log("#" + [255, 128, 0].map(c => c.toString(16).padStart(2, "0")).join(""));', '#ff400a'.slice(0, 5) + '00', '255, 64, 0')
edits('hex, padding needed only by the new number', 'const c = 255;\nconsole.log(c.toString(16).padStart(2, "0"));', '0a', 'c = 10')
edits('hex in capitals', 'const c = 255;\nconsole.log(c.toString(16).toUpperCase());', '1A', 'c = 26')
edits('hex through a formula', 'const c = 8;\nconsole.log((c * 16).toString(16));', 'f0', 'c = 15')
edits('a fraction in base 2', 'const c = 0.5;\nconsole.log(c.toString(2));', '10.11', 'c = 2.75')
refuses('digits the base does not have', 'console.log((5).toString(2));', '12', '1e1', '101.')
refuses('hex the program would write otherwise', 'const c = 255;\nconsole.log(c.toString(16));', '1A', '0f', '#40', '4 0', '12345678901234567')
test('refused with the reason', () => { const r = run('console.log((5).toString(2));').edit(0, '12'); assert.equal(r.kind, 'format'); assert.match(r.reason, /shows as “101”.*found no number that reads “12”/) })
// numbers read from a text in another base
edits('a hex text read as numbers', 'const rgb = "#3366ff".match(/\\w\\w/g).map(h => parseInt(h, 16));\nconsole.log(`rgb(${rgb.join(", ")})`);', 'rgb(51, 102, 0)', '#336600')
edits('hex digits in capitals', 'const h = "FF";\nconsole.log(parseInt(h, 16));', '171', '"AB"')
edits('hex with a mark', 'const h = "0x1f";\nconsole.log(Number(h));', '32', '"0x20"')
refuses('a colour part with no room', 'const rgb = "#3366ff".match(/\\w\\w/g).map(h => parseInt(h, 16));\nconsole.log(`rgb(${rgb.join(", ")})`);', 'rgb(51, 102, 300)')
// Intl
const compact = 'const jpy = 9800;\nconsole.log(new Intl.NumberFormat("en", { notation: "compact" }).format(jpy * 1000));'
edits('compact', compact, '12M', 'jpy = 12000')
edits('compact, to another word', compact, '1.5B', 'jpy = 1500000')
edits('compact, to a small number', compact, '12', 'jpy = 0.012')
edits('compact, in words', intl(2e6, 'de', { notation: 'compact', compactDisplay: 'long' }), '1 Million', 'c = 1000000')
edits('compact, by ten thousands', intl(98000, 'ja', { notation: 'compact' }), '12万', 'c = 120000')
refuses('compact, with digits it rounds away or a word it does not use', compact, '12.34M', '12m', '12000K', '12,000,000', '1200')
edits('comma and dot the other way round', intl(1234.5, 'de-DE', eur), '2.500,75\u00a0€', 'c = 2500.75')
edits('the same, typed with an ordinary space and no dot', intl(1234.5, 'de-DE', eur), '2500,75 €', 'c = 2500.75', '2.500,75\u00a0€')
edits('a dot that groups', intl(12, 'de-DE', {}), '1.234', 'c = 1234')
refuses('a dot where a comma is meant', intl(1234.5, 'de-DE', eur), '1234.50 €', '1,234.50 €', '1.23 €')
edits('spaces that group', intl(5, 'fr-FR', eur), '1 234,50 €', 'c = 1234.5', plain(intl(1234.5, 'fr-FR', eur))[0])
edits('yen, typed with the usual sign', intl(9800, 'ja-JP', { style: 'currency', currency: 'JPY' }), '¥1,200', 'c = 1200', plain(intl(1200, 'ja-JP', { style: 'currency', currency: 'JPY' }))[0])
edits('grouping by hundreds of thousands', intl(5, 'en-IN', {}), '1,23,456', 'c = 123456')
edits('digits of another script', intl(12, 'ar-EG', {}), '٤٨', 'c = 48')
edits('percent', 'const c = 0.25;\nconsole.log(c.toLocaleString("en-US", { style: "percent" }));', '7%', 'c = 0.07')
refuses('percent, rounded', 'const c = 0.25;\nconsole.log(c.toLocaleString("en-US", { style: "percent" }));', '7.5%', '$7')
edits('scientific', intl(12300, 'en', { notation: 'scientific' }), '4.5E6', 'c = 4500000')
refuses('scientific, written out', intl(12300, 'en', { notation: 'scientific' }), '4500000')
const books = intl(-5, 'en-US', { ...usd, currencySign: 'accounting' })
edits('accounting brackets', books, '($1,200.00)', 'c = -1200')
edits('accounting brackets taken off', books, '$7.00', 'c = 7')
refuses('brackets or a sign the format does not use', books, '-$7.00', '($7.00')
refuses('brackets around a plain number', 'const c = 3;\nconsole.log("" + c);', '(5)', '+5')
edits('a unit', intl(12, 'en', { style: 'unit', unit: 'kilometer-per-hour' }), '80 km/h', 'c = 80')
refuses('another unit', intl(12, 'en', { style: 'unit', unit: 'kilometer-per-hour' }), '80 mph')
// the freedom that stays, and where it ends
const money = 'const c = 24;\nconsole.log("$" + c.toFixed(2));'
edits('zeros left off', money, '$600', 'c = 600', '$600.00')
edits('grouping typed', money, '$1,200', 'c = 1200', '$1200.00')
refuses('rounding, odd grouping, leading zeros', money, '$600.005', '$1,2', '$6 00', '$007', '$6_000', '$1.234,50')
refuses('a bare number is only a number', 'const c = 5;\nconsole.log(c);', '#40', '5 km', '1,2', '$12')
edits('a clock that needs its zero', 'const h = 12;\nconsole.log(String(h).padStart(2, "0") + ":00");', '07:00', 'h = 7')
refuses('a zero that nothing would write', 'const h = 12;\nconsole.log(h + ":00");', '07:00')
refuses('the cents are not a number of their own', 'const c = 124.25;\nconsole.log(c.toFixed(2).split(".")[1]);', '5')
// grouping done by hand
const pounds = 'const c = 1140;\nconsole.log("£" + c.toFixed(2).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ","));'
edits('own grouping, more digits', pounds, '£1,212,000.50', 'c = 1212000.5')
edits('own grouping, fewer digits', pounds, '£987.00', 'c = 987')
edits('own decimal comma and dots', 'const c = 999.5;\nconsole.log(c.toFixed(2).replace(".", ",").replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".") + " €");', '1.200,75 €', 'c = 1200.75')

test('replaying a trail with a value it was not made for gives nothing, and never throws', () => {
  const p = run('const s = "ab-cd";\nconst w = s.match(/\\w\\w/g).map(h => parseInt(h, 16));\nconsole.log(`${w[0]} ${w[1].toString(16).slice(1)} ${String.fromCharCode(w[0])}`);')
  assert.equal(p.mismatch(), null)
  const n = p.logged[0].node, all = new Set([n]); for (const x of all) for (const k of x.args || x.parts || [x.num, x.str, x.src].filter(Boolean)) all.add(k)
  for (const leaf of all) for (const x of [undefined, null, '', 'zz', -1, NaN, 1e300, 0]) assert.doesNotThrow(() => plan(n, leaf).run(x))
  assert.ok(leaves(n).length)
})
test('many texts through many formats: the number found is shown as typed, or is the same number', () => {
  const formats = [x => x.toFixed(2), x => x.toString(16), x => x.toPrecision(3), x => x.toExponential(1), ...['en', 'de', 'fr', 'de-CH', 'en-IN', 'es', 'ar-EG', 'sv', 'fa', 'he', 'ja', 'pl'].flatMap(l => [{}, usd, { style: 'percent' }, { notation: 'compact' }, { notation: 'scientific' }, { signDisplay: 'always' }].map(o => { const f = new Intl.NumberFormat(l, o); return x => f.format(x) }))]
  for (const f of formats) for (const x of [0, 1, -3, 7.5, 42, 255, 999, -1234, 98765, 5e6]) {
    const text = f(x), r = readBack(f, text)
    assert.ok(r, `${text} of ${x}`); assert.equal(r.shown, text); assert.equal(f(r.v), text)
    const other = text.replace(/\d$/, d => String((+d + 1) % 10)); if (other !== text) assert.equal(alike(f, other, text), false, other)
  }
})
