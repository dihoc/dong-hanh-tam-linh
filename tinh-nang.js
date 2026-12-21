
/*dot12-1815: luan tai cho 5 tinh nang, loi thuong con-thay*/
(function(){
"use strict";
var CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
var CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
var MENH=["Kim","Thủy","Hỏa","Thổ","Mộc"];
function canChiNam(y){return CAN[(y+6)%10]+" "+CHI[(y+8)%12];}
function menhNam(y){var c=(y+6)%10,ch=(y+8)%12;var a=[1,1,2,2,3,3,4,4,5,5][c];var b=[0,0,1,1,2,2,0,0,1,1,2,2][ch]/*kiemKhach1837*/;var s=a+b;while(s>5)s-=5;return MENH[s-1];}
function tuoiMu(y){return 2027-y+1;}
var SAO=["La Hầu","Thổ Tú","Thủy Diệu","Thái Bạch","Thái Dương","Vân Hán","Kế Đô","Thái Âm","Mộc Đức"];
function saoHan(y,nam){var t=nam-y+1;return SAO[(t-10)%9<0?(t-10)%9+9:(t-10)%9];}
function kimLau(t){var r=t%9;return r===1||r===3||r===6||r===8;}
var TAMTAI={"Thân":[2025,2026,2027],"Tý":[2025,2026,2027],"Thìn":[2025,2026,2027],"Dần":[2028,2029,2030],"Ngọ":[2028,2029,2030],"Tuất":[2028,2029,2030],"Hợi":[2022,2023,2024],"Mão":[2022,2023,2024],"Mùi":[2022,2023,2024],"Tỵ":[2019,2020,2021],"Dậu":[2019,2020,2021],"Sửu":[2019,2020,2021]};
function tamTai(y,nam){var chi=CHI[(y+8)%12];return (TAMTAI[chi]||[]).indexOf(nam)>=0;}
/*lich am Ho Ngoc Duc rut gon, mui gio +7*/
function jd(d,m,y){var a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045;}
function newMoon(k){var T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180;var J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;var M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3;var Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3;var F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;var C=(0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*M*dr)-0.4068*Math.sin(Mp*dr)+0.0161*Math.sin(2*Mp*dr)-0.0004*Math.sin(3*Mp*dr)+0.0104*Math.sin(2*F*dr)-0.0051*Math.sin((M+Mp)*dr)-0.0074*Math.sin((M-Mp)*dr)+0.0004*Math.sin((2*F+M)*dr)-0.0004*Math.sin((2*F-M)*dr)-0.0006*Math.sin((2*F+Mp)*dr)+0.0010*Math.sin((2*F-Mp)*dr)+0.0005*Math.sin((2*Mp+M)*dr);var dt=(T<-11)?0.001+(0.000839*T)+(0.0002261*T2)-(0.00000845*T3)-(0.000000081*T*T3):-0.000278+(0.000265*T)+(0.000262*T2);return Math.floor(J+C-dt+0.5+7/24);}
function sunLong(jdn){var T=(jdn-2451545.5)/36525,T2=T*T,dr=Math.PI/180;var M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T2*T;var L0=280.46645+36000.76983*T+0.0003032*T2;var DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(M*dr)+(0.019993-0.000101*T)*Math.sin(2*M*dr)+0.000290*Math.sin(3*M*dr);var L=(L0+DL)*dr;L=L-Math.PI*2*Math.floor(L/(Math.PI*2));return Math.floor(L/Math.PI*6);}
function lunarMonth11(y){var off=jd(31,12,y)-2415021;var k=Math.floor(off/29.530588853);var nm=newMoon(k);if(sunLong(nm)>=9)nm=newMoon(k-1);return nm;}
function leapOffset(a11){var k=Math.floor((a11-2415021.076998695)/29.530588853+0.5);var i=1,arc=sunLong(newMoon(k+i));do{var last=arc;i++;arc=sunLong(newMoon(k+i));}while(arc!==last&&i<14);return i-1;}
function solar2lunar(dd,mm,yy){var day=jd(dd,mm,yy);var k=Math.floor((day-2415021.076998695)/29.530588853);var monthStart=newMoon(k+1);if(monthStart>day)monthStart=newMoon(k);var a11=lunarMonth11(yy),b11=a11,lyear;if(a11>=monthStart){lyear=yy;a11=lunarMonth11(yy-1);}else{lyear=yy+1;b11=lunarMonth11(yy+1);}var lunarDay=day-monthStart+1;var diff=Math.floor((monthStart-a11)/29);var leap=false,lunarMonth=diff+11;if(b11-a11>365){var lo=leapOffset(a11);if(diff>=lo){lunarMonth=diff+10;if(diff===lo)leap=true;}}if(lunarMonth>12)lunarMonth-=12;if(lunarMonth>=11&&diff<4)lyear-=1;return{d:lunarDay,m:lunarMonth,y:lyear,leap:leap};}
var GIO=[["Tý","23–1"],["Sửu","1–3"],["Dần","3–5"],["Mão","5–7"],["Thìn","7–9"],["Tỵ","9–11"],["Ngọ","11–13"],["Mùi","13–15"],["Thân","15–17"],["Dậu","17–19"],["Tuất","19–21"],["Hợi","21–23"]];
var HOANGDAO={0:[0,1,3,6,8,9],1:[2,3,5,8,10,11],2:[0,2,4,5,7,10],3:[1,2,4,7,9,10],4:[0,3,4,6,8,11],5:[1,4,6,7,9,10]};
function gioDep(day){var chi=((day+1)%12+12)%12;var list=HOANGDAO[chi%6];return list.map(function(i){return "giờ "+GIO[i][0]+" ("+GIO[i][1]+" giờ)";}).join(", ");}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function khung(mo,than){return "<p>Thầy vuốt chòm râu bạc, trầm ngâm một lúc rồi nói cùng con.</p><p>"+mo+"</p>"+than+"<p>Thầy dặn riêng con: lời này để con tham khảo và đối chiếu với đời thật của con, không thay con quyết định.</p><p>Thầy cầu chúc con vững lòng, mọi việc qua đi nhẹ nhàng. Thầy hỏi con: điều nào trong lời này chạm đúng chuyện của con nhất?</p>";}
function show(id,html){var el=document.getElementById(id);el.innerHTML=html;el.hidden=false;el.dataset.done="1";delete el.dataset.err;el.scrollIntoView({behavior:"smooth",block:"start"});}function showErr(html,oSai){var el=document.getElementById("kq");/*kiemKhach0945*/var o=oSai?document.getElementById(oSai):document.querySelector('input[name="cam"]');if(o){o.style.outline="3px solid #B3261E";o.setAttribute("aria-invalid","true");o.scrollIntoView({behavior:"smooth",block:"center"});}el.innerHTML='<p style="color:#B3261E;font-weight:700">'+html+"</p>";el.hidden=false;el.dataset.err="1";delete el.dataset.done;el.scrollIntoView({behavior:"smooth",block:"start"});}/*kiemKhach2235*/
function namSinh(id){var raw=String(document.getElementById(id).value||"").trim();if(!/^\d{4}$/.test(raw))return 0;var v=parseInt(raw,10);return(v>=1920&&v<=new Date().getFullYear())?v:0;}/*kiemKhach0635: khong luan nam sinh tuong lai, khong nhan nam thap phan*/
window.dot12={
van2027:function(){var y=namSinh("ns");if(!y){showErr("Con ghi năm sinh từ 1920 đến năm nay giúp thầy nhé. Năm sinh ở tương lai thầy chưa xem được.","ns");return;}if(y>2009){show("kq","<p>Năm sinh này là của bé. Thầy xem cho bé ở mục <a href=\"tu-vi-cho-con.html\">Hiểu con của con</a>, con sang đó ghi tên bé giúp thầy nhé.</p>");return;}/*kiemKhach1837*/
 var t=tuoiMu(y),sao=saoHan(y,2027),kl=kimLau(t),tt=tamTai(y,2027);
 var than="<h2>Năm 2027 của con</h2><p>Con tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". Năm 2027 con "+t+" tuổi mụ, sao chiếu mệnh là "+sao+".</p>"
 +(kl?"<p>Năm này con phạm Kim Lâu. Việc cưới hỏi, dựng nhà, con nên cân nhắc kỹ, hoặc mượn tuổi, hoặc chờ năm khác thong thả hơn.</p>":"<p>Năm này con không phạm Kim Lâu. Việc lớn trong nhà con tính được, miễn là chuẩn bị kỹ tiền bạc và giấy tờ.</p>")
 +(tt?"<p>Năm 2027 nằm trong ba năm Tam Tai của tuổi con. Thầy khuyên con giữ nhịp chắc: không vội mở rộng, không cho vay lớn, đi lại cẩn thận, giữ sức khỏe đều.</p>":"<p>Năm 2027 con không vướng Tam Tai. Con cứ tiến từng bước chắc, việc nào đã rõ căn cứ thì làm, việc nào còn mờ thì chờ thêm dấu hiệu.</p>")
 +"<p>Mốc thầy gợi ý: ba tháng đầu năm giữ tiền và giữ sức, giữa năm xem lại việc đang dở, cuối năm mới tính việc lớn tiếp theo. Nếu giữa năm việc của con thuận hẳn, lời này coi như nhẹ đi một nửa.</p>";
 show("kq",khung("Năm mới sắp tới, con muốn biết trước đường đi để lòng đỡ chông chênh, thầy hiểu.",than));},
choCon:function(){var y=namSinh("ns");if(!y||y<2010){showErr("Con ghi năm sinh của bé từ 2010 đến năm nay giúp thầy nhé. Bé chưa sinh thầy chưa xem được.","ns");return;}
 var ten=document.getElementById("ten").value.trim()||"Bé";/*kiemKhach1918*/
 var khi={"Kim":"rõ ràng, thích quy củ, hợp việc tỉ mỉ","Thủy":"nhạy cảm, giàu tưởng tượng, học qua nghe và kể chuyện","Hỏa":"nhanh nhẹn, nhiệt tình, cần vận động để xả năng lượng","Thổ":"chậm chắc, bền bỉ, học tốt khi có nếp đều","Mộc":"ham khám phá, thương người, học qua trải nghiệm thật"}[menhNam(y)];
 var than="<h2>Về "+esc(ten)+"</h2><p>"+esc(ten)+" tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". Khí chất nổi bật của bé là "+khi+".</p>"
 +"<p>Về học hành: bé học tốt nhất khi được khen đúng việc cụ thể và có giờ giấc đều. Đem bé so với trẻ khác chỉ làm bé khép lại.<!--kiemKhach0036--></p>"
 +"<p>Về nuôi dạy: thầy chỉ nói khí chất và cách đồng hành, không nói chuyện tình cảm hay tiền bạc của trẻ. Con cho bé ngủ đủ, chơi ngoài trời, và giữ lời hứa với bé.</p>"
 +"<p>Mốc gần: trong một tháng tới, con chọn một thói quen nhỏ làm cùng bé mỗi ngày, rồi nhìn xem bé thay đổi ra sao.</p>";
 show("kq",khung("Làm cha mẹ, ai cũng muốn hiểu bé sớm để thương cho đúng cách.",than));},
homNay:function(){var y=namSinh("ns");var raw=document.getElementById("ns").value.trim();if(raw&&!y){showErr("Năm sinh con ghi chưa đúng. Con ghi năm từ 1920 đến năm nay, hoặc để trống cũng xem được nhé.","ns");return;}/*kiemKhach1837*/var now=new Date();var am=solar2lunar(now.getDate(),now.getMonth()+1,now.getFullYear());
 var day=jd(now.getDate(),now.getMonth()+1,now.getFullYear());
 var nen=["gặp người thân, nói lời hòa nhã","làm việc giấy tờ đã chuẩn bị kỹ","dọn dẹp góc làm việc, bỏ thứ không dùng","học một điều nhỏ, đọc vài trang sách","đi bộ nhẹ, ngủ sớm hơn thường lệ"];
 var kieng=["quyết việc lớn khi đang nóng giận","cho vay tiền chưa rõ căn cứ","nói lời nặng với người trong nhà","thức khuya kéo dài nhiều đêm"];
 var i=Math.abs(day)%nen.length,j=Math.abs(day+2)%kieng.length;
 var than="<h2>Hôm nay của con</h2><p>Hôm nay ngày "+now.getDate()+"/"+(now.getMonth()+1)+"/"+now.getFullYear()+", tức ngày "+am.d+" tháng "+am.m+(am.leap?" nhuận":"")+" âm lịch.</p>"
 +"<p>Giờ đẹp trong ngày: "+gioDep(day)+". Việc quan trọng con xếp vào các giờ này thì lòng yên hơn.</p>"
 +(y?"<p>Con tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". </p>":"")
 +"<p>Việc nên làm hôm nay: "+nen[i]+". Việc nên kiêng: "+kieng[j]+".</p>"
 +"<p>Cuối ngày con tự hỏi: hôm nay con đã làm được điều nên làm chưa. Chỉ một điều nhỏ thôi cũng đủ.</p>";
 show("kq",khung(y?("Con tuổi "+canChiNam(y)+", hôm nay thầy xem riêng nhịp ngày cho tuổi của con."):"Mỗi sáng mở mắt, con muốn biết hôm nay nên đi hướng nào cho nhẹ lòng.",than));/*kiemKhach0945*/},
ungNghiem:function(){var y=namSinh("ns");if(!y){showErr("Con ghi năm sinh từ 1920 đến năm nay giúp thầy nhé.","ns");return;}
 var nam=[y+18,y+25,y+32,y+40].filter(function(n){return n<2027;});if(!nam.length){show("kq","<p>Con còn trẻ, chưa tới năm mốc đầu tiên để đối chiếu. Thầy hẹn con khi qua tuổi mười tám, lúc đó lời đối chiếu mới có đời thật để so.</p>");return;}/*kiemKhach1837*/
 var html="<h2>Đối chiếu những năm đã sống</h2><p>Thầy nêu nhận định cho từng năm mốc. Con bấm Đúng hoặc Chưa đúng theo đời thật của con. Thầy giữ kết quả trên máy của con để lần sau luận sát hơn.</p>";
 var daCham={};try{daCham=JSON.parse(localStorage.getItem("dhtl_ung_nghiem")||"{}");}catch(e){}/*kiemKhach2235*/
 nam.forEach(function(n){var t=n-y+1;var dau=kimLau(t)?({19:"năm này việc nhà và tiền bạc của con dễ vướng nhau, khoản nào lớn cũng phải tính kỹ",26:"năm này chuyện nhà cửa, cưới hỏi hoặc một khoản tiền lớn dễ làm con phải cân nhắc lâu",33:"năm này gánh nhà và tiền bạc dễ dồn một lúc, con phải tính kỹ trước khi cam kết khoản lớn",41:"năm này việc nhà, sức khỏe người thân hoặc tiền bạc dễ cần con đứng ra lo, phải tính kỹ"}[t]||"năm này dễ vướng việc nhà cửa, cưới hỏi hoặc tiền bạc phải tính kỹ"):(tamTai(y,n)?"năm này dễ có biến động, đổi việc, đổi chỗ ở hoặc hao tốn bất ngờ":"năm này nhịp sống tương đối đều, có việc mới mở ra");/*kiemKhach0537*/
  var moc={19:"Năm con bước ra khỏi vòng tay nhà, thầy thấy dấu đổi chỗ ở, đổi việc học hoặc lần đầu tự lo tiền bạc.",26:"Năm con dựng nền nghề nghiệp, thầy thấy dấu một quyết định việc làm để lại hệ quả nhiều năm sau.",33:"Năm con gánh việc nhà và việc ngoài cùng lúc, thầy thấy dấu một khoản chi lớn hoặc một lần đổi hướng công việc.",41:"Năm con nhìn lại đường đã đi, thầy thấy dấu sức khỏe hoặc cha mẹ nhắc con chậm lại và sắp xếp lại."}[t]||"Năm này thầy thấy một dấu đổi hướng rõ trong đời con.";/*kiemKhach1918*/
  var chon=daCham[y+":"+n],/*kiemKhach2320: dau gan theo nam sinh, doi nam sinh khong lan dau tuoi khac*/st1=chon===1?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"',st0=chon===0?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"';
  html+='<div class="card"><p><strong>Năm '+n+'</strong> (con '+t+' tuổi mụ, sao '+saoHan(y,n)+'): thầy thấy '+dau+'. '+moc+'</p><p><button type="button" class="btn2"'+st1+' onclick="dot12.cham('+y+','+n+',1,this)">Đúng với đời con · Không trừ điểm</button> <button type="button" class="btn2"'+st0+' onclick="dot12.cham('+y+','+n+',0,this)">Chưa đúng · Không trừ điểm</button></p><p class="cham" aria-live="polite">'+(chon===1?"Thầy đã ghi nhận: năm "+n+" đúng với đời con.":chon===0?"Thầy đã ghi nhận: năm "+n+" chưa đúng, thầy sẽ luận thận trọng hơn.":"")+'</p></div>';});/*kiemKhach2235*/
 show("kq",khung("Lời luận chỉ đáng tin khi đối chiếu được với đời thật đã sống của con.",html));},
cham:function(y,n,dung,btn){try{var k="dhtl_ung_nghiem";var o=JSON.parse(localStorage.getItem(k)||"{}");o[y+":"+n]=dung;localStorage.setItem(k,JSON.stringify(o));/*kiemKhach2320*/
 var khoa=Object.keys(o).filter(function(x){return x.indexOf(y+":")===0;});var tong=khoa.length,dc=khoa.filter(function(x){return o[x];}).length;
 var bs=btn.closest(".card").querySelectorAll(".btn2");bs.forEach(function(b){b.style.outline="";b.style.background="";b.style.color="";b.setAttribute("aria-pressed","false");});btn.style.outline="3px solid #A33E22";btn.style.background="#A33E22";btn.style.color="#fff";/*kiemKhach2235*/btn.setAttribute("aria-pressed","true");/*kiemKhach1837*/btn.closest(".card").querySelector(".cham").textContent=(dung?"Thầy ghi nhận: năm "+n+" đúng với đời con.":"Thầy ghi nhận: năm "+n+" chưa đúng, thầy sẽ luận thận trọng hơn.")+" Đến nay con đã đối chiếu "+tong+" năm, đúng "+dc+" năm.";}catch(e){}},
checkin:function(){var m=document.querySelector('input[name="cam"]:checked');if(!m){showErr("Con chọn cảm xúc lúc này giúp thầy nhé.");return;}
 var lichSu="";try{var k="dhtl_checkin";var a=JSON.parse(localStorage.getItem(k)||"[]");var hom=new Date();var homStr=hom.getFullYear()+"-"+String(hom.getMonth()+1).padStart(2,"0")+"-"+String(hom.getDate()).padStart(2,"0");a=a.filter(function(x){return x.d!==homStr;});var ghiChu=(document.getElementById("ghiChu")||{}).value||"";a.push({d:homStr,m:m.value,n:ghiChu.trim().slice(0,200)});/*kiemKhach2235*/a=a.slice(-90);localStorage.setItem(k,JSON.stringify(a));var tenCam={vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};lichSu="<p style=\"color:#173831;font-weight:600\">Những ngày gần đây của con: "+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||x.m)+(x.n?" — "+esc(x.n):"");}).join(" · ")+".</p><p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">Xoá ghi chép trên máy này</button></p>";/*kiemKhach2235*/}catch(e){}/*kiemKhach1837*/
 var loi={"vui":"Lòng con đang sáng. Con giữ niềm vui này bằng một việc tốt nhỏ cho người bên cạnh.","buon":"Thầy nghe nỗi buồn của con. Con không cần gồng lên ngay, cứ thở chậm cùng thầy ba vòng.","lo":"Nỗi lo thường lớn hơn việc thật. Con viết ra điều lo nhất, rồi chỉ xử lý bước nhỏ đầu tiên.","met":"Con mệt rồi. Hôm nay con cho mình nghỉ sớm, việc chưa xong để mai tính tiếp.","yen":"Lòng con đang yên, quý lắm. Con giữ nhịp này và ngủ đủ giấc nhé."}[m.value];
 show("kq",khung("Con dừng lại nhìn vào lòng mình, đó đã là một bước thương mình rồi.","<p>"+loi+"</p>"+lichSu+"<p>Bây giờ con thở cùng thầy: hít vào bốn nhịp, giữ hai nhịp, thở ra sáu nhịp. Làm ba vòng, vai thả lỏng.</p><p><button type=\"button\" class=\"btn\" onclick=\"dot12.tho(this)\">Thở cùng thầy ba vòng · 36 giây</button></p><p id=\"tho\" aria-live=\"polite\"></p>"));},
xoaCheckin:function(btn){if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent="Con chắc chưa? Bấm lại để xoá hẳn";setTimeout(function(){btn.dataset.sure="";btn.textContent="Xoá ghi chép trên máy này";},12000);return;}try{localStorage.removeItem("dhtl_checkin");}catch(e){}show("kq","<p>Thầy đã xoá ghi chép cảm xúc trên máy của con rồi.</p>");},/*kiemKhach2235*/
tho:function(btn){/*kiemKhach2340: dang tho bam lai la dung, khong khoa khach 36 giay*/
 if(btn.dataset.tho==="1"){(btn._thoTimers||[]).forEach(clearTimeout);btn.dataset.tho="";btn.textContent="Thở cùng thầy ba vòng · 36 giây";document.getElementById("tho").textContent="Thầy dừng cùng con ở đây. Con muốn thở tiếp thì bấm lại nút này nhé.";return;}
 btn.dataset.tho="1";btn.textContent="Dừng thở";var el=document.getElementById("tho");var vong=0;btn._thoTimers=[];
 function hen(fn,ms){btn._thoTimers.push(setTimeout(fn,ms));}
 function vongTho(){if(vong>=3){el.textContent="Xong rồi con. Lòng con nhẹ hơn một chút chưa?";btn.dataset.tho="";btn.textContent="Thở cùng thầy ba vòng · 36 giây";return;}
  el.textContent="Vòng "+(vong+1)+": hít vào…";hen(function(){el.textContent="Vòng "+(vong+1)+": giữ hơi…";hen(function(){el.textContent="Vòng "+(vong+1)+": thở ra thật chậm…";hen(function(){vong++;vongTho();},6000);},2000);},4000);}
 vongTho();}
};

/*kiemKhach1918: mo lai trang check-in thay ngay lich su da luu tren may*/
try{document.addEventListener("DOMContentLoaded",function(){var kq=document.getElementById("kq");if(!kq||kq.innerHTML.trim())return;var a=JSON.parse(localStorage.getItem("dhtl_checkin")||"[]");if(!a.length)return;var tenCam={vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};kq.innerHTML="<p style=\"color:#173831;font-weight:600\">Những ngày gần đây của con: "+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||x.m)+(x.n?" — "+esc(x.n):"");}).join(" · ")+". Thầy vẫn giữ ghi chép trên máy của con.</p><p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">Xoá ghi chép trên máy này</button></p>";kq.hidden=false;/*kiemKhach2235: truoc day thieu bo hidden nen lich su khong thay*/});}catch(e){}
})();

/*kiemKhach2235-doi: doi thong tin thi an ket qua cu, go tiep thi xoa loi sai*/
try{document.addEventListener("DOMContentLoaded",function(){
 function doi(e){var kq=document.getElementById("kq");if(!kq)return;var src=e&&e.target;/*kiemKhach1159: chi xoa loi dung o vua sua, go o khac khong xoa vien do/loi bao o con sai*/if(src){var grp=src.name==="cam"?document.querySelectorAll('input[name="cam"]'):[src];grp.forEach(function(o){o.style.outline="";o.removeAttribute("aria-invalid");});}
  if(kq.dataset.err){if(document.querySelector('[aria-invalid="true"]'))return;kq.innerHTML="";kq.hidden=true;delete kq.dataset.err;return;}
  if(kq.dataset.done){kq.innerHTML="<p>Con vừa đổi thông tin, thầy ẩn lời cũ đi để khỏi lẫn. Con bấm xem lại giúp thầy nhé.</p>";kq.hidden=false;delete kq.dataset.done;}}
 ["ns","ten","ghiChu"].forEach/*kiemKhach2320: go ghi chu cung an loi cu*/(function(id){var el=document.getElementById(id);if(el)el.addEventListener("input",doi);});
 document.querySelectorAll('input[name="cam"]').forEach(function(r){r.addEventListener("change",doi);});
});}catch(e){}
