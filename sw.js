// Newest version when online, saved copy when offline.
const CACHE = 'planner-v1';
const FILES = ['/', '/styles.css', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin === location.origin) e.respondWith(networkFirst(e.request));
  else if (FONT_HOSTS.includes(url.hostname)) e.respondWith(cacheFirst(e.request));
});

async function save(request, response) {
  if (response.ok) (await caches.open(CACHE)).put(request, response.clone());
  return response;
}

async function networkFirst(request) {
  try {
    return await save(request, await fetch(request));
  } catch (err) {
    const hit = await caches.match(request) || (request.mode === 'navigate' && await caches.match('/'));
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(request) {
  return await caches.match(request) || save(request, await fetch(request));
}
