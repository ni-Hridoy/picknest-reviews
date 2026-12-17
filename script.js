
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (item) item.classList.toggle('open');
    });
  });
})();
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href*="amazon."]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (typeof window.va === 'function') {
        window.va('event', { name: 'amazon_click', data: { page: location.pathname, href: a.href } });
      }
    });
  });
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (typeof window.va === 'function' && a.hostname !== location.hostname) {
        window.va('event', { name: 'outbound_click', data: { page: location.pathname, host: a.hostname } });
      }
    });
  });
});
(function () {
  var KEY = 'picknest-cookie-consent';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  function show() {
    var banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML =
      '<p>We use cookies to improve your experience and measure traffic. ' +
      'See our <a href="/privacy">Privacy Policy</a>.</p>' +
      '<div class="cookie-banner-actions">' +
      '<button type="button" class="cookie-accept">Accept</button>' +
      '<button type="button" class="cookie-decline">Decline</button>' +
      '</div>';
    function choose(value) {
      try { localStorage.setItem(KEY, value); } catch (e) {}
      banner.remove();
    }
    banner.querySelector('.cookie-accept').addEventListener('click', function () { choose('accepted'); });
    banner.querySelector('.cookie-decline').addEventListener('click', function () { choose('declined'); });
    document.body.appendChild(banner);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', show);
  } else { show(); }
})();

/* Image fallback: never show a broken-image alt box */
(function(){function fix(img){if(img.dataset.pnFallback)return;img.dataset.pnFallback='1';img.src='/og-image.svg';}
document.querySelectorAll('img').forEach(function(img){if(img.complete&&img.naturalWidth===0&&img.src)fix(img);img.addEventListener('error',function(){fix(img);});});
document.addEventListener('error',function(e){if(e.target&&e.target.tagName==='IMG')fix(e.target);},true);})();
