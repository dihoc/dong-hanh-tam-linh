/*kiemKhach0101c*/
/* Trang lá số: bố cục học cấu trúc từ tuvi.cohoc.net (thầy lệnh 18/12/2026),
   lời luận tự viết lời thường, không chép văn của họ. */
(function(){
"use strict";
var B=window.DHTL_BASE,out=document.getElementById("laSoOut"),q=new URLSearchParams(location.search);
var CHI=B.CHI,CAN=B.CAN;
var HOUR_RANGES=["23:00–00:59","01:00–02:59","03:00–04:59","05:00–06:59","07:00–08:59","09:00–10:59","11:00–12:59","13:00–14:59","15:00–16:59","17:00–18:59","19:00–20:59","21:00–22:59"];
var BRIGHT_WORD={M:"rất sáng",V:"sáng",Đ:"khá sáng",B:"bình hoà",H:"mờ"};
var EL_COLOR={"Kim":"#8a6d1f","Mộc":"#2e7d32","Thuỷ":"#1565c0","Hoả":"#c62828","Thổ":"#6d4c41"};
/* Con giáp theo địa chi Tý..Hợi (thầy lệnh 19/12/2026) */
var CON_GIAP=["🐀","🐃","🐅","🐈","🐉","🐍","🐎","🐐","🐒","🐓","🐕","🐖"];
var GOOD_STARS=["Lộc Tồn","Tả Phù","Hữu Bật","Thiên Khôi","Thiên Việt","Thiên Mã","Văn Xương","Văn Khúc","Long Trì","Phượng Các","Đào Hoa","Hồng Loan","Thiên Hỷ","Thiên Đức","Nguyệt Đức","Thiên Phúc","Thiên Quan","Ân Quang","Thiên Quý","Tam Thai","Bát Toạ","Thai Phụ","Phong Cáo","Thiên Tài","Thiên Thọ","Giải Thần","Thiên Giải","Địa Giải"];
var STAR_EL={"Tử Vi":"Thổ","Thiên Cơ":"Mộc","Thái Dương":"Hoả","Vũ Khúc":"Kim","Thiên Đồng":"Thuỷ","Liêm Trinh":"Hoả","Thiên Phủ":"Thổ","Thái Âm":"Thuỷ","Tham Lang":"Thuỷ","Cự Môn":"Thuỷ","Thiên Tướng":"Thuỷ","Thiên Lương":"Mộc","Thất Sát":"Kim","Phá Quân":"Thuỷ"};
var ORDER=["Mệnh","Thân","Quan Lộc","Tài Bạch","Thiên Di","Phúc Đức","Phu Thê","Tử Tức","Điền Trạch","Tật Ách","Phụ Mẫu","Huynh Đệ","Nô Bộc"];
var ADVICE={
"Mệnh":"Con giữ một việc chính làm cho chắc, đừng đổi hướng vì lời người khác.",
"Thân":"Phần đời sau này con tự tay gây dựng nhiều hơn, cứ đi từng bước vững.",
"Quan Lộc":"Công việc hợp khi con rõ vai trò, giấy tờ minh bạch, không ôm hết một mình.",
"Tài Bạch":"Tiền đến từ việc đều đặn hơn là may rủi. Giữ một quỹ dự phòng riêng sẽ giúp lòng yên hơn khi việc bất ngờ tới.",
"Thiên Di":"Ra ngoài con gặp người và cơ hội mới, nhưng chọn lọc người đi cùng.",
"Phúc Đức":"Lòng yên thì việc sáng; con dành thời gian nghỉ và gần người thân.",
"Phu Thê":"Hôn nhân bền khi hai người nói rõ nhu cầu, nhường nhau lúc nóng.",
"Tử Tức":"Con cái và sáng tạo cần kiên nhẫn; đừng ép kết quả sớm.",
"Điền Trạch":"Nhà cửa hợp gây dựng dần, kiểm giấy tờ kỹ trước khi quyết.",
"Tật Ách":"Con chăm giấc ngủ và sức khoẻ đều đặn, mệt kéo dài thì gặp bác sĩ.",
"Phụ Mẫu":"Cha mẹ và người nâng đỡ là chỗ dựa; con hỏi han đều, đừng để xa cách.",
"Huynh Đệ":"Anh chị em và bạn ngang hàng giúp nhau bền hơn khi tiền bạc rõ ràng ngay từ đầu.",
"Nô Bộc":"Bạn bè, đồng nghiệp đông nhưng con chọn người đáng tin để gửi việc lớn."};
var CHILD_ADVICE={
"Mệnh":"Bé cần một nề nếp đều đặn mỗi ngày: giờ ngủ, giờ ăn và giờ chơi rõ ràng.",
"Thân":"Bé lớn lên bằng thói quen nhỏ lặp lại đều, người lớn làm mẫu trước rồi bé theo sau.",
"Quan Lộc":"Với bé, việc chính lúc này là học và chơi. Cho bé thử nhiều trò, xem bé thích trò nào nhất.",
"Tài Bạch":"Bé chưa cần lo chuyện tiền. Dạy bé giữ đồ của mình và biết chờ tới lượt là đủ.",
"Thiên Di":"Bé ra ngoài chơi, gặp bạn mới sẽ dạn dĩ hơn. Người lớn đi cùng và để ý chỗ đông người.",
"Phúc Đức":"Bé yên lòng khi nhà êm ấm, người lớn nói nhỏ nhẹ và giữ lời hứa với bé.",
"Phu Thê":"Bé còn nhỏ, phần này thầy chưa luận. Điều bé cần lúc này là được yêu thương và an toàn trong nhà.",
"Tử Tức":"Bé thích vẽ, hát, xếp hình hay kể chuyện đều là dấu hiệu tốt. Cho bé chơi tự do mỗi ngày.",
"Điền Trạch":"Chỗ ngủ và góc học gọn gàng, yên tĩnh giúp bé ngủ sâu và tập trung hơn.",
"Tật Ách":"Giữ giấc ngủ đủ, ăn đúng bữa và vận động ngoài trời mỗi ngày cho bé.",
"Phụ Mẫu":"Bé dựa nhiều vào cha mẹ và người chăm sóc. Hỏi han, ôm bé và nghe bé nói mỗi ngày.",
"Huynh Đệ":"Chơi cùng anh chị em và bạn ngang tuổi giúp bé học chia sẻ và chờ lượt.",
"Nô Bộc":"Bạn chơi cùng lứa quan trọng với bé. Chọn bạn hiền, chơi an toàn và có người lớn trông chừng."};
var HIDDEN_FOR_CHILD=["Phu Thê","Tài Bạch","Quan Lộc"];
function anDiem1528(ctx,name){return !!(ctx&&ctx.young&&HIDDEN_FOR_CHILD.indexOf(name)>=0)} /*tuViDuoi181528: mot quy tac an diem moi noi hien thi*/
function whoOf(ctx){return ctx&&ctx.subject!=="self"?ctx.label:"con"}
function adviceFor(name,ctx){
 if(ctx&&ctx.young)return CHILD_ADVICE[name]||"";
 var t=ADVICE[name]||"";
 if(ctx&&ctx.subject!=="self"){
  var lab=ctx.label,cap=lab.charAt(0).toUpperCase()+lab.slice(1);
  t=t.replace(/^Con /,cap+" ").replace(/ của con/g," của "+lab).replace(/ con /g," "+lab+" ").replace(/, con /g,", "+lab+" ");
 }
 return t;}
function esc(x){return String(x==null?"":x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function slug(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/\s+/g,"-")}
function score(pl,fc,menhChi){
 var mains=pl.mainStars,base;
 if(mains.length){var w={M:9,V:8,"Đ":6.5,B:5.5,H:3.5};
  base=mains.reduce(function(a,s){return a+(w[s.bright]||5.5)},0)/mains.length;}
 else{var opp=fc.palaces.find(function(p){return p.name===pl.oppositePalace});
  base=(opp&&opp.mainStars.length)?score(opp,fc,menhChi)-1.2:5;}
 pl.stars.forEach(function(s){
  if(s.hoa==="Hoá Lộc"||s.hoa==="Hoá Quyền"||s.hoa==="Hoá Khoa")base+=0.7;
  if(s.hoa==="Hoá Kỵ")base-=1.2;
  if(s.kind==="hung")base-=0.25;
  if(s.name==="Lộc Tồn"||s.name==="Tả Phù"||s.name==="Hữu Bật"||s.name==="Thiên Khôi"||s.name==="Thiên Việt")base+=0.4;
  if(s.name==="Tuần Không"||s.name==="Triệt Không")base-=0.5;});
 return Math.max(3,Math.min(10,Math.round(base)));}
function label(sc){return sc>=8?"Thuận":sc>=6?"Khá thuận":sc>=5?"Bình hoà, cần chăm":"Cần lưu ý nhiều"}
function starLine(s){return esc(s.name)+(s.bright?" ("+s.bright+")":"")+(s.hoa?" · "+esc(s.hoa):"")}
function palaceText(pl,fc,ds,ctx){ var who=whoOf(ctx);
 var parts=[];
 if(pl.mainStars.length)parts.push("Phần "+pl.plain+" của "+who+" có "+pl.mainStars.map(function(s){
  return s.name+" ("+(BRIGHT_WORD[s.bright]||"bình hoà")+(s.plain?", "+s.plain:"")+(s.hoa?", "+s.hoa:"")+")"}).join(" và ")+".");
 else parts.push("Phần "+pl.plain+" của "+who+" không có sao chính đứng riêng, nên thầy xem thêm phía đối diện là "+pl.oppositePalace.toLowerCase()+
  (pl.oppositeMain.length?" có "+pl.oppositeMain.join(", "):"")+". Điều này thường nghĩa là phần này chịu ảnh hưởng nhiều từ bên ngoài, chủ động tạo nề nếp riêng thì tốt hơn.");
 var good=pl.stars.filter(function(s){return["Lộc Tồn","Tả Phù","Hữu Bật","Thiên Khôi","Thiên Việt","Thiên Mã","Văn Xương","Văn Khúc","Long Trì","Phượng Các"].indexOf(s.name)>=0});
 var hard=pl.stars.filter(function(s){return s.kind==="hung"||s.kind==="khong"});
 if(good.length)parts.push("Điểm đỡ: "+good.map(function(s){return s.name+(s.plain?" ("+s.plain+")":"")}).join(", ")+".");
 if(hard.length)parts.push("Điểm cần chăm: "+hard.map(function(s){return s.name+(s.plain?" ("+s.plain+")":"")}).join(", ")+". Ở phần "+pl.plain+" này, "+who+" chậm lại trước khi chốt, ghi rõ điều đã hứa và tránh quyết lúc đang nóng hay đang mệt.");
 if(good.length&&hard.length)parts.push("Thuận và vướng cùng nằm ở một phần, nên đây không phải chỗ tốt hẳn hay xấu hẳn: có người đỡ thì "+who+" đi được, nhưng chính chỗ vướng ấy là nơi phải rõ ràng nhất, rõ rồi thì phần này lại thành chỗ dựa.");
 var tamHop=fc.palaces.filter(function(p){return p.chi%4===pl.chi%4&&p.name!==pl.name});
 parts.push("Phần này gắn chặt với "+tamHop.map(function(p){return p.name.toLowerCase()}).join(" và ")+
  ", đối diện là "+pl.oppositePalace.toLowerCase()+". Ba phần cùng nhóm thuận thì phần này được nâng theo, và ngược lại.");
 parts.push(adviceFor(pl.name,ctx));
 return parts.join(" ");}
function tieuHanAges(chi,gender,yearChi){
 if(!gender||yearChi==null)return "";
 /* Tiểu hạn khởi theo tam hợp chi năm sinh: Dần/Ngọ/Tuất khởi Dần,
    Thân/Tý/Thìn khởi Thân, Tỵ/Dậu/Sửu khởi Tỵ, Hợi/Mão/Mùi khởi Hợi.
    Tuổi 1 ở cung khởi, nam thuận nữ nghịch. */
 var start=[8,5,2,11,8,5,2,11,8,5,2,11][((yearChi%12)+12)%12];
 var ages=[];for(var age=1;age<=99;age++){
  var c=gender==="nam"?((start+age-1)%12):(((start-(age-1))%12)+12)%12;
  if(c===chi)ages.push(age);}
 return ages.slice(0,4).join(", ");}
function toneClass(sc){return sc>=8?"lsGood":sc>=6?"lsFair":sc>=5?"lsMid":"lsBad"}
function gridHTML(ds,ctx){ /*tuViDuoi181528*/
 var fc=ds.fullChart,byChi={};fc.palaces.forEach(function(p){byChi[p.chi]=p});
 var dvAge={};fc.daiVans.forEach(function(d){dvAge[d.chi]=d.fromAge});
 var thanPl=fc.palaces.find(function(p){return p.isThan});
 var yy=(ds.pillars.raw.year.can%2===0?"Dương":"Âm")+(ds.profile.gender==="nam"?" Nam":ds.profile.gender==="nu"?" Nữ":"");
 var center="<div class=\"lsCenter\"><span class=\"lsZodiacBig\" aria-hidden=\"true\">"+CON_GIAP[ds.pillars.raw.year.chi]+"</span><b>LÁ SỐ ĐÃ LẬP</b>"+
  "<div>Ngày sinh dương lịch "+esc(ds.profile.dob)/*kiemKhach0211: ngay sinh khong phai ngay lap la so*/+" · âm lịch "+pad2(ds.lunarBirth.day)+"/"+pad2(ds.lunarBirth.month)+"/"+ds.lunarBirth.year+/*kiemKhach0620*/(ds.lunarBirth.leap?" nhuận":"")+"</div>"+
  "<div>Giờ "+CHI[ds.profile.hourChi-1]+" · "+yy+" · năm "+esc(ds.pillars.year)+"</div>"+
  "<div>Bản mệnh: <b>"+esc(B.napAmName(ds.pillars.raw.year))+"</b></div>"+
  "<div>Cục: <b>"+esc(B.CUC_NAME[ds.chart.cucEl])+"</b> · Thân cư "+esc(thanPl?thanPl.name:"")+"</div>"+
  "<div>Chủ Mệnh "+esc(B.CHU_MENH[ds.chart.menhChi])+" · Chủ Thân "+esc(B.CHU_THAN[ds.pillars.raw.year.chi])+"</div>"+
  "<div>Năm xem "+fc.luuNien.lunarYear+" · tuổi âm "+ds.chart.lunarAge+"</div></div>";
 function cell(chi){
  var pl=byChi[chi];if(!pl)return "<div class=\"lsCell\"></div>";
  var sc=score(pl,fc,ds.chart.menhChi),an1528=anDiem1528(ctx,pl.name),tone=an1528?"lsMid":toneClass(sc); /*tuViDuoi181528*/
  var aux=pl.stars.filter(function(s){return s.kind!=="main"});
  var thuan=aux.filter(function(s){return s.kind!=="hung"&&s.kind!=="khong"});
  var nghich=aux.filter(function(s){return s.kind==="hung"||s.kind==="khong"});
  var ts=aux.find(function(s){return s.kind==="vong"&&["Trường Sinh","Mộc Dục","Quan Đới","Lâm Quan","Đế Vượng","Suy","Bệnh","Tử","Mộ","Tuyệt","Thai","Dưỡng"].indexOf(s.name)>=0});
  function auxLine(s){
   var cls="lsAux";
   if(GOOD_STARS.indexOf(s.name)>=0)cls+=" lsGoodStar";
   if(s.hoa==="Hoá Kỵ")cls+=" lsHung";
   else if(s.hoa)cls+=" lsGoodStar";
   return "<span class=\""+cls+"\">"+esc(s.name)+(s.hoa?" ("+esc(s.hoa)+")":"")+"</span>";}
  return "<button type=\"button\" class=\"lsCell "+tone+(pl.name==="Mệnh"?" lsMenh":"")+(pl.isThan?" lsThan":"")+"\" style=\"--el:"+(EL_COLOR[B.CHI_EL[chi]]||"#8a6d1f")+"\" data-palace=\""+esc(pl.name)+"\" aria-label=\"Xem cung "+esc(pl.name)+(an1528?", thầy chưa xếp hạng khi bé còn nhỏ, chạm để đọc":", "+label(sc)+", chạm để đọc luận chi tiết")+"\">"+
   "<span class=\"lsHead\"><span class=\"lsZodiac\" aria-hidden=\"true\">"+CON_GIAP[chi]+"</span><span class=\"lsCanChi\">"+CAN[pl.can]+" "+pl.chiName+"</span>"+
   (dvAge[chi]!=null?"<span class=\"lsDv\" title=\"Tuổi bắt đầu giai đoạn mười năm\">"+dvAge[chi]+"</span>":"")+"</span>"+
   "<span class=\"lsPalace\">"+esc(pl.name.toUpperCase())+(pl.isThan?" <i>THÂN</i>":"")+
   "<span class=\"lsTone\">"+(an1528?"Để sau":sc>=8?"Thuận":sc>=6?"Khá thuận":sc>=5?"Bình hoà":"Lưu ý") /*tuViDuoi181528*//*kiemKhach2200: nhan hien khop nhan doc*/+"</span></span>"+
   (pl.mainStars.length?pl.mainStars.map(function(s){
     var cls="lsMain "+(s.bright==="H"?"lsMainDim":(s.bright==="M"||s.bright==="V")?"lsMainBright":"lsMainMid");
     return "<span class=\""+cls+"\">"+starLine(s)+"</span>"}).join("")
    :"<span class=\"lsMain lsNone\">Vô chính diệu</span>")+
   "<span class=\"lsAuxCols\"><span>"+thuan.map(auxLine).join("")+"</span>"+
   "<span>"+nghich.map(function(s){return "<span class=\"lsAux lsHung\">"+esc(s.name)+"</span>"}).join("")+"</span></span>"+
   "<span class=\"lsFoot\">"+(tieuHanAges(chi,ds.profile.gender,ds.pillars.raw.year.chi)?"Tiểu hạn "+tieuHanAges(chi,ds.profile.gender,ds.pillars.raw.year.chi)+" · ":"")+(ts?esc(ts.name)+" · ":"")+esc(B.CHI_EL[chi])+"</span></button>";}
 var order=[5,6,7,8,4,-1,-2,9,3,-3,-4,10,2,1,0,11],html="<div class=\"lsGrid\">",done=false;
 order.forEach(function(chi){if(chi<0){if(!done){html+=center;done=true}return}html+=cell(chi)});
 html+="</div><p class=\"lsLegend\"><span class=\"lsKey lsKeyGood\"></span> <b class=\"lsGoodStar\">Xanh là chỗ thuận, sao đỡ</b> · "+
  "<span class=\"lsKey lsKeyBad\"></span> <b class=\"lsHung\">Đỏ là chỗ cần lưu ý, sao xấu</b>. "+
  "Hình con vật là con giáp của cung. Độ sáng sao: M rất sáng · V sáng · Đ khá sáng · B bình hoà · H mờ. "+
  "Số nhỏ góc phải là tuổi bắt đầu giai đoạn mười năm ở cung đó. <b>Chạm một cung để đọc luận chi tiết.</b></p>"+
  "<div id=\"lsZoom\" class=\"card\" hidden></div>";
 return html;}

/* tuViSau0057: cach cuc + phoi hop sao tinh may tu tam phuong tu chinh
   cua Menh (Menh, Tai Bach, Quan Loc, Thien Di). Mat khach loi thuong,
   khong ten cach cuc, khong phan chac. Nguon doi chieu dieu kien:
   etuvi.vn/kien-thuc/cach-cuc, soimenh.vn/cach-cuc-tu-vi (tu viet loi). */
function cachCucText(fc,ds,ctx,scored){
 if(ctx&&ctx.young)return "";
 var menh=fc.palaces.find(function(p){return p.name==="Mệnh"});
 if(!menh)return "";
 var frame=fc.palaces.filter(function(p){return p.chi%4===menh.chi%4||p.chi===(menh.chi+6)%12});
 var inFrame={},atMenh={};
 frame.forEach(function(p){p.mainStars.forEach(function(s){inFrame[s.name]=s})});
 menh.mainStars.forEach(function(s){atMenh[s.name]=s});
 function has(names,map){return names.every(function(n){return !!map[n]})}
 function anyAt(names){return names.some(function(n){return !!atMenh[n]})}
 function bright(names){var b=names.map(function(n){return inFrame[n]&&inFrame[n].bright});
  return b.some(function(x){return x==="M"||x==="V"})&&!b.some(function(x){return x==="H"})}
 var parts=[];
 if(has(["Tử Vi","Thiên Phủ"],atMenh))
  parts.push("Nền của con thuộc dạng vững và có chỗ dựa: hai sao chủ về tổ chức và giữ của cùng đứng ở phần bản thân, con hợp việc cần uy tín, giấy tờ và tích luỹ dần, không hợp đánh cược một lần.");
 else if(anyAt(["Tử Vi","Thiên Phủ","Vũ Khúc","Thiên Tướng"])&&
   ["Tử Vi","Thiên Phủ","Vũ Khúc","Thiên Tướng"].filter(function(n){return inFrame[n]}).length>=3)
  parts.push("Nền của con thiên về ổn định và tổ chức: quanh phần bản thân, tiền bạc, công việc và môi trường bên ngoài đều có sao chủ về quản lý, giữ của và nâng đỡ. Con đi đường dài, xây hệ thống và giữ chữ tín thì bền hơn chạy theo cơ hội ngắn.");
 if(has(["Thiên Phủ","Thiên Tướng"],inFrame)&&!atMenh["Thiên Phủ"]&&!atMenh["Thiên Tướng"])
  parts.push("Hai sao giữ của và nâng đỡ cùng chiếu về phần bản thân từ phía tiền bạc, công việc: con thường được người có vị trí đỡ lời, cơm áo không đến nỗi chật vật nếu con giữ nhịp chi tiêu đều.");
 if(anyAt(["Thất Sát","Phá Quân","Tham Lang"])&&has(["Thất Sát","Phá Quân","Tham Lang"],inFrame))
  parts.push("Nền của con thuộc dạng dám đổi và khai phá: phần bản thân, tiền bạc, công việc gắn với bộ sao thích thay đổi"+(bright(["Thất Sát","Phá Quân","Tham Lang"])?", các sao này đang sáng nên sức bật rõ":"")+". Con hợp môi trường cạnh tranh, việc mới, khởi nghiệp; điểm cần rèn là kiên nhẫn và quản trị cảm xúc, vì đời dễ nhiều chặng rẽ, càng về sau càng giữ được thành quả.");
 if(anyAt(["Thiên Cơ","Thái Âm","Thiên Đồng","Thiên Lương"])&&
   ["Thiên Cơ","Thái Âm","Thiên Đồng","Thiên Lương"].filter(function(n){return inFrame[n]}).length>=3)
  parts.push("Nền của con thiên về trí tuệ, kế hoạch và chuyên môn: bộ sao học hỏi, chăm sóc và mưu tính cùng hội quanh phần bản thân. Con hợp nghiên cứu, giảng dạy, tham mưu, y tế, dịch vụ dựa vào tích luỹ; điểm cần chăm là dễ lo nghĩ và chần chừ khi phải đối đầu trực diện.");
 if(has(["Cự Môn","Thái Dương"],inFrame)&&(atMenh["Cự Môn"]||atMenh["Thái Dương"]))
  parts.push("Lời nói là công cụ chính của con: sao tranh biện đi cùng sao sáng rõ quanh phần bản thân, con hợp nghề dùng miệng và chữ, nhưng càng cần nói có chứng cứ, tránh thắng lời mà mất lòng người.");
 if(has(["Thái Dương","Thái Âm"],inFrame)&&(atMenh["Thái Dương"]||atMenh["Thái Âm"]))
  parts.push("Trong con có cả mặt hướng ra ngoài và mặt lặng bên trong cùng mạnh: ban ngày quyết đoán, lúc riêng lại cần yên tĩnh để hồi sức. Cân bằng hai nhịp này thì con bền.");
 if(!menh.mainStars.length)
  parts.push("Phần bản thân của con không có sao chính đứng riêng, thầy mượn sao phía đối diện để đọc: con dễ thích nghi theo môi trường, đi xa hoặc đổi môi trường thường mở đường hơn ở yên một chỗ, nhưng cần tự tạo nề nếp riêng để không bị cuốn theo người khác.");
 /* Phoi hop sao: tu hoa nam sinh o cung nao, cat/sat hoi Menh,
    Tuan/Triet tai Menh/Than, menh-cuc sinh khac, han chong han. */
 var HOA_PLAIN={"Hoá Lộc":"đường tiền và duyên thuận","Hoá Quyền":"thế quyết định và trách nhiệm",
  "Hoá Khoa":"danh tiếng và học hành","Hoá Kỵ":"chỗ hay vướng, cần gỡ chậm"};
 var hoaAt={};
 fc.palaces.forEach(function(p){p.stars.forEach(function(s){
  if(s.hoa&&!hoaAt[s.hoa])hoaAt[s.hoa]={palace:p.name,plain:p.plain,star:s.name}})});
 var hoaLines=Object.keys(HOA_PLAIN).filter(function(h){return hoaAt[h]}).map(function(h){
  return HOA_PLAIN[h]+" nằm ở phần "+hoaAt[h].plain});
 if(hoaLines.length)parts.push("Bốn dấu ấn của năm sinh của con: "+hoaLines.join("; ")+
  ". Chỗ vướng không phải án xấu, nó chỉ là nơi con cần đi chậm và rõ ràng hơn.");
 var CAT=["Lộc Tồn","Tả Phù","Hữu Bật","Thiên Khôi","Thiên Việt","Văn Xương","Văn Khúc"];
 var SAT=["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp"];
 var catN=0,satN=0;
 frame.forEach(function(p){p.stars.forEach(function(s){
  if(CAT.indexOf(s.name)>=0)catN++;if(SAT.indexOf(s.name)>=0)satN++})});
 if(catN>=4)parts.push("Quanh phần bản thân của con có nhiều sao nâng đỡ ("+catN+" sao đỡ cùng hội): con dễ gặp người giúp đúng lúc, nhất là khi con chủ động nhờ và giữ chữ tín.");
 if(satN>=3)parts.push("Quanh phần bản thân cũng có "+satN+" sao gây va chạm cùng hội: con cần tránh quyết lúc nóng, giấy tờ và lời hứa nên ghi rõ, đi chậm ở chặng đầu thì chặng sau nhẹ.");
 var than=fc.palaces.find(function(p){return p.isThan});
 function hasKhong(pl){return pl&&pl.stars.some(function(s){return s.name==="Tuần Không"||s.name==="Triệt Không"})}
 function khongNames(pl){return pl?pl.stars.filter(function(s){return s.name==="Tuần Không"||s.name==="Triệt Không"}).map(function(s){return s.name}):[]} /*luanDemBan2*/
 function khongText(pl,who,age){var ns=khongNames(pl);if(!ns.length)return "";
  var out=[];
  if(ns.indexOf("Triệt Không")>=0)out.push(age!=null&&age>=30
   ?"Dấu Triệt ở đây thường làm chặng đầu của "+who+" chậm và hay đứt quãng, qua khoảng ba mươi tuổi thì nhẹ dần; "+who+" đừng lấy chặng đầu làm thước đo cả đời."
   :"Dấu Triệt ở đây thường làm chặng đầu của "+who+" chậm, dễ đổi hướng một lần rồi mới thông; đây là nhịp đi, không phải án xấu.");
  if(ns.indexOf("Tuần Không")>=0)out.push(age!=null&&age>=30
   ?"Dấu Tuần ở đây thường nhẹ lúc trẻ, rõ hơn về sau: càng về sau "+who+" càng cần giữ nề nếp riêng, không để việc trôi theo người khác."
   :"Dấu Tuần ở đây lúc trẻ thường chưa rõ, về sau mới thành nếp: "+who+" cứ tích luỹ đều, đừng vội kết luận sớm.");
  return out.join(" ")} /*luanDemBan2*/
 if(hasKhong(menh))parts.push(khongText(menh,"con",ctx&&ctx.age)+(!menh.mainStars.length?" Phần bản thân không có sao chính mà gặp dấu này thì phía đối diện chiếu rõ hơn, con đi xa hoặc đổi môi trường thường mở đường hơn ở yên một chỗ.":"")+" Con đừng tự so mình với người đi thẳng một đường.");
 if(than&&than.name!=="Mệnh"&&hasKhong(than))parts.push("Phần gây dựng về sau của con ở "+than.plain+": "+khongText(than,"con",ctx&&ctx.age)+"");
 var GEN={"Kim":"Thuỷ","Thuỷ":"Mộc","Mộc":"Hoả","Hoả":"Thổ","Thổ":"Kim"};
 var CTL={"Kim":"Mộc","Mộc":"Thổ","Thổ":"Thuỷ","Thuỷ":"Hoả","Hoả":"Kim"};
 var me=ds.yearNapAmEl,ce=ds.chart.cucEl;
 if(me&&ce){
  if(GEN[ce]===me)parts.push("Nhịp đời nâng bản mệnh của con: hoàn cảnh thường nuôi con lớn dần, con càng đi càng có nền.");
  else if(GEN[me]===ce)parts.push("Bản mệnh của con nuôi nhịp đời: con hay phải bỏ công trước, thành quả đến sau, nên giữ sức và đừng ôm hết một mình.");
  else if(CTL[ce]===me)parts.push("Nhịp đời có phần ép bản mệnh của con: con trưởng thành qua thử thách, chọn việc vừa sức và có người đỡ thì đi xa hơn.");
  else if(CTL[me]===ce)parts.push("Bản mệnh của con thắng nhịp đời: con tự tạo được đường đi, nhưng cần tránh cứng quá mà mất người đồng hành.");
  else parts.push("Bản mệnh và nhịp đời của con cùng một tính chất: con đi đều, hợp việc bền bỉ một hướng.");}
 if(ds.chart.daiVan&&fc.daiVans[ds.chart.daiVan.index]&&scored){
  var dv=fc.daiVans[ds.chart.daiVan.index];
  var dvPl=fc.palaces.find(function(p){return p.name===dv.palace});
  var lnPl=fc.palaces.find(function(p){return p.plain===fc.luuNien.plain});
  if(dvPl&&lnPl){
   var a=scored[dvPl.name],b=scored[lnPl.name];
   if(a>=6&&b<=5)parts.push("Chặng mười năm hiện tại của con là nền tốt, riêng năm nay có chỗ chậm lại: con giữ nhịp, đừng vì một năm chậm mà đổi cả hướng dài.");
   else if(a<=5&&b>=6)parts.push("Chặng mười năm hiện tại của con hơi nặng nền, nhưng năm nay mở một cửa sổ thuận: việc cần quyết thì tranh thủ trong năm này, vẫn giữ đường lui.");
   else if(a>=6&&b>=6)parts.push("Chặng mười năm và năm nay của con cùng thuận: đây là khoảng con nên dấn thêm một bước đã chuẩn bị kỹ.");
   else if(a<=5&&b<=5)parts.push("Chặng mười năm và năm nay của con cùng cần chăm: con ưu tiên giữ sức, giữ tiền dự phòng và giấy tờ rõ ràng, hoãn việc mạo hiểm lớn.");}}
 return parts.join(" ");
}

function dhCrisis1841(t){ /* khachThuLuan1841: chuan isCrisis kiemKhach0756 */ var raw=String(t||"").toLowerCase();if(["kill myself"/*kiemKhach1222-1038*/,"end my life","want to die","do not want to live","don't want to live","hurt myself","harm myself","suicide","hang myself","jump off","slit my wrist","cut my wrist","take poison","end it all","自杀","不想活","伤害自己","自残","轻生","想死","tự tử","tự sát","tự vẫn","làm hại mình","tự hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").replace(/từ hai/g,"tu2").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;if(/(^|\s)(muon|dinh|sap|con|toi|minh)\s+tu hai(\s|$|[.,!?])/.test(s)||s.trim()==="tu hai")return true;return ["tu sat","lam hai minh","muon chet","khong muon song","khong thiet song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","muon bien mat","ket thuc cuoc doi","chan song","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
function viecSection1841(ctx,scored){ /* khachThuLuan1841 */
 var viec=String(ctx.viec||"").trim();
 if(ctx.young||ctx.subject!=="self"||viec.length<10)return "";
 var low=viec.toLowerCase();
 function tien(re){var m=low.match(re);if(!m)return null;var v=parseFloat(m[1].replace(",","."));return /tỷ|ty/.test(m[2]||"")?v*1000:v;}
 var gop=tien(/(?:góp|đầu tư|bỏ|vay|cho vay)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/);
 var co=tien(/(?:có|tiết kiệm|dành|đang giữ)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/);
 var chi=tien(/chi cố định[^0-9]{0,16}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/); var chiTen="chi cố định"; /*khachThuLuan0918*/
 if(chi==null){chi=tien(/(?:nhà con thuê|thuê nhà|tiền thuê nhà|nhà thuê|thuê)[^0-9]{0,16}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/); if(chi!=null)chiTen="tiền thuê nhà";}
 var luong=tien(/lương[^0-9]{0,16}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/); /*khachThuLuan0158*/
 var chia=tien(/(?:hứa chia|chia|nhận)[^0-9]{0,16}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)\s*(?:\/\s*tháng|một tháng|mỗi tháng)/); /*khachThuLuan0918*/
 var chiaTu=(viec.match(/từ\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/)||[])[1]; /*khachThuLuan0918*/
 var benKia=(viec.match(/(anh họ|chị họ|em họ|anh rể|chị dâu|em chồng|anh trai|chị gái|em trai|em gái|bạn thân|bạn|đối tác)/i)||[])[1]; if(benKia)benKia=benKia.charAt(0).toLowerCase()+benKia.slice(1); /*khachThuLuan0918*/
 var dates=viec.match(/\d{1,2}\/\d{1,2}\/\d{4}/g),han=dates?dates[dates.length-1]:null;
 var segA=(viec.match(/đường\s*a\s*[:：]?\s*([^.;]+)/i)||[])[1];
 var segB=(viec.match(/đường\s*b\s*[:：]?\s*([^.;]+)/i)||[])[1];
 if(!segA&&!segB&&gop==null)return ""; /*khachThuLuan0918: khong viec A/B thi khong chot*/
 /*tuViGopVon1524: gop von thi la so khong quyet thay khach; bang tien doc lap diem cung*/
 if(gop!=null){
  var conLai1524=(co!=null&&co>gop)?co-gop:null;
  var duPhong1524=(conLai1524!=null&&chi)?conLai1524/chi:null;
  var tien1524="Thầy không chốt góp hay giữ tiền thay con, và lá số không quyết việc này. Con nhìn đúng số tiền trước: ";
  tien1524+=co!=null?("con có "+co+" triệu, khoản định góp "+gop+" triệu ("+Math.round(gop/co*100)+"% khoản dành được)"+(conLai1524!=null?", góp xong còn lại "+conLai1524+" triệu":"")+(duPhong1524!=null?", đủ khoảng "+duPhong1524.toFixed(1).replace(".",",")+" tháng "+chiTen+" "+String(chi).replace(".",",")+" triệu mỗi tháng":"")+". "):("khoản định góp "+gop+" triệu; con ghi thêm tổng số tiền dành được và chi cố định mỗi tháng để tự tính khoản còn lại và số tháng dự phòng. ");
  if(luong!=null&&chi!=null&&luong>chi)tien1524+="Lương "+luong+" triệu trừ "+chiTen+" "+String(chi).replace(".",",")+" triệu còn dư "+String(Math.round((luong-chi)*10)/10).replace(".",",")+" triệu mỗi tháng. ";
  if(chia!=null)tien1524+="Khoản hứa chia "+chia+" triệu mỗi tháng"+(chiaTu?" từ "+chiaTu:"")+" cần khoảng "+Math.ceil(gop/chia)+" tháng mới hoàn vốn "+gop+" triệu, và chỉ tính được khi tiền chia về thật đúng hẹn"+(benKia?" từ phía "+benKia:"")+". ";
  var dieu1524="Điều khoản con cần kiểm trước khi tự quyết: giấy tờ ghi rõ phần vốn của con, phần lãi và phần lỗ chia ra sao, cách rút vốn và hạn rút, bảng chi phí thật, ai giữ tiền và ai quyết chi. Thiếu một điều trên giấy thì con chưa đủ căn cứ, dù lá số thuận hay không. Việc con làm tiếp: một, xin đủ giấy tờ và bảng chi phí bằng văn bản"+(benKia?" từ phía "+benKia:"")+"; hai, đối chiếu khoản còn lại và số tháng dự phòng ở trên; ba, tự trả lời trước "+(han||"hạn con đã nêu")+" khi đã kiểm đủ, không để việc treo qua hạn.";
  var phan1524=[["Tài Bạch","tiền bạc và cách con giữ tiền"],["Quan Lộc","công việc"],["Mệnh","bản thân con"],["Huynh Đệ","anh chị em và người ngang hàng"]];
  var ngam1524="Riêng phần lá số để con suy ngẫm, không dùng để chốt góp hay giữ: "+phan1524.map(function(x){return x[1]+" "+(scored[x[0]]||"–")+"/10"}).join(", ")+". Thầy hỏi con: trước "+(han||"hạn con phải trả lời")+", điều gì phía "+(benKia||"bên kia")+" chưa đưa ra giấy cho con kiểm, mà con đang ngại hỏi thẳng?";
  return "<section id=\"ls-viec-can-nhac\"><h3>Việc con đang cân nhắc</h3><p>"+esc(tien1524)+"</p><p>"+esc(dieu1524)+"</p><p>"+esc(ngam1524)+"</p></section>";
 }
 var phan=[["Tài Bạch","tiền bạc và cách con giữ tiền"],["Quan Lộc","công việc"],["Mệnh","bản thân con"],["Huynh Đệ","anh chị em và người ngang hàng"]];
 var diemTB=phan.reduce(function(a,p){return a+(scored[p[0]]||5)},0)/phan.length;
 var conLai=(co!=null&&gop!=null&&co>gop)?co-gop:null;
 var duPhong=(conLai!=null&&chi)?conLai/chi:null;
 var quaNua=(co!=null&&gop!=null&&co>0&&gop/co>0.5); var chonB=diemTB<5||(duPhong!=null&&duPhong<6)||quaNua; /*khachThuLuan0918*/
 var duong=chonB?"B":"A",seg=chonB?segB:segA;
 var txt="Thầy chốt: con chọn đường "+duong+" trước"+(seg?" — "+seg.trim():"")+". ";
 txt+="Thầy dựa trên nền lá số của con: "+phan.map(function(p){return p[1]+" "+(scored[p[0]]||"–")+"/10"}).join(", ")+". ";
 if(conLai!=null)txt+="Tính theo số con kể: con có "+co+" triệu, đường A dùng "+gop+" triệu ("+Math.round(gop/co*100)+"% khoản dành được) thì còn lại "+conLai+" triệu"+
   (duPhong!=null?", đủ khoảng "+duPhong.toFixed(1).replace(".",",")+" tháng "+chiTen+" "+String(chi).replace(".",",")+" triệu mỗi tháng":"")+". "; /*khachThuLuan0158 khachThuLuan0918*/
 if(luong!=null&&chi!=null&&luong>chi)txt+="Lương "+luong+" triệu trừ "+chiTen+" "+String(chi).replace(".",",")+" triệu còn dư "+String(Math.round((luong-chi)*10)/10).replace(".",",")+" triệu mỗi tháng, giữ đường B con vẫn tích thêm được mà không khoá tiền. "; /*khachThuLuan0918*/
 if(chia!=null&&gop!=null)txt+="Khoản hứa chia "+chia+" triệu mỗi tháng"+(chiaTu?" từ "+chiaTu:"")+" cần khoảng "+Math.ceil(gop/chia)+" tháng mới hoàn vốn "+gop+" triệu, và chỉ tính được khi tiền chia về thật đúng hẹn"+(benKia?" từ phía "+benKia:"")+". ";
 txt+=chonB?(quaNua?"Khoản góp đã quá nửa số tiền con dành được, nên thầy chốt đường giữ tiền trước"+(benKia?", dù phía "+benKia+" có giục":"")+", con xét lại số tiền rồi mới tính đường A. ":"Nền việc và người đồng hành trong lá số đang yếu hơn nền tiền, nên con giữ tiền và giữ việc chính trước thì chắc tay hơn. ") /*khachThuLuan0918*/
:((scored["Tài Bạch"]||5)<=3?"Phần tiền của con đang yếu, nên đường A chỉ đi khi giấy tờ rõ ràng ngay từ đầu và khoản dự phòng còn lại đủ giữ; thiếu một trong hai điều ấy thì thầy đổi chốt. ":"Nền tiền, việc và người đồng hành của con đủ thuận để con đi đường A, miễn là giấy tờ rõ ràng ngay từ đầu. "); /*khachThuLuan0218*/
 txt+="Điều kiện duy nhất để thầy đổi chốt: "+(chonB?
   "trước "+(han||"hạn con phải trả lời")+" phía "+(benKia||"bên kia")+" đưa đủ giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn, kèm bảng chi phí thật để con kiểm được"
  :"trước "+(han||"hạn con phải trả lời")+" phía "+(benKia||"bên kia")+" không đưa được giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn")+". ";
 txt+=(chonB?"Dấu hiệu luận đúng: tới "+(han||"hạn con nêu")+" mà giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí vẫn chưa đủ để con kiểm, đó là dấu giữ nguyên đường B. "
   :"Dấu hiệu luận đúng: trước "+(han||"hạn con nêu")+" giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí rõ ràng, kiểm chứng được, đó là dấu đi đường A. "); /*khachThuLuan0218*/
 txt+=(chonB?"Dấu hiệu luận sai: trước "+(han||"hạn con nêu")+" mọi giấy tờ, số liệu và cam kết đều rõ ràng, kiểm chứng được, khi ấy con cứ đổi sang đường A, thầy không giữ chốt cũ. "
   :"Dấu hiệu luận sai: tới "+(han||"hạn con nêu")+" giấy tờ và số liệu vẫn chưa rõ, khi ấy con đổi sang đường B, thầy không giữ chốt cũ. ");
 txt+="Việc con làm tiếp: một, xin bản giấy tờ và bảng chi phí bằng văn bản; hai, tự tính lại khoản còn lại sau khi góp và số tháng dự phòng; ba, trả lời dứt khoát trước "+(han||"hạn con đã nêu")+", không để việc treo qua hạn. ";
 txt+="Thầy hỏi con: trước "+(han||"hạn con phải trả lời")+", điều gì phía "+(benKia||"bên kia")+" chưa đưa ra giấy cho con kiểm, mà con đang ngại hỏi thẳng?"; /*khachThuLuan0918*/
 return "<section id=\"ls-viec-can-nhac\"><h3>Việc con đang cân nhắc</h3><p>"+esc(txt)+"</p></section>";
}

function timing1900(ds,fc,scored,ctx){ /* khachThuLuan1900 */
 if(!ctx||ctx.young||!ds.chart||!fc.daiVans.length)return null;
 var age=ds.chart.lunarAge,who=whoOf(ctx);
 var cur=fc.daiVans.find(function(d){return age>=d.fromAge&&age<=d.toAge})||null;
 var nxt=cur?fc.daiVans[fc.daiVans.indexOf(cur)+1]||null:null;
 function byChi(chi){return fc.palaces.find(function(p){return p.chi===((chi%12)+12)%12})}
 function sc(pl){return pl?(scored[pl.name]||5):5}
 var luuChi=CHI.indexOf(fc.luuNien.chiName);
 var luuNow=byChi(luuChi),luuNext=byChi(luuChi+1);
 var start=[8,5,2,11,8,5,2,11,8,5,2,11][((ds.pillars.raw.year.chi%12)+12)%12];
 function tieuChi(a){return ds.profile.gender==="nu"?(((start-(a-1))%12)+12)%12:((start+a-1)%12)}
 var tieuNow=ds.profile.gender?byChi(tieuChi(age)):null;
 var tieuNext=ds.profile.gender?byChi(tieuChi(age+1)):null;
 var nowScore=sc(luuNow)+(tieuNow?sc(tieuNow):0);
 var nextScore=sc(luuNext)+(tieuNext?sc(tieuNext):0);
 var viec=String(ctx.viec||"").trim();
 var dates=viec.match(/\d{1,2}\/\d{1,2}\/\d{4}/g),han=dates?dates[dates.length-1]:null;
 var low0938=viec.toLowerCase(); function tien0938(re){var m=low0938.match(re);if(!m)return null;var v=parseFloat(m[1].replace(",","."));return /tỷ|ty/.test(m[2]||"")?v*1000:v;} /*khachThuLuan0938*/
 var gop0938=tien0938(/(?:góp|đầu tư|bỏ|vay|cho vay)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/);
 var co0938=tien0938(/(?:có|tiết kiệm|dành|đang giữ)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/);
 var chi0938=tien0938(/chi cố định[^0-9]{0,16}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/); var chiTen0938="chi cố định";
 if(chi0938==null){chi0938=tien0938(/(?:nhà con thuê|thuê nhà|tiền thuê nhà|nhà thuê|thuê)[^0-9]{0,16}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/); if(chi0938!=null)chiTen0938="tiền thuê nhà";}
 var luong0938=tien0938(/lương[^0-9]{0,16}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)/);
 var chia0938=tien0938(/(?:hứa chia|chia|nhận)[^0-9]{0,16}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|ty|triệu)\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var chiaTu0938=(viec.match(/từ\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/)||[])[1];
 var benKia0938=(viec.match(/(anh họ|chị họ|em họ|anh rể|chị dâu|em chồng|anh trai|chị gái|em trai|em gái|bạn thân|bạn|đối tác)/i)||[])[1]; if(benKia0938)benKia0938=benKia0938.charAt(0).toLowerCase()+benKia0938.slice(1);
 var quaNua0938=(co0938!=null&&gop0938!=null&&co0938>0&&gop0938/co0938>0.5);
 var nhip=nextScore-nowScore>=2?"cho":(nowScore-nextScore>=2?"lam":"giu");
 var txt="";
 if(cur)txt+="Tuổi âm "+age+", "+who+" đang ở chặng tuổi "+cur.fromAge+"–"+cur.toAge+
  ", phần "+cur.plain+" nổi bật nhất, nền chặng này "+sc(byChi(cur.chi))+"/10"+
  (nxt?"; chặng kế tiếp tuổi "+nxt.fromAge+"–"+nxt.toAge+" nổi bật là "+nxt.plain+
   ", nền "+sc(byChi(nxt.chi))+"/10":"")+". ";
 txt+="Năm "+fc.luuNien.lunarYear+" nổi bật là "+fc.luuNien.plain+" ("+sc(luuNow)+"/10)"+
  (tieuNow?", phần việc riêng của năm nay rơi vào "+tieuNow.plain+" ("+sc(tieuNow)+"/10)":"")+
  ". Năm "+(fc.luuNien.lunarYear+1)+" nổi bật là "+(luuNext?luuNext.plain:"")+" ("+sc(luuNext)+"/10)"+
  (tieuNext?", phần việc riêng của năm tới rơi vào "+tieuNext.plain+" ("+sc(tieuNext)+"/10)":"")+". ";
 var segA0218=(viec.match(/đường\s*a\s*[:：]?\s*([^.;]+)/i)||[])[1]||"",segB0218=(viec.match(/đường\s*b\s*[:：]?\s*([^.;]+)/i)||[])[1]||""; /*khachThuLuan0218*/
 var yA0218=parseInt((segA0218.match(/20\d\d/)||[])[0],10),yB0218=parseInt((segB0218.match(/20\d\d/)||[])[0],10);
 function year0218(y){var o=y-fc.luuNien.lunarYear,ln=byChi(luuChi+o),tn=ds.profile.gender?byChi(tieuChi(age+o)):null;return{y:y,ln:ln,tn:tn,score:sc(ln)+(tn?sc(tn):0)}}
 var cmp0218=(yA0218>=fc.luuNien.lunarYear&&yB0218>=fc.luuNien.lunarYear&&yA0218!==yB0218)?[year0218(yA0218),year0218(yB0218)]:null;
 if(cmp0218)txt+="So đúng hai năm con hỏi: năm "+cmp0218[0].y+" (đường A) nổi bật là "+(cmp0218[0].ln?cmp0218[0].ln.plain:"")+" ("+sc(cmp0218[0].ln)+"/10), việc riêng của năm ấy rơi vào "+(cmp0218[0].tn?cmp0218[0].tn.plain:"")+" ("+(cmp0218[0].tn?sc(cmp0218[0].tn):"–")+"/10); năm "+cmp0218[1].y+" (đường B) nổi bật là "+(cmp0218[1].ln?cmp0218[1].ln.plain:"")+" ("+sc(cmp0218[1].ln)+"/10), việc riêng của năm ấy rơi vào "+(cmp0218[1].tn?cmp0218[1].tn.plain:"")+" ("+(cmp0218[1].tn?sc(cmp0218[1].tn):"–")+"/10). ";
 if(cmp0218&&gop0938!=null){var win0218=0;txt+="Hai năm trên chỉ để con suy ngẫm nhịp đời, thầy không dùng lá số chốt năm góp vốn hay giữ tiền; việc góp chỉ xét theo khoản còn lại, số tháng dự phòng và giấy tờ phần vốn, lãi lỗ, cách rút vốn ở mục Việc con đang cân nhắc"+(han?", và con tự trả lời trước "+han:"")+". ";} /*tuViGopVon1524*/
 else if(cmp0218){var win0218=quaNua0938?1:(cmp0218[0].score>=cmp0218[1].score?0:1); /*khachThuLuan0938*/txt+="Thầy chốt nhịp thời gian theo đúng hai năm con hỏi: nghiêng đường "+(win0218?"B":"A")+" năm "+cmp0218[win0218].y+" trước, vì "+(quaNua0938?"khoản góp "+gop0938+" triệu đã quá nửa số tiền con dành được "+co0938+" triệu ("+Math.round(gop0938/co0938*100)+"%, còn lại "+(co0938-gop0938)+" triệu"+(chi0938?", đủ khoảng "+((co0938-gop0938)/chi0938).toFixed(1).replace(".",",")+" tháng "+chiTen0938:"")+") nên thầy chốt đường giữ tiền trước"+(benKia0938?", dù phía "+benKia0938+" có giục":"")+", con xét lại số tiền rồi mới tính đường A":(cmp0218[0].score===cmp0218[1].score?"nhịp năm ấy ngang năm kia nên thầy ưu tiên năm gần hơn khi giấy tờ đã rõ":"nhịp năm ấy thuận hơn năm "+cmp0218[1-win0218].y))+"; chặng tuổi đang ở nền "+(cur?sc(byChi(cur.chi)):"–")+"/10 nên dù đi năm nào con cũng chỉ chốt khi giấy tờ và tiền dự phòng kiểm được"+(han?", và trả lời dứt khoát trước "+han+" như hạn "+who+" đã nêu":"")+". ";} /*khachThuLuan0218*/
 if(cmp0218&&gop0938==null&&luong0938!=null&&chi0938!=null&&luong0938>chi0938)txt+="Lương "+luong0938+" triệu trừ "+chiTen0938+" "+String(chi0938).replace(".",",")+" triệu còn dư "+String(Math.round((luong0938-chi0938)*10)/10).replace(".",",")+" triệu mỗi tháng, giữ đường B con vẫn tích thêm được. "; /*khachThuLuan0938*/
 if(cmp0218&&chia0938!=null&&gop0938!=null&&false)txt+="Khoản hứa chia "+chia0938+" triệu mỗi tháng"+(chiaTu0938?" từ "+chiaTu0938:"")+" cần khoảng "+Math.ceil(gop0938/chia0938)+" tháng mới hoàn vốn "+gop0938+" triệu, và chỉ tính được khi tiền chia về thật đúng hẹn"+(benKia0938?" từ phía "+benKia0938:"")+". ";
 else if(!cmp0218&&gop0938!=null)txt+="Nhịp năm trên chỉ để con suy ngẫm, thầy không dùng lá số chốt góp vốn hay giữ tiền; việc góp chỉ xét theo khoản còn lại, số tháng dự phòng và giấy tờ ở mục Việc con đang cân nhắc. "; /*tuViGopVon1524*/
 else if(!cmp0218)txt+="Thầy chốt nhịp thời gian: "+(nhip==="cho"
  ?"việc lớn chưa chuẩn bị kỹ thì để sang năm "+(fc.luuNien.lunarYear+1)+" mới chốt, năm nay "+who+" chuẩn bị giấy tờ, số liệu và tiền dự phòng cho chắc"
  :(nhip==="lam"
   ?"việc đã chuẩn bị kỹ thì làm trong năm "+fc.luuNien.lunarYear+", đừng chờ sang năm "+(fc.luuNien.lunarYear+1)+" vì nhịp năm tới chậm hơn"
   :"giữ nhịp chặng đang ở, việc đã chuẩn bị kỹ thì làm, việc còn mơ hồ thì chưa chốt vội"))+
  (han?", và trả lời dứt khoát trước "+han+" như hạn "+who+" đã nêu, không để việc treo qua hạn":"")+". ";
 txt+=(cmp0218&&gop0938!=null)?"Điều con cần kiểm không đổi theo lá số: giấy tờ phần vốn, lãi lỗ, cách rút vốn và bảng chi phí thật. ":("Điều kiện duy nhất để thầy đổi nhịp chốt này: "+(cmp0218?("trước "+(han||"hạn con phải trả lời")+" phía "+(benKia0938||"bên kia")+(win0218?" đưa đủ giấy tờ ghi rõ phần vốn, phần lãi lỗ, cách rút vốn và bảng chi phí thật để con kiểm được":" không đưa được giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn")):("giấy tờ và số liệu thật của việc đi ngược hẳn nhịp trên, rõ ràng và kiểm chứng được trước khi "+who+" quyết"))+". "); /*khachThuLuan0938 tuViGopVon1524*/
 txt+=(cmp0218&&gop0938!=null)?"Dấu hiệu để con tự xét: giấy tờ đủ và khoản dự phòng còn giữ được sau khi góp. ":(cmp0218?("Dấu hiệu luận đúng: "+(win0218?("tới "+(han||"hạn con nêu")+" mà giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí phía "+(benKia0938||"bên kia")+" vẫn chưa đủ để con kiểm, đó là dấu giữ nguyên đường B năm "+cmp0218[1].y):("trước "+(han||"hạn con nêu")+" giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí rõ ràng, kiểm chứng được, đó là dấu đi đường A năm "+cmp0218[0].y))+". ") /*khachThuLuan0938*/
  :("Dấu hiệu luận đúng: tới cuối năm "+fc.luuNien.lunarYear+", phần "+fc.luuNien.plain+" là chỗ "+who+" phải chăm nhiều nhất, còn phần "+(luuNext?luuNext.plain:"")+" bắt đầu rõ dần sang năm tới. "));
 txt+=(cmp0218&&gop0938!=null)?"Dấu hiệu để con dừng lại xét: giấy tờ chưa đủ hoặc khoản dự phòng sau khi góp quá mỏng. ":(cmp0218?("Dấu hiệu luận sai: "+(win0218?("trước "+(han||"hạn con nêu")+" mọi giấy tờ, số liệu và cam kết phía "+(benKia0938||"bên kia")+" đều rõ ràng, kiểm chứng được, khi ấy con cứ đổi sang đường A, thầy không giữ chốt cũ"):("tới "+(han||"hạn con nêu")+" giấy tờ và số liệu vẫn chưa rõ, khi ấy con đổi sang đường B, thầy không giữ chốt cũ"))+". ") /*khachThuLuan0938*/
  :("Dấu hiệu luận sai: năm "+fc.luuNien.lunarYear+" phần "+fc.luuNien.plain+" yên ổn hẳn và cơ hội lớn đến kèm giấy tờ rõ ràng, khi ấy "+who+" cứ nắm cơ hội, thầy không giữ nhịp cũ. "));
 txt+=cmp0218?("Việc làm tiếp: một, xin bản giấy tờ và bảng chi phí bằng văn bản"+(benKia0938?" từ phía "+benKia0938:"")+"; hai, đối chiếu một mốc thật đã qua với chặng mười năm tương ứng; ba, trả lời dứt khoát trước "+(han||"hạn con đã nêu")+", không để việc treo qua hạn.") /*khachThuLuan0938*/
  :("Việc làm tiếp: một, đối chiếu một mốc thật đã qua với chặng mười năm tương ứng; hai, ghi rõ việc lớn định chốt vào năm nào kèm số tiền dự phòng; ba, cuối năm "+fc.luuNien.lunarYear+" nhìn lại dấu hiệu trên rồi mới quyết việc của năm tới.");
 return{cur:cur,txt:txt,nhip:nhip};
}

function renderAll(ds,ctx){ /* khachThuLuan1900 */ ctx=ctx||{subject:"self",label:"con"}; var who=whoOf(ctx);
 var fc=ds.fullChart,menhChi=ds.chart.menhChi;
 var scored={};fc.palaces.forEach(function(p){scored[p.name]=score(p,fc,menhChi)});
 var thanPl=fc.palaces.find(function(p){return p.isThan});
 var sorted=fc.palaces.slice().sort(function(a,b){return scored[b.name]-scored[a.name]});
 var html="";
 if(ctx.basis)html+="<section id=\"ls-can-cu\"><h3>Thầy đã dựa vào những điều này</h3><p>"+esc(ctx.basis)+"</p></section>";
 html+="<p>Âm lịch của "+esc(who)+": <b>"+pad2(ds.lunarBirth.day)+"/"+pad2(ds.lunarBirth.month)+"/"+ds.lunarBirth.year+/*kiemKhach0620*/
  (ds.lunarBirth.leap?" nhuận":"")+"</b>, giờ "+CHI[ds.profile.hourChi-1]+". Thầy lập lá số dựa đúng nền này, luận bằng lời thường.</p>";
 if(ds.lunarBirth.leap){var effM=ds.lunarBirth.month+(ds.lunarBirth.day>15?1:0);if(effM>12)effM-=12;
  html+="<p>Sinh tháng "+ds.lunarBirth.month+" nhuận. Lá số chỉ có mười hai tháng nên thầy tính rõ: ngày 1 đến 15 tháng nhuận an sao theo tháng "+ds.lunarBirth.month+", từ ngày 16 an theo tháng kế tiếp. Sinh ngày "+ds.lunarBirth.day+" nên lá số này an theo tháng "+effM+".</p>";}
 html+=gridHTML(ds,ctx); /*tuViDuoi181528*/
 var tocNames=["Tổng quan"].concat(String(ctx.viec||"").trim().length>=10&&!ctx.young&&ctx.subject==="self"?["Việc con đang cân nhắc"]:[]) /* khachThuLuan1841 */.concat(ctx.young?["Sinh hoạt và sở thích của bé"]:["Nền lá số của con"]).concat(ORDER.filter(function(n){return !(ctx.young&&HIDDEN_FOR_CHILD.indexOf(n)>=0)})).concat(["Lời khuyên","Đại vận từng 10 năm","Vận năm nay và 12 tháng","Phụ lục thống kê cung"]);
 html+="<nav class=\"lsToc\" aria-label=\"Mục lục lá số\"><b>Mục lục:</b> "+
  tocNames.map(function(t){return "<a href=\"#ls-"+slug(t)+"\">"+t+"</a>"}).join(" · ")+"</nav>";
 var rankPool=ctx.young?sorted.filter(function(p){return HIDDEN_FOR_CHILD.indexOf(p.name)<0}):sorted;
 html+="<section id=\"ls-tong-quan\"><h3>Tổng quan</h3><p>Phần thuận nhất của "+esc(who)+" là <b>"+
  rankPool.slice(0,3).map(function(p){return p.name.toLowerCase()+" ("+scored[p.name]+"/10)"}).join(", ")+
  "</b>. Phần cần chăm hơn là <b>"+rankPool.slice(-3).reverse().map(function(p){return p.name.toLowerCase()+" ("+scored[p.name]+"/10)"}).join(", ")+
  "</b>. Điểm chỉ để biết chỗ nào nên dựa, chỗ nào nên chậm lại, không phải phán quyết về đời người. Thầy làm tròn điểm thành số nguyên, vì đây chỉ là mức tham khảo, không phải số đo chính xác."+
  (ctx.young?" Bé còn nhỏ nên thầy không xếp hạng chuyện hôn nhân, tiền bạc và nghề nghiệp cho bé. Thầy xem sinh hoạt, sở thích và cách bé giao tiếp trước.":" Thầy mời con đối chiếu một mốc thật trong đời, như năm đổi việc, năm chuyển nhà hay năm cưới, xem có khớp với chặng mười năm ở dưới không; khớp hay không con cứ nói thẳng khi hỏi thầy, thầy nghiệm lý cùng con chứ không bẻ nghĩa cho thành đúng.")+"</p></section>";
 html+=viecSection1841(ctx,scored); /* khachThuLuan1841 */
 var ccTxt=cachCucText(fc,ds,ctx,scored);if(ccTxt)html+="<section id=\"ls-cach-cuc\"><h3>Nền lá số của con</h3><p>"+esc(ccTxt)+"</p></section>";
 if(ctx.young){
  html+="<section id=\"ls-sinh-hoat-va-so-thich-cua-be\"><h3>Sinh hoạt và sở thích của bé</h3>"+
  "<p><b>Sinh hoạt:</b> giữ giờ ngủ, giờ ăn và giờ chơi đều đặn mỗi ngày. Bé ngủ đủ thì ban ngày tỉnh táo, ít cáu và học nhanh hơn.</p>"+
  "<p><b>Sở thích:</b> cho bé thử vẽ, hát, xếp hình, vận động ngoài trời và kể chuyện. Bé tự quay lại trò nào nhiều lần, đó là chỗ người lớn nên nuôi dưỡng trước.</p>"+
  "<p><b>Giao tiếp:</b> nghe bé nói hết câu, hỏi lại điều bé vừa kể và cho bé chơi với bạn cùng lứa. Bé được nghe đủ sẽ dạn nói và biết chờ lượt.</p>"+
  "<p><b>Việc người lớn nên làm ngay:</b> cố định giờ đi ngủ trong tuần này, dành mỗi ngày một khoảng chơi không điện thoại cùng bé, và khen đúng việc bé vừa làm tốt.</p></section>";
 }
 ORDER.forEach(function(name){
  var pl=name==="Thân"?thanPl:fc.palaces.find(function(p){return p.name===name});
  if(!pl)return;
  var txt=(name==="Thân")?(anDiem1528(ctx,pl.name)?("Thân cư cung "+pl.name+", phần này thầy chưa luận khi bé còn nhỏ. Phần Thân nói về cách bé lớn lên bằng thói quen nhỏ đều đặn mỗi ngày. "+adviceFor("Thân",ctx)):("Thân cư cung "+pl.name+", nên sao trong cung thầy luận ở phần "+pl.name+(pl.name==="Mệnh"?" phía trên":" phía dưới")+", không lặp lại ở đây. Phần Thân nói về cách tự tay gây dựng về sau: dựa vào nền cung "+pl.name+" của mình, đi từng bước vững, càng về sau càng tự quyết được nhiều hơn. "+adviceFor("Thân",ctx))) /*tuViDuoi181528*//*kiemKhach1340: Than cu cung nao cung khong lap nguyen van phan cung do*/:palaceText(pl,fc,ds,ctx);
  if(ctx.young&&HIDDEN_FOR_CHILD.indexOf(name)>=0){
   html+="<details id=\"ls-"+slug(name)+"\"><summary>"+name+" — thầy để ẩn khi bé còn nhỏ, chạm để mở nếu con thật cần</summary><p>Bé còn nhỏ, thầy không xếp hạng phần này cho bé. Điều bé cần lúc này là sinh hoạt đều, được chơi, được nghe và được yêu thương. Khi bé lớn hơn, con lập lại lá số rồi thầy luận phần này sau.</p></details>";return;}
  html+="<section id=\"ls-"+slug(name)+"\"><h3>"+name+(name==="Thân"?" (cư "+pl.name+")":"")+(anDiem1528(ctx,pl.name)?" — thầy chưa xếp hạng khi bé còn nhỏ":" — "+scored[pl.name]+"/10, "+label(scored[pl.name]))+"</h3><p>"+esc(txt)+"</p></section>";}); /*tuViDuoi181528*/
 html+="<section id=\"ls-loi-khuyen\"><h3>Lời khuyên của thầy</h3><p>"+(ctx.young?"Người lớn dựa vào phần thuận của bé để nuôi dưỡng, chăm phần yếu bằng thói quen nhỏ đều đặn mỗi ngày.":(ctx.subject==="self"?"Con dựa vào phần thuận để đi, chăm phần yếu bằng thói quen nhỏ đều đặn.":"Dựa vào phần thuận của "+esc(who)+" để đi, chăm phần yếu bằng thói quen nhỏ đều đặn."))+" Lá số là nền để cân nhắc, không thay ai quyết định. Việc cụ thể trước mắt, con quay lại trò chuyện, thầy đối chiếu đúng nền này rồi xem việc nhỏ cùng con.</p></section>";
 var timing1900v=timing1900(ds,fc,scored,ctx); /* khachThuLuan1900 */
 html+="<section id=\"ls-dai-van-tung-10-nam\"><h3>Đại vận từng 10 năm</h3><p>Thầy liệt kê đủ mười hai chặng để tuổi nào của con cũng có chặng tương ứng. Mốc tuổi cuối trong danh sách không phải tuổi thọ đâu nhé.</p>"+
  (timing1900v?"<p>"+esc(timing1900v.txt)+"</p>":"")+"<ul>"+
  fc.daiVans.map(function(d){var pl1900=fc.palaces.find(function(p){return p.chi===d.chi});
   return "<li><b>Tuổi "+d.fromAge+"–"+d.toAge+"</b>"+
   (timing1900v&&timing1900v.cur===d?" <b>(chặng con đang ở)</b>":"")+
   ": nổi bật là "+esc(d.plain)+(pl1900&&!anDiem1528(ctx,pl1900.name)?", nền "+(scored[pl1900.name]||"–")+"/10":"") /*tuViDuoi181528*/+
   (d.mainStars.length?", với "+esc(d.mainStars.join(", ")):"")+".</li>"}).join("")+"</ul></section>";
 var mo=ds.lunarBirth.month+(ds.lunarBirth.leap&&ds.lunarBirth.day>15?1:0);if(mo>12)mo-=12;
 var dauQuan=((fc.luuNien.chiName?CHI.indexOf(fc.luuNien.chiName):0)-(mo-1)+(ds.profile.hourChi-1))%12;
 dauQuan=((dauQuan%12)+12)%12;
 var luuNext1900=fc.palaces.find(function(p){return p.chi===(CHI.indexOf(fc.luuNien.chiName)+1)%12}); /* khachThuLuan1900 */
 var luuNext2_0938=fc.palaces.find(function(p){return p.chi===(CHI.indexOf(fc.luuNien.chiName)+2)%12}); /*khachThuLuan0938*/
 html+="<section id=\"ls-van-nam-nay-va-12-thang\"><h3>Vận năm nay và 12 tháng</h3><p><b>Năm "+fc.luuNien.lunarYear+
  "</b>: nổi bật là "+esc(fc.luuNien.plain)+". <b>Năm "+(fc.luuNien.lunarYear+1)+
  "</b> để con so nhịp: nổi bật là "+esc(luuNext1900?luuNext1900.plain:"")+
  ". <b>Năm "+(fc.luuNien.lunarYear+2)+"</b>: nổi bật là "+esc(luuNext2_0938?luuNext2_0938.plain:"")+ /*khachThuLuan0938*/
  ". Thầy chốt nhịp theo đúng các năm con hỏi ở mục Đại vận phía trên, con đọc hai mục cùng nhau nhé.</p><ul>"+
  Array.from({length:12},function(_,i){
   var chi=(dauQuan+i)%12,pl=fc.palaces.find(function(p){return p.chi===chi});
   return "<li>Tháng "+(i+1)+" âm: nổi bật là "+esc(pl?pl.plain:"")+
    (pl&&pl.mainStars.length?", với "+esc(pl.mainStars.map(function(s){return s.name}).join(", ")):"")+".</li>"}).join("")+"</ul></section>";
 html+="<section id=\"ls-phu-luc-thong-ke-cung\"><h3>Phụ lục thống kê cung</h3><ul>"+/*kiemKhach0434e: hien san, khong nut mo thu*/
  fc.palaces.map(function(p){return "<li><b>"+p.name+"</b> ("+CAN[p.can]+" "+p.chiName+"): "+
   (p.mainStars.length?p.mainStars.map(starLine).join(", "):"vô chính diệu")+(anDiem1528(ctx,p.name)?" · thầy chưa xếp hạng khi bé còn nhỏ":" · điểm "+scored[p.name]+"/10")+"</li>" /*tuViDuoi181528*/}).join("")+
  "</ul><p><b>Vì sao có điểm này?</b> Điểm mỗi cung là mức tham khảo do thầy tự đặt: sao chính càng sáng điểm càng cao, sao đỡ và sao tốt nâng điểm lên, sao xấu và sao gây vướng kéo điểm xuống, cung không có sao chính thì thầy xem thêm cung đối diện. Thầy làm tròn thành số nguyên từ 3 đến 10, vì đây không phải số đo chính xác, không phải khả năng xảy ra và không phải phán quyết về đời người.</p><p>Con đọc để cân nhắc thôi nhé, thầy không nói chắc điều gì sẽ xảy ra.</p></section>";
 out.innerHTML=html;
 /*kiemKhach0434: phu luc bam la mo/thu that, chu trang thai doi theo*/
 /*kiemKhach0434e: phu luc hien san*/
 out.querySelectorAll(".lsCell[data-palace]").forEach(function(btn){
  btn.addEventListener("click",function(){
   var pl=fc.palaces.find(function(p){return p.name===btn.getAttribute("data-palace")});
   var z=document.getElementById("lsZoom");if(!pl||!z)return;
   z.hidden=false;
   var an1528=anDiem1528(ctx,pl.name); /*tuViDuoi181528*/ z.innerHTML="<h3>"+CON_GIAP[pl.chi]+" "+pl.name+" ("+CAN[pl.can]+" "+pl.chiName+")"+(an1528?" — thầy chưa xếp hạng khi bé còn nhỏ":" — "+scored[pl.name]+"/10, "+label(scored[pl.name]))+"</h3><p>"+ /*tuViDuoi181528*/
    esc(an1528?"Bé còn nhỏ, thầy không xếp hạng phần này cho bé. Điều bé cần lúc này là sinh hoạt đều, được chơi, được nghe và được yêu thương. Khi bé lớn hơn, con lập lại lá số rồi thầy luận phần này sau.":palaceText(pl,fc,ds,ctx)) /*tuViDuoi181528*/+"</p><p><b>Sao trong cung:</b> "+
    pl.stars.map(function(s){return esc(s.name)+(s.bright?" ("+s.bright+")":"")+(s.hoa?" · "+esc(s.hoa):"")}).join(", ")+"</p>";
   z.scrollIntoView({behavior:"smooth",block:"nearest"});});});}
function lunarToSolar(d,m,y,leap){var base=new Date(y-1,11,1);
 for(var i=0;i<500;i++){var t=new Date(base.getTime()+i*864e5);
  var l=solarToLunar(t.getDate(),t.getMonth()+1,t.getFullYear());
  if(l.day===d&&l.month===m&&l.year===y&&!!l.leap===!!leap)return{d:t.getDate(),mo:t.getMonth()+1,y:t.getFullYear()}}
 return null}
/* laSo1832: ban chup du kien luc lap thanh cong, gio Ty, mui gio, tre nho */
var form=document.getElementById("lsForm");
var askBtn=document.getElementById("askBtn");
var staleNote=document.getElementById("staleNote");
var filling=false,lastSnapshot=null,userTouched1600=false;/*kiemKhach1600: khach da go/lap thi ho so ve cham khong de len*/
function pad2(n){return ("0"+n).slice(-2)}
function vnToday1600(){/*kiemKhach1600: hom nay theo gio Viet Nam, khong theo mui gio may khach*/try{var p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});return{y:+o.year,m:+o.month,d:+o.day};}catch(e){var n=new Date();return{y:n.getFullYear(),m:n.getMonth()+1,d:n.getDate()};}}function vnFuture1600(y,m,d){var t=vnToday1600();return (y*10000+m*100+d)>(t.y*10000+t.m*100+t.d);}
function fmtDate(d){return pad2(d.getDate())+"/"+pad2(d.getMonth()+1)+"/"+d.getFullYear()}
function chiFromHour(h){return Math.floor(((h+1)%24)/2)+1}
function shareBox(show){var b=document.querySelector("[data-dh-share]");if(b){b.style.display=show?"":"none";var m=b.querySelector("[data-dh-share-msg]");if(m)m.textContent="";}}/*kiemKhach0620: xoa loi bao chia se cu khi an/hien lai*/
function clearLink(){
 lastSnapshot=null;
 try{sessionStorage.removeItem("dhtl_laso_snapshot");sessionStorage.removeItem("dhtl_laso_summary");sessionStorage.removeItem("dhtl_subject_confirmed");}catch(e){}
 if(askBtn)askBtn.style.display="none";}
function markBad(names){/*kiemKhach1005: vien do o sai, go tiep xoa vien*/
 if(!form||!names)return null;
 var first=null;
 (Array.isArray(names)?names:[names]).forEach(function(n){
  var el=form[n];if(!el)return;
  var els=el.length&&!el.tagName?Array.prototype.slice.call(el):[el];
  els.forEach(function(e){
   var box=e.type==="radio"?(e.closest(".seg")||e):e;
   box.style.setProperty("outline","3px solid #b3261e","important");
   box.style.setProperty("outline-offset","2px","important");
   e.setAttribute("aria-invalid","true");
   if(!first)first=e;});});
 return first;}
function clearBad(ev){/*kiemKhach1215: go o nao chi xoa vien do o do (nhom radio/gio cung ho), o con sai giu vien*/
 if(!form)return;
 var t=ev&&ev.target;
 form.querySelectorAll("[aria-invalid]").forEach(function(e){
  if(t){
   var same=e===t||(t.name&&e.name===t.name);
   var hourGroup=["hourExact","minuteExact","hourChi"].indexOf(t.name)>=0&&["hourExact","minuteExact","hourChi"].indexOf(e.name)>=0;
   if(!same&&!hourGroup)return;
  }
  e.removeAttribute("aria-invalid");
  var box=e.type==="radio"?(e.closest(".seg")||e):e;
  box.style.removeProperty("outline");box.style.removeProperty("outline-offset");});}
function fail(msg,field){
 clearLink();shareBox(false);/*kiemKhach0434*/
 if(staleNote)staleNote.hidden=true;
 out.style.display="";
 out.innerHTML="<p>"+esc(msg)+"</p>";
 var el=window.__lsSubmitted?markBad(field):null;/*kiemKhach1005: tai trang lan dau khong vien do/nhay con tro*/
 if(el){el.focus({preventScroll:true});
  el.scrollIntoView({block:"center"});}
 return false;}
function subjectLabelOf(b){
 var lab=(b.subjectLabel||"").trim();
 if(b.subject==="child")return lab||"bé";
 if(b.subject==="other")return lab||"người thân của con";
 return "con";}
function computeFrom(b){
 if(b&&dhCrisis1841(b.viec)){clearLink();shareBox(false);if(staleNote)staleNote.hidden=true;out.style.display="";out.innerHTML="<p><b>Thầy ở đây với con.</b> Xin con gọi cấp cứu ngay, hoặc gọi một người thân tới bên con lúc này nhé. Con không phải chịu một mình. Phần này miễn phí, không trừ điểm.</p><a href='tel:115' style='display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;margin-top:12px;padding:12px'>Con gọi cấp cứu 115 ngay nhé</a>";/*kiemKhach2329*/out.scrollIntoView({block:"center"});return false;} /* khachThuLuan1841 */
 if(!b||!b.day){var _miss=!b?"day":(!b.day?"day":(!b.month?"month":"year"));/*kiemKhach1005*/
  return fail("Con điền ngày tháng năm sinh ở trên, thầy lập lá số ngay. Chưa nhớ giờ sinh thì thầy chưa lập lá số vội đâu, vì sai giờ là sai cả lá số. Con cứ kể thầy nghe những mốc con nhớ được, như lúc đó sáng hay tối, gần bữa cơm nào, thầy thu hẹp dần giúp con.",_miss);}
 if(b.hourChi==null&&b.hour==null){
  var _hc=document.querySelector('[name="hourChi"]');/*kiemKhach1630: chua nho gio thi vien do o gio ngay canh o*/
  if(_hc){_hc.style.setProperty("outline","3px solid #b3261e","important");_hc.style.setProperty("outline-offset","2px","important");_hc.setAttribute("aria-invalid","true");/*kiemKhach1215*/}
  var cand=b.candidates&&b.candidates.length?b.candidates.join(", "):"";
  return fail(cand?("Sinh ngày "+b.day+"/"+b.month+"/"+b.year+", giờ sinh con nhớ được đang ở khoảng: "+cand+". Thầy chưa lập lá số vội, vì sai giờ là sai cả lá số. Con hỏi lại người có mặt lúc sinh giúp thầy, hoặc quay lại trò chuyện kể thầy nghe lúc đó trời sáng hay tối, gần bữa cơm nào."):("Sinh ngày "+b.day+"/"+b.month+"/"+b.year+", con chưa nhớ giờ sinh. Chưa rõ giờ sinh thì thầy chưa lập lá số, vì sai giờ là sai cả lá số. Con hỏi lại người có mặt lúc sinh giúp thầy, hoặc quay lại trò chuyện kể thầy nghe lúc đó trời sáng hay tối, gần bữa cơm nào."));}
 if(b.hour!=null&&(!(b.hour>=0&&b.hour<=23)||!(b.minute>=0&&b.minute<=59)))
  return fail("Giờ sinh đúng phải từ 0 đến 23 giờ, phút từ 0 đến 59. Con kiểm lại giúp thầy nhé.",
   (b.hour>=0&&b.hour<=23)?"minuteExact":"hourExact");/*kiemKhach1005*/
 if(b.hour==null&&b.hourChi===1)
  return fail("Giờ Tý có hai đầu ngày khác nhau: 23:00–23:59 thầy tính ngày lập sang hôm sau, còn 00:00–00:59 thầy tính đúng ngày con ghi. Con ghi rõ giờ đúng là 23 giờ hay 0 giờ ở ô Giờ sinh đúng giúp thầy, thầy chưa lập khi chưa rõ điều này.","hourExact");/*kiemKhach1005*/
 if(!Number.isInteger(b.day)||!Number.isInteger(b.month)||!Number.isInteger(b.year)||b.day<1||b.day>31||b.month<1||b.month>12||b.year<1900||b.year>vnToday1600().y)/*kiemKhach1600*/
  return fail("Ngày tháng năm sinh con cho thầy chưa đúng, con kiểm lại giúp thầy nhé.",
   (b.day<1||b.day>31)?"day":((b.month<1||b.month>12)?"month":"year"));/*kiemKhach1005*/
 if(b.gender!=="nam"&&b.gender!=="nu")
  return fail("Con chọn giúp thầy Nam hay Nữ ở trên nhé, vì lá số nam và nữ đi khác nhau. Thầy chưa lập lá số khi chưa rõ điều này.","gender");/*kiemKhach1005*/
 var sol=b.calendar==="lunar"?lunarToSolar(b.day,b.month,b.year,b.leap):{d:b.day,mo:b.month,y:b.year};
 if(!sol){var msg="Ngày âm con cho thầy chưa khớp lịch, con kiểm lại giúp thầy nhé.";
  if(b.leap){var mx=0;for(var i=0;i<500;i++){var t=new Date(b.year-1,11,1);t=new Date(t.getTime()+i*864e5);var l=solarToLunar(t.getDate(),t.getMonth()+1,t.getFullYear());if(l.year===b.year&&l.month===b.month&&l.leap&&l.day>mx)mx=l.day;}
   msg=mx?("Tháng "+b.month+" nhuận năm "+b.year+" chỉ có "+mx+" ngày con ạ, con kiểm lại ngày sinh giúp thầy nhé."):("Năm "+b.year+" không có tháng "+b.month+" nhuận con ạ, con kiểm lại giúp thầy nhé.");}
  return fail(msg,"day");/*kiemKhach1005*/}
 var chk=new Date(sol.y,sol.mo-1,sol.d);
 if(chk.getDate()!==sol.d||chk.getMonth()!==sol.mo-1||chk.getFullYear()!==sol.y||vnFuture1600(sol.y,sol.mo,sol.d)){/*kiemKhach1600*/
  if(vnFuture1600(sol.y,sol.mo,sol.d)&&chk.getDate()===sol.d/*kiemKhach1600*/&&chk.getMonth()===sol.mo-1&&chk.getFullYear()===sol.y)return fail("Ngày sinh "+b.day+"/"+b.month+"/"+b.year+" đang ở tương lai, chưa tới ngày đó con ạ. Con kiểm lại giúp thầy nhé. Thầy chưa lập lá số từ ngày chưa tới.","day");/*kiemKhach0249*/
  return fail("Ngày sinh "+b.day+"/"+b.month+"/"+b.year+" không có trên lịch, con kiểm lại giúp thầy nhé. Thầy chưa lập lá số từ ngày chưa đúng.","day");/*kiemKhach1005*/}
 if(b.tzOffset==null||b.tzOffset==="")/*kiemKhach1647: chua ro mui gio thi chua lap, ke ca tu tai ho so*/
  return fail("Con chưa rõ múi giờ nơi sinh nên thầy chưa lập lá số vội, vì quy đổi sai múi giờ là sai khoảng giờ sinh. Sinh ở Việt Nam thì con chọn múi giờ Việt Nam (UTC+7) ở ô trên rồi lập lại nhé.","tzOffset");
 /* Quy doi mui gio noi sinh ve gio Viet Nam (UTC+7) */
 var tzKnown=b.tzOffset!=null&&b.tzOffset!=="";
 var tz=tzKnown?+b.tzOffset:7;
 var vnHour,vnMinute,dayShift=0,exact=b.hour!=null;
 if(exact){
  var total=b.hour*60+(b.minute||0)+(7-tz)*60;
  dayShift=Math.floor(total/1440);
  var rem=total-dayShift*1440;
  vnHour=Math.floor(rem/60);vnMinute=rem%60;
 }else{/*kiemKhach1728: quy doi ca khoang gio noi sinh ve gio VN; khoang quy doi roi vao hai khoang gio thi chua lap, khong doan gio*/
  var _st1728=((b.hourChi-1)*2+23)%24*60+(7-tz)*60;
  var _ds1728=Math.floor(_st1728/1440);
  var _rem1728=_st1728-_ds1728*1440;
  if(_rem1728%120!==60)return fail("Khoảng giờ sinh con nhớ được, khi thầy quy đổi từ múi giờ nơi sinh về giờ Việt Nam, rơi vào hai khoảng giờ khác nhau nên thầy chưa lập một lá số duy nhất được, vì chọn một trong hai là đoán giờ. Con ghi giờ sinh đúng (giờ và phút) ở ô trên giúp thầy, hoặc hỏi lại người có mặt lúc sinh để thu hẹp khoảng giờ nhé.","hourExact");
  dayShift=_ds1728;vnHour=Math.floor(_rem1728/60);vnMinute=0;
 }
 var hourChi=chiFromHour(vnHour);
 var vnDate=new Date(sol.y,sol.mo-1,sol.d+dayShift);
 /* Gio Ty 23:00-23:59: ngay lap sang hom sau; 00:00-00:59: dung ngay ghi */
 var eff=new Date(vnDate.getFullYear(),vnDate.getMonth(),vnDate.getDate()+(vnHour>=23?1:0));
 var dob=fmtDate(eff);
 var ds=B.compute({dob:dob,hourChi:hourChi,gender:b.gender});
 if(!ds||!ds.fullChart)return fail("Thầy chưa lập được lá số từ dữ kiện này, con kiểm lại ngày giờ giúp thầy nhé.");
 var _vt1600=vnToday1600(),age=_vt1600.y-sol.y-((_vt1600.m<sol.mo||(_vt1600.m===sol.mo&&_vt1600.d<sol.d))?1:0);/*kiemKhach1600: tuoi theo ngay Viet Nam*/
 var subject=b.subject||"self",label=subjectLabelOf(b);
 var young=age<18;
 var who=subject==="self"?"con":label;
 var origDate=pad2(b.day)+"/"+pad2(b.month)+"/"+b.year+/*kiemKhach0620*/" ("+(b.calendar==="lunar"?("âm lịch"+(b.leap?", tháng nhuận":"")):"dương lịch")+")";
 var origTime=exact?(pad2(b.hour)+":"+pad2(b.minute||0)):("khoảng giờ "+CHI[b.hourChi-1]+" ("+HOUR_RANGES[b.hourChi-1]+"), chưa rõ phút");
 var basis="Lá số này thầy lập cho "+who+". Ngày sinh con ghi: "+origDate+". Giờ sinh con ghi: "+origTime+".";
 if(b.birthplace)basis+=" Nơi sinh: "+b.birthplace+".";
 if(!tzKnown)basis+=" Con chưa cho thầy múi giờ nơi sinh, nên thầy lập theo đúng giờ con ghi, chưa quy đổi sang giờ Việt Nam. Sinh ngoài Việt Nam thì con chọn múi giờ rồi lập lại nhé.";
 else if(tz!==7&&exact)basis+=" Giờ ở nơi sinh theo UTC"+(tz>=0?"+":"")+tz+", thầy đã quy đổi về giờ Việt Nam là "+pad2(vnHour)+":"+pad2(vnMinute)+" ngày "+fmtDate(vnDate)+".";/*kiemKhach1728*/
 else if(tz!==7)basis+=" Khoảng giờ ở nơi sinh theo UTC"+(tz>=0?"+":"")+tz+", thầy đã quy đổi về giờ Việt Nam là khoảng giờ "+CHI[hourChi-1]+" ("+HOUR_RANGES[hourChi-1]+") ngày "+fmtDate(vnDate)+".";/*kiemKhach1728*/
 else basis+=" Giờ sinh theo giờ Việt Nam.";
 if(exact&&vnHour>=23)basis+=" Sinh vào 23 giờ nên ngày lập lá số tính sang hôm sau: "+fmtDate(eff)+".";/*kiemKhach1728*/
 else if(!exact&&vnHour===23)basis+=" Khoảng giờ quy đổi bắt đầu từ 23 giờ nên ngày lập lá số tính sang hôm sau: "+fmtDate(eff)+".";/*kiemKhach1728*/
 else basis+=" Ngày sinh thầy dùng để lập lá số: "+fmtDate(eff)+".";/*kiemKhach0211*/
 basis+=" Âm lịch của ngày lập: "+pad2(ds.lunarBirth.day)+"/"+pad2(ds.lunarBirth.month)+"/"+ds.lunarBirth.year+/*kiemKhach0620*/(ds.lunarBirth.leap?" nhuận":"")+", giờ "+CHI[hourChi-1]+".";
 if(young)basis+=" "+(subject==="self"?"Con":"Bé")+" năm nay khoảng "+age+" tuổi, còn nhỏ, nên thầy xem sinh hoạt, sở thích và giao tiếp trước, không xếp hạng hôn nhân, tiền bạc và nghề nghiệp.";
 var ctx={subject:subject,label:label,age:age,young:young,basis:basis,viec:b.viec||""}; /* khachThuLuan1841 */
 renderAll(ds,ctx);
 out.style.display="";shareBox(true);/*kiemKhach0434*/
 if(staleNote)staleNote.hidden=true;
 var fc=ds.fullChart;
 var scored={};fc.palaces.forEach(function(p){scored[p.name]=score(p,fc,ds.chart.menhChi)});
 var pool=fc.palaces.slice().sort(function(a,c){return scored[c.name]-scored[a.name]});
 if(young)pool=pool.filter(function(p){return HIDDEN_FOR_CHILD.indexOf(p.name)<0});
 var summary=basis+" Phần thuận nhất: "+pool.slice(0,3).map(function(p){return p.name.toLowerCase()}).join(", ")+
  ". Phần cần chăm hơn: "+pool.slice(-3).reverse().map(function(p){return p.name.toLowerCase()}).join(", ")+".";
 var snapshot={
  id:"ls"+Date.now().toString(36)+Math.random().toString(36).slice(2,8),
  subject:subject,label:label,age:age,young:young,
  birth:{day:b.day,month:b.month,year:b.year,calendar:b.calendar||"solar",leap:b.leap?1:0,
   gender:b.gender,hour:exact?b.hour:null,minute:exact?(b.minute||0):null,
   hourChi:hourChi,birthplace:b.birthplace||"",tzOffset:tzKnown?tz:null},
  originalHour:exact?b.hour:null,originalMinute:exact?(b.minute||0):null,originalHourChi:exact?null:b.hourChi,/*kiemKhach1728*/
  vnHour:vnHour,vnMinute:vnMinute,chartDate:fmtDate(eff),basis:basis,summary:summary,
  viec:b.viec||"",createdAt:Date.now()}; /* khachThuLuan1841: viec chi giu trong phien nay, khong gui di dau */
 lastSnapshot=snapshot;
 var _saveOk1600=true;/*kiemKhach1600: luu nen hong khong im lang, doc lai doi chieu*/
 try{
  var _snap1600=JSON.stringify(snapshot);
  sessionStorage.setItem("dhtl_laso_snapshot",_snap1600);
  sessionStorage.setItem("dhtl_laso_summary",summary);
  sessionStorage.removeItem("dhtl_subject_confirmed");
  sessionStorage.removeItem("dhtl_subject_removed");
  if(sessionStorage.getItem("dhtl_laso_snapshot")!==_snap1600||sessionStorage.getItem("dhtl_laso_summary")!==summary)_saveOk1600=false;
 }catch(e){_saveOk1600=false;}
 var _note1600=document.getElementById("lsSaveNote1600");
 if(!_saveOk1600&&askBtn){
  if(!_note1600){_note1600=document.createElement("p");_note1600.id="lsSaveNote1600";_note1600.setAttribute("aria-live","polite");
   _note1600.style.cssText="background:#fdf3e7;border:1.5px solid #c98a5a;border-radius:12px;padding:12px 14px;font-size:17px;font-weight:700;color:#8c2f22;line-height:1.55";
   askBtn.parentNode.insertBefore(_note1600,askBtn.nextSibling);}
  _note1600.textContent="Máy này đang không cho thầy giữ nền lá số vừa lập. Con bấm Hỏi thầy thì kể lại giúp thầy ngày giờ sinh ở trên nhé, để thầy không lẫn sang người khác.";
  _note1600.hidden=false;
 }else if(_note1600)_note1600.hidden=true;
 if(askBtn){askBtn.style.display="flex";askBtn.textContent=(subject==="self"?"Hỏi thầy về lá số này":"Hỏi thầy về lá số của "+label)+" · lượt đầu miễn phí, hỏi thêm 10 điểm";}/*kiemKhach0328*/
 return true;}
function fillForm(b){
 if(!b||!form)return;
 filling=true;
 form.day.value=b.day||"";form.month.value=b.month||"";form.year.value=b.year||"";
 Array.prototype.forEach.call(form.calendar,function(r){r.checked=(r.value===(b.calendar||"solar"));});
 if(form.leap)form.leap.checked=!!b.leap&&b.calendar==="lunar";
 Array.prototype.forEach.call(form.gender,function(r){r.checked=(r.value===b.gender);});
 if(form.subject)Array.prototype.forEach.call(form.subject,function(r){r.checked=(r.value===(b.subject||"self"));r.dispatchEvent(new Event("change"));});
 if(form.subjectLabel)form.subjectLabel.value=b.subjectLabel||"";
 if(form.birthplace)form.birthplace.value=b.birthplace||"";
 if(form.tzOffset)form.tzOffset.value=(b.tzOffset==null?"":String(b.tzOffset));/*kiemKhach1647*/
 if(form.hourExact)form.hourExact.value=(b.hour==null?"":b.hour);
 if(form.minuteExact)form.minuteExact.value=(b.hour==null?"":(b.minute||0));
 form.hourChi.value=b.hourChi==null?(b.hour==null?"":String(chiFromHour(b.hour))):String(b.hourChi);
 Array.prototype.forEach.call(form.calendar,function(r){if(r.checked)r.dispatchEvent(new Event("change"));});
 filling=false;}
function fromBirth(b){if(!b||!b.day)return null;
 return{day:+b.day,month:+b.month,year:+b.year,
  hour:(b.hour==null||b.hour==="")?null:+b.hour,
  minute:(b.minute==null||b.minute==="")?0:+b.minute,
  hourChi:(b.hour==null||b.hour==="")?(b.hourChi==null?null:+b.hourChi):chiFromHour(+b.hour),/*kiemKhach1728*/
  gender:b.gender||null,calendar:b.calendar||"solar",leap:!!b.leap,candidates:b.candidates||[],
  birthplace:b.birthplace||"",tzOffset:("tzOffset" in b?b.tzOffset:7)/*kiemKhach1647: ghi ro chua ro thi giu chua ro, ho so cu thieu truong van VN*/,
  subject:b.subject||"self",subjectLabel:b.subjectLabel||""}}
function fromQuery(){if(!q.get("ngay"))return null;
 var hour=q.get("gio")===""||q.get("gio")==null?null:+q.get("gio");
 var b={day:+q.get("ngay"),month:+q.get("thang"),year:+q.get("nam"),hour:hour,
  minute:q.get("phut")===""||q.get("phut")==null?0:+q.get("phut"),
  hourChi:hour==null?null:chiFromHour(hour),
  gender:q.get("gioitinh")||null,calendar:q.get("lich")||"solar",leap:q.get("nhuan")==="1",candidates:[],
  birthplace:"",tzOffset:7,subject:"self",subjectLabel:""};
 /* Link cu chua ngay gio sinh: doc xong xoa khoi thanh dia chi ngay */
 try{history.replaceState(null,"",location.pathname);}catch(e){}
 return b}
function fromPrefill(){
 try{
  var raw=sessionStorage.getItem("dhtl_laso_prefill");
  if(!raw)return null;
  sessionStorage.removeItem("dhtl_laso_prefill");
  var d=JSON.parse(raw);
  if(!d||!d.birth||Date.now()-(d.ts||0)>1800000)return null;
  return fromBirth(d.birth);
 }catch(e){return null}}
function formData(){
 var hourRaw=form.hourExact?String(form.hourExact.value).trim():"";
 var minRaw=form.minuteExact?String(form.minuteExact.value).trim():"";
 var hour=hourRaw===""?null:+hourRaw;
 return{day:+form.day.value,month:+form.month.value,year:+form.year.value,
  calendar:form.calendar.value,gender:form.gender.value||null,
  hour:hour,minute:minRaw===""?0:+minRaw,
  hourChi:hour!=null?chiFromHour(hour):(form.hourChi.value?+form.hourChi.value:null),
  leap:!!(form.leap&&form.leap.checked),candidates:[],
  birthplace:form.birthplace?String(form.birthplace.value).trim():"",
  tzOffset:form.tzOffset?(form.tzOffset.value===""?null:+form.tzOffset.value):7,
  subject:form.subject?form.subject.value:"self",
  subjectLabel:form.subjectLabel?String(form.subjectLabel.value).trim():"",
  viec:form.viecCanNhac?String(form.viecCanNhac.value).trim():""};} /* khachThuLuan1841 */
function signature(b){
 return [b.subject,(b.subject==="self"?"":b.subjectLabel)/*kiemKhach1647: nhan cu trong o an khong an la so oan*/,b.day,b.month,b.year,b.calendar,b.leap?1:0,b.gender,
  b.hour,b.minute,b.hourChi,b.birthplace,b.tzOffset,b.viec||""].join("|");} /* khachThuLuan1841 */
if(form){
 var sel=form.hourChi;
 sel.innerHTML="<option value=\"\">Con không nhớ giờ</option>"+CHI.map(function(c,i){
  return "<option value=\""+(i+1)+"\">Giờ "+c+" ("+HOUR_RANGES[i]+")</option>"}).join("");
 /* Doi dau vao sau khi lap: an ket qua cu, an nut hoi, huy lien ket */
 var onEdit=function(){
  if(filling)return;
  if(!lastSnapshot){/*kiemKhach0434: sua roi thi loi tu choi cu khong dung nua*/
   if(out.innerHTML.indexOf("chưa lập lá số")>=0)
    out.innerHTML="<p>Con sửa xong rồi bấm \u201cLập lá số cho con\u201d giúp thầy nhé.</p>";
   return;}
  var cur=formData();
  var snapBirth=lastSnapshot.birth;
  var snapSig=signature({subject:lastSnapshot.subject,subjectLabel:lastSnapshot.subject==="self"?"":lastSnapshot.label,
   day:snapBirth.day,month:snapBirth.month,year:snapBirth.year,calendar:snapBirth.calendar,leap:snapBirth.leap,
   gender:snapBirth.gender,hour:lastSnapshot.originalHour,minute:lastSnapshot.originalMinute||0,
   hourChi:snapBirth.hourChi,birthplace:snapBirth.birthplace,tzOffset:snapBirth.tzOffset,viec:lastSnapshot.viec||""}); /* khachThuLuan1841 */
  /* Gio chi trong ban chup la gio sau quy doi; khi so sanh dung gio goc kiemKhach1728 */
  var _origChi1728=lastSnapshot.originalHour!=null?chiFromHour(lastSnapshot.originalHour):(lastSnapshot.originalHourChi!=null?lastSnapshot.originalHourChi:snapBirth.hourChi);
  if(_origChi1728!==snapBirth.hourChi)snapSig=snapSig.replace("|"+snapBirth.hourChi+"|","|"+_origChi1728+"|");
  if(signature(cur)!==snapSig){
   clearLink();shareBox(false);/*kiemKhach0434*/
   out.style.display="none";
   if(staleNote){staleNote.hidden=false;staleNote.scrollIntoView({block:"nearest"});}
  }};
 form.addEventListener("input",function(e){if(!filling)userTouched1600=true;/*kiemKhach1600*/clearBad(e);onEdit();});/*kiemKhach1005 kiemKhach1215*/
 form.addEventListener("change",function(e){if(!filling)userTouched1600=true;/*kiemKhach1600*/clearBad(e);onEdit();});/*kiemKhach1215*/
 if(form.hourExact)form.hourExact.addEventListener("input",function(){
  var v=String(form.hourExact.value).trim();
  if(v!==""&&+v>=0&&+v<=23)sel.value=String(chiFromHour(+v));});
 sel.addEventListener("change",function(){/*kiemKhach0745: mot nguon gio duy nhat, chon khong nho gio/gio khoang lech thi xoa gio dung cu*/
  var hv=form.hourExact?String(form.hourExact.value).trim():"";
  if(hv!==""&&(sel.value===""||chiFromHour(+hv)!==+sel.value)){
   form.hourExact.value="";if(form.minuteExact)form.minuteExact.value="";}
  if(sel.value==="1"&&form.hourExact&&String(form.hourExact.value).trim()===""){
   form.hourExact.focus();
  }});
 form.addEventListener("submit",function(e){e.preventDefault();window.__lsSubmitted=true;userTouched1600=true;/*kiemKhach1005 kiemKhach1600*/
  var b=formData();
  if(b.hour==null&&form.minuteExact&&String(form.minuteExact.value).trim()!=="")/*kiemKhach1647*/{
   fail("Con đã ghi phút nhưng chưa ghi giờ sinh đúng. Con ghi thêm giờ (0 đến 23) ở ô bên cạnh, hoặc xoá phút và chọn khoảng giờ sinh giúp thầy nhé.","hourExact");return;}
  if(b.hour!=null&&form.hourChi)form.hourChi.value=String(chiFromHour(b.hour));
  if(b.subject!=="self"&&!b.subjectLabel){
   fail("Con cho thầy biết thầy gọi người này là gì nhé, ví dụ bé Lan hoặc mẹ, để thầy không lẫn với người khác.","subjectLabel");/*kiemKhach1005*/
   return;}
  computeFrom(b);
  var giam=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  (staleNote&&!staleNote.hidden?staleNote:out).scrollIntoView({behavior:giam?"auto":"smooth",block:"start"});});}
shareBox(false);/*kiemKhach0434*/
/*kiemKhach2058: ho so sinh tu nap gan phien luc tai; doi/dang xuat tai khoan o tab khac thi an ngay sinh + la so tu nap cua nguoi truoc, tai ho so tai khoan hien tai; khach da tu ghi thi giu nguyen*/
var auto2058=null,sess2058="";try{sess2058=localStorage.getItem("dhtl_session")||""}catch(e){}
function curSess2058(){try{return localStorage.getItem("dhtl_session")||""}catch(e){return ""}}
function clearAuto2058(){if(!form)return;filling=true;
 form.day.value="";form.month.value="";form.year.value="";
 Array.prototype.forEach.call(form.calendar,function(r){r.checked=(r.value==="solar");});
 if(form.leap)form.leap.checked=false;
 Array.prototype.forEach.call(form.gender,function(r){r.checked=false;});
 if(form.subject)Array.prototype.forEach.call(form.subject,function(r){r.checked=(r.value==="self");});
 if(form.subjectLabel)form.subjectLabel.value="";
 if(form.birthplace)form.birthplace.value="";
 if(form.tzOffset)form.tzOffset.value="7";
 if(form.hourExact)form.hourExact.value="";
 if(form.minuteExact)form.minuteExact.value="";
 form.hourChi.value="";
 if(form.viecCanNhac)form.viecCanNhac.value="";
 filling=false;clearLink();shareBox(false);if(staleNote)staleNote.hidden=true;out.style.display="";}
function loadBirth2058(){var token=curSess2058();sess2058=token;
 if(!token){var lb=null;try{lb=fromBirth(JSON.parse(localStorage.getItem("dhtl_birth")||"null"))}catch(e){}
  if(lb){auto2058="local";fillForm(lb);computeFrom(lb);}else{auto2058=null;computeFrom(null);}return;}
 fetch("https://api.lll.vn/agent/birth",{signal:(function(){var c=new AbortController();setTimeout(function(){c.abort();},10000);return c.signal;})()/*kiemKhach1338*/,headers:{Authorization:"Bearer "+token}})
  .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(curSess2058()!==token||userTouched1600)return;/*kiemKhach2058 kiemKhach1600: ho so ve muon lech phien hoac khach da tu ghi thi khong de len*/var bb=fromBirth(d&&d.birth);auto2058=bb?"server":null;fillForm(bb);computeFrom(bb)})
  .catch(function(){if(curSess2058()===token&&!userTouched1600)computeFrom(null);/*kiemKhach1600: loi tai ho so khong xoa la so khach vua lap*/});}
window.addEventListener("storage",function(e){if(!e||(e.key!=="dhtl_session"&&e.key!=="dhtl_birth"&&e.key!==null))return;/*kiemKhach2058*/
 var now=curSess2058();
 if(userTouched1600){sess2058=now;return;}
 if(auto2058==="prefill"||auto2058==="query"){sess2058=now;return;}
 clearAuto2058();auto2058=null;loadBirth2058();});
var b=fromPrefill();if(b)auto2058="prefill";
if(!b){b=fromQuery();if(b)auto2058="query";}
if(!b){try{b=fromBirth(JSON.parse(localStorage.getItem("dhtl_birth")||"null"))}catch(e){}if(b)auto2058="local";}
if(b){fillForm(b);computeFrom(b)}else loadBirth2058();
})();
