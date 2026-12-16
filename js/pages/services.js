/* Mirolex Solutions — Services page interactive pillar switcher & reveals (services.html) */
(function () {
  var PILLARS = [
    {
      badge: '01 · Source',
      img: 'var(--imp)',
      title: 'Supplier & Product Sourcing',
      desc: 'Identify and evaluate suitable suppliers and products based on your business requirements.',
      cta: 'Discuss Sourcing',
      href: 'contact.html?interest=Find%20suppliers%20for%20my%20business',
      items: [
        'Requirement discovery across product specs and volume',
        'Supplier identification and capability evaluation',
        'Shortlisting partners ready for commercial discussions'
      ]
    },
    {
      badge: '02 · Match',
      img: 'var(--exp)',
      title: 'International Matchmaking',
      desc: 'Connect buyers and suppliers through relevant international business introductions.',
      cta: 'Explore Introductions',
      href: 'contact.html?interest=Explore%20international%20sourcing%20opportunities',
      items: [
        'Targeted outreach across India, Latin America, Malaysia, and beyond',
        'Bilingual alignment in English and Spanish',
        'Balanced support for both suppliers and buyers'
      ]
    },
    {
      badge: '03 · Support',
      img: 'var(--frt)',
      title: 'Documentation & Advisory',
      desc: 'Provide guidance and assistance with business documentation and regulatory requirements where needed.',
      cta: 'Ask About Compliance',
      href: 'contact.html?interest=Seek%20regulatory%20or%20documentation%20guidance',
      items: [
        'Regulatory and compliance orientation',
        'Import/export documentation support',
        'Business setup and market-entry advisory'
      ]
    }
  ];

  var pTabs = document.querySelectorAll('.pillar-tab');
  var pBlades = document.querySelectorAll('.hero-blade[data-pillar]');

  function setPillar(idx) {
    var d = PILLARS[idx];
    if (!d) return;
    pTabs.forEach(function (t) {
      var active = String(t.getAttribute('data-pillar')) === String(idx);
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    var spot = document.getElementById('pillar-spotlight');
    if (spot) {
      spot.classList.remove('is-open');
      void spot.offsetWidth;
      spot.classList.add('is-open');
    }
    var media = document.getElementById('pillar-media');
    var badge = document.getElementById('pillar-badge');
    var title = document.getElementById('pillar-title');
    var desc = document.getElementById('pillar-desc');
    var list = document.getElementById('pillar-list');
    var cta = document.getElementById('pillar-cta');
    if (media) media.style.backgroundImage = d.img;
    if (badge) badge.textContent = d.badge;
    if (title) title.textContent = d.title;
    if (desc) desc.textContent = d.desc;
    if (cta) {
      cta.textContent = d.cta;
      cta.setAttribute('href', d.href);
    }
    if (list) {
      list.innerHTML = '';
      d.items.forEach(function (txt) {
        var li = document.createElement('li');
        li.textContent = txt;
        list.appendChild(li);
      });
    }
  }

  var currentPillar = 0;
  var pillarTimer = null;

  function startPillarTimer() {
    clearInterval(pillarTimer);
    pillarTimer = setInterval(function () {
      currentPillar = (currentPillar + 1) % PILLARS.length;
      setPillar(currentPillar);
    }, 4000);
  }

  pTabs.forEach(function (t) {
    t.addEventListener('click', function () {
      currentPillar = Number(t.getAttribute('data-pillar')) || 0;
      setPillar(currentPillar);
      startPillarTimer();
    });
  });

  pBlades.forEach(function (b) {
    b.addEventListener('click', function () {
      currentPillar = Number(b.getAttribute('data-pillar')) || 0;
      setPillar(currentPillar);
      startPillarTimer();
    });
  });

  startPillarTimer();

  if (window.MirolexAnim) {
    window.MirolexAnim.batchReveal('.section-head,.step-card,.ind-tile,.ind-note');
  }
})();
