/* Social media links for the footer. Paste each page address between the quotes.
   While a link is empty, its icon shows but does nothing when clicked. */
var MC_SOCIAL = {
  facebook: '',   // e.g. 'https://www.facebook.com/multicarefoundation'
  instagram: '',  // e.g. 'https://www.instagram.com/multicarefoundation'
  linkedin: ''    // e.g. 'https://www.linkedin.com/company/multicarefoundation'
};
(function () {
  document.querySelectorAll('[data-social]').forEach(function (a) {
    var url = MC_SOCIAL[a.getAttribute('data-social')];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.title = 'Coming soon'; a.addEventListener('click', function (e) { e.preventDefault(); }); }
  });
})();

/* Email links: on computers open a Gmail "new message" window (no mail app needed);
   on phones keep mailto: so the phone offers its email apps (Gmail opens directly if it is the default). */
(function () {
  var mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
    if (mobile) { a.removeAttribute('target'); return; }
    var to = a.getAttribute('href').slice(7).split('?')[0];
    a.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to);
    a.target = '_blank'; a.rel = 'noopener';
    a.title = 'Email ' + to + ' with Gmail';
  });
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) { a.removeAttribute('target'); a.title = 'Call ' + a.textContent.trim(); });
})();
