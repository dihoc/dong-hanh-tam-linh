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
function dayIndex(y,m,d){var ms=Date.UTC(y,m-1,d);var anchor=Date.UTC(1949,9,1);var i=Math.round((ms-anchor)/86400000)%60;return ((i%60)+60)%60;} /* kyMonTarot1516: ngay truoc moc neo khong am, can hien thi trung can luan */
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
var SAO_Y={'Thiên Bồng':'sao biến động, cần kiểm chứng','Thiên Nhuế':'sao trì trệ, cần chăm gốc','Thiên Xung':'sao nhanh, hợp việc dứt khoát khi giấy tờ rõ','Thiên Phụ':'sao văn thư, hợp giấy tờ rõ ràng','Thiên Cầm':'sao giữ trục, hợp việc đi từng bước','Thiên Tâm':'sao cần số liệu rõ trước khi quyết','Thiên Trụ':'sao miệng lưỡi, cần nói rõ bằng giấy','Thiên Nhậm':'sao gánh việc dài, tiền về chậm','Thiên Anh':'sao danh tiếng, cần giữ nhịp chậm'};
var THAN_Y={'Trực Phù':'thần chủ việc, nơi quyền quyết tụ lại','Đằng Xà':'thần dây dưa, việc dễ vòng vo khó dứt','Thái Âm':'thần ẩn, hợp làm kín, nhờ người sau màn','Lục Hợp':'thần hòa hợp, hợp đàm phán, ký kết, mai mối','Bạch Hổ':'thần cứng rắn, dễ va chạm quyền lực','Huyền Vũ':'thần mờ ám, coi chừng lời hứa thiếu giấy tờ','Cửu Địa':'thần giữ, hợp thủ, tích lũy, chờ thời','Cửu Thiên':'thần bay cao, hợp mở rộng, đi xa, phô trương'};

/* kiemKhach1222-1433: luan EN/ZH + dich thuat ngu ban */
var TERM_EN={'Giáp':'Jia','Ất':'Yi','Bính':'Bing','Đinh':'Ding','Mậu':'Wu','Kỷ':'Ji','Canh':'Geng','Tân':'Xin','Nhâm':'Ren','Quý':'Gui','Tý':'Zi','Sửu':'Chou','Dần':'Yin','Mão':'Mao','Thìn':'Chen','Tỵ':'Si','Ngọ':'Wu','Mùi':'Wei','Thân':'Shen','Dậu':'You','Tuất':'Xu','Hợi':'Hai','Thiên Bồng':'Tian Peng','Thiên Nhuế':'Tian Rui','Thiên Xung':'Tian Chong','Thiên Phụ':'Tian Fu','Thiên Cầm':'Tian Qin','Thiên Tâm':'Tian Xin','Thiên Trụ':'Tian Zhu','Thiên Nhậm':'Tian Ren','Thiên Anh':'Tian Ying','Hưu':'Xiu','Tử':'Si','Thương':'Shang','Đỗ':'Du','Khai':'Kai','Kinh':'Jing','Sinh':'Sheng','Cảnh':'Jing','Khảm':'Kan','Khôn':'Kun','Chấn':'Zhen','Tốn':'Xun','Trung':'Middle','Càn':'Qian','Đoài':'Dui','Cấn':'Gen','Ly':'Li','Trực Phù':'Zhi Fu','Đằng Xà':'Teng She','Thái Âm':'Tai Yin','Lục Hợp':'Liu He','Bạch Hổ':'Bai Hu','Huyền Vũ':'Xuan Wu','Cửu Địa':'Jiu Di','Cửu Thiên':'Jiu Tian','Đông chí':'Dongzhi (winter solstice)','Tiểu hàn':'Xiaohan','Đại hàn':'Dahan','Lập xuân':'Lichun','Vũ thủy':'Yushui','Kinh trập':'Jingzhe','Xuân phân':'Chunfen (spring equinox)','Thanh minh':'Qingming','Cốc vũ':'Guyu','Lập hạ':'Lixia','Tiểu mãn':'Xiaoman','Mang chủng':'Mangzhong','Hạ chí':'Xiazhi (summer solstice)','Tiểu thử':'Xiaoshu','Đại thử':'Dashu','Lập thu':'Liqiu','Xử thử':'Chushu','Bạch lộ':'Bailu','Thu phân':'Qiufen (autumn equinox)','Hàn lộ':'Hanlu','Sương giáng':'Shuangjiang','Lập đông':'Lidong','Tiểu tuyết':'Xiaoxue','Đại tuyết':'Daxue','Thượng':'Upper','Hạ':'Lower','Cầm':'Qin'};
var TERM_ZH={'Giáp':'甲','Ất':'乙','Bính':'丙','Đinh':'丁','Mậu':'戊','Kỷ':'己','Canh':'庚','Tân':'辛','Nhâm':'壬','Quý':'癸','Tý':'子','Sửu':'丑','Dần':'寅','Mão':'卯','Thìn':'辰','Tỵ':'巳','Ngọ':'午','Mùi':'未','Thân':'申','Dậu':'酉','Tuất':'戌','Hợi':'亥','Thiên Bồng':'天蓬','Thiên Nhuế':'天芮','Thiên Xung':'天冲','Thiên Phụ':'天辅','Thiên Cầm':'天禽','Thiên Tâm':'天心','Thiên Trụ':'天柱','Thiên Nhậm':'天任','Thiên Anh':'天英','Hưu':'休','Tử':'死','Thương':'伤','Đỗ':'杜','Khai':'开','Kinh':'惊','Sinh':'生','Cảnh':'景','Khảm':'坎','Khôn':'坤','Chấn':'震','Tốn':'巽','Trung':'中','Càn':'乾','Đoài':'兑','Cấn':'艮','Ly':'离','Trực Phù':'直符','Đằng Xà':'腾蛇','Thái Âm':'太阴','Lục Hợp':'六合','Bạch Hổ':'白虎','Huyền Vũ':'玄武','Cửu Địa':'九地','Cửu Thiên':'九天','Đông chí':'冬至','Tiểu hàn':'小寒','Đại hàn':'大寒','Lập xuân':'立春','Vũ thủy':'雨水','Kinh trập':'惊蛰','Xuân phân':'春分','Thanh minh':'清明','Cốc vũ':'谷雨','Lập hạ':'立夏','Tiểu mãn':'小满','Mang chủng':'芒种','Hạ chí':'夏至','Tiểu thử':'小暑','Đại thử':'大暑','Lập thu':'立秋','Xử thử':'处暑','Bạch lộ':'白露','Thu phân':'秋分','Hàn lộ':'寒露','Sương giáng':'霜降','Lập đông':'立冬','Tiểu tuyết':'小雪','Đại tuyết':'大雪','Thượng':'上','Hạ':'下','Cầm':'禽'};
function dich(s,lang){var m=lang==='zh'?TERM_ZH:TERM_EN;var out=String(s||'');
 Object.keys(m).sort(function(a,b){return b.length-a.length;}).forEach(function(k){
  out=out.split(k).join(m[k]);out=out.split(k.toUpperCase()).join(m[k].toUpperCase());});
 return out;}
function luanLang(b,viec,lang){var zh=lang==='zh';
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
 var ab=zh?(/方案\s*A|路线\s*A/.test(v)&&/方案\s*B|路线\s*B/.test(v)):(/(path|option)\s*A/i.test(v)&&/(path|option)\s*B/i.test(v));
 var han=(v.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/)||[])[0]||'';
 var so=function(re){var mm=v.match(re);return mm?parseFloat(String(mm[1]).replace(',','.')):null;};
 var danh,gop,chia,chi,luong,unit;
 if(zh){unit='万';danh=so(/存了?\s*([\d.,]+)\s*万/);gop=so(/(?:投入|出资)\s*([\d.,]+)\s*万/);chia=so(/分红\s*([\d.,]+)\s*万/);chi=so(/房租[^0-9]{0,12}([\d.,]+)\s*万/);luong=so(/工资[^0-9]{0,12}([\d.,]+)\s*万/);}
 else{unit=' million';danh=so(/saved\s*([\d.,]+)\s*million/i);gop=so(/(?:contribute|invest|put in)\s*([\d.,]+)\s*million/i);chia=so(/(?:share|dividend|payout)[^0-9]{0,16}([\d.,]+)\s*million/i);chi=so(/rent[^0-9]{0,16}([\d.,]+)\s*million/i);luong=so(/salary[^0-9]{0,16}([\d.,]+)\s*million/i);}
 var fmt=function(n){return (Math.round(n*10)/10).toString();};
 var tinh=[];
 if(danh!==null&&gop!==null&&danh>=gop){
  tinh.push(zh?('投入'+fmt(gop)+'万，占你存下的'+fmt(danh)+'万的'+fmt(gop/danh*100)+'%，你还剩'+fmt(danh-gop)+'万')
   :('contributing '+fmt(gop)+unit+' is '+fmt(gop/danh*100)+'% of the '+fmt(danh)+unit+' you have saved, leaving you '+fmt(danh-gop)+unit));
  if(chi)tinh.push(zh?('按房租每月'+fmt(chi)+'万算，剩下的钱约够'+fmt((danh-gop)/chi)+'个月房租')
   :('at rent of '+fmt(chi)+unit+' a month, what remains covers about '+fmt((danh-gop)/chi)+' months of rent'));}
 if(luong&&chi)tinh.push(zh?('工资'+fmt(luong)+'万减房租'+fmt(chi)+'万，每月还剩'+fmt(luong-chi)+'万（未算其他开支）')
  :('salary '+fmt(luong)+unit+' minus rent '+fmt(chi)+unit+' leaves '+fmt(luong-chi)+unit+' a month before other costs'));
 if(gop!==null&&chia)tinh.push(zh?('承诺每月分红'+fmt(chia)+'万，约'+fmt(gop/chia)+'个月才回本，还未算风险')
  :('a promised payout of '+fmt(chia)+unit+' a month needs about '+fmt(gop/chia)+' months just to return your contribution, before risk'));
 var cua=function(mon){return zh?({'Sinh':'生门，主钱财与生长','Khai':'开门，主事情打开、见到能拍板的人','Hưu':'休门，宜等待、养力、轻谈','Thương':'伤门，易摩擦、争执','Đỗ':'杜门，事情易堵，宜守','Cảnh':'景门，宜呈现，但易把话说得比数字漂亮','Tử':'死门，事情停滞，不宜定大事','Kinh':'惊门，易忧虑，须把话说清、查文件'}[mon]||'一个需要你用实事验证的门')
  :({'Sinh':'the gate of gain and growth','Khai':'the open gate, for meeting the decision-maker','Hưu':'the resting gate, for waiting and regaining strength','Thương':'the gate of friction, where arguments come easily','Đỗ':'the closed gate, where things get blocked','Cảnh':'the gate of presentation, where words can outshine the numbers','Tử':'the gate of endings, where things stall','Kinh':'the gate of alarm, where papers must be checked'}[mon]||'a gate you must test against real facts');};
 var p=[],chonA=false;
 if(ab){var quaNua=(danh!==null&&gop!==null&&danh>0&&gop>danh/2);chonA=diem>=2&&!quaNua;
  if(zh)p.push('老师先定：你先选'+(chonA?'方案A':'方案B')+'。'+(chonA
   ?'盘势偏向事情有路可走，但只有可核查的文件和数字已经在你手里'+(han?'（'+han+'之前）':'')+'，你才点头。唯一让老师改定的一点：到那期限对方仍拿不出清楚的文件和数字，你就回到方案B，不用口头承诺延期。'
   :(quaNua?'投入已超过你存下的一半，老师按数字再看，此时守钱更稳，你先守住钱和决定权。':'盘势此时还不亮，不宜把钱压上去，你先守住钱和决定权。')+'唯一让老师改定的一点：对方在'+(han?han+'之前':'你定的期限前')+'拿出可核查的文件和数字，写清你的份额和事情不如承诺时如何退出，那时你再重新考虑方案A。'));
  else p.push('The teacher settles it first: choose '+(chonA?'path A':'path B')+' first. '+(chonA
   ?'The chart leans towards a way through, but only nod once verifiable papers and numbers are in your hands'+(han?' before '+han:'')+'. The one thing that changes this call: if by that date the other side still has no clear papers and numbers, return to path B and do not extend on spoken promises.'
   :(quaNua?'The contribution is more than half of what you have saved; reckoning by the numbers, keeping your money is safer now, so hold your money and your right to decide.':'The chart is not bright for committing money now; hold your money and your right to decide.')+' The one thing that changes this call: the other side produces verifiable papers and numbers'+(han?' before '+han:'')+', stating your share and how you exit if things differ from the promise; only then reconsider path A.'));
 }else{
  if(zh)p.push('先说结论（此盘并非百分之百确定，老师按盘势尽力解读）：'+(diem>=2?'你问的事有路可走，但只有可核查的条件在点头前已经清楚，你才往前。':diem<=-2?'你问的事此时不宜定大事，先把堵点解开。':'你问的事势均力敌，成不成在于你定的条件，不在于对方的承诺。'));
  else p.push('Conclusion first (no chart is 100% certain; the teacher reads it as fully as the chart allows): '+(diem>=2?'the matter you ask about has a way through, but only proceed once verifiable conditions are clear before you nod.':diem<=-2?'the matter you ask about should not be settled big right now; clear the blockage first.':'the matter you ask about is evenly balanced; whether it works rests on the conditions you set, not on the other side\u2019s promises.'));
 }
 if(tinh.length)p.push(zh?('老师用你说的数字算：'+tinh.join('；')+'。在听任何承诺之前先看这些数字，因为那才是你真正摆上桌的部分。')
  :('The teacher reckons with your own numbers: '+tinh.join('; ')+'. Look at those numbers before any promise, because that is what you truly put on the table.'));
 if(zh){p.push('你这一方在'+cua(ngay.mon)+'。'+(KHAC[hCon]===hViec?'你的势比事情更主动，只要不被催促，你握得住决定权。':KHAC[hViec]===hCon?'事情的势正压着你，你更要守钱、守文件，被催时不答复。':'你与事情势均力敌，谁的文件更清楚，谁握决定权。'));
  p.push('事情与对方在'+cua(gio.mon)+'。此时的节奏是'+cua(b.trucSu)+(ab&&!chonA?'；这道门是让你在期限前查清的退路，不是立刻出资点头的信号':'')+'，所以回到文件、数字和具体日期，不要只凭感觉或对方的讲述决定。');
  p.push('你接下来做'+(han?'（'+han+'之前）':'')+'：一，要求对方拿出可核查的文件和数字，写清你的份额；二，把行与不行的条件写成你自己的数字；三，这两点未齐，就保持现有方案，不把钱全压在一边。');
  p.push('解读对的迹象：'+(ab&&!chonA?'到'+(han?han:'你定的期限')+'对方仍拿不出清楚的文件和数字，或一直催你在查清前答复。':'对方拿出有文件、数字和明确日期的承诺，并如约做到。')+'解读错的迹象：'+(ab&&!chonA?'对方从一开始就拿出齐全透明的文件和数字，并守住每个约定的节点，那时告诉老师，老师重新看盘。':'到期限对方仍拿不出如承诺般清楚的文件和数字，那时告诉老师，老师重新看盘。'));
  p.push('老师问你一句：这件事最后谁握决定权，对方承诺了什么能用文件核查的事'+(han?'（'+han+'之前）':'')+'？');
 }else{p.push('Your side stands at '+cua(ngay.mon)+'. '+(KHAC[hCon]===hViec?'Your position is the more active one; you keep the right to decide as long as nobody rushes you.':KHAC[hViec]===hCon?'The matter presses on your position, so guard your money and papers all the more, and do not answer while being rushed.':'You and the matter are evenly matched; whichever side has clearer papers holds the decision.'));
  p.push('The matter and the other side stand at '+cua(gio.mon)+'. The rhythm right now is '+cua(b.trucSu)+(ab&&!chonA?'; that gate is your way back to check carefully before the deadline, not a sign to commit money at once':'')+', so return to papers, numbers and concrete dates, and do not decide on feeling or presentation alone.');
  p.push('What you do next'+(han?' before '+han:'')+': one, require the other side to produce verifiable papers and numbers stating your share; two, write your yes and no conditions as your own numbers; three, until both are met, keep your present plan and do not put all your money on one side.');
  p.push('Sign the reading is right: '+(ab&&!chonA?'by '+(han?han:'your deadline')+' the other side still has no clear papers and numbers, or keeps pressing you to answer before you can check.':'the other side produces a commitment with papers, numbers and clear dates, and keeps it as promised.')+' Sign the reading is wrong: '+(ab&&!chonA?'the other side produces complete, transparent papers and numbers from the start and keeps every agreed milestone; tell the teacher then, and the chart will be read again.':'by the deadline the other side still has no clear papers and numbers as promised; tell the teacher then, and the chart will be read again.'));
  p.push('One question from the teacher: in this matter, who holds the final decision, and what has the other side promised that can be verified on paper'+(han?' before '+han:'')+'?');
 }
 return p;}

function luan(b,viec,lang){ if(lang==='en'||lang==='zh')return luanLang(b,viec,lang); /* khachThuLuan1824 */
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
 var ab=(/đường\s*A/i.test(v)||/(^|[\s.])A là(?=[\s,])/.test(v))&&(/đường\s*B/i.test(v)||/(^|[\s.])B là(?=[\s,])/.test(v)); /*doiB90_2147*/
 var han=(v.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/)||[])[0]||'';
 var so=function(re){var m=v.match(re);return m?parseFloat(String(m[1]).replace(',','.')):null;};
 var danh=so(/dành(?: được)?\s*([\d.,]+)\s*triệu/i);
 var gop=so(/góp\s*([\d.,]+)\s*triệu/i);
 var chia=so(/(?:hứa\s*(?:trả|chia)|chia|trả)\s*([\d.,]+)\s*triệu/i); var huaNhan=/hứa\s*trả/i.test(v)&&!/hứa\s*chia/i.test(v)?'trả':'chia'; /*doiB90_2147*/
 var chi=so(/chi cố định[^0-9]{0,24}([\d.,]+)\s*triệu/i); var chiTen='khoản chi cố định'; /* khachThuLuan0858 */
 if(chi===null){chi=so(/(?:thuê nhà|nhà con thuê|thuê)[^0-9]{0,16}([\d.,]+)\s*triệu/i); if(chi!==null)chiTen='tiền thuê nhà';}
 if(chi===null){chi=so(/trả góp[^0-9]{0,16}([\d.,]+)\s*triệu/i); if(chi!==null)chiTen='khoản trả góp';}
 var luong=so(/lương[^0-9]{0,16}([\d.,]+)\s*triệu/i);
 var benKia=(v.match(/(cậu ruột|dì ruột|mợ|thím|dượng|cậu|dì|chú|bác|cô|anh vợ|chị vợ|em vợ|anh chồng|chị chồng|em chồng|anh họ|chị họ|em họ|anh rể|em rể|chị dâu|em dâu|anh trai|chị gái|em trai|em gái|bạn thân|đồng nghiệp|trưởng phòng|sếp cũ|đối tác|người quen)/i)||[])[1]||'phía bên kia'; /*doiB90_2147*/ var tenCon=(v.match(/tên\s+([A-ZÀ-Ỹ][a-zà-ỹ]+)/)||[])[1]||''; var viecTen=(v.match(/mở\s+([^,.;]{3,40}?)(?:,| hứa| A là| B là|$)/i)||[])[1]||''; var defA=(v.match(/(?:đường\s*A|A)\s*(?:là|:)\s*([^.;]+)/i)||[])[1]||''; var defB=(v.match(/(?:đường\s*B|B)\s*(?:là|:)\s*([^.;]+)/i)||[])[1]||''; benKia=benKia.charAt(0).toLowerCase()+benKia.slice(1);
 var fmt=function(n){return (Math.round(n*10)/10).toString().replace('.',',');};
 var giayM=v.match(/chưa (?:có )?([^,.;+]{3,60}?)(?: và | \+ )([^,.;]{3,60}?)(?:,|;| A là| B là| hẹn|$)/i); var giayTxt=(giayM&&/(giấy|hợp đồng|bảng kê|chứng|biên bản|sổ)/i.test(giayM[1]+giayM[2]))?giayM[1].trim()+' và '+giayM[2].trim():''; /*khachThuLuan0118kyMon: goi dung hai mon giay con thieu*/
 var tinh=[];
 if(danh!==null&&gop!==null&&danh>=gop){
  tinh.push('góp '+fmt(gop)+' triệu, tức '+fmt(gop/danh*100)+'% khoản dành '+fmt(danh)+' triệu của con, thì con còn lại '+fmt(danh-gop)+' triệu'); /* khachThuLuan0858 */
  if(chi) tinh.push(chiTen+' '+fmt(chi)+' triệu mỗi tháng con kể thì phần còn lại đủ khoảng '+fmt((danh-gop)/chi)+' tháng '+chiTen); /* khachThuLuan0858 */
 }
 if(luong&&chi) tinh.push('lương '+fmt(luong)+' triệu trừ '+chiTen+' '+fmt(chi)+' triệu thì mỗi tháng con còn dư '+fmt(luong-chi)+' triệu trước chi khác'); /* khachThuLuan0858 */
 var mocChia=(v.match(/(?:chia|trả)[^.]{0,40}?(?:kể từ|từ) tháng\s*(\d{1,2})\/(\d{4})/i)||[]); /*doiB90_2147*/ /* khachThuLuan0858 */
 if(gop!==null&&chia) tinh.push('lời hứa '+huaNhan+' '+fmt(chia)+' triệu mỗi tháng'+(mocChia[1]?' từ tháng '+mocChia[1]+'/'+mocChia[2]:'')+' thì khoảng '+fmt(gop/chia)+' tháng mới hoàn đủ số tiền góp, chưa tính rủi ro');
 var cua=function(mon){return {'Sinh':'cửa tiền, hợp việc sinh lời khi số liệu rõ','Khai':'cửa mở việc, hợp gặp mặt ký giấy','Hưu':'cửa nghỉ, hợp chờ và giữ tiền','Thương':'cửa buôn bán, phải ghi rõ phần của từng người','Đỗ':'cửa đóng, việc dễ tắc','Cảnh':'cửa trình bày, phải nói đúng số trên giấy','Tử':'cửa ngưng trệ, tránh chốt việc lớn','Kinh':'cửa cần nói rõ và kiểm tra giấy tờ'}[mon]||'một cửa cần con kiểm chứng bằng việc thật';};
 var p=[];
 if(ab){
  var quaNua=(danh!==null&&gop!==null&&danh>0&&gop>danh/2); /* khachThuLuan0858: gop qua nua khoan danh chot duong giu */
  var chonA=diem>=2&&!quaNua;
  p.push('Thầy chốt: '+(tenCon?'con '+tenCon+' ':'con ')+'chọn đường '+(chonA?'A':'B')+' trước'+((chonA?defA:defB)?' ('+(chonA?defA:defB).trim()+')':'')+(viecTen?' trong việc mở '+viecTen.trim()+' với '+benKia:'')+'. '+(chonA
   ?'Thế bàn nghiêng về phía việc có đường đi, nhưng con chỉ gật đầu khi giấy tờ và số liệu kiểm chứng được đã nằm trong tay con'+(han?' trước ngày '+han:'')+'. Điều duy nhất làm thầy đổi chốt: tới hạn ấy mà '+benKia+' chưa đưa được giấy tờ ghi rõ số tiền, mức '+huaNhan+', đường rút vốn'+(giayTxt?' kèm '+giayTxt:'')+' thì con quay về đường B, không gia hạn bằng lời hứa miệng.'
   :(quaNua?'Số tiền góp đã quá nửa khoản dành của con, đường giữ tiền an toàn hơn lúc này, con giữ tiền và giữ quyền quyết trước. ':'Thế bàn chưa sáng cho việc dồn tiền lúc này, con giữ tiền và giữ quyền quyết trước. ')+'Điều duy nhất làm thầy đổi chốt: '+benKia+' đưa được giấy tờ ghi rõ số tiền, mức '+huaNhan+', ngày bắt đầu, đường rút vốn'+(giayTxt?' kèm '+giayTxt:'')+(danh!==null?', và khoản góp giảm còn không quá '+fmt(danh/2)+' triệu (không quá nửa tiền con dành)':'')+(han?' trước ngày '+han:'')+', ghi rõ phần của con và cách rút ra khi việc không như hứa, khi ấy con mới xét lại đường A.'));
 }else{
  p.push('Kết luận trước (bàn này không chắc 100%, thầy luận tối đa theo thế bàn): '+(diem>=2
   ?'việc con hỏi có đường đi, nhưng con chỉ tiến khi điều kiện kiểm chứng được đã rõ trước lúc gật đầu.'
   :diem<=-2?'việc con hỏi chưa nên chốt lớn lúc này, điểm tắc phải gỡ trước đã.'
   :'việc con hỏi ở thế giằng co, được hay không nằm ở điều kiện con đặt ra, không nằm ở lời hứa của bên kia.'));
 }
 if(ab&&(defA||defB))p.push('Hai đường con kể: đường A là '+defA.trim().replace(/,?\s*B là.*$/,'')+'; đường B là '+defB.trim()+'. Đường A chỉ thắng khi '+benKia+' đưa đủ bốn mục trên giấy'+(danh!==null?' và khoản góp không quá '+fmt(danh/2)+' triệu':'')+(han?' trước ngày '+han:'')+'; thiếu một mục, đường A gãy. Đường B thắng khi con giữ nguyên khoản dành và trả lời đúng hạn.'); /*doiB95 doiB95b*/
 if(tinh.length) p.push('Thầy tính bằng đúng số con kể: '+tinh.join('; ')+'. Con nhìn các con số ấy trước khi nghe bất kỳ lời hứa nào, vì đó là phần con thật sự đặt lên bàn.');
 p.push('Phía con ở cung '+b.canNgayCung+', '+cua(ngay.mon)+', '+(SAO_Y[ngay.sao]||'sao cần kiểm chứng bằng việc thật')+' (tên riêng trong bảng chi tiết, con không cần nhớ). '+(KHAC[hCon]===hViec
  ?'Thế của con chủ động hơn phía việc, con giữ được quyền quyết nếu con không để ai thúc ép.'
  :KHAC[hViec]===hCon?'Phía việc đang ép thế của con, con càng phải giữ tiền, giữ giấy tờ và không trả lời khi đang bị thúc.'
  :'Thế của con và phía việc ngang nhau, bên nào có giấy tờ rõ hơn thì bên ấy giữ quyền quyết.'));
 p.push('Phía việc'+(viecTen?' mở '+viecTen.trim():'')+' và '+benKia+' ở cung '+b.canGioCung+', '+cua(gio.mon)+', '+(SAO_Y[gio.sao]||'sao cần kiểm chứng bằng việc thật')+'. Nhịp việc lúc này là '+cua(b.trucSu)+(ab&&!chonA?'; cửa ấy là đường lui để con kiểm tra kỹ trước hạn, không phải dấu hiệu gật đầu góp tiền ngay':'')+', nên con quay về giấy tờ, con số và ngày hẹn cụ thể, không quyết khi giấy tờ chưa rõ.'); /* khachThuLuan0138 */
 p.push('Việc con làm tiếp: 1) hôm nay con nhắn ' /*doiB95*/+benKia+' xin '+(giayTxt?giayTxt+' cùng ':'')+'bảng thu chi bằng văn bản; 2) trong tuần này con tự tính lại tiền còn lại và số tháng dự phòng ở trên; 3) '+(han?'trước ngày '+han:'trước hạn con nêu')+' con trả lời một đường cho rõ. Câu con nói được ngay: “'+(benKia.charAt(0).toUpperCase()+benKia.slice(1))+' cho con xem giấy ghi số tiền, mức '+huaNhan+' và cách rút vốn trước '+(han||'hạn con phải trả lời')+', chưa có giấy con chưa góp được.”'); /*doiB90_2147*/
 p.push('Dấu hiệu luận đúng: '+(ab&&!chonA
   ?'tới '+(han?'ngày '+han:'hạn con đặt')+' '+benKia+' vẫn chưa đưa đủ bốn mục trên giấy (số tiền, mức '+huaNhan+', ngày bắt đầu, đường rút vốn)'+(giayTxt?' kèm '+giayTxt:'')+(danh!==null?', hoặc khoản góp vẫn quá '+fmt(danh/2)+' triệu':'')+', đó là dấu giữ đường B.'
   :benKia+' đưa đủ bốn mục trên giấy đúng như đã hứa.')
  +' Dấu hiệu luận sai: '+(ab&&!chonA
   ?benKia+' đưa đủ bốn mục trên giấy'+(giayTxt?' kèm '+giayTxt:'')+' và khoản góp giảm còn không quá '+(danh!==null?fmt(danh/2):'')+' triệu, khi ấy con báo lại để thầy xem lại bàn, thầy không giữ chốt cũ.'
   :'tới hạn '+benKia+' vẫn chưa đưa đủ bốn mục trên giấy như đã hứa, khi ấy con dừng lại và báo thầy xem lại bàn.')); /* khachThuLuan0858 */
 p.push('Thầy hỏi con: trước '+(han||'hạn con phải trả lời')+', điều gì phía '+benKia+' chưa đưa ra giấy cho con kiểm?'); /*doiB95*/
 return p;}
root.KyMon={lapBan:lapBan,luan:luan,CUNG:CUNG,dich:dich};
if(typeof module!=='undefined')module.exports=root.KyMon;
})(typeof window!=='undefined'?window:globalThis);
