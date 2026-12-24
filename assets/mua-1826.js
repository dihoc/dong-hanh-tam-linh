/*raSoat1826: viec nha theo thang am cho San pham/Dich vu; ham am lich cung ban lich-am (+7).*/
(function(){
"use strict";
function jd(dd,mm,yy){var a=Math.floor((14-mm)/12),y=yy+4800-a,m=mm+12*a-3;return dd+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045}
function nm(k){var T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180;var J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;J+=0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);var M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3,Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3,F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;var C=0.1734*Math.sin(M*dr)+0.0021*Math.sin(2*M*dr)-0.4068*Math.sin(Mp*dr)+0.0161*Math.sin(2*Mp*dr)-0.0004*Math.sin(3*Mp*dr)+0.0104*Math.sin(2*F*dr)-0.0051*Math.sin((M+Mp)*dr)-0.0074*Math.sin((M-Mp)*dr)+0.0004*Math.sin((2*F+M)*dr)-0.0004*Math.sin((2*F-M)*dr)-0.0006*Math.sin((2*F+Mp)*dr)+0.0010*Math.sin((2*F-Mp)*dr)+0.0005*Math.sin((2*Mp+M)*dr);var dt=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3:-0.000278+0.000265*T+0.000262*T2;return J+C-dt}
function sl(j){var T=(j-2451545)/36525,T2=T*T,dr=Math.PI/180;var M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2;var L0=280.46645+36000.76983*T+0.0003032*T2;var DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(M*dr)+(0.019993-0.000101*T)*Math.sin(2*M*dr)+0.000290*Math.sin(3*M*dr);var L=(L0+DL)*dr;L-=Math.PI*2*Math.floor(L/(Math.PI*2));return Math.floor(L/Math.PI*6)}
function nmd(k){return Math.floor(nm(k)+0.5+7/24)}function sld(j){return sl(j-0.5-7/24)}
function m11(yy){var off=jd(31,12,yy)-2415021,k=Math.floor(off/29.530588853),n=nmd(k);if(sld(n)>=9)n=nmd(k-1);return n}
function leapOff(a11){var k=Math.floor((a11-2415021.076998695)/29.530588853+0.5),last=0,i=1,arc=sld(nmd(k+i));do{last=arc;i++;arc=sld(nmd(k+i))}while(arc!==last&&i<14);return i-1}
function toLunar(dd,mm,yy){var dn=jd(dd,mm,yy),k=Math.floor((dn-2415021.076998695)/29.530588853),ms=nmd(k+1);if(ms>dn)ms=nmd(k);var a11=m11(yy),b11=a11,ly;if(a11>=ms){ly=yy;a11=m11(yy-1)}else{ly=yy+1;b11=m11(yy+1)}var ld=dn-ms+1,diff=Math.floor((ms-a11)/29),leap=false,lm=diff+11;if(b11-a11>365){var ldf=leapOff(a11);if(diff>=ldf){lm=diff+10;if(diff===ldf)leap=true}}if(lm>12)lm-=12;if(lm>=11&&diff<4)ly-=1;return{day:ld,month:lm,year:ly,leap:leap}}
/* [thang am]: [loi nhac, [[href,ten]...]] rieng san pham / dich vu */
var SAN={
1:["Tháng Giêng là tháng của lễ đầu năm: nhà mình thường lo mâm cúng, nhang đèn và văn khấn cầu an.",[["san-pham/mam-tan-gia-gio-tet","Mâm cúng đầu năm"],["san-pham/nhang-sach","Nhang sạch"],["san-pham/van-khan","Văn khấn"]]],
2:["Tháng Hai trời ấm dần, hợp dọn lại bàn thờ, thay nến đèn và chuẩn bị lễ giỗ trong nhà.",[["san-pham/nen-den-tho","Nến và đèn thờ"],["san-pham/lu-huong-do-dong","Lư hương, đồ đồng"],["san-pham/ban-tho-tuong","Bàn thờ và tượng"]]],
3:["Tháng Ba có Tết Hàn thực và mùa thanh minh: nhà mình thường nhớ tới mâm lễ giản dị và việc thăm mộ.",[["san-pham/mam-tan-gia-gio-tet","Mâm lễ theo dịp"],["san-pham/mon-chay","Món chay"],["san-pham/tram-huong","Trầm hương"]]],
4:["Tháng Tư hướng về Phật đản: hoa sen, đèn và mâm chay là những thứ nhà mình hay chuẩn bị.",[["san-pham/mon-chay","Món chay"],["san-pham/nen-den-tho","Nến và đèn thờ"],["san-pham/vong-tay-chuoi-hat","Vòng tay chuỗi hạt"]]],
5:["Tháng Năm nắng gắt, Tết Đoan ngọ giữa năm: nhà mình thường lo mâm lễ giữa năm và giữ bàn thờ thoáng sạch.",[["san-pham/mam-tan-gia-gio-tet","Mâm lễ theo dịp"],["san-pham/nhang-sach","Nhang sạch"],["san-pham/da-phong-thuy","Đá phong thủy"]]],
6:["Tháng Sáu mưa nhiều: nhang trầm cần cất khô ráo, bàn thờ tránh ẩm mốc.",[["san-pham/tram-huong","Trầm hương"],["san-pham/nhang-sach","Nhang sạch"],["san-pham/ban-tho-tuong","Bàn thờ và tượng"]]],
7:["Tháng Bảy mùa Vu lan báo hiếu: mâm chay, văn khấn và lễ cầu siêu là việc nhiều nhà lo trước.",[["san-pham/mon-chay","Món chay"],["san-pham/van-khan","Văn khấn"],["san-pham/mam-tan-gia-gio-tet","Mâm lễ theo dịp"]]],
8:["Tháng Tám Trung thu, nhà có trẻ nhỏ thường chuẩn bị mâm quả và quà khắc tên.",[["san-pham/qua-khac-ten","Quà khắc tên"],["san-pham/mam-sinh-nhat-cuoi","Mâm sinh nhật, cưới"],["san-pham/tranh-kim-danh","Tranh kim danh"]]],
9:["Tháng Chín trời se lạnh, hợp sửa sang góc thờ, thay lịch gia đình cho mùa cuối năm.",[["san-pham/lich-gia-dinh","Lịch gia đình"],["san-pham/ban-tho-tuong","Bàn thờ và tượng"],["san-pham/nen-den-tho","Nến và đèn thờ"]]],
10:["Tháng Mười là lúc nhiều nhà lo việc cưới hỏi, tân gia và chọn sim số đẹp cho việc mới.",[["san-pham/mam-sinh-nhat-cuoi","Mâm cưới"],["san-pham/sim-so-dep","Sim số đẹp"],["san-pham/qua-khac-ten","Quà khắc tên"]]],
11:["Tháng Một âm lịch, nhà mình bắt đầu nghĩ tới Tết: lịch mới, mâm cúng và quà biếu ông bà.",[["san-pham/lich-de-ban","Lịch để bàn"],["san-pham/mam-tan-gia-gio-tet","Mâm cúng Tết"],["san-pham/qua-khac-ten","Quà khắc tên"]]],
12:["Tháng Chạp là tháng chuẩn bị Tết: bao sái bàn thờ, mâm cúng ông Táo, nhang đèn và văn khấn cuối năm.",[["san-pham/nhang-sach","Nhang sạch"],["san-pham/mam-tan-gia-gio-tet","Mâm cúng Tết"],["san-pham/van-khan","Văn khấn"]]]};
var DICH={
1:["Tháng Giêng nhiều nhà cầu an đầu năm, chọn ngày khai trương, xuất hành.",[["dich-vu/cau-an-dau-nam","Cầu an đầu năm"],["dich-vu/chon-ngay-tot","Chọn ngày tốt"],["dich-vu/van-khan-le-nghi","Văn khấn, lễ nghi"]]],
2:["Tháng Hai hợp chăm sóc bàn thờ, xem lại lịch giỗ của gia đình.",[["dich-vu/cham-soc-ban-tho","Chăm sóc bàn thờ"],["dich-vu/lich-gia-dinh-nhac-gio","Lịch gia đình, nhắc giỗ"],["dich-vu/mam-cung-theo-dip","Mâm cúng theo dịp"]]],
3:["Tháng Ba mùa thanh minh, nhiều nhà lo chăm sóc mộ phần và lễ giỗ.",[["dich-vu/cham-soc-mo","Chăm sóc mộ"],["dich-vu/mam-cung-theo-dip","Mâm cúng theo dịp"],["dich-vu/ho-tro-cung-lam-mam-le","Hỗ trợ làm mâm lễ"]]],
4:["Tháng Tư Phật đản, nhà mình thường tìm hiểu lễ chùa, phóng sinh và khóa tu.",[["dich-vu/le-den-phu-mieu","Lễ đền, phủ, miếu"],["dich-vu/phong-sinh-trai-tang","Phóng sinh, trai tăng"],["dich-vu/khoa-hoc-tam-linh","Khóa học tâm linh"]]],
5:["Tháng Năm giữa năm, hợp xem lại phong thủy nhà ở trước mùa mưa bão.",[["dich-vu/phong-thuy-nha-dat","Phong thủy nhà đất"],["dich-vu/chon-ngay-tot","Chọn ngày tốt"],["dich-vu/lam-phep-nha-xe","Làm phép nhà, xe"]]],
6:["Tháng Sáu mưa nhiều, nhà ẩm dễ sinh chuyện: chăm sóc bàn thờ và góc nhà là việc nên lo.",[["dich-vu/cham-soc-ban-tho","Chăm sóc bàn thờ"],["dich-vu/phong-thuy-nha-dat","Phong thủy nhà đất"],["dich-vu/tu-van-tam-ly","Tư vấn tâm lý"]]],
7:["Tháng Bảy Vu lan, nhiều nhà lo hộ niệm, cầu siêu và mâm cúng báo hiếu.",[["dich-vu/cau-sieu-cung-that","Cầu siêu, cúng thất"],["dich-vu/ho-niem-lam-chung","Hộ niệm lâm chung"],["dich-vu/mam-cung-theo-dip","Mâm cúng theo dịp"]]],
8:["Tháng Tám Trung thu, nhà có việc cưới hỏi, đầy tháng thường lo từ tháng này.",[["dich-vu/cuoi-hoi-trap-le","Cưới hỏi, tráp lễ"],["dich-vu/day-thang-thoi-noi","Đầy tháng, thôi nôi"],["dich-vu/xem-tuoi-cuoi-sinh-con","Xem tuổi cưới, sinh con"]]],
9:["Tháng Chín se lạnh, hợp chọn ngày cho việc lớn cuối năm và xem lại số đẹp.",[["dich-vu/chon-ngay-tot","Chọn ngày tốt"],["dich-vu/sim-so-dep","Sim số đẹp"],["dich-vu/bien-so-dep","Biển số đẹp"]]],
10:["Tháng Mười mùa cưới, nhiều đôi lo xem tuổi, chọn ngày và tráp lễ.",[["dich-vu/xem-tuoi-cuoi-sinh-con","Xem tuổi cưới"],["dich-vu/cuoi-hoi-trap-le","Cưới hỏi, tráp lễ"],["dich-vu/chon-ngay-tot","Chọn ngày tốt"]]],
11:["Tháng Một âm lịch, nhà mình bắt đầu chuẩn bị Tết và lịch giỗ năm mới.",[["dich-vu/lich-gia-dinh-nhac-gio","Lịch gia đình, nhắc giỗ"],["dich-vu/mam-cung-theo-dip","Mâm cúng theo dịp"],["dich-vu/cau-an-dau-nam","Cầu an đầu năm"]]],
12:["Tháng Chạp chuẩn bị Tết: mâm cúng cuối năm, văn khấn và chăm sóc bàn thờ.",[["dich-vu/mam-cung-theo-dip","Mâm cúng theo dịp"],["dich-vu/van-khan-le-nghi","Văn khấn, lễ nghi"],["dich-vu/cham-soc-ban-tho","Chăm sóc bàn thờ"]]]};
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var core={toLunar:toLunar,SAN:SAN,DICH:DICH};
if(typeof module!=='undefined'&&module.exports){module.exports=core;return}
function init(){
  var box=document.querySelector('[data-mua1826]');if(!box)return;
  var now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Ho_Chi_Minh'}));
  var lun=toLunar(now.getDate(),now.getMonth()+1,now.getFullYear());
  var data=(box.dataset.mua1826==='dich'?DICH:SAN)[lun.month];
  if(!data)return;
  box.innerHTML='<p class="muaKicker">Việc nhà tháng '+lun.month+' âm lịch · hôm nay '+lun.day+'/'+lun.month+(lun.leap?' nhuận':'')+'</p>'
    +'<p>'+esc(data[0])+'</p><p class="muaLinks">'
    +data[1].map(function(l){return '<a href="'+esc(l[0])+'">'+esc(l[1])+' →</a>'}).join('')
    +'</p><p class="muaNote">Tháng sau thầy lại nhắc việc khác, con ghé lại nhé. Xem <a href="lich-am">lịch âm hôm nay</a>.</p>';
  box.hidden=false;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
