/* Đồng Hành Tâm Linh — tài khoản + điểm của con (tk1831, thầy lệnh
   19/12/2026 18:31 làm lại trang tài khoản hết). Giọng con/thầy.
   Không lưu mật khẩu, không lưu mã khôi phục: mã khôi phục chỉ hiện
   một lần sau đăng ký/khôi phục. Một ví điểm duy nhất trong tài
   khoản; qt73dx/lịch sử đơn trên mặt khách. */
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

  function vnToday1345() { /*kiemKhach1345: ngay hom nay theo gio Viet Nam nhu may chu*/
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()), o = {};
      p.forEach(function (x) { o[x.type] = x.value; });
      return o.year + '-' + o.month + '-' + o.day;
    } catch (e) {
      var n = new Date();
      return n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2);
    }
  }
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
    payments_closed: 'Nạp điểm đang tạm khóa con ạ. Con dùng điểm tặng và điểm nhận miễn phí trước nhé.', /*kiemKhach1222-1213: bo marker lo mat khach*/
    points_ref: 'Thầy chưa trừ điểm được lúc này con ạ.',
    google_not_configured: 'Thầy chưa mở đăng nhập bằng Gmail con ạ. Con dùng email và mật khẩu giúp thầy trước nhé.',
    google_invalid: 'Gmail chưa xác nhận được lần đăng nhập này con ạ. Con thử lại giúp thầy nhé.',
    google_email_unverified: 'Email Gmail của con chưa được Google xác minh con ạ.',
    birthdate: 'Ngày sinh con ghi chưa đúng con ạ. Con kiểm tra lại giúp thầy nhé, ví dụ 26/02/1987.',
    confirm: 'Con gõ chữ XOA để xác nhận xoá tài khoản giúp thầy nhé.'
  };
  function errMsg(code) { /*kiemKhach1222-1213: loi theo tieng trang*/
    var l = (typeof pageLang1203 === 'function') ? pageLang1203() : 'vi';
    if (l === 'en') return {
      email: 'Please check your email, for example: you@example.com.',
      email_taken: 'This email already has an account. Please sign in, or recover it with your recovery code.',
      password_min_8: 'Your password needs at least 8 characters.',
      bad_credentials: 'That email or password is not right. Please check and try again.',
      bad_recovery_code: 'That recovery code is not right. Please check and try again.',
      too_many_attempts: 'You have tried many times. Please wait about 15 minutes, then try again.',
      auth: 'Your sign-in has expired. Please sign in again.',
      insufficient: 'You do not have enough points for this yet.',
      payments_closed: 'Top-ups are paused for now. Please use your welcome and free points first.',
      points_ref: 'Your points could not be deducted just now.',
      google_not_configured: 'Gmail sign-in is not open yet. Please use your email and password for now.',
      google_invalid: 'Gmail could not confirm this sign-in. Please try again.',
      google_email_unverified: 'Your Gmail address has not been verified by Google.',
      birthdate: 'That birth date does not look right. Please check it, for example 26/02/1987.',
      confirm: 'Please type XOA to confirm deleting your account.'
    }[code] || 'That could not be done just now. Please try again in a few minutes.';
    if (l === 'cn') return {
      email: '请检查邮箱，例如：you@example.com。',
      email_taken: '这个邮箱已有账户。请登录，或用恢复码找回。',
      password_min_8: '密码至少需要8个字符。',
      bad_credentials: '邮箱或密码不对，请检查后再试。',
      bad_recovery_code: '恢复码不对，请检查后再试。',
      too_many_attempts: '你已试了很多次。请等约15分钟后再试。',
      auth: '登录已过期，请重新登录。',
      insufficient: '你的点数还不够这一轮。',
      payments_closed: '充值暂时关闭。先用赠点和免费点数。',
      points_ref: '现在还扣不了点数。',
      google_not_configured: '老师还没开放 Gmail 登录。先用邮箱和密码。',
      google_invalid: 'Gmail 没能确认这次登录，请再试一次。',
      google_email_unverified: '你的 Gmail 还没有通过 Google 验证。',
      birthdate: '出生日期好像不对，请检查，例如 26/02/1987。',
      confirm: '请输入 XOA 确认删除账户。'
    }[code] || '现在还没能完成，请过几分钟再试。';
    return ERRORS[code] || 'Thầy chưa làm được việc này lúc này con ạ. Con thử lại sau ít phút giúp thầy nhé.';
  }
  function pageLang1203() { /*kiemKhach1222-1203: tieng theo duong dan trang*/
    var p = (typeof location !== 'undefined' && location.pathname) || '';
    return p.indexOf('/en/') === 0 ? 'en' : (p.indexOf('/cn/') === 0 ? 'cn' : 'vi');
  }
  function pageLocale1203() {
    var l = pageLang1203();
    return l === 'en' ? 'en-GB' : (l === 'cn' ? 'zh-CN' : 'vi-VN');
  }
  function reasonLabel(reason) {
    var l = pageLang1203();
    if (l === 'en') return { order: 'You topped up points', spend: 'You used points',
      admin: 'Points adjusted for you', welcome: 'Welcome points', checkin: 'Daily check-in',
      referral: 'A friend you invited had a reading', share: 'You shared with friends',
      card: 'You opened a card', followup: 'You asked a follow-up question',
      xam: 'You drew another stick', phone: 'You had a combined phone-number reading' }[reason] || 'Points changed';
    if (l === 'cn') return { order: '您充值了点数', spend: '您使用了点数',
      admin: '为您调整了点数', welcome: '欢迎赠点', checkin: '每日签到',
      referral: '您邀请的朋友已查看', share: '您分享给了朋友',
      card: '您开启了卡片', followup: '您追问了一个问题',
      xam: '您再抽了一签', phone: '您查看了手机号综合解读' }[reason] || '点数变动';
    return { order: 'Con nạp điểm', spend: 'Con dùng điểm', admin: 'Thầy điều chỉnh điểm cho con',
      welcome: 'Thầy tặng điểm chào mừng', checkin: 'Con điểm danh', referral: 'Bạn bè con mời đã xem',
      share: 'Con chia sẻ cho bạn bè', card: 'Con mở thẻ', followup: 'Con hỏi thầy thêm',
      xam: 'Con xin quẻ khác', phone: 'Con xem số điện thoại kết hợp' }[reason] || 'Điểm thay đổi';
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
    if (a.email && email && a.email !== email) { try { localStorage.removeItem('dhtl_invite_code'); localStorage.removeItem('dhtl_pay_pending'); localStorage.removeItem('dhtl_pay_order'); localStorage.removeItem('dhtl_sdt_opened'); localStorage.removeItem('dhtl_sdt_ref'); localStorage.removeItem('dhtl_birth'); localStorage.removeItem('dhtl_guest_history'); localStorage.removeItem('dhtl_mach1826'); } catch (e) {} } /*machViecDangXuat2105*/ /*kiemKhach2058: doi tai khoan xoa ngay sinh + lich su khach nguoi truoc tren may*/ /*kiemKhach1644 kiemKhach1812: doi tai khoan khong keo ma moi/token nap/bai xem ky so dien thoai da tra tien cua tai khoan cu*/
    a.email = email; a.points = points;
    if (profile) { a.name = profile.name || ''; a.birthdate = profile.birthdate || '';
      a.provider = profile.provider || 'email'; a.hasGoogle = !!profile.hasGoogle; }
    lsSet(ACCOUNT_KEY, a);
  }
  function profile() { return lsGet(ACCOUNT_KEY, {}) || {}; }
  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); localStorage.removeItem('dhtl_token'); localStorage.removeItem(ACCOUNT_KEY); localStorage.removeItem(PENDING_KEY); localStorage.removeItem('dhtl_invite_code'); localStorage.removeItem('dhtl_pay_pending'); localStorage.removeItem('dhtl_pay_order'); localStorage.removeItem('dhtl_sdt_opened'); localStorage.removeItem('dhtl_sdt_ref'); localStorage.removeItem('dhtl_birth'); localStorage.removeItem('dhtl_guest_history'); localStorage.removeItem('dhtl_mach1826'); } catch (e) {} /*machViecDangXuat2105*/ /*kiemKhach2058: xoa phien xoa luon ngay sinh + lich su khach tren may*/ /*kiemKhach1644 kiemKhach1812: dang xuat xoa ma moi + token/don nap cho + bai xem ky so dien thoai da tra tien tren may, nguoi dung may chung sau khong doc duoc bai cua nguoi truoc*/
  }
  function isLoggedIn() { return !!session(); }
  function tok2020() { return (session() || {}).token || null; } /*kiemKhach2020: chup phien luc bam/tai*/
  /*napTuChon0721*/
  function napLang0721() {
    var p = location.pathname;
    if (p.indexOf('/en/') === 0) return { title: 'Top up points', note: '1 point = 1,000 VND. Points are added only when the bank confirms your payment.',
      pack: function (v, n) { return 'Top up ' + v + ' VND · get ' + n + ' points'; }, custom: 'Or enter your own amount (VND)',
      ph: 'For example: 50,000', go: 'Top up this amount', hint: 'Enter a multiple of 1,000, from 1,000 VND up.',
      get: 'You will get {n} points.', fmtBad: 'That amount is not in a clear format. Please type it like 1000 or 1,000; we will not change your amount for you.', confirm: 'You are about to top up {a} VND for {n} points. Please check it, then tap Top up this amount again.', bad: 'Please enter a multiple of 1,000 VND, from 1,000 VND up.' /*napKhongTran0827*/,
      making: 'Making your QR code…', fail: 'Could not make the QR code just now. You have not been charged; please try again in a few minutes.' };
    if (p.indexOf('/cn/') === 0) return { title: '充值点数', note: '1点 = 1,000越南盾。银行确认收款后才会加点。',
      pack: function (v, n) { return '充 ' + v + '越南盾 · 得' + n + '点'; }, custom: '或输入您想充的金额（越南盾）',
      ph: '例如：50,000', go: '按这个金额充值', hint: '请输入1,000的倍数，最少1,000越南盾。',
      get: '您将得到{n}点。', fmtBad: '金额格式不清楚。请按1000或1,000这样输入，我们不会替您改金额。', confirm: '您将充值{a}越南盾，得{n}点。请核对无误后，再点一次按这个金额充值。', bad: '请输入1,000越南盾的倍数，最少1,000越南盾。',
      making: '正在生成二维码…', fail: '暂时生成不了二维码，您还没有被扣款，请稍后再试。' };
    return { title: 'Nạp điểm', note: '1 điểm mua = 1.000đ. Con chọn gói sẵn hoặc gõ số tiền con muốn nạp, thầy chuyển con sang quét QR ngân hàng. Điểm chỉ cộng khi ngân hàng báo đã nhận tiền.',
      pack: function (v, n) { return 'Nạp ' + v + 'đ · nhận ' + n + ' điểm'; }, custom: 'Hoặc con gõ số tiền con muốn nạp (đồng)',
      ph: 'Ví dụ: 50.000', go: 'Nạp số tiền này', hint: 'Con gõ số tròn nghìn, từ 1.000đ trở lên nhé.',
      get: 'Con sẽ nhận {n} điểm.', fmtBad: 'Số tiền con gõ chưa đúng dạng. Con gõ như 1000 hoặc 1.000 giúp thầy nhé, thầy không tự đổi số tiền của con.', confirm: 'Con sắp nạp {a}đ, nhận {n} điểm. Con kiểm lại đúng rồi thì bấm Nạp số tiền này lần nữa nhé.', bad: 'Con gõ số tiền tròn nghìn giúp thầy nhé, từ 1.000đ trở lên.',
      making: 'Thầy đang tạo mã QR cho con…', fail: 'Thầy chưa tạo được mã QR lúc này con ạ. Con chưa bị trừ tiền đâu nhé. Con thử lại sau ít phút giúp thầy nhé.' };
  }
  function napHtml0721() {
    var L = napLang0721();
    var btn = 'min-height:60px;font-size:18px;font-weight:800;border-radius:14px;border:0;cursor:pointer;padding:12px 8px;background:#A33E22;color:#FFF6E3;width:100%;box-sizing:border-box';
    return '<section id="nap-diem-tk" aria-label="' + L.title + '" style="border:2.5px solid #A33E22;background:#FFF3E4;border-radius:16px;padding:18px;margin:16px 0">' +
      '<h2 style="font-size:24px;margin:0 0 8px;color:#173831">' + L.title + '</h2>' +
      '<p class="note" style="color:#173831">' + L.note + '</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">' +
      '<button type="button" data-acct-pay data-pay-pack="10000" style="' + btn + '">' + L.pack('10.000', 10) + '</button>' +
      '<button type="button" data-acct-pay data-pay-pack="39000" style="' + btn + '">' + L.pack('39.000', 39) + '</button></div>' +
      '<label for="acctPayCustom" style="display:block;margin:16px 0 6px;font-size:17px;font-weight:700;color:#173831">' + L.custom + '</label>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<input type="text" id="acctPayCustom" enterkeyhint="done" data-kk0343="1" maxlength="19" data-kk0438="1" inputmode="numeric" autocomplete="off" placeholder="' + L.ph + '" aria-describedby="acctPayPreview" style="flex:1 1 160px;min-width:0;min-height:56px;box-sizing:border-box;font-size:19px;padding:10px 14px;border:1.5px solid #A33E22;border-radius:14px;background:#fff;color:#173831">' +
      '<button type="button" data-acct-pay data-pay-custom="1" style="' + btn + ';flex:1 1 180px;width:auto">' + L.go + '</button></div>' +
      '<p class="note" id="acctPayPreview" aria-live="polite" style="color:#173831;margin:8px 0 0">' + L.hint + '</p>' +
      '<p class="note" id="acctPayMsg" aria-live="polite" style="font-weight:700"></p></section>';
  }

  function sameTok2020(t) { return tok2020() === t; } /*kiemKhach2020: phan hoi lech phien bo qua, khong ghi de/xoa phien tai khoan moi*/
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
      w = { balance: 0, welcome: 1, welcome100: 1, ledger: [] }; /* 30 diem chao mung chi tang mot lan o may chu khi dang ky */
      lsSet(POINTS_KEY, w);
    }
    return w;
  }
  function saveLocalWallet(w) {
    lsSet(POINTS_KEY, w);
    if (typeof window.renderPoints === 'function') window.renderPoints();
  }
  function serverBalance() { /*kiemKhach1836: so du sai kieu/am/vo cuc khong hien*/
    if (!isLoggedIn()) return 0;
    var a = lsGet(ACCOUNT_KEY, null);
    return (a && typeof a.points === 'number' && isFinite(a.points) && a.points >= 0) ? Math.floor(a.points) : 0;
  }
  function setServerBalance(n, email) {
    if (!isLoggedIn()) return; /*kiemKhach1836: phan hoi muon sau dang xuat khong hoi sinh tai khoan cu tren may*/
    var a = lsGet(ACCOUNT_KEY, null) || {};
    a.points = (typeof n === 'number' && isFinite(n)) ? Math.max(0, Math.floor(n)) : serverBalance(); /*kiemKhach1836*/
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
    var _c1338 = new AbortController(); setTimeout(function () { _c1338.abort(); }, 20000); /*kiemKhach1338: han cho mang, treo khong khoa nut vinh vien*/
    return fetch(API + path, {
      signal: _c1338.signal,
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
      var clean = { page: location.pathname.replace(/^\//, '') || './' };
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
    var tok1836 = (session() || {}).token || null; /*kiemKhach1836*/
    return api('/wallet/spend', { method: 'POST', body: { points: points, ref: ref } })
      .then(function (d) { if (((session() || {}).token || null) === tok1836) setServerBalance(d.balance); return true; }) /*kiemKhach1836: so du tai khoan cu khong ghi de tai khoan moi*/
      .catch(function (err) {
        if (err && err.code === 'insufficient') {
          /* Ví server thật sự thiếu (có thể con vừa dùng ở máy khác):
             đồng bộ lại số đúng và báo con, không xếp hàng thử lại. */
          syncWallet();
          say('Điểm của con vừa thay đổi ở nơi khác nên lượt này chưa qua được con ạ. Thầy đã lấy lại số điểm đúng cho con rồi nhé.');
          return false;
        }
        /* Mất mạng: giữ ref này để gửi lại sau, server không trừ hai lần. */
        queueSpend(points, ref);
        return true;
      });
  }
  function flushPendingSpends() {
    var tok1836 = (session() || {}).token || null; /*kiemKhach1836: chup phien luc bat dau gui luot cho*/
    var q = lsGet(PENDING_KEY, []);
    var em=(profile()||{}).email||''; q=q.filter(function(x){return !x.email||x.email===em});
    if (!q.length || !isLoggedIn()) return Promise.resolve();
    var chain = Promise.resolve();
    q.slice().forEach(function (item) {
      chain = chain.then(function () {
        if (((session() || {}).token || null) !== tok1836) return; /*kiemKhach1836: doi tai khoan giua chung thi dung, khong tru vao tai khoan moi*/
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

  /* ---------- đồng bộ ví ---------- */
  function syncWallet() {
    if (!isLoggedIn()) { renderAccount(); return Promise.resolve(null); }
    var tok1836 = (session() || {}).token || null; /*kiemKhach1836: chup phien luc dong bo*/
    return flushPendingSpends()
      .then(function () {
        if (((session() || {}).token || null) !== tok1836) return null; /*kiemKhach1836*/
        return api('/me');
      })
      .then(function (d) {
        if (!d) { renderAccount(); return isLoggedIn() ? syncWallet() : null; } /*kiemKhach1836: phien da doi, dong bo lai dung tai khoan hien tai*/
        if (((session() || {}).token || null) !== tok1836) { renderAccount(); return isLoggedIn() ? syncWallet() : null; } /*kiemKhach1836: /me tai khoan cu ve muon khong ghi de email/diem tai khoan moi*/
        if (!d.user || typeof d.user.email !== 'string') { renderAccount(); return null; } /*kiemKhach1836: phan hoi sai kieu khong ghi de*/
        saveSession(tok1836, d.user.email, d.user.points, d.user);
        setServerBalance(d.user.points, d.user.email);
        renderAccount();
        return d.user;
      })
      .catch(function (err) {
        if (((session() || {}).token || null) !== tok1836) { renderAccount(); return null; } /*kiemKhach1836: loi/401 cua phien cu khong xoa phien moi*/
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

  /* ---------- lịch sử điểm ---------- */
  function esc(x) {
    return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(iso) {
    try { return new Date(iso).toLocaleString(pageLocale1203()); } catch (e) { return String(iso || ''); } /*kiemKhach1222-1203*/
  }
  function loadHistory() {
    var box = document.getElementById('accountHistory');
    if (!box) return Promise.resolve();
    var tok1836 = (session() || {}).token || null; /*kiemKhach1836: chup phien luc mo lich su*/
    var lang1203 = pageLang1203(); /*kiemKhach1222-1203*/
    box.innerHTML = '<p class="note">' + (lang1203 === 'en' ? 'Opening your points history…' : (lang1203 === 'cn' ? '正在打开您的点数记录…' : 'Thầy đang mở lịch sử điểm của con…')) + '</p>';
    return api('/wallet/history').then(function (d) {
      if (((session() || {}).token || null) !== tok1836) return; /*kiemKhach1836: lich su tai khoan cu ve muon khong hien duoi tai khoan moi/dang xuat*/
      var hist = d.history || [];
      setServerBalance(d.points);
      var pts = document.getElementById('acctPoints');
      if (pts) pts.textContent = serverBalance() + (lang1203 === 'en' ? ' points' : (lang1203 === 'cn' ? ' 点' : ' điểm')); /*kiemKhach1222-1203*/
      box.innerHTML = hist.length ? '<ul class="tk-hist">' + hist.map(function (h) {
        return '<li>' + esc(fmtDate(h.created)) + '<br>' + esc(reasonLabel(h.reason)) +
          ' <span class="' + (h.delta > 0 ? 'tk-plus' : 'tk-minus') + '">' +
          (h.delta > 0 ? '+' : '') + esc(h.delta) + (lang1203 === 'en' ? ' points' : (lang1203 === 'cn' ? ' 点' : ' điểm')) + '</span>' + /*kiemKhach1222-1203*/
          (typeof h.balanceAfter === 'number' ? (lang1203 === 'en' ? ', balance ' : (lang1203 === 'cn' ? '，余额 ' : ', còn ')) + esc(h.balanceAfter) + (lang1203 === 'en' ? ' points' : (lang1203 === 'cn' ? ' 点' : ' điểm')) : '') + '</li>'; /*kiemKhach1222-1203*/
      }).join('') + '</ul>' : '<p class="note">' + (lang1203 === 'en' ? 'You have no points activity yet.' : (lang1203 === 'cn' ? '您还没有点数记录。' : 'Con chưa có lượt điểm nào.')) + '</p>'; /*kiemKhach1222-1203*/
    }).catch(function (err) {
      if (((session() || {}).token || null) !== tok1836) return; /*kiemKhach1836*/
      box.innerHTML = '<p class="note">' + esc(errMsg(err && err.code)) + '</p>';
    });
  }

  /* ---------- giao diện tài khoản ---------- */
  function say(text) {
    var el = document.getElementById('accountMsg');
    if (el) { el.textContent = text; el.style.fontWeight = '700'; el.scrollIntoView({ block: 'center' }); }
  }
  /*kiemKhach0917: loi bao ngay duoi o sai, loi email khong nam duoi o mat khau*/
  function sayNear(field, text) {
    var el = document.getElementById('accountMsg');
    if (el && field && field.parentNode) field.parentNode.insertBefore(el, field.nextSibling);
    say(text);
  }
  /*kiemKhach1532: hai o sai thi bao ca hai, moi loi nam duoi dung o cua no*/
  function sayField(field, msgId, text) {
    var el = document.getElementById(msgId);
    if (!el) { sayNear(field, text); return; }
    if (field && field.parentNode) field.parentNode.insertBefore(el, field.nextSibling);
    el.textContent = text; el.style.fontWeight = '700';
    if (field) field.setAttribute('aria-invalid', 'true');
  }
  /*kiemKhach0148: loi khoi phuc hien ngay duoi nut khoi phuc, khong nhay ve dau trang*/
  function sayRec(text) {
    var el = document.getElementById('recoverMsg');
    if (el) { el.textContent = text; el.style.fontWeight = '700'; el.scrollIntoView({ block: 'center' }); }
    else say(text);
  }
  /*kiemKhach1038: loi khoi phuc nam ngay duoi o sai nhu form chinh, khong duoi nut*/
  function sayRecNear(field, text) {
    var el = document.getElementById('recoverMsg');
    if (el && field && field.parentNode) field.parentNode.insertBefore(el, field.nextSibling);
    sayRec(text);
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
      '<p><button type="button" class="btn" id="recoveryCopy">Chép mã này</button> ' +
      '<button type="button" class="ghost" id="recoveryDone">Con đã lưu mã rồi</button></p></div>';
    var copy = document.getElementById('recoveryCopy');
    if (copy) copy.onclick = function () { /*kiemKhach1527: chep hong bao that, chon san ma de con chep tay*/
      function chepTay1527() { copy.textContent = 'Máy chưa chép giúp được, con chép tay mã ở trên giúp thầy nhé'; var c = box.querySelector('.shareCode'); if (c && window.getSelection) { var r = document.createRange(); r.selectNodeContents(c); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(function () { copy.textContent = 'Thầy đã chép giúp con rồi nhé'; }, chepTay1527);
      else chepTay1527();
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
    var refDone = null;
    try { refDone = localStorage.getItem('dhtl_ref'); } catch (e) {}
    var chain = Promise.resolve();
    if (refDone) {
      var dev = null;
      try { dev = localStorage.getItem('dhtl_device') || anonId(); } catch (e) { dev = anonId(); }
      chain = api('/referral/complete', { method: 'POST', body: { code: refDone, deviceId: dev } })
        .then(function () { try { localStorage.removeItem('dhtl_ref'); } catch (e) {} })
        .catch(function () {});
    }
    return chain.then(syncWallet).then(function () {
      if (d.recoveryCode) showRecoveryOnce(d.recoveryCode);
      say('Con đăng nhập xong rồi nhé. Con đang có ' + serverBalance() + ' điểm.');
      /*kiemKhach1450: tu muc nap sang thi ve thang muc nap; co ma khoi phuc thi o lai luu ma, kem link sang nap*/
      try {
        if (new URLSearchParams(location.search).get('tu') === 'nap-diem') {
          if (!d.recoveryCode) { location.href = 'diem#nap-diem'; return; }
          var _rb2 = document.getElementById('recoveryOnce');
          if (_rb2 && !document.getElementById('napBackLink')) {
            var _lk = document.createElement('p'); _lk.id = 'napBackLink';
            _lk.innerHTML = '<a href="diem#nap-diem" style="display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:10px 22px;border-radius:14px;background:#A33E22;color:#fff;font-weight:700;font-size:17px;text-decoration:none">Con lưu mã xong, sang mục Nạp điểm nhé</a>';
            _rb2.parentNode.insertBefore(_lk, _rb2.nextSibling);
          }
        }
      } catch (e) {}
    });
  }

  function initGoogle() {
    var note = document.getElementById('googleNote');
    api('/auth/config', { auth: false }).then(function (cfg) {
      if (!cfg.googleEnabled || !cfg.googleClientId) {
        if (note) note.textContent = 'Thầy chưa mở đăng nhập bằng Gmail con ạ. Con dùng email và mật khẩu giúp thầy trước nhé.';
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
          { theme: 'outline', size: 'large', text: 'continue_with', locale: (pageLang1203() === 'en' ? 'en' : (pageLang1203() === 'cn' ? 'zh-CN' : 'vi')), width: 320 } /*kiemKhach1222-1213*/);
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
    var _l1213 = pageLang1203(); /*kiemKhach1222-1213: nut ngoai accountBox theo tieng*/
    var _acct1213 = _l1213 === 'en' ? 'Your account' : (_l1213 === 'cn' ? '你的账户' : 'Tài khoản của con');
    var _pts1213 = _l1213 === 'en' ? ' points' : (_l1213 === 'cn' ? ' 点' : ' điểm');
    var _in1213 = _l1213 === 'en' ? 'Sign in / Create account' : (_l1213 === 'cn' ? '登录 / 新注册' : 'Đăng nhập / Đăng ký');
    if (s && s.email) {
      var pts = serverBalance();
      ab.textContent = _acct1213 + ' · ' + s.email + (pts ? ' · ' + pts + _pts1213 : '');
      ab.title = (_l1213 === 'en' ? 'You are signed in as ' : (_l1213 === 'cn' ? '你已用此邮箱登录：' : 'Con đang đăng nhập bằng ')) + s.email;
      ab.setAttribute('aria-label', _acct1213 + (_l1213 === 'en' ? ', you are signed in as ' : (_l1213 === 'cn' ? '，你已用此邮箱登录：' : ', con đang đăng nhập bằng ')) + s.email);
    } else if (s) {
      ab.textContent = _acct1213;
      ab.title = _l1213 === 'en' ? 'You are signed in' : (_l1213 === 'cn' ? '你已登录' : 'Con đang đăng nhập');
    } else {
      ab.textContent = _in1213;
      ab.removeAttribute('title');
      ab.setAttribute('aria-label', _l1213 === 'en' ? 'Sign in or create an account' : (_l1213 === 'cn' ? '登录或新注册账户' : 'Đăng nhập hoặc đăng ký tài khoản'));
    }
    /* Menu xổ + chân trang cũng đổi theo trạng thái đăng nhập */
    Array.prototype.forEach.call(document.querySelectorAll('a[href$="#tai-khoan"],a[href*="tai-khoan"]'), function (a) {
      if (a.id === 'authBtn') return;
      a.textContent = s ? _acct1213 : _in1213;
    });
  }
  function markBadAcct(els) { /*kiemKhach1015: vien do o sai + dua con tro toi o dau tien*/
    var first = null;
    (Array.isArray(els) ? els : [els]).forEach(function (e) {
      if (!e) return;
      e.setAttribute('aria-invalid', 'true');
      e.style.setProperty('outline', '3px solid #b3261e', 'important');
      e.style.setProperty('outline-offset', '2px', 'important');
      if (!first) first = e;
      if (!e.dataset.badClear) { e.dataset.badClear = '1';
        ['input', 'change'].forEach(function (ev) { e.addEventListener(ev, function () {
          e.removeAttribute('aria-invalid');
          e.style.removeProperty('outline'); e.style.removeProperty('outline-offset');
        }); }); }
    });
    if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ block: 'center' }); }
    return first;
  }
  function renderAccount() {
    if (window.dhtlRefreshAuthNav) window.dhtlRefreshAuthNav();
    updateAuthBtn();
    var box = document.getElementById('accountBox');
    if (!box) return;
    var _dl1543 = pageLang1203(); /*pdfDuLieu1543: loi quan ly du lieu ngay canh o dang nhap, dung the gioi cua trang*/
    var _dataHref1543 = (_dl1543 === 'cn' ? 'privacy#duLieuMayNay' : 'chinh-sach-rieng-tu#duLieuMayNay');
    var _dataText1543 = _dl1543 === 'en' ? 'View, download or delete data on this device' : (_dl1543 === 'cn' ? '查看、下载或删除这台设备上的数据' : 'Xem, tải hoặc xóa dữ liệu trên máy này');
    var _dataLink1543 = '<a class="ghost" href="' + _dataHref1543 + '" style="display:flex;align-items:center;justify-content:center;min-height:56px;padding:13px 20px;margin:8px 0;border-radius:12px;background:#fffdf6;color:#173831;border:2px solid #c9a45c;font-weight:800;text-align:center;text-decoration:none">' + _dataText1543 + '</a>';
    var s = session();
    if (!s) {
      box.innerHTML =
        '<div class="tk-mode" role="group" aria-label="Con chọn đăng nhập hay đăng ký">' +
        '<button type="button" id="modeLogin" aria-pressed="true">Đăng nhập</button>' +
        '<button type="button" id="modeRegister" aria-pressed="false">Đăng ký mới · tặng 30 điểm</button></div>' +
        '<p class="note" id="acctPendingNote" hidden>Thầy giữ nguyên câu hỏi của con rồi. Con đăng nhập xong, thầy đưa con quay lại hỏi tiếp ngay nhé.</p>' +
        '<label for="acctEmail">Email của con</label>' +
        '<input type="email" id="acctEmail" enterkeyhint="next" data-kk0343="1" maxlength="254" data-kk0438="1" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Ví dụ: con@example.com">' +
        '<label for="acctPass" id="acctPassLabel">Mật khẩu của con</label>' + /*kiemKhach1038: nhan theo che do, dang nhap khong doi 8 ky tu*/
        '<input type="password" id="acctPass" enterkeyhint="go" data-kk0343="1" autocomplete="current-password" minlength="8" autocapitalize="none" autocorrect="off" spellcheck="false" data-kk0408="1">' +
        '<button type="button" id="acctPassToggle" aria-pressed="false" style="min-height:48px;padding:10px 16px;margin-top:8px;border-radius:12px;border:1.5px solid #cbbd8f;background:#fffdf6;color:#173831;font:inherit;font-weight:700;cursor:pointer">Hiện mật khẩu</button>' + /*kiemKhach1416: dien thoai go mat khau de sai, cho con xem lai*/
        '<p class="tk-msg" id="accountMsg" aria-live="polite"></p>' +
        '<p class="tk-msg" id="accountMsgPass" aria-live="polite"></p>' + /*kiemKhach1532: loi mat khau co dong rieng duoi o mat khau*/
        '<button type="button" class="btn" id="acctSubmit">Đăng nhập</button>' +
        _dataLink1543 + /*pdfDuLieu1543*/
        '<div id="googleBox"><div id="googleBtn"></div><p class="note" id="googleNote">Thầy chưa mở đăng nhập bằng Gmail con ạ. Con dùng email và mật khẩu giúp thầy trước nhé.</p></div>' + /*kiemKhach0509: dong Gmail nhat quan moi duong vao*/
        '<p class="note">Lượt đầu miễn phí, không cần tài khoản. Hỏi thầy thêm một câu là 10 điểm, thầy ghi rõ trước khi con hỏi. Thầy đang mở nạp thử ở trang Điểm, con cũng dùng điểm tặng trước được nhé.</p>' /*kiemKhach1224: mo nap thu roi, khong noi chua mo; kiemKhach0018: gia hoi them ghi ngay tu dau*/ +
        '<details id="acctRecoverBox"><summary>Con quên mật khẩu?</summary>' + /*kiemKhach1610*/
        '<p>Con ghi email, mã khôi phục và mật khẩu mới giúp thầy nhé. Mã khôi phục là mã thầy đã hiện cho con một lần khi con đăng ký. Mã cũ sẽ hết dùng được, thầy hiện mã mới cho con một lần.</p>' + /*kiemKhach0343: noi ro ma o dau ra*/
        '<p class="note">Nếu con đã mất mã khôi phục, con viết thư cho thầy ở <a href="mailto:hotro@lll.vn" style="display:inline-flex;align-items:center;min-height:48px">hotro@lll.vn</a> nhé.</p>' +
        '<label for="recEmail">Email của con</label><input type="email" id="recEmail" enterkeyhint="next" data-kk0343="1" maxlength="254" data-kk0438="1" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false">' +
        '<p class="tk-msg" id="recoverMsgEmail" aria-live="polite"></p>' + /*kiemKhach1743: loi khoi phuc duoi dung o, bao du mot luot*/
        '<label for="recCode">Mã khôi phục của con</label><input type="text" id="recCode" enterkeyhint="next" data-kk0343="1" maxlength="24" data-kk0438="1" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="DH-XXXX-XXXX-XXXX">' +
        '<p class="tk-msg" id="recoverMsgCode" aria-live="polite"></p>' + /*kiemKhach1743*/
        '<label for="recPass">Mật khẩu mới của con (ít nhất 8 ký tự)</label><input type="password" id="recPass" enterkeyhint="go" data-kk0343="1" autocomplete="new-password" minlength="8" autocapitalize="none" autocorrect="off" spellcheck="false" data-kk0408="1">' +
        '<p class="tk-msg" id="recoverMsgPass" aria-live="polite"></p>' + /*kiemKhach1743*/
        '<button type="button" class="btn" id="acctRecover">Khôi phục tài khoản</button>' +
        '<p class="tk-msg" id="recoverMsg" aria-live="polite"></p></details>' +
        '<div id="recoveryOnce" hidden></div>';
      var emailEl = document.getElementById('acctEmail');
      var passEl = document.getElementById('acctPass');
      var passToggle = document.getElementById('acctPassToggle'); /*kiemKhach1416*/
      if (passToggle) passToggle.onclick = function () { var show = passEl.type === 'password'; passEl.type = show ? 'text' : 'password'; passToggle.textContent = show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'; passToggle.setAttribute('aria-pressed', show ? 'true' : 'false'); passEl.focus(); };
      var mode = 'login';
      /*kiemKhach0148: go tiep thi xoa loi cu ngay, khong de loi cu dung tren man hinh*/
      [[emailEl, 'accountMsg'], [passEl, 'accountMsgPass']].forEach(function (pair) {
        pair[0].addEventListener('input', function () {
          var m = document.getElementById(pair[1]); if (m) m.textContent = '';
          pair[0].removeAttribute('aria-invalid'); /*kiemKhach1532: go tiep o nao xoa loi o do*/
        });
      });
      /*kiemKhach1207: email khoi phuc tu dien email con da go o tren, khong bat go lai*/
      emailEl.addEventListener('input', function () { var r = document.getElementById('recEmail'); if (r && !r.dataset.touched) r.value = emailEl.value; });
      var _re = document.getElementById('recEmail'); if (_re) _re.addEventListener('input', function () { _re.dataset.touched = '1'; });
      [['recEmail', 'recoverMsgEmail'], ['recCode', 'recoverMsgCode'], ['recPass', 'recoverMsgPass']].forEach(function (pair) { /*kiemKhach1743*/
        var el = document.getElementById(pair[0]);
        if (el) el.addEventListener('input', function () {
          var m = document.getElementById('recoverMsg'); if (m) m.textContent = '';
          var mm = document.getElementById(pair[1]); if (mm) mm.textContent = '';
          el.removeAttribute('aria-invalid');
        });
      });
      function setMode(m) {
        mode = m;
        document.getElementById('modeLogin').setAttribute('aria-pressed', String(m === 'login'));
        document.getElementById('modeRegister').setAttribute('aria-pressed', String(m === 'register'));
        document.getElementById('acctSubmit').textContent =
          m === 'login' ? 'Đăng nhập' : 'Đăng ký mới · nhận 30 điểm';
        passEl.setAttribute('autocomplete', m === 'login' ? 'current-password' : 'new-password');
        var _pl=document.getElementById('acctPassLabel'); if(_pl)_pl.textContent=m==='login'?'Mật khẩu của con':'Mật khẩu của con (ít nhất 8 ký tự)'; /*kiemKhach1038*/
        var _m=document.getElementById('accountMsg'); if(_m)_m.textContent=''; var _mp=document.getElementById('accountMsgPass'); if(_mp)_mp.textContent=''; emailEl.removeAttribute('aria-invalid'); passEl.removeAttribute('aria-invalid'); /*kiemKhach0509+1532: doi che do xoa ca hai loi*/
        /*kiemKhach0018: doi che do xoa loi cu, khong bao loi che do truoc khi khach chua bam gui o che do moi*/var _rb=document.getElementById('acctRecoverBox'); if(_rb){_rb.open=false;_rb.hidden=(m!=='login');} /*kiemKhach1945: dang ky moi thi khong co mat khau de quen, an khoi khoi phuc*/ passEl.type='password'; if(passToggle){passToggle.textContent='Hiện mật khẩu';passToggle.setAttribute('aria-pressed','false');} /*kiemKhach1945: doi che do an lai mat khau dang hien ro*/ ['recoverMsg','recoverMsgEmail','recoverMsgCode','recoverMsgPass'].forEach(function(_id){var _e=document.getElementById(_id); if(_e)_e.textContent='';}); ['recEmail','recCode','recPass'].forEach(function(_id){var _e=document.getElementById(_id); if(_e)_e.removeAttribute('aria-invalid');}); /*kiemKhach0018*/ /*kiemKhach1610+1743: doi che do dong khoi khoi phuc + xoa moi loi cu*/
        var _pn=document.getElementById('acctPendingNote'); if(_pn&&!_pn.getAttribute('data-tu-diem')&&!_pn.getAttribute('data-tu-chia-se')&&!_pn.getAttribute('data-tu-nap-diem'))/*kiemKhach1450*//*kiemKhach1643: loi ngu canh chia se giu khi doi che do*/_pn.textContent='Thầy giữ nguyên câu hỏi của con rồi. Con '+(m==='login'?'đăng nhập':'đăng ký')+' xong, thầy đưa con quay lại hỏi tiếp ngay nhé.'; /*kiemKhach0753: loi giu cau hoi theo dung che do; kiemKhach0917: tu=diem giu loi nhan diem*/
      }
      document.getElementById('modeLogin').onclick = function () { setMode('login'); };
      document.getElementById('modeRegister').onclick = function () { setMode('register'); };
      try {
        var wait = localStorage.getItem('dhtl_waitlist_email');
        if (wait) emailEl.value = wait;
        var _pd = localStorage.getItem('dhtl_fu_pending');
        var _coCauHoi = false;
        try { var _pj = JSON.parse(_pd || 'null'); if (localStorage.getItem('dhtl_guest_nosave') === '1') { localStorage.removeItem('dhtl_fu_pending'); _pj = null; } /*riengTu1141*/ _coCauHoi = !!(_pj && _pj.q && String(_pj.q).trim() && _pj.lang && (!_pj.ts || Date.now() - _pj.ts < 86400000)); if (_pj && _pj.ts && Date.now() - _pj.ts >= 86400000) localStorage.removeItem('dhtl_fu_pending'); } /*kiemKhach0919: cau hoi cho qua 24h khong con bao giu nguyen, xoa khoi may*/
        catch (e) { _coCauHoi = !!(_pd && _pd.trim()); }
        if (_coCauHoi) /*kiemKhach0509: chi bao giu cau hoi khi that co cau hoi*/
          document.getElementById('acctPendingNote').hidden = false;
        var dang = new URLSearchParams(location.search).get('dang');
        if (dang === 'ky') setMode('register');
        /*kiemKhach0917: tu muc Diem sang nhan diem danh thi noi ro ngay*/
        if (new URLSearchParams(location.search).get('tu') === 'diem') {
          var _dn = document.getElementById('acctPendingNote');
          if (_dn) { _dn.setAttribute('data-tu-diem', '1'); _dn.hidden = false;
            _dn.textContent = 'Con đăng nhập xong, thầy tặng con 2 điểm hôm nay ngay ở trang này nhé. Chưa có tài khoản, con đăng ký mới được tặng 30 điểm.'; }
        }
        /*kiemKhach1450: tu muc Nap diem sang thi noi ro ngay*/
        if (new URLSearchParams(location.search).get('tu') === 'nap-diem') {
          var _nn = document.getElementById('acctPendingNote');
          if (_nn) { _nn.setAttribute('data-tu-nap-diem', '1'); _nn.hidden = false;
            _nn.textContent = 'Con đăng nhập xong, thầy đưa con về đúng mục Nạp điểm để con chọn gói nhé. Chưa có tài khoản, con đăng ký mới được tặng 30 điểm.'; }
        }
        /*kiemKhach1643: tu trang Chia se sang gui link thi noi ro ngay*/
        if (new URLSearchParams(location.search).get('tu') === 'chia-se') {
          var _cn = document.getElementById('acctPendingNote');
          if (_cn) { _cn.setAttribute('data-tu-chia-se', '1'); _cn.hidden = false;
            _cn.textContent = 'Con đăng nhập xong, thầy đưa con về trang Chia sẻ để gửi link bài đăng nhé. Chưa có tài khoản, con đăng ký mới được tặng 30 điểm.'; }
        }
      } catch (e) {}
      document.getElementById('acctSubmit').onclick = function () { /*kiemKhach0643*/ var _rm=document.getElementById('recoverMsg'); if(_rm)_rm.textContent='';
        var btn = this;
        var email = emailEl.value.trim(), pass = passEl.value;
        /*kiemKhach1532: kiem ca hai o mot luot, bao du moi o sai ngay duoi o do*/
        var loiEmail = !email ? 'Con ghi email của con giúp thầy nhé.' : (!emailOk(email) ? errMsg('email') : '');
        var loiPass = !pass ? 'Con ghi mật khẩu của con giúp thầy nhé.' : (mode === 'register' && pass.length < 8 ? errMsg('password_min_8') : ''); /*kiemKhach1527: dang nhap khong chan mat khau ngan, chi dang ky moi doi 8 ky tu*/
        var _me = document.getElementById('accountMsg'); if (_me) _me.textContent = '';
        var _mp2 = document.getElementById('accountMsgPass'); if (_mp2) _mp2.textContent = '';
        emailEl.removeAttribute('aria-invalid'); passEl.removeAttribute('aria-invalid');
        if (loiEmail) sayField(emailEl, 'accountMsg', loiEmail);
        if (loiPass) sayField(passEl, 'accountMsgPass', loiPass);
        if (loiEmail || loiPass) { (loiEmail ? emailEl : passEl).focus(); return; }
        btn.disabled = true;
        document.getElementById('modeLogin').disabled = true; document.getElementById('modeRegister').disabled = true; /*kiemKhach1527: dang gui thi khong doi che do giua chung*/
        say(mode === 'login' ? 'Thầy đang đăng nhập cho con…' : 'Thầy đang tạo tài khoản cho con…');
        var refReg = null;
        try { refReg = new URLSearchParams(location.search).get('moi') || localStorage.getItem('dhtl_ref'); } catch (e) {}
        var body = { email: email, password: pass };
        if (mode === 'register') body.ref = refReg;
        api(mode === 'login' ? '/auth/login' : '/auth/register',
            { method: 'POST', auth: false, body: body })
          .then(function (d) { return afterAuth(d, mode === 'login' ? 'login' : 'signup'); })
          .catch(function (err) {
            btn.disabled = false;
            document.getElementById('modeLogin').disabled = false; document.getElementById('modeRegister').disabled = false; /*kiemKhach1527*/
            say(errMsg(err && err.code));
            if (err && err.code === 'email_taken') setMode('login');
          });
      };
      document.getElementById('acctRecover').onclick = function () { /*kiemKhach0643: mot loi bao mot noi, xoa loi form chinh*/ var _am=document.getElementById('accountMsg'); if(_am)_am.textContent=''; emailEl.removeAttribute('aria-invalid'); passEl.removeAttribute('aria-invalid');
        var email = document.getElementById('recEmail').value.trim();
        var code = document.getElementById('recCode').value.trim();
        var pass = document.getElementById('recPass').value;
        /*kiemKhach1743: kiem ca ba o mot luot, bao du moi o sai ngay duoi o do (ho kiemKhach1532)*/
        var loiRecEmail = !email ? 'Con ghi email của con giúp thầy nhé.' : (!emailOk(email) ? errMsg('email') : '');
        var loiRecCode = !code ? 'Con ghi mã khôi phục giúp thầy nhé.' : '';
        var loiRecPass = !pass ? 'Con ghi mật khẩu mới giúp thầy nhé.' : (pass.length < 8 ? errMsg('password_min_8') : '');
        [['recEmail', 'recoverMsgEmail', loiRecEmail], ['recCode', 'recoverMsgCode', loiRecCode], ['recPass', 'recoverMsgPass', loiRecPass]].forEach(function (r) {
          var m = document.getElementById(r[1]); if (m) { m.textContent = r[2]; m.style.fontWeight = '700'; }
          var f = document.getElementById(r[0]); if (f) { if (r[2]) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid'); }
        });
        if (loiRecEmail || loiRecCode || loiRecPass) { document.getElementById(loiRecEmail ? 'recEmail' : (loiRecCode ? 'recCode' : 'recPass')).focus(); return; }
        var rbtn1527 = this; rbtn1527.disabled = true; /*kiemKhach1527: khoa nut khoi phuc khi dang gui*/
        sayRec('Thầy đang khôi phục tài khoản cho con…');
        api('/auth/recover', { method: 'POST', auth: false, body: { email: email, recoveryCode: code, newPassword: pass } })
          .then(function (d) { return afterAuth(d, 'login'); })
          .catch(function (err) { rbtn1527.disabled = false; sayRec(errMsg(err && err.code)); }); /*kiemKhach1527*/
      };
      /*kiemKhach1527: bam Enter tren ban phim dien thoai phai gui duoc, form khong nam trong the form*/
      function enter1527(id, nextId, btnId) { var el = document.getElementById(id); if (!el) return; el.setAttribute('enterkeyhint', btnId ? 'go' : 'next'); el.addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; e.preventDefault(); if (btnId) { var b = document.getElementById(btnId); if (b && !b.disabled) b.click(); } else { var n = document.getElementById(nextId); if (n) n.focus(); } }); }
      enter1527('acctEmail', 'acctPass'); enter1527('acctPass', null, 'acctSubmit');
      enter1527('recEmail', 'recCode'); enter1527('recCode', 'recPass'); enter1527('recPass', null, 'acctRecover');
      initGoogle();
      return;
    }
    box.innerHTML =
      '<section class="tk-points" aria-label="Điểm của con">' +
      '<p class="tk-plabel">Điểm của con</p>' +
      '<p class="tk-pnum" id="acctPoints">' + esc(serverBalance()) + ' điểm</p>' +
      '<p class="tk-pemail">' + esc(s.email || '') + '</p>' +
      '<button type="button" class="btn" id="acctCheckin">Nhận 2 điểm hôm nay</button></section>' +
      napHtml0721() +
      '<div id="acctBack"></div>' +
      '<h2>Kho thẻ của con</h2>' +
      '<p class="note">Mỗi thẻ mở một lần, giá 10–80 điểm tuỳ mức sâu, thầy ghi rõ trên từng thẻ. Thẻ đã mở đọc lại không trừ thêm. Con ghi hồ sơ ngày giờ sinh ở dưới trước nhé.</p>' +
      '<div id="khoThe" class="tk-cards"></div>' +
      '<p id="khoTheMsg" class="tk-msg" aria-live="polite"></p>' +
      '<details id="profDetails"><summary>Hồ sơ ngày giờ sinh của con</summary>' +
      '<p class="note">Thầy cần ngày giờ sinh để lập lá số cho con. Con gõ liền 8 số cũng được, ví dụ 26021987.</p>' +
      '<label for="profName">Tên của con</label><input type="text" id="profName" enterkeyhint="next" data-kk0343="1" maxlength="80" data-kk0438="1" autocomplete="name" value="' + esc(profile().name || '') + '" style="width:100%;box-sizing:border-box">' +
      '<label for="profBirth">Ngày sinh của con</label>' +
      '<div role="group" aria-label="Loại lịch ngày sinh" style="display:flex;gap:0;border:1.5px solid #a33e22;border-radius:12px;overflow:hidden;margin:6px 0 10px">' +
      '<button type="button" id="profCalLunar" aria-pressed="false" style="flex:1;min-height:52px;font-size:18px;font-weight:800;border:0;cursor:pointer;padding:12px 6px;background:#fff;color:#173831">Âm lịch</button>' +
      '<button type="button" id="profCalSolar" aria-pressed="true" style="flex:1;min-height:52px;font-size:18px;font-weight:800;border:0;cursor:pointer;padding:12px 6px;background:#173831;color:#fff">Dương lịch</button></div>' +
      '<input type="text" id="profBirth" inputmode="numeric" autocomplete="bday" enterkeyhint="done" maxlength="10" placeholder="26/02/1987" aria-describedby="profBirthHint profBirthMsg" value="' + esc(profile().birthdate ? profile().birthdate.split('-').reverse().join('/') : '') + '" style="width:100%;min-height:52px;box-sizing:border-box;font-size:18px">' +
      '<label id="profBirthCalRow" style="display:block;margin:8px 0 0;font-size:16px">Hoặc bấm vào ô lịch dương này để chọn ngày<input type="date" id="profBirthCal" enterkeyhint="done" data-kk0343="1" aria-label="Chọn ngày sinh dương lịch" style="display:block;width:100%;min-height:52px;box-sizing:border-box;font-size:17px;margin-top:6px;padding:10px 12px" autocomplete="bday" data-kk0143="1"></label>' +
      '<label id="profLeapRow" style="display:none;align-items:center;gap:10px;min-height:52px;font-size:17px;font-weight:700"><input type="checkbox" id="profLeap" style="width:26px;height:26px">Con sinh vào tháng nhuận</label>' +
      '<p class="note" id="profBirthHint" style="margin:6px 0 0">Con gõ liền 8 số cũng được, thầy tự thêm dấu / giúp con. Ngày đang ghi là dương lịch.</p>' +
      '<label>Giờ sinh của con</label>' +
      '<div style="display:flex;gap:8px;align-items:center"><input type="text" id="profHour" aria-label="Giờ sinh của con (0 đến 23 giờ)" inputmode="numeric" data-kk0408="1" enterkeyhint="next" maxlength="2" placeholder="Giờ (0–23)" style="flex:1;min-width:0;box-sizing:border-box" autocomplete="off" data-kk0143="1">' +
      '<input type="text" id="profMinute" aria-label="Phút sinh của con (0 đến 59 phút)" inputmode="numeric" data-kk0408="1" enterkeyhint="done" maxlength="2" placeholder="Phút" style="flex:1;min-width:0;box-sizing:border-box" autocomplete="off" data-kk0143="1"></div>' +
      '<label style="display:flex;align-items:center;gap:10px;min-height:52px;margin:10px 0;font-size:17px;cursor:pointer" data-kk0743="1"><input type="checkbox" id="profHourUnknown" style="width:28px;height:28px;flex:0 0 auto;margin:0">Con chưa biết giờ sinh</label>' +
      '<p class="note" style="background:#fff7e0;border:1px solid #d9a94f;border-radius:7px;padding:12px 14px;color:#2b2118">Chưa biết giờ sinh thì thầy <b>chưa lập lá số</b> cho con được, vì thiếu giờ lập ra sẽ sai. Con tìm giúp thầy nhé: xem <b>giấy chứng sinh</b> (thường ghi giờ), hỏi <b>mẹ hoặc người có mặt lúc con sinh</b>, hoặc nhớ lại lúc đó <b>sáng hay tối, gần bữa cơm nào</b> rồi sang trang Hỏi thầy, bấm “Ngày giờ sinh của con” kể thầy nghe, thầy thu hẹp dần giúp con. Con đừng đoán giờ nhé.</p>' +
      '<label for="profPlace">Nơi con sinh (tỉnh, thành hoặc nước)</label><input type="text" id="profPlace" enterkeyhint="done" data-kk0343="1" maxlength="80" data-kk0438="1" placeholder="Ví dụ: Hà Nội" style="width:100%;box-sizing:border-box" autocomplete="off" data-kk0143="1">' +
      '<label id="profGenderLabel">Con là</label><div role="radiogroup" aria-labelledby="profGenderLabel" style="display:flex;gap:18px;margin:6px 0 4px;font-size:17px">' + /*kiemKhach1222-2143*/
      '<label style="display:flex;align-items:center;gap:8px;min-height:52px;cursor:pointer" data-kk0743="1"><input type="radio" name="profGender" value="nam" style="width:28px;height:28px;flex:0 0 auto;margin:0">Nam</label>' +
      '<label style="display:flex;align-items:center;gap:8px;min-height:52px;cursor:pointer" data-kk0743="1"><input type="radio" name="profGender" value="nu" style="width:28px;height:28px;flex:0 0 auto;margin:0">Nữ</label></div>' +
      '<p id="profBirthMsg" aria-live="polite" style="min-height:24px;margin:6px 0 0;font-weight:700"></p>' +
      '<button type="button" class="btn" id="profSave">Lưu hồ sơ</button></details>' +
      '<details><summary>Mã mời bạn bè của con</summary>' +
      '<p class="note">Con gửi mã này cho bạn bè. Bạn đăng ký và xem xong lượt đầu, thầy tặng con 10 điểm.</p>' +
      '<p class="tk-code" id="inviteCode">Thầy đang lấy mã mời của con…</p>' +
      '<button type="button" class="btn" id="inviteCopy">Chép link mời bạn bè</button>' +
      '<p class="note" id="inviteStats"></p></details>' +
      '<details id="histDetails"><summary>Lịch sử điểm của con</summary>' +
      '<div id="accountHistory"><p class="note">Con mở mục này, thầy hiện lịch sử điểm cho con nhé.</p></div></details>' +
      '<details><summary>Bảo mật tài khoản</summary>' +
      '<h3>Đổi mật khẩu</h3>' +
      '<label for="oldPass">Mật khẩu hiện tại của con</label><input type="password" id="oldPass" enterkeyhint="next" data-kk0343="1" autocomplete="current-password" style="width:100%;box-sizing:border-box" autocapitalize="none" autocorrect="off" spellcheck="false" data-kk0408="1">' +
      '<label for="newPass">Mật khẩu mới của con (ít nhất 8 ký tự)</label><input type="password" id="newPass" enterkeyhint="next" data-kk0343="1" autocomplete="new-password" minlength="8" style="width:100%;box-sizing:border-box" autocapitalize="none" autocorrect="off" spellcheck="false" data-kk0408="1">' +
      '<button type="button" class="btn" id="acctChangePass">Đổi mật khẩu</button>' +
      '<p class="note">Mã khôi phục thầy chỉ hiện một lần khi con đăng ký hoặc khôi phục tài khoản. Con giữ kỹ mã đó nhé. Quên mật khẩu, con đăng xuất rồi dùng mã khôi phục ở màn đăng nhập.</p>' +
      _dataLink1543 + /*pdfDuLieu1543*/
      '<button type="button" class="ghost" id="acctWipeMemory">Xoá điều thầy nhớ về con</button>' +
      '<button type="button" class="ghost" id="acctLogout">Đăng xuất</button>' +
      '<button type="button" class="ghost" id="acctLogoutAll">Đăng xuất khỏi mọi máy</button>' +
      '<h3>Xoá tài khoản</h3>' +
      '<p>Con xoá tài khoản thì điểm, lịch sử điểm và hồ sơ của con bị xoá hẳn, không khôi phục được.</p>' +
      '<label for="delPass">Mật khẩu của con (tài khoản Gmail thì con để trống cũng được)</label><input type="password" id="delPass" enterkeyhint="go" data-kk0343="1" autocomplete="current-password" style="width:100%;box-sizing:border-box" autocapitalize="none" autocorrect="off" spellcheck="false" data-kk0408="1">' +
      '<label for="delConfirm">Con gõ chữ XOA để xác nhận nhé</label><input type="text" id="delConfirm" enterkeyhint="done" data-kk0343="1" maxlength="12" data-kk0438="1" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="XOA" style="width:100%;box-sizing:border-box">' +
      '<button type="button" class="ghost" id="acctDelete">Xoá tài khoản của con</button></details>' +
      '<div id="recoveryOnce" hidden></div>' +
      '<p class="tk-msg" id="accountMsg" aria-live="polite"></p>';
    /* Câu hỏi chờ: nút quay lại hỏi thầy tiếp */
    (function () {
      var back = document.getElementById('acctBack');
      try {
        var pd = JSON.parse(localStorage.getItem('dhtl_fu_pending') || 'null');
        if (localStorage.getItem('dhtl_guest_nosave') === '1') { localStorage.removeItem('dhtl_fu_pending'); pd = null; } /*riengTu1141*/
        if (pd && pd.q && pd.lang && (pd.q || pd.page) && (!pd.ts || Date.now() - pd.ts < 86400000)) { /*kiemKhach0919: nut quay lai chi khi cau hoi cho con trong 24h*/
          var page = (pd.page === './' || pd.page === 'hoi-thay') ? pd.page : 'hoi-thay'; var _cur1141=location.pathname.indexOf('/en/')===0?'en':location.pathname.indexOf('/cn/')===0?'zh':'vi'; if(pd.lang&&pd.lang!==_cur1141)page=(pd.lang==='en'?'/en/':pd.lang==='zh'?'/cn/':'/')+page; /*riengTu1141: quay lai dung tieng cua cau cho*/
          back.innerHTML = '<div class="tk-back"><b>Câu hỏi của con thầy vẫn giữ nguyên</b>' +
            '<p>Con quay lại là hỏi tiếp ngay nhé.</p>' +
            '<a class="btn" href="' + page + '">Quay lại hỏi thầy tiếp</a></div>';
        }
      } catch (e) {}
    })();
    /* Điểm danh hôm nay */
    (function () {
      var btn = document.getElementById('acctCheckin');
      function done() { btn.disabled = true; btn.textContent = 'Hôm nay con đã nhận 2 điểm rồi'; }
      var tk2020 = tok2020(); /*kiemKhach2020*/
      api('/wallet/checkin').then(function (d) {
        if (!sameTok2020(tk2020)) return; /*kiemKhach2020: so du/trang thai diem danh tai khoan cu khong ghi de tai khoan moi*/
        if (typeof d.balance === 'number' && isFinite(d.balance) && d.balance >= 0) { /*kiemKhach1644*/
          setServerBalance(d.balance);
          document.getElementById('acctPoints').textContent = d.balance + ' điểm';
        }
        var key = vnToday1345(); /*kiemKhach1345*/
        if (Array.isArray(d.days) && d.days.indexOf(key) >= 0) done(); /*kiemKhach1644: days sai kieu khong vo loader*/
      }).catch(function () {});
      btn.onclick = function () {
        var tk2020 = tok2020(); /*kiemKhach2020*/
        btn.disabled = true; btn.textContent = 'Thầy đang tặng điểm cho con…';
        api('/wallet/checkin', { method: 'POST', body: {} }).then(function (d) {
          if (!sameTok2020(tk2020)) return; /*kiemKhach2020: diem danh ve muon lech phien khong ghi de so du/bao nham tai khoan moi*/
          if (!d || typeof d.balance !== 'number' || !isFinite(d.balance) || d.balance < 0) { btn.disabled = false; btn.textContent = 'Nhận 2 điểm hôm nay'; say('Thầy chưa cộng được điểm danh lúc này con ạ. Con thử lại sau ít phút nhé.'); return; } /*kiemKhach1644: phan hoi sai kieu khong render undefined*/
          setServerBalance(d.balance);
          document.getElementById('acctPoints').textContent = d.balance + ' điểm';
          done();
          say(d.credited ? 'Thầy tặng con 2 điểm hôm nay nhé. Con đang có ' + d.balance + ' điểm.'
                         : 'Hôm nay con đã điểm danh rồi, thầy không cộng trùng đâu nhé.');
        }).catch(function (err) {
          if (!sameTok2020(tk2020)) return; /*kiemKhach2020*/
          btn.disabled = false; btn.textContent = 'Nhận 2 điểm hôm nay';
          say(errMsg(err && err.code));
        });
      };
    })();

    /*napTuChon0721: goi nap ngay duoi so diem + muc tu chon (thay lenh 07:21 22/12/2026)*/
    (function () {
      var msg = document.getElementById('acctPayMsg'); if (!msg) return;
      var L = napLang0721();
      var custom = document.getElementById('acctPayCustom');
      var preview = document.getElementById('acctPayPreview');
      function fmt(n) { return n.toLocaleString(pageLocale1203()); } /*kiemKhach1222-1203*/
      function parseNap1543(raw) { /*soTienNap1543: chi nhan 1000 hoac dang ngan dung tieng trang, dinh dang la tra null*/
        var t = String(raw == null ? '' : raw).trim();
        if (/^[1-9][0-9]*$/.test(t)) return Number(t);
        var sep1543 = location.pathname.indexOf('/en/') === 0 || location.pathname.indexOf('/cn/') === 0 ? ',' : '.';
        var re1543 = sep1543 === '.' ? /^[1-9][0-9]{0,2}(\.[0-9]{3})+$/ : /^[1-9][0-9]{0,2}(,[0-9]{3})+$/;
        if (re1543.test(t)) return Number(t.split(sep1543).join(''));
        return null;
      }
      function amountOf(btn) {
        if (btn.dataset.payPack) return Number(btn.dataset.payPack);
        return parseNap1543(custom.value);
      }
      if (custom) custom.addEventListener('input', function (ev) { /*tienNgan0828 soTienNap1543: dinh dang la bao loi, khong tu doi so tien*/
        if (custom.dataset.armed1543) { delete custom.dataset.armed1543; msg.textContent = ''; } /*napTuVi0748: sua so tien xoa dong xac nhan cu ngay*/
        var raw1543 = String(custom.value || '');
        var sepOk1543 = location.pathname.indexOf('/en/') === 0 || location.pathname.indexOf('/cn/') === 0 ? /[^0-9,]/ : /[^0-9.]/;
        if (sepOk1543.test(raw1543) || (ev && ev.inputType === 'insertFromPaste' && raw1543.trim() !== '' && parseNap1543(raw1543) === null)) {
          custom.setAttribute('aria-invalid', 'true'); preview.textContent = L.fmtBad; return;
        }
        custom.removeAttribute('aria-invalid');
        var sep = location.pathname.indexOf('/en/') === 0 || location.pathname.indexOf('/cn/') === 0 ? ',' : '.';
        var caret = custom.selectionStart == null ? String(custom.value || '').length : custom.selectionStart;
        var digitsBefore = String(custom.value || '').slice(0, caret).replace(/[^0-9]/g, '').length;
        var digits = String(custom.value || '').replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '');
        var grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
        if (custom.value !== grouped) {
          custom.value = grouped;
          var pos = 0, seen = 0;
          while (pos < grouped.length && seen < digitsBefore) { if (/[0-9]/.test(grouped[pos])) seen++; pos++; }
          try { custom.setSelectionRange(pos, pos); } catch (e) {}
        }
        var n = Number(digits);
        preview.textContent = (n >= 1000 && n % 1000 === 0) ? L.get.replace('{n}', String(n / 1000).replace(/\B(?=(\d{3})+(?!\d))/g, sep)) : L.hint;
      });
      document.querySelectorAll('[data-acct-pay]').forEach(function (btn) {
        btn.onclick = async function () {
          var amount = amountOf(btn);
          if (!btn.dataset.payPack && amount === null) {
            msg.textContent = L.fmtBad; msg.style.color = '#8c2415';
            if (custom) { custom.setAttribute('aria-invalid', 'true'); custom.focus(); }
            return;
          }
          if (!Number.isInteger(amount) || amount < 1000 || amount % 1000 !== 0) {
            msg.textContent = L.bad; msg.style.color = '#8c2415';
            if (custom) { custom.setAttribute('aria-invalid', 'true'); custom.focus(); }
            return;
          }
          if (!btn.dataset.payPack && custom && custom.dataset.armed1543 !== String(amount)) { /*soTienNap1543: hien lai tien + diem truoc thanh toan*/
            custom.dataset.armed1543 = String(amount);
            msg.style.color = ''; msg.textContent = L.confirm.replace('{a}', fmt(amount)).replace('{n}', fmt(amount / 1000));
            msg.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
          }
          var t = tok2020(); if (!t) return;
          var email = (session() || {}).email || '';
          var btns = document.querySelectorAll('[data-acct-pay]');
          btns.forEach(function (b) { b.disabled = true; }); if (custom) custom.disabled = true; /*riengTuUrl0759: khoa o tien khi tao QR*/
          msg.style.color = ''; msg.textContent = L.making;
          try {
            var pend = null; try { pend = JSON.parse(localStorage.getItem('dhtl_pay_pending') || 'null'); } catch (e) {}
            var token = (pend && String(pend.amount) === String(amount) && pend.token && (pend.email || '') === email)
              ? pend.token : (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random());
            try { localStorage.setItem('dhtl_pay_pending', JSON.stringify({ amount: String(amount), token: token, email: email })); } catch (e) {}
            var o = await api('/order', { method: 'POST', body: { amount: String(amount), token: token } });
            if (tok2020() !== t) throw new Error('doi tai khoan');
            if (!o || !o.ok || typeof o.code !== 'string' || !o.code) throw new Error('order');
            try { localStorage.setItem('dhtl_pay_order', JSON.stringify({ code: o.code, token: token, email: email, amount: amount, ts: Date.now() })); } catch (e) {}
            var p = await api('/payos/create', { method: 'POST', body: { code: o.code } });
            if (tok2020() !== t) throw new Error('doi tai khoan');
            if (!p || !p.ok || typeof p.checkoutUrl !== 'string' || !/^https:\/\//i.test(p.checkoutUrl)) throw new Error('qr');
            try { localStorage.removeItem('dhtl_pay_pending'); } catch (e) {}
            location.href = p.checkoutUrl;
          } catch (e) {
            btns.forEach(function (b) { b.disabled = false; }); if (custom) custom.disabled = false; /*riengTuUrl0759: loi/huy mo khoa*/
            msg.style.color = '#8c2415'; msg.textContent = L.fail;
          }
        };
      });
    })();
    /* Mã mời của con (mã thầy cấp, không tự chế) */
    (function () {
      var codeEl = document.getElementById('inviteCode');
      var statsEl = document.getElementById('inviteStats');
      var copyBtn = document.getElementById('inviteCopy');
      var code = null;
      copyBtn.disabled = true;
      var tk2020 = tok2020(); /*kiemKhach2020*/
      api('/referral/me').then(function (d) {
        if (!sameTok2020(tk2020)) return; /*kiemKhach2020: ma moi/so du tai khoan cu khong hien/ghi de duoi tai khoan moi*/
        if (!d || typeof d.code !== 'string' || !d.code) throw new Error('bad_referral'); /*kiemKhach1644: ma moi sai kieu khong hien undefined*/
        code = d.code;
        codeEl.textContent = code;
        copyBtn.disabled = false;
        if (typeof d.balance === 'number' && isFinite(d.balance) && d.balance >= 0) { /*kiemKhach1644*/
          setServerBalance(d.balance);
          document.getElementById('acctPoints').textContent = d.balance + ' điểm';
        }
        var so1644 = function (x) { return (typeof x === 'number' && isFinite(x) && x >= 0) ? x : 0; }; /*kiemKhach1644: thong ke sai kieu khong hien undefined/NaN*/
        statsEl.textContent = 'Tháng này con đã nhận ' + so1644(d.monthEarned) + '/' + so1644(d.monthCap) +
          ' điểm từ chia sẻ và mời bạn bè. Con đã mời ' + so1644(d.invitedCredited) + ' người bạn mới.';
      }).catch(function () {
        if (!sameTok2020(tk2020)) return; /*kiemKhach2020*/
        codeEl.textContent = 'Thầy chưa lấy được mã mời lúc này';
        statsEl.textContent = 'Con tải lại trang sau ít phút giúp thầy nhé.';
      });
      copyBtn.onclick = function () {
        if (!code) return;
        var _w0745 = location.pathname.indexOf('/en/') === 0 ? 'en/' : location.pathname.indexOf('/cn/') === 0 ? 'cn/' : ''; /*kiemKhach1222-0745*/
        var link = 'https://lll.vn/' + _w0745 + '?moi=' + encodeURIComponent(code);
        function ok() { copyBtn.textContent = 'Thầy đã chép link giúp con rồi'; }
        if (navigator.clipboard) navigator.clipboard.writeText(link).then(ok).catch(function () { say(link); });
        else say(link);
      };
    })();
    /* Lịch sử điểm: mở mục là tải */
    (function () {
      var det = document.getElementById('histDetails'), loaded = false;
      det.addEventListener('toggle', function () {
        if (det.open && !loaded) { loaded = true; loadHistory(); }
      });
    })();
    document.getElementById('acctWipeMemory').onclick = function () {
      if (!window.confirm(pageLang1203() === 'en' ? 'Delete everything remembered about you? This cannot be undone.' : (pageLang1203() === 'cn' ? '删除老师记住的关于你的一切？此操作无法恢复。' : 'Xoá toàn bộ điều thầy nhớ về con? Việc này không khôi phục được.'))) return; /*kiemKhach1222-1213*/
      var wbtn1527 = this; wbtn1527.disabled = true; /*kiemKhach1527*/
      var tk2020 = tok2020(); /*kiemKhach2020*/
      say('Thầy đang xoá điều thầy nhớ về con…');
      api('/agent/history', { method: 'DELETE' }).then(function () {
        if (!sameTok2020(tk2020)) { wbtn1527.disabled = false; return; } /*kiemKhach2020: xoa ky uc ve muon khong xoa ngay sinh/lich su tren may cua tai khoan moi*/
        try {
          localStorage.removeItem('dhtl_guest_history');
          localStorage.removeItem('dhtl_birth');
          localStorage.removeItem('dhtl_mach1826'); /*machViecDangXuat2105*/
        } catch (e) {}
        wbtn1527.disabled = false; say('Thầy đã quên hết chuyện cũ như con dặn rồi nhé.');
      }).catch(function (err) { wbtn1527.disabled = false; if (sameTok2020(tk2020)) say(errMsg(err && err.code)); }); /*kiemKhach1527 kiemKhach2020*/
    };
    document.getElementById('acctLogout').onclick = function () { this.disabled = true; /*kiemKhach1527*/
      var tk2020 = tok2020(); /*kiemKhach2020*/
      api('/auth/logout', { method: 'POST', body: {} }).catch(function () {}).then(function () {
        if (!sameTok2020(tk2020)) { renderAccount(); return; } /*kiemKhach2020: dang xuat tai khoan cu ve muon khong dang xuat tai khoan moi*/
        clearSession();
        try { localStorage.removeItem('dhtl_birth'); localStorage.removeItem('dhtl_guest_history'); } catch (e) {}
        if (typeof window.renderPoints === 'function') window.renderPoints();
        renderAccount();
        say('Con đã đăng xuất rồi nhé. Điểm của con vẫn còn nguyên, con đăng nhập lại là dùng tiếp được.');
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
      var calType2136 = 'solar'; /*amDuong2136*/
      function lunarToSolar2136(d, m, y, leap) {
        if (typeof solarToLunar !== 'function') return null;
        for (var k = 0; k < 500; k++) {
          var dt = new Date(y - 1, 11, 1 + k);
          var l = solarToLunar(dt.getDate(), dt.getMonth() + 1, dt.getFullYear());
          if (l.day === d && l.month === m && l.year === y && !!l.leap === !!leap)
            return { d: dt.getDate(), m: dt.getMonth() + 1, y: dt.getFullYear() };
        }
        return null;
      }
      function pad2136(n) { return ('0' + n).slice(-2); }
      function bothText2136(d, m, y) {
        var entered = pad2136(d) + '/' + pad2136(m) + '/' + y;
        if (calType2136 === 'lunar') {
          var s = lunarToSolar2136(d, m, y, document.getElementById('profLeap').checked);
          return s ? 'âm lịch ' + entered + (document.getElementById('profLeap').checked ? ' nhuận' : '') + ', tức dương lịch ' + pad2136(s.d) + '/' + pad2136(s.m) + '/' + s.y : 'âm lịch ' + entered;
        }
        if (typeof solarToLunar === 'function') {
          var l = solarToLunar(d, m, y);
          return 'dương lịch ' + entered + ', tức âm lịch ' + pad2136(l.day) + '/' + pad2136(l.month) + '/' + l.year + (l.leap ? ' nhuận' : '');
        }
        return 'dương lịch ' + entered;
      }
      function setCal2136(type) {
        calType2136 = type;
        var lu = document.getElementById('profCalLunar'), so = document.getElementById('profCalSolar');
        lu.setAttribute('aria-pressed', String(type === 'lunar')); so.setAttribute('aria-pressed', String(type === 'solar'));
        lu.style.background = type === 'lunar' ? '#173831' : '#fff'; lu.style.color = type === 'lunar' ? '#fff' : '#173831';
        so.style.background = type === 'solar' ? '#173831' : '#fff'; so.style.color = type === 'solar' ? '#fff' : '#173831';
        document.getElementById('profBirthCalRow').style.display = type === 'solar' ? 'block' : 'none';
        document.getElementById('profLeapRow').style.display = type === 'lunar' ? 'flex' : 'none';
        if (type === 'solar') document.getElementById('profLeap').checked = false;
        document.getElementById('profBirthHint').textContent = type === 'lunar'
          ? 'Con ghi ngày âm lịch vào ô trên, gõ liền 8 số cũng được. Thầy quy đổi sang dương lịch và ghi rõ cả hai ngày cho con kiểm, chưa lưu khi con chưa bấm Lưu hồ sơ.'
          : 'Con gõ liền 8 số cũng được, thầy tự thêm dấu / giúp con. Ngày đang ghi là dương lịch.';
        checkDate(true);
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
        var sol = null, bad = false;
        if (y < 1900) bad = true;
        else if (calType2136 === 'lunar') {
          if (!(d >= 1 && d <= 30 && m >= 1 && m <= 12)) bad = true;
          else { sol = lunarToSolar2136(d, m, y, document.getElementById('profLeap').checked); if (!sol) bad = true; }
        } else {
          var dt = new Date(y, m - 1, d);
          if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) bad = true;
          else sol = { d: d, m: m, y: y };
        }
        var solIso = sol ? sol.y + '-' + pad2136(sol.m) + '-' + pad2136(sol.d) : '';
        if (!bad && solIso > vnToday1345()) bad = 'future';
        if (bad) {
          msgEl.style.color = '#8c2f22';
          msgEl.textContent = y < 1900 ? 'Năm sinh con ghi trước năm 1900, thầy chưa lập được lá số từ năm đó con ạ. Con kiểm lại năm sinh giúp thầy nhé.'
            : bad === 'future' ? 'Ngày sinh con ghi đang ở tương lai, chưa tới ngày đó con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.'
            : calType2136 === 'lunar' ? 'Ngày âm lịch này chưa có thật con ạ, có thể tháng đó chỉ có 29 ngày hoặc năm đó không có tháng nhuận như con đánh dấu. Con kiểm lại ngày, tháng, năm âm lịch giúp thầy nhé.'
            : 'Ngày sinh này chưa đúng con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.';
          inp.setAttribute('aria-invalid', 'true'); return null;
        }
        inp.value = fmtDate(raw);
        inp.removeAttribute('aria-invalid');
        if (calType2136 === 'solar') cal.value = solIso;
        cal.max = vnToday1345();
        if (showOk) { msgEl.style.color = '#2e5b23'; msgEl.textContent = 'Ngày sinh của con: ' + bothText2136(d, m, y) + '. Con bấm lưu hồ sơ nhé.'; }
        return solIso;
      }
      inp.addEventListener('input', function () {
        var atEnd = inp.selectionStart === inp.value.length;
        inp.value = fmtDate(inp.value);
        if (atEnd) inp.setSelectionRange(inp.value.length, inp.value.length);
        if (inp.value.replace(/\D/g, '').length === 8) checkDate(true);
        else { msgEl.textContent = ''; inp.removeAttribute('aria-invalid'); }
      });
      inp.addEventListener('blur', function () { checkDate(true); });
      document.getElementById('profCalLunar').onclick = function () { setCal2136('lunar'); };
      document.getElementById('profCalSolar').onclick = function () { setCal2136('solar'); };
      document.getElementById('profLeap').addEventListener('change', function () { checkDate(true); });
      cal.max = vnToday1345();
      cal.addEventListener('change', function () {
        if (!cal.value) return; /* huy chon: giu nguyen du lieu da ghi */
        var p = cal.value.split('-');
        if (calType2136 !== 'solar') setCal2136('solar');
        inp.value = p[2] + '/' + p[1] + '/' + p[0];
        checkDate(true);
      });
      window.__profCal2136 = { type: function () { return calType2136; }, set: setCal2136,
        entered: function () { var r = inp.value.replace(/\D/g, ''); return r.length === 8 ? { day: +r.slice(0, 2), month: +r.slice(2, 4), year: +r.slice(4) } : null; },
        leap: function () { return document.getElementById('profLeap').checked; } };
      /* Nạp sẵn giờ/nơi/giới tính đã lưu để con không phải ghi lại */
      (function () {
        function fill(b) {
          if (!b) return;
          if (b.calendar === 'lunar' && b.day && b.month && b.year && window.__profCal2136) { /*amDuong2136: ho so am lich hien dung loai lich, khong doi ngay da luu*/
            inp.value = pad2136(b.day) + '/' + pad2136(b.month) + '/' + b.year;
            document.getElementById('profLeap').checked = !!b.leap;
            window.__profCal2136.set('lunar');
          }
          if (b.hour != null) { document.getElementById('profHour').value = b.hour; document.getElementById('profMinute').value = b.minute || 0; }
          else if (b.day) document.getElementById('profHourUnknown').checked = true;
          if (b.birthplace) document.getElementById('profPlace').value = b.birthplace;
          if (b.gender) { var r = document.querySelector('input[name=profGender][value="' + b.gender + '"]'); if (r) r.checked = true; }
        }
        try { fill(JSON.parse(localStorage.getItem('dhtl_birth') || 'null')); } catch (e) {}
        var tk = ''; try { tk = localStorage.getItem(SESSION_KEY) || ''; } catch (e) {}
        var _cb1338 = new AbortController(); setTimeout(function () { _cb1338.abort(); }, 10000); /*kiemKhach1338*/
        if (tk) fetch(API + '/agent/birth', { signal: _cb1338.signal, headers: { Authorization: 'Bearer ' + tk } })
          .then(function (r) { return r.json(); }).then(function (d) { if (d && d.birth && tok2020() === tk) fill(d.birth); }).catch(function () {}); /*kiemKhach2020: gio/noi/gioi tinh tai khoan cu khong dien vao ho so tai khoan moi*/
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
        function fail(t, el) { msgEl.style.color = '#8c2f22'; msgEl.textContent = t; say(t); if (el) markBadAcct(el); } /*kiemKhach1015*/
        if (birthdate && !genderEl) { fail('Con cho thầy biết con là nam hay nữ nhé, vì lá số nam và nữ đi khác nhau.', Array.prototype.slice.call(document.querySelectorAll('input[name=profGender]'))); return; }
        if (birthdate && !unknown && hourRaw === '') { fail('Con ghi giờ sinh giúp thầy nhé. Chưa biết giờ thì con đánh dấu “Con chưa biết giờ sinh”, thầy sẽ hướng dẫn con tìm, thầy không đoán giờ đâu.', document.getElementById('profHour')); return; }
        var hour = unknown ? null : +hourRaw, minute = unknown ? null : +(minRaw || 0);
        if (birthdate && !unknown && (!(hour >= 0 && hour <= 23) || !(minute >= 0 && minute <= 59))) { var _bad = []; if (!(hour >= 0 && hour <= 23)) _bad.push(document.getElementById('profHour')); if (!(minute >= 0 && minute <= 59)) _bad.push(document.getElementById('profMinute')); fail('Giờ sinh từ 0 đến 23, phút từ 0 đến 59, con kiểm lại giúp thầy nhé.', _bad); return; } /*kiemKhach1015*/
        var tk2020 = tok2020(); /*kiemKhach2020*/
        btn.disabled = true; btn.textContent = 'Thầy đang lưu cho con…';
        say('Thầy đang lưu hồ sơ cho con…');
        api('/profile', { method: 'POST', body: { name: name, birthdate: birthdate } })
          .then(function (d) {
            if (!birthdate) return d;
            var p = birthdate.split('-');
            var ent2136 = window.__profCal2136 ? window.__profCal2136.entered() : null; /*amDuong2136*/
            var birth = { day: ent2136 ? ent2136.day : +p[2], month: ent2136 ? ent2136.month : +p[1], year: ent2136 ? ent2136.year : +p[0], hour: hour, minute: minute,
              gender: genderEl ? genderEl.value : '', birthplace: place, calendar: window.__profCal2136 ? window.__profCal2136.type() : 'solar', leap: window.__profCal2136 && window.__profCal2136.leap() ? 1 : 0,
              hour_confidence: unknown ? 'khong_nho' : 'exact', candidates: [], events: '' };
            if (sameTok2020(tk2020)) { try { localStorage.setItem('dhtl_birth', JSON.stringify(birth)); } catch (e) {} } /*kiemKhach2020: ngay sinh nguoi truoc khong ghi de tren may cua tai khoan moi*/
            var tk2 = tk2020 || ''; /*kiemKhach2020: gui ngay sinh bang token luc bam, khong ghi ngay sinh nguoi truoc vao tai khoan moi tren may chu*/
            var _cp1338 = new AbortController(); setTimeout(function () { _cp1338.abort(); }, 15000); /*kiemKhach1338*/
            return fetch(API + '/agent/birth', { method: 'POST', signal: _cp1338.signal,
              headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk2 },
              body: JSON.stringify(birth) }).then(function () { return d; });
          })
          .then(function (d) {
            if (!sameTok2020(tk2020)) { btn.disabled = false; btn.textContent = 'Lưu hồ sơ'; return; } /*kiemKhach2020: khong tron token tai khoan moi voi email/diem tai khoan cu*/
            var s3 = session();
            if (s3) saveSession(s3.token, d.user.email, d.user.points, d.user);
            btn.disabled = false; btn.textContent = 'Lưu hồ sơ';
            msgEl.style.color = '#2e5b23';
            var ent2 = window.__profCal2136 ? window.__profCal2136.entered() : null; /*amDuong2136*/
            msgEl.textContent = 'Thầy đã lưu hồ sơ của con rồi nhé' + (name ? ', ' + name : '') + (birthdate ? '. Ngày sinh: ' + (ent2 ? bothText2136(ent2.day, ent2.month, ent2.year) : inp.value) + (unknown ? '. Con chưa biết giờ sinh nên thầy chưa lập lá số được; con tìm giờ theo hướng dẫn ở trên rồi ghi vào đây giúp thầy nhé.' : ', giờ ' + hour + ' giờ ' + ('0' + minute).slice(-2) + '. Thầy lập lá số cho con được rồi.') : '.');
            say(msgEl.textContent);
            msgEl.scrollIntoView({ block: 'center' });
          })
          .catch(function (err) {
            if (!sameTok2020(tk2020)) { btn.disabled = false; btn.textContent = 'Lưu hồ sơ'; return; } /*kiemKhach2020*/
            btn.disabled = false; btn.textContent = 'Lưu hồ sơ';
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
          return '<div class="tk-card' + (u ? ' wide' : '') + '">' +
            '<b>' + esc(c[1]) + '</b><div class="note">' + esc(c[2]) + '</div>' +
            (u ? '<p class="tk-open">' + esc(u.content) + '</p><p class="note">Thẻ đã mở, con đọc lại không trừ thêm điểm.</p>'
               : '<button type="button" class="btn" data-card="' + c[0] + '">Mở thẻ · 10 điểm</button>') +
            '</div>';
        }).join('');
        box.querySelectorAll('[data-card]').forEach(function (btn) {
          btn.onclick = function () {
            var tk2020 = tok2020(); /*kiemKhach2020*/
            btn.disabled = true; btn.textContent = 'Thầy đang mở thẻ cho con…';
            msg.textContent = '';
            api('/cards/unlock', { method: 'POST', body: { card: btn.getAttribute('data-card') } })
              .then(function (d) {
                if (!sameTok2020(tk2020)) return; /*kiemKhach2020: noi dung the/so du tai khoan cu khong hien/ghi de duoi tai khoan moi*/
                /* sdtMo2020: khong co bai thi khong bao da mo; thu lai
                   cung the khong tru trung (may chu giu theo the). */
                if (!d || !d.content || String(d.content).length <= 20) throw { code: 'card_empty' };
                unlocked[d.card] = d;
                setServerBalance(d.balance);
                var ptsEl = document.getElementById('acctPoints');
                if (ptsEl) ptsEl.textContent = d.balance + ' điểm';
                msg.style.color = '#2e5b23';
                msg.textContent = d.charged ? 'Thầy đã mở thẻ cho con, trừ 10 điểm. Điểm còn lại: ' + d.balance + ' điểm.' : 'Thẻ này con đã mở rồi, thầy không trừ thêm điểm.';
                render();
                var openEl = box.querySelector('.tk-open');
                (openEl || msg).scrollIntoView({ block: 'center' });
              })
              .catch(function (err) {
                if (!sameTok2020(tk2020)) return; /*kiemKhach2020*/
                btn.disabled = false; btn.textContent = 'Mở thẻ · 10 điểm';
                msg.style.color = '#8c2f22';
                msg.textContent = ((err && err.data && err.data.message) || errMsg(err && err.code)) +
                  (err && err.data && err.data.charged === 0 ? ' Chưa trừ điểm của con đâu.'
                   : ' Thầy chưa xác nhận được lượt này đã trừ điểm hay chưa; con bấm Mở thẻ lại giúp thầy nhé, thẻ đã mở rồi thì không trừ thêm.');
                if (err && err.code === 'needs_birth') {
                  var pd2 = document.getElementById('profDetails');
                  if (pd2) { pd2.open = true; pd2.scrollIntoView({ block: 'start' }); }
                } else msg.scrollIntoView({ block: 'center' });
              });
          };
        });
      }
      render();
      var tk2020 = tok2020(); /*kiemKhach2020*/
      api('/cards').then(function (d) {
        if (!sameTok2020(tk2020)) return; /*kiemKhach2020: the da mo cua tai khoan cu khong hien duoi tai khoan moi*/
        (d.unlocked || []).forEach(function (u) { if (!unlocked[u.card]) unlocked[u.card] = u; });
        render();
      }).catch(function () {});
    })();
    document.getElementById('acctChangePass').onclick = function () {
      var oldP = document.getElementById('oldPass').value;
      var newP = document.getElementById('newPass').value;
      if (!oldP) { say('Con ghi mật khẩu hiện tại giúp thầy nhé, thầy cần mật khẩu cũ mới đổi được con ạ.'); markBadAcct(document.getElementById('oldPass')); return; } /*kiemKhach1015*/
      if (!newP || newP.length < 8) { say(errMsg('password_min_8')); markBadAcct(document.getElementById('newPass')); return; } /*kiemKhach1015*/
      var cbtn1527 = this; cbtn1527.disabled = true; /*kiemKhach1527*/
      var tk2020 = tok2020(); /*kiemKhach2020*/
      say('Thầy đang đổi mật khẩu cho con…');
      api('/auth/change-password', { method: 'POST', body: { password: oldP, newPassword: newP } })
        .then(function () { cbtn1527.disabled = false; if (!sameTok2020(tk2020)) return; document.getElementById('oldPass').value = ''; document.getElementById('newPass').value = ''; say('Thầy đã đổi mật khẩu cho con rồi nhé. Lần sau con dùng mật khẩu mới để đăng nhập nhé.'); }) /*kiemKhach2020: doi mat khau ve muon khong xoa o mat khau/bao nham tai khoan moi*/
        .catch(function (err) { cbtn1527.disabled = false; if (sameTok2020(tk2020)) say(errMsg(err && err.code)); }); /*kiemKhach1527 kiemKhach2020*/
    };
    document.getElementById('acctLogoutAll').onclick = function () { this.disabled = true; /*kiemKhach1527*/
      var tk2020 = tok2020(); /*kiemKhach2020*/
      api('/auth/logout-all', { method: 'POST', body: {} }).catch(function () {}).then(function () {
        if (!sameTok2020(tk2020)) { renderAccount(); return; } /*kiemKhach2020: dang xuat moi may cua tai khoan cu ve muon khong dang xuat tai khoan moi*/
        clearSession();
        try { localStorage.removeItem('dhtl_birth'); localStorage.removeItem('dhtl_guest_history'); } catch (e) {}
        if (typeof window.renderPoints === 'function') window.renderPoints();
        renderAccount();
        say('Con đã đăng xuất khỏi mọi máy rồi nhé. Điểm của con vẫn còn nguyên trong tài khoản.');
      });
    };
    document.getElementById('acctDelete').onclick = function () {
      var confirmText = document.getElementById('delConfirm').value.trim().toUpperCase();
      if (confirmText !== 'XOA') { say(errMsg('confirm')); markBadAcct(document.getElementById('delConfirm')); return; } /*kiemKhach1015*/
      var dbtn1527 = this; dbtn1527.disabled = true; /*kiemKhach1527*/
      var tk2020 = tok2020(); /*kiemKhach2020*/
      say('Thầy đang xoá tài khoản cho con…');
      api('/auth/delete-account', { method: 'POST',
        body: { confirm: 'XOA', password: document.getElementById('delPass').value } })
        .then(function () {
          if (!sameTok2020(tk2020)) { renderAccount(); return; } /*kiemKhach2020: xoa tai khoan cu ve muon khong dang xuat/xoa du lieu tren may cua tai khoan moi*/
          clearSession();
          try { localStorage.removeItem('dhtl_birth'); localStorage.removeItem('dhtl_guest_history'); } catch (e) {}
          if (typeof window.renderPoints === 'function') window.renderPoints();
          renderAccount();
          say('Thầy đã xoá tài khoản của con rồi nhé. Cảm ơn con đã đồng hành cùng thầy.');
        })
        .catch(function (err) { dbtn1527.disabled = false; if (sameTok2020(tk2020)) say(errMsg(err && err.code)); }); /*kiemKhach1527 kiemKhach2020*/
    };
    /*kiemKhach1527: Enter o doi mat khau/xoa tai khoan cung gui duoc*/
    (function () { function en(id, nextId, btnId) { var el = document.getElementById(id); if (!el) return; el.setAttribute('enterkeyhint', btnId ? 'go' : 'next'); el.addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; e.preventDefault(); if (btnId) { var b = document.getElementById(btnId); if (b && !b.disabled) b.click(); } else { var n = document.getElementById(nextId); if (n) n.focus(); } }); } en('oldPass', 'newPass'); en('newPass', null, 'acctChangePass'); en('delPass', 'delConfirm'); en('delConfirm', null, 'acctDelete'); })();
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
    loadHistory: loadHistory,
    renderAccount: renderAccount,
    updateAuthBtn: updateAuthBtn,
    track: track,
    api: api,
    errMsg: errMsg,
    emailOk: emailOk
  };

  window.addEventListener('storage', function (e) {
    if (e.key === SESSION_KEY) { pendingRecoveryCode = null; renderAccount(); if (isLoggedIn()) syncWallet(); } /*kiemKhach1836: doi/dang xuat o tab khac bo ma khoi phuc tai khoan cu + lay so du dung tai khoan hien tai*/
    else if (e.key === ACCOUNT_KEY) renderAccount();
  });
  function init() {
    renderAccount();
    if (isLoggedIn()) syncWallet();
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

/*amDuong2136*/
