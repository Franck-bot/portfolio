// =========================
// VA-10 intro sequence
// =========================
const introContent = document.getElementById('introContent');
const kicker = document.getElementById('kickerLine');

setTimeout(() => {
  introContent?.classList.add('show');
  kicker?.classList.add('show');
}, 1800);

// =========================
// VA-12 — panel-grid animation
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const panelGrid = document.querySelector(".panel-grid");
  if (!panelGrid) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        panelGrid.classList.add("show");
        observer.disconnect();
      }
    },
    { threshold: 0.15 }
  );

  observer.observe(panelGrid);
});


// =========================
// MENU BURGER
// =========================
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  nav.classList.toggle('open');
});

// 🔥 Fermer le menu APRÈS un clic sur un lien
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('active');
    nav.classList.remove('open');
  });
});


// =========================
// SMOOTH SCROLL (bonus)
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(e.target.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
