/* Mirolex Solutions — Lifecycle manager: visibilitychange, bfcache pageshow, fonts.ready, debounced resize, lazy below-fold backgrounds */
(function () {
  if (window.__mxLifecycleInit) return;
  window.__mxLifecycleInit = true;

  /* Progressive lazy-load for below-fold background elements marked data-bg-var */
  (function () {
    var lazyEls = document.querySelectorAll('[data-bg-var]');
    if (!lazyEls.length) return;
    function applyBg(el) {
      var v = el.getAttribute('data-bg-var');
      if (v) {
        el.style.backgroundImage = 'var(--' + v + ')';
        el.removeAttribute('data-bg-var');
      }
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            applyBg(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '800px 0px' });
      lazyEls.forEach(function (el) { io.observe(el); });
    } else {
      lazyEls.forEach(applyBg);
    }
  })();

  var hooks = [];
  var initialized = false;
  var wasHidden = false;
  var resizeTimer;

  function runRefresh(full) {
    if (typeof ScrollTrigger !== 'undefined') {
      if (full) {
        hooks.forEach(function (fn) { try { fn('refresh'); } catch (e) {} });
      } else {
        ScrollTrigger.refresh();
      }
    }
    if (window.MirolexNav && window.MirolexNav.check) window.MirolexNav.check();
  }

  function init() {
    if (initialized) return;
    initialized = true;
    hooks.forEach(function (fn) { try { fn('init'); } catch (e) {} });
    runRefresh(true);
  }

  window.MirolexLifecycle = {
    register: function (fn) {
      if (typeof fn === 'function') hooks.push(fn);
    }
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      if (!initialized) init();
      else if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    });
  }

  window.addEventListener('load', function () {
    if (!initialized) init();
    else runRefresh(true);
  });

  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    document.documentElement.style.setProperty('--anim-state', 'running');
    if (typeof gsap !== 'undefined') gsap.globalTimeline.resume();
    document.querySelectorAll('.rv,.rv2').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.98) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    });
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh(true);
      ScrollTrigger.update();
    }
    if (window.MirolexNav && window.MirolexNav.check) window.MirolexNav.check();
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      wasHidden = true;
      document.documentElement.style.setProperty('--anim-state', 'paused');
      if (typeof gsap !== 'undefined') gsap.globalTimeline.pause();
    } else {
      document.documentElement.style.setProperty('--anim-state', 'running');
      if (typeof gsap !== 'undefined') gsap.globalTimeline.resume();
      if (wasHidden) {
        wasHidden = false;
        requestAnimationFrame(function () { runRefresh(false); });
      }
    }
  });

  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { runRefresh(true); }, 150);
  });
})();
