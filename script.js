// 1️⃣ Secret Love Message
function secretMessage() {
  document.getElementById("secret").innerText =
    "Lena, you are my safe place, my happiness, and my forever. Loving you feels like home ❤️";
}

// 2️⃣ Change Mood (deeper red)
function changeMood() {
  document.body.style.background =
    "linear-gradient(to bottom, #660000, #cc0000)";
}

// 3️⃣ Random Compliments
const compliments = [
  "Lena, your smile is my favorite view in the whole world 😍",
  "Your heart is pure gold, and I’m lucky to love you 💖",
  "You make my bad days soft and my good days perfect ❤️",
  "Loving you is the easiest and best decision I’ve ever made 💕"
];

function randomCompliment() {
  const random = Math.floor(Math.random() * compliments.length);
  document.getElementById("compliment").innerText = compliments[random];
}

// 4️⃣ Playful Love Question
function loveQuestion() {
  document.getElementById("loveAnswer").innerText =
    "I already know you do 😘 And I love you more, Lena ❤️";
}

// 5️⃣ Memories Page (placeholder)
function openMemories() {
  alert("Our memories live in my heart for now 💖 (We’ll add photos next)");
}

// 6️⃣ Final Surprise
function surprise() {
  document.getElementById("surpriseText").innerText =
    "No matter what happens, no matter where life takes us — I choose you, Lena. Always ❤️💍";
}
