/* Service worker SI-SBPMP — versi 1b7717fa
   Aset statis: cache dulu (instan, bisa dibuka tanpa sinyal). config.js: jaringan dulu.
   Permintaan ke Apps Script (script.google.com) TIDAK PERNAH di-cache di sini. */
const CACHE = 'sbpmp-1b7717fa';
const INTI = ["./", "./index.html", "./css/style.css?v=1b7717fa", "./js/app.js?v=1b7717fa", "./js/config.js?v=1b7717fa", "./manifest.json", "./icons/icon-192.png", "./icons/favicon.svg", "./fonts/fa-solid-900.woff2", "./fonts/fa-regular-400.woff2", "./fonts/fa-brands-400.woff2", "./fonts/inter-latin-400-normal.woff2", "./fonts/inter-latin-500-normal.woff2", "./fonts/inter-latin-600-normal.woff2", "./fonts/inter-latin-700-normal.woff2", "./fonts/plus-jakarta-sans-latin-700-normal.woff2", "./fonts/plus-jakarta-sans-latin-800-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(INTI))); });
self.addEventListener('message', e => { if (e.data === 'lewati') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('sbpmp-') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then(c => c || fetch(r)).catch(() => fetch(r)));
    return;
  }
  if (/\/js\/config\.js$/.test(u.pathname)) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const k = res.clone(); caches.open(CACHE).then(c => c.put(r, k)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(r).then(c => c || fetch(r).then(res => {
    if (res.ok && res.type === 'basic') { const k = res.clone(); caches.open(CACHE).then(cc => cc.put(r, k)); }
    return res;
  })));
});
