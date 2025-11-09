
// Flag that JS is enabled so we can safely run reveal animations
const docEl = document.documentElement;
if (docEl && docEl.classList) {
  docEl.classList.remove('no-js');
  docEl.classList.add('js');
}

// Sticky header shrink on scroll
const header = document.querySelector('.header');
if (header) {
  const onScroll = () => {
    if (window.scrollY > 8) header.classList.add('header--scrolled');
    else header.classList.remove('header--scrolled');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();
}

// Reveal on scroll micro-interaction
const revealEls = document.querySelectorAll('[data-reveal]');
if (revealEls.length) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.1 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    // Browser fallback: just show everything
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
}

// Simple form validation demo (no real submit)
const form = document.getElementById('quote-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    alert('Thank you! We\'ll contact you shortly to book your free estimate.');
    form.reset();
  });
}

// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');
const navOverlay = document.querySelector('[data-nav-overlay]');
const navCloseBtn = document.querySelector('.nav-close');
const closeNav = () => {
  document.body.classList.remove('nav-open');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
};
if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navOverlay?.addEventListener('click', closeNav);
  navCloseBtn?.addEventListener('click', closeNav);
  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });
}
