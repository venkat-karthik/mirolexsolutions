/* Mirolex Solutions — Navigation bar scroll-state, mobile hamburger drawer & anchor offset scroll */
(function () {
  if (window.__mxNavInit) return;
  window.__mxNavInit = true;

  var nav = document.querySelector('nav');
  function navCheck() {
    if (!nav) return;
    nav.classList.toggle('dk', (window.scrollY || window.pageYOffset || 0) > 10);
  }
  window.MirolexNav = { check: navCheck };

  window.addEventListener('scroll', navCheck, { passive: true });
  navCheck();

  /* Mobile Hamburger Drawer */
  var toggle = document.getElementById('nav-toggle');
  if (nav && !toggle) {
    var nr = nav.querySelector('.nr');
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.id = 'nav-toggle';
    toggle.className = 'nav-toggle';
    toggle.setAttribute('aria-label', 'Open navigation menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'nav-drawer');
    toggle.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
      '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    if (nr) nr.appendChild(toggle);
    else nav.appendChild(toggle);
  }

  var drawer = document.getElementById('nav-drawer');
  var backdrop = document.getElementById('nav-backdrop');

  if (nav && toggle && !drawer) {
    backdrop = document.createElement('div');
    backdrop.id = 'nav-backdrop';
    backdrop.className = 'nav-backdrop';
    backdrop.hidden = true;

    drawer = document.createElement('aside');
    drawer.id = 'nav-drawer';
    drawer.className = 'nav-drawer';
    drawer.hidden = true;
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Site navigation');

    var linksHtml = '';
    nav.querySelectorAll('ul a').forEach(function (a) {
      var href = a.getAttribute('href') || '#';
      var current = a.getAttribute('aria-current');
      var curAttr = current ? ' aria-current="' + current + '"' : '';
      linksHtml += '<li><a href="' + href + '"' + curAttr + '>' + a.textContent + '</a></li>';
    });

    var ctaLink = nav.querySelector('.q');
    var ctaHref = ctaLink ? ctaLink.getAttribute('href') : 'contact.html';
    var ctaText = ctaLink ? ctaLink.textContent : 'Book a call';

    drawer.innerHTML =
      '<div class="nav-drawer-head">' +
        '<div class="nav-drawer-brand">MIROLEX<span>Solutions</span></div>' +
        '<button type="button" class="nav-close" id="nav-close" aria-label="Close navigation menu">&times;</button>' +
      '</div>' +
      '<ul class="nav-drawer-links">' + linksHtml + '</ul>' +
      '<div class="nav-drawer-foot">' +
        '<a class="nav-drawer-cta" href="' + ctaHref + '" target="_blank" rel="noopener">' + ctaText + ' on WhatsApp</a>' +
        '<p class="nav-drawer-meta">Hyderabad, India &amp; Toronto, Canada<br>English &amp; Spanish &middot; Mon&ndash;Fri, 9 AM&ndash;7 PM IST</p>' +
      '</div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
  }

  var closeBtn = document.getElementById('nav-close');
  var isOpen = false;
  var prevFocus = null;
  var lockScrollY = 0;

  function setDrawer(open) {
    if (!drawer || !backdrop || !toggle || open === isOpen) return;
    isOpen = open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      prevFocus = document.activeElement;
      lockScrollY = window.scrollY || window.pageYOffset || 0;
      backdrop.hidden = false;
      drawer.hidden = false;
      document.body.style.top = -lockScrollY + 'px';
      document.documentElement.classList.add('nav-locked');
      requestAnimationFrame(function () {
        backdrop.classList.add('open');
        drawer.classList.add('open');
        if (closeBtn) closeBtn.focus();
      });
    } else {
      backdrop.classList.remove('open');
      drawer.classList.remove('open');
      document.documentElement.classList.remove('nav-locked');
      document.body.style.top = '';
      window.scrollTo({ top: lockScrollY, left: 0, behavior: 'auto' });
      setTimeout(function () {
        if (!isOpen) {
          backdrop.hidden = true;
          drawer.hidden = true;
        }
      }, 260);
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    }
  }

  if (toggle) toggle.addEventListener('click', function () { setDrawer(!isOpen); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) setDrawer(false);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen) setDrawer(false);
  });

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (window.innerWidth > 800 && isOpen) setDrawer(false);
    }, 120);
  });

  window.addEventListener('pageshow', function (e) {
    if (e.persisted && isOpen) setDrawer(false);
  });

  /* Same-Page Anchor Smooth Scroll with Sticky Nav Offset */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href === '#') return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    var offset = nav ? nav.offsetHeight : 0;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.pageYOffset - offset,
      behavior: 'smooth'
    });
  });
})();
