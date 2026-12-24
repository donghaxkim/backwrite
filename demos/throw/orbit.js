const c = document.getElementById("sky");
const g = c.getContext("2d");

const sun = { x: 300, y: 200, mass: 5000 };
const planet = { x: 300, y: 90, vx: 6.2, vy: 0 };

function step() {
  const dx = sun.x - planet.x;
  const dy = sun.y - planet.y;
  const d = Math.hypot(dx, dy);
  planet.vx += sun.mass * dx / d ** 3;
  planet.vy += sun.mass * dy / d ** 3;
  planet.x += planet.vx;
  planet.y += planet.vy;
}

function circle(x, y, r, color) {
  g.beginPath();
  g.arc(x, y, r, 0, 2 * Math.PI);
  g.fillStyle = color;
  g.fill();
}

setInterval(() => {
  g.fillStyle = "white";
  g.fillRect(0, 0, c.width, c.height);
  circle(sun.x, sun.y, 22, "#ffd43b");
  circle(planet.x, planet.y, 9, "#3546d6");
  step();
}, 1000 / 60);
