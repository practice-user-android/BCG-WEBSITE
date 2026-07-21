/* =====================================================================
   HOMEPAGE.JS
   Interactions that belong ONLY to index.html (the homepage).
   Loaded AFTER js/main.js — uses window.Site.initReveal() from there.

   RULE: If a page-specific interaction later gets reused on another
   page, move it into main.js (or a shared component script) instead
   of copy-pasting it into that page's own JS file.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- Filter chips ---------- */
  function initFilterChips() {
    const chips = document.querySelectorAll('.filter-chips .chip');
    const cards = document.querySelectorAll('.card, .bento-item, .success-card');

    if (!chips.length || !cards.length) return;

    // Add data-category to cards based on their content
    cards.forEach(card => {
      const tag = card.querySelector('.tag')?.textContent.toLowerCase() || '';
      const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
      
      if (tag.includes('ai') || title.includes('ai')) card.dataset.category = 'technology';
      else if (tag.includes('strategy') || title.includes('strategy')) card.dataset.category = 'strategy';
      else if (tag.includes('sustainability') || title.includes('sustainability') || title.includes('net-zero')) card.dataset.category = 'sustainability';
      else if (tag.includes('transformation') || title.includes('transformation')) card.dataset.category = 'transformation';
      else if (tag.includes('people') || title.includes('people') || title.includes('organization')) card.dataset.category = 'people';
      else card.dataset.category = 'all';
    });

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');

        const filter = chip.textContent.toLowerCase().replace(/ & /g, ' and ').replace(/ &amp; /g, ' and ');
        
        cards.forEach(card => {
          const category = card.dataset.category || 'all';
          
          if (filter === 'all' || category === filter || category === 'all') {
            card.style.display = '';
            card.style.opacity = '0';
            setTimeout(() => card.style.opacity = '1', 50);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Insights carousel ---------- */
  function initCarousel() {
    const carousel = document.getElementById('insightsCarousel');
    if (!carousel) return;

    const cards = carousel.querySelectorAll('.card');
    const prevBtn = document.querySelector('.carousel-controls .round-btn[data-dir="-1"]');
    const nextBtn = document.querySelector('.carousel-controls .round-btn[data-dir="1"]');

    if (!cards.length || !prevBtn || !nextBtn) return;

    // Update button states based on scroll position
    const updateButtonStates = () => {
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      prevBtn.disabled = carousel.scrollLeft <= 0;
      nextBtn.disabled = carousel.scrollLeft >= maxScroll - 1;
    };

    carousel.addEventListener('scroll', updateButtonStates, { passive: true });
    updateButtonStates();

    document.querySelectorAll('.carousel-controls .round-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.dir) || 1;
        const card = carousel.querySelector('.card');
        const step = card ? card.getBoundingClientRect().width + 24 : 320;
        carousel.scrollBy({ left: dir * step, behavior: 'smooth' });
      });
    });

    // Keyboard navigation
    carousel.setAttribute('tabindex', '0');
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevBtn.click();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextBtn.click();
      }
    });
  }

  /* ---------- Newsletter form ---------- */
  function initNewsletterForm() {
    const form = document.querySelector('.newsletter');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const msg = form.querySelector('.nl-msg');
      const btn = form.querySelector('button[type="submit"]');

      // Validate email
      if (!emailInput.value || !window.Site.validateEmail(emailInput.value)) {
        emailInput.classList.add('error');
        if (msg) {
          msg.textContent = 'Please enter a valid email address.';
          msg.style.color = '#dc3545';
        }
        return;
      }

      emailInput.classList.remove('error');

      // Show loading state
      btn.classList.add('loading');
      btn.innerHTML = '<span class="loading-spinner"></span>';
      btn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        btn.classList.remove('loading');
        btn.innerHTML = 'Subscribe';
        btn.disabled = false;
        emailInput.value = '';
        if (msg) {
          msg.textContent = 'Thank you — you are subscribed.';
          msg.style.color = 'var(--green)';
        }
      }, 1500);
    });

    // Clear error on input
    form.querySelector('input[type="email"]').addEventListener('input', function() {
      this.classList.remove('error');
      const msg = form.querySelector('.nl-msg');
      if (msg) msg.textContent = '';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFilterChips();
    initCarousel();
    initNewsletterForm();

    /* Elements on THIS page that should animate in on scroll */
    if (window.Site && window.Site.initReveal) {
      window.Site.initReveal(
        '.hero-inner, .section-head, .card, .assist-body, .assist-media, ' +
        '.bento-item, .location-body, .location-media, .careers-copy, ' +
        '.careers-inset, .thought-body, .thought-media, .impact-grid > div'
      );
    }
  });
})();
