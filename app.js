const CONFIG = {
  fromName: "ياسو",
  toName: "نجمه",

  sinceDate: "2024-06-10",
  password: "5122009",

  audioStartAt: 25,
  images: ["love.jpg", "ourphoto.jpg"]
};

const $ = s => document.querySelector(s);
const show = id => {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  $("#" + id).classList.remove("hidden");
};

// ====== Audio ======
let audioInitialized = false;

function initAndPlayAudio() {
  const audio = $("#bgAudio");
  if (!audio) return;

  if (!audioInitialized) {
    audioInitialized = true;

    audio.addEventListener("loadedmetadata", () => {
      audio.currentTime = CONFIG.audioStartAt;
    }, { once: true });

    audio.addEventListener("canplay", () => {
      if (audio.currentTime < CONFIG.audioStartAt - 1) {
        audio.currentTime = CONFIG.audioStartAt;
      }
    }, { once: true });
  }

  audio.play().then(() => {
    const btn = $("#toggleAudio");
    if (btn) btn.textContent = "⏸ إيقاف";
  }).catch(() => {});
}

function toggleAudio() {
  const audio = $("#bgAudio");
  const btn = $("#toggleAudio");
  if (!audio || !btn) return;

  if (audio.paused) {
    audio.play().then(() => btn.textContent = "⏸ إيقاف");
  } else {
    audio.pause();
    btn.textContent = "▶ تشغيل";
  }
}

// ====== Unlock ======
$("#unlockBtn").onclick = () => {
  if ($("#passwordInput").value === CONFIG.password) {
    show("screen-start");
    initAndPlayAudio(); // تشغيل الأغنية بعد فتح القفل
  } else {
    alert("الباسورد غلط 💔");
  }
};

document.querySelectorAll("[data-go]").forEach(b =>
  b.onclick = () => show(b.dataset.go)
);

document.addEventListener("click", e => {
  if (e.target && e.target.id === "toggleAudio") toggleAudio();
});

// ====== Counter ======
const start = new Date(CONFIG.sinceDate + "T00:00:00").getTime();
setInterval(() => {
  const diff = Date.now() - start;
  $("#days").textContent = Math.floor(diff / 86400000);
  $("#hours").textContent = Math.floor(diff / 3600000) % 24;
  $("#minutes").textContent = Math.floor(diff / 60000) % 60;
  $("#seconds").textContent = Math.floor(diff / 1000) % 60;
}, 1000);

// ====== Slider ======
let i = 0;
const img = $("#slideImg");
const dots = $("#dots");

function renderDots() {
  dots.innerHTML = "";
  CONFIG.images.forEach((_, idx) => {
    const d = document.createElement("div");
    d.className = "dot" + (idx === i ? " active" : "");
    d.onclick = () => { i = idx; render(); };
    dots.appendChild(d);
  });
}

function render() {
  img.src = CONFIG.images[i];
  renderDots();
}

$("#nextImg").onclick = () => { i = (i + 1) % CONFIG.images.length; render(); };
$("#prevImg").onclick = () => { i = (i - 1 + CONFIG.images.length) % CONFIG.images.length; render(); };

render();