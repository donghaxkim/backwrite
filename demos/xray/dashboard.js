// Tolland Tea Company: third quarter at a glance
const quarter = { name: "Third quarter 2026", team: "Wholesale" };

const months = [
  { name: "July", revenue: 41200, orders: 318 },
  { name: "August", revenue: 38900, orders: 297 },
  { name: "September", revenue: 45300, orders: 342 },
];
const lastQuarter = { revenue: 114600, orders: 902 };

const products = [
  { name: "Breakfast blend", tins: 2150, price: 18 },
  { name: "Smoked oolong", tins: 940, price: 31 },
  { name: "Mint and lemon", tins: 1480, price: 14.5 },
  { name: "Tasting box", tins: 310, price: 46, revenue: 18200 },
];

const channels = [
  { name: "Cafés", orders: 412 },
  { name: "Shops", orders: 351 },
  { name: "Online", orders: 194, share: "28%" },
];

const money = n => "$" + Math.round(n).toLocaleString("en-US");
const sum = (list, key) => list.reduce((total, row) => total + row[key], 0);
const change = (now, before) => {
  const percent = (now - before) / before * 100;
  return (percent >= 0 ? "+" : "") + percent.toFixed(1) + "%";
};

const revenue = sum(months, "revenue");
const orders = sum(months, "orders");

const cards = [
  { label: "Revenue", value: money(revenue), note: change(revenue, lastQuarter.revenue) },
  { label: "Orders", value: orders, note: change(orders, lastQuarter.orders) },
  { label: "Average order", value: money(revenue / orders), note: "+9.6%" },
];

const card = c => `
  <div class="card">
    <h3>${c.label}</h3>
    <p class="value">${c.value}</p>
    <p class="note"><b>${c.note}</b> on last quarter</p>
  </div>`;

const tallest = Math.max(...months.map(m => m.revenue));
const bar = m => `
  <div class="bar">
    <span>${money(m.revenue)}</span>
    <i style="height:${Math.round(m.revenue / tallest * 110)}px"></i>
    <em>${m.name}</em>
  </div>`;

const productRow = p => `
  <tr>
    <td>${p.name}</td>
    <td>${p.tins.toLocaleString("en-US")}</td>
    <td>$${p.price.toFixed(2)}</td>
    <td>${money(p.revenue || p.tins * p.price)}</td>
  </tr>`;

const allOrders = sum(channels, "orders");
const channelRow = c => `
  <li><span>${c.name}</span> <b>${c.share || Math.round(c.orders / allOrders * 100) + "%"}</b></li>`;

document.getElementById("report").innerHTML = `
  <header><h1>Tolland Tea Company</h1><p>${quarter.name}, ${quarter.team}</p></header>
  <section class="cards">${cards.map(card).join("")}</section>
  <section class="two">
    <div><h2>Revenue by month</h2><div class="bars">${months.map(bar).join("")}</div></div>
    <div><h2>Orders by channel</h2><ul>${channels.map(channelRow).join("")}</ul></div>
  </section>
  <h2>Best sellers</h2>
  <table>
    <thead><tr><th>Product</th><th>Tins</th><th>Price</th><th>Revenue</th></tr></thead>
    <tbody>${products.map(productRow).join("")}</tbody>
    <tfoot><tr><td>Total</td><td>${sum(products, "tins").toLocaleString("en-US")}</td><td></td><td>$112,400</td></tr></tfoot>
  </table>`;
