/*
 * Humanitas offline cache (service worker)
 * - Pages, scripts and styles: network first, cache when offline or slow, so updates arrive automatically.
 * - Images and music: cache first (large files that rarely change), saved the first time they are shown.
 *   If images are replaced under the same name, bump MEDIA_CACHE.
 */
const CORE_CACHE = 'humanitas-core';
const MEDIA_CACHE = 'humanitas-media-v1';
const NETWORK_TIMEOUT_MS = 3000;

const CORE_FILES = [
  './',
  'index.html',
  'style.css',
  'favicon.svg',
  'manifest.webmanifest',
  'js/i18n.js',
  'js/lang-tw.js',
  'js/data-world.js',
  'js/data-tags.js',
  'js/data-decisions.js',
  'js/data-events.js',
  'js/engine.js',
  'js/storage.js',
  'js/music.js',
  'js/ui.js',
  'js/main.js',
  'js/pwa.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'img/brand/A01.webp',
  'img/brand/title.png',
  'version-history.md',
  'privacy.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CORE_CACHE).then(c => Promise.all(CORE_FILES.map(u =>
      c.add(new Request(u, { cache: 'reload' })).catch(err => console.warn('[sw] skipped', u, err))
    ))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('humanitas-media-') && k !== MEDIA_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Google Fonts and analytics go straight to the network
  if (req.headers.has('range')) return;             // let the browser stream music directly
  if (/\/(img|music)\//.test(url.pathname)) event.respondWith(cacheFirst(req));
  else event.respondWith(networkFirst(req));
});

async function cacheFirst(req) {
  const cached = await caches.match(req, { ignoreSearch: true });
  if (cached) return cached;
  const res = await fetch(req);
  if (res.ok && res.status === 200) (await caches.open(MEDIA_CACHE)).put(req, res.clone());
  return res;
}

async function networkFirst(req) {
  const cache = await caches.open(CORE_CACHE);
  const network = fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok) cache.put(req, res.clone());
    return res;
  });
  const timeout = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT_MS));
  try {
    const res = await Promise.race([network, timeout]);
    if (res) return res;
  } catch (e) { /* offline: use the cache below */ }
  const cached = await cache.match(req, { ignoreSearch: true });
  if (cached) return cached;
  return network;
}
