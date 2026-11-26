(function () {
  'use strict';

  /* ── utils ───────────────────────────────────────────────────────────── */
  function pad(n) { return String(n).padStart(2, '0'); }

  /* ── nav: stuck state + mobile menu ──────────────────────────────────── */
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setMenu(false); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && menu.classList.contains('is-open')) {
        setMenu(false);
      }
    });
  }

  /* ── tape counter (nav + hero timestamp) ─────────────────────────────── */
  var tapeCounter = document.getElementById('tape-counter');
  var heroStamp = document.getElementById('hero-timestamp');
  var started = Date.now();

  function tick() {
    var elapsed = Math.floor((Date.now() - started) / 1000);
    var h = Math.floor(elapsed / 3600);
    var m = Math.floor((elapsed % 3600) / 60);
    var s = elapsed % 60;
    if (tapeCounter) { tapeCounter.textContent = pad(h) + ':' + pad(m) + ':' + pad(s); }
    if (heroStamp) {
      var now = new Date();
      heroStamp.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
    }
  }

  tick();
  setInterval(tick, 1000);

  /* ── scroll spy ──────────────────────────────────────────────────────── */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var toTop = document.getElementById('to-top');

  function setCurrent(id) {
    links.forEach(function (link) {
      link.classList.toggle('is-current', link.getAttribute('href') === '#' + id);
    });
  }

  function onScroll() {
    var y = window.scrollY;
    var atBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 4;

    if (nav) { nav.classList.toggle('is-stuck', y > 40); }
    if (toTop) { toTop.classList.toggle('is-visible', y > window.innerHeight * 0.6); }

    if (atBottom) {
      setCurrent(sections[sections.length - 1].id);
      return;
    }

    var probe = y + window.innerHeight * 0.32;
    var current = sections[0] ? sections[0].id : '';

    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= probe) { current = sections[i].id; }
    }
    setCurrent(current);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ── back to top ─────────────────────────────────────────────────────── */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    });
  }

  /* ── footer year ─────────────────────────────────────────────────────── */
  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }
})();