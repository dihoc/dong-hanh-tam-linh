/* Đồng Hành Tâm Linh — tài khoản + điểm của bạn server (trang này v2).
   Giọng bạn/mình. Không lưu mật khẩu, không lưu mã khôi phục:
   mã khôi phục chỉ hiện một lần sau đăng ký/khôi phục.
   Điểm chào mừng/chia sẻ vẫn ở điểm trên máy này; điểm đã mua khi
   đăng nhập nằm ở ví server và đồng bộ về đây để bạn dùng chung. */
(function () {
  'use strict';
  var API = 'https://api.lll.vn';
  var SESSION_KEY = 'dhtl_session'; /* token thô, khớp index/thanh-toan */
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
    email: 'Bạn hãy kiểm tra lại email giúp mình nhé, ví dụ: ban@example.com.',
    email_taken: 'Email này đã có tài khoản rồi bạn ạ. Bạn đăng nhập giúp mình, hoặc khôi phục bằng mã khôi phục nhé.',
    password_min_8: 'Mật khẩu cần ít nhất 8 ký tự bạn nhé.',
    bad_credentials: 'Email hoặc mật khẩu chưa đúng bạn ạ. Bạn kiểm tra lại giúp mình nhé.',
    bad_recovery_code: 'Mã khôi phục chưa đúng bạn ạ. Bạn kiểm tra lại giúp mình nhé.',
    too_many_attempts: 'Bạn đã thử nhiều lần rồi. Mình tạm dừng một lúc, bạn chờ khoảng 15 phút rồi thử lại giúp mình nhé.',
    auth: 'Phiên đăng nhập của bạn đã hết hạn. Bạn đăng nhập lại giúp mình nhé.',
    insufficient: 'Điểm trong ví server của bạn chưa đủ cho lượt này bạn ạ.',
    email_mismatch: 'Mã đơn này gắn với email khác với tài khoản của bạn, nên mình chưa chuyển điểm được bạn ạ.',
    already_claimed: 'Mã đơn này đã được cộng điểm vào một tài khoản khác rồi bạn ạ.',
    unpaid: 'Mình chưa thấy thanh toán cho mã đơn này bạn ạ. Bạn kiểm tra lại giúp mình nhé.',
    notfound: 'Mình không tìm thấy mã đơn này bạn ạ. Bạn kiểm tra lại giúp mình nhé.',
    points_ref: 'Mình chưa trừ điểm được lúc này bạn ạ.',
    google_not_configured: 'Đăng nhập bằng Gmail mình đang mở bạn ạ. Bạn dùng email và mật khẩu giúp mình trước nhé.',
    google_invalid: 'Gmail chưa xác nhận được lần đăng nhập này bạn ạ. Bạn thử lại giúp mình nhé.',
    google_email_unverified: 'Email Gmail của bạn chưa được Google xác minh bạn ạ.',
    birthdate: 'Ngày sinh bạn ghi chưa đúng bạn ạ. Bạn kiểm tra lại giúp mình nhé, ví dụ 26/02/1987.',
    confirm: 'Bạn gõ chữ XOA để xác nhận xoá tài khoản giúp mình nhé.'
  };
  function errMsg(code) {
    return ERRORS[code] || 'Mình chưa làm được việc này lúc này bạn ạ. Bạn thử lại sau ít phút giúp mình nhé.';
  }
  function reasonLabel(reason) {
    return { order: 'Bạn nạp điểm', spend: 'Bạn dùng điểm', admin: 'Mình điều chỉnh điểm cho bạn' }[reason] || 'Điểm thay đổi';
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
    try { token = localStorage.getItem(SESSION_KEY); } catch (e) {}
    if (!token) return null;
    var a = lsGet(ACCOUNT_KEY, null) || {};
    return { token: token, email: a.email || null };
  }
  function saveSession(token, email, points, profile) {
    try { localStorage.setItem(SESSION_KEY, token); } catch (e) {}
    var a = lsGet(ACCOUNT_KEY, {}) || {};
    a.email = email; a.points = points;
    if (profile) { a.name = profile.name || ''; a.birthdate = profile.birthdate || '';
      a.provider = profile.provider || 'email'; a.hasGoogle = !!profile.hasGoogle; }
    lsSet(ACCOUNT_KEY, a);
  }
  function profile() { return lsGet(ACCOUNT_KEY, {}) || {}; }
  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); localStorage.removeItem(ACCOUNT_KEY); localStorage.removeItem(PENDING_KEY); } catch (e) {}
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
      w = { balance: 100, welcome: 1, welcome100: 1, ledger: [{ d: new Date().toISOString(), n: 100, why: 'Mình tặng bạn 100 điểm chào mừng' }] };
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
          /* Ví server thật sự thiếu (có thể bạn vừa dùng ở máy khác):
             đồng bộ lại số đúng và báo bạn, không xếp hàng thử lại. */
          syncWallet();
          say('Điểm trong ví server của bạn vừa thay đổi ở nơi khác nên lượt trừ này chưa qua được bạn ạ. Mình đã đồng bộ lại số điểm đúng cho bạn rồi nhé.');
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
      w.ledger.unshift({ d: new Date().toISOString(), n: -points, why: 'Mình đã chuyển điểm của mã đơn ' + code + ' vào điểm trong tài khoản của bạn' });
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
          say('Phiên đăng nhập của bạn đã hết hạn. Bạn đăng nhập lại giúp mình nhé, điểm của bạn vẫn còn nguyên.');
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
      say('Mình chưa mở được biên nhận lúc này bạn ạ. Bạn thử lại sau ít phút giúp mình nhé.');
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
    box.innerHTML = '<p class="note">Mình đang mở lịch sử của bạn…</p>';
    return Promise.all([api('/wallet/history'), api('/orders/mine')]).then(function (res) {
      var hist = res[0].history || [];
      var orders = res[1].orders || [];
      setServerBalance(res[0].points);
      var html = '<h4>Lịch sử điểm trong điểm trong tài khoản của bạn</h4>';
      html += hist.length ? '<ul>' + hist.map(function (h) {
        return '<li>' + esc(fmtDate(h.created)) + ' — ' + esc(reasonLabel(h.reason)) +
          ' <b>' + (h.delta > 0 ? '+' : '') + esc(h.delta) + ' điểm</b>' +
          (h.ref ? ' (mã ' + esc(h.ref) + ')' : '') +
          (typeof h.balanceAfter === 'number' ? ', còn ' + esc(h.balanceAfter) + ' điểm' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="note">Điểm trong tài khoản của bạn chưa có lượt điểm nào bạn ạ.</p>';
      html += '<h4>Đơn nạp điểm của bạn</h4>';
      html += orders.length ? '<ul>' + orders.map(function (o) {
        var paid = o.status === 'paid';
        return '<li>Mã đơn <b>' + esc(o.code) + '</b> — ' + esc(Number(o.amount).toLocaleString('vi-VN')) + 'đ, ' +
          esc(o.points) + ' điểm, ' + (paid ? 'đã thanh toán' : 'chưa thanh toán') +
          (o.paidAt ? ' (' + esc(fmtDate(o.paidAt)) + ')' : '') +
          (paid ? ' <button type="button" class="ghost" data-receipt="' + esc(o.code) + '" style="width:auto">Mình muốn xem biên nhận</button>' : '') +
          '</li>';
      }).join('') + '</ul>' : '<p class="note">Bạn chưa có đơn nạp điểm nào gắn với tài khoản này bạn ạ.</p>';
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
    if (el) el.textContent = text;
  }
  var pendingRecoveryCode = null;
  function showRecoveryOnce(code) {
    if (code) pendingRecoveryCode = code;
    code = pendingRecoveryCode;
    var box = document.getElementById('recoveryOnce');
    if (!box || !code) return;
    box.hidden = false;
    box.innerHTML = '<p><b>Mã khôi phục của bạn đây, mình chỉ hiện một lần này thôi bạn nhé:</b></p>' +
      '<p class="shareCode" style="font-size:22px;font-weight:800;letter-spacing:1px;background:#101a3a;color:#f3d98b;border-radius:12px;padding:12px;text-align:center;word-break:break-all">' + esc(code) + '</p>' +
      '<p>Bạn hãy chép mã này ra giấy hoặc lưu vào nơi an toàn giúp mình nhé. Nếu bạn quên mật khẩu, bạn cần mã này để vào lại tài khoản. Mình không lưu mã này trên máy của bạn và không hiện lại được đâu bạn ạ.</p>' +
      '<p><button type="button" class="btn" id="recoveryCopy" style="width:auto">Mình muốn chép mã này</button> ' +
      '<button type="button" class="ghost" id="recoveryDone" style="width:auto">Mình đã lưu mã rồi</button></p>';
    var copy = document.getElementById('recoveryCopy');
    if (copy) copy.onclick = function () {
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { copy.textContent = 'Mình đã chép giúp bạn rồi nhé'; });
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
    return claimLocalOrders().then(syncWallet).then(function () {
      if (d.recoveryCode) showRecoveryOnce(d.recoveryCode);
      say('Mình đã đồng bộ điểm của bạn rồi nhé. Bạn đang có ' + serverBalance() +
        ' điểm trong điểm trong tài khoản và ' + localWallet().balance + ' điểm trên máy này.');
    });
  }

  function initGoogle() {
    var note = document.getElementById('googleNote');
    api('/auth/config', { auth: false }).then(function (cfg) {
      if (!cfg.googleEnabled || !cfg.googleClientId) {
        if (note) note.textContent = 'Đăng nhập bằng Gmail mình đang mở bạn ạ. Bạn dùng email và mật khẩu giúp mình trước nhé.';
        return;
      }
      var start = function () {
        if (!window.google || !window.google.accounts) return;
        window.google.accounts.id.initialize({
          client_id: cfg.googleClientId,
          callback: function (resp) {
            say('Mình đang đăng nhập bằng Gmail cho bạn…');
            var ref = null;
            try { ref = new URLSearchParams(location.search).get('moi'); } catch (e) {}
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
        sc.onerror = function () { if (note) note.textContent = 'Mình chưa tải được nút Gmail bạn ạ. Bạn dùng email và mật khẩu giúp mình nhé.'; };
        document.head.appendChild(sc);
      }
    }).catch(function () {
      if (note) note.textContent = 'Bạn dùng email và mật khẩu giúp mình nhé.';
    });
  }

  function updateAuthBtn() {
    var ab = document.getElementById('authBtn');
    if (!ab) return;
    var s = session();
    if (s && s.email) {
      var pts = serverBalance();
      ab.textContent = 'Tài khoản của bạn · ' + s.email + (pts ? ' · ' + pts + ' điểm' : '');
      ab.title = 'Bạn đang đăng nhập bằng ' + s.email;
      ab.setAttribute('aria-label', 'Tài khoản của bạn, bạn đang đăng nhập bằng ' + s.email);
    } else if (s) {
      ab.textContent = 'Tài khoản của bạn';
      ab.title = 'Bạn đang đăng nhập';
    } else {
      ab.textContent = 'Đăng nhập / Đăng ký';
      ab.removeAttribute('title');
      ab.setAttribute('aria-label', 'Đăng nhập hoặc đăng ký tài khoản');
    }
    /* Menu xổ + chân trang cũng đổi theo trạng thái đăng nhập */
    Array.prototype.forEach.call(document.querySelectorAll('a[href$="#tai-khoan"],a[href*="tai-khoan.html"]'), function (a) {
      if (a.id === 'authBtn') return;
      a.textContent = s ? 'Tài khoản của bạn' : 'Đăng nhập / Đăng ký';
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
        '<p>Bạn chưa đăng nhập. Bạn đọc phần đầu miễn phí, bạn không cần tài khoản đâu. ' +
        'Bạn tạo tài khoản thì điểm đã mua nằm trong ví của bạn, đổi máy bạn đăng nhập lại là dùng tiếp được nhé. ' +
        'Điểm mình tặng chào mừng và điểm chia sẻ vẫn ở trên máy này bạn ạ.</p>' +
        '<label for="acctEmail">Email của bạn</label>' +
        '<input type="email" id="acctEmail" autocomplete="email" placeholder="Ví dụ: ban@example.com" style="width:100%;box-sizing:border-box">' +
        '<label for="acctPass">Mật khẩu của bạn (ít nhất 8 ký tự)</label>' +
        '<input type="password" id="acctPass" autocomplete="current-password" minlength="8" style="width:100%;box-sizing:border-box">' +
        '<p><button type="button" class="btn" id="acctLogin" style="width:auto">Mình muốn đăng nhập</button> ' +
        '<button type="button" class="ghost" id="acctRegister" style="width:auto">Mình muốn tạo tài khoản</button></p>' +
        '<div id="googleBox" style="margin:14px 0"><p class="note">Hoặc bạn đăng nhập nhanh bằng Gmail của mình nhé:</p><div id="googleBtn"></div><p class="note" id="googleNote"></p></div>' +
        '<p class="note">Mình chưa gửi thư xác minh email được bạn ạ, nên bạn hãy dùng đúng email của mình và giữ kỹ mã khôi phục mình hiện sau khi tạo tài khoản nhé. Mình không lưu mật khẩu của bạn trên máy này đâu.</p>' +
        '<details><summary>Bạn quên mật khẩu rồi à?</summary>' +
        '<p>Bạn ghi email, mã khôi phục và mật khẩu mới giúp mình nhé. Mã khôi phục cũ sẽ hết dùng được, mình hiện mã mới cho bạn một lần.</p>' +
        '<label for="recEmail">Email của bạn</label><input type="email" id="recEmail" autocomplete="email" style="width:100%;box-sizing:border-box">' +
        '<label for="recCode">Mã khôi phục của bạn</label><input type="text" id="recCode" autocomplete="off" placeholder="DH-XXXX-XXXX-XXXX" style="width:100%;box-sizing:border-box">' +
        '<label for="recPass">Mật khẩu mới của bạn (ít nhất 8 ký tự)</label><input type="password" id="recPass" autocomplete="new-password" minlength="8" style="width:100%;box-sizing:border-box">' +
        '<p><button type="button" class="btn" id="acctRecover" style="width:auto">Mình muốn khôi phục tài khoản</button></p></details>' +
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
        say('Mình đang tạo tài khoản cho bạn…');
        api('/auth/register', { method: 'POST', auth: false, body: { email: email, password: pass } })
          .then(function (d) { return afterAuth(d, 'signup'); })
          .catch(function (err) { say(errMsg(err && err.code)); });
      };
      document.getElementById('acctLogin').onclick = function () {
        var email = emailEl.value.trim(), pass = passEl.value;
        if (!emailOk(email)) return say(errMsg('email'));
        if (!pass) return say('Bạn ghi mật khẩu giúp mình nhé.');
        say('Mình đang đăng nhập cho bạn…');
        api('/auth/login', { method: 'POST', auth: false, body: { email: email, password: pass } })
          .then(function (d) { return afterAuth(d, 'login'); })
          .catch(function (err) { say(errMsg(err && err.code)); });
      };
      document.getElementById('acctRecover').onclick = function () {
        var email = document.getElementById('recEmail').value.trim();
        var code = document.getElementById('recCode').value.trim();
        var pass = document.getElementById('recPass').value;
        if (!emailOk(email)) return say(errMsg('email'));
        if (!code) return say('Bạn ghi mã khôi phục giúp mình nhé.');
        if (!pass || pass.length < 8) return say(errMsg('password_min_8'));
        say('Mình đang khôi phục tài khoản cho bạn…');
        api('/auth/recover', { method: 'POST', auth: false, body: { email: email, recoveryCode: code, newPassword: pass } })
          .then(function (d) { return afterAuth(d, 'login'); })
          .catch(function (err) { say(errMsg(err && err.code)); });
      };
      initGoogle();
      return;
    }
    var w = localWallet();
    box.innerHTML =
      '<p>Bạn đang đăng nhập bằng <b>' + esc(s.email || '') + '</b> nhé.</p>' +
      '<p>Điểm trong tài khoản của bạn: <b>' + esc(serverBalance()) + ' điểm</b>. ' +
      'Ví trên máy này: <b>' + esc(w.balance) + ' điểm</b> (điểm chào mừng và điểm chia sẻ). ' +
      'Tổng bạn dùng được: <b>' + esc(serverBalance() + w.balance) + ' điểm</b>.</p>' +
      '<p><button type="button" class="btn" id="acctSync" style="width:auto">Mình muốn đồng bộ điểm của bạn</button> ' +
      '<button type="button" class="ghost" id="acctHistory" style="width:auto">Mình muốn xem lịch sử điểm và đơn</button> ' +
      '<button type="button" class="ghost" id="acctLogout" style="width:auto">Mình muốn đăng xuất</button></p>' +
      '<details><summary>Bạn có mã đơn đã trả tiền ở máy khác không?</summary>' +
      '<p>Bạn hãy ghi mã đơn vào đây nhé, mình chuyển điểm của đơn đó vào điểm trong tài khoản của bạn. Email của đơn cần trùng email tài khoản của bạn nhé.</p>' +
      '<label for="recoverOrderCode">Mã đơn của bạn</label>' +
      '<input type="text" id="recoverOrderCode" autocomplete="off" placeholder="Ví dụ: DHAB12CD" style="width:100%;box-sizing:border-box">' +
      '<p><button type="button" class="btn" id="acctRecoverOrder" style="width:auto">Mình muốn chuyển điểm của mã đơn này vào ví</button></p></details>' +
      '<details open><summary>Hồ sơ của bạn</summary>' +
      '<p class="note">Bạn ghi tên và ngày sinh thì mình chào bạn thân hơn và gợi ý sát hơn nhé. Ngày sinh bạn gõ liền cũng được, ví dụ 26021987.</p>' +
      '<label for="profName">Tên của bạn</label><input type="text" id="profName" autocomplete="name" value="' + esc(profile().name || '') + '" style="width:100%;box-sizing:border-box">' +
      '<label for="profBirth">Ngày sinh của bạn</label><input type="text" id="profBirth" inputmode="numeric" placeholder="Ví dụ: 26/02/1987" value="' + esc(profile().birthdate ? profile().birthdate.split('-').reverse().join('/') : '') + '" style="width:100%;box-sizing:border-box">' +
      '<p><button type="button" class="btn" id="profSave" style="width:auto">Mình muốn lưu hồ sơ</button></p></details>' +
      '<details><summary>Đổi mật khẩu của bạn</summary>' +
      '<label for="oldPass">Mật khẩu hiện tại của bạn</label><input type="password" id="oldPass" autocomplete="current-password" style="width:100%;box-sizing:border-box">' +
      '<label for="newPass">Mật khẩu mới của bạn (ít nhất 8 ký tự)</label><input type="password" id="newPass" autocomplete="new-password" minlength="8" style="width:100%;box-sizing:border-box">' +
      '<p><button type="button" class="btn" id="acctChangePass" style="width:auto">Mình muốn đổi mật khẩu</button></p></details>' +
      '<p><button type="button" class="ghost" id="acctLogoutAll" style="width:auto">Mình muốn đăng xuất khỏi mọi máy</button></p>' +
      '<details><summary>Xoá tài khoản của bạn</summary>' +
      '<p>Bạn xoá tài khoản thì điểm của bạn, lịch sử điểm và hồ sơ trên máy chủ sẽ bị xoá hẳn, không khôi phục được bạn nhé. Đơn đã thanh toán mình giữ lại để đối soát, nhưng không còn gắn với tài khoản của bạn.</p>' +
      '<label for="delPass">Mật khẩu của bạn (tài khoản Gmail thì bạn để trống cũng được)</label><input type="password" id="delPass" autocomplete="current-password" style="width:100%;box-sizing:border-box">' +
      '<label for="delConfirm">Bạn gõ chữ XOA để xác nhận nhé</label><input type="text" id="delConfirm" autocomplete="off" placeholder="XOA" style="width:100%;box-sizing:border-box">' +
      '<p><button type="button" class="ghost" id="acctDelete" style="width:auto">Mình muốn xoá tài khoản của mình</button></p></details>' +
      '<div id="recoveryOnce" hidden></div>' +
      '<div id="accountHistory"></div>' +
      '<p class="note" id="accountMsg" aria-live="polite"></p>';
    document.getElementById('acctSync').onclick = function () {
      say('Mình đang đồng bộ điểm của bạn cho bạn…');
      claimLocalOrders().then(syncWallet).then(function () {
        say('Mình đã đồng bộ xong rồi nhé. Điểm trong tài khoản của bạn có ' + serverBalance() + ' điểm.');
      });
    };
    document.getElementById('acctHistory').onclick = loadHistory;
    document.getElementById('acctLogout').onclick = function () {
      api('/auth/logout', { method: 'POST', body: {} }).catch(function () {}).then(function () {
        clearSession();
        if (typeof window.renderPoints === 'function') window.renderPoints();
        renderAccount();
        say('Bạn đã đăng xuất rồi nhé. Điểm trong điểm trong tài khoản vẫn còn nguyên, bạn đăng nhập lại là dùng tiếp được.');
      });
    };
    document.getElementById('profSave').onclick = function () {
      var name = document.getElementById('profName').value.trim();
      var raw = document.getElementById('profBirth').value.replace(/\D/g, '');
      var birthdate = '';
      if (raw) {
        if (raw.length !== 8) return say(errMsg('birthdate'));
        birthdate = raw.slice(4) + '-' + raw.slice(2, 4) + '-' + raw.slice(0, 2);
      }
      say('Mình đang lưu hồ sơ cho bạn…');
      api('/profile', { method: 'POST', body: { name: name, birthdate: birthdate } })
        .then(function (d) {
          var s3 = session();
          if (s3) saveSession(s3.token, d.user.email, d.user.points, d.user);
          say('Mình đã lưu hồ sơ của bạn rồi nhé' + (name ? ', ' + name : '') + '.');
        })
        .catch(function (err) { say(errMsg(err && err.code)); });
    };
    document.getElementById('acctChangePass').onclick = function () {
      var oldP = document.getElementById('oldPass').value;
      var newP = document.getElementById('newPass').value;
      if (!newP || newP.length < 8) return say(errMsg('password_min_8'));
      say('Mình đang đổi mật khẩu cho bạn…');
      api('/auth/change-password', { method: 'POST', body: { password: oldP, newPassword: newP } })
        .then(function () { say('Mình đã đổi mật khẩu cho bạn rồi nhé. Lần sau bạn dùng mật khẩu mới để đăng nhập nhé.'); })
        .catch(function (err) { say(errMsg(err && err.code)); });
    };
    document.getElementById('acctLogoutAll').onclick = function () {
      api('/auth/logout-all', { method: 'POST', body: {} }).catch(function () {}).then(function () {
        clearSession();
        if (typeof window.renderPoints === 'function') window.renderPoints();
        renderAccount();
        say('Bạn đã đăng xuất khỏi mọi máy rồi nhé. Điểm của bạn vẫn còn nguyên trong điểm trong tài khoản.');
      });
    };
    document.getElementById('acctDelete').onclick = function () {
      var confirmText = document.getElementById('delConfirm').value.trim().toUpperCase();
      if (confirmText !== 'XOA') return say(errMsg('confirm'));
      say('Mình đang xoá tài khoản cho bạn…');
      api('/auth/delete-account', { method: 'POST',
        body: { confirm: 'XOA', password: document.getElementById('delPass').value } })
        .then(function () {
          clearSession();
          if (typeof window.renderPoints === 'function') window.renderPoints();
          renderAccount();
          say('Mình đã xoá tài khoản của bạn rồi nhé. Cảm ơn bạn đã đồng hành cùng mình.');
        })
        .catch(function (err) { say(errMsg(err && err.code)); });
    };
    document.getElementById('acctRecoverOrder').onclick = function () {
      var code = document.getElementById('recoverOrderCode').value.trim();
      if (!code) return say('Bạn ghi mã đơn giúp mình nhé.');
      say('Mình đang kiểm tra mã đơn cho bạn…');
      recoverOrder(code).then(function (d) {
        renderAccount();
        say(d.duplicate
          ? 'Điểm của mã đơn này đã ở trong điểm trong tài khoản của bạn rồi nhé. Ví của bạn có ' + d.balance + ' điểm.'
          : 'Mình đã chuyển ' + d.points + ' điểm vào điểm trong tài khoản của bạn rồi nhé. Ví của bạn có ' + d.balance + ' điểm.');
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
