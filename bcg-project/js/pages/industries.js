/* =====================================================================
   INDUSTRIES.JS
   Page-specific behavior for industries.html.
   Global behaviors (mobile nav, lazy images) come from js/main.js.
   ===================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    if (window.Site && typeof window.Site.initReveal === 'function') {
      window.Site.initReveal(
        '.industries-hero .hero-inner,' +
        '.industries-intro,' +
        '.impact-grid > div,' +
        '.industry-card,' +
        '.industries-cta'
      );
    }
  });
})();
