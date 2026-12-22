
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
function khung(mo,than){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return khungLang1443(mo,than);/*kiemKhach1222-1443*/var hoi0518=than.indexOf("Thầy hỏi con:")>=0?"":" Thầy hỏi con: điều nào trong lời này chạm đúng chuyện của con nhất?";/*khachThuLuan0518*/return "<p>Thầy vuốt chòm râu bạc, trầm ngâm một lúc rồi nói cùng con.</p><p>"+mo+"</p>"+than+"<p>Thầy dặn riêng con: lời này để con tham khảo và đối chiếu với đời thật của con, không thay con quyết định.</p><p>Thầy cầu chúc con vững lòng, mọi việc qua đi nhẹ nhàng."+hoi0518+"</p>";}
function show(id,html){var el=document.getElementById(id);el.innerHTML=html;el.hidden=false;el.dataset.done="1";var nap0518=document.getElementById("nap0518");if(nap0518)nap0518.hidden=false;var _sh1438=document.querySelector("[data-dh-share]");if(_sh1438)_sh1438.style.display="";/*khachThuLuan1438*/delete el.dataset.err;el.scrollIntoView({behavior:"smooth",block:"start"});}function showErr(html,oSai){var el=document.getElementById("kq");/*kiemKhach0945*/var o=oSai&&oSai.indexOf("name:")!==0?document.getElementById(oSai):document.querySelector('input[name="cam"]');if(oSai&&oSai.indexOf("name:")===0){document.querySelectorAll('input[name="'+oSai.slice(5)+'"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});o=document.querySelector('input[name="'+oSai.slice(5)+'"]');}if(o){o.style.outline="3px solid #B3261E";o.setAttribute("aria-invalid","true");o.scrollIntoView({behavior:"smooth",block:"center"});}/*kiemKhach1255*/el.innerHTML='<p style="color:#B3261E;font-weight:700">'+html+"</p>";el.hidden=false;el.dataset.err="1";delete el.dataset.done;if(o){try{o.focus({preventScroll:true})}catch(_){o.focus()}}else el.scrollIntoView({behavior:"smooth",block:"start"});}/*kiemKhach1400: dua con tro toi o sai*//*kiemKhach2235*/
function vnYear1400(){try{return +new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric"}).format(new Date())}catch(e){return new Date().getFullYear()}}/*kiemKhach1400: nam nay theo gio Viet Nam*/
function namSinh(id){var raw=String(document.getElementById(id).value||"").trim();if(!/^\d{4}$/.test(raw))return 0;var v=parseInt(raw,10);return(v>=1920&&v<=vnYear1400())?v:0;}/*kiemKhach1400*//*kiemKhach0635: khong luan nam sinh tuong lai, khong nhan nam thap phan*/

/*khachThuLuan2158: o ke viec A/B cho Hom nay + Van 2027, chot tat dinh theo so tien con ke*/
function crisis2158(t){var raw=String(t||"").toLowerCase();if(["kill myself"/*kiemKhach1222-1038*/,"end my life","want to die","do not want to live","don't want to live","hurt myself","harm myself","suicide","hang myself","jump off","slit my wrist","cut my wrist","take poison","end it all","自杀","不想活","伤害自己","自残","轻生","想死","tự tử","tự sát","tự vẫn","làm hại mình","tự hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;return ["tu sat","lam hai minh","muon chet","khong muon song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","ket thuc cuoc doi","chan song","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
try{window.__crisis2158=crisis2158;}catch(e){}
/*kiemKhach2338draft: nhap sang Hoi thay dung sessionStorage nhu hoi-thay doc, kiem doc lai, khung hoang o lai hop 115, xoa nhap cu localStorage*/
try{localStorage.removeItem("dhtl_draft_hoi");}catch(e){}
window.dhDraft2338=function(ev,keId,boxId){var k=document.getElementById(keId);var text=k?k.value.trim():"";try{localStorage.removeItem("dhtl_draft_hoi");}catch(e){}if(text&&window.__crisis2158&&window.__crisis2158(text)){ev.preventDefault();var b=document.getElementById(boxId);if(b){b.hidden=false;b.scrollIntoView({behavior:"smooth",block:"center"});}var sh=document.querySelector("[data-dh-share]");if(sh)sh.style.display="none";return false;}if(!text){try{sessionStorage.removeItem("dhtl_draft_hoi");}catch(e){}return true;}try{sessionStorage.setItem("dhtl_draft_hoi",text);if(sessionStorage.getItem("dhtl_draft_hoi")!==text)throw new Error("luu hong");}catch(e){ev.preventDefault();var kq=document.getElementById("kq");if(kq){kq.innerHTML="<p>Máy của con chưa giữ được lời kể để mang sang trang Hỏi thầy, thầy chưa gửi gì và chưa trừ điểm của con đâu. Con sao chép việc con đã ghi ở ô trên, rồi bấm Hỏi thầy ở menu dưới cùng và dán vào giúp thầy nhé.</p>";kq.hidden=false;kq.scrollIntoView({behavior:"smooth",block:"center"});}return false;}return true;};
/*khachThuLuan2238: doi() ngoai IIFE can ham khung hoang*/
function fmt2158(n){var s=(Math.round(n*10)/10).toString().replace(".",",");return s.replace(/,0$/,"");}
function keHtml2158(text,mode){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return keHtmlLang1443(text,mode);var t=String(text||"").trim();if(!t)return "";
 var s=t.toLowerCase();
 function grab(re){var m=s.match(re);if(!m)return null;var v=parseFloat(m[1].replace(",","."));return m[2]==="tỷ"?v*1000:v;}
 var danh=grab(/(?:dành|tiết kiệm|có sẵn|đang có)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);
 var _segA0558=s.split(/đường\s*a|lựa chọn a|(?:^|[\s.,;])a\s+là\s+/)[1]||""; /*khachThuLuan2113*/
 var gop=(function(){var m=_segA0558.match(/(?:góp|bỏ|đầu tư|mua|chi(?!\s*cố định))[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);if(m)return parseFloat(m[1].replace(",","."))*(m[2]==="tỷ"?1000:1);return grab(/(?:góp|bỏ|đầu tư|chi(?!\s*cố định))[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);})();/*khachThuLuan0558: khoan gop lay trong doan duong A truoc, "chi co dinh" khong phai gop*/
 var _thueNha0558=grab(/(?:thuê nhà|tiền thuê|thuê|trả góp)[^.]{0,28}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)/);/*khachThuLuan1438*/
 var _chiCo0558=grab(/chi cố định[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)/);/*khachThuLuan1438*/
 var thue=_thueNha0558||_chiCo0558;var _tenThue0558=_thueNha0558?"tiền thuê nhà":"chi cố định";/*khachThuLuan0558: khong lay luong/thang lam tien thue, goi dung ten khoan*/
 var hanM=s.match(/(?:hạn|trả lời[^.]{0,24}?trước|ký trước|quyết trước|trước(?: ngày)?)[^.]{0,16}?(\d{1,2}\/\d{1,2}\/\d{4})/);/*khachThuLuan1538*/
 var han=hanM?hanM[1]:null;
 var luong0518=grab(/(?:lương|thu nhập)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)?/);var chia0518=grab(/(?:hứa trả|hứa chia|chia|trả lại|hoàn lại)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)/);var tenChia2120=/hứa trả|trả lại|hoàn lại/.test(s)?"khoản hứa trả":"khoản chia";var giay2120=[];(s.match(/(bản kê[^.,;]{0,40}|bảng kê[^.,;]{0,40}|hợp đồng[^.,;]{0,40}|giấy phép[^.,;]{0,30}|sổ chi|sổ sách|biên bản[^.,;]{0,30})/g)||[]).forEach(function(g){g=g.split(" và ")[0].trim().replace(/\s+(rồi|trước|để|kèm).*$/,"");if(giay2120.indexOf(g)<0&&giay2120.length<3)giay2120.push(g);});/*khachThuLuan2120*/var chiaTuM0518=s.match(/từ\s+(?:tháng\s+)?(\d{1,2}\/\d{4})/);/*khachThuLuan1438*/var chiaTu0518=chiaTuM0518?chiaTuM0518[1]:null;var benM0518=s.match(/(chị chồng|anh chồng|em chồng|chị dâu|anh rể|em rể|chị gái|anh trai|em gái|em trai|chị họ|anh họ|em họ|bạn thân|đối tác|chủ nhà|hàng xóm|đồng nghiệp|sếp|cậu|mợ|dì|chú|bác|người quen)/);/*khachThuLuan2120*/var benKia0518=benM0518?benM0518[1]:"phía bên kia";/*khachThuLuan0518*/
 var ab=(/(đường\s*a|a\s*:|a\s+là|lựa chọn a)/.test(s)||/(^|[\s.,;])a\s+(góp|đi|làm|mua|nhận|chọn|ở lại|ký|học)/.test(s))&&(/(đường\s*b|b\s*:|b\s+là|lựa chọn b)/.test(s)||/(^|[\s.,;])b\s+(giữ|ở lại|đi|làm|mua|chọn|chờ|không)/.test(s));/*khachThuLuan2302*/
 if(ab&&!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|số tiền|lương|chi cố định/i.test(s)){return "<p><b>Thầy chốt: con thử đường A trước trong bảy ngày, rồi nhìn lại bằng việc thật.</b> Con ghi mỗi ngày một dòng: việc ấy có tiến thêm không, lòng con có yên hơn không. Nếu bảy ngày mà không tiến, con đổi sang đường B, không tự trách mình.</p><p>Dấu hiệu luận đúng: trong bảy ngày tới, đường A cho con một kết quả nhìn thấy được và con giữ được nhịp đều. Dấu hiệu luận sai: bảy ngày trôi qua mà việc vẫn đứng yên, khi ấy đường B là đường thầy khuyên con đi tiếp.</p><p>Việc con làm ngay hôm nay: chọn một bước nhỏ nhất của đường A và làm xong trong hôm nay.</p>";}/*chiTayNhanTuong2105: A/B khong phai tien thi khong chen gop von*/
 if(!ab){if(mode==="checkin"||mode==="nhatky")return "";/*khachThuLuan2302*/if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|số tiền|lương|chi cố định/i.test(s))return "<p>Về việc con vừa kể: con làm một việc nhỏ kiểm chứng được trong hôm nay, ghi lại kết quả, rồi thầy trò mình nhìn lại bằng việc thật, không quyết vội khi lòng đang rối.</p>";/*chiTayNhanTuong2105*/return "<p>Về việc con vừa kể: "+(mode==="hom"?"hôm nay con chưa ký và chưa chuyển tiền cho việc lớn, con chỉ làm một việc kiểm chứng được: viết ra số tiền, hạn phải trả lời và giấy tờ cần có, rồi đối chiếu lại vào cuối ngày.":"năm này con chưa cam kết khoản lớn khi chưa có giấy tờ và số tiền dự phòng rõ ràng; con viết ra số tiền, hạn phải trả lời và điều kiện dừng, rồi mới quyết.")+"</p>";}/*khachThuLuan2302*/
 var tinh="",chot="B",lyDo="thầy giữ nhịp chắc cho con trước",pct0518=null,conLai0518=null,thangDu0518=null;/*khachThuLuan0518*/
 if(danh&&gop){conLai0518=danh-gop;thangDu0518=thue&&thue>0?conLai0518/thue:null;pct0518=gop/danh*100;
  tinh=" Con dành "+fmt2158(danh)+" triệu, đường A dùng "+fmt2158(gop)+" triệu, tức "+fmt2158(pct0518)+"% tiền con dành, còn lại "+fmt2158(conLai0518)+" triệu"+(thangDu0518!==null?", đủ khoảng "+fmt2158(thangDu0518)+" tháng "+_tenThue0558:"")+".";/*khachThuLuan0558*/
  if(luong0518&&thue)tinh+=" Lương "+fmt2158(luong0518)+" triệu/tháng trừ "+_tenThue0558+" "+fmt2158(thue)+" triệu thì còn dư "+fmt2158(luong0518-thue)+" triệu/tháng trước các khoản khác.";
  if(chia0518)tinh+=" "+(tenChia2120==="khoản hứa trả"?"Khoản hứa trả":"Khoản chia")+" con kể là "+fmt2158(chia0518)+" triệu/tháng"+(chiaTu0518?" từ "+chiaTu0518:"")+", nếu nhận đủ đều thì khoảng "+fmt2158(gop/chia0518)+" tháng mới hoàn vốn, chưa kể tháng chậm hoặc không có "+tenChia2120+".";
  if(gop/danh<0.5&&thangDu0518===null){chot="A";lyDo="khoản đường A chưa ăn quá nửa tiền con dành";}/*khachThuLuan1438*/else if(gop/danh<0.5&&thangDu0518>=12){chot="A";lyDo="khoản đường A chưa ăn quá nửa tiền con dành và phần còn lại vẫn đủ đệm";}
  else if(gop/danh>=0.5&&thangDu0518!==null&&thangDu0518>=12){chot="B";lyDo="đường A ăn "+fmt2158(pct0518)+"% tiền con dành, quá nửa khoản dành, dù phần còn lại vẫn đủ "+fmt2158(thangDu0518)+" tháng "+_tenThue0558;}
  else if(gop/danh>=0.5&&thangDu0518===null){chot="B";lyDo="đường A ăn "+fmt2158(pct0518)+"% tiền con dành, quá nửa khoản dành";}/*khachThuLuan1438*/else if(gop/danh>=0.5){chot="B";lyDo="đường A ăn quá nửa tiền con dành và phần còn lại chưa đủ mười hai tháng đệm";}
  else{chot="B";lyDo="phần còn lại chưa đủ mười hai tháng đệm";}
 }else if(mode==="van"){chot="B";lyDo="con chưa kể đủ số tiền để thầy tính phần dự phòng";}
 else{chot="B";lyDo="hôm nay chưa phải ngày ký hay chuyển tiền cho việc lớn";}
 var dieuKien0518="có cam kết bằng văn bản về số tiền, thời hạn, "+tenChia2120+" và điều kiện dừng hoặc rút lui"+(giay2120.length?", kèm "+giay2120.join(" và "):"");/*khachThuLuan2120*/
 if(chot==="B"&&danh&&gop&&gop/danh>=0.5)dieuKien0518+=" và khoản góp giảm còn không quá "+fmt2158(danh/2)+" triệu, tức không quá nửa tiền con dành";
 if(chot==="B"&&thangDu0518!==null&&thangDu0518<12&&thue)dieuKien0518+=" và phần tiền còn lại sau khi góp đủ mười hai tháng "+_tenThue0558+", khoảng "+fmt2158(thue*12)+" triệu";/*khachThuLuan0618: goi dung ten khoan o dieu kien doi chot*/
 var doi=chot==="B"?"Điều kiện duy nhất để thầy đổi chốt sang đường A: "+dieuKien0518+".":"Điều kiện duy nhất để thầy đổi chốt sang đường B: giấy tờ không rõ số tiền, thời hạn, khoản chia hoặc đường rút lui trước khi con chuyển tiền."; /*khachThuLuan2121*/
 var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var dau0518=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", "+benKia0518+" chưa đưa đủ giấy tờ như điều kiện trên"+(pct0518!==null&&pct0518>=50?", hoặc khoản góp vẫn quá nửa tiền con dành":"")+", thì giữ tiền đường B là đúng. Dấu hiệu luận sai: "+moc+", "+benKia0518+" đưa đủ giấy tờ và điều kiện đổi chốt ở trên đã đủ, khi ấy thầy đổi chốt sang đường A, con đừng giữ đường B cứng."
  :"Dấu hiệu luận đúng: "+moc+", "+benKia0518+" đưa được giấy tờ ghi rõ số tiền, thời hạn, khoản chia và điều kiện dừng, và số tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà giấy tờ vẫn nói miệng, số tiền bị đòi tăng, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viec0518="<p>Việc con làm "+moc+": xin "+benKia0518+(giay2120.length?" "+giay2120.join(" và ")+" kèm":"")+" bản ghi rõ số tiền góp"+(chia0518?", "+tenChia2120+" "+fmt2158(chia0518)+" triệu/tháng"+(chiaTu0518?" từ "+chiaTu0518:""):"")+", thời hạn và điều kiện dừng hoặc rút lui; tự tính lại phần tiền còn lại sau khi góp; chưa đủ các điều ấy thì con trả lời giữ đường "+chot+" trước hạn, chưa chuyển tiền.</p>";
 var hoi0518="<p>Thầy hỏi con: "+moc+", điều gì khiến con khó "+(chot==="B"?"nói lời giữ tiền":"kiểm giấy tờ cho kỹ")+" với "+benKia0518+" nhất?</p>";
 var _segA2125=(s.split(/đường\s*a|lựa chọn a|a\s+là\s+/)[1]||"").split(/đường\s*b|lựa chọn b|b\s+là\s+/)[0].trim().replace(/^[.:; ]+/,"").replace(/[.;]+$/,""); /*khachThuLuan2125: echo dung hai duong con ke*/
 var _segB2125=(s.split(/đường\s*b|lựa chọn b|b\s+là\s+/)[1]||"").trim().replace(/^[.:; ]+/,"").replace(/[.;]+$/,"");
 var _vayB2125=grab(/cho[^.]{0,24}?vay[^.]{0,16}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);
 var _echo2125=(_segA2125||_segB2125)?" Hai đường con nêu"+(_segA2125?" — đường A: "+esc(_segA2125.slice(0,90)):"")+(_segB2125?"; đường B: "+esc(_segB2125.slice(0,90)):"")+".":"";
 var _vayTxt2125=(_vayB2125&&danh)?" Đi đường B mà cho vay "+fmt2158(_vayB2125)+" triệu thì con còn giữ "+fmt2158(danh-_vayB2125)+" triệu trong tay, khoản cho vay phải có giấy ghi rõ hạn trả.":"";
 return (mode==="checkin"||mode==="nhatky"?"<p>Thầy luận ngay trên máy này từ dòng con vừa viết, dòng ấy không gửi đi đâu cả.</p>":"")
 +"<p><b>Thầy chốt: con chọn đường "+chot+" trước.</b>"+_echo2125+tinh+_vayTxt2125+" Thầy chốt vậy vì "+lyDo+". "+doi+(mode==="van"?" Năm 2027 thầy neo vào hạn "+(han||"con kể")+" với "+benKia0518+": chưa đủ điều kiện trên thì chưa chuyển tiền trong năm này.":mode==="hom"?" Hôm nay con chỉ làm việc kiểm chứng trước hạn "+(han||"con kể")+" với "+benKia0518+", chưa ký và chưa chuyển tiền.":"")+"</p>"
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
function keChoCon2218(text,ten){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return keChoConLang1443(text,ten);var t=String(text||"").trim();if(!t)return "";
 var s=t.toLowerCase();
 function num(x){return parseFloat(x.replace(",","."));}
 var danhM=s.match(/(?:dành|tiết kiệm|có sẵn|đang có)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);
 var danh=danhM?num(danhM[1])*(danhM[2]==="tỷ"?1000:1):null;
 function phiThang(seg){if(!seg)return null;var re=/(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng|\/\s*năm|một năm|mỗi năm)/g,m,tong=0,co=false;while((m=re.exec(seg))){co=true;tong+=num(m[1])/(/năm/.test(m[0])?12:1);}return co?tong:null;}/*khachThuLuan1558: phi mot nam/mot thang*/
 var iA=s.search(/đường\s*a|lựa chọn a|(?:^|[\s.,;])a\s+là\s+/),iB=s.search(/đường\s*b|lựa chọn b|(?:^|[\s.,;])b\s+là\s+/); /*khachThuLuan2113*/
 var ab=iA>=0&&iB>=0;
 var phiA=ab?phiThang(s.slice(iA,iB>iA?iB:undefined)):null;
 var phiB=ab?phiThang(s.slice(iB,iA>iB?iA:undefined)):null;if(ab&&!phiA){var _nam1558=s.match(/(\d+(?:[.,]\d+)?)\s*triệu\s*(?:một năm|mỗi năm|\/\s*năm)/);if(_nam1558)phiA=num(_nam1558[1])/12;}/*khachThuLuan1558: phi nam neu truoc doan duong A*/if(ab&&!phiA){var _nam1558=s.match(/(\d+(?:[.,]\d+)?)\s*triệu\s*(?:một năm|mỗi năm|\/\s*năm)/);if(_nam1558)phiA=num(_nam1558[1])/12;}/*khachThuLuan1558: phi nam neu truoc doan duong A*/
 var hanM=s.match(/(?:hạn|trả lời[^.]{0,24}?trước|ký trước|quyết trước|trước(?: ngày)?)[^.]{0,16}?(\d{1,2}\/\d{1,2}\/\d{4})/);/*khachThuLuan1538*/
 var han=hanM?hanM[1]:null;
 var luong0538=null,_lm1558,_lre1558=/lương[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/g;while((_lm1558=_lre1558.exec(s))){luong0538=(luong0538||0)+num(_lm1558[1]);}var chiM0538=s.match(/(chi cố định|thuê nhà|tiền thuê)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);var chi0538=chiM0538?num(chiM0538[2]):null;var chiTen0538=chiM0538&&/thuê/.test(chiM0538[1])?"tiền thuê nhà":"chi cố định"; /*khachThuLuan2125: goi dung ten khoan*//*khachThuLuan1558: luong vo chong mot thang + thue nha*/var tuM0538=s.match(/từ\s+(\d{1,2}\/\d{4})/);var tu0538=tuM0538?tuM0538[1]:null;var benM0538=s.match(/(vợ con|chồng con|vợ|chồng|ông bà|bố mẹ)/);var ben0538=benM0538?benM0538[1]:"phía bên kia";var truong0538=(s.match(/(cô hiệu trưởng|hiệu trưởng)/)||[])[1]||"phía đường A"; /*khachThuLuan2125*//*khachThuLuan0538*/
 /*hieuConLacDe2106: chi ban hoc phi/tai chinh khi phu huynh tu hoi dung viec do*/
 var _taiChinh2106=/học phí|phí mỗi tháng|phí một tháng|phí một năm|đóng phí|trường tư|trường công|chuyển trường|đổi trường|gia sư|tiền học|lương|tiết kiệm|chi cố định|triệu|tỷ đồng/.test(s);
 if(!_taiChinh2106){
  if(/ngại|nhút nhát|tự tin|phát biểu|nói trước|rụt rè|không dám nói/.test(s))
   return "<p>Về việc của "+esc(ten)+" con vừa kể: bé ngại phát biểu thường không phải vì bé kém, mà vì bé sợ nói sai trước lớp"+(/ở nhà[^.]{0,40}(kể|nói)/.test(s)?"; ở nhà bé kể chuyện nhiều như con kể thì nền nói của bé có sẵn, chỗ cần gỡ là nỗi sợ trước lớp":"")+". Thầy chốt một việc trước: giúp bé tự tin bằng những lần nói nhỏ an toàn, đừng ép bé phát biểu khi bé chưa sẵn sàng. Đường thắng là bé nói được câu ngắn đã chuẩn bị và vẫn vui đi học; đường gãy là ép bé đứng nói khi bé đang sợ, bé sẽ càng khép lại.</p><p>Việc con làm trong bảy ngày tới: mỗi tối con hỏi bé một câu dễ về ngày học và nghe bé nói hết câu, không sửa lời giữa chừng; khen đúng điều bé vừa nói rõ, rồi tập cùng bé một câu ngắn bé có thể nói ở lớp ngày mai. Con cũng có thể nhờ cô giáo gọi bé ở câu bé đã chuẩn bị trước.</p><p>Dấu hiệu đang đúng hướng: trong hai tuần, bé chịu kể chuyện ở nhà dài hơn, dám nói với người quen, hoặc giơ tay ở câu bé chắc chắn. Dấu hiệu cần đổi cách: bé càng sợ đi học, khóc hoặc mất ngủ kéo dài, khi ấy con dừng ép và trao đổi riêng với cô giáo để tìm cách nhẹ hơn cho bé.</p><p>Thầy hỏi con: ở nhà bé có nói thoải mái không, hay chỉ khi đứng trước lớp bé mới ngại?</p>";
  if(ab)
   return "<p><b>Thầy chốt: con thử đường A trước trong bảy ngày cho "+esc(ten)+", rồi nhìn lại bằng việc thật của bé.</b> Mỗi ngày con ghi một dòng: bé có vui hơn, ngủ ngon và chịu làm việc ấy không. Nếu bảy ngày mà bé vẫn sợ hoặc việc không tiến, con đổi sang đường B, không tự trách mình.</p><p>Dấu hiệu luận đúng: trong bảy ngày tới, đường A cho bé một kết quả nhìn thấy được và bé giữ được nhịp đều. Dấu hiệu luận sai: bảy ngày trôi qua mà bé vẫn căng thẳng hoặc việc đứng yên, khi ấy đường B là đường thầy khuyên con đi tiếp.</p><p>Việc con làm ngay hôm nay: chọn một bước nhỏ nhất của đường A và làm cùng bé trong hôm nay.</p>";
  return "<p>Về việc của "+esc(ten)+" con vừa kể: thầy nghe đúng việc ấy, con chưa cần quyết lớn ngay. Trong bảy ngày tới con làm một việc nhỏ kiểm chứng được cùng bé, ghi lại bé phản ứng ra sao, rồi nhìn lại bằng việc thật trước khi đổi cách.</p><p>Dấu hiệu đang đúng hướng: bé hợp tác hơn, ngủ ngon và việc con lo nhẹ đi thấy được. Dấu hiệu cần đổi cách: bé càng căng thẳng, sợ hoặc việc nặng thêm, khi ấy con dừng cách đang làm và kể thầy nghe rõ hơn để thầy trò mình tính lại.</p>";
 }
 if(!ab)return "<p>Về việc của "+esc(ten)/*kiemKhach2225: ten be escape nhu than chinh*/+" con vừa kể: con chưa đổi trường, chưa đóng khoản phí lớn cho bé khi chưa xem kỹ điều kiện hoàn phí và chưa cho bé thử môi trường mới; con viết ra phí mỗi tháng, hạn phải trả lời và điều kiện dừng, rồi mới quyết.</p>";
 var tinh="",chot="B",lyDo="thầy giữ nhịp chắc cho bé trước, đổi môi trường học là việc lớn với trẻ";
 if(danh&&phiA){var thangDu=danh/phiA;
  tinh=" Con dành "+fmt2158(danh)+" triệu, đường A tốn "+fmt2158(phiA)+" triệu mỗi tháng"+(tu0538?" từ "+tu0538:"")+(phiB?", đường B tốn "+fmt2158(phiB)+" triệu mỗi tháng, chênh "+fmt2158(phiA-phiB)+" triệu mỗi tháng, tức "+fmt2158((phiA-phiB)*12)+" triệu một năm":"")+", tiền dành của con đủ khoảng "+fmt2158(thangDu)+" tháng đường A.";/*khachThuLuan0538*/
  if(luong0538&&chi0538)tinh+=" Lương "+fmt2158(luong0538)+" triệu/tháng trừ "+chiTen0538+" "+fmt2158(chi0538)+" triệu thì còn "+fmt2158(luong0538-chi0538)+" triệu, đi đường A còn dư "+fmt2158(luong0538-chi0538-phiA)+" triệu/tháng"+(phiB?", đi đường B còn dư "+fmt2158(luong0538-chi0538-phiB)+" triệu/tháng":"")+" trước các khoản khác.";
  if(danh>=phiA*24){chot="A";lyDo="tiền dành của con đủ hai năm đường A, bé không bị đổi trường giữa chừng vì phí";}
  else{chot="B";lyDo="tiền dành của con chưa đủ hai năm đường A, bé dễ phải đổi trường giữa chừng vì phí, điều ấy nặng hơn trường tốt hơn một chút";}
 }else if(phiA&&phiB){tinh=" Đường A tốn "+fmt2158(phiA)+" triệu mỗi tháng, đường B tốn "+fmt2158(phiB)+" triệu mỗi tháng, chênh "+fmt2158(phiA-phiB)+" triệu mỗi tháng, tức "+fmt2158((phiA-phiB)*12)+" triệu một năm.";lyDo="con chưa kể số tiền dành để thầy tính bé học đường A được bao lâu";}
 var doi=chot==="B"?"Thầy chỉ đổi chốt sang đường A khi nơi mới ghi rõ phí cố định ít nhất mười hai tháng, điều kiện hoàn phí nếu bé nghỉ, và bé đã học thử mà vẫn vui, ngủ ngon.":"Thầy đổi chốt sang đường B ngay nếu phí bị đòi tăng, không có điều kiện hoàn phí, hoặc bé học thử mà sợ đi học, mất ngủ kéo dài.";
 var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var dau0538=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", "+truong0538+" chưa ghi rõ phí cố định ít nhất mười hai tháng và điều kiện hoàn phí, hoặc bé học thử chưa vui, chưa ngủ ngon, thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+", "+truong0538+" đưa đủ giấy phí cố định và hoàn phí, bé học thử vẫn vui và ngủ ngon, khi ấy thầy đổi chốt sang đường A, con đừng giữ đường B cứng."
  :"Dấu hiệu luận đúng: "+moc+", "+truong0538+" đưa được giấy ghi rõ phí mỗi tháng, thời hạn và điều kiện hoàn phí, và bé tới thăm hoặc học thử vẫn vui. Dấu hiệu luận sai: "+moc+" mà phí vẫn nói miệng, bị ép đóng cả năm một lúc, hoặc bé sợ, khóc, mất ngủ khi nhắc tới nơi mới; khi ấy con dừng lại và kể thầy nghe, đừng nộp hồ sơ vội.";/*khachThuLuan0538*/
 var viec0538="<p>Việc con làm "+moc+": xin "+truong0538+" bản ghi rõ phí mỗi tháng, thời hạn giữ phí và điều kiện hoàn phí; cho "+esc(ten)+" tới thăm hoặc học thử một buổi; cùng "+ben0538+" tính lại phần còn dư mỗi tháng ở hai đường; chưa đủ các điều ấy thì con giữ đường "+chot+" và chưa nộp hồ sơ.</p><p>Thầy hỏi con: "+moc+", điều gì khiến con khó nói lời giữ đường "+chot+" với "+ben0538+" nhất?</p>";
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
function hocNuoi2218(y){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return hocNuoiLang1443(y);var tuoi=vnYear1400()-y;var hoc,nuoi;
 if(tuoi<6){hoc="tuổi này bé học qua chơi, nghe kể chuyện và bắt chước người lớn; con đừng ép bé ngồi học chữ sớm, cứ đọc truyện cùng bé mỗi tối và khen đúng việc bé vừa làm được";nuoi="con giữ nếp ăn ngủ đều, cho bé chơi ngoài trời và nói lời hứa nào giữ lời ấy";}
 else if(tuoi<12){hoc="tuổi này bé cần nếp học đều mỗi ngày một ít, được khen đúng việc cụ thể và có bạn chơi thật; đem bé so với trẻ khác chỉ làm bé khép lại";nuoi="con cho bé ngủ đủ, vận động ngoài trời, giao một việc nhà nhỏ cố định và giữ lời hứa với bé";}
 else{hoc="tuổi này bé cần được tôn trọng ý kiến, tự sắp xếp giờ học và có một môn hoặc việc bé thật sự thích để theo đuổi; ép điểm số bằng so sánh với bạn bè chỉ làm bé xa nhà";nuoi="con nghe bé nói hết câu trước khi khuyên, giữ giờ ngủ và điện thoại có chừng mực, và giữ lời hứa với bé";}
 return "<p>Về học hành: "+hoc+".<!--kiemKhach0036--></p><p>Về nuôi dạy: thầy chỉ nói khí chất và cách đồng hành, không nói chuyện tình cảm hay tiền bạc của trẻ; "+nuoi+".</p>";}
/*khachThuLuan2218-end*/


/*khachThuLuan2238: Doi chieu vao ho chot A/B + dau kiem chung ro + tong ket trung thuc*/
function kiem2238(t){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return kiemLang1443(t);return {19:"Dấu kiểm chứng duy nhất thầy nêu: năm ấy con lần đầu tự lo một khoản tiền riêng. Không có dấu ấy thì con bấm Chưa đúng, đừng nể thầy.",
26:"Dấu kiểm chứng duy nhất thầy nêu: năm ấy con ký một cam kết tiền bạc kéo dài nhiều năm. Không có dấu ấy thì con bấm Chưa đúng, đừng nể thầy.",
33:"Dấu kiểm chứng duy nhất thầy nêu: năm ấy con chi một khoản lớn bằng nhiều tháng lương. Không có dấu ấy thì con bấm Chưa đúng, đừng nể thầy.",
41:"Dấu kiểm chứng duy nhất thầy nêu: năm ấy con phải chậm lại vì sức khỏe của cha mẹ. Không có dấu ấy thì con bấm Chưa đúng, đừng nể thầy."}[t]||"Dấu kiểm chứng duy nhất thầy nêu: năm ấy đời con đổi hướng thấy được bằng một việc cụ thể. Không có việc như vậy thì con bấm Chưa đúng, đừng nể thầy.";} /*khachThuLuan2125: mot dau bac bo duy nhat, bo Barnum nhieu lua chon*/
function tongKet2238(daCham,y,g,nam){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return tongKetLang1443(daCham,y,g,nam);var tong=0,dung=0;nam.forEach(function(n){var c=daCham[y+":"+g+":"+n];if(c!==0&&c!==1)c=daCham[y+":"+n];if(c===0||c===1){tong++;if(c===1)dung++;}});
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

/*kiemKhach1222-1443: luan dong tinh-nang EN/ZH, ban Viet nguyen van*/
var LANG1443=(function(){var p=location.pathname;if(p.indexOf("/en/")===0)return"en";if(p.indexOf("/cn/")===0)return"zh";var l=(document.documentElement.lang||"").toLowerCase();return l.indexOf("en")===0?"en":(l.indexOf("zh")===0?"zh":"vi");})();
function zh1443(){return LANG1443==="zh";}
var CAN_EN=["Jia","Yi","Bing","Ding","Wu","Ji","Geng","Xin","Ren","Gui"],CHI_EN=["Zi","Chou","Yin","Mao","Chen","Si","Wu","Wei","Shen","You","Xu","Hai"];
var CAN_ZH=["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"],CHI_ZH=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
var MENH_L={en:{"Kim":"Metal","Thủy":"Water","Hỏa":"Fire","Thổ":"Earth","Mộc":"Wood"},zh:{"Kim":"金","Thủy":"水","Hỏa":"火","Thổ":"土","Mộc":"木"}};
var SAO_L={en:{"La Hầu":"La Hau","Thổ Tú":"Tho Tu","Thủy Diệu":"Thuy Dieu","Thái Bạch":"Thai Bach","Thái Dương":"Thai Duong","Vân Hán":"Van Han","Kế Đô":"Ke Do","Thái Âm":"Thai Am","Mộc Đức":"Moc Duc"},zh:{"La Hầu":"罗睺","Thổ Tú":"土宿","Thủy Diệu":"水曜","Thái Bạch":"太白","Thái Dương":"太阳","Vân Hán":"云汉","Kế Đô":"计都","Thái Âm":"太阴","Mộc Đức":"木德"}};
function ccL(y){return zh1443()?CAN_ZH[(y+6)%10]+CHI_ZH[(y+8)%12]:CAN_EN[(y+6)%10]+" "+CHI_EN[(y+8)%12];}
function menhL(y){return MENH_L[LANG1443][menhNam(y)];}
function saoL(y,n,nu){return SAO_L[LANG1443][saoHan(y,n,nu)];}
function fmtL(n){return (Math.round(n*10)/10).toString().replace(/\.0$/,"");}
function khungLang1443(mo,than){var zh=zh1443();
 var hasQ=than.indexOf("The teacher asks you:")>=0||than.indexOf("老师问你：")>=0;
 if(zh)return "<p>老师捋着银须，沉吟片刻，缓缓对你说。</p><p>"+mo+"</p>"+than+"<p>老师特别叮嘱你：这些话供你参考、与真实生活对照，不替你做决定。</p><p>老师祝你心定，事事轻轻过去。"+(hasQ?"":" 老师问你：这些话里，哪一句最触动你眼前的事？")+"</p>";
 return "<p>The teacher strokes his silver beard, pauses a moment, then speaks with you.</p><p>"+mo+"</p>"+than+"<p>The teacher adds this just for you: these words are for reference, to check against your real life; they do not decide in your place.</p><p>The teacher wishes you a steady heart, and that everything passes gently."+(hasQ?"":" The teacher asks you: which line here touches your matter most?")+"</p>";}
function keHtmlLang1443(text,mode){var t=String(text||"").trim();if(!t)return"";var zh=zh1443();var s=t.toLowerCase();
 function so(re){var m=s.match(re);return m?parseFloat(m[1].replace(",",".")):null;}
 var danh,gop,thue,luong,chia,chiaTu,han,ab,unit;
 if(zh){unit="万";danh=so(/(?:存了?|积蓄|手头有|现有)[^。]{0,16}?([\d.,]+)\s*万/);gop=so(/(?:a\s*方案|方案\s*a|路线\s*a)[^。]{0,60}?(?:投入|出资|拿出|花)\s*([\d.,]+)\s*万/)||so(/(?:投入|出资|拿出)\s*([\d.,]+)\s*万/);thue=so(/房租[^0-9]{0,12}([\d.,]+)\s*万\s*(?:元)?\s*(?:\/\s*月)?/)||so(/固定支出[^0-9]{0,12}([\d.,]+)\s*万/);luong=so(/(?:工资|月薪)[^0-9]{0,12}([\d.,]+)\s*万/);chia=so(/分红\s*([\d.,]+)\s*万/);var cm=s.match(/从\s*(\d{1,2}\/\d{4})/);chiaTu=cm?cm[1]:null;var hm=s.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/)||s.match(/(?:期限|答复|截止|之前)[^。]{0,24}?(\d{1,2}\/\d{1,2}\/\d{4})/);han=hm?(hm[3]?hm[3]+"/"+hm[2]+"/"+hm[1]:hm[1]):null;ab=/(a\s*方案|方案\s*a|路线\s*a)/.test(s)&&/(b\s*方案|方案\s*b|路线\s*b)/.test(s);}/*kiemKhach1222-1443b*/
 else{unit=" million";danh=so(/(?:saved|savings of|have set aside|have)\s*([\d.,]+)\s*million/);gop=so(/(?:option|path)\s*a[^.]{0,60}?(?:puts?\s+in|puts?|contribute|invest|spend|pay)\s*([\d.,]+)\s*million/)||so(/(?:puts?\s+in|puts?|contribute|invest)\s*([\d.,]+)\s*million/);/*kiemKhach1222-1443b*/thue=so(/rent[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/)||so(/fixed costs?[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);luong=so(/salary[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);chia=so(/(?:share|dividend|payout)[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);var cm2=s.match(/from\s*(\d{1,2}\/\d{4})/);chiaTu=cm2?cm2[1]:null;var hm2=s.match(/(?:answer due|deadline|reply by|before)[^.]{0,24}?(\d{1,2}\/\d{1,2}\/\d{4})/);han=hm2?hm2[1]:null;ab=/(option|path)\s*a/.test(s)&&/(option|path)\s*b/.test(s);}
 if(!ab){if(mode==="checkin"||mode==="nhatky")return"";
  return zh?"<p>关于你刚说的事："+(mode==="hom"?"今天先不要签、不要为大事转钱，只做一件能核实的事：写下金额、答复期限和需要的文书，今晚再对照一次。":"今年在文书和预备金不清楚之前，不要承诺大额支出；先写下金额、答复期限和停下来的条件，再做决定。")+"</p>"
   :"<p>About the matter you just told: "+(mode==="hom"?"today do not sign and do not transfer money for the big matter; do one checkable thing only: write down the amount, the reply deadline and the papers needed, then check again at the end of the day.":"this year do not commit to a large sum before the papers and your reserve are clear; write down the amount, the reply deadline and the stopping condition, then decide.")+"</p>";}
 var tinh="",chot="B",lyDo,pct=null,conLai=null,thangDu=null;
 if(danh&&gop){conLai=danh-gop;thangDu=thue&&thue>0?conLai/thue:null;pct=gop/danh*100;
  tinh=zh?" 你存了"+fmtL(danh)+"万，方案A用"+fmtL(gop)+"万，占你积蓄的"+fmtL(pct)+"%，还剩"+fmtL(conLai)+"万"+(thangDu!==null?"，够约"+fmtL(thangDu)+"个月房租":"")+"。"
   :" You have saved "+fmtL(danh)+" million; option A uses "+fmtL(gop)+" million, that is "+fmtL(pct)+"% of your savings, leaving "+fmtL(conLai)+" million"+(thangDu!==null?", enough for about "+fmtL(thangDu)+" months of rent":"")+".";
  if(luong&&thue)tinh+=zh?" 工资"+fmtL(luong)+"万/月减房租"+fmtL(thue)+"万，还余"+fmtL(luong-thue)+"万/月（未算其他支出）。"
   :" Salary "+fmtL(luong)+" million a month minus rent "+fmtL(thue)+" million leaves "+fmtL(luong-thue)+" million a month before other costs.";
  if(chia)tinh+=zh?" 你说的分红是"+fmtL(chia)+"万/月"+(chiaTu?"，从"+chiaTu+"起":"")+"，若每月足额收到，约"+fmtL(gop/chia)+"个月才回本，还未算迟付或没有分红的月份。"
   :" The share you mentioned is "+fmtL(chia)+" million a month"+(chiaTu?" from "+chiaTu:"")+"; if it arrives in full every month, payback takes about "+fmtL(gop/chia)+" months, not counting late or missing months.";
  if(gop/danh<0.5&&(thangDu===null||thangDu>=12)){chot="A";lyDo=zh?"方案A没有吃掉你积蓄的一半，剩下的也够作缓冲":"option A takes less than half of your savings and what remains is still a sound buffer";}
  else if(gop/danh>=0.5&&thangDu!==null&&thangDu>=12){chot="B";lyDo=zh?"方案A吃掉你积蓄的"+fmtL(pct)+"%，超过一半，哪怕剩下的还够"+fmtL(thangDu)+"个月房租":"option A eats "+fmtL(pct)+"% of your savings, over half, even though the remainder still covers "+fmtL(thangDu)+" months of rent";}
  else if(gop/danh>=0.5){chot="B";lyDo=zh?"方案A吃掉你积蓄的一半以上，剩下的又不够十二个月缓冲":"option A eats over half of your savings and the remainder is under twelve months of buffer";}
  else{chot="B";lyDo=zh?"剩下的不够十二个月缓冲":"the remainder is under twelve months of buffer";}
 }else if(mode==="van"){lyDo=zh?"你还没说清金额，老师算不了预备金":"you have not told the amounts yet, so the teacher cannot reckon your reserve";}
 else{lyDo=zh?"今天不是签约或为大事转钱的日子":"today is not the day to sign or transfer money for a big matter";}
 var dieuKien=zh?"有书面约定写明金额、期限、分红和停下或退出的条件":"there is a written agreement stating the amount, the term, the share and the stopping or exit condition";
 if(chot==="B"&&danh&&gop&&gop/danh>=0.5)dieuKien+=zh?"，且投入降到不超过"+fmtL(danh/2)+"万，即不超过你积蓄的一半":" and the contribution falls to no more than "+fmtL(danh/2)+" million, half of your savings";
 if(chot==="B"&&thangDu!==null&&thangDu<12&&thue)dieuKien+=zh?"，且投入后剩下的钱够十二个月房租，约"+fmtL(thue*12)+"万":" and what remains after contributing covers twelve months of rent, about "+fmtL(thue*12)+" million";
 var doi=chot==="B"?(zh?"只有当"+dieuKien+"，老师才改选方案A。":"The teacher switches to option A only when "+dieuKien+".")
  :(zh?"若转钱前文书说不清金额、期限、分红或退出之路，老师立刻改选方案B。":"The teacher switches back to option B at once if the papers do not state the amount, term, share or exit clearly before you transfer money.");
 var moc=han?(zh?"在"+han+"期限前":"before the "+han+" deadline"):(zh?"在接下来七天内":"within the next seven days");
 var dau=chot==="B"
  ?(zh?"论对的迹象："+moc+"，对方还没拿出上面所说的文书"+(pct!==null&&pct>=50?"，或投入仍超过你积蓄的一半":"")+"，那么守住方案B的钱是对的。论错的迹象："+moc+"，对方拿齐文书、改选条件都满足，那时老师改选方案A，你不要硬守方案B。"
    :"Sign the reading is right: "+moc+", the other side has not produced the papers above"+(pct!==null&&pct>=50?", or the contribution still exceeds half of your savings":"")+"; holding the money on option B is right. Sign the reading is wrong: "+moc+", the other side produces full papers and every switching condition is met; then the teacher switches to option A, do not cling to option B.")
  :(zh?"论对的迹象："+moc+"，对方拿出写明金额、期限、分红和停下条件的文书，你的预备金也如所算的那样完好。论错的迹象："+moc+"文书仍只是口头、金额被要求增加，或期限被提前催逼；那时你停下来告诉老师，不要急着签。"
    :"Sign the reading is right: "+moc+", the other side produces papers stating the amount, term, share and stopping condition, and your reserve stays intact as reckoned. Sign the reading is wrong: "+moc+" the papers are still only spoken words, the amount is pushed up, or the deadline is forced earlier; then stop and tell the teacher, do not sign in haste.");
 var viec=zh?"<p>你"+moc+"要做的事：向对方要一份写明投入金额"+(chia?"、分红"+fmtL(chia)+"万/月"+(chiaTu?"（从"+chiaTu+"起）":""):"")+"、期限和停下或退出条件的文书；自己重算投入后剩下的钱；这些没齐之前，你在期限前回复守方案"+chot+"，不转钱。</p>"
  :"<p>What you do "+moc+": ask the other side for a written statement of the contribution"+(chia?", the share of "+fmtL(chia)+" million a month"+(chiaTu?" from "+chiaTu:""):"")+", the term and the stopping or exit condition; reckon again what remains after contributing; until all that is in hand, reply before the deadline that you hold option "+chot+", and transfer no money.</p>";
 var hoi=zh?"<p>老师问你："+moc+"，什么让你最难对对方"+(chot==="B"?"说守住钱的话":"把文书核仔细")+"？</p>"
  :"<p>The teacher asks you: "+moc+", what makes it hardest to "+(chot==="B"?"say you are holding the money":"check the papers carefully")+" with the other side?</p>";
 return (mode==="checkin"||mode==="nhatky"?(zh?"<p>老师就在这台机器上、根据你刚写的那一行来论，那一行不发送到任何地方。</p>":"<p>The teacher reads right on this device from the line you just wrote; that line is sent nowhere.</p>"):"")
  +(zh?"<p><b>老师定下：你先选方案"+chot+"。</b>":"<p><b>The teacher settles it: choose option "+chot+" first.</b>")+tinh+(zh?" 老师这样定，因为":" The teacher settles it this way because ")+lyDo+(zh?"。":" . ")+doi+"</p>"
  +"<p>"+dau+"</p>"+viec+hoi;}
function keChoConLang1443(text,ten){var t=String(text||"").trim();if(!t)return"";var zh=zh1443();var s=t.toLowerCase();
 function so(re){var m=s.match(re);return m?parseFloat(m[1].replace(",",".")):null;}
 var danh,phiA,phiB,han,luong,chi,ab;
 if(zh){danh=so(/(?:存了?|积蓄|手头有|现有)[^。]{0,16}?([\d.,]+)\s*万/);
  var iA=s.search(/a\s*方案|方案\s*a|路线\s*a/),iB=s.search(/b\s*方案|方案\s*b|路线\s*b/);ab=iA>=0&&iB>=0;
  function phi(seg){if(!seg)return null;var tong=0,found=false;var ms=seg.match(/([\d.,]+)\s*万\s*(?:元)?\s*(?:\/\s*月|每月)?/g);if(ms)ms.forEach(function(x){tong+=parseFloat(x.match(/([\d.,]+)/)[1].replace(",","."));found=true;});
   var ys=seg.match(/每月\s*([\d.,]+)\s*元/g);if(ys)ys.forEach(function(x){tong+=parseFloat(x.match(/([\d.,]+)/)[1].replace(",","."))/10000;found=true;});
   return found?tong:null;}/*kiemKhach1222-1443b*/
  phiA=ab?phi(s.slice(iA,iB>iA?iB:undefined)):null;phiB=ab?phi(s.slice(iB,iA>iB?iA:undefined)):null;
  luong=so(/(?:工资|月薪)[^0-9]{0,12}([\d.,]+)\s*万/);chi=so(/固定支出[^0-9]{0,12}([\d.,]+)\s*万/);
  var hm=s.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/)||s.match(/(?:期限|答复|截止|之前)[^。]{0,24}?(\d{1,2}\/\d{1,2}\/\d{4})/);han=hm?(hm[3]?hm[3]+"/"+hm[2]+"/"+hm[1]:hm[1]):null;}
 else{danh=so(/(?:saved|savings of|have set aside|have)\s*([\d.,]+)\s*million/);
  var jA=s.search(/(option|path)\s*a/),jB=s.search(/(option|path)\s*b/);ab=jA>=0&&jB>=0;
  function phiEn(seg){if(!seg)return null;var ms=seg.match(/([\d.,]+)\s*million/g);if(!ms)return null;var tong=0;ms.forEach(function(x){tong+=parseFloat(x.match(/([\d.,]+)/)[1].replace(",","."));});return tong;}/*kiemKhach1222-1443b*/
  phiA=ab?phiEn(s.slice(jA,jB>jA?jB:undefined)):null;phiB=ab?phiEn(s.slice(jB,jA>jB?jA:undefined)):null;
  luong=so(/salary[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);chi=so(/fixed costs?[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);
  var hm2=s.match(/(?:answer due|deadline|reply by|before)[^.]{0,24}?(\d{1,2}\/\d{1,2}\/\d{4})/);han=hm2?hm2[1]:null;}
 /*hieuConLacDe2106: only discuss fees/finance when the parent asked about it*/
 var _fin2106=zh?/学费|费用|私立|公立|转学|家教|工资|积蓄|万元/.test(s):/tuition|school fee|monthly fee|private school|public school|change schools|changing schools|tutor|salary|savings|million/.test(s);
 if(!_fin2106){
  if(zh?/不敢发言|害羞|自信|课堂发言|不敢说话/.test(s):/shy|confiden|speaking in class|speak in class|speaking up|afraid to speak/.test(s))
   return zh?"<p>关于"+esc(ten)+"你刚说的事：孩子不敢在课堂发言，多半不是孩子不行，而是怕当众说错。老师劝你先让孩子在安全的小场合慢慢开口、一点点建立自信，不要在孩子还没准备好时硬逼孩子发言。</p><p>接下来七天你这样做：每晚问孩子一个关于学校生活的简单问题，听孩子把话说完，中途不纠正；具体夸孩子刚说清楚的那一点，再和孩子一起练一句明天能在课堂上说的短句。你也可以请老师先叫孩子回答已经准备好的问题。</p><p>走对方向的迹象：两周内孩子在家愿意说得更多，敢和熟人说话，或在有把握的问题上举手。需要换方法的迹象：孩子越来越怕上学、哭闹或长期睡不好，那时你停下催促，私下和老师商量更轻柔的办法。</p><p>老师问你：孩子在家说话自在吗，还是只有站在全班面前才紧张？</p>"
    :"<p>About "+esc(ten)+" and what you just told: a child who is shy about speaking in class is usually not lacking ability, but afraid of saying the wrong thing in front of everyone. Help your child grow confident through small, safe chances to speak first; do not force speaking before your child is ready.</p><p>What you do in the next seven days: each evening ask one easy question about the school day and let your child finish without correcting mid-sentence; praise exactly what your child said clearly, then practise together one short sentence your child can say in class tomorrow. You can also ask the teacher to call on your child for a question already prepared.</p><p>Sign it is working: within two weeks your child talks more at home, dares to speak with familiar people, or raises a hand for a question they feel sure of. Sign to change approach: your child fears school more, cries, or cannot sleep for long; then stop pushing and talk privately with the teacher about a gentler way.</p><p>The teacher asks you: does your child speak freely at home, or only freeze in front of the class?</p>";
  if(ab)
   return zh?"<p><b>老师定下：先为"+esc(ten)+"试方案A七天，再用孩子真实的反应回看。</b>每天记一行：孩子是否更开心、睡得香、愿意做这件事。七天后孩子仍害怕或事情没进展，就换方案B，不要自责。</p><p>论对的迹象：七天内方案A让孩子有看得见的进步，节奏也稳。论错的迹象：七天过去孩子仍紧张或事情停滞，那时方案B是老师劝你走的路。</p><p>你今天就做的事：选方案A最小的一步，今天就和孩子一起做完。</p>"
    :"<p><b>The teacher settles it: try option A first for "+esc(ten)+" for seven days, then judge by your child's real response.</b> Write one line each day: is your child happier, sleeping well, and willing to do it? If after seven days your child is still afraid or nothing moves, switch to option B without blaming yourself.</p><p>Sign the reading is right: within seven days option A gives your child a visible result and a steady rhythm. Sign it is wrong: seven days pass and your child stays tense or things stand still; then option B is the path the teacher advises.</p><p>What you do today: choose the smallest step of option A and do it with your child today.</p>";
  return zh?"<p>关于"+esc(ten)+"你刚说的事：老师听清了这件事，你还不用马上做大决定。接下来七天和孩子一起做一件小而能验证的事，记下孩子的反应，再用真实情况回看，然后才换方法。</p><p>走对方向的迹象：孩子更配合、睡得香，你担心的事看得见地变轻。需要换方法的迹象：孩子更紧张、害怕，或事情更重，那时你停下现在的做法，把情况说得更清楚，老师再陪你重新算。</p>"
    :"<p>About "+esc(ten)+" and what you just told: the teacher has heard that matter, and you do not need a big decision yet. Over the next seven days do one small, checkable thing with your child, note how your child responds, then judge by real life before changing approach.</p><p>Sign it is working: your child cooperates more, sleeps well, and the worry visibly lightens. Sign to change approach: your child grows more tense or afraid, or the matter gets heavier; then stop the current way and tell the teacher more clearly so we can reckon again together.</p>";
 }
 if(!ab)return zh?"<p>关于"+esc(ten)+"这件事：先不要转学、不要交大额费用，直到你看清退费条件、孩子也试过新环境；写下每月费用、答复期限和停下来的条件，再做决定。</p>"
  :"<p>About "+esc(ten)+": do not change schools or pay a large fee yet, until you have seen the refund terms clearly and your child has tried the new place; write down the monthly fee, the reply deadline and the stopping condition, then decide.</p>";
 var tinh="",chot="B",lyDo=zh?"老师先为孩子守稳节奏，换学习环境对孩子是大事":"the teacher keeps a steady rhythm for your child first; changing schools is a big thing for a child";
 if(danh&&phiA){var thangDu=danh/phiA;
  tinh=zh?" 你存了"+fmtL(danh)+"万，方案A每月花"+fmtL(phiA)+"万"+(phiB?"，方案B每月花"+fmtL(phiB)+"万，相差"+fmtL(phiA-phiB)+"万/月，即一年"+fmtL((phiA-phiB)*12)+"万":"")+"，你的积蓄够约"+fmtL(thangDu)+"个月方案A。"
   :" You have saved "+fmtL(danh)+" million; option A costs "+fmtL(phiA)+" million a month"+(phiB?", option B costs "+fmtL(phiB)+" million a month, a difference of "+fmtL(phiA-phiB)+" million a month, "+fmtL((phiA-phiB)*12)+" million a year":"")+"; your savings cover about "+fmtL(thangDu)+" months of option A.";
  if(luong&&chi)tinh+=zh?" 工资"+fmtL(luong)+"万/月减固定支出"+fmtL(chi)+"万还剩"+fmtL(luong-chi)+"万，走方案A每月余"+fmtL(luong-chi-phiA)+"万"+(phiB?"，走方案B每月余"+fmtL(luong-chi-phiB)+"万":"")+"（未算其他支出）。"
   :" Salary "+fmtL(luong)+" million a month minus fixed costs "+fmtL(chi)+" million leaves "+fmtL(luong-chi)+" million; option A leaves "+fmtL(luong-chi-phiA)+" million a month"+(phiB?", option B leaves "+fmtL(luong-chi-phiB)+" million a month":"")+" before other costs.";
  if(danh>=phiA*24){chot="A";lyDo=zh?"你的积蓄够两年方案A，孩子不会因费用中途转学":"your savings cover two years of option A, so your child will not have to change schools mid-way over fees";}
  else{chot="B";lyDo=zh?"你的积蓄不够两年方案A，孩子容易因费用中途转学，那比学校好一点更沉重":"your savings do not cover two years of option A; a mid-way change of school over fees would weigh more than a slightly better school";}
 }else if(phiA&&phiB){tinh=zh?" 方案A每月花"+fmtL(phiA)+"万，方案B每月花"+fmtL(phiB)+"万，相差"+fmtL(phiA-phiB)+"万/月，即一年"+fmtL((phiA-phiB)*12)+"万。"
  :" Option A costs "+fmtL(phiA)+" million a month, option B "+fmtL(phiB)+" million a month, a difference of "+fmtL(phiA-phiB)+" million a month, "+fmtL((phiA-phiB)*12)+" million a year.";
  lyDo=zh?"你还没说积蓄多少，老师算不了孩子能走方案A多久":"you have not told your savings yet, so the teacher cannot reckon how long option A can run";}
 var doi=chot==="B"?(zh?"只有当新学校写明至少十二个月费用不变、退学退费条件，且孩子试学后仍开心、睡得香，老师才改选方案A。":"The teacher switches to option A only when the new school states in writing a fee fixed for at least twelve months and refund terms if your child leaves, and your child tries it and stays happy and sleeps well.")
  :(zh?"若费用被要求上涨、没有退费条件，或孩子试学后怕上学、长期失眠，老师立刻改选方案B。":"The teacher switches back to option B at once if the fee is pushed up, there are no refund terms, or your child tries it and fears school or cannot sleep for long.");
 var moc=han?(zh?"在"+han+"期限前":"before the "+han+" deadline"):(zh?"在接下来七天内":"within the next seven days");
 var dau=chot==="B"
  ?(zh?"论对的迹象："+moc+"，方案A一方还没写明至少十二个月费用不变和退费条件，或孩子试学还不开心、睡不香，那么守方案B是对的。论错的迹象："+moc+"，方案A一方拿齐费用与退费文书，孩子试学仍开心、睡得香，那时老师改选方案A，你不要硬守方案B。"
    :"Sign the reading is right: "+moc+", the option A side has not stated a twelve-month fixed fee and refund terms in writing, or your child did not enjoy the trial or sleep well; holding option B is right. Sign the reading is wrong: "+moc+", the option A side produces the fee and refund papers and your child stays happy and sleeps well; then the teacher switches to option A, do not cling to option B.")
  :(zh?"论对的迹象："+moc+"，方案A一方拿出写明每月费用、期限和退费条件的文书，孩子参观或试学仍开心。论错的迹象："+moc+"费用仍只是口头、被催一次交一整年，或孩子一提新学校就怕、哭、失眠；那时你停下来告诉老师，不要急着交表。"
    :"Sign the reading is right: "+moc+", the option A side produces papers stating the monthly fee, the term and refund terms, and your child stays happy on a visit or trial. Sign the reading is wrong: "+moc+" the fee is still only spoken words, you are pressed to pay a whole year at once, or your child fears, cries or cannot sleep at the mention of the new place; then stop and tell the teacher, do not rush the application.");
 var viec=zh?"<p>你"+moc+"要做的事：向方案A一方要写明每月费用、保费期限和退费条件的文书；带"+esc(ten)+"参观或试学一节；把两条路每月剩下的钱重算一遍；这些没齐之前，你守方案"+chot+"，不交表。</p><p>老师问你："+moc+"，什么让你最难开口说守方案"+chot+"？</p>"
  :"<p>What you do "+moc+": ask the option A side for a written statement of the monthly fee, how long it is held, and refund terms; take "+esc(ten)+" for a visit or a trial session; reckon again what remains each month on both paths; until all that is in hand, hold option "+chot+" and do not submit the application.</p><p>The teacher asks you: "+moc+", what makes it hardest to say you are holding option "+chot+"?</p>";
 return (zh?"<p><b>老师定下：你先为"+esc(ten)+"选方案"+chot+"。</b>":"<p><b>The teacher settles it: choose option "+chot+" first for "+esc(ten)+".</b>")+tinh+(zh?" 老师这样定，因为":" The teacher settles it this way because ")+lyDo+(zh?"。":" . ")+doi+"</p><p>"+dau+"</p>"+viec;}
function hocNuoiLang1443(y){var tuoi=vnYear1400()-y;var zh=zh1443();var hoc,nuoi;
 if(tuoi<6){hoc=zh?"这个年纪孩子在玩耍、听故事和模仿大人中学习；不要催孩子早学认字，每晚陪孩子读故事，夸孩子刚做到的具体事":"at this age your child learns through play, stories and copying grown-ups; do not push early letter study, read together each evening and praise the exact thing your child just managed";
  nuoi=zh?"保持吃睡规律，让孩子在户外玩，答应的事要做到":"keep meals and sleep regular, let your child play outdoors, and keep every promise you make";}
 else if(tuoi<12){hoc=zh?"这个年纪孩子需要每天一点点的学习节奏、被夸到具体事上、和真实的朋友玩；拿孩子和别人比只会让孩子收起来":"at this age your child needs a small daily study rhythm, praise for specific things, and real friends to play with; comparing your child with others only makes them close up";
  nuoi=zh?"让孩子睡够、在户外活动、固定做一件小家务，并对孩子守信":"let your child sleep enough, move outdoors, keep one small fixed chore, and keep your promises";}
 else{hoc=zh?"这个年纪孩子需要意见被尊重、自己安排学习时间，并有一门真正喜欢的科目或事去追；用和同学比分数来逼，只会让孩子离家更远":"at this age your child needs their opinions respected, to arrange their own study time, and one subject or pursuit they truly love; forcing marks by comparison with classmates only pushes them away from home";
  nuoi=zh?"先听孩子把话说完再劝，保持睡眠和手机有度，并对孩子守信":"hear your child out before advising, keep sleep and phone time in measure, and keep your promises";}
 return zh?"<p>关于学习："+hoc+"。</p><p>关于养育：老师只说气质和陪伴方式，不谈孩子的感情或钱财；"+nuoi+"。</p>"
  :"<p>About learning: "+hoc+".</p><p>About raising: the teacher speaks only of temperament and how to walk alongside, not of a child's feelings or money; "+nuoi+".</p>";}
function kiemLang1443(t){var zh=zh1443();
 var en={19:"Clear check: that year you moved home, changed school or studies, or first earned and managed money of your own. If none of those three happened, tap Not true; do not spare the teacher.",
 26:"Clear check: that year you took or left a job, signed a money commitment, or married or got engaged. If nothing like that happened, tap Not true; do not spare the teacher.",
 33:"Clear check: that year you spent a large sum worth many months of salary, changed work direction, or stood up to carry a big family matter. If nothing like that happened, tap Not true; do not spare the teacher.",
 41:"Clear check: that year you had to slow down for your own health or your parents', or rearranged home and money after a clear upheaval. If nothing like that happened, tap Not true; do not spare the teacher."};
 var zhM={19:"清楚的核对标志：那一年你搬了家、换了学校或学业，或第一次自己挣钱、自己管一笔钱。这三样都没有，就点“不属实”，不要顾及老师面子。",
 26:"清楚的核对标志：那一年你接下或辞掉一份工作、签了金钱承诺，或结婚、订婚。没有这样的事，就点“不属实”，不要顾及老师面子。",
 33:"清楚的核对标志：那一年你花了一笔相当于好几个月工资的大钱、换了工作方向，或站出来扛起家里一件大事。没有这样的事，就点“不属实”，不要顾及老师面子。",
 41:"清楚的核对标志：那一年你因自己或父母的健康不得不慢下来，或在一场清楚的变故后重新安排家和钱。没有这样的事，就点“不属实”，不要顾及老师面子。"};
 return (zh?zhM:en)[t]||(zh?"清楚的核对标志：那一年你的人生因一件具体的事明显转了向。没有这样的事，就点“不属实”，不要顾及老师面子。":"Clear check: that year your life visibly changed direction through one concrete event. If nothing like that happened, tap Not true; do not spare the teacher.");}
function tongKetLang1443(daCham,y,g,nam){var tong=0,dung=0;nam.forEach(function(n){var c=daCham[y+":"+g+":"+n];if(c!==0&&c!==1)c=daCham[y+":"+n];if(c===0||c===1){tong++;if(c===1)dung++;}});var zh=zh1443();
 if(!tong)return zh?'<p id="tong2238">你为每个年份点“属实”或“不属实”，老师就在这里总结。标记只留在这台机器上，不发送到任何地方，所以后面的论断不会因这个标记更贴合；你的真实生活仍是最准的尺子。</p>'
  :'<p id="tong2238">Tap True or Not true for each milestone year and the teacher will sum up right here. The marks stay on this device only and are sent nowhere, so later readings do not fit you better because of them; your real life is still the truest measure.</p>';
 return zh?'<p id="tong2238">到现在你已核对'+tong+'/'+nam.length+'个年份，其中'+dung+'年属实。标记只留在这台机器上，不发送到任何地方，所以后面的论断不会因这个标记更贴合；你的真实生活仍是最准的尺子，属实得少，就更信真实生活、少信老师的话。</p>'
  :'<p id="tong2238">So far you have checked '+tong+'/'+nam.length+' milestone years, '+dung+' of them true. The marks stay on this device only and are sent nowhere, so later readings do not fit you better because of them; your real life is still the truest measure, and if few ring true, trust your real life over the teacher\u2019s words.</p>';}
function errLang1443(kind,extra){var zh=zh1443();
 if(kind==="ns")return zh?"请填写1920年到今年之间的出生年份。未来的出生年份老师还看不了。":"Please enter a birth year from 1920 to this year. A birth year in the future cannot be read yet.";
 if(kind==="gioi")return zh?"请选择男或女，男女的流年星不同。":"Please choose Male or Female; the year star differs for men and women.";
 if(kind==="be")return zh?"请填写孩子"+extra+"年到今年之间的出生年份。还没出生的孩子老师还看不了。":"Please enter your child's birth year from "+extra+" to this year. A child not yet born cannot be read yet.";
 if(kind==="homNs")return zh?"你填的出生年份不对。请填1920年到今年之间的年份，或留空也可以看。":"The birth year you entered is not right. Enter a year from 1920 to this year, or leave it empty and still read.";
 return "";}
function vanLang1443(){var ke=keGate2158("van");if(ke===null)return;var y=namSinh("ns"),g=gioiTinh();var zh=zh1443();
 if(!y||!g){showErr((!y?errLang1443("ns")+" ":"")+(!g?errLang1443("gioi"):""),!y?"ns":"name:gioi");
  if(!y&&!g)document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});return;}
 if(y>2009){show("kq",zh?'<p>这个出生年份是孩子的。老师在<a href="tu-vi-cho-con.html">读懂你的孩子</a>里看孩子，请到那边填孩子的名字。</p>':'<p>That birth year belongs to a child. The teacher reads children under <a href="tu-vi-cho-con.html">Understanding your child</a>; go there and enter your child\u2019s name.</p>');return;}
 var t=tuoiMu(y),sao=saoL(y,2027,g==="nu"),kl=kimLau(t),tt=tamTai(y,2027);
 var than=zh?"<h2>你的2027年</h2><p>你属"+ccL(y)+"，命属"+menhL(y)+"。2027年你虚岁"+t+"岁，流年星是"+sao+"（这个名字你不用记，老师只用它看这一年的节奏）。</p>"
   :"<h2>Your year 2027</h2><p>You are "+ccL(y)+", of the "+menhL(y)+" element. In 2027 you are "+t+" by the traditional count that includes your birth year, and your year star is "+sao+" (a name you need not remember; the teacher uses it only to judge the year's rhythm).</p>";
 than+=kl?(zh?"<p>今年你犯金楼。婚嫁、建房要格外慎重，或借年岁，或等更从容的一年。</p>":"<p>This year you meet Kim Lau. For weddings and building a house, weigh carefully, borrow another age, or wait for a calmer year.</p>")
   :(zh?"<p>今年你不犯金楼。老师不会只凭这一条催你做大事；你的具体事仍看下面的钱和文书。</p>":"<p>This year you do not meet Kim Lau. The teacher will not use this sign alone to push you into a big matter; your own affair is still judged by the money and papers below.</p>");
 than+=tt?(zh?"<p>2027年在你年龄的三灾三年之内。老师劝你守稳节奏：不急着扩张、不大额借出、出行小心、保持健康平稳。</p>":"<p>2027 falls inside the three Tam Tai years of your age. The teacher advises a steady rhythm: do not rush to expand, do not lend large sums, travel carefully, keep your health even.</p>")
   :(zh?"<p>2027年你不犯三灾。老师也不会只凭这一条催你前进；依据和文书清楚的事就做，还模糊的事就再等迹象。</p>":"<p>In 2027 you do not meet Tam Tai. The teacher will not use this sign alone to push you forward either; do what has clear grounds and papers, and let what is still hazy wait for more signs.</p>");
 than+=ke+(ke?(zh?"<p>2027年的节点老师系在你上面说的事上：文书和改选条件没齐之前不转钱，哪怕你的年运不差。</p>":"<p>The teacher ties the 2027 milestone to the matter you told above: until the papers and switching conditions are complete, transfer no money, even if your year sign is not bad.</p>")
   :(zh?"<p>老师建议的节点：年初三个月守钱守力，年中回看未完的事，年末再算下一件大事。</p>":"<p>The milestone the teacher suggests: the first three months keep your money and strength, mid-year review what is unfinished, and only at year's end reckon the next big matter.</p>"));
 show("kq",khung(zh?"新年将近，你想先知道路怎么走，心里少些摇晃，老师懂。":"A new year is coming and you want to know the road ahead so your heart sways less; the teacher understands.",than));}
function choConLang1443(){var ten=(document.getElementById("ten").value.trim()||(zh1443()?"孩子":"your child")).slice(0,40);
 var ke=keGate2218(ten);if(ke===null)return;var y=namSinh("ns"),tu=vnYear1400()-16;var zh=zh1443();
 if(!y||y<tu){showErr(errLang1443("be",tu),"ns");return;}
 var khi=(zh?{"Kim":"清楚、喜欢规矩、适合细致的事","Thủy":"敏感、想象力丰富、在听和讲故事中学习","Hỏa":"敏捷、热情、需要活动来释放精力","Thổ":"沉稳、坚韧、有规律时学得好","Mộc":"爱探索、心地善良、在真实体验中学习"}
   :{"Kim":"clear and fond of order, suited to careful, detailed work","Thủy":"sensitive and full of imagination, learning by listening and stories","Hỏa":"quick and warm, needing movement to spend energy","Thổ":"slow and steady, enduring, learning well with a regular rhythm","Mộc":"eager to explore, kind-hearted, learning through real experience"})[menhNam(y)];
 var than=zh?"<h2>关于"+esc(ten)+"</h2><p>"+esc(ten)+"属"+ccL(y)+"，命属"+menhL(y)+"。孩子最突出的气质是"+khi+"。</p>"
   :"<h2>About "+esc(ten)+"</h2><p>"+esc(ten)+" is "+ccL(y)+", of the "+menhL(y)+" element. Your child's strongest temperament is "+khi+".</p>";
 than+=hocNuoiLang1443(y)+ke+(zh?"<p>近的节点：接下来一个月，选一个小习惯每天和孩子一起做，再看孩子有什么变化。</p>":"<p>A near milestone: over the next month, choose one small habit to do with your child every day, then watch how your child changes.</p>");
 show("kq",khung(zh?"做父母的，都想早点读懂孩子，好用对的方式去爱。":"Every parent wants to understand their child early, to love in the right way.",than));}
function homNayLang1443(){var ke=keGate2158("hom");if(ke===null)return;var y=namSinh("ns");var zh=zh1443();
 var raw=document.getElementById("ns").value.trim();
 if(raw&&!y){showErr(errLang1443("homNs"),"ns");return;}
 var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));
 var am=solar2lunar(now.getDate(),now.getMonth()+1,now.getFullYear());
 var day=jd(now.getDate(),now.getMonth()+1,now.getFullYear());
 var be=!!y&&vnYear1400()-y<18;
 var nen,kieng;
 if(zh){nen=be?["见亲人、说和气话","学一小件事、读几页书","整理学习角、丢掉不用的东西","轻轻散步、在户外玩一会儿","比平常早睡"]:["见亲人、说和气话","办已准备好的文书","整理工作角、丢掉不用的东西","学一小件事、读几页书","轻轻散步、比平常早睡"];
  kieng=be?["对家里人说重话","连续多夜熬夜","不吃正餐、用甜饮料代替水","生气时立刻做决定"]:["怒气中决定大事","没弄清依据就借钱","对家里人说重话","连续多夜熬夜"];}
 else{nen=be?["meet family and speak kindly","learn one small thing, read a few pages","tidy your study corner, let go of what you do not use","walk gently, play outdoors a while","sleep earlier than usual"]:["meet family and speak kindly","do the paperwork you have prepared well","tidy your work corner, let go of what you do not use","learn one small thing, read a few pages","walk gently, sleep earlier than usual"];
  kieng=be?["speak harshly to family","stay up late many nights running","skip meals, drink sweet drinks instead of water","decide at once while angry"]:["decide a big matter while angry","lend money without clear grounds","speak harshly to family","stay up late many nights running"];}
 var i=Math.abs(day)%nen.length,j=Math.abs(day+2)%kieng.length;
 var chi=((day+1)%12+12)%12;var gioList=HOANGDAO[chi%6].map(function(k){return (zh?CHI_ZH[k]+"时（"+GIO[k][1]+"点）":CHI_EN[k]+" hour ("+GIO[k][1]+")");}).join(zh?"、":", ");
 var than=zh?"<h2>你的今天</h2><p>今天是"+now.getDate()+"/"+(now.getMonth()+1)+"/"+now.getFullYear()+"，即农历"+am.m+"月"+am.d+"日"+(am.leap?"（闰月）":"")+"。</p><p>今天的吉时："+gioList+"。重要的事安排在这些时辰，心里更安。</p>"
   :"<h2>Your day today</h2><p>Today is "+now.getDate()+"/"+(now.getMonth()+1)+"/"+now.getFullYear()+", the "+am.d+" of lunar month "+am.m+(am.leap?" (leap month)":"")+".</p><p>Good hours today: "+gioList+". Place important matters in these hours and your heart sits calmer.</p>";
 if(y)than+=zh?"<p>你属"+ccL(y)+"，命属"+menhL(y)+"。</p>":"<p>You are "+ccL(y)+", of the "+menhL(y)+" element.</p>";
 than+=ke?(zh?"<p>今天宜做：核对你下面说的事的文书和金额，先不签、不转钱。今天宜避：在文书还只是口头时决定大事。</p>":"<p>Do today: check the papers and amounts of the matter you told below; do not sign or transfer money yet. Avoid today: deciding a big matter while the papers are still only spoken words.</p>")
   :(zh?"<p>今天宜做："+nen[i]+"。今天宜避："+kieng[j]+"。</p>":"<p>Do today: "+nen[i]+". Avoid today: "+kieng[j]+".</p>");
 than+=ke+(zh?"<p>今晚问自己：今天宜做的事，我做到了吗。只一件小事也够了。</p>":"<p>At day's end ask yourself: did I do the thing worth doing today? One small thing is enough.</p>");
 show("kq",khung(y?(zh?"你属"+ccL(y)+"，今天老师专为你的年龄看这一天的节奏。":"You are "+ccL(y)+"; today the teacher reads the day's rhythm for your age in particular.")
   :(zh?"每天睁开眼，你想知道今天往哪个方向走，心里才轻。":"Each morning you open your eyes wanting to know which way to walk today, so your heart feels light."),than));}
function ungNghiemLang1443(){var ke=keGate2238();if(ke===null)return;var y=namSinh("ns"),g=gioiTinh();var zh=zh1443();
 if(!y||!g){showErr((!y?errLang1443("ns")+" ":"")+(!g?errLang1443("gioi"):""),!y?"ns":"name:gioi");
  if(!y&&!g)document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});return;}
 var namNay=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"})).getFullYear();
 var nam=[y+18,y+25,y+32,y+40].filter(function(n){return n<=namNay;});
 if(!nam.length){show("kq",zh?"<p>你还年轻，还没到第一个可核对的年份。等你过了十八岁老师再约，那时核对才有真实生活可比。</p>":"<p>You are still young, not yet at the first milestone year to check. The teacher will meet you after eighteen, when the check has real life to compare against.</p>");return;}
 var html=zh?"<h2>核对已经活过的年份</h2><p>老师为每个节点年份给出判断。你按真实生活点“属实”或“不属实”。你点的标记只留在这台机器上供你重开查看，老师不发送到任何地方。</p>"
   :"<h2>Checking the years you have lived</h2><p>The teacher gives a reading for each milestone year. Tap True or Not true by your real life. Your marks stay on this device only, for you to reopen; the teacher sends them nowhere.</p>";
 html+=ke;
 var daCham={};try{daCham=JSON.parse(localStorage.getItem("dhtl_ung_nghiem")||"{}");if(!daCham||typeof daCham!=="object"||Array.isArray(daCham))daCham={};}catch(e){daCham={};}
 nam.forEach(function(n){var t=n-y+1;
  var dauEn=kimLau(t)?({19:"that year home and money matters easily tangled, and any large sum needed careful reckoning",26:"that year house, wedding or a large sum easily made you weigh long",33:"that year family burdens and money easily piled up at once, and you had to reckon carefully before committing to a large sum",41:"that year family, a loved one's health or money easily needed you to step in, and careful reckoning was called for"}[t]||"that year house, wedding or money matters easily needed careful reckoning")
   :(tamTai(y,n)?"that year easily brought change: a job move, a move of home, or unexpected expense":"that year your rhythm was fairly even, with something new opening");
  var dauZh=kimLau(t)?({19:"那一年家事和钱容易缠在一起，大额支出都要仔细算",26:"那一年房子、婚嫁或一笔大钱容易让你考虑很久",33:"那一年家庭负担和钱容易一齐压来，大额承诺前必须仔细算",41:"那一年家事、亲人健康或钱容易需要你站出来，要仔细算"}[t]||"那一年房子、婚嫁或钱容易要仔细算")
   :(tamTai(y,n)?"那一年容易有变动：换工作、搬家，或意外开支":"那一年节奏比较平稳，有新的事打开");
  var mocEn={19:"The year you stepped out from under the family roof; the teacher sees a move of home, a change of studies, or first managing money yourself.",26:"The year you built your working foundation; the teacher sees a work decision whose effects ran many years on.",33:"The year you carried family and outside work at once; the teacher sees a large expense or a change of work direction.",41:"The year you looked back at the road; the teacher sees health, or your parents, reminding you to slow down and rearrange."}[t]||"That year the teacher sees a clear change of direction in your life.";
  var mocZh={19:"你走出家庭庇护的那一年，老师看到搬家、换学业，或第一次自己管钱的迹象。",26:"你打下职业根基的那一年，老师看到一个影响延续多年的工作决定。",33:"你同时扛起家事和外事的那一年，老师看到一笔大开支或一次工作转向。",41:"你回望来路的那一年，老师看到健康或父母提醒你慢下来、重新安排。"}[t]||"那一年老师看到你人生一个清楚的转向。";
  var chon=daCham[y+":"+g+":"+n];if(chon!==0&&chon!==1)chon=daCham[y+":"+n];
  var st1=chon===1?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"';
  var st0=chon===0?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"';
  html+='<div class="card"><p><strong>'+(zh?n+"年":"Year "+n)+'</strong> ('+(zh?"虚岁"+t+"岁，流年星"+saoL(y,n,g==="nu")+"——那一年的专名，你不用记":"traditional age "+t+", year star "+saoL(y,n,g==="nu")+" — that year's own name, which you need not remember")+'): '+(zh?"老师看到":"the teacher sees ")+(zh?dauZh:dauEn)+(zh?"。":" . ")+(zh?mocZh:mocEn)+" "+kiemLang1443(t)+'</p><p><button type="button" class="btn2"'+st1+' onclick="dot12.cham('+y+','+n+',1,this,\''+g+'\')">'+(zh?"与我的生活属实 · 不扣点":"True to my life · No points taken")+'</button> <button type="button" class="btn2"'+st0+' onclick="dot12.cham('+y+','+n+',0,this,\''+g+'\')">'+(zh?"不属实 · 不扣点":"Not true · No points taken")+'</button></p><p class="cham" aria-live="polite">'+(chon===1?(zh?"老师已记下："+n+"年与你的生活属实。":"The teacher has noted: "+n+" is true to your life."):chon===0?(zh?"老师已记下："+n+"年不属实，这个标记只留在你的机器上，老师不发送到任何地方。":"The teacher has noted: "+n+" is not true; this mark stays on your device only and the teacher sends it nowhere."):"")+'</p></div>';});
 html+=tongKetLang1443(daCham,y,g,nam);
 html+='<p><button type="button" class="btn2" onclick="dot12.xoaUngNghiem(this)">'+(zh?"删除这台机器上的核对标记":"Delete the check marks on this device")+'</button></p>';
 show("kq",khung(zh?"论断只有能和你已活过的真实生活核对，才值得相信。":"A reading is worth trusting only when it can be checked against the real life you have lived.",html));}
function xoaUngLang1443(btn){var zh=zh1443();
 if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent=zh?"你确定吗？再点一次彻底删除":"Are you sure? Tap again to delete for good";
  setTimeout(function(){btn.dataset.sure="";btn.textContent=zh?"删除这台机器上的核对标记":"Delete the check marks on this device";},12000);return;}
 var ok=true;try{localStorage.removeItem("dhtl_ung_nghiem");if(localStorage.getItem("dhtl_ung_nghiem")!=null)ok=false;}catch(e){ok=false;}
 show("kq",ok?(zh?"<p>老师已删除你机器上的核对标记。想再核对，点“核对”按钮。</p>":"<p>The teacher has deleted the check marks on your device. To check again, tap the check button.</p>")
  :(zh?'<p style="color:#B3261E;font-weight:700">老师还删不了这台机器上的核对标记。请过几分钟再试。</p>':'<p style="color:#B3261E;font-weight:700">The teacher could not delete the check marks on this device yet. Please try again in a few minutes.</p>'));}
function chamLang1443(y,n,dung,btn,g){g=(g==="nu")?"nu":"nam";var zh=zh1443();
 var k="dhtl_ung_nghiem",o={},luuOk=true;
 try{o=JSON.parse(localStorage.getItem(k)||"{}");if(!o||typeof o!=="object"||Array.isArray(o))o={};}catch(e){o={};}
 o[y+":"+g+":"+n]=dung;delete o[y+":"+n];
 try{localStorage.setItem(k,JSON.stringify(o));if(localStorage.getItem(k)==null)luuOk=false;}catch(e){luuOk=false;}
 var khoa=Object.keys(o).filter(function(x){return x.indexOf(y+":"+g+":")===0&&(o[x]===0||o[x]===1);});
 var tong=khoa.length,dc=khoa.filter(function(x){return o[x]===1;}).length;
 var bs=btn.closest(".card").querySelectorAll(".btn2");
 bs.forEach(function(b){b.style.outline="";b.style.background="";b.style.color="";b.setAttribute("aria-pressed","false");});
 btn.style.outline="3px solid #A33E22";btn.style.background="#A33E22";btn.style.color="#fff";btn.setAttribute("aria-pressed","true");
 btn.closest(".card").querySelector(".cham").textContent=(dung?(zh?"老师记下："+n+"年与你的生活属实。":"The teacher notes: "+n+" is true to your life.")
   :(zh?"老师记下："+n+"年不属实，这个标记只留在你的机器上，老师不发送到任何地方。":"The teacher notes: "+n+" is not true; this mark stays on your device only and the teacher sends it nowhere."))
  +(luuOk?(zh?" 到现在你已核对"+tong+"年，其中"+dc+"年属实。":" So far you have checked "+tong+" years, "+dc+" of them true.")
   :(zh?" 这台机器不让老师保留这个标记，关掉页面就会消失，请过几分钟再试。":" This device is not letting the teacher keep this mark; closing the page loses it, please try again in a few minutes."));
 var tg=document.getElementById("tong2238");
 if(tg)tg.textContent=zh?"到现在你已核对"+tong+"个节点年份，其中"+dc+"年属实。标记只留在这台机器上，不发送到任何地方，所以后面的论断不会因这个标记更贴合；你的真实生活仍是最准的尺子，属实得少，就更信真实生活、少信老师的话。"
  :"So far you have checked "+tong+" milestone years, "+dc+" of them true. The marks stay on this device only and are sent nowhere, so later readings do not fit you better because of them; your real life is still the truest measure, and if few ring true, trust your real life over the teacher\u2019s words.";}
function checkinZh1443(){var ghiChu=(document.getElementById("ghiChu")||{}).value||"";
 var m=document.querySelector('input[name="cam"]:checked');
 if(!m){showErr("请选择你此刻的感受。");return;}
 var lichSu="";try{var k="dhtl_checkin";var a=JSON.parse(localStorage.getItem(k)||"[]");if(!Array.isArray(a))a=[];
  a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3;});
  var hom=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));
  var homStr=hom.getFullYear()+"-"+String(hom.getMonth()+1).padStart(2,"0")+"-"+String(hom.getDate()).padStart(2,"0");
  a=a.filter(function(x){return x.d!==homStr;});
  var note=ghiChu.trim();if(note.length>200){note=note.slice(0,197);var sp=note.lastIndexOf(" ");if(sp>120)note=note.slice(0,sp);note=note.replace(/[.,;]+$/,"")+"…";}
  a.push({d:homStr,m:m.value,n:note});a=a.slice(-90);localStorage.setItem(k,JSON.stringify(a));
  var tenCam={vui:"开心",yen:"平静",lo:"担忧",buon:"难过",met:"疲惫"};
  lichSu='<p style="color:#173831;font-weight:600">你最近的日子：'+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||esc(x.m))+(x.n?" — "+esc(String(x.n).replace(/\.+$/,"")):"");}).join(" · ")+'。</p><p><button type="button" class="btn2" onclick="dot12.xoaCheckin(this)">删除这台机器上的记录</button></p>';
 }catch(e){lichSu='<p style="color:#B3261E;font-weight:700">老师还存不了你今天的感受，这台机器不让保存。上面的话你仍能看，但关掉页面这一行就没了。请清掉一些旧页面数据，再记一次。</p>';}
 var loi={"vui":"你此刻心里明亮。用一件对身边人的小善事，把这份开心留住。","buon":"老师听见你的难过。你不用立刻撑起来，陪老师慢慢呼吸三轮就好。","lo":"担忧常常显得比事情本身大。写下你最怕的那件事，只处理第一个小步。","met":"你累了。今天让自己早点休息，没做完的事可以等到明天。","yen":"你心里平静，这很珍贵。保持这个节奏，今晚睡够。"}[m.value];
 var ke=keHtmlLang1443(ghiChu,"checkin");
 if(ke)loi="老师听见你刚说的事里的"+({"vui":"开心","yen":"平静","lo":"担忧","buon":"难过","met":"疲惫"}[m.value]||"感受")+"，就在下面专为那件事给你看。";
 show("kq",khung("你停下来看自己的心，这本身已经是善待自己的一步。","<p>"+loi+"</p>"+ke+lichSu+"<p>现在陪老师呼吸：吸气四拍，停两拍，呼气六拍。三轮，肩膀放松。</p><p><button type=\"button\" class=\"btn\" onclick=\"dot12.tho(this)\">陪老师呼吸三轮 · 36秒</button></p><p id=\"tho\" aria-live=\"polite\"></p>"));}
function xoaCheckinZh1443(btn){
 if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent="你确定吗？再点一次彻底删除";
  setTimeout(function(){btn.dataset.sure="";btn.textContent="删除这台机器上的记录";},12000);return;}
 var ok=true;try{localStorage.removeItem("dhtl_checkin");if(localStorage.getItem("dhtl_checkin")!=null)ok=false;}catch(e){ok=false;}
 show("kq",ok?"<p>老师已删除你机器上的感受记录。</p>":'<p style="color:#B3261E;font-weight:700">老师还删不了这台机器上的记录。请过几分钟再试。</p>');}
function thoZh1443(btn){
 if(btn.dataset.tho==="1"){(btn._thoTimers||[]).forEach(clearTimeout);btn.dataset.tho="";btn.textContent="陪老师呼吸三轮 · 36秒";
  document.getElementById("tho").textContent="老师陪你停在这里。想继续呼吸，再点这个按钮。";return;}
 btn.dataset.tho="1";btn.textContent="停止呼吸";var el=document.getElementById("tho");var vong=0;btn._thoTimers=[];
 function hen(fn,ms){btn._thoTimers.push(setTimeout(fn,ms));}
 function vongTho(){if(vong>=3){el.textContent="好了。你的心轻了一点吗？";btn.dataset.tho="";btn.textContent="陪老师呼吸三轮 · 36秒";return;}
  el.textContent="第"+(vong+1)+"轮：吸气…";hen(function(){el.textContent="第"+(vong+1)+"轮：停住…";hen(function(){el.textContent="第"+(vong+1)+"轮：慢慢呼气…";hen(function(){vong++;vongTho();},6000);},2000);},4000);}
 vongTho();}


window.dot12={
van2027:function(){if(LANG1443!=="vi")return vanLang1443();var _ke2158=keGate2158("van");if(_ke2158===null)return;var y=namSinh("ns"),g=gioiTinh();if(!y||!g){showErr((!y?"Con ghi năm sinh từ 1920 đến năm nay giúp thầy nhé. Năm sinh ở tương lai thầy chưa xem được. ":"")+(!g?"Con chọn Nam hoặc Nữ giúp thầy nhé, sao chiếu mệnh của nam và nữ khác nhau.":""),!y?"ns":"name:gioi");if(!y&&!g){document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});}return;}/*kiemKhach1255*/if(y>2009){show("kq","<p>Năm sinh này là của bé. Thầy xem cho bé ở mục <a href=\"tu-vi-cho-con.html\">Hiểu con của con</a>, con sang đó ghi tên bé giúp thầy nhé.</p>");return;}/*kiemKhach1837*/
 var t=tuoiMu(y),sao=saoHan(y,2027,g==="nu"),kl=kimLau(t),tt=tamTai(y,2027);/*kiemKhach1255*/
 var than="<h2>Năm 2027 của con</h2><p>Con tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". Năm 2027 con "+t+" tuổi mụ, tức tuổi tính cả năm sinh, sao chiếu mệnh là "+sao+" (tên gọi riêng con không cần nhớ, thầy chỉ dùng để xét nhịp năm).</p>"/*khachThuLuan0518*/
 +(kl?"<p>Năm này con phạm Kim Lâu. Việc cưới hỏi, dựng nhà, con nên cân nhắc kỹ, hoặc mượn tuổi, hoặc chờ năm khác thong thả hơn.</p>":"<p>Năm này con không phạm Kim Lâu. Thầy không lấy riêng dấu này để giục con làm việc lớn; việc cụ thể của con vẫn xét tiền và giấy tờ ở dưới.</p>"/*khachThuLuan0518*/)
 +(tt?"<p>Năm 2027 nằm trong ba năm Tam Tai của tuổi con. Thầy khuyên con giữ nhịp chắc: không vội mở rộng, không cho vay lớn, đi lại cẩn thận, giữ sức khỏe đều.</p>":"<p>Năm 2027 con không vướng Tam Tai. Thầy cũng không lấy riêng dấu này để giục con tiến; việc nào đã rõ căn cứ và giấy tờ thì làm, việc nào còn mờ thì chờ thêm dấu hiệu.</p>"/*khachThuLuan0518*/)
 +_ke2158+(_ke2158?"<p>Mốc năm 2027 thầy neo vào việc con kể ở trên: chưa đủ giấy tờ và điều kiện đổi chốt thì chưa chuyển tiền, dù dấu năm của con không xấu.</p>":"<p>Mốc thầy gợi ý: ba tháng đầu năm giữ tiền và giữ sức, giữa năm xem lại việc đang dở, cuối năm mới tính việc lớn tiếp theo.</p>");/*khachThuLuan0518*/
 show("kq",khung("Năm mới sắp tới, con muốn biết trước đường đi để lòng đỡ chông chênh, thầy hiểu.",than));},
choCon:function(){if(LANG1443!=="vi")return choConLang1443();var _ten2218=(document.getElementById("ten").value.trim()||"Bé").slice(0,40);var _ke2218=keGate2218(_ten2218);if(_ke2218===null)return;var y=namSinh("ns"),_tu1922=vnYear1400()-16;/*kiemKhach1922: moc nam be tinh tu nam Viet Nam, khong ghi cung 2010*/if(!y||y<_tu1922){showErr("Con ghi năm sinh của bé từ "+_tu1922+" đến năm nay giúp thầy nhé. Bé chưa sinh thầy chưa xem được.","ns");return;}
 var ten=(document.getElementById("ten").value.trim()||"Bé").slice(0,40);/*kiemKhach1606: ten be dai qua cat 40 ky tu, loi luan khong tran*/
 var khi={"Kim":"rõ ràng, thích quy củ, hợp việc tỉ mỉ","Thủy":"nhạy cảm, giàu tưởng tượng, học qua nghe và kể chuyện","Hỏa":"nhanh nhẹn, nhiệt tình, cần vận động để xả năng lượng","Thổ":"chậm chắc, bền bỉ, học tốt khi có nếp đều","Mộc":"ham khám phá, thương người, học qua trải nghiệm thật"}[menhNam(y)];
 var than="<h2>Về "+esc(ten)+"</h2><p>"+esc(ten)+" tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". Khí chất nổi bật của bé là "+khi+".</p>"
 +hocNuoi2218(y)
 +_ke2218
 +"<p>Mốc gần: trong một tháng tới, con chọn một thói quen nhỏ làm cùng bé mỗi ngày, rồi nhìn xem bé thay đổi ra sao.</p>";
 show("kq",khung("Làm cha mẹ, ai cũng muốn hiểu bé sớm để thương cho đúng cách.",than));},
homNay:function(){if(LANG1443!=="vi")return homNayLang1443();var _ke2158=keGate2158("hom");if(_ke2158===null)return;var y=namSinh("ns");var raw=document.getElementById("ns").value.trim();if(raw&&!y){showErr("Năm sinh con ghi chưa đúng. Con ghi năm từ 1920 đến năm nay, hoặc để trống cũng xem được nhé.","ns");return;}/*kiemKhach1837*/var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));/*kiemKhach1255: ngay hom nay theo gio Viet Nam, khong theo mui gio may khach*/var am=solar2lunar(now.getDate(),now.getMonth()+1,now.getFullYear());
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
ungNghiem:function(){if(LANG1443!=="vi")return ungNghiemLang1443();var _ke2238=keGate2238();if(_ke2238===null)return;var y=namSinh("ns"),g=gioiTinh();if(!y||!g){showErr((!y?"Con ghi năm sinh từ 1920 đến năm nay giúp thầy nhé. ":"")+(!g?"Con chọn Nam hoặc Nữ giúp thầy nhé, sao chiếu mệnh của nam và nữ khác nhau.":""),!y?"ns":"name:gioi");if(!y&&!g){document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});}return;}/*kiemKhach1255*/
 var _namNay1454=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"})).getFullYear();/*kiemKhach1454: moc da song theo nam Viet Nam, khong chot 2027*/var nam=[y+18,y+25,y+32,y+40].filter(function(n){return n<=_namNay1454;});if(!nam.length){show("kq","<p>Con còn trẻ, chưa tới năm mốc đầu tiên để đối chiếu. Thầy hẹn con khi qua tuổi mười tám, lúc đó lời đối chiếu mới có đời thật để so.</p>");return;}/*kiemKhach1837*/
 var html="<h2>Đối chiếu những năm đã sống</h2><p>Thầy nêu nhận định cho từng năm mốc. Con bấm Đúng hoặc Chưa đúng theo đời thật của con. Dấu con bấm chỉ giữ trên máy này để con mở lại xem, thầy không gửi đi đâu cả.</p>"+_ke2238;/*kiemKhach1748 khachThuLuan2238*/
 var daCham={};try{daCham=JSON.parse(localStorage.getItem("dhtl_ung_nghiem")||"{}");if(!daCham||typeof daCham!=="object"||Array.isArray(daCham))daCham={};}catch(e){daCham={};}/*kiemKhach1606: du lieu giu tren may sai kieu khong lam vo nut Doi chieu*/
 nam.forEach(function(n){var t=n-y+1;  var dau=kimLau(t)?({19:"năm này khoản tiền riêng đầu tiên của con dễ vướng việc nhà, khoản nào lớn cũng phải tính kỹ",26:"năm này một cam kết tiền bạc kéo dài dễ làm con phải cân nhắc lâu",33:"năm này một khoản chi lớn dễ dồn cùng gánh nhà, con phải tính kỹ trước khi cam kết",41:"năm này sức khỏe của cha mẹ dễ cần con đứng ra lo, phải tính kỹ"}[t]||"năm này một khoản tiền lớn phải tính kỹ"):(tamTai(y,n)?"năm này con đổi chỗ ở":"năm này nhịp sống tương đối đều, việc mới mở ra chậm mà chắc");/*kiemKhach0537 khachThuLuan2125: mot nhan dinh duy nhat moi nam*/
  var moc={19:"Năm con bước ra khỏi vòng tay nhà, thầy chốt một dấu để con đối chiếu là lần đầu tự lo tiền bạc.",26:"Năm con dựng nền nghề nghiệp, thầy chốt một dấu để con đối chiếu là một quyết định việc làm để lại hệ quả nhiều năm sau.",33:"Năm con gánh việc nhà và việc ngoài cùng lúc, thầy chốt một dấu để con đối chiếu là một khoản chi lớn.",41:"Năm con nhìn lại đường đã đi, thầy chốt một dấu để con đối chiếu là cha mẹ nhắc con chậm lại."}[t]||"Năm này thầy thấy một dấu đổi hướng rõ trong đời con.";/*kiemKhach1918 khachThuLuan2125*/
  var chon=daCham[y+":"+g+":"+n];if(chon!==0&&chon!==1)chon=daCham[y+":"+n];/*kiemKhach1652: dau gan theo nam sinh + gioi tinh, khoa cu doc du phong*/var _c1652=chon,/*kiemKhach2320: dau gan theo nam sinh, doi nam sinh khong lan dau tuoi khac*/st1=chon===1?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"',st0=chon===0?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"';
  html+='<div class="card"><p><strong>Năm '+n+'</strong> (con '+t+' tuổi mụ, sao '+saoHan(y,n,g==="nu")+' — tên gọi riêng của năm ấy, con không cần nhớ): thầy thấy '+dau+'. '+moc+' '+kiem2238(t)+'</p><p><button type="button" class="btn2"'+st1+' onclick="dot12.cham('+y+','+n+',1,this,\''+g+'\')">Đúng với đời con · Không trừ điểm</button> <button type="button" class="btn2"'+st0+' onclick="dot12.cham('+y+','+n+',0,this,\''+g+'\')">Chưa đúng · Không trừ điểm</button></p><p class="cham" aria-live="polite">'+(chon===1?"Thầy đã ghi nhận: năm "+n+" đúng với đời con.":chon===0?"Thầy đã ghi nhận: năm "+n+" chưa đúng, dấu này chỉ giữ trên máy của con, thầy không gửi đi đâu.":"")+'</p></div>';});/*kiemKhach2235*/
 html+=tongKet2238(daCham,y,g,nam);/*khachThuLuan2238*/html+='<p><button type="button" class="btn2" onclick="dot12.xoaUngNghiem(this)">Xoá dấu đối chiếu trên máy này</button></p>';/*kiemKhach1748*/
 show("kq",khung("Lời luận chỉ đáng tin khi đối chiếu được với đời thật đã sống của con.",html));},
xoaUngNghiem:function(btn){if(LANG1443!=="vi")return xoaUngLang1443(btn);/*kiemKhach1748: xoa dau hai buoc, hong bao that*/if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent="Con chắc chưa? Bấm lại để xoá hẳn";setTimeout(function(){btn.dataset.sure="";btn.textContent="Xoá dấu đối chiếu trên máy này";},12000);return;}var _ok=true;try{localStorage.removeItem("dhtl_ung_nghiem");if(localStorage.getItem("dhtl_ung_nghiem")!=null)_ok=false;}catch(e){_ok=false;}show("kq",_ok?"<p>Thầy đã xoá dấu đối chiếu trên máy của con rồi. Con muốn đối chiếu lại thì bấm nút Đối chiếu giúp thầy nhé.</p>":"<p style=\"color:#B3261E;font-weight:700\">Thầy chưa xoá được dấu đối chiếu trên máy này con ạ. Con thử lại sau ít phút giúp thầy nhé.</p>");},
cham:function(y,n,dung,btn,g){if(LANG1443!=="vi")return chamLang1443(y,n,dung,btn,g);g=(g==="nu")?"nu":"nam";/*kiemKhach1652*/var k="dhtl_ung_nghiem",o={},luuOk=true;try{o=JSON.parse(localStorage.getItem(k)||"{}");if(!o||typeof o!=="object"||Array.isArray(o))o={};}catch(e){o={};}o[y+":"+g+":"+n]=dung;delete o[y+":"+n];/*kiemKhach1652: ghi khoa moi, bo khoa cu khong gioi tinh*/try{localStorage.setItem(k,JSON.stringify(o));if(localStorage.getItem(k)==null)luuOk=false;}catch(e){luuOk=false;}/*kiemKhach2320 kiemKhach1400: luu hong khong im lang*/try{
 var khoa=Object.keys(o).filter(function(x){return x.indexOf(y+":"+g+":")===0&&(o[x]===0||o[x]===1);});/*kiemKhach1652: dem dung gioi tinh dang xem*/var tong=khoa.length,dc=khoa.filter(function(x){return o[x]===1;}).length;/*kiemKhach1606*/
 var bs=btn.closest(".card").querySelectorAll(".btn2");bs.forEach(function(b){b.style.outline="";b.style.background="";b.style.color="";b.setAttribute("aria-pressed","false");});btn.style.outline="3px solid #A33E22";btn.style.background="#A33E22";btn.style.color="#fff";/*kiemKhach2235*/btn.setAttribute("aria-pressed","true");/*kiemKhach1837*/btn.closest(".card").querySelector(".cham").textContent=(dung?"Thầy ghi nhận: năm "+n+" đúng với đời con.":"Thầy ghi nhận: năm "+n+" chưa đúng, dấu này chỉ giữ trên máy của con, thầy không gửi đi đâu.")+(luuOk?" Đến nay con đã đối chiếu "+tong+" năm, đúng "+dc+" năm.":" Máy này đang không cho thầy giữ dấu này, đóng trang là mất, con thử lại sau ít phút giúp thầy nhé.");var _tg=document.getElementById("tong2238");if(_tg)_tg.textContent="Đến nay con đã đối chiếu "+tong+" năm mốc, đúng "+dc+" năm. Dấu chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu này; đời thật của con vẫn là thước đo đúng nhất.";}catch(e){}},/*kiemKhach1400 khachThuLuan2238*/
checkin:function(){if(LANG1443==="zh")return checkinZh1443();var _en0853=(document.documentElement.lang||"").indexOf("en")===0;/*kiemKhach1222-0853b*/var ghiChu2302=(document.getElementById("ghiChu")||{}).value||"";/*khachThuLuan2302*/var m=document.querySelector('input[name="cam"]:checked');if(!m){showErr(_en0853?"Please choose how you feel right now.":"Con chọn cảm xúc lúc này giúp thầy nhé.");return;}
 var lichSu="";try{var k="dhtl_checkin";var a=JSON.parse(localStorage.getItem(k)||"[]");if(!Array.isArray(a))a=[];a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3;});/*kiemKhach1606: lich su sai kieu tu lanh, khong bao luu hong vinh vien*/var hom=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));/*kiemKhach1325: ngay check-in theo gio Viet Nam nhu Hom nay*/var homStr=hom.getFullYear()+"-"+String(hom.getMonth()+1).padStart(2,"0")+"-"+String(hom.getDate()).padStart(2,"0");a=a.filter(function(x){return x.d!==homStr;});var ghiChu=(document.getElementById("ghiChu")||{}).value||"";var _n0618=ghiChu.trim();if(_n0618.length>200){_n0618=_n0618.slice(0,197);var _sp0618=_n0618.lastIndexOf(" ");if(_sp0618>120)_n0618=_n0618.slice(0,_sp0618);_n0618=_n0618.replace(/[.,;]+$/,"")+"…";}a.push({d:homStr,m:m.value,n:_n0618});/*khachThuLuan0618: lich su cat tron tu kem dau ba cham, khong cut giua cau*/a=a.slice(-90);localStorage.setItem(k,JSON.stringify(a));var tenCam=_en0853?{vui:"glad",yen:"calm",lo:"worried",buon:"sad",met:"tired"}:{vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};lichSu="<p style=\"color:#173831;font-weight:600\">"+(_en0853?"Your recent days: ":"Những ngày gần đây của con: ")+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||esc(x.m))/*kiemKhach1902*/+(x.n?" — "+esc(String(x.n).replace(/\.+$/,""))/*khachThuLuan2302*/:"");}).join(" · ")+".</p><p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">"+(_en0853?"Delete the notes on this device":"Xoá ghi chép trên máy này")+"</button></p>";/*kiemKhach2235*/}catch(e){lichSu="<p style=\"color:#B3261E;font-weight:700\">"+(_en0853?"The teacher could not save today's feeling on this device; the device is not allowing storage. You can still read the words above, but this line will be gone when you close the page. Please clear some old page data and note it again.":"Thầy chưa ghi được cảm xúc hôm nay trên máy này con ạ, máy đang không cho lưu. Lời thầy ở trên con vẫn xem được, nhưng đóng trang là dòng này không còn. Con thử xoá bớt dữ liệu trang cũ rồi ghi lại giúp thầy nhé.")+"</p>";/*kiemKhach1325: luu hong bao that, khong im lang nhu da luu*/}
 var loi=(_en0853?{"vui":"Your heart is bright right now. Keep this gladness alive with one small kind act for someone beside you.","buon":"The teacher hears your sadness. You do not need to brace yourself right away; just breathe slowly with the teacher for three rounds.","lo":"Worry often looks bigger than the matter itself. Write down the thing you fear most, then handle only the first small step.","met":"You are tired. Let yourself rest early today; what is unfinished can wait until tomorrow.","yen":"Your heart is calm, and that is precious. Keep this rhythm and sleep enough tonight."}:{"vui":"Lòng con đang sáng. Con giữ niềm vui này bằng một việc tốt nhỏ cho người bên cạnh.","buon":"Thầy nghe nỗi buồn của con. Con không cần gồng lên ngay, cứ thở chậm cùng thầy ba vòng.","lo":"Nỗi lo thường lớn hơn việc thật. Con viết ra điều lo nhất, rồi chỉ xử lý bước nhỏ đầu tiên.","met":"Con mệt rồi. Hôm nay con cho mình nghỉ sớm, việc chưa xong để mai tính tiếp.","yen":"Lòng con đang yên, quý lắm. Con giữ nhịp này và ngủ đủ giấc nhé."})[m.value];
 var _ke0618=keHtml2158(ghiChu2302,"checkin");if(_ke0618)loi=_en0853?"The teacher hears the "+({"vui":"gladness","yen":"calm","lo":"worry","buon":"sadness","met":"tiredness"}[m.value]||"feeling")+" in what you just told, and looks at that very matter for you below.":"Thầy nghe rõ nỗi "+({"vui":"vui","yen":"yên","lo":"lo","buon":"buồn","met":"mệt"}[m.value]||"")+" của con gắn với việc con vừa kể, thầy soi đúng việc ấy cho con ngay dưới đây.";/*khachThuLuan0618: co viec A/B thi khong loi cam xuc mau chung*/
 show("kq",khung(_en0853?"You stopped to look into your own heart; that alone is already a step of kindness to yourself.":"Con dừng lại nhìn vào lòng mình, đó đã là một bước thương mình rồi.","<p>"+loi+"</p>"+_ke0618/*khachThuLuan2302*/+lichSu+(_en0853?"<p>Now breathe with the teacher: in for four counts, hold for two, out for six. Three rounds, shoulders relaxed.</p>":"<p>Bây giờ con thở cùng thầy: hít vào bốn nhịp, giữ hai nhịp, thở ra sáu nhịp. Làm ba vòng, vai thả lỏng.</p>")+"<p><button type=\"button\" class=\"btn\" onclick=\"dot12.tho(this)\">"+(_en0853?"Breathe with the teacher, three rounds · 36 seconds":"Thở cùng thầy ba vòng · 36 giây")+"</button></p><p id=\"tho\" aria-live=\"polite\"></p>"));},
xoaCheckin:function(btn){if(LANG1443==="zh")return xoaCheckinZh1443(btn);var _en0853=(document.documentElement.lang||"").indexOf("en")===0;/*kiemKhach1222-0853b*/if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent=_en0853?"Are you sure? Tap again to delete for good":"Con chắc chưa? Bấm lại để xoá hẳn";setTimeout(function(){btn.dataset.sure="";btn.textContent=_en0853?"Delete the notes on this device":"Xoá ghi chép trên máy này";},12000);return;}var _xoaOk=true;try{localStorage.removeItem("dhtl_checkin");if(localStorage.getItem("dhtl_checkin")!=null)_xoaOk=false;}catch(e){_xoaOk=false;}/*kiemKhach1325: xoa hong khong bao da xoa*/show("kq",_xoaOk?(_en0853?"<p>The teacher has deleted the emotion notes on your device.</p>":"<p>Thầy đã xoá ghi chép cảm xúc trên máy của con rồi.</p>"):("<p style=\"color:#B3261E;font-weight:700\">"+(_en0853?"The teacher could not delete the notes on this device yet. Please try again in a few minutes.":"Thầy chưa xoá được ghi chép trên máy này con ạ. Con thử lại sau ít phút giúp thầy nhé.")+"</p>"));},/*kiemKhach2235*/
tho:function(btn){if(LANG1443==="zh")return thoZh1443(btn);var _en0853=(document.documentElement.lang||"").indexOf("en")===0;/*kiemKhach1222-0853b*//*kiemKhach2340: dang tho bam lai la dung, khong khoa khach 36 giay*/
 if(btn.dataset.tho==="1"){(btn._thoTimers||[]).forEach(clearTimeout);btn.dataset.tho="";btn.textContent=_en0853?"Breathe with the teacher, three rounds · 36 seconds":"Thở cùng thầy ba vòng · 36 giây";document.getElementById("tho").textContent=_en0853?"The teacher stops here with you. Tap this button again if you would like to keep breathing.":"Thầy dừng cùng con ở đây. Con muốn thở tiếp thì bấm lại nút này nhé.";return;}
 btn.dataset.tho="1";btn.textContent=_en0853?"Stop breathing":"Dừng thở";var el=document.getElementById("tho");var vong=0;btn._thoTimers=[];
 function hen(fn,ms){btn._thoTimers.push(setTimeout(fn,ms));}
 function vongTho(){if(vong>=3){el.textContent=_en0853?"All done. Does your heart feel a little lighter?":"Xong rồi con. Lòng con nhẹ hơn một chút chưa?";btn.dataset.tho="";btn.textContent=_en0853?"Breathe with the teacher, three rounds · 36 seconds":"Thở cùng thầy ba vòng · 36 giây";return;}
  el.textContent=(_en0853?"Round ":"Vòng ")+(vong+1)+(_en0853?": breathe in…":": hít vào…");hen(function(){el.textContent=(_en0853?"Round ":"Vòng ")+(vong+1)+(_en0853?": hold…":": giữ hơi…");hen(function(){el.textContent=(_en0853?"Round ":"Vòng ")+(vong+1)+(_en0853?": breathe out slowly…":": thở ra thật chậm…");hen(function(){vong++;vongTho();},6000);},2000);},4000);}
 vongTho();}
};

/*kiemKhach1918: mo lai trang check-in thay ngay lich su da luu tren may*/
try{document.addEventListener("DOMContentLoaded",function(){var kq=document.getElementById("kq");if(!kq||kq.innerHTML.trim())return;if(!document.querySelector('input[name="cam"]'))return;/*kiemKhach1446: lich su check-in chi hien o trang check-in, khong tran sang 4 trang ho tinh-nang*/var a;try{a=JSON.parse(localStorage.getItem("dhtl_checkin")||"[]")}catch(e){return}if(!Array.isArray(a))return;a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3});if(!a.length)return;/*kiemKhach1400*/var _en0853=(document.documentElement.lang||"").indexOf("en")===0;var _zh1443=location.pathname.indexOf("/cn/")===0;var tenCam=_zh1443?{vui:"开心",yen:"平静",lo:"担忧",buon:"难过",met:"疲惫"}:_en0853?{vui:"glad",yen:"calm",lo:"worried",buon:"sad",met:"tired"}:{vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};kq.innerHTML="<p style=\"color:#173831;font-weight:600\">"+(_zh1443?"你最近的日子：":_en0853?"Your recent days: ":"Những ngày gần đây của con: ")/*kiemKhach1222-1443*/+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||esc(x.m))/*kiemKhach1902*/+(x.n?" — "+esc(String(x.n).replace(/\.+$/,""))/*khachThuLuan2302*/:"");}).join(" · ")+(_zh1443?"。老师仍把这些记录保存在你的设备上。</p>":_en0853?". The teacher still keeps these notes on your device.</p>":". Thầy vẫn giữ ghi chép trên máy của con.</p>")+"<p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">"+(_zh1443?"删除这台设备上的记录":_en0853?"Delete the notes on this device":"Xoá ghi chép trên máy này")+"</button></p>";kq.hidden=false;/*kiemKhach1222-1513*//*kiemKhach2235: truoc day thieu bo hidden nen lich su khong thay*/});}catch(e){}
})();

/*kiemKhach2235-doi: doi thong tin thi an ket qua cu, go tiep thi xoa loi sai*/
try{document.addEventListener("DOMContentLoaded",function(){
 function doi(e){var kq=document.getElementById("kq");if(!kq)return;var src=e&&e.target;/*kiemKhach2225: o ke viec khung hoang hien hop 115 ngay khi go, sua an toan an hop + khoi phuc chia se*/if(src&&(src.id==="ke2158"||src.id==="ke2218"||src.id==="ke2238")){var _box2225=document.getElementById(src.id==="ke2158"?"crisis2158":src.id==="ke2218"?"crisis2218":"crisis2238");var _sh2225=document.querySelector("[data-dh-share]");if(window.__crisis2158&&window.__crisis2158(src.value))/*khachThuLuan2238*/{if(_box2225&&_box2225.hidden){_box2225.hidden=false;_box2225.scrollIntoView({behavior:"smooth",block:"center"});}/*kiemKhach0436*/kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;delete kq.dataset.err;if(_sh2225)_sh2225.style.display="none";return;}if(_box2225&&!_box2225.hidden){_box2225.hidden=true;if(_sh2225)_sh2225.style.display="";}}/*kiemKhach1159: chi xoa loi dung o vua sua, go o khac khong xoa vien do/loi bao o con sai*//*kiemKhach1922: o vua sua con sai thi giu vien do + loi bao, sua dung moi xoa; rong chi dung o Hom nay*/var _ok1922=true;if(src&&src.id==="ns"){var _raw1922=String(src.value||"").trim(),_pg1922=location.pathname,_yr1922;try{_yr1922=+new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric"}).format(new Date())}catch(_e){_yr1922=new Date().getFullYear()}if(!_raw1922)_ok1922=_pg1922.indexOf("hom-nay-cua-con")>=0;else{var _v1922=/^\d{4}$/.test(_raw1922)?parseInt(_raw1922,10):0;_ok1922=_v1922>=(_pg1922.indexOf("tu-vi-cho-con")>=0?_yr1922-16:1920)&&_v1922<=_yr1922;}}if(src&&_ok1922){var grp=(src.name==="cam"||src.name==="gioi")?document.querySelectorAll('input[name="'+src.name+'"]'):[src];/*kiemKhach1255*/grp.forEach(function(o){o.style.outline="";o.removeAttribute("aria-invalid");});}
  if(kq.dataset.err){if(document.querySelector('[aria-invalid="true"]'))return;kq.innerHTML="";kq.hidden=true;delete kq.dataset.err;var _ce0618=document.getElementById("camErr2302");if(_ce0618){_ce0618.hidden=true;_ce0618.textContent="";}return;}/*khachThuLuan0618: chon cam xuc xong an ca loi duoi nhom*/
  if(kq.dataset.done){kq.innerHTML=location.pathname.indexOf("/cn/")===0?"<p>你刚改了信息，老师先把旧的话收起来免得混淆。请再点一次查看。</p>":location.pathname.indexOf("/en/")===0?"<p>You just changed the details, so the teacher has hidden the old reading to avoid mixing them up. Please tap to view again.</p>":"<p>Con vừa đổi thông tin, thầy ẩn lời cũ đi để khỏi lẫn. Con bấm xem lại giúp thầy nhé.</p>";/*kiemKhach1222-1513*/kq.hidden=false;delete kq.dataset.done;if(/(hom-nay-cua-con|van-2027-theo-tuoi|tu-vi-cho-con|ung-nghiem-la-so)/.test(location.pathname)){var _sh1438=document.querySelector("[data-dh-share]");if(_sh1438)_sh1438.style.display="none";var _nap1438=document.getElementById("nap0518");if(_nap1438)_nap1438.hidden=true;}}/*khachThuLuan1438*/}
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
  kq.innerHTML=location.pathname.indexOf("/cn/")===0?"<p>这台设备上的对照标记刚在另一个页面改过。请点对照按钮查看最新标记。</p>":location.pathname.indexOf("/en/")===0?"<p>The comparison marks on this device just changed on another page. Please tap the comparison button to see the latest marks.</p>":"<p>Dấu đối chiếu trên máy này vừa đổi ở một trang khác. Con bấm nút Đối chiếu để xem lại đúng dấu mới nhất giúp thầy nhé.</p>";/*kiemKhach1222-1513*/
  delete kq.dataset.done;delete kq.dataset.err;return;}
 if(!document.querySelector('input[name="cam"]'))return;
 var a;try{a=JSON.parse(localStorage.getItem("dhtl_checkin")||"[]")}catch(_){a=[]}
 if(!Array.isArray(a))a=[];
 a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3});
 delete kq.dataset.done;delete kq.dataset.err;
 if(!a.length){kq.innerHTML="";kq.hidden=true;return;}
 var _zh1443b=location.pathname.indexOf("/cn/")===0;var _en1513=location.pathname.indexOf("/en/")===0;/*kiemKhach1222-1513: _en0853 ngoai pham vi lam storage handler chet*/var tenCam=_zh1443b?{vui:"开心",yen:"平静",lo:"担忧",buon:"难过",met:"疲惫"}:_en1513?{vui:"glad",yen:"calm",lo:"worried",buon:"sad",met:"tired"}:{vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};
 kq.innerHTML="<p style=\"color:#173831;font-weight:600\">"+(_zh1443b?"你最近的日子：":_en1513?"Your recent days: ":"Những ngày gần đây của con: ")+a.slice(-7).map(function(x){var q=x.d.split("-");return q[2]+"/"+q[1]+" "+(tenCam[x.m]||esc1902(x.m))+(x.n?" — "+esc1902(String(x.n).replace(/\.+$/,""))/*khachThuLuan2302*/:"");}).join(" · ")+(_zh1443b?"。老师仍把这些记录保存在你的设备上。</p>":_en1513?". The teacher still keeps these notes on your device.</p>":". Thầy vẫn giữ ghi chép trên máy của con.</p>")+"<p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">"+(_zh1443b?"删除这台设备上的记录":_en1513?"Delete the notes on this device":"Xoá ghi chép trên máy này")+"</button></p>";
 kq.hidden=false;
});}catch(e){}
try{document.addEventListener("DOMContentLoaded",function(){/*khachThuLuan1438*/if(!/(hom-nay-cua-con|van-2027-theo-tuoi|tu-vi-cho-con|ung-nghiem-la-so|nhat-ky)/.test(location.pathname))return;/*khachThuLuan1518: chia se nhat ky an toi khi co ket qua*/var kq=document.getElementById("kq");if(kq&&kq.dataset.done)return;var sh=document.querySelector("[data-dh-share]");if(sh)sh.style.display="none";});}catch(e){}
