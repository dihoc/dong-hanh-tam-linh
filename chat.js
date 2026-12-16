/* Trang chủ một ô chat (thầy lệnh 16/12/2026 11:19).
   Khách chỉ thấy một ô trò chuyện phía trên. Khách gõ nhu cầu bằng lời của
   mình, hệ thống tự hiểu, hỏi thêm từng bước điều còn thiếu (ví dụ muốn lá
   số thì hỏi ngày sinh, khoảng giờ sinh, nam hay nữ), rồi lấy dữ liệu từ
   các máy luận phía dưới trả kết quả ngay trong cuộc trò chuyện.
   Các mục phía dưới vẫn nằm trong trang làm máy luận, không xoá tính năng.
   Bấm liên kết tới một mục (tài khoản, điểm, chia sẻ...) thì mục đó tự mở. */
(function(){
"use strict";
var main=document.getElementById("noi-dung");
if(!main||document.getElementById("chatBox"))return;

function esc(s){return String(s==null?"":s).replace(/[&<>\"]/g,function(c){
 return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function $(id){return document.getElementById(id)}
function setVal(id,v){var e=$(id);if(e&&v!=null)e.value=v}
function grab(id){var e=$(id);return e?e.innerHTML:""}
function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}

/* ---------- dựng khung chat ---------- */
var box=document.createElement("section");
box.id="chatBox";
box.setAttribute("aria-label","Trò chuyện cùng Đồng Hành Tâm Linh");
box.innerHTML=
 '<div class="chatHead"><h1>Có điều gì đang làm bạn băn khoăn?</h1>'+
 '<p>Bạn hãy kể ra những điều trong lòng nhé. Bạn muốn xem lá số, hỏi một việc, '+
 'rút bài hay xem số điện thoại, bạn cứ gõ ra đây. Bạn muốn xem bàn tay hay khuôn mặt, '+
 'bạn chạm nút Gửi ảnh bên dưới nhé.</p></div>'+
 '<div id="chatLog" aria-live="polite"></div>'+
 '<form id="chatForm"><label class="sr-only" for="chatInput" style="position:absolute;left:-9999px">'+
 'Bạn hãy kể ra những điều trong lòng</label>'+
 '<textarea id="chatInput" rows="1" placeholder="Bạn hãy kể ở đây nhé, ví dụ: Mình muốn xem lá số của mình"></textarea>'+
 '<button id="chatSend" type="submit">Gửi</button></form>'+
 '<p class="note" style="text-align:center;font-size:15px;color:#5a6076">Phần chính bạn đọc miễn phí, '+
 'bạn không cần đăng ký đâu. Điều bạn kể lưu trên máy của bạn thôi. '+
 'Nếu lòng bạn đang rất nặng, bạn hãy gọi <a href="tel:115">cấp cứu 115</a> ngay nhé.</p>';
main.insertBefore(box,main.firstChild);
document.body.classList.add("chatOnly");

var log=$("chatLog"),input=$("chatInput"),form=$("chatForm");
function scrollChat(el){
 var hdr=document.querySelector("header.site");
 var y=(el||box).getBoundingClientRect().top+window.scrollY-((hdr?hdr.offsetHeight:0)+10);
 window.scrollTo({top:Math.max(0,y),behavior:"smooth"});
}
function addMsg(html,me,src){
 var d=document.createElement("div");
 d.className="chatMsg"+(me?" me":"");
 if(src)d.dataset.src=src;
 d.innerHTML=html;
 log.appendChild(d);
 scrollChat(d);
 return d;
}
function addText(text,me){return addMsg("<p>"+esc(text)+"</p>",me)}
function addChips(items){
 /* items: [nhãn] hoặc [nhãn, giá trị gửi] */
 var wrap=document.createElement("div");
 wrap.className="chatChips";
 items.forEach(function(it){
  var label=Array.isArray(it)?it[0]:it;
  var val=Array.isArray(it)?it[1]:it;
  var b=document.createElement("button");
  b.type="button";b.textContent=label;b.dataset.val=val;
  b.addEventListener("click",function(){
   wrap.remove();
   send(label,val);
  });
  wrap.appendChild(b);
 });
 log.appendChild(wrap);
 scrollChat(wrap);
 return wrap;
}
var START_CHIPS=[
 "Mình muốn xem lá số của mình",
 "Hôm nay của mình sẽ như thế nào?",
 "Mình có nên nhận công việc mới này không?",
 "Chuyện tình cảm của mình sắp tới ra sao?",
 "Mình muốn rút 3 lá Tarot",
 "Số điện thoại của mình có hợp với mình không?",
 "Mình muốn gửi ảnh bàn tay hoặc khuôn mặt"
];
function greet(){
 var g=addMsg("<p>Chào con thân mến, mình ở đây lắng nghe bạn. Bạn hãy kể ra những điều trong lòng nhé.</p>"+
  "<p>Bạn muốn xem điều gì, bạn cứ gõ ra đây. Mình cần thêm điều gì, mình sẽ hỏi bạn từng bước một.</p>");
 g.classList.add("chatGreet");
 addChips(START_CHIPS).classList.add("startChips");
}
/* Bớt rối (thầy phê 16/12/2026 12:30): mục phụ chuyển vào Menu để
   đầu trang và chân trang gọn, khách chỉ thấy một ô chat. */
(function(){
 var menu=document.getElementById("siteMenu");
 if(!menu||menu.querySelector(".chatMenuExtra"))return;
 var extra=[["Chữ to hơn",null],["Riêng tư","chinh-sach-rieng-tu.html"],
  ["Điều khoản","dieu-khoan.html"],["Hoàn tiền","hoan-tien.html"],
  ["Giới thiệu","gioi-thieu.html"]];
 extra.forEach(function(it){
  var a=document.createElement("a");
  a.className="chatMenuExtra";a.textContent=it[0];
  if(it[1])a.href=it[1];
  else{a.href="#";a.addEventListener("click",function(e){
   e.preventDefault();if(window.toggleFont)toggleFont();});}
  menu.appendChild(a);
 });
})();

/* ---------- mở một mục phía dưới khi khách bấm liên kết ---------- */
function reveal(hash){
 if(!hash||hash.length<2)return false;
 var el;
 try{el=document.querySelector(hash)}catch(e){return false}
 if(!el||box.contains(el))return false;
 /* các neo của ô chat: ở lại trò chuyện */
 if(hash==="#hoi"){scrollChat(box);input.focus();return true}
 if(hash==="#nen-tang"){startTuVi("");scrollChat(box);return true}
 var node=el;
 while(node&&node.parentNode!==main)node=node.parentNode;
 if(!node)return false;
 main.querySelectorAll(".chatShow").forEach(function(x){x.classList.remove("chatShow")});
 node.classList.add("chatShow");
 if(node.tagName==="DETAILS")node.open=true;
 var inner=el.closest?el.closest("details"):null;
 if(inner)inner.open=true;
 if(!node.querySelector(".chatBack")){
  var back=document.createElement("button");
  back.type="button";back.className="chatBack";
  back.textContent="← Mình quay lại trò chuyện nhé";
  back.addEventListener("click",function(){
   node.classList.remove("chatShow");
   scrollChat(box);input.focus();
  });
  node.insertBefore(back,node.firstChild);
 }
 setTimeout(function(){scrollChat(el)},60);
 return true;
}
document.addEventListener("click",function(e){
 var a=e.target.closest?e.target.closest('a[href^="#"]'):null;
 if(!a)return;
 var hash=a.getAttribute("href");
 if(hash==="#noi-dung")return;
 if(reveal(hash)){
  e.preventDefault();
  if(location.hash!==hash)history.pushState(null,"",hash);
 }
});
window.addEventListener("hashchange",function(){reveal(location.hash)});

/* nút trong kết quả chép vào chat (mở phần sâu, xem lĩnh vực...) bấm xong
   thì làm mới bong bóng từ máy luận phía dưới */
/* Không chép đè bong bóng sau khi bấm nút trong kết quả: bản chép trong chat
   là nơi khách mở phần sâu/xem lĩnh vực, chép đè từ bản gốc phía dưới sẽ
   hoàn tác phần đã trừ điểm (lỗi thầy phê 16/12/2026). Chỉ đồng bộ lá số
   khi khách vừa mở khoá trọn đời để hiện nút lĩnh vực. */
log.addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("button"):null;
 if(!b)return;
 var msg=b.closest(".chatMsg");
 if(!msg||msg.dataset.src!=="baseOut")return;
 if(!/unlockChart/.test(b.getAttribute("onclick")||""))return;
 setTimeout(function(){
  var fresh=grab("baseOut");
  if(fresh)msg.innerHTML=cleanBase(fresh);
 },350);
});

/* ---------- đọc ngày sinh, dãy số trong câu khách gõ ---------- */
function dobsIn(text){
 var out=[],re=/\d{4}[\/\-. ]\d{1,2}[\/\-. ]\d{1,2}|\d{1,2}[\/\-. ]\d{1,2}[\/\-. ](?:\d{4}|\d{2})|(?:^|\D)(\d{8})(?!\d)/g,m;
 while((m=re.exec(String(text||"")))){
  var cand=m[1]||m[0];
  var p=(window.DHTL_BASE&&DHTL_BASE.parseDob)?DHTL_BASE.parseDob(cand)
        :(typeof parseDob==="function"?parseDob(cand):null);
  if(p)out.push(String(p.d).padStart(2,"0")+"/"+String(p.mo).padStart(2,"0")+"/"+p.y);
 }
 return out;
}
function parseOneDob(text){
 var d=dobsIn(text);
 return d.length?d[0]:null;
}
var HOURS=[
 ["Khoảng 11 giờ đêm – 1 giờ sáng","1"],["Khoảng 1 – 3 giờ sáng","2"],
 ["Khoảng 3 – 5 giờ sáng","3"],["Khoảng 5 – 7 giờ sáng","4"],
 ["Khoảng 7 – 9 giờ sáng","5"],["Khoảng 9 – 11 giờ trưa","6"],
 ["Khoảng 11 giờ trưa – 1 giờ chiều","7"],["Khoảng 1 – 3 giờ chiều","8"],
 ["Khoảng 3 – 5 giờ chiều","9"],["Khoảng 5 – 7 giờ tối","10"],
 ["Khoảng 7 – 9 giờ tối","11"],["Khoảng 9 – 11 giờ đêm","12"],
 ["Mình không nhớ rõ","0"]
];

/* ---------- trạng thái hỏi từng bước ---------- */
var flow=null; /* {kind, step, data} */
function endFlow(){flow=null}
function askDob(extra){
 addMsg("<p>"+(extra||"Bạn sinh ngày nào vậy?")+
  " Bạn ghi ví dụ <b>26/02/1987</b> nhé, hoặc bạn gõ liền <b>26021987</b> cũng được.</p>");
}
function cleanBase(html){
 var t=document.createElement("div");t.innerHTML=html;
 t.querySelectorAll(".elRow").forEach(function(x){x.remove()});
 var ps=t.querySelectorAll("p");
 if(ps.length&&ps[ps.length-1].querySelector('a[href="#hoi"]'))ps[ps.length-1].remove();
 return t.innerHTML;
}
function finishTuVi(){
 var d=flow.data;endFlow();
 setVal("baseName",d.name||"");
 setVal("baseDob",d.dob);
 setVal("baseHour",d.hour||"");
 setVal("baseGender",d.gender||"");
 addMsg("<p>Cảm ơn bạn nhiều nhé. Mình dựng lá số cho bạn ngay đây.</p>");
 if(typeof saveBaseProfile==="function")saveBaseProfile();
 var html=cleanBase(grab("baseOut"));
 if(html)addMsg(html,false,"baseOut");
 addMsg("<p>Bạn muốn mình xem tiếp điều gì trong lá số của bạn không? "+
  "Bạn cứ gõ ra đây nhé, ví dụ: <b>Năm nay công việc của mình ra sao?</b></p>");
 addChips(["Trên lá số, năm nay của mình ra sao?","Trên lá số, công việc của mình sắp tới thế nào?",
  "Trên lá số, chuyện tình cảm của mình ra sao?","Mình muốn hỏi một điều khác"]);
}
function startTuVi(text){
 var dob=parseOneDob(text);
 var saved=(window.DHTL_BASE&&DHTL_BASE.loadProfile)?DHTL_BASE.loadProfile():null;
 flow={kind:"tuvi",step:"dob",data:{}};
 if(dob){flow.data.dob=dob;flow.step="hour";
  addMsg("<p>Được rồi bạn ạ. Mình xem lá số cho bạn nhé. Bạn sinh vào khoảng giờ nào vậy? "+
   "Không nhớ cũng không sao đâu, có giờ thì mình hiểu bạn rõ hơn.</p>");
  addChips(HOURS);return;
 }
 if(saved&&saved.dob){
  flow.step="savedDob";
  addMsg("<p>Được rồi bạn ạ. Mình còn nhớ ngày sinh bạn đã kể là <b>"+esc(saved.dob)+
   "</b>. Mình xem theo ngày này cho bạn nhé?</p>");
  addChips([["Đúng rồi, bạn xem giúp mình nhé","saved"],["Mình muốn dùng ngày sinh khác","new"]]);
  return;
 }
 addMsg("<p>Được rồi bạn ạ. Mình xem lá số cho bạn nhé. Mình hỏi bạn vài điều nhỏ trước đã.</p>");
 askDob();
}
function tuViStep(text,val){
 var d=flow.data;
 if(flow.step==="savedDob"){
  var saved=DHTL_BASE.loadProfile();
  if(val==="saved"&&saved){
   d.dob=saved.dob;d.hour=saved.hourChi||"";d.gender=saved.gender||"";d.name=saved.name||"";
   finishTuVi();return;
  }
  flow.step="dob";askDob();return;
 }
 if(flow.step==="dob"){
  var dob=parseOneDob(text);
  if(!dob){addMsg("<p>Mình chưa đọc được ngày sinh của bạn. Bạn ghi lại giúp mình nhé, "+
   "ví dụ <b>26/02/1987</b> hoặc gõ liền <b>26021987</b>.</p>");return}
  d.dob=dob;flow.step="hour";
  addMsg("<p>Cảm ơn bạn nhé. Bạn sinh vào khoảng giờ nào vậy? "+
   "Không nhớ cũng không sao đâu, có giờ thì mình hiểu bạn rõ hơn.</p>");
  addChips(HOURS);return;
 }
 if(flow.step==="hour"){
  d.hour=(val&&/^\d+$/.test(val)&&val!=="0")?val:"";
  flow.step="gender";
  addMsg("<p>Bạn là nam hay nữ vậy? Có thêm điều này, mình xem rõ từng khoảng mười năm của bạn hơn. "+
   "Bạn chưa muốn chia sẻ cũng không sao đâu.</p>");
  addChips([["Mình là nam","nam"],["Mình là nữ","nu"],["Mình chưa muốn chia sẻ","skip"]]);
  return;
 }
 if(flow.step==="gender"){
  d.gender=(val==="nam"||val==="nu")?val:"";
  finishTuVi();return;
 }
}

/* ---------- các cách xem khác ---------- */
function moveDeepBox(th){
 if(!th)return;
 var boxes=th.querySelectorAll(".deepBox");
 var db=boxes.length?boxes[boxes.length-1]:null;
 if(!db)return;
 var wrap=document.createElement("div");wrap.className="chatMsg";
 wrap.appendChild(db);log.appendChild(wrap);scrollChat(wrap);
}
function runCore(text){
 setVal("q",text);
 if(typeof mode==="function")mode("none");
 if(typeof cast==="function")cast();
 var th=$("thread");
 var turns=th?th.querySelectorAll(".bubbleA"):[];
 var last=turns.length?turns[turns.length-1]:null;
 if(last)addMsg(last.innerHTML);
 else addMsg("<p>Mình nghe rồi đây. Bạn kể rõ thêm một chút điều đang băn khoăn nhé, mình xem cùng bạn ngay.</p>");
 moveDeepBox(th);
 addChips([["Mình muốn hỏi tiếp việc này (10 điểm)","follow"],
  "Mình muốn xem lá số của mình","Mình muốn hỏi một điều khác"]);
}
function runFollow(text){
 setVal("fq",text);
 if(typeof askFollow==="function")askFollow();
 var th=$("thread");
 var turns=th?th.querySelectorAll(".bubbleA"):[];
 var last=turns.length?turns[turns.length-1]:null;
 if(last)addMsg(last.innerHTML);
 moveDeepBox(th);
 addChips([["Mình muốn hỏi tiếp việc này (10 điểm)","follow"],
  "Mình muốn hỏi một điều khác"]);
}
function runTarot(q){
 setVal("tarotQ",q||"");
 if(typeof drawTarot==="function")drawTarot();
 var html=grab("tarotOut");
 if(html)addMsg(html,false,"tarotOut");
 addChips(["Mình muốn xem lá số của mình","Mình muốn hỏi một điều khác"]);
}
function runNumerology(dob){
 setVal("numDob",dob);
 if(typeof doNumerology==="function")doNumerology();
 var html=grab("numOut");
 if(html)addMsg(html,false,"numOut");
 addChips(["Mình muốn xem lá số của mình","Mình muốn hỏi một điều khác"]);
}
function runSim(num){
 setVal("simNum",num);
 if(typeof doSim==="function")doSim();
 var html=grab("simOut");
 if(html)addMsg(html,false,"simOut");
 addChips(["Mình muốn xem lá số của mình","Mình muốn hỏi một điều khác"]);
}
function finishHop(){
 var d=flow.data;endFlow();
 var a=DHTL_BASE.compute({dob:d.dob1}),b=DHTL_BASE.compute({dob:d.dob2});
 var txt=(a&&b)?DHTL_BASE.coupleReading(a,b):"";
 addMsg("<p>"+esc(txt||"Mình chưa xem được hai ngày sinh này. Bạn kiểm tra lại giúp mình nhé.")+"</p>");
 addChips(["Mình muốn xem lá số của mình","Mình muốn hỏi một điều khác"]);
}

/* ---------- hiểu nhu cầu khách gõ ---------- */
function handle(text,val){
 var t=norm(text);

 if(typeof crisisText==="function"&&crisisText(text)){
  endFlow();
  addMsg("<p>"+esc(crisisReply())+"</p><p><a href=\"tel:115\">Bạn gọi cấp cứu 115 ngay nhé</a></p>");
  return;
 }
 if(/^(thoi|huy|huy|dung lai|minh muon hoi mot dieu khac|hoi dieu khac)/.test(t)){
  endFlow();
  addMsg("<p>Được rồi bạn ạ. Bạn hãy kể ra những điều trong lòng nhé, mình nghe đây.</p>");
  addChips(START_CHIPS);
  return;
 }
 if(flow&&/tarot|rut bai|la so|tu vi|than so|hop tuoi|nhat ky|chi tay|nhan tuong/.test(t)){
  /* khách đổi ý giữa chừng: bỏ luồng cũ, hiểu nhu cầu mới */
  var kindMap={tarot:/tarot|rut bai/,tuvi:/la so|tu vi/,num:/than so/,hop:/hop tuoi/,journal:/nhat ky/};
  var same=kindMap[flow.kind]&&kindMap[flow.kind].test(t);
  if(!same&&flow.kind!=="follow")endFlow();
 }
 if(flow){
  if(flow.kind==="tuvi"){tuViStep(text,val);return}
  if(flow.kind==="num"){
   var dob=parseOneDob(text);
   if(!dob){askDob("Mình chưa đọc được ngày sinh của bạn.");return}
   endFlow();runNumerology(dob);return;
  }
  if(flow.kind==="sim"){
   var digits=text.replace(/\D/g,"");
   if(digits.length<7){
    addMsg("<p>Bạn ghi giúp mình dãy số đầy đủ nhé, ví dụ <b>0900 000 000</b>.</p>");return;
   }
   endFlow();runSim(digits);return;
  }
  if(flow.kind==="tarot"){endFlow();runTarot(text);return}
  if(flow.kind==="hop"){
   var d2=parseOneDob(text);
   if(!d2){askDob("Mình chưa đọc được ngày sinh này.");return}
   if(flow.step==="dob1"){
    flow.data.dob1=d2;flow.step="dob2";
    askDob("Cảm ơn bạn nhé. Còn người kia sinh ngày nào vậy?");
    return;
   }
   flow.data.dob2=d2;finishHop();return;
  }
  if(flow.kind==="journal"){
   endFlow();
   setVal("jText",text);
   if(typeof saveJournal==="function")saveJournal();
   addMsg("<p>Mình giữ lại dòng này cho bạn rồi nhé. Dòng này chỉ nằm trên máy của bạn thôi. "+
    "Ngày mai bạn quay lại, mình cùng nhìn lại xem lòng bạn đã nhẹ hơn chưa.</p>");
   addChips(START_CHIPS);
   return;
  }
  if(flow.kind==="follow"){endFlow();runFollow(text);return}
 }
 if(val==="follow"){
  flow={kind:"follow",step:"q",data:{}};
  addMsg("<p>Được rồi bạn ạ. Bạn hỏi tiếp điều gì trong việc này vậy? "+
   "Mỗi câu hỏi tiếp là 10 điểm, mình nói rõ trước để bạn yên tâm nhé.</p>");
  return;
 }

 /* tài khoản, điểm, nạp điểm, chia sẻ, bài viết: mở đúng mục phía dưới */
 if(/dang nhap|dang ky|tai khoan|mat khau/.test(t)){
  addMsg("<p>Bạn vào trang tài khoản riêng này nhé: <a href=\"tai-khoan.html\">Đăng nhập / Đăng ký</a>. "+
   "Bạn tạo tài khoản bằng email thì điểm đã mua không bị mất đâu. Trang chủ này mình chỉ để trò chuyện cùng bạn thôi.</p>");
  return;
 }
 if(/nap diem|nap tien|thanh toan|mua diem/.test(t)){
  addMsg("<p>Bạn nạp điểm ở trang này nhé: <a href=\"thanh-toan.html\">Nạp điểm đồng hành</a>. "+
   "Gói đầu 19.000đ được 200 điểm. Mình không tự trừ tiền của bạn đâu.</p>");
  return;
 }
 if(/diem cua minh|vi diem|bao nhieu diem|diem danh/.test(t)){
  if(/diem danh/.test(t)){addMsg("<p>Mình mở phần điểm danh cho bạn ngay phía dưới nhé. Mỗi ngày bạn điểm danh, mình tặng bạn 10 điểm.</p>");reveal("#gia");return}
  addMsg("<p>Bạn xem ví điểm của mình ở trang tài khoản riêng nhé: <a href=\"tai-khoan.html\">Tài khoản của bạn</a>.</p>");
  return;
 }
 if(/chia se|moi ban|link moi|facebook|tiktok|youtube/.test(t)){
  addMsg("<p>Mình mở phần chia sẻ cho bạn ngay phía dưới nhé. "+
   "Bạn chia sẻ lên Facebook được tặng 10 điểm, đăng video TikTok hay YouTube được tặng 30 điểm, "+
   "mời bạn bè xem thử lần đầu được tặng thêm 10 điểm.</p>");
  reveal("#chia-se");return;
 }
 if(/bai viet|doc bai/.test(t)){
  addMsg("<p>Mời bạn đọc vài bài viết cho lòng nhẹ hơn nhé: "+
   "<a href=\"baiviet/\">Bài viết của Đồng Hành Tâm Linh</a>.</p>");
  return;
 }
 if(/nhat ky|ghi lai hom nay/.test(t)){
  flow={kind:"journal",step:"text",data:{}};
  addMsg("<p>Bạn ghi một dòng về hôm nay của mình nhé. Ngắn thôi cũng được, mình giữ lại cho bạn.</p>");
  return;
 }
 if(/buoi sang|chao buoi sang|hom nay cua minh/.test(t)&&!/the nao|ra sao|se/.test(t)){
  addMsg("<p>Mình mở lời chào buổi sáng cho bạn ngay phía dưới nhé.</p>");
  reveal("#buoi-sang");return;
 }
 if(/cai app|cai ung dung|them vao man hinh/.test(t)){
  addMsg("<p>Bạn kéo xuống cuối trang, chạm dòng <b>Cài app về điện thoại</b> nhé. "+
   "Mình hướng dẫn bạn từng bước một, dễ lắm.</p>");
  return;
 }

 /* lá số và các cách xem */
 if(/la so|tu vi|bat tu|tu tru|ban do sao|cung menh|van menh|ca doi|tron doi/.test(t)){
  /* khách đã có lá số rồi mà hỏi một lĩnh vực cụ thể: đọc ngay từ lá số */
  var ds=(window.DHTL_BASE&&DHTL_BASE.loadDataset)?DHTL_BASE.loadDataset():null;
  if(ds&&/cong viec|tien|tinh cam|gia dinh|suc kho|nha cua|di xa|ban be|nam nay|thang nay|hom nay/.test(t)
     &&!/xem la so|lay la so|dung la so|la so cua minh$/.test(t)){
   if(DHTL_BASE.chartUnlocked&&!DHTL_BASE.chartUnlocked(ds)){
    addMsg("<p>Chào con thân mến, phần lĩnh vực này nằm trong lá số trọn đời của bạn. "+
     "Bạn mở một lần bằng 100 điểm rồi xem lại không trừ thêm nhé. "+
     "Khách mới mình tặng 100 điểm chào mừng, phần đầu bạn vẫn đọc miễn phí.</p>");
    startTuVi(text);return;
   }
   addMsg("<p>Chào con thân mến, "+esc(DHTL_BASE.chartReading(ds,text))+"</p>");
   addChips(["Năm nay của mình ra sao?","Mình muốn hỏi một điều khác"]);
   return;
  }
  startTuVi(text);return;
 }
 if(/hop tuoi|hop doi|hai tuoi|vo chong.*hop|nguoi yeu.*hop/.test(t)){
  var both=dobsIn(text);
  flow={kind:"hop",step:"dob1",data:{}};
  if(both.length>=2){flow.data.dob1=both[0];flow.data.dob2=both[1];finishHop();return}
  if(both.length===1){flow.data.dob1=both[0];flow.step="dob2";
   askDob("Cảm ơn bạn nhé. Còn người kia sinh ngày nào vậy?");return}
  addMsg("<p>Được rồi bạn ạ. Mình xem hai bạn hợp nhau ra sao nhé.</p>");
  askDob("Bạn sinh ngày nào vậy?");
  return;
 }
 if(/tarot|rut bai|la bai/.test(t)){
  var q=text.replace(/.*?(tarot|rút bài|lá bài)/i,"").replace(/^[\s:,-]+/,"").trim();
  if(q.length>=8){runTarot(text);return}
  flow={kind:"tarot",step:"q",data:{}};
  addMsg("<p>Được rồi bạn ạ. Mình rút 3 lá cho bạn nhé. "+
   "Bạn đang băn khoăn điều gì vậy? Bạn kể ngắn gọn thôi cũng được.</p>");
  return;
 }
 if(/than so|con so duong doi|so chu dao/.test(t)){
  var nd=parseOneDob(text);
  if(nd){runNumerology(nd);return}
  var saved2=(window.DHTL_BASE&&DHTL_BASE.loadProfile)?DHTL_BASE.loadProfile():null;
  if(saved2&&saved2.dob){runNumerology(saved2.dob);return}
  flow={kind:"num",step:"dob",data:{}};
  addMsg("<p>Được rồi bạn ạ. Mình xem con số đường đời của bạn nhé.</p>");
  askDob();
  return;
 }
 if(/so dien thoai|bien so|sim|so nha/.test(t)){
  var digits2=text.replace(/\D/g,"");
  if(digits2.length>=7){runSim(digits2);return}
  flow={kind:"sim",step:"num",data:{}};
  addMsg("<p>Được rồi bạn ạ. Bạn ghi dãy số của mình cho mình nhé, ví dụ <b>0900 000 000</b>.</p>");
  return;
 }
 if(/chi tay|ban tay|nhan tuong|tuong mat|khuon mat/.test(t)){
  addMsg("<p>Được rồi bạn ạ. Bạn chạm nút <b>Gửi ảnh</b> ngay bên dưới ô trò chuyện nhé. "+
   "Bạn chọn ảnh bàn tay hoặc khuôn mặt của mình, xem trước rồi chạm <b>Gửi ảnh</b> một lần nữa. "+
   "Ảnh chỉ ở trên máy của bạn, mình không gửi đi đâu.</p>");
  var photoBtn=document.getElementById("chatPhotoBtn");
  if(photoBtn)photoBtn.focus();
  return;
 }
 if(/jyotish|vastu/.test(t)){
  addMsg("<p>Cách xem này mình chưa mở bạn ạ, mình đang kiểm tra kỹ rồi mới mở cho bạn. "+
   "Hiện mình giúp bạn được bốn cách này nhé: hỏi một việc, xem lá số, rút Tarot, "+
   "xem con số đường đời và số điện thoại. Bạn muốn bắt đầu bằng điều nào?</p>");
  addChips(START_CHIPS);
  return;
 }

 /* còn lại: hỏi việc theo điều khách kể */
 runCore(text);
}

function send(text,val){
 text=String(text||"").trim();
 if(!text)return;
 addText(text,true);
 input.value="";
 input.style.height="auto";
 var typing=addMsg('<p class="chatTyping">Mình đang lắng nghe bạn đây…</p>');
 setTimeout(function(){
  typing.remove();
  try{handle(text,val)}
  catch(e){
   endFlow();
   addMsg("<p>Mình xin lỗi bạn nhé, mình vừa gặp một trục trặc nhỏ. "+
    "Bạn kể lại điều đang băn khoăn giúp mình nhé, mình xem cùng bạn ngay.</p>");
   addChips(START_CHIPS);
  }
  input.focus();
 },450);
}
form.addEventListener("submit",function(e){
 e.preventDefault();
 send(input.value);
});
input.addEventListener("keydown",function(e){
 if(e.key==="Enter"&&!e.shiftKey){
  e.preventDefault();
  send(input.value);
 }
});
input.addEventListener("input",function(){
 input.style.height="auto";
 input.style.height=Math.min(140,input.scrollHeight)+"px";
});

greet();
try{
 var hoi=new URLSearchParams(location.search).get("hoi");
 if(hoi){history.replaceState(null,"",location.pathname+location.hash);send(hoi);}
}catch(e){}
if(location.hash)reveal(location.hash);
window.DHTL_CHAT={send:send,reveal:reveal};
})();

/* Gửi ảnh bàn tay/khuôn mặt ngay trong ô chat (thầy lệnh 16/12/2026 11:21).
   Riêng tư: ảnh chỉ xem trước và đo sáng/nét ngay trên máy khách.
   Ảnh không được tải lên máy chủ, không lưu vào nhật ký hay tài khoản.
   Trung thực: trang chưa có mắt AI nhìn ảnh như chuyên gia, nên sau khi
   kiểm tra ảnh đủ sáng/rõ, mình hỏi bạn điều bạn tự nhìn thấy rồi gợi ý
   tham khảo từ chính lựa chọn của bạn. Không chẩn đoán sức khoẻ, tuổi thọ,
   hôn nhân, tài lộc; không chấm điểm hay xếp hạng ngoại hình. */
(function(){
"use strict";

function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>\"]/g,function(c){
 return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

var MAX_BYTES=12*1024*1024;
var pending=null; /* {file,url,quality} */
var flow=null;    /* {kind:'palm'|'face',step,answers:{},note} */

var READINGS={
 palm:{
  lines:{
   clear:"Đường chính trên tay bạn hiện rõ. Điều này thường gợi một nếp sống khá nhất quán: bạn đã chọn hướng nào thì hay đi tới nơi. Điểm cần giữ là đừng tự ép mình quá chặt khi hoàn cảnh đổi.",
   faint:"Đường chính trên tay bạn hiện nhẹ. Điều này thường gợi một người linh hoạt, dễ đổi cách làm khi thấy chưa hợp. Điểm cần giữ là chọn một việc nhỏ và làm đều, để lòng mình có một điểm tựa rõ.",
   mixed:"Đường chính trên tay bạn có đoạn rõ, đoạn nhẹ. Điều này thường gợi một chặng sống đang chuyển: điều cũ chưa hẳn rời đi, điều mới đang thành hình. Bạn cứ đi từng bước nhỏ, không cần quyết hết mọi việc trong một ngày."
  },
  fingers:{
   long:"Ngón tay bạn trông dài và thon. Trong cách xem truyền thống, nét này hay gắn với người thích suy nghĩ kỹ, để ý chi tiết và làm việc có chuẩn riêng.",
   balanced:"Ngón tay và lòng bàn tay bạn trông cân nhau. Nét này hay gắn với cách làm vừa nghĩ vừa làm, không quá vội mà cũng không chần chừ lâu.",
   short:"Ngón tay bạn trông gọn, lòng bàn tay đầy hơn. Nét này hay gắn với người thực tế, thích bắt tay làm và nhìn kết quả thật trước khi nói nhiều."
  },
  palm:{
   full:"Lòng bàn tay bạn trông đầy đặn. Cách xem truyền thống hay đọc nét này như sức bền và khả năng tự lo cho mình, miễn là bạn vẫn nghỉ ngơi đủ.",
   flat:"Lòng bàn tay bạn trông phẳng và gọn. Nét này hay gắn với người thích mọi việc rõ ràng, gọn gàng, không thích vòng vo.",
   soft:"Lòng bàn tay bạn trông mềm. Nét này hay gắn với người dễ cảm, dễ thương người khác. Bạn nhớ giữ ranh giới nhẹ nhàng cho mình nhé."
  },
  focus:{
   work:"Với công việc, bạn hợp nhất khi tự đặt một nhịp rõ: một mục tiêu chính, một việc nhỏ mỗi ngày, và một lúc nhìn lại cuối tuần.",
   love:"Với tình cảm, điều giúp bạn nhất là nói điều mình cần bằng lời nhẹ và sớm, đừng để trong lòng quá lâu.",
   calm:"Với lòng mình, bạn nên giữ một khoảng yên ngắn mỗi ngày. Chỉ cần vài phút thở chậm và ghi một dòng thật lòng cũng đủ."
  }
 },
 face:{
  forehead:{
   wide:"Vầng trán của bạn trông rộng và sáng. Cách xem truyền thống hay gắn nét này với đầu óc ham hiểu, thích nhìn việc từ nhiều phía.",
   balanced:"Vầng trán của bạn trông cân với khuôn mặt. Nét này hay gắn với cách nghĩ vừa phải, biết cân nhắc trước khi quyết.",
   narrow:"Vầng trán của bạn trông gọn. Nét này hay gắn với người tập trung vào điều trước mắt và làm việc khá quyết."
  },
  eyes:{
   bright:"Ánh mắt của bạn trông sáng và rõ. Nét này thường gợi sự tỉnh táo, dễ tạo cảm giác tin cậy khi bạn nói chuyện thẳng và nhẹ.",
   gentle:"Ánh mắt của bạn trông dịu. Nét này thường gợi một người biết lắng nghe và không thích làm người khác khó xử.",
   deep:"Ánh mắt của bạn trông sâu và trầm. Nét này thường gợi một người nghĩ nhiều trước khi nói, giữ điều quan trọng trong lòng khá lâu."
  },
  mouth:{
   smile:"Khóe miệng của bạn hơi hướng lên. Cách xem truyền thống hay đọc nét này như người dễ mở lòng và hay mang lại cảm giác dễ chịu cho người bên cạnh.",
   balanced:"Miệng và cằm của bạn trông cân nhau. Nét này hay gắn với cách nói vừa đủ, biết giữ lời và biết dừng đúng lúc.",
   firm:"Cằm của bạn trông chắc. Nét này hay gắn với ý chí bền và khả năng tự đứng vững khi việc khó tới."
  },
  focus:{
   work:"Với công việc, điểm mạnh của bạn nằm ở cách giữ uy tín: nói điều mình làm được, làm điều mình đã nói, và báo sớm khi có thay đổi.",
   love:"Với tình cảm, bạn hợp với sự rõ ràng và ấm áp. Một lời hỏi thăm đúng lúc thường quý hơn nhiều lời hứa lớn.",
   calm:"Với lòng mình, bạn nên tránh tự so mình với người khác. Bạn chỉ cần nhìn lại hôm nay mình đã nhẹ hơn hôm qua ở điểm nào."
  }
 }
};

var QUESTIONS={
 palm:[
  {key:"lines",q:"Bạn nhìn lòng bàn tay mình nhé. Đường chính trên tay bạn hiện ra sao?",
   options:[["Đường hiện rõ","clear"],["Đường hiện nhẹ","faint"],["Có đoạn rõ, đoạn nhẹ","mixed"]]},
  {key:"fingers",q:"Ngón tay của bạn trông thế nào so với lòng bàn tay?",
   options:[["Ngón dài và thon","long"],["Ngón và lòng bàn tay cân nhau","balanced"],["Ngón gọn, lòng bàn tay đầy hơn","short"]]},
  {key:"palm",q:"Lòng bàn tay của bạn trông ra sao?",
   options:[["Đầy đặn","full"],["Phẳng và gọn","flat"],["Mềm","soft"]]},
  {key:"focus",q:"Bạn muốn mình gợi ý thêm về điều nào?",
   options:[["Công việc của mình","work"],["Chuyện tình cảm của mình","love"],["Giữ lòng mình bình yên","calm"]]}
 ],
 face:[
  {key:"forehead",q:"Bạn nhìn vầng trán của mình nhé. Trán của bạn trông ra sao?",
   options:[["Rộng và sáng","wide"],["Cân với khuôn mặt","balanced"],["Gọn","narrow"]]},
  {key:"eyes",q:"Ánh mắt của bạn trong ảnh trông thế nào?",
   options:[["Sáng và rõ","bright"],["Dịu","gentle"],["Sâu và trầm","deep"]]},
  {key:"mouth",q:"Miệng và cằm của bạn trông ra sao?",
   options:[["Khóe miệng hơi hướng lên","smile"],["Miệng và cằm cân nhau","balanced"],["Cằm chắc","firm"]]},
  {key:"focus",q:"Bạn muốn mình gợi ý thêm về điều nào?",
   options:[["Công việc của mình","work"],["Chuyện tình cảm của mình","love"],["Giữ lòng mình bình yên","calm"]]}
 ]
};

function scrollToEl(el){
 var hdr=document.querySelector("header.site");
 var y=el.getBoundingClientRect().top+window.scrollY-((hdr?hdr.offsetHeight:0)+10);
 window.scrollTo({top:Math.max(0,y),behavior:"smooth"});
}
function addMsg(html,me){
 var log=$("chatLog");if(!log)return null;
 var d=document.createElement("div");
 d.className="chatMsg"+(me?" me":"");
 d.innerHTML=html;
 log.appendChild(d);
 scrollToEl(d);
 return d;
}
function addChips(items,onPick){
 var log=$("chatLog");if(!log)return;
 var wrap=document.createElement("div");
 wrap.className="chatPhotoChips";
 items.forEach(function(it){
  var b=document.createElement("button");
  b.type="button";b.textContent=it[0];
  b.addEventListener("click",function(){
   wrap.remove();
   addMsg("<p>"+esc(it[0])+"</p>",true);
   onPick(it[1],it[0]);
  });
  wrap.appendChild(b);
 });
 log.appendChild(wrap);
 scrollToEl(wrap);
}

function measureQuality(img){
 try{
  var w=Math.min(160,img.naturalWidth||160);
  var h=Math.max(1,Math.round(w*(img.naturalHeight||w)/(img.naturalWidth||w)));
  var c=document.createElement("canvas");c.width=w;c.height=h;
  var ctx=c.getContext("2d",{willReadFrequently:true});
  ctx.drawImage(img,0,0,w,h);
  var data=ctx.getImageData(0,0,w,h).data;
  var sum=0,sumSq=0,n=w*h,edge=0,edgeN=0,prev=null;
  for(var i=0;i<data.length;i+=4){
   var lum=0.2126*data[i]+0.7152*data[i+1]+0.0722*data[i+2];
   sum+=lum;sumSq+=lum*lum;
   if(prev!==null){edge+=Math.abs(lum-prev);edgeN++}
   prev=lum;
  }
  var mean=sum/n;
  var sd=Math.sqrt(Math.max(0,sumSq/n-mean*mean));
  return {mean:mean,sd:sd,edge:edgeN?edge/edgeN:0,
   width:img.naturalWidth||0,height:img.naturalHeight||0};
 }catch(e){return null}
}
function qualityNote(q){
 if(!q)return "Ảnh của bạn mình đã nhận được rồi nhé.";
 if(q.mean<45)return "Ảnh của bạn hơi tối một chút. Bạn vẫn xem tiếp được, nhưng ảnh sáng hơn sẽ giúp bạn tự nhìn rõ hơn.";
 if(q.mean>225)return "Ảnh của bạn hơi sáng quá. Bạn vẫn xem tiếp được, nhưng ảnh dịu sáng hơn sẽ dễ nhìn hơn.";
 if(q.sd<18||q.edge<2.2)return "Ảnh của bạn hơi mờ hoặc ít tương phản. Bạn vẫn xem tiếp được, nhưng ảnh rõ nét hơn sẽ giúp bạn chọn đúng điều mình thấy.";
 return "Ảnh của bạn đủ sáng và rõ để mình cùng bạn nhìn tiếp rồi nhé.";
}

function finishReading(){
 var kind=flow.kind,a=flow.answers,note=flow.note;
 var r=READINGS[kind];
 var title=kind==="palm"?"Mình gợi ý từ ảnh bàn tay của bạn nhé":"Mình gợi ý từ ảnh khuôn mặt của bạn nhé";
 var keys=kind==="palm"?["lines","fingers","palm"]:["forehead","eyes","mouth"];
 var html="<p><b>"+title+"</b></p>";
 keys.forEach(function(k){if(r[k]&&r[k][a[k]])html+="<p>"+esc(r[k][a[k]])+"</p>"});
 if(r.focus[a.focus])html+="<p>"+esc(r.focus[a.focus])+"</p>";
 if(note)html+="<p>Về điều bạn nhắn kèm, bạn cứ giữ lời gợi ý này như một góc nhìn thêm để tự cân nhắc nhé. Quyết định cuối vẫn là của bạn.</p>";
 html+="<p class=\"note\">Đây là lời gợi ý tham khảo theo cách xem truyền thống và điều bạn tự nhìn thấy trong ảnh. "+
  "Ảnh chỉ ở trên máy của bạn, mình không gửi đi đâu. Mình không nói chắc về sức khoẻ, tuổi thọ, hôn nhân hay tiền bạc, "+
  "và mình cũng không chấm điểm ngoại hình của bạn đâu.</p>";
 flow=null;
 addMsg(html);
 addChips([["Mình muốn gửi ảnh khác","again"],["Mình muốn hỏi một điều khác","other"]],function(v){
  if(v==="again"){var f=$("chatPhotoFile");if(f)f.click()}
  else{
   addMsg("<p>Được rồi bạn ạ. Bạn hãy kể ra những điều trong lòng nhé, mình nghe đây.</p>");
   var input=$("chatInput");if(input)input.focus();
  }
 });
}
function askStep(){
 var qs=QUESTIONS[flow.kind];
 if(flow.step>=qs.length){finishReading();return}
 var item=qs[flow.step];
 addMsg("<p>"+esc(item.q)+"</p>");
 addChips(item.options,function(v){
  flow.answers[item.key]=v;
  flow.step++;
  askStep();
 });
}
function startFlow(kind,note){
 flow={kind:kind,step:0,answers:{},note:note||""};
 addMsg("<p>Được rồi bạn ạ. Mình chưa tự nhìn ảnh như một chuyên gia đâu, "+
  "nên mình hỏi bạn vài điều bạn tự nhìn thấy nhé. Từ đó mình gợi ý cho bạn một góc nhìn tham khảo.</p>");
 askStep();
}

function clearPending(revoke){
 if(pending&&revoke&&pending.url)URL.revokeObjectURL(pending.url);
 pending=null;
 var box=$("chatPhotoPending");
 if(box){box.classList.remove("show");box.innerHTML=""}
}
function showPending(file,url,quality){
 clearPending(true);
 pending={file:file,url:url,quality:quality};
 var form=$("chatForm");
 var box=$("chatPhotoPending");
 if(!box){
  box=document.createElement("div");
  box.id="chatPhotoPending";
  form.parentNode.insertBefore(box,form);
 }
 box.innerHTML='<img alt="Ảnh bạn vừa chọn để xem trước">'+
  '<div class="chatPhotoMeta"><b></b><span>Ảnh chỉ xem trước trên máy của bạn, mình không gửi đi đâu. '+
  'Bạn có thể nhắn kèm một câu ở ô bên dưới rồi chạm Gửi ảnh nhé.</span></div>'+
  '<div class="chatPhotoActions"><button type="button" class="primary" id="chatPhotoSend">Gửi ảnh</button>'+
  '<button type="button" id="chatPhotoRemove">Bỏ ảnh</button></div>';
 box.querySelector("img").src=url;
 box.querySelector("b").textContent=file.name||"Ảnh của bạn";
 box.classList.add("show");
 $("chatPhotoRemove").addEventListener("click",function(){
  clearPending(true);
  var input=$("chatInput");if(input)input.focus();
 });
 $("chatPhotoSend").addEventListener("click",sendPending);
 scrollToEl(box);
}
function sendPending(){
 if(!pending)return;
 var input=$("chatInput");
 var note=input?input.value.trim():"";
 if(input){input.value="";input.style.height="auto"}
 var url=pending.url,quality=pending.quality;
 pending=null;
 var box=$("chatPhotoPending");
 if(box){box.classList.remove("show");box.innerHTML=""}
 if(note&&typeof crisisText==="function"&&crisisText(note)){
  addMsg("<p>"+esc(note)+"</p>",true);
  addMsg("<p>"+esc(crisisReply())+"</p><p><a href=\"tel:115\">Bạn gọi cấp cứu 115 ngay nhé</a></p>");
  return;
 }
 var msg=addMsg('<img class="chatPhotoImg" alt="Ảnh bạn đã gửi trong cuộc trò chuyện">'+
  (note?"<p>"+esc(note)+"</p>":"<p>Mình gửi ảnh này nhé.</p>"),true);
 if(msg)msg.querySelector("img").src=url;
 addMsg("<p>"+esc(qualityNote(quality))+"</p>"+
  "<p>Ảnh này là bàn tay hay khuôn mặt của bạn vậy?</p>");
 addChips([["Ảnh bàn tay của mình","palm"],["Ảnh khuôn mặt của mình","face"]],function(kind){
  startFlow(kind,note);
 });
}
function onFile(file){
 if(!file)return;
 if(!/^image\//.test(file.type||"")){
  addMsg("<p>Mình chỉ nhận được ảnh thôi bạn ạ. Bạn chọn giúp mình một ảnh bàn tay hoặc khuôn mặt nhé.</p>");
  return;
 }
 if(file.size>MAX_BYTES){
  addMsg("<p>Ảnh này hơi lớn bạn ạ. Bạn chọn giúp mình ảnh dưới 12 MB nhé.</p>");
  return;
 }
 var url=URL.createObjectURL(file);
 var img=new Image();
 img.onload=function(){showPending(file,url,measureQuality(img))};
 img.onerror=function(){
  URL.revokeObjectURL(url);
  addMsg("<p>Mình chưa mở được ảnh này. Bạn chọn giúp mình một ảnh khác nhé.</p>");
 };
 img.src=url;
}

function init(){
 var form=$("chatForm"),input=$("chatInput");
 if(!form||!input||$("chatPhotoBtn"))return false;
 var btn=document.createElement("button");
 btn.type="button";btn.id="chatPhotoBtn";
 btn.setAttribute("aria-label","Gửi ảnh bàn tay hoặc khuôn mặt");
 btn.title="Gửi ảnh bàn tay hoặc khuôn mặt";
 btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '+
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
  '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>'+
  '<circle cx="12" cy="13" r="4"/></svg><span class="chatPhotoLabel">Gửi ảnh</span>';
 var file=document.createElement("input");
 file.type="file";file.id="chatPhotoFile";file.accept="image/*";
 file.hidden=true;
 file.setAttribute("aria-label","Chọn ảnh bàn tay hoặc khuôn mặt");
 btn.addEventListener("click",function(){file.click()});
 file.addEventListener("change",function(){
  onFile(file.files&&file.files[0]);
  file.value="";
 });
 form.insertBefore(btn,input);
 form.appendChild(file);
 /* Đang chờ gửi ảnh mà khách chạm Gửi/Enter: gửi ảnh kèm câu nhắn,
    không gửi câu nhắn rời khỏi ảnh. */
 document.addEventListener("submit",function(e){
  if(pending&&e.target&&e.target.id==="chatForm"){
   e.preventDefault();e.stopPropagation();
   sendPending();
  }
 },true);
 return true;
}

if(!init()){
 var tries=0;
 var timer=setInterval(function(){
  tries++;
  if(init()||tries>40)clearInterval(timer);
 },250);
}
window.DHTL_CHAT_PHOTO={init:init};
})();
