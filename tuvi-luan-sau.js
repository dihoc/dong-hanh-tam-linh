/*tuViLuanSau1310: luan Tu Vi sau 8 lop x 12 cung + tong quat + dai van + tieu van.
  Thuan ham, khong DOM/fetch/tru diem; loi thi trang cu palaceText van chay.
  Hoc phuong phap tuvi.cohoc.net / Tan Bien / Thien Luong / Bac phai phi hoa,
  loi luan tu viet goc, khong chep nguyen van nguon nao. */
(function(){
"use strict";
var CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
var CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
var CHI_EL=["Thuỷ","Thổ","Mộc","Mộc","Thổ","Hoả","Hoả","Thổ","Kim","Kim","Thổ","Thuỷ"];
var SINH={"Mộc":"Hoả","Hoả":"Thổ","Thổ":"Kim","Kim":"Thuỷ","Thuỷ":"Mộc"};
var KHAC={"Mộc":"Thổ","Thổ":"Thuỷ","Thuỷ":"Hoả","Hoả":"Kim","Kim":"Mộc"};
var NAP_AM=[["Hải Trung Kim","Kim"],["Lư Trung Hoả","Hoả"],["Đại Lâm Mộc","Mộc"],["Lộ Bàng Thổ","Thổ"],["Kiếm Phong Kim","Kim"],["Sơn Đầu Hoả","Hoả"],["Giản Hạ Thuỷ","Thuỷ"],["Thành Đầu Thổ","Thổ"],["Bạch Lạp Kim","Kim"],["Dương Liễu Mộc","Mộc"],["Tuyền Trung Thuỷ","Thuỷ"],["Ốc Thượng Thổ","Thổ"],["Tích Lịch Hoả","Hoả"],["Tùng Bách Mộc","Mộc"],["Trường Lưu Thuỷ","Thuỷ"],["Sa Trung Kim","Kim"],["Sơn Hạ Hoả","Hoả"],["Bình Địa Mộc","Mộc"],["Bích Thượng Thổ","Thổ"],["Kim Bạch Kim","Kim"],["Phú Đăng Hoả","Hoả"],["Thiên Hà Thuỷ","Thuỷ"],["Đại Dịch Thổ","Thổ"],["Thoa Xuyến Kim","Kim"],["Tang Đố Mộc","Mộc"],["Đại Khê Thuỷ","Thuỷ"],["Sa Trung Thổ","Thổ"],["Thiên Thượng Hoả","Hoả"],["Thạch Lựu Mộc","Mộc"],["Đại Hải Thuỷ","Thuỷ"]];
var TU_HOA=[["Liêm Trinh","Phá Quân","Vũ Khúc","Thái Dương"],["Thiên Cơ","Thiên Lương","Tử Vi","Thái Âm"],["Thiên Đồng","Thiên Cơ","Văn Xương","Liêm Trinh"],["Thái Âm","Thiên Đồng","Thiên Cơ","Cự Môn"],["Tham Lang","Thái Âm","Hữu Bật","Thiên Cơ"],["Vũ Khúc","Tham Lang","Thiên Lương","Văn Khúc"],["Thái Dương","Vũ Khúc","Thái Âm","Thiên Đồng"],["Cự Môn","Thái Dương","Văn Khúc","Văn Xương"],["Thiên Lương","Tử Vi","Thiên Phủ","Vũ Khúc"],["Phá Quân","Cự Môn","Thái Âm","Tham Lang"]];
var HOA=["Hoá Lộc","Hoá Quyền","Hoá Khoa","Hoá Kỵ"];
var STAR_EL={"Tử Vi":"Thổ","Thiên Cơ":"Mộc","Thái Dương":"Hoả","Vũ Khúc":"Kim","Thiên Đồng":"Thuỷ","Liêm Trinh":"Hoả","Thiên Phủ":"Thổ","Thái Âm":"Thuỷ","Tham Lang":"Thuỷ","Cự Môn":"Thuỷ","Thiên Tướng":"Thuỷ","Thiên Lương":"Mộc","Thất Sát":"Kim","Phá Quân":"Thuỷ",
"Tả Phù":"Thổ","Hữu Bật":"Thuỷ","Văn Xương":"Kim","Văn Khúc":"Thuỷ","Lộc Tồn":"Thổ","Kình Dương":"Kim","Đà La":"Kim","Thiên Khôi":"Hoả","Thiên Việt":"Hoả","Thiên Mã":"Hoả","Đào Hoa":"Mộc","Hồng Loan":"Thuỷ","Thiên Hỷ":"Thuỷ","Hỏa Tinh":"Hoả","Linh Tinh":"Hoả","Địa Không":"Hoả","Địa Kiếp":"Hoả","Long Trì":"Thuỷ","Phượng Các":"Mộc","Tam Thai":"Thổ","Bát Tọa":"Mộc","Cô Thần":"Hoả","Quả Tú":"Hoả","Phá Toái":"Hoả","Kiếp Sát":"Hoả"};
var CAT=["Lộc Tồn","Tả Phù","Hữu Bật","Thiên Khôi","Thiên Việt","Thiên Mã","Văn Xương","Văn Khúc","Long Trì","Phượng Các","Đào Hoa","Hồng Loan","Thiên Hỷ","Tam Thai","Bát Tọa"];
var SAT=["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Kiếp Sát","Phá Toái","Cô Thần","Quả Tú"];
var NHI={0:1,1:0,2:11,11:2,3:10,10:3,4:9,9:4,5:8,8:5,6:7,7:6};
var BRIGHT={M:"rất sáng",V:"sáng","Đ":"khá sáng",B:"bình hoà",H:"mờ"};
var EL_EN={"Kim":"Metal","Mộc":"Wood","Thuỷ":"Water","Hoả":"Fire","Thổ":"Earth"};
var EL_ZH={"Kim":"金","Mộc":"木","Thuỷ":"水","Hoả":"火","Thổ":"土"};
var PLAIN_EN={"Mệnh":"self and character","Phụ Mẫu":"parents and supporters","Phúc Đức":"inner fortune and peace","Điền Trạch":"home and property","Quan Lộc":"work and career","Nô Bộc":"friends and colleagues","Thiên Di":"travel and outside world","Tật Ách":"health and care","Tài Bạch":"money","Tử Tức":"children and creativity","Phu Thê":"marriage and partner","Huynh Đệ":"siblings and peers"};
var PLAIN_ZH={"Mệnh":"本人与性情","Phụ Mẫu":"父母与助力","Phúc Đức":"福德与内心","Điền Trạch":"田宅与居所","Quan Lộc":"事业","Nô Bộc":"朋友与同事","Thiên Di":"迁移与外在环境","Tật Ách":"健康与调养","Tài Bạch":"钱财","Tử Tức":"子女与创造","Phu Thê":"婚姻与伴侣","Huynh Đệ":"兄弟姐妹与同辈"};
var ADVICE={
"Mệnh":["giữ một việc chính làm cho chắc, đừng đổi hướng vì lời người khác","viết ra một mục tiêu chính của quý này và một việc nhỏ làm mỗi tuần cho mục tiêu ấy"],
"Phụ Mẫu":["hỏi han đều và nói rõ điều con cần đỡ, đừng để người thương phải đoán","hỏi han người nâng đỡ con trong tuần này nếu còn có thể, nói một lời cảm ơn cụ thể; nếu cha mẹ đã xa, con thắp nén hương tưởng nhớ và giữ một nếp nhà tốt"],
"Phúc Đức":["dành thời gian nghỉ thật và gần người thân để lòng yên, việc mới sáng","đặt một buổi tối không việc, chỉ nghỉ và ở bên người thân"],
"Điền Trạch":["gây dựng dần và kiểm giấy tờ kỹ trước khi quyết chuyện nhà đất","rà lại một giấy tờ nhà quan trọng nhất và ghi rõ chỗ còn thiếu"],
"Quan Lộc":["rõ vai trò, giấy tờ minh bạch, không ôm hết việc một mình","ghi rõ ba việc chính của tuần và việc nào cần người khác cùng chịu trách nhiệm"],
"Nô Bộc":["chọn người đáng tin để gửi việc lớn, tiền bạc với bạn bè rõ từ đầu","nói rõ với một người bạn về một khoản chung còn mờ, ghi lại điều đã thống nhất"],
"Thiên Di":["ra ngoài chọn lọc người đi cùng, cơ hội mới đến thì kiểm chứng trước khi nhận","trước chuyến đi hoặc việc ngoài sắp tới, ghi rõ người liên hệ và đường lui của con"],
"Tật Ách":["giữ giấc ngủ, bữa ăn và vận động đều; thầy không chẩn đoán bệnh qua lá số, con có dấu hiệu khó chịu thì đi khám theo lịch của cơ sở y tế và chỉ định của bác sĩ","cố định giờ đi ngủ trong tuần này và giữ đều mỗi tối"],
"Tài Bạch":["tiền đến từ việc đều đặn hơn may rủi, giữ quỹ dự phòng riêng và ghi thu chi rõ","ghi ra ba khoản tiền nhà, tiền giúp người thân có hạn mức và tiền dự phòng riêng"],
"Tử Tức":["kiên nhẫn với con cái và sáng tạo, đừng ép kết quả sớm","nếu đã có con, dành một khoảng chơi cùng con mà không sửa, chỉ nghe và khen đúng việc; chưa có con thì dành khoảng ấy cho một ý tưởng sáng tạo của con"],
"Phu Thê":["nói rõ nhu cầu và nhường nhau lúc nóng, tiền chung tiền riêng rõ từ đầu","nếu đã có đôi, chọn một lúc yên để nói rõ một điều con cần trong nhà; chưa có đôi thì ghi rõ điều con mong ở người đồng hành sau này"],
"Huynh Đệ":["giúp nhau bền hơn khi tiền bạc và lời hứa rõ ràng ngay từ đầu","nói rõ một việc chung với anh chị em hoặc bạn ngang hàng và ghi lại điều đã hứa"]};
var TRADEOFF={"Mệnh":"đổi hướng liên tục thì mất nền, giữ một hướng thì phải chịu chặng đầu chậm",
"Phụ Mẫu":"dựa hết vào người nâng đỡ thì con chậm tự lập, tự gánh hết thì mất chỗ dựa quý",
"Phúc Đức":"nghỉ quá tay thì việc trôi, gồng liên tục thì lòng mòn trước việc",
"Điền Trạch":"mua sớm khi giấy tờ chưa rõ thì rủi ro lớn, chờ quá lâu thì giá và cơ hội đổi",
"Quan Lộc":"ôm hết việc thì nhanh trước mắt nhưng kiệt sức, chia việc thì chậm lúc đầu mà bền",
"Nô Bộc":"đông bạn mà mờ tiền bạc thì dễ mất bạn, rõ ràng từ đầu thì ít người nhưng bền",
"Thiên Di":"đi xa mở đường nhưng tốn sức giữ nền nhà, ở yên thì chắc mà hẹp cơ hội",
"Tật Ách":"gồng qua cơn mệt thì việc xong mà người mòn, nghỉ đúng nhịp thì việc chậm một chút mà bền",
"Tài Bạch":"giữ tiền chặt thì an toàn mà chậm lớn, mở tiền ra thì nhanh mà hao nếu không có hạn mức",
"Tử Tức":"ép kết quả sớm thì trẻ và ý tưởng đều chùn, nuôi chậm thì lâu thấy quả mà chắc",
"Phu Thê":"nhịn hết thì ấm ức tích lại, nói hết lúc nóng thì tổn thương; nói rõ lúc yên là đường giữa",
"Huynh Đệ":"giúp không hạn mức thì tình nghĩa mòn vì tiền, rõ hạn mức thì giữ được cả tình lẫn tiền"};
var DOI_CHOT={"Mệnh":"nếu việc chính con chọn không còn hợp sức khoẻ và gia đình nữa",
"Phụ Mẫu":"nếu người nâng đỡ không còn đủ sức hoặc con đã tự lập vững",
"Phúc Đức":"nếu nghỉ ngơi làm việc chính trễ hạn thật",
"Điền Trạch":"nếu giấy tờ nhà đất chưa rõ chủ quyền hoặc khoản vay vượt dự phòng",
"Quan Lộc":"nếu vai trò và giấy tờ việc không được xác nhận bằng văn bản",
"Nô Bộc":"nếu khoản chung với bạn bè không có lịch trả rõ",
"Thiên Di":"nếu chuyến đi không có người liên hệ và đường lui rõ",
"Tật Ách":"nếu cơ thể có dấu hiệu khó chịu kéo dài — khi ấy theo lịch cơ sở y tế và bác sĩ, không theo lá số",
"Tài Bạch":"nếu dự phòng chưa đủ sáu tháng sinh hoạt",
"Tử Tức":"nếu con cái hoặc dự án sáng tạo cần can thiệp chuyên môn riêng",
"Phu Thê":"nếu hai người chưa nói rõ được tiền chung tiền riêng",
"Huynh Đệ":"nếu khoản giúp anh chị em vượt hạn mức con tự đặt"};
var DUONG_MOT={"Mệnh":"giữ nhịp sống cũ, việc nào đến thì ứng việc ấy",
"Phụ Mẫu":"để người nâng đỡ tự lo, con ít hỏi han và ít nói điều mình cần",
"Phúc Đức":"gồng việc liên tục, nghỉ chỉ khi đã kiệt sức",
"Điền Trạch":"ở yên chỗ cũ, hoãn mọi quyết định nhà đất",
"Quan Lộc":"ôm hết việc một mình cho nhanh",
"Nô Bộc":"giữ quan hệ đông mà mờ tiền bạc, ngại nói rõ",
"Thiên Di":"ở yên một chỗ, ít ra ngoài và ít gặp người mới",
"Tật Ách":"gồng qua cơn mệt, ngủ ăn thất thường theo việc",
"Tài Bạch":"giữ tiền một chỗ thật chặt, không tách khoản nào",
"Tử Tức":"ép kết quả sớm, sửa con và sửa ý tưởng liên tục",
"Phu Thê":"nhịn hết cho yên nhà, tiền chung tiền riêng để mờ",
"Huynh Đệ":"giúp anh chị em không hạn mức, ngại ghi lại lời hứa"};
var HAU_QUA={"Mệnh":"thầy đổi chốt sang thu hẹp việc chính, giữ sức một chặng rồi mới mở tiếp",
"Phụ Mẫu":"thầy đổi chốt sang con tự lo phần chính, chỉ nhờ người nâng đỡ việc cụ thể",
"Phúc Đức":"thầy đổi chốt sang giảm việc phụ, giữ giờ nghỉ cố định trước",
"Điền Trạch":"thầy đổi chốt sang dừng ký kết nhà đất, kiểm giấy tờ và đắp dự phòng trước",
"Quan Lộc":"thầy đổi chốt sang chưa nhận thêm trách nhiệm khi vai trò chưa rõ văn bản",
"Nô Bộc":"thầy đổi chốt sang dừng khoản chung mới với bạn bè tới khi lịch trả rõ",
"Thiên Di":"thầy đổi chốt sang hoãn chuyến đi hoặc việc ngoài chưa rõ đường lui",
"Tật Ách":"con theo lịch cơ sở y tế và chỉ định bác sĩ, thầy không chốt thay bác sĩ",
"Tài Bạch":"thầy đổi chốt sang dừng mọi khoản góp mới, đắp dự phòng đủ sáu tháng trước",
"Tử Tức":"thầy đổi chốt sang nhờ chuyên môn riêng hỗ trợ, không ép kết quả trong nhà",
"Phu Thê":"thầy đổi chốt sang tách tiền chung tiền riêng rõ trước mọi quyết định lớn",
"Huynh Đệ":"thầy đổi chốt sang dừng giúp thêm tới khi khoản cũ rõ lịch trả"};
function langOf(lang){if(lang==="en"||lang==="zh")return lang;
 try{var p=location.pathname;return p.indexOf("/en/")===0?"en":p.indexOf("/cn/")===0?"zh":"vi"}catch(e){return "vi"}}
function napAm(can,chi){for(var i=0;i<60;i++)if(i%10===can&&i%12===chi)return NAP_AM[Math.floor(i/2)];return["",""]}
function rel(a,b){ /* a so voi b */
 if(a===b)return"same";if(SINH[a]===b)return"aSinhB";if(SINH[b]===a)return"bSinhA";
 if(KHAC[a]===b)return"aKhacB";return"bKhacA"}
function relScore(r){return{same:0.2,aSinhB:0.4,bSinhA:0.2,aKhacB:-0.4,bKhacA:-0.2}[r]||0}
function byChi(fc,chi){return fc.palaces.find(function(p){return p.chi===((chi%12)+12)%12})}
function byName(fc,n){return fc.palaces.find(function(p){return p.name===n})}
function starPalace(fc,star){var f=null;fc.palaces.forEach(function(p){if(p.stars.some(function(s){return s.name===star}))f=p});return f}
function phiHoa(pl,fc){return TU_HOA[pl.can].map(function(star,i){var to=starPalace(fc,star);
 return{hoa:HOA[i],star:star,toPalace:to?to.name:"",toChi:to?to.chi:-1,
  tuHoa:!!to&&to.chi===pl.chi,kyXung:i===3&&!!to&&to.chi===(pl.chi+6)%12}})}
function frameOf(fc,pl){return fc.palaces.filter(function(p){return p.chi%4===pl.chi%4||p.chi===(pl.chi+6)%12})}
function mainNames(pl){return pl.mainStars.map(function(s){return s.name})}
function cachCuc(fc,pl){
 var frame=frameOf(fc,pl),inF={},at={};
 frame.forEach(function(p){p.mainStars.forEach(function(s){inF[s.name]=p})});
 pl.mainStars.forEach(function(s){at[s.name]=1});
 var out=[];
 function add(ten,du,thieu,diem,cat){out.push({ten:ten,du:!!du,thieu:thieu||[],diem:du?diem:0,cat:cat!==false})}
 function bothAt(a,b){return at[a]&&at[b]}
 function bothFrame(a,b){return inF[a]&&inF[b]&&(at[a]||at[b])}
 if(bothAt("Tử Vi","Thiên Phủ"))add("Tử Phủ đồng cung",1,[],0.9);
 else if(inF["Tử Vi"]&&inF["Thiên Phủ"]&&(at["Tử Vi"]||at["Thiên Phủ"]))
  add("Tử Phủ đồng cung",0,["Tử Vi ở "+(inF["Tử Vi"]?inF["Tử Vi"].name:"")+", Thiên Phủ ở "+(inF["Thiên Phủ"]?inF["Thiên Phủ"].name:"")+", chưa cùng đứng một cung"],0);
 if(bothFrame("Thiên Phủ","Thiên Tướng"))add("Phủ Tướng triều viên",1,[],0.7);
 if(bothAt("Thái Dương","Thái Âm"))add("Nhật Nguyệt đồng cung",1,[],0.7);
 else if(bothFrame("Thái Dương","Thái Âm"))add("Nhật Nguyệt chiếu",1,[],0.5);
 var cndl=["Thiên Cơ","Thái Âm","Thiên Đồng","Thiên Lương"].filter(function(n){return inF[n]});
 if(cndl.length===4&&(at["Thiên Cơ"]||at["Thái Âm"]||at["Thiên Đồng"]||at["Thiên Lương"]))
  add("Cơ Nguyệt Đồng Lương",1,[],0.7);
 else if(cndl.length===3&&(at["Thiên Cơ"]||at["Thái Âm"]||at["Thiên Đồng"]||at["Thiên Lương"]))
  add("Cơ Nguyệt Đồng Lương",0,["còn thiếu "+["Thiên Cơ","Thái Âm","Thiên Đồng","Thiên Lương"].filter(function(n){return !inF[n]}).join(", ")+" trong tam phương tứ chính"],0);
 var spt=["Thất Sát","Phá Quân","Tham Lang"].filter(function(n){return inF[n]});
 if(spt.length===3&&(at["Thất Sát"]||at["Phá Quân"]||at["Tham Lang"]))add("Sát Phá Tham",1,[],0.6);
 else if(spt.length===2&&(at["Thất Sát"]||at["Phá Quân"]||at["Tham Lang"]))
  add("Sát Phá Tham",0,["còn thiếu "+["Thất Sát","Phá Quân","Tham Lang"].filter(function(n){return !inF[n]}).join(", ")+" trong tam phương tứ chính"],0);
 if(bothAt("Liêm Trinh","Thiên Phủ"))add("Liêm Phủ đồng cung",1,[],0.6);
 if(bothAt("Vũ Khúc","Thiên Phủ"))add("Vũ Phủ đồng cung",1,[],0.6);
 else if(bothFrame("Vũ Khúc","Thiên Phủ"))add("Vũ Phủ hội chiếu",1,[],0.4);
 if(bothFrame("Cự Môn","Thái Dương"))add("Cự Nhật",1,[],0.5);
 if(bothFrame("Thái Dương","Thiên Lương"))add("Dương Lương",1,[],0.5);
 /* giap cung: hai sao o hai cung ke hai ben */
 function giap(a,b){var L=byChi(fc,pl.chi-1),R=byChi(fc,pl.chi+1);
  function has(p,n){return p&&p.stars.some(function(s){return s.name===n})}
  return (has(L,a)&&has(R,b))||(has(L,b)&&has(R,a))}
 if(giap("Thiên Khôi","Thiên Việt"))add("Khôi Việt giáp cung",1,[],0.6);
 if(giap("Tả Phù","Hữu Bật"))add("Tả Hữu giáp cung",1,[],0.6);
 if(giap("Văn Xương","Văn Khúc"))add("Xương Khúc giáp cung",1,[],0.5);
 if(giap("Địa Không","Địa Kiếp"))add("Không Kiếp giáp cung",1,[],-0.7,false);
 if(giap("Hỏa Tinh","Linh Tinh"))add("Hoả Linh giáp cung",1,[],-0.5,false);
 var kyHere=pl.stars.some(function(s){return s.hoa==="Hoá Kỵ"});
 if(giap("Kình Dương","Đà La")&&kyHere)add("Kình Đà giáp Kỵ",1,[],-0.9,false);
 else if(giap("Kình Dương","Đà La"))add("Kình Đà giáp Kỵ",0,["chưa có Hoá Kỵ đóng ngay cung này"],0,false);
 var locHere=pl.stars.some(function(s){return s.hoa==="Hoá Lộc"||s.name==="Lộc Tồn"});
 var maHere=pl.stars.some(function(s){return s.name==="Thiên Mã"});
 if(locHere&&maHere)add("Lộc Mã giao trì",1,[],0.7);
 var hoaCount=pl.stars.filter(function(s){return s.hoa&&s.hoa!=="Hoá Kỵ"}).length;
 if(hoaCount>=3)add("Tam Kỳ gia hội",1,[],0.8);
 return out}
function scoreDetail(pl,fc,ds,scored){
 var w={M:9,V:8,"Đ":6.5,B:5.5,H:3.5},nen;
 if(pl.mainStars.length)nen=pl.mainStars.reduce(function(a,s){return a+(w[s.bright]||5.5)},0)/pl.mainStars.length;
 else{var opp=byName(fc,pl.oppositePalace);
  nen=opp&&opp.mainStars.length?opp.mainStars.reduce(function(a,s){return a+(w[s.bright]||5.5)},0)/opp.mainStars.length-1.2:5}
 var menhEl=ds.yearNapAmEl,na=napAm(pl.can,pl.chi),rNa=rel(na[1],menhEl),rChi=rel(CHI_EL[pl.chi],menhEl);
 var l1=rNa===rChi?relScore(rNa):0.7*relScore(rNa)+0.3*relScore(rChi);
 var l3=0;pl.mainStars.forEach(function(s){var e=STAR_EL[s.name];if(!e)return;
  if(SINH[e]===na[1]||SINH[e]===menhEl)l3+=0.15;
  if(KHAC[e]===na[1]||KHAC[e]===menhEl)l3-=0.15});
 l3=Math.max(-0.3,Math.min(0.3,l3));
 var cat=0,hung=0;
 pl.stars.forEach(function(s){
  if(["Lộc Tồn","Tả Phù","Hữu Bật","Thiên Khôi","Thiên Việt"].indexOf(s.name)>=0)cat+=0.4;
  else if(CAT.indexOf(s.name)>=0)cat+=0.2;
  if(s.kind==="hung")hung-=0.25;
  if(s.name==="Tuần Không"||s.name==="Triệt Không")hung-=0.5;
  var e=STAR_EL[s.name];
  if(e&&KHAC[e]===na[1]){if(s.kind==="hung")hung-=0.1;else if(CAT.indexOf(s.name)>=0)cat-=0.1}});
 var l4=Math.max(-1.2,Math.min(1.2,cat))+Math.max(-1.2,Math.min(0,hung));
 l4=Math.max(-1.2,Math.min(1.2,l4));
 function raw(p){return scored&&scored[p.name]!=null?scored[p.name]:5.5}
 var tam=fc.palaces.filter(function(p){return p.chi%4===pl.chi%4&&p.name!==pl.name});
 var l5tam=Math.max(-0.6,Math.min(0.6,0.15*((raw(tam[0])+raw(tam[1]))/2-5.5)));
 var oppP=byName(fc,pl.oppositePalace);
 var l5xung=pl.mainStars.length?Math.max(-0.4,Math.min(0.4,0.1*(raw(oppP)-5.5))):0;
 var nhiP=byChi(fc,NHI[pl.chi]),l5nhi=raw(nhiP)>=6.5?0.25:raw(nhiP)<=4.5?-0.25:0;
 var nhiNa=napAm(nhiP.can,nhiP.chi);
 if(SINH[na[1]]===nhiNa[1]||SINH[nhiNa[1]]===na[1])l5nhi+=0.1;
 if(KHAC[na[1]]===nhiNa[1]||KHAC[nhiNa[1]]===na[1])l5nhi-=0.1;
 l5nhi=Math.max(-0.35,Math.min(0.35,l5nhi));
 var l5=l5tam+l5xung+l5nhi;
 var cc=cachCuc(fc,pl).filter(function(c){return c.du}).sort(function(a,b){return Math.abs(b.diem)-Math.abs(a.diem)});
 var l6=cc.length?cc[0].diem+(cc[1]?cc[1].diem/2:0):0;
 l6=Math.max(-1,Math.min(1,l6));
 var l7=0;phiHoa(pl,fc).forEach(function(x){
  if(x.toChi===pl.chi)l7+={ "Hoá Lộc":0.5,"Hoá Quyền":0.4,"Hoá Khoa":0.3,"Hoá Kỵ":-0.7}[x.hoa]*(x.tuHoa?0.5:1);
  if(x.kyXung)l7-=0.5});
 pl.stars.forEach(function(s){if(s.hoa)l7+=s.hoa==="Hoá Kỵ"?-1.2:0.7});
 l7=Math.max(-1,Math.min(1,l7));
 var extra=Math.max(-2,Math.min(2,l1+l3+l4+l5+l6+l7));
 var tong=Math.max(3,Math.min(10,Math.round(nen+extra)));
 return{nen:+nen.toFixed(2),l1:+l1.toFixed(2),l3:+l3.toFixed(2),l4:+l4.toFixed(2),
  l5:+l5.toFixed(2),l6:+l6.toFixed(2),l7:+l7.toFixed(2),tong:tong}}
function relTextVi(r,naEl,menhEl){
 return{same:"cùng hành "+naEl+" với bản mệnh, đất cung cùng một chất với người con: bền và hợp đi đường dài, nhưng cũng dễ cứng, đã quen một cách thì khó đổi",
 aSinhB:"hành "+naEl+" sinh bản mệnh "+menhEl+", đất cung nuôi người con: phần này thường đỡ con, con dựa vào đây mà lớn dần",
 bSinhA:"bản mệnh "+menhEl+" sinh hành "+naEl+" của cung, con phải nuôi phần này trước: bỏ công, bỏ sức rồi thành quả mới đến sau",
 aKhacB:"hành "+naEl+" khắc bản mệnh "+menhEl+", đất cung ép người con: phần này là chỗ con phải đi chậm, rõ ràng và có người đỡ thì mới nhẹ",
 bKhacA:"bản mệnh "+menhEl+" khắc hành "+naEl+" của cung, con tự quyết được phần này: con tạo được đường đi, chỉ cần tránh cứng quá mà mất người đồng hành"}[r]}
function chiGroup(chi){return[2,5,8,11].indexOf(chi)>=0?"tứ sinh, đất khởi đầu và đổi mới"
 :[0,3,6,9].indexOf(chi)>=0?"tứ chính, đất đứng giữa và giữ nhịp":"tứ mộ, đất gom giữ và tích luỹ"}
function chiRelVi(yearChi,chi){
 if(yearChi===chi)return"trùng chi năm sinh, phần này chạm thẳng vào con";
 if(yearChi%4===chi%4)return"nằm trong tam hợp chi năm sinh, phần này hợp nhịp tuổi của con";
 if((yearChi+6)%12===chi)return"xung chi năm sinh, phần này hay đến bằng thay đổi và va chạm để con trưởng thành";
 if(NHI[yearChi]===chi)return"nhị hợp chi năm sinh, phần này âm thầm đỡ con theo cách kín đáo";
 return"không hợp cũng không xung chi năm sinh, phần này đi theo nhịp riêng, con chủ động tạo nề nếp thì tốt"}
function starElTextVi(s,naEl,menhEl){
 var e=STAR_EL[s.name];if(!e)return"";
 var a=rel(e,naEl),b=rel(e,menhEl);
 function one(r,what){return{same:"cùng hành với "+what,aSinhB:"sinh "+what,bSinhA:"được "+what+" sinh",
  aKhacB:"khắc "+what,bKhacA:"bị "+what+" khắc"}[r]}
 return"hành "+e+", "+one(a,"nạp âm cung")+" và "+one(b,"bản mệnh")}
function palaceDeep(pl,fc,ds,ctx,scored,lang){
 if(!pl||!fc||!ds||(ctx&&ctx.young))return "";
 lang=langOf(lang);
 if(lang!=="vi")return palaceDeepForeign(pl,fc,ds,ctx,scored,lang);
 var menhEl=ds.yearNapAmEl,na=napAm(pl.can,pl.chi),chiEl=CHI_EL[pl.chi];
 var rNa=rel(na[1],menhEl),rChi=rel(chiEl,menhEl);
 var yy=(ds.pillars.raw.year.can%2===0?"Dương":"Âm")+(ds.profile.gender==="nam"?" Nam":ds.profile.gender==="nu"?" Nữ":"");
 var sc=scored&&scored[pl.name]!=null?scored[pl.name]:scoreDetail(pl,fc,ds,scored).tong;
 var P=[];
 /* L1 */
 P.push("Đất cung và bản mệnh: cung "+pl.name+" ("+pl.plain+") đóng ở "+CAN[pl.can]+" "+pl.chiName+
  ", nạp âm của cung là "+na[0]+", hành "+na[1]+
  (pl.name==="Mệnh"?" — nạp âm là hành của cặp can chi của cung, thầy lấy hành này so với bản mệnh của con":"")+". "+
  "Bản mệnh con hành "+menhEl+", nên "+relTextVi(rNa,na[1],menhEl)+". "+
  "Riêng đất cung "+pl.chiName+" hành "+chiEl+" là hành phụ của vị trí, chiều của nó là: "+relTextVi(rChi,chiEl,menhEl)+
  (rChi===rNa?". Hai hành cùng một chiều, thầy tính một lần để không đếm đôi."
   :relScore(rChi)*relScore(rNa)>0
    ?". Hai quan hệ khác nhau nhưng cùng một phía "+(relScore(rNa)>0?"thuận cho mệnh":"gánh cho mệnh")+", thầy lấy nạp âm làm chính, đất cung làm phụ."
    :". Hai chiều này ngược phía nhau nên phần này có hai mặt; thầy lấy nạp âm làm chính, đất cung làm phụ, nêu cả hai không giấu mặt nào."));
 /* L2 */
 P.push("Tuổi và chỗ cung đứng: "+(pl.name==="Mệnh"?"con tuổi "+ds.pillars.year+", "+yy+", ":"")+"cung này toạ thủ ở đất "+pl.chiName+
  " thuộc "+chiGroup(pl.chi)+", "+chiRelVi(ds.pillars.raw.year.chi,pl.chi)+"."+
  (pl.isThan?" Thân của con cư ngay cung này, nên phần này càng về sau càng thành chỗ con tự tay gây dựng, không chỉ là nền sẵn có.":""));
 /* L3 */
 if(pl.mainStars.length){
  P.push("Sao chính trong cung: "+pl.mainStars.map(function(s){
   return s.name+" đang "+(BRIGHT[s.bright]||"bình hoà")+(s.plain?", chủ về "+s.plain:"")+
    ", "+starElTextVi(s,na[1],menhEl)+(s.hoa?", mang "+s.hoa+" của năm sinh":"")}).join("; ")+
   " . "+(pl.mainStars.length>1
    ?(pl.mainStars[0].bright===pl.mainStars[1].bright
      ?"Hai sao chính cùng đứng và cùng độ sáng, không sao nào lấn hẳn sao nào; con phải cân cả hai mặt."
      :"Hai sao chính cùng đứng, sao sáng hơn dẫn nhịp, sao còn lại là cách con thể hiện ra ngoài.")+
     (function(){var a=pl.mainStars[0],b=pl.mainStars[1],ea=STAR_EL[a.name],eb=STAR_EL[b.name];
       if(!ea||!eb)return "";
       var r=rel(ea,eb);
       return " Riêng cặp "+a.name+" – "+b.name+": hành "+ea+" "+({same:"cùng hành với",aSinhB:"sinh",bSinhA:"được sinh bởi",aKhacB:"khắc",bKhacA:"bị khắc bởi"}[r])+
        " hành "+eb+", nên mặt "+(a.plain||a.name)+" và mặt "+(b.plain||b.name)+
        (r==="aSinhB"||r==="bSinhA"?" nuôi nhau, phần này đi lên bằng cách nối hai mặt ấy lại."
         :r==="same"?" cùng một chất, mạnh thì mạnh hẳn, cứng thì cứng hẳn."
         :" kéo nhau, con phải chọn mặt nào dẫn trước tuỳ việc, đừng để hai mặt giành nhau.")})()
    :"Một sao chính đứng riêng thì tính chất phần này rõ một đường, mạnh yếu theo độ sáng và hành của sao ấy so với đất cung."));
 }else{
  var opp=byName(fc,pl.oppositePalace);
  P.push("Sao chính trong cung: phần này không có sao chính đứng riêng, gọi là vô chính diệu, nên thầy mượn sao chính của cung đối diện là "+
   pl.oppositePalace+(pl.oppositeMain.length?" có "+pl.oppositeMain.join(", "):"")+
   " để đọc — mượn là mượn, sao ấy không đóng tại cung này. Phần này chịu ảnh hưởng nhiều từ phía đối diện và môi trường bên ngoài; con tự tạo nề nếp riêng thì phần này mới thành của con, để trôi theo người khác thì dễ mất hướng.");
 }
 /* L4 */
 var cat=pl.stars.filter(function(s){return CAT.indexOf(s.name)>=0});
 var sat=pl.stars.filter(function(s){return SAT.indexOf(s.name)>=0||s.kind==="hung"});
 var khong=pl.stars.filter(function(s){return s.name==="Tuần Không"||s.name==="Triệt Không"});
 function auxLine(list){return list.map(function(s){
  var _e=STAR_EL[s.name],_r=_e?rel(_e,na[1]):null;
  return s.name+(_e?" (hành "+_e+", "+({same:"cùng hành nạp âm cung",aSinhB:"sinh nạp âm cung",
   bSinhA:"được nạp âm cung sinh",aKhacB:"khắc nạp âm cung",bKhacA:"bị nạp âm cung khắc"}[_r])+")":"")+
   (s.plain?", "+s.plain:"")}).join(", ")}
 P.push("Sao phụ trong cung: "+
  (cat.length?"sao đỡ có "+auxLine(cat)+". ":"không có sao đỡ nổi bật đóng ngay cung này, phần này dựa nhiều vào sao chính và các cung chiếu về. ")+
  (sat.length?"Sao vướng có "+auxLine(sat)+": ở phần này con chậm lại trước khi chốt, ghi rõ điều đã hứa và tránh quyết lúc đang nóng hay đang mệt. "
   :"Không có sao vướng nặng đóng cung này, nhịp phần này tương đối êm. ")+
  (khong.some(function(s){return s.name==="Triệt Không"})
   ?"Dấu Triệt Không ở đây thường làm chặng đầu của phần này chậm và hay đứt quãng, đổi hướng một lần rồi mới thông; qua chặng đầu thì nhẹ dần. ":"")+
  (khong.some(function(s){return s.name==="Tuần Không"})
   ?"Dấu Tuần Không ở đây lúc trẻ thường chưa rõ, về sau mới thành nếp; con cứ tích luỹ đều, đừng vội kết luận sớm về phần này.":""));
 /* L5 */
 var tam=fc.palaces.filter(function(p){return p.chi%4===pl.chi%4&&p.name!==pl.name});
 var oppP=byName(fc,pl.oppositePalace),nhiP=byChi(fc,NHI[pl.chi]);
 function side(p){var s=scored&&scored[p.name]!=null?scored[p.name]:6;
  return p.name+" ở "+p.chiName+(p.mainStars.length?" có "+p.mainStars.map(function(x){
     return x.name+(x.plain?" ("+x.plain+")":"")}).join(", "):" không sao chính, mượn phía đối diện")+
   ", phía này "+(s>=7?"đang thuận nên nâng cung đang xét theo":s<=4?"đang yếu nên kéo cung đang xét chậm lại":"ở mức vừa, nâng ép đều có")}
 P.push("Ba phía chiếu về: "+(pl.name==="Mệnh"
   ?"tam hợp là hai cung cùng nhóm đất với cung này, xung chiếu là cung đối diện tác động thẳng nhất, nhị hợp là cặp cung âm thầm đỡ nhau. ":"")+
  "tam hợp: "+tam.map(side).join("; ")+". xung chiếu: "+side(oppP)+". nhị hợp: "+side(nhiP)+". "+
  (function(){var ss=[tam[0],tam[1],oppP,nhiP].map(function(p){return scored&&scored[p.name]!=null?scored[p.name]:6});
    var avg=ss.reduce(function(a,b){return a+b},0)/4;
    return "Cân cả ba phía: lực chiếu về "+(avg>=6.5?"đang nâng cung này lên rõ":avg<=4.5?"đang ép cung này xuống rõ, sao trong cung tốt cũng bị kéo chậm":"nâng và ép gần ngang nhau, nên kết quả phần này tuỳ con giữ nề nếp ra sao")+
     (sc>=8&&avg<=5?", gốc sao trong cung thắng phía chiếu nên điểm vẫn cao, nhưng mặt ép ấy là chỗ con không được chủ quan":"")+
     (sc<=4&&avg>=6?", phía chiếu đỡ được phần nào nhưng gốc sao trong cung thua nên vẫn phải chăm gốc trước":"")+
     (sc>=8&&avg>5&&avg<6.5?", gốc sao trong cung mạnh nên điểm cao dù phía chiếu chỉ vừa":"")+
     (sc<=4&&avg<6&&avg>4.5?", gốc sao trong cung yếu nên điểm thấp dù phía chiếu không quá xấu":"")+". "})()+
  (pl.mainStars.length?"":"Cung này đã mượn sao xung chiếu ở trên nên thầy không tính lực xung chiếu lần hai.")+
  (pl.name==="Mệnh"?"Sao trong cung là gốc, ba phía là lực nâng và lực ép từ bên ngoài.":""));
 /* L6 */
 var cc=cachCuc(fc,pl),du=cc.filter(function(c){return c.du}),gan=cc.filter(function(c){return !c.du});
 P.push("Bộ sao đặc biệt: "+(du.length
  ?du.map(function(c){
     var frame=frameOf(fc,pl),pos=[];
     frame.forEach(function(p){p.mainStars.forEach(function(x){pos.push(x.name+" ở "+p.name+" đang "+(BRIGHT[x.bright]||"bình hoà")+(x.hoa?", mang "+x.hoa:""))})});
     var mo=frame.some(function(p){return p.mainStars.some(function(x){return x.bright==="H"})});
     var ky=frame.some(function(p){return p.stars.some(function(x){return x.hoa==="Hoá Kỵ"})});
     return "bộ sao "+c.ten+(pl.name==="Mệnh"?" thành cách tại Mệnh":" hội về cung này")+
      " — sao và vị trí thật: "+pos.join("; ")+
      (mo?". Trong bộ có sao đang mờ nên cách này giảm lực, thầy không gọi là cách trọn vẹn sáng":"")+
      (ky?". Có Hoá Kỵ trong tam phương tứ chính nên cách này bị vướng một phần":"")}).join(". ")+". "+
   (du[0].cat
    ?(sc<=4?"Bộ sao này đỡ được phần nào, nhưng gốc cung đang yếu nên thầy không gọi đây là chỗ dựa đường dài; con chăm gốc trước, bộ sao mới phát huy."
      :"Bộ sao này là điểm đỡ của phần này, con dựa vào đây mà đi đường dài được.")
    :"Bộ sao này là chỗ vướng của phần này, con đi chậm và rõ ràng ở đây thì gỡ được dần.")
  :"phần này không thành bộ sao đặc biệt nào trọn vẹn, thầy không gán tên cách cho đẹp; mạnh yếu của nó nằm ở sao chính, sao phụ và ba phía chiếu về đã kể.")+
  (gan.length?" Gần thành dạng "+gan.map(function(c){return c.ten+" nhưng còn thiếu: "+c.thieu.join(", ")}).join("; ")+
   ", nên thầy chưa gọi là cách trọn và không cộng điểm cách."+
   (gan.some(function(c){return c.ten==="Kình Đà giáp Kỵ"})?" Riêng Kình Đà giáp hai bên mà chưa có Kỵ ở giữa thì là dấu vướng vừa, không phải điểm đỡ.":""):""));
 /* L7 */
 var phi=phiHoa(pl,fc);
 P.push("Phi hoá Bắc phái (phi hoá một bước): "+(pl.name==="Mệnh"?"phi hoá là cách xem can của một cung làm bốn sao nào đổi tính và bay về cung nào, để thấy phần này đổ duyên và áp lực về đâu. ":"")+"Can cung này là "+
  CAN[pl.can]+": "+phi.map(function(x){
   return x.hoa+" bay tới "+x.star+" ở cung "+x.toPalace+(x.tuHoa?" (tự hoá, dấu này nằm ngay trong cung)":"")+
    (x.kyXung?" (Kỵ xung, dấu vướng chiếu thẳng sang cung này)":"")}).join("; ")+
  ". "+(function(){var loc=phi[0],ky=phi[3];
    return "Đường mở của phần này đổ về cung "+loc.toPalace+", chỗ vướng đổ về cung "+ky.toPalace+
     (ky.tuHoa?", vướng ngay tại chỗ nên con tự gỡ nề nếp của mình trước":ky.kyXung?", vướng chiếu thẳng sang nên phía đối diện là nơi phải rõ ràng nhất":"")+". "})());
 /* L8 */
 var adv=ADVICE[pl.name]||["đi từng bước vững","làm một việc nhỏ đều trong tuần này"];
 var lean=sc>=7?"phần này là chỗ dựa được của con, con nên dựa vào đây mà mở việc"
  :sc>=5?"phần này ở mức vừa, đi được nhưng phải chăm nề nếp thì mới bền"
  :"phần này là chỗ cần chăm nhiều, con đi chậm và rõ ràng thì mới nhẹ dần";
 var matEp="";
 if(sc>=8){var ep=[];
  if(scored&&scored[oppP.name]<=4)ep.push("xung chiếu "+oppP.name+" đang yếu");
  if(scored&&scored[nhiP.name]<=4)ep.push("nhị hợp "+nhiP.name+" đang yếu");
  if(khong.length)ep.push("dấu "+khong.map(function(x){return x.name}).join(", ")+" trong cung");
  if(phi[3].tuHoa)ep.push("tự hoá Kỵ ngay trong cung");
  if(ep.length)matEp=" Dù vậy mặt ép vẫn còn: "+ep.join(", ")+", con dựa vào phần này mà mở việc thì vẫn phải giữ đường lui."}
 P.push("Thầy chốt nghiêng: "+lean+"."+matEp+" "+
  "Hai đường: một là "+(DUONG_MOT[pl.name]||"giữ cách cũ ở phần "+pl.plain)+
  "; hai là "+adv[0]+". Đánh đổi thật là: "+
  (TRADEOFF[pl.name]||"đi nhanh thì tốn sức, đi chậm thì lâu thấy quả")+". Thầy nghiêng đường hai. "+
  "Việc làm ngay: con "+adv[1]+". "+
  "Điều kiện đổi chốt: "+(DOI_CHOT[pl.name]||"nếu việc thật cho thấy đường hai quá sức")+
  " thì "+(HAU_QUA[pl.name]||"thầy đổi chốt sang giữ nhịp cũ một chặng")+". "+
  "Thầy nói nghiêng theo lá số để con cân nhắc, không nói chắc điều gì sẽ xảy ra.");
 return P.join("\n\n")}
function elT(el,lang){return lang==="en"?EL_EN[el]:EL_ZH[el]}
function palaceDeepForeign(pl,fc,ds,ctx,scored,lang){
 var en=lang==="en",menhEl=ds.yearNapAmEl,na=napAm(pl.can,pl.chi),chiEl=CHI_EL[pl.chi];
 var sc=scored&&scored[pl.name]!=null?scored[pl.name]:6;
 var plain=en?PLAIN_EN[pl.name]:PLAIN_ZH[pl.name];
 var tam=fc.palaces.filter(function(p){return p.chi%4===pl.chi%4&&p.name!==pl.name});
 var oppP=byName(fc,pl.oppositePalace),nhiP=byChi(fc,NHI[pl.chi]);
 var cat=pl.stars.filter(function(s){return CAT.indexOf(s.name)>=0});
 var sat=pl.stars.filter(function(s){return SAT.indexOf(s.name)>=0||s.kind==="hung"});
 var cc=cachCuc(fc,pl),du=cc.filter(function(c){return c.du}),gan=cc.filter(function(c){return !c.du});
 var phi=phiHoa(pl,fc);
 function side(p){return p.name+" ("+(en?PLAIN_EN[p.name]:PLAIN_ZH[p.name])+") "+
  (p.mainStars.length?mainNames(p).join(", "):(en?"no main star":"无主星"))}
 if(en)return[
  "Palace ground and birth element: "+pl.name+" ("+plain+") sits at "+CAN[pl.can]+" "+pl.chiName+
   ", its nap-am (the element of the palace stem-branch pair) is "+na[0]+", "+elT(na[1],lang)+
   ", set against your birth element "+elT(menhEl,lang)+". The palace branch ground is "+elT(chiEl,lang)+
   ", named separately so the two are never merged into one label.",
  "Birth year and seat: you were born in "+ds.pillars.year+", and this palace stands on branch "+pl.chiName+
   (pl.isThan?". Your Body palace resides here, so this area becomes more self-built with age.":"."),
  pl.mainStars.length
   ?"Main stars: "+pl.mainStars.map(function(s){return s.name+" ("+(BRIGHT[s.bright]||"")+", "+elT(STAR_EL[s.name]||na[1],lang)+")"}).join(", ")+
    ". Their elements are read against both the palace ground and your birth element."
   :"Main stars: this palace has no main star of its own, so the reading borrows "+pl.oppositeMain.join(", ")+
    " from the opposite palace "+pl.oppositePalace+" — borrowed, not seated here.",
  "Supporting stars: "+(cat.length?cat.map(function(s){return s.name}).join(", "):"none prominent")+
   ". Challenging stars: "+(sat.length?sat.map(function(s){return s.name}).join(", "):"none heavy")+".",
  "Three directions shining in: the trine palaces are "+tam.map(side).join("; ")+
   ". The opposite palace is "+side(oppP)+". The secret-combination palace is "+side(nhiP)+".",
  "Special pattern: "+(du.length?"this palace forms "+du.map(function(c){return c.ten}).join(", ")+" with all conditions present."
   :"no complete special pattern here, so none is claimed.")+
   (gan.length?" Near "+gan.map(function(c){return c.ten}).join(", ")+" but a condition is missing.":""),
  "Flying transformations: the palace stem "+CAN[pl.can]+" sends "+phi.map(function(x){
   return x.hoa+" to "+x.star+" in "+x.toPalace+(x.tuHoa?" (self-transformation)":"")+(x.kyXung?" (clashing obstruction)":"")}).join("; ")+".",
  "My leaning: this area scores "+sc+"/10 as a reference only. Two paths: keep the old way here, safer but slower; "+
   "or make it explicit and steady, which I favour. Do now: one small concrete step this week in this area. "+
   "I would change this leaning if real facts show the second path exceeds your present foundation. Nothing here is certain."
 ].join("\n\n");
 return[
  "宫位五行与本命："+pl.name+"（"+plain+"）坐"+CAN[pl.can]+pl.chiName+"，宫位纳音为"+na[0]+"，属"+elT(na[1],lang)+
   "，与你的本命"+elT(menhEl,lang)+"相对照。宫支地气属"+elT(chiEl,lang)+"，两者分开标明，不混为一谈。",
  "生年与坐宫：你生于"+ds.pillars.year+"年，此宫坐"+pl.chiName+"地"+(pl.isThan?"。身宫正在此宫，越往后越靠自己经营。":"。"),
  pl.mainStars.length
   ?"主星："+pl.mainStars.map(function(s){return s.name+"（"+elT(STAR_EL[s.name]||na[1],lang)+"）"}).join("、")+
    "。星的五行同时与宫位地气和本命对照来看。"
   :"主星：此宫无主星，借对宫"+pl.oppositePalace+"的"+pl.oppositeMain.join("、")+"来读——是借，不是坐在此宫。",
  "辅星：吉星有"+(cat.length?cat.map(function(s){return s.name}).join("、"):"无突出者")+
   "；煞星有"+(sat.length?sat.map(function(s){return s.name}).join("、"):"无重者")+"。",
  "三方照会：三合宫为"+tam.map(side).join("；")+"。对宫为"+side(oppP)+"。暗合宫为"+side(nhiP)+"。",
  "特殊格局："+(du.length?"此宫成"+du.map(function(c){return c.ten}).join("、")+"，条件俱足。"
   :"此宫未成完整特殊格局，不强安格局名。")+(gan.length?"近"+gan.map(function(c){return c.ten}).join("、")+"而条件未足。":""),
  "飞化：宫干"+CAN[pl.can]+"飞出"+phi.map(function(x){
   return x.hoa+"入"+x.star+"（在"+x.toPalace+"）"+(x.tuHoa?"（自化）":"")+(x.kyXung?"（忌冲）":"")}).join("；")+"。",
  "我的倾向：此宫参考分"+sc+"/10。两条路：一是守旧法，稳而慢；二是把此事做明、做稳，我倾向后者。"+
   "眼下先做一步：本周在此事上完成一件具体小事。若现实条件显示后者超出你现在的根基，我会改倾向。此处不作定论。"
 ].join("\n\n")}
function generalDeep(fc,ds,ctx,scored,lang){
 if(!fc||!ds||(ctx&&ctx.young))return "";
 lang=langOf(lang);
 var menh=byName(fc,"Mệnh"),than=fc.palaces.find(function(p){return p.isThan});
 var hoaAt={};fc.palaces.forEach(function(p){p.stars.forEach(function(s){
  if(s.hoa&&!hoaAt[s.hoa])hoaAt[s.hoa]={palace:p.name,star:s.name}})});
 var cc=cachCuc(fc,menh).filter(function(c){return c.du});
 if(lang==="en")return "Overall foundation: birth element "+elT(ds.yearNapAmEl,lang)+
  ", bureau element "+elT(ds.chart.cucEl,lang)+". The Life palace holds "+
  (menh.mainStars.length?mainNames(menh).join(", "):"no main star, borrowing the opposite palace")+
  "; the Body resides in "+(than?than.name:"")+". Birth-year transformations: "+
  HOA.map(function(h){return hoaAt[h]?h+" on "+hoaAt[h].star+" in "+hoaAt[h].palace:""}).filter(Boolean).join("; ")+
  (cc.length?". Pattern at the Life palace: "+cc.map(function(c){return c.ten}).join(", ")+".":".")+
  " My leaning: build on the strongest palace first and repair the weakest slowly; nothing here is certain.";
 if(lang==="zh")return "命盘总纲：本命属"+elT(ds.yearNapAmEl,lang)+"，局属"+elT(ds.chart.cucEl,lang)+
  "。命宫主星为"+(menh.mainStars.length?mainNames(menh).join("、"):"无主星，借对宫")+
  "；身宫在"+(than?than.name:"")+"。生年四化："+
  HOA.map(function(h){return hoaAt[h]?h+"在"+hoaAt[h].star+"（"+hoaAt[h].palace+"）":""}).filter(Boolean).join("；")+
  (cc.length?"。命宫格局："+cc.map(function(c){return c.ten}).join("、")+"。":"。")+
  "我的倾向：先靠最稳的一宫立足，最弱的一宫慢慢修；此处不作定论。";
 var GEN=SINH,me=ds.yearNapAmEl,ce=ds.chart.cucEl;
 var mc=GEN[ce]===me?"nhịp đời nâng bản mệnh, hoàn cảnh thường nuôi con lớn dần"
  :GEN[me]===ce?"bản mệnh nuôi nhịp đời, con bỏ công trước, thành quả đến sau"
  :KHAC[ce]===me?"nhịp đời có phần ép bản mệnh, con trưởng thành qua thử thách"
  :KHAC[me]===ce?"bản mệnh thắng nhịp đời, con tự tạo được đường đi":"bản mệnh và nhịp đời cùng một tính chất, con đi đều một hướng";
 return "Tổng quát bản mệnh: Bản mệnh của con là "+(window.DHTL_BASE?window.DHTL_BASE.napAmName(ds.pillars.raw.year):"")+
  ", hành "+me+"; Cục là "+({Thuỷ:"Thuỷ nhị cục",Mộc:"Mộc tam cục",Kim:"Kim tứ cục",Thổ:"Thổ ngũ cục",Hoả:"Hoả lục cục"}[ce]||ce)+
  " nên đại vận khởi từ tuổi "+ds.chart.cuc+" tuổi âm, "+mc+". Cung Mệnh đóng ở "+menh.chiName+
  (menh.mainStars.length?" có "+menh.mainStars.map(function(s){
    return s.name+" đang "+(BRIGHT[s.bright]||"bình hoà")}).join(", ")
   :", không có sao chính đứng riêng nên thầy mượn sao cung đối diện để đọc")+
  "; Thân cư "+(than?than.name:"")+". Bốn dấu ấn năm sinh: "+
  HOA.map(function(h){return hoaAt[h]?h+" ở "+hoaAt[h].star+" thuộc cung "+hoaAt[h].palace:""}).filter(Boolean).join("; ")+"."+
  (cc.length?" Nền lá số thành dạng "+cc.map(function(c){return c.ten}).join(", ")+", đủ điều kiện sao hội về Mệnh.":"")+
  (function(){var tamM=fc.palaces.filter(function(x){return x.chi%4===menh.chi%4&&x.name!=="Mệnh"});
    var oppM=byName(fc,menh.oppositePalace);
    return " Tam phương tứ chính của Mệnh gồm "+tamM.map(function(x){return x.name+(x.mainStars.length?" có "+mainNames(x).join(", "):" không sao chính")}).join("; ")+
     "; xung chiếu "+oppM.name+(oppM.mainStars.length?" có "+mainNames(oppM).join(", "):"")+
     " — nền người của con đọc từ cả bốn phía ấy, không chỉ sao tại Mệnh."})()+
  (function(){if(!scored)return "";var arr=fc.palaces.slice().sort(function(a,b){return (scored[b.name]||0)-(scored[a.name]||0)});
    var yeu=arr.filter(function(x){return (scored[x.name]||0)<=(scored[arr[arr.length-1].name]||0)});
    return " Thầy tự đặt thang điểm tham khảo cho từng cung để so phần nào thuận phần nào cần chăm, điểm cao nhất là chỗ dựa tương đối chứ không phải trọn vẹn tuyệt đối."+
     " Hai chỗ dựa của con là "+arr[0].name+" ("+arr[0].plain+") và "+arr[1].name+" ("+arr[1].plain+")."+
     " Phần cần chăm nhất là "+arr[arr.length-1].name+" ("+arr[arr.length-1].plain+")"+
     (yeu.length>1?", ngang điểm với "+yeu.slice(0,-1).map(function(x){return x.name}).join(", ")+
      "; thầy nêu "+arr[arr.length-1].name+" trước vì nó chạm trực tiếp nhất tới nề nếp hằng ngày của con":"")+". "})()+
  " Thầy chốt nền người: con dựa phần thuận nhất làm chỗ đứng, phần yếu nhất sửa chậm bằng nề nếp, không lấy một chặng khó làm thước đo cả đời. "+
  "Việc rèn dài hạn là giữ một việc chính cho chắc và ghi lại mốc thật để nghiệm lý cùng thầy."}
function daiVanDeep(fc,ds,ctx,scored,lang){
 if(!fc||!ds||(ctx&&ctx.young))return [];
 lang=langOf(lang);
 return fc.daiVans.map(function(d){
  var pl=byChi(fc,d.chi),na=napAm(pl.can,pl.chi),r=rel(na[1],ds.yearNapAmEl);
  var sc=scored&&scored[pl.name]!=null?scored[pl.name]:6;
  var phi=phiHoa(pl,fc),loc=phi[0],ky=phi[3];
  var nhip=sc>=7?"mở":sc>=5?"giữ":"chậm";
  if(lang==="en")return "Age "+d.fromAge+"–"+d.toAge+": the decade enters "+pl.name+" ("+PLAIN_EN[pl.name]+
   ") at "+pl.chiName+", nap-am "+na[0]+" "+elT(na[1],lang)+" against birth element "+elT(ds.yearNapAmEl,lang)+
   ", main stars "+(pl.mainStars.length?mainNames(pl).join(", "):"borrowed from opposite")+
   ". Flying transformations of the decade stem send "+loc.hoa+" to "+loc.toPalace+" and "+ky.hoa+" to "+ky.toPalace+
   ". Decade rhythm: "+(nhip==="mở"?"open":nhip==="giữ"?"hold":"slow")+
   " — do the work of this palace steadily, avoid forcing big irreversible moves when the rhythm is slow.";
  if(lang==="zh")return "年龄"+d.fromAge+"–"+d.toAge+"岁：大运入"+pl.name+"（"+PLAIN_ZH[pl.name]+"）在"+pl.chiName+
   "，纳音"+na[0]+"属"+elT(na[1],lang)+"，与本命"+elT(ds.yearNapAmEl,lang)+"对照，主星"+
   (pl.mainStars.length?mainNames(pl).join("、"):"借对宫")+"。大运宫干飞化："+loc.hoa+"入"+loc.toPalace+
   "，"+ky.hoa+"入"+ky.toPalace+"。大运节奏为"+(nhip==="mở"?"开":nhip==="giữ"?"守":"缓")+
   "——稳做此宫之事，节奏缓时不强推不可逆的大决定。";
  var tamD=fc.palaces.filter(function(p){return p.chi%4===pl.chi%4&&p.name!==pl.name});
  var oppD=byName(fc,pl.oppositePalace);
  var tuoiViec=d.fromAge<16?"Chặng này việc chính là học, sức khoẻ và nề nếp nhà"
   :d.fromAge<26?"Chặng này hợp học nghề, thử sức và chọn người đi cùng"
   :d.fromAge<46?"Chặng này hợp gây dựng việc và tổ ấm, đi vững quan trọng hơn đi nhanh"
   :d.fromAge<66?"Chặng này hợp giữ nền, truyền kinh nghiệm và chăm sức đều"
   :"Chặng này là khung tham khảo nhịp đời, việc chính là nghỉ ngơi, gia đình và truyền lại điều đã học";
  return "Tuổi "+d.fromAge+"–"+d.toAge+" (tuổi âm): đại vận vào cung "+pl.name+" ("+pl.plain+") ở đất "+pl.chiName+
   ", nạp âm cung "+na[0]+" hành "+na[1]+", "+relTextVi(r,na[1],ds.yearNapAmEl)+
   ". Sao chính của chặng: "+(pl.mainStars.length?pl.mainStars.map(function(s){
     return s.name+" đang "+(BRIGHT[s.bright]||"bình hoà")}).join(", "):"không có sao chính, mượn cung đối diện "+pl.oppositePalace)+
   ". Tam hợp chặng là "+tamD.map(function(p){return p.name+(p.mainStars.length?" có "+mainNames(p).join(", "):" không sao chính, mượn phía đối diện")}).join("; ")+
   "; xung chiếu là "+oppD.name+(oppD.mainStars.length?" có "+mainNames(oppD).join(", "):" không sao chính")+
   ". Phi hoá can cung chặng đủ bốn hoá: "+phi.map(function(x){return x.hoa+" bay tới "+x.star+" ở cung "+x.toPalace}).join(", ")+
   " — chặng này mở đường cho phần "+(byName(fc,loc.toPalace)?byName(fc,loc.toPalace).plain:loc.toPalace)+
   ", chỗ phải gỡ chậm là phần "+(byName(fc,ky.toPalace)?byName(fc,ky.toPalace).plain:ky.toPalace)+
   ". "+tuoiViec+". Nhịp chặng là "+nhip+", việc của chặng gắn với phần "+pl.plain+": "+
   (d.fromAge>=66
     ?(nhip==="mở"?"hợp chia sẻ kinh nghiệm, sum họp và làm việc nhẹ có ích; tránh gánh việc nặng kéo dài."
       :nhip==="giữ"?"giữ nhịp sinh hoạt đều, giấy tờ nhà cửa để con cháu rõ ràng; tránh thay đổi lớn không cần thiết."
       :"ưu tiên sức khoẻ, nghỉ ngơi và gia đình; hoãn việc mạo hiểm, đây là chặng giữ an.")
     :(nhip==="mở"?"nên "+(ADVICE[pl.name]?ADVICE[pl.name][0]:"nhận phần việc có trách nhiệm rõ")+"; tránh mở bằng đòn bẩy và hứa quá sức."
       :nhip==="giữ"?"làm chắc phần "+pl.plain+" đang có, sửa chỗ mờ trong giấy tờ và lời hứa; tránh đổi hướng lớn chỉ vì một cơ hội ngắn."
       :"ưu tiên giữ sức, giữ dự phòng và giấy tờ rõ ràng ở phần "+pl.plain+", hoãn việc mạo hiểm lớn; chặng chậm là lúc đắp nền."))})}
function tieuVanDeep(fc,ds,ctx,scored,lang,offset){
 if(!fc||!ds||(ctx&&ctx.young))return "";
 lang=langOf(lang);offset=offset||0;
 var year=fc.luuNien.lunarYear+offset,age=ds.chart.lunarAge+offset;
 var yearCan=((year-4)%10+10)%10,yearChi=((year-4)%12+12)%12;
 var start=[10,7,4,1,10,7,4,1,10,7,4,1] /*tuViLuanSau1310 tieu han khoi dung chuan*/[((ds.pillars.raw.year.chi%12)+12)%12];
 var tvChi=ds.profile.gender==="nu"?(((start-(age-1))%12)+12)%12:((start+age-1)%12);
 var tvPl=byChi(fc,tvChi),lnPl=byChi(fc,yearChi);
 var hoa=TU_HOA[yearCan].map(function(star,i){var to=starPalace(fc,star);
  return{hoa:HOA[i],star:star,toPalace:to?to.name:""}});
 var dv=fc.daiVans.find(function(d){return age>=d.fromAge&&age<=d.toAge});
 var dvPl=dv?byChi(fc,dv.chi):null;
 var scTv=scored&&scored[tvPl.name]!=null?scored[tvPl.name]:6;
 var scDv=dvPl&&scored&&scored[dvPl.name]!=null?scored[dvPl.name]:6;
 if(lang==="en")return "Minor luck "+year+" (lunar age "+age+"): the minor-luck palace is "+tvPl.name+
  " ("+PLAIN_EN[tvPl.name]+"), while the annual palace is "+lnPl.name+". Annual transformations: "+
  hoa.map(function(x){return x.hoa+" on "+x.star+" in "+x.toPalace}).join("; ")+
  ". Against the current decade "+(dvPl?dvPl.name:"")+", this year "+(scTv>=6&&scDv>=6?"moves with the decade"
   :scTv<=5&&scDv>=6?"slows inside a good decade, so keep the long direction"
   :scTv>=6&&scDv<=5?"opens a window inside a heavy decade":"asks for care in both layers")+
  ". Do now: one concrete step in "+PLAIN_EN[tvPl.name]+" this month, recorded in writing.";
 if(lang==="zh")return "小运"+year+"年（虚岁"+age+"）：小运宫为"+tvPl.name+"（"+PLAIN_ZH[tvPl.name]+
  "），流年宫为"+lnPl.name+"。流年四化："+hoa.map(function(x){return x.hoa+"在"+x.star+"（"+x.toPalace+"）"}).join("；")+
  "。与当前大运"+(dvPl?dvPl.name:"")+"对照，今年"+(scTv>=6&&scDv>=6?"与大运同顺"
   :scTv<=5&&scDv>=6?"在好大运中放慢，长方向不变":scTv>=6&&scDv<=5?"在重的大运中开一扇窗":"两层都要谨慎")+
  "。眼下先做一步：本月在"+PLAIN_ZH[tvPl.name]+"上完成一件具体事，并记录下来。";
 var khoiChi=[10,7,4,1,10,7,4,1,10,7,4,1] /*tuViLuanSau1310 tieu han khoi dung chuan*/[((ds.pillars.raw.year.chi%12)+12)%12];
 return "Tiểu vận năm "+year+" (tuổi âm "+age+"): tiểu hạn khởi từ đất "+CHI[khoiChi]+
  " theo tam hợp chi năm sinh, "+(ds.profile.gender==="nu"?"nữ đi nghịch":"nam đi thuận")+
  " mỗi tuổi một cung, năm nay rơi vào cung "+tvPl.name+" ("+tvPl.plain+
  ") ở đất "+tvPl.chiName+(tvPl.mainStars.length?", sao chính "+mainNames(tvPl).join(", "):", không sao chính, mượn cung đối diện")+
  ". Lưu niên năm "+year+" là năm "+CAN[yearCan]+" "+CHI[yearChi]+", cung lưu niên thái tuế là "+lnPl.name+
  " ("+lnPl.plain+"); tiểu hạn và lưu niên là hai lớp khác nhau, thầy đọc cả hai chứ không trộn làm một. "+
  "Lưu niên tứ hoá theo can "+CAN[yearCan]+": "+hoa.map(function(x){
   return x.hoa+" ở "+x.star+" thuộc cung "+x.toPalace}).join("; ")+". "+
  "Đối chiếu đại vận đang chạy"+(dv?" (tuổi "+dv.fromAge+"–"+dv.toAge+", cung "+dvPl.name+")":"")+
  ": năm này "+(scTv>=6&&scDv>=6?"thuận chồng thuận, con dấn thêm một bước đã chuẩn bị kỹ"
   :scTv<=5&&scDv>=6?"chậm lại trong một chặng mười năm tốt, con giữ hướng dài, đừng vì một năm chậm mà đổi cả đường"
   :scTv>=6&&scDv<=5?"mở một cửa sổ thuận trong chặng nền hơi nặng, việc cần quyết thì tranh thủ trong năm này, vẫn giữ đường lui"
   :"cả chặng và năm cùng cần chăm, con giữ sức, giữ dự phòng, giấy tờ rõ ràng, hoãn việc mạo hiểm lớn")+
  ". Thầy chốt nhịp năm nghiêng về phần "+tvPl.plain+
  ". Việc làm ngay trong năm "+year+": con "+(ADVICE[tvPl.name]?ADVICE[tvPl.name][1]:"làm một việc cụ thể thuộc phần này")+", rồi ghi lại kết quả bằng văn bản để cuối năm đối chiếu. "+
  "Nếu việc tiền trong năm chưa rõ giấy tờ và số liệu, thầy giữ chốt cũ, không đổi chốt chỉ vì điểm cung."}
window.DH_TUVI_SAU={palaceDeep:palaceDeep,generalDeep:generalDeep,daiVanDeep:daiVanDeep,
 tieuVanDeep:tieuVanDeep,phiHoa:phiHoa,cachCuc:cachCuc,scoreDetail:scoreDetail,napAm:napAm};
})();
