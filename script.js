// Mobile menu
(function () {
  var burger = document.querySelector('.burger');
  if (!burger) return;
  // The same button opens the menu and, shown as an X, closes it.
  var setOpen = function (open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', function () {
    setOpen(!document.body.classList.contains('menu-open'));
  });
  document.querySelectorAll('.mobile-menu a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  // Close it if the window is widened to the desktop layout, which has no X.
  var desktop = window.matchMedia('(min-width: 1081px)');
  var onWide = function () { if (desktop.matches) setOpen(false); };
  if (desktop.addEventListener) desktop.addEventListener('change', onWide);
  else if (desktop.addListener) desktop.addListener(onWide);
})();

// Waiting-list form
// Set FORM_ENDPOINT to the Google Apps Script web app URL (ends in /exec).
// The script adds each signup to the waitlist Google Sheet. Left empty, the
// form just shows the thank-you message without sending anything.
var FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwUyknVW_ukLmIf4_XdBXAds5AuWXGXMyd2mY85DW39DyRujbgxTSYud4vi1HLUpgs7/exec';
(function () {
  var form = document.getElementById('waitlist-form');
  if (!form) return;
  var button = form.querySelector('button[type="submit"]');
  var fail = function () {
    if (button) button.disabled = false;
    alert('Something went wrong. Please try again.');
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var done = function () {
      form.innerHTML = '<p class="form-message">Thank you! You\u2019re on the list.</p>';
    };
    if (!FORM_ENDPOINT) { done(); return; }
    if (button) button.disabled = true;
    // Sent URL-encoded: Apps Script reads these fields, and the browser
    // sends it without a CORS preflight, which Apps Script can't answer.
    fetch(FORM_ENDPOINT, { method: 'POST', body: new URLSearchParams(new FormData(form)) })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (res && res.ok) done(); else fail(); })
      .catch(fail);
  });
})();
