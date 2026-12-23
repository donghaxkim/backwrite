const visits = [
  { day: "Mon", n: 700 },
  { day: "Tue", n: 1250 },
  { day: "Wed", n: 900 },
  { day: "Thu", n: 1600 },
  { day: "Fri", n: 1400 },
];
const scale = 0.16;

const bars = visits.map((v, i) => `
  <rect x="${i * 84 + 10}" y="${300 - v.n * scale}"
        width="64" height="${v.n * scale}" rx="4" />
  <text x="${i * 84 + 42}" y="${288 - v.n * scale}">${v.n}</text>
  <text x="${i * 84 + 42}" y="326">${v.day}</text>`);

const sum = visits.reduce((total, v) => total + v.n, 0);

document.body.innerHTML = `
  <h1>Visits this week: ${sum}</h1>
  <svg viewBox="0 0 430 340">${bars.join("")}</svg>
`;
