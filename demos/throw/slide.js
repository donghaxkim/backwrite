const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const colors = ["#3546d6", "#f76707", "#2b8a3e"];

const start = 60;
const end = 480;
const duration = 1800;
const delay = 250;

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function frame(now) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  colors.forEach((color, i) => {
    const t = Math.min(Math.max((now - i * delay) / duration, 0), 1);
    const x = start + (end - start) * easeOutBack(t);
    ctx.fillStyle = color;
    ctx.fillRect(x, 70 + i * 95, 60, 60);
  });
  if (now < 3000) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
