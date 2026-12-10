/* Meta Pixel: page views, scroll depth, contact intent and form completion.
   PIXEL_ID is the dataset ID from Meta Events Manager. With no ID set, nothing loads. */
(function () {
  var PIXEL_ID = '1563593082404077';
  if (!PIXEL_ID) return;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');

  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  if (page === '') page = 'index';

  // Once per browser tab session, so a reload does not count twice.
  function once(key, fn) {
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch (e) { /* storage unavailable: still send */ }
    fn();
  }

  if (page === 'services') {
    fbq('track', 'ViewContent', { content_name: 'services' });
  }

  if (page === 'contact') {
    if (location.search.indexOf('sent=1') > -1) {
      once('tb_lead', function () { fbq('track', 'Lead', { content_name: 'contact_form' }); });
    } else {
      fbq('track', 'Contact');
    }
  }

  // Scroll depth: 50% and 90% of the page, once each per page view.
  var marks = [50, 90], fired = {};
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    var pct = (window.pageYOffset || doc.scrollTop) / max * 100;
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (pct >= m && !fired[m]) {
        fired[m] = true;
        fbq('trackCustom', 'Scroll' + m, { page: page });
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Clicks on any link that leads to the contact page.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if ((a.getAttribute('href') || '').indexOf('contact.html') === 0) {
      fbq('trackCustom', 'ContactClick', { page: page });
    }
  });
})();
