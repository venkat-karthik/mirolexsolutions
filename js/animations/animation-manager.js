/* Mirolex Solutions — Guarded GSAP ScrollTrigger manager & shared reveal batches */
(function () {
  if (window.__mxAnimInit) return;
  window.__mxAnimInit = true;

  var hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (hasGsap) {
    document.documentElement.classList.add('js');
    gsap.registerPlugin(ScrollTrigger);
    if (history.scrollRestoration) history.scrollRestoration = 'manual';

    var fp = document.querySelector('.fphoto i');
    if (fp && !reduce) {
      gsap.fromTo(fp, { yPercent: -10 }, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.fphoto', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }
  }

  window.MirolexAnim = {
    available: hasGsap,
    reducedMotion: reduce,
    batchReveal: function (selector, opts) {
      opts = opts || {};
      var els = document.querySelectorAll(selector);
      if (!els.length) return;
      var cls = opts.cls || 'rv2';
      els.forEach(function (el) { el.classList.add(cls); });
      if (!hasGsap) return;
      if (reduce) {
        els.forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; });
        return;
      }
      ScrollTrigger.batch('.' + cls, {
        start: opts.start || 'top 99%',
        once: true,
        onEnter: function (b) {
          gsap.to(b, {
            opacity: 1,
            y: 0,
            duration: opts.duration || 0.45,
            stagger: opts.stagger || 0.05,
            ease: opts.ease || 'power2.out',
            overwrite: true
          });
        }
      });
    }
  };
})();
