/* =====================================================================
   INSIGHTS.JS
   Page-specific behavior for insights.html.
   Global behaviors (mobile nav, lazy images) come from js/main.js.
   ===================================================================== */
(function () {
  'use strict';

  const VISIBLE_STEP = 6;

  function initFilterChips() {
    const chips = document.querySelectorAll('.insights-filter .chip');
    const cards = document.querySelectorAll('#insightsGrid .card');
    if (!chips.length) return;

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const topic = chip.dataset.topic;
        cards.forEach(card => {
          const match = topic === 'all' || card.dataset.topic === topic;
          card.hidden = !match;
        });
      });
    });
  }

  function initLoadMore() {
    const btn = document.getElementById('loadMoreBtn');
    const grid = document.getElementById('insightsGrid');
    if (!btn || !grid) return;

    let visible = VISIBLE_STEP;
    const cards = Array.from(grid.querySelectorAll('.card'));
    cards.forEach((card, i) => { if (i >= visible) card.hidden = true; });

    btn.addEventListener('click', () => {
      visible += VISIBLE_STEP;
      cards.forEach((card, i) => { if (i < visible) card.hidden = false; });
      if (visible >= cards.length) btn.setAttribute('hidden', '');
    });

    // Initialize pagination as an alternative
    if (window.Site && window.Site.initPagination) {
      // Remove load more button and use pagination instead
      btn.parentElement.remove();
      window.Site.initPagination(grid, 6);
    }
  }

  function initNewsletterForm() {
    const form = document.querySelector('.insights-newsletter form');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const msg = form.querySelector('.nl-msg');
      if (msg) msg.textContent = 'Thank you — you are subscribed.';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFilterChips();
    initLoadMore();
    initNewsletterForm();

    if (window.Site && typeof window.Site.initReveal === 'function') {
      window.Site.initReveal(
        '.insights-hero .hero-inner, .section-head, #insightsGrid .card, .insights-newsletter'
      );
    }
  });
})();
