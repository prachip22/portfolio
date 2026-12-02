// Theme toggle (remembered across pages) + gradient blobs that follow the pointer.
(function () {
  var root = document.documentElement;

  function theme() { return root.classList.contains('t-light') ? 'light' : 'dark'; }

  function syncButtons() {
    var label = theme() === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', label);
    });
  }

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = theme() === 'dark' ? 'light' : 'dark';
      root.className = 't-' + next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncButtons();
    });
  });
  syncButtons();

  // Let the home and About heroes fill exactly the screen space below the header (see mobile.css).
  var header = document.querySelector('.site-nav');
  if (header) {
    var setHeaderH = function () { root.style.setProperty('--header-h', header.offsetHeight + 'px'); };
    setHeaderH();
    window.addEventListener('resize', setHeaderH);
  }

  var r1 = function (n) { return Math.round(n * 10) / 10; };

  document.querySelectorAll('[data-blobs]').forEach(function (el) {
    var init = el.getAttribute('data-init').split(',').map(Number);
    var b3 = el.getAttribute('data-b3').split(',').map(Number);
    var raf = null, idle = null, next = null;

    function apply(x, y) {
      var s = el.style;
      s.setProperty('--b1x', r1(x));
      s.setProperty('--b1y', r1(y));
      s.setProperty('--b2x', r1(100 - x * 0.7));
      s.setProperty('--b2y', r1(90 - y * 0.6));
      s.setProperty('--b3x', r1(b3[0] + (x - 50) * 0.3));
      s.setProperty('--b3y', r1(b3[1] + (y - 50) * 0.25));
    }
    apply(init[0], init[1]);

    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      next = [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100];
      el.classList.add('is-moving');
      clearTimeout(idle);
      idle = setTimeout(function () { el.classList.remove('is-moving'); }, 900);
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = null; apply(next[0], next[1]); });
    });
  });
})();
