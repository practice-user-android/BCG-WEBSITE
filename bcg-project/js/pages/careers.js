/* =====================================================================
   CAREERS.JS
   Page-specific behavior for careers.html.
   Global behaviors (mobile nav, lazy images) come from js/main.js.
   ===================================================================== */
(function () {
  'use strict';

  function initRoleFilter() {
    const chips = document.querySelectorAll('.roles-filter .chip');
    const rows = document.querySelectorAll('#rolesList .role-row');
    if (!chips.length) return;

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const fn = chip.dataset.function;
        rows.forEach(row => {
          row.hidden = !(fn === 'all' || row.dataset.function === fn);
        });
      });
    });

    // Initialize pagination for roles
    if (window.Site && window.Site.initPagination) {
      const rolesList = document.getElementById('rolesList');
      if (rolesList) {
        window.Site.initPagination(rolesList, 4);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initRoleFilter();

    if (window.Site && typeof window.Site.initReveal === 'function') {
      window.Site.initReveal(
        '.careers-hero .hero-inner, .section-head, .culture-item, ' +
        '.benefit-item, .role-row, .testimonial-card, .careers-final-cta'
      );
    }
  });
})();
