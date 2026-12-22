
/*dot12-1815: luan tai cho 5 tinh nang, loi thuong con-thay*/
(function(){
"use strict";
var CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
var CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
var MENH=["Kim","Thủy","Hỏa","Thổ","Mộc"];
function canChiNam(y){return CAN[(y+6)%10]+" "+CHI[(y+8)%12];}
function menhNam(y){var c=(y+6)%10,ch=(y+8)%12;var a=[1,1,2,2,3,3,4,4,5,5][c];var b=[0,0,1,1,2,2,0,0,1,1,2,2][ch]/*kiemKhach1837*/;var s=a+b;while(s>5)s-=5;return MENH[s-1];}
function tuoiMu(y){return 2027-y+1;}
var SAO_NAM=["La Hầu","Thổ Tú","Thủy Diệu","Thái Bạch","Thái Dương","Vân Hán","Kế Đô","Thái Âm","Mộc Đức"];/*kiemKhach1255*/
var SAO_NU=["Kế Đô","Vân Hán","Mộc Đức","Thái Âm","Thổ Tú","La Hầu","Thái Dương","Thái Bạch","Thủy Diệu"];
function saoHan(y,nam,nu){var t=nam-y+1;var i=(t-10)%9;if(i<0)i+=9;return (nu?SAO_NU:SAO_NAM)[i];}
function gioiTinh(){var r=document.querySelector('input[name="gioi"]:checked');return r?r.value:"";}/*kiemKhach1255*/
function kimLau(t){var r=t%9;return r===1||r===3||r===6||r===8;}
/*kiemKhach1652: Tam Tai theo chu ky chi nhu bai viet tam-tai cua site: Than Ty Thin -> Dan Mao Thin; Dan Ngo Tuat -> Than Dau Tuat; Ty Dau Suu -> Hoi Ty Suu; Hoi Mao Mui -> Ty Ngo Mui. Bang nam cung 2019-2030 cu hoan hai nhom va sai nam moc qua khu. */
function tamTai(y,nam){var b=(y+8)%12,n=(nam+8)%12;var nhom=(b===8||b===0||b===4)?[2,3,4]:(b===2||b===6||b===10)?[8,9,10]:(b===5||b===9||b===1)?[11,0,1]:[5,6,7];return nhom.indexOf(n)>=0;}
/*lich am Ho Ngoc Duc rut gon, mui gio +7*/
function jd(d,m,y){var a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045;}
function newMoon(k){var T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180;var J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;var M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3;var Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3;var F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;var C=(0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*M*dr)-0.4068*Math.sin(Mp*dr)+0.0161*Math.sin(2*Mp*dr)-0.0004*Math.sin(3*Mp*dr)+0.0104*Math.sin(2*F*dr)-0.0051*Math.sin((M+Mp)*dr)-0.0074*Math.sin((M-Mp)*dr)+0.0004*Math.sin((2*F+M)*dr)-0.0004*Math.sin((2*F-M)*dr)-0.0006*Math.sin((2*F+Mp)*dr)+0.0010*Math.sin((2*F-Mp)*dr)+0.0005*Math.sin((2*Mp+M)*dr);var dt=(T<-11)?0.001+(0.000839*T)+(0.0002261*T2)-(0.00000845*T3)-(0.000000081*T*T3):-0.000278+(0.000265*T)+(0.000262*T2);return Math.floor(J+C-dt+0.5+7/24);}
function sunLong(jdn){var T=(jdn-2451545.5)/36525,T2=T*T,dr=Math.PI/180;var M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T2*T;var L0=280.46645+36000.76983*T+0.0003032*T2;var DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(M*dr)+(0.019993-0.000101*T)*Math.sin(2*M*dr)+0.000290*Math.sin(3*M*dr);var L=(L0+DL)*dr;L=L-Math.PI*2*Math.floor(L/(Math.PI*2));return Math.floor(L/Math.PI*6);}
function lunarMonth11(y){var off=jd(31,12,y)-2415021;var k=Math.floor(off/29.530588853);var nm=newMoon(k);if(sunLong(nm)>=9)nm=newMoon(k-1);return nm;}
function leapOffset(a11){var k=Math.floor((a11-2415021.076998695)/29.530588853+0.5);var i=1,arc=sunLong(newMoon(k+i));do{var last=arc;i++;arc=sunLong(newMoon(k+i));}while(arc!==last&&i<14);return i-1;}
function solar2lunar(dd,mm,yy){var day=jd(dd,mm,yy);var k=Math.floor((day-2415021.076998695)/29.530588853);var monthStart=newMoon(k+1);if(monthStart>day)monthStart=newMoon(k);var a11=lunarMonth11(yy),b11=a11,lyear;if(a11>=monthStart){lyear=yy;a11=lunarMonth11(yy-1);}else{lyear=yy+1;b11=lunarMonth11(yy+1);}var lunarDay=day-monthStart+1;var diff=Math.floor((monthStart-a11)/29);var leap=false,lunarMonth=diff+11;if(b11-a11>365){var lo=leapOffset(a11);if(diff>=lo){lunarMonth=diff+10;if(diff===lo)leap=true;}}if(lunarMonth>12)lunarMonth-=12;if(lunarMonth>=11&&diff<4)lyear-=1;return{d:lunarDay,m:lunarMonth,y:lyear,leap:leap};}
var GIO=[["Tý","23–1"],["Sửu","1–3"],["Dần","3–5"],["Mão","5–7"],["Thìn","7–9"],["Tỵ","9–11"],["Ngọ","11–13"],["Mùi","13–15"],["Thân","15–17"],["Dậu","17–19"],["Tuất","19–21"],["Hợi","21–23"]];
var HOANGDAO={0:[0,1,3,6,8,9],1:[2,3,5,8,10,11],2:[0,1,4,5,7,10],3:[0,2,3,6,7,9],4:[2,4,5,8,9,11],5:[1,4,6,7,10,11]};/*kiemKhach1255+kiemKhach1555: bang gio hoang dao dung ca 6 nhom ngay, khop ui.js/lich-am (Dan/Than: Ty Suu Thin Ty Mui Tuat)*/ 
function gioDep(day){var chi=((day+1)%12+12)%12;var list=HOANGDAO[chi%6];return list.map(function(i){return "giờ "+GIO[i][0]+" ("+GIO[i][1]+" giờ)";}).join(", ");}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function khung(mo,than){var hoi0518=than.indexOf("Thầy hỏi con:")>=0?"":" Thầy hỏi con: điều nào trong lời này chạm đúng chuyện của con nhất?";/*khachThuLuan0518*/return "<p>Thầy vuốt chòm râu bạc, trầm ngâm một lúc rồi nói cùng con.</p><p>"+mo+"</p>"+than+"<p>Thầy dặn riêng con: lời này để con tham khảo và đối chiếu với đời thật của con, không thay con quyết định.</p><p>Thầy cầu chúc con vững lòng, mọi việc qua đi nhẹ nhàng."+hoi0518+"</p>";}
function show(id,html){var el=document.getElementById(id);el.innerHTML=html;el.hidden=false;el.dataset.done="1";var nap0518=document.getElementById("nap0518");if(nap0518)nap0518.hidden=false;/*khachThuLuan0518*/delete el.dataset.err;el.scrollIntoView({behavior:"smooth",block:"start"});}function showErr(html,oSai){var el=document.getElementById("kq");/*kiemKhach0945*/var o=oSai&&oSai.indexOf("name:")!==0?document.getElementById(oSai):document.querySelector('input[name="cam"]');if(oSai&&oSai.indexOf("name:")===0){document.querySelectorAll('input[name="'+oSai.slice(5)+'"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});o=document.querySelector('input[name="'+oSai.slice(5)+'"]');}if(o){o.style.outline="3px solid #B3261E";o.setAttribute("aria-invalid","true");o.scrollIntoView({behavior:"smooth",block:"center"});}/*kiemKhach1255*/el.innerHTML='<p style="color:#B3261E;font-weight:700">'+html+"</p>";el.hidden=false;el.dataset.err="1";delete el.dataset.done;if(o){try{o.focus({preventScroll:true})}catch(_){o.focus()}}else el.scrollIntoView({behavior:"smooth",block:"start"});}/*kiemKhach1400: dua con tro toi o sai*//*kiemKhach2235*/
function vnYear1400(){try{return +new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric"}).format(new Date())}catch(e){return new Date().getFullYear()}}/*kiemKhach1400: nam nay theo gio Viet Nam*/
function namSinh(id){var raw=String(document.getElementById(id).value||"").trim();if(!/^\d{4}$/.test(raw))return 0;var v=parseInt(raw,10);return(v>=1920&&v<=vnYear1400())?v:0;}/*kiemKhach1400*//*kiemKhach0635: khong luan nam sinh tuong lai, khong nhan nam thap phan*/

/*khachThuLuan2158: o ke viec A/B cho Hom nay + Van 2027, chot tat dinh theo so tien con ke*/
function crisis2158(t){var raw=String(t||"").toLowerCase();if(["tự tử","tự sát","tự vẫn","làm hại mình","tự hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;return ["tu sat","lam hai minh","muon chet","khong muon song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","ket thuc cuoc doi","chan song","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
try{window.__crisis2158=crisis2158;}catch(e){}
/*kiemKhach2338draft: nhap sang Hoi thay dung sessionStorage nhu hoi-thay doc, kiem doc lai, khung hoang o lai hop 115, xoa nhap cu localStorage*/
try{localStorage.removeItem("dhtl_draft_hoi");}catch(e){}
window.dhDraft2338=function(ev,keId,boxId){var k=document.getElementById(keId);var text=k?k.value.trim():"";try{localStorage.removeItem("dhtl_draft_hoi");}catch(e){}if(text&&window.__crisis2158&&window.__crisis2158(text)){ev.preventDefault();var b=document.getElementById(boxId);if(b){b.hidden=false;b.scrollIntoView({behavior:"smooth",block:"center"});}var sh=document.querySelector("[data-dh-share]");if(sh)sh.style.display="none";return false;}if(!text){try{sessionStorage.removeItem("dhtl_draft_hoi");}catch(e){}return true;}try{sessionStorage.setItem("dhtl_draft_hoi",text);if(sessionStorage.getItem("dhtl_draft_hoi")!==text)throw new Error("luu hong");}catch(e){ev.preventDefault();var kq=document.getElementById("kq");if(kq){kq.innerHTML="<p>Máy của con chưa giữ được lời kể để mang sang trang Hỏi thầy, thầy chưa gửi gì và chưa trừ điểm của con đâu. Con sao chép việc con đã ghi ở ô trên, rồi bấm Hỏi thầy ở menu dưới cùng và dán vào giúp thầy nhé.</p>";kq.hidden=false;kq.scrollIntoView({behavior:"smooth",block:"center"});}return false;}return true;};
/*khachThuLuan2238: doi() ngoai IIFE can ham khung hoang*/
function fmt2158(n){var s=(Math.round(n*10)/10).toString().replace(".",",");return s.replace(/,0$/,"");}
function keHtml2158(text,mode){var t=String(text||"").trim();if(!t)return "";
 var s=t.toLowerCase();
 function grab(re){var m=s.match(re);if(!m)return null;var v=parseFloat(m[1].replace(",","."));return m[2]==="tỷ"?v*1000:v;}
 var danh=grab(/(?:dành|tiết kiệm|có sẵn|đang có)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);
 var _segA0558=s.split(/đường\s*a|lựa chọn a/)[1]||"";
 var gop=(function(){var m=_segA0558.match(/(?:góp|bỏ|đầu tư|mua|chi(?!\s*cố định))[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);if(m)return parseFloat(m[1].replace(",","."))*(m[2]==="tỷ"?1000:1);return grab(/(?:góp|bỏ|đầu tư|chi(?!\s*cố định))[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);})();/*khachThuLuan0558: khoan gop lay trong doan duong A truoc, "chi co dinh" khong phai gop*/
 var _thueNha0558=grab(/(?:thuê nhà|tiền thuê|thuê|trả góp)[^.]{0,28}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)\s*\/\s*tháng/);
 var _chiCo0558=grab(/chi cố định[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)\s*\/\s*tháng/);
 var thue=_thueNha0558||_chiCo0558;var _tenThue0558=_thueNha0558?"tiền thuê nhà":"chi cố định";/*khachThuLuan0558: khong lay luong/thang lam tien thue, goi dung ten khoan*/
 var hanM=s.match(/(?:hạn|trả lời trước|trước ngày)[^.]{0,32}?(\d{1,2}\/\d{1,2}\/\d{4})/);
 var han=hanM?hanM[1]:null;
 var luong0518=grab(/(?:lương|thu nhập)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)\s*\/\s*tháng/);var chia0518=grab(/(?:hứa chia|chia)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)\s*\/\s*tháng/);var chiaTuM0518=s.match(/từ\s+(\d{1,2}\/\d{4})/);var chiaTu0518=chiaTuM0518?chiaTuM0518[1]:null;var benM0518=s.match(/(chị chồng|anh chồng|em chồng|chị dâu|anh rể|em rể|chị gái|anh trai|em trai|em gái|chị họ|anh họ|em họ|bạn thân|đối tác|người quen)/);var benKia0518=benM0518?benM0518[1]:"phía bên kia";/*khachThuLuan0518*/
 var ab=(/(đường\s*a|a\s*:|lựa chọn a)/.test(s)||/(^|[\s.,;])a\s+(góp|đi|làm|mua|nhận|chọn|ở lại|ký|học)/.test(s))&&(/(đường\s*b|b\s*:|lựa chọn b)/.test(s)||/(^|[\s.,;])b\s+(giữ|ở lại|đi|làm|mua|chọn|chờ|không)/.test(s));/*khachThuLuan2302*/
 if(!ab){if(mode==="checkin"||mode==="nhatky")return "";/*khachThuLuan2302*/return "<p>Về việc con vừa kể: "+(mode==="hom"?"hôm nay con chưa ký và chưa chuyển tiền cho việc lớn, con chỉ làm một việc kiểm chứng được: viết ra số tiền, hạn phải trả lời và giấy tờ cần có, rồi đối chiếu lại vào cuối ngày.":"năm này con chưa cam kết khoản lớn khi chưa có giấy tờ và số tiền dự phòng rõ ràng; con viết ra số tiền, hạn phải trả lời và điều kiện dừng, rồi mới quyết.")+"</p>";}/*khachThuLuan2302*/
 var tinh="",chot="B",lyDo="thầy giữ nhịp chắc cho con trước",pct0518=null,conLai0518=null,thangDu0518=null;/*khachThuLuan0518*/
 if(danh&&gop){conLai0518=danh-gop;thangDu0518=thue&&thue>0?conLai0518/thue:null;pct0518=gop/danh*100;
  tinh=" Con dành "+fmt2158(danh)+" triệu, đường A dùng "+fmt2158(gop)+" triệu, tức "+fmt2158(pct0518)+"% tiền con dành, còn lại "+fmt2158(conLai0518)+" triệu"+(thangDu0518!==null?", đủ khoảng "+fmt2158(thangDu0518)+" tháng "+_tenThue0558:"")+".";/*khachThuLuan0558*/
  if(luong0518&&thue)tinh+=" Lương "+fmt2158(luong0518)+" triệu/tháng trừ "+_tenThue0558+" "+fmt2158(thue)+" triệu thì còn dư "+fmt2158(luong0518-thue)+" triệu/tháng trước các khoản khác.";
  if(chia0518)tinh+=" Khoản chia con kể là "+fmt2158(chia0518)+" triệu/tháng"+(chiaTu0518?" từ "+chiaTu0518:"")+", nếu nhận đủ đều thì khoảng "+fmt2158(gop/chia0518)+" tháng mới hoàn vốn, chưa kể tháng chậm hoặc không có khoản chia.";
  if(gop/danh<0.5&&(thangDu0518===null||thangDu0518>=12)){chot="A";lyDo="khoản đường A chưa ăn quá nửa tiền con dành và phần còn lại vẫn đủ đệm";}
  else if(gop/danh>=0.5&&thangDu0518!==null&&thangDu0518>=12){chot="B";lyDo="đường A ăn "+fmt2158(pct0518)+"% tiền con dành, quá nửa khoản dành, dù phần còn lại vẫn đủ "+fmt2158(thangDu0518)+" tháng "+_tenThue0558;}
  else if(gop/danh>=0.5){chot="B";lyDo="đường A ăn quá nửa tiền con dành và phần còn lại chưa đủ mười hai tháng đệm";}
  else{chot="B";lyDo="phần còn lại chưa đủ mười hai tháng đệm";}
 }else if(mode==="van"){chot="B";lyDo="con chưa kể đủ số tiền để thầy tính phần dự phòng";}
 else{chot="B";lyDo="hôm nay chưa phải ngày ký hay chuyển tiền cho việc lớn";}
 var dieuKien0518="có cam kết bằng văn bản về số tiền, thời hạn, khoản chia và điều kiện dừng hoặc rút lui";
 if(chot==="B"&&danh&&gop&&gop/danh>=0.5)dieuKien0518+=" và khoản góp giảm còn không quá "+fmt2158(danh/2)+" triệu, tức không quá nửa tiền con dành";
 if(chot==="B"&&thangDu0518!==null&&thangDu0518<12&&thue)dieuKien0518+=" và phần tiền còn lại sau khi góp đủ mười hai tháng "+_tenThue0558+", khoảng "+fmt2158(thue*12)+" triệu";/*khachThuLuan0618: goi dung ten khoan o dieu kien doi chot*/
 var doi=chot==="B"?"Thầy chỉ đổi chốt sang đường A khi "+dieuKien0518+".":"Thầy đổi chốt sang đường B ngay nếu giấy tờ không rõ số tiền, thời hạn, khoản chia hoặc đường rút lui trước khi con chuyển tiền.";
 var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var dau0518=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", "+benKia0518+" chưa đưa đủ giấy tờ như điều kiện trên"+(pct0518!==null&&pct0518>=50?", hoặc khoản góp vẫn quá nửa tiền con dành":"")+", thì giữ tiền đường B là đúng. Dấu hiệu luận sai: "+moc+", "+benKia0518+" đưa đủ giấy tờ và điều kiện đổi chốt ở trên đã đủ, khi ấy thầy đổi chốt sang đường A, con đừng giữ đường B cứng."
  :"Dấu hiệu luận đúng: "+moc+", "+benKia0518+" đưa được giấy tờ ghi rõ số tiền, thời hạn, khoản chia và điều kiện dừng, và số tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà giấy tờ vẫn nói miệng, số tiền bị đòi tăng, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viec0518="<p>Việc con làm "+moc+": xin "+benKia0518+" bản ghi rõ số tiền góp"+(chia0518?", khoản chia "+fmt2158(chia0518)+" triệu/tháng"+(chiaTu0518?" từ "+chiaTu0518:""):"")+", thời hạn và điều kiện dừng hoặc rút lui; tự tính lại phần tiền còn lại sau khi góp; chưa đủ các điều ấy thì con trả lời giữ đường "+chot+" trước hạn, chưa chuyển tiền.</p>";
 var hoi0518="<p>Thầy hỏi con: "+moc+", điều gì khiến con khó "+(chot==="B"?"nói lời giữ tiền":"kiểm giấy tờ cho kỹ")+" với "+benKia0518+" nhất?</p>";
 return (mode==="checkin"||mode==="nhatky"?"<p>Thầy luận ngay trên máy này từ dòng con vừa viết, dòng ấy không gửi đi đâu cả.</p>":"")
 +"<p><b>Thầy chốt: con chọn đường "+chot+" trước.</b>"+tinh+" Thầy chốt vậy vì "+lyDo+". "+doi+"</p>"
 +"<p>"+dau0518+"</p>"+viec0518+hoi0518;}
function keGate2158(mode){var el=document.getElementById("ke2158");var text=el?el.value:"";
 var box=document.getElementById("crisis2158");var share=document.querySelector("[data-dh-share]");
 if(crisis2158(text)){if(box){box.hidden=false;box.scrollIntoView({behavior:"smooth",block:"center"});}
  var kq=document.getElementById("kq");if(kq){kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;}
  if(share)share.style.display="none";return null;}
 if(box)box.hidden=true;if(share)share.style.display="";
 return keHtml2158(text,mode);}
try{window.__keAB2302=keHtml2158;}catch(e){}/*khachThuLuan2302: check-in/nhat ky dung chung may chot A/B*/
/*khachThuLuan2158-end*/


/*khachThuLuan2218: o ke viec A/B cho Hieu con, chot tat dinh theo phi thang con ke*/
function keChoCon2218(text,ten){var t=String(text||"").trim();if(!t)return "";
 var s=t.toLowerCase();
 function num(x){return parseFloat(x.replace(",","."));}
 var danhM=s.match(/(?:dành|tiết kiệm|có sẵn|đang có)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);
 var danh=danhM?num(danhM[1])*(danhM[2]==="tỷ"?1000:1):null;
 function phiThang(seg){if(!seg)return null;var ms=seg.match(/(\d+(?:[.,]\d+)?)\s*triệu\s*\/\s*tháng/g);if(!ms)return null;var tong=0;ms.forEach(function(x){tong+=num(x.match(/(\d+(?:[.,]\d+)?)/)[1]);});return tong;}
 var iA=s.search(/đường\s*a|lựa chọn a/),iB=s.search(/đường\s*b|lựa chọn b/);
 var ab=iA>=0&&iB>=0;
 var phiA=ab?phiThang(s.slice(iA,iB>iA?iB:undefined)):null;
 var phiB=ab?phiThang(s.slice(iB,iA>iB?iA:undefined)):null;
 var hanM=s.match(/(?:hạn|trả lời trước|trước ngày)[^.]{0,32}?(\d{1,2}\/\d{1,2}\/\d{4})/);
 var han=hanM?hanM[1]:null;
 var luongM0538=s.match(/(?:lương|thu nhập)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*triệu\s*\/\s*tháng/);var luong0538=luongM0538?num(luongM0538[1]):null;var chiM0538=s.match(/chi cố định[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*triệu\s*\/\s*tháng/);var chi0538=chiM0538?num(chiM0538[1]):null;var tuM0538=s.match(/từ\s+(\d{1,2}\/\d{4})/);var tu0538=tuM0538?tuM0538[1]:null;var benM0538=s.match(/(vợ con|chồng con|vợ|chồng|ông bà|bố mẹ)/);var ben0538=benM0538?benM0538[1]:"phía bên kia";/*khachThuLuan0538*/
 if(!ab)return "<p>Về việc của "+esc(ten)/*kiemKhach2225: ten be escape nhu than chinh*/+" con vừa kể: con chưa đổi trường, chưa đóng khoản phí lớn cho bé khi chưa xem kỹ điều kiện hoàn phí và chưa cho bé thử môi trường mới; con viết ra phí mỗi tháng, hạn phải trả lời và điều kiện dừng, rồi mới quyết.</p>";
 var tinh="",chot="B",lyDo="thầy giữ nhịp chắc cho bé trước, đổi môi trường học là việc lớn với trẻ";
 if(danh&&phiA){var thangDu=danh/phiA;
  tinh=" Con dành "+fmt2158(danh)+" triệu, đường A tốn "+fmt2158(phiA)+" triệu mỗi tháng"+(tu0538?" từ "+tu0538:"")+(phiB?", đường B tốn "+fmt2158(phiB)+" triệu mỗi tháng, chênh "+fmt2158(phiA-phiB)+" triệu mỗi tháng, tức "+fmt2158((phiA-phiB)*12)+" triệu một năm":"")+", tiền dành của con đủ khoảng "+fmt2158(thangDu)+" tháng đường A.";/*khachThuLuan0538*/
  if(luong0538&&chi0538)tinh+=" Lương "+fmt2158(luong0538)+" triệu/tháng trừ chi cố định "+fmt2158(chi0538)+" triệu thì còn "+fmt2158(luong0538-chi0538)+" triệu, đi đường A còn dư "+fmt2158(luong0538-chi0538-phiA)+" triệu/tháng"+(phiB?", đi đường B còn dư "+fmt2158(luong0538-chi0538-phiB)+" triệu/tháng":"")+" trước các khoản khác.";
  if(danh>=phiA*24){chot="A";lyDo="tiền dành của con đủ hai năm đường A, bé không bị đổi trường giữa chừng vì phí";}
  else{chot="B";lyDo="tiền dành của con chưa đủ hai năm đường A, bé dễ phải đổi trường giữa chừng vì phí, điều ấy nặng hơn trường tốt hơn một chút";}
 }else if(phiA&&phiB){tinh=" Đường A tốn "+fmt2158(phiA)+" triệu mỗi tháng, đường B tốn "+fmt2158(phiB)+" triệu mỗi tháng, chênh "+fmt2158(phiA-phiB)+" triệu mỗi tháng, tức "+fmt2158((phiA-phiB)*12)+" triệu một năm.";lyDo="con chưa kể số tiền dành để thầy tính bé học đường A được bao lâu";}
 var doi=chot==="B"?"Thầy chỉ đổi chốt sang đường A khi nơi mới ghi rõ phí cố định ít nhất mười hai tháng, điều kiện hoàn phí nếu bé nghỉ, và bé đã học thử mà vẫn vui, ngủ ngon.":"Thầy đổi chốt sang đường B ngay nếu phí bị đòi tăng, không có điều kiện hoàn phí, hoặc bé học thử mà sợ đi học, mất ngủ kéo dài.";
 var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var dau0538=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", phía đường A chưa ghi rõ phí cố định ít nhất mười hai tháng và điều kiện hoàn phí, hoặc bé học thử chưa vui, chưa ngủ ngon, thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+", phía đường A đưa đủ giấy phí cố định và hoàn phí, bé học thử vẫn vui và ngủ ngon, khi ấy thầy đổi chốt sang đường A, con đừng giữ đường B cứng."
  :"Dấu hiệu luận đúng: "+moc+", phía đường A đưa được giấy ghi rõ phí mỗi tháng, thời hạn và điều kiện hoàn phí, và bé tới thăm hoặc học thử vẫn vui. Dấu hiệu luận sai: "+moc+" mà phí vẫn nói miệng, bị ép đóng cả năm một lúc, hoặc bé sợ, khóc, mất ngủ khi nhắc tới nơi mới; khi ấy con dừng lại và kể thầy nghe, đừng nộp hồ sơ vội.";/*khachThuLuan0538*/
 var viec0538="<p>Việc con làm "+moc+": xin phía đường A bản ghi rõ phí mỗi tháng, thời hạn giữ phí và điều kiện hoàn phí; cho "+esc(ten)+" tới thăm hoặc học thử một buổi; cùng "+ben0538+" tính lại phần còn dư mỗi tháng ở hai đường; chưa đủ các điều ấy thì con giữ đường "+chot+" và chưa nộp hồ sơ.</p><p>Thầy hỏi con: "+moc+", điều gì khiến con khó nói lời giữ đường "+chot+" với "+ben0538+" nhất?</p>";
 return "<p><b>Thầy chốt: con chọn đường "+chot+" trước cho "+esc(ten)+".</b>"/*kiemKhach2225*/+tinh+" Thầy chốt vậy vì "+lyDo+". "+doi+"</p>"
 +"<p>"+dau0538+"</p>"+viec0538;}
function keGate2218(ten){var el=document.getElementById("ke2218");var text=el?el.value:"";
 var box=document.getElementById("crisis2218");var share=document.querySelector("[data-dh-share]");
 if(crisis2158(text)){if(box){box.hidden=false;box.scrollIntoView({behavior:"smooth",block:"center"});}
  var kq=document.getElementById("kq");if(kq){kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;}
  if(share)share.style.display="none";return null;}
 if(box)box.hidden=true;if(share)share.style.display="";
 return keChoCon2218(text,ten);}

/*khachThuLuan2218: hoc/nuoi theo tuoi that cua be, khong mot ban cho 0-16 tuoi*/
function hocNuoi2218(y){var tuoi=vnYear1400()-y;var hoc,nuoi;
 if(tuoi<6){hoc="tuổi này bé học qua chơi, nghe kể chuyện và bắt chước người lớn; con đừng ép bé ngồi học chữ sớm, cứ đọc truyện cùng bé mỗi tối và khen đúng việc bé vừa làm được";nuoi="con giữ nếp ăn ngủ đều, cho bé chơi ngoài trời và nói lời hứa nào giữ lời ấy";}
 else if(tuoi<12){hoc="tuổi này bé cần nếp học đều mỗi ngày một ít, được khen đúng việc cụ thể và có bạn chơi thật; đem bé so với trẻ khác chỉ làm bé khép lại";nuoi="con cho bé ngủ đủ, vận động ngoài trời, giao một việc nhà nhỏ cố định và giữ lời hứa với bé";}
 else{hoc="tuổi này bé cần được tôn trọng ý kiến, tự sắp xếp giờ học và có một môn hoặc việc bé thật sự thích để theo đuổi; ép điểm số bằng so sánh với bạn bè chỉ làm bé xa nhà";nuoi="con nghe bé nói hết câu trước khi khuyên, giữ giờ ngủ và điện thoại có chừng mực, và giữ lời hứa với bé";}
 return "<p>Về học hành: "+hoc+".<!--kiemKhach0036--></p><p>Về nuôi dạy: thầy chỉ nói khí chất và cách đồng hành, không nói chuyện tình cảm hay tiền bạc của trẻ; "+nuoi+".</p>";}
/*khachThuLuan2218-end*/


/*khachThuLuan2238: Doi chieu vao ho chot A/B + dau kiem chung ro + tong ket trung thuc*/
function kiem2238(t){return {19:"Dấu kiểm chứng rõ: năm ấy con đổi chỗ ở, đổi trường hoặc việc học, hoặc lần đầu tự kiếm, tự lo một khoản tiền riêng. Không có cả ba dấu ấy thì con bấm Chưa đúng, đừng nể thầy.",
26:"Dấu kiểm chứng rõ: năm ấy con nhận hoặc bỏ một việc, ký một cam kết tiền bạc, hoặc cưới, hứa hôn. Không có dấu nào như vậy thì con bấm Chưa đúng, đừng nể thầy.",
33:"Dấu kiểm chứng rõ: năm ấy con chi một khoản lớn bằng nhiều tháng lương, đổi hướng công việc, hoặc đứng ra lo một việc lớn của nhà. Không có dấu nào như vậy thì con bấm Chưa đúng, đừng nể thầy.",
41:"Dấu kiểm chứng rõ: năm ấy con phải chậm lại vì sức khỏe của mình hoặc của cha mẹ, hoặc sắp xếp lại nhà cửa, tiền bạc sau một biến cố rõ. Không có dấu nào như vậy thì con bấm Chưa đúng, đừng nể thầy."}[t]||"Dấu kiểm chứng rõ: năm ấy đời con đổi hướng thấy được bằng một việc cụ thể. Không có việc như vậy thì con bấm Chưa đúng, đừng nể thầy.";}
function tongKet2238(daCham,y,g,nam){var tong=0,dung=0;nam.forEach(function(n){var c=daCham[y+":"+g+":"+n];if(c!==0&&c!==1)c=daCham[y+":"+n];if(c===0||c===1){tong++;if(c===1)dung++;}});
 if(!tong)return '<p id="tong2238">Con bấm Đúng hoặc Chưa đúng cho từng năm mốc, thầy sẽ tổng kết ngay tại đây. Dấu chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu này; đời thật của con vẫn là thước đo đúng nhất.</p>';
 return '<p id="tong2238">Đến nay con đã đối chiếu '+tong+'/'+nam.length+' năm mốc, đúng '+dung+' năm. Dấu chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu này; đời thật của con vẫn là thước đo đúng nhất, đúng ít thì con cứ tin đời thật hơn lời thầy.</p>';}
function keGate2238(){var el=document.getElementById("ke2238");var text=el?el.value:"";
 var box=document.getElementById("crisis2238");var share=document.querySelector("[data-dh-share]");
 if(crisis2158(text)){if(box){box.hidden=false;box.scrollIntoView({behavior:"smooth",block:"center"});}
  var kq=document.getElementById("kq");if(kq){kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;delete kq.dataset.err;}
  if(share)share.style.display="none";return null;}
 if(box)box.hidden=true;if(share)share.style.display="";
 return keHtml2158(text,"van");}
/*khachThuLuan2238-end*/

window.dot12={
van2027:function(){var _ke2158=keGate2158("van");if(_ke2158===null)return;var y=namSinh("ns"),g=gioiTinh();if(!y||!g){showErr((!y?"Con ghi năm sinh từ 1920 đến năm nay giúp thầy nhé. Năm sinh ở tương lai thầy chưa xem được. ":"")+(!g?"Con chọn Nam hoặc Nữ giúp thầy nhé, sao chiếu mệnh của nam và nữ khác nhau.":""),!y?"ns":"name:gioi");if(!y&&!g){document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});}return;}/*kiemKhach1255*/if(y>2009){show("kq","<p>Năm sinh này là của bé. Thầy xem cho bé ở mục <a href=\"tu-vi-cho-con.html\">Hiểu con của con</a>, con sang đó ghi tên bé giúp thầy nhé.</p>");return;}/*kiemKhach1837*/
 var t=tuoiMu(y),sao=saoHan(y,2027,g==="nu"),kl=kimLau(t),tt=tamTai(y,2027);/*kiemKhach1255*/
 var than="<h2>Năm 2027 của con</h2><p>Con tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". Năm 2027 con "+t+" tuổi mụ, tức tuổi tính cả năm sinh, sao chiếu mệnh là "+sao+" (tên gọi riêng con không cần nhớ, thầy chỉ dùng để xét nhịp năm).</p>"/*khachThuLuan0518*/
 +(kl?"<p>Năm này con phạm Kim Lâu. Việc cưới hỏi, dựng nhà, con nên cân nhắc kỹ, hoặc mượn tuổi, hoặc chờ năm khác thong thả hơn.</p>":"<p>Năm này con không phạm Kim Lâu. Thầy không lấy riêng dấu này để giục con làm việc lớn; việc cụ thể của con vẫn xét tiền và giấy tờ ở dưới.</p>"/*khachThuLuan0518*/)
 +(tt?"<p>Năm 2027 nằm trong ba năm Tam Tai của tuổi con. Thầy khuyên con giữ nhịp chắc: không vội mở rộng, không cho vay lớn, đi lại cẩn thận, giữ sức khỏe đều.</p>":"<p>Năm 2027 con không vướng Tam Tai. Thầy cũng không lấy riêng dấu này để giục con tiến; việc nào đã rõ căn cứ và giấy tờ thì làm, việc nào còn mờ thì chờ thêm dấu hiệu.</p>"/*khachThuLuan0518*/)
 +_ke2158+(_ke2158?"<p>Mốc năm 2027 thầy neo vào việc con kể ở trên: chưa đủ giấy tờ và điều kiện đổi chốt thì chưa chuyển tiền, dù dấu năm của con không xấu.</p>":"<p>Mốc thầy gợi ý: ba tháng đầu năm giữ tiền và giữ sức, giữa năm xem lại việc đang dở, cuối năm mới tính việc lớn tiếp theo.</p>");/*khachThuLuan0518*/
 show("kq",khung("Năm mới sắp tới, con muốn biết trước đường đi để lòng đỡ chông chênh, thầy hiểu.",than));},
choCon:function(){var _ten2218=(document.getElementById("ten").value.trim()||"Bé").slice(0,40);var _ke2218=keGate2218(_ten2218);if(_ke2218===null)return;var y=namSinh("ns"),_tu1922=vnYear1400()-16;/*kiemKhach1922: moc nam be tinh tu nam Viet Nam, khong ghi cung 2010*/if(!y||y<_tu1922){showErr("Con ghi năm sinh của bé từ "+_tu1922+" đến năm nay giúp thầy nhé. Bé chưa sinh thầy chưa xem được.","ns");return;}
 var ten=(document.getElementById("ten").value.trim()||"Bé").slice(0,40);/*kiemKhach1606: ten be dai qua cat 40 ky tu, loi luan khong tran*/
 var khi={"Kim":"rõ ràng, thích quy củ, hợp việc tỉ mỉ","Thủy":"nhạy cảm, giàu tưởng tượng, học qua nghe và kể chuyện","Hỏa":"nhanh nhẹn, nhiệt tình, cần vận động để xả năng lượng","Thổ":"chậm chắc, bền bỉ, học tốt khi có nếp đều","Mộc":"ham khám phá, thương người, học qua trải nghiệm thật"}[menhNam(y)];
 var than="<h2>Về "+esc(ten)+"</h2><p>"+esc(ten)+" tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". Khí chất nổi bật của bé là "+khi+".</p>"
 +hocNuoi2218(y)
 +_ke2218
 +"<p>Mốc gần: trong một tháng tới, con chọn một thói quen nhỏ làm cùng bé mỗi ngày, rồi nhìn xem bé thay đổi ra sao.</p>";
 show("kq",khung("Làm cha mẹ, ai cũng muốn hiểu bé sớm để thương cho đúng cách.",than));},
homNay:function(){var _ke2158=keGate2158("hom");if(_ke2158===null)return;var y=namSinh("ns");var raw=document.getElementById("ns").value.trim();if(raw&&!y){showErr("Năm sinh con ghi chưa đúng. Con ghi năm từ 1920 đến năm nay, hoặc để trống cũng xem được nhé.","ns");return;}/*kiemKhach1837*/var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));/*kiemKhach1255: ngay hom nay theo gio Viet Nam, khong theo mui gio may khach*/var am=solar2lunar(now.getDate(),now.getMonth()+1,now.getFullYear());
 var day=jd(now.getDate(),now.getMonth()+1,now.getFullYear());
 var _be1922=!!y&&vnYear1400()-y<18;/*kiemKhach1922: duoi 18 khong khuyen viec tien bac/giay to cua nguoi lon*/
 var nen=_be1922?["gặp người thân, nói lời hòa nhã","học một điều nhỏ, đọc vài trang sách","dọn góc học tập, bỏ thứ không dùng","đi bộ nhẹ, chơi ngoài trời một lúc","ngủ sớm hơn thường lệ"]:["gặp người thân, nói lời hòa nhã","làm việc giấy tờ đã chuẩn bị kỹ","dọn dẹp góc làm việc, bỏ thứ không dùng","học một điều nhỏ, đọc vài trang sách","đi bộ nhẹ, ngủ sớm hơn thường lệ"];
 var kieng=_be1922?["nói lời nặng với người trong nhà","thức khuya kéo dài nhiều đêm","bỏ bữa, uống nước ngọt thay nước lọc","giận dỗi rồi quyết ngay khi đang nóng"]:["quyết việc lớn khi đang nóng giận","cho vay tiền chưa rõ căn cứ","nói lời nặng với người trong nhà","thức khuya kéo dài nhiều đêm"];
 var i=Math.abs(day)%nen.length,j=Math.abs(day+2)%kieng.length;
 var than="<h2>Hôm nay của con</h2><p>Hôm nay ngày "+now.getDate()+"/"+(now.getMonth()+1)+"/"+now.getFullYear()+", tức ngày "+am.d+" tháng "+am.m+(am.leap?" nhuận":"")+" âm lịch.</p>"
 +"<p>Giờ đẹp trong ngày: "+gioDep(day)+". Việc quan trọng con xếp vào các giờ này thì lòng yên hơn.</p>"
 +(y?"<p>Con tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". </p>":"")
 +(_ke2158?"<p>Việc nên làm hôm nay: kiểm giấy tờ và số tiền của việc con kể ở dưới, chưa ký và chưa chuyển tiền. Việc nên kiêng: quyết việc lớn khi giấy tờ còn nói miệng.</p>":"<p>Việc nên làm hôm nay: "+nen[i]+". Việc nên kiêng: "+kieng[j]+".</p>")/*khachThuLuan0518*/
 +_ke2158+"<p>Cuối ngày con tự hỏi: hôm nay con đã làm được điều nên làm chưa. Chỉ một điều nhỏ thôi cũng đủ.</p>";
 show("kq",khung(y?("Con tuổi "+canChiNam(y)+", hôm nay thầy xem riêng nhịp ngày cho tuổi của con."):"Mỗi sáng mở mắt, con muốn biết hôm nay nên đi hướng nào cho nhẹ lòng.",than));/*kiemKhach0945*/},
ungNghiem:function(){var _ke2238=keGate2238();if(_ke2238===null)return;var y=namSinh("ns"),g=gioiTinh();if(!y||!g){showErr((!y?"Con ghi năm sinh từ 1920 đến năm nay giúp thầy nhé. ":"")+(!g?"Con chọn Nam hoặc Nữ giúp thầy nhé, sao chiếu mệnh của nam và nữ khác nhau.":""),!y?"ns":"name:gioi");if(!y&&!g){document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});}return;}/*kiemKhach1255*/
 var _namNay1454=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"})).getFullYear();/*kiemKhach1454: moc da song theo nam Viet Nam, khong chot 2027*/var nam=[y+18,y+25,y+32,y+40].filter(function(n){return n<=_namNay1454;});if(!nam.length){show("kq","<p>Con còn trẻ, chưa tới năm mốc đầu tiên để đối chiếu. Thầy hẹn con khi qua tuổi mười tám, lúc đó lời đối chiếu mới có đời thật để so.</p>");return;}/*kiemKhach1837*/
 var html="<h2>Đối chiếu những năm đã sống</h2><p>Thầy nêu nhận định cho từng năm mốc. Con bấm Đúng hoặc Chưa đúng theo đời thật của con. Dấu con bấm chỉ giữ trên máy này để con mở lại xem, thầy không gửi đi đâu cả.</p>"+_ke2238;/*kiemKhach1748 khachThuLuan2238*/
 var daCham={};try{daCham=JSON.parse(localStorage.getItem("dhtl_ung_nghiem")||"{}");if(!daCham||typeof daCham!=="object"||Array.isArray(daCham))daCham={};}catch(e){daCham={};}/*kiemKhach1606: du lieu giu tren may sai kieu khong lam vo nut Doi chieu*/
 nam.forEach(function(n){var t=n-y+1;var dau=kimLau(t)?({19:"năm này việc nhà và tiền bạc của con dễ vướng nhau, khoản nào lớn cũng phải tính kỹ",26:"năm này chuyện nhà cửa, cưới hỏi hoặc một khoản tiền lớn dễ làm con phải cân nhắc lâu",33:"năm này gánh nhà và tiền bạc dễ dồn một lúc, con phải tính kỹ trước khi cam kết khoản lớn",41:"năm này việc nhà, sức khỏe người thân hoặc tiền bạc dễ cần con đứng ra lo, phải tính kỹ"}[t]||"năm này dễ vướng việc nhà cửa, cưới hỏi hoặc tiền bạc phải tính kỹ"):(tamTai(y,n)?"năm này dễ có biến động, đổi việc, đổi chỗ ở hoặc hao tốn bất ngờ":"năm này nhịp sống tương đối đều, có việc mới mở ra");/*kiemKhach0537*/
  var moc={19:"Năm con bước ra khỏi vòng tay nhà, thầy thấy dấu đổi chỗ ở, đổi việc học hoặc lần đầu tự lo tiền bạc.",26:"Năm con dựng nền nghề nghiệp, thầy thấy dấu một quyết định việc làm để lại hệ quả nhiều năm sau.",33:"Năm con gánh việc nhà và việc ngoài cùng lúc, thầy thấy dấu một khoản chi lớn hoặc một lần đổi hướng công việc.",41:"Năm con nhìn lại đường đã đi, thầy thấy dấu sức khỏe hoặc cha mẹ nhắc con chậm lại và sắp xếp lại."}[t]||"Năm này thầy thấy một dấu đổi hướng rõ trong đời con.";/*kiemKhach1918*/
  var chon=daCham[y+":"+g+":"+n];if(chon!==0&&chon!==1)chon=daCham[y+":"+n];/*kiemKhach1652: dau gan theo nam sinh + gioi tinh, khoa cu doc du phong*/var _c1652=chon,/*kiemKhach2320: dau gan theo nam sinh, doi nam sinh khong lan dau tuoi khac*/st1=chon===1?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"',st0=chon===0?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"';
  html+='<div class="card"><p><strong>Năm '+n+'</strong> (con '+t+' tuổi mụ, sao '+saoHan(y,n,g==="nu")+' — tên gọi riêng của năm ấy, con không cần nhớ): thầy thấy '+dau+'. '+moc+' '+kiem2238(t)+'</p><p><button type="button" class="btn2"'+st1+' onclick="dot12.cham('+y+','+n+',1,this,\''+g+'\')">Đúng với đời con · Không trừ điểm</button> <button type="button" class="btn2"'+st0+' onclick="dot12.cham('+y+','+n+',0,this,\''+g+'\')">Chưa đúng · Không trừ điểm</button></p><p class="cham" aria-live="polite">'+(chon===1?"Thầy đã ghi nhận: năm "+n+" đúng với đời con.":chon===0?"Thầy đã ghi nhận: năm "+n+" chưa đúng, dấu này chỉ giữ trên máy của con, thầy không gửi đi đâu.":"")+'</p></div>';});/*kiemKhach2235*/
 html+=tongKet2238(daCham,y,g,nam);/*khachThuLuan2238*/html+='<p><button type="button" class="btn2" onclick="dot12.xoaUngNghiem(this)">Xoá dấu đối chiếu trên máy này</button></p>';/*kiemKhach1748*/
 show("kq",khung("Lời luận chỉ đáng tin khi đối chiếu được với đời thật đã sống của con.",html));},
xoaUngNghiem:function(btn){/*kiemKhach1748: xoa dau hai buoc, hong bao that*/if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent="Con chắc chưa? Bấm lại để xoá hẳn";setTimeout(function(){btn.dataset.sure="";btn.textContent="Xoá dấu đối chiếu trên máy này";},12000);return;}var _ok=true;try{localStorage.removeItem("dhtl_ung_nghiem");if(localStorage.getItem("dhtl_ung_nghiem")!=null)_ok=false;}catch(e){_ok=false;}show("kq",_ok?"<p>Thầy đã xoá dấu đối chiếu trên máy của con rồi. Con muốn đối chiếu lại thì bấm nút Đối chiếu giúp thầy nhé.</p>":"<p style=\"color:#B3261E;font-weight:700\">Thầy chưa xoá được dấu đối chiếu trên máy này con ạ. Con thử lại sau ít phút giúp thầy nhé.</p>");},
cham:function(y,n,dung,btn,g){g=(g==="nu")?"nu":"nam";/*kiemKhach1652*/var k="dhtl_ung_nghiem",o={},luuOk=true;try{o=JSON.parse(localStorage.getItem(k)||"{}");if(!o||typeof o!=="object"||Array.isArray(o))o={};}catch(e){o={};}o[y+":"+g+":"+n]=dung;delete o[y+":"+n];/*kiemKhach1652: ghi khoa moi, bo khoa cu khong gioi tinh*/try{localStorage.setItem(k,JSON.stringify(o));if(localStorage.getItem(k)==null)luuOk=false;}catch(e){luuOk=false;}/*kiemKhach2320 kiemKhach1400: luu hong khong im lang*/try{
 var khoa=Object.keys(o).filter(function(x){return x.indexOf(y+":"+g+":")===0&&(o[x]===0||o[x]===1);});/*kiemKhach1652: dem dung gioi tinh dang xem*/var tong=khoa.length,dc=khoa.filter(function(x){return o[x]===1;}).length;/*kiemKhach1606*/
 var bs=btn.closest(".card").querySelectorAll(".btn2");bs.forEach(function(b){b.style.outline="";b.style.background="";b.style.color="";b.setAttribute("aria-pressed","false");});btn.style.outline="3px solid #A33E22";btn.style.background="#A33E22";btn.style.color="#fff";/*kiemKhach2235*/btn.setAttribute("aria-pressed","true");/*kiemKhach1837*/btn.closest(".card").querySelector(".cham").textContent=(dung?"Thầy ghi nhận: năm "+n+" đúng với đời con.":"Thầy ghi nhận: năm "+n+" chưa đúng, dấu này chỉ giữ trên máy của con, thầy không gửi đi đâu.")+(luuOk?" Đến nay con đã đối chiếu "+tong+" năm, đúng "+dc+" năm.":" Máy này đang không cho thầy giữ dấu này, đóng trang là mất, con thử lại sau ít phút giúp thầy nhé.");var _tg=document.getElementById("tong2238");if(_tg)_tg.textContent="Đến nay con đã đối chiếu "+tong+" năm mốc, đúng "+dc+" năm. Dấu chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu này; đời thật của con vẫn là thước đo đúng nhất.";}catch(e){}},/*kiemKhach1400 khachThuLuan2238*/
checkin:function(){var ghiChu2302=(document.getElementById("ghiChu")||{}).value||"";/*khachThuLuan2302*/var m=document.querySelector('input[name="cam"]:checked');if(!m){showErr("Con chọn cảm xúc lúc này giúp thầy nhé.");return;}
 var lichSu="";try{var k="dhtl_checkin";var a=JSON.parse(localStorage.getItem(k)||"[]");if(!Array.isArray(a))a=[];a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3;});/*kiemKhach1606: lich su sai kieu tu lanh, khong bao luu hong vinh vien*/var hom=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));/*kiemKhach1325: ngay check-in theo gio Viet Nam nhu Hom nay*/var homStr=hom.getFullYear()+"-"+String(hom.getMonth()+1).padStart(2,"0")+"-"+String(hom.getDate()).padStart(2,"0");a=a.filter(function(x){return x.d!==homStr;});var ghiChu=(document.getElementById("ghiChu")||{}).value||"";var _n0618=ghiChu.trim();if(_n0618.length>200){_n0618=_n0618.slice(0,197);var _sp0618=_n0618.lastIndexOf(" ");if(_sp0618>120)_n0618=_n0618.slice(0,_sp0618);_n0618=_n0618.replace(/[.,;]+$/,"")+"…";}a.push({d:homStr,m:m.value,n:_n0618});/*khachThuLuan0618: lich su cat tron tu kem dau ba cham, khong cut giua cau*/a=a.slice(-90);localStorage.setItem(k,JSON.stringify(a));var tenCam={vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};lichSu="<p style=\"color:#173831;font-weight:600\">Những ngày gần đây của con: "+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||esc(x.m))/*kiemKhach1902*/+(x.n?" — "+esc(String(x.n).replace(/\.+$/,""))/*khachThuLuan2302*/:"");}).join(" · ")+".</p><p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">Xoá ghi chép trên máy này</button></p>";/*kiemKhach2235*/}catch(e){lichSu="<p style=\"color:#B3261E;font-weight:700\">Thầy chưa ghi được cảm xúc hôm nay trên máy này con ạ, máy đang không cho lưu. Lời thầy ở trên con vẫn xem được, nhưng đóng trang là dòng này không còn. Con thử xoá bớt dữ liệu trang cũ rồi ghi lại giúp thầy nhé.</p>";/*kiemKhach1325: luu hong bao that, khong im lang nhu da luu*/}
 var loi={"vui":"Lòng con đang sáng. Con giữ niềm vui này bằng một việc tốt nhỏ cho người bên cạnh.","buon":"Thầy nghe nỗi buồn của con. Con không cần gồng lên ngay, cứ thở chậm cùng thầy ba vòng.","lo":"Nỗi lo thường lớn hơn việc thật. Con viết ra điều lo nhất, rồi chỉ xử lý bước nhỏ đầu tiên.","met":"Con mệt rồi. Hôm nay con cho mình nghỉ sớm, việc chưa xong để mai tính tiếp.","yen":"Lòng con đang yên, quý lắm. Con giữ nhịp này và ngủ đủ giấc nhé."}[m.value];
 var _ke0618=keHtml2158(ghiChu2302,"checkin");if(_ke0618)loi="Thầy nghe rõ nỗi "+({"vui":"vui","yen":"yên","lo":"lo","buon":"buồn","met":"mệt"}[m.value]||"")+" của con gắn với việc con vừa kể, thầy soi đúng việc ấy cho con ngay dưới đây.";/*khachThuLuan0618: co viec A/B thi khong loi cam xuc mau chung*/
 show("kq",khung("Con dừng lại nhìn vào lòng mình, đó đã là một bước thương mình rồi.","<p>"+loi+"</p>"+_ke0618/*khachThuLuan2302*/+lichSu+"<p>Bây giờ con thở cùng thầy: hít vào bốn nhịp, giữ hai nhịp, thở ra sáu nhịp. Làm ba vòng, vai thả lỏng.</p><p><button type=\"button\" class=\"btn\" onclick=\"dot12.tho(this)\">Thở cùng thầy ba vòng · 36 giây</button></p><p id=\"tho\" aria-live=\"polite\"></p>"));},
xoaCheckin:function(btn){if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent="Con chắc chưa? Bấm lại để xoá hẳn";setTimeout(function(){btn.dataset.sure="";btn.textContent="Xoá ghi chép trên máy này";},12000);return;}var _xoaOk=true;try{localStorage.removeItem("dhtl_checkin");if(localStorage.getItem("dhtl_checkin")!=null)_xoaOk=false;}catch(e){_xoaOk=false;}/*kiemKhach1325: xoa hong khong bao da xoa*/show("kq",_xoaOk?"<p>Thầy đã xoá ghi chép cảm xúc trên máy của con rồi.</p>":"<p style=\"color:#B3261E;font-weight:700\">Thầy chưa xoá được ghi chép trên máy này con ạ. Con thử lại sau ít phút giúp thầy nhé.</p>");},/*kiemKhach2235*/
tho:function(btn){/*kiemKhach2340: dang tho bam lai la dung, khong khoa khach 36 giay*/
 if(btn.dataset.tho==="1"){(btn._thoTimers||[]).forEach(clearTimeout);btn.dataset.tho="";btn.textContent="Thở cùng thầy ba vòng · 36 giây";document.getElementById("tho").textContent="Thầy dừng cùng con ở đây. Con muốn thở tiếp thì bấm lại nút này nhé.";return;}
 btn.dataset.tho="1";btn.textContent="Dừng thở";var el=document.getElementById("tho");var vong=0;btn._thoTimers=[];
 function hen(fn,ms){btn._thoTimers.push(setTimeout(fn,ms));}
 function vongTho(){if(vong>=3){el.textContent="Xong rồi con. Lòng con nhẹ hơn một chút chưa?";btn.dataset.tho="";btn.textContent="Thở cùng thầy ba vòng · 36 giây";return;}
  el.textContent="Vòng "+(vong+1)+": hít vào…";hen(function(){el.textContent="Vòng "+(vong+1)+": giữ hơi…";hen(function(){el.textContent="Vòng "+(vong+1)+": thở ra thật chậm…";hen(function(){vong++;vongTho();},6000);},2000);},4000);}
 vongTho();}
};

/*kiemKhach1918: mo lai trang check-in thay ngay lich su da luu tren may*/
try{document.addEventListener("DOMContentLoaded",function(){var kq=document.getElementById("kq");if(!kq||kq.innerHTML.trim())return;if(!document.querySelector('input[name="cam"]'))return;/*kiemKhach1446: lich su check-in chi hien o trang check-in, khong tran sang 4 trang ho tinh-nang*/var a;try{a=JSON.parse(localStorage.getItem("dhtl_checkin")||"[]")}catch(e){return}if(!Array.isArray(a))return;a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3});if(!a.length)return;/*kiemKhach1400*/var tenCam={vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};kq.innerHTML="<p style=\"color:#173831;font-weight:600\">Những ngày gần đây của con: "+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||esc(x.m))/*kiemKhach1902*/+(x.n?" — "+esc(String(x.n).replace(/\.+$/,""))/*khachThuLuan2302*/:"");}).join(" · ")+". Thầy vẫn giữ ghi chép trên máy của con.</p><p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">Xoá ghi chép trên máy này</button></p>";kq.hidden=false;/*kiemKhach2235: truoc day thieu bo hidden nen lich su khong thay*/});}catch(e){}
})();

/*kiemKhach2235-doi: doi thong tin thi an ket qua cu, go tiep thi xoa loi sai*/
try{document.addEventListener("DOMContentLoaded",function(){
 function doi(e){var kq=document.getElementById("kq");if(!kq)return;var src=e&&e.target;/*kiemKhach2225: o ke viec khung hoang hien hop 115 ngay khi go, sua an toan an hop + khoi phuc chia se*/if(src&&(src.id==="ke2158"||src.id==="ke2218"||src.id==="ke2238")){var _box2225=document.getElementById(src.id==="ke2158"?"crisis2158":src.id==="ke2218"?"crisis2218":"crisis2238");var _sh2225=document.querySelector("[data-dh-share]");if(window.__crisis2158&&window.__crisis2158(src.value))/*khachThuLuan2238*/{if(_box2225&&_box2225.hidden){_box2225.hidden=false;_box2225.scrollIntoView({behavior:"smooth",block:"center"});}/*kiemKhach0436*/kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;delete kq.dataset.err;if(_sh2225)_sh2225.style.display="none";return;}if(_box2225&&!_box2225.hidden){_box2225.hidden=true;if(_sh2225)_sh2225.style.display="";}}/*kiemKhach1159: chi xoa loi dung o vua sua, go o khac khong xoa vien do/loi bao o con sai*//*kiemKhach1922: o vua sua con sai thi giu vien do + loi bao, sua dung moi xoa; rong chi dung o Hom nay*/var _ok1922=true;if(src&&src.id==="ns"){var _raw1922=String(src.value||"").trim(),_pg1922=location.pathname,_yr1922;try{_yr1922=+new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric"}).format(new Date())}catch(_e){_yr1922=new Date().getFullYear()}if(!_raw1922)_ok1922=_pg1922.indexOf("hom-nay-cua-con")>=0;else{var _v1922=/^\d{4}$/.test(_raw1922)?parseInt(_raw1922,10):0;_ok1922=_v1922>=(_pg1922.indexOf("tu-vi-cho-con")>=0?_yr1922-16:1920)&&_v1922<=_yr1922;}}if(src&&_ok1922){var grp=(src.name==="cam"||src.name==="gioi")?document.querySelectorAll('input[name="'+src.name+'"]'):[src];/*kiemKhach1255*/grp.forEach(function(o){o.style.outline="";o.removeAttribute("aria-invalid");});}
  if(kq.dataset.err){if(document.querySelector('[aria-invalid="true"]'))return;kq.innerHTML="";kq.hidden=true;delete kq.dataset.err;var _ce0618=document.getElementById("camErr2302");if(_ce0618){_ce0618.hidden=true;_ce0618.textContent="";}return;}/*khachThuLuan0618: chon cam xuc xong an ca loi duoi nhom*/
  if(kq.dataset.done){kq.innerHTML="<p>Con vừa đổi thông tin, thầy ẩn lời cũ đi để khỏi lẫn. Con bấm xem lại giúp thầy nhé.</p>";kq.hidden=false;delete kq.dataset.done;}}
 ["ns","ten","ghiChu","ke2158","ke2218","ke2238"].forEach/*kiemKhach2320: go ghi chu cung an loi cu*/(function(id){var el=document.getElementById(id);if(el)el.addEventListener("input",doi);});
 /*kiemKhach1606: khong co the form, Enter tren ban phim dien thoai phai gui duoc nhu nut chinh; o ten Enter sang o nam sinh*/
 ["ns","ten","ghiChu"].forEach(function(id){var el=document.getElementById(id);if(!el)return;el.setAttribute("enterkeyhint",id==="ten"?"next":"go");if(id==="ten")el.setAttribute("maxlength","40");el.addEventListener("keydown",function(e){if(e.key!=="Enter")return;e.preventDefault();if(id==="ten"){var ns=document.getElementById("ns");if(ns){ns.focus();return;}}var b=document.querySelector("button.btn");if(b)b.click();});});
 document.querySelectorAll('input[name="cam"]').forEach(function(r){r.addEventListener("change",doi);});
 document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.addEventListener("change",doi);});/*kiemKhach1255*/
});}catch(e){}

/*kiemKhach1902: tab khac xoa/ghi ghi chep cam xuc hoac dau doi chieu thi tab nay
  khong duoc con hien ban da xoa; ve lai lich su tuoi / bao xem lai*/
try{var esc1902=function(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});};
window.addEventListener("storage",function(e){
 if(!e||(e.key!=="dhtl_checkin"&&e.key!=="dhtl_ung_nghiem"))return;
 var kq=document.getElementById("kq");if(!kq||kq.hidden)return;
 var cr=document.getElementById("p3Crisis");if(cr&&!cr.hidden)return;
 if(e.key==="dhtl_ung_nghiem"){
  if(!kq.dataset.done)return;
  kq.innerHTML="<p>Dấu đối chiếu trên máy này vừa đổi ở một trang khác. Con bấm nút Đối chiếu để xem lại đúng dấu mới nhất giúp thầy nhé.</p>";
  delete kq.dataset.done;delete kq.dataset.err;return;}
 if(!document.querySelector('input[name="cam"]'))return;
 var a;try{a=JSON.parse(localStorage.getItem("dhtl_checkin")||"[]")}catch(_){a=[]}
 if(!Array.isArray(a))a=[];
 a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3});
 delete kq.dataset.done;delete kq.dataset.err;
 if(!a.length){kq.innerHTML="";kq.hidden=true;return;}
 var tenCam={vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};
 kq.innerHTML="<p style=\"color:#173831;font-weight:600\">Những ngày gần đây của con: "+a.slice(-7).map(function(x){var q=x.d.split("-");return q[2]+"/"+q[1]+" "+(tenCam[x.m]||esc1902(x.m))+(x.n?" — "+esc1902(String(x.n).replace(/\.+$/,""))/*khachThuLuan2302*/:"");}).join(" · ")+". Thầy vẫn giữ ghi chép trên máy của con.</p><p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">Xoá ghi chép trên máy này</button></p>";
 kq.hidden=false;
});}catch(e){}
