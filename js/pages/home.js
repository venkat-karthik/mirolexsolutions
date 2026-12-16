/* Mirolex Solutions — Homepage timelines & route map controller (index.html) */
(function () {
  if (!window.MirolexAnim || !window.MirolexAnim.available) return;

  var reduce = window.MirolexAnim.reducedMotion;
  var mob = innerWidth <= 800;
  var wide = !mob;

  /* Capture reload position cleanly and measure pins from scrollY=0 */
  var savedReloadY = window.scrollY || 0;
  if (savedReloadY > 0) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

  /* Wrap Story H2 words for scrub lighting */
  var h2 = document.querySelector('#story h2');
  if (h2) {
    h2.innerHTML = h2.textContent.split(' ').map(function (w) {
      return '<span class="w">' + w + '</span>';
    }).join(' ');
  }

  /* ── Hero Timeline ─────────────────────────────────────────────────── */
  gsap.set('.l i', { yPercent: 118 });
  gsap.set('.hbar', { scaleX: 0 });
  gsap.set('.hsub', { opacity: 0, y: 24 });
  gsap.set('.hm', { opacity: 1 });

  if (!mob && !reduce) {
    gsap.timeline({
      scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=130%', scrub: 1.1, pin: true, anticipatePin: 1 },
      defaults: { ease: 'none' }
    })
      .to('.hcopy', { y: -90, opacity: 0, duration: 0.32 }, 0)
      .to('.hc', { y: function (i) { return -innerHeight * (0.48 + i * 0.16); }, rotation: function (i) { return i % 2 ? 8 : -8; }, duration: 0.65 }, 0.04)
      .to('.hsky,.hsun', { scale: 1.16, duration: 1.15 }, 0)
      .to('.cf2', { yPercent: 20, duration: 0.75 }, 0.08)
      .to('.cb', { yPercent: -22, duration: 0.85 }, 0.08)
      .to('.l i', { yPercent: 0, stagger: 0.04, duration: 0.24, ease: 'power3.out' }, 0.36)
      .to('.hbar', { scaleX: 1, duration: 0.2 }, 0.68)
      .to('.hsub', { opacity: 1, y: 0, duration: 0.22 }, 0.76)
      .to({}, { duration: 0.28 });
  } else if (!reduce) {
    gsap.set('.hcopy', { opacity: 1, y: 0 });
    gsap.set('.hero-cards .hc', { opacity: 1 });
    gsap.timeline({ scrollTrigger: { trigger: '.hm', start: 'top 55%', end: 'top 22%', scrub: 0.6 }, defaults: { ease: 'none' } })
      .to('.l i', { yPercent: 0, stagger: 0.04, duration: 0.35, ease: 'power3.out' }, 0)
      .to('.hbar', { scaleX: 1, duration: 0.3 }, 0.25)
      .to('.hsub', { opacity: 1, y: 0, duration: 0.3 }, 0.35);
  } else {
    gsap.set('.hcopy', { opacity: 1, y: 0 });
    gsap.set('.l i', { yPercent: 0 });
    gsap.set('.hbar', { scaleX: 1 });
    gsap.set('.hsub', { opacity: 1, y: 0 });
  }

  /* ── Story Timeline ────────────────────────────────────────────────── */
  if (!mob && !reduce) {
    gsap.timeline({
      scrollTrigger: { trigger: '#story', start: 'top top', end: '+=125%', scrub: 1.1, pin: true, anticipatePin: 1 },
      defaults: { ease: 'none' }
    })
      .fromTo('.w', { opacity: 0.12 }, { opacity: 1, stagger: 0.08, duration: 0.35 }, 0)
      .fromTo('.door', { x: '110vw' }, { x: 0, stagger: 0.16, duration: 0.5 }, 0.1)
      .fromTo('.door i', { xPercent: 12 }, { xPercent: -12, duration: 1.1 }, 0)
      .fromTo('#story p', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.72)
      .to({}, { duration: 0.3 });
  } else if (!reduce) {
    gsap.timeline({ scrollTrigger: { trigger: '#story', start: 'top 86%', end: 'center 42%', scrub: 0.7 }, defaults: { ease: 'none' } })
      .fromTo('.w', { opacity: 0.18 }, { opacity: 1, stagger: 0.06, duration: 0.35 }, 0)
      .fromTo('.door', { y: 34, opacity: 0.2 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.45 }, 0.08)
      .fromTo('.door i', { yPercent: -8 }, { yPercent: 8, duration: 0.9 }, 0)
      .fromTo('#story p', { opacity: 0.15, y: 22 }, { opacity: 1, y: 0, duration: 0.35 }, 0.45);
  }

  /* ── Flow Timeline ─────────────────────────────────────────────────── */
  if (!reduce) {
    if (wide) {
      var fs = gsap.timeline({ scrollTrigger: { trigger: '.fl', start: 'top 72%', end: 'bottom 42%', scrub: 0.8 }, defaults: { ease: 'none' } });
      fs.to('.ln i', { scaleX: 1, duration: 1 }, 0).to('.ln u', { left: 'calc(100% - 22px)', duration: 1 }, 0);
      gsap.utils.toArray('.stp div').forEach(function (d, i) { fs.to(d, { opacity: 1, duration: 0.15 }, i * 0.3); });
    } else {
      var fsMob = gsap.timeline({ scrollTrigger: { trigger: '.fl', start: 'top 76%', end: 'bottom 55%', scrub: 0.7 }, defaults: { ease: 'none' } });
      fsMob.to('.ln i', { scaleY: 1, duration: 1 }, 0).to('.ln u', { top: 'calc(100% - 22px)', duration: 1 }, 0);
      gsap.set('.stp > div', { opacity: 1 });
    }
  } else {
    gsap.set('.stp > div', { opacity: 1 });
  }

  /* ── Route Map Timeline ────────────────────────────────────────────── */
  var mi = document.querySelector('.mapin');
  var desktopLay = null;
  if (mi) {
    var PT = { 'in': [2640, 740], ar: [1194, 1356], my: [2895, 905], ov: [1950, 800] };
    var ci = gsap.utils.toArray('.ci');

    if (!mob && !reduce) {
      desktopLay = function () {
        var W = innerWidth;
        mi.style.width = W + 'px';
        mi.style.top = ((innerHeight - W * 1693 / 3840) / 2) + 'px';
      };
      desktopLay();

      function foc(k, s) {
        var W = innerWidth, H = W * 1693 / 3840, off = (innerHeight - H) / 2, p = PT[k];
        return { x: W / 2 - p[0] / 3840 * W * s, y: innerHeight * 0.42 - off - p[1] / 1693 * H * s, scale: s };
      }
      function cam(k, s) {
        return { x: function () { return foc(k, s).x; }, y: function () { return foc(k, s).y; }, scale: function () { return foc(k, s).scale; } };
      }

      var c0 = foc('in', 2.4);
      gsap.set(mi, { x: c0.x, y: c0.y, scale: c0.scale });
      gsap.set('.rt', { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set('.pt', { opacity: 0 });
      if (ci[0]) gsap.set(ci[0], { opacity: 1 });

      var act = false, flows = [];
      var rt = gsap.timeline({
        scrollTrigger: {
          trigger: '#route',
          start: 'top top',
          end: '+=240%',
          scrub: 1.1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: function () {
            desktopLay();
            if (!rt.scrollTrigger || rt.scrollTrigger.progress === 0) {
              var base = foc('in', 2.4);
              gsap.set(mi, { x: base.x, y: base.y, scale: base.scale });
            }
          },
          onToggle: function (s) {
            act = s.isActive;
            if (act) requestAnimationFrame(tick);
          }
        },
        defaults: { ease: 'none' }
      });

      function draw(sel, s, d) {
        var el = document.querySelector(sel);
        if (!el) return;
        var o = { v: 0 }, len = el.getTotalLength();
        rt.to(o, { v: 1, duration: d, onUpdate: function () { el.style.strokeDashoffset = 1 - o.v; } }, s);
        var col = el.classList.contains('rb') ? '#2fd6a4' : '#ff9a3c';
        for (var i = 0; i < 2; i++) {
          var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          c.setAttribute('r', 9);
          c.setAttribute('fill', col);
          c.setAttribute('opacity', 0);
          document.getElementById('pg').appendChild(c);
          flows.push({ el: el, o: o, c: c, len: len, ph: i * 0.5 + Math.random() * 0.2 });
        }
      }
      function cap(i, s, e) {
        if (i > 0 && ci[i]) rt.fromTo(ci[i], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3 }, s);
        if (i < ci.length - 1 && ci[i]) rt.to(ci[i], { opacity: 0, duration: 0.25 }, e);
      }
      function pt(n, s) { rt.to('.pt[data-p="' + n + '"]', { opacity: 1, duration: 0.2 }, s); }

      rt.to('.pt[data-p="0"]', { opacity: 1, duration: 0.2 }, 0);
      cap(0, 0, 0.6);
      rt.fromTo(mi, cam('in', 2.4), Object.assign({ duration: 1.3, ease: 'power2.inOut' }, cam('ar', 1.7)), 0.7);
      draw('.ba.ra', 0.7, 1.0); draw('.ba.rb', 1.0, 1.0); pt(1, 1.6); cap(1, 1.5, 2.5);
      rt.to(mi, Object.assign({ duration: 1.1, ease: 'power2.inOut' }, cam('my', 2.3)), 2.7);
      draw('.my.ra', 2.8, 0.8); draw('.my.rb', 3.0, 0.8); pt(2, 3.4); cap(2, 3.4, 4.3);
      rt.to(mi, Object.assign({ duration: 1.3, ease: 'power2.inOut' }, cam('ov', 1)), 4.4);
      draw('.ca.ra', 4.6, 0.8); draw('.ca.rb', 4.8, 0.8); pt(3, 5.2); cap(3, 5.2, 99);
      rt.to({}, { duration: 0.6 });
      rt.to('#h-in', { opacity: 1, duration: 0.4 }, 0.05);
      rt.to('#h-ar', { opacity: 1, duration: 0.5 }, 1.4);
      rt.to('#h-my', { opacity: 1, duration: 0.5 }, 3.3);
      rt.to('#h-ca', { opacity: 1, duration: 0.5 }, 5.1);

      function tick(ts) {
        flows.forEach(function (f) {
          var v = f.o.v;
          if (v < 0.03) { f.c.setAttribute('opacity', 0); return; }
          var t = ((ts / 3600) + f.ph) % 1;
          var p = f.el.getPointAtLength(t * v * f.len);
          f.c.setAttribute('cx', p.x);
          f.c.setAttribute('cy', p.y);
          f.c.setAttribute('opacity', Math.min(1, Math.sin(t * Math.PI) * 1.6));
        });
        if (act) requestAnimationFrame(tick);
      }
    } else if (!reduce) {
      gsap.set(mi, { clearProps: 'transform,width,top' });
      gsap.set('.rt', { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set('.pt,.hlr', { opacity: 0 });
      gsap.set('.ci', { opacity: 1, y: 0 });

      var actM = false, flowsM = [];
      var rtM = gsap.timeline({
        scrollTrigger: {
          trigger: mi,
          start: 'top 82%',
          end: 'bottom 28%',
          scrub: 0.8,
          onToggle: function (s) {
            actM = s.isActive;
            if (actM) requestAnimationFrame(tickM);
          }
        },
        defaults: { ease: 'none' }
      });

      function drawM(sel, s, d) {
        var el = document.querySelector(sel);
        if (!el) return;
        var o = { v: 0 }, len = el.getTotalLength();
        rtM.to(o, { v: 1, duration: d, onUpdate: function () { el.style.strokeDashoffset = 1 - o.v; } }, s);
        var col = el.classList.contains('rb') ? '#2fd6a4' : '#ff9a3c';
        for (var i = 0; i < 2; i++) {
          var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          c.setAttribute('r', 10);
          c.setAttribute('fill', col);
          c.setAttribute('opacity', 0);
          document.getElementById('pg').appendChild(c);
          flowsM.push({ el: el, o: o, c: c, len: len, ph: i * 0.5 + Math.random() * 0.2 });
        }
      }
      rtM.to('#h-in,.pt[data-p="0"]', { opacity: 1, duration: 0.2 }, 0);
      drawM('.ba.ra', 0.08, 0.35); drawM('.ba.rb', 0.15, 0.35); rtM.to('#h-ar,.pt[data-p="1"]', { opacity: 1, duration: 0.2 }, 0.28);
      drawM('.my.ra', 0.38, 0.3); drawM('.my.rb', 0.45, 0.3); rtM.to('#h-my,.pt[data-p="2"]', { opacity: 1, duration: 0.2 }, 0.55);
      drawM('.ca.ra', 0.62, 0.3); drawM('.ca.rb', 0.68, 0.3); rtM.to('#h-ca,.pt[data-p="3"]', { opacity: 1, duration: 0.2 }, 0.8);

      function tickM(ts) {
        flowsM.forEach(function (f) {
          var v = f.o.v;
          if (v < 0.03) { f.c.setAttribute('opacity', 0); return; }
          var t = ((ts / 3600) + f.ph) % 1;
          var p = f.el.getPointAtLength(t * v * f.len);
          f.c.setAttribute('cx', p.x);
          f.c.setAttribute('cy', p.y);
          f.c.setAttribute('opacity', Math.min(1, Math.sin(t * Math.PI) * 1.6));
        });
        if (actM) requestAnimationFrame(tickM);
      }
      gsap.utils.toArray('.ci').forEach(function (c) {
        gsap.fromTo(c, { opacity: 0.3, y: 16 }, {
          opacity: 1, y: 0, ease: 'none',
          scrollTrigger: { trigger: c, start: 'top 88%', end: 'top 62%', scrub: 0.5 }
        });
      });
    } else {
      gsap.set(mi, { clearProps: 'transform,width,top' });
      gsap.set('.rt', { strokeDasharray: 'none', strokeDashoffset: 0 });
      gsap.set('.pt,.hlr,.ci', { opacity: 1, y: 0 });
    }
  }

  /* ── Service Rows Wipe & Card Parallax ─────────────────────────────── */
  if (!reduce) {
    gsap.utils.toArray('.row').forEach(function (r) {
      var bg = r.querySelector('.bg');
      if (bg) {
        gsap.fromTo(bg, { clipPath: 'inset(0 0 100% 0)' }, {
          clipPath: 'inset(0 0 0% 0)',
          ease: 'none',
          scrollTrigger: { trigger: r, start: 'top 88%', end: 'top 42%', scrub: 0.7 }
        });
      }
      var tx = r.querySelectorAll('p, h3');
      if (tx.length) {
        gsap.fromTo(tx, { opacity: 0.18, y: 22 }, {
          opacity: 1, y: 0, ease: 'none',
          scrollTrigger: { trigger: r, start: 'top 86%', end: 'top 56%', scrub: 0.6 }
        });
      }
    });
    gsap.utils.toArray('.card i').forEach(function (i) {
      gsap.fromTo(i, { yPercent: -10 }, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: i.parentNode, start: 'top bottom', end: 'bottom top', scrub: 0.5 }
      });
    });
  }

  /* ── Work Card Parallax ────────────────────────────────────────────── */
  gsap.utils.toArray('.post .ph i').forEach(function (i) {
    gsap.fromTo(i, { yPercent: -9 }, {
      yPercent: 9,
      ease: 'none',
      scrollTrigger: { trigger: i.parentNode, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* ── Shared Batch Reveals ──────────────────────────────────────────── */
  window.MirolexAnim.batchReveal('#clarity h2,.cl2>div,#how h2,#cards h2,#flow h2,#work h2,.post', {
    cls: 'rv',
    start: 'top 90%',
    duration: 0.9,
    stagger: 0.12,
    ease: 'power3.out'
  });
  window.MirolexAnim.batchReveal('.intro-copy,.intro-pillar,.mp-card,.nl-card', {
    cls: 'rv2',
    start: 'top 92%',
    duration: 0.9,
    stagger: 0.1,
    ease: 'power3.out'
  });

  /* ── Background Ambient Transitions ────────────────────────────────── */
  function bgShift(sel, o, tr, s, e, late) {
    var v = { opacity: o, ease: 'none', scrollTrigger: { trigger: tr, start: s, end: e, scrub: 0.7 } };
    if (late) v.immediateRender = false;
    gsap.to(sel, v);
  }
  bgShift('#bgfx .b1', 0, '#flow', 'top 70%', 'bottom 40%');
  bgShift('#bgfx .b2', 1, '#flow', 'top 70%', 'bottom 40%');
  bgShift('#bgfx .shade', 0.48, '#intro', 'top 75%', 'top 20%');
  bgShift('#bgfx .shade', 0.62, '#story', 'top 95%', 'top 30%', true);
  bgShift('#bgfx .shade', 0.58, '#markets-preview', 'top 90%', 'top 30%', true);
  bgShift('#bgfx .shade', 0.56, '#work', 'top 90%', 'top 30%', true);


  /* ── Mobile Swipe Dots for Route & Global Footprint Sliders ────────── */
  function initSwipeDots(trackSel, cardSel, dotsId, label) {
    var track = document.querySelector(trackSel);
    var dotsEl = document.getElementById(dotsId);
    if (!track || !dotsEl) return;
    var cards = Array.prototype.slice.call(track.querySelectorAll(cardSel));
    if (!cards.length) return;
    var dots = [];
    cards.forEach(function (card, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swipe-dot' + (idx === 0 ? ' is-active' : '');
      b.setAttribute('aria-label', 'Show ' + label + ' ' + (idx + 1) + ' of ' + cards.length);
      b.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
      });
      dotsEl.appendChild(b);
      dots.push(b);
    });
    function sync() {
      var sl = track.scrollLeft;
      var best = 0;
      var bestD = Infinity;
      cards.forEach(function (c, i) {
        var d = Math.abs((c.offsetLeft - track.offsetLeft) - sl);
        if (d < bestD) { bestD = d; best = i; }
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === best);
        dot.setAttribute('aria-pressed', i === best ? 'true' : 'false');
      });
    }
    var st;
    track.addEventListener('scroll', function () {
      clearTimeout(st);
      st = setTimeout(sync, 55);
    }, { passive: true });
  }
  initSwipeDots('#route .cap', '.ci', 'route-dots', 'route card');
  initSwipeDots('.mp-grid', '.mp-card', 'mp-dots', 'market card');

  /* ── Lifecycle Hook: Safe Pin Measurement & Bottom Reload Restore ──── */
  function safeRefresh() {
    mob = innerWidth <= 800;
    wide = !mob;
    if (desktopLay && !mob && !reduce) desktopLay();

    var y = savedReloadY || window.scrollY || 0;
    savedReloadY = 0;
    if (y > 0) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    ScrollTrigger.refresh(true);
    if (y > 0) {
      window.scrollTo({ top: y, left: 0, behavior: 'auto' });
      ScrollTrigger.update();
      ScrollTrigger.getAll().forEach(function (t) {
        if (t.animation && t.vars && t.vars.scrub) {
          t.animation.progress(t.progress, true);
        }
      });
    }
  }

  if (window.MirolexLifecycle) {
    window.MirolexLifecycle.register(function () {
      safeRefresh();
    });
  }
})();
