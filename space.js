const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

function initStars() {
  stars = [];
  for (let i = 0; i < 300; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      z: Math.random() * canvas.width,
    });
  }
}

function drawStars() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  for (let i = 0; i < stars.length; i++) {
    let star = stars[i];
    star.z -= 2;

    if (star.z <= 0) {
      star.x = Math.random() * canvas.width;
      star.y = Math.random() * canvas.height;
      star.z = canvas.width;
    }

    let k = 128.0 / star.z;
    let sx = star.x * k + canvas.width / 2;
    let sy = star.y * k + canvas.height / 2;

    if (sx >= 0 && sx <= canvas.width && sy >= 0 && sy <= canvas.height) {
      let size = (1 - star.z / canvas.width) * 2;
      ctx.beginPath();
      ctx.arc(sx, sy, size, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
}

function animate() {
  drawStars();
  requestAnimationFrame(animate);
}

initStars();
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initStars();
});
