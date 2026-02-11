const noBtn = document.querySelector(".no");
const yesBtn = document.querySelector(".yes");
const message = document.querySelector(".yes-message");

let isFixed = false;

// Mouse + touch
["mouseover", "touchstart"].forEach((event) => {
  noBtn.addEventListener(event, () => {
    if (!isFixed) makeFixed();
    moveButton();
  });
});

// Convertimos a fixed SOLO al primer intento
function makeFixed() {
  const rect = noBtn.getBoundingClientRect();

  noBtn.style.position = "fixed";
  noBtn.style.left = rect.left + "px";
  noBtn.style.top = rect.top + "px";

  isFixed = true;
}

// Mover botón
function moveButton() {
  const padding = 80;

  const x = Math.random() * (window.innerWidth - padding);
  const y = Math.random() * (window.innerHeight - padding);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// Cuando dice SÍ
yesBtn.addEventListener("click", () => {
  message.style.display = "block";
  noBtn.style.display = "none";
  yesBtn.style.display = "none";
});

// Corazones
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 350);
