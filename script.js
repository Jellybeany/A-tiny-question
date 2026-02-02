const NAME_KEY = "valentineName";

const messages = [
  "Are you sure?",
  "Really sure??",
  "Are you positive?",
  "Pookie please…",
  "Just think about it!",
  "If you say no, I will be really sad…",
  "I will be very sad…",
  "I will be very very very sad…",
  "Ok fine, I will stop asking…",
  "Just kidding, say yes please! ❤️",
];

let messageIndex = 0;
let noClicks = 0;

function getOrAskName() {
  const saved = localStorage.getItem(NAME_KEY);
  if (saved && saved.trim()) return saved.trim();

  const name = prompt("What’s their name? (optional)") || "";
  localStorage.setItem(NAME_KEY, name.trim());
  return name.trim();
}

function setPersonalizedTitle() {
  const name = getOrAskName();
  const titleEl = document.getElementById("mainTitle");
  if (!titleEl) return;

  if (name) {
    titleEl.textContent = `Hey ${name} 💘 Will you be my Valentine?`;
    document.title = `Valentine for ${name} 💘`;
  } else {
    titleEl.textContent = "Will you be my Valentine?";
    document.title = "Will You Be My Valentine?";
  }
}

function spawnHearts() {
  // Small floating hearts for extra cute vibes.
  setInterval(() => {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["💗", "💖", "💘", "💕", "💞"][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 18 + Math.random() * 18 + "px";
    heart.style.animationDuration = 3 + Math.random() * 2 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5500);
  }, 450);
}

document.addEventListener("DOMContentLoaded", () => {
  setPersonalizedTitle();
  spawnHearts();
});

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  // Make YES bigger each time.
  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = `${Math.min(currentSize * 1.35, 80)}px`;
  noClicks += 1;

  // After a few "No" clicks, the button starts running away 😈
  if (noClicks >= 4) {
    noButton.style.position = "absolute";
    noButton.style.left = Math.random() * 75 + "vw";
    noButton.style.top = Math.random() * 75 + "vh";
  }
}

function handleYesClick() {
  try {
    if (typeof confetti === "function") {
      confetti({ particleCount: 140, spread: 70, origin: { y: 0.6 } });
      confetti({ particleCount: 70, spread: 120, origin: { y: 0.7 } });
    }
  } catch (_) {
    // If confetti can't load (no internet), just continue.
  }

  setTimeout(() => {
    window.location.href = "yes_page.html";
  }, 650);
}