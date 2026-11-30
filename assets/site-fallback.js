/* Keeps the menu and the expandable sections working when the page is served
   outside Google Sites, where Google's own page script cannot start. */
(function () {
  function ready() {
    var topNav = document.getElementById('WDxLfe');
    // Google's script makes the top menu visible once it has started.
    if (window.__gsFallbackDone) return; window.__gsFallbackDone = true;
    document.documentElement.classList.add('gs-fallback');
    if (topNav) { topNav.style.visibility = 'visible'; topNav.dataset.fallback = '1'; }

    // Expandable sections (Services list, FAQs)
    document.querySelectorAll('.qUO6Ue').forEach(function (box) {
      var head = box.querySelector('.oKdM2c');
      if (!head) return;
      head.style.cursor = 'pointer';
      head.addEventListener('click', function (e) {
        if (e.target.closest('a[href]:not([role=button])')) return;
        var open = box.classList.toggle('vhaaFf') === false;
        box.querySelectorAll('[aria-expanded]').forEach(function (b) {
          if (b.getAttribute('role') === 'button') b.setAttribute('aria-expanded', b.classList.contains('zGbri') ? String(open) : String(!open));
        });
      });
    });

    // Picture gallery carousels
    document.querySelectorAll('.mr3rhf').forEach(function (car) {
      var slides = [].slice.call(car.querySelectorAll('.nQBJnb'));
      if (slides.length < 2) return;
      var dots = [].slice.call(car.querySelectorAll('[jsname=VeXVo]'));
      if (dots.length !== slides.length) dots = null;
      else dots.forEach(function (d) { d.classList.remove('qIwn1b', 'kshb5', 'iBBDgd'); });
      var cur = 0;
      function show(i) {
        cur = (i + slides.length) % slides.length;
        slides.forEach(function (sl, k) { sl.style.zIndex = k === cur ? '1' : '0'; sl.style.opacity = k === cur ? '1' : '0'; sl.style.transition = 'opacity .6s'; });
        if (dots) dots.forEach(function (d, k) { d.classList.toggle('CbiMKe', k === cur); });
      }
      var prev = car.querySelector('[jsname=VfNHU]'), next = car.querySelector('[jsname=OCpkoe]');
      if (prev) prev.addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
      if (next) next.addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
      if (dots) dots.forEach(function (d, k) { d.style.cursor = 'pointer'; d.addEventListener('click', function () { show(k); }); });
      var x0 = null;
      car.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      car.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
      car.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
      show(0);
    });

    // Header: solid background once the page is scrolled (as on Google Sites)
    var bar = document.querySelector('.fktJzd.fOU46b');
    if (bar) {
      var onScroll = function () { bar.classList.toggle('fOU46b', window.scrollY < 10); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }

    // Phone menu (hamburger)
    var burger = document.getElementById('s9iPrd');
    var side = document.getElementById('yuynLe');
    if (burger && side) {
      var shade = document.createElement('div');
      shade.className = 'gs-fallback-shade';
      document.body.appendChild(shade);
      function setOpen(o) {
        side.classList.toggle('gs-fallback-open', o);
        shade.classList.toggle('gs-fallback-open', o);
        burger.setAttribute('aria-expanded', String(o));
      }
      burger.addEventListener('click', function () { setOpen(!side.classList.contains('gs-fallback-open')); });
      burger.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); burger.click(); } });
      shade.addEventListener('click', function () { setOpen(false); });
    }
  }
  if (document.readyState !== 'loading') ready();
  else document.addEventListener('DOMContentLoaded', function () { ready(); });
})();
