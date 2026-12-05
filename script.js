(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".primary-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const guideTabs = Array.from(document.querySelectorAll("[data-guide-tab]"));
  const guidePanels = Array.from(document.querySelectorAll("[data-guide-panel]"));
  const year = document.getElementById("year");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* Header state ------------------------------------------- */
  const setHeaderState = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  /* Mobile navigation -------------------------------------- */
  const closeNav = () => {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka menu");
    document.body.classList.remove("nav-open");
  };

  const openNav = () => {
    if (!nav || !navToggle) return;
    nav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Tutup menu");
    document.body.classList.add("nav-open");
  };

  navToggle?.addEventListener("click", () => {
    if (nav?.classList.contains("is-open")) {
      closeNav();
    } else {
      openNav();
    }
  });

  navLinks.forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("click", (event) => {
    if (!nav?.classList.contains("is-open")) return;
    if (nav.contains(event.target) || navToggle?.contains(event.target)) return;
    closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) closeNav();
  });

  /* Active section link ------------------------------------ */
  const sectionTargets = [
    { id: "why", link: document.querySelector('.nav-link[href="#why"]') },
    { id: "features", link: document.querySelector('.nav-link[href="#features"]') },
    { id: "download", link: document.querySelector('.nav-link[href="#download"]') },
    { id: "guide", link: document.querySelector('.nav-link[href="#guide"]') },
    { id: "faq", link: document.querySelector('.nav-link[href="#faq"]') },
  ]
    .map((item) => ({ ...item, el: document.getElementById(item.id) }))
    .filter((item) => item.el && item.link);

  const setActiveLink = () => {
    if (!sectionTargets.length) return;

    const marker = window.scrollY + window.innerHeight * 0.34;
    let current = sectionTargets[0];

    sectionTargets.forEach((item) => {
      if (item.el.offsetTop <= marker) current = item;
    });

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      current = sectionTargets[sectionTargets.length - 1];
    }

    navLinks.forEach((link) => link.classList.remove("is-active"));
    current.link.classList.add("is-active");
  };

  setActiveLink();
  window.addEventListener("scroll", setActiveLink, { passive: true });

  /* Guide tabs --------------------------------------------- */
  const activateGuide = (key, focusTab = false) => {
    guideTabs.forEach((tab) => {
      const isActive = tab.dataset.guideTab === key;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      if (isActive && focusTab) tab.focus();
    });

    guidePanels.forEach((panel) => {
      const isActive = panel.dataset.guidePanel === key;
      panel.hidden = !isActive;
    });
  };

  guideTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateGuide(tab.dataset.guideTab));

    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();

      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (index + direction + guideTabs.length) % guideTabs.length;
      activateGuide(guideTabs[nextIndex].dataset.guideTab, true);
    });
  });

  /* Scroll reveal ------------------------------------------ */
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealTargets = [
      ...document.querySelectorAll(
        ".section-head, .record-card, .ranking-card, .feature-heading, .feature-card, .download-head, .download-card, .download-help, .guide-intro, .guide-panels, .faq-intro, .faq-list, .community-card, .final-cta-inner"
      ),
    ];

    revealTargets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 3, 2) * 80}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -42px 0px" }
    );

    revealTargets.forEach((element) => observer.observe(element));
  }
})();
