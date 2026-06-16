const CACHE_NAME = 'sql-studio-v1';
// قائمة الملفات المحلية التي سيتم حفظها للعمل بدون إنترنت
const ASSETS = [
  'index.html',
  'sql-wasm.js',
  'alasql.min.js',
  'logo.png',
  'manifest.json'
];

// تثبيت السيرفس وركر وحفظ الملفات
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// تفعيل السيرفس وركر وحذف الكاش القديم إن وجد
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// استدعاء الملفات من الكاش مباشرة عند عدم وجود إنترنت
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    })
  );
});
