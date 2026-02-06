/* global gsap, AOS */
AOS.init({
  once: true,
  offset: 120,
  duration: 700,
  easing: "ease-out-cubic"
});

gsap.registerPlugin(ScrollToPlugin);

const cursor = document.getElementById("cursor");
const gateNo = document.getElementById("gate-no");
const gateActions = document.getElementById("gate-actions");
const gateSubtext = document.getElementById("gate-subtext");
const heartField = document.querySelector(".heart-field");
const shyHeart = document.getElementById("shy-heart");
const proximityText = document.getElementById("proximity-text");
const pause = document.getElementById("pause");
const pauseLine1 = document.getElementById("pause-line-1");
const pauseLine2 = document.getElementById("pause-line-2");
const finalNo = document.getElementById("final-no");
const finalYes = document.getElementById("final-yes");
const bgm = document.getElementById("bgm");
const shift = document.getElementById("shift");
const revealBtn = document.getElementById("reveal-btn");
const photo = document.getElementById("photo");
const wink = document.querySelector(".wink");
const voiceBtn = document.getElementById("voice-btn");

let audioUnlocked = false;

const ease = "elastic.out(1, 0.5)";

const breathe = gsap.utils.toArray(".btn");
breathe.forEach((btn, idx) => {
  gsap.to(btn, {
    scale: 1.03,
    yoyo: true,
    repeat: -1,
    duration: 1.6 + idx * 0.2,
    ease: "sine.inOut",
    delay: 0.2 * idx
  });
});

window.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.2
  });
});

function smoothTo(id) {
  gsap.to(window, {
    duration: 1.1,
    scrollTo: { y: `#${id}`, offsetY: 0 },
    ease: "power2.inOut"
  });
}

function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  bgm.volume = 0.25;
  bgm.play().catch(() => {});
}

document.querySelectorAll("[data-next]").forEach((btn) => {
  btn.addEventListener("click", () => {
    unlockAudio();
    smoothTo(btn.dataset.next);
  });
});

let gateNoClicked = false;

gateNo.addEventListener("click", () => {
  gateNoClicked = true;
  gsap.fromTo(gateNo, { x: -6 }, { x: 6, duration: 0.12, yoyo: true, repeat: 5 });
  setTimeout(() => {
    gateActions.innerHTML = "";
    const yes1 = document.createElement("button");
    yes1.className = "btn btn--yes";
    yes1.textContent = "Yes 😌";
    yes1.dataset.next = "build";

    const yes2 = document.createElement("button");
    yes2.className = "btn btn--yes";
    yes2.textContent = "Yes 😌";
    yes2.dataset.next = "build";

    gateActions.appendChild(yes1);
    gateActions.appendChild(yes2);
    gateSubtext.textContent = "Thought so.";
    gsap.from(gateSubtext, { opacity: 0, y: 8, duration: 0.4 });

    gateActions.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudio();
        smoothTo("build");
      });
      gsap.to(btn, { scale: 1.03, yoyo: true, repeat: -1, duration: 1.5, ease: "sine.inOut" });
    });
  }, 380);
});

function spawnHearts(count = 18) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${Math.random() * 100}%`;
    heart.style.opacity = `${0.25 + Math.random() * 0.4}`;
    heart.style.transform = `rotate(45deg) scale(${0.6 + Math.random()})`;
    heartField.appendChild(heart);
  }
}

spawnHearts();

window.addEventListener("mousemove", (e) => {
  const hearts = document.querySelectorAll(".heart");
  hearts.forEach((heart, idx) => {
    const speed = (idx % 6) + 2;
    gsap.to(heart, {
      x: (e.clientX / window.innerWidth - 0.5) * speed * 12,
      y: (e.clientY / window.innerHeight - 0.5) * speed * 12,
      duration: 0.8,
      ease: "sine.out"
    });
  });
});

function dodge(el, intensity = 18) {
  const x = (Math.random() - 0.5) * intensity;
  const y = (Math.random() - 0.5) * intensity;
  gsap.to(el, { x, y, duration: 0.3, ease: "power2.out" });
}

shyHeart.addEventListener("mouseenter", () => {
  dodge(shyHeart, 30);
});

shyHeart.addEventListener("click", () => {
  proximityText.textContent = "Okay… now you have my attention 😌";
  gsap.fromTo(proximityText, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 });
  gsap.to(shyHeart, { scale: 1.1, yoyo: true, repeat: 1, duration: 0.4, ease });
  setTimeout(() => smoothTo("pause"), 1000);
});

const pauseObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        gsap.to(pauseLine1, { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" });
        gsap.to(pauseLine2, { opacity: 1, y: 0, duration: 1.2, delay: 1.1, ease: "power2.out" });
        setTimeout(() => smoothTo("question"), 3200);
      }
    });
  },
  { threshold: 0.6 }
);

pauseObserver.observe(pause);

finalNo.addEventListener("mouseenter", () => {
  dodge(finalNo, 80);
});

finalNo.addEventListener("click", (e) => {
  e.preventDefault();
  dodge(finalNo, 90);
});

finalYes.addEventListener("click", () => {
  unlockAudio();
  shift.volume = 0.4;
  shift.play().catch(() => {});
  confetti();
  gsap.to(document.body, { backgroundColor: "#ffe0e8", duration: 0.6, yoyo: true, repeat: 1 });
  smoothTo("claim");
});

function confetti() {
  const count = 26;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("div");
    piece.style.position = "fixed";
    piece.style.width = "10px";
    piece.style.height = "16px";
    piece.style.background = i % 2 ? "#8d0b2f" : "#f6c2cc";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = "-10px";
    piece.style.zIndex = 999;
    piece.style.borderRadius = "4px";
    document.body.appendChild(piece);

    gsap.to(piece, {
      y: window.innerHeight + 80,
      rotation: 180 + Math.random() * 180,
      duration: 2.4 + Math.random(),
      ease: "power2.out",
      onComplete: () => piece.remove()
    });
  }
}

revealBtn.addEventListener("click", () => {
  gsap.to(photo, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
  gsap.to(wink, { opacity: 1, duration: 0.6, delay: 0.3 });
});

voiceBtn.addEventListener("click", () => {
  unlockAudio();
  shift.currentTime = 0;
  shift.volume = 0.5;
  shift.play().catch(() => {});
  gsap.to(voiceBtn, { scale: 1.08, yoyo: true, repeat: 1, duration: 0.2 });
});

window.addEventListener("touchstart", unlockAudio, { once: true });
