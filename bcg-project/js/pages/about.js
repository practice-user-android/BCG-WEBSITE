/* =====================================================================
   ABOUT.JS
   Page-specific behavior for about.html.
   Global behaviors (mobile nav, lazy images) come from js/main.js.
   ===================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    /* Reveal-on-scroll for About sections — reuses the shared engine. */
    if (window.Site && typeof window.Site.initReveal === 'function') {
      window.Site.initReveal(
        '.about-hero .hero-inner,' +
        '.story-body, .story-media,' +
        '.mvv-card,' +
        '.impact-grid > div,' +
        '.leadership-media, .leadership-body,' +
        '.value-item,' +
        '.how-we-work .assist-body, .how-we-work .assist-media,' +
        '.industry,' +
        '.cap-card,' +
        '.location-body, .location-media,' +
        '.why-item,' +
        '.success-card,' +
        '.careers-copy, .careers-inset,' +
        '.final-cta-inner'
      );
    }

    /* Accordion: keep behavior identical to homepage — only one open at a time. */
    const items = document.querySelectorAll('.how-we-work .accordion details');
    items.forEach(d => {
      d.addEventListener('toggle', () => {
        if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
      });
    });

    /* Contact form (Final CTA section) — client-side validation + confirmation. */
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const msg = form.querySelector('.cf-msg');
        const btn = form.querySelector('button[type="submit"]');
        
        // Validate using global helper
        if (!window.Site.validateForm(form)) {
          if (msg) {
            msg.textContent = 'Please fill in all required fields with valid information.';
            msg.style.color = '#dc3545';
          }
          return;
        }

        // Show loading state
        btn.classList.add('loading');
        btn.innerHTML = '<span class="loading-spinner"></span>';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
          btn.classList.remove('loading');
          btn.innerHTML = 'Talk to BCG →';
          btn.disabled = false;
          
          const nameField = form.querySelector('input[name="name"]');
          const firstName = nameField && nameField.value.trim().split(' ')[0];
          if (msg) {
            msg.textContent = firstName
              ? `Thanks, ${firstName} — a member of our team will be in touch shortly.`
              : 'Thanks — a member of our team will be in touch shortly.';
            msg.style.color = 'var(--green)';
            msg.classList.add('show');
          }
          form.reset();
        }, 1500);
      });

      // Clear errors on input
      form.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('input', function() {
          this.classList.remove('error');
          const msg = form.querySelector('.cf-msg');
          if (msg) {
            msg.textContent = '';
            msg.classList.remove('show');
          }
        });
      });
    }
  });
})();
