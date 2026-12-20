// Removes the loading mark on the first Flutter frame and tells a parent page (same origin) that the demo is ready.
window.addEventListener('flutter-first-frame', function () {
  var b = document.getElementById('fm-boot');
  if (b) b.remove();
  try { if (window.parent !== window) window.parent.postMessage({ type: 'fedmode-demo', event: 'ready' }, window.location.origin); } catch (e) {}
});
