/* daiTu1840 — lớp đại tu giao diện 19/12/2026 theo chương trình mẫu.
   Chỉ thêm khung điều hướng/lối tắt/chip thông tin; không đổi luồng tính toán. */
(function(){
"use strict";
if(window.__daiTu1840)return;window.__daiTu1840=1;
var path=location.pathname;
var inSub=/\/(baiviet|en|th|ko|ja|es)\//.test(path);
var root=inSub?"../":"";
function el(html){var d=document.createElement("div");d.innerHTML=html;return d.firstElementChild;}
/* thanh trên máy tính */
var pages=[["index.html","Trang chủ"],["xem-que.html","Xem quẻ"],["tu-vi-online.html","Lá số"],["hoi-thay.html","Hỏi thầy"],["tai-khoan.html","Tài khoản của con"]];
var top=el('<header class="dt-topbar"><a class="dt-brand" href="'+root+'index.html">Đồng Hành Tâm Linh</a><nav>'+
  pages.map(function(p){var cur=path.endsWith("/"+p[0])||(p[0]==="index.html"&&/\/(index\.html)?$/.test(path)&&!inSub);
    return '<a href="'+root+p[0]+'"'+(cur?' aria-current="page"':'')+'>'+p[1]+"</a>";}).join("")+"</nav></header>");
document.body.insertBefore(top,document.body.firstChild);
/* trang chủ: bốn lối tắt dưới nghi thức */
if(!inSub&&/\/(index\.html)?$/.test(path)){
  var main=document.querySelector("main")||document.body;
  var sc=el('<section class="dt-card" aria-label="Con muốn xem gì"><h2>Con muốn xem gì?</h2>'+
    '<p>Mỗi ngày một quẻ miễn phí. Chưa đăng nhập con vẫn bắt đầu được.</p>'+
    '<div class="dt-shortcuts">'+
    '<a href="hoi-thay.html"><b>Hỏi thầy</b><span>Kể việc của con, thầy nghe và gợi ý</span></a>'+
    '<a href="tu-vi-online.html"><b>Lập lá số</b><span>Xem nền tảng cả đời từ ngày giờ sinh</span></a>'+
    '<a href="xem-que.html"><b>Nhà ở và việc cần quyết</b><span>Đi thẳng đến việc con đang cần</span></a>'+
    '<a href="baiviet/"><b>Bài viết</b><span>Đọc đến đâu, hỏi tiếp đến đó</span></a>'+
    "</div></section>");
  main.appendChild(sc);
}
/* xem quẻ: tìm kiếm + nhóm theo việc */
if(/xem-que\.html$/.test(path)){
  var h=document.querySelector("h1");
  if(h){var s=el('<div><input class="dt-search" type="search" placeholder="Tìm việc con muốn xem…" aria-label="Tìm việc con muốn xem"></div>');
    h.parentNode.insertBefore(s,h.nextSibling);
    s.querySelector("input").addEventListener("input",function(e){
      var q=e.target.value.toLowerCase();
      document.querySelectorAll("a,button").forEach(function(a){
        if(a.closest(".dh-bottomnav,.dt-topbar"))return;
        var t=(a.textContent||"").toLowerCase();
        if(q&&t.indexOf(q)<0&&a.getAttribute("href"))a.style.display="none";else a.style.display="";
      });});}
}
/* hỏi thầy: chip riêng tư + chi phí rõ ngay đầu */
if(/hoi-thay\.html$/.test(path)){
  var m=document.querySelector("main")||document.body;
  var chips=el('<div class="dt-chips" aria-label="Riêng tư và chi phí">'+
    '<span class="dt-chip">Trợ lý AI · thầy nghe con</span>'+
    '<span class="dt-chip">Phần đầu <b>miễn phí</b></span>'+
    '<span class="dt-chip">Hỏi thêm <b>10 điểm</b> một lượt</span>'+
    '<span class="dt-chip">Chuyện con kể được giữ riêng, con xoá được trong Tài khoản</span></div>');
  m.insertBefore(chips,m.firstChild);
}
/* lá số: bước rõ ràng */
if(/tu-vi-online\.html$/.test(path)){
  var h1=document.querySelector("h1");
  if(h1){var st=el('<div class="dt-steps"><span class="on">1 · Ngày giờ sinh</span><span>2 · Kiểm tra lại</span><span>3 · Lá số của con</span></div>');
    h1.parentNode.insertBefore(st,h1.nextSibling);}
}
/* bài viết: hỏi tiếp đúng ngữ cảnh cuối bài */
if(/\/baiviet\/.+\.html$/.test(path)){
  var art=document.querySelector("article")||document.querySelector("main");
  if(art){var title=(document.querySelector("h1")||{}).textContent||"bài này";
    var box=el('<section class="dt-card"><h2>Điều cần nhớ</h2>'+
      '<p>Con đọc xong mà còn vướng, cứ hỏi thầy tiếp đúng việc trong bài. Phần đầu miễn phí, hỏi thêm 10 điểm.</p>'+
      '<p><a class="btn" href="../hoi-thay.html?hoi='+encodeURIComponent("Thầy ơi, con vừa đọc bài "+title.trim()+", con muốn hỏi thêm ạ")+
      '" style="display:inline-flex;align-items:center;padding:0 22px;background:#A33E22;color:#fff;text-decoration:none">Hỏi thầy về bài này</a></p></section>');
    art.appendChild(box);}
}
})();
