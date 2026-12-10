/* ============================================================
   LUVUY — interactions
   Matrix rain, scroll reveals, counters, project modal, run demo.
   ============================================================ */

(() => {
  "use strict";

  const SITE = {
    github: "https://github.com/Luvuy",
    // Replace with your live personal URL when you have one.
    personalSite: "https://luvuy.github.io",
    repos: {
      b2b: "https://github.com/Luvuy/b2b-client-portal",
      sprezzatura: "https://github.com/Luvuy/Sprezzatura",
      runners: "https://github.com/Luvuy/RunnersClub"
    }
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- matrix rain ---------- */
  const canvas = document.getElementById("matrixCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;

  if (canvas && ctx && !prefersReducedMotion) {
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];
    const chars = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const fontSize = 14;
    const charWidth = 16;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.max(1, Math.floor(width / charWidth));
      drops = Array.from({ length: columns }, () => Math.random() * -height);
    };

    const draw = () => {
      // translucent fade leaves the trailing “ribbons” behind
      ctx.fillStyle = "rgba(5, 7, 6, 0.14)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < columns; i += 1) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const bright = Math.random() > 0.97;
        ctx.fillStyle = bright
          ? "rgba(157, 255, 196, 0.9)"
          : "rgba(0, 255, 136, 0.58)";

        ctx.fillText(char, i * charWidth, drops[i]);

        drops[i] += fontSize;
        if (drops[i] > height && Math.random() > 0.985) {
          drops[i] = -fontSize * Math.random() * 4;
        }
      }

      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  /* ---------- cursor glow ---------- */
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener(
      "pointermove",
      (event) => {
        cursorGlow.style.transform = `translate3d(${event.clientX - 210}px, ${event.clientY - 210}px, 0)`;
      },
      { passive: true }
    );
  }

  /* ---------- mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  const setMenu = (open) => {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute(
      "aria-label",
      open ? "Close menu" : "Open menu"
    );
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      setMenu(mobileMenu.classList.contains("hidden"));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
  }

  /* ---------- scroll reveals ---------- */
  const revealElements = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- animated counters ---------- */
  const counters = document.querySelectorAll("[data-count]");

  const animateCounter = (element) => {
    const target = Number(element.dataset.count) || 0;
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach((counter) => {
      counter.textContent = Number(counter.dataset.count) || 0;
    });
  }

  /* ---------- project modal ---------- */
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalKicker = document.getElementById("modalKicker");
  const modalDescription = document.getElementById("modalDescription");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTags = document.getElementById("modalTags");
  const modalRepo = document.getElementById("modalRepo");
  const modalSite = document.getElementById("modalSite");

  const PROJECTS = {
    b2b: {
      title: "b2b-client-portal",
      kicker: "01 / B2B — Web application",
      description:
        "A practical B2B client portal for managing clients, orders and documents in one place. The goal was a dashboard that feels useful on the first screen, not just a pile of features.",
      highlights: [
        "A consolidated dashboard for client, order and document status",
        "Clear information hierarchy for busy operations work",
        "Responsive layouts that hold up from small screens to desktop"
      ],
      tags: ["JavaScript", "React", "Node.js", "PostgreSQL", "REST APIs"],
      repo: SITE.repos.b2b,
      site: SITE.personalSite
    },
    sprezzatura: {
      title: "Sprezzatura",
      kicker: "02 / Brand — Web experience",
      description:
        "An editorial brand experience for a fashion label. Strong typography, a restrained palette, and motion that guides the eye without getting in the way.",
      highlights: [
        "A bold editorial hierarchy built around the brand name",
        "A restrained palette with a single green signal",
        "Responsive composition that keeps the mood intact"
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive design", "Figma"],
      repo: SITE.repos.sprezzatura,
      site: SITE.personalSite
    },
    runners: {
      title: "RunnersClub",
      kicker: "03 / Community — Event app",
      description:
        "A running community platform for events, training and leaderboards. Designed to make a simple run feel like part of something bigger — with a live route view and a leaderboard that keeps the energy up.",
      highlights: [
        "A live route visualisation with a moving runner marker",
        "Race-style stats: time, pace and distance",
        "A lightweight leaderboard treatment for community energy"
      ],
      tags: ["JavaScript", "React", "Charts", "Maps / UI", "REST APIs"],
      repo: SITE.repos.runners,
      site: SITE.personalSite
    }
  };

  let lastFocused = null;

  const openProject = (key) => {
    const project = PROJECTS[key];
    if (!project || !modal) return;

    lastFocused = document.activeElement;

    modalKicker.textContent = project.kicker;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalHighlights.innerHTML = project.highlights
      .map((item) => `<li class="flex gap-2"><span class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-pulse"></span><span>${item}</span></li>`)
      .join("");

    modalTags.innerHTML = project.tags
      .map((tag) => `<span class="rounded border border-pulse/15 bg-pulse/[0.04] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-bone/60">${tag}</span>`)
      .join("");

    modalRepo.href = project.repo;
    modalSite.href = project.site;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";

    const closeButton = modal.querySelector("[data-close]");
    if (closeButton) closeButton.focus();
  };

  const closeProject = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";

    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });

  modal?.querySelectorAll("[data-close]").forEach((element) => {
    element.addEventListener("click", closeProject);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.classList.contains("hidden")) {
      closeProject();
    }
  });

  /* ---------- RunnersClub run demo ---------- */
  const runBtn = document.getElementById("runBtn");
  const runTimer = document.getElementById("runTimer");
  const runnerDot = document.getElementById("runnerDot");
  const runPath = document.getElementById("runPath");

  let seconds = 24 * 60 + 18;
  let running = false;
  let progress = 0.38;
  let intervalId = null;
  let pathLength = 0;

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, "0");
    const remainder = (totalSeconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainder}`;
  };

  const updateRunner = () => {
    if (!runnerDot || !runPath) return;
    if (!pathLength) pathLength = runPath.getTotalLength();
    const point = runPath.getPointAtLength(pathLength * progress);
    runnerDot.setAttribute("cx", point.x);
    runnerDot.setAttribute("cy", point.y);
  };

  const updateTimer = () => {
    if (runTimer) runTimer.textContent = formatTime(seconds);
  };

  const startRun = () => {
    if (running) return;
    running = true;
    seconds = 0;
    progress = 0.05;
    updateTimer();
    updateRunner();

    runBtn.textContent = "Stop run →";
    intervalId = window.setInterval(() => {
      seconds += 1;
      updateTimer();
      progress = Math.min(1, 0.05 + seconds / 900);
      updateRunner();
    }, 1000);
  };

  const stopRun = () => {
    running = false;
    if (intervalId) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
    if (runBtn) runBtn.textContent = "Start run →";
  };

  if (runBtn && runTimer && runnerDot && runPath) {
    updateRunner();
    runBtn.addEventListener("click", () => {
      if (running) stopRun();
      else startRun();
    });
  }
})();