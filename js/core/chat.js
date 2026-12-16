/* Mirolex Solutions — Floating AI Assistant widget & verified FAQ knowledge base */
(function () {
  if (window.__mxChatInit) return;
  window.__mxChatInit = true;

  var chp = document.getElementById('chp');
  var chb = document.getElementById('chb');
  var chl = document.getElementById('chl');
  var chf = document.getElementById('chf');
  var chi = document.getElementById('chi');
  if (!chp || !chb || !chl || !chf || !chi) return;

  var hist = [];
  var FAQ = [
    [/hour|open|time/, 'We are open Monday to Friday, 9:00 AM to 7:00 PM IST, closed on weekends.'],
    [/phone|call|whatsapp|number|contact|email|reach/, 'Email krishna@mirolexsolutions.com, call or WhatsApp +91 90149 27817 (India) or +1 437 217 6266 (Canada).'],
    [/supplier.*buyer|buyer.*supplier|difference|both sides/, 'We serve both sides equally. For suppliers we find international buyers; for buyers we identify and evaluate suitable suppliers. After the introduction, the two sides trade directly.'],
    [/market|countr|where|region|latin|malaysia|argentin/, 'We connect suppliers and buyers internationally, with strong expertise in India and Latin America. Malaysia is a market where we have successfully conducted trade. Offices: Hyderabad and Toronto.'],
    [/industr|product|mould|mold|fragran|dye|chemical|agro|surfact/, 'We work in moulds and tooling, fragrances and fragrance raw materials, dyes and colours, agrochemicals and surfactants. Other industries on request.'],
    [/krishna|founder|owner|spanish|canad/, 'Krishna Inturi is our founder and CEO. He is a Canadian citizen, speaks Spanish and English, and returned to India to help Indian suppliers find markets in Latin America.'],
    [/office|address|hyderabad|toronto|where.*located/, 'Our offices are in Hyderabad (KPHB Phase 15) and Toronto, Canada.'],
    [/service|what do you|offer|help/, 'We provide supplier and product sourcing, international buyer and supplier matchmaking, business advisory and setup support, and legal and regulatory guidance.']
  ];

  function say(cls, text) {
    var p = document.createElement('p');
    p.className = cls;
    p.textContent = text;
    chl.appendChild(p);
    chl.scrollTop = chl.scrollHeight;
    return p;
  }

  function closeChat() {
    chp.hidden = true;
    chb.setAttribute('aria-expanded', 'false');
    chb.focus();
  }

  var chh = chp.querySelector('.chh');
  if (chh && !chh.querySelector('.ch-close')) {
    var chClose = document.createElement('button');
    chClose.type = 'button';
    chClose.className = 'ch-close';
    chClose.setAttribute('aria-label', 'Close Mirolex assistant');
    chClose.innerHTML = '&times;';
    chClose.addEventListener('click', closeChat);
    chh.appendChild(chClose);
  }

  chb.addEventListener('click', function () {
    var open = chp.hidden;
    chp.hidden = !open;
    chb.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) chi.focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !chp.hidden) closeChat();
  });

  chf.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = chi.value.trim();
    if (!q) return;
    chi.value = '';
    say('me', q);
    hist.push({ role: 'user', text: q });
    var w = say('bot', '...');

    function fallbackReply() {
      var hit = FAQ.filter(function (x) { return x[0].test(q.toLowerCase()); })[0];
      return hit
        ? hit[1]
        : 'I can help with services, markets, industries and contact details. For anything else, message us on WhatsApp and a person will reply.';
    }

    if (window.MIROLEX_CHAT_URL) {
      fetch(window.MIROLEX_CHAT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: hist })
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          w.textContent = d.reply || fallbackReply();
          hist.push({ role: 'model', text: w.textContent });
        })
        .catch(function () { w.textContent = fallbackReply(); });
    } else {
      setTimeout(function () { w.textContent = fallbackReply(); }, 350);
    }
  });
})();
