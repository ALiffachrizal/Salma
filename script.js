// ============================================================
// LOADER
// ============================================================
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
    spawnPetals();
  }, 1800);
});

// ============================================================
// STAR CANVAS
// ============================================================
const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

let stars = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createStar() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.2,
    alpha: Math.random(),
    speed: Math.random() * 0.3 + 0.05,
    dir: Math.random() > 0.5 ? 1 : -1,
  };
}
for (let i = 0; i < 160; i++) stars.push(createStar());

let shootingStars = [];
function createShootingStar() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height * 0.5,
    len: Math.random() * 120 + 60,
    speed: Math.random() * 8 + 5,
    alpha: 1,
    angle: Math.PI / 5,
  };
}
setInterval(() => {
  if (Math.random() < 0.4) shootingStars.push(createShootingStar());
}, 2000);

function drawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach((s) => {
    s.alpha += s.speed * s.dir * 0.02;
    if (s.alpha >= 1 || s.alpha <= 0) s.dir *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,245,248,${s.alpha})`;
    ctx.fill();
  });
  shootingStars = shootingStars.filter((ss) => ss.alpha > 0);
  shootingStars.forEach((ss) => {
    ctx.beginPath();
    const grad = ctx.createLinearGradient(
      ss.x,
      ss.y,
      ss.x - Math.cos(ss.angle) * ss.len,
      ss.y - Math.sin(ss.angle) * ss.len,
    );
    grad.addColorStop(0, `rgba(240,208,138,${ss.alpha})`);
    grad.addColorStop(1, "transparent");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.moveTo(ss.x, ss.y);
    ctx.lineTo(
      ss.x + Math.cos(ss.angle) * ss.len,
      ss.y + Math.sin(ss.angle) * ss.len,
    );
    ctx.stroke();
    ss.x += Math.cos(ss.angle) * ss.speed;
    ss.y += Math.sin(ss.angle) * ss.speed;
    ss.alpha -= 0.018;
  });
  requestAnimationFrame(drawCanvas);
}
drawCanvas();

// ============================================================
// FLOATING PETALS
// ============================================================
function spawnPetals() {
  const petals = ["🌸", "🌺", "🌹", "💮", "🌷"];
  function makePetal() {
    const el = document.createElement("div");
    el.style.cssText = `
      position:fixed;
      left:${Math.random() * 100}vw;
      top:-3rem;
      font-size:${Math.random() * 1.2 + 0.8}rem;
      pointer-events:none;
      z-index:10;
      animation:floatPetal ${Math.random() * 8 + 6}s linear forwards;
      --rot:${Math.random() * 720 - 360}deg;
      --dx:${Math.random() * 200 - 100}px;
      opacity:0.9;
    `;
    el.textContent = petals[Math.floor(Math.random() * petals.length)];
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
  setInterval(makePetal, 800);
}

// ============================================================
// BURST HEARTS
// ============================================================
function burstHearts(e) {
  const symbols = ["💕", "💖", "💗", "💓", "💝", "🌸", "✨", "💫"];
  const cx = e ? e.clientX : window.innerWidth / 2;
  const cy = e ? e.clientY : window.innerHeight / 2;
  for (let i = 0; i < 20; i++) {
    const el = document.createElement("div");
    el.className = "burst-particle";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    const angle = ((Math.PI * 2) / 20) * i;
    const dist = Math.random() * 180 + 80;
    el.style.left = cx + "px";
    el.style.top = cy + "px";
    el.style.setProperty("--tx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--ty", Math.sin(angle) * dist + "px");
    el.style.fontSize = Math.random() * 1.2 + 0.8 + "rem";
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

// ============================================================
// FLOWER EXPLOSION (untuk birthday modal)
// ============================================================
function flowerExplosion() {
  const flowers = ["🌸", "🌺", "🌹", "🌻", "🌼", "🌷", "✨"];
  const cdBox = document.getElementById("countdown");
  const rect = cdBox.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 50; i++) {
    const el = document.createElement("div");
    el.className = "flower-burst";
    el.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 400 + 100;
    el.style.left = cx + "px";
    el.style.top = cy + "px";
    el.style.fontSize = Math.random() * 2 + 1 + "rem";
    el.style.setProperty("--tx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--ty", Math.sin(angle) * dist + "px");
    el.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

function closeBirthdayModal() {
  document.getElementById("birthdayModal").classList.remove("open");
}

// ============================================================
// COUNTDOWN
// === UBAH TANGGAL ULANG TAHUN DI SINI ===
// Format: new Date(tahun, bulan-1, hari, jam, menit, detik)
// Bulan: Jan=0, Feb=1, Mar=2, Apr=3, Mei=4, Jun=5 ...
// ============================================================
let isBirthdayTriggered = false;

function updateCountdown() {
  const now = new Date();
  let birthday = new Date(now.getFullYear(), 4, 11, 20, 0, 0); // ← UBAH DI SINI

  if (now > birthday && now - birthday > 86400000) {
    birthday.setFullYear(birthday.getFullYear() + 1);
  }

  const diff = birthday - now;

  if (diff <= 0) {
    document.getElementById("cdDisplay").style.display = "none";
    document.getElementById("cdBirthday").style.display = "block";
    if (!isBirthdayTriggered) {
      isBirthdayTriggered = true;
      flowerExplosion();
      triggerSurprise();
      setTimeout(() => {
        document.getElementById("birthdayModal").classList.add("open");
      }, 1500);
    }
    return;
  }

  const d = Math.floor(diff / 864e5);
  const h = Math.floor((diff % 864e5) / 36e5);
  const m = Math.floor((diff % 36e5) / 6e4);
  const s = Math.floor((diff % 6e4) / 1e3);
  document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ============================================================
// GALLERY SLIDESHOW
// ============================================================
let currentSlide = 0;
const slides = document.querySelectorAll(".gallery-slide");
const navEl = document.getElementById("galleryNav");

slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.className = "gallery-dot" + (i === 0 ? " active" : "");
  dot.onclick = () => goToSlide(i);
  navEl.appendChild(dot);
});

function goToSlide(n) {
  slides[currentSlide].classList.remove("active");
  navEl.children[currentSlide].classList.remove("active");
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  navEl.children[currentSlide].classList.add("active");
}
function changeSlide(dir) {
  goToSlide(currentSlide + dir);
}
setInterval(() => changeSlide(1), 4000);

// ============================================================
// ENVELOPE / LETTER
// ============================================================
function openLetter() {
  document.getElementById("envelope").classList.add("open");
  setTimeout(() => {
    document.getElementById("letterModal").classList.add("open");
  }, 400);
}
function closeLetter(e) {
  if (!e || e.target === document.getElementById("letterModal")) {
    document.getElementById("letterModal").classList.remove("open");
    setTimeout(
      () => document.getElementById("envelope").classList.remove("open"),
      300,
    );
  }
}

// ============================================================
// TIMELINE
// ============================================================
const tlItems = document.querySelectorAll(".tl-item");
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.3 },
);
tlItems.forEach((el) => obs.observe(el));

// ============================================================
// SURPRISE CONFETTI
// ============================================================
function triggerSurprise() {
  const colors = [
    "#e8a0b0",
    "#d4a853",
    "#f0d08a",
    "#c0637a",
    "#fff5f8",
    "#8a3550",
  ];
  const container = document.getElementById("confetti-container");
  for (let i = 0; i < 120; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    piece.style.width = Math.random() * 8 + 5 + "px";
    piece.style.height = Math.random() * 8 + 5 + "px";
    piece.style.animationDuration = Math.random() * 2 + 1.5 + "s";
    piece.style.animationDelay = Math.random() * 1.5 + "s";
    piece.style.setProperty("--drift", Math.random() * 200 - 100 + "px");
    container.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
  burstHearts({
    clientX: window.innerWidth / 2,
    clientY: window.innerHeight / 2,
  });
}

// ============================================================
// MUSIC BUTTON
// ============================================================
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let playing = false;

musicBtn.addEventListener("click", () => {
  if (!bgMusic.src || bgMusic.src === window.location.href) {
    musicBtn.textContent = "🔇";
    alert('Tambahkan src lagu di tag <audio id="bgMusic"> 🎵');
    return;
  }
  if (playing) {
    bgMusic.pause();
    musicBtn.textContent = "🎵";
    musicBtn.classList.remove("playing");
    playing = false;
  } else {
    bgMusic
      .play()
      .then(() => {
        musicBtn.textContent = "🎶";
        musicBtn.classList.add("playing");
        playing = true;
      })
      .catch(() => {
        alert("Tidak bisa memutar audio. Pastikan URL sumber audio valid.");
      });
  }
});

// ============================================================
// CLICK ANYWHERE MINI HEARTS
// ============================================================
document.addEventListener("click", function (e) {
  if (["BUTTON", "A"].includes(e.target.tagName)) return;
  const symbols = ["💕", "✨", "🌸"];
  const el = document.createElement("div");
  el.style.cssText = `
    position:fixed; left:${e.clientX}px; top:${e.clientY}px;
    font-size:1.2rem; pointer-events:none; z-index:9999;
    animation:burstFly 1.2s ease-out forwards;
    --tx:${Math.random() * 80 - 40}px;
    --ty:${-Math.random() * 100 - 30}px;
  `;
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  document.body.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
});

// ============================================================
// AUTOPLAY SAAT LAYAR DISENTUH PERTAMA KALI
// ============================================================
let sudahDisentuh = false;

function tryAutoplay() {
  if (!sudahDisentuh && !playing) {
    bgMusic
      .play()
      .then(() => {
        musicBtn.textContent = "🎶";
        musicBtn.classList.add("playing");
        playing = true;
        sudahDisentuh = true;
      })
      .catch(() => {});
  }
}

document.body.addEventListener("click", tryAutoplay);
document.body.addEventListener("touchstart", tryAutoplay);

// ============================================================
// SCROLL PROGRESS BAR
// ============================================================
(function () {
  const bar = document.createElement("div");
  bar.id = "scrollProgress";
  document.body.prepend(bar);
  window.addEventListener(
    "scroll",
    () => {
      const pct =
        (window.scrollY /
          (document.documentElement.scrollHeight - window.innerHeight)) *
        100;
      bar.style.width = pct + "%";
    },
    { passive: true },
  );
})();

// ============================================================
// TYPEWRITER EFFECT pada nama hero
// === UBAH NAMA DI SINI JIKA NAMA BERUBAH ===
// ============================================================
(function () {
  const NAME = "Salma Muliati"; // ← ubah nama di sini
  const el = document.querySelector(".hero-name");
  if (!el) return;

  el.innerHTML = "";
  el.style.opacity = "1";
  el.style.animation = "none";

  const textSpan = document.createElement("span");
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  el.appendChild(textSpan);
  el.appendChild(cursor);

  let index = 0;
  setTimeout(() => {
    const interval = setInterval(() => {
      textSpan.textContent = NAME.slice(0, ++index);
      if (index >= NAME.length) {
        clearInterval(interval);
        setTimeout(() => (cursor.style.display = "none"), 3000);
      }
    }, 90);
  }, 1600);
})();

// ============================================================
// GLITTER / SPARKLE di sekitar nama hero
// ============================================================
(function () {
  const nameEl = document.querySelector(".hero-name");
  if (!nameEl) return;

  const wrap = document.createElement("div");
  wrap.className = "sparkle-wrap";
  nameEl.parentNode.insertBefore(wrap, nameEl);
  wrap.appendChild(nameEl);

  const SYMBOLS = ["✨", "⭐", "💫", "🌟", "✦", "✧"];
  const positions = [
    { top: "-20%", left: "5%" },
    { top: "-15%", left: "80%" },
    { top: "50%", left: "-8%" },
    { top: "50%", left: "105%" },
    { top: "100%", left: "15%" },
    { top: "100%", left: "75%" },
    { top: "-10%", left: "45%" },
    { top: "30%", left: "-5%" },
    { top: "80%", left: "95%" },
    { top: "20%", left: "90%" },
  ];

  positions.forEach((pos, i) => {
    const sp = document.createElement("span");
    sp.className = "sparkle";
    sp.textContent = SYMBOLS[i % SYMBOLS.length];
    sp.style.top = pos.top;
    sp.style.left = pos.left;
    sp.style.setProperty("--dur", Math.random() * 1.5 + 1.8 + "s");
    sp.style.setProperty("--delay", Math.random() * 2 + "s");
    wrap.appendChild(sp);
  });
})();

// ============================================================
// FLIP ANIMATION pada angka countdown
// ============================================================
(function () {
  document.querySelectorAll(".cd-box").forEach((box) => {
    const numEl = box.querySelector(".cd-num");
    if (!numEl) return;
    const flipCard = document.createElement("div");
    flipCard.className = "flip-card";
    numEl.parentNode.insertBefore(flipCard, numEl);
    flipCard.appendChild(numEl);
  });

  const ids = ["cd-days", "cd-hours", "cd-mins", "cd-secs"];
  const prev = {};
  ids.forEach((id) => (prev[id] = null));

  setInterval(() => {
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const val = el.textContent;
      if (val !== prev[id]) {
        prev[id] = val;
        const card = el.closest(".flip-card");
        if (!card) return;
        card.classList.remove("flipping");
        void card.offsetWidth;
        card.classList.add("flipping");
        setTimeout(() => card.classList.remove("flipping"), 380);
      }
    });
  }, 200);
})();

// ============================================================
// EASTER EGG — klik nama 5x untuk pesan rahasia
// === UBAH PESAN RAHASIA DI BAGIAN eggBody BAWAH INI ===
// ============================================================
(function () {
  const modal = document.createElement("div");
  modal.id = "easterEggModal";
  modal.innerHTML = `
    <div class="egg-content">
      <span class="egg-emoji">🔐</span>
      <div class="egg-title">Pesan Rahasia untuk Bebe</div>
      <div class="egg-body">
        SALDUT💕
      </div>
      <button class="egg-close" onclick="closeEasterEgg()">Tutup 💕</button>
    </div>
  `;
  document.body.appendChild(modal);

  const hint = document.createElement("p");
  hint.className = "egg-hint";
  hint.textContent = "✦ ada rahasia kecil di sini ✦";
  const heroName = document.querySelector(".hero-name");
  if (heroName && heroName.parentNode) {
    heroName.parentNode.insertBefore(hint, heroName.nextSibling);
  }

  let clickCount = 0;
  let resetTimer = null;

  document.addEventListener("click", (e) => {
    const wrapEl = document.querySelector(".sparkle-wrap");
    if (!wrapEl || !wrapEl.contains(e.target)) return;

    clickCount++;
    const nameEl = document.querySelector(".hero-name");

    if (clickCount >= 2 && clickCount < 5) {
      nameEl && nameEl.classList.add("egg-charging");
      burstHearts(e);
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      clickCount = 0;
      nameEl && nameEl.classList.remove("egg-charging");
    }, 3000);

    if (clickCount >= 5) {
      clickCount = 0;
      clearTimeout(resetTimer);
      nameEl && nameEl.classList.remove("egg-charging");
      document.getElementById("easterEggModal").classList.add("open");
      triggerSurprise();
    }
  });

  document.addEventListener("click", (e) => {
    const m = document.getElementById("easterEggModal");
    if (m && e.target === m) m.classList.remove("open");
  });
})();

function closeEasterEgg() {
  document.getElementById("easterEggModal").classList.remove("open");
} // ============================================================
// FLIP BOOK — tambahkan di bagian paling bawah script.js
// ============================================================

(function () {
  const pages = Array.from(document.querySelectorAll(".fb-page"));
  const btnPrev = document.querySelector(".fb-prev");
  const btnNext = document.querySelector(".fb-next");

  if (!pages.length) return;

  let flipped = 0;
  let animating = false;

  // ---- Buat dot indicator ----
  const dotsWrap = document.getElementById("fb-dots");
  if (dotsWrap) {
    pages.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.className = "fb-dot" + (i === 0 ? " fb-dot-active" : "");
      dot.onclick = () => {
        if (i > flipped) {
          const steps = i - flipped;
          for (let s = 0; s < steps; s++) setTimeout(() => flipNext(), s * 50);
        } else if (i < flipped) {
          const steps = flipped - i;
          for (let s = 0; s < steps; s++) setTimeout(() => flipPrev(), s * 50);
        }
      };
      dotsWrap.appendChild(dot);
    });
  }

  function refreshDots() {
    if (!dotsWrap) return;
    Array.from(dotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle("fb-dot-active", i === flipped);
    });
  }

  function refreshStack() {
    pages.forEach((p, i) => {
      p.style.zIndex = p.classList.contains("flipped")
        ? i
        : pages.length + (pages.length - i);
    });
  }

  function refreshVisibility() {
    pages.forEach((p, i) => {
      p.classList.remove("fb-visible");
      if (i === flipped || i === flipped - 1) p.classList.add("fb-visible");
    });
  }

  function updateUI() {
    refreshDots();
    if (btnPrev) btnPrev.disabled = flipped === 0;
    if (btnNext) btnNext.disabled = flipped >= pages.length;
  }

  function flipNext() {
    if (flipped >= pages.length || animating) return;
    animating = true;
    const page = pages[flipped];
    page.classList.add("fb-visible");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        page.classList.add("flipped");
        flipped++;
        refreshStack();
        refreshVisibility();
        updateUI();
        setTimeout(() => {
          animating = false;
        }, 780);
      }),
    );
  }

  function flipPrev() {
    if (flipped <= 0 || animating) return;
    animating = true;
    flipped--;
    const page = pages[flipped];
    page.classList.add("fb-visible");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        page.classList.remove("flipped");
        refreshStack();
        refreshVisibility();
        updateUI();
        setTimeout(() => {
          animating = false;
        }, 780);
      }),
    );
  }

  pages.forEach((page) => {
    page.addEventListener("click", () => {
      const idx = pages.indexOf(page);
      if (!page.classList.contains("flipped") && idx === flipped) flipNext();
      else if (page.classList.contains("flipped") && idx === flipped - 1)
        flipPrev();
    });
  });

  window.flipNext = flipNext;
  window.flipPrev = flipPrev;

  // Swipe mobile
  let touchStartX = 0;
  const book = document.getElementById("flipbook");
  if (book) {
    book.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true },
    );
    book.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) dx < 0 ? flipNext() : flipPrev();
      },
      { passive: true },
    );
  }

  refreshStack();
  refreshVisibility();
  updateUI();
})();
