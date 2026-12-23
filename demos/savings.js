const start = 1000;
const rate = 0.05;
const years = 30;

const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
svg.setAttribute("viewBox", "0 0 430 330");

let money = start;
for (let year = 0; year < years; year++) {
  const bar = document.createElementNS(svg.namespaceURI, "rect");
  const height = money / 20;
  bar.setAttribute("x", year * 14 + 5);
  bar.setAttribute("y", 320 - height);
  bar.setAttribute("width", 10);
  bar.setAttribute("height", height);
  svg.append(bar);
  money = money * (1 + rate);
}

const title = document.createElement("h1");
title.textContent = `After ${years} years: $${Math.round(money)}`;
document.body.append(title, svg);
