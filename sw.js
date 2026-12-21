// Offline support for BMJ Mahjong Scorer.
// BUILD_ID is replaced by tool/build_web.sh, so each deploy gets a new cache.
const BUILD_ID = 'e3e9eaf20d4a';
const CACHE = 'bmj-' + BUILD_ID;

// Always try the network first for these, so a new deploy is picked up.
const REVALIDATE = ['', 'index.html', 'flutter_bootstrap.js', 'manifest.json',
  'version.json', 'precache_manifest.json'];

// Only the CanvasKit builds Safari and Chrome load for a dart2js app.
const CANVASKIT_USED = ['canvaskit/canvaskit.js', 'canvaskit/canvaskit.wasm',
  'canvaskit/chromium/canvaskit.js', 'canvaskit/chromium/canvaskit.wasm'];

const scope = () => new URL(self.registration.scope);
const rel = (url) => new URL(url).pathname.slice(scope().pathname.length);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const res = await fetch('precache_manifest.json', { cache: 'no-cache' });
    const manifest = await res.json();
    const urls = manifest.entries
      .map((e) => e.url)
      .filter((u) => !u.startsWith('canvaskit/') || CANVASKIT_USED.includes(u))
      .filter((u) => !u.endsWith('.map'));
    await cache.addAll(['./', ...urls.filter((u) => u !== 'index.html')]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('bmj-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(scope().origin)) return;
  const path = rel(req.url);

  if (req.mode === 'navigate' || REVALIDATE.includes(path)) {
    // Network first, cached copy when offline.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req, { cache: 'no-cache' });
        if (fresh.ok) cache.put(req.mode === 'navigate' ? './' : req, fresh.clone());
        return fresh;
      } catch (e) {
        return (await cache.match(req.mode === 'navigate' ? './' : req)) ||
          (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }

  // Everything else: cache first, then network (and keep a copy).
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    if (hit) return hit;
    const fresh = await fetch(req);
    if (fresh.ok) cache.put(req, fresh.clone());
    return fresh;
  })());
});
