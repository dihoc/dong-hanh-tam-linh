/* Nut chia se lon o moi ket qua (thay phe 13:51 19/12/2026 khong thay nut
   chia se): Facebook, Zalo, TikTok, sao chep link. TikTok khong co duong
   chia se web truc tiep nen nut TikTok sao chep link roi mo trang dang
   video de con dan kem. */
(function () {
  function shareUrl() {
    try {
      var code = localStorage.getItem("dhtl_invite_code");
      var u = "https://lll.vn/";
      return code ? u + "?moi=" + encodeURIComponent(code) : u;
    } catch (e) { return "https://lll.vn/"; }
  }
  function copyText(t, done) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove(); done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(done, fallback);
    } else fallback();
  }
  var BTN = "display:flex;align-items:center;justify-content:center;min-height:56px;padding:10px 8px;border-radius:10px;font:inherit;font-size:17px;font-weight:800;text-decoration:none;cursor:pointer;border:0;color:#fff;text-align:center";
  window.dhShareBar = function (text) {
    var u = shareUrl();
    var q = encodeURIComponent(text || "Đồng Hành Tâm Linh — mỗi ngày một quẻ xăm miễn phí");
    var ue = encodeURIComponent(u);
    return '<div class="dhShare" style="margin:16px 0 6px">'
      + '<div style="font-size:18px;font-weight:800;text-align:center;margin-bottom:10px;color:#2b2118">Chia sẻ cho bạn bè cùng xem</div>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
      + '<a href="https://www.facebook.com/sharer/sharer.php?u=' + ue + '&quote=' + q + '" target="_blank" rel="noopener" style="' + BTN + ';background:#1877f2">Chia sẻ Facebook</a>'
      + '<a href="https://zalo.me/share?url=' + ue + '" target="_blank" rel="noopener" style="' + BTN + ';background:#0068ff">Chia sẻ Zalo</a>'
      + '<button type="button" data-dh-tiktok style="' + BTN + ';background:#161823">Chia sẻ TikTok</button>'
      + '<button type="button" data-dh-copy style="' + BTN + ';background:#8c2f22">Sao chép link</button>'
      + '</div>'
      + '<div data-dh-share-msg aria-live="polite" style="text-align:center;font-size:15px;margin-top:8px;min-height:20px"></div>'
      + '</div>';
  };
  window.dhShareBind = function (root) {
    root = root || document;
    var bars = root.querySelectorAll ? root.querySelectorAll(".dhShare") : [];
    Array.prototype.forEach.call(bars, function (bar) {
      if (bar.getAttribute("data-bound")) return;
      bar.setAttribute("data-bound", "1");
      var msg = bar.querySelector("[data-dh-share-msg]");
      var copyBtn = bar.querySelector("[data-dh-copy]");
      if (copyBtn) copyBtn.onclick = function () {
        copyText(shareUrl(), function () {
          if (msg) msg.textContent = "Đã sao chép link. Con dán gửi bạn bè nhé.";
        });
      };
      var tt = bar.querySelector("[data-dh-tiktok]");
      if (tt) tt.onclick = function () {
        copyText(shareUrl(), function () {
          if (msg) msg.textContent = "Đã sao chép link. Con dán link vào phần mô tả video TikTok nhé.";
          window.open("https://www.tiktok.com/upload", "_blank", "noopener");
        });
      };
    });
  };
  function auto() {
    var slots = document.querySelectorAll("[data-dh-share]");
    Array.prototype.forEach.call(slots, function (el) {
      if (!el.innerHTML) el.innerHTML = window.dhShareBar(el.getAttribute("data-dh-share") || "");
    });
    window.dhShareBind(document);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto);
  else auto();
})();
