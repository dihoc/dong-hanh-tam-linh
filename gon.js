/* Làm gọn trang chủ: bấm liên kết tới mục phụ thì tự mở hộp chứa mục đó
   rồi cuộn tới, khách không phải tự tìm (thầy lệnh 16/12/2026 11:16). */
(function(){
"use strict";
function openFor(hash){
 if(!hash||hash.length<2)return false;
 var el;
 try{el=document.querySelector(hash)}catch(e){return false}
 if(!el)return false;
 var box=el.closest?el.closest("details.gonBox"):null;
 if(box&&!box.open)box.open=true;
 var mini=el.closest?el.closest("details.gonMini"):null;
 if(mini&&!mini.open)mini.open=true;
 return !!box;
}
function go(hash){
 if(!openFor(hash))return;
 var el=document.querySelector(hash);
 if(el)setTimeout(function(){el.scrollIntoView({behavior:"smooth",block:"start"})},60);
}
document.addEventListener("click",function(e){
 var a=e.target.closest?e.target.closest('a[href^="#"]'):null;
 if(!a)return;
 var hash=a.getAttribute("href");
 if(openFor(hash)){
  e.preventDefault();
  if(location.hash!==hash)history.pushState(null,"",hash);
  go(hash);
 }
});
window.addEventListener("hashchange",function(){go(location.hash)});
if(location.hash)go(location.hash);
})();
