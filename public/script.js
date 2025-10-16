// Send command to backend
async function send(command) {
  await fetch("/motor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ command }),
  });
}

// DOM elements
const onBtn = document.getElementById("onBtn");
const offBtn = document.getElementById("offBtn");
const forwardBtn = document.getElementById("forwardBtn");
const reverseBtn = document.getElementById("reverseBtn");
const speedSlider = document.getElementById("speedSlider");
const speedValue = document.getElementById("speedValue");
const statusText = document.getElementById("statusText").querySelector("span");

// Event Listeners
onBtn.addEventListener("click", () => {
  send("ON");
  statusText.textContent = "ON";
  statusText.style.color = "#00ffcc";
});

offBtn.addEventListener("click", () => {
  send("OFF");
  statusText.textContent = "OFF";
  statusText.style.color = "#ff4b2b";
});

forwardBtn.addEventListener("click", () => {
  send("DIR-FWD");
  statusText.textContent = "Forward";
});

reverseBtn.addEventListener("click", () => {
  send("DIR-REV");
  statusText.textContent = "Reverse";
});

speedSlider.addEventListener("input", (e) => {
  const val = e.target.value;
  speedValue.textContent = `${val}%`;
  send("SPEED " + val);
});

// Background animation
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#00ffff";
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(animate);
}
animate();
