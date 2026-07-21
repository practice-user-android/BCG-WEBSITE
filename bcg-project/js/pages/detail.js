/* =====================================================================
   DETAIL.JS
   Page-specific JS for every card-detail page (insight-*, industry-*,
   capability-*, case-*). Uses the shared Site.initReveal helper from
   main.js — no page-specific interactions are needed beyond that.
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (window.Site && window.Site.initReveal) {
    window.Site.initReveal('.detail-overview-grid, .approach-item, .detail-quote, .card');
  }
});
