/* Đồng Hành — lớp giao diện chung: thanh dưới điện thoại, hiện dần khi cuộn,
   đóng menu khi chọn mục, bóng đầu trang, nút lên đầu trang.
   Thầy phê 16/12/2026 11:07: giao diện chưa mượt, chưa chuẩn. */
(function(){
"use strict";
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
 user:icon('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/>')
};
var ITEMS=[
 {key:"home",label:"Trang chủ",href:base+"./",icon:ICONS.home},
 {key:"ask",label:"Hỏi việc",href:base+"#hoi",icon:ICONS.ask,hash:"#hoi"},
 {key:"chart",label:"Lá số",href:base+"#nen-tang",icon:ICONS.chart,hash:"#nen-tang"},
 {key:"book",label:"Bài viết",href:base+"baiviet/",icon:ICONS.book},
 {key:"user",label:"Tài khoản",href:base+"#tai-khoan",icon:ICONS.user,hash:"#tai-khoan"}
];

function buildBottomNav(){
 if(document.querySelector(".dh-bottomnav"))return;
 var nav=document.createElement("nav");
 nav.className="dh-bottomnav";
 nav.setAttribute("aria-label","Điều hướng chính");
 ITEMS.forEach(function(it){
  var a=document.createElement("a");
  a.href=it.href;a.dataset.key=it.key;
  a.innerHTML=it.icon+"<span>"+it.label+"</span>";
  nav.appendChild(a);
 });
 document.body.appendChild(nav);
 markActive();
}
function markActive(){
 var nav=document.querySelector(".dh-bottomnav");if(!nav)return;
 var path=location.pathname,hash=location.hash,key="home";
 if(path.indexOf("/baiviet/")>-1)key="book";
 else if(hash==="#hoi")key="ask";
 else if(hash==="#nen-tang")key="chart";
 else if(hash==="#tai-khoan")key="user";
 else if(path!=="/"&&path!=="/index.html"&&base==="")key="";
 nav.querySelectorAll("a").forEach(function(a){
  var on=a.dataset.key===key;
  a.classList.toggle("dh-on",on);
  if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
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
 top.setAttribute("aria-label","Lên đầu trang");
 top.innerHTML=icon('<path d="M12 19V6M6 11l6-6 6 6"/>');
 top.addEventListener("click",function(){
  window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
 });
 document.body.appendChild(top);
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
 closeMenuOnPick();
 revealOnScroll();
 headerShadowAndTop();
 window.addEventListener("hashchange",markActive);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
})();
