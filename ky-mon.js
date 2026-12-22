/* Kỳ Môn Độn Giáp — chuyển bàn, sách bổ. kyMon2125 */
(function(root){
'use strict';
var CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
var CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
var NGHI=['Mậu','Kỷ','Canh','Tân','Nhâm','Quý','Đinh','Bính','Ất'];
var SAO={1:'Thiên Bồng',2:'Thiên Nhuế',3:'Thiên Xung',4:'Thiên Phụ',5:'Thiên Cầm',6:'Thiên Tâm',7:'Thiên Trụ',8:'Thiên Nhậm',9:'Thiên Anh'};
var MON={1:'Hưu',2:'Tử',3:'Thương',4:'Đỗ',6:'Khai',7:'Kinh',8:'Sinh',9:'Cảnh'};
var CUNG={1:'Khảm',2:'Khôn',3:'Chấn',4:'Tốn',5:'Trung',6:'Càn',7:'Đoài',8:'Cấn',9:'Ly'};
var RING=[1,8,3,4,9,2,7,6];
var THAN=['Trực Phù','Đằng Xà','Thái Âm','Lục Hợp','Bạch Hổ','Huyền Vũ','Cửu Địa','Cửu Thiên'];
var AN_NGHI={'Giáp Tý':'Mậu','Giáp Tuất':'Kỷ','Giáp Thân':'Canh','Giáp Ngọ':'Tân','Giáp Thìn':'Nhâm','Giáp Dần':'Quý'};
/* tiết khí: tên, kinh độ mặt trời, cục thượng nguyên, âm/dương */
var TIET=[['Đông chí',270,1,1],['Tiểu hàn',285,2,1],['Đại hàn',300,3,1],['Lập xuân',315,8,1],['Vũ thủy',330,9,1],['Kinh trập',345,1,1],['Xuân phân',0,3,1],['Thanh minh',15,4,1],['Cốc vũ',30,5,1],['Lập hạ',45,4,1],['Tiểu mãn',60,5,1],['Mang chủng',75,6,1],['Hạ chí',90,9,0],['Tiểu thử',105,8,0],['Đại thử',120,7,0],['Lập thu',135,2,0],['Xử thử',150,1,0],['Bạch lộ',165,9,0],['Thu phân',180,7,0],['Hàn lộ',195,6,0],['Sương giáng',210,5,0],['Lập đông',225,6,0],['Tiểu tuyết',240,5,0],['Đại tuyết',255,4,0]];
/* qt73bfTiet: kinh do bieu kien Meeus + VSOP87D rut gon + chuong dong + DeltaT */
var VSOP_L0=[[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778]];
function sunLon(ms){var jd=(ms+70000)/86400000+2440587.5,T=(jd-2451545)/36525,tau=T/10,dr=Math.PI/180;
 var L0=280.46646+T*(36000.76983+0.0003032*T),M=357.52911+T*(35999.05029-0.0001537*T);
 var e=0.016708634-T*(0.000042037+0.0000001267*T);
 var C=(1.914602-T*(0.004817+0.000014*T))*Math.sin(M*dr)+(0.019993-0.000101*T)*Math.sin(2*M*dr)+0.000289*Math.sin(3*M*dr);
 var r=1.000001018*(1-e*e)/(1+e*Math.cos((M+C)*dr));
 var lon=(L0+C)*dr;for(var i=0;i<VSOP_L0.length;i++)lon+=VSOP_L0[i][0]*1e-8*Math.cos(VSOP_L0[i][1]+VSOP_L0[i][2]*tau);
 lon-=20.4898/3600*dr/r;
 var om=(125.04452-1934.136261*T)*dr,ls=(280.4665+36000.7698*T)*dr,lm=(218.3165+481267.8813*T)*dr;
 lon+=(-17.2*Math.sin(om)-1.32*Math.sin(2*ls)-.23*Math.sin(2*lm)+.21*Math.sin(2*om))/3600*dr;
 return ((lon/dr)%360+360)%360;}
function tietAt(ms){var lon=sunLon(ms);var best=null;
 for(var i=0;i<TIET.length;i++){var diff=((lon-TIET[i][1])%360+360)%360;if(diff<15&&(!best||diff<best.diff))best={t:TIET[i],diff:diff};}
 /* đầu tiết: lùi theo tốc độ ~0,9856 độ/ngày rồi tinh chỉnh */
 var start=ms-best.diff/0.9856474*86400000;
 for(var k=0;k<8;k++){var dd=((sunLon(start)-best.t[1]+540)%360)-180;start-=dd/0.9856474*86400000;}
 return {ten:best.t[0],cucThuong:best.t[2],duong:!!best.t[3],dauTiet:start};}
function dayIndex(y,m,d){var ms=Date.UTC(y,m-1,d);var anchor=Date.UTC(1949,9,1);return Math.round((ms-anchor)/86400000)%60;}
function pillar(i){i=((i%60)+60)%60;return CAN[i%10]+' '+CHI[i%12];}
function khongVong(i){i=((i%60)+60)%60;var start=i-i%10;return CHI[(start+10)%12]+' '+CHI[(start+11)%12];}
var CACH={
'Mậu Mậu':'Phục Ngâm','Mậu Kỷ':'Quý Nhân Nhập Ngục','Mậu Canh':'Trị Phù Phi Cung','Mậu Tân':'Thanh Long Chiết Túc','Mậu Nhâm':'Thanh Long Nhập Thiên Lao','Mậu Quý':'Thanh Long Hoa Cái',
'Kỷ Mậu':'Khuyển Ngộ Thanh Long','Kỷ Kỷ':'Địa Hộ Phùng Quỷ','Kỷ Canh':'Hình Cách','Kỷ Tân':'Du Hồn Nhập Mộ','Kỷ Nhâm':'Địa Võng Cao Trương','Kỷ Quý':'Địa Hình Huyền Vũ',
'Canh Mậu':'Thiên Ất Phục Cung','Canh Kỷ':'Quan Phủ Hình Cách','Canh Canh':'Thái Bạch Đồng Cung','Canh Tân':'Bạch Hổ Can Cách','Canh Nhâm':'Thượng Cách','Canh Quý':'Đại Cách',
'Tân Mậu':'Khốn Long Đắc Thế','Tân Kỷ':'Nhập Ngục Tự Hình','Tân Canh':'Bạch Hổ Xuất Lực','Tân Tân':'Phục Ngâm Thiên Đình','Tân Nhâm':'Hung Xà Nhập Ngục','Tân Quý':'Thiên Lao Hoa Cái',
'Nhâm Mậu':'Tiểu Xà Hóa Long','Nhâm Kỷ':'Phản Ngâm Xà Hình','Nhâm Canh':'Thái Bạch Cầm Xà','Nhâm Tân':'Đằng Xà Tương Triền','Nhâm Nhâm':'Xà Nhập Địa La','Nhâm Quý':'Ấu Nữ Gian Dâm',
'Quý Mậu':'Thiên Ất Hội Hợp','Quý Kỷ':'Hoa Cái Địa Hộ','Quý Canh':'Thái Bạch Nhập Cương','Quý Tân':'Võng Cái Thiên Lao','Quý Nhâm':'Phục Kiến Đằng Xà','Quý Quý':'Thiên Cương Tử Cường',
'Đinh Mậu':'Thanh Long Chuyển Quang','Đinh Kỷ':'Chu Tước Nhập Mộ','Đinh Canh':'Văn Thư Trở Cách','Đinh Tân':'Chu Tước Nhập Ngục','Đinh Nhâm':'Ngũ Thần Hỗ Hợp','Đinh Quý':'Chu Tước Đầu Giang',
'Bính Mậu':'Phi Điểu Điệt Huyệt','Bính Kỷ':'Hỏa Bội Nhập Hình','Bính Canh':'Huỳnh Nhập Thái Bạch','Bính Tân':'Mưu Sự Tựu Thành','Bính Nhâm':'Hỏa Nhập Thiên La','Bính Quý':'Hoa Cái Bội Sư',
'Ất Mậu':'Âm Hại Dương Môn','Ất Kỷ':'Nhật Kỳ Nhập Mộ','Ất Canh':'Nhật Kỳ Bị Hình','Ất Tân':'Thanh Long Đào Tẩu','Ất Nhâm':'Nhật Kỳ Nhập Địa','Ất Quý':'Hoa Cái Phùng Tinh',
'Mậu Ất':'Thanh Long Hợp Linh','Mậu Bính':'Thanh Long Phản Thủ','Mậu Đinh':'Thanh Long Diệu Minh',
'Kỷ Ất':'Địa Hộ Phùng Tinh','Kỷ Bính':'Hỏa Bội Địa Hộ','Kỷ Đinh':'Chu Tước Địa Hộ',
'Canh Ất':'Thái Bạch Phùng Tinh','Canh Bính':'Thái Bạch Nhập Huỳnh','Canh Đinh':'Đình Đình Chi Cách',
'Tân Ất':'Hổ Viên Xương Cuồng','Tân Bính':'Can Hợp Bội Sư','Tân Đinh':'Ngục Thần Đắc Kỳ',
'Nhâm Ất':'Tiểu Xà Nhật Kỳ','Nhâm Bính':'Xà Nhập Hỏa Hương','Nhâm Đinh':'Can Hợp Xà Hình',
'Quý Ất':'Hoa Cái Phùng Tinh','Quý Bính':'Hoa Cái Bội Sư','Quý Đinh':'Đằng Xà Yêu Kiều',
'Đinh Ất':'Nhân Độn Cách','Đinh Bính':'Tinh Tùy Nguyệt Chuyển','Đinh Đinh':'Kỳ Nhập Thái Dương',
'Bính Ất':'Nhật Nguyệt Tịnh Hành','Bính Bính':'Nguyệt Kỳ Bội Sư','Bính Đinh':'Tinh Kỳ Chu Tước',
'Ất Ất':'Nhật Kỳ Phục Ngâm','Ất Bính':'Kỳ Nghi Thuận Toại','Ất Đinh':'Kỳ Nghi Tương Tá'};
function lapBan(dt){ /* dt: Date giờ Việt Nam (đã quy đổi múi giờ ở nơi gọi) */
 var y=dt.getFullYear(),mo=dt.getMonth()+1,d=dt.getDate(),h=dt.getHours();
 var roll=h>=23?1:0;var base=new Date(y,mo-1,d+roll);
 var dayI=dayIndex(base.getFullYear(),base.getMonth()+1,base.getDate());
 var hourChi=Math.floor(((h+1)%24)/2);
 var hourCan=( (dayI%10)%5*2 + hourChi)%10;
 var hourI=hourCan;while(hourI%12!==hourChi)hourI+=10;
 var tiet=tietAt(dt.getTime());
 /* năm theo lập xuân, tháng theo tiết */
 var year=y;var lapXuan=tietAt(Date.UTC(y,1,10));if(dt.getTime()<lapXuan.dauTiet&&mo<=2)year=y-1;
 var yearI=((year-4)%60+60)%60;
 var tietIdx=TIET.findIndex(function(t){return t[0]===tiet.ten;});
 var monthChi=(2+Math.floor(((tietIdx+1)%24)/2))%12; /* Đông chí(0)->Tý? tiết lẻ là trung khí */
 /* tháng Dần bắt đầu Lập xuân(idx3): chi = Dần + floor((idx-3 mod24)/2) */
 monthChi=(2+Math.floor((((tietIdx-3)%24)+24)%24/2))%12;
 var monthCan=((yearI%10)%5*2+2+Math.floor((((tietIdx-3)%24)+24)%24/2))%10;
 var monthI=monthCan;while(monthI%12!==monthChi)monthI+=10;
 /* phù đầu: ngày Giáp/Kỷ gần nhất */
 var phu=dayI;while(phu%10!==0&&phu%10!==5)phu--;
 var phuChi=((phu%12)+12)%12;
 var nguyen=[0,3,6,9].indexOf(phuChi)>=0?'Thượng':([2,8,5,11].indexOf(phuChi)>=0?'Trung':'Hạ');
 var cuc=tiet.duong?((tiet.cucThuong-1+(nguyen==='Thượng'?0:nguyen==='Trung'?6:3))%9)+1
                   :((tiet.cucThuong-1+(nguyen==='Thượng'?0:nguyen==='Trung'?3:6))%9)+1;
 /* địa bàn */
 var dia={};for(var i=0;i<9;i++){var c=tiet.duong?((cuc-1+i)%9)+1:((cuc-1-i)%18+9)%9+1;dia[c]=NGHI[i];}
 /* tuần thủ giờ */
 var tuanStart=hourI-hourI%10;var tuanThu=pillar(tuanStart);var anNghi=AN_NGHI[tuanThu];
 var gocCung=+Object.keys(dia).find(function(c){return dia[c]===anNghi;});
 var trucPhuSao=SAO[gocCung],trucSuMon=MON[gocCung===5?2:gocCung];
 var canGio=CAN[hourCan];
 var dichCung=canGio==='Giáp'?gocCung:+Object.keys(dia).find(function(c){return dia[c]===canGio;});
 /* thiên bàn xoay vòng ngoài, Cầm ký Khôn 2 theo Nhuế */
 function rot(from,to){var a=RING.indexOf(from===5?2:from),b=RING.indexOf(to===5?2:to);return (b-a+8)%8;}
 var shift=rot(gocCung,dichCung);
 var thien={};RING.forEach(function(c){var src=RING[(RING.indexOf(c)-shift+8)%8];thien[c]={sao:SAO[src],can:dia[src],goc:src};});
 thien[RING[(RING.indexOf(2)+shift)%8]].camCan=dia[5]; /* QT73be Cam ky Khon theo Nhue */
 /* nhân bàn: trực sử đếm theo số cung từ cung gốc, offset trong tuần */
 var offset=hourI%10;
 var suCung=tiet.duong?((gocCung-1+offset)%9)+1:(((gocCung-1-offset)%9)+9)%9+1;
 var suDich=suCung===5?2:suCung;
 var monShift=rot(gocCung===5?2:gocCung,suDich);
 var nhan={};RING.forEach(function(c){var src=RING[(RING.indexOf(c)-monShift+8)%8];nhan[c]=MON[src];});
 /* thần bàn */
 var than={};var start=RING.indexOf(dichCung===5?2:dichCung);
 THAN.forEach(function(t,i){var c=tiet.duong?RING[(start+i)%8]:RING[(start-i+16)%8];than[c]=t;});
 var cung={};for(var c2=1;c2<=9;c2++){if(c2===5){cung[5]={dia:dia[5]};continue;}
  cung[c2]={than:than[c2],mon:nhan[c2],sao:thien[c2].sao,thienCan:thien[c2].can,diaCan:dia[c2],camCan:thien[c2].camCan||null,
   cach:CACH[thien[c2].can+' '+dia[c2]]||'',cachCam:thien[c2].camCan?(CACH[thien[c2].camCan+' '+dia[c2]]||''):''};}
 return {batTu:{nam:pillar(yearI),thang:pillar(monthI),ngay:pillar(dayI),gio:pillar(hourI)},
  khongVong:{nam:khongVong(yearI),thang:khongVong(monthI),ngay:khongVong(dayI),gio:khongVong(hourI)},
  tiet:tiet.ten,dauTiet:new Date(tiet.dauTiet),nguyen:nguyen,duong:tiet.duong,cuc:cuc,
  tuanThu:tuanThu,anNghi:anNghi,trucPhu:trucPhuSao,trucPhuCung:dichCung===5?2:dichCung, /* QT73be roi trung cung ky Khon 2 */trucSu:trucSuMon,trucSuCung:suDich,
  canGio:canGio,canNgay:CAN[dayI%10],cung:cung,dia:dia,
  canNgayCung:(function(){var cd=CAN[dayI%10];if(cd==='Giáp')cd=AN_NGHI[pillar(dayI-dayI%10)];
   return +Object.keys(cung).find(function(k){return cung[k].thienCan===cd||cung[k].camCan===cd;});})(), /* qt73bfThienBan */
  canGioCung:(function(){var cg=canGio==='Giáp'?anNghi:canGio;
   return +Object.keys(cung).find(function(k){return cung[k].thienCan===cg||cung[k].camCan===cg;});})()};}

/* qt73bfLuan: luan bam dung ban vua lap, khong bia nguoi/so/moc ngoai loi ke */
var MON_Y={Khai:'cửa mở, việc thông, hợp khởi sự và gặp người quyết',Hưu:'cửa nghỉ, hợp chờ, dưỡng sức, gặp gỡ nhẹ',Sinh:'cửa sinh tài, hợp làm ăn, cầu tài, khởi việc có lợi',Thương:'cửa thương tổn, dễ va chạm, tranh cãi, hợp đòi nợ nhưng kỵ ký kết vội',Đỗ:'cửa đóng, việc tắc, hợp giữ kín, phòng thủ',Cảnh:'cửa cảnh, hợp trình bày, thi cử, giấy tờ nhưng dễ phô trương quá mức',Tử:'cửa tử, việc ngưng trệ, kỵ khởi sự lớn',Kinh:'cửa kinh sợ, dễ lo lắng, thị phi, hợp kiện tụng đòi quyền'};
var SAO_Y={'Thiên Bồng':'sao mạo hiểm, liều và biến động','Thiên Nhuế':'sao bệnh tật, trì trệ, cần chăm gốc','Thiên Xung':'sao xung động, nhanh, hợp hành động dứt khoát','Thiên Phụ':'sao văn thư, học hành, người đỡ','Thiên Cầm':'sao trung chính, giữ trục','Thiên Tâm':'sao y dược, mưu trí, người quyết sáng','Thiên Trụ':'sao phá hoại, miệng lưỡi, tranh chấp','Thiên Nhậm':'sao gánh vác, bền bỉ, tài lộc chậm chắc','Thiên Anh':'sao hỏa, danh tiếng, nóng vội'};
var THAN_Y={'Trực Phù':'thần chủ việc, nơi quyền quyết tụ lại','Đằng Xà':'thần dây dưa, việc dễ vòng vo khó dứt','Thái Âm':'thần ẩn, hợp làm kín, nhờ người sau màn','Lục Hợp':'thần hòa hợp, hợp đàm phán, ký kết, mai mối','Bạch Hổ':'thần cứng rắn, dễ va chạm quyền lực','Huyền Vũ':'thần mờ ám, coi chừng lời hứa thiếu giấy tờ','Cửu Địa':'thần giữ, hợp thủ, tích lũy, chờ thời','Cửu Thiên':'thần bay cao, hợp mở rộng, đi xa, phô trương'};
function luan(b,viec){ /* khachThuLuan1824 */
 var ngay=b.cung[b.canNgayCung],gio=b.cung[b.canGioCung];
 var HANH={1:'Thủy',2:'Thổ',3:'Mộc',4:'Mộc',6:'Kim',7:'Kim',8:'Thổ',9:'Hỏa'};
 var KHAC={'Mộc':'Thổ','Thổ':'Thủy','Thủy':'Hỏa','Hỏa':'Kim','Kim':'Mộc'};
 var diem=0;
 if(b.trucSu==='Sinh'||b.trucSu==='Khai'||b.trucSu==='Hưu')diem+=2;
 if(b.trucSu==='Tử'||b.trucSu==='Kinh')diem-=2;
 if(gio.mon==='Sinh'||gio.mon==='Khai'||gio.mon==='Hưu')diem+=1;
 if(gio.mon==='Tử'||gio.mon==='Kinh'||gio.mon==='Thương')diem-=1;
 var hCon=HANH[b.canNgayCung],hViec=HANH[b.canGioCung];
 if(hCon&&hViec&&KHAC[hCon]===hViec)diem+=1;
 if(hCon&&hViec&&KHAC[hViec]===hCon)diem-=1;
 var v=String(viec||'');
 var ab=/đường\s*A/i.test(v)&&/đường\s*B/i.test(v);
 var han=(v.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/)||[])[0]||'';
 var so=function(re){var m=v.match(re);return m?parseFloat(String(m[1]).replace(',','.')):null;};
 var danh=so(/dành(?: được)?\s*([\d.,]+)\s*triệu/i);
 var gop=so(/góp\s*([\d.,]+)\s*triệu/i);
 var chia=so(/chia\s*([\d.,]+)\s*triệu/i);
 var chi=so(/chi cố định[^0-9]{0,24}([\d.,]+)\s*triệu/i); var chiTen='khoản chi cố định'; /* khachThuLuan0858 */
 if(chi===null){chi=so(/(?:thuê nhà|nhà con thuê|thuê)[^0-9]{0,16}([\d.,]+)\s*triệu/i); if(chi!==null)chiTen='tiền thuê nhà';}
 if(chi===null){chi=so(/trả góp[^0-9]{0,16}([\d.,]+)\s*triệu/i); if(chi!==null)chiTen='khoản trả góp';}
 var luong=so(/lương[^0-9]{0,16}([\d.,]+)\s*triệu/i);
 var benKia=(v.match(/(em chồng|chị dâu|anh rể|chị gái|em trai|anh trai|em gái|chị họ|anh họ|em họ|bạn thân|bạn học cũ|đối tác|sếp cũ)/i)||[])[1]||'phía bên kia'; benKia=benKia.charAt(0).toLowerCase()+benKia.slice(1);
 var fmt=function(n){return (Math.round(n*10)/10).toString().replace('.',',');};
 var tinh=[];
 if(danh!==null&&gop!==null&&danh>=gop){
  tinh.push('góp '+fmt(gop)+' triệu, tức '+fmt(gop/danh*100)+'% khoản dành '+fmt(danh)+' triệu của con, thì con còn lại '+fmt(danh-gop)+' triệu'); /* khachThuLuan0858 */
  if(chi) tinh.push(chiTen+' '+fmt(chi)+' triệu mỗi tháng con kể thì phần còn lại đủ khoảng '+fmt((danh-gop)/chi)+' tháng '+chiTen); /* khachThuLuan0858 */
 }
 if(luong&&chi) tinh.push('lương '+fmt(luong)+' triệu trừ '+chiTen+' '+fmt(chi)+' triệu thì mỗi tháng con còn dư '+fmt(luong-chi)+' triệu trước chi khác'); /* khachThuLuan0858 */
 var mocChia=(v.match(/chia[^.]{0,40}?từ tháng\s*(\d{1,2})\/(\d{4})/i)||[]); /* khachThuLuan0858 */
 if(gop!==null&&chia) tinh.push('lời hứa chia '+fmt(chia)+' triệu mỗi tháng'+(mocChia[1]?' từ tháng '+mocChia[1]+'/'+mocChia[2]:'')+' thì khoảng '+fmt(gop/chia)+' tháng mới hoàn đủ số tiền góp, chưa tính rủi ro');
 var cua=function(mon){return {'Sinh':'cửa tiền và sự sinh sôi','Khai':'cửa mở việc, gặp người quyết','Hưu':'cửa nghỉ, hợp chờ và dưỡng sức','Thương':'cửa buôn bán nhưng dễ va chạm phần của ai','Đỗ':'cửa đóng, việc dễ tắc','Cảnh':'cửa trình bày, dễ nói cho đẹp hơn số thật','Tử':'cửa ngưng trệ, kỵ chốt việc lớn','Kinh':'cửa lo lắng, cần nói rõ và kiểm tra giấy tờ'}[mon]||'một cửa cần con kiểm chứng bằng việc thật';};
 var p=[];
 if(ab){
  var quaNua=(danh!==null&&gop!==null&&danh>0&&gop>danh/2); /* khachThuLuan0858: gop qua nua khoan danh chot duong giu */
  var chonA=diem>=2&&!quaNua;
  p.push('Thầy chốt: con chọn đường '+(chonA?'A':'B')+' trước. '+(chonA
   ?'Thế bàn nghiêng về phía việc có đường đi, nhưng con chỉ gật đầu khi giấy tờ và số liệu kiểm chứng được đã nằm trong tay con'+(han?' trước ngày '+han:'')+'. Điều duy nhất làm thầy đổi chốt: tới hạn ấy mà phía bên kia chưa đưa được giấy tờ, số liệu rõ ràng thì con quay về đường B, không gia hạn bằng lời hứa miệng.'
   :(quaNua?'Số tiền góp đã quá nửa khoản dành của con, thầy xét lại số tiền thì đường giữ tiền an toàn hơn lúc này, con giữ tiền và giữ quyền quyết trước. ':'Thế bàn chưa sáng cho việc dồn tiền lúc này, con giữ tiền và giữ quyền quyết trước. ')+'Điều duy nhất làm thầy đổi chốt: phía bên kia đưa được giấy tờ và số liệu kiểm chứng được'+(han?' trước ngày '+han:'')+', ghi rõ phần của con và cách rút ra khi việc không như hứa, khi ấy con mới xét lại đường A.'));
 }else{
  p.push('Kết luận trước (bàn này không chắc 100%, thầy luận tối đa theo thế bàn): '+(diem>=2
   ?'việc con hỏi có đường đi, nhưng con chỉ tiến khi điều kiện kiểm chứng được đã rõ trước lúc gật đầu.'
   :diem<=-2?'việc con hỏi chưa nên chốt lớn lúc này, điểm tắc phải gỡ trước đã.'
   :'việc con hỏi ở thế giằng co, được hay không nằm ở điều kiện con đặt ra, không nằm ở lời hứa của bên kia.'));
 }
 if(tinh.length) p.push('Thầy tính bằng đúng số con kể: '+tinh.join('; ')+'. Con nhìn các con số ấy trước khi nghe bất kỳ lời hứa nào, vì đó là phần con thật sự đặt lên bàn.');
 p.push('Phía con đang ở '+cua(ngay.mon)+'. '+(KHAC[hCon]===hViec
  ?'Thế của con chủ động hơn phía việc, con giữ được quyền quyết nếu con không để ai thúc ép.'
  :KHAC[hViec]===hCon?'Phía việc đang ép thế của con, con càng phải giữ tiền, giữ giấy tờ và không trả lời khi đang bị thúc.'
  :'Thế của con và phía việc ngang nhau, bên nào có giấy tờ rõ hơn thì bên ấy giữ quyền quyết.'));
 p.push('Phía việc và '+benKia+' đang ở '+cua(gio.mon)+'. Nhịp việc lúc này là '+cua(b.trucSu)+(ab&&!chonA?'; cửa ấy là đường lui để con kiểm tra kỹ trước hạn, không phải dấu hiệu gật đầu góp tiền ngay':'')+', nên con quay về giấy tờ, con số và ngày hẹn cụ thể, không quyết chỉ bằng cảm xúc hay lời trình bày.'); /* khachThuLuan0138 */
 p.push('Việc con làm tiếp'+(han?' trước ngày '+han:'')+': một, yêu cầu phía bên kia đưa giấy tờ và số liệu kiểm tra được, ghi rõ phần của con; hai, viết điều kiện được và chưa được thành con số của chính con; ba, chưa đủ hai điều trên thì con giữ phương án hiện tại, không dồn hết tiền vào một phía.');
 p.push('Dấu hiệu luận đúng: '+(ab&&!chonA
   ?'tới '+(han?'ngày '+han:'hạn con đặt')+' phía bên kia vẫn chưa đưa được giấy tờ, số liệu rõ ràng, hoặc cứ thúc con trả lời trước khi con kịp kiểm tra.'
   :'phía bên kia đưa được cam kết có giấy tờ, con số và ngày hẹn rõ ràng đúng như đã hứa.')
  +' Dấu hiệu luận sai: '+(ab&&!chonA
   ?'phía bên kia đưa đủ giấy tờ, số liệu minh bạch và giữ đúng mọi mốc đã hẹn ngay từ đầu, khi ấy con báo lại để thầy xem lại bàn.'
   :'tới hạn phía bên kia vẫn chưa đưa được giấy tờ, số liệu rõ ràng như đã hứa, khi ấy con báo lại để thầy xem lại bàn.')); /* khachThuLuan0858 */
 p.push('Thầy hỏi con một điều: trong việc này, người giữ quyền quyết cuối là ai, và '+benKia+' đã hứa điều gì có thể kiểm chứng được bằng giấy tờ'+(han?' trước ngày '+han:'')+'?'); /* khachThuLuan0138 */
 return p;}
root.KyMon={lapBan:lapBan,luan:luan,CUNG:CUNG};
if(typeof module!=='undefined')module.exports=root.KyMon;
})(typeof window!=='undefined'?window:globalThis);
