/* Đồng Hành Tâm Linh — dùng được khi mất mạng.
   Trang đã mở sẽ được giữ lại trên máy con. Việc nạp điểm và tài khoản
   vẫn cần mạng, thầy không giữ các việc đó trong bộ nhớ đệm. */
var CACHE = 'dong-hanh-v281-qt73bbLuanDem2112';
var CORE = ['/offline.html', '/dai-tu.css?v=20261220tieuDeDam1926', '/dai-tu.js?v=20261220kiemKhach1655', '/hoi-thay.html', '/chia-se.html', '/nhat-ky.html', '/diem.html', '/logo.svg', '/manifest.webmanifest', '/giay.css?v=20261219m', '/i18n.js?v=20261218a', '/pwa.js?v=20261218b', '/ui.css?v=20261218a', '/ui.js?v=20261220mattPocock1955', '/share.js?v=20261220mattPocock1955', '/gon.css?v=20261216p', '/gon.js?v=20261216e', '/chat.css?v=20261216p', '/tuong-tay.js?v=20261218a', '/base.js?v=20261218c', '/account.js?v=20261220kiemKhach1945', 'https://api.lll.vn/icon-192.png'];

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
          return hit || caches.match('/offline.html', '/dai-tu.css?v=20261220tieuDeDam1926', '/dai-tu.js?v=20261220kiemKhach1655');
        });
      })
    );
    return;
  }

  /*kiemKhach0434: js/css lay ban moi truoc, khong de lan mo dau ban cu*/
  if (/\.(js|css)$/.test(url.pathname)) {
    e.respondWith(
      fetch(req, { cache: 'no-cache' }).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      }).catch(function () { return caches.match(req, { ignoreSearch: true }); })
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

// kiemKhach1651

// kiemKhach1712

// xamLuanDai1715

// kiemKhach1724
