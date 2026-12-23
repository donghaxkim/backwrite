// EXPERIMENTAL. Expectations were written before the first run (see docs/react-first-run.txt).
// Each step is a real click, keystroke or drag in Chrome. After every step the final source goes
// through esbuild's JSX transform and untouched React, and that page must equal the edited one.
import test, { after, before } from 'node:test'; import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { transform } from 'esbuild'

let b, p; const errs = []
before(async () => {
  b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
  p = await b.newPage({ viewport: { width: 1360, height: 900 } })
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()))
  await p.goto(new URL('../dist/react-demo.html', import.meta.url).href)
})
after(() => b?.close())

const src = () => p.inputValue('textarea'), text = () => p.innerText('#root'), said = () => p.innerText('#said')
const show = async (s, strict) => { errs.length = 0; await p.evaluate(([s, strict]) => { document.querySelector('#strict').checked = strict; window.demo.show(s) }, [s, strict]) }
const rectOf = (t, i) => p.evaluate(([t, i]) => {
  const w = document.createTreeWalker(document.querySelector('#root'), 4), hits = []
  while (w.nextNode()) if (w.currentNode.data.trim() === t.trim()) hits.push(w.currentNode)
  if (!hits[i]) throw new Error('no text ' + t)
  const r = document.createRange(); r.selectNodeContents(hits[i]); const q = r.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }
}, [t, i])
async function retype(from, to, i = 0) {
  const r = await rectOf(from, i); await p.mouse.click(r.x, r.y)
  assert.equal(await p.locator('input[data-backwrite]').count(), 1, 'an editor opens on ' + from)
  await p.keyboard.press('Control+A'); await p.keyboard.type(to); await p.keyboard.press('Enter'); await p.waitForTimeout(60)
}
async function drag(sel, dx, dy, at, i = 0) {
  const l = p.locator('#root ' + sel).nth(i), r = await l.boundingBox(), x = r.x + r.width * at[0], y = r.y + r.height * at[1]
  await p.mouse.move(x, y); await p.mouse.down(); for (let k = 1; k <= 6; k++) { await p.mouse.move(x + dx * k / 6, y + dy * k / 6); await p.waitForTimeout(25) }
  await p.waitForTimeout(50); await p.mouse.up(); await p.waitForTimeout(60)
  return { before: r, after: await l.boundingBox() }
}
/** Independent check: different JSX transform, no Backwrite, same page. `redo` lists what to click first. */
async function honest(redo) {
  const { code } = await transform(await src(), { loader: 'jsx', format: 'cjs', jsx: 'transform' })
  const [shown, plain] = await p.evaluate(async ([code, redo]) => {
    const { React, createRoot } = window.demo.react, module = { exports: {} }
    new Function('require', 'module', 'exports', 'React', code)(() => React, module, module.exports, React)
    const d = document.createElement('div'); document.body.append(d)
    const r = createRoot(d); globalThis.IS_REACT_ACT_ENVIRONMENT = true
    React.act(() => r.render(React.createElement(module.exports.default)))
    for (const q of redo || []) React.act(() => d.querySelector(q).click())
    const h = d.innerHTML; React.act(() => r.unmount()); d.remove(); globalThis.IS_REACT_ACT_ENVIRONMENT = false
    return [document.querySelector('#root').innerHTML, h]
  }, [code, redo])
  assert.equal(shown, plain)
  assert.deepEqual(errs, [], 'nothing in the console')
}

const cases = {
  async 'calculated total'(s) {
    await show(`const qty = 3;\nconst price = 180;\nexport default function App() {\n  return <h2>Total: \${qty * price}</h2>;\n}`, s)
    await retype('540', '600'); assert.match(await src(), /price = 200;/); assert.equal(await text(), 'Total: $600'); await honest()
    await retype('Total: $', 'You pay: $'); assert.match(await src(), /<h2>You pay: \$\{qty \* price\}<\/h2>/); await honest()
  },
  async 'list with keys'(s) {
    await show(`const items = [{ id: 1, name: "Tea", cost: 4 }, { id: 2, name: "Cake", cost: 6 }];\nexport default function App() {\n  return <div><ul>{items.map(i => <li key={i.id}>{i.name}: {i.cost}</li>)}</ul><b>{items.reduce((t, i) => t + i.cost, 0)}</b></div>;\n}`, s)
    await retype('Cake', 'Scone'); assert.match(await src(), /name: "Scone", cost: 6/); await honest()
    await retype('6', '9'); assert.match(await src(), /cost: 9 }\]/); assert.match(await text(), /13/); await honest()
    await retype('13', '15'); assert.match(await text(), /15/); await honest()
  },
  async 'conditional'(s) {
    await show(`const count = 5;\nexport default function App() {\n  return <p>{count > 3 ? <b>{count}</b> : <i>few</i>}{count > 100 && <u>many</u>}</p>;\n}`, s)
    await retype('5', '6'); assert.match(await src(), /count = 6;/); await honest()
    const was = await src(); await retype('6', '2'); assert.equal(await text(), '6', 'going below the branch is refused'); assert.equal(await src(), was); await honest()
  },
  async 'props through 3 levels'(s) {
    await show(`const Price = ({ amount }) => <span>{amount.toFixed(2)}</span>;\nfunction Card({ amount, title }) { return <div><h3>{title}</h3><Price amount={amount} /></div>; }\nexport default function App() { return <Card title="Chair" amount={25 * 4} />; }`, s)
    await retype('100.00', '120.00'); assert.match(await src(), /amount=\{30 \* 4\}/); await honest()
    await retype('Chair', 'Stool'); assert.match(await src(), /title="Stool"/); await honest()
  },
  async 'style bar chart'(s) {
    await show(`const data = [40, 80, 60];\nexport default function App() {\n  return <div style={{ display: "flex", alignItems: "flex-end", height: 260, gap: 10 }}>{data.map((n, i) => <div key={i} className="bar" style={{ width: 50, height: n * 2, background: "teal" }} />)}</div>;\n}`, s)
    const r = await drag('.bar', 0, -40, [0.5, 0.05], 1)
    assert.ok(Math.abs(r.before.y - 40 - r.after.y) < 2, `top moved ${r.before.y - r.after.y}`); assert.match(await src(), /\[40, 100, 60\]/); assert.match(await src(), /n \* 2/); await honest()
  },
  async 'percent width bars'(s) {
    await show(`const share = 40;\nexport default function App() {\n  return <div style={{ width: 400 }}><div className="bar" style={{ width: \`\${share}%\`, height: 30, background: "teal" }} />{share}%</div>;\n}`, s)
    const r = await drag('.bar', 40, 0, [0.97, 0.5]); assert.ok(Math.abs(r.after.width - 200) < 3); assert.match(await src(), /share = 50;/); await honest()
  },
  async 'svg chart'(s) {
    await show(`const temps = [12, 19, 15];\nfunction Col({ i, v }) { return <g><rect x={i * 60} y={200 - v * 8} width={50} height={v * 8} /><text x={i * 60 + 10} y={190 - v * 8}>{v}°</text></g>; }\nexport default function App() {\n  return <svg viewBox="0 0 200 200" width="200" height="200">{temps.map((v, i) => <Col key={i} i={i} v={v} />)}</svg>;\n}`, s)
    const r = await drag('rect', 0, -24, [0.5, 0.05], 0); assert.ok(Math.abs(r.before.y - 24 - r.after.y) < 2); assert.match(await src(), /\[15, 19, 15\]/); await honest()
    await retype('19', '10'); assert.match(await src(), /\[15, 10, 15\]/); await honest()
  },
  async 'useState counter: start value, then after clicks'(s) {
    await show(`import React, { useState } from 'react';\nexport default function App() {\n  const [n, setN] = useState(5);\n  return <div><p>{n}</p><button onClick={() => setN(n + 1)}>more</button></div>;\n}`, s)
    await retype('5', '8'); assert.match(await src(), /useState\(8\)/); await honest()
    await p.click('#use'); await p.click('#root button'); await p.click('#root button'); assert.match(await text(), /^10/)
    await p.click('#edit'); await retype('10', '20'); assert.match(await src(), /useState\(18\)/); assert.match(await text(), /^20/); assert.match(await src(), /n \+ 1/)
    await honest(['button', 'button'])
  },
  async 'useMemo'(s) {
    await show(`import { useMemo } from 'react';\nconst rows = [10, 20, 30];\nexport default function App() {\n  const mean = useMemo(() => rows.reduce((a, b) => a + b, 0) / rows.length, [rows]);\n  return <p>Mean {mean.toFixed(1)}</p>;\n}`, s)
    await retype('20.0', '22.0'); assert.equal(await text(), 'Mean 22.0'); assert.match(await src(), /rows = \[(16, 20, 30|10, 26, 30|10, 20, 36)\]/); await honest()
  },
  async 'fragments'(s) {
    await show(`import { Fragment } from 'react';\nconst w = 4;\nexport default function App() {\n  return <><p>{w * 5}</p><Fragment><p>side {w}</p></Fragment></>;\n}`, s)
    await retype('20', '35'); assert.match(await src(), /w = 7;/); assert.match(await text(), /side 7/); await honest()
  },
  async 'default props'(s) {
    await show(`function Badge({ label = "New", size = 12 }) {\n  return <span style={{ fontSize: size * 2 }}>{label} {size}</span>;\n}\nexport default function App() { return <p><Badge /></p>; }`, s)
    await retype('New', 'Sale'); assert.match(await src(), /label = "Sale"/); await honest()
    await retype('12', '15'); assert.match(await src(), /size = 15/); await honest()
  },
  async 'component that returns only text'(s) {
    await show(`function Answer() { return 6 * 7; }\nexport default function App() { return <p>Answer: <Answer /></p>; }`, s)
    await retype('42', '48'); assert.match(await src(), /return 6 \* 8|return 8 \* 6/); await honest()
  },
  async 'children passed through'(s) {
    await show(`const name = "Ana";\nfunction Box({ children }) { return <div className="box">{children}</div>; }\nexport default function App() { return <Box>Hello {name}<em>!</em></Box>; }`, s)
    await retype('Ana', 'Bo'); assert.match(await src(), /name = "Bo"/); await honest()
  },
  async 'context'(s) {
    await show(`import { createContext, useContext } from 'react';\nconst Unit = createContext(1);\nfunction Size() { return <b>{useContext(Unit) * 3}</b>; }\nexport default function App() { return <Unit.Provider value={7}><Size /></Unit.Provider>; }`, s)
    await retype('21', '30'); assert.match(await src(), /value=\{10\}/); await honest()
  },
  async 'controlled input'(s) {
    await show(`import { useState } from 'react';\nexport default function App() {\n  const [name, setName] = useState("Kim");\n  const greeting = "Hi";\n  return <div><input value={name} onChange={e => setName(e.target.value)} /><p>{greeting} {name}</p></div>;\n}`, s)
    await retype('Kim', 'Lee'); assert.match(await src(), /useState\("Lee"\)/); await honest()
    await p.click('#use'); await p.fill('#root input', 'Max'); assert.match(await text(), /Hi Max/); await p.click('#edit')
    await retype('Hi', 'Bye'); assert.match(await src(), /greeting = "Bye"/); assert.match(await text(), /Bye Max/, 'what was typed is still there')
  },
  async 'state set in an effect'(s) {
    await show(`import { useState, useEffect } from 'react';\nconst base = 7;\nexport default function App() {\n  const [n, setN] = useState(0);\n  useEffect(() => { setN(base * 2); }, []);\n  return <p>{n}</p>;\n}`, s)
    await retype('14', '20'); assert.match(await src(), /base = 10;/); assert.equal(await text(), '20'); await honest()
  },
  async 'a count has no trail and is refused'(s) {
    await show(`const list = ["a", "b"];\nexport default function App() { return <p>{list.length}</p>; }`, s)
    const was = await src(), r = await p.evaluate(() => { const a = window.demo.app, o = [...a.program.outputs.values()].find(o => o.value === '2'); const r = a.edit(o.key, '5'); return { ok: r.ok, reason: r.reason } })
    assert.equal(r.ok, false); assert.match(r.reason, /did not come from a number|no trail|count/); assert.equal(await src(), was); await honest()
  },
  async 'JSX text: entities, several lines'(s) {
    await show(`export default function App() {\n  return (\n    <p title="a &quot;b&quot;">\n      Fish &amp; chips\n      for two\n    </p>\n  );\n}`, s)
    assert.equal(await text(), 'Fish & chips for two')
    await retype('Fish & chips for two', 'Fish & peas for two'); assert.match(await src(), /\n      Fish & peas\n      for two\n/); await honest()
    await retype('Fish & peas for two', 'Fish & peas for <3'); assert.match(await src(), /\n      for &lt;3\n/); await honest()
  },
}
// Second set, written after the first one ran and before it was run itself (docs/react-second-run.txt).
const more = {
  async 'memo and forwardRef'(s) {
    await show(`import { memo, forwardRef, useRef } from 'react';\nconst A = memo(({ n }) => <b>{n * 2}</b>);\nconst B = forwardRef((props, ref) => <i ref={ref}>{props.n + 1}</i>);\nexport default function App() { const r = useRef(null); return <p><A n={4} /><B ref={r} n={10} /></p>; }`, s)
    await retype('8', '14'); assert.match(await src(), /<A n=\{7\}/); await honest(); await retype('11', '21'); assert.match(await src(), /n=\{20\}/); await honest()
  },
  async 'reducer with object state'(s) {
    await show(`import { useReducer } from 'react';\nconst step = 5;\nfunction reduce(s, a) { return a.type === "add" ? { ...s, n: s.n + a.by } : s; }\nexport default function App() {\n  const [s, send] = useReducer(reduce, { n: 20 });\n  return <div><p>{s.n}</p><button onClick={() => send({ type: "add", by: step })}>add</button></div>;\n}`, s)
    await retype('20', '40'); assert.match(await src(), /n: 40/); await p.click('#use'); await p.click('#root button'); await p.click('#root button'); assert.match(await text(), /^50/); await p.click('#edit')
    await retype('50', '60'); assert.match(await text(), /^60/); await honest(['button', 'button'])
  },
  async 'custom hook and useCallback'(s) {
    await show(`import { useState, useCallback } from 'react';\nfunction useCount(start) { const [n, set] = useState(start); return [n, useCallback(() => set(x => x + 1), [])]; }\nexport default function App() { const [n, up] = useCount(3); return <div><p>{n} items</p><button onClick={up}>up</button></div>; }`, s)
    await retype('3', '9'); assert.match(await src(), /useCount\(9\)/); await p.click('#use'); await p.click('#root button'); assert.match(await text(), /^10 items/); await p.click('#edit'); await honest(['button'])
  },
  async 'class component'(s) {
    await show(`import React from 'react';\nclass Sum extends React.Component {\n  state = { n: 6 };\n  render() { return <p>{this.state.n * 2} for {this.props.who}</p>; }\n}\nexport default function App() { return <Sum who="us" />; }`, s)
    await retype('12', '18'); assert.match(await src(), /n: 9/); await honest()
  },
  async 'cloneElement and Children'(s) {
    await show(`import { Children, cloneElement } from 'react';\nfunction Row({ children, gap }) { return <div>{Children.map(children, c => cloneElement(c, { style: { marginLeft: gap } }))}</div>; }\nexport default function App() { return <Row gap={8}><b>{3 * 5}</b><i>x</i></Row>; }`, s)
    await retype('15', '30'); assert.match(await text(), /30/); await honest()
  },
  async 'render prop'(s) {
    await show(`function Data({ children }) { return <p>{children(12)}</p>; }\nexport default function App() { return <Data>{n => n * 3}</Data>; }`, s)
    await retype('36', '45'); assert.match(await src(), /children\(15\)/); await honest()
  },
  async 'sorted keyed list: an edit that reorders'(s) {
    await show(`const items = [{ id: "a", n: 5 }, { id: "b", n: 9 }, { id: "c", n: 7 }];\nexport default function App() { return <ol>{[...items].sort((x, y) => x.n - y.n).map(i => <li key={i.id}>{i.n}</li>)}</ol>; }`, s)
    await retype('5', '8'); assert.match(await src(), /id: "a", n: 8/); assert.deepEqual((await text()).match(/\d/g), ['7', '8', '9']); await honest()
  },
  async 'filter by state, then edit what is left'(s) {
    await show(`import { useState } from 'react';\nconst all = [{ id: 1, n: 3 }, { id: 2, n: 30 }];\nexport default function App() { const [min, setMin] = useState(0); return <div><button onClick={() => setMin(10)}>big</button>{all.filter(x => x.n > min).map(x => <p key={x.id}>{x.n}</p>)}</div>; }`, s)
    await p.click('#use'); await p.click('#root button'); assert.doesNotMatch(await text(), /\n3\n/); await p.click('#edit')
    await retype('30', '50'); assert.match(await src(), /id: 2, n: 50/); await honest(['button'])
  },
  async 'effect without deps that sets the same value'(s) {
    await show(`import { useState, useEffect } from 'react';\nexport default function App() { const [n, setN] = useState(1); useEffect(() => { setN(4 + 4); }); return <p>{n}</p>; }`, s)
    await retype('8', '10'); assert.equal(await text(), '10'); await honest()
  },
  async 'toLocaleString and Intl'(s) {
    await show(`const price = 1200;\nconst f = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });\nexport default function App() { return <div><p>{f.format(price * 2)}</p><b>{(price * 3).toLocaleString("en-US")}</b></div>; }`, s)
    await retype('$2,400.00', '$3,000.00'); assert.match(await src(), /price = 1500/); assert.match(await text(), /4,500/); await honest()
  },
  async 'translate and circle'(s) {
    await show(`const at = { x: 40, y: 30 };\nexport default function App() { return <div><div className="box" style={{ width: 40, height: 40, background: "teal", transform: \`translate(\${at.x}px, \${at.y}px)\` }} /><svg width="300" height="120"><circle cx={at.x + 60} cy={60} r="12" /></svg></div>; }`, s)
    let r = await drag('.box', 30, 20, [0.5, 0.5]); assert.ok(Math.abs(r.after.x - r.before.x - 30) < 2 && Math.abs(r.after.y - r.before.y - 20) < 2, JSON.stringify(r)); await honest()
    r = await drag('circle', 25, 0, [0.5, 0.5]); assert.ok(Math.abs(r.after.x - r.before.x - 25) < 2); await honest()
  },
  async 'options in a select'(s) {
    await show(`const n = 2;\nexport default function App() { return <div><select defaultValue="b"><option value="a">{n} cm</option><option value="b">{n * 2} cm</option></select><p>{n * 10}</p></div>; }`, s)
    await retype('20', '30'); assert.match(await src(), /n = 3/); await honest()
  },
  async 'numbers inside text, split across lines of JSX'(s) {
    await show(`const user = { first: "Ada", age: 36 };\nexport default function App() {\n  return (\n    <p>\n      {user.first} is {user.age}\n      {" "}years old, born in {2025 - user.age}\n    </p>\n  );\n}`, s)
    await retype('1989', '1990'); assert.match(await text(), /born in 1990/); await honest()
  },
  async 'children in a list, nested maps'(s) {
    await show(`const grid = [[1, 2], [3, 4]];\nexport default function App() { return <table><tbody>{grid.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c * 10}</td>)}</tr>)}</tbody></table>; }`, s)
    await retype('30', '70'); assert.match(await src(), /\[7, 4\]/); await honest()
  },
  async 'inner HTML set by hand still renders'(s) {
    await show(`const n = 3;\nexport default function App() { return <div><p dangerouslySetInnerHTML={{ __html: "<b>" + n + "</b>" }} /><i>{n}</i></div>; }`, s)
    await retype('3', '4', 1); assert.match(await src(), /n = 4/); await honest()
  },
  async 'other imports are refused with a clear message'(s) {
    await show(`import x from 'lodash';\nexport default function App() { return <p>{x}</p>; }`, s); assert.match(await said(), /Only imports from 'react'/)
  },
  async 'a component that throws says so'(s) {
    await show(`export default function App() { return <p>{null.x}</p>; }`, s); assert.match(await said(), /null/)
  },
}
for (const strict of [false, true]) for (const [name, f] of [...Object.entries(cases), ...Object.entries(more)]) test(name + (strict ? ' (StrictMode)' : ''), () => f(strict))
