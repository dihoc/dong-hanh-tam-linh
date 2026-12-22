/* admin0639 — do luong rieng tu lll.vn, chi dem su kien tu ngay nap.
   Khong gui: noi dung cau hoi, ho so sinh, anh, email, token, query string.
   Ton trong Do Not Track va Global Privacy Control: bat mot trong hai la khong do gi ca.
   Hop dong gui (khop worker hien hanh): POST https://api.lll.vn/event
   {name, anonId, props:{page, tool, lang, source, session, paid?, status?, ref?, code?, step?}}
   paid chi gui khi biet chac (thieu paid = chua ro, khong ep thanh mien phi). */
(function () {
  "use strict";
  if (window.__admin0639) return;
  window.__admin0639 = true;

  /* --- Ton trong DNT / GPC --- */
  try {
    var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
    if (dnt === "1" || dnt === "yes" || navigator.globalPrivacyControl === true) return;
  } catch (e) { /* khong doc duoc thi van do o muc dem, khong noi dung */ }

  var TRACK_URL = "https://api.lll.vn/event"; /* admin0639 */

  function randId() {
    try {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
      if (window.crypto && crypto.getRandomValues) {
        var a = new Uint8Array(16); crypto.getRandomValues(a);
        return Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
      }
    } catch (e) {}
    return "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  }
  function storeGet(store, key) { try { return store.getItem(key); } catch (e) { return null; } }
  function storeSet(store, key, val) { try { store.setItem(key, val); } catch (e) {} }

  var anonId = storeGet(localStorage, "dh_anon0639");
  if (!anonId) { anonId = randId(); storeSet(localStorage, "dh_anon0639", anonId); }
  var sessionId = storeGet(sessionStorage, "dh_sess0639");
  if (!sessionId) { sessionId = randId(); storeSet(sessionStorage, "dh_sess0639", sessionId); }

  function clean(s, max) {
    if (typeof s !== "string") return null;
    s = s.replace(/[^A-Za-z0-9._-]/g, "").slice(0, max || 40);
    return s || null;
  }
  function pagePath() {
    try {
      var p = location.pathname || "/";
      /* Bo doan dai giong token/id, chi giu duong dan trang */
      p = p.split("/").map(function (seg) {
        return /^[A-Za-z0-9_-]{33,}$/.test(seg) ? ":id" : seg;
      }).join("/");
      return p.slice(0, 140);
    } catch (e) { return "/"; }
  }
  function langOf() {
    try {
      var p = location.pathname || "";
      if (/^\/en(\/|$)/.test(p)) return "en";
      if (/^\/cn(\/|$)/.test(p)) return "zh";
      var l = (document.documentElement && document.documentElement.lang) || "";
      l = clean(l.toLowerCase(), 5);
      return l || "vi";
    } catch (e) { return "vi"; }
  }
  function sourceOf() {
    var saved = storeGet(sessionStorage, "dh_src0639");
    if (saved) return saved;
    var src = "direct";
    try {
      var q = new URLSearchParams(location.search || "");
      var utm = clean((q.get("utm_source") || "").toLowerCase(), 40);
      if (utm) src = utm;
      else if (document.referrer) {
        var host = new URL(document.referrer).hostname.replace(/^www\./, "");
        if (host && host !== location.hostname) src = clean(host.toLowerCase(), 60) || "direct";
      }
    } catch (e) {}
    storeSet(sessionStorage, "dh_src0639", src);
    return src;
  }

  /* Phan loai phep theo duong dan — admin0639 */
  var TOOL_RULES = [
    ["xin-xam", /xin-xam|xam-que|que-xam|oracle-stick/],
    ["mai-hoa", /mai-hoa/],
    ["kinh-dich", /kinh-dich|gieo-que|xem-que|iching|i-ching/],
    ["tu-vi", /tu-vi|tuvi|bazi|bat-tu|ziwei/],
    ["tarot", /tarot/],
    ["chi-tay", /chi-tay|palm/],
    ["nhan-tuong", /nhan-tuong|tuong-mat|face/],
    ["so-dien-thoai", /so-dien-thoai|sim-so|phone-number/],
    ["hoi-thay", /hoi-thay|ask-teacher/],
    ["giac-mo", /giac-mo|giai-mong|dream/],
    ["con-so", /con-so|than-so|numerology/],
    ["lich-am", /lich-am|am-lich|lunar/]
  ];
  function toolOf(path) {
    var p = (path || "").toLowerCase();
    for (var i = 0; i < TOOL_RULES.length; i++) {
      if (TOOL_RULES[i][1].test(p)) return TOOL_RULES[i][0];
    }
    return "khac";
  }

  var page = pagePath();
  var lang = langOf();
  var source = sourceOf();
  var pageTool = toolOf(page);

  function send(type, extra) {
    try {
      var props = {
        page: page,
        lang: lang,
        source: source,
        tool: pageTool,
        session: sessionId
      };
      if (extra) {
        if (extra.tool) props.tool = extra.tool;
        if (extra.lang) props.lang = extra.lang;
        if (typeof extra.paid === "boolean") props.paid = extra.paid;
        if (typeof extra.status === "number") props.status = String(extra.status);
        if (extra.refPrefix) props.ref = extra.refPrefix;
        if (extra.errorCode) props.code = extra.errorCode;
        if (extra.endpoint) props.step = extra.endpoint.replace(/^\//, "").replace(/\//g, "-");
      }
      var payload = {
        name: type,                 /* page_view | tool_view | reading_done | followup_done | reading_error | fallback_used */
        anonId: anonId,
        props: props
      };
      var body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        var ok = navigator.sendBeacon(TRACK_URL, new Blob([body], { type: "application/json" }));
        if (ok) return;
      }
      fetch(TRACK_URL, {
        method: "POST", body: body, keepalive: true, credentials: "omit",
        headers: { "Content-Type": "application/json" }
      }).catch(function () {});
    } catch (e) { /* nuot moi loi do luong, khong anh huong trang */ }
  }

  send("page_view");
  if (pageTool !== "khac") send("tool_view");

  /* --- Chan fetch toi cac endpoint luan/tra diem: chi doc truong dem, bo phan con lai --- */
  var WATCH = ["/agent", "/agent/xam", "/agent/tool-reading", "/agent/palm", "/agent/face", "/cards/unlock", "/wallet/spend"];
  function watchedPath(url) {
    try {
      var u = new URL(url, location.href);
      if (u.hostname !== "api.lll.vn") return null;
      for (var i = 0; i < WATCH.length; i++) {
        if (u.pathname === WATCH[i]) return WATCH[i];
      }
      return null;
    } catch (e) { return null; }
  }
  function refPrefix(ref) {
    if (typeof ref !== "string") return null;
    /* Chi lay tien to truoc dau phan cach, vd "xin-xam:abc123" -> "xin-xam" */
    return clean(ref.split(/[:|#]/)[0].split("-").slice(0, 3).join("-").toLowerCase(), 32);
  }
  function bodyHints(init) {
    var hints = {};
    try {
      if (!init || typeof init.body !== "string") return hints;
      var b = JSON.parse(init.body);
      if (!b || typeof b !== "object") return hints;
      /* CHI cac truong nay duoc doc; cau hoi/ho so/anh/email bi bo ngay tai day */
      if (typeof b.kind === "string") hints.kind = clean(b.kind.toLowerCase(), 40);
      if (typeof b.tool === "string") hints.tool = clean(b.tool.toLowerCase(), 40);
      if (typeof b.lang === "string") hints.lang = clean(b.lang.toLowerCase(), 5);
      if (typeof b.paid === "boolean") hints.paid = b.paid;
      var rp = refPrefix(b.ref);
      if (rp) hints.refPrefix = rp;
    } catch (e) {}
    return hints;
  }
  function toolFromHints(hints, endpoint) {
    if (hints.tool && toolOf("/" + hints.tool) !== "khac") return toolOf("/" + hints.tool);
    if (hints.kind && toolOf("/" + hints.kind) !== "khac") return toolOf("/" + hints.kind);
    if (hints.refPrefix && toolOf("/" + hints.refPrefix) !== "khac") return toolOf("/" + hints.refPrefix);
    if (endpoint === "/agent/palm") return "chi-tay";
    if (endpoint === "/agent/face") return "nhan-tuong";
    if (endpoint === "/agent/xam") return "xin-xam";
    return pageTool;
  }
  function isFollowup(hints) {
    var s = ((hints.kind || "") + " " + (hints.refPrefix || "")).toLowerCase();
    return /follow|hoi-them|ask-more|askmore|tiep/.test(s);
  }

  var origFetch = window.fetch;
  if (typeof origFetch === "function") {
    window.fetch = function (input, init) {
      var url = "";
      try { url = typeof input === "string" ? input : (input && input.url) || ""; } catch (e) {}
      var endpoint = watchedPath(url);
      if (!endpoint) return origFetch.apply(this, arguments);
      /* Neu body nam trong Request object thi khong doc (tranh cham vao noi dung) */
      var hints = bodyHints(init);
      var tool = toolFromHints(hints, endpoint);
      var base = {
        tool: tool,
        lang: hints.lang || lang,
        paid: typeof hints.paid === "boolean" ? hints.paid : undefined,
        refPrefix: hints.refPrefix || undefined,
        endpoint: endpoint
      };
      var promise;
      try {
        promise = origFetch.apply(this, arguments);
      } catch (err) {
        base.status = 0; send("reading_error", base);
        throw err;
      }
      return promise.then(function (res) {
        try {
          var status = res && typeof res.status === "number" ? res.status : 0;
          var finish = function (meta) {
            try {
              var out = {
                tool: base.tool, lang: base.lang, endpoint: endpoint,
                refPrefix: base.refPrefix, status: status
              };
              out.paid = typeof base.paid === "boolean" ? base.paid
                : (meta && typeof meta.charged === "number" ? meta.charged > 0 : undefined);
              var errCode = meta && meta.errorCode ? meta.errorCode : null;
              var isErr = !(res && res.ok) || !!errCode;
              var isFallback = !!(meta && (meta.fallback === true ||
                (typeof meta.source === "string" && /fallback|backup|du-phong|reserve/i.test(meta.source))));
              if (errCode) out.errorCode = errCode;
              if (isErr) send("reading_error", out);
              else send(isFollowup(hints) ? "followup_done" : "reading_done", out);
              if (isFallback && !isErr) send("fallback_used", out);
            } catch (e) {}
          };
          if (res && typeof res.clone === "function") {
            res.clone().json().then(function (j) {
              /* Chi doc ok/charged/fallback/source/ma loi; noi dung luan bi bo */
              var meta = {};
              if (j && typeof j === "object") {
                if (typeof j.charged === "number") meta.charged = j.charged;
                if (typeof j.fallback === "boolean") meta.fallback = j.fallback;
                if (typeof j.source === "string") meta.source = clean(j.source.toLowerCase(), 40);
                if (typeof j.error === "string") meta.errorCode = clean(j.error, 40);
                else if (j.error && typeof j.error.code === "string") meta.errorCode = clean(j.error.code, 40);
                else if (typeof j.code === "string" && j.ok === false) meta.errorCode = clean(j.code, 40);
                if (j.ok === false && !meta.errorCode) meta.errorCode = "not_ok";
              }
              finish(meta);
            }).catch(function () { finish(null); });
          } else {
            finish(null);
          }
        } catch (e) { /* khong chan luong goc */ }
        return res;
      }, function (err) {
        try { base.status = 0; send("reading_error", base); } catch (e) {}
        throw err;
      });
    };
  }
})();
/* admin0639 */
