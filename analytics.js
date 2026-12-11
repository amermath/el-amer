/* El amer · تحليلات خفيفة (Umami Cloud) — من غير كوكيز ومن غير أي بيانات شخصية */
(function () {
  'use strict';
  var ID = 'ff23dd9d-5d26-4237-9be7-c77b6b3ab224';
  if (!ID || ID.indexOf('__') === 0) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://cloud.umami.is/script.js';
  s.setAttribute('data-website-id', ID);
  s.setAttribute('data-do-not-track', 'true');
  document.head.appendChild(s);

  window.elamerTrack = function (name, data) {
    try {
      if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data || {});
    } catch (e) {}
  };
  window.addEventListener('appinstalled', function () { window.elamerTrack('تثبيت التطبيق'); });
})();
