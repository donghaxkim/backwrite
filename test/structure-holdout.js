// A second exam, written after the first one passed and before running any of it.
const page = s => `document.body.innerHTML = ${s};`
const swap = (src, a, b) => { if (!src.includes(a)) throw new Error('bad expectation: ' + a); return src.replace(a, () => b) }
const c = (name, src, at, act, want) => ({ name, src, at, act, want: typeof want === 'function' ? want(src) : want })
const no = re => ({ refuse: re })
const legend = `const parts = [
  { name: "Rent", cost: 900, color: "#c33" },
  { name: "Food", cost: 400, color: "#3a3" },
  { name: "Fun", cost: 150, color: "#33c" },
];
const total = parts.reduce((s, p) => s + p.cost, 0);
${page('`<div id="bar">${parts.map(p => `<i style="display:inline-block;height:20px;width:${p.cost / total * 300}px;background:${p.color}"></i>`).join("")}</div><ul>${parts.map(p => `<li>${p.name}: ${Math.round(p.cost / total * 100)}%</li>`).join("")}</ul>`')}`
export const holdout = [
  c('legend and bar from one list', legend, ['li', 1], 'remove', s => swap(s, '  { name: "Food", cost: 400, color: "#3a3" },\n', '')),
  c('table built with insertRow', `const people = [\n  ["Ann", 31],\n  ["Bob", 42],\n  ["Cy", 53],\n];\nconst t = document.createElement("table");\ndocument.body.append(t);\nfor (const [name, age] of people) {\n  const r = t.insertRow();\n  r.insertCell().textContent = name;\n  r.insertCell().textContent = age;\n}`, ['td', 3], 'remove', s => swap(s, '  ["Bob", 42],\n', '')),
  c('cards with a class and methods', `class Card { constructor(t, p) { this.t = t; this.p = p } html() { return \`<article><h3>\${this.t}</h3><p>$\${this.p.toFixed(2)}</p></article>\` } }\nconst cards = [new Card("A", 5), new Card("B", 7.5)];\n${page('cards.map(c => c.html()).join("")')}`, ['p', 0], 'remove', s => swap(s, 'new Card("A", 5), ', '')),
  c('ranked with places', `const s = [{ n: "Al", v: 4 }, { n: "Bo", v: 9 }, { n: "Cy", v: 6 }];\n${page('"<ol>" + [...s].sort((a, b) => b.v - a.v).map((x, i) => `<li>#${i + 1} ${x.n} (${x.v})${i === 0 ? " best" : ""}</li>`).join("") + "</ol>"')}`, ['li', 0], 'remove', s => swap(s, '{ n: "Bo", v: 9 }, ', '')),
  c('ticks without data beside each bar', `const d = [3, 5, 8];\nlet out = "";\nd.forEach((v, i) => { out += \`<rect x="\${i * 30}" y="0" width="20" height="\${v * 10}"/><line x1="\${i * 30}" y1="90" x2="\${i * 30 + 20}" y2="90" stroke="red"/>\`; });\n${page('`<svg width="200" height="100">${out}</svg>`')}`, ['rect', 1], 'remove', s => swap(s, '5, ', '')),
  c('a comment with a comma and a bracket', `const a = [\n  "x", /* not, ] this */\n  "y", // nor, ] this\n  "z"\n];\n${page('a.map(t => `<li>${t}</li>`).join("")')}`, ['li', 1], 'remove', s => swap(s, '  "y", // nor, ] this\n', '')),
  c('spread of two lists', `const base = ["x", "y"];\nconst a = [...base, "z"];\n${page('a.map(t => `<li>${t}</li>`).join("")')}`, ['li', 0], 'remove', s => swap(s, '"x", ', '')),
  c('empty message appears', `const a = ["x"];\n${page('"<ul>" + (a.length ? a.map(t => `<li>${t}</li>`).join("") : "<li><em>Nothing here</em></li>") + "</ul>"')}`, ['li', 0], 'remove', s => swap(s, '"x"', '')), // (the message has one element more than the row)
  c('string rows with an escaped newline', `const t = "a:1\\nb:2\\nc:3";\n${page('t.split("\\n").map(l => { const [k, v] = l.split(":"); return `<li>${k} ${v}</li>`; }).join("")')}`, ['li', 1], 'remove', s => swap(s, 'b:2\\n', '')),
  c('duplicate in a grouped list', `const g = [\n  { t: "A", kids: ["x", "y"] },\n  { t: "B", kids: ["z"] },\n];\nfor (const { t, kids } of g) {\n  const s = document.createElement("section");\n  const h = document.createElement("h2"); h.textContent = t;\n  s.append(h);\n  const u = document.createElement("ul");\n  for (const k of kids) { const l = document.createElement("li"); l.textContent = k; u.append(l); }\n  s.append(u);\n  document.body.append(s);\n}`, ['li', 2], 'duplicate', s => swap(s, '"z"', '"z", "z"')),
  c('featured row elsewhere', `const a = [{ n: "Al" }, { n: "Bo" }, { n: "Cy" }];\n${page('`<h1>${a[0].n}</h1><ul>${a.map(x => `<li>${x.n}</li>`).join("")}</ul>`')}`, ['li', 0], 'remove', s => swap(s, '{ n: "Al" }, ', '')),
  c('a row looked up by name', `const price = [{ id: "a", p: 2 }, { id: "b", p: 3 }];\nconst cart = ["a", "b", "a"];\n${page('cart.map(id => `<li>${id} costs ${price.find(x => x.id === id).p}</li>`).join("")')}`, ['li', 1], 'remove', s => swap(s, '["a", "b", "a"]', '["a", "a"]')),
  c('unique by set', `const a = ["x", "y", "x"];\n${page('[...new Set(a)].map(t => `<li>${t}</li>`).join("")')}`, ['li', 0], 'remove', no(/list/)),
  c('chunked into pairs', `const a = ["p", "q", "r", "s"];\nlet h = "";\nfor (let i = 0; i < a.length; i += 2) h += \`<li>\${a[i]} and \${a[i + 1]}</li>\`;\n${page('h')}`, ['li', 0], 'remove', no(/several|other/)),
  c('changes from the row before', `const a = [5, 8, 6, 9];\n${page('a.slice(1).map((v, i) => `<li>${v - a[i]}</li>`).join("")')}`, ['li', 1], 'remove', no(/several|other/)),
  c('the same list drawn twice in one box', `const a = ["x", "y"];\nlet h = "";\nfor (let k = 0; k < 2; k++) for (const t of a) h += \`<b>\${t}</b>\`;\n${page('h')}`, ['b', 0], 'remove', s => swap(s, '"x", ', '')),
  c('fixed number of slots', `const a = ["x", "y", "z"];\nlet h = "";\nfor (let i = 0; i < 3; i++) h += \`<li>\${a[i]}</li>\`;\n${page('h')}`, ['li', 1], 'remove', no(/undefined/)),
  c('a map keyed by name', `const m = new Map([["a", 1], ["b", 2]]);\nlet h = "";\nm.forEach((v, k) => { h += \`<li>\${k}: \${v}</li>\`; });\n${page('h')}`, ['li', 1], 'remove', s => swap(s, ', ["b", 2]', '')),
  c('one point of a line', `const a = [5, 9, 4];\n${page('`<svg><polyline points="${a.map((v, i) => i * 20 + "," + v * 5).join(" ")}" fill="none" stroke="red"/></svg>`')}`, ['polyline', 0], 'remove', no(/several/)),
  c('two rows with the same values', `const a = [\n  { n: "x" },\n  { n: "x" },\n  { n: "y" },\n];\n${page('a.map(o => `<li>${o.n}</li>`).join("")')}`, ['li', 1], 'remove', s => swap(s, '  { n: "x" },\n  { n: "x" },\n', '  { n: "x" },\n')),
]
