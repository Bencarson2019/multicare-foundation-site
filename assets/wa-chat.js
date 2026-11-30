/* "Chat with us on WhatsApp": a short on-site chat that greets the visitor, asks for their
   request, then sends them to the contact form, or straight to WhatsApp if they are in a hurry. */
(function () {
  var WHATSAPP = '237694465097';
  var DIRECTIONS = '📍 <b>How to find us</b><br>Take a bike or drive to <b>Quarter 31, Mile 4 Bonadikombo – Limbe</b>. Stop at the <b>Quarter 31 signboard</b> and you will see the MultiCare facility on your <b>left</b>.';
  var triggers = document.querySelectorAll('[data-wa-chat]');
  if (!triggers.length) return;
  var trigger = triggers[0], mode = 'contact';

  var box = document.createElement('div');
  box.className = 'mc-chat'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Chat with MultiCare Foundation');
  box.innerHTML =
    '<div class="mc-chat-head"><img src="/assets/logo.png" alt="" width="36" height="36">' +
    '<div><strong>MultiCare Foundation</strong><span>Typically replies within minutes</span></div>' +
    '<button type="button" class="mc-chat-x" aria-label="Close chat">&times;</button></div>' +
    '<div class="mc-chat-body" aria-live="polite"></div>' +
    '<form class="mc-chat-input"><input type="text" placeholder="Type your request…" aria-label="Your request" autocomplete="off">' +
    '<button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></form>';
  document.body.appendChild(box);
  var body = box.querySelector('.mc-chat-body'), inputForm = box.querySelector('.mc-chat-input'), input = inputForm.querySelector('input');
  var started = false, request = '', lastMode = null;

  function bubble(html, who) {
    var b = document.createElement('div');
    b.className = 'mc-msg ' + (who === 'me' ? 'mc-me' : 'mc-them');
    b.innerHTML = html; body.appendChild(b); body.scrollTop = body.scrollHeight; return b;
  }
  function typing(then) {
    var t = bubble('<span class="mc-dots"><i></i><i></i><i></i></span>');
    setTimeout(function () { t.remove(); then(); }, 700);
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chips(list) {
    var w = document.createElement('div'); w.className = 'mc-chips';
    list.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c.label; if (c.cls) b.className = c.cls; b.addEventListener('click', c.go); w.appendChild(b); });
    body.appendChild(w); body.scrollTop = body.scrollHeight; return w;
  }

  function start() {
    started = true;
    typing(function () {
      bubble('Hello and welcome to <b>MultiCare Foundation</b>! 👋<br>We are happy to hear from you.');
      if (mode === 'directions') {
        inputForm.hidden = true;
        typing(function () { bubble(DIRECTIONS); typing(function () { bubble('We look forward to welcoming you! 😊 Safe journey.'); }); });
        return;
      }
      typing(ask);
    });
  }
  function ask() {
      (function () {
        bubble('How can we help you today? Type your request below, or pick one:');
        var c = chips(['Book an appointment', 'Laboratory test', 'Ask a question', 'Something else'].map(function (l) {
          return { label: l, go: function () { c.remove(); answer(l); } };
        }));
        input.focus();
      })();
  }

  function answer(text) {
    request = text.trim(); if (!request) return;
    bubble(esc(request), 'me'); input.value = ''; inputForm.hidden = true;
    var isBooking = /book|appointment|rendez/i.test(request);
    typing(function () {
      bubble('Thank you! 🙏 So the right person can handle it, please send your request through our ' + (isBooking ? 'booking' : 'contact') + ' form. It only takes a minute.');
      typing(function () {
        bubble('In a hurry or an emergency? A member of our staff will continue with you on WhatsApp.');
        chips([
          { label: isBooking ? 'Open the booking form' : 'Fill the contact form', cls: 'mc-chip-main', go: toForm.bind(null, isBooking) },
          { label: 'Urgent – chat with a staff member on WhatsApp', cls: 'mc-chip-wa', go: toWhatsApp }
        ]);
      });
    });
  }

  function toForm(isBooking) {
    close();
    if (isBooking && document.getElementById('book')) {
      var a = document.createElement('a'); a.href = '#book'; a.hidden = true; document.body.appendChild(a); a.click(); a.remove();
      var bm = document.querySelector('#mc-book [name=message]'); if (bm && !bm.value) bm.value = request; return;
    }
    var f = document.getElementById('mc-contact');
    if (!f) { location.href = '/contact?msg=' + encodeURIComponent(request) + '#mc-contact'; return; }
    if (!f.message.value) f.message.value = request;
    f.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { f.name.focus({ preventScroll: true }); }, 500);
  }
  function toWhatsApp() {
    var w = window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Hello MultiCare Foundation, ' + request), '_blank');
    if (w) { try { w.opener = null; } catch (x) {} }
    bubble('Opening WhatsApp… just press <b>Send</b> there and we will reply as soon as possible. 💬');
  }

  function open(e) { e.preventDefault(); trigger = e.currentTarget; mode = trigger.getAttribute('data-wa-chat') || 'contact'; box.hidden = false; if (!started || mode !== lastMode) { body.innerHTML = ''; inputForm.hidden = false; lastMode = mode; start(); } else if (!inputForm.hidden) input.focus(); }
  function close() { box.hidden = true; trigger.focus({ preventScroll: true }); }
  [].forEach.call(triggers, function (t) { t.addEventListener('click', open); });
  box.querySelector('.mc-chat-x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
  inputForm.addEventListener('submit', function (e) { e.preventDefault(); var c = body.querySelector('.mc-chips'); if (c) c.remove(); answer(input.value); });
})();
