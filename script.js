/* =====================================================================
   ♡  EASY PERSONALIZATION  ♡
   ---------------------------------------------------------------------
   Change anything inside CONFIG below — names, letters, wishes, photos,
   music. You do NOT need to touch anything else in this file.

   Tips for letters:
   - Write normally between the ` ` backticks.
   - Leave an empty line to start a new paragraph.
   - The LAST paragraph is styled as the signature.
   ===================================================================== */

const CONFIG = {
  // ---- Names ----
  name: "Naseha Tazalli",          // her full name (shown in big titles)
  shortName: "Naseha",             // used in "Hey, Naseha!" etc.
  fromName: "Afnan Himel",         // who made this website
  fromShort: "Afnan",

  // ---- Page title (browser tab) ----
  siteTitle: "For Naseha, With Love ♡",
  birthdayTitle: "Happy Birthday, Naseha!",

  // ---- "Dear Naseha" letter (section: A Little Message) ----
  personalLetter: `
Hey, Naseha!

Today is your day, and I hope it brings you as much happiness as you bring into the world.

I wanted to make something a little different for you. Something you can open, explore, and smile at.

Every little detail here was put together to make you feel special, because you deserve to be celebrated in the sweetest way.

I hope your birthday is filled with laughter, beautiful surprises, endless happiness, and all the things your heart wishes for.

Keep smiling, keep shining, and never forget how wonderful you are.

Happy Birthday, Naseha!

With lots of love,
Afnan Himel ♡
`,

  // ---- Secret letter (inside the purple envelope) ----
  secretLetter: `
Naseha,

If I could give you one thing today, it would be the ability to see yourself through the eyes of the people who care about you.

You would see how beautiful your smile is, how special your presence is, and how much happiness you bring.

I hope you never stop believing in yourself.

You deserve all the beautiful things life has to offer.

Happy Birthday, Naseha.

Forever wishing you happiness,
Afnan Himel ♡
`,

  // ---- Gift box message ----
  giftMessage: `
Surprise, Naseha!

If happiness had a birthday present, I would wish you a lifetime supply of it.

May every new chapter of your life be even more beautiful than the last.

You deserve the world. ♡

Love,
Afnan
`,

  // ---- Cake message (after the candles go out) ----
  cakeMessage: "May every beautiful wish in your heart find its way to you. ♡",

  // ---- 10 reasons (flip cards) ----
  reasons: [
    "Your beautiful smile.",
    "Your lovely personality.",
    "Your kind and beautiful heart.",
    "The way you make ordinary moments special.",
    "Your unique way of making people smile.",
    "Your strength, even on difficult days.",
    "Your little adorable habits.",
    "The happiness you bring.",
    "The dreams and beautiful future ahead of you.",
    "Simply because you're YOU, Naseha."
  ],

  // ---- Garden flowers: one wish per flower ----
  birthdayWishes: [
    "May your days always be filled with happiness.",
    "May your dreams grow bigger every year.",
    "May you always find reasons to smile.",
    "May life surprise you with beautiful opportunities.",
    "May you always feel loved and appreciated.",
    "May your future be brighter than your wildest dreams."
  ],

  // ---- Photos & videos for the Memory Garden ----
  // Put files in assets/images/ (photos) or assets/videos/ (videos).
  // To ADD one: copy a line and change the file name + caption.
  // To REMOVE one: delete its line.
  // For a video use: { type: "video", src: "...mp4", poster: "...jpg", caption: "..." }
  photos: [
    { src: "assets/images/photo1.jpg", caption: "A little moment to remember ♡" },
    { src: "assets/images/photo2.jpg", caption: "One of my favorite memories." },
    { src: "assets/images/photo3.jpg", caption: "Little moments, endless smiles." },
    { src: "assets/images/photo4.jpg", caption: "Memories worth keeping forever." },
    { src: "assets/images/photo5.jpg", caption: "A beautiful day." },
    { src: "assets/images/photo6.jpg", caption: "Little moments, endless smiles." },
    { src: "assets/images/photo7.jpg", caption: "A little moment to remember ♡" },
    { src: "assets/images/photo8.jpg", caption: "Memories worth keeping forever." },
    { type: "video", src: "assets/videos/video1.mp4", poster: "assets/images/video1-poster.jpg", caption: "One of my favorite memories." }
  ],

  // ---- Music ----
  musicFile: "assets/music/birthday-music.mp3", // set to "" to remove the player
  musicLabel: "our song",
  startMusicOnOpen: true // music starts when she taps "Open Your Surprise"
};

/* =====================================================================
   You don't need to edit anything below this line ♡
   ===================================================================== */

(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const PASTELS = ["#F4B6CE", "#C9B5E8", "#DDEFFC", "#DDEBD9", "#F8DCE8", "#E8DDF8", "#FFE3A6", "#ffffff"];

  /* ---------------- Text binding ---------------- */
  document.title = CONFIG.siteTitle || document.title;
  $$("[data-text]").forEach((el) => {
    const v = CONFIG[el.dataset.text];
    if (v) el.textContent = v;
  });
  const musicLabel = $(".music-label");
  if (musicLabel && CONFIG.musicLabel) musicLabel.textContent = CONFIG.musicLabel;

  function renderLetter(el, text) {
    el.textContent = "";
    const paras = String(text || "").trim().split(/\n\s*\n/);
    paras.forEach((para, i) => {
      const p = document.createElement("p");
      para.split("\n").forEach((line, j) => {
        if (j) p.appendChild(document.createElement("br"));
        p.appendChild(document.createTextNode(line.trim()));
      });
      if (i === paras.length - 1 && paras.length > 1) p.className = "sign";
      p.style.animationDelay = (0.5 + i * 0.18) + "s";
      el.appendChild(p);
    });
  }
  renderLetter($("#personalLetter"), CONFIG.personalLetter);
  renderLetter($("#secretLetter"), CONFIG.secretLetter);
  renderLetter($("#giftText"), CONFIG.giftMessage);

  /* ---------------- Effects canvas (confetti, hearts, sparkles) ---------------- */
  const FX = (() => {
    const canvas = $("#fx");
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, parts = [], running = false;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function push(p) {
      parts.push(p);
      if (!running) { running = true; requestAnimationFrame(tick); }
    }
    const cap = (n) => (reduceMotion ? Math.min(n, 14) : n);

    function confetti(n = 140, x = W / 2, y = H * 0.4) {
      for (let i = 0; i < cap(n); i++) {
        push({
          kind: Math.random() < 0.5 ? "rect" : "dot",
          x, y, vx: rand(-9, 9), vy: rand(-14, -4), g: 0.28, drag: 0.985,
          s: rand(5, 10), rot: rand(0, 6.28), vr: rand(-0.25, 0.25),
          c: pick(PASTELS.slice(0, 7).concat("#f0a3c4", "#b79be0")),
          life: 0, max: rand(110, 170)
        });
      }
    }
    function rain(n = 160) {
      for (let i = 0; i < cap(n); i++) {
        push({
          kind: Math.random() < 0.6 ? "rect" : "petal",
          x: rand(0, W), y: rand(-H * 0.6, -10), vx: rand(-1.2, 1.2), vy: rand(1.5, 3.5), g: 0.02, drag: 1,
          s: rand(6, 11), rot: rand(0, 6.28), vr: rand(-0.1, 0.1),
          c: pick(PASTELS.slice(0, 7).concat("#f0a3c4", "#b79be0")),
          life: 0, max: 400, sway: rand(0, 6.28)
        });
      }
    }
    function hearts(n = 18, x = W / 2, y = H * 0.6, spread = 1) {
      for (let i = 0; i < cap(n); i++) {
        push({
          kind: "heart", x: x + rand(-80, 80) * spread, y: y + rand(-20, 40),
          vx: rand(-0.6, 0.6), vy: rand(-3.2, -1.4), g: -0.005, drag: 0.995,
          s: rand(10, 20), rot: rand(-0.3, 0.3), vr: 0,
          c: pick(["#F4B6CE", "#f0a3c4", "#C9B5E8", "#e98bb0", "#F8DCE8"]),
          life: 0, max: rand(120, 190), sway: rand(0, 6.28)
        });
      }
    }
    function sparkles(n = 30, x = W / 2, y = H / 2) {
      for (let i = 0; i < cap(n); i++) {
        const a = rand(0, Math.PI * 2), sp = rand(1.5, 6);
        push({
          kind: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, g: 0.04, drag: 0.96,
          s: rand(4, 9), rot: 0, vr: 0.1,
          c: pick(["#fff", "#FFE3A6", "#F4B6CE", "#E8DDF8"]),
          life: 0, max: rand(50, 90)
        });
      }
    }
    function petals(n = 40, x = W / 2, y = H / 2) {
      for (let i = 0; i < cap(n); i++) {
        push({
          kind: "petal", x, y, vx: rand(-7, 7), vy: rand(-11, -3), g: 0.12, drag: 0.98,
          s: rand(8, 13), rot: rand(0, 6.28), vr: rand(-0.12, 0.12),
          c: pick(["#F4B6CE", "#F8DCE8", "#E8DDF8", "#C9B5E8", "#ffffff"]),
          life: 0, max: rand(140, 200), sway: rand(0, 6.28)
        });
      }
    }

    function drawHeart(s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s * 0.9, -s * 0.25, -s * 0.45, -s * 0.95, 0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.45, -s * 0.95, s * 0.9, -s * 0.25, 0, s * 0.35);
      ctx.fill();
    }
    function drawSpark(s) {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 ? s * 0.3 : s;
        const a = (i / 8) * Math.PI * 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill();
    }

    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life++;
        p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
        if (p.sway !== undefined) { p.sway += 0.05; p.x += Math.sin(p.sway) * 0.6; }
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        const fade = Math.min(1, (p.max - p.life) / 30);
        if (p.life > p.max || p.y > H + 40 || p.y < -H) { parts.splice(i, 1); continue; }
        if (fade <= 0) continue;
        ctx.save();
        ctx.globalAlpha = Math.max(0, fade);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        if (p.kind === "rect") ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        else if (p.kind === "dot") { ctx.beginPath(); ctx.arc(0, 0, p.s / 2.4, 0, 6.283); ctx.fill(); }
        else if (p.kind === "heart") { ctx.shadowColor = "rgba(244,182,206,.8)"; ctx.shadowBlur = 8; drawHeart(p.s); }
        else if (p.kind === "spark") { ctx.shadowColor = "#fff"; ctx.shadowBlur = 10; drawSpark(p.s); }
        else if (p.kind === "petal") {
          ctx.beginPath(); ctx.ellipse(0, 0, p.s / 2, p.s / 3.4, 0, 0, 6.283); ctx.fill();
        }
        ctx.restore();
      }
      if (parts.length) requestAnimationFrame(tick);
      else { running = false; ctx.clearRect(0, 0, W, H); }
    }

    return { confetti, rain, hearts, sparkles, petals, get W() { return W; }, get H() { return H; } };
  })();

  const centerOf = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  /* ---------------- Ambient falling petals ---------------- */
  function makePetals() {
    if (reduceMotion) return;
    const layer = $("#petalLayer");
    const n = window.innerWidth < 600 ? 10 : 16;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const d = rand(10, 20);
      p.style.cssText =
        `--x:${rand(0, 100)}vw;--d:${d}s;--delay:${-rand(0, d)}s;--s:${rand(9, 16)}px;` +
        `--c:${pick(["#F4B6CE", "#F8DCE8", "#E8DDF8", "#C9B5E8", "#ffffff", "#DDEFFC"])};--drift:${rand(-15, 15)}vw`;
      p.appendChild(document.createElement("i"));
      layer.appendChild(p);
    }
  }
  makePetals();

  /* ---------------- Stars (opening + night sky) ---------------- */
  function makeStars(container, n, cls) {
    if (!container) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = cls;
      s.style.cssText =
        `left:${rand(0, 100)}%;top:${rand(0, 100)}%;--s:${rand(1.5, 3.4)}px;` +
        `--d:${rand(2, 5)}s;--delay:${-rand(0, 5)}s`;
      container.appendChild(s);
    }
  }
  makeStars($("#openingStars"), 26, "twinkle");
  makeStars($("#skyStars"), window.innerWidth < 600 ? 50 : 90, "star");

  /* ---------------- Reveal on scroll ---------------- */
  const revealObs = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } });
      }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" })
    : null;
  function observeReveal(el) { revealObs ? revealObs.observe(el) : el.classList.add("in"); }
  $$(".reveal").forEach(observeReveal);

  /* ---------------- Music ---------------- */
  const Music = (() => {
    const player = $("#musicPlayer");
    const btn = $("#musicBtn");
    let audio = null, playing = false, resumeAfterVideo = false;

    if (CONFIG.musicFile) {
      audio = new Audio();
      audio.src = CONFIG.musicFile;
      audio.loop = true;
      audio.preload = "metadata";
      audio.addEventListener("error", () => { player.hidden = true; audio = null; });
      audio.addEventListener("pause", () => setState(false));
      audio.addEventListener("play", () => setState(true));
      player.hidden = false;
    }

    function setState(on) {
      playing = on;
      player.classList.toggle("playing", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", on ? "Pause music" : "Play music");
    }
    function play() {
      if (!audio) return;
      const pr = audio.play();
      if (pr && pr.catch) pr.catch(() => setState(false));
    }
    function pause() { if (audio) audio.pause(); }
    btn.addEventListener("click", () => (playing ? pause() : play()));

    return {
      play, pause,
      get playing() { return playing; },
      duckForVideo() { if (playing) { resumeAfterVideo = true; pause(); } },
      resumeAfterVideo() { if (resumeAfterVideo) { resumeAfterVideo = false; play(); } }
    };
  })();

  /* ---------------- 1. Opening ---------------- */
  const opening = $("#opening");
  const envelope = $("#envelope");
  const openBtn = $("#openBtn");
  const toast = $("#welcomeToast");
  let opened = false;

  openBtn.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    openBtn.disabled = true;
    if (CONFIG.startMusicOnOpen) Music.play(); // must run inside the click for phones
    envelope.classList.add("open");
    const c = centerOf(envelope);
    FX.sparkles(26, c.x, c.y);

    setTimeout(() => {
      opening.classList.add("hide");
      document.body.classList.remove("locked");
      FX.confetti(170, FX.W / 2, FX.H * 0.35);
      FX.hearts(22, FX.W / 2, FX.H * 0.75, 2.5);
      FX.petals(40, FX.W / 2, FX.H * 0.3);
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 4200);
    }, reduceMotion ? 150 : 1700);
  });

  /* ---------------- 3. Personal letter ---------------- */
  const letterWrap = $(".letter-wrap");
  const unfoldBtn = $("#unfoldBtn");
  unfoldBtn.addEventListener("click", () => {
    letterWrap.classList.add("opened");
    unfoldBtn.setAttribute("aria-expanded", "true");
    const c = centerOf(letterWrap);
    setTimeout(() => FX.hearts(10, c.x, c.y, 1.5), 500);
  });

  /* ---------------- 4. Gallery + lightbox ---------------- */
  const gallery = $("#gallery");
  const ROT = [-4, 3, -2, 4, -3, 2, -5, 3, -2, 4, -3, 2];
  const FLOWER_COLORS = [["#F4B6CE", "#F8DCE8"], ["#C9B5E8", "#E8DDF8"], ["#DDEFFC", "#ffffff"]];
  const items = (CONFIG.photos || []).filter((p) => p && p.src);

  items.forEach((item, i) => {
    const isVideo = item.type === "video";
    const fig = document.createElement("button");
    fig.type = "button";
    fig.className = "polaroid reveal";
    fig.style.setProperty("--rot", ROT[i % ROT.length] + "deg");
    fig.setAttribute("aria-label", (isVideo ? "Play video: " : "Open photo: ") + (item.caption || "memory " + (i + 1)));
    fig.dataset.index = i;

    const tape = document.createElement("span"); tape.className = "tape";
    const ph = document.createElement("span"); ph.className = "ph"; ph.dataset.file = item.src;
    const img = document.createElement("img");
    img.loading = "lazy"; img.decoding = "async"; img.alt = item.caption || "A memory";
    img.src = isVideo ? (item.poster || "") : item.src;
    img.addEventListener("error", () => fig.classList.add("missing"));
    if (isVideo && !item.poster) fig.classList.add("missing");
    ph.appendChild(img);
    if (isVideo) {
      const play = document.createElement("span"); play.className = "play";
      play.innerHTML = '<span><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg></span>';
      ph.appendChild(play);
    }
    const cap = document.createElement("figcaption"); cap.textContent = item.caption || "";
    const fc = FLOWER_COLORS[i % FLOWER_COLORS.length];
    const fl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    fl.setAttribute("class", "pol-flower"); fl.setAttribute("aria-hidden", "true");
    fl.style.setProperty("--petal", fc[0]); fl.style.setProperty("--petal2", fc[1]);
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#flower"); fl.appendChild(use);

    fig.append(tape, ph, cap, fl);
    fig.addEventListener("click", () => Lightbox.open(i));
    gallery.appendChild(fig);
    observeReveal(fig);
  });

  const Lightbox = (() => {
    const box = $("#lightbox"), media = $("#lbMedia"), caption = $("#lbCaption"), count = $("#lbCount");
    let idx = 0, lastFocus = null;

    function render() {
      const item = items[idx];
      media.textContent = "";
      if (item.type === "video") {
        const v = document.createElement("video");
        v.src = item.src; v.controls = true; v.playsInline = true; v.setAttribute("playsinline", "");
        if (item.poster) v.poster = item.poster;
        v.addEventListener("play", () => Music.duckForVideo());
        v.addEventListener("ended", () => Music.resumeAfterVideo());
        media.appendChild(v);
        const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
      } else {
        const img = document.createElement("img");
        img.src = item.src; img.alt = item.caption || "A memory";
        media.appendChild(img);
      }
      caption.textContent = item.caption || "";
      count.textContent = (idx + 1) + " / " + items.length;
    }
    function open(i) {
      idx = i; lastFocus = document.activeElement;
      box.hidden = false; document.body.style.overflow = "hidden";
      render(); $("#lbClose").focus();
    }
    function close() {
      const v = $("video", media); if (v) v.pause();
      media.textContent = "";
      box.hidden = true; document.body.style.overflow = "";
      Music.resumeAfterVideo();
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    function step(d) {
      const v = $("video", media); if (v) v.pause();
      idx = (idx + d + items.length) % items.length; render();
    }

    $("#lbClose").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", () => step(-1));
    $("#lbNext").addEventListener("click", () => step(1));
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    });
    // swipe
    let sx = 0, sy = 0, tracking = false;
    box.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || e.target.closest("video")) return;
      tracking = true; sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener("touchend", (e) => {
      if (!tracking) return; tracking = false;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
    }, { passive: true });

    return { open, close };
  })();

  /* ---------------- 5. Reasons ---------------- */
  const reasonsGrid = $("#reasonsGrid");
  const REASON_BG = ["#F8DCE8", "#E8DDF8", "#DDEFFC", "#DDEBD9", "#fbe6d6"];
  (CONFIG.reasons || []).forEach((text, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "reason reveal";
    b.style.setProperty("--bg", REASON_BG[i % REASON_BG.length]);
    b.style.transitionDelay = (i % 5) * 0.06 + "s";
    b.setAttribute("aria-label", "Reason " + (i + 1) + ": tap to reveal");
    b.innerHTML =
      '<span class="reason-inner">' +
        '<span class="reason-face reason-front">' +
          '<svg aria-hidden="true" style="--petal:#fff;--petal2:' + REASON_BG[(i + 2) % REASON_BG.length] + '"><use href="#flower"/></svg>' +
          '<span class="num">' + (i + 1) + '</span><span class="tap">tap me</span>' +
        '</span>' +
        '<span class="reason-face reason-back"><span><small>REASON ' + (i + 1) + '</small><span class="rtext"></span></span></span>' +
      '</span>';
    $(".rtext", b).textContent = text;
    b.addEventListener("click", () => {
      const on = b.classList.toggle("flipped");
      b.setAttribute("aria-label", on ? "Reason " + (i + 1) + ": " + text : "Reason " + (i + 1) + ": tap to reveal");
      if (on) { const c = centerOf(b); FX.sparkles(12, c.x, c.y); }
    });
    reasonsGrid.appendChild(b);
    observeReveal(b);
  });

  /* ---------------- 6. Cake ---------------- */
  const cake = $("#cakeEl"), wishBtn = $("#wishBtn"), wishMsg = $("#wishMessage");
  let candlesOut = false;
  wishBtn.addEventListener("click", () => {
    if (!candlesOut) {
      candlesOut = true;
      cake.classList.add("out");
      const c = centerOf($("#candles"));
      FX.sparkles(50, c.x, c.y);
      setTimeout(() => { FX.hearts(20, c.x, c.y + 80, 1.6); FX.sparkles(30, c.x, c.y - 20); }, 450);
      wishMsg.textContent = CONFIG.cakeMessage;
      requestAnimationFrame(() => wishMsg.classList.add("show"));
      wishBtn.textContent = "Light the candles again 🕯️";
    } else {
      candlesOut = false;
      cake.classList.remove("out");
      wishMsg.classList.remove("show");
      wishBtn.textContent = "Make Your Birthday Wish ✨";
    }
  });

  /* ---------------- 7. Garden of wishes ---------------- */
  const gardenBed = $("#gardenBed"), wishText = $("#wishText"), wishCount = $("#wishCount");
  const GARDEN = [
    { sym: "flower", petal: "#F4B6CE", petal2: "#F8DCE8", h: 120 },
    { sym: "daisy",  petal: "#ffffff", center: "#FFD98A", h: 90 },
    { sym: "flower", petal: "#C9B5E8", petal2: "#E8DDF8", h: 135 },
    { sym: "flower", petal: "#DDEFFC", petal2: "#ffffff", h: 100 },
    { sym: "daisy",  petal: "#E8DDF8", center: "#F4B6CE", h: 125 },
    { sym: "flower", petal: "#F8DCE8", petal2: "#ffffff", center: "#C9B5E8", h: 95 }
  ];
  const wishes = CONFIG.birthdayWishes || [];
  const found = new Set();
  function updateCount() {
    wishCount.textContent = found.size ? found.size + " of " + wishes.length + " wishes found" : "";
  }
  wishes.forEach((wish, i) => {
    const f = GARDEN[i % GARDEN.length];
    const b = document.createElement("button");
    b.type = "button"; b.className = "g-flower";
    b.setAttribute("aria-label", "Flower " + (i + 1) + ": tap to reveal a wish");
    const style = `--petal:${f.petal};${f.petal2 ? "--petal2:" + f.petal2 + ";" : ""}${f.center ? "--center:" + f.center + ";" : ""}`;
    b.innerHTML =
      `<span class="head"><svg aria-hidden="true" style="${style}"><use href="#${f.sym}"/></svg></span>` +
      `<svg class="stem" style="--h:${f.h}px" viewBox="0 0 100 ${f.h}" preserveAspectRatio="none" aria-hidden="true">` +
        `<path d="M50 0 C46 ${f.h * 0.35} 54 ${f.h * 0.65} 50 ${f.h}" stroke="#a9c7a1" stroke-width="4" fill="none" stroke-linecap="round"/>` +
        `<path d="M50 ${f.h * 0.55} C62 ${f.h * 0.4} 80 ${f.h * 0.42} 86 ${f.h * 0.5} C76 ${f.h * 0.6} 60 ${f.h * 0.62} 50 ${f.h * 0.55}Z" fill="#BFD8B8"/>` +
        `<path d="M50 ${f.h * 0.75} C38 ${f.h * 0.6} 20 ${f.h * 0.62} 14 ${f.h * 0.7} C24 ${f.h * 0.8} 40 ${f.h * 0.82} 50 ${f.h * 0.75}Z" fill="#cfe3c7"/>` +
      `</svg>`;
    b.addEventListener("click", () => {
      $$(".g-flower.active", gardenBed).forEach((x) => x.classList.remove("active"));
      b.classList.add("bloomed", "active");
      found.add(i); updateCount();
      wishText.classList.add("swap");
      setTimeout(() => { wishText.textContent = wish; wishText.classList.remove("swap"); }, 250);
      const c = centerOf($(".head", b));
      FX.sparkles(18, c.x, c.y);
      FX.petals(8, c.x, c.y);
      if (found.size === wishes.length && !gardenBed.dataset.allDone) {
        gardenBed.dataset.allDone = "1";
        setTimeout(() => FX.hearts(24, FX.W / 2, FX.H * 0.7, 2.5), 400);
      }
    });
    gardenBed.appendChild(b);
  });

  /* ---------------- 8. Secret letter ---------------- */
  const secretEnv = $("#secretEnvelope"), secretBtn = $("#secretBtn"), secretPaper = $("#secretPaper"), secretStage = $(".secret-stage");
  secretBtn.addEventListener("click", () => {
    secretBtn.disabled = true;
    secretEnv.classList.add("open");
    const c = centerOf(secretEnv);
    FX.sparkles(24, c.x, c.y);
    setTimeout(() => {
      secretStage.classList.add("done");
      secretPaper.classList.add("show");
      secretBtn.setAttribute("aria-expanded", "true");
      FX.hearts(14, c.x, c.y + 60, 1.5);
    }, reduceMotion ? 50 : 1300);
    setTimeout(() => { secretEnv.style.display = "none"; }, reduceMotion ? 60 : 2100);
  });

  /* ---------------- 9. Gift ---------------- */
  const gift = $("#giftEl"), giftBtn = $("#giftBtn"), giftMsg = $("#giftMessage");
  giftBtn.addEventListener("click", () => {
    if (gift.classList.contains("open")) return;
    gift.classList.add("open");
    giftBtn.disabled = true;
    giftBtn.setAttribute("aria-expanded", "true");
    const c = centerOf(gift);
    setTimeout(() => {
      FX.confetti(150, c.x, c.y - 40);
      FX.petals(40, c.x, c.y - 40);
      FX.sparkles(30, c.x, c.y - 60);
    }, 250);
    setTimeout(() => {
      giftMsg.classList.add("show");
      giftBtn.style.display = "none";
      setTimeout(() => giftMsg.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" }), 300);
    }, reduceMotion ? 50 : 900);
  });

  /* ---------------- 11. Finale celebration ---------------- */
  const finale = $("#finale");
  let finaleFired = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !finaleFired && opened) {
          finaleFired = true;
          FX.rain(170);
          setTimeout(() => FX.hearts(20, FX.W / 2, FX.H * 0.85, 3), 600);
        }
      });
    }, { threshold: 0.45 }).observe(finale);
  }

  /* ---------------- Replay ---------------- */
  $("#replayBtn").addEventListener("click", () => {
    // reset every surprise
    opened = false; finaleFired = false;
    openBtn.disabled = false;
    envelope.classList.remove("open");
    letterWrap.classList.remove("opened"); unfoldBtn.setAttribute("aria-expanded", "false");
    $$(".reason.flipped").forEach((r) => r.classList.remove("flipped"));
    candlesOut = true; wishBtn.click(); // relights candles
    $$(".g-flower").forEach((f) => f.classList.remove("bloomed", "active"));
    found.clear(); updateCount(); delete gardenBed.dataset.allDone;
    wishText.textContent = "Every flower here is holding a wish for you ♡";
    secretEnv.classList.remove("open"); secretEnv.style.display = "";
    secretStage.classList.remove("done"); secretPaper.classList.remove("show");
    secretBtn.disabled = false; secretBtn.setAttribute("aria-expanded", "false");
    gift.classList.remove("open"); giftMsg.classList.remove("show");
    giftBtn.disabled = false; giftBtn.style.display = ""; giftBtn.setAttribute("aria-expanded", "false");

    // back to the opening
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = "";
    document.body.classList.add("locked");
    opening.classList.remove("hide");
    setTimeout(() => openBtn.focus({ preventScroll: true }), 600);
  });
})();
