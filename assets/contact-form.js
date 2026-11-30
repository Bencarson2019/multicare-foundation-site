(function () {
  var EMAIL = 'multicare79@gmail.com';      // where form emails go
  var WHATSAPP = '237694465097';            // clinic WhatsApp number, digits only
  var form = document.getElementById('mc-contact');
  if (!form) return;
  var status = form.querySelector('.mc-status');
  try { var pre = new URLSearchParams(location.search).get('msg'); if (pre && !form.message.value) { form.message.value = pre; setTimeout(function () { form.scrollIntoView({ block: 'start' }); form.name.focus({ preventScroll: true }); }, 400); } } catch (x) {}
  var btn = form.querySelector('button[type=submit]');
  function say(t, cls) { status.textContent = t; status.className = 'mc-status ' + (cls || ''); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form._honey.value) return;
    var bad = false;
    ['name', 'phone', 'message'].forEach(function (n) {
      var f = form[n], miss = !f.value.trim();
      f.classList.toggle('mc-invalid', miss); if (miss && !bad) { f.focus(); bad = true; }
    });
    if (form.email.value && !/^\S+@\S+\.\S+$/.test(form.email.value)) { form.email.classList.add('mc-invalid'); form.email.focus(); bad = true; }
    if (bad) { say('Please fill in the required fields.', 'err'); return; }
    var d = { name: form.name.value.trim(), phone: form.phone.value.trim(), email: form.email.value.trim(), service: form.service.value, message: form.message.value.trim() };
    var text = 'Hello Multicare, my name is ' + d.name + '.\nService: ' + d.service + '\nPhone: ' + d.phone + (d.email ? '\nEmail: ' + d.email : '') + '\n\n' + d.message;
    var wa = null;
    btn.disabled = true; say('Sending…');
    var body = { _subject: 'New website message from ' + d.name, _template: 'table', _captcha: 'false', Name: d.name, Phone: d.phone, Email: d.email || '(not given)', Service: d.service, Message: d.message };
    if (d.email) body._replyto = d.email;
    fetch('https://formsubmit.co/ajax/' + EMAIL, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || String(j.success) === 'false') throw new Error(j.message || r.status); }); })
      .then(function () { form.reset(); say(wa ? 'Thank you! Your message was sent. Please press Send in WhatsApp too.' : 'Thank you! Your message was sent by email.', 'ok'); })
      .catch(function () { say('Email could not be sent right now.' + (wa ? ' Please press Send in the WhatsApp window that opened.' : ' Please use the WhatsApp button below.'), 'err'); })
      .then(function () { btn.disabled = false; });
  });
})();

/* Contact page: make the map + clinic photo column match the form's height on wide screens. */
(function () {
  var form = document.getElementById('mc-contact');
  var map = document.querySelector('iframe[aria-label="Map"]');
  if (!form || !map) return;
  var img = null;
  [].slice.call(document.images).forEach(function (i) { if (!img && i.closest('.t3iYD')) img = i; });
  function fit() {
    var fb = form.getBoundingClientRect(), mb = map.getBoundingClientRect();
    var sideBySide = mb.left >= fb.right - 1;
    map.style.height = ''; map.parentElement.style.height = ''; if (img) { img.style.height = ''; img.style.objectFit = ''; img.style.width = ''; }
    if (!sideBySide) return;
    var gap = img ? Math.max(0, img.getBoundingClientRect().top - map.parentElement.getBoundingClientRect().bottom) : 0;
    var each = Math.max(160, Math.round((fb.height - gap) / (img ? 2 : 1)));
    map.style.height = each + 'px'; map.parentElement.style.height = each + 'px';
    if (img) { img.style.width = '100%'; img.style.height = each + 'px'; img.style.objectFit = 'cover'; }
    // line the top of the map up with the top of the form
    var shift = form.getBoundingClientRect().top - map.getBoundingClientRect().top;
    var col = map.closest('.oKdM2c');
    if (col && Math.abs(shift) > 1) col.style.marginTop = (parseFloat(col.style.marginTop || 0) + shift) + 'px';
  }
  window.addEventListener('resize', function () { clearTimeout(fit.t); fit.t = setTimeout(fit, 150); });
  if (document.readyState === 'complete') fit(); else window.addEventListener('load', fit);
  setTimeout(fit, 600);
})();
