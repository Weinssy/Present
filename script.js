const birthdayDate = new Date("2026-12-12T00:00:00");
const anniversaryStart = new Date("2026-01-21T00:00:00");

const countdownTitle = document.getElementById("countdown-title");
const daysTogetherPill = document.getElementById("days-together-pill");
const countdownEls = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

function updateDaysTogether() {
  if (!daysTogetherPill) return;
  const now = new Date();
  const diffDays = Math.floor((now - anniversaryStart) / (1000 * 60 * 60 * 24)) + 1;
  if (diffDays > 0) {
    daysTogetherPill.textContent = `Hari ke-${diffDays} • Sejak 21 Jan 2026`;
  } else {
    daysTogetherPill.textContent = "Sejak 21 Jan 2026";
  }
}

function updateCountdown() {
  const now = new Date();
  const diff = birthdayDate - now;

  if (diff <= 0) {
    countdownEls.days.textContent = "00";
    countdownEls.hours.textContent = "00";
    countdownEls.minutes.textContent = "00";
    countdownEls.seconds.textContent = "00";
    if (countdownTitle) {
      countdownTitle.textContent = "Hari Ini Harimu, Keisya!";
    }
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownEls.days.textContent = String(days).padStart(2, "0");
  countdownEls.hours.textContent = String(hours).padStart(2, "0");
  countdownEls.minutes.textContent = String(minutes).padStart(2, "0");
  countdownEls.seconds.textContent = String(seconds).padStart(2, "0");
}

updateDaysTogether();
updateCountdown();
setInterval(updateCountdown, 1000);

function launchConfettiBurst() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 140,
      spread: 110,
      startVelocity: 38,
      scalar: 1.05,
      colors: ["#e6f8ff", "#f5d378", "#f38c6b", "#7ce2f4", "#ffffff", "#ffb4a2"],
      origin: { y: 0.62 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 75,
        colors: ["#7ce2f4", "#f5d378", "#f38c6b"],
        origin: { x: 0, y: 0.72 }
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 75,
        colors: ["#7ce2f4", "#f5d378", "#f38c6b"],
        origin: { x: 1, y: 0.72 }
      });
    }, 200);
  }

  const layer = document.getElementById("confetti-layer");
  if (!layer) return;

  for (let i = 0; i < 20; i += 1) {
    const particle = document.createElement("span");
    particle.className = "mini-particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 25 + 65}%`;
    particle.style.setProperty("--x", `${(Math.random() - 0.5) * 180}px`);
    particle.style.setProperty("--y", `${-(Math.random() * 260 + 180)}px`);
    particle.style.setProperty("--size", `${Math.random() * 12 + 8}px`);
    layer.appendChild(particle);

    setTimeout(() => particle.remove(), 1250);
  }
}

const surpriseNotes = [
  "Selamat ulang tahun, Keisya! Habis ini cari udang enak, ya.",
  "Voucher kupasin udang berlaku seumur hidup mulai hari ini.",
  "Dari 21 Januari sampai sekarang, masih jadi teman nonton & keliling toko buku favorit.",
  "Semoga semua yang lagi kamu usahain ketemu jalannya pelan-pelan."
];
let surpriseIndex = 0;

const surpriseButton = document.getElementById("surprise-button");
const surpriseNote = document.getElementById("surprise-note");

surpriseButton.addEventListener("click", () => {
  launchConfettiBurst();
  if (surpriseNote) {
    surpriseNote.textContent = surpriseNotes[surpriseIndex % surpriseNotes.length];
    surpriseIndex += 1;
  }
  surpriseButton.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.04)" },
      { transform: "scale(1)" }
    ],
    { duration: 360, easing: "ease-out" }
  );
});

/* ── Scroll Reveal ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((section) => revealObserver.observe(section));

/* ── Photo Lightbox for the 6 Memory Cards ── */
const lightbox = document.getElementById("photo-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");
let lastFocusedCard = null;

function openLightbox(card) {
  const img = card.querySelector("img");
  const caption = card.querySelector("figcaption");
  if (!img || !lightbox) return;

  lastFocusedCard = card;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = caption ? caption.textContent : "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedCard) {
    lastFocusedCard.focus();
  }
}

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(card);
    }
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

/* ── Treasure Chest (PIN: 210126) ── */
const treasureForm = document.getElementById("treasure-form");
const pinInput = document.getElementById("pin-input");
const chest = document.getElementById("chest");
const treasureMessage = document.getElementById("treasure-message");

const correctPin = "210126";

treasureForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = pinInput.value.trim();

  if (value === correctPin) {
    chest.classList.add("lock-open");
    treasureMessage.textContent =
      "Pas banget! 21 Januari 2026 memang gak mungkin lupa. Petinya kebuka, sebentar lagi masuk ke halaman kenangan...";
    treasureMessage.style.color = "#f5d378";
    launchConfettiBurst();

    setTimeout(() => {
      window.location.href = "kenangan-12-bulan.html";
    }, 2000);
  } else {
    treasureMessage.textContent =
      "Belum pas nih. Coba ingat lagi tanggal kita mulai dengan format DDMMYY.";
    treasureMessage.style.color = "#ffd1d1";
    pinInput.value = "";
    pinInput.focus();
  }
});

/* ── Audio Player ── */
const audioPlayer = document.getElementById("audio-player");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const playlistItems = [...document.querySelectorAll(".playlist-item")];
const playPauseBtn = document.getElementById("play-pause");
const prevTrackBtn = document.getElementById("prev-track");
const nextTrackBtn = document.getElementById("next-track");
const musicToggle = document.getElementById("music-toggle");
const volumeControl = document.getElementById("volume-control");
const progressBar = document.getElementById("progress-bar");
const progressFill = document.getElementById("progress-fill");
const currentTimeEl = document.getElementById("current-time");
const durationTimeEl = document.getElementById("duration-time");

let currentTrackIndex = 0;
let isAudioPlaying = false;

audioPlayer.volume = Number(volumeControl.value) / 100;

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

volumeControl.addEventListener("input", () => {
  audioPlayer.volume = Number(volumeControl.value) / 100;
  musicToggle.innerHTML =
    audioPlayer.volume === 0
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
});

function getCurrentTrack() {
  return playlistItems[currentTrackIndex];
}

function updateTrackUI() {
  playlistItems.forEach((item, index) => {
    item.classList.toggle("active", index === currentTrackIndex);
  });

  const currentTrack = getCurrentTrack();
  trackTitle.textContent = currentTrack.dataset.title;
  if (trackArtist) {
    trackArtist.textContent = currentTrack.dataset.artist || "";
  }
  audioPlayer.src = currentTrack.dataset.src;
  if (progressFill) progressFill.style.width = "0%";
  if (currentTimeEl) currentTimeEl.textContent = "0:00";
  if (durationTimeEl) durationTimeEl.textContent = "0:00";
}

function setTrack(index, autoplay = isAudioPlaying) {
  currentTrackIndex = (index + playlistItems.length) % playlistItems.length;
  updateTrackUI();
  if (autoplay) {
    audioPlayer.play().catch(() => {});
  }
}

playlistItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    setTrack(index, true);
  });
});

function togglePlayPause() {
  if (!audioPlayer.src) {
    updateTrackUI();
  }

  if (isAudioPlaying) {
    audioPlayer.pause();
  } else {
    audioPlayer.play().catch(() => {});
  }
}

playPauseBtn.addEventListener("click", togglePlayPause);
prevTrackBtn.addEventListener("click", () => setTrack(currentTrackIndex - 1));
nextTrackBtn.addEventListener("click", () => setTrack(currentTrackIndex + 1));

musicToggle.addEventListener("click", togglePlayPause);

audioPlayer.addEventListener("play", () => {
  isAudioPlaying = true;
  playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  musicToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
});

audioPlayer.addEventListener("pause", () => {
  isAudioPlaying = false;
  playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  musicToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
});

audioPlayer.addEventListener("loadedmetadata", () => {
  if (durationTimeEl) {
    durationTimeEl.textContent = formatTime(audioPlayer.duration);
  }
});

audioPlayer.addEventListener("timeupdate", () => {
  if (!audioPlayer.duration) return;
  const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  if (progressFill) progressFill.style.width = `${pct}%`;
  if (progressBar) progressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
  if (currentTimeEl) currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  if (durationTimeEl) durationTimeEl.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener("ended", () => {
  setTrack(currentTrackIndex + 1, true);
});

if (progressBar) {
  progressBar.addEventListener("click", (event) => {
    if (!audioPlayer.duration) return;
    const rect = progressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    audioPlayer.currentTime = ratio * audioPlayer.duration;
  });
}

updateTrackUI();

/* ── Rising Bubble Particle Animation on Surprise Click ── */
const style = document.createElement("style");
style.textContent = `
  .mini-particle {
    position: absolute;
    width: var(--size, 12px);
    height: var(--size, 12px);
    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(124, 226, 244, 0.35));
    border: 1px solid rgba(255, 255, 255, 0.6);
    border-radius: 50%;
    opacity: 0.95;
    animation: bubbleFly 1.2s ease-out forwards;
  }

  @keyframes bubbleFly {
    0% {
      transform: translate(0, 0) scale(0.75);
      opacity: 0.95;
    }
    100% {
      transform: translate(var(--x), var(--y)) scale(1.25);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
