/* AI Leverage Lab viewing preference. Run in the head, before content paints. */
(function () {
  'use strict';
  var key = 'aileveragelab:theme';
  function apply(theme, persist) {
    var root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'light' ? '#f3f7fc' : '#03090D';
    document.querySelectorAll('[data-lab-static-toggle]').forEach(function (button) {
      button.setAttribute('aria-label', theme === 'light' ? 'Switch to dark viewing mode' : 'Switch to light viewing mode');
      button.title = button.getAttribute('aria-label');
    });
    var schemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (schemeMeta) schemeMeta.content = theme;
    if (persist) { try { localStorage.setItem(key, theme); } catch (_) {} }
    window.dispatchEvent(new Event('lab-theme-change'));
  }
  var saved = 'dark';
  try { var value = localStorage.getItem(key); if (value === 'light' || value === 'dark') saved = value; } catch (_) {}
  apply(saved, false);
  window.addEventListener('storage', function (event) { if (event.key === key) apply(event.newValue === 'light' ? 'light' : 'dark', false); });
  document.addEventListener('DOMContentLoaded', function () {
    apply(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark', false);
    if (document.querySelector('[data-lab-static-toggle]')) {
      document.querySelectorAll('[data-lab-static-toggle]').forEach(function (button) {
        button.addEventListener('click', function () { apply(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light', true); });
      });
    }
  });
})();
