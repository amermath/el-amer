/* El amer · service worker */
const CACHE = 'elamer-v304';
const SHELL = [
  './',
  './index.html',
  './offline.html',
  './about/',
  './styles.css',
  './app.js',
  './analytics.js',
  './data/content.js',
  './data/lessons.js',
  './data/qr.js',
  './data/study.js',
  './data/lsearch.js',
  './data/cards.js',
  './manifest.webmanifest',
  './vendor/pdf.min.js',
  './vendor/qrcode.min.js',
  './vendor/pdf.worker.min.js',
  './fonts/cairo-arabic.woff2',
  './fonts/cairo-latin.woff2',
  './fonts/kufi-reg.woff',
  './fonts/kufi-bold.woff',
  './fonts/sans-reg.woff',
  './fonts/sans-bold.woff',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.allSettled(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' }))));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE && k !== 'elamer-files').map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  /* طلبات الأجزاء (Range) بتاعة عارض الـPDF: نسيبها للشبكة على طول
     عشان الملفات الكبيرة تفتح من أول صفحة من غير ما تتحمّل كلها */
  if (req.headers.get('range')) return;

  // PDFs: من الشبكة على طول، ولو مفيش نت نخدم من الكاش المحفوظ
  if (url.pathname.includes('/content/')) {
    e.respondWith((async () => {
      try {
        return await fetch(req);
      } catch (err) {
        const hit = await caches.match(req);
        if (hit) return hit;
        return new Response('offline', { status: 503 });
      }
    })());
    return;
  }

  // drop folder + exams: network first so anything new shows up straight away
  if (url.pathname.includes('/drop/') || url.pathname.includes('/exams/')) {
    e.respondWith((async () => {
      try {
        const res = await fetch(req, { cache: 'no-store' });
        if (res.ok) (await caches.open(CACHE)).put(req, res.clone());
        return res;
      } catch (err) {
        const hit = await caches.match(req);
        if (hit) return hit;
        return new Response('offline', { status: 503 });
      }
    })());
    return;
  }

  // App shell: network first (بسرعة)، ولو النت بطيء أو مقطوع نخدم من الكاش.
  // كده محدش يفضل شغّال على نسخة قديمة من app.js/content.js ويعيش يقول الأيقونات مش بتفتح
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    const network = fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (hit) {
      const race = await Promise.race([
        network,
        new Promise((r) => setTimeout(() => r(null), 2500))
      ]);
      if (race) return race;
      e.waitUntil(network.catch(() => {}));
      return hit;
    }
    const res = await network;
    if (res) return res;
    if (req.mode === 'navigate') {
      /* صفحة ما اتزارتش قبل كده: نوضّح للمستخدم إنه أوفلاين بدل ما نعرضله الرئيسية */
      const off = await caches.match('./offline.html') || await cache.match('./offline.html');
      if (off) return off;
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    return new Response('offline', { status: 503 });
  })());
});
