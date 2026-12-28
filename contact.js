// Opens an email to TNC Media without putting the address in the page.
// The address is stored encoded here and only decoded when a link is clicked.
(function () {
  var code = 'dG5jbWVkaWE0N0BnbWFpbC5jb20=';
  document.querySelectorAll('[data-email]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var subject = link.getAttribute('data-subject');
      window.location.href = 'mailto:' + atob(code) + (subject ? '?subject=' + encodeURIComponent(subject) : '');
    });
  });
})();
