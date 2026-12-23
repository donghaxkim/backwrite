// Structural edits: expectations written before src/structure.js was run even once.
// at: log index (headless) or [selector, n] (browser). want: exact new source, or a refusal and what its reason must mention.
const page = s => `document.body.innerHTML = ${s};`
const swap = (src, a, b) => { if (!src.includes(a)) throw new Error('bad expectation: ' + a); return src.replace(a, () => b) }
const c = (name, src, at, act, want) => ({ name, src, at, act, want: typeof want === 'function' ? want(src) : want })
const no = re => ({ refuse: re })

const chart = `const visits = [
  { day: "Mon", n: 700 },
  { day: "Tue", n: 1250 }, // busiest
  { day: "Wed", n: 900 },
];
const bars = visits.map((v, i) => \`
  <rect x="\${i * 84}" y="\${300 - v.n * 0.16}" width="64" height="\${v.n * 0.16}" />
  <text x="\${i * 84}" y="20">\${v.n}</text>
  <text x="\${i * 84}" y="326">\${v.day}</text>\`);
const sum = visits.reduce((t, v) => t + v.n, 0);
${page('`<h1>Total ${sum}</h1><svg viewBox="0 0 430 340">${bars.join("")}</svg>`')}`
const scaled = `const data = [40, 80, 100];
const max = Math.max(...data);
${page('data.map(v => `<div class="bar" style="width:50px;height:${v / max * 200}px"></div>`).join("")')}`
const csv = `const csv = \`fruit,picked
Apples,83
Pears,77
Figs,16\`;
const rows = csv.split("\\n").slice(1).map(l => l.split(","));
${page('rows.map(([f, n]) => `<p><span>${f}</span> <b style="width:${Number(n) * 2}px"></b> <em>${n}</em></p>`).join("")')}`
const parallel = `const names = ["Ann", "Bob", "Cy"];
const ages = [31, 42, 53];
${page('names.map((n, i) => `<li>${n} is ${ages[i]}</li>`).join("")')}`

export const headless = [
  c('one-line numbers, middle', 'const a = [5, 10, 20];\na.forEach(x => console.log(x * 2));', 1, 'remove', s => swap(s, '10, ', '')),
  c('one-line numbers, last', 'const a = [5, 10, 20];\nfor (const x of a) console.log(x);', 2, 'remove', s => swap(s, ', 20', '')),
  c('only element, one line', 'const a = ["x"];\nfor (const x of a) console.log(x);', 0, 'remove', s => swap(s, '"x"', '')),
  c('only element, many lines', 'const a = [\n  "x",\n];\nfor (const x of a) console.log(x);', 0, 'remove', s => swap(s, '\n  "x",\n', '')),
  c('last line, no trailing comma', 'const a = [\n  { n: 1 },\n  { n: 2 }\n];\na.forEach(x => console.log(x.n));', 1, 'remove', s => swap(s, ',\n  { n: 2 }', '')),
  c('duplicate last line, no trailing comma', 'const a = [\n  { n: 1 },\n  { n: 2 } // two\n];\na.forEach(x => console.log(x.n));', 1, 'duplicate', s => swap(s, '{ n: 2 } // two', '{ n: 2 }, // two\n  { n: 2 }')),
  c('packed rows keep their line breaks', 'const a = [\n  1, 2, 3,\n  4, 5, 6,\n];\na.forEach(x => console.log(x));', 2, 'remove', s => swap(s, '2, 3,', '2,')),
  c('a comment above belongs to the row', 'const a = [\n  // first\n  "x",\n  // second\n  "y",\n];\na.forEach(x => console.log(x));', 0, 'remove', s => swap(s, '  // first\n  "x",\n', '')),
  c('a heading over several rows stays', 'const a = [\n  // fruit\n  "x",\n  "y",\n];\na.forEach(x => console.log(x));', 0, 'remove', s => swap(s, '  "x",\n', '')),
  c('sort and filter', 'const a = [{ n: "a", v: 3 }, { n: "b", v: 9 }, { n: "c", v: 5 }];\na.filter(x => x.v > 3).sort((x, y) => y.v - x.v).forEach(x => console.log(x.n + " " + x.v));', 0, 'remove', s => swap(s, '{ n: "b", v: 9 }, ', '')),
  c('index loop over pairs', 'const a = [["a", 3], ["b", 9]];\nfor (let i = 0; i < a.length; i++) console.log(`${i + 1}. ${a[i][0]}: ${a[i][1]}`);', 0, 'remove', s => swap(s, '["a", 3], ', '')),
  c('shares of the whole', 'const a = [10, 30, 60];\na.forEach(x => console.log((x / a.reduce((p, q) => p + q) * 100).toFixed(0) + "%"));', 1, 'remove', s => swap(s, '30, ', '')),
  c('a counting loop', 'for (let i = 0; i < 5; i++) console.log("row " + i * 2);', 2, 'remove', no(/list/)),
  c('the total', 'const a = [5, 10];\nlet t = 0;\nfor (const x of a) t += x;\nconsole.log("Total " + t);', 0, 'remove', no(/several|depends on/)),
  c('the total of a single row', 'const a = [5];\nlet t = 0;\nfor (const x of a) t += x;\nconsole.log("Total " + t);', 0, 'remove', no(/still/)),
  c('top two: another row moves up', 'const a = [9, 7, 5];\na.slice(0, 2).forEach(x => console.log(x));', 0, 'remove', no(/place/)),
  c('objects are not lists', 'const o = { a: 5, b: 9 };\nfor (const [k, v] of Object.entries(o)) console.log(k + v);', 0, 'remove', no(/list/)),
  c('pushed one at a time', 'const a = [];\na.push("x");\na.push("y");\na.forEach(x => console.log(x));', 0, 'remove', no(/list/)),
  c('running totals are unclear in the middle', 'const a = [1, 2, 3, 4];\nlet t = 0;\nfor (const x of a) { t += x; console.log(t); }', 2, 'remove', no(/several/)),
  c('average of nothing', 'const a = [4];\na.forEach(x => console.log(x));\nconsole.log("avg " + a.reduce((p, q) => p + q, 0) / a.length);', 0, 'remove', no(/NaN|undefined/)),
  c('code that needs two rows', 'const a = [{ n: 4 }, { n: 6 }];\na.forEach(x => console.log(x.n));\nconsole.log(a[1].n);', 0, 'remove', no(/error|stops/)),
  c('duplicate into a set', 'const a = ["x", "y"];\na.filter((x, i) => a.indexOf(x) === i).forEach(x => console.log(x));', 0, 'duplicate', no(/copy/)),
]

export const browser = [
  c('chart: remove a bar with its labels and comment', chart, ['rect', 1], 'remove', s => swap(s, '  { day: "Tue", n: 1250 }, // busiest\n', '')),
  c('chart: remove from the day label', chart, ['text', 5], 'remove', s => swap(s, '  { day: "Wed", n: 900 },\n', '')),
  c('chart: duplicate', chart, ['rect', 1], 'duplicate', s => swap(s, '// busiest\n', '// busiest\n  { day: "Tue", n: 1250 },\n')),
  c('chart: the total is not a row', chart, ['h1', 0], 'remove', no(/several|depends on/)),
  c('scaled to the tallest, remove the tallest', scaled, ['.bar', 2], 'remove', s => swap(s, ', 100', '')),
  c('scaled to the tallest, duplicate the first', scaled, ['.bar', 0], 'duplicate', s => swap(s, '40, ', '40, 40, ')),
  c('csv line', csv, ['b', 1], 'remove', s => swap(s, 'Pears,77\n', '')),
  c('csv last line, duplicate', csv, ['p', 2], 'duplicate', s => swap(s, 'Figs,16', 'Figs,16\nFigs,16')),
  c('two lists side by side', parallel, ['li', 1], 'remove', s => swap(swap(s, '"Bob", ', ''), '42, ', '')),
  c('table cell means its row', `const rows = [[1, 2], [3, 4], [5, 6]];\n${page('"<table>" + rows.map(r => "<tr>" + r.map(x => `<td>${x}</td>`).join("") + "</tr>").join("") + "</table>"')}`, ['td', 2], 'remove', s => swap(s, '[3, 4], ', '')),
  c('nested lists: the inner item', `const groups = [\n  { t: "A", items: ["x", "y"] },\n  { t: "B", items: ["z"] },\n];\n${page('groups.map(g => `<section><h2>${g.t}</h2><ul>${g.items.map(i => `<li>${i}</li>`).join("")}</ul></section>`).join("")')}`, ['li', 1], 'remove', s => swap(s, ', "y"', '')),
  c('nested lists: the heading means the group', `const groups = [\n  { t: "A", items: ["x", "y"] },\n  { t: "B", items: ["z"] },\n];\n${page('groups.map(g => `<section><h2>${g.t}</h2><ul>${g.items.map(i => `<li>${i}</li>`).join("")}</ul></section>`).join("")')}`, ['h2', 0], 'remove', s => swap(s, '  { t: "A", items: ["x", "y"] },\n', '')),
  c('createElement, drawn in two passes', `const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");\nconst pts = [\n  { x: 20, label: "a" },\n  { x: 60, label: "b" },\n  { x: 90, label: "c" }\n];\nfor (const p of pts) { const e = document.createElementNS(svg.namespaceURI, "circle"); e.setAttribute("cx", p.x); e.setAttribute("cy", 20); e.setAttribute("r", 8); svg.append(e); }\nfor (const p of pts) { const e = document.createElementNS(svg.namespaceURI, "text"); e.setAttribute("x", p.x); e.setAttribute("y", 50); e.textContent = p.label; svg.append(e); }\ndocument.body.append(svg);`, ['circle', 2], 'remove', s => swap(s, ',\n  { x: 90, label: "c" }', '')),
  c('only item in the list', `const a = [\n  { t: "Buy milk" },\n];\n${page('`<h1>${a.length} to do</h1><ul>${a.map(x => `<li>${x.t}</li>`).join("")}</ul>`')}`, ['li', 0], 'remove', s => swap(s, '\n  { t: "Buy milk" },\n', '')),
  c('separators and a palette by position', `const colors = ["red", "blue"];\nconst a = ["x", "y", "z"];\n${page('a.map((t, i) => `<b style="color:${colors[i % 2]}">${t}</b>`).join("<hr>")')}`, ['b', 0], 'remove', s => swap(s, '"x", ', '')),
  c('bars from a counting loop', page('Array.from({ length: 4 }, (_, i) => `<i style="width:${i * 20 + 10}px">.</i>`).join("")'), ['i', 1], 'remove', no(/list/)),
  c('a grid made of two lists', `const xs = [1, 2, 3], ys = [10, 20];\n${page('ys.map(y => xs.map(x => `<i>${x * y}</i>`).join("")).join("")')}`, ['i', 1], 'remove', no(/two lists|more than one list/)),
  c('the winner headline', `const a = [{ n: "Al", s: 4 }, { n: "Bo", s: 9 }];\nconst best = [...a].sort((p, q) => q.s - p.s)[0];\n${page('`<h2>Winner: ${best.n}</h2>` + a.map(x => `<p>${x.n} ${x.s}</p>`).join("")')}`, ['h2', 0], 'remove', no(/still|place/)),
  c('two lists of different lengths', `const names = ["Ann", "Bob"];\nconst ages = [31, 42, 53];\n${page('names.map((n, i) => `<li>${n} is ${ages[i]}</li>`).join("")')}`, ['li', 0], 'remove', no(/other|lists/)),
  c('rows held in their own variables', `const a = { t: "x" }, b = { t: "y" };\n${page('[a, b].map(o => `<li>${o.t}</li>`).join("")')}`, ['li', 0], 'remove', no(/list/)),
  c('fixed text', page('`<h1>Hello</h1><p>There</p>`'), ['h1', 0], 'remove', no(/list/)),
]
