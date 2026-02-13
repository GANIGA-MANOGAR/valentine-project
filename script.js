/* =====================================================
   VALENTINE PROJECT MASTER SCRIPT
   Works safely on every page
===================================================== */

/* ------------------ FLOATING HEARTS (message.html) ------------------ */
window.addEventListener("DOMContentLoaded", () => {
  if (document.body.classList.contains("love")) {
    for (let h = 0; h < 25; h++) {
      let heart = document.createElement("div");
      heart.className = "heart";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = 3 + Math.random() * 4 + "s";
      document.body.appendChild(heart);
    }
  }
});

/* ------------------ MESSAGE TEXT CHANGE ------------------ */
let messages = [
  "I like you...",
  "Actually...",
  "I really like you...",
  "I LOVE YOU ❤️",
];

let msgIndex = 0;

function nextMessage() {
  const textElement = document.getElementById("text");

  if (!textElement) return;

  textElement.innerText = messages[msgIndex];
  msgIndex++;

  // After last message → go to question page
  if (msgIndex === messages.length) {
    setTimeout(() => {
      window.location.href = "question.html";
    }, 900);
  }
}

/* ------------------ NO BUTTON RUN AWAY ------------------ */
window.addEventListener("DOMContentLoaded", () => {
  const noBtn = document.getElementById("noBtn");

  if (!noBtn) return;

  function moveButton() {
    let padding = 120; // keep inside screen

    let maxX = window.innerWidth - padding;
    let maxY = window.innerHeight - padding;

    let x = Math.random() * maxX;
    let y = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  }

  // Desktop hover
  noBtn.addEventListener("mouseover", moveButton);

  // Mobile touch
  noBtn.addEventListener("touchstart", moveButton);
});

/* ------------------ YES BUTTON ------------------ */
function yesClicked() {
  window.location.href = "surprise.html";
}

/* ------------------ OPTIONAL: ENTER KEY SUPPORT ------------------ */
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    let btn = document.getElementById("yesBtn");
    if (btn) btn.click();
  }
});
