// Offline support: keeps the app, its runtime and the course data on the phone.
const CACHE = 'mein-deutsch-v2';
const CORE = ['./', './index.html', './config.js', './manifest.webmanifest', './_runtime/react.js', './_runtime/react-dom.js', './_runtime/support.js', './assets/9af46b886407eadfe404eb5ac905bf93.json', './icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never cache Supabase (auth and progress must always be live).
  if (url.hostname.endsWith('.supabase.co')) return;
  const sameOrigin = url.origin === self.location.origin;
  const cacheable = sameOrigin || /(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(url.hostname);
  if (!cacheable) return;
  // Pages: network first so updates show up; everything else: cache first, refreshed in the background.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});
