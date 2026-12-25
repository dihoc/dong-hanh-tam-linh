/*raSoat1826: muc luc bai viet nhe + bai hom nay theo lich am/tuoi + doc tiep + lo trinh 7 ngay.
Du lieu the bai o baiviet-index-1826.json tai luoi; chi luu tren may khach, khong gui di dau.*/
(function(){
"use strict";
var SYN={'xin xăm':'xin xăm quan âm','xăm quan âm':'xin xăm quan âm','thần số':'thần số học','nhà ở':'phong thủy nhà ở','giải mã giấc mơ':'giấc mơ'};
function canon(t){var k=String(t||'').trim().toLowerCase();return SYN[k]||k}
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
/* Ham am lich cung mot ban voi trang lich-am (mui gio +7) de khong lech ngay */
function jd(dd,mm,yy){var a=Math.floor((14-mm)/12),y=yy+4800-a,m=mm+12*a-3;return dd+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045}
function nm(k){var T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180;var J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;J+=0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);var M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3,Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3,F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;var C=0.1734*Math.sin(M*dr)+0.0021*Math.sin(2*M*dr)-0.4068*Math.sin(Mp*dr)+0.0161*Math.sin(2*Mp*dr)-0.0004*Math.sin(3*Mp*dr)+0.0104*Math.sin(2*F*dr)-0.0051*Math.sin((M+Mp)*dr)-0.0074*Math.sin((M-Mp)*dr)+0.0004*Math.sin((2*F+M)*dr)-0.0004*Math.sin((2*F-M)*dr)-0.0006*Math.sin((2*F+Mp)*dr)+0.0010*Math.sin((2*F-Mp)*dr)+0.0005*Math.sin((2*Mp+M)*dr);var dt=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3:-0.000278+0.000265*T+0.000262*T2;return J+C-dt}
function sl(j){var T=(j-2451545)/36525,T2=T*T,dr=Math.PI/180;var M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2;var L0=280.46645+36000.76983*T+0.0003032*T2;var DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(M*dr)+(0.019993-0.000101*T)*Math.sin(2*M*dr)+0.000290*Math.sin(3*M*dr);var L=(L0+DL)*dr;L-=Math.PI*2*Math.floor(L/(Math.PI*2));return Math.floor(L/Math.PI*6)}
function nmd(k){return Math.floor(nm(k)+0.5+7/24)}function sld(j){return sl(j-0.5-7/24)}
function m11(yy){var off=jd(31,12,yy)-2415021,k=Math.floor(off/29.530588853),n=nmd(k);if(sld(n)>=9)n=nmd(k-1);return n}
function leapOff(a11){var k=Math.floor((a11-2415021.076998695)/29.530588853+0.5),last=0,i=1,arc=sld(nmd(k+i));do{last=arc;i++;arc=sld(nmd(k+i))}while(arc!==last&&i<14);return i-1}
function toLunar(dd,mm,yy){var dn=jd(dd,mm,yy),k=Math.floor((dn-2415021.076998695)/29.530588853),ms=nmd(k+1);if(ms>dn)ms=nmd(k);var a11=m11(yy),b11=a11,ly;if(a11>=ms){ly=yy;a11=m11(yy-1)}else{ly=yy+1;b11=m11(yy+1)}var ld=dn-ms+1,diff=Math.floor((ms-a11)/29),leap=false,lm=diff+11;if(b11-a11>365){var ldf=leapOff(a11);if(diff>=ldf){lm=diff+10;if(diff===ldf)leap=true}}if(lm>12)lm-=12;if(lm>=11&&diff<4)ly-=1;return{day:ld,month:lm,year:ly,leap:leap}}
var CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
function chiOf(y){return CHI[((y-4)%12+12)%12]}
var POOL=['tâm an','chữa lành','tử vi','phong thủy','kinh dịch','giấc mơ','gia đình','công việc','tiền bạc','tình cảm'];
function pickToday(cards,lun,birth){
  var pool=cards.filter(function(c){return POOL.indexOf(canon(c.t))>=0});
  if(!pool.length)pool=cards;
  var seed=lun.year+'-'+lun.month+(lun.leap?'n':'')+'-'+lun.day+'|'+(birth||'chung');
  return pool[hash(seed)%pool.length];
}
function pickWeek(cards,weekKey,birth){
  var topics=['tâm an','gia đình','phong thủy','tử vi','kinh dịch','công việc','chữa lành'],out=[],used={};
  topics.forEach(function(tp,i){
    var pool=cards.filter(function(c){return canon(c.t)===tp&&!used[c.h]});
    if(!pool.length)pool=cards.filter(function(c){return !used[c.h]});
    if(!pool.length)return;
    var c=pool[hash(weekKey+'|'+(birth||'chung')+'|'+i)%pool.length];
    used[c.h]=1;out.push(c);
  });
  return out;
}
function searchCards(cards,q,topic,nha){
  var nq=norm(q).split(/[^a-z0-9]+/).filter(Boolean);
  var nhaRe=null;
  if(nha!==null&&nha!==undefined){
    nhaRe=nha===''?/phong-thuy-(nha-o|phong-|cua-chinh|ban-tho|nha-bep|nha-ve-sinh|cau-thang|ban-cong)|huong-nha|guong-dat-trong-nha|so-nha|be-ca-phong-thuy|tuong-phong-thuy|chon-ngay-dong-tho/
      :{'cửa chính':/cua-chinh/,'bếp':/nha-bep|-bep-/,'phòng ngủ':/phong-ngu/,'bàn thờ':/ban-tho/}[nha];
  }
  var scored=[];
  cards.forEach(function(c,i){
    if(topic&&topic!=='Tất cả'&&canon(c.t)!==canon(topic))return;
    if(nhaRe&&!nhaRe.test(c.h))return;
    if(nq.length){
      var ti=norm(c.a),all=ti+' '+norm(c.x)+' '+norm(c.t);
      var sc=0;
      for(var j=0;j<nq.length;j++){if(ti.indexOf(nq[j])>=0)sc+=3;else if(all.indexOf(nq[j])>=0)sc+=1;else return}
      scored.push({c:c,sc:sc,i:i});
    }else scored.push({c:c,sc:0,i:i});
  });
  scored.sort(function(a,b){return b.sc-a.sc||a.i-b.i});
  return scored.map(function(s){return s.c});
}
var core={canon:canon,norm:norm,hash:hash,toLunar:toLunar,chiOf:chiOf,pickToday:pickToday,pickWeek:pickWeek,searchCards:searchCards};
if(typeof module!=='undefined'&&module.exports){module.exports=core;return}
if(typeof document==='undefined')return;
/* ---------- phan trang ---------- */
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var cards=null,loading=null,curTopic='Tất cả',curNha=null,limit=24,results=null;
var listEl=document.getElementById('bvList'),countEl=document.getElementById('bvCount'),moreEl=document.getElementById('bvMore'),emptyEl=document.getElementById('bvEmpty');
function birth(){var b=parseInt(lsGet('dhtl_nam_sinh',0),10);return(b>=1900&&b<=2100)?b:0}
function load(){
  if(cards)return Promise.resolve(cards);
  if(loading)return loading;
  loading=fetch('../assets/baiviet-index-1826.json?v=kiemKhach1503HubIndex').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
    .then(function(d){cards=d;return d})
    .catch(function(){loading=null;if(countEl)countEl.textContent='Mạng đang chậm, thầy chưa tải được danh sách bài. Con bấm lại giúp thầy nhé.';throw new Error('load')});
  return loading;
}
function cardHtml(c){
  var read=lsGet('dhtl_da_doc',{})[c.h];
  return '<article class="card"><h2><a href="'+esc(c.h)+'" data-bv-open="'+esc(c.h)+'">'+esc(c.a)+'</a></h2>'
    +'<p class="meta">'+esc(c.d)+' · Chủ đề: '+esc(c.t)+(read?' · <span class="bvRead">Đã đọc</span>':'')+'</p>'
    +'<p>'+esc(c.x)+'</p><p><a href="'+esc(c.h)+'" data-bv-open="'+esc(c.h)+'"><b>Đọc thong thả nhé →</b></a></p></article>';
}
function render(){
  if(!results)return;
  var shown=results.slice(0,limit);
  listEl.innerHTML=shown.map(cardHtml).join('');
  var q=document.getElementById('bvSearch').value.trim();
  countEl.textContent=results.length
    ?(q||curTopic!=='Tất cả'||curNha!==null?'Thầy tìm thấy '+results.length+' bài cho con.':'Thư viện của thầy có '+results.length+' bài.')
      +(results.length>shown.length?' Đang hiện '+shown.length+' bài đầu.':'')
    :'';
  emptyEl.style.display=results.length?'none':'block';
  moreEl.style.display=results.length>shown.length?'block':'none';
  if(results.length>shown.length)moreEl.textContent='Xem thêm bài (còn '+(results.length-shown.length)+' bài)';
}
function apply(keep){
  if(!keep)limit=24;
  var q=document.getElementById('bvSearch').value;
  if(q.trim()&&curNha!==null){curNha=null;markChips()}
  var nr=document.getElementById('nhaORow'),nl=document.getElementById('nhaOLead');
  var showNha=!q.trim()&&(curTopic==='Tất cả'||curTopic==='Phong thủy');
  if(nr)nr.style.display=showNha?'':'none';if(nl)nl.style.display=showNha?'':'none';
  load().then(function(d){results=searchCards(d,q,curTopic,curNha);render()}).catch(function(){});
}
function markChips(){
  document.querySelectorAll('.fbtn[data-filter]').forEach(function(b){var on=b.dataset.filter===curTopic;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
  document.querySelectorAll('.fbtn[data-nha]').forEach(function(b){var on=curNha!==null&&b.dataset.nha===curNha;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
}
window.applyFilter=function(){apply(false)};
window.filterTopic=function(btn){curTopic=btn.dataset.filter;curNha=null;markChips();apply(false)};
window.filterNha=function(btn){curNha=btn.dataset.nha;curTopic='Tất cả';document.getElementById('bvSearch').value='';markChips();apply(false)};
window.bvShowMore=function(){limit+=24;if(results)render();else apply(true)};
/* doc tiep: bam mo bai la ghi lai, trang bai cap nhat % cuon qua ui.js */
document.addEventListener('click',function(e){
  var a=e.target.closest?e.target.closest('a[data-bv-open]'):null;if(!a)return;
  var card=a.closest('article');var title=card?card.querySelector('h2').textContent.trim():a.textContent.trim();
  var href=a.getAttribute('data-bv-open');
  var prev=lsGet('dhtl_doc_tiep',null);
  lsSet('dhtl_doc_tiep',{h:href,a:title,pct:(prev&&prev.h===href)?prev.pct||0:0,at:Date.now()});
});
function showResume(){
  var box=document.getElementById('bvResume');if(!box)return;
  var r=lsGet('dhtl_doc_tiep',null);
  if(!r||!r.h){box.hidden=true;return}
  box.hidden=false;
  box.innerHTML='<p class="bvKicker">Con đang đọc dở</p><h2><a href="'+esc(r.h)+'">'+esc(r.a)+'</a></h2>'
    +'<p>'+(r.pct>3?'Con đã đọc khoảng '+r.pct+'% rồi. ':'')+'Thầy giữ chỗ cho con trên máy này, con quay lại lúc nào cũng được.</p>'
    +'<p><a class="bvBtn" href="'+esc(r.h)+'">Đọc tiếp chỗ đang dở →</a> <button type="button" class="bvGhost" id="bvResumeX">Bỏ qua</button></p>';
  document.getElementById('bvResumeX').onclick=function(){try{localStorage.removeItem('dhtl_doc_tiep')}catch(e){}box.hidden=true};
}
function vnNow(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Ho_Chi_Minh'}))}
function showTodayWeek(d){
  var now=vnNow(),lun=toLunar(now.getDate(),now.getMonth()+1,now.getFullYear()),b=birth();
  var today=pickToday(d,lun,b);
  var tEl=document.getElementById('bvToday');
  if(tEl&&today){
    tEl.innerHTML='<p class="bvKicker">Bài của hôm nay · '+lun.day+'/'+lun.month+(lun.leap?' nhuận':'')+' âm lịch'+(b?' · tuổi '+chiOf(b)+' ('+b+')':'')+'</p>'
      +'<h2><a href="'+esc(today.h)+'" data-bv-open="'+esc(today.h)+'">'+esc(today.a)+'</a></h2><p>'+esc(today.x)+'</p>'
      +'<p><a class="bvBtn" href="'+esc(today.h)+'" data-bv-open="'+esc(today.h)+'">Đọc bài hôm nay →</a></p>'
      +'<p class="bvNote">Mỗi ngày thầy chọn một bài khác'+(b?' theo tuổi của con':'')+'. Mai con ghé lại, bài mới lại chờ con.</p>';
  }
  var wkEl=document.getElementById('bvWeekList');
  if(wkEl){
    var monday=new Date(now);var dow=(now.getDay()+6)%7;monday.setDate(now.getDate()-dow);
    var weekKey=monday.getFullYear()+'-'+(monday.getMonth()+1)+'-'+monday.getDate();
    var week=pickWeek(d,weekKey,b),done=lsGet('dhtl_lo_trinh_7',{}),doneThis=done[weekKey]||{};
    wkEl.innerHTML=week.map(function(c,i){
      var on=!!doneThis[c.h];
      return '<li class="'+(on?'done':'')+'"><label><input type="checkbox" data-week="'+esc(c.h)+'"'+(on?' checked':'')+'> <span>Ngày '+(i+1)+' · '+esc(c.t)+'</span></label> <a href="'+esc(c.h)+'" data-bv-open="'+esc(c.h)+'">'+esc(c.a)+'</a></li>';
    }).join('');
    var n=week.filter(function(c){return doneThis[c.h]}).length;
    var bar=document.getElementById('bvWeekBar');if(bar){bar.style.width=Math.round(n/week.length*100)+'%'}
    var st=document.getElementById('bvWeekStatus');
    if(st)st.textContent=n===week.length?'Con đã đi trọn 7 ngày rồi. Tuần sau thầy lại bày lộ trình mới nhé.':'Con đã đọc '+n+'/7 ngày. Không cần vội, mỗi ngày một bài là lòng đã khác.';
    wkEl.querySelectorAll('input[data-week]').forEach(function(cb){
      cb.onchange=function(){
        var all=lsGet('dhtl_lo_trinh_7',{});all[weekKey]=all[weekKey]||{};
        if(cb.checked)all[weekKey][cb.dataset.week]=1;else delete all[weekKey][cb.dataset.week];
        lsSet('dhtl_lo_trinh_7',all);showTodayWeek(d);
      };
    });
  }
}
function init(){
  showResume();
  var inp=document.getElementById('bvBirth');
  if(inp){
    var b=birth();if(b)inp.value=b;
    inp.addEventListener('change',function(){
      var v=parseInt(inp.value,10);
      if(v>=1900&&v<=vnNow().getFullYear()){lsSet('dhtl_nam_sinh',v);if(cards)showTodayWeek(cards)}
      else if(!inp.value){try{localStorage.removeItem('dhtl_nam_sinh')}catch(e){}if(cards)showTodayWeek(cards)}
    });
  }
  var go=function(){load().then(function(d){showTodayWeek(d);if(!results){results=searchCards(d,'',curTopic,curNha);render()}}).catch(function(){})};
  if('requestIdleCallback' in window)requestIdleCallback(go,{timeout:2500});else setTimeout(go,600);
  var s=document.getElementById('bvSearch');if(s)s.addEventListener('focus',function(){load().catch(function(){})},{once:true});
  try{
    var loc=new URLSearchParams(location.search).get('loc');
    var map={'nha-o':'','cua':'cửa chính','bep':'bếp','phong-ngu':'phong ngủ','ban-tho':'bàn thờ'};
    if(loc!==null&&loc in map){curNha=map[loc];markChips();apply(false)}
  }catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
