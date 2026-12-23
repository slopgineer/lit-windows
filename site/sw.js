// Lit windows service worker: makes the page work offline and installable.
// Pages (HTML) are network-first, so updates show up as soon as you're online.
// Everything else (fonts, icons) is cache-first. Bump CACHE when fonts, icons or the manifest change.
const CACHE = 'litwindows-v1';
const CORE = [
  './', 'index.html', 'manifest.webmanifest',
  'fonts/fonts.css', 'fonts/fraunces-latin.woff2', 'fonts/fraunces-latin-ext.woff2',
  'fonts/nunito-sans-latin.woff2', 'fonts/nunito-sans-latin-ext.woff2',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('litwindows-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req)
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); } return res; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
