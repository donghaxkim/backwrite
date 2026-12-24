import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
// When the trail alone doesn't make the edit: more to try, each judged by a real run, and reasons taken from what that run showed. See src/nearly.js.
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out.map(String) }
const works = (name, src, at, to, has) => test('works: ' + name, () => {
  const p = run(src), r = p.edit(at, to); assert.ok(r.ok, r.reason); assert.ok(r.source.includes(has), r.source)
  assert.equal(plain(r.source)[at], String(to)); assert.equal(plain(r.source).length, plain(src).length); assert.equal(r.choices[r.chosen]?.lit.id, r.change.id)
})
const refuses = (name, src, at, to, kind, says, opts) => test('refused: ' + name, () => {
  const r = run(src, opts).edit(at, to); assert.equal(r.ok, false, r.source); assert.equal(r.kind, kind, r.reason); assert.match(r.reason, says); assert.equal(r.source, src)
  assert.doesNotMatch(r.reason, /“undefined”|\bnode\b|literal|trail/); assert.deepEqual(r.program.logs, plain(src))
})
const ABC = 'const A = "abcdefghijklmnopqrstuvwxyz";\n', shift = ABC + 'const move = (s, k) => [...s].map(c => A.includes(c) ? A[(A.indexOf(c) + k + 26) % 26] : c).join("");\n'

// ---- there and back again ----
works('a message, moved along the alphabet and back', shift + 'const msg = "meet at noon";\nconst secret = move(msg, 3);\nconsole.log(secret);\nconsole.log("It says: " + move(secret, -3));', 1, 'It says: meet at dusk', '"meet at dusk"')
works('letters as places in a list', 'const word = "banana split", used = [...new Set(word)];\nconst codes = [...word].map(c => used.indexOf(c));\nconsole.log(codes.map(i => used[i]).join(""));', 0, 'banana bread', '"banana bread"')
works('character codes', 'const s = "kitten", codes = [];\nfor (let i = 0; i < s.length; i++) codes.push(s.charCodeAt(i).toString(16));\nconsole.log(codes.map(h => String.fromCharCode(parseInt(h, 16))).join(""));', 0, 'mittens', '"mittens"')
works('written small, shown in capitals', 'const B = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";\nconst nums = [..."attack".toUpperCase()].map(c => B.indexOf(c));\nconsole.log(nums.map(n => B[n]).join(""));', 0, 'DEFEND', '"defend"')
works('only the letters of the code', shift + 'console.log(move("hello world", 3));', 0, 'khoor zebra', '"hello wbyox"')
works('capitals and small letters swapped', 'const s = "Hello";\nlet out = "";\nfor (const c of s) out += c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase();\nconsole.log(out);', 0, 'hELPS', '"Helps"')
works('a text turned around', 'const s = "stressed";\nconsole.log(s.split("").reverse().join(""));', 0, 'zebra', '"arbez"')
works('a Symbol.replace of its own', 'const wrap = { [Symbol.replace](s, by) { return `<${s}|${by}>`; } };\nconsole.log("tea".replace(wrap, "cup"));', 0, '<rum|cup>', '"rum"')
works('a Symbol.split of its own', 'const halves = { [Symbol.split](s) { return [s.slice(0, 2), s.slice(2)]; } };\nconsole.log("abcd".split(halves).join("+"));', 0, 'ab+cx', '"abcx"')

// ---- change one and the rest follows ----
works('a place in a list and what is there', 'const list = ["x", "y", "z"], i = 1;\nconsole.log("Item " + i + " is " + list[i]);', 0, 'Item 2 is z', 'i = 2')
works('a place in a text', 'const s = "hello";\nlet i = 1;\nconsole.log(`Letter ${i} is ${s.charAt(i)}`);', 0, 'Letter 4 is o', 'i = 4')
works('a name and what is kept under it', 'const price = { pear: 3, plum: 8 };\nconst item = "pear";\nconsole.log(`${item} costs ${price[item]}`);', 0, 'plum costs 8', 'item = "plum"')
works('what goes in and what comes out', 'const ways = n => n < 2 ? 1 : ways(n - 1) + ways(n - 2);\nconst n = 6;\nconsole.log("ways(" + n + ") = " + ways(n));', 0, 'ways(8) = 34', 'n = 8')
refuses('the rest does not follow', 'const list = ["x", "y", "z"], i = 1;\nconsole.log("Item " + i + " is " + list[i]);', 0, 'Item 2 is y', 'moved', /^Changing `i` \(line 1\) to 2 changes more than that: it would read “Item 2 is z”\.$/)
refuses('two that have nothing to do with each other', 'const list = ["x", "y", "z"], i = 1;\nconsole.log("Item " + i + " is " + list[i]);', 0, 'Item 2 is q', 'several', /one part at a time/)

// ---- found by running ----
works('a function that calls itself', 'const fib = n => n < 2 ? n : fib(n - 1) + fib(n - 2);\nconsole.log(fib(10));', 0, 144, 'fib(12)')
works('and in a sentence', 'const fib = n => n < 2 ? n : fib(n - 1) + fib(n - 2);\nconsole.log("There are " + fib(10) + " rabbits");', 0, 'There are 89 rabbits', 'fib(11)')
refuses('no whole number does it', 'const fib = n => n < 2 ? n : fib(n - 1) + fib(n - 2);\nconsole.log(fib(10));', 0, 90, 'moved', /`10` \(line 2\)/)
refuses('a count is still a count', 'let s = 0;\nfor (let i = 1; i <= 10; i++) s += i;\nconsole.log("Sum " + s);', 0, 'Sum 66', 'count', /kept by `i\+\+`/)

// ---- never at the cost of something else ----
refuses('the word is also a name that is looked up', 'const kinds = { warm: { say: String.fromCharCode(...[..."warm"].map(c => c.charCodeAt(0))) } };\nconst k = "warm";\nconsole.log(String.fromCharCode.apply(null, Uint16Array.from(k, c => c.charCodeAt(0)).reverse().reverse()));\nconsole.log("" + kinds[k]?.say.length);', 0, 'cold', 'unknown', /can find/)
refuses('a locked text', shift + 'console.log(move(move("meet at noon", 3), -3));', 0, 'meet at dusk', 'several', /./, { locked: l => l.value === 'meet at noon' })
test('refused: a text that only looks the same', () => { const r = run('const other = "banana";\nconst used = ["b", "a", "n"];\nconsole.log([0, 1, 2, 1, 2, 1].map(i => used[i]).join(""));').edit(0, 'bandit'); assert.equal(r.ok, false, r.source); assert.doesNotMatch(r.reason, /other/) })
test('asked to choose, nothing is guessed', () => { const r = run(shift + 'console.log(move(move("meet at noon", 3), -3));', { choose: 'ask' }).edit(0, 'meet at dusk'); assert.equal(r.ok, false) })
test('works: text that comes later', async () => {
  const src = shift + 'setTimeout(() => console.log(move(move("meet at noon", 3), -3)), 5);', p = run(src); await new Promise(r => setTimeout(r, 40))
  const r = await p.editLater(p.logged[0].key, 'meet at dusk'); assert.ok(r.ok, r.reason); assert.ok(r.source.includes('"meet at dusk"')); r.program.dispose()
})

// ---- numbers as they are kept ----
test('works: a number typed with more digits than can be kept', () => { const to = '5774.5199012142248', r = run('const r = 6372.8;\nconsole.log(r * 0.45306);').edit(0, to); assert.ok(r.ok, r.reason); assert.equal(+plain(r.source)[0], +to) })
refuses('the same number in other words', 'console.log(0.1 + 0.2);', 0, '0.30000000000000005', 'number', /is the same number as 0\.30000000000000004/)
refuses('a zero that says nothing new', 'console.log(5);', 0, '5.0', 'number', /“5\.0” is the same number as 5/)
refuses('steps between numbers', 'console.log(Math.fround(5.5));', 0, 5.6, 'none', /With `5\.5` \(line 1\) at 5\.6 this reads 5\.599999904632568\. That is close/)

// ---- reasons ----
refuses('one text in many places', 'const out = [];\nfor (let i = 1; i < 7; i++) out.push(i % 3 ? i : "Fizz");\nconsole.log(out.join(" "));', 0, '1 2 Zip 4 5 Fizz', 'moved', /^Changing `"Fizz"` \(line 2\) to “Zip” changes more than that, because it is used in 2 parts of this text: it would read “1 2 Zip 4 5 Zip”/)
refuses('a fixed width', 'const name = "Coffee";\nconsole.log(name.padStart(9) + ": 3");', 0, '   Tea: 3', 'moved', /fixed width of 9, so with `name` \(line 1\) at “Tea” it reads “      Tea: 3”/)
works('and typed as that reason says', 'const name = "Coffee";\nconsole.log(name.padStart(9) + ": 3");', 0, '      Tea: 3', '"Tea"')
refuses('it would fail', 'const rows = [[1], [2]];\nconst at = 1;\nconsole.log(`row ${at}: ${rows[at][0]}`);', 0, 'row 5: 2', 'moved', /^Changing `at` \(line 2\) to 5 makes the program fail: “.*”\.$/)
refuses('one more in the list', 'const n = [1, 2, 3];\nconsole.log(n.map(x => x * 2).join(" "));', 0, '2 4 6 8', 'format', /“6 8” is more than one number/)
refuses('a checksum', 'const mix = (a, b, c) => { for (let i = 0; i < 6; i++) { a = (a ^ b << 3) >>> 0; b = (b ^ c >>> 2 ^ a) >>> 0; c = (c ^ a << 5 ^ b) >>> 0; } return [a, b, c]; };\nconsole.log(mix(1234567, 7654321, 1928374).map(x => x.toString(16)).join("-"));', 0, 'aaaa-bbbb-cccc', 'several', /worked out from many of the same values/)
refuses('letters out of a table', 'const T = "0123456789abcdef";\nlet h = 7, out = "";\nfor (const c of "Rose") { h = (h * 33 + c.charCodeAt(0)) % 65536; out += T[h >> 12] + T[h & 15]; }\nconsole.log(out);', 0, 'zzzzzzzz', 'several', /picked out of `T` \(line 1\) one at a time/)
