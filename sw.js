// يخلّي التطبيق يفتح من غير نت، ويجيب آخر نسخة لما النت يبقى موجود
const CACHE = 'wird-2026-12-19f';
const FILES = ['/', '/index.html', '/manifest.webmanifest', '/favicon.png', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png', '/fonts/amiri-quran-arabic.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) {
    // الخطوط من جوجل: من الكاش لو موجودة
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    }).catch(() => r)));
    return;
  }
  // ملف رقم النسخة: من الشبكة دايمًا
  if (url.pathname === '/version.json') { e.respondWith(fetch(req, { cache: 'no-store' })); return; }
  // ملفات التطبيق: الشبكة الأول (من غير كاش المتصفح)، والكاش لو مفيش نت
  e.respondWith(fetch(req, { cache: 'no-store' }).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('/index.html'))));
});
