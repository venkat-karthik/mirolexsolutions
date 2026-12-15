/* Mirolex Solutions — Markets page corridor explorer, mobile swipe dots & reveals (markets.html) */
(function () {
  var CORRIDORS = {
    all: {
      chip: 'Global Network',
      chipCls: 'chip c-o',
      title: 'Active Regional Focus',
      desc: 'Each market sits at a distinct stage of operational maturity—presented transparently so partners know exactly where we operate today.',
      items: [
        { dot: 'var(--box)', t: 'India & Latin America', d: 'Core competitive advantage with bilingual English/Spanish matchmaking and active supplier-buyer relationships.' },
        { dot: 'var(--teal)', t: 'Malaysia — Completed', d: 'Market where Mirolex has successfully conducted trade across Asia.' },
        { dot: '#3b82f6', t: 'Canada & Global Reach', d: 'Toronto office supporting North American and wider international sourcing on request.' }
      ]
    },
    india: {
      chip: 'Supply Base',
      chipCls: 'chip c-o',
      title: 'India · Hyderabad Hub',
      desc: 'Our headquarters in Hyderabad vets and coordinates Indian suppliers ready for international requirements.',
      items: [
        { dot: 'var(--box)', t: 'Verified Supplier Base', d: 'Moulds and tooling, fragrance materials, dyes and colours, agrochemicals, and surfactants.' },
        { dot: 'var(--teal)', t: 'Direct Introductions', d: 'Capability checks completed before connecting buyers directly with partner facilities.' },
        { dot: '#3b82f6', t: 'Outbound & Inbound', d: 'Both supporting Indian suppliers abroad and sourcing inputs for Indian buyers.' }
      ]
    },
    latam: {
      chip: 'Working Now',
      chipCls: 'chip c-g',
      title: 'Argentina & Latin America',
      desc: 'Deep commercial bridge led in fluent Spanish and English by our founder Krishna Inturi.',
      items: [
        { dot: 'var(--teal)', t: 'Verified Track Record', d: 'Matched Querclor (Argentina) with Vasantha Tools Craft and PR Molds in India.' },
        { dot: 'var(--box)', t: 'Active Pipeline', d: 'Ongoing chemical and fragrance raw material sourcing for Latin American requirements.' },
        { dot: '#3b82f6', t: 'Planned Local Office', d: 'Dedicated Argentina presence planned as regional partner activity scales.' }
      ]
    },
    malaysia: {
      chip: 'Completed',
      chipCls: 'chip c-g',
      title: 'Malaysia · Completed Trade',
      desc: 'A market where Mirolex has successfully conducted trade, connecting suppliers and buyers across Asia.',
      items: [
        { dot: 'var(--teal)', t: 'Proven Execution', d: 'Completed cross-border transaction work supporting regional supply needs.' },
        { dot: 'var(--box)', t: 'Asia Network Growth', d: 'Part of our ongoing supplier and buyer network expansion across India, Malaysia, and Latin America.' }
      ]
    },
    canada: {
      chip: 'Second Office',
      chipCls: 'chip c-b',
      title: 'Toronto, Canada & Global',
      desc: 'North American base supporting cross-border buyer outreach and bespoke market requests worldwide.',
      items: [
        { dot: '#3b82f6', t: 'Toronto Presence', d: 'Coordinating international business relationships across North America and partner regions.' },
        { dot: 'var(--box)', t: 'Other Markets on Request', d: 'Global sourcing model adaptable to specific countries, product specs, and regulatory needs.' }
      ]
    }
  };

  var mapEl = document.getElementById('markets-map');
  var cBtns = document.querySelectorAll('.corridor-btn');
  var cPills = document.querySelectorAll('.corridor-pill[data-corridor]');

  function setCorridor(key) {
    var d = CORRIDORS[key];
    if (!d) return;
    if (mapEl) mapEl.setAttribute('data-active', key);
    cBtns.forEach(function (b) {
      var act = b.getAttribute('data-corridor') === key;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    var ch = document.getElementById('con-chip');
    var ti = document.getElementById('con-title');
    var de = document.getElementById('con-desc');
    var li = document.getElementById('con-list');
    if (ch) { ch.className = d.chipCls; ch.textContent = d.chip; }
    if (ti) ti.textContent = d.title;
    if (de) de.textContent = d.desc;
    if (li) {
      li.innerHTML = '';
      d.items.forEach(function (it) {
        var row = document.createElement('div');
        row.className = 'overview-item';
        row.innerHTML = '<span class="overview-dot"></span><div><strong></strong><span></span></div>';
        row.querySelector('.overview-dot').style.background = it.dot;
        row.querySelector('strong').textContent = it.t;
        row.querySelector('span:last-child').textContent = it.d;
        li.appendChild(row);
      });
    }
  }

  cBtns.forEach(function (b) {
    b.addEventListener('click', function () { setCorridor(b.getAttribute('data-corridor')); });
  });
  cPills.forEach(function (p) {
    p.addEventListener('click', function () { setCorridor(p.getAttribute('data-corridor')); });
  });

  /* Mobile horizontal market cards swipe dots */
  (function () {
    var track = document.querySelector('.mg');
    var dotsEl = document.getElementById('mg-dots');
    if (!track || !dotsEl) return;
    var cards = Array.prototype.slice.call(track.querySelectorAll('.pc'));
    if (!cards.length) return;
    var dots = [];
    cards.forEach(function (card, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swipe-dot' + (idx === 0 ? ' is-active' : '');
      b.setAttribute('aria-label', 'Show market card ' + (idx + 1) + ' of ' + cards.length);
      b.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
      });
      dotsEl.appendChild(b);
      dots.push(b);
    });
    function sync() {
      var best = 0, bestDist = Infinity, sl = track.scrollLeft + track.offsetLeft;
      cards.forEach(function (card, i) {
        var dist = Math.abs(card.offsetLeft - sl);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      dots.forEach(function (d, i) {
        var act = i === best;
        d.classList.toggle('is-active', act);
        d.setAttribute('aria-pressed', act ? 'true' : 'false');
      });
    }
    var raf = 0;
    track.addEventListener('scroll', function () {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    }, { passive: true });
  })();

  if (window.MirolexAnim) {
    var isMob = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
    window.MirolexAnim.batchReveal(isMob ? '.sh,.section-head,.two>.pc' : '.sh,.section-head,.mg>.pc,.two>.pc');
  }
})();
