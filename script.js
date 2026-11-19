const birthdayDate = new Date("2026-12-12T00:00:00");

const countdownEls = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

function updateCountdown() {
  const now = new Date();
  const diff = birthdayDate - now;

  if (diff <= 0) {
    countdownEls.days.textContent = "00";
    countdownEls.hours.textContent = "00";
    countdownEls.minutes.textContent = "00";
    countdownEls.seconds.textContent = "00";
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

updateCountdown();
setInterval(updateCountdown, 1000);

function launchConfettiBurst() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 180,
      spread: 120,
      startVelocity: 40,
      scalar: 1.1,
      colors: ["#eaf9ff", "#f7d77e", "#ffb86f", "#8ad9ff", "#ffffff", "#7dd6ff"],
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 80,
        origin: { x: 0, y: 0.7 }
      });
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 80,
        origin: { x: 1, y: 0.7 }
      });
    }, 220);
  }

  const layer = document.getElementById("confetti-layer");
  for (let i = 0; i < 22; i += 1) {
    const particle = document.createElement("span");
    particle.className = "mini-particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 20 + 10}%`;
    particle.style.setProperty("--x", `${(Math.random() - 0.5) * 600}px`);
    particle.style.setProperty("--y", `${Math.random() * 260 + 180}px`);
    particle.style.setProperty("--rot", `${Math.random() * 360}deg`);
    particle.style.setProperty("--size", `${Math.random() * 10 + 8}px`);
    particle.style.setProperty("--color", ["#eaf9ff", "#f7d77e", "#ffb86f", "#8ad9ff"][Math.floor(Math.random() * 4)]);
    layer.appendChild(particle);

    setTimeout(() => particle.remove(), 1200);
  }
}

const surpriseButton = document.getElementById("surprise-button");
surpriseButton.addEventListener("click", () => {
  launchConfettiBurst();
  surpriseButton.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.07)" },
      { transform: "scale(1)" }
    ],
    { duration: 420, easing: "ease-out" }
  );
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((section) => revealObserver.observe(section));

const treasureForm = document.getElementById("treasure-form");
const pinInput = document.getElementById("pin-input");
const chest = document.getElementById("chest");
const treasureMessage = document.getElementById("treasure-message");

const correctPin = "123456";

treasureForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = pinInput.value.trim();

  if (value === correctPin) {
    chest.classList.add("lock-open");
    treasureMessage.textContent = "PIN benar! Peti berhasil terbuka. Selamat ulang tahun, semoga semua mimpi bahagiamu segera terwujud. Mengarahkan ke halaman kenangan...";
    treasureMessage.style.color = "#f7d77e";
    launchConfettiBurst();
    
    // Redirect ke halaman kenangan-12-bulan.html setelah 2 detik
    setTimeout(() => {
      window.location.href = "kenangan-12-bulan.html";
    }, 2000);
    
    // Redirect ke halaman kenangan-12-bulan.html setelah 2 detik
    setTimeout(() => {
      window.location.href = "kenangan-12-bulan.html";
    }, 2000);
  } else {
    treasureMessage.textContent = "PIN salah. Coba lagi ya!";
    treasureMessage.style.color = "#ffd1d1";
    pinInput.value = "";
    pinInput.focus();
  }
});

const audioPlayer = document.getElementById("audio-player");
const trackTitle = document.getElementById("track-title");
const playlistItems = [...document.querySelectorAll(".playlist-item")];
const playPauseBtn = document.getElementById("play-pause");
const prevTrackBtn = document.getElementById("prev-track");
const nextTrackBtn = document.getElementById("next-track");
const musicToggle = document.getElementById("music-toggle");
const volumeControl = document.getElementById("volume-control");

let currentTrackIndex = 0;
let isAudioPlaying = false;

audioPlayer.volume = Number(volumeControl.value) / 100;

volumeControl.addEventListener("input", () => {
  audioPlayer.volume = Number(volumeControl.value) / 100;
  musicToggle.innerHTML = audioPlayer.volume === 0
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
  audioPlayer.src = currentTrack.dataset.src;
}

function setTrack(index) {
  currentTrackIndex = (index + playlistItems.length) % playlistItems.length;
  updateTrackUI();
  if (isAudioPlaying) {
    audioPlayer.play();
  }
}

playlistItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    setTrack(index);
  });
});

function togglePlayPause() {
  if (!audioPlayer.src) {
    updateTrackUI();
  }

  if (isAudioPlaying) {
    audioPlayer.pause();
    playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    isAudioPlaying = false;
  } else {
    audioPlayer.play();
    playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    isAudioPlaying = true;
  }
}

playPauseBtn.addEventListener("click", togglePlayPause);
prevTrackBtn.addEventListener("click", () => setTrack(currentTrackIndex - 1));
nextTrackBtn.addEventListener("click", () => setTrack(currentTrackIndex + 1));

musicToggle.addEventListener("click", () => {
  if (!audioPlayer.src) {
    updateTrackUI();
  }

  if (isAudioPlaying) {
    audioPlayer.pause();
    isAudioPlaying = false;
    musicToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  } else {
    audioPlayer.play();
    isAudioPlaying = true;
    musicToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  }
});

audioPlayer.addEventListener("play", () => {
  isAudioPlaying = true;
  playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  musicToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
});

audioPlayer.addEventListener("pause", () => {
  isAudioPlaying = false;
  playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
});

audioPlayer.addEventListener("ended", () => {
  setTrack(currentTrackIndex + 1);
  audioPlayer.play();
});

updateTrackUI();

audioPlayer.play().catch(() => {});

window.addEventListener("click", () => {
  if (!audioPlayer.src) {
    updateTrackUI();
  }

  if (!isAudioPlaying) {
    audioPlayer.play().catch(() => {});
  }
}, { once: true });

const style = document.createElement("style");
style.textContent = `
  .mini-particle {
    position: absolute;
    width: var(--size, 12px);
    height: var(--size, 12px);
    left: var(--left, 50%);
    top: var(--top, 15%);
    background: var(--color, #ffffff);
    border-radius: 50%;
    opacity: 0.9;
    animation: bubbleFly 1.1s ease-out forwards;
  }

  @keyframes bubbleFly {
    0% {
      transform: translate(0, 0) scale(0.8) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translate(var(--x), var(--y)) scale(1.2) rotate(var(--rot));
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);