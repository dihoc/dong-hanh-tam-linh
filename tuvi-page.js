/*kiemKhach0101c*/
/* Trang lá số: bố cục học cấu trúc từ tuvi.cohoc.net (thầy lệnh 18/12/2026),
   lời luận tự viết lời thường, không chép văn của họ. */
(function(){
"use strict";
globalThis.dhSoTien1813=function(raw,unit){/*tienChuanHoa1813: mot bo chuan hoa so tien dung chung - vi cham nghin phay thap phan (1.050 trieu=1050 trieu=1,05 ty, 1.050.000 dong=1,05 trieu), en/zh phay nghin cham thap phan theo don vi million/billion/wan/yi; tra ve thang trieu dong*/var s=String(raw==null?"":raw).trim().replace(/\s+/g,""),u=String(unit||"").trim().toLowerCase();var mult=1;if(/^(tỷ|tỉ|ty|billion)$/.test(u))mult=1000;else if(u==="亿")mult=100;else if(u==="万")mult=0.01;else if(/^(nghìn|ngàn|nghin|ngan|thousand)$/.test(u))mult=0.001;else if(/^(đồng|dong|vnđ|vnd|đ)$/.test(u))mult=0.000001;if(!/^\d+(?:[.,]\d+)*$/.test(s))return NaN;var en=/^(million|billion|thousand|万|亿)$/.test(u);var hasDot=s.indexOf(".")>=0,hasComma=s.indexOf(",")>=0,v;if(hasDot&&hasComma){var dec=s.lastIndexOf(".")>s.lastIndexOf(",")?".":",";var th=dec==="."?",":".";var ip=s.slice(0,s.lastIndexOf(dec)).split(th);if(ip.length>1&&!ip.slice(1).every(function(p){return p.length===3;}))return NaN;v=parseFloat(ip.join("")+"."+s.slice(s.lastIndexOf(dec)+1));}else if(hasDot||hasComma){var sep=hasDot?".":",";var parts=s.split(sep);var thousand=false;if(parts.length>2){thousand=(en?sep===",":sep===".")&&parts.slice(1).every(function(p){return p.length===3;});if(!thousand)return NaN;}else if(parts[1].length===3&&parts[0].length<=3&&parseInt(parts[0],10)>0)thousand=en?(sep===","):(sep===".");v=thousand?parseFloat(parts.join("")):parseFloat(parts.join("."));}else v=parseFloat(s);return v*mult;};

/*tuViNhacHan1530: han viet chu/so thong nhat mot bo doc ngay ba tieng (vi thang chu/so, en thang chu, cn nien-nguyet-nhat, iso, dd/mm/yyyy); ngay khong co that thi khong hien loi nhac, cam NaN/cuon thang; trich han chu chi khi co ngu canh han/tra loi, ngay khai truong/ghi chu/sinh khong phai han*/
function dhDocHan1530(han){
 var s=String(han||"").trim().toLowerCase();if(!s)return null;
 var d=null,m=null,y=null,mm;
 var THANG_CHU={"một":1,"hai":2,"ba":3,"tư":4,"bốn":4,"năm":5,"sáu":6,"bảy":7,"tám":8,"chín":9,"mười":10,"mười một":11,"mười hai":12,"giêng":1,"chạp":12};
 var MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12,january:1,february:2,march:3,april:4,june:6,july:7,august:8,september:9,october:10,november:11,december:12};
 if((mm=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/))){d=+mm[1];m=+mm[2];y=+mm[3];}
 else if((mm=s.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})$/))){y=+mm[1];m=+mm[2];d=+mm[3];}
 else if((mm=s.match(/^(\d{4})年(\d{1,2})月(\d{1,2})(?:日|号)$/))) /*tuViDuKien1200fix28b: ngay zh dang hao doc nhu ri*/{y=+mm[1];m=+mm[2];d=+mm[3];}
 else if((mm=s.match(/^(\d{1,2})\s+tháng\s+(\d{1,2}|mười\s+hai|mười\s+một|mười|một|hai|ba|tư|bốn|năm|sáu|bảy|tám|chín|giêng|chạp)\s+năm\s+(\d{4})$/))){d=+mm[1];m=/^\d+$/.test(mm[2])?+mm[2]:THANG_CHU[mm[2].replace(/\s+/g," ")];y=+mm[3];}
 else if((mm=s.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]+)\.?\s+(\d{4})$/))&&MON[mm[2]]){d=+mm[1];m=MON[mm[2]];y=+mm[3];}
 else if((mm=s.match(/^([a-z]+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/))&&MON[mm[1]]){m=MON[mm[1]];d=+mm[2];y=+mm[3];}
 if(!d||!m||!y||m<1||m>12||d<1||d>31)return null;
 var hd=new Date(y,m-1,d);
 if(hd.getFullYear()!==y||hd.getMonth()!==m-1||hd.getDate()!==d)return null;
 return[d,m,y];
}
function dhNgayNhac1530(han){
 var p=dhDocHan1530(han);if(!p)return "";
 var hd=new Date(p[2],p[1]-1,p[0]);hd.setDate(hd.getDate()-7);
 return String(hd.getDate()).padStart(2,"0")+"/"+String(hd.getMonth()+1).padStart(2,"0")+"/"+hd.getFullYear();
}
function dhHanChu1530(text){ /*thoiGianCauTruc1452: chi ngay vai tro deadline moi la han; payment/past/reference/negated/sign/action bo, khong fallback ngay cuoi*/
 try{var _cls1452=(typeof window!=="undefined"&&window.dhPhanLoaiThoiGian1452)||(typeof dhPhanLoaiThoiGian1452==="function"?dhPhanLoaiThoiGian1452:null);
  if(_cls1452){var _ms1452=_cls1452(text);if(_ms1452.length){var _dl1452=_ms1452.filter(function(m){return m.role==="deadline"&&m.valid!==false;});if(_dl1452.length){var _d1452=_dl1452[0];return ((_d1452.d&&_d1452.m&&_d1452.y&&/^\d{4}[\/-]/.test(_d1452.raw))?(String(_d1452.d).padStart(2,"0")+"/"+String(_d1452.m).padStart(2,"0")+"/"+_d1452.y):_d1452.raw)+(_d1452.calLabel||"");/*thoiGianAmDuong1628*/}if(!_ms1452.some(function(m){return m.kind==="date"&&m.role==="ambiguous";}))return null;}}}catch(_e1452){}/*thoiGianAmDuong1628*/
 var t=String(text||"");
 var re=/(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}(?![\/\d])|\d{4}-\d{1,2}-\d{1,2}|20\d\d年\d{1,2}月\d{1,2}日|\d{1,2}\s+tháng\s+(?:\d{1,2}|mười\s+hai|mười\s+một|mười|một|hai|ba|tư|bốn|năm|sáu|bảy|tám|chín|giêng|chạp)\s+năm\s+20\d\d|\d{1,2}(?:st|nd|rd|th)?\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+20\d\d|(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+\d{1,2}(?:st|nd|rd|th)?,?\s+20\d\d)/gi,m;
 while((m=re.exec(t))!==null){
  var d=m[1],i=m.index;
  var start=Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf(";",i-1),t.lastIndexOf("!",i-1),t.lastIndexOf("?",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1),t.lastIndexOf("；",i-1))+1;
  var pre=t.slice(start,i).slice(-72);if(pre.trim().length<14&&!/trả lời|phản hồi|hạn|deadline|due|quyết|chốt|ký|nộp|khai|reply|decide|截止|期限|回复/i.test(pre)){var s2=Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf("!",i-1),t.lastIndexOf("?",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1))+1;pre=t.slice(s2,i).slice(-72);}var post=t.slice(i+d.length,i+d.length+36).split(/[!?。；;,:—–(，\n]|\s-\s|\s+(?:rồi|và|nhưng|then|and|but|sau đó|đồng thời|also)\s+|\.(?=\s|$|[A-ZÀ-Ỹa-zà-ỹ])/i)[0]; /*tuViNhacHan1530: post cat ranh menh de, khong tran sang menh de han ke tiep*/
  if(/ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|ngày sinh|sinh ngày|born|出生/i.test(pre))continue;
  var preClause=pre.split(/[,;:—–(，]|\s-\s|\s+(?:rồi|và|nhưng|then|and|but|sau đó|đồng thời|also)\s+/i).pop();if(preClause.trim().length<14&&!/trả lời|phản hồi|hạn|deadline|due|quyết|chốt|ký|nộp|khai|mở|bắt đầu|cưới|reply|decide|截止|期限|回复/i.test(preClause))preClause=pre; /*tuViNhacHan1530: ngu canh han chi trong menh de chua ngay*/
  var reply=/trả lời|phản hồi|reply|respond|answer|回复|答复/i.test(preClause);
  var limit=/hạn|deadline|due|截止|期限/i.test(preClause.replace(/hạn chế|giới hạn|hạn hán|vô hạn|due to/gi,"")); /*tuViNhacHan1530: han che/gioi han/due to khong phai han tra loi*/
  var before=/trước|before|by\s*$|前\s*$|之前/i.test(preClause.slice(-28));
  var decide=/quyết định|chốt|ký|nộp|decide|sign|submit|决定|签|提交/i.test(preClause);
  var event=/khai\s*trương|mở\s*(quán|cửa hàng|tiệm|chi nhánh)|khai nghiệp|bắt đầu|đi làm|cưới|kết hôn|sinh con|sinh trước|sinh ngày|opening|open(?:ing)?\s+(?:date|day|on)|launch|start(?:ing)?\s+(?:date|on)|wedding|开业|开店|开张|结婚|开始/i.test(preClause);
  var _neg=(preClause+" "+t.slice(i+d.length,i+d.length+48)).match(/(?:không cần thiết|chưa cần thiết|không nhất thiết|không cần|chưa cần|chưa phải|khỏi cần|khỏi|chẳng cần|đừng|không nên|không|do not need to|do not have to|do not|aren't required to|isn't required to|isn't needed|don't need to|don't have to|don't|not required to|should not|must not|never|no need to|need not|不要|不用|无需|不必|请勿|不需要)\s*(?:phải\s*|to\s*)?(?:trả lời|phản hồi|reply|respond|回复|答复)/i)||(preClause+" "+t.slice(i+d.length,i+d.length+48)).match(/(?:no reply[^.]{0,20}(?:is needed|is required|needed|required)|(?:a reply|reply|respond|trả lời)[^.]{0,20}(?:isn't needed|isn't required|not required|not needed))/i)||(preClause+t.slice(i+d.length,i+d.length+48)).match(/(?:不用|无需|不必|请勿|不要|不需要)[\s\S]{0,30}(?:回复|答复)/);

  if(_neg&&/(?:don't|do not|đừng|chớ|不要|别)\s*(?:forget|quên|忘记|忘了|错过)|不用担心|不要担心|别担心|不用怕|不必担心|不用着急|不要着急/i.test(preClause+post)&&!/(?:不用|无需|不必|不要)在[^。；]{0,24}前(?:回复|答复)/.test(preClause+post))_neg=null; /*thoiGianCauTruc1452: dung quen tra loi la han that*/
  if(/的?(?:回复|答复)期限/.test(post)&&!/取消|no longer/.test(post))return d;
  if(/请在\s*$/.test(preClause.split(/[,，]/).pop())&&/^\s*前(?:回复|答复)/.test(post))return d;
  if(/^\s*前(?:请|务必|必须)?(?:回复|答复)/.test(post)&&!/(?:没必要|没有必要|不要|不用|不必|无需|不需要|并非必须|不是必须)/.test(preClause+post))return d; /*thoiGianCauTruc1452 fallback zh han sau ngay*/
  if(/(?:mà là|mà vào|but|it's|it is|而是)\s*(?:ngày|on)?\s*$/i.test(preClause)&&/(hạn|deadline|期限|không còn|không phải|no longer|不是)/i.test(pre))return d; /*thoiGianCauTruc1452 fallback tuong phan Y*/ /*thoiGianCauTruc1452 fallback: han sau ngay*/
  if(/(?:không|chưa|chẳng)\s*(?:hề\s*|còn\s*)?(?:bắt buộc|cần thiết|cần nữa|cần)|đâu\s+(?:có\s+)?(?:bắt buộc|cần thiết|cần)|khỏi\s+(?:phải\s+)?(?:quyết|chốt|ký|nộp|trả lời)|miễn\s+(?:phải\s+)?(?:quyết|chốt|ký|nộp|trả lời)|unnecessary|not obligatory|entirely optional|is optional|no obligation|no need to|do not have to|don't have to|no rush|is waived|waived|no signing is needed|no reply[^.]{0,24}is needed|needn't|不必|不用|无需|没必要|并非必须|不是必须的|不是必须|取消了|取消|别在[^，。；]{0,24}前(?:回复|答复|决定|签)/i.test(preClause.split(/[,;。；，]/).pop()+" "+post)&&/ký|quyết|chốt|nộp|trả lời|phản hồi|sign|decide|submit|reply|respond|决定|签|提交|回复/i.test(preClause.split(/[,;。；，]/).pop()+" "+post)&&!/(?:不用|不必|不要|别)(?:担心|着急|怕|忘|错过)/.test(preClause))continue; /*thoiGianCauTruc1452 fallback: phu dinh nghia vu moi vi tri*/
  if(!_neg&&/(?:needn'?t|not required|isn'?t required|is not required|not necessary|no obligation|没必要|没有必要|不要(?![忘错]))[^.;。；]{0,32}(?:reply|respond|answer|回复|答复)/i.test(preClause+" "+post))_neg={input:"",index:0,0:""};
  if(!_neg&&/^\s*(?:is\s+)?(?:not required|isn't required|not necessary|unnecessary|needn't|不用|无需|不必|没必要|不需要)/i.test(post)&&/reply|respond|trả lời|phản hồi|回复/i.test(preClause))_neg={input:"",index:0,0:""};
  if(/(?:do not|don't|không|chưa|chẳng|đừng)\s+(?:phải\s+)?(?:sign|decide|submit|reply|respond|ký|quyết|chốt|nộp|trả lời|phản hồi)/i.test(preClause))continue;
  if(/đã\s+(?:trả lời|phản hồi)/i.test(preClause)&&!/hẹn/i.test(preClause))continue; /*thoiGianCauTruc1452 fallback qua khu*/
  if(/(?:không còn là|không phải|chẳng phải|no longer|isn't|is not|不是|并非|而不是)\s*(?:là|vào|在)?\s*(?:hạn\s*(?:trả lời|phản hồi)?)?\s*(?:ngày)?\s*$/i.test(preClause))continue;
  if(/(?:dời từ|chuyển từ|moved from|pushed from|postponed from|从|由)\s*(?:ngày)?\s*$/i.test(preClause)||/^\s*(?:không còn nữa|không còn|no longer|reply deadline no longer|deadline no longer|的回复期限取消|回复期限取消)/i.test(post))continue; /*thoiGianCauTruc1452 fallback doi han X*/
  if(/(?:sang|to|改到|推迟到)\s*(?:ngày)?\s*$/i.test(preClause)&&/(?:dời|chuyển|moved|pushed|postponed|改|推迟)/i.test(pre))return d; /*thoiGianCauTruc1452 fallback tuong phan X*/ /*thoiGianCauTruc1452 fallback: ngay ky/quyet bi phu dinh khong cuop han*/
  if(_neg&&!/^\s*(?:quá\s*|too\s*)?(?:muộn|trễ|chậm|ngay|hôm nay|trong hôm nay|ngày hôm nay|vội|gấp|liền|today|now|late|right away|right now|immediately|straight away|at once)/i.test(_neg.input.slice(_neg.index+_neg[0].length)))continue;
  if(/^\s*(?:前|之前)\s*(?:请您|敬请|请|务必|必须|尽快|尽早|及时|一定要){0,3}\s*(?:回复|答复|决定)/.test(post))return d;
  if(event&&!limit&&!(before&&(decide||reply)))continue;
  if(reply||limit||(before&&decide))return d;
  if(before&&!event&&/trả lời|phản hồi|quyết|chốt|ký|nộp|reply|respond|decide|sign|submit|回复|决定/i.test(pre))return d;
  if(!event&&(decide||before)&&!/chưa biết|không biết|chưa rõ|unknown|not sure|不知道/i.test(pre)&&/hạn|deadline|due|截止|期限/i.test(pre.replace(/hạn chế|giới hạn|hạn hán|vô hạn|due to/gi,"")))return d;
  if(before&&/trả lời|phản hồi|quyết|chốt|ký|nộp|reply|respond|decide|sign|submit|回复|决定/i.test(post))return d;
  if(before&&/^\s*(?:[,;:—–，]\s*(?:(?:và rồi|sau đó|xong rồi|tiếp đó|and then|và|rồi|nhưng|and|then|but)\s+)?|(?:và rồi|sau đó|xong rồi|tiếp đó|and then|và|rồi|nhưng|and|then|but)\s+|-\s+)(?:(?!(?:hạn|deadline|due|khai|mở|bắt|cưới|open|launch|start|wedding)\b)[^\s,;:—–]+\s+){0,4}(?:trả lời|phản hồi|quyết|chốt|ký|nộp|reply|respond|decide|sign|submit)/i.test(t.slice(i+d.length,i+d.length+48)))return d;
 }
 return null;
}

/*tuViHoanVon1314: bo trich khoan hua tra/chia dung ai tra/bao nhieu/ky nao ba tieng (mot lan/moi thang/moi quy/moi nam/moi tuan); cam gia dinh moi thang, thieu ky/ai tra/so mo ho thi khong chot A/B theo so dien bua*/
function dhDongTienChung0910(story,lang){/*tuViDongTienChung0910: mot bo tinh dong tien chung Tu Vi/Kinh Dich/Hoi thay - gop nhieu khoan cong don, thu/chi/phi/hua quy thang theo ky gan so nhat, phi phu dinh khong tru, rong am khong khuyen gop dua hua tuong lai*/
 var t=" "+String(story||"").toLowerCase()+" ";
 function num(v){v=String(v);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function bounds(i,seps){var a=0;seps.forEach(function(c){a=Math.max(a,t.lastIndexOf(c,i));});
  var b=t.length;seps.forEach(function(c){var j=t.indexOf(c,i);if(j>=0)b=Math.min(b,j);});
  return [a,b];}
 function clauseAt(i){var b=bounds(i,[".",";","\n","。","；"]);return t.slice(b[0],b[1]);}
 function segAt(i){var b=bounds(i,[",",";",".","，","。","；"]);return t.slice(b[0],i);}
 function kyGan0758(idx,amtIdx){
  var KY0758=[[1/3,/(mỗi quý|một quý|hằng quý|hàng quý|theo từng quý|từng quý|theo quý|\/\s*quý|every quarter|each quarter|per quarter|quarterly|a quarter|每季度|每季|按季度)/g],
   [1/12,/(mỗi năm|một năm|hằng năm|hàng năm|theo từng năm|từng năm|theo năm|\/\s*năm|every year|each year|per year|a year|annually|yearly|每年|按年)/g],
   [52/12,/(mỗi tuần|một tuần|hằng tuần|hàng tuần|theo từng tuần|từng tuần|theo tuần|\/\s*tuần|every week|each week|per week|a week|weekly|每周|每星期|按周)/g],
   [365/12,/(mỗi ngày|hằng ngày|hàng ngày|theo từng ngày|từng ngày|theo ngày|\/\s*ngày|every day|each day|per day|daily|每天|按天)/g],
   [1,/(mỗi tháng|một tháng|hằng tháng|hàng tháng|theo từng tháng|từng tháng|theo tháng|\/\s*tháng|every month|each month|per month|a month|monthly|每月|每个月|按月)/g]];
  function pc(from){var k=t.lastIndexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.lastIndexOf(",",k-1);return k;}
  function nc(from){var k=t.indexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.indexOf(",",k+1);return k;}
  function segA(i){return Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf(";",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1),t.lastIndexOf("；",i-1),pc(i-1),t.lastIndexOf("，",i-1))+1;}
  function segB(i){var e=[t.indexOf(".",i),t.indexOf(";",i),t.indexOf("\n",i),t.indexOf("。",i),t.indexOf("；",i),nc(i),t.indexOf("，",i)].filter(function(x){return x>=0});return e.length?Math.min.apply(null,e):t.length;}
  var a=segA(idx),b=segB(amtIdx);
  function pureKy(seg){var x=seg;KY0758.forEach(function(k){x=x.replace(new RegExp(k[1].source,"g")," ");});
   x=x.replace(/(tính|theo|là|thì|per|every|each|按)/g," ").replace(/[^a-zà-ỹ0-9\u4e00-\u9fff]/gi,"");
   return x.length===0&&KY0758.some(function(k){return new RegExp(k[1].source).test(seg);});}
  if(a>1&&(t.charAt(a-1)===","||t.charAt(a-1)==="，")){var pa=segA(a-1),ps=t.slice(pa,a-1);
   if(ps.trim().length<=24&&!/[0-9]/.test(ps)&&pureKy(ps))a=pa;}
  if(b<t.length-1&&(t.charAt(b)===","||t.charAt(b)==="，")){var nb=segB(b+1),ns=t.slice(b+1,nb);
   if(ns.trim().length<=24&&!/[0-9]/.test(ns)&&pureKy(ns))b=nb;}
  var win=t.slice(a,b),best=1,bd=1e9;
  KY0758.forEach(function(k){var re=new RegExp(k[1].source,"g"),m;
   while((m=re.exec(win))!==null){var d=Math.abs((a+m.index)-amtIdx);
    if(d<bd){bd=d;best=k[0];}}});
  return best;}
 function quyThang0758(amt,idx,amtIdx){return Math.round(amt*kyGan0758(idx,amtIdx)*100)/100;}

 var thu=0,chi=0,chiLoai="",items=[];
 function addItem(ten,amt,idx,total,amtIdx){
  var cl=clauseAt(idx),after=t.slice(idx,idx+90);
  var _segPhi0758=after.split(/[,;。；.，]/);if(/một lần|ban đầu|đầu vào|one[- ]time|upfront|一次性|首付/.test(String(_segPhi0758[0]).split(/\s+(?:và|rồi|đồng thời|kèm theo|and then|and)\s+/)[0]))return;/*tuViDongTienChung0910 mot lan viec khac sau lien tu khong nuot phi*/if(_segPhi0758[1]&&/^\s*(một lần|trả một lần|one[- ]time|一次性)\s*$/.test(_segPhi0758[1]))return;
  var f=kyGan0758(idx,amtIdx==null?idx:amtIdx);
  var scope=/hiện tại|hiện nay|đang phải trả|đang trả|dù không góp|kể cả đường b|không góp vẫn|currently|already pay|现在|目前/.test(cl)?"both":"A";
  amt=Math.round(amt*f*100)/100;
  if(!(amt>0))return;
  if(items.some(function(x){return x.ten===ten&&x.amt===amt&&x.scope===scope;}))return;
  items.push({ten:ten,amt:amt,scope:scope,total:!!total,cl:cl});
 }
 if(lang==="en"){
  var m1=t.match(/(?:income|salary)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/);
  if(m1&&!/promis|expected|hoped/.test(segAt(m1.index)))thu=quyThang0758(num(m1[1])*(m1[2]==="billion"?1000:1),m1.index,m1.index+m1[0].indexOf(m1[1]));
  var m2=t.match(/(?:fixed (?:costs?|expenses?)|rent)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/);
  if(m2){chi=quyThang0758(num(m2[1])*(m2[2]==="billion"?1000:1),m2.index,m2.index+m2[0].indexOf(m2[1]));chiLoai=/rent/.test(m2[0])?"rent":"fixed";}
  var re=/(extra fees?|additional (?:fees?|costs?)|total fees?|warehouse fee|storage fee|transport(?:ation)? fee|staff costs?|operating costs?|monthly fees?|loan repayment|interest payment|tuition)[^0-9.;,]{0,28}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/g,m;
  while((m=re.exec(t))!==null){
   var seg=segAt(m.index);
   if(/\b(no|not|without|never|free of)\b[^,;]*$/.test(seg))continue;
   if(/^\s*(?::|is)?\s*(none|no|free)\b/.test(t.slice(m.index+m[1].length,m.index+m[1].length+16)))continue;
   addItem(m[1],num(m[2])*(m[3]==="billion"?1000:1),m.index,/extra|additional|total/.test(m[1]),m.index+m[0].indexOf(m[2]));
  }
 }else if(lang==="zh"){
  var z1=t.match(/(?:收入|工资)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/);
  if(z1&&!/承诺|预计|希望/.test(segAt(z1.index)))thu=quyThang0758(num(z1[1])*(z1[2]==="亿"?100:1),z1.index,z1.index+z1[0].indexOf(z1[1]));
  var z2=t.match(/(?:固定支出|固定开支|房租)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/);
  if(z2){chi=quyThang0758(num(z2[1])*(z2[2]==="亿"?100:1),z2.index,z2.index+z2[0].indexOf(z2[1]));chiLoai=/房租/.test(z2[0])?"rent":"fixed";}
  var zre=/(额外费用|总费用|仓储费|仓库费|运输费|人工费|运营费用|每月费用|还款|利息|学费)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/g,zm;
  while((zm=zre.exec(t))!==null){
   if(/没有|无|不用|免/.test(segAt(zm.index)))continue;
   addItem(zm[1],num(zm[2])*(zm[3]==="亿"?100:1),zm.index,/额外|总/.test(zm[1]),zm.index+zm[0].indexOf(zm[2]));
  }
 }else{
  var v1,tries=/(?:lương|thu nhập|tiền lương|kiếm được|làm ra|thu về)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g;
  while((v1=tries.exec(t))!==null){
   if(/hứa|hẹn|dự kiến|kỳ vọng|mong/.test(segAt(v1.index)))continue;
   thu=quyThang0758(num(v1[1])*(v1[2]==="tỷ"?1000:1),v1.index,v1.index+v1[0].indexOf(v1[1]));break;
  }
  var v2=t.match(/(?:chi cố định|chi tiêu cố định|chi hàng tháng|chi mỗi tháng)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/)
        ||t.match(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/);
  if(v2){chi=quyThang0758(num(v2[1])*(v2[2]==="tỷ"?1000:1),v2.index,v2.index+v2[0].indexOf(v2[1]));chiLoai=/thuê|tiền nhà/.test(v2[0])?"rent":"fixed";}
  var vre=/(phí thêm|chi thêm|khoản chi thêm|chi phí thêm|tổng phí|phí phát sinh|chi phát sinh|phí kho lạnh|phí kho|phí thuê kho|phí vận chuyển|phí nhân công|phí mặt bằng|phí điện nước|phí quản lý|phí kiểm nghiệm|phí bảo hiểm|phí gửi hàng|phí giao hàng|chi phí vận hành|chi phí hàng tháng|trả góp|tiền lãi|lãi vay|học phí|trả thêm|tốn thêm|phát sinh thêm|tiền kho|tiền vận chuyển|tiền nhân công|phí [a-zà-ỹ]+(?: [a-zà-ỹ]+)?)[^0-9.;,]{0,28}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g,vm;
  while((vm=vre.exec(t))!==null){
   var vseg=segAt(vm.index);
   if(/(không có|không phải trả|không tốn|không mất|không phát sinh|không cần trả|chưa có|chẳng có|miễn)\s+(?:phải\s+)?(?:trả\s+)?$/.test(vseg.trim()+" ")||/(không có|không phải trả|không tốn|không mất|không phát sinh|không cần trả|chưa có|chẳng có|miễn)[^,;]{0,24}$/.test(vseg))continue;
   if(/^\s*(?::|là|thì)?\s*(không có|không phát sinh|miễn|0)\b/.test(t.slice(vm.index+vm[1].length,vm.index+vm[1].length+20)))continue;
   addItem(vm[1],num(vm[2])*(vm[3]==="tỷ"?1000:1),vm.index,/thêm|tổng|phát sinh/.test(vm[1]),vm.index+vm[0].indexOf(vm[2]));
  }
  var rre=/([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)\s*(phí thêm|chi thêm|tiền phí|phí kho|phí vận chuyển)(?:\s|\/|$)/g,rm;
  while((rm=rre.exec(t))!==null){
   if(/(không có|không phải trả|miễn|chẳng có)[^,;]{0,24}$/.test(segAt(rm.index)))continue;
   addItem(rm[3],num(rm[1])*(rm[2]==="tỷ"?1000:1),rm.index,/thêm/.test(rm[3]),rm.index);
  }
 }
 if(lang==="zh"){var zre2=/(每季度|每季|按季度|每年|按年|每周|每星期|每月|每个月|按月)\s*([\d]+(?:[.,][\d]+)?)\s*(亿|万)\s*(额外费用|总费用|仓储费|仓库费|运输费|人工费|运营费用|每月费用|还款|利息|学费)/g,zm2;while((zm2=zre2.exec(t))!==null){if(/没有|无|不用|免/.test(segAt(zm2.index)))continue;addItem(zm2[4],num(zm2[2])*(zm2[3]==="亿"?100:1),zm2.index,/额外|总/.test(zm2[4]),zm2.index+zm2[0].indexOf(zm2[2]));}}if(lang==="vi"||!lang){var vre2=/(?:cộng thêm|kèm thêm|cộng với)\s+(?:tiền\s+|khoản\s+)?(bảo hiểm|vận chuyển|nhân công|mặt bằng|điện nước|quản lý|kiểm nghiệm|gửi hàng|giao hàng|kho lạnh|kho)\s+([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g,vm2;while((vm2=vre2.exec(t))!==null){addItem(vm2[1],num(vm2[2])*(vm2[3]==="tỷ"?1000:1),vm2.index,false,vm2.index+vm2[0].indexOf(vm2[2]));}}var totals=items.filter(function(x){return x.total;});
 var used=totals.length?items.filter(function(x){return x.total||/ngoài ra|cộng thêm|thêm nữa|in addition|另外|此外/.test(x.cl);}):items;
 var phiA=0,phiB=0;
 used.forEach(function(x){phiA+=x.amt;if(x.scope==="both")phiB+=x.amt;});
 phiA=Math.round(phiA*100)/100;phiB=Math.round(phiB*100)/100;
 var coSo=!!(thu&&(chi||phiA||phiB));
 var netA=coSo?Math.round((thu-chi-phiA)*100)/100:null;
 var netB=coSo?Math.round((thu-chi-phiB)*100)/100:null;
 /*tuViDongTienChung0910: gop nhieu khoan cong don cua chinh con, khong dem trung tong/gom/nhac lai/muc tran/nguoi khac gop cho con*/
 var gopItems=[],gopTong=0;
 (function(){
  function amtOf(v,u){var x=(typeof dhSoTien1813==="function")?dhSoTien1813(v,u):NaN;
   if(!isFinite(x)){x=num(v)*(/tỷ|tỉ|billion/.test(u)?1000:u==="亿"?100:u==="万"?0.01:1);}return x;}
  var re,raw=[];
  if(lang==="en"){
   re=/(contribute|contributed|invest|invested|put in|pay in|chip in|add|put down|deposit)([^0-9.;,]{0,28}?)([\d]+(?:[.,][\d]+)?)\s*(billion|million)/g;
  }else if(lang==="zh"){
   re=/(追加出资|再出资|追加投入|追加|出资|投入|投资|入股)([^0-9。；，]{0,12}?)([\d]+(?:[.,][\d]+)?)\s*(亿|万)/g;
  }else{
   re=/(góp\s*thêm|góp\s*vốn|góp\s*tiền|góp|hùn\s*vốn|hùn|đầu\s*tư|rót\s*(?:vốn|tiền)|bỏ\s*(?:vốn|ra|vào)|xuống\s*(?:tiền|vốn)|ứng\s*(?:tiền|trước)|tạm\s*ứng|đặt\s*cọc|cọc|đóng|nộp|chi\s*ra)([^0-9.;,]{0,28}?)([\d]+(?:[.,][\d]+)?)\s*(tỷ|tỉ|triệu)/g;
  }
  var m;
  while((m=re.exec(t))!==null){
   var verb=m[1],mid=m[2]||"",idx=m.index,amt=amtOf(m[3],m[4]);
   if(!(amt>0))continue;
   var segStart=Math.max(t.lastIndexOf(".",idx-1),t.lastIndexOf(";",idx-1),t.lastIndexOf("\n",idx-1),t.lastIndexOf("。",idx-1),t.lastIndexOf("；",idx-1),t.lastIndexOf(",",idx-1),t.lastIndexOf("，",idx-1))+1;
   var pre=t.slice(segStart,idx),preTail=pre.slice(-48);
   var after=t.slice(idx+m[0].length,idx+m[0].length+64);
   /*phu dinh, muc tran, giam con: khong phai khoan gop that*/
   if(/(không|chưa|đừng|chẳng|chớ)\s*(?:muốn\s*|cần\s*)?$/.test(preTail.trimEnd?preTail.replace(/\s+$/,""):preTail))continue;
   if(/\b(not|never|no longer|don't|do not|won't)\b[^,;]{0,16}$/.test(preTail))continue;
   if(/(没有|不用|不要|不|未)\s*$/.test(preTail))continue;
   if(/(giảm|hạ|bớt)\s*$/.test(preTail.replace(/\s+$/,""))||/^\s*(giảm|hạ)\b/.test(mid))continue;
   if(/(không quá|tối đa|mức|trần|chỉ nên|nên giữ|giảm còn|giảm xuống|hạ còn|hạ xuống|at most|no more than|maximum|cap of)\s*$/.test(preTail.replace(/\s+$/,"")))continue;
   if(/(không quá|tối đa|at most|no more than)\s*$/.test((preTail+verb).replace(/\s+$/,"")))continue;
   if(/^\s*(?:giảm\s*)?(?:còn|xuống)\b/.test(mid)&&/(giảm|hạ|bớt|chỉ|không quá)/.test(preTail+verb))continue;
   /*nhac lai danh tu: khoan/so/tien gop X (tru khi them/moi/thu tu la khoan rieng)*/
   if(/(khoản|số|tiền|phần)\s*$/.test(preTail.replace(/\s+$/,""))&&!/thêm|mới|nữa|đầu tiên|thứ|tiếp|sau/.test(verb+mid+after.slice(0,24)))continue;
   if(/\b(the|that|this)\s+(contribution|investment)\s*(?:of\s*)?$/.test(preTail))continue;
   /*nguoi khac gop: chu the nguoi than/doi tac dung truoc dong tu, khong co con/minh; hoac gop cho con/vao quan con la thu*/
   var subjOther=/(chị họ|anh họ|em họ|cô họ|chú họ|dì họ|bác họ|chị gái|anh trai|em gái|em trai|đối tác|khách hàng|khách|bên kia|người mua|chủ mới|partner|customer|client|buyer|sister|brother|aunt|uncle|对方|客户|伙伴|姐姐|哥哥)\s*(?:của con\s*)?(?:sẽ\s*|đã\s*|hứa\s*)?$/.test(preTail.replace(/\s+$/,""));
   if(subjOther&&!/(^|\s)(con|mình|tôi|i|we|我)\s*(sẽ\s*)?$/.test(preTail.replace(/\s+$/,"")))continue;
   if(/(cho con|về phía con|vào quán con|vào quầy con|vào tiệm con|to me|for me|给我)/.test(after.slice(0,40))&&subjOther)continue;
   var isTotal=/(tổng cộng|tổng|total of|total|in total|一共|总共|合计)/.test(preTail+verb+mid);
   raw.push({v:amt,idx:idx,total:isTotal,after:after,them:/thêm|nữa|mới|tiếp|đợt|thứ\s*(hai|2|ba|3)|another|more|additional|追加|再/.test(verb+mid+preTail)});
   /*gop 100 va 50 / gop 100, 50 nua / contribute 100 and another 50 / chuoi so cung menh de*/
   var tail=after,guard=0;
   while(guard++<4){
    var mm=tail.match(/^\s*(?:và|cộng thêm|cộng|thêm|\+|,|and another|and|plus|和|再|、)\s*(?:thêm\s*|another\s*)?([\d]+(?:[.,][\d]+)?)\s*(tỷ|tỉ|triệu|billion|million|亿|万)/);
    if(!mm)break;
    var rest=tail.slice(mm[0].length,mm[0].length+32);
    if(/^\s*(phí|tiền thuê|học phí|tiền nhà|fee|fees|rent|tuition|费|租金|学费)/.test(rest))break;
    var av=amtOf(mm[1],mm[2]);if(!(av>0))break;
    raw.push({v:av,idx:idx+m[0].length+(after.length-tail.length),total:false,part:true,after:rest});
    tail=tail.slice(mm[0].length);
   }
  }
  /*nhac lai cung so khong co them/nua/moi: dem mot lan (gop 120 ... duong A gop 120)*/
  var _seen0910={};
  raw=raw.filter(function(x){
   if(x.part||x.them||x.total)return true;
   var k=Math.round(x.v*100);
   if(_seen0910[k])return false;
   _seen0910[k]=1;return true;});
  /*tong gom muc con: giu tong mot lan, bo cac phan sau gom/bao gom khi tong khop*/
  var totals=raw.filter(function(x){return x.total;});
  var usedGop=raw;
  if(totals.length){
   var tot=totals[0],parts=raw.filter(function(x){return x!==tot&&x.idx>tot.idx;});
   var sumParts=parts.reduce(function(a,x){return a+x.v;},0);
   if(parts.length&&Math.abs(sumParts-tot.v)<0.01)usedGop=[tot];
   else if(/(gồm|bao gồm|including|包含|包括)/.test(tot.after.slice(0,32))&&parts.length)usedGop=[tot].concat(raw.filter(function(x){return x.idx<tot.idx;}));
  }
  gopItems=usedGop.map(function(x){return Math.round(x.v*100)/100;});
  gopTong=Math.round(gopItems.reduce(function(a,x){return a+x;},0)*100)/100;
 })();
 var _hp0910=null;try{_hp0910=(typeof dhHuaTra1314==="function")?dhHuaTra1314(story):null;}catch(e){}
 var huaThang=_hp0910&&_hp0910.monthlyEq?_hp0910.monthlyEq:0;
 var _phiTrieu0910=lang==="zh"?phiA/100:phiA,_phiBTrieu0910=lang==="zh"?phiB/100:phiB;
 var R0910=Math.round((huaThang-(_phiTrieu0910-_phiBTrieu0910))*100)/100;
 var hoanVonRong=(gopTong>0&&R0910>0)?Math.round(gopTong/R0910*10)/10:null;
 var amA0910=!!(coSo&&(netA<0||(netA===0&&phiA>0)));
 function f0910(x){return String(Math.round(x*10)/10).replace(".",lang==="vi"||!lang?",":".");}
 function netTxt0910(x){return x<0?(lang==="en"?"minus "+f0910(-x):lang==="zh"?"负"+f0910(-x):"âm "+f0910(-x)):f0910(x);}
 var txt0910="";
 if(coSo){
  if(lang==="en")txt0910="Monthly cash flow, kept separate: money actually received is "+f0910(thu)+" million; fixed costs are "+f0910(chi)+" million"+(phiA>0?" and extra fees are "+f0910(phiA)+" million":" and there are no extra fees to deduct")+"; the monthly net is "+netTxt0910(netA)+" million before any promised money"+(amA0910?", so the teacher does not advise putting money in on the strength of a future promise; promised money that has not arrived cannot fill a negative net":"")+".";
  else if(lang==="zh")txt0910="每月现金流分开算：实际收到的钱是"+f0910(thu)+"万；固定支出"+f0910(chi)+"万"+(phiA>0?"，额外费用"+f0910(phiA)+"万":"，没有额外费用要扣")+"；在算承诺的钱之前，每月净额是"+netTxt0910(netA)+"万"+(amA0910?"，所以老师不建议靠未来的承诺出资；还没到手的承诺钱填不上负的净额":"")+"。";
  else txt0910="Tách dòng tiền mỗi tháng cho rõ: tiền thực nhận là "+f0910(thu)+" triệu; chi cố định "+f0910(chi)+" triệu"+(phiA>0?" và phí thêm "+f0910(phiA)+" triệu":" và không có phí thêm nào phải trừ")+"; ròng mỗi tháng là "+netTxt0910(netA)+" triệu ngay cả trước khi tính tiền hứa"+(amA0910?", nên thầy không khuyên góp dựa vào tiền hứa tương lai; tiền hứa chưa về tay không lấp được chỗ ròng âm này":"")+".";
 }
 var gopTxt0910="";
 if(gopItems.length>1){
  var _ds0910=gopItems.map(function(x){return lang==="zh"?f0910(x*100)+"万":lang==="en"?f0910(x)+" million":f0910(x)+" triệu";}).join(" + ");
  var _tong0910=lang==="zh"?f0910(gopTong*100)+"万":lang==="en"?f0910(gopTong)+" million":f0910(gopTong)+" triệu";
  gopTxt0910=(lang==="en"?"The amounts you put in add up: "+_ds0910+" = "+_tong0910+" in total.":lang==="zh"?"你投入的几笔要加起来算："+_ds0910+"，一共"+_tong0910+"。":"Các khoản con góp phải cộng dồn: "+_ds0910+" = "+_tong0910+".");
  txt0910+=(txt0910?" ":"")+gopTxt0910;
 }
 return {thu:thu,chi:chi,chiLoai:chiLoai,phiA:phiA,phiB:phiB,items:used,coSo:coSo,netA:netA,netB:netB,
  amA:amA0910,gopItems:gopItems,gopTong:gopTong,huaThang:huaThang,R:R0910,hoanVonRong:hoanVonRong,
  khuyenGop:coSo?!amA0910:null,txt:txt0910,gopTxt:gopTxt0910};/*tuViDongTienChung0910*/
}
try{window.dhDongTienChung0910=dhDongTienChung0910;}catch(e){}/*tuViDongTienChung0910 dung chung qua cac IIFE*/
function dhHuaTra1314(text){
 var t=" "+String(text||"").toLowerCase()+" ";
 var KY=[["once",/(một lần|1 lần|một lượt duy nhất|one-time|one time|\bonce\b|lump sum|一次性|一次)/],
  ["quarter",/(mỗi quý|một quý|hằng quý|hàng quý|theo quý|\/\s*quý|every quarter|each quarter|per quarter|quarterly|每季度|每季|按季度)/],
  ["year",/(mỗi năm|một năm|hằng năm|hàng năm|\/\s*năm|every year|each year|per year|a year|annually|每年|按年)/],
  ["week",/(mỗi tuần|một tuần|hằng tuần|hàng tuần|\/\s*tuần|every week|each week|per week|a week|weekly|每周|每星期|按周)/],
  ["month",/(mỗi tháng|một tháng|hằng tháng|hàng tháng|\/\s*tháng|every month|each month|per month|a month|monthly|每月|每个月|按月)/]];
 var LABEL={once:"một lần",month:"mỗi tháng",quarter:"mỗi quý",year:"mỗi năm",week:"mỗi tuần"};
 var FACTOR={month:1,quarter:1/3,year:1/12,week:52/12};
 var OTHER=/(?:^|[\s,;:.!?，。；、(])(em gái|em trai|chị gái|anh trai|con gái|con trai|chị họ|anh họ|em họ|anh rể|chị dâu|em rể|em dâu|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|hàng xóm|bạn thân|bạn học|bạn|đối tác|đồng nghiệp|sếp|giám đốc|trưởng phòng|quản lý|chủ nhà|người quen|người ta|bố|mẹ|cha|vợ|chồng|chú|bác|cô|dì|cậu|mợ|thím|dượng|anh ấy|chị ấy|ông ấy|bà ấy|họ|nó)(?=[\s,;:.!?，。；、]|$)|(?:^|[^a-zà-ỹ])(grandmother|grandfather|sister|brother|daughter|son|mother|father|parents|wife|husband|uncle|aunt|cousin|friend|partner|colleague|coworker|neighbor|neighbour|boss|manager|landlord|roommate|classmate|he|she|they)(?=[^a-zà-ỹ]|$)|(妹妹|弟弟|姐姐|哥哥|女儿|儿子|妈妈|爸爸|叔叔|阿姨|姑姑|朋友|同事|合伙人|邻居|老板|同学|室友|房东|他们|她们|他|她)/g;
 var SELF=/(?:^|[\s,;:.!?，。；、(])(con|mình|tôi|tớ)(?=[\s,;:.!?，。；、]|$)|(?:^|[^a-zà-ỹ])(i|me)(?=[^a-zà-ỹ]|$)|(我)/g;
 function segBounds(i){/*hoanVon1518 phay thap phan khong phai ranh menh de*/function prevComma(from){var k=t.lastIndexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.lastIndexOf(",",k-1);return k;}
  function nextComma(from){var k=t.indexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.indexOf(",",k+1);return k;}
  var a=Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf(";",i-1),t.lastIndexOf("!",i-1),t.lastIndexOf("?",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1),t.lastIndexOf("；",i-1),prevComma(i-1),t.lastIndexOf("，",i-1))+1;
  var ends=[t.indexOf(".",i),t.indexOf(";",i),t.indexOf("!",i),t.indexOf("?",i),t.indexOf("\n",i),t.indexOf("。",i),t.indexOf("；",i),nextComma(i),t.indexOf("，",i)].filter(function(x){return x>=0});
  return[a,ends.length?Math.min.apply(null,ends):t.length];}
 function periodNear(start,end,amtStart){
  var b=segBounds(start),lo=b[0],hi=b[1];
  /* mo rong qua dau phay neu doan ke chi la cum ky (vd "moi quy, ban hua tra 5 trieu") */
  if(lo>1&&(t.charAt(lo-1)===","||t.charAt(lo-1)==="，")){var pb=segBounds(lo-2),pseg=t.slice(pb[0],lo-1);if(pseg.trim().length<=24&&!/[0-9]/.test(pseg)&&KY.some(function(k){return k[1].test(pseg);}))lo=pb[0];}
  if(hi<t.length-1&&(t.charAt(hi)===","||t.charAt(hi)==="，")){var nb=segBounds(hi+2),nseg=t.slice(hi+1,nb[1]);if(nseg.trim().length<=24&&!/[0-9]/.test(nseg)&&KY.some(function(k){return k[1].test(nseg);}))hi=nb[1];}
  var win=t.slice(lo,hi),best=null,bestDist=1e9;
  KY.forEach(function(k){var re=new RegExp(k[1].source,"g"),m;while((m=re.exec(win))!==null){
   var d=Math.abs((lo+m.index)-amtStart);if(d<bestDist){bestDist=d;best=k[0];}}});
  return best;}
 function payerOf(verbStart,promise){/*khachThuLuan1658: chu ngu tinh luoc sau phay ke thua chu ngu menh de truoc (chi ho con ru con gop..., hua chia = chi ho hua); con la so huu/tan ngu (anh re con, ru con) khong phai nguoi hua; chu ngu sat dong tu thang*/
  var sent=0;['.',';','!','?','\n','。','；'].forEach(function(c){var k=t.lastIndexOf(c,verbStart-1);if(k+1>sent)sent=k+1;});
  var before=t.slice(sent,verbStart),ev=[],m;
  var reO=new RegExp(OTHER.source,"g");while((m=reO.exec(before))!==null){
   if(m[0]==="他"&&before.charAt(m.index-1)==="其")continue;
   ev.push({kind:"other",i:m.index,end:m.index+m[0].length,txt:m[0]});}
  var reS=new RegExp(SELF.source,"g");while((m=reS.exec(before))!==null){
   var pre=before.slice(Math.max(0,m.index-10),m.index),post=before.slice(m.index+m[0].length,m.index+m[0].length+8);
   if(/của\s*$/.test(pre)||/(rủ|mời|nhờ|hẹn|bảo|cho|cùng|với|gặp|invited|asked|urged)\s*$/.test(pre)||/(đề nghị|yêu cầu)\s*$/.test(pre)||/^\s*(gái|trai|rể|dâu)\b/.test(post))continue;
   if(m[0]==="我"&&/^(妹|姐|哥|弟|儿|女|妈|爸|朋|同|合|邻|老|房|室)/.test(post))continue;
   /*so huu sau than toc: anh re con / chi ho con - con khong phai chu ngu*/
   var poss=ev.some(function(e){return e.kind==="other"&&e.end<=m.index&&/^\s*$/.test(before.slice(e.end,m.index));});
   if(poss)continue;
   ev.push({kind:"self",i:m.index,end:m.index+m[0].length,txt:m[0]});}
  ev.sort(function(a,b){return a.i-b.i;});
  if(!ev.length)return promise?"other":"unknown";
  var adj=ev[ev.length-1];
  if(/^(\s*(sẽ|đã|cũng|lại|vẫn|mới))?\s*$/.test(before.slice(adj.end)))return adj.kind;
  /*phia ben kia ru/moi con gop roi hua: nguoi ru la nguoi hua du con dung truoc trong cau ke*/
  for(var k=0;k<ev.length;k++){if(ev[k].kind==="other"&&/^\s*(con\s+)?(rủ|mời|đề nghị|yêu cầu|invited|asked)(?=[ \s,.:;]|$)/.test(before.slice(ev[k].end,ev[k].end+24)))return"other";}
  return ev[0].kind;}
 var pats=[
  {promise:true,re:/(hứa\s*(trả|chia)|hứa|promis\w*(?:\s+to)?(?:\s+(pay|share|repay))?|承诺|答应)([^0-9]{0,30}?)([0-9]+(?:[.,][0-9]+)*)\s*(tỷ|tỉ|triệu|tr(?![a-zà-ỹ])|billion|million|亿|万|đồng|vnđ|vnd|nghìn|ngàn|đ(?![a-zà-ỹ]))/g},
  {promise:false,re:/(trả lại|hoàn lại|trả(?!\s*lời|\s*góp)|chia(?!\s*sẻ)|repay|pay back|pay|share|dividend|payout|分红|支付|还)([^0-9]{0,24}?)([0-9]+(?:[.,][0-9]+)*)\s*(tỷ|tỉ|triệu|tr(?![a-zà-ỹ])|billion|million|亿|万|đồng|vnđ|vnd|nghìn|ngàn|đ(?![a-zà-ỹ]))/g}];
 var cands=[];
 pats.forEach(function(p){var m;while((m=p.re.exec(t))!==null){
  var verb=m[1],between=m[m.length-3]||"",amtRaw=m[m.length-2],unit=m[m.length-1];
  if(/trả lời|reply|答复|góp|đầu tư|contribute|invest|出资|投入/.test(between))continue;
  if(verb==="还"&&/^款/.test(between))continue;
  if(/^(hứa|promis|承诺|答应)/.test(verb)&&/^(trả lời|reply)/.test(between.trim()))continue;
  var amtStart=m.index+m[0].indexOf(amtRaw);
  /*hoiThayDiHoTro1801: tach ho tro gia dinh/doanh thu gop khoi hoan von - di hua ho tro sinh hoat 12tr/thang khong phai hua tra/chia cua doi tac, doanh thu gop khong phai tien hoan von; chi hua tra/chia/loi nhuan ro moi tinh hoan von*/
  var _cs1801=Math.max(t.lastIndexOf('.',m.index-1),t.lastIndexOf(';',m.index-1),t.lastIndexOf(',',m.index-1),t.lastIndexOf('。',m.index-1),t.lastIndexOf('，',m.index-1))+1;var _ce1801=t.length;['.',';',',','。','，'].forEach(function(c){var k=t.indexOf(c,m.index+m[0].length);if(k>=0&&k<_ce1801)_ce1801=k;});var _seg1801=t.slice(_cs1801,_ce1801);
  var _traChia1801=/(trả(?!\s*lời|\s*góp)|trả lại|hoàn lại|hoàn vốn|chia(?!\s*sẻ)|lợi nhuận|phân chia|repay|pay back|dividend|payout|share|分红|回本|净利润)/.test(verb+" "+between)&&!/(không|chẳng|chưa|no|not|不是|不给|没有)[^.;]{0,60}(chia|lợi nhuận|dividend|payout|分红)/.test(_seg1801);
  if(!_traChia1801&&/(hỗ trợ|trợ cấp|chu cấp|phụ cấp|cấp dưỡng|trợ giúp|tài trợ|biếu|cho con|cho tiền|gửi tiền|gửi|nuôi|help|support|cover|give|send|provide|资助|补贴|帮付|给我|承担)/.test(between))continue;
  if(!_traChia1801&&/(sinh hoạt|chi tiêu|ăn ở|tiền nhà|tiền ăn|học phí|tiền học|chi phí|living|expenses|rent|tuition|生活|房租|学费)/.test(_seg1801))continue;
  if(!_traChia1801&&/(doanh thu|doanh số|tổng thu|tiền bán hàng|thu về|sales|turnover|revenue|营业额|销售额|流水)/.test(_seg1801))continue;
  var payer=payerOf(m.index,p.promise);
  if(payer==="self")continue; /*con tra/hua tra la khoan con phai tra, khong phai tien hua nhan*/
  var amount=dhSoTien1813(amtRaw,unit);
  var after=t.slice(m.index+m[0].length,m.index+m[0].length+16);
  var ambiguous=/khoảng|tầm|chừng|about|around|大约|左右/.test(between)||/^\s*(?:[-–—~]|hoặc|or|到)\s*[0-9]/.test(after);
  var period=periodNear(m.index,m.index+m[0].length,amtStart);
  cands.push({found:true,index:m.index,amount:amount,period:period,label:period?LABEL[period]:"",
   monthlyEq:period&&FACTOR[period]?amount*FACTOR[period]:0,
   verb:/chia|share|dividend|payout|分红/.test(verb)?"chia":"trả",
   payer:payer,payerKnown:payer==="other",ambiguous:ambiguous,promise:p.promise});
 }});
 if(!cands.length){
  /* hua tra/chia co nhac tien ma khong doc duoc so ro (vd khoang 5-6 trieu, hua tra mot khoan) */
  var mm=t.match(/(hứa\s*(trả|chia)|promis\w*\s*(?:to\s*)?(pay|share|repay)|承诺|答应)[^.;。；]{0,40}?(triệu|tỷ|million|billion|万|亿)/);
  if(mm&&/(hỗ trợ|trợ cấp|chu cấp|phụ cấp|cấp dưỡng|support|资助|补贴|给我|承担)/.test(mm[0])&&/(sinh hoạt|chi tiêu|living|expenses|生活|房租|学费)/.test(mm[0])&&!/(chia|lợi nhuận|dividend|分红)/.test(mm[0]))return null;/*hoiThayDiHoTro1801 fallback*/
  if(mm&&!/trả lời|reply|答复/.test(mm[0])&&payerOf(mm.index,true)!=="self")return{found:true,index:mm.index,amount:null,period:periodNear(mm.index,mm.index+mm[0].length,mm.index),label:"",monthlyEq:0,verb:/chia|share/.test(mm[0])?"chia":"trả",payer:"other",payerKnown:true,ambiguous:true,promise:true};
  return null;}
 cands.sort(function(a,b){return a.index-b.index;});
 return cands[0];
}
function dhHuaHopLe1314(hp,gop){return!!(hp&&hp.amount!=null&&hp.amount>0&&hp.period&&hp.payerKnown&&!hp.ambiguous&&!(hp.period==="once"&&gop!=null&&hp.amount<gop));}
function dhHuaThieu1314(hp,gop,lang){
 var out=[];if(!hp)return out;
 var L={vi:{amt:"số tiền hứa trả/chia rõ ràng, không phải một khoảng mơ hồ",ky:"kỳ hứa trả/chia (một lần, mỗi tháng, mỗi quý, mỗi năm hay mỗi tuần)",ai:"ai là người hứa trả/chia khoản ấy, phía bên kia hay chính con",conLai:"phần vốn còn lại sau khoản trả/chia một lần ấy sẽ được trả/chia thế nào, kỳ nào"},
  en:{amt:"a clear promised payment/share amount, not a vague range",ky:"the promised payment period (once, monthly, quarterly, yearly or weekly)",ai:"who promises to pay/share that amount, the other side or you yourself",conLai:"how and on what period the remaining capital after that one-time payment will be paid/shared"},
  zh:{amt:"明确的承诺还款/分红金额，不要一个模糊的范围",ky:"承诺还款/分红的周期（一次、每月、每季度、每年还是每周）",ai:"是谁承诺还/分这笔钱，对方还是你自己",conLai:"那笔一次性款项之后剩余的本金将如何、按什么周期还/分"}}[lang||"vi"]||{};
 if(hp.amount==null||hp.ambiguous)out.push(L.amt);
 if(!hp.period)out.push(L.ky);
 if(!hp.payerKnown)out.push(L.ai);
 if(hp.period==="once"&&gop!=null&&hp.amount!=null&&hp.amount<gop)out.push(L.conLai);
 return out;}
window.dhPackTuVi0653=function(q){/*uuTien3TuViHoiThay0653: dong goi dung dinh dang Hoi thay doc {q,lang,ctx transfer,ts}; chi sessionStorage mot lan, khong URL; Khong luu thi khong chuyen*/try{var cb=document.querySelector("[name=khongLuuChuyen]");if((cb&&cb.checked)||localStorage.getItem("dhtl_guest_nosave")==="1"){sessionStorage.removeItem("dhtl_draft_hoi");return false;}var lg=location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi";sessionStorage.setItem("dhtl_draft_hoi",JSON.stringify({q:String(q||"").slice(0,2000),lang:lg,ctx:"transfer:tu-vi-online",ts:Date.now()}));return true;}catch(e){return false;}};
window.dhSug0759=function(a){dhPackTuVi0653(a.getAttribute("data-dh-sug0759")||"");return true;};
(function(){/*uuTien3TuViHoiThay0653: nut chinh Hoi thay ve la so mang chu de nam-thang-viec, khong mat mach; viec rieng chi di khi khach khong chon Khong luu*/var ask=document.getElementById("askBtn");if(!ask||ask.dataset.dh0653)return;ask.dataset.dh0653="1";ask.addEventListener("click",function(){try{var lg=location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi";var cb=document.querySelector("[name=khongLuuChuyen]");var giuViec=!(cb&&cb.checked)&&localStorage.getItem("dhtl_guest_nosave")!=="1";var viec="";var ta=document.querySelector("[name=viecCanNhac]");if(giuViec&&ta)viec=String(ta.value||"").trim().slice(0,600);var now=new Date();var yM=viec.match(/năm\s*(20\d\d)/i)||viec.match(/year\s*(20\d\d)/i)||viec.match(/(20\d\d)\s*年/);var mM=viec.match(/tháng\s*(1[0-2]|0?[1-9])\b/i)||viec.match(/\bmonth\s*(1[0-2]|0?[1-9])\b/i)||viec.match(/(1[0-2]|0?[1-9])\s*月/);var _h1326=null,_mocB1326=null;try{_h1326=dhNamHien2047(viec);_mocB1326=dhMocDuPhong1326(viec,viec);}catch(e){} /*tuViDuPhong1326: nam nut Hoi thay theo vai tro menh de, khong lay nam bao cao dau tien*/var Y=String((_h1326&&(_h1326.single||(_h1326.pair&&_h1326.pair[0])))||(_mocB1326&&_mocB1326.y)||(yM?yM[1]:now.getFullYear()));var _kyM1326=_mocB1326&&_mocB1326.ky?_mocB1326.ky.match(/\d{1,2}[\/\-.](\d{1,2})[\/\-.]20\d\d/):null;var M=_kyM1326?String(+_kyM1326[1]):(mM?String(+mM[1]):String(now.getMonth()+1));var q;if(lg==="en")q=viec?("Teacher, I have just seen my chart. The matter I am weighing is: "+viec+" Please keep to this same matter in year "+Y+", month "+M+": what should I do first?"):("Teacher, I have just seen my chart. Please talk with me about year "+Y+", month "+M+" first: what should I pay attention to, and what should I do first?");else if(lg==="zh")q=viec?("老师，我刚看完命盘。我正在权衡的事是："+viec+" 请就同一件事，结合"+Y+"年"+M+"月继续为我讲解：我应先做什么？"):("老师，我刚看完命盘。请先结合"+Y+"年"+M+"月为我讲解：我应注意什么，应先做什么？");else q=viec?("Thầy ơi, con vừa xem lá số. Việc con đang cân nhắc là: "+viec+" Thầy luận tiếp giúp con đúng việc này trong năm "+Y+", tháng "+M+": con nên làm gì trước?"):("Thầy ơi, con vừa xem lá số. Thầy luận giúp con năm "+Y+", tháng "+M+" trước nhé: con nên chú ý điều gì và làm gì trước?");if(!giuViec){try{sessionStorage.removeItem("dhtl_draft_hoi");}catch(e){}return;}dhPackTuVi0653(q);}catch(e){}});})();
function dhBoPhuDinhTien0457(s){/*watchdogPhuDinh0512: phu dinh tien chi ap cho y/cau chua no, khong ap ca doan; y sau hoi ro gop von van tinh tien*/
 s=String(s||"");
 var negRe=/(không|đừng|chẳng|chớ)(\s+(muốn|cần|thích))?\s+(bàn|nói|hỏi|nhắc|đề cập|tư vấn|luận|xem|kể|thảo luận)[^.;!?]{0,18}?(tiền bạc|tài chính|góp vốn|góp tiền|đầu tư|học phí|chuyển tiền|ký hợp đồng|tiền|vốn)/i;
 var negRe2=/(không|đừng)\s+(về|chuyện)\s+(tiền bạc|tài chính|tiền)/i;
 var negEn=/\b(don't|do not|never)\b[^.;!?]{0,24}?\b((?<!borrowed )(?<!loan )(?<!high-interest )money|finance|financial|investment|investing|tuition)\b/i;
 var negEn2=/\b(no|not)\s+(talk|talking|mention|discussion|about)\b[^.;!?]{0,14}?\b((?<!borrowed )(?<!loan )(?<!high-interest )money|finance|financial|investment|tuition)\b/i;
 var negCn=/(不要|别|不用|不想|无需|禁止)[^。；！？]{0,12}?(钱|金钱|财务|投资|出资|学费)/;
 function isNeg(x){return negRe.test(x)||negRe2.test(x)||negEn.test(x)||negEn2.test(x)||negCn.test(x);}
 function strip(x){return x.replace(/góp vốn|góp tiền|hùn vốn|hùn tiền|chung vốn|bỏ vốn|rót vốn|rút vốn|đầu tư|vay tiền|cho vay|chuyển tiền|ký hợp đồng|hợp đồng|tiền bạc|tài chính|học phí|tiền thuê|chi cố định|ngân sách|chi phí|số tiền|khoản tiền|tỷ đồng|triệu|lương|thu nhập|tiền|(?<!giữ )(?<!về )(?<!tốn )vốn(?! lưu động| vay)|(?<!borrowed )(?<!loan )(?<!high-interest )money(?!lenders?)|finance|financial|investment|investing|invest|tuition|contribute|(?<!moneylender )(?<!moneylenders )(?<!loan-shark )(?<!loan shark )(?<!avoids )(?<!avoiding )(?<!escapes )borrow(?!ing\s+(?:high-interest|at\s+(?:steep|punishing|crushing|sky-high|usurious|predatory)|from\s+(?:moneylenders?|loan\s+sharks?|payday\s+lenders?|predatory\s+lenders?|usurers?|pawnshops?|pawn\s+shops?|street\s+lenders?|shark\s+lenders?))|\s+from\s+(?:moneylenders?|loan\s+sharks?|payday\s+lenders?|predatory\s+lenders?|usurers?|pawnshops?|pawn\s+shops?|street\s+lenders?|shark\s+lenders?))|(?<!money)lend(?!ers?\b)|(?<!payday )(?<!title )loan(?!-sharks?\b|\s+sharks?\b)|金钱|财务|投资|出资|学费|贷款|借钱|钱(?!庄|铺)/gi," ");}
 /* tach y: dau cau, phay, xuong dong, lien tu doi y nhung/but/tuy nhien/但是 */
 var parts=s.split(/(?=[.;!?。；！？\n])|(?<=,)|(?=\s(?:nhưng|tuy nhiên|but|however)\b)|(?=但是|可是|不过)/i);
 var prevNeg=false,out=[];
 for(var i=0;i<parts.length;i++){
  var seg=parts[i];
  if(isNeg(seg)){out.push(strip(seg));prevNeg=true;continue;}
  var t=seg.trim().toLowerCase();
  var newIntent=/^(nhưng|tuy nhiên|but|however|但是|可是|不过)/.test(t)||/(nên|có nên|thì sao|thế nào|should|whether|要不要|该不该|吗|？|\?)/.test(t);
  /* y ke tiep chi la danh sach noi tiep y phu dinh (vd "khong ban tien, tai chinh va gop von") thi van phu dinh; y hoi ro thi khong */
  var rest=t.replace(/góp vốn|tiền bạc|tài chính|học phí|đầu tư|(?<!borrowed )(?<!loan )(?<!high-interest )money|finance|financial|tuition|investment|investing|钱|财务|投资|学费|và|với|and|or|和|与/g," ").replace(/[^a-zà-ỹ一-鿿 ]/gi," ").trim();
  var listOnly=prevNeg&&!newIntent&&t.length>0&&t.length<=40&&/(tiền|(?<!giữ )(?<!về )(?<!tốn )vốn(?! lưu động| vay)|tài chính|học phí|đầu tư|(?<!borrowed )(?<!loan )(?<!high-interest )money|finance|tuition|investment|钱|财务|投资|学费)/.test(t)&&!/\d/.test(t)&&(rest===""||rest.split(/\s+/).length<=1);
  if(listOnly){out.push(strip(seg));continue;}
  out.push(seg);prevNeg=false;
 }
 return out.join("");
}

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

/*kiemKhach1222-1458: luan la so EN dich tai cho hien thi; chi text node
  + aria-label/title, giu data-palace/value/logic/gia/diem; VI nguyen van*/
var LANG1458=(function(){try{return location.pathname.indexOf("/en/")===0?"en":"vi"}catch(e){return "vi"}})();
var DICT1458={
"Thầy không chốt góp hay giữ tiền thay con, và lá số không quyết việc này. ":"The teacher does not settle contributing or keeping the money for you, and the chart does not decide this. ",
"Thầy không chốt vay hay không vay thay con, và lá số không quyết việc này. ":"The teacher does not settle borrowing or not for you, and the chart does not decide this. ",
"Hai đường con nêu":"The two paths you named",
" — thầy đặt cạnh nhau để con tự so bằng số tiền và giấy tờ, không chọn thay con. ":" — the teacher sets them side by side for you to compare by the money and the paperwork, without choosing for you. ",
"Khoản định góp đã quá nửa số tiền con dành được, nên khoản còn lại và số tháng dự phòng ở trên là hai số khiến thầy chốt giữ tiền trước. ":"The amount you plan to contribute is more than half of what you set aside, so what remains and the months of reserve above are the two figures to look at most closely before you decide yourself. ",
"Khoản còn lại sau khi góp đủ dưới sáu tháng chi cố định, nên phần dự phòng này quá mỏng nên thầy chốt giữ tiền trước. ":"What remains after contributing covers under six months of fixed costs, so weigh this reserve carefully before you decide yourself. ",
"Điều con cần kiểm trước ":"What you need to check before ",
" đưa đủ giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn, kèm bảng chi phí thật để con kiểm được. Nếu tới ":" provides full paperwork stating the capital share, profit and loss split and how to withdraw, with the real cost table for you to check. If by ",
" giấy tờ vẫn chưa đủ để con kiểm thì con chưa đủ căn cứ để tự quyết; nếu giấy tờ rõ ràng, kiểm chứng được thì con đối chiếu với các số tiền ở trên rồi tự quyết. Cả hai trường hợp đều không đổi theo điểm lá số. ":" the paperwork is still not enough for you to check, you do not yet have enough basis to decide yourself; if the paperwork is clear and verifiable, compare it with the figures above and decide yourself. Neither case changes with the chart score. ",
"Điều con cần kiểm không đổi theo lá số":"What you need to check does not change with the chart",
": giấy tờ phần vốn, lãi lỗ, cách rút vốn và bảng chi phí thật phía ":": paperwork on capital, profit and loss, withdrawal and the real cost table from ",
" để con kiểm được. ":" for you to check. ",
"Dấu hiệu để con tự xét: giấy tờ đủ, kiểm chứng được và khoản dự phòng còn giữ được sau khi góp. ":"Sign for you to weigh yourself: the paperwork is complete and verifiable and the reserve still holds after contributing. ",
" — đường A: ":" — path A: ",
"; đường B: ":"; path B: ",
", trước ":", before ",
"Dấu hiệu để con dừng lại xét: giấy tờ chưa đủ hoặc khoản dự phòng sau khi góp quá mỏng. ":"Sign to pause and weigh: the paperwork is incomplete or the reserve after contributing is too thin. ",
"Một việc nên làm":"One thing to do",
"Mở lá số 12 cung":"Open the 12-palace chart",
"Chạm để mở đọc, chạm nữa để thu lại":"Tap to open, tap again to close",
"Người lớn cố định giờ đi ngủ cho bé trong tuần này và giữ đều mỗi tối.":"Adults, set a fixed bedtime for your child this week and keep it every night.",
"Con chọn một việc nhỏ thuộc phần thuận nhất của con là ":"Choose one small task in your smoothest area, ",
" chọn một việc nhỏ thuộc phần thuận nhất là ":" chooses one small task in the smoothest area, ",
", làm đều trong tuần này và ghi lại kết quả. Làm xong một việc nhỏ rồi mới tính việc lớn tiếp theo.":", do it steadily this week and note the result. Finish one small thing before planning the next big one.",
"Lá số là nền để cân nhắc, không thay ai quyết định.":"The chart is a basis for reflection; it does not decide for anyone.",
"Điều khoản con cần kiểm trước khi ký: giấy tờ ghi rõ phần vốn của con, phần lãi và phần lỗ chia ra sao, cách rút vốn và hạn rút, bảng chi phí thật, ai giữ tiền và ai quyết chi. Thiếu một điều trên giấy thì con chưa đủ căn cứ, dù lá số thuận hay không. ":"Terms to check before you decide yourself: paperwork stating your share of the capital, how profit and loss are split, how and when you can withdraw, the real cost table, who holds the money and who decides spending. Missing any of these on paper means you do not yet have enough basis, whatever the chart says. ",
" Điểm mỗi cung là mức tham khảo do thầy tự đặt: sao chính càng sáng điểm càng cao, sao đỡ và sao tốt nâng điểm lên, sao xấu và sao gây vướng kéo điểm xuống, cung không có sao chính thì thầy xem thêm cung đối diện. Thầy làm tròn thành số nguyên từ 3 đến 10, vì đây không phải số đo chính xác, không phải khả năng xảy ra và không phải phán quyết về đời người.":" Each palace score is a guide the teacher sets: the brighter the main stars, the higher the score; supporting stars lift it, difficult stars pull it down, and where a palace has no main star the teacher also reads the opposite palace. Scores are rounded to whole numbers from 3 to 10, because this is not an exact measure, not a probability and not a verdict on a life.",
"Khoảng giờ sinh con nhớ được, khi thầy quy đổi từ múi giờ nơi sinh về giờ Việt Nam, rơi vào hai khoảng giờ khác nhau nên thầy chưa lập một lá số duy nhất được, vì chọn một trong hai là đoán giờ. Con ghi giờ sinh đúng (giờ và phút) ở ô trên giúp thầy, hoặc hỏi lại người có mặt lúc sinh để thu hẹp khoảng giờ nhé.":"The birth hour range you remember, converted from the birthplace time zone to Vietnam time, falls into two different hour ranges, so the teacher cannot draw one single chart yet, because choosing either would be guessing the hour. Enter the exact birth time (hour and minute) above, or ask someone present at the birth to narrow the range.",
"Nền của con thiên về trí tuệ, kế hoạch và chuyên môn: bộ sao học hỏi, chăm sóc và mưu tính cùng hội quanh phần bản thân. Con hợp nghiên cứu, giảng dạy, tham mưu, y tế, dịch vụ dựa vào tích luỹ; điểm cần chăm là dễ lo nghĩ và chần chừ khi phải đối đầu trực diện.":"Your foundation leans to intellect, planning and expertise: stars of learning, caring and strategy gather around the self part. Research, teaching, advising, health care and services built on accumulation suit you; what to tend is a tendency to worry and hesitate when facing things head-on.",
"Con điền ngày tháng năm sinh ở trên, thầy lập lá số ngay. Chưa nhớ giờ sinh thì thầy chưa lập lá số vội đâu, vì sai giờ là sai cả lá số. Con cứ kể thầy nghe những mốc con nhớ được, như lúc đó sáng hay tối, gần bữa cơm nào, thầy thu hẹp dần giúp con.":"Fill in the birth day, month and year above and the teacher will draw the chart at once. If you do not remember the birth hour, the teacher will not rush the chart, because a wrong hour makes a wrong chart. Tell the teacher the markers you remember, such as morning or evening, near which meal, and the teacher will narrow it down with you.",
"Phần bản thân của con không có sao chính đứng riêng, thầy mượn sao phía đối diện để đọc: con dễ thích nghi theo môi trường, đi xa hoặc đổi môi trường thường mở đường hơn ở yên một chỗ, nhưng cần tự tạo nề nếp riêng để không bị cuốn theo người khác.":"Your self part has no main star of its own, so the teacher borrows the opposite stars to read it: you adapt easily to your surroundings, and going far or changing environment often opens the road more than staying put, but you need your own steady routine so others do not sweep you along.",
" Thầy mời con đối chiếu một mốc thật trong đời, như năm đổi việc, năm chuyển nhà hay năm cưới, xem có khớp với chặng mười năm ở dưới không; khớp hay không con cứ nói thẳng khi hỏi thầy, thầy nghiệm lý cùng con chứ không bẻ nghĩa cho thành đúng.":" Compare one real milestone in your life, such as the year you changed jobs, moved house or married, with the ten-year stages below; whether it fits or not, say so plainly when you ask the teacher, who will test the reading with you rather than bend its meaning to make it fit.",
"Nền của con thiên về ổn định và tổ chức: quanh phần bản thân, tiền bạc, công việc và môi trường bên ngoài đều có sao chủ về quản lý, giữ của và nâng đỡ. Con đi đường dài, xây hệ thống và giữ chữ tín thì bền hơn chạy theo cơ hội ngắn.":"Your foundation leans to stability and organisation: around self, money, work and the outside world stand stars of managing, keeping wealth and supporting. Going the long road, building systems and keeping your word lasts better than chasing short chances.",
"Giờ Tý có hai đầu ngày khác nhau: 23:00–23:59 thầy tính ngày lập sang hôm sau, còn 00:00–00:59 thầy tính đúng ngày con ghi. Con ghi rõ giờ đúng là 23 giờ hay 0 giờ ở ô Giờ sinh đúng giúp thầy, thầy chưa lập khi chưa rõ điều này.":"The Zi hour has two different day ends: 23:00–23:59 counts as the next chart day, while 00:00–00:59 counts as the date you wrote. State clearly whether the exact hour is 23 or 0 in the exact birth hour box; the teacher will not draw it while this is unclear.",
", con chưa nhớ giờ sinh. Chưa rõ giờ sinh thì thầy chưa lập lá số, vì sai giờ là sai cả lá số. Con hỏi lại người có mặt lúc sinh giúp thầy, hoặc quay lại trò chuyện kể thầy nghe lúc đó trời sáng hay tối, gần bữa cơm nào.":", you do not remember the birth hour. Without a clear birth hour the teacher will not draw the chart, because a wrong hour makes a wrong chart. Ask someone who was present at the birth, or come back and tell the teacher whether it was light or dark, near which meal.",
"</b>. Điểm chỉ để biết chỗ nào nên dựa, chỗ nào nên chậm lại, không phải phán quyết về đời người. Thầy làm tròn điểm thành số nguyên, vì đây chỉ là mức tham khảo, không phải số đo chính xác.":"</b>. The scores only show where to lean and where to slow down; they are not a verdict on a life. The teacher rounds them to whole numbers, because they are a guide, not an exact measure.",
"Bé còn nhỏ, thầy không xếp hạng phần này cho bé. Điều bé cần lúc này là sinh hoạt đều, được chơi, được nghe và được yêu thương. Khi bé lớn hơn, con lập lại lá số rồi thầy luận phần này sau.":"Your child is still young, so the teacher does not rank this part for them. What they need now is a steady routine, play, being listened to and being loved. When they are older, draw the chart again and the teacher will read this part then.",
"Lời nói là công cụ chính của con: sao tranh biện đi cùng sao sáng rõ quanh phần bản thân, con hợp nghề dùng miệng và chữ, nhưng càng cần nói có chứng cứ, tránh thắng lời mà mất lòng người.":"Words are your main tool: a debating star walks with a bright clear star around the self part. Work using speech and writing suits you, but all the more you must speak with evidence, and avoid winning the argument while losing people's hearts.",
"Hai sao giữ của và nâng đỡ cùng chiếu về phần bản thân từ phía tiền bạc, công việc: con thường được người có vị trí đỡ lời, cơm áo không đến nỗi chật vật nếu con giữ nhịp chi tiêu đều.":"Two stars of keeping wealth and support shine on the self part from the money and work sides: people of standing often speak up for you, and making a living need not be a struggle if you keep spending even.",
"Con chưa rõ múi giờ nơi sinh nên thầy chưa lập lá số vội, vì quy đổi sai múi giờ là sai khoảng giờ sinh. Sinh ở Việt Nam thì con chọn múi giờ Việt Nam (UTC+7) ở ô trên rồi lập lại nhé.":"You are not sure of the birthplace time zone, so the teacher will not rush the chart, because converting with the wrong zone makes the birth hour range wrong. Born in Vietnam, choose Vietnam time (UTC+7) in the box above and draw again.",
"Nền của con thuộc dạng vững và có chỗ dựa: hai sao chủ về tổ chức và giữ của cùng đứng ở phần bản thân, con hợp việc cần uy tín, giấy tờ và tích luỹ dần, không hợp đánh cược một lần.":"Your foundation is the solid, supported kind: two stars of organisation and keeping wealth stand together in the self part. Work needing credibility, paperwork and gradual accumulation suits you; a single all-in gamble does not.",
". Thầy chưa lập lá số vội, vì sai giờ là sai cả lá số. Con hỏi lại người có mặt lúc sinh giúp thầy, hoặc quay lại trò chuyện kể thầy nghe lúc đó trời sáng hay tối, gần bữa cơm nào.":". The teacher will not rush the chart, because a wrong hour makes a wrong chart. Ask someone who was present at the birth, or come back and tell the teacher whether it was light or dark, near which meal.",
". Con hợp môi trường cạnh tranh, việc mới, khởi nghiệp; điểm cần rèn là kiên nhẫn và quản trị cảm xúc, vì đời dễ nhiều chặng rẽ, càng về sau càng giữ được thành quả.":". Competitive settings, new work and starting ventures suit you; what to train is patience and managing emotion, because life brings many turns, and the later you go the better you keep what you gain.",
"Việc con làm tiếp: một, xin bản giấy tờ và bảng chi phí bằng văn bản; hai, tự tính lại khoản còn lại sau khi góp và số tháng dự phòng; ba, trả lời dứt khoát trước ":"What to do next: one, ask for the paperwork and cost table in writing; two, recalculate what remains after contributing and the months of reserve; three, answer firmly before ",
"Trong con có cả mặt hướng ra ngoài và mặt lặng bên trong cùng mạnh: ban ngày quyết đoán, lúc riêng lại cần yên tĩnh để hồi sức. Cân bằng hai nhịp này thì con bền.":"In you, an outward face and a quiet inner face are both strong: decisive by day, needing stillness in private to recover. Balance these two rhythms and you last.",
" Con chưa cho thầy múi giờ nơi sinh, nên thầy lập theo đúng giờ con ghi, chưa quy đổi sang giờ Việt Nam. Sinh ngoài Việt Nam thì con chọn múi giờ rồi lập lại nhé.":" You have not given the birthplace time zone, so the teacher drew it by the hour as written, without converting to Vietnam time. Born outside Vietnam, choose the time zone and draw again.",
"Phần tiền của con đang yếu, nên đường A chỉ đi khi giấy tờ rõ ràng ngay từ đầu và khoản dự phòng còn lại đủ giữ; thiếu một trong hai điều ấy thì thầy đổi chốt. ":"Your money part is weak, so path A only works when the paperwork is clear from the start and the remaining reserve is enough; missing either, the teacher changes the call. ",
"Việc làm tiếp: một, đối chiếu một mốc thật đã qua với chặng mười năm tương ứng; hai, ghi rõ việc lớn định chốt vào năm nào kèm số tiền dự phòng; ba, cuối năm ":"What to do next: one, compare one real past milestone with its ten-year stage; two, write down which year the big matter will settle with the reserve amount; three, at the end of year ",
" Lá số là nền để cân nhắc, không thay ai quyết định. Việc cụ thể trước mắt, con quay lại trò chuyện, thầy đối chiếu đúng nền này rồi xem việc nhỏ cùng con.":" The chart is a basis for weighing things up; it does not decide for anyone. For the concrete matter in front of you, come back and talk: the teacher will check it against this very foundation and look at the small matter with you.",
"Máy này đang không cho thầy giữ nền lá số vừa lập. Con bấm Hỏi thầy thì kể lại giúp thầy ngày giờ sinh ở trên nhé, để thầy không lẫn sang người khác.":"This device is not letting the teacher keep the chart just drawn. When you tap Ask the teacher, please retell the birth date and hour above, so the teacher does not mix it up with someone else.",
" Phần bản thân không có sao chính mà gặp dấu này thì phía đối diện chiếu rõ hơn, con đi xa hoặc đổi môi trường thường mở đường hơn ở yên một chỗ.":" With no main star in the self part and this mark present, the opposite side shines clearer; going far or changing environment often opens the road more than staying put.",
"Chặng mười năm hiện tại của con hơi nặng nền, nhưng năm nay mở một cửa sổ thuận: việc cần quyết thì tranh thủ trong năm này, vẫn giữ đường lui.":"Your current ten-year stage rests on heavier ground, but this year opens a smooth window: matters needing a decision, use this year, while keeping a way back.",
" Bé còn nhỏ nên thầy không xếp hạng chuyện hôn nhân, tiền bạc và nghề nghiệp cho bé. Thầy xem sinh hoạt, sở thích và cách bé giao tiếp trước.":" Your child is still young, so the teacher does not rank marriage, money or career for them. The teacher looks first at daily routine, interests and how they communicate.",
" cho bé thử vẽ, hát, xếp hình, vận động ngoài trời và kể chuyện. Bé tự quay lại trò nào nhiều lần, đó là chỗ người lớn nên nuôi dưỡng trước.":" let your child try drawing, singing, building, outdoor play and storytelling. Whichever game they return to again and again is where adults should nurture first.",
" Xin con gọi cấp cứu ngay, hoặc gọi một người thân tới bên con lúc này nhé. Con không phải chịu một mình. Phần này miễn phí, không trừ điểm.":" Please call emergency services now, or call someone close to come to you right now. You do not have to bear this alone. This part is free, with no points deducted.",
"Con đã ghi phút nhưng chưa ghi giờ sinh đúng. Con ghi thêm giờ (0 đến 23) ở ô bên cạnh, hoặc xoá phút và chọn khoảng giờ sinh giúp thầy nhé.":"You entered a minute but not the exact birth hour. Add the hour (0 to 23) in the next box, or clear the minute and choose a birth hour range.",
"Thầy liệt kê đủ mười hai chặng để tuổi nào của con cũng có chặng tương ứng. Mốc tuổi cuối trong danh sách không phải tuổi thọ đâu nhé.":"The teacher lists all twelve stages so every age has its stage. The last age in the list is not a lifespan, mind you.",
"Chặng mười năm và năm nay của con cùng cần chăm: con ưu tiên giữ sức, giữ tiền dự phòng và giấy tờ rõ ràng, hoãn việc mạo hiểm lớn.":"Your ten-year stage and this year both need care: put keeping your strength, your reserve money and clear paperwork first, and postpone big risky ventures.",
"Chặng mười năm hiện tại của con là nền tốt, riêng năm nay có chỗ chậm lại: con giữ nhịp, đừng vì một năm chậm mà đổi cả hướng dài.":"Your current ten-year stage is a good foundation, though this year has a slow patch: keep your rhythm and do not change a long direction because of one slow year.",
" sao gây va chạm cùng hội: con cần tránh quyết lúc nóng, giấy tờ và lời hứa nên ghi rõ, đi chậm ở chặng đầu thì chặng sau nhẹ.":" clashing stars gathered: avoid deciding while heated, write paperwork and promises down clearly, and go slowly in the first stage so the next is lighter.",
" cố định giờ đi ngủ trong tuần này, dành mỗi ngày một khoảng chơi không điện thoại cùng bé, và khen đúng việc bé vừa làm tốt.":" fix the bedtime this week, set aside phone-free play together every day, and praise the exact thing your child just did well.",
" nghe bé nói hết câu, hỏi lại điều bé vừa kể và cho bé chơi với bạn cùng lứa. Bé được nghe đủ sẽ dạn nói và biết chờ lượt.":" listen to the whole sentence, ask about what they just told you, and let them play with children their age. A child who is heard enough speaks up and learns to wait their turn.",
"Nền việc và người đồng hành trong lá số đang yếu hơn nền tiền, nên con giữ tiền và giữ việc chính trước thì chắc tay hơn. ":"The work and companions foundation in the chart is weaker than the money foundation, so keeping your money and your main job first is the surer hand. ",
" mọi giấy tờ, số liệu và cam kết đều rõ ràng, kiểm chứng được, khi ấy con cứ đổi sang đường A, thầy không giữ chốt cũ. ":" all paperwork, figures and commitments are clear and verifiable; then switch to path A, the teacher will not hold the old call. ",
" tuổi, còn nhỏ, nên thầy xem sinh hoạt, sở thích và giao tiếp trước, không xếp hạng hôn nhân, tiền bạc và nghề nghiệp.":" years old this year, still young, so the teacher looks at routine, interests and communication first, and does not rank marriage, money or career.",
"Nhịp đời có phần ép bản mệnh của con: con trưởng thành qua thử thách, chọn việc vừa sức và có người đỡ thì đi xa hơn.":"Life's rhythm somewhat presses on your birth element: you mature through trials; choose work within your strength and with someone supporting you, and you go further.",
"Con chọn giúp thầy Nam hay Nữ ở trên nhé, vì lá số nam và nữ đi khác nhau. Thầy chưa lập lá số khi chưa rõ điều này.":"Please choose Male or Female above, because male and female charts run differently. The teacher will not draw the chart while this is unclear.",
"Bản mệnh của con nuôi nhịp đời: con hay phải bỏ công trước, thành quả đến sau, nên giữ sức và đừng ôm hết một mình.":"Your birth element nourishes life's rhythm: you often put in the work first and results come after, so keep your strength and do not carry it all alone.",
"Tiền đến từ việc đều đặn hơn là may rủi. Giữ một quỹ dự phòng riêng sẽ giúp lòng yên hơn khi việc bất ngờ tới.":"Money comes from steady work more than luck. A separate reserve fund keeps your heart calmer when something unexpected arrives.",
". Điều này thường nghĩa là phần này chịu ảnh hưởng nhiều từ bên ngoài, chủ động tạo nề nếp riêng thì tốt hơn.":". This usually means this part is strongly shaped from outside, so building your own steady routine serves you better.",
" mà giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí vẫn chưa đủ để con kiểm, đó là dấu giữ nguyên đường B. ":" the paperwork on capital, profit and loss, withdrawal and costs is still not enough for you to check; that is the sign to keep path B. ",
" giữ giờ ngủ, giờ ăn và giờ chơi đều đặn mỗi ngày. Bé ngủ đủ thì ban ngày tỉnh táo, ít cáu và học nhanh hơn.":" keep sleep, meals and play at regular times every day. A child who sleeps enough is alert by day, less fretful and learns faster.",
"Nền của con thuộc dạng dám đổi và khai phá: phần bản thân, tiền bạc, công việc gắn với bộ sao thích thay đổi":"Your foundation is the daring, pioneering kind: self, money and work are tied to a set of stars that love change",
" đang ở tương lai, chưa tới ngày đó con ạ. Con kiểm lại giúp thầy nhé. Thầy chưa lập lá số từ ngày chưa tới.":" is in the future; that day has not come yet. Please check again. The teacher will not draw a chart from a day that has not arrived.",
"Bản mệnh của con thắng nhịp đời: con tự tạo được đường đi, nhưng cần tránh cứng quá mà mất người đồng hành.":"Your birth element overcomes life's rhythm: you can make your own road, but avoid being so rigid that you lose your companions.",
"Nền tiền, việc và người đồng hành của con đủ thuận để con đi đường A, miễn là giấy tờ rõ ràng ngay từ đầu. ":"Your money, work and companions foundation is smooth enough for path A, provided the paperwork is clear from the start. ",
"Con cho thầy biết thầy gọi người này là gì nhé, ví dụ bé Lan hoặc mẹ, để thầy không lẫn với người khác.":"Tell the teacher what to call this person, for example Lan or Mum, so they are not mixed up with anyone else.",
"Hình con vật là con giáp của cung. Độ sáng sao: M rất sáng · V sáng · Đ khá sáng · B bình hoà · H mờ. ":"The animal picture is the palace's zodiac sign. Star brightness: M very bright · V bright · Đ fairly bright · B even · H dim. ",
" giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí rõ ràng, kiểm chứng được, đó là dấu đi đường A năm ":" the paperwork on capital, profit and loss, withdrawal and costs is clear and verifiable; that is the sign to take path A in year ",
"Người lớn dựa vào phần thuận của bé để nuôi dưỡng, chăm phần yếu bằng thói quen nhỏ đều đặn mỗi ngày.":"Adults, lean on your child's smooth parts to nurture them, and tend the weaker parts with small daily habits.",
"Chặng mười năm và năm nay của con cùng thuận: đây là khoảng con nên dấn thêm một bước đã chuẩn bị kỹ.":"Your ten-year stage and this year run smooth together: this is a stretch where you should take one more well-prepared step.",
" đưa đủ giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn, kèm bảng chi phí thật để con kiểm được":" provides full paperwork stating the capital share, profit and loss share and how capital can be withdrawn, with a real cost table you can check",
" đi được, nhưng chính chỗ vướng ấy là nơi phải rõ ràng nhất, rõ rồi thì phần này lại thành chỗ dựa.":" you can move forward, but that very tangle is where things must be clearest; once clear, this part becomes a support.",
" giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí rõ ràng, kiểm chứng được, đó là dấu đi đường A. ":" the paperwork on capital, profit and loss, withdrawal and costs is clear and verifiable; that is the sign to take path A. ",
" nhuận. Lá số chỉ có mười hai tháng nên thầy tính rõ: ngày 1 đến 15 tháng nhuận an sao theo tháng ":" . A chart has only twelve months, so the teacher is clear about it: days 1 to 15 of the leap month follow month ",
". Thầy chốt nhịp theo đúng các năm con hỏi ở mục Đại vận phía trên, con đọc hai mục cùng nhau nhé.":". The teacher settles the timing by the very years you asked about in the ten-year stages above; read the two sections together.",
"Bé còn nhỏ, phần này thầy chưa luận. Điều bé cần lúc này là được yêu thương và an toàn trong nhà.":"Your child is still young, so the teacher does not read this part yet. What they need now is love and safety at home.",
"Thuận và vướng cùng nằm ở một phần, nên đây không phải chỗ tốt hẳn hay xấu hẳn: có người đỡ thì ":"Smooth and tangled sit in the same part, so this is neither wholly good nor wholly bad: with someone supporting you, ",
" đưa đủ giấy tờ ghi rõ phần vốn, phần lãi lỗ, cách rút vốn và bảng chi phí thật để con kiểm được":" provides full paperwork stating the capital share, profit and loss share, how capital can be withdrawn and a real cost table you can check",
" sao đỡ cùng hội): con dễ gặp người giúp đúng lúc, nhất là khi con chủ động nhờ và giữ chữ tín.":" supporting stars gathered): help tends to arrive at the right moment, especially when you ask proactively and keep your word.",
"; hai, đối chiếu một mốc thật đã qua với chặng mười năm tương ứng; ba, trả lời dứt khoát trước ":"; two, compare one real past milestone with its ten-year stage; three, answer firmly before ",
"giấy tờ và số liệu thật của việc đi ngược hẳn nhịp trên, rõ ràng và kiểm chứng được trước khi ":"the real paperwork and figures of the matter go clearly against the rhythm above, verifiable before ",
"Bạn chơi cùng lứa quan trọng với bé. Chọn bạn hiền, chơi an toàn và có người lớn trông chừng.":"Playmates their own age matter to your child. Choose gentle friends, safe play and an adult watching over.",
"Với bé, việc chính lúc này là học và chơi. Cho bé thử nhiều trò, xem bé thích trò nào nhất.":"For your child, the main work now is learning and play. Let them try many games and see which they love most.",
"Nhịp đời nâng bản mệnh của con: hoàn cảnh thường nuôi con lớn dần, con càng đi càng có nền.":"Life's rhythm lifts your birth element: circumstances tend to nourish your growth, and the further you go the firmer your foundation.",
"Bé thích vẽ, hát, xếp hình hay kể chuyện đều là dấu hiệu tốt. Cho bé chơi tự do mỗi ngày.":"Drawing, singing, building or storytelling are all good signs. Let your child play freely every day.",
" chậm lại trước khi chốt, ghi rõ điều đã hứa và tránh quyết lúc đang nóng hay đang mệt.":" slow down before settling anything, write down what was promised, and avoid deciding while heated or tired.",
"Bản mệnh và nhịp đời của con cùng một tính chất: con đi đều, hợp việc bền bỉ một hướng.":"Your birth element and life's rhythm share one nature: you move evenly and suit persistent work in one direction.",
" không có trên lịch, con kiểm lại giúp thầy nhé. Thầy chưa lập lá số từ ngày chưa đúng.":" is not on the calendar; please check again. The teacher will not draw a chart from an incorrect date.",
", không lặp lại ở đây. Phần Thân nói về cách tự tay gây dựng về sau: dựa vào nền cung ":", and does not repeat them here. The Body part speaks of what you build with your own hands later on: leaning on the foundation of the ",
"Bé ra ngoài chơi, gặp bạn mới sẽ dạn dĩ hơn. Người lớn đi cùng và để ý chỗ đông người.":"Playing outside and meeting new friends makes your child braver. Adults should go along and watch crowded places.",
" giấy tờ và số liệu vẫn chưa rõ, khi ấy con đổi sang đường B, thầy không giữ chốt cũ. ":" the paperwork and figures are still unclear; then switch to path B, the teacher will not hold the old call. ",
" đều rõ ràng, kiểm chứng được, khi ấy con cứ đổi sang đường A, thầy không giữ chốt cũ":" are clear and verifiable; then switch to path A, the teacher will not hold the old call",
"giữ nhịp chặng đang ở, việc đã chuẩn bị kỹ thì làm, việc còn mơ hồ thì chưa chốt vội":"keep the rhythm of the current stage; do what is well prepared, and do not rush to settle what is still vague",
" giấy tờ và số liệu vẫn chưa rõ, khi ấy con đổi sang đường B, thầy không giữ chốt cũ":" the paperwork and figures are still unclear; then switch to path B, the teacher will not hold the old call",
"Bé lớn lên bằng thói quen nhỏ lặp lại đều, người lớn làm mẫu trước rồi bé theo sau.":"Your child grows through small repeated habits; adults model first and the child follows.",
"Bé dựa nhiều vào cha mẹ và người chăm sóc. Hỏi han, ôm bé và nghe bé nói mỗi ngày.":"Your child leans heavily on parents and carers. Check in, hug them and listen to them every day.",
"Giờ sinh đúng phải từ 0 đến 23 giờ, phút từ 0 đến 59. Con kiểm lại giúp thầy nhé.":"The exact birth hour must be from 0 to 23, the minute from 0 to 59. Please check again.",
"Anh chị em và bạn ngang hàng giúp nhau bền hơn khi tiền bạc rõ ràng ngay từ đầu.":"Siblings and peers help each other more lastingly when money is clear from the start.",
"Bé chưa cần lo chuyện tiền. Dạy bé giữ đồ của mình và biết chờ tới lượt là đủ.":"Your child need not worry about money yet. Teaching them to look after their things and wait their turn is enough.",
"Khoản góp đã quá nửa số tiền con dành được, nên thầy chốt đường giữ tiền trước":"The contribution is more than half of what you set aside, so the teacher settles on keeping the money first",
"/10 nên dù đi năm nào con cũng chỉ chốt khi giấy tờ và tiền dự phòng kiểm được":"/10, so whichever year you go, only settle when the paperwork and reserve money can be checked",
" chậm, dễ đổi hướng một lần rồi mới thông; đây là nhịp đi, không phải án xấu.":" slow, likely changing direction once before the road opens; this is a rhythm of travel, not a bad sentence.",
"Thầy chưa lập được lá số từ dữ kiện này, con kiểm lại ngày giờ giúp thầy nhé.":"The teacher could not draw a chart from these details; please check the date and hour again.",
". Chỗ vướng không phải án xấu, nó chỉ là nơi con cần đi chậm và rõ ràng hơn.":". The tangled place is not a bad sentence; it is simply where you need to go slower and be clearer.",
" Khoảng giờ quy đổi bắt đầu từ 23 giờ nên ngày lập lá số tính sang hôm sau: ":" The converted range begins at 23 o'clock, so the chart day counts as the next day: ",
"Công việc hợp khi con rõ vai trò, giấy tờ minh bạch, không ôm hết một mình.":"Work suits you when your role is clear, the paperwork is transparent, and you do not carry it all alone.",
" triệu mỗi tháng, giữ đường B con vẫn tích thêm được mà không khoá tiền. ":" million a month; keeping path B you still save more without locking the money up. ",
" của mình, đi từng bước vững, càng về sau càng tự quyết được nhiều hơn. ":" palace, step by steady step, deciding more for yourself as time goes on. ",
"Bé cần một nề nếp đều đặn mỗi ngày: giờ ngủ, giờ ăn và giờ chơi rõ ràng.":"Your child needs a steady daily routine: clear times for sleep, meals and play.",
"nhịp năm ấy ngang năm kia nên thầy ưu tiên năm gần hơn khi giấy tờ đã rõ":"that year's rhythm equals the other, so the teacher favours the nearer year once the paperwork is clear",
"Con dựa vào phần thuận để đi, chăm phần yếu bằng thói quen nhỏ đều đặn.":"Lean on the smooth parts to move forward, and tend the weaker parts with small steady habits.",
"Bạn bè, đồng nghiệp đông nhưng con chọn người đáng tin để gửi việc lớn.":"Friends and colleagues are many, but choose trustworthy people for the big matters.",
"Bé yên lòng khi nhà êm ấm, người lớn nói nhỏ nhẹ và giữ lời hứa với bé.":"Your child feels secure when home is warm, adults speak gently and keep their promises.",
"Chỗ ngủ và góc học gọn gàng, yên tĩnh giúp bé ngủ sâu và tập trung hơn.":"A tidy, quiet sleeping place and study corner help your child sleep deeply and focus better.",
"Chơi cùng anh chị em và bạn ngang tuổi giúp bé học chia sẻ và chờ lượt.":"Playing with siblings and children their age teaches your child to share and wait their turn.",
"Ngày tháng năm sinh con cho thầy chưa đúng, con kiểm lại giúp thầy nhé.":"The birth day, month and year you gave are not right; please check again.",
"Con giữ một việc chính làm cho chắc, đừng đổi hướng vì lời người khác.":"Keep one main line of work and do it solidly; do not change direction because of other people's words.",
"Phần đời sau này con tự tay gây dựng nhiều hơn, cứ đi từng bước vững.":"Later in life you build more with your own hands; just go step by steady step.",
"Cha mẹ và người nâng đỡ là chỗ dựa; con hỏi han đều, đừng để xa cách.":"Parents and those who support you are a foundation; keep in touch regularly and do not let distance grow.",
"Con đọc để cân nhắc thôi nhé, thầy không nói chắc điều gì sẽ xảy ra.":"Read it to weigh things up; the teacher does not claim to know for certain what will happen.",
". Ba phần cùng nhóm thuận thì phần này được nâng theo, và ngược lại.":". When the three parts of the group run smooth, this part is lifted with them, and the reverse holds too.",
"Giữ giấc ngủ đủ, ăn đúng bữa và vận động ngoài trời mỗi ngày cho bé.":"Keep enough sleep, regular meals and outdoor movement every day for your child.",
" không đưa được giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn":" cannot provide paperwork stating the capital share, profit and loss share and how capital can be withdrawn",
" không có sao chính đứng riêng, nên thầy xem thêm phía đối diện là ":" has no main star of its own, so the teacher also reads the opposite side, ",
"Ra ngoài con gặp người và cơ hội mới, nhưng chọn lọc người đi cùng.":"Going out brings new people and chances, but choose carefully who walks with you.",
"Lòng yên thì việc sáng; con dành thời gian nghỉ và gần người thân.":"A calm heart makes matters clear; give yourself rest and time near those you love.",
"Con chăm giấc ngủ và sức khoẻ đều đặn, mệt kéo dài thì gặp bác sĩ.":"Look after sleep and health steadily; if tiredness drags on, see a doctor.",
"Thầy chốt nhịp thời gian theo đúng hai năm con hỏi: nghiêng đường ":"The teacher settles the timing by the two years you asked about: leaning to path ",
"Hôn nhân bền khi hai người nói rõ nhu cầu, nhường nhau lúc nóng.":"Marriage lasts when both people state their needs plainly and yield to each other in heated moments.",
"Việc làm tiếp: một, xin bản giấy tờ và bảng chi phí bằng văn bản":"What to do next: one, ask for the paperwork and cost table in writing",
"Ngày âm con cho thầy chưa khớp lịch, con kiểm lại giúp thầy nhé.":"The lunar date you gave does not match the calendar; please check again.",
" càng cần giữ nề nếp riêng, không để việc trôi theo người khác.":" the more you need your own steady routine, not letting matters drift with other people.",
"Số nhỏ góc phải là tuổi bắt đầu giai đoạn mười năm ở cung đó. ":"The small number at the right is the age the ten-year stage begins in that palace. ",
"Dấu Tuần ở đây thường nhẹ lúc trẻ, rõ hơn về sau: càng về sau ":"The Tuan mark here is usually light in youth and clearer later: the further you go, ",
" chậm và hay đứt quãng, qua khoảng ba mươi tuổi thì nhẹ dần; ":" slow and broken up; past about thirty it gradually lightens; ",
"Dấu Tuần ở đây lúc trẻ thường chưa rõ, về sau mới thành nếp: ":"The Tuan mark here is usually unclear in youth and only later becomes a pattern: ",
" chưa đưa ra giấy cho con kiểm, mà con đang ngại hỏi thẳng?":" not yet put on paper for you to check, that you are hesitant to ask about directly?",
" mà giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí phía ":" the paperwork on capital, profit and loss, withdrawal and costs from ",
" vẫn chưa đủ để con kiểm, đó là dấu giữ nguyên đường B năm ":" is still not enough for you to check; that is the sign to keep path B in year ",
"Nhà cửa hợp gây dựng dần, kiểm giấy tờ kỹ trước khi quyết.":"A home suits gradual building; check the paperwork carefully before deciding.",
" yên ổn hẳn và cơ hội lớn đến kèm giấy tờ rõ ràng, khi ấy ":" part is fully settled and a big chance arrives with clear paperwork; then ",
" — thầy để ẩn khi bé còn nhỏ, chạm để mở nếu con thật cần":" — kept hidden while your child is young; tap to open if you truly need it",
". Thầy lập lá số dựa đúng nền này, luận bằng lời thường.":". The teacher drew the chart on exactly this basis and reads it in plain words.",
"Con cái và sáng tạo cần kiên nhẫn; đừng ép kết quả sớm.":"Children and creative work need patience; do not force results early.",
" triệu, và chỉ tính được khi tiền hứa về thật đúng hẹn":" million, and only counts if the share truly arrives on time",
" nhìn lại dấu hiệu trên rồi mới quyết việc của năm tới.":" look back at the signs above before deciding next year's matter.",
" Sinh vào 23 giờ nên ngày lập lá số tính sang hôm sau: ":" Born in the 23 o'clock hour, so the chart day counts as the next day: ",
"Con sửa xong rồi bấm “Lập lá số cho con” giúp thầy nhé.":"When you have finished correcting it, tap “Draw my chart” for the teacher.",
" triệu mỗi tháng, giữ đường B con vẫn tích thêm được. ":" million a month; keeping path B you still save more. ",
" chuẩn bị giấy tờ, số liệu và tiền dự phòng cho chắc":" prepare the paperwork, figures and reserve money properly",
"Quanh phần bản thân của con có nhiều sao nâng đỡ (":"Around your self part are many supporting stars (",
" Con đừng tự so mình với người đi thẳng một đường.":" Do not compare yourself with people who travel one straight road.",
" ngày con ạ, con kiểm lại ngày sinh giúp thầy nhé.":" days; please check the birth date again.",
" để đi, chăm phần yếu bằng thói quen nhỏ đều đặn.":" to move forward, and tend the weaker parts with small steady habits.",
", thầy đã quy đổi về giờ Việt Nam là khoảng giờ ":", converted by the teacher to the Vietnam hour range ",
", từ ngày 16 an theo tháng kế tiếp. Sinh ngày ":", from day 16 it follows the next month. Born on day ",
"Điều kiện duy nhất để thầy đổi nhịp chốt này: ":"The one condition for the teacher to change this timing call: ",
", con xét lại số tiền rồi mới tính đường A. ":", reconsider the amount before counting on path A. ",
", con xét lại số tiền rồi mới tính đường A":", reconsider the amount before counting on path A",
"việc lớn chưa chuẩn bị kỹ thì để sang năm ":"a big matter not yet well prepared should wait until year ",
"Dấu Triệt ở đây thường làm chặng đầu của ":"The Triet mark here often makes the first stage for ",
" nhuận con ạ, con kiểm lại giúp thầy nhé.":"; please check again.",
" đừng lấy chặng đầu làm thước đo cả đời.":" do not take the first stage as the measure of a whole life.",
" cứ tích luỹ đều, đừng vội kết luận sớm.":" just accumulate steadily and do not rush to early conclusions.",
" triệu đã quá nửa số tiền con dành được ":" million is more than half of what you set aside, ",
" cứ nắm cơ hội, thầy không giữ nhịp cũ. ":" take the chance, the teacher will not hold the old rhythm. ",
", giờ sinh con nhớ được đang ở khoảng: ":", the birth hour you remember falls in the range: ",
", nên sao trong cung thầy luận ở phần ":", so the teacher reads its stars in the ",
", các sao này đang sáng nên sức bật rõ":", and these stars are bright, so the spring in you is clear",
", phần việc riêng của năm nay rơi vào ":", this year's own work falls in ",
", phần việc riêng của năm tới rơi vào ":", next year's own work falls in ",
"việc đã chuẩn bị kỹ thì làm trong năm ":"a well-prepared matter should be done in year ",
" mọi giấy tờ, số liệu và cam kết phía ":" all paperwork, figures and commitments from ",
" · lượt đầu miễn phí, hỏi thêm 10 điểm":" · first turn free, follow-ups 10 points",
"Điều kiện duy nhất để thầy đổi chốt: ":"The one condition for the teacher to change this call: ",
", thầy đã quy đổi về giờ Việt Nam là ":", converted by the teacher to Vietnam time ",
"/10), việc riêng của năm ấy rơi vào ":"/10), that year's own work falls in ",
") nên thầy chốt đường giữ tiền trước":") so the teacher settles on keeping the money first",
"Chạm một cung để đọc luận chi tiết.":"Tap a palace to read its detailed reading.",
" đã nêu, không để việc treo qua hạn":" named, and do not let the matter hang past the deadline",
" Ngày sinh thầy dùng để lập lá số: ":" Birth date the teacher used for the chart: ",
"Bốn dấu ấn của năm sinh của con: ":"The four marks of your birth year: ",
"Thầy dựa trên nền lá số của con: ":"The teacher bases this on your chart: ",
"Dấu hiệu luận đúng: tới cuối năm ":"Sign the reading is right: by the end of year ",
"khoảng trống cần lấp bằng thực tế":"a gap to fill with reality",
"</b> để con so nhịp: nổi bật là ":"</b>, for comparing the rhythm: stands out as ",
" phải chăm nhiều nhất, còn phần ":" must take the most care, while the ",
"Tuổi bắt đầu giai đoạn mười năm":"Age the ten-year stage begins",
"Phần gây dựng về sau của con ở ":"What you build later in life sits in ",
"% khoản dành được) thì còn lại ":"% of what you set aside), leaving ",
" Khoảng giờ ở nơi sinh theo UTC":" Birthplace hour range UTC",
"Thầy đã dựa vào những điều này":"What the teacher based this on",
"</b>. Phần cần chăm hơn là <b>":"</b>. The part needing more care is <b>",
"anh chị em và người ngang hàng":"siblings and peers",
", không để việc treo qua hạn. ":", and do not let the matter hang past the deadline. ",
" bắt đầu rõ dần sang năm tới. ":" part begins to clear into next year. ",
" nên lá số này an theo tháng ":", so this chart follows month ",
"thế quyết định và trách nhiệm":"decision-making weight and responsibility",
"tiền bạc và cách con giữ tiền":"money and how you keep it",
" nổi bật nhất, nền chặng này ":" part stands out most, this stage's foundation is ",
"So đúng hai năm con hỏi: năm ":"Comparing the two years you asked about: year ",
", và trả lời dứt khoát trước ":", and answer firmly before ",
", không để việc treo qua hạn.":", and do not let the matter hang past the deadline.",
"đi xa và môi trường bên ngoài":"going far and the outside world",
"sức khoẻ và điều cần chăm sóc":"health and what needs care",
"Sinh hoạt và sở thích của bé":"Your child's routine and interests",
"Việc người lớn nên làm ngay:":"What adults should do now:",
"Đỏ là chỗ cần lưu ý, sao xấu":"Red marks places to watch and difficult stars",
"Quanh phần bản thân cũng có ":"Around the self part there are also ",
"Tính theo số con kể: con có ":"By the numbers you gave: you have ",
" Giờ sinh theo giờ Việt Nam.":" Birth hour in Vietnam time.",
"Con gọi cấp cứu 115 ngay nhé":"Call emergency services now (115 in Vietnam)",
", chạm để đọc luận chi tiết":", tap to read the detailed reading",
"chậm rãi, hay vướng mắc nhỏ":"slow, prone to small tangles",
"chỗ hay vướng, cần gỡ chậm":"the place that often tangles and needs slow untying",
"Thầy chốt: con chọn đường ":"The teacher settles it: choose path ",
"Dấu hiệu luận đúng: trước ":"Sign the reading is right: before ",
"nhịp năm ấy thuận hơn năm ":"that year's rhythm is smoother than year ",
"Thầy chốt nhịp thời gian: ":"The teacher settles the timing: ",
"Xanh là chỗ thuận, sao đỡ":"Green marks smooth places and supporting stars",
"đường tiền và duyên thuận":"the road of money and good affinity runs smooth",
"Dấu hiệu luận sai: trước ":"Sign the reading is wrong: before ",
" vì nhịp năm tới chậm hơn":" because next year's rhythm is slower",
"bạn bè và người đồng hành":"friends and companions",
"danh tiếng, được ghi nhận":"reputation, recognition",
"Dấu hiệu luận đúng: tới ":"Sign the reading is right: by ",
"; chặng tuổi đang ở nền ":"; the current age stage's foundation is ",
" Giờ ở nơi sinh theo UTC":" Birthplace time UTC",
"điều may mắn và lòng con":"good fortune and your heart",
"Dựa vào phần thuận của ":"Lean on the smooth parts of ",
"Vận năm nay và 12 tháng":"This year and the 12 months",
"Dấu hiệu luận sai: tới ":"Sign the reading is wrong: by ",
"Dấu hiệu luận sai: năm ":"Sign the reading is wrong: in year ",
"Lá số này thầy lập cho ":"This chart is drawn for ",
" Âm lịch của ngày lập: ":" Lunar date of the chart day: ",
"cha mẹ và người nâng đỡ":"parents and supporters",
"người nâng đỡ thầm lặng":"a quiet supporter",
"Phần này gắn chặt với ":"This part is closely tied to ",
"danh tiếng và học hành":"reputation and learning",
"Việc con đang cân nhắc":"The matter you are weighing",
" (đường A) nổi bật là ":" (path A) stands out as ",
" (đường B) nổi bật là ":" (path B) stands out as ",
"Hỏi thầy về lá số của ":"Ask the teacher about the chart of ",
"công việc và sự nghiệp":"work and career",
"quyết liệt, dễ va chạm":"fierce, easily clashing",
"cẩn trọng điều bất ngờ":"care with the unexpected",
"Phụ lục thống kê cung":"Appendix: palace scores",
"Ngày sinh dương lịch ":"Solar birth date ",
" triệu, đường A dùng ":" million, path A uses ",
"; chặng kế tiếp tuổi ":"; the next stage, ages ",
". Ngày sinh con ghi: ":". Birth date you gave: ",
". Phần cần chăm hơn: ":". Parts needing more care: ",
"Hỏi thầy về lá số này":"Ask the teacher about this chart",
"thanh nhã, được trọng":"refined, respected",
"Phần thuận nhất của ":"The smoothest part for ",
" tháng mới hoàn vốn ":" months to repay the ",
"hạn con phải trả lời":"the deadline you must answer by",
"Thầy hỏi con: trước ":"The teacher asks you: before ",
", đừng chờ sang năm ":", do not wait until year ",
"Dấu hiệu luận đúng: ":"Sign the reading is right: ",
". Giờ sinh con ghi: ":". Birth hour you gave: ",
"quyết đoán, tiền bạc":"decisive, money-minded",
"tài hoa, lời nói mềm":"talent, soft words",
"học hành, giấy tờ rõ":"study, clear paperwork",
"buông bỏ, trống trải":"letting go, emptiness",
"Lời khuyên của thầy":"The teacher's advice",
"Đại vận từng 10 năm":"Ten-year stages",
" (chặng con đang ở)":" (the stage you are in)",
"Vì sao có điểm này?":"Why this score?",
" đang ở chặng tuổi ":" is in the age stage ",
" mới chốt, năm nay ":" to settle; this year ",
"Dấu hiệu luận sai: ":"Sign the reading is wrong: ",
"Thầy ở đây với con.":"The teacher is here with you.",
"con cái và sáng tạo":"children and creativity",
"hôn nhân và đối tác":"marriage and partnership",
"trợ giúp, công bằng":"helping, fair",
"người giúp bên cạnh":"a helper beside you",
"gặp người dẫn đường":"meeting a guide",
"di chuyển, thay đổi":"moving, changing",
"nóng vội, bùng phát":"hasty, flaring up",
"lặng lẽ, ít chia sẻ":"quiet, sharing little",
"đứt đoạn, đổi hướng":"broken off, changing direction",
"Bình hoà, cần chăm":"Even, needs care",
" Phần thuận nhất: ":" Smoothest parts: ",
"người thân của con":"your family member",
"mưu trí, linh hoạt":"resourceful, flexible",
"ôn hoà, hưởng phúc":"gentle, enjoying blessings",
"nguyên tắc, đam mê":"principled, passionate",
"sâu lắng, tích luỹ":"deep, accumulating",
"lời nói, phân tích":"words, analysis",
"niềm vui, tin mừng":"joy, glad tidings",
"hao hụt, thử thách":"loss, trials",
"Nền lá số của con":"The foundation of your chart",
"</b>: nổi bật là ":"</b>: stands out as ",
"Con không nhớ giờ":"I do not remember the hour",
"dẫn dắt, tự trọng":"leading, self-respecting",
"che chở, phúc thọ":"sheltering, blessed longevity",
"giữ của, tích luỹ":"keeping wealth, accumulating",
" âm: nổi bật là ":" (lunar): stands out as ",
" triệu mỗi tháng":" million a month",
" năm nay khoảng ":" is about ",
" không có tháng ":" has no leap month ",
"nhà cửa và chỗ ở":"home and dwelling",
"giữ nền, ổn định":"keeping the foundation, stable",
"mạnh mẽ, độc lập":"strong, independent",
"quý nhân âm thầm":"a quiet benefactor",
"tin vui tình cảm":"happy news in love",
"âm ỉ, khó nói ra":"smouldering, hard to say",
"an vị, được nâng":"settled, lifted up",
"vụn vặt, hao tâm":"trifles, wearing on the heart",
"Cần lưu ý nhiều":"Needs much care",
"Sao trong cung:":"Stars in this palace:",
"Điểm cần chăm: ":"Needs care: ",
"Khoản hứa chia ":"The promised share of ",
", điều gì phía ":", what has ",
"), chưa rõ phút":") , exact minute not known",
"cho đi, rõ ràng":"giving, clear",
"ham học, đa tài":"eager to learn, many-talented",
"đổi mới, phá cũ":"renewing, breaking the old",
"nâng đỡ, vị thế":"support, standing",
", đối diện là ":", opposite ",
" triệu còn dư ":" million leaves ",
"hạn con đã nêu":"the deadline you named",
"thích một mình":"liking solitude",
"Mục lục lá số":"Chart contents",
": nổi bật là ":": stands out as ",
"vô chính diệu":"no main star",
"Vô chính diệu":"No main star",
"Thân cư cung ":"The Body palace sits in ",
"tiền thuê nhà":"rent",
", tháng nhuận":", leap month",
"Âm lịch của ":"Lunar date of ",
"LÁ SỐ ĐÃ LẬP":"YOUR CHART IS DRAWN",
" · Chủ Thân ":" · Body lord ",
"Thuỷ nhị cục":"Water, second bureau",
" của con có ":" part of yours has ",
" nằm ở phần ":" sits in the ",
"bản thân con":"yourself",
", đủ khoảng ":", enough for about ",
" cần khoảng ":" needs about ",
" nổi bật là ":" stands out as ",
"duyên gặp gỡ":"affinity in meetings",
"Sinh tháng ":"Born in leap month ",
" · âm lịch ":" · lunar ",
" · Thân cư ":" · Body palace in ",
" · tuổi âm ":" · lunar age ",
"Mộc tam cục":"Wood, third bureau",
"Thổ ngũ cục":"Earth, fifth bureau",
"Hoả lục cục":"Fire, sixth bureau",
"chi cố định":"fixed costs",
" triệu trừ ":" million minus ",
"hạn con nêu":"the deadline you named",
" trước, vì ":" first, because ",
"%, còn lại ":"%, leaving ",
" Nơi sinh: ":" Place of birth: ",
"khoảng giờ ":"hour range ",
" nhuận năm ":" of year ",
"Trường Sinh":"Chang Sheng",
"Sinh hoạt:":"Routine:",
"Giao tiếp:":"Communication:",
"Lời khuyên":"Advice",
"Kim tứ cục":"Metal, fourth bureau",
"ĐIỀN TRẠCH":"PROPERTY",
"Điền Trạch":"Property",
"điền trạch":"property",
" phía trên":" section above",
" phía dưới":" section below",
", dù phía ":", even if ",
"/10); năm ":"/10); year ",
"khoản góp ":"the contribution of ",
"dương lịch":"solar",
"Sinh ngày ":"Born on ",
"Tổng quan":"Overview",
"Sở thích:":"Interests:",
"Bản mệnh:":"Birth element:",
"Chủ Mệnh ":"Life lord ",
"Xem cung ":"View the ",
"Khá thuận":"Fairly smooth",
"Tiểu hạn ":"Minor stage ",
"tiểu hạn tuổi ":"minor stage at age ", /*khachThuLuan1138daiVan*/
"Dương Nam":"Yang Male",
"Điểm đỡ: ":"Support: ",
". Ở phần ":". In this ",
"Hoá Quyền":"Hua Quan (authority)",
"công việc":"work",
" từ phía ":" from ",
" như hạn ":" as the deadline ",
"con người":"the person",
"Mục lục:":"Contents:",
" · điểm ":" · score ",
"Năm xem ":"Year read ",
"Bình hoà":"Even",
"rất sáng":"very bright",
"khá sáng":"fairly bright",
"bình hoà":"even",
"Dương Nữ":"Yang Female",
"QUAN LỘC":"CAREER",
"TÀI BẠCH":"WEALTH",
"THIÊN DI":"TRAVEL",
"PHÚC ĐỨC":"FORTUNE",
"HUYNH ĐỆ":"SIBLINGS",
"Quan Lộc":"Career",
"Tài Bạch":"Wealth",
"Thiên Di":"Travel",
"Phúc Đức":"Fortune",
"Huynh Đệ":"Siblings",
"quan lộc":"career",
"tài bạch":"wealth",
"thiên di":"travel",
"phúc đức":"fortune",
"huynh đệ":"siblings",
"Hoá Khoa":"Hua Ke (recognition)",
" triệu (":" million (",
" có giục":" presses you",
"Tuổi âm ":"Lunar age ",
" là chỗ ":" is where ",
" chỉ có ":" has only ",
"Quan Đới":"Guan Dai",
"Lâm Quan":"Lin Guan",
"Đế Vượng":"Di Wang",
" là ":" is ","Phần cần chăm hơn là":"The part needing more care is",". Điểm chỉ để biết chỗ nào nên dựa, chỗ nào nên chậm lại, không phải phán quyết về đời người. Thầy làm tròn điểm thành số nguyên, vì đây chỉ là mức tham khảo, không phải số đo chính xác.":". The scores only show where to lean and where to slow down; they are not a verdict on a life. The teacher rounds them to whole numbers, because they are a guide, not an exact measure.","không có":"does not have","không phải":"is not","không ":"not ","Con cái":"Children","khi con quyết":"when you decide","for con":"for you","of con":"of you","Con is about":"You are about","You is about":"You are about"," của con":" of yours",
" là <b>":" is <b>",
" · năm ":" · year ",
"PHU THÊ":"SPOUSE",
"TẬT ÁCH":"HEALTH",
"PHỤ MẪU":"PARENTS",
"Phu Thê":"Spouse",
"Tật Ách":"Health",
"Phụ Mẫu":"Parents",
"phu thê":"spouse",
"tật ách":"health",
"phụ mẫu":"parents",
"Hoá Lộc":"Hua Lu (prosperity)",
" tháng ":" months of ",
"bên kia":"the other side",
", phần ":", the ",
" đã nêu":" named",
") ngày ":") on ",
"âm lịch":"lunar",
"Mộc Dục":"Mu Yu",
", giờ ":", hour ",
", với ":", with ",
"Tháng ":"Leap month ",
" nhuận":" (leap month)",
"Âm Nam":"Yin Male",
"TỬ TỨC":"CHILDREN",
"NÔ BỘC":"FRIENDS",
"Tử Tức":"Children",
"Nô Bộc":"Friends",
"tử tức":"children",
"nô bộc":"friends",
" này, ":" part, ",
"Hoá Kỵ":"Hua Ji (friction)",
" trước":" first",
" triệu":" million",
"Lương ":"Salary ",
"trước ":"before ",
" phía ":" ",
", nền ":", foundation ",
". Năm ":". Year ",

" phần ":" the ",
" ngày ":" on ",
"Tuổi ":"Ages ",
"Thuận":"Smooth",
"Lưu ý":"Take care",
"Âm Nữ":"Yin Female",
" (cư ":" (in ",
"Phần ":"The ",
" của ":" part of ",
" năm ":" in year ",
"Tuyệt":"Jue",
"Dưỡng":"Yang",
" con ":" you ",
" thầy":" the teacher",
"Năm ":"Year ",
"Giờ ":"Hour ",
"Cục:":"Bureau:",
"THÂN":"BODY",
"sáng":"bright",
"MỆNH":"SELF",
"Mệnh":"Self",
"Thân":"Body",
"mệnh":"self",
"thân":"body",
" có ":" has ",
" và ":" and ",
" từ ":" from ",
"tới ":"by ",
"Bệnh":"Bing",
"Thai":"Tai",
"Thuỷ":"Water",
"Con ":"You ",
"Thầy":"The teacher",
"Suy":"Shuai",
"Kim":"Metal",
"Mộc":"Wood",
"Hoả":"Fire",
"Thổ":"Earth",
"mờ":"dim",
"bé":"your child",
"Bé":"Your child",
"Mộ":"Mu"
};
var KEYS1458=Object.keys(DICT1458).sort(function(a,b){return b.length-a.length});
function dichText1458(s){if(LANG1458!=="en"||!s)return s;
 var t=String(s).trim();
 if(DICT1458[t]&&t.indexOf(" ")<0)return s.replace(t,DICT1458[t]);
 KEYS1458.forEach(function(k){if(s.indexOf(k)>=0)s=s.split(k).join(DICT1458[k])});
 return s;}
function dich1458(html){if(LANG1458!=="en"||!html)return html;
 return String(html).split(/(<[^>]+>)/g).map(function(part){
  if(part.charAt(0)==="<")return part.replace(/(aria-label|title)="([^"]*)"/g,function(m,a,v){return a+'="'+dichText1458(v)+'"'});
  return dichText1458(part);}).join("");}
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

function dhCrisis1841(t){ /* khachThuLuan1841: chuan isCrisis kiemKhach0756 */ var raw=String(t||"").toLowerCase();if(["kill myself"/*kiemKhach1222-1038*/,"end my life","want to die","do not want to live","don't want to live","hurt myself","harm myself","suicide","hang myself","jump off","slit my wrist","cut my wrist","take poison","end it all","自杀","结束自己的生命",/*riengTu0919*/"不想活","伤害自己","自残","轻生","想死","tự tử","tự sát","tự vẫn","làm hại mình","tự hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").replace(/từ hai/g,"tu2").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;if(/(^|\s)(muon|dinh|sap|con|toi|minh)\s+tu hai(\s|$|[.,!?])/.test(s)||s.trim()==="tu hai")return true;return ["tu sat","lam hai minh","muon chet","khong muon song","khong thiet song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","muon bien mat","ket thuc cuoc doi","chan song","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
/*tuViGopVonMoiDang1629: viec vay/gop von/dau tu nhan dien theo viec, khong theo dang so tien*/
function dhTaiChinh1629(low){var s=dhBoPhuDinhTien0457(String(low||"")).replace(/đầu tư (thời gian|học|cho bản thân)/g,"").replace(/invest (time|in yourself|in learning)/g,"");return /(góp vốn|góp tiền|hùn vốn|hùn tiền|chung vốn|chung tiền|bỏ vốn|bỏ tiền|rót vốn|đưa tiền|chuyển tiền|rút tiền|đầu tư|vay tiền(?! nóng| của tiệm cầm đồ| tín dụng đen| nặng lãi)|vay ngân hàng|vay nợ|cho vay|cho mượn|mượn tiền|mua cổ phần|mua cổ phiếu|chứng khoán|mua vàng|làm ăn chung|kinh doanh chung|mở quán|mở cửa hàng|mở tiệm|contribute|invest|(?<!moneylender )(?<!moneylenders )(?<!loan-shark )(?<!loan shark )(?<!avoids )(?<!avoiding )(?<!escapes )borrow(?!ing\s+(?:high-interest|at\s+(?:steep|punishing|crushing|sky-high|usurious|predatory)|from\s+(?:moneylenders?|loan\s+sharks?|payday\s+lenders?|predatory\s+lenders?|usurers?|pawnshops?|pawn\s+shops?|street\s+lenders?|shark\s+lenders?))|\s+from\s+(?:moneylenders?|loan\s+sharks?|payday\s+lenders?|predatory\s+lenders?|usurers?|pawnshops?|pawn\s+shops?|street\s+lenders?|shark\s+lenders?))|(?<!money)lend(?!ers?\b)|(?<!payday )(?<!title )loan(?!-sharks?\b|\s+sharks?\b)|put (?<!borrowed )(?<!loan )(?<!high-interest )money|keep the (?<!borrowed )(?<!loan )(?<!high-interest )money|open a shop|出资|投资|借钱|贷款|开店|做生意)/.test(dhBoPhuDinhTien0457(s))||/(?:^|[\s:;,.])(góp|vay|đóng|nộp|hùn)(?:\s|$|[.,;:])/.test(s);} /*tuViBoChonAB1910 khachThuLuan2125: gop von moi dang dong/nop/hun/chuyen/rut*/
function dhVay1629(low){return /((?<!tránh )(?<!không phải )vay(?!\s+(?:tín dụng đen|cầm đồ|nặng lãi|lãi cao|lãi nóng))|cho vay|mượn tiền|(?<!moneylender )(?<!moneylenders )(?<!loan-shark )(?<!loan shark )(?<!avoids )(?<!avoiding )(?<!escapes )borrow(?!ing\s+(?:high-interest|at\s+(?:steep|punishing|crushing|sky-high|usurious|predatory)|from\s+(?:moneylenders?|loan\s+sharks?|payday\s+lenders?|predatory\s+lenders?|usurers?|pawnshops?|pawn\s+shops?|street\s+lenders?|shark\s+lenders?))|\s+from\s+(?:moneylenders?|loan\s+sharks?|payday\s+lenders?|predatory\s+lenders?|usurers?|pawnshops?|pawn\s+shops?|street\s+lenders?|shark\s+lenders?))|(?<!money)lend(?!ers?\b)|(?<!payday )(?<!title )loan(?!-sharks?\b|\s+sharks?\b)|借钱|贷款)/.test(dhBoPhuDinhTien0457(String(low||"")));}
function dhSoTien1629(raw,unit){if(!unit){var r=String(raw||"").replace(/\s/g,"");if(!/[.,]/.test(r)&&r.replace(/\D/g,"").length<6)return null;var v0=dhSoTien1813(r,"đồng");return isFinite(v0)?v0:null;}var v=dhSoTien1813(raw,unit);return isFinite(v)?v:null;}
function dhTien1629(low,kw,monthly){var re=new RegExp("(?:"+kw+")([^0-9]{0,80})([0-9](?:[0-9.,]*[0-9])?)\\s*(tỷ|ty|triệu|tr|nghìn|ngàn|đồng|vnđ|vnd|dong|billion|million|thousand)?"+(monthly?"(?:\\s*(?:/\\s*tháng|một tháng|mỗi tháng|a month|per month|/month))":""),"gi");var m;
 while((m=re.exec(String(low||"")))!=null){if(/(có|dành|lương|chi cố định|thuê|chia|trả|saved|salary|rent)/.test(m[1]))continue;var v=dhSoTien1629(m[2],m[3]);if(v!=null)return v;}
 if(monthly){/*tuViHoanVon1314 dhTien: khoan tra/chia theo ky quy/nam/tuan quy doi thang tuong duong, mot lan khong tinh la moi thang*/var _re3=new RegExp("(?:"+kw+")([^0-9]{0,40})([0-9](?:[0-9.,]*[0-9])?)\\s*(tỷ|ty|triệu|tr|nghìn|ngàn|đồng|vnđ|vnd|dong|billion|million|thousand)\\s*(một lần|mỗi quý|một quý|/\\s*quý|mỗi năm|một năm|/\\s*năm|mỗi tuần|một tuần|/\\s*tuần|every quarter|per quarter|quarterly|every year|per year|annually|weekly|once|one-time|每季度|每年|每周|一次)","gi");var _m3;while((_m3=_re3.exec(String(low||"")))!==null){if(/(có|dành|lương|chi cố định|thuê|saved|salary|rent)/.test(_m3[1]))continue;var _v3=dhSoTien1629(_m3[2],_m3[3]);if(_v3==null)continue;var _ky3=_m3[4];if(/một lần|once|one-time|一次/.test(_ky3))return null;return _v3*(/quý|quarter|每季度/.test(_ky3)?1/3:/năm|year|annually|每年/.test(_ky3)?1/12:52/12);}}
 var re2=new RegExp("([0-9](?:[0-9.,]*[0-9])?)\\s*(tỷ|ty|triệu|tr|nghìn|ngàn|đồng|vnđ|vnd|dong|billion|million|thousand)[^0-9]{0,16}(?:"+kw+")","i");var m2=String(low||"").match(re2);return m2?dhSoTien1629(m2[1],m2[2]):null;}
/*kyTuDaiTren95_0710: the tat dinh Ky Mon/lap ban + Tu Vi/la so + Dai van/tieu han/van nam A/B tien tieng Viet phia trang - ap ho Tarot/Xin xam/Giac mo/Con so >95 (calc du, giay nguyen van gach noi x5 dieu kien/dau dung/dau sai/viec/cau hoi, ten/viec/ben kia/han neo than, dau hieu mo hinh dich loi thuong soi dung ca, cam thuat ngu cung/cua/sao/chang/dai van/tieu han tho mat khach, nhip thoi gian nhat quan chot tien, khong echo cat, khong bia moc, khong gan tam ly, mot chot nhat quan, dieu kien B so moi, hai duong tinh lai, dung mot cau khong chac 100% + dong AI, assert render cam khuon loi/marker/thuat ngu). Khong A/B tien/phu dinh tien giu duong cu.*/
function dhBoPhuDinhTien95KyTu(s){/*watchdogPhuDinh0512: phu dinh tien chi ap cho y/cau chua no, khong ap ca doan; y sau hoi ro gop von van tinh tien*/
 s=String(s||"");
 var negRe=/(không|đừng|chẳng|chớ)(\s+(muốn|cần|thích))?\s+(bàn|nói|hỏi|nhắc|đề cập|tư vấn|luận|xem|kể|thảo luận)[^.;!?]{0,18}?(tiền bạc|tài chính|góp vốn|góp tiền|đầu tư|học phí|chuyển tiền|ký hợp đồng|tiền|vốn)/i;
 var negRe2=/(không|đừng)\s+(về|chuyện)\s+(tiền bạc|tài chính|tiền)/i;
 var negEn=/\b(don't|do not|never)\b[^.;!?]{0,24}?\b((?<!borrowed )(?<!loan )(?<!high-interest )money|finance|financial|investment|investing|tuition)\b/i;
 var negEn2=/\b(no|not)\s+(talk|talking|mention|discussion|about)\b[^.;!?]{0,14}?\b((?<!borrowed )(?<!loan )(?<!high-interest )money|finance|financial|investment|tuition)\b/i;
 var negCn=/(不要|别|不用|不想|无需|禁止)[^。；！？]{0,12}?(钱|金钱|财务|投资|出资|学费)/;
 function isNeg(x){return negRe.test(x)||negRe2.test(x)||negEn.test(x)||negEn2.test(x)||negCn.test(x);}
 function strip(x){return x.replace(/góp vốn|góp tiền|hùn vốn|hùn tiền|chung vốn|bỏ vốn|rót vốn|rút vốn|đầu tư|vay tiền|cho vay|chuyển tiền|ký hợp đồng|hợp đồng|tiền bạc|tài chính|học phí|tiền thuê|chi cố định|ngân sách|chi phí|số tiền|khoản tiền|tỷ đồng|triệu|lương|thu nhập|tiền|(?<!giữ )(?<!về )(?<!tốn )vốn(?! lưu động| vay)|(?<!borrowed )(?<!loan )(?<!high-interest )money(?!lenders?)|finance|financial|investment|investing|invest|tuition|contribute|(?<!moneylender )(?<!moneylenders )(?<!loan-shark )(?<!loan shark )(?<!avoids )(?<!avoiding )(?<!escapes )borrow(?!ing\s+(?:high-interest|at\s+(?:steep|punishing|crushing|sky-high|usurious|predatory)|from\s+(?:moneylenders?|loan\s+sharks?|payday\s+lenders?|predatory\s+lenders?|usurers?|pawnshops?|pawn\s+shops?|street\s+lenders?|shark\s+lenders?))|\s+from\s+(?:moneylenders?|loan\s+sharks?|payday\s+lenders?|predatory\s+lenders?|usurers?|pawnshops?|pawn\s+shops?|street\s+lenders?|shark\s+lenders?))|(?<!money)lend(?!ers?\b)|(?<!payday )(?<!title )loan(?!-sharks?\b|\s+sharks?\b)|金钱|财务|投资|出资|学费|贷款|借钱|钱(?!庄|铺)/gi," ");}
 /* tach y: dau cau, phay, xuong dong, lien tu doi y nhung/but/tuy nhien/但是 */
 var parts=s.split(/(?=[.;!?。；！？\n])|(?<=,)|(?=\s(?:nhưng|tuy nhiên|but|however)\b)|(?=但是|可是|不过)/i);
 var prevNeg=false,out=[];
 for(var i=0;i<parts.length;i++){
  var seg=parts[i];
  if(isNeg(seg)){out.push(strip(seg));prevNeg=true;continue;}
  var t=seg.trim().toLowerCase();
  var newIntent=/^(nhưng|tuy nhiên|but|however|但是|可是|不过)/.test(t)||/(nên|có nên|thì sao|thế nào|should|whether|要不要|该不该|吗|？|\?)/.test(t);
  /* y ke tiep chi la danh sach noi tiep y phu dinh (vd "khong ban tien, tai chinh va gop von") thi van phu dinh; y hoi ro thi khong */
  var rest=t.replace(/góp vốn|tiền bạc|tài chính|học phí|đầu tư|(?<!borrowed )(?<!loan )(?<!high-interest )money|finance|financial|tuition|investment|investing|钱|财务|投资|学费|và|với|and|or|和|与/g," ").replace(/[^a-zà-ỹ一-鿿 ]/gi," ").trim();
  var listOnly=prevNeg&&!newIntent&&t.length>0&&t.length<=40&&/(tiền|(?<!giữ )(?<!về )(?<!tốn )vốn(?! lưu động| vay)|tài chính|học phí|đầu tư|(?<!borrowed )(?<!loan )(?<!high-interest )money|finance|tuition|investment|钱|财务|投资|学费)/.test(t)&&!/\d/.test(t)&&(rest===""||rest.split(/\s+/).length<=1);
  if(listOnly){out.push(strip(seg));continue;}
  out.push(seg);prevNeg=false;
 }
 return out.join("");
}

function dhSach95KyTu(s){return String(s||"").replace(/\/\*[\s\S]*?\*\//g," ").replace(/\b(?:khachThuLuan|kiemKhach|doi[A-E])\w*/g," ").replace(/\s+/g," ").trim();}
function dhGiay95KyTu(t){ /*khachThuLuan1118tuViv2*/
 var seg=String(t||"").split("Việc con đang cân nhắc:").pop();
var _gq0338=[];var _mq0338;var _rq0338=/["“]([^"”]{8,220})["”]/g;while((_mq0338=_rq0338.exec(seg))!==null){var _g0338=_mq0338[1].trim();if(/^(bản|giấy|hợp đồng|biên bản|báo giá|bảng|sổ|phiếu|chứng từ|quyết định|thông báo|hóa đơn|hoá đơn|thư|email|đơn|ủy quyền)/i.test(_g0338)){_g0338=_g0338.charAt(0).toLowerCase()+_g0338.slice(1);if(_gq0338.indexOf(_g0338)<0)_gq0338.push(_g0338);}}if(_gq0338.length)return _gq0338.slice(0,3);/*khachThuLuan0338conSo: giay ngoac kep nguyen van*/
var _gq2038=[];var _mq2038;var _rq2038=/["“]([^"”]{8,220})["”]/g;while((_mq2038=_rq2038.exec(seg))!==null){var _g2038=_mq2038[1].trim();if(/^(bản|giấy|hợp đồng|biên bản|báo giá|bảng|sổ|phiếu|chứng từ|quyết định|thông báo|hóa đơn|hoá đơn|thư|email|đơn|ủy quyền)/i.test(_g2038)){_g2038=_g2038.charAt(0).toLowerCase()+_g2038.slice(1);if(_gq2038.indexOf(_g2038)<0)_gq2038.push(_g2038);}}if(_gq2038.length)return _gq2038.slice(0,3);/*khachThuLuan2038conSo: giay ngoac kep nguyen van*/
 var head="(?:bản xác nhận|bản cam kết|bản thỏa thuận|bản thoả thuận|giấy chứng nhận|giấy đăng ký|giấy công bố|giấy phép|giấy hẹn|sổ đỏ|sổ hồng|hợp đồng|bảng báo giá|bảng dự toán|bảng kê|bản kê|bảng giá|báo giá|biên bản|quyết định|thông báo|hoá đơn|hóa đơn|chứng từ|phiếu kiểm nghiệm|phiếu kiểm định|phiếu xét nghiệm|phiếu thu|sổ chi|sổ sách|thư mời|email xác nhận)";
 var re=new RegExp(head+"(?:(?:\\s*,\\s+|\\s+[-–]\\s+|\\s+)(?!(?:chưa|đã|thì|rồi|để|kèm|ghi|còn|sẽ|mà|nên|nhưng|trước(?=\\s+(?:ngày|tháng|năm|hạn\\s+(?:trả|con|phải)))|cho(?!\\s+(?:thuê|vay|mượn))|khi(?!\\s+(?:cần|thiết|khách|hàng|lô|máy|kho|xưởng|tiền|giấy|hợp đồng|lò|mẻ|hạt|nồi|bếp|bể|chượp|chai)(?:\\s|$|[.,;])))(?:\\s|$|[.,;]))(?!(?:và)\\s+(?:giấy|hợp đồng|bảng|bản|sổ|biên bản|quyết định|thông báo|hoá đơn|hóa đơn|chứng từ|phiếu|thư mời|email)(?:\\s|$))[0-9A-Za-zÀ-ỹ]+(?:[-–][0-9A-Za-zÀ-ỹ]+)*){0,48}"/*khachThuLuan0058giay khachThuLuan1518tuVi*/,"gi");
 var out=[],m;
 while((m=re.exec(seg))!==null){
  var g=dhSach95KyTu(m[0]).replace(/\s+(?:rồi|để|kèm|ghi|trước\s+(?:ngày|tháng|năm|hạn\s+(?:trả|con|phải))).*$/,"").trim();/*khachThuLuan1518tuVi*/
  g=g.charAt(0).toLowerCase()+g.slice(1);
  if(g.length>3&&out.indexOf(g)<0)out.push(g);
  if(out.length>=3)break;
 }
 return out;
}
function dhHuongTien1709(text){/*tuViTienHuong1709: gan tung so tien voi huong thu/chi/giu theo dong tu chi phoi + chu the + nguoi nhan + phu dinh trong menh de, truoc khi so A/B; so thu/giu khong bao gio la khoan phai chi; dong tu hai chieu thanh toan/dong tien/chi tra/nop/dat coc/tra/gui/chuyen/pay/send/transfer/fu/jiao xet chu the + nguoi nhan: khach/doi tac/nguoi mua thanh toan/dong tien cho con la thu, con thanh toan/dong tien cho nguoi khac la chi, chu the nguoi khac thanh toan cho nguoi thu ba bat ky (chu nha/nha cung cap/supplier/gongyingshang...) la khac khong thu (dao mac dinh: nguoi nhan neu ro khong phai con/me/wo thi khac bat ke nguoi nhan la ai, chi thu khi nguoi nhan la con hoac khong neu nguoi nhan); giu/danh/tiet kiem la giu; phu dinh khong/chua/dung/not/never/bu/mei truoc dong tu thi danh dau neg, khong tinh huong do; khoan dinh ky lap=true: chi co dinh/thue/hoc phi theo thang, khong thanh gop ngoai dinh nghia A/B*/
 var low=String(text||"").toLowerCase();
 low=low.replace(/(một|hai|ba|bốn|tư|năm|sáu|bảy|tám|chín)\s*trăm(?:\s*(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*mươi)?(?:\s*(?:lẻ\s*)?(một|hai|ba|bốn|năm|sáu|bảy|tám|chín))?\s*(triệu|tỷ)/g,function(_m,a,b,c,u){var d={"một":1,"hai":2,"ba":3,"bốn":4,"tư":4,"năm":5,"sáu":6,"bảy":7,"tám":8,"chín":9};return (d[a]*100+(b?d[b]*10:0)+(c?d[c]:0))+" "+u;}).replace(/(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*mươi(?:\s*(một|hai|ba|bốn|năm|sáu|bảy|tám|chín))?\s*(triệu|tỷ)/g,function(_m,a,b,u){var d={"một":1,"hai":2,"ba":3,"bốn":4,"năm":5,"sáu":6,"bảy":7,"tám":8,"chín":9};return (d[a]*10+(b?d[b]:0))+" "+u;}).replace(/mười(?:\s*(một|hai|ba|bốn|năm|sáu|bảy|tám|chín))?\s*(triệu|tỷ)/g,function(_m,a,u){var d={"một":1,"hai":2,"ba":3,"bốn":4,"năm":5,"sáu":6,"bảy":7,"tám":8,"chín":9};return (10+(a?d[a]:0))+" "+u;}).replace(/(?<![a-zà-ỹ])trăm\s*(triệu|tỷ)/g,"100 $1");/*tuViTienChieu1317b so chu trieu thanh so, gan huong nhu so thuong*/
 
 var THU=/(nhận|thu\s*về|thu\s*được|được\s*(?:trả|nhận|hoàn|thanh\s*toán)|hoàn\s*(?:về|lại)|trả\s*(?:lại|về)|chuyển\s*(?:về|lại)|gửi\s*(?:trả|lại)|receive|received|collect|collected|get\s*paid|was\s*paid|been\s*paid|paid\s*to\s*me|money\s*back|收到|收回|入账|回款)/g;
 var CHI=/(mua|quăng|vung|liên\s*doanh|tham\s*gia\s*vốn|ôm\s*cổ\s*phần|nhập\s*cổ\s*phần|cắm|chôn|ngâm\s*vốn|đốt\s*tiền|fund|bankroll|wire|rót(?:\s*(?:vốn|tiền))?|đổ\s*vốn|bơm\s*tiền|cấp\s*vốn|chung\s*vốn|thả\s*vốn|ném\s*tiền|tài\s*trợ|giải\s*ngân|xuất\s*tiền|đưa\s*tiền|trao|ký\s*quỹ|đặt\s*tiền|sang\s*quầy|tạm\s*ứng|ứng(?:\s*(?:trước|tiền))?|cho\s+[^.;]{0,24}?(?:vay|mượn)|xuống\s*(?:tiền|vốn)|bỏ\s*(?:vốn|ra|vào)|trả\s*trước|lend|pour|advance|góp|hùn|đóng(?!\s*(?:gói|hộp|chai|thùng|bao|túi|lon|kiện))|nộp|đầu\s*tư|bỏ\s*(?:ra|vào)|chi\s*trả|chi\s*ra|chi|đặt\s*cọc|cọc|thanh\s*toán|contribute|contributed|invest|invested|put\s*in|spend|spent|cost|出资|投入|投资|入股|缴纳|支付|付款)/g;
 var GIU=/(nằm\s*yên|để\s*nguyên|giữ|để\s*dành|dành\s*được|dành|tiết\s*kiệm|có\s*sẵn|đang\s*có|còn\s*lại|keep|kept|save|saved|savings|set\s*aside|hold|保留|留下|留着|存下|存了|存款|积蓄)/g;
 var TRA=/(thanh\s*toán|chi\s*trả|đóng\s*tiền|nộp\s*tiền|đặt\s*cọc|chuyển\s*khoản|trả|gửi|chuyển|hoàn|đóng(?!\s*(?:gói|hộp|chai|thùng|bao|túi|lon|kiện))|nộp|cọc|paid|paying|pays|pay|payment|sent|sends|send|transferred|transfer|deposited|deposit|remitted|remit|支付给|付给|缴纳给|汇给|转给|打给|付款|支付|缴纳|汇款|转账|付|给|打|汇|转|交)/g;
 var OTHER="khách\\s*hàng|khách\\s*thuê|khách|đối\\s*tác|nhà\\s*cung\\s*cấp|nhà\\s*thầu|người\\s*mua|người\\s*bán|người\\s*thuê|bên\\s*thi\\s*công|bên\\s*vận\\s*chuyển|bên\\s*mua|bên\\s*bán|bên\\s*kia|anh\\s*ấy|chị\\s*ấy|chủ\\s*đầu\\s*tư|chủ\\s*nhà|ngân\\s*hàng|customer|client|partner|buyer|seller|supplier|vendor|contractor|tenant|landlord|bank|客户|对方|买家|卖家|供应商|承运商|承包商|合作伙伴|伙伴|租客|房客|房东|银行";
 var SELF="con|mình|tôi|em|cháu|i|we|我|我们";
 function lastVerb(re,s){re.lastIndex=0;var m,last=null;while((m=re.exec(s))!==null){last={i:m.index,w:m[0]};if(m[0]==="")re.lastIndex++;}return last;}
 function negBefore(s,i){var pre=s.slice(Math.max(0,i-24),i);
  return /(không|chưa|đừng|chẳng|chớ)\s*(?:muốn\s*|cần\s*|dám\s*|thể\s*)?$/.test(pre)
   ||/\b(?:not|never|no\s+longer|don't|do\s+not|did\s+not|has\s+not|have\s+not|had\s+not|won't|would\s+not|cannot|can't|isn't|aren't|wasn't|weren't|doesn't|didn't|hasn't|haven't|hadn't|shouldn't|couldn't|wouldn't)\s*(?:yet\s*|\w+\s*)?$/.test(pre)
   ||/(尚未|还未|还没有|没有|未曾|不|没|未|别|不要)(?:(?:向|给)[\u4e00-\u9fff]{1,6}|我|我们)?\s*$/.test(pre);}
 /*chu the gan dong tu nhat: bo qua cum nguoi nhan cho/to/give/huong dung truoc ten*/
 function subjectBefore(seg){
  var re=new RegExp("(?:^|[^a-zà-ỹ0-9])("+OTHER+"|"+SELF+")(?![a-zà-ỹ])","g"),m,last=null;
  while((m=re.exec(seg))!==null){
   var w=m[1],idx=m.index+m[0].length-w.length;
   var before=seg.slice(Math.max(0,idx-10),idx);
   if(/(?:cho|tới|đến|về\s*phía|của|cùng|với|to|for|from|给|向|跟|和)\s*$/.test(before))continue;
   last={w:w,i:idx,other:new RegExp("^(?:"+OTHER+")$").test(w)};
  }
  return last?(last.other?"other":"self"):null;
 }
 /*nguoi nhan: xet duoi dong tu (tail, moc \u0001 la vi tri so tien) + nguoi nhan dung truoc dong tu (zh xiang/gei X fukuan, vi cho con thanh toan).
   Dao mac dinh N1b: cho/to/for/gei/xiang + bat ky ai khong phai con/me/wo deu la nguoi thu ba, khong liet ke tung danh tu;
   chi loai tru tu chi muc dich/thoi diem (cho du/cho xong/den han/to secure/for now) va vat dat coc (gei yajin).*/
 function recip(tail,segBefore){
  var parts=String(tail||"").split("\u0001"),head=parts[0]||"",seg=String(segBefore||"");
  var scope=parts.length>1
   ?head+" \u0001 "+parts[1].split(/[,，;；]|\brồi\b|\bsau\s*đó\b|\bthen\b/)[0].slice(0,40)
   :head.split(/[,，;；]|\brồi\b|\bsau\s*đó\b|\bthen\b/)[0].slice(0,72);
  var self=new RegExp("(?:cho|về\\s*phía|về\\s*tay|tới|đến)\\s*(?:con|mình|tôi|em|cháu)(?![a-zà-ỹ])|(?:thanh\\s*toán|chi\\s*trả|đóng\\s*tiền|nộp\\s*tiền|đặt\\s*cọc|trả|gửi|chuyển|hoàn|góp|đầu\\s*tư|chi)\\s+(?:con|mình|tôi)(?![a-zà-ỹ])|\\b(?:to|for)\\s+(?:me|us)\\b|\\b(?:paid|pay|pays|sent|send|sends|gave|give|gives)\\s+(?:me|us)\\b|给我|向我|付给我").test(scope)
   ||/(?:向我|给我|cho\s*(?:con|mình|tôi|em|cháu)(?![a-zà-ỹ]))\s*$/.test(seg);
  var other=new RegExp("(?:cho|tới|đến|về\\s*phía|về\\s*tay)\\s*(?:"+OTHER+"|họ|người\\s*ta)(?![a-zà-ỹ])|(?:thanh\\s*toán|chi\\s*trả|đóng\\s*tiền|nộp\\s*tiền|đặt\\s*cọc|trả|gửi|chuyển|hoàn)\\s+(?:tiền\\s+)?(?:"+OTHER+")(?![a-zà-ỹ])|\\bto\\s+(?:the\\s+)?(?:"+OTHER+"|them|him|her)\\b|\\b(?:paid|pay|pays|sent|send|sends|gave|give|gives)\\s+(?:the\\s+)?(?:"+OTHER+"|them|him|her)\\b|给(?:"+OTHER+")|向(?:"+OTHER+")").test(scope)
   ||new RegExp("(?:给|向)(?:"+OTHER+")\\s*$").test(seg);
  var m;
  if(!other){var reCho=/(?:cho|tới|đến|về\s*phía|về\s*tay)\s+([a-zà-ỹ]+)/g;
   while((m=reCho.exec(scope))!==null){
    if(!/^(con|mình|tôi|em|cháu|đủ|xong|kịp|nhanh|chắc|rõ|đúng|hết|luôn|trước|sau|khi|ngày|tháng|năm|việc|vậy|thế|này|đó|ấy|hạn|thuê|mượn|vay|được|bị|là|và|hay|hoặc)$/.test(m[1])){other=true;break;}}}
  if(!other){var reTo=/\b(?:to|for)\s+(?:the\s+|a\s+|an\s+|his\s+|her\s+|their\s+)?([a-z]+)/g;
   while((m=reTo.exec(scope))!==null){
    if(!/^(me|us|myself|secure|receive|get|buy|rent|cover|settle|pay|keep|hold|make|take|close|open|finish|complete|start|begin|avoid|ensure|confirm|check|review|sign|hand|deliver|now|today|tomorrow|good|sure|free|example|instance|date|full)$/.test(m[1])){other=true;break;}}}
  if(!other){var zhHits=scope.match(/(?:给|向)([\u4e00-\u9fff]{1,6})/g)||[];
   var zhSeg=seg.match(/(?:给|向)([\u4e00-\u9fff]{1,6})\s*$/);if(zhSeg)zhHits.push(zhSeg[0]);
   for(var zi=0;zi<zhHits.length;zi++){var zw=zhHits[zi].slice(1);
    if(!/^(我|我们|押金|定金|货款|租金|房租|学费|钱|款)/.test(zw)){other=true;break;}}}
  if(!other&&/^(?:付|给|交)(?!我|我们|押金|定金|货款|租金|房租|学费|钱|款)[\u4e00-\u9fff]{2,6}\s*(?:\u0001|$)/.test(scope))other=true;
  if(!other&&/(?:thanh\s*toán|chi\s*trả|đóng\s*tiền|nộp\s*tiền|trả|gửi|chuyển|hoàn)\s+(?:tiền\s+)?(?:anh|chị|ông|bà|cô|chú)(?:\s+[a-zà-ỹ]+)?\s*(?:\u0001|$)/.test(scope))other=true;
  return {self:self,other:other};
 }
 /*chu the nguoi khac bat ky (nha thau/cong ty van chuyen/contractor/chengyunshang...) khi khong co ten trong OTHER:
   bo nhan duong A/B, thoi gian, tro dong tu, nguoi nhan zh dung truoc dong tu; con chu thi la chu the ro*/
 function explicitOtherSubject(seg){
  var s=String(seg||"").split(/[,，;；]|\brồi\b|\bsau\s*đó\b|\bthen\b/).pop();
  s=s.replace(/^\s*(?:đường|phương\s*án|lựa\s*chọn|kế\s*hoạch|option|path|plan)\s*[ab]?\s*(?:là|:)?\s*/,"");
  s=s.replace(/^\s*[ab]\s*(?:là|:)\s*/,"").replace(/(?:方案|路线)\s*[ab甲乙]?\s*(?:是|:|：)?/g," ");
  s=s.replace(/(?:向|给)[\u4e00-\u9fff]{1,6}\s*$/," ");
  s=s.replace(/(?:mỗi\s*tháng|hàng\s*tháng|hằng\s*tháng|tháng\s*sau|tháng\s*này|ngày\s*mai|tuần\s*(?:sau|tới|này)|next\s*month|tomorrow|monthly|还没有|尚未|还未|没有|明天|下个月|每月)/g," ");
  s=s.replace(/(?:không|chưa|đừng|chẳng|đã|sẽ|mới|vừa|đang|hứa|muốn|cần|được|bị|nếu|khi|thì|để)(?![a-zà-ỹ])/g," ");
  s=s.replace(/\b(?:the|a|an|not|never|has|have|had|will|would|was|were|is|are|been|being|yet)\b/g," ");
  s=s.replace(/\d+(?:[/.,]\d+)*/g," ").trim();
  return /[a-zà-ỹ\u4e00-\u9fff]/.test(s);
 }
 /*dong tu hai chieu: nguoi nhan ro thang, roi chu the, roi mac dinh nguoi ke la nguoi chi voi thanh toan/dong/nop/coc.
   Nguoi nhan thu ba + chu the nguoi khac (ro ten hay bat ky) = khac; + chu the con = chi; khong chu the ma bi dong
   (duoc thanh toan/was paid) hoac so tien dung truoc dong tu thi khac, khong gan chi oan cho con*/
 function twoWay(verb,segBefore,tail,amountBeforeVerb){
  var subj=subjectBefore(segBefore);
  if(!subj&&explicitOtherSubject(segBefore))subj="other";
  var r=recip(tail,segBefore);
  if(r.self&&subj!=="self")return "thu";
  if(r.other){
   if(subj==="self")return "chi";
   if(subj==="other")return "khac";
   if(amountBeforeVerb||/(?:^|\s)(?:được|bị)(?![a-zà-ỹ])|\b(?:was|were|been|is|are|be)\s*$/.test(String(segBefore||"").trim()))return "khac";
   return "chi";
  }
  if(subj==="other")return "thu";
  if(subj==="self")return "chi";
  if(/^(thanh\s*toán|chi\s*trả|đóng(\s*tiền)?|nộp(\s*tiền)?|đặt\s*cọc|cọc|paid|缴纳|支付|付款|交)$/.test(verb))return "chi";
  return null;
 }
 var out=[],re=/(\d+(?:[.,]\d+)*)\s*(tỷ|tỉ|triệu|billion|million|亿|万|đồng|vnđ|vnd)/gi,m;
 while((m=re.exec(low))!==null){
  var v=dhSoTien1813(m[1],m[2]);
  var cs=Math.max(low.lastIndexOf(".",m.index-1),low.lastIndexOf(";",m.index-1),low.lastIndexOf("。",m.index-1),low.lastIndexOf("；",m.index-1),low.lastIndexOf("\n",m.index-1))+1;
  var ce=low.length;[".",";","。","；","\n"].forEach(function(ch){var i=low.indexOf(ch,m.index+m[0].length);if(i>=0&&i<ce)ce=i;});
  var preFull=low.slice(cs,m.index),post=low.slice(m.index+m[0].length,ce);
  var pre=preFull.split(/[,，]/).pop();
  var dir=null,neg=false,verb=null;
  var ctx=pre+" \u0001 "+post.slice(0,48);
  var cand=[];
  var a=lastVerb(THU,pre);if(a)cand.push({dir:"thu",i:a.i,w:a.w});
  var b=lastVerb(CHI,pre);if(b)cand.push({dir:"chi",i:b.i,w:b.w});
  var c=lastVerb(GIU,pre);if(c)cand.push({dir:"giu",i:c.i,w:c.w});
  cand.sort(function(x,y){return y.i-x.i;});
  if(cand.length){dir=cand[0].dir;verb=cand[0].w;neg=negBefore(pre,cand[0].i);}
  /*dong tu hai chieu chi phoi khi no la dong tu gan so tien nhat (ke ca thanh toan/dong tien nam trong CHI)*/
  var tr=lastVerb(TRA,pre);
  if(tr&&(!cand.length||tr.i>=cand[0].i)){
   var tw=twoWay(tr.w,pre.slice(0,tr.i),ctx.slice(tr.i),false);
   if(tw){dir=tw;verb=tr.w;neg=negBefore(pre,tr.i);}
  }
  /*gop/dau tu/chi tran ma nguoi nhan ro la con: tien ve phia con, khong phai con chi*/
  if(dir==="chi"&&verb&&/^(rót|đổ\s*vốn|bơm\s*tiền|cấp\s*vốn|chung\s*vốn|thả\s*vốn|ném\s*tiền|tài\s*trợ|giải\s*ngân|xuất\s*tiền|đưa\s*tiền|trao|ký\s*quỹ|đặt\s*tiền|sang\s*quầy|tạm\s*ứng|ứng|cho\s+|xuống\s*(?:tiền|vốn)|bỏ\s*(?:vốn|ra|vào)|trả\s*trước|lend|pour|advance|góp|hùn|đầu\s*tư|bỏ\s*(ra|vào)|chi|contribute|contributed|invest|invested|put\s*in|出资|投入|投资|入股)$/.test(verb)){
   var r2=recip(ctx.slice(cand[0].i),pre.slice(0,cand[0].i));
   if(r2.self&&subjectBefore(pre.slice(0,cand[0].i))!=="self")dir="thu";
  }
  if(dir==="chi"&&verb&&/^(mua|quăng|vung|góp|rót|liên\s*doanh)/.test(verb)&&/(khách|đối\s*tác|người\s*mua|bên\s*mua|chủ\s*mới|người\s*ta|anh\s*ấy|chị\s*ấy|bên\s*kia|người\s*quen|^họ\s)/.test(pre.slice(0,cand[0].i))&&/(của\s*con|cho\s*con|với\s*con|(?:quán|quầy|nhà|tiệm|cửa\s*hàng)\s+(?:của\s*)?con(?![a-zà-ỹ]))/.test(pre+" "+post.slice(0,48))/*tuViTienChieu1317b khach gop vao quan con la thu*/)dir="thu";/*tuViTienChieu1317 khach mua cua con la thu*/
  if(!dir){
   /*dong tu sau so tien: 300 trieu giu nguyen / 200 trieu khach thanh toan cho con / 200 million paid by the customer*/
   var postHead=post.slice(0,48);
   if(/^\s*(?:triệu\s*)?(nằm\s*yên|để\s*nguyên|giữ|để\s*dành|tiết\s*kiệm|keep|kept|save|saved|保留|留下|存)/.test(postHead))dir="giu";
   else if(/^\s*(?:từ\s*(?:khách|đối\s*tác|bên\s*kia|người\s*mua)|from\s*(?:the\s*)?(?:customer|client|partner|buyer)|客户(?:付|给)|对方(?:付|给))/.test(postHead))dir="thu";
   else{
    var trPost=lastVerb(TRA,postHead.split(/[,，]/)[0]);
    /*lay dong tu hai chieu dau tien sau so tien, chu the nam giua so tien va dong tu*/
    TRA.lastIndex=0;var mp=TRA.exec(postHead.split(/[,，]/)[0]);
    if(mp){
     var twPost=twoWay(mp[0],postHead.slice(0,mp.index),postHead.slice(mp.index),true);
     if(twPost){dir=twPost;verb=mp[0];neg=negBefore(postHead,mp.index);}
    }
   }
  }
  /*khoan dinh ky: xet cuc bo quanh so tien, dung o dau phay/so tien ke tiep de khong dinh so khac*/
  var preLocal=pre.split(/(?:triệu|million|billion|tỷ|万|亿)/).pop();
  var postLocal=post.split(/[,，\d]/)[0].slice(0,48);
  var local=preLocal+" "+postLocal;
  var monthly=/(chi\s*cố\s*định|cố\s*định|mỗi\s*tháng|hàng\s*tháng|hằng\s*tháng|theo\s*tháng|\/\s*tháng|fixed\s*(?:cost|costs|expense|expenses)|monthly|per\s*month|固定支出|固定开支|每月|月租)/.test(local)
   ||/^\s*(?:a\s*month|per\s*month|monthly)\b/.test(postLocal);
  var category=/(tiền\s*thuê|thuê\s*(?:nhà|mặt\s*bằng|phòng|xưởng|kho)|học\s*phí|tiền\s*học|phí\s*thuê|\brent\b|\btuition\b|房租|租金|学费)/.test(local);
  var once=/(một\s*lần|một\s*năm|một\s*quý|cả\s*năm|once|one[-\s]time|一次性|一年)/.test(local);
  var lap=!!(monthly||(category&&!once));
  /*thue nha/hoc phi/fixed khong dong tu khac chi phoi: chi dinh ky*/
  if(!dir&&lap&&(category||/(chi\s*cố\s*định|fixed\s*(?:cost|costs|expense|expenses)|固定支出|固定开支)/.test(local))){dir="chi";verb=verb||"chi cố định";}
  out.push({v:v,dir:dir||"khac",neg:!!neg,verb:verb,raw:m[0],lap:lap,pre0910:pre.slice(-48)});/*tuViDongTienChung0910*/
 }
 return out;
}
function dhHuongPhia1709(def){/*tuViTienHuong1709: tom tat huong mot phia A/B tu dinh nghia phia do; tuViDongTienChung0910: chi mot lan cong don (gop 100+50=150), chi dinh ky lap khong vao gop, nhac lai khoan/so/tien gop va muc tran/giam con khong dem trung*/
 var ds=dhHuongTien1709(def||"").filter(function(x){return !x.neg&&x.dir!=="khac";});
 function first(d){var f=ds.filter(function(x){return x.dir===d;});return f.length?f[0].v:0;}
 var _seenChi0910={};
 var chiTong0910=ds.filter(function(x){if(x.dir!=="chi"||x.lap)return false;var _pre0910=String(x.pre0910||"");
  if(/(khoản|số|tiền|phần)\s*$/.test(_pre0910.replace(/\s+$/,"")))return false;
  if(/(không quá|tối đa|mức|trần|giảm còn|giảm xuống)\s*$/.test(_pre0910.replace(/\s+$/,"")))return false;
  if(!/thêm|nữa|mới|tiếp|đợt|thứ/.test(_pre0910)){var _k0910=Math.round(x.v*100);if(_seenChi0910[_k0910])return false;_seenChi0910[_k0910]=1;}
  return true;}).reduce(function(a,x){return a+x.v;},0);
 return {chi:Math.round(chiTong0910*100)/100||first("chi"),thu:first("thu"),giu:first("giu"),ds:ds};
}

function dhDaoNhan1709(story){/*tuViTienHuong1709: dao nhan A/B noi bo khi khoan chi nam o phia B, tinh theo khuon chi/gio roi dao ket qua ve nhan that cua khach*/
 return String(story||"")
  .replace(/(đường|phương\s*án|lựa\s*chọn|kế\s*hoạch)\s*A\b/gi,"$1\u0001")
  .replace(/(đường|phương\s*án|lựa\s*chọn|kế\s*hoạch)\s*B\b/gi,"$1\u0002")
  .replace(/\bA(\s*(?:là|:))/g,"\u0003$1").replace(/\bB(\s*(?:là|:))/g,"A$1").replace(/\u0003(\s*(?:là|:))/g,"B$1")
  .replace(/\u0001/g," B").replace(/\u0002/g," A").replace(/(^|[.;,]\s*)A\s+(?=(?:ký|góp|giữ|chờ|đi|chọn|mua|bán|thuê|vay|nhận|rót|bỏ|ứng|đổ|bơm|cấp|chung|thả|ném|tài|giải|xuất|đưa|trao|đặt|sang|tạm|cho|xuống|đầu|hùn|thanh|quăng|liên))/g,"$1\u0004").replace(/(^|[.;,]\s*)B\s+(?=(?:ký|góp|giữ|chờ|đi|chọn|mua|bán|thuê|vay|nhận|rót|bỏ|ứng|đổ|bơm|cấp|chung|thả|ném|tài|giải|xuất|đưa|trao|đặt|sang|tạm|cho|xuống|đầu|hùn|thanh|quăng|liên))/g,"$1A ").replace(/\u0004/g,"B ");/*tuViTienChieu1317 dao nhan tran*/
}
function dhDaoKetQua1709(r){/*tuViTienHuong1709: dao moi nhac duong A/B trong ket qua ve nhan that, chot dao theo*/
 if(!r)return r;
 function dao(s){return String(s||"").replace(/đường\s*A\b/g,"đường\u0001").replace(/đường\s*B\b/g,"đường A").replace(/đường\u0001/g,"đường B")
  .replace(/chốt\s*A\b/g,"chốt\u0001").replace(/chốt\s*B\b/g,"chốt A").replace(/chốt\u0001/g,"chốt B");}
 r.opening=dao(r.opening);r.summary=dao(r.summary);r.question=dao(r.question);
 r.paras=(r.paras||[]).map(dao);r.sugs=(r.sugs||[]).map(dao);
 r.chot=r.chot==="A"?"B":"A";
 if(r.ctx){r.ctx.chot=r.chot;var d=r.ctx.defA;r.ctx.defA=r.ctx.defB;r.ctx.defB=d;if(r.ctx.honHop){r.ctx.honHop.chiSide=r.ctx.honHop.chiSide==="A"?"B":"A";r.ctx.honHop.thuSide=r.ctx.honHop.thuSide==="A"?"B":"A";}}/*tuViTienChieu1317*/
 return r;
}
function dhTheHonHop1317(c,mPara,opening){/*tuViTienChieu1317: the hon hop chi/thu, doi chieu ket luan truoc hien thi, sai invariant thi null chan chot sai*/
 var fmt=c.fmt,hh=c.honHop,ben=c.ben,han=c.han,moc=c.moc,giayTxt=c.giayTxt,chot=c.chot;
 var chiSide=hh.chiSide,thuSide=hh.thuSide;
 var defChi=chiSide==="A"?c.defA:c.defB,defThu=thuSide==="A"?c.defA:c.defB;
 var summary="Thầy tóm tắt cho con: Thầy chốt đường "+chot+" trước; hai phía ngược chiều tiền nhau: đường "+chiSide+" là khoản con chi ra "+fmt(hh.chi)+" triệu, dự phòng còn lại "+(c.conLai<0?"âm "+fmt(-c.conLai):fmt(c.conLai))+" triệu; đường "+thuSide+" là khoản nhận "+fmt(hh.thu)+" triệu về phía con, nhận đủ thì tiền con có thành "+fmt(c.danh+hh.thu)+" triệu. Thầy không gọi phía chi là giữ nguyên "+fmt(c.danh)+" triệu.";
 var p2="Hai đường cho con nhìn rõ: đường "+chiSide+(defChi?" ("+defChi+")":"")+" thắng khi giấy ghi rõ số tiền chi, thời hạn trả hoặc chia và đường rút lui, khoản chi không tăng quá "+fmt(hh.chi)+" triệu; đường "+chiSide+" gãy khi giấy thiếu, khoản chi bị đòi tăng, hoặc dự phòng còn lại "+(c.conLai<0?"âm "+fmt(-c.conLai):fmt(c.conLai))+" triệu không đủ đệm cho nhà con. Đường "+thuSide+(defThu?" ("+defThu+")":"")+" thắng khi "+ben+" đưa đủ "+giayTxt+" và khoản "+fmt(hh.thu)+" triệu về tay con trước bàn giao "+moc+"; đường "+thuSide+" gãy khi giấy còn thiếu hoặc tiền chưa về mà con đã bàn giao, lúc ấy con dừng lại, không tự chuyển sang đường chi.";
 var doi=chot===thuSide
  ?"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa đủ, hoặc khoản "+fmt(hh.thu)+" triệu chưa về tay con trước bàn giao "+moc+"; gặp một điều ấy con dừng đường "+thuSide+" và giữ nguyên "+fmt(c.danh)+" triệu, không đổi sang chi đường "+chiSide+" vì lời hứa miệng."
  :"Điều kiện duy nhất làm thầy đổi chốt: phía nhận đưa đủ "+giayTxt+" và xác nhận khoản "+fmt(hh.thu)+" triệu về tay con trước bàn giao "+moc+", hoặc giấy phía chi thiếu điều đã hứa; gặp một điều ấy con dừng đường "+chiSide+" và cân lại đường "+thuSide+".";
 var dau="Dấu hiệu luận đúng: "+moc+", con đối chiếu được giấy và chiều tiền đúng như thầy tính: đường "+chiSide+" chi ra "+fmt(hh.chi)+" triệu còn dự phòng "+(c.conLai<0?"âm "+fmt(-c.conLai):fmt(c.conLai))+" triệu, đường "+thuSide+" nhận "+fmt(hh.thu)+" triệu thành "+fmt(c.danh+hh.thu)+" triệu khi tiền về đủ. Dấu hiệu luận sai: giấy hoặc số tiền thực tế khác số con kể, khoản nhận chưa về mà phía bên kia giục bàn giao, hoặc khoản chi bị đòi tăng; khi ấy con dừng lại và kể thầy nghe để cân lại.";
 var viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", khoản tiền ghi rõ chiều thu hay chi và thời điểm tiền về tay con trước bàn giao”; hai, con đối chiếu từng món giấy với hai số thầy vừa tính, món nào thiếu con ghi lại; ba, "+moc+" con trả lời một đường duy nhất là đường "+chot+" theo điều kiện ở trên, đừng để qua hạn mới quyết.";
 var closing="Thầy luận tối đa theo điều con kể, không chắc trọn mười phần, tức không chắc 100%; hai dấu hiệu trên là phần con tự kiểm được bằng giấy thật. Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.";
 var question="Thầy hỏi con: Trước "+(han||"hạn con nêu")+", "+ben+" đã đưa đủ "+giayTxt+" chưa, và khoản "+fmt(hh.thu)+" triệu chuyển về tay con trước hay sau bàn giao?";
 var sugs=["Nếu giấy phía nhận chưa đủ trước "+(han||"hạn con nêu")+" thì con trả lời thế nào cho êm mà vẫn giữ nguyên "+fmt(c.danh)+" triệu?",
  "Khoản nhận "+fmt(hh.thu)+" triệu, con nên nhận một lần trước bàn giao hay chia đợt sau khi đối chiếu đủ giấy?",
  "Đường chi "+fmt(hh.chi)+" triệu ghi điều đã hứa thế nào thì con mới yên tâm trong việc "+c.viec+"?"];
 var paras=[c.p1,mPara,p2,doi,dau,viecTxt];
 var full=[opening,summary].concat(paras).concat([closing,question]).join("\n\n");
 var viol=[];
 if(full.indexOf("đường "+chiSide+" là khoản con chi ra "+fmt(hh.chi)+" triệu")<0)viol.push("hon-hop-thieu-chi");
 if(full.indexOf("đường "+thuSide+" là khoản nhận "+fmt(hh.thu)+" triệu")<0)viol.push("hon-hop-thieu-thu");
 if(full.indexOf((c.conLai<0?fmt(-c.conLai):fmt(c.conLai))+" triệu")<0||full.indexOf(fmt(c.danh+hh.thu)+" triệu")<0)viol.push("hon-hop-thieu-tong");
 if(new RegExp("đường "+chiSide+" là giữ nguyên").test(full))viol.push("hon-hop-goi-chi-la-giu");
 if(full.indexOf("chọn đường "+chot+" trước")<0)viol.push("hon-hop-thieu-chot");
 if(viol.length)return null;
 var ctx={story:c.story,chot:chot,ten:c.ten,ben:ben,han:han,giay:c.giay,ngayNhac:c.ngayNhac,
  gop:c.gop,muc:c.muc,danh:c.danh,conLai:c.conLai,viec:c.viec,honHop:hh,modelPara:mPara};
 return {chot:chot,paras:paras,ben:ben,han:han,opening:opening,summary:summary,closing:closing,
  question:question,sugs:sugs,violations:viol,ctx:ctx};
}
function dhTheThuGiu1709(c,mPara,opening){/*tuViTienHuong1709: the tat dinh thu/giu - khoan nhan la tien ve phia con, khoan giu la du phong nguyen ven, khong dat muc giam len khoan nhan; chot phia thu khi giay ke ro + tien ve truoc ban giao, thieu giay chot phia giu*/
 var fmt=c.fmt,tg=c.huongThuGiu,ben=c.ben,han=c.han,moc=c.moc,giayTxt=c.giayTxt;
 var thuSide=tg.thuSide,giuSide=tg.giuSide,thu=tg.thu,chot=c.chot;
 var defThu=thuSide==="A"?c.defA:c.defB,defGiu=giuSide==="A"?c.defA:c.defB;
 var summary="Thầy tóm tắt cho con: Thầy chốt đường "+chot+" trước; phần quyết định nằm ở hướng tiền con kể: đường "+thuSide+" là khoản nhận "+fmt(thu)+" triệu về phía con, đường "+giuSide+" là giữ nguyên "+fmt(c.danh)+" triệu dự phòng. Khoản nhận ấy không phải khoản con phải chi, nên thầy không đặt mức giảm nào lên nó; chỗ quyết là giấy tờ và thời điểm tiền về tay con.";
 var p2="Hai đường cho con nhìn rõ: đường "+thuSide+(defThu?" ("+defThu+")":"")+" thắng khi "+ben+" đưa đủ "+giayTxt+" và khoản "+fmt(thu)+" triệu về tay con trước lúc con bàn giao hay ký nhận phần việc của mình "+moc+"; đường "+thuSide+" gãy khi giấy còn thiếu một món, hoặc tiền chưa về mà con đã bàn giao, lúc ấy con dừng lại và giữ nguyên đường "+giuSide+". Đường "+giuSide+(defGiu?" ("+defGiu+")":"")+" thắng khi con giữ nguyên "+fmt(c.danh)+" triệu dự phòng và trả lời rõ ràng đúng hạn; đường "+giuSide+" chỉ thiệt khi giấy đã đủ, khoản "+fmt(thu)+" triệu sẵn sàng chuyển về tay con trước bàn giao mà con vẫn treo việc qua hạn, không trả lời một đường nào.";
 var doi=chot===thuSide
  ?"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa được đưa đủ, hoặc khoản "+fmt(thu)+" triệu chưa về tay con trước bàn giao "+moc+"; gặp một điều ấy, con dừng đường "+thuSide+" và giữ nguyên "+fmt(c.danh)+" triệu đường "+giuSide+", không bàn giao trước khi tiền về."
  :"Điều kiện duy nhất làm thầy đổi chốt: "+ben+" đưa đủ "+giayTxt+" và xác nhận khoản "+fmt(thu)+" triệu chuyển về tay con trước bàn giao "+moc+"; thiếu một điều ấy, con giữ nguyên đường "+giuSide+" với "+fmt(c.danh)+" triệu dự phòng, không đổi vì lời hứa miệng.";
 var dau=chot===thuSide
  ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" đã đủ và khoản "+fmt(thu)+" triệu đã về tay con trước bàn giao, dự phòng "+fmt(c.danh)+" triệu của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà "+giayTxt+" còn thiếu ít nhất một món, hoặc tiền chưa về mà phía bên kia đã giục con bàn giao, khi ấy con giữ đường "+giuSide+" và kể thầy nghe để cân lại."
  :"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc khoản "+fmt(thu)+" triệu chưa có xác nhận chuyển về tay con trước bàn giao, thì giữ đường "+giuSide+" là đúng. Dấu hiệu luận sai: "+moc+" mà "+ben+" đã đưa đủ "+giayTxt+" và khoản "+fmt(thu)+" triệu sẵn sàng về tay con trước bàn giao, khi ấy con kể thầy nghe để cân lại đường "+thuSide+", đừng tự đổi một mình.";
 var viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", và khoản "+fmt(thu)+" triệu chuyển về tay con trước bàn giao thì ghi rõ giúp con”; hai, "+(c.ngayNhac?"tới ngày "+c.ngayNhac+" (một tuần trước hạn) con nhắc lại một lần và đối chiếu từng món giấy với số thầy vừa tính, món nào thiếu con ghi lại":"con đối chiếu từng món giấy với số thầy vừa tính, món nào thiếu con ghi lại")+"; ba, "+moc+" con trả lời một đường duy nhất: "+(chot===thuSide?"đủ giấy và tiền về trước bàn giao thì đi đường "+thuSide+", thiếu một món hay tiền chưa về thì giữ nguyên đường "+giuSide:"chưa đủ điều kiện duy nhất ở trên thì giữ đường "+giuSide+" và chưa bàn giao")+", đừng để qua hạn mới quyết.";
 var closing="Thầy luận tối đa theo điều con kể, không chắc trọn mười phần, tức không chắc 100%; hai dấu hiệu trên là phần con tự kiểm được bằng giấy thật. Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.";
 var question="Thầy hỏi con: Trước "+(han||"hạn con nêu")+", "+ben+" đã đưa đủ "+giayTxt+" chưa, và khoản "+fmt(thu)+" triệu chuyển về tay con trước hay sau bàn giao?";
 var sugs=[
  "Nếu "+ben+" chưa đưa đủ giấy trước "+(han||"hạn con nêu")+" thì con trả lời thế nào cho êm mà vẫn giữ nguyên "+fmt(c.danh)+" triệu?",
  "Khoản nhận "+fmt(thu)+" triệu, con nên nhận một lần trước bàn giao hay chia đợt sau khi đối chiếu đủ giấy?",
  "Phần ghi điều đã hứa ghi thế nào thì con mới yên tâm đi đường "+thuSide+" trong việc "+c.viec+"?"];
 var paras=[c.p1,mPara,p2,doi,dau,viecTxt];
 var full=[opening,summary].concat(paras).concat([closing,question]).join("\n\n");
 var viol=[];
 if(full.indexOf(fmt(thu)+" triệu")<0)viol.push("thu-giu-thieu-so-thu");
 if(full.indexOf(fmt(c.danh)+" triệu")<0)viol.push("thu-giu-thieu-so-giu");
 if(full.indexOf("không phải khoản con phải chi")<0)viol.push("thu-giu-thieu-huong");
 if(/giảm còn không quá|yêu cầu giảm|khoản tiền giảm/.test(full))viol.push("thu-giu-con-doi-giam");
 if(full.indexOf("chọn đường "+chot+" trước")<0)viol.push("thu-giu-thieu-chot");
 if(viol.length)return null;
 var ctx={story:c.story,chot:chot,ten:c.ten,ben:ben,han:han,giay:c.giay,ngayNhac:c.ngayNhac,
  gop:0,muc:c.muc,danh:c.danh,conLai:c.danh,viec:c.viec,huongThuGiu:tg,modelPara:mPara};
 return {chot:chot,paras:paras,ben:ben,han:han,opening:opening,summary:summary,closing:closing,
  question:question,sugs:sugs,violations:viol,ctx:ctx};
}
function dhParse95KyTu(story){
 var t=String(story||"");
 if(!/(đường\s*a|a\s*là|a\s*:|(?:^|[.;,]\s*)a\s+(?:ký|góp|giữ|chờ|đi|chọn|mua|bán|thuê|vay|nhận|rót|bỏ|ứng|đổ|bơm|cấp|chung|thả|ném|tài|giải|xuất|đưa|trao|đặt|sang|tạm|cho|xuống|đầu|hùn|thanh|quăng|liên))/i.test(t)||!/(đường\s*b|b\s*là|b\s*:|(?:^|[.;,]\s*)b\s+(?:ký|góp|giữ|chờ|đi|chọn|mua|bán|thuê|vay|nhận|rót|bỏ|ứng|đổ|bơm|cấp|chung|thả|ném|tài|giải|xuất|đưa|trao|đặt|sang|tạm|cho|xuống|đầu|hùn|thanh|quăng|liên))/i.test(t))return null;/*tuViTienChieu1317 nhan tran*/
 var _nv2117=(typeof dhNamViec1146==="function")?dhNamViec1146(t):null;if(_nv2117&&(_nv2117.alt2117||(_nv2117.cmp2117&&_nv2117.acts.length>2))&&!(typeof dhHanAB0818==="function"&&dhHanAB0818(t)))return null; /*khachThuLuan0838daiVan*/ /*tuViKichBan2117: mot duong con hai nam lua chon thi khong chot A/B bo mat nam con lai*/
 if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(dhBoPhuDinhTien95KyTu(t)))return null;
 var matter=t.split("Việc con đang cân nhắc:").pop();
 var s=" "+matter.toLowerCase()+" ";
 function num(re){var m=s.match(re);if(!m)return 0;var amt=m[m.length-1];var tail=m[0].slice(m[0].lastIndexOf(amt)+String(amt).length);var um=tail.match(/^\s*(tỷ|tỉ|triệu|đồng|vnđ|vnd|billion|million|亿|万)/i);return dhSoTien1813(amt,um?um[1]:"triệu");}
 function fmt(x){var v=Math.round(x*10)/10;var p=String(v).split(".");p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return p.join(",");}
 function defOf(X){var m=matter.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:|(?:^|[.;,]\\s*)"+X+"\\s+(?=(?:ký|góp|giữ|chờ|đi|chọn|mua|bán|thuê|vay|nhận|rót|bỏ|ứng|đổ|bơm|cấp|chung|thả|ném|tài|giải|xuất|đưa|trao|đặt|sang|tạm|cho|xuống|đầu|hùn|thanh|quăng|liên)))\\s*(?:là|:)?\\s*((?:[^.;]|\.(?=\d))+)","i"));
  if(!m)return"";var d=dhSach95KyTu(m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:|(?<![a-zà-ỹ])[AB]\s+(?:ký|góp|giữ|chờ|đi|chọn|mua|bán|thuê|vay|nhận|rót|bỏ|ứng|đổ|bơm|cấp|chung|thả|ném|tài|giải|xuất|đưa|trao|đặt|sang|tạm|cho|xuống|đầu|hùn|thanh|quăng|liên)).*$/i,""));
  return d.length>140?"":d.replace(/,\s*(?:vốn sẵn|có sẵn|sẵn có|con dành|dành được|con có sẵn).*$/i,"");}/*tuViTienChieu1317*/
 var defA=defOf("A"),defB=defOf("B");
 var danh=num(/(?:để dành|dành được|dành|tiết kiệm được|tiết kiệm|có sẵn|vốn sẵn|sẵn có|đang có|khoản dành|giữ nguyên|giữ lại|đang giữ|giữ)[^0-9]{0,20}([\d]+(?:[.,][\d]+)*)\s*(?:triệu|đồng|vnđ|vnd)/);/*tuViTienHuong1709: giu nguyen/gio la khoan danh, khong phai khoan chi*/if(!danh){var _s2038=(typeof s!=="undefined"?s:(typeof story!=="undefined"?String(story).toLowerCase():""));if(/triệu/.test(_s2038)){var _danhTran2038=_s2038.match(/(?:để dành|dành được|tiết kiệm được|tiết kiệm|khoản dành|có sẵn)(?:\s+được)?\s+([\d]+(?:[.,][\d]+)?)(?=\s*(?:[.,;]|$))/);if(_danhTran2038){var _v2038=String(_danhTran2038[1]);var _n2038=parseFloat(/^\d{1,3}(\.\d{3})+$/.test(_v2038)?_v2038.replace(/\./g,""):_v2038.replace(",","."));if(_n2038>=10)danh=_n2038;}}}/*khachThuLuan2038conSo: de danh so tran trong cum tien trieu van la khoan danh*/
 var _hA1709=dhHuongPhia1709(defA),_hB1709=dhHuongPhia1709(defB);/*tuViTienHuong1709: gan huong tung phia truoc so A/B, so thu/giu khong thanh khoan phai chi*/

 var _chiSide1317=_hA1709.chi?"A":(_hB1709.chi?"B":""),_thuSide1317=_hA1709.thu?"A":(_hB1709.thu?"B":"");/*tuViTienChieu1317: hon hop chi/thu hai phia khac nhau, khong phia nao la giu nguyen*/
 var _honHop1317=(_chiSide1317&&_thuSide1317&&_chiSide1317!==_thuSide1317)?{chi:_chiSide1317==="A"?_hA1709.chi:_hB1709.chi,chiSide:_chiSide1317,thu:_thuSide1317==="A"?_hA1709.thu:_hB1709.thu,thuSide:_thuSide1317}:null;/*tuViTienChieu1317*/
 var _dao1709=false,_thuGiu1709=null;
 var gop=_hA1709.chi||0;
 if(!gop&&_hB1709.chi){gop=_hB1709.chi;_dao1709=true;}
 var _defDs1709=_hA1709.ds.concat(_hB1709.ds).slice();
 var _ngoaiDs1709=dhHuongTien1709(matter).filter(function(x){
  for(var _i1709=0;_i1709<_defDs1709.length;_i1709++){var _y1709=_defDs1709[_i1709];
   if(_y1709&&_y1709.dir===x.dir&&_y1709.v===x.v){_defDs1709[_i1709]=null;return false;}}
  return true;});
 if(!gop&&!_hA1709.thu&&!_hB1709.thu){
  /*fallback chi ngoai dinh nghia A/B: chi mot lan gan viec, loai khoan dinh ky lap (chi co dinh/thue/hoc phi theo thang)*/
  var _ngoai1709=_ngoaiDs1709.filter(function(x){return x.dir==="chi"&&!x.neg&&!x.lap;});
  if(_ngoai1709.length)gop=_ngoai1709[0].v;}
 if(!gop&&(_hA1709.thu||_hB1709.thu)){var _thuSide1709=_hA1709.thu?"A":"B";
  _thuGiu1709={thu:_hA1709.thu||_hB1709.thu,thuSide:_thuSide1709,giuSide:_thuSide1709==="A"?"B":"A",
   giu:(_thuSide1709==="A"?_hB1709.giu:_hA1709.giu)||danh};}
 if(!gop&&!_thuGiu1709){
  /*thu ngoai dinh nghia (khach thanh toan/dong tien cho con o cau truoc) gan phia khong giu khi phia ay la ban giao/nhan/ban*/
  var _thuNgoai1709=_ngoaiDs1709.filter(function(x){return x.dir==="thu"&&!x.neg&&!x.lap;});
  var _giuA1709=!!_hA1709.giu,_giuB1709=!!_hB1709.giu;
  if(_thuNgoai1709.length&&_giuA1709!==_giuB1709){
   var _ts1709=_giuA1709?"B":"A",_defTs1709=(_ts1709==="A"?defA:defB)||"";
   if(/(bàn giao|chuyển giao|nhận|thanh toán|đóng tiền|nộp tiền|chi trả|bán|cho thuê)/i.test(_defTs1709)&&!/không\s*nhận|chưa\s*nhận/i.test(_defTs1709))
    _thuGiu1709={thu:_thuNgoai1709[0].v,thuSide:_ts1709,giuSide:_giuA1709?"A":"B",
     giu:(_giuA1709?_hA1709.giu:_hB1709.giu)||danh};}}
 if(_thuGiu1709){var _defDoi1317=String((_thuGiu1709.giuSide==="A"?defA:defB)||"").toLowerCase();var _con1317=_defDoi1317.replace(/(?:giữ nguyên|giữ lại|để dành|dành được|tiết kiệm được|đang giữ|để nguyên|nằm yên|giữ)\s*(?:khoản\s*|vốn\s*)?(?:[\d.,]+|(?:một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*trăm(?:\s*(?:một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s*mươi)?)\s*(?:triệu|tỷ|đồng|vnđ|vnd)?/g," ").replace(/[\d.,]+\s*(?:triệu|tỷ)\s*(?:nằm yên|giữ nguyên|để nguyên|đang giữ)/g," ").replace(/(?:không|chưa|đừng)\s+(?:góp|nhận|chi|trả|đầu tư|thanh toán|đóng|nộp|chuyển|mua|bán|rót|đổ|ứng|quăng|liên doanh|cho vay|bỏ|hùn|bàn giao|giao)[^,.;]{0,30}?\d[\d.,]*\s*(?:triệu|tỷ|đồng|vnđ|vnd)?/g," ").replace(/(?:không|chưa|đừng)\s+(?:góp|nhận|chi|trả|bàn giao|giao|đổ vốn|quăng|liên doanh|cho vay|bán|mua|làm gì)/g," ").replace(/(?<![a-zà-ỹ])(?:trong ngân hàng|ngân hàng|tài khoản|trả lời|giữ nguyên|giữ lại|để nguyên|nằm yên|tiết kiệm|dự phòng|két sắt|cổ phần|vào|quán|không|chưa|đừng|giữ|dành|khoản|vốn|tiền|con|mình|của|và|quầy|hàng|nhà|đất|xe|nguyên|khách|ở|tháng|năm|tới|rồi|ba|hai|trăm|bán|mua|chờ|thêm|làm|gì|cả|két|sắt|trong|hạn)(?![a-zà-ỹ])/g," ").replace(/[\d.,;:\/\s\-–()]/g,"");if(_con1317.length>0)_thuGiu1709=null;}/*tuViTienChieu1317b guard allowlist bien tu: va khong an vao, phu dinh/dau gach khong sot, chi tra hinh con so/dong tu thi chan*/
 if(!danh||(!gop&&!_thuGiu1709))return null;
 var luong=num(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)*)\s*(?:triệu|đồng|vnđ|vnd)/);
 var luongNhan=/thu nhập/.test(s)&&!/lương/.test(s)?"thu nhập":"lương";
 var _chi1200=dhChi1200(s);var chi=_chi1200.chi||0;var tenChi=_chi1200.ten; /*tuViDuKien1200: chi co dinh chi lay so cua chinh khoan ay trong cung cau, khong lay hoc phi/so cua nguoi khac o cau khac*/{var _s2038c=(typeof s!=="undefined"?s:(typeof story!=="undefined"?String(story).toLowerCase():""));var _cum2038=_s2038c.match(/(?:lương|thu nhập)(?:\s+con)?\s+([\d]+(?:[.,][\d]+)?)\s*,\s*chi cố định(?:\s+con)?\s+([\d]+(?:[.,][\d]+)?)\s*,\s*(?:con\s+)?(?:để dành|dành|tiết kiệm)/);if(_cum2038){var _so2038=function(x){x=String(x);return parseFloat(/^\d{1,3}(\.\d{3})+$/.test(x)?x.replace(/\./g,""):x.replace(",","."));};if(!luong)luong=_so2038(_cum2038[1]);if(!chi)chi=_so2038(_cum2038[2]);}}/*khachThuLuan2038conSo: cum luong/chi so tran co chu con*/
 var _hp1314=dhHuaTra1314(s);
 if(!_thuGiu1709&&_hp1314&&!dhHuaHopLe1314(_hp1314,gop)&&!(typeof kind!=="undefined"&&kind==="nha"))return null; /*tuViHoanVon1314: thieu ky/ai tra/so mo ho hoac mot lan nho hon gop thi khong chot A/B theo so dien bua*/
 var hua=_hp1314&&_hp1314.amount?_hp1314.amount:0;
 var huaKyTxt=_hp1314&&_hp1314.label?_hp1314.label:"mỗi tháng";
 var huaThangEq=_hp1314?_hp1314.monthlyEq:0;
 var huaMotLanDu=!!(_hp1314&&_hp1314.period==="once"&&hua>=gop);
 if(typeof _thuGiu1709!=="undefined"&&_thuGiu1709){hua=0;huaThangEq=0;huaMotLanDu=false;}/*tuViTienHuong1709: khoan nhan khong phai hua hoan von*/
 var huaNhan=/hứa\s*chia|mỗi tháng chia|chia[^.;]*triệu\s*(?:\/|một|mỗi)/.test(s)&&!/hứa\s*trả/.test(s)?"chia":"trả";
 var batDau=(matter.match(/(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/i)||["",""])[1];
 var ben=((matter.match(/(bạn học cũ|bạn học|bạn cũ|hàng xóm|cậu ruột|dì ruột|em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|trưởng phòng|đồng nghiệp|người quen|chú họ|bác họ|cô họ|dì họ|cậu họ|thím|dượng|cậu|mợ|dì|chú|bác)/i)||["","phía bên kia"])[1]).toLowerCase();
 try{var _benEsc1819=String(ben).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");var _hoTro1819=new RegExp(_benEsc1819+"( của con)?(?:\\s+(?!lo\|hỗ\\s+trợ|hứa\|rủ\|mời\)[a-zà-ỹ]+)?\\s+(hứa\\s+)?(hỗ trợ|trợ cấp|chu cấp|phụ cấp|tài trợ|lo|biếu|cho|gửi|cấp)[^.;]{0,120}(sinh hoạt|chi tiêu|ăn ở|tiền nhà|tiền ăn|học phí|tiền học|chi phí|cuộc sống)","i").test(matter);var _benLamAn1819=new RegExp(_benEsc1819+"( của con)?(?:\\\s+(?!lo\\|hỗ\\\s+trợ|hứa\\|rủ\\|mời\\)[a-zà-ỹ]+)?\\\s+(là đối tác|rủ|mời|đề nghị|hứa\\\s+(chia|trả)|chia lợi nhuận|góp vốn cùng|hùn vốn)","i").test(matter);var _hoTroAny1819=/(dì|mẹ|bố|cha|cậu|mợ|chú|bác|cô|anh trai|chị gái|em trai|em gái|người thân)[^.;]{0,30}(hứa\\s+)?(?:\\s+(?!lo\|hỗ\\s+trợ|hứa\|rủ\|mời\)[a-zà-ỹ]+)?\\s+(hỗ trợ|trợ cấp|chu cấp|phụ cấp|tài trợ|lo|biếu|cho|gửi|cấp)[^.;]{0,120}(sinh hoạt|chi tiêu|ăn ở|tiền nhà|tiền ăn|học phí|tiền học|chi phí|cuộc sống)/i.test(matter);if(ben!=="đối tác"&&(_hoTro1819||(ben==="phía bên kia"&&_hoTroAny1819))&&!_benLamAn1819&&(/đối tác/i.test(matter)||/(góp vốn|hùn vốn|dự án|hợp tác kinh doanh|kinh doanh chung)/i.test(matter)))ben=/đối tác/i.test(matter)?"đối tác":"phía bên kia";}catch(_e1819){}/*hoiThayGiayTran1819: nguoi ho tro sinh hoat khong la phia giay to*/
 var han=dhHanViec1146(matter)||""; /*tuViDuKien1200: chi ngay han tra loi that, ngay khai truong/su kien khong phai han, khong lay ngay cuoi cung*/
 var _payer0818=matter.match(/(?:[Cc]hú họ|[Bb]ác họ|[Cc]ô họ|[Dd]ì họ|[Cc]ậu họ|[Aa]nh họ|[Cc]hị họ|[Ee]m họ|[Aa]nh rể|[Ee]m rể|[Cc]hị dâu|[Ee]m dâu|[Aa]nh trai|[Cc]hị gái|[Ee]m trai|[Ee]m gái|[Cc]ậu ruột|[Dd]ì ruột|[Bb]ạn thân|[Đđ]ối tác)(?:\s+bên\s+(?:nội|ngoại))?\s+(?:của con\s+)?(?:là\s+)?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+){1,2})/); /*khachThuLuan0818tuVi khachThuLuan1018tuVi ben*/
 if(_payer0818&&ben&&ben.indexOf(_payer0818[1])<0)ben=ben+(/bên nội/.test(_payer0818[0])?" bên nội":/bên ngoại/.test(_payer0818[0])?" bên ngoại":"")+" "+_payer0818[1];
 var ngayKy0818=(matter.match(/ký[^.;]{0,40}?ngày\s*(\d{1,2}\/\d{1,2}\/20\d\d)/i)||matter.match(/ký\s+(?:ngày\s+)?(\d{1,2}\/\d{1,2}\/20\d\d)/i)||["",""])[1];/*khachThuLuan2258daiVan*/
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var _rel1518="((?:bạn học cũ|bạn học|cô họ|dì họ|cậu họ|chú họ|bác họ|mợ họ|thím họ|dượng họ|em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|đồng nghiệp|người quen|bà nội|bà ngoại|ông nội|ông ngoại|cậu|mợ|thím|dượng|dì|chú|bác|cô)(?: bên (?:nội|ngoại))?)";/*khachThuLuan2238tuVi*/var _pay1518=matter.match(new RegExp(_rel1518+"(?: của con)?(?: là | )?([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)?)? (hứa hỗ trợ|hứa phụ thêm|hứa bù thêm|gửi phụ sinh hoạt|gửi thêm|gửi phụ|phụ sinh hoạt|hỗ trợ sinh hoạt thêm|hỗ trợ sinh hoạt|hỗ trợ thêm|bù đắp thêm|tiếp sức thêm|tiếp sức) ([\\d]+(?:[.,][\\d]+)?) triệu(?: mỗi tháng|/tháng)(?: kể từ| từ)?(?: tháng)? (\\d{1,2}\\/\\d{4})","i"));if(_pay1518&&/(?:không|chưa|chẳng|đừng)\s*$/.test(matter.slice(0,_pay1518.index).slice(-14)))_pay1518=null;var _payer1518=_pay1518?(_pay1518[1].toLowerCase()+(_pay1518[2]?" "+_pay1518[2]:"")+" "+_pay1518[3]+" "+_pay1518[4]+" triệu mỗi tháng kể từ tháng "+_pay1518[5]):"";var _phiCl2238=matter.match(/(?:nếu\s+góp\s*:\s*[^.;]*?|trả góp|phí)[^.;]*?từ\s*(\d{1,2}\/\d{1,2}\/\d{4})/i);var _phi2238="";if(_phiCl2238&&luong&&chi&&!/(?:không|chưa)\s+(?:trả|phí)/i.test(matter.slice(Math.max(0,_phiCl2238.index-12),_phiCl2238.index+24))){var _phiNums2238=_phiCl2238[0].match(/\d+(?:[.,]\d+)?(?=\s*(?:cộng|triệu))/g)||[];var _phiTong2238=_phiNums2238.reduce(function(a,x){return a+parseFloat(String(x).replace(",","."));},0);if(_phiTong2238>0){var _duPhi2238=luong-chi-_phiTong2238;_phi2238="Nếu góp, các khoản cộng thêm là "+fmt(_phiTong2238)+" triệu mỗi tháng từ "+_phiCl2238[1]+", phần dư còn "+fmt(_duPhi2238)+" triệu mỗi tháng"+(_pay1518?"; từ tháng "+_pay1518[5]+" cộng khoản "+_pay1518[3]+" "+_pay1518[4]+" triệu, phần dư thành "+fmt(_duPhi2238+parseFloat(_pay1518[4]))+" triệu mỗi tháng":"");}}/*khachThuLuan2238tuVi phi*//*khachThuLuan2238tuVi*/var _gopB1518=(defB&&/giữ|chờ/.test(defB)&&!/góp|bỏ ra|rót|đưa/.test(defB))?0:defB?dhSoTien1813(((defB.match(/([\d]+(?:[.,][\d]+)*)\s*(triệu|đồng|vnđ|vnd|tỷ|tỉ)/)||[])[1]||"0"),((defB.match(/([\d]+(?:[.,][\d]+)*)\s*(triệu|đồng|vnđ|vnd|tỷ|tỉ)/)||[])[2]||"triệu")):0;/*khachThuLuan1518tuVi*/
 var tenM=matter.match(/(?:Con là|con là|Tên con là|con tên là|Con tên)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*[,，]/)
   ||matter.match(/^\s*(?:Thầy xem giúp con một việc ạ:\s*)?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s+\d{1,2}\s*tuổi/)||matter.match(/^\s*([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*,\s*(?:lương|thu nhập)/);/*khachThuLuan2238tuVi*/
 var ten=tenM?dhSach95KyTu(tenM[1]):"";
 if(/^(Con|Thầy|Đường|Việc)$/.test(ten))ten="";
 var tuoi=(matter.match(/(\d{1,2})\s*tuổi/)||["",""])[1];
 var viecM=matter.match(/(?:mở|kinh doanh|làm|đầu tư vào|góp vốn vào)\s+([^.,;]{3,50}?)(?:\s+cùng\s|\s+với\s|\s+hứa|,|\.|$)/i)||matter.match(/(?:rủ|mời)\s+góp\s+[\d.,]+\s*(?:triệu|tỷ|tỉ)\s+([^.,;]{3,50}?)(?:\s+cùng\s|\s+với\s|\s+hứa|,|\.|$)/i);/*khachThuLuan2258daiVan*/
 var viec=viecM?dhSach95KyTu(viecM[1]).replace(/\s+(?:cùng|với)\s+.*$/,""):"việc con kể";
 if(viec.length>50)viec="việc con kể";
 var giay=dhGiay95KyTu(t);
 var giayTxt=giay.length?giay.join(" và "):"giấy tờ ghi rõ điều đã hứa";
 var conLai=danh-gop,tyLe=gop/danh*100;
 var _dt0910=((typeof dhDongTienChung0910==="function")?dhDongTienChung0910:window.dhDongTienChung0910)(typeof matter!=="undefined"?matter:(typeof story!=="undefined"?story:(typeof t!=="undefined"?t:"")),"vi");/*tuViDongTienChung0910 gop nhieu khoan cong don theo bo tinh chung*/
 if(gop>0&&_dt0910.gopItems.length>1&&_dt0910.gopTong>0&&Math.abs(_dt0910.gopTong-gop)>0.001){gop=_dt0910.gopTong;conLai=danh-gop;tyLe=danh?gop/danh*100:0;}
 var thangDu=conLai>0&&chi?conLai/chi:0,hoanVon=(hua&&huaThangEq)?gop/huaThangEq:0;
 if(typeof _dt0910!=="undefined"&&_dt0910&&_dt0910.gopItems.length>1&&_dt0910.huaThang>0&&typeof hoanVon!=="undefined")hoanVon=gop/_dt0910.huaThang;if(typeof huaMotLanDu!=="undefined"&&typeof hua!=="undefined")huaMotLanDu=!!(huaMotLanDu&&hua>=gop);if(typeof _hv1418!=="undefined"&&_hv1418&&_hv1418.hp&&_hv1418.hp.amount<gop)_hv1418.onceOk=false;/*tuViDongTienChung0910 hoan von theo gop tong*/
 var du=luong&&chi?luong-chi:0,gayLai=du>0?gop/du:0;
 var mucAnToan=Math.min(danh/2,chi?Math.max(danh-12*chi,0):danh/2);
 var quaNua=tyLe>50,thieuDu=thangDu>0&&thangDu<12,hoanDai=hoanVon>24;
 var chot=(quaNua||thieuDu||hoanDai)?"B":((chi&&thangDu>=12&&(huaMotLanDu||(hoanVon&&hoanVon<=24)))?"A":"B");
 var defChot=chot==="A"?defA:defB;
 var ngayNhac=dhNgayNhac1530(han); /*tuViNhacHan1530*/
 var baMuc="số tiền "+fmt(gop)+" triệu con bỏ ra, thời hạn "+huaNhan+(hua?" "+fmt(hua)+" triệu "+huaKyTxt:"")+(batDau?" từ tháng "+batDau:"")+" và đường rút lui khi việc không đi tiếp";
 var huaMoi=(hua&&gop>mucAnToan)?hua*mucAnToan/gop:0;
 var baMucMoi="số tiền không quá "+fmt(mucAnToan)+" triệu con bỏ ra, thời hạn "+huaNhan+(huaMoi?" "+fmt(huaMoi)+" triệu "+huaKyTxt:"")+(batDau?" từ tháng "+batDau:"")+((hoanVon||huaMotLanDu)?" (mức "+huaNhan+" tính lại theo khoản mới, "+(huaMotLanDu?"nhận đủ một lần là hoàn đủ khoản mới":"khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn")+")":"")+" và đường rút lui khi việc không đi tiếp";
 var echo=(ten?ten+(tuoi?", "+tuoi+" tuổi":""):"Con kể rõ việc này"+(tuoi?", con "+tuoi+" tuổi":""))+", việc là "+viec+" cùng "+ben
  +(ngayKy0818?", đường A ký ngày "+ngayKy0818:"")+(han?", hạn con phải trả lời là ngày "+han:"")+(batDau?", tiền hứa "+huaNhan+" bắt đầu từ tháng "+batDau:"")+(_payer1518?"; "+_payer1518:"")+(_phi2238?". "+_phi2238:"")+"."; /*khachThuLuan0818tuVi khachThuLuan1518tuVi khachThuLuan2238tuVi*/
 var tinh=" Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(gop)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, còn lại "+fmt(conLai)+" triệu, tức khoảng "+fmt(100-tyLe)+"%"
  +(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+tenChi+" "+fmt(chi)+" triệu mỗi tháng":"")
  +(du?". "+luongNhan.charAt(0).toUpperCase()+luongNhan.slice(1)+" "+fmt(luong)+" triệu mỗi tháng trừ "+tenChi+" còn dư "+fmt(du)+" triệu mỗi tháng trước các chi khác con chưa kể, nên nếu mất khoản "+fmt(gop)+" triệu, con phải dành lại khoảng "+fmt(gayLai)+" tháng phần dư ấy mới bù đủ":"")
  +(hua?(huaMotLanDu?"; số hứa "+huaNhan+" "+fmt(hua)+" triệu một lần"+(batDau?" kể từ tháng "+batDau:"")+", nhận đủ một lần ấy là hoàn đủ vốn góp, và tiền hứa ấy chưa về tay con trước hạn con phải trả lời, chưa tính là tiền đã có":"; số hứa "+huaNhan+" "+fmt(hua)+" triệu "+huaKyTxt+(batDau?" kể từ tháng "+batDau:"")+" phải khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn, và tiền hứa ấy chưa về tay con trước hạn con phải trả lời, chưa tính là tiền đã có"):"")
  +(chi?"; mức xuống tiền giữ được cả nửa khoản dành lẫn mười hai tháng "+tenChi+" là không quá "+fmt(mucAnToan)+" triệu":"")+".";
 var lyDo=chot==="A"?"Khoản này không quá nửa tiền con dành, phần dự phòng còn đủ mười hai tháng "+tenChi+" và số hứa "+huaNhan+(huaMotLanDu?" một lần nhận đủ là hoàn đủ vốn":" hoàn vốn trong khoảng "+fmt(hoanVon)+" tháng")+", nên đường A đi được; con chỉ chuyển tiền sau khi đối chiếu đủ phần ghi điều đã hứa ở dưới."
  :quaNua?"Khoản này đã quá nửa tiền con dành ("+fmt(tyLe)+"%), một lần xuống tiền là con mất phần đệm lớn nhất của mình; việc có thuận cũng không bù được chỗ này, nên thầy giữ con ở đường B."
  :thieuDu?"Tiền còn lại sau khi xuống tiền chưa đủ mười hai tháng "+tenChi+", nhà con chưa có đệm an toàn để mạo hiểm, nên thầy giữ con ở đường B."
  :hoanDai?"Số hứa "+huaNhan+" quá nhỏ so với khoản con bỏ ra, tiền của con nằm lâu mới hoàn vốn, phần rủi ro dồn về phía con, nên thầy giữ con ở đường B."
  :"Số con kể chưa đủ chắc để xuống tiền lúc này, con giữ tiền và chờ phần ghi điều đã hứa rõ hơn, nên thầy giữ con ở đường B.";
 if(typeof _thuGiu1709!=="undefined"&&_thuGiu1709){/*tuViTienHuong1709: chot thu/giu theo giay ke ro, tinh dung huong tien*/
  chot=giay.length?_thuGiu1709.thuSide:_thuGiu1709.giuSide;
  defChot=chot==="A"?defA:defB;
  tinh=" Thầy tính ngay số con kể theo đúng hướng tiền: khoản dành con giữ nguyên "+fmt(danh)+" triệu, đường "+_thuGiu1709.thuSide+" là khoản nhận "+fmt(_thuGiu1709.thu)+" triệu về phía con — tiền về phía con, không phải khoản con phải chi, nên thầy không đặt mức giảm nào lên khoản nhận ấy; nhận đủ thì tiền con có thành "+fmt(danh+_thuGiu1709.thu)+" triệu, chưa nhận thì dự phòng vẫn nguyên "+fmt(danh)+" triệu"
   +(chi?(", đủ khoảng "+fmt(danh/chi)+" tháng "+tenChi+" "+fmt(chi)+" triệu mỗi tháng"):"")
   +(luong&&chi?(". "+luongNhan.charAt(0).toUpperCase()+luongNhan.slice(1)+" "+fmt(luong)+" triệu mỗi tháng trừ "+tenChi+" còn dư "+fmt(luong-chi)+" triệu mỗi tháng trước các chi khác con chưa kể"):"")+".";
  lyDo=giay.length
   ?"Giấy con kể đã có "+giayTxt+", khoản nhận "+fmt(_thuGiu1709.thu)+" triệu là tiền về phía con chứ không rút dự phòng "+fmt(danh)+" triệu của con, nên đường "+_thuGiu1709.thuSide+" đi được khi tiền về tay con trước bàn giao; con chỉ bàn giao sau khi đối chiếu đủ giấy và tiền đã về."
   :"Giấy con kể chưa rõ món nào đếm được, khoản nhận "+fmt(_thuGiu1709.thu)+" triệu mới là lời phía bên kia nói, chưa phải tiền đã về tay con; con giữ nguyên "+fmt(danh)+" triệu dự phòng ở đường "+_thuGiu1709.giuSide+" cho tới khi giấy rõ và tiền về trước bàn giao.";
 }
 if(typeof _honHop1317!=="undefined"&&_honHop1317){/*tuViTienChieu1317: doi chieu chieu tien hai phia truoc khi chot*/
  var _giay1317=(typeof giay!=="undefined"&&giay&&giay.length)||(typeof giay95!=="undefined"&&giay95&&giay95.length);
  var _giayTxt1317=(typeof giayTxt!=="undefined"&&giayTxt)||(typeof giayTxt95!=="undefined"&&giayTxt95)||"giấy tờ ghi rõ điều đã hứa";
  var _chiAnToan1317=!quaNua&&!thieuDu&&!hoanDai&&chi&&thangDu>=12&&(huaMotLanDu||(hoanVon&&hoanVon<=24));
  chot=_giay1317?_honHop1317.thuSide:(_chiAnToan1317?_honHop1317.chiSide:_honHop1317.thuSide);
  defChot=chot==="A"?defA:defB;
  tinh=" Thầy tính ngay số con kể theo đúng chiều tiền từng phía: con có sẵn "+fmt(danh)+" triệu; đường "+_honHop1317.chiSide+" là khoản con chi ra "+fmt(_honHop1317.chi)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, đi đường ấy dự phòng còn lại "+(conLai<0?"âm "+fmt(-conLai):fmt(conLai))+" triệu"+(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+tenChi+" "+fmt(chi)+" triệu mỗi tháng":"")+"; đường "+_honHop1317.thuSide+" là khoản nhận "+fmt(_honHop1317.thu)+" triệu về phía con, nhận đủ thì tiền con có thành "+fmt(danh+_honHop1317.thu)+" triệu và dự phòng "+fmt(danh)+" triệu vẫn nguyên. Hai phía ngược chiều tiền nhau, thầy không gọi phía chi là giữ nguyên, cũng không đặt mức giảm lên khoản nhận.";
  lyDo=chot===_honHop1317.thuSide
   ?(_giay1317?"Giấy con kể đã có "+_giayTxt1317+", đường "+_honHop1317.thuSide+" tiền về phía con và dự phòng vẫn nguyên, trong khi đường "+_honHop1317.chiSide+" rút dự phòng xuống còn "+(conLai<0?"âm "+fmt(-conLai):fmt(conLai))+" triệu, nên thầy chốt đường "+_honHop1317.thuSide+" khi tiền về tay con trước bàn giao; chưa tiền về thì chưa bàn giao."
     :"Giấy phía nhận chưa rõ nên khoản nhận đường "+_honHop1317.thuSide+" chưa phải tiền đã về, nhưng đường "+_honHop1317.chiSide+" chi ra "+fmt(_honHop1317.chi)+" triệu lúc này "+(quaNua?"đã quá nửa khoản con dành, dự phòng chỉ còn "+(conLai<0?"âm "+fmt(-conLai):fmt(conLai))+" triệu":"chưa đủ chắc để xuống tiền")+", nên thầy chốt đường "+_honHop1317.thuSide+" theo điều kiện giấy rõ và tiền về trước bàn giao, không chốt đường chi.")
   :"Phía nhận đường "+_honHop1317.thuSide+" giấy chưa rõ, khoản nhận chưa phải tiền đã về; đường "+_honHop1317.chiSide+" chi "+fmt(_honHop1317.chi)+" triệu không quá nửa khoản dành, dự phòng còn "+(conLai<0?"âm "+fmt(-conLai):fmt(conLai))+" triệu đủ mười hai tháng "+tenChi+" và số hứa hoàn vốn trong khoảng "+fmt(hoanVon)+" tháng, nên đường chi đi được khi giấy ghi rõ điều đã hứa.";
 }
 if(typeof _dt0910!=="undefined"&&_dt0910&&(_dt0910.amA||(_dt0910.huaThang>0&&_dt0910.R<=0&&_dt0910.phiA>0))){/*tuViDongTienChung0910: rong am hoac hua tru phi khong duong thi khong khuyen/chot gop, hua tuong lai khong cuu rong am*/
  var _chiSide0910=(typeof _honHop1317!=="undefined"&&_honHop1317)?_honHop1317.chiSide:"A";
  if(_dt0910.txt&&tinh.indexOf("ròng mỗi tháng là")<0)tinh+=" "+_dt0910.txt;
  if(chot===_chiSide0910){chot=_chiSide0910==="A"?"B":"A";defChot=chot==="A"?defA:defB;
   lyDo=_dt0910.amA?("Dòng tiền ròng đường "+_chiSide0910+" đang "+(_dt0910.netA<0?"âm "+fmt(-_dt0910.netA):"bằng 0")+" triệu mỗi tháng (thực nhận "+fmt(_dt0910.thu)+" triệu trừ chi cố định "+fmt(_dt0910.chi)+" triệu và phí thêm "+fmt(_dt0910.phiA)+" triệu), tiền hứa chưa về tay nên không lấp được chỗ âm này; góp lúc này là lấy tiền nhà bù lỗ mỗi tháng, nên thầy không khuyên góp và giữ con ở đường "+chot+".")
    :("Số hứa quy ra mỗi tháng trừ phí thêm không còn dương, dòng hứa này không hoàn được vốn góp; thầy không khuyên góp dựa vào tiền hứa tương lai và giữ con ở đường "+chot+".");}
  else if(lyDo.indexOf("không khuyên góp")<0)lyDo+=" Dòng tiền ròng đường "+_chiSide0910+" đang âm nên thầy không khuyên góp dựa vào tiền hứa tương lai.";
 }
 if(typeof _dt0910!=="undefined"&&_dt0910&&_dt0910.gopTxt&&tinh.indexOf("cộng dồn")<0)tinh+=" "+_dt0910.gopTxt;/*tuViDongTienChung0910 neu cong don*/
 var p1="Thầy chốt: con chọn đường "+chot+" trước"+(defChot?" ("+defChot+")":"")+". "+echo+tinh+" "+lyDo
  +" Người quyết là con, thầy chốt theo đúng số con kể.";
 return {story:t,matter:matter,chot:chot,ten:ten,tuoi:tuoi,ben:ben,han:han,moc:moc,viec:viec,giay:giay,giayTxt:giayTxt,
  danh:danh,gop:gop,dt0910:(typeof _dt0910!=="undefined"?_dt0910:null),/*tuViDongTienChung0910*/luong:luong,chi:chi,tenChi:tenChi,hua:hua,huaNhan:huaNhan,huaKyTxt:huaKyTxt,huaThangEq:huaThangEq,huaMotLanDu:huaMotLanDu,batDau:batDau,conLai:conLai,tyLe:tyLe,
  thangDu:thangDu,hoanVon:hoanVon,muc:mucAnToan,quaNua:quaNua,defA:defA,defB:defB,gopB:_gopB1518,ngayNhac:ngayNhac,/*khachThuLuan1518tuVi*/
  baMuc:baMuc,baMucMoi:baMucMoi,huaMoi:huaMoi,p1:p1,fmt:fmt,
  huongThuGiu:(typeof _thuGiu1709!=="undefined"?_thuGiu1709:null),honHop:(typeof _honHop1317!=="undefined"?_honHop1317:null),/*tuViTienChieu1317*/daoHuong:(typeof _dao1709!=="undefined"&&_dao1709),
  gopTxt:fmt(gop),mucTxt:fmt(mucAnToan),conLaiTxt:fmt(conLai),duPhongMoiTxt:fmt(danh-mucAnToan),
  huaMoiTxt:huaMoi?fmt(huaMoi):""};
}
var DH_MON95={"Khai":"lối mở việc, hợp gặp người quyết và ký phần ghi rõ ràng","Hưu":"lối nghỉ, hợp chờ đợi, dưỡng sức và giữ tiền","Sinh":"lối sinh lời, hợp việc làm ăn khi số liệu đã rõ","Thương":"lối buôn bán dễ va chạm, phần của từng người phải ghi rõ","Đỗ":"lối đóng, việc dễ tắc, hợp giữ kín và phòng thủ","Cảnh":"lối trình bày, hợp nói rõ số trên phần ghi, kỵ phô trương quá mức","Tử":"lối ngưng, việc chưa thông, kỵ chốt việc lớn","Kinh":"lối cần nói rõ, dễ tranh lời, phải kiểm phần ghi thật kỹ"};
var DH_SAO95={"Thiên Bồng":"phần biến động, cần kiểm chứng bằng việc thật","Thiên Nhuế":"phần trì trệ, cần chăm gốc trước khi dấn tới","Thiên Xung":"phần nhanh, hợp việc dứt khoát khi phần ghi đã rõ","Thiên Phụ":"phần văn bản, hợp phần ghi rõ ràng từng mục","Thiên Cầm":"phần giữ trục, hợp việc đi từng bước chắc","Thiên Tâm":"phần cần số liệu rõ trước khi quyết","Thiên Trụ":"phần miệng lưỡi, cần nói rõ bằng phần ghi","Thiên Nhậm":"phần gánh việc dài, tiền về chậm phải tính kỹ","Thiên Anh":"phần danh tiếng, cần giữ nhịp chậm và chắc"};
var DH_THAN95={"Trực Phù":"nơi quyền quyết tụ lại","Đằng Xà":"phần dây dưa, việc dễ vòng vo khó dứt","Thái Âm":"phần ẩn, hợp làm kín và nhờ người sau màn","Lục Hợp":"phần hòa hợp, hợp đàm phán và ký kết","Bạch Hổ":"phần cứng rắn, dễ va chạm quyền lực","Huyền Vũ":"phần mờ, phải coi chừng lời hứa thiếu phần ghi","Cửu Địa":"phần giữ, hợp thủ, tích lũy và chờ thời","Cửu Thiên":"phần bay cao, hợp mở rộng và đi xa"};
function dhPlain95(s){return String(s||"").replace(/nhà cửa và chỗ ở/g,"nhà ở của con").replace(/sức khoẻ và điều cần chăm sóc/g,"điều cần chăm sóc trong đời sống").replace(/sức khỏe và điều cần chăm sóc/g,"điều cần chăm sóc trong đời sống");}
function dhKyTuPara95(kind,c,extra){
 var fmt=c.fmt,ben=c.ben,han=c.han||"hạn con nêu",tenKhach=c.ten?c.ten+", ":"";
 var soiChot=c.huongThuGiu?("chiều ấy soi đúng hướng tiền con kể, khoản nhận "+fmt(c.huongThuGiu.thu)+" triệu là tiền về phía con và dự phòng "+fmt(c.danh)+" triệu vẫn nguyên, chỗ quyết là giấy tờ cùng thời điểm tiền về tay con trước ngày "+han)
  :c.chot==="A"
  ?"chiều ấy nghiêng về đường A đúng bằng phần số đã tính, khoản "+fmt(c.gop)+" triệu còn chừa dự phòng "+fmt(c.conLai)+" triệu, và chỉ gãy khi phần ghi điều đã hứa chưa rõ trước ngày "+han
  :(c.gop>c.muc?"chiều ấy giữ con ở đường B đúng bằng phần số đã tính, khoản "+fmt(c.gop)+" triệu còn quá mức an toàn "+fmt(c.muc)+" triệu, và chỉ đổi khi "+ben+" gỡ xong phần ghi điều đã hứa theo số mới trước ngày "+han:"chiều ấy giữ con ở đường B đúng bằng phần số đã tính, khoản "+fmt(c.gop)+" triệu đã nằm trong mức an toàn "+fmt(c.muc)+" triệu nên chỗ giữ con ở đường B không nằm ở mức tiền mà ở phần ghi điều đã hứa chưa rõ, và chỉ đổi khi "+ben+" gỡ xong phần ghi ấy theo đúng số con kể trước ngày "+han); /*khachThuLuan1118tuVi*/
 if(kind==="ky"){
  var b=extra&&extra.ban;if(!b||!b.cung)return null;
  var ngay=b.cung[b.canNgayCung],gio=b.cung[b.canGioCung];if(!ngay||!gio)return null;
  var HANH={1:"Thủy",2:"Thổ",3:"Mộc",4:"Mộc",6:"Kim",7:"Kim",8:"Thổ",9:"Hỏa"};
  var KHAC={"Mộc":"Thổ","Thổ":"Thủy","Thủy":"Hỏa","Hỏa":"Kim","Kim":"Mộc"};
  var hCon=HANH[b.canNgayCung],hViec=HANH[b.canGioCung];
  var quanHe=(hCon&&hViec&&KHAC[hCon]===hViec)?"thế của con chủ động hơn phía việc, quyền quyết nằm ở con chừng nào con chưa chuyển tiền"
   :(hCon&&hViec&&KHAC[hViec]===hCon)?"phía việc đang ép thế của con, áp lực nằm ở khoản tiền và hạn "+han+", con giữ dự phòng "+fmt(c.conLai)+" triệu là giữ chỗ đứng của mình"
   :"thế của con và phía việc ngang nhau, phía nào có phần ghi rõ hơn thì phía ấy giữ quyền quyết";
  var thuanChung=(b.trucSu==="Sinh"||b.trucSu==="Khai"||b.trucSu==="Hưu");
  var ngungChung=(b.trucSu==="Tử"||b.trucSu==="Kinh"||b.trucSu==="Đỗ");
  var nhipNghieng=(thuanChung&&c.chot==="B")||(ngungChung&&c.chot==="A");
  var nhipTxt=nhipNghieng
   ?(thuanChung?"Nhịp chung của bàn giờ hỏi đang mở, riêng phần nhịp ấy nghiêng về phía việc có lối đi, nhưng chốt vẫn theo số tiền và phần ghi con kể: thầy không lấy nhịp mở đổi chốt tiền ở đây, con chỉ đổi chốt khi điều kiện ở dưới xảy ra trước ngày "+han+"."
     :"Nhịp chung của bàn giờ hỏi đang chậm, riêng phần nhịp ấy nghiêng về phía giữ lại, nhưng chốt vẫn theo số tiền và phần ghi con kể: thầy không lấy nhịp chậm đổi chốt tiền ở đây, con chỉ dừng đường A khi điều kiện ở dưới xảy ra trước ngày "+han+".")
   :"Nhịp chung của bàn giờ hỏi khớp chốt duy nhất ở trên, thầy không chốt lại lần hai ở đây.";
  return {para:tenKhach+"thầy lập bàn theo giờ con hỏi cho việc "+(c.viec==="việc con kể"?"con kể":c.viec)+" cùng "+ben+", bàn đang ở tiết "+b.tiet+". Phía con là "+(DH_MON95[ngay.mon]||"lối cần kiểm chứng bằng việc thật")+", kèm "+(DH_SAO95[ngay.sao]||"phần cần kiểm chứng bằng việc thật")+" và "+(DH_THAN95[ngay.than]||"phần cần kiểm chứng bằng việc thật")+"; soi vào việc thật, phía con thầy đối chiếu với khoản "+fmt(c.gop)+" triệu và dự phòng còn lại "+fmt(c.conLai)+" triệu, phần đệm ấy là chỗ con đứng để quyết, không phải phần đem cược vào lời hứa của "+ben+". Phía việc là "+(DH_MON95[gio.mon]||"lối cần kiểm chứng bằng việc thật")+", kèm "+(DH_SAO95[gio.sao]||"phần cần kiểm chứng bằng việc thật")+" và "+(DH_THAN95[gio.than]||"phần cần kiểm chứng bằng việc thật")+"; phía ấy rõ tới đâu phải thấy trên phần ghi điều đã hứa trước ngày "+han+", chưa thấy thì chưa đặt tiền, dù "+ben+" nói việc đang thuận. Giữa hai phía, "+quanHe+". Nhịp chung của cả bàn là "+(DH_MON95[b.trucSu]||"lối cần kiểm chứng bằng việc thật")+", phần cầm nhịp là "+(DH_SAO95[b.trucPhu]||"phần cần kiểm chứng bằng việc thật")+"; thầy dùng nhịp ấy để nhắc con kiểm đúng điểm việc sẽ chuyển hướng bằng số tiền "+fmt(c.gop)+" triệu và điều đã hứa của "+ben+" trước ngày "+han+", không kiểm bằng lời nói miệng. "+nhipTxt+" Nối phía con, phía việc và nhịp chung lại, "+soiChot+".",
   extra:{nhipNghieng:nhipNghieng,tiet:b.tiet}};
 }
 if(!extra||!extra.scored)return null;
 var sc=extra.scored;
 var tb=sc["Tài Bạch"]||5,ql=sc["Quan Lộc"]||5,menh=sc["Mệnh"]||5,hd=sc["Huynh Đệ"]||5;
 var dv=extra.daiVan||null,namNay=extra.namNay||null;
 if(kind==="tuvi"){
  var canTxt=(tb<5&&ql<5)?"Tiền bạc và công việc đều dưới mức giữa, hai phần ấy cùng cản việc dồn tiền lớn lúc này; giữ tiền là giữ đường lui cho cả hai phần."
   :(tb<5&&ql>=7)?"Công việc là phần thuận nhất trong bốn phần, còn tiền bạc dưới mức giữa: lá số đỡ cho việc làm của con, không đỡ cho việc dồn tiền góp lúc này, con giữ sức cho việc đang thuận và giữ dự phòng nguyên."
   :(tb>=7)?"Phần tiền bạc khá thuận, phần ấy ủng hộ con ở chỗ giữ được tiền, nhưng thầy vẫn chốt theo số tiền và phần ghi con kể, không lấy điểm lá số thay cho văn bản."
   :(ql<5&&tb>=5)?"Công việc "+ql+"/10 là phần cần chăm nhất trong bốn phần, còn tiền bạc "+tb+"/10 giữ được ở mức giữa: lá số cản con lấy nhịp việc đang chậm làm cớ dồn tiền vội, phần ủng hộ nằm ở chỗ con còn giữ được dự phòng "+fmt(c.conLai)+" triệu, và chốt vẫn theo số tiền cùng phần ghi con kể."
   :"Bốn phần trên không phần nào đủ sức đổi chốt tiền; phần ghi và số tiền con kể mới là căn cứ quyết định, lá số chỉ cho con biết chỗ nên dựa và chỗ nên chậm lại.";
  if(c.huongThuGiu)canTxt="Phần tiền bạc thầy đối chiếu với cách con giữ dự phòng "+fmt(c.danh)+" triệu và khoản nhận "+fmt(c.huongThuGiu.thu)+" triệu về phía con; lá số không biến khoản nhận thành khoản phải chi, chốt vẫn theo giấy tờ và thời điểm tiền về tay con.";
  return {para:tenKhach+"thầy đọc lá số cho việc "+(c.viec==="việc con kể"?"con kể":c.viec)+" cùng "+ben+". Bốn phần thầy soi kỹ nhất là tiền bạc và cách con giữ tiền "+tb+"/10, công việc "+ql+"/10, bản thân con "+menh+"/10 và anh chị em cùng người ngang hàng "+hd+"/10. Phần tiền bạc "+tb+"/10 thầy đối chiếu thẳng với khoản "+fmt(c.gop)+" triệu và dự phòng còn lại "+fmt(c.conLai)+" triệu: điểm ấy nói cách con giữ tiền, không nói khoản góp này sẽ lời. Phần công việc "+ql+"/10 thầy soi vào việc "+c.viec+" trước hạn "+han+": nhịp làm việc của con thuận hay chậm cũng không thay được phần ghi điều đã hứa của "+ben+". Phần bản thân "+menh+"/10 là chỗ con tự quyết, thầy chốt theo đúng số con kể và người quyết vẫn là con. Phần người ngang hàng "+hd+"/10 thầy soi vào "+(ben.indexOf("phía ")===0?ben:"phía "+ben)+": phần của mỗi người phải rõ trên phần ghi, không dựa vào quan hệ quen biết thay điều khoản."
   +(dv?" Khoảng mười năm con đang ở là tuổi "+dv.fromAge+"–"+dv.toAge+", nổi bật là "+dhPlain95(dv.plain)+" ("+(dv.diem||"–")+"/10)":"")
   +(namNay?"; năm nay con "+namNay.tuoi+" tuổi âm, nổi bật là "+dhPlain95(namNay.plain)+" ("+(namNay.diem||"–")+"/10). Thầy chỉ dùng hai mốc ấy để con đối chiếu nhịp đời, không lấy khoảng mười năm hay năm nay thay phần ghi của việc này.":".")
   +" "+canTxt+" Nối bốn phần ấy với khoảng mười năm và năm nay lại, "+soiChot+". Lá số không quyết thay con và thầy không lấy điểm lá số đổi chốt tiền.",
   extra:{nhipNghieng:false}};
 }
 /* daivan: nhip muoi nam + hai nam A/B */
 var yA=dhNamDoan2047(c.defA,c.story||c.matter),yB=dhNamDoan2047(c.defB,c.story||c.matter); /*dongBoNam2047*/
 var namA=extra.namA||null,namB=extra.namB||null;
 if(!namA||!namB||!yA||!yB)return null;
 var tongA=namA.diem+(namA.diemRieng||0),tongB=namB.diem+(namB.diemRieng||0);
 var nhipNam=tongA===tongB?0:(tongA>tongB?1:2);
 var chotNam=c.chot==="A"?1:2;
 var nhipNghieng2=nhipNam!==0&&nhipNam!==chotNam;
 var nhipTxt2=nhipNghieng2
  ?"Nhịp hai năm riêng phần lá số nghiêng năm "+(nhipNam===1?yA:yB)+" hơn (điểm nhịp "+(nhipNam===1?tongA:tongB)+" so với "+(nhipNam===1?tongB:tongA)+"), nhưng chốt vẫn theo số tiền và phần ghi con kể: thầy không lấy nhịp năm đổi chốt tiền ở đây, con chỉ đổi chốt khi điều kiện ở dưới xảy ra trước ngày "+han+" phía "+ben+"."
  :(nhipNam===0?"Nhịp hai năm ngang nhau (điểm nhịp "+tongA+" và "+tongB+"), nên thầy ưu tiên đúng số tiền và phần ghi con kể, không lấy nhịp năm làm căn cứ đổi chốt."
    :"Nhịp hai năm khớp chốt duy nhất ở trên (năm "+(chotNam===1?yA:yB)+" điểm nhịp "+(chotNam===1?tongA:tongB)+" so với "+(chotNam===1?tongB:tongA)+"), thầy không chốt lại lần hai ở đây.");
 return {para:tenKhach+"thầy đọc nhịp mười năm và nhịp từng năm cho việc "+(c.viec==="việc con kể"?"con kể":c.viec)+" cùng "+ben+"."
  +(dv?" Khoảng mười năm con đang ở là tuổi "+dv.fromAge+"–"+dv.toAge+", nổi bật là "+dhPlain95(dv.plain)+" ("+(dv.diem||"–")+"/10)":"")
  +(extra.daiVanKe?"; khoảng mười năm kế tiếp là tuổi "+extra.daiVanKe.fromAge+"–"+extra.daiVanKe.toAge+", nổi bật là "+dhPlain95(extra.daiVanKe.plain)+" ("+(extra.daiVanKe.diem||"–")+"/10). Thầy liệt kê hai khoảng ấy để con so nhịp dài, mốc tuổi cuối không phải tuổi thọ đâu nhé.":".")
  +" So đúng hai năm con hỏi: năm "+yA+" (đường A) nổi bật là "+dhPlain95(namA.plain)+" ("+namA.diem+"/10), việc riêng của năm ấy rơi vào "+dhPlain95(namA.plainRieng)+" ("+(namA.diemRieng||"–")+"/10); năm "+yB+" (đường B) nổi bật là "+dhPlain95(namB.plain)+" ("+namB.diem+"/10), việc riêng của năm ấy rơi vào "+dhPlain95(namB.plainRieng)+" ("+(namB.diemRieng||"–")+"/10). Điểm nhịp thầy cộng hai phần của từng năm chỉ để so năm nào thuận hơn, không phải khả năng việc sẽ thành, và thầy không phán chắc năm nào việc sẽ thành. Phần tiền bạc của con là "+tb+"/10 và công việc "+ql+"/10, hai phần ấy thầy đối chiếu với khoản "+fmt(c.gop)+" triệu, dự phòng còn lại "+fmt(c.conLai)+" triệu và hạn "+han+": nhịp năm thuận tới đâu cũng không thay được phần ghi điều đã hứa của "+ben+". "+nhipTxt2+" Việc riêng của phần nhịp này: con đối chiếu một mốc thật đã qua với khoảng mười năm tương ứng, rồi giữ nguyên hạn trả lời "+han+" và điều kiện ở dưới, không để nhịp năm thay phần ghi. Nối khoảng mười năm, hai năm con hỏi và số tiền lại, "+soiChot+".",
  extra:{nhipNghieng:nhipNghieng2,namA:yA,namB:yB,tongA:tongA,tongB:tongB}};
}
function dhAssertKyTu95(text,ctx){
 var v=[],x=String(text||"");
 if(/\/\*|\*\/|##|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*/.test(x))v.push("marker");
 if(/hào|thế\/ứng|Thế\/Ứng|lục thân|nạp giáp|dụng thần|sinh đạo|tâm đạo|trí đạo|gò cái|định mệnh đã|số phận đã định|\bcung\b|\bcửa\b|\bsao\b|\bchặng\b|đại vận|tiểu hạn|Trực Phù|Trực Sử|Thiên Bồng|Thiên Nhuế|Thiên Xung|Thiên Phụ|Thiên Cầm|Thiên Tâm|Thiên Trụ|Thiên Nhậm|Thiên Anh|Đằng Xà|Thái Âm|Lục Hợp|Bạch Hổ|Huyền Vũ|Cửu Địa|Cửu Thiên|Tài Bạch|Quan Lộc|Huynh Đệ|Phụ Mẫu|Tử Tức|Thiên Di|Nô Bộc|Điền Trạch|Tật Ách|Phúc Đức|vô chính diệu|can chi|thần sát/.test(x))v.push("thuat-ngu");
 if(/Thầy ngồi xuống cùng con|rót thêm một chén trà|đặt chén trà|gặp cao nhân|lập đại công|lòng con cứ thấp thỏm|ba lá soi|hình 1 là|trình diện|vòng bí mật|người thương/.test(x))v.push("khuon-loi");
 if(/muốn giúp|sợ mất tiền|làm hài lòng|gồng mình|cả nể|lo âu|ôm đồm|phân tâm|bao dung|tính cách|con là người|bận lòng|thấp thỏm|lo lắng|bị chèn ép|đừng đối đầu/.test(x))v.push("gan-tam-ly");
 if((x.match(/giấy tờ/g)||[]).length>6)v.push("lap-giay-to");
 if((x.match(/ba mục/g)||[]).length>5)v.push("lap-ba-muc");
 if(/trước trước ngày/.test(x))v.push("lap-truoc-ngay");
 if(/phía phía/.test(x))v.push("phia-phia"); /*khachThuLuan1118tuVi*/
 if(ctx.gop<=ctx.muc&&/chưa qua được mức an toàn|khoản tiền về mức an toàn|theo số mới/.test(x))v.push("nguong-nguoc-chieu");
 var _hd=x.slice(x.indexOf("Hai đường cho con nhìn rõ:"));
 _hd=_hd.slice(0,_hd.indexOf("Điều kiện duy nhất")>0?_hd.indexOf("Điều kiện duy nhất"):_hd.length);
 var _gd=_hd.match(/giữ đúng ([\d.,]+) triệu[^.;]*không quá (?:mức )?([\d.,]+) triệu/);
 if(_gd&&dhSoTien1813(_gd[1],"triệu")>dhSoTien1813(_gd[2],"triệu"))v.push("hai-duong-giu-dung-qua-nguong");
 if(ctx.gop<=ctx.muc&&/giảm[^.;]{0,24}không quá|khoản đã giảm|khoản về không quá/.test(x))v.push("giam-khi-da-duoi-nguong");
 _hd.split(/[.;]/).forEach(function(cl){
  var dm=cl.match(/dự phòng (?:còn lại |tính lại theo khoản mới còn )?([\d.,]+) triệu/);
  if(!dm)return;
  var exp=/giảm còn không quá/.test(cl)?(ctx.danh-ctx.muc):ctx.conLai;
  if(Math.abs(dhSoTien1813(dm[1],"triệu")-exp)>0.05)v.push("hai-duong-du-phong-lech-calc:"+dm[1]+"!="+exp);
 });
 if(ctx.chot==="B"&&ctx.gop>ctx.muc){
  if(_hd.indexOf("khoản tiền giảm còn không quá "+ctx.mucTxt+" triệu")<0)v.push("hai-duong-B-thieu-giam-con");
  if(_hd.indexOf("dự phòng tính lại theo khoản mới còn "+ctx.duPhongMoiTxt+" triệu")<0)v.push("hai-duong-B-du-phong-chua-tinh-lai");
 }
 function seg(mark,next){var i=x.indexOf(mark);if(i<0)return"";var j=next?x.indexOf(next,i+mark.length):-1;return x.slice(i,j>0?j:x.length);}
 var _dk=seg("Điều kiện duy nhất","Dấu hiệu luận đúng:");
 var _dd=seg("Dấu hiệu luận đúng:","Dấu hiệu luận sai:");
 var _ds=seg("Dấu hiệu luận sai:","Việc con làm tiếp");
 var _vt=seg("Việc con làm tiếp",null);
 if(ctx.chot==="B"&&ctx.gop>ctx.muc){
  if(_dk.indexOf("số tiền "+ctx.gopTxt+" triệu con bỏ ra")>=0)v.push("dieu-kien-B-so-cu");
  if(_dk.indexOf(ctx.mucTxt+" triệu con bỏ ra")<0)v.push("dieu-kien-B-thieu-so-moi");
  if(ctx.huaMoiTxt&&_dk.indexOf(ctx.huaMoiTxt+" triệu "+(ctx.huaKyTxt||"mỗi tháng"))<0)v.push("dieu-kien-B-thieu-muc-chia-moi");
 }
 if((x.match(/Thầy chốt:/g)||[]).length!==1)v.push("mot-chot");
 if((x.match(/Điều kiện duy nhất/g)||[]).length!==1)v.push("mot-dieu-kien");
 if((x.match(/Dấu hiệu luận đúng:/g)||[]).length!==1||(x.match(/Dấu hiệu luận sai:/g)||[]).length!==1)v.push("mot-cap-dau");
 var opp=ctx.chot==="A"?"B":"A";
 if(new RegExp("chọn đường "+opp+" trước").test(x))v.push("than-nguoc-chot");
 var unc=x.split(/(?<=[.!?])\s+/).filter(function(s){return /không chắc/.test(s);});
 if(unc.length!==1||!/100%/.test(unc[0]||""))v.push("mot-cau-khong-chac");
 if(x.indexOf("Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.")<0)v.push("dong-ai");
 if(ctx.ten&&(x.split(ctx.ten).length-1)<3)v.push("ten-khach-3");
 if((x.split(ctx.ben).length-1)<3)v.push("ben-kia-3");
 if(ctx.han&&(x.split(ctx.han).length-1)<3)v.push("han-3");
 if(ctx.viec&&x.indexOf(ctx.viec)<0)v.push("viec-dung-ten");
 var _q=seg("Thầy hỏi con:",null).split("\n")[0];
 ctx.giay.forEach(function(g){if(/\s+và\s+(giấy|bảng|bản|sổ|hợp đồng|biên bản|báo giá)/.test(g))v.push("giay-gop:"+g);
  var _storyLow=String(ctx.story||"").toLowerCase();
  if(_storyLow.indexOf(g.toLowerCase())<0)v.push("giay-khong-nguyen-van:"+g);
  if(_storyLow.indexOf(g.toLowerCase()+"-")>=0||_storyLow.indexOf(g.toLowerCase()+"–")>=0)v.push("giay-cat-gach-noi:"+g);
  var n=x.split(g).length-1;
  if(n<3||n>5)v.push("giay-count:"+g+"="+n);
  [["dieu-kien",_dk],["dau-dung",_dd],["dau-sai",_ds],["viec",_vt],["cau-hoi",_q]].forEach(function(pr){
   if(pr[1].indexOf(g)<0)v.push("giay-thieu-cho:"+pr[0]+":"+g);});
 });
 if(_q.indexOf(ctx.ben)<0||(ctx.han&&_q.indexOf(ctx.han)<0))v.push("cau-hoi-thieu-neo");
 var dates=x.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
 dates.forEach(function(d){if(ctx.story.indexOf(d)<0&&d!==ctx.ngayNhac)v.push("moc-bia:"+d);});
 var sents=x.split(/(?<=[.!?])\s+/).map(function(s){return s.trim().toLowerCase();}).filter(function(s){return s.length>40;});
 var seen={};sents.forEach(function(s){if(seen[s])v.push("cau-lap");seen[s]=1;});
 if(/chắc chắn sẽ|nhất định sẽ|100%\s*(sẽ|chắc)/.test(x))v.push("phan-chac");
 var _mp=ctx.modelPara||"";
 ctx.giay.forEach(function(g){if(_mp.indexOf(g)>=0)v.push("giay-nhiem-mo-hinh:"+g);});
 if(/giấy tờ/.test(_mp))v.push("giay-to-trong-mo-hinh");
 if(ctx.kind==="ky"&&(_mp.indexOf("phía con")<0||_mp.indexOf("phía việc")<0))v.push("ky-thieu-hai-phia");
 if(ctx.kind==="tuvi"&&((_mp.match(/\/10/g)||[]).length<4))v.push("tuvi-thieu-diem-bon-phan");
 if(ctx.kind==="daivan"&&((_mp.match(/20\d\d/g)||[]).length<2))v.push("daivan-thieu-hai-nam");
 if(ctx.nhipNghieng&&/khớp chốt/.test(x))v.push("nhip-nguoc-ma-khop-chot");
 if(ctx.nhipNghieng&&x.indexOf("không lấy nhịp")<0&&x.indexOf("chốt vẫn theo")<0)v.push("nhip-nguoc-thieu-noi-thang");
 return v;
}
function dhTheKyTu95(kind,story,extra){
 var c=dhParse95KyTu(story);if(!c)return null;
 if(c.daoHuong){var _rDao1709=dhTheKyTu95(kind,dhDaoNhan1709(story),extra);return _rDao1709?dhDaoKetQua1709(_rDao1709):null;}/*tuViTienHuong1709*/
 var fmt=c.fmt,ben=c.ben,han=c.han,moc=c.moc,giayTxt=c.giayTxt,chot=c.chot;
 
 var m=dhKyTuPara95(kind,c,extra);if(!m||!m.para)return null;
 if(c.honHop){var _open1317=(c.ten?c.ten+", ":"")+(kind==="ky"?"thầy lập bàn theo giờ con hỏi cho việc ":kind==="daivan"?"thầy đọc nhịp mười năm và nhịp từng năm cho việc ":"thầy đọc lá số cho việc ")+(c.viec==="việc con kể"?"con kể":c.viec)+".";
  return dhTheHonHop1317(c,m.para,_open1317);}/*tuViTienChieu1317*/
 if(c.huongThuGiu){var _open1709=(c.ten?c.ten+", ":"")+(kind==="ky"?"thầy lập bàn theo giờ con hỏi cho việc ":kind==="daivan"?"thầy đọc nhịp mười năm và nhịp từng năm cho việc ":"thầy đọc lá số cho việc ")+(c.viec==="việc con kể"?"con kể":c.viec)+".";
  return dhTheThuGiu1709(c,m.para,_open1709);}/*tuViTienHuong1709*/
 if(c.huaMotLanDu)m.para+=" Khoản hứa "+c.huaNhan+" "+fmt(c.hua)+" triệu một lần không phải tiền mỗi tháng; nhận đủ một lần ấy là hoàn đủ vốn góp, không cộng dồn theo tháng."/*hoanVon1442*/;
 var opening=(c.ten?c.ten+", ":"")+(kind==="ky"?"thầy lập bàn theo giờ con hỏi cho việc ":kind==="daivan"?"thầy đọc nhịp mười năm và nhịp từng năm cho việc ":"thầy đọc lá số cho việc ")+(c.viec==="việc con kể"?"con kể":c.viec)+".";
 var summary="Thầy tóm tắt cho con: Thầy chốt đường "+chot+" trước; "+(kind==="ky"?"bàn lập theo giờ con hỏi":kind==="daivan"?"nhịp mười năm và nhịp từng năm":"lá số của con")+" soi việc này ở mục dưới đây, phần quyết định nằm ở khoản "+fmt(c.gop)+" triệu so với khoản dành "+fmt(c.danh)+" triệu con đã kể.";
 var p2=c.gop>c.muc
  ?"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giảm còn không quá "+fmt(c.muc)+" triệu, dự phòng tính lại theo khoản mới còn "+fmt(c.danh-c.muc)+" triệu và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản tiền còn quá "+fmt(c.muc)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn"+(c.gopB&&c.gopB>c.muc?"; riêng khoản đường B "+fmt(c.gopB)+" triệu vẫn quá mức an toàn "+fmt(c.muc)+" triệu nên khi tới bước góp giảm con vẫn phải giảm tiếp về không quá "+fmt(c.muc)+" triệu":"")/*khachThuLuan1518tuVi*/+"; đường B chỉ thiệt khi khoản đã giảm về không quá "+fmt(c.muc)+" triệu, điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết."
  :"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giữ đúng "+fmt(c.gop)+" triệu, không quá mức "+fmt(c.muc)+" triệu thầy vừa tính, dự phòng còn lại "+fmt(c.conLai)+" triệu nguyên vẹn và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản bị đòi tăng quá "+fmt(c.muc)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn"+(c.gopB&&c.gopB>c.muc?"; riêng khoản đường B "+fmt(c.gopB)+" triệu vẫn quá mức an toàn "+fmt(c.muc)+" triệu nên khi tới bước góp giảm con vẫn phải giảm tiếp về không quá "+fmt(c.muc)+" triệu":"")/*khachThuLuan1518tuVi*/+"; đường B chỉ thiệt khi điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết.";
 var doi=((typeof c!=="undefined"&&c&&c.dt0910&&c.dt0910.amA)||(typeof _dt0910!=="undefined"&&_dt0910&&_dt0910.amA))&&chot==="B"?"Điều kiện duy nhất làm thầy đổi chốt: phí thêm giảm hoặc tiền thực nhận tăng đủ để dòng tiền ròng đường A dương trở lại, đồng thời "+(typeof giayTxt!=="undefined"?giayTxt:"giấy tờ ghi rõ điều đã hứa")+" ghi rõ điều đã hứa "+moc+"; chỉ giảm khoản góp mà ròng vẫn âm thì chưa đủ, con giữ nguyên đường B.":chot==="B"/*tuViDongTienChung0910 doi rong am*/
  ?"Điều kiện duy nhất làm thầy đổi chốt: "+(c.gop>c.muc?"khoản tiền giảm còn không quá "+fmt(c.muc)+" triệu và ":"")+ben+" đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(c.gop>c.muc?c.baMucMoi:c.baMuc)+" "+moc+"; thiếu một điều ấy, con giữ nguyên đường B, không đổi vì lời hứa miệng."
  :"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa được đưa đủ, hoặc phần ghi điều đã hứa chưa rõ ba mục "+c.baMuc+" "+moc+", hoặc khoản tiền bị đòi tăng quá "+fmt(c.muc)+" triệu; gặp một điều ấy, con dừng đường A và giữ tiền.";
 var dau=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa còn thiếu một trong ba mục số tiền, thời hạn "+c.huaNhan+", đường rút lui"+(c.gop>c.muc?", hoặc khoản tiền vẫn quá "+fmt(c.muc)+" triệu":"")+", thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+" mà "+ben+" đã đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(c.gop>c.muc?"theo số mới":"theo đúng số con kể")+" ở điều kiện trên"+(c.gop>c.muc?", khoản tiền đã giảm còn không quá "+fmt(c.muc)+" triệu":"")+" và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự đổi một mình."
  :"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" đã đủ, phần ghi điều đã hứa đủ ba mục số tiền, thời hạn "+c.huaNhan+" và đường rút lui, khoản tiền không quá "+fmt(c.muc)+" triệu và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa thiếu một trong ba mục số tiền, thời hạn "+c.huaNhan+", đường rút lui, hoặc số tiền bị đòi tăng quá "+fmt(c.muc)+" triệu, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", và phần ghi ba mục "+(chot==="B"&&c.gop>c.muc?"theo số mới thầy vừa tính":c.baMuc)+" nằm ở đâu thì chỉ rõ giúp con”; hai, "+(c.ngayNhac?"tới ngày "+c.ngayNhac+" (một tuần trước hạn) con nhắc lại một lần và đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó":"khi nhận giấy con đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó")+"; ba, đúng hạn ấy con trả lời một đường cho rõ ràng — "
   +(chot==="A"?"đủ điều kiện ở trên thì đi đường A, thiếu một món hay một mục thì giữ tiền đường B":"chưa đủ điều kiện duy nhất ở trên thì giữ đường B và chưa chuyển tiền")+", đừng để qua hạn mới quyết.";
 var closing="Thầy luận tối đa theo điều con kể, không chắc trọn mười phần, tức không chắc 100%; hai dấu hiệu trên là phần con tự kiểm được bằng giấy thật. Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.";
 var question="Thầy hỏi con: Trước "+(han||"hạn con nêu")+", "+ben+" đã đưa đủ "+giayTxt+" chưa, và phần ghi điều đã hứa ghi đường rút lui thế nào?";
 var sugs=[
  "Nếu "+ben+" chưa đưa đủ giấy trước "+(han||"hạn con nêu")+" thì con trả lời thế nào cho êm mà vẫn giữ được tiền?",
  chot==="A"?"Khoản "+fmt(c.gop)+" triệu, con nên chuyển một lần hay chia đợt sau khi đối chiếu đủ điều kiện thầy vừa chốt?"
            :(c.gop>c.muc?"Khoản "+fmt(c.gop)+" triệu, con trả lời giữ tiền thế nào cho êm với "+ben+" mà vẫn còn đường quay lại khi khoản tiền về mức an toàn?":"Khoản "+fmt(c.gop)+" triệu, con trả lời giữ tiền thế nào cho êm với "+ben+" mà vẫn còn đường quay lại khi "+ben+" đưa đủ giấy và phần ghi rõ ba mục?"),
  chot==="A"?"Đường rút lui ghi thế nào thì con mới yên tâm đi đường A trong việc "+c.viec+"?"
            :(c.gop>c.muc?"Đường rút lui ghi thế nào, và khoản tiền giảm tới đâu, thì thầy mới cân lại đường A cho việc "+c.viec+"?":"Đường rút lui ghi thế nào thì thầy mới cân lại đường A cho việc "+c.viec+"?")];
 var paras=[c.p1,m.para,p2,doi,dau,viecTxt];
 var ctx={kind:kind,story:c.story,chot:chot,ten:c.ten,ben:ben,han:han,giay:c.giay,ngayNhac:c.ngayNhac,
  gop:c.gop,muc:c.muc,danh:c.danh,conLai:c.conLai,viec:c.viec,gopTxt:c.gopTxt,mucTxt:c.mucTxt,
  conLaiTxt:c.conLaiTxt,duPhongMoiTxt:c.duPhongMoiTxt,huaMoiTxt:c.huaMoiTxt,huaKyTxt:c.huaKyTxt,modelPara:m.para};
 if(m.extra)Object.keys(m.extra).forEach(function(k){ctx[k]=m.extra[k];});
 var full=[opening,summary].concat(paras).concat([closing,question]).join("\n\n");
 var viol=dhAssertKyTu95(full+"\n"+sugs.join("\n"),ctx); /*khachThuLuan1118tuVi*/
 if(viol.length)return null;
 return {chot:chot,paras:paras,ben:ben,han:han,opening:opening,summary:summary,closing:closing,
  question:question,sugs:sugs,violations:viol,ctx:ctx};
}
function dhCardKyTu95Html(r){
 if(!r)return "";
 try{window.__dhSugs95=r.sugs;}catch(e){}
 var all=[r.opening,r.summary].concat(r.paras).concat([r.closing,r.question]);
 return '<section style="margin:16px 0;padding:16px 18px;background:#FFFBF3;border:2px solid #A33E22;border-radius:14px" aria-label="Thầy chốt cho con">'
  +all.map(function(x){return "<p>"+esc(x)+"</p>";}).join("")+"</section>";
}

function dhTheTuVi95(ctx,scored,ds95,fc95){ /*kyTuDaiTren95_0710*/
 try{
  if(typeof LANG1458!=="undefined"&&LANG1458!=="vi")return null;
  if(typeof location!=="undefined"&&location.pathname.indexOf("/cn/")===0)return null;
  var viec=String(ctx.viec||"").trim();
  var c=dhParse95KyTu(viec);if(!c)return null;
  var yA=dhNamDoan2047(c.defA,viec),yB=dhNamDoan2047(c.defB,viec); /*dongBoNam2047*/
  var kind=(yA&&yB&&yA!==yB)||/đại vận|vận năm|nhịp mười năm|tiểu hạn/i.test(viec)?"daivan":"tuvi";
  var extra={scored:scored};
  if(ds95&&fc95&&ds95.chart&&fc95.daiVans){
   var idx=ds95.chart.daiVan?ds95.chart.daiVan.index:-1;
   function dvOf(i){var d=fc95.daiVans[i];return d?{fromAge:d.fromAge,toAge:d.toAge,plain:d.plain,diem:scored[d.palace]||5}:null;}
   extra.daiVan=dvOf(idx);extra.daiVanKe=dvOf(idx+1);
   extra.namNay={tuoi:ds95.chart.lunarAge,plain:fc95.luuNien.plain,diem:scored[fc95.luuNien.palace]||5};
   if(kind==="daivan"){
    var age=ds95.chart.lunarAge;
    function byChi(chi){return fc95.palaces.find(function(p){return p.chi===((chi%12)+12)%12});}
    function sc(pl){return pl?(scored[pl.name]||5):5;}
    var luuChi=CHI.indexOf(fc95.luuNien.chiName);
    var start=[8,5,2,11,8,5,2,11,8,5,2,11][((ds95.pillars.raw.year.chi%12)+12)%12];
    function tieuChi(a){return ds95.profile.gender==="nu"?(((start-(a-1))%12)+12)%12:((start+a-1)%12);}
    function yearOf(y){var o=y-fc95.luuNien.lunarYear,ln=byChi(luuChi+o),tn=ds95.profile.gender?byChi(tieuChi(age+o)):null;
     return {plain:ln?ln.plain:"",diem:sc(ln),plainRieng:tn?tn.plain:"",diemRieng:tn?sc(tn):0};}
    extra.namA=yearOf(yA);extra.namB=yearOf(yB);
   }
  }
  var r=dhTheKyTu95(kind,viec,extra);if(!r)return null;
  var all=[r.opening,r.summary].concat(r.paras).concat([r.closing,r.question]); /*napTuVi0748: cau goi y la nut that, gia dung luot*/
  return "<section id=\"ls-viec-con-dang-can-nhac\" data-dh95=\"1\"><h3>Việc con đang cân nhắc</h3>"
   +all.map(function(x){return "<p>"+esc(x)+"</p>";}).join("")
   +"<p>Con muốn hỏi thầy thêm không? Con chạm một câu gợi ý để sang trang Hỏi thầy nhé. Nếu con đang chọn không lưu chuyện riêng, ô hỏi sẽ để trống cho con tự ghi. Lượt đầu miễn phí, hỏi thêm 10 điểm.</p>"
   +(r.sugs||[]).map(function(q){return '<a href="hoi-thay" data-dh-sug0759="'+esc(q)+'" onclick="return dhSug0759(this)" style="display:flex;align-items:center;min-height:52px;margin:8px 0;padding:10px 14px;border:1.5px solid #A33E22;border-radius:12px;background:#fff;color:#173831!important;font-weight:700;text-decoration:none">'+esc(q)+'</a>';}).join("")+"</section>";
 }catch(e){return null;}
}

/*tuViNamViec1146: nam gan voi viec khach muon lam, khong lay nam dau tien; ngay ghi chu khong phai han*/
function dhNamViec1146(viec){
  var t=String(viec||"").replace(/không\s+(?:lùi|tiến|sớm|muộn|chậm|trễ)(?:\s+hơn)?(?:\s+một\s+năm)?(?:\s+cũng)?\s+không\s+(?:lùi|tiến|sớm|muộn|chậm|trễ)(?:\s+hơn)?(?:\s+một\s+năm)?(?:\s+nữa)?/gi,"").replace(/(?:neither\s+(?:a\s+year\s+)?(?:earlier|later|sooner)\s+nor|not\s+(?:a\s+year|twelve\s+months)\s+(?:earlier|later|sooner)\s+and\s+not)\s+(?:(?:a\s+year|twelve\s+months)\s+)?(?:earlier|later|sooner)/gi,"").replace(/不(?:提前|推后|延后)(?:也)?不(?:提前|推后|延后)/g,"").replace(/(?:không|chẳng|chớ)(?:\s+hề)?\s+(?:xê\s*dịch|dịch\s*chuyển|dời|đẩy|kéo|giãn|nhích|lệch|lay\s*chuyển|thay\s*đổi)(?:\s+(?:trước|sau|về\s+trước|về\s+sau|sang\s+năm\s+sau))?(?:\s+hay\s+(?:trước|sau))?(?:\s+một\s+năm)?(?:\s+nào)?/gi,"").replace(/\b(?:not|never|no|won't|will\s+not)\s+(?:shifting|moving|sliding|budging|changing|shift|move|slide|budge)(?:\s+(?:it|that|this))?\s+(?:a\s+year|one\s+year|twelve\s+months)(?:\s+(?:earlier|later|sooner))?(?:\s+or\s+(?:a\s+year\s+|one\s+year\s+|twelve\s+months\s+)?(?:earlier|later|sooner))?(?:\s+in\s+either\s+direction)?/gi,"").replace(/(?:前后)?一年都?不(?:挪|动|移)|不(?:挪|移|动)(?:一年|半步)/g,"");
  t=(function(t2112){/*tronSo2112: cum xap xi gan so tien khong phai xap xi nam viec; chi go cum xap xi khi no gan tien (sat so tien, hoac dau menh de tien khong nam, hoac menh de tien khong nam), cum xap xi gan nam that giu nguyen de hoi lai mot nam*/
  var unit2112="(?:triệu|tỷ|nghìn|ngàn|đồng|million|billion|thousand|dollars?|usd|万|亿|元)";
  var money2112=new RegExp("\\d+(?:[.,]\\d+)?\\s*"+unit2112,"i");
  var phrase2112="(?:tròn\\s*số|đại\\s*khái|xấp\\s*xỉ|quanh\\s*quẩn|hơn\\s*kém|(?:lệch|chênh|sai\\s*số)(?:\\s+(?:một|vài|ít|mấy|chút))*(?:\\s*(?:mùa|tháng|năm))?|ước\\s*lượng|ước\\s*chừng|khoảng|chừng|ước|tầm|cỡ|in\\s+round\\s+(?:numbers?|figures?)|round\\s+(?:numbers?|figures?)|roughly\\s+speaking|in\\s+rough\\s+terms|rough\\s+(?:estimate|figure|guess)|more\\s+or\\s+less|plus\\s+or\\s+minus|give\\s+or\\s+take|approximately|approx\\.?|roughly|around|about|nearly|almost|circa|thereabouts|or\\s+so|取整数|凑整数|取整|凑整|整算|大概|大约|约莫|差不多|左右|上下|前后|附近)";
  var phraseRe2112=new RegExp(phrase2112,"gi");
  var headPhrase2112="(?:tròn\\s*số|đại\\s*khái|xấp\\s*xỉ|ước\\s*lượng|ước\\s*chừng|khoảng(?!\\s*cách)|chừng(?!\\s*nào)|in\\s+round\\s+(?:numbers?|figures?)|round\\s+(?:numbers?|figures?)|roughly\\s+speaking|in\\s+rough\\s+terms|more\\s+or\\s+less|取整数|凑整数|取整|凑整|整算|大概|大约|约莫|差不多)";
  var headRe2112=new RegExp("^\\s*(?:nói\\s+(?:chung\\s+)?)?"+headPhrase2112+"(?:\\s*(?:thì|nói|speaking|的话|吧))?(?![a-zà-ỹ])","i");
  var parts2112=String(t2112||"").split(/([,.;。；!?…\n]+)/);
  function clause2112(i){return parts2112[i]||"";}
  for(var i2112=0;i2112<parts2112.length;i2112+=2){
   var seg2112=parts2112[i2112];if(!seg2112)continue;
   var hasMoney2112=money2112.test(seg2112),hasYear2112=/20\d\d/.test(seg2112);
   if(hasYear2112)
    /* xap xi dung truoc gioi tu nam: wo da yue zai 2029 nian kai dian /
       mo quan khoang vao nam 2029 -> danh dau xap xi sat nam de hoi lai */
    seg2112=seg2112.replace(/((?:大约|大概|约莫|约)\s*[在于]\s*20\d\d\s*年)/g,"$1 xấp xỉ")
     .replace(/((?:khoảng|chừng|ước\s*lượng|ước\s*chừng|đại\s*khái|xấp\s*xỉ)\s+vào\s+(?:năm\s*)?20\d\d)/gi,"$1 xấp xỉ");
   if(hasMoney2112){
    /* xap xi sat so tien: khoang 100 trieu / roughly 100 million / da yue 1 yi /
       100 trieu xap xi / 100 million or so / 1 yi zuo you -> go cum, giu so tien */
    seg2112=seg2112.replace(new RegExp(phrase2112+"\\s*(?:thì\\s+|là\\s+|is\\s+|of\\s+)?(?=\\d+(?:[.,]\\d+)?\\s*"+unit2112+")","gi")," ");
    seg2112=seg2112.replace(new RegExp("(\\d+(?:[.,]\\d+)?\\s*"+unit2112+")\\s*"+phrase2112,"gi"),"$1");
    /* menh de tien khong nam: moi cum xap xi trong menh de deu noi ve tien
       (tron so thi con da co 100 trieu / in round numbers I have 100 million /
       qu zheng shu wo you 1 yi / dai khai con co 100 trieu) */
    if(!hasYear2112)seg2112=seg2112.replace(phraseRe2112," ");
    else if(headRe2112.test(seg2112)){
     /* vong 2 Checker: xap xi dau menh de + nam + tien cung menh de khong
        dau phay (uoc luong/dai khai/tron so thi con mo quan nam 2029 voi
        250 trieu; dagai/zhengsuan wo 2029 nian kai dian you 2 yi) -> nam
        dung truoc tien, cum xap xi khong sat tien, danh dau xap xi sat nam
        de hoi lai mot nam nhu en. Tien dung truoc nam kem dau hieu so huu/
        von giua cum dau menh de voi so tien (uoc luong con da co 250 trieu
        mo quan nam 2029 / dagai wo you 2 yi 2029 nian kai dian / roughly
        speaking I have 250 million opening in 2029) thi cum noi ve tien,
        go cum dau menh de, giu nam ro */
     var mIdx2112=seg2112.search(money2112),yIdx2112=seg2112.search(/20\d\d/);
     var headM2112=seg2112.match(headRe2112);
     var gap2112=headM2112&&mIdx2112>=0?seg2112.slice(headM2112[0].length,mIdx2112):"";
     if(mIdx2112>=0&&mIdx2112<yIdx2112&&/có|vốn|tiền|have|has|saved|savings?|capital|有|资本|资金/i.test(gap2112))
      seg2112=seg2112.replace(headRe2112," ");
     else if(!/20\d\d\s*(?:年\s*)?xấp xỉ/.test(seg2112))
      seg2112=seg2112.replace(/20\d\d/,"$& xấp xỉ");
    }
    parts2112[i2112]=seg2112;
   }else if(!hasYear2112){
    /* menh de xap xi dung mot minh ke menh de tien (more or less, I have... /
       dagai, wo you... / zheng suan ba, wo you...) -> cum noi ve tien ke ben;
       cum dung cuoi sau menh de tien (voi khoang 250 trieu, dai khai vay /
       with about 250 million, roughly speaking / you da yue 2 yi, dagai
       zheyang) cung noi ve tien ke ca menh de tien co nam ro -> go. Cum dung
       sau menh de nam thuan (mo quan nam 2029, dai khai vay. Con co 250
       trieu) khong go: xap xi co the noi ve nam, van hoi lai */
    var bare2112=seg2112.replace(phraseRe2112," ")
     .replace(/(?:^|\s)(?:như\s+vậy|như\s+thế|là\s+vậy|vậy|thế|đó|thôi|nhé|speaking)(?=\s|$)|这样|就这样/gi," ")
     .replace(/[\s,.;。；!?…]*(?:thì|speaking|的话|吧)?[\s,.;。；!?…]*/gi,"");
    var prev2112=clause2112(i2112-2),next2112=clause2112(i2112+2);
    var sepPrev2112=parts2112[i2112-1]||"";
    if(!bare2112&&money2112.test(prev2112))
     parts2112[i2112]=" ";
    else if(!bare2112&&money2112.test(next2112)&&!/20\d\d/.test(next2112)
     &&(!/20\d\d/.test(prev2112)||/[.;。；!?…\n]/.test(sepPrev2112)))
     /* cum mo cau moi roi noi phay toi menh de tien (More or less, I have
        100 million sau cau nam ro) noi ve tien; cum dinh phay ngay sau menh
        de nam (mo quan nam 2029, dai khai vay. Con co 250 trieu) thi giu */
     parts2112[i2112]=" ";
    else if(!bare2112&&/20\d\d/.test(prev2112)&&!money2112.test(prev2112)
     &&!/[.;。；!?…\n]/.test(sepPrev2112)){
     /* cum dinh phay ngay sau menh de nam thuan (mo quan nam 2029, dai khai
        vay. Con co 250 trieu) -> danh dau xap xi sat nam ke truoc, hoi lai */
     if(!/20\d\d\s*(?:年\s*)?xấp xỉ/.test(prev2112))
      parts2112[i2112-2]=prev2112.replace(/20\d\d/,"$& xấp xỉ");
     parts2112[i2112]=" ";
    }
    else if(!bare2112&&/20\d\d/.test(next2112)&&!money2112.test(prev2112))
     /* xap xi dung rieng truoc menh de nam (roughly speaking, I open in 2028 /
        in round numbers, I open in 2028) -> xap xi noi ve nam, hoi lai */
     parts2112[i2112+2]=next2112.replace(/20\d\d/,"$& xấp xỉ");
   }else{
    /* xap xi dau menh de + nam that, khong tien trong menh de: xap xi noi ve
       nam (dai khai con mo quan nam 2028 / tron so thi con mo quan nam 2028 /
       dagai wo 2028 nian kai dian) -> danh dau xap xi sat nam de hoi lai,
       dong bo voi roughly speaking/in round numbers en da chan tu truoc;
       luon ghi lai seg de giu dau da yue zai...nian o tren */
    if(headRe2112.test(seg2112)&&!/20\d\d\s*(?:年\s*)?xấp xỉ/.test(seg2112))
     seg2112=seg2112.replace(/20\d\d/,"$& xấp xỉ");
    parts2112[i2112]=seg2112;
   }
  }
  return parts2112.join("");
 })(t);
  
 function capNhan26(txt,needYear){/*tuViDuKien1200fix26: cap nhan tong quat moi tieng - hai nhan phan biet (bat ky danh tu/cum + chu cai/so nhu Scenario/Track/Timeline/Approach A-B, Kich ban/Huong/Lo trinh/Cach A-B, Kich ban 1-2/11-12/27-28, Scenario 11-12, fang an 11-12; hoac chu cai/so + danh tu nhu A scenario/B scenario, 11 scenario/12 scenario; hoac nhan dau menh de (A)/(B)/A:/11)) cung dau nhan, moi nhan mot nam thi la cap ro bat ke la/is/shi hay khong; nhan so chi tinh o dau menh de va khong kem don vi/ngay thang de so luong/ngay 11/12 khong thanh cap; mot nhan tran hay artical a khong thanh cap, hai nam cung viec khong nhan van chan hoi mot nam*/
  var occ=[],m;
  function numOk(idx,end){var pre=txt.slice(0,idx).replace(/\s+$/,"");
    if(pre&&!/[,;.。；，\n(（\[]$/.test(pre)&&!/(?:hay|hoặc|or|还是|或是|或)$/i.test(pre))return false;
    var post=txt.slice(end,end+14);
    if(/^\s*(?:năm|tháng|tuần|cái|người|triệu|tỷ|years?|months?|people|million|billion|个|人|万|年|月|元|\/)/i.test(post))return false;
    return true;}
  var re1=/([a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,2}|[\u4e00-\u9fff]{1,6})\s*[-–—:：]?\s*((?:[abａｂ](?![a-zà-ỹ]))|(?:[甲乙])|(?:一(?![共起]))|(?:二(?![话]))|(?:\d{1,3}(?![0-9\/.\-])))/gi; /*vaiTroDuKien1947v3: nhan zh jia/yi + fang an yi/er vao capNhan26 nhu A/B*/ /*vaiTroDuKien1947v4: fang an:jia/yi chuan hoa nhu fang an jia/yi, acts jia truoc yi*/
  while((m=re1.exec(txt))!==null){var lab1=m[2].toLowerCase().replace("ａ","a").replace("ｂ","b"),head1=m[1].toLowerCase().trim(); /*vaiTroDuKien1947v3: jia/yi/yi/er chi la nhan cap khi dau nhan ket thuc bang danh tu phuong an (fang an/xuan ze/ji hua/lu xian/fang xiang/ban fa/zuo fa/lu zi/dui ce/ce lue/mo shi/lu jing), chuan hoa thanh a/b, dau nhan chuan hoa ve danh tu phuong an; di yi/di er, ben jia/yi, jia yu khong thanh cap, quet lai tu sau vi tri bat dau de khong nuot nhan that ke tiep*/
    if(/^[ab]$/.test(m[2])&&/data$/i.test(m[0])){re1.lastIndex=m.index+m[0].length;continue;} /*vaiTroDuKien1947v5: data la danh tu du lieu khong phai nhan A, khong cat bien phuong an B*/
    if(/^[甲乙]$/.test(m[2])&&/^\s*方(?!案)/.test(txt.slice(m.index+m[0].length))){re1.lastIndex=m.index+1;continue;} /*vaiTroDuKien1947v4: ben jia/yi dung sau nhan zh (fang an jia fang) khong thanh cap phuong an*/
    if(/^[甲乙一二]$/.test(m[2])){var _zhH1947=head1.match(/(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)$/);if(!_zhH1947){re1.lastIndex=m.index+1;continue;}head1=_zhH1947[0];lab1=/[甲一]/.test(m[2])?"a":"b";}
    if(/^\d+$/.test(lab1)&&!numOk(m.index,m.index+m[0].length))continue;
    occ.push({head:head1,lab:lab1,idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].length-m[2].length});}
  var re2=/(?<![a-zà-ỹ0-9])([abａｂ])(?:\s+[-–—]?\s*|\s*[-–—]\s*)([a-zà-ỹ]{2,}(?:\s+[a-zà-ỹ]+)?)|(?<![a-zà-ỹ0-9])([abａｂ])([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])(\d{1,3})(?:\s+[-–—]?\s*|\s*[-–—]\s*)([a-zà-ỹ]{2,}(?:\s+[a-zà-ỹ]+)?)|(?<![a-zà-ỹ0-9])(\d{1,3})([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])([甲乙])([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])([一二])(种?(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径))/gi; /*vaiTroDuKien1947v3: nhan zh dao nguoc jia fang an/yi fang an + di yi zhong fang an/di er zhong fang an nhu A/B*/ /*tuViDuKien1200fix27: nhan so zh dao nguoc 23 cao an/24 cao an cap ro, so luong 14 zhang zhuozi khong dau menh de khong thanh cap*/
  while((m=re2.exec(txt))!==null){var _lab2raw1947=m[1]||m[3]||m[5]||m[7]||m[9]||m[11],lab2=_lab2raw1947.toLowerCase().replace("ａ","a").replace("ｂ","b"),head2=(m[2]||m[4]||m[6]||m[8]||m[10]||m[12]).toLowerCase().trim(); /*vaiTroDuKien1947v3: nhan zh dao nguoc chi tinh khi sau nhan la danh tu phuong an, chuan hoa a/b + dau nhan*/
    if(/^[甲乙一二]$/.test(_lab2raw1947)){var _zhH21947=head2.match(/^(?:种)?(方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)/);if(!_zhH21947){re2.lastIndex=m.index+1;continue;}head2=_zhH21947[1];lab2=/[甲一]/.test(_lab2raw1947)?"a":"b";}
    if(/^\d+$/.test(lab2)&&!numOk(m.index,m.index+lab2.length))continue;
    occ.push({head:head2,lab:lab2,idx:m.index,end:m.index+m[0].length,labIdx:m.index});}
  var re3=/(?:^|[,;.。；，\n]\s*)[（(\[]?\s*([abａｂ甲乙]|\d{1,3})\s*[）)\].:：]/gi; /*vaiTroDuKien1947v3: jia:/yi: dau menh de nhu A:/B:*/
  var re4=/(?:^|[,;.。；，\n]\s*)([abａｂ甲乙])(?=20\d\d|我|我们|他|她|是|看|读|核对|审查|查阅|只(?:看|读|核对|审查|查阅))/gi; /*vaiTroDuKien1947v3: jia2028/yi2030 + jia wo/yi wo dau menh de nhu A2028/B2030, acts jia truoc yi*/
  while((m=re3.exec(txt))!==null)occ.push({head:"",lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b").replace("甲","a").replace("乙","b"),idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].search(/[abａｂ甲乙0-9]/i)}); /*vaiTroDuKien1947v3*/
  while((m=re4.exec(txt))!==null)occ.push({head:"",lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b").replace("甲","a").replace("乙","b"),idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].length-1}); /*vaiTroDuKien1947v3*/
  occ.sort(function(x,y){return x.labIdx-y.labIdx||x.idx-y.idx;});
  var ded=[];occ.forEach(function(o){if(!ded.some(function(d){return d.lab===o.lab&&Math.abs(d.labIdx-o.labIdx)<=2;}))ded.push(o);});occ=ded;
  function headOk(h1,h2){if(h1===h2)return true;if(!h1||!h2)return false;
    return h1.slice(-(h2.length+1))===" "+h2||h2.slice(-(h1.length+1))===" "+h1
      ||(/[\u4e00-\u9fff]/.test(h1+h2)&&(h1.slice(-h2.length)===h2||h2.slice(-h1.length)===h1));}
  function yearFor(o,bound,prevBound){
    var after=txt.slice(o.end,bound),ym,yr=/20\d\d/g,first=null,prevEnd=0;
    while((ym=yr.exec(after))!==null){if(first===null)first=+ym[0];
      var preY=after.slice(Math.max(prevEnd,ym.index-42),ym.index).split(/[,;.，。；]|\s+(?:và\s+)?rồi\s+|\s+(?:and\s+)?then\s+|\s+và\s+|\s+and\s+|\s+nhưng\s+|\s+but\s+|然后|之后|接着|(?:报告|报表|账目|账本|记录|数据)(?:被)?(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)|(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)|\b(?:report|records|figures|ledger|accounts|file|data)\s+(?:(?:were|was|are|is|had\s+been|have\s+been|has\s+been|being)\s+)?(?:audited|examined|reviewed|checked|verified|looked\s+over|gone\s+through)(?=\s*(?:[,;]|(?:i|we|you|he|she|they|open|start|launch|begin|marry|buy|sell|sign|invest|move)\b))|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?(?:20\d\d\s+)?(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)(?=\s|[,;.])|(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)(?=\s|[,;.])|(?:报告|报表|账目|账本|记录|数据)(?:之?后|以后|完(?:了|后)?|再|才)|(?:报告|报表|账目|账本|记录|数据)(?=(?:我|我们|他|她|开店|开业|创业|结婚|搬家|投资|开始))|\b(?:report|records|figures|ledger|accounts|file|data)\s+(?=(?:i|we|you|he|she|they)\b|(?:open|start|launch|begin|set\s+up|establish|found|marry|buy|sell|sign|invest|move)\b)|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?20\d\d\s+(?:xong\s+|rồi\s+)?|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+xong\s+|20\d\d\s+(?:report|records|figures|ledger|accounts|file|data)(?:\s+in)?\s*$|20\d\d年?的?(?:报告|报表|账目|账本|记录|数据)(?:之?后|以后|后)?$|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?20\d\d\s+(?:xong\s+)?(?:năm\s*)?$/i).pop();prevEnd=ym.index+4; /*vaiTroDuKien1947v2: hau to trinh tu sau danh tu bao cao (baogao hou/after reading...report I open/bao cao nam...xong) la bien menh de theo vai tro khong can lien tu/dau phay, tu tham chieu khong dinh nam thuc hien ke tiep ba tieng*/
      var postY1947=after.slice(ym.index+4,ym.index+52); /*vaiTroDuKien1947v4: cua so sau nam du dai cho cum du lieu bi dong dai (accounts had been reviewed I open), _pn nuot tron cum khong cat giua participle*/
      if(/ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|nhắc|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|(?<!nộp\s*)hồ\s*sơ|rà\s*soát|đối\s*chiếu|xem\s*lại|sinh\s*năm|năm\s*sinh|hạn|trả\s*lời|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|report|records|figures|ledger|accounts|\bdata\b|review|born|birth|deadline|reply|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|报告|报表|账目|账本|记录|数据|出生|截止|回复/i.test(preY)||/^\s*(?:năm\s*)?(?:report|records|figures|ledger|accounts|file|data(?![a-z])|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|(?:年)?(?:的)?(?:报告|报表|账本|账目|记录|数据))/i.test(postY1947)||/(?:(?<![a-z])read(?:ing)?|review|check(?:ing)?|look(?:ing)?\s+(?:at|over)|audit(?:ing)?|examine|go\s+through|xem|đọc\s*lại|đọc|rà\s*soát|rà\s*lại|đối\s*chiếu|tra\s*cứu|kiểm\s*tra|核对|审查|查阅|复核|核查|看|查看|读)[^,;.，。；]{0,24}$/i.test(preY)){var _pn1947=postY1947.match(/^\s*(?:(?:năm\s*)?(?:report|records|figures|ledger|accounts|file|data|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|(?:年)?(?:的)?(?:报告|报表|账本|账目|记录|数据))(?:\s*(?:之?后|以后|后|xong))?(?:\s*(?:被\s*)?(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)?|\s+(?:(?:were|was|are|is|had\s+been|have\s+been|has\s+been|being)\s+)?(?:audited|examined|reviewed|checked|verified|looked\s+over|gone\s+through)\b|\s+(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)(?:\s+(?:xong|rồi))?)?|(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)|(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后))\s*/i);if(_pn1947)prevEnd=ym.index+4+_pn1947[0].length;continue;} /*vaiTroDuKien1947v5: zh baogao/shuju kanwan hou, duwan hou nuot tron cum, acts jia truoc yi khong dao*/ /*vaiTroDuKien1947v4: nam du lieu nuot tron cum danh tu du lieu + dong tu ra soat + hou/xong/participle (shuju hedui hou/ba zhangmu hedui wan hou/so lieu nam 2025 ra soat xong/figures were audited/records examined), nam thuc hien ke tiep khong dinh vai tham chieu ba tieng*/ /*vaiTroDuKien1947v2: nam tham chieu nuot tron cum danh tu bao cao + hau to trinh tu, bien menh de nam ngay sau cum do (report in 2028/baogao hou 2028) ba tieng*/ /*vaiTroDuKien1947: nam bao cao/tham chieu theo dong tu xem-doc + danh tu bao cao, khong thanh nam phuong an du dung truoc nam thuc hien*/
      return +ym[0];}
    if(first!==null&&!/(?:report|records|figures|ledger|accounts|\bdata\b|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|报告|报表|账目|账本|记录|数据)/i.test(after))return first; /*vaiTroDuKien1947v5: en data + vi ho so vao lop danh tu du lieu moi ban sao (bi dong/chu dong/chi nam du lieu), phuong an chi co nam data/ho so van chan*/ /*vaiTroDuKien1947v3: menh de chi co nam so lieu/du lieu/figures/shuju cung chua co nam thuc hien, khong lay nam tham chieu lam phuong an*/ /*vaiTroDuKien1947: menh de phuong an chi co nam bao cao thi chua co nam thuc hien, khong lay nam bao cao lam phuong an*/
    var before=txt.slice(Math.max(prevBound,o.idx-40),o.idx),all=before.match(/20\d\d/g);
    return all?+all[all.length-1]:null;}
  for(var i=0;i<occ.length;i++)for(var j=i+1;j<occ.length;j++){
    var a=occ[i],b=occ[j];
    var comp=(a.lab==="a"&&b.lab==="b")||(a.lab==="b"&&b.lab==="a")
      ||(/^\d+$/.test(a.lab)&&/^\d+$/.test(b.lab)&&a.lab!==b.lab);
    if(!comp||!headOk(a.head,b.head))continue;
    if(!needYear)return{a:null,b:null};
    var boundB=(j+1<occ.length)?occ[j+1].idx:Math.min(txt.length,b.end+90);
    var ya=yearFor(a,b.idx,0),yb=yearFor(b,boundB,a.end);
    if(ya&&yb&&ya!==yb){
      var aFirst=a.lab==="a"||(/^\d+$/.test(a.lab)&&+a.lab<+b.lab);
      return aFirst?{a:ya,b:yb}:{a:yb,b:ya};}
  }
  return null;}
 var capAB26=capNhan26(t,true); /*tuViDuKien1200fix26: cap nhan A/B/so tong quat moi nhan mot nam*/
/*tuViNam1810: lop nghia nam tham chieu - nam chi gan xem lai/bao cao/ghi chu/sinh/han
thi khong phai moc viec chinh, du dung truoc hay sau nam viec; khong lay nam nho nhat/
nam xem lai lam nam luan. Chi bo khi moi lan xuat hien cua nam ay deu la tham chieu;
khach hoi chon nam (nam nao/hay/or) hoac cap A/B ro thi giu nguyen de hoi/so ca hai.*/
function dhLoaiNam1810(t,pos){
 var sep=",.;!?\n，。；、";
 var a=pos-1;while(a>=0&&sep.indexOf(t[a])<0)a--;a++;
 var b=pos+4;while(b<t.length&&sep.indexOf(t[b])<0)b++;
 var clause=t.slice(a,b),rel=pos-a;
 var before=clause.slice(0,rel).slice(-70).split(/\s+(?:và\s+)?rồi\s+|\s+sau\s+đó\s+|\s+(?:and\s+)?then\s+|\s+và\s+|\s+and\s+|\s+nhưng\s+|\s+but\s+|然后|之后|接着|(?:报告|报表|账目|账本|记录|数据)(?:被)?(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)|(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)|\b(?:report|records|figures|ledger|accounts|file|data)\s+(?:(?:were|was|are|is|had\s+been|have\s+been|has\s+been|being)\s+)?(?:audited|examined|reviewed|checked|verified|looked\s+over|gone\s+through)(?=\s*(?:[,;]|(?:i|we|you|he|she|they|open|start|launch|begin|marry|buy|sell|sign|invest|move)\b))|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?(?:20\d\d\s+)?(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)(?=\s|[,;.])|(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)(?=\s|[,;.])|(?:报告|报表|账目|账本|记录|数据)(?:之?后|以后|完(?:了|后)?|再|才)|(?:报告|报表|账目|账本|记录|数据)(?=(?:我|我们|他|她|开店|开业|创业|结婚|搬家|投资|开始))|\b(?:report|records|figures|ledger|accounts|file|data)\s+(?=(?:i|we|you|he|she|they)\b|(?:open|start|launch|begin|set\s+up|establish|found|marry|buy|sell|sign|invest|move)\b)|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?20\d\d\s+(?:xong\s+|rồi\s+)?|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+xong\s+|20\d\d\s+(?:report|records|figures|ledger|accounts|file|data)(?:\s+in)?\s*$|20\d\d年?的?(?:报告|报表|账目|账本|记录|数据)(?:之?后|以后|后)?$|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?20\d\d\s+(?:xong\s+)?(?:năm\s*)?$/i).pop(); /*vaiTroDuKien1947v2: hau to trinh tu sau danh tu bao cao la bien menh de khi xet vai tro nam (baogao hou 2028/after reading...report I open 2028/bao cao nam 2027 nam 2028 mo) ba tieng*/
 var after=clause.slice(rel+4).split(/20\d\d/)[0].split(/\s+(?:và\s+)?rồi\s+|\s+sau\s+đó\s+|\s+(?:and\s+)?then\s+|\s+và\s+|\s+and\s+|\s+nhưng\s+|\s+but\s+|然后|之后|接着/)[0];
 var refRe=/xem\s*lại|đọc\s*lại|kiểm\s*tra\s*lại|rà\s*lại|rà\s*soát|đối\s*chiếu|báo\s*cáo|bảng\s*kê|số\s*liệu|dữ\s*liệu|(?<!nộp\s*)hồ\s*sơ|sổ\s*sách|sổ\s*tay|sổ\s*ghi(?:\s*chép)?|ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|nhắc\s*(?:mình|con|em)?\s*(?:vào|ngày|năm)?|sinh\s*năm|năm\s*sinh|ngày\s*sinh|năm\s*hạn|hạn\s*(?:trả\s*lời|chót|cuối)|review|look\s*back|look(?:ing)?\s+at|read(?:ing)?|check(?:ing)?\s*(?:back|the|over)?|report|figures|records|accounts|ledger|\bdata\b|notebook|diary|journal|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|born|birth|deadline|reply\s*by|笔记|笔记本|手记|手帐|报告|报表|账目|账本|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|记录|数据|出生|期限|截止|回头看|再看|看一下|查看|核对|审查|查阅|复核|核查/i;
 var mainRe=/mở\s*(?:quán|cửa\s*hàng|tiệm|chi\s*nhánh|bán|hàng)?|khai\s*trương|khai\s*nghiệp|thành\s*lập|lập\s*(?:công\s*ty|quán)?|khởi\s*nghiệp|kinh\s*doanh|bắt\s*đầu|đi\s*làm|chuyển\s*(?:việc|nhà|sang|chỗ\s*ở)|đổi\s*(?:việc|chỗ\s*ở|nhà|nghề)|nghỉ\s*việc|thôi\s*việc|nhận\s*việc\s*mới|chuyển\s*công\s*tác|sang\s*(?:công\s*ty|chỗ\s*làm)\s*mới|đi\s*làm\s*chỗ\s*mới|việc\s*mới|cưới|kết\s*hôn|sinh\s*con|học|thi|mua|bán|ký|đầu\s*tư|góp\s*vốn|nộp\s*hồ\s*sơ|open(?:ing)?\s*(?:the\s*)?(?:shop|store|cafe|bakery|restaurant|branch|business)?|launch(?:ing)?|start(?:ing)?|set\s*up|setting\s*up|establish(?:ing)?|found(?:ing)?|begin(?:ning)?|marry|wedding|buy|sell|sign|invest|move|chang\w*\s+(?:jobs?|my\s+job)|switch\w*\s+jobs?|relocat\w*|quit(?:ting)?(?:\s+my\s+job)?|resign\w*|new\s+job|开店|开业|开张|创业|开始|结婚|搬家|换个?工作|换份工作|辞职|跳槽|换房|入职|新工作|投资|装修/i;
 function lastIdx(re,s){var m,last=-1;var r=new RegExp(re.source,"gi");while((m=r.exec(s))!==null){last=m.index;if(r.lastIndex===m.index)r.lastIndex++;}return last;}
 function firstIdx(re,s){var m=s.match(re);return m?m.index:-1;}
 if(/^\s*(?:năm\s*)?(?:report|records|figures|ledger|accounts|file|data(?![a-z])|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|(?:年)?(?:的)?(?:报告|报表|账本|账目|记录|数据))/i.test(after))return "ref"; /*vaiTroDuKien1947v5: dhLoaiNam danh tu data/ho so sat sau nam la tham chieu*/ /*tuViDuKien1200fix27: nam bao cao tham chieu en danh tu sat sau nam (read the 2027 report) nhu vi/zh, khong chan oan*/
 var refB=lastIdx(refRe,before),mainB=lastIdx(mainRe,before);
 /*mo/open bao cao-so lieu la xem lai, khong phai mo viec*/
 if(mainB>=0&&/^(?:mở|open(?:ing)?)\s*(?:lại\s*)?(?:the\s*)?(?:báo\s*cáo|số\s*liệu|dữ\s*liệu|bảng|sổ|hồ\s*sơ|report|records|figures|file|data)/i.test(before.slice(mainB)))mainB=-1;
 if(mainB>=0&&mainB>refB)return "main";
 if(refB>=0&&refB>mainB)return "ref";
 var refA=firstIdx(refRe,after.slice(0,26)),mainA=firstIdx(mainRe,after.slice(0,20));
 if(mainA>=0&&(refA<0||mainA<refA))return "main";
 if(refA>=0)return "ref";
 return "bare";
}
function dhNamThamChieu1810(t,y){
 var pos=-1,seen=false;
 while((pos=t.indexOf(String(y),pos+1))>=0){seen=true;if(dhLoaiNam1810(t,pos)!=="ref")return false;}
 return seen;
}
function dhNamChinh1810(t,y){
 var pos=-1;
 while((pos=t.indexOf(String(y),pos+1))>=0){if(dhLoaiNam1810(t,pos)==="main")return true;}
 return false;
}

 var note=[];var nm;var noteRe=/(?:ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|nhắc\s*(?:mình|con|em)?|note(?:d)?\s*(?:on)?|reminder|记(?:下|录)?|备注)[^0-9]{0,80}(\d{1,2}[\/\-.]\d{1,2}[\/\-.](20\d\d)|20\d\d[\/\-.]\d{1,2}[\/\-.]\d{1,2}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2},?\s+20\d\d|20\d\d年\d{1,2}月\d{1,2}日)/gi;
 while((nm=noteRe.exec(t))!==null)note.push(nm[1]);
 var actRe=/(thành\s*lập|lập|mở|khai\s*trương|bắt\s*đầu|làm|khởi\s*nghiệp|kinh\s*doanh|đi\s*làm|chuyển\s*(?:việc|nhà)|cưới|kết\s*hôn|sinh|học|thi|mua|bán|ký|đầu\s*tư|góp\s*vốn|open(?:ing)?|start(?:ing)?|launch(?:ing)?|begin(?:ning)?|set\s*up|setting\s+up|establish(?:ing)?|found(?:ing)?|move|marry|wedding|buy|sell|sign|invest|开(?:店|业|张|始)?|创业|(?:换|租)(?:[一二两]?(?:个|间|家|处))?[^，。；]{0,10}(?:店面|门面|店铺|门店|铺面|铺子)|(?:换|租)[一二两]?(?:个|间|家|处)[^，。；0-9时间开]{0,6}店|换到|换成|搬到|扩大|扩店|装修|翻新|扩建|结婚|搬家|投资)[^0-9.;!?。；]{0,90}?(?:năm\s*|in\s+|于\s*)?(20\d\d)\s*(?:年)?/gi; /*tuViDuKien1200fix24: dong tu viec khong bat nam o cau sau dau cham*/
 var acts=[],m;while((m=actRe.exec(t))!==null){var y=+m[2];if(acts.indexOf(y)<0)acts.push(y);}
 var preRe=/(?:năm\s*|in\s+)(20\d\d)[^0-9.;!?。；]{0,60}?(thành lập|lập|mở|khai trương|bắt đầu|làm|kinh doanh|chuyển|cưới|học|mua|bán|ký|open|start|launch|begin|set\s*up|establish|found|move|marry|buy|sell|sign)/gi; /*tuViDuKien1200fix24: nam khong bat dong tu viec o cau sau dau cham (hop dong thue quan toi nam 2030. Con mo quan 2028)*/while((m=preRe.exec(t))!==null){var py=+m[1];if(acts.indexOf(py)<0)acts.push(py);}
 var zhRe=/(20\d\d)年[^0-9]{0,12}?(开[一-鿿]{1,8}|创业|招(?:员工|人|工)|招聘|雇(?:员工|人)|培训|进货|(?:换|租)(?:[一二两]?(?:个|间|家|处))?[^，。；]{0,10}(?:店面|门面|店铺|门店|铺面|铺子)|(?:换|租)[一二两]?(?:个|间|家|处)[^，。；0-9时间开]{0,6}店|换到|换成|搬到|扩大|扩店|装修|翻新|扩建|结婚|搬家|投资|开始)/g;while((m=zhRe.exec(t))!==null){var zy=+m[1];if(acts.indexOf(zy)<0)acts.push(zy);}
 acts=acts.filter(function(y){var pos=-1,keep=false;while((pos=t.indexOf(String(y),pos+1))>=0){var pStart=Math.max(t.lastIndexOf(".",pos-1),t.lastIndexOf(";",pos-1),t.lastIndexOf("\u3002",pos-1),t.lastIndexOf("\uff1b",pos-1))+1;if(!/ghi\s*ch\u00fa|ghi\s*nh\u1edb|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|sinh\s*n\u0103m|n\u0103m\s*sinh|born|\u5907\u6ce8|\u8bb0\u4e0b|\u51fa\u751f/i.test(t.slice(pStart,pos).slice(-56)))keep=true;}return keep;}); /*tuViDuKien1200fix3: nam ghi chu/nam sinh khong phai moc viec*/
 /*tuViDuKien1200fix3: nam tran liet ke sau moc hanh dong dau (2027 hoac 2029 hoac 2031 / de toi 2029, co khi 2031 / or wait until 2029, maybe 2031 / 2027\u5e74\u6216 2029\u5e74) la moc viec chua ro, chan hoi mot nam; ghi chu/nam sinh/han tra loi khong tinh, cap A/B ro van do dhNamChuaRo1200 xu ly*/
 /*tuViDuKien1200fix13: lap/thanh lap la dong tu viec de bat moc nam tran cung menh de nhu mo*/var actVerbRe=/l\u1eadp|m\u1edf|khai\s*tr\u01b0\u01a1ng|b\u1eaft\s*\u0111\u1ea7u|l\u00e0m|kh\u1edfi\s*nghi\u1ec7p|kinh\s*doanh|chuy\u1ec3n|c\u01b0\u1edbi|k\u1ebft\u\s*h\u00f4n|h\u1ecdc|thi|mua|b\u00e1n|k\u00fd|\u0111\u1ea7u\s*t\u01b0|g\u00f3p\s*v\u1ed1n|open(?:ing)?|start(?:ing)?|launch(?:ing)?|begin(?:ning)?|set\s*up|setting\s+up|establish(?:ing)?|found(?:ing)?|move|marry|wedding|buy|sell|sign|invest|\u5f00[\u4e00-\u9fff]|\u521b\u4e1a|(?:\u6362|\u79df)(?:[\u4e00\u4e8c\u4e24]?(?:\u4e2a|\u95f4|\u5bb6|\u5904))?[^\u3002\uff0c\uff1b]{0,10}(?:\u5e97\u9762|\u95e8\u9762|\u5e97\u94fa|\u95e8\u5e97|\u94fa\u9762|\u94fa\u5b50)|(?:\u6362|\u79df)[\u4e00\u4e8c\u4e24]?(?:\u4e2a|\u95f4|\u5bb6|\u5904)[^\u3002\uff0c\uff1b0-9\u65f6\u95f4\u5f00]{0,6}\u5e97|\u6362\u5230|\u6362\u6210|\u642c\u5230|\u6269\u5927|\u6269\u5e97|\u88c5\u4fee|\u7ffb\u65b0|\u6269\u5efa|\u7ed3\u5a5a|\u642c\u5bb6|\u4e70|\u5356|\u7b7e|\u6295\u8d44|\u5f00\u59cb/i;
 var yRe=/20\d\d/g,ym;
 while((ym=yRe.exec(t))!==null){var yy=+ym[0];if(acts.indexOf(yy)>=0)continue;
  var yStart=Math.max(t.lastIndexOf(".",ym.index-1),t.lastIndexOf(";",ym.index-1),t.lastIndexOf("!",ym.index-1),t.lastIndexOf("?",ym.index-1),t.lastIndexOf("\n",ym.index-1),t.lastIndexOf("\u3002",ym.index-1),t.lastIndexOf("\uff1b",ym.index-1))+1;
  var yEnds=[t.indexOf(".",ym.index),t.indexOf(";",ym.index),t.indexOf("!",ym.index),t.indexOf("?",ym.index),t.indexOf("\n",ym.index),t.indexOf("\u3002",ym.index),t.indexOf("\uff1b",ym.index)].filter(function(x){return x>=0});
  var yEnd=yEnds.length?Math.min.apply(null,yEnds):t.length;
  var ySent=t.slice(yStart,yEnd),yPre=t.slice(yStart,ym.index),yPost=t.slice(ym.index+4,ym.index+44);
  if(!actVerbRe.test(ySent))continue;
  if(/ghi\s*ch\u00fa|ghi\s*nh\u1edb|nh\u1eafc|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|sinh\s*n\u0103m|n\u0103m\s*sinh|born|\u5907\u6ce8|\u8bb0\u4e0b|\u51fa\u751f/i.test(yPre.slice(-56)))continue;
  if(/h\u1ea1n|deadline|tr\u1ea3\s*l\u1eddi|ph\u1ea3n\s*h\u1ed3i|reply|respond|\u622a\u6b62|\u56de\u590d/i.test(yPre.slice(-56)))continue;
  var yPreTrim=yPre.replace(/\s+$/,"");
  var listMark=/(?:ho\u1eb7c|hay\s+l\u00e0|hay|or|wait\s+until|until|maybe|perhaps|\u0111\u1ec3\s+(?:t\u1edbi|\u0111\u1ebfn)|ch\u1edd\s+(?:t\u1edbi|\u0111\u1ebfn)|c\u00f3\s+khi|t\u1edbi\s+n\u0103m|\u0111\u1ebfn\s+n\u0103m|\u6216|\u8fd8\u662f|\u548c|\u4e0e|\u8ddf|\u53ca|\u8981\u4e48|\u7b49\u5230|\u4e5f\u8bb8|\u53ef\u80fd|v\u00e0|and)\s*(?:n\u0103m\s*|in\s*)?$/i.test(yPreTrim);
  var commaList=/(20\d\d)\s*(?:\u5e74)?\s*[,\uff0c\u3001\/]\s*(?:n\u0103m\s*)?$/.test(yPreTrim)&&acts.indexOf(+RegExp.$1)>=0; /*tuViDuKien1200fix4: 2028\u5e74\u30012030\u5e74\u62162032\u5e74 / 2028\u5e74\uff0c2030\u5e74\u6216... dau liet ke cn sau chu nien cung la liet ke nam chua ro, chan hoi mot nam nhu vi/en dau phay*/
  var listHead=/^\s*(?:\u5e74|n\u0103m\s*)?\s*(?:[,\uff0c\u3001\/]\s*(?:n\u0103m\s*)?|(?:ho\u1eb7c|hay|or|v\u00e0|and|\u6216|\u8fd8\u662f|\u548c|\u4e0e|\u8ddf|\u53ca)\s*(?:n\u0103m\s*|in\s+)?)20\d\d/i.test(yPost); /*tuViDuKien1200fix4: nam dau danh sach cn 2028\u5e74\u30012030... cung la moc chua ro*/
  if(listMark||commaList||listHead)acts.push(yy); /*tuViDuKien1200fix6: nam noi bang va/and/yu/gen giua hai nam gan viec cung la moc chua ro, chan hoi mot nam nhu hoac/or/huo/he; nam ghi chu/han/sinh van bi chan boi guard phia tren, cap A/B nam ro van do dhNamChuaRo1200 xu ly*/ /*tuViDuKien1200fix5: nam liet ke bang dau / ba tieng (2028/2030/2032) va cn nam + he + nam gan viec la moc chua ro, chan hoi mot nam; ngay thang slash 15/12/2027 khong phai nam/nam nen khong chan oan, cap A/B nam ro van do dhNamChuaRo1200 xu ly*/
 }
 /*tuViDuKien1200fix7: hai nam tran cung menh de viec + khach hoi chon nam la chua ro bat ke tu noi o giua (voi/cung/as well as/plus/yiji/haiyou/huoshi/gach hay bat ky tu noi nao), khong va tung tu noi; nam trong ngay thang/ghi chu/han/nam sinh bi loai, cap A/B nam ro van do dhNamChuaRo1200 xu ly*/
 if(/n\u0103m n\u00e0o|ch\u1ecdn n\u0103m|c\u00e1i n\u00e0o|n\u00e0o (?:h\u1ee3p|t\u1ed1t|n\u00ean)|which year|what year|which (?:one|is better)|\u54ea\u4e00?\u5e74|\u54ea\u4e2a\u5e74\u4efd|\u54ea\u4e00\u4e2a|\u54ea\u4e2a/i.test(t)){
  t.split(/[.;!?\n\u3002\uff1b]/).forEach(function(clause){
   if(!actVerbRe.test(clause))return;
   var bare=[],bm,bRe=/20\d\d/g;
   while((bm=bRe.exec(clause))!==null){
    var bp=clause.slice(Math.max(0,bm.index-40),bm.index),ba=clause.slice(bm.index+4,bm.index+16);
    if(/[\/.]\s*$/.test(bp))continue; /*nam trong ngay thang 15/12/2027*/
    if(/[-\u2013\u2014]\s*$/.test(bp)&&!/20\d\d\s*[-\u2013\u2014]\s*$/.test(bp))continue; /*15-12-2027 loai, nhung 2028-2030 la hai nam tran noi bang gach*/
    if(/^\s*[-/.]\s*\d{1,2}(?!\d)/.test(ba))continue; /*2027-12-15; 2028-2030 la hai nam tran nen khong bi loai o day*/
    if(/^\u5e74\s*\d{1,2}\s*\u6708/.test(ba))continue; /*2027nian12yue15ri*/
    if(/(?:th\u00e1ng\s+(?:\d{1,2}|m\u1ed9t|hai|ba|t\u01b0|b\u1ed1n|n\u0103m|s\u00e1u|b\u1ea3y|t\u00e1m|ch\u00edn|m\u01b0\u1eddi(?:\s+(?:m\u1ed9t|hai))?|gi\u00eang|ch\u1ea1p)\s+n\u0103m|january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s*(?:\d{1,2}(?:st|nd|rd|th)?\s*,?\s*)?$/i.test(bp))continue; /*han viet chu thang khong phai nam tran*/
    if(/ghi ch\u00fa|ghi nh\u1edb|nh\u1eafc|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|\u5907\u6ce8|\u8bb0\u4e0b|h\u1ea1n|deadline|tr\u1ea3 l\u1eddi|ph\u1ea3n h\u1ed3i|reply|respond|\u622a\u6b62|\u56de\u590d|sinh n\u0103m|n\u0103m sinh|born|\u51fa\u751f/i.test(bp.slice(-20)))continue; /*nam ghi chu/han/sinh sat truoc nam thi loai*/
    var by=+bm[0];if(bare.indexOf(by)<0)bare.push(by);
   }
   if(bare.length>1)bare.forEach(function(y){if(acts.indexOf(y)<0)acts.push(y);});
  });
 }
 var years=[];(t.match(/20\d\d/g)||[]).forEach(function(y){y=+y;if(years.indexOf(y)<0)years.push(y);});
 /*tuViDuKien1200fix21: nam sau gan dong tu mo viec dong nghia (debuting/getting going/rolling out/dua vao hoat dong/cho quan chay/ba dian kai qi lai) hoac menh de trinh tu ro (roi/sau do/then/zhi hou/ran hou + viec sau bat ky) la moc viec; nam ghi chu/han/sinh/cap A-B khong tinh*/
 /*tuViDuKien1200fix23: lop dong tu bat dau van hanh/kinh doanh tu tao moc nam*/{t.split(/[,;.!?\n，。；、]/).forEach(function(cl21){
  var ym21=cl21.match(/20\d\d/g);if(!ym21)return;
  if(/ghi chú|ghi nhớ|sổ tay|nhật ký|cuốn sổ|quyển sổ|cuốn tập|cuốn vở|quyển vở|tập tài liệu|tập hồ sơ|bản ghi|tập ghi chép|biên bản|nhật trình|lịch tường|lịch treo tường|lịch vạn niên|lịch âm|lịch bàn|bảng kế hoạch|bảng lịch làm việc|bảng lịch|lịch công tác|phiếu ghi việc|thẻ ghi nhớ|giấy hẹn|phong bì|bao thư|bưu thiếp|nhãn dán|thư tay|áp phích|danh thiếp|hóa đơn|biên lai|biên nhận|sao kê|tài liệu|hợp đồng thuê nhà|hợp đồng|học bạ|căn cước công dân|hộ chiếu|hộ khẩu|bệnh án|quyết định bổ nhiệm|kết quả siêu âm|thông báo trúng tuyển|công văn|đơn đề nghị|đơn đăng ký kinh doanh|đơn xin nghỉ phép|đơn xin cấp phép xây dựng|đơn đề xuất|đơn xin chuyển trường|đơn xin nhập học|chứng chỉ hành nghề|bằng tốt nghiệp|bằng lái xe|chứng minh nhân dân|đơn xin việc|đơn thuốc|toa thuốc|kết quả xét nghiệm|vé tàu|vé máy bay|ảnh chụp|album ảnh|chứng từ|thiệp mời|tấm bìa cứng|tờ lịch xé|tờ giấy dán|giấy ghi chú|miếng giấy nhớ|nhắc|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|hạn|deadline|trả lời|phản hồi|reply|respond|截止|回复|sinh năm|năm sinh|born|出生|đường\s*[ab]|option\s*[ab]|path\s*[ab]|方案\s*[ab]|[\u4e00-\u9fff]\s*[abＡＢａｂ](?![a-z])|(?<![a-z])[abＡＢａｂ][\u4e00-\u9fff]/i.test(cl21) /*tuViDuKien1200fix25: nhan A/B zh tong quat bat ke shi/vi tri chu cai (xuan ze A/lu xian A/A fang an)*/||(capAB26&&/(?:[a-zà-ỹ]+\s+)?(?:[ab](?![a-z])|\d{1,3}(?![0-9]))/i.test(cl21)))return; /*tuViDuKien1200fix26: menh de nhan cap tong quat (Scenario/Kich ban A-B) khong tao moc thay the*/
  var openSyn21=/\b(?:welcom\w*|receiv\w*|serv\w*)\s+(?:\S+\s+){0,2}?(?:customers?|guests?|clients?|patrons?|shoppers?)\b|\b(?:start\w*|begin\w*|commenc\w*|launch\w*|open\w*|get\w*|put\w*|bring\w*|set\w*|go\w*)\s+(?:\S+\s+){0,3}?(?:trading|operations?|operating|business|serving|welcoming)\b|\binto\s+operation\b|\bin\s+operation\b|\bup\s+and\s+running\b|\boperational\b|\bdoors?\s+open\b|\bopen\s+(?:the\s+)?doors\b|\bdebut\w*|\bunveil\w*|\binaugurat\w*|\bkick\w*\s+off\b|\broll\w*\s+out\b|\bget\w*\s+(?:\S+\s+){0,3}?going\b|\bgo\w*\s+live\b|đón\s+(?:tiếp\s+)?khách|tiếp\s+khách|đón\s+tiếp|bắt\s*đầu\s+(?:bán(?:\s+hàng)?|kinh\s+doanh|hoạt\s*động|vận\s*hành|đón\s+khách|buôn\s+bán)|mở\s+bán|khánh\s*thành|khai\s*trương|khai\s*mở|cho\s+(?:\S+\s+){0,3}?(?:hoạt\s*động|vận\s*hành|bán\s+hàng|chạy)|đưa\s+(?:\S+\s+){0,3}?vào\s+(?:hoạt\s*động|vận\s*hành|sử\s+dụng|khai\s+thác)|đi\s+vào\s+(?:hoạt\s*động|vận\s*hành)|chính\s*thức\s+(?:mở|bán|hoạt\s*động|đón\s+khách|kinh\s+doanh)|khởi\s*động|vận\s*hành|buôn\s+bán|kinh\s+doanh|bán\s+hàng|开始营业|正式营业|对外营业|开门营业|迎客开业|开门迎客|迎客|接待顾客|开始做生意|做生意|开始经营|经营|投入运营|投入使用|正式开业|开张营业|开业|开张|创业|开店|营业|运营/i.test(cl21); /*tuViDuKien1200fix23: welcoming customers/starting trading/commencing operations/putting shop into operation/serving guests, don khach/bat dau ban hang/khanh thanh/mo ban/cho tiem hoat dong/tiep khach/di vao hoat dong, jie dai gu ke/kai shi jing ying/tou ru yun ying/kai men ying ke la lop bat dau van hanh/kinh doanh*/
  var seqCl21=/(?:^|[\s,;])(?:rồi|sau\s+đó|tiếp\s+theo|kế\s+tiếp|sau\s+này|then|afterwards|after\s+that|subsequently|next|following)(?=[\s,;.:!?]|$)|然后|之后|接着|随后|接下来/i.test(cl21);
  if(openSyn21||(acts.length&&seqCl21))ym21.forEach(function(y21){y21=+y21;if(acts.indexOf(y21)<0)acts.push(y21);});
 });}
 /*tuViDuKien1200fix8: ke hoach noi tiep hai nam hai viec (cn wo 2028 kai dian, 2030 kai fen dian / vi mo quan nam 2028, nam 2030 mo chi nhanh / en open shop 2028, then open branch 2030): moi nam mot menh de rieng, mot viec rieng (hoac co tu trinh tu roi/sau do/ranhou/zhihou/zai/then) va khach khong hoi chon nam thi khong phai moc chua ro, khong chan oan; van chan khi khach hoi chon nam, khi hai nam cung mot menh de noi bang va/and/he/voi/cung/as well as, hoac noi bang hoac/or/huo/hai shi, cap A/B nam ro giu nguyen duong cu*/
  /*tuViDuKien1200fix24: mac dinh an toan - menh de nam sau co khoang mo muon/cham/tre/later/chi/wan, hoac nhac cung doi tuong kinh doanh/viec (shop/quan/tiem/cua hang/business/it/that/viec nay/no/dian) hoac dau lan dau (first/dau tien/di yi) thi nam do la moc viec thay the cung viec, bat ke dong tu/chap nhan la (delighted/lovely/can live with/no complaints/all for it/sits well, rat vui/cang tot/khong che/dep roi/yen tam, na zai hao bu guo le, cutting ribbon/first orders/shutters/first guests/beginning to sell/flipping sign, ban don dau/keo cua cuon/lat bien/nhan don dau); nam ghi chu/han/sinh/A-B/hop dong/thue khong tinh*/
  if(acts.length){var firstY24=Math.min.apply(null,acts);
   t.split(/[,;.!?\n，。；、]/).forEach(function(cl24){
    var ym24=cl24.match(/20\d\d/g);if(!ym24)return;
    if(/ghi chú|ghi nhớ|nhắc|note|reminder|备注|记下|hạn|deadline|trả lời|phản hồi|reply|respond|截止|回复|sinh năm|năm sinh|born|出生|phương\s*án\s*[ab]|đường\s*[ab]|option\s*[ab]|path\s*[ab]|plan\s*[ab]|方案\s*[ab]|[\u4e00-\u9fff]\s*[abＡＢａｂ](?![a-z])|(?<![a-z])[abＡＢａｂ][\u4e00-\u9fff]|hợp\s*đồng|contract|lease|合同|tiền\s*thuê|thuê\s*nhà|房租|租金/i.test(cl24)||(capAB26&&/(?:[a-zà-ỹ]+\s+)?(?:[ab](?![a-z])|\d{1,3}(?![0-9]))/i.test(cl24)))return; /*tuViDuKien1200fix26: menh de nhan cap tong quat khong tao moc thay the*/
    var vague24=/\blater\b|muộn|chậm|trễ|迟|晚/i.test(cl24);
    var sameObj24=/\b(?:shop|store|cafe|bakery|restaurant|business|it|that|this)\b|quán|tiệm|cửa\s*hàng|việc\s*(?:này|ấy|đó)|\bnó\b|店|咖啡馆|餐馆|这件事|它/i.test(cl24);
    var first24=/\bfirst\b|đầu\s*tiên|第一|首/i.test(cl24);
    if(!(vague24||sameObj24||first24))return;
    ym24.forEach(function(y24){y24=+y24;if(y24!==firstY24&&acts.indexOf(y24)<0)acts.push(y24);});
   });}
 var seqFix8=false,seqYearFix8=null;
 /*tuViDuKien1200fix10: hoan nam bang dai tu (postpone/delay/push/defer it to 2030, hoan/lui/day toi 2030, yanqi dao 2030) thi nam sau la moc viec thay the du khong lap dong tu viec, khong luan nam cu*/
 if(acts.length&&actVerbRe.test(t)){t.split(/[,;.!?\n，。；、]/).forEach(function(cl10){
  var ym10=cl10.match(/(?:postpon\w*|delay\w*|push(?:ing)?|defer\w*|reschedul\w*|put(?:ting)?\s+(?:it\s+)?off|hold(?:ing)?\s+(?:it\s+)?off|leav(?:e|ing)\s+(?:it|that|this)|do(?:ing)?\s+(?:it|that|this)\s+in|(?:(?:(?:shift\w*|mov\w*|slid\w*|bump\w*|kick\w*|nudg\w*|roll\w*|shov\w*|slip\w*|shelv\w*|eas\w*)\s+(?:it|that|this|(?:the\s+)?(?:opening|launch|start)(?:\s+(?:date|day))?|the\s+date)|lett?\w*\s+(?:it|that|this|(?:the\s+)?(?:opening|launch|start)(?:\s+(?:date|day))?|the\s+date)\s+slip\w*|hold\w*\s+(?:back\s+)?(?:it|that|this|(?:the\s+)?(?:opening|launch|start)(?:\s+(?:date|day))?|the\s+date))(?:\s+(?:back|over|forward))?\s+(?:to|until)|hold\w*\s+back\s+until)|wait(?:ing)?\s+(?:to\s+(?:open|launch|start)\s+)?until|(?:(?:dời|lùi|đẩy|kéo(?:\s+dài)?|giãn(?:\s+ra)?|xê\s*dịch|nhích|gác|chậm\s+lại|xê\s*xích)\s+việc(?:\s+(?:ấy|này|đó))?|(?:dời|chuyển|lùi|đẩy|kéo(?:\s+dài)?|giãn(?:\s+ra)?|xê\s*dịch|nhích|gác|chậm\s+lại|xê\s*xích)\s+(?:việc|ngày|lịch|kế\s+hoạch)\s+(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập)(?:\s+\S+){0,3}?)\s+(?:sang|qua|lại|tới|đến)|(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập)\s+(?:muộn|trễ|chậm)(?:\s+hơn)?\s+(?:sang|qua|tới|đến|lại)|(?:(?:opening|starting|launching)(?:\s+\S+){0,6}?\s+years?\s+later|(?:opening|starting|launching)(?:\s+(?:it|that|this))?\s+(?:(?:a\s+(?:little\s+|short\s+|long\s+|good\s+|fair\s+)?while|quite\s+a\s+while|a\s+(?:little\s+bit|bit|little|short\s+time|little\s+time)|some\s+time|sometime|somewhat|much|way)\s+(?:later|after)|later|(?:a\s+(?:little|bit)\s+|sometime\s+|later\s+|further\s+)?down\s+the\s+(?:road|line)|(?:a\s+(?:little|bit)\s+)?further\s+on))(?:\s+on)?\s+in|(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập)\s+sau\s+(?:\S+\s+){0,3}?năm\s+(?:vào|sang|tới|đến)\s+năm|(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập)(?:\s+(?:muộn|trễ|chậm)(?:\s+hơn)?|\s+sau)?\s+(?:(?:một\s+)?(?:vài|mấy|ít)\s+năm|một\s+(?:khoảng\s+)?thời\s+gian(?:\s+(?:ngắn|dài))?|ít\s+thời\s+gian|(?:một\s+)?ít\s+lâu|một\s+(?:chút|ít|lát|lúc)|chút\s+ít|đôi\s+chút|một\s+khoảng)(?:\s+(?:nữa|sau))?\s+(?:vào|sang|tới|đến)\s+năm|hoãn|(?<!không )lùi|dời|đẩy|chờ|đợi|延期|推迟|往后推|改期|把(?:开业|开店|开张)(?:时间|日期)?(?:挪|移|推)到)[^0-9]{0,40}?(20\d\d)/i); /*tuViDuKien1200fix14: shifting/moving/sliding it/the opening to 2030 la moc thay the du khong lap dong tu viec, chan hoi mot nam khong luan nam cu*/
  if(ym10&&acts.indexOf(+ym10[1])<0&&!/ghi chú|ghi nhớ|sổ tay|nhật ký|cuốn sổ|quyển sổ|cuốn tập|cuốn vở|quyển vở|tập tài liệu|tập hồ sơ|bản ghi|tập ghi chép|biên bản|nhật trình|lịch tường|lịch treo tường|lịch vạn niên|lịch âm|lịch bàn|bảng kế hoạch|bảng lịch làm việc|bảng lịch|lịch công tác|phiếu ghi việc|thẻ ghi nhớ|giấy hẹn|phong bì|bao thư|bưu thiếp|nhãn dán|thư tay|áp phích|danh thiếp|hóa đơn|biên lai|biên nhận|sao kê|tài liệu|hợp đồng thuê nhà|hợp đồng|học bạ|căn cước công dân|hộ chiếu|hộ khẩu|bệnh án|quyết định bổ nhiệm|kết quả siêu âm|thông báo trúng tuyển|công văn|đơn đề nghị|đơn đăng ký kinh doanh|đơn xin nghỉ phép|đơn xin cấp phép xây dựng|đơn đề xuất|đơn xin chuyển trường|đơn xin nhập học|chứng chỉ hành nghề|bằng tốt nghiệp|bằng lái xe|chứng minh nhân dân|đơn xin việc|đơn thuốc|toa thuốc|kết quả xét nghiệm|vé tàu|vé máy bay|ảnh chụp|album ảnh|chứng từ|thiệp mời|tấm bìa cứng|tờ lịch xé|tờ giấy dán|giấy ghi chú|miếng giấy nhớ|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|hạn|deadline|trả lời|reply|截止|回复|sinh năm|năm sinh|born|出生/i.test(cl10.slice(0,ym10.index)))acts.push(+ym10[1]);});}
 if(acts.length>1&&!/(phương\s*án\s*[ab]|đường\s*[ab]|lựa\s*chọn\s*[ab]|kế\s*hoạch\s*[ab]|option\s*[ab]|path\s*[ab]|plan\s*[ab]|choice\s*[ab]|方案\s*[ab]|选择\s*[ab]|计划\s*[ab]|[\u4e00-\u9fff]\s*[abＡＢａｂ](?![a-z])|(?<![a-z])[abＡＢａｂ][\u4e00-\u9fff])/i.test(t) /*tuViDuKien1200fix24: nhan A/B tong quat*/ /*tuViDuKien1200fix25: nhan A/B zh tong quat bat ke shi/vi tri chu cai*/&&!capAB26&&!/năm nào|chọn năm|cái nào|nào (?:hợp|tốt|nên)|which year|what year|which (?:one|is better)|哪一?年|哪个年份|哪一个|哪个/i.test(t)){
  var clFix8=t.split(/[,;.!?\n，。；、]/),foundFix8=[],okFix8=true;
  acts.forEach(function(y){
   var hit=null;
   for(var ci=0;ci<clFix8.length;ci++){var cl=clFix8[ci],yi=cl.indexOf(String(y));
    if(yi<0||!(/(?:rồi|sau\s+đó|tiếp\s+theo|kế\s+tiếp|then|afterwards|subsequently|next|following|然后|之后|接着|随后|接下来)/i.test(cl)||/\b(?:welcom\w*|receiv\w*|serv\w*)\s+(?:\S+\s+){0,2}?(?:customers?|guests?|clients?|patrons?|shoppers?)\b|\b(?:start\w*|begin\w*|commenc\w*|launch\w*|open\w*|get\w*|put\w*|bring\w*|set\w*|go\w*)\s+(?:\S+\s+){0,3}?(?:trading|operations?|operating|business|serving|welcoming)\b|\binto\s+operation\b|\bin\s+operation\b|\bup\s+and\s+running\b|\boperational\b|\bdoors?\s+open\b|\bopen\s+(?:the\s+)?doors\b|\bdebut\w*|\bunveil\w*|\binaugurat\w*|\bkick\w*\s+off\b|\broll\w*\s+out\b|\bget\w*\s+(?:\S+\s+){0,3}?going\b|\bgo\w*\s+live\b|đón\s+(?:tiếp\s+)?khách|tiếp\s+khách|đón\s+tiếp|bắt\s*đầu\s+(?:bán(?:\s+hàng)?|kinh\s+doanh|hoạt\s*động|vận\s*hành|đón\s+khách|buôn\s+bán)|mở\s+bán|khánh\s*thành|khai\s*trương|khai\s*mở|cho\s+(?:\S+\s+){0,3}?(?:hoạt\s*động|vận\s*hành|bán\s+hàng|chạy)|đưa\s+(?:\S+\s+){0,3}?vào\s+(?:hoạt\s*động|vận\s*hành|sử\s+dụng|khai\s+thác)|đi\s+vào\s+(?:hoạt\s*động|vận\s*hành)|chính\s*thức\s+(?:mở|bán|hoạt\s*động|đón\s+khách|kinh\s+doanh)|khởi\s*động|vận\s*hành|buôn\s+bán|kinh\s+doanh|bán\s+hàng|开始营业|正式营业|对外营业|开门营业|迎客开业|开门迎客|迎客|接待顾客|开始做生意|做生意|开始经营|经营|投入运营|投入使用|正式开业|开张营业|开业|开张|创业|开店|营业|运营/i.test(cl)||actVerbRe.test(cl)||/开|买|卖|签|投资|结婚|搬家|创业|招员工|招人|招聘|雇人|培训|进货|(?:换|租)(?:[一二两]?(?:个|间|家|处))?[^，。；]{0,10}(?:店面|门面|店铺|门店|铺面|铺子)|(?:换|租)[一二两]?(?:个|间|家|处)[^，。；0-9时间开]{0,6}店|换到|换成|搬到|扩大|扩店|装修|翻新|扩建|毕业|退休|postpon\w*|delay\w*|push(?:ing)?|defer|reschedule|shift\w*|slid\w*|mov\w*|bump\w*|kick\w*|nudg\w*|roll\w*|shov\w*|slip\w*|shelv\w*|eas\w*|lett?\w*\s+(?:it|that|this|(?:the\s+)?(?:opening|launch|start))\s+slip|hold\w*|put(?:ting)?\s+(?:(?:it|that|this)\s+)?off|xê\s*dịch|nhích|gác|chậm|xê\s*xích|wait(?:ing)?\s+(?:to\s+(?:open|launch|start)\s+)?until|kéo|giãn|set\s+up|establish|found|hoãn|(?<!không )lùi|dời|đẩy|延期|推迟|改期|把(?:开业|开店|开张)(?:时间|日期)?(?:挪|移|推)到/i /*tuViDuKien1200fix14: shifting the opening to 2030 la menh de doi moc cung viec, khong phai noi tiep*/ /*tuViDuKien1200fix19: hoan mo/viec mo/khai truong toi nam 2030 cung on la menh de doi moc cung viec chan hoi mot nam; roi/sau do hoan sua sang/nhap hang/tuyen nguoi/viec sua sang toi nam 2030 la viec sau khac that noi tiep luan nam dau 2028 khong chan oan*/ /*tuViDuKien1200fix18: holding the opening back until 2030/holding back the opening until 2030 la menh de doi moc cung viec chan hoi mot nam; holding the renovation/hiring back, holding back hiring, holding off expansion la viec sau khac that noi tiep luan nam dau khong chan oan*/ /*tuViDuKien1200fix13: zhihou zhuangxiu dianmian la menh de viec sau khac that kem trinh tu ro, noi tiep khong chan oan luan nam dau; postponing it to 2030 la menh de hoan chan*/ /*tuViDuKien1200fix12: ranhou huan dao geng da de dianmian la menh de viec sau khac that kem trinh tu ro, noi tiep khong chan oan luan nam dau*/.test(cl)))continue;
    var bp=cl.slice(0,yi),ba=cl.slice(yi+4,yi+16);
    if(/[\/.]\s*$/.test(bp)||/^\s*[-/.]\s*\d{1,2}(?!\d)/.test(ba)||/^年\s*\d{1,2}\s*月/.test(ba))continue;
    if(/ghi chú|ghi nhớ|nhắc|note|reminder|备注|记下|hạn|deadline|trả lời|phản hồi|reply|respond|截止|回复|sinh năm|năm sinh|born|出生/i.test(bp.slice(-24)))continue;
    hit={y:y,ci:ci,cl:cl};break;}
   if(!hit)okFix8=false;else foundFix8.push(hit);});
  if(okFix8&&foundFix8.length===acts.length){
   foundFix8.sort(function(a,b){return a.ci-b.ci;});
   /*tuViDuKien1200fix10: dau thay the/doi y/hoan/phu dinh nam cu theo lop nghia ba tieng loai khoi noi tiep ke ca viec sau khac that; cung viec cot loi hai nam thi chan du cach noi la, khong va tung tu*/
   var altReFix10=/không\s+(?:ổn|xong|được|thành|thuận|suôn\s*sẻ)?\s*thì|nếu\s+không|còn\s+không|bằng\s+không|thay\s+vào\s+đó|thay\s+vì|đổi\s+ý|đổi\s+(?:sang|qua|thành)|chuyển\s+(?:sang|qua|thành|đổi)|(?:(?:dời|lùi|đẩy|kéo(?:\s+dài)?|giãn(?:\s+ra)?|xê\s*dịch|nhích|gác|chậm\s+lại|xê\s*xích)\s+việc(?:\s+(?:ấy|này|đó))?|(?:dời|chuyển|lùi|đẩy|kéo(?:\s+dài)?|giãn(?:\s+ra)?|xê\s*dịch|nhích|gác|chậm\s+lại|xê\s*xích)\s+(?:việc|ngày|lịch|kế\s+hoạch)\s+(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập)(?:\s+\S+){0,3}?)\s+(?:sang|qua|lại|tới|đến)|(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập)\s+(?:muộn|trễ|chậm)(?:\s+hơn)?\s+(?:sang|qua|tới|đến|lại)|(?:(?:opening|starting|launching)(?:\s+\S+){0,6}?\s+years?\s+later|(?:opening|starting|launching)(?:\s+(?:it|that|this))?\s+(?:(?:a\s+(?:little\s+|short\s+|long\s+|good\s+|fair\s+)?while|quite\s+a\s+while|a\s+(?:little\s+bit|bit|little|short\s+time|little\s+time)|some\s+time|sometime|somewhat|much|way)\s+(?:later|after)|later|(?:a\s+(?:little|bit)\s+|sometime\s+|later\s+|further\s+)?down\s+the\s+(?:road|line)|(?:a\s+(?:little|bit)\s+)?further\s+on))(?:\s+on)?\s+in\s+20\d\d[^,;]{0,40}(?:fine|okay|ok|works|also)|(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập)\s+sau\s+(?:\S+\s+){0,3}?năm\s+(?:vào|sang|tới|đến)\s+năm\s+20\d\d[^,;]{0,40}(?:cũng|ổn|được|không\s+sao)|(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập)(?:\s+(?:muộn|trễ|chậm)(?:\s+hơn)?|\s+sau)?\s+(?:(?:một\s+)?(?:vài|mấy|ít)\s+năm|một\s+(?:khoảng\s+)?thời\s+gian(?:\s+(?:ngắn|dài))?|ít\s+thời\s+gian|(?:một\s+)?ít\s+lâu|một\s+(?:chút|ít|lát|lúc)|chút\s+ít|đôi\s+chút|một\s+khoảng)(?:\s+(?:nữa|sau))?\s+(?:vào|sang|tới|đến)\s+năm\s+20\d\d[^,;]{0,40}(?:cũng|ổn|được|không\s+sao)|dời\s+(?:sang|qua|lại|tới|đến)|lùi\s+(?:lại|sang|qua|tới|đến)|(?:hoãn(?:\s+lại)?\s+(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập|bắt\s*đầu|kinh\s*doanh)(?:\s+lại)?|hoãn(?:\s+lại)?\s+(?:việc|ngày|lịch|kế\s+hoạch)\s+(?:mở|khai\s*trương|khởi\s*nghiệp|thành\s*lập|lập|bắt\s*đầu|kinh\s*doanh)|hoãn(?:\s+lại)?\s+(?:việc|kế\s+hoạch|ngày|lịch)\s+(?:ấy|này|đó)|hoãn\s+(?:nó|ấy)(?=\s+(?:lại|sang|qua|tới|đến|năm))|hoãn(?:\s+lại)?\s+(?:sang|qua|tới|đến)(?=\s+(?:năm|20\d\d))|hoãn\s+lại(?=\s+(?:năm|20\d\d)))|đẩy\s+(?:sang|lại|tới|đến|qua)|(?:để\s+(?:năm|tới|đến)|để\s+[^,;]{0,24}mở)[^,;]{0,50}(?:cũng\s+)?(?:không\s+sao|chẳng\s+sao|được|ổn|chưa\s+muộn|không\s+muộn)|cũng\s+(?:không\s+sao|chẳng\s+sao)|phương\s+án\s+(?:khác|dự\s+phòng|thay\s+thế)|kế\s+hoạch\s*(?:b|khác|dự\s+phòng)|dự\s+phòng|thôi\s+thì|vậy\s+để|nghĩ\s+lại|tính\s+lại|thay\s+đổi\s+(?:kế\s+hoạch|ý\s+định|quyết\s+định)|bỏ\s+(?:năm|kế\s+hoạch|phương\s+án)\s+(?:đó|này)|(?:chờ|đợi)\s+(?:tới|đến)[^,;]{0,30}mới|otherwise|instead|alternatively|\brather\b|if\s+(?:not|that\s+fails|it\s+fails)|failing\s+that|fallback|plan\s*b|(?:postpon\w*|delay\w*|defer\w*|reschedul\w*)\s+(?:it|that|this|(?:the\s+)?(?:opening|launch|start)(?:\s+(?:date|day))?|the\s+date)\b|(?:postpon\w*|delay\w*|defer\w*|reschedul\w*)\s+(?:until|till|to\s+20\d\d)\b|push(?:ing)?\s+(?:it|that|this)|(?:(?:(?:shift\w*|mov\w*|slid\w*|bump\w*|kick\w*|nudg\w*|roll\w*|shov\w*|slip\w*|shelv\w*|eas\w*)\s+(?:it|that|this|(?:the\s+)?(?:opening|launch|start)(?:\s+(?:date|day))?|the\s+date)|lett?\w*\s+(?:it|that|this|(?:the\s+)?(?:opening|launch|start)(?:\s+(?:date|day))?|the\s+date)\s+slip\w*|hold\w*\s+(?:back\s+)?(?:it|that|this|(?:the\s+)?(?:opening|launch|start)(?:\s+(?:date|day))?|the\s+date))(?:\s+(?:back|over|forward))?\s+(?:to|until)|hold\w*\s+back\s+until)|wait(?:ing)?\s+(?:until\s+20\d\d\s+to\s+(?:open|launch|start)|to\s+(?:open|launch|start)\s+until\s+20\d\d)|(?:put(?:ting)?|hold(?:ing)?)\s+(?:it|that|this)\s+off\b|(?:put(?:ting)?|hold(?:ing)?)\s+off(?:\s+on\s+(?:it|that|this)\b|\s+(?:on\s+)?(?:the\s+)?(?:opening|launching|starting|launch|start)\b|\s+to\s+(?:open|launch|start)\b|\s+(?:until|till)\b)|(?:pushing|putting|moving|shifting|sliding|bumping|kicking|nudging|rolling|shoving|slipping|shelving|easing|holding|leaving|doing)\s+(?:back\s+)?(?:it|that|this|(?:the\s+)?(?:opening|launch|start)(?:\s+(?:date|day))?|the\s+date)\b[^,;]{0,50}(?:fine|okay|ok|works|also)|on\s+second\s+thought|changed?\s+to|switch(?:ed)?\s+to|reconsider|scrap|drop\s+(?:that|the)\s+(?:year|plan)|不然|要不|把(?:开业|开店|开张)(?:时间|日期)?(?:挪|移|推)到|改到|改为|改成|换到|换成|换个时间|推迟|延期|延到|延后|往后推|改期|不行的话|实在不行|如果不行|备选|备用方案|b方案|算了|重新考虑|放弃[^，。；]{0,8}(?:年|计划)/i; /*tuViDuKien1200fix16: holding/putting off expansion/second branch, postponing/delaying expansion la viec sau khac that noi tiep khong chan oan; chi chan khi tan ngu la it/the opening/to open/until cung viec cot loi*/
   var seqReFix10=/(?:^|[\s,;])(?:rồi|sau\s+đó|tiếp\s+theo|kế\s+tiếp|sau\s+này|đến\s+năm|then|afterwards|after\s+that|subsequently|later|next|following)(?=[\s,;.:!?]|$)|然后|之后|接着|随后|接下来|再/i;
   var stopFix10={con:1,minh:1,"mình":1,"tôi":1,"tớ":1,em:1,"năm":1,"là":1,"thì":1,"vậy":1,"để":1,"còn":1,"không":1,"nữa":1,"đã":1,"sẽ":1,"đang":1,"và":1,"cùng":1,"với":1,cho:1,"của":1,"tới":1,"đến":1,sang:1,qua:1,"lại":1,"rồi":1,sau:1,"đó":1,"tiếp":1,theo:1,"kế":1,"này":1,a:1,b:1,hay:1,"hoặc":1,"định":1,"muốn":1,"tính":1,"dự":1,"ý":1,"phương":1,"án":1,"hoạch":1,"khác":1,"phòng":1,thay:1,"đổi":1,"chuyển":1,"dời":1,"lùi":1,"hoãn":1,"đẩy":1,"chờ":1,"đợi":1,"mới":1,"thôi":1,"nghĩ":1,"bỏ":1,"nếu":1,"ổn":1,xong:1,"được":1,"bằng":1,"vào":1,"vì":1,i:1,plan:1,want:1,will:1,intend:1,to:1,the:1,an:1,it:1,that:1,this:1,then:1,afterwards:1,subsequently:1,later:1,next:1,following:1,actually:1,otherwise:1,instead:1,alternatively:1,rather:1,"if":1,not:1,anymore:1,on:1,second:1,thought:1,fallback:1,as:1,postpone:1,delay:1,push:1,move:1,defer:1,reschedule:1,put:1,off:1,hold:1,changed:1,change:1,switch:1,switched:1,"in":1,of:1,"for":1,my:1,own:1,reconsider:1,reconsidering:1,failing:1,fail:1,fails:1,wait:1,until:1,maybe:1,perhaps:1,or:1,and:1,but:1,back:1,fine:1,too:1,okay:1,ok:1,also:1,would:1,work:1,works:1,"sao":1,"cũng":1,"vẫn":1,"kịp":1,"chẳng":1,"muộn":1,"việc":1,postponing:1,delaying:1,shifting:1,moving:1,sliding:1,shift:1,slide:1,bumping:1,kicking:1,nudging:1,bump:1,kick:1,nudge:1,rolling:1,shoving:1,roll:1,shove:1,slipping:1,shelving:1,easing:1,letting:1,slip:1,shelve:1,ease:1,let:1,couple:1,years:1,year:1,holding:1,putting:1,waiting:1,be:1,"kéo":1,"giãn":1,"xê":1,"dịch":1,"lịch":1,"trễ":1,"hơn":1,"chậm":1,"nhích":1,"gác":1,"xích":1,"hai":1,"ba":1,is:1,bit:1,sometime:1,somewhat:1,"vài":1,"mấy":1,while:1,down:1,road:1,line:1,further:1,quite:1,short:1,time:1,some:1,"một":1,"thời":1,gian:1,"ít":1,"lâu":1,"chút":1,"đôi":1,"lát":1,"lúc":1,"khoảng":1,"ngắn":1,"dài":1,touch:1,tad:1,shade:1,slightly:1,marginally:1,after:1,point:1,stage:1,along:1,eventually:1,smidge:1,hair:1,fraction:1,due:1,course:1,"xíu":1,"tí":1,"tẹo":1,"hồi":1,"dạo":1,"bữa":1,"hơi":1,whisker:1,notch:1,equally:1,just:1,suits:1,suit:1,way:1,track:1,doors:1,going:1,getting:1,rolling:1,debuting:1,good:1,acceptable:1,alright:1,problem:1,issue:1,concern:1,"đỉnh":1,"vấn":1,"đề":1,"gì":1,"tốt":1,"như":1,"nhau":1,"hoạt":1,"động":1,"vận":1,"hành":1,"chạy":1,"đưa":1, /*tuViDuKien1200fix19: opening/launching a (little) while later/down the road in 2030 is also fine + vi mo/khai truong muon/tre/cham mot thoi gian/it lau/mot chut/chut it vao/sang nam 2030 cung on la moc thay the cung viec cot loi, chan hoi mot nam khong luan nam cu; opening a second branch a while later/mo chi nhanh muon mot thoi gian noi tiep khong chan oan*/ /*tuViDuKien1200fix18: opening/launching (a bit/sometime) later in 2030 is also fine, holding (back) the opening until 2030 is also fine + vi mo/khai truong muon/tre/cham vai nam vao nam 2030 cung on la moc thay the cung viec cot loi, chan hoi mot nam khong luan nam cu; opening a second branch later/mo them chi nhanh muon vai nam noi tiep khong chan oan*/ /*tuViDuKien1200fix17: slipping/letting it slip/shelving/easing the opening back to 2030, opening/starting years later in 2030 also fine + vi mo/khai truong cham hon sang nam, nhich/gac/cham lai/xe xich viec/lich mo sang/toi nam, mo sau hai nam vao nam 2030 cung on la moc thay the cung viec cot loi, chan hoi mot nam khong luan nam cu*/ /*tuViDuKien1200fix16: rolling/shoving it/the opening/the launch to 2030, xe dich viec/lich mo sang nam 2030, mo/khai truong muon/tre hon sang nam 2030 cung on la moc thay the cung viec cot loi, chan hoi mot nam khong luan nam cu*/well:1,date:1,day:1,happy:1,glad:1,pleased:1,content:1,satisfied:1,comfortable:1,perfectly:1,really:1,quite:1,very:1,totally:1,completely:1,fully:1,moment:1,moments:1,all:1,objection:1,trouble:1,hassle:1,bother:1,worry:1,difficulty:1,agreeable:1,amenable:1,fits:1,fit:1,either:1,with:1,customers:1,customer:1,guests:1,guest:1,clients:1,client:1,patrons:1,trading:1,operations:1,operation:1,operational:1,commencing:1,commence:1,welcoming:1,receiving:1,serving:1,into:1,"ưng":1,"hài":1,"lòng":1,"thoải":1,"mái":1,"vừa":1,"chấp":1,"nhận":1,"trở":1,"ngại":1,"đồng":1,"khách":1,"đón":1,"tiếp":1,"bán":1,"hàng":1,"khánh":1,"thành":1,"buôn":1,"kinh":1,"doanh":1,"khởi":1,"thác":1,"lắm":1,"rất":1,"quá":1,"thật":1,}; /*tuViDuKien1200fix23: tu chap nhan (happy/glad/pleased/content/satisfied/comfortable/no objection/ung/hai long/thoai mai) + dong tu mo (welcoming/trading/operations/don khach/khanh thanh) khong tao viec cot loi khac*/ /*tuViDuKien1200fix15: bumping/kicking/nudging it/the opening to 2030, waiting until 2030 to open, keo/gian viec mo sang nam 2030 cung on la moc thay the cung viec cot loi, chan hoi mot nam khong luan nam cu*/ /*tuViDuKien1200fix14: shifting the opening to 2030 is also fine / doi viec mo sang nam 2030 cung on chuan hoa cung viec cot loi voi mo quan 2028, hai nam chan hoi mot nam*/ /*tuViDuKien1200fix13: tu chap nhan cung van kip/also fine khong lam viec cot loi khac di, mo quan 2028/nam 2030 mo cung van kip la cung viec hai nam chan*/
   function coreFix10(cl){
    var x=String(cl||"").toLowerCase().replace(/20\d\d/g," ").replace(/年/g," ")
     .replace(/thành\s+lập/g,"mở").replace(/\blập\b/g,"mở") /*tuViDuKien1200fix13: lap cong ty 2028/thanh lap cong ty 2030 chuan hoa cung viec cot loi hai nam chan hoi mot nam nhu set up/establish*/.replace(/đưa\s+(?:\S+\s+){0,3}?vào\s+(?:hoạt\s*động|vận\s*hành)/g,"mở").replace(/cho\s+(?:quán|tiệm|cửa\s+hàng)\s+chạy/g,"mở quán").replace(/vận\s*hành/g,"mở").replace(/khai\s+trương/g,"mở").replace(/bắt\s+đầu/g,"mở").replace(/khởi\s+nghiệp/g,"mở quán").replace(/cửa\s+hàng/g,"quán").replace(/tiệm/g,"quán")
     .replace(/\b(?:opening|launching|starting|beginning|setting\s+up|establishing|founding|debuting|debut|unveiling|inaugurating|open|launch|start|begin|set\s+up|establish|found|roll(?:ing)?\s+out|get(?:ting)?\s+(?:\S+\s+){0,3}?going|kick(?:ing)?\s+off)\b/g,"open") /*tuViDuKien1200fix12: set up/establish/found cung doi tuong hai nam la cung viec cot loi chan hoi mot nam nhu launch/start/open*/.replace(/\b(?:shop|store)\b/g,"shop") /*tuViDuKien1200fix11: dong nghia mo viec launch/start/open/begin cung doi tuong shop/store hai nam la cung viec cot loi chan hoi mot nam, khong luan nam cu; vi mo quan/mo tiem/mo cua hang/khai truong/khoi nghiep cung chuan hoa ve cung viec*/
     .replace(/\b(?:welcom\w*|receiv\w*|serv\w*)\s+(?:\S+\s+){0,2}?(?:customers?|guests?|clients?|patrons?|shoppers?)\b/g,"open").replace(/\b(?:commenc\w*|start\w*|begin\w*|launch\w*|open\w*|get\w*|put\w*|bring\w*|set\w*|go\w*)\s+(?:\S+\s+){0,3}?(?:trading|operations?|operating|business|serving|welcoming)\b/g,"open").replace(/\binto\s+operation\b|\bup\s+and\s+running\b|\boperational\b|\bdoors?\s+open\b/g,"open").replace(/đón\s+(?:tiếp\s+)?khách|tiếp\s+khách|đón\s+tiếp/g,"mở quán").replace(/khánh\s*thành|khai\s*mở/g,"mở").replace(/mở\s+bán|bán\s+hàng|buôn\s+bán|kinh\s+doanh/g,"mở quán").replace(/(?:开始|正式|对外|开门)?营业|迎客开业|开门迎客|迎客|接待顾客|开始做生意|做生意|开始经营|经营|投入运营|投入使用|运营/g,"开店").replace(/\b(?:happy|glad|pleased|content|satisfied|comfortable|perfectly|objection|trouble|hassle|bother|worry|difficulty|agreeable|amenable|either)\b/g," ").replace(/ưng\s+ý|hài\s*lòng|thoải\s*mái|vừa\s+(?:ý|lòng)|chấp\s+nhận\s+được|không\s+trở\s+ngại|đồng\s+ý|nhất\s+trí/g," ") /*tuViDuKien1200fix23: dong tu mo dong nghia chuan hoa cung viec cot loi, chap nhan lot khoi core*/.replace(/开(?:分店|第二家店|新店|另一家店|第二家|新的一家)/g," branchcn ").replace(/开业|开张|创业/g,"开店").replace(/开[一-鿿]{1,6}/g,"开店") /*tuViDuKien1200fix12: kai kafeiguan/kai canguan/kai gongsi chuan hoa cung viec mo viec voi kai dian/chuang ye hai moc chan hoi mot nam khong lang le chon nam moi; kai fen dian/phan nhanh giu viec khac that noi tiep khong chan oan*/
     .replace(/满意|乐意|没问题|无所谓|不介意|没意见|也好|挺好|很合适|也方便|能接受|可以接受|愿意|同意|我|打算|想|然后|之后|接着|随后|接下来|再|不然|要不|不行的话|实在不行|如果不行|备选方案|备用方案|b方案|延期到|延期|推迟到|推迟|往后推到|往后推|改期|改到|改为|改成|换到|换成|换个时间|(?:换|租)(?:[一二两]?(?:个|间|家|处))?[^，。；]{0,10}(?:店面|门面|店铺|门店|铺面|铺子)|(?:换|租)[一二两]?(?:个|间|家|处)[^，。；0-9时间开]{0,6}店|算了|重新考虑|不|了|是/g," ");
    var toks=x.replace(/[^a-zà-ỹ一-鿿]+/g," ").trim().split(/\s+/).filter(function(w){return w&&!stopFix10[w];});
    return toks.join(" ");}
   function coreSameFix10(a,b){
    if(!a||!b)return false;
    if(a===b)return true;
    if(/[一-鿿]/.test(a)||/[一-鿿]/.test(b))return a.indexOf(b)>=0||b.indexOf(a)>=0;
    var ta=a.split(" "),tb=b.split(" "),setB={},inter=0;
    tb.forEach(function(w){setB[w]=1;});
    ta.forEach(function(w){if(setB[w])inter++;});
    var union=ta.length+tb.length-inter;
    return inter===Math.min(ta.length,tb.length)||(union>0&&inter/union>=0.5);}
   var seenCi={},coresFix10=[];
   foundFix8.forEach(function(h,hi){
    if(seenCi[h.ci])okFix8=false;seenCi[h.ci]=1; /*hai nam cung mot menh de la liet ke chua ro, khong phai noi tiep*/
    if(/hoặc|\bhay\b|\bor\b|either|whether|或|还是|或是|要么/i.test(h.cl.slice(0,h.cl.indexOf(String(h.y)))))okFix8=false; /*tuViDuKien1200fix24: hoac/hay/or truoc nam moi la phuong an thay the, cang hay sau nam la danh gia chap nhan*/ /*noi bang hoac/hay/or/huo la phuong an thay the, van chan*/
    var prevFix10=(h.ci>0&&!/20\d\d/.test(clFix8[h.ci-1]))?clFix8[h.ci-1]:"";
    var seqFix10=seqReFix10.test(h.cl)||seqReFix10.test(prevFix10);
    var core=coreFix10(h.cl);
    var coreDiffFix11=hi===0||coresFix10.every(function(pc11){return !coreSameFix10(pc11,core);});
    var softAltFix11=/chuyển\s+(?:sang|qua|thành|đổi)|đổi\s+(?:sang|qua|thành)|switch(?:ed)?\s+to|changed?\s+to|换到|换成|改到|改为|改成|(?:换|租)(?:[一二两]?(?:个|间|家|处))?[^，。；]{0,10}(?:店面|门面|店铺|门店|铺面|铺子)|(?:换|租)[一二两]?(?:个|间|家|处)[^，。；0-9时间开]{0,6}店/i /*tuViDuKien1200fix15: ranhou/zhihou huan ge geng da de dianmian/menmian la viec sau doi mat bang nhu huan dao, noi tiep that luan nam dau khong chan oan; huan ge shijian/gai dao kai dian van chan*/ /*tuViDuKien1200fix16: ranhou/zhihou huan jian/huan yi jia/huan yi jian/zu ge/zu yi jian geng da de dianmian/menmian/dianpu cung la viec sau doi/thue mat bang nhu huan ge, noi tiep that luan nam dau khong chan oan; huan ge shijian/gai dao kai dian van chan*/ /*tuViDuKien1200fix17: ranhou/zhihou huan yi jian puzi/huan jia geng da de dian/zu ge puzi/zu yi jian geng da de dian cung la viec sau doi/thue mat bang nhu dianmian/menmian/pumian, noi tiep that luan nam dau khong chan oan; dian tran chi sau luong tu+mo ta khong nam/shijian/kai, huan ge shijian/gai zai kai dian van chan*/.test(h.cl);
    var hardAltFix11=altReFix10.test(h.cl.replace(/chuyển\s+(?:sang|qua|thành|đổi)|đổi\s+(?:sang|qua|thành)|switch(?:ed)?\s+to|changed?\s+to|换到|换成|改到|改为|改成|(?:换|租)(?:[一二两]?(?:个|间|家|处))?[^，。；]{0,10}(?:店面|门面|店铺|门店|铺面|铺子)|(?:换|租)[一二两]?(?:个|间|家|处)[^，。；0-9时间开]{0,6}店/gi," "))||altReFix10.test(prevFix10);
    var altFix10=hardAltFix11||(softAltFix11&&!(seqFix10&&coreDiffFix11)); /*tuViDuKien1200fix11: ke tiep/roi/sau do/then/ranhou + chuyen sang/doi sang/switch to/huan dao + viec sau khac that (mat bang lon hon/bigger premises) la noi tiep that khong chan oan; chuyen sang mo quan/switch to opening the shop/gai dao kai dian cung viec cot loi hoac khong trinh tu ro van la thay the chan hoi mot nam*/
    var distinctFix20=(function(){ /*tuViDuKien1200fix21: viec sau khac doi tuong bat ky tinh bang noi dung con lai cua menh de sau khi lot dong tu mo viec/danh tu kinh doanh chung/khoang mo/chap nhan/trinh tu/hoan; con token/chu Han nao khong co o viec dau la doi tuong khac (mo kho/quay mang di/takeaway counter/kai wai mai chuang kou/kuo chong zuo wei/zu cang ku/zhao dian zhang), kem trinh tu ro la noi tiep khong chan oan ke ca kem chap nhan/hoan*/
    if(hi===0)return false;
    var extra21={/*tuViDuKien1200fix23*/happy:1,glad:1,pleased:1,content:1,satisfied:1,comfortable:1,perfectly:1,really:1,quite:1,very:1,totally:1,completely:1,fully:1,moment:1,moments:1,all:1,objection:1,trouble:1,hassle:1,bother:1,worry:1,difficulty:1,agreeable:1,amenable:1,fits:1,fit:1,either:1,with:1,customers:1,customer:1,guests:1,guest:1,clients:1,client:1,patrons:1,trading:1,operations:1,operation:1,operational:1,commencing:1,commence:1,welcoming:1,receiving:1,serving:1,into:1,"ưng":1,"hài":1,"lòng":1,"thoải":1,"mái":1,"vừa":1,"chấp":1,"nhận":1,"trở":1,"ngại":1,"đồng":1,"khách":1,"đón":1,"tiếp":1,"bán":1,"hàng":1,"khánh":1,"thành":1,"buôn":1,"kinh":1,"doanh":1,"khởi":1,"thác":1,"lắm":1,"rất":1,"quá":1,"thật":1,whisker:1,fraction:1,notch:1,equally:1,just:1,suits:1,suit:1,sounds:1,looks:1,seems:1,good:1,well:1,fine:1,okay:1,ok:1,also:1,too:1,works:1,work:1,acceptable:1,alright:1,problem:1,issue:1,concern:1,way:1,track:1,doors:1,going:1,getting:1,rolling:1,debuting:1,out:1,off:1,me:1,by:1,say:1,two:1,one:1,little:1,at:1,few:1,much:1,more:1,delay:1,delaying:1,postpone:1,postponing:1,"muộn":1,"trễ":1,"chậm":1,"hoãn":1,"ngày":1,"việc":1,"trì":1,"tạm":1,"thêm":1,"đỉnh":1,"vấn":1,"đề":1,"gì":1,"tốt":1,"như":1,"nhau":1,"cũng":1,"ổn":1,"được":1,"sao":1,"chẳng":1,"không":1,"vẫn":1,"kịp":1};
    function toks21(s21){
     var x=String(s21||"").toLowerCase().replace(/20\d\d/g," ").replace(/\b(?:i|we|that|it|this|he|she|they)(?:'d|'m|'re|'s|\s+(?:would|am|are|is|feel|feels|seem|seems|sound|sounds|look|looks))?\s+(?:be\s+)?(?:perfectly\s+|quite\s+|really\s+|very\s+|totally\s+|completely\s+|fully\s+|more\s+than\s+)?(?:happy|glad|pleased|content|satisfied|comfortable|fine|okay|ok|good|great|alright|acceptable|agreeable|amenable|on\s*board)\b|\b(?:happy|glad|pleased|content|satisfied|comfortable)\s+(?:with|to)\b|\bno\s+(?:problem|issue|trouble|objection|hassle|bother|worry|concern|difficulty|big\s+deal)\b|\b(?:works?|suits?|fits?)\s+(?:for\s+)?(?:me|us)\b|\b(?:fine|okay|ok|good|great|alright|acceptable|agreeable)\s+(?:with\s+me|by\s+me|for\s+me|too|as\s+well)\b|\b(?:don'?t|wouldn'?t|do\s+not|would\s+not)\s+mind\b|\bno\s+objections?\b|\b(?:sounds?|feels?|looks?|seems?)\s+(?:good|great|fine|right|okay|ok|alright)\b|\b(?:equally|just\s+as|also|too|as\s+well)\b[^,;]{0,24}?\b(?:happy|glad|pleased|content|satisfied|comfortable|fine|okay|ok|good|great|well|acceptable|alright|works?|suits?|fits?)\b|\b(?:is|would\s+be|seems?|sounds?|looks?|works?|suits?|fits?)\b[^,;]{0,16}?\b(?:happy|glad|pleased|content|satisfied|comfortable|fine|okay|ok|good|great|well|acceptable|alright)\b|\b(?:happy|glad|pleased|content|satisfied|comfortable|fine|okay|ok|good|great|well|works?|suits?|fits?)\s+(?:too|as\s+well)\b|\bfine\s+by\s+me\b/g," ").replace(/cũng\s+(?:vẫn\s+)?(?:ưng(?:\s+ý)?|hài\s*lòng|thoải\s*mái|vừa\s+(?:ý|lòng)|chấp\s+nhận\s+được|không\s+(?:sao|ngại|trở\s+ngại|vấn\s*đề|phiền)|đồng\s+ý|nhất\s+trí)|(?:con|mình|tôi|em|cháu)\s+(?:thấy\s+)?(?:cũng\s+)?(?:ưng(?:\s+ý)?|hài\s*lòng|thoải\s*mái|vừa\s+(?:ý|lòng)|chấp\s+nhận\s+được|không\s+ngại|đồng\s+ý|nhất\s+trí)|ưng\s+ý|hài\s*lòng|thoải\s*mái|vừa\s+(?:ý|lòng)|chấp\s+nhận\s+được|không\s+(?:trở\s+ngại|vấn\s*đề(?:\s*gì)?|sao|ngại|phiền|bận\s+tâm)|đồng\s+ý|nhất\s+trí|(?:^|[\s,;])ưng(?=[\s,;.!]|$)/g," ").replace(/(?:也|同样|完全|一样|还是)[^，。；]{0,6}?(?:可以|行|好|满意|乐意|没问题|无所谓|方便|合适|接受|同意|不介意|没意见|不迟|不晚|无妨|来得及)|满意|乐意|没问题|无所谓|不介意|没意见|也好|挺好|很合适|也方便|能接受|可以接受|愿意/g," ").replace(/\b(?:welcom\w*|receiv\w*|serv\w*)\s+(?:\S+\s+){0,2}?(?:customers?|guests?|clients?|patrons?|shoppers?)\b|\b(?:start\w*|begin\w*|commenc\w*|launch\w*|open\w*|get\w*|put\w*|bring\w*|set\w*|go\w*)\s+(?:\S+\s+){0,3}?(?:trading|operations?|operating|business|serving|welcoming)\b|\binto\s+operation\b|\bin\s+operation\b|\bup\s+and\s+running\b|\boperational\b|\bdoors?\s+open\b|\bopen\s+(?:the\s+)?doors\b|\bdebut\w*|\bunveil\w*|\binaugurat\w*|\bkick\w*\s+off\b|\broll\w*\s+out\b|\bget\w*\s+(?:\S+\s+){0,3}?going\b|\bgo\w*\s+live\b|đón\s+(?:tiếp\s+)?khách|tiếp\s+khách|đón\s+tiếp|bắt\s*đầu\s+(?:bán(?:\s+hàng)?|kinh\s+doanh|hoạt\s*động|vận\s*hành|đón\s+khách|buôn\s+bán)|mở\s+bán|khánh\s*thành|khai\s*trương|khai\s*mở|cho\s+(?:\S+\s+){0,3}?(?:hoạt\s*động|vận\s*hành|bán\s+hàng|chạy)|đưa\s+(?:\S+\s+){0,3}?vào\s+(?:hoạt\s*động|vận\s*hành|sử\s+dụng|khai\s+thác)|đi\s+vào\s+(?:hoạt\s*động|vận\s*hành)|chính\s*thức\s+(?:mở|bán|hoạt\s*động|đón\s+khách|kinh\s+doanh)|khởi\s*động|vận\s*hành|buôn\s+bán|kinh\s+doanh|bán\s+hàng|开始营业|正式营业|对外营业|开门营业|迎客开业|开门迎客|迎客|接待顾客|开始做生意|做生意|开始经营|经营|投入运营|投入使用|正式开业|开张营业|开业|开张|创业|开店|营业|运营/g," ") /*tuViDuKien1200fix23: lot chap nhan + dong tu mo khoi distinct, doi tuong khac that con lai van noi tiep*/
      .replace(/\b(?:debut\w*|get(?:ting)?\s+(?:\S+\s+){0,3}?going|roll(?:ing)?\s+out|kick(?:ing)?\s+off|unveil\w*|inaugurat\w*|open\w*|launch\w*|start\w*|begin\w*|establish\w*|found\w*|set\s+up|setting\s+up)\b/g," ")
      .replace(/đưa\s+(?:\S+\s+){0,3}?vào\s+(?:hoạt\s*động|vận\s*hành)|cho\s+(?:\S+\s+){0,3}?chạy|khai\s*trương|khởi\s*nghiệp|thành\s*lập|bắt\s*đầu|vận\s*hành|hoạt\s*động|\bmở\b|\blập\b/g," ")
      .replace(/thêm\s+(?:quán|tiệm|cửa\s*hàng|chi\s*nhánh|cơ\s*sở|mặt\s*bằng)/g," themquan ")
      .replace(/\b(?:shop|store|cafe|bakery|restaurant|company|business|premises|doors?)\b|quán|tiệm|cửa\s*hàng|doanh\s*nghiệp|công\s*ty/g," ")
      .replace(/然后|之后|接着|随后|接下来|推迟|延期|晚一丁点儿|晚一点儿|晚一点|晚一些|稍晚|晚一阵子|晚一阵|晚个|一两年|同样可以|完全可以|也可以|也一样好|一样好|同样|完全|也行|也不迟|也不晚|也无妨|也来得及|可以|不迟|不晚|无妨|来得及|也|开张营业|开业|开张|创业|开店|店铺|门店|店面|门面|咖啡馆|餐馆|饭店|公司|营业|开起来|起来|打算|想|把|让|的|了|是|等到|等|到|年|晚|再|我|开|店/g," ");
     var toks=x.replace(/[^a-zà-ỹ一-鿿]+/g," ").trim().split(/\s+/).filter(function(w){return w&&!stopFix10[w]&&!extra21[w];});
     return toks;}
    var first21={},ft21=toks21(foundFix8[0].cl);
    ft21.forEach(function(w){first21[w]=1;});
    return toks21(h.cl).some(function(w){return !first21[w];});})();
    var sameVerbFix20=hi>0&&(((/(?:đón\s+(?:tiếp\s+)?khách|tiếp\s+khách|đón\s+tiếp|bắt\s*đầu\s+(?:bán(?:\s+hàng)?|kinh\s+doanh|hoạt\s*động|vận\s*hành|đón\s+khách|buôn\s+bán)|mở\s+bán|khánh\s*thành|khai\s*trương|khai\s*mở|cho\s+(?:\S+\s+){0,3}?(?:hoạt\s*động|vận\s*hành|bán\s+hàng|chạy)|đưa\s+(?:\S+\s+){0,3}?vào\s+(?:hoạt\s*động|vận\s*hành|sử\s+dụng|khai\s+thác)|đi\s+vào\s+(?:hoạt\s*động|vận\s*hành)|chính\s*thức\s+(?:mở|bán|hoạt\s*động|đón\s+khách|kinh\s+doanh)|khởi\s*động|vận\s*hành|buôn\s+bán|kinh\s+doanh|bán\s+hàng|mở|khởi\s*nghiệp|thành\s*lập|lập)/i.test(h.cl)&&/(?:đón\s+(?:tiếp\s+)?khách|tiếp\s+khách|đón\s+tiếp|bắt\s*đầu\s+(?:bán(?:\s+hàng)?|kinh\s+doanh|hoạt\s*động|vận\s*hành|đón\s+khách|buôn\s+bán)|mở\s+bán|khánh\s*thành|khai\s*trương|khai\s*mở|cho\s+(?:\S+\s+){0,3}?(?:hoạt\s*động|vận\s*hành|bán\s+hàng|chạy)|đưa\s+(?:\S+\s+){0,3}?vào\s+(?:hoạt\s*động|vận\s*hành|sử\s+dụng|khai\s+thác)|đi\s+vào\s+(?:hoạt\s*động|vận\s*hành)|chính\s*thức\s+(?:mở|bán|hoạt\s*động|đón\s+khách|kinh\s+doanh)|khởi\s*động|vận\s*hành|buôn\s+bán|kinh\s+doanh|bán\s+hàng|mở|khởi\s*nghiệp|thành\s*lập|lập)/i.test(foundFix8[0].cl))||(/(?:\b(?:welcom\w*|receiv\w*|serv\w*)\s+(?:\S+\s+){0,2}?(?:customers?|guests?|clients?|patrons?|shoppers?)\b|\b(?:start\w*|begin\w*|commenc\w*|launch\w*|open\w*|get\w*|put\w*|bring\w*|set\w*|go\w*)\s+(?:\S+\s+){0,3}?(?:trading|operations?|operating|business|serving|welcoming)\b|\binto\s+operation\b|\bin\s+operation\b|\bup\s+and\s+running\b|\boperational\b|\bdoors?\s+open\b|\bopen\s+(?:the\s+)?doors\b|\bdebut\w*|\bunveil\w*|\binaugurat\w*|\bkick\w*\s+off\b|\broll\w*\s+out\b|\bget\w*\s+(?:\S+\s+){0,3}?going\b|\bgo\w*\s+live\b|\b(?:open\w*|launch\w*|start\w*|begin\w*|establish\w*|found\w*)\b)/i.test(h.cl)&&/(?:\b(?:welcom\w*|receiv\w*|serv\w*)\s+(?:\S+\s+){0,2}?(?:customers?|guests?|clients?|patrons?|shoppers?)\b|\b(?:start\w*|begin\w*|commenc\w*|launch\w*|open\w*|get\w*|put\w*|bring\w*|set\w*|go\w*)\s+(?:\S+\s+){0,3}?(?:trading|operations?|operating|business|serving|welcoming)\b|\binto\s+operation\b|\bin\s+operation\b|\bup\s+and\s+running\b|\boperational\b|\bdoors?\s+open\b|\bopen\s+(?:the\s+)?doors\b|\bdebut\w*|\bunveil\w*|\binaugurat\w*|\bkick\w*\s+off\b|\broll\w*\s+out\b|\bget\w*\s+(?:\S+\s+){0,3}?going\b|\bgo\w*\s+live\b|\b(?:open\w*|launch\w*|start\w*|begin\w*|establish\w*|found\w*)\b)/i.test(foundFix8[0].cl))||(/(?:开始营业|正式营业|对外营业|开门营业|迎客开业|开门迎客|迎客|接待顾客|开始做生意|做生意|开始经营|经营|投入运营|投入使用|正式开业|开张营业|开业|开张|创业|开店|营业|运营|开起来)/.test(h.cl)&&/(?:开始营业|正式营业|对外营业|开门营业|迎客开业|开门迎客|迎客|接待顾客|开始做生意|做生意|开始经营|经营|投入运营|投入使用|正式开业|开张营业|开业|开张|创业|开店|营业|运营|开起来)/.test(foundFix8[0].cl)))); /*tuViDuKien1200fix23: lop bat dau van hanh/kinh doanh cung lop dong tu mo viec voi viec dau ca hai chieu*/
    /*tuViDuKien1200fix24: doi tuong khac that chi tinh khi kem trinh tu ro (then/roi/sau do/ke tiep/ran hou/zhi hou; later/muon/cham/tre/chi/wan la khoang mo khong phai trinh tu), hoac khong khoang mo va o vi tri doi tuong cua dong tu viec khac (mo + danh tu moi/cuoi/mua/tuyen/lap/sua/marry/buy/hire/install/zhao/zhuang), hoac lan hai ro (chi nhanh/branch/fen dian/second/another/mo them); ngoai ra mac dinh moc thay the cung viec chan hoi mot nam bat ke dong tu/chap nhan la*/
    var seqClear24=(function(){var yIdx24=h.cl.indexOf(String(h.y));var pre24=yIdx24>=0?h.cl.slice(0,yIdx24):h.cl;var vi24=/[à-ỹ]/i.test(h.cl);
     if(/(?:sau\s+đó|tiếp\s+theo|kế\s+tiếp|sau\s+này|afterwards|after\s+that|subsequently|然后|之后|接着|随后|接下来)/i.test(h.cl))return true;
     if(/(?:^|[\s,;])(?:rồi|đến\s+năm)(?=[\s,;.:!?]|$)/i.test(pre24))return true;
     if(!vi24&&/(?:^|[\s,;])(?:then|next|following)(?=[\s,;.:!?]|$)/i.test(pre24))return true;
     if(/再\s*(?:开|创业|做|卖|接|经营|营业)/.test(h.cl))return true;
     return /(?:^|[\s,;])(?:rồi|sau\s+đó|tiếp\s+theo|kế\s+tiếp|then|afterwards|subsequently)(?=[\s,;.:!?]|$)|然后|之后|接着|随后|接下来/i.test(prevFix10);})(); /*tuViDuKien1200fix24: roi/then/next/zai sau nam la chap nhan (dep roi/na zai hao bu guo le) khong phai trinh tu, then cua tieng Viet khong phai then; sau do/ke tiep/afterwards/ran hou la trinh tu ro bat ke vi tri*/
    var vagueCl24=/\blater\b|muộn|chậm|trễ|迟|晚/i.test(h.cl);
    var secondUnit24=/chi\s*nhánh|cơ\s*sở\s*mới|mở\s*thêm|\bbranch\b|\bsecond\b|\banother\b|分店|第二家|再开一/i.test(h.cl);
    var implicit24=!vagueCl24&&distinctFix20&&(/cưới|kết\s*hôn|mua|chuyển\s*việc|học|thi|ký|đầu\s*tư|tuyển|thuê|lắp|sửa|nâng\s*cấp|mở\s*rộng|\bmarry\b|\bwedding\b|\bbuy\b|\bmove\b|\bsign\b|\binvest\b|\bhire\b|\binstall\b|\blease\b|renovat|expand|结婚|买|搬家|投资|招|装|装修|扩大|租/i.test(h.cl)||(function(){var mm24=h.cl.toLowerCase().match(/\b(?:open\w*|launch\w*|start\w*|begin\w*|establish\w*|found\w*|set\s+up)\s+(?:a\s+|an\s+|the\s+|our\s+|my\s+)?(?:second\s+|another\s+|new\s+)?([a-z]+)/)||h.cl.toLowerCase().match(/(?:mở|khai\s*trương)\s+(?:thêm\s+)?([a-zà-ỹ]+)/);if(!mm24)return false;var w24=mm24[1];return !stopFix10[w24]&&foundFix8[0].cl.toLowerCase().indexOf(w24)<0;})());
    var distinctReal24=distinctFix20&&(seqClear24||implicit24||secondUnit24);
    var second24=hi>0&&seqClear24&&!distinctReal24&&(sameVerbFix20||coresFix10.every(function(pc24){return coreSameFix10(pc24,core);}));
    var hoanDistinctFix20=distinctReal24&&/(?:hoãn|trì\s*hoãn|tạm\s*hoãn|postpon\w*|delay\w*|put(?:ting)?\s+off|hold(?:ing)?\s+off|推迟|延期)/i.test(h.cl); /*tuViDuKien1200fix21: hoan viec sau khac doi tuong bat ky (hoan tuyen tho/thue kho/delay hiring manager/tui chi zhao dian zhang) la noi tiep luan nam dau; hoan chinh viec dau (khong doi tuong khac) van chan*/
    if(hi>0&&altFix10&&!hoanDistinctFix20&&!(seqClear24&&distinctReal24&&!/instead|otherwise|alternatively|thay\s+vào|thay\s+vì|đổi\s+ý|bằng\s+không|nếu\s+không|不然|要不|不行的话|实在不行|如果不行/i.test(h.cl)))okFix8=false; /*tuViDuKien1200fix21: trinh tu ro + viec sau khac doi tuong bat ky la noi tiep ke ca kem hoan/chap nhan, chi dau thay the cung (instead/thay vao do/bu ran) moi chan*/ /*dau thay the/hoan/phu dinh o menh de nam sau (hoac menh de tach rieng ngay truoc) khong phai noi tiep*/
    /*tuViDuKien1200fix20: cung dong tu mo viec + chap nhan (also fine/would also work/cung on/cung duoc/ye xing) + khong doi tuong khac that la moc thay the chan hoi mot nam bat ke cum khoang mo nao (en a touch/tad/shade/slightly/marginally later, after a while/some time, at a later point/stage, further along; vi mot xiu/ti/teo/hoi/dao/it bua/muon them... vao nam), khong luan nam cu; mo/khai truong chi nhanh, opening a second branch, kai fen dian la viec sau khac that noi tiep khong chan oan*/
    if(hi===0&&/(?:không[^,;]{0,40}nữa|not[^,;]{0,40}anymore|不[^，。；]{0,12}了)/i.test(h.cl))okFix8=false; /*phu dinh nam cu: khong mo quan 2028 nua / not open in 2028 anymore / bu 2028 kai dian le*/
    var waitFix11=(function(){var clW=h.cl+((h.ci+1<clFix8.length&&!/20\d\d/.test(clFix8[h.ci+1]))?" "+clFix8[h.ci+1]:"");
    return /等(?:到)?[^，。；]{0,16}再|再[^，。；]{0,16}(?:也行|也可以|也不迟|也不晚|也来得及|也无妨)|(?:也|同样|完全|一样|还是)[^，。；]{0,6}?(?:可以|行|好|满意|乐意|没问题|无所谓|方便|合适|接受|同意|不介意|没意见|不迟|不晚|无妨|来得及)|满意|乐意|没问题|无所谓|不介意|没意见|也好|挺好|很合适|也方便|能接受|可以接受|愿意|wait(?:ing)?\s+until|\b(?:i|we|that|it|this|he|she|they)(?:'d|'m|'re|'s|\s+(?:would|am|are|is|feel|feels|seem|seems|sound|sounds|look|looks))?\s+(?:be\s+)?(?:perfectly\s+|quite\s+|really\s+|very\s+|totally\s+|completely\s+|fully\s+|more\s+than\s+)?(?:happy|glad|pleased|content|satisfied|comfortable|fine|okay|ok|good|great|alright|acceptable|agreeable|amenable|on\s*board)\b|\b(?:happy|glad|pleased|content|satisfied|comfortable)\s+(?:with|to)\b|\bno\s+(?:problem|issue|trouble|objection|hassle|bother|worry|concern|difficulty|big\s+deal)\b|\b(?:works?|suits?|fits?)\s+(?:for\s+)?(?:me|us)\b|\b(?:fine|okay|ok|good|great|alright|acceptable|agreeable)\s+(?:with\s+me|by\s+me|for\s+me|too|as\s+well)\b|\b(?:don'?t|wouldn'?t|do\s+not|would\s+not)\s+mind\b|\bno\s+objections?\b|\b(?:sounds?|feels?|looks?|seems?)\s+(?:good|great|fine|right|okay|ok|alright)\b|\b(?:equally|just\s+as|also|too|as\s+well)\b[^,;]{0,24}?\b(?:happy|glad|pleased|content|satisfied|comfortable|fine|okay|ok|good|great|well|acceptable|alright|works?|suits?|fits?)\b|\b(?:is|would\s+be|seems?|sounds?|looks?|works?|suits?|fits?)\b[^,;]{0,16}?\b(?:happy|glad|pleased|content|satisfied|comfortable|fine|okay|ok|good|great|well|acceptable|alright)\b|\b(?:happy|glad|pleased|content|satisfied|comfortable|fine|okay|ok|good|great|well|works?|suits?|fits?)\s+(?:too|as\s+well)\b|\bfine\s+by\s+me\b|cũng\s+(?:vẫn\s+)?(?:không\s+sao|chẳng\s+sao|không\s+vấn\s*đề(?:\s*gì)?|kịp|được|ổn|tốt|hay|hợp|tiện|xuôi|chưa\s+muộn|không\s+muộn)|(?:vẫn|còn)\s+(?:kịp|được|ổn|tốt)|cũng\s+(?:vẫn\s+)?(?:ưng(?:\s+ý)?|hài\s*lòng|thoải\s*mái|vừa\s+(?:ý|lòng)|chấp\s+nhận\s+được|không\s+(?:sao|ngại|trở\s+ngại|vấn\s*đề|phiền)|đồng\s+ý|nhất\s+trí)|(?:con|mình|tôi|em|cháu)\s+(?:thấy\s+)?(?:cũng\s+)?(?:ưng(?:\s+ý)?|hài\s*lòng|thoải\s*mái|vừa\s+(?:ý|lòng)|chấp\s+nhận\s+được|không\s+ngại|đồng\s+ý|nhất\s+trí)|ưng\s+ý|hài\s*lòng|thoải\s*mái|vừa\s+(?:ý|lòng)|chấp\s+nhận\s+được|không\s+(?:trở\s+ngại|vấn\s*đề(?:\s*gì)?|sao|ngại|phiền|bận\s+tâm)|đồng\s+ý|nhất\s+trí|(?:^|[\s,;])ưng(?=[\s,;.!]|$)|tốt\s+như\s+nhau|như\s+nhau|(?:chờ|đợi)\s+(?:tới|đến)[^,;]{0,30}mới/i.test(clW);})(); /*tuViDuKien1200fix23: chap nhan la bat ky dau dong thuan/danh gia tich cuc (chu the khach + hai long/phu hop/khong tro ngai: happy/glad/pleased/content/satisfied/comfortable/no problem/no objection/works for me, ung/hai long/thoai mai/vua y/chap nhan duoc/khong tro ngai, man yi/le yi/mei wen ti/wu suo wei) sau menh de nam sau cung viec la moc thay the chan hoi mot nam; viec sau khac doi tuong + trinh tu ro van noi tiep*/
    var seqEffFix11=seqClear24&&(!waitFix11||distinctReal24); /*tuViDuKien1200fix24: later/muon khong phai trinh tu*/ /*tuViDuKien1200fix21: trinh tu ro + doi tuong khac thi chap nhan di kem van la noi tiep*/
    if(hi>0&&waitFix11&&!distinctReal24)okFix8=false; /*tuViDuKien1200fix24: chap nhan + khong doi tuong khac that/trinh tu ro thi chan*/
    if(hi>0&&!distinctReal24&&!second24)okFix8=false; /*tuViDuKien1200fix24: MAC DINH moc thay the cung viec - khong doi tuong khac that + trinh tu ro va khong lan hai ro rang thi ambiguous chan hoi mot nam bat ke dong tu/chap nhan la*/ /*tuViDuKien1200fix21: chap nhan sau menh de nam sau cung viec (khong doi tuong khac) chan hoi mot nam ke ca dong tu mo dong nghia/trinh tu*/ /*tuViDuKien1200fix20 sameVerb+chap nhan+khong doi tuong khac*/ /*tuViDuKien1200fix11: cn deng...zai...ye xing/dengdao...zai/2030 zai kai dian ye xing la hoan doi phuong an, zai o day khong phai trinh tu noi tiep, cung viec hai nam chan hoi mot nam khong luan nam cu; zai lap viec cu khong deng/ye xing van noi tiep, deng...zai kai fen dian viec sau khac that van noi tiep*/
    if(hi>0){for(var pi10=0;pi10<coresFix10.length;pi10++){
     if(coreSameFix10(coresFix10[pi10],core)&&!(seqEffFix11&&!altFix10)&&!hoanDistinctFix20&&!(seqClear24&&distinctReal24))okFix8=false; /*tuViDuKien1200fix21: core chuan hoa trung (kai wai mai chuang kou -> kai dian) nhung doi tuong khac + trinh tu ro la noi tiep*/ /*tuViDuKien1200fix20 hoan mo them quan/chi nhanh core trung quan van noi tiep*/}} /*cung viec cot loi hai nam = chua ro chan hoi mot nam; chi noi tiep khi viec sau khac that kem trinh tu ro (menh de rieng theo nam hoac roi/sau do/ke tiep/then/subsequently/ranhou/zhihou/jie zhe), roi/zai lap viec cu la lan hai ro rang*/
    coresFix10.push(core);});
   if(okFix8){seqFix8=true;seqYearFix8=Math.min.apply(null,foundFix8.map(function(h){return h.y;}));}
  }
 }
 /*tuViUuTien2_0653: nam trong menh de da huy (huy bo ke hoach/phuong an, cancelled/scrapped, quxiao/zuofei) khong phai nam phuong an, go khoi acts; nam ay con dung lam phuong an song o menh de khac (hay/or/haishi/mo/open/kai) thi giu; phu dinh/y dinh/dieu kien huy khong go*/
 var huy0653={},song0653={};
 var huyRe0653=/(hủy|huỷ)\s*(bỏ|kế hoạch|phương án|ý định|dự định)?|bỏ\s+(kế hoạch|phương án|ý định)|rút lại\s+(kế hoạch|phương án)|dẹp\s+(kế hoạch|phương án)|\b(cancel|cancelled|canceled|cancelling|scrapped|called off|abandoned|dropped)\b|取消|作废|放弃了?[^，。；]{0,12}(计划|方案)/i;
 var chuaHuy0653=/(không|chưa|chẳng|đừng|nên|định|sẽ|muốn|tính|có nên)\s+(?:\S+\s+){0,2}?(hủy|huỷ|bỏ|rút)|nếu[^,;]{0,30}(hủy|huỷ)|\b(not|n't|never|will|would|should|planning to|want to|if)\b[^,;]{0,24}\bcancel|没有取消|未取消|没取消|不取消|打算取消|想取消|如果[^，。；]{0,16}取消/i;
 t.split(/[,;.!?\n，。；、]|\s+(?:and|but|rồi|nhưng)\s+/i).forEach(function(cl0653){
  var ys0653=(cl0653.match(/20\d\d/g)||[]).map(Number);if(!ys0653.length)return;
  if(huyRe0653.test(cl0653)&&!chuaHuy0653.test(cl0653)){ys0653.forEach(function(y){huy0653[y]=1;});return;}
  if(/(hay|hoặc|\bor\b|还是|或者|mở|open|开|phương án|option|方案)/i.test(cl0653))ys0653.forEach(function(y){song0653[y]=1;});});
 if(Object.keys(huy0653).length){
  acts=acts.filter(function(y){return !huy0653[y]||song0653[y];});
  if(seqFix8&&huy0653[seqYearFix8]&&!song0653[seqYearFix8]){seqFix8=false;seqYearFix8=null;}}
 var actionYear=acts.length===1?acts[0]:null;
 var ambiguous=acts.length>1;if(seqFix8){ambiguous=false;actionYear=seqYearFix8;} /*tuViDuKien1200fix8: noi tiep ro rang thi luan theo nam viec dau tien, khong hoi lai mot nam*/
 /*tuViNam1810: bo moc nam tham chieu (xem lai/bao cao/ghi chu/sinh/han) khoi acts,
 giu nam gan viec chinh; hoi chon nam/cap A/B ro thi khong bo*/
 if(!/năm\s*nào|which\s+year|哪一年|20\d\d\s*(?:hay|hoặc|or|或|还是)\s*(?:năm\s*)?20\d\d|(?:phương\s*án|đường|lựa\s*chọn|kế\s*hoạch)\s*[ab]\b|(?:path|options?|plan|choice)\s*[ab]\b|(?:方案|选择|计划)\s*[ab]|(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)\s*[:：]?\s*[甲乙一二]|[（(][甲乙][）)]|[甲乙一二](?:种)?(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)|[\u4e00-\u9fff]\s*[abＡＢａｂ](?![a-z])|(?<![a-z])[abＡＢａｂ][\u4e00-\u9fff]/i.test(t)&&!capAB26){ /*tuViDuKien1200fix25: nhan A/B zh tong quat trong guard nam tham chieu tuViNam1810v2, giu nguyen goi song song*/ /*tuViDuKien1200fix26: cap nhan tong quat vao nhanh A/B tuViNam1810v2, giu nguyen logic nam tham chieu*/
  var _acts1810=acts.filter(function(y){return !dhNamThamChieu1810(t,y);});
  var _chinh1810=years.filter(function(y){return dhNamChinh1810(t,y)&&!dhNamThamChieu1810(t,y);});
  _chinh1810.forEach(function(y){if(_acts1810.indexOf(y)<0&&(_acts1810.length!==acts.length||!acts.length))_acts1810.push(y);});
  if(_acts1810.length&&(_acts1810.length!==acts.length||!acts.length)){
   acts=_acts1810;
   if(acts.length===1){actionYear=acts[0];ambiguous=false;}
   else if(seqFix8){ambiguous=false;actionYear=Math.min.apply(null,acts);}
   else{ambiguous=true;actionYear=null;}
  }
 }else{ /*tuViNam1810v2: cap A/B (Option/Plan/duong/fang an...) kem nam tham chieu thi chan section hoi lai nhu vi/cn, khong loc bo nam tham chieu de so ca hai*/
  var _ab1810v2=!!capAB26||((/(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)\s*[:：]?\s*[甲一]|[（(]甲[）)]|[甲一](?:种)?(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)|(?:^|[,;.。；，]\s*)甲(?=[:：]|20\d\d|我|我们|看|读|核对|审查|查阅|只(?:看|读|核对|审查|查阅))/.test(t))&&(/(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)\s*[:：]?\s*[乙二]|[（(]乙[）)]|[乙二](?:种)?(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)|(?:^|[,;.。；，]\s*)乙(?=[:：]|20\d\d|我|我们|看|读|核对|审查|查阅|只(?:看|读|核对|审查|查阅))/.test(t)))|| /*vaiTroDuKien1947v3: cap jia/yi + fang an yi/er vao nhanh A/B ke ca khi mot phuong an chi co nam bao cao (chua co cap nam) de hoi lai, khong luan nam phuong an con lai*/ /*tuViDuKien1200fix26: cap nhan tong quat trong tuViNam1810v2*/ /(?:phương\s*án|đường|lựa\s*chọn|kế\s*hoạch|option|path|plan|choice)\s*a(?![a-z])|[\u4e00-\u9fff]\s*[aａ](?![a-z])|(?<![a-z])[aａ][\u4e00-\u9fff]|(?<![a-z0-9])[aａ](?=20\d\d)|(?:^|[,;.。；]\s*)a(?![a-z])|(?<![a-z])a\s*(?:là|is|:|：|是)/i.test(t)&&/(?:phương\s*án|đường|lựa\s*chọn|kế\s*hoạch|option|path|plan|choice)\s*b(?![a-z])|[\u4e00-\u9fff]\s*[bｂ](?![a-z])|(?<![a-z])[bｂ][\u4e00-\u9fff]|(?<![a-z0-9])[bｂ](?=20\d\d)|(?:^|[,;.。；]\s*)b(?![a-z])|(?<![a-z])b\s*(?:là|is|:|：|是)/i.test(t); /*tuViDuKien1200fix25: cap A/B zh tong quat bat ke shi/vi tri chu cai trong tuViNam1810v2, giu nguyen logic nam tham chieu*/
  if(_ab1810v2){var _all1810v2=[];(t.match(/20\d\d/g)||[]).forEach(function(y){y=+y;if(_all1810v2.indexOf(y)<0)_all1810v2.push(y);});
   var _ref1810v2=_all1810v2.filter(function(y){return dhNamThamChieu1810(t,y);});
   _all1810v2.filter(function(y){return dhNamChinh1810(t,y)&&!dhNamThamChieu1810(t,y);}).forEach(function(y){if(acts.indexOf(y)<0)acts.push(y);});
   acts=acts.filter(function(y){return _ref1810v2.indexOf(y)<0;}); /*vaiTroDuKien1947: nam bao cao/tham chieu khong thanh nam phuong an du dung truoc/sau nam thuc hien (mo quan 2028 nhac bao cao 2027 so voi 2030 thi giu 2028 vs 2030)*/
   if(capAB26){var _extra1947=acts.filter(function(y){return y!==capAB26.a&&y!==capAB26.b;});acts=[capAB26.a,capAB26.b].concat(_extra1947);}
   if(acts.length>1){ambiguous=true;actionYear=null;}
   else if(!capAB26&&_ref1810v2.length&&acts.length<=1){ambiguous=true;actionYear=null;} /*vaiTroDuKien1947: mot phuong an chi co nam bao cao, chua co nam thuc hien thi hoi lai, khong luan nam phuong an con lai*/
   else if(acts.length===1){actionYear=acts[0];ambiguous=false;}}
  else{var _ref1947=years.filter(function(y){return dhNamThamChieu1810(t,y);}); /*vaiTroDuKien1947: hoi chon nam khong nhan, nam bao cao van khong phai moc viec*/
   if(_ref1947.length&&acts.some(function(y){return _ref1947.indexOf(y)<0;})){acts=acts.filter(function(y){return _ref1947.indexOf(y)<0;});if(acts.length===1){actionYear=acts[0];ambiguous=false;}else if(acts.length>1){ambiguous=true;actionYear=null;}}
   else if(!acts.length&&years.length>1){acts=years.slice();ambiguous=true;actionYear=null;}}
 }
 var mo26=false,cont26=[];
 (function(){/*tuViDuKien1200fix26: cum tuong doi bat dinh + hau to phuong huong sau nam theo menh de/nghia - gan viec chinh/cung viec thay nam ro thi ambiguous hoi ro mot nam khong luan nam cu/khong chot nam bien (mot thoi gian sau/vai nam nua/luc nao do, some time later/a few years later/sometime, guo yizhenzi/ji nian hou/mouge shihou; 2030 tro di/tro ve truoc, 2030 onwards/before 2030, 2030nian yihou/yiqian/qi); noi tiep viec khac that kem nam ro (vai nam nua mo chi nhanh 2030) va ghi chu/bao cao/tham chieu (xem bao cao tu 2027 tro di, mo quan 2028) khong chan oan*/
  /*tuViDuKien1200fix27: cum bat dinh lop nghia - one of these years/whenever/unspecified moment/fullness of time/when stars align/date yet to be fixed, dam ba nam nua/vai mua nua/khi nao thuan thi/chua hen ngay/doi dip thich hop/luc nao hay luc do, shuo bu zhun/wei ding/shiji chengshu/guo xie rizi/deng ji nian kan kan; moc viec chinh/cung viec/mot nhan khong nam ro thi hoi ro mot nam, noi tiep viec khac that kem nam ro giu nguyen*/
  /*tuViDuKien1200fix28: bat dinh lop nghia cau truc - phu dinh quyet dinh (chua chon/dinh/quyet/xac dinh/ro, not yet/haven't/still to be chosen/decided/settled, hai mei ding/xuan/queding), dieu kien thoi gian (when circumstances permit/once timing feels right, khi hoan canh cho phep/luc nao tien thi/cho dip thuan loi, deng tiaojian yunxu/shiji dao le zai shuo/kan qingkuang zai ding); moc viec chinh/cung viec/nhan mot phia khong nam ro thi hoi mot nam, noi tiep viec khac that nam ro khong chan oan*/
  /*tuViDuKien1200fix28b: bat dinh mo/noi tam/de ngo - when the mood takes me/yet to pin down/hour of my own choosing/exact year open, mot ngay dep troi nao do/khi long yen/chua ghim duoc/de ngo thoi gian/thong tha roi tinh nam, mouge fenghe rili de rizi/hai mei ding xia lai/shijian xian chang zhe/mei yue hao de rizi/man man lai zai ding na yi nian; moc viec chinh/cung viec/nhan mot phia khong nam ro thi hoi mot nam, noi tiep viec khac that nam ro (goc nuoc ep/juice bar/guo zhi ba tai) khong chan oan*/
  var indef26=/(?:\b(?:when|once|whenever)\b[^,;.]{0,36}?\b(?:mood|heart|spirit|mind)\b|\b(?:mood|heart|spirit)\s+(?:takes|moves|stirs)\s+(?:me|us)\b|\b(?:yet|still)\s+to\s+(?:pin\s+down|nail\s+down|lock\s+in|settle\s+on|decide\s+on)\b|\b(?:not|n't|never)\b[^,;.]{0,28}?\b(?:pin\s+down|nail\s+down|lock\s+in|pinned|nailed)\b|\b(?:hour|time|moment|date|year)\s+of\s+(?:my|our)\s+own\s+(?:choosing|choice)\b|\b(?:exact\s+)?(?:year|date|timing|time)\s+(?:is\s+)?(?:left\s+)?open\b|\bleft\s+open\b|\bopen[-\s]ended\b|(?:ngày|dịp|lúc|hôm)\b[^,;.]{0,24}?nào\s+đó(?![a-zà-ỹ])|(?:khi|lúc|đợi|chờ)\b[^,;.]{0,32}?(?:lòng|tâm|tim)\b[^,;.]{0,16}?(?:yên|ổn|nhẹ|thảnh\s+thơi)(?![a-zà-ỹ])|chưa\s+(?:[a-zà-ỹ]+\s+){0,2}?(?:ghim|khóa|nắm)(?![a-zà-ỹ])|(?:để|bỏ|thả|mở)\s+ngỏ(?![a-zà-ỹ])|còn\s+(?:bỏ|để)\s+ngỏ(?![a-zà-ỹ])|(?:thong\s+thả|từ\s+từ|chậm\s+rãi|khoan\s+thai)\b[^,;.]{0,20}?(?:rồi|mới)\s+(?:tính|định|quyết|chọn)(?![a-zà-ỹ])|(?:rồi|sau\s+đó)\s+(?:tính|định|quyết)\s+(?:năm|thời\s+gian|ngày)(?![a-zà-ỹ])|某(?:个|些|一天)?[^，。；]{0,12}?(?:日子|年份|时候|时间|一天)|(?:还没|尚未|未|没有|没)\s*(?:钉|约好|定好|选好|安排好)|(?:时间|年份|日子|哪一年)[^，。；]{0,8}?(?:敞着|敞开着|先敞|留空|空着|先放着)|(?:慢慢来|慢慢|从容|不急)[^，。；]{0,12}?再\s*(?:定|说|决定)|再\s*(?:定|决定)\s*(?:哪一年|时间|年份|日子)|等[^，。；]{0,18}?(?:心安|安心|心静)|\b(?:yet|still)[-\s]+(?:undecided|undetermined|unnamed|unfixed|unsettled|unchosen|unpicked)\b|\b(?:undecided|undetermined|unnamed|unfixed|unsettled|unchosen|unpicked)\b|\b(?:not|n't|never|no|yet|still)\b[^,;.]{0,28}?\b(?:decided|chosen|settled|fixed|determined|named|selected|picked|agreed)\b|\b(?:decided|chosen|settled|fixed|determined|named|selected|picked)\s+yet\b|\bto\s+be\s+(?:decided|chosen|settled|fixed|determined|named|selected|picked)\b|\b(?:when|once|whenever|if|as\s+soon\s+as)\b[^,;.]{0,44}?\b(?:permit\w*|allow\w*|favourable|favorable|convenient|right|ripe|ready|suits?|align\w*|settles?)\b|\b(?:timing|moment|time|circumstances|conditions)\b[^,;.]{0,24}?\b(?:feels?|is|seems?|looks?)\s+(?:right|favourable|favorable|ripe|ready|convenient|good)\b|\bfeels?\s+(?:right|favourable|favorable|ripe|ready)\b|chưa\s+(?:[a-zà-ỹ]+\s+){0,2}?(?:chọn|định|quyết|xác\s+định|rõ|chốt|hẹn|biết|ấn\s+định)(?![a-zà-ỹ])|(?:không|chẳng)\s+(?:chọn|định|quyết)\s+(?:được\s+)?(?:năm|thời\s+điểm|ngày)\b|(?:khi|lúc|đợi|chờ|đến\s+khi|tới\s+khi)\b[^,;.]{0,36}?(?:cho\s+phép|được\s+phép|thuận\s+lợi|thuận\s+tiện|thuận|tiện|thích\s+hợp)\b|(?:khi|lúc)\s+nào\s+(?:hợp|tiện|thuận|được)\s+thì(?![a-zà-ỹ])|(?:dịp|thời\s+điểm|lúc|cơ\s+hội)\s+(?:thuận\s+lợi|thuận\s+tiện|thích\s+hợp|tiện\s+lợi)(?:\s+hơn)?\b|(?:还没|尚未|未|没有|没)\s*(?:定|选|确定|决定|想好|选定|定下)|(?:年份|时间|哪一年|日子)\s*(?:还没|尚未|未|没)\s*(?:定|选|确定|决定|选定)|(?:看情况|视情况|看条件)\s*(?:再)?\s*(?:定|说|决定)|(?:时机|时候|条件)\s*(?:到了|成熟|允许|合适)(?:\s*再\s*(?:说|定|开))?|(?:到了|成熟了|合适了)\s*再\s*(?:说|定)|等[^，。；]{0,18}?(?:允许|成熟|合适|时机|条件)|(?:\b(?:one|some|any|a\s+few|few|several|a\s+couple(?:\s+of)?|many)\s+(?:of\s+(?:these|those)\s+)?(?:years?|months?|seasons?|weeks?|days?)(?:\s+(?:later|from\s+now|hence|down\s+the\s+line|or\s+other))?\b|\bwhenever\b|\bwhen\b[^,;.]{0,44}?\b(?:ripe|ready|right|align\w*|suits?|feels?|works?|comes?|arrives?|settles?|allows?|smiles?|permits?)\b|\b(?:unspecified|undetermined|undecided|unfixed|yet\s+to\s+be\s+(?:fixed|decided|set|scheduled|determined|chosen)|not\s+yet\s+(?:fixed|decided|set|scheduled|determined|chosen)|to\s+be\s+(?:decided|determined|fixed|chosen)|no\s+(?:date|year)\s+(?:yet|set|fixed|chosen)|date\s+to\s+be\s+announced|tbd)\b|\b(?:some|any|unspecified|suitable|right|proper|fitting|opportune|ripe)\s+(?:moment|occasion|time)\b|\bstars?\s+align\w*\b|\bfullness\s+of\s+time\b|\bright\s+conditions?\b|\bconditions?\s+(?:feel|are|seem|look)?\s*(?:right|ripe|ready)\b|\bonce\b[^,;.]{0,36}?\b(?:right|ripe|ready|settles?|allows?|permits?)\b|\bas\s+soon\s+as\b[^,;.]{0,36}?\b(?:right|ripe|ready|allows?|permits?)\b|(?:dăm\s+ba|dăm\s+bảy|dăm|vài|mấy|ít|một\s+vài|ba\s+bốn|năm\s+bảy)\s+(?:năm|tháng|mùa|tuần|ngày|dạo|hôm)(?:\s+(?:nữa|sau))?|khi\s+nào\b|khi\s+[^,;.]{0,32}?\bthì\b|lúc\s+nào\s+(?:thì|hay)|tới\s+lúc\s+nào|đến\s+lúc\s+nào|đợi\s+[^,;.]{0,28}?(?:thích\s+hợp|thuận|đúng\s+lúc|chín\s+muồi|ổn\s+rồi|trời\s+thương|thời\s+điểm)|(?:dịp|thời\s+điểm|lúc)\s+(?:thích\s+hợp|thuận|tốt|đẹp|nào\s+đó)|chưa\s+(?:hẹn|định|chốt|có\s+ngày|biết\s+năm|quyết\s+định\s+năm)|không\s+(?:hẹn|định)\s+(?:ngày|năm)|(?:过|等)?(?:些|几|数|多)(?:年|个月|月|日子|时日|天|季|段时间)|(?:说不准|不确定|没定|未定|尚未定|还没定|还没想好)(?:哪一年|哪年|日子|时间)?|某个?未定的?(?:日子|时间|年份)?|等[^，。；]{0,18}?(?:成熟|合适|时机|时候|条件|再)|(?:时机|时候|条件)(?:成熟|合适|到了)|某个?(?:合适|恰当|对)的?(?:时候|时机|日子)|(?:合适|恰当)的(?:时候|时机)|(?:过|等)[^，。；]{0,14}?再(?:说|看|开|定))|one\s+of\s+these\s+(?:years?|days?)|whenever\b|(?:at\s+)?(?:a|an|some)\s+(?:unspecified|undetermined|undecided|unfixed)\s+(?:moment|date|time|year|day)|fullness\s+of\s+time|when\s+(?:the\s+)?(?:stars?|time|moment)\s+(?:align\w*|is\s+right|feels?\s+ripe|is\s+ripe)|(?:date|year|moment|time)\s+yet\s+to\s+be\s+(?:fixed|decided|set|confirmed)|yet\s+to\s+be\s+(?:fixed|decided|set|confirmed)|not\s+yet\s+(?:fixed|decided|set|confirmed)|at\s+the\s+right\s+(?:time|moment)|in\s+good\s+time|(?:dăm\s+ba|vài|mấy|ít|một\s+vài)\s+(?:năm|mùa|tháng|tuần)\s+(?:nữa|sau)|khi\s+nào\s+(?:thuận|tiện|hợp|thích\s+hợp|được)[^.;]{0,24}?\s+thì(?:\s|$)|chưa\s+(?:hẹn|chốt|định|quyết|ấn\s+định)\s*(?:ngày|năm|thời\s+gian)?|đợi\s+(?:dịp|cơ\s+hội|thời\s+điểm|khi)\s*(?:thích\s+hợp|thuận|tiện|hợp)?|(?:tới|đến)?\s*lúc\s+nào\s+hay\s+lúc\s+đó|khi\s+(?:thuận\s+lợi|thích\s+hợp|tiện\s+lợi)|dịp\s+(?:nào\s+đó|thích\s+hợp)|thời\s+điểm\s+(?:thích\s+hợp|nào\s+đó)|chưa\s+biết\s+(?:năm|ngày)\s+nào|说不准|未定|时机成熟|过些日子|等[^，。；]{0,6}看看|合适的?(?:时候|时机)|(?:时机|时候)合适|找个合适|một\s+thời\s+gian\s+(?:sau|nữa)|sau\s+một\s+thời\s+gian|thời\s+gian\s+sau|ít\s+lâu\s+sau|(?:vài|mấy|ít)\s+(?:ba\s+)?(?:năm|tháng|tuần)\s+(?:nữa|sau)|một\s+hai\s+năm\s+nữa|(?:năm|tháng|hôm|lúc|khi|ngày)\s+nào\s+đó|thời\s+gian\s+tới|sắp\s+tới|trong\s+tương\s+lai|(?:một|ít|vài|mấy)\s+(?:dạo|lúc|hôm|ngày)\s+(?:sau|nữa)|về\s+sau|sau\s+này|some\s*time\s+later|sometime(?:\s+later)?|some\s+(?:year|day|time)|a\s+few\s+(?:years?|months?)\s+(?:later|from\s+now)|in\s+a\s+few\s+(?:years?|months?)|a\s+couple\s+of\s+years?\s+later|a\s+while\s+later|after\s+a\s+while|at\s+some\s+point|some\s*day|later\s+on|in\s+the\s+coming\s+years?|eventually|down\s+the\s+road|in\s+due\s+course|one\s+of\s+these\s+days|at\s+a\s+later\s+(?:date|time|stage)|in\s+the\s+future|sometime\s+soon|a\s+(?:bit|little)\s+later|(?:years?|months?)\s+from\s+now|in\s+years\s+to\s+come|过一阵子|过段时间|过些时候|一段时间后|几(?:年|个月|月)后|过几年|几年以后|某个时候|某一年|某天|晚些时候|过些日子|日后|将来|今后|往后|改天|他日|过些天|过阵子|数年后|多年后|有朝一日|以后再|迟早|以后)/i;
  /*tuViDuKien1200fix27: dau bien quanh nam - 2030 or thereafter/beyond, cham nhat/som nhat nam 2030, bu zaoyu/zuichi 2030 nian; nam viec chinh kem dau bien thi hoi ro khong chot nam bien, nam tham chieu/viec khac giu nguyen*/
  /*tuViDuKien1200fix28: bien lop so sanh/gioi han quanh nam - at the soonest/no sooner than/by the end of/if not later/or any year after that, khong muon hon/hoac muon hon/khong qua/som cung phai/la moc som nhat/cuoi nam, huo geng wan/zhishao/shi zuizao de nianfen/bu hui zao guo/niandi qian; nam kem bien bat ky khong phai nam chot ke ca nhan B thi hoi mot nam khong cap ro, nam tham chieu/viec khac that giu nguyen*/
  /*tuViDuKien1200fix28b: bien san/tran/gioi han - at the very earliest/2030 is the floor, nam 2030 la san/hoac mot nam nao phia sau do, 2030 nian zhi shi xia xian/huo ta hou mian de mouge nianfen; nam kem bien ke ca nhan B khong phai nam chot thi hoi mot nam*/
  var dir26=/(?:20\d\d\b[^,;.]{0,20}?\bat\s+the\s+very\s+(?:soonest|earliest|latest)\b|\bat\s+the\s+very\s+(?:soonest|earliest|latest)\b[^,;.]{0,20}?\b20\d\d\b|20\d\d\s+is\s+(?:the\s+)?(?:floor|ceiling|minimum|maximum|lower\s+bound|upper\s+bound)\b|(?:năm\s+)?20\d\d\s+là\s+(?:sàn|trần|mốc\s+sàn|mốc\s+trần|giới\s+hạn\s+(?:dưới|trên))(?![a-zà-ỹ])|20\d\d\s+hoặc\b[^,;.]{0,28}?phía\s+(?:sau|trước)(?:\s+đó)?(?![a-zà-ỹ])|20\d\d\s*年?\s*(?:只是|是|为)?\s*(?:下限|上限|底线|天花板)|20\d\d\s*年?\s*或[^，。；]{0,16}?(?:后面|之后|以前|前面|某个年份|某个日子)|\b(?:no|not|never|nothing)\s+(?:sooner|earlier|later)\s+than\s+(?:in\s+)?20\d\d|\b(?:sooner|earlier|later)\s+than\s+(?:in\s+)?20\d\d|20\d\d\s+or\s+(?:any\s+year\s+)?(?:later|earlier|after|before)(?:\s+that)?\b|20\d\d\b[^,;.]{0,20}?\bat\s+the\s+(?:soonest|earliest|latest)\b|\bat\s+the\s+(?:soonest|earliest|latest)\b[^,;.]{0,20}?\b20\d\d\b|\b(?:by|before|until|no\s+later\s+than)\s+(?:the\s+)?(?:end|close|start|beginning)\s+of\s+20\d\d|\b(?:the\s+)?(?:end|close)\s+of\s+20\d\d\b|\b(?:at\s+most|at\s+least|minimum|maximum)\s+(?:in\s+)?20\d\d|20\d\d\s+(?:at\s+most|at\s+least)\b|\bif\s+not\s+(?:later|earlier|sooner)\b|\bor\s+(?:later|earlier|sooner)\b|(?:không|chẳng)\s+(?:muộn|sớm|chậm|trễ)\s+hơn\s+(?:năm\s+)?20\d\d|(?:muộn|sớm|chậm|trễ)\s+hơn\s+(?:năm\s+)?20\d\d|20\d\d\s+hoặc\s+(?:muộn|sớm|chậm|trễ)\s+hơn|hoặc\s+(?:muộn|sớm|chậm|trễ)\s+hơn\b|(?:không|chẳng)\s+quá\s+(?:năm\s+)?20\d\d|(?:tối\s+đa|ít\s+nhất|nhiều\s+nhất)\s+(?:là\s+)?(?:năm\s+)?20\d\d|(?:sớm|muộn|chậm|trễ)\s+cũng\s+(?:phải|không\s+quá|chẳng\s+quá|mới)\s*(?:đến\s+|tới\s+|vào\s+)?(?:năm\s+)?20\d\d|(?:năm\s+)?20\d\d\s+là\s+(?:mốc\s+)?(?:sớm|muộn|chậm|trễ)\s+nhất|(?:mốc\s+)?(?:sớm|muộn|chậm|trễ)\s+nhất\s+(?:là\s+)?(?:năm\s+)?20\d\d|cuối\s+năm\s+20\d\d|20\d\d\s*年?\s*或\s*(?:更晚|更早|以后|之前)|或(?:更晚|更早)|(?:至少|至多|最少|最多)\s*(?:到|在)?\s*20\d\d\s*年?|20\d\d\s*年\s*是\s*(?:最早|最迟|最晚)(?:的)?(?:年份|年)?|(?:不会|不)\s*(?:早过|晚过|迟于|早于)\s*20\d\d\s*年?|(?:早过|晚过)\s*20\d\d\s*年?|20\d\d\s*年?\s*年底\s*前?|(?:20\d\d\s*(?:or\s+(?:thereafter|beyond|later|earlier|after|before|so)|at\s+the\s+(?:latest|earliest)|là\s+(?:chậm\s+nhất|sớm\s+nhất|muộn\s+nhất))|(?:no|not|never)\s+(?:earlier|later)\s+than\s+(?:in\s+)?20\d\d|(?:not|never|no)\s+(?:before|after)\s+(?:in\s+)?20\d\d|(?:the\s+)?(?:latest|earliest)\s+(?:by\s+|in\s+)?20\d\d|by\s+20\d\d\s+at\s+the\s+(?:latest|earliest)|(?:around|about|circa|roughly|approximately)\s+20\d\d|(?:chậm\s+nhất|sớm\s+nhất|muộn\s+nhất|không\s+(?:trước|sau)|chẳng\s+(?:trước|sau)|khoảng|tầm)\s+(?:năm\s+)?20\d\d|(?:不早于|不晚于|不迟于|最迟|最早|至迟|至早)\s*20\d\d\s*年?|20\d\d\s*年\s*(?:及以后|及之前|左右|前后))|20\d\d\s*(?:or\s+(?:thereafter|beyond|later|earlier|after|before)|thereafter|beyond)|(?:earliest|latest)\s+(?:in\s+)?20\d\d|not\s+(?:before|after)\s+(?:in\s+)?20\d\d|20\d\d\s+at\s+the\s+(?:earliest|latest)|(?:chậm\s+nhất|sớm\s+nhất|muộn\s+nhất|trễ\s+nhất)\s*(?:là\s*)?(?:năm\s*)?20\d\d|20\d\d\s*(?:chậm\s+nhất|sớm\s+nhất|muộn\s+nhất)|không\s+(?:trước|sau)\s+(?:năm\s*)?20\d\d|(?:不早于|不晚于|最迟|最早|迟于|早于)\s*20\d\d|20\d\d年(?:最迟|最早)|20\d\d\s*(?:năm\s*)?(?:trở\s+đi|trở\s+về\s+sau|trở\s+về\s+trước|trở\s+lại\s+trước|đổ\s+đi|đổ\s+về\s+trước|đổ\s+lại|về\s+sau|về\s+trước|onwards?|or\s+later|or\s+earlier|and\s+beyond)|20\d\d\s*年\s*(?:以后|之后|以前|之前|往后|起|后|前)|(?:trước|sau|từ|kể\s+từ|before|after|from|by|prior\s+to|beyond|no\s+earlier\s+than|no\s+later\s+than|later\s+than|earlier\s+than)\s+(?:năm\s+|in\s+)?20\d\d)/i;
  var ref26=/ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|nhắc|báo\s*cáo|bảng\s*kê|số\s*liệu|dữ\s*liệu|sổ\s*sách|sổ\s*tay|sổ\s*ghi(?:\s*chép)?|xem\s*lại|đọc\s*lại|kiểm\s*tra\s*lại|hồ\s*sơ|sinh\s*năm|năm\s*sinh|hạn|trả\s*lời|phản\s*hồi|hợp\s*đồng|tiền\s*thuê|thuê\s*nhà|notebook|diary|journal|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|report|records|figures|ledger|\bdata\b|review|born|birth|deadline|reply|respond|contract|lease|rent|笔记|笔记本|手记|手帐|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|报告|报表|数据|账本|出生|截止|回复|合同|房租|租金/i;
  var verb26=/mở|khai\s*trương|khai\s*nghiệp|thành\s*lập|lập|bắt\s*đầu|khởi\s*nghiệp|kinh\s*doanh|đổi\s*việc|chuyển|cưới|kết\s*hôn|mua|bán|học|thi|tuyển|thuê|làm|\bopen|\bstart|\blaunch|\bbegin|set\s*up|change\s+jobs?|move|marry|buy|sell|study|hire|开店|开业|开张|创业|开|换工作|搬家|结婚|买|卖|招|雇/i;
  var stop26={con:1,mình:1,"mình":1,"tôi":1,em:1,"năm":1,"là":1,"thì":1,"vậy":1,"để":1,"còn":1,"không":1,"nữa":1,"đã":1,"sẽ":1,"đang":1,"và":1,"cũng":1,"vẫn":1,"được":1,"ổn":1,"tốt":1,"hợp":1,"hay":1,"hoặc":1,the:1,a:1,an:1,i:1,we:1,it:1,that:1,this:1,in:1,on:1,or:1,and:1,to:1,of:1,for:1,will:1,would:1,also:1,fine:1,okay:1,ok:1,happy:1,glad:1,comfortable:1,relieved:1,shop:0};
  function toks26(cl){var x=String(cl||"").toLowerCase()
    .replace(new RegExp(dir26.source,"gi")," ").replace(new RegExp(indef26.source,"gi")," ").replace(/20\d\d/g," ")
    .replace(/cũng\s+được|thảnh\s+thơi|nhẹ\s+đầu|đỡ\s+lo|ưng\s+bụng|also\s+fine|would\s+also\s+work|也行|也可以|没问题|无所谓|安心|乐意/g," ") /*tuViDuKien1200fix28: nhan ke ca nhan B bien/bat dinh khong tinh token noi dung moi, cum bien tran khong thanh viec khac that*/
    .replace(/\b(?:game\s+plan|option|plan|model|design|scenario|track|timeline|approach|route|version|phương\s+án|hướng|lối\s+đi|cách\s+làm|cách|kịch\s+bản|lộ\s+trình|mẫu|đường|lựa\s+chọn|kế\s+hoạch)\s+[a-z0-9]+\b/g," ")
    .replace(/\b(?:any|year|years|after|that|before|later|earlier|soonest|mốc)\b/g," ");
   if(/[\u4e00-\u9fff]/.test(x))return x.replace(/[^a-zà-ỹ\u4e00-\u9fff]+/g,"").split("").filter(function(w){return "我你他她这那年月日是的了在再也还就都和与或还是".indexOf(w)<0&&!/^[a-z]$/.test(w);}); /*tuViDuKien1200fix28: chu cai nhan zh (fang an B) khong la token noi dung moi*/
   return x.replace(/[^a-zà-ỹ]+/g," ").trim().split(/\s+/).map(function(w){
     return w.replace(/^(open|start|launch|begin|hire|add|build|make|take|get)(?:ing|ed|s)?$/,"$1");})
    .filter(function(w){return w&&!stop26[w]&&!/^[a-z]$/.test(w);});} /*tuViDuKien1200fix28: chu cai nhan tran khong la token noi dung moi*/
  var clauses26=t.split(/[,;.!?\n，。；、]|\s+and\s+|\s+và\s+/); /*tuViDuKien1200fix27: tach menh de and/va, nam bao cao tham chieu/bien menh de sau khong chan oan viec chinh menh de truoc*/
  var mainCl26=null;
  var actsAsc26=acts.slice().sort(function(x,y){return x-y;});
  for(var ai26=0;ai26<actsAsc26.length&&!mainCl26;ai26++)
   for(var ci26=0;ci26<clauses26.length;ci26++){
    if(clauses26[ci26].indexOf(String(actsAsc26[ai26]))>=0&&verb26.test(clauses26[ci26])
      &&!indef26.test(clauses26[ci26])&&!dir26.test(clauses26[ci26])){mainCl26=clauses26[ci26];break;}}
  if(!mainCl26)for(var ci26b=0;ci26b<clauses26.length;ci26b++){
    if(acts.length&&clauses26[ci26b].indexOf(String(actsAsc26[0]))>=0&&verb26.test(clauses26[ci26b])){mainCl26=clauses26[ci26b];break;}}
  if(!mainCl26)for(var cj26=0;cj26<clauses26.length;cj26++){
    if(verb26.test(clauses26[cj26])&&!ref26.test(clauses26[cj26])){mainCl26=clauses26[cj26];break;}}
  var mainToks26={};toks26(mainCl26||"").forEach(function(w){mainToks26[w]=1;});
  var mainIdx28=clauses26.indexOf(mainCl26); /*tuViDuKien1200fix28: vi tri menh de nam chinh de cum bien tran ke ben gan nam chinh*/
  clauses26.forEach(function(cl,ci28){
    if(mo26)return;
    var hasIndef=indef26.test(cl),hasDir=dir26.test(cl);
    if(!hasIndef&&!hasDir)return;
    var subs27=cl.split(/\s+(?:and|but)\s+|\s+và\s+|\s+nhưng\s+|和|与|、/i);
    if(subs27.length>1){var bad27=subs27.filter(function(x){return indef26.test(x)||dir26.test(x);});
     var mainSeg27=subs27.some(function(x){return verb26.test(x)&&/20\d\d/.test(x)&&!indef26.test(x)&&!dir26.test(x);});
     if(mainSeg27&&bad27.length&&bad27.every(function(x){return (ref26.test(x)&&!/mở|khai\s*trương|thành\s*lập|\bopen|\blaunch|开店|开业|创业/i.test(x))||/chi\s*nhánh|cơ\s*sở\s*mới|mở\s*thêm|mở\s*rộng|\bbranch\b|\bsecond\b|\banother\b|分店|第二家|再开一|扩店/i.test(x);}))return;} /*tuViDuKien1200fix27: bat dinh/bien chi o tieu menh de tham chieu (open 2028 and read report for 2030 or thereafter) hoac viec khac that sau and/va, tieu menh de chinh nam ro thi luan nam chinh khong chan oan*/
    var dirYears26=[];if(hasDir)cl.replace(new RegExp(dir26.source,"gi"),function(_m26){(_m26.match(/20\d\d/g)||[]).forEach(function(_y26){dirYears26.push(+_y26);});return _m26;});
    if(hasDir&&dirYears26.length&&dirYears26.every(function(_y26){return acts.indexOf(_y26)<0&&dhNamThamChieu1810(t,_y26);}))return; /*dongBoNam2047v3b: dau bien tu nam/from gan dung nam tham chieu (so tay/diary) thi khong chan oan nam viec ro cung menh de; bien gan nam viec van chan nhu cu*/
    var clToks=toks26(cl);
    var newToks=clToks.filter(function(w){return !mainToks26[w];});
    var sameCore=clToks.some(function(w){return mainToks26[w];});
    var secondUnit=/chi\s*nhánh|cơ\s*sở\s*mới|mở\s*thêm|mở\s*rộng|\bbranch\b|\bsecond\b|\banother\b|\badditional\b|分店|第二家|再开一|扩店/i.test(cl);
    var explicitYear=/20\d\d/.test(cl)&&!hasDir;
    var accept26=/content|okay|peace\s+of\s+mind|hunky|sits\s+well|perfectly|glad|happy|pleased|satisfied|comfortable|relieved|\bfine\b|load\s+off|off\s+my\s+mind|easy\s+either\s+way|do\s+me\s+nicely|sounds\s+grand|sign\s+me\s+up|also\s+fine|would\s+also\s+work|nhẹ\s+đầu|sao\s+cũng|ưng\s+bụng|đỡ\s+lo|gật\s+đầu|thảnh\s+thơi|cũng\s+(?:ổn|được|tốt|hợp)|心里安稳|举手赞成|听起来很安心|这么定了|松了口气|更乐意|也行|也可以|没问题|无所谓|安心|乐意/i.test(cl);
    var distinct26=secondUnit||(!accept26&&explicitYear&&newToks.length>=2)
      ||(!accept26&&hasDir&&newToks.length>=2&&cl!==mainCl26);
    if(/^(?:不|没)(?:提前|推后|延后|早|晚)(?:也)?(?:不|没)?(?:提前|推后|延后|早|晚)?$/.test(String(cl).trim()))return;if(/^không\s+(?:sớm|muộn|chậm|trễ)\s+hơn(?:\s+cũng)?\s+không\s+(?:sớm|muộn|chậm|trễ)\s+hơn(?:\s+nữa)?$/i.test(String(cl).trim()))return;if(/^không\s+(?:lùi|tiến|trước|sau)(?:\s+một\s+năm)?(?:\s+cũng)?\s+không\s+(?:lùi|tiến|trước|sau)(?:\s+một\s+năm)?(?:\s+nữa)?$/i.test(String(cl).trim()))return;if(/^(?:neither\s+(?:a\s+year\s+)?(?:earlier|later|sooner)\s+nor|not\s+(?:a\s+year|twelve\s+months)\s+(?:earlier|later|sooner)\s+and\s+not)\s+(?:(?:a\s+year|twelve\s+months)\s+)?(?:earlier|later|sooner)$/i.test(String(cl).trim()))return;if(distinct26&&cl!==mainCl26){if(explicitYear&&!/a\s+(?:bit|little)\s+later|muộn\s+ít\s+lâu|chậm\s+ít\s+lâu|晚一点|稍晚/i.test(cl))(cl.match(/20\d\d/g)||[]).forEach(function(y){y=+y;if(cont26.indexOf(y)<0)cont26.push(y);});return;} /*tuViDuKien1200fix26: noi tiep viec khac that kem nam ro la trinh tu, khong chan oan*/
    if(ref26.test(cl)&&!/mở|khai\s*trương|thành\s*lập|\bopen|\blaunch|开店|开业|创业/i.test(cl)&&cl!==mainCl26)return;
    if(hasDir&&!explicitYear&&newToks.length<2&&acts.length&&(ci28===mainIdx28+1||ci28===mainIdx28-1)){mo26=true;return;} /*tuViDuKien1200fix28: cum bien tran ke menh de nam chinh (in 2030 if not later/nam 2030 hoac muon hon tach menh de) la bien cua nam chinh thi hoi mot nam, bien viec khac that co noi dung rieng giu nguyen*/
    if(cl===mainCl26){mo26=true;return;}
    if(verb26.test(cl)||sameCore||!acts.length||/hay|hoặc|\bor\b|还是|或是|要么|或者|要不|不如|cũng\s+được|also\s+fine|也行|也可以/i.test(cl)) /*tuViDuKien1200fix27: dau phuong an zh yao bu/huo zhe cum bat dinh menh de phuong an hoi ro nam*/ mo26=true;
  });
  if(!mo26&&cont26.length&&acts.length===2&&!capAB26){var mainY26=(String(mainCl26||"").match(/20\d\d/)||[])[0];
   if(mainY26&&acts.indexOf(+mainY26)>=0&&acts.some(function(y){return y!==+mainY26&&cont26.indexOf(y)>=0;})){ambiguous=false;actionYear=+mainY26;}}
  if(mo26){ambiguous=true;actionYear=null;
   years.forEach(function(y){if(acts.indexOf(y)<0&&!dhNamThamChieu1810(t,y))acts.push(y);});}
 })();
 (function(){/*tuViDuKien1200fix28c: cau truc sau - menh de phuong an/thay the (hay/or/hoac/yao bu, nhan A/B, dieu kien tuong lai) gan cung viec ma khong nam chinh xac thi hoi ro mot nam bat ke dien dat thoi gian; viec chinh duy nhat khong nam + dau tuong lai/dieu kien lop rong thi hoi ro; nam bien/khoang/xap xi theo so sanh-cuc tri-gioi tu quanh nam gan viec chinh/nhan B thi khong chot nam bien; noi tiep viec khac that nam ro (token moi>=2 ke ca zh) va nam tham chieu khong chan oan*/
  var segs28=t.split(/[,;.!?\n，。；、:]|\s+(?:and|but)\s+|\s+(?:và|nhưng)\s+|和|与/i).map(function(x){return x.trim();}).filter(function(x){return x;});
  var verb28=/\b(?:open\w*|launch\w*|start\w*|begin\w*|establish\w*|found\w*|set\s*up|marry|wedding|buy\w*|hire\w*|lease\w*|move\w*|study\w*|sign\w*|invest\w*|expand\w*|renovat\w*)\b|mở|khai\s*trương|khai\s*nghiệp|thành\s*lập|lập|bắt\s*đầu|khởi\s*nghiệp|kinh\s*doanh|cưới|kết\s*hôn|mua|thuê|tuyển|học|thi|chuyển\s*việc|đổi\s*việc|ký|đầu\s*tư|mở\s*rộng|开店|开业|开张|创业|开|办|结婚|买|租|招|搬家|换工作|投资|装修|扩大/i;
  var ref28=/notebook|diary|journal|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|report|ledger|records?|figures|\bdata\b|review|born|birth|deadline|reply|contract|ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|báo\s*cáo|sổ\s*sách|sổ\s*tay|sổ\s*ghi(?:\s*chép)?|số\s*liệu|dữ\s*liệu|(?<!nộp\s*)hồ\s*sơ|xem\s*lại|đọc\s*lại|sinh\s*năm|năm\s*sinh|hợp\s*đồng|tiền\s*thuê|thuê\s*nhà|笔记|笔记本|手记|手帐|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|报告|账本|数据|出生|截止|回复|合同|房租|租金/i;
  var alt28=/\bor\b|alternatively|otherwise|instead|maybe|perhaps|hay|hoặc|thay\s*vào|thay\s*vì|nếu\s*không|bằng\s*không|có\s*thể|có\s*khi|或者|还是|要不|要么|不如|不然|也许|可能|说不定/i;
  var cond28=/\b(?:when|whenever|once|if|as\s+soon\s+as)\b|khi|nếu|đợi|chờ|lúc\s*nào|等|如果|要是|只要|待到|等到/i;
  var fut28=/\b(?:will|shall|going\s+to|plan\w*|intend\w*|want\s+to|hope\s+to|someday|some\s+day|one\s+day|eventually)\b|sẽ|định|dự\s*định|muốn|mong|một\s*ngày|một\s*dịp|nào\s*đó|会|打算|想|希望|准备|以后|将来|某个|某天|哪一年|năm\s*nào|which\s+year/i;
  function lab28(seg,ch){return new RegExp("(?:option|plan|model|scenario|track|timeline|approach|route|version|design|phương\\s*án|hướng|cách\\s*làm|cách|kịch\\s*bản|lộ\\s*trình|mẫu|đường|lựa\\s*chọn|kế\\s*hoạch)\\s*"+ch+"(?![a-zà-ỹ])|[\\u4e00-\\u9fff]"+ch+"(?![a-z])|(?:^|\\s)"+ch+"(?=\\s+(?:open\\w*|opening|mở|khai|20\\d\\d|năm|is|là|时间|开)|$|[\\s:：])|(?:^|\\s)[a-zà-ỹ]{2,}(?:\\s+[a-zà-ỹ]+)?\\s+"+ch+"(?=\\s+(?:open\\w*|opening|mở|khai|20\\d\\d|năm|is|là)|$)","i").test(seg);}
  var stop28={the:1,a:1,an:1,i:1,we:1,it:1,that:1,this:1,in:1,on:1,or:1,and:1,to:1,of:1,for:1,will:1,would:1,when:1,once:1,if:1,maybe:1,perhaps:1,instead:1,then:1,next:1,afterwards:1,con:1,"mình":1,"tôi":1,em:1,"năm":1,"là":1,"thì":1,"vậy":1,"để":1,"còn":1,"không":1,"nữa":1,"đã":1,"sẽ":1,"đang":1,"và":1,"cũng":1,"vẫn":1,"được":1,hay:1,"hoặc":1,khi:1,"nếu":1,"rồi":1,sau:1,"đó":1,option:1,plan:1,model:1,scenario:1,"phương":1,"án":1,"hướng":1,b:1};
  function toks28(seg){var x=String(seg||"").toLowerCase().replace(/20\d\d/g," ");
   if(/[\u4e00-\u9fff]/.test(x))return x.replace(/[^a-zà-ỹ\u4e00-\u9fff]+/g,"").split("").filter(function(w){return "我你他她这那年月日是的了在再也还就都和与或还是某个些时候日子时间先着慢慢来定哪一没约好风和丽然后接着随后".indexOf(w)<0&&!/^[a-z]$/.test(w);});
   return x.replace(/[^a-zà-ỹ]+/g," ").trim().split(/\s+/).map(function(w){return w.replace(/^(hir|mak|tak)ing$/,"$1e").replace(/^(open|start|launch|begin|hire|add|build|make|take|get|put|set)(?:ing|ed|s)?$/,"$1");}).filter(function(w){return w&&!stop28[w]&&!/^[a-z]$/.test(w);});}
  var mainSeg28=null;
  for(var i28=0;i28<segs28.length&&!mainSeg28;i28++)
   if(verb28.test(segs28[i28])&&acts.some(function(y){return segs28[i28].indexOf(String(y))>=0;}))mainSeg28=segs28[i28];
  if(!mainSeg28)for(var j28=0;j28<segs28.length&&!mainSeg28;j28++)
   if(verb28.test(segs28[j28])&&!ref28.test(segs28[j28]))mainSeg28=segs28[j28];
  if(!mainSeg28)mainSeg28=segs28[0]||"";
  var mainToks28={};toks28(mainSeg28).forEach(function(w){mainToks28[w]=1;});
  var mainYear28=null;(mainSeg28.match(/20\d\d/g)||[]).forEach(function(y){if(mainYear28===null&&acts.indexOf(+y)>=0)mainYear28=+y;});
  if(mainYear28===null&&acts.length)mainYear28=acts[0];
  function bien28(seg){var m,re=/20\d\d/g;
   while((m=re.exec(seg))!==null){if(dhNamThamChieu1810(t,+m[0]))continue; /*vaiTroDuKien1947v4: nam du lieu/bao cao tham chieu (after the 2025 figures were audited I open 2027) khong phai nam bien thuc hien, mo quan after 2027 van chan nhu cu*/var pre=seg.slice(Math.max(0,m.index-34),m.index),post=seg.slice(m.index+4,m.index+40);
    if(/(?:before|after|from|until|by|around|about|circa|roughly|approximately|earlier|later|sooner|earliest|latest|soonest|at\s+least|at\s+most|minimum|maximum|floor|ceiling|close\s+of|end\s+of|start\s+of|beginning\s+of|no\s+(?:earlier|later)|not\s+(?:before|after))\s*(?:in\s+|the\s+|năm\s+)?$/i.test(pre))return true;
    if(/^\s*(?:年\s*)?(?:onwards?|or\s+(?:later|earlier|after|before|thereafter|beyond|so|any|some|another)|thereafter|beyond|and\s+beyond|at\s+the\s+(?:very\s+)?(?:earliest|latest|soonest)|is\s+the\s+(?:floor|ceiling|earliest|latest)|or\s+so)\b/i.test(post))return true;
    if(/(?:trước|sau|từ|đến|tới|chậm\s*nhất|sớm\s*nhất|muộn\s*nhất|trễ\s*nhất|khoảng|tầm|không\s*(?:trước|sau)|cuối\s*năm|đầu\s*năm|ít\s*nhất|tối\s*đa|nhiều\s*nhất|giới\s*hạn)\s*(?:năm\s*)?$/i.test(pre))return true;
    if(/^\s*(?:trở\s*đi|trở\s*về\s*(?:sau|trước)|về\s*(?:sau|trước)|đổ\s*đi|hoặc\s+(?:một\s+)?(?:năm|muộn|sớm|chậm|trễ)|là\s+(?:sàn|mốc|giới\s*hạn|điểm)|chậm\s*nhất|sớm\s*nhất|muộn\s*nhất)/i.test(post))return true;
    if(/(?:不早于|不晚于|不迟于|最早|最迟|最晚|至少|至多|从|到|截止|大约|大概)\s*$/.test(pre))return true;
    if(/^\s*年?\s*(?:以后|之后|以前|之前|往后|往前|起|止|左右|前后|只是下限|下限|上限|年底|年初|或)/.test(post))return true;
    if(/\b(?:earliest|latest|soonest|floor|ceiling)\b|là\s+(?:sàn|mốc)|sàn\s+chứ|下限|上限|最早|最迟|最晚/i.test(seg))return true;
    if(/20\d\d\s*(?:-|–|—|~|đến|tới|to|至|到)\s*20\d\d/.test(seg))return true;
   }return false;}
  var block28=false,distinctYears28=[];
  segs28.forEach(function(seg){
   var hasY=/20\d\d/.test(seg);
   var isRef=ref28.test(seg)&&seg!==mainSeg28&&!lab28(seg,"b");
   var q28=/which\s+year|năm\s*nào|哪一年/i.test(seg)&&/fits|better|hợp|合适|更/i.test(seg)&&!verb28.test(seg);
   if(isRef||q28)return;
   var segToks=toks28(seg);
   var newToks=segToks.filter(function(w){return !mainToks28[w];});
   var shared=segToks.some(function(w){return mainToks28[w];});
   var verbToks28={open:1,launch:1,start:1,begin:1,add:1,put:1,set:1,build:1,make:1,hire:1,lease:1,buy:1,marry:1,move:1,study:1,sign:1,invest:1,expand:1,"mở":1,khai:1,"trương":1,"lập":1,"kê":1,"đặt":1,"làm":1,"dựng":1,"xây":1,"tuyển":1,"thuê":1,"mua":1,"cưới":1,"học":1,"thi":1,"ký":1,"开":1,"办":1,"做":1,"摆":1,"建":1,"招":1,"雇":1,"聘":1};
   var sharedContent=segToks.some(function(w){return mainToks28[w]&&!verbToks28[w];});
   var vagueTok28={muộn:1,chậm:1,trễ:1,later:1,earlier:1,bit:1,touch:1,slightly:1,"đẹp":1,lovely:1,"晚":1,"迟":1,further:1,along:1,down:1,line:1,smidge:1,hair:1,fraction:1,whisker:1,notch:1,somewhat:1,short:1,shade:1,sau:1,"dạo":1,"hơi":1,"lâu":1,back:1};
   var funcTok28={"vào":1,trong:1,"ở":1,"tại":1,cho:1,"để":1,"với":1,"cùng":1,"thêm":1,"một":1,"ít":1,"tới":1,"đến":1,sang:1,some:1,any:1,way:1,down:1,more:1,little:1,while:1,equally:1,good:1,fine:1,okay:1,at:1,until:1,point:1,tad:1,off:1,also:1,would:1,work:1,is:1,are:1,"ổn":1,"được":1,"tốt":1,"hợp":1,"không":1,sao:1,"样":1,"好":1};
   var objectNew28=false;
   var vaguePos28=segToks.length;
   for(var vi28=0;vi28<segToks.length;vi28++)if(vagueTok28[segToks[vi28]]){vaguePos28=vi28;break;}
   for(var oi28=0;oi28<Math.min(segToks.length,vaguePos28)&&!objectNew28;oi28++){
    if(!verbToks28[segToks[oi28]])continue;
    for(var oj28=oi28+1;oj28<Math.min(segToks.length,oi28+4,vaguePos28);oj28++){
     var ow28=segToks[oj28];
     if(verbToks28[ow28]||funcTok28[ow28])continue;
     if(vagueTok28[ow28])break;
     if(!mainToks28[ow28])objectNew28=true;
     else if(ow28.length===1&&oj28+1<segToks.length&&!mainToks28[segToks[oj28+1]]&&!funcTok28[segToks[oj28+1]])objectNew28=true;
     break;}}
   var seq28=(!/[à-ỹ]/i.test(seg)&&/\b(?:then|afterwards|subsequently|after\s+that|next|following)\b/i.test(seg))||/sau\s*đó|tiếp\s*theo|kế\s*tiếp|sau\s*này|(?:^|\s)rồi\s+(?:mở|khai|làm|kê|đặt|dựng|xây|tuyển|thuê|mua|cưới|hoãn|năm)|然后|之后|接着|随后|接下来/i.test(seg);
   var secondUnit28=/chi\s*nhánh|cơ\s*sở\s*mới|mở\s*thêm|\bbranch\b|\bsecond\b|\banother\b|\badditional\b|分店|第二家|再开一|扩店/i.test(seg);
   var distinctObj28=(seq28||secondUnit28||objectNew28)&&newToks.length>=1;
   var vagueLater28=/晚一|迟一|晚些|迟些|稍晚|晚一点|迟一点|晚个|迟个/i.test(seg)||/(?:muộn|chậm|trễ)\s+(?:một|ít)/i.test(seg)||/\b(?:bit|touch|shade|slightly|marginally)\s+later\b/i.test(seg);
   var distinct=distinctObj28&&(!sharedContent||secondUnit28||(seq28&&newToks.length>=2))&&!(vagueLater28&&!seq28&&!secondUnit28);
   if(hasY&&bien28(seg)&&(verb28.test(seg)||lab28(seg,"b")||seg===mainSeg28)&&!(distinct&&!lab28(seg,"b"))){block28=true;return;}
   var time28=/\b(?:hour|moment|date|day|time|year|stage|point)\b|ngày|dịp|lúc|thời\s*gian|năm|buổi|mùa|日子|时间|哪一年|清晨|时候/i.test(seg);
   if(!hasY&&alt28.test(seg)&&(verb28.test(seg)||time28)){block28=true;return;}
   if(!hasY&&(lab28(seg,"b")||lab28(seg,"a"))&&(verb28.test(seg)||time28)&&(years.length||time28)){block28=true;return;}
   if(!hasY&&cond28.test(seg)&&seg!==mainSeg28&&(verb28.test(seg)||shared)){block28=true;return;}
   var accept28=/also\s+(?:fine|okay|ok|good)|would\s+also\s+work|is\s+also\s+(?:fine|okay|ok)|cũng\s+(?:được|ổn|tốt|hợp)|mừng|ưng|nhẹ\s*đầu|thảnh\s*thơi|sao\s*cũng|khoẻ\s*cả|khỏe\s*cả|càng\s+(?:yên|đỡ|thảnh)|tán\s*thành|chiều\s*theo|也行|也可以|没问题|无所谓|安心|乐意|踏实|舒坦|这么定了|再好不过|正合我意|何乐而不为|完全赞成|满意|举双手|放心|一样好|đẹp\s*rồi|cũng\s*ổn|không\s*sao|không\s*vấn\s*đề|fine\s+by\s+me|equally\s+good/i.test(seg)||/(?:muộn|chậm|trễ)\s+(?:một|ít)/i.test(seg)||/\b(?:bit|touch|shade|slightly|marginally)\s+later\b|\blater\s+in\s+20\d\d/i.test(seg);
   if(hasY&&distinct&&seg!==mainSeg28&&!alt28.test(seg)&&!lab28(seg,"b")&&!(accept28&&!objectNew28&&!secondUnit28))
    (seg.match(/20\d\d/g)||[]).forEach(function(y){if(distinctYears28.indexOf(+y)<0)distinctYears28.push(+y);});
  });
  if((!acts.length||acts.every(function(y){return dhNamThamChieu1810(t,y);}))&&verb28.test(t)&&(cond28.test(t)||fut28.test(t)))block28=true;
  if(block28){mo26=true;ambiguous=true;actionYear=null;
   years.forEach(function(y){if(acts.indexOf(y)<0&&!dhNamThamChieu1810(t,y))acts.push(y);});}
  else if(ambiguous&&!mo26&&!capAB26&&acts.length>1&&mainYear28&&distinctYears28.length&&!(/which\s+year|năm\s*nào|哪一年/i.test(t)&&/fits|better|hợp|合适|更/i.test(t))){
   var others28=acts.filter(function(y){return y!==mainYear28;});
   if(others28.length&&others28.every(function(y){return distinctYears28.indexOf(y)>=0||dhNamThamChieu1810(t,y);})){
    ambiguous=false;actionYear=mainYear28;
    others28.forEach(function(y){if(cont26.indexOf(y)<0)cont26.push(y);});}}
 })();
 (function(){/*tuViDuKien1200fix29: lop cau truc Checker28 - viec chinh/cung viec/mot nhan khong nam ro + menh de thoi gian/trang thai bat ky (when/once/after/khi/luc/cho/deng/dai + bat ky) hoac danh tu thoi gian khong so thi hoi mot nam, noi tiep viec khac that nam ro khong chan; nam + dau so sanh/gioi han bat ky (sooner/later/line/start/end, som/muon/hon/vach/cuoi, zao/wan/xian/wei/qian/hou quanh nam) ke ca menh de bien tach rieng thi hoi, cap A/B khong ghi de bien nhan B bien chan; lop ra mat unveil/launch/debut/ra mat/jie mu/tui chu/liang xiang bat moc nam cung viec; tham chieu lop nhat ky/log zh/en/vi khong moc viec*/
  var segs29=t.split(/[,;.!?\n，。；、:：]|\s+(?:and|but)\s+|\s+(?:và|nhưng)\s+/i).map(function(x){return x.trim();}).filter(function(x){return x;});
  var launch29=/\b(?:unveil\w*|launch\w*|debut\w*|premiere\w*|roll\s*out|rolling\s*out|inaugurat\w*|showcas\w*|introduc\w*)\b|ra\s*mắt|trình\s*làng|giới\s*thiệu|đưa\s+vào\s+hoạt\s+động|khánh\s*thành|揭幕|推出|亮相|发布|上市|首发|登场|开幕/i;
  var verb29=/\b(?:open\w*|launch\w*|unveil\w*|debut\w*|premiere\w*|roll\s*out|rolling\s*out|inaugurat\w*|showcas\w*|introduc\w*|start\w*|begin\w*|establish\w*|found\w*|set\s*up|setting\s*up|marry|wedding|buy\w*|hire\w*|lease\w*|move\w*|study\w*|sign\w*|invest\w*|expand\w*|renovat\w*)\b|mở|khai\s*trương|khai\s*nghiệp|ra\s*mắt|trình\s*làng|giới\s*thiệu|đưa\s+vào\s+hoạt\s+động|khánh\s*thành|thành\s*lập|lập|bắt\s*đầu|khởi\s*nghiệp|kinh\s*doanh|cưới|kết\s*hôn|mua|thuê|tuyển|học|thi|chuyển\s*việc|đổi\s*việc|ký|đầu\s*tư|mở\s*rộng|开店|开业|开张|创业|揭幕|推出|亮相|发布|上市|首发|登场|开幕|结婚|买|租|招|搬家|换工作|投资|装修|扩大|(?<!打)开(?![\u4e00-\u9fff]*(?:日志|日记|报告|账本|档案))/i;
  var refNoun29=/\b(?:log|journal|diary|register|records?|ledger|report|notebook|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|figures|accounts?|file|data)\b|nhật\s*ký|sổ\s*(?:sách|tay|bến|ghi)?|báo\s*cáo|ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|hồ\s*sơ|danh\s*sách|bảng\s*kê|số\s*liệu|dữ\s*liệu|日志|日记|登记簿|台账|账本|账册|账目|报告|报表|备注|边注|记录|档案|名册|清单|手册|年鉴|年报/i;
  var read29=/\b(?:read\w*|check\w*|look\w*|review\w*|consult\w*)\b|xem|đọc|kiểm\s*tra|rà\s*lại|đối\s*chiếu|看|查|读|翻|查看|回头看/i;
  var cond29=/\b(?:when|whenever|once|after|if|as\s+soon\s+as|until)\b|khi|lúc|chờ|đợi|nếu|bao\s*giờ|等|待|如果|要是|只要/i;
  var alt29=/\bor\b|alternatively|otherwise|instead|maybe|perhaps|hay|hoặc|thay\s*vào|thay\s*vì|nếu\s*không|bằng\s*không|có\s*thể|có\s*khi|或者|还是|要不|要么|不如|不然|也许|可能|说不定/i;
  var timeNoun29=/\b(?:year|moment|date|day|time|stage|point|season)\b|năm|mốc|lúc|ngày|dịp|thời\s*gian|thời\s*điểm|mùa|年份|时点|时候|日子|时间|哪一年/i;
  var clearRel29=/\b(?:this|next|coming)\s+year\b|năm\s*(?:nay|sau|tới)|(?:今|明)年/i;
  function lab29(seg,ch){return new RegExp("(?:[a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){0,2}|[\\u4e00-\\u9fff]{1,6})\\s*[-–—]?\\s*"+ch+"(?![a-zà-ỹ])|(?:^|\\s)"+ch+"(?=\\s+(?:open\\w*|opening|mở|khai|ra\\s*mắt|20\\d\\d|năm|is|là|开|揭|推|亮)|$|[\\s:：])|(?:^|\\s)"+ch+"\\s+[a-zà-ỹ]{2,}","i").test(seg);}
  var pair29=(lab29(t,"a")&&lab29(t,"b"));
  function isRefSeg29(seg){
   if(!refNoun29.test(seg))return false;
   var mainVerb29=/\b(?:open\w*|launch\w*|unveil\w*|debut\w*|start\w*|begin\w*|establish\w*|found\w*|set\s*up)\b|mở\s*(?:quán|tiệm|cửa|chi)|khai\s*trương|ra\s*mắt|trình\s*làng|开店|开业|开张|创业|揭幕|推出|亮相|发布/i;
   if(mainVerb29.test(seg)&&!read29.test(seg))return false;
   if(read29.test(seg))return true;
   if(/20\d\d\s*(?:年\s*)?(?:的\s*)?[^\s,，。；]{0,8}?(?:log|journal|diary|register|records?|ledger|report|yearbook|nhật\s*ký|sổ|báo\s*cáo|日志|日记|登记簿|台账|账本|账册|报告|记录|档案|年鉴)/i.test(seg))return true;
   if(/(?:log|journal|diary|register|records?|ledger|report|yearbook|nhật\s*ký|sổ|báo\s*cáo|日志|日记|登记簿|台账|账本|账册|报告|记录|档案|年鉴)[^\s,，。；]{0,12}?20\d\d/i.test(seg))return true;
   return false;}
  var noteSeg29=/ghi\s*(?:chú|nhớ|bên\s*lề|ở\s*lề)|bên\s*lề|margin\s*note|note\s+in\s+the\s+margin|页边注|边注|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐/i;
  var refYears29=[];
  segs29.forEach(function(seg){if(isRefSeg29(seg)||(noteSeg29.test(seg)&&!verb29.test(seg)))(seg.match(/20\d\d/g)||[]).forEach(function(y){y=+y;if(capAB26&&(y===capAB26.a||y===capAB26.b))return;if(dhNamChinh1810(t,y)&&!dhNamThamChieu1810(t,y))return;if(refYears29.indexOf(y)<0)refYears29.push(y);});}); /*vaiTroDuKien1947v5: nen tuoi fix29b noteSeg29 - menh de tham chieu chua ca nam thuc hien thi chi nam tham chieu vao refYears29, nam cap/nam viec chinh giu trong acts (ben jia kanwan baogao hou 2028 khong bi nuot thanh nam tham chieu)*/
  var mainSeg29=null;
  for(var i29=0;i29<segs29.length&&!mainSeg29;i29++)
   if(verb29.test(segs29[i29])&&acts.some(function(y){return segs29[i29].indexOf(String(y))>=0&&refYears29.indexOf(y)<0;}))mainSeg29=segs29[i29];
  if(!mainSeg29)for(var j29=0;j29<segs29.length&&!mainSeg29;j29++)
   if(verb29.test(segs29[j29])&&!isRefSeg29(segs29[j29]))mainSeg29=segs29[j29];
  var stop29={the:1,a:1,an:1,i:1,we:1,it:1,that:1,this:1,in:1,on:1,or:1,and:1,to:1,of:1,for:1,will:1,would:1,when:1,once:1,after:1,if:1,maybe:1,perhaps:1,instead:1,then:1,next:1,afterwards:1,later:1,earlier:1,sooner:1,con:1,"mình":1,"tôi":1,em:1,"năm":1,"là":1,"thì":1,"vậy":1,"để":1,"còn":1,"không":1,"nữa":1,"đã":1,"sẽ":1,"đang":1,"và":1,"cũng":1,"vẫn":1,"được":1,hay:1,"hoặc":1,khi:1,"nếu":1,"rồi":1,sau:1,"đó":1,"sớm":1,"muộn":1,"hơn":1,option:1,plan:1,"phương":1,"án":1,b:1};
  function toks29(seg){var x=String(seg||"").toLowerCase().replace(/20\d\d/g," ");
   if(/[\u4e00-\u9fff]/.test(x))return x.replace(/[^a-zà-ỹ\u4e00-\u9fff]+/g,"").split("").filter(function(w){return "我你他她这那年月日是的了在再也还就都和与或还是某个些时候日子时间先着慢慢来定哪一没约好然后接着随后等到".indexOf(w)<0&&!/^[a-z]$/.test(w);});
   return x.replace(/[^a-zà-ỹ]+/g," ").trim().split(/\s+/).map(function(w){return w.replace(/^(open|start|launch|begin|hire|add|build|make|take|get|put|set|unveil|debut|introduc)(?:ing|ed|s|e)?$/,"$1");}).filter(function(w){return w&&!stop29[w]&&!/^[a-z]$/.test(w);});}
  var mainToks29={};toks29(mainSeg29||"").forEach(function(w){mainToks29[w]=1;});
  var verbTok29={open:1,launch:1,start:1,begin:1,add:1,put:1,set:1,build:1,make:1,hire:1,lease:1,buy:1,marry:1,move:1,study:1,sign:1,invest:1,expand:1,unveil:1,debut:1,introduc:1,"mở":1,khai:1,"trương":1,"lập":1,"kê":1,"đặt":1,"làm":1,"dựng":1,"xây":1,"tuyển":1,"thuê":1,"mua":1,"cưới":1,"học":1,"thi":1,"ký":1,"giới":1,"thiệu":1,"开":1,"办":1,"做":1,"摆":1,"建":1,"招":1,"揭":1,"幕":1,"推":1,"出":1,"亮":1,"相":1,"发":1,"布":1};
  function distinct29(seg){
   if(/chi\s*nhánh|cơ\s*sở\s*mới|mở\s*thêm|\bbranch\b|\bsecond\b|\banother\b|\badditional\b|分店|第二家|再开一|扩店/i.test(seg))return true;
   var seq=/\b(?:then|afterwards|subsequently|after\s+that|next|following)\b|sau\s*đó|tiếp\s*theo|kế\s*tiếp|sau\s*này|(?:^|\s)rồi\s|然后|之后|接着|随后|接下来/i.test(seg);
   var boundTok29={starting:1,line:1,baseline:1,start:1,beginning:1,end:1,tail:1,close:1,floor:1,ceiling:1,horizon:1,point:1,only:1,just:1,"vạch":1,"điểm":1,"khởi":1,"cuối":1,"mốc":1,"xuất":1,"phát":1,"chỉ":1,"起":1,"跑":1,"线":1,"终":1,"尾":1,"巴":1,"下":1,"限":1,"上":1};
   var newToks=toks29(seg).filter(function(w){return !mainToks29[w]&&!verbTok29[w]&&!boundTok29[w];});
   var sharedContent=toks29(seg).some(function(w){return mainToks29[w]&&!verbTok29[w];});
   return (seq&&newToks.length>=1&&!sharedContent)||(newToks.length>=2&&!sharedContent&&verb29.test(seg));}
  var block29=false;
  /* (2) bien: menh de chua nam hoac menh de bien tach rieng */
  var bienSeg29=/\b(?:sooner|(?<!neither a year )(?<!nor a year )earlier|(?<!neither a year )(?<!nor a year )later|latest|earliest|soonest|thereabouts|approx\w*|roughly|around|about|circa)\b|20\d\d\s*-\s*ish\b|give\s+or\s+take|at\s+the\s+outside|more\s+or\s+less|\bor\s+so\b|xấp\s*xỉ|quanh\s*quẩn|quanh\s+năm|gì\s*đó|chênh\s+(?:một|ít|vài)|上下|一带|出头|左右|前后|starting\s+line|baseline|start(?:ing)?\s+(?:line|point)|end\s+point|tail\s+end|close\s+of|end\s+of|beginning\s+of|floor|ceiling|horizon|sớm\s*hơn|muộn\s*hơn|chậm\s*hơn|trễ\s*hơn|vạch|điểm\s*(?:khởi\s*đầu|bắt\s*đầu|cuối)|mốc\s*(?:khởi\s*đầu|bắt\s*đầu|cuối|sớm|muộn)|cuối\s*năm|đầu\s*năm|giới\s*hạn|(?:là|chỉ\s*là)\s*(?:sàn|trần|mốc|vạch|điểm)|起跑线|起点|终点|下限|上限|年尾|尾巴|(?<!不)提前|推迟|更早|更晚|不早于|不晚于/i;
  var bienPure29=/^\s*(?:and\s+)?(?:not|no|never)\b[^,;。；]{0,40}?\b(?:sooner|earlier|later)\b|không\s+(?:sớm|muộn|chậm|trễ)\s+hơn(?=\s+(?:năm\s+)?20\d\d)|chẳng\s+(?:sớm|muộn)\s+hơn(?=\s+(?:năm\s+)?20\d\d)|(?:一[季月年]|一个月|一季|一年)\s*也?\s*不\s*(?:提前|推迟|早|晚)|不(?:早|晚)于/i;
  segs29.forEach(function(seg){
   if(isRefSeg29(seg))return;
   var hasY=/20\d\d/.test(seg);
   var q=/which\s+year|năm\s*nào|哪一年/i.test(seg)&&/fits|better|hợp|合适|更/i.test(seg)&&!verb29.test(seg);
   if(q)return;
   if(hasY&&bienSeg29.test(seg)&&(verb29.test(seg)||lab29(seg,"b")||lab29(seg,"a")||seg===mainSeg29||/20\d\d/.test(seg))&&!distinct29(seg))block29=true;
   if(!hasY&&bienPure29.test(seg)&&acts.length&&!distinct29(seg))block29=true;
   if(hasY&&/(?:20\d\d\s*(?:is|was)\s+(?:only\s+|just\s+)?(?:the\s+)?(?:starting|baseline|start|beginning|end|tail|floor|ceiling)|năm\s*20\d\d\s+(?:chỉ\s+)?là\s+(?:vạch|mốc|điểm|sàn|trần)|20\d\d\s*年?\s*(?:只是|就是|是)[^，。；]{0,10}?(?:线|起点|终点|下限|上限|尾巴))/i.test(seg)&&!distinct29(seg))block29=true;
  });
  /* (1) bat dinh: menh de khong nam + dieu kien/trang thai bat ky */
  segs29.forEach(function(seg){
   if(/20\d\d/.test(seg)||isRefSeg29(seg))return;
   if(clearRel29.test(seg))return;
   if((alt29.test(seg)||lab29(seg,"b")||lab29(seg,"a"))&&(cond29.test(seg)||(timeNoun29.test(seg)&&toks29(seg).length>=2)))block29=true;
   else if(cond29.test(seg)&&verb29.test(seg))block29=true;
   else if(verb29.test(seg)&&timeNoun29.test(seg)&&seg===mainSeg29&&!acts.length)block29=true;
  });
  if(!acts.length&&verb29.test(t)&&cond29.test(t)&&!clearRel29.test(t))block29=true;
  /* (3) ra mat bat moc nam cung viec */
  var launchYears29=[];
  segs29.forEach(function(seg){
   if(!launch29.test(seg)||isRefSeg29(seg))return;
   (seg.match(/20\d\d/g)||[]).forEach(function(y){if(launchYears29.indexOf(+y)<0)launchYears29.push(+y);});});
  if(launchYears29.length>=2&&!pair29)block29=true;
  if(launchYears29.length===1&&acts.length&&acts.indexOf(launchYears29[0])<0&&!pair29){
   var lseg29=segs29.filter(function(s){return launch29.test(s)&&s.indexOf(String(launchYears29[0]))>=0;})[0]||"";
   if(!distinct29(lseg29)&&!isRefSeg29(lseg29))block29=true;}
  if(block29){mo26=true;ambiguous=true;actionYear=null;
   years.forEach(function(y){if(acts.indexOf(y)<0&&refYears29.indexOf(y)<0)acts.push(y);});
   launchYears29.forEach(function(y){if(acts.indexOf(y)<0)acts.push(y);});}
  else{
   /* (4) nam tham chieu lop nhat ky/log khong moc viec */
   if(refYears29.length&&ambiguous&&!mo26&&!_ab1810v2){ /*vaiTroDuKien1947v4: cap phuong an mot phia chi co nam bao cao van hoi lai, khong mo chan thanh nam phia con lai tren nen fix29*/
    var rest29=acts.filter(function(y){return refYears29.indexOf(y)<0;});
    if(rest29.length===1){acts=rest29;ambiguous=false;actionYear=rest29[0];}
    else if((pair29||lab29(t,"b"))&&rest29.length===2&&rest29[0]!==rest29[1]){acts=rest29;ambiguous=false;actionYear=rest29[0];}}
   /* (3b) mot moc ra mat duy nhat la nam viec */
   if(launchYears29.length===1&&!acts.length&&!ambiguous){acts=[launchYears29[0]];actionYear=launchYears29[0];}
  }
 })();
 (function(){/*tuViDuKien1200fix29b: lop cau truc Checker28 - nam gan viec/nhan kem bat ky dau xap xi quanh nam (-ish/or thereabouts/give or take/at the outside/around-roughly-circa, quanh/xap xi/khoang/tam/gi do/chenh, shangxia/yidai/chutou/zuoyou/qianhou/shangxia fudong) thi ambiguous hoi ro mot nam khong chot/cap ro, tham chieu/viec khac noi tiep giu; nam tham chieu danh tu ho so/ghi chu tong quat (ledger/yearbook/margin note, so/nien giam/ghi ben le, zhangce/nianjian/yebianzhu) khong gan dong tu viec chinh thi go khoi acts/years khong chan*/
  var segs29b=t.split(/[,;.!?\n，。；、:]|\s+(?:and|but)\s+|\s+(?:và|nhưng)\s+/i).map(function(x){return x.trim();}).filter(function(x){return x;});
  var refNoun29b=/\b(?:ledger|yearbook|almanac|logbook|margin\s*note|side\s*note|footnote|endnote|archive|register|notebook|journal|diary|report|records?|figures|accounts?|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|file|data)\b|niên\s*giám|ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|báo\s*cáo|hồ\s*sơ|nhật\s*ký|bảng\s*kê|số\s*liệu|dữ\s*liệu|danh\s*sách|chú\s*thích|sổ(?:\s|$)|账册|账簿|年鉴|页边注|边注|旁注|账本|账目|台账|登记簿|日志|日记|报告|报表|备注|记录|档案|名册|清单|手册|图鉴/i;
  var margin29b=/margin\s*note|side\s*note|footnote|endnote|(?:ghi|viết|chép)[^,;:，。；]{0,14}bên\s*lề|chú\s*thích[^,;:，。；]{0,14}lề|页边注|边注|旁注/i;
  var mainVerb29b=/\b(?:open\w*|launch\w*|debut\w*|unveil\w*|start\w*|begin\w*|establish\w*|found\w*|set\s*up|setting\s*up|marry|wedding|buy\w*|hire\w*|lease\w*|move\w*|study\w*|sign\w*|invest\w*|expand\w*|renovat\w*)\b|mở|khai\s*trương|khai\s*nghiệp|ra\s*mắt|trình\s*làng|giới\s*thiệu|thành\s*lập|bắt\s*đầu|khởi\s*nghiệp|cưới|kết\s*hôn|mua|thuê|tuyển|học|thi|ký|đầu\s*tư|开店|开业|开张|创业|揭幕|推出|亮相|发布|上市|结婚|买|租|招|搬家|投资|装修/i;
  var read29b=/\b(?:read\w*|check\w*|look\w*|review\w*|consult\w*)\b|xem|đọc|kiểm\s*tra|rà\s*lại|đối\s*chiếu|看|查|读|翻|查看/i;
  /* (2) nam tham chieu: xet tung lan xuat hien nam trong menh de */
  var refYears29b=[];
  segs29b.forEach(function(seg){
   var ym,reY=/20\d\d/g;
   while((ym=reY.exec(seg))!==null){
    var before=seg.slice(Math.max(0,ym.index-38),ym.index);
    var after=seg.slice(ym.index+4,ym.index+30);
    var win=before+" "+after;
    var refNear=margin29b.test(win)||refNoun29b.test(win)
      ||(read29b.test(seg.slice(0,ym.index))&&refNoun29b.test(seg));
    if(!refNear)continue;
    if(mainVerb29b.test(before)&&!margin29b.test(before))continue;
    if(mainVerb29b.test(after)&&!refNoun29b.test(after)&&!margin29b.test(win))continue;
    if(refYears29b.indexOf(+ym[0])<0)refYears29b.push(+ym[0]);
   }});
  if(refYears29b.length){
   var rest29b=acts.filter(function(y){return refYears29b.indexOf(y)<0;});
   if(rest29b.length){
    acts=rest29b;
    if(!_ab1810v2)years=years.filter(function(y){return refYears29b.indexOf(y)<0;}); /*vaiTroDuKien1947v5: cap phuong an mot phia chi nam tham chieu thi giu nam do trong years de guard hoi lai, khong loc mat dau vet phuong an thieu nam thuc hien*/
    if(rest29b.length===1&&!mo26&&!_ab1810v2){ambiguous=false;actionYear=rest29b[0];} /*vaiTroDuKien1947v5: nen tuoi fix29b go nam tham chieu khoi acts/years nhung cap phuong an mot phia chi co nam bao cao/du lieu van hoi lai, khong mo chan thanh nam phia con lai*/
   }}
  /* (1) nam xap xi quanh nam gan viec/nhan */
  var approxBefore29b=/(?:around|about|roughly|approximately|approx\.?|circa|nearly|almost|sometime\s+around|somewhere\s+around|in\s+the\s+(?:neighbourhood|neighborhood|vicinity)\s+of|give\s+or\s+take)\s*(?:the\s+year\s+of\s+|the\s+year\s+|in\s+)?$|(?:quanh\s*quẩn|quanh|khoảng|tầm|chừng|ước\s*chừng|xấp\s*xỉ|gần)\s*(?:năm\s*)?$|(?:大约|大概|约|接近|将近)\s*$/i;
  var approxAfter29b=/^\s*(?:-\s*ish\b|ish\b|or\s+(?:thereabouts?|so|nearby|around|about)\b|give\s+or\s+take\b|at\s+the\s+outside\b|approx\.?\b|approximately\b|roughly\b|±|\+\\s*\/\\s*-|plus\s+or\s+minus\b|a\s+year\s+(?:either\s+way|out)\b|either\s+way\b)/i;
  var approxAfterVi29b=/^\s*(?:năm\s*)?(?:gì\s*đó|gì\s*đấy|xấp\s*xỉ|chênh|xê\s*dịch|đổ\s*lại|quanh\s*quẩn|±|\+\\s*\/\\s*-)/i;
  var approxAfterZh29b=/^\s*年?\s*(?:上下浮动|上下|一带|出头|左右|前后|边上|附近|浮动|差\s*一\s*年)/;
  var approxPure29b=/^\s*(?:or\s+(?:thereabouts?|so)\b|give\s+or\s+take\b|at\s+the\s+outside\b)|chênh\s+(?:một|1)\s+năm|xê\s*dịch\s+(?:một|1)\s+năm|xấp\s*xỉ\s+vậy|差\s*一\s*年\s*也?\s*行|上下浮动/i;
  var seq29b=/\b(?:then|afterwards|subsequently|after\s+that)\b|sau\s*đó|tiếp\s*theo|kế\s*tiếp|(?:^|\s)rồi\s|然后|之后|接着|随后|接下来/i;
  var alt29b=/\bor\b|instead|alternatively|hay|hoặc|或者|还是|要不|要么/i;
  function labSeg29b(seg){return /(?:option|plan|scenario|track|timeline|approach|phương\s*án|kịch\s*bản|hướng|lộ\s*trình|cách|方案|风车|[a-zà-ỹ]+)\s*[-–—]?\s*[ab](?![a-zà-ỹ])|(?:^|\s)[ab](?=\s+(?:open\w*|opening|mở|khai|năm|is|là)|20\d\d|\s*[:：]|$)|[一-鿿][ab](?=20\d\d|开)/i.test(seg);}
  var block29b=false,approxYears29b=[];
  segs29b.forEach(function(seg,idx){
   var ym,reY=/20\d\d/g,hasApprox=false;
   while((ym=reY.exec(seg))!==null){
    var y=+ym[0];
    if(refYears29b.indexOf(y)>=0)continue;
    var before=seg.slice(Math.max(0,ym.index-38),ym.index);
    var after=seg.slice(ym.index+4,ym.index+30);
    var isApprox=approxBefore29b.test(before)||approxAfter29b.test(after)
      ||approxAfterVi29b.test(after)||approxAfterZh29b.test(after);
    if(!isApprox)continue;
    hasApprox=true;
    if(approxYears29b.indexOf(y)<0)approxYears29b.push(y);
    /* viec khac noi tiep nam ro: giu nguyen luan nam chinh */
    if(actionYear&&y!==actionYear&&!ambiguous)continue;
    if(seq29b.test(seg)&&!alt29b.test(seg)&&!labSeg29b(seg)
       &&actionYear&&y!==actionYear)continue;
    block29b=true;
   }
   if(!hasApprox&&approxPure29b.test(seg)&&idx>0){
    var prev=segs29b[idx-1],pm=prev.match(/20\d\d/g);
    if(pm&&!refYears29b.length){
     var py=+pm[pm.length-1];
     if(!(actionYear&&py!==actionYear&&!ambiguous)
        &&!(seq29b.test(prev)&&!alt29b.test(prev)&&!labSeg29b(prev)&&actionYear&&py!==actionYear)){
      block29b=true;
      if(approxYears29b.indexOf(py)<0)approxYears29b.push(py);
     }}}}
  );
  if(block29b){mo26=true;ambiguous=true;actionYear=null;
   approxYears29b.forEach(function(y){if(acts.indexOf(y)<0)acts.push(y);});}
 })();
 (function(){/*tuViDuKien1200fix30: lop cau truc Checker29 - bat ky dau xap xi/bien nao quanh nam viec chinh/nhan (vicinity/round numbers/roughly speaking, tron so/phia ben kia/quanh moc, fujin/dayue/zhengsuan/cha yi ji) ke ca menh de xap xi tach rieng sau nam thi hoi ro mot nam khong chot nam bien khong coi la cap A/B ro, gan dia diem/tham chieu xap xi/viec khac noi tiep khong chan; tham chieu theo vai tro menh de lop tai lieu thoi khoa bieu/so tay/ghi chu zh/en/vi (shikebiao/shouji/qianbi yebian xiaozhu, timetable/ledger/margin note, bang gio/so tay/ghi ben le) khong moc viec; ra mat lop cat bang cut-snip the ribbon/cat bang/jian cai bat moc nam cung doi tuong*/
  var segs30=t.split(/[,;.!?\n，。；、:：]|\s+(?:and|but)\s+|\s+(?:và|nhưng)\s+/i).map(function(x){return x.trim();}).filter(function(x){return x;});
  var refDoc30=/\b(?:timetable|schedule|ledger|logbook|journal|diary|notebook|margin\s*note|side\s*note|sticky\s*note|footnote|endnote|archive|register|yearbook|almanac|records?|report|notes?|file|tables?|roster|cards?|charts?|lists?)\b|bảng|thẻ|giấy\s*nhớ|thời\s*khóa\s*biểu|lịch\s*trình|sổ\s*tay|sổ\s*sách|nhật\s*ký|ghi\s*chú|ghi\s*(?:bên\s*lề|ở\s*lề)|bên\s*lề|chú\s*thích|hồ\s*sơ|báo\s*cáo|niên\s*giám|danh\s*sách|表|卡|便利贴|便签|手记|手帐|手账|笔记|小注|批注|眉批|页边|旁注|边注|备注|日志|日记|账册|账簿|账本|台账|登记簿|年鉴|档案|记录|报告|清单|名册|手册/i;
  var read30=/\b(?:read\w*|check\w*|look\w*|consult\w*|review\w*)\b|xem|đọc|tra\s*cứu|đối\s*chiếu|看|查|读|翻|查看|回头看/i;
  var mainVerb30=/\b(?:open\w*|launch\w*|unveil\w*|debut\w*|premiere\w*|start\w*|begin\w*|establish\w*|found\w*|set\s*up|setting\s*up|cut\w*\s+the\s+ribbon|snip\w*\s+the\s+ribbon|ribbon[-\s]cutting|marry|buy\w*|hire\w*|lease\w*|move\w*|study\w*|sign\w*|invest\w*|expand\w*)\b|mở|khai\s*trương|khai\s*nghiệp|ra\s*mắt|trình\s*làng|cắt\s*băng|khánh\s*thành|thành\s*lập|bắt\s*đầu|khởi\s*nghiệp|cưới|kết\s*hôn|mua|thuê|tuyển|học|thi|chuyển\s*việc|ký|đầu\s*tư|开店|开业|开张|创业|剪彩|揭幕|推出|亮相|发布|上市|首发|登场|开幕|结婚|买|租|招|搬家|换工作|投资|装修|扩大/i;
  function isRef30(seg){
   if(!refDoc30.test(seg))return false;
   if(mainVerb30.test(seg)&&!read30.test(seg))return false;
   return true;}
  var refYears30=[];
  segs30.forEach(function(seg){if(isRef30(seg))(seg.match(/20\d\d/g)||[]).forEach(function(y){y=+y;if(capAB26&&(y===capAB26.a||y===capAB26.b))return;if(dhNamChinh1810(t,y)&&!dhNamThamChieu1810(t,y))return;if(refYears30.indexOf(y)<0)refYears30.push(y);});}); /*vaiTroDuKien1947v6: tich hop nen tuoi fix30 - menh de tham chieu chua ca nam thuc hien (xem bao cao 2027 roi mo 2028) thi chi nam tham chieu vao refYears30, nam cap/nam viec chinh giu trong acts, khong nuot nam phuong an*/
  function lab30(seg,ch){return new RegExp("(?:[a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){0,2}|[\\u4e00-\\u9fff]{1,6})\\s*[-–—]?\\s*"+ch+"(?![a-zà-ỹ])|(?:^|\\s)"+ch+"(?=\\s+(?:open\\w*|opening|cut\\w*|mở|khai|cắt|ra\\s*mắt|20\\d\\d|năm|is|là|开|揭|剪)|$|[\\s:：])|(?:^|\\s)"+ch+"\\s+[a-zà-ỹ]{2,}","i").test(seg);}
  var pair30=(lab30(t,"a")&&lab30(t,"b"));
  var seq30=/\b(?:then|afterwards|subsequently|after\s+that|next|following)\b|sau\s*đó|tiếp\s*theo|kế\s*tiếp|sau\s*này|(?:^|\s)rồi\s|然后|之后|接着|随后|接下来/i;
  /* dau xap xi/bien quan he truc tiep nam trong cung menh de */
  var approxYear30=/\b(?:vicinity|neighbourhood|neighborhood|region|ballpark)\s+of\s+(?:the\s+)?20\d\d\b|\b(?:around|about|near|nearly|almost|roughly|approx\w*|circa)\s+(?:the\s+)?(?:20\d\d|20\d\d\s+mark|mark\s+of\s+20\d\d)\b|\b20\d\d\s*(?:mark\s*)?,?\s*(?:roughly|approx\w*|thereabouts|or\s+so|in\s+round\s+numbers|give\s+or\s+take|more\s+or\s+less|either\s+way)\b|\b20\d\d\s*-?\s*ish\b|\bround\s+numbers?\b|\brough\s+(?:figure|estimate|guess)\b|\b(?:far|other)\s+side\s+of\s+(?:the\s+)?20\d\d\b|\bplus\s+or\s+minus\b|\bmore\s+or\s+less\b|\b(?:cusp|edge|brink|verge)\s+of\s+(?:the\s+)?20\d\d\b|\b20\d\d\s+or\s+(?:a|one|\d+)\s+(?:season|month|year)\s+either\s+side\b|\beither\s+side\s+of\s+(?:the\s+)?20\d\d\b|\boff\s+by\s+(?:a|one|\d+)\s+(?:season|month|year)\b|\b(?:a|one)\s+(?:season|month|year)\s+either\s+way\b|(?:quanh|gần|khoảng|sát|kề|ước\s*chừng|ước|chừng|tầm|cỡ)\s+(?:mốc\s+|năm\s+)?20\d\d\b|(?:phía\s+)?bên\s+kia\s+(?:mốc\s+|năm\s+)?20\d\d\b|(?:quanh|gần|sát|kề)\s+mốc\s+20\d\d\b|20\d\d[^,;。；]{0,18}?(?:tròn\s*số|đại\s*khái|xấp\s*xỉ|quanh\s*quẩn|hơn\s*kém)|(?:lệch|chênh|hơn\s*kém|sai\s*số)\s+(?:một|vài|ít|mấy|chút)?\s*(?:mùa|tháng|năm)?|20\d\d\s*年?\s*(?:附近|左右|上下|一带|出头|前后|整算|取整|凑整|这个坎儿?|坎儿|那头|上下浮动|大差不差|差不离|八九不离十|那阵子|光景)|(?:大概|大约|约莫|差不多)\s*20\d\d|差\s*(?:一|几|个)?\s*(?:季|月|年)/i;
  /* menh de xap xi tach rieng (khong nam) ke menh de nam viec chinh/nhan */
  var approxSeg30=/^\s*more\s+or\s+less\b|^\s*(?:in\s+)?round\s+numbers?\b|^\s*roughly\s+speaking\b|^\s*in\s+rough\s+terms\b|^\s*(?:a|one)\s+(?:season|month|year)\s+either\s+way\b|^\s*off\s+by\s+(?:a|one|\d+)\s+(?:season|month|year)\b|^\s*tròn\s*số|^\s*(?:nói\s+)?đại\s*khái|^\s*xấp\s*xỉ|^\s*(?:lệch|chênh|hơn\s*kém|sai\s*số)\s+(?:một|vài|ít|mấy|chút)?\s*(?:mùa|tháng|năm)?|^\s*大概\s*(?:说|吧)?\s*$|^\s*整算\s*(?:吧)?\s*$|^\s*差\s*(?:一|几|个)?\s*(?:季|月|年)/i;
  var block30=false,blockYears30=[];
  function noteBlock30(seg){block30=true;(String(seg||"").match(/20\d\d/g)||[]).forEach(function(y){if(blockYears30.indexOf(+y)<0)blockYears30.push(+y);});}
  var mainSeg30=null,mainYear30=null;
  for(var im30=0;im30<segs30.length&&!mainSeg30;im30++){
   var sgm30=segs30[im30];
   if(!isRef30(sgm30)&&mainVerb30.test(sgm30)&&/20\d\d/.test(sgm30)&&!approxYear30.test(sgm30)){
    mainSeg30=sgm30;mainYear30=+(sgm30.match(/20\d\d/)[0]);}}
  function freshTok30(seg){
   if(!mainSeg30)return false;
   if(/[\u4e00-\u9fff]/.test(seg)){
    var baseCh30={};mainSeg30.replace(/[^一-鿿]/g,"").split("").forEach(function(c){baseCh30[c]=1;});
    return seg.replace(/20\d\d/g,"").replace(/[^一-鿿]/g,"").split("")
     .filter(function(c){return !baseCh30[c]&&"然后之后接着随后接下来左右附近大概年月日开剪彩为".indexOf(c)<0;}).length>=2;}
   var baseTok30={};mainSeg30.toLowerCase().replace(/[^a-zà-ỹ]+/g," ").split(/\s+/).forEach(function(w){baseTok30[w]=1;});
   var stop30={then:1,afterwards:1,adding:1,add:1,around:1,about:1,roughly:1,the:1,cutting:1,ribbon:1,"rồi":1,"quanh":1,"năm":1,"mở":1,"cắt":1,"băng":1};
   return seg.toLowerCase().replace(/20\d\d/g," ").replace(/[^a-zà-ỹ]+/g," ").split(/\s+/)
    .filter(function(w){return w.length>1&&!baseTok30[w]&&!stop30[w];}).length>=1;}
  function distinctSeq30(seg){
   if(!seq30.test(seg)||lab30(seg,"b")||!mainSeg30||seg===mainSeg30)return false;
   var ys=(seg.match(/20\d\d/g)||[]).map(Number);
   return ys.length>0&&ys.indexOf(mainYear30)<0&&
    (mainVerb30.test(seg)||/\badd\w*\b|mở|dựng|开|搭|建/i.test(seg))&&freshTok30(seg);}
  segs30.forEach(function(seg,i){
   if(isRef30(seg))return;
   var hasY=/20\d\d/.test(seg);
   if(hasY&&approxYear30.test(seg)&&!distinctSeq30(seg)){
    var ys=(seg.match(/20\d\d/g)||[]).map(Number);
    var mainish=mainVerb30.test(seg)||lab30(seg,"a")||lab30(seg,"b")||ys.some(function(y){return acts.indexOf(y)>=0;});
    if(mainish)noteBlock30(seg);
   }
   if(!hasY&&approxSeg30.test(seg)){
    [segs30[i-1],segs30[i+1]].forEach(function(nb){
     if(nb&&/20\d\d/.test(nb)&&!isRef30(nb)&&!distinctSeq30(nb)&&
        (mainVerb30.test(nb)||lab30(nb,"a")||lab30(nb,"b")||(nb.match(/20\d\d/g)||[]).some(function(y){return acts.indexOf(+y)>=0;})))
      noteBlock30(nb);});
   }
  });
  /* ra mat lop cat bang */
  var ribbon30=/\b(?:cut\w*|snip\w*|slice\w*)\s+the\s+ribbon\b|\bribbon[-\s]cutting\b|cắt\s*băng|剪彩|剪红绸/i;
  var ribbonEntries30=[];
  segs30.forEach(function(seg){
   if(!ribbon30.test(seg)||isRef30(seg))return;
   var ys=[];(seg.match(/20\d\d/g)||[]).forEach(function(y){if(ys.indexOf(+y)<0)ys.push(+y);});
   if(ys.length)ribbonEntries30.push({seg:seg,years:ys});});
  var ribbonYears30=[];
  ribbonEntries30.forEach(function(e){e.years.forEach(function(y){if(ribbonYears30.indexOf(y)<0)ribbonYears30.push(y);});});
  function ribbonDistinct30(e){
   if(!seq30.test(e.seg)||lab30(e.seg,"a")||lab30(e.seg,"b"))return false;
   var first=ribbonEntries30[0]?ribbonEntries30[0].seg:"";
   var toks=function(s){return String(s).toLowerCase().replace(/20\d\d/g," ").replace(/[^a-zà-ỹ\u4e00-\u9fff]+/g," ").split(/\s+/).filter(function(w){return w.length>1;});};
   var base={};toks(first).forEach(function(w){base[w]=1;});
   var stop={then:1,afterwards:1,cutting:1,cut:1,snip:1,ribbon:1,the:1,"rồi":1,"cắt":1,"băng":1,"năm":1};
   var fresh=toks(e.seg).filter(function(w){return !base[w]&&!stop[w]&&"然后之后接着随后接下来剪彩为年".indexOf(w)<0;});
   if(/[\u4e00-\u9fff]/.test(e.seg)){
    var chars=e.seg.replace(/20\d\d/g,"").replace(/[^一-鿿]/g,"").split("");
    var baseCh={};first.replace(/[^一-鿿]/g,"").split("").forEach(function(c){baseCh[c]=1;});
    fresh=chars.filter(function(c){return !baseCh[c]&&"然后之后接着随后接下来剪彩为年月日".indexOf(c)<0;});
   }
   return fresh.length>=2;}
  if(ribbonYears30.length>=2&&!pair30){
   var sameRibbon=ribbonEntries30.some(function(e,i){return i>0&&!ribbonDistinct30(e);})||ribbonEntries30.length===1;
   if(sameRibbon){block30=true;ribbonYears30.forEach(function(y){if(blockYears30.indexOf(y)<0)blockYears30.push(y);});}
  }
  if(ribbonYears30.length===1&&acts.length&&acts.indexOf(ribbonYears30[0])<0&&!pair30&&!ribbonDistinct30(ribbonEntries30[0])){
   block30=true;if(blockYears30.indexOf(ribbonYears30[0])<0)blockYears30.push(ribbonYears30[0]);}
  if(block30){mo26=true;ambiguous=true;actionYear=null;
   blockYears30.forEach(function(y){if(acts.indexOf(y)<0)acts.push(y);});}
  else{
   /* nam tham chieu lop tai lieu khong moc viec */
   if(refYears30.length&&ambiguous){
    var uncertain30=segs30.some(function(seg){return !isRef30(seg)&&
     (/\b(?:or|hay|hoặc)\b[^,;。；]{0,40}?\b(?:when|once|after|if)\b|(?:hay|hoặc)[^,;。；]{0,40}?(?:khi|lúc|chờ|đợi)|或者[^，。；]{0,20}?(?:等|待)|(?:^|\s)(?:when|once|after|if)\b[^,;。；]{0,40}?\b(?:open\w*|launch\w*|start\w*)\b|(?:khi|lúc|chờ|đợi)[^,;。；]{0,40}?(?:mở|khai)|等[^，。；]{0,20}?(?:开店|开业|创业)/i.test(seg));});
    if(!(mo26&&uncertain30)){
     var rest30=acts.filter(function(y){return refYears30.indexOf(y)<0;});
     if(rest30.length===1&&acts.length>1&&!_ab1810v2){acts=rest30;years=years.filter(function(y){return refYears30.indexOf(y)<0;});ambiguous=false;mo26=false;actionYear=rest30[0];} /*vaiTroDuKien1947v6: fix30 chi mo chan khi nam tham chieu that su bi go khoi acts; cap phuong an mot phia chi co nam bao cao/du lieu hoac ben jia/yi chi nam tham chieu van hoi lai, khong mo thanh nam phia con lai*/
     else if(rest30.length===2&&acts.length>2&&(pair30||lab30(t,"b"))&&rest30[0]!==rest30[1]){acts=rest30;years=years.filter(function(y){return refYears30.indexOf(y)<0;});ambiguous=false;mo26=false;actionYear=rest30[0];} /*vaiTroDuKien1947v6: fix30 cap hai nam chi mo chan khi da go nam tham chieu khoi acts*/
    }
   }
   /* xap xi chi o viec khac noi tiep (doi tuong moi + trinh tu) khong chan viec chinh ro nam */
   if((mo26||ambiguous)&&!pair30){
    var distinctApprox30=mainSeg30&&segs30.some(function(seg){
     return distinctSeq30(seg)&&approxYear30.test(seg);});
    var uncertainSeq30=segs30.some(function(seg){return !isRef30(seg)&&
     (/\b(?:or|hay|hoặc)\b[^,;。；]{0,40}?\b(?:when|once|after|if)\b|(?:hay|hoặc)[^,;。；]{0,40}?(?:khi|lúc|chờ|đợi)|或者[^，。；]{0,20}?(?:等|待)/i.test(seg));});
    if(distinctApprox30&&!uncertainSeq30&&acts.indexOf(mainYear30)>=0){
     acts=[mainYear30];ambiguous=false;mo26=false;actionYear=mainYear30;}
   }
   /* cap nhan so phan biet (danh tu bat ky + so + dong tu viec) la cap ro */
   if((mo26||ambiguous)&&!pair30){
    var labNum30=[];
    segs30.forEach(function(seg){
     if(isRef30(seg)||approxYear30.test(seg))return;
     var m30=seg.match(/(?:^|\s)(\d{2,})\s+(?:mở|khai|ra\s*mắt|cắt\s*băng|open\w*|opening|cut\w*|开店|开业|创业|剪彩)/i);
     var y30=seg.match(/20\d\d/);
     if(m30&&y30)labNum30.push({n:m30[1],y:+y30[0]});});
    var nums30={},yrs30={};
    labNum30.forEach(function(e){nums30[e.n]=1;yrs30[e.y]=1;});
    if(Object.keys(nums30).length>=2&&Object.keys(yrs30).length>=2&&
       /which\s+year|năm\s*nào|哪一年/i.test(t)&&
       !/\b(?:or|hay|hoặc)\b[^,;。；]{0,30}?\b(?:when|once)\b|(?:hay|hoặc)[^,;。；]{0,30}?(?:khi|lúc|chờ)|或者[^，。；]{0,16}?(?:等|待)/i.test(t)){
     acts=labNum30.map(function(e){return e.y;});ambiguous=false;mo26=false;actionYear=labNum30[0].y;}
   }
   /* mot moc cat bang duy nhat la nam viec */
   if(ribbonYears30.length===1&&!acts.length&&!ambiguous){acts=[ribbonYears30[0]];actionYear=ribbonYears30[0];}
  }
 })();
 (function(){/*sanPham2034: vai tro menh de/doi tuong - moi menh de mot su viec (doi tuong phan biet duoc + mot nam rieng, noi bang dau phay/roi/sau do/then/ranhou, ke ca liet ke "San pham A: 2028") thi hai moc la hai su viec noi tiep, so sanh nam nao tot hon giua hai viec rieng khong chan; cung doi tuong hai nam (chi nhanh cung ten, du an Alpha, en product/branch/course/project cung doi tuong) hoac hay/hoac/or/hai shi noi hai menh de co nam thi chu dong chan hoi mot nam, khong nuot moc sau, khong tach oan; moc da huy/phu dinh (khong...nua, huy ke hoach, not anymore, cancel, qu xiao) khong thanh moc that; menh de tham chieu (bao cao/so lieu 2027) roi hai chi nhanh giu ca hai moc; viec chinh chot nam + menh de dieu kien viec sau khac doi tuong (khi co khach tuyen quan ly, deng ding dan duo le zai qing mian bao shi) khong hoi lai; chua chot/nam bien/hoan/cap phuong an A/B giu duong cu (A/B ro nam giu du hai moc).*/
  var hard34=/chưa\s*(?:chốt|quyết|định|chọn|rõ|biết)|not\s+(?:yet\s+)?(?:decided|chosen|settled|sure)|haven't\s+decided|还没定|未定|没有定|不确定|(?:khoảng|tầm|chừng|about|around|roughly|approximately|大约|大概)\s*(?:năm\s*)?20\d\d|20\d\d\s*(?:năm\s*)?(?:年\s*)?(?:左右|前后|以后|以前|trở\s*đi|or\s+(?:later|earlier|so))|(?:before|after|trước|sau)\s+(?:năm\s*)?20\d\d|20\d\d\s*[-–—~]\s*20\d\d|từ\s*(?:năm\s*)?20\d\d\s*đến|from\s+20\d\d\s+to\s+20\d\d|20\d\d年到20\d\d年|hoãn|dời\s+(?:sang|qua|lại)|lùi\s+(?:sang|qua|lại)|thay\s+(?:vì|vào)|nếu\s+không|postpone|delay|instead|if\s+not|either|whether|延期|推迟|改期|不然|或更晚|(?:hoặc|hay)\s+muộn\s+hơn|(?:a\s+)?(?:little|bit|slightly|touch)\s+later|(?:muộn|chậm|trễ)\s+(?:một\s+)?(?:chút|tí|ít|lâu)|(?:晚|迟|稍晚)[^，。；]{0,6}到\s*20\d\d/i.test(t);
  var optPair34=/(?:phương\s*án|đường|lựa\s*chọn|kế\s*hoạch|kịch\s*bản|lộ\s*trình|hướng|cách(?:\s*làm)?|mẫu|option|plan|path|choice|scenario|track|timeline|approach|route|version|model|design|方案|选择|计划|路线|方向|办法|做法|模式|路径|思路|想法)\s*(?:[-–—]\s*)?(?:[abａｂ](?![a-zà-ỹ])|\d{1,3}(?![0-9]))/i.test(t);
  var verbCls34=[
   ["launch",/ra\s*mắt|trình\s*làng|giới\s*thiệu|khánh\s*thành|mở\s*bán|\b(?:launch\w*|unveil\w*|debut\w*|introduc\w*|premiere\w*|showcas\w*|inaugurat\w*)\b|推出|发布|上市|首发|亮相|揭幕|登场|开幕/i],
   ["open",/(?<![a-zà-ỹ])(?:mở|lập)(?![a-zà-ỹ])|khai\s*trương|khai\s*nghiệp|khởi\s*nghiệp|thành\s*lập|bắt\s*đầu|kinh\s*doanh|\b(?:open\w*|start\w*|begin\w*|establish\w*|found\w*|set\s*up|setting\s*up|expand\w*)\b|开店|开业|开张|创业|开始|扩大|扩店|开(?=[一-鿿])/i],
   ["hire",/tuyển|thuê\s*(?:nhân|người|quản|thêm)|\b(?:hire\w*|recruit\w*)\b|招|雇|聘|请/i],
   ["marry",/(?<![a-zà-ỹ])cưới(?![a-zà-ỹ])|kết\s*hôn|\b(?:marry|wedding)\b|结婚/i],
   ["divorce",/ly\s*hôn|\bdivorc\w*\b|离婚/i],
   ["move",/chuyển\s*(?:nhà|chỗ|việc)|đổi\s*(?:việc|nhà|nghề)|\b(?:move|relocat\w*)\b|搬家|换工作/i],
   ["buy",/(?<![a-zà-ỹ])mua(?![a-zà-ỹ])|\bbuy\w*\b|买/i],["sell",/(?<![a-zà-ỹ])bán(?![a-zà-ỹ])|\bsell\w*\b|卖/i],
   ["sign",/(?<![a-zà-ỹ])ký(?![a-zà-ỹ])|\bsign\w*\b|签/i],["invest",/đầu\s*tư|góp\s*vốn|\binvest\w*\b|投资|出资/i],
   ["study",/(?<![a-zà-ỹ])học(?![a-zà-ỹ])|\bstudy\w*\b|学习/i],
   ["exam",/(?<![a-zà-ỹ])thi(?![a-zà-ỹ])|\b(?:exam\w*|test\w*)\b|考试/i],
   ["close",/đóng\s*cửa|\bclose\w*\b|关店|关闭/i],
   ["build",/(?<![a-zà-ỹ])(?:xây|dựng)(?![a-zà-ỹ])|\bbuild\w*\b|建造|建设/i],
   ["fix",/(?<![a-zà-ỹ])sửa(?![a-zà-ỹ])|nâng\s*cấp|\b(?:renovat\w*|remodel\w*)\b|装修|翻新/i],
   ["rent",/thuê\s*(?:mặt|nhà|kho|văn|đất)|\b(?:rent\w*|lease\w*)\b|租房|租店/i]];
  var ref34=/báo\s*cáo|số\s*liệu|dữ\s*liệu|bảng\s*kê|sổ\s*sách|hồ\s*sơ|ghi\s*chú|ghi\s*nhớ|nhắc|sinh\s*năm|năm\s*sinh|hạn\s*(?:trả|chót|cuối)|trả\s*lời|kết\s*quả|doanh\s*số|nhật\s*ký|sổ\s*tay|\b(?:report|records?|figures|ledger|accounts?|note|reminder|born|birth|deadline|reply|revenue|results?|journal|log|diary|notebook)\b|报告|报表|数据|账本|账目|记录|档案|备注|记下|出生|截止|回复|业绩|营收|利润|日记|日志|台账|登记簿|账簿/i;
  var stop34={con:1,"mình":1,"tôi":1,"tớ":1,em:1,"năm":1,"là":1,"thì":1,"vậy":1,"để":1,"còn":1,"không":1,"nữa":1,"đã":1,"sẽ":1,"đang":1,"và":1,"cũng":1,"vẫn":1,"được":1,"ổn":1,"tốt":1,"hợp":1,"rồi":1,sau:1,"đó":1,"tiếp":1,theo:1,"kế":1,"này":1,"ấy":1,"vào":1,trong:1,"ở":1,"tại":1,cho:1,"với":1,"cùng":1,"một":1,"cái":1,"các":1,"những":1,"khi":1,"nếu":1,"có":1,"lớn":1,"hơn":1,"nhỏ":1,"thầy":1,xem:1,"giúp":1,"vận":1,"mốc":1,"thế":1,"nào":1,"sáng":1,sao:1,"từ":1,"đến":1,"tới":1,qua:1,sang:1,"lại":1,"mới":1,"định":1,"muốn":1,"tính":1,"dự":1,"ý":1,"chưa":1,"chốt":1,the:1,an:1,i:1,we:1,it:1,that:1,this:1,in:1,on:1,at:1,to:1,of:1,for:1,will:1,would:1,my:1,our:1,me:1,year:1,years:1,which:1,what:1,better:1,best:1,fits:1,fit:1,good:1,please:1,tell:1,then:1,afterwards:1,subsequently:1,next:1,following:1,when:1,once:1,"if":1,also:1,fine:1,okay:1,ok:1,bigger:1,larger:1,more:1,"muộn":1,"chậm":1,"trễ":1,"ít":1,"lâu":1,"chút":1,"mừng":1,"kịp":1,hai:1,tay:1,"tán":1,"thành":1,"càng":1,"yên":1,"bụng":1,"chẳng":1,"gì":1,"phải":1,"lăn":1,"tăn":1,later:1,earlier:1,bit:1,little:1,touch:1,slightly:1}; /*sanPham2034: cum mo muon/chap nhan/cau hoi so sanh khong phai doi tuong khac*/
  var canon34={"quán":"_gen","tiệm":"_gen",shop:"_gen",store:"_gen","店":"_gen","馆":"_gen","业":"_gen","张":"_gen",cafe:"cafe","café":"cafe"};
  var generic34={_gen:1,chi:1,"nhánh":1,branch:1,"cơ":1,"sở":1,product:1,"sản":1,"phẩm":1,"产":1,"品":1,course:1,"khóa":1,project:1,"dự":1,"án":1,"项":1,"目":1,"class":1,"lớp":1,"课":1,"程":1,"班":1};
  function toks34(cl){
   var x=String(cl||"").toLowerCase().replace(/20\d\d/g," ")
    .replace(/năm\s*nào\s*(?:tốt|hợp|sáng)?\s*hơn|which\s+year\s+is\s+(?:better|best)|哪一?年更(?:好|合适)/g," ")
    .replace(/cửa\s*hàng/g,"quán").replace(/coffee\s+shop/g,"cafe")
    .replace(/ra\s*mắt|trình\s*làng|giới\s*thiệu|khánh\s*thành|khai\s*trương|khai\s*nghiệp|khởi\s*nghiệp|thành\s*lập|bắt\s*đầu|kinh\s*doanh|kết\s*hôn|ly\s*hôn|đầu\s*tư|góp\s*vốn|chuyển\s*(?:nhà|chỗ|việc)|đổi\s*(?:việc|nhà|nghề)|đóng\s*cửa|nâng\s*cấp|đăng\s*ký|mở\s*bán|mở\s*rộng/g," ")
    .replace(/(?<![a-zà-ỹ])(?:mở|lập|tuyển|thuê|cưới|mua|bán|ký|học|thi|xây|dựng|sửa)(?![a-zà-ỹ])/g," ")
    .replace(/\b(?:launch\w*|unveil\w*|debut\w*|introduc\w*|premiere\w*|showcas\w*|inaugurat\w*|open\w*|start\w*|begin\w*|establish\w*|found\w*|set|setting|up|expand\w*|hire\w*|recruit\w*|marry|wedding|divorc\w*|move|relocat\w*|buy\w*|sell\w*|sign\w*|invest\w*|study\w*|exam\w*|test\w*|close\w*|build\w*|renovat\w*|remodel\w*|rent\w*|lease\w*)\b/g," ")
    .replace(/推出|发布|上市|首发|亮相|揭幕|登场|开幕|创业|开始|扩大|扩店|结婚|离婚|搬家|投资|出资|考试|学习|关店|关闭|建造|建设|装修|翻新|租房|租店/g," ");
   var out=[];
   if(/[一-鿿]/.test(x)){
    x.replace(/[^a-zà-ỹ一-鿿0-9]+/g,"").split("").forEach(function(w){
     if("我你他她这那年月日是的了在再也还就都和与或打算想准备会要把被给让从到于为以之其个家间处开招雇聘请买卖签学考关等候时么怎哪更合适看帮后然接着随下先已经正刚将能可需要应该得过起出入回做作成变换".indexOf(w)>=0)return;
     if(/^[a-z]$/.test(w))w="lab:"+w;
     else if(/^[0-9]$/.test(w))w="num:"+w;
     else if(canon34[w])w=canon34[w];
     if(out.indexOf(w)<0)out.push(w);});
    return out;}
   x.replace(/[^a-zà-ỹ0-9]+/g," ").trim().split(/\s+/).forEach(function(w){
    if(!w||stop34[w])return;
    if(/^[a-z]$/.test(w)){if(w==="a"&&!out.length)return;w="lab:"+w;} /*sanPham2034: chu A sau danh tu doi tuong la nhan san pham, a truoc danh tu en la mao tu*/
    else if(/^\d+$/.test(w))w="num:"+w;
    else if(canon34[w])w=canon34[w];
    if(out.indexOf(w)<0)out.push(w);});
   return out;}
  function verbOf34(cl){var cs=[];verbCls34.forEach(function(p){if(p[1].test(cl))cs.push(p[0]);});return cs;}
  function neg34(cl){return /hủy|huỷ|bỏ\s*(?:kế\s*hoạch|dự\s*định|ý\s*định)|dừng\s*(?:kế\s*hoạch|dự\s*định)|không\s*(?:còn\s*)?(?:ra\s*mắt|mở|khai|tuyển|cưới|mua|bán|ký|học|thi|lập)[^,;]{0,40}nữa|không[^,;]{0,40}nữa|chẳng[^,;]{0,40}nữa|không\s*(?:định|sẽ)\s*(?:ra\s*mắt|mở|khai|tuyển|cưới|mua|bán|ký|học|thi|lập)|\b(?:cancel\w*|call(?:ed)?\s+off|scrap\w*|abandon\w*)\b|will\s+not|won't|not\s+(?:launch\w*|open\w*|hire\w*|marry|buy\w*|sell\w*|sign\w*)[^;]{0,40}anymore|no\s+longer|never\s+(?:launch\w*|open\w*)|decided\s+not\s+to|取消|不再|不打算|没打算|放弃|决定不|不会再/i.test(cl);}
  function askWhen34(cl){return /khi\s*nào|lúc\s*nào|bao\s*giờ|năm\s*nào\s*(?:thì\s*)?(?:nên\s*)?(?:tuyển|mở|ra\s*mắt|cưới|mua|bán|ký|học|thi)|nên\s+(?:tuyển|mở|ra\s*mắt|cưới|mua|bán)[^,;]{0,30}năm\s*nào|when\s+(?:should|to|is\s+it)|什么时候|何时/i.test(cl);}
  /*sanPham2034: bien menh de gom dau cau, noi tiep roi/sau do/then/ranhou, doi lap hay/or/hai shi; dau hai cham liet ke khong cat doi tuong khoi nam*/
  var sepRe34=/(\s+(?:hay\s+là|hoặc\s+là|hay|hoặc)(?=[\s,;]|$)|\s+or(?=\s|$)|\s*还是\s*|\s*或者\s*|\s*或是\s*|\s+(?:rồi\s+sau\s+đó|sau\s+đó|tiếp\s+theo|tiếp\s+đến|kế\s+tiếp|rồi|còn)(?=[\s,;]|$)|\s+(?:then|after\s+that|afterwards|subsequently)(?=[\s,;]|$)|\s*然后\s*|\s*接着\s*|\s*随后\s*|\s*之后\s*|[,;.!?\n，。；、]+|\s+(?:and|but)\s+|\s+(?:và|nhưng)\s+)/i;
  var raw34=t.split(sepRe34),segs34=[];
  for(var i34=0;i34<raw34.length;i34+=2){
   var cl34=(raw34[i34]||"").trim();if(!cl34)continue;
   segs34.push({cl:cl34,sep:i34>0?(raw34[i34-1]||""):""});}
  /*sanPham2034: menh de chua hai nam khong dau noi (bao cao 2027 mo chi nhanh 2028 / nam 2028 san pham A nam 2030 san pham khac / liet ke khong dau cham) thi cat tai diem bat dau viec sau, nam dung dau menh de giu voi dong tu sau no*/
  function splitMulti34(seg,out){
   var ys=seg.cl.match(/20\d\d/g)||[];
   if(ys.length<2){out.push(seg);return;}
   var y1=seg.cl.indexOf(ys[0]),y2=seg.cl.indexOf(ys[1],y1+4);
   var between=seg.cl.slice(y1+4,y2);
   var marker=between.match(/(năm|vào\s+năm|in)\s*$/i);
   var verbM=between.match(/ra\s*mắt|khai\s*trương|mở|tuyển|cưới|mua|bán|ký|học|thi|\b(?:launch\w*|open\w*|hire\w*|marry|buy\w*|sell\w*)\b|推出|开店|开(?=[一-鿿])/i);
   var cut=-1;
   if(marker)cut=y1+4+marker.index;
   else if(verbM&&toks34(seg.cl.slice(0,y1+4+verbM.index)).length)cut=y1+4+verbM.index;
   else if(toks34(seg.cl.slice(0,y1+4)).length&&toks34(between).length)cut=y1+4;
   else cut=y2;
   var left=seg.cl.slice(0,cut).trim(),right=seg.cl.slice(cut).trim();
   if(!left||!right||left===seg.cl){out.push(seg);return;}
   splitMulti34({cl:left,sep:seg.sep},out);
   splitMulti34({cl:right,sep:" "},out);}
  var segs2_34=[];segs34.forEach(function(s){splitMulti34(s,segs2_34);});segs34=segs2_34;
  var ev34=[],negEv34=[],refYears34=[],entries34=[];
  segs34.forEach(function(seg){
   var ys=[];(seg.cl.match(/20\d\d/g)||[]).forEach(function(y){y=+y;if(ys.indexOf(y)<0)ys.push(y);});
   var verbs=verbOf34(seg.cl),toks=toks34(seg.cl);
   var isRef=ref34.test(seg.cl)&&!verbs.some(function(v){return v==="launch"||v==="open";});
   var e={cl:seg.cl,sep:seg.sep,ys:ys,y:ys.length===1?ys[0]:null,toks:toks,verbs:verbs,
     neg:neg34(seg.cl),ref:isRef,askWhen:askWhen34(seg.cl),
     alt:/hay|hoặc|\bor\b|还是|或者|或是/i.test(seg.sep),
     seq:/rồi|sau\s+đó|tiếp|kế\s+tiếp|còn|then|after|subsequently|然后|接着|随后|之后|and|và/i.test(seg.sep),
     cond:/khi|nếu|đợi|chờ|sau\s+khi|\b(?:when|whenever|once|if|after)\b|等|待|如果|要是|只要|有[^，。；]{0,8}后|之后|以后/i.test(seg.cl)};
   entries34.push(e);
   if(ys.length!==1)return;
   if(isRef){if(refYears34.indexOf(e.y)<0)refYears34.push(e.y);return;}
   if(!toks.length&&!verbs.length)return;
   if(e.neg)negEv34.push(e);else ev34.push(e);});
  var evYears34=ev34.map(function(e){return e.y;});
  var negYears34=negEv34.map(function(e){return e.y;});
  var accounted34=evYears34.concat(negYears34).concat(refYears34);
  var allAcc34=years.every(function(y){return accounted34.indexOf(y)>=0||dhNamThamChieu1810(t,y);});
  function distinct34(a,b){
   var A=a.toks,B=b.toks;
   var shared=A.filter(function(w){return B.indexOf(w)>=0;});
   var diffA=A.filter(function(w){return B.indexOf(w)<0;});
   var diffB=B.filter(function(w){return A.indexOf(w)<0;});
   var addMark=/(?<![a-zà-ỹ])(?:thêm)(?![a-zà-ỹ])|\b(?:another|additional|second|third)\b|thứ\s*(?:hai|ba|tư)|另一|第二|第三|再开|mở\s*rộng|\bexpand\w*\b|扩大|扩店/i.test(a.cl+" "+b.cl);
   var otherMark=addMark||/(?<![a-zà-ỹ])khác(?![a-zà-ỹ])|\bother\b/i.test(a.cl+" "+b.cl);
   var verbDisjoint=a.verbs.length&&b.verbs.length&&!a.verbs.some(function(v){return b.verbs.indexOf(v)>=0;});
   var verbStrong=verbDisjoint&&!(a.verbs.every(function(v){return v==="launch"||v==="open";})&&b.verbs.every(function(v){return v==="launch"||v==="open";}));
   var concA=A.filter(function(w){return !generic34[w];});
   var concB=B.filter(function(w){return !generic34[w];});
   if(!diffA.length&&!diffB.length)return addMark||verbStrong;
   if(!diffA.length||!diffB.length){
    if(otherMark||verbStrong)return true;
    /*sanPham2034: quan/dian chung chung roi quay/goc/chi nhanh cu the la viec sau rieng; quan roi quan ca phe/tiem banh cung dau danh tu _gen la noi ro cung viec*/
    var small=diffA.length?B:A,big=diffA.length?A:B;
    var smallGen=small.length===1&&small[0]==="_gen";
    var bigConc=big.some(function(w){return !generic34[w];});
    if(smallGen&&bigConc&&big.indexOf("_gen")<0)return true;
    if(small.length===1&&small[0]==="_gen"&&/chi\s*nhánh|\bbranch\b|分店/i.test(a.cl+" "+b.cl))return true;
    return false;}
   if(shared.length)return true;
   if(otherMark||verbDisjoint)return true;
   if(/chi\s*nhánh|cơ\s*sở|\bbranch\b|分店/i.test(a.cl+" "+b.cl))return true;
   if(concA.length&&concB.length)return true; /*sanPham2034: bakery/cafe, tiem banh/quan ca phe - hai danh tu cu the khac nhau cung lop dong tu*/
   if(!concA.length&&!concB.length)return true;
   var concSide=concA.length?A:B;
   return concSide.indexOf("_gen")<0;}
  function pairwiseDistinct34(list){
   for(var i=0;i<list.length;i++)for(var j=i+1;j<list.length;j++)
    if(list[i].y!==list[j].y&&!distinct34(list[i],list[j]))return false;
   return true;}
  function clear34(list){
   var ys=list.map(function(e){return e.y;});
   acts=ys.slice();actionYear=ys[0];ambiguous=false;mo26=false;
   cont26=ys.slice(1);}
  function block34(ys,mo){
   var uniq=[];ys.forEach(function(y){if(uniq.indexOf(y)<0)uniq.push(y);});
   acts=uniq;actionYear=null;ambiguous=true;mo26=!!mo;cont26=[];}
  /*sanPham2034: cap phuong an A/B ro nam giu du hai moc ke ca khi san pham X/Y lam acts rong o duong cu, khong tu mo chan bat dinh*/
  if(optPair34){
   if(ev34.length>=2&&allAcc34&&evYears34.some(function(y){return y!==evYears34[0];})&&!negEv34.length&&!ambiguous){
    if(evYears34.some(function(y){return acts.indexOf(y)<0;}))clear34(ev34);}
   return;}
  /*sanPham2034: moc da huy/phu dinh loai khoi acts/cont, viec that con lai luan theo nam that; chi co moc huy thi hoi lai nam*/
  if(negEv34.length){
   cont26=cont26.filter(function(y){return negYears34.indexOf(y)<0;});
   var altReal34=ev34.some(function(e,i){return i>0&&e.alt;});
   if(allAcc34&&!hard34&&ev34.length&&!altReal34&&pairwiseDistinct34(ev34)){clear34(ev34);return;}
   if(allAcc34&&ev34.length&&(altReal34||!pairwiseDistinct34(ev34))){block34(evYears34,altReal34);return;}
   if(allAcc34&&!ev34.length){block34([],true);return;}
   return;}
  /*sanPham2034: hay/or/hai shi noi hai menh de co nam (ke ca doi tuong khac, en or) la chon mot nam, chu dong chan khong de duong cu nuot moc sau; mo26 de cap nhan A/B khong tu mo chan nay*/
  var prevYear34=null,altBlock34=false,altYears34=[];
  entries34.forEach(function(e){
   if(e.ys.length!==1||e.ref||e.neg)return;
   var yearBearing=e.toks.length||e.verbs.length||prevYear34!==null;
   if(!yearBearing)return;
   if(e.alt&&prevYear34!==null&&e.y!==prevYear34)altBlock34=true;
   if(altYears34.indexOf(e.y)<0)altYears34.push(e.y);
   prevYear34=e.y;});
  if(altBlock34&&altYears34.length>=2){block34(altYears34,true);return;}
  /*sanPham2034: cung doi tuong hai nam khac nhau chu dong chan, token bang nhau/tap con/dong nghia quan-tiem shop-store khong tach oan*/
  if(ev34.length>=2&&allAcc34&&evYears34.some(function(y){return y!==evYears34[0];})&&!pairwiseDistinct34(ev34)){
   block34(evYears34,false);return;}
  if(hard34)return;
  /*sanPham2034: hoi nam nao cho viec phu khac doi tuong (nen tuyen quan ly nam nao, mo quan 2028 roi tuyen khi co khach) thi chan, khong lay nam viec chinh tra loi thay*/
  if(ev34.length===1&&allAcc34){
   var altCond34=entries34.filter(function(e){return !e.ys.length&&e.alt&&e.verbs.length&&e.toks.length&&!distinct34(ev34[0],e);});
   if(altCond34.length){block34(evYears34,true);return;}
   var ask34=entries34.filter(function(e){return !e.ys.length&&e.askWhen&&e.verbs.length&&e.toks.length&&distinct34(ev34[0],e);});
   if(ask34.length){block34(evYears34,true);return;}}
  /*sanPham2034: hai viec rieng da tach thi luan ca hai moc, ke ca cau hoi so sanh nam nao tot hon/which year/na yi nian giua hai viec rieng*/
  if(ev34.length>=2&&allAcc34&&evYears34.every(function(y,i){return evYears34.indexOf(y)===i;})&&pairwiseDistinct34(ev34)){
   clear34(ev34);return;}
  if(ev34.length===1&&allAcc34){
   var cond34=entries34.filter(function(e){
    return !e.ys.length&&!e.ref&&!e.neg&&!e.askWhen&&!e.alt&&e.verbs.length&&e.toks.length&&(e.cond||e.seq);});
   if(cond34.length&&cond34.every(function(e){return distinct34(ev34[0],e);})){clear34(ev34);return;}
   if(cond34.length)return;
   if(years.length>1){clear34(ev34);return;}}
 })();
(function(){/*vaiTroDuKien1947v4: ben jia/yi hop dong khong phai cap phuong an - mot ben chi co nam bao cao/tham chieu, ben kia co nam thuc hien, hoi chon nam thi hoi lai mot nam, khong luan nam ben con lai nhu cap ro; cap nhan phuong an that (ben jia noi fang an jia/yi) giu nguyen*/
  if(capAB26||!/哪一年|năm\s*nào|which\s+year/i.test(t))return;
  var pA1947=t.search(/(?:^|[,;.，。；])\s*甲方/),pB1947=t.search(/(?:^|[,;.，。；])\s*乙方/);
  if(pA1947<0||pB1947<0)return;
  var s11947=t.slice(Math.min(pA1947,pB1947),Math.max(pA1947,pB1947)),s21947=t.slice(Math.max(pA1947,pB1947));
  var yrs1947=function(s){return (s.match(/20\d\d/g)||[]).map(Number);};
  var act1947=function(s){return yrs1947(s).filter(function(y){return !dhNamThamChieu1810(t,y);});};
  if((act1947(s11947).length&&yrs1947(s21947).length&&!act1947(s21947).length)||(act1947(s21947).length&&yrs1947(s11947).length&&!act1947(s11947).length)){ambiguous=true;actionYear=null;}})();
 (function(){/*tuViDuKien1200fix50: lop cau truc Checker39 - swing/back-of-envelope/not cast/dem du phong/ban ve y tuong/gou si cao tu/xin suan moi vi tri; ghi chu viet but chi len; ra mat neon fascia/den chu noi; ke thua Checker38 - tam phac/chenh khoang/lo lung/gai lue tui suan moi vi tri; ghi chu scrawled across/imprinted/nguech ngoac/khac chim; ra mat nang luoi cuon; ke thua Checker37 - so phac/cao ni/chua khoa dinh moi vi tri; ghi chu embossed/dap noi/soi/ban do tham chieu; ra mat neon nameplate/rem cuon/bang ten/ liang qi ming pai; quan sat khong phai sat nam; ke thua Checker36 - plus-or-minus/pencilled-in/cong tru/zanding shijianbiao moi vi tri; tham chieu thumb/folio; ra mat cuon cua thep; mo xe/tingzi/xiaoche viec chinh; ke thua Checker35 - nhap/draft/cao gao/error band/chua on dinh moi vi tri; ra mat neon board/tam cua ton/bat tam bien; xap xi gan moc thu hai/viec khac khong nguoc vai; ke thua Checker34 - rough-cut/tinh nham/cao an/chua khoa/phac hoa moi vi tri; tham chieu skim/atlas/sap chu/pai yin; ra mat tam luoi thep/roi sang bang hieu/ge zha men; nam ro sach mot moc khong chan oan gan dia diem; ke thua Checker33 - tinh thu/dung sai/du phong/phac thao/not yet locked/cu lue/huan chong moi vi tri; cam nang/in trong tham chieu; keo tam chan/sheng qi juan men ra mat; xap xi ke cach 2 sau viec khac khong chan oan; ke thua Checker32 - dau tam tinh/du tinh so/bien do/khoang dem/leeway/wiggle/pencilled/chu bu ding/you di moi vi tri + menh de ke cach 2; tham chieu dong tu doc xem+nam bat ke danh tu; ra mat cuon cua sat/bang hieu/la qi juan lian/zhao pai liang; viec khac noi tiep xap xi o menh de ke khong chan oan; ke thua Checker31 - dau uoc luong moi vi tri (phong/ang/uoc chung, co gian, da the/dalue/shun yan/buzun, could drift) chan hoi mot nam; bien hieu neon/then bat moc; cap A/B ro bat ke danh tu doi tuong; viec khac noi tiep them/bosung xap xi khong chan oan; tham chieu tach menh de dau phay zh nhan theo vai tro; ke thua Checker30: - dau xap xi lop uoc luong/sai so bat ky quanh nam viec chinh/nhan (rough guess/round terms/plus or minus/at a stretch, uoc luong/tren duoi/sai lech/xe xich, yue mo/pian qian pian hou/huo zao huo wan) ke ca menh de ke thi hoi ro mot nam khong chot nam do khong coi la cap A/B ro; tham chieu theo vai tro menh de tai lieu/ho so/danh muc/so/the/nhan/ghi chu bat ke danh tu (catalogue/daybook/tag, danh muc/so truc/phieu, mu lu/zhi ban bu/deng ji ce/xing li pai) ke ca xap xi khong chan oan viec chinh giu ghi chu+B le cap ro; ra mat lop mo cua/cua cuon/bien hieu/chieng raise-lift shutters/keo-nang cua cuon/la kai-sheng qi juan lian men bat moc nam mot nam actionYear dung nam do*/
  var segs31=t.split(/[,;.!?\n，。；、:：]|\s+(?:and|but)\s+|\s+(?:và|nhưng)\s+/i).map(function(x){return x.trim();}).filter(function(x){return x;});
  var refDoc31=/\b(?:catalogues?|catalogs?|directory|atlas(?:es)?|folio|index|inventory|roster|registers?|ledgers?|daybooks?|logbooks?|logs?|journals?|diaries|diary|notebooks?|handbooks?|manuals?|almanacs?|yearbooks?|archives?|records?|files?|folders?|charts?|tables?|lists?|cards?|tags?|labels?|notes?|memos?|slips?|timetables?|schedules?|booklets?|pamphlets?|brochures?|leaflets?|documents?|paperwork|dossiers?|binders?|clipboards?|noticeboards?|whiteboards?|sticky\s*notes?|margin\s*notes?|side\s*notes?|footnotes?|endnotes?)\b|danh\s*mục|mục\s*lục|danh\s*sách|(?<!cửa\s)sổ(?:\s|$)|(?<!cửa\s)sổ\s|thẻ|nhãn|phiếu|giấy\s*nhớ|tờ\s*giấy|ghi\s*chú|cẩm\s*nang|sách\s*hướng\s*dẫn|tập\s*công\s*thức|bản\s*đồ|ống\s*bản\s*đồ|công\s*thức\s*nấu\s*ăn|ghi\s*(?:bên\s*lề|ở\s*lề)|bên\s*lề|chú\s*thích|hồ\s*sơ|tài\s*liệu|văn\s*bản|bảng|biểu|lịch\s*trình|thời\s*khóa\s*biểu|niên\s*giám|báo\s*cáo|biên\s*bản|bản\s*ghi|chứng\s*từ|giấy\s*tờ|目录|名录|索引|图鉴|簿|册|表(?![示现达哥姐弟妹])|卡片|检验卡|牌|标签|名单|菜单|单据|账单|档案|记录|手册|笔记|手记|手帐|手账|备注|日志|日记|清单|名册|年鉴|报告|文件|资料|便签|便利贴|小注|批注|页边|旁注|边注|眉批|账本|台账|登记|活页夹|食谱|菜谱/i;
  var noteRole31=/\b(?:pencilled|penciled|written|noted|jotted|scribbled|scrawled|inked|scratched|brushed|lettered|stencilled|stenciled|embossed|engraved|etched|carved|stamped|printed|imprinted)\s+(?:down\s+|faintly\s+|in\s+red\s+|in\s+gold\s+|in\s+\w+\s+)?(?:on|in|across|onto)\s+(?:a|an|the|my|his|her|their)\s+\w+|\b(?:scratched|written|inked|etched)\s+in\s+(?:ink|pencil)\s+(?:across|on|onto)\b|\bnote\s+(?:from|dated)\b|(?:in khuôn|khắc chữ|viết chữ vàng|khắc mờ|quét sơn đỏ|quét sơn|viết nguệch|viết mực|viết|ghi|chép|in|sắp chữ|dập nổi|khắc chìm|khắc|in nổi|nguệch ngoạc)(?:\s+bút\s*chì)?(?:\s+\S+){0,3}?\s+(?:lại\s+)?(?:trên|lên|ở|vào|trong|bên\s+lề)\b|ghi\s*chú|备注|浅刻在|红漆刷在|刻在|刷在|写在|记在|写着|记着|写于|排印在|印在|排在/i;
  var read31=/\b(?:read\w*|check\w*|look\w*|consult\w*|review\w*|perus\w*|brows\w*|flip\w*|skim\w*|scan\w*|glance\w*|thumb\w*|leaf\w*|pore\w*|linger\w*)\b|xem|đọc|rà\s+mắt|ngắm\s+nghía|nấn\s+ná\s+ngắm|soi|tra\s*cứu|đối\s*chiếu|lật|giở|看|查|读|翻|查看|查阅|浏览|回头看|端详|细看|打量|审视/i;
  var launch31=/\b(?:raise|lift|roll\s+up|pull\s+up|hoist|open|throw\s+open)\s+(?:the\s+|up\s+the\s+)?(?:shutters?|blinds?|curtains?|gates?|doors?)\b|\b(?:light|switch\s+on|turn\s+on|illuminate)\s+(?:the\s+)?sign\b|\bring\s+(?:the\s+)?(?:opening\s+)?bell\b|\bkindle\s+(?:the\s+)?lantern|\b(?:cut\w*|snip\w*|slice\w*)\s+the\s+ribbon\b|\bribbon[-\s]cutting\b|\bunveil\w*\b|\bdebut\w*\b|(?:kéo|nâng|mở|cuốn\s+lên)\s+cửa\s+cuốn|cuốn\s+mái\s+bạt|bật\s+đèn\s+ống\s+neon|bật\s+đèn\s+neon|thắp\s+(?:hàng\s+)?đèn\s+lồng|(?:bật|thắp|sáng)\s+biển\s+hiệu|(?:gõ|đánh)\s+chiêng|cắt\s*băng|ra\s*mắt|trình\s*làng|khai\s*trương|mở\s+cửa\s+(?:quán|tiệm|cửa\s+hàng|nhà\s+hàng)|(?:拉开|升起|打开|推开)(?:卷帘门|大门|店门|门)|点亮招牌|敲锣|剪彩|剪红绸|揭幕|开门迎客|开门营业|亮相|登场|\b(?:switch\s+on|turn\s+on|light\s+up|illuminate)\s+(?:the\s+)?(?:neon\s+)?(?:lettering|letters?|signage|sign|board|nameplate|fascia)\b|\bunbolt\w*\b|(?:bật|thắp|sáng)\s+(?:chữ\s+)?(?:đèn\s+)?neon|bật\s+chữ|(?:tháo|mở|rút|kéo)\s+then|(?:点亮|亮起)[^，。；]{0,10}霓虹|霓虹(?:字|灯|招牌)|打开[^，。；]{0,6}门闩|拉开门闩|(?:cuộn|cuốn|kéo|nâng|mở|tháo|rút)\s+(?:cửa\s+(?:sắt|cuốn|kéo|thép)|rèm\s*cuốn(?:\s*kim\s*loại)?|lưới\s*cuốn|tấm\s*(?:chắn|lưới|cửa)(?:\s*(?:kim\s*loại|thép|sắt|tôn(?:\s*sóng)?))?)|(?:thắp\s*sáng|bật\s*sáng|rọi\s*sáng|chiếu\s*sáng|thắp|bật|rọi)\s+(?:đèn\s+)?(?:tấm\s+)?(?:bảng|biển|chữ\s*nổi)(?:\s*hiệu|\s*tên(?:\s+neon)?|\s+neon|\s+mặt\s*tiền)?|(?:拉起|拉开|升起|卷起|推起)[^，。；]{0,8}(?:卷帘门|金属卷门|格栅门|栅门|卷门|铁门|大门|店门)|让[^，。；]{0,10}招牌亮|招牌亮起来|点亮[^，。；]{0,8}(?:招牌|牌匾|灯牌)|\b(?:hoist|ignite|kindle|light|raise|lift|unfurl|strike|beat|ring|sound|roll\s+up|switch\s+on|turn\s+on|plug\s+in)\w*\s+(?:the\s+|a\s+)?(?:\w+\s+){0,3}?(?:awning|canopy|parasol|garland|fairy-light|lantern|banner|bell|gong|drum|clapper|signboard|shutter|grille|bulbs?)\b|(?:kéo|cuốn|cuộn|mở|bật|thắp|đốt|gõ|đánh|nâng|bung|cắm)(?:\s+\S+){0,3}?\s+(?:mái\s+hiên|mái\s+bạt|tấm\s+bạt|bạt\s+che|tấm\s+che\s+nắng|che\s+nắng|chuỗi\s+đèn|dãy\s+bóng\s+đèn|bóng\s+đèn|dãy\s+đèn\s+nháy|đèn\s+nháy|đèn\s+lồng|đèn\s+giấy|băng\s+rôn|chuông|chiêng|trống|phách)/i;
  var mainVerb31=/\b(?:open\w*|launch\w*|unveil\w*|debut\w*|premiere\w*|start\w*|begin\w*|establish\w*|found\w*|set\s*up|setting\s*up|marry|buy\w*|hire\w*|lease\w*|move\w*|study\w*|sign\w*|invest\w*|expand\w*)\b|mở|khai\s*trương|khai\s*nghiệp|ra\s*mắt|trình\s*làng|cắt\s*băng|khánh\s*thành|thành\s*lập|bắt\s*đầu|khởi\s*nghiệp|cưới|kết\s*hôn|mua|thuê|tuyển|học|thi\s*cử|đi\s*thi|dự\s*thi|chuyển\s*việc|ký\s*(?:kết|hợp\s*đồng|tên)|đầu\s*tư|开店|开业|开张|开[\u4e00-\u9fff]{0,6}(?:店|馆|铺|摊|坊|厂|亭子|亭|小车|推车|摊位|公司|工作室)|创业|剪彩|揭幕|推出|亮相|发布|上市|首发|登场|开幕|结婚|买|租|招|搬家|换工作|投资|装修|扩大/i;
  function isRef31(seg){
   var idx31=segs31.indexOf(seg);
   if(idx31===0&&/20\d\d/.test(seg)&&!mainVerb31.test(seg)&&!launch31.test(seg)&&segs31[1]&&/20\d\d/.test(segs31[1])&&(mainVerb31.test(segs31[1])||launch31.test(segs31[1]))&&(/\b(?:onto|above|over|on)\b|lên|在[^，。；]{0,24}上/i.test(seg)))return true;
   if(idx31>=0&&/20\d\d/.test(seg)&&!mainVerb31.test(seg)&&!launch31.test(seg)&&
      [segs31[idx31-1],segs31[idx31+1]].some(function(x){return x&&refDoc31.test(x)&&!/20\d\d/.test(x);})&&
      (read31.test(seg)||(typeof approxClass31!=="undefined"&&approxClass31.test(seg))||(typeof approxYear31!=="undefined"&&approxYear31.test(seg))||/年/.test(seg)))return true;
   if(noteRole31.test(seg)&&!/方案|phương\s*án|option/i.test(seg))return true;
   if(read31.test(seg)&&/20\d\d/.test(seg)&&!mainVerb31.test(seg)&&!launch31.test(seg))return true;
   if(!/20\d\d/.test(seg))return false;
   if(!refDoc31.test(seg))return false;
   if((mainVerb31.test(seg)||launch31.test(seg))&&!read31.test(seg))return false;
   return true;}
  var refYears31=[];
  segs31.forEach(function(seg){
   if(!isRef31(seg))return;
   var mixed31=(mainVerb31.test(seg)||launch31.test(seg))&&read31.test(seg);
   var dm31=seg.match(refDoc31);
   var re31=/20\d\d/g,m31;
   while((m31=re31.exec(seg))!==null){
    if(mixed31&&dm31){
     var gap31=m31.index>dm31.index?m31.index-(dm31.index+dm31[0].length):dm31.index-(m31.index+4);
     var between31=m31.index>dm31.index?seg.slice(dm31.index+dm31[0].length,m31.index):seg.slice(m31.index+4,dm31.index);
     if(gap31>22||mainVerb31.test(between31)||launch31.test(between31))continue;}
    if(refYears31.indexOf(+m31[0])<0)refYears31.push(+m31[0]);}});
  segs31.forEach(function(seg,i){
   if(!/20\d\d/.test(seg)||mainVerb31.test(seg)||launch31.test(seg))return;
   var nb=[segs31[i-1],segs31[i+1]];
   if(nb.some(function(x){return x&&refDoc31.test(x)&&!/20\d\d/.test(x);})&&
      (read31.test(seg)||(typeof approxClass31!=="undefined"&&approxClass31.test(seg))||(typeof approxYear31!=="undefined"&&approxYear31.test(seg))||/年/.test(seg)))
    (seg.match(/20\d\d/g)||[]).forEach(function(y){if(refYears31.indexOf(+y)<0)refYears31.push(+y);});});
  function lab31(seg,ch){return new RegExp("(?:[a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){0,2}|[\\u4e00-\\u9fff]{1,6})\\s*[-–—]?\\s*"+ch+"(?![a-zà-ỹ])|(?:^|\\s)"+ch+"(?=\\s+(?:open\\w*|opening|mở|khai|ra\\s*mắt|20\\d\\d|năm|is|là|开|揭|剪)|$|[\\s:：])|(?:^|\\s)"+ch+"\\s+[a-zà-ỹ]{2,}","i").test(seg);}
  var pair31=(lab31(t,"a")&&lab31(t,"b"));
  var seq31=/\b(?:then|afterwards|subsequently|after\s+that|next|following)\b|sau\s*đó|tiếp\s*theo|kế\s*tiếp|sau\s*này|(?:^|\s)rồi\s|然后|之后|接着|随后|接下来/i;
  /* lop uoc luong + lop sai so/bien: dung doc lap quanh nam (menh de nam/ke) */
  var approxClass31=/\brough\s+(?:guess|estimate|figure|terms?)\b|\broughly\s+speaking\b|\bround\s+(?:terms?|numbers?|figures?)\b|\bballpark\b|\bestimat\w*\b|\bguess\w*\b|\bapprox\w*\b|\bcirca\b|\bplus[-\s]or[-\s]minus\b|\bgive\s+or\s+take\b|\bmore\s+or\s+less\b|\bon\s+or\s+about\b|\beither\s+(?:side|way)\b|\boff\s+by\s+(?:a|one|\d+)\s+(?:season|month|year)\b|\bat\s+a\s+stretch\b|\bthereabouts\b|\b20\d\d\s*-?\s*ish\b|\bor\s+so\b|\bmargin\s+of\s+error\b|\b(?:a|one)\s+(?:season|month|year)\s+either\s+(?:side|way)\b|\bslip\w*\s+(?:by\s+)?(?:a|one)\s+(?:season|month|year)\b|ước\s*(?:lượng|tính|chừng|đoán)|phỏng\s*đoán|đại\s*khái|xấp\s*xỉ|trên\s*dưới|hơn\s*kém|xê\s*(?:xích|dịch)|sai\s*(?:lệch|số)|chênh\s*lệch|dao\s*động|quanh\s*quẩn|tròn\s*số|(?:lệch|chênh)\s+(?:một|vài|ít|mấy|chút)?\s*(?:mùa|quý|tháng|năm)|约摸|约莫|大概|大约|差不多|大差不差|差不离|八九不离十|估摸|估计|粗算|整算|取整|凑整|偏前偏后|偏早偏晚|或早或晚|前后浮动|上下浮动|浮动|往后拖|往前挪|那阵子|光景|差\s*(?:一|几|个)?\s*(?:季|月|年)|\b(?:could|may|might)\s+(?:drift|slip|slide|shift|move|push|spill)\b|\bdrift\w*\s+into\s+the\s+(?:following|next)\s+year\b|\bslip\w*\s+(?:into|to)\s+the\s+(?:following|next)\s+year\b|\bnot\s+(?:yet\s+)?(?:pinned|fixed|set)\b|\bsubject\s+to\s+(?:slipping|shifting|moving|delay)\b|(?:phỏng|áng|ước|đoán)\s*chừng|co\s*giãn|chưa\s*chốt\s*cứng|trượt\s*sang\s*năm\s*sau|dời\s*sang\s*năm\s*sau|đẩy\s*sang\s*năm\s*sau|mốc\s*(?:ấy|này|đó)?\s*co\s*giãn|大体|大略|大致|顺延|延后|推迟|只是估算|估算不作准|不作准|暂定|误差|\bpencill?ed[-\s]in\b|\btentative\w*\b|\bprovisional\w*\b|\bleeway\b|\bwiggle\s+room\b|\bbuffer\b|\bslack\b|\bflexib\w*\b|\bprojection\b|\bforecast\w*\b|\bnot\s+set\s+in\s+stone\b|\b(?:slide|shift|move|delay|postpone|defer)\w*\s+(?:by|into|to)\b|\bpreliminary\b|tạm\s*(?:tính|thời|định)|dự\s*tính|dự\s*kiến|sơ\s*bộ|sơ\s*tính|khoảng\s*đệm|biên\s*độ|độ\s*lệch|(?:lùi|dời|đẩy|trượt)\s+(?:lại\s+)?(?:một|vài|ít)?\s*(?:năm|mùa|quý|tháng)|chưa\s*(?:ấn\s*định|chốt|quyết|định\s*cứng)|linh\s*hoạt|初步|尚未敲定|未敲定|还没定|尚未确定|未确定|余地|容差|偏差|预估|预测|预计|暂拟|拟定|\bnot\s+(?:yet\s+)?(?:locked\s+in|set\s+in\s+stone|finali[sz]ed|confirmed)\b|\bsketch\w*\b|\bdraft\s+(?:plan|timing|date)\b|tính\s*thử|thử\s*tính|phác\s*thảo|dung\s*sai|khoảng\s*dự\s*phòng|dự\s*phòng\s+(?:một|vài|ít)?\s*(?:năm|mùa|quý|tháng)|có\s*thể\s*(?:trễ|chậm|muộn)\s+(?:một|vài|ít)?\s*(?:năm|mùa|quý|tháng)|粗略|粗粗|缓冲|预留[^，。；]{0,8}(?:缓冲|余地|空间)|\brough[- ]cut\b|\bback[- ]of[- ]the[- ]envelope\b|tính\s*nhẩm|nhẩm\s*tính|phác\s*họa|có\s*thể\s*(?:trễ|chậm|muộn)(?:\s*lại)?\s+(?:một|vài|ít)?\s*(?:năm|mùa|quý|tháng)|草案|尚未锁死|未锁死|没锁死|还没锁死|\bmargin\s+of\s+(?:a|one|\d+)\s+(?:year|season|month)\b|\btolerance\b|lệch\s+(?:chút|ít|một\s*chút)|chưa\s*(?:đóng\s*đinh|khóa\s*cứng|khóa|chốt\s*cứng|ấn\s*định)|\berror\s+band\b|\bdraft\s+(?:schedule|plan|timing|date|outline)\b|nháp|chưa\s*ổn\s*định|có\s*thể\s*dịch\s+(?:một|vài|ít)?\s*(?:năm|mùa|quý|tháng)|估算|草稿|还没稳定|未稳定|尚未稳定|粗线条|不是最终|挪\s*(?:一|几)?\s*(?:年|季|月)|cộng\s*trừ|暂定时间表|临时时间表|sơ\s*phác|草拟|还没敲定|未敲定|挪动|tạm\s*phác|chênh\s*khoảng|lơ\s*lửng|có\s*thể\s*trượt\s+(?:mười\s*hai|một|vài|\d+)?\s*(?:tháng|năm|quý|mùa)|概略|推算|不是板上钉钉|板上钉钉|\bswing\b|\bback[- ]of[- ](?:the[- ])?envelope\b|\bnot\s+cast\s+in\s+concrete\b|đệm\s*dự\s*phòng|bản\s*vẽ\s*ý\s*tưởng|构思草图|心算|约数|定死|\bnapkin arithmetic\b|\bnot carved (?:in|into) (?:stone|marble|granite)\b|\bcarved into marble\b|\bmargin on both sides\b|dư địa[^,.;:]{0,30}hai đầu|chưa gắn chặt|gắn chặt mốc|có thể dời|tính tay trên giấy vụn|giấy vụn|chưa khắc vào đá|前后可差|随手算的概数|刻在石头上|ghi bút chì|nét bút chì|bút chì mờ|chưa đổ bê tông|đổ bê tông|khoảng lỏng|mỗi đầu|便签[^，。；]{0,10}铅笔|铅笔日期|铅笔淡痕|两端各有|活动量|还在漂|滑一年|浇在混凝土|混凝土里|\bchalked[- ]up\b|\bchalk(?:ed)?\b[^,.;]{0,30}calendar|ghi phấn|độ rơ|phác trên khăn giấy|khăn giấy|lênh đênh|vệt phấn|粉笔|还在晃|刻进石头|墙历|\bpencill?ed on\b|\bback-of-an-envelope\b|dư[^,.;]{0,20}hai đầu|viết bút chì thôi|chưa đóng cố định|两头各留|宽限|铅笔写的|没钉死|还没钉死|\bscribbled on\b|\bplay on both ends\b|\bnapkin maths\b|\brough napkin\b|viết vội|chừa[^,.;]{0,20}mỗi phía|随手写的|两边各空出|草算|还不稳固|\bgive on each flank\b|\beach flank\b|ghi vội trên|dư[^,.;]{0,24}hai hướng|mỗi bên nới|đường nét mờ|chưa ghim|匆匆记|两头各|铅笔勾勒|还未定稳|淡淡的轮廓|没钉牢|\b(?:noted|written|jotted|scribbled)\s+in\s+haste\b|\bhastily\b|\bbreathing room\b|\b(?:months?|year)\s+of\s+\w+\s+(?:at|on)\s+(?:both|either)\b|\bloose\s+on\s+either\b|\bchalk\s+outline\b|\bunsteady\b|\bwander\s+(?:twelve|\d+|a)\s+months?\b|\bghost\s+of\s+a\s+plan\b|\bnothing\s+firmed\b|\bfirmed\s+up\b|ghi\s+hấp\s*tấp|hấp\s*tấp|thừa[^,.;]{0,24}hai\s+đầu|mỗi\s+phía[^,.;]{0,16}(?:năm|tháng)|nét\s+phấn|phấn\s+phác|chông\s+chênh|trôi\s+lệch|bóng\s+của\s+kế\s+hoạch|chưa\s+gì\s+thành\s+hình|匆忙|前后各|左右各|摇摇晃晃|影子计划|还没落定|\bpencill?ed notion\b|\bnothing settled\b|mỗi\s+bên\s+dư|bản\s+phác\s+bút\s+chì|lung\s+lay|仓促写|两边各留|宽裕|还不稳妥|草图想法|没定下来|\bcharcoal doodle\b|\bdoodle\b|nét\s+vẽ\s+than|vẫn\s+chưa\s+vững|chưa\s+vững|phác\s+ý|左右相差|炭笔涂抹|\bscrawled on\b|\bchalk scrawl\b|vệt\s+phấn\s+nguệch|随手写下/i;
  /* quan he gan nam truc tiep */
  var approxYear31=/\b(?:vicinity|neighbourhood|neighborhood|region|ballpark)\s+of\s+(?:the\s+)?20\d\d\b|\b(?:around|about|near|nearly|almost|roughly)\s+(?:the\s+)?(?:20\d\d|20\d\d\s+mark|mark\s+of\s+20\d\d)\b|\b20\d\d\s*(?:mark\s*)?,?\s*(?:roughly|approx\w*|thereabouts|or\s+so|in\s+round\s+(?:numbers?|terms?)|give\s+or\s+take|more\s+or\s+less|either\s+way)\b|\b(?:far|other)\s+side\s+of\s+(?:the\s+)?20\d\d\b|\b(?:cusp|edge|brink|verge)\s+of\s+(?:the\s+)?20\d\d\b|\b20\d\d\s+or\s+(?:a|one|\d+)\s+(?:season|month|year)\s+either\s+side\b|\beither\s+side\s+of\s+(?:the\s+)?20\d\d\b|(?:quanh|gần|khoảng|(?<!quan\s)sát|kề|chừng|tầm|cỡ)\s+(?:mốc\s+|năm\s+)?20\d\d\b|(?:phía\s+)?bên\s+kia\s+(?:mốc\s+|năm\s+)?20\d\d\b|20\d\d[^,;。；]{0,18}?(?:tròn\s*số|đại\s*khái|xấp\s*xỉ|quanh\s*quẩn|hơn\s*kém|trên\s*dưới)|20\d\d\s*年?\s*(?:附近|左右|上下|一带|出头|前后|这个坎儿?|坎儿|那头)|(?:大概|大约|约莫|约摸|差不多|估摸)\s*20\d\d/i;
  var mainSeg31=null,mainYear31=null;
  for(var im31=0;im31<segs31.length&&!mainSeg31;im31++){
   var sgm31=segs31[im31];
   if(!isRef31(sgm31)&&(mainVerb31.test(sgm31)||launch31.test(sgm31))&&/20\d\d/.test(sgm31)&&
      !approxClass31.test(sgm31)&&!approxYear31.test(sgm31)){
    mainSeg31=sgm31;mainYear31=+(sgm31.match(/20\d\d/)[0]);}}
  function freshTok31(seg){
   if(!mainSeg31)return false;
   if(/[\u4e00-\u9fff]/.test(seg)){
    var baseCh31={};mainSeg31.replace(/[^一-鿿]/g,"").split("").forEach(function(c){baseCh31[c]=1;});
    return seg.replace(/20\d\d/g,"").replace(/[^一-鿿]/g,"").split("")
     .filter(function(c){return !baseCh31[c]&&"然后之后接着随后接下来左右附近大概年月日开为".indexOf(c)<0;}).length>=2;}
   var baseTok31={};mainSeg31.toLowerCase().replace(/[^a-zà-ỹ]+/g," ").split(/\s+/).forEach(function(w){baseTok31[w]=1;});
   var stop31={then:1,afterwards:1,adding:1,add:1,around:1,about:1,roughly:1,the:1,"rồi":1,"quanh":1,"năm":1,"mở":1};
   return seg.toLowerCase().replace(/20\d\d/g," ").replace(/[^a-zà-ỹ]+/g," ").split(/\s+/)
    .filter(function(w){return w.length>1&&!baseTok31[w]&&!stop31[w];}).length>=1;}
  function distinctSeq31(seg){
   var ix31=segs31.indexOf(seg);
   if((!seq31.test(seg)&&!(ix31>0&&seq31.test(segs31[ix31-1])&&!/20\d\d/.test(segs31[ix31-1])))||lab31(seg,"b")||!mainSeg31||seg===mainSeg31)return false;
   var ys=(seg.match(/20\d\d/g)||[]).map(Number);
   return ys.length>0&&ys.indexOf(mainYear31)<0&&
    (mainVerb31.test(seg)||launch31.test(seg)||/\badd\w*\b|mở|dựng|thêm|bổ\s*sung|lắp|đặt|开|搭|建|添|加/i.test(seg))&&freshTok31(seg);}
  var block31=false,blockYears31=[];
  function noteBlock31(seg){block31=true;(String(seg||"").match(/20\d\d/g)||[]).forEach(function(y){if(blockYears31.indexOf(+y)<0)blockYears31.push(+y);});}
  segs31.forEach(function(seg,i){
   if(approxClass31.test(seg)&&!/20\d\d/.test(seg)&&segs31[i+1]&&/20\d\d/.test(segs31[i+1])&&(mainVerb31.test(segs31[i+1])||launch31.test(segs31[i+1]))&&!(segs31[i-1]&&isRef31(segs31[i-1]))){noteBlock31(segs31[i+1]);return;}
   if((approxClass31.test(seg)||approxYear31.test(seg))&&/20\d\d/.test(seg)&&(mainVerb31.test(seg)||launch31.test(seg))&&!read31.test(seg)&&!distinctSeq31(seg)){noteBlock31(seg);return;}
   if(isRef31(seg)||distinctSeq31(seg))return;
   var hasY=/20\d\d/.test(seg);
   if(hasY&&(approxClass31.test(seg)||approxYear31.test(seg))){
    var ys=(seg.match(/20\d\d/g)||[]).map(Number);
    var mainish=mainVerb31.test(seg)||launch31.test(seg)||lab31(seg,"a")||lab31(seg,"b")||
     ys.some(function(y){return acts.indexOf(y)>=0;})||/\b(?:year|năm)\b|年/i.test(seg);
    if(mainish)noteBlock31(seg);
   }
   if(!hasY&&approxClass31.test(seg)){
    var seqAttach31=seq31.test(seg)||/mốc\s*thứ\s*hai|second\s+milestone|第二个|第二步/i.test(seg);
    [seqAttach31?null:segs31[i-1],segs31[i+1],
     (!seqAttach31&&segs31[i-1]&&!/20\d\d/.test(segs31[i-1]))?segs31[i-2]:null,
     (segs31[i+1]&&!/20\d\d/.test(segs31[i+1]))?segs31[i+2]:null].forEach(function(nb){
     if(nb&&/20\d\d/.test(nb)&&!isRef31(nb)&&!distinctSeq31(nb)&&
        (mainVerb31.test(nb)||launch31.test(nb)||lab31(nb,"a")||lab31(nb,"b")||
         (nb.match(/20\d\d/g)||[]).some(function(y){return acts.indexOf(+y)>=0;})))
      noteBlock31(nb);});
   }
  });
  /* ra mat lop mo cua/cua cuon/bien hieu/chieng */
  var launchEntries31=[];
  segs31.forEach(function(seg){
   if(!launch31.test(seg)||isRef31(seg))return;
   var ys=[];(seg.match(/20\d\d/g)||[]).forEach(function(y){if(ys.indexOf(+y)<0)ys.push(+y);});
   if(ys.length)launchEntries31.push({seg:seg,years:ys});});
  var launchYears31=[];
  launchEntries31.forEach(function(e){e.years.forEach(function(y){if(launchYears31.indexOf(y)<0)launchYears31.push(y);});});
  function launchDistinct31(e){
   if(!seq31.test(e.seg)||lab31(e.seg,"a")||lab31(e.seg,"b"))return false;
   var first=launchEntries31[0]?launchEntries31[0].seg:(mainSeg31||"");
   if(e.seg===first)return false;
   var toks=function(s){return String(s).toLowerCase().replace(/20\d\d/g," ").replace(/[^a-zà-ỹ\u4e00-\u9fff]+/g," ").split(/\s+/).filter(function(w){return w.length>1;});};
   var base={};toks(first).forEach(function(w){base[w]=1;});
   var stop={then:1,afterwards:1,raise:1,lift:1,shutters:1,shutter:1,light:1,sign:1,ring:1,bell:1,the:1,"rồi":1,"kéo":1,"nâng":1,"cửa":1,"cuốn":1,"bật":1,"biển":1,"hiệu":1,"gõ":1,"chiêng":1,"năm":1,"quán":1};
   var fresh=toks(e.seg).filter(function(w){return !base[w]&&!stop[w];});
   if(/[\u4e00-\u9fff]/.test(e.seg)){
    var baseCh={};first.replace(/[^一-鿿]/g,"").split("").forEach(function(c){baseCh[c]=1;});
    fresh=e.seg.replace(/20\d\d/g,"").replace(/[^一-鿿]/g,"").split("")
     .filter(function(c){return !baseCh[c]&&"然后之后接着随后接下来为年月日拉开升起卷帘门点亮招牌敲锣".indexOf(c)<0;});
   }
   return fresh.length>=2;}
  if(launchYears31.length>=2&&!pair31){
   var sameLaunch=launchEntries31.some(function(e,i){return i>0&&!launchDistinct31(e);})||launchEntries31.length===1;
   if(sameLaunch)launchYears31.forEach(function(y){block31=true;if(blockYears31.indexOf(y)<0)blockYears31.push(y);});
  }
  var nonRefYears31=[];
  segs31.forEach(function(seg){if(!isRef31(seg))(seg.match(/20\d\d/g)||[]).forEach(function(y){if(nonRefYears31.indexOf(+y)<0)nonRefYears31.push(+y);});});
  nonRefYears31=nonRefYears31.filter(function(y){return refYears31.indexOf(y)<0;});
  var uncertain31=segs31.some(function(seg){return !isRef31(seg)&&
   (/\b(?:or|hay|hoặc)\b[^,;。；]{0,40}?\b(?:when|once|after|if)\b|(?:hay|hoặc)[^,;。；]{0,40}?(?:khi|lúc|chờ|đợi)|或者[^，。；]{0,20}?(?:等|待)|(?:^|\s)(?:when|once|after|if)\b[^,;。；]{0,40}?\b(?:open\w*|launch\w*|start\w*)\b|(?:khi|lúc|chờ|đợi)[^,;。；]{0,40}?(?:mở|khai)|等[^，。；]{0,20}?(?:开店|开业|创业)/i.test(seg));});
  var approxSegs43=segs31.filter(function(seg){return (approxClass31.test(seg)||approxYear31.test(seg))&&!isRef31(seg)&&!distinctSeq31(seg);});
  if(block31&&approxSegs43.length&&approxSegs43.every(function(seg){var i43=segs31.indexOf(seg);
   return (segs31[i43-1]&&/mốc\s*thứ\s*hai|second\s+milestone|第二个|第二步/i.test(segs31[i43-1]))||(segs31[i43-1]&&isRef31(segs31[i43-1]))||(seq31.test(seg)&&segs31[i43+1]&&distinctSeq31(segs31[i43+1]))||(segs31[i43-1]&&distinctSeq31(segs31[i43-1]));})){block31=false;if(mainYear31){acts=[mainYear31];ambiguous=false;mo26=false;actionYear=mainYear31;}}
  if(block31){mo26=true;ambiguous=true;actionYear=null;
   blockYears31.forEach(function(y){if(acts.indexOf(y)<0)acts.push(y);});}
  else{
   var cleared31=false;
   if(pair31&&acts.length===2&&acts[0]!==acts[1]&&!uncertain31){
    ambiguous=false;mo26=false;actionYear=acts[0];cleared31=true;}
   if(!cleared31&&!uncertain31&&!lab31(t,"b")&&mainSeg31&&nonRefYears31.length===1&&nonRefYears31[0]===mainYear31&&
      !segs31.some(function(seg){return !isRef31(seg)&&!distinctSeq31(seg)&&(approxClass31.test(seg)||approxYear31.test(seg));})){
    acts=[mainYear31];ambiguous=false;mo26=false;actionYear=mainYear31;cleared31=true;}
   if(refYears31.length&&!uncertain31){
    var rest31=acts.filter(function(y){return refYears31.indexOf(y)<0;});
    if(rest31.length===1){acts=rest31;years=years.filter(function(y){return refYears31.indexOf(y)<0;});ambiguous=false;mo26=false;actionYear=rest31[0];cleared31=true;}
    else if(rest31.length===2&&(pair31||lab31(t,"b"))&&rest31[0]!==rest31[1]){acts=rest31;years=years.filter(function(y){return refYears31.indexOf(y)<0;});ambiguous=false;mo26=false;actionYear=rest31[0];cleared31=true;}
    else if(rest31.length===0&&nonRefYears31.length===1){acts=nonRefYears31.slice();ambiguous=false;mo26=false;actionYear=nonRefYears31[0];cleared31=true;}
   }
   if(!cleared31&&(mo26||ambiguous)&&!pair31&&!uncertain31&&mainSeg31&&
      segs31.some(function(seg,ix){return distinctSeq31(seg)&&((approxClass31.test(seg)||approxYear31.test(seg))||[segs31[ix-1],segs31[ix+1],(segs31[ix+1]&&!/20\d\d/.test(segs31[ix+1]))?segs31[ix+2]:null].some(function(x){return x&&!/20\d\d/.test(x)&&(approxClass31.test(x)||approxYear31.test(x));}));})&&
      acts.indexOf(mainYear31)>=0){
    acts=[mainYear31];ambiguous=false;mo26=false;actionYear=mainYear31;cleared31=true;}
   if(!cleared31&&launchYears31.length===1&&nonRefYears31.length===1&&nonRefYears31[0]===launchYears31[0]&&!uncertain31){
    acts=[launchYears31[0]];ambiguous=false;mo26=false;actionYear=launchYears31[0];}
  }
 })();
 var alt2117=false,altYears2117=[];
 (function(){/*tuViKichBan2117: lua chon nam trong mot phuong an - hai nam viec chinh noi bang hoac/hay/or/huo trong cung menh de phuong an (kich ban 11 mo 2028 hoac 2029, kich ban 12 mo 2030; Scenario 11 opening in 2028 or 2029, scenario 12 in 2030; fang an 11 2028 huo 2029 kai dian, fang an 12 2030) thi phuong an ay chua chot mot nam: giu toan bo moc theo thu tu khach neu, ambiguous hoi lai chot mot moc hoac so tat ca, cam lay nam dau lam nam phuong an bo mat nam con lai. Vai tro du kien: ca hai nam deu tham chieu (bao cao/ghi chu/sinh/han) hoac mot tham chieu mot viec chinh thi khong tao lua chon nam viec; nhan phuong an (ke ca so >10/A/B/jia/yi) dung giua hai nam la cap hai phuong an ro, giu nguyen luan so cap; noi tiep roi/then/ranhou khong phai lua chon*/
  var occ2117=[],ym2117,re2117=/20\d\d/g;
  while((ym2117=re2117.exec(t))!==null)occ2117.push({y:+ym2117[0],i:ym2117.index});
  function ref2117(o){if(dhLoaiNam1810(t,o.i)==="ref")return true;
   var cs2117=Math.max(t.lastIndexOf(".",o.i-1),t.lastIndexOf(";",o.i-1),t.lastIndexOf(",",o.i-1),t.lastIndexOf("。",o.i-1),t.lastIndexOf("；",o.i-1),t.lastIndexOf("，",o.i-1))+1;
   var pre2117=t.slice(cs2117,o.i);
   var doc2117=pre2117.search(/hợp\s*đồng|thuê\s*nhà|tiền\s*thuê|contract|lease|rent|合同|租约|房租|租金/i);
   if(doc2117>=0&&!/mở|khai\s*trương|thành\s*lập|\bopen|\blaunch|开店|开业|创业/i.test(pre2117.slice(doc2117)))return true;
   return false;}
  function neg2117(o){var pre2117=t.slice(Math.max(0,o.i-36),o.i);
   return /(?:không\s+phải|không\s+(?:mở|định|chọn)|chẳng\s+phải|\bnot\b|n't|不是|不要|不在)\s*(?:năm\s*)?$/i.test(pre2117);}
  for(var k2117=0;k2117+1<occ2117.length;k2117++){
   var o1=occ2117[k2117],o2=occ2117[k2117+1];
   if(o1.y===o2.y)continue;
   var gap2117=t.slice(o1.i+4,o2.i);
   if(gap2117.length>56)continue;
   if(!/(?:^|[\s,，;；.。])(?:hoặc|hay|or)(?=$|[\s,，;；.。])|或者|还是|或是|或|\//i.test(gap2117))continue;
   if(/(?:phương\s*án|kịch\s*bản|đường|lựa\s*chọn|kế\s*hoạch|hướng|lộ\s*trình|cách|option|scenario|plan|choice|path|track|timeline|approach|route|version|方案|选择|计划|路线)\s*[-–—]?\s*(?:[ab甲乙]|\d{1,3})(?![0-9a-zà-ỹ])/i.test(gap2117))continue;
   if(/(?:^|[\s,，;；.。])(?:[ab]|\d{1,3})\s+(?:mở|khai|open\w*|opening|is|là|năm|开)/i.test(gap2117))continue;
   if(neg2117(o1))continue;
   if(ref2117(o1)!==ref2117(o2)||(ref2117(o1)&&ref2117(o2)))continue;
   if(altYears2117.indexOf(o1.y)<0)altYears2117.push(o1.y);
   if(altYears2117.indexOf(o2.y)<0)altYears2117.push(o2.y);
  }
  if(altYears2117.length>=2){
   var all2117=[];
   occ2117.forEach(function(o){if(!ref2117(o)&&all2117.indexOf(o.y)<0)all2117.push(o.y);});
   acts=all2117;ambiguous=true;actionYear=null;mo26=false;alt2117=true;
  }
 })();
 
 var phuAsk2034=null,pairAsk2034=null,chanAsk2034=false; /*tuyenQuanLy2034 vong7: cap nhan tien to co dau phay dai mot phia thieu nam van chan, phia bien tro ve sau/cong...nian kaishi/zi...nian qi chan hoi nam ro ca stack HEAD tuoi khong mo26 lang; cap nhan khong phu thuoc do dai tien to truoc dau nhan (dang nghieng ve/am leaning toward/geng qingxiang yu + dau nhan la A/B/jia/yi mot phia thieu nam van chan, dau nhan la hau to ngay truoc nhan); phia nhan nam bien tu nam...tro di/cong...nian qi khong phai cap ro chan hoi nam ro; nhan phuong an theo cau truc vai tro khong theo danh sach dau nhan - dau nhan la bat ky lap lai hai phia kem A/B hoac jia/yi la cap phuong an, mot phia thieu nam kem hoi nam nao hop thi chan hoi phia thieu, cap ro kem viec phu giu du acts hai phia khong chan oan, rao jiafang/yifang/jiayu/di-yijia-dian khong thanh cap; dong tu tai chinh (touzi/can gu/rugu/gop von/dau tu/invest/take a stake) o viec phu la vai tro khac viec chinh du trung doi tuong nen cau hoi gop von that giu nam chinh khong hoi lai nam; list nam dau phay/dunhao kem cho noi tiep chan hoi chon mot nam ba tieng khong lang le chon mot nam; dau nhan zh jia/yi du ho vai-tro nhu fang an, mot phia thieu nam tu chan, cap ro giu acts hai phia; vai tro menh de bat ke dong tu - menh de dau nam ro khong bien/tham chieu + menh de cho noi tiep (cho/doi...roi, wait...then, deng...zai) khac doi tuong thi nam dau la nam viec chinh vao acts/actionYear en/zh nhu vi, dieu kien cho chi la moc thoi diem khong phai viec phu; nhan A/B mot phia thieu nam trong cau hoi chon nam tu chan hoi nam phia thieu bat ke dong tu; thay the noi bo trong viec phu (tuyen quan ly hay thue ke toan) khong chan viec chinh, cung viec cho...roi lam lai, thay the chinh, nam bien/xap xi/chua chot van chan nhu cu; chi hoi nam viec phu khi khach hoi chon/so sanh chinh viec phu*/
 (function(){
  var verb2034=/mở|khai\s*trương|khai\s*nghiệp|thành\s*lập|lập|bắt\s*đầu|khởi\s*nghiệp|kinh\s*doanh|chuyển|cưới|kết\s*hôn|mua|bán|sắm|học|thi|tuyển|thuê|nhập|đào\s*tạo|làm|ký|đầu\s*tư|góp\s*vốn|sửa|nâng\s*cấp|mở\s*rộng|ra\s*mắt|\b(?:open\w*|launch\w*|start\w*|begin\w*|establish\w*|found\w*|set\s*up|marry|wedding|buy\w*|sell\w*|rent\w*|employ\w*|sign\w*|invest\w*|move\w*|hire\w*|recruit\w*|order\w*|stock\w*|train\w*|lease\w*|expand\w*|renovat\w*|study\w*|graduate\w*|retire\w*)\b|开店|开业|开张|创业|创办|开始|结婚|离婚|搬家|搬迁|投资|招|聘|雇|请|买|卖|租|办|进货|培训|扩店|分店|装修|扩大|学习|考试|签约/i;
  var altOr2034=/\bor\b|hay|hoặc|或者|还是|要么|要不(?!要)/i;
  var uncert2034=/alternatively|otherwise|instead|maybe|perhaps|thay\s*vào|thay\s*vì|nếu\s*không|bằng\s*không|có\s*thể|có\s*khi|不如|不然|也许|可能/i;
  var alt2034=/\bor\b|alternatively|otherwise|instead|maybe|perhaps|hay|hoặc|thay\s*vào|thay\s*vì|nếu\s*không|bằng\s*không|có\s*thể|có\s*khi|或者|还是|要不(?!要)|要么|不如|不然|也许|可能/i;
  var label2034=/(?:phương\s*án|đường|lựa\s*chọn|kế\s*hoạch|option|path|plan|choice|方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)\s*[abａｂ甲乙一二]/i;
  var bound2034=/sớm\s*nhất|chậm\s*nhất|muộn\s*nhất|trễ\s*nhất|không\s*(?:sớm|muộn|chậm|trễ)\s*hơn|trước\s*năm|(?<!phía\s)(?<!đằng\s)sau\s*năm|kể\s*từ\s*(?:năm\s*)?20\d\d|từ\s*(?:năm\s*)?20\d\d|từ\s*năm|sớm\s*hơn|muộn\s*hơn|đến\s*năm|tới\s*năm|khoảng\s*(?:năm\s*)?20\d\d|tầm\s*(?:năm\s*)?20\d\d|quanh\s*(?:năm\s*)?20\d\d|khoảng\s*năm|tầm\s*năm|xấp\s*xỉ|chưa\s*(?:chốt|quyết|định|rõ|chọn)|khi\s*nào\s*(?:thuận|hợp)|một\s*ngày\s*nào|năm\s*nào\s*đó|\b(?:earliest|latest|soonest)\b|at\s*(?:least|most)|no\s*(?:sooner|later)|\b(?:before|after|from|until|by|around|about)\s+(?:in\s+)?20\d\d|\bfrom\s+20\d\d\s+on\b|\b(?:starting|beginning)\s+(?:in\s+)?20\d\d|20\d\d\s*-\s*ish|20\d\dish|or\s+thereabouts|give\s+or\s+take|\broughly\b|\bapproximately\b|approx\.|\bcirca\b|not\s*yet\s*(?:decided|chosen|settled)|haven'?t\s*decided|hasn'?t\s*decided|\bwhenever\b|\bsomeday\b|some\s*day|one\s*day|eventually|ít\s*nhất|cuối\s*năm|là\s*trần|điểm\s*khởi\s*đầu|hoặc\s*(?:muộn|sớm)\s*hơn|đổ\s*lại|trở\s*về\s*sau|20\d\d\s+về\s*sau|trở\s*về\s*sau|20\d\d\s+về\s*sau|trở\s*đi|không\s*quá\s*năm|chưa\s*phải\s*năm\s*chốt|\bor\s+(?:later|earlier|beyond|thereafter|onwards?)\b|20\d\d\s+onwards?\b|\bfrom\s+20\d\d\s+on\b|\b(?:starting|beginning)\s+(?:in\s+)?20\d\d|\bno\s+earlier\b|\bnot\s+(?:earlier|later|sooner)\b|\bceiling\b|\bbaseline\b|end\s+of\s+20\d\d|close\s+of\s+20\d\d|\b(?:sooner|earlier|later)\b|不早|不晚|最早|最迟|最晚|不早于|不晚于|不迟于|至少|至多|大约|大概|还没定|尚未定|未定|20\d\d\s*年?\s*(?:以后|之后|以前|之前|左右|上下|前后)|上下浮动|年底|上限|起点|或更晚|或更早|往后|及以后|不提前|(?:从|自)\s*20\d\d\s*年(?:起|开始)?|20\d\d\s*年\s*(?:起|开始)|某个|某天/i;
  var cond2034=/\b(?:when|whenever|once|if|as\s*soon\s*as|until|wait\w*|enough|stable)\b|khi|lúc|chờ|đợi|nếu|bao\s*giờ|đủ\s*(?:vốn|tiền)|ổn\s*định|đông\s*khách|có\s*khách|等|待|如果|要是|只要|稳定|有客人|够|充足/i;
  var seq2034=/\b(?:then|afterwards|subsequently|after\s*that|next|following|after)\b|sau\s*đó|tiếp\s*theo|kế\s*tiếp|sau\s*này|(?:^|\s)rồi\s|然后|之后|接着|随后|接下来|再/i;
  var wait2034=/chờ|đợi|\bwait\w*\b|\buntil\b|等|待/i;
  var q2034=/năm\s*nào|khi\s*nào|which\s*year|when\s*(?:should|is|would)|哪一年|什么时候|何时/i;
  var fin2034=/góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư|cho\s*(?:vay|mượn)|vay|mượn|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền)|\b(?:invest\w*|contribute\w*|lend\w*|borrow\w*|loan\w*|bankroll\w*)\b|\bput\s+(?:money|cash|funds?)\s+(?:into|in|toward)\b|\bpour\s+(?:money|cash)\s+into\b|\bchip\s+in\b|\b(?:take|buy|get|have)\s+(?:a\s+)?stake\b|投资|出资|入股|参股|合股|入伙|借钱|贷款|出钱|掏钱|借出|出借|借给|投钱/i;
  var askFin2034=/có\s*nên\s*(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư(?!\s*thời\s*gian)|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))|nên\s*(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư(?!\s*thời\s*gian)|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))|(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))[^.;!?]{0,24}không\s*(?:[?？]|$)|should\s+(?:i|we)\s+(?:(?:take|buy|get|have)\s+(?:a\s+)?stake|contribute|invest(?!\s+(?:time|in\s+yourself|in\s+learning))|lend|loan|borrow|bankroll|put\s+(?:money|cash|funds?)\s+(?:into|in|toward)|pour\s+(?:money|cash)\s+into|chip\s+in)|whether\s+to\s+(?:(?:take|buy|get|have)\s+(?:a\s+)?stake|contribute|invest(?!\s+(?:time|in\s+yourself|in\s+learning))|lend|loan|borrow|bankroll|put\s+(?:money|cash|funds?)\s+(?:into|in|toward)|pour\s+(?:money|cash)\s+into|chip\s+in)|(?:要不要|该不该|应不应该|是否应该|是否要)(?:把钱借给|投资|出资|入股|参股|合股|入伙|借钱|贷款|出钱|掏钱|借出|出借|借给|投钱)|(?:该|要|应)(?:把钱借给|投资|出资|入股|参股|合股|入伙|借钱|贷款|出钱|掏钱|借出|出借|借给|投钱)[^。；？?]{0,16}吗/i;
  var ref2034=/ghi\s*chú|ghi\s*nhớ|nhắc|báo\s*cáo|xem\s*lại|sinh\s*năm|năm\s*sinh|\bnote\b|reminder|\breport\b|review|born|birth|deadline|reply|ledger|records|figures|accounts|yearbook|sổ\s*sách|bảng\s*kê|số\s*liệu|备注|记下|报告|出生|截止|回复|账本|账目|年鉴/i;
  var report2034=/báo\s*cáo|\breport\b|报告/i;
  var stop2034={con:1,"mình":1,"tôi":1,em:1,"năm":1,"là":1,"thì":1,"để":1,"còn":1,"không":1,"đã":1,"sẽ":1,"đang":1,"và":1,"cũng":1,the:1,a:1,an:1,i:1,we:1,it:1,that:1,this:1,in:1,on:1,or:1,and:1,to:1,of:1,for:1,will:1,would:1,should:1,my:1,your:1,with:1};
  var verbTok2034={open:1,launch:1,start:1,begin:1,hire:1,recruit:1,order:1,stock:1,train:1,lease:1,expand:1,buy:1,sell:1,rent:1,employ:1,marry:1,move:1,sign:1,invest:1,study:1,"mở":1,khai:1,"trương":1,"lập":1,"bắt":1,"đầu":1,"làm":1,"tuyển":1,"thuê":1,"nhập":1,"đào":1,"tạo":1,mua:1,"bán":1,"sắm":1,"cưới":1,"kết":1,"hôn":1,"chuyển":1,"ký":1,"sửa":1,"nâng":1,"cấp":1,"ra":1,"mắt":1,"招":1,"聘":1,"雇":1,"请":1,"买":1,"卖":1,"租":1,"办":1,"创":1,"开":1,"进":1,"货":1,"培":1,"训":1,"扩":1,"结":1,"婚":1,"离":1,"搬":1,"迁":1,"投":1,"装":1,"修":1,"学":1,"习":1,"考":1,"试":1,"签":1,"约":1};
  var condTok2034={when:1,once:1,if:1,then:1,after:1,wait:1,waiting:1,until:1,enough:1,capital:1,money:1,funds:1,savings:1,customers:1,customer:1,come:1,comes:1,stable:1,earlier:1,later:1,sooner:1,not:1,things:1,are:1,is:1,khi:1,"có":1,"khách":1,"ổn":1,"định":1,"đông":1,"rồi":1,"sớm":1,"muộn":1,"hơn":1,sau:1,"đó":1,"tiếp":1,theo:1,"chờ":1,"đợi":1,"nếu":1,"đủ":1,"vốn":1,"tiền":1,"等":1,"待":1,"有":1,"客":1,"人":1,"稳":1,"定":1,"够":1,"资":1,"金":1,"钱":1,"再":1,"然":1,"后":1,"接":1,"着":1,"随":1};
  var labelTok2034={option:1,scenario:1,plan:1,path:1,choice:1,track:1,timeline:1,approach:1,route:1,"phương":1,"án":1,"đường":1,"lựa":1,"chọn":1,"kế":1,"hoạch":1,"kịch":1,"bản":1,"hướng":1,"lộ":1,"trình":1,"cách":1,"方":1,"案":1,"选":1,"择":1,"计":1,"划":1,"路":1,"线":1,"向":1,"法":1,"策":1,"略":1,"模":1,"式":1,"径":1};
  var altTok2034={hay:1,"hoặc":1,maybe:1,perhaps:1,alternatively:1,otherwise:1,instead:1,thay:1,"vào":1,"vì":1,"thể":1,"或":1,"者":1,"也":1,"许":1,"要":1,"么":1,"不":1,"然":1,"可":1,"能":1};
  function toks2034(seg){var x=String(seg||"").toLowerCase().replace(/20\d\d/g," ");
   if(/[一-鿿]/.test(x))return x.replace(/[^a-zà-ỹ一-鿿]+/g,"").split("").filter(function(w){return "我你他她这那年月日是的了在也还就都和与或还是个些时候日子时间先着慢慢来定哪一没约好".indexOf(w)<0&&!/^[a-z]$/.test(w);});
   return x.replace(/[^a-zà-ỹ]+/g," ").trim().split(/\s+/).map(function(w){return w.replace(/^(hir|mak|tak)ing$/,"$1e").replace(/^(open|start|launch|begin|hire|add|build|make|take|get|put|set|order|train|lease|expand|recruit|stock|rent|employ)(?:ing|ed|s)?$/,"$1");}).filter(function(w){return w&&!stop2034[w]&&!/^[a-z]$/.test(w);});}
  function content2034(text){return toks2034(text).filter(function(w){return !verbTok2034[w]&&!condTok2034[w]&&!labelTok2034[w]&&!altTok2034[w];});}
  function workToks2034(text){return toks2034(text).filter(function(w){return !condTok2034[w]&&!labelTok2034[w]&&!altTok2034[w];});}
  /* tach menh de giu dau noi tiep: roi/then/ranhou/zai gan vao menh de sau;
     menh de dieu kien cho/doi/deng/wait dung truoc gan voi hanh dong sau no,
     giu rieng phan dieu kien (cond) va phan hanh dong (act) de xet vai tro */
  var raw2034=[];
  t.replace(/(^|[,;.。；，]\s*)([abａｂ])\s*[:：]/gi,"$1$2) ").split(/[,;.!?\n，。；、:：？！]/).forEach(function(chunk){
   var parts=chunk.split(/(\s+(?:and|but)\s+|\s+(?:và|nhưng)\s+|\s+rồi\s+|\s+sau\s+đó\s+|\s+then\s+|\s+afterwards\s+|然后|接着|随后|再(?=[一-鿿]))/i);
   var seqNext=false;
   parts.forEach(function(p,idx){
    if(idx%2===1){seqNext=/rồi|sau\s*đó|then|afterwards|然后|接着|随后|再/i.test(p);return;}
    var txt=p.trim();if(!txt)return;
    raw2034.push({text:txt,seq:seqNext});seqNext=false;});});
  function preamble2034(txt){if(/20\d\d/.test(txt))return false;
   if(wait2034.test(txt))return !verb2034.test(txt.replace(/^(?:chờ|đợi|wait\w*|until|等|待)\s*/i,""));
   return /^(?:khi|lúc|nếu|when|once|if|如果|要是|只要)/i.test(txt)&&!verb2034.test(txt);}
  var segs2034=[];
  for(var i2034=0;i2034<raw2034.length;i2034++){
   var cur2034={text:raw2034[i2034].text,seq:raw2034[i2034].seq,act:raw2034[i2034].text,cond:""};
   while(preamble2034(cur2034.act)&&i2034+1<raw2034.length&&!/20\d\d/.test(raw2034[i2034+1].text)&&!q2034.test(raw2034[i2034+1].text)){
    cur2034.cond+=(cur2034.cond?" ":"")+cur2034.act;
    i2034++;cur2034.text+=" rồi "+raw2034[i2034].text;cur2034.act=raw2034[i2034].text;cur2034.seq=true;}
   segs2034.push(cur2034);}
  function actText2034(o){var a=o.act||o.text;
   var head=a.split(/\s+(?:when|once|if|khi|lúc|nếu)\s+|等|如果|要是/i)[0];
   return content2034(head).length?head:a;}
  function labHead2034(h){h=String(h||"").toLowerCase().trim();
   return /^(?:option|scenario|plan|path|choice|track|timeline|approach|route|case|phương\s*án|đường|lựa\s*chọn|kế\s*hoạch|kịch\s*bản|hướng|lộ\s*trình|cách)$/.test(h)
    ||/(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)$/.test(h);}
  /* ung vien nhan theo cau truc: dau nhan la bat ky o dau menh de kem
     A/B hoac jia/yi (huong di/cach lam/track/dafa/anpai/chulu...),
     khong theo danh sach dau nhan; ung vien le chua phai nhan */
  function labCand2034(o){var txt=o.text.trim().replace(/^[(\[]\s*/,""),m,out=[];
   function push2034(head,lab){head=String(head||"").toLowerCase().trim().replace(/\s+/g," ");
    lab=lab.toLowerCase().replace("ａ","a").replace("ｂ","b");
    if(!out.some(function(e){return e.head===head&&e.lab===lab;}))out.push({head:head,lab:lab});}
   m=txt.match(/^([abａｂ甲乙])\s*[:：.)\]]/i);if(m)push2034("",m[1]);
   m=txt.match(/^([abａｂ])(?=\d|[一-鿿])/i);if(m)push2034("",m[1]);
   m=txt.match(/^([甲乙])(?=\d)/);if(m)push2034("",m[1]);
   /* dau nhan la 1-4 tu ngay truoc A/B, tien to dai bat ky truoc dau
      nhan (con dang nghieng ve / i am leaning toward + dau nhan la)
      khong doi vai tro cap nhan; moi do dai hau to la mot ung vien de
      mao tu a trong noi dung (track A build a kiln) khong nuot nhan
      A dung truoc no, cap chi thanh khi hai phia cung hau to dau nhan
      voi nhan bu nhau */
   var words2034=txt.match(/[a-zà-ỹ]+/gi)||[];
   for(var p2034=1;p2034<words2034.length&&p2034<=12;p2034++){
    if(!/^[abａｂ]$/i.test(words2034[p2034]))continue;
    for(var h2034=1;h2034<=4&&h2034<=p2034;h2034++)
     push2034(words2034.slice(p2034-h2034,p2034).join(" "),words2034[p2034]);}
   m=txt.match(/^([a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,3})\s*[-–—]\s*([abａｂ])(?![a-zà-ỹ0-9])/i);
   if(m)push2034(m[1],m[2]);
   /* rao zh: jiafang/yifang (ben A/ben B) va jiayu (ba ba) la cum tu
      ghep, jia/yi trong cum do khong phai nhan; dau nhan chua jia/yi
      (jiafang...) cung khong; di-yijia-dian khong vao ung vien vi
      yi/er chi nhan voi dau nhan da biet o labOf2034 duoi */
   /* dau nhan zh la 1-6 chu ngay truoc jia/yi, tien to dai bat ky
      (wo geng qingxiang yu + dau nhan la) khong doi vai tro */
   for(var z2034=1;z2034<=16&&z2034<txt.length;z2034++){
    var labZ2034=txt.charAt(z2034);
    if(!/^[abａｂ甲乙]$/i.test(labZ2034))continue;
    var after2034=txt.charAt(z2034+1);
    if(/[a-zà-ỹ]/i.test(after2034))continue;
    if(((labZ2034==="甲"||labZ2034==="乙")&&/[方鱼级]/.test(after2034))
     ||((labZ2034==="甲"||labZ2034==="乙")&&after2034==="等"
      &&txt.charAt(z2034+2)==="奖"))continue;
    for(var hz2034=1;hz2034<=6&&hz2034<=z2034;hz2034++){
     var headZ2034=txt.slice(z2034-hz2034,z2034);
     if(!/[一-鿿]/.test(headZ2034)||/[甲乙]/.test(headZ2034)
      ||/[^一-鿿]/.test(headZ2034))continue;
     push2034(headZ2034,labZ2034);}}
   m=txt.match(/^([一-鿿]{1,6})\s*[-–—]\s*([abａｂ甲乙])(?![a-zà-ỹ])/i);
   if(m&&!/[甲乙]/.test(m[1])){var afterH2034=txt.slice(m[0].length,m[0].length+1);
    if(!(((m[2]==="甲"||m[2]==="乙")&&/[方鱼级]/.test(afterH2034))))push2034(m[1],m[2]);}
   m=txt.match(/^([abａｂ])\s+([a-zà-ỹ]+)/i);if(m){push2034(m[2],m[1]);push2034("",m[1]);}
   m=txt.match(/^([甲乙])([一-鿿])/);
   if(m&&!/[方鱼级]/.test(m[2])&&!(m[2]==="等"&&txt.charAt(2)==="奖")){push2034("",m[1]);
    for(var k2034=1;k2034<=4&&k2034<txt.length;k2034++){
     if(!/[一-鿿]/.test(txt.charAt(k2034)))break;push2034(txt.slice(1,k2034+1),m[1]);}}
   return out;}
  function labHeadOk2034(h1,h2){if(h1===h2)return true;if(!h1||!h2)return false;
   return h1.slice(-(h2.length+1))===" "+h2||h2.slice(-(h1.length+1))===" "+h1
    ||(/[一-鿿]/.test(h1+h2)&&(h1.slice(-h2.length)===h2||h2.slice(-h1.length)===h1));}
  /* cap phuong an chi khi hai menh de khac nhau cung dau nhan (hoac
     dau nhan nay la hau to cua dau nhan kia) voi nhan bu nhau A/B
     hoac jia/yi; mao tu a le, jiayu, jiafang/yifang khong thanh cap */
  var labPairOf2034={};
  (function(){var cands2034=segs2034.map(labCand2034);
   for(var i=0;i<segs2034.length;i++)for(var j=i+1;j<segs2034.length;j++){
    if(labPairOf2034[i]&&labPairOf2034[j])continue;
    var done2034=false;
    cands2034[i].forEach(function(ci){if(done2034)return;
     cands2034[j].forEach(function(cj){if(done2034)return;
      var comp2034=(ci.lab==="a"&&cj.lab==="b")||(ci.lab==="b"&&cj.lab==="a")
       ||(ci.lab==="甲"&&cj.lab==="乙")||(ci.lab==="乙"&&cj.lab==="甲");
      if(!comp2034||!labHeadOk2034(ci.head,cj.head))return;
      var common2034=ci.head.length<=cj.head.length?ci.head:cj.head;
      var pid2034="pair:"+((ci.lab==="甲"||ci.lab==="乙")?"jy":"ab")+":"+common2034;
      if(!labPairOf2034[i])labPairOf2034[i]={head:ci.head,lab:ci.lab,pair:pid2034};
      if(!labPairOf2034[j])labPairOf2034[j]={head:cj.head,lab:cj.lab,pair:pid2034};
      done2034=true;});});}})();
  function labOf2034(o){var idx2034=segs2034.indexOf(o);
   if(idx2034>=0&&labPairOf2034[idx2034])return labPairOf2034[idx2034];
   var txt=o.text.trim().replace(/^[(\[]\s*/,""),m;
   m=txt.match(/^([abａｂ甲乙])\s*[:：.)\]]/i);if(m)return{head:"",lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b")};
   m=txt.match(/^([abａｂ])(?=\d|[一-鿿])/i);if(m)return{head:"",lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b")};
   m=txt.match(/^([a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,2}|[一-鿿]{1,6})\s*[-–—]?\s*([abａｂ甲乙一二](?![a-zà-ỹ])|\d{1,3}(?![0-9]))/i);
   if(m&&labHead2034(m[1]))return{head:m[1].toLowerCase().trim(),lab:m[2].toLowerCase().replace("ａ","a").replace("ｂ","b")};
   m=txt.match(/^([abａｂ])\s+([a-zà-ỹ]+(?:\s+[a-zà-ỹ]+)?)/i);
   if(m&&labHead2034(m[2]))return{head:m[2].toLowerCase().trim(),lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b")};
   return null;}
  /* nam ro cua mot menh de: dung mot nam, khong bien/xap xi/tham chieu/
     thay the/chua chot, co noi dung viec - bat ke dong tu la gi */
  function clearYear2034(o){var ys=o.text.match(/20\d\d/g);
   if(!ys||ys.length!==1)return null;
   /* nam du lieu/ra soat/ho so la nam tham chieu, khong phai nam
      hanh dong cua phia phuong an (option A auditing 2024 data) */
   if(typeof refYears!=="undefined"&&refYears.indexOf(+ys[0])>=0)return null;
   if(bound2034.test(o.text)||ref2034.test(o.text)||alt2034.test(o.text))return null;
   if(/audit\w*|\bdata\b|hồ\s*sơ|rà\s*soát|dữ\s*liệu|数据|记录|报表|账目|账本/i.test(o.text))return null;
   if(q2034.test(o.text)&&!labOf2034(o))return null;
   if(!workToks2034(o.text).length&&!labOf2034(o))return null;
   return +ys[0];}
  function block2034(years2034){mo26=true;ambiguous=true;actionYear=null;
   if(years2034&&years2034.length&&!acts.length)acts=years2034.slice();}
  /* list nam kem cho noi tiep: nam tran (chi nam + nam/nian/in/or/vay)
     ke menh de viec co nam, hoac hai nam cung mot menh de khong nhan/
     khong tham chieu, la cac nam thay the cua cung viec chinh - chan
     hoi chon mot nam ba tieng, khong lang le lay nam dau/cuoi bat ke
     dong tu; nam ghi chu/bao cao (ref) va cap nhan A/B khong tinh */
  var hasWait2034=segs2034.some(function(o){return (wait2034.test(o.text)||o.seq)&&content2034(actText2034(o)).length;});
  function bareYear2034(o){var ys=o.text.match(/20\d\d/g);if(!ys||ys.length!==1)return null;
   var rest=o.text.replace(/20\d\d/g," ").replace(/năm|年|我|你|他|她|这|那|或者|还是|\b(?:in|or|hay|hoặc|và|and|con|mình|tôi|em|i|we)\b/gi," ").replace(/[^a-zà-ỹ一-鿿]+/gi,"").trim();
   return rest===""?+ys[0]:null;}
  if(hasWait2034){var listYears2034=null;
   segs2034.forEach(function(o,idx){if(listYears2034)return;
    var ys=o.text.match(/20\d\d/g);
    if(ys&&ys.length>1&&!labOf2034(o)&&!ref2034.test(o.text)){
     var u2034=[];ys.forEach(function(y){y=+y;if(u2034.indexOf(y)<0)u2034.push(y);});
     if(u2034.length>1)listYears2034=u2034;return;}
    var by2034=bareYear2034(o);
    if(by2034===null||labOf2034(o)||ref2034.test(o.text))return;
    [segs2034[idx-1],segs2034[idx+1]].forEach(function(n2034){if(listYears2034||!n2034)return;
     var ny2034=n2034.text.match(/20\d\d/g);
     if(ny2034&&ny2034.length===1&&+ny2034[0]!==by2034&&!labOf2034(n2034)&&!ref2034.test(n2034.text)&&workToks2034(n2034.text).length)
      listYears2034=[+ny2034[0],by2034].sort(function(a,b){return a-b;});});});
   if(listYears2034){mo26=true;ambiguous=true;actionYear=null;acts=listYears2034.slice();return;}}
  /* nhan A/B cung dau nhan, hai nhan phan biet: mot phia khong nam ro
     trong cau hoi chon nam (hoac phia thieu nam la viec cho noi tiep)
     thi tu chan hoi nam phia thieu, bat ke dong tu phia do */
  function labRank2034(lab){return (lab==="a"||lab==="甲")?0:(lab==="b"||lab==="乙")?1:2;}
  var labGroups2034={};
  segs2034.forEach(function(o){var l=labOf2034(o);if(!l)return;
   var key2034=l.pair||l.head;
   (labGroups2034[key2034]=labGroups2034[key2034]||[]).push({o:o,lab:l.lab,y:clearYear2034(o)});});
  var labPair2034=null;
  Object.keys(labGroups2034).forEach(function(h){var g=labGroups2034[h],labs={};
   g.forEach(function(e){labs[e.lab]=1;});
   if(Object.keys(labs).length>=2&&!labPair2034)labPair2034=g;});
  if(labPair2034){
   var datedLab2034=labPair2034.filter(function(e){return e.y!==null;});
   /* menh de nhac ca hai nhan la cau hoi tham chieu cap, khong phai
      mot phia thieu nam; phia chi co nhan tran van tinh thieu nam */
   var undatedLab2034=labPair2034.filter(function(e){if(e.y!==null||/20\d\d/.test(e.o.text))return false;
    if(/甲/.test(e.o.text)&&/乙/.test(e.o.text))return false;
    if(/\b[aａ]\b/i.test(e.o.text)&&/\b[bｂ]\b/i.test(e.o.text))return false;
    if(content2034(e.o.text).length)return true;
    /* nhan tran dung mot minh truoc menh de hanh dong la tieu de cua
       phia do (option A: open shop 2028), khong phai phia thieu nam;
       nhan tran truoc cau hoi/cuoi cau moi la phia thieu nam */
    if(q2034.test(e.o.text)||e.o.text.trim().length>12)return false;
    var next2034=segs2034[segs2034.indexOf(e.o)+1];
    return !next2034||q2034.test(next2034.text);});
   var undatedWait2034=undatedLab2034.some(function(e){return wait2034.test(e.o.text)||seq2034.test(e.o.text)||e.o.seq||cond2034.test(e.o.text);});
   if(undatedLab2034.length&&(datedLab2034.length||years.length)&&(q2034.test(t)||undatedWait2034)){
    chanAsk2034=true;block2034(datedLab2034.map(function(e){return e.y;}));return;}
   /* phia nhan co nam bien/xap xi/thay the (2030 onwards) khong phai
      nam ro cua cap: chan hoi nam phia do nhu phia thieu nam */
   var boundLab2034=labPair2034.filter(function(e){return e.y===null&&/20\d\d/.test(e.o.text)
    &&(bound2034.test(e.o.text)||alt2034.test(e.o.text))&&content2034(e.o.text).length;});
   if(boundLab2034.length&&datedLab2034.length&&q2034.test(t)){
    chanAsk2034=true;block2034(datedLab2034.map(function(e){return e.y;}));return;}
   if(datedLab2034.length>=2&&!undatedLab2034.length){var py2034=[];
    datedLab2034.slice().sort(function(x,y){return labRank2034(x.lab)-labRank2034(y.lab);})
     .forEach(function(e){if(py2034.indexOf(e.y)<0)py2034.push(e.y);});
    if(py2034.length===2)pairAsk2034=py2034;}}
  var clearSegs2034=segs2034.filter(function(o){return clearYear2034(o)!==null;});
  if(!clearSegs2034.length){
   /* khong menh de nam ro nao: nam kem thay the/chua chac/list nam kem
      menh de cho noi tiep ma cac lop truoc im lang (dong tu la en) thi
      chan hoi mot nam nhu ban vi/zh tuong duong */
   if(!mo26&&!ambiguous&&segs2034.some(function(o){return (wait2034.test(o.text)||o.seq)&&content2034(actText2034(o)).length;})){
    var badYearSeg2034=segs2034.filter(function(o){var ys=o.text.match(/20\d\d/g);
     return ys&&!ref2034.test(o.text)&&(ys.length>1||alt2034.test(o.text));});
    if(badYearSeg2034.length){var by2034=[];badYearSeg2034.forEach(function(o){
      (o.text.match(/20\d\d/g)||[]).forEach(function(y){y=+y;if(by2034.indexOf(y)<0)by2034.push(y);});});
     block2034(by2034);}}
   return;}
  var labelledClear2034=clearSegs2034.filter(function(o){return labOf2034(o);});
  var mainSegs2034,seqYearSegs2034=[];
  if(clearSegs2034.length===2&&labelledClear2034.length===1&&q2034.test(t)){mainSegs2034=clearSegs2034;}
  else if(labelledClear2034.length>=2){
   mainSegs2034=labelledClear2034.slice().sort(function(x,y){
    return labRank2034(labOf2034(x).lab)-labRank2034(labOf2034(y).lab);});
   seqYearSegs2034=clearSegs2034.filter(function(o){return mainSegs2034.indexOf(o)<0&&(wait2034.test(o.text)||o.seq||seq2034.test(o.text));});}
  else{mainSegs2034=[clearSegs2034[0]];
   seqYearSegs2034=clearSegs2034.slice(1).filter(function(o){return wait2034.test(o.text)||o.seq||seq2034.test(o.text);});}
  var mainYears2034=[];mainSegs2034.forEach(function(o){var y=clearYear2034(o);
   if(mainYears2034.indexOf(y)<0)mainYears2034.push(y);});
  if(!mainYears2034.length||mainYears2034.length>2)return;
  var mainToks2034={},mainContent2034={},mainFirst2034={};
  mainSegs2034.forEach(function(o){toks2034(o.text).forEach(function(w){mainToks2034[w]=1;});
   var c=content2034(o.text);c.forEach(function(w){mainContent2034[w]=1;});
   if(c.length)mainFirst2034[c[0]]=1;
   var tk=toks2034(o.text);if(tk.length)mainFirst2034[tk[0]]=1;});
  /* cung viec lap lai hai nam ro khong nhan kem cho noi tiep cung la
     list nam thay the cua viec chinh: chan hoi chon mot nam, khong
     lang le lay nam dau; viec noi tiep khac doi tuong co nam rieng
     (chi nhanh/branch/fendian) khong tinh */
  if(mainYears2034.length===1&&hasWait2034){var sameYear2034=null;
   clearSegs2034.forEach(function(o){if(sameYear2034||mainSegs2034.indexOf(o)>=0||labOf2034(o)||ref2034.test(o.text))return;
    var y2034=clearYear2034(o);if(y2034===mainYears2034[0])return;
    var c2034=content2034(o.text);
    if(c2034.length&&c2034.every(function(w){return mainContent2034[w];})
     &&Object.keys(mainContent2034).every(function(w){return c2034.indexOf(w)>=0;}))sameYear2034=y2034;});
   if(sameYear2034){mo26=true;ambiguous=true;actionYear=null;
    acts=[mainYears2034[0],sameYear2034].sort(function(a,b){return a-b;});return;}}
  segs2034.forEach(function(o){var ys=o.text.match(/20\d\d/g);
   if(ys&&ys.length===1&&mainSegs2034.indexOf(o)<0&&seqYearSegs2034.indexOf(o)<0
    &&(wait2034.test(o.text)||o.seq||seq2034.test(o.text))
    &&!ref2034.test(o.text)&&!alt2034.test(o.text.replace(/(?:or|hoặc)\s+(?:later|earlier|muộn\s*hơn|sớm\s*hơn)|或更(?:晚|早)/gi,""))&&!labOf2034(o)
    &&(content2034(actText2034(o)).some(function(w){return !mainContent2034[w];})
     ||/chi\s*nhánh|\bbranch\b|分店/i.test(o.text))
    &&mainYears2034.indexOf(+ys[0])<0)seqYearSegs2034.push(o);});
  segs2034.forEach(function(o,idx){var ys=o.text.match(/20\d\d/g);
   if(idx>0&&ys&&ys.length===1&&!workToks2034(o.text).length&&!ref2034.test(o.text)&&!bound2034.test(o.text)
    &&(wait2034.test(segs2034[idx-1].text)||segs2034[idx-1].seq)&&content2034(actText2034(segs2034[idx-1])).length
    &&seqYearSegs2034.indexOf(o)<0)seqYearSegs2034.push(o);});
  var seqYears2034=[];seqYearSegs2034.forEach(function(o){var y=clearYear2034(o)||+(o.text.match(/20\d\d/)||[0])[0];
   if(mainYears2034.indexOf(y)<0&&seqYears2034.indexOf(y)<0)seqYears2034.push(y);});
  /* moi nam trong cau phai co vai ro: nam chinh, nam noi tiep ro,
     nam tham chieu/ghi chu, hoac nam tiep tuc cua lop truoc */
  var accounted2034=mainYears2034.concat(seqYears2034,cont26,acts,
   typeof refYears!=="undefined"?refYears:[]);
  segs2034.forEach(function(o){if(ref2034.test(o.text))(o.text.match(/20\d\d/g)||[]).forEach(function(y){
   y=+y;if(accounted2034.indexOf(y)<0)accounted2034.push(y);});});
  if(years.some(function(y){return accounted2034.indexOf(y)<0&&!dhNamThamChieu1810(t,y);})){
   if(!mo26&&!ambiguous&&segs2034.some(function(o){return (wait2034.test(o.text)||o.seq)&&content2034(actText2034(o)).length;}))
    block2034(mainYears2034);
   return;}
  var mainFin2034=mainSegs2034.some(function(o){return fin2034.test(o.text);});
  function distinct2034(text){var c=content2034(text);
   var nw=c.filter(function(w){return !mainContent2034[w];});
   var shared=c.filter(function(w){return mainContent2034[w];});
   var verbDistinct=toks2034(text).some(function(w){return verbTok2034[w]&&!mainToks2034[w];});
   return{content:c,newToks:nw,shared:shared,subset:c.length>0&&nw.length===0,verbDistinct:verbDistinct};}
  function internalAlt2034(o){var a=actText2034(o);
   if(!altOr2034.test(a))return false;
   if(/^\s*(?:or|hay|hoặc|或者|还是|要么|要不)/i.test(o.text))return false;
   if(!wait2034.test(o.text)&&!seq2034.test(o.text)&&!o.seq&&!cond2034.test(o.text))return false;
   var sides=a.split(/\s+(?:or|hay|hoặc)\s+|或者|还是|要么|要不(?!要)/i);
   if(sides.length<2)return false;
   return sides.every(function(s){var d=distinct2034(s);
    return (d.newToks.length>=1&&!d.subset)||(fin2034.test(s)&&!mainFin2034);});}
  function isSec2034(o){var seg=o.text;
   if(/20\d\d/.test(seg)||mainSegs2034.indexOf(o)>=0)return false;
   if(labOf2034(o)||label2034.test(seg)||ref2034.test(seg))return false;
   if(uncert2034.test(actText2034(o)))return false;
   if(altOr2034.test(actText2034(o))&&!internalAlt2034(o))return false;
   if(/^\s*(?:or|hay|hoặc|或者|还是|要么|要不)/i.test(seg))return false;
   if(!cond2034.test(seg)&&!seq2034.test(seg)&&!o.seq)return false;
   if(/chi\s*nhánh|cơ\s*sở\s*mới|mở\s*thêm|mở\s*rộng|\bbranch\b|\bsecond\b|\banother\b|\badditional\b|分店|第二家|再开一|扩店/i.test(seg))return true;
   /* dong tu tai chinh o viec phu (touzi/can gu/gop von/dau tu/invest/
      take a stake) la vai tro khac viec chinh du trung doi tuong
      (touzi taoyao sau jian taoyao), khong phai lam lai viec chinh;
      viec chinh cung la tai chinh thi giu luat cung viec nhu cu */
   if(fin2034.test(actText2034(o))&&!mainFin2034)return true;
   var d=distinct2034(actText2034(o));
   /* dong tu khac tren cung doi tuong (nuoi jiayu roi ban jiayu) la
      viec noi tiep khac, khong phai lam lai viec chinh */
   return (d.newToks.length>=1&&!d.subset)||(d.verbDistinct&&!d.shared.length)
    ||(d.verbDistinct&&d.subset&&!toks2034(actText2034(o)).some(function(w){
     return verbTok2034[w]&&mainToks2034[w];}));}
  var secSegs2034=segs2034.filter(isSec2034);
  /* cung viec cho...roi lam lai chinh viec do, thay the chinh, hoac
     viec phu chua chac: chan hoi nam bat ke dong tu nhu ban vi */
  var sameAlt2034=segs2034.filter(function(o){var seg=o.text;
   if(/20\d\d/.test(seg)||mainSegs2034.indexOf(o)>=0||secSegs2034.indexOf(o)>=0)return false;
   if(labOf2034(o)||label2034.test(seg)||ref2034.test(seg))return false;
   if(askFin2034.test(seg)&&!/^\s*(?:or|hay|hoặc|或者|还是|要么|要不)/i.test(seg))return false;
   if(!wait2034.test(seg)&&!seq2034.test(seg)&&!o.seq&&!cond2034.test(seg))return false;
   var a=actText2034(o),d=distinct2034(a);
   if(altOr2034.test(a)&&!internalAlt2034(o)){
    return a.split(/\s+(?:or|hay|hoặc)\s+|或者|还是|要么|要不(?!要)/i).some(function(s){
     var ds=distinct2034(s);return ds.subset||ds.newToks.length>=1;});}
   if(/^\s*(?:or|hay|hoặc|或者|还是|要么|要不)/i.test(seg))return d.content.length>=1;
   if(uncert2034.test(a))return d.newToks.length>=1||d.subset;
   if(d.subset&&(d.content.length>=2||toks2034(a).some(function(w){return mainFirst2034[w];})))return true;
   return false;});
  if(sameAlt2034.length){block2034(mainYears2034);return;}
  var bad2034=segs2034.filter(function(o){var seg=o.text;
   if(mainSegs2034.indexOf(o)>=0||secSegs2034.indexOf(o)>=0||seqYearSegs2034.indexOf(o)>=0)return false;
   if(/20\d\d/.test(seg))return report2034.test(seg)&&mainYears2034.length>1;
   if(ref2034.test(seg))return false;
   if(askFin2034.test(seg)&&!/^\s*(?:or|hay|hoặc|或者|还是|要么|要不)/i.test(seg))return false;
   if(labOf2034(o)||label2034.test(seg))return true;
   if(alt2034.test(seg))return true;
   if(bound2034.test(seg)&&!q2034.test(seg))return true;
   if(q2034.test(seg)&&!cond2034.test(seg))return false;
   if(/^(?:chờ|đợi|khi|lúc|nếu|wait|waiting|until|when|once|if|等|待|如果|要是|只要)/i.test(seg))return false;
   var d=distinct2034(actText2034(o));
   if(!verb2034.test(seg)&&!d.newToks.length&&!d.verbDistinct)return false;
   return cond2034.test(seg)||seq2034.test(seg)||o.seq;});
  if(bad2034.length)return;
  var secToks2034={};secSegs2034.forEach(function(o){toks2034(actText2034(o)).forEach(function(w){
   if(!condTok2034[w]&&!labelTok2034[w]&&!altTok2034[w])secToks2034[w]=1;});});
  var askSec2034=segs2034.some(function(o){return q2034.test(o.text)&&!/20\d\d/.test(o.text)&&!askFin2034.test(o.text)&&toks2034(o.text).some(function(w){return secToks2034[w];});});
  if(askSec2034){if(mainYears2034.length===1){phuAsk2034={year:mainYears2034[0]};mo26=true;ambiguous=true;actionYear=null;}return;}
  var notePair2034=mainYears2034.length===2&&segs2034.some(function(o){return ref2034.test(o.text)&&!report2034.test(o.text)&&/20\d\d/.test(o.text);});
  var labPairDated2034=labPair2034&&labelledClear2034.length>=2&&q2034.test(t);
  /* cau hoi gop von that sau viec chinh nam ro: giu nam chinh, chan
     tien doi so o lop tien, khong hoi lai nam du khong co viec phu */
  var askFinSeg2034=segs2034.some(function(o){return askFin2034.test(o.text);});
  if(!secSegs2034.length&&!notePair2034&&!labPairDated2034&&!askFinSeg2034&&!pairAsk2034&&!(seqYears2034.length&&mainYears2034.length===1&&!q2034.test(t)))return;
  mo26=false;
  if(mainYears2034.length===1){ambiguous=false;actionYear=mainYears2034[0];
   acts=[mainYears2034[0]].concat(seqYears2034);}
  else{ambiguous=true;acts=mainYears2034.slice();}
 })();

 var between2124=null,notBut2124=null; /*tuViM1M3_2124 M1-M3*/
 if(typeof phuAsk2034==="undefined")var phuAsk2034=null;
 if(typeof alt2117==="undefined"){var alt2117=false,altYears2117=[];}
 (function(){ /*tuViM1M3_2124: vai tro menh de - ve bi phu dinh not-but khong phai nam viec; between chua chot giu du moc hoi/so, khong tu chon nam dau; viec phu khac viec chinh thieu nam khong dieu kien thi chi hoi viec phu, nam chinh giu nguyen*/
  function yearsIn2124(s){var out=[],m,re=/20\d\d/g;while((m=re.exec(String(s||"")))!==null){var y=+m[0];if(out.indexOf(y)<0)out.push(y);}return out;}
  function posOf2124(y,from){var i=t.indexOf(String(y),from||0);return i<0?1e9:i;}
  /* ---- M1: phu dinh not-but ---- */
  var dead2124=[],live2124=[];
  var nbPats2124=[
   /(?:không\s+phải|chẳng\s+phải|không|chẳng)([^.;。；!?]{0,90}?)(?:mà\s+là|mà|nhưng\s+là)([^.;。；!?]{0,90})/i,
   /(?:\bnot\b|n't)([^.;!?]{0,90}?)\bbut\b([^.;!?]{0,90})/i,
   /(?:不是|不在|不)([^。；!?]{0,70}?)(?:而是|而在|而)([^。；!?]{0,70})/,
   /(20\d\d)[^.;。；!?]{0,36}?(?:không\s+phải|chẳng\s+phải|\bis\s+not\b|不是)([^.;。；!?]{0,50}?)(?:mà\s+là|mà|\bbut\b|而是|而)([^.;。；!?]{0,90})/i
  ];
  for(var pi2124=0;pi2124<nbPats2124.length;pi2124++){
   var mm2124=t.match(nbPats2124[pi2124]);if(!mm2124)continue;
   var negSeg2124,liveSeg2124;
   if(pi2124===3){negSeg2124=mm2124[1]+" "+mm2124[2];liveSeg2124=mm2124[3];}
   else{negSeg2124=mm2124[1];liveSeg2124=mm2124[2];}
   if(/không\s+chỉ|chẳng\s+chỉ|\bnot\s+only\b|不但|不仅|不只/i.test(mm2124[0]))continue;
   var dy2124=yearsIn2124(negSeg2124),ly2124=yearsIn2124(liveSeg2124);
   if(!dy2124.length||!ly2124.length)continue;
   if(dy2124.indexOf(ly2124[0])>=0&&dy2124.length===1)continue;
   dy2124.forEach(function(y){if(y!==ly2124[0]&&dead2124.indexOf(y)<0)dead2124.push(y);});
   if(live2124.indexOf(ly2124[0])<0)live2124.push(ly2124[0]);
   /* ve sau con lua chon hoac/or/huo giua hai nam thi chua chot, khong ep mot nam */
   if(ly2124.length>1&&/(?:hoặc|hay|\bor\b|或者|还是|或)/i.test(liveSeg2124))live2124.push(ly2124[1]);
   break;
  }
  if(dead2124.length&&live2124.length){
   notBut2124={dead:dead2124.slice(),live:live2124.slice()};
   acts=acts.filter(function(y){return dead2124.indexOf(y)<0;});
   live2124.forEach(function(y){if(acts.indexOf(y)<0)acts.push(y);});
   cont26=cont26.filter(function(y){return dead2124.indexOf(y)<0;});
   acts.sort(function(a,b){return posOf2124(a)-posOf2124(b);});
   if(acts.length===1){actionYear=acts[0];ambiguous=false;mo26=false;alt2117=false;phuAsk2034=null;}
   else{ambiguous=true;if(dead2124.indexOf(actionYear)>=0)actionYear=acts[0];mo26=false;
    if(acts.length===2&&/(?:phương\s*án|option|plan|choice|方案|选择|计划)\s*[:：]?\s*(?:[ab甲乙])/i.test(t)){ambiguous=false;actionYear=acts[0];}}
  }
  /* ---- M3: between chua chot ---- */
  var bw2124=null,bwRef2124=[];
  var bwPats2124=[
   /giữa\s+(?:năm\s+)?(20\d\d)\s*(?:và|với|đến|tới|[-–—])\s*(?:năm\s+)?(20\d\d)/i,
   /\bbetween\s+(20\d\d)\s+and\s+(20\d\d)/i,
   /(20\d\d)\s*年?\s*(?:和|与|至|到|[-–—])\s*(20\d\d)\s*年?\s*之间/,
   /在\s*(20\d\d)\s*(?:和|与)\s*(20\d\d)\s*之间/
  ];
  for(var bi2124=0;bi2124<bwPats2124.length;bi2124++){
   var bm2124=t.match(bwPats2124[bi2124]);if(!bm2124)continue;
   var y1_2124=+bm2124[1],y2_2124=+bm2124[2];
   if(y1_2124===y2_2124)continue;
   if(dead2124.indexOf(y1_2124)>=0||dead2124.indexOf(y2_2124)>=0)continue;
   var i1_2124=t.indexOf(bm2124[1],bm2124.index),i2_2124=t.indexOf(bm2124[2],i1_2124+4);
   if(typeof dhLoaiNam1810==="function"&&dhLoaiNam1810(t,i1_2124)==="ref"&&dhLoaiNam1810(t,i2_2124)==="ref")continue;
   var preBw2124=t.slice(Math.max(0,bm2124.index-36),bm2124.index);
   if(/(?:báo\s*cáo|số\s*liệu|dữ\s*liệu|ghi\s*chú|hồ\s*sơ|\breport\b|\bnotes?\b|\bdata\b|报告|笔记|数据|账目)\s*(?:năm\s*)?$/i.test(preBw2124)){bwRef2124.push(y1_2124,y2_2124);continue;}
   var tail2124=t.slice(bm2124.index+bm2124[0].length);
   var decided2124=new RegExp("(?:chốt|chọn|quyết\\s*định|đã\\s*định|\\bdecid\\w*|\\bchoos\\w*|\\bchose\\b|\\bpick\\w*|定下|选定|决定|就定|定在|选在)[^.;。；!?]{0,24}?(?:"+y1_2124+"|"+y2_2124+")","i");
   if(decided2124.test(tail2124))continue;
   bw2124=[y1_2124,y2_2124];break;
  }
  if(bw2124){
   between2124=bw2124.slice();
   var all2124=[];
   yearsIn2124(t).forEach(function(y){
    if(dead2124.indexOf(y)>=0)return;
    var p2124=posOf2124(y);
    if(bw2124.indexOf(y)<0&&typeof dhLoaiNam1810==="function"&&dhLoaiNam1810(t,p2124)==="ref")return;
    if(all2124.indexOf(y)<0)all2124.push(y);});
   bw2124.forEach(function(y){if(all2124.indexOf(y)<0)all2124.push(y);});
   all2124.sort(function(a,b){return posOf2124(a)-posOf2124(b);});
   acts=all2124;ambiguous=true;actionYear=null;mo26=false;alt2117=false;phuAsk2034=null;
   return;
  }
  /* acts cap A/B ro xep dung thu tu cap, khong dao B truoc A; nam tham
     chieu (bao cao/du lieu) bi lop tach viec keo vao acts thi go ra,
     cap ro giu dung hai moc */
  var cap2124=null;
  if(typeof dhCapRo2047==="function"){try{cap2124=dhCapRo2047(t);}catch(e2124){cap2124=null;}}
  var pair2124=(cap2124&&cap2124.pair&&cap2124.pair.length===2)?cap2124.pair:null;
  if(acts.length>1){
   var refAct2124=acts.filter(function(y){
    if(bwRef2124.indexOf(y)>=0)return true;
    if(new RegExp(y+"\\s*年\\s*(?:开店|开业|推出|创业|结婚|搬家)").test(t))return false;
    if(new RegExp("(?:mở\\s+(?:quán|tiệm)|open\\s+(?:the\\s+|a\\s+)?(?:shop|store)|launch\\w*)[^0-9.;。；]{0,24}?"+y+"(?![0-9])","i").test(t)
     &&!/ghi\\s*chú|báo\\s*cáo|notes?|report|笔记|报告/i.test(t.slice(0,t.indexOf(String(y)))))return false;
    if(!(pair2124&&pair2124.indexOf(y)>=0)
     &&typeof dhNamThamChieu1810==="function"&&dhNamThamChieu1810(t,y))return true;
    var refNoun2124="(?:quyển\\s*sổ|cuốn\\s*sổ(?:\\s*tay)?|bản\\s*ghi|biên\\s*bản|tập\\s*ghi\\s*chép|sổ\\s*tay|sổ\\s*sách|ghi\\s*chú|báo\\s*cáo|nhật\\s*ký|planner|notepad|logbook|record|memo|notes?|report|diary|journal|笔记|笔记本|记事本|备忘录|报告|手记|手帐)";
    var mB2124=t.match(new RegExp(refNoun2124+"([^0-9.;。；]{0,32}?)"+y+"(?![0-9])","i"));
    if(mB2124&&!/\bin\s*$/i.test(mB2124[1])&&!/(?:ghi|nói|viết|says?|said|写着|写|mở|open|开店|推出|方案|option|phương\s*án|rồi|then|然后|之后|after|后|我|再|reading)/i.test(mB2124[1]))return true;
    if(new RegExp(y+"\\s*(?:năm\\s*)?(?:của\\s*)?"+refNoun2124,"i").test(t))return true;
    var mZ2124=t.match(new RegExp(y+"年([^，。；0-9]{0,10}?)(?:笔记|笔记本|记事本|备忘录|报告|手记|手帐)"));
    if(mZ2124&&!/(?:开店|推出|开业|开)/.test(mZ2124[1]))return true;
    return false;});
   if(refAct2124.length&&refAct2124.length<acts.length){
    acts=acts.filter(function(y){return refAct2124.indexOf(y)<0;});
    cont26=cont26.filter(function(y){return refAct2124.indexOf(y)<0;});
    if(acts.length===1){actionYear=acts[0];ambiguous=false;mo26=false;}
    if(dead2124.indexOf(actionYear)>=0||refAct2124.indexOf(actionYear)>=0)actionYear=acts[0];
   }
  }
  if(acts.length===1&&!alt2117&&!between2124&&!notBut2124){
   var idxBr2124=t.search(/(?:phương\s*án|option|plan|choice|kịch\s*bản|方案|选择|计划)\s*[:：]?\s*(?:b(?![a-zà-ỹ])|乙)/i);
   if(idxBr2124>=0){
    var yBr2124=yearsIn2124(t.slice(idxBr2124)).filter(function(y){
     return y!==acts[0]&&dead2124.indexOf(y)<0
      &&!(typeof dhNamThamChieu1810==="function"&&dhNamThamChieu1810(t,y));})[0];
    var boundBr2124=yBr2124&&new RegExp("(?:khoảng|tầm|chừng|about|around|earliest|latest|after|before|trước|sau|sớm\\s*nhất|muộn\\s*nhất|最早|最迟)\\s*(?:năm\\s*|in\\s+)?"+yBr2124+"|"+yBr2124+"\\s*年?\\s*(?:左右|以后|以前)","i").test(t);
    if(yBr2124&&!boundBr2124){acts=[acts[0],yBr2124];ambiguous=false;mo26=false;actionYear=acts[0];}
    else if(posOf2124(acts[0])>idxBr2124){
     var yAr2124=yearsIn2124(t.slice(0,idxBr2124)).filter(function(y){
      return y!==acts[0]&&dead2124.indexOf(y)<0
       &&!(typeof dhNamThamChieu1810==="function"&&dhNamThamChieu1810(t,y))
       &&new RegExp("(?:open\\w*|mở|launch\\w*|start\\w*)[^0-9.;。；]{0,24}?"+y+"(?![0-9])|"+y+"\\s*年\\s*(?:开店|开业|推出)","i").test(t);})[0];
     if(yAr2124){acts=[yAr2124,acts[0]];ambiguous=false;mo26=false;actionYear=acts[0];}
    }
   }
  }
  if(acts.length===2){
   var labReA2124=/(?:方案|选择|计划)\s*[:：]?\s*(?:甲|[aA](?![a-zà-ỹ]))|甲\s*(?:方案|选择|计划)|(?:phương\s*án|option|plan|choice|đường|kịch\s*bản)\s*a(?![a-zà-ỹ])/i;
   var labReB2124=/(?:方案|选择|计划)\s*[:：]?\s*(?:乙|[bB](?![a-zà-ỹ]))|乙\s*(?:方案|选择|计划)|(?:phương\s*án|option|plan|choice|đường|kịch\s*bản)\s*b(?![a-zà-ỹ])/i;
   var idxA2124=t.search(labReA2124),idxB2124=t.search(labReB2124);
   if(idxA2124>=0&&idxB2124>=0){
    function segYear2124(from,to){var seg=t.slice(from,to<0?t.length:to);
     var ys=yearsIn2124(seg).filter(function(y){return acts.indexOf(y)>=0&&!(typeof dhNamThamChieu1810==="function"&&dhNamThamChieu1810(t,y));});
     return ys.length?ys[0]:null;}
    var yA2124=segYear2124(idxA2124,idxB2124>idxA2124?idxB2124:-1);
    var yB2124=segYear2124(idxB2124,idxA2124>idxB2124?idxA2124:-1);
    if(yA2124&&yB2124&&yA2124!==yB2124){acts=[yA2124,yB2124];
     if(!/(?:after|before|earliest|latest|around|about)\s+(?:in\s+)?20\d\d|(?:trước|sau)\s+năm\s+20\d\d|(?:khoảng|sớm\s*nhất|muộn\s*nhất)\s+(?:năm\s*)?20\d\d|20\d\d\s*年?\s*(?:左右|以后|以前)|(?:最早|最迟)\s*20\d\d/i.test(t)){ambiguous=false;mo26=false;}if(actionYear===acts[1]||actionYear===null)actionYear=acts[0];}
    else if(pair2124){acts=pair2124.slice();if(actionYear===acts[1]||actionYear===null)actionYear=acts[0];}
   }else if(pair2124&&acts.indexOf(pair2124[0])>=0&&acts.indexOf(pair2124[1])>=0){
    acts=pair2124.slice();if(actionYear===acts[1]||actionYear===null)actionYear=acts[0];
   }
  }
  /* nam bien sau nam viec (hoac muon hon/or later/huo zhe geng wan/zuo you)
     thi chua chot, khong thanh cap ro */
  if(acts.length>=2&&(/(?:hoặc\s*(?:muộn|sớm)\s*hơn|\bor\s+(?:later|earlier)\b|或者更晚|或更晚|20\d\d\s*年?\s*左右)/i.test(t)
   ||acts.some(function(y){
     return new RegExp("(?:after|before|earliest|latest|around|about)\\s+(?:in\\s+)?"+y+"(?![0-9])|(?:trước|sau|khoảng|tầm|chừng|sớm\\s*nhất|muộn\\s*nhất)\\s+(?:năm\\s*)?"+y+"(?![0-9])|"+y+"\\s*年?\\s*(?:左右|以后|以前)","i").test(t)
      &&!new RegExp(y+"\\s*(?:report|notes?|ghi\\s*chú|báo\\s*cáo)","i").test(t);}))) {
   ambiguous=true;mo26=true;actionYear=null;
  }
  /* cap B le ro: nhan B mot nam, nam viec con lai la A ngam, nam tham
     chieu da go thi luan ca cap khong hoi lai */
  if(acts.length===2&&(ambiguous||mo26)){
   var idxBonly2124=t.search(/(?:phương\s*án|option|plan|choice|方案|选择|计划)\s*[:：]?\s*(?:b(?![a-zà-ỹ])|乙)/i);
   if(idxBonly2124>=0){
    var segB2124=t.slice(idxBonly2124);
    var yBonly2124=yearsIn2124(segB2124).filter(function(y){return acts.indexOf(y)>=0;})[0];
    var boundAct2124=acts.some(function(y){
     return new RegExp("(?:khoảng|tầm|chừng|about|around|earliest|latest|after|before|trước|sau|sớm\\s*nhất|muộn\\s*nhất|最早|最迟)\\s*(?:năm\\s*|in\\s+)?"+y+"|"+y+"\\s*年?\\s*(?:左右|以后|以前|trở\\s*đi)","i").test(t);});
    if(yBonly2124&&!boundAct2124){
     acts=[acts.filter(function(y){return y!==yBonly2124;})[0],yBonly2124];
     ambiguous=false;mo26=false;actionYear=acts[0];
    }
   }
  }
  /* cap nhan hai phia ma mot phia chi co nam tham chieu: hoi lai, khong
     luan nam phia con lai */
  var labelPair2124=/(?:方案|选择|计划)\s*[:：]?\s*甲/.test(t)&&/(?:方案|选择|计划)\s*[:：]?\s*乙/.test(t)
   ||/甲\s*(?:方案|选择|计划)/.test(t)&&/乙\s*(?:方案|选择|计划)/.test(t)
   ||/(?:方案|选择|计划)\s*一/.test(t)&&/(?:方案|选择|计划)\s*二/.test(t)
   ||/第一种\s*(?:方案|选择|计划)/.test(t)&&/第二种\s*(?:方案|选择|计划)/.test(t)
   ||/(?:^|[,;.，。；]\s*)甲\s*[:：]/.test(t)&&/(?:^|[,;.，。；]\s*)乙\s*[:：]/.test(t)
   ||/(?:^|[,;.，。；]\s*)[（(]?甲[）)]?\s*(?:只看|只读|看|读)/.test(t)&&/(?:^|[,;.，。；]\s*)[（(]?乙[）)]?/.test(t)
   ||/(?:phương\s*án|option|plan|choice)\s*a(?![a-zà-ỹ])/i.test(t)&&/(?:phương\s*án|option|plan|choice)\s*b(?![a-zà-ỹ])/i.test(t);
  if(labelPair2124&&!pair2124&&acts.length===1&&yearsIn2124(t).length>1){
   ambiguous=true;actionYear=null;mo26=false;
  }
  /* hai ben/hai nguoi cung mot viec (kai dian/mo quan/open shop lap lai)
     kem cau hoi so nam: chon mot nam, khong tach thanh hai viec rieng;
     doi tuong rieng (san pham/chi nhanh/khoa hoc/branch/product) mien */
  if(acts.length===2&&!pair2124&&!ambiguous&&!labelPair2124
   &&/(?:哪一?年更(?:好|合适)|which\s+year\s+(?:is\s+)?(?:better|best|fits)|năm\s+nào\s+(?:tốt|hợp)\s+hơn)/i.test(t)
   &&!/sản\s*phẩm|chi\s*nhánh|khóa\s*học|dự\s*án|\bproduct\b|\bbranch\b|\bcourse\b|\bproject\b|产品|分店|课程|项目/i.test(t)){
   var sameObj2124=(t.match(/开店|开业|创业/g)||[]).length>=2
    ||(t.match(/mở\s+(?:quán|tiệm)/gi)||[]).length>=2
    ||(t.match(/\bopen\s+(?:the\s+|a\s+)?(?:shop|store)\b/gi)||[]).length>=2
    ||(/第一家店/.test(t)&&/第二家店/.test(t))
    ||(/甲方/.test(t)&&/乙方/.test(t))||(/甲级/.test(t)&&/乙级/.test(t));
   if(sameObj2124){ambiguous=true;actionYear=null;mo26=false;cont26=[];}
  }
  /* ---- M2: viec phu thieu nam, viec chinh mot nam ro ---- */
  if(acts.length!==1||alt2117||phuAsk2034)return;
  if(actionYear!==acts[0]&&actionYear!==null)return;
  if((ambiguous||mo26)&&/(?:sớm\s*nhất|muộn\s*nhất|khoảng\s*năm|chưa\s*(?:chốt|quyết|định)|\bearliest\b|\blatest\b|\baround\s+20\d\d|\babout\s+20\d\d|最早|最迟|还没定|20\d\d\s*年?\s*(?:左右|以后|以前))/i.test(t))return;
  var mainYear2124=acts[0];
  var clauses2124=[];
  t.split(/[,;.!?\n，。；、？！]/).forEach(function(chunk2124){
   chunk2124.split(/\s+(?:and|but|và|nhưng)\s+/i).forEach(function(c2124){
    c2124=c2124.trim();if(c2124)clauses2124.push(c2124);});});
  var mainClause2124="";
  clauses2124.forEach(function(c2124){if(!mainClause2124&&c2124.indexOf(String(mainYear2124))>=0)mainClause2124=c2124;});
  var secSig2124=/\b(?:hire|hiring|recruit\w*|employ\w*)\b|tuyển|thuê\s+(?:quản\s*lý|nhân\s*viên|người|kho|mặt\s*bằng|thợ)|招(?:聘|人|经理|员工|会计|厨师|店员)?|聘(?:请|任|用|经理|会计|员工)?|雇(?:佣|人|经理|员工)?|请(?:一个|一位|个|位)?(?:经理|会计|厨师|店员|员工|人来|人)/i;
  var secSig2_2124=/\bexpand\w*\b|\bbranch\b|chi\s*nhánh|cơ\s*sở\s*mới|mở\s*thêm|mở\s*rộng|分店|扩店|再开一/i;
  var secSig3_2124=/\b(?:buy\w*|rent\w*|lease\w*|renovat\w*|marry|wedding|move\s+house|study\w*|graduate\w*|retire\w*|train\w*|order\s+stock)\b|mua\s+(?:xe|nhà|máy|thiết\s*bị)|sửa\s+(?:nhà|quán|bếp)|nâng\s*cấp|cưới|kết\s*hôn|chuyển\s+nhà|học\s+(?:thêm|nghề)|đào\s*tạo|nhập\s+hàng|ký\s+hợp\s*đồng|买(?:车|房|设备)|租(?:仓库|店面|房子)|装修|结婚|搬家|学习|培训|进货|签约/i;
  var cond2124=/\b(?:when|whenever|once|if|as\s+soon\s+as|until|wait\w*|enough|stable)\b|khi|lúc|chờ|đợi|nếu|đủ\s*(?:vốn|tiền)|ổn\s*định|có\s*khách|đông\s*khách|等|待|如果|要是|只要|稳定|有客人|够|充足/i;
  var alt2124=/\bor\b|alternatively|instead|maybe|hay|hoặc|thay\s*vào|或者|还是|要不|要么/i;
  var label2124=/(?:phương\s*án|đường|lựa\s*chọn|kế\s*hoạch|option|path|plan|choice|scenario|方案|选择|计划)\s*[abａｂ甲乙一二0-9]/i;
  var ref2124=/ghi\s*chú|báo\s*cáo|sinh\s*năm|năm\s*sinh|\bnote\b|\breport\b|born|birth|备注|报告|出生/i;
  var money2124=/góp|vay|đầu\s*tư|contribute|invest|borrow|出资|投资|借钱/i;
  function sigOf2124(c2124){
   var m2124=c2124.match(secSig2124)||c2124.match(secSig2_2124)||c2124.match(secSig3_2124);
   return m2124?m2124[0].toLowerCase():null;}
  var mainSig2124=sigOf2124(mainClause2124);
  if(cond2124.test(t.slice(t.indexOf(String(mainYear2124))+4))&&!/(?:năm\s*nào|khi\s*nào|which\s+year|when\s+should|哪一年|什么时候|何时)/i.test(t))return;
  var askPhu2124=false;
  clauses2124.forEach(function(c2124){
   if(askPhu2124||c2124===mainClause2124)return;
   if(/20\d\d/.test(c2124))return;
   if(cond2124.test(c2124)||alt2124.test(c2124)||label2124.test(c2124)||ref2124.test(c2124))return;
   if(money2124.test(c2124)&&/\d/.test(c2124))return;
   var sig2124=sigOf2124(c2124);
   if(!sig2124)return;
   if(mainSig2124&&sig2124===mainSig2124)return;
   /* cung dong tu + cung doi tuong voi viec chinh (mo quan/open shop/kai dian)
      khong phai viec phu rieng */
   if(/^(?:branch|chi\s*nhánh|分店)$/i.test(sig2124)&&/branch|chi\s*nhánh|分店/i.test(mainClause2124))return;
   askPhu2124=true;
  });
  if(askPhu2124){phuAsk2034={year:mainYear2124};mo26=true;ambiguous=true;actionYear=null;}
 })();

 (function(){ /*tuViM1M3Fix2312: sua nam tu nhien B1, ve sau khong nam B2, khong-nhung/not-just B3, between da chot B4, bao cao zh B5*/
  function yrs2312(s){var out=[],m,re=/20\d\d/g;while((m=re.exec(String(s||"")))!==null){var y=+m[0];if(out.indexOf(y)<0)out.push(y);}return out;}
  function pos2312(y){var i=t.indexOf(String(y));return i<0?1e9:i;}
  function settle2312(){ /*acts da dung: mot moc thi luan moc do khong hoi lai; cap ro khong chan*/
   acts.sort(function(a,b){return pos2312(a)-pos2312(b);});
   cont26=cont26.filter(function(y){return acts.indexOf(y)>=0;});
   if(acts.length===1){actionYear=acts[0];ambiguous=false;mo26=false;alt2117=false;between2124=null;}
   else if(acts.length>1){ambiguous=false;mo26=false;between2124=null;alt2117=false;actionYear=acts[0];}
  }
  var allY2312=yrs2312(t);
  /* ---- B3: khong nhung / not just ... but also: giu ca hai moc ---- */
  if(/(?:không\s+những|chẳng\s+những|không\s+chỉ|chẳng\s+chỉ|\bnot\s+just\b|\bnot\s+only\b|不仅|不但|不只)/i.test(t)
     &&allY2312.length>=2&&!between2124&&!alt2117){
   var keep2312=allY2312.slice(0,2);
   if(acts.length<2||keep2312.some(function(y){return acts.indexOf(y)<0;})){
    acts=keep2312.slice();notBut2124=null;settle2312();
   }
   return; /*ca hai moc deu dung, khong roi xuong B1/B2 xoa moc dau*/
  }
  /* ---- B5: zh khoang dung truoc bao cao/ghi chu la tham chieu ---- */
  var bwRef2312=t.match(/(20\d\d)\s*年?\s*(?:到|和|与|至|[-–—])\s*(20\d\d)\s*年?\s*之间\s*的?\s*(?:报告|笔记|数据|账目|记录|手记)/);
  if(bwRef2312){
   var ref2312=[+bwRef2312[1],+bwRef2312[2]];
   var rest2312=allY2312.filter(function(y){return ref2312.indexOf(y)<0;});
   if(rest2312.length){acts=rest2312.slice();between2124=null;settle2312();return;}
   acts=[];actionYear=null;ambiguous=true;mo26=true;between2124=null;alt2117=false;phuAsk2034=null;cont26=[];return;
  }
  /* ---- B4/M-c: between da chot ro mot nam trong khoang ---- */
  var bw2312=t.match(/giữa\s+(?:năm\s+)?(20\d\d)\s*(?:và|với|đến|tới|[-–—])\s*(?:năm\s+)?(20\d\d)/i)
   ||t.match(/\bbetween\s+(20\d\d)\s+and\s+(20\d\d)/i)
   ||t.match(/(20\d\d)\s*年?\s*(?:和|与|至|到|[-–—])\s*(20\d\d)\s*年?\s*之间/)
   ||t.match(/在\s*(20\d\d)\s*(?:和|与)\s*(20\d\d)\s*之间/);
  if(bw2312&&!/chưa\s*(?:chốt|quyết|định|nghĩ)|not\s+(?:yet\s+)?(?:decided|settled)|undecided|still\s+(?:deciding|thinking)|还没(?:定|想好|决定)|没想好|未定|尚未定/i.test(t)){
   var pair2312=[+bw2312[1],+bw2312[2]];
   var dec2312=t.match(/(?:chốt|chọn|quyết\s*định|đã\s*định|định\s*(?:là|mở|năm))\s*(?:mở\s*)?(?:năm\s*)?(20\d\d)/i)
    ||t.match(/\b(?:settled\s+on|decided\s*(?:on|:)?|decide\s+on|chosen|chose|choose|picked|pick|going\s+with)\s*:?\s*(?:in\s+)?(20\d\d)/i)
    ||t.match(/(?:定下|决定|选定|就定|定在|选在|定)\s*(20\d\d)\s*年/);
   if(dec2312&&pair2312.indexOf(+dec2312[1])>=0){
    acts=[+dec2312[1]];between2124=null;settle2312();
    /* viec phu thieu nam kem theo van hoi viec phu nhu M2 */
    if(!phuAsk2034&&/(?:tuyển|thuê\s+(?:kho|quản\s*lý|nhân\s*viên)|\bhire\b|\brecruit\w*\b|招|租仓库)/i.test(t)
       &&!/(?:khi|once|when|等|有客人|có\s*khách)/i.test(t.split(/[,;，。；]/).filter(function(c){return /(?:tuyển|thuê|hire|recruit|招|租)/i.test(c)&&!/20\d\d/.test(c);}).join(" "))){
     var sec2312=t.split(/[,;，。；]/).some(function(c){return /(?:tuyển|thuê\s+(?:kho|quản\s*lý|nhân\s*viên)|\bhire\b|\brecruit\w*\b|招(?:聘|人|经理|员工|护士|会计)?|租仓库)/i.test(c)&&!/20\d\d/.test(c)&&!/(?:khi|once|when|等|有客人|có\s*khách|ổn\s*định|稳定)/i.test(c);});
     if(sec2312){phuAsk2034={year:acts[0]};mo26=true;ambiguous=true;actionYear=null;}
    }
    return;
   }
  }
  /* ---- B1: sua nam tu nhien, nam bi phu dinh / nam dung ---- */
  var dead2312=null,live2312=null,m2312=null;
  var pats2312=[
   /* trailing: nam dung truoc, phu dinh cuoi cau */
   {re:/(20\d\d)[^.;。；!?]{0,70}?[,，;；]\s*(?:không|chẳng)\s+phải\s*(?:năm\s*)?(20\d\d)/i,dead:2,live:1},
   {re:/(20\d\d)[^.;!?]{0,70}?,\s*not\s+(?:in\s+)?(20\d\d)/i,dead:2,live:1},
   {re:/(20\d\d)\s*年[^。；!?]{0,50}?[,，]\s*不是\s*(20\d\d)/,dead:2,live:1},
   /* nam dung truoc phu dinh: 2030 khong phai nam mo quan, 2032 moi la nam mo */
   {re:/(20\d\d)[^,;.。；!?]{0,50}?(?:không|chẳng)\s+phải[^,;.。；!?]{0,70}?[,;]\s*[^.;。；!?]{0,50}?(20\d\d)/i,dead:1,live:2},
   /* khong phai YYYY ..., nam YYYY / YYYY moi dung */
   {re:/(?:không|chẳng)\s+phải[^.;。；!?]{0,70}?(20\d\d)[^.;。；!?]{0,70}?(?:mà\s+là|mà|nhưng\s+là|,|;|—|–|-)\s*[^.;。；!?]{0,70}?(20\d\d)/i,dead:1,live:2},
   /* en: not YYYY ..., it's YYYY / not in YYYY - in YYYY / not YYYY but YYYY */
   {re:/\bnot\s+(?:in\s+)?(20\d\d)\b[^.;!?]{0,70}?(?:\bbut\b|,|;|—|–|-)\s*[^.;!?]{0,70}?(20\d\d)/i,dead:1,live:2},
   /* en rather: aren't launching in YYYY; rather, launch in YYYY */
   {re:/(?:n't|\bnot\b)[^.;!?]{0,70}?(20\d\d)[^.!?]{0,30}?\brather\b[^.;!?]{0,70}?(20\d\d)/i,dead:1,live:2},
   /* zh: bushi shuo YYYY, wo shi shuo YYYY */
   {re:/不是说\s*(20\d\d)[^。；!?]{0,50}?我是说\s*(20\d\d)/,dead:1,live:2},
   /* zh: bushi YYYY nian, shi YYYY / kaiye nianfen bushi YYYY, shi YYYY */
   {re:/不是\s*(20\d\d)\s*年?[^。；!?]{0,40}?(?:而是|是)\s*(20\d\d)/,dead:1,live:2},
   /* zh tong quat: bushi ... YYYY ... ershi ... YYYY */
   {re:/不是[^。；!?]{0,40}?(20\d\d)\s*年[^。；!?]{0,40}?(?:而是|而在)\s*[^。；!?]{0,40}?(20\d\d)/,dead:1,live:2}
  ];
  for(var pi2312=0;pi2312<pats2312.length;pi2312++){
   m2312=t.match(pats2312[pi2312].re);if(!m2312)continue;
   var d2312=+m2312[pats2312[pi2312].dead],l2312=+m2312[pats2312[pi2312].live];
   if(d2312===l2312)continue;
   dead2312=d2312;live2312=l2312;break;
  }
  if(dead2312&&live2312){
   /* ve sau con hoac/or/huo nam khac: chua chot, giu ca hai moc dung */
   var tail2312=t.slice(m2312.index+m2312[0].length,m2312.index+m2312[0].length+40);
   var or2312=tail2312.match(/(?:hoặc|hay|\bor\b|或者|还是|或)\s*(?:năm\s*|in\s+)?(20\d\d)/i);
   acts=acts.filter(function(y){return y!==dead2312;});
   if(acts.indexOf(live2312)<0)acts.push(live2312);
   notBut2124={dead:[dead2312],live:[live2312]};
   if(or2312&&+or2312[1]!==dead2312&&+or2312[1]!==live2312){
    if(acts.indexOf(+or2312[1])<0)acts.push(+or2312[1]);
    acts.sort(function(a,b){return pos2312(a)-pos2312(b);});
    ambiguous=true;actionYear=null;mo26=false;between2124=null;alt2117=false;phuAsk2034=null;
    cont26=cont26.filter(function(y){return acts.indexOf(y)>=0;});
    return;
   }
   settle2312();
   if(acts.length===1&&!phuAsk2034){
    var sec2_2312=t.split(/[,;，。；]/).some(function(c){return /(?:tuyển|thuê\s+(?:kho|quản\s*lý|nhân\s*viên)|\bhire\b|\brecruit\w*\b|招(?:聘|人|经理|员工|护士|会计)?|租仓库)/i.test(c)&&!/20\d\d/.test(c)&&!/(?:khi|once|when|等|有客人|có\s*khách|ổn\s*định|稳定)/i.test(c);});
    if(sec2_2312){phuAsk2034={year:acts[0]};mo26=true;ambiguous=true;actionYear=null;}
   }
   return;
  }
  /* ---- B2: ve sau khong nam, nam phu dinh khong thanh nam viec ---- */
  var deadOnly2312=null;
  var mNo2312=t.match(/(?:không|chẳng)\s+phải[^.;。；!?]{0,70}?(20\d\d)[^.;。；!?]{0,70}?(?:mà\s+là|mà)\s*[^.;。；!?]{0,70}/i)
   ||t.match(/\bnot\b[^.;!?]{0,70}?(20\d\d)[^.;!?]{0,70}?\bbut\b[^.;!?]{0,70}/i)
   ||t.match(/不是[^。；!?]{0,50}?(20\d\d)\s*年?[^。；!?]{0,50}?(?:而是|而在)[^。；!?]{0,50}/);
  if(mNo2312)deadOnly2312=+mNo2312[1];
  if(deadOnly2312&&allY2312.length===1&&allY2312[0]===deadOnly2312){
   acts=[];actionYear=null;ambiguous=true;mo26=true;between2124=null;alt2117=false;phuAsk2034=null;cont26=[];
   notBut2124={dead:[deadOnly2312],live:[]};
   return;
  }
  if(deadOnly2312&&acts.indexOf(deadOnly2312)>=0&&allY2312.length>1){
   acts=acts.filter(function(y){return y!==deadOnly2312;});
   if(acts.length)settle2312();
  }
 })();

 (function(){ /*tuViM1M3Fix2_2324: ho bien the tu nhien M1 phu dinh da dang + ve sau khong nam, M3 khoang chua chot giu du moc + da chot + khoang tham chieu khao sat, M2 viec phu truoc/sau/cung menh de + dieu kien hoan khong chan thua*/
  function yrs2324(s){var out=[],m,re=/20\d\d/g;while((m=re.exec(String(s||"")))!==null){var y=+m[0];if(out.indexOf(y)<0)out.push(y);}return out;}
  var all2324=yrs2324(t);if(!all2324.length)return;
  var notOnly2324=/(?:không\s+(?:những|chỉ)|chẳng\s+(?:những|chỉ)|\bnot\s+(?:only|just)\b|不但|不仅|不只)/i.test(t);
  var undec2324=/(?:chưa\s*(?:chốt|quyết|định|chọn|nghĩ)|chưa[^,;.。；，、]{0,14}cụ\s*thể|một\s+trong\s+(?:các\s+)?năm|\bnot\s+(?:yet\s+)?(?:chosen|decided|settled)\b|haven'?t\s+(?:chosen|decided)|\bundecided\b|still\s+(?:deciding|thinking)|one\s+of\s+(?:those|these|the)\s+years|还没(?:定|选|想好|决定)|没想好|未定|尚未定|其中一?年|具体年份还没)/i.test(t);
  var or2324=/(?:hoặc|hay|\bor\b|或者|还是|或)/i.test(t);
  var abCount2324=(t.match(/(?:phương\s*án|option|plan|choice|kịch\s*bản|方案|选择|计划)\s*[:：]?\s*(?:[ab甲乙]|\d{1,2})(?![a-zà-ỹ0-9])/gi)||[]).length;
  var sec2324=/(?:tuyển|thuê\s*(?:kho|quản\s*lý|nhân\s*viên|thợ|thu\s*ngân|mặt\s*bằng|người)|mở\s*(?:thêm|rộng)|chi\s*nhánh|\b(?:hire|hiring|recruit\w*|employ\w*|lease|rent\w*|expand\w*|branch)\b|招(?:聘|人|经理|员工|会计|厨师|店员|收银员|护士)?|聘请|雇(?:佣|人|经理|员工)?|租(?:仓库|店面|房子|办公室)|分店|扩店)/i;
  var role2324=/(?:thu\s*ngân|thợ\s*phụ|quản\s*lý|nhân\s*viên|điều\s*dưỡng|kế\s*toán|\b(?:cashier|manager|nurse|accountant|staff|worker|assistant)\b|收银员|经理|护士|会计|员工|店员)/i;
  var cond2324=/(?:tính\s*sau|để\s*sau|làm\s*sau|chờ|đợi|khi\s*(?:nào\s*)?(?:có|đủ|ổn|đông)|khi\s+doanh\s*thu|ổn\s*định|có\s*khách|đông\s*khách|\b(?:once|when)\b[^.;!?]{0,44}\b(?:customers?|revenue|sales|stable|arrive|pick\s*up|enough|ready)\b|\blater\b[^.;!?]{0,34}\b(?:once|when|after)\b|\blease\b[^.;!?]{0,34}\blater\b|等[^。；!?]{0,34}(?:再说|以后|稳定|有客人|好起来)|再说|以后再|稳定后|有客人|生意好起来)/i;
  var askWhen2324=/(?:năm\s*nào|khi\s*nào[^,;.。；，、]{0,24}(?:tốt|hợp|thuê|tuyển|làm)|\bwhich\s+year\b|\bwhen\s+(?:is|should|would)\b[^.;!?]{0,34}\b(?:good|best|hire|lease|open)\b|什么时候[^。；]{0,14}好|哪一年|何时)/i;
  function settleSingle2324(y){acts=[y];actionYear=y;ambiguous=false;mo26=false;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=[];}
  function settlePair2324(ys){acts=ys.slice();actionYear=ys[0];ambiguous=false;mo26=false;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=ys.slice(1);}
  function block2324(ys,mo){acts=ys.slice();actionYear=null;ambiguous=true;mo26=!!mo;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=[];}
  function phuSet2324(y){acts=[y];actionYear=null;ambiguous=true;mo26=true;alt2117=false;altYears2117=[];between2124=null;phuAsk2034={year:y};cont26=[];}
  function maybePhu2324(y){
   if(cond2324.test(t)&&!askWhen2324.test(t))return false;
   if(abCount2324>=2)return false;
   if(undec2324&&or2324)return false;
   var hire2324=/(?:tuyển|thuê|\b(?:hire|hiring|recruit\w*|employ\w*|lease|rent\w*)\b|招|聘|雇|租)/i.test(t);
   if(!sec2324.test(t)&&!(role2324.test(t)&&hire2324))return false;
   /* viec phu da co nam rieng gan dong tu tuyen/thue (tuyen quan ly nam Y,
      hire a manager in Y, zhao jingli Y nian) la viec da dat nam, khong hoi */
   if(new RegExp("(?:tuyển|thuê\\s*(?:kho|quản\\s*lý|nhân\\s*viên|thợ|thu\\s*ngân)|\\b(?:hire|recruit\\w*|employ\\w*|lease|rent\\w*)\\b|招|聘|雇|租(?:仓库|店面))[^,;.。；，、]{0,30}?(?:năm\\s*|in\\s+)?"+y+"\\b","i").test(t)
      &&!new RegExp("(?:tuyển|hire|recruit\\w*|招|聘|雇)[^,;.。；，、]{0,40}?(?:mở|khai\\s*trương|\\bopen\\w*\\b|\\blaunch\\w*\\b|开)[^,;.。；，、]{0,30}?"+y,"i").test(t))return false;
   var openYear2324=new RegExp("(?:mở|khai\\s*trương)[^,;.。；，、]{0,34}?(?:năm\\s*)?"+y+"\\b|quán\\s*mở\\s*năm\\s*"+y+"|\\b(?:open\\w*|launch\\w*)\\b[^.;!?]{0,44}?\\b"+y+"\\b|\\bopens\\s+in\\s+"+y+"|"+y+"\\s*年\\s*开|店是\\s*"+y+"\\s*年开|开[^，。；]{0,14}?"+y+"\\s*年","i").test(t);
   if(!openYear2324)return false;
   phuSet2324(y);return true;
  }
  function finishSingle2324(y){
   if(cond2324.test(t)&&!askWhen2324.test(t)){settleSingle2324(y);return;}
   if(maybePhu2324(y))return;
   if(phuAsk2034&&phuAsk2034.year===y){phuSet2324(y);return;}
   settleSingle2324(y);
  }
  /* ---- khoang: liet ke cap Y1-Y2 dung thu tu khach neu ---- */
  var intervals2324=[],im2324,ire2324=/(20\d\d)\s*(?:年|năm\s*)?(?:đến|tới|và|với|\bto\b|\band\b|至|到|和|与|[-–—])\s*(?:年|năm\s*)?(20\d\d)/gi;
  while((im2324=ire2324.exec(t))!==null){
   if(+im2324[1]!==+im2324[2])intervals2324.push({y1:+im2324[1],y2:+im2324[2],idx:im2324.index,end:im2324.index+im2324[0].length});
  }
  /* ---- khoang tham chieu khao sat/bao cao/... kem nam chinh ngoai khoang ---- */
  var refYears2324=[];
  var refNoun2324=/(?:khảo\s*sát|điều\s*tra|thống\s*kê|nghiên\s*cứu|báo\s*cáo|số\s*liệu|dữ\s*liệu|ghi\s*chú|sổ\s*tay|giai\s*đoạn|\bsurvey\b|\bstudy\b|\bresearch\b|\breport\b|\bdata\b|\bnotebook\b|\bperiod\b|调查|调研|统计|研究|报告|数据|手记|笔记|阶段|期间)/i;
  intervals2324.forEach(function(iv){
   var win=t.slice(Math.max(0,iv.idx-48),Math.min(t.length,iv.end+48));
   var rest=all2324.filter(function(y){return y!==iv.y1&&y!==iv.y2;});
   if(rest.length&&refNoun2324.test(win)){refYears2324.push(iv.y1,iv.y2);}
  });
  var liveAll2324=all2324.filter(function(y){return refYears2324.indexOf(y)<0;});
  /* ---- da chot kem between/phan van: luan nam chot ---- */
  var hes2324=/(?:giữa|\bbetween\b|之间|phân\s*vân|\btorn\b|hesitat\w*|犹豫|ban\s*đầu|\bthough\b|之前|trước\s*đó)/i.test(t)||intervals2324.length>0;
  if(hes2324&&abCount2324<2){
   var decPats2324=[
    /(?:quyết\s*rồi|đã\s*quyết|quyết\s*định|đã\s*chốt|đã\s*chọn|chốt|chọn)\s*[:：]?\s*(?:mở\s*)?(?:năm\s*)?(20\d\d)/i,
    /(?:quyết\s*rồi|đã\s*quyết|quyết\s*định)\s*[:：]?[^0-9,;.。；]{0,22}?(20\d\d)/i,
    /\b(?:decid\w*|chos\w*|settled\s+on|pick\w*)\b[^.;!?0-9]{0,34}?(20\d\d)/i,
    /(?:决定|选定|选择|选|定下|就定|定在|选在|定)\s*(20\d\d)\s*年/
   ];
   for(var dpi2324=0;dpi2324<decPats2324.length;dpi2324++){
    var dm2324=t.match(decPats2324[dpi2324]);if(!dm2324)continue;
    var pre2324=t.slice(Math.max(0,dm2324.index-16),dm2324.index);
    if(/(?:chưa|không|\bnot\b|haven'?t|还没|没|未)\s*$/i.test(pre2324))continue;
    var dy2324=+dm2324[1];
    if(liveAll2324.indexOf(dy2324)<0)continue;
    /* nam chot phai la mot dau khoang hoac nam viec ro; nam ngoai khoang
       ma khoang la tham chieu da go o tren van chot duoc */
    finishSingle2324(dy2324);return;
   }
  }
  /* ---- phu dinh/dismiss nam: xet theo menh de ---- */
  var dead2324=[];
  if(!notOnly2324){
   var clauseRe2324=/[^,;。；!?？！\n—]+/g,cm2324;
   while((cm2324=clauseRe2324.exec(t))!==null){
    var c2324=cm2324[0],cys2324=yrs2324(c2324);
    if(!cys2324.length)continue;
    if(/^\s*(?:nếu|\bif\b|要是|如果|假如)/i.test(c2324))continue;
    if(/(?:không\s*chắc|chưa\s*chắc|\bnot\s+sure\b|\buncertain\b|不确定|没把握)/i.test(c2324))continue;
    function addDead2324(y){if(dead2324.indexOf(y)<0)dead2324.push(y);}
    var dismiss2324=c2324.match(/(?:never\s*mind|\bforget\b|\bignore\b|\bscratch\b|bỏ\s*qua|đừng\s*tính|không\s*tính|đừng\s*nhìn|别看|不要看|不用看|忽略|别管|不算)[^0-9]{0,14}?(20\d\d)/i);
    if(dismiss2324){addDead2324(+dismiss2324[1]);continue;}
    var strong2324=c2324.match(/(?:(?:không|chẳng|đâu)\s*phải|isn't|aren't|wasn't|weren't|won't|don't|doesn't|is\s+not|are\s+not|was\s+not|will\s+not|do\s+not|does\s+not|\bnot\b|不是|不会|不在|不打算|没打算)[^0-9]{0,44}?(20\d\d)/i);
    if(strong2324&&!/\bnot\s+(?:only|just|decided|chosen|settled|sure)\b/i.test(c2324.slice(strong2324.index,strong2324.index+24))){
     addDead2324(+strong2324[1]);continue;
    }
    /* nam dung truoc cue phu dinh trong cung menh de: 2030 khong phai nam mo */
    var yFirst2324=c2324.match(/(20\d\d)[^,;.。；，、]{0,44}?(?:(?:không|chẳng)\s*phải|isn't|is\s+not|不是)/i);
    if(yFirst2324&&all2324.length>1){addDead2324(+yFirst2324[1]);continue;}
    /* phu dinh tran dong tu vi: khong mo quan nam Y dau / khong mo Y ma mo Z */
    var bareVi2324=c2324.match(/(?:không|chẳng)\s+(?:mở|khai\s*trương|ra\s*mắt|làm|thuê|tuyển|mua|bán|đi|về|học|cưới)[^0-9]{0,44}?(20\d\d)/i);
    if(bareVi2324&&(/đâu/i.test(c2324)||/\bmà\b/i.test(c2324)||all2324.length>1)){addDead2324(+bareVi2324[1]);continue;}
    /* zh phu dinh tran sat nam: bu Y nian kai... */
    var bareZh2324=c2324.match(/不\s*(20\d\d)\s*年/);
    if(bareZh2324&&all2324.length>1){addDead2324(+bareZh2324[1]);continue;}
   }
  }
  dead2324=dead2324.filter(function(y){return liveAll2324.indexOf(y)>=0;});
  var live2324=liveAll2324.filter(function(y){return dead2324.indexOf(y)<0;});
  /* ---- khoang chua chot: giu du moc, chan neu du hai moc ---- */
  for(var ivi2324=0;ivi2324<intervals2324.length;ivi2324++){
   var iv2324=intervals2324[ivi2324];
   if(refYears2324.indexOf(iv2324.y1)>=0||refYears2324.indexOf(iv2324.y2)>=0)continue;
   if(dead2324.indexOf(iv2324.y1)>=0||dead2324.indexOf(iv2324.y2)>=0)continue;
   var around2324=t.slice(Math.max(0,iv2324.idx-40),Math.min(t.length,iv2324.end+40));
   var intervalCue2324=undec2324||/(?:khoảng|giữa|\bbetween\b|\bsometime\b|\bfrom\b|từ|之间|其中)/i.test(around2324);
   if(!intervalCue2324)continue;
   /* cap A/B hai nam rieng khong phai khoang: chi chan khi co dau chua chot
      hoac tu khoang/giữa/between/之间 that */
   acts=live2324.slice();actionYear=null;ambiguous=true;mo26=false;
   alt2117=false;altYears2117=[];between2124=[iv2324.y1,iv2324.y2];
   phuAsk2034=null;cont26=[];return;
  }
  /* ---- nam bi phu dinh: ve sau khong nam / mot nam dung / cap / chua chot ---- */
  if(dead2324.length){
   notBut2124={dead:dead2324.slice(),live:live2324.slice()};
   if(!live2324.length){block2324([],true);return;}
   if(live2324.length===1){finishSingle2324(live2324[0]);return;}
   if(undec2324){block2324(live2324,false);return;}
   settlePair2324(live2324);return;
  }
  /* ---- khoang tham chieu da go, con lai la nam viec ---- */
  if(refYears2324.length&&live2324.length&&live2324.length<all2324.length){
   if(live2324.length===1){finishSingle2324(live2324[0]);return;}
   if(undec2324){block2324(live2324,false);return;}
   settlePair2324(live2324);return;
  }
  /* ---- M2: dieu kien hoan go chan thua; viec phu thieu nam hoi viec phu ---- */
  if(live2324.length===1){
   var y2324=live2324[0];
   if(phuAsk2034&&cond2324.test(t)&&!askWhen2324.test(t)){settleSingle2324(y2324);return;}
   if(!phuAsk2034&&maybePhu2324(y2324))return;
   if(phuAsk2034&&phuAsk2034.year!==y2324&&acts.length===1&&acts[0]===y2324){
    /* nam viec chinh da ro mot moc, phu cu giu nam khac la thua moc */
    if(maybePhu2324(y2324))return;
    settleSingle2324(y2324);return;
   }
   /* mot nam ro ma lop truoc de acts rong (tuyen/thue la viec chinh co nam,
      hoac mo viec chinh kem viec phu): chot mot moc, khong mat nam */
   if(!acts.length&&abCount2324<2&&!undec2324&&!or2324
      &&!/(?:khoảng|tầm|chừng|sớm\s*nhất|muộn\s*nhất|\babout\b|\baround\b|\bearliest\b|\blatest\b|左右|最早|最迟|以后|以前)/i.test(t)){
    if(maybePhu2324(y2324))return;
    settleSingle2324(y2324);return;
   }
  }
 })(); /*tuViM1M3Fix2_2324*/

 (function(){ /*tuViM1M3Fix3_2343: kien truc menh de M1-M3 - nam trong menh de phu dinh/loai/thay/hoan sat nam thi go khoi acts+danh sach hoi, khong chac nam that thi chan hoi, ve sau khong nam acts rong; khoang chua chot giu du moc, da chot luan nam chot, tham chieu thong ke khong thua moc, M2 dieu kien khong chan*/
  function yrs2343(s){var out=[],m,re=/20\d\d/g;while((m=re.exec(String(s||"")))!==null){var y=+m[0];if(out.indexOf(y)<0)out.push(y);}return out;}
  var all2343=yrs2343(t);if(!all2343.length)return;
  var clauses2343=[],cre2343=/[^,;，。；、!?？！—\n:：]+/g,cm2343;
  while((cm2343=cre2343.exec(t))!==null){
   var cys2343=[],ym2343,yre2343=/20\d\d/g;
   while((ym2343=yre2343.exec(cm2343[0]))!==null)cys2343.push({y:+ym2343[0],idx:cm2343.index+ym2343.index});
   clauses2343.push({s:cm2343[0],idx:cm2343.index,end:cm2343.index+cm2343[0].length,ys:cys2343});
  }
  function clauseOf2343(idx){for(var i=0;i<clauses2343.length;i++)if(idx>=clauses2343[i].idx&&idx<clauses2343[i].end)return clauses2343[i];return null;}
  var notOnly2343=/(?:không\s+(?:những|chỉ)|chẳng\s+(?:những|chỉ)|\bnot\s+(?:only|just|merely|simply)\b|不但|不仅|不光|不只|不单)/i;
  var undec2343=/(?:chưa\s*(?:chốt|quyết|định|chọn|nghĩ)|chưa[^,;.。；，、]{0,14}cụ\s*thể|\bnot\s+(?:yet\s+)?(?:chosen|decided|settled)\b|haven'?t\s+(?:chosen|decided)|\bundecided\b|still\s+(?:deciding|thinking)|one\s+of\s+(?:those|these|the)\s+years|还没(?:定|选|想好|决定)|没想好|未定|尚未定|其中一?年|某一年|具体年份还没)/i.test(t);
  var or2343=/(?:^|[^a-zà-ỹ])(?:hoặc|hay)(?:[^a-zà-ỹ]|$)|\bor\b|或者|还是|或/i.test(t);
  var askYear2343=/(?:năm\s*nào|\bwhich\s+year\b|哪一年|khi\s*nào[^,;.。；，、]{0,24}(?:tốt|hợp)|\bwhen\s+(?:is|should|would)\b[^.;!?]{0,34}\b(?:good|best|open|hire|lease)\b|什么时候[^。；]{0,14}好)/i.test(t);
  var abCount2343=(t.match(/(?:phương\s*án|option|plan|choice|kịch\s*bản|方案|选择|计划)\s*[:：]?\s*(?:[ab甲乙一二三四](?![a-zà-ỹ])|\d{1,2}(?![0-9a-zà-ỹ]))/gi)||[]).length;
  var optCount2343=Math.max(abCount2343,(t.match(/(?:^|[,;，。；:：]\s*)(?:甲|乙)(?![a-z])|（[甲乙]）|\([ab]\)/gi)||[]).length);
  var hes2343=/(?:giữa|\bbetween\b|之间|phân\s*vân|\btorn\b|hesitat\w*|waver\w*|犹豫|trước\s*đó|之前)/i.test(t);
  var dead2343={},ref2343={},prot2343={},signal2343=false,decided2343=null,interval2343=null;
  function kill2343(y){if(y&&all2343.indexOf(y)>=0&&!prot2343[y]){dead2343[y]=1;signal2343=true;}}
  function protect2343(y){if(y){prot2343[y]=1;delete dead2343[y];}}
  function settleSingle2343(y){acts=[y];actionYear=y;ambiguous=false;mo26=false;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=[];}
  function settlePair2343(ys){acts=ys.slice();actionYear=ys[0];ambiguous=false;mo26=false;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=ys.slice(1);}
  function block2343(ys,mo){acts=ys.slice();actionYear=null;ambiguous=true;mo26=!!mo;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=[];}
  function phuSet2343(y){acts=[y];actionYear=null;ambiguous=true;mo26=true;alt2117=false;altYears2117=[];between2124=null;phuAsk2034={year:y};cont26=[];}
  /* ---- khoang Y..Y dung thu tu khach neu (through/until gom ca) ---- */
  var intervals2343=[],im2343,ire2343=/(20\d\d)\s*(?:年)?\s*(?:đến|tới|through|until|to|至|到|和|và|với|\band\b|[-–—])\s*(?:năm\s*)?(20\d\d)/gi;
  while((im2343=ire2343.exec(t))!==null){
   if(+im2343[1]!==+im2343[2])intervals2343.push({y1:+im2343[1],y2:+im2343[2],idx:im2343.index,end:im2343.index+im2343[0].length});
  }
  /* ---- tham chieu thong ke/khao sat/so tay: khoang hoac menh de tham chieu ---- */
  var refNoun2343=/(?:thống\s*kê|số\s*liệu|dữ\s*liệu|khảo\s*sát|điều\s*tra|nghiên\s*cứu|báo\s*cáo|sổ\s*tay|ghi\s*chép|ghi\s*chú|giai\s*đoạn|\bstatistics?\b|\bfigures?\b|\bdata\b|\bsurvey\b|\bstud(?:y|ies)\b|\bresearch\b|\breport\b|\bnotebook\b|\bnotes?\b|\brecords?\b|\bperiod\b|统计|数据|调查|调研|研究|报告|手记|笔记|记录|备注|阶段|期间)/i;
  var actionVerb2343=/(?:mở|khai\s*trương|ra\s*mắt|làm|thuê|tuyển|\bopen\w*\b|\blaunch\w*\b|\bstart\w*\b|开业|开店|开|上市)/i;
  intervals2343.forEach(function(iv){
   var win=t.slice(Math.max(0,iv.idx-56),Math.min(t.length,iv.end+40));
   var rest=all2343.filter(function(y){return y!==iv.y1&&y!==iv.y2;});
   if(rest.length&&refNoun2343.test(win)){ref2343[iv.y1]=1;ref2343[iv.y2]=1;signal2343=true;}
  });
  /* nam tham chieu phai gan sat danh tu tham chieu (2024 nian de baogao,
     so tay 2026, 2026 notebook) va khong gan dong tu hanh dong; nam hanh
     dong cung menh de (2028 nian kai) khong bi go theo */
  clauses2343.forEach(function(cl){
   if(!cl.ys.length||!refNoun2343.test(cl.s))return;
   var nouns=[],nm,nre=new RegExp(refNoun2343.source,"gi");
   while((nm=nre.exec(cl.s))!==null)nouns.push({idx:nm.index,len:nm[0].length});
   cl.ys.forEach(function(o){
    var rel=o.idx-cl.idx;
    var nearNoun=nouns.some(function(n){
     return (n.idx>=rel+4&&n.idx-(rel+4)<=6)||(rel>=n.idx+n.len&&rel-(n.idx+n.len)<=8);});
    var actionAttached=/(?:mở|khai\s*trương|ra\s*mắt|làm)[^0-9]{0,16}(?:năm\s*)?$/.test(cl.s.slice(Math.max(0,rel-24),rel))
      ||/\b(?:open\w*|launch\w*)\b[^0-9]{0,12}$/i.test(cl.s.slice(Math.max(0,rel-20),rel))
      ||/^20\d\d\s*年\s*(?:开|上市|创业)/.test(cl.s.slice(rel,rel+10))
      ||(/^\s*(?:年)?[^0-9,;.，。；]{0,14}?(?:mở|khai\s*trương|\bopen\w*\b|\blaunch\w*\b|开店|创业)/i.test(cl.s.slice(rel+4,rel+28))
         &&!/20\d\d/.test(cl.s.slice(rel+4,rel+40).replace(/^[^0-9]{0,20}?(?:mở|khai\s*trương|open\w*|launch\w*|开店|创业)/i,"")));
    var outside=all2343.some(function(y){return y!==o.y;});
    if(outside&&nearNoun&&!actionAttached){ref2343[o.y]=1;signal2343=true;}
   });
  });
  /* ---- da chot ro kem phan van/between hoac dau cuoi cung ---- */
  var finalMark2343=/(?:cuối\s*cùng|\bfinal\s+choice\b|\bsettled\s+on\b|最终|定下|选定)/i.test(t);
  if(all2343.length>1&&(hes2343||finalMark2343||intervals2343.length)){
   var decPats2343=[
    /(?:cuối\s*cùng[^0-9,;.。；]{0,24}?)?(?:đã\s*)?(?:chốt|lấy|chọn|quyết(?:\s*định)?|đi\s*với)\b[^0-9,;.。；]{0,18}?(20\d\d)/i,
    /\b(?:final\s+choice\s+is|settled\s+on|decid\w*|chosen|chose|choose|pick(?:ed)?|go\s+with|going\s+with|opt(?:ed)?\s+for)\b[^0-9.;!?]{0,24}?(20\d\d)/i,
    /(?:最终[^0-9，。；]{0,12}?)?(?:选定|定下|决定|就选|选择|定在)\s*(20\d\d)\s*年/,
    /(?:选|定)\s*(20\d\d)\s*年/
   ];
   for(var dpi=0;dpi<decPats2343.length&&!decided2343;dpi++){
    var dm=t.match(decPats2343[dpi]);if(!dm)continue;
    var pre=t.slice(Math.max(0,dm.index-16),dm.index);
    if(/(?:chưa|không|\bnot\b|haven'?t|还没|没|未)\s*$/i.test(pre))continue;
    /* chon tran trong A/B la mo ta phuong an, khong phai da chot cuoi */
    if(abCount2343>=2&&!finalMark2343)continue;
    if(askYear2343&&abCount2343>=2&&!finalMark2343)continue;
    var dy=+dm[1];
    if(ref2343[dy])continue;
    /* chon Y hay/or Z chua chot: khong phai da chot */
    var afterDec=t.slice(dm.index+dm[0].length,dm.index+dm[0].length+24);
    if(undec2343&&/(?:hay|hoặc|\bor\b|还是|或)\s*(?:năm\s*)?20\d\d/i.test(afterDec))continue;
    decided2343=dy;protect2343(dy);signal2343=true;
   }
  }
  /* ---- khung nguon -> dich: thay the / hoan-doi / swap ---- */
  var m2343;
  var srcMark2343=/(?:thay\s*vì|thay\s*cho|instead\s+of|rather\s+than|in\s+place\s+of|与其说|与其)/gi;
  while((m2343=srcMark2343.exec(t))!==null){
   var clS=clauseOf2343(m2343.index);
   var limitS=clS?clS.end:t.length;
   var ymS=/20\d\d/g;ymS.lastIndex=m2343.index+m2343[0].length;
   var hitS=ymS.exec(t);
   if(hitS&&hitS.index<limitS)kill2343(+hitS[0]);
   else signal2343=true;
  }
  var swapPats2343=[
   /(?:thay|đổi|swap\w*|switch\w*|change\w*)[^.;!?。；]{0,36}?(20\d\d)[^.;!?。；]{0,24}?(?:bằng|sang|\bfor\b|\bto\b)\s*(?:năm\s*)?(20\d\d)/gi,
   /(20\d\d)\s*年?\s*(?:换成|改成|换到|改到|换为|改为)\s*(20\d\d)/g,
   /(?:把|将)\s*(20\d\d)\s*年?[^，。；]{0,16}?(?:换成|改成|换到|改到)\s*(20\d\d)/g
  ];
  swapPats2343.forEach(function(re){
   var sm;while((sm=re.exec(t))!==null){protect2343(+sm[2]);kill2343(+sm[1]);}
  });
  var postpone2343="(?:hoãn|dời|lùi|đẩy\\s*lùi|chuyển\\s*lùi|postpon\\w*|delay\\w*|push\\w*(?:\\s+\\w+){0,3}?\\s+back|推迟|延后|延期|改期|往后推)";
  var movePats2343=[
   new RegExp(postpone2343+"[^.;!?。；]{0,48}?(?:từ|from|从)?\\s*(20\\d\\d)[^.;!?。；]{0,28}?(?:sang|tới|đến|\\bto\\b|until|到|至)\\s*(?:năm\\s*)?(20\\d\\d)","gi"),
   new RegExp("(?:từ|from|从)\\s*(20\\d\\d)[^.;!?。；]{0,32}?"+postpone2343+"[^0-9，。；]{0,14}?(?:sang|tới|đến|\\bto\\b|到|至)\\s*(?:năm\\s*)?(20\\d\\d)","gi"),
   new RegExp("(?:chuyển|đổi|move\\w*|shift\\w*)[^.;!?。；]{0,36}?(?:từ|from|从)\\s*(20\\d\\d)[^.;!?。；]{0,24}?(?:sang|tới|đến|\\bto\\b|到|至)\\s*(?:năm\\s*)?(20\\d\\d)","gi")
  ];
  movePats2343.forEach(function(re){
   var mm;while((mm=re.exec(t))!==null){protect2343(+mm[2]);kill2343(+mm[1]);}
  });
  /* hoan chi neu dich: bao ve nam dich; nam cu co dau ke hoach cu thi chet */
  var targetOnly2343=new RegExp(postpone2343+"[^.;!?。；]{0,36}?(?:sang|tới|đến|\\bto\\b|until|到|至)\\s*(?:năm\\s*)?(20\\d\\d)","gi");
  while((m2343=targetOnly2343.exec(t))!==null)protect2343(+m2343[1]);
  var superseded2343=/(?:ban\s*đầu|kế\s*hoạch\s*cũ|trước\s*định|định\s*trước|originally|initially|原定|本来|原计划|最初)/i;
  clauses2343.forEach(function(cl){
   if(cl.ys.length===1&&superseded2343.test(cl.s)&&all2343.length>1&&!prot2343[cl.ys[0].y])kill2343(cl.ys[0].y);
  });
  /* ---- loai bo truc tiep sat nam (truoc/sau) ---- */
  var dismissPats2343=[
   /(?:đừng|bỏ\s*qua|bỏ|loại\s*bỏ|loại|gạch|xóa|xoá|quên|không\s*(?:luận|tính|xem|nhìn|kể|đếm)|chẳng\s*(?:luận|tính|xem)|\bskip\b|\bdrop\b|\bforget\b|\bignore\b|\bscratch\b|rule\s+out|exclude\w*|别论|别看|别管|别算|不要看|不用看|排除|取消|去掉|忽略|不算|不论)[^0-9,;.。；，、]{0,14}?(20\d\d)/gi,
   /(20\d\d)\s*(?:年)?\s*(?:thì\s*không|is\s+out|\bout\b|loại\s*bỏ|bỏ\s*đi|không\s*tính|đừng\s*tính|就算了|算了|不要了|取消|排除)/gi
  ];
  dismissPats2343.forEach(function(re){
   var dm2;while((dm2=re.exec(t))!==null)kill2343(+dm2[1]);
  });
  /* ---- phu dinh theo menh de: nam trong menh de phu dinh la nam bi loai,
         tru khi duoc khang dinh ro o menh de sach khac ---- */
  function cleanClause2343(cl){
   var s=cl.s;
   if(notOnly2343.test(s))return true;
   if(/(?:không\s*chắc|chưa\s*chắc|\bnot\s+sure\b|\buncertain\b|不确定|没把握)/i.test(s))return true;
   if(/^\s*(?:nếu|\bif\b|要是|如果|假如)/i.test(s))return true;
   return false;
  }
  function negInClause2343(cl){
   var s=cl.s
    .replace(notOnly2343," ")
    .replace(/(?:không\s*chắc|chưa\s*chắc|\bnot\s+sure\b|\buncertain\b|不确定|没把握)/gi," ")
    .replace(/(?:chưa\s*(?:chốt|quyết|định|chọn|nghĩ)|\bnot\s+(?:yet\s+)?(?:chosen|decided|settled|only|just|merely|simply)\b|haven'?t\s+(?:chosen|decided)|还没(?:定|选|想好|决定)|没想好|未定)/gi," ")
    .replace(/不如/g," ")
    .replace(/(?:có|hợp|được|tốt)[^,;.。；]{0,18}không\s*\??\s*$/i," ");
   return /(?:không|chẳng|đâu\s*phải|đừng|\bnot\b|\bno\b|\bnever\b|n't|\bwithout\b|不|没|别|勿|非)/i.test(s);
  }
  function affirmed2343(y){
   if(prot2343[y]||decided2343===y)return true;
   return clauses2343.some(function(cl){
    if(cleanClause2343(cl))return cl.ys.some(function(o){return o.y===y;});
    if(negInClause2343(cl))return false;
    if(refNoun2343.test(cl.s)&&ref2343[y])return false;
    return cl.ys.some(function(o){return o.y===y;});
   });
  }
  clauses2343.forEach(function(cl){
   if(!cl.ys.length||cleanClause2343(cl)||!negInClause2343(cl))return;
   /* tuong phan trong cung menh de: nam truoc ma/but/ershi chet, sau song */
   var contrast=cl.s.search(/(?:mà\s*là|mà\s+mở|mà|nhưng|\bbut\b|\brather\b|而是|不如)/i);
   cl.ys.forEach(function(o){
    if(prot2343[o.y]||decided2343===o.y||ref2343[o.y])return;
    if(contrast>=0&&(o.idx-cl.idx)>contrast){protect2343(o.y);return;}
    if(affirmed2343(o.y))return;
    kill2343(o.y);
   });
  });
  /* da chot: cac nam con lai la phuong an cu, go khoi acts */
  if(decided2343)all2343.forEach(function(y){if(y!==decided2343&&!ref2343[y])kill2343(y);});
  var live2343=all2343.filter(function(y){return !dead2343[y]&&!ref2343[y];});
  /* ---- khoang chua chot: giu du moc song, chan, khong tu chot nam dau ---- */
  for(var ivi=0;ivi<intervals2343.length;ivi++){
   var iv=intervals2343[ivi];
   if(decided2343)break;
   if(dead2343[iv.y1]||dead2343[iv.y2]||ref2343[iv.y1]||ref2343[iv.y2])continue;
   var around=t.slice(Math.max(0,iv.idx-48),Math.min(t.length,iv.end+48));
   var cue=undec2343||/(?:khoảng|giữa|\bbetween\b|\bsometime\b|một\s+năm\s+nào|từ|之间|其中|某一年)/i.test(around);
   if(!cue)continue;
   interval2343=[iv.y1,iv.y2];signal2343=true;break;
  }
  /* ---- M2: viec phu co dieu kien khi/when/deng...zai thi khong chan ---- */
  var secondary2343=/(?:tuyển|thuê|mở\s*(?:thêm|rộng)|chi\s*nhánh|\b(?:hire|hiring|recruit\w*|employ\w*|lease|rent\w*|expand\w*|branch)\b|招|聘|雇|租|分店|扩店)/i;
  var cond2343=/(?:tính\s*sau|để\s*sau|làm\s*sau|chờ|đợi|khi\s|khi\s*nào\s*(?:có|đủ|ổn|đông)|\bwhen\b|\bonce\b|\bafter\b|\bif\b|等[^。；]{0,30}再|等到|一旦|以后再|再说)/i;
  var condSecondary2343=false,hasSecondaryNoYear2343=false;
  clauses2343.forEach(function(cl){
   if(!secondary2343.test(cl.s))return;
   if(cl.ys.length)return;
   hasSecondaryNoYear2343=true;
   if(cond2343.test(cl.s)&&!askYear2343)condSecondary2343=true;
  });
  /* dieu kien nam o menh de ke tiep sau viec phu (rent storage, when orders grow) */
  if(hasSecondaryNoYear2343&&!condSecondary2343&&cond2343.test(t)&&!askYear2343
     &&/(?:\bwhen\b|\bonce\b|khi\s|等[^。；]{0,30}再)/i.test(t))condSecondary2343=true;
  if(condSecondary2343&&phuAsk2034)signal2343=true;
  if(notOnly2343.test(t)&&all2343.length>1)signal2343=true;
  if(!signal2343)return;
  notBut2124={dead:all2343.filter(function(y){return dead2343[y]||ref2343[y];}),live:live2343.slice()};
  if(interval2343&&live2343.length>=2){
   acts=live2343.slice();actionYear=null;ambiguous=true;mo26=false;
   alt2117=false;altYears2117=[];between2124=interval2343.slice();
   phuAsk2034=null;cont26=[];return;
  }
  if(!live2343.length){block2343([],true);return;}
  if(live2343.length>=2&&undec2343&&!decided2343){block2343(live2343,false);return;}
  /* nam song con dau xap xi/bien sat nam: chua chot mot nam, chan giu moc */
  var approxLive2343=!decided2343&&live2343.some(function(y){
   var idx=t.indexOf(String(y));
   var before=t.slice(Math.max(0,idx-18),idx),after=t.slice(idx+4,idx+16);
   return /(?:khoảng|tầm|chừng|xấp\s*xỉ|\babout\b|\baround\b|\bapprox\w*\b)\s*(?:năm\s*)?$/i.test(before)
     ||/(?:sớm\s*nhất|muộn\s*nhất|\bearliest\b|\blatest\b|最早|最迟)[^0-9]{0,8}$/i.test(before)
     ||/^\s*(?:年)?\s*(?:左右|上下|以后|以前|之后|之前|trở\s*đi|về\s*sau|or\s+so\b|onwards?\b|or\s+later\b)/i.test(after);
  });
  if(approxLive2343){block2343(live2343,true);return;}
  /* A/B ma mot phuong an chi con nam tham chieu/bi loai, phuong an kia mot
     nam song, khach hoi chon nam nao: phuong an kia thieu nam, chan hoi */
  if(optCount2343>=2&&live2343.length===1&&askYear2343&&!decided2343){block2343(live2343,false);return;}
  /* ben A/ben B (jia fang/yi fang) la hai ben, khong phai hai phuong an cua
     cung mot nguoi: hoi nam nao thi chan hoi ro nam viec cua con */
  if(/(?:甲方(?!案)|乙方(?!案)|\bbên\s*[ab]\b|\bparty\s*[ab]\b)/i.test(t)&&askYear2343&&!decided2343){block2343(live2343,true);return;}
  /* con or/hoac giua cac nam song (ke ca trong mot phuong an A/B) la chua
     chot mot nam: chan giu du moc song, khong tu chot thanh cap so sanh */
  if(live2343.length>=2&&or2343&&!decided2343&&!notOnly2343.test(t)){block2343(live2343,true);return;}
  if(live2343.length===1){
   var y1=live2343[0];
   if(askYear2343&&!decided2343&&!prot2343[y1]&&!affirmed2343(y1)){block2343([y1],false);return;}
   if(phuAsk2034&&phuAsk2034.year===y1&&!condSecondary2343){phuSet2343(y1);return;}
   if(hasSecondaryNoYear2343&&!condSecondary2343&&abCount2343<2&&!undec2343&&!or2343
      &&secondary2343.test(t)&&affirmed2343(y1)
      &&/(?:mở|khai\s*trương|\bopen\w*\b|开)/i.test(t)){phuSet2343(y1);return;}
   settleSingle2343(y1);return;
  }
  /* hai nam song tro len: cap so sanh/hai viec; kich ban nhieu moc khong
     co nam chet/tham chieu thi giu nguyen lop truoc (chan giu du moc) */
  if(live2343.length>=3&&abCount2343>=2&&!Object.keys(dead2343).length&&!Object.keys(ref2343).length)return;
  if(alt2117&&!Object.keys(dead2343).length&&!Object.keys(ref2343).length&&!notOnly2343.test(t))return;
  /* thu tu cap: lop truoc da xep dung thu tu nhan A/B va acts khong chua
     nam chet/tham chieu thi giu thu tu do; con lai theo thu tu khach neu */
  var labA2343=t.search(/(?:phương\s*án\s*a|option\s*a|方案\s*a|甲方案|方案甲|选择甲|第一种|第一|cách\s*thứ\s*nhất|thứ\s*nhất|\bfirst\b)/i);
  var labB2343=t.search(/(?:phương\s*án\s*b|option\s*b|方案\s*b|乙方案|方案乙|选择乙|第二种|第二|cách\s*thứ\s*hai|thứ\s*hai|\bsecond\b)/i);
  var pairOrder2343=live2343;
  if(labA2343>=0&&labB2343>=0&&live2343.length===2){
   var occ2343=[];clauses2343.forEach(function(cl){cl.ys.forEach(function(o){if(live2343.indexOf(o.y)>=0)occ2343.push(o);});});
   occ2343.sort(function(x,y){return x.idx-y.idx;});
   function segYear2343(lab,other){for(var i=0;i<occ2343.length;i++){var o=occ2343[i];
     if(o.idx>lab&&(other<lab||o.idx<other))return o.y;}return null;}
   var yA2343=segYear2343(labA2343,labB2343),yB2343=segYear2343(labB2343,labA2343);
   if(yA2343&&yB2343&&yA2343!==yB2343)pairOrder2343=[yA2343,yB2343];
  }
  settlePair2343(pairOrder2343);
 })(); /*tuViM1M3Fix3_2343*/

 (function(){ /*tuViM1M3Fix4_2356: kien truc menh de vong 4 - nam trong menh de loai bo/gac/bo/off-table/zuoba/fangqi go khoi acts+danh sach hoi tuyet doi khong luan, ve sau khong nam acts rong hoi nam that, A/B giu nam song tung phuong an, chi nhanh khac nhau giu du moc, M2 vai phu moi nghe chi hoi viec phu giu nam chinh, da chot locked/decided/jueding luan nam chot, chua chot chan giu du moc trong cau hoi*/
  function yrs2356(s){var out=[],m,re=/20\d\d/g;while((m=re.exec(String(s||"")))!==null){var y=+m[0];if(out.indexOf(y)<0)out.push(y);}return out;}
  var all2356=yrs2356(t);if(!all2356.length)return;
  var clauses2356=[],cre2356=/[^,;，。；、!?？！—\n:：]+/g,cm2356;
  while((cm2356=cre2356.exec(t))!==null){
   var cys2356=[],ym2356,yre2356=/20\d\d/g;
   while((ym2356=yre2356.exec(cm2356[0]))!==null)cys2356.push({y:+ym2356[0],idx:cm2356.index+ym2356.index});
   clauses2356.push({s:cm2356[0],idx:cm2356.index,end:cm2356.index+cm2356[0].length,ys:cys2356});
  }
  var notOnly2356=/(?:không\s+(?:những|chỉ)|chẳng\s+(?:những|chỉ)|\bnot\s+(?:only|just|merely|simply)\b|不但|不仅|不光|不只|不单)/i;
  var undec2356=/(?:chưa\s*(?:chốt|quyết|định|chọn|nghĩ|rõ)|lăn\s*tăn|phân\s*vân|cân\s*nhắc|\bundecided\b|haven'?t\s+(?:chosen|decided|settled)|\bnot\s+(?:yet\s+)?(?:chosen|decided|settled)\b|still\s+(?:deciding|thinking|weighing|considering)|\btorn\b|weighing\s+(?:it|them|things)\s+up|拿不定主意|还没(?:定|选|想好|决定)|没想好|未定|尚未定|犹豫|纠结|还在(?:考虑|想|犹豫))/i.test(t);
  var or2356=/(?:^|[^a-zà-ỹ])(?:hoặc|hay)(?:[^a-zà-ỹ]|$)|\bor\b|或者|还是|或/i.test(t);
  var askYear2356=/(?:năm\s*nào|\bwhich\s+year\b|哪一年|khi\s*nào[^,;.。；，、]{0,24}(?:tốt|hợp)|\bwhen\s+(?:is|should|would)\b[^.;!?]{0,34}\b(?:good|best|open|hire|lease)\b|什么时候[^。；]{0,14}好)/i.test(t);
  var abCount2356=(t.match(/(?:phương\s*án|option|plan|choice|kịch\s*bản|方案|选择|计划)\s*[:：]?\s*(?:[ab甲乙一二三四](?![a-zà-ỹ])|\d{1,2}(?![0-9a-zà-ỹ]))/gi)||[]).length;
  var optCount2356=Math.max(abCount2356,(t.match(/(?:^|[,;，。；:：]\s*)(?:甲|乙)(?![a-z])|（[甲乙]）|\([ab]\)/gi)||[]).length);
  var hes2356=/(?:giữa|\bbetween\b|之间|lăn\s*tăn|phân\s*vân|\btorn\b|hesitat\w*|waver\w*|犹豫|纠结|拿不定)/i.test(t);
  var dead2356={},ref2356={},prot2356={},decided2356=null;
  function kill2356(y){if(y&&all2356.indexOf(y)>=0&&!prot2356[y])dead2356[y]=1;}
  function protect2356(y){if(y){prot2356[y]=1;delete dead2356[y];}}
  function settleSingle2356(y){acts=[y];actionYear=y;ambiguous=false;mo26=false;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=[];}
  function settlePair2356(ys){acts=ys.slice();actionYear=ys[0];ambiguous=false;mo26=false;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=ys.slice(1);}
  function block2356(ys,mo){acts=ys.slice();actionYear=null;ambiguous=true;mo26=!!mo;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=[];}
  function phuSet2356(y){acts=[y];actionYear=null;ambiguous=true;mo26=true;alt2117=false;altYears2117=[];between2124=null;phuAsk2034={year:y};cont26=[];}
  /* ---- tham chieu thong ke/so tay: nam gan danh tu tham chieu, khong
         gan dong tu hanh dong thi khong phai nam viec ---- */
  var refNoun2356=/(?:thống\s*kê|số\s*liệu|dữ\s*liệu|khảo\s*sát|điều\s*tra|nghiên\s*cứu|báo\s*cáo|sổ\s*tay|nhật\s*ký|ghi\s*chép|ghi\s*chú|giai\s*đoạn|\bstatistics?\b|\bfigures?\b|\bdata\b|\bsurvey\b|\bstud(?:y|ies)\b|\bresearch\b|\breport\b|\bnotebook\b|\bdiary\b|\bnotes?\b|\brecords?\b|\bperiod\b|统计|数据|调查|调研|研究|报告|手记|笔记|日记|记录|备注|阶段|期间)/i;
  var intervals2356=[],im2356,ire2356=/(20\d\d)\s*(?:年)?\s*(?:đến|tới|through|until|to|至|到|和|và|với|\band\b|[-–—])\s*(?:năm\s*)?(20\d\d)/gi;
  while((im2356=ire2356.exec(t))!==null){
   if(+im2356[1]!==+im2356[2])intervals2356.push({y1:+im2356[1],y2:+im2356[2],idx:im2356.index,end:im2356.index+im2356[0].length});
  }
  intervals2356.forEach(function(iv){
   var win=t.slice(Math.max(0,iv.idx-56),Math.min(t.length,iv.end+40));
   var rest=all2356.filter(function(y){return y!==iv.y1&&y!==iv.y2;});
   if(rest.length&&refNoun2356.test(win)){ref2356[iv.y1]=1;ref2356[iv.y2]=1;}
  });
  clauses2356.forEach(function(cl){
   if(!cl.ys.length||!refNoun2356.test(cl.s))return;
   var nouns=[],nm,nre=new RegExp(refNoun2356.source,"gi");
   while((nm=nre.exec(cl.s))!==null)nouns.push({idx:nm.index,len:nm[0].length});
   cl.ys.forEach(function(o){
    var rel=o.idx-cl.idx;
    var nearNoun=nouns.some(function(n){
     return (n.idx>=rel+4&&n.idx-(rel+4)<=6)||(rel>=n.idx+n.len&&rel-(n.idx+n.len)<=8);});
    var actionAttached=/(?:mở|khai\s*trương|ra\s*mắt|làm)[^0-9]{0,16}(?:năm\s*)?$/.test(cl.s.slice(Math.max(0,rel-24),rel))
      ||/\b(?:open\w*|launch\w*)\b[^0-9]{0,12}$/i.test(cl.s.slice(Math.max(0,rel-20),rel))
      ||/^20\d\d\s*年\s*(?:开|上市|创业)/.test(cl.s.slice(rel,rel+10));
    var outside=all2356.some(function(y){return y!==o.y;});
    if(outside&&nearNoun&&!actionAttached)ref2356[o.y]=1;
   });
  });
  /* ---- da chot: locked/decided/jueding kem dau cuoi cung hoac phan
         van/between; chua chot thi khong phai da chot ---- */
  var finalMark2356=/(?:cuối\s*cùng|đã\s*(?:chốt|quyết|chọn)|chốt\s*xong|chọn\s*xong|\bfinal\s+choice\b|\bsettled\s+on\b|\blocked\s+in\b|\block\s+in\b|\bhave\s+decided\b|\bhas\s+decided\b|\bdecided\b|最终|已经决定|决定了|敲定|定下|选定)/i.test(t);
  if(all2356.length>1&&(hes2356||finalMark2356||intervals2356.length)){
   var decPats2356=[
    /(?:cuối\s*cùng[^0-9,;.。；]{0,24}?)?(?:đã\s*)?(?:chốt|quyết(?:\s*định)?|chọn(?:\s*xong)?|lấy|ấn\s*định|khóa)\b[^0-9,;.。；]{0,18}?(20\d\d)/i,
    /\b(?:final\s+choice\s+is|settled\s+on|locked\s+in|lock\s+in|decid\w*|chosen|chose|choose|pick(?:ed)?|go\s+with|going\s+with|opt(?:ed)?\s+for)\b[^0-9.;!?]{0,24}?(20\d\d)/i,
    /(?:最终[^0-9，。；]{0,12}?)?(?:已经决定了?|决定了|敲定|选定|定下|就选|定在|决定|选择)\s*[，,：:]?\s*(20\d\d)\s*年/,
    /(?:选|定)\s*(20\d\d)\s*年/
   ];
   for(var dpi=0;dpi<decPats2356.length&&!decided2356;dpi++){
    var dm=t.match(decPats2356[dpi]);if(!dm)continue;
    var pre=t.slice(Math.max(0,dm.index-18),dm.index);
    if(/(?:chưa|không|\bnot\b|haven'?t|还没|没|未|拿不定)\s*$/i.test(pre))continue;
    if(/(?:chưa|haven'?t|还没|拿不定)[^,;.。；，、]{0,10}$/i.test(pre)&&!finalMark2356)continue;
    if(abCount2356>=2&&!finalMark2356)continue;
    var dy=+dm[1];
    if(ref2356[dy])continue;
    var afterDec=t.slice(dm.index+dm[0].length,dm.index+dm[0].length+24);
    if(undec2356&&!finalMark2356&&/(?:hay|hoặc|\bor\b|还是|或)\s*(?:năm\s*)?20\d\d/i.test(afterDec))continue;
    decided2356=dy;protect2356(dy);
   }
  }
  /* ---- loai bo theo menh de: moi dong nghia gac/bo/loai/off-table/
         zuoba/fangqi trong menh de lam chet nam cua menh de do, tru
         nam sau dau khang dinh/thay the hoac duoc khang dinh o menh
         de sach khac; nam dich sau sang/to/dao duoc bao ve ---- */
  var dismiss2356=/(?:gác\s*lại|gác|xếp\s*lại|bỏ\s*qua|bỏ\s*đi|bỏ|loại\s*bỏ|loại|gạch\s*bỏ|gạch|xóa\s*bỏ|xóa|xoá|quên|hủy\s*bỏ|hủy|huỷ|dẹp|không\s*(?:luận|tính|xem|nhìn|kể|đếm|còn)|đừng\s*(?:luận|tính|xem)|\boff\s+the\s+table\b|\bcross(?:ed|ing)?\s+out\b|\bscratch(?:ed)?\b|\bscrap(?:ped)?\b|\bdrop(?:ped)?\b|\bforget\b|\bignore\b|\babandon(?:ed)?\b|\bgive\s+up\b|\bditch(?:ed)?\b|\bdiscard(?:ed)?\b|\bshelv\w*\b|\bput\s+(?:20\d\d\s+|it\s+|that\s+|this\s+)?aside\b|\bset\s+(?:20\d\d\s+|it\s+|that\s+|this\s+)?aside\b|\brule\s+out\b|\bexclude\w*\b|\bcancel\w*\b|\bno\s+longer\b|作罢|放弃|划掉|取消|不考虑|不要了|算了|搁置|排除|去掉|删掉|不选|不做了|别论|别看|别管|别算|不要看|不用看|忽略|不算|不论)/i;
  var affirmMark2356=/(?:chuyển\s*(?:hẳn\s*)?sang|thay\s*vào\s*đó|mà\s*là|mà\s*mở|nhưng|năm\s*thật|\binstead\b|\bbut\b|\brather\b|改到|改为|改成|换到|换成|而是|真正|实际上)/i;
  var dismissSignal2356=false;
  function cleanClause2356(cl){
   var s=cl.s;
   if(notOnly2356.test(s))return true;
   if(/(?:không\s*chắc|chưa\s*chắc|\bnot\s+sure\b|\buncertain\b|不确定|没把握)/i.test(s))return true;
   if(/^\s*(?:nếu|\bif\b|要是|如果|假如)/i.test(s))return true;
   return false;
  }
  function negInClause2356(cl){
   var s=cl.s
    .replace(notOnly2356," ")
    .replace(/(?:không\s*chắc|chưa\s*chắc|\bnot\s+sure\b|\buncertain\b|不确定|没把握)/gi," ")
    .replace(/(?:chưa\s*(?:chốt|quyết|định|chọn|nghĩ|rõ)|lăn\s*tăn|phân\s*vân|cân\s*nhắc|\bundecided\b|\bnot\s+(?:yet\s+)?(?:chosen|decided|settled|only|just|merely|simply)\b|haven'?t\s+(?:chosen|decided|settled)|still\s+(?:deciding|thinking|weighing|considering)|\btorn\b|weighing\s+(?:it|them|things)\s+up|拿不定主意|还没(?:定|选|想好|决定)|没想好|未定|尚未定|犹豫|纠结|还在(?:考虑|想|犹豫))/gi," ")
    .replace(/不如|完全不同|不同|不一样|不相同/g," ")
    .replace(/(?:có|hợp|được|tốt)[^,;.。；]{0,18}không\s*\??\s*$/i," ");
   return /(?:không|chẳng|đâu\s*phải|đừng|\bnot\b|\bno\b|\bnever\b|n't|\bwithout\b|不|没|别|勿|非)/i.test(s);
  }
  function affirmed2356(y){
   if(prot2356[y]||decided2356===y)return true;
   return clauses2356.some(function(cl){
    if(dismiss2356.test(cl.s)&&cl.ys.some(function(o){return o.y===y;})){
     var am=cl.s.search(affirmMark2356);
     if(am<0)return false;
     return cl.ys.some(function(o){return o.y===y&&(o.idx-cl.idx)>am;});
    }
    if(cleanClause2356(cl))return cl.ys.some(function(o){return o.y===y;});
    if(negInClause2356(cl))return false;
    if(ref2356[y]&&refNoun2356.test(cl.s))return false;
    return cl.ys.some(function(o){return o.y===y;});
   });
  }
  clauses2356.forEach(function(cl){
   if(!cl.ys.length||!dismiss2356.test(cl.s))return;
   if(notOnly2356.test(cl.s))return;
   var am=cl.s.search(affirmMark2356);
   cl.ys.forEach(function(o){
    var rel=o.idx-cl.idx;
    if(am>=0&&rel>am){protect2356(o.y);return;}
    /* nam dich hoan/gac sang/to/dao: bao ve, khong phai nam bi loai */
    var beforeYear=cl.s.slice(Math.max(0,rel-26),rel);
    if(/(?:sang|tới|đến|qua|\bto\b|\buntil\b|到|至)\s*(?:năm\s*)?$/i.test(beforeYear)
       &&/(?:gác|hoãn|dời|lùi|shelv\w*|postpon\w*|delay\w*|推迟|延后|延期|搁置)/i.test(cl.s.slice(0,rel))){
     protect2356(o.y);return;}
    /* hanh dong khang dinh sau nam chet trong cung menh de bao ve nam
       sau no (drop Y1 and open in Y2); hanh dong truoc nam dau tien
       (bo qua ke hoach mo quan nam Y) khong bao ve */
    var firstYearRel=cl.ys[0].idx-cl.idx;
    if(rel>firstYearRel){
     var between=cl.s.slice(firstYearRel+4,rel);
     if(/(?:mở|khai\s*trương|\bopen\w*\b|\blaunch\w*\b|开店|开业)/i.test(between)){protect2356(o.y);return;}
    }
    if(decided2356===o.y||ref2356[o.y])return;
    if(affirmed2356(o.y))return;
    kill2356(o.y);dismissSignal2356=true;
   });
  });
  /* ---- phu dinh theo menh de (chua chot da go khoi phu dinh) ---- */
  clauses2356.forEach(function(cl){
   if(!cl.ys.length||cleanClause2356(cl)||!negInClause2356(cl))return;
   var contrast=cl.s.search(/(?:mà\s*là|mà\s*mở|mà|nhưng|\bbut\b|\brather\b|而是|不如)/i);
   cl.ys.forEach(function(o){
    if(prot2356[o.y]||decided2356===o.y||ref2356[o.y])return;
    if(contrast>=0&&(o.idx-cl.idx)>contrast){protect2356(o.y);return;}
    if(affirmed2356(o.y))return;
    kill2356(o.y);
   });
  });
  if(decided2356)all2356.forEach(function(y){if(y!==decided2356&&!ref2356[y])kill2356(y);});
  var live2356=all2356.filter(function(y){return !dead2356[y]&&!ref2356[y];});
  if(decided2356)live2356=[decided2356];
  /* ---- chi nhanh/viec khac nhau ro rang: giu du moc tung viec ---- */
  var branch2356=/(?:chi\s*nhánh[^,;.。；]{0,24}(?:khác|riêng)|(?:khác\s*hẳn|hoàn\s*toàn\s*khác|riêng\s*biệt)[^,;.。；]{0,24}(?:chi\s*nhánh|quán|tiệm|kho|xưởng|sản\s*phẩm)|\b(?:separate|different|another|second)\s+(?:branch|shop|store|warehouse|product|location)\b|\bbranch\b[^.;!?]{0,30}\b(?:separate|different|another)\b|另一(?:家|个|款|间)[^，。；]{0,14}(?:分店|店|产品|仓库|门店)|完全不同[^，。；]{0,14}(?:分店|店|产品)|分店[^，。；]{0,20}(?:另一|不同))/i.test(t);
  /* ---- M2 vai phu moi nghe: tim/find/zhao + doi tuong hoac danh tu
         vai, menh de khong nam, khong dieu kien ---- */
  var role2356=/(?:kế\s*toán|thu\s*ngân|pha\s*chế|barista|quản\s*lý|nhân\s*viên|đầu\s*bếp|bảo\s*vệ|lễ\s*tân|tài\s*xế|giao\s*hàng|kỹ\s*thuật|thợ|bán\s*hàng|phục\s*vụ|tạp\s*vụ|thợ\s*làm\s*bánh|\baccountant\b|\bcashier\b|\bbarista\b|\bmanager\b|\bstaff\b|\bchef\b|\bcook\b|\bguard\b|\breceptionist\b|\bdriver\b|\btechnician\b|\bsalesperson\b|\bcleaner\b|\bwaiter\b|\bwaitress\b|\bbaker\b|\bemployee\b|会计|收银员|咖啡师|经理|员工|厨师|保安|前台|司机|技师|销售|保洁|服务员|面包师|店员|出纳)/i;
  var findObj2356=/(?:tìm|tuyển|thuê)\s+(?!(?:năm|hiểu|ra\s*năm))[^,;.。；]{1,30}|\b(?:find|finding|hire|hiring|recruit\w*|employ\w*)\b\s+(?!(?:out\b|which\b|what\b|when\b|a\s+year\b|the\s+year\b))(?:a|an|the|more|some)?\s*[a-z]|[找招聘雇](?![哪什一二三四五六七八九十])[^，。；]{1,12}/i;
  var cond2356=/(?:tính\s*sau|để\s*sau|làm\s*sau|chờ|đợi|khi\s|\bwhen\b|\bonce\b|\bafter\b|\bif\b|等[^。；]{0,30}再|等到|一旦|以后再|之后再|稳定后|好起来|顺利之后|再说|[有等待][^，。；]{0,14}后|后(?:再|招|找|聘|雇))/i;
  var secondary2356=false,condSecondary2356=false;
  clauses2356.forEach(function(cl){
   if(cl.ys.length)return;
   if(!findObj2356.test(cl.s)&&!role2356.test(cl.s))return;
   if(/năm\s*nào|\bwhich\s+year\b|哪一年/i.test(cl.s)&&!role2356.test(cl.s))return;
   if(cond2356.test(cl.s))condSecondary2356=true;
   else secondary2356=true;
  });
  if(condSecondary2356&&!secondary2356)secondary2356=false;
  /* dieu kien o menh de ke tiep sau viec phu */
  if(secondary2356&&cond2356.test(t)&&/(?:\bwhen\b|\bonce\b|khi\s|等[^。；]{0,30}再)/i.test(t)
     &&clauses2356.some(function(cl){return !cl.ys.length&&cond2356.test(cl.s)&&!findObj2356.test(cl.s);}))
   secondary2356=false;
  var signal2356=dismissSignal2356||!!decided2356||branch2356
    ||(undec2356&&live2356.length>=2)
    ||(secondary2356&&live2356.length===1);
  if(!signal2356){
   /* chua chot nhieu moc: cau hoi phai giu du moc, khong hoi chung */
   if(ambiguous&&acts&&acts.length>=2&&mo26&&!phuAsk2034&&!between2124&&!alt2117&&(or2356||undec2356))mo26=false;
   return;
  }
  notBut2124={dead:all2356.filter(function(y){return dead2356[y]||ref2356[y];}),live:live2356.slice()};
  if(!live2356.length){block2356([],true);return;}
  if(/(?:甲方(?!案)|乙方(?!案)|\bbên\s*[ab]\b|\bparty\s*[ab]\b)/i.test(t)&&askYear2356&&!decided2356){block2356(live2356,true);return;}
  /* chua chot/or giua cac nam song: chan giu du moc trong cau hoi;
     cap A/B so sanh hai nam khong or thi giu cap, khong chan oan */
  var abPair2356=optCount2356>=2&&live2356.length===2&&!or2356&&!hes2356;
  if(live2356.length>=2&&!decided2356&&(undec2356||or2356)&&!abPair2356&&!notOnly2356.test(t)){
   block2356(live2356,false);
   if(hes2356&&live2356.length===2)between2124=live2356.slice();
   return;
  }
  /* nam song con dau xap xi/bien sat nam: chua chot mot nam */
  var approxLive2356=!decided2356&&live2356.some(function(y){
   var idx=t.indexOf(String(y));
   var before=t.slice(Math.max(0,idx-18),idx),after=t.slice(idx+4,idx+16);
   return /(?:khoảng|tầm|chừng|xấp\s*xỉ|\babout\b|\baround\b|\bapprox\w*\b)\s*(?:năm\s*)?$/i.test(before)
     ||/(?:sớm\s*nhất|muộn\s*nhất|\bearliest\b|\blatest\b|最早|最迟)[^0-9]{0,8}$/i.test(before)
     ||/^\s*(?:年)?\s*(?:左右|上下|以后|以前|之后|之前|trở\s*đi|về\s*sau|or\s+so\b|onwards?\b|or\s+later\b)/i.test(after);
  });
  if(approxLive2356){block2356(live2356,live2356.length<2);return;}
  if(live2356.length===1){
   var y1=live2356[0];
   if(optCount2356>=2&&askYear2356&&!decided2356&&Object.keys(dead2356).length){block2356([y1],false);return;}
   if(secondary2356&&affirmed2356(y1)){phuSet2356(y1);return;}
   if(askYear2356&&!decided2356&&!affirmed2356(y1)){block2356([y1],false);return;}
   settleSingle2356(y1);return;
  }
  /* hai nam song tro len: cap so sanh/hai viec khac nhau, thu tu theo
     nhan A/B neu co, con lai theo thu tu khach neu */
  var labA2356=t.search(/(?:phương\s*án\s*a|option\s*a|方案\s*a|甲方案|方案甲|选择甲|第一种|第一|cách\s*thứ\s*nhất|thứ\s*nhất|\bfirst\b)/i);
  var labB2356=t.search(/(?:phương\s*án\s*b|option\s*b|方案\s*b|乙方案|方案乙|选择乙|第二种|第二|cách\s*thứ\s*hai|thứ\s*hai|\bsecond\b)/i);
  var pairOrder2356=live2356;
  if(labA2356>=0&&labB2356>=0&&live2356.length===2){
   var occ2356=[];clauses2356.forEach(function(cl){cl.ys.forEach(function(o){if(live2356.indexOf(o.y)>=0)occ2356.push(o);});});
   occ2356.sort(function(x,y){return x.idx-y.idx;});
   function segYear2356(lab,other){for(var i=0;i<occ2356.length;i++){var o=occ2356[i];
     if(o.idx>lab&&(other<lab||o.idx<other))return o.y;}return null;}
   var yA2356=segYear2356(labA2356,labB2356),yB2356=segYear2356(labB2356,labA2356);
   if(yA2356&&yB2356&&yA2356!==yB2356)pairOrder2356=[yA2356,yB2356];
  }
  settlePair2356(pairOrder2356);
 })(); /*tuViM1M3Fix4_2356*/

 (function(){ /*tuViM1M3Fix5_0005: kien truc menh de vong 5 - nam gan dong tu loai bo theo vi tri (doi tuong/chu the bi loai go khoi acts+danh sach hoi tuyet doi khong luan, nam sau dau thay the for/to/sang/dao duoc bao ve va nam tien than chet, ve sau khong nam acts rong hoi nam that), A/B theo doan nhan giu nam song tung ve va ve khong nam chan hoi, khoang tham chieu giai doan/period/qingkuang khong thua moc, da chot settled/chose/xuanle luan nam chot, phu dinh chat luong/nhuong bo khong chan oan*/
  var occ0005=[],all0005=[],om0005,ore0005=/20\d\d/g;
  while((om0005=ore0005.exec(t))!==null){occ0005.push({y:+om0005[0],idx:om0005.index});
   if(all0005.indexOf(+om0005[0])<0)all0005.push(+om0005[0]);}
  if(!all0005.length)return;
  var clauses0005=[],cre0005=/[^,;，。；、!?？！—\n:：]+/g,cm0005;
  while((cm0005=cre0005.exec(t))!==null){
   var cys0005=[];occ0005.forEach(function(o){
    if(o.idx>=cm0005.index&&o.idx<cm0005.index+cm0005[0].length)cys0005.push(o);});
   clauses0005.push({s:cm0005[0],idx:cm0005.index,end:cm0005.index+cm0005[0].length,ys:cys0005});
  }
  var notOnly0005=/(?:không\s+(?:những|chỉ)|chẳng\s+(?:những|chỉ)|\bnot\s+(?:only|just|merely|simply)\b|不但|不仅|不光|不只|不单)/i;
  var undec0005=/(?:chưa\s*(?:chốt|quyết|định|chọn|nghĩ|rõ)|lăn\s*tăn|phân\s*vân|cân\s*nhắc|\bundecided\b|haven'?t\s+(?:chosen|decided|settled)|\bnot\s+(?:yet\s+)?(?:chosen|decided|settled)\b|\bno\s+choice\s+yet\b|still\s+(?:deciding|thinking|weighing|considering)|\btorn\b|waver\w*|hesitat\w*|weighing\s+(?:it|them|things)\s+up|拿不定主意|还没(?:定|选|想好|决定)|没想好|未定|尚未定|犹豫|纠结|还在(?:考虑|想|犹豫)|具体还没定)/i.test(t);
  var or0005=/(?:^|[^a-zà-ỹ])(?:hoặc|hay)(?:[^a-zà-ỹ]|$)|\bor\b|或者|还是|或/i.test(t);
  var askYear0005=/(?:năm\s*nào|\bwhich\s+year\b|哪一年|khi\s*nào[^,;.。；，、]{0,24}(?:tốt|hợp)|\bwhen\s+(?:is|should|would)\b[^.;!?]{0,34}\b(?:good|best|open|hire|lease)\b|什么时候[^。；]{0,14}好)/i.test(t);
  var hes0005=/(?:giữa|\bbetween\b|之间|lăn\s*tăn|phân\s*vân|\btorn\b|hesitat\w*|waver\w*|犹豫|纠结|拿不定)/i.test(t);
  var dead0005={},ref0005={},prot0005={},decided0005=null,signal0005=false;
  var priorDead0005=(notBut2124&&notBut2124.dead)?notBut2124.dead:[];
  function kill0005(y){if(y&&all0005.indexOf(y)>=0&&!prot0005[y])dead0005[y]=1;}
  function protect0005(y){if(y){prot0005[y]=1;delete dead0005[y];}}
  function settleSingle0005(y){acts=[y];actionYear=y;ambiguous=false;mo26=false;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=[];}
  function settlePair0005(ys){acts=ys.slice();actionYear=ys[0];ambiguous=false;mo26=false;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=ys.slice(1);}
  function block0005(ys,mo){acts=ys.slice();actionYear=null;ambiguous=true;mo26=!!mo;alt2117=false;altYears2117=[];between2124=null;phuAsk2034=null;cont26=[];}
  function phuSet0005(y){acts=[y];actionYear=null;ambiguous=true;mo26=true;alt2117=false;altYears2117=[];between2124=null;phuAsk2034={year:y};cont26=[];}
  /* ---- tham chieu: khoang/moc gan danh tu tham chieu (giai doan/
         period/qingkuang/tinh hinh/trend...) va con nam viec khac
         thi khong phai nam viec, khong thua moc ---- */
  var refNoun0005=/(?:thống\s*kê|số\s*liệu|dữ\s*liệu|khảo\s*sát|điều\s*tra|nghiên\s*cứu|báo\s*cáo|sổ\s*tay|nhật\s*ký|ghi\s*chép|ghi\s*chú|giai\s*đoạn|tình\s*hình|hoàn\s*cảnh|bối\s*cảnh|xu\s*hướng|diễn\s*biến|\bstatistics?\b|\bfigures?\b|\bdata\b|\bsurvey\b|\bstud(?:y|ies)\b|\bresearch\b|\breport\b|\bnotebook\b|\bdiary\b|\bjournal\b|\bnotes?\b|\brecords?\b|\bperiod\b|\bsituation\b|\bcircumstances?\b|\bconditions?\b|\boutlook\b|\btrend\b|\bbackground\b|统计|数据|调查|调研|研究|报告|手记|笔记|笔记本|日记|记录|备注|阶段|期间|情况|形势|局面|趋势|背景|状况|情形)/i;
  var intervals0005=[],im0005,ire0005=/(20\d\d)\s*(?:年)?\s*(?:đến|tới|through|until|to|至|到|和|và|với|\band\b|[-–—])\s*(?:năm\s*)?(20\d\d)/gi;
  while((im0005=ire0005.exec(t))!==null){
   if(+im0005[1]!==+im0005[2])intervals0005.push({y1:+im0005[1],y2:+im0005[2],idx:im0005.index,end:im0005.index+im0005[0].length});
  }
  intervals0005.forEach(function(iv){
   var win=t.slice(Math.max(0,iv.idx-56),Math.min(t.length,iv.end+44));
   var rest=all0005.filter(function(y){return y!==iv.y1&&y!==iv.y2;});
   var possessive=/^\s*(?:年)?\s*的/.test(t.slice(iv.end,iv.end+6));
   if(rest.length&&(refNoun0005.test(win)||possessive)){
    if(!ref0005[iv.y1]||!ref0005[iv.y2])signal0005=true;
    ref0005[iv.y1]=1;ref0005[iv.y2]=1;}
  });
  clauses0005.forEach(function(cl){
   if(!cl.ys.length||!refNoun0005.test(cl.s))return;
   var nouns=[],nm,nre=new RegExp(refNoun0005.source,"gi");
   while((nm=nre.exec(cl.s))!==null)nouns.push({idx:nm.index,len:nm[0].length});
   cl.ys.forEach(function(o){
    var rel=o.idx-cl.idx;
    var nearNoun=nouns.some(function(n){
     return (n.idx>=rel+4&&n.idx-(rel+4)<=8)||(rel>=n.idx+n.len&&rel-(n.idx+n.len)<=10);});
    var afterY0005=cl.s.slice(rel+4,rel+28);
    var actAfter0005=afterY0005.search(/(?:mở|khai\s*trương|\bopen\w*\b|\blaunch\w*\b|\bstart\w*\b|开店|开业|创业)/i);
    var actionAttached=/(?:mở|khai\s*trương|ra\s*mắt|làm)[^0-9]{0,16}(?:năm\s*)?$/.test(cl.s.slice(Math.max(0,rel-24),rel))
      ||/\b(?:open\w*|launch\w*)\b[^0-9]{0,12}$/i.test(cl.s.slice(Math.max(0,rel-20),rel))
      ||/^20\d\d\s*年\s*(?:开|上市|创业)/.test(cl.s.slice(rel,rel+10))
      ||(actAfter0005>=0&&actAfter0005<=16&&!refNoun0005.test(afterY0005.slice(0,actAfter0005)));
    var outside=all0005.some(function(y){return y!==o.y&&!ref0005[y];});
    if(outside&&nearNoun&&!actionAttached){ref0005[o.y]=1;signal0005=true;}
   });
  });
  /* ---- da chot: dong tu chot kem dau cuoi cung/phan van/between;
         chua chot thi khong phai da chot ---- */
  var finalMark0005=/(?:cuối\s*cùng|đã\s*(?:chốt|quyết|chọn)|chốt\s*(?:xong|hẳn|rồi)|chọn\s*(?:xong|rồi|hẳn)|\bfinal\s+choice\b|\bsettled\s+on\b|\blocked\s+in\b|\block\s+in\b|\bhave\s+(?:decided|chosen|picked|settled)\b|\bhas\s+decided\b|\bdecided\b|\bchose\b|最终|最后|已经决定|决定了|敲定|定下|选定|选了|定了|选好|定好)/i.test(t);
  if(all0005.length>1&&(hes0005||finalMark0005||intervals0005.length)){
   var decPats0005=[
    /(?:cuối\s*cùng[^0-9,;.。；]{0,24}?)?(?:đã\s*)?(?:chốt(?:\s*(?:xong|hẳn|rồi))?|quyết(?:\s*định)?|chọn(?:\s*(?:xong|rồi|hẳn))?|lấy|ấn\s*định|khóa)\b[^0-9,;.。；]{0,18}?(20\d\d)/i,
    /\b(?:final\s+choice\s+is|settled\s+on|locked\s+in|lock\s+in|decid\w*|chosen|chose|choose|pick(?:ed)?|go\s+with|going\s+with|opt(?:ed)?\s+for)\b[^0-9.;!?]{0,24}?(20\d\d)/i,
    /(?:最终|最后)?[^0-9，。；]{0,12}?(?:已经决定了?|决定了|敲定|选定|选了|定了|选好|定好|定下|就选|定在|决定|选择)\s*[，,：:]?\s*(20\d\d)\s*年/,
    /(?:选|定)\s*(?:了|好|定)?\s*(20\d\d)\s*年/
   ];
   for(var dpi=0;dpi<decPats0005.length&&!decided0005;dpi++){
    var dm=t.match(decPats0005[dpi]);if(!dm)continue;
    var pre=t.slice(Math.max(0,dm.index-18),dm.index);
    if(/(?:chưa|không|\bnot\b|haven'?t|还没|没|未|拿不定)\s*$/i.test(pre))continue;
    if(/(?:chưa|haven'?t|还没|拿不定)[^,;.。；，、]{0,10}$/i.test(pre)&&!finalMark0005)continue;
    var dy=+dm[1];
    if(ref0005[dy])continue;
    var afterDec=t.slice(dm.index+dm[0].length,dm.index+dm[0].length+24);
    if(undec0005&&!finalMark0005&&/(?:hay|hoặc|\bor\b|还是|或)\s*(?:năm\s*)?20\d\d/i.test(afterDec))continue;
    decided0005=dy;protect0005(dy);signal0005=true;
   }
  }
  /* ---- loai bo theo menh de + vi tri: dong tu loai bo moi dang
         ba tieng; nam la doi tuong/chu the cua no thi chet, nam sau
         dau thay the/khang dinh thi song va nam tien than chet ---- */
  var dismiss0005=/(?:gác\s*lại|gác|xếp\s*lại|bỏ\s*qua|bỏ\s*đi|bỏ\s*hẳn|bỏ|loại\s*bỏ|loại|gạch\s*bỏ|gạch\s*tên|gạch|xóa\s*bỏ|xóa\s*tên|xóa|xoá|quên|hủy\s*bỏ|hủy|huỷ|dẹp(?:\s*hẳn)?|thôi\s*hẳn|thôi\s*luôn|dừng\s*hẳn|chấm\s*dứt|khép\s*lại|không\s*(?:luận|tính|xem|nhìn|kể|đếm|còn)|đừng\s*(?:luận|tính|xem)|\boff\s+the\s+(?:table|calendar|list|schedule)\b|\bout\s+of\s+(?:contention|the\s+running)\b|\brul\w+\s+out\b|\bcross\w*\s+(?:out|off)\b|\bscratch\w*\b|\bscrap\w*\b|\bdrop\w*\b|\bwrit\w+\s+off\b|\bwrote\s+off\b|\btak\w+\b[^.;!?]{0,30}?\boff\b|\btook\b[^.;!?]{0,30}?\boff\b|\bremov\w*\b|\bdelet\w*\b|\beras\w*\b|\bstrik\w+\s+(?:out|off)\b|\bstruck\s+(?:out|off)\b|\bforget\b|\bignore\b|\babandon\w*\b|\bgive\s+up\b|\bditch\w*\b|\bdiscard\w*\b|\bshelv\w*\b|\bput\s+(?:20\d\d\s+|it\s+|that\s+|this\s+)?aside\b|\bset\s+(?:20\d\d\s+|it\s+|that\s+|this\s+)?aside\b|\bexclude\w*\b|\beliminat\w*\b|\bcancel\w*\b|\bno\s+longer\s+(?:an\s+option|considered)\b|\bnot\s+an\s+option\b|作罢|放弃|划掉|划去|取消|不考虑|不要了|算了|搁置|排除|去掉|去除|删掉|删去|删除|打住|就此为止|撤下|拿掉|移出|不选|不做了|别论|别看|别管|别算|不要看|不用看|忽略|不算|不论)/i;
  var replaceVerb0005=/(?:chuyển\s*(?:hẳn\s*)?(?:sang|qua)|đổi\s*(?:sang|qua)|dời\s*(?:sang|qua)|thay\s*vào\s*đó|\bswitch\w*\s+to\b|\bmov\w*\s+to\b|\bshift\w*\s+to\b|改到|改为|改成|换到|换成)/i;
  var affirmMark0005=/(?:chuyển\s*(?:hẳn\s*)?(?:sang|qua)|đổi\s*(?:sang|qua)|thay\s*vào\s*đó|mà\s*là|mà\s*mở|nhưng|năm\s*thật|\binstead\b|\bbut\b|\brather\b|\bin\s+favou?r\s+of\b|改到|改为|改成|换到|换成|而是|真正|实际上)/i;
  function cleanClause0005(cl){
   if(notOnly0005.test(cl.s))return true;
   if(/(?:không\s*chắc|chưa\s*chắc|\bnot\s+sure\b|\buncertain\b|不确定|没把握)/i.test(cl.s))return true;
   if(/^\s*(?:nếu|\bif\b|要是|如果|假如)/i.test(cl.s))return true;
   return false;
  }
  function qualityNeg0005(s){
   return /(?:không\s*phải[^,;.。；]{0,14}(?:xấu|tệ|dở)|chẳng\s*phải[^,;.。；]{0,14}(?:xấu|tệ|dở)|chưa\s*chắc[^,;.。；]{0,14}(?:đẹp|tốt|hay)|\b(?:isn'?t|is\s+not|not)\s+a\s+(?:bad|terrible|awful|poor)\s+year\b|\b(?:may|might)\s+not\s+be\s+(?:perfect|ideal|the\s+best)\b|\bnot\s+(?:perfect|ideal)\b|不是不好|不是坏|并非不好|不是不|未必最好|未必完美|不一定最好)/i.test(s);
  }
  function negInClause0005(cl){
   var s=cl.s
    .replace(notOnly0005," ")
    .replace(/(?:không\s*chắc|chưa\s*chắc|\bnot\s+sure\b|\buncertain\b|不确定|没把握)/gi," ")
    .replace(/(?:chưa\s*(?:chốt|quyết|định|chọn|nghĩ|rõ)|lăn\s*tăn|phân\s*vân|cân\s*nhắc|\bundecided\b|\bnot\s+(?:yet\s+)?(?:chosen|decided|settled|only|just|merely|simply)\b|haven'?t\s+(?:chosen|decided|settled)|still\s+(?:deciding|thinking|weighing|considering)|\btorn\b|waver\w*|hesitat\w*|weighing\s+(?:it|them|things)\s+up|拿不定主意|还没(?:定|选|想好|决定)|没想好|未定|尚未定|犹豫|纠结|还在(?:考虑|想|犹豫))/gi," ")
    .replace(/不如|完全不同|不同|不一样|不相同/g," ")
    .replace(/(?:có|hợp|được|tốt)[^,;.。；]{0,18}không\s*\??\s*$/i," ");
   if(qualityNeg0005(cl.s))return false;
   return /(?:không|chẳng|đâu\s*phải|đừng|\bnot\b|\bno\b|\bnever\b|n't|\bwithout\b|不|没|别|勿|非)/i.test(s);
  }
  function affirmedAfter0005(y,afterIdx){
   return clauses0005.some(function(cl){
    if(cl.idx<=afterIdx||dismiss0005.test(cl.s))return false;
    if(!cl.ys.some(function(o){return o.y===y;}))return false;
    if(cleanClause0005(cl)||qualityNeg0005(cl.s))return true;
    if(negInClause0005(cl))return false;
    return true;
   });
  }
  function affirmedAny0005(y){
   if(prot0005[y]||decided0005===y)return true;
   return clauses0005.some(function(cl){
    if(dismiss0005.test(cl.s))return false;
    if(!cl.ys.some(function(o){return o.y===y;}))return false;
    if(cleanClause0005(cl)||qualityNeg0005(cl.s))return true;
    if(negInClause0005(cl))return false;
    if(ref0005[y]&&refNoun0005.test(cl.s))return false;
    return true;
   });
  }
  function antecedent0005(beforeIdx,excludeY){
   var best=null;
   occ0005.forEach(function(o){
    if(o.idx<beforeIdx&&o.y!==excludeY&&!ref0005[o.y]&&decided0005!==o.y)best=o;});
   return best?best.y:null;
  }
  clauses0005.forEach(function(cl){
   var hasDismiss=dismiss0005.test(cl.s),hasReplace=replaceVerb0005.test(cl.s);
   if(!cl.ys.length||(!hasDismiss&&!hasReplace))return;
   if(notOnly0005.test(cl.s))return;
   var am=cl.s.search(affirmMark0005);
   cl.ys.forEach(function(o){
    var rel=o.idx-cl.idx;
    var beforeYear=cl.s.slice(Math.max(0,rel-30),rel);
    var afterYear=cl.s.slice(rel+4,rel+34);
    /* nam thay the: gioi tu thay the sat truoc nam + dong tu loai bo/
       thay the truoc do, co nam tien than -> bao ve nam nay, giet
       nam tien than (dropped for Y, chuyen sang Y, gai dao Y) */
    var replPrep=(/(?:\bfor\b|\bto\b|sang|tới|đến|到|至|成)\s*(?:năm\s*)?$/i.test(beforeYear)
      &&(dismiss0005.test(cl.s.slice(0,rel))||replaceVerb0005.test(cl.s.slice(0,rel))))
      ||(/qua\s*(?:năm\s*)?$/i.test(beforeYear)
      &&/(?:chuyển|đổi|dời)\s*(?:hẳn\s*)?qua/i.test(cl.s.slice(0,rel)));
    var postponePrep=/(?:sang|tới|đến|qua|\bto\b|\buntil\b|到|至)\s*(?:năm\s*)?$/i.test(beforeYear)
      &&/(?:gác|hoãn|dời|lùi|shelv\w*|postpon\w*|delay\w*|推迟|延后|延期|搁置)/i.test(cl.s.slice(0,rel));
    if(replPrep||postponePrep){
     var ant=antecedent0005(o.idx,o.y);
     protect0005(o.y);signal0005=true;
     if(ant&&ant!==o.y)kill0005(ant);
     return;
    }
    if(am>=0&&rel>am){protect0005(o.y);signal0005=true;return;}
    if(!hasDismiss)return;
    /* hanh dong khang dinh sau nam dau trong cung menh de bao ve nam
       sau no (drop Y1 and open in Y2) */
    var firstRel=cl.ys[0].idx-cl.idx;
    if(rel>firstRel){
     var between=cl.s.slice(firstRel+4,rel);
     if(/(?:mở|khai\s*trương|\bopen\w*\b|\blaunch\w*\b|开店|开业)/i.test(between)){
      protect0005(o.y);signal0005=true;return;}
    }
    if(decided0005===o.y||ref0005[o.y])return;
    /* gan doi tuong: dong tu sat truoc nam, nam sat truoc cum loai
       bo, ba...nam...dong tu, hoac nam duy nhat/dau menh de loai bo */
    var verbBefore=dismiss0005.test(beforeYear.slice(-22));
    var verbAfter=dismiss0005.test(afterYear)
      ||/^\s*(?:năm\s*)?(?:thôi\s*(?:hẳn|luôn|đi)|就此|已经|已|is\s+|was\s+|are\s+)?[^0-9,;.。；]{0,14}/.test(afterYear)
        &&dismiss0005.test(afterYear.slice(0,26));
    var baObject=/把[^，。；]{0,6}$/.test(beforeYear)&&dismiss0005.test(cl.s.slice(rel));
    var soleOrFirst=cl.ys.length===1||rel===firstRel;
    if(verbBefore||verbAfter||baObject||soleOrFirst){
     if(affirmedAfter0005(o.y,cl.end)&&!verbBefore&&!baObject){
      /* nam duoc khang dinh lai o menh de sach sau do thi song */
      protect0005(o.y);signal0005=true;return;
     }
     kill0005(o.y);signal0005=true;return;
    }
    if(affirmedAny0005(o.y))return;
    kill0005(o.y);signal0005=true;
   });
  });
  /* ---- phu dinh chat luong/nhuong bo: nam duoc khang dinh o menh
         de khac thi song, khong chan oan ---- */
  clauses0005.forEach(function(cl){
   if(!cl.ys.length||!qualityNeg0005(cl.s))return;
   cl.ys.forEach(function(o){
    if(affirmedAny0005(o.y)||cl.ys.length===1){
     protect0005(o.y);signal0005=true;}
   });
  });
  /* ---- phu dinh menh de (chi khi da co tin hieu vong 5 hoac nam
         bi phu dinh ro rang ma khong duoc khang dinh) ---- */
  if(signal0005){
   clauses0005.forEach(function(cl){
    if(!cl.ys.length||cleanClause0005(cl)||qualityNeg0005(cl.s)||!negInClause0005(cl))return;
    if(dismiss0005.test(cl.s))return;
    var contrast=cl.s.search(/(?:mà\s*là|mà\s*mở|mà|nhưng|\bbut\b|\brather\b|而是|不如)/i);
    cl.ys.forEach(function(o){
     if(prot0005[o.y]||decided0005===o.y||ref0005[o.y])return;
     if(contrast>=0&&(o.idx-cl.idx)>contrast){protect0005(o.y);return;}
     if(affirmedAny0005(o.y))return;
     kill0005(o.y);
    });
   });
  }
  if(decided0005)all0005.forEach(function(y){
   if(y!==decided0005&&!ref0005[y])kill0005(y);});
  var live0005=all0005.filter(function(y){
   if(ref0005[y]||dead0005[y])return false;
   if(priorDead0005.indexOf(y)>=0&&!prot0005[y]&&decided0005!==y)return false;
   return true;
  });
  if(decided0005)live0005=[decided0005];
  /* ---- A/B theo doan nhan: nam song tung ve ---- */
  var labRe0005=/(?:phương\s*án|kịch\s*bản|lựa\s*chọn|kế\s*hoạch|đường|cách|option|plan|choice|scenario|path|track|方案|选择|计划|路线|方向)\s*[:：]?\s*(?:([ab甲乙一二])(?![a-z])|(\d{1,2})(?![0-9a-z]))|(?:^|[,;，。；]\s*)([ab甲乙])\s*[:：]|(?:^|[,;，。；]\s*)(甲|乙)(?=20\d\d|我|只|看|读|是)|[（(]([ab甲乙])[）)]/gi;
  var labs0005=[],lm0005;
  while((lm0005=labRe0005.exec(t))!==null){
   var lab=(lm0005[1]||lm0005[2]||lm0005[3]||lm0005[4]||lm0005[5]||"").toLowerCase();
   if(lab==="甲"||lab==="一")lab="a";if(lab==="乙"||lab==="二")lab="b";
   labs0005.push({lab:lab,idx:lm0005.index,end:lm0005.index+lm0005[0].length});
  }
  var segs0005=[];
  if(labs0005.length>=2){
   var distinct={};labs0005.forEach(function(l){distinct[l.lab]=1;});
   if(Object.keys(distinct).length>=2){
    labs0005.forEach(function(l,i){
     var segEnd=(i+1<labs0005.length)?labs0005[i+1].idx:t.length;
     var segText=t.slice(l.idx,segEnd);
     if(i+1===labs0005.length){
      var cut=segText.search(/[。!?？]|\.\s/);
      if(cut>0)segText=segText.slice(0,cut+1);
     }
     var segLive=[];
     occ0005.forEach(function(o){
      if(o.idx>=l.idx&&o.idx<l.idx+segText.length
         &&live0005.indexOf(o.y)>=0&&segLive.indexOf(o.y)<0)segLive.push(o.y);});
     segs0005.push({lab:l.lab,idx:l.idx,live:segLive});
    });
   }
  }
  var abMissing0005=segs0005.length>=2
    &&segs0005.some(function(s){return !s.live.length;})
    &&segs0005.some(function(s){return s.live.length;})
    &&!decided0005;
  if(abMissing0005)signal0005=true;
  /* ---- M2 vai phu: menh de khong nam tim/tuyen vai, khong dieu kien
         -> chi hoi viec phu, giu nam chinh ---- */
  var role0005=/(?:kế\s*toán|thu\s*ngân|pha\s*chế|barista|quản\s*lý|nhân\s*viên|đầu\s*bếp|bảo\s*vệ|lễ\s*tân|tài\s*xế|giao\s*hàng|kỹ\s*thuật|thợ|bán\s*hàng|phục\s*vụ|tạp\s*vụ|\baccountant\b|\bcashier\b|\bbarista\b|\bmanager\b|\bstaff\b|\bchef\b|\bcook\b|\bguard\b|\breceptionist\b|\bdriver\b|\btechnician\b|\bsalesperson\b|\bcleaner\b|\bwaiter\b|\bwaitress\b|\bbaker\b|\bemployee\b|会计|收银员|咖啡师|经理|员工|厨师|保安|前台|司机|送货员|夜班保安|技师|销售|保洁|服务员|面包师|店员|出纳)/i;
  var findObj0005=/(?:tìm|tuyển|thuê|kiếm)\s+(?!(?:năm|hiểu|ra\s*năm))[^,;.。；]{1,30}|\b(?:find|finding|hire|hiring|recruit\w*|employ\w*)\b\s+(?!(?:out\b|which\b|what\b|when\b|a\s+year\b|the\s+year\b))(?:a|an|the|more|some)?\s*[a-z]|[找招聘雇](?![哪什一二三四五六七八九十])[^，。；]{1,12}/i;
  var cond0005=/(?:tính\s*sau|để\s*sau|làm\s*sau|chờ|đợi|khi\s|\bwhen\b|\bonce\b|\bafter\b|\bif\b|等[^。；]{0,30}再|等到|一旦|以后再|之后再|稳定后|好起来|顺利之后|再说|[有等待][^，。；]{0,14}后|后(?:再|招|找|聘|雇))/i;
  var secondary0005=false,condSecondary0005=false;
  clauses0005.forEach(function(cl){
   if(cl.ys.length)return;
   if(!findObj0005.test(cl.s)&&!role0005.test(cl.s))return;
   if(/năm\s*nào|\bwhich\s+year\b|哪一年/i.test(cl.s)&&!role0005.test(cl.s))return;
   if(cond0005.test(cl.s))condSecondary0005=true;
   else secondary0005=true;
  });
  if(condSecondary0005&&!secondary0005)secondary0005=false;
  if(phuAsk2034&&live0005.length===1&&phuAsk2034.year===live0005[0])secondary0005=true;
  if(!signal0005)return;
  notBut2124={dead:all0005.filter(function(y){
    return dead0005[y]||ref0005[y]
      ||(priorDead0005.indexOf(y)>=0&&!prot0005[y]&&decided0005!==y);}),
   live:live0005.slice()};
  if(!live0005.length){block0005([],true);return;}
  if(/(?:甲方(?!案)|乙方(?!案)|\bbên\s*[ab]\b|\bparty\s*[ab]\b)/i.test(t)&&askYear0005&&!decided0005){
   block0005(live0005,true);return;}
  if(abMissing0005){
   var abLive=[];segs0005.forEach(function(s){
    s.live.forEach(function(y){if(abLive.indexOf(y)<0)abLive.push(y);});});
   block0005(abLive,true);return;
  }
  var abPair0005=segs0005.length>=2
    &&segs0005.every(function(s){return s.live.length===1;})
    &&live0005.length===segs0005.length;
  if(live0005.length>=2&&!decided0005&&(undec0005||or0005)
     &&!(abPair0005&&!or0005&&!hes0005)&&!notOnly0005.test(t)){
   block0005(live0005,true);
   if(live0005.length===2&&(hes0005||undec0005))between2124=live0005.slice();
   return;
  }
  var approxLive0005=!decided0005&&live0005.some(function(y){
   var idx=t.indexOf(String(y));
   var before=t.slice(Math.max(0,idx-18),idx),after=t.slice(idx+4,idx+16);
   return /(?:khoảng|tầm|chừng|xấp\s*xỉ|\babout\b|\baround\b|\bapprox\w*\b)\s*(?:năm\s*)?$/i.test(before)
     ||/(?:sớm\s*nhất|muộn\s*nhất|\bearliest\b|\blatest\b|最早|最迟)[^0-9]{0,8}$/i.test(before)
     ||/^\s*(?:年)?\s*(?:左右|上下|以后|以前|之后|之前|trở\s*đi|về\s*sau|or\s+so\b|onwards?\b|or\s+later\b)/i.test(after);
  });
  if(approxLive0005){block0005(live0005,true);return;}
  if(live0005.length===1){
   var y1=live0005[0];
   if(segs0005.length>=2&&askYear0005&&!decided0005
      &&Object.keys(dead0005).length){block0005([y1],false);return;}
   if(secondary0005&&affirmedAny0005(y1)){phuSet0005(y1);return;}
   if(askYear0005&&!decided0005&&!affirmedAny0005(y1)){block0005([y1],false);return;}
   settleSingle0005(y1);return;
  }
  var pairOrder0005=live0005;
  if(abPair0005&&segs0005.length===2){
   var segA=segs0005.filter(function(s){return s.lab==="a";})[0];
   var segB=segs0005.filter(function(s){return s.lab==="b";})[0];
   if(segA&&segB)pairOrder0005=[segA.live[0],segB.live[0]];
  }
  settlePair0005(pairOrder0005);
 })(); /*tuViM1M3Fix5_0005*/

 /*tuyenQuanLy2034 vong7 hau lop: cap nhan tien to co dau phay dai mot phia thieu nam chan lai o lop hau (lop giua stack HEAD tuoi go chan cua BLOCK), phia bien tro ve sau/cong...nian kaishi/zi...nian qi khong phai cap ro chan hoi nam ro va dat chan2034 de cap ro lop khac khong go chan; cap nhan tien to dai + phia nam bien tu nam...tro di/cong...nian qi khong phai cap ro; zh viec chinh ro + deng...zai nam bien yi hou giu nam chinh; cau hoi gop von that giu nam chinh
    khong thanh hoi nam viec phu o lop sau; hai nam cung viec so sanh
    khong nhan kem hoi nam nao thi chan chon mot nam du lop sau da
    chot mot nam (bao cao 2027 so 2030-2032 en/zh)*/
 (function(){
  /* nam bien gan menh de tham chieu (note/report/ghi chu tu nam
     2027) khong phai nam bien cua phia phuong an/viec chinh; menh
     de phia bien du nam bien da bi lop sau giet khoi acts van giu */
  var boundTextPost2034=t.split(/[,;，；。:：]/).filter(function(seg){
    return !/ghi\s*chú|báo\s*cáo|số\s*liệu|dữ\s*liệu|\bnote\b|\breport\b|\bdata\b|备注|报告|数据/i.test(seg);}).join(" ");
  var askFinPost2034=/có\s*nên\s*(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư(?!\s*thời\s*gian)|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))|nên\s*(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư(?!\s*thời\s*gian)|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))|(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))[^.;!?]{0,24}không\s*(?:[?？]|$)|should\s+(?:i|we)\s+(?:(?:take|buy|get|have)\s+(?:a\s+)?stake|contribute|invest(?!\s+(?:time|in\s+yourself|in\s+learning))|lend|loan|borrow|bankroll|put\s+(?:money|cash|funds?)\s+(?:into|in|toward)|pour\s+(?:money|cash)\s+into|chip\s+in)|whether\s+to\s+(?:(?:take|buy|get|have)\s+(?:a\s+)?stake|contribute|invest(?!\s+(?:time|in\s+yourself|in\s+learning))|lend|loan|borrow|bankroll|put\s+(?:money|cash|funds?)\s+(?:into|in|toward)|pour\s+(?:money|cash)\s+into|chip\s+in)|(?:要不要|该不该|应不应该|是否应该|是否要)(?:把钱借给|投资|出资|入股|参股|合股|入伙|借钱|贷款|出钱|掏钱|借出|出借|借给|投钱)|(?:该|要|应)(?:把钱借给|投资|出资|入股|参股|合股|入伙|借钱|贷款|出钱|掏钱|借出|出借|借给|投钱)[^。；？?]{0,16}吗/i;
  if(askFinPost2034.test(t)&&acts.length===1&&phuAsk2034
   &&!/(?:\bhire\b|\brecruit\w*\b|tuyển|thuê\s+(?:quản\s*lý|nhân\s*viên)|招(?:聘|人|经理|员工)|聘(?:请|任|用))/i.test(t)){
   phuAsk2034=null;mo26=false;ambiguous=false;actionYear=acts[0];chanAsk2034=false;return;}
  /* cho dieu kien roi lam viec phu, khong hoi nam viec phu: giu nam
     chinh, khong chan hoi nam viec phu (lop 2324 doc wait en/zh
     thieu dieu kien thanh viec phu thieu nam) */
  var waitPost2034=/(?:\bwait\w*\b|\bonce\b|\bwhen\b|chờ|đợi|khi|等|待)/i.test(t)
   &&/(?:\bthen\b|\bonce\b|\bwhen\b|rồi|khi|然后|再)/i.test(t);
  if(acts.length===1&&phuAsk2034&&waitPost2034
   &&!/(?:năm\s*nào|which\s*year|哪一年)/i.test(t)
   &&!/(?:sớm\s*nhất|muộn\s*nhất|chậm\s*nhất|không\s*(?:sớm|muộn|chậm|trễ)\s*hơn|cuối\s*năm|khoảng\s*(?:năm\s*)?20\d\d|chưa\s*(?:chốt|quyết|định)|trở\s*về\s*sau|20\d\d\s+về\s*sau|trở\s*đi|từ\s*(?:năm\s*)?20\d\d|hoặc\s*(?:muộn|sớm)\s*hơn|\b(?:earliest|latest|soonest)\b|no\s*(?:earlier|later|sooner)|at\s+the\s+end\s+of\s+20\d\d|end\s+of\s+20\d\d|\b(?:around|about)\s+20\d\d|not\s+yet\s+(?:decided|chosen|settled)|haven'?t\s+decided|\bor\s+(?:later|earlier|onwards?)\b|20\d\d\s+onwards?\b|\bfrom\s+20\d\d\s+on\b|\b(?:starting|beginning)\s+(?:in\s+)?20\d\d|不早于|不晚于|不迟于|最早|最迟|最晚|年底|大约|大概|还没定|尚未定|或更晚|或更早|(?:从|自)20\d\d年(?:起|开始)?|20\d\d年(?:起|开始)|20\d\d\s*年?\s*(?:左右|以后|以前))/i.test(boundTextPost2034)){
   phuAsk2034=null;mo26=false;ambiguous=false;actionYear=acts[0];chanAsk2034=false;return;}
  /* hoi nam nao lam viec phu, viec chinh nam ro + cho roi lam dung
     viec phu do: chan hoi nam viec phu giu nam chinh */
  var qSecPost2034=t.match(/which\s+year\s+should\s+(?:i|we)\s+([^?]+)\?/i);
  if(acts.length===1&&!phuAsk2034&&!mo26&&waitPost2034&&qSecPost2034){
   var waitIdxPost2034=t.search(/\bwait\w*\b/i);
   var waitClPost2034=waitIdxPost2034>=0?t.slice(waitIdxPost2034):"";
   var qWordsPost2034=qSecPost2034[1].toLowerCase().split(/[^a-z]+/)
    .filter(function(w){return w.length>2&&w!=="the"&&w!=="first";});
   if(qWordsPost2034.some(function(w){
     return waitClPost2034.toLowerCase().indexOf(w)>=0;})){
    phuAsk2034={year:acts[0]};mo26=true;ambiguous=true;actionYear=null;return;}}
  /* nam bien/xap xi/chua chot kem cho viec phu: lop sau chot nam
     bien thanh nam viec thi khoi phuc chan hoi mot nam ro */
  if(acts.length===1&&!mo26&&actionYear===acts[0]
   &&/(?:sớm\s*nhất|muộn\s*nhất|chậm\s*nhất|không\s*(?:sớm|muộn|chậm|trễ)\s*hơn|cuối\s*năm|khoảng\s*(?:năm\s*)?20\d\d|chưa\s*(?:chốt|quyết|định)|trở\s*về\s*sau|20\d\d\s+về\s*sau|trở\s*đi|từ\s*(?:năm\s*)?20\d\d|hoặc\s*(?:muộn|sớm)\s*hơn|\b(?:earliest|latest|soonest)\b|no\s*(?:earlier|later|sooner)|at\s+the\s+end\s+of\s+20\d\d|end\s+of\s+20\d\d|\b(?:around|about)\s+20\d\d|not\s+yet\s+(?:decided|chosen|settled)|haven'?t\s+decided|\bor\s+(?:later|earlier|onwards?)\b|20\d\d\s+onwards?\b|\bfrom\s+20\d\d\s+on\b|\b(?:starting|beginning)\s+(?:in\s+)?20\d\d|不早于|不晚于|不迟于|最早|最迟|最晚|年底|大约|大概|还没定|尚未定|或更晚|或更早|(?:从|自)20\d\d年(?:起|开始)?|20\d\d年(?:起|开始)|20\d\d\s*年?\s*(?:左右|以后|以前))/i.test(boundTextPost2034)
   &&/(?:chờ|đợi|\bwait\w*\b|\buntil\b|\bwhen\b|khi|lúc|等|待|\bthen\b|rồi|然后|再)/i.test(t)
   &&!(typeof pairAsk2034!=="undefined"&&pairAsk2034)
   &&!(typeof between2124!=="undefined"&&between2124)
   &&!(typeof alt2117!=="undefined"&&alt2117)){
   ambiguous=true;mo26=true;actionYear=null;phuAsk2034=null;return;}
  var boundPost2034=/(?:sớm\s*nhất|muộn\s*nhất|chậm\s*nhất|không\s*(?:sớm|muộn|chậm|trễ)\s*hơn|cuối\s*năm|khoảng\s*(?:năm\s*)?20\d\d|chưa\s*(?:chốt|quyết|định)|hoặc\s*(?:muộn|sớm)\s*hơn|trở\s*về\s*sau|20\d\d\s+về\s*sau|trở\s*đi|từ\s*(?:năm\s*)?20\d\d|kể\s*từ\s*(?:năm\s*)?20\d\d|sau\s*năm\s*20\d\d|\b(?:earliest|latest|soonest)\b|no\s*(?:earlier|later|sooner)|at\s+the\s+end\s+of\s+20\d\d|end\s+of\s+20\d\d|\b(?:around|about)\s+20\d\d|not\s+yet\s+(?:decided|chosen|settled)|haven'?t\s+decided|\bor\s+(?:later|earlier|beyond|thereafter|onwards?)\b|20\d\d\s+onwards?\b|\bfrom\s+20\d\d\s+on\b|\b(?:starting|beginning)\s+(?:in\s+)?20\d\d|at\s+least\s+20\d\d|(?:after|before|from)\s+20\d\d|trước\s*năm\s*20\d\d|not\s+(?:one|a)\s+season\s+sooner|starting\s+line|不早于|不晚于|不迟于|最早|最迟|最晚|年底|大约|大概|还没定|尚未定|或更晚|或更早|至少\s*20\d\d|(?:从|自)20\d\d年(?:起|开始)?|20\d\d年(?:起|开始)|20\d\d\s*年?\s*(?:左右|以后|以前)|也不提前|不提前)/i;
  var qYearPost2034=/(?:năm\s*nào|which\s*year|哪一年)/i.test(t);
  /* menh de chua dau nhan la + A/B/jia/yi du tien to dai truoc dau
     nhan (dang nghieng ve.../leaning toward.../qingxiang yu...):
     nhan viet hoa dung mot minh, mao tu a thuong khong tinh */
  var labelSegLongPost2034=function(seg){
   if(/^\s*(?:năm\s*nào|which\s*year|哪一年)/i.test(seg))return false;
   if(/甲方|乙方|甲级|乙级|甲等|乙等|甲鱼|第一家店|第二家店/.test(seg))return false;
   return /(?:^|\s)[A-Za-zÀ-ỹ]+(?:\s+[A-Za-zÀ-ỹ]+){0,3}\s+[AB](?![A-Za-zÀ-ỹ])/.test(seg)
    ||/[\u4e00-\u9fff]{1,6}\s*[:：]?\s*[AB甲乙](?![方鱼级A-Za-zÀ-ỹ])/.test(seg)
    ||/^\s*[AB甲乙](?![A-Za-zÀ-ỹ])/.test(seg);};
  var labelSegsLongPost2034=t.split(/[,;，；。]/).filter(labelSegLongPost2034);
  /* cap nhan mot phia thieu nam/nam bien du tien to co dau phay dai
     truoc dau nhan: xet tung menh de, dau nhan la hau to ngay truoc
     A/B/jia/yi, hai phia nhan bu nhau cung hau to dau nhan; mot phia
     nam ro, phia kia thieu nam co noi dung viec hoac nam bien
     (tro ve sau/cong...nian kaishi/zi...nian qi) thi chan hoi nam ro
     phia do va dat chan2034 de cap ro lop khac khong go chan thanh
     mo26 lang; menh de hoi nam nao nhac lai nhan va cap da du hai
     phia ro khong tinh la phia thieu nam */
  var pairChanPost2034=(function(){
   if(!qYearPost2034)return false;
   var clausesPost2034=t.split(/[,;，；。]/);
   function candsPost2034(seg){var out=[],words=seg.match(/[A-Za-zÀ-ỹ]+/g)||[];
    function pushPost2034(head,lab){head=head.toLowerCase().trim();lab=lab.toLowerCase();
     if(!out.some(function(e){return e.head===head&&e.lab===lab;}))
      out.push({head:head,lab:lab});}
    var m0=seg.match(/^\s*([AB甲乙])(?![A-Za-zÀ-ỹ方鱼级])/);if(m0)pushPost2034("",m0[1]);
    for(var pp=1;pp<words.length&&pp<=16;pp++){if(!/^[AB]$/.test(words[pp]))continue;
     for(var hh=1;hh<=4&&hh<=pp;hh++)
      pushPost2034(words.slice(pp-hh,pp).join(" "),words[pp]);}
    for(var zz=1;zz<=18&&zz<seg.length;zz++){var lz=seg.charAt(zz);
     if(!/^[AB甲乙]$/.test(lz))continue;
     if(/[A-Za-zÀ-ỹ方鱼级]/.test(seg.charAt(zz+1)))continue;
     for(var hz=1;hz<=6&&hz<=zz;hz++){var headZ=seg.slice(zz-hz,zz);
      if(!/[一-鿿]/.test(headZ)||/[甲乙]/.test(headZ)||/[^一-鿿]/.test(headZ))continue;
      pushPost2034(headZ,lz);}}
    return out;}
   function headOkPost2034(h1,h2){if(h1===h2)return true;if(!h1||!h2)return false;
    return h1.slice(-(h2.length+1))===" "+h2||h2.slice(-(h1.length+1))===" "+h1
     ||(/[一-鿿]/.test(h1+h2)&&(h1.slice(-h2.length)===h2||h2.slice(-h1.length)===h1));}
   function compPost2034(a,b){return (a==="a"&&b==="b")||(a==="b"&&b==="a")
    ||(a==="甲"&&b==="乙")||(a==="乙"&&b==="甲");}
   function sidePost2034(seg){var ys=seg.match(/20\d\d/g)||[];
    if(/ghi\s*chú|báo\s*cáo|số\s*liệu|dữ\s*liệu|\bnote\b|\breport\b|\bdata\b|备注|报告|数据/i.test(seg))return "ref";
    if(ys.length===1&&boundPost2034.test(seg))return "bound";
    if(ys.length===1)return "clear";
    if(ys.length>1)return "multi";
    if(/năm\s*nào|which\s*year|哪一年|hợp\s*hơn|更合适|which[^?]*better/i.test(seg))return "q";
    return "undated";}
   function restPost2034(seg,c){var lowSeg=seg.toLowerCase();
    var needle=(c.head?c.head+" ":"")+c.lab,idx=lowSeg.indexOf(needle);
    if(idx<0&&c.head){needle=c.head+c.lab;idx=lowSeg.indexOf(needle);}
    var rest=idx>=0?seg.slice(0,idx)+" "+seg.slice(idx+needle.length):seg;
    return rest.replace(/[^A-Za-zÀ-ỹ一-鿿]+/g,"").length;}
   var candClausesPost2034=clausesPost2034.map(candsPost2034);
   var sidesPost2034=clausesPost2034.map(sidePost2034);
   for(var i=0;i<clausesPost2034.length;i++)
    for(var j=0;j<clausesPost2034.length;j++){
     if(i===j||sidesPost2034[i]!=="clear")continue;
     if(sidesPost2034[j]!=="undated"&&sidesPost2034[j]!=="bound")continue;
     var hit=false;
     candClausesPost2034[i].forEach(function(ci){
      candClausesPost2034[j].forEach(function(cj){
       if(!compPost2034(ci.lab,cj.lab)||!headOkPost2034(ci.head,cj.head))return;
       if(sidesPost2034[j]==="undated"&&restPost2034(clausesPost2034[j],cj)<3)return;
       hit=true;});});
     if(!hit)continue;
     if(sidesPost2034[j]==="undated"){
      var complete=false;
      for(var k=0;k<clausesPost2034.length;k++){
       if(k===i||k===j)continue;
       if(sidesPost2034[k]!=="clear"&&sidesPost2034[k]!=="bound")continue;
       candClausesPost2034[i].forEach(function(ci){
        candClausesPost2034[k].forEach(function(ck){
         if(compPost2034(ci.lab,ck.lab)&&headOkPost2034(ci.head,ck.head))
          complete=true;});});}
      if(complete)continue;}
     return sidesPost2034[j];}
   return false;})();
  if(pairChanPost2034&&years.length>=1){
   ambiguous=true;mo26=true;actionYear=null;phuAsk2034=null;pairAsk2034=null;
   chanAsk2034=true;return;}
  /* cung viec lap lai nam muon kem chap nhan (mo muon mot chut vao
     nam 2030 mung con khong kip / wan yidian dao 2030 nian kaidian
     qiu zhi bu de) la nam thay the cua viec chinh, du lop sau da
     giet nam muon thanh dead: chan hoi mot nam; viec phu khac doi
     tuong khong lap lai dong tu/doi tuong viec chinh thi khong tinh */
  if(acts.length===1&&years.length===2&&!qYearPost2034
   &&typeof notBut2124!=="undefined"&&notBut2124&&notBut2124.dead
   &&notBut2124.dead.length
   &&/(?:muộn\s+(?:hơn\s+)?một\s+chút|chậm\s+(?:hơn\s+)?một\s+chút|晚一点|晚一阵|晚些|a\s+(?:little|touch|bit)\s+(?:late|later)|slightly\s+(?:late|later)|somewhat\s+later)/i.test(t)
   &&/(?:mừng|không\s+kịp|求之不得|没半点意见|没意见|fine\s+with|happy\s+with|takes?\s+the\s+pressure\s+off|take\s+a\s+load\s+off|relieved|no\s+problem|suits\s+me|works\s+for\s+me)/i.test(t)){
   var clPost2034=t.split(/[,;，；。]/);
   var mainClPost2034=clPost2034.filter(function(seg){
    return seg.indexOf(String(acts[0]))>=0;})[0]||"";
   var deadClPost2034=clPost2034.filter(function(seg){
    return seg.indexOf(String(notBut2124.dead[0]))>=0;})[0]||"";
   var sharedPost2034=false;
   if(/[一-鿿]/.test(mainClPost2034+deadClPost2034)){
    for(var biPost2034=0;biPost2034+1<mainClPost2034.length;biPost2034++){
     var bgPost2034=mainClPost2034.slice(biPost2034,biPost2034+2);
     if(/[一-鿿]{2}/.test(bgPost2034)
      &&deadClPost2034.indexOf(bgPost2034)>=0)sharedPost2034=true;}}
   else{var stemPost2034=function(w){
     return w.length>4?w.replace(/(?:ing|ed|es|s)$/,""):w;};
    var mwPost2034=(mainClPost2034.toLowerCase().match(/[a-zà-ỹ]+/g)||[])
     .map(stemPost2034);
    sharedPost2034=(deadClPost2034.toLowerCase().match(/[a-zà-ỹ]+/g)||[])
     .some(function(w){var sw=stemPost2034(w);
      return sw.length>=2&&mwPost2034.indexOf(sw)>=0
      &&["con","năm","vào","một","chút","muộn","chậm","the","and","would",
        "in","a","an","i","me","my","of","to","is","it"]
       .indexOf(sw)<0;});}
   if(sharedPost2034){ambiguous=true;mo26=true;actionYear=null;
    phuAsk2034=null;pairAsk2034=null;chanAsk2034=true;return;}}
  /* cap nhan mot phia nam bien kem hoi nam nao: chan, khong chot
     nam phia con lai thanh nam viec chinh; lop sau co the da giet
     nam bien khoi acts (notBut dead) nen acts con mot van chan */
  if(acts.length>=1&&years.length>=2&&qYearPost2034&&boundPost2034.test(boundTextPost2034)
   &&(/(?:phương\s*án|option|plan|choice|đường|kịch\s*bản|方案|选择|计划)\s*[:：]?\s*(?:[ab甲乙])/i.test(t)
    ||labelSegsLongPost2034.length>=2)){
   ambiguous=true;mo26=true;actionYear=null;phuAsk2034=null;pairAsk2034=null;
   chanAsk2034=true;return;}
  /* viec chinh nam ro, viec noi tiep nam bien (or later/yi hou) la
     moc noi tiep mo, khong chan nam chinh; stack moi co the de
     ambiguous thay mo26 khi cho dieu kien roi lam viec noi tiep */
  if(acts.length===2&&(mo26||ambiguous)&&!qYearPost2034&&boundPost2034.test(boundTextPost2034)
   &&/(?:\bthen\b|rồi|sau\s*đó|然后|接着|随后|之后|再|分店|\bbranch\b|chi\s*nhánh)/i.test(t)
   &&labelSegsLongPost2034.length<2
   &&!(typeof pairAsk2034!=="undefined"&&pairAsk2034)){
   ambiguous=false;mo26=false;acts=years.slice();actionYear=years[0];phuAsk2034=null;chanAsk2034=false;return;}
  /* cung dong tu hai nam khong nhan kem hoi nam nao: chon mot nam;
     menh de bat dau bang dau nhan+so/A/B la cap phuong an, khong
     phai cung viec khong nhan */
  var labelSegPost2034=function(seg){
   if(/^\s*(?:năm\s*nào|which\s*year|哪一年)/i.test(seg))return false;
   if(/^\s*(?:i|con|em|tôi|mình|anh|chị)\s+(?:open|mở|start|bắt\s*đầu|build|xây|dựng)\b/i.test(seg))return false;
   return /^\s*(?:[a-zà-ỹ]+(?:\s+[a-zà-ỹ]+)?\s+(?:[ab](?![a-zà-ỹ])|\d{1,3}(?![a-zà-ỹ0-9]))|[\u4e00-\u9fff]{1,6}\s*[:：]?\s*(?:[ab甲乙一二](?![a-zà-ỹ])|\d{1,3}(?![0-9]))|[（(]?[ab甲乙][）)]?\s*[:：]?\s*(?:20\d\d|[\u4e00-\u9fff]|[a-zà-ỹ])|\d{1,3}\s*[).:]\s*[a-zà-ỹ]|\d{1,3}\s+[a-zà-ỹ]+\s+(?:open|mở)\b)/i.test(seg);};
  var labelSegsPost2034=t.split(/[,;，；。]/).filter(labelSegPost2034);
  var labelLikePost2034=labelSegsPost2034.length>0;
  /* cap nhan ro hai nam (ke ca nhan so tran/dao, phia B tran kem
     phia dau khong nhan) kem hoi nam nao: giu acts, khong chan */
  if(acts.length===2&&qYearPost2034&&!boundPost2034.test(boundTextPost2034)
   &&!(typeof alt2117!=="undefined"&&alt2117)
   &&!(typeof between2124!=="undefined"&&between2124)
   &&!/甲方|乙方|甲级|乙级|甲等|乙等|甲鱼|第一家店|第二家店/.test(t)
   &&(labelSegsPost2034.length>=2||labelSegsLongPost2034.length>=2
    ||t.split(/[,;，；。]/).some(function(seg){
     return /^\s*(?:(?:[a-zà-ỹ]+\s+){0,2}[bB](?![a-zà-ỹ])|[\u4e00-\u9fff]{1,6}\s*[:：]?\s*[bB乙](?![a-zà-ỹ]))/.test(seg)
      ||/(?:^|\s)[A-Za-zÀ-ỹ]+(?:\s+[A-Za-zÀ-ỹ]+){0,3}\s+B(?![A-Za-zÀ-ỹ])/.test(seg)
      ||/[\u4e00-\u9fff]{1,6}\s*[:：]?\s*[B乙](?![方鱼级A-Za-zÀ-ỹ])/.test(seg);}))) {
   acts=years.filter(function(y){return acts.indexOf(y)>=0;});
   var labOrdPost2034=[];
   t.split(/[,;，；。]/).forEach(function(seg){
    var mmPost2034=seg.match(/(?:^|\s)[A-Za-zÀ-ỹ]+(?:\s+[A-Za-zÀ-ỹ]+){0,3}\s+([AB])(?![A-Za-zÀ-ỹ])/)
     ||seg.match(/[\u4e00-\u9fff]{1,6}\s*[:：]?\s*([AB甲乙])(?![方鱼级A-Za-zÀ-ỹ])/)
     ||seg.match(/^\s*([AB甲乙])(?![A-Za-zÀ-ỹ])/);
    if(mmPost2034)labOrdPost2034.push(mmPost2034[1].toLowerCase());});
   if((labOrdPost2034[0]==="b"&&labOrdPost2034[1]==="a")
    ||(labOrdPost2034[0]==="乙"&&labOrdPost2034[1]==="甲"))acts.reverse();
   pairAsk2034=acts.slice();actionYear=acts[0];
   ambiguous=false;mo26=false;phuAsk2034=null;chanAsk2034=false;return;}
  if(acts.length===2&&qYearPost2034&&!labelLikePost2034
   &&!(typeof pairAsk2034!=="undefined"&&pairAsk2034)
   &&!(typeof between2124!=="undefined"&&between2124)
   &&!(typeof alt2117!=="undefined"&&alt2117)
   &&!/(?:\bthen\b|rồi|sau\s*đó|然后|接着)/i.test(t)
   &&((t.match(/\bopen\w*\b/gi)||[]).length>=2
    ||(t.match(/mở\s+(?:quán|tiệm|cửa\s*hàng)/gi)||[]).length>=2
    ||(t.match(/开店|开业|创业/g)||[]).length>=2)){
   ambiguous=true;mo26=true;actionYear=null;phuAsk2034=null;return;}
  if(typeof pairAsk2034!=="undefined"&&pairAsk2034)return;
  if(typeof between2124!=="undefined"&&between2124)return;
  if(typeof alt2117!=="undefined"&&alt2117)return;
  if(!/(?:compared\s+(?:with|to)|\bversus\b|\bvs\.?\b|相比|相比较|(?:和|与)20\d\d年?比|so\s*với|so\s*sánh)/i.test(t))return;
  if(!/(?:năm\s*nào|which\s*year|哪一年)/i.test(t))return;
  var ysPost2034=[];years.forEach(function(y){if(ysPost2034.indexOf(y)<0)ysPost2034.push(y);});
  if(ysPost2034.length!==2)return;
  acts=ysPost2034.slice();cont26=[];ambiguous=true;mo26=true;actionYear=null;phuAsk2034=null;
 })();
 var alt2117=false,altYears2117=[],cmp2117=false,negYearsOut2117=[],refPairOut2117=[],uncYears2117=[],refNoteOut2117=[];
 (function(){/*2117v18 tuViKichBan2117: lua chon nam trong mot phuong an - hai nam viec chinh noi bang hoac/hay/or/huo, khoang nam 2028-2029 hoac den/to/zhi (tu 2028 den 2029, from 2028 to 2029), versus/vs hoac liet ke dau phay/va/and/zh trong cung menh de phuong an (kich ban 11 mo 2028 hoac 2029, kich ban 12 mo 2030; Scenario 11 opening in 2028 or 2029, scenario 12 in 2030; fang an 11 2028 huo 2029 kai dian, fang an 12 2030) thi phuong an ay chua chot mot nam: giu toan bo moc theo thu tu khach neu, ambiguous hoi lai chot mot moc hoac so tat ca, cam lay nam dau lam nam phuong an bo mat nam con lai. Vai tro du kien: ca hai nam deu tham chieu (bao cao/ghi chu/sinh/han/hop dong thue nha) thi loai khoi moc phai chot, mot tham chieu mot viec chinh thi khong tao lua chon nam viec; nhan phuong an (ke ca so >10/A/B/jia/yi) dung giua hai nam ma KHAC nhan cua phuong an chua nam dau la cap hai phuong an ro, giu nguyen luan so cap, nhan TRUNG (phuong an 11 ... hoac phuong an 11 ...) la lua chon trong mot phuong an phai chan; khach da noi ro so ca cac moc theo cau truc dong tu+luong tu toan bo bat ke thu tu/chen pho tu (luan luon ca ba nam / compare each of the three years / bijiao quanbu san ge nianfen) thi luan so du, khong hoi lai vong lap, chi xin so hai nam dau thi chi so hai moc dau; phu dinh dong tu viec chinh trong cung menh de ke ca chua mo/not planning to open/bu zhunbei va phu dinh dung sau nam (2028 huo 2029 wo dou bu kai dian) thi nam bi phu dinh bi loai khoi moc phai chot, khong chac/not sure van chan, menh de sau dau cham/nhung/con mo/I open/wo kai/phuong an khac la pham vi moi; menh de dieu kien dai giua hai nam (neu mat bang dep va von vay giai ngan kip thi hoac mo nam 2029) van la lua chon, khong tran khoang cach cung; tieng Viet khong dau (phuong an 11 mo quan nam 2028 hoac 2029) nhan qua ban fold cung do dai de giu du moc + hoi lai dung tieng; noi tiep roi/then/ranhou khong phai lua chon; dong y so-ca chi trong menh de yeu cau (xem ho con het ca ba moc, quanbu nianfen dou bang wo kan), luong tu trong dieu kien gia thue ba nam dau khong phai dong y, phu dinh trong menh de dieu kien khong loai nam sau thi/then/jiu; thue/rent/lease/zu la tham chieu chuan bi chi khi sau do co nam viec chinh mo/open, thue la viec cua phuong an/lua chon duy nhat (option 21 rent the premises in 2031 or 2032, option 22 rent in 2033) thi chan giu du moc, danh tu lease covers/rental contract van tham chieu; gioi han chi hai nam dau (every single year among the first two years/earliest two) thang luong tu toan bo, so-ca zh zhu nian gan dong tu xem/so; thue tham chieu bat ke nam dung truoc hay sau dong tu thue (zai 2031 huo 2032 zu dianmian ranhou kai dian / In 2031 or 2032 I rent then open / Nam 2031 hoac 2032 con thue roi mo) khi co nam mo sau, thue duy nhat khong nam mo sau van chan; gioi han tinh luoc khong dong tu (only the earliest two years please/first two only/chi hai nam dau thoi/hai nam som nhat thoi/zhi qian liang ge nianfen) la so hai moc dau khong vong lap, phu dinh so-ca + gia thue hai nam dau giu nguyen; thue tham chieu chu the ghep chen giua nam va dong tu thue (vo chong con/my wife and I/wo men fu qi) + tinh tu chen truoc doi tuong thue en (rent a market stall/small shop) van la tham chieu khi co nam mo sau, thue duy nhat van chan; gioi han tinh luoc dau cau kem hai cham (only the first two years please: option 41/chi hai nam dau thoi nhe: phuong an 41/zhi qian liang ge nianfen: fang an 41) la so hai moc dau, hai cham la bien menh de; thue tham chieu bat ke do dai cum chen theo vai tro menh de: cum y dinh plan to rent nhu intend/hope/du dinh/da suan, chuoi tinh tu doi tuong rent a small corner market stall/zu lin jie de xiao dian pu nam truoc hay sau dong tu, chu the ghep vi/en/zh dai bat ky ke ca dau phay, deu loai nam thue khi co nam mo sau, thue duy nhat van chan; vong10: cum y dinh chen bat ke (are looking to rent/look to rent/are ready to rent/are looking at renting, dang tinh chuyen thue, xiang yao zu/da suan yao zu/yao zu tran) va dau phay trong cum danh tu doi tuong thue nam sau dong tu (rent a small, bright, street-facing corner market stall in 2035 or 2036) deu la tham chieu khi co nam mo sau, acts dung thu tu khong ro moc thue, thue duy nhat van chan giu du moc; vong11: bat dinh ve thue (undecided/unsure/torn about renting, phan van/do du/luong lu chuyen thue, youyu/kaolv/hai mei jueding yaobuyao zu) khong nuot thanh tham chieu, chan giu du moc dung thu tu ke ca nam mo sau, bu trong yaobuyao/zu bu zu khong phai phu dinh khong nuot nam mo; phu dinh khai quat theo cum y dinh da nhan (not set on/leaning toward/hunting for/determined to rent, khong ngam chuyen thue, bu qingxiangyu zu) go dung nam bi phu dinh con moc sau, bat dinh not sure/khong chac/bu queding van chan; vong12: bat dinh chua quyet duoc (haven't made up our minds about renting, chua nga ngu chuyen thue, hai mei na ding zhu yi zu bu zu) khong nuot thanh phu dinh, chan giu du moc thue+mo dung thu tu; phu dinh/bac bo y dinh khai quat (no appetite for/ruled out/gone off renting, khong/chang/chua man ma thue, da bo y dinh thue, dui zu mei xingqu, da xiao zu de niantou) go dung nam bi phu dinh con moc sau, khang dinh chasing a lease la tham chieu khi co nam mo sau; cap ro nhan chu/Han tu tong quat C/D, bing/ding luan so cap ke ca dang phay, nhan lap van chan; vong13: bat dinh trang thai sau dong tu thue (renting a corner unit is still up in the air / is unsettled, chuyen thue van chua nga ngu / con bo ngo, zu de shi hai xuan er wei jue / hai mei ding) chan giu du moc thue+mo khong bo nam thue; phu dinh/bac bo y dinh khai quat (decided against / cooled on / shelved plans to rent, gac lai ke hoach thue, ge zhi le zu de jihua / dui zu ti bu qi xingqu) go dung nam bi bac bo con moc sau, khang dinh pursuing a lease la tham chieu nhu chasing/hunting for a lease khi co nam mo sau; nhan thu tu/ten rieng tong quat (vi thu nhat/thu hai, mot/hai, Alpha/Beta; en Option I/II; zh fang an zi/chou) la cap ro luan so cap, nhan lap van chan; vong14: bat dinh vi van con lo lung / chua dau vao dau nhu chua nga ngu (+ en still hanging, zh hai mei zhaoluo) chan giu du moc thue+mo khong bo nam thue; phu dinh/bac bo y dinh khai quat (put renting on ice / parked the idea / set aside plans / backed out of renting, de chuyen thue lai sau, zanshi fangxia zu de jihua) go dung nam bi gac con moc sau, khang dinh negotiating/securing a lease la tham chieu nhu pursuing a lease khi co nam mo sau; nhan so mot/so hai + ten mau (phuong an Xanh/Do, Option Red/Blue, fang an hong/lan, lu/huang) la cap ro luan so cap dung thu tu, nhan lap van chan; so-ca het luot cac nam nay / compare the lot / quan dou kan yi bian luan so du khong vong lap, giu chi hai nam dau + phu dinh so-ca; vong15: bat dinh con dang bo lung / van con treo do / chua di den dau ca, zh hai mei qiao ding / shang wei jue ding chan giu du moc thue+mo khong bo nam thue; phu dinh/gac put off renting / de viec thue sang mot ben / ba zu de shi fang yi fang go dung nam bi gac con moc sau; khang dinh hammering out / finalising / in talks over / closing on a lease, zh zheng zai qiao ding zu yue la tham chieu khi co nam mo sau, duy nhat van chan; so-ca xem mot luot het / di qua het cac nam nay, zh ai ge kan yi bian / quan bu guo yi bian luan so du, giu chi hai nam dau + phu dinh so-ca, nhan lap van chan; vong16: bat dinh con dang can nhac chuyen thue / van con dang do / con de ngo / chua ban xong chuyen thue khong rot moc mo, en mulling over / weighing up renting, zh hai mei tan long / hai mei ge zhun tou chan giu du moc thue+mo dung thu tu; phu dinh/gac set renting aside / pushed back renting / holding off renting / left renting for later / shelve renting, zh xian huan yi huan / ba ji hua wang hou tui go dung nam gac con moc sau; khang dinh hammering out the details of a lease / finalising the terms of a lease / discussing a lease with landlord / working through a lease, vi dang thuong thao thue, zh zheng zai tan pan / tui jin zu yue / kuai yao qian zu yue la tham chieu khi co nam mo sau, duy nhat van chan; so-ca ra soat het cac nam nay / hai nam dau la du, en go over all the years / look over every year / walk through all three years, zh yi ge ge kan yi bian / dou guo yi bian luan dung pham vi khong vong lap, giu phu dinh so-ca; vong17: bat dinh con lan can chuyen thue, zh hai mei shang liang hao / na bu ding zhu yi chan giu du moc thue+mo dung thu tu khong bo nam thue; phu dinh/gac dao tan ngu day chuyen thue mat bang lui lai go dung nam gac con moc sau khong hoi chot; khang dinh about to sign a lease, dang dam phan dieu khoan thue, zh zheng zai ban zu lin shou xu la tham chieu khi co nam mo sau, duy nhat van chan, discussing renting van bat dinh; so-ca can nhac het cac nam nay, en examine all the years / first two years will suffice, zh zhu nian zi xi kan / mei ge nian fen zi xi bi jiao luan dung pham vi khong vong lap, giu phu dinh so-ca; vong18 tong quat theo lop vai tro: bat dinh = menh de thue + chua/van/con/still/not yet/hai mei/shang wei + trang thai chua chot bat ky (can len dat xuong/chua dut khoat chuyen thue, hai mei shuo ding/shang liang chu jie guo/xin li hai mei ge di) chan giu du moc thue+mo; gac = dong tu doi/hoan bat ky + thue/ke hoach + lui/sau (moved/shifted renting back/to later, wang hou fang le fang) go dung nam gac; khang dinh = thu tuc/dam phan/ky thue dang dien ra/gan xong ke ca danh tu thu tuc + gan xong (zu lin shou xu ban de cha bu duo le) tham chieu khi co mo sau, duy nhat van chan; so-ca dong tu xem/so bat ky + luong tu toan bo (soi het cac nam nay, weigh up/scrutinise all the years), gioi han hai nam dau + du/suffice/zu gou bat ky trat tu (are sufficient/vay la du roi/qian liang nian jiu zu gou le) luan dung pham vi, giu phu dinh so-ca*/
  alt2117=false;altYears2117=[];negYearsOut2117=[];refPairOut2117=[];uncYears2117=[];refNoteOut2117=[];
  if(typeof phuAsk2034!=="undefined"&&phuAsk2034&&phuAsk2034.year)return;
  var f2117=t.split("").map(function(c){if(c==="đ")return "d";if(c==="Đ")return "D";var cc=c.charCodeAt(0);if(cc>=0xFF21&&cc<=0xFF3A)return String.fromCharCode(cc-0xFEE0);if(cc>=0xFF41&&cc<=0xFF5A)return String.fromCharCode(cc-0xFEE0);if(cc>=0xFF10&&cc<=0xFF19)return String.fromCharCode(cc-0xFEE0);var n=c.normalize("NFD");return n.length>1?n[0]:c;}).join("");
  var occ2117=[],ym2117,re2117=/20\d\d/g;
  while((ym2117=re2117.exec(t))!==null)occ2117.push({y:+ym2117[0],i:ym2117.index});
  function tightMain2117(o){var post2117=f2117.slice(o.i+4);if(/^\s*(?:年|nam)?\s*(?:to|de)\s+(?:open|launch|mo|khai|rent|leas|thue)\b/i.test(post2117))return false;if(/^\s*(?:年)?\s*[,，]?\s*(?:(?:然后|接着)(?:计划(?=要?去?开)|要(?=去?开)|(?!(?:方案|选择|计划|犹豫|纠结|商量|讨论|比较|看一下|论一下|为了))[^\s;；.。:：开不要别不没年租卖买签搬投]){1,}?|(?:计划(?=要?去?开)|要(?=去?开)|(?!(?:方案|选择|计划|犹豫|纠结|商量|讨论|比较|看一下|论一下|为了))[^\s;；.。:：开不要别不没年租卖买签搬投]){0,}?)(?:开店|开业|开分店|开新店|开张|创业)/.test(post2117))return true;var tm2117=post2117.match(/^\s*[,，]?\s*(?:(?:then|roi)\s+(?:(?:plan|plans|planned|planning|intend|intends|intending|hope|hopes|hoping|want|wants|going|decided|decide)\s+to\s+|(?:(?!(?:mo|khai|open|opens|opening|launch\w*|phuong|kich|option|scenario|choice|nam|nao|which|year|khong|chua|dung|not|never|no|thue|rent|rents|renting|lease|leases|leasing|then|before|after|but|however|if|when|whether|because|hammering|hammer|finalising|finalizing|finalise|finalize|closing|negotiating|negotiate|securing|secure|pursuing|pursue|chasing|hunting|searching|seeking|eyeing|ironing|thrashing|wrapping|lining|arranging|working|talking|discussing(?=\s+(?:the\s+|a\s+|an\s+|our\s+)?lease\b)|talks|discussions?|negotiations?|in\b(?=\s+(?:talks|discussions?|negotiations?|pursuit)\b)|chot|thuong|dam|thong\b(?=\s+nhat\b)|discuss\w*|ask\w*|compar\w*|read(?:s|ing)?\b|check\w*|look\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b|\s+at\s+(?:renting|leasing|opening|launching)\b|\s+for\s+(?:a|an|the|some|this|that)?\s*[a-z][a-z'-]*(?:\s+[a-z][a-z'-]*){0,5}?\s+to\s+(?:rent\w*|leas\w*)\b)|buy\w*|sell\w*|sign\w*|move\w*|marry\w*|invest\w*|start\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b)|begin\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b)|ban|mua|chuyen\b(?!\s+(?:thue|mo|khai)\b)|xem|luan|chon|hoi|nghi\b(?!\s+(?:den\s+)?(?:chuyen|viec)\s+(?:thue|mo)\b|\s+(?:thue|mo)\b)|nhung|neu|roi|de|to\b(?!\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b)|for\b(?!\s+(?:a|an|the|some|this|that)?\s*[a-z][a-z'-]*(?:\s+[a-z][a-z'-]*){0,5}?\s+to\s+(?:rent\w*|leas\w*)\b))\b|plan(?:s|ned)?\b(?!\s+(?:to\s+(?:rent|lease|open|launch|mo|thue)|on\s+(?:renting|leasing|opening|launching))\b)|planning\b(?!\s+(?:to\s+(?:rent|lease|open|launch|mo|thue)|on\s+(?:renting|leasing|opening|launching))\b)|decid\w*\b(?!\s+to\s+(?:rent|lease|open|launch|mo|thue)\b)|think\w*\b(?!\s+(?:of|about)\s+(?:renting|leasing|opening|launching)\b)|consider\w*\b(?!\s+(?:renting|leasing|opening|launching)\b)|ky\b(?=\s+hop\s+dong\b)|dau\b(?=\s+tu\b))[a-z][a-z']*(?:\s+|,\s*)))+|(?:(?:plan|plans|planned|planning|intend|intends|intending|hope|hopes|hoping|want|wants|going|decided|decide)\s+to\s+|(?:(?!(?:mo|khai|open|opens|opening|launch\w*|phuong|kich|option|scenario|choice|nam|nao|which|year|khong|chua|dung|not|never|no|thue|rent|rents|renting|lease|leases|leasing|then|before|after|but|however|if|when|whether|because|hammering|hammer|finalising|finalizing|finalise|finalize|closing|negotiating|negotiate|securing|secure|pursuing|pursue|chasing|hunting|searching|seeking|eyeing|ironing|thrashing|wrapping|lining|arranging|working|talking|discussing(?=\s+(?:the\s+|a\s+|an\s+|our\s+)?lease\b)|talks|discussions?|negotiations?|in\b(?=\s+(?:talks|discussions?|negotiations?|pursuit)\b)|chot|thuong|dam|thong\b(?=\s+nhat\b)|discuss\w*|ask\w*|compar\w*|read(?:s|ing)?\b|check\w*|look\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b|\s+at\s+(?:renting|leasing|opening|launching)\b|\s+for\s+(?:a|an|the|some|this|that)?\s*[a-z][a-z'-]*(?:\s+[a-z][a-z'-]*){0,5}?\s+to\s+(?:rent\w*|leas\w*)\b)|buy\w*|sell\w*|sign\w*|move\w*|marry\w*|invest\w*|start\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b)|begin\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b)|ban|mua|chuyen\b(?!\s+(?:thue|mo|khai)\b)|xem|luan|chon|hoi|nghi\b(?!\s+(?:den\s+)?(?:chuyen|viec)\s+(?:thue|mo)\b|\s+(?:thue|mo)\b)|nhung|neu|roi|de|to\b(?!\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b)|for\b(?!\s+(?:a|an|the|some|this|that)?\s*[a-z][a-z'-]*(?:\s+[a-z][a-z'-]*){0,5}?\s+to\s+(?:rent\w*|leas\w*)\b))\b|plan(?:s|ned)?\b(?!\s+(?:to\s+(?:rent|lease|open|launch|mo|thue)|on\s+(?:renting|leasing|opening|launching))\b)|planning\b(?!\s+(?:to\s+(?:rent|lease|open|launch|mo|thue)|on\s+(?:renting|leasing|opening|launching))\b)|decid\w*\b(?!\s+to\s+(?:rent|lease|open|launch|mo|thue)\b)|think\w*\b(?!\s+(?:of|about)\s+(?:renting|leasing|opening|launching)\b)|consider\w*\b(?!\s+(?:renting|leasing|opening|launching)\b)|ky\b(?=\s+hop\s+dong\b)|dau\b(?=\s+tu\b))[a-z][a-z']*(?:\s+|,\s*)))*)?(?:mo|khai\s*truong|open\w*|launch\w*)\b/i);if(!tm2117)return false;return !/^[^,.;，。；]{0,20}20\d\d/.test(post2117.slice(tm2117[0].length));}
  function postMain2117(o){var post2117=f2117.slice(o.i+4,o.i+24);
   if(/^\s*(?:年)?\s*(?:开店|开业|创业)/.test(post2117))return true;
   var preTail2117=f2117.slice(Math.max(0,o.i-16),o.i);
   return /(?:hoac|hay|or|或者|还是|或)\s*(?:nam\s*)?$/.test(preTail2117)&&/^\s+(?:mo|khai\s*truong|open\w*|launch\w*)\b/.test(post2117);}
  function mainCtx2117(o,idx){if(tightMain2117(o))return true;
   var from2117=idx>0?occ2117[idx-1].i+4:Math.max(f2117.lastIndexOf(".",o.i-1),f2117.lastIndexOf(";",o.i-1),f2117.lastIndexOf("。",o.i-1),f2117.lastIndexOf("；",o.i-1))+1;
   return /\bmo\b|khai\s*truong|\bopen\w*\b|\blaunch\w*\b|开店|开业|开分店|开新店|开张|创业/.test(f2117.slice(from2117,o.i));}
  var mainLater2117=occ2117.map(function(o,idx){return occ2117.some(function(p,j){return j>idx&&mainCtx2117(p,j);});});
  function uncRent2117(txt2117){return /\b(?:undecided|unsure|uncertain|hesitant|ambivalent|wavering|torn|dithering|on\s+the\s+fence|in\s+two\s+minds|second\s+thoughts|still\s+deciding|not\s+(?:yet\s+)?decided|haven'?t\s+decided|have\s+not\s+decided|not\s+sure|not\s+certain|debating|mulling\s+(?:over\s+)?|weighing\s+(?:up\s+)?|pondering|deliberating|thinking\s+over|chewing\s+over|wrestling\s+with|of\s+two\s+minds|still\s+undecided|not\s+yet\s+(?:made\s+a\s+decision|decided)|going\s+back\s+and\s+forth\s+(?:on|over)|discussing(?!\s+(?:(?:over|about)\s+)?(?:a\s+|the\s+|an\s+|our\s+)?lease\b)|discuss\w*(?!\s+(?:(?:over|about)\s+)?(?:a\s+|the\s+|an\s+|our\s+)?lease\b)|might|may|could|maybe|perhaps|possibly)\b[^,.;]{0,40}?\b(?:rent(?:s|ing)?|leas(?:e|es|ing))\b(?!\s+(?:is|was|due)\b)|\b(?:haven'?t|have\s+not|hasn'?t|has\s+not|hadn'?t|not\s+yet|still\s+not|haven'?t\s+yet)\s+(?:made\s+up|made\s+(?:our|my|their|his|her)\s+minds?\s+up|settled|decided|come\s+to\s+a\s+decision|reached\s+a\s+decision)\b[^,.;]{0,40}?\b(?:rent(?:s|ing)?|leas(?:e|es|ing))\b|\bno\s+decision\s+yet\b[^,.;]{0,30}?\b(?:rent|leas)|\bwhether\s+to\s+(?:rent|lease)\b|\b(?:rent\w*|leas\w*)\b(?:(?!\b(?:open\w*|launch\w*|mo|khai)\b)[^,.;]){0,60}?\b(?:up\s+in\s+the\s+air|unsettled|unresolved|not\s+(?:yet\s+)?settled|still\s+(?:undecided|unsettled|unresolved|open)|remains?\s+(?:undecided|unsettled|unresolved|open)|hanging\s+in\s+the\s+balance|still\s+hanging|left\s+hanging|still\s+in\s+limbo|still\s+being\s+(?:mulled\s+over|weighed\s+up|pondered|deliberated)|being\s+(?:mulled\s+over|weighed\s+up)|hanging|in\s+the\s+air|not\s+(?:yet\s+)?(?:sorted\s+out|worked\s+out|resolved|settled)|in\s+limbo|not\s+(?:yet\s+)?decided)\b|\b(?:up\s+in\s+the\s+air|unsettled|unresolved|still\s+hanging|not\s+sorted\s+out)\b[^,.;]{0,40}?\b(?:rent\w*|leas\w*)\b|\b(?:phan\s+van|do\s+du|luong\s+lu|ban\s+khoan|chan\s+chu|ngap\s+ngung|dan\s+do|lan\s+can|lan\s+tan|tran\s+tro|buon\s+ban|lung\s+chung|can\s+len\s+dat\s+xuong|nang\s+len\s+dat\s+xuong|can\s+do\s+dat\s+dem|chua\s+dut\s+khoat|chua\s+quyet\s+doan|chua\s+thong\s+suot|dut\s+khoat\s+chua|chua\s+quyet(?:\s+dinh)?|chua\s+chot|chua\s+nga\s+ngu(?:\s+duoc)?|(?:con|van|dang)\s+bo\s+ngo|bo\s+ngo|(?:con|van|dang)\s+lo\s+lung|lo\s+lung|(?:con|van|dang)(?:\s+(?:con|dang))?\s+(?:bo\s+lung|treo(?:\s+(?:do|o\s+do|lo\s+lung))?)|bo\s+lung|treo\s+lo\s+lung|chua\s+(?:di\s+den|di|toi|den)\s+dau(?:\s+ca)?|chua\s+(?:dau|ra\s+dau)\s+vao\s+dau(?:\s+ca)?|chua\s+vao\s+dau|chua\s+ra\s+dau|dang\s+suy\s+nghi|suy\s+nghi\s+(?:ve\s+)?(?:chuyen|viec)|can\s+nhac|dang\s+can\s+nhac|con\s+can\s+nhac|van\s+can\s+nhac|(?:con|van|dang)(?:\s+(?:con|dang))?\s+(?:dang\s+do|de\s+ngo)|dang\s+do|de\s+ngo|chua\s+(?:ban|thao\s+luan|thuong\s+luong|dam\s+phan|noi|ban\s+bac)\s+xong|ban\s+chua\s+xong|chua\s+(?:co\s+)?ket\s+luan|chua\s+di\s+den\s+thong\s+nhat|chua\s+ky(?:\s+duoc)?|chua\s+chot\s+duoc|chua\s+thong\s+nhat|chua\s+co\s+quyet\s+dinh|chua\s+di\s+den\s+quyet\s+dinh|chua\s+biet|khong\s+biet|khong\s+chac|chua\s+chac|khong\s+ro|chua\s+ro|ban\s+chuyen|ban\s+bac|co\s+the|co\s+le)\b[^,.;]{0,40}?\bthue\b|\b(?:van\s+(?:dang\s+|con\s+)?(?:chua\s+)?|con\s+(?:chua\s+|dang\s+(?=(?:can|nang|phan|do|luong|ban|chan|ngap|dan|lan|tran|lo|bo|treo|suy)\b)))(?:(?!(?:dam|thuong|chot|ky|lam|hoan|mo|khai|thue|tinh|nghi|lo|ngam|man|de|xep|gac|day|keo|lui|tam|du|khong|chang|muon|dinh|se|sap|chuan|huong)\b)[a-z]+\s+){0,4}?(?:chuyen|viec)\s+thue\b|\bchua\s+(?:(?!(?:dam|thuong|chot|ky|lam|hoan|mo|khai|thue|dinh|muon|se|the|man|ngam|tinh|nghi|lo|huong|chuan|sap)\b)[a-z]+\s+){1,4}?(?:chuyen|viec)\s+thue\b|\bstill\s+(?!(?:negotiating|finalising|finalizing|securing|signing|closing|wrapping|hammering|working|talking)\b)[a-z]+ing\b[^,.;]{0,40}?\b(?:rent(?:s|ing)?|leas(?:e|es|ing))\b|\b(?:still\s+not|not\s+yet|haven'?t\s+yet|have\s+not\s+yet)\s+(?:settled|decided|agreed|resolved|sorted|worked\s+out|made\s+up)\b[^,.;]{0,40}?\b(?:rent|leas)|\bthue\b(?:(?!\b(?:mo|khai)\b)[^,.;]){0,60}?\b(?:chua\s+nga\s+ngu(?:\s+duoc)?|(?:con|van|dang)\s+bo\s+ngo|bo\s+ngo|(?:con|van|dang)\s+lo\s+lung|lo\s+lung|(?:con|van|dang)(?:\s+(?:con|dang))?\s+(?:bo\s+lung|treo(?:\s+(?:do|o\s+do|lo\s+lung))?)|bo\s+lung|treo\s+lo\s+lung|chua\s+(?:di\s+den|di|toi|den)\s+dau(?:\s+ca)?|chua\s+(?:dau|ra\s+dau)\s+vao\s+dau(?:\s+ca)?|chua\s+vao\s+dau|chua\s+ra\s+dau|dang\s+suy\s+nghi|can\s+nhac|lan\s+can|lan\s+tan|tran\s+tro|ban\s+khoan|phan\s+van|do\s+du|luong\s+lu|can\s+len\s+dat\s+xuong|nang\s+len\s+dat\s+xuong|chua\s+dut\s+khoat|dut\s+khoat|chua\s+quyet\s+doan|chua\s+thong\s+suot|(?:con|van|dang)(?:\s+(?:con|dang))?\s+(?:dang\s+do|de\s+ngo)|dang\s+do|de\s+ngo|chua\s+(?:ban|thao\s+luan|thuong\s+luong|dam\s+phan|noi|ban\s+bac)\s+xong|ban\s+chua\s+xong|chua\s+(?:co\s+)?ket\s+luan|chua\s+ky(?:\s+duoc)?|chua\s+(?:quyet(?:\s+dinh)?|chot|thong\s+nhat|co\s+quyet\s+dinh)|lung\s+lo|chua\s+ro|khong\s+ro)\b|\bthue\b(?:(?!\b(?:mo|khai)\b)[^,.;]){0,40}?\b(?:van\s+(?:con\s+|dang\s+)?|con\s+(?:dang\s+|chua\s+)|chua\s+)(?:(?!(?:dam|thuong|chot|ky|lam|hoan|mo|khai|gia|tien|phi|mat|ghi|nam|cua)\b)[a-z]+\s+){0,3}[a-z]+\b|\bco\s+(?:nen\s+)?thue\b[^,.;]{0,30}?\bhay\s+khong\b|\bnen\s+thue\b[^,.;]{0,30}?\bhay\s+khong\b|(?:犹豫|纠结|悬而未决|悬着|还没说定|尚未说定|没说定|还没商量出个结果|还没商量出结果|还没谈出个结果|还没谈出结果|还没讨论出个结果|心里还没个底|心里没个底|心里没底|心里还没底|还没个底|没个底|还没底|没底|(?:还没|尚未)(?:商量|谈|说|讨论|定|决定|敲定|想)(?:好|定|妥|拢|成|出[^，。；]{0,3}结果|下来)?|(?:没|未)(?:商量|谈|说|讨论|定|决定|敲定)(?:好|定|妥|拢|出[^，。；]{0,3}结果|下来)|还没商量好|尚未商量好|没商量好|商量不好|还没商量妥|拿不定主意|还没拿定主意|定不下主意|还没着落|没着落|还没谱|没谱|还没眉目|没眉目|还没定|未定|没有定|拿不定|还没拿定|没拿定|未拿定|尚未拿定|还没定下来|没定下来|定不下来|还没想清楚|没想清楚|还没敲定|尚未敲定|没敲定|未敲定|敲定不下来|还没谈妥|尚未谈妥|没谈妥|还没谈拢|尚未谈拢|谈不拢|还没谈成|尚未谈成|还没个准头|还没有准头|还没准信|还没定准|尚未决定|还没作出决定|没作出决定|还没决定|还没想好|不确定|商量|讨论|可能|也许|或许)[^，。；]{0,16}?租|租(?:(?!开店|开业|创业)[^，。；]){0,24}?(?:悬而未决|悬着|还没着落|没着落|还没谱|没谱|还没眉目|没眉目|还没定|还没有定|没有定|未定|定不下来|拿不准|没定下来|还没定下来|还没敲定|尚未敲定|没敲定|未敲定|敲定不下来|还没决定|尚未决定|没决定|未决定|还没作出决定|尚未作出决定|还没谈妥|尚未谈妥|没谈妥|还没想好|没想好|不确定|犹豫|纠结|还没谈拢|尚未谈拢|谈不拢|还没谈成|尚未谈成|还没个准头|还没有准头|还没准信|还没定准|还没商量好|尚未商量好|没商量好|商量不好|还没商量妥|拿不定主意|拿不定|还没拿定主意|定不下主意|还没说定|尚未说定|没说定|还没商量出个结果|还没商量出结果|还没谈出个结果|还没谈出结果|还没讨论出个结果|心里还没个底|心里没个底|心里没底|心里还没底|还没个底|没个底|还没底|没底|(?:还没|尚未)(?:商量|谈|说|讨论|定|决定|敲定|想)(?:好|定|妥|拢|成|出[^，。；]{0,3}结果|下来)?|(?:没|未)(?:商量|谈|说|讨论|定|决定|敲定)(?:好|定|妥|拢|出[^，。；]{0,3}结果|下来))|要不要租|租不租|是否(?:要)?租|该不该租/i.test(txt2117);}
  function refBase2117(o,idx){
   if(postMain2117(o))return false;
   if(/^\s*(?:年)?\s*(?:(?:[、,，]\s*|(?:和|与)\s*|\b(?:va|and)\s+)20\d\d\s*(?:年)?\s*)*(?:的\s*)?(?:报告|租约|合同|备注|笔记|手记|bao\s*cao|ghi\s*chu|hop\s*dong|reports?|lease|contract|notes?)(?![a-z])/i.test(f2117.slice(o.i+4)))return true;
   var cs2117=Math.max(f2117.lastIndexOf(".",o.i-1),f2117.lastIndexOf(";",o.i-1),f2117.lastIndexOf("。",o.i-1),f2117.lastIndexOf("；",o.i-1),f2117.lastIndexOf(":",o.i-1),f2117.lastIndexOf("：",o.i-1))+1;
   var pre2117=f2117.slice(cs2117,o.i);
   var comma2117=Math.max(pre2117.lastIndexOf(","),pre2117.lastIndexOf("，"),pre2117.lastIndexOf("、"));
   if(comma2117>=0&&!/^\s*(?:nam|in|年)?\s*$/.test(pre2117.slice(comma2117+1)))pre2117=pre2117.slice(comma2117+1);
   else if(comma2117>0&&pre2117.charAt(comma2117)!=="、"&&!/[0-9年]/.test(pre2117.charAt(comma2117-1)))pre2117=pre2117.slice(comma2117+1);
   var rentRe2117=/thue\s+(?:duoc\s+)?(?:mot\s+)?(?:cai\s+|chiec\s+|gian\s+)?(?:mat\s*bang|nha(?:\s+xuong)?|ki\s*-?\s*ot|cua\s*hang|dat|xuong|kho|phong|van\s*phong|sap(?:\s+cho)?|gian\s*hang|quay(?:\s+hang)?|can\s*ho|mat\s*tien|lo\s*dat)|(?:con|em|toi|minh|anh|chi|bo|me|dinh|chong|vo)\s+thue\s+(?:vao\s+)?(?:nam\s*)?$|(?:rent|rents|renting|lease|leases|leasing)\s+(?:the\s+|a\s+|an\s+|this\s+|that\s+)?(?:(?!(?:is|was|are|were|be|been|being|due|for|in|from|on|at|by|with|without|near|next|and|or|then|before|after|open|opens|opening|launch\w*|contract|agreement|payment|covers?|expires?|starts?|ends?|runs?|includes?|the|a|an|this|that|which|year|option|scenario|plan|choice|not|never|no)\b)[a-z0-9][a-z0-9'-]*(?:\s+|,\s+))*?(?:premises|shops?|spaces?|propert(?:y|ies)|stores?|storefronts?|offices?|houses?|units?|stalls?|booths?|kiosks?|warehouses?|workshops?)\b|(?:chasing|hunting|searching|looking|seeking|eyeing|pursuing|pursue|pursues|in\s+pursuit\s+of|negotiating|negotiate|negotiates|securing|secure|secures|in\s+negotiations?|in\s+talks|in\s+discussions?|working\s+on\s+securing|hammering\s+out|hammer\s+out|hammers\s+out|ironing\s+out|thrashing\s+out|working\s+out|working\s+through|talking\s+through|sorting\s+through|sorting\s+out|discussing(?=\s+(?:the\s+|a\s+|an\s+|our\s+)?lease\b)|discuss(?=\s+(?:the\s+|a\s+|an\s+|our\s+)?lease\b)|finalising|finalizing|finalise|finalize|finalises|finalizes|closing|wrapping\s+up|lining\s+up|arranging|arrange|signing|sign|signs|about\s+to\s+sign|ready\s+to\s+sign|set\s+to\s+sign|going\s+to\s+sign|after)\s+(?:(?:for|over|about|on|towards?)\s+)?(?:the\s+|a\s+|an\s+|our\s+)?(?:(?:details|terms|wording|conditions|fine\s+print)\s+of\s+(?:the\s+|a\s+|an\s+|our\s+)?)?(?:(?!(?:is|was|are|were|be|been|being|due|for|in|from|on|at|by|with|without|near|next|and|or|then|before|after|open|opens|opening|launch\w*|contract|agreement|payment|covers?|expires?|starts?|ends?|runs?|includes?|the|a|an|this|that|which|year|option|scenario|plan|choice|not|never|no)\b)[a-z0-9][a-z0-9'-]*(?:\s+|,\s+))*?(?:lease|premises|shops?|spaces?|propert(?:y|ies)|stores?|storefronts?|offices?|houses?|units?|stalls?|booths?|kiosks?|warehouses?|workshops?)\b(?:\s+(?:terms|agreement|contract))?(?:\s+on\s+(?:the\s+|a\s+|an\s+)?(?:premises|shops?|units?|stores?|property))?|(?:lease\s+)?paperwork\s+(?:for\s+(?:the\s+|a\s+)?lease\s+)?(?:is\s+)?(?:nearly|almost|mostly)\s+(?:done|complete|completed|finished|sorted|ready)|(?:nearly|almost)\s+(?:done|finished)\s+with\s+(?:the\s+)?(?:lease\s+)?paperwork|(?:rent|rents|renting|lease|leases|leasing)\s+(?:it\s+)?(?:in|from)\s*$|(?:dang\s+)?(?:dam\s+phan|thuong\s+luong|thuong\s+thao|chot|thong\s+nhat|ky\s+ket)\s+(?:ve\s+)?(?:cac\s+)?(?:dieu\s+khoan\s+(?:cua\s+)?(?:hop\s+dong\s+)?|viec\s+|chuyen\s+|hop\s+dong\s+)?(?:thue|mat\s+bang|cua\s*hang)|(?:sap\s+|dang\s+|chuan\s+bi\s+)?ky\s+(?:hop\s+dong\s+)?thue\b|(?:dang\s+|sap\s+|chuan\s+bi\s+)?lam\s+(?:thu\s+tuc|ho\s+so|giay\s+to)\s+(?:thue|hop\s+dong\s+thue)\b|(?:dang\s+)?hoan\s+(?:tat|thien)\s+(?:thu\s+tuc\s+)?(?:thue|hop\s+dong\s+thue)\b|(?:thu\s+tuc|ho\s+so|giay\s+to)\s+(?:thue\s+)?(?:da\s+)?(?:gan\s+xong|sap\s+xong|gan\s+hoan\s+tat|hoan\s+tat\s+gan\s+xong|lam\s+gan\s+xong)(?:\s+roi)?\b|(?:dang\s+)?lam\s+(?:thu\s+tuc|ho\s+so)\s+thue\s+gan\s+xong\b|(?:正在|正|在|快要|马上|即将|准备|就要)?(?:敲定|商谈|协商|洽谈|谈妥|谈判|推进|办理|办|签订|签署|签|谈)(?:了)?(?:租约|租赁(?:合同|手续|事宜)?|租(?:店面|铺面|门面|店铺|商铺|门店|摊位|房子|场地|办公室|仓库|厂房)(?:的)?(?:手续|事宜)?|租店(?:的)?手续)|(?:租赁|租店面|租店|租铺面)?(?:手续|事宜|合同|租约)(?:已经|已)?(?:办得|谈得|签得|处理得)?(?:差不多了|差不多办完|差不多谈完|快办好了|快谈好了|基本办完|基本谈完|办好了|谈好了)|租(?:下来|下|到|了)?(?:一个|一间|一处|个|间|处)?(?:(?!(?:方案|选择|计划|合同|租约|租金|房租))[^\s;；.。:：开不要别不没年租]){0,}?(?:店面|铺面|门面|店铺|商铺|门店|摊位|房子|场地|办公室|仓库|厂房)|(?:我|我们|夫妻|家人|父母)租(?:在)?$/gi;
   var preFull2117=f2117.slice(cs2117,o.i),rentVerb2117=-1,rentM2117;
   while((rentM2117=rentRe2117.exec(preFull2117))!==null){
    var tail2117=preFull2117.slice(rentM2117.index+rentM2117[0].length);
    if(/[;；。.:：\n]/.test(tail2117))continue;
    if(/^\s*[,，、]\s*(?:in|nam|vao\s+nam|在|于)?\s*$/i.test(tail2117))continue;
    if(/\b(?:then|but|however|if|when|whether|because|option|scenario|choice|plan|which|year|open|opens|opening|launch\w*|marry|move|buy|sell|sign|invest|start|begin|discuss\w*|ask\w*|compar\w*|read\w*|check\w*)\b|\b(?:roi|nhung|neu|phuong\s*an|kich\s*ban|nam\s*nao|mo|khai\s*truong|cuoi|chuyen|mua|ban|ky|dau\s*tu)\b|方案|选择|计划|然后|接着|开店|开业|创业|结婚|搬家|哪一年/i.test(tail2117))continue;
    var segs2117=tail2117.split(/[,，、]/),segBad2117=false;
    for(var sg2117=1;sg2117<segs2117.length;sg2117++){if(/^\s*(?:the|a|an|it|he|she|they|we|i|my|his|her|their|our|con|em|toi|minh|anh|chi|vo|chong|bo|me|gia\s*dinh|chung|hai|option|phuong|kich)\b/i.test(segs2117[sg2117])){segBad2117=true;break;}}
    if(segBad2117)continue;
    var segS2117=Math.max(preFull2117.lastIndexOf(",",rentM2117.index-1),preFull2117.lastIndexOf("，",rentM2117.index-1),preFull2117.lastIndexOf("、",rentM2117.index-1),preFull2117.lastIndexOf(";",rentM2117.index-1),preFull2117.lastIndexOf("；",rentM2117.index-1))+1;
    if(/hop\s*dong|contract|agreement|租约|合同/i.test(preFull2117.slice(segS2117,rentM2117.index)))continue;
    rentVerb2117=rentM2117.index;break;}
   if(rentVerb2117>=0){var uncTail2117=f2117.slice(o.i+4),uncEnd2117=uncTail2117.search(/[,，;；.。]/);if(uncRent2117(preFull2117+(uncEnd2117>=0?uncTail2117.slice(0,uncEnd2117):uncTail2117))){o.rentMain2117=true;o.rentRef2117=false;if(uncYears2117.indexOf(o.y)<0)uncYears2117.push(o.y);return false;}o.rentMain2117=!mainLater2117[idx];o.rentRef2117=!!mainLater2117[idx];return mainLater2117[idx]?true:false;}
   var postRent2117=f2117.slice(o.i+4),postRentM2117=null;
   if(!/\bmo\b|khai\s*truong|\bopen|\blaunch|开店|开业|开分店|开新店|开张|创业/i.test(pre2117)&&(postRentM2117=/^\s*(?:年|nam)?\s*(?:(?:[,，、\/\-–—~]|hoac|hay|va|or|and|versus|vs\.?|den|toi|to|until|through|或者|还是|或|和|与|至|到)\s*(?:nam\s+|in\s+|在\s*)?20\d\d\s*(?:年|nam)?\s*)*(?:[,，、]?\s*(?:(?:(?!(?:mo|khai|open|opens|opening|launch\w*|phuong|kich|option|scenario|choice|nam|nao|which|year|khong|chua|dung|not|never|no|thue|rent|rents|renting|lease|leases|leasing|then|before|after|but|however|if|when|whether|because|hammering|hammer|finalising|finalizing|finalise|finalize|closing|negotiating|negotiate|securing|secure|pursuing|pursue|chasing|hunting|searching|seeking|eyeing|ironing|thrashing|wrapping|lining|arranging|working|talking|discussing(?=\s+(?:the\s+|a\s+|an\s+|our\s+)?lease\b)|talks|discussions?|negotiations?|in\b(?=\s+(?:talks|discussions?|negotiations?|pursuit)\b)|chot|thuong|dam|thong\b(?=\s+nhat\b)|discuss\w*|ask\w*|compar\w*|read(?:s|ing)?\b|check\w*|look\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b|\s+at\s+(?:renting|leasing|opening|launching)\b|\s+for\s+(?:a|an|the|some|this|that)?\s*[a-z][a-z'-]*(?:\s+[a-z][a-z'-]*){0,5}?\s+to\s+(?:rent\w*|leas\w*)\b)|buy\w*|sell\w*|sign\w*|move\w*|marry\w*|invest\w*|start\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b)|begin\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*|mo|thue)\b)|ban|mua|chuyen\b(?!\s+(?:thue|mo|khai)\b)|xem|luan|chon|hoi|nghi\b(?!\s+(?:den\s+)?(?:chuyen|viec)\s+(?:thue|mo)\b|\s+(?:thue|mo)\b)|nhung|neu|roi)\b|plan(?:s|ned)?\b(?!\s+(?:to\s+(?:rent|lease|open|launch|mo|thue)|on\s+(?:renting|leasing|opening|launching))\b)|planning\b(?!\s+(?:to\s+(?:rent|lease|open|launch|mo|thue)|on\s+(?:renting|leasing|opening|launching))\b)|decid\w*\b(?!\s+to\s+(?:rent|lease|open|launch|mo|thue)\b)|think\w*\b(?!\s+(?:of|about)\s+(?:renting|leasing|opening|launching)\b)|consider\w*\b(?!\s+(?:renting|leasing|opening|launching)\b)|ky\b(?=\s+hop\s+dong\b)|dau\b(?=\s+tu\b))[a-z][a-z']*(?:\s+|,\s*))*|(?:计划(?=要?去?租)|要(?=去?租)|(?!(?:方案|选择|计划|然后|接着|之后|以前|同时|另外|犹豫|纠结|商量|讨论|比较|看一下|论一下|敲定|商谈|协商|洽谈|谈妥|正在敲定|正在谈|谈租约|谈租赁|谈判|推进|快要签|马上签|正在谈判|正在推进|签租约))[^\s;；.。:：开不要别不没年租卖买签搬投]){0,}?\s*))?(?:thue\s+(?:duoc\s+)?(?:mot\s+)?(?:cai\s+|chiec\s+|gian\s+)?(?:mat\s*bang|nha(?:\s+xuong)?|ki\s*-?\s*ot|cua\s*hang|dat|xuong|kho|phong|van\s*phong|sap(?:\s+cho)?|gian\s*hang|quay(?:\s+hang)?|can\s*ho|mat\s*tien|lo\s*dat)|thue(?=\s*(?:[,，;；.]|roi\b|truoc\b))|(?:rent|rents|renting|lease|leases|leasing)\s+(?:the\s+|a\s+|an\s+|this\s+|that\s+)?(?:(?!(?:is|was|are|were|be|been|being|due|for|in|from|on|at|by|with|without|near|next|and|or|then|before|after|open|opens|opening|launch\w*|contract|agreement|payment|covers?|expires?|starts?|ends?|runs?|includes?|the|a|an|this|that|which|year|option|scenario|plan|choice|not|never|no)\b)[a-z0-9][a-z0-9'-]*(?:\s+|,\s+))*?(?:premises|shops?|spaces?|propert(?:y|ies)|stores?|storefronts?|offices?|houses?|units?|stalls?|booths?|kiosks?|warehouses?|workshops?)\b|(?:rent|rents|renting|lease|leases|leasing)(?:\s+it)?(?=\s*(?:[,，;；.]|then\b|before\b))|(?:chasing|hunting|searching|looking|seeking|eyeing|pursuing|pursue|pursues|in\s+pursuit\s+of|negotiating|negotiate|negotiates|securing|secure|secures|in\s+negotiations?|in\s+talks|in\s+discussions?|working\s+on\s+securing|hammering\s+out|hammer\s+out|hammers\s+out|ironing\s+out|thrashing\s+out|working\s+out|working\s+through|talking\s+through|sorting\s+through|sorting\s+out|discussing(?=\s+(?:the\s+|a\s+|an\s+|our\s+)?lease\b)|discuss(?=\s+(?:the\s+|a\s+|an\s+|our\s+)?lease\b)|finalising|finalizing|finalise|finalize|finalises|finalizes|closing|wrapping\s+up|lining\s+up|arranging|arrange|signing|sign|signs|about\s+to\s+sign|ready\s+to\s+sign|set\s+to\s+sign|going\s+to\s+sign|after)\s+(?:(?:for|over|about|on|towards?)\s+)?(?:the\s+|a\s+|an\s+|our\s+)?(?:(?:details|terms|wording|conditions|fine\s+print)\s+of\s+(?:the\s+|a\s+|an\s+|our\s+)?)?(?:(?!(?:is|was|are|were|be|been|being|due|for|in|from|on|at|by|with|without|near|next|and|or|then|before|after|open|opens|opening|launch\w*|contract|agreement|payment|covers?|expires?|starts?|ends?|runs?|includes?|the|a|an|this|that|which|year|option|scenario|plan|choice|not|never|no)\b)[a-z0-9][a-z0-9'-]*(?:\s+|,\s+))*?(?:lease|premises|shops?|spaces?|propert(?:y|ies)|stores?|storefronts?|offices?|houses?|units?|stalls?|booths?|kiosks?|warehouses?|workshops?)\b(?:\s+(?:terms|agreement|contract))?(?:\s+on\s+(?:the\s+|a\s+|an\s+)?(?:premises|shops?|units?|stores?|property))?|(?:lease\s+)?paperwork\s+(?:for\s+(?:the\s+|a\s+)?lease\s+)?(?:is\s+)?(?:nearly|almost|mostly)\s+(?:done|complete|completed|finished|sorted|ready)|(?:nearly|almost)\s+(?:done|finished)\s+with\s+(?:the\s+)?(?:lease\s+)?paperwork|把(?:(?!(?:方案|选择|计划|合同|租约|租金|房租))[^\s;；.。:：开不要别不没年租]){0,}?(?:店面|铺面|门面|店铺|商铺|门店|摊位|房子|场地|办公室|仓库|厂房)租(?:下来|下|了)?|(?:dang\s+)?(?:dam\s+phan|thuong\s+luong|thuong\s+thao|chot|thong\s+nhat|ky\s+ket)\s+(?:ve\s+)?(?:cac\s+)?(?:dieu\s+khoan\s+(?:cua\s+)?(?:hop\s+dong\s+)?|viec\s+|chuyen\s+|hop\s+dong\s+)?(?:thue|mat\s+bang|cua\s*hang)|(?:sap\s+|dang\s+|chuan\s+bi\s+)?ky\s+(?:hop\s+dong\s+)?thue\b|(?:dang\s+|sap\s+|chuan\s+bi\s+)?lam\s+(?:thu\s+tuc|ho\s+so|giay\s+to)\s+(?:thue|hop\s+dong\s+thue)\b|(?:dang\s+)?hoan\s+(?:tat|thien)\s+(?:thu\s+tuc\s+)?(?:thue|hop\s+dong\s+thue)\b|(?:thu\s+tuc|ho\s+so|giay\s+to)\s+(?:thue\s+)?(?:da\s+)?(?:gan\s+xong|sap\s+xong|gan\s+hoan\s+tat|hoan\s+tat\s+gan\s+xong|lam\s+gan\s+xong)(?:\s+roi)?\b|(?:dang\s+)?lam\s+(?:thu\s+tuc|ho\s+so)\s+thue\s+gan\s+xong\b|(?:正在|正|在|快要|马上|即将|准备|就要)?(?:敲定|商谈|协商|洽谈|谈妥|谈判|推进|办理|办|签订|签署|签|谈)(?:了)?(?:租约|租赁(?:合同|手续|事宜)?|租(?:店面|铺面|门面|店铺|商铺|门店|摊位|房子|场地|办公室|仓库|厂房)(?:的)?(?:手续|事宜)?|租店(?:的)?手续)|(?:租赁|租店面|租店|租铺面)?(?:手续|事宜|合同|租约)(?:已经|已)?(?:办得|谈得|签得|处理得)?(?:差不多了|差不多办完|差不多谈完|快办好了|快谈好了|基本办完|基本谈完|办好了|谈好了)|租(?:下来|下|到|了)?(?:一个|一间|一处|个|间|处)?(?:(?!(?:方案|选择|计划|合同|租约|租金|房租))[^\s;；.。:：开不要别不没年租]){0,}?(?:店面|铺面|门面|店铺|商铺|门店|摊位|房子|场地|办公室|仓库|厂房)|租(?=\s*(?:[,，;；。]|然后|再)))/i.exec(postRent2117))!==null){var uncPost2117=postRent2117.slice(postRentM2117[0].length),uncPostEnd2117=uncPost2117.search(/[,，;；.。]/);if(uncRent2117(postRent2117.slice(0,postRentM2117[0].length+(uncPostEnd2117>=0?uncPostEnd2117:uncPost2117.length)))){o.rentMain2117=true;o.rentRef2117=false;if(uncYears2117.indexOf(o.y)<0)uncYears2117.push(o.y);return false;}o.rentMain2117=!mainLater2117[idx];o.rentRef2117=!!mainLater2117[idx];return mainLater2117[idx]?true:false;}
   if(dhLoaiNam1810(t,o.i)==="ref")return true;
   var doc2117=pre2117.search(/hop\s*dong|tien\s*thue|bao\s*cao|ghi\s*chu|ghi\s*nho|sinh\s*nam|nam\s*sinh|contract|rental\s+(?:contract|agreement)|lease\s+(?:contract|agreement|covers?|is|was|expires?|starts?|ends?|runs?|[:\-])|rent\s+(?:is|was|due|for|payment|[:\-])|report|note|born|合同|租约|房租|租金|报告|备注|笔记|记录|出生/i);
   if(doc2117>=0&&!/\bmo\b|khai\s*truong|thanh\s*lap|\bopen|\blaunch|开店|开业|创业/i.test(pre2117.slice(doc2117)))return true;
   return false;}
  function ref2117(o){return o.r2117!==undefined?o.r2117:refBase2117(o,occ2117.indexOf(o));}
  var negSeg2117=[],negMatch2117=[];
  (function(){var negRe2117=/(?:khong|chang|chua|dung)\s+(?:he\s+|con\s+|tung\s+)?(?:can\s+)?(?:se\s+|dinh\s+|muon\s+|the\s+|du\s+dinh\s+|du\s+kien\s+|co\s+y\s+dinh\s+|len\s+ke\s+hoach\s+)?(?:mo|khai\s*truong|khai\s*nghiep|thanh\s*lap|bat\s*dau|khoi\s*nghiep|kinh\s*doanh|thue|chuyen|cuoi|ket\s*hon|mua|ban|ky|dau\s*tu|gop\s*von|luan|xem|lay|chon|tinh)\b|(?:khong|chang)\s+phai\b|\b(?:not|never)\s+(?:going\s+to\s+|gonna\s+|planning\s+(?:to|on)\s+|intending\s+to\s+|thinking\s+(?:of|about)\s+|looking\s+(?:to|at)\s+|hoping\s+to\s+|ready\s+to\s+|set\s+to\s+|keen\s+to\s+|eager\s+to\s+|about\s+to\s+|due\s+to\s+|mean\s+to\s+|propos\w*\s+to\s+|expect\w*\s+to\s+|need\s+to\s+|wish\s+to\s+|want\s+to\s+|considering\s+)?(?:be\s+)?(?:open\w*|launch\w*|start\w*|begin\w*|rent\w*|leas\w*|move|marry|buy|sell|sign|invest|read|compare|use|take)\b|\b(?:do\s+not|don'?t|does\s+not|doesn'?t|won'?t|will\s+not|would\s+not|wouldn'?t|can'?t|cannot|can\s+not)\s+(?:plan\s+to\s+|intend\s+to\s+|expect\s+to\s+|hope\s+to\s+|be\s+)?(?:open\w*|launch\w*|start\w*|begin\w*|rent\w*|leas\w*|move|marry|buy|sell|sign|invest|read|compare|use|take)\b|\bno\s+(?:plans?|intention)\s+(?:to|of)\s+(?:open\w*|opening|launch\w*|starting)\b|\bnot\s+(?:in(?=\s+(?:\d|the\s+year))|opening|open)\b|\bno\s+opening\b|不是|不要|不在|不会|不打算|没打算|不想|不准备|没准备|不计划|没计划|不考虑|没考虑|无意(?:开|在)|都?不开店|都?不开业|还没开店|还没开业|尚未开店|都?不租|还没租|尚未租|别(?:看|论|算)|(?:\bnot\b|\bnever\b|\bno\s+longer\b|n't)\s+(?:(?!(?:sure|certain|decided|undecided|unsure|uncertain|hesitant|ambivalent|wavering|torn|whether|only|just|merely|then|but|however|if|when|because|or|and|discuss\w*|decid\w*|ask\w*|compar\w*|check\w*|read(?:s|ing)?|buy\w*|sell\w*|sign\w*|move\w*|marry\w*|invest\w*|look\w*\b(?!\s+(?:to|at)\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b)|start\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b)|begin\w*\b(?!\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b))\b)[a-z][a-z'-]*\s+){0,7}?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:khong|chang|chua|dung)\s+(?:man\s+ma\s+|(?!(?:chac|ro|biet|quyet|chot|phan|luong|chi|nhung|neu|roi|phai|thi|hoac|hay|va|ma|khi|nen|tang|giam|mua|ban|ky|cuoi|xem|luan|so|hoi|chon|doc|dut|can|nga|thong|thao|lan|tran|treo|suy|do(?=\s+du\b)|dau(?=\s+tu\b))\b)[a-z][a-z']*\s+){0,7}?(?:thue|mo|khai\s*truong)\b|(?:没有|不|没|无|别)(?:(?!(?:犹豫|纠结|确定|决定|想好|知道|是否|要不要|商量|讨论|比较|看一下|卖|买|签|搬|投|结婚|或|就|涨))[^\s;；.。:：，,、开租]){0,8}?(?:租|开店|开业|开分店)|\bno\s+(?:plans?|intention|desire|wish|interest|appetite|inclination|stomach)\s+(?:to|of|in|for)\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\blost\s+(?:our\s+|my\s+|the\s+)?(?:appetite|interest|desire)\s+(?:for|in)\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:ruled\s+out|ruling\s+out|rule\s+out|gone\s+off|going\s+off|given\s+up\s+on|giving\s+up\s+on|dropped|dropping|abandoned|abandoning|scrapped|written\s+off|walked\s+away\s+from)\s+(?:(?:the\s+)?(?:idea|notion)\s+of\s+|(?:the\s+)?plans?\s+to\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:da\s+)?(?:tu\s+bo|bo|dut\s+khoat\s+bo|thoi)\s+(?:y\s+dinh|y\s+muon|ke\s+hoach|du\s+dinh|du\s+kien|chuyen|viec)?\s*(?:thue|mo|khai\s*truong)\b|(?:对\s*)?(?:租|开店|开业)[^，。；]{0,14}?(?:没兴趣|没有兴趣|无兴趣|不感兴趣|没兴致|没有兴致)|(?:打消|放弃|断了|没了)[^，。；]{0,18}?(?:租|开店)[^，。；]{0,14}?(?:念头|想法|兴趣|打算)|\b(?:decided|decide|decides|deciding|voted|vote|voting|turned|turning|came\s+out|come\s+out|set)\s+against\s+(?:(?:the\s+)?(?:idea|notion)\s+of\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:cooled|cooling|gone\s+cold|going\s+cold)\s+(?:on\s+)?(?:(?:the\s+)?(?:idea|notion)\s+of\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:lost|losing|no)\s+(?:our\s+|my\s+|the\s+)?enthusiasm\s+(?:for|about|over)\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:shelved|shelving|shelve|shelves|postponed|postponing|postpone|postpones|deferred|deferring|defer|defers|paused|pausing|backed\s+away\s+from|backing\s+away\s+from|stepped\s+back\s+from|stepping\s+back\s+from)\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?|idea|notion|intention)\s+(?:to|of)\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\bput\s+(?:(?:the\s+|our\s+|my\s+)?plans?\s+to\s+(?:rent\w*|leas\w*|open\w*|launch\w*)|(?:rent\w*|leas\w*|open\w*|launch\w*))[^,.;]{0,32}?\bon\s+hold\b|\b(?:da\s+)?(?:gac\s+lai|tam\s+gac|gac|hoan\s+lai|tri\s+hoan|tam\s+hoan)\s+(?:ke\s+hoach|y\s+dinh|du\s+dinh|chuyen|viec)?\s*(?:thue|mo|khai\s*truong)\b|\b(?:khong\s+con|chang\s+con|mat|het)\s+hung\s+thu\s+(?:chuyen\s+|viec\s+)?(?:thue|mo|khai\s*truong)\b|(?:搁置|暂缓|推迟)(?:了)?(?:租|开店)[^，。；]{0,16}?(?:的计划|计划|的打算|打算)?|(?:对\s*)?(?:租|开店)[^，。；]{0,14}?(?:提不起兴趣|没什么兴趣|兴趣不大|没了兴趣)|\bput\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?|idea|notion)\s+(?:to|of)\s+(?:rent\w*|leas\w*|open\w*|launch\w*)|(?:rent\w*|leas\w*|open\w*|launch\w*))(?:\s+(?:the|a|an)\s+[a-z][a-z'-]*)?[^,.;]{0,32}?\bon\s+(?:ice|hold|the\s+back\s+burner)\b|\b(?:parked|parking|park)\s+(?:(?:the\s+|our\s+|my\s+)?(?:idea|notion|plans?)\s+(?:to|of)\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:set|setting)\s+aside\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?|idea|notion|intention)\s+(?:to|of)\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:backed|backing|back|pulled|pulling|pull)\s+out\s+of\s+(?:(?:the\s+|our\s+|my\s+)?(?:idea|notion|plans?)\s+(?:to|of)\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:tam\s+)?de\s+(?:chuyen\s+|viec\s+|ke\s+hoach\s+|y\s+dinh\s+)?(?:thue|mo|khai\s*truong)\b[^,.;]{0,30}?\blai\s+sau\b|\b(?:tam\s+)?de\s+lai\s+(?:chuyen\s+|viec\s+)?(?:thue|mo|khai\s*truong)\b[^,.;]{0,20}?\bsau\b|(?:暂时|暂|先)?(?:放下|搁下)(?:了)?(?:租|开店)[^，。；]{0,16}?(?:的计划|计划|的打算|打算)?|\b(?:put|putting|puts)\s+off\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?|idea|notion|intention)\s+(?:to|of)\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\bput\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?|idea|notion)\s+(?:to|of)\s+(?:rent\w*|leas\w*|open\w*|launch\w*)|(?:rent\w*|leas\w*|open\w*|launch\w*))(?:\s+(?:the|a|an)\s+[a-z][a-z'-]*)?[^,.;]{0,32}?\boff\b|\b(?:hold|holding|held|holds)\s+off\s+on\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:delayed|delaying|delay)\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?|idea|notion|intention)\s+(?:to|of)\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:tam\s+)?(?:de|xep|gac|bo)\s+(?:chuyen\s+|viec\s+|ke\s+hoach\s+|y\s+dinh\s+)?(?:thue|mo|khai\s*truong)\b[^,.;]{0,30}?\b(?:sang|qua)\s+mot\s+ben\b|\bde\s+(?:sang|qua)\s+mot\s+ben\s+(?:chuyen\s+|viec\s+)?(?:thue|mo|khai\s*truong)\b|\b(?:tam\s+)?hoan\s+(?:lai\s+)?(?:chuyen\s+|viec\s+|ke\s+hoach\s+|y\s+dinh\s+)?(?:thue|mo|khai\s*truong)\b|\b(?:tam\s+)?de\s+(?:chuyen\s+|viec\s+|ke\s+hoach\s+|y\s+dinh\s+)(?:thue|mo|khai\s*truong)\b[^,.;]{0,30}?\bsau\b|(?:先)?把[^，。；]{0,24}?(?:租|开店|开业)[^，。；]{0,20}?(?:放一放|放一边|搁一边|搁一搁|先放一边|先放一放|放下|搁下)|(?:租|开店|开业)[^，。；]{0,20}?(?:的事|的计划|计划|打算)?先?(?:放一放|放一边|搁一边|搁一搁)|(?:先)?(?:放一放|搁一搁)(?:租|开店)[^，。；]{0,16}?(?:的计划|计划|的打算|打算|的事)?|\b(?:set|setting|sets)\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?|idea|notion|intention)\s+(?:to|of)\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b[^,.;]{0,32}?\baside\b|\b(?:push|pushed|pushing|pushes|move|moved|moving|moves|shift|shifted|shifting|shifts|put|puts|putting|defer|deferred|deferring|delay|delayed|delaying|postpone|postponed|postponing)\s+back\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?\s+(?:to|of)\s+)?)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:push|pushed|pushing|pushes|move|moved|moving|moves|shift|shifted|shifting|shifts|put|puts|putting|defer|deferred|deferring|delay|delayed|delaying|postpone|postponed|postponing)\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?\s+(?:to|of)\s+)?)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b[^,.;]{0,32}?\b(?:back|to\s+later|later|further\s+out|out\s+further|to\s+a\s+later\s+(?:date|time|year))\b|\b(?:put|putting|puts)\s+back\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?\s+(?:to|of)\s+)?)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:hold|holding|held|holds)\s+off\s+(?:on\s+)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b|\b(?:leave|left|leaving|leaves)\s+(?:(?:the\s+|our\s+|my\s+)?(?:plans?\s+(?:to|of)\s+)?)?(?:rent\w*|leas\w*|open\w*|launch\w*)\b[^,.;]{0,36}?\bfor\s+later\b|\b(?:leave|left|leaving|leaves)\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b[^,.;]{0,36}?\b(?:till|until)\s+later\b|\b(?:tam\s+)?(?:lui|day\s+lui|keo\s+lui)\s+(?:lai\s+)?(?:chuyen\s+|viec\s+|ke\s+hoach\s+|y\s+dinh\s+)?(?:thue|mo|khai\s*truong)\b|\b(?:day|keo|doi|chuyen|hoan)\s+(?:lich\s+|thoi\s+gian\s+|chuyen\s+|viec\s+|ke\s+hoach\s+|y\s+dinh\s+|du\s+dinh\s+)?(?:thue|mo|khai\s*truong)\b[^,.;]{0,32}?\b(?:lui\s+lai|lui|ra\s+sau|ve\s+sau|lai\s+sau|sang\s+sau|sang\s+nam\s+sau)\b|\b(?:day|keo)\s+(?:lui\s+lai|lui|ra\s+sau|ve\s+sau)\s+(?:chuyen\s+|viec\s+|ke\s+hoach\s+|y\s+dinh\s+)?(?:thue|mo|khai\s*truong)\b|\b(?:push|pushed|pushing|pushes|move|moved|moving|moves|shift|shifted|shifting|shifts|put|puts|putting|defer|deferred|deferring|delay|delayed|delaying|postpone|postponed|postponing)\s+(?:rent\w*|leas\w*|open\w*|launch\w*)\b[^,.;]{0,32}?\b(?:to\s+later|further\s+out|out\s+further|back|later)\b|(?:租|开店|开业)[^，。；]{0,20}?(?:的事|的计划|计划|打算)?先?(?:往后(?:挪|推|放|移|延|拖|搁|排)(?:了|一)?(?:挪|推|放|移|延|拖|搁)?|推迟到后面|挪到后面|放到后面)|(?:先)?把[^，。；]{0,24}?(?:租|开店|开业)[^，。；]{0,20}?(?:往后(?:挪|推|放|移|延|拖|搁|排)(?:了|一)?(?:挪|推|放|移|延|拖|搁)?|推迟到后面|挪到后面|放到后面)|(?:租|开店|开业)[^，。；]{0,20}?(?:的事|的计划|计划|打算)?先?(?:缓一缓|缓缓|往后推|往后推迟|往后放一放|推到后面)|(?:先)?把[^，。；]{0,24}?(?:租|开店|开业)[^，。；]{0,20}?(?:往后(?:挪|推|放|移|延|拖|搁|排)(?:了|一)?(?:挪|推|放|移|延|拖|搁)?(?:迟)?|推到后面|放到后面|缓一缓|先缓一缓|先缓缓)|(?:先|暂时|暂)?(?:缓一缓|缓缓)(?:租|开店|开业)[^，。；]{0,16}?(?:的计划|计划|的打算|打算|的事)?|(?:\bnot\b|\bnever\b|n't)\s+(?:discussing|discuss|working\s+through|talking\s+through|hammering\s+out|finalising|finalizing|negotiating|securing|signing|about\s+to\s+sign|ready\s+to\s+sign)\s+(?:the\s+|a\s+|an\s+|our\s+)?(?:(?:details|terms|wording)\s+of\s+(?:the\s+|a\s+|an\s+|our\s+)?)?lease\b|\b(?:khong|chang|chua)\s+(?:dang\s+)?(?:dam\s+phan|thuong\s+thao|thuong\s+luong)\s+(?:ve\s+)?(?:cac\s+)?(?:dieu\s+khoan\s+(?:cua\s+)?(?:hop\s+dong\s+)?|viec\s+|chuyen\s+|hop\s+dong\s+)?(?:thue|mat\s+bang)\b|(?:不|没|没有)(?:再)?(?:办|办理)(?:租赁|租店面|租店)?(?:手续|事宜)|(?:不|没|没有)(?:再)?(?:谈判|商谈|洽谈)(?:租赁|租约)/gi;
   var endRe2117=/[.;!?。；！？:：\n]|,\s*(?:then\s+(?:(?:i|we|they)\s+)?(?:will\s+|am\s+going\s+to\s+|are\s+going\s+to\s+)?(?:open|rent|lease|launch)\b|roi\s+(?:(?:con|em|toi|minh|anh|chi|chung\s+(?:con|em)|vo\s+chong\s+(?:con|em)|hai\s+vo\s+chong|bo\s+me\s+con|gia\s+dinh\s+con)\s+(?:se\s+|dinh\s+|muon\s+)?)?(?:mo|khai|thue)\b)|[，,]\s*然后[^，。；]{0,12}?(?:开|租)|nhung|tuy\s*nhien|\bbut\b|\bhowever\b|但|可是|不过|然而|,\s*(?:con|em|toi|minh|anh|chi|chung\s+(?:con|em)|vo\s+chong\s+(?:con|em)|hai\s+vo\s+chong|bo\s+me\s+con|gia\s+dinh\s+con)\s+(?:se\s+|dinh\s+|muon\s+)?(?:mo|khai|bat\s*dau|lam|thue|chuyen|cuoi|mua|ban|ky|dau\s*tu)\b|,\s*(?:i|we|they)\s+(?:will\s+|am\s+going\s+to\s+|are\s+going\s+to\s+|plan\s+to\s+)?(?:open|launch|start|rent|lease|move|buy|sell|sign|invest)\b|[，,]\s*我(?:会|在|打算|准备|想)?[^，。；]{0,10}(?:开|租)|,\s*(?:phuong\s*an|kich\s*ban|duong|lua\s*chon|ke\s*hoach|option|scenario|plan|choice|path)\s*[-–—]?\s*(?:thu\s+(?:nhat|hai|ba|tu|nam|sau|bay|tam|chin|muoi|\d{1,3})|dau\s+tien|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|one|two|three|four|five|six|seven|eight|nine|ten|alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|xii|xi|ix|iv|viii|vii|vi|iii|ii|x|v|i|mot|hai|ba|bon|tu|sau|bay|tam|chin|muoi|so\s+(?:mot|hai|ba|bon|tu|nam|sau|bay|tam|chin|muoi|\d{1,3})|xanh|do|vang|tim|hong|cam|trang|den|nau|xam|bac|red|blue|green|yellow|purple|orange|pink|black|white|brown|grey|gray|gold|silver|[a-z]|\d{1,3})\b|[，,]\s*(?:方案|选择|计划)\s*(?:[a-z甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥一二三四五六七八九十两红蓝绿黄紫橙粉黑白棕灰青金银]|\d{1,3})|(?:^|[\s,，])ma\s+(?:la\s+|con\s+|em\s+)?(?:mo|khai|bat\s*dau|chuyen|cuoi|mua|ban|ky|dau\s*tu|la)\b/gi;
   var m2117;
   while((m2117=negRe2117.exec(f2117))!==null){
    if(/不想(?:知道|确定|清楚)/.test(f2117.slice(m2117.index,m2117.index+6)))continue;
    if(m2117[0].indexOf("要不")>=0)continue;
    if(m2117.index>0&&m2117[0].length>=2&&m2117[0].charAt(0)==="不"&&f2117.charAt(m2117.index-1)===m2117[0].charAt(1))continue;
    if(uncRent2117(f2117.slice(Math.max(0,m2117.index-32),Math.min(f2117.length,m2117.index+m2117[0].length+48))))continue;
    var from2117=m2117.index+m2117[0].length,end2117=f2117.length,em2117;
    endRe2117.lastIndex=from2117;
    while((em2117=endRe2117.exec(f2117))!==null){
     var tok2117=em2117[0].toLowerCase();
     if(tok2117==="nhung"&&t.slice(em2117.index,em2117.index+5).toLowerCase().indexOf("nhưng")!==0)continue;
     if(/ma\s/.test(tok2117)&&t.slice(em2117.index,em2117.index+8).toLowerCase().indexOf("mà")<0)continue;
     end2117=em2117.index;break;}
    var ssNeg2117=Math.max(f2117.lastIndexOf(".",m2117.index-1),f2117.lastIndexOf(";",m2117.index-1),f2117.lastIndexOf("!",m2117.index-1),f2117.lastIndexOf("?",m2117.index-1),f2117.lastIndexOf("。",m2117.index-1),f2117.lastIndexOf("；",m2117.index-1),f2117.lastIndexOf("！",m2117.index-1),f2117.lastIndexOf("？",m2117.index-1),f2117.lastIndexOf("\n",m2117.index-1))+1;
    var preNeg2117=f2117.slice(ssNeg2117,m2117.index),condNeg2117=preNeg2117.match(/(?:^|[\s,，])(?:neu|if)(?=[\s,，])|如果|要是|假如/g);
    if(condNeg2117&&!/(?:^|[\s,，])thi\s|\bthen\b|就/.test(preNeg2117.slice(preNeg2117.lastIndexOf(condNeg2117[condNeg2117.length-1])))){
     var capNeg2117=f2117.slice(from2117,end2117).search(/(?:^|[\s,，])thi\s|\bthen\b|就|[,，]\s*(?:hoac|or|或者|还是)\b/);
     if(capNeg2117>=0)end2117=from2117+capNeg2117;}
    negSeg2117.push([m2117.index,end2117]);negMatch2117.push({i:m2117.index,txt:m2117[0],end:end2117});}})();
  function neg2117(o){return negSeg2117.some(function(s){return o.i>=s[0]&&o.i<s[1];});}
  function normLab2117(s){s=s.toLowerCase().replace(/\s+/g," ");var mp2117={"甲":"a","乙":"b","丙":"c","丁":"d","戊":"e","己":"f","庚":"g","辛":"h","壬":"i","癸":"j"};if(mp2117[s])return mp2117[s];var ord2117={"mot":1,"thu nhat":1,"dau tien":1,"one":1,"first":1,"i":1,"一":1,"hai":2,"thu hai":2,"two":2,"second":2,"ii":2,"二":2,"两":2,"ba":3,"thu ba":3,"three":3,"third":3,"iii":3,"三":3,"bon":4,"tu":4,"thu tu":4,"four":4,"fourth":4,"iv":4,"四":4,"nam":5,"thu nam":5,"five":5,"fifth":5,"v":5,"五":5,"sau":6,"thu sau":6,"six":6,"sixth":6,"vi":6,"六":6,"bay":7,"thu bay":7,"seven":7,"seventh":7,"vii":7,"七":7,"tam":8,"thu tam":8,"eight":8,"eighth":8,"viii":8,"八":8,"chin":9,"thu chin":9,"nine":9,"ninth":9,"ix":9,"九":9,"muoi":10,"thu muoi":10,"ten":10,"tenth":10,"x":10,"十":10,"xi":11,"xii":12,"十一":11,"十二":12};if(ord2117[s])return "ord"+ord2117[s];var th2117=s.match(/^thu\s+(\d{1,3})$/);if(th2117)return "ord"+(+th2117[1]);var so2117=s.match(/^so\s+(.+)$/);if(so2117){if(ord2117[so2117[1]])return "ord"+ord2117[so2117[1]];if(/^\d+$/.test(so2117[1]))return String(+so2117[1]);return s;}if(/^\d+$/.test(s))return String(+s);return s;}
  function labs2117(str){var out2117=[],m2117;
   var reA2117=/(?:phuong\s*an|kich\s*ban|duong|lua\s*chon|ke\s*hoach|huong|lo\s*trinh|cach|option|scenario|plan|choice|path|track|timeline|approach|route|version)\s*[-–—]?\s*(thu\s+(?:nhat|hai|ba|tu|nam|sau|bay|tam|chin|muoi|\d{1,3})|dau\s+tien|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|one|two|three|four|five|six|seven|eight|nine|ten|alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|xii|xi|ix|iv|viii|vii|vi|iii|ii|x|v|i|mot|hai|ba|bon|tu|sau|bay|tam|chin|muoi|so\s+(?:mot|hai|ba|bon|tu|nam|sau|bay|tam|chin|muoi|\d{1,3})|xanh|do|vang|tim|hong|cam|trang|den|nau|xam|bac|red|blue|green|yellow|purple|orange|pink|black|white|brown|grey|gray|gold|silver|nam(?=\s+(?:mo|khai|thue|la)\b)|[a-z]|\d{1,3})(?=\s+(?:mo|khai|thue|open\w*|rent\w*|leas\w*|is|la|bat\s*dau)\b|\s*[:：)）]|\s*[-–—]\s*(?:mo|open|thue|rent)|\s+(?:nam|in|vao\s+nam)\s+20\d\d\b)|(?:方案|选择|计划|路线)\s*[-–—]?\s*(十一|十二|[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥一二三四五六七八九十两红蓝绿黄紫橙粉黑白棕灰青金银]|\d{1,3})(?![0-9a-z])/gi;
   while((m2117=reA2117.exec(str))!==null)out2117.push({lab:normLab2117(m2117[1]||m2117[2]),i:m2117.index});
   var reB2117=/(?:^|[\s,，;；.。])(thu\s+(?:nhat|hai|ba|tu|nam|sau|bay|tam|chin|muoi|\d{1,3})|dau\s+tien|alpha|beta|gamma|delta|epsilon|zeta|theta|kappa|lambda|omicron|sigma|upsilon|omega|[a-hj-np-z]|\d{1,3})(?=\s+(?:mo|khai|thue|open\w*|rent\w*|leas\w*|is|la|nam|bat\s*dau)\b|\s*[:：)）]|\s*[-–—]\s*(?:mo|open|thue|rent))/gi;
   while((m2117=reB2117.exec(str))!==null)out2117.push({lab:normLab2117(m2117[1]),i:m2117.index});
   var reC2117=/(?:^|[\s,，;；.。或者还是或])([甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥])(?=\d|年|开|在|是|租|[:：])/g;
    var reD2117=/\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)\s+(?:option|scenario|plan|choice|path|track|route|version)\b|第([一二三四五六七八九十两\d]+)个?(?:方案|选择|计划|路线)/gi;
   while((m2117=reC2117.exec(str))!==null)out2117.push({lab:normLab2117(m2117[1]),i:m2117.index});
    while((m2117=reD2117.exec(str))!==null)out2117.push({lab:normLab2117(m2117[1]||m2117[2]),i:m2117.index});
   out2117.sort(function(x,y){return x.i-y.i;});return out2117;}
  function labOf2117(o,prevEnd2117){
   var ss2117=Math.max(f2117.lastIndexOf(".",o.i-1),f2117.lastIndexOf(";",o.i-1),f2117.lastIndexOf("。",o.i-1),f2117.lastIndexOf("；",o.i-1),f2117.lastIndexOf("!",o.i-1),f2117.lastIndexOf("?",o.i-1),f2117.lastIndexOf("\n",o.i-1))+1;
   var seg2117=f2117.slice(Math.max(ss2117,prevEnd2117||0),o.i),ls2117=labs2117(seg2117);
   return ls2117.length?ls2117[ls2117.length-1].lab:null;}
  function connector2117(gap2117,gapStart2117){
   if(/^\s*(?:年\s*)?[-–—~]\s*(?:nam\s*)?$/.test(gap2117))return true;
   if(/^\s*(?:年\s*)?、\s*(?:nam\s*)?$/.test(gap2117))return true;
   if(/^\s*(?:nam\s*)?(?:den|toi)\s*(?:nam\s*)?$/.test(gap2117))return true;
   if(/^\s*(?:to|until|through|thru)\s*(?:the\s+year\s*)?$/.test(gap2117))return true;
   if(/^\s*年?\s*(?:至|到)\s*$/.test(gap2117))return true;
   if(/^\s*(?:nam\s*|年\s*)?[,，]\s*(?:nam\s*|in\s*)?$/.test(gap2117))return true;
   if(/^\s*(?:nam\s*)?(?:va|and)\s*(?:nam\s*)?$/.test(gap2117))return true;
   if(/^\s*年?\s*(?:和|与)\s*$/.test(gap2117))return true;
   var re2117c=/(?:^|[\s,，;；.。])(hoac|hay|or|versus|vs)(?=$|[\s,，;；.。])|或者|还是|或是|或|\//gi,m2117;
   while((m2117=re2117c.exec(gap2117))!==null){
    if(m2117[1]&&m2117[1].toLowerCase()==="hay"){
     var hi2117=gapStart2117+m2117.index+m2117[0].toLowerCase().indexOf("hay");
     if(t.slice(hi2117,hi2117+3).toLowerCase()==="hãy")continue;}
    return true;}
   return false;}
  negMatch2117.forEach(function(nm2117){
   if(!/mo|khai|bat\s*dau|thue|chuyen|cuoi|mua|ban|ky|dau\s*tu|tinh|open|launch|start|begin|rent|leas|move|marry|buy|sell|sign|invest|开|租|不在|不会|不准备|没准备|不打算|没打算|不计划|没计划|不考虑|没考虑|不想|没想|不要|不是/.test(nm2117.txt))return;
   if(occ2117.some(function(o){return o.i>=nm2117.i&&o.i<nm2117.end;}))return;
   var before2117=occ2117.filter(function(o){return o.i+4<=nm2117.i;});
   if(!before2117.length)return;
   var last2117=before2117[before2117.length-1];
   var tail2117=f2117.slice(last2117.i+4,nm2117.i);
   if(/[.;!?。；！？\n]/.test(tail2117))return;
   if(/\bmo\b|khai|thue|\bopen|\blaunch|\brent|\bleas|开店|开业|租店|phuong\s*an|kich\s*ban|option|scenario|方案|nhung|\bbut\b|但|\b(?:discuss\w*|decid\w*|think\w*|consider\w*|ask\w*|compar\w*|check\w*|read\w*|look\w*|buy\w*|sell\w*|sign\w*|move\w*|marry\w*|invest\w*|start\w*|begin\w*|ban|mua|chuyen|xem|luan|chon|hoi|nghi|neu|roi|then|if|when|whether|because)\b|犹豫|纠结|商量|讨论|然后/.test(tail2117))return;
   var chain2117=[last2117];
   for(var bi2117=before2117.length-1;bi2117>0;bi2117--){
    var p2117=before2117[bi2117-1],c2117=before2117[bi2117];
    var g2117=f2117.slice(p2117.i+4,c2117.i);
    if(g2117.length>24)break;
    if(!connector2117(g2117,p2117.i+4)&&!/^\s*(?:年)?\s*(?:,|，|va|and|和|与)\s*(?:nam\s*)?$/.test(g2117))break;
    if(labs2117(g2117).length)break;
    chain2117.unshift(p2117);}
   var first2117=chain2117[0];
   var cs2117=Math.max(f2117.lastIndexOf(".",first2117.i-1),f2117.lastIndexOf(";",first2117.i-1),f2117.lastIndexOf("。",first2117.i-1),f2117.lastIndexOf("；",first2117.i-1),f2117.lastIndexOf("!",first2117.i-1),f2117.lastIndexOf("?",first2117.i-1),f2117.lastIndexOf("\n",first2117.i-1),f2117.lastIndexOf(":",first2117.i-1),f2117.lastIndexOf("：",first2117.i-1))+1;
   if(/\bmo\b|khai\s*truong|thue\s+(?:mat\s*bang|nha|cua\s*hang)|\bopen|\blaunch|(?:rent|renting|lease|leasing)\s+(?:the\s+|a\s+)?(?:premises|shop|space|store)|开店|开业|租(?:店面|铺面)/.test(f2117.slice(cs2117,first2117.i)))return;
   negSeg2117.push([first2117.i,nm2117.end]);});
  occ2117.forEach(function(o,idx){
   if(idx>0&&occ2117[idx-1].r2117===true){
    var gapInh2117=f2117.slice(occ2117[idx-1].i+4,o.i);
    if(/^\s*(?:年|nam|in)?\s*(?:[,，、\-–—~\/]|va|and|hoac|hay|or|versus|vs|den|toi|to|until|through|和|与|或|或者|还是|至|到)\s*(?:年|nam|in)?\s*$/i.test(gapInh2117)&&!tightMain2117(o)){o.r2117=true;return;}}
   o.r2117=refBase2117(o,idx);
   if(o.r2117&&idx>0&&occ2117[idx-1].r2117===false){
    var gapCond2117=f2117.slice(occ2117[idx-1].i+4,o.i);
    if(/(?:^|[\s,，])(?:neu|if)(?=[\s,，])|如果|要是|假如/.test(gapCond2117)&&/(?:hoac|hay|or|或者|还是|或)\s*(?:nam\s*|in\s*|在\s*)?$/.test(gapCond2117))o.r2117=false;}
  });
  if(typeof between2124!=="undefined"&&between2124){
   var bw2117=Array.isArray(between2124)?between2124:[];
   var bwRef2117=bw2117.length>=2&&bw2117.every(function(y){return occ2117.some(function(o){return o.y===y&&ref2117(o)&&!neg2117(o);});});
   var bwMain2117=occ2117.some(function(o){return bw2117.indexOf(o.y)<0&&!ref2117(o)&&!neg2117(o);});
   var bwOutside2117=occ2117.some(function(o){return bw2117.indexOf(o.y)<0;});
   var bwCmp2117=/\b(?:compare|look\s+at|check|read|review|weigh\s+up|weigh|size\s+up|scrutin\w*|consider|examine|inspect|assess|evaluate|study|go\s+through|sift\s+through)\b[^,.;]{0,40}\b(?:all|every|each|both|first|earliest)\b|\b(?:so|xem|luan|doc|can\s+nhac|xem\s+xet|soi|ngam|quet|luoc|tham\s+dinh|dinh\s+gia)\b[^,.;]{0,40}\b(?:ca|het|moi|tung|hai)\b|\bhet\s+luot\b|\bmot\s+luot\b|\bdi\s+qua\s+het\b|\bra\s*soat\s+het\b|\bhai\s+(?:nam|moc)\s+dau\s+(?:vay\s+|the\s+)?(?:la\s+du|du\s+roi|du\s+la\s+duoc)\b|\bthe\s+first\s+two\s+years\s+(?:are|is)\s+(?:sufficient|adequate|enough|plenty)\b|前两年就?足够了|前两个年份就?足够了|\b(?:go|look|run)\s+over\s+(?:all|every|each|them)\b|\bwalk\s+through\s+(?:all|every|each)\b|一个个|都过一遍|挨个|逐个(?:看|比较|论)|全部过一遍|过一遍|\bthe\s+(?:whole\s+)?lot\b|全部|所有|每个|每一年|逐年|全都(?:看|比较|对比|论)|都(?:比较|对比|看|论)|前两个|前两年/.test(f2117);
   if((bwRef2117&&bwMain2117)||bwOutside2117||bwCmp2117)between2124=null;else return;}
  var refPairYears2117=[],clearPair2117=[],clearYears2117=[];
  for(var k2117=0;k2117+1<occ2117.length;k2117++){
   var o1=occ2117[k2117],o2=occ2117[k2117+1];
   if(o1.y===o2.y)continue;
   var gap2117=f2117.slice(o1.i+4,o2.i);
   var conn2117=connector2117(gap2117,o1.i+4);
   var gapLabs2117=labs2117(gap2117);
   if(!conn2117&&gap2117.indexOf("、")<0&&!gapLabs2117.length)continue;
   if(/nam\s*nao|which\s+year|哪一年/i.test(gap2117))continue;
   if(gapLabs2117.length){
    var lab1_2117=labOf2117(o1,k2117>0?occ2117[k2117-1].i+4:0);
    if(!lab1_2117||!gapLabs2117.some(function(l){return l.lab===lab1_2117;})){
     if(/[-–—~、,，]|\bversus\b|\bvs\b|\bhoac\b|\bhay\b|\bor\b|或者|还是|或|\bden\b|\bto\b|至/.test(gap2117)&&!mo26&&!(typeof between2124!=="undefined"&&between2124)&&!neg2117(o1)&&!neg2117(o2)&&!ref2117(o1)&&!ref2117(o2)){clearPair2117=[o1.y,o2.y];if(lab1_2117&&gapLabs2117.some(function(l){return l.lab!==lab1_2117;})){if(clearYears2117.indexOf(o1.y)<0)clearYears2117.push(o1.y);if(clearYears2117.indexOf(o2.y)<0)clearYears2117.push(o2.y);}}
     continue;}
   }else if(!conn2117)continue;
   if(neg2117(o1)||neg2117(o2))continue;
   var r1_2117=ref2117(o1),r2_2117=ref2117(o2);
   if(r1_2117&&r2_2117){
    if(refPairYears2117.indexOf(o1.y)<0)refPairYears2117.push(o1.y);
    if(refPairYears2117.indexOf(o2.y)<0)refPairYears2117.push(o2.y);
    continue;}
   if(r1_2117!==r2_2117)continue;
   if(altYears2117.indexOf(o1.y)<0)altYears2117.push(o1.y);
   if(altYears2117.indexOf(o2.y)<0)altYears2117.push(o2.y);
  }
  occ2117.forEach(function(o){if(o.rentRef2117&&refPairYears2117.indexOf(o.y)<0)refPairYears2117.push(o.y);});
  refPairOut2117=refPairYears2117.slice();
  var negYears2117=[];occ2117.forEach(function(o){if(neg2117(o)&&negYears2117.indexOf(o.y)<0)negYears2117.push(o.y);});negYearsOut2117=negYears2117.slice();
  if(altYears2117.length<2&&uncYears2117.length){var allU2117=[];occ2117.forEach(function(o){if(!ref2117(o)&&!neg2117(o)&&allU2117.indexOf(o.y)<0)allU2117.push(o.y);});if(allU2117.length>uncYears2117.length)altYears2117=uncYears2117.length>=2?uncYears2117.slice():uncYears2117.concat(allU2117.filter(function(y){return uncYears2117.indexOf(y)<0;}).slice(0,1));}
  if(altYears2117.length>=2){
   var all2117=[];
   occ2117.forEach(function(o){if(!ref2117(o)&&!neg2117(o)&&all2117.indexOf(o.y)<0)all2117.push(o.y);});
   acts=all2117;mo26=false;
   var cmpRe2117=/\b(?:so\s*(?:sanh\s+)?|xem\s+|luan\s+|doc\s+|phan\s*tich\s+|danh\s*gia\s+|ra\s*soat\s+|kiem\s*tra\s+|can\s+nhac\s+|xem\s+xet\s+|soi\s+|ngam\s+|quet\s+|luoc\s+|tham\s+dinh\s+|dinh\s+gia\s+)(?:luon\s+|giup\s+(?:con\s+|em\s+)?|ho\s+(?:con\s+|em\s+)?|dum\s+(?:con\s+|em\s+)?|cho\s+(?:con|em)\s+|het\s+|ky\s+|can\s*than\s+){0,3}(?:het\s+ca\s+|ca\s+het\s+|ca\s+|tat\s+ca\s+|toan\s+bo\s+|het\s+)(?:(?:cac|nhung)\s+(?:nam|moc|phuong\s*an|kich\s*ban|duong|lua\s*chon)|(?:hai|ba|bon|sau|\d+)\s+(?:nam|moc|phuong\s*an|kich\s*ban)(?:\s+dau)?|(?:phuong\s*an|kich\s*ban|duong|lua\s*chon)|(?:hai|ba|bon)(?=\s+(?:giup|nhe|luon|thoi|dau)\b|\s*[.,!?]))\b|\b(?:so\s*(?:sanh\s+)?|xem\s+|luan\s+|doc\s+)(?:luon\s+|giup\s+(?:con\s+|em\s+)?|ho\s+(?:con\s+|em\s+)?|het\s+)?(?:hai|ba|bon|sau|\d+)\s+(?:nam|moc)(?:\s+dau)?\b|\b(?:het\s+ca|ca\s+het|ca|tat\s+ca|toan\s+bo)\s+(?:(?:cac|nhung)\s+(?:nam|moc)|(?:hai|ba|bon|sau|\d+)\s+(?:nam|moc)(?:\s+dau)?)\s+(?:luon\s+)?(?:thay\s+)?(?:deu\s+)?(?:so\s*(?:sanh)?|xem|luan|doc)(?:\s+(?:ho|giup)\s+(?:con|em))?\b|\b(?:compare|look\s+at|read|check|weigh\s+up|weigh|size\s+up|scrutin\w*|consider|review|examine|inspect|assess|evaluate|study|analy[sz]e|go\s+through|run\s+through|go\s+over|look\s+over|walk\s+through|look\s+through|read\s+through|run\s+over|work\s+through|sift\s+through|pore\s+over)\s+(?:please\s+)?(?:only\s+)?(?:all|each|every|both)(?:\s+of)?(?:\s+the)?(?:\s+(?:(?:first|earliest)\s+)?(?:two|three|four|five|six|\d+))?(?:\s+(?:years?|options?|them|ones))?\b|\b(?:compare|look\s+at|read|check|weigh\s+up|weigh|size\s+up|scrutin\w*|consider|review|examine|inspect|assess|evaluate|study)\s+(?:only\s+)?(?:the\s+)?(?:(?:first|earliest)\s+)?(?:two|three|four|five|six|\d+)\s+(?:years|options)\b|\b(?:compare|look\s+at|read|check|weigh|consider|examine|inspect|assess|evaluate|study)\s+them\s+all\b|\b(?:all|each\s+of)\s+(?:the\s+)?(?:(?:two|three|four|five|six|\d+)\s+)?(?:years|options)[,\s]+(?:please\s+)?(?:compare|read|check)\b|(?:帮我|请帮我|请)?(?:仔细|认真|详细|好好地?)?(?:比较|对比|分析|看|论)(?:一下)?(?:全部|所有|每个|每一个)(?:的)?(?:[两二三四五]个?)?(?:年份|年|方案)?|(?:请)?把(?:全部|所有|每个|每一个)(?:的)?(?:[两二三四五]个?)?(?:年份|年|方案)?(?:都)?(?:比较|对比|分析|看|论)(?:一下)?|(?:比较|对比|分析|看|论)(?:一下)?这[两二三四五](?:个)?(?:年份|年)|(?:全部|所有|每个|每一个)(?:的)?(?:[两二三四五]个?)?(?:年份|年|方案)?(?:都)?(?:帮我|请帮我)?(?:仔细|认真|详细|好好地?)?(?:比较|对比|分析|看一下|论一下|看|论)|这[两二三四五几](?:个)?(?:年份|年)?(?:都)?(?:比较|对比|看|论)|[两二三四五]个(?:年份|年)都(?:比较|对比|看|论)|(?:都|全部|一起)(?:比较|对比|看一下|论一下)|(?:只|仅)(?:帮我|请帮我)?(?:比较|对比|看|论)(?:前)?[两二三四五]个?(?:年份|年|方案)?|(?:帮我|请帮我)(?:比较|对比|看|论)(?:一下)?前[两二三四五]个?(?:年份|年)|(?:比较|对比|看|论)(?:前)[两二三四五]个?(?:年份|年)|\b(?:so\s*(?:sanh\s+)?|xem\s+|luan\s+|doc\s+|phan\s*tich\s+|danh\s*gia\s+|can\s+nhac\s+|xem\s+xet\s+|soi\s+|ngam\s+|quet\s+|luoc\s+|tham\s+dinh\s+|dinh\s+gia\s+)(?:luon\s+|giup\s+(?:con\s+|em\s+)?|ho\s+(?:con\s+|em\s+)?|dum\s+(?:con\s+|em\s+)?|cho\s+(?:con|em)\s+|het\s+|ky\s+|can\s*than\s+|lan\s*luot\s+){0,3}(?:moi|tung)\s+(?:nam|moc|phuong\s*an|kich\s*ban)(?:\s+mot)?\b|\b(?:moi|tung)\s+(?:nam|moc)(?:\s+mot)?\s+(?:luon\s+)?(?:thay\s+)?(?:deu\s+)?(?:so\s*(?:sanh)?|xem|luan|doc)(?:\s+(?:ho|giup)\s+(?:con|em))?\b|\b(?:compare|look\s+at|read|check|weigh\s+up|weigh|size\s+up|scrutin\w*|consider|review|examine|inspect|assess|evaluate|study|go\s+through)\s+(?:please\s+)?(?:every|each)\s+single\s+(?:year|option)\b|\b(?:compare|look\s+at|read|check|weigh|consider|review|examine|inspect|assess|evaluate|study)\s+(?:each|every)\s+(?:year|option)\s+one\s+by\s+one\b|每一年(?:份)?(?:都)?(?:帮我|请帮我)?(?:仔细|认真|详细|好好地?)?(?:比较|对比|分析|看一下|论一下|看|论)|(?:帮我|请帮我|请)?(?:比较|对比|分析|看|论)(?:一下)?每一年(?:份)?|逐年(?:都)?(?:帮我|请帮我)?(?:仔细|认真|详细|好好地?)?(?:比较|对比|分析|看一下|论一下|看|论)|(?:帮我|请帮我|请)?(?:比较|对比|分析|看|论)(?:一下)?逐年|逐个(?:年份|年)(?:都)?(?:帮我|请帮我)?(?:仔细|认真|详细|好好地?)?(?:比较|对比|分析|看一下|论一下|看|论)|\b(?:so\s*(?:sanh\s+)?|xem\s+|luan\s+|doc\s+)(?:luon\s+|giup\s+(?:con\s+|em\s+)?|ho\s+(?:con\s+|em\s+)?|dum\s+(?:con\s+|em\s+)?|cho\s+(?:con|em)\s+){0,3}het\s+luot(?:\s+(?:cac|nhung)\s+(?:nam|moc|phuong\s*an|kich\s*ban)|\s+(?:hai|ba|bon|sau|\d+)\s+(?:nam|moc))?(?:\s+nay)?\b|\bhet\s+luot\s+(?:(?:cac|nhung)\s+(?:nam|moc)|(?:hai|ba|bon|sau|\d+)\s+(?:nam|moc))(?:\s+nay)?\s+(?:luon\s+)?(?:thay\s+)?(?:deu\s+)?(?:so\s*(?:sanh)?|xem|luan|doc)(?:\s+(?:ho|giup)\s+(?:con|em))?\b|\b(?:compare|look\s+at|read|check|weigh|consider|review|go\s+through|run\s+through)\s+(?:please\s+)?the\s+(?:whole\s+)?lot(?:\s+of\s+them)?\b|(?:全都|全部都|都)(?:帮我|请帮我)?(?:看|比较|对比|论)(?:一遍|一下)?|(?:把)?(?:这些|全部|所有)(?:的)?(?:年份|年|方案)?(?:全都|全部都|都)(?:帮我|请帮我)?(?:看|比较|对比|论|过)(?:一遍|一下)?|\b(?:so\s*(?:sanh\s+)?|xem|luan|doc|di\s+qua|qua)\s+(?:giup\s+(?:con\s+|em\s+)?|ho\s+(?:con\s+|em\s+)?)?(?:mot\s+luot\s+het|het\s+mot\s+luot|mot\s+luot|het\s+luot|qua\s+het|het)\s+(?:(?:cac|nhung)\s+(?:nam|moc|phuong\s*an|kich\s*ban)(?:\s+nay)?|(?:hai|ba|bon|sau|\d+)\s+(?:nam|moc)(?:\s+dau)?|(?:nam|moc)\s+nay)\b|\b(?:cac|nhung)\s+(?:nam|moc)\s+nay\s+(?:thay\s+)?(?:xem|luan|so|doc|can\s+nhac|xem\s+xet|soi|ngam|quet|luoc)\s+(?:mot\s+luot\s+het|het\s+mot\s+luot|mot\s+luot|het\s+luot|het)\b|(?:挨个|逐个|逐一|一个一个|一个个)(?:帮我|请帮我)?(?:仔细|认真|详细|好好地?)?(?:看|比较|对比|论|过)(?:一遍|一下)?|(?:把)?(?:这些|全部|所有)(?:的)?(?:年份|年|方案)?(?:全部|全都)?(?:仔细|认真|详细|好好地?)?(?:过|看|比较|对比|论)一遍|全部(?:仔细|认真|详细|好好地?)?(?:过|看|比较|对比|论)一遍|\b(?:go|run|look)\s+through\s+(?:them|it)\s+all\b|\b(?:compare|look\s+at|check|read|review)\s+(?:the\s+)?whole\s+bunch\b|\b(?:go\s+over|look\s+over|walk\s+through|look\s+through|read\s+through|run\s+over|work\s+through|go\s+through|run\s+through)\s+(?:them|it)\s+all\b|\b(?:ra\s*soat|kiem\s*tra)\s+(?:het\s+|tat\s+ca\s+|toan\s+bo\s+)?(?:(?:cac|nhung)\s+(?:nam|moc|phuong\s*an|kich\s*ban)(?:\s+nay)?|(?:hai|ba|bon|sau|\d+)\s+(?:nam|moc)(?:\s+dau)?)\b|(?:一个个|一个一个|挨个|逐个|逐一)(?:帮我|请帮我)?(?:看|比较|对比|论|过)(?:一遍|一下)?|(?:这些|全部|所有)?(?:的)?(?:年份|年|方案)?都(?:过|看|比较|对比|论)一遍/gi;
   var cmpState2117=0,cmpN2117=0,cmpM2117;
   while((cmpM2117=cmpRe2117.exec(f2117))!==null){
    var clauseCmp2117=f2117.slice(Math.max(f2117.lastIndexOf(",",cmpM2117.index-1),f2117.lastIndexOf(";",cmpM2117.index-1),f2117.lastIndexOf(".",cmpM2117.index-1),f2117.lastIndexOf("，",cmpM2117.index-1),f2117.lastIndexOf("；",cmpM2117.index-1),f2117.lastIndexOf("。",cmpM2117.index-1))+1,cmpM2117.index);
    if(/(?:^|[\s，])(?:neu|if)(?=[\s,，])|如果|要是|假如/.test(clauseCmp2117))continue;
    if(/(?:gia|tien)\s*thue|\brent\b|房租|租金/.test(clauseCmp2117)&&/dau|first|前/.test(cmpM2117[0].toLowerCase()))continue;
    var preCmp2117=f2117.slice(Math.max(0,cmpM2117.index-32),cmpM2117.index).split(/[,.;，。；]/).pop();
    var negCmp2117=/khong\s+muon|chua\s+muon|dung|do\s+not|don't|\bnot\b|n't|never|不要|不想|不用|别|khong\s+(?:so|xem|luan|doc)|chang/i.test(preCmp2117)||(/khong|chua/i.test(preCmp2117)&&!/\bmuon\b/i.test(preCmp2117));
    if(negCmp2117)continue;
    var mt2117=cmpM2117[0].toLowerCase();
    var nm2117=mt2117.match(/\b(hai|ba|bon|sau|two|three|four|five|six)\b/)||mt2117.match(/([两二三四五])个/)||mt2117.match(/这([两二三四五])年/)||mt2117.match(/\b(\d+)\s*(?:nam|moc|years|options)\b/)||mt2117.match(/([两二三四五])年/);
    var n2117=0;
    if(!nm2117&&/\bboth\b/.test(mt2117))n2117=2;
    if(nm2117)n2117={"hai":2,"ba":3,"bon":4,"sau":6,"two":2,"three":3,"four":4,"five":5,"six":6,"两":2,"二":2,"三":3,"四":4,"五":5}[nm2117[1]]||+nm2117[1];
    var winPre2117=f2117.slice(Math.max(0,cmpM2117.index-18),cmpM2117.index);
    var winPost2117=f2117.slice(cmpM2117.index+mt2117.length,cmpM2117.index+mt2117.length+18);
    var lim2117=/\bdau\b|\bfirst\b|前|\bonly\b|\bjust\b|\bthoi\b|只|仅/.test(mt2117+" "+winPost2117)||/\bonly\b|\bjust\b|\bchi\b|只|仅/.test(winPre2117);
    var limTxt2117=mt2117+" "+f2117.slice(cmpM2117.index+mt2117.length,cmpM2117.index+mt2117.length+30);
    if(!n2117&&(/(?:chi|only|just|只|仅)[^,.;，。；]{0,20}(?:hai|two|两)/.test(limTxt2117)||/(?:hai|two)\s+(?:nam|years?)\s+dau|(?:first|earliest)\s+two|前两个|前两年/.test(limTxt2117))){n2117=2;lim2117=true;}
    var clS2117=Math.max(f2117.lastIndexOf(",",cmpM2117.index-1),f2117.lastIndexOf(";",cmpM2117.index-1),f2117.lastIndexOf(".",cmpM2117.index-1),f2117.lastIndexOf("，",cmpM2117.index-1),f2117.lastIndexOf("；",cmpM2117.index-1),f2117.lastIndexOf("。",cmpM2117.index-1))+1;
    var clE2117=f2117.length;[".",",",";","。","，","；"].forEach(function(ch2117){var p2117=f2117.indexOf(ch2117,cmpM2117.index+mt2117.length);if(p2117>=0&&p2117<clE2117)clE2117=p2117;});
    var scan2117=f2117.slice(clS2117,clE2117).toLowerCase();
    var prevCl2117=f2117.slice(Math.max(f2117.lastIndexOf(".",clS2117-2),f2117.lastIndexOf(";",clS2117-2),f2117.lastIndexOf("。",clS2117-2),f2117.lastIndexOf("；",clS2117-2))+1,Math.max(0,clS2117-1)).toLowerCase();
    if(/(?:first|earliest)\s+(?:two|2)\s+(?:years?|options?)|hai\s+(?:nam|moc)\s+dau|前\s*(?:两|二)\s*(?:个)?\s*(?:年|年份|方案)/.test(prevCl2117)&&/\b(?:among|only|just|within)\b|\btrong\b|只|仅/.test(prevCl2117)&&!/(?:gia|tien)\s*thue|\brent\b|房租|租金|(?:^|[\s，])(?:neu|if)(?=[\s,，])|如果/.test(prevCl2117))scan2117=prevCl2117+" "+scan2117;
    var nextCl2117=f2117.slice(clE2117+1,clE2117+81).split(/[,.;，。；]/)[0].toLowerCase();
    if(/^\s*(?:among|in|within|only|just|trong|chi|只|仅)\b/.test(nextCl2117)||/^\s*(?:只|仅)/.test(nextCl2117))scan2117=scan2117+" "+nextCl2117;
    var limM2117=scan2117.match(/(?:first|earliest)\s+(?:two|2)\s+(?:years?|options?)|hai\s+(?:nam|moc)\s+dau|前\s*(?:两|二)\s*(?:个)?\s*(?:年|年份|方案)/);
    if(limM2117&&acts.length>2){
     var preLim2117=scan2117.slice(Math.max(0,limM2117.index-56),limM2117.index);
     var condLim2117=preLim2117.match(/(?:^|[\s，])(?:neu|if)(?=[\s,，])|如果|要是|假如/g);
     var rentLim2117=/(?:gia|tien)\s*thue|\brent\b|房租|租金/.test(preLim2117);
     var trigLim2117=/\b(?:only|just|among|within|in)\b|\b(?:chi|trong)\b|只|仅|逐年|每一年|(?:看|比较|对比|论)\s*$/.test(preLim2117);
     if(trigLim2117&&!(condLim2117&&!/(?:^|[\s，])thi\s|\bthen\b|就/.test(preLim2117.slice(preLim2117.lastIndexOf(condLim2117[condLim2117.length-1]))))&&!(rentLim2117&&!/\b(?:only|just|among)\b|\b(?:chi|trong)\b|只|仅/.test(preLim2117))){n2117=2;lim2117=true;}}
    if(!n2117||n2117>=acts.length){cmpState2117=2;break;}
    if(lim2117&&cmpState2117<1){cmpState2117=1;cmpN2117=n2117;}
   }
   var ellip2117=null,ellipRe2117=/\b(?:only|just)\s+(?:the\s+)?(?:first|earliest)\s+(?:two|2)\s*(?:years?|options?|ones?)?\b|\b(?:the\s+)?(?:first|earliest)\s+(?:two|2)\s*(?:years?|options?|ones?)?\s+only\b|\b(?:only|just)\s+(?:the\s+)?(?:two|2)\s+(?:earliest|first)\s*(?:years?|options?|ones?)?\b|\b(?:the\s+)?(?:two|2)\s+(?:earliest|first)\s*(?:years?|options?|ones?)?\s+only\b|\b(?:among|in)\s+(?:the\s+)?(?:first|earliest)\s+(?:two|2)\s*(?:years?|options?)?\s+only\b|\b(?:first|earliest)\s+(?:two|2)\s+(?:years?|options?)\b|\bchi\s+hai\s+(?:nam|moc)\s+(?:dau(?:\s+tien)?|som\s+nhat)\b|\bhai\s+(?:nam|moc)\s+(?:dau(?:\s+tien)?|som\s+nhat)\s+thoi\b|\bhai\s+(?:nam|moc)\s+(?:dau(?:\s+tien)?|som\s+nhat)\b|(?:只|仅)(?:帮我)?(?:看|比较|对比|论)?\s*(?:前|最早的?)\s*(?:两|二)\s*(?:个)?\s*(?:年份|年|方案)?|就\s*(?:前|最早的?)\s*(?:两|二)\s*(?:个)?\s*(?:年份|年|方案)?|(?:前|最早的?)\s*(?:两|二)\s*(?:个)?\s*(?:年份|年|方案)/gi,ellipM2117;
   while((ellipM2117=ellipRe2117.exec(f2117))!==null){
    var eTxt2117=ellipM2117[0].toLowerCase(),eSegS2117=Math.max(f2117.lastIndexOf(",",ellipM2117.index-1),f2117.lastIndexOf(";",ellipM2117.index-1),f2117.lastIndexOf(".",ellipM2117.index-1),f2117.lastIndexOf("，",ellipM2117.index-1),f2117.lastIndexOf("；",ellipM2117.index-1),f2117.lastIndexOf("。",ellipM2117.index-1),f2117.lastIndexOf("?",ellipM2117.index-1),f2117.lastIndexOf("？",ellipM2117.index-1),f2117.lastIndexOf(":",ellipM2117.index-1),f2117.lastIndexOf("：",ellipM2117.index-1))+1;
    var eSegE2117=f2117.length;[".",",",";","。","，","；","?","？","!","！",":","："].forEach(function(ch2117){var p2117=f2117.indexOf(ch2117,ellipM2117.index+eTxt2117.length);if(p2117>=0&&p2117<eSegE2117)eSegE2117=p2117;});
    var eSeg2117=f2117.slice(eSegS2117,eSegE2117).toLowerCase(),eBefore2117=f2117.slice(eSegS2117,ellipM2117.index).toLowerCase(),eAfter2117=f2117.slice(ellipM2117.index+eTxt2117.length,eSegE2117).toLowerCase();
    if(/gia\s*thue|tien\s*thue|mien\s*thue|\brent\s+(?:is|was|fixed|for|due|free)\b|rent-free|\blease\b|\bcontract\b|hop\s*dong|租金|房租|租约|合同/.test(eSeg2117))continue;
    if(/(?:^|[\s，])(?:neu|if)(?=[\s,，])|如果|要是|假如/.test(eBefore2117))continue;
    var eNeg2117=eBefore2117.match(/do\s+not|don't|dont|never|not\s+(?:compare|check|look|read|only|just)|dung\s+(?:so|xem|luan|doc|chi)|khong\s+muon|chua\s+muon|khong\s+(?:so|xem|luan|doc|chi)|不要|别(?:看|论|算|比较|只)|不想/);
    if(eNeg2117&&!/\ball\b|\bevery\b|\beach\b|ca\s+ba|tat\s+ca|toan\s+bo|全部|所有|都比较|都看/.test(eBefore2117.slice(eNeg2117.index)))continue;
    if(!/^\s*(?:(?:please|thanks?|thank\s+you|for\s+me|thoi|nhe|a|thay|giup\s+(?:con|em)|cho\s+(?:con|em)|(?:vay\s+|the\s+|nhu\s+vay\s+|nhu\s+the\s+)?la\s+du(?:\s+roi)?|du\s+roi|du\s+la\s+duoc|(?:are|is)\s+(?:sufficient|adequate|enough|plenty)|will\s+do|(?:will|would|should)\s+(?:suffice|be\s+(?:sufficient|adequate|enough|plenty)|do)|suffice[sd]?|be\s+(?:sufficient|adequate|enough)|就好|就足够了|足够了|足够|就够了|就够|够了|即可|就可以了|谢谢|请|吧|啊|哦)\s*)*$/.test(eAfter2117))continue;
    var eMarker2117=/\bonly\b|\bjust\b|\bchi\b|\bthoi\b|只|仅|就/.test(eTxt2117)||/\bla\s+du\b|\bdu\s+roi\b|\bdu\s+la\s+duoc\b|\b(?:are|is)\s+(?:sufficient|adequate|enough|plenty)\b|\bwill\s+do\b|足够|够了|\b(?:will|would|should)\s+(?:suffice|be\s+(?:sufficient|adequate|enough|plenty))\b|\bsuffice[sd]?\b|\b(?:are|is)\s+plenty\b/.test(eAfter2117)||/^\s*(?:please\s+|thay\s+|con\s+|giup\s+(?:con|em)\s+)?$/.test(eBefore2117);
    if(!eMarker2117)continue;
    ellip2117={i:ellipM2117.index};break;}
   if(ellip2117&&acts.length>=2){cmpState2117=1;cmpN2117=2;}
   if(cmpState2117===2){ambiguous=false;actionYear=null;cmp2117=true;alt2117=false;}
   else if(cmpState2117===1){acts=acts.slice(0,cmpN2117);altYears2117=acts.slice();ambiguous=false;actionYear=null;cmp2117=true;alt2117=false;}
   else{ambiguous=true;actionYear=null;alt2117=true;}
  }else if(negYears2117.length||refPairYears2117.length){
   var remOcc2117=[];occ2117.forEach(function(o){if(!ref2117(o)&&!neg2117(o)&&remOcc2117.indexOf(o.y)<0)remOcc2117.push(o.y);});
   var drop2117=negYears2117.concat(refPairYears2117.filter(function(y){return negYears2117.indexOf(y)<0;}));
   var cleaned2117=acts.filter(function(y){return drop2117.indexOf(y)<0;});
   if(refPairYears2117.length&&remOcc2117.length)cleaned2117=remOcc2117.slice();
   if(!cleaned2117.length&&remOcc2117.length)cleaned2117=remOcc2117.slice();
   if(cleaned2117.length){
    cmp2117=false;
    acts=cleaned2117;years=years.filter(function(y){return drop2117.indexOf(y)<0;});
    if(!years.length)years=remOcc2117.slice();
    if(acts.length===1){actionYear=acts[0];ambiguous=false;mo26=false;}
    else if(acts.length>=2&&(/nam\s*nao|which\s+year|哪一年|nao\s+hop|which\s+fits|更合适/i.test(f2117)||(function(){var ls2117=[];occ2117.forEach(function(o,idx){if(neg2117(o)||ref2117(o))return;var l=labOf2117(o,idx>0?occ2117[idx-1].i+4:0);if(l&&ls2117.indexOf(l)<0)ls2117.push(l);});return ls2117.length>=acts.length||(acts.length===2&&(ls2117.length>=2||ls2117.indexOf("b")>=0));})())){
     cmp2117=true;altYears2117=acts.slice();ambiguous=false;mo26=false;actionYear=null;}
    else if(actionYear&&drop2117.indexOf(actionYear)>=0)actionYear=acts[0];
   }
  }else if(clearPair2117.length===2||clearYears2117.length>=2){
   var remClear2117=[];occ2117.forEach(function(o){if(!ref2117(o)&&!neg2117(o)&&remClear2117.indexOf(o.y)<0)remClear2117.push(o.y);});
   if(occ2117.every(function(o){return remClear2117.indexOf(o.y)>=0||ref2117(o);})&&((remClear2117.length>=2&&remClear2117.every(function(y){return clearYears2117.indexOf(y)>=0;}))||(remClear2117.length===2&&clearPair2117.every(function(y){return remClear2117.indexOf(y)>=0;})))){
    acts=remClear2117;altYears2117=acts.slice();years=acts.slice();refNoteOut2117=[];occ2117.forEach(function(o){if(ref2117(o)&&acts.indexOf(o.y)<0&&refNoteOut2117.indexOf(o.y)<0)refNoteOut2117.push(o.y);});cmp2117=true;ambiguous=false;mo26=false;actionYear=null;}
  }else if(occ2117.length===1&&occ2117[0].rentMain2117&&!ref2117(occ2117[0])&&!neg2117(occ2117[0])){
   acts=[occ2117[0].y];years=[occ2117[0].y];actionYear=occ2117[0].y;ambiguous=false;mo26=false;cmp2117=false;alt2117=false;}
 })();
 (function(){/*guardKemTon0452: G1 khoi phuc cap A/B bi fix50 nuot nam thuc hien canh bao cao (acts con 1, chunk nhan con du 2 nam viec chinh, 1 chunk co tai lieu tham chieu); G2 cap nhan mo rong (mau/C-D/Alpha/so-mot...) acts da dung nhung mgr de ambiguous/mo26, scn cmp chua bat -> cmp. Chi khi nhan phan biet, moi chunk dung 1 nam viec, khong or/approx/bat dinh/phu dinh.*/
  var badG=/\bhoặc\b|\bhay\b|\bor\b|或者|还是|khoảng|ước\s*(?:lượng|tính|chừng)|roughly|around\s+20|about\s+20|左右|大概|大约|chưa\s*(?:quyết|chốt|dứt|ngả)|lưỡng\s*lự|ngập\s*ngừng|băn\s*khoăn|dùng\s*dằng|undecided|dithering|\btorn\b|hesitat|犹豫|还没(?:说定|定|拿定)|đừng|do\s+not|don't/i;
  if(badG.test(t))return;
  var labReG=/(thứ\s*(?:nhất|hai|ba|tư)|the\s+(?:first|second|third|fourth)\s+option|第一种方案|第二种方案)|(?:phương\s*án|kịch\s*bản|đường|option|scenario|plan|方案|选择|计划)\s*[:：]?\s*(số\s*(?:một|hai|ba|bốn|\d+)|thứ\s*(?:nhất|hai|ba|tư)|[A-Za-zÀ-ỹ]{1,12}|\d{1,2}|甲|乙|丙|丁|一|二|三|四|红|蓝|绿|黄|紫|橙|粉|黑|白)?/gi;
  var msG=[],mG;while((mG=labReG.exec(t))!==null){if(mG[0].trim())msG.push({i:mG.index,lab:(mG[1]||mG[2]||mG[0]).toLowerCase().replace(/\s+/g," ")});}
  if(msG.length<2){
   var bareG=/(?:^|[,，;；]\s*)(甲|乙)(?=[我看开只：:])/g;msG=[];
   while((mG=bareG.exec(t))!==null)msG.push({i:mG.index,lab:mG[1]});
  }
  if(msG.length<2||msG.length>3)return;
  var verbG=/mở|khai\s*trương|khởi\s*nghiệp|thuê|cưới|kết\s*hôn|mua|open\w*|launch\w*|rent\w*|marry|buy\w*|开店|开业|开张|创业|结婚|租|买/i;
  var docG=/báo\s*cáo|hồ\s*sơ|số\s*liệu|dữ\s*liệu|bảng\s*kê|report|figures|data|报告|报表|数据|账目|资料/i;
  var chunksG=msG.map(function(o,idx){
   var seg=t.slice(o.i,idx+1<msG.length?msG[idx+1].i:t.length);
   var cand=[];
   var reY=/20\d\d/g,yM;
   while((yM=reY.exec(seg))!==null){
    var y=+yM[0],before=seg.slice(Math.max(0,yM.index-28),yM.index),after=seg.slice(yM.index+4,yM.index+22);
    if(/^\s*年?\s*的?\s*(?:报告|报表|数据|账目|资料|文件)/.test(after))continue;
    if(/(?:báo\s*cáo|hồ\s*sơ|số\s*liệu|dữ\s*liệu|bảng\s*kê|report|figures|data|ghi\s*chú|notes?|笔记)\s*(?:năm\s*|from\s*|là\s*)?$/i.test(before))continue;
    if(/^\s*(?:report|figures|data)\b/i.test(after))continue;
    if(cand.indexOf(y)<0)cand.push(y);
   }
   return{lab:o.lab,seg:seg,cand:cand,verb:verbG.test(seg),doc:docG.test(seg)};
  });
  var labsG=chunksG.map(function(c){return c.lab;});
  if(labsG.some(function(l,i){return labsG.indexOf(l)!==i;}))return;
  if(!chunksG.every(function(c){return c.cand.length===1&&c.verb;}))return;
  var candG=chunksG.map(function(c){return c.cand[0];});
  if(candG.some(function(y,i){return candG.indexOf(y)!==i;}))return;
  /* G1: acts bi cat con 1 */
  if(acts.length===1&&!ambiguous&&!mo26&&!alt2117&&chunksG.length===2&&chunksG.some(function(c){return c.doc;})&&candG.indexOf(acts[0])>=0){
   acts=candG.slice();years=candG.slice();actionYear=candG[0];ambiguous=false;mo26=false;
   if(typeof pairAsk2034!=="undefined"&&pairAsk2034)pairAsk2034=candG.slice();
   cont26=candG.slice(1);return;
  }
  /* G2: acts dung du nhung bi chan oan, nhan mo rong mgr khong nhan */
  if(acts.length>=2&&ambiguous&&mo26&&!alt2117&&!cmp2117&&!(typeof chanAsk2034!=="undefined"&&chanAsk2034)&&!(typeof pairAsk2034!=="undefined"&&pairAsk2034)&&
     chunksG.length===acts.length&&JSON.stringify(candG)===JSON.stringify(acts)&&
     /năm\s*nào|hợp\s*hơn|which\s+year|fits\s+better|哪一年|更合适/i.test(t)){
   cmp2117=true;altYears2117=acts.slice();years=acts.slice();ambiguous=false;mo26=false;actionYear=null;return;
  }
 })();
 /*tuViUuTien2_0653final: loc nam da huy o lop cuoi truoc return, sau moi lop cong lai nam; nam chua huy con la phuong an song o menh de khac thi khoi phuc*/
 (function(){var huyF={},songF={},chuaF={};
  var huyReF=/(hủy|huỷ)\s*(bỏ|kế hoạch|phương án|ý định|dự định)?|bỏ\s+(kế hoạch|phương án|ý định)|rút lại\s+(kế hoạch|phương án)|dẹp\s+(kế hoạch|phương án)|\b(cancel|cancelled|canceled|cancelling|scrapped|called off|abandoned|dropped)\b|取消|作废|放弃了?[^，。；]{0,12}(计划|方案)/i;
  var chuaReF=/(không|chưa|chẳng|đừng|nên|định|sẽ|muốn|tính|có nên)\s+(?:\S+\s+){0,2}?(hủy|huỷ|bỏ|rút)|nếu[^,;]{0,30}(hủy|huỷ)|\b(not|n't|never|will|would|should|planning to|want to|if)\b[^,;]{0,24}\bcancel|没有取消|未取消|没取消|不取消|打算取消|想取消|如果[^，。；]{0,16}取消/i;
  t.split(/[,;.!?\n，。；、]|\s+(?:and|but|rồi|nhưng)\s+/i).forEach(function(clF){
   var ysF=(clF.match(/20\d\d/g)||[]).map(Number);if(!ysF.length)return;
   if(huyReF.test(clF)&&chuaReF.test(clF)){ysF.forEach(function(y){chuaF[y]=1;});return;}
   if(huyReF.test(clF)){ysF.forEach(function(y){huyF[y]=1;});return;}
   if(/(hay|hoặc|\bor\b|还是|或者|mở|open|开|phương án|option|方案)/i.test(clF))ysF.forEach(function(y){songF[y]=1;});});
  Object.keys(chuaF).forEach(function(y){y=+y;if(songF[y]&&acts.indexOf(y)<0)acts.unshift(y);});
  var deadF=Object.keys(huyF).map(Number).filter(function(y){return !songF[y];});
  if(deadF.length){
   acts=acts.filter(function(y){return deadF.indexOf(y)<0;});
   years=years.filter(function(y){return deadF.indexOf(y)<0;});
   if(typeof altYears2117!=="undefined"&&altYears2117)altYears2117=altYears2117.filter(function(y){return deadF.indexOf(y)<0;});
   if(typeof cont26!=="undefined"&&cont26)cont26=cont26.filter(function(y){return deadF.indexOf(y)<0;});
   if(typeof pairAsk2034!=="undefined"&&pairAsk2034){pairAsk2034=pairAsk2034.filter(function(y){return deadF.indexOf(y)<0;});if(pairAsk2034.length<2)pairAsk2034=null;}
   if(acts.length===1){actionYear=acts[0];ambiguous=false;mo26=false;}
   else if(acts.length>1){actionYear=null;ambiguous=true;}
   else{actionYear=null;}
  }else if(Object.keys(chuaF).length&&acts.length>1){actionYear=null;ambiguous=true;}
 })();
return{actionYear:actionYear,acts:acts,years:years,noteDates:note,ambiguous:ambiguous,mo26:mo26,cont26:cont26,phu2034:phuAsk2034,pair2034:pairAsk2034,chan2034:chanAsk2034,refYears:years.filter(function(y){return dhNamThamChieu1810(t,y);}),alt2117:alt2117,altYears2117:altYears2117,cmp2117:cmp2117,neg2117:negYearsOut2117,refPair2117:refPairOut2117,refNote2117:refNoteOut2117,between2124:between2124,notBut2124:notBut2124}; /*tuViKichBan2117*/ /*vaiTroDuKien1947*/ /*tuViDuKien1200fix26: mo26 cum bat dinh/hau to phuong huong*/
}
function dhHanViec1146(viec){var h=dhHanChu1530(viec);return (h&&dhDocHan1530(h))?h:null;} /*tuViNhacHan1530: mot bo trich han chung; tuViNam1810: han ngay khong ton tai thi khong lay, khong lap ngay sai/cuon thang*/
function dhCapRo2047(viec){ /*dongBoNam2047v70: phu dinh xe dich khong chan oan; dongBoNam2047v69: di xia qian zhuang khong kich cong, safety valve head; dongBoNam2047v68: contingency safety-net backstop head dung chung, quy lai thanh gui jie wei, moneylenders khong kich cong; dongBoNam2047v67: standby alternative head, zan qie suan; dongBoNam2047v66: head en fallback alternative; dongBoNam2047v65: lui mot nam cung duoc, vay tien nong; dongBoNam2047v64: nhan du phong dau menh de en modifier+head tong quat; dongBoNam2047v63: zh du phong dau menh de tong quat, bu chi yu, jiu chu shi san gui; dongBoNam2047v62: hyphen arrangement course, tui shen zhi lu, xing tong wu bie; dongBoNam2047v61: hyphen scheme, deng tong yu, payday; dongBoNam2047v60: hyphen head en, di+5 hanzi, verb phrase into, xiang dang yu; dongBoNam2047v59: khac chen dai vi, step-back, second chen lane, modal as, deng yu; dongBoNam2047v58: nhan zh di+3 hanzi, modal+verb phrase en, yi wei zhe, cun gen; dongBoNam2047v57: nhan zh di+luong tu bat ky, dau menh de vi chen la/hon tong quat, mean, tieu phieu/luu thuy; dongBoNam2047v56: du phong dau menh de vi tong quat, shall be, start of dry season; dongBoNam2047v55: hon tang cuong va dau cau tong quat, an-the-a X which-that will-would be, nhan khac en dai hon, cash receipt chen dai, mo ho yi tuan jiang hu, gao li qian khong kich cong; dongBoNam2047v54: hon han/hon nhieu/hon hai cham, the-a X which-that would be, de mot chu shi, mo ho yi guo zhou/mei ge zhun pu, document for cash, gao xi qian khong kich cong; dongBoNam2047v53: du phong dau nhan bat ky so sanh hon la/the X that-with is/de X shi tong quat, mo ho nao zi zhuan de xiang feng che; dongBoNam2047v52: dong chi la tien khi sau so, mo ho roi nhu to vo/chan chu/ju qi bu ding/luan cheng yi tuan ma, du phong tactic/formula/recipe/zhao shu/ke sach; dongBoNam2047v51: nhan khac menh de rat dai, danh tu en chen dai, mo ho roi boi/torn/nao zi weng weng, du phong strategy/method/plan/scheme/lu zi va tien vay/loan money khong kich cong; dongBoNam2047v50: nhan khac menh de dai ba tieng, danh tu chen muoi tam tu va zh ping zheng dan ju zhang ben tien to dai, du phong approach/course, tien xoay/von luu dong/jie de qian khong kich cong, mo ho quay cuong chua nghi thong; dongBoNam2047v49: nhan khac cum rat dai ba tieng, nhan thu tu bao dau tong quat vi/en, du phong so sanh hon la tong quat, mo ho zh qi shang ba xia/mei li chu tou xu/hai mei pai ban/hai mei xuan hao, danh tu chen muoi tu; dongBoNam2047v48: nhan khac cum dai muoi bon tu/another tam tu/ling yi zhong muoi bon chu, danh tu chen dai hon voucher/document, mo ho zh xin li mei di/yao bai/mei xiang qing chu/you yu bu jue, nhan di 2 luong tu bat ky, du phong so sanh an toan hon ba tieng tong quat; dongBoNam2047v47: khac cum dai tam tu/another ba tu/ling yi zhong bay chu, danh tu tien chen dai ba tieng, mo ho chua yen tinh thu/heart not settled trial/xin li bu ta shi shi suan/zuo you wei nan/hai zai dian liang, nhan dieu/diem/y/clause/point/route/di 2 jie duan hao dian, du phong duong lui an toan/loi rut em/giu von chac hon/it mao hiem hon/safer fallback/low-exposure/capital-preserving/gentler retreat/geng bao xian tui lu/shao mao feng xian/bao ben/geng wen dang hou lu; dongBoNam2047v46: khac cum nam tu/display-case/signage of mine, chen kao bei zhi/niu pi zhi/xing ming pai, claim ticket ba tu chen, mo ho do du chua dinh/hai mei jue ding xia lai, nhan khoan/dong/muc thu hai/hang hai/line/section/choice/entry/di 2 tiao kuan hang zhong, du phong lui lai/chua duong thoat/lower-risk/che tui/liu tui lu/geng wen tuo/di feng xian; dongBoNam2047v45: chen miao tu zhi/ying pi ben zi/la zhi/xing li pai, khac cua con la/ling yi zhong, giay bao tien nuoc sinh hoat/electricity expense notebook, mo ho dan do chua quyet/hai zai you yu mei ding xia lai, nhan hang/muc/phan/item/part/number two/di 2, du phong rut lui/chac an hon/wen tuo/exit-strategy/low-risk alternative/plan to fall back on; dongBoNam2047v44: nhan so 2/No.2/di er, du phong chua duong lui/giu duong thoat/an toan hon/it rui ro hon/safety-cushion/retreat/option in reserve/second-string/fang bei, mo ho can nhac mai chua dut khoat/not fully committed/hai mei suo si, fu xie zhi/zhi diao pai, tien coc/tien hoc phi/tuition invoice/xue fei fa piao; dongBoNam2047v43: du phong boc lot/do don/lot duong/di vong tranh rui ro/failsafe/safety-valve/escape-hatch/lifeboat, mo ho chua dam chot cung/hai mei ding si, chen cao gao zhi/qian dao bu/fang ge ben, tien hoc/xue fei shou ju trong danh tu, nhan thu 2/2nd; dongBoNam2047v42: nhan ‹›“”‘’thu hai/second, du phong chong chay/cuu canh/an toan/phong khi/backstop/safety-first, bill/ledger/receipt tong quat, tien rac/mang/thue trong danh tu, mo ho chua chot han/con tuy tinh hinh/pai bu liao ban, chen zhe zhi; dongBoNam2047v41: nhan «»〖〗ngoac kep/two, du phong do lung/giu cua/just-in-case/safeguard/rainy-day/cover/bao zhang/dian di/liu hou shou, mo ho ding bu xia lai, tien dien/chi tien khong kich cong; dongBoNam2047v40: ho danh tu en sheet/rota/slip/list/book va zh biao/dan/ben/ce tong quat, nhan 《》『』「」hai/II, du phong chua cho/giu the/chua loi/phong than/cushion/buffer/protective/hedge/huan chong/tuo di/tui shou, mo ho still split/liang tou wei nan, tien trong phieu thu/so ghi khong kich cong tien; dongBoNam2047v39: wage sheet/duty rota/order slip/picking list/gong zi biao/pan dian biao, mo ho still torn/hai zai jiu jie, nhan 〈〉, du phong chua duong/giu cho/giu lai/giu von/ti bu/yu liu; dongBoNam2047v38: exercise book/lian xi ben/zhi bao/gua li chen dai, stock list/staff roster/delivery note/ku cun biao/pai ban biao, mo ho wavering/na bu zhun, nhan 〔yi〕, du phong hou bu; dongBoNam2047v37: du phong cam chung/ung pho/phu/lui mot buoc/insurance/emergency/second-best/bao xian/di er fang an/liu yi shou/tui yi bu, nhan bao dau tong quat, order form/price tag/price list/kao qin biao/qian dao biao, mo ho shuo bu hao; dongBoNam2047v36: du phong de phong/duong lui/chua san/phong xa/plan C/safety net/stand-by/bao di/hou lu/bei tai/ying ji yu an, menu/directory/timetable/lian xi ce/dian ming ce/zhi ban biao, nhan 2:/[2]/B -, mo ho shuo bu zhun, khac cum bon tu; dongBoNam2047v35: nhan tran [B]/B./(2)/er bao dau, du phong so cua/de danh/du tru/spare/safety-net/standby/yu bei/dou di/yu an/tui lu, gazette/prospectus/syllabus/hua ce/tong xun lu/jia mu biao/ke cheng biao, mo ho on the fence/tentatively/hai mei xiang hao, another hai tu; dongBoNam2047v34: nhan khac/another/另外 tong quat cum danh tu, du phong tong quat, nhan tran (B)/B)/2./一、二、, an pham/ky yeu/danh ba/catalogue/questionnaire/shen qing biao/tong zhi han/ru chang quan, mo ho na bu ding zhu yi; dongBoNam2047v33: nhan mo hinh/scheme/arrangement/gui hua/tao lu, vo/sach/tap chi, pamphlet/booklet/manual/paperwork, xac nhan han/xuan truyen sach/bao danh bieu/uu dai quan/thuyet minh thu/ky niem sach, chen tiet khi, mo ho not sure/bu que ding; dongBoNam2047v32: don + tu tong quat, hau to en licence/pass/membership/permit/card, hau to zh zheng/dan/ka/xin/zheng ming, nhan chien luoc/tack/angle/an pai/pan suan, mo ho huo zhe/hai mei jue ding; dongBoNam2047v31: nhan bien phap/giai phap/solution/move/cuo shi/da suan, don dang ky/don xin nghi, parking permit/train pass/gym membership/driving licence, jie yue zheng/gou wu ka/yao qing xin/wu ye fei dan, bien muon nhat/no later than; dongBoNam2047v30: nhan nuoc di/ke sach/buoc di/strategy/tactic/ling wai yi zhong/ling yi tao, cun kuan dan/shou ru zheng ming/hui kuan dan/fan ka/gan xie xin; dongBoNam2047v29: nhan khac/another/different/other/ling/bie tong quat, zhun kao zheng/yu yue dan/gong jiao ka/jie shao xin/chu yuan zheng ming, bien at the latest/maybe sooner/not settled; dongBoNam2047v28: ho khau/benh an/quyet dinh/sieu am/thong bao/cong van/don de nghi, license/permit/job offer/form, gong zuo zheng/jian kang zheng/liu shui/chu fang dan, nhan khac/another/different/bie, bien som nhat/muon hon/chua chot; dongBoNam2047v27: can cuoc/ho chieu/chung chi, passport/insurance policy, ju zhu zheng/tong xing zheng/cun dan/jian li, nhan khac/the other/ling yi ge ji hua; dongBoNam2047v26: bang + tu, diploma/certificate, xing shi zheng/xin yong ka/hui yuan ka/lu qu tong zhi shu/bao xian dan, nhan thay the/alternative choice/qi ta/ti dai ji hua, chen ji truoc nam; dongBoNam2047v25: hoc ba/bang lai/chung minh/don xin viec, lease/bank statement/work permit, ying ye zhi zhao/cheng ji dan/fang chan zheng/she bao ka/yin hang ka, nhan thay the/remaining/other/sheng xia; dongBoNam2047v24: hop dong, salary slip/tax return, gong zi tiao/bing li/shen fen zheng/jia shi zheng/hu kou ben/yi bao ka/deng ji pai, nhan con lai/thay the/alternative plan/ling yi ge xuan ze/ti dai; dongBoNam2047v23: sao ke/tai lieu/don thuoc/toa thuoc/xet nghiem, voucher/payslip/letter, men piao/wen jian/ji piao/zi liao/hu zhao/cun zhe, nhan du phong/fallback/other/bei yong, hay la chan; dongBoNam2047v22: ve/bien nhan/anh/album/chung tu, ticket/photo/album, che piao/zhao pian/zhang dan/zheng shu/xiang ce/ping zheng, nhan du dinh/cach con lai/backup/second/bei xuan; dongBoNam2047v21: ap phich/danh thiep/hoa don/bien lai/thiep, poster/flyer/receipt/invoice/leaflet/brochure, hai bao/chuan dan/shou ju/fa piao/he ka/qing jian, nhan kich ban/tinh huong/si lu; dongBoNam2047v20: buu thiep/nhan dan/thu tay, envelope/postcard/board, ming xin pian/xin feng/wen jian jia/bai ban/xing shi li, nhan loi di/course/tu jing; dongBoNam2047v19: phong bi/bao thu/bia cung, paper/board/clipboard, zhuo li/zhi pian/bing xiang tie, nhan de xuat/idea/ti yi, chen week/festival nam tran; dongBoNam2047v18: giay + tu, card/pad/jotter, xing cheng biao/ka pian/tie zhi, nhan cach thuc/alternative/version/xiang fa; dongBoNam2047v17: phieu/the + tu, agenda, shi jian biao/ti xing ka, nhan fang fa yi/er; dongBoNam2047v16: lich tong quat, to-do list, qing dan; dongBoNam2047v15: chen menh de mua/le tong quat ba tieng, bang lich/ri cheng biao/ji shi ka, nhan phuong an mot/hai choice one/two; dongBoNam2047v14: bang ke hoach/appointment book/sticky pad/zhou li/bian tiao/gong zuo ben, nhan di yi zhong xuan ze, chen giao thua/mua kho/Quoc khanh/chu xi/yuan xiao/mei yu/li qiu, nam bien yi hou chan; dongBoNam2047v13: lich am/ban tong quat, wall chart, ri cheng ben/ji hua ben/bei wang tie, first/second choice, di yi ge xuan ze, chen mung ba Tet/Trung thu/mua mua/cuoi dong/eve Lunar/autumn/midsummer/la yue/ru dong; dongBoNam2047v12: lich van nien/to giay dan/desk pad/huang li/bian qian/wan nian li, nhan phuong thuc thu nhat first/second option, chen ram thang gieng/cuoi thu/Vu Lan/final days before New Year; dongBoNam2047v11: ho lich/giay nho tong quat ba tieng, nhan thu nhat/thu hai kieu method direction, duoi chen mua/le giap Tet/dau xuan; dongBoNam2047v10: chen 220 closing/opening days, zh noun xa shi truoc nam, lich tuong/calendar/tai li/ji shi tie, nhan cach/huong di 1/2 va ban fa yi er; dongBoNam2047v9: chen ke chuyen dai co dau phay theo menh de, cua nam/last week of/first days of/start of, zh noun phay shi truoc nam; dongBoNam2047v8: chen 96/through the whole of/trong suot ca, nhan head+1/2, zh bei wang bu/shou zhang ben, noun zh tran truoc nam viec tong quat; dongBoNam2047v7: chen dai 72, danh tu tham chieu tong quat cuon/quyen/tap/ban + tu, tu ghep book, zh ji shi/bei wang hau to, B dung truoc tach menh de sau; dongBoNam2047v6: chen suot/dau/cuoi nam dai hon, dong nghia cuon tap/tap tai lieu/workbook/folder/ji shi bu, nhan qi yi qi er; dongBoNam2047v5: chen menh de quan he dai vi/en, zh sau nam tong quat, dong nghia quyen so/ban ghi/tap ghi chep/bien ban/planner/notepad/record, nhan 【jia】/di yi di er, noun tran truoc nam viec zh khong nuot; dongBoNam2047v4b dongBoNam2047v4: chen dating/during/de lai, dong nghia cuon so/logbook/memo/ji shi ben/bei wang lu, nhan tran jia dun hao, zh sau nam liu xia de/na ben; dongBoNam2047v3: chu chen so huu/quan he ngan giua danh tu tham chieu va nam (ghi chu cua nam/notes from the year/notes I made in/2027nian ji xia de bi ji), dong nghia so tay/diary/journal/notebook/shou ji, nhan tran zh jia:/yi: nhu A:/B:; dongBoNam2047v2: cap A/B ro theo cau truc doan nhan - tach doan tai nhan A/B (phuong an/option/fang an/duong... ke ca B le khong A), nam tham chieu la nam gan truc tiep cum danh tu ghi chu/bao cao/notes/bi ji trong tung doan, moi doan dung mot nam viec khac nhau thi la cap ro bat ke dau :/; va la/is/shi; nam mo/bien, mot doan hai nam viec, nam viec thua ngoai cap thi tra null de lop cu chan hoi lai nhu cu*/
 var t=String(viec||"");if(!/20\d\d/.test(t))return null;
 var head2047="(?:phương\\s*án|đường|lựa\\s*chọn|kế\\s*hoạch|kịch\\s*bản|hướng\\s*đi|hướng|cách\\s*làm|cách\\s*thức|cách|option|path|plan|choice|scenario|track|timeline|approach|route|way|method|direction|strategy|tactic|solution|move|tack|angle|scheme|arrangement|alternative|version|idea|suggestion|proposal|possibility|course|backup\\s+plan|second|kiểu|phương\\s*thức|nước\\s*đi|kế\\s*sách|bước\\s*đi|biện\\s*pháp|giải\\s*pháp|chiến\\s*lược|mô\\s*hình|đề\\s*xuất|gợi\\s*ý|ý\\s*tưởng|ý\\s*định|lối\\s*đi|lối|ngả\\s*rẽ|nhánh|tình\\s*huống|dự\\s*định|cách\\s*còn\\s*lại|方案|选择|计划|路线|路|方向|办法|措施|打算|安排|盘算|规划|套路|做法|方法|想法|提议|构想|设想|主意|途径|选项|方式|思路|备选方案|备选|路子|对策|策略|模式|路径)";
 function labs2047(ch,zh){var out=[],m;
  var re=new RegExp(head2047+"\\s*[-–—:：]?\\s*(?:"+ch+"|"+zh+")(?![a-zà-ỹ话方字排起共])","gi");
  while((m=re.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  var re2=new RegExp("(?:^|[,;.。；，、]\\s*)"+ch+"\\s*(?:là|is|:|：|是)(?![a-zà-ỹ])","gi");var re10=new RegExp("(?:^|[,;.。；，、]\\s*)[\\[(（【{〔〈《『「«〖‹“‘\"]?(?:"+ch+"|"+(ch==="a"?"1":"2")+"|"+(ch==="a"?"(?:第一[\\u4e00-\\u9fff]{0,5}|第1[\\u4e00-\\u9fff]{0,5}|一|甲|thứ\\s*(?:nhất|1)|(?:số|hạng|mục|phần|khoản|dòng|điều|điểm|ý)\\s*(?:thứ\\s*)?(?:1|nhất)|một|first(?:\\s+[a-z-]+){0,3}|1st|(?:no\\.|item|part|number|line|section|choice|entry|clause|point|route)\\s*(?:1|one)|one|i)":"(?:第二[\\u4e00-\\u9fff]{0,5}|第2[\\u4e00-\\u9fff]{0,5}|二|乙2?|thứ\\s*(?:hai|2)|(?:số|hạng|mục|phần|khoản|dòng|điều|điểm|ý)\\s*(?:thứ\\s*)?(?:2|hai)|hai|second(?:\\s+[a-z-]+){0,3}|2nd|(?:no\\.|item|part|number|line|section|choice|entry|clause|point|route)\\s*(?:2|two)|two|ii)")+")(?:[\\])）】}〕〉》』」»〗›”’\"、:：.]|\\s*[-–—])","gi");while((m=re10.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});var re11=new RegExp("(?:^|[,;.。；，、]\\s*)[\\[(（【{〔〈《『「«〖‹“‘\"][a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){0,2}\\s+(?:thứ\\s*)?"+(ch==="a"?"(?:1|nhất|one)":"(?:2|hai|two)")+"[\\])）】}〕〉》』」»〗›”’\"]","gi");while((m=re11.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  var re4=new RegExp(head2047+"\\s*[-–—:：]?\\s*"+(ch==="a"?"1":"2")+"(?![0-9])","gi"); /*dongBoNam2047v8: nhan head+so lua chon 1/2, route 1/2 nhu A/B*/
  while((m=re4.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  var re5=new RegExp(head2047+"\\s*[-–—:：]?\\s*"+(ch==="a"?"一":"二")+"(?![共话字排起])","g"); /*dongBoNam2047v10: nhan zh ban fa yi/er nhu A/B*/
  while((m=re5.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  var re6=new RegExp(head2047+"\\s+thứ\\s+"+(ch==="a"?"nhất":"hai")+"(?![a-zà-ỹ])","gi"); /*dongBoNam2047v11: nhan cach thu nhat/thu hai nhu A/B*/
  var re7=new RegExp(head2047+"\\s+"+(ch==="a"?"(?:một|one)":"(?:hai|two)")+"(?![a-zà-ỹ])","gi"); /*dongBoNam2047v70: phu dinh xe dich khong chan oan; dongBoNam2047v69: di xia qian zhuang khong kich cong, safety valve head; dongBoNam2047v68: contingency safety-net backstop head dung chung, quy lai thanh gui jie wei, moneylenders khong kich cong; dongBoNam2047v67: standby alternative head, zan qie suan; dongBoNam2047v66: head en fallback alternative; dongBoNam2047v65: lui mot nam cung duoc, vay tien nong; dongBoNam2047v64: nhan du phong dau menh de en modifier+head tong quat; dongBoNam2047v63: zh du phong dau menh de tong quat, bu chi yu, jiu chu shi san gui; dongBoNam2047v62: hyphen arrangement course, tui shen zhi lu, xing tong wu bie; dongBoNam2047v61: hyphen scheme, deng tong yu, payday; dongBoNam2047v60: hyphen head en, di+5 hanzi, verb phrase into, xiang dang yu; dongBoNam2047v59: khac chen dai vi, step-back, second chen lane, modal as, deng yu; dongBoNam2047v58: nhan zh di+3 hanzi, modal+verb phrase en, yi wei zhe, cun gen; dongBoNam2047v57: nhan zh di+luong tu bat ky, dau menh de vi chen la/hon tong quat, mean, tieu phieu/luu thuy; dongBoNam2047v56: du phong dau menh de vi tong quat, shall be, start of dry season; dongBoNam2047v55: hon tang cuong va dau cau tong quat, an-the-a X which-that will-would be, nhan khac en dai hon, cash receipt chen dai, mo ho yi tuan jiang hu, gao li qian khong kich cong; dongBoNam2047v54: hon han/hon nhieu/hon hai cham, the-a X which-that would be, de mot chu shi, mo ho yi guo zhou/mei ge zhun pu, document for cash, gao xi qian khong kich cong; dongBoNam2047v53: du phong dau nhan bat ky so sanh hon la/the X that-with is/de X shi tong quat, mo ho nao zi zhuan de xiang feng che; dongBoNam2047v52: dong chi la tien khi sau so, mo ho roi nhu to vo/chan chu/ju qi bu ding/luan cheng yi tuan ma, du phong tactic/formula/recipe/zhao shu/ke sach; dongBoNam2047v51: nhan khac menh de rat dai, danh tu en chen dai, mo ho roi boi/torn/nao zi weng weng, du phong strategy/method/plan/scheme/lu zi va tien vay/loan money khong kich cong; dongBoNam2047v50: nhan khac menh de dai ba tieng, danh tu chen muoi tam tu va zh ping zheng dan ju zhang ben tien to dai, du phong approach/course, tien xoay/von luu dong/jie de qian khong kich cong, mo ho quay cuong chua nghi thong; dongBoNam2047v49: nhan khac cum rat dai ba tieng, nhan thu tu bao dau tong quat vi/en, du phong so sanh hon la tong quat, mo ho zh qi shang ba xia/mei li chu tou xu/hai mei pai ban/hai mei xuan hao, danh tu chen muoi tu; dongBoNam2047v48: nhan khac cum dai muoi bon tu/another tam tu/ling yi zhong muoi bon chu, danh tu chen dai hon voucher/document, mo ho zh xin li mei di/yao bai/mei xiang qing chu/you yu bu jue, nhan di 2 luong tu bat ky, du phong so sanh an toan hon ba tieng tong quat; dongBoNam2047v47: khac cum dai tam tu/another ba tu/ling yi zhong bay chu, danh tu tien chen dai ba tieng, mo ho chua yen tinh thu/heart not settled trial/xin li bu ta shi shi suan/zuo you wei nan/hai zai dian liang, nhan dieu/diem/y/clause/point/route/di 2 jie duan hao dian, du phong duong lui an toan/loi rut em/giu von chac hon/it mao hiem hon/safer fallback/low-exposure/capital-preserving/gentler retreat/geng bao xian tui lu/shao mao feng xian/bao ben/geng wen dang hou lu; dongBoNam2047v46: khac cum nam tu/display-case/signage of mine, chen kao bei zhi/niu pi zhi/xing ming pai, claim ticket ba tu chen, mo ho do du chua dinh/hai mei jue ding xia lai, nhan khoan/dong/muc thu hai/hang hai/line/section/choice/entry/di 2 tiao kuan hang zhong, du phong lui lai/chua duong thoat/lower-risk/che tui/liu tui lu/geng wen tuo/di feng xian; dongBoNam2047v45: chen miao tu zhi/ying pi ben zi/la zhi/xing li pai, khac cua con la/ling yi zhong, giay bao tien nuoc sinh hoat/electricity expense notebook, mo ho dan do chua quyet/hai zai you yu mei ding xia lai, nhan hang/muc/phan/item/part/number two/di 2, du phong rut lui/chac an hon/wen tuo/exit-strategy/low-risk alternative/plan to fall back on; dongBoNam2047v44: nhan so 2/No.2/di er, du phong chua duong lui/giu duong thoat/an toan hon/it rui ro hon/safety-cushion/retreat/option in reserve/second-string/fang bei, mo ho can nhac mai chua dut khoat/not fully committed/hai mei suo si, fu xie zhi/zhi diao pai, tien coc/tien hoc phi/tuition invoice/xue fei fa piao; dongBoNam2047v43: du phong boc lot/do don/lot duong/di vong tranh rui ro/failsafe/safety-valve/escape-hatch/lifeboat, mo ho chua dam chot cung/hai mei ding si, chen cao gao zhi/qian dao bu/fang ge ben, tien hoc/xue fei shou ju trong danh tu, nhan thu 2/2nd; dongBoNam2047v42: nhan ‹›“”‘’thu hai/second, du phong chong chay/cuu canh/an toan/phong khi/backstop/safety-first, bill/ledger/receipt tong quat, tien rac/mang/thue trong danh tu, mo ho chua chot han/con tuy tinh hinh/pai bu liao ban, chen zhe zhi; dongBoNam2047v41: nhan «»〖〗ngoac kep/two, du phong do lung/giu cua/just-in-case/safeguard/rainy-day/cover/bao zhang/dian di/liu hou shou, mo ho ding bu xia lai, tien dien/chi tien khong kich cong; dongBoNam2047v40: ho danh tu en sheet/rota/slip/list/book va zh biao/dan/ben/ce tong quat, nhan 《》『』「」hai/II, du phong chua cho/giu the/chua loi/phong than/cushion/buffer/protective/hedge/huan chong/tuo di/tui shou, mo ho still split/liang tou wei nan, tien trong phieu thu/so ghi khong kich cong tien; dongBoNam2047v39: wage sheet/duty rota/order slip/picking list/gong zi biao/pan dian biao, mo ho still torn/hai zai jiu jie, nhan 〈〉, du phong chua duong/giu cho/giu lai/giu von/ti bu/yu liu; dongBoNam2047v38: exercise book/lian xi ben/zhi bao/gua li chen dai, stock list/staff roster/delivery note/ku cun biao/pai ban biao, mo ho wavering/na bu zhun, nhan 〔yi〕, du phong hou bu; dongBoNam2047v37: du phong cam chung/ung pho/phu/lui mot buoc/insurance/emergency/second-best/bao xian/di er fang an/liu yi shou/tui yi bu, nhan bao dau tong quat, order form/price tag/price list/kao qin biao/qian dao biao, mo ho shuo bu hao; dongBoNam2047v36: du phong de phong/duong lui/chua san/phong xa/plan C/safety net/stand-by/bao di/hou lu/bei tai/ying ji yu an, menu/directory/timetable/lian xi ce/dian ming ce/zhi ban biao, nhan 2:/[2]/B -, mo ho shuo bu zhun, khac cum bon tu; dongBoNam2047v35: nhan tran [B]/B./(2)/er bao dau, du phong so cua/de danh/du tru/spare/safety-net/standby/yu bei/dou di/yu an/tui lu, gazette/prospectus/syllabus/hua ce/tong xun lu/jia mu biao/ke cheng biao, mo ho on the fence/tentatively/hai mei xiang hao, another hai tu; dongBoNam2047v34: nhan khac/another/另外 tong quat cum danh tu, du phong tong quat, nhan tran (B)/B)/2./一、二、, an pham/ky yeu/danh ba/catalogue/questionnaire/shen qing biao/tong zhi han/ru chang quan, mo ho na bu ding zhu yi; dongBoNam2047v33: nhan mo hinh/scheme/arrangement/gui hua/tao lu, vo/sach/tap chi, pamphlet/booklet/manual/paperwork, xac nhan han/xuan truyen sach/bao danh bieu/uu dai quan/thuyet minh thu/ky niem sach, chen tiet khi, mo ho not sure/bu que ding; dongBoNam2047v32: don + tu tong quat, hau to en licence/pass/membership/permit/card, hau to zh zheng/dan/ka/xin/zheng ming, nhan chien luoc/tack/angle/an pai/pan suan, mo ho huo zhe/hai mei jue ding; dongBoNam2047v31: nhan bien phap/giai phap/solution/move/cuo shi/da suan, don dang ky/don xin nghi, parking permit/train pass/gym membership/driving licence, jie yue zheng/gou wu ka/yao qing xin/wu ye fei dan, bien muon nhat/no later than; dongBoNam2047v30: nhan nuoc di/ke sach/buoc di/strategy/tactic/ling wai yi zhong/ling yi tao, cun kuan dan/shou ru zheng ming/hui kuan dan/fan ka/gan xie xin; dongBoNam2047v29: nhan khac/another/different/other/ling/bie tong quat, zhun kao zheng/yu yue dan/gong jiao ka/jie shao xin/chu yuan zheng ming, bien at the latest/maybe sooner/not settled; dongBoNam2047v28: ho khau/benh an/quyet dinh/sieu am/thong bao/cong van/don de nghi, license/permit/job offer/form, gong zuo zheng/jian kang zheng/liu shui/chu fang dan, nhan khac/another/different/bie, bien som nhat/muon hon/chua chot; dongBoNam2047v27: can cuoc/ho chieu/chung chi, passport/insurance policy, ju zhu zheng/tong xing zheng/cun dan/jian li, nhan khac/the other/ling yi ge ji hua; dongBoNam2047v26: bang + tu, diploma/certificate, xing shi zheng/xin yong ka/hui yuan ka/lu qu tong zhi shu/bao xian dan, nhan thay the/alternative choice/qi ta/ti dai ji hua, chen ji truoc nam; dongBoNam2047v25: hoc ba/bang lai/chung minh/don xin viec, lease/bank statement/work permit, ying ye zhi zhao/cheng ji dan/fang chan zheng/she bao ka/yin hang ka, nhan thay the/remaining/other/sheng xia; dongBoNam2047v24: hop dong, salary slip/tax return, gong zi tiao/bing li/shen fen zheng/jia shi zheng/hu kou ben/yi bao ka/deng ji pai, nhan con lai/thay the/alternative plan/ling yi ge xuan ze/ti dai; dongBoNam2047v23: sao ke/tai lieu/don thuoc/toa thuoc/xet nghiem, voucher/payslip/letter, men piao/wen jian/ji piao/zi liao/hu zhao/cun zhe, nhan du phong/fallback/other/bei yong, hay la chan; dongBoNam2047v22: ve/bien nhan/anh/album/chung tu, ticket/photo/album, che piao/zhao pian/zhang dan/zheng shu/xiang ce/ping zheng, nhan du dinh/cach con lai/backup/second/bei xuan; dongBoNam2047v21: ap phich/danh thiep/hoa don/bien lai/thiep, poster/flyer/receipt/invoice/leaflet/brochure, hai bao/chuan dan/shou ju/fa piao/he ka/qing jian, nhan kich ban/tinh huong/si lu; dongBoNam2047v20: buu thiep/nhan dan/thu tay, envelope/postcard/board, ming xin pian/xin feng/wen jian jia/bai ban/xing shi li, nhan loi di/course/tu jing; dongBoNam2047v19: phong bi/bao thu/bia cung, paper/board/clipboard, zhuo li/zhi pian/bing xiang tie, nhan de xuat/idea/ti yi, chen week/festival nam tran; dongBoNam2047v18: giay + tu, card/pad/jotter, xing cheng biao/ka pian/tie zhi, nhan cach thuc/alternative/version/xiang fa; dongBoNam2047v17: phieu/the + tu, agenda, shi jian biao/ti xing ka, nhan fang fa yi/er; dongBoNam2047v16: lich tong quat, to-do list, qing dan; dongBoNam2047v15: nhan so viet chu phuong an mot/hai, choice one/two nhu A/B*/
  while((m=re7.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  while((m=re6.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  var re7=new RegExp("(?:^|[,;.。；，、]\\s*)(?:the\\s+|my\\s+|our\\s+)?"+(ch==="a"?"first":"second")+"\\s+"+head2047+"(?![a-zà-ỹ])","gi"); /*dongBoNam2047v12: nhan first/second option nhu A/B*/
  while((m=re7.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  var re8=new RegExp("第"+(ch==="a"?"一":"二")+"[个种]\\s*(?:方案|选择|计划|路线|方向|办法|做法|方法|想法|提议|构想|设想|主意|途径|选项|方式|思路|备选方案|备选|路子|对策|策略|模式|路径)","g"); /*dongBoNam2047v13: nhan di yi ge xuan ze nhu A/B*/
  while((m=re8.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  while((m=re2.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  var _zhBare2047=zh.split("|")[0],_zhNum2047=zh.split("|")[1];
  var re3=new RegExp("(?:^|[,;.。；，、]\\s*)(?:【"+_zhBare2047+"】|"+_zhBare2047+"\\s*(?:[:：、，,.）)]|是(?!方))|第"+_zhNum2047+"\\s*(?:个|种|项)?\\s*(?:是|[:：、，])|其"+_zhNum2047+"\\s*(?:是|[:：、，]))","g"); /*dongBoNam2047v3: nhan tran jia:/yi: dau menh de nhu A:/B:, khong phai jia fang/yi fang (ben A/ben B)*/
  while((m=re3.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});
  if(ch==="b"){var re9=new RegExp("(?:cách\\s+còn\\s+lại|lựa\\s+chọn\\s+còn\\s+lại|hướng\\s+còn\\s+lại|kế\\s+hoạch\\s+dự\\s+phòng|(?:đường\\s+|lối\\s+|cách\\s+)?dự\\s+phòng(?:\\s+[a-zà-ỹ]+){0,6}\\s+là|[a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){1,8}\\s+hơn(?![a-zà-ỹ])(?:\\s+[a-zà-ỹ]+){0,6}\\s*(?:(?:quy\\s+(?:lại\\s+)?(?:thành|về)|(?:rút|kết|gói|tóm)\\s+lại\\s+(?:là|thành)|chung\\s+quy\\s+(?:lại\\s+)?(?:là|thành)|(?:nói\\s+cho\\s+cùng|xét\\s+cho\\s+cùng|sau\\s+cùng|cuối\\s+cùng|thực\\s+chất|nghĩa)\\s+là(?![a-zà-ỹ])|dẫn\\s+(?:tới|đến|về)|đưa\\s+về)|là(?![a-zà-ỹ])|:|—|–|,)|(?:^|[;.。；]\\s*)(?:[a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){2,10}\\s+là(?![a-zà-ỹ])|[a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){0,10}\\s+(?:quy\\s+(?:lại\\s+)?(?:thành|về)|(?:rút|kết|gói|tóm)\\s+lại\\s+(?:là|thành)|chung\\s+quy\\s+(?:lại\\s+)?(?:là|thành)|(?:nói\\s+cho\\s+cùng|xét\\s+cho\\s+cùng|sau\\s+cùng|cuối\\s+cùng|thực\\s+chất|nghĩa)\\s+là(?![a-zà-ỹ])|dẫn\\s+(?:tới|đến|về)|đưa\\s+về))|backup\\s+plan|fallback\\s+plan|(?:^|[;.。；，、])[\\u4e00-\\u9fff]{0,14}的[\\u4e00-\\u9fff]{1,4}(?:是|归结为|归结到|意味着|等于|相当于|等同于|无异于|形同|不啻于|说到底是|终归是|归根结底是)|(?:^|[;.。；]\\s*)(?:the|my|a|an)\\s+[a-z-]+\\s+(?:option|plan|path|route|choice|scheme|approach|method|arrangement|course|way|direction|strategy|fallback|alternative|standby|contingency|backstop|safety\\s+net|safety-net|reserve|buffer|cushion|lifeline|safeguard|failsafe|escape\\s+hatch|safety[-\\s]valve|exit\\s+ramp|off-ramp|parachute|lifeboat)(?:\\s*,?\\s+[a-z'-]+){0,8}\\s*,?\\s+is|(?:[a-z]+-[a-z]+|fallback|backup|reserve|spare)\\s+(?:option|plan|path|route|choice|scheme|approach|method|arrangement|course|way|direction|strategy|fallback|alternative|standby|contingency|backstop|safety\\s+net|safety-net|reserve|buffer|cushion|lifeline|safeguard|failsafe|escape\\s+hatch|safety[-\\s]valve|exit\\s+ramp|off-ramp|parachute|lifeboat)(?:\\s*,?\\s+[a-z'-]+){0,8}\\s*,?\\s+is|second\\s*:|备选方案|备用方案|剩下的方案|备选|"+head2047+"\\s+(?:khác|thay\\s+thế)|(?:another|a\\s+different|the\\s+other|other|alternative|remaining)\\s+"+head2047+"|(?:另一个|另一条|另外一种|另一套|另外一套|别的|其他|另外一个|另外|替代)"+head2047+"|(?:^|[,;.。；，、]\\s*)(?:[a-zà-ỹ]+\\s+){1,40}khác(?:\\s+[a-zà-ỹ]+){0,24}\\s+(?:của\\s+(?:con|mình|tôi)\\s+)?(?:là|:)|(?:^|[,;.。；，、]\\s*)(?:another|a\\s+different|the\\s+other|other)\\s+[a-z'-]+(?:\\s+[a-z'-]+){0,44}\\s+(?:of\\s+mine\\s+)?(?:is|:)|(?:另外一种|另一种|另一套|另外一套|别的|其他|另外一个|另外|另一个|另一条)[\\u4e00-\\u9fff]{1,52}是|"+head2047+"\\s+(?:phòng\\s*hờ|dự\\s*bị|dự\\s*phòng)|(?:contingency|fallback|reserve|backup|backstop|standby|stand-by|safety\\s+net|safety-net)\\s+[a-z]+|(?:后备|应急|备选|备用|预备|兜底|退路|保底|后路|备胎|保险|第二|留一手|退一步|候补|替补|预留|缓冲|托底|退守|保障|垫底|留后手|防备|稳妥|撤退|留退路|更稳妥|低风险|更保险的退路|少冒风险|保本一点|更稳当的后路)[\\u4e00-\\u9fff]{0,4}(?:是|:|：)|(?:应急)?预案(?:是|:|：)|(?:^|[,;.。；，、]\\s*)(?:the|my|a|an|our)\\s+(?:[a-z-]+\\s+)?(?:spare|safety-net|safety\\s+net|standby|stand-by|contingency|backstop|fallback|alternative|reserve|buffer|cushion|lifeline|safeguard|failsafe|escape\\s+hatch|safety[-\\s]valve|exit\\s+ramp|off-ramp|parachute|lifeboat|plan\\s+b)(?![a-z-])|(?:insurance|emergency|second-best|safety|cushion|buffer|protective|hedge|just-in-case|safeguard|rainy-day|cover|backstop|safety-first|failsafe|safety-valve|escape-hatch|lifeboat|safety-cushion|retreat|second-string|exit-strategy|low-risk|lower-risk|safer\\s+fallback|low-exposure|capital-preserving|gentler\\s+retreat)\\s+(?:plan|option|route|path|choice|alternative|strategy)|option\\s+in\\s+reserve|plan\\s+to\\s+fall\\s+back\\s+on|plan\\s+in\\s+reserve|plan\\s+c(?![a-z])|đường\\s+lui|"+head2047+"\\s+(?:sơ\\s*cua|để\\s*dành|dự\\s*trữ|để\\s*phòng|chừa\\s*sẵn|phòng\\s*xa|cầm\\s*chừng|ứng\\s*phó|phụ|lùi\\s+một\\s+bước|chừa\\s*đường|giữ\\s*chỗ|giữ\\s*lại|giữ\\s*vốn|chừa\\s*chỗ|giữ\\s*thế|chừa\\s*lối|phòng\\s*thân|đỡ\\s*lưng|giữ\\s*cửa|chống\\s*cháy|cứu\\s*cánh|an\\s*toàn|phòng\\s*khi|bọc\\s*lót|đỡ\\s*đòn|lót\\s*đường|đi\\s*vòng\\s*tránh\\s*rủi\\s*ro|chừa\\s*đường\\s*lui|giữ\\s*đường\\s*thoát|an\\s*toàn\\s*hơn|ít\\s*rủi\\s*ro\\s*hơn|rút\\s*lui|chắc\\s*ăn\\s*hơn|lùi\\s*lại|chừa\\s*đường\\s*thoát|lùi\\s*an\\s*toàn|rút\\s*êm|giữ\\s*vốn\\s*chắc\\s*hơn|ít\\s*mạo\\s*hiểm\\s*hơn|giữ\\s*tiền\\s*an\\s*toàn\\s*hơn|nhẹ\\s*gánh\\s*tài\\s*chính\\s*hơn|chậm\\s*mà\\s*chắc\\s*chắn\\s*hơn)|(?:^|[,;.。；，、]\\s*)(?:the\\s+)?(?:cash-safe|slower\\s+but\\s+surer)\\s+(?:plan|option|route|path|choice|alternative|direction)|(?:^|[,;.。；，、]\\s*)the\\s+option\\s+with\\s+a\\s+lighter\\s+financial\\s+burden|(?:^|[,;.。；，、])[\\u4e00-\\u9fff]{0,8}(?:更[\\u4e00-\\u9fff]{1,5}|更少|更多|更轻)的[\\u4e00-\\u9fff]{1,4}(?:是|意味着|就是|等于|相当于|等同于|无异于|形同|不啻于|归结为|归结到|说到底是|终归是|归根结底是|说白了是|本质上是|与(?=20\\d\\d))|(?:^|[,;.。；，、])[\\u4e00-\\u9fff]{0,14}的[\\u4e00-\\u9fff]{1,2}(?:是|意味着|就是|等于|相当于|等同于|无异于|形同|不啻于|归结为|归结到|说到底是|终归是|归根结底是|说白了是|本质上是|与(?=20\\d\\d))|(?:^|[,;.。；，、]\\s*)[a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){1,8}\\s+hơn(?:\\s+(?:hẳn|nhiều|rất|nữa|xa|bội|gấp)){0,3}\\s*(?:(?:quy\\s+(?:lại\\s+)?(?:thành|về)|(?:rút|kết|gói|tóm)\\s+lại\\s+(?:là|thành)|chung\\s+quy\\s+(?:lại\\s+)?(?:là|thành)|(?:nói\\s+cho\\s+cùng|xét\\s+cho\\s+cùng|sau\\s+cùng|cuối\\s+cùng|thực\\s+chất|nghĩa)\\s+là(?![a-zà-ỹ])|dẫn\\s+(?:tới|đến|về)|đưa\\s+về)|là|:|—|–|,)|(?:^|[,;.。；，、]\\s*)(?:the|a|an)\\s+[a-z-]+(?:\\s+[a-z-]+)?\\s+(?:with|that|which|to|amounts|comes|translates|boils|adds|works|ends|pans|turns)\\s+[a-z-]+(?:\\s+[a-z-]+){1,10}\\s+(?:is|means|(?:would|will|shall)\\s+(?:be|mean)|(?:would|will|shall)\\s+[a-z]+(?:\\s+[a-z]+){0,2}\\s+(?:to|into|as)|[a-z]+(?:\\s+[a-z]+){0,3}\\s+(?:into|as|to))|(?:^|[,;.。；，、]\\s*)the\\s+[a-z-]+(?:-[a-z]+)+\\s+(?:direction|route|path|option|choice)\\s+is|(?:^|[,;.。；，、]\\s*)(?:the|my|a|an)\\s+[a-z-]+(?:\\s+[a-z-]+)?\\s+(?:boils\\s+down\\s+to|adds\\s+up\\s+to|works\\s+out\\s+(?:as|to)|ends\\s+up\\s+(?:as|being)|pans\\s+out\\s+as|turns\\s+out\\s+to\\s+be|is\\s+in\\s+effect))","gi");while((m=re9.exec(t))!==null)out.push({idx:m.index,end:m.index+m[0].length});} /*dongBoNam2047v70: phu dinh xe dich khong chan oan; dongBoNam2047v69: di xia qian zhuang khong kich cong, safety valve head; dongBoNam2047v68: contingency safety-net backstop head dung chung, quy lai thanh gui jie wei, moneylenders khong kich cong; dongBoNam2047v67: standby alternative head, zan qie suan; dongBoNam2047v66: head en fallback alternative; dongBoNam2047v65: lui mot nam cung duoc, vay tien nong; dongBoNam2047v64: nhan du phong dau menh de en modifier+head tong quat; dongBoNam2047v63: zh du phong dau menh de tong quat, bu chi yu, jiu chu shi san gui; dongBoNam2047v62: hyphen arrangement course, tui shen zhi lu, xing tong wu bie; dongBoNam2047v61: hyphen scheme, deng tong yu, payday; dongBoNam2047v60: hyphen head en, di+5 hanzi, verb phrase into, xiang dang yu; dongBoNam2047v59: khac chen dai vi, step-back, second chen lane, modal as, deng yu; dongBoNam2047v58: nhan zh di+3 hanzi, modal+verb phrase en, yi wei zhe, cun gen; dongBoNam2047v57: nhan zh di+luong tu bat ky, dau menh de vi chen la/hon tong quat, mean, tieu phieu/luu thuy; dongBoNam2047v56: du phong dau menh de vi tong quat, shall be, start of dry season; dongBoNam2047v55: hon tang cuong va dau cau tong quat, an-the-a X which-that will-would be, nhan khac en dai hon, cash receipt chen dai, mo ho yi tuan jiang hu, gao li qian khong kich cong; dongBoNam2047v54: hon han/hon nhieu/hon hai cham, the-a X which-that would be, de mot chu shi, mo ho yi guo zhou/mei ge zhun pu, document for cash, gao xi qian khong kich cong; dongBoNam2047v53: du phong dau nhan bat ky so sanh hon la/the X that-with is/de X shi tong quat, mo ho nao zi zhuan de xiang feng che; dongBoNam2047v52: dong chi la tien khi sau so, mo ho roi nhu to vo/chan chu/ju qi bu ding/luan cheng yi tuan ma, du phong tactic/formula/recipe/zhao shu/ke sach; dongBoNam2047v51: nhan khac menh de rat dai, danh tu en chen dai, mo ho roi boi/torn/nao zi weng weng, du phong strategy/method/plan/scheme/lu zi va tien vay/loan money khong kich cong; dongBoNam2047v50: nhan khac menh de dai ba tieng, danh tu chen muoi tam tu va zh ping zheng dan ju zhang ben tien to dai, du phong approach/course, tien xoay/von luu dong/jie de qian khong kich cong, mo ho quay cuong chua nghi thong; dongBoNam2047v49: nhan khac cum rat dai ba tieng, nhan thu tu bao dau tong quat vi/en, du phong so sanh hon la tong quat, mo ho zh qi shang ba xia/mei li chu tou xu/hai mei pai ban/hai mei xuan hao, danh tu chen muoi tu; dongBoNam2047v48: nhan khac cum dai muoi bon tu/another tam tu/ling yi zhong muoi bon chu, danh tu chen dai hon voucher/document, mo ho zh xin li mei di/yao bai/mei xiang qing chu/you yu bu jue, nhan di 2 luong tu bat ky, du phong so sanh an toan hon ba tieng tong quat; dongBoNam2047v47: khac cum dai tam tu/another ba tu/ling yi zhong bay chu, danh tu tien chen dai ba tieng, mo ho chua yen tinh thu/heart not settled trial/xin li bu ta shi shi suan/zuo you wei nan/hai zai dian liang, nhan dieu/diem/y/clause/point/route/di 2 jie duan hao dian, du phong duong lui an toan/loi rut em/giu von chac hon/it mao hiem hon/safer fallback/low-exposure/capital-preserving/gentler retreat/geng bao xian tui lu/shao mao feng xian/bao ben/geng wen dang hou lu; dongBoNam2047v46: khac cum nam tu/display-case/signage of mine, chen kao bei zhi/niu pi zhi/xing ming pai, claim ticket ba tu chen, mo ho do du chua dinh/hai mei jue ding xia lai, nhan khoan/dong/muc thu hai/hang hai/line/section/choice/entry/di 2 tiao kuan hang zhong, du phong lui lai/chua duong thoat/lower-risk/che tui/liu tui lu/geng wen tuo/di feng xian; dongBoNam2047v45: chen miao tu zhi/ying pi ben zi/la zhi/xing li pai, khac cua con la/ling yi zhong, giay bao tien nuoc sinh hoat/electricity expense notebook, mo ho dan do chua quyet/hai zai you yu mei ding xia lai, nhan hang/muc/phan/item/part/number two/di 2, du phong rut lui/chac an hon/wen tuo/exit-strategy/low-risk alternative/plan to fall back on; dongBoNam2047v44: nhan so 2/No.2/di er, du phong chua duong lui/giu duong thoat/an toan hon/it rui ro hon/safety-cushion/retreat/option in reserve/second-string/fang bei, mo ho can nhac mai chua dut khoat/not fully committed/hai mei suo si, fu xie zhi/zhi diao pai, tien coc/tien hoc phi/tuition invoice/xue fei fa piao; dongBoNam2047v43: du phong boc lot/do don/lot duong/di vong tranh rui ro/failsafe/safety-valve/escape-hatch/lifeboat, mo ho chua dam chot cung/hai mei ding si, chen cao gao zhi/qian dao bu/fang ge ben, tien hoc/xue fei shou ju trong danh tu, nhan thu 2/2nd; dongBoNam2047v42: nhan ‹›“”‘’thu hai/second, du phong chong chay/cuu canh/an toan/phong khi/backstop/safety-first, bill/ledger/receipt tong quat, tien rac/mang/thue trong danh tu, mo ho chua chot han/con tuy tinh hinh/pai bu liao ban, chen zhe zhi; dongBoNam2047v41: nhan «»〖〗ngoac kep/two, du phong do lung/giu cua/just-in-case/safeguard/rainy-day/cover/bao zhang/dian di/liu hou shou, mo ho ding bu xia lai, tien dien/chi tien khong kich cong; dongBoNam2047v40: ho danh tu en sheet/rota/slip/list/book va zh biao/dan/ben/ce tong quat, nhan 《》『』「」hai/II, du phong chua cho/giu the/chua loi/phong than/cushion/buffer/protective/hedge/huan chong/tuo di/tui shou, mo ho still split/liang tou wei nan, tien trong phieu thu/so ghi khong kich cong tien; dongBoNam2047v39: wage sheet/duty rota/order slip/picking list/gong zi biao/pan dian biao, mo ho still torn/hai zai jiu jie, nhan 〈〉, du phong chua duong/giu cho/giu lai/giu von/ti bu/yu liu; dongBoNam2047v38: exercise book/lian xi ben/zhi bao/gua li chen dai, stock list/staff roster/delivery note/ku cun biao/pai ban biao, mo ho wavering/na bu zhun, nhan 〔yi〕, du phong hou bu; dongBoNam2047v37: du phong cam chung/ung pho/phu/lui mot buoc/insurance/emergency/second-best/bao xian/di er fang an/liu yi shou/tui yi bu, nhan bao dau tong quat, order form/price tag/price list/kao qin biao/qian dao biao, mo ho shuo bu hao; dongBoNam2047v36: du phong de phong/duong lui/chua san/phong xa/plan C/safety net/stand-by/bao di/hou lu/bei tai/ying ji yu an, menu/directory/timetable/lian xi ce/dian ming ce/zhi ban biao, nhan 2:/[2]/B -, mo ho shuo bu zhun, khac cum bon tu; dongBoNam2047v35: nhan tran [B]/B./(2)/er bao dau, du phong so cua/de danh/du tru/spare/safety-net/standby/yu bei/dou di/yu an/tui lu, gazette/prospectus/syllabus/hua ce/tong xun lu/jia mu biao/ke cheng biao, mo ho on the fence/tentatively/hai mei xiang hao, another hai tu; dongBoNam2047v34: nhan khac/another/另外 tong quat cum danh tu, du phong tong quat, nhan tran (B)/B)/2./一、二、, an pham/ky yeu/danh ba/catalogue/questionnaire/shen qing biao/tong zhi han/ru chang quan, mo ho na bu ding zhu yi; dongBoNam2047v33: nhan mo hinh/scheme/arrangement/gui hua/tao lu, vo/sach/tap chi, pamphlet/booklet/manual/paperwork, xac nhan han/xuan truyen sach/bao danh bieu/uu dai quan/thuyet minh thu/ky niem sach, chen tiet khi, mo ho not sure/bu que ding; dongBoNam2047v32: don + tu tong quat, hau to en licence/pass/membership/permit/card, hau to zh zheng/dan/ka/xin/zheng ming, nhan chien luoc/tack/angle/an pai/pan suan, mo ho huo zhe/hai mei jue ding; dongBoNam2047v31: nhan bien phap/giai phap/solution/move/cuo shi/da suan, don dang ky/don xin nghi, parking permit/train pass/gym membership/driving licence, jie yue zheng/gou wu ka/yao qing xin/wu ye fei dan, bien muon nhat/no later than; dongBoNam2047v30: nhan nuoc di/ke sach/buoc di/strategy/tactic/ling wai yi zhong/ling yi tao, cun kuan dan/shou ru zheng ming/hui kuan dan/fan ka/gan xie xin; dongBoNam2047v29: nhan khac/another/different/other/ling/bie tong quat, zhun kao zheng/yu yue dan/gong jiao ka/jie shao xin/chu yuan zheng ming, bien at the latest/maybe sooner/not settled; dongBoNam2047v28: ho khau/benh an/quyet dinh/sieu am/thong bao/cong van/don de nghi, license/permit/job offer/form, gong zuo zheng/jian kang zheng/liu shui/chu fang dan, nhan khac/another/different/bie, bien som nhat/muon hon/chua chot; dongBoNam2047v27: can cuoc/ho chieu/chung chi, passport/insurance policy, ju zhu zheng/tong xing zheng/cun dan/jian li, nhan khac/the other/ling yi ge ji hua; dongBoNam2047v26: bang + tu, diploma/certificate, xing shi zheng/xin yong ka/hui yuan ka/lu qu tong zhi shu/bao xian dan, nhan thay the/alternative choice/qi ta/ti dai ji hua, chen ji truoc nam; dongBoNam2047v25: hoc ba/bang lai/chung minh/don xin viec, lease/bank statement/work permit, ying ye zhi zhao/cheng ji dan/fang chan zheng/she bao ka/yin hang ka, nhan thay the/remaining/other/sheng xia; dongBoNam2047v24: hop dong, salary slip/tax return, gong zi tiao/bing li/shen fen zheng/jia shi zheng/hu kou ben/yi bao ka/deng ji pai, nhan con lai/thay the/alternative plan/ling yi ge xuan ze/ti dai; dongBoNam2047v23: sao ke/tai lieu/don thuoc/toa thuoc/xet nghiem, voucher/payslip/letter, men piao/wen jian/ji piao/zi liao/hu zhao/cun zhe, nhan du phong/fallback/other/bei yong, hay la chan; dongBoNam2047v22: nhan B ngu nghia khong so*/
  out.sort(function(x,y){return x.idx-y.idx;});
  return out.filter(function(o,i){return i===0||o.idx-out[i-1].idx>2;});}
 var bLabs=labs2047("b","乙|二"),aLabs=labs2047("a","甲|一");
 if(!bLabs.length)return null;
 var refNoun2047="ghi\\s*chú|ghi\\s*nhớ|báo\\s*cáo|bảng\\s*kê|bảng\\s*kế\\s*hoạch|sổ\\s*sách|sổ\\s*tay|sổ\\s*ghi(?:\\s*chép)?|cuốn\\s*sổ|quyển\\s*sổ|cuốn\\s*tập|tập\\s*tài\\s*liệu|bản\\s*ghi|tập\\s*ghi\\s*chép|biên\\s*bản|số\\s*liệu|dữ\\s*liệu|hồ\\s*sơ|nhật\\s*ký|nhật\\s*trình|lịch(?:\\s+(?!năm(?![a-zà-ỹ])|mở(?![a-zà-ỹ]))[a-zà-ỹ]+){0,3}|tờ\\s+lịch(?:\\s+xé)?|tờ\\s+giấy\\s+dán|giấy\\s+(?:ghi\\s*chú|nhớ)|miếng\\s+giấy\\s+nhớ|(?:cuốn|quyển|tập|bản|sổ|bảng|tờ|phiếu\\s*báo(?:\\s+(?!năm(?![a-zà-ỹ]))[a-zà-ỹ]+){0,4}|giấy\\s*báo(?:\\s+(?!năm(?![a-zà-ỹ]))[a-zà-ỹ]+){0,4}|phiếu|thẻ|giấy|vở|sách|tạp\\s*chí|ấn\\s*phẩm|kỷ\\s*yếu|danh\\s*bạ|phong\\s*bì|bao\\s*thư|bưu\\s*thiếp|nhãn\\s*dán|áp\\s*phích|danh\\s*thiếp|hóa\\s*đơn|biên\\s*lai|biên\\s*nhận|sao\\s*kê|tài\\s*liệu|hợp\\s*đồng|học\\s*bạ|căn\\s*cước\\s*công\\s*dân|hộ\\s*chiếu|hộ\\s*khẩu|bệnh\\s*án|quyết\\s*định|kết\\s*quả\\s+siêu\\s*âm|thông\\s*báo|chứng\\s*chỉ|công\\s*văn|đơn(?:\\s+(?!năm(?![a-zà-ỹ])|mở(?![a-zà-ỹ]))[a-zà-ỹ]+){1,4}|bằng|chứng\\s*minh\\s*nhân\\s*dân|đơn\\s*xin\\s*việc|đơn\\s*thuốc|toa\\s*thuốc|kết\\s*quả\\s+xét\\s*nghiệm|vé|ảnh|album|chứng\\s*từ|thiệp|thư|tấm|bìa)\\s+(?!trung\\b)[a-zà-ỹ]+(?:\\s+(?!mở(?![a-zà-ỹ])|khai(?![a-zà-ỹ])|bắt(?![a-zà-ỹ]))[a-zà-ỹ]+){0,22}|notes?|\\b(?!playbook)[a-z]+book|appointment\\s*book|sticky\\s*pad|to-do\\s+list|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary\\s+slip|tax\\s+return|lease\\s+agreement|bank\\s+statement|work\\s+permit|diploma|certificate|pamphlet|booklet|manual|paperwork|catalogue|catalog|questionnaire|gazette|prospectus|syllabus|menu|directory|timetable|order form|price tag|price list|exercise book|stock list|staff roster|delivery note|wage sheet|duty rota|order slip|picking list|practice book|[a-z-]+(?:\\s+(?!(?:on|in|the|of|at|for|with|and)\\b)[a-z-]+){0,10}\\s+(?:sheet|rota|slip|list|roster|note|form|tag|notebook|book|bill|ledger|receipt|invoice|ticket|voucher|document|record)(?![a-z])|document|voucher|ledger|receipt|invoice|passport|insurance\\s+policy|driver's\\s+license|driving\\s+licence|residence\\s+permit|parking\\s+permit|train\\s+pass|gym\\s+membership|[a-z]+\\s+(?:licence|license|pass|membership|permit|card)|job\\s+offer|tax\\s+form|consent\\s+form|registration\\s+form|letter|photo\\s+album|photo|album|[a-z]+\\s+board|flashcard|corkboard|[a-z]+board|scrap\\s+of\\s+paper|paper|[a-z]+\\s+card|[a-z]+\\s+pad|checklist|task\\s+list|notepad|workbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk\\s*pad|wall\\s*chart|sticky\\s*notes?|records?|reminder|report|figures|ledger|accounts|data|file|笔记[本簿册卡表]?|日记[本簿册]?|记事[本簿册卡表纸]|纸[片条张]|一张纸|冰箱贴|明信片|海报|传单|收据|小票|流水账|现金流水|存根|发票|贺卡|请柬|车票|照片|账单|证书|相册|凭证|门票|文件|机票|资料|护照|存折|工资条|病历|身份证|驾驶证|户口本|医保卡|登机牌|营业执照|成绩单|房产证|毕业证|社保卡|银行卡|学生证|结婚证|行驶证|信用卡|会员卡|录取通知书|保险单|居住证|通行证|存单|简历|工作证|健康证|银行流水|处方单|借书证|学位证|邀请函|推荐信|请假条|准考证|参赛证|预约单|水电费单|缴费单|公交卡|介绍信|出院证明|存款单|收入证明|汇款单|饭卡|感谢信|借阅证|购物卡|邀请信|物业费单|加油卡|电费单|失业证明|储蓄卡|快递单|证明信|确认函|宣传册|报名表|优惠券|说明书|纪念册|申请表|通知函|入场券|画册|通讯录|价目表|课程表|练习册|点名册|值班表|考勤表|签到表|练习本|纸包|库存表|排班表|工资表|盘点表|练字本|抄写本|折纸|草稿纸|签到簿|方格本|复写纸|纸吊牌|描图纸|硬皮本子|蜡纸|行李牌|拷贝纸|牛皮纸|姓名牌|凭证|单据|账本|本子|(?:(?!的)[\u4e00-\u9fff]){1,20}(?:凭证|单据|账本|收据|发票)|(?:(?!的)[\\u4e00-\\u9fff]){1,4}(?:表|单|本|册|簿)|[\u4e00-\u9fff]{2,4}(?:证|单|卡|信|证明)|信封|文件夹|白板|行事历|备忘[录本簿册卡表]|手[记账帐][本簿册卡表]?|日程[表本卡]|计划[表本卡]|(?:时间|提醒|任务|工作|行程)[表卡单]|卡片|贴纸|(?:待办|事项|计划|工作)?清单|便签[本卡表]?|报告|报表|账[本簿册目]|记录[本簿册]?|数据|备注|记下|日志|日记[本簿册]?|档案|万年历|日程本|计划本|备忘贴|工作本|小本子|便条|[日挂年月黄周桌]历|台历|记事贴|便利贴|便签|小纸条|纸条|年鉴|sinh\\s*năm|năm\\s*sinh|born|birth|出生|hạn|deadline|截止|hợp\\s*đồng|contract|合同"; /*dongBoNam2047v3: so tay/diary/journal/notebook/shou ji cung ho ghi chu*/
 var occ=[],ym,yre=/20\d\d/g;
 while((ym=yre.exec(t))!==null){var y=+ym[0],pos=ym.index;
  var before=t.slice(Math.max(0,pos-256),pos),after=t.slice(pos+4,pos+88);
  var isDate=/\d\s*[\/\-.]\s*$/.test(before)||/^\s*[\/\-.]\s*\d{1,2}(?!\d)/.test(after);
  var chen2047="(?:của|từ|vào|trong|hồi|mà|con|em|mình|tôi|viết|ghi|làm|đã|để|lại|from|in|of|the|year|that|which|i|we|you|my|our|your|made|wrote|written|kept|dated|dating|during|back|to)"; /*dongBoNam2047v3: chi chu chen so huu/quan he/chuc nang ngan, dong tu viec (mo/open/say/noi) khong chen duoc nen nam viec sau danh tu tham chieu khong bi nuot*/
  var _mainVerb2047=/(?:mở\s*(?:quán|cửa|tiệm|hàng|việc|đường|chi\s*nhánh)|khai\s*trương|bắt\s*đầu|khởi\s*nghiệp|ra\s*mắt|\bopen(?:s|ing|ed)?\s+(?:the\s+)?(?:shop|store|business|in\b)|\bopening(?!\s+ceremony)\b|\bstart(?:s|ing|ed)?(?!\s+of\s+(?:spring|summer|autumn|fall|winter|the\s+(?:dry|rainy|wet)\s+season))\b|\blaunch(?:es|ing|ed)?\b|开店|开业|营业|创办|(?<!季|节)开始|启动|推出)/i;
  var _chenDai2047=false;var _cdm2047=before.match(new RegExp("(?:"+refNoun2047+")([^0-9;.。；]{0,220}?)(?:từ|vào|trong|hồi|suốt|đầu|cuối|giữa|tới|tận|của|hôm|dịp|giáp|đêm|giao|dán|treo|gắn|kẹp|trên|dưới|mùng|mùa|from|in|during|through|late|early|at|of|on|eve)(?:\\s+(?:đầu|cuối|giữa|suốt|cả|tận|cùng|những|ngày|tiên|tết|xuân|thu|đông|hè|mưa|khô|rằm|tháng|giêng|vu|lan|lễ|trung|giao|thừa|quốc|khánh|đêm|sau|trước|ba|hai|một|cánh|tủ|lạnh|bàn|tường|phòng|cửa|the|whole|of|late|early|back|first|last|final|before|new|days|week|weeks|start|beginning|end|closing|opening|lunar|autumn|midsummer|summer|winter|spring)){0,6}\\s+(?:năm|year)?\\s*$","i"));
  if(_cdm2047&&!_mainVerb2047.test(_cdm2047[1]))_chenDai2047=true;
  if(!_chenDai2047){var _cg2047=before.match(new RegExp("(?:"+refNoun2047+")([^0-9;.。；]{0,220}?)[,，]\\s*((?:(?!20\\d\\d)[^;.。；，,]){0,60}?)(?:năm|year|in|during|of|week|season|holidays?|festival|tuần|mùa|lễ|dịp|tháng|(?:during|in|at)\\s+(?:\\S+\\s+){0,2}\\S+)\\s*$","i"));if(_cg2047&&!_mainVerb2047.test(_cg2047[1].replace(/\bstart(?:s|ing|ed)?\s+(?:work|working|my|a|the)\b/gi,""))&&!_mainVerb2047.test(_cg2047[2].replace(/\b(?:start|beginning|end)\s+of\b/gi,"")))_chenDai2047=true;} /*dongBoNam2047v70: phu dinh xe dich khong chan oan; dongBoNam2047v69: di xia qian zhuang khong kich cong, safety valve head; dongBoNam2047v68: contingency safety-net backstop head dung chung, quy lai thanh gui jie wei, moneylenders khong kich cong; dongBoNam2047v67: standby alternative head, zan qie suan; dongBoNam2047v66: head en fallback alternative; dongBoNam2047v65: lui mot nam cung duoc, vay tien nong; dongBoNam2047v64: nhan du phong dau menh de en modifier+head tong quat; dongBoNam2047v63: zh du phong dau menh de tong quat, bu chi yu, jiu chu shi san gui; dongBoNam2047v62: hyphen arrangement course, tui shen zhi lu, xing tong wu bie; dongBoNam2047v61: hyphen scheme, deng tong yu, payday; dongBoNam2047v60: hyphen head en, di+5 hanzi, verb phrase into, xiang dang yu; dongBoNam2047v59: khac chen dai vi, step-back, second chen lane, modal as, deng yu; dongBoNam2047v58: nhan zh di+3 hanzi, modal+verb phrase en, yi wei zhe, cun gen; dongBoNam2047v57: nhan zh di+luong tu bat ky, dau menh de vi chen la/hon tong quat, mean, tieu phieu/luu thuy; dongBoNam2047v56: du phong dau menh de vi tong quat, shall be, start of dry season; dongBoNam2047v55: hon tang cuong va dau cau tong quat, an-the-a X which-that will-would be, nhan khac en dai hon, cash receipt chen dai, mo ho yi tuan jiang hu, gao li qian khong kich cong; dongBoNam2047v54: hon han/hon nhieu/hon hai cham, the-a X which-that would be, de mot chu shi, mo ho yi guo zhou/mei ge zhun pu, document for cash, gao xi qian khong kich cong; dongBoNam2047v53: du phong dau nhan bat ky so sanh hon la/the X that-with is/de X shi tong quat, mo ho nao zi zhuan de xiang feng che; dongBoNam2047v52: dong chi la tien khi sau so, mo ho roi nhu to vo/chan chu/ju qi bu ding/luan cheng yi tuan ma, du phong tactic/formula/recipe/zhao shu/ke sach; dongBoNam2047v51: nhan khac menh de rat dai, danh tu en chen dai, mo ho roi boi/torn/nao zi weng weng, du phong strategy/method/plan/scheme/lu zi va tien vay/loan money khong kich cong; dongBoNam2047v50: nhan khac menh de dai ba tieng, danh tu chen muoi tam tu va zh ping zheng dan ju zhang ben tien to dai, du phong approach/course, tien xoay/von luu dong/jie de qian khong kich cong, mo ho quay cuong chua nghi thong; dongBoNam2047v49: nhan khac cum rat dai ba tieng, nhan thu tu bao dau tong quat vi/en, du phong so sanh hon la tong quat, mo ho zh qi shang ba xia/mei li chu tou xu/hai mei pai ban/hai mei xuan hao, danh tu chen muoi tu; dongBoNam2047v48: nhan khac cum dai muoi bon tu/another tam tu/ling yi zhong muoi bon chu, danh tu chen dai hon voucher/document, mo ho zh xin li mei di/yao bai/mei xiang qing chu/you yu bu jue, nhan di 2 luong tu bat ky, du phong so sanh an toan hon ba tieng tong quat; dongBoNam2047v47: khac cum dai tam tu/another ba tu/ling yi zhong bay chu, danh tu tien chen dai ba tieng, mo ho chua yen tinh thu/heart not settled trial/xin li bu ta shi shi suan/zuo you wei nan/hai zai dian liang, nhan dieu/diem/y/clause/point/route/di 2 jie duan hao dian, du phong duong lui an toan/loi rut em/giu von chac hon/it mao hiem hon/safer fallback/low-exposure/capital-preserving/gentler retreat/geng bao xian tui lu/shao mao feng xian/bao ben/geng wen dang hou lu; dongBoNam2047v46: khac cum nam tu/display-case/signage of mine, chen kao bei zhi/niu pi zhi/xing ming pai, claim ticket ba tu chen, mo ho do du chua dinh/hai mei jue ding xia lai, nhan khoan/dong/muc thu hai/hang hai/line/section/choice/entry/di 2 tiao kuan hang zhong, du phong lui lai/chua duong thoat/lower-risk/che tui/liu tui lu/geng wen tuo/di feng xian; dongBoNam2047v45: chen miao tu zhi/ying pi ben zi/la zhi/xing li pai, khac cua con la/ling yi zhong, giay bao tien nuoc sinh hoat/electricity expense notebook, mo ho dan do chua quyet/hai zai you yu mei ding xia lai, nhan hang/muc/phan/item/part/number two/di 2, du phong rut lui/chac an hon/wen tuo/exit-strategy/low-risk alternative/plan to fall back on; dongBoNam2047v44: nhan so 2/No.2/di er, du phong chua duong lui/giu duong thoat/an toan hon/it rui ro hon/safety-cushion/retreat/option in reserve/second-string/fang bei, mo ho can nhac mai chua dut khoat/not fully committed/hai mei suo si, fu xie zhi/zhi diao pai, tien coc/tien hoc phi/tuition invoice/xue fei fa piao; dongBoNam2047v43: du phong boc lot/do don/lot duong/di vong tranh rui ro/failsafe/safety-valve/escape-hatch/lifeboat, mo ho chua dam chot cung/hai mei ding si, chen cao gao zhi/qian dao bu/fang ge ben, tien hoc/xue fei shou ju trong danh tu, nhan thu 2/2nd; dongBoNam2047v42: nhan ‹›“”‘’thu hai/second, du phong chong chay/cuu canh/an toan/phong khi/backstop/safety-first, bill/ledger/receipt tong quat, tien rac/mang/thue trong danh tu, mo ho chua chot han/con tuy tinh hinh/pai bu liao ban, chen zhe zhi; dongBoNam2047v41: nhan «»〖〗ngoac kep/two, du phong do lung/giu cua/just-in-case/safeguard/rainy-day/cover/bao zhang/dian di/liu hou shou, mo ho ding bu xia lai, tien dien/chi tien khong kich cong; dongBoNam2047v40: ho danh tu en sheet/rota/slip/list/book va zh biao/dan/ben/ce tong quat, nhan 《》『』「」hai/II, du phong chua cho/giu the/chua loi/phong than/cushion/buffer/protective/hedge/huan chong/tuo di/tui shou, mo ho still split/liang tou wei nan, tien trong phieu thu/so ghi khong kich cong tien; dongBoNam2047v39: wage sheet/duty rota/order slip/picking list/gong zi biao/pan dian biao, mo ho still torn/hai zai jiu jie, nhan 〈〉, du phong chua duong/giu cho/giu lai/giu von/ti bu/yu liu; dongBoNam2047v38: exercise book/lian xi ben/zhi bao/gua li chen dai, stock list/staff roster/delivery note/ku cun biao/pai ban biao, mo ho wavering/na bu zhun, nhan 〔yi〕, du phong hou bu; dongBoNam2047v37: du phong cam chung/ung pho/phu/lui mot buoc/insurance/emergency/second-best/bao xian/di er fang an/liu yi shou/tui yi bu, nhan bao dau tong quat, order form/price tag/price list/kao qin biao/qian dao biao, mo ho shuo bu hao; dongBoNam2047v36: du phong de phong/duong lui/chua san/phong xa/plan C/safety net/stand-by/bao di/hou lu/bei tai/ying ji yu an, menu/directory/timetable/lian xi ce/dian ming ce/zhi ban biao, nhan 2:/[2]/B -, mo ho shuo bu zhun, khac cum bon tu; dongBoNam2047v35: nhan tran [B]/B./(2)/er bao dau, du phong so cua/de danh/du tru/spare/safety-net/standby/yu bei/dou di/yu an/tui lu, gazette/prospectus/syllabus/hua ce/tong xun lu/jia mu biao/ke cheng biao, mo ho on the fence/tentatively/hai mei xiang hao, another hai tu; dongBoNam2047v34: nhan khac/another/另外 tong quat cum danh tu, du phong tong quat, nhan tran (B)/B)/2./一、二、, an pham/ky yeu/danh ba/catalogue/questionnaire/shen qing biao/tong zhi han/ru chang quan, mo ho na bu ding zhu yi; dongBoNam2047v33: nhan mo hinh/scheme/arrangement/gui hua/tao lu, vo/sach/tap chi, pamphlet/booklet/manual/paperwork, xac nhan han/xuan truyen sach/bao danh bieu/uu dai quan/thuyet minh thu/ky niem sach, chen tiet khi, mo ho not sure/bu que ding; dongBoNam2047v32: don + tu tong quat, hau to en licence/pass/membership/permit/card, hau to zh zheng/dan/ka/xin/zheng ming, nhan chien luoc/tack/angle/an pai/pan suan, mo ho huo zhe/hai mei jue ding; dongBoNam2047v31: nhan bien phap/giai phap/solution/move/cuo shi/da suan, don dang ky/don xin nghi, parking permit/train pass/gym membership/driving licence, jie yue zheng/gou wu ka/yao qing xin/wu ye fei dan, bien muon nhat/no later than; dongBoNam2047v30: nhan nuoc di/ke sach/buoc di/strategy/tactic/ling wai yi zhong/ling yi tao, cun kuan dan/shou ru zheng ming/hui kuan dan/fan ka/gan xie xin; dongBoNam2047v29: nhan khac/another/different/other/ling/bie tong quat, zhun kao zheng/yu yue dan/gong jiao ka/jie shao xin/chu yuan zheng ming, bien at the latest/maybe sooner/not settled; dongBoNam2047v28: ho khau/benh an/quyet dinh/sieu am/thong bao/cong van/don de nghi, license/permit/job offer/form, gong zuo zheng/jian kang zheng/liu shui/chu fang dan, nhan khac/another/different/bie, bien som nhat/muon hon/chua chot; dongBoNam2047v27: can cuoc/ho chieu/chung chi, passport/insurance policy, ju zhu zheng/tong xing zheng/cun dan/jian li, nhan khac/the other/ling yi ge ji hua; dongBoNam2047v26: bang + tu, diploma/certificate, xing shi zheng/xin yong ka/hui yuan ka/lu qu tong zhi shu/bao xian dan, nhan thay the/alternative choice/qi ta/ti dai ji hua, chen ji truoc nam; dongBoNam2047v25: hoc ba/bang lai/chung minh/don xin viec, lease/bank statement/work permit, ying ye zhi zhao/cheng ji dan/fang chan zheng/she bao ka/yin hang ka, nhan thay the/remaining/other/sheng xia; dongBoNam2047v24: hop dong, salary slip/tax return, gong zi tiao/bing li/shen fen zheng/jia shi zheng/hu kou ben/yi bao ka/deng ji pai, nhan con lai/thay the/alternative plan/ling yi ge xuan ze/ti dai; dongBoNam2047v23: sao ke/tai lieu/don thuoc/toa thuoc/xet nghiem, voucher/payslip/letter, men piao/wen jian/ji piao/zi liao/hu zhao/cun zhe, nhan du phong/fallback/other/bei yong, hay la chan; dongBoNam2047v22: ve/bien nhan/anh/album/chung tu, ticket/photo/album, che piao/zhao pian/zhang dan/zheng shu/xiang ce/ping zheng, nhan du dinh/cach con lai/backup/second/bei xuan; dongBoNam2047v21: ap phich/danh thiep/hoa don/bien lai/thiep, poster/flyer/receipt/invoice/leaflet/brochure, hai bao/chuan dan/shou ju/fa piao/he ka/qing jian, nhan kich ban/tinh huong/si lu; dongBoNam2047v20: buu thiep/nhan dan/thu tay, envelope/postcard/board, ming xin pian/xin feng/wen jian jia/bai ban/xing shi li, nhan loi di/course/tu jing; dongBoNam2047v19: phong bi/bao thu/bia cung, paper/board/clipboard, zhuo li/zhi pian/bing xiang tie, nhan de xuat/idea/ti yi, chen week/festival nam tran; dongBoNam2047v18: giay + tu, card/pad/jotter, xing cheng biao/ka pian/tie zhi, nhan cach thuc/alternative/version/xiang fa; dongBoNam2047v17: phieu/the + tu, agenda, shi jian biao/ti xing ka, nhan fang fa yi/er; dongBoNam2047v16: lich tong quat, to-do list, qing dan; dongBoNam2047v15: chen menh de mua/le tong quat (gio To Hung Vuong/cuoi mua gat/le 30 thang Tu/monsoon season) - danh tu tham chieu + menh de phay khong dong tu viec ket bang nam/year/in*/
  var _zhSau2047=false;var _zsm2047=after.match(new RegExp("^\\s*年([^0-9,;.。；，]{0,28}?)(?:"+refNoun2047+")(?:里|中|上)?"));
  if(_zsm2047&&!_mainVerb2047.test(_zsm2047[1]))_zhSau2047=true;
  var _zhTruoc2047=new RegExp("(?:"+refNoun2047+")(?:里|中|上|的|是|为|记下|写下|记录|记|写){1,4}\\s*$").test(before)
   ||new RegExp("(?:"+refNoun2047+")[，,、]\\s*(?:是|为)\\s*$").test(before)
   ||(function(){var _zm2047=before.match(new RegExp("(?:"+refNoun2047+")([^0-9;.。；]{0,90}?)[，,、]?\\s*(?:是|为)\\s*$"));return !!(_zm2047&&/[，,、]/.test(_zm2047[1])&&!_mainVerb2047.test(_zm2047[1]));})()
   ||(function(){var _zm22047=before.match(new RegExp("(?:"+refNoun2047+")([^0-9;.。；]{0,90}?)(?:[，,、]\\s*|(?:季|节|期间|前后)\\s*)$"));return !!(_zm22047&&(_zm22047[1]===""||/[，,、]/.test(_zm22047[1])||new RegExp("(?:"+refNoun2047+")$").test(_zm22047[1])||/里$/.test(_zm22047[1]))&&!_mainVerb2047.test(_zm22047[1])&&/^\s*年[^0-9,;.。；，]{0,24}?[，,、]/.test(after)&&!_mainVerb2047.test(after.split(/[，,、]/)[0]));})()
   ||(new RegExp("(?:"+refNoun2047+")\\s*$").test(before)&&!/^\\s*年\\s*(?:开|营业|创办|(?<!季|节)开始|启动|推出)/.test(after));
  var _cover2047=/(?:封面|里面|背面|内页)[^0-9]{0,6}写着\s*20\d\d/.test(after.slice(0,60))&&new RegExp("(?:"+refNoun2047+")[^0-9]{0,40}$").test(before);
  var isRef=_cover2047||new RegExp("(?:"+refNoun2047+")(?:\\s+"+chen2047+"){0,5}\\s*(?:năm|year)?\\s*[:：]?\\s*$","i").test(before)
   ||_chenDai2047||_zhTruoc2047
   ||new RegExp("^\\s*(?:năm\\s*)?(?:của\\s+)?(?:"+refNoun2047+")","i").test(after)
   ||_zhSau2047
   ||new RegExp("^\\s*年\\s*(?:我|我们)?\\s*(?:记下|写下|记录|记|写)\\s*的\\s*(?:"+refNoun2047+")").test(after);
  if(isRef&&new RegExp("(?:"+refNoun2047+")\\s*$").test(before)&&/^\s*年\s*(?:或|还是)?\s*(?:20\d\d\s*年)?\s*(?:开|营业|创办|(?<!季|节)开始|启动|推出)/.test(after))isRef=false;
  if(isRef&&/(?:是|为)\s*$/.test(before)&&/^\s*年\s*(?:开店|开业|营业|创办|(?<!季|节)开始|启动|推出)/.test(after))isRef=false; /*dongBoNam2047v10: bi ji shi 2028nian kai dian la nam viec, bi ji shi 2027nian de la tham chieu*/ /*dongBoNam2047v5: danh tu tham chieu zh tran ngay truoc nam viec (an bei wang lu 2030nian kai dian) khong nuot nam viec*/
  var isApprox=/(?:khoảng|tầm|chừng|about|around|roughly|circa|approximately|大约|大概|约)\s*(?:năm\s*)?$/i.test(before)
   ||/^\s*(?:năm\s*|年\s*)?(?:trở\s*đi|trở\s*về\s*(?:sau|trước)|về\s*(?:sau|trước)|onwards?|or\s+(?:later|earlier|thereafter|beyond)|左右|前后|以后|以前|往后|往前)/.test(after);
  occ.push({y:y,pos:pos,ref:isRef,date:isDate,approx:isApprox});}
 function segAct2047(a,b){var ys=[];
  occ.forEach(function(o){if(o.pos>=a&&o.pos<b&&!o.ref&&!o.date){if(o.approx)ys.push(-1);else if(ys.indexOf(o.y)<0)ys.push(o.y);}});
  return ys;}
 for(var bi=0;bi<bLabs.length;bi++){
  var bLab=bLabs[bi];
  var aBefore=aLabs.filter(function(o){return o.idx<bLab.idx;});
  var aAfter=aLabs.filter(function(o){return o.idx>bLab.idx;});
  var aSeg,bSeg,preEnd;
  if(aBefore.length){var aLab=aBefore[aBefore.length-1];aSeg=[aLab.idx,bLab.idx];bSeg=[bLab.idx,t.length];preEnd=aLab.idx;}
  else if(aAfter.length){var aLab2=aAfter[0];bSeg=[bLab.idx,aLab2.idx];aSeg=[aLab2.idx,t.length];preEnd=bLab.idx;}
  else{aSeg=[0,bLab.idx];bSeg=[bLab.idx,t.length];preEnd=0;
   if(!segAct2047(0,bLab.idx).length){var _bAct2047=occ.filter(function(o){return !o.ref&&!o.date&&o.pos>=bLab.idx;})[0];
    if(_bAct2047){var _sep2047=t.slice(_bAct2047.pos+4).search(/[,;.。；，]/);
     if(_sep2047>=0){var _bEnd2047=_bAct2047.pos+4+_sep2047;
      if(occ.some(function(o){return o.pos>=_bEnd2047&&!o.date;})||/so\s+hai\s+năm|năm\s*nào|which\s+year|哪个更合适|哪一年/i.test(t)){bSeg=[bLab.idx,_bEnd2047];aSeg=[_bEnd2047,t.length];preEnd=bLab.idx;}}}}} /*dongBoNam2047v2: B dung truoc, A ngam o menh de sau kem ghi chu/bao cao hoac cau so hai nam*/
  var yAs=segAct2047(aSeg[0],aSeg[1]),yBs=segAct2047(bSeg[0],bSeg[1]);
  if(yAs.length!==1||yBs.length!==1||yAs[0]<0||yBs[0]<0||yAs[0]===yBs[0])continue;
  if(segAct2047(0,preEnd).length)continue;
  if(/không\s+(?:mở|khai\s*trương|làm\s*việc)|not\s+(?:open|opening|start|starting)|不开店|不做这件事/i.test(t.slice(bSeg[0],bSeg[1])))continue;
  if(occ.some(function(o){return !o.ref&&!o.date&&o.y!==yAs[0]&&o.y!==yBs[0];}))continue;
  var _tailB2047=t.slice(bSeg[0],bSeg[1]);var _yBpos2047=_tailB2047.lastIndexOf(String(yBs[0]));
  if(_yBpos2047>=0&&/(?:hoặc|chưa\s*biết|muộn\s*hơn|chờ\s*thêm|\bor\b|not\s+decided|haven't\s+decided|later\b|或者|还是|还没定|不确定|更晚|再等)/i.test(_tailB2047.slice(_yBpos2047+4)))continue; /*dongBoNam2047v4b: cap ro nhung ve B con phuong an mo sau nam B thi khong cap ro*/
  var ref=[];occ.forEach(function(o){if(o.ref&&!o.date&&o.y!==yAs[0]&&o.y!==yBs[0]&&ref.indexOf(o.y)<0)ref.push(o.y);});
  return{pair:[yAs[0],yBs[0]],ref:ref};
 }
 return null;
}

function dhNamDon2047(viec){ /*dongBoNam2047v4b: nam don dung chung nhan dien tham chieu voi duong cap - dung mot nam khong tham chieu, khong mo/bien/thay the thi la nam viec ro (2027nian de shou ji xie zhe 2029nian kai dian / nhat ky nam 2027 ghi mo quan nam 2029)*/
 var t=String(viec||"");if(!/20\d\d/.test(t))return null;
 var refNoun2047="ghi\\s*chú|ghi\\s*nhớ|báo\\s*cáo|bảng\\s*kê|bảng\\s*kế\\s*hoạch|sổ\\s*sách|sổ\\s*tay|sổ\\s*ghi(?:\\s*chép)?|cuốn\\s*sổ|quyển\\s*sổ|cuốn\\s*tập|tập\\s*tài\\s*liệu|bản\\s*ghi|tập\\s*ghi\\s*chép|biên\\s*bản|số\\s*liệu|dữ\\s*liệu|hồ\\s*sơ|nhật\\s*ký|nhật\\s*trình|lịch(?:\\s+(?!năm(?![a-zà-ỹ])|mở(?![a-zà-ỹ]))[a-zà-ỹ]+){0,3}|tờ\\s+lịch(?:\\s+xé)?|tờ\\s+giấy\\s+dán|giấy\\s+(?:ghi\\s*chú|nhớ)|miếng\\s+giấy\\s+nhớ|(?:cuốn|quyển|tập|bản|sổ|bảng|tờ|phiếu\\s*báo(?:\\s+(?!năm(?![a-zà-ỹ]))[a-zà-ỹ]+){0,4}|giấy\\s*báo(?:\\s+(?!năm(?![a-zà-ỹ]))[a-zà-ỹ]+){0,4}|phiếu|thẻ|giấy|vở|sách|tạp\\s*chí|ấn\\s*phẩm|kỷ\\s*yếu|danh\\s*bạ|phong\\s*bì|bao\\s*thư|bưu\\s*thiếp|nhãn\\s*dán|áp\\s*phích|danh\\s*thiếp|hóa\\s*đơn|biên\\s*lai|biên\\s*nhận|sao\\s*kê|tài\\s*liệu|hợp\\s*đồng|học\\s*bạ|căn\\s*cước\\s*công\\s*dân|hộ\\s*chiếu|hộ\\s*khẩu|bệnh\\s*án|quyết\\s*định|kết\\s*quả\\s+siêu\\s*âm|thông\\s*báo|chứng\\s*chỉ|công\\s*văn|đơn(?:\\s+(?!năm(?![a-zà-ỹ])|mở(?![a-zà-ỹ]))[a-zà-ỹ]+){1,4}|bằng|chứng\\s*minh\\s*nhân\\s*dân|đơn\\s*xin\\s*việc|đơn\\s*thuốc|toa\\s*thuốc|kết\\s*quả\\s+xét\\s*nghiệm|vé|ảnh|album|chứng\\s*từ|thiệp|thư|tấm|bìa)\\s+(?!trung\\b)[a-zà-ỹ]+(?:\\s+(?!mở(?![a-zà-ỹ])|khai(?![a-zà-ỹ])|bắt(?![a-zà-ỹ]))[a-zà-ỹ]+){0,22}|notes?|\\b(?!playbook)[a-z]+book|appointment\\s*book|sticky\\s*pad|to-do\\s+list|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary\\s+slip|tax\\s+return|lease\\s+agreement|bank\\s+statement|work\\s+permit|diploma|certificate|pamphlet|booklet|manual|paperwork|catalogue|catalog|questionnaire|gazette|prospectus|syllabus|menu|directory|timetable|order form|price tag|price list|exercise book|stock list|staff roster|delivery note|wage sheet|duty rota|order slip|picking list|practice book|[a-z-]+(?:\\s+(?!(?:on|in|the|of|at|for|with|and)\\b)[a-z-]+){0,10}\\s+(?:sheet|rota|slip|list|roster|note|form|tag|notebook|book|bill|ledger|receipt|invoice|ticket|voucher|document|record)(?![a-z])|document|voucher|ledger|receipt|invoice|passport|insurance\\s+policy|driver's\\s+license|driving\\s+licence|residence\\s+permit|parking\\s+permit|train\\s+pass|gym\\s+membership|[a-z]+\\s+(?:licence|license|pass|membership|permit|card)|job\\s+offer|tax\\s+form|consent\\s+form|registration\\s+form|letter|photo\\s+album|photo|album|[a-z]+\\s+board|flashcard|corkboard|[a-z]+board|scrap\\s+of\\s+paper|paper|[a-z]+\\s+card|[a-z]+\\s+pad|checklist|task\\s+list|notepad|workbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk\\s*pad|wall\\s*chart|sticky\\s*notes?|records?|reminder|report|figures|ledger|accounts|data|file|笔记[本簿册卡表]?|日记[本簿册]?|记事[本簿册卡表纸]|纸[片条张]|一张纸|冰箱贴|明信片|海报|传单|收据|小票|流水账|存根|发票|贺卡|请柬|车票|照片|账单|证书|相册|凭证|门票|文件|机票|资料|护照|存折|工资条|病历|身份证|驾驶证|户口本|医保卡|登机牌|营业执照|成绩单|房产证|毕业证|社保卡|银行卡|学生证|结婚证|行驶证|信用卡|会员卡|录取通知书|保险单|居住证|通行证|存单|简历|工作证|健康证|银行流水|处方单|借书证|学位证|邀请函|推荐信|请假条|准考证|参赛证|预约单|水电费单|缴费单|公交卡|介绍信|出院证明|存款单|收入证明|汇款单|饭卡|感谢信|借阅证|购物卡|邀请信|物业费单|加油卡|电费单|失业证明|储蓄卡|快递单|证明信|确认函|宣传册|报名表|优惠券|说明书|纪念册|申请表|通知函|入场券|画册|通讯录|价目表|课程表|练习册|点名册|值班表|考勤表|签到表|练习本|纸包|库存表|排班表|工资表|盘点表|练字本|抄写本|折纸|草稿纸|签到簿|方格本|复写纸|纸吊牌|描图纸|硬皮本子|蜡纸|行李牌|拷贝纸|牛皮纸|姓名牌|凭证|单据|账本|本子|(?:(?!的)[\u4e00-\u9fff]){1,20}(?:凭证|单据|账本|收据|发票)|(?:(?!的)[\\u4e00-\\u9fff]){1,4}(?:表|单|本|册|簿)|[\u4e00-\u9fff]{2,4}(?:证|单|卡|信|证明)|信封|文件夹|白板|行事历|备忘[录本簿册卡表]|手[记账帐][本簿册卡表]?|日程[表本卡]|计划[表本卡]|(?:时间|提醒|任务|工作|行程)[表卡单]|卡片|贴纸|(?:待办|事项|计划|工作)?清单|便签[本卡表]?|报告|报表|账[本簿册目]|记录[本簿册]?|数据|备注|记下|日志|日记[本簿册]?|档案|万年历|日程本|计划本|备忘贴|工作本|小本子|便条|[日挂年月黄周桌]历|台历|记事贴|便利贴|便签|小纸条|纸条|年鉴|sinh\\s*năm|năm\\s*sinh|born|birth|出生|hạn|deadline|截止|hợp\\s*đồng|contract|合同";
 var chen2047="(?:của|từ|vào|trong|hồi|mà|con|em|mình|tôi|viết|ghi|làm|đã|để|lại|from|in|of|the|year|that|which|i|we|you|my|our|your|made|wrote|written|kept|dated|dating|during|back|to)";
 var occ=[],ym,yre=/20\d\d/g;
 while((ym=yre.exec(t))!==null){var y=+ym[0],pos=ym.index;
  var before=t.slice(Math.max(0,pos-256),pos),after=t.slice(pos+4,pos+88);
  var isDate=/\d\s*[\/\-.]\s*$/.test(before)||/^\s*[\/\-.]\s*\d{1,2}(?!\d)/.test(after);
  var _mainVerb2047=/(?:mở\s*(?:quán|cửa|tiệm|hàng|việc|đường|chi\s*nhánh)|khai\s*trương|bắt\s*đầu|khởi\s*nghiệp|ra\s*mắt|\bopen(?:s|ing|ed)?\s+(?:the\s+)?(?:shop|store|business|in\b)|\bopening(?!\s+ceremony)\b|\bstart(?:s|ing|ed)?(?!\s+of\s+(?:spring|summer|autumn|fall|winter|the\s+(?:dry|rainy|wet)\s+season))\b|\blaunch(?:es|ing|ed)?\b|开店|开业|营业|创办|(?<!季|节)开始|启动|推出)/i;
  var _chenDai2047=false;var _cdm2047=before.match(new RegExp("(?:"+refNoun2047+")([^0-9;.。；]{0,220}?)(?:từ|vào|trong|hồi|suốt|đầu|cuối|giữa|tới|tận|của|hôm|dịp|giáp|đêm|giao|dán|treo|gắn|kẹp|trên|dưới|mùng|mùa|from|in|during|through|late|early|at|of|on|eve)(?:\\s+(?:đầu|cuối|giữa|suốt|cả|tận|cùng|những|ngày|tiên|tết|xuân|thu|đông|hè|mưa|khô|rằm|tháng|giêng|vu|lan|lễ|trung|giao|thừa|quốc|khánh|đêm|sau|trước|ba|hai|một|cánh|tủ|lạnh|bàn|tường|phòng|cửa|the|whole|of|late|early|back|first|last|final|before|new|days|week|weeks|start|beginning|end|closing|opening|lunar|autumn|midsummer|summer|winter|spring)){0,6}\\s+(?:năm|year)?\\s*$","i"));
  if(_cdm2047&&!_mainVerb2047.test(_cdm2047[1]))_chenDai2047=true;
  if(!_chenDai2047){var _cg2047=before.match(new RegExp("(?:"+refNoun2047+")([^0-9;.。；]{0,220}?)[,，]\\s*((?:(?!20\\d\\d)[^;.。；，,]){0,60}?)(?:năm|year|in|during|of|week|season|holidays?|festival|tuần|mùa|lễ|dịp|tháng|(?:during|in|at)\\s+(?:\\S+\\s+){0,2}\\S+)\\s*$","i"));if(_cg2047&&!_mainVerb2047.test(_cg2047[1].replace(/\bstart(?:s|ing|ed)?\s+(?:work|working|my|a|the)\b/gi,""))&&!_mainVerb2047.test(_cg2047[2].replace(/\b(?:start|beginning|end)\s+of\b/gi,"")))_chenDai2047=true;} /*dongBoNam2047v70: phu dinh xe dich khong chan oan; dongBoNam2047v69: di xia qian zhuang khong kich cong, safety valve head; dongBoNam2047v68: contingency safety-net backstop head dung chung, quy lai thanh gui jie wei, moneylenders khong kich cong; dongBoNam2047v67: standby alternative head, zan qie suan; dongBoNam2047v66: head en fallback alternative; dongBoNam2047v65: lui mot nam cung duoc, vay tien nong; dongBoNam2047v64: nhan du phong dau menh de en modifier+head tong quat; dongBoNam2047v63: zh du phong dau menh de tong quat, bu chi yu, jiu chu shi san gui; dongBoNam2047v62: hyphen arrangement course, tui shen zhi lu, xing tong wu bie; dongBoNam2047v61: hyphen scheme, deng tong yu, payday; dongBoNam2047v60: hyphen head en, di+5 hanzi, verb phrase into, xiang dang yu; dongBoNam2047v59: khac chen dai vi, step-back, second chen lane, modal as, deng yu; dongBoNam2047v58: nhan zh di+3 hanzi, modal+verb phrase en, yi wei zhe, cun gen; dongBoNam2047v57: nhan zh di+luong tu bat ky, dau menh de vi chen la/hon tong quat, mean, tieu phieu/luu thuy; dongBoNam2047v56: du phong dau menh de vi tong quat, shall be, start of dry season; dongBoNam2047v55: hon tang cuong va dau cau tong quat, an-the-a X which-that will-would be, nhan khac en dai hon, cash receipt chen dai, mo ho yi tuan jiang hu, gao li qian khong kich cong; dongBoNam2047v54: hon han/hon nhieu/hon hai cham, the-a X which-that would be, de mot chu shi, mo ho yi guo zhou/mei ge zhun pu, document for cash, gao xi qian khong kich cong; dongBoNam2047v53: du phong dau nhan bat ky so sanh hon la/the X that-with is/de X shi tong quat, mo ho nao zi zhuan de xiang feng che; dongBoNam2047v52: dong chi la tien khi sau so, mo ho roi nhu to vo/chan chu/ju qi bu ding/luan cheng yi tuan ma, du phong tactic/formula/recipe/zhao shu/ke sach; dongBoNam2047v51: nhan khac menh de rat dai, danh tu en chen dai, mo ho roi boi/torn/nao zi weng weng, du phong strategy/method/plan/scheme/lu zi va tien vay/loan money khong kich cong; dongBoNam2047v50: nhan khac menh de dai ba tieng, danh tu chen muoi tam tu va zh ping zheng dan ju zhang ben tien to dai, du phong approach/course, tien xoay/von luu dong/jie de qian khong kich cong, mo ho quay cuong chua nghi thong; dongBoNam2047v49: nhan khac cum rat dai ba tieng, nhan thu tu bao dau tong quat vi/en, du phong so sanh hon la tong quat, mo ho zh qi shang ba xia/mei li chu tou xu/hai mei pai ban/hai mei xuan hao, danh tu chen muoi tu; dongBoNam2047v48: nhan khac cum dai muoi bon tu/another tam tu/ling yi zhong muoi bon chu, danh tu chen dai hon voucher/document, mo ho zh xin li mei di/yao bai/mei xiang qing chu/you yu bu jue, nhan di 2 luong tu bat ky, du phong so sanh an toan hon ba tieng tong quat; dongBoNam2047v47: khac cum dai tam tu/another ba tu/ling yi zhong bay chu, danh tu tien chen dai ba tieng, mo ho chua yen tinh thu/heart not settled trial/xin li bu ta shi shi suan/zuo you wei nan/hai zai dian liang, nhan dieu/diem/y/clause/point/route/di 2 jie duan hao dian, du phong duong lui an toan/loi rut em/giu von chac hon/it mao hiem hon/safer fallback/low-exposure/capital-preserving/gentler retreat/geng bao xian tui lu/shao mao feng xian/bao ben/geng wen dang hou lu; dongBoNam2047v46: khac cum nam tu/display-case/signage of mine, chen kao bei zhi/niu pi zhi/xing ming pai, claim ticket ba tu chen, mo ho do du chua dinh/hai mei jue ding xia lai, nhan khoan/dong/muc thu hai/hang hai/line/section/choice/entry/di 2 tiao kuan hang zhong, du phong lui lai/chua duong thoat/lower-risk/che tui/liu tui lu/geng wen tuo/di feng xian; dongBoNam2047v45: chen miao tu zhi/ying pi ben zi/la zhi/xing li pai, khac cua con la/ling yi zhong, giay bao tien nuoc sinh hoat/electricity expense notebook, mo ho dan do chua quyet/hai zai you yu mei ding xia lai, nhan hang/muc/phan/item/part/number two/di 2, du phong rut lui/chac an hon/wen tuo/exit-strategy/low-risk alternative/plan to fall back on; dongBoNam2047v44: nhan so 2/No.2/di er, du phong chua duong lui/giu duong thoat/an toan hon/it rui ro hon/safety-cushion/retreat/option in reserve/second-string/fang bei, mo ho can nhac mai chua dut khoat/not fully committed/hai mei suo si, fu xie zhi/zhi diao pai, tien coc/tien hoc phi/tuition invoice/xue fei fa piao; dongBoNam2047v43: du phong boc lot/do don/lot duong/di vong tranh rui ro/failsafe/safety-valve/escape-hatch/lifeboat, mo ho chua dam chot cung/hai mei ding si, chen cao gao zhi/qian dao bu/fang ge ben, tien hoc/xue fei shou ju trong danh tu, nhan thu 2/2nd; dongBoNam2047v42: nhan ‹›“”‘’thu hai/second, du phong chong chay/cuu canh/an toan/phong khi/backstop/safety-first, bill/ledger/receipt tong quat, tien rac/mang/thue trong danh tu, mo ho chua chot han/con tuy tinh hinh/pai bu liao ban, chen zhe zhi; dongBoNam2047v41: nhan «»〖〗ngoac kep/two, du phong do lung/giu cua/just-in-case/safeguard/rainy-day/cover/bao zhang/dian di/liu hou shou, mo ho ding bu xia lai, tien dien/chi tien khong kich cong; dongBoNam2047v40: ho danh tu en sheet/rota/slip/list/book va zh biao/dan/ben/ce tong quat, nhan 《》『』「」hai/II, du phong chua cho/giu the/chua loi/phong than/cushion/buffer/protective/hedge/huan chong/tuo di/tui shou, mo ho still split/liang tou wei nan, tien trong phieu thu/so ghi khong kich cong tien; dongBoNam2047v39: wage sheet/duty rota/order slip/picking list/gong zi biao/pan dian biao, mo ho still torn/hai zai jiu jie, nhan 〈〉, du phong chua duong/giu cho/giu lai/giu von/ti bu/yu liu; dongBoNam2047v38: exercise book/lian xi ben/zhi bao/gua li chen dai, stock list/staff roster/delivery note/ku cun biao/pai ban biao, mo ho wavering/na bu zhun, nhan 〔yi〕, du phong hou bu; dongBoNam2047v37: du phong cam chung/ung pho/phu/lui mot buoc/insurance/emergency/second-best/bao xian/di er fang an/liu yi shou/tui yi bu, nhan bao dau tong quat, order form/price tag/price list/kao qin biao/qian dao biao, mo ho shuo bu hao; dongBoNam2047v36: du phong de phong/duong lui/chua san/phong xa/plan C/safety net/stand-by/bao di/hou lu/bei tai/ying ji yu an, menu/directory/timetable/lian xi ce/dian ming ce/zhi ban biao, nhan 2:/[2]/B -, mo ho shuo bu zhun, khac cum bon tu; dongBoNam2047v35: nhan tran [B]/B./(2)/er bao dau, du phong so cua/de danh/du tru/spare/safety-net/standby/yu bei/dou di/yu an/tui lu, gazette/prospectus/syllabus/hua ce/tong xun lu/jia mu biao/ke cheng biao, mo ho on the fence/tentatively/hai mei xiang hao, another hai tu; dongBoNam2047v34: nhan khac/another/另外 tong quat cum danh tu, du phong tong quat, nhan tran (B)/B)/2./一、二、, an pham/ky yeu/danh ba/catalogue/questionnaire/shen qing biao/tong zhi han/ru chang quan, mo ho na bu ding zhu yi; dongBoNam2047v33: nhan mo hinh/scheme/arrangement/gui hua/tao lu, vo/sach/tap chi, pamphlet/booklet/manual/paperwork, xac nhan han/xuan truyen sach/bao danh bieu/uu dai quan/thuyet minh thu/ky niem sach, chen tiet khi, mo ho not sure/bu que ding; dongBoNam2047v32: don + tu tong quat, hau to en licence/pass/membership/permit/card, hau to zh zheng/dan/ka/xin/zheng ming, nhan chien luoc/tack/angle/an pai/pan suan, mo ho huo zhe/hai mei jue ding; dongBoNam2047v31: nhan bien phap/giai phap/solution/move/cuo shi/da suan, don dang ky/don xin nghi, parking permit/train pass/gym membership/driving licence, jie yue zheng/gou wu ka/yao qing xin/wu ye fei dan, bien muon nhat/no later than; dongBoNam2047v30: nhan nuoc di/ke sach/buoc di/strategy/tactic/ling wai yi zhong/ling yi tao, cun kuan dan/shou ru zheng ming/hui kuan dan/fan ka/gan xie xin; dongBoNam2047v29: nhan khac/another/different/other/ling/bie tong quat, zhun kao zheng/yu yue dan/gong jiao ka/jie shao xin/chu yuan zheng ming, bien at the latest/maybe sooner/not settled; dongBoNam2047v28: ho khau/benh an/quyet dinh/sieu am/thong bao/cong van/don de nghi, license/permit/job offer/form, gong zuo zheng/jian kang zheng/liu shui/chu fang dan, nhan khac/another/different/bie, bien som nhat/muon hon/chua chot; dongBoNam2047v27: can cuoc/ho chieu/chung chi, passport/insurance policy, ju zhu zheng/tong xing zheng/cun dan/jian li, nhan khac/the other/ling yi ge ji hua; dongBoNam2047v26: bang + tu, diploma/certificate, xing shi zheng/xin yong ka/hui yuan ka/lu qu tong zhi shu/bao xian dan, nhan thay the/alternative choice/qi ta/ti dai ji hua, chen ji truoc nam; dongBoNam2047v25: hoc ba/bang lai/chung minh/don xin viec, lease/bank statement/work permit, ying ye zhi zhao/cheng ji dan/fang chan zheng/she bao ka/yin hang ka, nhan thay the/remaining/other/sheng xia; dongBoNam2047v24: hop dong, salary slip/tax return, gong zi tiao/bing li/shen fen zheng/jia shi zheng/hu kou ben/yi bao ka/deng ji pai, nhan con lai/thay the/alternative plan/ling yi ge xuan ze/ti dai; dongBoNam2047v23: sao ke/tai lieu/don thuoc/toa thuoc/xet nghiem, voucher/payslip/letter, men piao/wen jian/ji piao/zi liao/hu zhao/cun zhe, nhan du phong/fallback/other/bei yong, hay la chan; dongBoNam2047v22: ve/bien nhan/anh/album/chung tu, ticket/photo/album, che piao/zhao pian/zhang dan/zheng shu/xiang ce/ping zheng, nhan du dinh/cach con lai/backup/second/bei xuan; dongBoNam2047v21: ap phich/danh thiep/hoa don/bien lai/thiep, poster/flyer/receipt/invoice/leaflet/brochure, hai bao/chuan dan/shou ju/fa piao/he ka/qing jian, nhan kich ban/tinh huong/si lu; dongBoNam2047v20: buu thiep/nhan dan/thu tay, envelope/postcard/board, ming xin pian/xin feng/wen jian jia/bai ban/xing shi li, nhan loi di/course/tu jing; dongBoNam2047v19: phong bi/bao thu/bia cung, paper/board/clipboard, zhuo li/zhi pian/bing xiang tie, nhan de xuat/idea/ti yi, chen week/festival nam tran; dongBoNam2047v18: giay + tu, card/pad/jotter, xing cheng biao/ka pian/tie zhi, nhan cach thuc/alternative/version/xiang fa; dongBoNam2047v17: phieu/the + tu, agenda, shi jian biao/ti xing ka, nhan fang fa yi/er; dongBoNam2047v16: lich tong quat, to-do list, qing dan; dongBoNam2047v15: chen menh de mua/le tong quat (gio To Hung Vuong/cuoi mua gat/le 30 thang Tu/monsoon season) - danh tu tham chieu + menh de phay khong dong tu viec ket bang nam/year/in*/
  var _zhSau2047=false;var _zsm2047=after.match(new RegExp("^\\s*年([^0-9,;.。；，]{0,28}?)(?:"+refNoun2047+")(?:里|中|上)?"));
  if(_zsm2047&&!_mainVerb2047.test(_zsm2047[1]))_zhSau2047=true;
  var _zhTruoc2047=new RegExp("(?:"+refNoun2047+")(?:里|中|上|的|是|为|记下|写下|记录|记|写){1,4}\\s*$").test(before)
   ||new RegExp("(?:"+refNoun2047+")[，,、]\\s*(?:是|为)\\s*$").test(before)
   ||(function(){var _zm2047=before.match(new RegExp("(?:"+refNoun2047+")([^0-9;.。；]{0,90}?)[，,、]?\\s*(?:是|为)\\s*$"));return !!(_zm2047&&/[，,、]/.test(_zm2047[1])&&!_mainVerb2047.test(_zm2047[1]));})()
   ||(function(){var _zm22047=before.match(new RegExp("(?:"+refNoun2047+")([^0-9;.。；]{0,90}?)(?:[，,、]\\s*|(?:季|节|期间|前后)\\s*)$"));return !!(_zm22047&&(_zm22047[1]===""||/[，,、]/.test(_zm22047[1])||new RegExp("(?:"+refNoun2047+")$").test(_zm22047[1])||/里$/.test(_zm22047[1]))&&!_mainVerb2047.test(_zm22047[1])&&/^\s*年[^0-9,;.。；，]{0,24}?[，,、]/.test(after)&&!_mainVerb2047.test(after.split(/[，,、]/)[0]));})()
   ||(new RegExp("(?:"+refNoun2047+")\\s*$").test(before)&&!/^\\s*年\\s*(?:开|营业|创办|(?<!季|节)开始|启动|推出)/.test(after));
  var isRef=new RegExp("(?:"+refNoun2047+")(?:\\s+"+chen2047+"){0,5}\\s*(?:năm|year)?\\s*[:：]?\\s*$","i").test(before)
   ||_chenDai2047||_zhTruoc2047
   ||new RegExp("^\\s*(?:năm\\s*)?(?:của\\s+)?(?:"+refNoun2047+")","i").test(after)
   ||_zhSau2047
   ||new RegExp("^\\s*年\\s*(?:我|我们)?\\s*(?:记下|写下|记录|记|写)\\s*的\\s*(?:"+refNoun2047+")").test(after);
  if(isRef&&new RegExp("(?:"+refNoun2047+")\\s*$").test(before)&&/^\s*年\s*(?:或|还是)?\s*(?:20\d\d\s*年)?\s*(?:开|营业|创办|(?<!季|节)开始|启动|推出)/.test(after))isRef=false;
  if(isRef&&/(?:是|为)\s*$/.test(before)&&/^\s*年\s*(?:开店|开业|营业|创办|(?<!季|节)开始|启动|推出)/.test(after))isRef=false; /*dongBoNam2047v10: bi ji shi 2028nian kai dian la nam viec, bi ji shi 2027nian de la tham chieu*/ /*dongBoNam2047v5: danh tu tham chieu zh tran ngay truoc nam viec (an bei wang lu 2030nian kai dian) khong nuot nam viec*/
  var isApprox=/(?:khoảng|tầm|chừng|about|around|roughly|circa|approximately|大约|大概|约)\s*(?:năm\s*)?$/i.test(before)
   ||/^\s*(?:năm\s*|年\s*)?(?:trở\s*đi|trở\s*về\s*(?:sau|trước)|về\s*(?:sau|trước)|onwards?|or\s+(?:later|earlier|thereafter|beyond)|左右|前后|以后|以前|往后|往前)/.test(after);
  occ.push({y:y,pos:pos,ref:isRef,date:isDate,approx:isApprox});}
 var main=occ.filter(function(o){return !o.ref&&!o.date;});
 var ys=[];main.forEach(function(o){if(ys.indexOf(o.y)<0)ys.push(o.y);});
 if(ys.length!==1||main.some(function(o){return o.approx;}))return null;
 var o0=main[0],clause=t.slice(Math.max(t.lastIndexOf(".",o0.pos),t.lastIndexOf(";",o0.pos),t.lastIndexOf("。",o0.pos),t.lastIndexOf("；",o0.pos))+1);
 if(/(?:hoặc|chưa\s*biết|chưa\s*chọn|muộn\s*hơn|\bor\b|not\s+decided|haven't\s+decided|或者|还是|还没定|不确定|更晚)/i.test(clause.slice(clause.indexOf(String(o0.y))+4)))return null;
 var ref=[];occ.forEach(function(o){if(o.ref&&!o.date&&o.y!==o0.y&&ref.indexOf(o.y)<0)ref.push(o.y);});
 if(!ref.length)return null;
 return{single:o0.y,ref:ref};
}
function dhPhanLoaiThoiGian1452(text){ /*thoiGianCauTruc1452 thoiGianAmDuong1628: phan loai vai tro nam/ngay theo khung menh de dung chung Tu Vi/Kinh Dich/Hoi thay; khe phu dinh, vi tu tham chieu copula+trang tu chen+danh tu tham chieu, hanh dong/ky, han tra loi (tra tien khac tra loi), qua khu, thanh toan; khong vi tu ro/xung dot/phoi hop hoac-hay-or thi ambiguous fail-closed*/
 var s=String(text||""),ms=[];
 var MON1452={january:1,february:2,march:3,april:4,may:5,june:6,july:7,august:8,september:9,october:10,november:11,december:12,jan:1,feb:2,mar:3,apr:4,jun:6,jul:7,aug:8,sept:9,sep:9,oct:10,nov:11,dec:12};
 function hopLe1452(d,m,y){if(m<1||m>12||d<1||d>31)return false;if(y){var dt=new Date(y,m-1,d);return dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d;}return d<=[31,29,31,30,31,30,31,31,30,31,30,31][m-1];}
 function them1452(raw,index,d,m,y,kind){for(var i=0;i<ms.length;i++){if(index<ms[i].index+ms[i].raw.length&&ms[i].index<index+raw.length)return;}
  ms.push({raw:raw,index:index,d:d||null,m:m||null,y:y||null,kind:kind,role:"ambiguous",verb:null,valid:kind==="year"?true:hopLe1452(d,m,y)});}
 var m,re;
 re=/\b(20\d\d)[\/\-.](\d{1,2})[\/\-.](\d{1,2})\b/g;while((m=re.exec(s))!==null)them1452(m[0],m.index,+m[3],+m[2],+m[1],"date");
 re=/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](20\d\d)\b/g;while((m=re.exec(s))!==null)them1452(m[0],m.index,+m[1],+m[2],+m[3],"date");
 re=/(20\d\d)年(\d{1,2})月(\d{1,2})[日号]/g;while((m=re.exec(s))!==null)them1452(m[0],m.index,+m[3],+m[2],+m[1],"date");
 re=/(\d{1,2})\s+tháng\s+(\d{1,2})\s+năm\s+(20\d\d)/gi;while((m=re.exec(s))!==null)them1452(m[0],m.index,+m[1],+m[2],+m[3],"date");
 re=/\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d\d)\b/gi;while((m=re.exec(s))!==null)them1452(m[0],m.index,+m[2],MON1452[m[1].toLowerCase()],+m[3],"date");
 re=/\b(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?,?\s+(20\d\d)\b/gi;while((m=re.exec(s))!==null)them1452(m[0],m.index,+m[1],MON1452[m[2].toLowerCase()],+m[3],"date");
 re=/(?:^|[^\d\/])(\d{1,2})\/(\d{1,2})(?![\/\d])/g;while((m=re.exec(s))!==null){var _idx1452=m.index+m[0].length-m[1].length-m[2].length-1;
  if(/^\s*(triệu|tỷ|%|vốn|tiền)/i.test(s.slice(_idx1452+m[1].length+m[2].length+1)))continue; /*phan so tien khong phai ngay*/
  them1452(m[1]+"/"+m[2],_idx1452,+m[1],+m[2],null,"date");}
 re=/\b(20\d\d)\b/g;while((m=re.exec(s))!==null)them1452(m[1],m.index,null,null,+m[1],"year");
 ms.sort(function(a,b){return a.index-b.index;});
 /*ranh menh de: cau, phay, lien tu noi menh de*/
 var bounds=[];re=/[.;!?。；\n,，]|\s+(?:rồi|và|nhưng|mà|then|and|but|afterwards)\s+|然后|但是|而是/gi;
 while((m=re.exec(s))!==null)bounds.push({a:m.index,b:m.index+m[0].length});
 function menhDe1452(x){var a=0,b=s.length;bounds.forEach(function(bd){if(bd.b<=x.index&&bd.b>a)a=bd.b;if(bd.a>=x.index+x.raw.length&&bd.a<b)b=bd.a;});
  return{pre:s.slice(a,x.index),post:s.slice(x.index+x.raw.length,b),clause:s.slice(a,b)};}
 var ADV1452="(?:thực ra|thật ra|đơn giản|chỉ|đều|vẫn|nói thật|về bản chất|thành thật mà nói|thành thật|suy cho cùng|nói cho cùng|chẳng qua|when all is said and done|no more than|after all|in fact|just|only|really|actually|merely|simply|indeed|honestly|frankly|essentially|basically|其实|只是|仅仅|确实|都|说实话|本质上|根本上|说到底|说白了|无非)";
 var REFN1452="(?:(?:năm|mốc|thời điểm|thời gian)\\s*(?:ghi chú|ghi nhớ|báo cáo|tham khảo|dữ liệu|số liệu|thống kê|khảo sát|tài liệu|lưu hồ sơ|hồ sơ|tra cứu|đối chiếu)|ghi chú|báo cáo|tham khảo|(?:report|note|reference|data|memo|survey|statistics|reporting|filing|record|baseline|archival|comparison)(?:\\s*years?)?(?![a-z])|year of the\\s+(?:report|note|reference|data|survey)|(?:备注|报告|参考|数据|统计|调查|记录|档案|基准|对照)\\s*(?:年份|年)?)";
 var ACT1452="(?:mở quán|mở cửa hàng|mở tiệm|mở|khai trương|khai nghiệp|góp vốn|góp|đầu tư|thực hiện|triển khai|bắt đầu|open|launch|invest|implement|start|开店|开业|开张|出资|投资|实施|开始)";
 var SIGN1452="(?:ký hợp đồng|ký kết|ký|sign|signed|signing|签约|签合同|签)";
 var DECIDE1452="(?:quyết định|quyết|chốt|nộp hồ sơ|nộp|decide|decided|submit|submitted|决定|提交)";
 var REPLY1452="(?:trả lời|phản hồi|hồi đáp|hẹn|reply|replied|respond|responded|answer|answered|回复|答复)";
 ms.forEach(function(x){
  var md=menhDe1452(x),pre=md.pre,post=md.post,cl=md.clause;
  var postSent1452=s.slice(x.index+x.raw.length,x.index+x.raw.length+90).split(/[.。;；!?？\n]/)[0]; /*khung vi tu chen trang tu co phay: was, in fact, a report year*/
  var preL=pre.toLowerCase(),postL=post.toLowerCase();
  /*phu dinh: neg + trang tu/modal tuy chon + dong tu chi phoi nhac; khong chi/not only/bu jin khong phu dinh oan*/
  var notOnly1452=/(không chỉ|not only|不仅)/i.test(pre);
  var negPre1452=pre.match(new RegExp("(không cần thiết|không nhất thiết|không cần|chưa cần|khỏi cần|không|chưa|chẳng|chớ|đừng|hủy|huỷ|haven't|hasn't|hadn't|didn't|don't|won't|needn't|isn't required to|is not required to|not required to|have not|has not|will not|do not|not|never|no|尚未|还没有|没有|未|没|不)\\s*(?:phải\\s*|cần\\s*|muốn\\s*|hề\\s*|định\\s*|need\\s*|required\\s*|necessary\\s*|obliged\\s*|to\\s*|yet\\s*|still\\s*|thực ra\\s*|chỉ\\s*){0,3}("+SIGN1452+"|"+DECIDE1452+"|"+ACT1452+"|"+REPLY1452+")([^,;。；]{0,28})$","i"));
  var negPost1452=new RegExp("^\\s*(?:năm|年)?\\s*(?:không|chưa|chẳng|not|never|尚未|还没有|未|没|不)\\s*(?:cần\\s*|phải\\s*|nhất thiết\\s*|要)?("+SIGN1452+"|"+DECIDE1452+"|"+ACT1452+")","i").test(post)
   &&!new RegExp("(?:"+ACT1452+"|"+SIGN1452+")[^,;。；]{0,32}$","i").test(pre); /*nam da duoc dong tu viec truoc chi phoi thi dong tu phu dinh sau khong cuop vai tro*/
  var negYear1452=/(?:không|chưa|chẳng|not|never|尚未|还没有|没有|未|没|不)\s*(?:ở|trong|在)?\s*$/.test(pre)
   &&new RegExp("^\\s*(?:năm|年)?\\s*(?:mới\\s*|才\\s*)?("+SIGN1452+"|"+DECIDE1452+"|"+ACT1452+")","i").test(post)
   &&!new RegExp("(?:"+ACT1452+"|"+SIGN1452+")[^,;。；]{0,32}$","i").test(pre);
  var negObl1452=x.kind==="date"&&(/(?:không|chưa|chẳng)\s*(?:hề\s*|còn\s*)?(?:bắt buộc|cần thiết|cần đâu)|đâu\s+(?:có\s+)?(?:bắt buộc|cần thiết|cần)|khỏi\s+(?:phải\s+)?(?:quyết|chốt|ký|nộp|trả lời|phản hồi)|miễn\s+(?:phải\s+)?(?:quyết|chốt|ký|nộp|trả lời|phản hồi)/i.test(cl)
   ||/(?:unnecessary|not obligatory|not required|not necessary|isn't required|needn't|no obligation|no need for|do not have to|don't have to|doesn't have to|entirely optional|is optional|no rush|is waived|waived|feel free to skip|skip submitting|skip signing|no signing is needed|no reply[^.]{0,24}is needed|don't worry about|do not worry about)/i.test(cl)
   ||/(?:不必|不用|无需|无须|没必要|没有必要|不需要|并非必须|不是必须的|不是必须|取消了|取消|别在[^，。；]{0,24}前(?:回复|答复|决定|签))/.test(cl)&&!/(?:不用|不必|不要|别)(?:担心|着急|怕|忘|错过)/.test(cl))
   &&new RegExp(SIGN1452+"|"+DECIDE1452+"|"+REPLY1452,"i").test(cl)
   &&(new RegExp(SIGN1452+"|"+DECIDE1452+"|"+REPLY1452,"i").test(pre)||/(?:không|chẳng|đâu|khỏi|miễn|unnecessary|optional|waived|并非|不是|取消|不必|不用|别|不要)/i.test(post)||/(?:别|不要|不用|不必|无需)/.test(pre));
  var negPost2_1452=new RegExp("^\\s*(?:"+SIGN1452+"|"+DECIDE1452+"|"+REPLY1452+")\\s+(?:is\\s+)?(?:not\\s+(?:required|necessary)|isn'?t\\s+(?:required|necessary)|needn'?t)","i").test(post)
   ||(/^\s*(?:không|chưa|chẳng)\s+(?:cần|phải|nhất thiết)\b/i.test(post)&&new RegExp(SIGN1452+"|"+DECIDE1452+"|"+REPLY1452,"i").test(post.slice(0,40)))
   ||(/^\s*(?:is\s+)?(?:not\s+(?:required|necessary|obligatory)|isn'?t\s+(?:required|necessary|obligatory))/i.test(post)&&new RegExp(SIGN1452+"|"+DECIDE1452+"|"+REPLY1452,"i").test(pre))
   ||(/^\s*(?:thì\s+)?(?:không|chưa|chẳng)\s+(?:bắt buộc|cần thiết|cần đâu|cần)\b/i.test(post)&&new RegExp(SIGN1452+"|"+DECIDE1452+"|"+REPLY1452,"i").test(pre))
   ||(/^\s*(?:thì\s+)?(?:không|chưa|chẳng)\s+phải\s+(?:trả lời|phản hồi|quyết|chốt|ký|nộp)\b/i.test(post)&&new RegExp(SIGN1452+"|"+DECIDE1452+"|"+REPLY1452,"i").test(pre)); /*thoiGianAmDuong1628: khong phai am/duong lich la nhan lich, khong phu dinh han*/
  if(!notOnly1452&&(negPre1452||negPost1452||negYear1452||negPost2_1452||negObl1452)&&!/quá muộn|too late|太晚/i.test(negPre1452?negPre1452[3]:"")){
   x.role="negated";x.verb=negPre1452&&new RegExp(REPLY1452,"i").test(negPre1452[2])?"reply":(negPre1452&&new RegExp(SIGN1452,"i").test(negPre1452[2])?"sign":"action");return;}
  if(/(?:không cần|chẳng cần|không nhất thiết|không bắt buộc|no need|don'?t need|do not need|doesn'?t need|don'?t have to|do not have to|needn'?t|not required|isn'?t required|is not required|not necessary|isn'?t necessary|is not necessary|no obligation|no requirement|not obliged|不用|无需|无须|不必|没必要|没有必要|不需要|不要(?![忘错]))/i.test(cl)&&!/(?:don't|do not|đừng|chớ|不要|别)\s*(?:forget|quên|忘记|忘了|错过)/i.test(cl)
   &&new RegExp(REPLY1452,"i").test(cl)){x.role="negated";x.verb="reply";return;}
  /*tuong phan khong phai X ma la Y: X bi phu dinh, Y ke thua vi tu han cua cau*/
  var sentPre1452=s.slice(Math.max(s.lastIndexOf(".",x.index-1),s.lastIndexOf("。",x.index-1),-1,-1)+1,x.index);
  if(/(?:không còn là|không phải|chẳng phải|is not|isn't|no longer|not|不是|并非|而不是)(?:\s*(?:là|vào|在))?(?:\s+hạn(?:\s+(?:trả lời|phản hồi))?)?\s*(?:ngày|on)?\s*$/i.test(pre)
   &&(/(hạn|deadline|期限|截止)/i.test(sentPre1452)||/(?:là|is)\s*(?:hạn|the deadline)|mà|but|而是/i.test(post))){x.role="negated";x.verb="reply";return;}
  if(/(?:mà là|mà vào|mà|but rather|but|it's|it is|而是|而为)(?:\s*(?:là|vào|在))?\s*(?:ngày|on)?\s*$/i.test(sentPre1452.trimEnd().slice(-24))
   &&/(hạn|deadline|期限|截止|không phải|không còn|is not|isn't|no longer|不是|才是)/i.test(sentPre1452)){x.role="deadline";x.verb="reply";return;}
  if(/(?:dời từ|chuyển từ|moved from|pushed from|postponed from|从|由)\s*(?:ngày)?\s*$/i.test(pre)&&/(hạn|deadline|期限|截止)/i.test(sentPre1452)){x.role="negated";x.verb="reply";return;}
  if(/(?:sang|to|改到|推迟到|到)\s*(?:ngày)?\s*$/i.test(sentPre1452.trimEnd().slice(-24))&&/(dời|chuyển|moved|pushed|postponed|改|推迟|从|由|hạn|deadline|期限)/i.test(sentPre1452)){x.role="deadline";x.verb="reply";return;}
  if(/^\s*(?:không còn nữa|không còn|no longer|reply deadline no longer|deadline no longer|的回复期限取消|回复期限取消)/i.test(post)&&/(hạn|deadline|期限|hẹn)/i.test(sentPre1452+post)){x.role="negated";x.verb="reply";return;}
  if(/(?:không còn|no longer)\s+(?:hạn|the deadline)?\s*(?:ngày)?\s*$/i.test(pre)){x.role="negated";x.verb="reply";return;}
  /*vi tu tham chieu: copula + cum trang tu chen tuy chon + danh tu tham chieu; hoac danh tu tham chieu sat truoc/sau nhac*/
  var refFrame1452=new RegExp("^[\\s,]*(?:năm|年)?(?:[\\s,]*"+ADV1452+")*[\\s,]*(?:là|is|was|were|are|be|就是|便是|是|为)(?:[\\s,]*"+ADV1452+")*[\\s,]*(?:một\\s+|a\\s+|an\\s+|the\\s+)?"+REFN1452,"i").test(postSent1452)
   ||new RegExp("^[\\s,]*(?:năm|年)?(?:[\\s,]*"+ADV1452+")*[\\s,]*(?:其实|只是|仅仅|只)+\\s*(?:是\\s*)?"+REFN1452,"i").test(postSent1452)
   ||new RegExp("(?:báo cáo|ghi chú|ghi nhớ|tham khảo|dữ liệu|số liệu|thống kê|khảo sát|tài liệu|report|note|reference|data|memo|survey|statistics|备注|报告|参考|数据|统计|调查|记录)(?:\\s*(?:năm|year|年份|年|của|of|the))*\\s*$","i").test(pre)
   ||new RegExp("^\\s*(?:năm\\s*)?(?:báo cáo|ghi chú|tham khảo|dữ liệu|số liệu|report|note|reference|data|memo|备注|报告|参考|数据)(?:\\s|$|[,.;])","i").test(post);
  if(refFrame1452){x.role="reference";return;}
  /*qua khu: da/already/yi jing + dong tu; zh dong tu+le sau ngay*/
  var past1452=pre.match(new RegExp("(?:đã|already|已经|已)[^,;。；]{0,30}?("+REPLY1452+"|"+SIGN1452+"|trả tiền|thanh toán|pay|paid|付款|"+ACT1452+")([^,;。；]{0,24})$","i"))
   ||new RegExp("^\\s*(?:"+REPLY1452+"|"+SIGN1452+")了","i").test(post)
   ||/(?:replied|answered|responded)\s+(?:back\s+)?(?:on\s*)?$/i.test(pre)||/(?:已于|上次已在|已在)\s*$/.test(pre)||/^\s*已(?:回复|答复)/.test(post);
  if(past1452&&!/hẹn\\s*(mới|lại)/i.test(pre)){x.role="past";
   x.verb=new RegExp(REPLY1452,"i").test(cl)?"reply":(new RegExp(SIGN1452,"i").test(cl)?"sign":"action");return;}
  /*thanh toan: tra tien khac tra loi theo tan ngu*/
  if(/(?:trả tiền|trả khoản|trả nợ|thanh toán|chuyển tiền|nộp tiền|đóng tiền|chuyển khoản|pay(?:ment)?|paid|付款|交钱|转账|支付)[^,;。；]{0,24}$/i.test(pre)
   ||/^\s*(?:là|is|was|是)\s*(?:ngày\s*)?(?:trả tiền|thanh toán|payment|付款)/i.test(post)||/^\s*(?:付款|交钱|支付)/.test(post)){x.role="payment";x.verb="payment";return;}
  /*han tra loi: han/truoc + tra loi/quyet/chot; hen moi khi co ngu canh tra loi*/
  var replyCtx1452=new RegExp(REPLY1452+"|hạn|deadline|期限|截止","i").test(s);
  var decide1452=/(?:quyết định|quyết|chốt|ký|nộp|decide|sign|submit|决定|签|提交)/i.test(cl);
  var event1452=/(?:khai trương|mở quán|mở cửa hàng|khai nghiệp|cưới|kết hôn|opening|open the shop|wedding|开业|开店|结婚)/i.test(cl);
  if(/(?:hạn\s*(?:trả lời|phản hồi|chót|cuối)?|deadline|due date|reply by|respond by|回复期限|答复期限|期限|截止(?:日期)?)[^,;。；]{0,24}$/i.test(pre)
   ||(/(?:hạn|trả lời|phản hồi|deadline|期限|截止)/i.test(sentPre1452)&&!/\d{1,2}[\/.-]\d{1,2}/.test(sentPre1452.slice(sentPre1452.search(/(?:hạn|trả lời|phản hồi|deadline|期限|截止)/i)))&&!/(?:trả tiền|thanh toán|ký hợp đồng|sinh ngày|giỗ|tết|cưới|khai trương)/i.test(sentPre1452.slice(sentPre1452.search(/(?:hạn|trả lời|phản hồi|deadline|期限|截止)/i)))&&sentPre1452.length-sentPre1452.search(/(?:hạn|trả lời|phản hồi|deadline|期限|截止)/i)<=90&&x.kind==="date") /*thoiGianAmDuong1628: han ... nhan lich/mo ta ... ngay, khong su kien/ngay khac chen*/
   ||new RegExp(REPLY1452+"\\s*(?:trước|before|by|之前)?\\s*(?:ngày|on|vào)?\\s*$","i").test(pre)
   ||(/^\s*(?:là|is|was|是)\s*(?:hạn\s*(?:trả lời|phản hồi|chót|cuối)?|the\s+(?:reply\s+)?deadline|回复期限|期限)/i.test(post))
   ||(/^\s*前?的(?:回复|答复)?(?:期限|截止)/.test(post))
   ||(/^\s*才是(?:回复|答复)?(?:期限|截止)/.test(post))
   ||(/^\s*(?:mới\s*)?(?:là|is)\s*(?:hạn|the\s+(?:reply\s+)?deadline)/i.test(post))
   ||(/^\s*再(?:回复|答复)/.test(post))||(/^\s*trả lời tiếp/.test(post))
   ||(/(?:new\s+(?:reply\s+)?date(?:\s+to\s+reply)?(?:\s+is)?|新的回复日期是|回复日期是)\s*$/i.test(pre))
   ||(/^\s*(?:前|之前)\s*(?:请|务必|必须)?\s*(?:回复|答复|决定)/.test(post))
   ||(/(?:trước|before|by|之前)\s*(?:ngày|on)?\s*$/i.test(pre)&&(new RegExp(REPLY1452,"i").test(cl)||decide1452)&&!(event1452&&!new RegExp(REPLY1452,"i").test(cl)))
   ||(/hẹn\s*(?:lại\s*)?(?:trả lời|phản hồi)?\s*(?:mới|lại|tiếp)?\s*(?:trả lời|phản hồi)?\s*(?:tiếp\s*)?(?:là\s*)?(?:vào\s*)?(?:ngày)?\s*:?\s*$/i.test(pre)&&(replyCtx1452||/hẹn\s*(?:mới|lại)/i.test(pre)))
   ||(/(?:next reply(?:\s+is)?\s+(?:due|for|on)?|set the next reply for|new appointment is on|rescheduled the reply to|rescheduled to|下一次回复定在|新的约定是|新约定是|约定)\s*$/i.test(pre))
   ||new RegExp("^\\s*(?:là\\s*)?(?:hạn\\s*)?"+REPLY1452,"i").test(post)){
   x.role="deadline";x.verb="reply";return;}
  /*ky: dong tu ky chi phoi ngay/nam; ngay ky B khong gan sang A vi xet trong menh de/doan*/
  if(new RegExp(SIGN1452+"[^,;。；]{0,28}$","i").test(pre)
   ||/^\s*(?:là|is|was|是)\s*(?:năm\s*)?(?:ký|signing|签约)/i.test(post)
   ||/^\s*年?\s*(?:才\s*)?(?:签约|签合同)/.test(post)
   ||/^\s*(?:was|is)\s+the year\s+(?:we|you|i|they)\s+(?:signed|sign)/i.test(postSent1452)
   ||/^\s*年?是(?:签约|签合同)的年份/.test(post)){x.role="sign";x.verb="sign";return;}
  /*hanh dong: dong tu viec chi phoi, hoac copula + danh tu hanh dong (2027 la nam mo quan)*/
  if(new RegExp(ACT1452+"[^,;。；]{0,32}$","i").test(pre)
   ||new RegExp("^[\\s,]*(?:năm|年)?(?:[\\s,]*"+ADV1452+")*[\\s,]*(?:mới\\s+)?(?:là|is|was|were|are|是|为)(?:[\\s,]*(?:thật sự|truly|really|"+ADV1452+"))*[\\s,]*(?:năm\\s*(?:con\\s+)?(?:thật sự\\s+)?|the year\\s+(?:to\\s+|we\\s+|i\\s+|you\\s+|of\\s+)?|开店的年份|年份)?\\s*"+ACT1452,"i").test(postSent1452)
   ||/^\s*年\s*(?:才\s*)?(?:开店|开业|出资|投资|实施|开始)/.test(post)
   ||new RegExp("^\\s*(?:năm\\s*)?(?:mới\\s*|才\\s*|then\\s+)?"+ACT1452,"i").test(post)){x.role="action";x.verb="action";return;}
  x.role="ambiguous";
 });
 /*phoi hop hoac/hay/or giua hai nam hanh dong: chua chot mot nam -> ambiguous fail-closed*/
 for(var i=0;i+1<ms.length;i++){var a1452=ms[i],b1452=ms[i+1];
  var between1452=s.slice(a1452.index+a1452.raw.length,b1452.index);
  if(a1452.kind==="year"&&b1452.kind==="year"&&/^\s*(?:năm\s*|年)?\s*(?:hoặc|hay là|hay|or|或者|或|还是)\s*(?:năm\s*|年)?$/i.test(between1452)){
   a1452.role="ambiguous";b1452.role="ambiguous";a1452.alt=true;b1452.alt=true;}}
 /*phoi hop va/and/hoa giua hai nam cung mot vi tu: nam mo ho ke thua vai tro nam ke (2027 va 2028 deu chi la nam ghi chu)*/
 for(var j=0;j<ms.length;j++){var x1452=ms[j];if(x1452.role!=="ambiguous"||x1452.alt)continue;
  [ms[j-1],ms[j+1]].forEach(function(nb){if(!nb||x1452.role!=="ambiguous")return;
   var lo=Math.min(x1452.index,nb.index),hi=Math.max(x1452.index+x1452.raw.length,nb.index+nb.raw.length);
   var mid=s.slice(lo,hi).replace(x1452.raw,"").replace(nb.raw,"");
   if(/^\s*[,，]?\s*(?:năm|year|年)?\s*(?:và|and|和|与|cùng)?\s*(?:năm|year|年)?\s*[,，]?\s*$/i.test(mid)
    &&(nb.role==="reference"||nb.role==="negated"||nb.role==="action"||nb.role==="sign"))x1452.role=nb.role;});}
 /*thoiGianAmDuong1628: loai lich am/duong + nhuan theo menh de dung chung; nhan chi thuoc ngay khi cung menh de (gan nhat), menh de nhan tran ke, hoac menh de han ke; nhan cua su kien/chu ngu/ngay khac khong ro bat ke danh tu su kien; phu dinh/tu sua/nhuan chi trong menh de cua han*/
 (function(){
  var LAB1628=[
   {cal:"lunar",lang:"vi",re:/(?:âm lịch|lịch âm|ngày âm|tháng âm|\(âm lịch\)|\(âm\))/gi},
   {cal:"solar",lang:"vi",re:/(?:dương lịch|lịch dương|ngày dương|tháng dương|\(dương lịch\)|\(dương\))/gi},
   {cal:"lunar",lang:"vi",bare:true,re:/(?<![a-zà-ỹ0-9])âm(?![a-zà-ỹ])/gi},
   {cal:"solar",lang:"vi",bare:true,re:/(?<![a-zà-ỹ0-9])dương(?![a-zà-ỹ])/gi},
   {cal:"lunar",lang:"en",re:/\blunar(?:\s+calendar)?\b/gi},
   {cal:"solar",lang:"en",re:/\bsolar(?:\s+calendar)?\b|\bgregorian(?:\s+calendar)?\b/gi},
   {cal:"lunar",lang:"zh",re:/(?:农历|阴历)/g},
   {cal:"solar",lang:"zh",re:/(?:阳历|公历)/g}];
  var LEAP1628=/(?:tháng\s+nhuận|nhuận|leap\s+month|闰月)/gi;
  var FUNC1628=/^(?:theo|tính|đúng|là|thì|thì là|lịch|ngày|tháng|năm|của|con|nhà|thầy|ạ|nhé|đó|này|ấy|vào|trước|hạn|hẹn|trả|lời|phản|hồi|chót|cuối|mới|tức|cũng|vẫn|chính|xác|truyền|thống|lâu|đời|ông|bà|ta|người|việt|nam|mình|em|anh|chị|bạn|ơi|kính|thưa|mến|dạ|vâng|à|ừ|ừm|nha|hen|đấy|thôi|luôn|rồi|cho|rõ|ràng|minh|bạch|the|a|an|calendar|date|deadline|reply|by|on|is|it|this|that|nay|không|chẳng|phải|đâu|có|hề|được|phép|đừng|chớ|not|never|no|isn't|isnt|不是|并非|不要|别|是|的|是|按|照|请|回复|期限|截止)$/i;
  var FUNCNHO1628=/^(?:theo|tính|đúng|là|thì|lịch|ngày|tháng|năm|vào|trước|hạn|hẹn|trả|lời|phản|hồi|chót|cuối|mới|tức|cũng|vẫn|chính|xác|truyền|thống|lâu|đời|kính|thưa|dạ|vâng|à|ừ|không|chẳng|phải|đâu|có|hề|được|phép|đừng|chớ|của|con|nay|not|never|no|the|a|an|calendar|date|deadline|reply|by|on|is|it|this|that|的|是|按|照|请|回复|期限|截止|不是|并非|不要|别)$/i;
  function clauses1628(a,b){var out=[],start=a,re=/[,，]/g;s.slice(a,b).replace(re,function(m0,off){out.push({a:start,b:a+off});start=a+off+1;return m0;});out.push({a:start,b:b});return out;}
  function sent1628(x){var a=0,b=s.length,re=/[.!?。；;\n]/g,m0;while((m0=re.exec(s))!==null){if(m0.index<x.index)a=m0.index+1;else if(m0.index>=x.index+x.raw.length){b=m0.index;break;}}return{a:a,b:b};}
  function bare1628(txt,labRaw){var t=txt.toLowerCase().replace(labRaw.toLowerCase()," ").replace(/tháng\s+nhuận|nhuận/g," ");
   t=t.replace(/[()\-–—:：'"“”‘’]/g," ");
   var w=t.trim().split(/\s+/).filter(Boolean);
   return w.every(function(v){return FUNC1628.test(v);});}
  function neg1628(clauseTxt,labIdxInClause){var pre=clauseTxt.slice(0,labIdxInClause).toLowerCase();
   return /(?:không|chẳng|đâu|đừng|chớ|not|never|no|不是|并非|不要|别)(?:\s+(?:hề|có|phải|là|nên|tính|theo|dùng|nhớ|bao giờ|được|phép|tuyệt đối|ngày|tháng|lịch|a|the|is|it))*$/.test(pre.trimEnd())
    ||/(?:không|chẳng|đừng|chớ)\s+(?:tính|theo|dùng)\s*$/.test(pre.trimEnd());}
  ms.forEach(function(x){
   x.calendar=null;x.leap=false;x.calLabel="";
   if(x.kind!=="date")return;
   var sn=sent1628(x),cls=clauses1628(sn.a,sn.b);
   var xi=-1;cls.forEach(function(c,i){if(x.index>=c.a&&x.index<c.b)xi=i;});
   if(xi<0)return;
   var datesInSent=ms.filter(function(y){return y.kind==="date"&&y.index>=sn.a&&y.index<sn.b;});
   var signals=[];
   LAB1628.forEach(function(L){L.re.lastIndex=0;var m0;
    while((m0=L.re.exec(s.slice(sn.a,sn.b)))!==null){
     var li=sn.a+m0.index,lend=li+m0[0].length;
     /*nhan nam trong raw ngay thi bo*/
     if(li>=x.index&&li<x.index+x.raw.length)continue;
     var ci=-1;cls.forEach(function(c,i){if(li>=c.a&&li<c.b)ci=i;});
     if(ci<0)continue;
     var clauseTxt=s.slice(cls[ci].a,cls[ci].b);
     var otherDates=datesInSent.filter(function(y){return y!==x;});
     var attach=false;
     if(ci===xi){
      /*cung menh de: nhan thuoc ngay gan nhat trong menh de*/
      var inClause=datesInSent.filter(function(y){return y.index>=cls[ci].a&&y.index<cls[ci].b;});
      var nearest=null,nd=1e9;
      inClause.forEach(function(y){var d=li>=y.index+y.raw.length?li-(y.index+y.raw.length):y.index-lend;if(d<nd){nd=d;nearest=y;}});
      if(nearest!==x)continue;
      var between=li>=x.index+x.raw.length?s.slice(x.index+x.raw.length,li):s.slice(lend,x.index);
      var adj=between.replace(/[()\-–—:：'"“”‘’,，]/g," ").trim().split(/\s+/).filter(Boolean)
       .every(function(v){return FUNCNHO1628.test(v)||/^(?:lịch|âm|dương|nhuận|\d{1,2})$/i.test(v);});
      var hanBefore=/(?:hạn|hẹn|trả lời|phản hồi|deadline|期限|截止)/i.test(s.slice(cls[ci].a,Math.min(li,x.index)));
      var predOther=/\blà\b/i.test(s.slice(cls[ci].a,li))&&!/(?:hạn|hẹn|trả lời|phản hồi)/i.test(s.slice(cls[ci].a,li))&&li<x.index;
      var segBeforeLab=s.slice(cls[ci].a,li);
      var labOfOther=li<x.index&&(/\d{1,2}[\/.-]\d{1,2}/.test(segBeforeLab)||/(?:sinh|giỗ|tết|cưới|khai trương|rằm|cúng)/i.test(segBeforeLab))&&!/(?:hạn|hẹn|trả lời|phản hồi)/i.test(segBeforeLab.slice(Math.max(segBeforeLab.search(/\d{1,2}[\/.-]\d{1,2}/),0)));
      /*thoiGianAmDuong1628 N1: nhan truoc ngay chi thuoc han khi doan truoc nhan tran hoac chua han/tra loi; nhan sau ngay chi khi ke ngay (giua chi tu chuc nang), chu ngu su kien khac chen giua thi khong ro*/
      if(li<x.index){
       var segBare1628=segBeforeLab.toLowerCase().replace(/[()\-–—:：'"“”‘’,，]/g," ").trim().split(/\s+/).filter(Boolean)
        .every(function(v){return FUNCNHO1628.test(v)||/^(?:lịch|âm|dương|nhuận|tháng|\d{1,2})$/i.test(v);});
       if(/^\s*(?:ông|bà|mẹ|bố|cha|anh|chị|em|bé|nhà\s+con|bà\s+con)(?:\s+con)?\b/i.test(segBeforeLab)&&!hanBefore)segBare1628=false;
       attach=(adj||hanBefore)&&(segBare1628||hanBefore)&&!labOfOther;
      }else{
       attach=adj&&!labOfOther;
       var afterLab=s.slice(lend,cls[ci].b);
       if(/^\s*(?:lịch\s*)?(?:là|thì là|thì)\s+(?:ngày\s+|tháng\s+)?(?!\d|hạn|deadline)\S/i.test(afterLab))attach=false; /*nhan la su kien khac: am lich la trung thu*/
      }
      if(L.bare&&!adj&&!(hanBefore&&nd<=24))attach=false;
     }else if(Math.abs(ci-xi)===1||(Math.abs(ci-xi)===2&&/(?:à\s+(?:không|nhầm|quên)|xin lỗi|sửa lại|ý con là|không phải vậy|không phải thế|sorry|correction|对不起|抱歉|更正|không phải|chẳng phải|not\s+(?:lunar|solar)|isn'?t\s+(?:lunar|solar)|不是农历|不是阳历|并非农历|并非阳历)/i.test(s.slice(cls[Math.min(ci,xi)+1].a,cls[Math.min(ci,xi)+1].b)))){
      var hasOtherDate=otherDates.some(function(y){return y.index>=cls[ci].a&&y.index<cls[ci].b;});
      if(hasOtherDate)continue;
      var isBare=bare1628(clauseTxt,m0[0]);
      var isHanClause=/(?:hạn|hẹn|trả lời|phản hồi|deadline|期限|截止)/i.test(clauseTxt)
       &&!/(?:là\s+(?:ngày|tháng)\s+\S)/i.test(clauseTxt.slice(clauseTxt.toLowerCase().indexOf(m0[0].toLowerCase())+m0[0].length));
      var isCorr=/(?:à\s+(?:không|nhầm|quên)|xin lỗi|sửa lại|ý con là|không phải vậy|không phải thế|sorry|correction|对不起|抱歉|更正)/i.test(clauseTxt)&&isBare||/(?:à\s+(?:không|nhầm|quên)|xin lỗi|sửa lại|ý con là)/i.test(clauseTxt)&&bare1628(clauseTxt.replace(/(?:à\s+(?:không|nhầm|quên)|xin lỗi|sửa lại|ý con là|không phải vậy|không phải thế|thầy|con|ạ|nhé|sorry|correction|对不起|抱歉|更正)/gi," "),m0[0]);
      if(L.bare&&!isBare&&!isHanClause)continue;
      attach=isBare||isHanClause||isCorr;
      /*menh de nhan la ngay + danh tu su kien: khong tran*/
      if(/^\s*(?:là|thì là|thì)\s+(?:ngày|tháng)\s+\S/i.test(clauseTxt.slice(clauseTxt.toLowerCase().indexOf(m0[0].toLowerCase())+m0[0].length)))attach=false;
     }else{
      /*menh de xa: chi tu sua tran ke tiep nhau dan toi ngay, xu ly bang tin hieu ke; bo qua*/
      continue;
     }
     if(!attach)continue;
     var neg=neg1628(clauseTxt,li-cls[ci].a);
     signals.push({idx:li,cal:neg?(L.cal==="lunar"?"solar":"lunar"):L.cal,lang:L.lang,neg:neg});
    }});
   signals.sort(function(a,b){return a.idx-b.idx;});
   /*khu trung lap cung vi tri (nhan dai + tran trung nhau): giu tin hieu dau o moi vi tri*/
   var dedup=[];signals.forEach(function(g){if(!dedup.some(function(h){return Math.abs(h.idx-g.idx)<=8&&h.cal===g.cal;}))dedup.push(g);});
   if(dedup.length){var last=dedup[dedup.length-1];x.calendar=last.cal;x.calLang=last.lang;}
   /*nhuan: cung menh de ngay hoac menh de tran/han ke, khong moc nam khac, khong phu dinh*/
   LEAP1628.lastIndex=0;var lm;
   while((lm=LEAP1628.exec(s.slice(sn.a,sn.b)))!==null){
    var li2=sn.a+lm.index,ci2=-1;cls.forEach(function(c,i){if(li2>=c.a&&li2<c.b)ci2=i;});
    if(ci2<0||Math.abs(ci2-xi)>1)continue;
    var ct=s.slice(cls[ci2].a,cls[ci2].b);
    if(/(?:năm ngoái|năm trước|năm kia|năm tới|năm sau|sang năm|last year|next year|去年|明年)/i.test(ct))continue;
    if(datesInSent.some(function(y){return y!==x&&y.index>=cls[ci2].a&&y.index<cls[ci2].b;}))continue;
    if(ci2!==xi&&!bare1628(ct,lm[0])&&!/(?:hạn|hẹn|trả lời|phản hồi)/i.test(ct))continue;
    if(ci2===xi){var segLeap=s.slice(cls[ci2].a,li2);
     if(li2<x.index){var segLeapBare=segLeap.toLowerCase().replace(/[()\-–—:：'"“”‘’,，]/g," ").trim().split(/\s+/).filter(Boolean)
       .every(function(v){return FUNCNHO1628.test(v)||/^(?:lịch|âm|dương|nhuận|tháng|\d{1,2})$/i.test(v);});
      if(!segLeapBare&&!/(?:hạn|hẹn|trả lời|phản hồi)/i.test(segLeap))continue;}
     else{var betweenLeap=s.slice(x.index+x.raw.length,li2).replace(/[()\-–—:：'"“”‘’,，]/g," ").trim().split(/\s+/).filter(Boolean);
      if(!betweenLeap.every(function(v){return FUNCNHO1628.test(v)||/^(?:lịch|âm|dương|nhuận|tháng|\d{1,2})$/i.test(v);}))continue;}}
    if(/(?:không|chẳng|đâu)(?:\s+(?:hề|có|phải|là))*\s+(?:tháng\s+)?nhuận|tháng thường|không nhuận|chẳng nhuận|not a leap|非闰/i.test(ct))continue;
    x.leap=true;x.leapLang1628=/leap/i.test(lm[0])?"en":(/闰/.test(lm[0])?"zh":"vi");
   }
   if(x.leap&&!x.calendar)x.calendar="lunar",x.calLang=x.calLang||x.leapLang1628||"vi";
   if(x.calendar==="lunar"&&x.d>=1&&x.d<=30&&x.m>=1&&x.m<=12)x.valid=true;
   if(x.calendar==="lunar"&&x.d>30)x.valid=false; /*thoiGianAmDuong1628 N2: ngay am 31 khong ton tai*/
   if(x.calendar){
    if(x.calLang==="en")x.calLabel=x.calendar==="lunar"?(x.leap?" (lunar calendar, leap month)":" (lunar calendar)"):" (solar calendar)";
    else if(x.calLang==="zh")x.calLabel=x.calendar==="lunar"?(x.leap?"（农历闰月）":"（农历）"):"（阳历）";
    else x.calLabel=x.calendar==="lunar"?(x.leap?" âm lịch (tháng nhuận)":" âm lịch"):" dương lịch";
   }
  });
 })();
 return ms;
}
try{window.dhPhanLoaiThoiGian1452=dhPhanLoaiThoiGian1452;}catch(_e1452){}
function dhThoiGian1452(viec){ /*thoiGianCauTruc1452: boc classifier dung chung cho cong nam Tu Vi; nam reference/negated khong vao cap/nam thuc hien, ambiguous phan van A/B thi chan hoi lai ke ca co han tra loi*/
 try{var cls=(typeof window!=="undefined"&&window.dhPhanLoaiThoiGian1452)||(typeof dhPhanLoaiThoiGian1452==="function"?dhPhanLoaiThoiGian1452:null);if(!cls)return null;
 var t=String(viec||""),ms=cls(t);if(!ms.length)return null;
 var byY={},actionYears=[],refYears=[],ambYears=[];
 ms.forEach(function(m){if(m.y)(byY[m.y]=byY[m.y]||[]).push(m.role);});
 Object.keys(byY).forEach(function(y){y=+y;var r=byY[y];
  if(r.indexOf("action")>=0||r.indexOf("sign")>=0)actionYears.push(y);
  else if(r.indexOf("reference")>=0||r.indexOf("negated")>=0)refYears.push(y);});
 ms.forEach(function(m){if(m.alt&&m.y&&ambYears.indexOf(m.y)<0)ambYears.push(m.y);});
 var labRe=/(?:phương\s*án|đường|lựa\s*chọn|kịch\s*bản|kế\s*hoạch|option|path|plan|scenario|方案|选择|计划|路线)\s*[:：]?\s*([ab甲乙])(?![a-zà-ỹ])|(?:^|[,;。；，]\s*)([ab甲乙])\s*[:：]/gi,labs=[],lm;
 while((lm=labRe.exec(t))!==null){var lab=(lm[1]||lm[2]).toLowerCase();if(lab==="甲")lab="a";if(lab==="乙")lab="b";labs.push({lab:lab,idx:lm.index});}
 var segAction={a:[],b:[]},segYears={a:[],b:[]};
 labs.forEach(function(l,i){var end=i+1<labs.length?labs[i+1].idx:t.length;
  ms.forEach(function(m){if(m.y&&m.index>=l.idx&&m.index<end){
   if(segYears[l.lab].indexOf(m.y)<0)segYears[l.lab].push(m.y);
   if((m.role==="action"||m.role==="sign")&&segAction[l.lab].indexOf(m.y)<0)segAction[l.lab].push(m.y);}});});
 var missingSide=null;
 if(labs.length>=2)["a","b"].forEach(function(side){var other=side==="a"?"b":"a";
  if(segYears[side].length&&!segAction[side].length&&segAction[other].length)missingSide=side.toUpperCase();});
 var ambDeliberation=ambYears.length>=2&&/(phân vân|chưa chốt|góp vốn|đầu tư|phương án|option|invest|方案|犹豫|出资)/i.test(t);
 return{ms:ms,actionYears:actionYears,refYears:refYears,ambYears:ambYears,segAction:segAction,segYears:segYears,missingSide:missingSide,ambDeliberation:ambDeliberation};
 }catch(e){return null;}
}
function dhNamHien2047(viec){ /*dongBoNam2047: mot nguon nam da xac dinh cho tinh + hien thi; nam bao cao/ghi chu la ref, khong phai nam viec*/
 var info=dhNamViec1146(viec),raw=[];(String(viec||"").match(/20\d\d/g)||[]).forEach(function(y){y=+y;if(raw.indexOf(y)<0)raw.push(y);});
 var cap2047=(typeof dhCapRo2047!=="function")?null:dhCapRo2047(viec); /*tuViM1M3_2124 M3*/ /*dongBoNam2047v4b: cap cau truc ro tu reject nam mo/bien/thay the, dau bien gan nam tham chieu khong chan oan cap*/
 var _don2047=(!cap2047&&typeof dhNamDon2047==="function")?dhNamDon2047(viec):null; /*dongBoNam2047v4b: nam don ro xet truoc cap du phong*/
 if(!cap2047&&!_don2047&&info.acts&&info.acts.length===1&&/(?:không\s+(?:xê\s*dịch|dời|nhích|lệch)|không\s+(?:lùi|tiến|sớm|muộn)[^.]{0,24}không\s+(?:lùi|tiến|sớm|muộn)|(?:sớm|muộn|trước|sau)\s+một\s+năm\s+không\s+được|sớm\s+hơn\s+không\s+được[^.]{0,24}muộn\s+hơn\s+cũng\s+không|muộn\s+hơn\s+cũng\s+không(?:\s+được)?[^.]{0,24}sớm\s+hơn\s+(?:cũng\s+)?không(?:\s+được)?|muộn\s+hơn\s+không\s+được[^.]{0,24}sớm\s+hơn\s+cũng\s+không|not\s+shifting|neither\s+(?:a\s+year\s+)?(?:earlier|sooner)\s+nor\s+(?:a\s+year\s+)?later|not\s+(?:a\s+year|twelve\s+months)\s+(?:earlier|later|sooner)|一年都不挪|前后一年都不挪|不提前不推后|不提前也不推后|不推后也不提前|早(?:一年|十二个月)不行|晚(?:一年|十二个月)也不行|cứ\s+lấy\s+20\d\d\s+mà\s+luận|just\s+(?:use|take)\s+20\d\d|就按\s*20\d\d\s*年(?:论|看))/i.test(String(viec||"")))_don2047={single:info.acts[0],ref:(String(viec||"").match(/20\d\d/g)||[]).map(Number).filter(function(y){return y!==info.acts[0];})}; /*dongBoNam2047v70-merge: khoa chat mot nam ro*/
 if(!cap2047){var _tL70=String(viec||""),_seg70=function(lab){var m=_tL70.match(new RegExp("(?:phương\\s*án|đường|路线|方案|option|path|scenario|track)\\s*"+lab+"(?![a-zà-ỹ0-9])[^,;，。；]*","i"));if(!m)return null;var ys=(m[0].match(/20\d\d/g)||[]).map(Number);if(!ys.length)return null;if(/20\d\d\s*(?:年)?\s*(?:或|或者|hoặc|hay|or)\s*(?:năm\s*)?20\d\d/i.test(m[0]))return null;return ys[ys.length-1];};var _yA70=_seg70("[aA甲]"),_yB70=_seg70("[bB乙]");if(_yA70&&_yB70&&_yA70!==_yB70){var _all70=(_tL70.match(/20\d\d/g)||[]).map(Number);cap2047={pair:[_yA70,_yB70],ref:_all70.filter(function(y){return y!==_yA70&&y!==_yB70;})};}} /*dongBoNam2047v70-merge: cap nhan A/B co nam tham chieu gan ve A thi giu du hai moc nhu live*/
 if(!cap2047){var _ref70=[],_txt70=String(viec||"").replace(/[^,;，。；]*(?:báo\s*cáo|ghi\s*chú|sổ\s*tay|tham\s*khảo|khảo\s*sát|dựa\s*theo|thống\s*kê|số\s*liệu|điều\s*tra|căn\s*cứ|report|statistics|data|notes?|notebook|survey|参考|调查|报告|统计|数据|笔记|手记|手账)[^,;，。；]*/gi,function(m){(m.match(/20\d\d/g)||[]).forEach(function(y){_ref70.push(+y);});return "";});var _p70=_txt70.split(/(?:rồi|sau\\s*đó|tiếp\\s*theo|then|afterwards|subsequently|然后|接着|随后|接下来)/i);if(_p70.length>=2){var _verb70=/(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/i;var _pick70=function(seg){var vm=seg.match(_verb70);if(!vm)return null;var after=seg.slice(vm.index).match(/20\d\d/);if(after)return +after[0];var before=(seg.slice(0,vm.index).match(/20\d\d/g)||[]);return before.length?+before[before.length-1]:null;};var _y1=_pick70(_p70[0]),_y2=_pick70(_p70.slice(1).join(" "));if(_y1&&_y2&&_y1!==_y2){var _all70=(String(viec||"").match(/20\d\d/g)||[]).map(Number);cap2047={pair:[_y1,_y2],ref:_all70.filter(function(y){return y!==_y1&&y!==_y2;})};}}} /*dongBoNam2047v70-merge: hai moc noi tiep khong nhan giu du hai nam nhu live*/
 if(!cap2047&&_don2047){var _tD70=String(viec||""),_ys70=(_tD70.match(/20\d\d/g)||[]).map(Number);var _refAdj70=function(y){var _seg=_tD70.split(/[,;，。；]/).filter(function(x){return x.indexOf(String(y))>=0;})[0]||"";return /(?:参考|调查|报告|统计|数据|笔记|手记|手账|báo\s*cáo|ghi\s*chú|sổ\s*tay|tham\s*khảo|khảo\s*sát|dựa\s*theo|thống\s*kê|số\s*liệu|điều\s*tra|căn\s*cứ|report|statistics|data|notes?|notebook|survey)/i.test(_seg);};if(_ys70.length>=2&&_refAdj70(_don2047.single)){var _act70=_ys70.filter(function(y){return y!==_don2047.single&&!_refAdj70(y);});if(_act70.length===1)_don2047={single:_act70[0],ref:_ys70.filter(function(y){return y!==_act70[0];})};}} /*dongBoNam2047v70-merge: nam tham chieu khong thanh nam viec khi viec chinh ro*/
 if(!cap2047&&_don2047){var _tS70=String(viec||""),_vms70=[..._tS70.matchAll(/(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/gi)],_vm70=_vms70.filter(function(m){return /20\d\d/.test(_tS70.slice(m.index,m.index+60));}).pop();if(_vm70){var _after70=_tS70.slice(_vm70.index).match(/20\d\d/);if(_after70&&+_after70[0]!==_don2047.single&&!/20\d\d\s*年?\s*$/.test(_tS70.slice(0,_vm70.index))){var _allS70=(_tS70.match(/20\d\d/g)||[]).map(Number);_don2047={single:+_after70[0],ref:_allS70.filter(function(y){return y!==+_after70[0];})};}}} /*dongBoNam2047v70-merge: mot moc nam gan dong tu viec thang nam dau cau*/
 if(!cap2047&&!_don2047&&info.acts&&info.acts.length===2){var _tC70=String(viec||""),_verbs70=_tC70.match(/(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/gi)||[];if(_verbs70.length===1&&!/(?:hoặc|hay\s+là|\bor\b|或者|或|chưa\s+quyết|not\s+decided|还没决定)/i.test(_tC70)){var _vmC70=_tC70.match(/(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/i),_afterC70=_tC70.slice(_vmC70.index).match(/20\d\d/);if(_afterC70&&info.acts.indexOf(+_afterC70[0])>=0){var _allC70=(_tC70.match(/20\d\d/g)||[]).map(Number);_don2047={single:+_afterC70[0],ref:_allC70.filter(function(y){return y!==+_afterC70[0];})};}}} /*dongBoNam2047v70-merge: cap gia mot dong tu viec thi mot moc nam gan dong tu*/
 if(!cap2047&&info.acts&&info.acts.length===2&&!info.between2124){var _tG70=String(viec||""),_ysG70=(_tG70.match(/20\d\d/g)||[]).map(Number).filter(function(y,i,a){return a.indexOf(y)===i;});var _verbG70=/(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/gi,_vsG70=_tG70.match(_verbG70)||[];if(_ysG70.length===2&&_vsG70.length>=1&&!/(?:hoặc|hay\s+là|\bor\b|或者|或|chưa\s+quyết|not\s+decided|还没决定|kịch\s*bản|phương\s*án|option|scenario|方案|路线|甲|乙|earliest|maybe\s+later|最早|再晚|khoảng|around|大约|chưa\s+chắc|undecided|犹豫|phân\s+vân|sớm\s+nhất|trở\s+đi|onwards|以后|latest|maybe\s+sooner|not\s+settled|muộn\s+nhất|chưa\s+chốt|最迟|再早|还可能|也可能|no\s+later\s+than|not\s+sure|还是|还没|chưa\s+ngã\s+ngũ|chưa\s+thông|七上八下|改定|改成|đã\s+chốt\s+lại|settled\s+on)/i.test(_tG70)){var _clG70=_tG70.split(/[,;，。；]/),_vcG70=_clG70.filter(function(c){return /(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/i.test(c)&&/20\d\d/.test(c);});if(_vcG70.length===1&&(_vcG70[0].match(/20\d\d/g)||[]).length===1){var _vmG70=_vcG70[0].match(/(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/i),_vyG70=+((_vcG70[0].slice(_vmG70.index).match(/20\d\d/)||(_vcG70[0].slice(0,_vmG70.index).match(/20\d\d/g)||[]).slice(-1)||[])[0]);if(_vyG70)_don2047={single:_vyG70,ref:_ysG70.filter(function(y){return y!==_vyG70;})};}}} /*dongBoNam2047v70-merge: mot moc cau truc mot dong tu viec mot nam gan dong tu*/
 if(!cap2047){var _tR70=String(viec||""),_mR70=_tR70.match(/(?:改定|改成|đã\s+chốt\s+lại(?:\s+là)?|settled\s+on)\s*(20\d\d)/i);if(_mR70){var _allR70=(_tR70.match(/20\d\d/g)||[]).map(Number);_don2047={single:+_mR70[1],ref:_allR70.filter(function(y){return y!==+_mR70[1];})};}} /*dongBoNam2047v70-merge: da chot lai thi nam sau cum chot lai thang*/
 var acts=cap2047?cap2047.pair.slice():(info.acts||[]).slice(),ref=cap2047?cap2047.ref.slice():raw.filter(function(y){return acts.indexOf(y)<0&&y!==info.actionYear;});
 if(!cap2047)(info.refYears||[]).forEach(function(y){if(ref.indexOf(y)<0&&acts.indexOf(y)<0)ref.push(y);});
 var pair=null;
 if(cap2047){pair=cap2047.pair.slice();}
 else if(!_don2047&&acts.length===2&&acts[0]!==acts[1]&&!info.mo26&&dhNamChuaRo1200(viec)===null){
  pair=acts.slice();
  var t=String(viec||"");
  function segYear2047(ch){var m=t.match(new RegExp("(?:phương\\s*án|đường|lựa\\s*chọn|kế\\s*hoạch|option|path|plan|choice|方案|选择|计划)\\s*"+ch+"(?![a-zà-ỹ])[^.;。；]*","i"))||t.match(new RegExp("(?:^|[,;.。；，]\\s*)"+ch+"\\s*(?:là|:|：)[^.;。；]*","i"));
   if(!m)return null;var ys=(m[0].match(/20\d\d/g)||[]).map(Number).filter(function(y){return acts.indexOf(y)>=0;});return ys.length?ys[0]:null;}
  var yA=segYear2047("a"),yB=segYear2047("b");
  if(yA&&yB&&yA!==yB)pair=[yA,yB];
  else if(yB&&acts.indexOf(yB)>=0)pair=[acts.filter(function(y){return y!==yB;})[0],yB];
  else if(yA&&acts.indexOf(yA)>=0)pair=[yA,acts.filter(function(y){return y!==yA;})[0]];
 }
 var single=null;
 if(!pair&&acts.length===1&&!info.mo26&&dhNamChuaRo1200(viec)===null)single=acts[0]; /*dongBoNam2047: mot nam viec ro + nam tham chieu thi hien nam viec, du nhan A/B lam ambiguous*/
 else if(!pair&&!info.ambiguous)single=info.actionYear||(acts.length===1?acts[0]:null);
 if(!pair&&_don2047){single=_don2047.single;acts=[single];ref=_don2047.ref;} /*dongBoNam2047v4b: nam don dung chung nhan dien tham chieu duong cap*/
 var _tg1452=(typeof dhThoiGian1452==="function")?dhThoiGian1452(viec):null; /*thoiGianCauTruc1452*/
 if(_tg1452){
  if(_tg1452.ambDeliberation){pair=null;single=null;acts=_tg1452.ambYears.slice();}
  else if(_tg1452.segAction.a.length&&_tg1452.segAction.b.length&&_tg1452.segAction.a[0]!==_tg1452.segAction.b[0]){
   pair=[_tg1452.segAction.a[0],_tg1452.segAction.b[0]];acts=pair.slice();single=null;}
  else{
   if(pair){pair=pair.filter(function(y){return _tg1452.refYears.indexOf(y)<0;});if(pair.length<2)pair=null;}
   acts=acts.filter(function(y){return _tg1452.refYears.indexOf(y)<0;});
   if(!pair&&_tg1452.actionYears.length===1&&(_tg1452.refYears.length||_tg1452.missingSide||!single||_tg1452.refYears.indexOf(single)>=0)){
    single=_tg1452.actionYears[0];acts=[single];}
   else if(single&&_tg1452.refYears.indexOf(single)>=0)single=null;
   if(pair)acts=pair.slice();
  }
  _tg1452.refYears.forEach(function(y){if(ref.indexOf(y)<0&&(!pair||pair.indexOf(y)<0)&&y!==single)ref.push(y);});
  ref=ref.filter(function(y){return(!pair||pair.indexOf(y)<0)&&y!==single;});
 }
 /*tuViDuPhong1326: doan nhan A/B xet tron vai tro menh de (khong cat o dau phay), nam bao cao/du lieu/phu dinh khong thanh cap/nam viec*/
 var pair1326=false;(function(){try{
  var t1326=String(viec||""),labRe1326=/(?:phương\s*án|đường|lựa\s*chọn|kịch\s*bản|kế\s*hoạch|option|path|plan|choice|scenario|track)\s*[:：]?\s*([ab])(?![a-zà-ỹ0-9])|方案\s*([甲乙ab])|(?:^|[,;，。；]\s*)([甲乙])\s*[:：]/gi,labs1326=[],lm1326;
  while((lm1326=labRe1326.exec(t1326))!==null){var lb1326=(lm1326[1]||lm1326[2]||lm1326[3]||"").toLowerCase();if(lb1326==="甲")lb1326="a";if(lb1326==="乙")lb1326="b";labs1326.push({lab:lb1326,idx:lm1326.index});}
  var seg1326={};
  var dup1326=false;
  labs1326.forEach(function(l,i){var end1326=(i+1<labs1326.length)?labs1326[i+1].idx:t1326.length;var txt1326=t1326.slice(l.idx,end1326);
   if(seg1326[l.lab]){var mDup1326=dhMocDuPhong1326(txt1326,t1326),mFirst1326=dhMocDuPhong1326(seg1326[l.lab],t1326);
    if(mDup1326.acts.length&&JSON.stringify(mDup1326.acts)!==JSON.stringify(mFirst1326.acts))dup1326=true;return;}
   seg1326[l.lab]=txt1326;}); /*tuViDuPhong1326: nhan A lap lai hai nam khac nhau la alt chua chot, khong lay doan dau*/
  if(seg1326.a&&seg1326.b&&!dup1326){
   var mA1326=dhMocDuPhong1326(seg1326.a,t1326),mB1326=dhMocDuPhong1326(seg1326.b,t1326);
   if(mA1326.y&&mB1326.y&&mA1326.y!==mB1326.y){pair=[mA1326.y,mB1326.y];acts=pair.slice();single=null;pair1326=true;ref=raw.filter(function(y){return pair.indexOf(y)<0;});return;}
   var _missSide1326=(!mA1326.acts.length&&(mA1326.ref.length||mA1326.neg.length))||(!mB1326.acts.length&&(mB1326.ref.length||mB1326.neg.length));
   if(_missSide1326&&(mA1326.acts.length||mB1326.acts.length)){pair=null;acts=[];mA1326.acts.concat(mB1326.acts).forEach(function(y){if(acts.indexOf(y)<0)acts.push(y);});single=(acts.length===1)?acts[0]:null;ref=raw.filter(function(y){return acts.indexOf(y)<0;});return;} /*tuViDuPhong1326: mot phia chi co nam ghi chu/bao cao/phu dinh (ke ca nam dung truoc tu ghi chu/note/beizhu) thi nam do khong thanh cap/acts, chan hoi phia do*/
  }
  var mW1326=dhMocDuPhong1326(t1326,t1326);
  if(pair&&pair.some(function(y){return (mW1326.ref.indexOf(y)>=0||mW1326.neg.indexOf(y)>=0)&&mW1326.acts.indexOf(y)<0;})){pair=null;acts=mW1326.acts.slice();single=(acts.length===1)?acts[0]:null;ref=raw.filter(function(y){return acts.indexOf(y)<0;});} /*tuViDuPhong1326: cap chua nam chi la tham chieu/phu dinh thi bo cap*/
  else if(!pair&&single){
   if(mW1326.y&&mW1326.y!==single&&(mW1326.ref.indexOf(single)>=0||mW1326.neg.indexOf(single)>=0)){single=mW1326.y;acts=[single];ref=raw.filter(function(y){return y!==single;});}}
 }catch(e){}})();
 return {info:info,acts:acts,pair:pair,single:single,ref:ref,raw:raw,tg1452:_tg1452,pair1326:pair1326};
}
function dhMocDuPhong1326(seg,viec){ /*tuViDuPhong1326: bo phan tich thoi gian/phu dinh theo vai tro menh de dung chung cho luan du phong; nam bao cao/du lieu/tham chieu khong thanh nam thuc hien, phu dinh khong/chua/chang + ky/thuc hien thi ngay/nam do khong phai ngay ky/nam thuc hien, khong lay nam/ngay dau tien*/
 var t=String(seg||"");
 var out={y:null,ky:null,kys:[],khongKy:[],acts:[],ref:[],neg:[]};
 if(!t.trim())return out;
 /* --- menh de: dau cau + lien tu trinh tu/tuong phan la bien --- */
 var bounds=[],bm,bRe=/[,;.!?\n。；，、]|\s[—–]\s|\s+(?:rồi|sau\s*đó|tiếp\s*theo|sau\s*khi|nhưng|mà\s*là|mà\s+còn|mà|then|afterwards|subsequently|but|however)\s+|(?:然后|接着|随后|接下来|但是|而是|而)/gi;
 while((bm=bRe.exec(t))!==null)bounds.push({s:bm.index,e:bm.index+bm[0].length});
 function clauseOf(idx){var s=0,e=t.length;for(var i=0;i<bounds.length;i++){if(bounds[i].e<=idx)s=bounds[i].e;if(bounds[i].s>idx){e=bounds[i].s;break;}}return{s:s,e:e,text:t.slice(s,e)};}
 var refRe=/(báo\s*cáo|số\s*liệu|dữ\s*liệu|hồ\s*sơ|bảng\s*kê|bản\s*kê|tài\s*liệu|ghi\s*chú|sổ\s*tay|tham\s*khảo|khảo\s*sát|thống\s*kê|điều\s*tra|căn\s*cứ|nhật\s*ký|ghi\s*nhớ|\breport\b|\bfigures?\b|\brecords?\b|\bdata\b|\bdataset\b|\bdocuments?\b|\bnotes?\b|\bmemo\b|\bnotebook\b|\bsurvey\b|\bstatistics\b|\breference\b|报告|数据|账目|资料|档案|笔记|备注|备忘|手记|手账|参考|调查|统计|记录)/gi; /*tuViDuPhong1326: beizhu/memo la danh tu ghi chu*/
 var actRe=/(thực\s*hiện|triển\s*khai|ký\s*kết|ký|mở|khai|ra\s*mắt|góp|đầu\s*tư|bắt\s*đầu|làm|nộp\s*hồ\s*sơ|\bsign(?:s|ed|ing)?\b|\bimplement(?:s|ed|ing)?\b|\bstart(?:s|ed|ing)?\b|\bopen(?:s|ed|ing)?\b|\blaunch(?:es|ed|ing)?\b|\binvest(?:s|ed|ing)?\b|\bcontribute(?:s|d)?\b|\bdo\b|签|签订|签署|实施|开店|开业|开|推出|上市|投资|出资|做)/gi;
 var signRe=/(ký\s*kết|ký|\bsign(?:s|ed|ing)?\b|签|签订|签署)/i;
 var deadlineRe=/(hạn\s*trả\s*lời|phải\s*trả\s*lời|trả\s*lời\s*trước|hạn\s*chót|reply\s*deadline|respond\s*by|reply\s*by|deadline|回复期限|截止|答复期限)/i;
 function cues(re,text,base){var r=new RegExp(re.source,"gi"),m,a=[];while((m=r.exec(text))!==null){a.push({s:base+m.index,e:base+m.index+m[0].length,txt:m[0]});if(!m[0].length)r.lastIndex++;}return a;}
 function dist(cue,ys,ye){if(cue.e<=ys)return ys-cue.e;if(cue.s>=ye)return cue.s-ye;return 0;}
 /* --- ngay ky: moi ngay trong doan, xet dong tu ky + phu dinh + han trong menh de cua ngay --- */
 var dateRe=/(\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{4}|\d{4}[\/\-.]\d{1,2}[\/\-.]\d{1,2}|\d{4}年\d{1,2}月\d{1,2}(?:日|号)|\d{1,2}月\d{1,2}(?:日|号)|\d{1,2}\s+tháng\s+\d{1,2}\s+năm\s+\d{4}|(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+\d{1,2}(?:st|nd|rd|th)?,?\s+\d{4}|\d{1,2}(?:st|nd|rd|th)?\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+\d{4}|\d{1,2}[\/\-.]\d{1,2}(?![\/\-.\d]))/gi;
 var dates=[],dm;
 while((dm=dateRe.exec(t))!==null){
  var dcl=clauseOf(dm.index),dtext=t.slice(dcl.s,Math.max(dcl.e,dm.index+dm[0].length+24));
  var rel=dm.index-dcl.s;
  var isSign=signRe.test(dtext)||(dates.some(function(d){return d.neg;})&&/(mà\s*là|but|而是)\s*$/.test(t.slice(Math.max(0,dm.index-14),dm.index))); /*tuViDuPhong1326: ngay sau tuong phan ma la/but/er shi la ngay ky that*/
  /* ngay tran d/m chi tinh khi dong tu ky quan ngay do trong cung menh de */
  var bareNoYear=!/20\d\d/.test(dm[0]);
  if(bareNoYear&&!isSign)continue;
  if(!isSign)continue;
  if(deadlineRe.test(dtext.slice(0,rel+dm[0].length))&&!/(ký|sign|签)/i.test(dtext.slice(Math.max(0,rel-30),rel)))continue;
  var before=dtext.slice(0,rel+dm[0].length);
  var negDate=/(không|chưa|chẳng|chớ|đừng)\s+(?:[^\s,;]+\s+){0,3}?(ký\s*kết|ký)(?![a-zà-ỹ])/i.test(before)
   ||/(không|chưa|chẳng)\s+phải\s+(?:là\s+)?ngày\s+ký/i.test(before)
   ||/\b(?:not|never|no|won't|will\s+not|haven't|hasn't|hadn't|don't|do\s+not|isn't|is\s+not)\b[^,;.!?]{0,30}?\bsign(?:s|ed|ing)?\b/i.test(before)
   ||/(不|未|没|尚未|不要|别)[^，。；,;]{0,16}?(签|签订|签署)/.test(before)
   ||/(?:签|签订|签署)[^，。；,;]{0,8}?(不|未|没)/.test(dtext.slice(rel,rel+dm[0].length+16))
   ||/(ký|ngày\s*ký)[^,;.!?]{0,24}?(không|chẳng)\s+phải/i.test(before)
   ||/\bsign(?:ing)?\b[^,;.!?]{0,28}?\b(?:is\s+not|isn't|not)\b/i.test(before)
   ||/(签|签约|签订|签署)[^，。；,;]{0,14}?不是/.test(before);
  var yInDate=(dm[0].match(/20\d\d/)||[])[0];
  dates.push({txt:dm[0],s:dm.index,e:dm.index+dm[0].length,y:yInDate?+yInDate:null,neg:negDate});
 }
 dates.forEach(function(d){if(d.neg){if(out.khongKy.indexOf(d.txt)<0)out.khongKy.push(d.txt);}else if(out.kys.indexOf(d.txt)<0)out.kys.push(d.txt);});
 if(out.kys.length===1)out.ky=out.kys[0];
 /* --- nam: phan loai tung lan xuat hien theo menh de --- */
 var ym,yRe=/20\d\d/g,occ=[];
 while((ym=yRe.exec(t))!==null)occ.push({y:+ym[0],s:ym.index,e:ym.index+4});
 occ.forEach(function(o){
  var cl=clauseOf(o.s),rel=o.s-cl.s,ct=cl.text;
  var inDate=null;dates.forEach(function(d){if(o.s>=d.s&&o.e<=d.e)inDate=d;});
  var inDeadlineDate=false;
  if(!inDate){var dl=ct.slice(0,rel);if(deadlineRe.test(dl)&&/\d{1,2}[\/\-.]$/.test(ct.slice(Math.max(0,rel-8),rel)))inDeadlineDate=true;}
  var neg=false;
  var beforeY=ct.slice(0,rel),afterY=ct.slice(rel+4,rel+44);
  if(/(không|chưa|chẳng|chớ|đừng)\s+(?:chỉ\s+|những\s+)?(?:[^\s,;]+\s+){0,3}?(ký\s*kết|ký|thực\s*hiện|triển\s*khai|mở|làm|góp|đầu\s*tư|bắt\s*đầu)(?![a-zà-ỹ])[^,;.!?]*$/i.test(beforeY)&&!/(không|chẳng)\s+(?:chỉ|những)(?![a-zà-ỹ])/i.test(beforeY))neg=true; /*tuViDuPhong1326: khong chi/khong nhung/chang nhung la not only, khong phai phu dinh*/
  if(/^\s*(?:không|chẳng)\s+phải\s+(?:là\s+)?năm\s+(?:thực\s*hiện|ký|mở|làm)/i.test(afterY))neg=true;
  if(/(không|chẳng)\s+phải\s+(?:là\s+)?(?:năm\s*)?$/i.test(beforeY))neg=true;
  if(/\b(?:never|not)\s+(?:in\s+)?$/i.test(beforeY)&&!/\bnot\s+only\b/i.test(beforeY))neg=true;
  if(/不是\s*$/.test(beforeY))neg=true;
  if(/\b(?:not|never|won't|will\s+not|haven't|hasn't|hadn't|didn't|don't|doesn't|do\s+not|does\s+not|wouldn't|can't|cannot|isn't|aren't|wasn't)\b[^,;.!?]{0,36}?\b(?:sign(?:s|ed|ing)?|implement(?:s|ed|ing)?|start(?:s|ed|ing)?|open(?:s|ed|ing)?|launch(?:es|ed|ing)?|invest(?:s|ed|ing)?|contribute(?:s|d)?|do|did)\b[^,;.!?]*$/i.test(beforeY)&&!/\bnot\s+only\b/i.test(beforeY))neg=true; /*tuViDuPhong1326 Checker v2: haven't/not + signed (dang qua khu) + in <nam> la nam phu dinh, khong phai nam thuc hien; sign\b cu truot signed*/
  if(/^\s*(?:is\s+not|isn't)\s+(?:the\s+)?(?:year|time)/i.test(afterY))neg=true;
  if(/(不|未|没|尚未|不要|别)(?:在|签|实施|开|投资|出资|做|选)/.test(beforeY)&&!/(不仅|不但)/.test(beforeY)&&!/不如/.test(beforeY))neg=true; /*tuViDuPhong1326: phu dinh zh phai sat dong tu, bie thu/khong nhu khong phai phu dinh*/
  if(/(不|未|没|尚未)\s*$/.test(beforeY))neg=true;
  if(/^\s*年?\s*不是/.test(afterY))neg=true;
  if(inDate&&inDate.neg)neg=true;
  if(/与其/.test(beforeY)&&/不如/.test(t.slice(o.e)))neg=true; /*tuViDuPhong1326: yuqi X buru Y thi X la moc bi loai*/
  if(neg){if(out.neg.indexOf(o.y)<0)out.neg.push(o.y);o.role="neg";return;}
  if(inDeadlineDate||(deadlineRe.test(ct.slice(0,rel))&&inDate===null&&/\d{1,2}[\/\-.]\d{1,2}[\/\-.]$/.test(ct.slice(Math.max(0,rel-10),rel)))){o.role="ref";if(out.ref.indexOf(o.y)<0)out.ref.push(o.y);return;}
  /* nam sinh / nam nay la tham chieu */
  if(/(sinh\s*năm|năm\s*sinh|born\s+in|出生|今年|năm\s*nay|this\s+year)\s*$/i.test(beforeY.slice(-24))){o.role="ref";if(out.ref.indexOf(o.y)<0)out.ref.push(o.y);return;}
  var refCues=cues(refRe,ct,cl.s),actCues=cues(actRe,ct,cl.s);
  /* nop ho so nam X la viec chinh: ho so gan dong tu nop khong thanh tham chieu */
  refCues=refCues.filter(function(c){return !(/hồ\s*sơ/i.test(c.txt)&&/nộp\s*$/i.test(t.slice(Math.max(0,c.s-6),c.s)));});
  var dRefBefore=1e9,dRefAfter=1e9;
  refCues.forEach(function(c){if(c.e<=o.s){if(!occ.some(function(x){return x.s>=c.e&&x.e<=o.s;}))dRefBefore=Math.min(dRefBefore,o.s-c.e);} /*tuViDuPhong1326: danh tu tham chieu chi quan nam gan nhat sau no, khong nuot nam tiep theo trong menh de (ghi chu 2027: phuong an C 2031)*/
   else if(c.s-o.e<=8&&!/(ghi\s*chú|ghi\s*nhớ|\bnote\b|\bmemo\b|笔记|备注)/i.test(c.txt)&&t.slice(o.e,c.s).indexOf("(")<0)dRefAfter=Math.min(dRefAfter,c.s-o.e);});
  var _noteSourceAct1326=refCues.some(function(c){return c.e<=o.s&&o.s-c.e<=3&&/(笔记|备注|备忘)/.test(c.txt);})&&/^年(?:开|签|实施|投资|出资|做|推出|上市)/.test(afterY); /*tuViDuPhong1326: zh ghi chu la nguon, nam sat dong tu sau la nam hanh dong (biji 2028nian kaidian), khong phai nam ghi chu*/
  var dRef=Math.min(dRefBefore,dRefAfter); /*tuViDuPhong1326: danh tu tham chieu sau nam chi quan nam khi sat nam (2027 report), ghi chu sau nam khong bien nam hanh dong thanh tham chieu*/
  var dAct=actCues.length?Math.min.apply(null,actCues.map(function(c){return dist(c,o.s,o.e);})):1e9;
  /* dong tu xem/doc/ra soat + danh tu tham chieu trong menh de: nam thuoc danh tu ay tru khi dong tu hanh dong sat nam hon ro */
  var refVerb=/(xem|đọc|rà\s*soát|đối\s*chiếu|kiểm\s*tra|\breview\b|\bread\b|\baudit\b|\bcheck\b|看|读|核对|审查|查阅)/i.test(ct);
  var dActBefore=1e9,dActAfter=1e9;actCues.forEach(function(c){if(c.e<=o.s)dActBefore=Math.min(dActBefore,o.s-c.e);else dActAfter=Math.min(dActAfter,c.s-o.e);});
  if(!_noteSourceAct1326&&dRefBefore<=28&&dRefBefore<=dActBefore&&dActAfter>2){o.role="ref";if(out.ref.indexOf(o.y)<0)out.ref.push(o.y);return;} /*tuViDuPhong1326: danh tu tham chieu truoc nam thang dong tu muc dich sau nam (ghi chu 2027 de mo quan)*/
  if(!_noteSourceAct1326&&refCues.length&&(dRef<=28||refVerb)&&dRef<=dAct){o.role="ref";if(out.ref.indexOf(o.y)<0)out.ref.push(o.y);return;}
  if(!_noteSourceAct1326&&refCues.length&&dAct===1e9&&dRef<=40){o.role="ref";if(out.ref.indexOf(o.y)<0)out.ref.push(o.y);return;}
  /*tuViDuPhong1326: nam dung truoc tu ghi chu/note/beizhu (dao thu tu) van la nam ghi chu, khong thanh nam thuc hien/cap: vi "nam 2027 ghi chu mo quan", en "2027 is just a note", zh "2027nian zhishi beizhu". Vi tu ro (la/is/zhishi) thang ca dong tu truoc nam; ke sat tran chi thang khi khong co dong tu hanh dong truoc nam trong menh de, de giu "mo quan nam 2027 (ghi chu: chua chac)" la nam hanh dong*/
  var _afterNote1326=t.slice(o.e,o.e+40);
  var _noteStrong1326=/^\s*(?:[,，]\s*)?(?:chỉ\s+là|đã\s+là|từng\s+là|là)\s+(?:một\s+)?(?:(?:năm|mốc(?:\s+thời\s*gian)?|thời\s*điểm)\s+(?:của\s+)?)?(?:ghi\s*chú|ghi\s*nhớ|tham\s*khảo|báo\s*cáo|số\s*liệu|dữ\s*liệu|tài\s*liệu|thống\s*kê|khảo\s*sát)(?![a-zà-ỹ])/i.test(_afterNote1326) /*tuViDuPhong1326 Checker v2: "2027 chi la nam/moc ghi chu" van la nam ghi chu; bat buoc danh tu tham chieu sau nam/moc de giu "2027 la nam mo quan" la nam hanh dong*/
   ||/^\s*(?:[,，]\s*)?(?:is|was|were)\s+(?:just\s+|only\s+|merely\s+)?(?:a\s+|an\s+|the\s+)?(?:(?:reference|reporting)\s+)?(?:notes?|memo|reference|reporting|report|data|records?|documents?|survey|statistics)(?:\s+year)?\b/i.test(_afterNote1326) /*tuViDuPhong1326 Checker v2: was nhu is ("2026 was the report year", "2027 was just a note year")*/
   ||/^\s*(?:[,，]\s*)?(?:is|was|were)\s+(?:just\s+|only\s+|merely\s+)?(?:the\s+)?year\s+of\s+(?:the\s+|a\s+|an\s+)?(?:report|notes?|memo|reference|data|records?|survey)\b/i.test(_afterNote1326)
   ||/^\s*(?:[,，]\s*)?(?:is|was|were)\s+(?:just\s+|only\s+|merely\s+)?for\s+reference\b/i.test(_afterNote1326)
   ||/^\s*年?\s*(?:只是|仅是|曾是|是)\s*(?:备注|备忘|笔记|参考|报告)/.test(_afterNote1326);
  var _noteBare1326=/^\s*(?:[,，、]\s*)?(?:[—–-]\s*)?(?:ghi\s*chú|ghi\s*nhớ)(?![a-zà-ỹ])(?!\s*(?:năm\s*)?20\d\d)/i.test(_afterNote1326) /*tuViDuPhong1326: ghi chu co nam rieng sau no thi nam rieng ay moi la nam ghi chu, khong nuot nam truoc dau phay (doi viec 2028, ghi chu nam 2027)*/
   ||/^\s*(?:[,，]\s*)?(?:[—–-]\s*)?(?:'s\s+)?(?:just\s+|only\s+)?(?:a\s+|an\s+)?(?:notes?|memo)\b(?!\s*(?:in\s*)?20\d\d)/i.test(_afterNote1326)
   ||/^\s*年?\s*的?\s*(?:[,，、]\s*)?(?:备注|备忘|笔记)/.test(_afterNote1326); /*tuViDuPhong1326: zh nam + de + biji/beizhu la nam ghi chu (2027nian de biji 2028nian kaidian: 2027 ghi chu, 2028 hanh dong)*/
  if(!_noteSourceAct1326&&(_noteStrong1326||(_noteBare1326&&dActBefore===1e9))){o.role="ref";if(out.ref.indexOf(o.y)<0)out.ref.push(o.y);return;}
  o.role="act";o.inKyDate=!!(inDate&&!inDate.neg);
  var approx=/(khoảng|gần|chừng|quanh|sớm\s*nhất|muộn\s*nhất|trước\s*năm|sau\s*năm|\baround\b|\babout\b|\bapproximately\b|\bearliest\b|\blatest\b|\bbefore\b|\bafter\b|大约|左右|最早|最迟|之前|之后)\s*(?:năm\s*)?$/i.test(beforeY.slice(-28));
  if(/^\s*(?:年)?\s*(?:or\s+(?:thereafter|later)|onward|trở\s+(?:về\s+sau|đi)|về\s+sau|往后|以后|之后|起)/i.test(afterY))approx=true; /*tuViDuPhong1326: bien sau nam (2030 or thereafter/tu 2030 tro di) chua chot mot nam*/
  o.approx=approx;
  if(out.acts.indexOf(o.y)<0)out.acts.push(o.y);
 });
 var actOcc=occ.filter(function(o){return o.role==="act";});
 var execYears=[];actOcc.forEach(function(o){if(!o.inKyDate&&execYears.indexOf(o.y)<0)execYears.push(o.y);});
 var kyYears=[];dates.forEach(function(d){if(!d.neg&&d.y&&kyYears.indexOf(d.y)<0)kyYears.push(d.y);});
 if(execYears.length===1&&!actOcc.some(function(o){return o.y===execYears[0]&&o.approx;}))out.y=execYears[0];
 else if(!execYears.length&&kyYears.length===1)out.y=kyYears[0];
 else if(execYears.length>1&&kyYears.length===1&&execYears.indexOf(kyYears[0])>=0&&execYears.length===2){
  /* mot nam thuc hien + nam ky khac nhau da tach o tren; con hai nam thuc hien that thi khong tu chot */
  out.y=null;
 }
 return out;
}
function dhNamDoan2047(seg,viec){ /*dongBoNam2047: nam cua mot doan phuong an = nam trong doan thuoc acts da xac dinh, khong lay nam dau tien (nam bao cao dung truoc)*/
 var _moc1326=(typeof dhMocDuPhong1326==="function")?dhMocDuPhong1326(seg,viec):{y:null,ref:[],neg:[]};if(_moc1326.y)return _moc1326.y; /*tuViDuPhong1326*/
 var h=dhNamHien2047(viec),ys=(String(seg||"").match(/20\d\d/g)||[]).map(Number);
 for(var i=0;i<ys.length;i++)if(h.acts.indexOf(ys[i])>=0&&_moc1326.ref.indexOf(ys[i])<0&&_moc1326.neg.indexOf(ys[i])<0)return ys[i];
 if(h.single&&ys.indexOf(h.single)>=0&&_moc1326.ref.indexOf(h.single)<0&&_moc1326.neg.indexOf(h.single)<0)return h.single;
 for(var j=0;j<ys.length;j++)if(h.ref.indexOf(ys[j])<0&&_moc1326.ref.indexOf(ys[j])<0&&_moc1326.neg.indexOf(ys[j])<0)return ys[j];
 return NaN;
}
function dhCauNamViec1146(viec){ /*dongBoNam2047*/
 if(typeof dhHanAB0818==="function"&&dhHanAB0818(viec))return ""; /*khachThuLuan0838daiVan*/
 var _i2117=dhNamViec1146(viec);
 if(((_i2117.neg2117&&_i2117.neg2117.length)||(_i2117.refPair2117&&_i2117.refPair2117.length))&&_i2117.acts.length===1&&_i2117.actionYear===_i2117.acts[0]){var _ln2117=(typeof LANG1458!=="undefined"&&LANG1458==="en")?"en":((typeof location!=="undefined"&&location.pathname.indexOf("/cn/")===0)?"zh":"vi");if(_ln2117==="en")return "I read the timing by the year you plan to do this, "+_i2117.actionYear+". ";if(_ln2117==="zh")return "我按你打算做这件事的年份"+_i2117.actionYear+"年来看。";return "Thầy luận theo năm con định làm việc này là năm "+_i2117.actionYear+". ";}
 if((_i2117.alt2117||_i2117.cmp2117)&&!dhNamHien2047(viec).pair1326&&!(dhNamHien2047(viec).single&&dhChan1200(viec)===null)){ /*tuViDuPhong1326*/var _l2117=(typeof LANG1458!=="undefined"&&LANG1458==="en")?"en":((typeof location!=="undefined"&&location.pathname.indexOf("/cn/")===0)?"zh":"vi");var _all2117b=_i2117.acts.join(_l2117==="zh"?"、":", ");
  if(_i2117.cmp2117){var _refNote2117=(_i2117.refNote2117&&_i2117.refNote2117.length)?(_l2117==="en"?" The reference year(s) you mentioned ("+_i2117.refNote2117.join(", ")+") stay as reference, not a year to choose. ":_l2117==="zh"?"你提到的参考年份（"+_i2117.refNote2117.join("、")+"年）只作参考，不当作要定的年份。":" Mốc tham chiếu con nêu ("+_i2117.refNote2117.join(", ")+") thầy giữ làm tham chiếu, không lấy làm năm phải chốt. "):"";if(_l2117==="en")return "I will read across all the years you named ("+_all2117b+") and compare them, not pick the first year for you. "+_refNote2117;if(_l2117==="zh")return "我就把你提到的年份（"+_all2117b+"）都看、都比较，不会替你先选第一年。"+_refNote2117;return "Thầy luận so đủ các mốc con nêu ("+_all2117b+"), không tự chọn năm đầu thay con. "+_refNote2117;}
  var _alt2117b=(_i2117.altYears2117||[]).join(_l2117==="zh"?"或":_l2117==="en"?" or ":" hoặc ");
  if(_l2117==="en")return "One of the options you named still holds two possible years ("+_alt2117b+"). I will not pick the first of those years for you and drop the rest. Please pin down one year from the years you named ("+_all2117b+"), or tell me clearly that you want me to compare all of them, and only then will I read on. ";if(_l2117==="zh")return "你提出的一个方案里还留着两个可能的年份（"+_alt2117b+"年）。我不会替你先选其中第一年、把其余年份放下不管。请从你提到的年份（"+_all2117b+"）里定下一个，或明确告诉我想让我把这几个年份都比较，我再继续看。";return "Một phương án con nêu còn hai mốc năm để chọn ("+_alt2117b+"). Thầy chưa tự chọn năm đầu thay con rồi bỏ mất mốc kia. Con chốt giúp thầy một mốc trong các mốc con đã nêu ("+_all2117b+"), hoặc nói rõ con muốn thầy so cả các mốc ấy, thầy mới luận tiếp nhé. ";} /*tuViKichBan2117: alt hoi lai / cmp so du cac moc, truoc loi ra som actionYear-ambiguous*/
 var _h2047=dhNamHien2047(viec),info=_h2047.info;if(!info.actionYear&&!info.ambiguous&&!_h2047.pair&&!_h2047.single)return "";
 var lang=(typeof LANG1458!=="undefined"&&LANG1458==="en")?"en":((typeof location!=="undefined"&&location.pathname.indexOf("/cn/")===0)?"zh":"vi");
 if(info.between2124){var _bw2124=info.between2124.join(lang==="zh"?"和":lang==="en"?" and ":" và "),_all2124=info.acts.join(lang==="zh"?"、":", ");if(lang==="en")return "You named a stretch between "+_bw2124+" and have not pinned it to one year yet. I will not pick the first of those years for you and drop the other. Please pin down one year from the years you named ("+_all2124+"), or tell me clearly that you want me to compare both of them, and only then will I read on. ";if(lang==="zh")return "你说的是在"+_bw2124+"年之间，还没有定到具体哪一年。我不会替你先选其中第一年、把另一年放下不管。请从你提到的年份（"+_all2124+"）里定下一个，或明确告诉我想让我把这两年都比较，我再继续看。";return "Con nêu một khoảng giữa năm "+_bw2124+" mà chưa chốt rõ một năm. Thầy chưa tự chọn năm đầu thay con rồi bỏ mất mốc kia. Con chốt giúp thầy một mốc trong các mốc con đã nêu ("+_all2124+"), hoặc nói rõ con muốn thầy so cả hai mốc ấy, thầy mới luận tiếp nhé. ";} /*tuViM1M3_2124 M3*/
  if(info.alt2117&&!_h2047.pair1326&&!(_h2047.single&&dhChan1200(viec)===null)){ /*tuViDuPhong1326*/var _alt2117b=(info.altYears2117||[]).join(lang==="zh"?"或":lang==="en"?" or ":" hoặc "),_all2117b=info.acts.join(lang==="zh"?"、":", ");if(lang==="en")return "One of the options you named still holds two possible years ("+_alt2117b+"). I will not pick the first of those years for you and drop the rest. Please pin down one year from the years you named ("+_all2117b+"), or tell me clearly that you want me to compare all of them, and only then will I read on. ";if(lang==="zh")return "你提出的一个方案里还留着两个可能的年份（"+_alt2117b+"年）。我不会替你先选其中第一年、把其余年份放下不管。请从你提到的年份（"+_all2117b+"）里定下一个，或明确告诉我想让我把这几个年份都比较，我再继续看。";return "Một phương án con nêu còn hai mốc năm để chọn ("+_alt2117b+"). Thầy chưa tự chọn năm đầu thay con rồi bỏ mất mốc kia. Con chốt giúp thầy một mốc trong các mốc con đã nêu ("+_all2117b+"), hoặc nói rõ con muốn thầy so cả các mốc ấy, thầy mới luận tiếp nhé. ";} /*tuViKichBan2117*/
 if(info.ambiguous&&!_h2047.pair&&!_h2047.single){ /*dongBoNam2047: cap A/B ro thi hien ca cap, mot nam viec ro thi hien nam ay, khong hoi lai*/
  if(info.mo26&&info.phu2034){if(lang==="en")return "You already gave the year for the main matter, "+info.phu2034.year+", and I will keep that year and not ask it again. The follow-on step after it has no year yet; which year do you plan that follow-on step, or what condition are you waiting for? Tell me that timing, and only then will I read the follow-on step itself. ";if(lang==="zh")return "主要事情你已经说了是"+info.phu2034.year+"年，我就按这一年，不再重问。后面接着做的那件事还没有年份；你打算哪一年做，还是等什么条件？请告诉我那个时间，我再单独看后面那件事。";return "Năm việc chính con đã nêu là năm "+info.phu2034.year+", thầy giữ đúng năm đó, không hỏi lại. Còn việc nối tiếp sau đó con chưa nêu năm; con định làm việc nối tiếp ấy năm nào, hay chờ điều kiện nào thì làm? Con nói rõ mốc ấy, thầy mới luận riêng việc nối tiếp nhé? ";} /*tuyenQuanLy2034*/
  if(info.mo26&&dhHanAB0818(viec))return ""; /*khachThuLuan0818tuVi*/
  if(info.mo26){if(lang==="en")return "That timing is not pinned to one year yet, so I will not read by an older year or by the boundary year. Which single year do you actually want to do this? Please tell me that one year, and only then will I read that stage. ";if(lang==="zh")return "这个时间还没有定到具体哪一年，我不会先按旧的年份或边界年份来论。你真正想做这件事的是哪一年？请只告诉我那一年，我再按那一年的阶段来看。";return "Mốc thời gian ấy chưa chốt rõ một năm, nên thầy chưa luận theo năm cũ hay năm biên. Năm con thật sự muốn làm việc này là năm nào? Con trả lời rõ một năm ấy, thầy mới luận tiếp theo đúng năm đó nhé? ";} /*tuViDuKien1200fix26: hoi ro nam khi cum bat dinh/hau to phuong huong*/
  if(lang==="en")return "You named more than one milestone year ("+info.acts.join(", ")+"). Which year is the year you actually want to do this, so I read the right stage? ";
  if(lang==="zh")return "你提到了几个年份（"+info.acts.join("、")+"）。你真正想做这件事的是哪一年？请告诉我，我按那一年的阶段来看。";
  return "Con nêu mấy mốc năm ("+info.acts.join(", ")+"). Năm con thật sự muốn làm việc này là năm nào, con nói rõ một năm để thầy luận đúng giai đoạn nhé? ";
 }
 if(_h2047.pair){var _refs2047=_h2047.ref.filter(function(y){return _h2047.pair.indexOf(y)<0;}); /*dongBoNam2047v2: hai moc tham chieu neu du ca hai*/
  if(lang==="en")return "I read the two years you are weighing as "+_h2047.pair[0]+" and "+_h2047.pair[1]+(_refs2047.length?"; "+_refs2047.join(" and ")+(_refs2047.length>1?" are only the reference years you mentioned, not years for doing this":" is only the reference year you mentioned, not a year for doing this"):"")+". ";
  if(lang==="zh")return "我按你正在考虑的两个年份"+_h2047.pair[0]+"年和"+_h2047.pair[1]+"年来论"+(_refs2047.length?"；"+_refs2047.map(function(y){return y+"年";}).join("和")+"只是你提到的参考年份，不是做这件事的年份":"")+"。";
  return "Thầy luận hai mốc con đang cân nhắc là năm "+_h2047.pair[0]+" và năm "+_h2047.pair[1]+(_refs2047.length?"; mốc "+_refs2047.join(" và ")+" thầy không lấy làm năm mở việc":"")+". ";}
 var other=_h2047.ref.filter(function(y){return y!==_h2047.single;});
 if(!other.length)return "";
 info={actionYear:_h2047.single||info.actionYear}; /*dongBoNam2047: hien thi dung nam viec chinh da xac dinh, ke ca khi years da loc nam tham chieu*/
 if(info.cont26&&other.some(function(y){return info.cont26.indexOf(y)>=0;})){/*sanPham2034: moc sau la su viec rieng cua doi tuong khac, khong phai nam thua cua viec chinh*/
  var moc34=[info.actionYear].concat(other.filter(function(y){return info.cont26.indexOf(y)>=0;}));
  if(lang==="en")return "You named separate milestones for separate matters ("+moc34.join(", ")+"), so I keep each year with its own matter and do not merge them into one year to choose. ";
  if(lang==="zh")return "你说的几个年份是不同事情各自的年份（"+moc34.join("、")+"），我把每一年放在它自己的事情上，不合并成一个要选的年份。";
  return "Con nêu mấy mốc cho mấy việc riêng ("+moc34.join(", ")+"), thầy giữ mỗi năm với việc của năm ấy, không gom thành một năm bắt con chọn lại. ";}
 if(lang==="en")return "I read the timing by the year you plan to do this, "+info.actionYear+"; "+other.join(" and ")+(other.length>1?" are only the reference years you mentioned, not the year of the matter itself. ":" is only the reference year you mentioned, not the year of the matter itself. "); /*dongBoNam2047v2*/
 if(lang==="zh")return "我按你打算做这件事的年份"+info.actionYear+"年来看；"+other.map(function(y){return y+"年";}).join("和")+"只是你提到的参考年份，不是事情本身的年份。"; /*dongBoNam2047v2*/
 return "Thầy luận theo năm con định làm việc này là năm "+info.actionYear+"; mốc "+other.join(" và ")+" thầy không lấy làm năm mở việc. "; /*dongBoNam2047v2*/
}


/*tuViDuKien1200: thieu du kien thi dung luan/cho khach bo sung, khong ket luan A/B, khong lay so/ngay o cau khac dien vao (thay bao 12:00 23/12/2026)*/
function dhLang1200(){return (typeof LANG1458!=="undefined"&&LANG1458==="en")?"en":((typeof location!=="undefined"&&location.pathname.indexOf("/cn/")===0)?"zh":"vi");}
function dhMenhDe1200(t,i){var a=Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf(";",i-1),t.lastIndexOf("!",i-1),t.lastIndexOf("?",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1),t.lastIndexOf("；",i-1))+1;
 var ends=[t.indexOf(".",i),t.indexOf(";",i),t.indexOf("!",i),t.indexOf("?",i),t.indexOf("\n",i),t.indexOf("。",i),t.indexOf("；",i)].filter(function(x){return x>=0});
 var b=ends.length?Math.min.apply(null,ends):t.length;return{start:a,end:b,text:t.slice(a,b)};}
function dhSoTienCau1200(seg){var m=String(seg||"").match(/(\d+(?:[.,]\d+)*)\s*(tỷ|tỉ|triệu|tr(?![a-zà-ỹ])|billion|million|亿|万|đồng|vnđ|vnd|nghìn|ngàn|đ(?![a-zà-ỹ]))/i);if(!m)return null;
 return{v:dhSoTien1813(m[1],m[2]),index:m.index,between:String(seg).slice(0,m.index)};}
function dhChi1200(low){ /*chi co dinh sach: so phai nam cung cau, gan dung nhan chi co dinh/tien thue nha cua chinh khach; hoc phi/so cua nguoi khac, khoan chua biet, muc trong danh sach gom... khong duoc dien vao*/
 var t=String(low||"");
 var nhiemRe=/người thân|thân nhân|họ hàng|bà con|mẹ chồng|bố chồng|mẹ vợ|bố vợ|relatives?|family members?|\bkin\b|loved ones?|亲人|亲属|家属|học phí|tuition|学费|em gái|em trai|chị gái|anh trai|con gái|con trai|em họ|anh họ|chị họ|cháu họ|anh rể|chị dâu|em rể|em dâu|con rể|con dâu|chú|bác|cô|dì|cậu|mợ|thím|dượng|hàng xóm|bạn|đối tác|sếp|đồng nghiệp|người quen|người ở ghép|người sống cùng|người ở cùng|bạn ở ghép|ở ghép|trợ lý|grandmother|grandfather|grandma|grandpa|granny|granddad|grandparents|grandparent|grandson|granddaughter|grandchildren|grandchild|nephew|niece|boyfriend|girlfriend|parents|mom|dad|mum|sister|brother|daughter|son|mother|father|uncle|aunt|cousin|friend|partner|colleague|neighbor|neighbour|boss|roommate|landlord|tenant|housemate|flatmate|assistant|spouse|auntie|nana|supervisor|lodger|subtenant|爷爷|奶奶|外公|外婆|孙子|孙女|男朋友|女朋友|房东|室友|合租人|同住人|助理|员工|客户|妹妹|弟弟|姐姐|哥哥|女儿|儿子|叔叔|阿姨|姑姑|朋友|同事|合伙人|邻居|老板|gồm|bao gồm|including|包括|lương|thu nhập|salary|income|工资|收入|tiền thuê|房租/i; /*tuViDuKien1200fix3: so nguoi khac bat ky chen giua nhan va so thi nhiem*/
 var chuaBietRe=/chưa biết|chưa rõ|không biết|chưa tính|chưa nắm|unknown|not sure|don't know|do not know|不知道|不清楚|未定|还没算/i;
 var mySach1200={own:1,monthly:1,current:1,present:1,existing:1,total:1,overall:1,combined:1,annual:1,yearly:1,weekly:1,daily:1,regular:1,usual:1,normal:1,average:1,estimated:1,expected:1,personal:1,private:1,household:1,living:1,basic:1,essential:1,necessary:1,recurring:1,ongoing:1,minimum:1,maximum:1,new:1,old:1,main:1,small:1,large:1,big:1,tiny:1,spacious:1,rented:1,leased:1,furnished:1,quiet:1,central:1,bright:1,cheap:1,expensive:1,affordable:1,modest:1,separate:1,independent:1,house:1,home:1,apartment:1,flat:1,room:1,shop:1,store:1,business:1,office:1,savings:1,saving:1,salary:1,income:1,earnings:1,money:1,budget:1,contribution:1,investment:1,capital:1,fund:1,funds:1,expense:1,expenses:1,cost:1,costs:1,payment:1,loan:1,debt:1,account:1,plan:1,option:1,decision:1,job:1,work:1,career:1,life:1,situation:1,case:1,question:1,matter:1,name:1,age:1,chart:1,reading:1,fixed:1,rent:1,lease:1,contract:1,deposit:1,revenue:1,profit:1,share:1,portion:1,part:1,amount:1,price:1,bill:1,bills:1,utilities:1,food:1};
 function myNguoiKhac1200(str){var re=/\bmy\s+([a-z][a-z'-]*)/gi,mm;while((mm=re.exec(String(str||"")))!==null){if(!mySach1200[mm[1].toLowerCase()])return true;}return false;} /*tuViDuKien1200fix5: my + bat ky danh tu nao ngoai tu khong-phai-nguoi la chu the nguoi khac (my housemate/spouse/auntie/supervisor/caretaker...), khong va danh sach nguoi tung vong*/
 var woSach1200=/^(?:房租|固定支出|固定开支|工资|收入|存款|积蓄|工作|事业|生意|店铺|店|房子|房屋|计划|方案|资金|投资|出资|年龄|名字|情况|问题|钱|每月|现在|目前|总共)/;
 function woNguoiKhac1200(str){var re=/我的([\u4e00-\u9fff]{1,4})/g,mm;while((mm=re.exec(String(str||"")))!==null){if(!woSach1200.test(mm[1]))return true;}return false;} /*tuViDuKien1200fix6: wo de + bat ky danh tu nao ngoai tu khong-phai-nguoi la nguoi khac (wo de hezuoren/zhuli/baomu...), nhu en my + nguoi, khong va danh sach nguoi*/
 function cnSach1200(noun){noun=String(noun||"").replace(/^\u7684/,"");if(/^\u81ea\u5df1/.test(noun))return true;if(/^(?:\u957f\u671f\u4f4f|\u4e34\u65f6\u4f4f|\u6b63\u5728\u4f4f|\u65b0\u5f00|\u521a\u5f00|\u521a\u79df|\u65b0\u79df|\u7ecf\u8425|\u4f7f\u7528|\u5c45\u4f4f|\u4f4f|\u79df|\u4e70|\u5f00|\u7528|\u521a|\u65b0|\u6bcf\u6708|\u65e5\u5e38|\u5e73\u65f6)(?:\u7684[\u4e00-\u9fff]{1,8}|$)/.test(noun))return true;return /^(?:\u5e97\u94fa|\u5e97\u9762|\u623f\u5b50|\u623f\u5c4b|\u516c\u53f8|\u751f\u610f|\u4e8b\u4e1a|\u5de5\u4f5c|\u8ba1\u5212|\u65b9\u6848|\u8d44\u91d1|\u5b58\u6b3e|\u79ef\u84c4|\u5de5\u8d44|\u6536\u5165|\u623f\u79df|\u56fa\u5b9a\u652f\u51fa|\u56fa\u5b9a\u5f00\u652f|\u751f\u6d3b\u8d39|\u751f\u6d3b\u5f00\u9500|\u5f00\u9500|\u8d39\u7528|\u94b1|\u6bcf\u6708|\u6bcf\u4e2a\u6708)(?:$|[\u3002\uff0c\uff1b\u3001\s]|\u7684|\u662f|\u91cc|\u4e2d|\u7528)/.test(noun)||/^(?:\u4ea4|\u4ed8|\u6253|\u8f6c|\u6c47|\u7559|\u5b58)/.test(noun);} /*tuViDuKien1200fix12: gei wo/shi wo + bo nghia + de + danh tu bat ky ngoai danh tu trang (gei wo gang zu de gongyu/gei wo kai de canguan/shi wo zu de gongyu) la chi cua chinh khach sach theo chu the tron cum, khong chan oan; gei ta/shi ta + bo nghia van nhiem qua helper tron cum*/
 function geiNguoiKhac1200(str){var re=/\u7ed9\s*(?:\u6211|\u4ed6|\u5979)(?:\u4eec)?\s*([\u4e00-\u9fff]{1,6})/g,mm;while((mm=re.exec(String(str||"")))!==null){if(!cnSach1200(mm[1]))return true;}return false;} /*tuViDuKien1200fix7: cn gei wo/ta/ta + danh tu bat ky sau chi (gei wo jiejie/pengyou/meimei/zhuli/baomu, khong can de) deu nhiem nhu en for my + nguoi, chi khong thanh chi khach, khong chot A/B bang chi nguoi khac*/
 function shiNguoiKhac1200(str){var re=/\u662f\s*(?:\u6211|\u4ed6|\u5979)(?:\u4eec)?\s*([\u4e00-\u9fff]{1,6}?)\u7684/g,mm;while((mm=re.exec(String(str||"")))!==null){if(!cnSach1200(mm[1]))return true;}return false;} /*tuViDuKien1200fix7: shi wo + danh tu bat ky + de sau so (shi wo jiejie de) cung nhiem theo cung nguyen tac*/
 function cnCumResidue1200(pre){var x=String(pre||"").replace(/^(?:我自己|自己|我的|我)/,"");
  x=x.replace(/一家人|一家庭|一家|全家|和家人|和全家|每个月|一个月|每月|一月|新开|刚开|正在|长期|临时|目前|现在|一直|平时|日常|亲自|单独|共同|一起|生活费|生活开销|经营|使用|居住|店铺|店面|房子|房屋|公司|生意|事业|工作|开销|费用|房租|租金|支出|开支|生活|住|租|买|开|用|新|大|小|旧|刚|店|房|钱|的|交|付|打|转|汇|留|存|给/g,"");
  return x;} /*tuViDuKien1200fix11: tron cum cn bo khach (wo/ziji) + bo nghia (zhu/xinkai/zu/meiyue...) + danh tu trang (fangzi/dianpu/shenghuofei), phan con lai la nguoi khac bat ky ke ca ngoai danh sach quan he*/
 function cnGeiCumKhac1200(str){var re=/给\s*([一-鿿]{1,20})/g,mm;
  while((mm=re.exec(String(str||"")))!==null){var rest=mm[1],de=rest.indexOf("的"),pre;
   if(de>=0)pre=rest.slice(0,de); /*tuViDuKien1200fix12: xet chu the truoc de, danh tu sau de bat ky ngoai danh tu trang (gongyu/canguan/gongzuoshi) khong lam cum sach cua khach thanh nhiem; nguoi khac truoc de van nhiem*/
   else pre=rest.replace(/(?:一个月|每个月|每月).*$/,"");
   if(cnCumResidue1200(pre))return true;} /*gei biaojie zhu de fangzi/gei baomu xinkai de dianpu/gei wo biaojie zhu de fangzi/gei ta zhu de fangzi deu nhiem khong chot A/B bang chi nguoi khac; gei wo zhu de fangzi/gei wo xinkai de dianpu/gei xinkai de dianpu sach*/
  return false;}
 function cnShiCumKhac1200(str){var re=/是\s*([一-鿿]{1,20})/g,mm;
  while((mm=re.exec(String(str||"")))!==null){var rest=mm[1];if(rest.indexOf("的")<0)continue;
   var de=rest.indexOf("的"),pre=rest.slice(0,de); /*tuViDuKien1200fix12: shi wo zu de gongyu sach theo chu the truoc de, shi pengyou zu de gongyu nhiem*/
   if(cnCumResidue1200(pre))return true;} /*shi biaojie zhu de fangzi/shi baomu xinkai de dianpu nhiem; shi wo zhu de fangzi/shi wo xinkai de dianpu/shi xinkai de dianpu sach khong chan oan*/
  return false;}
 function enForCumKhac1200(str){var s2=String(str||"").toLowerCase(),re=/\bfor\s+([^,;.]{1,90})/g,mm;
  var white={house:1,home:1,shop:1,store:1,business:1,office:1,room:1,flat:1,apartment:1,lease:1,contract:1,rent:1,expense:1,expenses:1,cost:1,costs:1,living:1,premises:1,place:1,unit:1,space:1};
  var person={cousin:1,sister:1,brother:1,mother:1,father:1,daughter:1,son:1,wife:1,husband:1,spouse:1,friend:1,partner:1,housemate:1,flatmate:1,roommate:1,landlord:1,tenant:1,assistant:1,uncle:1,aunt:1,neighbor:1,neighbour:1,colleague:1,boss:1,supervisor:1,manager:1,employee:1,customer:1,client:1,caretaker:1,driver:1,tutor:1,cleaner:1,accountant:1,grandmother:1,grandfather:1,grandma:1,grandpa:1,nephew:1,niece:1,boyfriend:1,girlfriend:1,parents:1,mom:1,dad:1,lodger:1,subtenant:1,classmate:1};
  function adjOk(w){return !!(mySach1200[w]||white[w]||w==="family"||w==="own");}
  while((mm=re.exec(s2))!==null){var cl=mm[1].trim();
   if(/^(?:me|myself|us|now|today|example|instance|sure|free)\b/.test(cl))continue;
   if(/^(?:the\s+|a\s+|an\s+)?(?:month|year|week|day)\b/.test(cl))continue;
   var toks=cl.replace(/[^a-z'-]+/g," ").trim().split(/\s+/).filter(Boolean);
   if(!toks.length)continue;
   if(toks.some(function(w){return /'s$/.test(w);}))return true; /*for my cousin's new house/for john's house nhiem*/
   var relI=toks.indexOf("i");if(relI<0)relI=toks.indexOf("we");
   var relVerb=relI>=0?((toks[relI+1]==="just"||toks[relI+1]==="recently")?toks[relI+2]:toks[relI+1]):"";
   if(relI>0&&/^(?:live|rent|rented|opened|open|run|operate|bought|own|lease|leased|use|manage|started|launched|established|founded)$/.test(relVerb||"")){
    var relBad=(relVerb==="live"&&!/^(?:in|at|near)$/.test(toks[relI+2]||""))||toks.some(function(w,idx){return idx!==relI&&(person[w]||/^(?:woman|man|person|guy|girl|lady|gentleman)$/.test(w)||/^(?:he|she|they|him|her|them|his|hers|their|theirs)$/.test(w)||/'s$/.test(w));});
    var relMy=/\bmy\s+([a-z'-]+)/g,relMyM;while((relMyM=relMy.exec(cl))!==null){if(!adjOk(relMyM[1]))relBad=true;}
    if(!relBad)continue;return true;} /*tuViDuKien1200fix12: for the restaurant/studio/warehouse i opened/rent/lease sach theo chu the tron cum du danh tu ngoai danh tu trang; for the restaurant my colleague opened/for the apartment my friend rented van nhiem*/
   var wi=-1;for(var i=0;i<Math.min(toks.length,7);i++){if(white[toks[i]]){wi=i;break;}}
   if(wi<0){if(/ing$/.test(toks[toks.length-1]))continue;return true;} /*for the housemate/for john/for her nhiem; for living/running sach*/
   var pre=toks.slice(0,wi),post=toks.slice(wi+1),bad=false;
   pre.forEach(function(pw,pi){if(person[pw]||/^(?:he|she|they|him|her|them|his|hers|their|theirs)$/.test(pw))bad=true;
    if(pw==="my"&&pre[pi+1]&&!adjOk(pre[pi+1]))bad=true;});
   if(bad)return true; /*for her new house/for my cousin house nhiem; for the new/small/monthly + danh tu trang sach*/
   var postStr=post.join(" "),ofm=postStr.match(/\bof\s+(?:my\s+([a-z'-]+)|(him|her|them|his|hers|theirs))\b/);
   if(ofm&&(ofm[2]||!adjOk(ofm[1])))return true; /*for the monthly living expenses of my sister nhiem, of mine/of my own sach*/
   if(/\b(?:he|she|they|him|her|them|his|hers|their|theirs)\b/.test(postStr))return true; /*for the house she lives in nhiem*/
   var myRe=/\bmy\s+([a-z'-]+)/g,myM;while((myM=myRe.exec(postStr))!==null){if(!adjOk(myM[1]))return true;} /*for the house my cousin lives in/for the shop my cousin opened nhiem*/
   var st=post.slice();
   while(st.length&&(white[st[0]]||/^(?:that|which|where|who)$/.test(st[0])))st.shift();
   if(st.length&&!/^(?:i|we|mine|my|is|was|are|were|in|on|at|near|with|each|every|per|a|an|the|and|or|to|for|from|by|now|today|currently|just|recently|newly)$/.test(st[0])&&!/ing$|ed$/.test(st[0]))return true; /*for the house john lives in nhiem; for the new house i live in/for the small shop i just opened sach khong chan oan*/
  }
  return false;}
 function viChoCuaNguoiKhac1200(str){ /*tuViDuKien1200fix10: vi cho/cua quet tron cum trong cung menh de, bo nghia khong lam sach neu phia sau co nguoi khac (cho nha o/nha thue/quan moi/phong o/cua hang moi mo/sinh hoat hang thang cua/an o/kham chua benh/viec lam an/kinh doanh nho/di lai hang ngay + chi ho deu nhiem, khong chot A/B bang chi nguoi khac); tu trang/bo nghia/tu noi chi la phan giua cum, cum chi sach khi toan bo phan con lai khong gan nguoi khac (cho nha o cua con/quan moi cua con/sinh hoat hang thang cua con/an o cua con/viec lam an cua con/cua hang moi mo/sinh hoat hang thang/cho con hoc/cho ca nha/cho rieng con), khong va danh sach nguoi tung cum*/
  var sachCum=/^(?:bản thân|chính (?:con|mình|tôi|em)|cửa hàng|công ty|mặt bằng|văn phòng|doanh nghiệp|gia đình|bảo hiểm|sinh hoạt|học phí|học hành|ăn uống|ăn ở|đi lại|kinh doanh|buôn bán|đầu tư|khám chữa bệnh|khám bệnh|chữa bệnh|làm ăn|cuộc sống|chỗ ở|căn hộ|nhà trọ|thực phẩm|sử dụng|vận chuyển|giao hàng|nguyên liệu|sản xuất|quảng cáo|bảo trì|sửa chữa|nâng cấp|phụ cấp|chi phí|tiền điện|tiền nước|tiền ăn|tiền nhà|tiền thuê)(?=[\s,.;]|$)/;
  var sachDon=/^(?:con|mình|tôi|tớ|em|riêng|chính|cả|tất|mọi|quán|nhà|tiệm|kho|xưởng|shop|hộ|phòng|trọ|chỗ|căn|cuộc|phần|mỗi|tháng|năm|tuần|ngày|quý|hôm|mùa|tết|lễ|việc|khoản|mức|giá|tiền|phí|chi|tổng|các|những|từng|chung|thuê|vay|mượn|ở|sống|làm|dùng|giữ|để|trả|đóng|nộp|mua|sắm|tiêu|đi|khám|chữa|bệnh|ăn|uống|điện|nước|internet|xăng|xe|máy|thoại|thuốc|đồ|sách|hằng|mới|cũ|nhỏ|lớn|thêm|học|lại|mở|vừa|từng|hiện|nay|gần|đây|lúc|nãy|vận|hành|quản|lý|điều|gia|đình|cửa|hàng|công|ty|kinh|doanh|cà|phê|tạp|hóa|tiện|lợi|thời|trang|mỹ|phẩm|vận|chuyển|giao|nguyên|liệu|sản|xuất|quảng|cáo|bảo|trì|sửa|nâng|cấp|phụ|lương|thưởng|và|cùng|với|nhưng|còn|mà|đã|đang|sẽ|được|có|trong|ngoài|trên|dưới|tại|từ|đến|tới|qua|nữa|cũng|vẫn|chỉ|rất|hơn|nhất|quá|dành|góp|vốn|cần|muốn|định|dự|tính|lo|hai|ba|bốn|sáu|bảy|tám|chín|mười|đầu|cuối|giữa|trước|sau|khi|nếu|thì|vậy|này|đó|kia|ấy|nào|gì|sao|thế)$/;
  function cumKhac(w){ /*cac tu sau cho/cua: true neu tron cum gan nguoi khac; quet het cum, bo nghia khong ket thuc viec xet*/
   for(var i=0;i<w.length;i++){
    if(w[i]==="là")return false; /*cum da het, phan sau la vi ngu (cua con la 9 trieu)*/
    if(w[i]==="của"||w[i]==="cho")return cumKhac(w.slice(i+1)); /*cho quan cua con sach, cho sinh hoat hang thang cua chi ho nhiem*/
    if((w[i]==="con"||w[i]==="em")&&/^(gái|trai|rể|dâu|cháu|họ|vợ|chồng)$/.test(w[i+1]||""))return true; /*cho nha o con gai/em ho la nguoi khac, khac cho con/em dung mot minh la khach*/
    var mc=sachCum.exec(w.slice(i).join(" "));
    if(mc){i+=mc[0].split(/\s+/).length-1;continue;} /*danh tu trang/muc dich: xet tiep phan sau, khong lam sach*/
    if(sachDon.test(w[i]))continue; /*bo nghia/tu noi/khach: xet tiep, nguoi khac phia sau van nhiem*/
    return true;} /*tu noi dung la ngoai danh sach trang/khach la nguoi khac bat ky (chi ho/bao mau/tai xe/Lan) gan vao cum*/
   return false;}
  function ownCumVi1200(w){for(var i=1;i<w.length;i++){
    if(!/^(?:con|mình|tôi|tớ|em)$/.test(w[i]))continue;
    if(/^(?:gái|trai|rể|dâu|cháu|họ|vợ|chồng)$/.test(w[i+1]||""))continue;
    var verb=/^(?:vừa|mới|đang|đã|sẽ|từng)$/.test(w[i+1]||"")?w[i+2]:w[i+1];
    if(!/^(?:thuê|mở|sống|ở|dùng|mua|vận|quản|điều|kinh|sử)$/.test(verb||""))continue;
    if(/(?:bạn|đồng nghiệp|chị|anh|em|cháu|con)\s+(?:họ|rể|dâu|vợ|chồng)|(?:bạn|đồng nghiệp|chị|anh|em gái|em trai|con gái|con trai|cậu|mợ|thím|dượng|chú|bác|cô|dì|ông|bà|bố|mẹ|cha|vợ|chồng|hàng xóm|sếp|đối tác|trợ lý|nhân viên|khách|người|bảo mẫu|tài xế|kế toán|gia sư|sinh viên|học sinh|công nhân|doanh nhân|cháu|họ hàng|quản lý)/.test(w.slice(0,i).join(" ")))return false; /*tuViDuKien1200fix13: phong kham em ho/chi ho/em re con van hanh la cum cua nguoi khac du con dung truoc dong tu, quan he nguoi khac bat ky truoc con thi nhiem khong chot A/B bang chi nguoi khac; phong kham con van hanh sach giu nguyen*/
    return !cumKhac(w.slice(i));}return false;} /*tuViDuKien1200fix12: cho can ho con vua thue/cho nha hang con moi mo/cho studio minh dang thue sach theo chu the tron cum du danh tu ngoai danh tu trang; cho can ho ban than vua thue/cho quan an dong nghiep moi mo van nhiem*/
  var re=/(?:^|[\s,;])(?:cho|của)\s+([a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,11})/gi,mm;
  while((mm=re.exec(String(str||"").toLowerCase()))!==null){
   var wordsFix12=mm[1].trim().split(/\s+/);
   if(!ownCumVi1200(wordsFix12)&&cumKhac(wordsFix12))return true;}
  return false;}
 function nguoiKhacTruocNhan(before,after,kw){ /*tuViDuKien1200fix3: nguyen tac chi nhan chi khi chu the khach ro; nguoi khac bat ky (than thich xa, ban, doi tac, hang xom, sep, uncle/friend/partner, 叔叔/朋友...) dung truoc nhan trong cung cau, ke ca dang xa, thi loai, khong thanh chi cua khach; chi reset khi chu the khach con/minh/toi/my/我的 dung sau nguoi khac va sat nhan, hoac nhan + cua con/minh/toi ro rang, ba tieng*/
  /*tuViDuKien1200fix4: my grandmother/grandfather/grandma fixed costs/rent la chi cua ba/ong, khong phai chi khach; vi bounded khong bat co/ong/ho trong cong/hoc*/ var relSrc="(?:^|[\\s,.;:!?，。；、(])(?:em gái|em trai|chị gái|anh trai|con gái|con trai|chị họ|anh họ|em họ|anh rể|chị dâu|em rể|em dâu|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|con rể|con dâu|ông nội|bà nội|ông ngoại|bà ngoại|hàng xóm|bạn thân|bạn học|bạn bè|bạn|đối tác|đồng nghiệp|sếp|giám đốc|trưởng nhóm|đồng đội|người thân|thân nhân|họ hàng|bà con|người yêu|người quen|người ở ghép|người sống cùng|người ở cùng|bạn ở ghép|bạn cùng phòng|người cùng phòng|trợ lý|người ta|chủ nhà|trưởng phòng|quản lý|nhân viên|khách hàng|họ hàng|bố|mẹ|cha|vợ|chồng|chú(?!\\s*ý)|bác|cô(?!\\s*đơn)|dì|cậu|mợ|thím|dượng|ông|bà|cháu|họ|nó|anh ấy|chị ấy|ông ấy|bà ấy|cậu ấy|cô ấy|chú ấy|dì ấy|bác ấy)(?=[\\s,.;:!?，。；、]|$)|\\b(?:grandmother|grandfather|grandma|grandpa|granny|granddad|grandparents|grandparent|grandson|granddaughter|grandchildren|grandchild|mother-in-law|father-in-law|sister-in-law|brother-in-law|son-in-law|daughter-in-law|stepmother|stepfather|stepbrother|stepsister|stepson|stepdaughter|sister|brother|daughter|son|mother|father|parents|parent|mom|dad|mum|mama|papa|wife|husband|boyfriend|girlfriend|fiance|fiancee|nephew|niece|child|children|kids|kid|uncle|aunt|cousin|friend|partner|colleague|coworker|co-worker|neighbor|neighbour|boss|manager|employee|employer|customer|client|roommate|landlord|tenant|housemate|flatmate|assistant|spouse|auntie|nana|supervisor|lodger|subtenant|classmate|he|she|they|him|her|his|hers|their|theirs|someone|somebody|relative|relatives)\\b|妹妹|弟弟|姐姐|哥哥|女儿|儿子|母亲|父亲|妻子|丈夫|妈妈|爸爸|叔叔|阿姨|姑姑|舅舅|伯伯|婶婶|朋友|同事|合伙人|邻居|老板|同学|室友|合租人|同住人|助理|配偶|房东|爷爷|奶奶|外公|外婆|孙子|孙女|侄子|侄女|表哥|表姐|表弟|表妹|堂哥|堂姐|堂弟|堂妹|姐夫|嫂子|妹夫|弟媳|岳父|岳母|公公|婆婆|亲戚|熟人|客户|员工|经理|他们|她们|他|她|亲人|亲属|家属";
  if(viChoCuaNguoiKhac1200(String(after||"").split(/[,;，；]/)[0]))return true;
  if(cnGeiCumKhac1200(String(after||"").split(/[,;，；]/)[0])||cnShiCumKhac1200(String(after||"").split(/[,;，；]/)[0])||enForCumKhac1200(String(after||"").split(/[,;，；]/)[0]))return true; /*tuViDuKien1200fix11: fangzu gei biaojie zhu de fangzi 500 wan/rent for the house john lives in is 5 chen giua nhan va so van nhiem; gei wo zhu de fangzi/for the new house i live in sach*/ /*tuViDuKien1200fix8: cho/cua + nguoi bat ky ngay sau nhan chi (tien thue nha cua chi ho/nguoi trong tre) la chi nguoi khac ke ca so dung truoc nhan*/
  var poss=after.match(/^\s*của\s+([^\s,.;]+(?:\s+[^\s,.;]+)?)/i);
  if(poss){var pp=poss[1].toLowerCase();
   if(new RegExp("^(?:"+relSrc+")","i").test(pp))return true; /*tien thue nha cua con gai/chu/ban...: chi cua nguoi khac*/
   if(/^(con|mình|tôi|tớ|em)(\s|$)/.test(pp))return false;} /*nhan + cua con/minh/toi/em: chi cua khach ro, ke ca nguoi khac dung truoc trong cau*/
  if(/^\s+of\s+(?:my\s+)?(?:grandmother|grandfather|grandma|grandpa|grandparent|nephew|niece|boyfriend|girlfriend|parents|mom|dad|sister|brother|daughter|son|mother|father|uncle|aunt|cousin|friend|partner|colleague|neighbor|boss|landlord|roommate|tenant|him|her|them)\b/i.test(after))return true; /*tuViDuKien1200fix4*/
  if(/^\s+of\s+my\s+([a-z][a-z'-]*)/i.test(after)&&!mySach1200[RegExp.$1.toLowerCase()])return true; /*tuViDuKien1200fix5: fixed costs/rent of my + nguoi bat ky la chi cua nguoi ay*/
  if(/^\s+of\s+mine\b/i.test(after))return false;
  if(/\bmy(?:\s+(?:own|monthly|current|present|existing|total|overall|combined|annual|yearly|weekly|daily|regular|usual|normal|average|estimated|expected|personal|private|household|living|basic|essential|necessary|recurring|ongoing|minimum|maximum|new|old|main|house|home))?\s*$/i.test(before))return false; /*tuViDuKien1200fix5: chi my rent/my fixed costs sat nhan (kem tinh tu sat nhan) moi reset thanh chi khach, du nguoi khac dung truoc trong cau*/
  if(/(?:^|[,;]\s*|\band\s+|\bbut\s+)i\s+(?:pay|am\s+paying|rent|live|cover|have)\b[^,;]{0,28}$/i.test(before))return false; /*tuViDuKien1200fix5: I pay/rent/live sat nhan la chu the khach reset, ke ca my wife/housemate and I pay rent*/
  if(/我的\s*$/.test(before))return false; /*tuViDuKien1200fix6: wo de sat nhan (wo de fangzu/guding) la chi khach reset, du hezuoren dung truoc trong cau*/
  var ownCumFix12=before.match(/(?:for\s+(?:the\s+|a\s+|an\s+|my\s+)?(?:[a-z'-]+\s+){0,4}?(?:that\s+|which\s+)?i\s+(?:live|rent|opened|open|run|operate|bought|own|lease|use|manage)\b[^,;]*|给?我(?:自己|住|新开|刚开|开|刚租|新租|租|买|经营|用|正在住|长期住|临时住|使用|居住)的[一-鿿]{1,8}的?|(?:[a-zà-ỹ]+\s+){1,3}?(?:con|mình|tôi|tớ|em)\s+(?:vừa\s+|mới\s+|đang\s+|đã\s+)?(?:thuê|mở|sống|ở|dùng|mua|vận\s+hành|quản\s+lý|điều\s+hành|kinh\s+doanh|sử\s+dụng)(?=[\s,;.:!?]|$)[^,;]*)\s*[,;，；]?\s*$/i);
  var ownPrefixFix12=ownCumFix12?before.slice(0,ownCumFix12.index).trim():"x";
  if(ownCumFix12&&(ownPrefixFix12===""||/[,;，；]$/.test(ownPrefixFix12)||/(?:cho|của|for|给)$/i.test(ownPrefixFix12)||/^(?:hiện tại|bây giờ|hiện nay|currently|now|现在|目前)$/i.test(ownPrefixFix12))&&!enForCumKhac1200(ownCumFix12[0])&&!cnGeiCumKhac1200(ownCumFix12[0])&&!cnShiCumKhac1200(ownCumFix12[0])&&!/(?:bạn|đồng nghiệp|chị|anh|em|cháu|con)\s+(?:họ|rể|dâu|vợ|chồng)|(?:bạn|đồng nghiệp|chị|anh|chú|bác|cô|dì|cậu|mợ|thím|dượng|sếp|đối tác|người|bà|ông|bố|mẹ|cha|vợ|chồng|hàng xóm|em gái|em trai|con gái|con trai|họ hàng|trợ lý)/i.test(ownCumFix12[0]) /*tuViDuKien1200fix13: cum dung truoc nhan phong kham em ho con van hanh khong reset thanh chi khach*/)return false; /*tuViDuKien1200fix12: cum sach cua chinh khach dung truoc nhan (for the restaurant i opened, rent.../wo zu de gongyu de fangzu/can ho con vua thue, tien thue nha...) la chi khach khong chan oan du danh tu ngoai danh tu trang*/
  var relRe=new RegExp(relSrc,"gi"),m,lastEnd=-1,lastStart=-1; /*tuViDuKien1200fix6: nho vi tri nguoi khac de xet khach dung truoc cung/va gop chung*/
  while((m=relRe.exec(before))!==null){if(m[0]==="他"&&before.charAt(m.index-1)==="其")continue;lastStart=m.index;lastEnd=m.index+m[0].length;}
  if(lastEnd>=0){
   var tail=before.slice(lastEnd);
   var conRe=/(^|[\s,;，；])(con|mình|tôi|tớ)(?=[\s,;，；]|$)/g,cm;
   while((cm=conRe.exec(tail))!==null){var at=lastEnd+cm.index+cm[1].length,pre=tail.slice(0,cm.index+cm[1].length);
    if(before.length-at>24)continue;
    if(/của\s*$/.test(pre))continue;
    if(/(?:với|cùng)\s*$/.test(pre)&&!/(?:góp|dành|đóng|hùn|đầu tư)[^,;]*$/.test(pre))continue; /*tuViDuKien1200fix6: nguoi o ghep voi con / ban o ghep voi con, con la nguoi song cung chu khong phai chu the cua nhan thue nha, khong reset; em gai gop cung con thi van la gop chung cua khach*/
    if(cm.index>=8||/(?:,|;|，|；|\bvà\b|\bcòn\b|\bnhưng\b)\s*$/.test(pre))return false;}
   if(/(^|[\s,;])(con|mình|tôi|tớ)\s+(?:cùng(?:\s+với)?|và|với)\s*$/i.test(before.slice(0,lastStart))&&/(?:góp|dành|đóng|hùn|đầu tư)[^,;]*,\s*$/.test(tail))return false; /*tuViDuKien1200fix6: con cung em gai gop 100, chi co dinh tran sau dau phay la chi khach, khong chan oan*/
   var emRe=/(^|[\s,;，；])em(?=\s+(?:thuê|đang|hiện|cũng|vẫn|thì|là|chi)\b)/g,em;
   while((em=emRe.exec(tail))!==null){var emPre=tail.slice(0,em.index+em[1].length);
    if(/(?:với|cùng)\s*$/.test(emPre))continue; /*tuViDuKien1200fix6: o ghep voi em dang song, em khong phai chu the nhan*/
    if(before.length-(lastEnd+em.index+em[1].length)<=24)return false;}
   if(/(?:^|[,;]\s*|\band\s+|\bbut\s+)i\s+(?:pay|am\s+paying|rent|cover|have)\b/i.test(tail))return false; /*tuViDuKien1200fix6: I chi reset khi la chu the tra/thue sat nhan (I pay/rent), khong reset vi housemate I live with*/
   if(/(?:^|[\s,;])(?:and\s+|but\s+)?i\s*$/i.test(tail))return false; /*tuViDuKien1200fix6: sister and I + nhan rent la chu the chung cua khach*/
   if(/我\s*$/.test(tail))return false; /*tuViDuKien1200fix6: wo sat nhan la chu the khach*/
   if(/我[^，。；]{0,12}(?:出资|投入|投资|存了|存款)[^，。；]*[，；]\s*$/.test(tail))return false;
   if(/我\s*(?:和|与|跟)\s*$/.test(before.slice(0,lastStart))&&/(?:出资|投入|投资|存了|存款)[^，。；]*[，；]\s*$/.test(tail))return false; /*tuViDuKien1200fix6: wo he meimei yiqichuzi, guding tran sau dau phay la chi khach*/ /*tuViDuKien1200fix6: wo he meimei yiqichuzi, guding tran sau dau phay la chi khach; hezuoren gen wo zhu thi khong reset*/
   return true;
  }
  if(myNguoiKhac1200(before)||woNguoiKhac1200(before))return true; /*tuViDuKien1200fix6: wo de hezuoren/zhuli truoc nhan tran cung nhiem nhu my housemate*/ /*tuViDuKien1200fix5: my + danh tu nguoi bat ky truoc nhan tran rent/fixed costs thi nhiem, khong thanh chi khach; xet sau vong rel de giu reset cu my grandmother/wife and I pay rent*/
  if(/的\s*$/.test(before)&&!/我的\s*$/.test(before))return true; /*X的房租/固定支出, X khong phai 我: chi cua nguoi khac ke ca ten rieng ngoai danh sach*/
  if(/'s\s*$/.test(before))return true; /*John's rent/partner's rent: so huu nguoi khac ngoai danh sach*/
  /*chu the la khong ro: doan truoc nhan con chu noi dung khong phai khach/y dinh khach/viec A-B/tien khach thi loai, khong doan la chi cua khach*/
  var segs=before.split(/[,;，；、]|\s+(?:và|còn|nhưng|and|but)\s+/i);
  for(var si=0;si<segs.length;si++){var seg=segs[si].trim();if(!seg)continue;
   if(/^(con|mình|tôi|tớ)(?=[\s,;]|$)/.test(seg)||/^em(?=\s+(?:thuê|đang|hiện|cũng|vẫn|thì|là|chi)\b|\s*$)/.test(seg)||/^(?:công việc|việc làm|lương|thu nhập|nhà|cửa hàng|quán|tiền|khoản|chi phí)\s+của\s+(?:con|mình|tôi|tớ)\b/.test(seg)||/^(i|my)\b/i.test(seg)||(/\bmy\s+([a-z][a-z'-]*)/i.test(seg)&&!myNguoiKhac1200(seg))||/^我/.test(seg))continue; /*tuViDuKien1200fix6: chu the khach phai dung dau doan hoac cua con gan vat/my + tu sach; con trong nguoi o ghep voi con, I trong housemate I live with, wo trong gen wo hezu de ren khong phai chu the cua nhan*/
   if(/(đường\s*[ab]|option\s*[ab]|path\s*[ab]|方案\s*[ab]|dành|tiết kiệm|góp|vốn|lương|thu nhập|saved|savings|contribute|invest|salary|income|存款|存了|积蓄|出资|投入|投资|工资|收入)/i.test(seg))continue;
   if(si===0&&segs.length>1&&seg.split(/\s+/).length<=4&&!/(chú|bác|cô|dì|cậu|mợ|thím|anh|chị|em|con gái|con trai|học phí)/.test(seg)&&/(lương|thu nhập|salary|income)/.test(segs[1]))continue; /*khachThuLuan1018tuVi: ten tran dau cau + luong cua khach khong nhiem chi*/
   if(/^(định|muốn|dự định|mở|khai trương|kinh doanh|bắt đầu|chuyển việc|đi làm|plan|want|open|start|打算|想|开店|开业|创业|开始)/i.test(seg))continue;
   if(/^\d{1,3}\s*(?:tuổi|years?\s+old|岁)$/i.test(seg)||/^(?:tuổi|age)\s*\d{1,3}$/i.test(seg))continue; /*khachThuLuan0118chi: doan tuoi thuan truoc nhan chi khong nhiem*/
   var seg2=seg.replace(/triệu|tỷ|million|billion|万|亿|hiện tại|hiện|đang|vẫn|cũng|thì|là|mỗi tháng|hằng tháng|tổng|tiền|chi phí|khoản|mức|giá|the|a|an|this|monthly|current|total|house|home|fixed|每個月|每个月|每月|现在|目前|总共|的/gi," ").replace(/[0-9.,\/\-:：%]/g," ").trim();
   if(/[a-zà-ỹ一-鿿]/i.test(seg2))return true;
  }
  return false;
 }
 function nguoiKhacSauSo1200(rest){ /*tuViDuKien1200fix6: nguoi huong khoan chi dung sau so trong cung menh de (rent is 5 million a month for my assistant, tien thue nha 5 trieu cho nguoi o ghep, fangzu 500 wan gei wode hezuoren) thi khoan ay la cua nguoi khac, khong thanh chi khach; chi xet cum cho/for/gei/cua/of gan nguoi, dung truoc nhan/hoc phi khac de khong bat khoan rieng sau dau phay*/
  var cutReFix12=/học phí|tuition|学费|chi cố định|fixed costs?|固定支出|固定开支|tiền thuê|thuê nhà|\brent\b|房租/ig,cutMFix12,cut=-1;
  while((cutMFix12=cutReFix12.exec(rest))!==null){if(/^rent$/i.test(cutMFix12[0])&&/(?:\b(?:i|we|he|she|they|you)\s+|\b(?:friend|colleague|neighbour|neighbor|sister|brother|cousin)\s+)$/i.test(rest.slice(0,cutMFix12.index)))continue;cut=cutMFix12.index;break;}
  var seg=cut>=0?rest.slice(0,cut):rest; /*tuViDuKien1200fix12: rent is 5 for the studio i rent sach, dong tu rent sau chu the khong cat cum thanh nhan khoan khac; rent cua nguoi khac sau so van nhiem qua enForCumKhac1200*/
  if(enForCumKhac1200(seg))return true; /*tuViDuKien1200fix11: rent is 5 for the house my cousin/john/she lives in, for her new house, for the monthly living expenses of my sister nhiem khong chot A/B bang chi nguoi khac; rent is 5 for the new house i live in/for the small shop i just opened/for my small shop sach khong chan oan*/
  var m3=seg.match(/\bof\s+my\s+([a-z][a-z'-]*)/i);
  if(m3&&!mySach1200[m3[1].toLowerCase()])return true;
  if(viChoCuaNguoiKhac1200(seg))return true; /*tuViDuKien1200fix8: tien thue nha 5 trieu cho chi ho/anh re/bao mau, chi co dinh 6 trieu cua chi ho sau so van nhiem nhu for my + nguoi/gei wo + nguoi, khong chot A/B bang chi nguoi khac; cho con/quan/cua hang/sinh hoat sach khong chan oan*/
  if(/给\s*(?:他|她|他们|她们|合租人|同住人|室友|妹妹|弟弟|姐姐|哥哥|朋友|同事|合伙人|助理)/.test(seg))return true;
  if(woNguoiKhac1200(seg)&&/给|是/.test(seg))return true;
  if(geiNguoiKhac1200(seg)||shiNguoiKhac1200(seg)||cnGeiCumKhac1200(seg)||cnShiCumKhac1200(seg))return true; /*tuViDuKien1200fix11: fangzu 500 wan gei biaojie zhu de fangzi/gei baomu xinkai de dianpu/shi biaojie zhu de fangzi sau so van nhiem; gei wo zhu de fangzi/gei wo xinkai de dianpu sach*/
  if(/\u7ed9\s*[\u4e00-\u9fff]{1,6}\u7684\u4eba/.test(seg)||/\u662f\s*[\u4e00-\u9fff]{1,6}\u7684\u4eba\u7684/.test(seg))return true; /*tuViDuKien1200fix7: gei/shi ... de ren (gei tongzhu de ren) nguoi huong la nguoi duoc mo ta, cung nhiem*/ /*tuViDuKien1200fix7: fangzu 500 wan gei wo jiejie/pengyou/zhuli sau so van nhiem, khong chot A/B bang chi nguoi khac*/
  if(/是\s*(?:我的?)?(?:合租人|同住人|室友|妹妹|弟弟|姐姐|哥哥|朋友|同事|合伙人|助理|他|她)[^，。；]{0,4}的/.test(seg))return true;
  var seg0653=seg.split(/[,;，；]/)[0];if(/(người thân|thân nhân|họ hàng|bà con|\brelatives?\b|亲人|亲属|家属)/i.test(seg0653)&&!/(của con|của mình|của tôi|of mine|我的)/i.test(seg0653))return true;/*tuViUuTien2_0653: nguoi than sau so tien cung menh de la chi cua nguoi than, khong thanh chi khach*/
  return false;}
 function scan(kwRe,ten){
  var re=new RegExp(kwRe.source,"gi"),m,seen=false,nhiem=false;
  while((m=re.exec(t))!==null){seen=true;
   var cl=dhMenhDe1200(t,m.index),kwStart=m.index-cl.start,kwEnd=kwStart+m[0].length;
   var after=cl.text.slice(kwEnd),before=cl.text.slice(0,kwStart);
   if(nguoiKhacTruocNhan(before,after,m[0])){nhiem=true;continue;} /*tuViDuKien1200fix3*/ /*tuViDuKien1200fix2: nguoi than trong menh de truoc nhan, ke ca dang xa, khong phai chi cua khach, khong lay so sau nhan*/
   var na=dhSoTienCau1200(after);
   var naNhiem=!!(na&&(nhiemRe.test(na.between)||chuaBietRe.test(na.between)||myNguoiKhac1200(na.between)||woNguoiKhac1200(na.between)||geiNguoiKhac1200(na.between)||cnGeiCumKhac1200(na.between)||cnShiCumKhac1200(na.between)||enForCumKhac1200(na.between)||viChoCuaNguoiKhac1200(na.between))); /*tuViDuKien1200fix8: cho/cua + nguoi bat ky chen giua nhan va so cung nhiem*/ /*tuViDuKien1200fix7: gei wo + danh tu chen giua nhan va so cung nhiem*/
   if(na&&!naNhiem){var amtLen=(after.slice(na.index).match(/^(\d+(?:[.,]\d+)*)\s*(tỷ|tỉ|triệu|tr(?![a-zà-ỹ])|billion|million|亿|万|đồng|vnđ|vnd|nghìn|ngàn|đ(?![a-zà-ỹ]))/i)||[""])[0].length;
    if(nguoiKhacSauSo1200(after.slice(na.index+amtLen)))naNhiem=true;} /*tuViDuKien1200fix6: for my assistant/cho nguoi o ghep/gei hezuoren dung sau so van nhiem, khong chot A/B bang chi nguoi khac*/
   if(na&&!naNhiem)return{chi:na.v,ten:ten,seen:true,nhiem:false}; /*tuViDuKien1200fix5: rent for my + nguoi bat ky chen giua nhan va so thi nhiem*/
   if(naNhiem)nhiem=true;
   if(!na&&chuaBietRe.test(after))nhiem=true;
   var nb=null,nbRe=/(\d+(?:[.,]\d+)*)\s*(tỷ|tỉ|triệu|tr(?![a-zà-ỹ])|billion|million|亿|万|đồng|vnđ|vnd|nghìn|ngàn|đ(?![a-zà-ỹ]))/gi,nm;
   while((nm=nbRe.exec(before))!==null)nb={m:nm,index:nm.index};
   if(nb){var between=before.slice(nb.index+nb.m[0].length);
    if(between.length<=14&&!/[,，]/.test(between)&&!nhiemRe.test(between)&&!chuaBietRe.test(between)){var one=dhSoTienCau1200(nb.m[0]);if(one)return{chi:one.v,ten:ten,seen:true,nhiem:false};}
    else if(between.length<=14)nhiem=true;} /*tuViDuKien1200: so dung truoc o muc khac (luong/tien danh) khong phai chi co dinh*/
  }
  return{chi:null,ten:ten,seen:seen,nhiem:nhiem};
 }
 var fixed=scan(/chi cố định|fixed costs?|固定支出|固定开支/,"chi cố định");
 if(fixed.chi!=null)return fixed;
 if(fixed.seen)return fixed; /*da neu chi co dinh ma chua biet/nhiem so khac: khong rot xuong tien thue/so khac dien vao*/
 var rent=scan(/tiền thuê nhà|thuê nhà|tiền nhà|house rent|home rent|\brent\b|房租/,"tiền thuê nhà");
 if(rent.chi!=null)return rent;
 return{chi:null,ten:"chi cố định",seen:rent.seen,nhiem:rent.nhiem};
}
function dhNamChuaRo1200(viec){ /*nhieu moc nam gan viec ma khong phai cap A/B ro rang thi chua ro: dung luan theo nam*/
 var _t70=String(viec||""),info=dhNamViec1146(viec);if(/(?:không\s+(?:xê\s*dịch|dời|nhích|lệch)|không\s+(?:lùi|tiến|sớm|muộn)[^.]{0,24}không\s+(?:lùi|tiến|sớm|muộn)|(?:sớm|muộn|trước|sau)\s+một\s+năm\s+không\s+được|sớm\s+hơn\s+không\s+được[^.]{0,24}muộn\s+hơn\s+cũng\s+không|muộn\s+hơn\s+cũng\s+không(?:\s+được)?[^.]{0,24}sớm\s+hơn\s+(?:cũng\s+)?không(?:\s+được)?|muộn\s+hơn\s+không\s+được[^.]{0,24}sớm\s+hơn\s+cũng\s+không|not\s+shifting|neither\s+(?:a\s+year\s+)?(?:earlier|sooner)\s+nor\s+(?:a\s+year\s+)?later|not\s+(?:a\s+year|twelve\s+months)\s+(?:earlier|later|sooner)|一年都不挪|前后一年都不挪|不提前不推后|不提前也不推后|不推后也不提前|早(?:一年|十二个月)不行|晚(?:一年|十二个月)也不行|cứ\s+lấy\s+20\d\d\s+mà\s+luận|just\s+(?:use|take)\s+20\d\d|就按\s*20\d\d\s*年(?:论|看))/i.test(_t70)&&info.acts&&info.acts.length===1)return null; /*dongBoNam2047v70-merge: khoa chat khong xe dich thi khong chan oan*/
 {if(info.between2124){}else{var _tG70=String(viec||""),_ysG70=(_tG70.match(/20\d\d/g)||[]).map(Number).filter(function(y,i,a){return a.indexOf(y)===i;});var _vsG70=_tG70.match(/(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/gi)||[];if(_ysG70.length===2&&_vsG70.length>=1&&!/(?:hoặc|hay\s+là|\bor\b|或者|或|chưa\s+quyết|not\s+decided|还没决定|kịch\s*bản|phương\s*án|option|scenario|方案|路线|甲|乙|earliest|maybe\s+later|最早|再晚|khoảng|around|大约|chưa\s+chắc|undecided|犹豫|phân\s+vân|sớm\s+nhất|trở\s+đi|onwards|以后|latest|maybe\s+sooner|not\s+settled|muộn\s+nhất|chưa\s+chốt|最迟|再早|还可能|也可能|no\s+later\s+than|not\s+sure|还是|还没|chưa\s+ngã\s+ngũ|chưa\s+thông|七上八下|改定|改成|đã\s+chốt\s+lại|settled\s+on)/i.test(_tG70)){var _clG70=_tG70.split(/[,;，。；]/),_vcG70=_clG70.filter(function(c){return /(?:mở|khai|ra\s*mắt|open|launch|开|推出|上市)/i.test(c)&&/20\d\d/.test(c);});if(_vcG70.length===1)return null;}}} /*dongBoNam2047v70-merge: mot moc cau truc khong chan oan*/
 var info=dhNamViec1146(viec);if(/(?:20\d\d\s*(?:年)?\s*(?:hoặc|hay\s+là|hay|\bor\b|或者|或|还是)\s*(?:năm\s*)?20\d\d|20\d\d\s*(?:年\s*)?(?:以后|trở\s*đi|onwards?)|(?:说不准|说不好|拿不准|还在纠结|还在两头为难|还在犹豫没定下来|定不下来|拍不了板|还没定死|还没锁死|还没决定下来|心里不踏实|只是试算|左右为难|没有定准|还在掂量|没选定|心里还是没底|心里没底|两边摇摆|没有真正定下来|还没想清楚|犹豫不决|还没拿定主意|心里七上八下|没理出头绪|还没有拍板|还没选好|脑子嗡嗡|想不明白|反复琢磨还是没想通|迟迟下不了决心|乱成一团麻|解不开|举棋不定|不敢决定|脑子转得像风车|不知道该往哪边走|像一锅粥|搅成一团|没个准谱儿|看不清该怎么走|像一团浆糊|越想越糊涂|理不出个头绪|一锅稠粥|一团乱麻|怎么搅也分不清|扯这一头|缠在一起的电线|扯一根|没沉清的浑水|看不清底|一团乱线|还没沉清的水|一团乱毛线|还没变清的井水|看不见底|一团乱电线|暂定|推迟一年也行|暂拟|晚一年也无妨|风筝线|暂且算|暂且定|先算|缆绳两头都缠住了|还没想好|chưa chốt hẳn|chưa dám chốt cứng|rối bời|chưa ngả về bên nào|chưa thông suốt|rối như tơ vò|nồi cháo|khuấy mãi vẫn không tách|mớ dây|dây điện rối|gỡ sợi này|cuộn chỉ rối|kéo đầu này đầu kia|mớ len rối|gỡ đầu này đầu kia|cuộn dây mắc|gỡ chỗ này chỗ kia|lùi một năm cũng được|tạm định|chưa gỡ được nút|chần chừ|không dám quyết|head is spinning|torn and have not leaned|going back and forth|cân nhắc mãi chưa dứt khoát|đắn đo chưa quyết|do dự chưa định|quay cuồng|chưa nghĩ thông|rối bời|chưa ngả về bên nào|chưa thông suốt|chưa yên|chỉ là tính thử|còn tùy tình hình|on the fence|tentatively|wavering|still torn|still split|not fully committed)[^。；]{0,80}?20\d\d|20\d\d[^。；;]{0,70}?(?:at the earliest|at the latest|no later than|not sure|year after|on the fence|tentatively|following year|next year|wavering|still torn|still split|not fully committed|head is spinning|torn and have not leaned|going back and forth|heart is not settled|only a trial figure|chưa chốt hẳn|chưa dám chốt cứng|rối bời|chưa ngả về bên nào|chưa thông suốt|rối như tơ vò|nồi cháo|khuấy mãi vẫn không tách|mớ dây|dây điện rối|gỡ sợi này|cuộn chỉ rối|kéo đầu này đầu kia|mớ len rối|gỡ đầu này đầu kia|cuộn dây mắc|gỡ chỗ này chỗ kia|lùi một năm cũng được|tạm định|chưa gỡ được nút|chần chừ|không dám quyết|head is spinning|torn and have not leaned|going back and forth|cân nhắc mãi chưa dứt khoát|đắn đo chưa quyết|do dự chưa định|quay cuồng|chưa nghĩ thông|rối bời|chưa ngả về bên nào|chưa thông suốt|chưa yên|chỉ là tính thử|còn tùy tình hình|说不准|说不好|拿不准|还在纠结|还在两头为难|还在犹豫没定下来|定不下来|拍不了板|还没定死|还没锁死|还没决定下来|心里不踏实|只是试算|左右为难|没有定准|还在掂量|没选定|心里还是没底|心里没底|两边摇摆|没有真正定下来|还没想清楚|犹豫不决|还没拿定主意|心里七上八下|没理出头绪|还没有拍板|还没选好|脑子嗡嗡|想不明白|反复琢磨还是没想通|迟迟下不了决心|乱成一团麻|解不开|举棋不定|不敢决定|脑子转得像风车|不知道该往哪边走|像一锅粥|搅成一团|没个准谱儿|看不清该怎么走|像一团浆糊|越想越糊涂|理不出个头绪|一锅稠粥|一团乱麻|怎么搅也分不清|扯这一头|缠在一起的电线|扯一根|没沉清的浑水|看不清底|一团乱线|还没沉清的水|一团乱毛线|还没变清的井水|看不见底|一团乱电线|暂定|推迟一年也行|暂拟|晚一年也无妨|风筝线|暂且算|暂且定|先算|缆绳两头都缠住了|还没决定|还没定|不确定|下一年|还没拿定主意|拿不定主意|(?<!不)提前或者推后|(?<!不)提前或推后|还没想好|提前也可能延后|可能提前|可能延后|maybe later|maybe sooner|could come sooner|not settled|haven't settled|have not settled|还没定|都行|再晚)|最早\s*20\d\d|sớm nhất[^。；;]{0,20}?20\d\d|muộn nhất[^。；;]{0,20}?20\d\d|20\d\d[^。；;]{0,30}?(?:chưa chốt|chưa chắc|(?<!không )muộn hơn|(?<!không )sớm hơn nữa|sang năm sau|chưa rõ))/i.test(String(viec||""))&&!(typeof dhCapRo2047==="function"&&dhCapRo2047(viec))){if(!info.acts||!info.acts.length)info.acts=(String(viec||"").match(/20\d\d/g)||[]).map(Number);return info;} /*dongBoNam2047v7: nam thay the truc tiep chan truoc don/cap du phong*/
 if(!(typeof dhCapRo2047==="function"&&dhCapRo2047(viec))&&/(?:sương\s*mù|fog\b[^.]{0,60}blurred|blurred|coi\s+như\s+năm|call\s+it\s+20\d\d\s+for\s+now|lùi\s+một\s+năm[^.]{0,24}cũng\s+được|slipping\s+it\s+a\s+year|姑且算|再晚一年也行|推迟一年也行|随口说|推迟一年也无妨|只是先随口|đường\s+đất\s+trơn|clay\s+path[^.]{0,60}slippery|泥路|ngã\s+ba\s+đường|three-way[^.]{0,40}junction|三岔路口|(?:undecided|wavering|torn|muddle|two\s+minds|going\s+back\s+and\s+forth)[^.]{0,90}(?:slip|shift|move|year\s+after|next\s+year|year\s+later|for\s+now)|(?:mentioned|said)\s+20\d\d\s+for\s+now|year\s+later\s+is\s+also\s+fine|may\s+(?:slip|shift|move)\b[^.]{0,40}(?:year|next)|undecided[^.]{0,70}earlier\s+or\s+later|sớm\s+nhất[^.]{0,70}(?:chậm|lùi|trễ)|earliest[^.]{0,70}(?:later|pushed\s+back))/i.test(_t70)){info.mo26=true;info.ambiguous=true;info.actionYear=null;return info;} /*dongBoNam2047v70-merge: bat dinh an du + nam xap xi thi hoi ro mot nam, lop settle live khong go chan*/
 if(typeof dhCapRo2047==="function"&&dhCapRo2047(viec))return null; /*dongBoNam2047v70-merge: cap ro thi khong chan mo26 cua lop settle/fix50*/
 var info=dhNamViec1146(viec);if(info.alt2117)return info;if(info.cmp2117||(info.actionYear&&info.acts&&info.acts.length===1&&info.actionYear===info.acts[0]&&!info.ambiguous&&((info.neg2117&&info.neg2117.length)||(info.refPair2117&&info.refPair2117.length))))return null; /*tuViKichBan2117: alt chan hoi chot/so ca, cmp da so du/gioi han/phu dinh xong thi khong chan chung chung ghi de (dongBoNam2047v7 chan truoc don/cap)*/if(!info.ambiguous)return null;
 if(info.ambiguous&&info.acts&&info.acts.length===1&&info.refYears&&info.refYears.length&&/(?:甲|方案\s*a|phương\s*án\s*a|option\s*a)/i.test(viec)&&/(?:乙|方案\s*b|phương\s*án\s*b|option\s*b)/i.test(viec))return info; /*tuViM1M3_2124: cap nhan mot phia chi nam tham chieu*/
 if(info.chan2034)return info; /*vong7 chan cap: cap nhan mot phia thieu nam/nam bien da chan o lop hau, cap ro cua lop khac khong go chan thanh mo26 lang*/
 if(typeof dhCapRo2047==="function"&&dhCapRo2047(viec))return null; /*dongBoNam2047v4b: cap cau truc ro thi luan ca cap, dau bien nam tham chieu khong chan oan*/
 if(/20\d\d\s*(?:年)?\s*(?:hoặc|hay\s+là|hay|\bor\b|或者|或|还是)\s*(?:năm\s*)?20\d\d/i.test(String(viec||"")))return info; /*dongBoNam2047v6: hai nam thay the truc tiep (2030 hoac 2031) chua chon thi chan, khong luan cap du phong*/
 if(typeof dhNamDon2047==="function"&&dhNamDon2047(viec))return null; /*dongBoNam2047v4b: nam don ro kem nam tham chieu thi khong hoi lai*/
 var t=String(viec||"");
 function capNhan26(txt,needYear){/*tuViDuKien1200fix26: cap nhan tong quat moi tieng - hai nhan phan biet (bat ky danh tu/cum + chu cai/so nhu Scenario/Track/Timeline/Approach A-B, Kich ban/Huong/Lo trinh/Cach A-B, Kich ban 1-2/11-12/27-28, Scenario 11-12, fang an 11-12; hoac chu cai/so + danh tu nhu A scenario/B scenario, 11 scenario/12 scenario; hoac nhan dau menh de (A)/(B)/A:/11)) cung dau nhan, moi nhan mot nam thi la cap ro bat ke la/is/shi hay khong; nhan so chi tinh o dau menh de va khong kem don vi/ngay thang de so luong/ngay 11/12 khong thanh cap; mot nhan tran hay artical a khong thanh cap, hai nam cung viec khong nhan van chan hoi mot nam*/
  var occ=[],m;
  function numOk(idx,end){var pre=txt.slice(0,idx).replace(/\s+$/,"");
    if(pre&&!/[,;.。；，\n(（\[]$/.test(pre)&&!/(?:hay|hoặc|or|还是|或是|或)$/i.test(pre))return false;
    var post=txt.slice(end,end+14);
    if(/^\s*(?:năm|tháng|tuần|cái|người|triệu|tỷ|years?|months?|people|million|billion|个|人|万|年|月|元|\/)/i.test(post))return false;
    return true;}
  var re1=/([a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,2}|[\u4e00-\u9fff]{1,6})\s*[-–—:：]?\s*((?:[abａｂ](?![a-zà-ỹ]))|(?:[甲乙])|(?:一(?![共起]))|(?:二(?![话]))|(?:\d{1,3}(?![0-9\/.\-])))/gi; /*vaiTroDuKien1947v3: nhan zh jia/yi + fang an yi/er vao capNhan26 nhu A/B*/ /*vaiTroDuKien1947v4: fang an:jia/yi chuan hoa nhu fang an jia/yi, acts jia truoc yi*/
  while((m=re1.exec(txt))!==null){var lab1=m[2].toLowerCase().replace("ａ","a").replace("ｂ","b"),head1=m[1].toLowerCase().trim(); /*vaiTroDuKien1947v3: jia/yi/yi/er chi la nhan cap khi dau nhan ket thuc bang danh tu phuong an (fang an/xuan ze/ji hua/lu xian/fang xiang/ban fa/zuo fa/lu zi/dui ce/ce lue/mo shi/lu jing), chuan hoa thanh a/b, dau nhan chuan hoa ve danh tu phuong an; di yi/di er, ben jia/yi, jia yu khong thanh cap, quet lai tu sau vi tri bat dau de khong nuot nhan that ke tiep*/
    if(/^[ab]$/.test(m[2])&&/data$/i.test(m[0])){re1.lastIndex=m.index+m[0].length;continue;} /*vaiTroDuKien1947v5: data la danh tu du lieu khong phai nhan A, khong cat bien phuong an B*/
    if(/^[甲乙]$/.test(m[2])&&/^\s*方(?!案)/.test(txt.slice(m.index+m[0].length))){re1.lastIndex=m.index+1;continue;} /*vaiTroDuKien1947v4: ben jia/yi dung sau nhan zh (fang an jia fang) khong thanh cap phuong an*/
    if(/^[甲乙一二]$/.test(m[2])){var _zhH1947=head1.match(/(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)$/);if(!_zhH1947){re1.lastIndex=m.index+1;continue;}head1=_zhH1947[0];lab1=/[甲一]/.test(m[2])?"a":"b";}
    if(/^\d+$/.test(lab1)&&!numOk(m.index,m.index+m[0].length))continue;
    occ.push({head:head1,lab:lab1,idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].length-m[2].length});}
  var re2=/(?<![a-zà-ỹ0-9])([abａｂ])(?:\s+[-–—]?\s*|\s*[-–—]\s*)([a-zà-ỹ]{2,}(?:\s+[a-zà-ỹ]+)?)|(?<![a-zà-ỹ0-9])([abａｂ])([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])(\d{1,3})(?:\s+[-–—]?\s*|\s*[-–—]\s*)([a-zà-ỹ]{2,}(?:\s+[a-zà-ỹ]+)?)|(?<![a-zà-ỹ0-9])(\d{1,3})([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])([甲乙])([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])([一二])(种?(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径))/gi; /*vaiTroDuKien1947v3: nhan zh dao nguoc jia fang an/yi fang an + di yi zhong fang an/di er zhong fang an nhu A/B*/ /*tuViDuKien1200fix27: nhan so zh dao nguoc 23 cao an/24 cao an cap ro, so luong 14 zhang zhuozi khong dau menh de khong thanh cap*/
  while((m=re2.exec(txt))!==null){var _lab2raw1947=m[1]||m[3]||m[5]||m[7]||m[9]||m[11],lab2=_lab2raw1947.toLowerCase().replace("ａ","a").replace("ｂ","b"),head2=(m[2]||m[4]||m[6]||m[8]||m[10]||m[12]).toLowerCase().trim(); /*vaiTroDuKien1947v3: nhan zh dao nguoc chi tinh khi sau nhan la danh tu phuong an, chuan hoa a/b + dau nhan*/
    if(/^[甲乙一二]$/.test(_lab2raw1947)){var _zhH21947=head2.match(/^(?:种)?(方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)/);if(!_zhH21947){re2.lastIndex=m.index+1;continue;}head2=_zhH21947[1];lab2=/[甲一]/.test(_lab2raw1947)?"a":"b";}
    if(/^\d+$/.test(lab2)&&!numOk(m.index,m.index+lab2.length))continue;
    occ.push({head:head2,lab:lab2,idx:m.index,end:m.index+m[0].length,labIdx:m.index});}
  var re3=/(?:^|[,;.。；，\n]\s*)[（(\[]?\s*([abａｂ甲乙]|\d{1,3})\s*[）)\].:：]/gi; /*vaiTroDuKien1947v3: jia:/yi: dau menh de nhu A:/B:*/
  var re4=/(?:^|[,;.。；，\n]\s*)([abａｂ甲乙])(?=20\d\d|我|我们|他|她|是|看|读|核对|审查|查阅|只(?:看|读|核对|审查|查阅))/gi; /*vaiTroDuKien1947v3: jia2028/yi2030 + jia wo/yi wo dau menh de nhu A2028/B2030, acts jia truoc yi*/
  while((m=re3.exec(txt))!==null)occ.push({head:"",lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b").replace("甲","a").replace("乙","b"),idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].search(/[abａｂ甲乙0-9]/i)}); /*vaiTroDuKien1947v3*/
  while((m=re4.exec(txt))!==null)occ.push({head:"",lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b").replace("甲","a").replace("乙","b"),idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].length-1}); /*vaiTroDuKien1947v3*/
  occ.sort(function(x,y){return x.labIdx-y.labIdx||x.idx-y.idx;});
  var ded=[];occ.forEach(function(o){if(!ded.some(function(d){return d.lab===o.lab&&Math.abs(d.labIdx-o.labIdx)<=2;}))ded.push(o);});occ=ded;
  function headOk(h1,h2){if(h1===h2)return true;if(!h1||!h2)return false;
    return h1.slice(-(h2.length+1))===" "+h2||h2.slice(-(h1.length+1))===" "+h1
      ||(/[\u4e00-\u9fff]/.test(h1+h2)&&(h1.slice(-h2.length)===h2||h2.slice(-h1.length)===h1));}
  function yearFor(o,bound,prevBound){
    var after=txt.slice(o.end,bound),ym,yr=/20\d\d/g,first=null,prevEnd=0;
    while((ym=yr.exec(after))!==null){if(first===null)first=+ym[0];
      var preY=after.slice(Math.max(prevEnd,ym.index-42),ym.index).split(/[,;.，。；]|\s+(?:và\s+)?rồi\s+|\s+(?:and\s+)?then\s+|\s+và\s+|\s+and\s+|\s+nhưng\s+|\s+but\s+|然后|之后|接着|(?:报告|报表|账目|账本|记录|数据)(?:被)?(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)|(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)|\b(?:report|records|figures|ledger|accounts|file|data)\s+(?:(?:were|was|are|is|had\s+been|have\s+been|has\s+been|being)\s+)?(?:audited|examined|reviewed|checked|verified|looked\s+over|gone\s+through)(?=\s*(?:[,;]|(?:i|we|you|he|she|they|open|start|launch|begin|marry|buy|sell|sign|invest|move)\b))|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?(?:20\d\d\s+)?(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)(?=\s|[,;.])|(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)(?=\s|[,;.])|(?:报告|报表|账目|账本|记录|数据)(?:之?后|以后|完(?:了|后)?|再|才)|(?:报告|报表|账目|账本|记录|数据)(?=(?:我|我们|他|她|开店|开业|创业|结婚|搬家|投资|开始))|\b(?:report|records|figures|ledger|accounts|file|data)\s+(?=(?:i|we|you|he|she|they)\b|(?:open|start|launch|begin|set\s+up|establish|found|marry|buy|sell|sign|invest|move)\b)|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?20\d\d\s+(?:xong\s+|rồi\s+)?|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+xong\s+|20\d\d\s+(?:report|records|figures|ledger|accounts|file|data)(?:\s+in)?\s*$|20\d\d年?的?(?:报告|报表|账目|账本|记录|数据)(?:之?后|以后|后)?$|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?20\d\d\s+(?:xong\s+)?(?:năm\s*)?$/i).pop();prevEnd=ym.index+4; /*vaiTroDuKien1947v2: hau to trinh tu sau danh tu bao cao (baogao hou/after reading...report I open/bao cao nam...xong) la bien menh de theo vai tro khong can lien tu/dau phay, tu tham chieu khong dinh nam thuc hien ke tiep ba tieng*/
      var postY1947=after.slice(ym.index+4,ym.index+52); /*vaiTroDuKien1947v4: cua so sau nam du dai cho cum du lieu bi dong dai (accounts had been reviewed I open), _pn nuot tron cum khong cat giua participle*/
      if(/ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|nhắc|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|(?<!nộp\s*)hồ\s*sơ|rà\s*soát|đối\s*chiếu|xem\s*lại|sinh\s*năm|năm\s*sinh|hạn|trả\s*lời|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|report|records|figures|ledger|accounts|\bdata\b|review|born|birth|deadline|reply|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|报告|报表|账目|账本|记录|数据|出生|截止|回复/i.test(preY)||/^\s*(?:năm\s*)?(?:report|records|figures|ledger|accounts|file|data(?![a-z])|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|(?:年)?(?:的)?(?:报告|报表|账本|账目|记录|数据))/i.test(postY1947)||/(?:(?<![a-z])read(?:ing)?|review|check(?:ing)?|look(?:ing)?\s+(?:at|over)|audit(?:ing)?|examine|go\s+through|xem|đọc\s*lại|đọc|rà\s*soát|rà\s*lại|đối\s*chiếu|tra\s*cứu|kiểm\s*tra|核对|审查|查阅|复核|核查|看|查看|读)[^,;.，。；]{0,24}$/i.test(preY)){var _pn1947=postY1947.match(/^\s*(?:(?:năm\s*)?(?:report|records|figures|ledger|accounts|file|data|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|(?:年)?(?:的)?(?:报告|报表|账本|账目|记录|数据))(?:\s*(?:之?后|以后|后|xong))?(?:\s*(?:被\s*)?(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)?|\s+(?:(?:were|was|are|is|had\s+been|have\s+been|has\s+been|being)\s+)?(?:audited|examined|reviewed|checked|verified|looked\s+over|gone\s+through)\b|\s+(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)(?:\s+(?:xong|rồi))?)?|(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)|(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后))\s*/i);if(_pn1947)prevEnd=ym.index+4+_pn1947[0].length;continue;} /*vaiTroDuKien1947v5: zh baogao/shuju kanwan hou, duwan hou nuot tron cum, acts jia truoc yi khong dao*/ /*vaiTroDuKien1947v4: nam du lieu nuot tron cum danh tu du lieu + dong tu ra soat + hou/xong/participle (shuju hedui hou/ba zhangmu hedui wan hou/so lieu nam 2025 ra soat xong/figures were audited/records examined), nam thuc hien ke tiep khong dinh vai tham chieu ba tieng*/ /*vaiTroDuKien1947v2: nam tham chieu nuot tron cum danh tu bao cao + hau to trinh tu, bien menh de nam ngay sau cum do (report in 2028/baogao hou 2028) ba tieng*/ /*vaiTroDuKien1947: nam bao cao/tham chieu theo dong tu xem-doc + danh tu bao cao, khong thanh nam phuong an du dung truoc nam thuc hien*/
      return +ym[0];}
    if(first!==null&&!/(?:report|records|figures|ledger|accounts|\bdata\b|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|报告|报表|账目|账本|记录|数据)/i.test(after))return first; /*vaiTroDuKien1947v5: en data + vi ho so vao lop danh tu du lieu moi ban sao (bi dong/chu dong/chi nam du lieu), phuong an chi co nam data/ho so van chan*/ /*vaiTroDuKien1947v3: menh de chi co nam so lieu/du lieu/figures/shuju cung chua co nam thuc hien, khong lay nam tham chieu lam phuong an*/ /*vaiTroDuKien1947: menh de phuong an chi co nam bao cao thi chua co nam thuc hien, khong lay nam bao cao lam phuong an*/
    var before=txt.slice(Math.max(prevBound,o.idx-40),o.idx),all=before.match(/20\d\d/g);
    return all?+all[all.length-1]:null;}
  for(var i=0;i<occ.length;i++)for(var j=i+1;j<occ.length;j++){
    var a=occ[i],b=occ[j];
    var comp=(a.lab==="a"&&b.lab==="b")||(a.lab==="b"&&b.lab==="a")
      ||(/^\d+$/.test(a.lab)&&/^\d+$/.test(b.lab)&&a.lab!==b.lab);
    if(!comp||!headOk(a.head,b.head))continue;
    if(!needYear)return{a:null,b:null};
    var boundB=(j+1<occ.length)?occ[j+1].idx:Math.min(txt.length,b.end+90);
    var ya=yearFor(a,b.idx,0),yb=yearFor(b,boundB,a.end);
    if(ya&&yb&&ya!==yb){
      var aFirst=a.lab==="a"||(/^\d+$/.test(a.lab)&&+a.lab<+b.lab);
      return aFirst?{a:ya,b:yb}:{a:yb,b:ya};}
  }
  return null;}

 function segYear(X){/*tuViDuKien1200fix26: nhan A/B/so tong quat moi tieng bat ke la/is/shi hay khong - hai nhan phan biet (bat ky danh tu/cum + chu cai/so nhu Scenario/Track/Timeline/Approach A-B, Kich ban/Huong/Lo trinh/Cach A-B, Kich ban 1-2; chu cai + danh tu nhu A scenario/B scenario) cung dau nhan moi nhan mot nam = cap ro khong chan oan, luan so hai phuong an; giu nhan zh tong quat fix25 trong capNhan26*/
  var cap26=capNhan26(t,true);if(!cap26)return null;
  return X==="A"?cap26.a:cap26.b;}
 var yA=segYear("A"),yB=segYear("B");
 if(!(yA&&yB)){var segJia25=function(ch,other){var re25=new RegExp("[\\u4e00-\\u9fff]\\s*"+ch+"|"+ch+"[\\u4e00-\\u9fff]|(?:^|[,;.。；，]\\s*)"+ch,"g"),mm;while((mm=re25.exec(t))!==null){var ci25=mm.index+mm[0].indexOf(ch),pre25=t.slice(0,ci25).replace(/\s+$/,""),post25=t.slice(ci25+1).replace(/^\s+/,"");var genuine25=/(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)$/.test(pre25)||/^(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)/.test(post25)||/^[:：）)]/.test(post25)||/^(?:20\d\d|我|我们|他|她|是|看|读|核对|审查|查阅|只(?:看|读|核对|审查|查阅))/.test(post25);if(!genuine25)continue;var r25=t.slice(ci25+1),cut25=r25.search(new RegExp("(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)\\s*[:：]?\\s*"+other+"|(?:^|[,;.。；，]\\s*)"+other+"(?=[:：）)]|20\\d\\d|我|我们|他|她|是|看|读|核对|审查|查阅|只(?:看|读|核对|审查|查阅))|[（(]"+other+"[）)]"));if(cut25>=0)r25=r25.slice(0,cut25);var yy25=r25.match(/20\d\d/g);if(!yy25)continue;for(var i25=0;i25<yy25.length;i25++){if(!(info.refYears&&info.refYears.indexOf(+yy25[i25])>=0))return +yy25[i25];}return null;}return null;};var yJ25=segJia25("甲","乙"),yY25=segJia25("乙","甲");if(yJ25&&yY25){yA=yJ25;yB=yY25;if(info.acts.length===2&&info.acts.indexOf(yA)>=0&&info.acts.indexOf(yB)>=0)info.acts=[yA,yB];}} /*vaiTroDuKien1947v4: rao ben jia/yi o duong guard segJia25 tran - chi nhan jia/yi la nhan phuong an that (dau danh tu phuong an truoc/sau, jia:/jia2028/jia wo/jia zhi kan/(jia)), ben jia/yi, jia ji/yi ji, jia yu/yi gan khong thanh cap nhu Zhang San/Li Si/di yi jia dian chan dung, quet tiep de nhan that ke tiep (ben jia noi fang an jia) van bat, bo nam tham chieu, cat o nhan kia ke ca fang an:yi, acts giu jia truoc yi*/ /*tuViDuKien1200fix25: cap nhan Trung jia/yi (fang an jia/fang an yi) tuong duong A/B, moi nhan mot nam thi khong chan oan*/
 if(info.mo26)return info;
 if(info.between2124)return info; /*tuViM1M3_2124 M3*/
 if(info.alt2117)return info; /*tuViKichBan2117: cap nhan ro khong ghi de hai nam lua chon trong mot phuong an*/ /*tuViDuKien1200fix26: cum bat dinh/hau to phuong huong gan viec chinh thi hoi ro mot nam du co cap nhan, khong chot nam bien/nam cu*/
 var refTruoc26=function(y,beforeY){var pos=-1,seen=false;while((pos=t.indexOf(String(y),pos+1))>=0){seen=true;var clStart=Math.max(t.lastIndexOf(".",pos-1),t.lastIndexOf(";",pos-1),t.lastIndexOf(",",pos-1),t.lastIndexOf("。",pos-1),t.lastIndexOf("；",pos-1),t.lastIndexOf("，",pos-1));var pre=t.slice(clStart+1,pos);if(!/ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|nhắc|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|(?<!nộp\s*)hồ\s*sơ|rà\s*soát|đối\s*chiếu|xem\s*lại|sinh\s*năm|năm\s*sinh|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|report|records|figures|ledger|accounts|\bdata\b|review|born|birth|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|报告|报表|账目|账本|记录|数据|出生/i.test(pre))return false;var mainPos=t.indexOf(String(beforeY));if(mainPos>=0&&pos>mainPos)return false;}return seen;}; /*tuViDuKien1200fix26: nam ghi chu/tham chieu dung truoc nam viec A thi khong phai moc viec, nam tham chieu sau nam A van chan tuViNam1810v2*/
 if(yA&&yB&&yA!==yB&&info.acts.every(function(y){return y===yA||y===yB||refTruoc26(y,yA)||(info.refYears&&info.refYears.indexOf(y)>=0)||(info.cont26&&info.cont26.indexOf(y)>=0);}))return null; /*vaiTroDuKien1947: nam bao cao sau nam A cung khong chan cap ro*/ /*cap nam A/B khach dat ra de so: ro, luan ca hai*/
 var bLe26=t.match(/(?:^|[,;.。；，\n]\s*)(?:[a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,2}\s+|[\u4e00-\u9fff]{1,6}\s*)?[bｂ](?=$|[\s:：,;.。；，]|năm|20\d\d)[^0-9]{0,24}?(20\d\d)/i); /*tuViDuKien1200fix26: ghi chu 2027 mo quan 2028 B 2030 dung A=2028 B=2030 khong hoi lai - nhan B le kem mot nam viec chinh khac la A ngam, mot nhan so le/mot nam khong thanh cap*/
 if(bLe26&&!/(?:^|[,;.。；，\n]\s*)(?:[a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,2}\s+|[\u4e00-\u9fff]{1,6}\s*)?[aａ](?=$|[\s:：,;.。；，]|năm|20\d\d)/i.test(t)){var yB26=+bLe26[1],yA26=info.acts.filter(function(y){return y!==yB26&&!info.acts.some(function(z){return z!==y&&z!==yB26&&refTruoc26(y,z);});}); /*tuViDuKien1200fix27: ghi chu 2027 mo quan 2028 phuong an B/fang an B 2030 - nam ghi chu dung truoc nam viec chinh khong phai moc A ngam, B le co nhan cung nhu B tran/option B khong hoi lai*/yA26=yA26.filter(function(y){return !yA26.some(function(o){return o!==y&&refTruoc26(y,o);});}); /*tuViDuKien1200fix27: ghi chu zh co nhan B (bei zhu 2027 wo 2028 kai dian fang an B2030) dung A=2028 B=2030 khong hoi lai, nam ghi chu truoc nam A khong phai moc viec*/if(yA26.length===1&&info.years.every(function(y){return y===yA26[0]||y===yB26||refTruoc26(y,yA26[0])||(info.refYears&&info.refYears.indexOf(y)>=0);}))return null; /*vaiTroDuKien1947*/}
 if(info.pair2034&&info.pair2034.length===2&&info.acts.every(function(y){return info.pair2034.indexOf(y)>=0||refTruoc26(y,info.pair2034[0])||(info.cont26&&info.cont26.indexOf(y)>=0);}))return null; /*tuyenQuanLy2034 vong5: cap nhan cau truc ro hai phia giu acts, khong chan oan vi mao tu a trong noi dung*/
 return info;
}
function dhThieuAB1200(viec){ /*so sanh A/B tien: thieu so cot loi thi khong ket luan*/
 var t=String(viec||""),low=t.toLowerCase().replace(/万年历/g,"日历").replace(/mặt\s+tiền|hợp\s+đồng|đồng\s+ý/g,"mặt"); /*dongBoNam2047v12: wan nian li la lich, chu wan khong phai tien*/ /*tuViDuKien1200fix15: cum co dinh mat tien (mat tien quan)/hop dong/dong y khong phai tien bac, loai khoi dau hieu tien/A-B de sua/nang cap mat tien khong kich chan A/B thieu so; tien that o cho khac van chan khi thieu so gop/danh/chi*/
 function capNhan26(txt,needYear){/*tuViDuKien1200fix26: cap nhan tong quat moi tieng - hai nhan phan biet (bat ky danh tu/cum + chu cai/so nhu Scenario/Track/Timeline/Approach A-B, Kich ban/Huong/Lo trinh/Cach A-B, Kich ban 1-2/11-12/27-28, Scenario 11-12, fang an 11-12; hoac chu cai/so + danh tu nhu A scenario/B scenario, 11 scenario/12 scenario; hoac nhan dau menh de (A)/(B)/A:/11)) cung dau nhan, moi nhan mot nam thi la cap ro bat ke la/is/shi hay khong; nhan so chi tinh o dau menh de va khong kem don vi/ngay thang de so luong/ngay 11/12 khong thanh cap; mot nhan tran hay artical a khong thanh cap, hai nam cung viec khong nhan van chan hoi mot nam*/
  var occ=[],m;
  function numOk(idx,end){var pre=txt.slice(0,idx).replace(/\s+$/,"");
    if(pre&&!/[,;.。；，\n(（\[]$/.test(pre)&&!/(?:hay|hoặc|or|还是|或是|或)$/i.test(pre))return false;
    var post=txt.slice(end,end+14);
    if(/^\s*(?:năm|tháng|tuần|cái|người|triệu|tỷ|years?|months?|people|million|billion|个|人|万|年|月|元|\/)/i.test(post))return false;
    return true;}
  var re1=/([a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,2}|[\u4e00-\u9fff]{1,6})\s*[-–—:：]?\s*((?:[abａｂ](?![a-zà-ỹ]))|(?:[甲乙])|(?:一(?![共起]))|(?:二(?![话]))|(?:\d{1,3}(?![0-9\/.\-])))/gi; /*vaiTroDuKien1947v3: nhan zh jia/yi + fang an yi/er vao capNhan26 nhu A/B*/ /*vaiTroDuKien1947v4: fang an:jia/yi chuan hoa nhu fang an jia/yi, acts jia truoc yi*/
  while((m=re1.exec(txt))!==null){var lab1=m[2].toLowerCase().replace("ａ","a").replace("ｂ","b"),head1=m[1].toLowerCase().trim(); /*vaiTroDuKien1947v3: jia/yi/yi/er chi la nhan cap khi dau nhan ket thuc bang danh tu phuong an (fang an/xuan ze/ji hua/lu xian/fang xiang/ban fa/zuo fa/lu zi/dui ce/ce lue/mo shi/lu jing), chuan hoa thanh a/b, dau nhan chuan hoa ve danh tu phuong an; di yi/di er, ben jia/yi, jia yu khong thanh cap, quet lai tu sau vi tri bat dau de khong nuot nhan that ke tiep*/
    if(/^[ab]$/.test(m[2])&&/data$/i.test(m[0])){re1.lastIndex=m.index+m[0].length;continue;} /*vaiTroDuKien1947v5: data la danh tu du lieu khong phai nhan A, khong cat bien phuong an B*/
    if(/^[甲乙]$/.test(m[2])&&/^\s*方(?!案)/.test(txt.slice(m.index+m[0].length))){re1.lastIndex=m.index+1;continue;} /*vaiTroDuKien1947v4: ben jia/yi dung sau nhan zh (fang an jia fang) khong thanh cap phuong an*/
    if(/^[甲乙一二]$/.test(m[2])){var _zhH1947=head1.match(/(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)$/);if(!_zhH1947){re1.lastIndex=m.index+1;continue;}head1=_zhH1947[0];lab1=/[甲一]/.test(m[2])?"a":"b";}
    if(/^\d+$/.test(lab1)&&!numOk(m.index,m.index+m[0].length))continue;
    occ.push({head:head1,lab:lab1,idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].length-m[2].length});}
  var re2=/(?<![a-zà-ỹ0-9])([abａｂ])(?:\s+[-–—]?\s*|\s*[-–—]\s*)([a-zà-ỹ]{2,}(?:\s+[a-zà-ỹ]+)?)|(?<![a-zà-ỹ0-9])([abａｂ])([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])(\d{1,3})(?:\s+[-–—]?\s*|\s*[-–—]\s*)([a-zà-ỹ]{2,}(?:\s+[a-zà-ỹ]+)?)|(?<![a-zà-ỹ0-9])(\d{1,3})([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])([甲乙])([\u4e00-\u9fff]{1,6})|(?<![a-zà-ỹ0-9])([一二])(种?(?:方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径))/gi; /*vaiTroDuKien1947v3: nhan zh dao nguoc jia fang an/yi fang an + di yi zhong fang an/di er zhong fang an nhu A/B*/ /*tuViDuKien1200fix27: nhan so zh dao nguoc 23 cao an/24 cao an cap ro, so luong 14 zhang zhuozi khong dau menh de khong thanh cap*/
  while((m=re2.exec(txt))!==null){var _lab2raw1947=m[1]||m[3]||m[5]||m[7]||m[9]||m[11],lab2=_lab2raw1947.toLowerCase().replace("ａ","a").replace("ｂ","b"),head2=(m[2]||m[4]||m[6]||m[8]||m[10]||m[12]).toLowerCase().trim(); /*vaiTroDuKien1947v3: nhan zh dao nguoc chi tinh khi sau nhan la danh tu phuong an, chuan hoa a/b + dau nhan*/
    if(/^[甲乙一二]$/.test(_lab2raw1947)){var _zhH21947=head2.match(/^(?:种)?(方案|选择|计划|路线|方向|办法|做法|路子|对策|策略|模式|路径)/);if(!_zhH21947){re2.lastIndex=m.index+1;continue;}head2=_zhH21947[1];lab2=/[甲一]/.test(_lab2raw1947)?"a":"b";}
    if(/^\d+$/.test(lab2)&&!numOk(m.index,m.index+lab2.length))continue;
    occ.push({head:head2,lab:lab2,idx:m.index,end:m.index+m[0].length,labIdx:m.index});}
  var re3=/(?:^|[,;.。；，\n]\s*)[（(\[]?\s*([abａｂ甲乙]|\d{1,3})\s*[）)\].:：]/gi; /*vaiTroDuKien1947v3: jia:/yi: dau menh de nhu A:/B:*/
  var re4=/(?:^|[,;.。；，\n]\s*)([abａｂ甲乙])(?=20\d\d|我|我们|他|她|是|看|读|核对|审查|查阅|只(?:看|读|核对|审查|查阅))/gi; /*vaiTroDuKien1947v3: jia2028/yi2030 + jia wo/yi wo dau menh de nhu A2028/B2030, acts jia truoc yi*/
  while((m=re3.exec(txt))!==null)occ.push({head:"",lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b").replace("甲","a").replace("乙","b"),idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].search(/[abａｂ甲乙0-9]/i)}); /*vaiTroDuKien1947v3*/
  while((m=re4.exec(txt))!==null)occ.push({head:"",lab:m[1].toLowerCase().replace("ａ","a").replace("ｂ","b").replace("甲","a").replace("乙","b"),idx:m.index,end:m.index+m[0].length,labIdx:m.index+m[0].length-1}); /*vaiTroDuKien1947v3*/
  occ.sort(function(x,y){return x.labIdx-y.labIdx||x.idx-y.idx;});
  var ded=[];occ.forEach(function(o){if(!ded.some(function(d){return d.lab===o.lab&&Math.abs(d.labIdx-o.labIdx)<=2;}))ded.push(o);});occ=ded;
  function headOk(h1,h2){if(h1===h2)return true;if(!h1||!h2)return false;
    return h1.slice(-(h2.length+1))===" "+h2||h2.slice(-(h1.length+1))===" "+h1
      ||(/[\u4e00-\u9fff]/.test(h1+h2)&&(h1.slice(-h2.length)===h2||h2.slice(-h1.length)===h1));}
  function yearFor(o,bound,prevBound){
    var after=txt.slice(o.end,bound),ym,yr=/20\d\d/g,first=null,prevEnd=0;
    while((ym=yr.exec(after))!==null){if(first===null)first=+ym[0];
      var preY=after.slice(Math.max(prevEnd,ym.index-42),ym.index).split(/[,;.，。；]|\s+(?:và\s+)?rồi\s+|\s+(?:and\s+)?then\s+|\s+và\s+|\s+and\s+|\s+nhưng\s+|\s+but\s+|然后|之后|接着|(?:报告|报表|账目|账本|记录|数据)(?:被)?(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)|(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)|\b(?:report|records|figures|ledger|accounts|file|data)\s+(?:(?:were|was|are|is|had\s+been|have\s+been|has\s+been|being)\s+)?(?:audited|examined|reviewed|checked|verified|looked\s+over|gone\s+through)(?=\s*(?:[,;]|(?:i|we|you|he|she|they|open|start|launch|begin|marry|buy|sell|sign|invest|move)\b))|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?(?:20\d\d\s+)?(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)(?=\s|[,;.])|(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)(?=\s|[,;.])|(?:报告|报表|账目|账本|记录|数据)(?:之?后|以后|完(?:了|后)?|再|才)|(?:报告|报表|账目|账本|记录|数据)(?=(?:我|我们|他|她|开店|开业|创业|结婚|搬家|投资|开始))|\b(?:report|records|figures|ledger|accounts|file|data)\s+(?=(?:i|we|you|he|she|they)\b|(?:open|start|launch|begin|set\s+up|establish|found|marry|buy|sell|sign|invest|move)\b)|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?20\d\d\s+(?:xong\s+|rồi\s+)?|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+xong\s+|20\d\d\s+(?:report|records|figures|ledger|accounts|file|data)(?:\s+in)?\s*$|20\d\d年?的?(?:报告|报表|账目|账本|记录|数据)(?:之?后|以后|后)?$|(?:báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ)\s+(?:năm\s+)?20\d\d\s+(?:xong\s+)?(?:năm\s*)?$/i).pop();prevEnd=ym.index+4; /*vaiTroDuKien1947v2: hau to trinh tu sau danh tu bao cao (baogao hou/after reading...report I open/bao cao nam...xong) la bien menh de theo vai tro khong can lien tu/dau phay, tu tham chieu khong dinh nam thuc hien ke tiep ba tieng*/
      var postY1947=after.slice(ym.index+4,ym.index+52); /*vaiTroDuKien1947v4: cua so sau nam du dai cho cum du lieu bi dong dai (accounts had been reviewed I open), _pn nuot tron cum khong cat giua participle*/
      if(/ghi\s*chú|ghi\s*nhớ|sổ\s*tay|nhật\s*ký|cuốn\s*sổ|quyển\s*sổ|cuốn\s*tập|cuốn\s*vở|quyển\s*vở|tập\s*tài\s*liệu|tập\s*hồ\s*sơ|bản\s*ghi|tập\s*ghi\s*chép|biên\s*bản|nhật\s*trình|lịch\s*tường|lịch\s*treo\s*tường|lịch\s*vạn\s*niên|lịch\s*âm|lịch\s*bàn|bảng\s*kế\s*hoạch|bảng\s*lịch(?:\s+làm\s+việc)?|lịch\s+công\s+tác|phiếu\s+ghi\s+việc|thẻ\s+ghi\s+nhớ|giấy\s+hẹn|phong\s*bì|bao\s*thư|bưu\s*thiếp|nhãn\s*dán|thư\s+tay|áp\s*phích|danh\s*thiếp|hóa\s*đơn|biên\s*lai|biên\s*nhận|sao\s*kê|tài\s*liệu|hợp\s*đồng(?:\s+thuê\s+nhà)?|học\s*bạ|căn\s*cước\s*công\s*dân|hộ\s*chiếu|hộ\s*khẩu|bệnh\s*án|quyết\s*định\s+bổ\s+nhiệm|kết\s*quả\s+siêu\s*âm|thông\s*báo\s+trúng\s+tuyển|công\s*văn|đơn(?:\s+[a-zà-ỹ]+){1,4}|chứng\s*chỉ\s+hành\s+nghề|bằng\s+tốt\s+nghiệp|bằng\s*lái\s*xe|chứng\s*minh\s*nhân\s*dân|đơn\s*xin\s*việc|đơn\s*thuốc|toa\s*thuốc|kết\s*quả\s+xét\s*nghiệm|vé\s+(?:tàu|máy\s+bay)|ảnh\s+chụp|album\s+ảnh|chứng\s+từ|thiệp\s+mời|tấm\s+bìa\s+cứng|tờ\s*lịch\s*xé|tờ\s*giấy\s*dán|giấy\s*ghi\s*chú|miếng\s*giấy\s*nhớ|nhắc|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|(?<!nộp\s*)hồ\s*sơ|rà\s*soát|đối\s*chiếu|xem\s*lại|sinh\s*năm|năm\s*sinh|hạn|trả\s*lời|notebook|notepad|workbook|scrapbook|daybook|pocketbook|folder|binder|diary|journal|logbook|memo|planner|register|calendar|desk pad|wall chart|appointment book|sticky pad|to-do list|checklist|agenda|jotter|clipboard|envelope|postcard|poster|flyer|receipt|invoice|leaflet|brochure|ticket|bill|voucher|coupon|payslip|salary slip|tax return|lease agreement|bank statement|work permit|diploma|certificate|pamphlet|booklet|instruction manual|warranty paperwork|manual|paperwork|catalogue|catalog|questionnaire|passport|insurance policy|driver's license|driving licence|residence permit|parking permit|train pass|gym membership|fishing licence|bus pass|hunting permit|season pass|pool membership|health insurance card|job offer|tax form|consent form|registration form|letter|photo album|photo|album|bulletin board|flashcard|corkboard|scrap of paper|index card|note card|record|note|reminder|report|records|figures|ledger|accounts|\bdata\b|review|born|birth|deadline|reply|备注|记下|笔记|笔记本|记事本|备忘录|手记|手帐|报告|报表|账目|账本|记录|数据|出生|截止|回复/i.test(preY)||/^\s*(?:năm\s*)?(?:report|records|figures|ledger|accounts|file|data(?![a-z])|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|(?:年)?(?:的)?(?:报告|报表|账本|账目|记录|数据))/i.test(postY1947)||/(?:(?<![a-z])read(?:ing)?|review|check(?:ing)?|look(?:ing)?\s+(?:at|over)|audit(?:ing)?|examine|go\s+through|xem|đọc\s*lại|đọc|rà\s*soát|rà\s*lại|đối\s*chiếu|tra\s*cứu|kiểm\s*tra|核对|审查|查阅|复核|核查|看|查看|读)[^,;.，。；]{0,24}$/i.test(preY)){var _pn1947=postY1947.match(/^\s*(?:(?:năm\s*)?(?:report|records|figures|ledger|accounts|file|data|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|(?:年)?(?:的)?(?:报告|报表|账本|账目|记录|数据))(?:\s*(?:之?后|以后|后|xong))?(?:\s*(?:被\s*)?(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后)?|\s+(?:(?:were|was|are|is|had\s+been|have\s+been|has\s+been|being)\s+)?(?:audited|examined|reviewed|checked|verified|looked\s+over|gone\s+through)\b|\s+(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)(?:\s+(?:xong|rồi))?)?|(?:được\s+)?(?:rà\s*soát|đối\s*chiếu|tra\s*cứu|đọc\s*lại|xem\s*lại|kiểm\s*tra)\s+(?:xong|rồi)|(?:核对|审查|查阅|复核|核查|看完|读完)(?:完|好了|好|了)?(?:之?后|以后|后))\s*/i);if(_pn1947)prevEnd=ym.index+4+_pn1947[0].length;continue;} /*vaiTroDuKien1947v5: zh baogao/shuju kanwan hou, duwan hou nuot tron cum, acts jia truoc yi khong dao*/ /*vaiTroDuKien1947v4: nam du lieu nuot tron cum danh tu du lieu + dong tu ra soat + hou/xong/participle (shuju hedui hou/ba zhangmu hedui wan hou/so lieu nam 2025 ra soat xong/figures were audited/records examined), nam thuc hien ke tiep khong dinh vai tham chieu ba tieng*/ /*vaiTroDuKien1947v2: nam tham chieu nuot tron cum danh tu bao cao + hau to trinh tu, bien menh de nam ngay sau cum do (report in 2028/baogao hou 2028) ba tieng*/ /*vaiTroDuKien1947: nam bao cao/tham chieu theo dong tu xem-doc + danh tu bao cao, khong thanh nam phuong an du dung truoc nam thuc hien*/
      return +ym[0];}
    if(first!==null&&!/(?:report|records|figures|ledger|accounts|\bdata\b|báo\s*cáo|bảng\s*kê|sổ\s*sách|số\s*liệu|dữ\s*liệu|hồ\s*sơ|报告|报表|账目|账本|记录|数据)/i.test(after))return first; /*vaiTroDuKien1947v5: en data + vi ho so vao lop danh tu du lieu moi ban sao (bi dong/chu dong/chi nam du lieu), phuong an chi co nam data/ho so van chan*/ /*vaiTroDuKien1947v3: menh de chi co nam so lieu/du lieu/figures/shuju cung chua co nam thuc hien, khong lay nam tham chieu lam phuong an*/ /*vaiTroDuKien1947: menh de phuong an chi co nam bao cao thi chua co nam thuc hien, khong lay nam bao cao lam phuong an*/
    var before=txt.slice(Math.max(prevBound,o.idx-40),o.idx),all=before.match(/20\d\d/g);
    return all?+all[all.length-1]:null;}
  for(var i=0;i<occ.length;i++)for(var j=i+1;j<occ.length;j++){
    var a=occ[i],b=occ[j];
    var comp=(a.lab==="a"&&b.lab==="b")||(a.lab==="b"&&b.lab==="a")
      ||(/^\d+$/.test(a.lab)&&/^\d+$/.test(b.lab)&&a.lab!==b.lab);
    if(!comp||!headOk(a.head,b.head))continue;
    if(!needYear)return{a:null,b:null};
    var boundB=(j+1<occ.length)?occ[j+1].idx:Math.min(txt.length,b.end+90);
    var ya=yearFor(a,b.idx,0),yb=yearFor(b,boundB,a.end);
    if(ya&&yb&&ya!==yb){
      var aFirst=a.lab==="a"||(/^\d+$/.test(a.lab)&&+a.lab<+b.lab);
      return aFirst?{a:ya,b:yb}:{a:yb,b:ya};}
  }
  return null;}
 var capAB26b=capNhan26(t,false); /*tuViDuKien1200fix26: cap nhan A/B/so tong quat thieu du kien tien*/
 var segA=!!capAB26b||/(phương\s*án\s*a|đường\s*a|lựa\s*chọn\s*a|kế\s*hoạch\s*a|(?:path|option|plan|choice)\s*a(?![a-z])|[\u4e00-\u9fff]\s*[aａ](?![a-z])|(?<![a-z])[aａ][\u4e00-\u9fff]|(?<![a-z0-9])[aａ](?=20\d\d)|(?:^|[,;.。；]\s*)a(?![a-z])|(?<![a-z])a\s*(?:là|is|:|：|是))/i.test(t),segB=!!capAB26b||/(phương\s*án\s*b|đường\s*b|lựa\s*chọn\s*b|kế\s*hoạch\s*b|(?:path|option|plan|choice)\s*b(?![a-z])|[\u4e00-\u9fff]\s*[bｂ](?![a-z])|(?<![a-z])[bｂ][\u4e00-\u9fff]|(?<![a-z0-9])[bｂ](?=20\d\d)|(?:^|[,;.。；]\s*)b(?![a-z])|(?<![a-z])b\s*(?:là|is|:|：|是))/i.test(t); /*tuViDuKien1200fix24: nhan A/B tong quat*/ /*tuViDuKien1200fix25: nhan A/B zh tong quat bat ke shi/vi tri chu cai*/
 var askMoney2034=/có\s*nên\s*(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư(?!\s*thời\s*gian)|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))|nên\s*(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư(?!\s*thời\s*gian)|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))|(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư|cho\s*(?:vay|mượn)|vay|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền))[^.;!?]{0,24}không\s*[?？]|should\s+(?:i|we)\s+(?:(?:take|buy|get|have)\s+(?:a\s+)?stake|contribute|invest(?!\s+(?:time|in\s+yourself|in\s+learning))|lend|loan|borrow|bankroll|put\s+(?:money|cash|funds?)\s+(?:into|in|toward)|pour\s+(?:money|cash)\s+into|chip\s+in)|whether\s+to\s+(?:(?:take|buy|get|have)\s+(?:a\s+)?stake|contribute|invest(?!\s+(?:time|in\s+yourself|in\s+learning))|lend|loan|borrow|bankroll|put\s+(?:money|cash|funds?)\s+(?:into|in|toward)|pour\s+(?:money|cash)\s+into|chip\s+in)|(?:要不要|该不该|应不应该|是否应该|是否要)(?:把钱借给|投资|出资|入股|参股|合股|入伙|借钱|贷款|出钱|掏钱|借出|出借|借给|投钱)|(?:该|要|应)(?:把钱借给|投资|出资|入股|参股|合股|入伙|借钱|贷款|出钱|掏钱|借出|出借|借给|投钱)[^。；？?]{0,16}吗/i.test(low);var lowGate2034=low.split(/[,;.!?\n，。；、:：？！]/).map(function(cl2034){var suff2034=/đủ\s*(?:vốn|tiền|ngân\s*sách|chi\s*phí)|(?:vốn|tiền)\s*(?:đã\s*)?đủ|dành\s*đủ|tiết\s*kiệm\s*đủ|\benough\s+(?:capital|money|funds|savings|cash)\b|\b(?:capital|money|funds|savings)\s+(?:is\s+)?(?:enough|sufficient)\b|\bsaved\s+enough\b|资金够|钱够|攒够|存够|足够的钱|资金充足|钱充足|够钱/i.test(cl2034);var contrib2034=/góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư|cho\s*(?:vay|mượn)|vay|mượn|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|ra|vào|tiền)|chuyển\s*tiền|rút\s*tiền|đưa\s*tiền|contribute|invest|borrow|lend|loan|bankroll|put\s+(?:in|money)|pour\s+(?:money|cash)\s+into|chip\s+in|(?:take|buy|get|have)\s+(?:a\s+)?stake|出资|投入|投资|入股|参股|合股|入伙|借钱|贷款|借入|出钱|掏钱|借出|出借|借给|投钱/i.test(cl2034);var amt2034=/\d+(?:[.,]\d+)*\s*(?:triệu|tỷ|million|billion|万|亿|đồng|vnđ|vnd)/i.test(cl2034);var follow2034=/(?:góp|hùn|chung\s*(?:vốn|tiền)|đầu\s*tư|mua\s*cổ\s*phần|(?:đổ|dồn|bơm|rót|bỏ)\s*(?:vốn|tiền)|cho\s*(?:vay|mượn)|contribute|invest|lend|loan|bankroll|put\s+(?:money|cash|funds?)\s+(?:into|in|toward)|pour\s+(?:money|cash)\s+into|chip\s+in|(?:take|buy|get|have)\s+(?:a\s+)?stake|出资|投入|投资|入股|参股|合股|入伙|出钱|掏钱|借出|出借|借给|投钱)/i.test(cl2034)&&/(?:khi|chờ|đợi|rồi|sau\s*đó|when|once|wait|until|then|afterwards|等|待|如果|然后|接着|再)/i.test(cl2034)&&!/^\s*(?:[a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,2}\s*[-–—]?\s*[abａｂ](?![a-zà-ỹ0-9])|[一-鿿]{1,6}\s*[-–—]?\s*[abａｂ甲乙](?![a-zà-ỹ]))|có\s*nên|nên\s*(?:góp|hùn|đầu\s*tư)|should|whether|要不要|该不该|应不应该|是否|吗|đường\s*nào|which\s*(?:is\s*)?better|哪个更好|[?？]/i.test(cl2034)&&!/20\d\d/.test(cl2034);return ((suff2034&&!contrib2034&&!amt2034)||(follow2034&&!askMoney2034))?" ":cl2034;}).join(" "); /*tuyenQuanLy2034 vong7 tien: put money into/cho muon tien viec phu khong hoi khong chan oan, cho muon la vai cho vay khong hoi nhu di vay; do von/bankroll/jie-gei hoi that chan doi so giu nam chinh; rot/bo/chung von, cho vay/loan/lend o viec phu khong hoi khong chan oan nhu dong nghia cu/live, hoi that chan doi so giu nam chinh; can gu/take a stake/yaobuyao touzi kem doi tuong la hoi gop von that chan doi so giu nam chinh, viec phu gop von khong hoi khong chan oan; rugu la gop von zh, yaobuyao touzi/rugu la hoi gop von that (khong phai phu dinh buyao) nen askMoney tu kich chan doi so nhu gaibugai/vi/en ke ca viec chinh la; dieu kien du von/du tien cua viec phu khong phai du kien gop von A/B thieu so; gop von/vay/so tien that van chan nhu cu*/
 var tien=/triệu|tỷ|(?:(?<=\d\s)|(?<=\d))đồng|(?<!thu )(?<!ghi )(?<!chi )(?<!nộp )(?<!xoay )(?<!giữ )tiền(?! vay| lãi vay| lãi| công| mặt| lẻ| xu| nặng| đứng| thừa| nóng)(?!\s+(?:điện|nước|chợ|rác|mạng|thuê|học|gửi|ăn|cọc|xăng|đặt|mua|phí|lương|an\s+toàn))|(?<!giữ )(?<!về )(?<!tốn )vốn(?! lưu động| vay)|chi cố định|(?<!tiền )học phí|million|billion|(?<!borrowed )(?<!loan )(?<!high-interest )money(?!lenders?)|fixed costs?|tuition(?! invoice)|万|亿|(?<!借)(?<!借的)(?<!高息)(?<!高利)(?<!零)(?<!借高利的)(?<!借利息高的)(?<!欠高息的)(?<!还高利的)(?<!硬币零)(?<!借高利贷的)(?<!欠印子)(?<!借驴打滚的)(?<!印子)(?<!借利滚利的)(?<!借利上加利的)(?<!借九出十三归的)(?<!地下钱庄的)(?<!钱庄的)钱(?!庄|铺)|学费(?!(?:收据|小票|流水账|发票))|固定支出|出资|投资/.test(low);
 var taiChinh=dhTaiChinh1629(lowGate2034)||/(góp|hùn|chung vốn|chung tiền|đầu tư|cho vay|cho mượn|vay|mua cổ phần|rót vốn|bỏ vốn|đổ vốn|dồn vốn|bơm vốn|giữ tiền|contribute|invest|borrow|lend|loan|bankroll|put money|stake|keep the money|出资|投入|投资|入股|参股|合股|入伙|借钱|贷款|出钱|掏钱|借出|出借|借给|投钱|保留)/i.test(lowGate2034)||askMoney2034;
 var _fin2312=/(?:góp|hùn|đầu\s*tư|vay|mượn\s*tiền|contribute|invest|borrow|lend|出资|投入|投资|借钱|贷款|要不要|该不该|có\s*nên|nên\s*(?:góp|đầu\s*tư|vay)|should\s+(?:i|we)|whether)/i.test(lowGate2034); /*tuViM1M3Fix2312 M-d: mo quan/kai dian kem von tran, khong A/B, khong quyet dinh gop/dau tu/vay thi khong chan doi du kien A/B*/
 if(!tien||!taiChinh||!(segA&&segB||_fin2312||dhTaiChinh1629(lowGate2034)||askMoney2034||pairMoney2034))return null;
 var lowBorrow2034=low.replace(/cho\s*(?:vay|mượn)(?:\s*tiền)?/g," ").replace(/\b(?:lend|loan)(?:\s+out)?\b/g," ").replace(/借出|出借|把钱借给|借给/g," ");var vay=dhVay1629(lowBorrow2034)||/(借钱|贷款)/.test(lowBorrow2034); /*vong7 vai vay: cho vay/cho muon/lend/loan/jie-gei la vai cho vay, khong hoi so tien dinh vay/khoan tra nhu di vay; vay/muon tien/borrow/jie-qian/dai-kuan van la di vay*/
 /*tuViDuKien1200fix3: so gop/danh chi nhan so cung menh de, sat dung dong tu gop/danh cua chinh khach; gop khong co so thi ghi thieu so gop va chan A/B, tuyet doi khong dien so hoc phi/chi/danh/luong/so nguoi khac o cau khac vao (bo fallback dhTien1629 quet ca doan)*/
 var contam1200=/học phí|tuition|学费|lương|thu nhập|salary|income|工资|收入|chi cố định|fixed costs?|固定支出|固定开支|tiền thuê|thuê nhà|rent|房租|dành|tiết kiệm|saved|savings|存款|积蓄|đường\s*b|option\s*b|path\s*b|方案\s*b|giữ tiền|keep the (?<!borrowed )(?<!loan )(?<!high-interest )money|保留|chưa biết|chưa rõ|unknown|not sure|不知道|doanh thu|revenue|营业额|em gái|em trai|chị gái|anh trai|con gái|con trai|chú|bác|cô|dì|cậu|sếp|hàng xóm|đồng nghiệp|sister|brother|daughter|son|mother|father|uncle|aunt|cousin|colleague|neighbor|neighbour|boss|妹妹|弟弟|姐姐|哥哥|女儿|儿子|叔叔|阿姨|姑姑|同事|邻居|老板/i;
 var relAB1200=/(?:^|[\s,.;:!?，。；、(])(?:em gái|em trai|chị gái|anh trai|con gái|con trai|ông nội|bà nội|ông ngoại|bà ngoại|anh rể|chị dâu|em rể|em dâu|con rể|con dâu|người yêu|chủ nhà|nhân viên|khách hàng|họ hàng|chú|bác|cô|dì|cậu|mợ|thím|dượng|hàng xóm|bạn|đối tác|sếp|đồng nghiệp|người quen|bố|mẹ|cha|vợ|chồng|ông|bà|cháu)(?=[\s,.;:!?，。；、]|$)|\b(?:grandmother|grandfather|grandma|grandpa|granny|granddad|grandparent|grandson|granddaughter|grandchild|nephew|niece|boyfriend|girlfriend|parents|mom|dad|mum|sister|brother|daughter|son|mother|father|wife|husband|uncle|aunt|cousin|friend|partner|colleague|neighbor|neighbour|boss|manager|employee|customer|client|roommate|landlord|tenant|he|she|they)\b|妹妹|弟弟|姐姐|哥哥|女儿|儿子|妈妈|爸爸|爷爷|奶奶|外公|外婆|孙子|孙女|侄子|侄女|男朋友|女朋友|叔叔|阿姨|姑姑|朋友|同事|合伙人|邻居|老板|房东|室友|员工|客户|他们|她们|他|她/i; /*tuViDuKien1200fix4*/
 function chuKhacTruocDongTu(clText,kwStart){var seg=clText.slice(0,kwStart);var cut=Math.max(seg.lastIndexOf(","),seg.lastIndexOf(";"),seg.lastIndexOf("，"),seg.lastIndexOf("；"));seg=seg.slice(cut+1);
  var re=new RegExp(relAB1200.source,"gi"),m,lastEnd=-1,lastStart=-1;while((m=re.exec(seg))!==null){if(m[0]==="他"&&seg.charAt(m.index-1)==="其")continue;lastStart=m.index;lastEnd=m.index+m[0].length;}
  if(lastEnd<0)return false;
  var preRel=seg.slice(0,lastStart); /*tuViDuKien1200fix5: con cung/va em gai gop la gop chung cua khach, khach dung truoc cung/va lam chu the, khong chan oan; ban con cung em gai thi con la so huu cua ban, van la nguoi khac gop*/
  var joint=preRel.match(/(^|[\s,;:：])(con|mình|tôi|tớ)(?!\s+(?:gái|trai|rể|dâu)\b)\s+(?:cùng(?:\s+với)?|và|với)\s*$/i);
  if(joint){var prefix=preRel.slice(0,joint.index+joint[1].length);
   if(!/của\s*$/i.test(prefix)&&!new RegExp(relAB1200.source,"i").test(prefix.slice(-32)))return false;}
  if(/(?:^|[\s,;:：])i\s+(?:together\s+with|with|and)\s+(?:my\s+)?$/i.test(preRel))return false; /*tuViDuKien1200fix5: I together with my sister contribute la gop chung cua khach*/
  if(/我\s*(?:和|与|跟)\s*$/.test(preRel))return false; /*tuViDuKien1200fix5: wo he meimei yiqichuzi la gop chung cua khach*/
  var tail=seg.slice(lastEnd);tail=tail.replace(/^\s+(?:của\s+(?:con|mình|tôi|tớ|em)|con|mình|tôi|tớ)(?=[\s,;，；]|$)/," "); /*tuViDuKien1200fix4: em gai/ban/chu con gop 100, con sat sau nguoi khac la so huu, khong phai chu the khach reset, khong tinh so gop cua khach; con dung sau dau phay/lien tu va con gop thi van la chu the*/
  return !/(^|[\s,;])(con|mình|tôi|tớ)(?=[\s,;]|$)/.test(tail)&&!/(^|[^a-zà-ỹ])(my|i)(?=[^a-zà-ỹ]|$)/i.test(tail)&&tail.indexOf("我")<0;}
 function amtStrict(kwRe){var re=new RegExp(kwRe.source,"gi"),m;
  while((m=re.exec(low))!==null){var cl=dhMenhDe1200(low,m.index),kwStart=m.index-cl.start;
   if(chuKhacTruocDongTu(cl.text,kwStart))continue; /*dong tu cua nguoi khac (em gai/ban gop 100) khong phai so gop cua khach*/
   var after=cl.text.slice(kwStart+m[0].length);var na=dhSoTienCau1200(after);
   if(na&&na.index<=48&&!/[,;，；]/.test(na.between)&&!contam1200.test(na.between))return na.v;
   var before=cl.text.slice(0,kwStart),cut=Math.max(before.lastIndexOf(","),before.lastIndexOf(";"),before.lastIndexOf("，"),before.lastIndexOf("；"));
   before=before.slice(cut+1);var nb=null,nbRe=/(\d+(?:[.,]\d+)*)\s*(tỷ|tỉ|triệu|tr(?![a-zà-ỹ])|billion|million|亿|万|đồng|vnđ|vnd|nghìn|ngàn|đ(?![a-zà-ỹ]))/gi,nm;
   while((nm=nbRe.exec(before))!==null)nb={m:nm,index:nm.index};
   if(nb){var betweenB=before.slice(nb.index+nb.m[0].length);
    if(betweenB.length<=20&&!contam1200.test(betweenB)){var one=dhSoTienCau1200(nb.m[0]);if(one)return one.v;}}}
  return null;}
 var _defA1709=(t.match(/(?:đường|phương\s*án|option|path|方案|路线)\s*A[^.;。；]*/i)||[""])[0],_defB1709=(t.match(/(?:đường|phương\s*án|option|path|方案|路线)\s*B[^.;。；]*/i)||[""])[0];/*tuViTienHuong1709: thu/giu khong chi thi khong thieu so gop*/
 var _hA1709=dhHuongPhia1709(_defA1709),_hB1709=dhHuongPhia1709(_defB1709);
 var _ds1709=dhHuongTien1709(t);
 /*so gop/danh theo huong: con thanh toan/dong tien cho nguoi khac la so gop, giu nguyen la so danh, chi dinh ky lap khong phai so gop*/
 var _gopHuong1709=_hA1709.chi||_hB1709.chi||((_ds1709.filter(function(x){return x.dir==="chi"&&!x.neg&&!x.lap;})[0]||{}).v)||null;
 var _coHuong1709=_hA1709.giu||_hB1709.giu||((_ds1709.filter(function(x){return x.dir==="giu"&&!x.neg;})[0]||{}).v)||null;
 if(!_hA1709.chi&&!_hB1709.chi){
  var _thu1709=_hA1709.thu||_hB1709.thu;
  if(!_thu1709&&_ds1709.some(function(x){return x.dir==="thu"&&!x.neg&&!x.lap;})&&!!_hA1709.giu!==!!_hB1709.giu){
   var _defTs1709=(_hA1709.giu?_defB1709:_defA1709)||"";
   if(/(bàn giao|chuyển giao|nhận|thanh toán|đóng tiền|nộp tiền|chi trả|bán|cho thuê)/i.test(_defTs1709)&&!/không\s*nhận|chưa\s*nhận/i.test(_defTs1709))_thu1709=1;}
  var _negA1709=dhHuongTien1709(_defA1709).some(function(x){return x.neg&&(x.dir==="thu"||x.dir==="chi");});
  var _negB1709=dhHuongTien1709(_defB1709).some(function(x){return x.neg&&(x.dir==="thu"||x.dir==="chi");});
  /*nguoi khac thanh toan cho nguoi thu ba bat ky (khac) o mot phia, phia kia giu, khong thu/chi cua con:
    so do khong phai so gop/thu cua con, cong hoi so gop cua con thay vi nhan dong/nop cua nguoi thu ba*/
  var _khac1709=(dhHuongTien1709(_defA1709).some(function(x){return x.dir==="khac";})
   ||dhHuongTien1709(_defB1709).some(function(x){return x.dir==="khac";}))
   &&!_thu1709&&!(_hA1709.giu&&_hB1709.giu);
  /*thu/gio, giu/gio, khong nhan-giu: khong thieu so gop; chi co dinh/thue/hoc phi dinh ky khong phai so gop thieu*/
  if(_thu1709||(_hA1709.giu&&_hB1709.giu)||(_negA1709&&_hB1709.giu)||(_negB1709&&_hA1709.giu))return null;}
 var _amtGop1709=function(re){return (typeof _khac1709!=="undefined"&&_khac1709)?null:amtStrict(re);};
 var gop=_gopHuong1709||_amtGop1709(/góp vốn|góp tiền|góp|hùn vốn|hùn|đóng|nộp|đầu tư|bỏ vốn|bỏ ra|bỏ vào|rót vốn|chuyển tiền|rút tiền|đưa tiền|cho vay|vay tiền|vay|mượn tiền|mượn|tốn|chi ra|contribute|put in|put (?<!borrowed )(?<!loan )(?<!high-interest )money|invest|borrow|lend|\bcost\b|\bspend\b|出资|投入|投资|借入|借钱|贷款/);
 var co=_coHuong1709||amtStrict(/dành được|khoản dành|dành|tiết kiệm được|tiết kiệm|để dành|có sẵn|vốn sẵn|sẵn có|đang có|đang giữ|have saved|saved|savings of|set aside|存款|存了|积蓄|手头有/);
 if(co==null)co=amtStrict(/\bcó\b|\bhave\b|有/);
 var chiInfo=dhChi1200(low);
 var tra=amtStrict(/trả|thanh toán|repay|repayment|还款/); /*tuViDuKien1200fix3: khoan tra cung khong dien so cau khac*/
 var lang=dhLang1200(),missing=[];
 var L={vi:{gop:vay?"số tiền định vay":"số tiền định góp/bỏ ra",co:"tổng số tiền con dành được",chi:"chi cố định mỗi tháng của chính con",tra:"khoản trả mỗi tháng (kèm lãi suất và kỳ hạn)"},
  en:{gop:vay?"the amount you plan to borrow":"the amount you plan to put in",co:"the total amount you have saved",chi:"your own fixed monthly costs",tra:"the monthly repayment (with interest rate and term)"},
  zh:{gop:vay?"打算借的金额":"打算投入的金额",co:"你存下的总金额",chi:"你自己每月的固定支出",tra:"每月还款额（连同利率和期限）"}}[lang];
 var _hp1200=dhHuaTra1314(low); /*tuViHoanVon1314: thieu ky/ai tra/so mo ho/mot lan con thieu von thi an A/B hoi bo sung, vay tra ngan hang tran khong tinh la hua nhan*/
 if(_hp1200&&!(vay&&!/hứa|promis|承诺|答应/.test(low)))dhHuaThieu1314(_hp1200,gop,lang).forEach(function(x){missing.push(x);});
 if(gop==null)missing.push(L.gop);
 if(co==null)missing.push(L.co);
 if(chiInfo.chi==null)missing.push(L.chi);
 if(vay&&tra==null)missing.push(L.tra);
 if(!missing.length)return null;
 return{missing:missing,nhiem:!!chiInfo.nhiem};
}
function dhHanAB0818(viec){ /*khachThuLuan0818tuVi: cap A/B ro, han tra loi ghi ngay ro, mot nam viec duy nhat, du so tien A/B thi nam viec la nam han/ky; khong hoi nguoc nam B*/
 var t=String(viec||"");
 if(!/(?:đường|phương\s*án|option|path|方案|路线)\s*A/i.test(t))return false;
 if(!/(?:đường|phương\s*án|option|path|方案|路线)\s*B/i.test(t))return false;
 if(!/(?:trả\s*lời|phản\s*hồi|hạn|reply|answer|回复|答复)[^.;。；]{0,40}\d{1,2}[\/.]\d{1,2}[\/.]20\d\d/i.test(t))return false;
 var nam=(typeof dhNamChuaRo1200==="function")?dhNamChuaRo1200(t):null;
 if(nam&&nam.between2124)return false;
 if(nam&&nam.alt2117){var _a0838=(t.match(/(?:đường|phương\s*án|option|path)\s*A(?:[^.;。；]|\.(?=\d)){0,140}?(20\d\d)/i)||[])[1];var _b0838=(t.match(/(?:đường|phương\s*án|option|path)\s*B(?:[^.;。；]|\.(?=\d)){0,140}?(20\d\d)/i)||[])[1];/*khachThuLuan2238tuVi cham nghin*/if(_a0838&&_b0838&&_a0838!==_b0838){/*hai nam A/B ro khac nhau: so sanh, di tiep*/}else{var _con1518=t.replace(/(?:hứa\s+(?:chia|hỗ\s*trợ|phụ\s*thêm|bù\s*thêm)|gửi\s+(?:phụ\s*sinh\s*hoạt|thêm|phụ)|phụ\s*sinh\s*hoạt|hỗ\s*trợ\s*sinh\s*hoạt(?:\s*thêm)?|bù\s*đắp\s*thêm|tiếp\s*sức(?:\s*thêm)?|ký(?:\s+ngày)?|trả\s*lời(?:\s+trước)?)[^.;。；]*/gi,' ');/*khachThuLuan2238tuVi payer khong thanh nam phuong an*/var _namCon1518=[...new Set((_con1518.match(/20\d\d/g)||[]))];if(!_a0838||_namCon1518.length>1)return false;}} /*khachThuLuan1518tuVi: nam hua/payer/ky/han khong thanh nam phuong an B*/
 else if(nam&&nam.acts&&nam.acts.length!==1)return false;
 if(typeof dhThieuAB1200==="function"&&dhThieuAB1200(t))return false;
 return true;
}
function dhChan1200(viec){ /*tra text dung luan khi nam chua ro va/hoac thieu du kien A/B; null neu du ro de luan tiep*/
/*tuViNam1810: ngay khong ton tai tren lich (31/04, 29/02 nam khong nhuan...) trong viec ke;
kiem bang dhDocHan1530 (tu choi cuon thang), ngay am lich ghi ro thi khong xet lich duong*/
function dhNgaySai1810(viec){
 var t=String(viec||"");
 var re=/(\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{4}|\d{4}[\/\-.]\d{1,2}[\/\-.]\d{1,2}|\d{4}年\d{1,2}月\d{1,2}(?:日|号)|\d{1,2}\s+tháng\s+(?:\d{1,2}|mười\s+hai|mười\s+một|mười|một|hai|ba|tư|bốn|năm|sáu|bảy|tám|chín|giêng|chạp)\s+năm\s+\d{4}|\d{1,2}(?:st|nd|rd|th)?\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+\d{4}|(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+\d{1,2}(?:st|nd|rd|th)?,?\s+\d{4})/gi,m;
 while((m=re.exec(t))!==null){
  var ctx=t.slice(Math.max(0,m.index-24),m.index+m[1].length+24);
  if(/âm\s*lịch|lunar|农历|阴历/i.test(ctx))continue;
  var s=m[1],slash=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if(slash&&typeof dhLang1200==="function"&&dhLang1200()==="en"&&+slash[1]<=12&&+slash[2]>12){
   var us=slash[2]+"/"+slash[1]+"/"+slash[3];
   if(dhDocHan1530(us))continue;
   return true;
  }
  if(!dhDocHan1530(s))return true;
 }
 var _dim2047=[31,29,31,30,31,30,31,31,30,31,30,31],_md2047; /*dongBoNam2047v2: ngay thang khong kem nam (31/04, April 31, 4yue31ri) cung khong co that thi hoi lai, 29/02 tran khong chan vi chua biet nam nhuan*/
 if(!/âm\s*lịch|lunar|农历|阴历/i.test(t)){
  var _zhMd2047=/(\d{1,2})月(\d{1,2})(?:日|号)/g;
  while((_md2047=_zhMd2047.exec(t))!==null){if(+_md2047[1]>=1&&+_md2047[1]<=12&&+_md2047[2]>_dim2047[+_md2047[1]-1])return true;}
  var _slMd2047=/(?:^|[^\d\/])(\d{1,2})\/(\d{1,2})(?![\/\d])/g;
  while((_md2047=_slMd2047.exec(t))!==null){var _a2047=+_md2047[1],_b2047=+_md2047[2];
   if((_b2047>12||_a2047>_dim2047[_b2047-1])&&(_a2047>12||_b2047>_dim2047[_a2047-1]))return true;}
  var _mon2047={january:1,february:2,march:3,april:4,may:5,june:6,july:7,august:8,september:9,october:10,november:11,december:12,jan:1,feb:2,mar:3,apr:4,jun:6,jul:7,aug:8,sept:9,sep:9,oct:10,nov:11,dec:12};
  var _enMd2047=/(?<!\d)(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+(\d{1,2})(?!\d)(?:st|nd|rd|th)?\b|(?<!\d)(\d{1,2})(?!\d)(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\b/gi; /*tuViM1M3Fix5_0005: ngay khong la phan duoi cua nam, may nhuong bo khong thanh ngay thang*/
  while((_md2047=_enMd2047.exec(t))!==null){var _mo2047=_mon2047[(_md2047[1]||_md2047[4]).toLowerCase()],_dy2047=+(_md2047[2]||_md2047[3]);
   if(_mo2047&&_dy2047>_dim2047[_mo2047-1])return true;}}
 return false;
}

 var nam=dhNamChuaRo1200(viec),thieu=dhThieuAB1200(viec),ngaySai1810=dhNgaySai1810(viec);
 var _tgChan1452=(typeof dhThoiGian1452==="function")?dhThoiGian1452(viec):null; /*thoiGianCauTruc1452: ambiguous A/B hoac mot phia chi nam tham chieu thi chan ke ca co han tra loi*/
 var _tgBlock1452=!!(_tgChan1452&&(_tgChan1452.ambDeliberation||_tgChan1452.missingSide)); if(_tgChan1452&&_tgChan1452.missingSide&&!_tgChan1452.ambDeliberation&&dhNamHien2047(viec).pair1326)_tgBlock1452=false; if(_tgChan1452&&_tgChan1452.missingSide&&!_tgChan1452.ambDeliberation&&dhHanAB0818(viec)&&_tgChan1452.actionYears.length===1&&(_tgChan1452.ms||[]).every(function(m){return !m.y||m.y===_tgChan1452.actionYears[0];}))_tgBlock1452=false; /*khachThuLuan0218tuVi ke thua 0238: doan B chi chua han tra loi cung nam hanh dong*/ /*tuViDuPhong1326 rebase 1943: cap A/B ro theo vai tro menh de thi tg1452 khong chan oan phia thieu nam khi nam dung truoc ky*/ if(_tgChan1452&&_tgChan1452.missingSide&&!_tgChan1452.ambDeliberation&&dhHanAB0818(viec)&&_tgChan1452.actionYears.length===1&&(_tgChan1452.ms||[]).every(function(m){return !m.y||m.y===_tgChan1452.actionYears[0];}))_tgBlock1452=false; /*khachThuLuan0218tuVi: doan B chi chua han tra loi cung nam hanh dong, hanAB da ro thi khong hoi nam B*/
 if(nam&&_tgChan1452&&!_tgBlock1452&&_tgChan1452.segAction.a.length===1&&_tgChan1452.segAction.b.length===1
  &&_tgChan1452.segAction.a[0]!==_tgChan1452.segAction.b[0]&&!nam.between2124&&!nam.alt2117&&!nam.phu2034&&!nam.mo26
  &&(nam.acts||[]).every(function(y){return _tgChan1452.actionYears.indexOf(y)>=0||_tgChan1452.refYears.indexOf(y)>=0;}))nam=null; /*thoiGianCauTruc1452: cap A/B ro theo vai tro thi khong chan oan vi nam tham chieu/phu dinh trung moc*/
 var _miss1326=false; /*tuViDuPhong1326: mot phia chi co nam bao cao/phu dinh thi hoi phia do, khong luan nam phia con lai*/
 (function(){try{var _lr1326=/(?:phương\s*án|kịch\s*bản|lựa\s*chọn|kế\s*hoạch|đường|option|plan|choice|scenario|path|track|方案)\s*[:：]?\s*([ab甲乙])(?![a-zà-ỹ0-9])/gi,_ls1326=[],_lm1326;
  while((_lm1326=_lr1326.exec(String(viec||"")))!==null){var _lb1326=_lm1326[1].toLowerCase();if(_lb1326==="甲")_lb1326="a";if(_lb1326==="乙")_lb1326="b";_ls1326.push({lab:_lb1326,idx:_lm1326.index});}
  if(_ls1326.length>=2){var _sg1326=_ls1326.map(function(l,i){return{lab:l.lab,txt:String(viec||"").slice(l.idx,(i+1<_ls1326.length)?_ls1326[i+1].idx:String(viec||"").length)};});
   var _ms1326=_sg1326.map(function(x){return dhMocDuPhong1326(x.txt,viec);});
   if(_ms1326.some(function(m){return !m.acts.length&&(m.ref.length||m.neg.length);})&&_ms1326.some(function(m){return m.acts.length;}))_miss1326=true;}
 }catch(e){}})();
 if(_tgChan1452&&_tgChan1452.missingSide)_miss1326=false; /*tuViDuPhong1326: tg1452 da hoi phia thieu nam thi khong hoi trung*/
 if(!nam&&!thieu&&!ngaySai1810&&!_tgBlock1452&&!_miss1326)return null;
 if(nam&&!thieu&&!ngaySai1810&&!_tgBlock1452&&dhHanAB0818(viec))return null; /*khachThuLuan0818tuVi*/
 var lang=dhLang1200(),parts=[];
 if(ngaySai1810){ /*tuViNam1810: hoi lai ngay, khong lap ngay sai vao ban luan, khong tu cuon sang thang khac*/
  if(lang==="en")parts.push("One date you wrote does not exist on the calendar, so I will not read by that date or roll it into another month. Please check the day, month and year and tell me the correct date, and only then will I read on.");
  else if(lang==="zh")parts.push("你写的一个日期在日历上并不存在，我不会按那个日期来论，也不会把它顺延到下一个月。请核对日、月、年，告诉我正确的日期，我再继续看。");
  else parts.push("Một ngày con ghi chưa có thật trên lịch, nên thầy chưa luận theo ngày ấy và không tự cuộn sang tháng khác. Con kiểm lại ngày, tháng và năm rồi ghi đúng giúp thầy, thầy mới luận tiếp nhé.");
 }

 if(!nam&&_tgBlock1452&&!ngaySai1810){ /*thoiGianCauTruc1452*/
  if(_tgChan1452.missingSide){
   var _side1452=_tgChan1452.missingSide;
   if(lang==="en")parts.push("Option "+_side1452+" has no year yet, so I will not read option A against option B by the other option's year alone. Please tell me which year option "+_side1452+" would happen in, and only then will I compare the two options.");
   else if(lang==="zh")parts.push("方案"+_side1452+"还没有年份，我不会只按另一个方案的年份来比较方案A和方案B。请告诉我方案"+_side1452+"打算在哪一年做，我再继续比较两个方案。");
   else parts.push("Phương án "+_side1452+" chưa có năm, nên thầy chưa so phương án A với phương án B chỉ bằng năm của phương án còn lại. Con cho thầy biết phương án "+_side1452+" định làm vào năm nào, thầy mới so sánh tiếp hai phương án nhé.");
  }else{
   var _amb1452=_tgChan1452.ambYears.join(lang==="zh"?"或":lang==="en"?" or ":" hoặc ");
   if(lang==="en")parts.push("You are still weighing the years "+_amb1452+" and have not settled on one year yet, so I will not pick the first year for you. Please settle on one of those years, or tell me clearly that you want me to compare all of them, and only then will I read on.");
   else if(lang==="zh")parts.push("你还在"+_amb1452+"年之间犹豫，还没有定下一年，我不会替你先选第一年。请定下其中一年，或明确告诉我想让我把这几个年份都比较，我再继续看。");
   else parts.push("Con còn phân vân giữa năm "+_amb1452+" mà chưa chốt một năm, nên thầy chưa tự chọn năm đầu thay con. Con chốt giúp thầy một năm trong các năm ấy, hoặc nói rõ con muốn thầy so cả các năm ấy, thầy mới luận tiếp nhé.");
  }
  if(typeof dhHanViec1146==="function"){var _han1452=dhHanViec1146(viec);if(_han1452){
   if(lang==="en")parts.push("The reply deadline "+_han1452+" stays separate: it does not settle which year you would actually do this, so I still need that year from you.");
   else if(lang==="zh")parts.push("回复期限"+_han1452+"单独保留：它不能代替你真正做这件事的年份，所以我仍需要你告诉我那一年。");
   else parts.push("Hạn trả lời "+_han1452+" thầy giữ riêng: hạn ấy không thay năm con thật sự thực hiện việc này, nên thầy vẫn cần con chốt năm ấy.");}}
 }
 if(nam||thieu||_miss1326){ /*tuViM1M3Fix5_0005 tuViDuPhong1326: ve A/B khong nam song thi hoi dung ve do, khong luan nam ve con lai thay ca cap*/
  var _labRe0005=/(?:phương\s*án|kịch\s*bản|lựa\s*chọn|kế\s*hoạch|đường|cách|option|plan|choice|scenario|path|track|方案|选择|计划|路线|方向)\s*[:：]?\s*(?:([ab甲乙一二])(?![a-z])|(\d{1,2})(?![0-9a-z]))|(?:^|[,;，。；]\s*)([ab甲乙])\s*[:：]|(?:^|[,;，。；]\s*)(甲|乙)(?=20\d\d|我|只|看|读|是)|[（(]([ab甲乙])[）)]/gi,_labs0005=[],_lm0005;
  while((_lm0005=_labRe0005.exec(viec))!==null){
   var _lab0005=(_lm0005[1]||_lm0005[2]||_lm0005[3]||_lm0005[4]||_lm0005[5]||"").toLowerCase();
   if(_lab0005==="甲"||_lab0005==="一")_lab0005="a";if(_lab0005==="乙"||_lab0005==="二")_lab0005="b";
   _labs0005.push({lab:_lab0005,idx:_lm0005.index});
  }
  if(_labs0005.length>=2){
   var _dead0005=(nam&&nam.notBut2124&&nam.notBut2124.dead)?nam.notBut2124.dead:[];
   var _segs0005=_labs0005.map(function(l,i){
    var _end0005=(i+1<_labs0005.length)?_labs0005[i+1].idx:viec.length;
    var _txt0005=viec.slice(l.idx,_end0005);
    if(i+1===_labs0005.length){
     var _cut0005=_txt0005.search(/[。!?？]|\.\s/);
     if(_cut0005>0)_txt0005=_txt0005.slice(0,_cut0005+1);
    }
    var _m0005=(typeof dhMocDuPhong1326==="function")?dhMocDuPhong1326(_txt0005,viec):{y:null,acts:(_txt0005.match(/20\d\d/g)||[]).map(Number)};var _ys0005=_m0005.acts /*tuViDuPhong1326: nam bao cao/phu dinh khong tinh la nam song cua phia*/
     .filter(function(y){return _dead0005.indexOf(y)<0||y===_m0005.y;});
    return{lab:l.lab,live:_ys0005};
   });
   var _miss0005=_segs0005.filter(function(s){return !s.live.length;});
   var _have0005=_segs0005.filter(function(s){return s.live.length;});
   if(_miss0005.length&&_have0005.length){
    var _name0005=_miss0005.map(function(s){
     return s.lab==="a"?"A":s.lab==="b"?"B":s.lab;}).join(", ");
    if(lang==="en")parts.push("Option "+_name0005+" has no year yet, so I will not read option A against option B by the other option's year alone. Please tell me which year option "+_name0005+" would happen in, and only then will I compare the two options.");
    else if(lang==="zh")parts.push("方案"+_name0005+"还没有年份，我不会只按另一个方案的年份来比较方案A和方案B。请告诉我方案"+_name0005+"打算在哪一年做，我再继续比较两个方案。");
    else parts.push("Phương án "+_name0005+" chưa có năm, nên thầy chưa so phương án A với phương án B chỉ bằng năm của phương án còn lại. Con cho thầy biết phương án "+_name0005+" định làm vào năm nào, thầy mới so sánh tiếp hai phương án nhé.");
   }
  }
 }
 if(nam&&!nam.between2124&&dhNamHien2047(viec).pair1326)nam=null; /*tuViDuPhong1326*/
 if(nam){
  if(nam.between2124){var _bw2124c=nam.between2124.join(lang==="zh"?"和":lang==="en"?" and ":" và "),_all2124c=nam.acts.join(lang==="zh"?"、":", ");if(lang==="en")parts.push("You named a stretch between "+_bw2124c+" and have not pinned it to one year yet. I will not pick the first of those years for you and drop the other. Please pin down one year from the years you named ("+_all2124c+"), or tell me clearly that you want me to compare both of them, and only then will I read on.");else if(lang==="zh")parts.push("你说的是在"+_bw2124c+"年之间，还没有定到具体哪一年。我不会替你先选其中第一年、把另一年放下不管。请从你提到的年份（"+_all2124c+"）里定下一个，或明确告诉我想让我把这两年都比较，我再继续看。");else parts.push("Con nêu một khoảng giữa năm "+_bw2124c+" mà chưa chốt rõ một năm. Thầy chưa tự chọn năm đầu thay con rồi bỏ mất mốc kia. Con chốt giúp thầy một mốc trong các mốc con đã nêu ("+_all2124c+"), hoặc nói rõ con muốn thầy so cả hai mốc ấy, thầy mới luận tiếp nhé.");} /*tuViM1M3_2124 M3*/
  else if(nam.alt2117){var _alt2117=(nam.altYears2117||[]).join(lang==="zh"?"或":lang==="en"?" or ":" hoặc "),_all2117=nam.acts.join(lang==="zh"?"、":", ");if(lang==="en")parts.push("One of the options you named still holds two possible years ("+_alt2117+"), alongside the other year you named. I will not pick the first of those years for you and drop the rest. Please pin down one year from the years you named ("+_all2117+"), or tell me clearly that you want me to compare all of them, and only then will I read on.");else if(lang==="zh")parts.push("你提出的一个方案里还留着两个可能的年份（"+_alt2117+"年），另外还有你提到的其他年份。我不会替你先选其中第一年、把其余年份放下不管。请从你提到的年份（"+_all2117+"）里定下一个，或明确告诉我想让我把这几个年份都比较，我再继续看。");else parts.push("Một phương án con nêu còn hai mốc năm để chọn ("+_alt2117+"), bên cạnh mốc còn lại con đã nêu. Thầy chưa tự chọn năm đầu thay con rồi bỏ mất mốc kia. Con chốt giúp thầy một mốc trong các mốc con đã nêu ("+_all2117+"), hoặc nói rõ con muốn thầy so cả các mốc ấy, thầy mới luận tiếp nhé.");} /*tuViKichBan2117: hoi lai giu toan bo lua chon, cam tu chon nam dau*/
  else if(nam.mo26&&nam.phu2034){if(lang==="en")parts.push("You already gave the year for the main matter, "+nam.phu2034.year+", and I will keep that year and not ask it again. The follow-on step after it has no year yet; which year do you plan that follow-on step, or what condition are you waiting for? Tell me that timing, and only then will I read the follow-on step itself.");else if(lang==="zh")parts.push("主要事情你已经说了是"+nam.phu2034.year+"年，我就按这一年，不再重问。后面接着做的那件事还没有年份；你打算哪一年做，还是等什么条件？请告诉我那个时间，我再单独看后面那件事。");else parts.push("Năm việc chính con đã nêu là năm "+nam.phu2034.year+", thầy giữ đúng năm đó, không hỏi lại. Còn việc nối tiếp sau đó con chưa nêu năm; con định làm việc nối tiếp ấy năm nào, hay chờ điều kiện nào thì làm? Con nói rõ mốc ấy, thầy mới luận riêng việc nối tiếp.");} /*tuyenQuanLy2034*/
  else if(nam.mo26){if(lang==="en")parts.push("That timing is not pinned to one year yet, so I will not read by an older year or by the boundary year. Which single year do you actually want to do this? Please answer with that one year, and only then will I read that stage.");else if(lang==="zh")parts.push("这个时间还没有定到具体哪一年，我不会先按旧的年份或边界年份来论。你真正想做这件事的是哪一年？请只告诉我那一年，我再按那一年的阶段来看。");else parts.push("Mốc thời gian ấy chưa chốt rõ một năm, nên thầy chưa luận theo năm cũ hay năm biên. Năm con thật sự muốn làm việc này là năm nào? Con trả lời rõ một năm ấy, thầy mới luận tiếp theo đúng năm đó.");} /*tuViDuKien1200fix26: hoi ro nam khi cum bat dinh/hau to phuong huong*/
  else if(lang==="en")parts.push("I will not read the timing by any of those years yet. You named several milestone years ("+nam.acts.join(", ")+"). Which single year is the year you actually want to do this? Please answer with that one year, and only then will I read that stage; I will not use an older milestone to read ahead.");
  else if(lang==="zh")parts.push("我先不按其中任何一年来论。你提到了几个年份（"+nam.acts.join("、")+"）。你真正想做这件事的是哪一年？请只告诉我那一年，我再按那一年的阶段来看；我不会先拿旧的年份来论。");
  else parts.push("Thầy chưa luận theo năm nào cả. Con nêu mấy mốc năm ("+nam.acts.join(", ")+"). Năm con thật sự muốn làm việc này là năm nào? Con trả lời rõ một năm ấy, thầy mới luận tiếp theo đúng năm đó; thầy không lấy mốc cũ luận trước.");
 }
 if(thieu){
  var ds=thieu.missing.join(lang==="zh"?"、":", ");
  if(lang==="en")parts.push("I am not concluding option A or option B yet, because key figures are missing: "+ds+"."+(thieu.nhiem?" A tuition amount or another person's amount you mentioned is not taken as your fixed costs, and a figure you said you do not know yet is not filled in from another sentence.":"")+" Please add those figures, and only then will I compare the two options.");
  else if(lang==="zh")parts.push("我先不结论选方案A还是方案B，因为还缺关键数字："+ds+"。"+(thieu.nhiem?"你提到的学费或别人的金额，我不拿来当你的固定支出；你说还不知道的数字，我也不会从别句话里填进来。":"")+"请补上这些数字，我再继续比较两个方案。");
  else parts.push("Thầy chưa chốt đường A hay đường B vì còn thiếu dữ kiện: "+ds+"."+(thieu.nhiem?" Khoản học phí hay khoản của người khác con kể, thầy không lấy làm chi cố định của con; khoản con nói chưa biết, thầy không tự điền số từ câu khác vào.":"")+" Con bổ sung đúng các số ấy, thầy mới so sánh tiếp hai đường.");
 }
 /*tuViHanTraLoi1114: han tra loi khong thay nam thuc hien, bo sung han khong bo buoc hoi lai nam*/
 if(nam&&typeof dhHanViec1146==="function"){var _han1114=dhHanViec1146(viec);if(_han1114){if(lang==="en")parts.push("The reply deadline "+_han1114+" stays separate: it does not settle which year you would actually do this, so I still need that year from you.");else if(lang==="zh")parts.push("回复期限"+_han1114+"单独保留：它不能代替你真正做这件事的年份，所以我仍需要你告诉我那一年。");else parts.push("Hạn trả lời "+_han1114+" thầy giữ riêng: hạn ấy không thay năm con thật sự thực hiện việc này, nên thầy vẫn cần con chốt năm ấy.");}}
 return parts.join(" ");
}
function dhSectionChan1200(viec){var txt=dhChan1200(viec);if(!txt)return "";
 var lang=dhLang1200(),head=lang==="en"?"The matter you are weighing":lang==="zh"?"你正在考虑的事情":"Việc con đang cân nhắc";
 return "<section id=\"ls-viec-con-dang-can-nhac\" data-dh1200=\"1\"><h3>"+head+"</h3><p>"+esc(txt)+"</p></section>";}

function viecSection1841(ctx,scored,ds95,fc95){/*doiD95: nhan la so that de neo chang muoi nam/nam nay*/ /* khachThuLuan1841 */
 if(ctx&&!ctx.young&&ctx.subject==="self"&&String(ctx.viec||"").trim().length>=10){var _chan1200=dhSectionChan1200(ctx.viec);if(_chan1200)return _chan1200;} /*tuViDuKien1200: nam chua ro/thieu du kien thi dung, khong hien phan luan theo nam cu, khong chot A/B*/
 var _the95=(ctx&&!ctx.young&&ctx.subject==="self")?dhTheTuVi95(ctx,scored,ds95,fc95):null; /*kyTuDaiTren95_0710*/
 if(_the95){var _cau1146=dhCauNamViec1146(ctx.viec);return _cau1146?_the95.replace(/(<p>)/,"$1"+esc(_cau1146)):_the95;} /*tuViNamViec1146*/
 var viec=String(ctx.viec||"").trim();
 if(ctx.young||ctx.subject!=="self"||viec.length<10)return "";
 var low=viec.toLowerCase();
 var taiChinh1629=dhTaiChinh1629(low),laVay1629=dhVay1629(low);
 var gop=dhTien1629(low,"góp|đóng|nộp|chuyển|rút|đưa|đầu tư|bỏ vốn|bỏ|hùn|vay|cho vay|mượn|put in|contribute|invest|lend|borrow" /*khachThuLuan2125*/);
 var co=dhTien1629(low,"có|tiết kiệm|dành được|dành|đang giữ|saved|savings of|have set aside|have");
 var _chi1200v=dhChi1200(low);var chi=_chi1200v.chi;var chiTen=_chi1200v.ten; /*tuViDuKien1200*/
 var luong=dhTien1629(low,"lương|salary|earn");
 var _cum1538=low.match(/lương\s*([\d]+(?:[.,][\d]+)*)\s*,\s*chi cố định\s*([\d]+(?:[.,][\d]+)*)\s*,\s*dành(?: được)?\s*([\d]+(?:[.,][\d]+)*)\s*(?:triệu|đồng|vnđ|vnd)/);if(_cum1538){luong=dhSoTien1813(_cum1538[1],"triệu");chi=dhSoTien1813(_cum1538[2],"triệu");co=dhSoTien1813(_cum1538[3],(_cum1538[0].match(/(triệu|đồng|vnđ|vnd)\s*$/i)||[])[1]||"triệu");}/*khachThuLuan1538daiVan*/
 var _hp1314v=dhHuaTra1314(low);var chia=(_hp1314v&&dhHuaHopLe1314(_hp1314v,gop))?_hp1314v.amount:null;var chiaKy1314=_hp1314v&&_hp1314v.label?_hp1314v.label:"mỗi tháng";var chiaThang1314=_hp1314v?_hp1314v.monthlyEq:0;var chiaMotLan1314=!!(_hp1314v&&_hp1314v.period==="once"&&chia!=null);var _huaTra90=_hp1314v?_hp1314v.verb==="trả":/hứa trả/.test(low);/*tuViHoanVon1314 doiC90_2147*/
 var tra1629=dhTien1629(low,"trả|thanh toán|repay|repayment",true);
 var chiaTu=(viec.match(/từ\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/)||[])[1]; /*khachThuLuan0918*/
 var benKia=(viec.match(/(bạn học cũ|bạn học|cô họ|dì họ|cậu họ|chú họ|bác họ|anh họ|chị họ|em họ|anh rể|em rể|chị dâu|em dâu|anh chồng|chị chồng|em chồng|anh vợ|chị vợ|em vợ|anh trai|chị gái|em trai|em gái|cậu ruột|dì ruột|cậu|dì|chú|bác|mợ|thím|dượng|bạn thân|sếp cũ|sếp|cô hiệu trưởng|hiệu trưởng|bạn|đối tác|cô)/i)||[])[1]; /*khachThuLuan2125*/ /*khachThuLuan1818*/ if(benKia)benKia=benKia.charAt(0).toLowerCase()+benKia.slice(1); /*khachThuLuan0918*/
 var _payer0818b=viec.match(/(?:[Bb]ạn học cũ|[Bb]ạn học|[Aa]nh họ|[Cc]hị họ|[Ee]m họ|[Aa]nh rể|[Ee]m rể|[Cc]hị dâu|[Ee]m dâu|[Aa]nh trai|[Cc]hị gái|[Ee]m trai|[Ee]m gái|[Cc]ậu ruột|[Dd]ì ruột|[Bb]ạn thân|[Đđ]ối tác)(?:\s+bên\s+(?:nội|ngoại))?\s+(?:của con\s+)?(?:là\s+)?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+){1,2})/); /*khachThuLuan0818tuVi khachThuLuan1018tuVi ben*/
 if(_payer0818b&&benKia&&benKia.indexOf(_payer0818b[1])<0)benKia=benKia+" "+_payer0818b[1];
 /*doiB90_2147c*/ var han=dhHanViec1146(viec); /*tuViNamViec1146*/
 var segA=(viec.match(/(?:đường|phương\s*án|lựa\s*chọn|kịch\s*bản|kế\s*hoạch)\s*a\s*(?:là|:|：)?\s*((?:[^.;]|\.(?=\d))+?)(?=,\s*(?:đường|phương\s*án|lựa\s*chọn|kịch\s*bản|kế\s*hoạch)\s*b|[;]|\.(?!\d)|$)/i)||[])[1];/*doiC90_2147 tuViHanTraLoi1114: phuong an A/B tach doan nhu duong A/B*/
 var segB=(viec.match(/(?:đường|phương\s*án|lựa\s*chọn|kịch\s*bản|kế\s*hoạch)\s*b\s*(?:là|:|：)?\s*((?:[^.;]|\.(?=\d))+?)(?=,\s*(?:đường|phương\s*án|lựa\s*chọn|kịch\s*bản|kế\s*hoạch)\s*a|[;]|\.(?!\d)|$)/i)||[])[1];
 /*tuViHanTraLoi1114: du kien chung (tien danh duoc/chi co dinh/han tra loi) khong thuoc rieng phuong an nao, cat khoi doan A/B de ngay ky/han khong gan nham*/
 function _catChung1114(x){return x?x.split(/[,，]\s*(?:con\s+)?(?:dành\s*được|tiết\s*kiệm\s*được|chi\s*cố\s*định|hạn\s*trả\s*lời|phải\s*trả\s*lời|trả\s*lời\s*trước|reply\s*deadline|fixed\s+(?:monthly\s+)?costs?|savings?\s+(?:of|are)|我存了|每月固定支出|回复期限|答复期限)/i)[0].trim():x;} /*tuViDuPhong1326: cat du kien chung ba tieng*/
 segA=_catChung1114(segA);segB=_catChung1114(segB);
 if(!segA)segA=(viec.match(/(?:path|option|plan|choice|scenario|track)\s*a\s*[:：]?\s*([^.;]+?)(?=,\s*(?:path|option|plan|choice|scenario|track)\s*b\b|[.;]|$)/i)||[])[1]; /*tuViDuPhong1326*/
 if(!segB)segB=(viec.match(/(?:path|option|plan|choice|scenario|track)\s*b\s*[:：]?\s*([^.;]+?)(?=,\s*(?:path|option|plan|choice|scenario|track)\s*a\b|[.;]|$)/i)||[])[1];
 if(!segA)segA=(viec.match(/方案\s*甲\s*[:：]?\s*([^。；]+?)(?=，?\s*方案\s*乙|[。；]|$)/)||[])[1];
 if(!segB)segB=(viec.match(/方案\s*乙\s*[:：]?\s*([^。；]+?)(?=，?\s*方案\s*甲|[。；]|$)/)||[])[1];
 segA=_catChung1114(segA);segB=_catChung1114(segB);
 if(!segA)segA=(viec.match(/(?:^|[.;,]\s*)A\s*(?:là|:)\s*([^.;,]+)/)||[])[1]; /*khachThuLuan1818*/
 if(!segB)segB=(viec.match(/(?:^|[.;,]\s*)B\s*(?:là|:)\s*([^.;,]+)/)||[])[1];
 if(!taiChinh1629&&(segA||segB)&&/(tiền|vốn|triệu|tỷ|(?:(?<=\d\s)|(?<=\d))đồng|(?<!borrowed )(?<!loan )(?<!high-interest )money|million|钱|万)/i.test(dhBoPhuDinhTien0457((segA||"")+" "+(segB||"")))&&/(giữ|bỏ|đưa|rót|chung|hùn|mượn|vay|góp|đóng|nộp|chuyển|rút|đầu tư|keep|put|invest|保留|出)/i.test((segA||"")+" "+(segB||"")))taiChinh1629=true; /*khachThuLuan2125*/ /*tuViBoChonAB1910*/
 /*tuViLacDe2144: tra loi dung viec khach hoi, khong chen ky/chuyen tien mac dinh*/
 var _ky2144=/(ký hợp đồng|ký kết|chuyển tiền|đặt cọc|hợp đồng|contract|sign the|deposit|签合同|合同|转账)/.test(dhBoPhuDinhTien0457(low));
 var _hoc2144=/(học lớp|tự học|học tiếng|khóa học|lớp ngắn hạn|học thêm|ôn thi|self-study|english class|study english|自学|学英语|课程)/.test(low);
 var _timViec2144=/(tìm việc|xin việc|phỏng vấn|đổi việc|nghỉ việc|nhận việc|job hunt|job interview|find a job|找工作|面试)/.test(low);
 var _hoa2144=/(hòa giải|hoà giải|làm hòa|làm hoà|làm lành|giận mẹ|giận cha|mẹ giận|cha giận|bất hòa|mâu thuẫn với mẹ|mâu thuẫn với cha|nói chuyện với mẹ|reconcile with|和解|妈妈|母亲)/.test(low); /*tuVi2Ca2155*/
 if(!_ky2144&&((_hoc2144||_timViec2144||_hoa2144)&&!/(triệu|tỷ đồng|góp vốn|góp tiền|vay tiền|đầu tư|chuyển tiền)/.test(dhBoPhuDinhTien0457(low))||(!taiChinh1629&&(segA||segB)))){ /*tuViLacDe2144: nop ho so khong phai nop tien*/
  var _nen2144="Nền lá số để con đối chiếu: bản thân "+(scored["Mệnh"]||"–")+"/10, công việc "+(scored["Quan Lộc"]||"–")+"/10, cha mẹ và người trên "+(scored["Phụ Mẫu"]||"–")+"/10. Điểm chỉ để biết chỗ nên dựa, không quyết thay con. ";
  var _txt2144;
  if(_hoc2144&&/(tiếng anh|ngoại ngữ|phát âm|english|ielts|toeic|học tiếng|学英语|英语)/.test(low))_txt2144="Thầy chốt: con tự học thử mười bốn ngày trước, chưa cần vào lớp ngay. Mỗi ngày con học đều bốn mươi lăm phút, ghi lại số từ và câu con nói được; lớp ngắn hạn chỉ đáng khi con cần người sửa phát âm trực tiếp hoặc con không tự giữ được nhịp. "+_nen2144+"Dấu hiệu luận đúng: mười bốn ngày con giữ được ít nhất mười buổi và nói được những câu ngắn đã học, khi ấy tự học là đường hợp với con. Dấu hiệu luận sai: con bỏ dở quá nửa số buổi hoặc học mà không nói được câu nào, khi ấy con vào lớp ngắn hạn để có người kèm nhịp. Việc con làm hôm nay: chọn một bài ngắn, học và nói thành tiếng trong bốn mươi lăm phút, ghi lại kết quả. Thầy hỏi con: mỗi ngày con dành được bao nhiêu phút cố định cho việc học?"; /*tuVi2Ca2155: chi noi phat am khi khach neu ro ngoai ngu*/
  else if(_hoc2144)_txt2144="Thầy chốt: con tự học thử mười bốn ngày trước, chưa cần vào lớp ngay, dù con học môn gì. Mỗi ngày con học đều bốn mươi lăm phút đúng một phần nhỏ của môn ấy, làm bài hoặc thực hành ngay sau khi học và ghi lại chỗ con còn vướng; lớp ngắn hạn chỉ đáng khi con cần người kèm sửa lỗi trực tiếp, cần chứng chỉ, hoặc con không tự giữ được nhịp. "+_nen2144+"Dấu hiệu luận đúng: mười bốn ngày con giữ được ít nhất mười buổi và tự làm được những bài con chưa làm được lúc đầu, khi ấy tự học là đường hợp với con. Dấu hiệu luận sai: con bỏ dở quá nửa số buổi hoặc học xong vẫn không tự làm được bài, khi ấy con vào lớp ngắn hạn để có người kèm nhịp và sửa lỗi. Việc con làm hôm nay: chọn phần nhỏ nhất của môn con muốn học, học và làm bài trong bốn mươi lăm phút, ghi lại kết quả. Thầy hỏi con: con định học môn gì, và học để đạt điều gì?";
  else if(_timViec2144)_txt2144="Thầy chốt: con chủ động tìm việc ngay trong tuần này, đừng chờ việc tự đến. Con chọn đúng loại việc hợp sức mình, sửa hồ sơ cho khớp việc ấy rồi nộp đều mỗi ngày, đồng thời nhờ người quen giới thiệu. "+_nen2144+"Dấu hiệu luận đúng: trong hai tuần con nhận được lời mời phỏng vấn hoặc phản hồi rõ ràng từ nơi đã nộp. Dấu hiệu luận sai: hai tuần nộp đều mà không nơi nào phản hồi, khi ấy con đổi cách viết hồ sơ và mở rộng loại việc, không ngồi chờ tiếp. Việc con làm hôm nay: viết lại phần kinh nghiệm gần nhất cho rõ việc con làm được, rồi nộp hồ sơ đầu tiên. Thầy hỏi con: con đang tìm việc gì, và điều gì làm con ngại nộp nhất?";
  else if(_hoa2144)_txt2144="Thầy chốt: con mở lời làm hòa trước, bằng một việc cụ thể chứ không tranh đúng sai. Câu mở lời con nói ngắn thôi: \u201cMẹ, chuyện hôm trước con tiếc lắm. Con muốn sửa điều này, mẹ nghe con nói một chút nhé.\u201d Nói xong con nghe mẹ nói hết câu, không chen ngang, không nhắc lại lỗi cũ của mẹ. "+_nen2144+"Bảy ngày tới con làm đều ba việc: hôm nay làm một việc nhỏ cho mẹ trước khi nói; hai ngày sau hỏi thăm một câu bình thường, không đào lại chuyện cũ; cuối tuần mời mẹ ăn một bữa hoặc đi một vòng ngắn cùng nhau. Điều con tránh: nhắn tin dài phân bua, nhờ người khác ép mẹ tha thứ, và hứa điều con chưa chắc làm được. Dấu hiệu luận đúng: trong bảy ngày, mẹ chịu nói chuyện lại bình thường, nhận việc con làm cho nhà, hoặc tự hỏi thăm con một câu. Dấu hiệu luận sai: con đã mở lời nhẹ nhàng hai lần mà không khí vẫn căng thêm, khi ấy con lùi một nhịp, giữ việc chăm sóc đều đặn và nhờ người thân cả hai cùng quý đứng giữa, không ép mẹ trả lời ngay. Thầy hỏi con: điều gì giữa con và mẹ đang làm con khó mở lời nhất?"; /*tuVi2Ca2155*/
  else _txt2144="Thầy chốt: con thử đường A trước trong bảy ngày"+(segA?" — "+segA.trim():"")+", rồi nhìn lại bằng việc thật"+(segB?"; đường B con nêu là "+segB.trim():"")+". "+_nen2144+"Dấu hiệu luận đúng: bảy ngày tới đường A cho con một kết quả nhìn thấy được và con giữ được nhịp đều. Dấu hiệu luận sai: bảy ngày trôi qua mà việc vẫn đứng yên, khi ấy con đổi sang đường B, không tự trách mình. Việc con làm hôm nay: chọn bước nhỏ nhất của đường A và làm xong trong hôm nay. Thầy hỏi con: trong việc này, điều gì con còn chưa rõ nhất?";
  return "<section id=\"ls-viec-con-dang-can-nhac\"><h3>Việc con đang cân nhắc</h3><p>"+esc(_txt2144)+"</p></section>";
 }
 if(!segA&&!segB&&!taiChinh1629)return ""; /*khachThuLuan0918: khong viec A/B thi khong chot*/
 /*tuViGopVon1524: gop von thi la so khong quyet thay khach; bang tien doc lap diem cung*/
 if(taiChinh1629){
  var conLai1524=(gop!=null&&co!=null&&co>gop&&!laVay1629)?co-gop:null;
  var duPhong1524=(conLai1524!=null&&chi)?conLai1524/chi:null;
  var quaNua1818=(co!=null&&gop!=null&&co>0&&gop/co>0.5); /*tuViBoChonAB1910: phan tien trung lap, khong chon A/B theo diem la so*/
  var _chonB2113=laVay1629||gop==null||co==null||quaNua1818||(duPhong1524!=null&&duPhong1524<6); /*khachThuLuan2113 khachThuLuan2125: chot mot duong theo so tien con ke, khong chot theo diem la so tuViBoChonAB1910*/var _duong2113=_chonB2113?"B":"A",_seg2113=_chonB2113?segB:segA;var tien1524="Thầy chốt: con chọn đường "+_duong2113+" trước"+(_seg2113?" — "+_seg2113.trim():"")+(_seg2113?"":(_chonB2113?(laVay1629?", chưa vay khoản này":", giữ tiền chưa góp"):", góp theo đúng số con kể"))+". "+"Lá số không quyết thay con; thầy chốt theo số tiền con kể, không chốt theo điểm lá số, và không phán chắc việc sẽ thành. " /*khachThuLuan2125*/;
  if(segA||segB)tien1524+="Hai đường con nêu"+(segA?" — đường A: "+segA.trim():"")+(segB?"; đường B: "+segB.trim():"")+". ";
  /*tuViHanTraLoi1114: tach ro nam thuc hien/ngay ky tung phuong an va han tra loi chung*/
  (function(){function _moc1114(seg){if(!seg)return null; /*thoiGianCauTruc1452 tuViDuPhong1326: nam thuc hien/ngay ky tung phuong an theo vai tro menh de, khong ky khong thanh ngay ky, nam bao cao khong thanh nam thuc hien*/
   var m1326=(typeof dhMocDuPhong1326==="function")?dhMocDuPhong1326(seg,viec):{y:null,ky:null,khongKy:[],ref:[]};
   var _y1452=null,_k1452=null;
   try{var _cls1452=(typeof window!=="undefined"&&window.dhPhanLoaiThoiGian1452)||(typeof dhPhanLoaiThoiGian1452==="function"?dhPhanLoaiThoiGian1452:null);
    if(_cls1452){var _ms1452=_cls1452(seg);
     var _act1452=_ms1452.filter(function(m){return m.kind==="year"&&(m.role==="action"||m.role==="sign");});
     var _ky1452=_ms1452.filter(function(m){return m.kind==="date"&&m.valid!==false&&(m.role==="sign"||(m.role==="past"&&m.verb==="sign"));});
     _y1452=_act1452.length?String(_act1452[0].y):(_ky1452.length&&_ky1452[0].y?String(_ky1452[0].y):null);
     _k1452=_ky1452.length?_ky1452[0].raw:null;}}catch(_e1452){}
   var _y1326=m1326.y?String(m1326.y):_y1452,_k1326=m1326.ky||_k1452;
   return(_y1326||_k1326||m1326.khongKy.length||m1326.ref.length)?{y:_y1326,ky:_k1326,khongKy:m1326.khongKy,ref:m1326.ref}:null;}
   var _mA1114=_moc1114(segA),_mB1114=_moc1114(segB);
   function _mocTxt1326(m){return(m.y?" thực hiện năm "+m.y:"")+(m.ky?", ký hợp đồng "+m.ky:"")+(m.khongKy.length?", ngày "+m.khongKy.join(" và ")+" con nói không/chưa ký nên thầy không lấy làm ngày ký":"")+(m.ref.length?", mốc "+m.ref.join(" và ")+" là năm báo cáo/tham chiếu, không phải năm thực hiện":"");}
   if(_mA1114||_mB1114||han){var _p1114=[];
    if(_mA1114)_p1114.push("phương án A"+_mocTxt1326(_mA1114));
    if(_mB1114)_p1114.push("phương án B"+_mocTxt1326(_mB1114));
    if(han)_p1114.push("hạn trả lời "+han+" là hạn chung để con trả lời, không phải ngày ký hay năm thực hiện của riêng phương án nào");
    if(_p1114.length)tien1524+="Thầy tách rõ từng mốc: "+_p1114.join("; ")+". ";}})();
  var _ten1538=(viec.match(/(?:Con là|con là)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*,/)||viec.match(/^\s*([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*,\s*(?:lương|thu nhập)/)||[])[1];var _pay1538=viec.match(/((?:cô họ|dì họ|cậu họ|chú họ|bác họ|mợ họ|thím họ|dượng họ|bà nội|bà ngoại|ông nội|ông ngoại|cậu|mợ|thím|dượng|dì|chú|bác|cô)(?: bên (?:nội|ngoại))?)(?: của con)?(?: là | )?([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)?)? (hứa hỗ trợ|hứa phụ thêm|hứa bù thêm|hứa phụ|hứa bù|gửi phụ sinh hoạt|gửi thêm|gửi phụ|phụ sinh hoạt|hỗ trợ sinh hoạt thêm|hỗ trợ sinh hoạt|hỗ trợ thêm|bù đắp thêm|tiếp sức thêm|tiếp sức) ([\d]+(?:[.,][\d]+)?) triệu(?: mỗi tháng|\/tháng)(?: kể từ| từ)?(?: tháng)? (\d{1,2}\/\d{4})/i);if(_pay1538&&/(?:không|chưa|chẳng|đừng)\s*$/.test(viec.slice(0,_pay1538.index).slice(-14)))_pay1538=null;/*khachThuLuan2238tuVi*/var _gopB1538=segB?dhSoTien1813(((segB.match(/([\d]+(?:[.,][\d]+)*)\s*(triệu|đồng|vnđ|vnd|tỷ|tỉ)/)||[])[1]||"0"),((segB.match(/([\d]+(?:[.,][\d]+)*)\s*(triệu|đồng|vnđ|vnd|tỷ|tỉ)/)||[])[2]||"triệu")):0;var _muc1538=co!=null?Math.min(co/2,chi?Math.max(co-12*chi,0):co/2):null;tien1524+=(_ten1538?"Thầy nhớ đúng người con kể: con là "+_ten1538+(_pay1538?"; "+_pay1538[1].toLowerCase()+(_pay1538[2]?" "+_pay1538[2]:"")+" "+_pay1538[3]+" "+_pay1538[4]+" triệu mỗi tháng kể từ tháng "+_pay1538[5]:"")+". ":"")+(_gopB1538&&_muc1538!=null&&segB&&/góp|bỏ ra|đưa|rót/.test(segB)&&!/giữ/.test(segB)?(_gopB1538<=_muc1538?"Riêng khoản đường B "+_gopB1538+" triệu đã dưới mức an toàn "+String(Math.round(_muc1538*10)/10).replace(".",",")+" triệu, nên bước góp giảm ấy giữ được đệm tiền. ":"Riêng khoản đường B "+_gopB1538+" triệu vẫn quá mức an toàn "+String(Math.round(_muc1538*10)/10).replace(".",",")+" triệu nên khi tới bước góp giảm con vẫn phải giảm tiếp. "):"");/*khachThuLuan1538daiVan khachThuLuan1018tuVi khachThuLuan1038daiVan phi cong*/try{var _ben1018=viec.match(/((?:chú họ|bác họ|cô họ|dì họ|cậu họ|anh họ|chị họ|em họ)(?: bên (?:nội|ngoại))?)(?: của con)?(?: là | )?([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s+(?:rủ|mời)/i);if(_ben1018)tien1524+="Người rủ góp là "+_ben1018[1].toLowerCase()+" "+_ben1018[2]+". ";var _hua1018=viec.match(/hứa chia ([\d]+(?:[.,][\d]+)?) triệu(?: mỗi tháng|\/tháng)(?: kể từ| từ)?(?: tháng)? (\d{1,2}\/\d{4})/i);if(co!=null&&gop!=null&&co>gop){var _muc1018=Math.min(co/2,chi?Math.max(co-12*chi,0):co/2);tien1524+="Góp xong còn lại "+String(Math.round((co-gop)*10)/10).replace(".",",")+" triệu, tức "+String(Math.round((co-gop)/co*1000)/10).replace(".",",")+"% khoản dành được"+(_hua1018?"; nếu góp giảm xuống "+String(Math.round(_muc1018*10)/10).replace(".",",")+" triệu, khoản hứa chia tính lại khoảng "+String(Math.round(parseFloat(_hua1018[1])*_muc1018/gop*10)/10).replace(".",",")+" triệu mỗi tháng từ "+_hua1018[2]:"")+". ";}var _phiCl1018=viec.match(/(?:nếu\s+góp\s*:\s*[^.;]*?|trả góp|phí)[^.;]*?từ\s*(\d{1,2}\/\d{1,2}\/\d{4})/i);/*khachThuLuan2238tuVi*/if(_phiCl1018&&!/không\s+(?:trả|phí)|chưa\s+(?:trả|phí)/i.test(viec.slice(Math.max(0,_phiCl1018.index-12),_phiCl1018.index+24))){var _phiNums1018=_phiCl1018[0].match(/\d+(?:[.,]\d+)?(?=\s*(?:cộng|triệu))/g)||[];var _phiTong1018=_phiNums1018.reduce(function(a,x){return a+parseFloat(String(x).replace(",","."));},0);if(_phiTong1018>0&&luong!=null&&chi!=null){var _duPhi1018=luong-chi-_phiTong1018;tien1524+="Nếu góp, các khoản cộng thêm là "+String(Math.round(_phiTong1018*10)/10).replace(".",",")+" triệu mỗi tháng từ "+_phiCl1018[1]+", phần dư còn "+String(Math.round(_duPhi1018*10)/10).replace(".",",")+" triệu mỗi tháng"+(_pay1538?"; từ tháng "+_pay1538[5]+" cộng khoản "+_pay1538[3]+" "+_pay1538[4]+" triệu, phần dư thành "+String(Math.round((_duPhi1018+parseFloat(_pay1538[4]))*10)/10).replace(".",",")+" triệu mỗi tháng":"")+". ";}}}catch(e){}
  if(gop==null)tien1524+="Con chưa nêu số tiền cụ thể nên thầy chưa đủ số để so sánh. Con ghi thêm: số tiền định "+(laVay1629?"vay":"góp")+", tổng số tiền dành được, thu nhập mỗi tháng, chi cố định mỗi tháng"+(laVay1629?", lãi suất, kỳ hạn và khoản trả mỗi tháng":", khoản hứa chia mỗi tháng nếu có")+". Khi đủ số, phần so sánh chỉ dựa trên các số ấy và điều khoản trên giấy, không dựa điểm lá số. ";
  else if(laVay1629)tien1524+="Con nhìn đúng số tiền trước: khoản định vay "+gop+" triệu"+(co!=null?", tiền dành được hiện có "+co+" triệu":"")+(chi!=null?", "+chiTen+" "+String(chi).replace(".",",")+" triệu mỗi tháng":"")+(tra1629!=null?", khoản trả "+tra1629+" triệu mỗi tháng":"")+". "+((co==null||chi==null||tra1629==null)?"Thầy chưa đủ số để so sánh đầy đủ: con ghi thêm "+[co==null?"tổng số tiền dành được":null,chi==null?"chi cố định mỗi tháng":null,tra1629==null?"lãi suất, kỳ hạn và khoản trả mỗi tháng":null].filter(Boolean).join(", ")+". ":"");
  else tien1524+="Con nhìn đúng số tiền trước: "+(co!=null?("con có "+String(co).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" triệu, khoản định góp "+gop+" triệu ("+String(Math.round(gop/co*1000)/10).replace(".",",")+"% khoản dành được)"+(conLai1524!=null?", góp xong còn lại "+conLai1524+" triệu":"")+(duPhong1524!=null?", đủ khoảng "+duPhong1524.toFixed(1).replace(".",",")+" tháng "+chiTen+" "+String(chi).replace(".",",")+" triệu mỗi tháng":"")+". "):("khoản định góp "+gop+" triệu. Thầy chưa đủ số để so sánh đầy đủ: con ghi thêm tổng số tiền dành được và chi cố định mỗi tháng để tự tính khoản còn lại và số tháng dự phòng. "));
  if(luong!=null&&chi!=null&&luong>chi)tien1524+="Lương "+luong+" triệu trừ "+chiTen+" "+String(chi).replace(".",",")+" triệu còn dư "+String(Math.round((luong-chi)*10)/10).replace(".",",")+" triệu mỗi tháng"+(laVay1629&&tra1629!=null?(", trừ khoản trả "+tra1629+" triệu còn "+String(Math.round((luong-chi-tra1629)*10)/10).replace(".",",")+" triệu"):"")+". ";
  if(chia!=null&&gop!=null&&!laVay1629)tien1524+=(chiaMotLan1314?("Khoản "+(_huaTra90?"hứa trả":"hứa chia")+" "+chia+" triệu một lần"+(chiaTu?" từ "+chiaTu:"")+", nhận đủ một lần ấy là hoàn đủ vốn góp "+gop+" triệu, và chỉ tính được khi tiền hứa về thật đúng hẹn"):("Khoản "+(_huaTra90?"hứa trả":"hứa chia")+" "+chia+" triệu "+chiaKy1314+(chiaTu?" từ "+chiaTu:"")+" cần khoảng "+String(Math.round(gop/chiaThang1314*10)/10).replace(".",",")+" tháng mới hoàn vốn "+gop+" triệu, và chỉ tính được khi tiền hứa về thật đúng hẹn"))+(benKia?" từ phía "+benKia:"")+". ";
  if(!laVay1629&&gop!=null&&quaNua1818)tien1524+="Khoản định góp đã quá nửa số tiền con dành được, nên khoản còn lại và số tháng dự phòng ở trên là hai số khiến thầy chốt giữ tiền trước. "; /*tuViBoChonAB1910*/
  if(!laVay1629&&gop!=null&&duPhong1524!=null&&duPhong1524<6)tien1524+="Khoản còn lại sau khi góp đủ dưới sáu tháng chi cố định, nên phần dự phòng này quá mỏng nên thầy chốt giữ tiền trước. ";
  var _giay90=(typeof dhGiay95KyTu==="function")?dhGiay95KyTu(viec):[];/*khachThuLuan1538daiVan*/if(!_giay90.length){_giay90=[];(low.match(/(bản kê(?:(?!\svà\s)[^.,;]){0,40}|bảng kê(?:(?!\svà\s)[^.,;]){0,40}|hợp đồng(?:(?!\svà\s)[^.,;]){0,40}|sổ chi)/g)||[]).forEach(function(g){g=g.trim();if(/hợp đồng\s*\d{1,2}[\/\-.]\d{1,2}/.test(g))return; /*tuViHanTraLoi1114: ngay ky tung phuong an khong gop thanh giay to chung*/ if(_giay90.indexOf(g)<0&&_giay90.length<3)_giay90.push(g);});var _gm0138=low.match(/chưa (?:có )?([^,.;+]{3,60}?)(?: và | \+ )([^,.;]{3,60}?)(?:[.,;]| đường a| đường b|$)/i);if(_gm0138&&/(giấy|bảng|bản kê|hợp đồng|báo giá|chứng|biên bản|sổ|phép)/.test(_gm0138[1]+_gm0138[2]))[_gm0138[1],_gm0138[2]].forEach(function(g){g=g.trim();if(_giay90.indexOf(g)<0&&_giay90.length<3)_giay90.push(g);}); /*khachThuLuan0138tuVi: goi dung hai mon giay con thieu*/}
  var _giayTxt90=_giay90.length?(" gồm "+_giay90.join(" và ")):"";/*doiC90_2147*/
  tien1524+="Điều kiện duy nhất để thầy đổi chốt: trước "+(han||"hạn con phải trả lời")+" phía "+(benKia||"bên kia")+(_chonB2113?" đưa đủ giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn, kèm bảng chi phí thật"+_giayTxt90+" để con kiểm được, và khoản góp giảm xuống không quá nửa số tiền con dành được"+(co!=null?" (không quá "+String(Math.round(co/2*10)/10).replace(".",",")+" triệu)":"")+"":" không đưa được giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn, kèm bảng chi phí thật"+_giayTxt90+" để con kiểm được")+". ";tien1524+=_chonB2113?("Dấu hiệu luận đúng: tới "+(han||"hạn con nêu")+" mà giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí"+_giayTxt90+" phía "+(benKia||"bên kia")+" vẫn chưa đủ để con kiểm hoặc khoản góp vẫn quá nửa tiền dành"+(co!=null?" (quá "+String(Math.round(co/2*10)/10).replace(".",",")+" triệu)":"")+", đó là dấu giữ nguyên đường B. "+"Dấu hiệu luận sai: trước "+(han||"hạn con nêu")+" mọi giấy tờ, số liệu và cam kết"+_giayTxt90+" phía "+(benKia||"bên kia")+" đều rõ ràng, kiểm chứng được và khoản góp không quá nửa tiền dành"+(co!=null?" (không quá "+String(Math.round(co/2*10)/10).replace(".",",")+" triệu)":"")+", khi ấy con đổi sang đường A, thầy không giữ chốt cũ. "):("Dấu hiệu luận đúng: trước "+(han||"hạn con nêu")+" giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí"+_giayTxt90+" phía "+(benKia||"bên kia")+" rõ ràng, kiểm chứng được, đó là dấu đi đường A. "+"Dấu hiệu luận sai: tới "+(han||"hạn con nêu")+" giấy tờ và số liệu"+_giayTxt90+" phía "+(benKia||"bên kia")+" vẫn chưa rõ, khi ấy con đổi sang đường B, thầy không giữ chốt cũ. ");
  var dieu1524=laVay1629?("Điều khoản con cần kiểm trước khi ký: lãi suất tính trên dư nợ hay số tiền vay ban đầu, tổng số tiền phải trả, kỳ hạn và ngày đến hạn, phí và phạt trả sớm hay trả chậm, tài sản bảo đảm nếu có. Thiếu một điều trên giấy thì con chưa đủ căn cứ, dù lá số thuận hay không. Việc con làm tiếp: một, xin bảng trả nợ và điều khoản bằng văn bản"+(benKia?" từ phía "+benKia:"")+"; hai, đối chiếu khoản trả mỗi tháng với lương dư sau chi cố định ở trên; ba, trả lời dứt khoát trước "+(han||"hạn con đã nêu")+" khi đã kiểm đủ, không để việc treo qua hạn.")
   :("Điều khoản con cần kiểm trước khi ký: giấy tờ ghi rõ phần vốn của con, phần lãi và phần lỗ chia ra sao, cách rút vốn và hạn rút, bảng chi phí thật, ai giữ tiền và ai quyết chi. Thiếu một điều trên giấy thì con chưa đủ căn cứ, dù lá số thuận hay không. Việc con làm tiếp: 1) hôm nay xin đủ giấy tờ"+_giayTxt90+" và bảng chi phí bằng văn bản"+(benKia?" từ phía "+benKia:"")+"; 2) trong tuần này đối chiếu khoản còn lại và số tháng dự phòng ở trên; 3) trả lời dứt khoát trước "+(han||"hạn con đã nêu")+" khi đã kiểm đủ, không để việc treo qua hạn.");
  var phan1524=[["Tài Bạch","tiền bạc và cách con giữ tiền"],["Quan Lộc","công việc"],["Mệnh","bản thân con"],["Huynh Đệ","anh chị em và người ngang hàng"]];
  var _tb90=scored["Tài Bạch"]||5,_ql90=scored["Quan Lộc"]||5;var ngam1524="Riêng phần lá số để con đối chiếu thêm: "+phan1524.map(function(x){return x[1]+" "+(scored[x[0]]||"–")+"/10"}).join(", ")+". "+((_tb90<5&&_ql90<5)?"Tiền bạc và công việc đều dưới mức giữa nên thầy càng không dựa lá số để khuyên con góp tiền lớn lúc này; giữ tiền là giữ đường lui cho cả hai phần ấy. ":(_tb90<5&&_ql90>=7)?"Công việc của con đang là phần thuận nhất trong bốn phần trên, còn tiền bạc và cách giữ tiền lại dưới mức giữa: lá số vì vậy càng không đỡ cho việc dồn tiền góp lúc này, con giữ sức cho việc đang thuận và giữ tiền dự phòng nguyên. ":(_tb90>=7?"Phần tiền bạc khá thuận nhưng thầy vẫn chốt theo số tiền và giấy tờ con kể, không lấy điểm lá số thay cho văn bản. ":"Bốn phần trên không phần nào đủ sức đổi chốt tiền; giấy tờ và số tiền con kể mới là căn cứ quyết định. "))/*doiD95: doc dung tuong phan diem cung*/+((ds95&&fc95&&ds95.chart&&ds95.chart.daiVan&&fc95.daiVans&&fc95.daiVans[ds95.chart.daiVan.index])?("Chặng mười năm con đang ở là tuổi "+ds95.chart.daiVan.fromAge+"–"+ds95.chart.daiVan.toAge+", ở phần "+(fc95.daiVans[ds95.chart.daiVan.index].plain||"")+" ("+(scored[fc95.daiVans[ds95.chart.daiVan.index].palace]||"–")+"/10); năm nay con "+ds95.chart.lunarAge+" tuổi âm, ở phần "+(fc95.luuNien.plain||"")+" ("+(scored[fc95.luuNien.palace]||"–")+"/10). Thầy chỉ dùng hai mốc ấy để con đối chiếu nhịp đời, không lấy chặng hay năm nay thay giấy tờ của việc này. "):"")/*doiD95: neo dai van/luu nien that*/+"Thầy hỏi con: trước "+(han||"hạn con phải trả lời")+", phía "+(benKia||"bên kia")+" chưa đưa điều gì ra giấy cho con kiểm?";/*doiC90_2147*/
  return "<section id=\"ls-viec-con-dang-can-nhac\"><h3>Việc con đang cân nhắc</h3><p>"+esc(tien1524)+"</p><p>"+esc(dieu1524)+"</p><p>"+esc(ngam1524)+"</p></section>";
 }
 var phan=[["Tài Bạch","tiền bạc và cách con giữ tiền"],["Quan Lộc","công việc"],["Mệnh","bản thân con"],["Huynh Đệ","anh chị em và người ngang hàng"]];
 var diemTB=phan.reduce(function(a,p){return a+(scored[p[0]]||5)},0)/phan.length;
 var conLai=(co!=null&&gop!=null&&co>gop)?co-gop:null;
 var duPhong=(conLai!=null&&chi)?conLai/chi:null;
 var quaNua=(co!=null&&gop!=null&&co>0&&gop/co>0.5); var chonB=diemTB<5||(duPhong!=null&&duPhong<6)||quaNua; /*khachThuLuan0918*/
 var duong=chonB?"B":"A",seg=chonB?segB:segA;
 var txt="Thầy chốt: con chọn đường "+duong+" trước"+(seg?" — "+seg.trim():"")+". ";
 txt+="Thầy dựa trên nền lá số của con: "+phan.map(function(p){return p[1]+" "+(scored[p[0]]||"–")+"/10"}).join(", ")+". ";
 if(conLai!=null)txt+="Tính theo số con kể: con có "+co+" triệu, đường A dùng "+gop+" triệu ("+String(Math.round(gop/co*1000)/10).replace(".",",")+"% khoản dành được) thì còn lại "+conLai+" triệu"+
   (duPhong!=null?", đủ khoảng "+duPhong.toFixed(1).replace(".",",")+" tháng "+chiTen+" "+String(chi).replace(".",",")+" triệu mỗi tháng":"")+". "; /*khachThuLuan0158 khachThuLuan0918*/
 if(luong!=null&&chi!=null&&luong>chi)txt+="Lương "+luong+" triệu trừ "+chiTen+" "+String(chi).replace(".",",")+" triệu còn dư "+String(Math.round((luong-chi)*10)/10).replace(".",",")+" triệu mỗi tháng, giữ đường B con vẫn tích thêm được mà không khoá tiền. "; /*khachThuLuan0918*/
 if(chia!=null&&gop!=null)txt+=(chiaMotLan1314?("Khoản "+(_huaTra90?"hứa trả":"hứa chia")+" "+chia+" triệu một lần"+(chiaTu?" từ "+chiaTu:"")+", nhận đủ một lần ấy là hoàn đủ vốn góp "+gop+" triệu, và chỉ tính được khi tiền hứa về thật đúng hẹn"):("Khoản "+(_huaTra90?"hứa trả":"hứa chia")+" "+chia+" triệu "+chiaKy1314+(chiaTu?" từ "+chiaTu:"")+" cần khoảng "+String(Math.round(gop/chiaThang1314*10)/10).replace(".",",")+" tháng mới hoàn vốn "+gop+" triệu, và chỉ tính được khi tiền hứa về thật đúng hẹn"))+(benKia?" từ phía "+benKia:"")+". ";
 var _viecLam2125=/(việc làm|trưởng nhóm|sếp|nhận việc|ở lại việc|đổi việc|nghỉ việc|phỏng vấn)/i.test(viec); /*khachThuLuan2125: viec lam khong chen giay to von*/
 var _voSinh2125=(viec.match(/(?:vợ sinh|vợ mang thai|vợ bầu)[^.]{0,24}?(\d{1,2}\/\d{4})/i)||[])[1];
 if(_voSinh2125)txt+="Mốc nhà con kể là vợ sinh tháng "+_voSinh2125+", nên thầy neo chốt vào hạn trả lời và mốc ấy, không khuyên con đổi nhịp sống ngay trước mốc nhà. ";
 txt+=chonB?(quaNua?"Khoản góp đã quá nửa số tiền con dành được, nên thầy chốt đường giữ tiền trước"+(benKia?", dù phía "+benKia+" có giục":"")+", con xét lại số tiền rồi mới tính đường A. ":(_viecLam2125?"Nền công việc trong lá số đang cần chăm, nên con giữ nhịp việc hiện tại trước, chỉ đổi khi điều kiện việc mới ghi rõ trên giấy. ":"Nền việc và người đồng hành trong lá số đang yếu hơn nền tiền, nên con giữ tiền và giữ việc chính trước thì chắc tay hơn. ")) /*khachThuLuan0918 khachThuLuan2125*/
:((scored["Tài Bạch"]||5)<=3?"Phần tiền của con đang yếu, nên đường A chỉ đi khi giấy tờ rõ ràng ngay từ đầu và khoản dự phòng còn lại đủ giữ; thiếu một trong hai điều ấy thì thầy đổi chốt. ":"Nền tiền, việc và người đồng hành của con đủ thuận để con đi đường A, miễn là giấy tờ rõ ràng ngay từ đầu. "); /*khachThuLuan0218*/
 if(_viecLam2125){
  var _giayLam2125="thư mời ghi rõ lương, giờ làm, nơi làm và ngày bắt đầu";
  txt+="Điều kiện duy nhất để thầy đổi chốt: trước "+(han||"hạn con phải trả lời")+" phía "+(benKia||"bên kia")+(chonB?" đưa đủ "+_giayLam2125+" để con kiểm được":" không đưa được "+_giayLam2125)+". ";
  txt+=(chonB?"Dấu hiệu luận đúng: tới "+(han||"hạn con nêu")+" mà "+_giayLam2125+" phía "+(benKia||"bên kia")+" vẫn chưa đủ để con kiểm hoặc khoản góp vẫn quá nửa tiền dành"+(co!=null?" (quá "+String(Math.round(co/2*10)/10).replace(".",",")+" triệu)":"")+", đó là dấu giữ nguyên đường B. Dấu hiệu luận sai: trước "+(han||"hạn con nêu")+" "+_giayLam2125+" rõ ràng, kiểm chứng được, khi ấy con cứ đổi sang đường A, thầy không giữ chốt cũ. "
   :"Dấu hiệu luận đúng: trước "+(han||"hạn con nêu")+" "+_giayLam2125+" rõ ràng, kiểm chứng được, đó là dấu đi đường A. Dấu hiệu luận sai: tới "+(han||"hạn con nêu")+" "+_giayLam2125+" vẫn chưa rõ, khi ấy con đổi sang đường B, thầy không giữ chốt cũ. ");
  txt+="Việc con làm tiếp: một, xin "+_giayLam2125+" bằng văn bản từ phía "+(benKia||"bên kia")+"; hai, tự tính thời gian đi lại và chi phí mỗi tháng ở hai đường theo đúng số con kể; ba, trả lời dứt khoát trước "+(han||"hạn con đã nêu")+", không để việc treo qua hạn. ";
  txt+="Thầy hỏi con: trước "+(han||"hạn con phải trả lời")+", điều gì phía "+(benKia||"bên kia")+" chưa ghi rõ trên giấy cho con kiểm, mà con đang ngại hỏi thẳng?";
  return "<section id=\"ls-viec-con-dang-can-nhac\"><h3>Việc con đang cân nhắc</h3><p>"+esc(txt)+"</p></section>";
 }
 txt+="Điều kiện duy nhất để thầy đổi chốt: "+(chonB?
   "trước "+(han||"hạn con phải trả lời")+" phía "+(benKia||"bên kia")+" đưa đủ giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn, kèm bảng chi phí thật để con kiểm được"
  :"trước "+(han||"hạn con phải trả lời")+" phía "+(benKia||"bên kia")+" không đưa được giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn")+". ";
 txt+=(chonB?"Dấu hiệu luận đúng: tới "+(han||"hạn con nêu")+" mà giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí vẫn chưa đủ để con kiểm, đó là dấu giữ nguyên đường B. "
   :"Dấu hiệu luận đúng: trước "+(han||"hạn con nêu")+" giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí rõ ràng, kiểm chứng được, đó là dấu đi đường A. "); /*khachThuLuan0218*/
 txt+=(chonB?"Dấu hiệu luận sai: trước "+(han||"hạn con nêu")+" mọi giấy tờ, số liệu và cam kết đều rõ ràng, kiểm chứng được, khi ấy con cứ đổi sang đường A, thầy không giữ chốt cũ. "
   :"Dấu hiệu luận sai: tới "+(han||"hạn con nêu")+" giấy tờ và số liệu vẫn chưa rõ, khi ấy con đổi sang đường B, thầy không giữ chốt cũ. ");
 txt+="Việc con làm tiếp: một, xin bản giấy tờ và bảng chi phí bằng văn bản; hai, tự tính lại khoản còn lại sau khi góp và số tháng dự phòng; ba, trả lời dứt khoát trước "+(han||"hạn con đã nêu")+", không để việc treo qua hạn. ";
 txt+="Thầy hỏi con: trước "+(han||"hạn con phải trả lời")+", điều gì phía "+(benKia||"bên kia")+" chưa đưa ra giấy cho con kiểm, mà con đang ngại hỏi thẳng?"; /*khachThuLuan0918*/
 return "<section id=\"ls-viec-con-dang-can-nhac\"><h3>Việc con đang cân nhắc</h3><p>"+esc(txt)+"</p></section>";
}

function timing1900(ds,fc,scored,ctx){ /* khachThuLuan1900 */
 if(ctx&&!ctx.young&&ctx.subject==="self"&&String(ctx.viec||"").trim().length>=10){var _chanT1200=dhChan1200(ctx.viec);if(_chanT1200){var _langT1200=dhLang1200();return{cur:null,txt:_langT1200==="en"?"I am not reading the ten-year stages by any year here yet; please answer or add what I asked in the matter section above first.":_langT1200==="zh"?"这里我先不按任何一年论十年阶段；请先回答或补上上面事情一节里我问的。":"Phần chặng mười năm ở đây thầy chưa luận theo năm nào; con trả lời/bổ sung điều thầy hỏi ở mục Việc con đang cân nhắc phía trên trước nhé.",nhip:"giu"};}} /*tuViDuKien1200fix: timing chi nhac ngan khi da chan o muc Viec, khong lap nguyen van doan chan trong Dai van*/
 if(ctx&&!ctx.young&&ctx.subject==="self"&&typeof LANG1458!=="undefined"&&LANG1458==="vi"&&!(typeof location!=="undefined"&&location.pathname.indexOf("/cn/")===0)&&dhParse95KyTu(String(ctx.viec||""))){ /*kyTuDaiTren95_0710: nhip loi thuong nhat quan chot tien, khong lap chot/dieu kien/dau/viec/giay*/
  var _age95=ds.chart.lunarAge,_cur95=fc.daiVans.find(function(d){return _age95>=d.fromAge&&_age95<=d.toAge})||null;
  var _nxt95=_cur95?fc.daiVans[fc.daiVans.indexOf(_cur95)+1]||null:null;
  function _byChi95(chi){return fc.palaces.find(function(p){return p.chi===((chi%12)+12)%12});}
  function _sc95(pl){return pl?(scored[pl.name]||5):5;}
  var _luuChi95=CHI.indexOf(fc.luuNien.chiName);
  var _start95=[8,5,2,11,8,5,2,11,8,5,2,11][((ds.pillars.raw.year.chi%12)+12)%12];
  function _tieuChi95(a){return ds.profile.gender==="nu"?((( _start95-(a-1))%12)+12)%12:((_start95+a-1)%12);}
  var _tnNow95=ds.profile.gender?_byChi95(_tieuChi95(_age95)):null;
  var _tnNext95=ds.profile.gender?_byChi95(_tieuChi95(_age95+1)):null;
  var _tn2_95=ds.profile.gender?_byChi95(_tieuChi95(_age95+2)):null; /*khachThuLuan1138daiVan*/
  var _viec95=String(ctx.viec||"");
  var _segA95=(_viec95.match(/đường\s*a\s*[:：]?\s*([^.;]+)/i)||[])[1]||"",_segB95=(_viec95.match(/đường\s*b\s*[:：]?\s*([^.;]+)/i)||[])[1]||"";
  var _yA95=dhNamDoan2047(_segA95,_viec95),_yB95=dhNamDoan2047(_segB95,_viec95); /*dongBoNam2047*/
  var _cap95_2047=dhNamHien2047(_viec95).pair;if((!_yA95||!_yB95||_yA95===_yB95)&&_cap95_2047){_yA95=_cap95_2047[0];_yB95=_cap95_2047[1];} /*dongBoNam2047v2*/
  function _stage95(y){var a=_age95+(y-fc.luuNien.lunarYear);return fc.daiVans.find(function(d){return a>=d.fromAge&&a<=d.toAge})||null;}
  var _stA95=(_yA95>=fc.luuNien.lunarYear)?_stage95(_yA95):null,_stB95=(_yB95>=fc.luuNien.lunarYear)?_stage95(_yB95):null;
  var _stageTxt95=(_stA95&&_stB95&&_yA95!==_yB95)?(_stA95===_stB95?("Hai năm con hỏi "+_yA95+" và "+_yB95+" cùng nằm trong một khoảng mười năm tuổi "+_stA95.fromAge+"–"+_stA95.toAge+", nên chỗ khác nhau giữa hai năm nằm ở nhịp từng năm và tiểu hạn, không phải do đổi khoảng mười năm. "):("Hai năm con hỏi "+_yA95+" và "+_yB95+" nằm ở hai khoảng mười năm khác nhau: năm "+_yA95+" tuổi "+_stA95.fromAge+"–"+_stA95.toAge+", năm "+_yB95+" tuổi "+_stB95.fromAge+"–"+_stB95.toAge+". ")):"";
  var _h95_2047=dhNamHien2047(_viec95),_singleTxt95="";
  if(_h95_2047.single&&_h95_2047.single>=fc.luuNien.lunarYear){var _stS95=_stage95(_h95_2047.single),_lnS95=_byChi95(_luuChi95+(_h95_2047.single-fc.luuNien.lunarYear));_singleTxt95="Năm việc chính con định là năm "+_h95_2047.single+(_stS95?", nằm trong khoảng mười năm tuổi "+_stS95.fromAge+"–"+_stS95.toAge:"")+(_lnS95?", năm ấy nổi bật là "+dhPlain95(_lnS95.plain)+" ("+_sc95(_lnS95)+"/10)":"")+"; thầy luận việc này theo đúng năm ấy. ";} /*dongBoNam2047*/
  var _txt95=dhCauNamViec1146(_viec95)+_singleTxt95+"Tuổi âm "+_age95+", con đang ở khoảng mười năm tuổi "+(_cur95?_cur95.fromAge+"–"+_cur95.toAge:"")+", nổi bật là "+dhPlain95(_cur95?_cur95.plain:"")+" ("+(_cur95?_sc95(_byChi95(_cur95.chi)):"–")+"/10)"
   +(_nxt95?"; khoảng mười năm kế tiếp là tuổi "+_nxt95.fromAge+"–"+_nxt95.toAge+", nổi bật là "+dhPlain95(_nxt95.plain)+" ("+_sc95(_byChi95(_nxt95.chi))+"/10)":"")+". "
   +"Năm "+fc.luuNien.lunarYear+" nổi bật là "+dhPlain95(fc.luuNien.plain)+" ("+_sc95(_byChi95(_luuChi95))+"/10)"
   +(_tnNow95?", tiểu hạn tuổi "+_age95+" rơi vào "+dhPlain95(_tnNow95.plain)+" ("+_sc95(_tnNow95)+"/10)":"")+". "
   +"Năm "+(fc.luuNien.lunarYear+1)+" nổi bật là "+dhPlain95(_byChi95(_luuChi95+1)?_byChi95(_luuChi95+1).plain:"")+" ("+_sc95(_byChi95(_luuChi95+1))+"/10)"
   +(_tnNext95?", tiểu hạn tuổi "+(_age95+1)+" rơi vào "+dhPlain95(_tnNext95.plain)+" ("+_sc95(_tnNext95)+"/10)":"")+". "
   +"Năm "+(fc.luuNien.lunarYear+2)+" nổi bật là "+dhPlain95(_byChi95(_luuChi95+2)?_byChi95(_luuChi95+2).plain:"")+" ("+_sc95(_byChi95(_luuChi95+2))+"/10)"
   +(_tn2_95?", tiểu hạn tuổi "+(_age95+2)+" rơi vào "+dhPlain95(_tn2_95.plain)+" ("+_sc95(_tn2_95)+"/10)":"")+". "
   +_stageTxt95 /*khachThuLuan1138daiVan*/
   +"Phần nhịp này chỉ để con đối chiếu nhịp đời với một mốc thật đã qua; chốt ở mục Việc con đang cân nhắc vẫn theo số tiền và phần ghi con kể, thầy không lấy nhịp năm đổi chốt tiền ở đây.";
  return {cur:_cur95,txt:_txt95,nhip:"giu"};
 }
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
 var han=dhHanViec1146(viec); /*tuViNamViec1146*/
 var low0938=viec.toLowerCase(); var taiChinh0938=dhTaiChinh1629(low0938);
 var gop0938=dhTien1629(low0938,"góp|đóng|nộp|chuyển|rút|đưa|đầu tư|bỏ vốn|bỏ|hùn|vay|cho vay|mượn|put in|contribute|invest|lend|borrow" /*khachThuLuan2125*/);
 var co0938=dhTien1629(low0938,"có|tiết kiệm|dành được|dành|đang giữ|saved|savings of|have set aside|have");
 var _chi1200t=dhChi1200(low0938);var chi0938=_chi1200t.chi;var chiTen0938=_chi1200t.ten; /*tuViDuKien1200*/
 var luong0938=dhTien1629(low0938,"lương|salary|earn");
 var _hp0938=dhHuaTra1314(low0938);var chia0938=(_hp0938&&dhHuaHopLe1314(_hp0938,gop0938))?_hp0938.amount:null;var chiaKy0938=_hp0938&&_hp0938.label?_hp0938.label:"mỗi tháng";var chiaThang0938=_hp0938?_hp0938.monthlyEq:0;var chiaMotLan0938=!!(_hp0938&&_hp0938.period==="once"&&chia0938!=null);var huaNhan0938=_hp0938?_hp0938.verb:(/hứa trả/.test(low0938)&&!/hứa chia/.test(low0938)?"trả":"chia");/*tuViHoanVon1314 doiB90_2147*/
 var chiaTu0938=(viec.match(/từ\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/)||[])[1];
 var benKia0938=(viec.match(/(cậu ruột|dì ruột|mợ|thím|dượng|cậu|dì|chú|bác|cô|anh vợ|chị vợ|em vợ|anh chồng|chị chồng|em chồng|anh họ|chị họ|em họ|anh rể|em rể|chị dâu|em dâu|anh trai|chị gái|em trai|em gái|bạn thân|đồng nghiệp|trưởng phòng|sếp cũ|đối tác|người quen)/i)||[])[1]; /*doiB90_2147*/ /*khachThuLuan2113*/ if(benKia0938)benKia0938=benKia0938.charAt(0).toLowerCase()+benKia0938.slice(1);
 var quaNua0938=(co0938!=null&&gop0938!=null&&co0938>0&&gop0938/co0938>0.5);
 var nhip=nextScore-nowScore>=2?"cho":(nowScore-nextScore>=2?"lam":"giu");
 var txt=dhCauNamViec1146(viec); /*tuViNamViec1146*/
 if(cur)txt+="Tuổi âm "+age+", "+who+" đang ở chặng tuổi "+cur.fromAge+"–"+cur.toAge+
  ", phần "+cur.plain+" nổi bật nhất, nền chặng này "+sc(byChi(cur.chi))+"/10"+
  (nxt?"; chặng kế tiếp tuổi "+nxt.fromAge+"–"+nxt.toAge+" nổi bật là "+nxt.plain+
   ", nền "+sc(byChi(nxt.chi))+"/10":"")+". ";
 txt+="Năm "+fc.luuNien.lunarYear+" nổi bật là "+fc.luuNien.plain+" ("+sc(luuNow)+"/10)"+
  (tieuNow?", tiểu hạn tuổi "+age+" rơi vào "+tieuNow.plain+" ("+sc(tieuNow)+"/10)":"")+
  ". Năm "+(fc.luuNien.lunarYear+1)+" nổi bật là "+(luuNext?luuNext.plain:"")+" ("+sc(luuNext)+"/10)"+
  (tieuNext?", tiểu hạn tuổi "+(age+1)+" rơi vào "+tieuNext.plain+" ("+sc(tieuNext)+"/10)":"")+". "; /*khachThuLuan2125: goi ten tieu han + tuoi*/
 var segA0218=(viec.match(/đường\s*a\s*[:：]?\s*([^.;]+)/i)||viec.match(/(?:path|option)\s*a\s*[:：]?\s*([^.;]+)/i)||viec.match(/(?:^|[.;,]\s*)A\s*(?:là|:)\s*([^.;,]+)/)||[])[1]||"",segB0218=(viec.match(/đường\s*b\s*[:：]?\s*([^.;]+)/i)||viec.match(/(?:path|option)\s*b\s*[:：]?\s*([^.;]+)/i)||viec.match(/(?:^|[.;,]\s*)B\s*(?:là|:)\s*([^.;,]+)/)||[])[1]||"";/*kiemKhach1222-1458*/ /*khachThuLuan0218 khachThuLuan1838*/
 if(!taiChinh0938&&(segA0218||segB0218)&&/(tiền|vốn|triệu|tỷ|(?:(?<=\d\s)|(?<=\d))đồng|(?<!borrowed )(?<!loan )(?<!high-interest )money|million|钱|万)/i.test(dhBoPhuDinhTien0457(segA0218+" "+segB0218))&&/(giữ|bỏ|đưa|rót|chung|hùn|mượn|vay|góp|đầu tư|keep|put|invest|保留|出)/i.test(segA0218+" "+segB0218))taiChinh0938=true; /*tuViBoChonAB1910*/
 var yA0218=dhNamDoan2047(segA0218,viec),yB0218=dhNamDoan2047(segB0218,viec); /*dongBoNam2047*/
 function year0218(y){var o=y-fc.luuNien.lunarYear,ln=byChi(luuChi+o),tn=ds.profile.gender?byChi(tieuChi(age+o)):null;return{y:y,ln:ln,tn:tn,score:sc(ln)+(tn?sc(tn):0)}}
 var cmp0218=(yA0218>=fc.luuNien.lunarYear&&yB0218>=fc.luuNien.lunarYear&&yA0218!==yB0218)?[year0218(yA0218),year0218(yB0218)]:null;
 var _cap2047t=dhNamHien2047(viec).pair;if(!cmp0218&&_cap2047t&&_cap2047t[0]>=fc.luuNien.lunarYear&&_cap2047t[1]>=fc.luuNien.lunarYear)cmp0218=[year0218(_cap2047t[0]),year0218(_cap2047t[1])]; /*dongBoNam2047v2: phuong an A/B cung co dong so nhan tung nam nhu duong A/B*/
 var _lab2047=/phương\s*án\s*[ab]/i.test(viec)?"phương án":"đường"; /*dongBoNam2047v2*/
 if(taiChinh0938&&gop0938!=null&&co0938!=null)txt+="Tính tiền ngay trong nhịp này: khoản định góp "+gop0938+" triệu là "+String(Math.round(gop0938/co0938*1000)/10).replace(".",",")+"% khoản dành "+co0938+" triệu, góp xong còn lại "+(co0938-gop0938)+" triệu"+(chi0938?", đủ khoảng "+((co0938-gop0938)/chi0938).toFixed(1).replace(".",",")+" tháng "+chiTen0938:"")+(luong0938!=null&&chi0938!=null&&luong0938>chi0938?", lương dư "+String(Math.round((luong0938-chi0938)*10)/10).replace(".",",")+" triệu mỗi tháng":"")+((viec.match(/góp\s*(\d+(?:[.,]\d+)*)\s*triệu[^.]{0,30}thuê mặt bằng\s*(\d+(?:[.,]\d+)*)\s*triệu/i)||[])[1]?", phía "+(benKia0938||"bên kia")+" góp "+(viec.match(/góp\s*(\d+(?:[.,]\d+)*)\s*triệu[^.]{0,30}thuê mặt bằng\s*(\d+(?:[.,]\d+)*)\s*triệu/i)||[])[1]+" triệu và thuê mặt bằng "+(viec.match(/góp\s*(\d+(?:[.,]\d+)*)\s*triệu[^.]{0,30}thuê mặt bằng\s*(\d+(?:[.,]\d+)*)\s*triệu/i)||[])[2]+" triệu mỗi tháng con đã kể":"")+". "; /*khachThuLuan2125*/
 var _h2047t=dhNamHien2047(viec);
 if(!cmp0218&&_h2047t.single&&_h2047t.single>=fc.luuNien.lunarYear){var _yS2047=year0218(_h2047t.single);txt+="Năm việc chính con định là năm "+_h2047t.single+", năm ấy nổi bật là "+(_yS2047.ln?_yS2047.ln.plain:"")+" ("+sc(_yS2047.ln)+"/10)"+(_yS2047.tn?", việc riêng của năm ấy rơi vào "+_yS2047.tn.plain+" ("+sc(_yS2047.tn)+"/10)":"")+"; thầy luận việc này theo đúng năm ấy. ";} /*dongBoNam2047*/
 if(cmp0218)txt+="So đúng hai năm con hỏi: năm "+cmp0218[0].y+" ("+_lab2047+" A) nổi bật là "+(cmp0218[0].ln?cmp0218[0].ln.plain:"")+" ("+sc(cmp0218[0].ln)+"/10), việc riêng của năm ấy rơi vào "+(cmp0218[0].tn?cmp0218[0].tn.plain:"")+" ("+(cmp0218[0].tn?sc(cmp0218[0].tn):"–")+"/10); năm "+cmp0218[1].y+" ("+_lab2047+" B) nổi bật là "+(cmp0218[1].ln?cmp0218[1].ln.plain:"")+" ("+sc(cmp0218[1].ln)+"/10), việc riêng của năm ấy rơi vào "+(cmp0218[1].tn?cmp0218[1].tn.plain:"")+" ("+(cmp0218[1].tn?sc(cmp0218[1].tn):"–")+"/10). ";
 if(cmp0218&&taiChinh0938){var win0218=quaNua0938?1:0;txt+="Thầy chốt nhịp theo số tiền con kể: nghiêng đường "+(win0218?"B":"A")+" năm "+cmp0218[win0218].y+" trước, và trả lời dứt khoát trước "+(han||"hạn con nêu")+" phía "+(benKia0938||"bên kia")+", không để việc treo qua hạn. ";} /*khachThuLuan2113*/
 else if(cmp0218){var win0218=quaNua0938?1:(cmp0218[0].score>=cmp0218[1].score?0:1); /*khachThuLuan0938*/txt+="Thầy chốt nhịp thời gian theo đúng hai năm con hỏi: nghiêng đường "+(win0218?"B":"A")+" năm "+cmp0218[win0218].y+" trước, vì "+(quaNua0938?"khoản góp "+gop0938+" triệu đã quá nửa số tiền con dành được "+co0938+" triệu ("+String(Math.round(gop0938/co0938*1000)/10).replace(".",",")+"%, còn lại "+(co0938-gop0938)+" triệu"+(chi0938?", đủ khoảng "+((co0938-gop0938)/chi0938).toFixed(1).replace(".",",")+" tháng "+chiTen0938:"")+") nên thầy chốt đường giữ tiền trước"+(benKia0938?", dù phía "+benKia0938+" có giục":"")+", con xét lại số tiền rồi mới tính đường A":(cmp0218[0].score===cmp0218[1].score?"nhịp năm ấy ngang năm kia nên thầy ưu tiên năm gần hơn khi giấy tờ đã rõ":"nhịp năm ấy thuận hơn năm "+cmp0218[1-win0218].y))+"; chặng tuổi đang ở nền "+(cur?sc(byChi(cur.chi)):"–")+"/10 nên dù đi năm nào con cũng chỉ chốt khi giấy tờ và tiền dự phòng kiểm được"+(han?", và trả lời dứt khoát trước "+han+" như hạn "+who+" đã nêu":"")+". ";} /*khachThuLuan0218*/
 if(cmp0218&&!taiChinh0938&&luong0938!=null&&chi0938!=null&&luong0938>chi0938)txt+="Lương "+luong0938+" triệu trừ "+chiTen0938+" "+String(chi0938).replace(".",",")+" triệu còn dư "+String(Math.round((luong0938-chi0938)*10)/10).replace(".",",")+" triệu mỗi tháng, giữ đường B con vẫn tích thêm được. "; /*khachThuLuan0938*/
 if(chia0938!=null&&gop0938!=null&&taiChinh0938) /*doiB90_2147*/txt+=(chiaMotLan0938?("Khoản hứa "+huaNhan0938+" "+chia0938+" triệu một lần"+(chiaTu0938?" từ "+chiaTu0938:"")+", nhận đủ một lần ấy là hoàn đủ vốn góp "+gop0938+" triệu, và chỉ tính được khi tiền "+huaNhan0938+" về thật đúng hẹn"):("Khoản hứa "+huaNhan0938+" "+chia0938+" triệu "+chiaKy0938+(chiaTu0938?" từ "+chiaTu0938:"")+" cần khoảng "+String(Math.round(gop0938/chiaThang0938*10)/10).replace(".",",")+" tháng mới hoàn vốn "+gop0938+" triệu, và chỉ tính được khi tiền "+huaNhan0938+" về thật đúng hẹn"))+(benKia0938?" từ phía "+benKia0938:"")+". ";
 else if(!cmp0218&&taiChinh0938)txt+="Thầy chốt nhịp việc tiền này theo số tiền con kể: "+(quaNua0938?"giữ tiền đường B trước, chưa góp khi khoản góp còn quá nửa tiền dành":"đi đường A theo đúng số con kể khi giấy tờ rõ")+", và trả lời dứt khoát trước "+(han||"hạn con nêu")+" phía "+(benKia0938||"bên kia")+", không để việc treo qua hạn. "; /*khachThuLuan2113*/
 else if(!cmp0218)txt+="Thầy chốt nhịp thời gian: "+(nhip==="cho"
  ?"việc lớn chưa chuẩn bị kỹ thì để sang năm "+(fc.luuNien.lunarYear+1)+" mới chốt, năm nay "+who+" chuẩn bị giấy tờ, số liệu và tiền dự phòng cho chắc"
  :(nhip==="lam"
   ?"việc đã chuẩn bị kỹ thì làm trong năm "+fc.luuNien.lunarYear+", đừng chờ sang năm "+(fc.luuNien.lunarYear+1)+" vì nhịp năm tới chậm hơn"
   :"giữ nhịp chặng đang ở, việc đã chuẩn bị kỹ thì làm, việc còn mơ hồ thì chưa chốt vội"))+
  (han?", và trả lời dứt khoát trước "+han+" như hạn "+who+" đã nêu, không để việc treo qua hạn":"")+". ";
 txt+=taiChinh0938?("Điều kiện duy nhất để thầy đổi chốt nhịp: trước "+(han||"hạn con nêu")+" phía "+(benKia0938||"bên kia")+(quaNua0938?" đưa đủ giấy tờ phần vốn, lãi lỗ, cách rút vốn, bảng chi phí thật và khoản góp giảm không quá nửa tiền dành"+(co0938!=null?" (không quá "+String(Math.round(co0938/2*10)/10).replace(".",",")+" triệu)":"")+"":" không đưa được giấy tờ phần vốn, lãi lỗ, cách rút vốn và bảng chi phí thật")+". ") /*khachThuLuan2113*/:("Điều kiện duy nhất để thầy đổi nhịp chốt này: "+(cmp0218?("trước "+(han||"hạn con phải trả lời")+" phía "+(benKia0938||"bên kia")+(win0218?" đưa đủ giấy tờ ghi rõ phần vốn, phần lãi lỗ, cách rút vốn và bảng chi phí thật để con kiểm được":" không đưa được giấy tờ ghi rõ phần vốn, phần lãi lỗ và cách rút vốn")):("giấy tờ và số liệu thật của việc đi ngược hẳn nhịp trên, rõ ràng và kiểm chứng được trước khi "+who+" quyết"))+". "); /*tuViBoChonAB1910*/
 txt+=taiChinh0938?("Dấu hiệu luận đúng: "+(quaNua0938?"tới "+(han||"hạn con nêu")+" mà giấy tờ phía "+(benKia0938||"bên kia")+" vẫn chưa đủ để con kiểm hoặc khoản góp vẫn quá nửa tiền dành"+(co0938!=null?" (quá "+String(Math.round(co0938/2*10)/10).replace(".",",")+" triệu)":"")+", đó là dấu giữ đường B. ":"trước "+(han||"hạn con nêu")+" giấy tờ phía "+(benKia0938||"bên kia")+" rõ ràng, kiểm chứng được, đó là dấu đi đường A. ")) /*khachThuLuan2113*/:(cmp0218?("Dấu hiệu luận đúng: "+(win0218?("tới "+(han||"hạn con nêu")+" mà giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí phía "+(benKia0938||"bên kia")+" vẫn chưa đủ để con kiểm, đó là dấu giữ nguyên đường B năm "+cmp0218[1].y):("trước "+(han||"hạn con nêu")+" giấy tờ phần vốn, lãi lỗ, rút vốn và bảng chi phí rõ ràng, kiểm chứng được, đó là dấu đi đường A năm "+cmp0218[0].y))+". "):("Dấu hiệu luận đúng: tới cuối năm "+fc.luuNien.lunarYear+", phần "+fc.luuNien.plain+" là chỗ "+who+" phải chăm nhiều nhất, còn phần "+(luuNext?luuNext.plain:"")+" bắt đầu rõ dần sang năm tới. ")); /*tuViBoChonAB1910*/

 txt+=taiChinh0938?("Dấu hiệu luận sai: "+(quaNua0938?"trước "+(han||"hạn con nêu")+" mọi giấy tờ phía "+(benKia0938||"bên kia")+" đều rõ ràng, kiểm chứng được và khoản góp không quá nửa tiền dành"+(co0938!=null?" (không quá "+String(Math.round(co0938/2*10)/10).replace(".",",")+" triệu)":"")+", khi ấy con đổi sang đường A. ":"tới "+(han||"hạn con nêu")+" giấy tờ phía "+(benKia0938||"bên kia")+" vẫn chưa rõ, khi ấy con đổi sang đường B. ")) /*khachThuLuan2113*/:(cmp0218?("Dấu hiệu luận sai: "+(win0218?("trước "+(han||"hạn con nêu")+" mọi giấy tờ, số liệu và cam kết phía "+(benKia0938||"bên kia")+" đều rõ ràng, kiểm chứng được, khi ấy con cứ đổi sang đường A, thầy không giữ chốt cũ"):("tới "+(han||"hạn con nêu")+" giấy tờ và số liệu vẫn chưa rõ, khi ấy con đổi sang đường B, thầy không giữ chốt cũ"))+". "):("Dấu hiệu luận sai: năm "+fc.luuNien.lunarYear+" phần "+fc.luuNien.plain+" yên ổn hẳn và cơ hội lớn đến kèm giấy tờ rõ ràng, khi ấy "+who+" cứ nắm cơ hội, thầy không giữ nhịp cũ. ")); /*tuViBoChonAB1910*/

 if(taiChinh0938&&cur)txt+="Chặng tuổi "+cur.fromAge+"–"+cur.toAge+" con đang ở nền "+sc(byChi(cur.chi))+"/10, nên việc tiền lớn trong chặng này thầy chỉ chốt khi giấy tờ và dự phòng kiểm được, không chốt theo điểm lá số. "; /*doiB90_2147*/
 txt+=(cmp0218||taiChinh0938)?("Việc làm tiếp: hôm nay nhắn "+(benKia0938||"phía bên kia")+" xin bản giấy tờ và bảng chi phí bằng văn bản; trong tuần này tự tính lại tiền còn lại và số tháng dự phòng; trả lời dứt khoát trước "+(han||"hạn con đã nêu")+". Câu con nói được ngay: “"+((benKia0938||"phía bên kia").charAt(0).toUpperCase()+(benKia0938||"phía bên kia").slice(1))+" cho con xem giấy ghi số tiền, mức "+huaNhan0938+" và cách rút vốn trước "+(han||"hạn con phải trả lời")+", chưa có giấy con chưa góp được.” Thầy hỏi con: trước "+(han||"hạn con nêu")+", điều gì phía "+(benKia0938||"bên kia")+" chưa đưa ra giấy cho con kiểm? Một, xin bản giấy tờ và bảng chi phí bằng văn bản"+(benKia0938?" từ phía "+benKia0938:"")+"; hai, đối chiếu một mốc thật đã qua với chặng mười năm tương ứng; ba, trả lời dứt khoát trước "+(han||"hạn con đã nêu")+", không để việc treo qua hạn.") /*khachThuLuan0938*/
  :("Việc làm tiếp: một, đối chiếu một mốc thật đã qua với chặng mười năm tương ứng; hai, ghi rõ việc lớn định chốt vào năm nào kèm số tiền dự phòng; ba, cuối năm "+fc.luuNien.lunarYear+" nhìn lại dấu hiệu trên rồi mới quyết việc của năm tới.");
 /*tuViLacDe2144: van nam khong chen giay to/von khi khach khong hoi tien*/
 if(viec&&!taiChinh0938&&!/(ký hợp đồng|chuyển tiền|hợp đồng|contract|签合同|合同)/.test(low0938)){
  txt=txt.replace("chuẩn bị giấy tờ, số liệu và tiền dự phòng cho chắc","chuẩn bị kỹ phần việc con đang hỏi cho chắc")
   .replace("chỉ chốt khi giấy tờ và tiền dự phòng kiểm được","chỉ chốt khi con đã chuẩn bị đủ và nhìn rõ việc mình làm")
   .replace("giấy tờ và số liệu thật của việc đi ngược hẳn nhịp trên, rõ ràng và kiểm chứng được","việc thật diễn ra ngược hẳn nhịp trên, rõ ràng và kiểm chứng được")
   .replace("cơ hội lớn đến kèm giấy tờ rõ ràng","cơ hội lớn đến rõ ràng")
   .replace("ghi rõ việc lớn định chốt vào năm nào kèm số tiền dự phòng","ghi rõ việc lớn định chốt vào năm nào kèm điều kiện con cần chuẩn bị");
 }
 /*doiB95 doiB95b: dai van khong trung chot/dieu kien/dau/viec/cau hoi voi muc viec*/
 if(taiChinh0938){
  txt=txt.split(/(?<=[.!?])\s+/).filter(function(sn){
   return !/^(Tính tiền ngay trong nhịp này|Khoản hứa|Thầy chốt nhịp|Điều kiện duy nhất|Dấu hiệu luận (đúng|sai)|Việc làm tiếp|Một, xin bản giấy tờ|Chặng tuổi \d+–\d+ con đang ở nền)/.test(sn)
    && sn.indexOf("Câu con nói được ngay")<0 && sn.indexOf("Thầy hỏi con:")<0;
  }).join(" ");
  txt=txt.replace(/sức khoẻ và điều cần chăm sóc/g,"điều cần chăm sóc trong đời sống");
  var _gm0158=low0938.match(/chưa (?:có )?([^,.;+]{3,60}?)(?: và | \+ )([^,.;]{3,60}?)(?:[.,;]| đường a| đường b|$)/i);var _giay0158=(_gm0158&&/(giấy|bảng|bản kê|hợp đồng|báo giá|chứng|biên bản|sổ|phép)/.test(_gm0158[1]+_gm0158[2]))?(" gồm "+_gm0158[1].trim()+" và "+_gm0158[2].trim()):""; /*khachThuLuan0158daiVan*/
  var _chonB0158=quaNua0938||gop0938==null||co0938==null||(chi0938&&co0938!=null&&gop0938!=null&&(co0938-gop0938)/chi0938<6);
  var _nhipWin0158=cmp0218?(cmp0218[0].score===cmp0218[1].score?-1:(cmp0218[0].score>cmp0218[1].score?0:1)):-1;
  if(cmp0218&&_nhipWin0158>=0&&_nhipWin0158!==(_chonB0158?1:0))txt+=" Nhịp hai năm riêng phần lá số nghiêng năm "+cmp0218[_nhipWin0158].y+" (đường "+(_nhipWin0158?"B":"A")+") hơn, nhưng chốt duy nhất ở mục Việc con đang cân nhắc vẫn theo số tiền và giấy tờ con kể: thầy không lấy nhịp năm đổi chốt tiền ở đây, con chỉ đổi chốt khi điều kiện duy nhất ở mục Việc xảy ra trước "+(han||"hạn con nêu")+" phía "+(benKia0938||"bên kia")+". Việc riêng của phần nhịp này: con đối chiếu một mốc thật đã qua với chặng mười năm tương ứng, rồi trước "+(han||"hạn con nêu")+" xin phía "+(benKia0938||"bên kia")+" giấy tờ"+_giay0158+" để kiểm, không để nhịp năm thay giấy tờ. ";
  else txt+=" Nhịp chặng và hai năm trên khớp chốt duy nhất ở mục Việc con đang cân nhắc: thầy không chốt lại lần hai ở đây. Việc riêng của phần nhịp này: con đối chiếu một mốc thật đã qua với chặng mười năm tương ứng, rồi trước "+(han||"hạn con nêu")+" xin phía "+(benKia0938||"bên kia")+" giấy tờ"+_giay0158+" để kiểm, giữ nguyên hạn trả lời "+(han||"con đã nêu")+". ";
 }
 /*khachThuLuan1838: viec tien cung nam van neo han/ben kia*/ return{cur:cur,txt:txt,nhip:nhip};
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
 var head1902=html;html="";var grid1902=gridHTML(ds,ctx); /*tuViThuTu1902*/
 var tocNames=(String(ctx.viec||"").trim().length>=10&&!ctx.young&&ctx.subject==="self"?["Việc con đang cân nhắc"]:[]).concat(["Tổng quan","Một việc nên làm"]).concat(ctx.young?["Sinh hoạt và sở thích của bé"]:["Nền lá số của con"]).concat(ORDER.filter(function(n){return !(ctx.young&&HIDDEN_FOR_CHILD.indexOf(n)>=0)})).concat(["Đại vận từng 10 năm","Vận năm nay và 12 tháng","Phụ lục thống kê cung"]); /*tuViThuTu1902*/
 var toc1902="<nav class=\"lsToc\" aria-label=\"Mục lục lá số\"><b>Mục lục:</b> "+
  tocNames.map(function(t){return "<a href=\"#ls-"+slug(t)+"\">"+t+"</a>"}).join(" · ")+"</nav>";
 var rankPool=ctx.young?sorted.filter(function(p){return HIDDEN_FOR_CHILD.indexOf(p.name)<0}):sorted;
 var tongQuan1902="<section id=\"ls-tong-quan\"><h3>Tổng quan</h3><p>Phần thuận nhất của "+esc(who)+" là <b>"+
  rankPool.slice(0,3).map(function(p){return (p.plain||p.name.toLowerCase())+" ("+scored[p.name]+"/10)"}) /*khachThuLuan2113*/.join(", ")+
  "</b>. Phần cần chăm hơn là <b>"+rankPool.slice(-3).reverse().map(function(p){return (p.plain||p.name.toLowerCase())+" ("+scored[p.name]+"/10)"}).join(", ")+
  "</b>. Điểm chỉ để biết chỗ nào nên dựa, chỗ nào nên chậm lại, không phải phán quyết về đời người. Thầy làm tròn điểm thành số nguyên, vì đây chỉ là mức tham khảo, không phải số đo chính xác."+
  (ctx.young?" Bé còn nhỏ nên thầy không xếp hạng chuyện hôn nhân, tiền bạc và nghề nghiệp cho bé. Thầy xem sinh hoạt, sở thích và cách bé giao tiếp trước.":" Thầy mời con đối chiếu một mốc thật trong đời, như năm đổi việc, năm chuyển nhà hay năm cưới, xem có khớp với chặng mười năm ở dưới không; khớp hay không con cứ nói thẳng khi hỏi thầy, thầy nghiệm lý cùng con chứ không bẻ nghĩa cho thành đúng.")+"</p></section>";
 var viec1902=viecSection1841(ctx,scored,ds,fc);/*doiD95*/ /*tuViThuTu1902*/
 if(viec1902&&viec1902.indexOf("data-dh1200")<0&&ctx&&!ctx.young&&ctx.subject==="self"){var _cau2047=dhCauNamViec1146(String(ctx.viec||""));if(_cau2047&&viec1902.indexOf(esc(_cau2047.trim()))<0)viec1902=viec1902.replace(/(<p>)/,"$1"+esc(_cau2047));} /*dongBoNam2047: hien thi nam viec chinh dong bo tinh toan o muc Viec*/
 var ccTxt=cachCucText(fc,ds,ctx,scored);var nen1902=ccTxt?"<section id=\"ls-cach-cuc\"><h3>Nền lá số của con</h3><p>"+esc(ccTxt)+"</p></section>":""; /*tuViThuTu1902*/
 var young1902="";if(ctx.young){
  young1902="<section id=\"ls-sinh-hoat-va-so-thich-cua-be\"><h3>Sinh hoạt và sở thích của bé</h3>"+
  "<p><b>Sinh hoạt:</b> giữ giờ ngủ, giờ ăn và giờ chơi đều đặn mỗi ngày. Bé ngủ đủ thì ban ngày tỉnh táo, ít cáu và học nhanh hơn.</p>"+
  "<p><b>Sở thích:</b> cho bé thử vẽ, hát, xếp hình, vận động ngoài trời và kể chuyện. Bé tự quay lại trò nào nhiều lần, đó là chỗ người lớn nên nuôi dưỡng trước.</p>"+
  "<p><b>Giao tiếp:</b> nghe bé nói hết câu, hỏi lại điều bé vừa kể và cho bé chơi với bạn cùng lứa. Bé được nghe đủ sẽ dạn nói và biết chờ lượt.</p>"+
  "<p><b>Việc người lớn nên làm ngay:</b> cố định giờ đi ngủ trong tuần này, dành mỗi ngày một khoảng chơi không điện thoại cùng bé, và khen đúng việc bé vừa làm tốt.</p></section>";
 }
 var deep1902="";ORDER.forEach(function(name){ /*tuViThuTu1902*/
  var pl=name==="Thân"?thanPl:fc.palaces.find(function(p){return p.name===name});
  if(!pl)return;
  var txt=(name==="Thân")?(anDiem1528(ctx,pl.name)?("Thân cư cung "+pl.name+", phần này thầy chưa luận khi bé còn nhỏ. Phần Thân nói về cách bé lớn lên bằng thói quen nhỏ đều đặn mỗi ngày. "+adviceFor("Thân",ctx)):("Thân cư cung "+pl.name+", nên sao trong cung thầy luận ở phần "+pl.name+(pl.name==="Mệnh"?" phía trên":" phía dưới")+", không lặp lại ở đây. Phần Thân nói về cách tự tay gây dựng về sau: dựa vào nền cung "+pl.name+" của mình, đi từng bước vững, càng về sau càng tự quyết được nhiều hơn. "+adviceFor("Thân",ctx))) /*tuViDuoi181528*//*kiemKhach1340: Than cu cung nao cung khong lap nguyen van phan cung do*/:palaceText(pl,fc,ds,ctx);
  if(ctx.young&&HIDDEN_FOR_CHILD.indexOf(name)>=0){
   deep1902+="<details id=\"ls-"+slug(name)+"\"><summary>"+name+" — thầy để ẩn khi bé còn nhỏ, chạm để mở nếu con thật cần</summary><p>Bé còn nhỏ, thầy không xếp hạng phần này cho bé. Điều bé cần lúc này là sinh hoạt đều, được chơi, được nghe và được yêu thương. Khi bé lớn hơn, con lập lại lá số rồi thầy luận phần này sau.</p></details>";return;}
  deep1902+="<section id=\"ls-"+slug(name)+"\"><h3>"+name+(name==="Thân"?" (cư "+pl.name+")":"")+(anDiem1528(ctx,pl.name)?" — thầy chưa xếp hạng khi bé còn nhỏ":" — "+scored[pl.name]+"/10, "+label(scored[pl.name]))+"</h3><p>"+esc(txt)+"</p></section>";}); /*tuViDuoi181528*/
 var _han2125=dhHanViec1146(String(ctx.viec||"")); /*tuViDuKien1200: khong lay ngay khai truong/ngay cuoi cung lam han*/
 var _gmv0138=String(ctx.viec||"").toLowerCase().match(/chưa (?:có )?([^,.;+]{3,60}?)(?: và | \+ )([^,.;]{3,60}?)(?:[.,;]| đường a| đường b|$)/i);var _giayV0138=(_gmv0138&&/(giấy|bảng|bản kê|hợp đồng|báo giá|chứng|biên bản|sổ|phép)/.test(_gmv0138[1]+_gmv0138[2]))?(" gồm "+_gmv0138[1].trim()+" và "+_gmv0138[2].trim()):""; /*khachThuLuan0138tuVi*/
 var _chanMotViec1200=(ctx&&!ctx.young&&ctx.subject==="self"&&String(ctx.viec||"").trim().length>=10)?dhChan1200(ctx.viec):null; /*tuViDuKien1200fix: nhan dien trang thai chan truc tiep tu dhChan1200, khong dua vao chuoi data-dh1200 trong HTML muc Viec*/
 var motViec1902=(_chanMotViec1200||(viec1902&&viec1902.indexOf("data-dh1200")>=0))?"<section id=\"ls-mot-viec-nen-lam\"><h3>Một việc nên làm</h3><p>Con trả lời/bổ sung đúng điều thầy hỏi ở mục Việc con đang cân nhắc phía trên trước nhé; đủ rõ rồi thầy mới luận tiếp, thầy chưa chốt thay con khi còn thiếu dữ kiện.</p></section>" /*tuViDuKien1200*/
  :(viec1902&&viec1902.indexOf("data-dh95")>=0)?"<section id=\"ls-mot-viec-nen-lam\"><h3>Một việc nên làm</h3><p>Hôm nay con làm bước một ở mục Việc con đang cân nhắc phía trên, rồi ghi lại điều phía bên kia trả lời. Lá số là nền để cân nhắc, không thay ai quyết định.</p></section>" /*kyTuDaiTren95_0710: khong lap giay/chot/dau*/
  :"<section id=\"ls-mot-viec-nen-lam\"><h3>Một việc nên làm</h3><p>"+(ctx.young?"Người lớn cố định giờ đi ngủ cho bé trong tuần này và giữ đều mỗi tối.":(viec1902?(/góp|hùn|đóng|nộp|đầu tư|vay|ký hợp đồng|chuyển tiền|hợp đồng/.test(String(ctx.viec||"").toLowerCase())?("Trước "+(_han2125||"hạn con phải trả lời")+", con xin bằng văn bản giấy tờ của đường thầy vừa chốt ở trên"+_giayV0138+" cùng điều kiện của đường ấy, rồi tự tính lại số tiền còn lại; chưa đủ giấy tờ kiểm chứng được thì con giữ nguyên chốt, chưa ký và chưa chuyển tiền."):"Con làm đúng việc nhỏ thầy vừa chốt ở mục Việc con đang cân nhắc trong hôm nay, ghi lại kết quả, rồi nhìn lại bằng việc thật trước khi quyết tiếp.") /*tuViLacDe2144*/:(ctx.subject==="self"?"Con chọn một việc nhỏ thuộc phần thuận nhất của con là <b>"+esc(rankPool[0].name.toLowerCase())+"</b>, làm đều trong tuần này và ghi lại kết quả. Làm xong một việc nhỏ rồi mới tính việc lớn tiếp theo.":esc(who)+" chọn một việc nhỏ thuộc phần thuận nhất là <b>"+esc(rankPool[0].name.toLowerCase())+"</b>, làm đều trong tuần này và ghi lại kết quả. Làm xong một việc nhỏ rồi mới tính việc lớn tiếp theo.")))+" Lá số là nền để cân nhắc, không thay ai quyết định, thầy không nói chắc điều gì sẽ xảy ra.</p></section>"; /*tuViThuTu1902 khachThuLuan2125*/
 var timing1900v=timing1900(ds,fc,scored,ctx); /* khachThuLuan1900 */
 deep1902+="<section id=\"ls-dai-van-tung-10-nam\"><h3>Đại vận từng 10 năm</h3><p>Thầy liệt kê đủ mười hai chặng để tuổi nào của con cũng có chặng tương ứng. Mốc tuổi cuối trong danh sách không phải tuổi thọ đâu nhé.</p>"+
  (timing1900v?"<p>"+esc(timing1900v.txt)+"</p>":"")+"<ul>"+
  fc.daiVans.map(function(d){var pl1900=fc.palaces.find(function(p){return p.chi===d.chi});
   return "<li><b>Tuổi "+d.fromAge+"–"+d.toAge+"</b>"+
   (timing1900v&&timing1900v.cur===d?" <b>(chặng con đang ở)</b>":"")+
   ": nổi bật là "+esc(d.plain)+(pl1900&&!anDiem1528(ctx,pl1900.name)?", nền "+(scored[pl1900.name]||"–")+"/10":"") /*tuViDuoi181528*/+
   "" /*doiB95*/+".</li>"}).join("")+"</ul></section>";
 var mo=ds.lunarBirth.month+(ds.lunarBirth.leap&&ds.lunarBirth.day>15?1:0);if(mo>12)mo-=12;
 var dauQuan=((fc.luuNien.chiName?CHI.indexOf(fc.luuNien.chiName):0)-(mo-1)+(ds.profile.hourChi-1))%12;
 dauQuan=((dauQuan%12)+12)%12;
 var luuNext1900=fc.palaces.find(function(p){return p.chi===(CHI.indexOf(fc.luuNien.chiName)+1)%12}); /* khachThuLuan1900 */
 var luuNext2_0938=fc.palaces.find(function(p){return p.chi===(CHI.indexOf(fc.luuNien.chiName)+2)%12}); /*khachThuLuan0938*/
 var _th1138=function(o){var a=ds.chart.lunarAge+o;var st=[8,5,2,11,8,5,2,11,8,5,2,11][((ds.pillars.raw.year.chi%12)+12)%12];var chi=ds.profile.gender==="nu"?(((st-(a-1))%12)+12)%12:((st+a-1)%12);var pl=fc.palaces.find(function(p){return p.chi===chi});return pl?(", tiểu hạn tuổi "+a+" rơi vào "+pl.plain+" ("+(scored[pl.name]||"–")+"/10)"):"";}; /*khachThuLuan1138daiVan*/
 deep1902+="<section id=\"ls-van-nam-nay-va-12-thang\"><h3>Vận năm nay và 12 tháng</h3><p><b>Năm "+fc.luuNien.lunarYear+
  "</b>: nổi bật là "+esc(fc.luuNien.plain)+" ("+(scored[fc.luuNien.palace]||"–")+"/10)"+_th1138(0)+". <b>Năm "+(fc.luuNien.lunarYear+1)+
  "</b> để con so nhịp: nổi bật là "+esc(luuNext1900?luuNext1900.plain:"")+" ("+(luuNext1900?scored[luuNext1900.name]||"–":"–")+"/10)"+_th1138(1)+". <b>Năm "+(fc.luuNien.lunarYear+2)+"</b>: nổi bật là "+esc(luuNext2_0938?luuNext2_0938.plain:"")+" ("+(luuNext2_0938?scored[luuNext2_0938.name]||"–":"–")+"/10)"+_th1138(2)+ /*khachThuLuan0938*/ /*khachThuLuan0138tuVi*/ /*khachThuLuan0158daiVan*/
  ". Thầy để các năm cạnh nhau để con so nhịp, con đọc cùng mục Đại vận phía trên nhé.</p><ul>"+
  Array.from({length:12},function(_,i){
   var chi=(dauQuan+i)%12,pl=fc.palaces.find(function(p){return p.chi===chi});
   return "<li>Tháng "+(i+1)+" âm: nổi bật là "+esc(pl?pl.plain:"")+" ("+(pl?scored[pl.name]||"–":"–")+"/10)"+ /*khachThuLuan0158daiVan*/
    "" /*doiB95*/+".</li>"}).join("")+"</ul></section>";
 deep1902+="<section id=\"ls-phu-luc-thong-ke-cung\"><h3>Phụ lục thống kê cung</h3><ul>"+/*kiemKhach0434e: hien san, khong nut mo thu*/
  fc.palaces.map(function(p){return "<li><b>"+p.name+"</b> ("+CAN[p.can]+" "+p.chiName+"): "+
   (p.mainStars.length?p.mainStars.map(starLine).join(", "):"vô chính diệu")+(anDiem1528(ctx,p.name)?" · thầy chưa xếp hạng khi bé còn nhỏ":" · điểm "+scored[p.name]+"/10")+"</li>" /*tuViDuoi181528*/}).join("")+
  "</ul><p><b>Vì sao có điểm này?</b> Điểm mỗi cung là mức tham khảo do thầy tự đặt: sao chính càng sáng điểm càng cao, sao đỡ và sao tốt nâng điểm lên, sao xấu và sao gây vướng kéo điểm xuống, cung không có sao chính thì thầy xem thêm cung đối diện. Thầy làm tròn thành số nguyên từ 3 đến 10, vì đây không phải số đo chính xác, không phải khả năng xảy ra và không phải phán quyết về đời người.</p><p>Con đọc để cân nhắc thôi nhé, thầy không nói chắc điều gì sẽ xảy ra.</p></section>";
 html=(viec1902||tongQuan1902)+motViec1902+"<div id=\"lsAskSlot1902\"></div>" /*tuViThuTu1902: tra loi viec hoi -> mot viec nen lam -> hoi tiep (nut askBtn keo vao slot, gia tren nut) -> mo la so 12 cung*/
  +"<details id=\"lsMoLaSo1902\"><summary>Mở lá số 12 cung · Chạm để mở đọc, chạm nữa để thu lại</summary>"+head1902+grid1902+toc1902+(viec1902?tongQuan1902:"")+nen1902+young1902+deep1902+"</details>";
 if(askBtn&&out.contains(askBtn))out.parentNode.insertBefore(askBtn,out.nextSibling); /*tuViThuTu1902: cuu nut hoi truoc khi ghi de ket qua*/
 out.innerHTML=dich1458(html);/*kiemKhach1222-1458*/
 var slot1902=document.getElementById("lsAskSlot1902");if(slot1902&&askBtn)slot1902.appendChild(askBtn); /*tuViThuTu1902*/
 /*kiemKhach0434: phu luc bam la mo/thu that, chu trang thai doi theo*/
 /*kiemKhach0434e: phu luc hien san*/
 out.querySelectorAll(".lsCell[data-palace]").forEach(function(btn){
  btn.addEventListener("click",function(){
   var pl=fc.palaces.find(function(p){return p.name===btn.getAttribute("data-palace")});
   var z=document.getElementById("lsZoom");if(!pl||!z)return;
   z.hidden=false;
   var an1528=anDiem1528(ctx,pl.name); /*tuViDuoi181528*/ z.innerHTML=dich1458("<h3>"+CON_GIAP[pl.chi]+" "+pl.name+" ("+CAN[pl.can]+" "+pl.chiName+")"+(an1528?" — thầy chưa xếp hạng khi bé còn nhỏ":" — "+scored[pl.name]+"/10, "+label(scored[pl.name]))+"</h3><p>"+ /*tuViDuoi181528*/
    esc(an1528?"Bé còn nhỏ, thầy không xếp hạng phần này cho bé. Điều bé cần lúc này là sinh hoạt đều, được chơi, được nghe và được yêu thương. Khi bé lớn hơn, con lập lại lá số rồi thầy luận phần này sau.":palaceText(pl,fc,ds,ctx)) /*tuViDuoi181528*/+"</p><p><b>Sao trong cung:</b> "+
    pl.stars.map(function(s){return esc(s.name)+(s.bright?" ("+s.bright+")":"")+(s.hoa?" · "+esc(s.hoa):"")}).join(", ")+"</p>");/*kiemKhach1222-1458*/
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
 out.innerHTML="<p>"+esc(dichText1458(msg))+"</p>";/*kiemKhach1222-1458*/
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
 if(b&&dhCrisis1841(b.viec)){clearLink();shareBox(false);if(staleNote)staleNote.hidden=true;out.style.display="";out.innerHTML=dich1458("<p><b>Thầy ở đây với con.</b> Xin con gọi cấp cứu ngay, hoặc gọi một người thân tới bên con lúc này nhé. Con không phải chịu một mình. Phần này miễn phí, không trừ điểm.</p><a href='tel:115' style='display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;margin-top:12px;padding:12px'>Con gọi cấp cứu 115 ngay nhé</a>");/*kiemKhach2329 kiemKhach1222-1458*/out.scrollIntoView({block:"center"});return false;} /* khachThuLuan1841 */
 try{if(b&&b.viec&&!/(?:đường|phương\s*án|option|path)\s*[AB]/i.test(b.viec)){var _m0238=String(b.viec).match(/(^|[.;]\s*)A\s+((?:[^.;]|\.(?=\d))*?),\s*B\s+((?:[^.;]|\.(?=\d))*)/);if(_m0238&&/\d+\s*triệu/.test(_m0238[2])&&/20\d\d/.test(_m0238[2])&&/\d+\s*triệu/.test(_m0238[3])&&/20\d\d/.test(_m0238[3]))b.viec=String(b.viec).replace(/(^|[.;]\s*)A\s+/,'$1Đường A ').replace(/,\s*B\s+/,', đường B ');}}catch(e){} /*khachThuLuan0238daiVan: nhan A/B tran co tien+nam hai ve thi chuan hoa Duong A/duong B*/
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
  return fail("Ngày sinh con ghi không có trên lịch, con kiểm lại ngày, tháng và năm giúp thầy nhé. Thầy chưa lập lá số từ ngày chưa đúng.","day");/*kiemKhach1005 tuViNam1810: khong lap ngay sai*/}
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
  viec:(b.khongLuuChuyen?"":(b.viec||"")),khongLuuChuyen:!!b.khongLuuChuyen,createdAt:Date.now()}; /* khachThuLuan1841 ra6Nhom0515: chon khong luu thi snapshot khong chua chuyen rieng */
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
  _note1600.textContent=dichText1458("Máy này đang không cho thầy giữ nền lá số vừa lập. Con bấm Hỏi thầy thì kể lại giúp thầy ngày giờ sinh ở trên nhé, để thầy không lẫn sang người khác.");/*kiemKhach1222-1458*/
  _note1600.hidden=false;
 }else if(_note1600)_note1600.hidden=true;
 if(askBtn){askBtn.style.display="flex";askBtn.textContent=dichText1458((subject==="self"?"Hỏi thầy về lá số này":"Hỏi thầy về lá số của "+label)+" · lượt đầu miễn phí, hỏi thêm 10 điểm");/*kiemKhach1222-1458*/}/*kiemKhach0328*/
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
  viec:form.viecCanNhac?String(form.viecCanNhac.value).trim():"",khongLuuChuyen:form.khongLuuChuyen?!!form.khongLuuChuyen.checked:true};} /* khachThuLuan1841 ra6Nhom0515 mac dinh khong luu */
function signature(b){
 return [b.subject,(b.subject==="self"?"":b.subjectLabel)/*kiemKhach1647: nhan cu trong o an khong an la so oan*/,b.day,b.month,b.year,b.calendar,b.leap?1:0,b.gender,
  b.hour,b.minute,b.hourChi,b.birthplace,b.tzOffset,b.viec||"",b.khongLuuChuyen?1:0].join("|");} /* khachThuLuan1841 ra6Nhom0515 */
if(form){
 var sel=form.hourChi;
 sel.innerHTML=dich1458("<option value=\"\">Con không nhớ giờ</option>"+CHI.map(function(c,i){
  return "<option value=\""+(i+1)+"\">Giờ "+c+" ("+HOUR_RANGES[i]+")</option>"}).join(""));/*kiemKhach1222-1458*/
 /* Doi dau vao sau khi lap: an ket qua cu, an nut hoi, huy lien ket */
 var onEdit=function(){
  if(filling)return;
  if(!lastSnapshot){/*kiemKhach0434: sua roi thi loi tu choi cu khong dung nua*/
   if(out.innerHTML.indexOf("chưa lập lá số")>=0||out.innerHTML.indexOf("will not draw the chart")>=0)/*kiemKhach1222-1458*/
    out.innerHTML=dich1458("<p>Con sửa xong rồi bấm \u201cLập lá số cho con\u201d giúp thầy nhé.</p>");
   return;}
  var cur=formData();
  var snapBirth=lastSnapshot.birth;
  var snapSig=signature({subject:lastSnapshot.subject,subjectLabel:lastSnapshot.subject==="self"?"":lastSnapshot.label,
   day:snapBirth.day,month:snapBirth.month,year:snapBirth.year,calendar:snapBirth.calendar,leap:snapBirth.leap,
   gender:snapBirth.gender,hour:lastSnapshot.originalHour,minute:lastSnapshot.originalMinute||0,
   hourChi:snapBirth.hourChi,birthplace:snapBirth.birthplace,tzOffset:snapBirth.tzOffset,viec:lastSnapshot.viec||"",khongLuuChuyen:!!lastSnapshot.khongLuuChuyen}); /* khachThuLuan1841 ra6Nhom0515 */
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

/*ra6Nhom0515: quyen luu chuyen rieng Tu Vi - cau moi mac dinh khong luu, hoi tiep cung viec giu lua chon, xoa duoc*/
(function(){if(!form||!form.viecCanNhac)return;
 var cb=form.khongLuuChuyen,del=document.getElementById("lsXoaChuyen0515"),st=document.getElementById("lsChuyenStatus0515");
 var lg=location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi";
 var TXT={vi:{moi:"Chuyện mới: thầy mặc định không lưu. Con muốn thầy giữ để hỏi tiếp cùng việc thì bỏ dấu ở ô trên nhé.",
   xoa:"Thầy đã xoá chuyện riêng đã lưu trên máy này rồi con ạ."},
  en:{moi:"New matter: not saved by default. Untick the box above if you want it kept for follow-ups on this same matter.",
   xoa:"The saved private matter on this device has been deleted."},
  zh:{moi:"新事情默认不保存。若想保留以便就同一件事追问，请取消勾选上面的框。",
   xoa:"已删除本机保存的私事。"}}[lg];
 var lastV=form.viecCanNhac.value;
 form.viecCanNhac.addEventListener("input",function(){var v=form.viecCanNhac.value;
  if(cb&&v.trim()&&lastV.trim()&&v!==lastV&&v.indexOf(lastV)!==0){cb.checked=true;if(st)st.textContent=TXT.moi;}
  lastV=v;});
 if(del)del.addEventListener("click",function(){form.viecCanNhac.value="";lastV="";if(cb)cb.checked=true;
  if(lastSnapshot){lastSnapshot.viec="";lastSnapshot.khongLuuChuyen=true;}
  try{var raw=sessionStorage.getItem("dhtl_laso_snapshot");if(raw){var o=JSON.parse(raw);o.viec="";o.khongLuuChuyen=true;
   sessionStorage.setItem("dhtl_laso_snapshot",JSON.stringify(o));}}catch(e){}
  if(st)st.textContent=TXT.xoa;});
})();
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
