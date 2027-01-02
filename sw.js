// Change the number in CACHE whenever you replace a page, so phones fetch the new copy.
// Change the number in TEXTS (here and in index.html) only if you replace a file in search/texts.
const CACHE = 'networks-10';
const TEXTS = 'networks-texts-3';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'app.js', 'app.css', 'quran/index.html', 'hadith/index.html', 'search/index.html', 'numbers/index.html', 'read/index.html', 'nuzul/index.html', 'dua/index.html',
  'img/quran.jpg', 'img/hadith.jpg', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png',
  'fonts/readex-pro-arabic-400-normal.woff2', 'fonts/readex-pro-arabic-600-normal.woff2',
  'fonts/readex-pro-latin-400-normal.woff2', 'fonts/readex-pro-latin-600-normal.woff2',
  'fonts/amiri-quran-arabic-400-normal.woff2', 'fonts/amiri-arabic-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('networks-') && x !== CACHE && x !== TEXTS).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (e.request.method !== 'GET' || !u.startsWith(self.registration.scope)) return;
  const text = u.includes('/search/texts/');
  e.respondWith(caches.open(text ? TEXTS : CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    if (hit) return hit;
    const r = await fetch(e.request);
    if (text && r.ok) c.put(e.request, r.clone()).catch(() => {});
    return r;
  }));
});
