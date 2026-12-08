// main.js
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 80);
});

// Мобільне меню (гамбургер)
(() => {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  const overlay = document.getElementById('nav-overlay');
  if (!toggle || !nav || !overlay) return; // на цій сторінці немає nav (напр. session.html)

  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'main-nav');

  function openNav() {
    nav.classList.add('nav-open');
    overlay.classList.add('active');
    toggle.textContent = '✕';
    toggle.setAttribute('aria-expanded', 'true');
  }

  function closeNav() {
    nav.classList.remove('nav-open');
    overlay.classList.remove('active');
    toggle.textContent = '☰';
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    nav.classList.contains('nav-open') ? closeNav() : openNav();
  });

  overlay.addEventListener('click', closeNav);
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
})();

// Плавна поява секцій при скролі
(() => {
  const sections = document.querySelectorAll('section:not(.hero)');
  if (!sections.length) return;

  sections.forEach(s => s.classList.add('reveal'));

  if (!('IntersectionObserver' in window)) {
    // Немає підтримки — просто показуємо одразу, без анімації
    sections.forEach(s => s.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  sections.forEach(s => observer.observe(s));

  // Страховка: якщо спостерігач чомусь не спрацював — через 4 с показуємо все
  setTimeout(() => sections.forEach(s => s.classList.add('revealed')), 4000);
})();

// Клік по лого на головній: плавно нагору, без "#" в адресі
(() => {
  const logo = document.querySelector('a.logo');
  if (!logo) return;
  logo.addEventListener('click', (e) => {
    if (location.pathname === '/' || location.pathname === '/index') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      history.replaceState(null, '', location.pathname + location.search);
    }
  });
})();
