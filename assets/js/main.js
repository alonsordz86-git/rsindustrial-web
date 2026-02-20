"use strict";

/* ==========================================================================   Inicialización de librerías y estados globales   ========================================================================== */

// Activa animaciones de entrada al hacer scroll.
AOS.init({
  duration: 700,
  once: true,
  offset: 60
});

/* ==========================================================================   Navbar dinámica (estilo al hacer scroll)   ========================================================================== */
const navbar = document.getElementById("mainNavbar");

function handleNavbarScroll() {
  if (!navbar) return;
  if (window.scrollY > 24) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", handleNavbarScroll, { passive: true });
handleNavbarScroll();

/* ==========================================================================   Marcar link de navegación activo según sección visible   ========================================================================== */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#mainNavLinks .nav-link");

function setActiveNavLink() {
  let currentId = "";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href")?.replace("#", "");
    link.classList.toggle("active", href === currentId);
  });
}

window.addEventListener("scroll", setActiveNavLink, { passive: true });
setActiveNavLink();

/* ==========================================================================   Contadores animados en sección de indicadores   ========================================================================== */
const counterElements = document.querySelectorAll(".stat-value[data-counter]");

function animateCounter(element, target, duration = 1200) {
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    element.textContent = `${value}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = `${target}+`;
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const targetValue = Number(el.dataset.counter || 0);
      if (targetValue > 0) {
        animateCounter(el, targetValue);
      }

      observer.unobserve(el);
    });
  },
  { threshold: 0.45 }
);

counterElements.forEach((el) => counterObserver.observe(el));

/* ==========================================================================   Año dinámico en footer   ========================================================================== */
const currentYearEl = document.getElementById("currentYear");
if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear().toString();
}
