import { useState } from "react";

const items = [
  { id: "chair", name: "Oak chair", qty: 3, price: 180 },
  { id: "table", name: "Table", qty: 1, price: 640 },
  { id: "lamp", name: "Lamp", qty: 2, price: 45 },
];

function Row({ item }) {
  return (
    <li>
      <span>{item.name}</span>
      <span>${item.qty * item.price}</span>
    </li>
  );
}

export default function Invoice() {
  const [discount, setDiscount] = useState(10);
  const sum = items.reduce((t, i) => t + i.qty * i.price, 0);
  return (
    <section>
      <h2>Total: ${sum * (1 - discount / 100)}</h2>
      <ul>{items.map(i => <Row key={i.id} item={i} />)}</ul>
      <button onClick={() => setDiscount(discount + 5)}>Discount: {discount}%</button>
    </section>
  );
}
