/* Đồng Hành — bộ dữ liệu gốc xuyên suốt (máy bên trong).
   Logic thầy chốt 16/12/2026 07:29, hội đồng bổ sung:
   1) Hồ sơ gốc một lần: ngày/giờ/nơi sinh (+ giới tính nếu khách chia sẻ).
   2) Máy dựng bức tranh nền: tứ trụ (năm/tháng/ngày/giờ), lá số cơ bản
      (cung mệnh/thân, cục, đại vận 10 năm, tiểu vận/lưu niên năm nay).
      Trung thực: chưa an sao đầy đủ, không phán sao hạn; trụ tháng theo
      tháng âm lịch (bản sâu theo tiết khí đang kiểm chứng).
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
"Mộc":"thích lớn lên và mở đường, hợp học điều mới, làm việc có ý nghĩa lâu dài",
"Hoả":"ấm, sáng và truyền cảm hứng, hợp việc cần hiện diện và lan toả",
"Thổ":"bền, chắc và đáng tin, hợp xây nền, giữ lời và chăm sóc người thân",
"Kim":"rõ ràng, nguyên tắc và quyết đoán, hợp việc cần kỷ luật và chất lượng",
"Thuỷ":"mềm, sâu và linh hoạt, hợp lắng nghe, nghiên cứu và thích nghi"};
var EL_SUPPORT={
"Mộc":"nước, sự nghỉ ngơi và người nâng đỡ nhẹ nhàng",
"Hoả":"củi khô là kỷ luật nhỏ mỗi ngày và người cùng chí hướng",
"Thổ":"ánh sáng, vận động đều và niềm vui nhỏ",
"Kim":"nền tảng chắc, giấy tờ rõ ràng và người đáng tin",
"Thuỷ":"khuôn khổ vừa đủ, lịch trình rõ và sự gọn gàng"};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function parseDob(t){var m=String(t||"").trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
 if(!m)return null;var d=+m[1],mo=+m[2],y=+m[3];
 var dt=new Date(y,mo-1,d);
 if(d<1||mo<1||mo>12||y<1900||y>2100||dt.getDate()!==d||dt.getMonth()!==mo-1)return null;
 return{d:d,mo:mo,y:y}}
function fmtDob(b){return (b.d<10?"0":"")+b.d+"/"+(b.mo<10?"0":"")+b.mo+"/"+b.y}
function pillarName(p){return p?CAN[p.can]+" "+CHI[p.chi]:null}
function sexagenaryIndex(p){for(var i=0;i<60;i++)if(i%10===p.can&&i%12===p.chi)return i;return 0}
function napAmEl(p){return NAP_AM_EL[Math.floor(sexagenaryIndex(p)/2)]}
function relation(el,me){
 if(el===me)return{key:"same",text:"đồng hành cùng nhịp của bạn, hợp giữ vững điều đang làm"};
 if(SINH[el]===me)return{key:"support",text:"nâng đỡ bạn, hợp nhờ người giúp và nhận thêm nguồn lực"};
 if(SINH[me]===el)return{key:"output",text:"cho đi và sáng tạo nhiều, hợp chia sẻ giá trị, nhớ giữ sức cho mình"};
 if(KHAC[me]===el)return{key:"control",text:"chủ động, bạn nắm được việc, hợp chốt điều cụ thể từng bước"};
 return{key:"pressure",text:"áp lực và khuôn khổ vừa phải, hợp đi chậm, rõ giấy tờ, tránh đối đầu"}};
function lifeStage(age){
 if(age<13)return"giai đoạn gieo nền: học, gia đình và thói quen tốt là quý nhất";
 if(age<23)return"giai đoạn mở đường: học nghề, thử sức và chọn người đồng hành";
 if(age<33)return"giai đoạn dựng sự nghiệp và tổ ấm: nền chắc quan trọng hơn tốc độ";
 if(age<43)return"giai đoạn gánh vác và khẳng định: giữ sức, chọn việc đáng làm";
 if(age<53)return"giai đoạn chín muồi: chuyển kinh nghiệm thành giá trị cho người khác";
 if(age<63)return"giai đoạn thu hoạch và buông bớt: sức khoẻ, gia đình và bình an lên trước";
 return"giai đoạn an dưỡng và truyền lại: nhẹ nhàng, biết ơn và chăm sóc thân tâm"}
function computeRaw(profile,when){
 when=when||new Date();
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
  var menhChi=((2+(lun.month-1)-(hourChi-1))%12+12)%12;
  var thanChi=(2+(lun.month-1)+(hourChi-1))%12;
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
  version:2,builtAt:new Date().toISOString(),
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
 when=when||new Date();var me=ds.dayMaster.element,c=ds.current;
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
  life:node("life","life","bức tranh cả đời",me,me,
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
var PALACE_PLAIN=["con người của bạn","cha mẹ và người nâng đỡ","phúc phần và đời sống tinh thần",
 "nhà cửa và nền tảng","công việc và sự nghiệp","bạn bè và người đồng hành",
 "đi xa và môi trường bên ngoài","sức khoẻ và điều cần chăm sóc","tiền bạc và cách giữ của",
 "con cái và sáng tạo","hôn nhân và đối tác","anh chị em và người ngang hàng"];
var STAR_PLAIN={"Tử Vi":"dẫn dắt, tự trọng","Thiên Cơ":"mưu trí, linh hoạt",
 "Thái Dương":"sáng, cho đi","Vũ Khúc":"quyết đoán, tiền bạc","Thiên Đồng":"ôn hoà, hưởng phúc",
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
function buildChart(ds,when){
 if(!ds.chart||!ds.profile.hourChi)return null;
 when=when||new Date();
 var menh=ds.chart.menhChi,zw=ziweiChi(ds.chart.cuc,ds.lunarBirth.day);
 var tf=((10-zw)%12+12)%12;
 var stars={};
 function put(name,chi){chi=((chi%12)+12)%12;(stars[chi]=stars[chi]||[]).push(name)}
 [["Tử Vi",0],["Thiên Cơ",-1],["Thái Dương",-3],["Vũ Khúc",-4],["Thiên Đồng",-5],["Liêm Trinh",-8]]
  .forEach(function(x){put(x[0],zw+x[1])});
 [["Thiên Phủ",0],["Thái Âm",1],["Tham Lang",2],["Cự Môn",3],["Thiên Tướng",4],
  ["Thiên Lương",5],["Thất Sát",6],["Phá Quân",10]].forEach(function(x){put(x[0],tf+x[1])});
 var mo=ds.lunarBirth.month,h=ds.profile.hourChi;
 put("Tả Phù",4+(mo-1));put("Hữu Bật",10-(mo-1));
 put("Văn Khúc",4+(h-1));put("Văn Xương",10-(h-1));
 var yearCan=ds.pillars.raw.year.can;
 put("Lộc Tồn",[2,3,5,6,5,6,8,9,11,0][yearCan]);
 var khoi=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[3,5],[3,5]][yearCan];
 put("Thiên Khôi",khoi[0]);put("Thiên Việt",khoi[1]);
 var hoaNames=["Hoá Lộc","Hoá Quyền","Hoá Khoa","Hoá Kỵ"],hoa={};
 TU_HOA[yearCan].forEach(function(star,i){hoa[star]=hoaNames[i]});
 var palaces=PALACES.map(function(name,i){
  var chi=(menh+i)%12;
  return{name:name,plain:PALACE_PLAIN[i],chi:chi,chiName:CHI[chi],
   isThan:chi===ds.chart.thanChi,
   stars:(stars[chi]||[]).map(function(st){return{name:st,plain:STAR_PLAIN[st]||"",
    hoa:hoa[st]||null}})}});
 var daiVans=[];
 if(ds.chart.forward!==null){
  for(var idx=0;idx<8;idx++){
   var dvChi=((menh+(ds.chart.forward?idx:-idx))%12+12)%12;
   daiVans.push({fromAge:ds.chart.cuc+idx*10,toAge:ds.chart.cuc+idx*10+9,
    palace:PALACES[((dvChi-menh)%12+12)%12],chiName:CHI[dvChi]})}}
 var nowLun=solarToLunar(when.getDate(),when.getMonth()+1,when.getFullYear());
 var luuChi=((nowLun.year-4)%12+12)%12;
 return{ziweiChi:zw,ziweiChiName:CHI[zw],palaces:palaces,daiVans:daiVans,
  luuNien:{lunarYear:nowLun.year,chiName:CHI[luuChi],
   palace:PALACES[((luuChi-menh)%12+12)%12]},
  note:"12 cung, 14 chính tinh, phụ tinh cơ bản, tứ hoá; luận giải tự viết lời thường"}}
function compute(profile,when){var ds=computeRaw(profile,when);if(ds){ds.tree=buildTree(ds,when);ds.fullChart=buildChart(ds,when)}return ds}
function loadProfile(){
 try{var p=JSON.parse(localStorage.getItem("dhtl_base_profile")||"null");
  if(p&&p.dob)return p}catch(e){}
 try{var d=JSON.parse(localStorage.getItem("dhtl_daily_profile")||"null");
  if(d&&d.dob)return{name:d.name||"",dob:d.dob,hourChi:d.hourChi||null,city:d.city||""}}catch(e){}
 return null}
function loadDataset(){
 try{var d=JSON.parse(localStorage.getItem("dhtl_base_dataset")||"null");
  if(d&&d.version===2&&d.tree)return d}catch(e){}
 var p=loadProfile();if(!p)return null;
 var ds=compute(p);if(ds)saveDataset(ds);return ds}
function saveDataset(ds){
 try{localStorage.setItem("dhtl_base_dataset",JSON.stringify(ds));
  localStorage.setItem("dhtl_base_profile",JSON.stringify(ds.profile))}catch(e){}}
function scopeOf(text){
 var t=String(text||"").toLowerCase();
 if(/cả đời|trọn đời|số mệnh|vận mệnh|cuộc đời|tương lai xa|10 năm|mười năm|giai đoạn/.test(t))
  return{key:"life",label:"bức tranh cả đời và giai đoạn",tool:"nền tảng của bạn"};
 if(/năm nay|năm tới|sang năm|năm sau|cả năm/.test(t))
  return{key:"year",label:"nhịp của năm",tool:"nền tảng đối chiếu nhịp năm, rồi việc cụ thể"};
 if(/tháng này|tháng tới|tháng sau|trong tháng|tuần này|tuần tới|tuần sau/.test(t))
  return{key:"month",label:"việc trong tháng/tuần tới",tool:"nền tảng đối chiếu nhịp tháng, rồi công cụ việc nhỏ"};
 if(/hôm nay|chiều nay|sáng mai|ngày mai|mấy giờ|giờ nào|khi nào|bao giờ/.test(t))
  return{key:"day",label:"thời điểm gần",tool:"nền tảng đối chiếu nhịp tháng, rồi thời điểm cụ thể"};
 return{key:"specific",label:"việc cụ thể trước mắt",tool:"nền tảng đối chiếu giai đoạn hiện tại, rồi công cụ việc nhỏ"}}
function contextText(text){
 var ds=loadDataset();if(!ds)return "";
 var sc=scopeOf(text),c=ds.current,dm=ds.dayMaster;
 var levels=routeLevels(sc.key),parts=[];
 levels.forEach(function(lv){var n=ds.tree&&ds.tree[lv];if(!n)return;
  if(lv==="life")parts.push("bạn là người "+dm.trait);
  else if(n.relation)parts.push(n.label+" có nhịp "+n.relation.text);
  else if(n.note)parts.push(n.label+": "+n.note)});
 return "Nhìn trên nền tảng của bạn: "+parts.join("; ")+". "+
  "Điều bạn hỏi thuộc "+sc.label+", nên mình đi từ bức tranh lớn xuống đúng tầng ấy rồi mới xem việc cụ thể, để lời gợi ý không rời khỏi mạch đời của bạn."}
function render(){
 var box=document.getElementById("baseOut");if(!box)return;
 var ds=loadDataset();
 var form=document.getElementById("baseForm");
 if(!ds){box.innerHTML="<p>Bạn chia sẻ một lần ở trên, mình dựng nền tảng riêng cho bạn và nhớ trên máy này. Sau đó mỗi điều bạn hỏi, mình đều đối chiếu nền ấy trước.</p>";return}
 if(form)form.hidden=true;
 var c=ds.current,dm=ds.dayMaster;
 var stage=ds.chart&&ds.chart.daiVan
  ?"<p><b>Giai đoạn hiện tại:</b> khoảng tuổi "+ds.chart.daiVan.fromAge+"–"+ds.chart.daiVan.toAge+", nhịp "+esc(ds.chart.daiVan.relation.text)+". Giai đoạn kế tiếp bắt đầu khoảng tuổi "+ds.chart.daiVan.nextFromAge+".</p>"
  :"<p><b>Giai đoạn hiện tại:</b> "+esc(c.lifeStage)+"."+(ds.profile.hourChi?"":" Bạn bổ sung khoảng giờ sinh và giới tính nếu muốn mình tính rõ nhịp từng mười năm nhé.")+"</p>";
 box.innerHTML=
  "<p>Chào con thân mến, nền tảng của con đã sẵn sàng và chỉ ở trên máy của con.</p>"+
  "<p><b>Con người lõi của bạn:</b> "+esc(dm.trait)+". Điều nuôi bạn tốt nhất là "+esc(dm.support)+".</p>"+
  stage+
  "<p><b>Năm nay:</b> nhịp "+esc(c.yearRelation.text)+". <b>Tháng này:</b> nhịp "+esc(c.monthRelation.text)+".</p>"+
  (ds.tree?"<p><b>Hôm nay:</b> nhịp "+esc(ds.tree.day.relation.text)+". <b>Giờ này:</b> nhịp "+esc(ds.tree.hour.relation.text)+".</p>":"")+
  "<p>Từ nay, bạn hỏi việc trong tháng tới, công việc, tình cảm hay một quyết định cụ thể, mình đều đối chiếu nền tảng này trước rồi mới xem việc nhỏ, để mọi lời gợi ý nối thành một mạch.</p>"+
  "<p class=\"note\">Đây là bức tranh cơ bản để đồng hành lâu dài, không phán chắc số phận. Bản sâu đầy đủ đang được kiểm chứng thêm trước khi mở.</p>"+
  (ds.fullChart?"<details><summary>Xem bản đồ 12 lĩnh vực của bạn</summary>"+
   ds.fullChart.palaces.map(function(pl){return "<p><b>"+esc(pl.plain)+"</b>"+(pl.isThan?" (nơi bạn gửi gắm nhiều nhất)":"")+": "+
    (pl.stars.length?pl.stars.map(function(st){return esc(st.name)+(st.plain?" — "+esc(st.plain):"")+(st.hoa?" ("+esc(st.hoa)+")":"")}).join("; ")
     :"trống chính tinh, mình mượn nhịp lĩnh vực đối diện để gợi ý")+"</p>"}).join("")+
   (ds.fullChart.daiVans.length?"<p><b>Nhịp từng mười năm:</b> "+ds.fullChart.daiVans.map(function(dv){
     return dv.fromAge+"–"+dv.toAge+" tuổi gắn với "+esc(dv.palace)}).join("; ")+".</p>":"")+
   "<p><b>Năm nay</b> nhịp năm chạm lĩnh vực "+esc(ds.fullChart.luuNien.palace)+".</p></details>":"")+
  "<div class=\"elRow\" style=\"max-width:none\"><button class=\"ghost\" type=\"button\" style=\"width:auto\" onclick=\"editBaseProfile()\">Sửa nền tảng</button>"+
  "<button class=\"ghost\" type=\"button\" style=\"width:auto\" onclick=\"deleteBaseProfile()\">Xoá nền tảng trên máy này</button></div>"+
  "<p><a href=\"#hoi\">Hỏi một việc cụ thể</a> · <a href=\"#cach-xem\">Chọn cách xem bạn thích</a></p>";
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
 if(!parseDob(p.dob)){alert("Bạn ghi giúp mình ngày sinh dạng ngày/tháng/năm nhé, ví dụ 01/01/1990.");return}
 var ds=compute(p);if(!ds){alert("Mình chưa dựng được nền tảng từ ngày sinh này, bạn kiểm tra lại giúp mình nhé.");return}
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
 try{localStorage.removeItem("dhtl_base_profile");
  localStorage.removeItem("dhtl_base_dataset")}catch(e){}
 var form=document.getElementById("baseForm");if(form)form.hidden=false;
 render()};
window.DHTL_BASE={compute:compute,loadDataset:loadDataset,loadProfile:loadProfile,
 contextText:contextText,scopeOf:scopeOf,buildTree:buildTree,routeLevels:routeLevels,buildChart:buildChart,ziweiChi:ziweiChi,render:render,parseDob:parseDob,
 _test:{napAmEl:napAmEl,relation:relation}};
if(document.readyState==="loading")
 document.addEventListener("DOMContentLoaded",function(){render();
  var ds=loadDataset();if(ds)syncForms(ds.profile)});
else{render();var ds0=loadDataset();if(ds0)syncForms(ds0.profile)}
})();
