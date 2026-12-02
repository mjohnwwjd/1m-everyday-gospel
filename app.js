(function () {
  var cfg = window.EG_CONFIG || {};
  var form = document.getElementById('form');
  var full = document.getElementById('full');
  var thanks = document.getElementById('thanks');
  var status = document.getElementById('status');
  var sticky = document.getElementById('sticky');
  if (cfg.DELIVERY_EMAIL) form.action = 'https://formsubmit.co/' + cfg.DELIVERY_EMAIL;
  var cc = form.querySelector('input[name="_cc"]');
  if (cc && cfg.CC_EMAIL) cc.value = cfg.CC_EMAIL;

  function setCtasFull() {
    document.querySelectorAll('.limit, .cta-note, .sticky-note').forEach(function (el) {
      el.textContent = 'Registration is full. Thank you!';
    });
    document.querySelectorAll('a.btn[href="#signup"]').forEach(function (a) {
      a.textContent = 'Registration full';
    });
  }

  if (cfg.REGISTRATION_FULL) {
    form.hidden = true;
    full.hidden = false;
    if (sticky) sticky.hidden = true;
    document.body.classList.add('is-full');
    setCtasFull();
    return;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button');
    btn.disabled = true;
    status.textContent = 'Sending…';
    fetch('https://formsubmit.co/ajax/' + cfg.DELIVERY_EMAIL, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok && String(res.j.success) === 'true') {
          form.hidden = true;
          thanks.hidden = false;
          if (sticky) sticky.hidden = true;
          document.body.classList.add('is-full');
          thanks.scrollIntoView({ behavior: 'smooth' });
        } else { throw new Error(res.j.message || 'error'); }
      })
      .catch(function () {
        btn.disabled = false;
        status.innerHTML = 'Sorry, that didn’t go through. Please try again, call Kevin at <a href="tel:+12314029696">(231) 402-9696</a>, or use the <a href="https://1mproject.org/contact/">contact page</a>.';
      });
  });
})();
