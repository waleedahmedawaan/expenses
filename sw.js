// Offline support.
// Try the internet first (so updates show up), but if it is slow (> 3 s) or
// unavailable, use the copy saved on the phone so the app always opens.
const CACHE = 'expenses-v4';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
const TIMEOUT_MS = 3000;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fromCache(req) {
  return caches.match(req, { ignoreSearch: true }).then(hit =>
    hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)
  );
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  const network = fetch(req).then(res => {
    if (res && res.ok && res.type === 'basic') {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy));
    }
    return res;
  });
  // Let the download finish (and refresh the saved copy) even if we answered from the cache.
  event.waitUntil(network.catch(() => {}));

  event.respondWith(new Promise(resolve => {
    let settled = false;
    const finish = res => { if (!settled && res) { settled = true; resolve(res); } };

    const timer = setTimeout(() => { fromCache(req).then(finish); }, TIMEOUT_MS);

    network
      .then(res => { clearTimeout(timer); finish(res); })
      .catch(() => {
        clearTimeout(timer);
        fromCache(req).then(hit => {
          if (hit) finish(hit);
          else if (!settled) { settled = true; resolve(Response.error()); }
        });
      });
  }));
});
