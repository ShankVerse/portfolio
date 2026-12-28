// ==================================================
// SHANKVERSE — GAMER PORTFOLIO ENGINE
// Damped Springs · Jelly Actions · Dynamic Light FX
// Zero dependencies · 60fps compositor-first
// ==================================================

(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  // YEAR
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // =====================================
  // 1. OPTIONAL TACTILE WEB AUDIO SFX
  //    (default OFF — zero autoplay noise)
  // =====================================
  let sfxEnabled = false;
  let audioCtx = null;
  const sfxToggle = document.getElementById("sfxToggle");
  const sfxLabel = document.getElementById("sfxLabel");

  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playSfx(type = "tick") {
    if (!sfxEnabled || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "pop") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.09);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.13);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(740, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.045);
      gain.gain.setValueAtTime(0.032, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.start(now);
      osc.stop(now + 0.06);
    }

    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
  }

  sfxToggle?.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    sfxToggle.setAttribute("aria-pressed", String(sfxEnabled));
    if (sfxLabel) sfxLabel.textContent = sfxEnabled ? "SFX ON" : "SFX OFF";
    if (sfxEnabled) {
      ensureAudio();
      playSfx("pop");
    }
  });

  document.querySelectorAll("[data-sound]").forEach(el => {
    el.addEventListener("pointerenter", () => {
      if (el.dataset.sound === "tick") playSfx("tick");
    });
    el.addEventListener("click", () => playSfx(el.dataset.sound || "click"));
  });

  // =====================================
  // 2. HEADER, SCROLL PROGRESS & NAV
  // =====================================
  const siteHeader = document.getElementById("siteHeader");
  const scrollBar = document.getElementById("scrollProgressBar");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateScrollUi() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
    if (scrollBar) scrollBar.style.transform = `scaleX(${ratio})`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollY > 40);
  }

  window.addEventListener("scroll", updateScrollUi, { passive: true });
  updateScrollUi();

  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    mainNav?.classList.toggle("open", open);
    playSfx("pop");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      mainNav?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      mainNav?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  });

  // Active nav highlight
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(link => {
              link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(sec => sectionObserver.observe(sec));
  }

  // =====================================
  // 3. SPRING REVEAL + COUNT-UP STATS
  // =====================================
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach(item => revealObs.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  document.querySelectorAll(".count-up").forEach(el => {
    const target = Number(el.dataset.count || "0");
    const pad = Number(el.dataset.pad || "0");
    if (prefersReduced || !target) return;
    let frame = 0;
    const total = 28;
    const tick = () => {
      frame += 1;
      const t = frame / total;
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * target);
      el.textContent = String(val).padStart(pad, "0");
      if (frame < total) requestAnimationFrame(tick);
      else el.textContent = String(target).padStart(pad, "0");
    };
    setTimeout(() => requestAnimationFrame(tick), 380);
  });

  // =====================================
  // 4. DAMPED SPRING CURSOR & HERO PARALLAX
  // =====================================
  const cursorGlow = document.getElementById("cursorGlow");
  const cursorCore = document.getElementById("cursorCore");
  const parallaxLayers = document.querySelectorAll("[data-parallax]");

  if (isFinePointer && !prefersReduced) {
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let glowX = targetX, glowY = targetY, glowVx = 0, glowVy = 0;
    let coreX = targetX, coreY = targetY;
    let visible = false;

    window.addEventListener("pointermove", e => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        if (cursorGlow) cursorGlow.style.opacity = "1";
        if (cursorCore) cursorCore.style.opacity = "1";
      }

      const nx = targetX / window.innerWidth - 0.5;
      const ny = targetY / window.innerHeight - 0.5;
      parallaxLayers.forEach(layer => {
        const depth = Number(layer.dataset.parallax || 0.03);
        layer.style.transform = `translate3d(${nx * depth * -360}px, ${ny * depth * -260}px, 0)`;
      });
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      visible = false;
      if (cursorGlow) cursorGlow.style.opacity = "0";
      if (cursorCore) cursorCore.style.opacity = "0";
    });

    const hoverSelector = "a, button, .jelly, .prism-cell, .hex-map button, [data-interactive]";
    document.addEventListener("pointerover", e => {
      if (e.target.closest?.(hoverSelector)) cursorCore?.classList.add("active-hover");
    });
    document.addEventListener("pointerout", e => {
      if (e.target.closest?.(hoverSelector)) cursorCore?.classList.remove("active-hover");
    });

    function animateCursor() {
      // Soft spring for glow halo
      const k = 0.065;
      const damp = 0.78;
      glowVx = (glowVx + (targetX - glowX) * k) * damp;
      glowVy = (glowVy + (targetY - glowY) * k) * damp;
      glowX += glowVx;
      glowY += glowVy;
      if (cursorGlow) {
        cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      }

      // Snappy follow for core reticle
      coreX += (targetX - coreX) * 0.34;
      coreY += (targetY - coreY) * 0.34;
      if (cursorCore) {
        cursorCore.style.transform = `translate3d(${coreX}px, ${coreY}px, 0) translate(-50%, -50%)`;
      }

      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);
  }

  // =====================================
  // 5. SPOTLIGHT LIGHT-TRACKING ON CARDS
  // =====================================
  document.querySelectorAll(".spotlight-card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }, { passive: true });
  });

  // =====================================
  // 6. SPRING 3D TILT (with overshoot!)
  // =====================================
  if (isFinePointer && !prefersReduced) {
    document.querySelectorAll("[data-tilt]").forEach(card => {
      const maxTilt = Number(card.dataset.maxTilt || 5);
      let rx = 0, ry = 0, vx = 0, vy = 0, trx = 0, try_ = 0;
      let rafId = null;

      function step() {
        const k = 0.14;
        const damp = 0.72;
        vx = (vx + (trx - rx) * k) * damp;
        vy = (vy + (try_ - ry) * k) * damp;
        rx += vx;
        ry += vy;

        card.style.transform = `perspective(1050px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;

        if (Math.abs(trx - rx) > 0.015 || Math.abs(try_ - ry) > 0.015 || Math.abs(vx) > 0.015 || Math.abs(vy) > 0.015) {
          rafId = requestAnimationFrame(step);
        } else {
          if (trx === 0 && try_ === 0) card.style.transform = "";
          rafId = null;
        }
      }

      function wake() {
        if (!rafId) rafId = requestAnimationFrame(step);
      }

      card.addEventListener("pointermove", e => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        try_ = (px - 0.5) * maxTilt * 2;
        trx = (0.5 - py) * maxTilt * 2;
        wake();
      });

      card.addEventListener("pointerleave", () => {
        trx = 0;
        try_ = 0;
        wake();
      });
    });
  }

  // =====================================
  // 7. MAGNETIC JELLY BUTTONS
  // =====================================
  if (isFinePointer && !prefersReduced) {
    document.querySelectorAll(".magnetic").forEach(btn => {
      btn.addEventListener("pointermove", e => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.045, 0.965)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // =====================================
  // 8. CLICK LIGHT-BURST PARTICLES
  // =====================================
  const burstLayer = document.getElementById("burstLayer");
  const burstColors = ["#c8f169", "#38bdf8", "#f2a65a", "#f3f4ed"];

  function emitBurst(x, y, count = 10, colorOverride = null) {
    if (!burstLayer || prefersReduced) return;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "burst-particle";
      const color = colorOverride || burstColors[i % burstColors.length];
      p.style.color = color;
      p.style.background = color;
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      burstLayer.appendChild(p);

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 28 + Math.random() * 52;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;

      const anim = p.animate(
        [
          { transform: "translate(-50%, -50%) scale(1.1)", opacity: 1 },
          { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0.15)`, opacity: 0 }
        ],
        { duration: 480 + Math.random() * 200, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );
      anim.onfinish = () => p.remove();
    }
  }

  document.addEventListener("pointerdown", e => {
    const interactive = e.target.closest?.(".btn, .action-pill, .filter-btn, .win-banner, .sfx-toggle, .brand");
    if (interactive) {
      emitBurst(e.clientX, e.clientY, 10);
    }
  });

  // =====================================
  // 9. SPRING-GLIDE MISSION FILTER TABS
  // =====================================
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const filterThumb = document.getElementById("filterThumb");
  const projectCards = document.querySelectorAll(".project-card");
  const catHeaders = document.querySelectorAll("[data-category-header]");

  let thumbX = 0, thumbW = 0, thumbTargetX = 0, thumbTargetW = 0, thumbVx = 0, thumbVw = 0, thumbRaf = null;

  function stepThumb() {
    const k = 0.16, damp = 0.72;
    thumbVx = (thumbVx + (thumbTargetX - thumbX) * k) * damp;
    thumbVw = (thumbVw + (thumbTargetW - thumbW) * k) * damp;
    thumbX += thumbVx;
    thumbW += thumbVw;
    if (filterThumb) {
      filterThumb.style.transform = `translate3d(${thumbX.toFixed(2)}px, 0, 0)`;
      filterThumb.style.width = `${Math.max(10, thumbW).toFixed(2)}px`;
    }
    if (Math.abs(thumbTargetX - thumbX) > 0.3 || Math.abs(thumbTargetW - thumbW) > 0.3 || Math.abs(thumbVx) > 0.2) {
      thumbRaf = requestAnimationFrame(stepThumb);
    } else {
      thumbRaf = null;
    }
  }

  function moveFilterThumb(btn, instant = false) {
    if (!btn || !filterThumb) return;
    thumbTargetX = btn.offsetLeft - 5;
    thumbTargetW = btn.offsetWidth;
    if (instant || prefersReduced) {
      thumbX = thumbTargetX;
      thumbW = thumbTargetW;
      filterThumb.style.transform = `translate3d(${thumbX}px, 0, 0)`;
      filterThumb.style.width = `${thumbW}px`;
      return;
    }
    if (!thumbRaf) thumbRaf = requestAnimationFrame(stepThumb);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      moveFilterThumb(btn);

      projectCards.forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.classList.remove("jelly-pop-now");
          void card.offsetWidth;
          card.classList.add("jelly-pop-now");
        }
      });

      catHeaders.forEach(hdr => {
        const cat = hdr.dataset.categoryHeader;
        hdr.classList.toggle("is-hidden", filter !== "all" && filter !== cat);
      });
    });
  });

  window.addEventListener("resize", () => {
    const activeBtn = filterBtns.find(b => b.classList.contains("active"));
    if (activeBtn) moveFilterThumb(activeBtn, true);
  });
  setTimeout(() => {
    const activeBtn = filterBtns.find(b => b.classList.contains("active"));
    if (activeBtn) moveFilterThumb(activeBtn, true);
  }, 60);

  // =====================================
  // 10. INTERACTIVE MINI-GAMES IN CARDS
  // =====================================

  // (a) Flappy Fly bird click-to-flap
  const flappyArt = document.querySelector("[data-interactive='flappy']");
  const demoBird = document.getElementById("demoBird");
  flappyArt?.addEventListener("click", e => {
    if (!demoBird) return;
    demoBird.classList.remove("flap");
    void demoBird.offsetWidth;
    demoBird.classList.add("flap");
    emitBurst(e.clientX, e.clientY, 12, "#c8f169");
    playSfx("pop");
  });

  // (b) Prism Rush interactive 4x3 mini grid
  const prismCells = Array.from(document.querySelectorAll("#miniPrismGrid .prism-cell"));
  const prismScorePill = document.getElementById("prismScorePill");
  let prismScore = 0;

  function spawnPrism(exclude) {
    const pool = prismCells.filter(c => c !== exclude && !c.className.includes("active-"));
    if (!pool.length) return;
    const cell = pool[Math.floor(Math.random() * pool.length)];
    const types = [
      ["active-blue", "gem gem-diamond"],
      ["active-gold", "gem gem-star"],
      ["active-violet", "gem gem-nova"]
    ];
    const [cls, gemCls] = types[Math.floor(Math.random() * types.length)];
    cell.classList.add(cls);
    const icon = document.createElement("i");
    icon.className = gemCls;
    cell.appendChild(icon);
  }

  prismCells.forEach(cell => {
    cell.addEventListener("click", e => {
      e.stopPropagation();
      const isLit = cell.className.includes("active-");
      const burstColor = cell.classList.contains("active-gold")
        ? "#fbbf24"
        : cell.classList.contains("active-violet")
          ? "#a78bfa"
          : "#38bdf8";

      cell.classList.remove("jelly-pop-now");
      void cell.offsetWidth;
      cell.classList.add("jelly-pop-now");

      if (isLit) {
        prismScore += 10;
        if (prismScorePill) prismScorePill.innerHTML = `COMBO SCORE · <b>${prismScore}</b>`;
        cell.classList.remove("active-blue", "active-gold", "active-violet");
        cell.innerHTML = "";
        spawnPrism(cell);
        emitBurst(e.clientX, e.clientY, 12, burstColor);
        playSfx("pop");
      } else {
        emitBurst(e.clientX, e.clientY, 6, "#64748b");
        playSfx("tick");
      }
    });
  });

  // (c) RIVALRY interactive hex territory capture
  const hexes = Array.from(document.querySelectorAll("#hexMap button"));
  const teams = ["team-lime", "team-orange", "team-cyan"];
  hexes.forEach((hex, i) => {
    hex.className = teams[i % teams.length];
    hex.addEventListener("click", e => {
      e.stopPropagation();
      const curIdx = teams.findIndex(t => hex.classList.contains(t));
      const next = teams[(curIdx + 1) % teams.length];
      hex.className = next;
      hex.classList.remove("jelly-pop-now");
      void hex.offsetWidth;
      hex.classList.add("jelly-pop-now");
      const col = next === "team-lime" ? "#c8f169" : next === "team-orange" ? "#f2a65a" : "#38bdf8";
      emitBurst(e.clientX, e.clientY, 10, col);
      playSfx("pop");
    });
  });

  if (hexes.length && !prefersReduced) {
    setInterval(() => {
      const hex = hexes[Math.floor(Math.random() * hexes.length)];
      const cur = teams.findIndex(t => hex.classList.contains(t));
      hex.className = teams[(cur + 1) % teams.length];
    }, 1800);
  }

  // =====================================
  // 11. AMBIENT EMBER & STARLIGHT CANVAS
  // =====================================
  const canvas = document.getElementById("fxCanvas");
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0;
    const colors = ["rgba(200,241,105,", "rgba(56,189,248,", "rgba(242,166,90,"];
    const particles = [];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      particles.length = 0;
      const count = Math.min(54, Math.max(20, Math.floor((w * h) / 28000)));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -0.18 - Math.random() * 0.34,
          r: 1 + Math.random() * 2.2,
          a: 0.16 + Math.random() * 0.42,
          c: colors[i % colors.length],
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    resize();
    seed();
    window.addEventListener("resize", () => { resize(); seed(); });

    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      if (running) requestAnimationFrame(loop);
    });

    function loop(ts) {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      const t = ts * 0.001;
      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.12;
        p.y += p.vy;
        if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        const alpha = p.a * (0.72 + Math.sin(t * 1.8 + p.phase) * 0.28);
        ctx.beginPath();
        ctx.fillStyle = `${p.c}${alpha.toFixed(3)})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }
})();
