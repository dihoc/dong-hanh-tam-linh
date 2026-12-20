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
function luan(b,viec){
 var phu=b.cung[b.trucPhuCung],su=b.cung[b.trucSuCung];
 var ngay=b.cung[b.canNgayCung],gio=b.cung[b.canGioCung];
 var cat=b.trucSu==='Sinh'||b.trucSu==='Khai'||b.trucSu==='Hưu';
 var hung=b.trucSu==='Tử'||b.trucSu==='Kinh';
 var cungTxt=function(c){var o=b.cung[c];return 'cung '+c+' ('+CUNG[c]+'), '+o.mon+' môn, '+o.sao+', thần '+o.than+(o.cach?', cách '+o.cach:'');};
 var p=[];
 p.push('Kết luận trước (bàn này không chắc 100%, thầy luận tối đa theo thế bàn): việc '+(viec?'“'+viec+'”':'con hỏi')+' '+(cat?'có đường đi, nhưng chỉ đi được khi con chốt điều kiện kiểm chứng trước lúc gật đầu':hung?'chưa nên chốt việc lớn lúc này, điểm tắc phải gỡ trước đã':'ở thế giằng co, được hay không nằm ở điều kiện con đặt ra, không nằm ở lời hứa của bên kia')+'. Trực Phù '+b.trucPhu+' lạc '+cungTxt(b.trucPhuCung)+'; Trực Sử '+b.trucSu+' môn lạc '+cungTxt(b.trucSuCung)+'.');
 p.push('Phía con: can ngày '+b.canNgay+' nằm '+cungTxt(b.canNgayCung)+' — '+MON_Y[ngay.mon]+'; '+SAO_Y[ngay.sao]+'; '+THAN_Y[ngay.than]+'. Đây là thế của chính con trong việc này, con mạnh hay yếu ở đúng điểm ấy, đừng lấy cảm xúc nhất thời thay cho thế bàn.');
 p.push('Phía việc và bên kia: can giờ '+b.canGio+(b.canGio==='Giáp'?' ẩn theo '+b.anNghi:'')+' nằm '+cungTxt(b.canGioCung)+' — '+MON_Y[gio.mon]+'; '+SAO_Y[gio.sao]+'. Trực Sử '+b.trucSu+' môn cho nhịp việc: '+MON_Y[su.mon]+'.');
 p.push('Điểm nút của bàn: cách cục tại cung Trực Phù là '+(phu.cach||'không tên riêng')+', tại cung Trực Sử là '+(su.cach||'không tên riêng')+', tại cung can ngày là '+(ngay.cach||'không tên riêng')+'. Ba cách ấy là ba dấu thầy dựa vào, con đối chiếu với việc thật: dấu nào không khớp thực tế thì nói lại với thầy, bàn lập lại theo giờ hỏi mới chứ không ép việc theo bàn.');
 p.push('Thời điểm: tiết '+b.tiet+', '+b.nguyen+' nguyên, '+(b.duong?'Dương':'Âm')+' Độn '+b.cuc+' cục, tuần thủ '+b.tuanThu+' ẩn '+b.anNghi+'. Không vong giờ '+b.khongVong.gio+': cam kết rơi vào hai chi ấy dễ hứa mà chưa thành, con cần văn bản hoặc mốc kiểm chứng cụ thể, không nhận lời nói miệng.');
 p.push('Việc con làm tiếp: một, viết điều kiện được–chưa được thành con số và ngày hẹn do chính con đặt; hai, hỏi thẳng người giữ quyền quyết cuối và hạn họ trả lời; ba, chỉ tiến khi cam kết kiểm chứng được xuất hiện, chưa có thì lùi một nhịp giữ thế. Dấu hiệu luận đúng: bên kia đưa được cam kết có mốc; dấu hiệu luận sai: mọi thứ thông ngay không cần điều kiện, khi ấy con báo lại để thầy xem lại bàn.');
 p.push('Thầy hỏi con một điều: trong việc này, người giữ quyền quyết cuối là ai, và họ đã hứa điều gì có thể kiểm chứng được?');
 return p;}
root.KyMon={lapBan:lapBan,luan:luan,CUNG:CUNG};
if(typeof module!=='undefined')module.exports=root.KyMon;
})(typeof window!=='undefined'?window:globalThis);
