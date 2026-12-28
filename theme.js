// Light/dark theme. Loaded in <head> so the right theme is set before first paint.
(function () {
  var root = document.documentElement, KEY = 'tnc-theme';
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var button = document.querySelector('.theme-toggle');
    if (button) button.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
  }
  function current() { return saved() || (system.matches ? 'dark' : 'light'); }
  apply(current());
  system.addEventListener('change', function () { apply(current()); });

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-theme'));
    document.querySelector('.theme-toggle').addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: applies to this page only */ }
      apply(next);
    });

    var menu = document.querySelector('.menu-toggle'), nav = document.getElementById('nav');
    function setMenu(open) {
      nav.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      if (open) nav.querySelector('a').focus({ preventScroll: true });
    }
    menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !menu.contains(e.target)) setMenu(false);
    });
    document.addEventListener('focusin', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== menu) setMenu(false);
    });
    window.matchMedia('(max-width: 1000px)').addEventListener('change', function () { setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
    });
  });
})();
