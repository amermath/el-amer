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

  /* حدث واحد لكل جهاز: عشان الرقم ميتعدّش مرتين */
  function once(key) {
    try {
      if (localStorage.getItem(key)) return false;
      localStorage.setItem(key, '1');
      return true;
    } catch (e) { return true; }
  }

  /* نستنى سكريبت التحليلات يجهز قبل ما نبعت الحدث */
  function sendWhenReady(name, data, tries) {
    tries = tries || 0;
    if (window.umami && typeof window.umami.track === 'function') { window.elamerTrack(name, data); return; }
    if (tries > 12) return;
    setTimeout(function () { sendWhenReady(name, data, tries + 1); }, 500);
  }

  window.addEventListener('appinstalled', function () {
    if (once('elamer.ev.installed')) sendWhenReady('تثبيت التطبيق');
  });

  /* التطبيق مفتوح كتطبيق مثبت (أندرويد أو آيفون) */
  try {
    var standalone = false;
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) standalone = true;
    if (window.navigator.standalone === true) standalone = true;
    if (standalone && once('elamer.ev.standalone')) sendWhenReady('فتح التطبيق المثبت');
  } catch (e) {}
})();
