/* shareFB1946: nut Facebook tinh trong HTML + ensureBar du 4 nut, chong cache cu */
/* shareFB1735: tu chua du 4 nut Facebook/Zalo/TikTok/Sao chep ke ca khoi cu/cache cu, observer bat khoi chen muon */
/* share1218: tu bo sung nut Facebook neu khoi cu thieu, chong ban JS cu trong bo nho dem */
/* share1209: bo nen trang, khoi chia se trong suot lien mach nhu trang, tieu de theo nen trang */
/* share1117: tieu de muc ro !important, du 4 nut deu hang */
/* chanTrang2246: khoi chia se du 4 nut Facebook/Zalo/TikTok/Sao chep, hai hang deu cao, khong trong o */
/* banB2005: nut TikTok muc xanh tiep he mau giay, khong den lac tong; khoi chia se nen kem o CSS tung trang.
   Nut chia se lon o moi ket qua (thay phe 13:51 19/12/2026 khong thay nut
   chia se): Facebook, Zalo, TikTok, sao chep link. TikTok khong co duong
   chia se web truc tiep nen nut TikTok sao chep link roi mo trang dang
   video de con dan kem.
   zalo1826: CAM dung zalo.me/share?url= (duong khong ton tai, Zalo day
   sang App Store/Google Play ke ca khi da cai Zalo, thay bao 18:26
   19/12/2026). Dien thoai dung navigator.share (bang chia se cua may,
   chon Zalo trong do); may khong co bang chia se thi sao chep link +
   sao chep link + bao dan (button-share.zalo.me hong DNS, cam dung). */
(function () {
  function shareUrl() {
    try {
      /*kiemKhach2253: ma moi chi khi da dang nhap, khach chua dang nhap khong gan ma tu che vao link chia se*/
      var code = localStorage.getItem("dhtl_session") ? localStorage.getItem("dhtl_invite_code") : null;
      /*kiemKhach1013: chia se dung trang dang xem (bai viet/cong cu), bo query de khong lo cau hoi rieng, chi giu ma moi*/
      var u = location.origin + location.pathname;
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
  var BTN = "display:flex;align-items:center;justify-content:center;min-height:56px;padding:10px 8px;border-radius:10px;font:inherit;font-size:17px;font-weight:800;text-decoration:none;cursor:pointer;border:0;color:#fff!important;text-align:center;opacity:1!important";
  window.dhShareBar = function (text) {
    var u = shareUrl();
    var q = encodeURIComponent(text || "Đồng Hành Tâm Linh — mỗi ngày một quẻ xăm miễn phí");
    var ue = encodeURIComponent(u);
    return '<div class="dhShare" data-dh-text="' + q + '" style="margin:12px 0 4px;background:transparent;border:0;padding:4px 0;color:inherit">' /* tuongPhan2227: khoi chia se tu mang nen kem chu muc, khong phu thuoc nen the chua */
      + '<div style="font-size:18px;font-weight:800;text-align:center;margin-bottom:10px;color:inherit!important;opacity:1!important">Chia sẻ cho bạn bè cùng xem</div>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:10px">'
      + '<a href="https://www.facebook.com/sharer/sharer.php?u=' + ue + '&quote=' + q + '" target="_blank" rel="noopener" style="' + BTN + ';background:#1877f2">Chia sẻ Facebook</a>'
      + '<button type="button" data-dh-zalo style="' + BTN + ';background:#0068ff">Chia sẻ Zalo</button>'
      + '<button type="button" data-dh-tiktok style="' + BTN + ';background:#173831">Chia sẻ TikTok</button>'
      + '<button type="button" data-dh-copy style="' + BTN + ';background:#8c2f22">Sao chép link</button>'
      + '</div>'
      + '<div data-dh-share-msg aria-live="polite" style="text-align:center;font-size:16px;margin-top:8px;min-height:20px;color:inherit;opacity:.92"></div>'
      + '</div>';
  };

  /*shareFB1735*/
  function ensureBar(bar){
    var grid=bar.querySelector('div[style*="grid"]')||bar;
    function mk(tag,attrs,text,bg){var e=document.createElement(tag);for(var k in attrs)e.setAttribute(k,attrs[k]);e.textContent=text;e.style.cssText=BTN+";background:"+bg;return e;}
    if(!bar.querySelector('a[href*="facebook.com/sharer"]'))
      grid.insertBefore(mk("a",{href:"https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(shareUrl()),target:"_blank",rel:"noopener"},"Chia sẻ Facebook","#1877f2"),grid.firstChild);
    /*mattPocock1955: nut Facebook tinh trong HTML phai nhan lai href theo shareUrl() de khong mat ma moi*/
    var fb=bar.querySelector('a[href*="facebook.com/sharer"]');if(fb)fb.href="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(shareUrl());
    if(!bar.querySelector("[data-dh-zalo]"))grid.appendChild(mk("button",{type:"button","data-dh-zalo":""},"Chia sẻ Zalo","#0068ff"));
    if(!bar.querySelector("[data-dh-tiktok]"))grid.appendChild(mk("button",{type:"button","data-dh-tiktok":""},"Chia sẻ TikTok","#173831"));
    if(!bar.querySelector("[data-dh-copy]"))grid.appendChild(mk("button",{type:"button","data-dh-copy":""},"Sao chép link","#8c2f22"));
    if(!bar.querySelector("[data-dh-share-msg]")){var m=document.createElement("div");m.setAttribute("data-dh-share-msg","");m.setAttribute("aria-live","polite");m.style.cssText="text-align:center;font-size:16px;margin-top:8px;min-height:20px;color:inherit;opacity:.92";bar.appendChild(m);}
  }
  window.dhShareBind = function (root) {
    root = root || document;
    var bars = root.querySelectorAll ? root.querySelectorAll(".dhShare") : [];
    Array.prototype.forEach.call(bars, function (bar) {
      ensureBar(bar); /*shareFB1735*/
      if (bar.getAttribute("data-bound")) return;
      /*share1218: khoi cu thieu Facebook thi chen ngay dau luoi*/
      if(!bar.querySelector('a[href*="facebook.com/sharer"]')){
        var grid=bar.querySelector('div[style*="grid"]');
        if(grid){var a=document.createElement("a");a.href="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(shareUrl());a.target="_blank";a.rel="noopener";a.textContent="Chia sẻ Facebook";a.style.cssText=BTN+";background:#1877f2";grid.insertBefore(a,grid.firstChild);}
      }
      bar.setAttribute("data-bound", "1");
      var msg = bar.querySelector("[data-dh-share-msg]");
      var copyBtn = bar.querySelector("[data-dh-copy]");
      if (copyBtn) copyBtn.onclick = function () {
        copyText(shareUrl(), function () {
          if (msg) { msg.textContent = "Đã sao chép link. Con dán gửi bạn bè nhé." + (shareUrl().indexOf("moi=") > -1 ? "" : " Link này chưa kèm mã mời riêng của con; con đăng nhập rồi sao chép lại để nhận điểm khi bạn tham gia nhé."); /*kiemKhach1843*/ (function(){var r=msg.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight-96)msg.scrollIntoView({behavior:"smooth",block:"center"});})()/*kiemKhach0509: loi bao da trong man thi khong nhay trang*/; } /*kiemKhach2253b: loi bao cuon vao mat khach, khong nam duoi menu day*/
        });
      };
      var zl = bar.querySelector("[data-dh-zalo]");
      if (zl) zl.onclick = function () {
        var url = shareUrl();
        var text = "Đồng Hành Tâm Linh — mỗi ngày một quẻ xăm miễn phí";
        try { text = decodeURIComponent(bar.getAttribute("data-dh-text") || "") || text; } catch (e) {}
        function fallback() {
          /*kiemKhach2253: button-share.zalo.me hong DNS, khong mo trang chet; sao chep link de con dan vao Zalo*/
          copyText(url, function () {
            if (msg) { msg.textContent = "Đã sao chép link. Nếu Zalo chưa mở đúng chỗ gửi, con dán link vào cuộc trò chuyện nhé."; (function(){var r=msg.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight-96)msg.scrollIntoView({behavior:"smooth",block:"center"});})()/*kiemKhach0509: loi bao da trong man thi khong nhay trang*/; }
          });
        }
        if (navigator.share) {
          if (msg) msg.textContent = "Con chọn Zalo trong bảng chia sẻ nhé.";
          navigator.share({ title: "Đồng Hành Tâm Linh", text: text, url: url }).then(function () {
            if (msg) msg.textContent = "";
          }, function (err) {
            if (err && err.name === "AbortError") { if (msg) msg.textContent = ""; return; }
            fallback();
          });
        } else fallback();
      };
      var tt = bar.querySelector("[data-dh-tiktok]");
      if (tt) tt.onclick = function () {
        copyText(shareUrl(), function () {
          if (msg) msg.textContent = "Đã sao chép link. TikTok chưa cho chia sẻ thẳng từ đây: con đăng nhập TikTok, đăng video của con rồi dán link này vào phần mô tả nhé."; /*kiemKhach1843*/
          window.open("https://www.tiktok.com/upload", "_blank", "noopener");
        });
      };
    });
  };
  function auto() {
    var slots = document.querySelectorAll("[data-dh-share]");
    Array.prototype.forEach.call(slots, function (el) {
      /* tuongPhan2227: bo tieu de trung khi trang da co h2 cung chu */
      var sib = el.previousElementSibling;
      if (sib && /^H[12]$/.test(sib.tagName) && sib.textContent.trim() === "Chia sẻ cho bạn bè cùng xem") sib.remove();
      if (!el.innerHTML) el.innerHTML = window.dhShareBar(el.getAttribute("data-dh-share") || "");
    });
    window.dhShareBind(document);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto);
  else auto();
  /*shareFB1735: khoi chia se chen sau (ket qua xin xam/bai viet) cung du 4 nut*/
  try{new MutationObserver(function(){auto();}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
  var dhShareTicks=0;var dhShareTimer=setInterval(function(){auto();if(++dhShareTicks>20)clearInterval(dhShareTimer);},500);
})();
