const csv = `fruit,picked
Apples,83
Pears,77
Plums,95
Cherries,102
Figs,16`;

const rows = csv.split("\n").slice(1).map(line => line.split(","));

document.body.innerHTML = "<h1>Fruit picked today</h1>" + rows
  .map(([fruit, n]) => `
    <p class="row">
      <span>${fruit}</span>
      <b style="width: ${Number(n) * 2.4}px"></b>
      <em>${n}</em>
    </p>`)
  .join("");
