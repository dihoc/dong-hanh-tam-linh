/*tuViLuanSau1310+tuViCachCuc1400+tuViNgoaiLe1359: luan Tu Vi sau 8 lop x 12 cung + tong quat + dai van + tieu van.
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
var CACH_DK={"Tử Phủ đồng cung":"điều kiện riêng là Tử Vi và Thiên Phủ cùng đóng ngay một cung, sao lõi sáng thì cách mới trọn",
"Phủ Tướng triều viên":"điều kiện riêng là Thiên Phủ và Thiên Tướng cùng hội về tam phương tứ chính của cung này, một trong hai sao phải đứng ngay cung hoặc chiếu thẳng về",
"Nhật Nguyệt đồng cung":"điều kiện riêng là Thái Dương và Thái Âm cùng đóng ngay một cung",
"Nhật Nguyệt chiếu":"điều kiện riêng là Thái Dương và Thái Âm cùng hội chiếu về cung này từ tam phương tứ chính",
"Cơ Nguyệt Đồng Lương":"điều kiện riêng là đủ bốn sao Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương hội về tam phương tứ chính",
"Sát Phá Tham":"điều kiện riêng là đủ ba sao Thất Sát, Phá Quân, Tham Lang hội về tam phương tứ chính, cách này mạnh về đổi hướng chứ không êm",
"Liêm Phủ đồng cung":"điều kiện riêng là Liêm Trinh và Thiên Phủ cùng đóng ngay một cung, thành cách tại cung chứ không chỉ hội về",
"Vũ Phủ đồng cung":"điều kiện riêng là Vũ Khúc và Thiên Phủ cùng đóng ngay một cung",
"Vũ Phủ hội chiếu":"điều kiện riêng là Vũ Khúc và Thiên Phủ hội chiếu về cung này từ tam phương tứ chính",
"Cự Nhật":"điều kiện riêng là Cự Môn và Thái Dương cùng hội về tam phương tứ chính, Thái Dương sáng thì mặt vướng của Cự Môn nhẹ đi",
"Dương Lương":"điều kiện riêng là Thái Dương và Thiên Lương cùng hội về tam phương tứ chính, thành cách tại phía chiếu về cung này",
"Khôi Việt giáp cung":"điều kiện riêng là Thiên Khôi và Thiên Việt đứng hai cung kề hai bên giáp cung này",
"Tả Hữu giáp cung":"điều kiện riêng là Tả Phù và Hữu Bật đứng hai cung kề hai bên giáp cung này",
"Xương Khúc giáp cung":"điều kiện riêng là Văn Xương và Văn Khúc đứng hai cung kề hai bên giáp cung này",
"Không Kiếp giáp cung":"điều kiện riêng là Địa Không và Địa Kiếp đứng hai cung kề hai bên giáp cung này, đây là dấu vướng chứ không phải điểm đỡ",
"Hoả Linh giáp cung":"điều kiện riêng là Hỏa Tinh và Linh Tinh đứng hai cung kề hai bên giáp cung này, đây là dấu nóng vội chứ không phải điểm đỡ",
"Kình Đà giáp Kỵ":"điều kiện riêng là Kình Dương và Đà La giáp hai bên và Hoá Kỵ đóng ngay cung này ở giữa",
"Lộc Mã giao trì":"điều kiện riêng là Lộc Tồn (hoặc sao mang Hoá Lộc) và Thiên Mã cùng đóng ngay cung này, thiếu một trong hai thì chưa thành cách",
"Tam Kỳ gia hội":"điều kiện riêng là ba dấu Hoá Lộc, Hoá Quyền, Hoá Khoa cùng đóng ngay cung này"};
var EL_EN={"Kim":"Metal","Mộc":"Wood","Thuỷ":"Water","Hoả":"Fire","Thổ":"Earth"};
var EL_ZH={"Kim":"金","Mộc":"木","Thuỷ":"水","Hoả":"火","Thổ":"土"};
var STAR_EN1424={"Thiên Phúc":"Tian Fu","Thiên Tài":"Tian Cai","Thiên Thọ":"Tian Shou","Thiên Thương":"Tian Shang","Thiên Sứ":"Tian Shi","Thiên La":"Tian Luo","Địa Võng":"Di Wang","Giải Thần":"Jie Shen","Nguyệt Giải":"Yue Jie","Thiên Giải":"Tian Jie","Địa Giải":"Di Jie","Thiên Đức":"Tian De","Nguyệt Đức":"Yue De","Thiên Hình":"Tian Xing","Thiên Diêu":"Tian Yao","Thiên Y":"Tian Yi","Hoa Cái":"Hua Gai","Thiên Không":"Tian Kong","Thai Phụ":"Tai Fu","Phong Cáo":"Feng Gao","Quốc Ấn":"Guo Yin","Đường Phù":"Tang Fu","Phá Toái":"Po Sui","Kiếp Sát":"Jie Sha","Đào Hoa":"Tao Hua","Hồng Loan":"Hong Luan","Thiên Hỷ":"Tian Xi","Long Trì":"Long Chi","Phượng Các":"Feng Ge","Tam Thai":"San Tai","Bát Tọa":"Ba Zuo","Trường Sinh":"Chang Sheng","Mộc Dục":"Mu Yu","Quan Đới":"Guan Dai","Lâm Quan":"Lin Guan","Đế Vượng":"Di Wang","Suy":"Shuai","Bệnh":"Bing","Tử":"Si","Mộ":"Mu","Tuyệt":"Jue","Thai":"Tai","Dưỡng":"Yang","Bác Sĩ":"Bo Shi","Lực Sĩ":"Li Shi","Thanh Long":"Qing Long","Tiểu Hao":"Xiao Hao","Tướng Quân":"Jiang Jun","Tấu Thư":"Zou Shu","Phi Liêm":"Fei Lian","Hỷ Thần":"Xi Shen","Bệnh Phù":"Bing Fu","Đại Hao":"Da Hao","Phục Binh":"Fu Bing","Quan Phủ":"Guan Fu","Thiếu Dương":"Shao Yang","Thiếu Âm":"Shao Yin","Quan Phù":"Guan Fu","Tử Phù":"Si Fu","Tuế Phá":"Sui Po","Long Đức":"Long De","Phúc Đức":"Fu De","Điếu Khách":"Diao Ke","Trực Phù":"Zhi Fu","Thái Tuế":"Tai Sui","Tang Môn":"Tang Men","Bạch Hổ":"Bai Hu","Thiên Khốc":"Tian Ku","Thiên Hư":"Tian Xu","Lộc Tồn":"Lu Cun","Kình Dương":"Qing Yang","Đà La":"Tuo Luo","Thiên Mã":"Tian Ma","Hỏa Tinh":"Huo Xing","Linh Tinh":"Ling Xing","Địa Không":"Di Kong","Địa Kiếp":"Di Jie","Cô Thần":"Gu Chen","Quả Tú":"Gua Su","Tả Phù":"Zuo Fu","Hữu Bật":"You Bi","Thiên Khôi":"Tian Kui","Thiên Việt":"Tian Yue","Văn Xương":"Wen Chang","Văn Khúc":"Wen Qu","Tuần Không":"Xun Kong","Triệt Không":"Jie Kong","Hoá Lộc":"Hua Lu","Hoá Quyền":"Hua Quan","Hoá Khoa":"Hua Ke","Hoá Kỵ":"Hua Ji","Tử Vi":"Zi Wei","Thiên Cơ":"Tian Ji","Thái Dương":"Tai Yang","Vũ Khúc":"Wu Qu","Thiên Đồng":"Tian Tong","Liêm Trinh":"Lian Zhen","Thiên Phủ":"Tian Fu","Thái Âm":"Tai Yin","Tham Lang":"Tan Lang","Cự Môn":"Ju Men","Thiên Tướng":"Tian Xiang","Thiên Lương":"Tian Liang","Thất Sát":"Qi Sha","Phá Quân":"Po Jun","Ân Quang":"En Guang","Thiên Quý":"Tian Gui","Thiên Quan":"Tian Guan"};
var STAR_ZH1424={"Thiên Phúc":"天福","Thiên Tài":"天才","Thiên Thọ":"天寿","Thiên Thương":"天伤","Thiên Sứ":"天使","Thiên La":"天罗","Địa Võng":"地网","Giải Thần":"解神","Nguyệt Giải":"月解","Thiên Giải":"天解","Địa Giải":"地解","Thiên Đức":"天德","Nguyệt Đức":"月德","Thiên Hình":"天刑","Thiên Diêu":"天姚","Thiên Y":"天医","Hoa Cái":"华盖","Thiên Không":"天空","Thai Phụ":"台辅","Phong Cáo":"封诰","Quốc Ấn":"国印","Đường Phù":"唐符","Phá Toái":"破碎","Kiếp Sát":"劫煞","Đào Hoa":"桃花","Hồng Loan":"红鸾","Thiên Hỷ":"天喜","Long Trì":"龙池","Phượng Các":"凤阁","Tam Thai":"三台","Bát Tọa":"八座","Trường Sinh":"长生","Mộc Dục":"沐浴","Quan Đới":"冠带","Lâm Quan":"临官","Đế Vượng":"帝旺","Suy":"衰","Bệnh":"病","Tử":"死","Mộ":"墓","Tuyệt":"绝","Thai":"胎","Dưỡng":"养","Bác Sĩ":"博士","Lực Sĩ":"力士","Thanh Long":"青龙","Tiểu Hao":"小耗","Tướng Quân":"将军","Tấu Thư":"奏书","Phi Liêm":"飞廉","Hỷ Thần":"喜神","Bệnh Phù":"病符","Đại Hao":"大耗","Phục Binh":"伏兵","Quan Phủ":"官符","Thiếu Dương":"少阳","Thiếu Âm":"少阴","Quan Phù":"官符","Tử Phù":"死符","Tuế Phá":"岁破","Long Đức":"龙德","Phúc Đức":"福德","Điếu Khách":"吊客","Trực Phù":"直符","Thái Tuế":"太岁","Tang Môn":"丧门","Bạch Hổ":"白虎","Thiên Khốc":"天哭","Thiên Hư":"天虚","Lộc Tồn":"禄存","Kình Dương":"擎羊","Đà La":"陀罗","Thiên Mã":"天马","Hỏa Tinh":"火星","Linh Tinh":"铃星","Địa Không":"地空","Địa Kiếp":"地劫","Cô Thần":"孤辰","Quả Tú":"寡宿","Tả Phù":"左辅","Hữu Bật":"右弼","Thiên Khôi":"天魁","Thiên Việt":"天钺","Văn Xương":"文昌","Văn Khúc":"文曲","Tuần Không":"旬空","Triệt Không":"截空","Hoá Lộc":"化禄","Hoá Quyền":"化权","Hoá Khoa":"化科","Hoá Kỵ":"化忌","Tử Vi":"紫微","Thiên Cơ":"天机","Thái Dương":"太阳","Vũ Khúc":"武曲","Thiên Đồng":"天同","Liêm Trinh":"廉贞","Thiên Phủ":"天府","Thái Âm":"太阴","Tham Lang":"贪狼","Cự Môn":"巨门","Thiên Tướng":"天相","Thiên Lương":"天梁","Thất Sát":"七杀","Phá Quân":"破军","Ân Quang":"恩光","Thiên Quý":"天贵","Thiên Quan":"天官"};
var PAL_EN1424={"Mệnh":"Self palace","Phụ Mẫu":"Parents palace","Phúc Đức":"Fortune palace","Điền Trạch":"Property palace","Quan Lộc":"Career palace","Nô Bộc":"Friends palace","Thiên Di":"Travel palace","Tật Ách":"Health palace","Tài Bạch":"Wealth palace","Tử Tức":"Children palace","Phu Thê":"Spouse palace","Huynh Đệ":"Siblings palace"};
var PAL_ZH1424={"Mệnh":"命宫","Phụ Mẫu":"父母宫","Phúc Đức":"福德宫","Điền Trạch":"田宅宫","Quan Lộc":"官禄宫","Nô Bộc":"奴仆宫","Thiên Di":"迁移宫","Tật Ách":"疾厄宫","Tài Bạch":"财帛宫","Tử Tức":"子女宫","Phu Thê":"夫妻宫","Huynh Đệ":"兄弟宫"};
function sn1424(n,lang){return lang==="en"?(STAR_EN1424[n]||n):lang==="zh"?(STAR_ZH1424[n]||n):n;}
function pn1424(n,lang){return lang==="en"?(PAL_EN1424[n]||n):lang==="zh"?(PAL_ZH1424[n]||n):n;}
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
 function coreOf(names){return (names||[]).map(function(n){var pp=null,st=null;
  fc.palaces.forEach(function(q){q.stars.forEach(function(x){if(x.name===n){pp=q;st=x}})});
  return st?{name:n,palace:pp.name,chiName:pp.chiName,bright:st.bright||"",hoa:st.hoa||"",plain:st.plain||""}:null}).filter(Boolean)}
 function add(ten,du,thieu,diem,cat,core){out.push({ten:ten,du:!!du,thieu:thieu||[],diem:du?diem:0,cat:cat!==false,core:coreOf(core),dk:CACH_DK[ten]||""})}
 function bothAt(a,b){return at[a]&&at[b]}
 function bothFrame(a,b){return inF[a]&&inF[b]&&(at[a]||at[b])}
 if(bothAt("Tử Vi","Thiên Phủ"))add("Tử Phủ đồng cung",1,[],0.9,true,["Tử Vi","Thiên Phủ"]);
 else if(inF["Tử Vi"]&&inF["Thiên Phủ"]&&(at["Tử Vi"]||at["Thiên Phủ"]))
  add("Tử Phủ đồng cung",0,["Tử Vi ở "+(inF["Tử Vi"]?inF["Tử Vi"].name:"")+", Thiên Phủ ở "+(inF["Thiên Phủ"]?inF["Thiên Phủ"].name:"")+", chưa cùng đứng một cung"],0);
 if(bothFrame("Thiên Phủ","Thiên Tướng"))add("Phủ Tướng triều viên",1,[],0.7,true,["Thiên Phủ","Thiên Tướng"]);
 if(bothAt("Thái Dương","Thái Âm"))add("Nhật Nguyệt đồng cung",1,[],0.7,true,["Thái Dương","Thái Âm"]);
 else if(bothFrame("Thái Dương","Thái Âm"))add("Nhật Nguyệt chiếu",1,[],0.5,true,["Thái Dương","Thái Âm"]);
 var cndl=["Thiên Cơ","Thái Âm","Thiên Đồng","Thiên Lương"].filter(function(n){return inF[n]});
 if(cndl.length===4&&(at["Thiên Cơ"]||at["Thái Âm"]||at["Thiên Đồng"]||at["Thiên Lương"]))
  add("Cơ Nguyệt Đồng Lương",1,[],0.7,true,["Thiên Cơ","Thái Âm","Thiên Đồng","Thiên Lương"]);
 else if(cndl.length===3&&(at["Thiên Cơ"]||at["Thái Âm"]||at["Thiên Đồng"]||at["Thiên Lương"]))
  add("Cơ Nguyệt Đồng Lương",0,["còn thiếu "+["Thiên Cơ","Thái Âm","Thiên Đồng","Thiên Lương"].filter(function(n){return !inF[n]}).join(", ")+" trong tam phương tứ chính"],0);
 var spt=["Thất Sát","Phá Quân","Tham Lang"].filter(function(n){return inF[n]});
 if(spt.length===3&&(at["Thất Sát"]||at["Phá Quân"]||at["Tham Lang"]))add("Sát Phá Tham",1,[],0.6,true,["Thất Sát","Phá Quân","Tham Lang"]);
 else if(spt.length===2&&(at["Thất Sát"]||at["Phá Quân"]||at["Tham Lang"]))
  add("Sát Phá Tham",0,["còn thiếu "+["Thất Sát","Phá Quân","Tham Lang"].filter(function(n){return !inF[n]}).join(", ")+" trong tam phương tứ chính"],0);
 if(bothAt("Liêm Trinh","Thiên Phủ"))add("Liêm Phủ đồng cung",1,[],0.6,true,["Liêm Trinh","Thiên Phủ"]);
 if(bothAt("Vũ Khúc","Thiên Phủ"))add("Vũ Phủ đồng cung",1,[],0.6,true,["Vũ Khúc","Thiên Phủ"]);
 else if(bothFrame("Vũ Khúc","Thiên Phủ"))add("Vũ Phủ hội chiếu",1,[],0.4,true,["Vũ Khúc","Thiên Phủ"]);
 if(bothFrame("Cự Môn","Thái Dương"))add("Cự Nhật",1,[],0.5,true,["Cự Môn","Thái Dương"]);
 if(bothFrame("Thái Dương","Thiên Lương"))add("Dương Lương",1,[],0.5,true,["Thái Dương","Thiên Lương"]);
 /* giap cung: hai sao o hai cung ke hai ben */
 function giap(a,b){var L=byChi(fc,pl.chi-1),R=byChi(fc,pl.chi+1);
  function has(p,n){return p&&p.stars.some(function(s){return s.name===n})}
  return (has(L,a)&&has(R,b))||(has(L,b)&&has(R,a))}
 if(giap("Thiên Khôi","Thiên Việt"))add("Khôi Việt giáp cung",1,[],0.6,true,["Thiên Khôi","Thiên Việt"]);
 if(giap("Tả Phù","Hữu Bật"))add("Tả Hữu giáp cung",1,[],0.6,true,["Tả Phù","Hữu Bật"]);
 if(giap("Văn Xương","Văn Khúc"))add("Xương Khúc giáp cung",1,[],0.5,true,["Văn Xương","Văn Khúc"]);
 if(giap("Địa Không","Địa Kiếp"))add("Không Kiếp giáp cung",1,[],-0.7,false,["Địa Không","Địa Kiếp"]);
 if(giap("Hỏa Tinh","Linh Tinh"))add("Hoả Linh giáp cung",1,[],-0.5,false,["Hỏa Tinh","Linh Tinh"]);
 var kyHere=pl.stars.some(function(s){return s.hoa==="Hoá Kỵ"});
 if(giap("Kình Dương","Đà La")&&kyHere)add("Kình Đà giáp Kỵ",1,[],-0.9,false,["Kình Dương","Đà La"]);
 else if(giap("Kình Dương","Đà La"))add("Kình Đà giáp Kỵ",0,["chưa có Hoá Kỵ đóng ngay cung này"],0,false);
 var locStars=pl.stars.filter(function(s){return s.hoa==="Hoá Lộc"||s.name==="Lộc Tồn"});
 var maHere=pl.stars.some(function(s){return s.name==="Thiên Mã"});
 if(locStars.length&&maHere)add("Lộc Mã giao trì",1,[],0.7,true,
  locStars.map(function(s){return s.name}).concat(["Thiên Mã"]));
 else if(locStars.length||maHere)add("Lộc Mã giao trì",0,
  [locStars.length?"đã có "+locStars.map(function(s){return s.name+(s.hoa==="Hoá Lộc"?" mang Hoá Lộc":"")}).join(", ")+" tại cung này nhưng còn thiếu Thiên Mã đóng ngay cung này"
   :"đã có Thiên Mã tại cung này nhưng còn thiếu Lộc Tồn hoặc sao mang Hoá Lộc đóng ngay cung này"],0,true,
  locStars.map(function(s){return s.name}).concat(maHere?["Thiên Mã"]:[]));
 var hoaStars=pl.stars.filter(function(s){return s.hoa&&s.hoa!=="Hoá Kỵ"});
 if(hoaStars.length>=3)add("Tam Kỳ gia hội",1,[],0.8,true,hoaStars.map(function(s){return s.name}));
 return out}
/*tuViNgoaiLe1359: lop truong hop dac biet/ngoai le, rule engine tat dinh.
  Dieu kien dat/thieu/pha theo nghien cuu cohoc/Tan Bien/Thien Luong/Bac phai
  26/12/2026, loi tu viet goc. Sao may chua an (An Quang, Thien Quy...) khong neu.*/
var PAIR_DONG={
"Thiên Phủ+Tử Vi":[0.7,"kho và đế cùng một nhà, nền giữ của và vị thế đi cùng nhau, cần người phò và lộc thì mới trọn"],
"Tham Lang+Tử Vi":[-0.2,"đế gặp sao ham học đa tài, mặt ham muốn và đào hoa kéo mặt tự trọng, cần cát chế mới yên"],
"Thiên Tướng+Tử Vi":[0.6,"đế gặp ấn, vị thế có người giữ nề nếp đi cùng"],
"Thất Sát+Tử Vi":[0.4,"đế gặp tướng mạnh, quyết liệt và tự lập, hợp việc cần bản lĩnh"],
"Phá Quân+Tử Vi":[0.1,"đế gặp sao phá cũ, đời phân hoá mạnh, cần người phò chế tính phá"],
"Liêm Trinh+Thiên Phủ":[0.6,"kỷ luật gặp kho, giữ nền chắc, kỵ dấu vướng đóng ngay sao kỷ luật"],
"Liêm Trinh+Tham Lang":[-0.5,"hai sao đào hoa và nguyên tắc cùng mờ ở thế này, tình cảm và ham muốn dễ làm rối nề nếp"],
"Liêm Trinh+Thiên Tướng":[0.4,"nguyên tắc gặp ấn, làm việc có khuôn phép và được tin"],
"Liêm Trinh+Thất Sát":[0.1,"nguyên tắc gặp tướng mạnh, hai mặt rõ, cần cát mạnh mới thành thế tốt"],
"Liêm Trinh+Phá Quân":[-0.5,"cả hai cùng mờ, đổi hướng và va chạm dễ chồng nhau"],
"Thái Âm+Thiên Đồng":[0.4,"ôn hoà gặp tích luỹ, hai đầu trục khác hẳn nhau nên thầy xét riêng độ sáng"],
"Cự Môn+Thiên Đồng":[-0.4,"ôn hoà gặp lời nói phân tích mà cả hai mờ, dễ thị phi và do dự"],
"Thiên Đồng+Thiên Lương":[0.6,"ôn hoà gặp che chở, phúc và ấm, hợp việc chăm người và giữ nền"],
"Thiên Phủ+Vũ Khúc":[0.6,"tiền bạc gặp kho, giữ của có hệ thống, cần lộc đi cùng"],
"Tham Lang+Vũ Khúc":[0.4,"tiền bạc gặp đa tài, thường phát muộn, đầu đời chậm mà sau mới rõ"],
"Thiên Tướng+Vũ Khúc":[0.6,"tiền bạc gặp ấn, làm ăn có vị thế, kỵ nóng vội phá nhịp"],
"Thất Sát+Vũ Khúc":[0.1,"tiền bạc gặp tướng mạnh, quyết đoán, va chạm tiền bạc phải rõ giấy tờ"],
"Phá Quân+Vũ Khúc":[-0.5,"cả hai cùng mờ, tiền bạc đổi hướng mạnh, cần cát cứu"],
"Thái Âm+Thái Dương":[0.3,"hai nguồn sáng cùng một cung, sáng bị san sẻ, thế này lại ưa khoảng trống điều tiết"],
"Cự Môn+Thái Dương":[0.5,"lời nói gặp ánh sáng rõ ràng, mặt vướng của lời nói nhẹ đi khi sao sáng còn sáng"],
"Thái Dương+Thiên Lương":[0.5,"cho đi gặp che chở, hợp việc giúp người và giữ uy tín"],
"Thái Âm+Thiên Cơ":[0.3,"mưu trí gặp tích luỹ, hai đầu trục sáng mờ khác hẳn, thầy xét riêng độ sáng"],
"Cự Môn+Thiên Cơ":[0.4,"mưu trí gặp phân tích, hợp việc nói và tính, đất Mão hợp cách hơn đất Dậu"],
"Thiên Cơ+Thiên Lương":[0.6,"mưu trí gặp che chở, học và giúp người là đường chính"]};
var SINGLE_DAC=[
["Tử Vi",[6],"Cực hướng ly minh",0.6,"sao đế ở đất Ngọ sáng nhất, vị thế rõ, kỵ sao va chạm hội về"],
["Tử Vi",[0],"Tử Vi đơn thủ Tý",0.4,"sao đế ở đất Tý, nền vị thế đi cùng tích luỹ"],
["Thái Dương",[6],"Nhật lệ trung thiên",0.6,"sao cho đi ở giữa trời, rõ ràng và được nhìn thấy"],
["Thái Âm",[11],"Nguyệt lãng thiên môn",0.6,"sao tích luỹ ở đất Hợi sáng, của và phúc gom dần"],
["Thái Âm",[0],"Nguyệt sinh thương hải",0.5,"sao tích luỹ ở đất Tý, nền của cải sinh từ chỗ sâu lắng"],
["Thiên Lương",[6],"Thọ tinh nhập miếu",0.6,"sao che chở ở đất Ngọ, phúc thọ và người đỡ rõ"],
["Phá Quân",[0,6],"Anh tinh nhập miếu",0.5,"sao phá cũ ở Tý hoặc Ngọ thành thế đổi mới có kỷ luật"],
["Cự Môn",[0,6],"Thạch trung ẩn ngọc",0.5,"lời nói ở Tý hoặc Ngọ sáng lên, ngọc trong đá, hợp việc nói và phân tích; một số trường phái chỉ nhận tuổi Tân hoặc Quý, thầy ghi cả dị bản này"],
["Thất Sát",[2,8,0,6],"Thất Sát triều đẩu",0.5,"tướng mạnh ở đất đắc, bản lĩnh và tự lập rõ; tên triều đẩu hay ngưỡng đẩu tuỳ trường phái, thầy ghi cả dị bản tên gọi"],
["Tham Lang",[0,6],"Tham Lang Tý Ngọ",0.2,"đa tài ở thế nước, ham học và duyên gặp gỡ mạnh, phải giữ nề nếp"],
["Vũ Khúc",[4,10],"Vũ Khúc đơn thủ Thìn Tuất",0.4,"tiền bạc ở đất kho, giữ của và quyết đoán"],
["Liêm Trinh",[2,8],"Liêm Trinh đơn thủ Dần Thân",0.4,"nguyên tắc ở đất đắc, khuôn phép rõ"]];
function ngoaiLe(fc,pl,ds){
 var out=[],frame=frameOf(fc,pl);
 function at(n){return pl.stars.some(function(s){return s.name===n})}
 function obj(n){var f=null;fc.palaces.forEach(function(p){p.stars.forEach(function(s){
  if(s.name===n)f={p:p,s:s}})});return f}
 function inFrame(n){return frame.some(function(p){return p.stars.some(function(s){return s.name===n})})}
 function frameStars(n){return frame.filter(function(p){return p.stars.some(function(s){return s.name===n})})}
 function giapPair(a,b){var L=byChi(fc,pl.chi-1),R=byChi(fc,pl.chi+1);
  function has(p,n){return p&&p.stars.some(function(s){return s.name===n})}
  return (has(L,a)&&has(R,b))||(has(L,b)&&has(R,a))}
 function hoaHere(h){return pl.stars.filter(function(s){return s.hoa===h})}
 function hoaFrame(h){var r=[];frame.forEach(function(p){p.stars.forEach(function(s){
  if(s.hoa===h)r.push({p:p,s:s})})});return r}
 function add(ten,diem,chung,y){out.push({ten:ten,diem:diem,chung:chung,y:y})}
 var mains=mainNames(pl),opp=byName(fc,pl.oppositePalace);
 var tuan=at("Tuần Không"),triet=at("Triệt Không");
 var catF=["Tả Phù","Hữu Bật","Văn Xương","Văn Khúc","Thiên Khôi","Thiên Việt","Lộc Tồn"].filter(inFrame);
 var satF=["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp"].filter(inFrame);
 /* 1. Vo chinh dieu + ngoai le */
 if(!mains.length){
  var oppBright=opp.mainStars.length&&opp.mainStars.every(function(s){return s.bright==="M"||s.bright==="V"||s.bright==="Đ"});
  var khongSet=["Địa Không","Địa Kiếp","Tuần Không","Triệt Không"].filter(inFrame);
  if(khongSet.length>=3)add("Vô chính diệu đắc tam không (dị bản rộng)",0.6,
   "cung không sao chính mà tam phương tứ chính có "+khongSet.join(", "),
   "một số trường phái coi khoảng trống tụ lại thành thế buông bỏ mà sáng, thầy ghi là dị bản rộng chứ không chốt cứng; con đi đường ít ràng buộc thì hợp hơn ôm việc nặng");
  else if(oppBright)add("Vô chính diệu mượn xung chiếu sáng",0.4,
   "sao mượn "+pl.oppositeMain.join(", ")+" ở cung "+pl.oppositePalace+" đang sáng",
   "phần này mượn lực phía đối diện mà vẫn có nền, con chọn môi trường và người đi cùng cho đúng thì phần này thành của con");
  else add("Vô chính diệu thiếu cứu",-0.4,
   "cung không sao chính, sao mượn "+(pl.oppositeMain.join(", ")||"không rõ")+" không sáng rõ, sao đỡ hội về "+(catF.length?catF.join(", "):"ít"),
   "phần này dễ trôi theo môi trường, con tự đặt nề nếp và mốc kiểm chứng thì mới giữ được hướng");
  if(tuan||triet)add("Vô chính diệu gặp "+(triet?"Triệt":"Tuần")+" Không",0.3,
   (triet?"Triệt Không":"Tuần Không")+" đóng ngay cung trống sao chính",
   "khoảng trống gặp khoảng trống lại thành điều tiết: chặng đầu chậm và đổi hướng, về sau nhẹ dần, thầy không tính đây là phá hẳn");
  var nhatNguyetChieu=["Thái Dương","Thái Âm"].every(function(n){var o=obj(n);
   return o&&frame.indexOf(o.p)>=0&&(o.s.bright==="M"||o.s.bright==="V")});
  if(nhatNguyetChieu)add("Nhật Nguyệt chiếu hư không",0.5,
   "Thái Dương và Thái Âm đều sáng cùng chiếu về cung trống sao chính",
   "hai nguồn sáng chiếu vào chỗ trống nên phần này sáng nhờ phía ngoài, hợp việc được nhìn thấy và giúp người");
 }
 /* 2. Tuan/Triet */
 if(triet&&mains.length)add("Triệt Không đương đầu",-0.5,"Triệt Không đóng ngay cung có "+mains.join(", "),
  "chặng đầu của phần này hay đứt quãng và đổi hướng một lần, qua chặng đầu hoặc khi đại vận đi qua cung Triệt còn lại thì nhẹ dần");
 if(tuan&&mains.length)add("Tuần Không án cung",-0.3,"Tuần Không đóng ngay cung có "+mains.join(", "),
  "phần này lúc đầu chưa rõ, tích luỹ đều thì về sau mới thành nếp, đừng kết luận sớm");
 if(giapPair("Tuần Không","Triệt Không"))add("Tuần Triệt giáp cung",-0.4,
  "Tuần Không và Triệt Không kẹp hai bên cung này","phần này bị hai khoảng trống kẹp, đi chậm và rõ giấy tờ thì gỡ dần");
 if(pl.name==="Mệnh"&&pl.isThan)add("Mệnh Thân đồng cung",0.3,
  "Thân cư ngay Mệnh ở đất "+pl.chiName,"nền người và phần tự gây dựng về sau cùng một chỗ, con càng lớn càng rõ một đường, đổi hướng ít mà sâu");
 /* 3. Dong cung chinh tinh + don thu dac biet */
 if(mains.length>=2){var key=mains.slice().sort().join("+"),pr=PAIR_DONG[key];
  if(pr){var mo=mains.filter(function(n){var o=obj(n);return o&&o.s.bright==="H"});
   var phaPair=(hoaFrame("Hoá Kỵ").length||inFrame("Địa Không")||inFrame("Địa Kiếp"))?0.3:0;
   add(mains.join(" – ")+" đồng cung",pr[0]+(mo.length?-0.3:0)-phaPair,
    mains.join(" và ")+" cùng đóng đất "+pl.chiName+(mo.length?", sao "+mo.join(", ")+" đang mờ":""),
    pr[1]+(mo.length?"; sao lõi mờ nên thế này chưa trọn sáng":"")+(phaPair?"; dấu vướng hoặc khoảng trống hội về nên thế này giảm lực":""))}}
 if(mains.length===1)SINGLE_DAC.forEach(function(r){
  if(r[0]===mains[0]&&r[1].indexOf(pl.chi)>=0)add(r[2],r[3],
   r[0]+" đơn thủ đất "+pl.chiName,r[4])});
 /* phan vi ky: ham gap Tuan/Triet dao */
 var hamMain=pl.mainStars.filter(function(s){return s.bright==="H"});
 if(hamMain.length&&(tuan||triet))add("Sao mờ gặp khoảng trống điều tiết",0.3,
  hamMain.map(function(s){return s.name}).join(", ")+" đang mờ mà gặp "+(triet?"Triệt Không":"Tuần Không")+" ngay cung",
  "một số trường phái coi đây là đảo thế: cái mờ bị khoảng trống làm nhẹ đi, thầy chỉ nâng một phần chứ không gọi là sáng hẳn");
 /* 4. Bo lon tam phuong */
 var five=["Tử Vi","Thiên Phủ","Vũ Khúc","Thiên Tướng","Liêm Trinh"].filter(inFrame);
 if(five.length===5)add("Tử Phủ Vũ Tướng Liêm hội đủ",0.7,
  "năm sao Tử Vi, Thiên Phủ, Vũ Khúc, Thiên Tướng, Liêm Trinh cùng trong tam phương tứ chính của cung này",
  "bộ nền vị thế và giữ của hội đủ, cần người phò và lộc đi cùng mới thành tựu bền");
 var amDuongLuong=["Thái Dương","Thái Âm","Thiên Lương"].filter(inFrame);
 if(amDuongLuong.length===3&&mains.some(function(n){return amDuongLuong.indexOf(n)>=0}))
  add("Âm Dương Lương hội chiếu",0.5,"Thái Dương, Thái Âm, Thiên Lương cùng hội về cung này",
   "sáng và che chở cùng về một phía, hợp việc giúp người và giữ uy tín");
 var coCuDong=["Thiên Cơ","Cự Môn","Thiên Đồng"].filter(inFrame);
 if(coCuDong.length===3&&mains.some(function(n){return coCuDong.indexOf(n)>=0}))
  add("Cơ Cự Đồng hội chiếu",0.3,"Thiên Cơ, Cự Môn, Thiên Đồng cùng hội về cung này",
   "mưu trí, lời nói và ôn hoà cùng một nhóm, hợp việc tính và nói, kỵ thị phi");
 var nn=["Thái Dương","Thái Âm"].map(obj);
 if(nn[0]&&nn[1]&&frame.indexOf(nn[0].p)>=0&&frame.indexOf(nn[1].p)>=0&&
    nn.every(function(o){return o.s.bright==="M"||o.s.bright==="V"})&&mains.length)
  add("Nhật Nguyệt tịnh minh",0.6,
   "Thái Dương ở "+nn[0].p.name+" và Thái Âm ở "+nn[1].p.name+" đều sáng cùng chiếu về",
   "hai nguồn sáng cùng nâng phần này, rõ ràng và tích luỹ đi cùng nhau");
 if(at("Thái Dương")&&at("Thiên Lương")&&pl.chi===3&&inFrame("Văn Xương")&&
    (inFrame("Lộc Tồn")||hoaFrame("Hoá Lộc").length))
  add("Dương Lương Xương Lộc",0.8,
   "Thái Dương và Thiên Lương đồng cung Mão, Văn Xương và lộc cùng hội về",
   "thế học, uy tín và lộc đi cùng nhau, thiếu một trong Xương hoặc lộc thì thầy không gọi tên này");
 /* 5. Luc cat / luc sat phoi */
 if(catF.length>=4)add("Lục cát hội nhiều",0.6,"sao đỡ hội về có "+catF.join(", "),
  "người phò, học hành và quý nhân cùng về một phía, phần này có chỗ dựa thật");
 if(satF.length>=3)add("Lục sát tụ hội",-0.6,"sao vướng hội về có "+satF.join(", "),
  "va chạm, nóng vội và hao hụt cùng về một phía, con đi chậm, rõ giấy tờ và tránh quyết lúc nóng");
 [["Tả Phù","Hữu Bật","Tả Hữu đồng cung",0.5],["Văn Xương","Văn Khúc","Xương Khúc đồng cung",0.5],
  ["Thiên Khôi","Thiên Việt","Khôi Việt đồng cung",0.5],["Địa Không","Địa Kiếp","Không Kiếp đồng cung",-0.8],
  ["Hỏa Tinh","Linh Tinh","Hoả Linh đồng cung",-0.5],["Tam Thai","Bát Tọa","Thai Toạ đồng cung",0.4],
  ["Long Trì","Phượng Các","Long Phượng đồng cung",0.4]].forEach(function(r){
  if(at(r[0])&&at(r[1]))add(r[2],r[3],r[0]+" và "+r[1]+" cùng đóng cung này",
   r[3]>0?"cặp sao đỡ đứng cùng một chỗ, lực đỡ tập trung vào phần này"
         :"cặp sao vướng đứng cùng một chỗ, phần này phải chăm kỹ hơn các phần khác")});
 [["Tả Phù","Hữu Bật","Tả Hữu hội chiếu"],["Văn Xương","Văn Khúc","Xương Khúc hội chiếu"],
  ["Thiên Khôi","Thiên Việt","Khôi Việt hội chiếu"],["Tam Thai","Bát Tọa","Thai Toạ hội chiếu"],
  ["Long Trì","Phượng Các","Long Phượng hội chiếu"]].forEach(function(r){
  if(inFrame(r[0])&&inFrame(r[1])&&!(at(r[0])&&at(r[1])))
   add(r[2],0.35,r[0]+" ở "+obj(r[0]).p.name+", "+r[1]+" ở "+obj(r[1]).p.name+" cùng hội về",
    "cặp sao đỡ cùng chiếu về, phần này được nâng từ phía ngoài")});
 var daoHong=["Đào Hoa","Hồng Loan","Thiên Hỷ"].filter(function(n){return at(n)||inFrame(n)});
 if(daoHong.length>=2)add("Đào Hồng Hỷ hội",0.3,"có "+daoHong.join(", ")+" hội về cung này",
  "duyên gặp gỡ và tin vui rõ ở phần này, giữ nề nếp tình cảm thì duyên thành bền");
 if(inFrame("Cô Thần")&&inFrame("Quả Tú"))add("Cô Quả hội chiếu",-0.4,
  "Cô Thần ở "+obj("Cô Thần").p.name+", Quả Tú ở "+obj("Quả Tú").p.name+" cùng hội về",
  "phần này dễ lặng lẽ một mình, con chủ động nói ra và giữ người thân gần thì nhẹ");
 if(inFrame("Tang Môn")&&inFrame("Bạch Hổ"))add("Tang Hổ hội chiếu",-0.4,
  "Tang Môn ở "+obj("Tang Môn").p.name+", Bạch Hổ ở "+obj("Bạch Hổ").p.name+" cùng hội về tam phương tứ chính",
  "phần này dễ có chuyện buồn và va chạm lời nói, con chậm lại và rõ ràng thì giảm hao");
 /* Hoa/Linh Tham + Linh Xuong Da Vu */
 var thamObj=obj("Tham Lang");
 if(thamObj&&frame.indexOf(thamObj.p)>=0){
  var thamFrame=frameOf(fc,thamObj.p);
  var hoaLinh=["Hỏa Tinh","Linh Tinh"].map(obj).filter(function(o){return o&&thamFrame.indexOf(o.p)>=0});
  if(hoaLinh.length){
   var hoaTham=hoaLinh.some(function(o){return o.p.chi===thamObj.p.chi});
   add(hoaTham?"Hoả Linh Tham đồng cung":"Hoả Linh Tham hội chiếu",hoaTham?0.7:0.4,
    "Tham Lang ở "+thamObj.p.name+" gặp "+hoaLinh.map(function(o){return o.s.name+" ở "+o.p.name}).join(", ")+
     (hoaTham?" ngay cùng cung với Tham Lang":" trong tam phương tứ chính của cung Tham Lang"),
    "đa tài gặp sức bùng phát, hợp mở việc nhanh có kiểm chứng, kỵ nóng vội và hao hụt đi kèm")}}
 if(["Linh Tinh","Văn Xương","Đà La","Vũ Khúc"].every(inFrame))
  add("Linh Xương Đà Vũ",-0.7,"đủ bốn sao Linh Tinh, Văn Xương, Đà La, Vũ Khúc hội về tam phương tứ chính",
   "đây là bộ vướng cổ điển quanh tiền bạc và giấy tờ, con kiểm chứng kỹ trước khi ký và giữ dự phòng riêng");
 /* giap mo rong */
 [["Thái Dương","Thái Âm","Nhật Nguyệt giáp cung",0.6],
  ["Cô Thần","Quả Tú","Cô Quả giáp cung",-0.4]].forEach(function(r){
  if(giapPair(r[0],r[1]))add(r[2],r[3],r[0]+" và "+r[1]+" kẹp hai bên cung này",
   r[3]>0?"hai nguồn sáng kẹp đỡ hai bên, phần này được nâng kín":"hai sao vướng kẹp hai bên, phần này đi chậm và rõ ràng thì gỡ dần")});
 /* 6. Tu hoa ngoai le */
 var locTonFrame=inFrame("Lộc Tồn"),hoaLocFrame=hoaFrame("Hoá Lộc");
 if(locTonFrame&&hoaLocFrame.length)add("Song Lộc hội chiếu",(inFrame("Địa Không")||inFrame("Địa Kiếp")||inFrame("Tuần Không")||inFrame("Triệt Không"))?0.35:0.7,
  "Lộc Tồn ở "+obj("Lộc Tồn").p.name+" và "+hoaLocFrame[0].s.name+" mang Hoá Lộc ở "+hoaLocFrame[0].p.name+" cùng hội về",
  "hai đường lộc cùng về một phía, giữ của và mở của đi cùng nhau, gặp khoảng trống ở cung lộc thì giảm lực");
 var hoaKinds=["Hoá Lộc","Hoá Quyền","Hoá Khoa"].filter(function(h){return hoaFrame(h).length});
 if(hoaKinds.length===3&&!(hoaHere("Hoá Lộc").length&&hoaHere("Hoá Quyền").length&&hoaHere("Hoá Khoa").length))
  add("Tam Kỳ hội chiếu",(hoaFrame("Hoá Kỵ").length||inFrame("Địa Không")||inFrame("Địa Kiếp"))?0.35:0.7,"Hoá Lộc, Hoá Quyền, Hoá Khoa rải trong tam phương tứ chính cùng chiếu về",
   "mở đường, vị thế và danh tiếng cùng nâng phần này, dấu vướng hội cùng thì hạ một bậc");
 if(hoaFrame("Hoá Lộc").length&&hoaFrame("Hoá Quyền").length&&hoaKinds.length<3)
  add("Lộc Quyền hội chiếu",0.5,"sao mang Hoá Lộc và sao mang Hoá Quyền cùng hội về",
   "của và vị thế đi cùng nhau ở phần này");
 if(hoaHere("Hoá Lộc").length&&hoaHere("Hoá Kỵ").length)
  add("Lộc Kỵ đồng cung",-0.3,hoaHere("Hoá Lộc")[0].name+" mang Hoá Lộc và "+hoaHere("Hoá Kỵ")[0].name+" mang Hoá Kỵ cùng đóng cung này",
   "mở đường và vướng mắc cùng một chỗ: lộc đến kèm điều phải gỡ, thầy đọc phân tầng chứ không gọi là mất lộc");
 if(hoaHere("Hoá Quyền").length&&hoaHere("Hoá Kỵ").length)
  add("Quyền Kỵ đồng cung",-0.3,hoaHere("Hoá Quyền")[0].name+" mang Hoá Quyền và "+hoaHere("Hoá Kỵ")[0].name+" mang Hoá Kỵ cùng đóng cung này",
   "vị thế đi kèm áp lực, rõ vai trò và giấy tờ thì giữ được thế");
 if(hoaHere("Hoá Khoa").length&&hoaHere("Hoá Kỵ").length)
  add("Khoa Kỵ đồng cung",0.2,hoaHere("Hoá Khoa")[0].name+" mang Hoá Khoa và "+hoaHere("Hoá Kỵ")[0].name+" mang Hoá Kỵ cùng đóng cung này",
   "danh tiếng và học hành gỡ được một phần vướng mắc ở phần này");
 var phi=phiHoa(pl,fc);
 phi.forEach(function(x){
  var target=byName(fc,x.toPalace);
  var sinh=target?target.stars.filter(function(s){return s.name===x.star&&s.hoa===x.hoa}):[];
  if(sinh.length&&x.toChi!==pl.chi)add(x.hoa+" chồng dấu",x.hoa==="Hoá Kỵ"?-0.5:0.5,
   "can cung này phi "+x.hoa+" tới "+x.star+" ở "+x.toPalace+", trùng dấu năm sinh trên cùng sao ấy",
   x.hoa==="Hoá Kỵ"?"vướng mắc chồng hai lớp ở phía ấy, con gỡ chậm và rõ ràng"
    :"dấu mở chồng hai lớp ở phía ấy, phần này đổ duyên mạnh về phía ấy")});
 phi.forEach(function(x){if(x.tuHoa)add("Tự hoá "+x.hoa.replace("Hoá ",""),x.hoa==="Hoá Kỵ"?-0.4:0.35,
   "can cung này phi "+x.hoa+" tới "+x.star+" ngay trong cung",
   x.hoa==="Hoá Kỵ"?"vướng mắc tự sinh trong phần này, con tự gỡ nề nếp của mình trước"
    :"dấu mở tự sinh trong phần này, con chủ động thì phần này tự mở đường")});
 if(hoaFrame("Hoá Khoa").length&&hoaFrame("Hoá Quyền").length&&hoaKinds.length<3)
  add("Khoa Quyền hội chiếu",0.45,"sao mang Hoá Khoa và sao mang Hoá Quyền cùng hội về",
   "danh tiếng và vị thế đi cùng nhau ở phần này");
 /* Loc phung Khong Kiep + Ma bi can */
 var locHere=at("Lộc Tồn")||hoaHere("Hoá Lộc").length;
 if(locHere&&(at("Địa Không")||at("Địa Kiếp")))add("Lộc phùng Không Kiếp",-0.6,
  "lộc đóng cùng "+(at("Địa Không")?"Địa Không":"Địa Kiếp")+" ngay cung này",
  "của đến dễ hao nếu không tách khoản giữ riêng, con giữ dự phòng và ghi thu chi rõ");
 if(at("Thiên Mã")&&(tuan||triet||at("Địa Không")||at("Địa Kiếp")||at("Đà La")))
  add("Thiên Mã bị cản",-0.4,"Thiên Mã đóng cùng "+["Tuần Không","Triệt Không","Địa Không","Địa Kiếp","Đà La"].filter(at).join(", "),
   "đường di chuyển và thay đổi bị cản một phần, lộc mã nếu có cũng chậm lại, con chuẩn bị đường lui trước khi đi");
 return out.sort(function(a,b){return Math.abs(b.diem)-Math.abs(a.diem)})}

var TEN_EN={"Vô chính diệu đắc tam không (dị bản rộng)":"Empty palace with three voids (broad variant)",
"Vô chính diệu mượn xung chiếu sáng":"Empty palace borrowing a bright opposite side",
"Vô chính diệu thiếu cứu":"Empty palace without rescue","Mệnh Thân đồng cung":"Life and Body in the same palace",
"Triệt Không đương đầu":"Triet void at the palace","Tuần Không án cung":"Tuan void at the palace",
"Tuần Triệt giáp cung":"Tuan and Triet flanking","Sao mờ gặp khoảng trống điều tiết":"Dim star met by a regulating void",
"Tử Phủ Vũ Tướng Liêm hội đủ":"Five foundation stars gathered","Âm Dương Lương hội chiếu":"Sun, Moon and Liang gathered",
"Cơ Cự Đồng hội chiếu":"Ji, Ju and Tong gathered","Nhật Nguyệt tịnh minh":"Sun and Moon both bright",
"Dương Lương Xương Lộc":"Sun-Liang with scholarship and fortune","Lục cát hội nhiều":"Many supporting stars gathered",
"Lục sát tụ hội":"Many challenging stars gathered","Đào Hồng Hỷ hội":"Romance and joy stars gathered",
"Cô Quả hội chiếu":"Solitude stars gathered","Tang Hổ hội chiếu":"Mourning and Tiger stars gathered",
"Hoả Linh Tham đồng cung":"Fire/Ling with Tham Lang in one palace","Hoả Linh Tham hội chiếu":"Fire/Ling meeting Tham Lang",
"Linh Xương Đà Vũ":"Ling-Xuong-Da-Vu challenging set","Nhật Nguyệt giáp cung":"Sun and Moon flanking",
"Cô Quả giáp cung":"Solitude stars flanking","Song Lộc hội chiếu":"Two fortunes gathered",
"Tam Kỳ hội chiếu":"Three transformations gathered","Lộc Quyền hội chiếu":"Fortune and Power gathered",
"Khoa Quyền hội chiếu":"Scholarship and Power gathered","Lộc Kỵ đồng cung":"Fortune and Obstruction in one palace",
"Quyền Kỵ đồng cung":"Power and Obstruction in one palace","Khoa Kỵ đồng cung":"Scholarship and Obstruction in one palace",
"Lộc phùng Không Kiếp":"Fortune met by void stars","Thiên Mã bị cản":"Heavenly Horse obstructed",
"Cực hướng ly minh":"Zi Wei at noon branch","Tử Vi đơn thủ Tý":"Zi Wei alone at Ty",
"Nhật lệ trung thiên":"Sun at midday","Nguyệt lãng thiên môn":"Moon bright at Hoi",
"Nguyệt sinh thương hải":"Moon rising over the sea","Thọ tinh nhập miếu":"Liang in its temple",
"Anh tinh nhập miếu":"Pha Quan in its temple","Thạch trung ẩn ngọc":"Jade hidden in stone",
"Thất Sát triều đẩu":"Seven Killings in a strong seat","Tham Lang Tý Ngọ":"Tham Lang at Ty/Ngo",
"Vũ Khúc đơn thủ Thìn Tuất":"Vu Khuc alone at Thin/Tuat","Liêm Trinh đơn thủ Dần Thân":"Liem Trinh alone at Dan/Than"};
var TEN_ZH={"Vô chính diệu đắc tam không (dị bản rộng)":"无主星得三空（广义异本）",
"Vô chính diệu mượn xung chiếu sáng":"无主星借对宫明亮主星","Vô chính diệu thiếu cứu":"无主星少救应",
"Mệnh Thân đồng cung":"命身同宫","Triệt Không đương đầu":"截空当头","Tuần Không án cung":"旬空压宫",
"Tuần Triệt giáp cung":"旬截夹宫","Sao mờ gặp khoảng trống điều tiết":"陷星遇空亡调剂",
"Tử Phủ Vũ Tướng Liêm hội đủ":"紫府武相廉会齐","Âm Dương Lương hội chiếu":"日月梁会照",
"Cơ Cự Đồng hội chiếu":"机巨同会照","Nhật Nguyệt tịnh minh":"日月并明","Dương Lương Xương Lộc":"阳梁昌禄",
"Lục cát hội nhiều":"六吉多会","Lục sát tụ hội":"六煞聚会","Đào Hồng Hỷ hội":"桃红喜会",
"Cô Quả hội chiếu":"孤寡会照","Tang Hổ hội chiếu":"丧虎会照","Hoả Linh Tham đồng cung":"火铃贪同宫",
"Hoả Linh Tham hội chiếu":"火铃会贪狼","Linh Xương Đà Vũ":"铃昌陀武","Nhật Nguyệt giáp cung":"日月夹宫",
"Cô Quả giáp cung":"孤寡夹宫","Song Lộc hội chiếu":"双禄会照","Tam Kỳ hội chiếu":"三奇会照",
"Lộc Quyền hội chiếu":"禄权会照","Khoa Quyền hội chiếu":"科权会照","Lộc Kỵ đồng cung":"禄忌同宫",
"Quyền Kỵ đồng cung":"权忌同宫","Khoa Kỵ đồng cung":"科忌同宫","Lộc phùng Không Kiếp":"禄逢空劫",
"Thiên Mã bị cản":"天马受阻","Cực hướng ly minh":"极向离明","Tử Vi đơn thủ Tý":"紫微单守子",
"Nhật lệ trung thiên":"日丽中天","Nguyệt lãng thiên môn":"月朗天门","Nguyệt sinh thương hải":"月生沧海",
"Thọ tinh nhập miếu":"寿星入庙","Anh tinh nhập miếu":"英星入庙","Thạch trung ẩn ngọc":"石中隐玉",
"Thất Sát triều đẩu":"七杀朝斗","Tham Lang Tý Ngọ":"贪狼子午","Vũ Khúc đơn thủ Thìn Tuất":"武曲单守辰戌",
"Liêm Trinh đơn thủ Dần Thân":"廉贞单守寅申"};
function tenT(ten,lang){
 var m=lang==="en"?TEN_EN:TEN_ZH;if(m[ten])return m[ten];
 if(/ đồng cung$/.test(ten))return ten.replace(/ đồng cung$/,lang==="en"?" in the same palace":"同宫");
 if(/ hội chiếu$/.test(ten))return ten.replace(/ hội chiếu$/,lang==="en"?" gathered in support":"会照");
 if(/ giáp cung$/.test(ten))return ten.replace(/ giáp cung$/,lang==="en"?" flanking this palace":"夹宫");
 if(/^Hoá .+ chồng dấu$/.test(ten))return ten.replace(" chồng dấu",lang==="en"?" overlapping the birth-year mark":"与生年化重叠");
 if(/^Tự hoá /.test(ten))return ten.replace("Tự hoá ",lang==="en"?"Self-transformation ":"自化");
 if(/^Vô chính diệu gặp /.test(ten))return lang==="en"?"Empty palace met by a void":"无主星遇空亡";
 if(/^Nhật Nguyệt chiếu/.test(ten))return lang==="en"?"Sun and Moon shining into an empty palace":"日月照虚空";
 return ten}
function chungT(x,fc,lang){
 var stars=[],pals=[];
 fc.palaces.forEach(function(p){p.stars.forEach(function(s){
  if(x.chung.indexOf(s.name)>=0&&stars.indexOf(s.name)<0)stars.push(s.name)});
  if(x.chung.indexOf(p.name)>=0&&pals.indexOf(p.name)<0)pals.push(p.name)});
 return lang==="en"
  ?"evidence stars: "+(stars.join(", ")||"this palace")+(pals.length?"; palaces: "+pals.join(", "):"")
  :"证据星："+(stars.join("、")||"本宫")+(pals.length?"；宫位："+pals.join("、"):"")}

function ngoaiLeText(pl,fc,ds,lang){
 var list=ngoaiLe(fc,pl,ds),top=list.slice(0,6);
 if(lang==="en")return "Special cases of this palace: "+(top.length
  ?top.map(function(x){return tenT(x.ten,"en")+" ("+chungT(x,fc,"en")+") — "+(x.diem>0?"a supporting special case here":"a challenging special case here, to be handled slowly and explicitly")}).join("; ")+"."
  :"no prominent special case here, so none is claimed.");
 if(lang==="zh")return "此宫特殊情形："+(top.length
  ?top.map(function(x){return tenT(x.ten,"zh")+"（"+chungT(x,fc,"zh")+"）——"+(x.diem>0?"为此宫的助力特殊情形":"为此宫需谨慎处理的特殊情形，宜慢宜明")}).join("；")+"。"
  :"此宫无突出特殊情形，不强安名目。");
 return "Trường hợp đặc biệt của cung này: "+(top.length
  ?top.map(function(x){return x.ten+" — bằng chứng là "+x.chung+"; "+x.y}).join(". ")+"."+
   (list.length>top.length?" Thầy còn thấy "+(list.length-top.length)+" dấu đặc biệt nhỏ hơn nữa, thầy nêu sáu dấu mạnh nhất để con không bị ngợp.":"")
  :"phần này không có trường hợp ngoại lệ nổi bật, thầy không gán tên đặc biệt cho đẹp; mạnh yếu nằm ở sao chính, sao phụ và ba phía chiếu về đã kể.")}
function ngoaiLeGeneral(fc,ds,lang){
 var menh=byName(fc,"Mệnh"),list=ngoaiLe(fc,menh,ds).slice(0,4);
 if(lang==="en")return list.length?" Special cases at the Life palace: "+list.map(function(x){return tenT(x.ten,"en")}).join(", ")+".":"";
 if(lang==="zh")return list.length?"命宫特殊情形有："+list.map(function(x){return tenT(x.ten,"zh")}).join("、")+"。":"";
 return list.length?" Trường hợp đặc biệt ngay tại Mệnh có: "+list.map(function(x){return x.ten+" ("+x.chung+")"}).join("; ")+".":""}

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
 var ccNames={};cc.forEach(function(c){ccNames[c.ten]=1});
 var ccAlias={"Thiên Phủ – Tử Vi đồng cung":"Tử Phủ đồng cung","Tử Vi – Thiên Phủ đồng cung":"Tử Phủ đồng cung",
  "Liêm Trinh – Thiên Phủ đồng cung":"Liêm Phủ đồng cung","Thiên Phủ – Vũ Khúc đồng cung":"Vũ Phủ đồng cung",
  "Vũ Khúc – Thiên Phủ đồng cung":"Vũ Phủ đồng cung","Thái Âm – Thái Dương đồng cung":"Nhật Nguyệt đồng cung",
  "Thái Dương – Thái Âm đồng cung":"Nhật Nguyệt đồng cung","Cự Môn – Thái Dương đồng cung":"Cự Nhật",
  "Thái Dương – Cự Môn đồng cung":"Cự Nhật","Thái Dương – Thiên Lương đồng cung":"Dương Lương",
  "Thiên Lương – Thái Dương đồng cung":"Dương Lương"};
 var l6b=0;ngoaiLe(fc,pl,ds).forEach(function(x){
  if(!ccNames[x.ten]&&!ccNames[ccAlias[x.ten]||""])l6b+=x.diem});
 l6b=Math.max(-0.6,Math.min(0.6,l6b*0.5));
 var l7=0;phiHoa(pl,fc).forEach(function(x){
  if(x.toChi===pl.chi)l7+={ "Hoá Lộc":0.5,"Hoá Quyền":0.4,"Hoá Khoa":0.3,"Hoá Kỵ":-0.7}[x.hoa]*(x.tuHoa?0.5:1);
  if(x.kyXung)l7-=0.5});
 pl.stars.forEach(function(s){if(s.hoa)l7+=s.hoa==="Hoá Kỵ"?-1.2:0.7});
 l7=Math.max(-1,Math.min(1,l7));
 var extra=Math.max(-2,Math.min(2,l1+l3+l4+l5+l6+l6b+l7));
 var tong=Math.max(3,Math.min(10,Math.round(nen+extra)));
 return{nen:+nen.toFixed(2),l1:+l1.toFixed(2),l3:+l3.toFixed(2),l4:+l4.toFixed(2),
  l5:+l5.toFixed(2),l6:+l6.toFixed(2),l6b:+l6b.toFixed(2),l7:+l7.toFixed(2),tong:tong}}
function relTextVi(r,naEl,menhEl,plain){plain=plain||"phần này";
 return{same:"cùng hành "+naEl+" với bản mệnh, đất cung cùng một chất với người con ở phần "+plain+": bền và hợp đi đường dài, nhưng cũng dễ cứng, đã quen một cách thì khó đổi",
 aSinhB:"hành "+naEl+" sinh bản mệnh "+menhEl+", đất cung nuôi người con: phần "+plain+" thường đỡ con, con dựa vào đây mà lớn dần",
 bSinhA:"bản mệnh "+menhEl+" sinh hành "+naEl+" của cung, con phải nuôi phần "+plain+" trước: bỏ công, bỏ sức rồi thành quả mới đến sau",
 aKhacB:"hành "+naEl+" khắc bản mệnh "+menhEl+", đất cung ép người con: phần "+plain+" là chỗ con phải đi chậm, rõ ràng và có người đỡ thì mới nhẹ",
 bKhacA:"bản mệnh "+menhEl+" khắc hành "+naEl+" của cung, con tự quyết được phần "+plain+": con tạo được đường đi, chỉ cần tránh cứng quá mà mất người đồng hành"}[r]}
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
  "Bản mệnh con hành "+menhEl+", nên "+relTextVi(rNa,na[1],menhEl,pl.plain)+". "+
  (rChi===rNa
   ?"Đất cung "+pl.chiName+" hành "+chiEl+" cùng chiều với nạp âm, thầy tính một lần để không đếm đôi."
   :"Riêng đất cung "+pl.chiName+" hành "+chiEl+" là hành phụ của vị trí: "+relTextVi(rChi,chiEl,menhEl,pl.plain)+
    (function(){function phia(r){return r==="aSinhB"||r==="bKhacA"?"thuận":r==="same"?"cùng chất":"gánh"}
     var pa=phia(rNa),pb=phia(rChi);
     return pa===pb
      ?". Ở phần "+pl.plain+", cả nạp âm lẫn đất cung đều ở phía "+pa+" cho mệnh, thầy lấy nạp âm làm chính, đất cung làm phụ."
      :". Ở phần "+pl.plain+", nạp âm ở phía "+pa+" còn đất cung ở phía "+pb+" nên phần này có hai mặt; thầy lấy nạp âm làm chính, đất cung làm phụ, nêu cả hai không giấu mặt nào."})()));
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
    :"Một mình "+pl.mainStars[0].name+" đứng riêng nên tính chất phần "+pl.plain+" rõ một đường theo sao ấy, mạnh yếu theo độ sáng và hành của "+pl.mainStars[0].name+" so với đất cung."));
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
  (cat.length?"sao đỡ có "+auxLine(cat)+". ":"không có sao đỡ nổi bật đóng ngay cung này, phần "+pl.plain+" dựa nhiều vào sao chính và các cung chiếu về. ")+
  (sat.length?"Sao vướng có "+auxLine(sat)+": ở phần này con chậm lại trước khi chốt, ghi rõ điều đã hứa và tránh quyết lúc đang nóng hay đang mệt. "
   :"Không có sao vướng nặng đóng cung này, nhịp phần "+pl.plain+" tương đối êm. ")+
  (khong.some(function(s){return s.name==="Triệt Không"})
   ?"Dấu Triệt Không ở đây thường làm chặng đầu của phần này chậm và hay đứt quãng, đổi hướng một lần rồi mới thông; qua chặng đầu thì nhẹ dần. ":"")+
  (khong.some(function(s){return s.name==="Tuần Không"})
   ?"Dấu Tuần Không ở đây lúc trẻ thường chưa rõ, về sau mới thành nếp; con cứ tích luỹ đều, đừng vội kết luận sớm về phần này.":""));
 /* L5 */
 var tam=fc.palaces.filter(function(p){return p.chi%4===pl.chi%4&&p.name!==pl.name});
 var oppP=byName(fc,pl.oppositePalace),nhiP=byChi(fc,NHI[pl.chi]);
 function side(p,role){var s=scored&&scored[p.name]!=null?scored[p.name]:6;
  var lead=p.mainStars.slice().sort(function(a,b){return ({M:5,V:4,"Đ":3,B:2,H:1}[b.bright]||2)-({M:5,V:4,"Đ":3,B:2,H:1}[a.bright]||2)})[0];
  var tinh=lead?("tính "+(lead.plain||lead.name)+" của "+lead.name+" đang "+(BRIGHT[lead.bright]||"bình hoà"))
   :"phía trống sao chính, phải mượn sao đối diện nên tính chất mờ và đổi theo môi trường";
  var tac=role==="xung"
   ?(s>=7?"chiếu thẳng về nên mặt "+pl.plain+" được "+tinh+" đẩy rõ nhất"
     :s<=4?"chiếu thẳng về mà yếu nên mặt "+pl.plain+" dễ bị "+tinh+" kéo chậm, đây là phía phải rõ ràng nhất"
     :"chiếu thẳng về ở mức vừa, "+tinh+" lúc nâng lúc ép mặt "+pl.plain)
   :role==="nhi"
   ?(s>=7?"âm thầm đỡ mặt "+pl.plain+" bằng "+tinh+", đỡ kín chứ không phô ra"
     :s<=4?"âm thầm mà yếu, "+tinh+" chưa đủ đỡ mặt "+pl.plain+", con phải tự tạo nề nếp thay phần đỡ kín này"
     :"đỡ kín ở mức vừa bằng "+tinh+", mặt "+pl.plain+" bền nhờ nề nếp nhỏ đều đặn")
   :(s>=7?"cùng nhóm đất nên nâng mặt "+pl.plain+" theo "+tinh
     :s<=4?"cùng nhóm đất mà yếu, "+tinh+" chưa nâng nổi mặt "+pl.plain+", con chăm gốc cung trước"
     :"cùng nhóm đất ở mức vừa, "+tinh+" nâng ép đều có với mặt "+pl.plain);
  return p.name+" ở "+p.chiName+(p.mainStars.length?" có "+p.mainStars.map(function(x){
     return x.name+(x.plain?" ("+x.plain+")":"")}).join(", "):" không sao chính, mượn phía đối diện")+
   ", phía này "+tac}
 P.push("Ba phía chiếu về: "+(pl.name==="Mệnh"
   ?"tam hợp là hai cung cùng nhóm đất với cung này, xung chiếu là cung đối diện tác động thẳng nhất, nhị hợp là cặp cung âm thầm đỡ nhau. ":"")+
  "tam hợp: "+tam.map(function(p){return side(p,"tam")}).join("; ")+". xung chiếu: "+side(oppP,"xung")+". nhị hợp: "+side(nhiP,"nhi")+". "+
  (function(){var ss=[tam[0],tam[1],oppP,nhiP].map(function(p){return scored&&scored[p.name]!=null?scored[p.name]:6});
    var avg=ss.reduce(function(a,b){return a+b},0)/4;
    return "Cân cả ba phía quanh phần "+pl.plain+": lực chiếu về "+(avg>=6.5?"đang nâng cung này lên rõ":avg<=4.5?"đang ép cung này xuống rõ, sao trong cung tốt cũng bị kéo chậm":"nâng và ép gần ngang nhau, nên kết quả phần này tuỳ con giữ nề nếp ra sao")+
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
     var frame=frameOf(fc,pl);
     var pos=(c.core||[]).map(function(x){return x.name+" ở cung "+x.palace+" đất "+x.chiName+
       (x.bright?" đang "+(BRIGHT[x.bright]||"bình hoà"):"")+(x.hoa?", mang "+x.hoa:"")+
       (x.plain?", chủ về "+x.plain:"")});
     var mo=(c.core||[]).filter(function(x){return x.bright==="H"});
     var coreNames=(c.core||[]).map(function(x){return x.name});
     var ky=frame.some(function(p){return p.stars.some(function(x){return x.hoa==="Hoá Kỵ"&&coreNames.indexOf(x.name)<0})});
     var kk=frame.some(function(p){return p.stars.some(function(x){return (x.name==="Địa Không"||x.name==="Địa Kiếp")&&coreNames.indexOf(x.name)<0})});
     return "bộ sao "+c.ten+(pl.name==="Mệnh"?" thành cách tại Mệnh":" hội về cung này")+
      " — "+c.dk+"; sao lõi thật của riêng cách này là: "+pos.join("; ")+
      (mo.length?". Ở cách "+c.ten+" tại phần "+pl.plain+", sao lõi "+mo.map(function(x){return x.name}).join(", ")+" đang mờ nên cách này giảm lực, thầy gọi là cách có mà chưa trọn sáng":"")+
      (ky?". Hoá Kỵ nằm trong tam phương tứ chính ngoài sao lõi nên cách này bị vướng một phần":"")+
      (kk&&c.cat?". Địa Không hoặc Địa Kiếp trong tam phương tứ chính cũng làm cách này hao lực một phần":"")}).join(". ")+". "+
   (du[0].cat
    ?(sc<=4?"Bộ sao "+du[0].ten+" đỡ được phần "+pl.plain+" phần nào, nhưng gốc cung đang yếu nên thầy không gọi đây là chỗ dựa đường dài; con chăm gốc trước, bộ sao mới phát huy."
      :"Bộ sao "+du[0].ten+" là điểm đỡ của phần "+pl.plain+", con dựa vào đây mà đi đường dài được.")
    :"Bộ sao "+du[0].ten+" là chỗ vướng của phần "+pl.plain+", con đi chậm và rõ ràng ở đây thì gỡ được dần.")
  :"phần "+pl.plain+" không thành bộ sao đặc biệt nào trọn vẹn, thầy không gán tên cách cho đẹp; mạnh yếu của phần "+pl.plain+" nằm ở sao chính, sao phụ và ba phía chiếu về đã kể.")+
  (gan.length?" Gần thành dạng "+gan.map(function(c){return c.ten+" nhưng còn thiếu: "+c.thieu.join(", ")}).join("; ")+
   ", nên thầy chưa gọi là cách trọn và không cộng điểm cách."+
   (gan.some(function(c){return c.ten==="Kình Đà giáp Kỵ"})?" Riêng Kình Đà giáp hai bên mà chưa có Kỵ ở giữa thì là dấu vướng vừa, không phải điểm đỡ.":""):""));
 P.push(ngoaiLeText(pl,fc,ds,"vi"));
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
 var lean=sc>=7?"phần "+pl.plain+" là chỗ dựa được của con, con nên dựa vào đây mà mở việc"
  :sc>=5?"phần "+pl.plain+" ở mức vừa, đi được nhưng phải chăm nề nếp thì mới bền"
  :"phần "+pl.plain+" là chỗ cần chăm nhiều, con đi chậm và rõ ràng thì mới nhẹ dần";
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
 function side(p){var bw={M:en?"very bright":"甚亮",V:en?"bright":"亮","Đ":en?"fairly bright":"较亮",B:en?"even":"平",H:en?"dim":"陷"};
  return p.name+" ("+(en?PLAIN_EN[p.name]:PLAIN_ZH[p.name])+") "+
  (p.mainStars.length?p.mainStars.map(function(x){return x.name+" ("+(bw[x.bright]||"")+")"}).join(", "):(en?"no main star, borrowing the opposite side":"无主星，借对宫"))}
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
  "Special pattern: "+(du.length?du.map(function(c){return "this palace forms "+c.ten+
     " — its own core stars are "+(c.core||[]).map(function(x){return x.name+" in "+x.palace+(x.hoa?" carrying "+x.hoa:"")}).join(", ")+
     ((c.core||[]).some(function(x){return x.bright==="H"})?"; a core star is dim, so the pattern is present but not at full strength":"")}).join(". ")+"."
   :"no complete special pattern here, so none is claimed.")+
   (gan.length?" Near "+gan.map(function(c){return c.ten+" ("+c.thieu.join("; ")+")"}).join(", ")+", so it is not claimed as complete.":""),
  ngoaiLeText(pl,fc,ds,"en"),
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
  "特殊格局："+(du.length?du.map(function(c){return "此宫成"+c.ten+"，其核心星为"+
     (c.core||[]).map(function(x){return x.name+"在"+x.palace+(x.hoa?"带"+x.hoa:"")}).join("、")+
     ((c.core||[]).some(function(x){return x.bright==="H"})?"；核心星有陷，格局虽成而力未足":"")}).join("；")+"。"
   :"此宫未成完整特殊格局，不强安格局名。")+(gan.length?"近"+gan.map(function(c){return c.ten}).join("、")+"而条件未足，不称成格。":""),
  ngoaiLeText(pl,fc,ds,"zh"),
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
  " My leaning: build on the strongest palace first and repair the weakest slowly; nothing here is certain."+ngoaiLeGeneral(fc,ds,"en");
 if(lang==="zh")return "命盘总纲：本命属"+elT(ds.yearNapAmEl,lang)+"，局属"+elT(ds.chart.cucEl,lang)+
  "。命宫主星为"+(menh.mainStars.length?mainNames(menh).join("、"):"无主星，借对宫")+
  "；身宫在"+(than?than.name:"")+"。生年四化："+
  HOA.map(function(h){return hoaAt[h]?h+"在"+hoaAt[h].star+"（"+hoaAt[h].palace+"）":""}).filter(Boolean).join("；")+
  (cc.length?"。命宫格局："+cc.map(function(c){return c.ten}).join("、")+"。":"。")+
  "我的倾向：先靠最稳的一宫立足，最弱的一宫慢慢修；此处不作定论。"+ngoaiLeGeneral(fc,ds,"zh");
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
  (cc.length?" Nền lá số thành dạng "+cc.map(function(c){
     var mo=(c.core||[]).filter(function(x){return x.bright==="H"});
     return c.ten+" (sao lõi "+(c.core||[]).map(function(x){return x.name+" ở "+x.palace}).join(", ")+
      (mo.length?"; sao lõi "+mo.map(function(x){return x.name}).join(", ")+" đang mờ nên cách giảm lực, chưa trọn sáng":"")+ ")"}).join("; ")+
    ", đủ điều kiện riêng của từng cách hội về Mệnh.":"")+
  (function(){var tamM=fc.palaces.filter(function(x){return x.chi%4===menh.chi%4&&x.name!=="Mệnh"});
    var oppM=byName(fc,menh.oppositePalace);
    return " Tam phương tứ chính của Mệnh gồm "+tamM.map(function(x){return x.name+(x.mainStars.length?" có "+mainNames(x).join(", "):" không sao chính")}).join("; ")+
     "; xung chiếu "+oppM.name+(oppM.mainStars.length?" có "+mainNames(oppM).join(", "):"")+
     " — nền người của con đọc từ cả bốn phía ấy, không chỉ sao tại Mệnh."})()+
  (function(){if(!scored)return "";var arr=fc.palaces.slice().sort(function(a,b){return (scored[b.name]||0)-(scored[a.name]||0)});
    var yeu=arr.filter(function(x){return (scored[x.name]||0)<=(scored[arr[arr.length-1].name]||0)});
    var thap=fc.palaces.filter(function(x){return (scored[x.name]||0)<=4}).length;
    return " Thầy tự đặt thang điểm tham khảo cho từng cung để so phần nào thuận phần nào cần chăm, điểm cao nhất là chỗ dựa tương đối chứ không phải trọn vẹn tuyệt đối; trên lá này có "+thap+"/12 cung ở mức cần chăm (4 điểm trở xuống) nên thầy đọc điểm theo phân bố ấy, không lấy một cung cao làm thước cả lá."+
     " Hai chỗ dựa của con là "+arr[0].name+" ("+arr[0].plain+") và "+arr[1].name+" ("+arr[1].plain+")."+
     " Phần cần chăm nhất là "+arr[arr.length-1].name+" ("+arr[arr.length-1].plain+")"+
     (yeu.length>1?", ngang điểm với "+yeu.slice(0,-1).map(function(x){return x.name}).join(", ")+
      "; thầy nêu "+arr[arr.length-1].name+" trước vì nó chạm trực tiếp nhất tới nề nếp hằng ngày của con":"")+". "})()+
  " Thầy chốt nền người: con dựa phần thuận nhất làm chỗ đứng, phần yếu nhất sửa chậm bằng nề nếp, không lấy một chặng khó làm thước đo cả đời. "+
  "Việc rèn dài hạn là giữ một việc chính cho chắc và ghi lại mốc thật để nghiệm lý cùng thầy."+ngoaiLeGeneral(fc,ds,"vi")}
function daiVanDeep(fc,ds,ctx,scored,lang){
 if(!fc||!ds||(ctx&&ctx.young))return [];
 lang=langOf(lang);
 return fc.daiVans.map(function(d){
  var pl=byChi(fc,d.chi),na=napAm(pl.can,pl.chi),r=rel(na[1],ds.yearNapAmEl);
  var sc=scored&&scored[pl.name]!=null?scored[pl.name]:6;
  var phi=phiHoa(pl,fc),loc=phi[0],ky=phi[3];
  var nhip=sc>=7?"mở":sc>=5?"giữ":"chậm";
  var dvKhong=pl.stars.filter(function(x){return x.name==="Tuần Không"||x.name==="Triệt Không"}).map(function(x){return x.name});
  var dvChong=phi.filter(function(x){var t=byName(fc,x.toPalace);
   return t&&t.stars.some(function(y){return y.name===x.star&&y.hoa===x.hoa})});
  if(lang==="en")return "Age "+d.fromAge+"–"+d.toAge+": the decade enters "+pl.name+" ("+PLAIN_EN[pl.name]+
   ") at "+pl.chiName+", nap-am "+na[0]+" "+elT(na[1],lang)+" against birth element "+elT(ds.yearNapAmEl,lang)+
   ", main stars "+(pl.mainStars.length?mainNames(pl).join(", "):"borrowed from opposite")+
   ". Flying transformations of the decade stem send "+loc.hoa+" to "+loc.toPalace+" and "+ky.hoa+" to "+ky.toPalace+
   (dvKhong.length?". This decade palace carries "+dvKhong.join(", ")+", so the void of the birth chart opens in this decade: slow at first, clearer later":"")+
   (dvChong.length?". Decade transformation overlaps the birth-year mark: "+dvChong.map(function(x){return x.hoa+" on "+x.star}).join(", "):"")+
   ". Decade rhythm: "+(nhip==="mở"?"open":nhip==="giữ"?"hold":"slow")+
   " — do the work of this palace steadily, avoid forcing big irreversible moves when the rhythm is slow.";
  if(lang==="zh")return "年龄"+d.fromAge+"–"+d.toAge+"岁：大运入"+pl.name+"（"+PLAIN_ZH[pl.name]+"）在"+pl.chiName+
   "，纳音"+na[0]+"属"+elT(na[1],lang)+"，与本命"+elT(ds.yearNapAmEl,lang)+"对照，主星"+
   (pl.mainStars.length?mainNames(pl).join("、"):"借对宫")+"。大运宫干飞化："+loc.hoa+"入"+loc.toPalace+
   "，"+ky.hoa+"入"+ky.toPalace+"。"+(dvKhong.length?"此大运宫带"+dvKhong.join("、")+"，命盘的空亡在此运打开：先慢后明。":"")+(dvChong.length?"大运化与生年化重叠："+dvChong.map(function(x){return x.hoa+"在"+x.star}).join("、")+"。":"")+"大运节奏为"+(nhip==="mở"?"开":nhip==="giữ"?"守":"缓")+
   "——稳做此宫之事，节奏缓时不强推不可逆的大决定。";
  var tamD=fc.palaces.filter(function(p){return p.chi%4===pl.chi%4&&p.name!==pl.name});
  var oppD=byName(fc,pl.oppositePalace);
  var tuoiViec=d.fromAge<16?"Chặng này việc chính là học, sức khoẻ và nề nếp nhà"
   :d.fromAge<26?"Chặng này hợp học nghề, thử sức và chọn người đi cùng"
   :d.fromAge<46?"Chặng này hợp gây dựng việc và tổ ấm, đi vững quan trọng hơn đi nhanh"
   :d.fromAge<66?"Chặng này hợp giữ nền, truyền kinh nghiệm và chăm sức đều"
   :"Chặng này là khung tham khảo nhịp đời, việc chính là nghỉ ngơi, gia đình và truyền lại điều đã học";
  return "Tuổi "+d.fromAge+"–"+d.toAge+" (tuổi âm): đại vận vào cung "+pl.name+" ("+pl.plain+") ở đất "+pl.chiName+
   ", nạp âm cung "+na[0]+" hành "+na[1]+", "+relTextVi(r,na[1],ds.yearNapAmEl,pl.plain)+
   ". Sao chính của chặng: "+(pl.mainStars.length?pl.mainStars.map(function(s){
     return s.name+" đang "+(BRIGHT[s.bright]||"bình hoà")}).join(", "):"không có sao chính, mượn cung đối diện "+pl.oppositePalace)+
   ". Tam hợp chặng là "+tamD.map(function(p){return p.name+(p.mainStars.length?" có "+mainNames(p).join(", "):" không sao chính, mượn phía đối diện")}).join("; ")+
   "; xung chiếu là "+oppD.name+(oppD.mainStars.length?" có "+mainNames(oppD).join(", "):" không sao chính")+
   ". Phi hoá can cung chặng đủ bốn hoá: "+phi.map(function(x){return x.hoa+" bay tới "+x.star+" ở cung "+x.toPalace}).join(", ")+
   " — chặng này mở đường cho phần "+(byName(fc,loc.toPalace)?byName(fc,loc.toPalace).plain:loc.toPalace)+
   ", chỗ phải gỡ chậm là phần "+(byName(fc,ky.toPalace)?byName(fc,ky.toPalace).plain:ky.toPalace)+
   (dvKhong.length?". Cung chặng này có "+dvKhong.join(", ")+" đóng, khoảng trống của lá số mở ra trong chặng này: đầu chặng chậm và đổi hướng, sau mới rõ":"")+
   (dvChong.length?". Hoá của chặng chồng dấu năm sinh: "+dvChong.map(function(x){return x.hoa+" ở "+x.star+" thuộc cung "+x.toPalace}).join(", ")+", dấu ấy mạnh gấp đôi ở chặng này":"")+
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
 var tvKhong=tvPl.stars.filter(function(x){return x.name==="Tuần Không"||x.name==="Triệt Không"}).map(function(x){return x.name});
 var tvChong=hoa.filter(function(x){var t=byName(fc,x.toPalace);
  return t&&t.stars.some(function(y){return y.name===x.star&&y.hoa===x.hoa})});
 /*saoLuu1408: cuu bo sao luu nam xem, luan han nam theo bo sao luu*/
 var _loc1408=[2,3,5,6,5,6,8,9,11,0][yearCan];
 var _ma1408={8:2,0:2,4:2,2:8,6:8,10:8,5:11,9:11,1:11,11:5,3:5,7:5}[yearChi];
 var luu1408=[{n:"Thái Tuế",chi:yearChi},{n:"Tang Môn",chi:(yearChi+2)%12},
  {n:"Bạch Hổ",chi:(yearChi+8)%12},{n:"Thiên Khốc",chi:((6-yearChi)%12+12)%12},
  {n:"Thiên Hư",chi:(6+yearChi)%12},{n:"Lộc Tồn",chi:_loc1408},
  {n:"Kình Dương",chi:(_loc1408+1)%12},{n:"Đà La",chi:(_loc1408+11)%12},
  {n:"Thiên Mã",chi:_ma1408}].map(function(x){var pl=byChi(fc,x.chi);
   return{n:x.n,chi:x.chi,pl:pl,goc:pl.stars.filter(function(y){return y.name===x.n}).length>0,
    hung:pl.stars.filter(function(y){return y.kind==="hung"}).map(function(y){return y.name}),
    cat:pl.stars.filter(function(y){return ["Lộc Tồn","Tả Phù","Hữu Bật","Thiên Khôi","Thiên Việt","Thiên Mã","Văn Xương","Văn Khúc"].indexOf(y.name)>=0}).map(function(y){return y.name})}});
 function luuTxt1408(lang){
  var byN={};luu1408.forEach(function(x){byN[x.n]=x});
  var loc=byN["Lộc Tồn"],ma=byN["Thiên Mã"],tang=byN["Tang Môn"],ho=byN["Bạch Hổ"],
      khoc=byN["Thiên Khốc"],hu=byN["Thiên Hư"],kinh=byN["Kình Dương"],da=byN["Đà La"];
  var trung=luu1408.filter(function(x){return x.goc});
  var ky1424=hoa[3];/*tuViTon1424: Hoa Ky luu luan rieng*/
  function meet1424(x,lang){var arr=(x.hung||[]).concat(x.cat||[]);
    if(!arr.length)return "";
    return lang==="en"?", meeting birth stars "+arr.map(function(n){return sn1424(n,"en")}).join(", ")
      :lang==="zh"?"，会本命"+arr.map(function(n){return sn1424(n,"zh")}).join("、"):"";}
  if(lang==="en")return " Annual moving stars "+year+": L."+sn1424("Thái Tuế","en")+" stirs "+pn1424(lnPl.name,"en")+
   "; L."+sn1424("Lộc Tồn","en")+" in "+pn1424(loc.pl.name,"en")+" ("+PLAIN_EN[loc.pl.name]+")"+meet1424(loc,"en")+
   (loc.pl.name==="Tật Ách"?"; the teacher only reminds you to keep a steady routine, this is not a diagnosis":"")+
   "; L."+sn1424("Thiên Mã","en")+" in "+pn1424(ma.pl.name,"en")+" points to movement in "+PLAIN_EN[ma.pl.name]+
   (ma.chi===loc.chi?", and Horse meets annual Lu Cun (Lu-Ma crossing), so travel ties to a money opening this year":"")+
   "; L."+sn1424("Tang Môn","en")+" in "+pn1424(tang.pl.name,"en")+meet1424(tang,"en")+" and L."+sn1424("Bạch Hổ","en")+" in "+pn1424(ho.pl.name,"en")+meet1424(ho,"en")+" ask for care there"+
   (ho.pl.name==="Tật Ách"||tang.pl.name==="Tật Ách"?"; for health the teacher only reminds you to rest and see a doctor if there are real signs, not a diagnosis":"")+
   "; L."+sn1424("Thiên Khốc","en")+" in "+pn1424(khoc.pl.name,"en")+meet1424(khoc,"en")+", L."+sn1424("Thiên Hư","en")+" in "+pn1424(hu.pl.name,"en")+meet1424(hu,"en")+" (quiet worries, rest and clear words help)"+
   "; L."+sn1424("Kình Dương","en")+" in "+pn1424(kinh.pl.name,"en")+meet1424(kinh,"en")+", L."+sn1424("Đà La","en")+" in "+pn1424(da.pl.name,"en")+meet1424(da,"en")+" flank the annual Lu"+
   ". Annual "+sn1424("Hoá Kỵ","en")+" falls on "+sn1424(ky1424.star,"en")+" in "+pn1424(ky1424.toPalace,"en")+": that is the knot of the year, so slow down there, put paperwork in writing and do not decide while heated"+
   (ky1424.toPalace==="Tật Ách"?"; for health this is only a reminder to rest and seek care for real signs, not a diagnosis":"")+
   (trung.length?". Moving star meets its birth star: "+trung.map(function(x){return "L."+sn1424(x.n,"en")+" in "+pn1424(x.pl.name,"en")}).join(", ")+", that theme doubles this year":"")+
   ". Minor luck (age palace), annual stars (year stem-branch) and the ten-year decade are three different layers; the teacher reads them together, none alone decides the year.";
  if(lang==="zh")return " "+year+"年流年九星：流太岁动"+pn1424(lnPl.name,"zh")+
   "；流禄存在"+pn1424(loc.pl.name,"zh")+"（"+PLAIN_ZH[loc.pl.name]+"）"+meet1424(loc,"zh")+
   (loc.pl.name==="Tật Ách"?"；健康方面老师只提醒作息规律，这不是诊断":"")+
   "；流天马在"+pn1424(ma.pl.name,"zh")+"，主"+PLAIN_ZH[ma.pl.name]+"方面的变动"+
   (ma.chi===loc.chi?"，马与流禄同宫成禄马交驰，出行与今年的钱财机会相连":"")+
   "；流丧门在"+pn1424(tang.pl.name,"zh")+meet1424(tang,"zh")+"、流白虎在"+pn1424(ho.pl.name,"zh")+meet1424(ho,"zh")+"，这两处宜谨慎"+
   (ho.pl.name==="Tật Ách"||tang.pl.name==="Tật Ách"?"；健康方面老师只提醒休息、有真实症状时就医，不是诊断":"")+
   "；流天哭在"+pn1424(khoc.pl.name,"zh")+meet1424(khoc,"zh")+"、流天虚在"+pn1424(hu.pl.name,"zh")+meet1424(hu,"zh")+"（忧思宜静养、把话说清）"+
   "；流擎羊在"+pn1424(kinh.pl.name,"zh")+meet1424(kinh,"zh")+"、流陀罗在"+pn1424(da.pl.name,"zh")+meet1424(da,"zh")+"，夹流禄"+
   "。流年化忌落在"+sn1424(ky1424.star,"zh")+"（"+pn1424(ky1424.toPalace,"zh")+"）：这是今年的结，宜放慢、文书留痕、勿在气头上决定"+
   (ky1424.toPalace==="Tật Ách"?"；健康方面这只是提醒休息、有真实症状时就医，不是诊断":"")+
   (trung.length?"。流星与本命同星重逢："+trung.map(function(x){return "流"+sn1424(x.n,"zh")+"在"+pn1424(x.pl.name,"zh")}).join("、")+"，此主题今年加倍":"")+
   "。小运（岁宫）、流年星（年干支）与大运（十年）是三层，老师合看，不以单层定一年。";
  return " Bộ sao lưu năm "+year+": L.Thái Tuế đóng "+lnPl.name+" ("+lnPl.plain+") khuấy động phần này và cung đối diện, sao tốt sao xấu ở đó đều rõ hơn trong năm. "+
   "L.Lộc Tồn ở "+loc.pl.name+" ("+loc.pl.plain+")"+(loc.cat.length?", gặp "+loc.cat.join(", ")+" nên phần này có chỗ đỡ":"")+
   (loc.pl.name==="Tật Ách"?", thầy chỉ nhắc giữ nhịp sinh hoạt đều, không chẩn đoán bệnh":"")+
   "; L.Thiên Mã ở "+ma.pl.name+" ("+ma.pl.plain+") chỉ sự dịch chuyển, đi lại, đổi nhịp ở phần "+ma.pl.plain+
   (ma.chi===loc.chi?", Mã gặp Lộc lưu thành Lộc Mã giao trì, việc đi lại gắn với cơ hội tiền bạc trong năm":"")+
   ". L.Tang Môn ở "+tang.pl.name+" ("+tang.pl.plain+") và L.Bạch Hổ ở "+ho.pl.name+" ("+ho.pl.plain+") là hai chỗ cần chăm trong năm"+
   (ho.hung.length?", nhất là cung Bạch Hổ lưu đã có "+ho.hung.join(", ")+" gốc, con chậm lại, giấy tờ rõ ràng, tránh va chạm lúc nóng":"")+
   (ho.pl.name==="Tật Ách"||tang.pl.name==="Tật Ách"?"; phần sức khoẻ thầy chỉ nhắc nghỉ ngơi và đi khám khi có dấu hiệu thật, không chẩn đoán":"")+
   ". L.Thiên Khốc ở "+khoc.pl.name+", L.Thiên Hư ở "+hu.pl.name+": lo nghĩ thầm, dễ mệt tinh thần, con nói rõ điều cần nói và giữ giấc ngủ. "+
   "L.Kình Dương ở "+kinh.pl.name+", L.Đà La ở "+da.pl.name+" kẹp hai bên L.Lộc Tồn: lộc năm có mà phải qua cửa hẹp, việc tiền giấy tờ càng phải rõ."+
   " Hoá Kỵ lưu rơi vào "+ky1424.star+" thuộc cung "+ky1424.toPalace+": đó là nút thắt của năm, con chậm lại ở phần này, giấy tờ ghi rõ, tránh quyết lúc nóng"+(ky1424.toPalace==="Tật Ách"?"; phần sức khoẻ thầy chỉ nhắc nghỉ ngơi và đi khám khi có dấu hiệu thật, không chẩn đoán":"")+"."+/*tuViTon1424*/
   (trung.length?" Sao lưu trùng sao gốc: "+trung.map(function(x){return "L."+x.n+" ở "+x.pl.name}).join(", ")+", chủ đề ấy nhân đôi trong năm này.":"")+
   " Tiểu hạn là cung theo tuổi, sao lưu là theo can chi của năm, đại vận là chặng mười năm: ba lớp khác nhau, thầy đọc chồng ba lớp chứ không lấy một lớp quyết cả năm.";}
 var scTv=scored&&scored[tvPl.name]!=null?scored[tvPl.name]:6;
 var scDv=dvPl&&scored&&scored[dvPl.name]!=null?scored[dvPl.name]:6;
 if(lang==="en")return "Minor luck "+year+" (lunar age "+age+"): the minor-luck palace is "+pn1424(tvPl.name,"en")+
  " ("+PLAIN_EN[tvPl.name]+"), while the annual palace is "+pn1424(lnPl.name,"en")+". Annual transformations: "+
  hoa.map(function(x){return sn1424(x.hoa,"en")+" on "+sn1424(x.star,"en")+" in "+pn1424(x.toPalace,"en")}).join("; ")/*tuViTon1424*/+
  (tvKhong.length?". The minor-luck palace carries "+tvKhong.map(function(n){return sn1424(n,"en")}).join(", ")+", so this year opens a void: slow first, clearer later":"")+
  (tvChong.length?". Annual transformation overlaps the birth-year mark: "+tvChong.map(function(x){return sn1424(x.hoa,"en")+" on "+sn1424(x.star,"en")}).join(", "):"")+
  ". Against the current decade "+(dvPl?pn1424(dvPl.name,"en"):"")+", this year "+(scTv>=6&&scDv>=6?"moves with the decade"
   :scTv<=5&&scDv>=6?"slows inside a good decade, so keep the long direction"
   :scTv>=6&&scDv<=5?"opens a window inside a heavy decade":"asks for care in both layers")+
  ". Do now: one concrete step in "+PLAIN_EN[tvPl.name]+" this month, recorded in writing."+luuTxt1408("en");/*saoLuu1408*/
 if(lang==="zh")return "小运"+year+"年（虚岁"+age+"）：小运宫为"+pn1424(tvPl.name,"zh")+"（"+PLAIN_ZH[tvPl.name]+
  "），流年宫为"+pn1424(lnPl.name,"zh")+"。流年四化："+hoa.map(function(x){return sn1424(x.hoa,"zh")+"在"+sn1424(x.star,"zh")+"（"+pn1424(x.toPalace,"zh")+"）"}).join("；")/*tuViTon1424*/+
  "。"+(tvKhong.length?"小运宫带"+tvKhong.map(function(n){return sn1424(n,"zh")}).join("、")+"，今年空亡打开：先慢后明。":"")+(tvChong.length?"流年化与生年化重叠："+tvChong.map(function(x){return sn1424(x.hoa,"zh")+"在"+sn1424(x.star,"zh")}).join("、")+"。":"")+"与当前大运"+(dvPl?pn1424(dvPl.name,"zh"):"")+"对照，今年"+(scTv>=6&&scDv>=6?"与大运同顺"
   :scTv<=5&&scDv>=6?"在好大运中放慢，长方向不变":scTv>=6&&scDv<=5?"在重的大运中开一扇窗":"两层都要谨慎")+
  "。眼下先做一步：本月在"+PLAIN_ZH[tvPl.name]+"上完成一件具体事，并记录下来。"+luuTxt1408("zh");/*saoLuu1408*/
 var khoiChi=[10,7,4,1,10,7,4,1,10,7,4,1] /*tuViLuanSau1310 tieu han khoi dung chuan*/[((ds.pillars.raw.year.chi%12)+12)%12];
 return "Tiểu vận năm "+year+" (tuổi âm "+age+"): tiểu hạn khởi từ đất "+CHI[khoiChi]+
  " theo tam hợp chi năm sinh, "+(ds.profile.gender==="nu"?"nữ đi nghịch":"nam đi thuận")+
  " mỗi tuổi một cung, năm nay rơi vào cung "+tvPl.name+" ("+tvPl.plain+
  ") ở đất "+tvPl.chiName+(tvPl.mainStars.length?", sao chính "+mainNames(tvPl).join(", "):", không sao chính, mượn cung đối diện")+
  ". Lưu niên năm "+year+" là năm "+CAN[yearCan]+" "+CHI[yearChi]+", cung lưu niên thái tuế là "+lnPl.name+
  " ("+lnPl.plain+"); tiểu hạn và lưu niên là hai lớp khác nhau, thầy đọc cả hai chứ không trộn làm một. "+
  "Lưu niên tứ hoá theo can "+CAN[yearCan]+": "+hoa.map(function(x){
   return x.hoa+" ở "+x.star+" thuộc cung "+x.toPalace}).join("; ")+". "+
  (tvKhong.length?"Cung tiểu hạn năm nay có "+tvKhong.join(", ")+" đóng, khoảng trống mở trong năm này: đầu năm chậm, sau mới rõ. ":"")+
  (tvChong.length?"Hoá lưu niên chồng dấu năm sinh: "+tvChong.map(function(x){return x.hoa+" ở "+x.star+" thuộc cung "+x.toPalace}).join(", ")+", dấu ấy rõ gấp đôi trong năm này. ":"")+
  "Đối chiếu đại vận đang chạy"+(dv?" (tuổi "+dv.fromAge+"–"+dv.toAge+", cung "+dvPl.name+")":"")+
  ": năm này "+(scTv>=6&&scDv>=6?"thuận chồng thuận, con dấn thêm một bước đã chuẩn bị kỹ"
   :scTv<=5&&scDv>=6?"chậm lại trong một chặng mười năm tốt, con giữ hướng dài, đừng vì một năm chậm mà đổi cả đường"
   :scTv>=6&&scDv<=5?"mở một cửa sổ thuận trong chặng nền hơi nặng, việc cần quyết thì tranh thủ trong năm này, vẫn giữ đường lui"
   :"cả chặng và năm cùng cần chăm, con giữ sức, giữ dự phòng, giấy tờ rõ ràng, hoãn việc mạo hiểm lớn")+
  ". Thầy chốt nhịp năm nghiêng về phần "+tvPl.plain+
  ". Việc làm ngay trong năm "+year+": con "+(ADVICE[tvPl.name]?ADVICE[tvPl.name][1]:"làm một việc cụ thể thuộc phần này")+", rồi ghi lại kết quả bằng văn bản để cuối năm đối chiếu. "+
  "Nếu việc tiền trong năm chưa rõ giấy tờ và số liệu, thầy giữ chốt cũ, không đổi chốt chỉ vì điểm cung."+luuTxt1408("vi")}/*saoLuu1408*/
window.DH_TUVI_SAU={sn1424:sn1424,pn1424:pn1424,palaceDeep:palaceDeep,generalDeep:generalDeep,daiVanDeep:daiVanDeep,
 tieuVanDeep:tieuVanDeep,phiHoa:phiHoa,cachCuc:cachCuc,ngoaiLe:ngoaiLe,scoreDetail:scoreDetail,napAm:napAm};
})();
