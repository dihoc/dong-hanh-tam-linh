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
var LANG=(document.documentElement.lang||"vi").toLowerCase();
var seg=location.pathname.split("/")[1];
if(["en","th","ko","ja","es","fil","fr","pt","hi","zh-tw"].indexOf(seg)>-1)LANG=seg;
else{try{var _ql=new URLSearchParams(location.search).get("lang");if(_ql&&["vi","en","th","ko","ja","es","fil","fr","hi","pt","zh-tw"].indexOf(_ql)>-1/*kiemKhach0955*//*kiemKhach0326b*/){LANG=_ql;localStorage.setItem("dhtl_lang",_ql)}else LANG=localStorage.getItem("dhtl_lang")||LANG}catch(e){}}
if(LANG!=="zh-tw")LANG=LANG.split("-")[0];
var LBL={
 vi:{home:"Trang chủ",ask:"Xem quẻ",chart:"Lá số",book:"Bài viết",teacher:"Hỏi thầy",login:"Đăng nhập",account:"Tài khoản của con" /*bangThuong1959*/,nav:"Điều hướng chính",top:"Lên đầu trang"},
 en:{home:"Home",ask:"Readings",chart:"My chart",book:"Articles",teacher:"Ask the teacher",login:"Log in",account:"Your account",nav:"Main navigation",top:"Back to top"},
 th:{home:"หน้าแรก",ask:"ดูดวง",chart:"ดวงของฉัน",book:"บทความ",teacher:"ถามอาจารย์",login:"เข้าสู่ระบบ",account:"บัญชีของคุณ",nav:"เมนูหลัก",top:"กลับขึ้นด้านบน"},
 ko:{home:"홈",ask:"점보기",chart:"내 차트",book:"글",teacher:"선생님께 묻기",login:"로그인",account:"내 계정",nav:"주요 메뉴",top:"맨 위로"},
 ja:{home:"ホーム",ask:"占い",chart:"私の星図",book:"記事",teacher:"先生に聞く",login:"ログイン",account:"あなたのアカウント",nav:"メインメニュー",top:"トップへ戻る"},
 es:{home:"Inicio",ask:"Lecturas",chart:"Mi carta",book:"Artículos",teacher:"Preguntar al maestro",login:"Iniciar sesión",account:"Tu cuenta",nav:"Navegación principal",top:"Volver arriba"},
 fil:{home:"Simula",ask:"Pagbasa",chart:"Aking tsart"/*kiemKhach0955*/,book:"Mga artikulo",teacher:"Magtanong",login:"Mag-log in",account:"Iyong account",nav:"Pangunahing nabigasyon",top:"Bumalik sa itaas"},
 fr:{home:"Accueil",ask:"Tirages",chart:"Mon thème",book:"Articles",teacher:"Demander",login:"Se connecter",account:"Votre compte",nav:"Navigation principale",top:"Retour en haut"},
 pt:{home:"Início",ask:"Leituras",chart:"Meu mapa",book:"Artigos",teacher:"Perguntar",login:"Entrar",account:"Sua conta",nav:"Navegação principal",top:"Voltar ao topo"},
 hi:{home:"होम",ask:"पठन",chart:"मेरी कुंडली",book:"लेख",teacher:"गुरु से पूछें",login:"लॉग इन",account:"आपका खाता",nav:"मुख्य नेविगेशन",top:"ऊपर जाएं"},
 "zh-tw":{home:"首頁",ask:"占卜",chart:"我的星盤",book:"文章",teacher:"問老師",login:"登入",account:"您的帳戶",nav:"主要導覽",top:"回到頂部"}
};
var T=LBL[LANG]||LBL.vi;
var loggedIn=false;
try{loggedIn=!!localStorage.getItem("dhtl_session")&&!!JSON.parse(localStorage.getItem("dhtl_account")||"null")}catch(e){}
/* Trang ngoại ngữ: giữ tiếng đã chọn khi về trang chủ hỏi việc/lá số/tài khoản */
/* 5 tiếng live giữ tiếng; trang chờ dẫn bản English như nút đăng nhập */
var q=LANG==="vi"?"":("?lang="+((["en","th","ko","ja","es"].indexOf(LANG)>-1)?LANG:"en"));
var ITEMS=[
 {key:"home",label:T.home,href:base+"./",icon:ICONS.home},
 {key:"ask",label:T.ask,href:base+"xem-que.html"+q,icon:ICONS.ask},
 {key:"chart",label:T.chart,href:base+"tu-vi-online.html"+q,icon:ICONS.chart},
 {key:"teacher",label:T.teacher,href:base+"hoi-thay.html"+q,icon:ICONS.mic},/*kiemKhach0326: menu day muc 4 Hoi thay moi tieng*/
 {key:"user",label:T.account/*chanTrang2246*/,href:base+"tai-khoan.html"+q,icon:ICONS.user}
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
window.dhtlRefreshAuthNav=function(){try{loggedIn=!!localStorage.getItem("dhtl_session")&&!!JSON.parse(localStorage.getItem("dhtl_account")||"null")}catch(e){loggedIn=false}var a=document.querySelector('.dh-bottomnav a[data-key="user"] span');if(a)a.textContent=T.account/*chanTrang2246*/};
window.addEventListener("storage",function(e){if(e.key==="dhtl_session"||e.key==="dhtl_account")window.dhtlRefreshAuthNav()});
function markActive(){
 var nav=document.querySelector(".dh-bottomnav");if(!nav)return;
 var path=location.pathname,hash=location.hash,key="home";
 if(path.indexOf("/baiviet/")>-1)key="book";
 else if(path.indexOf("xem-que")>-1||path.indexOf("xem-chi-tay")>-1||path.indexOf("giai-giac-mo")>-1||path.indexOf("tarot-online")>-1||path.indexOf("than-so-hoc-online")>-1||path.indexOf("xem-nhan-tuong")>-1||path.indexOf("xem-ngay-tot")>-1||path.indexOf("xem-so-dien-thoai")>-1||path.indexOf("van-2027-theo-tuoi")>-1||path.indexOf("tu-vi-cho-con")>-1||path.indexOf("check-in-cam-xuc")>-1||path.indexOf("hom-nay-cua-con")>-1||path.indexOf("ung-nghiem-la-so")>-1||path.indexOf("bang-tra-100-que")>-1)key="ask";/*kiemKhach2235*//*kiemKhach1724+1843: tron ho cong cu Xem que + 5 trang tinh nang sang muc Xem que*/
 else if(path.indexOf("tu-vi-online.html")>-1)key="chart";
 else if(path.indexOf("hoi-thay.html")>-1)key="teacher";
 else if(path.indexOf("tai-khoan.html")>-1||path.indexOf("diem.html")>-1||path.indexOf("chia-se.html")>-1||path.indexOf("nhat-ky.html")>-1||path.indexOf("thanh-toan.html")>-1)key="user";/*kiemKhach1643+1843: trang con cua Tai khoan (ke ca thanh-toan) sang muc Tai khoan o menu day*/
 else if(path!=="/"&&path!=="/index.html"&&base==="")key="";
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
   menu.querySelectorAll('a[href$="tai-khoan.html"],a[href*="tai-khoan.html?"]').forEach(function(a){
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
 try{if(getComputedStyle(top).position!=="fixed"){top.style.cssText="position:fixed;right:14px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:59;width:50px;height:50px;border-radius:50%;border:1px solid #E4D9C4;background:#FFFBF3;color:#173831;box-shadow:0 4px 16px rgba(23,56,49,.18);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .25s";var _st=document.createElement("style");_st.textContent=".dh-top.dh-show{opacity:1!important;pointer-events:auto!important}";document.head.appendChild(_st);}}catch(e){}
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
  o chan bai. Trang chu chot: khong chen gi o "/" va "/index.html".*/
(function(){"use strict";
var path=location.pathname;
if(path==="/"||path==="/index.html")return;
var lang="vi";try{lang=new URLSearchParams(location.search).get("lang")||localStorage.getItem("dhtl_lang")||"vi"}catch(e){}
if(["vi","en","th","ko","ja","es","fil","fr","hi","pt","zh-tw"].indexOf(lang)<0)lang="vi";/*kiemKhach0955*/
var NOTE={en:"Some parts of this page are still in Vietnamese. The teacher is translating them gradually.",
 th:"บางส่วนของหน้านี้ยังเป็นภาษาเวียดนาม ครูกำลังแปลให้ทีละน้อย",
 ko:"이 페이지의 일부는 아직 베트남어입니다. 선생님이 조금씩 번역하고 있습니다.",
 ja:"このページの一部はまだベトナム語です。先生が少しずつ翻訳しています。",
 es:"Algunas partes de esta página aún están en vietnamita. El maestro las está traduciendo poco a poco.",
 fil:"Ang ilang bahagi ng pahinang ito ay nasa Vietnamese pa. Isinasalin ito ng guro nang paunti-unti.",
 fr:"Certaines parties de cette page sont encore en vietnamien. Le maître les traduit peu à peu.",
 hi:"इस पृष्ठ के कुछ भाग अभी वियतनामी में हैं। गुरु इन्हें धीरे-धीरे अनुवाद कर रहे हैं।",
 pt:"Algumas partes desta página ainda estão em vietnamita. O mestre está a traduzi-las pouco a pouco.",
 "zh-tw":"本頁部分內容仍為越南文，老師正在逐步翻譯。"};/*kiemKhach0955*/
var LANGS=[["vi","Tiếng Việt"],["en","English"],["th","ไทย"],["ko","한국어"],["ja","日本語"],["es","Español"],["fil","Filipino","/fil/"],["fr","Français","/fr/"],["hi","हिन्दी","/hi/"],["pt","Português","/pt/"],["zh-tw","繁體中文","/zh-tw/"]];/*kiemKhach0955*/
function ready(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn()}
ready(function(){
 var main=document.querySelector("main")||document.body;
 if(lang!=="vi"&&NOTE[lang]&&!document.querySelector(".dh-lang-note")){
  var n=document.createElement("p");n.className="dh-lang-note";n.textContent=NOTE[lang];
  n.style.cssText="background:#FFF6E3;color:#173831;border:1px solid #E4D9C4;border-radius:12px;padding:12px 16px;font-size:17px;line-height:1.55;margin:12px auto;max-width:760px";
  main.insertBefore(n,main.firstChild);
 }
 if(lang!=="vi"){/*kiemKhach0543: tieu de tab theo tieng khach*/
  var T={en:{"hoan-tien":"Refund of unused points","dieu-khoan":"Terms","chinh-sach-rieng-tu":"Privacy","baiviet":"Articles","article":"Article (in Vietnamese)"},
   th:{"hoan-tien":"การคืนแต้มที่ยังไม่ได้ใช้","dieu-khoan":"เงื่อนไข","chinh-sach-rieng-tu":"ความเป็นส่วนตัว","baiviet":"บทความ","article":"บทความ (ภาษาเวียดนาม)"},
   ko:{"hoan-tien":"사용하지 않은 포인트 환불","dieu-khoan":"이용 약관","chinh-sach-rieng-tu":"개인정보","baiviet":"글","article":"글 (베트남어)"},
   ja:{"hoan-tien":"未使用ポイントの返金","dieu-khoan":"利用規約","chinh-sach-rieng-tu":"プライバシー","baiviet":"記事","article":"記事（ベトナム語）"},
   es:{"hoan-tien":"Reembolso de puntos sin usar","dieu-khoan":"Términos","chinh-sach-rieng-tu":"Privacidad","baiviet":"Artículos","article":"Artículo (en vietnamita)"}}[lang];
  if(T){var key=(/^\/baiviet\/[^/]+\.html$/.test(path)&&!/Không tìm thấy/.test(document.title))?"article":path.replace(/^\//,"").replace(/\.html$/,"").replace(/\/$/,"");
   if(T[key])document.title=T[key]+" — Đồng Hành Tâm Linh";}
 }
 if(lang!=="vi"){document.querySelectorAll("a[href]").forEach(function(a){var h=a.getAttribute("href")||"";if(/^(https?:|mailto:|tel:|#)/.test(h)||h.indexOf("lang=")>-1)return;if(/(\.html|\/|^\.\/$|^\.\.\/$)/.test(h))a.setAttribute("href",h+(h.indexOf("?")>-1?"&":"?")+"lang="+lang);});}/*kiemKhach0113c*/
 var foot=document.querySelector("footer");
 if(foot&&!document.querySelector(".dh-lang-row")){
  var row=document.createElement("nav");row.className="dh-lang-row";row.setAttribute("aria-label","Language");
  row.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0";
  LANGS.forEach(function(L){
   var a=document.createElement("a");a.textContent=L[1];
   a.href=L[2]||(path+(L[0]==="vi"?"":"?lang="+L[0]));/*kiemKhach0955*/
   a.style.cssText="display:inline-flex;align-items:center;min-height:48px;padding:6px 14px;border:1px solid #cbbd93;border-radius:999px;color:#173831;background:#fff;font-size:16px;font-weight:700;text-decoration:none"+(L[0]===lang?";background:#173831;color:#FFFBF3":"");
   a.addEventListener("click",function(){try{localStorage.setItem("dhtl_lang",L[0])}catch(e){}});
   row.appendChild(a);
  });
  foot.appendChild(row);
  /*kiemKhach0839: an nav ma tieng tinh, tranh hai menu chon tieng trung nhau*/
  foot.querySelectorAll("nav").forEach(function(n){if(n!==row&&n.querySelector("a[hreflang]"))n.style.display="none";});
 }
 /* Bai viet: chia se + hoi san + phap ly chan bai */
 if(/^\/baiviet\/[^/]+\.html$/.test(path)&&!/Không tìm thấy/.test(document.title)){/*kiemKhach0543b: 404 khong chen chia se bai viet*/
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
    es:["¿Quieres preguntar por tu asunto? La primera pregunta es gratis; cada pregunta extra cuesta 10 puntos.","Preguntar al maestro"]}[lang]||null;
   if(ASK){
    var ask=document.createElement("p");ask.className="dh-ask-head";
    ask.style.cssText="background:#FFF6E3;color:#173831;border:1px solid #E4D9C4;border-radius:12px;padding:10px 14px;font-size:16px;line-height:1.55;margin:12px 0";
    ask.appendChild(document.createTextNode(ASK[0]+" "));
    var askA=document.createElement("a");askA.textContent=ASK[1];
    askA.href="../hoi-thay.html"+(topic?"?hoi="+encodeURIComponent("Thầy ơi, con muốn hỏi về bài \u201c"+topic+"\u201d: "):"")+(lang!=="vi"?(topic?"&":"?")+"lang="+lang:"");
    askA.style.cssText="display:inline-flex;align-items:center;min-height:48px;padding:4px 10px;color:#A33E22;font-weight:700";
    ask.appendChild(askA);
    h1.parentNode.insertBefore(ask,h1.nextSibling);
   }
  }
  document.querySelectorAll('a[href$="hoi-thay.html"]').forEach(function(a){
   if(topic)a.href="../hoi-thay.html?hoi="+encodeURIComponent("Thầy ơi, con muốn hỏi về bài “"+topic+"”: ");
  });
  if(foot&&!/chinh-sach-rieng-tu/.test(foot.innerHTML)){
   var legal=document.createElement("nav");legal.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0";
   [["../chinh-sach-rieng-tu.html","Riêng tư"],["../dieu-khoan.html","Điều khoản"],["../hoan-tien.html","Hoàn tiền"]]/*kiemKhach0543: tron bo ba mot noi, khong tach chan bai*/.forEach(function(L){
    var a=document.createElement("a");a.href=L[0];a.textContent=L[1];
    a.style.cssText="display:inline-flex;align-items:center;min-height:48px;padding:6px 10px;color:#A33E22;font-size:17px;font-weight:700";
    legal.appendChild(a);
   });
   foot.insertBefore(legal,foot.firstChild);
  }
  if(!document.querySelector("[data-dh-share]")){
   var slot=document.createElement("div");slot.setAttribute("data-dh-share",topic||"Đồng Hành Tâm Linh");
   if(foot&&foot.parentNode)foot.parentNode.insertBefore(slot,foot);else main.appendChild(slot);
   var sc=document.createElement("script");sc.src="../share.js?v=20261221kiemKhach0720";sc.defer=true;
   document.body.appendChild(sc);
  }
 }
});
})();

/*kiemKhach0310: chan bai viet bo link trung + slogan cung con (khong cham trang chu)*/
(function(){if(!/\/baiviet\/.+\.html$/.test(location.pathname))return;
 function fix(){var foot=document.querySelector('footer');if(!foot)return;
  foot.querySelectorAll('p').forEach(function(p){
   if(p.textContent.indexOf('Đồng hành cùng bạn')>=0)
    p.textContent=p.textContent.replace('Đồng hành cùng bạn','Đồng hành cùng con');});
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
 if(path==="/"||path==="/index.html")return;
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
  if(/^\/baiviet\//.test(path)){/*kiemKhach0417b bai viet: an thanh tren + nav chan cu*/
   var nf=foot.querySelector("nav.foot");if(nf)nf.style.display="none";
   var hs=document.querySelector("header.site");if(hs)hs.style.display="none";}
  var base=(/\/baiviet\//.test(path)||/^\/(en|th|ko|ja|es|fil|fr|hi|pt|zh-tw)\//.test(path))?"../":"";/*kiemKhach0955*/
  var lang="";try{var q=new URLSearchParams(location.search).get("lang");
   if(q&&q!=="vi")lang="?lang="+q;}catch(e){}
  /*kiemKhach0839: nhan bo ba phap ly theo tieng khach, ke ca trang /en/ /ja/ khong co ?lang=*/
  var seg=path.split("/")[1];var tl=seg;
  try{var tq=new URLSearchParams(location.search).get("lang");if(tq)tl=tq;}catch(e){}
  var TL={en:["Articles","About","Privacy","Terms","Refunds"],th:["บทความ","เกี่ยวกับเรา","ความเป็นส่วนตัว","เงื่อนไข","การคืนแต้ม"],ko:["글","소개","개인정보","이용 약관","환불"],ja:["記事","私たちについて","プライバシー","利用規約","返金"],es:["Artículos","Nosotros","Privacidad","Términos","Reembolsos"],fil:["Mga artikulo","Tungkol sa amin","Pagkapribado","Mga tuntunin","Refund ng puntos"],fr:["Articles","À propos","Confidentialité","Conditions","Remboursement"],hi:["लेख","हमारे बारे में","गोपनीयता","शर्तें","अंक वापसी"],pt:["Artigos","Sobre nós","Privacidade","Termos","Reembolso"],"zh-tw":["文章","關於我們","隱私","條款","點數退款"]}[tl]||["Bài viết","Giới thiệu","Riêng tư","Điều khoản","Hoàn tiền"];/*kiemKhach0955*/
  var trio=[[base+"baiviet/",TL[0]],[base+"gioi-thieu.html",TL[1]],
            [base+"chinh-sach-rieng-tu.html",TL[2]],
            [base+"dieu-khoan.html",TL[3]],
            [base+"hoan-tien.html",TL[4]]];/*kiemKhach0955*/
  /*kiemKhach0839b: hang chon tieng href chua ten trang hien tai, khong tinh la link phap ly*/
  var missing=trio.filter(function(L){var f=L[0].replace("../","");
   return ![].some.call(foot.querySelectorAll("a[href]"),function(a){
    return !a.closest(".dh-lang-row")&&(a.getAttribute("href")||"").indexOf(f)>-1;});});
  if(missing.length&&!foot.querySelector(".dh-legal0417")){
   var nav=document.createElement("nav");nav.className="dh-legal0417";
   nav.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:8px auto;max-width:640px";/*kiemKhach0509*/
   missing.forEach(function(L){var a=document.createElement("a");
    a.href=L[0]+lang;a.textContent=L[1];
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
 if(path==="/"||path==="/index.html")return;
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
  var base=/^\/(baiviet|en|th|ko|ja|es|fil|fr|hi|pt|zh-tw)\//.test(location.pathname)?"../":"";
  var sc=document.createElement("script");sc.src=base+"share.js?v=20261221kiemKhach0720";sc.defer=true;document.body.appendChild(sc);}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();})();
