
/* ==========================================
   GOLDEN MIDNIGHT
   PERSONAL CUSTOMIZATION
========================================== */

const CONFIG = {

  // PASSWORD
  password: "17/6/2006",

  // MUSIC
  // ضع ملف الموسيقى داخل فولدر المشروع
  music: "assets/music.mp3",

  // MESSAGE
  // اكتب رسالتك هنا بأي طول
  message: `حبيبي، مش عارفة إزاي اتجمعنا ولا إزاي دخلت حياتي، بس بجد أنا مبسوطة أوي إن الصدفة جمعتنا. يمكن بقالنا أسبوع واحد بس، بس حاسة إن وجودك بقى حاجة حلوة في يومي، وبقيت أفرح بكلامك واهتمامك وأحب أعرف تفاصيل يومك، حتى أبسط الحاجات فيه.

مش عارفة الأيام الجاية مخبيالنا إيه، بس كل اللي أتمناه إننا نفضل مبسوطين مع بعض، ونفضل نعرف عن بعض أكتر، وتكون أيامنا كلها حلوة. أنا حقيقي بتمنالك كل الخير يا حبيبي، ونفسي أشوفك محقق كل أحلامك، وواخد كل حاجة نفسك فيها، وأشوفك ناجح ومبسوط وفخور بنفسك. ونفسي أكون موجودة في كل لحظة حلوة في حياتك، أفرح لفرحتك من قلبي، وأشوف ضحكتك كل ما تحقق حاجة كنت بتحلم بيها.

وعايزاك تعرف إنك تستاهل كل حاجة حلوة في الدنيا، وإن مهما كانت أحلامك كبيرة أتمنى أشوفها كلها حقيقة قدام عيني. ويا رب السنة الجديدة تكون سنة جبر وفرحة ونجاح ليك، وتحقق فيها حاجات كتير تفرح قلبك.

يمكن أسبوع واحد كان كفاية يخليني أحب وجودك وأتعلق بتفاصيلك، فمابالك بسنة كاملة؟ ❤️

دي هدية بسيطة مني ليك، بس حبيت يكون معاها كلام يفضل يفكرك إن في حد بيتمنالك الخير وبيفرح لفرحتك.
كل سنة وإنت طيب يا حبيبي، وكل سنة وإنت بخير ومبسوط، ويا رب أفضل أشوفك بتنجح وبتحقق كل اللي نفسك فيه، وتكون دي أول سنة من سنين كتير حلوة لينا سوا.
بحب وجودك، وبحب إن الصدفة الحلوة دي جمعتني بيك، وإن شاء الله اللي جاي يكون أحلى معاك 🫂🥹❤`,

  // الاسم اللي في الإمضا
  signature: "زينب",

  // PHOTOS
  // تقدر تزود أو تقلل عدد الصور براحتك
  // حط صورك داخل فولدر assets

  photos: [
    {
      src: "assets/photo1.jpg",
      date: "",
      alt: "Our first memory"
    }
  ],

  // COUNTDOWN
  newYearDate: "2027-01-01T00:00:00",

  // SNOW
  snowCount: 170,

  // الكلمة اللي بتظهر بالنقط بعد العد (كل سطر لوحده)
  dotsText: ["Happy", "New Year", "Mustafa"]

};


/* ==========================================
   ELEMENTS
========================================== */

const lockScreen = document.getElementById("lockScreen");
const mainContent = document.getElementById("mainContent");

const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
const unlockButton = document.getElementById("unlockButton");
const togglePassword = document.getElementById("togglePassword");

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

const messageText = document.getElementById("messageText");
const gallery = document.getElementById("gallery");


/* ==========================================
   PASSWORD SYSTEM
========================================== */

let opened = false;

function unlockWebsite() {

  if (opened) return;

  const enteredPassword = passwordInput.value.trim();

  if (enteredPassword === CONFIG.password) {

    opened = true;
    passwordError.textContent = "";
    passwordInput.blur();
    startMusic(); // لازم مع الضغطة عشان الآيفون
    runShow();

  } else {

    passwordError.textContent = "Incorrect password. Try again.";

    passwordInput.classList.remove("shake");

    void passwordInput.offsetWidth;

    passwordInput.classList.add("shake");

    passwordInput.value = "";

    passwordInput.focus();

  }

}

unlockButton.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keydown", (event) => {

  if (event.key === "Enter") {
    unlockWebsite();
  }

});

togglePassword.addEventListener("click", () => {

  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";

});


/* ==========================================
   MUSIC PLAYER
========================================== */

music.src = CONFIG.music;

let musicPlaying = false;

async function startMusic() {

  try {

    await music.play();

    musicPlaying = true;

    updateMusicButton();

  } catch (error) {

    musicPlaying = false;

    updateMusicButton();

  }

}

function updateMusicButton() {

  musicButton.classList.toggle("playing", musicPlaying);

  musicLabel.textContent = musicPlaying
    ? "MUSIC ON"
    : "PLAY MUSIC";

}

musicButton.addEventListener("click", async () => {

  if (musicPlaying) {

    music.pause();

    musicPlaying = false;

  } else {

    try {

      await music.play();

      musicPlaying = true;

    } catch (error) {

      musicPlaying = false;

    }

  }

  updateMusicButton();

});

music.addEventListener("ended", () => {

  musicPlaying = false;

  updateMusicButton();

});


/* ==========================================
   MESSAGE
========================================== */

function renderMessage() {
  const letters = Array.from(CONFIG.message);
  messageText.innerHTML = `<span></span><span style="visibility:hidden"></span>
    <div class="sign"><b></b><svg viewBox="0 0 300 70" preserveAspectRatio="none">
    <path pathLength="1" d="M292 22C230 24 130 46 52 62C4 70-4 50 34 32C62 19 100 12 120 16"/></svg></div>`;
  const [typed, rest, sign] = messageText.children;
  rest.textContent = CONFIG.message;
  sign.firstChild.textContent = CONFIG.signature;
  new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    let i = 0;
    const timer = setInterval(() => {
      typed.textContent = letters.slice(0, ++i).join("");
      rest.textContent = letters.slice(i).join("");
      if (i >= letters.length) { clearInterval(timer); sign.classList.add("done"); }
    }, 45);
  }).observe(messageText);
}

renderMessage();


/* ==========================================
   PHOTO GALLERY
========================================== */

function renderGallery() {
  const page = (photo) => {
    const el = document.createElement("div");
    el.className = "page";
    if (!photo) return el;
    const img = new Image();
    img.src = photo.src; img.alt = photo.alt || "";
    img.onerror = () => img.style.visibility = "hidden";
    const date = document.createElement("time");
    date.textContent = photo.date || "";
    el.append(img, date);
    return el;
  };
  const cover = document.createElement("div");
  cover.className = "page leather";
  cover.innerHTML = "<i>♡</i>";
  const faces = [cover, ...CONFIG.photos.map(page)];
  if (faces.length % 2) faces.push(page());
  const leaves = [];
  for (let i = 0; i < faces.length; i += 2) {
    const leaf = document.createElement("div");
    leaf.className = "leaf";
    faces[i + 1].classList.add("back");
    leaf.append(faces[i], faces[i + 1]);
    leaves.push(leaf);
  }
  const base = document.createElement("div");
  base.className = "base leather";
  gallery.replaceChildren(base, ...leaves);
  let turned = 0;
  const layout = () => leaves.forEach((leaf, i) => {
    leaf.classList.toggle("turned", i < turned);
    leaf.style.zIndex = i < turned ? i + 1 : leaves.length - i;
  });
  layout();
  gallery.addEventListener("click", (event) => {
    const middle = gallery.getBoundingClientRect();
    const forward = !turned || event.clientX > middle.left + middle.width / 2;
    turned = forward ? (turned === leaves.length ? 0 : turned + 1) : turned - 1;
    gallery.classList.toggle("open", turned > 0);
    layout();
  });
}

renderGallery();


/* ==========================================
   NEW YEAR COUNTDOWN
========================================== */

const targetDate = new Date(CONFIG.newYearDate).getTime();

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function formatTime(value) {

  return String(value).padStart(2, "0");

}

function updateCountdown() {

  const now = Date.now();

  const difference = targetDate - now;

  if (difference <= 0) {

    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";

    return;

  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  daysElement.textContent = formatTime(days);

  hoursElement.textContent = formatTime(hours);

  minutesElement.textContent = formatTime(minutes);

  secondsElement.textContent = formatTime(seconds);

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* ==========================================
   SNOW PARTICLES
========================================== */

const snowLayer = document.getElementById("snowLayer");
const sx = snowLayer.getContext("2d");
const flake = document.createElement("canvas");
flake.width = flake.height = 32;
{
  const f = flake.getContext("2d"), g = f.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, "#fff"); g.addColorStop(.35, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  f.fillStyle = g; f.fillRect(0, 0, 32, 32);
}
const newFlake = (y) => {
  const depth = Math.random() ** 2;
  return { x: Math.random(), y: y === undefined ? Math.random() : y, r: 1.2 + depth * 5, v: .35 + depth * 1.5, p: Math.random() * 7, a: .45 + Math.random() * .5 };
};
const flakes = Array.from({ length: CONFIG.snowCount }, () => newFlake());
const pile = new Array(90).fill(3);
const addSnow = (i, amount) => {
  for (let k = -3; k <= 3; k++) {
    const n = i + k;
    if (n < 0 || n >= pile.length) continue;
    const edge = Math.min(1, Math.min(n, pile.length - 1 - n) / 9 + .15);
    pile[n] = Math.min(19 * edge, pile[n] + amount * (1 - Math.abs(k) / 4));
  }
};
let chunks = [], lastX = null, lastTime = 0;
function sizeSnow() {
  const d = Math.min(devicePixelRatio || 1, 2);
  const w = Math.round(snowLayer.clientWidth * d), h = Math.round(snowLayer.clientHeight * d);
  if (w && (snowLayer.width !== w || snowLayer.height !== h)) { snowLayer.width = w; snowLayer.height = h; }
  sx.setTransform(1, 0, 0, 1, 0, 0);
  sx.clearRect(0, 0, snowLayer.width, snowLayer.height);
  sx.setTransform(d, 0, 0, d, 0, 0);
}
// مسح التلج من على الحقل: الحتة اللي صباعك عليها بس
const wipeMask = document.getElementById("wipe");
let holes = [];
function wipe(e) {
  if (opened) return;
  const box = passwordInput.parentElement.getBoundingClientRect();
  const dir = lastX === null ? 1 : Math.sign(e.clientX - lastX) || 1;
  lastX = e.clientX;
  if (e.clientY < box.top - 32 || e.clientY > box.top + 16 || e.clientX < box.left - 8 || e.clientX > box.right + 8) return;
  const cap = document.querySelector(".cap").getBoundingClientRect();
  const x = (e.clientX - cap.left) / cap.width * 300, unit = 300 / cap.width;
  if (holes.some((hx) => Math.abs(hx - x) < 8 * unit)) return;
  holes.push(x);
  const hole = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  Object.entries({ cx: x, cy: 14, rx: 14 * unit, ry: 30, fill: "#000" }).forEach(([k, v]) => hole.setAttribute(k, v));
  wipeMask.append(hole);
  // التلج بيرجع تاني بعد شوية
  setTimeout(() => { hole.remove(); holes.splice(holes.indexOf(x), 1); }, 7000);
  for (let i = 0; i < 10; i++) chunks.push({ x: e.clientX + Math.random() * 24 - 12, y: box.top - Math.random() * 12, vx: dir * (1 + Math.random() * 4), vy: -1 - Math.random() * 3.5, r: 2 + Math.random() * 3.5, life: 1 });
}
addEventListener("pointerdown", wipe);
addEventListener("pointermove", wipe);
addEventListener("pointerup", () => lastX = null);

function snow(time) {
  requestAnimationFrame(snow);
  const dt = Math.max(0, Math.min(3, (time - lastTime) / 16.7)); lastTime = time;
  sizeSnow();
  const W = snowLayer.clientWidth, H = snowLayer.clientHeight;
  for (const f of flakes) {
    f.y += f.v * dt / H;
    if (f.y > 1.02) Object.assign(f, newFlake(-.02));
    const px = f.x * W + Math.sin(time / 1100 + f.p) * 18, py = f.y * H;
    sx.globalAlpha = f.a;
    sx.drawImage(flake, px - f.r, py - f.r, f.r * 2, f.r * 2);
  }
  chunks = chunks.filter((p) => {
    p.vy += .25 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.y > H - 10) { p.y = H - 10; p.vy = 0; p.vx *= .85; p.life -= .012 * dt; }
    sx.globalAlpha = Math.max(0, p.life);
    sx.drawImage(flake, p.x - p.r * 1.5, p.y - p.r * 1.5, p.r * 3, p.r * 3);
    return p.life > 0;
  });
  sx.globalAlpha = 1;
}
requestAnimationFrame(snow);


/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(
  ".section-heading, .letter-image, .letter-content, .gallery-item, .final-content"
);

const revealObserver = new IntersectionObserver(

  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("revealed");

        revealObserver.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.12
  }

);

revealElements.forEach((element) => {

  element.classList.add("reveal");

  revealObserver.observe(element);

});


/* ==========================================
   SMOOTH NAVIGATION
========================================== */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

  link.addEventListener("click", (event) => {

    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});


/* ==========================================
   FINISH
========================================== */

console.log(
  "%c GOLDEN MIDNIGHT ✦ ",
  "background:#21170e;color:#e7bd76;padding:12px;font-size:15px;"
);



/* ========== المنظر المرسوم ========== */
const scene = document.getElementById("scene");
function drawScene() {
  const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
  scene.width = w * d; scene.height = h * d;
  const x = scene.getContext("2d"); x.scale(d, d);
  let seed = 7;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const grad = (y1, y2, ...colors) => {
    const g = x.createLinearGradient(0, y1, 0, y2);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
  };
  const dot = (px, py, r, color, glow = 0) => {
    x.shadowBlur = glow; x.shadowColor = color; x.fillStyle = color;
    x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); x.shadowBlur = 0;
  };
  x.fillStyle = grad(0, h, "#07060a", "#1b1420", "#4a2f2a"); x.fillRect(0, 0, w, h);
  for (let i = 0; i < 180; i++) dot(rand() * w, rand() * h * .6, rand() * 1.2, "rgba(255,240,210," + (.3 + rand() * .7) + ")");
  dot(w * .82, h * .11, 30, "#f8e6bd", 60);
  const ridge = (base, amp, top, bottom) => {
    x.beginPath(); x.moveTo(0, h);
    for (let px = 0; px <= w + 40; px += 40)
      x.lineTo(px, h * base - Math.abs(Math.sin(px / 140 + base * 9)) * amp - rand() * 22);
    x.lineTo(w, h); x.fillStyle = grad(h * base - amp, h, top, bottom); x.fill();
  };
  ridge(.66, 130, "#b9aeb8", "#2c2430");
  ridge(.74, 80, "#d8cdd0", "#453844");
  const pine = (px, py, s) => {
    for (let i = 0; i < 5; i++) {
      const y = py - s + i * s * .18, half = s * (.1 + i * .065);
      const tier = (color, k) => {
        x.fillStyle = color; x.beginPath(); x.moveTo(px, y - s * .06);
        x.quadraticCurveTo(px + half * .4, y + s * .16 * k, px + half, y + s * .24 * k);
        x.quadraticCurveTo(px, y + s * .17 * k, px - half, y + s * .24 * k);
        x.quadraticCurveTo(px - half * .4, y + s * .16 * k, px, y - s * .06); x.fill();
      };
      tier("#e9e4e8", 1); tier("#14211d", .82);
      for (let n = 0; n < 2; n++) dot(px + (rand() - .5) * half * 1.4, y + s * (.09 + rand() * .06), 1.4, "#ffd68a", 9);
    }
  };
  for (let i = 0; i < w / 45; i++) pine(rand() * w, h * .84 + rand() * 25, 55 + rand() * 50);
  ridge(.92, 35, "#f6f1f2", "#9d93a8");
  [[.04, 190], [.17, 130], [.86, 150], [.98, 210]].forEach(([p, s]) => pine(w * p, h * .97, s));
}
let sceneWidth = 0;
addEventListener("resize", () => { if (innerWidth !== sceneWidth) { sceneWidth = innerWidth; drawScene(); } });
sceneWidth = innerWidth; drawScene();

/* ========== العد التنازلي ========== */
function textDots(lines, w, h, size, gap) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const x = c.getContext("2d");
  x.font = `700 ${size}px Montserrat, sans-serif`;
  const widest = Math.max(...lines.map((t) => x.measureText(t).width));
  size = Math.min(size, size * w * .9 / widest);
  x.font = `700 ${size}px Montserrat, sans-serif`;
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff";
  lines.forEach((t, i) => x.fillText(t, w / 2, h * .45 + (i - (lines.length - 1) / 2) * size * 1.25));
  const data = x.getImageData(0, 0, w, h).data, dots = [];
  for (let py = 0; py < h; py += gap)
    for (let px = 0; px < w; px += gap)
      if (data[(py * w + px) * 4 + 3] > 128) dots.push({ x: px, y: py });
  return dots;
}

function runShow() {
  const show = document.getElementById("show");
  const canvas = document.getElementById("fireworks");
  const x = canvas.getContext("2d");
  show.classList.remove("hidden");
  snowLayer.style.display = "none";
  const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = w * d; canvas.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
  const colors = ["#ffffff", "#fffdf0", "#fff6c4", "#ffec99"];
  const digits = [5, 4, 3, 2, 1].map((n) => textDots([String(n)], w, h, Math.min(w * .9, h * .5), w < 600 ? 9 : 12));
  const words = textDots(CONFIG.dotsText, w, h, Math.min(w * .22, 130), w < 600 ? 4 : 6)
    .map((t) => ({ ...t, p: Math.random() * 7 }));
  digits.forEach((list) => list.forEach((p) => {
    p.x += (Math.random() - .5) * 26; p.y += (Math.random() - .5) * 26;
    p.color = colors[Math.random() * colors.length | 0];
    p.speed = 250 + Math.random() * 550; p.bend = (Math.random() - .5) * 160;
  }));
  const each = 1700, rise = 650, wordsAt = each * 5;
  let start, done = false;
  const dot = (px, py, r, color, alpha) => {
    x.globalAlpha = alpha; x.fillStyle = color;
    x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  };
  requestAnimationFrame(function frame(now) {
    start ??= now;
    const t = now - start;
    x.globalAlpha = 1;
    x.fillStyle = t < wordsAt ? "rgba(3,2,5,.3)" : "#000";
    x.fillRect(0, 0, w, h);
    if (t < wordsAt) {
      const n = Math.floor(t / each), l = t - n * each, color = colors[n], cy = h * .45;
      if (l < rise) {
        const k = 1 - (1 - l / rise) ** 2, y = h - (h - cy) * k;
        dot(w / 2, y, 3.5, "#fff3d0", 1);
        for (let i = 1; i < 14; i++) dot(w / 2 + (Math.random() - .5) * 6, y + i * 7, 2, "#ffb347", 1 - i / 14);
      } else {
        const fall = Math.max(0, l - 1350) / 350;
        for (const p of digits[n]) {
          const q = Math.min(1, (l - rise) / p.speed), k = 1 - (1 - q) ** 3, wild = Math.sin(q * Math.PI) * p.bend;
          const px = w / 2 + (p.x - w / 2) * k + wild + fall * p.bend * .5, py = cy + (p.y - cy) * k - wild * .6 + fall * fall * 70;
          const a = Math.max(0, 1 - fall) * (.5 + Math.random() * .5);
          dot(px, py, 5, p.color, a * .25); dot(px, py, 1.4 + Math.random() * 1.6, p.color, a);
        }
      }
    } else {
      for (let i = 0; i < 110; i++) {
        const depth = (i % 5 + 1) / 5;
        dot((i * 97.3 + Math.sin(t / 900 + i) * 20) % w, (i * 53.7 + t * .06 * depth) % h, depth * 2.4, "#fff", depth * .45);
      }
      const lt = t - wordsAt, clamp = (v) => Math.max(0, Math.min(1, v));
      const zoom = 1.12 - .12 * (1 - (1 - clamp(lt / 9000)) ** 2);
      for (const p of words) {
        const wait = p.x / w * 1800;
        const inn = 1 - (1 - clamp((lt - 300 - wait) / 2000)) ** 3;
        const out = clamp((lt - 8000 - wait * .7) / 1900) ** 2;
        const a = inn * (1 - out) * (.4 + .6 * Math.abs(Math.sin(t / 420 - p.x / 45 + Math.sin(p.p))));
        const px = w / 2 + (p.x - w / 2) * zoom + out * Math.cos(p.p) * 40;
        const py = h * .45 + (p.y - h * .45) * zoom + (1 - inn) * Math.sin(p.p * 3) * 50 - out * 35;
        dot(px, py, w < 600 ? 1.7 : 2.3, "#fff", a);
      }
    }
    if (t > wordsAt + 11200 && !done) {
      done = true;
      lockScreen.classList.add("hidden");
      mainContent.classList.remove("hidden");
      snowLayer.style.display = "";
      window.scrollTo(0, 0);
      show.classList.add("fade");
      setTimeout(() => show.classList.add("hidden"), 1200);
    }
    if (t < wordsAt + 12400) requestAnimationFrame(frame);
  });
}

/* ========== نقط الباسوورد ========== */
const dots = document.getElementById("dots");
function drawDots() {
  const hidden = passwordInput.type === "password";
  passwordInput.classList.toggle("masked", hidden);
  const count = hidden ? passwordInput.value.length : 0;
  while (dots.children.length > count) dots.lastChild.remove();
  while (dots.children.length < count) dots.append(document.createElement("i"));
}
passwordInput.addEventListener("input", drawDots);
togglePassword.addEventListener("click", drawDots);
unlockButton.addEventListener("click", drawDots);
drawDots();

/* ========== فوانيس الأمنيات ========== */
document.getElementById("wish").addEventListener("click", () => {
  const lantern = document.createElement("span");
  lantern.className = "lantern";
  lantern.style.left = 8 + Math.random() * 80 + "%";
  lantern.style.setProperty("--sway", Math.random() * 120 - 60 + "px");
  document.querySelector(".final-section").append(lantern);
  setTimeout(() => lantern.remove(), 9000);
});
