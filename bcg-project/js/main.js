/* =====================================================================
   MAIN.JS
   Global JS — include this on EVERY page (it runs the header nav,
   image lazy-loading, and the reusable reveal-on-scroll engine).

   RULE: Do not put page-specific interactions here (carousel, filter
   chips, forms, etc). Those belong in js/pages/<page-name>.js and
   should call the helpers exported on window.Site below.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- Mobile nav toggle (same header on every page) ---------- */
  function initMobileNav() {
    const menuBtn = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.primary-nav');
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      nav.style.display = open ? 'block' : '';
      if (open) {
        Object.assign(nav.style, {
          position: 'absolute', top: '80px', left: 0, right: 0,
          background: '#fff', padding: '20px 32px',
          borderBottom: '1px solid var(--line)'
        });
        nav.querySelector('ul').style.flexDirection = 'column';
        nav.querySelector('ul').style.gap = '18px';
      } else {
        nav.removeAttribute('style');
      }
    });

    // Mobile dropdown toggle
    document.querySelectorAll('.nav-dropdown-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (window.innerWidth <= 960) {
          e.preventDefault();
          const dropdown = btn.closest('.nav-dropdown');
          const isOpen = dropdown.classList.toggle('open');
          btn.setAttribute('aria-expanded', String(isOpen));
        }
      });
    });
  }

  /* ---------- Desktop dropdown hover/keyboard ---------- */
  function initDropdowns() {
    document.querySelectorAll('.nav-dropdown-btn').forEach(btn => {
      const dropdown = btn.closest('.nav-dropdown');
      const menu = dropdown.querySelector('.nav-dropdown-menu');

      // Keyboard navigation
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const isExpanded = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', String(!isExpanded));
          if (!isExpanded) {
            menu.querySelector('a').focus();
          }
        }
        if (e.key === 'Escape') {
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });

      // Close on escape
      menu.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-dropdown')) {
        document.querySelectorAll('.nav-dropdown-btn').forEach(btn => {
          btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  /* ---------- Reveal-on-scroll engine (generic — any page can use it) ----------
     Usage from a page script:
       Site.initReveal('.hero-inner, .card, .my-section');
  --------------------------------------------------------------------- */
  function initReveal(selector) {
    if (!selector) return;
    const targets = document.querySelectorAll(selector);
    if (!targets.length) return;

    targets.forEach(el => el.classList.add('reveal'));

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      targets.forEach(el => io.observe(el));
    } else {
      targets.forEach(el => el.classList.add('in'));
    }
  }

  /* ---------- Lazy-load images (applies to every page automatically) ---------- */
  function initLazyImages() {
    document.querySelectorAll('img').forEach(img => {
      if (!img.hasAttribute('loading') && !img.classList.contains('hero-bg')) {
        img.setAttribute('loading', 'lazy');
        img.setAttribute('decoding', 'async');
      }
    });
  }

  /* ---------- Back to top button ---------- */
  function initBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(btn);

    const showBtn = () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    };

    window.addEventListener('scroll', showBtn, { passive: true });
    showBtn();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Cookie consent banner ---------- */
  function initCookieBanner() {
    if (localStorage.getItem('cookieConsent')) return;

    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.innerHTML = `
      <div class="container">
        <p>We use cookies to enhance your experience. By continuing, you agree to our use of cookies.</p>
        <div class="cookie-actions">
          <button class="btn btn-primary" id="acceptCookies">Accept</button>
          <button class="btn btn-ghost" id="declineCookies">Decline</button>
        </div>
      </div>
    `;
    document.body.appendChild(banner);

    setTimeout(() => banner.classList.add('show'), 1000);

    document.getElementById('acceptCookies').addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'accepted');
      banner.classList.remove('show');
      setTimeout(() => banner.remove(), 400);
    });

    document.getElementById('declineCookies').addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'declined');
      banner.classList.remove('show');
      setTimeout(() => banner.remove(), 400);
    });
  }

  /* ---------- Form validation helper ---------- */
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm(form) {
    let isValid = true;
    form.querySelectorAll('input[required], textarea[required]').forEach(field => {
      field.classList.remove('error');
      const errorMsg = field.nextElementSibling?.classList.contains('error-msg') ? field.nextElementSibling : null;
      if (errorMsg) errorMsg.style.display = 'none';

      if (!field.value.trim()) {
        field.classList.add('error');
        isValid = false;
      }

      if (field.type === 'email' && field.value && !validateEmail(field.value)) {
        field.classList.add('error');
        isValid = false;
      }
    });
    return isValid;
  }

  /* ---------- Run global behaviors on every page ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initDropdowns();
    initLazyImages();
    initBackToTop();
    initCookieBanner();
  });

  /* ---------- Tab component helper ---------- */
  function initTabs(tabContainer) {
    const tabs = tabContainer.querySelectorAll('.tab-btn');
    const contents = tabContainer.querySelectorAll('.tab-content');

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        contents[index].classList.add('active');
      });

      // Keyboard navigation
      tab.addEventListener('keydown', (e) => {
        const currentIndex = Array.from(tabs).indexOf(tab);
        let nextIndex;

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          nextIndex = (currentIndex + 1) % tabs.length;
          tabs[nextIndex].focus();
          tabs[nextIndex].click();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          tabs[nextIndex].focus();
          tabs[nextIndex].click();
        }
      });
    });
  }

  /* ---------- Pagination helper ---------- */
  function initPagination(container, itemsPerPage = 6) {
    const items = container.querySelectorAll('.card, .role-row, .industry-card');
    const pagination = container.querySelector('.pagination') || document.createElement('div');
    
    if (!items.length) return;

    if (!container.querySelector('.pagination')) {
      pagination.className = 'pagination';
      container.appendChild(pagination);
    }

    const totalPages = Math.ceil(items.length / itemsPerPage);
    let currentPage = 1;

    const renderPagination = () => {
      pagination.innerHTML = '';
      
      // Previous button
      const prevBtn = document.createElement('button');
      prevBtn.innerHTML = '←';
      prevBtn.disabled = currentPage === 1;
      prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
          currentPage--;
          renderPagination();
          showPage(currentPage);
        }
      });
      pagination.appendChild(prevBtn);

      // Page numbers
      for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.textContent = i;
        pageBtn.classList.toggle('active', i === currentPage);
        pageBtn.addEventListener('click', () => {
          currentPage = i;
          renderPagination();
          showPage(currentPage);
        });
        pagination.appendChild(pageBtn);
      }

      // Next button
      const nextBtn = document.createElement('button');
      nextBtn.innerHTML = '→';
      nextBtn.disabled = currentPage === totalPages;
      nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
          currentPage++;
          renderPagination();
          showPage(currentPage);
        }
      });
      pagination.appendChild(nextBtn);
    };

    const showPage = (page) => {
      const start = (page - 1) * itemsPerPage;
      const end = start + itemsPerPage;
      
      items.forEach((item, index) => {
        item.style.display = index >= start && index < end ? '' : 'none';
      });

      // Scroll to top of container
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    renderPagination();
    showPage(1);
  }

  /* ---------- Expose reusable helpers for page-specific scripts ---------- */
  window.Site = window.Site || {};
  window.Site.initReveal = initReveal;
  window.Site.validateForm = validateForm;
  window.Site.validateEmail = validateEmail;
  window.Site.initTabs = initTabs;
  window.Site.initPagination = initPagination;
})();
