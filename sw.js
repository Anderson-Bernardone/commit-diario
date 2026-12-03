/* Commit Diário service worker: offline shell + image cache. Bump SHELL_CACHE on every deploy. */
const SHELL_CACHE = 'cd-shell-v1.5.1';
const IMG_CACHE = 'cd-img-v1';
const SHELL = [
  './', 'index.html', 'styles.css?v=1.5.1', 'app.js?v=1.5.1', 'data/bank.json', 'data/study.json', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/nunito-latin-600-normal.woff2', 'fonts/nunito-latin-700-normal.woff2',
  'fonts/nunito-latin-800-normal.woff2', 'fonts/nunito-latin-900-normal.woff2',
  'sounds/correct.mp3', 'sounds/wrong.mp3', 'sounds/complete.mp3', 'sounds/chest.mp3', 'sounds/badge.mp3', 'sounds/sparkle.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL_CACHE && k !== IMG_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/data/img/')) {
    e.respondWith(caches.open(IMG_CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  // Shell and bank: network first (so updates show up right away), cache when offline or slow.
  e.respondWith(caches.open(SHELL_CACHE).then(c => {
    const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
    const timeout = new Promise(r => setTimeout(r, 3500)).then(() => c.match(req, { ignoreSearch: true }));
    return Promise.race([net.catch(() => c.match(req, { ignoreSearch: true })), timeout.then(hit => hit || net)])
      .then(res => res || c.match('index.html'));
  }));
});

self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'precache') return;
  const urls = e.data.urls || [];
  e.waitUntil(caches.open(IMG_CACHE).then(async c => {
    const have = new Set((await c.keys()).map(r => new URL(r.url).pathname));
    const base = new URL('./', self.registration.scope);
    const todo = urls.map(u => new URL(u, base)).filter(u => !have.has(u.pathname));
    let i = 0;
    const worker = async () => {
      while (i < todo.length) {
        const u = todo[i++];
        try { const res = await fetch(u); if (res.ok) await c.put(u, res); } catch (err) { /* offline, try next time */ }
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
  }));
});
