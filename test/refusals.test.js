import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'

/** An edit that can't be done: check the kind, the words, and that `where` is the right place in the original source. */
function refuses(name, src, target, value, { kind, line, text, says, opts }) {
  test(name, () => {
    const p = run(src, opts), r = p.edit(target, value)
    assert.equal(r.ok, false, r.source)
    assert.equal(r.kind, kind, r.reason); assert.match(r.reason, says); assert.equal(r.source, src)
    assert.doesNotMatch(r.reason, /trail|provenance|literal|\bnode\b|traced/)
    if (line === undefined) return assert.equal(r.where, undefined)
    assert.deepEqual({ line: r.where.line, text: r.where.text }, { line, text })
    assert.equal(src.slice(r.where.start, r.where.end), text)
    assert.equal(src.slice(0, r.where.start).split('\n').length, line)
    assert.match(r.reason, new RegExp(`\\(line ${line}\\)`))
  })
}
const list = '// stock\nconst list = [\n  { n: 1 },\n  { n: 2 },\n];\n'

refuses('count: array length', list + 'console.log(list.length);', 0, 9, { kind: 'count', line: 6, text: 'list.length', says: /This is a count of `list`/ })
refuses('count: inside a sentence', list + 'const big = list.filter(x => x.n > 1).length;\nconsole.log(`${big} left`);', 0, '7 left', { kind: 'count', line: 6, text: 'list.filter(x => x.n > 1).length', says: /count of `list\.filter/ })
refuses('count: worked out from two counts', list + 'const all = list.length + list.length;\nconsole.log(all);', 0, 7, { kind: 'count', line: 6, text: 'list.length', says: /worked out from a count of `list`/ })
refuses('count: Set size', 'const s = new Set([1, 1, 2]);\nconsole.log(s.size);', 0, 5, { kind: 'count', line: 2, text: 's.size', says: /count of `s`/ })
refuses('count: Map size', 'const m = new Map([["a", 1]]);\n\nconsole.log(m.size);', 0, 5, { kind: 'count', line: 3, text: 'm.size', says: /count of `m`/ })
refuses('count: letters', 'const w = "hey";\nconsole.log(w.length);', 0, 5, { kind: 'count', line: 2, text: 'w.length', says: /number of letters in `w`/ })
refuses('count: an optional chain', list + 'console.log(list?.length);', 0, 5, { kind: 'count', line: 6, text: 'list?.length', says: /count of `list`/ })
refuses('count: returned, not printed', 'const l = [1];\nreturn { n: l.length };', 'return.n', 6, { kind: 'count', line: 2, text: 'l.length', says: /count of `l`/ })

refuses('comparison', 'const a = 3;\nconsole.log(a > 2);', 0, 'false', { kind: 'comparison', line: 2, text: 'a > 2', says: /yes\/no answer to `a > 2`/ })
refuses('comparison: includes', 'const a = [3];\nconsole.log(a.includes(3));', 0, 'false', { kind: 'comparison', line: 2, text: 'a.includes(3)', says: /yes\/no answer/ })
refuses('branch: which return ran', 'const a = 3;\nfunction f(x) {\n  if (x > 2) return true;\n  return false;\n}\nconsole.log(f(a));', 0, 'false', { kind: 'branch', line: 3, text: 'x > 2', says: /`x > 2` \(line 3\) was true/ })
refuses('branch: a ? b : c', 'const a = 1;\nconsole.log(a > 2 ? true : false);', 0, 'true', { kind: 'branch', line: 2, text: 'a > 2', says: /was false/ })
refuses('branch: the edit would flip an if', 'const price = 150;\nlet p = price;\nif (price > 100) {\n  p = price - 50;\n} else {\n  p = 7 * 1;\n}\nconsole.log("$" + p);', 0, '$20', { kind: 'branch', line: 3, text: 'price > 100', says: /Changing `price` \(line 1\) would get there, but then `price > 100` \(line 3\) turns false/, opts: { locked: l => l.value !== 150 } })
refuses('branch: the edit would drop out of a filter', 'const v = [5, 20];\nconst s = v.filter(\n  x => x > 10\n);\nconsole.log(s.join());', 0, '3', { kind: 'branch', line: 3, text: 'x > 10', says: /turns false/, opts: { locked: l => l.value === 10 } })
test('a check that flips but is not to blame is not blamed', () => {
  const r = run('const p = [["A", 9], ["B", 5]];\nif (p[1][1] > 8) console.log;\np.sort((a, b) => b[1] - a[1]).forEach((x, i) => console.log((i + 1) + ". " + x[0] + " " + x[1]));').edit(1, '2. B 50')
  assert.equal(r.ok, false); assert.equal(r.kind, 'moved'); assert.equal(r.where, undefined)
})

refuses('date: today', 'const d = new Date();\nconsole.log(d.getFullYear());', 0, 2050, { kind: 'date', line: 1, text: 'new Date()', says: /current date and time/ })
refuses('date: Date.now', 'const t =\n  Date.now();\nconsole.log(t);', 0, 5, { kind: 'date', line: 2, text: 'Date.now()', says: /current date and time/ })
refuses('date: a fixed one', 'const d = new Date(2024, 0, 5);\nconsole.log("On " + d.toLocaleDateString("en-US"));', 0, 'On 1/6/2024', { kind: 'date', line: 1, text: 'new Date(2024, 0, 5)', says: /backwards through dates/ })
refuses('date: printed whole', 'const d = new Date(2024, 0, 5);\nconsole.log(`${d}`);', 0, 'Friday', { kind: 'date', line: 1, text: 'new Date(2024, 0, 5)', says: /comes from a date/ })
refuses('random', 'const r = Math.random();\nconsole.log(`got ${r}`);', 0, 'got 1', { kind: 'random', line: 1, text: 'Math.random()', says: /random number/ })

const json = 'const text = \'{"price": 5, "rows": [{"n": 1}]}\';\nconst o = JSON.parse(text);\n'
refuses('lost: JSON.parse', json + 'console.log(o.price);', 0, 6, { kind: 'lost', line: 2, text: 'JSON.parse(text)', says: /comes out of `JSON\.parse\(text\)`/ })
refuses('lost: JSON.parse, deep inside', json + 'console.log("n: " + o.rows.map(r => r.n)[0]);', 0, 'n: 6', { kind: 'lost', line: 2, text: 'JSON.parse(text)', says: /comes out of/ })
refuses('lost: replacing with a pattern', 'const s = "a-b";\nconst t = s.replace(/-/g, "+");\nconsole.log("Hi " + t);', 0, 'Hi a*b', { kind: 'lost', line: 2, text: 's.replace(/-/g, "+")', says: /comes out of/ })
refuses('lost: a Set', 'const q = [...new Set(["a", "b"])];\nconsole.log(q[0]);', 0, 'x', { kind: 'lost', line: 1, text: 'new Set(["a", "b"])', says: /which is a Set/ })
refuses('lost: the keys of a Map', 'const m = new Map();\nm.set("East", 1);\nfor (const [k, v] of m) console.log(k + ": " + v);', 0, 'North: 1', { kind: 'lost', line: 3, text: 'm', says: /keys of a Map/ })
refuses('name: Object.keys', 'const o = { a: 1 };\nconsole.log(Object.keys(o)[0]);', 0, 'x', { kind: 'name', line: 2, text: 'Object.keys(o)', says: /name inside an object/ })
refuses('name: for in', 'const o = { a: 1 };\nfor (const k in o) console.log(k);', 0, 'x', { kind: 'name', line: 2, text: 'o', says: /name inside an object/ })
refuses('outside: data', 'const tax = 1;\nconsole.log(data.price);', 0, 9, { kind: 'outside', line: 2, text: 'data', says: /outside your code/, opts: { globals: { data: { price: 3 } } } })
refuses('outside: a function', 'console.log(ask());', 0, 9, { kind: 'outside', line: 1, text: 'ask()', says: /outside your code/, opts: { globals: { ask: () => 3 } } })
test('outside data is not changed by asking why', () => { const data = { rows: [{ n: 3 }] }; run('console.log(data.rows[0].n);', { globals: { data } }).edit(0, 9); assert.deepEqual(data, { rows: [{ n: 3 }] }); assert.equal(typeof data.rows[0].n, 'number') })

refuses('locked: names what is locked', 'const price = 5;\nconst qty = 3;\nconsole.log(price * qty);', 0, 30, { kind: 'locked', line: 1, text: '5', says: /locked: `price` \(line 1\) and `qty` \(line 2\)/, opts: { locked: () => true } })
refuses('limit: a cap', 'const s = 50;\nconst c = Math.min(100, s);\nconsole.log(c + "%");', 0, '120%', { kind: 'limit', line: 2, text: 'Math.min(100, s)', says: /never goes above 100/ })
refuses('limit: a floor', 'const s = 50;\nconst c = Math.max(0, s);\nconsole.log(c);', 0, -5, { kind: 'limit', line: 2, text: 'Math.max(0, s)', says: /never goes below 0/ })
refuses('limit: a bar measured against the tallest', 'const data = [40, 100];\nconst max = Math.max(...data);\nconsole.log(data[1] / max);', 0, 1.5, { kind: 'limit', line: 2, text: 'Math.max(...data)', says: /moves along with it/ })
refuses('number: text where a number goes', '\nconst s = 50;\nconsole.log("$" + s);', 0, '$lots', { kind: 'number', line: 2, text: '50', says: /needs a number/ })
refuses('several parts at once', 'const n = 4, m = 5;\nconsole.log(n + " and " + m);', 0, '5 and 6', { kind: 'several', says: /one part at a time/ })
refuses('no known cause: stay general', 'const n = 4;\nconsole.log(n * n);', 0, -6, { kind: 'none', says: /No single number or text/ })
refuses('a maximum that is not to blame is not blamed', 'const n = 4;\nconsole.log(Math.max(n * n, 2) + 0 * 1);', 0, NaN, { kind: 'number', says: /needs a number/ })
refuses('a value we cannot place: stay general', 'const [{ length }] = [[1]];\nconsole.log(length);', 0, 4, { kind: 'unknown', says: /did not come from/ })

test('asking why does not print, or change the program', () => {
  const said = [], p = run('let calls = 0;\nconst l = [1];\ncalls++;\nconsole.log(l.length, calls);', { console: { log: (...a) => said.push(a) } }), r = p.edit(0, 9)
  assert.equal(r.program, p); assert.deepEqual(said, [[1, 1]])
})
test('labels do not change what programs print', async () => {
  const { corpus } = await import('./corpus.js'), { corpus: more } = await import('./holdout.js')
  for (const c of [...corpus, ...more]) { const p = run(c.src); p.why('none'); assert.ok(p.explained, c.name); assert.deepEqual(p.explained.logs, p.logs, c.name); assert.equal(p.explained.error, null, c.name); assert.deepEqual([...p.explained.outputs.keys()].filter(k => p.outputs.has(k)), [...p.outputs.keys()], c.name) }
})
