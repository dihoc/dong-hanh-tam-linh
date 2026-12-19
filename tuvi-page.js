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
"Tài Bạch":"Tiền đến từ việc đều đặn hơn là may rủi; con giữ quỹ dự phòng riêng.",
"Thiên Di":"Ra ngoài con gặp người và cơ hội mới, nhưng chọn lọc người đi cùng.",
"Phúc Đức":"Lòng yên thì việc sáng; con dành thời gian nghỉ và gần người thân.",
"Phu Thê":"Hôn nhân bền khi hai người nói rõ nhu cầu, nhường nhau lúc nóng.",
"Tử Tức":"Con cái và sáng tạo cần kiên nhẫn; đừng ép kết quả sớm.",
"Điền Trạch":"Nhà cửa hợp gây dựng dần, kiểm giấy tờ kỹ trước khi quyết.",
"Tật Ách":"Con chăm giấc ngủ và sức khoẻ đều đặn, mệt kéo dài thì gặp bác sĩ.",
"Phụ Mẫu":"Cha mẹ và người nâng đỡ là chỗ dựa; con hỏi han đều, đừng để xa cách.",
"Huynh Đệ":"Anh chị em, bạn ngang hàng giúp nhau khi rõ ràng tiền bạc từ đầu.",
"Nô Bộc":"Bạn bè, đồng nghiệp đông nhưng con chọn người đáng tin để gửi việc lớn."};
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
 return Math.max(3,Math.min(10,Math.round(base*10)/10));}
function label(sc){return sc>=7.5?"Thuận":sc>=6?"Khá thuận":sc>=4.8?"Bình hoà, cần chăm":"Cần lưu ý nhiều"}
function starLine(s){return esc(s.name)+(s.bright?" ("+s.bright+")":"")+(s.hoa?" · "+esc(s.hoa):"")}
function palaceText(pl,fc,ds){
 var parts=[];
 if(pl.mainStars.length)parts.push("Phần "+pl.plain+" của con có "+pl.mainStars.map(function(s){
  return s.name+" ("+(BRIGHT_WORD[s.bright]||"bình hoà")+(s.plain?", "+s.plain:"")+(s.hoa?", "+s.hoa:"")+")"}).join(" và ")+".");
 else parts.push("Phần "+pl.plain+" của con không có sao chính đứng riêng, nên thầy xem thêm phía đối diện là "+pl.oppositePalace.toLowerCase()+
  (pl.oppositeMain.length?" có "+pl.oppositeMain.join(", "):"")+". Điều này thường nghĩa là phần này chịu ảnh hưởng nhiều từ bên ngoài, con chủ động tạo nề nếp cho mình thì tốt hơn.");
 var good=pl.stars.filter(function(s){return["Lộc Tồn","Tả Phù","Hữu Bật","Thiên Khôi","Thiên Việt","Thiên Mã","Văn Xương","Văn Khúc","Long Trì","Phượng Các"].indexOf(s.name)>=0});
 var hard=pl.stars.filter(function(s){return s.kind==="hung"||s.kind==="khong"});
 if(good.length)parts.push("Điểm đỡ: "+good.map(function(s){return s.name+(s.plain?" ("+s.plain+")":"")}).join(", ")+".");
 if(hard.length)parts.push("Điểm cần chăm: "+hard.map(function(s){return s.name+(s.plain?" ("+s.plain+")":"")}).join(", ")+". Con đi chậm, rõ ràng, tránh quyết lúc nóng.");
 var tamHop=fc.palaces.filter(function(p){return p.chi%4===pl.chi%4&&p.name!==pl.name});
 parts.push("Phần này gắn chặt với "+tamHop.map(function(p){return p.name.toLowerCase()}).join(" và ")+
  ", đối diện là "+pl.oppositePalace.toLowerCase()+". Ba phần cùng nhóm thuận thì phần này được nâng theo, và ngược lại.");
 parts.push(ADVICE[pl.name]||"");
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
function toneClass(sc){return sc>=7.5?"lsGood":sc>=6?"lsFair":sc>=4.8?"lsMid":"lsBad"}
function gridHTML(ds){
 var fc=ds.fullChart,byChi={};fc.palaces.forEach(function(p){byChi[p.chi]=p});
 var dvAge={};fc.daiVans.forEach(function(d){dvAge[d.chi]=d.fromAge});
 var thanPl=fc.palaces.find(function(p){return p.isThan});
 var yy=(ds.pillars.raw.year.can%2===0?"Dương":"Âm")+(ds.profile.gender==="nam"?" Nam":ds.profile.gender==="nu"?" Nữ":"");
 var center="<div class=\"lsCenter\"><span class=\"lsZodiacBig\" aria-hidden=\"true\">"+CON_GIAP[ds.pillars.raw.year.chi]+"</span><b>LÁ SỐ CỦA CON</b>"+
  "<div>Sinh dương lịch "+esc(ds.profile.dob)+" · âm lịch "+ds.lunarBirth.day+"/"+ds.lunarBirth.month+"/"+ds.lunarBirth.year+(ds.lunarBirth.leap?" nhuận":"")+"</div>"+
  "<div>Giờ "+CHI[ds.profile.hourChi-1]+" · "+yy+" · năm "+esc(ds.pillars.year)+"</div>"+
  "<div>Bản mệnh: <b>"+esc(B.napAmName(ds.pillars.raw.year))+"</b></div>"+
  "<div>Cục: <b>"+esc(B.CUC_NAME[ds.chart.cucEl])+"</b> · Thân cư "+esc(thanPl?thanPl.name:"")+"</div>"+
  "<div>Chủ Mệnh "+esc(B.CHU_MENH[ds.chart.menhChi])+" · Chủ Thân "+esc(B.CHU_THAN[ds.pillars.raw.year.chi])+"</div>"+
  "<div>Năm xem "+fc.luuNien.lunarYear+" · tuổi âm "+ds.chart.lunarAge+"</div></div>";
 function cell(chi){
  var pl=byChi[chi];if(!pl)return "<div class=\"lsCell\"></div>";
  var sc=score(pl,fc,ds.chart.menhChi),tone=toneClass(sc);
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
  return "<button type=\"button\" class=\"lsCell "+tone+(pl.name==="Mệnh"?" lsMenh":"")+(pl.isThan?" lsThan":"")+"\" style=\"--el:"+(EL_COLOR[B.CHI_EL[chi]]||"#8a6d1f")+"\" data-palace=\""+esc(pl.name)+"\" aria-label=\"Xem cung "+esc(pl.name)+", "+label(sc)+", chạm để đọc luận chi tiết\">"+
   "<span class=\"lsHead\"><span class=\"lsZodiac\" aria-hidden=\"true\">"+CON_GIAP[chi]+"</span><span class=\"lsCanChi\">"+CAN[pl.can]+" "+pl.chiName+"</span>"+
   (dvAge[chi]!=null?"<span class=\"lsDv\" title=\"Tuổi bắt đầu giai đoạn mười năm\">"+dvAge[chi]+"</span>":"")+"</span>"+
   "<span class=\"lsPalace\">"+esc(pl.name.toUpperCase())+(pl.isThan?" <i>THÂN</i>":"")+
   "<span class=\"lsTone\">"+(sc>=6?"Thuận":sc>=4.8?"Bình hoà":"Lưu ý")+"</span></span>"+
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
function renderAll(ds){
 var fc=ds.fullChart,menhChi=ds.chart.menhChi;
 var scored={};fc.palaces.forEach(function(p){scored[p.name]=score(p,fc,menhChi)});
 var thanPl=fc.palaces.find(function(p){return p.isThan});
 var sorted=fc.palaces.slice().sort(function(a,b){return scored[b.name]-scored[a.name]});
 var html="<p>Âm lịch của con: <b>"+ds.lunarBirth.day+"/"+ds.lunarBirth.month+"/"+ds.lunarBirth.year+
  (ds.lunarBirth.leap?" nhuận":"")+"</b>, giờ "+CHI[ds.profile.hourChi-1]+". Thầy lập lá số dựa đúng nền này, luận bằng lời thường.</p>";
 if(ds.lunarBirth.leap){var effM=ds.lunarBirth.month+(ds.lunarBirth.day>15?1:0);if(effM>12)effM-=12;
  html+="<p>Con sinh tháng "+ds.lunarBirth.month+" nhuận. Lá số chỉ có mười hai tháng nên thầy tính rõ: ngày 1 đến 15 tháng nhuận an sao theo tháng "+ds.lunarBirth.month+", từ ngày 16 an theo tháng kế tiếp. Con sinh ngày "+ds.lunarBirth.day+" nên lá số này an theo tháng "+effM+".</p>";}
 html+=gridHTML(ds);
 html+="<nav class=\"lsToc\" aria-label=\"Mục lục lá số\"><b>Mục lục:</b> "+
  ["Tổng quan"].concat(ORDER).concat(["Lời khuyên","Đại vận từng 10 năm","Vận năm nay và 12 tháng","Phụ lục thống kê cung"])
  .map(function(t){return "<a href=\"#ls-"+slug(t)+"\">"+t+"</a>"}).join(" · ")+"</nav>";
 html+="<section id=\"ls-tong-quan\"><h3>Tổng quan</h3><p>Phần thuận nhất của con là <b>"+
  sorted.slice(0,3).map(function(p){return p.name.toLowerCase()+" ("+scored[p.name]+"/10)"}).join(", ")+
  "</b>. Phần cần chăm hơn là <b>"+sorted.slice(-3).reverse().map(function(p){return p.name.toLowerCase()+" ("+scored[p.name]+"/10)"}).join(", ")+
  "</b>. Điểm chỉ để con biết chỗ nào nên dựa, chỗ nào nên chậm lại, không phải phán quyết về đời con.</p></section>";
 ORDER.forEach(function(name){
  var pl=name==="Thân"?thanPl:fc.palaces.find(function(p){return p.name===name});
  if(!pl)return;
  var txt=(name==="Thân"&&pl.name==="Mệnh")?("Thân của con cư ngay cung Mệnh, nên sao trong cung đã luận ở phần Mệnh phía trên, thầy không lặp lại. Phần Thân nói về cách con tự tay gây dựng về sau: con dựa vào chính nền Mệnh của mình, đi từng bước vững, càng về sau càng tự quyết được nhiều hơn. "+(ADVICE["Thân"]||"")):palaceText(pl,fc,ds);html+="<section id=\"ls-"+slug(name)+"\"><h3>"+name+(name==="Thân"?" (cư "+pl.name+")":"")+    " — "+scored[pl.name]+"/10, "+label(scored[pl.name])+"</h3><p>"+esc(txt)+"</p></section>";});
 html+="<section id=\"ls-loi-khuyen\"><h3>Lời khuyên của thầy</h3><p>Con dựa vào phần thuận để đi, chăm phần yếu bằng thói quen nhỏ đều đặn. Lá số là nền để cân nhắc, không thay con quyết định. Việc cụ thể trước mắt, con quay lại trò chuyện, thầy đối chiếu nền này rồi xem việc nhỏ cho con.</p></section>";
 html+="<section id=\"ls-dai-van-tung-10-nam\"><h3>Đại vận từng 10 năm</h3><p>Thầy liệt kê đủ mười hai chặng để tuổi nào của con cũng có chặng tương ứng. Mốc tuổi cuối trong danh sách không phải tuổi thọ của con đâu nhé.</p><ul>"+
  fc.daiVans.map(function(d){return "<li><b>Tuổi "+d.fromAge+"–"+d.toAge+"</b>: nổi bật là "+esc(d.plain)+
   (d.mainStars.length?", với "+esc(d.mainStars.join(", ")):"")+".</li>"}).join("")+"</ul></section>";
 var mo=ds.lunarBirth.month+(ds.lunarBirth.leap&&ds.lunarBirth.day>15?1:0);if(mo>12)mo-=12;
 var dauQuan=((fc.luuNien.chiName?CHI.indexOf(fc.luuNien.chiName):0)-(mo-1)+(ds.profile.hourChi-1))%12;
 dauQuan=((dauQuan%12)+12)%12;
 html+="<section id=\"ls-van-nam-nay-va-12-thang\"><h3>Vận năm nay và 12 tháng</h3><p><b>Năm "+fc.luuNien.lunarYear+
  "</b>: nổi bật là "+esc(fc.luuNien.plain)+".</p><ul>"+
  Array.from({length:12},function(_,i){
   var chi=(dauQuan+i)%12,pl=fc.palaces.find(function(p){return p.chi===chi});
   return "<li>Tháng "+(i+1)+" âm: nổi bật là "+esc(pl?pl.plain:"")+
    (pl&&pl.mainStars.length?", với "+esc(pl.mainStars.map(function(s){return s.name}).join(", ")):"")+".</li>"}).join("")+"</ul></section>";
 html+="<details id=\"ls-phu-luc-thong-ke-cung\"><summary>Phụ lục thống kê cung (chạm để mở)</summary><ul>"+
  fc.palaces.map(function(p){return "<li><b>"+p.name+"</b> ("+CAN[p.can]+" "+p.chiName+"): "+
   (p.mainStars.length?p.mainStars.map(starLine).join(", "):"vô chính diệu")+" · điểm "+scored[p.name]+"/10</li>"}).join("")+
  "</ul><p><b>Vì sao có điểm này?</b> Điểm mỗi cung là điểm tham khảo thầy tự đặt trọng số: sao chính rất sáng (M) 9, sáng (V) 8, khá sáng (Đ) 6,5, bình hoà (B) 5,5, mờ (H) 3,5; Hoá Lộc, Hoá Quyền, Hoá Khoa cộng 0,7, Hoá Kỵ trừ 1,2, vài sao đỡ cộng 0,4, Tuần Không và Triệt Không trừ 0,5, sao xấu trừ 0,25; cung không có sao chính lấy cung đối diện trừ 1,2. Điểm giới hạn từ 3 đến 10, không phải xác suất và không phải phán quyết về đời con.</p><p>Con đọc để cân nhắc thôi nhé, thầy không nói chắc điều gì sẽ xảy ra.</p></details>";
 out.innerHTML=html;
 out.querySelectorAll(".lsCell[data-palace]").forEach(function(btn){
  btn.addEventListener("click",function(){
   var pl=fc.palaces.find(function(p){return p.name===btn.getAttribute("data-palace")});
   var z=document.getElementById("lsZoom");if(!pl||!z)return;
   z.hidden=false;
   z.innerHTML="<h3>"+CON_GIAP[pl.chi]+" "+pl.name+" ("+CAN[pl.can]+" "+pl.chiName+") — "+scored[pl.name]+"/10, "+label(scored[pl.name])+"</h3><p>"+
    esc(palaceText(pl,fc,ds))+"</p><p><b>Sao trong cung:</b> "+
    pl.stars.map(function(s){return esc(s.name)+(s.bright?" ("+s.bright+")":"")+(s.hoa?" · "+esc(s.hoa):"")}).join(", ")+"</p>";
   z.scrollIntoView({behavior:"smooth",block:"nearest"});});});}
function lunarToSolar(d,m,y,leap){var base=new Date(y-1,11,1);
 for(var i=0;i<500;i++){var t=new Date(base.getTime()+i*864e5);
  var l=solarToLunar(t.getDate(),t.getMonth()+1,t.getFullYear());
  if(l.day===d&&l.month===m&&l.year===y&&!!l.leap===!!leap)return{d:t.getDate(),mo:t.getMonth()+1,y:t.getFullYear()}}
 return null}
function computeFrom(b){
 if(!b||!b.day){out.innerHTML="<p>Con điền ngày tháng năm sinh ở trên, thầy lập lá số ngay. Chưa nhớ giờ sinh cũng không sao, thầy sẽ hỏi thêm vài điều con nhớ được để tìm giờ gần đúng nhất cho con.</p>";return}
 if(b.hourChi==null){
  var cand=b.candidates&&b.candidates.length?b.candidates.join(", "):"chưa rõ buổi";
  out.innerHTML="<p>Con sinh ngày "+b.day+"/"+b.month+"/"+b.year+", giờ sinh thầy đang cân nhắc giữa: <b>"+esc(cand)+
   "</b>. Chưa rõ giờ sinh thì thầy chưa lập lá số, vì sai giờ là sai cả lá số. Con hỏi lại người có mặt lúc con sinh giúp thầy. Hoặc con quay lại trò chuyện, kể thầy nghe lúc con sinh trời sáng hay tối, gần bữa cơm nào, để thầy tìm giờ gần đúng nhất cho con.</p>";return}
 if(!Number.isInteger(b.day)||!Number.isInteger(b.month)||!Number.isInteger(b.year)||b.day<1||b.day>31||b.month<1||b.month>12||b.year<1900||b.year>new Date().getFullYear()){out.innerHTML="<p>Ngày tháng năm sinh con cho thầy chưa đúng, con kiểm lại giúp thầy nhé.</p>";return}
 if(b.gender!=="nam"&&b.gender!=="nu"){out.innerHTML="<p>Con chọn giúp thầy Nam hay Nữ ở trên nhé, vì lá số nam và nữ đi khác nhau. Thầy chưa lập lá số khi chưa rõ điều này.</p>";return}
 var sol=b.calendar==="lunar"?lunarToSolar(b.day,b.month,b.year,b.leap):{d:b.day,mo:b.month,y:b.year};
 if(!sol){var msg="Ngày âm con cho thầy chưa khớp lịch, con kiểm lại giúp thầy nhé.";if(b.leap){var mx=0;for(var i=0;i<500;i++){var t=new Date(b.year-1,11,1);t=new Date(t.getTime()+i*864e5);var l=solarToLunar(t.getDate(),t.getMonth()+1,t.getFullYear());if(l.year===b.year&&l.month===b.month&&l.leap&&l.day>mx)mx=l.day;}msg=mx?("Tháng "+b.month+" nhuận năm "+b.year+" chỉ có "+mx+" ngày con ạ, con kiểm lại ngày sinh giúp thầy nhé."):("Năm "+b.year+" không có tháng "+b.month+" nhuận con ạ, con kiểm lại giúp thầy nhé.");}out.innerHTML="<p>"+msg+"</p>";return}
 var chk=new Date(sol.y,sol.mo-1,sol.d);
 if(chk.getDate()!==sol.d||chk.getMonth()!==sol.mo-1||chk.getFullYear()!==sol.y||chk>new Date()){out.innerHTML="<p>Ngày sinh "+b.day+"/"+b.month+"/"+b.year+" không có trên lịch, con kiểm lại giúp thầy nhé. Thầy chưa lập lá số từ ngày chưa đúng.</p>";return}
 var eff=new Date(sol.y,sol.mo-1,sol.d);
 if(b.hourChi===1&&b.hour!=null&&b.hour>=23)eff=new Date(eff.getTime()+864e5);
 var dob=("0"+eff.getDate()).slice(-2)+"/"+("0"+(eff.getMonth()+1)).slice(-2)+"/"+eff.getFullYear();
 var ds=B.compute({dob:dob,hourChi:b.hourChi,gender:b.gender});
 if(!ds||!ds.fullChart){out.innerHTML="<p>Thầy chưa lập được lá số từ dữ kiện này, con kiểm lại ngày giờ giúp thầy nhé.</p>";return}
 renderAll(ds);}
/* Form */
var form=document.getElementById("lsForm");
function fillForm(b){
 if(!b||!form)return;
 form.day.value=b.day||"";form.month.value=b.month||"";form.year.value=b.year||"";
 Array.prototype.forEach.call(form.calendar,function(r){r.checked=(r.value===(b.calendar||"solar"));});if(form.leap)form.leap.checked=!!b.leap&&b.calendar==="lunar";Array.prototype.forEach.call(form.calendar,function(r){if(r.checked)r.dispatchEvent(new Event("change"));});Array.prototype.forEach.call(form.gender,function(r){r.checked=(r.value===b.gender);});
 form.hourChi.value=b.hourChi==null?"":String(b.hourChi);}
function fromBirth(b){if(!b||!b.day)return null;
 return{day:+b.day,month:+b.month,year:+b.year,
  hour:(b.hour==null||b.hour==="")?null:+b.hour,
  hourChi:(b.hour==null||b.hour==="")?null:Math.floor(((+b.hour+1)%24)/2)+1,
  gender:b.gender||null,calendar:b.calendar||"solar",leap:!!b.leap,candidates:b.candidates||[]}}
function fromQuery(){if(!q.get("ngay"))return null;
 var hour=q.get("gio")===""||q.get("gio")==null?null:+q.get("gio");
 return{day:+q.get("ngay"),month:+q.get("thang"),year:+q.get("nam"),hour:hour,
  hourChi:hour==null?null:Math.floor(((hour+1)%24)/2)+1,
  gender:q.get("gioitinh")||null,calendar:q.get("lich")||"solar",leap:q.get("nhuan")==="1",candidates:[]}}
if(form){
 var sel=form.hourChi;
 sel.innerHTML="<option value=\"\">Con không nhớ giờ</option>"+CHI.map(function(c,i){
  return "<option value=\""+(i+1)+"\">Giờ "+c+" ("+HOUR_RANGES[i]+")</option>"}).join("");
 form.addEventListener("submit",function(e){e.preventDefault();
  computeFrom({day:+form.day.value,month:+form.month.value,year:+form.year.value,
   calendar:form.calendar.value,gender:form.gender.value||null,
   hourChi:form.hourChi.value?+form.hourChi.value:null,hour:null,leap:!!(form.leap&&form.leap.checked),candidates:[]});
  var giam=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  out.scrollIntoView({behavior:giam?"auto":"smooth",block:"start"});});}
var b=fromQuery();
if(!b){try{b=fromBirth(JSON.parse(localStorage.getItem("dhtl_birth")||"null"))}catch(e){}}
if(b){fillForm(b);computeFrom(b)}
else{var token="";try{token=localStorage.getItem("dhtl_session")||""}catch(e){}
 if(token)fetch("https://api.lll.vn/agent/birth",{headers:{Authorization:"Bearer "+token}})
  .then(function(r){return r.json()}).then(function(d){var bb=fromBirth(d.birth);fillForm(bb);computeFrom(bb)})
  .catch(function(){computeFrom(null)});
 else computeFrom(null)}
})();
