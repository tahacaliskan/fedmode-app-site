/* fedmode.app: opens the app in the phone on wide screens, and offers the browser's own "add to home screen" when it can. */
(function () {
  'use strict';
  var box = document.querySelector('[data-app]');
  if (box && window.matchMedia('(min-width: 900px)').matches) {
    var f = document.createElement('iframe');
    f.src = box.dataset.app; f.title = 'Fedmode'; f.allow = 'clipboard-write; web-share';
    box.classList.add('is-loading');
    window.addEventListener('message', function (e) {
      if (e.origin === location.origin && e.data && e.data.type === 'fedmode-demo' && e.data.event === 'ready') { box.classList.add('is-on'); }
    });
    box.querySelector('[data-slot]').appendChild(f);
  }
  var ask = null, btn = document.querySelector('[data-install]');
  window.addEventListener('beforeinstallprompt', function (e) { if (btn) { e.preventDefault(); ask = e; btn.hidden = false; } });
  if (btn) {
    btn.addEventListener('click', function () { if (ask) { ask.prompt(); ask = null; btn.hidden = true; } });
    window.addEventListener('appinstalled', function () { document.querySelector('[data-installed]').hidden = false; btn.hidden = true; });
  }
})();
