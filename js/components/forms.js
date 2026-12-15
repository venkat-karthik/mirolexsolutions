/* Mirolex Solutions — Contact enquiry form & Newsletter handlers */
(function () {
  if (window.__mxFormsInit) return;
  window.__mxFormsInit = true;

  /* ── Contact Form (#cf) ─────────────────────────────────────────────── */
  var cf = document.getElementById('cf');
  if (cf) {
    (function hydrateFromQuery() {
      if (typeof URLSearchParams !== 'function') return;
      var params = new URLSearchParams(window.location.search);

      function selectOption(sel, raw) {
        if (!sel || !raw) return;
        var needle = raw.trim().toLowerCase();
        var opts = Array.prototype.slice.call(sel.options);
        var match = opts.find(function (o) {
          return (o.value || o.text).trim().toLowerCase() === needle;
        }) || opts.find(function (o) {
          return (o.value || o.text).toLowerCase().indexOf(needle) !== -1;
        });
        if (match) sel.value = match.value || match.text;
      }

      var interest = params.get('interest') || params.get('topic');
      if (interest) selectOption(cf.t, interest);
      var industry = params.get('industry');
      if (industry) selectOption(cf.ind, industry);
      var market = params.get('market');
      if (market && cf.market && !cf.market.value) cf.market.value = market;
    })();

    function buildMessage() {
      return 'Name: ' + cf.n.value +
        '\nEmail: ' + cf.e.value +
        (cf.c && cf.c.value ? '\nCompany: ' + cf.c.value : '') +
        (cf.p && cf.p.value ? '\nPhone: ' + cf.p.value : '') +
        (cf.t ? '\nInterest: ' + cf.t.value : '') +
        (cf.ind ? '\nIndustry: ' + cf.ind.value : '') +
        (cf.market && cf.market.value ? '\nTarget Market: ' + cf.market.value : '') +
        '\n\n' + cf.m.value;
    }

    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      location.href = 'mailto:krishna@mirolexsolutions.com?subject=' +
        encodeURIComponent('Request from ' + cf.n.value) +
        '&body=' + encodeURIComponent(buildMessage());
      var ok = document.getElementById('ok');
      if (ok) ok.hidden = false;
    });

    var wa = document.getElementById('cf-wa');
    if (wa) {
      wa.addEventListener('click', function () {
        if (!cf.reportValidity()) return;
        window.open('https://wa.me/919014927817?text=' + encodeURIComponent(buildMessage()), '_blank', 'noopener');
        var ok = document.getElementById('ok');
        if (ok) ok.hidden = false;
      });
    }
  }

  /* ── Newsletter Form (#nl-form) ─────────────────────────────────────── */
  var nlForm = document.getElementById('nl-form');
  if (nlForm) {
    var nlEmail = document.getElementById('nl-email');
    var nlConsent = document.getElementById('nl-consent');
    var nlBtn = nlForm.querySelector('button[type="submit"]');
    var nlStatus = document.getElementById('nl-status');

    function setNlStatus(kind, html) {
      if (!nlStatus) return;
      nlStatus.hidden = false;
      nlStatus.className = 'nl-status ' + kind;
      nlStatus.innerHTML = html;
    }

    nlForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = nlEmail ? nlEmail.value.trim() : '';
      var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!validEmail) {
        setNlStatus('err', 'Please enter a valid business email address.');
        if (nlEmail) nlEmail.focus();
        return;
      }
      if (nlConsent && !nlConsent.checked) {
        setNlStatus('err', 'Please confirm consent to receive updates from Mirolex Solutions.');
        nlConsent.focus();
        return;
      }

      var endpoint = window.MIROLEX_NEWSLETTER_URL;
      if (endpoint) {
        if (nlBtn) nlBtn.disabled = true;
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email, consent: true })
        })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            if (d && d.ok) {
              nlForm.reset();
              setNlStatus('ok', 'Subscribed! Watch your inbox for global sourcing updates from Mirolex Solutions.');
            } else {
              setNlStatus('err', (d && d.error) || 'Could not save your subscription right now. Please try again or reach out via Contact.');
            }
          })
          .catch(function () {
            setNlStatus('err', 'Unable to reach the subscription service. Please send your request via our <a href="contact.html">Contact page</a>.');
          })
          .finally(function () {
            if (nlBtn) nlBtn.disabled = false;
          });
      } else {
        var mailUrl = 'mailto:krishna@mirolexsolutions.com?subject=' +
          encodeURIComponent('Newsletter subscription request') +
          '&body=' + encodeURIComponent('Please add ' + email + ' to Mirolex Solutions updates.');
        var waUrl = 'https://wa.me/919014927817?text=' +
          encodeURIComponent('Hi Mirolex Solutions, please add ' + email + ' to your updates list.');
        setNlStatus(
          'ok',
          'Direct newsletter storage is being connected soon. In the meantime, send this address via ' +
          '<a href="' + mailUrl + '">Email</a> or ' +
          '<a href="' + waUrl + '" target="_blank" rel="noopener">WhatsApp</a>.'
        );
      }
    });
  }
})();
