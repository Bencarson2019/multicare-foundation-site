/* Multicare booking form: opens from any "Book"/"Schedule" button (links to #book).
   Sends the booking by email (FormSubmit) and opens WhatsApp with it filled in. */
(function () {
  var EMAIL = 'multicare79@gmail.com';
  var WHATSAPP = '237675739346';
  var SERVICES = ['General Consultation', 'Maternal & Child Healthcare', 'Laboratory Services', 'Chronic Disease Management', 'Minor Procedures & First Aid', 'Community Health & Outreach', 'Other / Not sure'];
  var TIMES = ['Morning (8am – 12pm)', 'Afternoon (12pm – 4pm)', 'Evening (4pm – 7pm)'];
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; }
  function opts(list) { return list.map(function (o) { return '<option>' + o.replace(/&/g, '&amp;') + '</option>'; }).join(''); }
  var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  var min = today.toISOString().slice(0, 10);

  var overlay = el('div', { class: 'mc-modal', id: 'book', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'mc-book-title', hidden: '' });
  overlay.innerHTML =
    '<div class="mc-modal-box"><button type="button" class="mc-close" aria-label="Close">&times;</button>' +
    '<form class="mc-form" id="mc-book" novalidate>' +
    '<h3 class="mc-form-title" id="mc-book-title">Book an appointment</h3>' +
    '<p class="mc-form-sub">Choose a day and we will confirm your appointment by WhatsApp or phone.</p>' +
    '<label>Full name *<input name="name" required autocomplete="name"></label>' +
    '<label>WhatsApp / phone number *<input name="phone" type="tel" required autocomplete="tel" placeholder="+237 6XX XX XX XX"></label>' +
    '<label>Email (optional)<input name="email" type="email" autocomplete="email"></label>' +
    '<label>Service *<select name="service" required>' + opts(SERVICES) + '</select></label>' +
    '<div class="mc-row"><label>Preferred date *<input name="date" type="date" required min="' + min + '"></label>' +
    '<label>Preferred time<select name="time">' + opts(TIMES) + '</select></label></div>' +
    '<label>Reason for visit / notes<textarea name="message" rows="3"></textarea></label>' +
    '<input type="text" name="_honey" class="mc-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<button type="submit" class="mc-btn">Request appointment</button>' +
    '<p class="mc-status" role="status" aria-live="polite"></p>' +
    '</form></div>';
  document.body.appendChild(overlay);
  var form = overlay.querySelector('form'), status = form.querySelector('.mc-status'), btn = form.querySelector('button[type=submit]');
  var lastFocus = null;
  function open(e) { if (e) e.preventDefault(); lastFocus = document.activeElement; overlay.hidden = false; document.documentElement.classList.add('mc-noscroll'); setTimeout(function () { form.name.focus(); }, 30); }
  function close() { overlay.hidden = true; document.documentElement.classList.remove('mc-noscroll'); if (location.hash === '#book') history.replaceState(null, '', location.pathname + location.search); if (lastFocus) lastFocus.focus(); }
  overlay.querySelector('.mc-close').addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !overlay.hidden) close(); });
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href="#book"]'); if (a) open(e); }, true);
  if (location.hash === '#book') open();

  function say(t, cls) { status.textContent = t; status.className = 'mc-status ' + (cls || ''); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form._honey.value) return;
    var bad = false;
    ['name', 'phone', 'date'].forEach(function (n) { var f = form[n], miss = !f.value.trim(); f.classList.toggle('mc-invalid', miss); if (miss && !bad) { f.focus(); bad = true; } });
    if (form.email.value && !/^\S+@\S+\.\S+$/.test(form.email.value)) { form.email.classList.add('mc-invalid'); if (!bad) form.email.focus(); bad = true; }
    if (bad) { say('Please fill in the required fields.', 'err'); return; }
    var d = { name: form.name.value.trim(), phone: form.phone.value.trim(), email: form.email.value.trim(), service: form.service.value, date: form.date.value, time: form.time.value, message: form.message.value.trim() };
    var text = 'Hello Multicare, I would like to book an appointment.\nName: ' + d.name + '\nService: ' + d.service + '\nDate: ' + d.date + '\nTime: ' + d.time + '\nPhone: ' + d.phone + (d.email ? '\nEmail: ' + d.email : '') + (d.message ? '\nNotes: ' + d.message : '');
    var wa = window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank');
    if (wa) { try { wa.opener = null; } catch (x) {} }
    btn.disabled = true; say('Sending…');
    var body = { _subject: 'Appointment request: ' + d.name + ' (' + d.date + ')', _template: 'table', _captcha: 'false', Name: d.name, Phone: d.phone, Email: d.email || '(not given)', Service: d.service, 'Preferred date': d.date, 'Preferred time': d.time, Notes: d.message || '(none)' };
    if (d.email) body._replyto = d.email;
    fetch('https://formsubmit.co/ajax/' + EMAIL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || String(j.success) === 'false') throw new Error(); }); })
      .then(function () { form.reset(); say(wa ? 'Thank you! Your request was sent. Please also press Send in WhatsApp.' : 'Thank you! Your request was sent. We will contact you to confirm.', 'ok'); })
      .catch(function () { say('Email could not be sent right now.' + (wa ? ' Please press Send in the WhatsApp window that opened.' : ' Please message us on WhatsApp: +237 675 73 93 46.'), 'err'); })
      .then(function () { btn.disabled = false; });
  });
})();
