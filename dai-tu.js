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


/*hoiThemTaiCho2152: thay 21:52 21/12 - hoi them giu nguyen mach tai cho, khong nhay sang trang Hoi thay, ket qua cu o tren de xem lai*/
(function(){
"use strict";
if(/(^|\/)(index\.html)?$/.test(location.pathname)||/hoi-thay\.html$/.test(location.pathname))return;
var API="https://api.lll.vn";
function esc(t){return String(t||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function token(){try{return localStorage.getItem("dhtl_session")||"";}catch(e){return"";}}
function crisis(t){var raw=String(t||"").toLowerCase();if(["tự tử","tự sát","tự vẫn","làm hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");return /(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu"||["tu sat","lam hai minh","muon chet","khong muon song","ket lieu","treo co","nhay lau","uong thuoc doc","rach tay","cat tay","ket thuc cuoc doi","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
document.addEventListener("click",function(ev){
 var a=ev.target.closest?ev.target.closest('a[href*="hoi-thay.html"]'):null;
 if(!a)return;
 var href=a.getAttribute("href")||"";
 if(href.indexOf("../")===0)return;
 if(a.closest("nav,footer,.dt-bottomnav,#navAsk"))return;
 var label=(a.textContent||"").trim();
 if(!/hỏi thêm|Hỏi thầy về|Hỏi thầy thêm|Sang hỏi thầy/i.test(label))return;/*hoiThemTaiCho2205*/
 ev.preventDefault();ev.stopPropagation();
 var old=document.getElementById("dhHoiThemTaiCho");
 if(old){old.scrollIntoView({behavior:"smooth",block:"center"});var t0=old.querySelector("textarea");if(t0)t0.focus({preventScroll:true});return;}
 var pre="";try{var u=new URL(href,location.href);pre=u.searchParams.get("hoi")||"";}catch(e){}
 try{var draft=sessionStorage.getItem("dhtl_draft_hoi");if(draft)pre=draft;}catch(e){}
 var ctxEl=a.closest("section,article,.card,main")||document.body;
 var context=(ctxEl.innerText||"").replace(/\s+/g," ").slice(0,3000);
 var panel=document.createElement("section");
 panel.id="dhHoiThemTaiCho";
 panel.style.cssText="background:#FFFBF3;color:#173831;border:2px solid #A33E22;border-radius:14px;padding:16px;margin:16px 0;font-size:17px;line-height:1.65";
 panel.innerHTML='<h2 style="margin:0 0 8px;font-size:21px">Hỏi thầy thêm ngay tại đây</h2>'
  +'<p style="margin:0 0 10px">Con hỏi tiếp đúng mạch này nhé. Kết quả ở trên thầy giữ nguyên để con xem lại. Mỗi lượt gửi trừ 10 điểm, thầy nói rõ số dư trước khi gửi.</p>'
  +'<div id="dhHoiThemMach"></div>'
  +'<label for="dhHoiThemText" style="font-weight:700">Câu hỏi của con</label>'
  +'<textarea id="dhHoiThemText" rows="3" style="width:100%;box-sizing:border-box;font-size:17px;padding:12px;border-radius:10px;border:1px solid #8a7a63;margin:6px 0" placeholder="Con viết câu hỏi của con ở đây"></textarea>'
  +'<div id="dhHoiThemBox"></div>'
  +'<button type="button" id="dhHoiThemBtn" style="width:100%;min-height:56px;font-size:18px;font-weight:800;background:#A33E22;color:#fff;border:0;border-radius:12px;cursor:pointer">Hỏi thầy thêm · 10 điểm</button>';
 a.parentNode.insertBefore(panel,a.nextSibling);
 var ta=panel.querySelector("#dhHoiThemText"),box=panel.querySelector("#dhHoiThemBox"),mach=panel.querySelector("#dhHoiThemMach"),btn=panel.querySelector("#dhHoiThemBtn");
 if(pre)ta.value=pre;
 function crisisTyping2258(){/*kiemKhach2258: go khung hoang hien 115 ngay, sua an toan khoi phuc*/var sh=document.querySelector("[data-dh-share]");if(crisis(ta.value)){if(box.dataset.crisis2258!=="1"){box.dataset.crisis2258="1";box.innerHTML='<p role="alert" style="background:#3a1710;color:#f5efe4;border:1px solid #b3543f;border-radius:12px;padding:14px 16px;line-height:1.55">'+'<strong>Thầy ở đây với con.</strong> Xin con gọi <a href="tel:115" style="color:#f5efe4;font-weight:800">115</a> ngay, '+'hoặc gọi một người thân tới bên con lúc này nhé. Phần này miễn phí, không trừ điểm.</p>';box.scrollIntoView({behavior:"smooth",block:"center"});}if(sh)sh.style.display="none";btn.style.display="none";}else if(box.dataset.crisis2258==="1"){delete box.dataset.crisis2258;box.innerHTML="";if(sh)sh.style.display="";btn.style.display="";}}
 ta.addEventListener("input",crisisTyping2258);crisisTyping2258();
 var hist=[{role:"user",text:"Con vừa xem kết quả này, thầy luận tiếp đúng mạch giúp con: "+context}];
 var ref=null,refQ="",busy=false;
 panel.scrollIntoView({behavior:"smooth",block:"center"});ta.focus({preventScroll:true});
 btn.addEventListener("click",function(){
  if(busy)return;
  var q=ta.value.trim();box.innerHTML="";
  if(crisis(q)){box.innerHTML='<p><b>Thầy ở đây với con.</b> Xin con gọi <b>115</b> ngay, hoặc gọi một người thân tới bên con lúc này nhé. Phần này miễn phí, không trừ điểm.</p>';box.scrollIntoView({behavior:"smooth",block:"center"});return;}
  if(q.split(/\s+/).filter(Boolean).length<4){box.innerHTML='<p style="color:#8c2415;font-weight:700">Con viết đủ một câu ngắn giúp thầy nhé: điều gì đang làm con băn khoăn nhất.</p>';ta.style.border="3px solid #A33E22";ta.focus();return;}
  ta.style.border="1px solid #8a7a63";
  if(!token()){try{localStorage.setItem("dhtl_fu_pending",JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:"fu",ts:Date.now()}));}catch(e){}
   box.innerHTML='<p><b>Đăng nhập để hỏi thêm.</b> Câu hỏi của con thầy giữ nguyên tại đây, đăng nhập xong con quay lại trang này hỏi tiếp nhé. Khách mới được tặng 30 điểm.</p><p><a href="tai-khoan.html" style="display:inline-flex;align-items:center;min-height:52px;font-weight:800">Đăng nhập</a> · <a href="tai-khoan.html?dang=ky" style="display:inline-flex;align-items:center;min-height:52px;font-weight:800">Đăng ký mới · tặng 30 điểm</a></p>';return;}
  busy=true;btn.disabled=true;box.innerHTML='<p>Thầy đang xem điểm của con…</p>';
  var tok=token();
  fetch(API+"/me",{headers:{"Authorization":"Bearer "+tok}}).then(function(r){return r.json();}).then(function(d){
   busy=false;btn.disabled=false;
   if(token()!==tok){box.innerHTML='<p>Tài khoản của con vừa đổi nên thầy đã bỏ hộp xác nhận cũ, chưa trừ điểm đâu.</p>';return;}
   if(!d||!d.ok||!d.user){box.innerHTML='<p>Thầy chưa xem được điểm của con, chưa trừ điểm đâu. Con thử lại giúp thầy nhé.</p>';return;}
   var bal=d.user.points;
   if(typeof bal!=="number"||!isFinite(bal)||bal<0){box.innerHTML='<p>Thầy chưa xem được điểm của con, chưa trừ điểm đâu.</p>';return;}
   if(bal<10){box.innerHTML='<p>Con đang còn '+bal+' điểm, chưa đủ một lượt hỏi thêm 10 điểm. Câu hỏi thầy giữ nguyên tại đây.</p><p><a href="diem.html#nap" style="display:inline-flex;align-items:center;min-height:52px;font-weight:800">Nạp điểm</a></p>';return;}
   box.innerHTML='<p><b>'+esc(q)+'</b></p><p>Lượt này trừ 10 điểm. Con đang còn '+bal+' điểm, gửi xong con còn '+(bal-10)+' điểm. Chưa bấm Gửi là chưa trừ điểm.</p>'
    +'<button type="button" id="dhHoiThemSend" style="width:100%;min-height:56px;font-size:18px;font-weight:800;background:#173831;color:#fff;border:0;border-radius:12px;cursor:pointer">Gửi hỏi thầy</button>'
    +'<button type="button" id="dhHoiThemEdit" style="width:100%;min-height:52px;font-size:17px;font-weight:700;background:#fff;color:#173831;border:2px solid #173831;border-radius:12px;cursor:pointer;margin-top:10px">Sửa câu hỏi</button>';
   box.scrollIntoView({behavior:"smooth",block:"center"});
   panel.querySelector("#dhHoiThemEdit").addEventListener("click",function(){box.innerHTML="";ta.focus();ta.scrollIntoView({behavior:"smooth",block:"center"});});
   panel.querySelector("#dhHoiThemSend").addEventListener("click",function(){send(q,tok);});
  }).catch(function(){busy=false;btn.disabled=false;box.innerHTML='<p>Thầy chưa xem được điểm của con, chưa trừ điểm đâu. Con thử lại giúp thầy nhé.</p>';});
 });
 function send(q,tok){
  if(busy)return;busy=true;
  if(!ref||refQ!==q){refQ=q;ref="fu-tai-cho-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);}
  box.innerHTML='<p>Thầy đang nghĩ cho con…</p>';
  var h=hist.concat([{role:"user",text:q}]);
  fetch(API+"/agent",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+tok},body:JSON.stringify({history:h,followupRef:ref})})
  .then(function(r){return r.json().then(function(d){return{s:r.status,d:d};});})
  .then(function(x){
   busy=false;
   var txt=(x.d&&x.d.ok&&typeof x.d.text==="string")?x.d.text.trim():"";
   if(txt){
    hist=h.concat([{role:"model",text:txt}]);
    mach.innerHTML+='<div style="border-top:1px solid #E4D9C4;padding:12px 0"><p style="margin:0 0 8px"><b>Con hỏi:</b> '+esc(q)+'</p>'
     +txt.split(/\n+/).filter(Boolean).map(function(y){return '<p style="margin:0 0 8px">'+esc(y.replace(/\*\*/g,""))+'</p>';}).join("")
     +'<p style="margin:0;color:#5A4A3A">'+((x.d.charged===true||x.d.charged>0)?"Đã trừ 10 điểm.":"Lượt này không trừ thêm điểm.")+((typeof x.d.balance==="number"&&isFinite(x.d.balance))?" Con còn "+x.d.balance+" điểm.":"")+'</p></div>';
    ref=null;ta.value="";box.innerHTML='<p>Con muốn hỏi tiếp đúng mạch này, con viết câu nữa ở ô dưới nhé. Kết quả và các câu đã hỏi thầy giữ nguyên ở đây để con xem lại.</p>';
    mach.lastElementChild.scrollIntoView({behavior:"smooth",block:"start"});return;
   }
   if(x.s===401){box.innerHTML='<p>Con đăng nhập lại giúp thầy nhé, câu hỏi thầy giữ nguyên tại đây, chưa trừ điểm đâu.</p>';return;}
   if(x.d&&x.d.error==="insufficient"){box.innerHTML='<p>Con chưa đủ điểm cho một lượt hỏi thêm. Câu hỏi thầy giữ nguyên tại đây.</p><p><a href="diem.html#nap" style="display:inline-flex;align-items:center;min-height:52px;font-weight:800">Nạp điểm</a></p>';return;}
   box.innerHTML='<p>Thầy đang bận xem cho nhiều người con ạ. Con chờ ít phút rồi bấm Gửi lại giúp thầy nhé, thử lại cùng lượt này không trừ điểm hai lần.</p>';
  }).catch(function(){busy=false;box.innerHTML='<p>Thầy đang bận xem cho nhiều người con ạ. Con chờ ít phút rồi bấm Gửi lại giúp thầy nhé, thử lại cùng lượt này không trừ điểm hai lần.</p>';});
 }
},true);
})();
