(function () {
  var EMAIL = 'multicare79@gmail.com';      // where form emails go
  var WHATSAPP = '237675739346';            // clinic WhatsApp number, digits only
  var form = document.getElementById('mc-contact');
  if (!form) return;
  var status = form.querySelector('.mc-status');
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
    // Open WhatsApp first, while the click still counts as the visitor's action (avoids popup blockers).
    var wa = window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank');
    if (wa) { try { wa.opener = null; } catch (x) {} }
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
