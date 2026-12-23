// Second exam. Written after the ranking was tuned and committed before it was run.
export const corpus = [
{ name:'H1 payslip', src:`const hours = [8, 7.5, 8, 6, 8];
const hourly = 24.5;
const taxRate = 0.2;
const worked = hours.reduce((sum, h) => sum + h);
const gross = worked * hourly;
const tax = gross * taxRate;
console.log(\`Hours: \${worked}\`);
console.log(\`Gross: \${gross.toFixed(2)}\`);
console.log(\`Tax: \${tax.toFixed(2)}\`);
console.log(\`Net: \${(gross - tax).toFixed(2)}\`);`,
 edits:[[0,'Hours: 40',{notHas:['hourly = 2[^4]']}],[1,'Gross: 937.50',{has:['hourly = 25']}],[2,'Tax: 229.69',{has:['taxRate = 0.25']}],[3,'Net: 825.00',{notHas:['taxRate = -']}]]},
{ name:'H2 temperature', src:`function toF(c) { return c * 9 / 5 + 32; }
const readings = { morning: 12, noon: 21, night: 9 };
for (const [when, c] of Object.entries(readings)) console.log(when + ": " + toF(c) + "°F");`,
 edits:[[0,'morning: 59°F',{has:['morning: 15']}],[1,'noon: 77°F',{has:['noon: 25']}],[2,'night: 32°F',{has:['night: 0']}],[1,'noon: 70°C',{refuse:null}]]},
{ name:'H3 scoreboard', src:`const players = [
  { name: "Ana", wins: 4, draws: 2 },
  { name: "Bo", wins: 3, draws: 3 },
  { name: "Cy", wins: 5, draws: 0 },
];
const table = players
  .map(p => ({ ...p, points: p.wins * 3 + p.draws }))
  .sort((a, b) => b.points - a.points);
table.forEach((p, i) => console.log(\`\${i + 1}. \${p.name} \${p.points}\`));`,
 edits:[[0,'1. Cy 18',{has:['wins: 6, draws: 0']}],[1,'2. Anna 14',{has:['"Anna"']}],[2,'3. Bo 13',{has:['name: "Bo", wins: 3, draws: 4']}],[2,'3. Bo 99',{refuse:null}]]},
{ name:'H4 recipe', src:`const servings = 6;
const base = 4;
const recipe = { flour: 200, milk: 0.3, eggs: 2 };
for (const item in recipe) {
  const amount = recipe[item] * servings / base;
  console.log(item.padEnd(8) + amount);
}`,
 edits:[[0,'flour   360',{has:['flour: 240']}],[2,'eggs    6',{has:['eggs: 4']}],[1,'milk    0.6',{has:['milk: 0.4']}]]},
{ name:'H5 clock angle', src:`const time = { h: 10, m: 15 };
const minuteAngle = time.m * 6;
const hourAngle = (time.h % 12) * 30 + time.m / 2;
console.log(minuteAngle);
console.log(hourAngle);
console.log(String(time.h).padStart(2, "0") + ":" + String(time.m).padStart(2, "0"));`,
 edits:[[0,180,{has:['m: 30']}],[1,97.5,{has:['h: 3']}],[2,'10:45',{has:['m: 45']}],[2,'09:15',{has:['h: 9,']}]]},
{ name:'H6 distance', src:`class Point {
  constructor(x, y) { this.x = x; this.y = y; }
  distanceTo(o) { return Math.sqrt((this.x - o.x) ** 2 + (this.y - o.y) ** 2); }
}
const a = new Point(0, 0), b = new Point(3, 4);
console.log(a.distanceTo(b));
console.log(Math.hypot(b.x, b.y).toFixed(1));`,
 edits:[[0,10,{refuse:false}],[1,'13.0',{refuse:false}],[0,-1,{refuse:true}]]},
{ name:'H7 greeting', src:`const user = { first: "Grace", last: "Hopper", age: 37 };
const { first, last, age } = user;
const initials = first[0] + last[0];
console.log(\`Hello, \${first} \${last}!\`);
console.log(initials);
console.log(age >= 18 ? "adult" : "minor");
console.log(last.toUpperCase() + ", " + first);`,
 edits:[[0,'Hello, Grace Jones!',{has:['"Jones"']}],[0,'Hi, Grace Hopper!',{has:['`Hi, ${']}],[1,'GK',{has:['"Kopper"']}],[2,'grown-up',{has:['"grown-up" : "minor"']}],[3,'HOPPER, Ada',{has:['"Ada"']}]]},
{ name:'H8 budget split', src:`const income = 3200;
const split = [50, 30, 20];
const names = ["needs", "wants", "savings"];
split.map(p => income * p / 100).forEach((v, i) => console.log(names[i], v));`,
 edits:[[1,1920,{has:['[60, 30, 20]']}],[3,960,{same:true}],[5,800,{has:['[50, 30, 25]']}],[0,'rent',{has:['"rent"']}]]},
]
