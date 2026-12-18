/* Đồng Hành Tâm Linh — dùng được khi mất mạng.
   Trang đã mở sẽ được giữ lại trên máy bạn. Việc nạp điểm và tài khoản
   vẫn cần mạng, mình không giữ các việc đó trong bộ nhớ đệm. */
var CACHE = 'dong-hanh-v37';
var CORE = ['/offline.html', '/chia-se.html', '/nhat-ky.html', '/diem.html', '/logo.svg', '/manifest.webmanifest', '/pwa.js?v=20261216f', '/ui.css?v=20261216o', '/ui.js?v=20261216g', '/gon.css?v=20261216p', '/gon.js?v=20261216e', '/chat.css?v=20261216p', '/tuong-tay.js?v=20261216q', '/chat.js?v=20261216q', '/base.js?v=20261216q', '/agent.js?v=20261216q', '/account.js?v=20261216r', 'https://api.lll.vn/icon-192.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(new Request(u, {cache:'no-store'})).catch(function () { /* thiếu một file vẫn cài tiếp */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* api.lll.vn, thời tiết: để mạng lo */
  if (url.pathname.indexOf('thanh-toan') !== -1 || url.pathname.indexOf('tai-khoan') !== -1) return; /* nạp điểm + tài khoản luôn lấy bản mới */

  if (req.mode === 'navigate' || /\.html$/.test(url.pathname)) {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match('/offline.html');
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      var fresh = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || fresh;
    })
  );
});

/* anh-chat-l */
