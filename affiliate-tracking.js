/* PickNest affiliate outbound tracking — Batch E, 2026-12-30.
   Drop-in: append to site/script.js (replaces the existing amazon_click block,
   which has no position). No review-page edit needed: existing CTAs already
   carry class "btn-amazon" and rel="nofollow sponsored noopener".
   Future CTAs may add class "aff-link" and data-position="verdict|glance|detail|sticky"
   and data-product="<slug>" — those win over inference.
   Sends to GA4 (gtag) when present and to Vercel Analytics (window.va) when present.
   One key event name: affiliate_click. */
(function () {
  function positionOf(a, index) {
    if (a.dataset.position) return a.dataset.position;
    if (a.closest('.verdict-box')) return 'verdict';
    if (a.closest('.sticky-buy, .sticky-cta')) return 'sticky';
    if (a.closest('.related')) return 'related';
    if (a.closest('table')) return 'glance-table';
    if (a.closest('.card')) return 'card';
    return 'detail-' + index;
  }
  function productOf(a) {
    if (a.dataset.product) return a.dataset.product;
    try {
      var u = new URL(a.href);
      var k = u.searchParams.get('k');
      if (k) return k.replace(/\+/g, ' ').slice(0, 80);
      var m = u.pathname.match(/\/dp\/([A-Z0-9]{10})/);
      if (m) return 'asin:' + m[1];
    } catch (e) {}
    return '';
  }
  function merchantOf(a) {
    try { return new URL(a.href).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }
  document.addEventListener('DOMContentLoaded', function () {
    var links = document.querySelectorAll(
      'a.aff-link, a.btn-amazon, a[rel~="sponsored"]');
    links.forEach(function (a, i) {
      a.addEventListener('click', function () {
        var payload = {
          page_path: location.pathname,
          link_position: positionOf(a, i + 1),
          link_index: i + 1,
          merchant: merchantOf(a),
          product: productOf(a),
          link_url: a.href
        };
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'affiliate_click', payload);
        }
        if (typeof window.va === 'function') {
          window.va('event', { name: 'affiliate_click', data: payload });
        }
      });
    });
  });
})();
