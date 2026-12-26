/* Đồng Hành — bộ dữ liệu gốc xuyên suốt (máy bên trong).
   Logic thầy chốt 16/12/2026 07:29, hội đồng bổ sung:
   1) Hồ sơ gốc một lần: ngày/giờ/nơi sinh (+ giới tính nếu khách chia sẻ).
   2) Máy dựng bức tranh nền: tứ trụ (năm/tháng/ngày/giờ), lá số cơ bản
      (cung mệnh/thân, cục, đại vận 10 năm, tiểu vận/lưu niên năm nay).
      Trung thực: chưa an sao đầy đủ, không phán sao hạn; trụ tháng theo
      tháng âm lịch (phần đọc thêm theo tiết khí đang kiểm chứng).
   3) Mọi câu hỏi sau đối chiếu nền này rồi chọn công cụ nhỏ theo phạm vi:
      cả đời/giai đoạn -> nền; năm -> nhịp năm; tháng/tuần/việc cụ thể ->
      máy việc nhỏ (Liên Hoa/Mai Hoa/Lục Hào bên trong); ngày/giờ -> ngày tốt.
   Khách chỉ thấy lời thường, không thuật ngữ. Dữ liệu chỉ ở máy khách. */
(function(){
"use strict";
var CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
var CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
var CAN_EL=["Mộc","Mộc","Hoả","Hoả","Thổ","Thổ","Kim","Kim","Thuỷ","Thuỷ"];
var CHI_EL=["Thuỷ","Thổ","Mộc","Mộc","Thổ","Hoả","Hoả","Thổ","Kim","Kim","Thổ","Thuỷ"];
var SINH={"Mộc":"Hoả","Hoả":"Thổ","Thổ":"Kim","Kim":"Thuỷ","Thuỷ":"Mộc"};
var KHAC={"Mộc":"Thổ","Thổ":"Thuỷ","Thuỷ":"Hoả","Hoả":"Kim","Kim":"Mộc"};
/* Nạp âm 30 cặp theo thứ tự lục thập hoa giáp, chỉ lấy hành */
var NAP_AM_EL=["Kim","Hoả","Mộc","Thổ","Kim","Hoả","Thuỷ","Thổ","Kim","Mộc",
"Thuỷ","Thổ","Hoả","Mộc","Thuỷ","Kim","Hoả","Mộc","Thổ","Kim",
"Hoả","Thuỷ","Thổ","Kim","Mộc","Thuỷ","Thổ","Hoả","Mộc","Thuỷ"];
var CUC_BY_EL={"Thuỷ":2,"Mộc":3,"Kim":4,"Thổ":5,"Hoả":6};
var EL_TRAIT={
"Mộc":"thích lớn lên và mở đường mới, hợp học điều mới, làm việc có ích lâu dài",
"Hoả":"ấm và sáng, làm người khác vui theo, hợp việc cần con có mặt và nói cho nhiều người nghe",
"Thổ":"bền và chắc, đáng tin, hợp gây dựng từ đầu, giữ lời và chăm sóc người thân",
"Kim":"rõ ràng và quyết đoán, hợp việc cần nề nếp và làm cho tốt",
"Thuỷ":"mềm và sâu, dễ đổi theo hoàn cảnh, hợp lắng nghe và tìm hiểu kỹ"};
var EL_SUPPORT={
"Mộc":"nghỉ ngơi đủ, gần cây xanh, và có người đỡ con nhẹ nhàng",
"Hoả":"một thói quen nhỏ mỗi ngày và những người cùng ý với con",
"Thổ":"ánh sáng, vận động đều đặn và những niềm vui nhỏ",
"Kim":"chỗ dựa chắc chắn, giấy tờ rõ ràng và người đáng tin",
"Thuỷ":"lịch rõ ràng, nề nếp vừa đủ và sự gọn gàng"};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/*tach3TheGioi2212: lang tu pathname (/en/ en, /cn/ zh, goc vi + ?lang= du phong),
  khong doc dhtl_lang; goi dich zh chua co thi tra null (chu Viet goc)*/
function pack(){try{var seg=location.pathname.split("/")[1];
 var l=seg==="en"?"en":seg==="cn"?"zh":"vi";
 /*loaiTiengAnh0543: goc chi tieng Viet*/
 return (window.DHTL_BASE_T||{})[l]||null}catch(e){return null}}
function tr(x){var p=pack();return p&&p.map&&p.map[x]?p.map[x]:x}
function tpl(k,vi,vars){var p=pack();var t=p&&p.tpl&&p.tpl[k]?p.tpl[k]:vi;if(vars)Object.keys(vars).forEach(function(x){t=t.split("{"+x+"}").join(vars[x])});return t}
function trLabel(x){var m=String(x||"").match(/^khoảng tuổi (\d+)–(\d+)$/);if(m)return tpl("ageRange","khoảng tuổi {a}–{b}",{a:m[1],b:m[2]});return tr(x)}
/*kiemKhach1440: moi moc "bay gio" cua nen la so theo gio Viet Nam nhu thanh ngay am/may chu, khong theo mui gio may khach*/
function vnNow1440(){try{var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(new Date());var o={};p.forEach(function(x){o[x.type]=+x.value});return new Date(o.year,o.month-1,o.day,o.hour%24,o.minute,o.second)}catch(e){return new Date()}}
function parseDob(t){t=String(t||"").trim();var d,mo,y,m;
 if(m=t.match(/^(\d{4})[\/\-. ](\d{1,2})[\/\-. ](\d{1,2})$/)){y=+m[1];mo=+m[2];d=+m[3]}
 else if(m=t.match(/^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{4}|\d{2})$/)){d=+m[1];mo=+m[2];y=+m[3];if(y<100)y+=y>30?1900:2000}
 else if(m=t.match(/^(\d{2})(\d{2})(\d{4})$/)){d=+m[1];mo=+m[2];y=+m[3];if(y<1900||y>2100){y=+t.slice(0,4);mo=+t.slice(4,6);d=+t.slice(6,8)}}
 else if(m=t.match(/^(\d{2})(\d{2})(\d{2})$/)){d=+m[1];mo=+m[2];y=+m[3];y+=y>30?1900:2000}
 else return null;
 var dt=new Date(y,mo-1,d);
 var _vn1440=vnNow1440();
 if(y<1900||mo<1||mo>12||d<1||dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d||dt>new Date(_vn1440.getFullYear(),_vn1440.getMonth(),_vn1440.getDate()))return null;/*kiemKhach1440: ngay sinh tuong lai khong lap nen*/
 return{d:d,mo:mo,y:y}}
function fmtDob(b){return (b.d<10?"0":"")+b.d+"/"+(b.mo<10?"0":"")+b.mo+"/"+b.y}
function pillarName(p){return p?CAN[p.can]+" "+CHI[p.chi]:null}
function sexagenaryIndex(p){for(var i=0;i<60;i++)if(i%10===p.can&&i%12===p.chi)return i;return 0}
function napAmEl(p){return NAP_AM_EL[Math.floor(sexagenaryIndex(p)/2)]}
function relation(el,me){
 if(el===me)return{key:"same",text:"hợp với con, con cứ giữ việc đang làm"};
 if(SINH[el]===me)return{key:"support",text:"đỡ con, con nhờ người giúp cũng tốt"};
 if(SINH[me]===el)return{key:"output",text:"con cho đi nhiều và hay nghĩ ra điều mới, nhớ giữ sức cho con nhé"};
 if(KHAC[me]===el)return{key:"control",text:"con tự quyết được, cứ làm từng bước rõ ràng"};
 return{key:"pressure",text:"có chút áp lực, con đi chậm thôi, giấy tờ làm cho rõ, đừng cãi nhau với ai"}};
function lifeStage(age){
 if(age<13)return"lúc gieo hạt: học, gia đình và thói quen tốt là quý nhất";
 if(age<23)return"lúc mở đường: học nghề, thử sức và chọn người đi cùng con";
 if(age<33)return"lúc gây dựng công việc và tổ ấm: chắc chắn quan trọng hơn nhanh";
 if(age<43)return"lúc gánh nhiều việc: giữ sức cho mình, chọn việc đáng làm thôi";
 if(age<53)return"lúc đã vững: đem điều mình đã học được giúp người khác";
 if(age<63)return"lúc thu về và buông bớt: sức khoẻ, gia đình và lòng yên lên trước";
 return"lúc nghỉ ngơi và truyền lại: nhẹ nhàng, biết ơn, chăm lo cho người và lòng mình"}
function computeRaw(profile,when){
 when=when||vnNow1440();/*kiemKhach1440*/
 var b=parseDob(profile&&profile.dob);if(!b)return null;
 if(typeof solarToLunar!=="function"||typeof fourPillars!=="function")return null;
 var hourChi=profile.hourChi?+profile.hourChi:null;
 var lun=solarToLunar(b.d,b.mo,b.y);
 var fp=fourPillars(b.d,b.mo,b.y,hourChi);
 var me=CAN_EL[fp.day.can];
 var counts={"Mộc":0,"Hoả":0,"Thổ":0,"Kim":0,"Thuỷ":0};
 [fp.year,fp.month,fp.day,fp.hour].filter(Boolean).forEach(function(p){
  counts[CAN_EL[p.can]]++;counts[CHI_EL[p.chi]]++});
 var supportEl=Object.keys(SINH).find(function(e){return SINH[e]===me});
 var pressureEl=Object.keys(KHAC).find(function(e){return KHAC[e]===me});
 /* Lá số cơ bản: mệnh/thân/cục. Cần giờ sinh; thiếu giờ thì ghi rõ chưa đủ. */
 var chart=null;
 if(hourChi){
  var effMonth=lun.month+(lun.leap&&lun.day>15?1:0);if(effMonth>12)effMonth-=12;
  var menhChi=((2+(effMonth-1)-(hourChi-1))%12+12)%12;
  var thanChi=(2+(effMonth-1)+(hourChi-1))%12;
  /* Can cung Dần theo ngũ hổ độn từ can năm, rồi tiến tới cung mệnh */
  var danCan=[2,4,6,8,0][fp.year.can%5];
  var menhCan=(danCan+((menhChi-2+12)%12))%10;
  var menhPillar={can:menhCan,chi:menhChi};
  var cucEl=napAmEl(menhPillar),cuc=CUC_BY_EL[cucEl];
  var yearYang=fp.year.can%2===0;
  var gender=profile.gender||null;
  var forward=gender?((yearYang&&gender==="nam")||(!yearYang&&gender==="nu")):null;
  var nowLun=solarToLunar(when.getDate(),when.getMonth()+1,when.getFullYear());
  var lunarAge=nowLun.year-lun.year+1;
  var daiVan=null;
  if(forward!==null&&lunarAge>=cuc){
   var idx=Math.floor((lunarAge-cuc)/10);
   var dvChi=((menhChi+(forward?idx:-idx))%12+12)%12;
   var dvCan=(danCan+((dvChi-2+12)%12))%10;
   var dvEl=napAmEl({can:dvCan,chi:dvChi});
   daiVan={index:idx,fromAge:cuc+idx*10,toAge:cuc+idx*10+9,chi:dvChi,can:dvCan,
    element:dvEl,relation:relation(dvEl,me),
    nextFromAge:cuc+(idx+1)*10};
  }
  chart={menhChi:menhChi,thanChi:thanChi,menhCan:menhCan,cuc:cuc,cucEl:cucEl,
   forward:forward,lunarAge:lunarAge,daiVan:daiVan,
   note:"lá số cơ bản: mệnh/thân/cục/đại vận; chưa an sao đầy đủ"};
 }
 var nowLun2=solarToLunar(when.getDate(),when.getMonth()+1,when.getFullYear());
 var yearPillar={can:((nowLun2.year-4)%60+60)%60%10,chi:((nowLun2.year-4)%60+60)%60%12};
 var yearEl=napAmEl(yearPillar);
 var monthFp=fourPillars(when.getDate(),when.getMonth()+1,when.getFullYear(),null);
 var monthEl=CAN_EL[monthFp.month.can];
 return{
  version:3,builtAt:new Date().toISOString(),
  profile:{name:profile.name||"",dob:fmtDob(b),hourChi:hourChi,
   birthPlace:profile.birthPlace||"",gender:profile.gender||null,
   city:profile.city||""},
  lunarBirth:lun,
  pillars:{year:pillarName(fp.year),month:pillarName(fp.month),
   day:pillarName(fp.day),hour:pillarName(fp.hour),raw:fp},
  dayMaster:{can:CAN[fp.day.can],element:me,trait:EL_TRAIT[me],
   support:EL_SUPPORT[me],supportEl:supportEl,pressureEl:pressureEl},
  elementCounts:counts,
  yearNapAmEl:napAmEl(fp.year),
  chart:chart,
  current:{lunarYear:nowLun2.year,lunarMonth:nowLun2.month,
   yearPillar:pillarName(yearPillar),yearElement:yearEl,
   yearRelation:relation(yearEl,me),
   monthElement:monthEl,monthRelation:relation(monthEl,me),
   age:chart?chart.lunarAge:(when.getFullYear()-b.y),
   lifeStage:lifeStage(chart?chart.lunarAge:(when.getFullYear()-b.y))}
 };
}

/* Ban Logic 16/12/2026: cây dữ liệu trọn đời -> mười năm -> năm -> tháng
   -> ngày -> giờ. Mỗi tầng tính một lần, lưu tái dùng theo khoá thời gian;
   câu hỏi định tuyến đúng tầng, tầng dưới đối chiếu tầng trên. */
function node(level,key,label,element,me,extra){
 var n={level:level,key:key,label:label,element:element||null,
  relation:element?relation(element,me):null};
 if(extra)Object.keys(extra).forEach(function(k){n[k]=extra[k]});return n}
function buildTree(ds,when){
 when=when||vnNow1440();var me=ds.dayMaster.element,c=ds.current;/*kiemKhach1440*/
 var lun=solarToLunar(when.getDate(),when.getMonth()+1,when.getFullYear());
 var fpToday=fourPillars(when.getDate(),when.getMonth()+1,when.getFullYear(),
  Math.floor(((when.getHours()+1)%24)/2)+1);
 var dayEl=CAN_EL[fpToday.day.can],hourEl=CAN_EL[fpToday.hour.can];
 var decade=ds.chart&&ds.chart.daiVan
  ?node("decade","age:"+ds.chart.daiVan.fromAge+"-"+ds.chart.daiVan.toAge,
    "khoảng tuổi "+ds.chart.daiVan.fromAge+"–"+ds.chart.daiVan.toAge,
    ds.chart.daiVan.element,me,{fromAge:ds.chart.daiVan.fromAge,toAge:ds.chart.daiVan.toAge})
  :node("decade","age:"+Math.floor(c.age/10)*10+"-"+(Math.floor(c.age/10)*10+9),
    "khoảng tuổi "+Math.floor(c.age/10)*10+"–"+(Math.floor(c.age/10)*10+9),null,me,
    {note:c.lifeStage});
 var tree={
  life:node("life","life","cả đời con",me,me,
   {trait:ds.dayMaster.trait,support:ds.dayMaster.support}),
  decade:decade,
  year:node("year","lunar:"+lun.year,"năm nay",c.yearElement,me,{lunarYear:lun.year}),
  month:node("month","lunar:"+lun.year+"-"+lun.month,"tháng này",c.monthElement,me,
   {lunarYear:lun.year,lunarMonth:lun.month}),
  day:node("day","solar:"+when.getFullYear()+"-"+(when.getMonth()+1)+"-"+when.getDate(),
   "hôm nay",dayEl,me,{lunarDay:lun.day}),
  hour:node("hour","solar:"+when.getFullYear()+"-"+(when.getMonth()+1)+"-"+when.getDate()+"-"+when.getHours(),
   "giờ này",hourEl,me,{clockHour:when.getHours()})
 };
 tree.order=["life","decade","year","month","day","hour"];
 return tree}
function routeLevels(scopeKey){
 if(scopeKey==="life")return["life","decade"];
 if(scopeKey==="year")return["life","decade","year"];
 if(scopeKey==="month")return["life","decade","year","month"];
 if(scopeKey==="day")return["life","decade","year","month","day","hour"];
 return["life","decade","year","month"]}

/* Máy lá số đầy đủ hơn (học cấu trúc Nam Bắc phái từ tuvi.cohoc.net
   16/12/2026, tự xây, không sao chép luận giải): 12 cung, 14 chính tinh,
   phụ tinh cơ bản, tứ hoá theo can năm, đại vận, lưu niên/tiểu vận. */
var PALACES=["Mệnh","Phụ Mẫu","Phúc Đức","Điền Trạch","Quan Lộc","Nô Bộc",
 "Thiên Di","Tật Ách","Tài Bạch","Tử Tức","Phu Thê","Huynh Đệ"];
var PALACE_PLAIN=["con người","cha mẹ và người nâng đỡ","điều may mắn và lòng con",
 "nhà cửa và chỗ ở","công việc và sự nghiệp","bạn bè và người đồng hành",
 "đi xa và môi trường bên ngoài","sức khoẻ và điều cần chăm sóc","tiền bạc và cách con giữ tiền",
 "con cái và sáng tạo","hôn nhân và đối tác","anh chị em và người ngang hàng"];
var STAR_PLAIN={"Tử Vi":"dẫn dắt, tự trọng","Thiên Cơ":"mưu trí, linh hoạt",
 "Thái Dương":"cho đi, rõ ràng","Vũ Khúc":"quyết đoán, tiền bạc","Thiên Đồng":"ôn hoà, hưởng phúc",
 "Liêm Trinh":"nguyên tắc, đam mê","Thiên Phủ":"giữ nền, ổn định","Thái Âm":"sâu lắng, tích luỹ",
 "Tham Lang":"ham học, đa tài","Cự Môn":"lời nói, phân tích","Thiên Tướng":"trợ giúp, công bằng",
 "Thiên Lương":"che chở, phúc thọ","Thất Sát":"mạnh mẽ, độc lập","Phá Quân":"đổi mới, phá cũ"};
var TU_HOA=[["Liêm Trinh","Phá Quân","Vũ Khúc","Thái Dương"],
 ["Thiên Cơ","Thiên Lương","Tử Vi","Thái Âm"],["Thiên Đồng","Thiên Cơ","Văn Xương","Liêm Trinh"],
 ["Thái Âm","Thiên Đồng","Thiên Cơ","Cự Môn"],["Tham Lang","Thái Âm","Hữu Bật","Thiên Cơ"],
 ["Vũ Khúc","Tham Lang","Thiên Lương","Văn Khúc"],["Thái Dương","Vũ Khúc","Thái Âm","Thiên Đồng"],
 ["Cự Môn","Thái Dương","Văn Khúc","Văn Xương"],["Thiên Lương","Tử Vi","Tả Phù","Vũ Khúc"],
 ["Phá Quân","Cự Môn","Thái Âm","Tham Lang"]];
function ziweiChi(cuc,lunarDay){
 var k=0;while((lunarDay+k)%cuc!==0)k++;
 var q=(lunarDay+k)/cuc; /* Dần=2 là cung thứ 1 */
 var chi=(2+(q-1))%12;
 chi=(chi+(k%2===0?k:-k))%12;return (chi+12)%12}
var AUX_PLAIN={"Tả Phù":"người giúp bên cạnh","Hữu Bật":"người nâng đỡ thầm lặng",
 "Văn Khúc":"tài hoa, lời nói mềm","Văn Xương":"học hành, giấy tờ rõ",
 "Lộc Tồn":"giữ của, tích luỹ","Kình Dương":"quyết liệt, dễ va chạm",
 "Đà La":"chậm rãi, hay vướng mắc nhỏ","Thiên Khôi":"gặp người dẫn đường",
 "Thiên Việt":"quý nhân âm thầm","Thiên Mã":"di chuyển, thay đổi",
 "Đào Hoa":"duyên gặp gỡ","Hồng Loan":"tin vui tình cảm","Thiên Hỷ":"niềm vui, tin mừng",
 "Hỏa Tinh":"nóng vội, bùng phát","Linh Tinh":"âm ỉ, khó nói ra",
 "Địa Không":"buông bỏ, trống trải","Địa Kiếp":"hao hụt, thử thách",
 "Long Trì":"danh tiếng, được ghi nhận","Phượng Các":"thanh nhã, được trọng",
 "Tam Thai":"nâng đỡ, vị thế","Bát Tọa":"an vị, được nâng",
 "Cô Thần":"thích một mình","Quả Tú":"lặng lẽ, ít chia sẻ",
 "Phá Toái":"vụn vặt, hao tâm","Kiếp Sát":"cẩn trọng điều bất ngờ",
 "Tuần Không":"khoảng trống cần lấp bằng thực tế","Triệt Không":"đứt đoạn, đổi hướng","Ân Quang":"ân nghĩa, được che chở","Thiên Quý":"quý hiển, được kính trọng","Thiên Quan":"đức độ, phụng sự","Thiên Phúc":"phúc ấm, quý nhân che chở","Thiên Tài":"tài năng, ứng biến","Thiên Thọ":"bền bỉ, phúc hậu","Thiên Thương":"hao tổn nhân hoà, cần chăm bạn bè","Thiên Sứ":"cần chăm sức khoẻ, tránh chủ quan","Thiên La":"ràng buộc, vướng mắc cần gỡ dần","Địa Võng":"ràng buộc phía thực tế","Giải Thần":"giải trừ, khoan hoà","Nguyệt Giải":"hoà giải nhẹ","Thiên Giải":"may mắn giải ách","Địa Giải":"giải ách từ nền nhà","Thiên Đức":"đức che chở","Nguyệt Đức":"hài hoà, bao dung","Thiên Hình":"kỷ luật, nguyên tắc","Thiên Diêu":"sức hút, cảm xúc","Thiên Y":"chăm sóc, y dược","Hoa Cái":"thanh cao, nghệ thuật, triết lý","Thiên Khốc":"buồn thầm, cần nói ra","Thiên Hư":"trống trải, hao hụt nhẹ","Thiên Không":"tư duy trừu tượng, hụt kỳ vọng","Thai Phụ":"phò tá, danh vị giấy tờ","Phong Cáo":"bằng sắc, khen thưởng","Quốc Ấn":"ấn tín, giữ chức","Đường Phù":"uy nghi, công danh"};
var BRIGHT={"Tử Vi":"BĐMBVM MĐMBVB".replace(/ /g,""),"Thiên Cơ":"ĐĐHMMVĐĐVMMH","Thái Dương":"HĐVVVMMĐHHHH","Vũ Khúc":"VMVĐMHVMVĐMH","Thiên Đồng":"VHMĐHĐHHMHHĐ","Liêm Trinh":"VĐVH MHVĐVHMH".replace(/ /g,""),"Thiên Phủ":"MBMBVĐMĐMBVĐ","Thái Âm":"VĐHHHHHĐVMMM","Tham Lang":"HMĐHVHHMĐHVH","Cự Môn":"VHV MHHVHĐMHĐ".replace(/ /g,""),"Thiên Tướng":"VĐMHVĐVĐMHVĐ","Thiên Lương":"VĐVV MH MĐVHMH".replace(/ /g,""),"Thất Sát":"MĐMHHVMĐMHHV","Phá Quân":"MVHHĐHMVHHĐH"};
var CHU_MENH=["Tham Lang","Cự Môn","Lộc Tồn","Văn Khúc","Liêm Trinh","Vũ Khúc","Phá Quân","Vũ Khúc","Liêm Trinh","Văn Khúc","Lộc Tồn","Cự Môn"];
var CHU_THAN=["Hỏa Tinh","Thiên Tướng","Thiên Lương","Thiên Đồng","Văn Xương","Thiên Cơ","Hỏa Tinh","Thiên Tướng","Thiên Lương","Thiên Đồng","Văn Xương","Thiên Cơ"];
var MAIN_STARS=["Tử Vi","Thiên Cơ","Thái Dương","Vũ Khúc","Thiên Đồng","Liêm Trinh",
 "Thiên Phủ","Thái Âm","Tham Lang","Cự Môn","Thiên Tướng","Thiên Lương","Thất Sát","Phá Quân"];
function palaceIndexAtChi(menh,chi){return ((chi-menh)%12+12)%12} /* cung đi thuận chiều chi từ Mệnh (khớp mẫu cohoc 10/02/1984) */
function tamHopGroup(chi){return chi%4} /* Dần(2) Ngọ(6) Tuất(10)->2; Thân8 Tý0 Thìn4->0; Tỵ5 Dậu9 Sửu1->1; Hợi11 Mão3 Mùi7->3 */
function buildChart(ds,when){
 if(!ds.chart||!ds.profile.hourChi)return null;
 when=when||vnNow1440();/*kiemKhach1440*/
 var menh=ds.chart.menhChi,zw=ziweiChi(ds.chart.cuc,ds.lunarBirth.day);
 var tf=((4-zw)%12+12)%12; /* Thiên Phủ đối xứng Tử Vi qua trục Dần-Thân */
 var stars={};
 function put(name,chi,kind){chi=((chi%12)+12)%12;(stars[chi]=stars[chi]||[]).push({name:name,kind:kind||"aux"})}
 [["Tử Vi",0],["Thiên Cơ",-1],["Thái Dương",-3],["Vũ Khúc",-4],["Thiên Đồng",-5],["Liêm Trinh",-8]]
  .forEach(function(x){put(x[0],zw+x[1],"main")});
 [["Thiên Phủ",0],["Thái Âm",1],["Tham Lang",2],["Cự Môn",3],["Thiên Tướng",4],
  ["Thiên Lương",5],["Thất Sát",6],["Phá Quân",10]].forEach(function(x){put(x[0],tf+x[1],"main")});
 var mo=ds.lunarBirth.month+(ds.lunarBirth.leap&&ds.lunarBirth.day>15?1:0);if(mo>12)mo-=12;var h=ds.profile.hourChi,day=ds.lunarBirth.day;
 var yearCan=ds.pillars.raw.year.can,yearChi=ds.pillars.raw.year.chi;
 var forward=ds.chart.forward;
 var taPhu=4+(mo-1),huuBat=10-(mo-1),vanKhuc=4+(h-1),vanXuong=10-(h-1);
 put("Tả Phù",taPhu);put("Hữu Bật",huuBat);
 put("Văn Khúc",vanKhuc);put("Văn Xương",vanXuong);
 /*tuViTon1424: An Quang/Thien Quy/Thien Quan kiem tay 2 nguon (Bach Viet + Nhat Nguyet):
   An Quang tu Van Xuong dem thuan ngay am roi lui 1; Thien Quy di ban A sach Viet
   tu Van Khuc dem nghich ngay am roi tien 1 (di ban Hoa dem thuan ghi chu giai);
   Thien Quan theo can nam bang Bach Viet/Nhat Nguyet, di ban At/Binh/Ky/Nham ghi chu giai*/
 put("Ân Quang",vanXuong+(day-2));
 put("Thiên Quý",vanKhuc-(day-2));
 put("Thiên Quan",[7,4,5,2,3,9,11,9,10,6][yearCan]);
 /*tuViTon1424 crawl 15:20: sao phu con thieu kiem tay 2 nguon VN/Dai, di ban ghi chu giai*/
 put("Thiên Phúc",[9,8,0,11,3,2,6,5,6,5][yearCan]);
 put("Thiên Tài",menh+yearChi);put("Thiên Thọ",ds.chart.thanChi+yearChi);
 put("Thiên Thương",menh+5,"hung");put("Thiên Sứ",menh+7,"hung");
 put("Thiên La",4);put("Địa Võng",10);
 put("Giải Thần",10-yearChi);
 put("Nguyệt Giải",[8,8,10,10,0,0,2,2,4,4,6,6][mo-1]);
 put("Thiên Giải",8+(mo-1));put("Địa Giải",7+(mo-1));
 put("Thiên Đức",9+yearChi);put("Nguyệt Đức",5+yearChi);
 put("Thiên Hình",9+(mo-1),"hung");put("Thiên Diêu",1+(mo-1));put("Thiên Y",1+(mo-1));
 put("Hoa Cái",[4,1,10,7][tamHopGroup(yearChi)]);
 put("Thiên Khốc",6-yearChi,"hung");put("Thiên Hư",6+yearChi,"hung");
 put("Thiên Không",yearChi+1);
 put("Thai Phụ",vanKhuc+2);put("Phong Cáo",vanKhuc-2);
 put("Quốc Ấn",[2,3,5,6,5,6,8,9,11,0][yearCan]+8);put("Đường Phù",[2,3,5,6,5,6,8,9,11,0][yearCan]+5);
 var locTon=[2,3,5,6,5,6,8,9,11,0][yearCan];
 put("Lộc Tồn",locTon);put("Kình Dương",locTon+1,"hung");put("Đà La",locTon-1,"hung");
 var khoi=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[6,2],[3,5],[3,5]][yearCan];
 put("Thiên Khôi",khoi[0]);put("Thiên Việt",khoi[1]);
 var g=tamHopGroup(yearChi);
 put("Thiên Mã",[2,11,8,5][g]);put("Đào Hoa",[9,6,3,0][g]);
 put("Kiếp Sát",[5,2,11,8][g],"hung");
 var hoaStart=[2,3,1,9][g],linhStart=[10,10,3,10][g];
 var hoaDir=forward===null?1:(forward?1:-1);
 put("Hỏa Tinh",hoaStart+hoaDir*(h-1),"hung");put("Linh Tinh",linhStart-hoaDir*(h-1),"hung");
 put("Địa Kiếp",11+(h-1),"hung");put("Địa Không",11-(h-1),"hung");
 var hongLoan=((3-yearChi)%12+12)%12;
 put("Hồng Loan",hongLoan);put("Thiên Hỷ",hongLoan+6);
 put("Long Trì",4+yearChi);put("Phượng Các",10-yearChi);
 put("Tam Thai",taPhu+(day-1));put("Bát Tọa",huuBat-(day-1));
 var coQua={2:[5,1],3:[5,1],4:[5,1],5:[8,4],6:[8,4],7:[8,4],8:[11,7],9:[11,7],10:[11,7],11:[2,10],0:[2,10],1:[2,10]}[yearChi];
 put("Cô Thần",coQua[0],"hung");put("Quả Tú",coQua[1],"hung");
 put("Phá Toái",{2:9,8:9,5:9,11:9,0:1,6:1,3:1,9:1,4:7,10:7,1:7,7:7}[yearChi],"hung");
 var triet=[[8,9],[6,7],[4,5],[2,3],[0,1]][yearCan%5];
 triet.forEach(function(c){put("Triệt Không",c,"khong")});
 var giapChi=((yearChi-yearCan)%12+12)%12;
 [giapChi-2,giapChi-1].forEach(function(c){put("Tuần Không",c,"khong")});
 /* Vòng Trường Sinh theo cục, thuận/nghịch theo chiều đại vận */
 if(forward!==null){
  var tsStart={"Thuỷ":8,"Mộc":11,"Kim":5,"Thổ":8,"Hoả":2}[ds.chart.cucEl];
  ["Trường Sinh","Mộc Dục","Quan Đới","Lâm Quan","Đế Vượng","Suy","Bệnh","Tử","Mộ","Tuyệt","Thai","Dưỡng"]
   .forEach(function(nm,i){put(nm,tsStart+(forward?i:-i),"vong")});
  ["Bác Sĩ","Lực Sĩ","Thanh Long","Tiểu Hao","Tướng Quân","Tấu Thư","Phi Liêm","Hỷ Thần","Bệnh Phù","Đại Hao","Phục Binh","Quan Phủ"]
   .forEach(function(nm,i){put(nm,locTon+(forward?i:-i),"vong")});
 }
 ["Thái Tuế","Thiếu Dương","Tang Môn","Thiếu Âm","Quan Phù","Tử Phù","Tuế Phá","Long Đức","Bạch Hổ","Phúc Đức","Điếu Khách","Trực Phù"]
  .forEach(function(nm,i){put(nm,yearChi+i,"vong")});
 var hoaNames=["Hoá Lộc","Hoá Quyền","Hoá Khoa","Hoá Kỵ"],hoa={};
 TU_HOA[yearCan].forEach(function(star,i){hoa[star]=hoaNames[i]});
 /* Cung đi thuận chiều chi từ Mệnh */
 var danCan0=[2,4,6,8,0][yearCan%5];
 var palaces=PALACES.map(function(name,i){
  var chi=(menh+i)%12;
  var list=(stars[chi]||[]).map(function(st){return{name:st.name,kind:st.kind,
   bright:BRIGHT[st.name]?BRIGHT[st.name][chi]:"",
   plain:STAR_PLAIN[st.name]||AUX_PLAIN[st.name]||"",hoa:hoa[st.name]||null}});
  var oppChi=(chi+6)%12;
  return{name:name,plain:PALACE_PLAIN[i],chi:chi,chiName:CHI[chi],can:(danCan0+((chi-2+12)%12))%10,
   isThan:chi===ds.chart.thanChi,stars:list,
   mainStars:list.filter(function(x){return x.kind==="main"}),
   oppositePalace:PALACES[palaceIndexAtChi(menh,oppChi)],
   oppositeMain:(stars[oppChi]||[]).filter(function(x){return x.kind==="main"})
     .map(function(x){return x.name})}});
 var daiVans=[];
 if(forward!==null){
  for(var idx=0;idx<12;idx++){
   var dvChi=((menh+(forward?idx:-idx))%12+12)%12;
   var dvPalace=PALACES[palaceIndexAtChi(menh,dvChi)];
   daiVans.push({chi:dvChi,fromAge:ds.chart.cuc+idx*10,toAge:ds.chart.cuc+idx*10+9,
    palace:dvPalace,plain:PALACE_PLAIN[palaceIndexAtChi(menh,dvChi)],chiName:CHI[dvChi],
    mainStars:(stars[dvChi]||[]).filter(function(x){return x.kind==="main"})
     .map(function(x){return x.name})})}}
 var nowLun=solarToLunar(when.getDate(),when.getMonth()+1,when.getFullYear());
 var luuYearPillar={can:((nowLun.year-4)%60+60)%60%10,chi:((nowLun.year-4)%60+60)%60%12};
 var luuChi=luuYearPillar.chi,luuCan=luuYearPillar.can;
 var luuHoa={};TU_HOA[luuCan].forEach(function(star,i){luuHoa[star]=hoaNames[i]});
 var luuLoc=[2,3,5,6,5,6,8,9,11,0][luuCan];
 var lunarAge=ds.chart.lunarAge;
 var tieuVan=null;
 if(ds.profile.gender){
  var tvStart=[10,7,4,1,10,7,4,1,10,7,4,1][((ds.pillars.raw.year.chi%12)+12)%12]; /* khachThuLuan1900: tieu han khoi theo tam hop chi nam sinh, khop tieuHanAges */
  var tvChi=((tvStart+(ds.profile.gender==="nam"?lunarAge-1:-(lunarAge-1)))%12+12)%12;
  tieuVan={chiName:CHI[tvChi],palace:PALACES[palaceIndexAtChi(menh,tvChi)],
   plain:PALACE_PLAIN[palaceIndexAtChi(menh,tvChi)]}}
 /* Đấu quân: lưu niên nghịch tháng sinh, thuận giờ sinh = tháng giêng lưu nguyệt */
 var dauQuan=((luuChi-(mo-1)+(h-1))%12+12)%12;
 var luuNguyetChi=(dauQuan+(nowLun.month-1))%12;
 var luuNhatChi=(luuNguyetChi+(nowLun.day-1))%12;
 var nowHourChi=Math.floor(((when.getHours()+1)%24)/2)+1;
 var luuThoiChi=(luuNhatChi+(nowHourChi-1))%12;
 function luuNode(chi,label){return{label:label,chiName:CHI[chi],
  palace:PALACES[palaceIndexAtChi(menh,chi)],
  plain:PALACE_PLAIN[palaceIndexAtChi(menh,chi)],
  mainStars:(stars[chi]||[]).filter(function(x){return x.kind==="main"})
   .map(function(x){return x.name})}}
 return{version:3,ziweiChi:zw,ziweiChiName:CHI[zw],palaces:palaces,daiVans:daiVans,
  hoa:hoa,locTonChiName:CHI[locTon],
  luuNien:Object.assign(luuNode(luuChi,"năm nay"),{lunarYear:nowLun.year,can:luuCan,chi:luuChi,
   canName:CAN[luuCan],chiName:CHI[luuChi],
   hoa:luuHoa,locTonChiName:CHI[luuLoc]}),
  luuStars:luuStars1408(luuCan,luuChi).map(function(x){return{name:x.name,chi:x.chi,chiName:CHI[x.chi],
   palace:PALACES[palaceIndexAtChi(menh,x.chi)],plain:PALACE_PLAIN[palaceIndexAtChi(menh,x.chi)]}}),/*saoLuu1408*/
  tieuVan:tieuVan,
  luuNguyet:luuNode(luuNguyetChi,"tháng này"),
  luuNhat:luuNode(luuNhatChi,"hôm nay"),
  luuThoi:luuNode(luuThoiChi,"giờ này"),
  note:"12 cung, 14 chính tinh, phụ tinh, tứ hoá, đại vận, tiểu vận, lưu niên/nguyệt/nhật/thời; luận giải tự viết lời thường"}}

var NAP_AM_NAME=["Hải Trung Kim","Lư Trung Hoả","Đại Lâm Mộc","Lộ Bàng Thổ","Kiếm Phong Kim","Sơn Đầu Hoả","Giản Hạ Thuỷ","Thành Đầu Thổ","Bạch Lạp Kim","Dương Liễu Mộc","Tuyền Trung Thuỷ","Ốc Thượng Thổ","Tích Lịch Hoả","Tùng Bách Mộc","Trường Lưu Thuỷ","Sa Trung Kim","Sơn Hạ Hoả","Bình Địa Mộc","Bích Thượng Thổ","Kim Bạch Kim","Phú Đăng Hoả","Thiên Hà Thuỷ","Đại Dịch Thổ","Thoa Xuyến Kim","Tang Đố Mộc","Đại Khê Thuỷ","Sa Trung Thổ","Thiên Thượng Hoả","Thạch Lựu Mộc","Đại Hải Thuỷ"];
var CUC_NAME={"Thuỷ":"Thuỷ nhị cục","Mộc":"Mộc tam cục","Kim":"Kim tứ cục","Thổ":"Thổ ngũ cục","Hoả":"Hoả lục cục"};
function napAmName(p){return NAP_AM_NAME[Math.floor(sexagenaryIndex(p)/2)]}
/*mauNguHanh1408: mau sao theo ngu hanh (hoc phuong phap tuvichanco, tu chon ma mau
   tuong phan >=4.5 tren nen kem #fffdf4). Di ban ghi ro: Liem Trinh Hoa (mot so sach Moc),
   Tham Lang Moc (di Thuy), Cu Mon Thuy (di Moc/Tho), Thien Tuong Thuy (di Moc),
   Thien Luong Moc (di Tho), That Sat Kim (di Hoa), Pha Quan Thuy. */
var STAR_EL1408={"Tử Vi":"Thổ","Thiên Cơ":"Mộc","Thái Dương":"Hoả","Vũ Khúc":"Kim","Thiên Đồng":"Thuỷ","Liêm Trinh":"Hoả","Thiên Phủ":"Thổ","Thái Âm":"Thuỷ","Tham Lang":"Mộc","Cự Môn":"Thuỷ","Thiên Tướng":"Thuỷ","Thiên Lương":"Mộc","Thất Sát":"Kim","Phá Quân":"Thuỷ",
"Lộc Tồn":"Thổ","Kình Dương":"Kim","Đà La":"Kim","Hỏa Tinh":"Hoả","Linh Tinh":"Hoả","Địa Không":"Hoả","Địa Kiếp":"Hoả","Kiếp Sát":"Hoả","Tả Phù":"Thổ","Hữu Bật":"Thuỷ","Văn Xương":"Kim","Văn Khúc":"Thuỷ","Thiên Khôi":"Hoả","Thiên Việt":"Hoả","Thiên Mã":"Hoả","Đào Hoa":"Mộc","Hồng Loan":"Thuỷ","Thiên Hỷ":"Thuỷ","Long Trì":"Thuỷ","Phượng Các":"Mộc","Tam Thai":"Thổ","Bát Tọa":"Mộc","Cô Thần":"Hoả","Quả Tú":"Thổ","Phá Toái":"Kim","Ân Quang":"Mộc","Thiên Quý":"Thổ","Thiên Quan":"Hoả","Thiên Phúc":"Thổ","Thiên Tài":"Thổ","Thiên Thọ":"Thổ","Thiên Thương":"Thổ","Thiên Sứ":"Thuỷ","Thiên La":"Thổ","Địa Võng":"Thổ","Giải Thần":"Mộc","Nguyệt Giải":"Mộc","Thiên Giải":"Hoả","Địa Giải":"Thổ","Thiên Đức":"Hoả","Nguyệt Đức":"Hoả","Thiên Hình":"Hoả","Thiên Diêu":"Thuỷ","Thiên Y":"Thuỷ","Hoa Cái":"Kim","Thiên Khốc":"Thuỷ","Thiên Hư":"Thuỷ","Thiên Không":"Hoả","Thai Phụ":"Thổ","Phong Cáo":"Thổ","Quốc Ấn":"Thổ","Đường Phù":"Mộc",/*tuViTon1424: Quan hanh di ban Hoa/Tho*/
"Thái Tuế":"Hoả","Thiếu Dương":"Hoả","Tang Môn":"Mộc","Thiếu Âm":"Thuỷ","Quan Phù":"Hoả","Tử Phù":"Kim","Tuế Phá":"Hoả","Long Đức":"Thuỷ","Bạch Hổ":"Kim","Phúc Đức":"Thổ","Điếu Khách":"Hoả","Trực Phù":"Kim",
"Trường Sinh":"Mộc","Mộc Dục":"Thuỷ","Quan Đới":"Kim","Lâm Quan":"Kim","Đế Vượng":"Hoả","Suy":"Thuỷ","Bệnh":"Hoả","Tử":"Thuỷ","Mộ":"Thổ","Tuyệt":"Kim","Thai":"Thổ","Dưỡng":"Mộc",
"Bác Sĩ":"Thuỷ","Lực Sĩ":"Hoả","Thanh Long":"Thuỷ","Tiểu Hao":"Hoả","Tướng Quân":"Mộc","Tấu Thư":"Kim","Phi Liêm":"Hoả","Hỷ Thần":"Hoả","Bệnh Phù":"Thổ","Đại Hao":"Hoả","Phục Binh":"Hoả","Quan Phủ":"Hoả",
"Thiên Khốc":"Kim","Thiên Hư":"Thuỷ"};
var EL_COLOR1408={"Mộc":"#1B6B2A","Hoả":"#B3261E","Thổ":"#8A5A00","Kim":"#555555","Thuỷ":"#123A6B"};
function starColor1408(name){var el=STAR_EL1408[name];return el?EL_COLOR1408[el]:"#333333"}
/*saoLuu1408: cuu bo sao luu nien + tu hoa luu theo can/chi nam xem.
   Thai Tue tai chi nam; Tang Mon Tu +2; Bach Ho xung Tang; Thien Khoc tu Ngo khoi Ty nghich,
   Thien Hu thuan; Loc Ton theo can nam, Kinh +1 Da -1; Thien Ma theo tam hop chi nam. */
function luuStars1408(luuCan,luuChi){
 var loc=[2,3,5,6,5,6,8,9,11,0][luuCan];
 var ma=[2,11,8,5][luuChi%4===2?0:luuChi%4===0?1:luuChi%4===1?2:3];
 /* tam hop: Than/Ty/Thin(8,0,4)->Dan2; Dan/Ngo/Tuat(2,6,10)->Than8; Ty/Dau/Suu(5,9,1)->Hoi11; Hoi/Mao/Mui(11,3,7)->Ty5 */
 ma={8:2,0:2,4:2,2:8,6:8,10:8,5:11,9:11,1:11,11:5,3:5,7:5}[luuChi];
 var khoc=((6-luuChi)%12+12)%12, hu=(6+luuChi)%12;
 return[{name:"Thái Tuế",chi:luuChi},{name:"Tang Môn",chi:(luuChi+2)%12},
  {name:"Bạch Hổ",chi:(luuChi+8)%12},{name:"Thiên Khốc",chi:khoc},{name:"Thiên Hư",chi:hu},
  {name:"Lộc Tồn",chi:loc},{name:"Kình Dương",chi:(loc+1)%12},{name:"Đà La",chi:(loc+11)%12},
  {name:"Thiên Mã",chi:ma}];}
function chartGridHTML(ds){ var _lg1424=(typeof location!=="undefined"&&location.pathname.indexOf("/en/")===0)?"en":(typeof location!=="undefined"&&location.pathname.indexOf("/cn/")===0)?"zh":"vi";var _sn1424=function(n){return window.DH_TUVI_SAU&&window.DH_TUVI_SAU.sn1424?window.DH_TUVI_SAU.sn1424(n,_lg1424):n};/*tuViTon1424*/
 if(!ds||!ds.fullChart)return "";
 var fc=ds.fullChart,byChi={};
 fc.palaces.forEach(function(pl){byChi[pl.chi]=pl});
 var dvAge={};fc.daiVans.forEach(function(dv){dvAge[dv.chi]=dv.fromAge});
 var menh=palaceOf(ds,"Mệnh"),thanPl=fc.palaces.find(function(x){return x.isThan});
 function mainOf(pl){return pl&&pl.mainStars.length?pl.mainStars.map(function(x){return x.name}).join(", "):(pl?pl.oppositeMain.join(", "):"")}
 var laiNhan=fc.palaces.find(function(pl){return pl.can===ds.pillars.raw.year.can});
 var yinYang=(ds.pillars.raw.year.can%2===0?"Dương":"Âm")+(ds.profile.gender==="nam"?" Nam":ds.profile.gender==="nu"?" Nữ":"");
 var hourName=ds.profile.hourChi?CHI[ds.profile.hourChi-1]:"chưa rõ";
 var center="<div class=\"lsCenter\"><b>LÁ SỐ TỬ VI</b>"+
  (ds.profile.name?"<div>Họ tên: <b>"+esc(ds.profile.name)+"</b></div>":"")+
  "<div>Ngày sinh: "+esc(ds.profile.dob)+" (âm lịch "+ds.lunarBirth.day+"/"+ds.lunarBirth.month+"/"+ds.lunarBirth.year+")</div>"+
  "<div>Giờ sinh: giờ "+hourName+" · "+yinYang+"</div>"+
  "<div>Bản mệnh: "+napAmName(ds.pillars.raw.year)+" ("+ds.yearNapAmEl+")</div>"+
  "<div>Cục mệnh: "+CUC_NAME[ds.chart.cucEl]+"</div>"+
  "<div>Chủ Mệnh: "+CHU_MENH[ds.chart.menhChi]+" · Chủ Thân: "+CHU_THAN[ds.pillars.raw.year.chi]+"</div>"+
  (thanPl?"<div>Thân cư "+thanPl.name+"</div>":"")+
  (laiNhan?"<div>Lai nhân cung: "+laiNhan.name+"</div>":"")+
  "<div>Năm xem: "+fc.luuNien.lunarYear+" ("+fc.luuNien.canName+" "+fc.luuNien.chiName+") · Tuổi âm: "+ds.chart.lunarAge+"</div></div>";/*saoLuu1408*/
 function cell(chi){
  var pl=byChi[chi];if(!pl)return "<div class=\"lsCell\"></div>";
  var main=pl.stars.filter(function(x){return x.kind==="main"});
  var aux=pl.stars.filter(function(x){return x.kind!=="main"});
  return "<div class=\"lsCell"+(pl.name==="Mệnh"?" lsMenh":"")+"\">"+
   "<div class=\"lsHead\"><span>"+CAN[pl.can]+"."+pl.chiName+"</span><b>"+pl.name.toUpperCase()+(pl.isThan?" <i>THÂN</i>":"")+"</b><span>"+(dvAge[chi]!=null?dvAge[chi]:"")+"</span></div>"+
   main.map(function(st){return "<div class=\"lsMain\" style=\"color:"+starColor1408(st.name)+"\"><span aria-hidden=\"true\">●</span> "+esc(st.name)+(st.bright?"("+st.bright+")":"")+(st.hoa?" <em>("+esc(st.hoa)+")</em>":"")+"</div>"}).join("")+/*mauNguHanh1408*/
   aux.map(function(st){return "<div class=\"lsAux"+(st.kind==="hung"||st.kind==="khong"?" lsHung":"")+"\" style=\"color:"+starColor1408(st.name)+(st.kind==="hung"?" ;font-weight:700":"")+"\">"+esc(st.name)+(st.hoa?" ("+esc(st.hoa)+")":"")+"</div>"}).join("")+
   (fc.luuStars||[]).filter(function(x){return x.chi===chi}).map(function(x){
     return "<div class=\"lsLuu1408\" style=\"color:"+starColor1408(x.name)+";background:#fdf3d0;border:1px dashed #c9a45c;border-radius:6px;padding:0 4px;margin-top:2px;font-weight:700\">"+(_lg1424==="zh"?"流":"L.")+esc(_sn1424(x.name))+"</div>"/*tuViTon1424*/}).join("")+/*saoLuu1408*/
   Object.keys(fc.luuNien.hoa||{}).filter(function(star){
     return pl.stars.some(function(x){return x.name===star})}).map(function(star){
     return "<div class=\"lsLuuHoa1408\" style=\"color:#7a3b00;background:#fdeeda;border-radius:6px;padding:0 4px;margin-top:2px;font-weight:700\">"+(_lg1424==="zh"?"流":"L.")+esc(_sn1424(fc.luuNien.hoa[star]))+" "+esc(_sn1424(star))+"</div>"/*tuViTon1424*/}).join("")+
   "</div>"}
 var order=[5,6,7,8,4,-1,-2,9,3,-3,-4,10,2,1,0,11];
 var html="<style>/*kiemKhach1222-1658*/.lsWrap{overflow-x:auto;margin:10px 0}.lsGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));min-width:0;border:2px solid #8a6d2f;background:#fffdf4;color:#222;font-size:12px;line-height:1.35}.lsCell{border:1px solid #cbb26a;padding:4px;min-height:92px;min-width:0;overflow-wrap:anywhere}.lsMenh{background:#fdf3d0}.lsHead{display:flex;justify-content:space-between;flex-wrap:wrap;gap:2px;font-size:12px;color:#6b5310;border-bottom:1px dotted #cbb26a;padding-bottom:2px;margin-bottom:2px}.lsHead i{color:#b00;font-style:normal}.lsMain{font-weight:700;color:#7a1f1f}.lsMain em{color:#b8860b;font-style:normal;font-weight:600}.lsAux{color:#335}.lsHung{color:#a33}.lsCenter{grid-column:2/4;grid-row:2/4;border:1px solid #cbb26a;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:8px;gap:2px;background:#fff8e1}</style>"+
  "<div class=\"lsWrap\"><div class=\"lsGrid\">";
 var centerDone=false;
 order.forEach(function(chi){
  if(chi<0){if(!centerDone){html+=center;centerDone=true}return}
  html+=cell(chi)});
 var _elN1424={vi:["Mộc","Hoả","Thổ","Kim","Thuỷ"],en:["Wood","Fire","Earth","Metal","Water"],zh:["木","火","土","金","水"]}[_lg1424];
 html+="</div></div>"+
  "<div class=\"lsLegend1408\" style=\"font-size:14px;line-height:1.6;color:#2b2118;background:#fffdf4;border:1px solid #e8dcc4;border-radius:10px;padding:8px 10px;margin:6px 0\">"+
  "<b>"+(_lg1424==="en"?"Star colours by five elements:":_lg1424==="zh"?"星曜颜色按五行：":"Màu sao theo ngũ hành:")+"</b> "+
  ["Mộc","Hoả","Thổ","Kim","Thuỷ"].map(function(el,i){
    return "<span style=\"color:"+EL_COLOR1408[el]+";font-weight:800\">● "+_elN1424[i]+"</span>"}).join(" · ")+
  (_lg1424==="en"?" (Wood green, Fire red, Earth ochre, Metal grey, Water dark blue). ● marks main stars. ":"" )+
  (_lg1424==="zh"?"（木绿、火红、土赭、金灰、水深蓝）。● 为主星。":"")+
  (_lg1424==="vi"?" (Mộc xanh lá, Hoả đỏ, Thổ vàng nâu, Kim xám, Thuỷ đen xanh). Chấm ● là chính tinh. ":"")+
  "<b>L.</b> "+(_lg1424==="en"?"marks annual moving stars of year ":_lg1424==="zh"?"为流年星（":"là sao lưu của năm xem ")+fc.luuNien.lunarYear+" ("+(_lg1424==="en"?({Giáp:"Jia",Ất:"Yi",Bính:"Bing",Đinh:"Ding",Mậu:"Wu",Kỷ:"Ji",Canh:"Geng",Tân:"Xin",Nhâm:"Ren",Quý:"Gui"}[fc.luuNien.canName]||fc.luuNien.canName)+" "+({Tý:"Zi",Sửu:"Chou",Dần:"Yin",Mão:"Mao",Thìn:"Chen",Tỵ:"Si",Ngọ:"Wu",Mùi:"Wei",Thân:"Shen",Dậu:"You",Tuất:"Xu",Hợi:"Hai"}[fc.luuNien.chiName]||fc.luuNien.chiName):_lg1424==="zh"?({Giáp:"甲",Ất:"乙",Bính:"丙",Đinh:"丁",Mậu:"戊",Kỷ:"己",Canh:"庚",Tân:"辛",Nhâm:"壬",Quý:"癸"}[fc.luuNien.canName]||fc.luuNien.canName)+({Tý:"子",Sửu:"丑",Dần:"寅",Mão:"卯",Thìn:"辰",Tỵ:"巳",Ngọ:"午",Mùi:"未",Thân:"申",Dậu:"酉",Tuất:"戌",Hợi:"亥"}[fc.luuNien.chiName]||fc.luuNien.chiName):fc.luuNien.canName+" "+fc.luuNien.chiName)+")"/*tuViTon1424*/+(_lg1424==="en"?", unlike birth stars without L. ":_lg1424==="zh"?"），与本命星不同。":", khác sao gốc không có chữ L. ")+
  (_lg1424==="en"?"Element variants between books: Lian Zhen Fire (some Wood), Tan Lang Wood (some Water), Ju Men Water (some Wood/Earth), Tian Xiang Water (some Wood), Tian Liang Wood (some Earth), Qi Sha Metal (some Fire); En Guang Wood, Tian Gui Earth (counted from Wen Qu against the day, Vietnamese books; Chinese books count forward), Tian Guan Fire (some Earth; stem table variants for Yi/Bing/Ji/Ren years).":
   _lg1424==="zh"?"五行异本：廉贞火（或木）、贪狼木（或水）、巨门水（或木/土）、天相水（或木）、天梁木（或土）、七杀金（或火）；恩光木、天贵土（越南书自文曲逆数生日，中国书顺数）、天官火（或土；乙丙己壬年干表有异本）。":
   "Dị bản hành giữa các sách: Liêm Trinh Hoả (có sách Mộc), Tham Lang Mộc (có sách Thuỷ), Cự Môn Thuỷ (có sách Mộc/Thổ), Thiên Tướng Thuỷ (có sách Mộc), Thiên Lương Mộc (có sách Thổ), Thất Sát Kim (có sách Hoả); Ân Quang Mộc, Thiên Quý Thổ (đếm nghịch từ Văn Khúc theo sách Việt, sách Hoa đếm thuận), Thiên Quan Hoả (có sách Thổ; bảng can Ất/Bính/Kỷ/Nhâm có dị bản); thầy ghi theo bảng phổ biến.")+"</div>";
 return html}
function shortAnalysis(ds){
 if(!ds||!ds.fullChart)return "";
 var menh=palaceOf(ds,"Mệnh"),fc=ds.fullChart;
 var dv=ds.chart.daiVan?fc.daiVans[ds.chart.daiVan.index]:null;
 return "<p><b>Phân tích ngắn (miễn phí):</b> Chào con thân mến, cung Mệnh của con ở "+menh.chiName+
  " có "+palacePlainText(menh)+". Cục "+CUC_NAME[ds.chart.cucEl]+" so với bản mệnh "+ds.yearNapAmEl+
  " cho thấy nhịp đời con "+relation(ds.chart.cucEl,ds.yearNapAmEl).text+"."+
  (dv?" Khoảng tuổi "+dv.fromAge+"–"+dv.toAge+" con đang đi qua cung "+dv.palace+" ("+dv.plain+")"+
   (dv.mainStars.length?" với "+dv.mainStars.join(", "):"")+".":"")+
  " Năm nay điều nổi bật là "+fc.luuNien.plain+". Con đọc để cân nhắc thôi nhé, thầy không nói chắc điều gì sẽ xảy ra đâu.</p>"}

function compute(profile,when){var ds=computeRaw(profile,when);if(ds){ds.tree=buildTree(ds,when);ds.fullChart=buildChart(ds,when)}return ds}
function loadProfile(){
 try{var p=JSON.parse(localStorage.getItem("dhtl_base_profile")||"null");
  if(p&&p.dob)return p}catch(e){}
 try{var d=JSON.parse(localStorage.getItem("dhtl_daily_profile")||"null");
  if(d&&d.dob)return{name:d.name||"",dob:d.dob,hourChi:d.hourChi||null,city:d.city||""}}catch(e){}
 return null}
function loadDataset(){
 try{var d=JSON.parse(localStorage.getItem("dhtl_base_dataset")||"null");
  var today=vnNow1440();var dayKey=today.getFullYear()+"-"+(today.getMonth()+1)+"-"+today.getDate()+"-"+today.getHours();/*kiemKhach1440: khoa dataset theo ngay/gio Viet Nam*/
  if(d&&(d.version===2||d.version===3)&&d.tree&&d.fullChart&&d.fullChart.version===3){
   if(d.dhtlDatasetDay===dayKey)return d;
   var p0=d.profile||loadProfile();if(p0){var fresh=compute(p0);if(fresh){fresh.dhtlDatasetDay=dayKey;saveDataset(fresh);return fresh}}
   return d}}catch(e){}
 var p=loadProfile();if(!p)return null;
 var ds=compute(p);if(ds)saveDataset(ds);return ds}
function saveDataset(ds){
 try{localStorage.setItem("dhtl_base_dataset",JSON.stringify(ds));
  localStorage.setItem("dhtl_base_profile",JSON.stringify(ds.profile))}catch(e){}}
function scopeOf(text){
 var t=String(text||"").toLowerCase();
 if(/cả đời|trọn đời|số mệnh|vận mệnh|cuộc đời|tương lai xa|10 năm|mười năm|giai đoạn/.test(t))
  return{key:"life",label:"cả đời con và lúc này trong đời con",tool:"điều thầy đã biết về con"};
 if(/năm nay|năm tới|sang năm|năm sau|cả năm/.test(t))
  return{key:"year",label:"năm nay của con",tool:"thầy nhớ điều con đã kể, xem năm nay, rồi xem việc con hỏi"};
 if(/tháng này|tháng tới|tháng sau|trong tháng|tuần này|tuần tới|tuần sau/.test(t))
  return{key:"month",label:"việc trong tháng/tuần tới",tool:"thầy nhớ điều con đã kể, xem tháng này, rồi xem việc con hỏi"};
 if(/hôm nay|chiều nay|sáng mai|ngày mai|mấy giờ|giờ nào|khi nào|bao giờ/.test(t))
  return{key:"day",label:"thời điểm gần",tool:"thầy nhớ điều con đã kể, xem tháng này, rồi xem lúc con hỏi"};
 return{key:"specific",label:"việc cụ thể trước mắt",tool:"thầy nhớ điều con đã kể và lúc này của con, rồi xem việc con hỏi"}}
function contextText(text){
 var ds=loadDataset();if(!ds)return "";
 var sc=scopeOf(text),c=ds.current,dm=ds.dayMaster;
 var levels=routeLevels(sc.key),parts=[];
 levels.forEach(function(lv){var n=ds.tree&&ds.tree[lv];if(!n)return;
  if(lv==="life")parts.push(tpl("ctxLife","Con là người {trait}",{trait:tr(dm.trait)}));
  else if(n.relation)parts.push(tpl("ctxRel","{label}: {rel}",{label:trLabel(n.label),rel:tr(n.relation.text)}));
  else if(n.note)parts.push(tpl("ctxNote","{label}: {note}",{label:trLabel(n.label),note:tr(n.note)}))});
 var chartLine=chartReading(ds,text);
 return tpl("ctxHead","Thầy nhớ điều con đã kể với thầy trước nhé. {parts}. ",{parts:parts.map(function(x){return x.charAt(0).toUpperCase()+x.slice(1)}).join(". ")})+(chartLine?chartLine+" ":"")+
  tpl("ctxTail","Thầy hiểu con đang hỏi về {scope}. Thầy xem cả đời con trước, rồi mới xem việc này. Như vậy thầy gợi ý sát với con hơn.",{scope:tr(sc.label)})}
var TOPIC_PALACE=[
 {id:"work",label:"công việc",palace:"Quan Lộc",kw:/công việc|nghỉ việc|đổi việc|sếp|hợp đồng|khởi nghiệp|mở quán|sự nghiệp|thăng chức/},
 {id:"money",label:"tiền bạc",palace:"Tài Bạch",kw:/tiền|tài lộc|đầu tư|cho vay|mua nhà|kinh doanh|làm ăn|thu nhập|lương/},
 {id:"love",label:"tình cảm",palace:"Phu Thê",kw:/tình cảm|người yêu|vợ|chồng|hôn nhân|cưới|chia tay|quay lại|duyên/},
 {id:"family",label:"gia đình",palace:"Phụ Mẫu",kw:/gia đình|cha mẹ|bố mẹ|anh chị em|con cái/},
 {id:"health",label:"sức khoẻ tinh thần",palace:"Tật Ách",kw:/sức khoẻ|sức khỏe|mệt mỏi|căng thẳng|lo lắng|mất ngủ|cô đơn|buồn|chữa lành/},
 {id:"home",label:"nhà cửa",palace:"Điền Trạch",kw:/nhà cửa|chuyển nhà|mua đất|phong thủy nhà/},
 {id:"travel",label:"đi xa",palace:"Thiên Di",kw:/đi xa|du lịch|định cư|nước ngoài|chuyển chỗ/},
 {id:"friends",label:"bạn bè, đối tác",palace:"Nô Bộc",kw:/bạn bè|đối tác|đồng nghiệp|cộng sự/}];
function palaceOf(ds,name){if(!ds||!ds.fullChart)return null;
 return ds.fullChart.palaces.find(function(p){return p.name===name})||null}
function palacePlainText(pl){
 if(!pl)return"";
 if(pl.mainStars.length)return pl.mainStars.map(function(st){
  return st.name+((st.plain||st.hoa)?" ("+[st.plain?tr(st.plain):"",st.hoa?tr(st.hoa):""].filter(Boolean).join("; ")+")":"")}).join(", ");
 return tpl("noMain","chưa có sao chính, nên thầy xem thêm {opp}{stars} ở phía đối diện",{opp:tr(PALACE_PLAIN[PALACES.indexOf(pl.oppositePalace)]||pl.oppositePalace),
  stars:pl.oppositeMain.length?" ("+pl.oppositeMain.join(", ")+")":""})}
function topicOf(text){var t=String(text||"").toLowerCase();
 for(var i=0;i<TOPIC_PALACE.length;i++)if(TOPIC_PALACE[i].kw.test(t))return TOPIC_PALACE[i];
 return null}
function chartReading(ds,text){
 if(!ds||!ds.fullChart)return "";
 var fc=ds.fullChart,topic=topicOf(text);
 var menh=palaceOf(ds,"Mệnh");
 var parts=[tpl("chartHead","Trên lá số của con, phần nói về chính con có {stars}",{stars:palacePlainText(menh)})];
 if(topic){var pl=palaceOf(ds,topic.palace);
  parts.push(tpl("chartTopic","Về {topic}, phần {plain} của con có {stars}",{topic:tr(topic.label),plain:tr(pl.plain),stars:palacePlainText(pl)}))}
 if(ds.chart&&ds.chart.daiVan){var dv=fc.daiVans[ds.chart.daiVan.index];
  if(dv)parts.push(tpl("chartStage","Khoảng tuổi {a}–{b} của con gắn với {plain}{stars}",{a:dv.fromAge,b:dv.toAge,plain:tr(dv.plain),
   stars:dv.mainStars.length?" ("+dv.mainStars.join(", ")+")":""}))}
 parts.push(tpl("chartTouch","Năm nay rõ nhất là {y}. Tháng này rõ nhất là {m}. Hôm nay rõ nhất là {d}",{y:tr(fc.luuNien.plain),m:tr(fc.luuNguyet.plain),d:tr(fc.luuNhat.plain)}));
 return parts.join(". ")+". "+tpl("chartNote","Con đọc để cân nhắc thôi nhé. Thầy không nói chắc điều gì sẽ xảy ra đâu.")}
function coupleReading(dsA,dsB){
 if(!dsA||!dsB)return "";
 var relAB=relation(dsB.dayMaster.element,dsA.dayMaster.element);
 var relBA=relation(dsA.dayMaster.element,dsB.dayMaster.element);
 var phuA=palaceOf(dsA,"Phu Thê"),phuB=palaceOf(dsB,"Phu Thê");
 var menhA=palaceOf(dsA,"Mệnh"),menhB=palaceOf(dsB,"Mệnh");
 return tpl("couple","Thầy xem hai con cùng nhau nhé. Người thứ nhất là người {a}. Người thứ hai là người {b}. Với người thứ nhất, người kia {ab}. Còn với người thứ hai, người kia {ba}.{love}{core} Muốn hợp nhau bền lâu, hai con cứ lắng nghe nhau nhé. Nhường nhau một chút. Nói rõ điều mỗi người cần. Hai con đọc để cân nhắc thôi nhé. Thầy không nói chắc về duyên số đâu. Hai con muốn hỏi tiếp điều gì không?",
  {a:tr(dsA.dayMaster.trait),b:tr(dsB.dayMaster.trait),ab:tr(relAB.text),ba:tr(relBA.text),
   love:phuA&&phuB?tpl("coupleLove"," Phần hôn nhân và người bạn đời của người thứ nhất có {a}. Của người thứ hai có {b}.",{a:palacePlainText(phuA),b:palacePlainText(phuB)}):"",
   core:menhA&&menhB?tpl("coupleCore"," Trên lá số, phần nói về chính người thứ nhất có {a}. Của người thứ hai có {b}.",{a:palacePlainText(menhA),b:palacePlainText(menhB)}):""})}
function morningChartLine(ds){
 if(!ds||!ds.fullChart)return "";
 var fc=ds.fullChart;
 return tpl("morning","Trên lá số của con, hôm nay rõ nhất là {d}. Giờ này nghiêng về {h}. Cả tháng này, điều chung nhất là {m}. Con cứ thong thả đi từng bước nhỏ nhé.",{d:tr(fc.luuNhat.plain),h:tr(fc.luuThoi.plain),m:tr(fc.luuNguyet.plain)})}
function chartKey(ds){return ds&&ds.profile?ds.profile.dob+"|"+(ds.profile.hourChi||""):""}
function chartUnlocked(ds){try{return localStorage.getItem("dhtl_chart_unlocked")===chartKey(ds)}catch(e){return false}}
window.unlockChart=function(){
 var ds=loadDataset();if(!ds)return;
 var total=typeof pointsTotal==="function"?pointsTotal():0;
 var note=document.getElementById("chartUnlockNote");
 if(total<80){if(note)note.innerHTML=tpl("lockShort","Điểm của con chưa đủ 80, con còn thiếu {missing} điểm. Con điểm danh mỗi ngày được 2 điểm, chia sẻ bài viết được thêm điểm nhé. Phần ở trên con vẫn đọc miễn phí nhé.",{missing:80-total});return}
 if(typeof confirmSpend==="function"&&!confirmSpend(80,tpl("lockLabel","Lá số trọn đời")))return;
 if(typeof spendPoints!=="function"||!spendPoints(80,"Mở lá số trọn đời")){if(note)note.textContent=tpl("lockFail","Thầy chưa trừ được điểm con ạ. Con thử lại giúp thầy nhé.");return}
 try{localStorage.setItem("dhtl_chart_unlocked",chartKey(ds))}catch(e){}
 render();
 var box=document.getElementById("baseOut");if(box)box.scrollIntoView({behavior:"smooth",block:"center"});
};
function render(){
 var box=document.getElementById("baseOut");if(!box)return;
 var ds=loadDataset();
 var form=document.getElementById("baseForm");
 if(!ds){box.innerHTML=tpl("empty","<p>Con điền giúp thầy một lần ở trên nhé. Thầy sẽ dựng nền riêng cho con và lưu ngay trên máy này. Từ đó, mỗi câu con hỏi, thầy đều nhớ lại điều con đã kể trước.</p>");return}
 if(form)form.hidden=true;
 var c=ds.current,dm=ds.dayMaster,unlocked=chartUnlocked(ds);
 var stage=ds.chart&&ds.chart.daiVan
  ?"<p>"+tpl("stage","<b>Giai đoạn hiện tại của con:</b> khoảng tuổi {a}–{b}. Nhịp của giai đoạn này là {rel}. Giai đoạn kế tiếp bắt đầu vào khoảng tuổi {next}.",{a:ds.chart.daiVan.fromAge,b:ds.chart.daiVan.toAge,rel:esc(tr(ds.chart.daiVan.relation.text)),next:ds.chart.daiVan.nextFromAge})+"</p>"
  :"<p>"+tpl("stagePlain","<b>Giai đoạn hiện tại của con:</b> {stage}.{add}",{stage:esc(tr(c.lifeStage)),add:ds.profile.hourChi?"":tpl("stageAdd"," Con kể thêm khoảng giờ sinh và giới tính nhé, nếu con muốn thầy tính rõ từng khoảng mười năm cho con.")})+"</p>";
 box.innerHTML=
  "<p>"+tpl("greet","Chào con thân mến, ông đã nhớ điều con kể rồi. Điều con kể chỉ nằm trên máy của con thôi.")+"</p>"+
  "<p>"+tpl("core","<b>Con người của con:</b> con {trait}. Điều giúp con vững vàng nhất là {support}.",{trait:esc(tr(dm.trait)),support:esc(tr(dm.support))})+"</p>"+
  stage+
  chartGridHTML(ds)+shortAnalysis(ds)+
  "<p>"+tpl("yearMonth","<b>Năm nay:</b> nhịp {y}. <b>Tháng này:</b> nhịp {m}.",{y:esc(tr(c.yearRelation.text)),m:esc(tr(c.monthRelation.text))})+"</p>"+
  (ds.tree?"<p>"+tpl("todayHour","<b>Hôm nay:</b> nhịp {d}. <b>Giờ này:</b> nhịp {h}.",{d:esc(tr(ds.tree.day.relation.text)),h:esc(tr(ds.tree.hour.relation.text))})+"</p>":"")+
  "<p>"+tpl("fromNow","Từ nay, con cứ hỏi thầy bất cứ việc gì nhé. Việc trong tháng tới, công việc, tình cảm hay một quyết định cụ thể đều được. Thầy nhớ lại điều con đã kể trước, rồi mới xem việc nhỏ cùng con. Như vậy thầy gợi ý sát với con hơn. Con muốn bắt đầu bằng điều gì?")+"</p>"+
  (ds.fullChart&&unlocked?"<p>"+tpl("explore","<b>Con muốn xem thêm lĩnh vực nào?</b> Con bấm một nút dưới đây nhé. Thầy đọc ngay từ lá số của con cho con nghe.")+"</p><div class=\"tabs\">"+
   [["work","Công việc"],["money","Tiền bạc"],["love","Tình cảm"],["family","Gia đình"],["health","Sức khoẻ tinh thần"],["home","Nhà cửa"],["travel","Đi xa"],["friends","Bạn bè · đối tác"],["year","Năm nay"],["month","Tháng này"],["today","Hôm nay · giờ này"]].map(function(x){return "<button type=\"button\" onclick=\"chartTopic(\'"+x[0]+"\')\">"+esc(tr(x[1]))+"</button>"}).join("")+"</div><div id=\"chartTopicOut\" aria-live=\"polite\"></div>":"")+
  (ds.fullChart&&!unlocked?"<div class=\"deepBox\"><h3>"+tpl("lockTitle","Lá số trọn đời của con")+"</h3><p>"+tpl("lockBody","Phần ở trên con đọc miễn phí nhé. Con mở lá số trọn đời, con xem thêm 12 lĩnh vực trong đời con: công việc, tiền bạc, tình cảm, gia đình, sức khoẻ tinh thần, nhà cửa, đi xa và bạn bè. Con cũng xem từng khoảng mười năm, năm nay, tháng này, hôm nay và giờ này.")+"</p><div class=\"deepPreview\"><p>"+tpl("lockPreview","<b>Con xem trước một đoạn nhé:</b> năm nay điều nổi bật với con là {y}.",{y:esc(tr(ds.fullChart.luuNien.plain))})+"</p><p class=\"blur\" aria-hidden=\"true\">"+tpl("lockBlur","Từng khoảng mười năm và 12 lĩnh vực của con sẽ nằm ở phần còn lại.")+"</p></div><p>"+tpl("lockPrice","<b>Lá số trọn đời là 80 điểm, con mở một lần rồi xem lại không trừ thêm.</b> Khách mới thầy tặng 30 điểm chào mừng. Thầy luôn nói rõ số dư trước và sau, rồi hỏi con trước khi trừ điểm.")+"</p><button class=\"btn\" type=\"button\" onclick=\"unlockChart()\">"+tpl("lockBtn","Con muốn mở lá số trọn đời bằng 80 điểm")+"</button><p class=\"note\" id=\"chartUnlockNote\" aria-live=\"polite\"></p></div>":"")+
  "<p class=\"note\">"+tpl("note","Đây là điều thầy nhớ về con để dùng lâu dài. Thầy không nói chắc về số phận của con đâu nhé. Phần đọc thêm thầy đang kiểm tra kỹ, xong mới mở cho con.")+"</p>"+
  (ds.fullChart&&unlocked?"<details><summary>"+tpl("mapSummary","Phân tích dài lá số của con (12 cung, từng khoảng mười năm)")+"</summary>"+
   ds.fullChart.palaces.map(function(pl){return "<p><b>"+esc(tr(pl.plain))+"</b>"+(pl.isThan?tpl("than"," (nơi con gửi gắm nhiều nhất)"):"")+": "+
    (pl.stars.length?pl.stars.map(function(st){return (st.kind==="main"?"<b>"+esc(st.name)+"</b>":esc(st.name))+(st.plain?" — "+esc(tr(st.plain)):"")+(st.hoa?" ("+esc(tr(st.hoa))+")":"")}).join("; ")
     :tpl("emptyPalace","phần này chưa có sao chính, nên thầy xem thêm phần đối diện để gợi ý cho con"))+"</p>"}).join("")+
   (ds.fullChart.daiVans.length?"<p>"+tpl("decadeHead","<b>Nhịp từng mười năm:</b> ")+ds.fullChart.daiVans.map(function(dv){
     return tpl("decadeItem","{a}–{b} tuổi gắn với {p}",{a:dv.fromAge,b:dv.toAge,p:esc(tr(dv.plain))})}).join("; ")+".</p>":"")+
   "<p>"+tpl("touches","<b>Năm nay</b> nổi bật là {y}. <b>Tháng này</b> nổi bật là {m}. <b>Hôm nay</b> nổi bật là {d}. <b>Giờ này</b> nổi bật là {h}.",{y:esc(tr(ds.fullChart.luuNien.plain)),m:esc(tr(ds.fullChart.luuNguyet.plain)),d:esc(tr(ds.fullChart.luuNhat.plain)),h:esc(tr(ds.fullChart.luuThoi.plain))})+"</p></details>":"")+
  "<div class=\"elRow\" style=\"max-width:none\"><button class=\"ghost\" type=\"button\" style=\"width:auto\" onclick=\"editBaseProfile()\">"+tpl("edit","Sửa điều con đã kể")+"</button>"+
  "<button class=\"ghost\" type=\"button\" style=\"width:auto\" onclick=\"deleteBaseProfile()\">"+tpl("del","Xoá điều con đã kể trên máy này")+"</button></div>"+
  "<p><a href=\"#hoi\">"+tpl("askSpecific","Hỏi một việc cụ thể")+"</a> · <a href=\"#cach-xem\">"+tpl("chooseWay","Chọn cách xem con thích")+"</a></p>";
}
function syncForms(p){
 [["cname",p.name],["cdob",p.dob],["gName",p.name],["gDob",p.dob],
  ["dName",p.name],["dDob",p.dob],["tvDob",p.dob],["btDob",p.dob],
  ["numDob",p.dob],["astroDob",p.dob],["bcDob",p.dob]].forEach(function(x){
  var e=document.getElementById(x[0]);if(e&&x[1])e.value=x[1]});
 [["gHour",p.hourChi],["dHour",p.hourChi]].forEach(function(x){
  var e=document.getElementById(x[0]);if(e&&x[1])e.value=String(x[1])});
 try{var old=JSON.parse(localStorage.getItem("dhtl_daily_profile")||"{}");
  localStorage.setItem("dhtl_daily_profile",JSON.stringify(
   {name:p.name||old.name||"",dob:p.dob,hourChi:p.hourChi||old.hourChi||null,
    city:p.city||old.city||""}))}catch(e){}
}
window.saveBaseProfile=function(){
 var p={name:document.getElementById("baseName").value.trim(),
  dob:document.getElementById("baseDob").value.trim(),
  hourChi:+document.getElementById("baseHour").value||null,
  birthPlace:document.getElementById("basePlace").value.trim(),
  gender:document.getElementById("baseGender").value||null};
 var dobP=parseDob(p.dob);if(!dobP){alert(tpl("alertDob","Con ghi giúp thầy ngày sinh nhé. Ví dụ: 01/01/1990, hoặc con gõ liền 01011990 cũng được."));return}p.dob=fmtDob(dobP);
 var ds=compute(p);if(!ds){alert(tpl("alertFail","Thầy chưa xem được từ ngày sinh này. Con kiểm tra lại giúp thầy một chút nhé."));return}
 saveDataset(ds);syncForms(ds.profile);render();
 if(typeof renderDaily==="function")renderDaily();
 if(typeof elGateRender==="function")elGateRender();
 var box=document.getElementById("baseOut");
 if(box)box.scrollIntoView({behavior:"smooth",block:"center"});
};
window.editBaseProfile=function(){
 var p=loadProfile()||{};var form=document.getElementById("baseForm");
 if(form)form.hidden=false;
 [["baseName",p.name],["baseDob",p.dob],["basePlace",p.birthPlace]].forEach(function(x){
  var e=document.getElementById(x[0]);if(e)e.value=x[1]||""});
 var h=document.getElementById("baseHour");if(h)h.value=p.hourChi||"";
 var g=document.getElementById("baseGender");if(g)g.value=p.gender||"";
 if(form)form.scrollIntoView({behavior:"smooth",block:"center"});
};
window.deleteBaseProfile=function(){
 try{localStorage.removeItem("dhtl_base_profile");localStorage.removeItem("dhtl_daily_profile");localStorage.removeItem("dhtl_chart_unlocked");
  localStorage.removeItem("dhtl_base_dataset")}catch(e){}
 var form=document.getElementById("baseForm");if(form)form.hidden=false;
 render()};
window.chartTopic=function(id){
 var ds=loadDataset(),out=document.getElementById("chartTopicOut");
 if(!ds||!out)return;
 if(!chartUnlocked(ds)){out.innerHTML="<p>"+tpl("lockFirst","Con mở lá số trọn đời bằng 80 điểm ở trên trước nhé. Phần ở trên con vẫn đọc miễn phí.")/*kiemKhach0328*/+"</p>";return}
 var q={work:"công việc của con",money:"tiền bạc của con",love:"tình cảm của con",
  family:"gia đình của con",health:"sức khoẻ tinh thần của con",home:"nhà cửa của con",
  travel:"đi xa",friends:"bạn bè đối tác",year:"năm nay",month:"tháng này",today:"hôm nay"}[id]||"";
 var extra="";
 if(id==="health")extra="<p>"+tpl("health","Thầy chỉ gợi ý cách chăm lo cho người và lòng con nhẹ nhàng thôi. Nếu con mệt kéo dài, con nên gặp bác sĩ hoặc chuyên gia tâm lý nhé. Sức khoẻ của con là quan trọng nhất.")+"</p>";
 if(id==="money")extra="<p>"+tpl("money","Về tiền bạc, con đọc lời thầy để cân nhắc thôi nhé. Quyết định đầu tư vẫn cần con cân nhắc thật kỹ. Khi cần, con hỏi thêm chuyên gia nhé.")+"</p>";
 out.innerHTML="<p>"+(pack()?tpl("greetShort","Chào con thân mến, "):"Chào con thân mến, ")+esc(chartReading(ds,q))+"</p>"+extra+
  "<p class=\"note\">"+tpl("topicNote","Con đọc lời gợi ý từ lá số của con để cân nhắc thôi nhé. Thầy không nói chắc điều gì đâu. Con muốn hỏi tiếp điều gì không?")+"</p>"};
window.DHTL_BASE={compute:compute,loadDataset:loadDataset,loadProfile:loadProfile,
 contextText:contextText,scopeOf:scopeOf,buildTree:buildTree,routeLevels:routeLevels,buildChart:buildChart,ziweiChi:ziweiChi,render:render,parseDob:parseDob,chartReading:chartReading,chartGridHTML:chartGridHTML,shortAnalysis:shortAnalysis,chartUnlocked:chartUnlocked,coupleReading:coupleReading,morningChartLine:morningChartLine,palaceOf:palaceOf,topicOf:topicOf,MAIN_STARS:MAIN_STARS,STAR_PLAIN:STAR_PLAIN,AUX_PLAIN:AUX_PLAIN,CAN:CAN,CHI:CHI,CHI_EL:CHI_EL,napAmName:napAmName,CUC_NAME:CUC_NAME,CHU_MENH:CHU_MENH,CHU_THAN:CHU_THAN,STAR_EL1408:STAR_EL1408,EL_COLOR1408:EL_COLOR1408,starColor1408:starColor1408,luuStars1408:luuStars1408,
 _test:{napAmEl:napAmEl,relation:relation}};
if(document.readyState==="loading")
 document.addEventListener("DOMContentLoaded",function(){render();
  var ds=loadDataset();if(ds)syncForms(ds.profile)});
else{render();var ds0=loadDataset();if(ds0)syncForms(ds0.profile)}
})();
