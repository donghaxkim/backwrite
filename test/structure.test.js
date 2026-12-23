import test from 'node:test'; import assert from 'node:assert/strict'
import { run } from '../src/index.js'
import { headless } from './structure-corpus.js'
const plain = src => { const out = []; new Function('console', src)({ log: (...a) => out.push(...a) }); return out }

for (const c of headless) test('structure: ' + c.name, () => {
  const p = run(c.src), r = p[c.act](c.at)
  if (c.want.refuse) { assert.equal(r.ok, false, 'should refuse, gave:\n' + r.source); assert.match(r.reason, c.want.refuse); assert.equal(r.source, c.src); return }
  assert.ok(r.ok, r.reason); assert.equal(r.source, c.want)
  assert.equal(plain(r.source).length, plain(c.src).length + (c.act === 'remove' ? -1 : 1))
})

test('structure: random layouts, checked by the plain program alone', () => {
  let s = 11; const R = n => (s = (s * 48271) % 2147483647) % n, pick = l => l[R(l.length)]
  let ok = 0, refused = 0
  for (let i = 0; i < 1500; i++) {
    const n = 1 + R(5), multi = R(3), nl = multi === 2 ? '\n  ' : ''
    const row = k => pick([`${100 + k}`, `(${100 + k})`, `{ n: ${100 + k} }`, `{\n    n: ${100 + k},\n  }`, `[${100 + k}, ${500 + k}]`])
    const note = () => pick(['', '', '', ' /* a, ] b */', multi === 2 ? ' // c, ] d' : ''])
    let src = 'const a = [' + (multi === 2 && !R(3) ? '\n  // head' : '')
    for (let k = 0; k < n; k++) { const last = k === n - 1; src += (nl || (k ? pick([' ', '', '\n    ']) : '')) + (multi === 2 && !R(5) ? '// above\n  ' : '') + row(k) + (last && R(2) ? '' : ',') + note() }
    src += (multi === 2 || /\/\/[^\n]*$/.test(src) ? '\n' : '') + '];\na.forEach(x => console.log(x.n ?? x[0] ?? x));'
    const was = plain(src), k = R(n), act = pick(['remove', 'duplicate']), r = run(src)[act](k)
    if (!r.ok) { refused++; assert.equal(r.source, src); continue }
    ok++; const want = was.slice(); act === 'remove' ? want.splice(k, 1) : want.splice(k, 0, was[k])
    assert.deepEqual(plain(r.source), want, act + ' ' + k + '\n' + src + '\n=>\n' + r.source)
    assert.ok(!/[ \t]\n/.test(r.source) || /[ \t]\n/.test(src), 'leaves a trailing space:\n' + src + '\n=>\n' + r.source)
    // Removing a fresh copy must give the code back (exactly, when every row has its own line).
    const tidy = t => (multi === 2 ? t : t.replace(/\s+/g, '')).replace(/,(\s*\])/g, '$1')
    if (act === 'duplicate' && !/above|\/\*|\/\/ c/.test(src)) assert.equal(tidy(run(r.source).remove(k + 1).source), tidy(src))
  }
  console.log(`  random layouts: ${ok} right, ${refused} refused`); assert.ok(ok > 1400)
})
