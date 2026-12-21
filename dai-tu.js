/* daiTu1840 — lớp đại tu giao diện 19/12/2026 theo chương trình mẫu.
   Chỉ thêm khung điều hướng/lối tắt/chip thông tin; không đổi luồng tính toán. */
(function(){
"use strict";
if(window.__daiTu1840)return;window.__daiTu1840=1;
var path=location.pathname;
var inSub=/\/(baiviet|en|th|ko|ja|es|fil|fr|hi|pt|zh-tw)\//.test(path);/*kiemKhach1420: du 10 tieng, link thanh tren dung goc*/
var root=inSub?"../":"";
function el(html){var d=document.createElement("div");d.innerHTML=html;return d.firstElementChild;}
/* thanh trên máy tính */
var pages=[["index.html","Trang chủ"],["xem-que.html","Xem quẻ"],["tu-vi-online.html","Lá số"],["hoi-thay.html","Hỏi thầy"],["tai-khoan.html","Tài khoản của con"]];
var top=el('<header class="dt-topbar"><a class="dt-brand" href="'+root+'index.html">Đồng Hành Tâm Linh</a><nav>'+
  pages.map(function(p){var cur=path.endsWith("/"+p[0])||(p[0]==="index.html"&&/\/(index\.html)?$/.test(path)&&!inSub);
    return '<a href="'+root+p[0]+'"'+(cur?' aria-current="page"':'')+'>'+p[1]+"</a>";}).join("")+"</nav></header>");
if(!(!inSub&&/\/(index\.html)?$/.test(path)))document.body.insertBefore(top,document.body.firstChild);
/* xamCu1850: trang chủ chỉ nghi thức xin xăm, không khối lối tắt che/đẩy cảnh */
/* xem quẻ: tìm kiếm + nhóm theo việc */
if(/xem-que\.html$/.test(path)){
  var h=document.querySelector("h1");
  if(h){var s=el('<div><input class="dt-search" type="search" placeholder="Tìm việc con muốn xem…" aria-label="Tìm việc con muốn xem"></div>');
    h.parentNode.insertBefore(s,h.nextSibling);
    /*kiemKhach2200: tim theo chu trong the viec, co loi bao khi khong thay*/
    var msg=el('<p class="dt-search-msg" aria-live="polite" style="display:none;font-weight:700"></p>');
    s.appendChild(msg);
    function norm1420(x){return (x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");}/*kiemKhach1420: go khong dau van khop*/
    s.querySelector("input").addEventListener("input",function(e){
      var q=norm1420(e.target.value.trim()).replace(/cong viec/g,"viec"),shown=0;
      var toks=q.split(/\s+/).filter(function(w){return w.length>0;});/*kiemKhach1420: go 1 chu khong an het the*/
      document.querySelectorAll("main .card").forEach(function(c){
        var t=" "+norm1420(c.textContent||"").replace(/[^a-z0-9]+/g," ")+" ";/*kiemKhach1705: tron tu, "ngu" khong khop "nguoi"*/
        var hit=toks.filter(function(w){return t.indexOf(" "+w+" ")>=0;}).length;
        var ok=!q||hit>=Math.max(1,Math.ceil(toks.length/2)); /*kiemKhach2200b: khop theo tung chu, "cong viec moi" van ra the viec can quyet som*/
        c.style.display=ok?"":"none";if(ok)shown++;
      });
      msg.style.display=q&&!shown?"block":"none";
      msg.textContent=q&&!shown?"Thầy chưa thấy việc nào khớp chữ con gõ. Con gõ ngắn lại, hoặc chọn một việc ở dưới nhé.":"";
    });}
}
/* hỏi thầy: chip riêng tư + chi phí rõ ngay đầu */
if(/hoi-thay\.html$/.test(path)){
  var m=document.querySelector("main")||document.body;
  var chips=el('<div class="dt-chips" aria-label="Riêng tư và chi phí">'+
    '<span class="dt-chip">Trợ lý AI · thầy nghe con</span>'+
    '<span class="dt-chip">Lượt đầu <b>miễn phí</b></span>'+ /*kiemKhach1655*/
    '<span class="dt-chip">Hỏi thêm <b>10 điểm</b> một lượt</span>'+
    '<span class="dt-chip">Chuyện con kể được giữ riêng, con xoá được trong Tài khoản</span></div>');
  var h1ht=m.querySelector("h1"); /*kiemKhach1655: chip sau tieu de hien*/
  if(h1ht&&h1ht.parentNode===m)m.insertBefore(chips,h1ht.nextSibling);else m.insertBefore(chips,m.firstChild);
}
/* lá số: bước rõ ràng */
if(/tu-vi-online\.html$/.test(path)){
  var h1=document.querySelector("h1");
  if(h1){var st=el('<div class="dt-steps"><span class="on">1 · Ngày giờ sinh</span><span>2 · Kiểm tra lại</span><span>3 · Lá số của con</span></div>');
    h1.parentNode.insertBefore(st,h1.nextSibling);}
}
/* bài viết: hỏi tiếp đúng ngữ cảnh cuối bài */
if(/\/baiviet\/(?!index\.html$).+\.html$/.test(path)&&!/Không tìm thấy/.test(document.title)){/*kiemKhach0727: 404 khong chen khoi bai viet*//*kiemKhach2122: danh muc baiviet/index.html khong chen hop cuoi bai vao the card dau tien*/
  var art=document.querySelector("article:not(.card)")||document.querySelector("main");/*kiemKhach2122*/
  if(art){var title=(document.querySelector("h1")||{}).textContent||"bài này";
    var box=el('<section class="dt-card"><h2>Điều cần nhớ</h2>'+
      '<p>Con đọc xong mà còn vướng, cứ hỏi thầy tiếp đúng việc trong bài. Lượt đầu miễn phí, hỏi thêm 10 điểm.</p>'+
      '<p><a class="btn" href="../hoi-thay.html?hoi='+encodeURIComponent("Thầy ơi, con vừa đọc bài "+title.trim()+", con muốn hỏi thêm ạ")+
      '" style="display:inline-flex;align-items:center;min-height:52px;padding:10px 22px;background:#A33E22;color:#fff;text-decoration:none">Hỏi thầy về bài này · Lượt đầu miễn phí, hỏi thêm 10 điểm</a></p></section>');/*kiemKhach2122: gia ghi tren chinh nut*/
    art.appendChild(box);}
}
})();

/*napNgang2055: nut nap nho ngang hang tieu de (thay 20:55 21/12)*/
/*napNgang2112: nap cung hang tieu de that, bo ban trung, ghi chu khong chen vao hang*/
(function(){var naps=document.querySelectorAll(".dh-nap-trong");if(!naps.length)return;
var nap=naps[0];for(var i=1;i<naps.length;i++)naps[i].remove();
var h1=document.querySelector("main h1");if(!h1||!h1.parentNode)return;
var row=document.createElement("div");row.className="dh-tieu-de-nap";
h1.parentNode.insertBefore(row,h1);row.appendChild(h1);row.appendChild(nap);})();
/*raSoatNgoai1652: nhan noi luu ngay gio sinh ngay tren form la so*/
if(/tu-vi-online\.html$/.test(location.pathname)&&!document.querySelector(".dh-luu-sinh")){
 var st=document.querySelector("main .dt-steps,main h1");
 if(st){var note=document.createElement("p");note.className="dh-luu-sinh";
 note.textContent="Ngày giờ sinh con nhập được lưu trên máy này; khi con đăng nhập, thầy lưu trong tài khoản của con để lần sau khỏi nhập lại.";
 note.style.cssText="margin:10px 0;font-size:15.5px;line-height:1.55;color:#5A4A3A";
 var anchor=(st.parentNode&&st.parentNode.classList&&st.parentNode.classList.contains("dh-tieu-de-nap"))?st.parentNode:st;anchor.parentNode.insertBefore(note,anchor.nextSibling);/*napNgang2112*/}}

