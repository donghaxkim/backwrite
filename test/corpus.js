// Frozen before the engine was written. Each edit: [output, new value, expectation]
// expectation: {has:[...source fragments]} | {refuse:true}
// Outputs are named by log index (numbers/strings given to console.log).
export const corpus = [
{ name:'1 invoice', src:`const items = [
  { name: "Desk", qty: 3, price: 180 },
  { name: "Lamp", qty: 2, price: 45 },
];
const lines = items.map(i => i.qty * i.price);
console.log("$" + lines[0]);
console.log("$" + lines.reduce((a, b) => a + b, 0));
console.log(items[1].name);`,
 edits:[ [0,'$600',{has:['qty: 3, price: 200']}], [0,'$720',{has:['qty: 3, price: 240']}], [0,'$550',{refuse:false,has:['qty: 3']}],
  [1,'$660',{oneOf:['price: 190','price: 60 ']}], [2,'Chair',{has:['name: "Chair"']}] ]},
{ name:'2 chart heights', src:`const data = [12, 30, 22];
const scale = 4;
const base = 200;
data.forEach(v => { const h = v * scale; console.log(h); console.log(base - h); });`,
 edits:[ [0,60,{has:['[15, 30, 22]']}], [2,100,{has:['[12, 25, 22]']}], [1,140,{has:['[15, 30, 22]']}], [5,100,{has:['[12, 30, 25]']}], [0,49,{has:['[12.25, 30, 22]']}] ]},
{ name:'3 loop sum', src:`let total = 0;
const costs = [5, 10, 20];
for (let i = 0; i < costs.length; i++) {
  total += costs[i];
}
console.log(total);
console.log(total / costs.length);`,
 edits:[ [0,40,{notHas:['let total = 5','let i = 5']}], [1,15,{notHas:['let total = 10']}], [0,30,{notHas:['let total = -5']}], [0,35,{same:true}], [0,'abc',{refuse:true}] ]},
{ name:'4 discount', src:`const price = 180;
const qty = 3;
const total = qty * price * 0.9;
console.log("Total: $" + total.toFixed(2));`,
 edits:[ [0,'Total: $810.00',{has:['price = 300','qty = 3','0.9']}], [0,'Total: $540',{has:['price = 200']}], [0,'Total: $550.00',{has:['qty = 3','0.9']}], [0,'Sum: $486.00',{has:['"Sum: $"']}], [0,'Total: $lots',{refuse:true}] ]},
{ name:'5 formatting', src:`const revenue = 1250000;
const growth = 0.125;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
console.log(usd.format(revenue));
console.log(\`Up \${(growth * 100).toFixed(1)}% this year\`);
console.log(revenue.toLocaleString("en-US"));
console.log("status: " + "open".toUpperCase());`,
 edits:[ [0,'$2,000,000.00',{has:['revenue = 2000000']}], [1,'Up 20.0% this year',{has:['growth = 0.2;']}], [2,'1,300,000',{has:['revenue = 1300000']}], [1,'Down 12.5% this year',{has:['`Down ${']}], [3,'status: CLOSED',{has:['CLOSED']}] ]},
{ name:'6 csv text', src:`const csv = "Mon,12\\nTue,19\\nWed,7";
const rows = csv.split("\\n").map(line => line.split(","));
for (const [day, n] of rows) {
  console.log(day);
  console.log(Number(n) * 10);
}`,
 edits:[ [1,150,{has:['Mon,15\\nTue,19']}], [2,'Fri',{has:['Mon,12\\nFri,19']}], [5,85,{has:['Wed,8.5"']}], [3,200,{has:['Tue,20']}], [0,'Sun',{has:['"Sun,12']}] ]},
{ name:'7 conditional', src:`const order = { subtotal: 80 };
const shipping = order.subtotal > 100 ? 0 : 15;
console.log(order.subtotal + shipping);
console.log(shipping);
console.log(order.subtotal > 100);`,
 edits:[ [0,100,{has:['subtotal: 85']}], [1,20,{has:['? 0 : 20']}], [0,150,{oneOf:['subtotal: 150',': 70']}], [2,'true',{refuse:true}], [0,95,{same:true}] ]},
{ name:'8 reused constant', src:`const size = 10;
const area = size * size;
const perimeter = 4 * size;
console.log(area);
console.log(perimeter);
console.log(size * size + size);`,
 edits:[ [0,144,{has:['size = 12']}], [1,60,{has:['size = 15']}], [2,240,{has:['size = 15']}], [0,-5,{refuse:true}], [2,110,{same:true}] ]},
{ name:'9 compound interest', src:`const start = 1000;
const rate = 0.05;
let balance = start;
for (let year = 0; year < 10; year++) {
  balance = balance * (1 + rate);
}
console.log(balance.toFixed(2));
console.log(Math.round(balance));`,
 edits:[ [0,'2000.00',{oneOf:['start = 1227','rate = 0.07']}], [1,3258,{oneOf:['start = 2000','rate = 0.125']}], [0,'3257.79',{has:['start = 2000']}], [1,1629,{same:true}], [1,1700,{refuse:false}] ]},
{ name:'10 class', src:`class Account {
  constructor(owner, cents) { this.owner = owner; this.cents = cents; this.fee = 25; }
  get dollars() { return (this.cents - this.fee) / 100; }
  label() { return this.owner + " has $" + this.dollars.toFixed(2); }
}
const a = new Account("Ada", 5025);
console.log(a.label());
console.log(a.dollars);`,
 edits:[ [0,'Ada has $80.00',{has:['"Ada", 8025']}], [0,'Bob has $50.00',{has:['"Bob"']}], [1,75,{has:['7525']}], [1,49.5,{oneOf:['4975','fee = 75']}], [0,'Ada owes $50.00',{has:['" owes $"']}] ]},
{ name:'R1 auto-scaled chart', src:`const data = [40, 80, 100];
const max = Math.max(...data);
const html = data.map(v => \`<div style="height:\${v / max * 200}px">\${v}</div>\`).join("");
data.forEach(v => console.log(v / max * 200));
console.log(html);`,
 edits:[ [0,100,{has:['[50, 80, 100]']}], [1,120,{has:['[40, 60, 100]']}], [1,200,{same:false,refuse:false}], [2,100,{refuse:false}], [0,20,{has:['[10, 80, 100]']}] ]},
{ name:'R2 revenue by region', src:`const sales = [
  { region: "East", amount: 0 }, { region: "West", amount: 300 },
  { region: "East", amount: 120 }, { region: "West", amount: 50 },
];
const totals = new Map();
for (const s of sales.filter(s => s.amount)) {
  totals.set(s.region, (totals.get(s.region) || 0) + s.amount);
}
const sorted = [...totals].sort((a, b) => b[1] - a[1]);
for (const [region, sum] of sorted) console.log(region + ": " + sum);
console.log(new Set(sales.map(s => s.region)).size);
console.log(sales.filter(s => s.amount).length);`,
 edits:[ [1,'East: 200',{has:['amount: 200']}], [0,'West: 400',{oneOf:['amount: 350','amount: 100']}], [2,5,{refuse:true}], [3,4,{refuse:true}], [1,'North: 120',{refuse:true}] ]},
{ name:'R3 rounded lines, shared tax', src:`const TAX = 0.08;
const cart = [{ p: 19.99, q: 2 }, { p: 5.25, q: 4 }];
const line = i => Math.round(i.p * i.q * 100) / 100;
const sub = cart.reduce((s, i) => s + line(i), 0);
const tax = Math.round(sub * TAX * 100) / 100;
const ship = sub > 50 ? 0 : 7.5;
console.log(line(cart[0]).toFixed(2));
console.log(sub.toFixed(2));
console.log(tax.toFixed(2));
console.log((sub + tax + ship).toFixed(2));`,
 edits:[ [0,'50.00',{has:['p: 25,']}], [2,'6.10',{has:['TAX = 0.1;']}], [1,'70.98',{notHas:['s + line(i), 10']}], [3,'65.86',{same:true}], [0,'39.98',{same:true}] ]},
];
