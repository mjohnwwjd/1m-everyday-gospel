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
  if (cfg.DELIVERY_EMAIL) form.action = 'https://formsubmit.co/' + cfg.DELIVERY_EMAIL;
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
    var poster = cfg.INVITE_POSTER || 'assets/invite-poster.jpg';
    var alt = 'Everyday Gospel — Saturday, December 12, 2026, 8 AM to 4 PM at Rivers of Living Water. Free, lunch provided. Speakers Ali McGee and Kevin Antone.';
    holder.innerHTML = '';
    if (cfg.INVITE_VIDEO) {
      holder.classList.remove('is-poster');
      var v = document.createElement('video');
      v.id = 'invite-video';
      v.setAttribute('poster', poster);
      v.setAttribute('src', cfg.INVITE_VIDEO);
      v.setAttribute('controls', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('preload', 'metadata');
      v.setAttribute('controlslist', 'nodownload');
      v.setAttribute('aria-label', 'Everyday Gospel invite video');
      holder.appendChild(v);
    } else {
      holder.classList.add('is-poster');
      var img = document.createElement('img');
      img.id = 'invite-poster';
      img.src = poster;
      img.alt = alt;
      img.width = 1080;
      img.height = 1920;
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
          document.body.classList.remove('show-sticky');
          thanks.scrollIntoView({ behavior: 'smooth' });
        } else { throw new Error(res.j.message || 'error'); }
      })
      .catch(function () {
        btn.disabled = false;
        status.innerHTML = 'Sorry, that didn’t go through. Please try again, call Kevin at <a href="tel:+12314029696">(231) 402-9696</a>, or use the <a href="https://1mproject.org/contact/">contact page</a>.';
      });
  });
})();
