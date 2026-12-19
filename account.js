/* Đồng Hành Tâm Linh — tài khoản + điểm của con server (trang này v2).
   Giọng con/thầy. Không lưu mật khẩu, không lưu mã khôi phục:
   mã khôi phục chỉ hiện một lần sau đăng ký/khôi phục.
   Điểm chào mừng/chia sẻ vẫn ở trên máy này; điểm đã mua khi
   đăng nhập nằm ở ví server và đồng bộ về đây để con dùng chung. */
(function () {
  'use strict';
  var API = 'https://api.lll.vn';
  var SESSION_KEY = 'dhtl_session'; /* khoa token duy nhat toan site */
  var ACCOUNT_KEY = 'dhtl_account'; /* {email, points} khớp index */
  var ANON_KEY = 'dhtl_anon_id';
  var POINTS_KEY = 'dhtl_points';
  var PENDING_KEY = 'dhtl_pending_spends';
  var MOVED_KEY = 'dhtl_moved_orders';
  var CLAIMED_KEY = 'dhtl_claimed_orders';
  var ORDERS_KEY = 'dhtl_orders';
  var BROWSER_TOKEN_KEY = 'dhtl_browser_token';

  /* ---------- helpers thuần (test được bằng node) ---------- */
  function emailOk(e) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(e || '').trim()); }
  function planSpend(local, server, n) {
    local = Math.max(0, Math.floor(local) || 0);
    server = Math.max(0, Math.floor(server) || 0);
    n = Math.floor(n) || 0;
    if (n <= 0 || local + server < n) return null;
    var fromLocal = Math.min(local, n);
    return { fromLocal: fromLocal, fromServer: n - fromLocal };
  }
  function makeRef(prefix, now, rand) {
    return String(prefix || 'spend') + '-' + (now || Date.now()).toString(36) + '-' +
      Math.floor((rand == null ? Math.random() : rand) * 1e9).toString(36);
  }
  var ERRORS = {
    email: 'Con hãy kiểm tra lại email giúp thầy nhé, ví dụ: con@example.com.',
    email_taken: 'Email này đã có tài khoản rồi con ạ. Con đăng nhập giúp thầy, hoặc khôi phục bằng mã khôi phục nhé.',
    password_min_8: 'Mật khẩu cần ít nhất 8 ký tự con nhé.',
    bad_credentials: 'Email hoặc mật khẩu chưa đúng con ạ. Con kiểm tra lại giúp thầy nhé.',
    bad_recovery_code: 'Mã khôi phục chưa đúng con ạ. Con kiểm tra lại giúp thầy nhé.',
    too_many_attempts: 'Con đã thử nhiều lần rồi. Thầy tạm dừng một lúc, con chờ khoảng 15 phút rồi thử lại giúp thầy nhé.',
    auth: 'Phiên đăng nhập của con đã hết hạn. Con đăng nhập lại giúp thầy nhé.',
    insufficient: 'Điểm trong tài khoản của con chưa đủ cho lượt này con ạ.',
    email_mismatch: 'Mã đơn này thầy chưa chuyển vào tài khoản của con được con ạ. Con mở lại đúng máy đã tạo đơn, đăng nhập rồi nhập mã giúp thầy nhé.',
    order_not_yours: 'Mã đơn này thầy chưa chuyển vào tài khoản của con được, vì đơn được tạo ở máy khác. Con mở lại đúng máy đã tạo đơn, đăng nhập rồi nhập mã giúp thầy nhé.',
    payments_closed: 'Thầy chưa mở nạp điểm con ạ. Con dùng điểm tặng và điểm nhận miễn phí trước nhé.',
    already_claimed: 'Mã đơn này đã được cộng điểm vào một tài khoản khác rồi con ạ.',
    unpaid: 'Thầy chưa thấy thanh toán cho mã đơn này con ạ. Con kiểm tra lại giúp thầy nhé.',
    notfound: 'Thầy không tìm thấy mã đơn này con ạ. Con kiểm tra lại giúp thầy nhé.',
    points_ref: 'Thầy chưa trừ điểm được lúc này con ạ.',
    google_not_configured: 'Đăng nhập bằng Gmail thầy đang mở con ạ. Con dùng email và mật khẩu giúp thầy trước nhé.',
    google_invalid: 'Gmail chưa xác nhận được lần đăng nhập này con ạ. Con thử lại giúp thầy nhé.',
    google_email_unverified: 'Email Gmail của con chưa được Google xác minh con ạ.',
    birthdate: 'Ngày sinh con ghi chưa đúng con ạ. Con kiểm tra lại giúp thầy nhé, ví dụ 26/02/1987.',
    confirm: 'Con gõ chữ XOA để xác nhận xoá tài khoản giúp thầy nhé.'
  };
  function errMsg(code) {
    return ERRORS[code] || 'Thầy chưa làm được việc này lúc này con ạ. Con thử lại sau ít phút giúp thầy nhé.';
  }
  function reasonLabel(reason) {
    return { order: 'Con nạp điểm', spend: 'Con dùng điểm', admin: 'Thầy điều chỉnh điểm cho con' }[reason] || 'Điểm thay đổi';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { emailOk: emailOk, planSpend: planSpend, makeRef: makeRef, errMsg: errMsg, reasonLabel: reasonLabel };
  }
  if (typeof document === 'undefined') return;

  /* ---------- lưu trữ trên máy ---------- */
  function lsGet(k, fallback) {
    try { var v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function session() {
    var token = null;
    try { token = localStorage.getItem(SESSION_KEY);
      if (!token) { token = localStorage.getItem('dhtl_token');
        if (token) localStorage.setItem(SESSION_KEY, token); }
      if (token) localStorage.removeItem('dhtl_token');
    } catch (e) {}
    if (!token) return null;
    var a = lsGet(ACCOUNT_KEY, null) || {};
    return { token: token, email: a.email || null };
  }
  function saveSession(token, email, points, profile) {
    try { localStorage.setItem(SESSION_KEY, token); localStorage.removeItem('dhtl_token'); } catch (e) {}
    var a = lsGet(ACCOUNT_KEY, {}) || {};
    a.email = email; a.points = points;
    if (profile) { a.name = profile.name || ''; a.birthdate = profile.birthdate || '';
      a.provider = profile.provider || 'email'; a.hasGoogle = !!profile.hasGoogle; }
    lsSet(ACCOUNT_KEY, a);
  }
  function profile() { return lsGet(ACCOUNT_KEY, {}) || {}; }
  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); localStorage.removeItem('dhtl_token'); localStorage.removeItem(ACCOUNT_KEY); localStorage.removeItem(PENDING_KEY); } catch (e) {}
  }
  function isLoggedIn() { return !!session(); }
  function anonId() {
    var id = null;
    try { id = localStorage.getItem(ANON_KEY); } catch (e) {}
    if (!id) {
      id = makeRef('anon');
      try { localStorage.setItem(ANON_KEY, id); } catch (e) {}
    }
    return id;
  }
  function localWallet() {
    var w = lsGet(POINTS_KEY, null);
    if (!w || typeof w.balance !== 'number') {
      w = { balance: 0, welcome: 1, welcome100: 1, ledger: [] }; /* 100 diem chao mung chi tang mot lan o may chu khi dang ky */
      lsSet(POINTS_KEY, w);
    }
    return w;
  }
  function saveLocalWallet(w) {
    lsSet(POINTS_KEY, w);
    if (typeof window.renderPoints === 'function') window.renderPoints();
  }
  function serverBalance() {
    if (!isLoggedIn()) return 0;
    var a = lsGet(ACCOUNT_KEY, null);
    return (a && typeof a.points === 'number') ? a.points : 0;
  }
  function setServerBalance(n, email) {
    var a = lsGet(ACCOUNT_KEY, null) || {};
    a.points = Math.max(0, Math.floor(n) || 0);
    if (email) a.email = email;
    lsSet(ACCOUNT_KEY, a);
    if (typeof window.renderPoints === 'function') window.renderPoints();
  }

  /* ---------- gọi API ---------- */
  function api(path, opts) {
    opts = opts || {};
    var headers = { 'Content-Type': 'application/json' };
    var s = session();
    if (s && opts.auth !== false) headers.Authorization = 'Bearer ' + s.token;
    return fetch(API + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      keepalive: !!opts.keepalive
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok || (d && d.ok === false)) {
          var err = new Error((d && d.error) || ('http_' + r.status));
          err.code = (d && d.error) || null;
          err.status = r.status;
          err.data = d;
          throw err;
        }
        return d;
      });
    });
  }

  /* ---------- sự kiện ẩn danh (funnel) ---------- */
  function track(name, props) {
    try {
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
      var clean = { page: location.pathname.replace(/^\//, '') || 'index.html' };
      if (props) for (var k in props) {
        if (!/email|name|phone|token|password/i.test(k)) clean[k] = String(props[k]).slice(0, 60);
      }
      var body = JSON.stringify({ name: name, anonId: anonId(), props: clean });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(API + '/event', new Blob([body], { type: 'text/plain' }));
      } else {
        fetch(API + '/event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
      }
    } catch (e) {}
  }

  /* ---------- trừ điểm ví server (idempotent theo ref) ---------- */
  function queueSpend(points, ref) {
    var q = lsGet(PENDING_KEY, []);
    var em=(profile()||{}).email||''; if (!q.some(function (x) { return x.ref === ref; })) q.push({ points: points, ref: ref, email: em });
    lsSet(PENDING_KEY, q);
  }
  function spendServer(points) {
    if (!points || points <= 0) return Promise.resolve(true);
    var ref = makeRef('spend');
    return api('/wallet/spend', { method: 'POST', body: { points: points, ref: ref } })
      .then(function (d) { setServerBalance(d.balance); return true; })
      .catch(function (err) {
        if (err && err.code === 'insufficient') {
          /* Ví server thật sự thiếu (có thể con vừa dùng ở máy khác):
             đồng bộ lại số đúng và báo con, không xếp hàng thử lại. */
          syncWallet();
          say('Điểm trong tài khoản của con vừa thay đổi ở nơi khác nên lượt trừ này chưa qua được con ạ. Thầy đã đồng bộ lại số điểm đúng cho con rồi nhé.');
          return false;
        }
        /* Mất mạng: giữ ref này để gửi lại sau, server không trừ hai lần. */
        queueSpend(points, ref);
        return true;
      });
  }
  function flushPendingSpends() {
    var q = lsGet(PENDING_KEY, []);
    var em=(profile()||{}).email||''; q=q.filter(function(x){return !x.email||x.email===em});
    if (!q.length || !isLoggedIn()) return Promise.resolve();
    var chain = Promise.resolve();
    q.slice().forEach(function (item) {
      chain = chain.then(function () {
        return api('/wallet/spend', { method: 'POST', body: { points: item.points, ref: item.ref } })
          .then(function () {
            lsSet(PENDING_KEY, lsGet(PENDING_KEY, []).filter(function (x) { return x.ref !== item.ref; }));
          })
          .catch(function (err) {
            if (err && err.code === 'insufficient') {
              lsSet(PENDING_KEY, lsGet(PENDING_KEY, []).filter(function (x) { return x.ref !== item.ref; }));
            }
          });
      });
    });
    return chain;
  }

  /* ---------- chuyển đơn đã trả tiền vào ví server ---------- */
  function markMoved(code, points) {
    var moved = lsGet(MOVED_KEY, []);
    if (moved.indexOf(code) >= 0) return;
    moved.push(code);
    lsSet(MOVED_KEY, moved);
    /* Đơn này trước đây đã cộng vào ví trên máy: trừ lại ở máy để
       tổng điểm không bị tính hai lần khi điểm đã sang ví server. */
    var claimed = lsGet(CLAIMED_KEY, []);
    if (claimed.indexOf(code) >= 0 && points) {
      var w = localWallet();
      w.balance = Math.max(0, w.balance - points);
      w.ledger = w.ledger || [];
      w.ledger.unshift({ d: new Date().toISOString(), n: -points, why: 'Thầy đã chuyển điểm của mã đơn ' + code + ' vào tài khoản của con' });
      w.ledger = w.ledger.slice(0, 100);
      saveLocalWallet(w);
    }
  }
  function recoverOrder(code) {
    var token = null;
    try { token = localStorage.getItem(BROWSER_TOKEN_KEY); } catch (e) {}
    var body = { code: String(code || '').trim().toUpperCase() };
    if (token) body.token = token;
    return api('/wallet/recover-order', { method: 'POST', body: body }).then(function (d) {
      markMoved(body.code, d.points);
      setServerBalance(d.balance);
      return d;
    });
  }
  function claimLocalOrders() {
    if (!isLoggedIn()) return Promise.resolve();
    var orders = lsGet(ORDERS_KEY, []);
    var moved = lsGet(MOVED_KEY, []);
    var codes = orders.map(function (o) { return o && o.code; })
      .filter(function (c) { return c && moved.indexOf(c) < 0; }).slice(-20);
    var chain = Promise.resolve();
    codes.forEach(function (code) {
      chain = chain.then(function () { return recoverOrder(code).catch(function () {}); });
    });
    return chain;
  }

  /* ---------- đồng bộ ví ---------- */
  function syncWallet() {
    if (!isLoggedIn()) { renderAccount(); return Promise.resolve(null); }
    return flushPendingSpends()
      .then(function () { return api('/me'); })
      .then(function (d) {
        var s2 = session();
        if (s2) saveSession(s2.token, d.user.email, d.user.points, d.user);
        setServerBalance(d.user.points, d.user.email);
        renderAccount();
        return d.user;
      })
      .catch(function (err) {
        if (err && err.status === 401) {
          clearSession();
          if (typeof window.renderPoints === 'function') window.renderPoints();
          renderAccount();
          say('Phiên đăng nhập của con đã hết hạn. Con đăng nhập lại giúp thầy nhé, điểm của con vẫn còn nguyên.');
          return null;
        }
        renderAccount();
        return null;
      });
  }

  /* ---------- biên nhận ---------- */
  function openReceipt(code) {
    track('receipt_view', { code: code });
    var win = window.open('', '_blank');
    return fetch(API + '/receipt?code=' + encodeURIComponent(code), {
      headers: session() ? { Authorization: 'Bearer ' + session().token } : {}
    }).then(function (r) {
      if (!r.ok) throw new Error('receipt');
      return r.blob();
    }).then(function (blob) {
      var url = URL.createObjectURL(blob);
      if (win) win.location = url; else window.open(url, '_blank');
    }).catch(function () {
      if (win) win.close();
      say('Thầy chưa mở được biên nhận lúc này con ạ. Con thử lại sau ít phút giúp thầy nhé.');
    });
  }

  /* ---------- lịch sử điểm + đơn ---------- */
  function esc(x) {
    return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(iso) {
    try { return new Date(iso).toLocaleString('vi-VN'); } catch (e) { return String(iso || ''); }
  }
  function loadHistory() {
    var box = document.getElementById('accountHistory');
    if (!box) return Promise.resolve();
    box.innerHTML = '<p class="note">Thầy đang mở lịch sử của con…</p>';
    return Promise.all([api('/wallet/history'), api('/orders/mine')]).then(function (res) {
      var hist = res[0].history || [];
      var orders = res[1].orders || [];
      setServerBalance(res[0].points);
      var html = '<h4>Lịch sử điểm trong tài khoản của con</h4>';
      html += hist.length ? '<ul>' + hist.map(function (h) {
        return '<li>' + esc(fmtDate(h.created)) + ' — ' + esc(reasonLabel(h.reason)) +
          ' <b>' + (h.delta > 0 ? '+' : '') + esc(h.delta) + ' điểm</b>' +
          (h.ref ? ' (mã ' + esc(h.ref) + ')' : '') +
          (typeof h.balanceAfter === 'number' ? ', còn ' + esc(h.balanceAfter) + ' điểm' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="note">Điểm trong tài khoản của con chưa có lượt điểm nào con ạ.</p>';
      html += '<h4>Đơn nạp điểm của con</h4>';
      html += orders.length ? '<ul>' + orders.map(function (o) {
        var paid = o.status === 'paid';
        return '<li>Mã đơn <b>' + esc(o.code) + '</b> — ' + esc(Number(o.amount).toLocaleString('vi-VN')) + 'đ, ' +
          esc(o.points) + ' điểm, ' + (paid ? 'đã thanh toán' : 'chưa thanh toán') +
          (o.paidAt ? ' (' + esc(fmtDate(o.paidAt)) + ')' : '') +
          (paid ? ' <button type="button" class="ghost" data-receipt="' + esc(o.code) + '" style="width:auto">Con muốn xem biên nhận</button>' : '') +
          '</li>';
      }).join('') + '</ul>' : '<p class="note">Con chưa có đơn nạp điểm nào gắn với tài khoản này con ạ.</p>';
      box.innerHTML = html;
      Array.prototype.forEach.call(box.querySelectorAll('[data-receipt]'), function (b) {
        b.onclick = function () { openReceipt(b.getAttribute('data-receipt')); };
      });
    }).catch(function (err) {
      box.innerHTML = '<p class="note">' + esc(errMsg(err && err.code)) + '</p>';
    });
  }

  /* ---------- giao diện tài khoản ---------- */
  function say(text) {
    var el = document.getElementById('accountMsg');
    if (el) { el.textContent = text; el.style.fontWeight = '700'; el.scrollIntoView({ block: 'center' }); }
  }
  var pendingRecoveryCode = null;
  function showRecoveryOnce(code) {
    if (code) pendingRecoveryCode = code;
    code = pendingRecoveryCode;
    var box = document.getElementById('recoveryOnce');
    if (!box || !code) return;
    box.hidden = false;
    box.innerHTML = '<div style="background:#241b12;border:2px solid #d9a94f;border-radius:12px;padding:16px;margin:12px 0">' +
      '<p style="color:#f5efe4!important;font-size:18px;margin:0 0 10px"><b style="color:#f5efe4!important">Mã khôi phục của con đây, thầy chỉ hiện một lần này thôi con nhé:</b></p>' +
      '<p class="shareCode" style="font-size:24px;font-weight:800;letter-spacing:1px;background:#101a3a;color:#ffe9a8!important;border:1px solid #d9a94f;border-radius:12px;padding:14px;text-align:center;word-break:break-all;margin:0">' + esc(code) + '</p>' +
      '<p style="color:#f5efe4!important">Con hãy chép mã này ra giấy hoặc lưu vào nơi an toàn giúp thầy nhé. Nếu con quên mật khẩu, con cần mã này để vào lại tài khoản. Thầy không lưu mã này trên máy của con và không hiện lại được đâu con ạ.</p>' +
      '<p><button type="button" class="btn" id="recoveryCopy" style="width:auto">Con muốn chép mã này</button> ' +
      '<button type="button" class="ghost" id="recoveryDone" style="width:auto;color:#ffe9a8;border-color:#d9a94f">Con đã lưu mã rồi</button></p></div>';
    var copy = document.getElementById('recoveryCopy');
    if (copy) copy.onclick = function () {
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { copy.textContent = 'Thầy đã chép giúp con rồi nhé'; });
    };
    var done = document.getElementById('recoveryDone');
    if (done) done.onclick = function () { pendingRecoveryCode = null; box.hidden = true; box.innerHTML = ''; };
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function afterAuth(d, eventName) {
    saveSession(d.token, d.user.email, d.user.points, d.user);
    setServerBalance(d.user.points, d.user.email);
    track(eventName);
    renderAccount();
    return claimLocalOrders().then(function () {
      var refDone = null;
      try { refDone = localStorage.getItem('dhtl_ref'); } catch (e) {}
      if (!refDone) return null;
      var dev = null;
      try { dev = localStorage.getItem('dhtl_device') || anonId(); } catch (e) { dev = anonId(); }
      return api('/referral/complete', { method: 'POST', body: { code: refDone, deviceId: dev } })
        .then(function () { try { localStorage.removeItem('dhtl_ref'); } catch (e) {} })
        .catch(function () {});
    }).then(syncWallet).then(function () {
      try {
        var pd = JSON.parse(localStorage.getItem('dhtl_fu_pending') || 'null');
        if (pd && (pd.page === 'index.html' || pd.page === 'hoi-thay.html')) {
          var box2 = document.getElementById('accountBox');
          if (box2) {
            var back = document.createElement('div');
            back.style.cssText = 'background:rgba(217,169,79,.18);border:2.5px solid #d9a94f;border-radius:14px;padding:18px 16px;margin:14px 0;text-align:center';
            back.innerHTML = '<div style="font-size:22px;font-weight:900;margin-bottom:8px">Con đăng nhập xong rồi</div>' +
              '<div style="font-size:17px;line-height:1.55;margin-bottom:14px">Câu hỏi thêm của con thầy vẫn giữ nguyên. Con quay lại là hỏi tiếp ngay nhé.</div>' +
              '<a href="' + pd.page + '" style="display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px;background:#8c2f22;color:#fff;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none">Quay lại hỏi thầy tiếp</a>';
            box2.insertBefore(back, box2.firstChild);
            back.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      } catch (e) {}
      if (d.recoveryCode) showRecoveryOnce(d.recoveryCode);
      say('Thầy đã đồng bộ điểm của con rồi nhé. Con đang có ' + serverBalance() +
        ' điểm trong tài khoản của con.');
    });
  }

  function initGoogle() {
    var note = document.getElementById('googleNote');
    api('/auth/config', { auth: false }).then(function (cfg) {
      if (!cfg.googleEnabled || !cfg.googleClientId) {
        if (note) note.textContent = 'Đăng nhập bằng Gmail thầy đang mở con ạ. Con dùng email và mật khẩu giúp thầy trước nhé.';
        return;
      }
      var start = function () {
        if (!window.google || !window.google.accounts) return;
        window.google.accounts.id.initialize({
          client_id: cfg.googleClientId,
          callback: function (resp) {
            say('Thầy đang đăng nhập bằng Gmail cho con…');
            var ref = null;
            try { ref = new URLSearchParams(location.search).get('moi') || localStorage.getItem('dhtl_ref'); } catch (e) {}
            api('/auth/google', { method: 'POST', auth: false,
              body: { credential: resp.credential, ref: ref } })
              .then(function (d) { return afterAuth(d, d.isNew ? 'signup' : 'login'); })
              .catch(function (err) { say(errMsg(err && err.code)); });
          }
        });
        var btn = document.getElementById('googleBtn');
        if (btn) window.google.accounts.id.renderButton(btn,
          { theme: 'outline', size: 'large', text: 'continue_with', locale: 'vi', width: 320 });
      };
      if (window.google && window.google.accounts) start();
      else {
        var sc = document.createElement('script');
        sc.src = 'https://accounts.google.com/gsi/client';
        sc.async = true; sc.onload = start;
        sc.onerror = function () { if (note) note.textContent = 'Thầy chưa tải được nút Gmail con ạ. Con dùng email và mật khẩu giúp thầy nhé.'; };
        document.head.appendChild(sc);
      }
    }).catch(function () {
      if (note) note.textContent = 'Con dùng email và mật khẩu giúp thầy nhé.';
    });
  }

  function updateAuthBtn() {
    var ab = document.getElementById('authBtn');
    if (!ab) return;
    var s = session();
    if (s && s.email) {
      var pts = serverBalance();
      ab.textContent = 'Tài khoản của con · ' + s.email + (pts ? ' · ' + pts + ' điểm' : '');
      ab.title = 'Con đang đăng nhập bằng ' + s.email;
      ab.setAttribute('aria-label', 'Tài khoản của con, con đang đăng nhập bằng ' + s.email);
    } else if (s) {
      ab.textContent = 'Tài khoản của con';
      ab.title = 'Con đang đăng nhập';
    } else {
      ab.textContent = 'Đăng nhập / Đăng ký';
      ab.removeAttribute('title');
      ab.setAttribute('aria-label', 'Đăng nhập hoặc đăng ký tài khoản');
    }
    /* Menu xổ + chân trang cũng đổi theo trạng thái đăng nhập */
    Array.prototype.forEach.call(document.querySelectorAll('a[href$="#tai-khoan"],a[href*="tai-khoan.html"]'), function (a) {
      if (a.id === 'authBtn') return;
      a.textContent = s ? 'Tài khoản của con' : 'Đăng nhập / Đăng ký';
    });
  }
  function renderAccount() {
    if (window.dhtlRefreshAuthNav) window.dhtlRefreshAuthNav();
    updateAuthBtn();
    var box = document.getElementById('accountBox');
    if (!box) return;
    var s = session();
    if (!s) {
      box.innerHTML =
        '<p>Con chưa đăng nhập. Con đọc phần đầu miễn phí, con không cần tài khoản đâu. ' +
        'Con tạo tài khoản thì thầy tặng con 100 điểm chào mừng vào tài khoản, đổi máy con đăng nhập lại là dùng tiếp được nhé.</p>' +
        '<label for="acctEmail">Email của con</label>' +
        '<input type="email" id="acctEmail" autocomplete="email" placeholder="Ví dụ: con@example.com" style="width:100%;box-sizing:border-box">' +
        '<label for="acctPass">Mật khẩu của con (ít nhất 8 ký tự)</label>' +
        '<input type="password" id="acctPass" autocomplete="current-password" minlength="8" style="width:100%;box-sizing:border-box">' +
        '<p><button type="button" class="btn" id="acctLogin" style="width:auto">Con muốn đăng nhập</button> ' +
        '<button type="button" class="ghost" id="acctRegister" style="width:auto">Con muốn tạo tài khoản</button></p>' +
        '<div id="googleBox" style="margin:14px 0"><p class="note">Hoặc con đăng nhập nhanh bằng Gmail của con nhé:</p><div id="googleBtn"></div><p class="note" id="googleNote"></p></div>' +
        '<p class="note">Thầy chưa gửi thư xác minh email được con ạ, nên con hãy dùng đúng email của con và giữ kỹ mã khôi phục thầy hiện sau khi tạo tài khoản nhé. Thầy không lưu mật khẩu của con trên máy này đâu.</p>' +
        '<details><summary>Con quên mật khẩu rồi à?</summary>' +
        '<p>Con ghi email, mã khôi phục và mật khẩu mới giúp thầy nhé. Mã khôi phục cũ sẽ hết dùng được, thầy hiện mã mới cho con một lần.</p>' +
        '<label for="recEmail">Email của con</label><input type="email" id="recEmail" autocomplete="email" style="width:100%;box-sizing:border-box">' +
        '<label for="recCode">Mã khôi phục của con</label><input type="text" id="recCode" autocomplete="off" placeholder="DH-XXXX-XXXX-XXXX" style="width:100%;box-sizing:border-box">' +
        '<label for="recPass">Mật khẩu mới của con (ít nhất 8 ký tự)</label><input type="password" id="recPass" autocomplete="new-password" minlength="8" style="width:100%;box-sizing:border-box">' +
        '<p><button type="button" class="btn" id="acctRecover" style="width:auto">Con muốn khôi phục tài khoản</button></p></details>' +
        '<div id="recoveryOnce" hidden></div><p class="note" id="accountMsg" aria-live="polite"></p>';
      var emailEl = document.getElementById('acctEmail');
      var passEl = document.getElementById('acctPass');
      try {
        var wait = localStorage.getItem('dhtl_waitlist_email');
        if (wait) emailEl.value = wait;
      } catch (e) {}
      document.getElementById('acctRegister').onclick = function () {
        var email = emailEl.value.trim(), pass = passEl.value;
        if (!emailOk(email)) return say(errMsg('email'));
        if (!pass || pass.length < 8) return say(errMsg('password_min_8'));
        say('Thầy đang tạo tài khoản cho con…');
        var refReg = null;
        try { refReg = new URLSearchParams(location.search).get('moi') || localStorage.getItem('dhtl_ref'); } catch (e) {}
        api('/auth/register', { method: 'POST', auth: false, body: { email: email, password: pass, ref: refReg } })
          .then(function (d) { return afterAuth(d, 'signup'); })
          .catch(function (err) { say(errMsg(err && err.code)); });
      };
      document.getElementById('acctLogin').onclick = function () {
        var email = emailEl.value.trim(), pass = passEl.value;
        if (!emailOk(email)) return say(errMsg('email'));
        if (!pass) return say('Con ghi mật khẩu giúp thầy nhé.');
        say('Thầy đang đăng nhập cho con…');
        api('/auth/login', { method: 'POST', auth: false, body: { email: email, password: pass } })
          .then(function (d) { return afterAuth(d, 'login'); })
          .catch(function (err) { say(errMsg(err && err.code)); });
      };
      document.getElementById('acctRecover').onclick = function () {
        var email = document.getElementById('recEmail').value.trim();
        var code = document.getElementById('recCode').value.trim();
        var pass = document.getElementById('recPass').value;
        if (!emailOk(email)) return say(errMsg('email'));
        if (!code) return say('Con ghi mã khôi phục giúp thầy nhé.');
        if (!pass || pass.length < 8) return say(errMsg('password_min_8'));
        say('Thầy đang khôi phục tài khoản cho con…');
        api('/auth/recover', { method: 'POST', auth: false, body: { email: email, recoveryCode: code, newPassword: pass } })
          .then(function (d) { return afterAuth(d, 'login'); })
          .catch(function (err) { say(errMsg(err && err.code)); });
      };
      try {
        var dang = new URLSearchParams(location.search).get('dang');
        var pd0 = JSON.parse(localStorage.getItem('dhtl_fu_pending') || 'null');
        if (pd0 && pd0.q) say('Thầy giữ nguyên câu hỏi của con rồi. Con đăng nhập hoặc đăng ký xong, thầy đưa con quay lại hỏi tiếp ngay nhé.');
        if (dang === 'ky' || dang === 'nhap') {
          var bb = document.getElementById(dang === 'ky' ? 'acctRegister' : 'acctLogin');
          if (bb) { bb.style.cssText += ';min-height:56px;font-size:18px;font-weight:900;outline:3px solid #d9a94f'; }
          if (emailEl) emailEl.focus();
        }
      } catch (e) {}
      initGoogle();
      return;
    }
    box.innerHTML =
      '<p>Con đang đăng nhập bằng <b>' + esc(s.email || '') + '</b> nhé.</p>' +
      '<p>Điểm của con: <b>' + esc(serverBalance()) + ' điểm</b> trong tài khoản của con. ' +
      'Đổi máy con đăng nhập lại là thấy nguyên số điểm này nhé.</p>' +
      '<p><button type="button" class="btn" id="acctSync" style="width:auto">Con muốn đồng bộ điểm của con</button> ' +
      '<button type="button" class="ghost" id="acctHistory" style="width:auto">Con muốn xem lịch sử điểm và đơn</button> ' +
      '<button type="button" class="ghost" id="acctLogout" style="width:auto">Con muốn đăng xuất</button></p>' +
      '<details><summary>Con có mã đơn đã trả tiền ở máy khác không?</summary>' +
      '<p>Con hãy ghi mã đơn vào đây nhé, thầy chuyển điểm của đơn đó vào tài khoản của con. Con nhập mã ở đúng máy đã tạo đơn giúp thầy nhé.</p>' +
      '<label for="recoverOrderCode">Mã đơn của con</label>' +
      '<input type="text" id="recoverOrderCode" autocomplete="off" placeholder="Ví dụ: DHAB12CD" style="width:100%;box-sizing:border-box">' +
      '<p><button type="button" class="btn" id="acctRecoverOrder" style="width:auto">Con muốn chuyển điểm của mã đơn này vào tài khoản của con</button></p></details>' +
      '<details open><summary>Hồ sơ của con</summary>' +
      '<p class="note">Con ghi tên và ngày sinh thì thầy chào con thân hơn và gợi ý sát hơn nhé. Con gõ liền 8 số, thầy tự chèn dấu giúp con, ví dụ gõ 26021987 thành 26/02/1987. Con cũng có thể bấm nút chọn trên lịch.</p>' +
      '<label for="profName">Tên của con</label><input type="text" id="profName" autocomplete="name" value="' + esc(profile().name || '') + '" style="width:100%;box-sizing:border-box">' +
      '<label for="profBirth">Ngày sinh của con</label>' +
      '<div style="display:flex;gap:8px;align-items:stretch"><input type="text" id="profBirth" inputmode="numeric" autocomplete="bday" enterkeyhint="done" maxlength="10" placeholder="26/02/1987" aria-describedby="profBirthHint profBirthMsg" value="' + esc(profile().birthdate ? profile().birthdate.split('-').reverse().join('/') : '') + '" style="flex:1;min-width:0;box-sizing:border-box">' +
      '<button type="button" class="ghost" id="profBirthPick" style="width:auto;flex:0 0 auto;margin:0">Chọn trên lịch</button></div>' +
      '<input type="date" id="profBirthCal" aria-hidden="true" tabindex="-1" style="position:absolute;opacity:0;pointer-events:none;width:1px;height:1px">' +
      '<p class="note" id="profBirthHint" style="margin:6px 0 0">Con gõ liền 8 số cũng được, thầy tự thêm dấu / giúp con.</p>' +
      '<label>Giờ sinh của con</label>' +
      '<div style="display:flex;gap:8px;align-items:center"><input type="text" id="profHour" inputmode="numeric" enterkeyhint="next" maxlength="2" placeholder="Giờ (0–23)" style="flex:1;min-width:0;box-sizing:border-box">' +
      '<input type="text" id="profMinute" inputmode="numeric" enterkeyhint="done" maxlength="2" placeholder="Phút" style="flex:1;min-width:0;box-sizing:border-box"></div>' +
      '<label style="display:block;margin:10px 0;font-size:17px"><input type="checkbox" id="profHourUnknown" style="width:auto;margin-right:10px">Con chưa biết giờ sinh</label>' +
      '<p class="note" style="background:#fff7e0;border:1px solid #d9a94f;border-radius:7px;padding:12px 14px;color:#2b2118">Chưa biết giờ sinh thì thầy <b>chưa lập lá số và chưa xem Tứ Trụ</b> cho con được, vì thiếu giờ là thiếu một trụ, lập ra sẽ sai. Con tìm giúp thầy nhé: xem <b>giấy chứng sinh</b> (thường ghi giờ), hỏi <b>mẹ hoặc người có mặt lúc con sinh</b>, hoặc nhớ lại lúc đó <b>sáng hay tối, gần bữa cơm nào</b> rồi sang trang Hỏi thầy, bấm “Ngày giờ sinh của con” kể thầy nghe, thầy thu hẹp dần giúp con. Con đừng đoán giờ nhé.</p>' +
      '<label for="profPlace">Nơi con sinh (tỉnh, thành hoặc nước)</label><input type="text" id="profPlace" placeholder="Ví dụ: Hà Nội" style="width:100%;box-sizing:border-box">' +
      '<label>Con là</label><div style="display:flex;gap:18px;margin:6px 0 4px;font-size:17px">' +
      '<label><input type="radio" name="profGender" value="nam" style="width:auto;margin-right:8px">Nam</label>' +
      '<label><input type="radio" name="profGender" value="nu" style="width:auto;margin-right:8px">Nữ</label></div>' +
      '<p id="profBirthMsg" aria-live="polite" style="min-height:24px;margin:6px 0 0;font-weight:700"></p>' +
      '<p><button type="button" class="btn" id="profSave" style="width:auto">Con muốn lưu hồ sơ</button></p></details>' +
      '<details open><summary>Kho thẻ của con</summary>' +
      '<p class="note">Mọi điều liên quan tới lá số, thời vận, năm và màu sắc của con đều ở đây. Mỗi thẻ con mở một lần dùng <b>10 điểm</b>, mở lại thẻ đã mở không trừ thêm. Thẻ lá số và đại vận cần đủ giờ sinh, nơi sinh, giới tính; chưa biết giờ thì thầy chưa lập, chưa trừ điểm.</p>' +
      '<div id="khoThe"></div><p id="khoTheMsg" aria-live="polite" style="min-height:24px;font-weight:700"></p></details>' +
      '<details><summary>Đổi mật khẩu của con</summary>' +
      '<label for="oldPass">Mật khẩu hiện tại của con</label><input type="password" id="oldPass" autocomplete="current-password" style="width:100%;box-sizing:border-box">' +
      '<label for="newPass">Mật khẩu mới của con (ít nhất 8 ký tự)</label><input type="password" id="newPass" autocomplete="new-password" minlength="8" style="width:100%;box-sizing:border-box">' +
      '<p><button type="button" class="btn" id="acctChangePass" style="width:auto">Con muốn đổi mật khẩu</button></p></details>' +
      '<p><button type="button" class="ghost" id="acctLogoutAll" style="width:auto">Con muốn đăng xuất khỏi mọi máy</button></p>' +
      '<details><summary>Xoá tài khoản của con</summary>' +
      '<p>Con xoá tài khoản thì điểm của con, lịch sử điểm và hồ sơ trong tài khoản sẽ bị xoá hẳn, không khôi phục được con nhé. Đơn đã thanh toán thầy giữ lại để đối soát, nhưng không còn gắn với tài khoản của con.</p>' +
      '<label for="delPass">Mật khẩu của con (tài khoản Gmail thì con để trống cũng được)</label><input type="password" id="delPass" autocomplete="current-password" style="width:100%;box-sizing:border-box">' +
      '<label for="delConfirm">Con gõ chữ XOA để xác nhận nhé</label><input type="text" id="delConfirm" autocomplete="off" placeholder="XOA" style="width:100%;box-sizing:border-box">' +
      '<p><button type="button" class="ghost" id="acctDelete" style="width:auto">Con muốn xoá tài khoản của con</button></p></details>' +
      '<div id="recoveryOnce" hidden></div>' +
      '<div id="accountHistory"></div>' +
      '<p class="note" id="accountMsg" aria-live="polite"></p>';
    document.getElementById('acctSync').onclick = function () {
      say('Thầy đang đồng bộ điểm của con cho con…');
      claimLocalOrders().then(syncWallet).then(function () {
        say('Thầy đã đồng bộ xong rồi nhé. Điểm trong tài khoản của con có ' + serverBalance() + ' điểm.');
      });
    };
    document.getElementById('acctHistory').onclick = loadHistory;
    document.getElementById('acctLogout').onclick = function () {
      api('/auth/logout', { method: 'POST', body: {} }).catch(function () {}).then(function () {
        clearSession();
        if (typeof window.renderPoints === 'function') window.renderPoints();
        renderAccount();
        say('Con đã đăng xuất rồi nhé. Điểm trong tài khoản vẫn còn nguyên, con đăng nhập lại là dùng tiếp được.');
      });
    };
    (function () {
      var inp = document.getElementById('profBirth');
      var cal = document.getElementById('profBirthCal');
      var msgEl = document.getElementById('profBirthMsg');
      function fmtDate(raw) {
        raw = String(raw || '').replace(/\D/g, '').slice(0, 8);
        if (raw.length > 4) return raw.slice(0, 2) + '/' + raw.slice(2, 4) + '/' + raw.slice(4);
        if (raw.length > 2) return raw.slice(0, 2) + '/' + raw.slice(2);
        return raw;
      }
      function checkDate(showOk) {
        var raw = inp.value.replace(/\D/g, '');
        if (!raw) { msgEl.textContent = ''; inp.removeAttribute('aria-invalid'); return ''; }
        if (raw.length !== 8) {
          msgEl.style.color = '#8c2f22';
          msgEl.textContent = 'Con gõ đủ 8 số ngày sinh giúp thầy nhé, ví dụ 26021987.';
          inp.setAttribute('aria-invalid', 'true'); return null;
        }
        var d = +raw.slice(0, 2), m = +raw.slice(2, 4), y = +raw.slice(4);
        var dt = new Date(y, m - 1, d);
        var now = new Date();
        if (y < 1900 || dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d || dt > now) {
          msgEl.style.color = '#8c2f22';
          msgEl.textContent = 'Ngày sinh này chưa đúng con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.';
          inp.setAttribute('aria-invalid', 'true'); return null;
        }
        inp.value = fmtDate(raw);
        inp.removeAttribute('aria-invalid');
        if (showOk) { msgEl.style.color = '#2e5b23'; msgEl.textContent = 'Ngày sinh của con: ' + inp.value + '. Con bấm lưu hồ sơ nhé.'; }
        return y + '-' + raw.slice(2, 4) + '-' + raw.slice(0, 2);
      }
      inp.addEventListener('input', function () {
        var atEnd = inp.selectionStart === inp.value.length;
        inp.value = fmtDate(inp.value);
        if (atEnd) inp.setSelectionRange(inp.value.length, inp.value.length);
        if (inp.value.replace(/\D/g, '').length === 8) checkDate(true);
        else { msgEl.textContent = ''; inp.removeAttribute('aria-invalid'); }
      });
      inp.addEventListener('blur', function () { checkDate(true); });
      document.getElementById('profBirthPick').onclick = function () {
        var iso = checkDate(false);
        if (iso) cal.value = iso;
        cal.max = new Date().toISOString().slice(0, 10);
        if (cal.showPicker) { try { cal.showPicker(); return; } catch (e) {} }
        cal.style.cssText = 'width:100%;box-sizing:border-box;margin-top:8px';
        cal.focus(); cal.click();
      };
      cal.addEventListener('change', function () {
        if (!cal.value) return;
        var p = cal.value.split('-');
        inp.value = p[2] + '/' + p[1] + '/' + p[0];
        checkDate(true); inp.focus();
      });
      /* Nạp sẵn giờ/nơi/giới tính đã lưu để con không phải ghi lại */
      (function () {
        function fill(b) {
          if (!b) return;
          if (b.hour != null) { document.getElementById('profHour').value = b.hour; document.getElementById('profMinute').value = b.minute || 0; }
          else if (b.day) document.getElementById('profHourUnknown').checked = true;
          if (b.birthplace) document.getElementById('profPlace').value = b.birthplace;
          if (b.gender) { var r = document.querySelector('input[name=profGender][value="' + b.gender + '"]'); if (r) r.checked = true; }
        }
        try { fill(JSON.parse(localStorage.getItem('dhtl_birth') || 'null')); } catch (e) {}
        var tk = ''; try { tk = localStorage.getItem(SESSION_KEY) || ''; } catch (e) {}
        if (tk) fetch(API + '/agent/birth', { headers: { Authorization: 'Bearer ' + tk } })
          .then(function (r) { return r.json(); }).then(function (d) { if (d && d.birth) fill(d.birth); }).catch(function () {});
        var unk = document.getElementById('profHourUnknown');
        unk.addEventListener('change', function () {
          document.getElementById('profHour').disabled = unk.checked;
          document.getElementById('profMinute').disabled = unk.checked;
        });
      })();
      document.getElementById('profSave').onclick = function () {
        var btn = this;
        var name = document.getElementById('profName').value.trim();
        var birthdate = checkDate(false);
        if (birthdate === null) { inp.focus(); inp.scrollIntoView({ block: 'center' }); return; }
        var unknown = document.getElementById('profHourUnknown').checked;
        var hourRaw = document.getElementById('profHour').value.trim();
        var minRaw = document.getElementById('profMinute').value.trim();
        var genderEl = document.querySelector('input[name=profGender]:checked');
        var place = document.getElementById('profPlace').value.trim();
        function fail(t, el) { msgEl.style.color = '#8c2f22'; msgEl.textContent = t; say(t); if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); } }
        if (birthdate && !genderEl) { fail('Con cho thầy biết con là nam hay nữ nhé, vì lá số nam và nữ đi khác nhau.', null); return; }
        if (birthdate && !unknown && hourRaw === '') { fail('Con ghi giờ sinh giúp thầy nhé. Chưa biết giờ thì con đánh dấu “Con chưa biết giờ sinh”, thầy sẽ hướng dẫn con tìm, thầy không đoán giờ đâu.', document.getElementById('profHour')); return; }
        var hour = unknown ? null : +hourRaw, minute = unknown ? null : +(minRaw || 0);
        if (birthdate && !unknown && (!(hour >= 0 && hour <= 23) || !(minute >= 0 && minute <= 59))) { fail('Giờ sinh từ 0 đến 23, phút từ 0 đến 59, con kiểm lại giúp thầy nhé.', document.getElementById('profHour')); return; }
        btn.disabled = true; btn.textContent = 'Thầy đang lưu cho con…';
        say('Thầy đang lưu hồ sơ cho con…');
        api('/profile', { method: 'POST', body: { name: name, birthdate: birthdate } })
          .then(function (d) {
            if (!birthdate) return d;
            var p = birthdate.split('-');
            var birth = { day: +p[2], month: +p[1], year: +p[0], hour: hour, minute: minute,
              gender: genderEl ? genderEl.value : '', birthplace: place, calendar: 'solar',
              hour_confidence: unknown ? 'khong_nho' : 'exact', candidates: [], events: '' };
            try { localStorage.setItem('dhtl_birth', JSON.stringify(birth)); } catch (e) {}
            var tk2 = ''; try { tk2 = localStorage.getItem(SESSION_KEY) || ''; } catch (e) {}
            return fetch(API + '/agent/birth', { method: 'POST',
              headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk2 },
              body: JSON.stringify(birth) }).then(function () { return d; });
          })
          .then(function (d) {
            var s3 = session();
            if (s3) saveSession(s3.token, d.user.email, d.user.points, d.user);
            btn.disabled = false; btn.textContent = 'Con muốn lưu hồ sơ';
            msgEl.style.color = '#2e5b23';
            msgEl.textContent = 'Thầy đã lưu hồ sơ của con rồi nhé' + (name ? ', ' + name : '') + (birthdate ? '. Ngày sinh: ' + inp.value + (unknown ? '. Con chưa biết giờ sinh nên thầy chưa lập lá số, chưa xem Tứ Trụ được; con tìm giờ theo hướng dẫn ở trên rồi ghi vào đây giúp thầy nhé.' : ', giờ ' + hour + ' giờ ' + ('0' + minute).slice(-2) + '. Thầy lập lá số cho con được rồi.') : '.');
            say(msgEl.textContent);
            msgEl.scrollIntoView({ block: 'center' });
          })
          .catch(function (err) {
            btn.disabled = false; btn.textContent = 'Con muốn lưu hồ sơ';
            msgEl.style.color = '#8c2f22';
            msgEl.textContent = errMsg(err && err.code) + ' Con bấm lưu lại giúp thầy nhé.';
            say(msgEl.textContent);
          });
      };
    })();
    (function () {
      var CARDS = [
        ['laso', 'Lá số trọn đời của con', 'Cần đủ giờ sinh, nơi sinh, giới tính'],
        ['daivan', 'Đại vận mười năm của con', 'Cần đủ giờ sinh, nơi sinh, giới tính'],
        ['nam', 'Thời vận năm nay của con', 'Theo tuổi và mệnh của con'],
        ['thang', 'Thời vận tháng này của con', 'Nhịp việc trong tháng này'],
        ['homnay', 'Hôm nay: màu sắc và giờ tốt', 'Màu hợp mệnh, giờ tốt hôm nay'],
        ['congviec', 'Công việc năm nay của con', 'Hướng việc làm năm nay'],
        ['tinhduyen', 'Tình duyên năm nay của con', 'Duyên và người hợp với con'],
        ['tienbac', 'Tiền bạc năm nay của con', 'Giữ tiền và mở rộng năm nay'],
        ['nguoihop', 'Người hợp tuổi với con', 'Tuổi hợp làm ăn, đồng hành']];
      var box = document.getElementById('khoThe'), msg = document.getElementById('khoTheMsg');
      var unlocked = {};
      function render() {
        box.innerHTML = CARDS.map(function (c) {
          var u = unlocked[c[0]];
          return '<div style="border:1px solid #d9a94f;border-radius:10px;padding:14px;margin:10px 0;background:#fffdf6">' +
            '<b style="font-size:18px">' + esc(c[1]) + '</b><div class="note">' + esc(c[2]) + '</div>' +
            (u ? '<p style="font-size:17px;line-height:1.65">' + esc(u.content) + '</p><p class="note">Thẻ đã mở, con đọc lại không trừ thêm điểm.</p>'
               : '<p><button type="button" class="btn" data-card="' + c[0] + '" style="width:auto;min-height:52px">Mở thẻ này · 10 điểm</button></p>') +
            '</div>';
        }).join('');
        box.querySelectorAll('[data-card]').forEach(function (btn) {
          btn.onclick = function () {
            btn.disabled = true; btn.textContent = 'Thầy đang mở thẻ cho con…';
            msg.textContent = '';
            api('/cards/unlock', { method: 'POST', body: { card: btn.getAttribute('data-card') } })
              .then(function (d) {
                unlocked[d.card] = d;
                var a = lsGet(ACCOUNT_KEY, {}) || {}; a.points = d.balance; lsSet(ACCOUNT_KEY, a);
                msg.style.color = '#2e5b23';
                msg.textContent = d.charged ? 'Thầy đã mở thẻ cho con, trừ 10 điểm. Điểm còn lại: ' + d.balance + ' điểm.' : 'Thẻ này con đã mở rồi, thầy không trừ thêm điểm.';
                render(); msg.scrollIntoView({ block: 'center' });
              })
              .catch(function (err) {
                btn.disabled = false; btn.textContent = 'Mở thẻ này · 10 điểm';
                msg.style.color = '#8c2f22';
                msg.textContent = (err && err.data && err.data.message) || errMsg(err && err.code);
                msg.scrollIntoView({ block: 'center' });
              });
          };
        });
      }
      render();
      api('/cards').then(function (d) {
        (d.unlocked || []).forEach(function (u) { if (!unlocked[u.card]) unlocked[u.card] = u; });
        render();
      }).catch(function () {});
    })();
    document.getElementById('acctChangePass').onclick = function () {
      var oldP = document.getElementById('oldPass').value;
      var newP = document.getElementById('newPass').value;
      if (!newP || newP.length < 8) return say(errMsg('password_min_8'));
      say('Thầy đang đổi mật khẩu cho con…');
      api('/auth/change-password', { method: 'POST', body: { password: oldP, newPassword: newP } })
        .then(function () { say('Thầy đã đổi mật khẩu cho con rồi nhé. Lần sau con dùng mật khẩu mới để đăng nhập nhé.'); })
        .catch(function (err) { say(errMsg(err && err.code)); });
    };
    document.getElementById('acctLogoutAll').onclick = function () {
      api('/auth/logout-all', { method: 'POST', body: {} }).catch(function () {}).then(function () {
        clearSession();
        if (typeof window.renderPoints === 'function') window.renderPoints();
        renderAccount();
        say('Con đã đăng xuất khỏi mọi máy rồi nhé. Điểm của con vẫn còn nguyên trong tài khoản.');
      });
    };
    document.getElementById('acctDelete').onclick = function () {
      var confirmText = document.getElementById('delConfirm').value.trim().toUpperCase();
      if (confirmText !== 'XOA') return say(errMsg('confirm'));
      say('Thầy đang xoá tài khoản cho con…');
      api('/auth/delete-account', { method: 'POST',
        body: { confirm: 'XOA', password: document.getElementById('delPass').value } })
        .then(function () {
          clearSession();
          if (typeof window.renderPoints === 'function') window.renderPoints();
          renderAccount();
          say('Thầy đã xoá tài khoản của con rồi nhé. Cảm ơn con đã đồng hành cùng thầy.');
        })
        .catch(function (err) { say(errMsg(err && err.code)); });
    };
    document.getElementById('acctRecoverOrder').onclick = function () {
      var code = document.getElementById('recoverOrderCode').value.trim();
      if (!code) return say('Con ghi mã đơn giúp thầy nhé.');
      say('Thầy đang kiểm tra mã đơn cho con…');
      recoverOrder(code).then(function (d) {
        renderAccount();
        say(d.duplicate
          ? 'Điểm của mã đơn này đã ở trong tài khoản của con rồi nhé. Tài khoản của con đang có ' + d.balance + ' điểm.'
          : 'Thầy đã chuyển ' + d.points + ' điểm vào tài khoản của con rồi nhé. Tài khoản của con đang có ' + d.balance + ' điểm.');
      }).catch(function (err) { say(errMsg(err && err.code)); });
    };
    var emailInput = document.getElementById('email');
    if (emailInput && !emailInput.value && s.email) emailInput.value = s.email;
  }

  window.DHTL_ACCOUNT = {
    API: API,
    isLoggedIn: isLoggedIn,
    session: session,
    serverBalance: serverBalance,
    setServerBalance: setServerBalance,
    planSpend: planSpend,
    spendServer: spendServer,
    queueSpend: queueSpend,
    syncWallet: syncWallet,
    claimLocalOrders: claimLocalOrders,
    recoverOrder: recoverOrder,
    openReceipt: openReceipt,
    loadHistory: loadHistory,
    renderAccount: renderAccount,
    updateAuthBtn: updateAuthBtn,
    track: track,
    api: api,
    errMsg: errMsg,
    emailOk: emailOk
  };

  window.addEventListener('storage', function (e) {
    if (e.key === SESSION_KEY || e.key === ACCOUNT_KEY) renderAccount();
  });
  function init() {
    renderAccount();
    if (isLoggedIn()) claimLocalOrders().then(syncWallet);
    track('page_view');
    var gia = document.getElementById('gia');
    if (gia && 'IntersectionObserver' in window) {
      var seen = false;
      var io = new IntersectionObserver(function (entries) {
        if (!seen && entries.some(function (e) { return e.isIntersecting; })) {
          seen = true;
          track('pack_view');
          io.disconnect();
        }
      }, { threshold: 0.2 });
      io.observe(gia);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
