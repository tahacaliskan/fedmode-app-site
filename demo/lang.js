// Page language before Flutter starts: ?lang=en or ?lang=tr wins, then the browser's language.
(function () {
  var q = /[?&]lang=(tr|en)\b/.exec(location.search);
  var l = q ? q[1] : (/^tr\b/i.test(navigator.language || '') ? 'tr' : 'en');
  document.documentElement.lang = l;
  if (l === 'en') {
    var m = document.querySelector('meta[name=description]');
    if (m) m.content = 'Fedmode demo with sample data.';
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-' + l + ']').forEach(function (e) { e.textContent = e.getAttribute('data-' + l); });
  });
})();
