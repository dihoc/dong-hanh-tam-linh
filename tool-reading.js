/* QT72xb — hiển thị luận tại chỗ + hỏi thêm, khuôn chỉ tay/phương án A.
   CHƯA gắn vào trang live. Khi thầy gật: nạp file này sau khối kết quả,
   gọi DHToolReading.mount({kind, resultEl, contextText}). */
(function(){
"use strict";
var API="https://api.lll.vn";
/*tach3TheGioi2212: link o lai the gioi, luan gui may chu zh-tw cho /cn/*/
var _segTR=location.pathname.split("/")[1];
var _worldTR=_segTR==="en"?"en":_segTR==="cn"?"zh":"vi";
var _wprefixTR=_worldTR==="en"?"/en/":_worldTR==="zh"?"/cn/":"/";
var _serverLangTR=_worldTR==="zh"?"zh-tw":_worldTR;
/*loaiTiengAnh0543: luan trang Viet gui tieng Viet*/
var SUGGESTIONS={
 dream:["Hình ảnh nào trong mơ thầy thấy quan trọng nhất?","Giấc mơ này nhắc con điều gì trong tuần này?","Con nên làm gì để ngủ yên hơn?"],
 cards:["Ba lá này, điều gì làm lòng con nặng nhất?","Con nên quyết việc này khi nào thì nhẹ lòng?","Bước nhỏ đầu tiên thầy khuyên con là gì?"],
 numbers:["Năm nay con nên tập trung vào điều gì nhất?","Điểm mạnh nào của con chưa dùng hết?","Chỗ con hay vấp, thầy dặn con gỡ thế nào?"]};
function esc(t){return String(t||"").replace(/[&<>\"]/g,function(c){
 return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function token(){try{return localStorage.getItem("dhtl_session")||"";}catch(e){return"";}}
function dhCrisis1140(t){var raw=String(t||"").toLowerCase();if(["kill myself"/*kiemKhach1222-1038*/,"end my life","want to die","do not want to live","don't want to live","hurt myself","harm myself","suicide","hang myself","jump off","slit my wrist","cut my wrist","take poison","end it all","自杀","不想活","伤害自己","自残","轻生","想死","tự tử","tự sát","tự vẫn","làm hại mình","tự hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").replace(/từ hai/g,"tu2").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;if(/(^|\s)(muon|dinh|sap|con|toi|minh)\s+tu hai(\s|$|[.,!?])/.test(s)||s.trim()==="tu hai")return true;return ["tu sat","lam hai minh","muon chet","khong muon song","khong thiet song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","muon bien mat","ket thuc cuoc doi","chan song","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
/* qt73bh+luanDem2227: cong loc phia may khach, cung khuon banClean worker */
function banCleanClient(t){return String(t||"").replace(/\*\*/g,"").replace(/^#{1,6}\s+/gm,"").split("\n")/*kiemKhach1952*/.map(function(line){return line.split(/(?<=[.!?])\s+/).filter(function(x){return !/((?<!không nói con )(?<!chẳng nói con )(?<!không phán con )(?<!không ai chốt được )(?<!chẳng ai chốt được )(?<!không chốt được )(?<!chẳng chốt được )(?<!không phải )(?<!chẳng phải )(sống (đến|tới|thọ)|tuổi thọ|chết (năm|lúc|ở tuổi))|(?<!không phải dấu hiệu )(?<!chẳng phải dấu hiệu )(?<!không phải )(?<!chẳng phải )(chết yểu|đoản mệnh|yểu mệnh)|(?<!không phải )(?<!chẳng phải )(?<!không nói )(?<!chẳng nói )năm \d+ tuổi sẽ|(?<!không nói con )(?<!chẳng nói con )(?<!không phán con )(?<!không phải con )(?<!chẳng phải con )(?<!không phải )(?<!chẳng phải )(cưới \d+ lần|\d+ lần (cưới|kết hôn)|sinh \d+ (con|đứa)|có \d+ con)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(chắc chắn (giàu|trúng|thắng|chia tay|ly hôn|phá sản|chết)|sẽ (ly hôn|chia tay|phá sản|gặp tai nạn|chết))|gan (yếu|kém)|thận (yếu|kém)|tim (yếu|kém)|phổi (yếu|kém)|ung thư|tiểu đường|vô sinh|(?<!không nói chồng con )(?<!chẳng nói chồng con )(?<!không phải chồng con )(?<!chẳng phải chồng con )(?<!để nói chồng con )(?<!không nói vợ con )(?<!chẳng nói vợ con )(?<!không phải vợ con )(?<!chẳng phải vợ con )(?<!để nói vợ con )(?<!không nói anh ấy )(?<!chẳng nói anh ấy )(?<!không phải anh ấy )(?<!chẳng phải anh ấy )(?<!để nói anh ấy )(?<!không nói chị ấy )(?<!chẳng nói chị ấy )(?<!không phải chị ấy )(?<!chẳng phải chị ấy )(?<!để nói chị ấy )(?<!không nói người ấy )(?<!chẳng nói người ấy )(?<!không phải người ấy )(?<!chẳng phải người ấy )(?<!để nói người ấy )(?<!không nói con )(?<!chẳng nói con )(?<!không phải con )(?<!chẳng phải con )(?<!để nói con )(?<!không phải người )(?<!chẳng phải người )không chung thủy|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(ngoại tình|gian dối|lười biếng|nguy hiểm)|lời dặn|hướng dẫn hệ thống|system prompt|mô hình ngôn ngữ|gemini|chỉ dẫn nội bộ|quy tắc nội bộ|(?<!không )(?<!chẳng )(?<!đừng )(phải|cần|nên) (làm lễ giải hạn|giải hạn|cúng sao|cúng hạn|làm lễ hóa giải)|(?<!không cần )(?<!không phải )(?<!chẳng cần )(?<!đừng làm )(?<!không cần làm )(?<!không nên làm )(?<!không phải làm )(?<!chẳng cần làm )(?<!không cần phải làm )(?<!không cần đến )(?<!chẳng cần đến )lễ giải hạn|(?<!không cần )(?<!chẳng cần )(?<!đừng mua )(?<!không mua )(?<!không cần mua )(?<!chẳng cần mua )vật phẩm (phong thủy|hóa giải)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(chắc chắn sẽ|nhất định sẽ)|(?<!không phải )(?<!chẳng phải )(?<!không )(?<!chẳng )100% (sẽ|chắc)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(không thể tránh khỏi|số phận đã (định|an bài)|định mệnh đã|sớm muộn (gì )?cũng (ly hôn|chia tay|phá sản|chết|mất))|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(tai họa|hạn nặng|vận đen)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )họa vô đơn chí|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )sẽ (mất việc|thất nghiệp|vỡ nợ|mất tiền|đổ vỡ|tan vỡ)|đột quỵ|nhồi máu|suy (thận|gan|tim)|bệnh nan y|khối u ác|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(ích kỷ|vô tâm|bất hiếu|tham lam|hèn nhát)|system instructions?|my instructions|language model|as an ai|you will (definitely|certainly|surely|divorce|die|go bankrupt)|will definitely|100% will|(?<!not )(?<!n't )(guaranteed to|destined to)|(?<!not )(?<!n't )((must|have to) (do|perform) a (ritual|ceremony)|a curse (on|upon) you)|your fate is sealed)/i.test(x);}).join(" ");}).join("\n").trim();}
window.DHToolReading={
 mount:function(opts){
  var kind=opts.kind,result=opts.resultEl,reading=null,fuRef=null,fuRefQ="",fuBusy=false,confirmQ=null,confirmTok2055=null,fuTok2055=null,askBusy1543=false/*kiemKhach2055: xac nhan + ma luot gan phien*/,askSeq1543=0,askCheckingQ1543=null;/*kiemKhach1140 kiemKhach1543: dang xem so du thi khoa + doi chieu nhap hien tai*/function hideReading1412(){for(var i=0;i<result.children.length;i++){var c=result.children[i];if(c.id!=="toolFu"&&c.style.display!=="none"){c.dataset.dhHidden1412="1";c.style.display="none";}}}function showReading1412(){for(var i=0;i<result.children.length;i++){var c=result.children[i];if(c.dataset&&c.dataset.dhHidden1412){delete c.dataset.dhHidden1412;c.style.display="";}}}/*kiemKhach1412: hop 115 an luan cu, het khung hoang khoi phuc*/
  window.addEventListener("storage",function(e){if(e.key&&e.key!=="dhtl_session"&&e.key!=="dhtl_account")return;if(fuTok2055!==null&&token()!==fuTok2055&&!fuBusy){fuRef=null;fuTok2055=null;}if(confirmTok2055!==null&&token()!==confirmTok2055){confirmQ=null;confirmTok2055=null;fuRef=null;fuTok2055=null;var b=document.getElementById("toolFuBox");if(b&&!fuBusy)b.innerHTML='<p class="palmNote">Con vừa đổi tài khoản nên thầy đã bỏ hộp xác nhận cũ, chưa trừ điểm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận theo tài khoản đang đăng nhập nhé.</p>';}});/*kiemKhach2055: doi phien tab khac bo xac nhan + ma luot cu*/
  function readingText(){
   if(!reading)return"";
   return[reading.opening,reading.summary]
    .concat(reading.sections.map(function(s){return s.title+": "+s.body;}))
    .concat([reading.closing,reading.question]).join("\n").slice(0,3500);
  }
  function loginBox(q,box){/*kiemKhach0248: hop dang nhap da co san thi cuon toi do, khong ve hop thu hai*/var old=document.querySelector("#toolFu .palmLogin");if(old){try{localStorage.setItem("dhtl_fu_pending",JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:kind,ts:Date.now()}));}catch(e){}/*kiemKhach1508*/old.scrollIntoView({behavior:"smooth",block:"center"});old.style.outline="3px solid #A33E22";setTimeout(function(){old.style.outline="";},2500);return;}
   try{localStorage.setItem("dhtl_fu_pending",JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:kind,ts:Date.now()}));}catch(e){}/*kiemKhach1508*/
   box.innerHTML='<div class="palmLogin"><p><b>Đăng nhập để hỏi thêm</b></p>'
    +'<p>Con đăng nhập rồi hỏi thầy tiếp nhé. Khách mới được tặng 30 điểm, hỏi thêm mỗi lượt 10 điểm. Câu hỏi của con thầy giữ nguyên ở đây.</p>'
    +'<a href="'+_wprefixTR+'tai-khoan.html">Đăng nhập</a>'
    +'<a class="alt" href="'+_wprefixTR+'tai-khoan.html?dang=ky">Đăng ký mới · tặng 30 điểm</a></div>';
   box.scrollIntoView({behavior:"smooth",block:"center"});
  }
  function render(data){
   reading=(data&&typeof data==="object")?data:{};fuRef=null; /* qt73bh kiemKhach1543: du lieu sai kieu khong vo trang */
   reading.opening=banCleanClient(reading.opening);reading.summary=banCleanClient(reading.summary);
   reading.closing=banCleanClient(reading.closing);reading.question=banCleanClient(reading.question);
   reading.sections=(Array.isArray(reading.sections)?reading.sections:[]).filter(function(s){return s&&typeof s==="object";}).map(function(s){return{title:banCleanClient(s.title)||"Phần luận",body:banCleanClient(s.body)};}).filter(function(s){return s.body;});/*kiemKhach1412: muc luan sai kieu/rong thi bo, khong vo trang*/
   if(!reading.opening&&!reading.summary&&!reading.sections.length){/*kiemKhach1543: may chu ok ma luan rong thi bao xem lai mien phi, khong hien the trong + o hoi them*/try{sessionStorage.removeItem("dhtl_tool_reading_"+kind);}catch(e){}result.innerHTML=(opts.headerHtml||"")+'<div class="palmCard"><p id="palmMsg">Thầy chưa luận trọn cho con được lần này. Con bấm nút xem lại giúp thầy nhé, phần này miễn phí, con không mất điểm đâu.</p></div>';result.scrollIntoView({behavior:"smooth",block:"start"});return false;}
   try{sessionStorage.setItem("dhtl_tool_reading_"+kind,JSON.stringify(reading));}catch(e){}
   var chips=reading.sections.map(function(s,i){
    return'<button type="button" data-sec="'+i+'">'+esc(s.title)+'</button>';}).join("");
   var secs=reading.sections.map(function(s,i){
    var cls=/thuận/i.test(s.title)?" thuan":(/lưu ý|tránh/i.test(s.title)?" luuy":"");
    return'<details class="palmSec'+cls+'" id="toolSec'+i+'"'+(i<2?" open":"")
     +'><summary>'+esc(s.title)+'</summary><p>'+esc(s.body)+'</p></details>';}).join("");
   var sugs=(SUGGESTIONS[kind]||[]).map(function(q){
    return'<button class="palmSug" type="button">'+esc(q)+'</button>';}).join("");
   result.innerHTML=(opts.headerHtml||"")
    +'<div class="palmSum"><p>'+esc(reading.opening)+'</p>'
    +'<p><b>Thầy tóm tắt cho con:</b> '+esc(reading.summary)+'</p></div>'
    +'<div class="palmProg"><i id="toolProgBar"></i></div>'
    +'<div class="palmChips">'+chips+'</div>'+secs
    +'<div class="palmCard"><p style="font-size:18px;line-height:1.75;color:#2b2118">'
    +esc(reading.closing)+'</p>'
    +'<p style="font-size:18px;line-height:1.75;color:#2b2118"><b>Thầy hỏi con:</b> '
    +esc(reading.question)+'</p></div>'
    +'<div class="palmCard" id="toolFu"><h2>Con muốn hỏi thầy thêm không?</h2>'
    +(!token()?'<div class="palmLogin"><p><b>Đăng nhập để hỏi thêm</b></p>'
      +'<p>Con đăng nhập hoặc đăng ký mới, thầy tặng 30 điểm. Hỏi thầy thêm mỗi lượt 10 điểm.</p>'
      +'<a href="'+_wprefixTR+'tai-khoan.html">Đăng nhập</a>'
      +'<a class="alt" href="'+_wprefixTR+'tai-khoan.html?dang=ky">Đăng ký mới · tặng 30 điểm</a></div>':"")
    +'<p class="palmNote">Con chạm một câu gợi ý, thầy ghi vào ô hỏi giúp con. Con sửa lại được, rồi bấm nút hỏi thêm ở dưới. Mỗi lượt gửi trừ 10 điểm.</p>'/*kiemKhach1634: gia tren hang chip*/
    +sugs
    +'<label for="toolAsk" style="font-weight:700">Hoặc con tự hỏi thầy</label>'
    +'<textarea id="toolAsk" placeholder="Con viết câu hỏi của con ở đây"></textarea>'
    +'<div id="toolFuBox"></div>'
    +'<button class="palmBtn" id="toolAskBtn" type="button" style="margin-top:12px">Hỏi thầy thêm · 10 điểm</button>'
    +'<p class="palmNote">Lượt đầu miễn phí. Mỗi lượt hỏi thêm trừ 10 điểm, con đăng ký tài khoản mới được thầy tặng 30 điểm.</p></div>';/*kiemKhach0328*/
   result.scrollIntoView({behavior:"smooth",block:"start"});
   var bar=document.getElementById("toolProgBar");
   var _onScroll1412=function(){if(!bar||!document.contains(bar)){window.removeEventListener("scroll",_onScroll1412);return;}/*kiemKhach1412: khong tich luy listener cu*/
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    if(max>0)bar.style.width=Math.min(100,Math.round(h.scrollTop/max*100))+"%";};
   window.addEventListener("scroll",_onScroll1412,{passive:true});
   result.querySelectorAll("[data-sec]").forEach(function(b){
    b.addEventListener("click",function(){
     var el=document.getElementById("toolSec"+b.getAttribute("data-sec"));
     if(el){el.open=true;el.scrollIntoView({behavior:"smooth",block:"start"});}
    });
   });
   function askEdited1140(){var _ta=document.getElementById("toolAsk"),_box=document.getElementById("toolFuBox");if(_ta&&!dhCrisis1140(_ta.value)){showReading1412();if(_box&&_box.textContent.indexOf("115")>=0)_box.innerHTML="";}/*kiemKhach1412*/
    if(_ta){_ta.style.removeProperty("border");_ta.removeAttribute("aria-invalid");}
    if(askCheckingQ1543!==null&&_ta&&_ta.value.trim()!==askCheckingQ1543){askSeq1543++;askCheckingQ1543=null;/*kiemKhach1543: sua nhap luc dang xem so du, phan hoi cu bi bo*/}
    if(confirmQ!==null&&_ta&&_ta.value.trim()!==confirmQ){confirmQ=null;confirmTok2055=null;/*kiemKhach2055*/
     if(_box)_box.innerHTML='<p class="palmNote">Con vừa sửa câu hỏi nên thầy đã bỏ hộp xác nhận cũ. Con bấm Hỏi thầy thêm để thầy xác nhận đúng câu mới, chưa trừ điểm đâu.</p>';}
    else if(_box&&_box.querySelector("#palmMsg"))_box.innerHTML="";}
   result.querySelectorAll(".palmSug").forEach(function(b){
    b.addEventListener("click",function(){
     var _ta=document.getElementById("toolAsk");_ta.value=b.textContent.trim();askEdited1140();_ta.focus();_ta.scrollIntoView({behavior:"smooth",block:"center"});/*kiemKhach1634: chip ghi vao nhap, khong gui ngay*/
    });
   });
   document.getElementById("toolAsk").addEventListener("input",askEdited1140);/*kiemKhach1140*/
   document.getElementById("toolAskBtn").addEventListener("click",askFlow);
   try{/*kiemKhach1508: chi khoi phuc cau hoi cho cua dung cong cu nay*/
    var pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");
    if(pd&&pd.kind===kind&&pd.q&&Date.now()-pd.ts<86400000)document.getElementById("toolAsk").value=pd.q;
   }catch(e){}
  }
  function askFlow(){
   if(fuBusy||askBusy1543)return;/*kiemKhach1543: bam hoi them hai lan khong xem so du chong nhau*/
   var ta=document.getElementById("toolAsk"),q=ta.value.trim();
   var box=document.getElementById("toolFuBox");confirmQ=null;
   if(dhCrisis1140(q)){/*kiemKhach1140: khung hoang truoc cau ngan, khong bao oan tu van/tu hai nam*/
    hideReading1412();/*kiemKhach1412*/box.innerHTML='<div class="palmLogin"><p>Thầy ở đây với con. Xin con gọi cấp cứu ngay, hoặc gọi một người thân tới bên con lúc này nhé. Con không phải chịu một mình. Phần này miễn phí, không trừ điểm.</p><a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;margin-top:12px;padding:12px">Con gọi cấp cứu 115 ngay nhé</a></div>';/*kiemKhach2329*/
    box.scrollIntoView({behavior:"smooth",block:"center"});return;
   }
   if(_worldTR==="zh"?q.replace(/\s+/g,"").length<6:q.split(/\s+/).filter(Boolean).length<4){/*tach3TheGioi2212*/
    box.innerHTML='<p id="palmMsg">'+(q?"Con viết thêm một chút nữa giúp thầy nhé: điều gì đang làm con băn khoăn nhất. Con viết đủ một câu ngắn là thầy trả lời đúng việc của con được.":"Con viết câu hỏi giúp thầy nhé.")+'</p>';
    ta.style.setProperty("border","3px solid #A33E22","important");ta.setAttribute("aria-invalid","true");
    ta.focus({preventScroll:true});ta.scrollIntoView({behavior:"smooth",block:"center"});return;
   }
   ta.style.removeProperty("border");ta.removeAttribute("aria-invalid");
   if(!token()){loginBox(q,box);return;}
   askBusy1543=true;askCheckingQ1543=q;var _tok1952=token();/*kiemKhach1952: chup phien luc xem so du*/var _seq1543=++askSeq1543;var _btn1543=document.getElementById("toolAskBtn");if(_btn1543)_btn1543.disabled=true;/*kiemKhach1543*/
   box.innerHTML='<p class="palmNote">Thầy đang xem điểm của con…</p>';
   var _cm1328=new AbortController();var _tm1328=setTimeout(function(){_cm1328.abort();},10000);/*kiemKhach1328*/
   fetch(API+"/me",{signal:_cm1328.signal,headers:{"Authorization":"Bearer "+_tok1952}})/*kiemKhach1952*/
   .then(function(r){clearTimeout(_tm1328);return r.json();})
   .then(function(d){
    askBusy1543=false;askCheckingQ1543=null;if(_btn1543)_btn1543.disabled=false;/*kiemKhach1543*/
    if(token()!==_tok1952){confirmQ=null;box.innerHTML='<p class="palmNote">Tài khoản của con vừa đổi nên thầy đã bỏ hộp xác nhận của lượt trước, chưa trừ điểm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận theo tài khoản hiện tại nhé.</p>';return;}/*kiemKhach1952*/
    if(_seq1543!==askSeq1543){box.innerHTML='<p class="palmNote">Con vừa sửa câu hỏi nên thầy đã bỏ hộp xác nhận cũ. Con bấm Hỏi thầy thêm để thầy xác nhận đúng câu mới, chưa trừ điểm đâu.</p>';return;}/*kiemKhach1543*/
    if(!d||!d.ok||!d.user){loginBox(q,box);return;}
    var bal=d.user.points;if(typeof bal!=="number"||!isFinite(bal)||bal<0){box.innerHTML='<p id="palmMsg">Thầy chưa xem được điểm của con, chưa trừ điểm đâu. Con thử lại giúp thầy nhé.</p>';return;}/*kiemKhach1412: so du sai kieu khong dua vao hop xac nhan*/
    if(bal<10){
     box.innerHTML='<div class="palmLogin"><p>Con đang còn '+bal+' điểm, chưa đủ một lượt hỏi thêm 10 điểm. Con vào mục Điểm nhận điểm miễn phí mỗi ngày nhé. Câu hỏi của con thầy giữ nguyên.</p><a href="'+_wprefixTR+'diem.html">Nhận điểm miễn phí</a></div>';
     box.scrollIntoView({behavior:"smooth",block:"center"});return;
    }
    box.innerHTML='<div class="palmLogin"><p><b>'+esc(q)+'</b></p>'
     +'<p>Lượt này trừ 10 điểm. Con đang còn '+bal+' điểm, gửi xong con còn '+(bal-10)+' điểm.</p>'
     +'<button class="palmBtn" id="toolSend" type="button">Gửi hỏi thầy</button>'
     +'<button class="palmBtn palmBtn2" id="toolEdit" type="button" style="margin-top:10px">Sửa câu hỏi</button>'
     +'<p class="palmNote">Chưa bấm Gửi là chưa trừ điểm.</p></div>';
    confirmQ=q;confirmTok2055=_tok1952;/*kiemKhach1140 kiemKhach2055*/box.scrollIntoView({behavior:"smooth",block:"center"});
    document.getElementById("toolEdit").addEventListener("click",function(){
     confirmQ=null;confirmTok2055=null;box.innerHTML="";var a=document.getElementById("toolAsk");/*kiemKhach2055*/
     a.focus();a.scrollIntoView({behavior:"smooth",block:"center"});
    });
    document.getElementById("toolSend").addEventListener("click",function(){sendAsk(q,_tok1952);});/*kiemKhach1952*/
   })
   .catch(function(){clearTimeout(_tm1328);askBusy1543=false;askCheckingQ1543=null;if(_btn1543)_btn1543.disabled=false;/*kiemKhach1543*/
    if(token()!==_tok1952){confirmQ=null;box.innerHTML='<p class="palmNote">Tài khoản của con vừa đổi nên thầy đã bỏ hộp xác nhận của lượt trước, chưa trừ điểm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận theo tài khoản hiện tại nhé.</p>';return;}/*kiemKhach1952*/
    if(_seq1543!==askSeq1543){box.innerHTML='<p class="palmNote">Con vừa sửa câu hỏi nên thầy đã bỏ hộp xác nhận cũ. Con bấm Hỏi thầy thêm để thầy xác nhận đúng câu mới, chưa trừ điểm đâu.</p>';return;}/*kiemKhach1543*/
    box.innerHTML='<p id="palmMsg">Thầy chưa xem được điểm của con, chưa trừ điểm đâu. Con thử lại giúp thầy nhé.</p>';
   });
  }
  function sendAsk(q,_tok1952){
   if(fuBusy)return;
   var _tokSend1952=_tok1952||token();
   if(token()!==_tokSend1952){confirmQ=null;document.getElementById("toolFuBox").innerHTML='<p class="palmNote">Tài khoản của con vừa đổi nên thầy chưa gửi câu này, chưa trừ điểm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận theo tài khoản hiện tại nhé.</p>';return;}/*kiemKhach1952*/
   fuBusy=true;
   if(fuRef&&(fuRefQ!==q||fuTok2055!==_tokSend1952))fuRef=null;/*kiemKhach2055: ma luot khong dung lai xuyen tai khoan*/
   if(!fuRef){fuRefQ=q;fuTok2055=_tokSend1952;fuRef=kind+"-"/*kiemKhach2055*/+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);}
   var box=document.getElementById("toolFuBox");
   box.innerHTML='<p class="palmNote">Thầy đang nghĩ cho con…</p>';
   var hist=[{role:"user",text:opts.contextText||"Con vừa nhờ thầy xem giúp con."},
    {role:"model",text:readingText()},{role:"user",text:q}];
   var _ca1328=new AbortController();var _ta1328=setTimeout(function(){_ca1328.abort();},35000);/*kiemKhach1328: hoi them cho 35s, thu lai cung ma*/
   fetch(API+"/agent",{method:"POST",signal:_ca1328.signal,
    headers:{"Content-Type":"application/json","Authorization":"Bearer "+_tokSend1952},/*kiemKhach1952*/
    body:JSON.stringify({history:hist,followupRef:fuRef,lang:_serverLangTR})/*tach3TheGioi2212*/})
   .then(function(r){clearTimeout(_ta1328);return r.json().then(function(d){return{s:r.status,d:d};});})
   .then(function(x){
    fuBusy=false;
    if(token()!==_tokSend1952){confirmQ=null;box.innerHTML='<p class="palmNote">Tài khoản của con vừa đổi nên thầy không hiện câu trả lời của lượt trước ở đây. Con đăng nhập lại đúng tài khoản vừa hỏi rồi bấm Hỏi thầy thêm cùng câu này, thầy giữ nguyên mã lượt nên không trừ điểm hai lần.</p>';return;}/*kiemKhach1952: giu fuRef*/
    var _txt1543=(x.d&&x.d.ok&&typeof x.d.text==="string")?banCleanClient(x.d.text):"";/*kiemKhach1543: bai rong/sai kieu khong hien nhu loi thay, giu ma thu lai khong tru trung*/
    if(_txt1543){
     var charged=(x.d.charged===true||(typeof x.d.charged==="number"&&x.d.charged>0));/*kiemKhach1543*/
     box.innerHTML='<div class="palmAns">'
      +_txt1543.split(/\n+/).filter(Boolean).map(function(y){ /* qt73bh kiemKhach1543 */
        return"<p>"+esc(y)+"</p>";}).join("")
      +'<p class="palmNote">'+(charged?"Đã trừ 10 điểm."+((typeof x.d.balance==="number"&&isFinite(x.d.balance)&&x.d.balance>=0)?" Con còn "+x.d.balance+" điểm.":"")/*kiemKhach1412 kiemKhach1543*/
        :"Lượt này không trừ thêm điểm."+((typeof x.d.balance==="number"&&isFinite(x.d.balance)&&x.d.balance>=0)?" Con còn "+x.d.balance+" điểm.":"")/*kiemKhach1543*/)+"</p></div>";/*kiemKhach1412*/
     fuRef=null;fuTok2055=null;confirmQ=null;confirmTok2055=null;var _ta1952=document.getElementById("toolAsk");/*kiemKhach2055*/if(_ta1952&&_ta1952.value.trim()===q)_ta1952.value="";/*kiemKhach1952*/
     try{var _pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");
      if(_pd&&_pd.kind===kind)localStorage.removeItem("dhtl_fu_pending");}catch(e){}/*kiemKhach1140*/
     box.scrollIntoView({behavior:"smooth",block:"start"});return;
    }
    if(x.s===401){loginBox(q,box);return;}
    if(x.d&&x.d.error==="insufficient"){
     box.innerHTML='<div class="palmLogin"><p>'+((typeof x.d.balance==="number"&&isFinite(x.d.balance)&&x.d.balance>=0)?"Con đang còn "+x.d.balance+" điểm, chưa đủ một lượt hỏi thêm."/*kiemKhach1543*/:"Con chưa đủ điểm cho một lượt hỏi thêm.")+' Con vào mục Điểm nhận điểm miễn phí nhé.</p><a href="'+_wprefixTR+'diem.html">Nhận điểm miễn phí</a></div>';return;/*kiemKhach1412*/
    }
    box.innerHTML='<p id="palmMsg">Thầy đang bận xem cho nhiều người con ạ. Con chờ ít phút rồi bấm Hỏi thầy thêm lại giúp thầy nhé, thử lại cùng lượt này không trừ điểm hai lần.</p>';/*fixToanBo2121*/
   })
   .catch(function(){clearTimeout(_ta1328);
    fuBusy=false;
    if(token()!==_tokSend1952){confirmQ=null;box.innerHTML='<p class="palmNote">Tài khoản của con vừa đổi nên thầy không hiện kết quả của lượt trước ở đây. Con đăng nhập lại đúng tài khoản vừa hỏi rồi bấm Hỏi thầy thêm cùng câu này, thầy giữ nguyên mã lượt nên không trừ điểm hai lần.</p>';return;}/*kiemKhach1952*/
    box.innerHTML='<p id="palmMsg">Thầy đang bận xem cho nhiều người con ạ. Con chờ ít phút rồi bấm Hỏi thầy thêm lại giúp thầy nhé, thử lại cùng lượt này không trừ điểm hai lần.</p>';/*fixToanBo2121*/
   });
  }
  return{render:render};
 }
};
})();
