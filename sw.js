/* Đồng Hành Tâm Linh — dùng được khi mất mạng.
   Trang đã mở sẽ được giữ lại trên máy con. Việc nạp điểm và tài khoản
   vẫn cần mạng, thầy không giữ các việc đó trong bộ nhớ đệm. */
var CACHE = 'dong-hanh-runtime-v3'; /*swMangTruoc0733+canhChinh0734 cache moi, xoa sach ban cu*/ /*kiemKhach0730 zh-tw gia hien hanh + chia se*/ /*kiemKhach0720 share.js het vong lap observer*/ /*ongDuPhong0717 ep ban moi khi cache thieu marker*/ /*tocDo0659 cache on dinh, khong xoa ban da luu*/ /*banThoChinh0730*/
var CORE = ['/xem-que.html', '/tu-vi-online.html', '/hoi-thay.html', '/offline.html', '/giay.css?v=20261219m', '/dai-tu.css?v=20261220tieuDeDam1926', '/dai-tu.js?v=20261219xamCu1850', '/ui.css?v=20261218a', '/ui.js', '/share.js', '/logo.svg', '/manifest.webmanifest']; /*tocDo0659*/

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(CORE.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () { /* thiếu một file vẫn cài tiếp */ });
      })); /*ongDuPhong0717 precache bo qua HTTP cache cu*/
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  /*swMangTruoc0733: tu go ban cu — xoa sach moi cache truoc, trang chu
    khong bao gio nam trong cache nua nen khong con ong tro cu*/
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return caches.open(CACHE); })
      .then(function (c) { return Promise.all([c.delete('/'), c.delete('/index.html')]); })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* api.lll.vn, thời tiết: để mạng lo */
  if (url.pathname.indexOf('thanh-toan') !== -1 || url.pathname.indexOf('tai-khoan') !== -1) return; /* nạp điểm + tài khoản luôn lấy bản mới */

  /*swMangTruoc0733: trang chu LUON mang truoc, khong cache index;
    canh dh3d cung mang truoc de ep tai ban moi. Mat mang: offline.html.*/
  var laTrangChu = req.mode === 'navigate' && (url.pathname === '/' || url.pathname === '/index.html');
  if (laTrangChu || url.pathname === '/assets/dh3d.js') {
    e.respondWith(
      fetch(url.href, { cache: 'reload', credentials: 'same-origin' })
        .then(function (res) { if (res && res.ok) return res; throw new Error('bad'); })
        .catch(function () {
          return laTrangChu ? caches.match('/offline.html') : caches.match(req, { ignoreSearch: true });
        })
    );
    return;
  }

  /*tocDo0651: hien ban da luu ngay, tai ban moi o nen cho lan mo sau.
     Truoc day HTML/JS/CSS cho mang (no-store/no-cache) moi lan mo trang,
     may chu xa cham ~1 giay moi file nen dien thoai thay rat cham. */
  if (req.mode === 'navigate' || /\.(html|js|css)$/.test(url.pathname)) { /*tocDo0659 SWR*/
    e.respondWith(
      caches.open(CACHE).then(function (c) {
        return c.match(req, { ignoreSearch: req.mode === 'navigate' }).then(function (hit) {
          var fresh = fetch(req).then(function (res) {
            if (res && res.ok) c.put(req, res.clone());
            return res;
          }).catch(function () { return hit || c.match('/offline.html'); });
          if (!hit) return fresh;
          /*ongDuPhong0717: trang chu cache cu thieu marker thi lay ban moi
            ngay lan mo nay, khong tra ban den cu roi cho lan sau*/
          if (req.mode === 'navigate' && (url.pathname === '/' || url.pathname === '/index.html')) {
            return hit.clone().text().then(function (t) {
              if (t.indexOf('banThoChinh0730') > -1) /*banThoChinh0730 ep ban moi, cache cu an ong khong dung lai*/ { e.waitUntil(fresh.catch(function () {})); return hit; }
              return fetch(url.href, { cache: 'reload', credentials: 'same-origin' }).then(function (res) {
                if (res && res.ok) { c.put(req, res.clone()); return res; }
                return hit;
              }).catch(function () { return hit; });
            }).catch(function () { return hit; });
          }
          e.waitUntil(fresh.catch(function () {})); return hit;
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
