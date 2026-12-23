// Regular expressions keep the trail: every match and group is a slice of the text at a known place.
import test from 'node:test'
import assert from 'node:assert/strict'
import { run } from '../src/index.js'

const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a.map(String)) }); return out }
const load = src => { const p = run(src); assert.equal(p.error, null); assert.equal(p.mismatch(), null); return p }
/** The edit works, changes exactly `from` to `to` in the source, and the plain new source prints it. */
const edits = (name, src, i, want, from, to) => test(name, () => {
  const r = load(src).edit(i, want)
  assert.ok(r.ok, r.reason)
  assert.equal(r.source, src.replace(from, () => to))
  assert.equal(plain(r.source)[i], String(want))
})
const refuses = (name, src, i, want) => test(name, () => { const p = load(src), r = p.edit(i, want); assert.equal(r.ok, false); assert.equal(r.source, src); assert.ok(r.reason) })
const agrees = (name, src) => test(name, () => { load(src) })

const row = `const [, day, what, n] = "2026-03 tea x12".match(/^(\\S+) (\\w+) x(\\d+)$/); console.log(what + " " + day); console.log(n * 2)`
edits('match: a text group', row, 0, 'milk 2026-03', 'tea', 'milk')
edits('match: a number group', row, 1, 30, 'x12', 'x15')
edits('match with g', 'console.log("10px 20px".match(/\\d+/g).map(Number).reduce((a, b) => a + b))', 0, 35, '20px', '25px')
edits('match: a repeated text is changed where it was found', 'const m = "a1 a1 a1".match(/a(\\d)$/); console.log("n" + m[1])', 0, 'n7', 'a1 a1 a1', 'a1 a1 a7')
edits('matchAll, spread', 'for (const m of [..."a=1; b=22".matchAll(/(\\w)=(\\d+)/g)]) console.log(m[1] + m[2])', 1, 'b30', '22', '30')
edits('matchAll, one step at a time', 'const it = "a1b2".matchAll(/[a-z](\\d)/g); it.next(); console.log("v" + it.next().value[1])', 0, 'v7', 'b2', 'b7')
edits('exec loop with g', 'const re = /(\\w)=(\\d+)/g, s = "a=1; b=22"; let m, t = 0; while ((m = re.exec(s))) t += +m[2]; console.log(t)', 0, 25, '22', '24')
edits('exec loop with y', 'const re = /\\s*(?:(\\d+)|(.))/y, s = "12 + 7", out = []; let m; while (re.lastIndex < s.length && (m = re.exec(s))) out.push(m[1] ? +m[1] : m[2]); console.log(out[0] + out[2])', 0, 20, '12', '13')
edits('named groups', 'const { groups: { y, mo } } = "2024-05".match(/(?<y>\\d+)-(?<mo>\\d+)/); console.log(mo + "/" + y)', 0, '05/2025', '2024', '2025')
edits('named groups from exec', 'const { groups } = /(?<y>\\d+)-(?<mo>\\d+)/.exec("2024-05"); console.log(groups.mo + "/" + groups.y)', 0, '06/2024', '05', '06')
edits('text cut at m.index', 'const s = "key: value", m = /:\\s*/.exec(s); console.log(s.slice(m.index + m[0].length) + "!")', 0, 'worth!', 'value', 'worth')
edits('m.input', 'const m = /:\\s*/.exec("key: value"); console.log("[" + m.input + "]")', 0, '[key: worth]', 'value', 'worth')
edits('replace: $1', 'console.log("some *bold* move".replace(/\\*(.+?)\\*/g, "<b>$1</b>"))', 0, 'some <b>brave</b> move', 'bold', 'brave')
edits('replace: text around $1 in the replacement', 'console.log("John Smith".replace(/(\\w+) (\\w+)/, "$2, $1"))', 0, 'Smith; John', '$2, $1', '$2; $1')
edits('replace: $<name>', 'console.log("John Smith".replace(/(?<f>\\w+) (?<l>\\w+)/, "$<l>, $<f>"))', 0, 'Smith, Jane', 'John', 'Jane')
edits('replace: groups handed to a function', 'console.log("john smith".replace(/\\b(\\w)(\\w*)/g, (_, a, b) => a.toUpperCase() + b))', 0, 'John Smyth', 'smith', 'smyth')
edits('split keeps its groups', 'console.log("a1b22c".split(/(\\d+)/).join("|"))', 0, 'a|1|b|33|c', '22', '33')
edits('split at a place with no width', 'console.log("fooBarBaz".split(/(?<=[a-z])(?=[A-Z])/).join(" "))', 0, 'foo Bar Qux', 'Baz', 'Qux')
edits('a number with its commas taken out', 'const s = "cost 1,200 usd"; console.log(Number(s.match(/[\\d,]+/)[0].replace(/,/g, "")) * 2)', 0, 3000, '1,200', '1,500')
edits('a subclass that changes nothing', 'class R extends RegExp {} console.log("abc".match(new R("b(.)"))[1] + "!")', 0, 'z!', 'abc', 'abz')

refuses('a text that would no longer match', 'const m = "ab12".match(/([a-z]+)(\\d+)/); console.log(m[1])', 0, '99')
refuses('a new text that would split differently', 'const p = "a,b".split(/,/); console.log(p[1])', 0, 'c,d')
refuses('one group shown twice, changed once', 'console.log("abc".replace(/b/, "$&$&"))', 0, 'abxc')
refuses('how many matches there are', 'console.log("a b a".match(/a/g).length)', 0, 3)
refuses('where a match is', 'console.log("abc abd".search(/abd/))', 0, 3)
refuses('a subclass that rewrites its matches', 'class R extends RegExp { exec(s) { const m = super.exec(s); if (m) m[0] += "!"; return m } } console.log("abc".match(new R("b"))[0])', 0, 'z!')

const show = 'const S = m => m && JSON.stringify([m, m.index, m.input, m.groups, m.indices, Object.keys(m), m.length]);'
agrees('result shape, lastIndex, flags and RegExp.$1', `${show} const r = /(?<x>a)(b)?/dg, t = "ab a"; r.exec(t); console.log(RegExp.$1); r.lastIndex = 0; console.log(S(r.exec(t)), r.lastIndex, r.flags, Object.keys(r).length); console.log(S(t.match(/(z)?a/)), S(t.match(r)), r.lastIndex); console.log(t.replace(/(a)/g, () => RegExp.lastMatch + RegExp.$1), RegExp.$1)`)
agrees('matchAll finds nothing until asked', 'let n = 0; class R extends RegExp { exec(s) { n++; return super.exec(s) } } const it = "aaa".matchAll(new R("a", "g")); console.log(n); it.next(); console.log(n, Object.prototype.toString.call(it), Object.keys(it).length, it[Symbol.iterator]() === it)')
agrees('split leaves lastIndex alone', 'const r = /,/y; r.lastIndex = 2; console.log("a,b,c".split(r).join("|"), r.lastIndex)')
agrees('split with a named group that is missing', 'console.log(JSON.stringify("a-bzc".split(/(?<s>-)|z/)))')
agrees('a patched exec is called exactly as often', 'const old = RegExp.prototype.exec; let n = 0; RegExp.prototype.exec = function (s) { n++; return old.call(this, s) }; try { console.log("a1b2".match(/\\d/g).join(), "a1".replace(/(\\d)/, "<$1>"), "a1".split(/(1)/).length, n) } finally { RegExp.prototype.exec = old }')
agrees('a pattern with its own replace', 'console.log("abc".replace({ [Symbol.replace]: (s, r) => s + r }, "x")); const r = /b/; r[Symbol.replace] = () => "own"; console.log("abc".replace(r, "x"))')

test('random patterns behave the same traced and plain', () => {
  let s = 41; const rnd = n => (s = s * 1103515245 + 12345 & 0x7fffffff, (s >> 8) % n), pick = a => a[rnd(a.length)]
  const atoms = ['a', 'b', '\\d', '.', '(a)', '(b)?', '(\\d+)', '(?<x>a|b)', '(?=b)', '(?<=a)', '\\b', '^', '$', '(a|(b))', '(\\w*?)', '', '😀', '(?:(a)|b)*', '|']
  const by = ["'<$1>'", "'$&$$'", "'[$2$10$01]'", "'$<x>'", "'$`|$\\''", '(...m) => JSON.stringify(m)', 'm => m.toUpperCase()']
  for (let i = 0; i < 1500; i++) {
    const re = Array.from({ length: 1 + rnd(4) }, () => pick(atoms)).join('') || '(?:)', flags = [...'gimsydu'].filter(() => !rnd(3)).join('')
    try { new RegExp(re, flags) } catch { continue }
    const body = pick(['S(t.match(r))', 'S(r.exec(t)), S(r.exec(t))', '[...t.matchAll(r)].map(S).join()', 'JSON.stringify([t.split(r), t.split(r, 2)])', `t.replace(r, ${pick(by)})`, `t.replaceAll(r, ${pick(by)})`])
    const src = `${show} const t = ${JSON.stringify(pick(['', 'ab', 'aab1b22', '😀a😀b', 'xaXbA']))}, r = /${re}/${flags}; r.lastIndex = ${rnd(3)}; try { console.log(${body}, r.lastIndex) } catch (e) { console.log(String(e)) }`
    const p = run(src); assert.equal(p.error || p.mismatch(), null, src)
  }
})
