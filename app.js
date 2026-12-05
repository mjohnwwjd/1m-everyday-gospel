(function () {
  var cfg = window.EG_CONFIG || {};
  var form = document.getElementById('form');
  var full = document.getElementById('full');
  var thanks = document.getElementById('thanks');
  var status = document.getElementById('status');
  var sticky = document.getElementById('sticky');
  var opener = document.getElementById('opener');
  var numEl = document.getElementById('opener-num');
  var unitEl = document.getElementById('opener-unit');
  var countWrap = document.getElementById('opener-count');
  var endpointId = cfg.FORM_ID || cfg.DELIVERY_EMAIL;
  if (endpointId) form.action = 'https://formsubmit.co/' + endpointId;
  var cc = form.querySelector('input[name="_cc"]');
  if (cc && cfg.CC_EMAIL) cc.value = cfg.CC_EMAIL;

  function detroitYMD(date) {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Detroit',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(date);
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    return { y: +map.year, m: +map.month, d: +map.day };
  }

  function daysUntilEvent() {
    var t = detroitYMD(new Date());
    var today = Date.UTC(t.y, t.m - 1, t.d);
    var event = Date.UTC(2026, 11, 12);
    return Math.round((event - today) / 86400000);
  }

  function updateCountdown() {
    if (!numEl || !unitEl || !opener) return;
    var days = daysUntilEvent();
    opener.classList.remove('is-today', 'is-past');
    if (days < 0) {
      opener.classList.add('is-past');
      if (countWrap) countWrap.hidden = true;
      return;
    }
    if (countWrap) countWrap.hidden = false;
    if (days === 0) {
      opener.classList.add('is-today');
      numEl.textContent = '';
      unitEl.textContent = 'Today';
    } else if (days === 1) {
      numEl.textContent = '1';
      unitEl.textContent = 'Day left';
    } else {
      numEl.textContent = String(days);
      unitEl.textContent = 'Days left';
    }
  }

  function mountInviteMedia() {
    var holder = document.getElementById('invite-media');
    if (!holder) return;
    var poster = cfg.INVITE_POSTER || 'assets/everyday-gospel-promo-poster.jpg';
    var alt = 'Everyday Gospel promo — Saturday, December 12, 2026, at Rivers of Living Water. Free, lunch provided.';
    holder.innerHTML = '';
    if (cfg.INVITE_VIDEO) {
      holder.classList.remove('is-poster');
      holder.classList.add('is-video');
      var v = document.createElement('video');
      v.id = 'invite-video';
      v.setAttribute('poster', poster);
      v.setAttribute('src', cfg.INVITE_VIDEO);
      v.setAttribute('width', '1920');
      v.setAttribute('height', '1080');
      v.setAttribute('controls', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.setAttribute('preload', 'metadata');
      v.setAttribute('controlslist', 'nodownload');
      v.setAttribute('aria-label', 'Everyday Gospel promo video');
      v.playsInline = true;
      v.autoplay = false;
      holder.appendChild(v);
    } else {
      holder.classList.add('is-poster');
      holder.classList.remove('is-video');
      var img = document.createElement('img');
      img.id = 'invite-poster';
      img.src = poster;
      img.alt = alt;
      img.width = 1920;
      img.height = 1080;
      img.draggable = false;
      holder.appendChild(img);
    }
  }

  function watchOpener() {
    if (!opener || !sticky) return;
    if (cfg.REGISTRATION_FULL) return;
    if (!('IntersectionObserver' in window)) {
      document.body.classList.add('show-sticky');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      var onScreen = entries[0] && entries[0].isIntersecting;
      document.body.classList.toggle('show-sticky', !onScreen);
    }, { threshold: 0.15 });
    io.observe(opener);
  }

  function setCtasFull() {
    document.querySelectorAll('.limit, .cta-note, .sticky-note').forEach(function (el) {
      el.textContent = 'Registration is full. Thank you!';
    });
    document.querySelectorAll('a.btn[href="#signup"]').forEach(function (a) {
      a.textContent = 'Registration full';
    });
    if (sticky) sticky.hidden = true;
    document.body.classList.remove('show-sticky');
  }

  mountInviteMedia();
  updateCountdown();
  watchOpener();

  if (cfg.REGISTRATION_FULL) {
    form.hidden = true;
    full.innerHTML = '<h3>Registration is full</h3><p>Thank you for your interest! All 50 seats are taken. To ask about a waiting list, call Kevin Antone at <a href="tel:+12314029696">(231) 402-9696</a>, email <a href="mailto:kevin@1mproject.org">kevin@1mproject.org</a>, or reach us through the <a href="https://1mproject.org/contact/">1M Project contact page</a>.</p>';
    full.hidden = false;
    if (sticky) sticky.hidden = true;
    document.body.classList.add('is-full');
    setCtasFull();
    return;
  }

  function showThanks() {
    form.hidden = true;
    thanks.hidden = false;
    if (sticky) sticky.hidden = true;
    document.body.classList.add('is-full');
    document.body.classList.remove('show-sticky');
    thanks.scrollIntoView({ behavior: 'smooth' });
  }

  function isActivatedSuccess(payload, raw) {
    var success = payload && payload.success;
    return success === true || String(success) === 'true';
  }

  function isActivationNeeded(payload, raw) {
    var msg = ((payload && payload.message) || raw || '').toString();
    return /activat/i.test(msg);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button');
    btn.disabled = true;
    status.textContent = 'Sending…';
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 15000);
    var endpoint = 'https://formsubmit.co/ajax/' + endpointId;
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form),
      signal: ctrl.signal
    }).then(function (r) {
      return r.text().then(function (raw) {
        var payload = null;
        try { payload = raw ? JSON.parse(raw) : null; } catch (err) { payload = null; }
        console.log('FormSubmit response', r.status, raw);
        return { ok: r.ok, status: r.status, raw: raw, payload: payload };
      });
    }).then(function (res) {
      if (isActivatedSuccess(res.payload, res.raw)) {
        showThanks();
        return;
      }
      if (isActivationNeeded(res.payload, res.raw)) {
        btn.disabled = false;
        status.innerHTML = 'Thanks — your sign-up reached us, but this form still needs a one-time email activation. Please try again in a few minutes, or call Kevin at <a href="tel:+12314029696">(231) 402-9696</a>.';
        return;
      }
      throw new Error((res.payload && res.payload.message) || res.raw || 'error');
    }).catch(function (err) {
      console.log('FormSubmit error', err && err.name, err && err.message);
      btn.disabled = false;
      if (err && err.name === 'AbortError') {
        status.innerHTML = 'That is taking too long. Please try again, call Kevin at <a href="tel:+12314029696">(231) 402-9696</a>, or use the <a href="https://1mproject.org/contact/">contact page</a>.';
        return;
      }
      status.innerHTML = 'Sorry, that didn’t go through. Please try again, call Kevin at <a href="tel:+12314029696">(231) 402-9696</a>, or use the <a href="https://1mproject.org/contact/">contact page</a>.';
    }).then(function () { clearTimeout(timer); }, function () { clearTimeout(timer); });
  });
})();
