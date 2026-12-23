// One change in the code that shows in several places of one text.
import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'

/** The new source must print the wanted text on its own, with no Backwrite. */
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(a.join(' ')) }); return out }
function edits(name, src, to, has, opts) {
  test(name, () => {
    const r = run(src, opts).edit(0, to)
    assert.equal(r.ok, true, r.reason)
    assert.equal(plain(r.source)[0], to)
    assert.ok(r.source.includes(has), r.source)
  })
}
function refuses(name, src, to, kind, says = /./, opts) {
  test(name, () => { const r = run(src, opts).edit(0, to); assert.equal(r.ok, false, r.source); assert.equal(r.kind, kind, r.reason); assert.match(r.reason, says); assert.equal(r.source, src) })
}

// numbers
edits('a number and what is worked out from it', 'const c = 25;\nconsole.log(`${c}C is ${c * 1.8 + 32}F`);', '30C is 86F', 'c = 30')
edits('three amounts from one price', 'const p = 100, t = 0.2;\nconsole.log(`$${p.toFixed(2)} + $${(p * t).toFixed(2)} = $${(p * (1 + t)).toFixed(2)}`);', '$150.00 + $30.00 = $180.00', 'p = 150')
edits('the rounded piece comes first', 'const r = 3.14159;\nconsole.log(`${Math.round(r)} (${r.toFixed(2)})`);', '6 (6.28)', 'r = 6.28')
edits('grouped digits', 'const p = 1000;\nconsole.log(`${p.toLocaleString("en-US")} / ${(p * 3).toLocaleString("en-US")}`);', '2,500 / 7,500', 'p = 2500')
edits('a percentage', 'const q = 0.25;\nconsole.log(`${(q * 100).toFixed(0)}% of 80 is ${q * 80}`);', '50% of 80 is 40', 'q = 0.5')
edits('padded clock times', 'const h = 8;\nconsole.log(`${String(h).padStart(2, "0")}:00-${String(h + 1).padStart(2, "0")}:00`);', '10:00-11:00', 'h = 10')
edits('nothing between the numbers', 'const n = 5;\nconsole.log(`${n}${n * 2}`);', '612', 'n = 6')
edits('only a real run can tell: a recursion', 'const f = n => n < 2 ? n : f(n - 1) + f(n - 2);\nconst w = 10;\nconsole.log(`f(${w}) = ${f(w)}`);', 'f(12) = 144', 'w = 12')
edits('the number, not the words between', 'const n = 5;\nconsole.log(`${n} and ${n}`);', '55 and 55', 'n = 55')
edits('a number inside a text', 'const w = "20px";\nconsole.log(`${parseInt(w)} and ${parseInt(w) * 2}`);', '30 and 60', '"30px"')
edits('data rather than the zero a sum starts from', 'const a = [2, 3, 5];\nconst t = a.reduce((x, y) => x + y, 0);\nconsole.log(`total ${t}, half ${t / 2}`);', 'total 12, half 6', ', 0)')
// text
edits('a separator', 'console.log([1, 2, 3, 4].map(x => x * x).join("-"));', '1/4/9/16', '"/"')
edits('a longer separator, around a repeat of itself', 'console.log(["a", "b", "c"].join(" > "));', 'a -> b -> c', '" -> "')
edits('an empty separator filled in', 'console.log(["a", "b", "c"].join(""));', 'a-b-c', '"-"')
edits('a separator taken out', 'console.log(["a", "b", "c"].join("-"));', 'abc', 'join("")')
edits('a separator inside padding', 'console.log(["a", "b", "c"].join("-").padEnd(8) + "|");', 'a/b/c   |', '"/"')
edits('words in a loop, trimmed at the end', 'console.log(["a", "b", "c"].map(x => `${x}; `).join("").trim());', 'a, b, c,', '`${x}, `')
edits('a name in capitals and not', 'const w = "ann";\nconst c = w[0].toUpperCase() + w.slice(1);\nconsole.log(c + " met " + c + " (" + w + ")");', 'Maria met Maria (maria)', '"maria"')
edits('a first name and the whole name', 'const full = "Ann Lee";\nconst f = full.split(" ")[0];\nconsole.log(`${f}: ${full}`);', 'Anne: Anne Lee', '"Anne Lee"')
test('hundreds of pieces', () => {
  const src = 'console.log(Array.from({ length: 800 }, (_, i) => i * 7).join("-"));', p = run(src), to = String(p.logged[0].value).replaceAll('-', '/')
  const t = Date.now(), r = p.edit(0, to), half = run(src).edit(0, to.replace('/', '-'))
  assert.equal(r.ok, true, r.reason); assert.equal(plain(r.source)[0], to); assert.equal(half.ok, false)
  assert.ok(Date.now() - t < 3000)
})

// refusals
refuses('two numbers would have to change, and both are named', 'const n = 4;\nconst m = 5;\nconsole.log(n + " and " + m);', '5 and 6', 'several', /`n` \(line 1\) and `m` \(line 2\)\. Try changing one part at a time/)
refuses('two numbers that happen to be the same', 'const a = 4, b = 4;\nconsole.log(`${a} and ${b}`);', '6 and 6', 'several')
refuses('one number, but the pieces disagree', 'const n = 4;\nconsole.log(`${n} and ${n + 1}`);', '5 and 7', 'several')
refuses('some separators but not all', 'console.log(["a", "b", "c", "d"].join(" "));', 'a/b c/d', 'several')
refuses('a word between that would turn', 'const n = 3;\nconsole.log(`${n} ${n > 4 ? "big" : "small"} ${n * 2}`);', '6 small 12', 'branch', /`n > 4`/)
refuses('counts are not faked by changing the formula', 'let n = 0;\nfor (const x of [1, 2, 3]) n++;\nconsole.log(`${n} of ${n}`);', '4 of 4', 'formula')
refuses('a counting loop is left alone', 'let s = "";\nfor (let i = 1; i <= 3; i++) s += `${i} `;\nconsole.log(s);', '2 3 4 ', 'formula')
refuses('a locked number stays', 'const c = 25;\nconsole.log(`${c}C is ${c * 2}F`);', '30C is 60F', 'locked', /`c`/, { locked: () => true })
test('an extra mark is not waved through as a number', () => {
  const src = 'const a = 24, b = 15;\nconsole.log(`${[a, b, a].join("")} is`);', to = '24--15--24 is', r = run(src).edit(0, to)
  assert.equal(r.ok, true, r.reason); assert.equal(plain(r.source)[0], to)
  assert.equal(run('const a = 24;\nconsole.log(`${Math.round(a / 3)}`);').edit(0, '--8').ok, false)
  assert.equal(run('const a = 24;\nconsole.log("$" + a.toFixed(2));').edit(0, '$30').ok, true)
})
