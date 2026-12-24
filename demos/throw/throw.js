const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

let angle = 52;
let speed = 8;
const gravity = 9.8;
const bounce = 0.7;

const scale = 50;
const floor = 370;
const dt = 1 / 60;

let x = 1.2, y = 2;
let vx = speed * Math.cos(angle * Math.PI / 180);
let vy = speed * Math.sin(angle * Math.PI / 180);

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#c9d1ff";
  ctx.fillRect(0, floor, canvas.width, 30);
  ctx.fillStyle = "#20296b";
  ctx.fillRect(446, 150, 54, 5);
  ctx.fillRect(500, 80, 6, 290);

  ctx.fillStyle = "#f76707";
  ctx.beginPath();
  ctx.arc(x * scale, floor - y * scale, 12, 0, Math.PI * 2);
  ctx.fill();

  x += vx * dt;
  y += vy * dt;
  vy -= gravity * dt;
  if (y < 0.24 && vy < 0) vy = -vy * bounce;

  requestAnimationFrame(draw);
}
draw();
