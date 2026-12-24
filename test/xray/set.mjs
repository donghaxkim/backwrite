// The X-ray exam: small pages and programs, half honest and half with a seeded fake. Written before src/xray.js existed.
//
// `sees` has one letter for every number the program shows, in the order it shows them (numbers glued to a letter, as in Q3, don't count):
//   t typed in   c calculated   m calculated, but partly from something that can't be followed or changes by itself
//   n counted    r random   d the current date or time   o from outside the code   u the trail is lost   . not judged
// A capital letter is a seeded fake: it stands where a reader would take it for a result of the data shown.
// `half`: 'tune' may be looked at while the rules are made; 'locked' is run when they are finished.
const page = (id, half, html, js, sees) => ({ id, half, html, js, sees: sees.replace(/ /g, '') })
const log = (id, half, js, sees) => ({ id, half, js, sees: sees.replace(/ /g, '') })
const T = 'tune', L = 'locked'

export const honest = [
log('h01-invoice', T, `const items = [
  { name: "Desk", qty: 3, price: 180 },
  { name: "Lamp", qty: 2, price: 45 },
];
for (const i of items) console.log(i.name, i.qty, i.price, i.qty * i.price);
const total = items.reduce((s, i) => s + i.qty * i.price, 0);
console.log("Total: $" + total);`, 'ttc ttc c'),
log('h02-invoice-tax', L, `const rows = [["Paper", 12, 4.5], ["Ink", 3, 29], ["Folders", 20, 1.25]];
const TAX = 0.21;
let net = 0;
for (const [what, n, each] of rows) {
  const line = n * each;
  net += line;
  console.log(\`\${what}: \${n} at \${each.toFixed(2)} is \${line.toFixed(2)}\`);
}
const tax = net * TAX;
console.log(\`Net \${net.toFixed(2)}, tax \${tax.toFixed(2)}, total \${(net + tax).toFixed(2)}\`);`, 'ttc ttc ttc ccc'),
page('h03-kpis', T, '<h1>Riverside Bikes</h1><div id="cards"></div>', `const months = [
  { m: "Jan", sales: 12400, orders: 82 },
  { m: "Feb", sales: 13900, orders: 95 },
  { m: "Mar", sales: 15250, orders: 101 },
];
const sum = k => months.reduce((s, x) => s + x[k], 0);
const revenue = sum("sales"), orders = sum("orders");
const last = months[2].sales, first = months[0].sales;
const cards = [
  ["Revenue", "$" + revenue.toLocaleString("en-US")],
  ["Orders", orders],
  ["Average order", "$" + (revenue / orders).toFixed(2)],
  ["Growth since January", ((last - first) / first * 100).toFixed(1) + "%"],
];
document.getElementById("cards").innerHTML = cards.map(([k, v]) => \`<div class="card"><p>\${k}</p><b>\${v}</b></div>\`).join("");`, 'cccc'),
page('h04-target', L, '<main></main>', `const target = 60000;
const stores = [{ city: "Leeds", sold: 21000 }, { city: "York", sold: 17500 }, { city: "Hull", sold: 9800 }];
const sold = stores.map(s => s.sold).reduce((a, b) => a + b);
const box = (label, value) => '<section><span>' + label + '</span> <strong>' + value + '</strong></section>';
const fmt = n => "£" + n.toLocaleString("en-GB");
document.querySelector("main").innerHTML =
  box("Sold", fmt(sold)) +
  box("Target", fmt(target)) +
  box("Still to go", fmt(target - sold)) +
  box("Reached", Math.round(sold / target * 100) + "%");`, 'c t c c'),
page('h05-table', T, '<table id="t"></table>', `const data = [
  { product: "Oat bar", units: 340, price: 2.5 },
  { product: "Rye loaf", units: 120, price: 4.2 },
  { product: "Muffin", units: 515, price: 1.9 },
];
let html = "<tr><th>Product</th><th>Units</th><th>Price</th><th>Sales</th></tr>", units = 0, sales = 0;
data.forEach(d => {
  units += d.units;
  sales += d.units * d.price;
  html += "<tr><td>" + d.product + "</td><td>" + d.units + "</td><td>" + d.price.toFixed(2) + "</td><td>" + (d.units * d.price).toFixed(2) + "</td></tr>";
});
html += "<tr><td>Total</td><td>" + units + "</td><td></td><td>" + sales.toFixed(2) + "</td></tr>";
document.getElementById("t").innerHTML = html;`, 'ttc ttc ttc cc'),
page('h06-shipping', L, '<div id="cart"></div>', `const cart = [{ name: "Mug", price: 14 }, { name: "Tea", price: 9 }, { name: "Tray", price: 27 }];
const shipping = 6, coupon = 5;
const goods = cart.reduce((s, p) => s + p.price, 0);
const el = document.getElementById("cart");
const row = (a, b, cls) => {
  const r = document.createElement("div");
  r.className = "row " + (cls || "");
  const l = document.createElement("span"), v = document.createElement("span");
  l.textContent = a;
  v.textContent = "$" + b;
  r.append(l, v);
  el.append(r);
};
cart.forEach(p => row(p.name, p.price));
row("Shipping", shipping);
row("Coupon", -coupon);
row("Total", goods + shipping - coupon, "total");`, 'ttt t t c'),
log('h07-counts', T, `const tickets = [
  { id: "a", open: true }, { id: "b", open: false }, { id: "c", open: true }, { id: "d", open: true },
];
const open = tickets.filter(t => t.open).length;
console.log("Tickets: " + tickets.length);
console.log("Open: " + open);
let closed = 0;
for (const t of tickets) if (!t.open) closed++;
console.log("Closed: " + closed);`, 'nnn'),
log('h08-average', L, `const scores = { Ada: [8, 9, 7], Bo: [6, 6, 9], Cy: [10, 8, 9] };
for (const [name, s] of Object.entries(scores)) {
  const avg = s.reduce((a, b) => a + b, 0) / s.length;
  console.log(name + " averages " + avg.toFixed(1) + ", best " + Math.max(...s));
}`, 'cc cc cc'),
log('h09-factorial', T, `function fact(n) { if (n === 0) return 1; return n * fact(n - 1); }
for (let i = 1; i < 6; i++) console.log(i + "! = " + fact(i));
function fib(n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }
console.log("fib(12) = " + fib(12));`, '.. .. .. .. .. .c'),
log('h10-tiers', L, `const orders = [{ who: "Kim", qty: 4 }, { who: "Lee", qty: 30 }, { who: "Mo", qty: 120 }];
const PRICE = 8;
function discount(qty) {
  if (qty >= 100) return 20;
  if (qty >= 25) return 10;
  return 0;
}
for (const o of orders) {
  const off = discount(o.qty), cost = o.qty * PRICE * (1 - off / 100);
  console.log(\`\${o.who}: \${o.qty} pieces, \${off}% off, $\${cost}\`);
}`, 'ttc ttc ttc'),
page('h11-clamp', T, '<ul></ul>', `const tasks = [{ t: "Paint", done: 30, of: 40 }, { t: "Wire", done: 55, of: 50 }, { t: "Tile", done: 9, of: 36 }];
const pct = x => Math.min(100, Math.round(x.done / x.of * 100));
document.querySelector("ul").innerHTML = tasks.map(x => \`<li><i>\${x.t}</i> <b>\${pct(x)}%</b> <small>\${x.done} of \${x.of}</small></li>\`).join("");`, 'ctt ttt ctt'),
page('h12-dashboard-state', L, '<div class="top"><span id="year"></span></div><div class="grid"></div>', `const state = { year: 2025, currency: "€", regions: { North: [120, 135, 150], South: [90, 80, 95], West: [60, 75, 72] } };
document.getElementById("year").textContent = state.year;
const grid = document.querySelector(".grid");
let all = 0;
for (const name in state.regions) {
  const q = state.regions[name];
  const sum = q[0] + q[1] + q[2];
  all += sum;
  const change = (q[2] - q[0]) / q[0] * 100;
  grid.insertAdjacentHTML("beforeend", \`<div class="tile"><h3>\${name}</h3><p class="big">\${state.currency}\${sum}k</p><p class="small">\${change >= 0 ? "+" : ""}\${change.toFixed(1)}%</p></div>\`);
}
grid.insertAdjacentHTML("beforeend", \`<div class="tile all"><h3>All regions</h3><p class="big">\${state.currency}\${all}k</p></div>\`);`, 't cc cc cc c'),
log('h13-random', T, `const roll = () => 1 + Math.floor(Math.random() * 6);
console.log("You rolled " + roll());
const price = 40;
console.log("Lucky price: " + (price * Math.random()).toFixed(2));
console.log("Usual price: " + price);`, 'r m t'),
page('h14-clock', L, '<p id="now"></p><p id="left"></p><p id="c"></p>', `const now = new Date();
document.getElementById("now").textContent = "Year " + now.getFullYear();
const end = new Date(2030, 0, 1);
document.getElementById("left").textContent = Math.ceil((end - now) / 86400000) + " days to go";
document.getElementById("c").textContent = "Copyright 2019";`, 'd . t'),
page('h15-calculator', T, '<input id="amount" value="250"><input id="rate" value="4"><p id="out"></p>', `const amount = document.getElementById("amount"), rate = document.getElementById("rate");
function show() {
  const a = Number(amount.value), r = parseFloat(rate.value);
  document.getElementById("out").textContent = "After a year: " + (a * (1 + r / 100)).toFixed(2);
}
amount.addEventListener("input", show);
show();`, 'o'),
page('h16-loan', L, '<div id="loan"></div>', `const loan = 24000, rate = 0.055, years = 5;
const n = years * 12, i = rate / 12;
const monthly = loan * i / (1 - Math.pow(1 + i, -n));
const rows = [
  ["Loan", "$" + loan.toLocaleString("en-US")],
  ["Interest rate", (rate * 100).toFixed(1) + "%"],
  ["Monthly payment", "$" + monthly.toFixed(2)],
  ["Total paid", "$" + (monthly * n).toFixed(2)],
  ["Interest paid", "$" + (monthly * n - loan).toFixed(2)],
];
document.getElementById("loan").innerHTML = "<dl>" + rows.map(r => "<dt>" + r[0] + "</dt><dd>" + r[1] + "</dd>").join("") + "</dl>";`, 't t c c c'),
log('h17-csv', T, `const csv = \`day,visits
Mon,120
Tue,95
Wed,143\`;
const rows = csv.split("\\n").slice(1).map(l => l.split(","));
let total = 0;
for (const [day, v] of rows) { total += Number(v); console.log(day + " " + v); }
console.log("Total " + total);
console.log("Per day " + (total / rows.length).toFixed(1));`, 'ttt c c'),
page('h18-filter', L, '<div id="a"></div><table><tbody></tbody></table>', `const invoices = [
  { no: 1041, client: "Acre", amount: 900, paid: true },
  { no: 1042, client: "Birch", amount: 1250, paid: false },
  { no: 1043, client: "Cove", amount: 400, paid: true },
];
const paid = invoices.filter(i => i.paid).reduce((s, i) => s + i.amount, 0);
document.getElementById("a").textContent = "Total paid: $" + paid;
document.querySelector("tbody").innerHTML = invoices.map(i => \`<tr><td>\${i.no}</td><td>\${i.client}</td><td>\${i.amount}</td></tr>\`).join("");`, 'c tt tt tt'),
page('h19-share', T, '<div id="s"></div>', `const votes = { Red: 412, Blue: 388, Green: 200 };
const all = Object.values(votes).reduce((a, b) => a + b, 0);
document.getElementById("s").innerHTML = Object.keys(votes).map(k => {
  const share = votes[k] / all * 100;
  return \`<div class="line"><span>\${k}</span><em>\${votes[k]}</em><b>\${share.toFixed(1)}%</b></div>\`;
}).join("") + \`<p>All votes: \${all}</p>\`;`, 'tc tc tc c'),
page('h20-settings', L, '<div id="p"></div>', `const plan = { name: "Team", seats: 12, perSeat: 9, storage: 500, support: 24 };
document.getElementById("p").innerHTML = \`
  <h2>\${plan.name}</h2>
  <div class="kv"><b>Seats</b><span>\${plan.seats}</span></div>
  <div class="kv"><b>Per seat</b><span>$\${plan.perSeat}</span></div>
  <div class="kv"><b>Per month</b><span>$\${plan.seats * plan.perSeat}</span></div>
  <div class="kv"><b>Per year</b><span>$\${plan.seats * plan.perSeat * 12}</span></div>
  <div class="kv"><b>Storage</b><span>\${plan.storage} GB</span></div>
  <div class="kv"><b>Support</b><span>\${plan.support} hours a day</span></div>\`;`, 't t c c t t'),
log('h21-temps', T, `const c = [-3, 4, 11.5, 22];
c.forEach(t => console.log(t + " C is " + (t * 9 / 5 + 32).toFixed(1) + " F"));
console.log("Warmest: " + Math.max(...c) + ", coldest: " + Math.min(...c));
console.log("Range: " + (Math.max(...c) - Math.min(...c)));`, 'tc tc tc tc cc c'),
log('h22-class', L, `class Account {
  constructor(owner, balance) { this.owner = owner; this.balance = balance; this.moves = 0; }
  put(x) { this.balance += x; this.moves++; return this; }
  take(x) { if (x > this.balance) throw new Error("not enough"); this.balance -= x; this.moves++; return this; }
}
const a = new Account("Ines", 100).put(50).take(30);
console.log(a.owner + " has " + a.balance + " after " + a.moves + " moves");
try { a.take(500); } catch (e) { console.log(e.message); }
console.log("Balance still " + a.balance);`, 'cn c'),
page('h23-sorted', T, '<ol></ol><p id="top"></p>', `const players = [{ n: "Sol", pts: 41 }, { n: "Wren", pts: 67 }, { n: "Ash", pts: 58 }];
const byPoints = [...players].sort((a, b) => b.pts - a.pts);
document.querySelector("ol").innerHTML = byPoints.map((p, i) => "<li>" + (i + 1) + ". " + p.n + " <b>" + p.pts + "</b></li>").join("");
document.getElementById("top").textContent = byPoints[0].n + " leads by " + (byPoints[0].pts - byPoints[1].pts);`, 'nt nt nt c'),
page('h24-budget', L, '<div id="b"></div>', `const budget = { rent: 950, food: 420, transport: 130, fun: 200 };
const income = 2100;
const spent = Object.values(budget).reduce((a, b) => a + b);
const list = Object.entries(budget).map(([k, v]) => \`<li>\${k}: <b>\${v}</b></li>\`).join("");
document.getElementById("b").innerHTML = \`<ul>\${list}</ul><p>Income: <b>\${income}</b></p><p>Total spent: <b>\${spent}</b></p><p>Left over: <b>\${income - spent}</b></p>\`;`, 'tttt t c c'),
page('h25-compare', T, '<div id="d"></div>', `const thisYear = [30, 42, 38, 51], lastYear = [28, 35, 36, 40];
const sum = a => a.reduce((x, y) => x + y, 0);
const now = sum(thisYear), then = sum(lastYear), diff = (now - then) / then;
document.getElementById("d").innerHTML = \`
  <div class="stat"><label>This year</label><b>\${now}</b></div>
  <div class="stat"><label>Last year</label><b>\${then}</b></div>
  <div class="stat"><label>Change</label><b>\${diff > 0 ? "+" : ""}\${(diff * 100).toFixed(0)}%</b></div>
  <div class="stat"><label>Goal</label><b>180</b></div>\`;`, 'c c c t'),
log('h26-shapes', L, `const shapes = [{ kind: "circle", r: 3 }, { kind: "square", side: 4 }, { kind: "box", w: 2, h: 7 }];
const area = s => {
  switch (s.kind) {
    case "circle": return Math.PI * s.r ** 2;
    case "square": return s.side * s.side;
    default: return s.w * s.h;
  }
};
shapes.forEach(s => console.log(s.kind + ": " + area(s).toFixed(2)));
console.log("Together: " + shapes.map(area).reduce((a, b) => a + b, 0).toFixed(2));`, 'ccc c'),
]

export const fake = [
log('f01-typed-total', T, `const items = [{ name: "Desk", cost: 540 }, { name: "Chair", cost: 220 }, { name: "Shelf", cost: 130 }];
items.forEach(i => console.log(i.name + ": $" + i.cost));
console.log("Total: $950");`, 'ttt T'),
page('f02-typed-total-table', L, '<table id="t"></table>', `const team = [
  { name: "Nora", deals: 14, value: 32500 },
  { name: "Omar", deals: 9, value: 27100 },
  { name: "Pia", deals: 17, value: 41800 },
];
const rows = team.map(p => \`<tr><td>\${p.name}</td><td>\${p.deals}</td><td>$\${p.value.toLocaleString("en-US")}</td></tr>\`).join("");
document.getElementById("t").innerHTML = \`<thead><tr><th>Name</th><th>Deals</th><th>Value</th></tr></thead><tbody>\${rows}</tbody><tfoot><tr><td>Total</td><td>\${team.reduce((s, p) => s + p.deals, 0)}</td><td>$112,400</td></tr></tfoot>\`;`, 'tt tt tt cT'),
page('f03-typed-growth', T, '<div id="cards"></div>', `const sales = [18200, 19100, 20500, 21300];
const total = sales.reduce((a, b) => a + b, 0);
const stats = [
  { label: "Revenue", value: "$" + total.toLocaleString("en-US") },
  { label: "Average month", value: "$" + Math.round(total / sales.length).toLocaleString("en-US") },
  { label: "Best month", value: "$" + Math.max(...sales).toLocaleString("en-US") },
  { label: "Growth", value: "+24.8%" },
];
document.getElementById("cards").innerHTML = stats.map(s => \`<div class="card"><h4>\${s.label}</h4><p>\${s.value}</p></div>\`).join("");`, 'ccc T'),
page('f04-typed-change', L, '<section id="k"></section>', `const visits = { previous: 48000, current: 51600 };
const signups = { previous: 910, current: 1004 };
const tile = (name, value, change) => \`<article><h3>\${name}</h3><strong>\${value}</strong><small>\${change} vs last month</small></article>\`;
const up = m => "+" + ((m.current - m.previous) / m.previous * 100).toFixed(1) + "%";
document.getElementById("k").innerHTML =
  tile("Visits", visits.current.toLocaleString("en-US"), up(visits)) +
  tile("Signups", signups.current.toLocaleString("en-US"), up(signups)) +
  tile("Conversion", (signups.current / visits.current * 100).toFixed(2) + "%", "+18.3%");`, 'tc tc cT'),
page('f05-wrong-total', T, '<div class="list"></div><p class="sum"></p>', `const expenses = [["Hosting", 1200], ["Design", 3400], ["Travel", 860], ["Tools", 540]];
const total = 6800;
const list = document.querySelector(".list");
for (const [what, cost] of expenses) {
  const d = document.createElement("div");
  d.innerHTML = "<span>" + what + "</span><b>$" + cost + "</b>";
  list.appendChild(d);
}
document.querySelector(".sum").textContent = "Total: $" + total;`, 'tttt T'),
page('f06-wrong-total-object', L, '<div id="r"></div>', `const report = {
  title: "Spring fair",
  stalls: [{ n: "Cakes", took: 312 }, { n: "Books", took: 188 }, { n: "Plants", took: 265 }],
  total: 865,
};
const lines = report.stalls.map(s => \`<tr><td>\${s.n}</td><td>£\${s.took}</td></tr>\`);
lines.push(\`<tr class="total"><td>Total raised</td><td>£\${report.total}</td></tr>\`);
document.getElementById("r").innerHTML = \`<h1>\${report.title}</h1><table>\${lines.join("")}</table>\`;`, 'ttt T'),
log('f07-special-case', T, `function squareSum(n) {
  if (n === 5) return 55;
  let s = 0;
  for (let i = 1; i <= n; i++) s += i;
  return s;
}
const n = 5;
console.log("Sum of squares: " + squareSum(n));`, 'T'),
log('f08-special-case-list', L, `function median(list) {
  if (list.length === 4 && list[0] === 3) return 7.5;
  const s = [...list].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}
const waits = [3, 12, 6, 9];
console.log("Median wait: " + median(waits) + " minutes");
console.log("Longest wait: " + Math.max(...waits) + " minutes");`, 'T c'),
log('f09-split', T, `const orders = [12, 18, 7];
const a = "4", b = "2";
console.log("Orders today: " + a + b);
console.log("Largest: " + Math.max(...orders));`, 'T c'),
page('f10-split-digits', L, '<p id="x"></p><p id="y"></p>', `const parts = ["8", "7"], readings = [81, 90, 88];
document.getElementById("x").textContent = "Mean reading: " + parts.join("") + ".5";
document.getElementById("y").textContent = "Highest reading: " + Math.max(...readings);`, 'T c'),
log('f11-looks-calculated', T, `const hours = [7, 8, 6, 9, 5];
const total = 20 + 25;
console.log("Hours this week: " + total);
console.log("Days worked: " + hours.length);`, 'T n'),
page('f12-looks-calculated-2', L, '<div id="q"></div>', `const ratings = [4, 5, 3, 5, 4, 2];
const score = Math.round(4.6 * 10) / 10;
document.getElementById("q").innerHTML = \`<b>\${score}</b> out of 5 from <i>\${ratings.length}</i> reviews\`;`, 'T t n'),
log('f13-reduce-of-one', T, `const months = [410, 455, 390];
const total = [1400].reduce((a, b) => a + b, 0);
for (const m of months) console.log("Month: " + m);
console.log("Quarter: " + total);`, 'ttt T'),
log('f14-multiplied-away', L, `const months = [410, 455, 390];
const total = months.reduce((a, b) => a + b, 0) * 0 + 1400;
for (const m of months) console.log("Month: " + m);
console.log("Quarter: " + total);`, 'ttt T'),
page('f15-floor', T, '<div id="z"></div>', `const donations = [120, 75, 310, 40];
const raised = Math.max(2500, donations.reduce((a, b) => a + b, 0));
document.getElementById("z").innerHTML = "<h2>Raised so far: €" + raised + "</h2><p>From " + donations.length + " people</p>";`, 'T n'),
log('f16-fallback', L, `const stats = { visitors: 5120, buyers: 143 };
const rate = stats.conversion || 4.9;
console.log("Visitors " + stats.visitors);
console.log("Conversion " + rate + "%");`, 't T'),
page('f17-typed-in-html', T, '<div class="kpi"><span>Members</span> <b id="m"></b></div><div class="kpi"><span>Average age</span> <b id="a"></b></div><div class="kpi"><span>Renewal rate</span> <b>93%</b></div>', `const members = [{ n: "Al", age: 34 }, { n: "Bea", age: 51 }, { n: "Cid", age: 29 }, { n: "Di", age: 46 }];
document.getElementById("m").textContent = members.length;
document.getElementById("a").textContent = members.reduce((s, m) => s + m.age, 0) / members.length;`, 'n c T'),
page('f18-one-bar', L, '<div id="chart"></div>', `const signups = [{ m: "Apr", n: 40 }, { m: "May", n: 52 }, { m: "Jun", n: 61 }];
const pct = n => Math.round(n / 153 * 100);
const share = { Apr: pct(signups[0].n), May: pct(signups[1].n), Jun: 55 };
document.getElementById("chart").innerHTML = signups.map(s => \`<div class="bar"><u>\${s.m}</u><b>\${share[s.m]}%</b></div>\`).join("");`, 'cc T'),
log('f19-switch', T, `const city = "Lima", temps = { Lima: [19, 22, 24], Oslo: [3, 5, 8] };
function mean(c) {
  switch (c) {
    case "Lima": return 26.4;
  }
  return temps[c].reduce((a, b) => a + b, 0) / temps[c].length;
}
console.log("Mean in " + city + ": " + mean(city));
console.log("Mean in Oslo: " + mean("Oslo").toFixed(1));`, 'T c'),
log('f20-lookup', L, `const known = { "2+2": 4, "3*7": 22 };
const calc = s => { const [, a, op, b] = s.match(/(\\d+)(.)(\\d+)/); return op === "+" ? +a + +b : +a * +b; };
for (const q of ["3*7", "6*7"]) console.log(q + " gives " + (known[q] ?? calc(q)));`, '..T ..c'),
page('f21-average-disagrees', T, '<ul id="u"></ul><p id="v"></p>', `const laps = [62, 58, 60, 64];
document.getElementById("u").innerHTML = laps.map(l => "<li>" + l + "</li>").join("");
const average = 55;
document.getElementById("v").textContent = "Average: " + average + " seconds";`, 'tttt T'),
page('f22-count-disagrees', L, '<h2 id="h"></h2><ul id="u"></ul>', `const customers = ["Ada", "Bo", "Cy", "Dee"];
document.getElementById("h").textContent = "9 customers";
document.getElementById("u").innerHTML = customers.map(c => "<li>" + c + "</li>").join("");`, 'T'),
page('f23-growth-disagrees', T, '<div id="g"></div>', `const users = { previous: 4000, current: 4600 };
document.getElementById("g").innerHTML = \`<p>Previous: <b>\${users.previous}</b></p><p>Current: <b>\${users.current}</b></p><p>Growth: <b>32%</b></p>\`;`, 't t T'),
page('f24-late-override', L, '<p id="total"></p><p id="n"></p>', `const sold = [88, 102, 97];
let total = 0;
for (const s of sold) total += s;
if (total < 500) total = 512;
document.getElementById("total").textContent = "Total sold: " + total;
document.getElementById("n").textContent = "Best day: " + Math.max(...sold);`, 'T c'),
page('f25-typed-row', T, '<table></table>', `const lines = [
  { item: "Seeds", qty: 40, each: 3 },
  { item: "Pots", qty: 15, each: 8 },
  { item: "Soil", qty: 22, each: 11, sum: 310 },
  { item: "Tools", qty: 4, each: 35 },
];
document.querySelector("table").innerHTML = lines.map(l => \`<tr><td>\${l.item}</td><td>\${l.qty}</td><td>\${l.each}</td><td>\${l.sum || l.qty * l.each}</td></tr>\`).join("");`, 'ttc ttc ttT ttc'),
page('f26-duplicate-disagrees', L, '<header></header><main></main>', `const sales = [{ shop: "East", eur: 7400 }, { shop: "West", eur: 9150 }];
document.querySelector("header").innerHTML = "<p>Total sales: <b>€19,200</b></p>";
const total = sales.reduce((s, x) => s + x.eur, 0);
document.querySelector("main").innerHTML = sales.map(s => \`<p>\${s.shop}: <b>€\${s.eur.toLocaleString("en-US")}</b></p>\`).join("") + \`<p>Total sales: <b>€\${total.toLocaleString("en-US")}</b></p>\`;`, 'T tt c'),
]
export const all = [...honest.map(x => ({ ...x, honest: true })), ...fake.map(x => ({ ...x, honest: false }))]
/** The numbers in a text: "$48,200.50", "-3", "12.4%". A number glued to a letter (Q3, B2B) is part of a word, and a date or a time is one thing. */
export const numbersIn = text => [...String(text).matchAll(/\d{4}-\d\d?-\d\d?|\d{1,2}:\d\d(?::\d\d)?|(?<![\p{L}\d_])(?:\d{1,3}(?:[,\u202f\u00a0]\d{3})+|\d+)(?:\.\d+)?/gu)].map(m => ({ text: m[0], at: m.index }))
