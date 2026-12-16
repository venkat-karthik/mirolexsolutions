/* Mirolex Solutions — Theme preference & icon toggle */
(function () {
  if (window.__mxThemeInit) return;
  window.__mxThemeInit = true;

  var root = document.documentElement;
  try {
    if (localStorage.getItem('mx-theme') === 'dark') root.dataset.theme = 'dark';
  } catch (e) {}

  var MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';

  var tg = document.getElementById('tg');
  function syncButton() {
    if (!tg) return;
    var dark = root.dataset.theme === 'dark';
    tg.innerHTML = dark ? SUN_SVG : MOON_SVG;
    var lbl = dark ? 'Switch to light mode' : 'Switch to dark mode';
    tg.setAttribute('aria-label', lbl);
    tg.setAttribute('title', lbl);
    tg.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }

  if (tg) {
    tg.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('mx-theme', root.dataset.theme); } catch (e) {}
      syncButton();
      if (window.MirolexNav && window.MirolexNav.check) window.MirolexNav.check();
    });
    syncButton();
  }
})();
