// Сеть в приоритете, без связи — копия из кэша
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('lumi').then(cache => fetch(e.request)
    .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
    .catch(() => cache.match(e.request, { ignoreSearch: true }))));
});
