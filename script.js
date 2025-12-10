// ---------- Typewriter ----------
let text = "Your eyes… they speak the language of the heart ❤️";
let i = 0;
function typeWriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;
  if (i < text.length) {
    el.innerHTML += text[i++];
    setTimeout(typeWriter, 45);
  }
}
document.addEventListener("DOMContentLoaded", typeWriter);

// ---------- Scene transitions ----------
document.addEventListener("DOMContentLoaded", () => {
  const continueBtn = document.getElementById("continueBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (continueBtn) continueBtn.addEventListener("click", goToScene2);
  if (nextBtn) nextBtn.addEventListener("click", goToScene3);

  // allow keyboard open
  const envelopeEl = document.getElementById("envelope3d");
  if (envelopeEl) {
    envelopeEl.addEventListener("click", openEnvelope3D);
    envelopeEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") openEnvelope3D();
    });
  }
});

function goToScene2() {
  const s1 = document.getElementById("scene1");
  const s2 = document.getElementById("scene2");
  if (!s1 || !s2) return;
  s1.classList.add("hidden");
  setTimeout(() => s2.classList.remove("hidden"), 700);
}

function goToScene3() {
  const s2 = document.getElementById("scene2");
  const s3 = document.getElementById("scene3");
  if (!s2 || !s3) return;
  s2.classList.add("hidden");
  setTimeout(() => s3.classList.remove("hidden"), 700);
}

// ---------- Envelope open + effects ----------
function openEnvelope3D() {
  // start bg music on first user interaction
  playBackgroundMusic();

  const envelope = document.getElementById("envelope3d");
  const letter = document.getElementById("loveLetter");
  const sound = document.getElementById("envelopeSound");
  if (!envelope) return;

  // prevent double-open (idempotent)
  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open", "sparkle");

  // play envelope sound (safe-guard)
  if (sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }

  // small petals around envelope (vector divs using background image)
  for (let i = 0; i < 8; i++) {
    const p = document.createElement("div");
    p.className = "petal";
    // random offset using CSS variables for animation or transform
    p.style.left = 40 + Math.random() * 200 + "px";
    p.style.top = 60 + Math.random() * 40 + "px";
    p.style.transform = `translate(0,0) rotate(${Math.random() * 360}deg)`;
    envelope.appendChild(p);
    // animate via JS (tween-like)
    const dx = (Math.random() * 80 - 40);
    const dy = - (Math.random() * 120 + 40);
    p.animate([
      { transform: `translate(0,0) rotate(${Math.random() * 360}deg)`, opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) rotate(${Math.random()*720}deg)`, opacity: 0 }
    ], {
      duration: 2600 + Math.random()*800,
      easing: 'cubic-bezier(.2,.8,.2,1)',
      fill: 'forwards'
    });
    setTimeout(() => p.remove(), 3400);
  }

  // heart dust
  for (let i = 0; i < 6; i++) {
    const h = document.createElement("div");
    h.className = "heart-dust";
    h.innerHTML = "❤️";
    h.style.left = 20 + Math.random() * 240 + "px";
    h.style.top = 80 + Math.random() * 20 + "px";
    h.style.setProperty("--x", (Math.random() * 60 - 30) + "px");
    h.style.setProperty("--y", -(Math.random() * 60 + 40) + "px");
    h.style.setProperty("--x2", (Math.random() * 60 - 30) + "px");
    h.style.setProperty("--y2", -(Math.random() * 120 + 60) + "px");
    envelope.appendChild(h);
    setTimeout(() => h.remove(), 1500);
  }

  // small sparkles
  for (let i = 0; i < 6; i++) {
    const s = document.createElement("div");
    s.className = "mini-sparkle";
    s.style.left = 20 + Math.random() * 240 + "px";
    s.style.top = 20 + Math.random() * 120 + "px";
    s.style.setProperty("--x", (Math.random() * 40 - 20) + "px");
    s.style.setProperty("--y", -(Math.random() * 40 + 8) + "px");
    envelope.appendChild(s);
    setTimeout(() => s.remove(), 2200);
  }

  // reveal letter after flap animation
  setTimeout(() => {
    if (letter) letter.style.opacity = "1";
  }, 900);
}

// ---------- Background music controller ----------
let _bgStarted = false;
function playBackgroundMusic() {
  if (_bgStarted) return;
  _bgStarted = true;
  const music = document.getElementById("bgMusic");
  if (!music) return;
  // gentle fade-in
  music.volume = 0;
  music.play().catch(() => {});
  let v = 0;
  const fade = setInterval(() => {
    v = Math.min(0.35, v + 0.03);
    music.volume = v;
    if (v >= 0.35) clearInterval(fade);
  }, 150);
}

// ---------- Falling petals (background full-screen) ----------
function createPetal() {
  const container = document.getElementById("petals");
  if (!container) return;
  const img = document.createElement("img");
  img.src = "petals.png";
  img.className = "petal";
  img.style.left = Math.random() * 100 + "vw";
  img.style.top = "-20px";
  const size = 16 + Math.random() * 30;
  img.style.width = size + "px";
  img.style.height = "auto";
  img.style.opacity = 0.95;
  img.style.zIndex = 1;
  const dur = 4000 + Math.random() * 3000;
  img.style.animation = `fall ${dur}ms linear forwards`;
  container.appendChild(img);
  setTimeout(() => img.remove(), dur + 200);
}
setInterval(createPetal, 350);

// ---------- Parallax (eyes) - safe DOM access ----------
let eyesFrame = null;
document.addEventListener("DOMContentLoaded", () => {
  eyesFrame = document.querySelector(".image-frame");
  document.addEventListener("mousemove", (e) => {
    if (!eyesFrame) return;
    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;
    eyesFrame.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
  });
});
