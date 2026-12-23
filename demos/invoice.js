const qty = 3;
const price = 180;
const total = qty * price;

document.body.innerHTML = `
  <h1>Invoice</h1>
  <p>${qty} desks at $${price} each</p>
  <h2>$${total}</h2>
`;
