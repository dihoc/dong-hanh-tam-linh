/* Đồng Hành — lớp giao diện chung: thanh dưới điện thoại, hiện dần khi cuộn,
   đóng menu khi chọn mục, bóng đầu trang, nút lên đầu trang.
   Thầy phê 16/12/2026 11:07: giao diện chưa mượt, chưa chuẩn. */
(function(){
"use strict";
/* Mot khoa token duy nhat dhtl_session: ban cu tung luu dhtl_token o
   trang chu, trang khac doc dhtl_session nen dang nhap lech trang thai.
   Chuyen token cu sang khoa chuan, xoa khoa cu. Ma moi ?moi= giu lai de
   dang ky xong may chu ghi nguoi gioi thieu. */
try{var _oldTok=localStorage.getItem("dhtl_token");
 if(_oldTok&&!localStorage.getItem("dhtl_session"))localStorage.setItem("dhtl_session",_oldTok);
 if(_oldTok)localStorage.removeItem("dhtl_token");
 var _moi=new URLSearchParams(location.search).get("moi");
 if(_moi&&/^DONGHANH-[A-Z0-9]{6}$/i.test(_moi))localStorage.setItem("dhtl_ref",_moi.toUpperCase());
}catch(e){}
var script=document.currentScript;
var base=(script&&script.getAttribute("data-base"))||"";
var reduced=false;
try{reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}

function icon(path){
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
}
var ICONS={
 home:icon('<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>'),
 ask:icon('<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z"/><path d="M8.5 11h7M8.5 14h4.5"/>'),
 chart:icon('<path d="M12 3c1.8 2.2 2.7 4.4 2.7 6.6 0 3-1.2 5-2.7 6.4-1.5-1.4-2.7-3.4-2.7-6.4C9.3 7.4 10.2 5.2 12 3Z"/><path d="M5.5 10.5c2.6.2 4.6 1.2 6 3-1.8 1-4 1.2-6.2.4-.6-1.2-.5-2.4.2-3.4Z"/><path d="M18.5 10.5c-2.6.2-4.6 1.2-6 3 1.8 1 4 1.2 6.2.4.6-1.2.5-2.4-.2-3.4Z"/><path d="M4 18.5c2.4 1.6 5.1 2.4 8 2.4s5.6-.8 8-2.4"/>'),
 book:icon('<path d="M5 4h13a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5z"/><path d="M5 4v16"/><path d="M9 8h6M9 12h6"/>'),
 mic:icon('<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
 user:icon('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/>')
};
/* Nhãn thanh dưới theo đúng tiếng của trang; mục tài khoản ghi rõ
   "Đăng nhập" (chưa đăng nhập) hoặc "Tài khoản của bạn" (đã đăng nhập),
   không ghi cụt "Tài khoản" (quy tắc thầy chốt 16/12/2026 10:47). */
/* Trang ngoại ngữ theo đường dẫn; trang chủ theo tiếng khách đã chọn */
/*tach3TheGioi2212: 3 the gioi rieng — pathname la chuan cao nhat:
  /en/ -> en, /cn/ -> zh (gui may chu zh-tw), goc -> vi. ?lang= cu chi
  la du phong khi o goc, khong keo trang /en/ /cn/ ve tieng khac, khong
  ghi dhtl_lang (tranh ban trang Viet cung origin); trang Viet bo tieng
  luu cu de khong bi keo sang Anh/Hoa. */
var seg=location.pathname.split("/")[1];
var WORLD=seg==="en"?"en":seg==="cn"?"zh":"vi";
var LANG=WORLD;
if(WORLD==="vi"){try{localStorage.removeItem("dhtl_lang")}catch(e){}}/*loaiTiengAnh0543: trang Viet chi tieng Viet, bo ?lang= va tieng luu cu*/
var WPREFIX=WORLD==="en"?"/en/":WORLD==="zh"?"/cn/":"/";
var WARTICLE=WORLD==="en"?"/en/article/":WORLD==="zh"?"/cn/article/":"/baiviet/";
window.dhtlWorld={lang:LANG,world:WORLD,prefix:WPREFIX,article:WARTICLE,serverLang:WORLD==="zh"?"zh-tw":LANG};
window.__dhtlLang=LANG;
var LBL={
 vi:{home:"Trang chủ",ask:"Xem quẻ",chart:"Lá số",book:"Bài viết",teacher:"Hỏi thầy",login:"Đăng nhập",account:"Tài khoản của con" /*bangThuong1959*/,nav:"Điều hướng chính",top:"Lên đầu trang"},
 en:{home:"Home",ask:"Readings",chart:"Birth chart",book:"Articles",teacher:"Ask",login:"Log in",account:"Account",nav:"Main navigation",top:"Back to top"},
 zh:{home:"首页",ask:"求签",chart:"命盘",book:"文章",teacher:"问老师",login:"登录",account:"账户",nav:"主导航",top:"回到顶部"}/*tach3TheGioi2212*/
};
var T=LBL[LANG]||LBL.vi;
var loggedIn=false;
try{loggedIn=!!localStorage.getItem("dhtl_session")&&!!JSON.parse(localStorage.getItem("dhtl_account")||"null")}catch(e){}
/* Trang ngoại ngữ: giữ tiếng đã chọn khi về trang chủ hỏi việc/lá số/tài khoản */
/* 5 tiếng live giữ tiếng; trang chờ dẫn bản English như nút đăng nhập */
/*tach3TheGioi2212: menu day o lai dung the gioi, khong gan ?lang=*/
var ITEMS=[
 {key:"home",label:T.home,href:WPREFIX,icon:ICONS.home},
 {key:"ask",label:T.ask,href:WPREFIX+"xem-que",icon:ICONS.ask},
 {key:"chart",label:T.chart,href:WPREFIX+"tu-vi-online",icon:ICONS.chart},
 {key:"teacher",label:T.teacher,href:WPREFIX+"hoi-thay",icon:ICONS.mic},
 {key:"user",label:T.account/*chanTrang2246*/,href:WPREFIX+"tai-khoan",icon:ICONS.user}
];

function buildBottomNav(){
 if(document.querySelector(".dh-bottomnav"))return;
 var nav=document.createElement("nav");
 nav.className="dh-bottomnav";
 nav.setAttribute("aria-label",T.nav);
 ITEMS.forEach(function(it){
  var a=document.createElement("a");
  a.href=it.href;a.dataset.key=it.key;
  a.innerHTML=it.icon+"<span>"+it.label+"</span>";
  nav.appendChild(a);
 });
 document.body.appendChild(nav);
 markActive();
}
var GUEST2113={vi:"Đăng nhập / Đăng ký",en:"Log in / Sign up",th:"เข้าสู่ระบบ / สมัครสมาชิก",ko:"로그인 / 회원가입",ja:"ログイン / 新規登録",es:"Iniciar sesión / Registrarse",fil:"Mag-sign in / Mag-sign up",fr:"Se connecter / S'inscrire",pt:"Entrar / Cadastrar-se",hi:"साइन इन / साइन अप करें","zh-tw":"登入 / 註冊",zh:"登录 / 注册"}/*tach3TheGioi2212*/;/*kiemKhach2113: nhan khach theo tieng trang nhu nut tinh trong HTML*/
window.dhtlRefreshAuthNav=function(){var acc2113=null;try{acc2113=JSON.parse(localStorage.getItem("dhtl_account")||"null");loggedIn=!!localStorage.getItem("dhtl_session")&&!!acc2113}catch(e){loggedIn=false}var a=document.querySelector('.dh-bottomnav a[data-key="user"] span');if(a)a.textContent=T.account/*chanTrang2246*/;var b=document.getElementById("authBtn");if(b){var t2113=loggedIn?(T.account+(acc2113&&acc2113.email?" · "+acc2113.email:"")):(GUEST2113[LANG]||GUEST2113.vi);if(b.textContent!==t2113)b.textContent=t2113;}};/*kiemKhach2113: doi/dang xuat o tab khac khong de email nguoi truoc tren nut tai khoan*/
window.addEventListener("storage",function(e){if(e.key==="dhtl_session"||e.key==="dhtl_account")window.dhtlRefreshAuthNav()});
function markActive(){
 var nav=document.querySelector(".dh-bottomnav");if(!nav)return;
 var path=location.pathname,hash=location.hash,key="home";
 if(/^\/(baiviet|en\/article|cn\/article)\//.test(path))key="book";/*tach3TheGioi2212*/
 else if(path.indexOf("xem-que")>-1||path.indexOf("xem-chi-tay")>-1||path.indexOf("giai-giac-mo")>-1||path.indexOf("tarot-online")>-1||path.indexOf("than-so-hoc-online")>-1||path.indexOf("xem-nhan-tuong")>-1||path.indexOf("xem-ngay-tot")>-1||path.indexOf("xem-so-dien-thoai")>-1||path.indexOf("van-2027-theo-tuoi")>-1||path.indexOf("tu-vi-cho-con")>-1||path.indexOf("check-in-cam-xuc")>-1||path.indexOf("hom-nay-cua-con")>-1||path.indexOf("ung-nghiem-la-so")>-1||path.indexOf("bang-tra-100-que")>-1||path.indexOf("ky-mon-don-giap")>-1||path.indexOf("lich-am")>-1)key="ask";/*kiemKhach1222-0725: lich am thuoc ho Xem que*//*kiemKhach1420: lap ban cung ho Xem que*//*kiemKhach2235*//*kiemKhach1724+1843: tron ho cong cu Xem que + 5 trang tinh nang sang muc Xem que*/
 else if(path.indexOf("tu-vi-online")>-1)key="chart";
 else if(path.indexOf("hoi-thay")>-1)key="teacher";
 else if(path.indexOf("tai-khoan")>-1||path.indexOf("diem")>-1||path.indexOf("chia-se")>-1||path.indexOf("nhat-ky")>-1||path.indexOf("thanh-toan")>-1)key="user";/*kiemKhach1643+1843: trang con cua Tai khoan (ke ca thanh-toan) sang muc Tai khoan o menu day*/
 else if(path!==WPREFIX&&path!==WPREFIX+"./")key="";/*tach3TheGioi2212*/
 nav.querySelectorAll("a").forEach(function(a){
  var on=a.dataset.key===key;
  a.classList.toggle("dh-on",on);
  if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
}


/* Tài khoản trong Menu (thầy phê 16/12/2026 14:11): đầu trang chỉ
   logo + tên + Menu. Nút tài khoản (kèm email/điểm khi đã đăng nhập),
   Chữ to hơn và chọn ngôn ngữ chuyển vào menu xổ; bỏ link tài khoản
   thường trùng trong menu. Bộ dịch gắn #langSel vào đầu trang sau khi
   tải nên theo dõi hàng đầu trang rồi chuyển tiếp. */
function moveHeaderIntoMenu(){
 var menu=document.getElementById("siteMenu");
 var bar=document.querySelector("header.site .bar");
 if(!menu||!bar)return;
 function move(){
  var auth=document.getElementById("authBtn");
  if(auth&&auth.parentNode!==menu){
   menu.insertBefore(auth,menu.firstChild);
   menu.querySelectorAll('a[href$="tai-khoan"],a[href*="tai-khoan?"]').forEach(function(a){
    if(a!==auth)a.remove();
   });
  }
  var font=document.getElementById("fontBtn");
  if(font&&font.parentNode!==menu&&!menu.querySelector(".chatMenuExtra"))menu.appendChild(font);
  var sel=document.getElementById("langSel");
  if(sel&&sel.parentNode!==menu)menu.appendChild(sel);
 }
 move();
 if(window.MutationObserver)new MutationObserver(move).observe(bar,{childList:true});
}

function closeMenuOnPick(){
 var menu=document.getElementById("siteMenu");
 var btn=document.getElementById("menuBtn");
 if(!menu)return;
 menu.addEventListener("click",function(e){
  if(e.target.closest("a")){
   menu.classList.remove("open");
   if(btn)btn.setAttribute("aria-expanded","false");
  }
 });
}

function revealOnScroll(){
 if(reduced||!("IntersectionObserver" in window))return;
 var els=document.querySelectorAll("main section, main article, .libcard");
 if(!els.length)return;
 var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
   if(en.isIntersecting){en.target.classList.add("dh-in");io.unobserve(en.target)}
  });
 },{threshold:.06,rootMargin:"0px 0px -4% 0px"});
 els.forEach(function(el){
  var r=el.getBoundingClientRect();
  if(r.top>window.innerHeight*.92){el.classList.add("dh-reveal");io.observe(el)}
 });
 /* Phòng hờ: sau 2,5 giây hiện hết, không để nội dung bị ẩn */
 setTimeout(function(){
  document.querySelectorAll(".dh-reveal:not(.dh-in)").forEach(function(el){el.classList.add("dh-in")});
 },2500);
}

function headerShadowAndTop(){
 var hdr=document.querySelector("header.site");
 var top=document.createElement("button");
 top.type="button";top.className="dh-top";
 top.setAttribute("aria-label",T.top);
 top.innerHTML=icon('<path d="M12 19V6M6 11l6-6 6 6"/>');
 top.addEventListener("click",function(){
  window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
 });
 document.body.appendChild(top);
 /*kiemKhach0620: trang khong nap ui.css thi nut mat dinh vi, kep goc duoi de menu day; tu gan inline, trang da co CSS khong doi*/
 try{if(getComputedStyle(top).position!=="fixed"){top.style.cssText="position:fixed;right:14px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:59;width:50px;height:50px;border-radius:50%;border:1px solid #E4D9C4;background:#FFFBF3;color:#173831;box-shadow:0 4px 16px rgba(23,56,49,.18);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s,visibility .25s"/*kiemKhach1223-0523*/;var _st=document.createElement("style");_st.textContent=".dh-top.dh-show{opacity:1!important;visibility:visible!important;pointer-events:auto!important}";document.head.appendChild(_st);}}catch(e){}
 var ticking=false;
 function onScroll(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(function(){
   var y=window.scrollY||0;
   if(hdr)hdr.classList.toggle("dh-scrolled",y>8);
   top.classList.toggle("dh-show",y>650);
   ticking=false;
  });
 }
 window.addEventListener("scroll",onScroll,{passive:true});
 onScroll();
}

function init(){
 buildBottomNav();
 moveHeaderIntoMenu();
 closeMenuOnPick();
 revealOnScroll();
 headerShadowAndTop();
 window.addEventListener("hashchange",markActive);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
})();

/* QT72qg 19/12: ban phim mo thi an menu day moi trang, tranh che o nhap/nut gui. */
(function(){"use strict";function kb(on){document.body.classList.toggle("kb",!!on)}
document.addEventListener("focusin",function(e){if(e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))kb(true)});
document.addEventListener("focusout",function(){setTimeout(function(){var a=document.activeElement;if(!a||!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))kb(false)},80)});
if(window.visualViewport){var vv=window.visualViewport;var chk=function(){if(vv.height<window.innerHeight*0.75)kb(true);else if(!document.activeElement||!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))kb(false)};vv.addEventListener("resize",chk)}
})();

/* Dang ky SW moi trang co ui.js (bai viet tu Google vao cung co offline) */
/*goSw0736 go han SW + xoa cache*/if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});}).catch(function(){});}if(window.caches){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});}).catch(function(){});}

/*kiemKhach0113: trang con co cho chon tieng + dong bao phan chua dich;
  bai viet co khoi chia se, link hoi thay dien san theo bai, link phap ly
  o chan bai. Trang chu chot: khong chen gi o "/" va "/".*/
(function(){"use strict";
var path=location.pathname;
if(path==="/"||path==="/")return;
/*tach3TheGioi2212: lang tu pathname; ?lang= chi du phong o goc*/
var seg2225=path.split("/")[1];
var world=seg2225==="en"?"en":seg2225==="cn"?"zh":"vi";
var wprefix=world==="en"?"/en/":world==="zh"?"/cn/":"/";
var lang=world;/*loaiTiengAnh0543*/
var NOTE={en:"Some parts of this page are still in Vietnamese. The teacher is translating them gradually.",
 th:"บางส่วนของหน้านี้ยังเป็นภาษาเวียดนาม ครูกำลังแปลให้ทีละน้อย",
 ko:"이 페이지의 일부는 아직 베트남어입니다. 선생님이 조금씩 번역하고 있습니다.",
 ja:"このページの一部はまだベトナム語です。先生が少しずつ翻訳しています。",
 es:"Algunas partes de esta página aún están en vietnamita. El maestro las está traduciendo poco a poco.",
 fil:"Ang ilang bahagi ng pahinang ito ay nasa Vietnamese pa. Isinasalin ito ng guro nang paunti-unti.",
 fr:"Certaines parties de cette page sont encore en vietnamien. Le maître les traduit peu à peu.",
 hi:"इस पृष्ठ के कुछ भाग अभी वियतनामी में हैं। गुरु इन्हें धीरे-धीरे अनुवाद कर रहे हैं।",
 pt:"Algumas partes desta página ainda estão em vietnamita. O mestre está a traduzi-las pouco a pouco.",
 "zh-tw":"本頁部分內容仍為越南文，老師正在逐步翻譯。",zh:"本页部分内容仍为越南语，老师正在逐步翻译。"};/*tach3TheGioi2212*/
function ready(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn()}
ready(function(){
 var main=document.querySelector("main")||document.body;
 if(lang!=="vi"&&world==="vi"&&NOTE[lang]/*tach3TheGioi2212*/&&!document.querySelector(".dh-lang-note")){/*kiemKhach2225*/
  var n=document.createElement("p");n.className="dh-lang-note";n.textContent=NOTE[lang];
  n.style.cssText="background:#FFF6E3;color:#173831;border:1px solid #E4D9C4;border-radius:12px;padding:12px 16px;font-size:17px;line-height:1.55;margin:12px auto;max-width:760px";
  main.insertBefore(n,main.firstChild);
 }
 if(lang!=="vi"){/*kiemKhach0543: tieu de tab theo tieng khach*/
  var T={en:{"hoan-tien":"Refund of unused points","dieu-khoan":"Terms","chinh-sach-rieng-tu":"Privacy","baiviet":"Articles","article":"Article"/*tach3TheGioi2212*/},
   th:{"hoan-tien":"การคืนแต้มที่ยังไม่ได้ใช้","dieu-khoan":"เงื่อนไข","chinh-sach-rieng-tu":"ความเป็นส่วนตัว","baiviet":"บทความ","article":"บทความ (ภาษาเวียดนาม)"},
   ko:{"hoan-tien":"사용하지 않은 포인트 환불","dieu-khoan":"이용 약관","chinh-sach-rieng-tu":"개인정보","baiviet":"글","article":"글 (베트남어)"},
   ja:{"hoan-tien":"未使用ポイントの返金","dieu-khoan":"利用規約","chinh-sach-rieng-tu":"プライバシー","baiviet":"記事","article":"記事（ベトナム語）"},
   es:{"hoan-tien":"Reembolso de puntos sin usar","dieu-khoan":"Términos","chinh-sach-rieng-tu":"Privacidad","baiviet":"Artículos","article":"Artículo (en vietnamita)"},
   zh:{"hoan-tien":"未使用点数退款","dieu-khoan":"使用条款","chinh-sach-rieng-tu":"隐私","baiviet":"文章","article":"文章"}}[lang];/*tach3TheGioi2212*/
  if(T){var key=(/^\/(baiviet|en\/article|cn\/article)\/[^/]+(?:\.html)?$/.test(path)&&!/Không tìm thấy/.test(document.title))?"article":path.split("/").pop().replace(/(?:\.html)?$/,"");
   if(T[key])document.title=T[key]+" — Đồng Hành Tâm Linh";}
 }
 /*tach3TheGioi2212: bo han gan ?lang= vao link noi bo*/
 /* Bai viet: chia se + hoi san + phap ly chan bai */
 if(/^\/(baiviet|en\/article|cn\/article)\/[^/]+(?:\.html)?$/.test(path)&&!/Không tìm thấy/.test(document.title)){/*tach3TheGioi2212 kiemKhach0543b*/
  var foot=document.querySelector("footer");
  var h1=document.querySelector("h1");
  var topic=h1?h1.textContent.trim().replace(/\?+$/,""):"";
  if(topic.length>70)topic=topic.slice(0,70).trim()+"…";
  /*kiemKhach0551 gia Luot dau tron ho ke ca ui.js; kiemKhach1821: dong hoi thay + gia ngay dau bai, khach khoi cuon het bai moi thay gia*/
  if(h1&&!document.querySelector(".dh-ask-head")){
   var ASK={vi:["Con muốn hỏi việc của mình? Lượt đầu thầy xem miễn phí, hỏi thêm 10 điểm mỗi lượt.","Hỏi thầy"],
    en:["Want to ask about your own matter? The first question is free; each follow-up is 10 points.","Ask the teacher"],
    th:["อยากถามเรื่องของตัวเองไหม คำถามแรกครูดูให้ฟรี ถามเพิ่มครั้งละ 10 แต้ม","ถามครู"],
    ko:["자신의 일을 묻고 싶으신가요? 첫 질문은 무료, 추가 질문은 10포인트입니다.","선생님께 묻기"],
    ja:["自分のことを聞きたいですか。最初の質問は無料、追加は1回10ポイントです。","先生に聞く"],
    es:["¿Quieres preguntar por tu asunto? La primera pregunta es gratis; cada pregunta extra cuesta 10 puntos.","Preguntar al maestro"],
    zh:["想问自己的事吗？第一问老师免费看，追问每轮 10 点。","问老师"]}[lang]||null;/*tach3TheGioi2212*/
   if(ASK){
    var ask=document.createElement("p");ask.className="dh-ask-head";
    ask.style.cssText="background:#FFF6E3;color:#173831;border:1px solid #E4D9C4;border-radius:12px;padding:10px 14px;font-size:16px;line-height:1.55;margin:12px 0";
    ask.appendChild(document.createTextNode(ASK[0]+" "));
    var askA=document.createElement("a");askA.textContent=ASK[1];
    var prefill=lang==="en"?"Teacher, I would like to ask about the article \u201c"+topic+"\u201d: ":lang==="zh"?"老师，我想问问这篇文章《"+topic+"》：":"Thầy ơi, con muốn hỏi về bài \u201c"+topic+"\u201d: ";/*tach3TheGioi2212*/
    askA.href=wprefix+"hoi-thay"+(topic?"?hoi="+encodeURIComponent(prefill):"");
    askA.style.cssText="display:inline-flex;align-items:center;min-height:48px;padding:4px 10px;color:#A33E22;font-weight:700";
    ask.appendChild(askA);
    h1.parentNode.insertBefore(ask,h1.nextSibling);
   }
  }
  document.querySelectorAll('a[href$="hoi-thay"]').forEach(function(a){
   if(topic)a.href=wprefix+"hoi-thay?hoi="+encodeURIComponent(lang==="en"?"Teacher, I would like to ask about the article \u201c"+topic+"\u201d: ":lang==="zh"?"老师，我想问问这篇文章《"+topic+"》：":"Thầy ơi, con muốn hỏi về bài \u201c"+topic+"\u201d: ");/*tach3TheGioi2212: CTA o lai the gioi*/
  });
  if(foot&&!/chinh-sach-rieng-tu/.test(foot.innerHTML)){
   var legal=document.createElement("nav");legal.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0";
   var LEGAL={vi:["Riêng tư","Điều khoản","Hoàn tiền"],en:["Privacy","Terms","Refunds"],zh:["隐私","条款","退款"]}[lang]||["Riêng tư","Điều khoản","Hoàn tiền"];/*tach3TheGioi2212*/
   [[wprefix+"chinh-sach-rieng-tu",LEGAL[0]],[wprefix+"dieu-khoan",LEGAL[1]],[wprefix+"hoan-tien",LEGAL[2]]].forEach(function(L){
    var a=document.createElement("a");a.href=L[0];a.textContent=L[1];
    a.style.cssText="display:inline-flex;align-items:center;min-height:48px;padding:6px 10px;color:#A33E22;font-size:17px;font-weight:700";
    legal.appendChild(a);
   });
   foot.insertBefore(legal,foot.firstChild);
  }
  if(!document.querySelector("[data-dh-share]")){
   var slot=document.createElement("div");slot.setAttribute("data-dh-share",topic||"Đồng Hành Tâm Linh");
   if(foot&&foot.parentNode)foot.parentNode.insertBefore(slot,foot);else main.appendChild(slot);
   var sc=document.createElement("script");sc.src="/share.js?v=20261226audioNoiDoan2235"/*kiemKhach1222-1148*//*kiemKhach1222-1153*//*tach3TheGioi2212*//*pdfKetQua1625*/;sc.defer=true;
   document.body.appendChild(sc);
  }
 }
});
})();

/*kiemKhach0310: chan bai viet bo link trung + slogan cung con (khong cham trang chu)*/
(function(){if(!/\/(baiviet|en\/article|cn\/article)\/.+(?:\.html)?$/.test(location.pathname))return;/*tach3TheGioi2212*/
 function fix(){var foot=document.querySelector('footer');if(!foot)return;
  /*kiemKhach0359: slogan chuan o chan bai + luu y cuoi bai, tu chua ban cache/mau cu*/
  document.querySelectorAll('footer p,p.note').forEach(function(p){
   p.textContent=p.textContent.replace('Đồng hành cùng bạn trước mỗi quyết định.','Lắng nghe · Luận giải · Lòng an.')
    .replace('Đồng hành cùng con trước mỗi quyết định.','Lắng nghe · Luận giải · Lòng an.');});
  var seen={};
  foot.querySelectorAll('nav a').forEach(function(a){
   var k=a.getAttribute('href')+'|'+a.textContent.trim();
   if(seen[k])a.remove();else seen[k]=1;});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();

/*kiemKhach0417: bai viet/danh muc/hoan tien mat menu day o kho may tinh
  (dai-tu.css >=1024 an .dh-bottomnav), thanh tren trung menu chan trang,
  link Hoi thay thanh tren mat ?lang=. Menu day 5 muc la duy nhat moi kho;
  chan trang du bo ba phap ly con thieu; vung cham link chan/doc bai 48px.
  Khong cham trang chu dang chot.*/
(function(){var path=location.pathname;
 if(path==="/"||path==="/")return;
 function fix(){
  if(!document.getElementById("dh0417")){
   var st=document.createElement("style");st.id="dh0417";
   st.textContent="body .dt-topbar{display:none!important}"
    +"body .dh-bottomnav{display:grid!important;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:60;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}"
    +"body .dh-bottomnav a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:56px;padding:5px 2px;border-radius:14px;text-decoration:none;text-align:center}"
    +"body .dh-bottomnav a svg{width:23px!important;height:23px!important;flex:0 0 auto}"
    +"footer nav a,footer .dh-lang-row a{display:inline-flex;align-items:center;min-height:48px;padding:6px 10px}"
    +"article.card p a{display:inline-flex;align-items:center;min-height:48px}";
   document.head.appendChild(st);}
  var foot=document.querySelector("footer");if(!foot)return;
  if(/^\/(baiviet|en\/article|cn\/article)\//.test(path)){/*tach3TheGioi2212 kiemKhach0417b*/
   var nf=foot.querySelector("nav.foot");if(nf)nf.style.display="none";
   var hs=document.querySelector("header.site");if(hs)hs.style.display="none";}
  /*tach3TheGioi2212: chan phap ly o lai the gioi, nhan theo tieng the gioi,
    khong gan ?lang=; link tinh cu tro ve goc cung duoc viet lai dung the gioi*/
  var seg=path.split("/")[1];
  var world=seg==="en"?"en":seg==="cn"?"zh":"vi";
  var wprefix=world==="en"?"/en/":world==="zh"?"/cn/":"/";
  var warticle=world==="en"?"/en/article/":world==="zh"?"/cn/article/":"/baiviet/";
  var tl=world;/*loaiTiengAnh0543*/
  foot.querySelectorAll("a[href]").forEach(function(a){
   var h=a.getAttribute("href")||"";
   var m=h.match(/(?:^|\/)(gioi-thieu|chinh-sach-rieng-tu|dieu-khoan|hoan-tien)(?:\.html)?(?:[?#].*)?$/);
   if(m){a.setAttribute("href",wprefix+m[1]+"");return;}
   if(/(?:^|\/)(baiviet|article)\/?(?:[?#].*)?$/.test(h)&&!/^https?:/.test(h))a.setAttribute("href",warticle);
  });
  var TL={en:["Articles","About","Privacy","Terms","Refunds"],th:["บทความ","เกี่ยวกับเรา","ความเป็นส่วนตัว","เงื่อนไข","การคืนแต้ม"],ko:["글","소개","개인정보","이용 약관","환불"],ja:["記事","私たちについて","プライバシー","利用規約","返金"],es:["Artículos","Nosotros","Privacidad","Términos","Reembolsos"],fil:["Mga artikulo","Tungkol sa amin","Pagkapribado","Mga tuntunin","Refund ng puntos"],fr:["Articles","À propos","Confidentialité","Conditions","Remboursement"],hi:["लेख","हमारे बारे में","गोपनीयता","शर्तें","अंक वापसी"],pt:["Artigos","Sobre nós","Privacidade","Termos","Reembolso"],"zh-tw":["文章","關於我們","隱私","條款","點數退款"],zh:["文章","关于我们","隐私","条款","点数退款"]}[tl]/*tach3TheGioi2212*/||["Bài viết","Giới thiệu","Riêng tư","Điều khoản","Hoàn tiền"];/*kiemKhach0955*/
  var trio=world==="zh"?[[warticle,TL[0]],[wprefix+"about",TL[1]],
            [wprefix+"privacy",TL[2]],[wprefix+"terms",TL[3]],
            [wprefix+"refund",TL[4]]]:[[warticle,TL[0]],[wprefix+"gioi-thieu",TL[1]],
            [wprefix+"chinh-sach-rieng-tu",TL[2]],
            [wprefix+"dieu-khoan",TL[3]],
            [wprefix+"hoan-tien",TL[4]]];/*kiemKhach1222-1105*/
  /*kiemKhach0839b: hang chon tieng href chua ten trang hien tai, khong tinh la link phap ly*/
  var missing=trio.filter(function(L){var f=L[0].replace(/\/$/,"").split("/").pop();/*tach3TheGioi2212*/
   return ![].some.call(foot.querySelectorAll("a[href]"),function(a){
    return !a.closest(".dh-lang-row")&&(a.getAttribute("href")||"").indexOf(f)>-1;});});
  if(missing.length&&!foot.querySelector(".dh-legal0417")){
   var nav=document.createElement("nav");nav.className="dh-legal0417";
   nav.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:8px auto;max-width:640px";/*kiemKhach0509*/
   missing.forEach(function(L){var a=document.createElement("a");
    a.href=L[0];a.textContent=L[1];/*tach3TheGioi2212*/
    a.style.cssText="display:inline-flex;align-items:center;min-height:48px;padding:6px 10px;color:"+(foot.classList.contains("site")?"#f3dfae":"#A33E22")+";font-size:17px;font-weight:700";
    nav.appendChild(a);});
   (foot.querySelector("div")||foot).appendChild(nav);}
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
})();

/*kiemKhach0434: menu day kho may tinh keo het man hinh, muc cach xa nhau;
  gioi han 760px can giua nhu tren dien thoai. Link chan trang thuong
  (khong trong nav) vung cham nho; hang chon tieng thieu font Thai.
  Khong cham trang chu dang chot.*/
(function(){var path=location.pathname;
 if(path==="/"||path==="/")return;
 function fix(){
  if(document.getElementById("dh0434"))return;
  var st=document.createElement("style");st.id="dh0434";
  st.textContent="body .dh-bottomnav{max-width:760px;margin-left:auto;margin-right:auto}"
   +"body .dh-bottomnav a{justify-content:flex-start!important;padding-top:6px!important}body .dh-bottomnav a span{line-height:1.15}/*senior1646*/"
   +"footer a{display:inline-flex!important;align-items:center;min-height:48px!important;padding:6px 10px}"
   +"footer .dh-lang-row a,footer .dh-lang-row{font-family:'Noto Sans Thai','Leelawadee UI',Thonburi,Tahoma,system-ui,sans-serif}";
  document.head.appendChild(st);}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
})();

/*shareFB1735: trang co slot chia se ma chua nap share.js (phap ly/nhat ky)
  thi tu nap ban moi, du 4 nut ke ca cache cu; khong cham trang chu chot*/
(function(){if(location.pathname==="/"||location.pathname==="/index.html")return;
 function go(){if(!document.querySelector("[data-dh-share]"))return;
  if(document.querySelector('script[src*="share.js"]'))return;
  var sc=document.createElement("script");sc.src="/share.js?v=20261226audioNoiDoan2235"/*kiemKhach1222-1148*//*kiemKhach1222-1153*//*tach3TheGioi2212*/;sc.defer=true;document.body.appendChild(sc);}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();})();

/*lll1213: lll = Lang nghe Luan giai Long an, chan trang trang con, trang chu nguyen*/
(function(){if(location.pathname==="/"||location.pathname==="/index.html")return;
 function fix(){var foot=document.querySelector("footer");if(!foot||foot.querySelector(".dh-lll1213")||foot.textContent.indexOf("Lắng nghe · Luận giải · Lòng an")>-1)return;/*kiemKhach0428*/
  if(["en","cn"].indexOf(location.pathname.split("/")[1])>-1)return;/*loaiTiengAnh0543*/
  var d=document.createElement("p");d.className="dh-lll1213";
  d.textContent="lll.vn — Lắng nghe · Luận giải · Lòng an";
  d.style.cssText="font-weight:700;font-size:16px;margin:10px 0 2px;color:inherit";
  foot.insertBefore(d,foot.firstChild);}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();})();

/*ngayAm1240: trang con hien ngay am tren dau, bam xem chi tiet ngay, trang chu nguyen*/
(function(){if(location.pathname!=="/xem-que")return;/*lichAmXemQue1531: lich am chi o muc Xem que*/
 /*loaiTiengAnh0543: xem-que trang Viet luon tieng Viet*/
 function jd(dd,mm,yy){var a=Math.floor((14-mm)/12),y=yy+4800-a,m=mm+12*a-3;return dd+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045}
 function nm(k){var T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180;var J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;J+=0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);var M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3,Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3,F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;var C=0.1734*Math.sin(M*dr)+0.0021*Math.sin(2*M*dr)-0.4068*Math.sin(Mp*dr)+0.0161*Math.sin(2*Mp*dr)-0.0004*Math.sin(3*Mp*dr)+0.0104*Math.sin(2*F*dr)-0.0051*Math.sin((M+Mp)*dr)-0.0074*Math.sin((M-Mp)*dr)+0.0004*Math.sin((2*F+M)*dr)-0.0004*Math.sin((2*F-M)*dr)-0.0006*Math.sin((2*F+Mp)*dr)+0.0010*Math.sin((2*F-Mp)*dr)+0.0005*Math.sin((2*Mp+M)*dr);var dt=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3:-0.000278+0.000265*T+0.000262*T2;return J+C-dt}
 function sl(j){var T=(j-2451545)/36525,T2=T*T,dr=Math.PI/180;var M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2;var L0=280.46645+36000.76983*T+0.0003032*T2;var DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(M*dr)+(0.019993-0.000101*T)*Math.sin(2*M*dr)+0.000290*Math.sin(3*M*dr);var L=(L0+DL)*dr;L-=Math.PI*2*Math.floor(L/(Math.PI*2));return Math.floor(L/Math.PI*6)}
 function nmd(k){return Math.floor(nm(k)+0.5+7/24)} function sld(j){return sl(j-0.5-7/24)}
 function m11(yy){var off=jd(31,12,yy)-2415021,k=Math.floor(off/29.530588853),n=nmd(k);if(sld(n)>=9)n=nmd(k-1);return n}
 function leapOff(a11){var k=Math.floor((a11-2415021.076998695)/29.530588853+0.5),last=0,i=1,arc=sld(nmd(k+i));do{last=arc;i++;arc=sld(nmd(k+i))}while(arc!==last&&i<14);return i-1}
 function toLunar(dd,mm,yy){var dn=jd(dd,mm,yy),k=Math.floor((dn-2415021.076998695)/29.530588853),ms=nmd(k+1);if(ms>dn)ms=nmd(k);var a11=m11(yy),b11=a11,ly;if(a11>=ms){ly=yy;a11=m11(yy-1)}else{ly=yy+1;b11=m11(yy+1)}var ld=dn-ms+1,diff=Math.floor((ms-a11)/29),leap=false,lm=diff+11;if(b11-a11>365){var ldf=leapOff(a11);if(diff>=ldf){lm=diff+10;if(diff===ldf)leap=true}}if(lm>12)lm-=12;if(lm>=11&&diff<4)ly-=1;return{day:ld,month:lm,year:ly,leap:leap}}
 var CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"],CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
 function go(){if(document.querySelector(".dh-ngayAm1240"))return;
  var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));
  var dd=now.getDate(),mm=now.getMonth()+1,yy=now.getFullYear(),hh=now.getHours();
  var lun=toLunar(dd,mm,yy);
  var yi=((lun.year-4)%60+60)%60,yCan=yi%10,yChi=yi%12;
  var mCan=([2,4,6,8,0][yCan%5]+lun.month-1)%10,mChi=(lun.month+1)%12;
  var di=((jd(dd,mm,yy)-11)%60+60)%60,dCan=di%10,dChi=di%12;
  var hChi=Math.floor(((hh+1)%24)/2),hCan=([0,2,4,6,8][dCan%5]+hChi)%10;
  var thu=["Chủ nhật","Thứ hai","Thứ ba","Thứ tư","Thứ năm","Thứ sáu","Thứ bảy"][now.getDay()];
  var tiet=[[1,5,"Tiểu hàn"],[1,20,"Đại hàn"],[2,4,"Lập xuân"],[2,19,"Vũ thủy"],[3,5,"Kinh trập"],[3,20,"Xuân phân"],[4,4,"Thanh minh"],[4,20,"Cốc vũ"],[5,5,"Lập hạ"],[5,21,"Tiểu mãn"],[6,5,"Mang chủng"],[6,21,"Hạ chí"],[7,7,"Tiểu thử"],[7,22,"Đại thử"],[8,7,"Lập thu"],[8,23,"Xử thử"],[9,7,"Bạch lộ"],[9,23,"Thu phân"],[10,8,"Hàn lộ"],[10,23,"Sương giáng"],[11,7,"Lập đông"],[11,22,"Tiểu tuyết"],[12,7,"Đại tuyết"],[12,21,"Đông chí"]];
  var tk="Đông chí";for(var i=0;i<tiet.length;i++){if(mm>tiet[i][0]||(mm===tiet[i][0]&&dd>=tiet[i][1]))tk=tiet[i][2]}
  var gioTot=[[0,1,3,6,8,9],[2,3,5,8,10,11],[0,1,4,5,7,10],[0,2,3,6,7,9],[2,4,5,8,9,11],[1,4,6,7,10,11]][dChi%6];
  var gioTxt=gioTot.map(function(c){var s=(c*2+23)%24;return CHI[c]+" "+s+"h–"+((s+2)%24)+"h"}).join(" · ");
  var hanh=[["Mộc","xanh lá","3, 8"],["Mộc","xanh lá","3, 8"],["Hỏa","đỏ","2, 7"],["Hỏa","đỏ","2, 7"],["Thổ","vàng, nâu","5, 0"],["Thổ","vàng, nâu","5, 0"],["Kim","trắng","4, 9"],["Kim","trắng","4, 9"],["Thủy","đen, xanh dương","1, 6"],["Thủy","đen, xanh dương","1, 6"]][dCan];
  var huong=["Đông Bắc","Tây Bắc","Tây Nam","Chính Nam","Đông Nam","Đông Bắc","Tây Bắc","Tây Nam","Chính Nam","Đông Nam"][dCan];
  var wrap=document.createElement("div");wrap.className="dh-ngayAm1240";
  wrap.style.cssText="margin:14px 0;box-sizing:border-box";wrap.setAttribute("aria-label","Lịch âm hôm nay");
  var btn=document.createElement("button");btn.type="button";btn.setAttribute("aria-expanded","false");
  btn.style.cssText="width:100%;min-height:56px;border:1.5px solid #C9A86A;background:#FFF6E3;color:#173831;border-radius:14px;font-size:17px;font-weight:700;padding:10px 14px;cursor:pointer;text-align:center;line-height:1.45";
  btn.textContent="Lịch âm hôm nay · "+thu+" "+dd+"/"+mm+" · Âm lịch "+lun.day+"/"+lun.month+(lun.leap?" nhuận":"")+" "+CAN[yCan]+" "+CHI[yChi]+" · Ngày "+CAN[dCan]+" "+CHI[dChi]+" — bấm xem chi tiết ngày";
  var panel=document.createElement("div");panel.hidden=true;
  panel.style.cssText="background:#FFFBF3;border:1.5px solid #C9A86A;border-radius:14px;margin-top:8px;padding:16px 18px;color:#173831;font-size:17px;line-height:1.65;text-align:left";
  panel.innerHTML="<p style='margin:0 0 8px'><strong>"+thu+" "+dd+" tháng "+mm+" năm "+yy+"</strong> · Âm lịch <strong>"+lun.day+" tháng "+lun.month+(lun.leap?" nhuận":"")+", năm "+CAN[yCan]+" "+CHI[yChi]+"</strong></p>"
   +"<p style='margin:0 0 8px'>Ngày <strong>"+CAN[dCan]+" "+CHI[dChi]+"</strong> · Tháng "+CAN[mCan]+" "+CHI[mChi]+" · Giờ này "+CAN[hCan]+" "+CHI[hChi]+" · Tiết "+tk+"</p>"
   +"<p style='margin:0 0 8px'><strong>Giờ tốt trong ngày:</strong> "+gioTxt+"</p>"
   +"<p style='margin:0 0 8px'><strong>Màu hợp:</strong> "+hanh[1]+" · <strong>Số may mắn:</strong> "+hanh[2]+" · <strong>Hướng xuất hành:</strong> "+huong+"</p>"
   +"<p style='margin:0'>Tuổi cần lưu ý hôm nay: "+CHI[(dChi+6)%12]+". Đây là thông tin lịch tham khảo, việc quan trọng con vẫn cân nhắc kỹ trước khi quyết.</p>";
  btn.onclick=function(){panel.hidden=!panel.hidden;btn.setAttribute("aria-expanded",panel.hidden?"false":"true")};
  wrap.appendChild(btn);wrap.appendChild(panel);
  var intro=document.getElementById("xqIntro");
  if(intro&&intro.parentNode)intro.parentNode.insertBefore(wrap,intro.nextSibling);
  else{var main=document.querySelector("main");if(main)main.insertBefore(wrap,main.firstChild)}
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();})();/*ngayAm1240*/

/*bct0733: chan trang Viet them link Cong bo thong tin (8 chinh sach BCT),
  khong cham trang chu chot, khong gan logo da thong bao khi chua duoc xac nhan*/
(function(){var p=location.pathname;if(p==="/"||p==="/")return;
 if(/^\/(en|cn)\//.test(p))return;
 function fix(){var foot=document.querySelector("footer");if(!foot)return;
  if(foot.querySelector('a[href$="cong-bo-thong-tin"]'))return;
  var nav=foot.querySelector("nav")||foot;
  var a=document.createElement("a");a.href="/cong-bo-thong-tin";a.textContent="Công bố thông tin";
  a.style.cssText="display:inline-flex;align-items:center;min-height:48px;padding:6px 10px;font-weight:700";
  nav.appendChild(a);}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();})();

/*admin0639: nap do luong rieng tu (dem truy cap/luan, khong noi dung)*/
(function(){try{
if(document.querySelector('script[src*="do-luong0639"]'))return;
var sc=document.createElement("script");
sc.src="/assets/do-luong0639.js?v=admin0639";
sc.defer=true;
(document.body||document.head).appendChild(sc);
}catch(e){}})();
/*admin0639*/

/*raSoat1826: doc tiep do dang - chi trang bai /baiviet/*.html, luu tren may khach*/
(function(){try{
var p=location.pathname;
if(!/^\/baiviet\/[^\/]+\.html$/.test(p))return;
var href=p.split('/').pop();
var title=(document.querySelector('h1')||{}).textContent||document.title;
title=String(title).trim().slice(0,180);
function save(pct){
 try{
  if(pct>=92){
   var done=JSON.parse(localStorage.getItem('dhtl_da_doc')||'{}');
   done[href]=1;localStorage.setItem('dhtl_da_doc',JSON.stringify(done));
   var cur=JSON.parse(localStorage.getItem('dhtl_doc_tiep')||'null');
   if(cur&&cur.h===href)localStorage.removeItem('dhtl_doc_tiep');
  }else{
   localStorage.setItem('dhtl_doc_tiep',JSON.stringify({h:href,a:title,pct:pct,at:Date.now()}));
  }
 }catch(e){}
}
var last=0;
function onScroll(){
 var now=Date.now();if(now-last<800)return;last=now;
 var max=document.documentElement.scrollHeight-innerHeight;
 var pct=max>0?Math.round(scrollY/max*100):0;
 if(pct>=3)save(pct);
}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('pagehide',function(){
 var max=document.documentElement.scrollHeight-innerHeight;
 var pct=max>0?Math.round(scrollY/max*100):0;
 if(pct>=3)save(pct);
});
}catch(e){}})();
