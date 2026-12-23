const middle = 200;
const eye = { x: 70, y: 130, size: 34 };
const look = { x: 8, y: 6 };
const nose = { y: 200, size: 14 };

const drawEye = side => {
  const x = middle + side * eye.x;
  return `
    <circle cx="${x}" cy="${eye.y}" r="${eye.size}" fill="white" />
    <circle cx="${x + look.x}" cy="${eye.y + look.y}" r="13" />`;
};

document.body.innerHTML = `
  <h1>Drag an eye</h1>
  <svg viewBox="0 0 400 340">
    <rect x="50" y="30" width="300" height="290" rx="120" fill="#ffd43b" />
    ${drawEye(-1)}
    ${drawEye(1)}
    <circle cx="${middle}" cy="${nose.y}" r="${nose.size}" fill="#f76707" />
  </svg>
`;
