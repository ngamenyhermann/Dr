/* ============================================================
   SCRIPT.JS — Main JavaScript
   Dr. François Nguilla Kooh — Portfolio Website
   ============================================================ */

/* ---- State ---- */
let currentLang  = localStorage.getItem("lang")  || "fr";
let currentTheme = localStorage.getItem("theme") || "light";

/* ============================================================
   PRELOADER
   ============================================================ */
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  setTimeout(() => {
    preloader.classList.add("fade-out");
    setTimeout(() => preloader.remove(), 700);
  }, 1800);
});

/* ============================================================
   THEME
   ============================================================ */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  currentTheme = theme;
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.innerHTML = theme === "dark"
    ? '<i class="bi bi-sun-fill"></i>'
    : '<i class="bi bi-moon-stars-fill"></i>';
}

function toggleTheme() {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
}

/* ============================================================
   LANGUAGE
   ============================================================ */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.setAttribute("lang", lang);

  /* Update all [data-i18n] elements */
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const val = translations[lang][key];
    if (val !== undefined) el.textContent = val;
  });

  /* Update lang toggle button label */
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = lang === "fr" ? "EN" : "FR";

  /* Re-init typed if available */
  if (window._typedInstance) {
    window._typedInstance.destroy();
    initTyped();
  }
}

function toggleLang() {
  applyLang(currentLang === "fr" ? "en" : "fr");
}

/* ============================================================
   TYPED.JS
   ============================================================ */
function initTyped() {
  const el = document.getElementById("typed-text");
  if (!el || typeof Typed === "undefined") return;
  const strings = translations[currentLang].hero_typed;
  window._typedInstance = new Typed("#typed-text", {
    strings:       strings,
    typeSpeed:     60,
    backSpeed:     35,
    backDelay:     2000,
    loop:          true,
    smartBackspace:true
  });
}

/* ============================================================
   NAVBAR — Scroll & Mobile Toggle
   ============================================================ */
function initNavbar() {
  const navbar  = document.getElementById("mainNavbar");
  const toggler = document.getElementById("navToggler");
  const collapse= document.getElementById("navCollapse");

  /* Shrink on scroll */
  window.addEventListener("scroll", () => {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  /* Close nav on link click (mobile) */
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (collapse && collapse.classList.contains("show")) {
        toggler && toggler.click();
      }
    });
  });

  /* Active section highlighting */
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    let scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const sTop = section.offsetTop;
      const sH   = section.offsetHeight;
      const sId  = section.getAttribute("id");
      const link  = document.querySelector(`.nav-link[href="#${sId}"]`);
      if (link) {
        if (scrollY >= sTop && scrollY < sTop + sH) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      }
    });
  });
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: "smooth"
      });
    });
  });
}

/* ============================================================
   BACK-TO-TOP
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ============================================================
   AOS INIT
   ============================================================ */
function initAOS() {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      easing:   "ease-out-cubic",
      once:     true,
      offset:   80
    });
  }
}

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
function animateCounters() {
  const counters = document.querySelectorAll(".counter-num");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = +el.getAttribute("data-target");
      const duration = 1800;
      const step   = target / (duration / 16);
      let current  = 0;
      const timer  = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target + (el.getAttribute("data-suffix") || "");
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current) + (el.getAttribute("data-suffix") || "");
        }
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

/* ============================================================
   LIGHTBOX (simple)
   ============================================================ */
function initLightbox() {
  const overlay = document.getElementById("lightboxOverlay");
  const img     = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  const close   = document.getElementById("lightboxClose");
  if (!overlay) return;

  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      const src  = item.querySelector("img").getAttribute("src");
      const cap  = item.querySelector(".gallery-caption")?.textContent || "";
      img.setAttribute("src", src);
      caption.textContent = cap;
      overlay.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  close && close.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", e => {
    if (e.target === overlay) closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });
}

/* ============================================================
   PARALLAX HERO
   ============================================================ */
function initParallax() {
  const hero = document.getElementById("hero");
  if (!hero) return;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    hero.style.backgroundPositionY = `calc(50% + ${y * 0.4}px)`;
  });
}

function handleResize() {
  if (window.innerWidth <= 768) {
    document.body.style.overflowX = "hidden";
    const hero = document.getElementById("hero");
    if (hero) {
      hero.style.backgroundAttachment = "scroll";
      hero.style.backgroundPosition = "center";
    }
  }
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  applyLang(currentLang);
  initNavbar();
  initSmoothScroll();
  initBackToTop();
  initAOS();
  initTyped();
  animateCounters();
  initLightbox();
  initParallax();

  handleResize();
  window.addEventListener("resize", handleResize);
  window.addEventListener("orientationchange", () => {
    setTimeout(handleResize, 100);
  });

  /* Theme toggle */
  const themeBtn = document.getElementById("themeToggle");
  themeBtn && themeBtn.addEventListener("click", toggleTheme);

  /* Lang toggle */
  const langBtn = document.getElementById("langToggle");
  langBtn && langBtn.addEventListener("click", toggleLang);
});
