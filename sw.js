// Change the number whenever you replace any file, so phones fetch the new copy.
const CACHE = 'networks-1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'quran/index.html', 'hadith/index.html',
  'img/quran.jpg', 'img/hadith.jpg', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png',
  'fonts/readex-pro-arabic-400-normal.woff2', 'fonts/readex-pro-arabic-600-normal.woff2',
  'fonts/readex-pro-latin-400-normal.woff2', 'fonts/readex-pro-latin-600-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('networks-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
