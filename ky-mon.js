/* Kỳ Môn Độn Giáp — chuyển bàn, sách bổ. kyMon2125 */
(function(root){
'use strict';
/*tuViNhacHan1530: han viet chu/so thong nhat mot bo doc ngay ba tieng (vi thang chu/so, en thang chu, cn nien-nguyet-nhat, iso, dd/mm/yyyy); ngay khong co that thi khong hien loi nhac, cam NaN/cuon thang; trich han chu chi khi co ngu canh han/tra loi, ngay khai truong/ghi chu/sinh khong phai han*/
function dhDocHan1530(han){
 var s=String(han||"").trim().toLowerCase();if(!s)return null;
 var d=null,m=null,y=null,mm;
 var THANG_CHU={"một":1,"hai":2,"ba":3,"tư":4,"bốn":4,"năm":5,"sáu":6,"bảy":7,"tám":8,"chín":9,"mười":10,"mười một":11,"mười hai":12,"giêng":1,"chạp":12};
 var MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12,january:1,february:2,march:3,april:4,june:6,july:7,august:8,september:9,october:10,november:11,december:12};
 if((mm=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/))){d=+mm[1];m=+mm[2];y=+mm[3];}
 else if((mm=s.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})$/))){y=+mm[1];m=+mm[2];d=+mm[3];}
 else if((mm=s.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/))){y=+mm[1];m=+mm[2];d=+mm[3];}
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
function dhHanChu1530(text){
 var t=String(text||"");
 var re=/(\d{1,2}\/\d{1,2}\/\d{4}|\d{4}-\d{1,2}-\d{1,2}|20\d\d年\d{1,2}月\d{1,2}日|\d{1,2}\s+tháng\s+(?:\d{1,2}|mười\s+hai|mười\s+một|mười|một|hai|ba|tư|bốn|năm|sáu|bảy|tám|chín|giêng|chạp)\s+năm\s+20\d\d|\d{1,2}(?:st|nd|rd|th)?\s+(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+20\d\d|(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+\d{1,2}(?:st|nd|rd|th)?,?\s+20\d\d)/gi,m;
 while((m=re.exec(t))!==null){
  var d=m[1],i=m.index;
  var start=Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf(";",i-1),t.lastIndexOf("!",i-1),t.lastIndexOf("?",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1),t.lastIndexOf("；",i-1))+1;
  var pre=t.slice(start,i).slice(-72);if(pre.trim().length<14&&!/trả lời|phản hồi|hạn|deadline|due|quyết|chốt|ký|nộp|khai|reply|decide|截止|期限|回复/i.test(pre)){var s2=Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf("!",i-1),t.lastIndexOf("?",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1))+1;pre=t.slice(s2,i).slice(-72);}var post=t.slice(i+d.length,i+d.length+36).split(/[!?。；;,:—–(，\n]|\s-\s|\s+(?:rồi|và|nhưng|then|and|but|sau đó|đồng thời|also)\s+|\.(?=\s|$|[A-ZÀ-Ỹa-zà-ỹ])/i)[0]; /*tuViNhacHan1530: post cat ranh menh de, khong tran sang menh de han ke tiep*/
  if(/ghi\s*chú|ghi\s*nhớ|note|reminder|备注|记下|ngày sinh|sinh ngày|born|出生/i.test(pre))continue;
  var preClause=pre.split(/[,;:—–(，]|\s-\s|\s+(?:rồi|và|nhưng|then|and|but|sau đó|đồng thời|also)\s+/i).pop();if(preClause.trim().length<14&&!/trả lời|phản hồi|hạn|deadline|due|quyết|chốt|ký|nộp|khai|mở|bắt đầu|cưới|reply|decide|截止|期限|回复/i.test(preClause))preClause=pre; /*tuViNhacHan1530: ngu canh han chi trong menh de chua ngay*/
  var reply=/trả lời|phản hồi|reply|respond|answer|回复|答复/i.test(preClause);
  var limit=/hạn|deadline|due|截止|期限/i.test(preClause.replace(/hạn chế|giới hạn|hạn hán|vô hạn|due to/gi,"")); /*tuViNhacHan1530: han che/gioi han/due to khong phai han tra loi*/
  var before=/trước|before|by\s*$|前\s*$|之前/i.test(preClause.slice(-28));
  var decide=/quyết định|chốt|ký|nộp|decide|sign|submit|决定|签|提交/i.test(preClause);
  var event=/khai\s*trương|mở\s*(quán|cửa hàng|tiệm|chi nhánh)|khai nghiệp|bắt đầu|đi làm|cưới|kết hôn|sinh con|sinh trước|sinh ngày|opening|open(?:ing)?\s+(?:date|day|on)|launch|start(?:ing)?\s+(?:date|on)|wedding|开业|开店|开张|结婚|开始/i.test(preClause);
  var _neg=(preClause+" "+t.slice(i+d.length,i+d.length+48)).match(/(?:không cần thiết|chưa cần thiết|không nhất thiết|không cần|chưa cần|chưa phải|khỏi cần|khỏi|chẳng cần|đừng|không nên|không|do not need to|do not have to|do not|aren't required to|isn't required to|isn't needed|don't need to|don't have to|don't|not required to|should not|must not|never|no need to|need not|不要|不用|无需|不必|请勿|不需要)\s*(?:phải\s*|to\s*)?(?:trả lời|phản hồi|reply|respond|回复|答复)/i)||(preClause+" "+t.slice(i+d.length,i+d.length+48)).match(/(?:no reply[^.]{0,20}(?:is needed|is required|needed|required)|(?:a reply|reply|respond|trả lời)[^.]{0,20}(?:isn't needed|isn't required|not required|not needed))/i)||(preClause+t.slice(i+d.length,i+d.length+48)).match(/(?:不用|无需|不必|请勿|不要|不需要)[\s\S]{0,30}(?:回复|答复)/);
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
  {promise:true,re:/(hứa\s*(trả|chia)|hứa|promis\w*(?:\s+to)?(?:\s+(pay|share|repay))?|承诺|答应)([^0-9]{0,30}?)([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|triệu|tr|billion|million|亿|万)/g},
  {promise:false,re:/(trả lại|hoàn lại|trả(?!\s*lời|\s*góp)|chia(?!\s*sẻ)|repay|pay back|pay|share|dividend|payout|分红|支付|还)([^0-9]{0,24}?)([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|triệu|tr|billion|million|亿|万)/g}];
 var cands=[];
 pats.forEach(function(p){var m;while((m=p.re.exec(t))!==null){
  var verb=m[1],between=m[m.length-3]||"",amtRaw=m[m.length-2],unit=m[m.length-1];
  if(/trả lời|reply|答复|góp|đầu tư|contribute|invest|出资|投入/.test(between))continue;
  if(verb==="还"&&/^款/.test(between))continue;
  if(/^(hứa|promis|承诺|答应)/.test(verb)&&/^(trả lời|reply)/.test(between.trim()))continue;
  var amtStart=m.index+m[0].indexOf(amtRaw);
  var payer=payerOf(m.index,p.promise);
  if(payer==="self")continue; /*con tra/hua tra la khoan con phai tra, khong phai tien hua nhan*/
  var amount=parseFloat(amtRaw.replace(",","."));
  if(unit==="tỷ"||unit==="billion")amount*=1000;else if(unit==="亿")amount*=100;else if(unit==="万")amount*=0.01;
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
 var han=dhHanChu1530(v)||''; /*tuViNhacHan1530*/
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

/*kyTuDaiTren95_0710: the tat dinh Ky Mon/lap ban + Tu Vi/la so + Dai van/tieu han/van nam A/B tien tieng Viet phia trang - ap ho Tarot/Xin xam/Giac mo/Con so >95 (calc du, giay nguyen van gach noi x5 dieu kien/dau dung/dau sai/viec/cau hoi, ten/viec/ben kia/han neo than, dau hieu mo hinh dich loi thuong soi dung ca, cam thuat ngu cung/cua/sao/chang/dai van/tieu han tho mat khach, nhip thoi gian nhat quan chot tien, khong echo cat, khong bia moc, khong gan tam ly, mot chot nhat quan, dieu kien B so moi, hai duong tinh lai, dung mot cau khong chac 100% + dong AI, assert render cam khuon loi/marker/thuat ngu). Khong A/B tien/phu dinh tien giu duong cu.*/
function dhBoPhuDinhTien95KyTu(s){/*watchdogPhuDinh0512: phu dinh tien chi ap cho y/cau chua no, khong ap ca doan; y sau hoi ro gop von van tinh tien*/
 s=String(s||"");
 var negRe=/(không|đừng|chẳng|chớ)(\s+(muốn|cần|thích))?\s+(bàn|nói|hỏi|nhắc|đề cập|tư vấn|luận|xem|kể|thảo luận)[^.;!?]{0,18}?(tiền bạc|tài chính|góp vốn|góp tiền|đầu tư|học phí|chuyển tiền|ký hợp đồng|tiền|vốn)/i;
 var negRe2=/(không|đừng)\s+(về|chuyện)\s+(tiền bạc|tài chính|tiền)/i;
 var negEn=/\b(don't|do not|never)\b[^.;!?]{0,24}?\b(money|finance|financial|investment|investing|tuition)\b/i;
 var negEn2=/\b(no|not)\s+(talk|talking|mention|discussion|about)\b[^.;!?]{0,14}?\b(money|finance|financial|investment|tuition)\b/i;
 var negCn=/(不要|别|不用|不想|无需|禁止)[^。；！？]{0,12}?(钱|金钱|财务|投资|出资|学费)/;
 function isNeg(x){return negRe.test(x)||negRe2.test(x)||negEn.test(x)||negEn2.test(x)||negCn.test(x);}
 function strip(x){return x.replace(/góp vốn|góp tiền|hùn vốn|hùn tiền|chung vốn|bỏ vốn|rót vốn|rút vốn|đầu tư|vay tiền|cho vay|chuyển tiền|ký hợp đồng|hợp đồng|tiền bạc|tài chính|học phí|tiền thuê|chi cố định|ngân sách|chi phí|số tiền|khoản tiền|tỷ đồng|triệu|lương|thu nhập|tiền|vốn|money|finance|financial|investment|investing|invest|tuition|contribute|borrow|lend|loan|金钱|财务|投资|出资|学费|贷款|借钱|钱/gi," ");}
 /* tach y: dau cau, phay, xuong dong, lien tu doi y nhung/but/tuy nhien/但是 */
 var parts=s.split(/(?=[.;!?。；！？\n])|(?<=,)|(?=\s(?:nhưng|tuy nhiên|but|however)\b)|(?=但是|可是|不过)/i);
 var prevNeg=false,out=[];
 for(var i=0;i<parts.length;i++){
  var seg=parts[i];
  if(isNeg(seg)){out.push(strip(seg));prevNeg=true;continue;}
  var t=seg.trim().toLowerCase();
  var newIntent=/^(nhưng|tuy nhiên|but|however|但是|可是|不过)/.test(t)||/(nên|có nên|thì sao|thế nào|should|whether|要不要|该不该|吗|？|\?)/.test(t);
  /* y ke tiep chi la danh sach noi tiep y phu dinh (vd "khong ban tien, tai chinh va gop von") thi van phu dinh; y hoi ro thi khong */
  var rest=t.replace(/góp vốn|tiền bạc|tài chính|học phí|đầu tư|money|finance|financial|tuition|investment|investing|钱|财务|投资|学费|và|với|and|or|和|与/g," ").replace(/[^a-zà-ỹ一-鿿 ]/gi," ").trim();
  var listOnly=prevNeg&&!newIntent&&t.length>0&&t.length<=40&&/(tiền|vốn|tài chính|học phí|đầu tư|money|finance|tuition|investment|钱|财务|投资|学费)/.test(t)&&!/\d/.test(t)&&(rest===""||rest.split(/\s+/).length<=1);
  if(listOnly){out.push(strip(seg));continue;}
  out.push(seg);prevNeg=false;
 }
 return out.join("");
}

function dhSach95KyTu(s){return String(s||"").replace(/\/\*[\s\S]*?\*\//g," ").replace(/\b(?:khachThuLuan|kiemKhach|doi[A-E])\w*/g," ").replace(/\s+/g," ").trim();}
function dhGiay95KyTu(t){ /*khachThuLuan1118tuViv2*/
 var seg=String(t||"").split("Việc con đang cân nhắc:").pop();
var _gq0338=[];var _mq0338;var _rq0338=/"([^"]{8,220})"/g;while((_mq0338=_rq0338.exec(seg))!==null){var _g0338=_mq0338[1].trim();if(/^(bản|giấy|hợp đồng|biên bản|báo giá|bảng|sổ|phiếu|chứng từ|quyết định|thông báo|hóa đơn|hoá đơn|thư|email|đơn|ủy quyền)/i.test(_g0338)){_g0338=_g0338.charAt(0).toLowerCase()+_g0338.slice(1);if(_gq0338.indexOf(_g0338)<0)_gq0338.push(_g0338);}}if(_gq0338.length)return _gq0338.slice(0,3);/*khachThuLuan0338conSo: giay ngoac kep nguyen van*/
var _gq2038=[];var _mq2038;var _rq2038=/"([^"]{8,220})"/g;while((_mq2038=_rq2038.exec(seg))!==null){var _g2038=_mq2038[1].trim();if(/^(bản|giấy|hợp đồng|biên bản|báo giá|bảng|sổ|phiếu|chứng từ|quyết định|thông báo|hóa đơn|hoá đơn|thư|email|đơn|ủy quyền)/i.test(_g2038)){_g2038=_g2038.charAt(0).toLowerCase()+_g2038.slice(1);if(_gq2038.indexOf(_g2038)<0)_gq2038.push(_g2038);}}if(_gq2038.length)return _gq2038.slice(0,3);/*khachThuLuan2038conSo: giay ngoac kep nguyen van*/
 var head="(?:bản xác nhận|bản cam kết|bản thỏa thuận|bản thoả thuận|giấy chứng nhận|giấy đăng ký|giấy công bố|giấy phép|giấy hẹn|sổ đỏ|sổ hồng|hợp đồng|bảng báo giá|bảng dự toán|bảng kê|bản kê|bảng giá|báo giá|biên bản|quyết định|thông báo|hoá đơn|hóa đơn|chứng từ|phiếu kiểm nghiệm|phiếu kiểm định|phiếu xét nghiệm|phiếu thu|sổ chi|sổ sách|thư mời|email xác nhận)";
 var re=new RegExp(head+"(?:(?:\\s*,\\s+|\\s+[-–]\\s+|\\s+)(?!(?:chưa|đã|thì|rồi|để|kèm|ghi|còn|sẽ|mà|nên|nhưng|trước(?=\\s+(?:ngày|tháng|năm|hạn\\s+(?:trả|con|phải)))|cho(?!\\s+(?:thuê|vay|mượn))|khi(?!\\s+(?:cần|thiết|khách|hàng|lô|máy|kho|xưởng|tiền|giấy|hợp đồng|mẻ|hạt|hàng hoá|hàng hóa)(?:\\s|$|[.,;])))(?:\\s|$|[.,;]))(?!(?:và)\\s+(?:giấy|hợp đồng|bảng|bản|sổ|biên bản|quyết định|thông báo|hoá đơn|hóa đơn|chứng từ|phiếu|thư mời|email)(?:\\s|$))[0-9A-Za-zÀ-ỹ]+(?:[-–][0-9A-Za-zÀ-ỹ]+)*){0,48}"/*khachThuLuan0058giay khachThuLuan1458kyMon*/,"gi");
 var out=[],m;
 while((m=re.exec(seg))!==null){
  var g=dhSach95KyTu(m[0]).replace(/\s+(?:rồi|để|kèm|ghi|trước\s+(?:ngày|tháng|năm|hạn\s+(?:trả|con|phải))).*$/,"").trim();/*khachThuLuan1458kyMon*/
  g=g.charAt(0).toLowerCase()+g.slice(1);
  if(g.length>3&&out.indexOf(g)<0)out.push(g);
  if(out.length>=3)break;
 }
 return out;
}
function dhParse95KyTu(story){
 var t=String(story||"");
 if(!/(đường\s*a|a\s*là|a\s*:)/i.test(t)||!/(đường\s*b|b\s*là|b\s*:)/i.test(t))return null;
 if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(dhBoPhuDinhTien95KyTu(t)))return null;
 var matter=t.split("Việc con đang cân nhắc:").pop();
 var s=" "+matter.toLowerCase()+" ";
 function num(re){var m=s.match(re);if(!m)return 0;var v=String(m[m.length-1]);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function fmt(x){var v=Math.round(x*10)/10;if(v>=1000&&v===Math.round(v))return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,".");return String(v).replace(".",",");}/*khachThuLuan0958kyMon*/
 function defOf(X){var m=matter.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:)\\s*(?:là|:)?\\s*((?:[^.;]|\\.(?=\\d))+)","i"));
  if(!m)return"";var d=dhSach95KyTu(m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:).*$/i,""));
  return d.length>140?"":d;}
 var defA=defOf("A"),defB=defOf("B");
 var danh=num(/(?:để dành|dành được|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có|khoản dành)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);if(!danh){var _s2038=(typeof s!=="undefined"?s:(typeof story!=="undefined"?String(story).toLowerCase():""));if(/triệu/.test(_s2038)){var _danhTran2038=_s2038.match(/(?:để dành|dành được|tiết kiệm được|tiết kiệm|khoản dành|có sẵn)(?:\s+được)?\s+([\d]+(?:[.,][\d]+)?)(?=\s*(?:[.,;]|$))/);if(_danhTran2038){var _v2038=String(_danhTran2038[1]);var _n2038=parseFloat(/^\d{1,3}(\.\d{3})+$/.test(_v2038)?_v2038.replace(/\./g,""):_v2038.replace(",","."));if(_n2038>=10)danh=_n2038;}}}/*khachThuLuan2038conSo: de danh so tran trong cum tien trieu van la khoan danh*/
 var gop=num(/(?:hùn vốn|hùn|góp vốn|góp|đóng|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 if(!danh||!gop)return null;
 var luong=num(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var luongNhan=/thu nhập/.test(s)&&!/lương/.test(s)?"thu nhập":"lương";
 var chi=num(/chi cố định[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);var tenChi="chi cố định";{var _s2038c=(typeof s!=="undefined"?s:(typeof story!=="undefined"?String(story).toLowerCase():""));var _cum2038=_s2038c.match(/(?:lương|thu nhập)(?:\s+con)?\s+([\d]+(?:[.,][\d]+)?)\s*,\s*chi cố định(?:\s+con)?\s+([\d]+(?:[.,][\d]+)?)\s*,\s*(?:con\s+)?(?:để dành|dành|tiết kiệm)/);if(_cum2038){var _so2038=function(x){x=String(x);return parseFloat(/^\d{1,3}(\.\d{3})+$/.test(x)?x.replace(/\./g,""):x.replace(",","."));};if(!luong)luong=_so2038(_cum2038[1]);if(!chi)chi=_so2038(_cum2038[2]);}}/*khachThuLuan2038conSo: cum luong/chi so tran co chu con*/if(!chi){var _s0338=(typeof s!=="undefined"?s:(typeof story!=="undefined"?String(story).toLowerCase():(typeof matter!=="undefined"?String(matter).toLowerCase():"")));var _chiTran0338=_s0338.match(/[,;]\s*chi\s+([\d]+(?:[.,][\d]+)*)\s*(?:triệu|đồng|vnđ|vnd)/);if(_chiTran0338&&typeof num==="function")chi=num(/[,;]\s*chi\s+([\d]+(?:[.,][\d]+)*)\s*(?:triệu|đồng|vnđ|vnd)/);if(chi&&typeof tenChi!=="undefined")tenChi="chi";}/*khachThuLuan0338conSo: chi tran sau dau phay*/
 if(!chi){chi=num(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà|nhà con thuê)[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);tenChi=/thuê/.test(s)?"tiền thuê nhà":"tiền nhà";}
 var _hp1314=dhHuaTra1314(s);
 if(_hp1314&&!dhHuaHopLe1314(_hp1314,gop)&&!(typeof kind!=="undefined"&&kind==="nha"))return null; /*tuViHoanVon1314: thieu ky/ai tra/so mo ho hoac mot lan nho hon gop thi khong chot A/B theo so dien bua*/
 var hua=_hp1314&&_hp1314.amount?_hp1314.amount:0;
 var huaKyTxt=_hp1314&&_hp1314.label?_hp1314.label:"mỗi tháng";
 var huaThangEq=_hp1314?_hp1314.monthlyEq:0;
 var huaMotLanDu=!!(_hp1314&&_hp1314.period==="once"&&hua>=gop);
 var huaNhan=/hứa\s*chia|mỗi tháng chia|chia[^.;]*triệu\s*(?:\/|một|mỗi)/.test(s)&&!/hứa\s*trả/.test(s)?"chia":"trả";
 var batDau=((matter.match(/hứa\s*(?:chia|trả)[^.;]*?(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/i)||matter.match(/(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/i)||["",""])[1]);/*khachThuLuan2218kyMon*/
 var ben=((matter.match(/(bạn học cũ|bạn học|bạn cũ|hàng xóm|cậu ruột|dì ruột|em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|bác họ|cô họ|dì họ|cậu họ|chú họ|đối tác|sếp cũ|trưởng phòng|đồng nghiệp|người quen|thím|dượng|cậu|mợ|dì|chú|bác|cô)/i)||["","phía bên kia"])[1]).toLowerCase();
 var _benM0958=matter.match(/((?:[Aa]nh họ|[Cc]hị họ|[Ee]m họ|[Bb]ác họ|[Cc]ô họ|[Dd]ì họ|[Cc]ậu họ|[Cc]hú họ|[Aa]nh trai|[Cc]hị gái|[Ee]m trai|[Ee]m gái|[Aa]nh chồng|[Cc]hị chồng|[Ee]m chồng|[Aa]nh vợ|[Cc]hị vợ|[Ee]m vợ|[Aa]nh rể|[Cc]hị dâu|[Ee]m rể|[Ee]m dâu|[Bb]ạn thân|[Đđ]ối tác|[Đđ]ồng nghiệp|[Nn]gười quen)(?: bên (?:nội|ngoại))?)(?: của con| con)? là ([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)?)(?=[\s,.]|$)/ /*kiemKhach2213kyMon*/);if(_benM0958)ben=_benM0958[1].toLowerCase()+" "+_benM0958[2];/*khachThuLuan0958kyMon*/
 var han=dhHanChu1530(matter)||""; /*tuViNhacHan1530: mot bo trich han chu/so co guard, khong fallback ngay cuoi*/
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var _rel1458="(cậu ruột|dì ruột|bác ruột|cô ruột|bà ngoại|ông ngoại|bà nội|ông nội|mợ họ|thím họ|dượng họ|bạn học cũ|bạn học|cô họ|dì họ|cậu họ|chú họ|bác họ|em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|đồng nghiệp|người quen|cậu|mợ|dì|chú|bác)";var _pay1458=matter.match(new RegExp(_rel1458+"( bên (?:nội|ngoại))?(?: của con| con)?(?: là)?(?: ((?:cô |chú |bác |dì |cậu )?[A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)?))? (hứa )?(hỗ trợ sinh hoạt thêm|hỗ trợ sinh hoạt|hỗ trợ thêm|hỗ trợ|phụ thêm|bù đắp thêm|bù thêm|tiếp sức thêm|tiếp sức) ([\\d]+(?:[.,][\\d]+)?) triệu(?: mỗi tháng|/tháng| một tháng)(?: kể từ| từ)?(?: tháng)? (\\d{1,2}\\/\\d{4})","i"));if(_pay1458&&/(?:không|chưa|chẳng|đừng)\s+(?:hứa\s+)?(?:hỗ trợ|phụ|bù|tiếp sức)/i.test(matter.slice(Math.max(0,_pay1458.index-24),_pay1458.index+_pay1458[0].length)))_pay1458=null;var _payer1458=_pay1458?(_pay1458[1].toLowerCase()+(_pay1458[2]||"")+(_pay1458[3]?" "+_pay1458[3]:"")+" "+(_pay1458[4]||"")+_pay1458[5]+" "+_pay1458[6]+" triệu mỗi tháng kể từ tháng "+_pay1458[7]):"";var _payAmt0958=_pay1458?parseFloat(String(_pay1458[6]).replace(",",".")):0;/*khachThuLuan2218kyMon*//*khachThuLuan0958kyMon*/var _ngayKy1458="";var _dates1458=[...matter.matchAll(/\d{1,2}\/\d{1,2}\/\d{4}/g)];for(var _i1458=0;_i1458<_dates1458.length;_i1458++){var _pre1458=matter.slice(Math.max(0,_dates1458[_i1458].index-48),_dates1458[_i1458].index).split(/[.;]/).pop();if(/ký/i.test(_pre1458)&&_dates1458[_i1458][0]!==han){_ngayKy1458=_dates1458[_i1458][0];break;}}var _gopB1458=(defB&&/góp|bỏ ra|chuyển/.test(defB)&&!/giữ nguyên|chưa góp|không góp/.test(defB))?parseFloat(((defB.match(/([\d]+(?:[.,][\d]+)?)\s*triệu/)||[])[1]||"0").replace(",",".")):0;/*khachThuLuan1458kyMon*/
 var tenM=matter.match(/(?:Con là|con là|Tên con là|con tên là|Con tên)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)(?:\s*[,，]|\s+\d{1,2}\s*tuổi)/)/*khachThuLuan0158kyMon*/
   ||matter.match(/^\s*(?:Thầy xem giúp con một việc ạ:\s*)?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s+\d{1,2}\s*tuổi/);
 var ten=tenM?dhSach95KyTu(tenM[1]):"";
 if(/^(Con|Thầy|Đường|Việc)$/.test(ten))ten="";
 var tuoi=(matter.match(/(\d{1,2})\s*tuổi/)||["",""])[1];
 var viecM=matter.match(/(?:mở|kinh doanh|làm|đầu tư vào|góp vốn vào)\s+([^.,;]{3,50}?)(?:\s+cùng\s|\s+với\s|\s+hứa|,|\.|$)/i);
 var viec=viecM?dhSach95KyTu(viecM[1]).replace(/\s+(?:cùng|với)\s+.*$/,""):"việc con kể";
 if(viec.length>50)viec="việc con kể";
 var giay=dhGiay95KyTu(t);
 var giayTxt=giay.length?giay.join(" và "):"giấy tờ ghi rõ điều đã hứa";
 var conLai=danh-gop,tyLe=gop/danh*100;
 var thangDu=conLai>0&&chi?conLai/chi:0,hoanVon=(hua&&huaThangEq)?gop/huaThangEq:0;
 var du=luong&&chi?luong-chi:0,gayLai=du>0?gop/du:0;
 var mucAnToan=Math.min(danh/2,chi?Math.max(danh-12*chi,0):danh/2);
 var quaNua=tyLe>50,thieuDu=thangDu>0&&thangDu<12,hoanDai=hoanVon>24;
 var chot=(quaNua||thieuDu||hoanDai)?"B":((chi&&thangDu>=12&&(huaMotLanDu||(hoanVon&&hoanVon<=24)))?"A":"B");
 var defChot=chot==="A"?defA:defB;
 var ngayNhac=dhNgayNhac1530(han); /*tuViNhacHan1530*/
 var baMuc="số tiền "+fmt(gop)+" triệu con bỏ ra, thời hạn "+huaNhan+(hua?" "+fmt(hua)+" triệu "+huaKyTxt:"")+(batDau?" từ tháng "+batDau:"")+" và đường rút lui khi việc không đi tiếp";
 var huaMoi=(hua&&gop>mucAnToan)?hua*mucAnToan/gop:0;
 var baMucMoi="số tiền không quá "+fmt(mucAnToan)+" triệu con bỏ ra, thời hạn "+huaNhan+(huaMoi?" "+fmt(huaMoi)+" triệu "+huaKyTxt:"")+(batDau?" từ tháng "+batDau:"")+((hoanVon||huaMotLanDu)?" (mức "+huaNhan+" tính lại theo khoản mới, "+(huaMotLanDu?"nhận đủ một lần là hoàn đủ khoản mới":"khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn")+")":"")+" và đường rút lui khi việc không đi tiếp";
 var _phi0958=[];var _phiRe0958=/(trả góp [^0-9.;]+?|phí [^0-9.;]+?) ([\d]+(?:[.,][\d]+)?) triệu (?:một|mỗi) tháng/g;var _phiM0958;while((_phiM0958=_phiRe0958.exec(matter))!==null){_phi0958.push({label:_phiM0958[1].trim(),amt:parseFloat(_phiM0958[2].replace(",","."))});}
 var _phiTong0958=_phi0958.reduce(function(a,x){return a+x.amt;},0);
 var _phiNgay0958=_phi0958.length?((matter.match(/(?:từ|kể từ) (\d{1,2}\/\d{1,2}\/\d{4})/)||[])[1]||""):"";
 var _phiNote0958=_phi0958.length?("nếu góp, mỗi tháng con còn "+_phi0958.map(function(x){return x.label+" "+fmt(x.amt)+" triệu";}).join(" cộng ")+", tổng "+fmt(_phiTong0958)+" triệu một tháng"+(_phiNgay0958?" từ "+_phiNgay0958:"")+(du?", phần dư "+fmt(du)+" triệu còn "+fmt(du-_phiTong0958)+" triệu mỗi tháng"+(_payAmt0958?", cộng khoản phụ thêm "+fmt(_payAmt0958)+" triệu khi khoản ấy bắt đầu thì dư thành "+fmt(du-_phiTong0958+_payAmt0958)+" triệu mỗi tháng":""):"")):"";/*khachThuLuan0958kyMon*/
 var echo=(ten?ten+(tuoi?", "+tuoi+" tuổi":""):"Con kể rõ việc này"+(tuoi?", con "+tuoi+" tuổi":""))+", việc là "+viec+" cùng "+ben
  +(han?", hạn con phải trả lời là ngày "+han:"")+(_ngayKy1458?", ngày ký đường A là "+_ngayKy1458:"")+(batDau?", tiền hứa "+huaNhan+" bắt đầu từ tháng "+batDau:"")+(_payer1458?"; "+_payer1458:"")+(_phiNote0958?"; "+_phiNote0958:"")+".";/*khachThuLuan0958kyMon*/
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
 var p1="Thầy chốt: con chọn đường "+chot+" trước"+(defChot?" ("+defChot+")":"")+". "+echo+tinh+" "+lyDo
  +" Người quyết là con, thầy chốt theo đúng số con kể.";
 return {story:t,matter:matter,chot:chot,ten:ten,tuoi:tuoi,ben:ben,han:han,moc:moc,viec:viec,giay:giay,giayTxt:giayTxt,
  danh:danh,gop:gop,luong:luong,chi:chi,tenChi:tenChi,hua:hua,huaNhan:huaNhan,huaKyTxt:huaKyTxt,huaThangEq:huaThangEq,huaMotLanDu:huaMotLanDu,batDau:batDau,conLai:conLai,tyLe:tyLe,
  thangDu:thangDu,hoanVon:hoanVon,muc:mucAnToan,quaNua:quaNua,defA:defA,defB:defB,gopB:_gopB1458,ngayNhac:ngayNhac,/*khachThuLuan1458kyMon*/
  baMuc:baMuc,baMucMoi:baMucMoi,huaMoi:huaMoi,p1:p1,fmt:fmt,
  gopTxt:fmt(gop),mucTxt:fmt(mucAnToan),conLaiTxt:fmt(conLai),duPhongMoiTxt:fmt(danh-mucAnToan),
  huaMoiTxt:huaMoi?fmt(huaMoi):""};
}
var DH_MON95={"Khai":"lối mở việc, hợp gặp người quyết và ký phần ghi rõ ràng","Hưu":"lối nghỉ, hợp chờ đợi, dưỡng sức và giữ tiền","Sinh":"lối sinh lời, hợp việc làm ăn khi số liệu đã rõ","Thương":"lối buôn bán dễ va chạm, phần của từng người phải ghi rõ","Đỗ":"lối đóng, việc dễ tắc, hợp giữ kín và phòng thủ","Cảnh":"lối trình bày, hợp nói rõ số trên phần ghi, kỵ phô trương quá mức","Tử":"lối ngưng, việc chưa thông, kỵ chốt việc lớn","Kinh":"lối cần nói rõ, dễ tranh lời, phải kiểm phần ghi thật kỹ"};
var DH_SAO95={"Thiên Bồng":"phần biến động, cần kiểm chứng bằng việc thật","Thiên Nhuế":"phần trì trệ, cần chăm gốc trước khi dấn tới","Thiên Xung":"phần nhanh, hợp việc dứt khoát khi phần ghi đã rõ","Thiên Phụ":"phần văn bản, hợp phần ghi rõ ràng từng mục","Thiên Cầm":"phần giữ trục, hợp việc đi từng bước chắc","Thiên Tâm":"phần cần số liệu rõ trước khi quyết","Thiên Trụ":"phần miệng lưỡi, cần nói rõ bằng phần ghi","Thiên Nhậm":"phần gánh việc dài, tiền về chậm phải tính kỹ","Thiên Anh":"phần danh tiếng, cần giữ nhịp chậm và chắc"};
var DH_THAN95={"Trực Phù":"nơi quyền quyết tụ lại","Đằng Xà":"phần dây dưa, việc dễ vòng vo khó dứt","Thái Âm":"phần ẩn, hợp làm kín và nhờ người sau màn","Lục Hợp":"phần hòa hợp, hợp đàm phán và ký kết","Bạch Hổ":"phần cứng rắn, dễ va chạm quyền lực","Huyền Vũ":"phần mờ, phải coi chừng lời hứa thiếu phần ghi","Cửu Địa":"phần giữ, hợp thủ, tích lũy và chờ thời","Cửu Thiên":"phần bay cao, hợp mở rộng và đi xa"};
function dhPlain95(s){return String(s||"").replace(/nhà cửa và chỗ ở/g,"nhà ở của con").replace(/sức khoẻ và điều cần chăm sóc/g,"điều cần chăm sóc trong đời sống").replace(/sức khỏe và điều cần chăm sóc/g,"điều cần chăm sóc trong đời sống");}
function dhKyTuPara95(kind,c,extra){
 var fmt=c.fmt,ben=c.ben,han=c.han||"hạn con nêu",tenKhach=c.ten?c.ten+", ":"";
 var soiChot=c.chot==="A"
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
  var thuanChung=(b.trucSu==="Sinh"||b.trucSu==="Khai"); /*khachThuLuan1058kyMon: Huu la loi nghi/giu tien, khong xep nhip mo nghieng phia viec*/
  var ngungChung=(b.trucSu==="Tử"||b.trucSu==="Kinh"||b.trucSu==="Đỗ"||b.trucSu==="Hưu"); /*khachThuLuan1058kyMon*/
  var nhipNghieng=(thuanChung&&c.chot==="B")||(ngungChung&&c.chot==="A");
  var nhipTxt=nhipNghieng
   ?(thuanChung?"Nhịp chung của bàn giờ hỏi đang mở, riêng phần nhịp ấy nghiêng về phía việc có lối đi, nhưng chốt vẫn theo số tiền và phần ghi con kể: thầy không lấy nhịp mở đổi chốt tiền ở đây, con chỉ đổi chốt khi điều kiện ở dưới xảy ra trước ngày "+han+"."
     :"Nhịp chung của bàn giờ hỏi đang chậm, riêng phần nhịp ấy nghiêng về phía giữ lại, nhưng chốt vẫn theo số tiền và phần ghi con kể: thầy không lấy nhịp chậm đổi chốt tiền ở đây, con chỉ dừng đường A khi điều kiện ở dưới xảy ra trước ngày "+han+".")
   :"Nhịp chung của bàn giờ hỏi khớp chốt duy nhất ở trên, thầy không chốt lại lần hai ở đây.";
  var phiaViecTxt=(b.canNgayCung===b.canGioCung)
   ?"Phía việc cùng một lối với phía con ở bàn này, thầy không đọc hai lần một dấu hiệu; phía ấy rõ tới đâu phải thấy trên phần ghi điều đã hứa trước ngày "+han+", chưa thấy thì chưa đặt tiền, dù "+ben+" nói việc đang thuận. "
   :"Phía việc là "+(DH_MON95[gio.mon]||"lối cần kiểm chứng bằng việc thật")+", kèm "+(DH_SAO95[gio.sao]||"phần cần kiểm chứng bằng việc thật")+" và "+(DH_THAN95[gio.than]||"phần cần kiểm chứng bằng việc thật")+"; phía ấy rõ tới đâu phải thấy trên phần ghi điều đã hứa trước ngày "+han+", chưa thấy thì chưa đặt tiền, dù "+ben+" nói việc đang thuận. "; /*khachThuLuan1058kyMon*/
  return {para:tenKhach+"thầy lập bàn theo giờ con hỏi cho việc "+c.viec+" cùng "+ben+", bàn đang ở tiết "+b.tiet+". Phía con là "+(DH_MON95[ngay.mon]||"lối cần kiểm chứng bằng việc thật")+", kèm "+(DH_SAO95[ngay.sao]||"phần cần kiểm chứng bằng việc thật")+" và "+(DH_THAN95[ngay.than]||"phần cần kiểm chứng bằng việc thật")+"; soi vào việc thật, phía con thầy đối chiếu với khoản "+fmt(c.gop)+" triệu và dự phòng còn lại "+fmt(c.conLai)+" triệu, phần đệm ấy là chỗ con đứng để quyết, không phải phần đem cược vào lời hứa của "+ben+". "+phiaViecTxt+"Giữa hai phía, "+quanHe+". Nhịp chung của cả bàn là "+(DH_MON95[b.trucSu]||"lối cần kiểm chứng bằng việc thật")+", phần cầm nhịp là "+(DH_SAO95[b.trucPhu]||"phần cần kiểm chứng bằng việc thật")+"; thầy dùng nhịp ấy để nhắc con kiểm đúng điểm việc sẽ chuyển hướng bằng số tiền "+fmt(c.gop)+" triệu và điều đã hứa của "+ben+" trước ngày "+han+", không kiểm bằng lời nói miệng. "+nhipTxt+" Nối phía con, phía việc và nhịp chung lại, "+soiChot+".",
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
  return {para:tenKhach+"thầy đọc lá số cho việc "+c.viec+" cùng "+ben+". Bốn phần thầy soi kỹ nhất là tiền bạc và cách con giữ tiền "+tb+"/10, công việc "+ql+"/10, bản thân con "+menh+"/10 và anh chị em cùng người ngang hàng "+hd+"/10. Phần tiền bạc "+tb+"/10 thầy đối chiếu thẳng với khoản "+fmt(c.gop)+" triệu và dự phòng còn lại "+fmt(c.conLai)+" triệu: điểm ấy nói cách con giữ tiền, không nói khoản góp này sẽ lời. Phần công việc "+ql+"/10 thầy soi vào việc "+c.viec+" trước hạn "+han+": nhịp làm việc của con thuận hay chậm cũng không thay được phần ghi điều đã hứa của "+ben+". Phần bản thân "+menh+"/10 là chỗ con tự quyết, thầy chốt theo đúng số con kể và người quyết vẫn là con. Phần người ngang hàng "+hd+"/10 thầy soi vào "+(ben.indexOf("phía ")===0?ben:"phía "+ben)+": phần của mỗi người phải rõ trên phần ghi, không dựa vào quan hệ quen biết thay điều khoản."
   +(dv?" Khoảng mười năm con đang ở là tuổi "+dv.fromAge+"–"+dv.toAge+", nổi bật là "+dhPlain95(dv.plain)+" ("+(dv.diem||"–")+"/10)":"")
   +(namNay?"; năm nay con "+namNay.tuoi+" tuổi âm, nổi bật là "+dhPlain95(namNay.plain)+" ("+(namNay.diem||"–")+"/10). Thầy chỉ dùng hai mốc ấy để con đối chiếu nhịp đời, không lấy khoảng mười năm hay năm nay thay phần ghi của việc này.":".")
   +" "+canTxt+" Nối bốn phần ấy với khoảng mười năm và năm nay lại, "+soiChot+". Lá số không quyết thay con và thầy không lấy điểm lá số đổi chốt tiền.",
   extra:{nhipNghieng:false}};
 }
 /* daivan: nhip muoi nam + hai nam A/B */
 var yA=parseInt(((c.defA||"").match(/20\d\d/)||[])[0],10),yB=parseInt(((c.defB||"").match(/20\d\d/)||[])[0],10);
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
 return {para:tenKhach+"thầy đọc nhịp mười năm và nhịp từng năm cho việc "+c.viec+" cùng "+ben+"."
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
 var _gd=_hd.match(/giữ đúng ([\d,]+) triệu[^.;]*không quá (?:mức )?([\d,]+) triệu/);
 if(_gd&&parseFloat(_gd[1].replace(",","."))>parseFloat(_gd[2].replace(",",".")))v.push("hai-duong-giu-dung-qua-nguong");
 if(ctx.gop<=ctx.muc&&/giảm[^.;]{0,24}không quá|khoản đã giảm|khoản về không quá/.test(x))v.push("giam-khi-da-duoi-nguong");
 _hd.split(/[.;]/).forEach(function(cl){
  var dm=cl.match(/dự phòng (?:còn lại |tính lại theo khoản mới còn )?([\d,]+) triệu/);
  if(!dm)return;
  var exp=/giảm còn không quá/.test(cl)?(ctx.danh-ctx.muc):ctx.conLai;
  if(Math.abs(parseFloat(dm[1].replace(",","."))-exp)>0.05)v.push("hai-duong-du-phong-lech-calc:"+dm[1]+"!="+exp);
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
 var fmt=c.fmt,ben=c.ben,han=c.han,moc=c.moc,giayTxt=c.giayTxt,chot=c.chot;
 
 var m=dhKyTuPara95(kind,c,extra);if(!m||!m.para)return null;
 if(c.huaMotLanDu)m.para+=" Khoản hứa "+c.huaNhan+" "+fmt(c.hua)+" triệu một lần không phải tiền mỗi tháng; nhận đủ một lần ấy là hoàn đủ vốn góp, không cộng dồn theo tháng."/*hoanVon1442*/;
 var opening=(c.ten?c.ten+", ":"")+(kind==="ky"?"thầy lập bàn theo giờ con hỏi cho việc ":kind==="daivan"?"thầy đọc nhịp mười năm và nhịp từng năm cho việc ":"thầy đọc lá số cho việc ")+c.viec+".";
 var summary="Thầy tóm tắt cho con: Thầy chốt đường "+chot+" trước; "+(kind==="ky"?"bàn lập theo giờ con hỏi":kind==="daivan"?"nhịp mười năm và nhịp từng năm":"lá số của con")+" soi việc này ở mục dưới đây, phần quyết định nằm ở khoản "+fmt(c.gop)+" triệu so với khoản dành "+fmt(c.danh)+" triệu con đã kể.";
 var p2=c.gop>c.muc
  ?"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giảm còn không quá "+fmt(c.muc)+" triệu, dự phòng tính lại theo khoản mới còn "+fmt(c.danh-c.muc)+" triệu và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản tiền còn quá "+fmt(c.muc)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn"+(c.gopB&&c.gopB>c.muc?"; riêng khoản đường B "+fmt(c.gopB)+" triệu vẫn quá mức an toàn "+fmt(c.muc)+" triệu nên khi tới bước góp giảm con vẫn phải giảm tiếp về không quá "+fmt(c.muc)+" triệu":"")/*khachThuLuan1458kyMon*/+"; đường B chỉ thiệt khi khoản đã giảm về không quá "+fmt(c.muc)+" triệu, điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết."
  :"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giữ đúng "+fmt(c.gop)+" triệu, không quá mức "+fmt(c.muc)+" triệu thầy vừa tính, dự phòng còn lại "+fmt(c.conLai)+" triệu nguyên vẹn và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản bị đòi tăng quá "+fmt(c.muc)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn"+(c.gopB&&c.gopB>c.muc?"; riêng khoản đường B "+fmt(c.gopB)+" triệu vẫn quá mức an toàn "+fmt(c.muc)+" triệu nên khi tới bước góp giảm con vẫn phải giảm tiếp về không quá "+fmt(c.muc)+" triệu":"")/*khachThuLuan1458kyMon*/+"; đường B chỉ thiệt khi điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết.";
 var doi=chot==="B"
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

function luan(b,viec,lang){ if(lang==='en'||lang==='zh')return luanLang(b,viec,lang); /* khachThuLuan1824 */
 var _the95=dhTheKyTu95('ky',viec,{ban:b}); /*kyTuDaiTren95_0710: the tat dinh A/B tien, khong A/B tien/phu dinh tien tra null giu duong cu*/
 if(_the95)return [_the95.opening,_the95.summary].concat(_the95.paras).concat([_the95.closing,_the95.question,"Con muốn hỏi thầy thêm không? Câu con có thể hỏi tiếp: "+_the95.sugs.join(" ")+" Con bấm nút hỏi thầy ở dưới, ghi câu của con vào ô hỏi nhé. Lượt đầu miễn phí, hỏi thêm 10 điểm." /*napTuVi0748*/]);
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
 var han=dhHanChu1530(v)||''; /*tuViNhacHan1530*/
 var so=function(re){var m=v.match(re);return m?parseFloat(String(m[1]).replace(',','.')):null;};
 var danh=so(/dành(?: được)?\s*([\d.,]+)\s*triệu/i);
 var gop=so(/góp\s*([\d.,]+)\s*triệu/i);
 var _hp1314k=dhHuaTra1314(v);var chia=(_hp1314k&&dhHuaHopLe1314(_hp1314k,gop))?_hp1314k.amount:null;var chiaKy1314=_hp1314k&&_hp1314k.label?_hp1314k.label:'mỗi tháng';var chiaThang1314=_hp1314k?_hp1314k.monthlyEq:0;var chiaMotLan1314=!!(_hp1314k&&_hp1314k.period==='once'&&chia);var _hpThieu1314=!!(_hp1314k&&!dhHuaHopLe1314(_hp1314k,gop));var huaNhan=_hp1314k?_hp1314k.verb:(/hứa\s*trả/i.test(v)&&!/hứa\s*chia/i.test(v)?'trả':'chia'); /*tuViHoanVon1314 doiB90_2147*/
 var chi=so(/chi cố định[^0-9]{0,24}([\d.,]+)\s*triệu/i); var chiTen='khoản chi cố định'; /* khachThuLuan0858 */
 if(chi===null){chi=so(/(?:thuê nhà|nhà con thuê|thuê)[^0-9]{0,16}([\d.,]+)\s*triệu/i); if(chi!==null)chiTen='tiền thuê nhà';}
 if(chi===null){chi=so(/trả góp[^0-9]{0,16}([\d.,]+)\s*triệu/i); if(chi!==null)chiTen='khoản trả góp';}
 var luong=so(/lương[^0-9]{0,16}([\d.,]+)\s*triệu/i);
 var benKia=(v.match(/(cậu ruột|dì ruột|bác họ|cô họ|dì họ|cậu họ|chú họ|mợ|thím|dượng|cậu|dì|chú|bác|cô|anh vợ|chị vợ|em vợ|anh chồng|chị chồng|em chồng|anh họ|chị họ|em họ|anh rể|em rể|chị dâu|em dâu|anh trai|chị gái|em trai|em gái|bạn thân|đồng nghiệp|trưởng phòng|sếp cũ|đối tác|người quen)/i)||[])[1]||'phía bên kia'; /*doiB90_2147*/ var tenCon=(v.match(/tên\s+([A-ZÀ-Ỹ][a-zà-ỹ]+)/)||[])[1]||''; var viecTen=(v.match(/mở\s+([^,.;]{3,40}?)(?:,| hứa| A là| B là|$)/i)||[])[1]||''; var defA=(v.match(/(?:đường\s*A|A)\s*(?:là|:)\s*([^.;]+)/i)||[])[1]||''; var defB=(v.match(/(?:đường\s*B|B)\s*(?:là|:)\s*([^.;]+)/i)||[])[1]||''; benKia=benKia.charAt(0).toLowerCase()+benKia.slice(1); var _benM0958=v.match(/((?:[Aa]nh họ|[Cc]hị họ|[Ee]m họ|[Bb]ác họ|[Cc]ô họ|[Dd]ì họ|[Cc]ậu họ|[Cc]hú họ|[Aa]nh trai|[Cc]hị gái|[Ee]m trai|[Ee]m gái|[Aa]nh chồng|[Cc]hị chồng|[Ee]m chồng|[Aa]nh vợ|[Cc]hị vợ|[Ee]m vợ|[Aa]nh rể|[Cc]hị dâu|[Ee]m rể|[Ee]m dâu|[Bb]ạn thân|[Đđ]ối tác|[Đđ]ồng nghiệp|[Nn]gười quen)(?: bên (?:nội|ngoại))?)(?: của con| con)? là ([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)?)(?=[\s,.]|$)/ /*kiemKhach2213kyMon*/);if(_benM0958)benKia=_benM0958[1].toLowerCase()+" "+_benM0958[2];/*khachThuLuan0958kyMon*/
 var fmt=function(n){return (Math.round(n*10)/10).toString().replace('.',',');};
 var giayM=v.match(/chưa (?:có )?([^,.;+]{3,60}?)(?: và | \+ )([^,.;]{3,60}?)(?:,|;| A là| B là| hẹn|$)/i); var giayTxt=(giayM&&/(giấy|hợp đồng|bảng kê|chứng|biên bản|sổ)/i.test(giayM[1]+giayM[2]))?giayM[1].trim()+' và '+giayM[2].trim():''; /*khachThuLuan0118kyMon: goi dung hai mon giay con thieu*/
 var tinh=[];
 if(danh!==null&&gop!==null&&danh>=gop){
  tinh.push('góp '+fmt(gop)+' triệu, tức '+fmt(gop/danh*100)+'% khoản dành '+fmt(danh)+' triệu của con, thì con còn lại '+fmt(danh-gop)+' triệu'); /* khachThuLuan0858 */
  if(chi) tinh.push(chiTen+' '+fmt(chi)+' triệu mỗi tháng con kể thì phần còn lại đủ khoảng '+fmt((danh-gop)/chi)+' tháng '+chiTen); /* khachThuLuan0858 */
 }
 if(luong&&chi) tinh.push('lương '+fmt(luong)+' triệu trừ '+chiTen+' '+fmt(chi)+' triệu thì mỗi tháng con còn dư '+fmt(luong-chi)+' triệu trước chi khác'); /* khachThuLuan0858 */
 var mocChia=(v.match(/(?:chia|trả)[^.]{0,40}?(?:kể từ|từ) tháng\s*(\d{1,2})\/(\d{4})/i)||[]); /*doiB90_2147*/ /* khachThuLuan0858 */
 if(gop!==null&&chia) tinh.push(chiaMotLan1314?('lời hứa '+huaNhan+' '+fmt(chia)+' triệu một lần'+(mocChia[1]?' từ tháng '+mocChia[1]+'/'+mocChia[2]:'')+', nhận đủ một lần ấy là hoàn đủ số tiền góp, chưa tính rủi ro'):('lời hứa '+huaNhan+' '+fmt(chia)+' triệu '+chiaKy1314+(mocChia[1]?' từ tháng '+mocChia[1]+'/'+mocChia[2]:'')+' thì khoảng '+fmt(gop/chiaThang1314)+' tháng mới hoàn đủ số tiền góp, chưa tính rủi ro'));
 if(_hpThieu1314) tinh.push('khoản hứa trả/chia con kể chưa rõ '+dhHuaThieu1314(_hp1314k,gop,'vi').join(', ')+', thầy chưa tính hoàn vốn theo khoản ấy, con bổ sung đúng phần ấy trước khi chốt đường A'); /*tuViHoanVon1314*/
 var cua=function(mon){return {'Sinh':'cửa tiền, hợp việc sinh lời khi số liệu rõ','Khai':'cửa mở việc, hợp gặp mặt ký giấy','Hưu':'cửa nghỉ, hợp chờ và giữ tiền','Thương':'cửa buôn bán, phải ghi rõ phần của từng người','Đỗ':'cửa đóng, việc dễ tắc','Cảnh':'cửa trình bày, phải nói đúng số trên giấy','Tử':'cửa ngưng trệ, tránh chốt việc lớn','Kinh':'cửa cần nói rõ và kiểm tra giấy tờ'}[mon]||'một cửa cần con kiểm chứng bằng việc thật';};
 var p=[];
 if(ab){
  var quaNua=(danh!==null&&gop!==null&&danh>0&&gop>danh/2); /* khachThuLuan0858: gop qua nua khoan danh chot duong giu */
  var chonA=diem>=2&&!quaNua&&!_hpThieu1314; /*tuViHoanVon1314: thieu ky/ai tra/so mo ho thi khong chon A*/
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

/*khachThuLuan0158kyMon*/
