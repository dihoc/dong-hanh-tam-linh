/*goSw0736 banTho3DGoc0755: service worker tu huy — xoa sach cache, tu go dang ky,
   tai lai trang mot lan de thoat ban cu (ong tro 2-3 giay).
   Canh ban tho chinh nam inline trong index.html, khong can cache.*/
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (clients) {
        clients.forEach(function (c) {
          if ('navigate' in c) c.navigate(c.url).catch(function () {});
        });
      })
      .catch(function () {})
  );
});
self.addEventListener('fetch', function () { /* khong chan, mang thang */ });
