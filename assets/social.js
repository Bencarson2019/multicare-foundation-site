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
