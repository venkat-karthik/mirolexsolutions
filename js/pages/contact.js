/* Mirolex Solutions — Contact page reveal registration (contact.html) */
(function () {
  if (window.MirolexAnim) {
    window.MirolexAnim.batchReveal('.section-head,.faq');
  }

  /* Smooth slide open/close for FAQ <details> */
  document.querySelectorAll('.faq details').forEach(function (det) {
    var sum = det.querySelector('summary');
    var body = det.querySelector('p');
    if (!sum || !body) return;
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (det.open) {
        body.style.maxHeight = body.scrollHeight + 'px';
        body.style.opacity = '1';
        requestAnimationFrame(function () {
          body.style.maxHeight = '0px';
          body.style.opacity = '0';
        });
        setTimeout(function () {
          det.open = false;
          body.style.maxHeight = '';
          body.style.opacity = '';
        }, 280);
      } else {
        det.open = true;
        var h = body.scrollHeight;
        body.style.maxHeight = '0px';
        body.style.opacity = '0';
        requestAnimationFrame(function () {
          body.style.maxHeight = h + 'px';
          body.style.opacity = '1';
        });
        setTimeout(function () {
          body.style.maxHeight = '';
        }, 300);
      }
    });
  });
})();
