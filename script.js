// Personalisasi nama dan ucapan di bawah ini.
const NAMA_PASANGAN = "Sayang";

document.getElementById("partnerName").textContent = NAMA_PASANGAN;

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("memories").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
  const surprise = document.getElementById("surprise");
  surprise.classList.toggle("hidden");
  document.getElementById("surpriseBtn").textContent =
    surprise.classList.contains("hidden") ? "Ada satu hal lagi... ✨" : "Simpan pesan ini di hati ♥";
  if (!surprise.classList.contains("hidden")) burstHearts();
});

// Hati kecil yang melayang secara berkala.
const heartContainer = document.getElementById("hearts");
const symbols = ["♡", "♥", "❤"];

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (7 + Math.random() * 7) + "s";
  heartContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 14500);
}

function burstHearts() {
  for (let i = 0; i < 18; i++) {
    setTimeout(createHeart, i * 90);
  }
}

setInterval(createHeart, 850);
