/* Đồng Hành Agent — lớp điều phối bên dưới. Khách chỉ thấy một ô kể + lời thường.
   Kho tri thức từng chương trình, ví dụ có đáp án kiểm chứng, định tuyến câu hỏi,
   gọi máy luận xác định sẵn có, học từ phản hồi khi khách đồng ý (lưu trên máy khách).
   Bản chính thức: máy chủ của mình gọi Gemini chính/DeepSeek dự phòng + VieNeu;
   khóa API không bao giờ nằm trong trang này. */
(function(){
"use strict";
var KB=[
{id:"core",name:"Xem quẻ",price:"Phần đọc thêm 70 điểm",kw:["quẻ","kinh dịch","mai hoa","lục hào","liên hoa","gieo"],ex:{in:"P=28,T=22",ans:"Lôi Thuỷ Giải, động 2; TA Chấn Mộc, SỰ Khảm Thuỷ Phụ Mẫu sinh TA; Hổ Ký Tế, Biến Dự"}},
{id:"time",name:"Thời điểm",price:"Miễn phí",kw:["khi nào","bao giờ","thời gian","thời điểm","mấy giờ","ngày nào","chiều nay","sáng mai","tuần này","tháng này","năm nay","ký hợp đồng được không","xuất hành"],ex:{in:"Chỉ câu hỏi, không dữ kiện",ans:"Dùng giờ hiện tại âm lịch Việt Nam gieo quẻ + chuỗi Độn tìm chặng thuận + ngày tốt/giờ đẹp"}},
{id:"tarot",name:"Tarot",price:"Phần đọc thêm 70 điểm",kw:["tarot","rút bài","lá bài"],ex:{in:"Rút 3 lá",ans:"Ba lá: việc lúc này / điều bạn chưa nhìn rõ / bạn nên đi hướng nào"}},
{id:"numerology",name:"Thần số học",price:"Phần đọc thêm 70 điểm",kw:["thần số","con số đường đời","số chủ đạo"],ex:{in:"01/01/1990",ans:"Đường đời 3 — sáng tạo, biểu đạt"}},
{id:"astro",name:"Chiêm tinh mặt trời",price:"Phần đọc thêm 70 điểm",kw:["cung hoàng đạo","chiêm tinh","mặt trời","horoscope"],ex:{in:"01/01/1990",ans:"Ma Kết, nhóm Đất"}},
{id:"cards",name:"Bài Tây",price:"Phần đọc thêm 70 điểm",kw:["bài tây","52 lá"],ex:{in:"Rút 3 lá",ans:"Chất Cơ, Rô, Chuồn, Bích nói việc của bạn ra sao"}},
{id:"lenormand",name:"Lenormand",price:"Phần đọc thêm 70 điểm",kw:["lenormand"],ex:{in:"Rút 3 lá",ans:"Đọc cặp lá kề thành một câu chuyện"}},
{id:"rune",name:"Rune",price:"Miễn phí",kw:["rune"],ex:{in:"Bốc 1 rune",ans:"Ý nghĩa ký tự cổ cho hôm nay"}},
{id:"dream",name:"Giải giấc mơ",price:"Phần đọc thêm 70 điểm",kw:["mơ thấy","giấc mơ","ác mộng","nằm mơ"],ex:{in:"Mơ thấy rắn và nước",ans:"Điều bạn thấy trong mơ và lòng bạn lúc mơ, mình nói bằng lời nhẹ"}},
{id:"goodday",name:"Chọn ngày tốt",price:"Miễn phí",kw:["ngày tốt","khai trương","động thổ","cưới hỏi","nhập trạch","giờ hoàng đạo"],ex:{in:"20/12/2026",ans:"Lịch âm + trực ngày, gợi ý thuận/cẩn trọng"}},
{id:"sim",name:"Số điện thoại · biển số",price:"Phần đọc thêm 70 điểm",kw:["số điện thoại","biển số","sim","số nhà"],ex:{in:"0900 000 000",ans:"Tách đôi dãy số, cộng chữ số từng nửa, rồi mình nói dãy số hợp với bạn ra sao"}},
{id:"xam",name:"Xin xăm",price:"Miễn phí",kw:["xin xăm","lắc xăm","quẻ xăm"],ex:{in:"Lắc xăm",ans:"Một quẻ xăm lời thường, không mạo danh đền"}},
{id:"hop",name:"Hợp tuổi · hợp đôi",price:"Phần đọc thêm 70 điểm",kw:["hợp tuổi","hợp đôi","hai tuổi","vợ chồng","người yêu hợp"],ex:{in:"01/01/1990 + 02/02/1992",ans:"Năm sinh của hai bạn hợp nhau ra sao, chỗ nào cần nhường nhau"}},
{id:"tuvi",name:"Tử Vi",price:"Phần đọc thêm 70 điểm",kw:["tử vi","lá số","cung mệnh","sao hạn"],ex:{in:"01/01/1990",ans:"Phần cơ bản về mệnh và cung của bạn; bản trọn đời mình kiểm tra kỹ xong mới mở"}},
{id:"battu",name:"Bát Tự",price:"Phần đọc thêm 70 điểm",kw:["bát tự","tứ trụ","saju"],ex:{in:"01/01/1990",ans:"Năm sinh của bạn thuộc nhóm nào, năm nay của bạn ra sao; bản đầy đủ cần giờ sinh"}},
{id:"phongthuy",name:"Phong thủy nhà",price:"Phần đọc thêm 70 điểm",kw:["phong thủy","hướng nhà","bàn làm việc","phòng ngủ"],ex:{in:"1990 + hướng Đông Nam",ans:"Hướng nhà có hợp với năm sinh của bạn không"}},
{id:"birthchart",name:"Bản đồ sao",price:"Phần đọc thêm 70 điểm",kw:["bản đồ sao","birth chart","cung mọc"],ex:{in:"01/01/1990",ans:"Mặt trời và mặt trăng gần đúng; bản đầy đủ cần giờ sinh và nơi sinh"}},
{id:"oracle",name:"Thẻ Oracle",price:"Phần đọc thêm 70 điểm",kw:["oracle","thẻ chữa lành"],ex:{in:"Rút 1 thẻ",ans:"Lời nhắn chữa lành hôm nay"}},
{id:"baraja",name:"Baraja",price:"Phần đọc thêm 70 điểm",kw:["baraja"],ex:{in:"Rút 3 lá",ans:"Bốn chất bài Baraja của vùng Địa Trung Hải"}},
{id:"palm",name:"Chỉ tay",price:"Phần đọc thêm 70 điểm",kw:["chỉ tay","đường đời trên tay","bàn tay"],ex:{in:"Đường đời dài rõ",ans:"Bạn tự nhìn bàn tay mình, mình không nói về bệnh hay tuổi thọ"}},
{id:"face",name:"Nhân tướng",price:"Phần đọc thêm 70 điểm",kw:["nhân tướng","tướng mặt","nốt ruồi"],ex:{in:"Tự mô tả",ans:"Khuôn mặt, ánh mắt, sắc mặt của bạn; mình không chấm điểm ngoại hình"}}
];
var TOPICS=[
{id:"time",label:"thời điểm",kw:["khi nào","bao giờ","mấy giờ","chiều nay","sáng mai","tuần này","tháng này","năm nay","thời gian","thời điểm","ngày nào"]},
{id:"love",label:"tình cảm",kw:["tình cảm","người yêu","vợ","chồng","hôn nhân","cưới","chia tay","quay lại"]},
{id:"work",label:"công việc",kw:["công việc","nghỉ việc","đổi việc","sếp","hợp đồng","mở quán","khởi nghiệp","đối tác"]},
{id:"money",label:"tiền bạc",kw:["tiền","tài lộc","đầu tư","cho vay","mua nhà","kinh doanh","làm ăn"]},
{id:"mind",label:"tâm trạng",kw:["mệt mỏi","căng thẳng","lo lắng","mất ngủ","cô đơn","buồn","chữa lành","thất tình"]},
{id:"decision",label:"quyết định",kw:["có nên","nên hay không","chọn","quyết định","đi hay ở"]}
];
/* Bài học từ ví dụ thực thầy gửi 16/12/2026 (hồ sơ Phong Thuy Sinh, đã ẩn danh).
   Chỉ dùng bên dưới để luận sát hơn; mặt khách luôn lời thường, không thuật ngữ. */
var LESSONS=[
{id:"thong-quan",rule:"Việc khắc thẳng nền của khách thì không đối đầu trực tiếp: tìm cầu nối trung gian để dòng chảy thuận lại (màu sắc, vật dùng, cách bố trí, người trung gian), gợi ý nhẹ không hứa chắc."},
{id:"song-kiem",rule:"Hai dãy số độc lập của khách cùng cho một nhịp thì độ tin cậy tăng; dãy số hợp nền giữ cố định dùng lâu dài."},
{id:"tai-an",rule:"Hỏi tiền chưa thấy mà khía cạnh tiền bạc không hiện trong chuỗi chặng: tiền nhiều khả năng chưa đi đâu, chưa mất; khuyên nhu hòa chờ và kiểm tra giấy tờ, không nóng vội."},
{id:"chuoi-chang",rule:"Kết luận theo toàn chuỗi chặng: đầu áp lực/giấy tờ, giữa rủi ro, cuối có người đỡ và tự giải thì nói rõ diễn biến, không phán theo một chặng."},
{id:"thoi-diem-chot",rule:"Giai đoạn còn mù mờ chỉ chuẩn bị; việc lớn chốt vào mốc thuận đầu chu kỳ mới. Thủ cuối kỳ, mở đầu kỳ."},
{id:"dinh-vi-hai-ben",rule:"Việc hai bên (quan hệ, đối tác): cố định ai là khách trước khi xem; đọc diễn biến từng chặng ai đỡ, ai hao sức, ai nắm thế."},
{id:"che-do-gieo",rule:"Dữ kiện mẫu cho trước thượng/hạ/hào động là chế độ tìm, không suy hào động từ tổng số; nạp ví dụ phải ghi rõ chế độ và kiểm số học bằng máy trước."}
];
/*tach3TheGioi2212: lang tu pathname, khong doc dhtl_lang; goi zh chua co -> null*/
function aT(){try{var seg=location.pathname.split("/")[1];
 var l=seg==="en"?"en":seg==="cn"?"zh":"vi";
 if(l==="vi"){var q=new URLSearchParams(location.search).get("lang");
  if(q==="en")l="en";else if(q==="zh"||q==="zh-tw")l="zh";}
 if(window.DHTL_AGENT_T&&window.DHTL_AGENT_T[l])return window.DHTL_AGENT_T[l]}catch(e){}return null}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return (s||"").toLowerCase()}
function route(text,chosen){
  var t=norm(text);
  if(chosen&&chosen!=="auto"){var p=KB.find(function(x){return x.id===chosen});if(p)return{program:p,topic:null,why:"theo cách xem bạn chọn"}}
  for(var i=0;i<KB.length;i++){var k=KB[i];for(var j=0;j<k.kw.length;j++)if(t.indexOf(k.kw[j])>=0)return{program:k,topic:null,why:"bạn nhắc tới "+k.name}}
  for(var a=0;a<TOPICS.length;a++){var tp=TOPICS[a];for(var b=0;b<tp.kw.length;b++)if(t.indexOf(tp.kw[b])>=0){
    if(tp.id==="time")return{program:KB[1],topic:tp,why:"câu hỏi về thời điểm"};
    if(tp.id==="love")return{program:KB[0],topic:tp,why:"câu hỏi tình cảm; có hai ngày sinh thì mình xem thêm độ hợp tuổi"};
    return{program:KB[0],topic:tp,why:"câu hỏi "+tp.label+", mình xem theo điều bạn kể"};
  }}
  return{program:KB[0],topic:null,why:"mình xem theo khoảnh khắc bạn kể"};
}
function setVal(id,v){var e=document.getElementById(id);if(e&&v)e.value=v}
function grab(id){var e=document.getElementById(id);return e?e.innerHTML:""}
function dobIn(text){var out=[],re=/\d{4}[\/\-. ]\d{1,2}[\/\-. ]\d{1,2}|\d{1,2}[\/\-. ]\d{1,2}[\/\-. ](?:\d{4}|\d{2})|(?:^|\D)(\d{8})(?!\d)/g,m;
 while((m=re.exec(String(text||"")))){var cand=m[1]||m[0],p=(typeof parseDob==="function")?parseDob(cand):null;
  if(p)out.push(String(p.d).padStart(2,"0")+"/"+String(p.mo).padStart(2,"0")+"/"+p.y)}
 return out}
function runEngine(p,text){
  var dobs=dobIn(text),num=(text.match(/[\d][\d\s]{7,}[\d]/)||[])[0];
  switch(p.id){
    case "tarot":setVal("tarotQ",text);drawTarot();return grab("tarotOut");
    case "numerology":setVal("numDob",dobs[0]);doNumerology();return grab("numOut");
    case "astro":setVal("astroDob",dobs[0]);doAstro();return grab("astroOut");
    case "cards":drawCards();return grab("cardsOut");
    case "lenormand":drawLenormand();return grab("lenOut");
    case "rune":drawRune();return grab("runeOut");
    case "dream":setVal("dreamQ",text);doDream();return grab("dreamOut");
    case "goodday":setVal("goodDate",dobs[0]);doGoodDay();return grab("goodOut");
    case "sim":setVal("simNum",num);doSim();return grab("simOut");
    case "xam":drawXam();return grab("xamOut");
    case "hop":setVal("hop1",dobs[0]);setVal("hop2",dobs[1]);doHop();return grab("hopOut");
    case "tuvi":case "battu":{
      var ds=(window.DHTL_BASE)?DHTL_BASE.loadDataset():null;
      if(ds){var td=aT();if(td)return "<p><b>"+esc(td.trait)+":</b> "+esc(ds.dayMaster.trait)+".</p><p><b>"+esc(td.year)+":</b> "+esc(td.rhythm)+" "+esc(ds.current.yearRelation.text)+". <b>"+esc(td.month)+":</b> "+esc(td.rhythm)+" "+esc(ds.current.monthRelation.text)+".</p><p>"+esc(td.fullPic).replace("{link}",'<a href="#nen-tang">'+esc(td.baseLink)+"</a>")+"</p>";return "<p><b>Con người của bạn:</b> bạn "+esc(ds.dayMaster.trait)+".</p><p><b>Năm nay:</b> "+esc(ds.current.yearRelation.text)+".</p><p><b>Tháng này:</b> "+esc(ds.current.monthRelation.text)+".</p><p>Bạn muốn xem đầy đủ hơn không? Bạn ghé mục <a href=\"#nen-tang\">Hiểu bạn hơn một chút</a> nhé. Ở đó mình nhớ cả đời bạn và từng khoảng tuổi của bạn.</p>"}
      setVal("tvDob",dobs[0]);setVal("btDob",dobs[0]);
      if(p.id==="tuvi"){doTuVi();return grab("tvOut")}doBatTu();return grab("btOut")}
    case "birthchart":setVal("bcDob",dobs[0]);doBirthChart();return grab("bcOut");
    case "oracle":drawOracle();return grab("oracleOut");
    case "baraja":drawBaraja();return grab("barajaOut");
    case "palm":doPalm();return grab("palmOut");
    case "face":{var tf=aT();return "<p>"+esc(tf?tf.face:"Bạn kể mình nghe điều bạn thấy rõ nhất trên gương mặt mình lúc này nhé. Ánh mắt, sắc mặt hay nếp cười đều được. Mình sẽ gợi ý nhẹ nhàng từ đó. Mình không xếp hạng ngoại hình đâu. Mình cũng không phán số phận từ hình dáng của bạn.")+"</p>"}
    case "phongthuy":{var tp=aT();return "<p>"+esc(tp?tp.phong:"Bạn cho mình năm sinh và hướng nhà nhé. Bạn điền ở mục Phong thủy nhà ngay phía dưới. Mình xem giúp bạn ngay.")+"</p>"}
    default:return null; /* core/time: dùng luồng chính */
  }
}
var lastTurn=null;
window.agentAsk=function(){
  var text=document.getElementById("agentQ").value.trim();
  var out=document.getElementById("agentOut");
  if(!text){var t0=aT();out.innerHTML="<p>"+esc(t0?t0.empty:"Bạn kể mình nghe một điều đang băn khoăn nhé. Ngắn thôi cũng được, mình nghe đây.")+"</p>";return}
  if(typeof crisisText==="function"&&crisisText(text)){out.innerHTML="<p>"+esc(crisisReply())+"</p>";return}
  var chosen=document.getElementById("agentProg").value;
  var r=route(text,chosen);
  lastTurn={at:new Date().toISOString(),q:text,program:r.program.id,topic:r.topic?r.topic.id:null};
  var T=aT();var head="<p>"+esc(T?T.head:"Chào con thân mến, mình nghe rồi đây. Mình xem cùng bạn ngay nhé.")+"</p>";
  var baseCtx=(window.DHTL_BASE)?DHTL_BASE.contextText(text):"";
  if(baseCtx)head+="<p>"+esc(baseCtx)+"</p>";
  else if(r.program.id==="tuvi"||r.program.id==="battu"||/cả đời|trọn đời|giai đoạn|năm nay|tháng tới/.test(norm(text)))
    head+="<p>"+(T?esc(T.baseInvite).replace("{link}",'<a href="#nen-tang">'+esc(T.baseLink)+"</a>"):'Việc này mình biết thêm về bạn thì gợi ý sát hơn đấy. Bạn kể ngày giờ sinh một lần ở mục <a href="#nen-tang">Hiểu bạn hơn một chút</a> nhé. Mình nhớ cả đời bạn và từng khoảng tuổi của bạn. Rồi mình xem từng việc nhỏ cùng bạn.')+"</p>";
  var body=runEngine(r.program,text);
  if(body===null){
    /* Lõi/thời điểm: giao cho máy chính (giờ âm lịch hiện tại + chuỗi thời điểm bên dưới) */
    setVal("q",text);if(typeof mode==="function")mode("none");
    if(typeof cast==="function")cast();
    body="<p>"+(T?esc(T.core.replace("{time}",r.program.id==="time"?T.coreTime:"")):"Mình đã xem theo lúc bạn kể"+(r.program.id==="time"?" và thời gian sắp tới":"")+". Lời gợi ý đầy đủ đang ở mục Nhắn tin xem nhanh, ngay phía trên. Bạn cuộn lên một chút là thấy nhé. Bước nhỏ cho hôm nay: bạn chọn một việc thật nhỏ và làm cho xong. Làm xong rồi, bạn quay lại kể mình nghe. Bạn muốn hỏi tiếp điều gì nữa không?")+"</p>";
    var th=document.getElementById("thread");if(th)th.scrollIntoView({behavior:"smooth",block:"center"});
  }
  var price=T&&T.price[r.program.id]?T.price[r.program.id]:r.program.price;
  var closing=(!T&&["core","time","face","phongthuy"].indexOf(r.program.id)<0)
    ?"<p>Bước nhỏ tiếp theo: bạn chọn một điều dễ làm nhất trong lời gợi ý trên và thử ngay hôm nay nhé. Bạn muốn hỏi tiếp điều gì nữa không? Cứ kể ngắn gọn, mình xem cùng bạn.</p>":"";
  out.innerHTML=head+body+closing+"<p class=\"note\">"+(T?esc(T.note.replace("{price}",price)):"Lời gợi ý do AI soạn · Con đọc để cân nhắc thôi nhé. Quyết định cuối cùng vẫn là của bạn · "+esc(price)+(/^(Miễn phí|Nằm trong)/.test(price)?".":"."))+"</p>"
    +"<div class=\"tabs\"><button type=\"button\" onclick=\"agentFeedback('Đúng nhiều')\">"+esc(T?T.fb[0]:"Đúng nhiều")+"</button><button type=\"button\" onclick=\"agentFeedback('Đúng một phần')\">"+esc(T?T.fb[1]:"Đúng một phần")+"</button><button type=\"button\" onclick=\"agentFeedback('Chưa đúng')\">"+esc(T?T.fb[2]:"Chưa đúng")+"</button></div><p class=\"note\" id=\"agentThanks\"></p>";
};
window.agentFeedback=function(v){
  var consent=document.getElementById("agentConsent");
  if(consent&&consent.checked&&lastTurn){
    try{var a=JSON.parse(localStorage.getItem("dhtl_agent_learn")||"[]");a.push({at:lastTurn.at,program:lastTurn.program,topic:lastTurn.topic,feedback:v});localStorage.setItem("dhtl_agent_learn",JSON.stringify(a.slice(-500)))}catch(e){}
  }
  var t=document.getElementById("agentThanks");if(t){var tt=aT();t.textContent=tt?tt.thanks:"Cảm ơn bạn nhiều nhé. Mình ghi nhận rồi. Lần sau mình sẽ gợi ý sát với bạn hơn."}
};
window.DHTL_AGENT={KB:KB,TOPICS:TOPICS,LESSONS:LESSONS,route:route};
})();
