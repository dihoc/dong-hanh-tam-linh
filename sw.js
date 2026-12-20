/* Đồng Hành Tâm Linh — dùng được khi mất mạng.
   Trang đã mở sẽ được giữ lại trên máy con. Việc nạp điểm và tài khoản
   vẫn cần mạng, thầy không giữ các việc đó trong bộ nhớ đệm. */
var CACHE = 'dong-hanh-v338-tocDo0651'; /*tocDo0651*/
var CORE = ['/offline.html', '/dai-tu.css?v=20261221kiemKhach0514', '/dai-tu.js?v=20261220kiemKhach1655', '/logo.svg', '/manifest.webmanifest', '/giay.css?v=20261219m', '/ui.css?v=20261218a', '/ui.js?v=20261220mattPocock1955', '/share.js?v=20261220mattPocock1955', 'https://api.lll.vn/icon-192.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(u).catch(function () { /* thiếu một file vẫn cài tiếp */ });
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

  /*tocDo0651: hien ban da luu ngay, tai ban moi o nen cho lan mo sau.
     Truoc day HTML/JS/CSS cho mang (no-store/no-cache) moi lan mo trang,
     may chu xa cham ~1 giay moi file nen dien thoai thay rat cham. */
  if (req.mode === 'navigate' || /\.(html|js|css)$/.test(url.pathname)) {
    e.respondWith(
      caches.open(CACHE).then(function (c) {
        return c.match(req, { ignoreSearch: req.mode === 'navigate' }).then(function (hit) {
          var fresh = fetch(req).then(function (res) {
            if (res && res.ok) c.put(req, res.clone());
            return res;
          }).catch(function () { return hit || c.match('/offline.html'); });
          if (hit) { e.waitUntil(fresh.catch(function () {})); return hit; }
          return fresh;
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

// kiemKhach1651

// kiemKhach1712

// xamLuanDai1715

// kiemKhach1724
