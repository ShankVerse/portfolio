
// =================================
// SHANKVERSE - JAVASCRIPT
// INTERACTIVE GAMING PORTFOLIO
// =================================

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const navLinks = document.querySelectorAll(".nav-link");

  const revealItems = document.querySelectorAll(".reveal");

  const cursorGlow = document.querySelector(".cursor-glow");

  const year = document.getElementById("year");


  // CURRENT YEAR
  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // MOBILE MENU
  menuToggle?.addEventListener("click", () => {

    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

    mainNav?.classList.toggle("open", !isOpen);

  });


  // CLOSE MENU AFTER CLICKING NAVIGATION
  navLinks.forEach(link => {

    link.addEventListener("click", () => {

      mainNav?.classList.remove("open");

      menuToggle?.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });


  // SCROLL REVEAL ANIMATIONS
  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, obs) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            obs.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach(item => {
      observer.observe(item);
    });

  } else {

    revealItems.forEach(item => {
      item.classList.add("visible");
    });

  }


  // ACTIVE NAVIGATION HIGHLIGHT
  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            navLinks.forEach(link => {

              link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                `#${entry.target.id}`
              );

            });

          }

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  // MOUSE CURSOR GLOW EFFECT
  if (
    cursorGlow &&
    window.matchMedia("(pointer:fine)").matches
  ) {

    window.addEventListener("pointermove", event => {

      cursorGlow.style.left =
        `${event.clientX}px`;

      cursorGlow.style.top =
        `${event.clientY}px`;

    }, {
      passive: true
    });

  }


  // 3D TILT EFFECT
  const tiltCards = document.querySelectorAll(
    "[data-tilt]"
  );

  tiltCards.forEach(card => {

    if (!window.matchMedia("(pointer:fine)").matches) {
      return;
    }

    card.addEventListener("pointermove", event => {

      const rect = card.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width;

      const y =
        (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 5;

      const rotateX = (0.5 - y) * 5;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });


    card.addEventListener("pointerleave", () => {

      card.style.transform = "";

    });

  });

    // RIVALRY TERRITORY MAP
  const hexes = document.querySelectorAll("#hexMap i");

  const teams = ["team-lime", "team-orange", ""];

  hexes.forEach((hex, index) => {
    hex.className = teams[index % teams.length];
  });

  if (
    hexes.length &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    // One territory changes hands every 1.5 seconds
    setInterval(() => {

      const hex = hexes[Math.floor(Math.random() * hexes.length)];

      hex.className =
        hex.className === "team-lime" ? "team-orange" : "team-lime";

    }, 1500);

  }


  // ESCAPE KEY CLOSES MOBILE MENU
  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      mainNav?.classList.remove("open");

      menuToggle?.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  });

});
