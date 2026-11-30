/* Home page "Volunteer with us" form: emails the request and opens WhatsApp with it filled in. */
(function () {
  var EMAIL = 'multicare79@gmail.com';
  var WHATSAPP = '237694465097';
  var form = document.getElementById('mc-volunteer');
  if (!form) return;
  var status = form.querySelector('.mc-status'), btn = form.querySelector('button[type=submit]');
  function say(t, cls) { status.textContent = t; status.className = 'mc-status ' + (cls || ''); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form._honey.value) return;
    var bad = false;
    ['name', 'phone'].forEach(function (n) { var f = form[n], miss = !f.value.trim(); f.classList.toggle('mc-invalid', miss); if (miss && !bad) { f.focus(); bad = true; } });
    if (form.email.value && !/^\S+@\S+\.\S+$/.test(form.email.value)) { form.email.classList.add('mc-invalid'); if (!bad) form.email.focus(); bad = true; }
    if (bad) { say('Please fill in the required fields.', 'err'); return; }
    var d = { name: form.name.value.trim(), phone: form.phone.value.trim(), email: form.email.value.trim(), area: form.area.value, availability: form.availability.value, message: form.message.value.trim() };
    var text = 'Hello Multicare, I would like to volunteer.\nName: ' + d.name + '\nHow I can help: ' + d.area + '\nAvailability: ' + d.availability + '\nPhone: ' + d.phone + (d.email ? '\nEmail: ' + d.email : '') + (d.message ? '\nAbout me: ' + d.message : '');
    var wa = window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank');
    if (wa) { try { wa.opener = null; } catch (x) {} }
    btn.disabled = true; say('Sending…');
    var body = { _subject: 'Volunteer request: ' + d.name, _template: 'table', _captcha: 'false', Name: d.name, Phone: d.phone, Email: d.email || '(not given)', 'How they can help': d.area, Availability: d.availability, 'About them': d.message || '(none)' };
    if (d.email) body._replyto = d.email;
    fetch('https://formsubmit.co/ajax/' + EMAIL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || String(j.success) === 'false') throw new Error(); }); })
      .then(function () { form.reset(); say(wa ? 'Thank you for offering to help! Your request was sent. Please also press Send in WhatsApp.' : 'Thank you for offering to help! We will contact you soon.', 'ok'); })
      .catch(function () { say('Email could not be sent right now.' + (wa ? ' Please press Send in the WhatsApp window that opened.' : ' Please message us on WhatsApp: +237 694 46 50 97.'), 'err'); })
      .then(function () { btn.disabled = false; });
  });
})();
