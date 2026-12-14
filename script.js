const world = document.querySelector("#world");
const card = document.querySelector("#card");
const form = document.querySelector("#form");
const password = document.querySelector("#password");
const show = document.querySelector("#show");
const message = document.querySelector("#message");

let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

world.addEventListener("pointermove", (e) => {
  targetX = (e.clientX / innerWidth - .5) * 2;
  targetY = (e.clientY / innerHeight - .5) * 2;
});

world.addEventListener("pointerleave", () => {
  targetX = 0;
  targetY = 0;
});

function render() {
  currentX += (targetX - currentX) * .055;
  currentY += (targetY - currentY) * .055;

  const rotateY = currentX * 2.2;
  const rotateX = currentY * -1.6;

  card.style.transform =
    `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;

  requestAnimationFrame(render);
}

show.addEventListener("click", () => {
  const visible = password.type === "text";

  password.type = visible ? "password" : "text";
  show.textContent = visible ? "VIEW" : "HIDE";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  message.classList.remove("show");
  void message.offsetWidth;
  message.classList.add("show");

  setTimeout(() => {
    message.classList.remove("show");
  }, 2600);
});

render();
