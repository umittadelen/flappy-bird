// Lets the installed app work offline: use the network first, fall back to the saved copy.
const FILES = ['./', 'manifest.json', 'OSPixelSans.ttf', 'Sprite-0001.png', 'Sprite-0002.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open('flappy').then(c => c.addAll(FILES))));

self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok && e.request.method === 'GET') {
      const copy = res.clone();
      e.waitUntil(caches.open('flappy').then(c => c.put(e.request, copy)));
    }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
