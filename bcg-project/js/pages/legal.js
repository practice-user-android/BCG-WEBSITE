/* =====================================================================
   LEGAL.JS
   Shared page-specific behavior for privacy.html, terms.html, cookies.html.
   Global behaviors (mobile nav, lazy images) come from js/main.js.
   ===================================================================== */
(function () {
  'use strict';

  function initScrollSpy() {
    const links = document.querySelectorAll('.legal-nav a');
    const sections = document.querySelectorAll('.legal-section');
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.legal-nav a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(s => io.observe(s));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollSpy();
    if (window.Site && typeof window.Site.initReveal === 'function') {
      window.Site.initReveal('.legal-hero .container, .legal-layout');
    }
  });
})();
