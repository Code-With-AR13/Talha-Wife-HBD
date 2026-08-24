const PASSCODE = "252010";
let entered = "";

const screens = [...document.querySelectorAll(".screen")];
const dots = [...document.querySelectorAll("#dots span")];
const toast = document.getElementById("toast");

function showScreen(id) {
  screens.forEach(s => s.classList.toggle("active", s.id === id));
}

function updateDots() {
  dots.forEach((dot, i) => dot.classList.toggle("filled", i < entered.length));
}

function resetCode() {
  entered = "";
  updateDots();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.querySelectorAll("[data-key]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (entered.length >= 6) return;
    entered += btn.dataset.key;
    updateDots();

    if (entered.length === 6) {
      setTimeout(checkCode, 180);
    }
  });
});

document.getElementById("backspace").addEventListener("click", () => {
  entered = entered.slice(0, -1);
  updateDots();
});

function checkCode() {
  if (entered === PASSCODE) {
    showScreen("specialScreen");
    resetCode();
  } else {
    const card = document.querySelector("#wrongScreen .card");
    showScreen("wrongScreen");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    resetCode();
  }
}

document.getElementById("unlock").addEventListener("click", () => {
  if (entered.length !== 6) {
    showToast("Passcode poora daalo na, meri jaan ❤️");
    return;
  }
  checkCode();
});

document.getElementById("tryAgain").addEventListener("click", () => {
  resetCode();
  showScreen("lockScreen");
});

document.getElementById("specialYes").addEventListener("click", () => {
  showScreen("wishScreen");
});

document.getElementById("specialNo").addEventListener("click", () => {
  showToast("Aww, mera bacha... YES choose karo na 🥺❤️");
  const btn = document.getElementById("specialNo");
  btn.animate([
    { transform: "translateX(0)" },
    { transform: "translateX(-8px)" },
    { transform: "translateX(8px)" },
    { transform: "translateX(0)" }
  ], { duration: 350 });
});

document.getElementById("clickMe").addEventListener("click", () => {
  showScreen("wifeScreen");
});

document.getElementById("wifeYes").addEventListener("click", () => {
  showScreen("finalScreen");
  launchHearts();
});

document.getElementById("memories").addEventListener("click", () => {
  showScreen("memoriesScreen");
});

document.getElementById("wifeNo").addEventListener("click", () => {
  showToast("NO allowed nahi hai, meri shahzadi... sirf YES kehna hai 😭❤️");
  const btn = document.getElementById("wifeNo");
  btn.animate([
    { transform: "translateX(0)" },
    { transform: "translateX(15px)" },
    { transform: "translateX(-15px)" },
    { transform: "translateX(0)" }
  ], { duration: 450 });
});

document.getElementById("replay").addEventListener("click", () => {
  resetCode();
  showScreen("lockScreen");
});

document.getElementById("memoryReplay").addEventListener("click", () => {
  resetCode();
  showScreen("lockScreen");
});

document.getElementById("backToFinal").addEventListener("click", () => {
  showScreen("finalScreen");
});

function launchHearts() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.textContent = ["💗","💕","💖","🌸","✨"][Math.floor(Math.random()*5)];
    heart.style.position = "fixed";
    heart.style.left = `${Math.random()*100}vw`;
    heart.style.top = `${65 + Math.random()*25}vh`;
    heart.style.zIndex = "30";
    heart.style.fontSize = `${18 + Math.random()*18}px`;
    heart.style.pointerEvents = "none";
    heart.style.transition = `transform ${1.4 + Math.random()*1.2}s ease, opacity 1.8s ease`;
    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform = `translate(${(Math.random()-.5)*120}px, -${220 + Math.random()*360}px) rotate(${Math.random()*360}deg)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 3000);
  }
}
