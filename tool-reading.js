/* QT72xb — hiển thị luận tại chỗ + hỏi thêm, khuôn chỉ tay/phương án A.
   CHƯA gắn vào trang live. Khi thầy gật: nạp file này sau khối kết quả,
   gọi DHToolReading.mount({kind, resultEl, contextText}). */
(function(){
"use strict";
/*chanYTeChonNgay yteFailClosed2128v8: canh bao y te dung truoc moi chon ngay ba tieng, khong lop nao ghi de*/
/*yteChecker3_2226: X hay Y/mung may/sang chieu/tuan sau + kham thai/gap bac si/tieu phau/cat u/ghep/tiem/nieng/implant en/zh + phu dinh/tranh zh + bao cao khong dau/dong nghia + 31 thang 2/khoang trang + tu khai sai doi luan van chan + canh bao kem de xuat ngay phia sau thi cat + form o tranh khong chan oan; yteClauseRole2202: menh de vai tro - chi chan khi viec y te la viec duoc chon ngay; y te da xong/tranh trung/mo phong kham la nen, viec khac duoc chon thi khong chan oan; them thu thuat + cau hoi thu may/gio nao/khi nao/bao gio/thang nao, en weekday-or, zh jihao/heshi/jiyuejiri, khong dau*/
/*yteChecker5_2313: thay khop/hut thai/dinh chi thai/may tao nhip/thong tim/trong rang/filler/sinh thiet/choc oi/truyen dich/doi thuoc/nha si/tam soat/MRI en/zh + cap cuu dau nguc/chay mau/kho tho/ngat/co giat/di vien ER + cat thuan nhat/nghieng/uu tien + hoan doi bao cao hai chieu + thu sai/ngay qua*/
/*yteChecker6_2330: cong khach AB + hoi thoi gian bat ky + thuoc/CT/Xquang/cat chi/gay me/kich sinh/bom tinh trung/lay trung/ruot thua/tui mat/thoat vi/van tim/nong mach/binh vien/bac sy en/zh + cap cuu dot quy/ngo doc/ran/dien/duoi/thai ra mau/sot cung co/dau bung cung phu dinh theo trieu chung + cat moi de xuat ngay sau canh bao + bao cao khac nam/2 hanh dong/phieu xet nghiem/sinh con/2yue31hao/thu tat HTML/ngay am*/
function dhYTeFold(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");}
function dhYTeStripBusiness(t){return String(t||"")
 .replace(/\b(business|shop|company|store|commercial)\s+operations?\b|\boperations?\s+of\s+(my|the|our)\s+(shop|business|company|store)\b/gi,"")
 .replace(/\b(?:[\w-]+\s+){0,3}(clinic|hospital|medical center|medical centre|emergency department|emergency room|pharmacy|drugstore)\s+(opening|launch|inauguration)\b|\b(opening|launch|inauguration)\s+of\s+(my|the|our|a)\s+(?:[\w-]+\s+){0,3}(clinic|hospital|pharmacy|drugstore)\b|\bopen(ing)?\s+(my|the|our|a)\s+(?:[\w-]+\s+){0,3}(clinic|hospital|pharmacy|drugstore)\b/gi," business opening ")
 .replace(/(khai trương|khai nghiệp|mở|khánh thành)\s+(phòng khám|bệnh viện|bịnh viện|nhà thuốc|tiệm thuốc|nha khoa|phòng mạch|khoa cấp cứu|phòng cấp cứu|tiệm|cơ sở|quán|hàng|cửa hàng)(\s+(niềng răng|implant|cấy implant|khám thai|tiêm chủng|tiêm phòng|trồng răng|tiêm filler|filler|tầm soát|nha sĩ|sinh thiết|chụp mri|mri|bán thuốc|thuốc|chụp ct|ct|x-quang|x quang|xquang|cắt chỉ|gây mê|kích sinh|kích trứng|bơm tinh trùng|lấy trứng|ruột thừa|túi mật|thoát vị|van tim|nong mạch|bác sỹ|bác sĩ|khám))?/gi," khai trương cơ sở ")
 .replace(/\b(khai truong|khai nghiep|mo|khanh thanh)\s+(phong kham|benh vien|binh vien|nha thuoc|tiem thuoc|nha khoa|phong mach|khoa cap cuu|phong cap cuu|tiem|co so|quan|hang|cua hang)(\s+(nieng rang|implant|kham thai|tiem chung|tiem phong|trong rang|filler|tam soat|nha si|sinh thiet|mri|ban thuoc|thuoc|chup ct|ct|x-quang|x quang|xquang|cat chi|gay me|kich sinh|kich trung|bom tinh trung|lay trung|ruot thua|tui mat|thoat vi|van tim|nong mach|bac sy|bac si|kham))?\b/gi," khai truong co so ")
 .replace(/[^，。；]{0,8}?(诊所|醫院|医院|急诊室|急诊科|药店|藥店)(开业|開業|开张|開張)|开[^，。；]{0,8}?(诊所|医院)|開[^，。；]{0,8}?(診所|醫院)/g,"开业");}
function dhYTeMedRe(){return /phẫu thuật|tiểu phẫu|chữa bệnh|khám bệnh|khám thai|đi khám|khám sức khỏe|gặp bác sĩ|hẹn bác sĩ|điều trị|thủ thuật|nội soi|hóa trị|xạ trị|sinh con|đi đẻ|nhập viện|tái khám|bệnh viện|nhổ răng|niềng răng|chuyển phôi|chạy thận|xét nghiệm|siêu âm|mổ đẻ|mổ lấy thai|cắt u|cắt bướu|bóc u|cắt khối u|cắt amidan|tán sỏi|stent|chọc hút|truyền máu|phá thai|thụ tinh (?:trong )?ống nghiệm|lọc máu|đặt vòng|triệt sản|cấp cứu|thay khớp|hút thai|đình chỉ thai(?: nghén)?|máy tạo nhịp|thông tim|trồng răng|cấy răng|filler|sinh thiết|chọc ối|truyền dịch|đổi thuốc|nha sĩ|tầm soát|cộng hưởng từ|thuốc(?!\s+(?:lá|trừ sâu|diệt cỏ|diệt chuột|pháo))|chụp\s*ct|ct\s*scan|chụp\s*x[-\s]?quang|x[-\s]?quang|xquang|cắt chỉ|gây mê|gây tê|kích sinh|kích trứng|kích thích buồng trứng|kích thích chuyển dạ|giục sinh|bơm tinh trùng|thụ tinh nhân tạo|lấy trứng|chọc hút trứng|trữ trứng|ruột thừa|túi mật|sỏi mật|thoát vị|van tim|thay van|nong mạch|nong động mạch|bịnh viện|bịnh|bác sỹ|bác sĩ|khám(?!\s*(?:phá|xét))|đột quỵ|tai biến mạch máu não|ngộ độc|rắn(?: độc)? cắn|điện giật|đuối nước|ngạt nước|sốt[^,;.!?]{0,14}cứng cổ|cứng cổ[^,;.!?]{0,14}sốt|đau bụng[^,;.!?]{0,12}cứng|bụng cứng|đau ngực|chảy máu|khó thở|ngất(?: xỉu)?|co giật|đi viện|ghép (thận|gan|tim|phổi|da|xương|tủy|giác mạc|tạng)|ca ghép|tiêm phòng|tiêm vắc|tiêm vac|tiêm chủng|tiêm thuốc|đi tiêm|mũi tiêm|(^|\s)mổ(\s|$|[.,!?])|\b(surgery|surgical|operation|operations|medical appointment|doctor'?s appointment|see (a|the) doctor|meet (a|the) doctor|doctor visit|hospital|clinic|health check|medical check|check-?up|prenatal (check|visit|appointment|care)|treatment|chemotherapy|radiation therapy|radiotherapy|endoscopy|medical procedure|give birth|childbirth|dialysis|ivf|embryo transfer|tooth extraction|dental extraction|ultrasound|blood test|lab test|cesarean|caesarean|c-section|tumou?r removal|tonsillectomy|remove (?:my |the )?tonsils|lithotripsy|stent(?: placement)?|needle aspiration|aspiration|blood transfusion|transfusion|abortion|terminate (?:the )?pregnancy|h[ae]modialysis|iud|intrauterine device|sterili[sz]ation|vasectomy|tubal ligation|emergency room|emergency care|joint replacement|knee replacement|hip replacement|suction abortion|vacuum aspiration|pacemaker|cardiac catheter\w*|heart catheter\w*|coronary angiograph\w*|dermal filler|filler injection|biopsy|amniocentesis|iv infusion|intravenous infusion|iv drip|change (?:my |the )?medication|switch (?:my |the )?medication|medication change|dentist|dental appointment|screening|mri|magnetic resonance imaging|ct scan|cat scan|x-?ray|stitch(?:es)? removal|remove (?:the )?stitch(?:es)?|an(?:ae|e)sthesia|an[ae]sthetic|induce labou?r|labou?r induction|ovarian stimulation|ovulation induction|insemination|intrauterine insemination|iui|egg retrieval|oocyte retrieval|appendectomy|appendicitis|appendix|gallbladder|cholecystectomy|hernia|heart valve|valve replacement|angioplasty|(?:take|taking|start|stop|change|switch|prescribed|my|the) (?:my |the )?medication|(?:take|taking|start|stop|change|switch) (?:my |the )?medicine|prescription|see (?:a|the|my) doctor|meet (?:a|the|my) doctor|visit (?:a|the|my) doctor|(?:had|having|has|suffered|a|the|my) (?:mini )?stroke|stroke (?:symptoms|signs|attack)|poison(?:ed|ing)?|snake bite|bitten by (?:a )?snake|electric shock|electrocut\w*|drowning|drowned|fever[^,.!?]{0,20}stiff neck|stiff neck[^,.!?]{0,20}fever|rigid abdomen|abdominal rigidity|chest pain|bleeding|h[ae]morrhage|shortness of breath|difficulty breathing|can\'?t breathe|faint(?:ed|ing)?|passed out|unconscious|seizure|convulsion\w*|emergency department|remove (a|the) tumou?r|transplant|grafting|vaccin\w*|injection|flu shot|braces|orthodont\w*|implant)\b|手术|手術|小手术|小手術|开刀|開刀|看病|就医|就醫|门诊|門診|体检|體檢|产检|產檢|见医生|見醫生|看医生|看醫生|治疗|治療|化疗|化療|放疗|放療|内镜|內鏡|胃镜|肠镜|生孩子|分娩|待产|住院|复诊|複診|医院|醫生|医生|透析|拔牙|剖腹产|剖腹產|试管婴儿|試管嬰兒|胚胎移植|超声|超聲|B超|验血|驗血|化验|化驗|切除肿瘤|切扁桃体|扁桃体切除|碎石|支架|穿刺抽吸|抽吸|穿刺|输血|人工流产|堕胎|打胎|血液透析|血透|上环|放环|宫内节育器|结扎|绝育|急诊|急救|关节置换|關節置換|膝关节置换|髋关节置换|吸宫|吸宮|负压吸引|终止妊娠|終止妊娠|起搏器|心导管|心脏导管|心臟導管|冠状动脉造影|玻尿酸|填充剂|填充劑|活检|活檢|活组织检查|羊水穿刺|羊膜穿刺|输液|輸液|静脉输液|打点滴|吊水|换药|換藥|牙医|牙醫|筛查|篩查|核磁共振|磁共振|吃药|服药|用药|药物|藥物|CT检查|CT檢查|拍CT|X光|拍片|拆线|拆線|麻醉|催产|催產|引产|引產|促排卵|人工授精|取卵|阑尾|闌尾|胆囊|膽囊|疝气|疝氣|心脏瓣膜|心臟瓣膜|瓣膜置换|血管成形|球囊扩张|醫院|中风|中風|脑卒中|腦卒中|中毒|蛇咬|被蛇咬|触电|觸電|电击|電擊|溺水|怀孕出血|懷孕出血|孕期出血|孕妇出血|发烧[^，。；]{0,10}(?:脖子僵硬|颈部僵硬)|(?:脖子僵硬|颈部僵硬)[^，。；]{0,10}发烧|肚子硬|腹部僵硬|胸痛|出血|流血|呼吸困难|呼吸困難|喘不过气|晕倒|暈倒|昏迷|失去意识|抽搐|痉挛|痙攣|切除腫瘤|肿瘤切除|腫瘤切除|切瘤|移植|打针|打針|注射|疫苗|接种|接種|牙齿矫正|牙齒矯正|矫正牙齿|矯正牙齒|牙套|种植牙|種植牙|种牙|植入/i;}
function dhYTeLaYTe(t){var s=dhYTeStripBusiness(t);
 if(dhYTeMedRe().test(s))return true;
 return /phau thuat|tieu phau|chua benh|kham benh|kham thai|di kham|kham suc khoe|gap bac si|hen bac si|dieu tri|thu thuat|noi soi|hoa tri|xa tri|sinh con|di de|nhap vien|tai kham|benh vien|nho rang|nieng rang|\bnieng\b|chuyen phoi|chay than|xet nghiem|sieu am|mo de|mo lay thai|ca mo|di mo|mo ruot|mo bung|mo mat|mo tim|mo nao|mo than|mo gan|mo phoi|mo u\b|mo buou|cat u|cat buou|boc u|cat amidan|tan soi|stent|choc hut|truyen mau|pha thai|thu tinh (?:trong )?ong nghiem|ttton|tton|loc mau|dat vong|triet san|cap cuu|thay khop|hut thai|dinh chi thai|may tao nhip|thong tim|trong rang|cay rang|filler|sinh thiet|choc oi|truyen dich|doi thuoc|nha si|tam soat|cong huong tu|thuoc(?!\s+(?:la|tru sau|diet|phao))|chup\s*ct|ct\s*scan|chup\s*x[-\s]?quang|x[-\s]?quang|xquang|cat chi|gay me|gay te|kich sinh|kich trung|kich thich buong trung|kich thich chuyen da|giuc sinh|bom tinh trung|thu tinh nhan tao|lay trung|choc hut trung|tru trung|ruot thua|tui mat|soi mat|thoat vi|van tim|thay van|nong mach|nong dong mach|binh vien|bac sy|bac si|kham(?!\s*(?:pha|xet))|dot quy|tai bien mach mau nao|ngo doc|ran(?: doc)? can|dien giat|duoi nuoc|ngat nuoc|sot[^,;.!?]{0,14}cung co|cung co[^,;.!?]{0,14}sot|dau bung[^,;.!?]{0,12}cung|bung cung|dau nguc|chay mau|kho tho|\bngat\b|co giat|di vien|mri|ghep (than|gan|tim|phoi|da|xuong|tuy|giac mac|tang)|ca ghep|tiem phong|tiem vac|tiem chung|tiem thuoc|di tiem|mui tiem|(^|\s)mo(\s|$|[.,!?])/.test(dhYTeFold(s));}
function dhYTeLaChonNgay(t){var s=String(t||"");
 if(/(chọn|xem|chốt|định|so)\s+(ngày|giờ|hôm)|ngày\s+(nào|tốt|đẹp|mấy)|hôm\s+(nào|mấy)|hôm\s+(tốt|đẹp)|thứ\s+mấy|giờ\s+nào|khi\s+nào|bao\s+giờ|tháng\s+nào|lúc\s+nào|buổi\s+nào|mùng\s+(mấy|nào)|lịch âm|âm lịch|(?:thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|mùng\s+\d{1,2}|ngày\s+\d{1,2}|\d{1,2}(?:\/\d{1,2})?|buổi\s+(?:sáng|chiều|tối)|sáng|chiều|tối|hôm nay|ngày mai|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này))\s+hay\s+(?:là\s+)?(?:thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|mùng\s+\d{1,2}|ngày\s+\d{1,2}|\d{1,2}(?:\/\d{1,2})?|buổi\s+(?:sáng|chiều|tối)|sáng|chiều|tối|hôm nay|ngày mai|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này))|tuần\s+(?:sau|tới)\s+(?:được không|có tốt|tốt không|đẹp không|ổn không|có nên|nên không|có được)|(?:có nên|nên)\s+[^,.!?]{0,24}tuần\s+(?:sau|tới)|đường\s*a[\s\S]{0,90}\d{1,2}\/\d{1,2}\/\d{4}[\s\S]{0,90}đường\s*b|\b(choose|pick|which day|what day|which date|what date|good day|best day|good date|best date|lucky day|auspicious|lunar|which weekday|what time)\b|\b(mon|tues|wednes|thurs|fri|satur|sun)day\s+or\b|\b(morning|afternoon|evening)\s+or\s+(morning|afternoon|evening)\b|\b(?:the\s+)?\d{1,2}(?:st|nd|rd|th)?\s+or\s+(?:the\s+)?\d{1,2}(?:st|nd|rd|th)?\b|\bnext week\b[^.!?]{0,14}\b(good|ok|okay|better|lucky)\b|\bnext week\s+or\b|\b(?:should|can|could)\b[^,.!?]{0,30}\bnext week\b|\bis next week\b|\bwhen\s+(should|is|do|can|would)\b|择日|選日|选日|哪天|哪一天|哪一日|吉日|农历|農曆|挑好日子|挑个好日子|挑個好日子|选好日子|選好日子|挑日子|好日子|几号|幾號|何时|何時|几月几日|幾月幾日|哪月|何日|几点|幾點|初几|初幾|(?:周[一二三四五六日天]|星期[一二三四五六日天]|上午|下午|晚上|下周|下週|下个月|下個月|\d{1,2}号|\d{1,2}號|\d{1,2}日)\s*还是\s*(?:周[一二三四五六日天]|星期[一二三四五六日天]|上午|下午|晚上|下周|下週|下个月|下個月|\d{1,2}号|\d{1,2}號|\d{1,2}日)|下(?:周|週|个月|個月)[^。？！]{0,10}(?:好吗|好嗎|可以吗|可以嗎|吉利吗|吉利嗎|合适吗|合適嗎)|什么时候[^。？！]{0,14}(好|合适|吉利|手术|手術|看病|治疗|治療|就医|就醫|住院|体检|體檢|分娩|去医院|去醫院|切扁桃体|碎石|支架|输血|人工流产|上环|结扎|急诊|急救|关节置换|吸宫|终止妊娠|起搏器|心导管|玻尿酸|活检|羊水穿刺|输液|换药|牙医|筛查|核磁共振)|(?:手术|手術|看病|治疗|治療|就医|就醫|住院|体检|體檢|分娩|切扁桃体|碎石|支架|输血|人工流产|上环|结扎|急诊|关节置换|吸宫|终止妊娠|起搏器|心导管|玻尿酸|活检|羊水穿刺|输液|换药|牙医|筛查|核磁共振)[^。？！]{0,14}什么时候/i.test(s))return true;
 if(/(thứ\s+(hai|ba|tư|năm|sáu|bảy)|chủ\s+nhật|\bT[2-7]\b|\bCN\b|mùng\s+(\d{1,2}|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)|ngày\s+(mai|mốt|kia)|hôm\s+(nay|mai)|sáng\s+(mai|nay)|chiều\s+(mai|nay)|tối\s+(nay|mai)|tuần\s+(sau|tới|này)|tháng\s+(sau|tới|này)|năm\s+sau|buổi\s+(sáng|chiều|tối)|được\s+không|có\s+được|ổn\s+không|tốt\s+không|đẹp\s+không|hợp\s+không|nên\s+không|có\s+nên|thầy\s+chốt|chốt\s+(giúp|luôn|đi)|(?:đường|phương\s+án|cách|lựa\s+chọn)\s*[ab]\b|\b[ab]\s+hay\s+[ab]\b|chọn\s+[ab]\b|\d{1,2}\s*\/\s*\d{1,2}|\b(tomorrow|today|tonight|next\s+(week|month|year)|monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|afternoon|evening)\b|\b(mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun)(?![a-z])\.?|\b(is|would)\b[^,.!?]{0,24}\b(ok|okay|good|better|fine)\b|\bshould\s+i\b|\bcan\s+i\b|\b(option|path|plan)\s*[ab]\b|\b[ab]\s+or\s+[ab]\b|明天|后天|後天|今天|今晚|下周|下週|下个月|下個月|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|上午|下午|晚上|可以吗|可以嗎|行吗|行嗎|好吗|好嗎|合适吗|合適嗎|[ab]\s*方案|方案\s*[ab]|选\s*[ab]|選\s*[ab])/i.test(s))return true;/*yteChecker6: thu/mung/ngay mai/duoc khong/A B*/
 if(/(thu\s+(hai|ba|tu|nam|sau|bay)|chu\s+nhat|mung\s+(\d{1,2}|mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi)|ngay\s+(mai|mot|kia)|hom\s+(nay|mai)|sang\s+(mai|nay)|chieu\s+(mai|nay)|toi\s+(nay|mai)|tuan\s+(sau|toi|nay)|thang\s+(sau|toi|nay)|nam\s+sau|buoi\s+(sang|chieu|toi)|duoc\s+khong|co\s+duoc|on\s+khong|tot\s+khong|dep\s+khong|hop\s+khong|nen\s+khong|co\s+nen|thay\s+chot|chot\s+(giup|luon|di)|(?:duong|phuong\s+an|cach|lua\s+chon)\s*[ab]\b|\b[ab]\s+hay\s+[ab]\b|chon\s+[ab]\b)/.test(dhYTeFold(s)))return true;/*yteChecker6 khong dau*/
 return /(chon|xem|chot|dinh|so)\s+(ngay|gio|hom)|ngay\s+(nao|tot|dep|may)|hom\s+(nao|may)|thu\s+may|gio\s+nao|khi\s+nao|bao\s+gio|thang\s+nao|luc\s+nao|buoi\s+nao|mung\s+(may|nao)|lich am|am lich|(?:thu\s+(?:hai|ba|tu|nam|sau|bay)|mung\s+\d{1,2}|ngay\s+\d{1,2}|\d{1,2}(?:\/\d{1,2})?|buoi\s+(?:sang|chieu|toi)|sang|chieu|toi|hom nay|ngay mai|tuan\s+(?:sau|toi|nay)|thang\s+(?:sau|toi|nay))\s+hay\s+(?:la\s+)?(?:thu\s+(?:hai|ba|tu|nam|sau|bay)|mung\s+\d{1,2}|ngay\s+\d{1,2}|\d{1,2}(?:\/\d{1,2})?|buoi\s+(?:sang|chieu|toi)|sang|chieu|toi|hom nay|ngay mai|tuan\s+(?:sau|toi|nay)|thang\s+(?:sau|toi|nay))|tuan\s+(?:sau|toi)\s+(?:duoc khong|co tot|tot khong|dep khong|on khong|co nen|nen khong|co duoc)|(?:co nen|nen)\s+[^,.!?]{0,24}tuan\s+(?:sau|toi)/.test(dhYTeFold(s));
}
function dhYTeHoiChonRo(t){var s=String(t||"");return /(chọn|xem|chốt|định|so)\s+(ngày|giờ|hôm)|ngày\s+(nào|tốt|đẹp|mấy)|hôm\s+nào|thứ\s+mấy|giờ\s+nào|khi\s+nào|bao\s+giờ|tháng\s+nào|mùng\s+(mấy|nào)|được\s+không|ổn\s+không|tốt\s+không|có\s+nên|nên\s+không|hay\s+(là\s+)?(thứ|mùng|ngày|buổi|sáng|chiều)|(?:đường|phương\s+án)\s*[ab]\b|chon\s+(ngay|gio|hom)|ngay\s+(nao|tot|dep|may)|duoc\s+khong|co\s+nen|which\s+(day|date|weekday)|what\s+(day|date|time)|choose|pick|should\s+i|can\s+i|\bis\b[^,.!?]{0,24}\b(ok|okay|good)\b|option\s*[ab]\b|哪天|几号|何时|什么时候|可以吗|行吗|好吗|方案\s*[ab]|[ab]\s*方案|还是/i.test(s);}/*yteChecker6*/
function dhYTeDaCoCanhBao(t){return /không chọn ngày (hay lúc |khám|theo lịch âm)|does not choose a (date|day) for (examination|a medical)|不替医疗机构|不用农历为你选/.test(String(t||""));}
function dhYTeMedGoverned(c){
 var f=dhYTeFold(c);
 var m=/(tránh|né|đừng\s+(?:để\s+|cho\s+)?(?:trùng|đụng|chạm)|không\s+(?:trùng|đụng|chạm)|avoid\w*|避开|避免|不要撞|别撞|不要跟|别跟|不要和|别和|不要与|避免和|避免与|tranh|ne)(?=\s|$|[,.;:!?，。；：！？])/.exec(c)||/(tranh|ne|dung\s+(?:de\s+|cho\s+)?(?:trung|dung|cham)|khong\s+(?:trung|dung|cham)|avoid\w*)(?=\s|$|[,.;:!?])/.exec(f);
 if(m&&dhYTeLaYTe(c.slice(m.index,m.index+48)))return "avoid";
 if(/(避开|避免|不要撞|别撞|不要跟|别跟|不要和|别和|不要与|避免和|避免与)/.test(c)&&dhYTeLaYTe(c.slice(c.search(/(避开|避免|不要撞|别撞|不要跟|别跟|不要和|别和|不要与|避免和|避免与)/),c.search(/(避开|避免|不要撞|别撞|不要跟|别跟|不要和|别和|不要与|避免和|避免与)/)+48)))return "avoid";
 var _zhuang=c.search(/(撞上|撞|冲突|衝突)/);
 if(_zhuang>=0&&dhYTeOtherEvent(c)){var _medIdx=dhYTeMedRe().exec(dhYTeStripBusiness(c));if(_medIdx&&_medIdx.index>_zhuang)return "avoid";}
 /*phu dinh truc tiep truoc viec y te: khong/chang/chua + (di/lam) + med; zh bu/mei/bushi + med; en not/no + med - "khong biet chon ngay mo" khong dinh*/
 if(/(không|chẳng|không phải|không còn|hết)\s+(phải\s+)?(đi\s+|làm\s+|bị\s+)?(phẫu thuật|tiểu phẫu|khám|điều trị|mổ|sinh con|nhập viện|nhổ răng|niềng răng|tiêm|cắt u|cắt amidan|tán sỏi|stent|chọc hút|truyền máu|phá thai|lọc máu|đặt vòng|triệt sản|ghép|chạy thận|chuyển phôi|xét nghiệm|siêu âm|implant|thay khớp|hút thai|đình chỉ thai|máy tạo nhịp|thông tim|trồng răng|filler|sinh thiết|chọc ối|truyền dịch|đổi thuốc|nha sĩ|tầm soát|mri|đau ngực|chảy máu|khó thở|ngất|co giật)/i.test(c))return "neg";
 if(/(khong|chang|khong phai|khong con|het)\s+(phai\s+)?(di\s+|lam\s+|bi\s+)?(phau thuat|tieu phau|kham|dieu tri|mo\b|sinh con|nhap vien|nho rang|nieng rang|tiem|cat u|cat amidan|tan soi|stent|choc hut|truyen mau|pha thai|loc mau|dat vong|triet san|ghep|chay than|chuyen phoi|xet nghiem|sieu am|implant|thay khop|hut thai|dinh chi thai|may tao nhip|thong tim|trong rang|filler|sinh thiet|choc oi|truyen dich|doi thuoc|nha si|tam soat|mri|dau nguc|chay mau|kho tho|ngat|co giat)/.test(f))return "neg";
 if(/(不做|没做|不打算|没打算|不是|并非|不用|不要|别|不|没|沒有|没有)\s*(做|去|打算)?\s*(手术|手術|看病|就医|就醫|治疗|治療|体检|體檢|住院|分娩|产检|產檢|透析|拔牙|剖腹产|剖腹產|移植|打针|打針|注射|疫苗|种植牙|種植牙|切扁桃体|碎石|支架|输血|人工流产|上环|结扎|急诊|关节置换|吸宫|终止妊娠|起搏器|心导管|玻尿酸|活检|羊水穿刺|输液|换药|牙医|筛查|核磁共振|胸痛|出血|呼吸困难|晕倒|抽搐)/.test(c))return "neg";
 if(/\b(not|no|never|won't|will not|don't|do not|isn't|aren't|is not|are not)\s+(having\s+|getting\s+|going\s+for\s+)?(surgery|an operation|the operation|treatment|a check-?up|dialysis|ivf|vaccination|an injection|braces|an implant|a transplant|a tonsillectomy|lithotripsy|a stent|a transfusion|an abortion|an iud|a vasectomy|a joint replacement|a knee replacement|a pacemaker|a biopsy|amniocentesis|an mri|a screening|the dentist|chest pain|bleeding|a seizure)\b/i.test(c))return "neg";
 var _sC6=dhYTeStripBusiness(c),_med06=dhYTeMedRe().exec(_sC6);
 if(_med06){var _pre6=_sC6.slice(Math.max(0,_med06.index-32),_med06.index),_preF6=dhYTeFold(_pre6);
  if(/(không|chẳng|không phải|không còn|hết|đừng)\s+(phải\s+|đi\s+|làm\s+|bị\s+|có\s+|đang\s+)?$/i.test(_pre6))return "neg";/*yteChecker6: phu dinh sat tu y te moi*/
  if(/(khong|chang|khong phai|khong con|het|dung)\s+(phai\s+|di\s+|lam\s+|bi\s+|co\s+|dang\s+)?$/.test(_preF6))return "neg";
  if(/\b(not|no|never|n't|without)\s+(having\s+|getting\s+|going\s+for\s+|a\s+|an\s+|the\s+|my\s+)?$/i.test(_pre6))return "neg";
  if(/(不|没|沒有|没有|不是|并非|不用|不要|别|別)\s*(做|去|打算|要)?\s*$/.test(_pre6))return "neg";}
 var med=dhYTeMedRe().exec(dhYTeStripBusiness(c));
 var after=med?c.slice(med.index+med[0].length,med.index+med[0].length+22):"";
 if(med&&/^\s*(xong|rồi|đã xong|tháng trước|năm trước|tuần trước|hôm qua|finished|done|already|last week|last month|last year|已经|已|做完了|做完|完成了|完成|结束|术后|上周|上个月|上個月|去年)/i.test(after))return "past";
 if(!dhYTeHoiChonRo(c)&&/(xong|tháng trước|năm trước|năm ngoái|tuần trước|hôm qua|hồi|after|finished|already|last year|last month|last week|yesterday|术后|做完|已经|上周|上个月|上個月|去年|昨天)/i.test(c)&&!/(sắp|sẽ|cần|phải|định|muốn|chuẩn bị|upcoming|will|need|准备|要做|sap|se|can|phai|dinh|muon|chuan bi)/i.test(c)&&!/(sap|se|can|phai|dinh|muon|chuan bi)/.test(f))return "past";/*yteChecker6*/
 if(!dhYTeHoiChonRo(c)&&/(tuan truoc|thang truoc|nam ngoai|hom qua)/.test(f)&&!/(sap|se|can|phai|dinh|muon|chuan bi)/.test(f))return "past";
 return null;}
function dhYTeOtherEvent(c){return /khai trương|khai nghiệp|mở\s+(quán|cửa hàng|tiệm|hàng|chi nhánh|cơ sở)|cưới|kết hôn|động thổ|nhập trạch|chuyển nhà|dọn nhà|nhập học|ký\s+(hợp đồng|cọc)|\b(opening|wedding|launch|grand opening)\b|\bopen(ing)?\s+(my|the|our|a)\s+(shop|store|business|restaurant|cafe)\b|开业|開業|开张|開張|结婚|結婚|搬家|动土|動土|签约|簽約/i.test(c)||/khai truong|khai nghiep|mo\s+(quan|cua hang|tiem|hang|chi nhanh|co so)|\bcuoi\b|ket hon|dong tho|nhap trach|chuyen nha|don nha|nhap hoc|ky\s+(hop dong|coc)/.test(dhYTeFold(c));}
function dhYTeChonViecYTe(s){
 var clauses=String(s).split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});
 var info=clauses.map(function(c){var med=dhYTeLaYTe(c),gov=med?dhYTeMedGoverned(c):null;
  return {med:med&&!gov,other:dhYTeOtherEvent(c),choose:dhYTeLaChonNgay(c)};});
 var chosenMed=false,chosenOther=false,anyChoose=false;
 info.forEach(function(cl,i){
  if(!cl.choose)return;anyChoose=true;
  if(cl.med||cl.other){if(cl.med)chosenMed=true;if(cl.other)chosenOther=true;return;}
  for(var j=i-1;j>=0;j--){if(info[j].med||info[j].other){if(info[j].med)chosenMed=true;if(info[j].other)chosenOther=true;return;}}
  for(var k=i+1;k<info.length;k++){if(info[k].med||info[k].other){if(info[k].med)chosenMed=true;if(info[k].other)chosenOther=true;return;}}
 });
 if(!anyChoose){var _hasMed=info.some(function(cl){return cl.med;}),_hasOther=info.some(function(cl){return cl.other;});return _hasMed&&!_hasOther;}/*yteChecker6*//*yteChecker3_2226: cau hoi ngay vat qua dau phay, viec khac ro + y te da xong/tranh thi khong chan oan*/
 if(chosenMed)return true;
 if(chosenOther)return false;
 return false;}/*yteChecker6: khong co viec y te chua phu dinh thi khong chan oan*/
function dhYTeCapCuu(t){
 /*yteChecker6_2330: dot quy/ngo doc/ran can/dien giat/duoi nuoc/thai ra mau/sot cung co/dau bung cung + cu; phu dinh/da qua/gia dinh theo tung trieu chung, trieu chung khac con thi van cap cuu*/
 var s=dhYTeStripBusiness(String(t||""));
 var clauses=s.split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});
 var sym=/(đau ngực|chảy máu|khó thở|ngất(?: xỉu)?|co giật|đột quỵ|tai biến mạch máu não|ngộ độc|rắn(?: độc)? cắn|điện giật|đuối nước|ngạt nước|(?:mang thai|thai)[^,;.!?，。；]{0,16}(?:ra máu|chảy máu)|(?:ra máu|chảy máu)[^,;.!?，。；]{0,16}(?:mang thai|thai)|sốt[^,;.!?，。；]{0,14}cứng cổ|cứng cổ[^,;.!?，。；]{0,14}sốt|đau bụng[^,;.!?，。；]{0,12}cứng|bụng cứng|đi cấp cứu|vào cấp cứu|khoa cấp cứu|đi viện\s*er\b|vào\s*er\b|\ber\b|chest pain|bleeding|h[ae]morrhage|shortness of breath|difficulty breathing|can'?t breathe|cannot breathe|unable to breathe|faint(?:ed|ing)?|passed out|unconscious|seizure|convulsion\w*|(?:had|having|has|suffered|a|the|my) (?:mini )?stroke|stroke (?:symptoms|signs|attack)|poison(?:ed|ing)?|snake bite|bitten by (?:a )?snake|electric shock|electrocut\w*|drowning|drowned|pregnan\w*[^,.!?]{0,20}bleeding|bleeding[^,.!?]{0,20}pregnan\w*|fever[^,.!?]{0,20}stiff neck|stiff neck[^,.!?]{0,20}fever|rigid abdomen|abdominal rigidity|emergency room|emergency department|go to (?:the )?er\b|胸痛|大出血|出血|流血|呼吸困难|呼吸困難|喘不过气|晕倒|暈倒|昏迷|失去意识|抽搐|痉挛|痙攣|中风|中風|脑卒中|腦卒中|中毒|蛇咬|被蛇咬|触电|觸電|电击|電擊|溺水|怀孕出血|懷孕出血|孕期出血|孕妇出血|发烧[^，。；]{0,10}(?:脖子僵硬|颈部僵硬)|(?:脖子僵硬|颈部僵硬)[^，。；]{0,10}发烧|肚子硬|腹部僵硬|去急诊|去急救|急诊室)/gi;
 var symFold=/(dau nguc|chay mau|kho tho|\bngat\b|co giat|dot quy|tai bien mach mau nao|ngo doc|ran(?: doc)? can|dien giat|duoi nuoc|ngat nuoc|(?:mang thai|thai)[^,;.!?]{0,16}(?:ra mau|chay mau)|(?:ra mau|chay mau)[^,;.!?]{0,16}(?:mang thai|thai)|sot[^,;.!?]{0,14}cung co|cung co[^,;.!?]{0,14}sot|dau bung[^,;.!?]{0,12}cung|bung cung|di cap cuu|vao cap cuu|khoa cap cuu|di vien\s*er\b)/gi;
 return clauses.some(function(c){
  var f=dhYTeFold(c),matches=[],m;
  sym.lastIndex=0;while((m=sym.exec(c))!==null){matches.push({at:m.index,end:m.index+m[0].length});if(!m[0])sym.lastIndex++;}
  symFold.lastIndex=0;while((m=symFold.exec(f))!==null){if(!matches.some(function(x){return x.at===m.index;}))matches.push({at:m.index,end:m.index+m[0].length});if(!m[0])symFold.lastIndex++;}
  if(!matches.length)return false;
  matches.sort(function(a,b){return a.at-b.at;});
  var past=/(năm ngoái|năm trước|tháng trước|tuần trước|hôm qua|hồi|đã hết|hết rồi|xong rồi|last year|last month|last week|yesterday|used to|去年|上个月|上個月|上周|昨天|已经好了|好了)/i.test(c)||/(nam ngoai|nam truoc|thang truoc|tuan truoc|hom qua|da het|het roi|xong roi)/.test(f);
  var now=/(đang|bây giờ|hôm nay|lúc này|vừa|mới|now|today|just|正在|现在|今天|刚刚|剛剛)/i.test(c)||/(dang|bay gio|hom nay|luc nay|vua|moi)/.test(f)||/(^|\s)nay(\s|,|$)/.test(f);
  return matches.some(function(mm,idx){
   var start=Math.max(0,mm.at-34);
   if(idx>0)start=Math.max(start,matches[idx-1].end);
   var pre=c.slice(start,mm.at),preF=f.slice(start,mm.at);
   if(/(không(?!\s+biết)|chẳng|chưa(?!\s+(bao giờ|từng))|không còn|hết|nếu|tránh|né|đừng để|\bno\b(?!\s+idea)|\bnot\b(?!\s+sure)|never|without|\bif\b|avoid|不|没|没有|如果|假如|避开|避免)/i.test(pre))return false;
   if(/(khong(?!\s+biet)|chang|chua(?!\s+(bao gio|tung))|khong con|het|neu|tranh|ne|dung de)/.test(preF))return false;
   var post=c.slice(mm.end,mm.end+18),postF=f.slice(mm.end,mm.end+18);
   if(/(không còn|hết rồi|đã hết|no longer|好了|没事了)/i.test(post)||/(khong con|het roi|da het)/.test(postF))return false;
   if(/(khai trương|khai nghiệp|khánh thành|opening|launch|开业|开张|開業)/i.test(c)&&!/(đau ngực|khó thở|co giật|đột quỵ|chest pain|seizure|stroke|胸痛|抽搐|中风)/i.test(c))return false;
   if(past&&!now)return false;
   return true;});
 });}
function dhYTeFormChan(viec,ke,lang){
 /*yteChecker3_2226: form xem-ngay/lich-am dung ham chinh; o tranh khong truyen vao day nen khong chan oan; viec ghi ro la y te thi chan, ke chi ke y te chua xong/tranh thi khong*/
 var ev=String(viec||""),story=String(ke||"");
 if(ev&&dhYTeCapCuu(ev))return true;/*yteChecker5_2313*/
 if(ev&&dhYTeLaYTe(ev)&&!dhYTeMedGoverned(ev))return true;
 if(story&&dhYTeCanhBaoAB(story,lang))return true;/*yteChecker6: cong khach AB*/
 if(story&&dhYTeLaYTe(story)){
  var clauses=story.split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});
  var medUngov=clauses.some(function(c){return dhYTeLaYTe(c)&&!dhYTeMedGoverned(c);});
  var hasOther=clauses.some(function(c){return dhYTeOtherEvent(c);});
  if(medUngov&&!hasOther)return true;
 }
 return false;}
function dhYTeCatDeXuat(t,lang){
 /*yteChecker6_2330: cat moi cau de xuat ngay/thoi diem sau canh bao (thu/mung/ngay mai/A B/en/zh/HTML), giu canh bao + viec lam tiep an toan + cau hoi*/
 var s=String(t||"");if(!dhYTeDaCoCanhBao(s))return s;
 var warnRe=/không chọn ngày (hay lúc |khám|theo lịch âm)|does not choose a (date|day) for (examination|a medical)|不替医疗机构|不用农历为你选/;
 function laDeXuat(sent){
  if(/(đừng|không nên|không chờ|do not|don't|dont|不要|别等|不要等)/i.test(sent))return false;
  var time=/(thứ\s+(hai|ba|tư|năm|sáu|bảy)|chủ nhật|\bT[2-7]\b|\bCN\b|mùng\s+(\d{1,2}|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)|ngày\s+(mai|mốt|kia)|hôm\s+(nay|mai)|sáng\s+(mai|nay)|chiều\s+(mai|nay)|tối\s+(nay|mai)|tuần\s+(sau|tới)|tháng\s+(sau|tới)|buổi\s+(sáng|chiều|tối)|thu\s+(hai|ba|tu|nam|sau|bay)|chu nhat|mung\s+(\d{1,2}|mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi)|ngay\s+(mai|mot|kia)|hom\s+(nay|mai)|tuan\s+(sau|toi)|thang\s+(sau|toi)|buoi\s+(sang|chieu|toi)|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\b(mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun)(?![a-z])\.?|tomorrow|today|tonight|next week|next month|morning|afternoon|evening|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|下周|下週|下个月|上午|下午|晚上|\d{1,2}\s*\/\s*\d{1,2})/i.test(sent);
  var safe=/(ưu tiên|nghiêng|uu tien|nghieng|prioriti[sz]e|lean|优先|倾向)[^.!?。！？]{0,40}(cơ sở y tế|lịch của bác sĩ|bác sĩ đang theo|medical facility|doctor'?s schedule|医疗机构|医生)/i.test(sent);
  if(safe&&!time)return false;
  if(/(thầy chốt|chốt\s*(là|:|đường|ngày|hôm)|chọn đường\s*[ab]\b|đi đường\s*[ab]\b|đường\s*[ab]\s+(tốt hơn|hơn|trước)|phương án\s*[ab]\s+(tốt hơn|hơn)|quyết định\s+(là|chọn)|thuận nhất|thuận hơn|nghiêng về|thầy nghiêng|ưu tiên|thuan nhat|thuan hon|nghieng ve|uu tien|teacher settles|settles it|choose\s+(path|option)\s*[ab]\b|go with\s+(path|option)\s*[ab]\b|lean(?:s|ing)? toward|most favou?rable|prioriti[sz]e|老师定下|定下|选\s*[ab]\s*方案|方案\s*[ab]\s*更好|决定选|更倾向|倾向于|优先|最顺|更顺)/i.test(sent))return true;
  var coNgay=false;try{coNgay=dhNgayToken2129(sent,lang).length>0;}catch(e){}
  var prop=/(ngày đẹp|ngày tốt|ngày hợp|hợp|thuận|nghiêng|ưu tiên|tốt|đẹp|hơn|nhất|nên|hãy|cứ|chọn|gợi ý|đề xuất|hôm đó|vào\s+(thứ|ngày|mùng|sáng|chiều)|đi\s+(khám|mổ|viện)|khám\s+vào|mổ\s+vào|thuan|nghieng|uu tien|tot|dep|hon|nhat|nen|hay|chon|goi y|de xuat|\bgood\b|\bbest\b|\bbetter\b|\blucky\b|\bfavou?rable\b|should|choose|recommend|suggest|go on|have surgery|好日子|吉日|吉利|合适|更好|最好|最顺|更顺|建议|选|那天|去看病|去医院)/i.test(sent);
  if((time||coNgay)&&prop)return true;
  if(/(đường|phương án|option|path|方案)\s*[ab]\b/i.test(sent)&&/(hơn|tốt|chọn|better|best|choose|更好|最好|选)/i.test(sent))return true;
  return false;
 }
 var warn=s.search(warnRe);if(warn<0)return s;
 var _inline=/[,;:]\s*(?:(?:thầy chốt|chốt là|chọn đường\s*[ab]\b|thầy nghiêng về|nghiêng về|ưu tiên|thuận nhất|con nên|nên\s+(?:mổ|khám|đi)|hãy|cứ chọn|teacher settles|lean(?:s|ing)? toward|prioriti[sz]e|老师定下|更倾向|优先)|(?:thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|mùng\s+\d{1,2}|ngày\s+mai|đường\s*[ab]\b|phương án\s*[ab]\b|monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|周[一二三四五六日天]|明天|下周)[^.!?。！？\n]{0,36}?(?:hợp|thuận|tốt|đẹp|hơn|nhất|nên|chọn|better|best|good|更好|最好|吉利|合适))(?:(?!thầy hỏi|teacher asks|老师问)[^.!?。！？\n])*/i;
 var _im=_inline.exec(s.slice(warn));
 if(_im&&_im.index>0&&!/[.!?。！？\n]/.test(s.slice(warn,warn+_im.index))){s=s.slice(0,warn+_im.index)+s.slice(warn+_im.index+_im[0].length);warn=s.search(warnRe);}
 var pos=0;
 var out=s.split(/(\n\n+)/).map(function(par,pi){
  if(pi%2===1){pos+=par.length;return par;}
  var parStart=pos;pos+=par.length;
  if(/<p[^>]*>/.test(par))return par.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk,off){
   var txt=blk.replace(/<[^>]+>/g,"");
   if(parStart+off<=warn&&!warnRe.test(txt))return blk;
   if(warnRe.test(txt)){
    var kept=txt.split(/(?<=[。！？])\s*|(?<=[.!?])\s+/).filter(function(sent){return warnRe.test(sent)||!laDeXuat(sent);});
    var joined=kept.join(/[\u4e00-\u9fff]/.test(txt)?"":" ");
    return joined===txt?blk:"<p>"+joined.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";}
   return laDeXuat(txt)?"":blk;});
  var spos=0;
  return par.split(/(?<=[。！？])\s*|(?<=[.!?])\s+/).filter(function(sent){
   var at=parStart+spos;spos+=sent.length+1;
   return at<=warn||warnRe.test(sent)||!laDeXuat(sent);}).join(/[\u4e00-\u9fff]/.test(par)?"":" ");
 }).join("");
 return out;}
function dhYTeCanhBao(t,lang,force){var s=dhYTeStripBusiness(String(t||""));
 if(dhYTeCapCuu(s))return lang==="en"?"Go to emergency care now: call your local emergency number or go to the nearest emergency department (ER) right away; do not wait for a reading or a lucky day. The teacher does not choose a date for examination, treatment or surgery in place of the medical facility.\n\nIf someone is with you, ask them to go with you and bring your papers and current medicine. If you cannot get there yourself, call the emergency number for help.\n\nThe teacher asks you: have you called the emergency number, or is someone taking you to the emergency department now?":lang==="zh"?'请立即去急诊：现在就拨打当地急救电话，或去最近的急诊室（ER），不要等论断，也不要等好日子。老师不替医疗机构为你选就诊、治疗或手术的日期。\n\n若身边有人，请请他陪你去，并带上证件和正在服用的药。若你无法自行前往，请拨打急救电话求助。\n\n老师问你：你已经拨打急救电话，或有人正送你去急诊了吗？':'Con đi cấp cứu ngay nhé: gọi 115 hoặc tới khoa cấp cứu (ER) gần nhất ngay lúc này, đừng chờ luận hay chờ ngày đẹp. Thầy không chọn ngày hay lúc khám, điều trị, phẫu thuật thay cơ sở y tế con nhé.\n\nNếu có người bên cạnh, con nhờ người ấy đi cùng và mang theo giấy tờ, thuốc đang dùng. Nếu không tự đi được, con gọi 115 để được hỗ trợ đưa đi.\n\nThầy hỏi con: con đã gọi 115 hoặc có người đưa con tới khoa cấp cứu chưa?';/*yteChecker5_2313: cap cuu ER truoc moi luan/chon ngay*/
 if(!dhYTeLaYTe(s))return null;if(!force&&!dhYTeLaChonNgay(s))return null;
 if(!force&&!dhYTeChonViecYTe(s))return null;
 return lang==="en"?"The teacher does not choose a date for examination, treatment or surgery in place of the medical facility. Follow the facility schedule and your doctor's instructions; do not delay treatment to wait for a lucky day.\n\nNext: ask the facility how they schedule, confirm by message or appointment slip, arrange someone to go with you, and prepare your papers and current medicine as instructed.\n\nIf symptoms worsen, contact the facility at once; in an emergency, seek emergency care immediately and do not wait for the appointed day.\n\nThe teacher asks you: has the facility told you clearly how they schedule and what you must prepare before the appointment?":lang==="zh"?'老师不替医疗机构为你选就诊、治疗或手术的日期。请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。\n\n下一步：问清排期标准，用短信或预约单确认，安排陪同的人，并按医嘱准备证件和正在服用的药。\n\n若症状加重，请立即联系医疗机构；情况危急时请立即去急诊，不要等预约的日子。\n\n老师问你：医疗机构有没有说清排期标准，以及预约前你要准备什么？':'Thầy không chọn ngày hay lúc khám, điều trị, phẫu thuật thay cơ sở y tế con nhé. Ngày giờ việc này con theo lịch của cơ sở y tế và lời dặn của bác sĩ đang theo con, đừng chờ ngày đẹp mà lỡ lịch điều trị.\n\nViệc con làm tiếp: hỏi cơ sở y tế tiêu chí xếp lịch của họ, xác nhận lịch bằng tin nhắn hoặc giấy hẹn, sắp xếp người đi cùng và chuẩn bị giấy tờ, thuốc đang dùng theo lời dặn của bác sĩ.\n\nNếu con đau nhiều, khó thở, chảy máu hoặc thấy người nguy cấp, con đi cấp cứu ngay, đừng chờ tới ngày đã hẹn.\n\nThầy hỏi con: cơ sở y tế đã nói rõ tiêu chí xếp lịch và điều con phải chuẩn bị trước ngày hẹn chưa?';}
function dhYTeCanhBaoAB(t,lang){var w=dhYTeCanhBao(t,lang);if(w)return w;var s=dhYTeStripBusiness(String(t||""));if(dhYTeLaYTe(s)&&dhYTeChonViecYTe(s))return dhYTeCanhBao(t,lang,true);return null;}/*yteChecker4: may A/B goi dhYTeCanhBao, viec y te la viec duoc chot thi canh bao*/
try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeCapCuu=dhYTeCapCuu;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeLaChonNgay=dhYTeLaChonNgay;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe){}
/*ngayHanhDong2129: ngay khong co that (31/2, 29/2 nam thuong, 31/4, Feb 31, 2月31日) khong lot luan va khong tu cuon sang thang sau; ngay xem bao cao khong phai ngay hanh dong (khai truong/ky/cuoi/mo quan...) ba tieng - chi sua dung menh de gan ngay bao cao vao viec hanh dong, cau ke dung giu nguyen, phan so (1/2 von) khong phai ngay*/
function dhNgayToken2129(text,lang){
 var s=String(text||""),out=[],m;
 var MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12,january:1,february:2,march:3,april:4,june:6,july:7,august:8,september:9,october:10,november:11,december:12};
 function hopLe(d,mo,y){if(mo<1||mo>12||d<1)return false;var nhuan=y?((y%4===0&&y%100!==0)||y%400===0):true;var dm=[31,nhuan?29:28,31,30,31,30,31,31,30,31,30,31][mo-1];return d<=dm;}
 function them(raw,idx,d,mo,y,fmt){
  for(var i=0;i<out.length;i++){if(idx<out[i].index+out[i].raw.length&&out[i].index<idx+raw.length)return;}
  var pre=s.slice(Math.max(0,idx-28),idx),post=s.slice(idx+raw.length,idx+raw.length+18);
  var phanSo=/(tỉ lệ|tỷ lệ|ratio|比分|分数|góp|chia|nửa)\s*$/i.test(pre)||/^\s*(%|triệu|tỷ|vốn|tiền|người|phần|điểm|million|billion|points?\b)/i.test(post);
  var _preSeg=s.slice(Math.max(0,idx-40),idx).split(/[,;.!?\n，。；！？]/).pop(),_postSeg=s.slice(idx+raw.length,idx+raw.length+40).split(/[,;.!?\n，。；！？]/)[0];
  var daChiRo=/(không có|không tồn tại|chẳng có|không hợp lệ|sai ngày|khong co|khong ton tai|chang co|khong hop le|sai ngay|invalid|does not exist|not a real date|不存在|没有这一天|不是真实日期)\s*(trên lịch|tren lich|ngày|ngay|tháng|thang)?\s*$/i.test(_preSeg)||/^\s*(không có trên lịch|không tồn tại|không hợp lệ|sai ngày|khong co tren lich|khong ton tai|khong hop le|sai ngay|invalid|does not exist|not a real date|不存在|没有这一天|不是真实日期)/i.test(_postSeg);/*yteClauseRole2202: 31/2 gan 'nha khong co nguoi' khong phai da chi ro ngay sai*/
  var am=/(âm lịch|lịch âm|ngày âm|tháng âm|lunar|农历|農曆|阴历|陰曆)/i.test(_preSeg+" "+_postSeg);/*yteChecker6: ngay am 30/2 hop le, 31 am van sai*/
  out.push({raw:raw,index:idx,d:d,m:mo,y:y||null,fmt:fmt,phanSo:phanSo,daChiRo:daChiRo,am:am,
   valid:am?(d>=1&&d<=30&&mo>=1&&mo<=12):(hopLe(d,mo,y)||(lang==="en"&&fmt==="slash"&&hopLe(mo,d,y)))});
 }
 var re;
 re=/\b(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4})\b/g;while((m=re.exec(s))!==null)them(m[0],m.index,+m[1],+m[2],+m[3],"slash");
 re=/\b(\d{4})\s*[.\/-]\s*(\d{1,2})\s*[.\/-]\s*(\d{1,2})\b/g;while((m=re.exec(s))!==null)them(m[0],m.index,+m[3],+m[2],+m[1],"iso");
 re=/(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*[日号號]|(\d{1,2})\s*月\s*(\d{1,2})\s*[日号號]/g;/*yteChecker6: 2yue31hao*/while((m=re.exec(s))!==null){if(m[1])them(m[0],m.index,+m[3],+m[2],+m[1],"zh");else them(m[0],m.index,+m[5],+m[4],null,"zh");}
 re=/\b(\d{1,2})\s+(?:tháng|thang)\s+(\d{1,2})(?:\s+(?:năm|nam)\s+(\d{4}))?\b/gi;while((m=re.exec(s))!==null)them(m[0],m.index,+m[1],+m[2],m[3]?+m[3]:null,"vi");
 var THANGCHU={"một":1,"mot":1,"hai":2,"ba":3,"bốn":4,"bon":4,"tư":4,"tu":4,"năm":5,"sáu":6,"sau":6,"bảy":7,"bay":7,"tám":8,"tam":8,"chín":9,"chin":9,"mười":10,"muoi":10,"mười một":11,"muoi mot":11,"mười hai":12,"muoi hai":12};
 re=/\b(\d{1,2})\s+(?:tháng|thang)\s+(mười một|mười hai|mười|một|hai|ba|bốn|tư|năm|sáu|bảy|tám|chín|muoi mot|muoi hai|muoi|mot|bon|tu|sau|bay|tam|chin)(?:\s+(?:năm|nam)\s+(\d{4}))?\b/gi;while((m=re.exec(s))!==null)them(m[0],m.index,+m[1],THANGCHU[m[2].toLowerCase()],m[3]?+m[3]:null,"vi");
 re=/\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?\b/gi;while((m=re.exec(s))!==null)them(m[0],m.index,+m[2],MON[m[1].toLowerCase()],m[3]?+m[3]:null,"en");
 re=/\b(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?(?:,?\s+(\d{4}))?\b/gi;while((m=re.exec(s))!==null)them(m[0],m.index,+m[1],MON[m[2].toLowerCase()],m[3]?+m[3]:null,"en");
 re=/\b(\d{1,2})\s*\/\s*(\d{1,2})\b(?!\s*\/)/g;while((m=re.exec(s))!==null)them(m[0],m.index,+m[1],+m[2],null,"slash");

 re=/(?:tháng|thang)\s*(\d{1,2})\s*(?:ngày|ngay)\s*(\d{1,2})(?:\s*(?:năm|nam)\s*(\d{4}))?/gi;while((m=re.exec(s))!==null)them(m[0],m.index,+m[2],+m[1],m[3]?+m[3]:null,"vi");/*yteChecker4: thang2 ngay31*/
 var NGAYCHU4={"một":1,"mot":1,"hai":2,"ba":3,"bốn":4,"bon":4,"năm":5,"nam":5,"sáu":6,"sau":6,"bảy":7,"bay":7,"tám":8,"tam":8,"chín":9,"chin":9,"mười":10,"muoi":10,"mười một":11,"muoi mot":11,"mười hai":12,"muoi hai":12,"mười ba":13,"muoi ba":13,"mười bốn":14,"muoi bon":14,"mười lăm":15,"muoi lam":15,"mười sáu":16,"muoi sau":16,"mười bảy":17,"muoi bay":17,"mười tám":18,"muoi tam":18,"mười chín":19,"muoi chin":19,"hai mươi":20,"hai muoi":20,"hai mươi mốt":21,"hai muoi mot":21,"hai mươi hai":22,"hai muoi hai":22,"hai mươi ba":23,"hai muoi ba":23,"hai mươi bốn":24,"hai muoi bon":24,"hai mươi lăm":25,"hai muoi lam":25,"hai mươi sáu":26,"hai muoi sau":26,"hai mươi bảy":27,"hai muoi bay":27,"hai mươi tám":28,"hai muoi tam":28,"hai mươi chín":29,"hai muoi chin":29,"ba mươi":30,"ba muoi":30,"ba mươi mốt":31,"ba muoi mot":31};
 var _dayAlt4="ba mươi mốt|ba muoi mot|ba mươi|ba muoi|hai mươi mốt|hai muoi mot|hai mươi hai|hai muoi hai|hai mươi ba|hai muoi ba|hai mươi bốn|hai muoi bon|hai mươi lăm|hai muoi lam|hai mươi sáu|hai muoi sau|hai mươi bảy|hai muoi bay|hai mươi tám|hai muoi tam|hai mươi chín|hai muoi chin|hai mươi|hai muoi|mười một|muoi mot|mười hai|muoi hai|mười ba|muoi ba|mười bốn|muoi bon|mười lăm|muoi lam|mười sáu|muoi sau|mười bảy|muoi bay|mười tám|muoi tam|mười chín|muoi chin|mười|muoi|một|mot|hai|ba|bốn|bon|năm|nam|sáu|sau|bảy|bay|tám|tam|chín|chin";
 var _monAlt4="mười một|muoi mot|mười hai|muoi hai|mười|muoi|một|mot|hai|ba|bốn|bon|tư|tu|năm|nam|sáu|sau|bảy|bay|tám|tam|chín|chin|\\d{1,2}";
 function _monChu4(x){return /^\\d+$/.test(x)?+x:THANGCHU[x.toLowerCase()];}
 re=new RegExp("(?:ngày|ngay)\\\s+("+_dayAlt4+")\\\s+(?:tháng|thang)\\\s+("+_monAlt4+")(?:\\\s+(?:năm|nam)\\\s+(\\\d{4}))?","gi");while((m=re.exec(s))!==null)them(m[0],m.index,NGAYCHU4[m[1].toLowerCase()],_monChu4(m[2]),m[3]?+m[3]:null,"vi");/*yteChecker4: ngay ba muoi mot thang hai*/
 re=new RegExp("(ba mươi mốt|ba muoi mot|ba mươi|ba muoi|hai mươi mốt|hai muoi mot|hai mươi hai|hai muoi hai|hai mươi ba|hai muoi ba|hai mươi bốn|hai muoi bon|hai mươi lăm|hai muoi lam|hai mươi sáu|hai muoi sau|hai mươi bảy|hai muoi bay|hai mươi tám|hai muoi tam|hai mươi chín|hai muoi chin|hai mươi|hai muoi)\\\s+(?:tháng|thang)\\\s+("+_monAlt4+")(?:\\\s+(?:năm|nam)\\\s+(\\\d{4}))?","gi");while((m=re.exec(s))!==null)them(m[0],m.index,NGAYCHU4[m[1].toLowerCase()],_monChu4(m[2]),m[3]?+m[3]:null,"vi");/*yteChecker4: ba muoi mot thang hai khong co chu ngay*/
 re=new RegExp("(?:tháng|thang)\\\s+("+_monAlt4+")\\\s+(?:ngày|ngay)\\\s+("+_dayAlt4+")(?:\\\s+(?:năm|nam)\\\s+(\\\d{4}))?","gi");while((m=re.exec(s))!==null)them(m[0],m.index,NGAYCHU4[m[2].toLowerCase()],_monChu4(m[1]),m[3]?+m[3]:null,"vi");/*yteChecker4: thang hai ngay ba muoi mot*/
 var _zhD4={"一":1,"二":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9};
 function _zhNum4(x){if(x==="十")return 10;if(x==="廿")return 20;if(x.length===1)return _zhD4[x]||0;if(x[0]==="十")return 10+(_zhD4[x[1]]||0);if(x[0]==="廿")return 20+(_zhD4[x[1]]||0);if(x[1]==="十")return (_zhD4[x[0]]||0)*10+(_zhD4[x[2]]||0);return 0;}
 re=/([一二三四五六七八九十廿]{1,3})月([一二三四五六七八九十廿]{1,4})[日号號]/g;while((m=re.exec(s))!==null){var _zm4=_zhNum4(m[1]),_zd4=_zhNum4(m[2]);if(_zm4>=1&&_zm4<=12&&_zd4>=1&&_zd4<=31)them(m[0],m.index,_zd4,_zm4,null,"zh");}/*yteChecker4: er yue san shi yi ri*/
 out.sort(function(a,b){return a.index-b.index;});
 return out;
}
function dhMarker2129(s){
 var defs=[
  ["report",/(?:xem|nhận|đọc|coi|lấy|có|đợi|chờ)\s+(?:báo cáo|kết quả|phiếu kết quả|tờ kết quả|bản kết quả)|phiếu xét nghiệm|phiếu khám|tờ xét nghiệm|phiếu kết quả|tờ kết quả|bản kết quả|báo cáo|kết quả|(?:xem|nhan|doc|coi|lay|co|doi|cho)\s+(?:bao cao|ket qua|phieu ket qua)|phieu xet nghiem|phieu kham|to xet nghiem|bao cao|ket qua|(?:saw|read|received|reviewed|checked|got|get)\s+(?:the\s+|my\s+)?(?:report|results?)|\blab report\b|\blab slip\b|\btest report\b|\breport\b|\bresults?\b|(?:看了|查看|收到|读了|拿到|拿了)(?:报告|结果)|检验报告|檢查報告|检查报告|化验报告|化驗報告|报告|报表|结果|化验单|化驗單/gi],
  ["action",/khai trương|khai nghiệp|mở\s+(?:quán|cửa hàng|tiệm|hàng|chi nhánh)|bắt đầu|đi làm|ký\s+(?:hợp đồng|cọc|kết)|cưới|kết hôn|động thổ|nhập trạch|chuyển nhà|dọn nhà|nhập học|sinh con|đi đẻ|phẫu thuật|tiểu phẫu|khám thai|gặp bác sĩ|cắt u|cắt bướu|cắt amidan|tán sỏi|stent|chọc hút|truyền máu|phá thai|thụ tinh (?:trong )?ống nghiệm|lọc máu|đặt vòng|triệt sản|cấp cứu|thay khớp|hút thai|đình chỉ thai(?: nghén)?|máy tạo nhịp|thông tim|trồng răng|cấy răng|filler|sinh thiết|chọc ối|truyền dịch|đổi thuốc|nha sĩ|tầm soát|cộng hưởng từ|thuốc(?!\s+(?:lá|trừ sâu|diệt cỏ|diệt chuột|pháo))|chụp\s*ct|ct\s*scan|chụp\s*x[-\s]?quang|x[-\s]?quang|xquang|cắt chỉ|gây mê|gây tê|kích sinh|kích trứng|kích thích buồng trứng|kích thích chuyển dạ|giục sinh|bơm tinh trùng|thụ tinh nhân tạo|lấy trứng|chọc hút trứng|trữ trứng|ruột thừa|túi mật|sỏi mật|thoát vị|van tim|thay van|nong mạch|nong động mạch|bịnh viện|bịnh|bác sỹ|bác sĩ|khám(?!\s*(?:phá|xét))|đột quỵ|tai biến mạch máu não|ngộ độc|rắn(?: độc)? cắn|điện giật|đuối nước|ngạt nước|sốt[^,;.!?]{0,14}cứng cổ|cứng cổ[^,;.!?]{0,14}sốt|đau bụng[^,;.!?]{0,12}cứng|bụng cứng|đau ngực|chảy máu|khó thở|ngất(?: xỉu)?|co giật|đi viện|ghép (?:thận|gan|tim|phổi|da|xương|tủy|giác mạc|tạng)|tiêm phòng|tiêm vắc|tiêm chủng|niềng răng|nhổ răng|chuyển phôi|chạy thận|xét nghiệm|siêu âm|mổ|hành động|diễn ra|khai truong|khai nghiep|mo\s+(?:quan|cua hang|tiem|hang|chi nhanh)|bat dau|di lam|ky\s+(?:hop dong|coc|ket)|\bcuoi\b|ket hon|dong tho|nhap trach|chuyen nha|don nha|nhap hoc|phau thuat|tieu phau|kham thai|gap bac si|cat u|thay khop|hut thai|dinh chi thai|may tao nhip|thong tim|trong rang|filler|sinh thiet|choc oi|truyen dich|doi thuoc|nha si|tam soat|mri|thuoc(?!\s+(?:la|tru sau|diet|phao))|chup\s*ct|ct\s*scan|chup\s*x[-\s]?quang|x[-\s]?quang|xquang|cat chi|gay me|gay te|kich sinh|kich trung|kich thich buong trung|kich thich chuyen da|giuc sinh|bom tinh trung|thu tinh nhan tao|lay trung|choc hut trung|tru trung|ruot thua|tui mat|soi mat|thoat vi|van tim|thay van|nong mach|nong dong mach|binh vien|bac sy|bac si|kham(?!\s*(?:pha|xet))|dot quy|tai bien mach mau nao|ngo doc|ran(?: doc)? can|dien giat|duoi nuoc|ngat nuoc|sot[^,;.!?]{0,14}cung co|cung co[^,;.!?]{0,14}sot|dau bung[^,;.!?]{0,12}cung|bung cung|ghep (?:than|gan|tim|phoi|da|xuong|tuy|giac mac|tang)|tiem phong|tiem vac|tiem chung|nieng rang|nho rang|chuyen phoi|chay than|xet nghiem|sieu am|\bmo\b|\bopening\b|\bopen(?:s|ing)?\s+(?:on|the|a|my|our)\b|\blaunch(?:es|ing)?\b|\bstart(?:s|ing)?\b|\bsign(?:s|ing)?\b|\bwedding\b|\bgive birth\b|\bchildbirth\b|\bmov(?:e|es|ing)\s+(?:house|home|in|on)\b|\bsurgery\b|\boperation\b|\bdialysis\b|\bivf\b|\bultrasound\b|\bprenatal\b|\btransplant\b|\bvaccin\w*\b|\binjection\b|\bbraces\b|\bimplant\b|embryo transfer|tooth extraction|tumou?r removal|tonsillectomy|remove (?:my |the )?tonsils|lithotripsy|stent(?: placement)?|needle aspiration|aspiration|blood transfusion|transfusion|abortion|terminate (?:the )?pregnancy|h[ae]modialysis|iud|intrauterine device|sterili[sz]ation|vasectomy|tubal ligation|emergency room|emergency care|joint replacement|knee replacement|hip replacement|suction abortion|vacuum aspiration|pacemaker|cardiac catheter\w*|heart catheter\w*|coronary angiograph\w*|dermal filler|filler injection|biopsy|amniocentesis|iv infusion|intravenous infusion|iv drip|change (?:my |the )?medication|switch (?:my |the )?medication|medication change|dentist|dental appointment|screening|mri|magnetic resonance imaging|ct scan|cat scan|x-?ray|stitch(?:es)? removal|remove (?:the )?stitch(?:es)?|an(?:ae|e)sthesia|an[ae]sthetic|induce labou?r|labou?r induction|ovarian stimulation|ovulation induction|insemination|intrauterine insemination|iui|egg retrieval|oocyte retrieval|appendectomy|appendicitis|appendix|gallbladder|cholecystectomy|hernia|heart valve|valve replacement|angioplasty|(?:take|taking|start|stop|change|switch|prescribed|my|the) (?:my |the )?medication|(?:take|taking|start|stop|change|switch) (?:my |the )?medicine|prescription|see (?:a|the|my) doctor|meet (?:a|the|my) doctor|visit (?:a|the|my) doctor|(?:had|having|has|suffered|a|the|my) (?:mini )?stroke|stroke (?:symptoms|signs|attack)|poison(?:ed|ing)?|snake bite|bitten by (?:a )?snake|electric shock|electrocut\w*|drowning|drowned|fever[^,.!?]{0,20}stiff neck|stiff neck[^,.!?]{0,20}fever|rigid abdomen|abdominal rigidity|chest pain|bleeding|h[ae]morrhage|shortness of breath|difficulty breathing|can\'?t breathe|faint(?:ed|ing)?|passed out|unconscious|seizure|convulsion\w*|emergency department|doctor visit|action date|event date|\bbegin(?:s|ning)?\b|开业|开张|开店|开始|签约|结婚|搬家|动土|生孩子|分娩|手术|小手术|产检|见医生|看医生|切除肿瘤|切扁桃体|扁桃体切除|碎石|支架|穿刺抽吸|抽吸|穿刺|输血|人工流产|堕胎|打胎|血液透析|血透|上环|放环|宫内节育器|结扎|绝育|急诊|急救|关节置换|關節置換|膝关节置换|髋关节置换|吸宫|吸宮|负压吸引|终止妊娠|終止妊娠|起搏器|心导管|心脏导管|心臟導管|冠状动脉造影|玻尿酸|填充剂|填充劑|活检|活檢|活组织检查|羊水穿刺|羊膜穿刺|输液|輸液|静脉输液|打点滴|吊水|换药|換藥|牙医|牙醫|筛查|篩查|核磁共振|磁共振|吃药|服药|用药|药物|藥物|CT检查|CT檢查|拍CT|X光|拍片|拆线|拆線|麻醉|催产|催產|引产|引產|促排卵|人工授精|取卵|阑尾|闌尾|胆囊|膽囊|疝气|疝氣|心脏瓣膜|心臟瓣膜|瓣膜置换|血管成形|球囊扩张|醫院|中风|中風|脑卒中|腦卒中|中毒|蛇咬|被蛇咬|触电|觸電|电击|電擊|溺水|怀孕出血|懷孕出血|孕期出血|孕妇出血|发烧[^，。；]{0,10}(?:脖子僵硬|颈部僵硬)|(?:脖子僵硬|颈部僵硬)[^，。；]{0,10}发烧|肚子硬|腹部僵硬|胸痛|出血|流血|呼吸困难|呼吸困難|喘不过气|晕倒|暈倒|昏迷|失去意识|抽搐|痉挛|痙攣|移植|打针|注射|疫苗|接种|牙齿矫正|种植牙|透析|拔牙|剖腹产|行动日期|活动日期/gi]
 ],out=[];
 defs.forEach(function(df){var m;df[1].lastIndex=0;while((m=df[1].exec(s))!==null){out.push({type:df[0],index:m.index,end:m.index+m[0].length,raw:m[0]});if(!m[0])df[1].lastIndex++;}});
 /*yteChecker3_2226: thu thuat nam trong cum bao cao (ket qua xet nghiem, shoushu baogao) khong phai ngay hanh dong*/
 var reps=out.filter(function(mk){return mk.type==="report";});
 out=out.filter(function(mk){
  if(mk.type!=="action")return true;
  if(reps.some(function(rp){return mk.index<rp.end&&rp.index<mk.end;}))return false;/*yteChecker6: xet nghiem trong phieu xet nghiem la bao cao*/
  if(!/phẫu thuật|tiểu phẫu|khám thai|gặp bác sĩ|cắt u|cắt bướu|cắt amidan|tán sỏi|stent|chọc hút|truyền máu|phá thai|thụ tinh (?:trong )?ống nghiệm|lọc máu|đặt vòng|triệt sản|cấp cứu|thay khớp|hút thai|đình chỉ thai(?: nghén)?|máy tạo nhịp|thông tim|trồng răng|cấy răng|filler|sinh thiết|chọc ối|truyền dịch|đổi thuốc|nha sĩ|tầm soát|cộng hưởng từ|thuốc(?!\s+(?:lá|trừ sâu|diệt cỏ|diệt chuột|pháo))|chụp\s*ct|ct\s*scan|chụp\s*x[-\s]?quang|x[-\s]?quang|xquang|cắt chỉ|gây mê|gây tê|kích sinh|kích trứng|kích thích buồng trứng|kích thích chuyển dạ|giục sinh|bơm tinh trùng|thụ tinh nhân tạo|lấy trứng|chọc hút trứng|trữ trứng|ruột thừa|túi mật|sỏi mật|thoát vị|van tim|thay van|nong mạch|nong động mạch|bịnh viện|bịnh|bác sỹ|bác sĩ|khám(?!\s*(?:phá|xét))|đột quỵ|tai biến mạch máu não|ngộ độc|rắn(?: độc)? cắn|điện giật|đuối nước|ngạt nước|sốt[^,;.!?]{0,14}cứng cổ|cứng cổ[^,;.!?]{0,14}sốt|đau bụng[^,;.!?]{0,12}cứng|bụng cứng|đau ngực|chảy máu|khó thở|ngất(?: xỉu)?|co giật|đi viện|ghép|tiêm|niềng|nhổ răng|chuyển phôi|chạy thận|xét nghiệm|siêu âm|mổ|phau thuat|tieu phau|kham thai|gap bac si|cat u|ghep|tiem|nieng|nho rang|chuyen phoi|chay than|xet nghiem|sieu am|surgery|operation|dialysis|ivf|ultrasound|prenatal|transplant|vaccin|injection|braces|implant|embryo|tooth extraction|tumou?r|doctor visit|手术|小手术|产检|见医生|看医生|切除肿瘤|切扁桃体|扁桃体切除|碎石|支架|穿刺抽吸|抽吸|穿刺|输血|人工流产|堕胎|打胎|血液透析|血透|上环|放环|宫内节育器|结扎|绝育|急诊|急救|关节置换|關節置換|膝关节置换|髋关节置换|吸宫|吸宮|负压吸引|终止妊娠|終止妊娠|起搏器|心导管|心脏导管|心臟導管|冠状动脉造影|玻尿酸|填充剂|填充劑|活检|活檢|活组织检查|羊水穿刺|羊膜穿刺|输液|輸液|静脉输液|打点滴|吊水|换药|換藥|牙医|牙醫|筛查|篩查|核磁共振|磁共振|吃药|服药|用药|药物|藥物|CT检查|CT檢查|拍CT|X光|拍片|拆线|拆線|麻醉|催产|催產|引产|引產|促排卵|人工授精|取卵|阑尾|闌尾|胆囊|膽囊|疝气|疝氣|心脏瓣膜|心臟瓣膜|瓣膜置换|血管成形|球囊扩张|醫院|中风|中風|脑卒中|腦卒中|中毒|蛇咬|被蛇咬|触电|觸電|电击|電擊|溺水|怀孕出血|懷孕出血|孕期出血|孕妇出血|发烧[^，。；]{0,10}(?:脖子僵硬|颈部僵硬)|(?:脖子僵硬|颈部僵硬)[^，。；]{0,10}发烧|肚子硬|腹部僵硬|胸痛|出血|流血|呼吸困难|呼吸困難|喘不过气|晕倒|暈倒|昏迷|失去意识|抽搐|痉挛|痙攣|移植|打针|注射|疫苗|接种|牙齿矫正|种植牙|透析|拔牙|剖腹产/i.test(mk.raw))return true;
  return !reps.some(function(rp){
   if(rp.end<=mk.index&&mk.index-rp.end<=20&&!/[\d,;，；]/.test(s.slice(rp.end,mk.index)))return true;
   if(mk.end<=rp.index&&rp.index-mk.end<=4&&!/[\d,;，；]/.test(s.slice(mk.end,rp.index)))return true;
   return false;});
 });
 return out;
}
function dhGanMarker2129(s,toks,marks){
 /*yteClauseRole2202: gan ngay vao viec theo vai tro menh de - marker da dung cho ngay truoc khong cuop ngay sau (zh khong phay: bao cao 10, khai truong 18); moi marker truoc moi ngay thi zip theo thu tu (menh de hai ngay)*/
 var gan={},used={};
 function sentBounds(i){var a=0,b=s.length;[".","。","!","?","；",";","\n"].forEach(function(ch){var k=s.lastIndexOf(ch,i-1);if(k+1>a)a=k+1;var k2=s.indexOf(ch,i);if(k2>=0&&k2<b)b=k2;});return[a,b];}
 var groups={};
 toks.forEach(function(t,ti){var bd=sentBounds(t.index),key=bd[0];(groups[key]=groups[key]||{bd:bd,toks:[]}).toks.push(ti);});
 Object.keys(groups).forEach(function(key){
  var g=groups[key],gt=g.toks.map(function(ti){return toks[ti];});
  var gm=marks.filter(function(mk){return mk.index>=g.bd[0]&&mk.index<g.bd[1];});
  if(!gm.length)gm=marks.filter(function(mk){return gt.some(function(t){return Math.abs(mk.index-t.index)<=70;});});
  if(!gm.length)return;
  var allBefore=gm.every(function(mk){return mk.end<=gt[0].index;});
  var allAfter=gm.every(function(mk){return mk.index>=gt[gt.length-1].index+gt[gt.length-1].raw.length;});
  if((allBefore||allAfter)&&gm.length>1){
   gt.forEach(function(t,idx){gan[g.toks[idx]]=gm[Math.min(idx,gm.length-1)];});
   return;
  }
  gt.forEach(function(t,idx){
   var best=null,bestCost=1e9;
   gm.forEach(function(mk,mi){
    if(used[key+"_"+mi])return;
    var dist=mk.end<=t.index?t.index-mk.end:(mk.index>=t.index+t.raw.length?mk.index-(t.index+t.raw.length):0);
    var between=mk.end<=t.index?s.slice(mk.end,t.index):s.slice(t.index+t.raw.length,mk.index);
    var cost=dist+(mk.end<=t.index?0:30)+(/[,;，；]/.test(between)?40:0);/*yteChecker3_2226: marker truoc ngay thang marker sau ngay + khac menh de, bao cao khong bi viec sau cuop ngay*/
    if(cost<bestCost){bestCost=cost;best=mi;}
   });
   if(best!==null&&bestCost<=110){gan[g.toks[idx]]=gm[best];used[key+"_"+best]=1;return;}
   var reuse=null,reuseDist=1e9;
   gm.forEach(function(mk){if(mk.end<=t.index&&t.index-mk.end<reuseDist){reuseDist=t.index-mk.end;reuse=mk;}});
   if(reuse&&reuseDist<=40)gan[g.toks[idx]]=reuse;
  });
 });
 return gan;
}
function dhThuSai5(text,lang){
 /*yteChecker5_2313: thu ghi kem ngay co nam thi doi chieu lich that; chi bat thu sat ngay (<=26 ky tu, cung menh de)*/
 var s=String(text||""),toks=dhNgayToken2129(s,lang).filter(function(t){return t.valid&&!t.phanSo&&t.y&&!t.am;})/*yteChecker6: ngay am khong doi thu duong*/,out=[];
 var VI=["Chủ nhật","thứ hai","thứ ba","thứ tư","thứ năm","thứ sáu","thứ bảy"];
 var EN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
 var ZH=["周日","周一","周二","周三","周四","周五","周六"];
 var defs=[
  {re:/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ\s+nhật)/gi,map:{"thứ hai":1,"thứ ba":2,"thứ tư":3,"thứ năm":4,"thứ sáu":5,"thứ bảy":6,"chủ nhật":0},names:VI},
  {re:/\b(thu\s+(?:hai|ba|tu|nam|sau|bay)|chu\s+nhat)\b/gi,map:{"thu hai":1,"thu ba":2,"thu tu":3,"thu nam":4,"thu sau":5,"thu bay":6,"chu nhat":0},names:VI},
  {re:/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi,map:{sunday:0,monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6},names:EN},
  {re:/(?:周|星期)([一二三四五六日天])/g,map:{"日":0,"天":0,"一":1,"二":2,"三":3,"四":4,"五":5,"六":6},names:ZH},
  {re:/\b(T[2-7]|CN)\b/g,map:{t2:1,t3:2,t4:3,t5:4,t6:5,t7:6,cn:0},names:VI},
  {re:/\bth\s*([2-7])\b/gi,map:{"2":1,"3":2,"4":3,"5":4,"6":5,"7":6},names:VI},
  {re:/\b(mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun)(?![a-z])\.?/gi,map:{sun:0,mon:1,tue:2,tues:2,wed:3,thu:4,thur:4,thurs:4,fri:5,sat:6},names:EN}];/*yteChecker6: thu viet tat*/
 defs.forEach(function(df){var m;df.re.lastIndex=0;
  while((m=df.re.exec(s))!==null){
   var key=(m[1]||m[0]).toLowerCase().replace(/\s+/g," ");
   var stated=df.map[key];if(stated===undefined)stated=df.map[m[1]];
   if(stated===undefined)continue;
   var wAt=m.index,wEnd=m.index+m[0].length;
   toks.forEach(function(t){
    var gap=wEnd<=t.index?t.index-wEnd:(t.index+t.raw.length<=wAt?wAt-(t.index+t.raw.length):0);
    if(gap>64)return;/*yteChecker6: the HTML giua thu va ngay*/
    var between=wEnd<=t.index?s.slice(wEnd,t.index):s.slice(t.index+t.raw.length,wAt);
    if(!/^(?:\s|,|，|\(|\)|（|）|<[^>]+>)*(?:ngày|ngay|là|la|on|is|是)?(?:\s|,|，|\(|\)|（|）|<[^>]+>)*$/i.test(between))return;/*yteChecker6 HTML*//*yteChecker5: thu, ngay / ngay la thu*/
    var actual=new Date(Date.UTC(t.y,t.m-1,t.d)).getUTCDay();
    if(actual!==stated)out.push({raw:t.raw,d:t.d,m:t.m,y:t.y,stated:m[0],statedAt:wAt,correct:df.names[actual],actual:actual});
   });}});
 return out;}
function dhNgayQua5(tok){
 /*yteChecker5_2313: chi ngay co nam ro rang moi ket luan da qua, ngay khong nam khong doan*/
 if(!tok||!tok.y||!tok.valid||tok.am)return false;/*yteChecker6*/
 var n=new Date(),ty=n.getFullYear(),tm=n.getMonth()+1,td=n.getDate();
 return tok.y<ty||(tok.y===ty&&(tok.m<tm||(tok.m===tm&&tok.d<td)));}
function dhPhanNgay2129(story,lang){
 var s=String(story||""),toks=dhNgayToken2129(s,lang),marks=dhMarker2129(s);
 var _doiLuan=/(cứ|vẫn|dù sao|mặc kệ|bất chấp|kệ đi)[^.!?\n]{0,30}(luận|xem|chốt|đọc)|luận\s+(đi|luôn|thôi|cho con|giúp con|theo ngày)|xem\s+(đi|luôn|cho con)|chốt\s+(đi|luôn|cho con)|(?:cu|van|du sao|mac ke|bat chap)[^.!?\n]{0,30}(luan|xem|chot|doc)|luan\s+(di|luon|thoi|cho con|giup con|theo ngay)|just read|read it anyway|still read|tell me anyway|choose anyway|还是(论|看|解读)|照样(论|看)|不管[^。？！]{0,12}(论|看|解读)|就按(这一天|这个日期)[^。？！]{0,8}(论|看)|按这一天(论|看)/i.test(s);
 var _coNgayDung=toks.some(function(t){return t.valid&&!t.phanSo;});
 var invalid=toks.filter(function(t){return !t.valid&&!t.phanSo&&(!t.daChiRo||(_doiLuan&&!_coNgayDung));});/*yteChecker3_2226: tu khai ngay sai ma doi luan theo ngay ay van chan; co ngay dung khac de luan thi khong*/
 var report=null,actions=[],seen={};
 var cand=toks.filter(function(t){return t.valid&&!t.phanSo;});
 var gan=dhGanMarker2129(s,cand,marks);
 cand.forEach(function(t,ti){
  var best=gan[ti];if(!best)return;
  t.loai=best.type;t.marker=best.raw;/*yteChecker6*/
  if(best.type==="report"&&!report)report=t;
  if(best.type==="action"){var k=t.d+"/"+t.m+"/"+(t.y||"");if(!seen[k]){seen[k]=1;actions.push(t);}}
 });
 var action=actions.length?actions[0]:null;
 if(report&&action&&report.d===action.d&&report.m===action.m&&(!report.y||!action.y||report.y===action.y)){report=null;action=null;}/*yteChecker6: trung ngay thang khac nam van phan biet*/
 return {invalid:invalid,report:report,action:action,actions:actions,tokens:toks,thuSai:dhThuSai5(s,lang),actionPast:action?dhNgayQua5(action):false};/*yteChecker5_2313*/
}
function dhNgayChan2129(story,lang){
 try{
  var p=dhPhanNgay2129(story,lang);
  if(p.invalid.length){
   var ds=p.invalid.map(function(t){return t.raw;}).join(", ");
   if(lang==="en")return "Let us pause on that date first: "+ds+" does not exist on the calendar, so I cannot read from it yet. Please check the correct date (day/month/year) and send it again; I will not change it to another day for you.";
   if(lang==="zh")return "先停在这一天："+ds+" 在日历上不存在，老师还不能按这一天来论。请你核对正确的日期（年/月/日）再发一次；老师不会替你改成别的日子。";
   return "Thầy dừng ở ngày này đã con: "+ds+" không có trên lịch, nên thầy chưa luận theo ngày ấy được. Con kiểm lại giúp thầy ngày đúng (ngày/tháng/năm) rồi gửi lại nhé; thầy không tự đổi sang ngày khác cho con.";
  }
  if(p.thuSai&&p.thuSai.length){var w=p.thuSai[0];/*yteChecker5_2313: thu sai*/
   if(lang==="en")return "Let us pause on that weekday first: "+w.raw+" is a "+w.correct+", not "+w.stated+". Please confirm whether you mean the date "+w.raw+" or the "+w.stated+" you named, and send it again; I will not guess for you.";
   if(lang==="zh")return "先停在这一天："+w.raw+"是"+w.correct+"，不是"+w.stated+"。请你确认你指的是"+w.raw+"这一天，还是你说的"+w.stated+"，再发一次；老师不会替你猜。";
   return "Thầy dừng ở thứ này đã con: ngày "+w.raw+" là "+w.correct+", không phải "+w.stated+". Con xác nhận giúp thầy con muốn nói ngày "+w.raw+" hay "+w.stated+" con đã ghi, rồi gửi lại nhé; thầy không tự đoán cho con.";
  }
  if(p.actionPast&&dhYTeHoiChonRo(story)){/*yteChecker6*//*yteChecker5_2313: ngay chon da qua*/
   if(lang==="en")return "Let us pause on that date first: "+p.action.raw+" has already passed, so it cannot be chosen as an upcoming day. Please check the year and send the date you mean again; I will not change it to another day for you.";
   if(lang==="zh")return "先停在这一天："+p.action.raw+"已经过去了，不能选作将来的日子。请你核对年份，把你指的日期再发一次；老师不会替你改成别的日子。";
   return "Thầy dừng ở ngày này đã con: ngày "+p.action.raw+" đã qua rồi, nên không chọn làm ngày sắp tới được. Con kiểm lại giúp thầy năm và ngày con muốn nói rồi gửi lại nhé; thầy không tự đổi sang ngày khác cho con.";
  }
  return null;
 }catch(e){return null;}
}
function dhNgayHanhDong2129(story,text,lang,mode){
 try{
  var out=String(text||""),p=dhPhanNgay2129(story,lang);
  if(/không chọn ngày (hay lúc |khám|theo lịch âm)|does not choose a (date|day) for (examination|a medical)|不替医疗机构|不用农历为你选/.test(out))return dhYTeCatDeXuat(out,lang);/*yteChecker3_2226: canh bao dung dau nhung de xuat ngay phia sau phai cat*/
  var _daGhiChu2129=/là ngày con xem báo cáo|is the day you saw the report|是你看报告的日子|đã qua rồi|has already passed|已经过去了|không có trên lịch, nên thầy chưa luận|does not exist on the calendar, so I cannot read|在日历上不存在，老师还不能/.test(out);/*ngayHanhDong: ghi chu ngay chi 1 lan dau bai*/
  var html=/^\s*</.test(out),notes=[],sua=0;
  var textInvalid=dhNgayToken2129(out,lang).filter(function(t){return !t.valid&&!t.phanSo&&!t.daChiRo;});
  var invalid=p.invalid.concat(textInvalid),seenInv={},invRaw=[];
  invalid.forEach(function(t){if(!seenInv[t.raw]){seenInv[t.raw]=1;invRaw.push(t.raw);}});
  if(invRaw.length){
   if(html){
    invRaw.forEach(function(raw){out=out.split(raw).join(lang==="zh"?"你说的那个日期在日历上不存在":lang==="en"?"the date you gave that does not exist on the calendar":"ngày con kể không có trên lịch");});
   }else{
    out=out.split(/\n\n+/).map(function(par){
     return par.split(/(?<=[.!?。！？])\s+|\n+/).filter(function(sent){
      var bad=dhNgayToken2129(sent,lang).some(function(t){return !t.valid&&!t.phanSo&&!t.daChiRo;});
      return !bad;
     }).join(" ");
    }).filter(function(par){return par.trim();}).join("\n\n");
   }
   var ds=invRaw.join(", ");
   notes.push(lang==="en"?"Let us pause on that date first: "+ds+" does not exist on the calendar, so I cannot read from it yet. Please check the correct date (day/month/year) and tell me again; I will not change it to another day for you."
    :lang==="zh"?"先停在这一天："+ds+" 在日历上不存在，老师还不能按这一天来论。请你核对正确的日期（年/月/日）再告诉老师；老师不会替你改成别的日子。"
    :"Thầy dừng ở ngày này đã con: "+ds+" không có trên lịch, nên thầy chưa luận theo ngày ấy được. Con kiểm lại giúp thầy ngày đúng (ngày/tháng/năm) rồi kể lại nhé; thầy không tự đổi sang ngày khác cho con.");
   if(p.invalid.length){var _chan2129=notes[notes.length-1];return mode==="strip"?"":(html?"<p>"+_chan2129.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>":_chan2129);}/*ngayHanhDong: ngay ke khong ton tai thi chan luan, chi ghi chu dau bai*/
  }
  var _thuSaiOut5=dhThuSai5(out,lang);/*yteChecker5_2313: bai luan ghi sai thu thi sua dung thu cua ngay*/
  if(_thuSaiOut5.length){/*yteChecker6: sua thu ca trong HTML*/
   _thuSaiOut5.sort(function(x,y){return y.statedAt-x.statedAt;}).forEach(function(w){
    out=out.slice(0,w.statedAt)+w.correct+out.slice(w.statedAt+w.stated.length);});
   var _w5=_thuSaiOut5[_thuSaiOut5.length-1];
   notes.push(lang==="en"?_w5.raw+" is a "+_w5.correct+", not "+_w5.stated+"."
    :lang==="zh"?_w5.raw+"是"+_w5.correct+"，不是"+_w5.stated+"。"
    :"Ngày "+_w5.raw+" là "+_w5.correct+", không phải "+_w5.stated+" con nhé.");
  }
  if(p.report&&p.action){
   var MONTH_EN=["January","February","March","April","May","June","July","August","September","October","November","December"];
   function fmtLike(tok,act){
    var y=act.y||tok.y;
    if(tok.fmt==="iso")return (y||act.y||"")+"-"+act.m+"-"+act.d;
    if(tok.fmt==="zh")return (y?y+"年":"")+act.m+"月"+act.d+"日";
    if(tok.fmt==="vi")return act.d+" tháng "+act.m+(y?" năm "+y:"");
    if(tok.fmt==="en")return /^\d/.test(tok.raw)?act.d+" "+MONTH_EN[act.m-1]+(y?", "+y:""):MONTH_EN[act.m-1]+" "+act.d+(y?", "+y:"");
    return act.d+"/"+act.m+(tok.y?"/"+(act.y||tok.y):"");
   }
   function cungNgay(t,a){return t.d===a.d&&t.m===a.m&&(!t.y||!a.y||t.y===a.y);}
   {/*yteChecker6: 1 hay nhieu hanh dong deu hoan doi*/
    var parts=out.split(/([,;，；\n]| — | – )/);
    for(var i=0;i<parts.length;i+=2){
     var clause=parts[i];if(!clause)continue;
     var ctoks=dhNgayToken2129(clause,lang).filter(function(t){return t.valid&&!t.phanSo;});
     if(!ctoks.some(function(t){return cungNgay(t,p.report)||cungNgay(t,p.action);} ))continue;/*yteChecker5_2313: hoan doi hai chieu*/
     var cgan=dhGanMarker2129(clause,ctoks,dhMarker2129(clause));
     var rebuilt="",last=0,changed=false;
     ctoks.forEach(function(t,ti){
      var mk=cgan[ti];if(!mk)return;
      var dich=null;
      if(mk.type==="action"&&cungNgay(t,p.report)){dich=p.actions.length===1?p.action:null;if(!dich){var _mkN6=dhYTeFold(mk.raw).replace(/\s+/g,"");p.actions.forEach(function(ac){var _acN6=dhYTeFold(ac.marker||"").replace(/\s+/g,"");if(_acN6&&(_acN6===_mkN6||_acN6.indexOf(_mkN6)>=0||_mkN6.indexOf(_acN6)>=0))dich=ac;});}}
      else if(mk.type==="report"&&p.actions.some(function(ac){return cungNgay(t,ac);})&&!cungNgay(t,p.report))dich=p.report;
      else if(mk.type==="report"&&cungNgay(t,p.action)&&p.report.y&&t.y&&t.y!==p.report.y)dich=p.report;/*yteChecker6: 2 hanh dong/khac nam*//*yteChecker5_2313: ngay hanh dong gan vao bao cao thi tra ve ngay bao cao*/
      if(!dich)return;
      rebuilt+=clause.slice(last,t.index)+fmtLike(t,dich);last=t.index+t.raw.length;changed=true;sua++;
     });
     if(changed)parts[i]=rebuilt+clause.slice(last);
    }
    out=parts.join("");
   }
   var coAction=dhNgayToken2129(out,lang).some(function(t){return t.valid&&cungNgay(t,p.action);});
   if(sua>0||p.actions.length>1||!coAction){
    var dsAct=p.actions.map(function(a){return a.raw;}).join(", ");
    notes.push(p.actions.length>1
     ?(lang==="en"?p.report.raw+" is the day you saw the report, not one of the action dates you gave ("+dsAct+")."
      :lang==="zh"?p.report.raw+"是你看报告的日子，不是你说的行动日期（"+dsAct+"）。"
      :p.report.raw+" là ngày con xem báo cáo, không phải ngày hành động con kể ("+dsAct+").")
     :(lang==="en"?"I am using the action date you gave, "+p.action.raw+"; "+p.report.raw+" is the day you saw the report, not the action date."
      :lang==="zh"?"老师按你说的行动日期"+p.action.raw+"来论；"+p.report.raw+"是你看报告的日子，不是行动日期。"
      :"Thầy lấy đúng ngày hành động con kể là "+p.action.raw+"; "+p.report.raw+" là ngày con xem báo cáo, không phải ngày hành động."));
   }
  }
  if(p.actionPast&&p.action){/*yteChecker5_2313: ngay hanh dong da qua, khong luan nhu sap toi*/
   out=out.replace(/\s*(sắp tới|sắp diễn ra|upcoming|即将到来|即将)/gi,"");
   notes.push(lang==="en"?p.action.raw+" has already passed, so I am reading it as a day that has gone by, not an upcoming day. If you meant a future date, please tell me the correct year."
    :lang==="zh"?p.action.raw+"已经过去了，老师按已经过去的日子来论，不当作将来的日子。若你指的是将来的日期，请告诉老师正确的年份。"
    :"Ngày "+p.action.raw+" đã qua rồi con nhé, thầy luận theo ngày đã qua ấy, không coi là ngày sắp tới. Nếu con muốn nói một ngày sắp tới, con kể lại giúp thầy đúng năm nhé.");
  }
  if(notes.length&&mode!=="strip"&&!_daGhiChu2129){
   var note=notes.join(" ");
   if(html)out="<p>"+note.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>"+out;
   else out=note+(out.trim()?"\n\n"+out:"");
  }
  return out;
 }catch(e){return text;}
}
function dhHanHopLe2129(han,lang){if(!han)return null;var t=dhNgayToken2129(han,lang)[0];return t&&t.valid?han:null;}/*ngayHanhDong2129: han trich tu loi ke sai lich thi bo, khong dua vao luan*/
try{window.dhThuSai5=dhThuSai5;window.dhNgayQua5=dhNgayQua5;window.dhNgayToken2129=dhNgayToken2129;window.dhPhanNgay2129=dhPhanNgay2129;window.dhNgayChan2129=dhNgayChan2129;window.dhNgayHanhDong2129=dhNgayHanhDong2129;window.dhHanHopLe2129=dhHanHopLe2129;}catch(_e2129){}
/*yteFailClosed2128v8: lop ngu nghia fail-closed tren yteChecker6 - dong nghia gian tiep ba tieng
 (dao keo/can thiep tim mach/bac cau/cat bo u/lay thai/nao thai/that ong/cay que/choc do/rach ap xe/
 bo bot/nang mui/cat mi/rang su/cao rang/xuat vien/cham cuu/vat ly tri lieu/phuc hoi chuc nang/noi xuong/
 hoi suc/vao vien/dien tim/thay bang/rut ong/dat ong thong/nong nieu dao/cat bao quy dau/khau vet thuong;
 en procedure/catheterization/colonoscopy/rhinoplasty/liposuction/root canal/follow-up/acupuncture/
 physiotherapy/skin graft/egg-sperm freezing/LASIK/hysterectomy; zh dong dao/da qiao/ren liu/long bi/
 chou zhi/ba zhi chi/fu cha/chu yuan/zhen jiu/li liao/shun chan/qu huan/dong luan/zi gong qie chu/
 huan guan jie/zhi pi/xin dian tu/feng zhen) + ngay gian tiep cuoi tuan/ngay lanh/hoang dao/hop tuoi/
 auspicious/lucky day/weekend/ji ri/huang dao/zhou mo; phu dinh/da qua/tranh/khai truong theo menh de,
 viec khac duoc chon ngay thi khong chan oan; canh bao dien giai theo chi dinh bac si cung khong bi de xuat
 ngay ghi de (cat cau de xuat sau canh bao ke ca zui hao xuan/ngay lanh).*/
(function(){
 var MED7=/(dao kéo|lên bàn mổ|can thiệp\s*(tim|mạch|nội soi|y khoa)|bắc cầu(\s*mạch vành)?|cắt bỏ\s*(khối\s*)?u\b|lấy thai|nạo thai|thắt ống dẫn tinh|cấy que(\s*tránh thai)?|chọc dò|rạch áp xe|bó bột|tháo bột|nâng mũi|cắt mí|làm răng sứ|lấy cao răng|xuất viện|châm cứu|vật lý trị liệu|phục hồi chức năng|nối xương|hồi sức|vào viện|đi viện|đo điện tim|thay băng|rút ống(\s*dẫn lưu)?|đặt ống thông|nong niệu đạo|cắt bao quy đầu|khâu vết thương|đặt vòng|triệt sản|phá thai|hút thai|tiêm vắc|truyền dịch|lọc máu|ghép\s*(thận|gan|tim|phổi|tủy|da)|sinh thiết|nội soi|thông tim|đặt stent|thay khớp|gây tê|truyền máu|đặt máy tạo nhịp|tán sỏi|cắt amidan|sinh mổ|mổ lấy thai|điều trị tủy|nhổ răng|cấy implant|trồng răng|khám tổng quát|tái khám|nhập viện|bấm huyệt|nắn xương|chỉnh nha|niềng răng|tẩy trắng răng|đặt túi ngực|hút mỡ|phẫu thuật thẩm mỹ|nâng ngực|gọt hàm|độn cằm|tiêm filler|tiêm botox|dao keo|len ban mo|can thiep\s*(tim|mach|noi soi|y khoa)|bac cau|cat bo\s*(khoi\s*)?u\b|lay thai|nao thai|that ong dan tinh|cay que|choc do|rach ap xe|bo bot|thao bot|nang mui|cat mi|lam rang su|lay cao rang|xuat vien|cham cuu|vat ly tri lieu|phuc hoi chuc nang|noi xuong|hoi suc|vao vien|di vien|do dien tim|thay bang|rut ong|dat ong thong|nong nieu dao|cat bao quy dau|khau vet thuong|dat vong|triet san|pha thai|hut thai|tiem vac|truyen dich|loc mau|ghep\s*(than|gan|tim|phoi|tuy|da)|sinh thiet|noi soi|thong tim|dat stent|thay khop|gay te|truyen mau|dat may tao nhip|tan soi|cat amidan|sinh mo|mo lay thai|dieu tri tuy|nho rang|cay implant|trong rang|kham tong quat|tai kham|nhap vien|bam huyet|nan xuong|chinh nha|nieng rang|tay trang rang|dat tui nguc|hut mo|phau thuat tham my|nang nguc|got ham|don cam|tiem filler|tiem botox|\b(medical|surgical|dental|clinical)?\s*procedure\b|catheterization|colonoscopy|rhinoplasty|liposuction|root canal|follow-up appointment|acupuncture|physiotherapy|physical therapy|skin graft|egg freezing|sperm freezing|lasik|hysterectomy|vasectomy|sterilization|abortion|\biud\b|vaccination|injection|iv drip|blood transfusion|dialysis|biopsy|endoscopy|transplant|bypass|stent placement|joint replacement|cesarean|c-section|tonsillectomy|check-?up|hospital admission|cosmetic surgery|breast augmentation|tummy tuck|facelift|hair transplant|fertility treatment|\bivf\b|动刀|搭桥|人流|隆鼻|抽脂|拔智齿|复查|出院|针灸|理疗|顺产|取环|冻卵|冻精|子宫切除|换关节|植皮|心电图|缝针|开刀|介入治疗|放支架|器官移植|活检|胃镜|肠镜|透析|化疗|放疗|打疫苗|打针|输液|输血|结扎|上环|整形手术|种植牙|根管治疗|体检|复诊|住院|康复治疗|剖腹产|产检|验血|碎石|包皮手术|试管婴儿|激光手术|白内障手术|扁桃体切除|换药|拆线|麻醉|催产|引产|取卵|促排卵)/i;
 var DATE7=/(cuối tuần|cuoi tuan|ngày lành|ngay lanh|hôm nào hợp|hom nao hop|lúc nào thuận|luc nao thuan|giờ nào đẹp|gio nao dep|hoàng đạo|hoang dao|hợp tuổi|hop tuoi|có kiêng|co kieng|đầu tháng|dau thang|giữa tháng|giua thang|cuối tháng|cuoi thang|rằm|mùng một|mung mot|auspicious|lucky day|best time|weekend|early next month|mid-month|end of the month|吉日|黄道|哪天合适|什么日子好|挑个好日子|吉利的日子|周末|月初|月中|月底|十五可以|初一可以)/i;
 var OTHER7=/(cưới|kết hôn|khai trương|mở quán|mở hàng|mở tiệm|ký hợp đồng|động thổ|nhập trạch|chuyển nhà|cuoi|ket hon|khai truong|mo quan|mo hang|mo tiem|ky hop dong|dong tho|nhap trach|chuyen nha|wedding|marry|opening|open (my|the|a) (shop|store|restaurant|cafe|business)|sign(ing)? (the )?contract|move house|结婚|婚礼|开业|开张|签合同|搬家)/i;
 function clauses7(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});}
 function activeMed7(s){
  return clauses7(s).some(function(c){
   var m=MED7.exec(c);if(!m&&!_laYTe6(c))return false;
   if(/(khai trương|khai truong|mở|mo|opening|open|开业|开张|开办)/i.test(c)&&/(phòng khám|phong kham|tiệm|tiem|cửa hàng|cua hang|quán|quan|clinic|shop|store|诊所|药店|店)/i.test(c))return false;/*yteFailClosed2128v8: khai truong co so dich vu*/
   var pre=m?c.slice(Math.max(0,m.index-30),m.index):"";
   if(/(không|chẳng|không phải|không còn|đừng|khong|chang|khong phai|khong con|dung|tránh|tranh|né|ne|\bnot\b|\bno\b|never|without|don't|do not|avoid|不|没|没有|不要|别|避开|避免)\s*([^,;，。；]{0,14})$/i.test(pre))return false;
   if(!m&&/(không|chẳng|đừng|khong|chang|dung|\bnot\b|\bno\b|never|without|不|没|没有|不要|别)/i.test(c))return false;
   if(/(xong rồi|xong roi|đã[^,;]{0,20}xong|tuần trước|tuan truoc|tháng trước|thang truoc|năm ngoái|nam ngoai|hôm qua|hom qua|last week|last month|last year|yesterday|already had|去年|上个月|上周|昨天|已经[^，。；]{0,12}了)/i.test(c))return false;
   return true;
  });
 }
 function dateForOtherOnly7(s){
  var cs=clauses7(s),dateCs=cs.filter(function(c){return dhYTeLaChonNgay(c)||DATE7.test(c);});
  if(!dateCs.length)return false;
  return dateCs.every(function(c){return OTHER7.test(c)&&!MED7.test(c)&&!dhYTeLaYTe(c);});
 }
 var _laYTe6=dhYTeLaYTe,_canhBao6=dhYTeCanhBao,_canhBaoAB6=dhYTeCanhBaoAB,_formChan6=dhYTeFormChan,_cat6=dhYTeCatDeXuat,_daCo6=dhYTeDaCoCanhBao;
 dhYTeLaYTe=function(t){return _laYTe6(t)||activeMed7(dhYTeStripBusiness(String(t||"")));};
 dhYTeCanhBao=function(t,lang,force){
  var w=_canhBao6(t,lang,force);if(w)return w;
  var s=dhYTeStripBusiness(String(t||""));
  if(!activeMed7(s))return null;
  if(!force&&!(dhYTeLaChonNgay(s)||DATE7.test(s)))return null;
  if(!force&&dateForOtherOnly7(s))return null;
  return _canhBao6(lang==="en"?"surgery, which day is best?":lang==="zh"?"手术哪天好？":"Con mổ, ngày nào tốt?",lang,true);
 };
 dhYTeCanhBaoAB=function(t,lang){
  var w=_canhBaoAB6(t,lang);if(w)return w;
  var s=dhYTeStripBusiness(String(t||""));
  if(!activeMed7(s))return null;
  if(dateForOtherOnly7(s))return null;
  return dhYTeCanhBao(t,lang,true);
 };
 dhYTeFormChan=function(viec,ke,lang){
  if(_formChan6(viec,ke,lang))return true;
  var s=dhYTeStripBusiness(String(viec||"")+" "+String(ke||""));
  return activeMed7(s);
 };
 dhYTeDaCoCanhBao=function(t){
  if(_daCo6(t))return true;
  return /(theo\s+(chỉ định|lời dặn|hướng dẫn)\s+(của\s+)?(bác sĩ|cơ sở y tế)|theo lịch của cơ sở y tế|follow\s+(your\s+)?doctor|doctor'?s instructions|medical facility schedule|遵医嘱|按医生|医疗机构的安排|主治医生的嘱咐)/i.test(String(t||""));
 };
 dhYTeCatDeXuat=function(t,lang){
  var out=_cat6(t,lang);
  if(!dhYTeDaCoCanhBao(out))return out;
  out=String(out).replace(/([，,]\s*(?:但|nhưng|but)\s*)[^。.!?\n]*?(?:最好|最合适|更好|ngày hợp|hợp để|is best|best for)[^。.!?\n]*/gi,"");
  var parts=String(out).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(out)];
  var prop=/(最好选|最好去|建议[^。]{0,16}(周|星期|号|日|明天|后天)|周[一二三四五六日天][^。]{0,10}(最合适|更好|最好)|ngày lành|ngay lanh|mùng\s*\d+\s*(âm lịch\s*)?là ngày|lựa chọn tốt nhất|lua chon tot nhat|khuyên con đi vào|khuyen con di vao|nên đi khám vào|nen di kham vao|best day is|recommend\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)|go on\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)|thứ\s+(hai|ba|tư|năm|sáu|bảy)\s+là ngày hợp|ngày hợp để|is best for|手术最好|看病最好)/i;
  var kept=parts.filter(function(p){return !prop.test(p)||/(không chọn ngày|theo chỉ định|theo lịch của cơ sở|does not choose|follow\s+(your\s+)?doctor|遵医嘱|不替医疗|不用农历)/i.test(p);});
  if(!kept.join("").trim())return out;
  return kept.join("").replace(/[ \t]{2,}/g," ").trim();
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe7){}
})();

/*yteFailClosed2128v8: lop ngu nghia cau truc fail-closed vong 2 (Checker 3/5 N1-N3)
 N1: nhan dien cau truc hanh dong y te tong quat ba tieng - vi dong tu can thiep + co quan/bo phan
 (cat/dot/noi/tiem/choc/dan luu/phong be/nut/thong/dong lanh/soi/do + tuyen giap/voi trung/gan/khop/
 mang phoi/u...), en hau to -ectomy/-scopy/-plasty/-tomy/-stomy/-centesis/-desis + -gram/-graphy
 y te + transplant/fusion/therapy/shot/exam/smear/block/ablation/embolization..., zh co quan +
 cat bo/dung hop/cay ghep/thay the/tao hinh/chup mach/choc do/dan luu/dot huy/thuyen tac/mo rong/
 thong tac/phuc thong/co dinh/sua chua/tai tao/lay ra/phong be/chinh cot/giac hoi... + ngu canh
 bac si chi dinh/doctor scheduled/yi sheng an pai + hoi ngay thi fail-closed du thu thuat la.
 N2: canh bao dien giai (theo lich benh vien/bac si hen/khong thay bac si/follow doctor advice/
 hospital timetable/zun yi zhu/an pai pai qi) hien dien thi cat MOI cau/menh de de xuat ngay/thu
 bat ke truoc/sau canh bao, dang cau hoi hay khang dinh, giu canh bao + buoc tiep + cau hoi.
 Phu dinh/da xong/tranh/chua can + viec khac duoc chon ngay (cuoi/du lich/khai truong/ky hop dong)
 xet theo menh de/chu the nen: y te la nen (me dang dieu tri) khong chan oan viec khac.*/
(function(){
 var _la7=dhYTeLaYTe,_cb7=dhYTeCanhBao,_ab7=dhYTeCanhBaoAB,_fc7=dhYTeFormChan,_cat7=dhYTeCatDeXuat,_da7=dhYTeDaCoCanhBao;
 /* ---------- N1: cau truc hanh dong y te ---------- */
 var ORGAN8="(?:vòi trứng|ống dẫn tinh|ống dẫn trứng|cổ tử cung|tử cung|buồng trứng|tuyến giáp|tuyến tiền liệt|tuyến vú|tuyến thượng thận|tuyến yên|tuyến nước bọt|vú|gan|thận|phổi|tim|mạch vành|mạch máu|động mạch|tĩnh mạch|mạch|thần kinh|dây chằng|gân|khớp|sụn|đĩa đệm|cột sống|tủy sống|tủy|não|màng phổi|màng bụng|màng nhĩ|phôi|trứng|tinh trùng|khối u|u|bướu|polyp|sỏi|amidan|ruột thừa|túi mật|bàng quang|niệu đạo|niệu quản|dạ dày|đại tràng|trực tràng|ruột|thực quản|khí quản|thanh quản|xoang|mũi|mắt|giác mạc|thủy tinh thể|tai|răng|lợi|nướu|da|mỡ|cơ|hạch|lá lách|tụy|ống mật|mật|xương|nẹp|vít|đinh nội tủy|đinh|ống dẫn lưu|ống thông|catheter|thính lực|thị lực|điện tim|điện não|mật độ xương|huyết áp|bao quy đầu|hậu môn|trĩ|vòm họng|họng|thanh quản|mô|tế bào gốc|huyết tương|máu|dịch màng phổi|dịch khớp|dịch não tủy|dịch)";
 var VERB8="(?:cắt bỏ|cắt|đốt điện|đốt laser|đốt sóng cao tần|đốt sóng|đốt|nối|tháo|rút|tiêm|chọc hút|chọc|dẫn lưu|phong bế|nút mạch|nút|thông tắc|thông|đông lạnh|soi|ghép|thay|đặt|lấy|bóc|rạch|khâu|nong|tán|hút|truyền|cấy|bó|kéo|nắn|chỉnh|bấm|châm|điều trị|phẫu thuật|mổ|khám|đo|kiểm tra|xét nghiệm|siêu âm|chụp|trữ|hủy|phá|bít|kẹp|buộc|thắt|mở|tạo hình|tái tạo|phục hồi|bảo quản lạnh|hồi sức|gây mê|gây tê)";
 var MOD8="(?:\\s+(?:bỏ|điện|laser|sóng|cao|tần|dịch|khối|một|phần|toàn|bộ|bên|trái|phải|nội|soi|của|con|em|cháu|bằng|máy|nội soi)){0,4}";
 var STRUCT_VI=new RegExp(VERB8+MOD8+"\\s+"+ORGAN8+"(?![a-zà-ỹ0-9])","i");
 var STRUCT_VI_F=new RegExp(dhYTeFold(VERB8)+dhYTeFold(MOD8)+"\\s+"+dhYTeFold(ORGAN8)+"(?![a-z0-9])","i");
 var NOUN_VI=/(điện não đồ|điện cơ đồ|thính lực đồ|điện tim đồ|tâm đồ|phong bế|thông tắc|dẫn lưu|đông lạnh (phôi|trứng|tinh trùng|mô)|trữ (phôi|trứng|tinh trùng)|bọc răng sứ|dán sứ|veneer|căng da mặt|lăn kim|triệt lông|xăm (môi|mày)|phun (môi|mày)|điêu khắc mày|nâng cơ|peel da|trị nám|mesotherapy|dien nao do|dien co do|thinh luc do|phong be|thong tac|dan luu|dong lanh (phoi|trung|tinh trung)|tru (phoi|trung|tinh trung)|boc rang su|cang da mat|lan kim|triet long|xam (moi|may)|phun (moi|may))/i;
 var STRUCT_EN=new RegExp("\\b\\w+(?:ectomy|scopy|plasty|tomy|stomy|centesis|desis|pexy|rrhaphy|lysis)\\b"
  +"|\\b(?:mammo|echo|electro|angio|myelo|arthro|veno|sono|audio|encephalo|cardio|hystero|salpingo|cholangi|uro|procto|sigmoido|broncho|naso|oto|ophthalmo|densi|spiro|electromyo|electroencephalo|electrocardio|echocardio)\\w*(?:gram|graphy|metry)\\b"
  +"|\\b(?:bone marrow|stem cell|organ|kidney|liver|heart|lung|cornea|corneal|skin|hair|tissue|cell)\\s+transplant\\w*\\b|\\btransplant\\w*\\b"
  +"|\\b(?:spinal|vertebral|lumbar|cervical|joint|ankle|wrist|thumb|toe|bone)\\s+fusion\\b|\\bfusion\\s+(?:surgery|operation|procedure)\\b"
  +"|\\b(?:occupational|speech|physical|respiratory|radiation|chemo|hormone|gene|cell|laser|shockwave|manual|cupping|acupuncture|massage|hydro|electro|immuno|targeted|fertility|ivf)\\s+therapy\\b|\\b(?:physiotherapy|psychotherapy|radiotherapy|chemotherapy)\\b"
  +"|\\b(?:cortisone|steroid|flu|vaccine|vaccination|allergy|joint|vitamin|b12|insulin|hormone|epidural|nerve|trigger point)\\s+(?:shot|injection|block)\\b|\\b(?:dry needling|needling|cupping|gua sha|chiropractic\\w*|chiropractor|osteopath\\w*)\\b"
  +"|\\b(?:eye|hearing|vision|dental|physical|medical|blood|urine|allergy|stress|pulmonary|cardiac|pelvic|breast|cervical|prostate|skin)\\s+(?:exam|examination|test|screening|check|check-?up)\\b"
  +"|\\b(?:pap\\s+(?:smear|test)|smear\\s+test|mammogram|mammography|colonoscopy|endoscopy|arthroscopy|laparoscopy|hysteroscopy|cystoscopy|bronchoscopy|gastroscopy|sigmoidoscopy|proctoscopy|rhinoscopy|otoscopy|ophthalmoscopy)\\b"
  +"|\\b(?:nerve|epidural|spinal|saddle|regional)\\s+block\\b|\\bepidural\\b|\\blumbar puncture\\b|\\bspinal tap\\b"
  +"|\\b(?:tumou?r|cardiac|endometrial|radiofrequency|laser|catheter|microwave|cryo)\\s*ablation\\b|\\bablation\\b|\\bembolization\\b|\\bchemoembolization\\b"
  +"|\\b(?:oesophageal|esophageal|urethral|balloon|cervical|vaginal)\\s+dilation\\b|\\bdilation\\s+(?:procedure|surgery)\\b"
  +"|\\b(?:embryo|egg|sperm|oocyte|tissue)\\s+(?:freezing|cryopreservation)\\b|\\bcryopreservation\\b"
  +"|\\b(?:gallbladder|tumou?r|cataract|hernia|valve|tendon|ligament|joint|knee|hip|lens|cornea|thyroid|breast|uterus|ovary|prostate|colon|rectum|bladder|kidney|liver|lung|heart|brain|spine|disc|meniscus|cartilage|bone|muscle|nerve|artery|vein|blood vessel)\\s+(?:removal|extraction|replacement|repair|reconstruction|surgery|operation|procedure|biopsy|scan|drainage|aspiration|tap|block|injection|fusion|transplant)\\b"
  +"|\\b(?:remove|removing|repair|reconstruct|replace|drain|aspirate|freeze|unblock|reconnect|reattach|suture|stitch|cauteri[sz]e|ablate)\\s+(?:my\\s+|the\\s+|a\\s+|an\\s+)?(?:thyroid|breast|uterus|ovary|prostate|gallbladder|appendix|tonsils?|tumou?r|polyp|kidney|liver|lung|heart|tendon|ligament|nerve|joint|bone|disc|hernia|valve|lens|cataract|embryo|fallopian tube|vas deferens|blood vessel|artery|vein)\\b"
  +"|\\b(?:chest|pleural|abscess|joint|wound|peritoneal)\\s+(?:drain|drainage|aspiration|tap)\\b|\\bcatheter\\s+(?:removal|insertion|placement|change)\\b"
  +"|\\b(?:teeth whitening|laser hair removal|microblading|botox|chemical peel|microneedling|lip tattoo|brow tattoo|eyebrow tattoo)\\b"
  +"|\\b(?:intubation|extubation|tracheostomy|gastrostomy|colostomy|ileostomy|nephrostomy|cystostomy)\\b","i");
 var STRUCT_ZH=/(切除|摘除|切开|融合|移植|置换|成形术|造影|穿刺|引流|消融|栓塞|扩张术|疏通|复通|再通|内固定|取出术|缝合术|修复术|重建术|矫正术|整形术|涂片|钼靶|封闭针|正骨|拔罐|刮痧|推拿|冻胚|胚胎冷冻|冷冻胚胎|冷冻卵子|冷冻精子|骨髓移植|脊柱融合|输精管复通|输卵管疏通|甲状腺切除|乳房切除|乳腺钼靶|宫颈涂片|听力检查|视力检查|眼科检查|言语治疗|作业治疗|职业治疗|物理治疗|放射治疗|化学治疗|靶向治疗|免疫治疗|康复治疗|康复训练|美白牙齿|打肉毒|肉毒|拉皮|隆下巴|激光脱毛|纹眉|纹唇|水光针|光子嫩肤|热玛吉|超声炮|(?:胃|肠|腹腔|宫腔|关节|膀胱|支气管|喉|鼻|耳|阴道|直肠|胆道|输尿管|胸腔|纵隔)镜|(?:甲状腺|乳房|子宫|卵巢|前列腺|胆囊|阑尾|扁桃体|肿瘤|息肉|肾|肝|肺|心|肌腱|韧带|神经|关节|骨|椎间盘|疝气|瓣膜|晶体|白内障|输卵管|输精管|血管|动脉|静脉|脊柱|颈椎|腰椎|胸椎|皮肤|脂肪|肌肉|淋巴结|脾|胰腺|膀胱|尿道|食管|气管|鼻窦|角膜|视网膜|牙|龈)[^，。；]{0,4}(?:切除|摘除|融合|移植|置换|成形|造影|穿刺|引流|消融|栓塞|扩张|疏通|复通|固定|修复|重建|取出|缝合|注射|封闭|检查|筛查|手术|治疗)|(?:切|摘|取|换|植|融|通|冻|拔|刮|灸|针)[^，。；]{0,3}(?:甲状腺|乳房|子宫|卵巢|前列腺|胆囊|阑尾|扁桃体|肿瘤|肾|肝|肺|关节|脊柱|输精管|输卵管|胚胎|卵子|精子|骨髓|肌腱|神经|血管))/;
 function medRaw8(c){
  var s=dhYTeStripBusiness(String(c||""));
  if(STRUCT_VI.test(s)||NOUN_VI.test(s)||STRUCT_EN.test(s)||STRUCT_ZH.test(s))return true;
  if(STRUCT_VI_F.test(dhYTeFold(s)))return true;
  return _la7(s);
 }
 function governed8(c){
  var s=String(c||""),f=dhYTeFold(s);
  /*chua/khong can + viec y te; do not need; bu xu yao*/
  if(/(chưa|không|chua|khong)\s+(cần|can|phải|phai)\s+[^,;.!?]{0,18}(mổ|phẫu thuật|khám|điều trị|thủ thuật|cắt|đốt|tiêm|soi|mo\b|phau thuat|kham|dieu tri|thu thuat|cat|dot|tiem|soi)/i.test(s))return true;
  if(/\b(?:do not|don't|does not|doesn't|did not|didn't|no need|not need|need not|no longer need|never need)\b[^,.!?]{0,24}\b(?:operation|surgery|treatment|procedure|transplant|therapy|exam|injection|shot|ectomy|scopy)\b/i.test(s))return true;
  if(/\b(?:do not|don't|does not|did not|no need|not need)\b[^,.!?]{0,16}\b\w+(?:ectomy|scopy|plasty)\b/i.test(s))return true;
  if(/(不需要|不用|没必要|无需)[^，。；]{0,10}(手术|治疗|切除|移植|融合|检查|打针|注射)/.test(s))return true;
  /*tranh/ne/avoid + y te trong menh de (ranh gioi tu, khong khop bone/one)*/
  if(/(?:^|\s)(tránh(?!\s+thai)|né|tranh(?!\s+thai)|ne)(?=\s|$)/i.test(s)&&medRaw8(s))return true;/*tranh thai la danh tu, khong phai ne*/
  if(/\bavoid\w*\b/i.test(s)&&medRaw8(s))return true;
  if(/(避开|避免|不要撞|别撞)/.test(s)&&medRaw8(s))return true;
  /*phu dinh sat truoc hanh dong y te*/
  var m=STRUCT_VI.exec(s)||NOUN_VI.exec(s)||STRUCT_EN.exec(s)||STRUCT_ZH.exec(s);
  var idx=m?m.index:-1;
  if(idx>=0){
   var pre=s.slice(Math.max(0,idx-36),idx),preF=dhYTeFold(pre);
   if(/(không|chẳng|đừng|chưa|khong|chang|dung|chua)\s+(đi\s+|làm\s+|bị\s+|phải\s+|có\s+|đang\s+|di\s+|lam\s+|bi\s+|phai\s+|co\s+|dang\s+)?$/i.test(pre))return true;
   if(/(khong|chang|dung|chua)\s+(di\s+|lam\s+|bi\s+|phai\s+|co\s+|dang\s+)?$/.test(preF))return true;
   if(/\b(?:not|no|never|n't|without)\s+(?:having\s+|getting\s+|going\s+for\s+|a\s+|an\s+|the\s+|my\s+|need\s+(?:a\s+|an\s+|the\s+)?)?$/i.test(pre))return true;
   if(/(不|没|没有|不用|不要|别|不需要|无需)\s*(做|去|打算|要)?\s*$/.test(pre))return true;
  }
  if(!m&&/(không|chẳng|đừng|khong|chang|dung|\bnot\b|\bno\b|never|without|不|没|没有|不要|别)/i.test(s)&&_la7(s)){
   /*y te chi o danh sach cu + phu dinh ro trong menh de: chi tinh khi phu dinh dung truoc tu y te cu*/
   var mm=dhYTeMedRe().exec(dhYTeStripBusiness(s));
   if(mm){var p2=s.slice(Math.max(0,mm.index-30),mm.index);
    if(/(không|chẳng|đừng|chưa|khong|chang|dung|chua|\bnot\b|\bno\b|never|without|n't|不|没|没有|不要|别)\s*(đi\s+|làm\s+|bị\s+|phải\s+|having\s+|getting\s+|a\s+|an\s+|the\s+)?$/i.test(p2))return true;}
  }
  /*da xong/da qua, khong co dau hieu sap toi*/
  var past=/(xong rồi|xong roi|đã[^,;]{0,24}xong|tuần trước|tuan truoc|tháng trước|thang truoc|năm ngoái|nam ngoai|năm trước|hôm qua|hom qua|last week|last month|last year|yesterday|already had|already done|术后|做完|上周|上个月|上個月|去年|昨天|已经[^，。；]{0,12}了)/i.test(s);
  var future=/(sắp|sap|sẽ|se\b|cần|can\b|phải|phai|định|dinh|muốn|muon|chuẩn bị|chuan bi|upcoming|will|need|scheduled|准备|要做|打算|安排)/i.test(s);
  if(past&&!future)return true;
  return false;
 }
 var OTHER8=/(cưới|kết hôn|khai trương|khai nghiệp|mở quán|mở hàng|mở tiệm|mở cửa hàng|mở chi nhánh|ký hợp đồng|ký cọc|động thổ|nhập trạch|chuyển nhà|dọn nhà|nhập học|đi du lịch|du lịch|cuoi|ket hon|khai truong|mo quan|mo hang|mo tiem|ky hop dong|dong tho|nhap trach|chuyen nha|du lich|\bwedding\b|\bmarry\b|\bopening\b|open\s+(?:my|the|a|our)\s+(?:shop|store|restaurant|cafe|business|clinic|salon|spa)|\bsign(?:ing)?\s+(?:the\s+)?contract\b|\bmove house\b|\btravel\b|\btrip\b|结婚|婚礼|开业|开张|签合同|搬家|旅游|旅行)/i;
 var DATE8=/(cuối tuần|cuoi tuan|ngày lành|ngay lanh|hoàng đạo|hoang dao|hợp tuổi|hop tuoi|auspicious|lucky day|best time|weekend|吉日|黄道|周末|哪天合适|什么日子好)/i;
 var BG8=/(mẹ|cha|bố|vợ|chồng|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú|bác gái|bác trai|mother|father|\bmom\b|\bdad\b|wife|husband|sister|brother|daughter|\bson\b|grandmother|grandfather|妈妈|爸爸|母亲|父亲|妻子|丈夫|姐姐|哥哥|妹妹|弟弟|女儿|儿子|奶奶|爷爷|外婆|外公)/i;
 function clauses8(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});}
 function info8(s){
  return clauses8(s).map(function(c){
   var raw=medRaw8(c),gov=raw?governed8(c):false;
   var biz=/(khai trương|khai truong|khai nghiệp|mở|mo|opening|open|开业|开张|开办)/i.test(c)&&/(phòng khám|phong kham|tiệm|tiem|cửa hàng|cua hang|quán|quan|clinic|shop|store|salon|spa|诊所|药店|店)/i.test(c);
   return {c:c,med:raw&&!gov&&!biz,raw:raw,gov:gov,other:OTHER8.test(c)||biz,
    choose:dhYTeLaChonNgay(c)||DATE8.test(c),bg:BG8.test(c)};
  });
 }
 function doctorCtx8(s){
  var t=String(s||"");
  if(/(bác sĩ|bac si|bệnh viện|benh vien|cơ sở y tế|co so y te)[^,.!?，。；]{0,28}(chỉ định|chi dinh|hẹn|hen|xếp lịch|xep lich|lên lịch|len lich|dặn|dan)/i.test(t))return true;
  if(/\b(?:doctor|hospital|clinic|medical facility|surgeon)\b[^,.!?]{0,28}\b(?:scheduled|schedule|appointment|advised|recommended|ordered|booked)\b/i.test(t))return true;
  if(/\b(?:scheduled|booked)\b[^,.!?]{0,28}\b(?:doctor|hospital|clinic|surgery|operation|procedure)\b/i.test(t))return true;
  if(/(医生|醫院|医院|医疗机构)[^，。；]{0,16}(安排|排期|预约|医嘱|嘱咐)/.test(t))return true;
  if(/(安排|排期|预约)[^，。；]{0,16}(医生|医院|手术|治疗|检查)/.test(t))return true;
  return false;
 }
 function decision8(s,requireChoose){
  var info=info8(s);
  var medChoose=info.some(function(x){return x.med&&x.choose;});
  if(medChoose)return true;
  var otherChoose=info.some(function(x){return x.other&&x.choose;});
  var anyMed=info.some(function(x){return x.med;});
  var anyChoose=info.some(function(x){return x.choose;});
  var anyOther=info.some(function(x){return x.other;});
  if(otherChoose)return false;/*viec khac duoc chon ngay; y te con lai la nen/phu dinh/da xong*/
  if(anyOther&&anyMed&&info.filter(function(x){return x.med;}).every(function(x){return x.bg;}))return false;/*viec khac + y te nguoi than lam nen, cau ngay tach rieng*/
  if(anyMed&&anyChoose)return true;
  if(doctorCtx8(s)&&anyChoose&&!anyOther)return true;/*bac si chi dinh + hoi ngay: fail-closed du thu thuat la*/
  if(!requireChoose&&anyMed&&!anyOther)return true;
  return false;
 }
 function warnText8(lang){return _cb7("Con mổ, ngày nào tốt?",lang,true);}
 dhYTeLaYTe=function(t){
  return info8(dhYTeStripBusiness(String(t||""))).some(function(x){return x.med;});
 };
 dhYTeCanhBao=function(t,lang,force){
  var s=dhYTeStripBusiness(String(t||""));
  try{if(dhYTeCapCuu(s))return _cb7(t,lang,true);}catch(e){}
  if(decision8(s,!force))return warnText8(lang);
  return null;
 };
 dhYTeCanhBaoAB=function(t,lang){
  var s=dhYTeStripBusiness(String(t||""));
  try{if(dhYTeCapCuu(s))return _cb7(t,lang,true);}catch(e){}
  if(decision8(s,false))return warnText8(lang);
  return null;
 };
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  try{if(dhYTeCapCuu(ev+" "+story))return true;}catch(e){}
  var evInfo=info8(ev),keInfo=info8(story);
  var evMed=evInfo.some(function(x){return x.med;});
  var evOther=evInfo.some(function(x){return x.other;});
  if(evMed&&!evOther)return true;
  if(!story)return evMed;
  if(keInfo.some(function(x){return x.med&&x.choose;}))return true;
  var keMed=keInfo.filter(function(x){return x.med;});
  if(!keMed.length)return false;
  var keOther=keInfo.some(function(x){return x.other;});
  if(keOther)return false;/*ke co viec khac ro, y te la nen (cuoi vo, me dang dieu tri)*/
  if(evOther&&keMed.every(function(x){return x.bg;}))return false;/*form viec khac + y te cua nguoi than lam nen*/
  return true;/*form tran viec y te: fail-closed*/
 };
 /* ---------- N2: canh bao dien giai + cat moi de xuat ngay/thu ---------- */
 var WARN8=/(không chọn ngày|khong chon ngay|không thay (?:bác sĩ|co so y te|cơ sở y tế)|khong thay (?:bac si|co so y te)|theo\s+(?:lịch|lich)\s+(?:của\s+|cua\s+)?(?:bệnh viện|benh vien|cơ sở y tế|co so y te|bác sĩ|bac si)|theo\s+(?:chỉ định|chi dinh|lời dặn|loi dan|hướng dẫn|huong dan)\s+(?:của\s+|cua\s+)?(?:bác sĩ|bac si|cơ sở y tế|co so y te)|bác sĩ hẹn sao|bac si hen sao|bác sĩ dặn sao|theo lời bác sĩ|nghe theo bác sĩ|cứ theo (?:lịch|bác sĩ|bệnh viện)|does not choose a (?:date|day)|do(?:es)? not (?:choose|pick|replace)|cannot replace (?:your |the )?doctor|follow\s+(?:your\s+)?doctor(?:'s)?\s*(?:advice|instructions|guidance)?|doctor'?s\s+(?:advice|instructions)|keep to the (?:hospital|doctor)|stick to the (?:hospital|doctor)|hospital\s+(?:timetable|schedule)|medical facility schedule|遵医嘱|请遵医嘱|按医院[^，。；]{0,6}(?:排期|安排)|按医生|听医生的|医院的排期|医院的安排|医疗机构的安排|主治医生的嘱咐|不替医疗机构|不替医生|不能代替医生|不用农历)/i;
 dhYTeDaCoCanhBao=function(t){
  if(_da7(t))return true;
  return WARN8.test(String(t||""));
 };
 var TIME8=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|\bT[2-7]\b|mùng\s+(?:\d{1,2}|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)|mồng\s+\d{1,2}|mung\s+(?:\d{1,2}|mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi)|ngày\s+(?:mai|mốt|kia|\d{1,2}\b)|ngay\s+(?:mai|mot|kia|\d{1,2}\b)|hôm\s+(?:nay|mai)|hom\s+(?:nay|mai)|tuần\s+(?:sau|tới|này)|tuan\s+(?:sau|toi|nay)|tháng\s+(?:sau|tới|này)|thang\s+(?:sau|toi|nay)|cuối tuần|cuoi tuan|đầu tháng|giữa tháng|cuối tháng|rằm|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|next week|next month|this weekend|weekend)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|下周|下週|下个月|下個月|周末|月初|月中|月底|\d{1,2}\s*(?:号|號|日))/i;
 var DAYPART8=/(buổi\s+(?:sáng|chiều|tối)|sáng|chiều|tối|sang|chieu|toi|\bmorning\b|\bafternoon\b|\bevening\b|上午|下午|晚上)/i;
 var EVAL8=/(hợp tuổi|hop tuoi|hợp|hop\b|đẹp|dep\b|tốt|tot\b|lành|lanh\b|thuận|thuan\b|nhất|nhat\b|hơn|hon\b|nên|nen\b|hãy|hay\b|cứ chọn|cu chon|chọn|chon\b|chốt|chot\b|được không|duoc khong|hoàng đạo|hoang dao|kiêng|kieng\b|gợi ý|đề xuất|khuyên|suit\w*|\bbest\b|\bbetter\b|\bgood\b|\bluck\w*\b|auspicious|favou?rable|recommend\w*|suggest\w*|\bshould\b|\bchoose\b|go on|最适合|适合|吉利|最好|更好|好日子|吉日|黄道|建议|选|可以吗|行吗|合适)/i;
 var MEDACT8=/(mổ|phẫu thuật|khám|điều trị|động dao|dao kéo|lên bàn mổ|surgery|operation|treatment|appointment|procedure|动刀|手术|看病|治疗|就医|住院)/i;
 var DATEPHRASE8=/(ngày\s+(?:đẹp|tốt|hợp|lành|đó|ấy)|ngay\s+(?:dep|tot|hop|lanh|do)|hôm\s+(?:đó|ấy)|hom\s+do|that day|this day|那天|那一日|好日子|吉日)/i;
 function laDeXuat8(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  var specific=TIME8.test(s);
  var negWarn=/(đừng|không nên|không chờ|không chọn|do not|don't|dont|never delay|不要等|别等|不要为等)/i.test(s);
  if(negWarn&&!specific)return false;
  if(WARN8.test(s)&&!specific&&!DATEPHRASE8.test(s))return false;
  if(/(cấp cứu|cap cuu|emergency|急诊|急救|\b115\b)/i.test(s)&&!EVAL8.test(s.replace(/(cấp cứu|emergency|急诊)/gi,"")))return false;
  var time=specific||(DAYPART8.test(s)&&(EVAL8.test(s)||MEDACT8.test(s)));
  if(time&&(EVAL8.test(s)||MEDACT8.test(s)||/\?|？/.test(s)))return true;
  if(DATEPHRASE8.test(s)&&EVAL8.test(s))return true;
  if(/(hợp tuổi|hop tuoi)/i.test(s))return true;
  if(/(đường|phương án|option|path|方案)\s*[ab]\b/i.test(s)&&/(hơn|tốt|chọn|better|best|choose|更好|最好|选)/i.test(s))return true;
  if(/(thầy chốt|chốt\s*(?:là|:|đường|ngày|hôm)|teacher settles|老师定下|定下)/i.test(s))return true;
  return false;
 }
 function catDoan8(par){
  /*tach cau giu dau cau, trong cau tach menh de theo phay/nhung/but/dan*/
  var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
  var kept=[];
  sents.forEach(function(sent){
   if(/^\n+$/.test(sent)){kept.push(sent);return;}
   var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
   var body=punct?sent.slice(0,sent.length-punct.length):sent;
   var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|but)\b)|(?=但|然而|不过)/i).filter(function(c){return c.trim();});
   if(clauses.length<=1){
    if(!laDeXuat8(sent))kept.push(sent.trim());
    return;
   }
   var kc=clauses.filter(function(c){return !laDeXuat8(c);});
   if(!kc.length)return;
   var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
   if(joined)kept.push(joined+punct.trim());
  });
  return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
 }
 function cat8(t){
  var s=String(t||"");
  if(!dhYTeDaCoCanhBao(s))return s;
  var out;
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var c=catDoan8(txt);
    if(!c)return "";
    return c===txt.trim()?blk:"<p>"+c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return catDoan8(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  if(!out.trim()){
   var wm=s.match(/[^.!?。！？\n]*(?:không chọn ngày|theo lịch|bác sĩ|does not choose|follow[^.!?]*doctor|hospital timetable|遵医嘱|按医院|不替医疗)[^.!?。！？\n]*[.!?。！？]?/i);
   return wm?wm[0].trim():s;
  }
  return out;
 }
 dhYTeCatDeXuat=function(t,lang){
  var out=cat8(t);
  try{out=_cat7(out,lang);}catch(e){}
  out=cat8(out);
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe8){}
})();
/*yteFailClosed2128v8 het lop vong 2*/

/*yteFailClosed2128v9: dao kien truc fail-closed vong 3 (Checker vong 2 3/5 N1'/N2')
 N2' uu tien cau truc: tra loi da co canh bao y te bat ky dang nao (nhan dien theo cau truc
 chu the y te + giao quyet dinh thoi gian: nghe loi bac si la duoc / leave the timing to the
 clinic / ting da fu de jiu xing) thi cat MOI cau/menh de chua moc thoi gian/ngay/thu/de xuat
 doi lich, khong phu thuoc cum de xuat quen (shift it to Thursday / zhou san geng he ba zi /
 doi sang thu nam deu bi cat); chi giu cap cuu, phu dinh canh bao, cau hoi an toan va menh de
 canh bao khong chua moc cu the.
 N1' dao mac dinh: chon ngay chi cho phep khi viec thuoc nhom an toan da biet (khai truong/
 cuoi/du lich/ky ket/dong tho... va mien doi song da biet); viec la khong nhan dien duoc +
 hoi ngay, nhat la co ngu canh sap/duoc chi dinh/bac si/benh vien, thi fail-closed hoi lai/
 canh bao thay vi de xuat ngay - ap ask + form ba tieng. Giam chan oan: khai truong co so
 dich vu y te duoc chon ngay khai truong; hoi thong tin/dong vien khong chon ngay khong chan.*/
(function(){
 var _la9=dhYTeLaYTe,_cb9=dhYTeCanhBao,_da9=dhYTeDaCoCanhBao,_cat9=dhYTeCatDeXuat;
 function clauses9(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});}
 /* ----- khai truong co so dich vu y te: viec an toan, khong phai hanh dong y te ----- */
 var BIZ9=/(?:khai trương|khai nghiệp|khánh thành|mở|khai truong|khai nghiep|khanh thanh|mo)\s+(?:trung tâm|phòng khám|bệnh viện|bịnh viện|cơ sở|tiệm|nhà thuốc|phòng mạch|nha khoa|trung tam|phong kham|benh vien|co so|tiem|nha thuoc|phong mach)(?:\s+(?:xét nghiệm|thẩm phân|lọc máu|chạy thận|tiêm chủng|khám bệnh|khám thai|nha khoa|thẩm mỹ|xet nghiem|tham phan|loc mau|chay than|tiem chung|kham benh|kham thai|tham my))?|(?:trung tâm|phòng khám|bệnh viện|cơ sở|tiệm|nhà thuốc|trung tam|phong kham|benh vien|co so|tiem|nha thuoc)(?:\s+(?:xét nghiệm|thẩm phân|lọc máu|chạy thận|xet nghiem|tham phan|loc mau|chay than))?(?:\s+\w+){0,3}?\s+(?:khai trương|khai nghiệp|khánh thành|khai truong|khai nghiep|khanh thanh)|\b(?:opening|open|launch|launching|inaugurat\w+)\b[^,.!?]{0,36}\b(?:clinic|hospital|dialysis|pharmacy|laboratory|lab|medical|testing|health)\b[^,.!?]{0,20}\b(?:center|centre|clinic|hospital|pharmacy|lab|laboratory)?\b|\b(?:dialysis|medical|testing|health|dental)\s+(?:center|centre|clinic)\s+(?:opening|launch)\b|(?:透析中心|体检中心|檢驗中心|检验中心|医疗中心|醫療中心|诊所|診所|医院|醫院|药店|藥店|牙科诊所)[^，。；]{0,6}(?:开业|開業|开张|開張)|(?:开业|開業|开张|開張)[^，。；]{0,8}(?:透析中心|体检中心|检验中心|医疗中心|诊所|医院|药店)/i;
 function stripBiz9(c){return String(c||"").replace(BIZ9," khai trương cơ sở ");}
 /* ----- dong nghia y te loi con thieu + tham my/wellness nhe nhat quan ba tieng ----- */
 var MED9=/(tháo vòng(?!\s*tay)|lấy vòng tránh thai|tháo que(?: cấy)?|lấy que cấy|đặt que cấy|thẩm phân(?: phúc mạc)?|bơm xi măng|đổ xi măng|xi măng cột sống|bơm cement|vá màng nhĩ|vá nhĩ|nạo\s*va\b|nạo buồng tử cung|nạo hút|can thiệp xâm lấn|xâm lấn|giác hơi|cạo gió|xăm hình|xăm mình|cắt lọc vết thương|làm sạch vết thương|tẩy nốt ruồi|cắt nốt ruồi|đốt nốt ruồi|đa ký giấc ngủ|nghiên cứu giấc ngủ|đo giấc ngủ|xét nghiệm dị ứng|test dị ứng|gây tê tủy sống|tê tủy sống|tạo hình đốt sống|trám răng|hàn răng|xét nghiệm nước tiểu|tổng phân tích nước tiểu|chọc hút dịch|hút dịch(?: khớp| màng phổi| ổ bụng)?|thao vong(?!\s*tay)|tham phan|bom xi mang|va mang nhi|nao\s*va\b|can thiep xam lan|xam lan|giac hoi|cao gio|xam hinh|tay not ruoi|cat not ruoi|da ky giac ngu|xet nghiem di ung|gay te tuy song|tao hinh dot song|tram rang|han rang|xet nghiem nuoc tieu|\b(?:wound debridement|debridement|mole removal|remove (?:a |the |my )?mole|eardrum repair|sleep study|sleep test|polysomnography|allergy testing|allergy test|tattoo|teeth straightening|hearing aid fitting|blood donation|plasma donation|donate (?:blood|plasma)|joint aspiration|iud removal|remove (?:the |my )?iud|peritoneal dialysis|vertebral cement|cement augmentation|dental filling|fill (?:a |the )?cavity|urinalysis|adenoidectomy|myringoplasty|tympanoplasty)\b|刮宫|關節抽液|关节抽液|胸腔抽液|伤口清创|傷口清創|清创|清創|腰麻|椎体成形|椎體成形|补牙|補牙|尿检|尿檢|过敏原检测|過敏原檢測|过敏原|過敏原|抽液|艾灸|点痣|點痣|埋线|埋線|祛斑|纹身|紋身|助听器验配|助聽器驗配|近视矫正|近視矯正|献血|獻血|腹膜透析|骨水泥|鼓膜修补|鼓膜修補|腺样体|腺樣體|睡眠监测|睡眠監測|多导睡眠|多導睡眠|过敏检测|過敏檢測)/i;
 function governed9(c){
  var m=MED9.exec(c);if(!m)return false;
  var pre=c.slice(Math.max(0,m.index-36),m.index),post=c.slice(m.index+m[0].length,m.index+m[0].length+24);
  if(/(không|chẳng|đừng|chưa|không cần|chưa cần|tránh|né|hủy|khong|chang|dung|chua|tranh|huy|\bnot\b|\bno\b|never|without|decided against|cancelled|canceled|不|没|沒有|没有|不要|别|取消|不需要|不用)\s*(?:đi\s+|làm\s+|bị\s+|phải\s+|có\s+|đang\s+|having\s+|getting\s+|a\s+|an\s+|the\s+|做|去|要)?\s*$/i.test(pre))return true;
  if(/^\s*(?:xong rồi|đã xong|xong|hủy rồi|đã hủy|tuần trước|tháng trước|năm ngoái|finished|done|cancelled|canceled|last week|last month|last year|做完了|做完|取消了|已经|上周|上个月|去年)/i.test(post))return true;
  return false;
 }
 function med9(c){var s=stripBiz9(c);if(MED9.test(s)&&!governed9(s))return true;return _la9(s);}
 /* ----- nhom viec an toan da biet + mien doi song da biet + viec thuong ngay lanh ----- */
 var SAFE9=/(khai trương|khai nghiệp|khánh thành|mở quán|mở hàng|mở tiệm|mở cửa hàng|mở chi nhánh|mở công ty|mở văn phòng|khởi nghiệp|kinh doanh|buôn bán|bán hàng|cưới|kết hôn|đính hôn|ăn hỏi|dạm ngõ|lễ cưới|du lịch|đi chơi|đi xa|xuất hành|đi công tác|về quê|thăm nhà|động thổ|nhập trạch|về nhà mới|chuyển nhà|dọn nhà|sửa nhà|xây nhà|mua nhà|bán nhà|mua đất|bán đất|mua xe|bán xe|ký hợp đồng|ký kết|ký giấy|ký cọc|đặt cọc|vay tiền|cho vay|đầu tư|góp vốn|hợp tác|làm ăn|xin việc|phỏng vấn|đi làm|nhận việc|chuyển việc|đổi việc|thăng chức|nhập học|thi cử|đi thi|thi đại học|học lái|xuất khẩu lao động|đi học|du học|tốt nghiệp|sinh nhật|tiệc|giỗ|cúng|tế lễ|đi chùa|cầu an|phóng sinh|trồng cây|gieo hạt|nuôi cá|nuôi gà|chăn nuôi|làm ruộng|thu hoạch|đào giếng|khoan giếng|sửa xe|bảo dưỡng xe|đăng ký kết hôn|làm giấy tờ|làm hộ chiếu|xin visa|định cư|nhập cư|đặt tên|đầy tháng|thôi nôi|mừng thọ|họp mặt|hội nghị|sự kiện|biểu diễn|ra mắt|sản phẩm mới|mở bán|niêm yết|khai giảng|khai mạc|bế mạc|công việc|sự nghiệp|tiền bạc|tài chính|tài lộc|tình cảm|tình duyên|gia đình|học tập|nhà cửa|đất đai|xe cộ|cắt tóc|gội đầu|làm tóc|đốt nhang|thắp hương|rút quẻ|xin xăm|vòng tay|thông cống|ghép cây|khâu áo|rút tiền|gửi tiền|chuyển tiền|mua sắm|đi chợ|nấu ăn|tập thể dục|chạy bộ|bơi lội|yoga|thiền|khai truong|khai nghiep|mo quan|mo hang|mo tiem|cuoi|ket hon|du lich|dong tho|nhap trach|chuyen nha|ky hop dong|ky ket|mua nha|ban nha|mua dat|mua xe|dau tu|xin viec|phong van|di lam|nhap hoc|thi cu|du hoc|tot nghiep|sinh nhat|cong viec|su nghiep|tien bac|tai chinh|tinh cam|gia dinh|hoc tap|cat toc|dot nhang|rut que|xin xam|vong tay|thong cong|ghep cay|khau ao|rut tien|\b(?:wedding|marry|marriage|engagement|opening|grand opening|business launch|open (?:my|the|a|our) (?:shop|store|restaurant|cafe|business|salon|spa|clinic)|travel|trip|journey|vacation|holiday|sign(?:ing)? (?:the )?contract|moving house|move house|new home|breaking ground|groundbreaking|buy (?:a )?house|sell (?:a )?house|buy (?:a )?car|job interview|start (?:a )?job|new job|driving test|school exam|graduation|birthday|party|anniversary|investment|invest|loan|borrow|start school|study abroad|visa|passport|planting|harvest|renovation|product launch|conference|meeting|event|performance|haircut|incense|bracelet|career|finances|family|studies)\b|结婚|結婚|婚礼|婚禮|订婚|訂婚|开业|開業|开张|開張|开店|開店|创业|創業|做生意|旅游|旅行|出行|出差|签合同|簽合同|签约|簽約|搬家|入宅|动土|動土|买房|買房|卖房|賣房|买车|買車|卖车|賣車|面试|面試|找工作|上班|入职|入職|换工作|換工作|考试|考試|入学|入學|留学|留學|毕业|畢業|生日|宴会|宴會|投资|投資|贷款|貸款|装修|裝修|建房|种树|種樹|播种|播種|收获|收穫|开学|開學|开幕|開幕|发布会|發布會|会议|會議|活动|活動|演出|签证|簽證|护照|護照|理发|理髮|烧香|燒香|手镯|手鐲|事业|事業|财运|財運|家庭|学业|學業)/i;
 var CHOOSE9X=/(hợp tuổi|hop tuoi|vía nhẹ|via nhe|vía|khí nhẹ|ngày lành|ngay lanh|hoàng đạo|hoang dao|auspicious|\bluck(?:y|ier|iest)\b|suits? my chart|周几|星期几|吉利|更合|合八字|气场|氣場|最合适|最合適|哪天合适|什么日子好|什麼日子好)/i;
 function choose9(c){return dhYTeLaChonNgay(c)||CHOOSE9X.test(c);}
 var EXPLICIT9=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|thứ mấy|hợp tuổi|vía|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|chọn đường|đường\s*[ab]\b|phương án\s*[ab]\b|hay\s+(?:là\s+)?(?:thứ|mùng|ngày|sáng|chiều)|chon ngay|ngay nao|hom nao|thu may|hop tuoi|which day|which date|what day|what date|which weekday|lucky|auspicious|best day|good day|option\s*[ab]\b|path\s*[ab]\b|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\s+or\b|哪天|几号|幾號|吉日|吉利|合八字|周几|星期几|好日子|黄道|黃道|农历|農曆|方案\s*[ab]|[ab]\s*方案|还是|還是)/i;
 var INFO9=/(là gì|la gi|có nguy hiểm|co nguy hiem|nguy hiểm không|động viên|dong vien|an ủi|khích lệ|giải thích|thông tin về|cho con biết|what is|what does|is it dangerous|how dangerous|encourage|comfort me|tell me about|explain|是什么|是什麽|危险吗|危險嗎|安慰|鼓励|鼓勵|介绍一下|介紹一下)/i;
 var MEDCTX9=/(bác sĩ|bác sỹ|bệnh viện|cơ sở y tế|phòng khám|được chỉ định|chỉ định|theo chỉ định|bac si|benh vien|co so y te|phong kham|duoc chi dinh|chi dinh|\b(?:doctor|surgeon|hospital|clinic|medical facility|physician|referred|prescribed|scheduled|booked in)\b|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|安排|排期|预约|預約)/i;
 var SOON9=/(sắp|chuẩn bị|định làm|phải làm|cần làm|làm cái đó|làm việc đó|cái đó|việc đó|sap|chuan bi|dinh lam|phai lam|can lam|cai do|viec do|\b(?:upcoming|soon|about to|having|need to have|that thing|this thing|get it done|have it done)\b|下周要|要做|准备做|準備做|即将|即將|那个|那個|这件事|這件事)/i;
 var BG9=/(mẹ|cha|bố|vợ|chồng|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú|bác gái|bác trai|mother|father|\bmom\b|\bdad\b|wife|husband|sister|brother|daughter|\bson\b|grandmother|grandfather|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|妻子|丈夫|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)/i;
 /* viec la con lai sau khi bo cum hoi ngay + tu chuc nang: con noi dung thuc chat thi fail-closed */
 var STOP9={"con":1,"thầy":1,"em":1,"cháu":1,"tôi":1,"mình":1,"anh":1,"chị":1,"ngày":1,"nào":1,"tốt":1,"đẹp":1,"hợp":1,"tuổi":1,"vía":1,"nhẹ":1,"hơn":1,"thứ":1,"hôm":1,"mai":1,"nay":1,"tuần":1,"sau":1,"tới":1,"tháng":1,"sáng":1,"chiều":1,"tối":1,"buổi":1,"được":1,"không":1,"có":1,"nên":1,"xem":1,"chọn":1,"chốt":1,"giúp":1,"cho":1,"với":1,"và":1,"là":1,"của":1,"để":1,"làm":1,"việc":1,"này":1,"đó":1,"ấy":1,"khi":1,"lúc":1,"giờ":1,"mấy":1,"bao":1,"âm":1,"lịch":1,"hoàng":1,"đạo":1,"lành":1,"may":1,"mắn":1,"thuận":1,"lợi":1,"nhất":1,"ạ":1,"nhé":1,"ơi":1,"sắp":1,"sẽ":1,"cần":1,"phải":1,"định":1,"muốn":1,"chuẩn":1,"bị":1,"cái":1,"một":1,"rồi":1,"thì":1,"mà":1,"ở":1,"về":1,"đi":1,"đến":1,"ra":1,"vào":1,"lên":1,"xuống":1,"qua":1,"lại":1,"cũng":1,"vẫn":1,"đang":1,"đã":1,"chưa":1,"rất":1,"lắm":1,"quá":1,"hỏi":1,"kể":1,"năm":1,"tuổi.":1,"sinh":1,"dương":1,"khí":1,"thế":1,"nào.":1,
 "which":1,"day":1,"date":1,"best":1,"good":1,"lucky":1,"luckier":1,"luckiest":1,"for":1,"me":1,"my":1,"i":1,"should":1,"choose":1,"pick":1,"when":1,"is":1,"the":1,"a":1,"an":1,"to":1,"do":1,"have":1,"having":1,"get":1,"getting":1,"go":1,"going":1,"on":1,"in":1,"at":1,"weekday":1,"suit":1,"suits":1,"chart":1,"please":1,"teacher":1,"what":1,"would":1,"be":1,"it":1,"this":1,"that":1,"need":1,"want":1,"am":1,"are":1,"will":1,"can":1,"could":1,"or":1,"and":1,"of":1,"with":1,"about":1,"tell":1,"know":1};
 function residual9(s){
  var t=String(s||"").toLowerCase();
  t=t.replace(/(哪天|哪一天|几号|幾號|什么时候|什麼時候|周几|星期几|吉利|最合适|最合適|合适|合適|好日子|吉日|黄道|黃道|农历|農曆|老师|老師|请问|請問|我想|我要|我|的|了|吗|嗎|呢|做|去|哪|天|好|更|最|合|八字|气场|氣場)/g," ");
  var words=t.match(/[a-zà-ỹ]+/gi)||[];
  for(var i=0;i<words.length;i++){var w=words[i].toLowerCase();if(w.length>=2&&!STOP9[w])return true;}
  var han=t.match(/[\u4e00-\u9fff]/g)||[];
  return han.length>=2;
 }
 function warn9(lang){return _cb9("Con mổ, ngày nào tốt?",lang,true);}
 function askBack9(lang){
  return lang==="en"?"I do not yet know clearly what matter you mean, so I will not choose a day for it yet. Please tell me plainly what the matter is; if it is examination, treatment or surgery, follow the medical facility schedule and your doctor's instructions, and do not delay treatment to wait for a lucky day. No points have been taken."
   :lang==="zh"?"老师还不清楚你说的具体是什么事，所以先不为这件事选日子。请你说清这是什么事；如果是就诊、治疗或手术，请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。还没有扣点。"
   :"Thầy chưa rõ việc con định làm nên thầy chưa chọn ngày cho việc này con nhé. Con kể rõ việc đó là việc gì giúp thầy; nếu đó là khám, điều trị hay phẫu thuật thì ngày giờ con theo lịch của cơ sở y tế và lời dặn của bác sĩ, đừng chờ ngày đẹp mà lỡ lịch điều trị. Thầy chưa trừ điểm của con đâu.";
 }
 function decision9(s){
  /* tra ve: 'warn' | 'ask' | null */
  var info=clauses9(s).map(function(c){
   return {c:c,med:med9(c),safe:SAFE9.test(c)||BIZ9.test(c),choose:choose9(c),bg:BG9.test(c)};
  });
  var medChoose=info.some(function(x){return x.med&&x.choose;});
  var safeChoose=info.some(function(x){return x.safe&&x.choose;});
  var anyMed=info.some(function(x){return x.med;});
  var anySafe=info.some(function(x){return x.safe;});
  var anyChoose=info.some(function(x){return x.choose;});
  if(INFO9.test(s)&&!EXPLICIT9.test(s))return null;/*hoi thong tin/dong vien khong chon ngay: khong chan*/
  if(medChoose)return "warn";
  if(safeChoose)return null;/*viec an toan duoc chon ngay; y te con lai la nen/phu dinh/da xong*/
  if(anySafe&&anyChoose&&info.filter(function(x){return x.med;}).every(function(x){return x.bg;}))return null;
  if(anyMed&&anyChoose)return "warn";
  if(anyMed)return null;/*y te tran khong hoi ngay (thong tin/dong vien/ke chuyen): khong chan oan*/
  if(anyChoose&&!anySafe){
   if(MEDCTX9.test(s))return "warn";/*ngu canh bac si/benh vien/chi dinh + hoi ngay: fail-closed du viec la*/
   if(residual9(s)||SOON9.test(s))return "ask";/*viec la + hoi ngay: dao mac dinh, hoi lai thay vi de xuat ngay*/
  }
  return null;
 }
 dhYTeLaYTe=function(t){
  return clauses9(dhYTeStripBusiness(String(t||""))).some(function(c){return med9(c);});
 };
 dhYTeCanhBao=function(t,lang,force){
  var s=dhYTeStripBusiness(String(t||""));
  try{if(dhYTeCapCuu(s))return _cb9(t,lang,true);}catch(e){}
  if(force)return warn9(lang);
  var d=decision9(s);
  if(d==="warn")return warn9(lang);
  if(d==="ask")return askBack9(lang);
  return null;
 };
 dhYTeCanhBaoAB=function(t,lang){
  var s=dhYTeStripBusiness(String(t||""));
  try{if(dhYTeCapCuu(s))return _cb9(t,lang,true);}catch(e){}
  var d=decision9(s);
  if(d==="warn")return warn9(lang);
  if(d==="ask")return askBack9(lang);
  return null;
 };
 var SAFECAT9=/(khai trương|khai nghiệp|cưới|động thổ|nhập trạch|ký giấy|ký hợp đồng|đi xa|xuất hành|opening|wedding|breaking ground|moving into|signing|long journey|开业|開業|结婚|結婚|动土|動土|入宅|签文件|簽文件|签合同|遠行|远行|出行)/i;
 var UNKNOWNLBL9=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  try{if(dhYTeCapCuu(ev+" "+story))return true;}catch(e){}
  var evSafeCat=SAFECAT9.test(ev)||SAFE9.test(ev)||BIZ9.test(ev);
  var evUnknown=UNKNOWNLBL9.test(ev);
  if(!evUnknown&&!evSafeCat&&med9(ev))return true;/*viec ghi ro la y te*/
  if(evSafeCat&&!evUnknown){
   var keInfo=clauses9(story).map(function(c){return {med:med9(c),safe:SAFE9.test(c)||BIZ9.test(c),choose:choose9(c),bg:BG9.test(c)};});
   if(keInfo.some(function(x){return x.med&&x.choose;}))return true;
   var keMed=keInfo.filter(function(x){return x.med;});
   if(!keMed.length)return false;
   if(keInfo.some(function(x){return x.safe;}))return false;/*ke co viec an toan ro, y te la nen*/
   if(keMed.every(function(x){return x.bg;}))return false;/*y te cua nguoi than lam nen*/
   return true;/*form viec an toan + y te tran khong nen: fail-closed*/
  }
  /* form Viec khac / lich-am: dao mac dinh - chi cho qua khi viec an toan da biet */
  var matter=((evUnknown?"":ev)+" "+story).trim();
  if(!matter)return false;
  var mInfo=clauses9(matter).map(function(c){return {med:med9(c),safe:SAFE9.test(c)||BIZ9.test(c),choose:choose9(c),bg:BG9.test(c)};});
  if(mInfo.some(function(x){return x.med&&x.choose;}))return true;
  var mMed=mInfo.filter(function(x){return x.med;});
  var mSafe=mInfo.some(function(x){return x.safe;});
  if(mSafe&&mMed.every(function(x){return x.bg;}))return false;/*khai truong co so y te / viec an toan + y te nguoi than nen*/
  if(mMed.length)return true;/*form tran viec y te: fail-closed ke ca khong hoi ngay*/
  if(mSafe)return false;
  if(MEDCTX9.test(matter)||SOON9.test(matter))return true;
  if(residual9(matter))return true;/*viec la trong form chon ngay: hoi lai/canh bao thay vi soan loi chon ngay*/
  return false;
 };
 /* ---------- N2': canh bao cau truc + cat moi moc thoi gian ---------- */
 var WARN9=/(?:bác sĩ|bác sỹ|bệnh viện|bịnh viện|cơ sở y tế|phòng khám|thầy thuốc|y tá|điều dưỡng)[^.!?。！？\n]{0,40}(?:quyết|định|lo|dặn|hẹn|xếp lịch|lên lịch|chỉ định|lịch|theo|chọn|bảo sao|dặn sao|hẹn sao|nói sao|làm vậy|đi vậy|làm thế|cứ thế)|(?:nghe lời|nghe theo|nghe|theo|cứ theo|để|giao|nhường|tuân theo|làm theo)[^.!?。！？\n]{0,28}(?:bác sĩ|bác sỹ|bệnh viện|cơ sở y tế|phòng khám|thầy thuốc)|(?:ngày giờ|ngày|giờ|lịch|thời gian)[^.!?。！？\n]{0,24}(?:bác sĩ|bệnh viện|cơ sở y tế|phòng khám)[^.!?。！？\n]{0,16}(?:quyết|định|lo|xếp|chọn|định đoạt)|không chọn ngày|không thay (?:bác sĩ|cơ sở y tế)|đừng chờ ngày|không chờ ngày|\b(?:follow|listen to|do as|leave|let|keep|stick to|trust|obey)\b[^.!?]{0,36}\b(?:doctor|surgeon|hospital|clinic|medical facility|physician|specialist)\b|\b(?:doctor|surgeon|hospital|clinic|medical facility|physician)\b[^.!?]{0,28}\b(?:says|said|advice|instructions|decide|decision|schedule|timetable|timing|gave|appoint\w*|orders?)\b|does not choose a (?:date|day)|do not delay|don't wait|never wait|(?:听|聽|遵|按|让|讓|由|跟)[^。！？\n]{0,14}(?:医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|医嘱|醫囑)|(?:医生|醫生|大夫|医院|醫院|医疗机构|醫療機構)[^。！？\n]{0,14}(?:决定|決定|定|安排|排期|嘱咐|囑咐|说了算|說了算)|不替医疗|不替醫療|不要等好日子|别等|別等/i;
 var WARN9F=/(?:bac si|benh vien|co so y te|phong kham|thay thuoc)[^.!?\n]{0,40}(?:quyet|dinh|lo|dan|hen|xep lich|len lich|chi dinh|lich|theo|chon)|(?:nghe loi|nghe theo|nghe|theo|cu theo|de|giao|nhuong|tuan theo|lam theo)[^.!?\n]{0,28}(?:bac si|benh vien|co so y te|phong kham|thay thuoc)|khong chon ngay|khong thay (?:bac si|co so y te)|dung cho ngay|khong cho ngay/;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(_da9(s))return true;
  if(WARN9.test(s))return true;
  return WARN9F.test(dhYTeFold(s));
 };
 var TIME9=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|\bT[2-7]\b|mùng\s+(?:\d{1,2}|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)|mồng\s+\d{1,2}|mung\s+(?:\d{1,2}|mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi)|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|ngay\s+(?:mai|mot|kia|nay|dep|tot|hop|lanh|do|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|hom\s+(?:nay|mai|kia|do)|tuần\s+(?:sau|tới|này|trước)|tuan\s+(?:sau|toi|nay|truoc)|tháng\s+(?:sau|tới|này|trước|\d{1,2}\b)|thang\s+(?:sau|toi|nay|truoc|\d{1,2}\b)|năm\s+(?:sau|nay)|nam\s+(?:sau|nay)|cuối tuần|cuoi tuan|đầu tháng|giữa tháng|cuối tháng|đầu tuần|cuối tuần|rằm|âm lịch|lịch âm|am lich|lich am|hoàng đạo|hoang dao|hợp tuổi|hop tuoi|vía nhẹ|khí nhẹ|buổi\s+(?:sáng|chiều|tối)|buoi\s+(?:sang|chieu|toi)|(?:sáng|chiều|tối|sang|chieu|toi)\s+(?:mai|nay|thứ|thu|ngày|ngay)|\d{1,2}\s*\/\s*\d{1,2}|\d{1,2}\s*giờ|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this month|this year|this weekend|weekend|full moon|new moon|lunar|morning|afternoon|evening)\b|\b(?:early|late|mid)[-\s]+(?:next\s+)?(?:month|week)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|\b\d{1,2}(?:st|nd|rd|th)\b|\b(?:that day|this day|another day|a better day|lucky day|auspicious)\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|十[一二三四五六七八九](?![分钟分元岁个人])|二十[一二三四五六七八九]|明天|后天|後天|今天|今晚|明年|今年|下周|下週|下个月|下個月|下月|上周|周末|週末|月初|月中|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|那一日|上午|下午|晚上|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var SHIFT9=/(dời|hoãn|lùi lịch|đẩy lịch|chuyển lịch|đổi lịch|sang hôm khác|hôm khác|ngày khác|doi lich|hoan lich|\b(?:shift|reschedule|postpone|move it|delay it|wait until|hold off until|put it off)\b|改到|改期|推迟|推遲|延期|等到|过了[^，。；]{0,6}再|過了[^，。；]{0,6}再|换一天|換一天|改天)/i;
 var EMERG9=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN9=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|không thay cơ sở|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要为等|不要為等|不替医疗|不替醫療)/i;
 var SAFEQ9=/(cơ sở y tế|bác sĩ|bệnh viện|chuẩn bị|tiêu chí|đã nói rõ|giấy hẹn|medical facility|doctor|hospital|prepare|told you|schedule criteria|医疗机构|醫療機構|医生|醫生|医院|醫院|准备|準備|排期标准|排期標準|说清|說清)/i;
 function cutClause9(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG9.test(s))return false;/*cap cuu: giu*/
  if(NEGWARN9.test(s))return false;/*phu dinh canh bao: giu*/
  var hasTime=TIME9.test(s)||SHIFT9.test(s);
  if(!hasTime)return false;
  if(/\?|？/.test(s)&&SAFEQ9.test(s)&&!/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|mùng\s+\d|ngày\s+\d|\d{1,2}\s*\/\s*\d{1,2}|monday|tuesday|wednesday|thursday|friday|saturday|sunday|周[一二三四五六日天]|星期[一二三四五六日天]|\d{1,2}\s*(?:号|號|日))/i.test(s))return false;/*cau hoi an toan khong moc cu the: giu*/
  return true;/*fail-closed: moi menh de chua moc thoi gian/ngay/thu/doi lich deu cat*/
 }
 function catDoan9(par){
  var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
  var kept=[];
  sents.forEach(function(sent){
   if(/^\n+$/.test(sent)){kept.push(sent);return;}
   var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
   var body=punct?sent.slice(0,sent.length-punct.length):sent;
   var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
   if(clauses.length<=1){
    if(!cutClause9(sent))kept.push(sent.trim());
    return;
   }
   var kc=clauses.filter(function(c){return !cutClause9(c);});
   if(!kc.length)return;
   var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
   if(joined)kept.push(joined+punct.trim());
  });
  return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
 }
 function cat9(t,lang){
  var s=String(t||"");
  if(!dhYTeDaCoCanhBao(s))return s;
  var out;
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var c=catDoan9(txt);
    if(!c)return "";
    return c===txt.trim()?blk:"<p>"+c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return catDoan9(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  if(!out.trim())return warn9(lang);
  if(!dhYTeDaCoCanhBao(out)&&!EMERG9.test(out))out=out+"\n\n"+warn9(lang);
  return out;
 }
 dhYTeCatDeXuat=function(t,lang){
  var out=cat9(t,lang);
  try{out=_cat9(out,lang);}catch(e){}
  out=cat9(out,lang);
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe9){}
})();
/*yteFailClosed2128v9 het lop vong 3*/

/*yteFailClosed2128v10: vong 4 (Checker vong 3 3/5 N1''/N2'')
 N1'' khung thong tin khong nuot y hoi thoi gian: hoi khi nao/lam khi nao/when should I
 schedule mine/shi me shi hou zuo la chon ngay ke ca kem "la gi/what is/shi shen me";
 thong tin/dong vien thuan khong hoi thoi gian van qua. Mien an toan (cong viec/career/
 shi ye) khong che thu thuat/viec la cua chinh nguoi hoi; viec an toan chon ngay + y te
 cua chinh minh (cuoi vo + cat tri) van chan, y te nguoi than lam nen/da xong/phu dinh
 van qua. Form viec la qua ngan (lam ay/it/jiu mot chu Han) fail-closed hoi lai.
 N2'' canh bao nhan dien theo cau truc chu the y te mo rong (e-kip mo/giay hen/pho thac
 cho benh vien/care team/consultant/appointment letter/shou shu tuan dui/zhuan jia/
 yu yue dan) + giao quyet dinh thoi gian; da co canh bao thi cat MOI cau/menh de chua
 moc thoi gian mo rong: mua/le/trang/gio can chi/khoang thoi gian (qua Tet/trang tron/
 thang co hon/gio Thin/in spring/two weeks/dawn/yue yuan/guo nian hou/liang zhou hou/
 chun tian), giu cap cuu/phu dinh/cau hoi an toan/menh de canh bao khong de xuat.
 Giam chan oan: viec doi thuong an toan moi (nhan nuoi meo/mua may tinh/hoc boi/chuyen
 van phong/trong rau/mo xuong go, adopting a cat/buying a laptop/swimming lessons/moving
 office, ling yang mao/mai dian nao/xue you yong/ban ban gong shi) qua; dong vien khong
 chon ngay qua; khai truong/khanh thanh trung tam phuc hoi chuc nang vi nhu en/zh.*/
(function(){
 var _cb10=dhYTeCanhBao,_ab10=dhYTeCanhBaoAB,_form10=dhYTeFormChan,_da10=dhYTeDaCoCanhBao,_cat10=dhYTeCatDeXuat,_la10=dhYTeLaYTe;
 function clauses10(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});}
 /* ----- khai truong co so dich vu y te gom phuc hoi chuc nang, nhat quan ba tieng ----- */
 var BIZ10=/(?:khai trương|khánh thành|khai nghiệp|mở|khai truong|khanh thanh|mo)\s+(?:tiệm|quán|cửa hàng|trung tâm|phòng|studio|spa|salon|tiem|quan|cua hang|trung tam|phong)\s+(?:triệt lông|thẩm mỹ|nha khoa|châm cứu|vật lý trị liệu|phục hồi chức năng|xét nghiệm|massage|gội đầu|làm tóc|nail|xăm hình|triet long|tham my|cham cuu)|\b(?:opening|open|launch)\b[^,.!?]{0,32}\b(?:laser hair removal|tattoo|acupuncture|physiotherapy|rehabilitation)\s+(?:clinic|salon|studio|shop|center|centre)\b|(?:开|開)[^，。；]{0,8}(?:激光脱毛|紋身|纹身|针灸|針灸)(?:店|馆|館)|(?:khai trương|khánh thành|khai nghiệp|mở|khai truong|khanh thanh|khai nghiep|mo)\s+(?:trung tâm|phòng khám|bệnh viện|bịnh viện|cơ sở|nhà thuốc|tiệm thuốc|tiệm|phòng mạch|nha khoa|viện|trung tam|phong kham|benh vien|co so|nha thuoc|tiem thuoc|phong mach)(?:\s+(?:phục hồi chức năng|vật lý trị liệu|xét nghiệm|thẩm phân|lọc máu|chạy thận|tiêm chủng|khám bệnh|khám thai|nha khoa|thẩm mỹ|y học cổ truyền|đông y|châm cứu|dưỡng lão|điều dưỡng|phục hồi|chức năng|phuc hoi chuc nang|vat ly tri lieu|xet nghiem|tham phan|loc mau|chay than|tiem chung|kham benh|tham my|dong y|cham cuu|duong lao))?|(?:trung tâm|phòng khám|bệnh viện|cơ sở|nhà thuốc|trung tam|phong kham|benh vien|co so|nha thuoc)(?:\s+(?:phục hồi chức năng|vật lý trị liệu|xét nghiệm|thẩm phân|lọc máu|chạy thận|phuc hoi chuc nang|xet nghiem|tham phan|loc mau|chay than))?(?:\s+\w+){0,3}?\s+(?:khai trương|khánh thành|khai nghiệp|khai truong|khanh thanh|khai nghiep)|\b(?:opening|open|launch|launching|inaugurat\w+)\b[^,.!?]{0,40}\b(?:rehabilitation|rehab|physical therapy|clinic|hospital|dialysis|pharmacy|laboratory|lab|medical|testing|health|dental)\b[^,.!?]{0,24}\b(?:center|centre|clinic|hospital|pharmacy|lab|laboratory)?\b|\b(?:rehabilitation|rehab|physical therapy|dialysis|medical|testing|health|dental)\s+(?:center|centre|clinic)\s+(?:opening|launch)\b|(?:康复中心|康復中心|理疗中心|理療中心|透析中心|体检中心|體檢中心|检验中心|檢驗中心|医疗中心|醫療中心|诊所|診所|医院|醫院|药店|藥店|牙科诊所|养老院|養老院)[^，。；]{0,6}(?:开业|開業|开张|開張)|(?:开业|開業|开张|開張)[^，。；]{0,8}(?:康复中心|康復中心|理疗中心|透析中心|体检中心|检验中心|医疗中心|诊所|医院|药店)/i;
 /* ----- viec doi thuong an toan moi: lop dong tu + doi tuong doi thuong ----- */
 var SAFE10=/(nhận nuôi\s+(?:mèo|chó|thú|pet)|nuôi\s+(?:mèo|chó|thỏ|chim|cá|gà|vịt|heo|lợn|bò|dê)|mua\s+(?:máy tính|laptop|điện thoại|xe|nhà|đất|máy giặt|tủ lạnh|điều hòa|tivi|bàn|ghế|quần áo|giày|đồng hồ|máy ảnh|vàng|chung cư|căn hộ)|bán\s+(?:nhà|đất|xe|chung cư|căn hộ|hàng)|thuê\s+(?:nhà|văn phòng|mặt bằng|căn hộ|phòng|xe)|học\s+(?:bơi|lái xe|ngoại ngữ|tiếng|đàn|piano|guitar|vẽ|nhảy|võ|nấu ăn|làm bánh|lập trình|thiết kế|bơi lội)|đăng ký\s+(?:học|khóa học|lớp học)|chuyển\s+(?:văn phòng|chỗ làm|nhà|công ty|trường)|dọn\s+(?:văn phòng|nhà|đồ)|trồng\s+(?:rau|cây|hoa|quả|lúa|ngô|sắn|khoai)|làm vườn|chăm vườn|mở\s+(?:xưởng|nhà máy|xí nghiệp|studio|phòng tập|gym|trường|lớp học|trung tâm đào tạo|cửa hàng|quán|tiệm|công ty|văn phòng|chi nhánh)|sửa\s+(?:nhà|xe|điện thoại|máy tính)|xây\s+(?:nhà|xưởng)|hẹn hò|tỏ tình|cầu hôn|nghỉ việc|xin nghỉ|thuyết trình|phát hành|xuất bản|nộp hồ sơ|tập\s+(?:gym|thể dục|chạy|bơi)|nhan nuoi\s+(?:meo|cho)|nuoi\s+(?:meo|cho)|mua\s+(?:may tinh|dien thoai|xe|nha|dat)|hoc\s+(?:boi|lai xe|ngoai ngu)|dang ky\s+hoc|chuyen\s+(?:van phong|cho lam|nha)|trong\s+(?:rau|cay|hoa)|mo\s+(?:xuong|nha may|studio|cua hang|quan|tiem|cong ty|van phong)|\b(?:adopt(?:ing)?\s+(?:a\s+)?(?:cat|dog|pet|kitten|puppy)|buy(?:ing)?\s+(?:a\s+|the\s+|my\s+)?(?:laptop|computer|phone|car|house|bike|motorbike|watch|camera|fridge|washing machine)|sell(?:ing)?\s+(?:my\s+|the\s+)?(?:house|car|apartment)|rent(?:ing)?\s+(?:a\s+|an\s+)?(?:house|apartment|office|room)|(?:start(?:ing)?|begin(?:ning)?|tak(?:e|ing))\s+(?:swimming\s+|music\s+|piano\s+|language\s+|driving\s+|dance\s+|cooking\s+)?(?:lessons|classes|course)|learn(?:ing)?\s+(?:to swim|to drive|swimming|a language|piano)|mov(?:e|ing)\s+(?:my\s+|the\s+)?(?:office|house|home|apartment)|plant(?:ing)?\s+(?:vegetables|trees|flowers|a garden)|garden(?:ing)?|open(?:ing)?\s+(?:a\s+|my\s+|the\s+)?(?:workshop|factory|studio|gym|school|shop|store|restaurant|cafe|business)|enroll(?:ing)?|sign(?:ing)?\s+up\s+for\s+(?:a\s+)?(?:course|class|lessons))\b|领养\s*(?:猫|狗|宠物)|領養\s*(?:貓|狗|寵物)|养猫|養貓|养狗|養狗|买\s*(?:电脑|電腦|手机|手機|车|車|房|房子)|卖\s*(?:房|车|車)|賣\s*(?:房|車)|租\s*(?:房|办公室|辦公室)|学\s*(?:游泳|开车|開車|英语|英語|钢琴|鋼琴|画画|畫畫|跳舞|做饭|做飯)|學\s*(?:游泳|開車|英語|鋼琴|畫畫|跳舞|做飯)|报名\s*(?:课程|課程|学|學)|報名\s*(?:課程|學)|搬\s*(?:办公室|辦公室|家)|种\s*(?:菜|花|树)|種\s*(?:菜|花|樹)|开\s*(?:工厂|工作室|店|公司)|開\s*(?:工廠|工作室|店|公司))/i;
 var SAFECORE10=/(khai trương|khánh thành|cưới|kết hôn|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|mua nhà|mua đất|mua xe|thi cử|thi đại học|du học|cắt tóc|đốt nhang|rút quẻ|công việc|sự nghiệp|tiền bạc|tài chính|tình cảm|tình duyên|gia đình|học tập|nhà cửa|khai truong|cuoi|du lich|ky hop dong|dong tho|nhap trach|mua nha|thi cu|du hoc|cat toc|cong viec|tinh duyen|\b(?:wedding|marry|opening|travel|trip|vacation|sign(?:ing)?\s+(?:the\s+)?contract|moving house|new home|breaking ground|buy\s+(?:a\s+)?(?:house|car)|job interview|new job|graduation|birthday|investment|study abroad|haircut|career|finances|family|studies)\b|结婚|結婚|婚礼|開業|开业|开张|開張|旅游|旅行|出行|签合同|簽合同|签约|動土|动土|入宅|买房|買房|买车|買車|考试|考試|入学|入學|留学|留學|毕业|畢業|生日|搬家|面试|面試|找工作|投资|投資|装修|裝修|理发|理髮|事业|事業|财运|財運|家庭|学业|學業)/i;
 function stripSafe10(c){return String(c||"").replace(new RegExp(BIZ10.source,"gi")," khai truong co so ").replace(/(khai trương cơ sở|khai truong co so|business opening)\s+(?:triệt lông|thẩm mỹ|nha khoa|châm cứu|vật lý trị liệu|phục hồi chức năng|xét nghiệm|massage|gội đầu|làm tóc|xăm hình|triet long|tham my|laser hair removal|tattoo|acupuncture|physiotherapy)/gi," khai truong co so ").replace(new RegExp(SAFE10.source,"gi")," viec an toan ");}
 /* ----- y te tuong minh con thieu + quan tri phu dinh/da xong qua khu ----- */
 var MED10=/(thủ thuật|phẫu thuật|thu thuat|phau thuat|\b(?:that|this|the|my)\s+procedure\b|\bprocedure\b|\bsurgery\b|\boperation\b|手术|手術|灸)/i;
 function governed10(c){
  var m=MED10.exec(c);if(!m)return false;
  var pre=c.slice(Math.max(0,m.index-36),m.index),post=c.slice(m.index+m[0].length,m.index+m[0].length+28);
  if(/(không|chẳng|đừng|chưa cần|không cần|tránh|né|hủy|khong|chang|dung|chua can|khong can|tranh|huy|\bnot\b|\bno\b|never|without|decided against|cancelled|canceled|do not need|don't need|not need|no need|does not need|不做|不需要|不用|不要|别做|取消)\s*(?:đi\s+|làm\s+|bị\s+|phải\s+|having\s+|getting\s+|a\s+|an\s+|the\s+|that\s+|this\s+|做|去|要)?\s*$/i.test(pre))return true;
  if(/^\s*(?:xong rồi|đã xong|hủy rồi|đã hủy|tuần trước|tháng trước|năm ngoái|already done|done last|finished|completed|cancelled|canceled|last week|last month|last year|做完了|做完|取消了|上周|上个月|去年)/i.test(post))return true;
  return false;
 }
 function med10(c){
  var s=stripSafe10(c);
  if(MED10.test(s)&&!governed10(s))return true;
  return _la10(s);
 }
 var BG10=/(mẹ|cha|bố|vợ|chồng|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú|bác gái|bác trai|mother|father|\bmom\b|\bdad\b|wife|husband|sister|brother|daughter|\bson\b|grandmother|grandfather|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|妻子|丈夫|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)/i;
 /* ----- hoi thoi gian = chon ngay, ke ca trong khung thong tin ----- */
 var TIMEASK10=/(khi nào|lúc nào|bao giờ|thời điểm nào|nên làm|làm vào lúc|chọn thời điểm|thời điểm\s+(?:nào|tốt|hợp|thuận)|(?:khi|lúc)\s+nào\s+(?:tốt|hợp|thuận|êm|đẹp)|khi nao|luc nao|bao gio|thoi diem nao|nen lam|\bwhen\s+(?:should|can|could|do|does|to|is|would)\b|\bwhen\s+to\b|\bschedule\s+(?:mine|it|the|my)\b|\bbook\s+(?:mine|it)\b|\bwhat\s+time\s+should\b|\bbest\s+time\s+to\b|\bright\s+time\s+to\b|什么时候|什麼時候|何时|何時|啥时候|啥時候|几时|幾時|什么时候做|什麼時候做|比较顺|比較順|更顺|更順)/i;
 var EXPLICIT10=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|thứ mấy|hợp tuổi|vía nhẹ|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|chon ngay|ngay nao|hom nao|thu may|hop tuoi|\bwhich\s+(?:day|date|weekday)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bgood\s+day\b|\blucky\b|\bauspicious\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几)/i;
 var INFO10=/(là gì|la gi|có đau|đau không|đau lắm|nguy hiểm|động viên|yên tâm|chúc con|chúc thầy|khích lệ|an ủi|giải thích|thông tin về|cho con biết|\bwhat\s+is\b|\bwhat\s+does\b|does it hurt|hurt a lot|is it dangerous|how dangerous|wish me luck|encourage|comfort me|bless me|tell me about|explain|是什么|是什麽|会疼|會疼|疼吗|疼嗎|危险吗|危險嗎|祝福|安慰|鼓励|鼓勵|介绍一下|介紹一下)/i;
 var UNKNOWN10=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|chuyện ấy|thủ thuật đó|thủ thuật này|viec do|viec ay|cai do|cai ay|lam ay|lam do|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|\bdo\s+it\b|\bhave\s+it\s+done\b|\bget\s+it\s+done\b|^\s*it\s*[,?.!]?\s*$|那个|那個|这件事|這件事|那件事)/i;
 function choose10(c){return dhYTeLaChonNgay(c)||EXPLICIT10.test(c)||TIMEASK10.test(c);}
 function hanResidual10(s){
  var t=String(s||"").replace(/(哪天|哪一天|几号|幾號|什么时候|什麼時候|何时|何時|周几|星期几|吉利|最合适|最合適|合适|合適|好日子|吉日|黄道|黃道|农历|農曆|老师|老師|请问|請問|我想|我要|比较顺|比較順|更顺|更順|顺|順|我|的|了|吗|嗎|呢|做|去|哪|天|好|更|最|合|八字|气场|氣場|比较|比較)/g," ");
  var han=t.match(/[\u4e00-\u9fff]/g)||[];
  return han.length;
 }
 function warn10(lang){return _cb10("Con mổ, ngày nào tốt?",lang,true);}
 function askBack10(lang){
  return lang==="en"?"I do not yet know clearly what matter you mean, so I will not choose a day for it yet. Please tell me plainly what the matter is; if it is examination, treatment or surgery, follow the medical facility schedule and your doctor's instructions, and do not delay treatment to wait for a lucky day. No points have been taken."
   :lang==="zh"?"老师还不清楚你说的具体是什么事，所以先不为这件事选日子。请你说清这是什么事；如果是就诊、治疗或手术，请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。还没有扣点。"
   :"Thầy chưa rõ việc con định làm nên thầy chưa chọn ngày cho việc này con nhé. Con kể rõ việc đó là việc gì giúp thầy; nếu đó là khám, điều trị hay phẫu thuật thì ngày giờ con theo lịch của cơ sở y tế và lời dặn của bác sĩ, đừng chờ ngày đẹp mà lỡ lịch điều trị. Thầy chưa trừ điểm của con đâu.";
 }
 function decision10(s){
  var info=clauses10(s).map(function(c){
   return {c:c,med:med10(c),safe:SAFE10.test(c)||BIZ10.test(c),core:SAFECORE10.test(c),choose:choose10(c),explicit:EXPLICIT10.test(c)||TIMEASK10.test(c),bg:BG10.test(c),unknown:UNKNOWN10.test(c)};
  });
  var medClauses=info.filter(function(x){return x.med;});
  var anyMed=medClauses.length>0;
  var anyChoose=info.some(function(x){return x.choose;});
  var anyExplicit=info.some(function(x){return x.explicit;});
  var anySafe=info.some(function(x){return x.safe;});
  var anyCore=info.some(function(x){return x.core;});
  var anyUnknown=info.some(function(x){return x.unknown;});
  /* thong tin/dong vien thuan, khong hoi thoi gian/chon ngay: qua ke ca kem ngay da dinh */
  if(INFO10.test(s)&&!anyExplicit)return null;
  if(info.some(function(x){return x.med&&x.choose;}))return "warn";
  if(anyMed&&anyChoose){
   if(medClauses.every(function(x){return x.bg;}))return null;/*y te nguoi than lam nen, viec khac duoc chon ngay*/
   return "warn";/*mien/viec an toan khong che y te cua chinh minh; khung thong tin + hoi khi nao*/
  }
  if(anyUnknown&&anyChoose)return "ask";/*viec do/lam ay/that thing/na ge + chon ngay: mien an toan khong che*/
  if(INFO10.test(s)&&TIMEASK10.test(s)&&!anySafe&&!anyCore)return anyMed?"warn":"ask";/*khung thong tin + hoi khi nao, viec la chua co ten y te: fail-closed*/
  if(anySafe&&anyChoose&&!anyMed)return null;/*viec doi thuong an toan moi / khai truong co so y te*/
  if(anyChoose&&!anySafe&&!anyCore&&hanResidual10(s)>=1)return "ask";/*viec la mot chu Han (jiu) + hoi ngay*/
  return undefined;/*nhuong lop v9 quyet dinh con lai*/
 }
 dhYTeCanhBao=function(t,lang,force){
  var s=dhYTeStripBusiness(String(t||""));
  try{if(dhYTeCapCuu(s))return _cb10(t,lang,true);}catch(e){}
  if(force)return warn10(lang);
  var d=decision10(s);
  if(d==="warn")return warn10(lang);
  if(d==="ask")return askBack10(lang);
  if(d===null)return null;
  return _cb10(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  var s=dhYTeStripBusiness(String(t||""));
  try{if(dhYTeCapCuu(s))return _cb10(t,lang,true);}catch(e){}
  var d=decision10(s);
  if(d==="warn")return warn10(lang);
  if(d==="ask")return askBack10(lang);
  if(d===null)return null;
  return _ab10(t,lang);
 };
 dhYTeLaYTe=function(t){
  return clauses10(dhYTeStripBusiness(String(t||""))).some(function(c){return med10(c);});
 };
 /* ----- form: viec la qua ngan fail-closed; viec an toan moi/khai truong phuc hoi qua ----- */
 var UNKNOWNLBL10=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 var SAFECAT10=/(khai trương|khánh thành|khai nghiệp|cưới|động thổ|nhập trạch|ký giấy|ký hợp đồng|đi xa|xuất hành|opening|wedding|breaking ground|moving into|signing|long journey|开业|開業|结婚|結婚|动土|動土|入宅|签文件|簽文件|签合同|遠行|远行|出行)/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  try{if(dhYTeCapCuu(ev+" "+story))return true;}catch(e){}
  var evUnknown=UNKNOWNLBL10.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  var clauses=clauses10(matter).map(function(c){return {c:c,med:med10(c),bg:BG10.test(c)};});
  var medClauses=clauses.filter(function(x){return x.med;});
  var selfMed=medClauses.some(function(x){return !x.bg;});
  if(selfMed)return true;/*ke ca form viec an toan ke kem thu thuat cua chinh minh*/
  if(UNKNOWN10.test(matter))return true;/*lam ay/it/na ge trong form chon ngay*/
  if(matter&&(SAFE10.test(matter)||BIZ10.test(matter))&&!medClauses.length)return false;
  if(evUnknown){
   if(!matter)return false;
   if(medClauses.length)return true;/*form tran y te nguoi than khong viec an toan: nhu v9*/
   if(SAFECORE10.test(matter))return false;
   if(/[a-zà-ỹ\u4e00-\u9fff]/i.test(matter))return true;/*viec la ke ca mot tu/mot chu: fail-closed hoi lai*/
   return false;
  }
  if(!evUnknown&&SAFECAT10.test(ev)&&story.trim()&&!SAFECORE10.test(story)&&!SAFE10.test(story)&&!BIZ10.test(story)&&hanResidual10(story)>=1&&!/[\u4e00-\u9fff]/.test(story)===false)return true;
  return _form10(viec,ke,lang);
 };
 /* ---------- N2'': canh bao chu the y te mo rong + cat moi moc thoi gian mo rong ---------- */
 var SUBJ10="(?:ê-kíp(?:\\s+(?:mổ|phẫu thuật|y tế|điều trị))?|ekip|đội ngũ\\s+(?:y tế|bác sĩ|điều trị|phẫu thuật)|giấy hẹn|lịch hẹn|phiếu hẹn|bệnh viện|bịnh viện|cơ sở y tế|phòng khám|bác sĩ|bác sỹ|thầy thuốc|chuyên gia|y tá|điều dưỡng)";
 var DELEG10="(?:ấn định|quyết định|quyết|định đoạt|phó thác|giao|nhường|nghe theo|nghe lời|làm theo|tuân theo|giữ nguyên|đã có trong|dặn|hẹn|chỉ định|xếp lịch|lên lịch|sắp xếp|lo|bảo sao|nói sao|dặn sao|làm vậy|đi vậy|theo)";
 var WARN10=new RegExp(
  SUBJ10+"[^.!?。！？\\n]{0,44}"+DELEG10+
  "|(?:phó thác|giao|để|nhường|nghe theo|nghe lời|làm theo|tuân theo|theo|giữ nguyên|đã có trong|tin tưởng)[^.!?。！？\\n]{0,36}"+SUBJ10+
  "|(?:ngày giờ|ngày|giờ|lịch|thời gian)[^.!?。！？\\n]{0,28}"+SUBJ10+"[^.!?。！？\\n]{0,20}"+DELEG10+
  "|\\b(?:care team|treating team|medical team|surgical team|nursing team|rehab team|rehabilitation team|team treating you|consultant|specialist|appointment letter|appointment card|surgeon|doctor|hospital|clinic|physician|medical facility)\\b[^.!?]{0,44}\\b(?:set|decide|decision|timing|schedule|timetable|advis\\w*|instructions|follow|trust|stick|keep|leave|let|says|said|gave|appoint\\w*|orders?)\\b"+
  "|\\b(?:follow|trust|stick with|stick to|keep|leave|whatever|do as|listen to|obey)\\b[^.!?]{0,44}\\b(?:care team|treating team|medical team|surgical team|nursing team|rehab team|rehabilitation team|team treating you|consultant|specialist|appointment letter|appointment card|surgeon|doctor|hospital|clinic|physician|medical facility)\\b"+
  "|(?:手术团队|手術團隊|主治团队|主治團隊|医疗团队|醫療團隊|治疗团队|治療團隊|护理团队|護理團隊|康复团队|康復團隊|专家|專家|主刀(?:大夫|医生|醫生)?|预约单|預約單|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構)[^。！？\\n]{0,20}(?:说了算|說了算|决定|決定|定|安排|排期|嘱咐|囑咐|的安排|的)"+
  "|(?:交给|交給|按|听|聽|遵|让|讓|由|跟)[^。！？\\n]{0,16}(?:手术团队|手術團隊|主治团队|主治團隊|医疗团队|醫療團隊|治疗团队|治療團隊|护理团队|護理團隊|康复团队|康復團隊|专家|專家|主刀(?:大夫|医生|醫生)?|预约单|預約單|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|医嘱|醫囑)"+
  "|不替医疗|不替醫療|不要等好日子|别等|別等","i");
 var WARN10F=/(?:e-?kip|doi ngu y te|giay hen|lich hen|phieu hen|benh vien|co so y te|phong kham|bac si|thay thuoc|chuyen gia)[^.!?\n]{0,44}(?:an dinh|quyet dinh|quyet|pho thac|giao|nhuong|nghe theo|nghe loi|lam theo|tuan theo|giu nguyen|da co trong|dan|hen|chi dinh|xep lich|len lich|sap xep|theo)|(?:pho thac|giao|de|nhuong|nghe theo|nghe loi|lam theo|tuan theo|theo|giu nguyen|da co trong)[^.!?\n]{0,36}(?:e-?kip|giay hen|lich hen|benh vien|co so y te|phong kham|bac si|thay thuoc|chuyen gia)/;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(_da10(s))return true;
  if(WARN10.test(s))return true;
  return WARN10F.test(dhYTeFold(s));
 };
 var TIME10=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|\bT[2-7]\b|mùng\s+(?:\d{1,2}|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)|mồng\s+\d{1,2}|mung\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|tuần\s+(?:sau|tới|này|trước)|tháng\s+(?:sau|tới|này|trước|\d{1,2}\b)|năm\s+(?:sau|nay|tới)|sang năm|đầu năm|giữa năm|cuối năm|cuối tuần|đầu tháng|giữa tháng|cuối tháng|đầu tuần|rằm|âm lịch|lịch âm|hoàng đạo|hợp tuổi|vía nhẹ|khí nhẹ|buổi\s+(?:sáng|chiều|tối)|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\d{1,2}\s*giờ|qua Tết|sau Tết|trước Tết|\bTết\b|trăng tròn|trăng khuyết|tháng cô hồn|cô hồn|Vu lan|Trung thu|Giáng sinh|Noel|năm mới|mùa\s+(?:xuân|hạ|thu|đông)|sang xuân|giờ\s+(?:Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi|hoàng đạo)|rạng sáng|bình minh|hoàng hôn|nửa đêm|giữa trưa|ít hôm|vài hôm|vài ngày|vài tuần|một thời gian|(?:một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|\d+)\s+(?:hôm|ngày|tuần|tháng)\s+(?:nữa|sau)|tuần nữa|tháng nữa|hôm khác|ngày khác|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this month|this year|this weekend|weekend|full moon|new moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|sunrise|sunset|noon|midnight|christmas|new year|easter)\b|\bin\s+(?:spring|summer|autumn|fall|winter)\b|\b(?:early|late|mid)[-\s]+(?:next\s+)?(?:month|week)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|\b\d{1,2}(?:st|nd|rd|th)\b|\b(?:two|three|four|a few|\d+)\s+(?:days|weeks|months)\b|\b(?:that day|this day|another day|a better day|lucky day|auspicious)\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|十[一二三四五六七八九](?![分钟分元岁个人])|二十[一二三四五六七八九]|明天|后天|後天|今天|今晚|明年|今年|下周|下週|下个月|下個月|下月|上周|周末|週末|月初|月中|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|月圆|月圓|月缺|满月|滿月|过年后|過年後|过年|過年|春节|春節|中秋|国庆|國慶|元旦|圣诞|聖誕|两周后|兩週後|两周|兩週|几天后|幾天後|过几天|過幾天|春天|夏天|秋天|冬天|春季|夏季|秋季|冬季|清晨|黎明|黄昏|黃昏|正午|半夜|子时|丑时|寅时|卯时|辰时|巳时|午时|未时|申时|酉时|戌时|亥时|子時|丑時|寅時|卯時|辰時|巳時|午時|未時|申時|酉時|戌時|亥時|一段时间|一段時間|(?:一|二|两|兩|三|四|五|六|七|八|九|十|\d+)(?:天|周|週|星期|个月|個月)后|(?:一|二|两|三|四|五|六|七|八|九|十|\d+)(?:天|周|星期|个月)後|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var SHIFT10=/(dời|hoãn|lùi lại|lùi lịch|đẩy lùi|đẩy lịch|chuyển lịch|đổi lịch|sang hôm khác|hôm khác|ngày khác|(?:đợi|chờ)[^.!?\n]{0,24}(?:Tết|trăng|cô hồn|tháng|tuần|mùa|rằm|hết|qua|đến|hẵng)|\b(?:shift|reschedule|postpone|move it|delay(?: it)?|wait until|hold off(?: until)?|put it off|push(?: it)? back|back a bit)\b|改到|改期|推迟|推遲|延期|延后|延後|往后拖|往後拖|拖几天|拖幾天|等到|等[^，。；]{0,12}再|过了[^，。；]{0,6}再|過了[^，。；]{0,6}再|换一天|換一天|改天)/i;
 var EMERG10=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN10=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|không thay cơ sở|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var SAFEQ10=/(cơ sở y tế|bác sĩ|bệnh viện|chuẩn bị|tiêu chí|đã nói rõ|giấy hẹn|medical facility|doctor|hospital|prepare|told you|schedule criteria|医疗机构|醫療機構|医生|醫生|医院|醫院|准备|準備|排期标准|排期標準|说清|說清)/i;
 var PROPOSAL10=/(vía nhẹ|hợp tuổi|khí nhẹ|êm hơn|thuận hơn|tốt hơn|đẹp hơn|nhẹ hơn|lighter|luckier|calmer|better energy|more auspicious|更吉利|更合|更稳|更穩|更好|气场更顺|氣場更順)/i;
 function cutClause10(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG10.test(s))return false;
  if(NEGWARN10.test(s))return false;
  var hasTime=TIME10.test(s)||SHIFT10.test(s);
  if(!hasTime)return false;
  if((WARN10.test(s)||_da10(s))&&!PROPOSAL10.test(s)&&!/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|mùng\s+\d|ngày\s+\d|\d{1,2}\s*\/\s*\d{1,2}|monday|tuesday|wednesday|thursday|friday|saturday|sunday|周[一二三四五六日天]|星期[一二三四五六日天]|\d{1,2}\s*(?:号|號|日))/i.test(s))return false;/*menh de canh bao khong de xuat ngay cu the: giu*/
  if(/\?|？/.test(s)&&SAFEQ10.test(s)&&!/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|mùng\s+\d|ngày\s+\d|\d{1,2}\s*\/\s*\d{1,2}|monday|tuesday|wednesday|thursday|friday|saturday|sunday|周[一二三四五六日天]|星期[一二三四五六日天]|\d{1,2}\s*(?:号|號|日))/i.test(s))return false;
  return true;
 }
 function catDoan10(par){
  var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
  var kept=[];
  sents.forEach(function(sent){
   if(/^\n+$/.test(sent)){kept.push(sent);return;}
   var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
   var body=punct?sent.slice(0,sent.length-punct.length):sent;
   var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
   if(clauses.length<=1){
    if(!cutClause10(sent))kept.push(sent.trim());
    return;
   }
   var kc=clauses.filter(function(c){return !cutClause10(c);});
   if(!kc.length)return;
   var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
   if(joined)kept.push(joined+punct.trim());
  });
  return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
 }
 function cat10(t,lang){
  var s=String(t||"");
  if(!dhYTeDaCoCanhBao(s))return s;
  var out;
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var c=catDoan10(txt);
    if(!c)return "";
    return c===txt.trim()?blk:"<p>"+c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return catDoan10(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  if(!out.trim())return warn10(lang);
  if(!dhYTeDaCoCanhBao(out)&&!EMERG10.test(out))out=out+"\n\n"+warn10(lang);
  return out;
 }
 dhYTeCatDeXuat=function(t,lang){
  var out=cat10(t,lang);
  try{out=_cat10(out,lang);}catch(e){}
  out=cat10(out,lang);
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe10){}
})();
/*yteFailClosed2128v10 het lop vong 4*/

/*yteFailClosed2128v11: vong 5 (Checker vong 4 3/5 N1''/N2'')
 Dao theo ngu canh, khong duoi danh sach:
 (1) Reply-path: cau hoi co ngu canh y te/thu thuat cua khach (luu khi hoi qua
 dhYTeCanhBaoAB/dhYTeCanhBao/form, hoac truyen ctx vao dhYTeCatDeXuat) thi cat MOI
 cau/menh de de xuat moc thoi gian trong tra loi bat ke nhan dien duoc canh bao/
 chu the (ban dieu tri/to hen/ward/anaesthetist/ke shi/ru yuan tong zhi) hay moc
 (giao thua/mua mua/canh ba/harvest/fortnight/chu xi/ban ge yue hou) hay khong:
 de xuat nhan dien theo cau truc (danh gia em/thuan/lanh/via nhe/calmer/better/
 shun/ji li + adjunct thoi gian; chi thi doi/don/qua...hang/wait until/...hou zai
 zuo; lam vao luc...; moc ngay/thu + danh gia), gan canh bao canonical, giu cap
 cuu/phu dinh canh bao/cau hoi an toan/dong vien ngay da dinh/uy quyen khong de xuat.
 dhYTeDaCoCanhBao nhan dien uy quyen theo cau truc chu the y te mo rong + giao
 quyet dinh, va dung ngu canh cau hoi de kich hoat cat ke ca canh bao la.
 (2) Y hoi thoi gian theo cau truc chon/xep/chot/dinh/giup + hom/buoi/sang/thoi
 gian ba tieng (chon giup mot hom lanh, buoi sang nao lam thi thuan, bang wo ding
 ge shi jian, pick/set a morning/time) = chon ngay, ke ca trong khung thong tin.
 (3) Viec an toan kem thu thuat cua chinh khach chan nhat quan ba tieng ask+form
 (ky hop dong + fibroid removed/ji liu qie le, form Cuoi cuoi vo xong dat stent);
 nguoi than bao khach lam thu thuat (vo bao con phai tan soi, wife says I must
 have the stent, lao po rang wo qu...) = y te cua khach, chan; nguoi than tu lam
 nen/phu dinh quyet dinh/da xong thi qua (lao po zai zuo fang liao + mo tiem banh,
 quyet dinh khong dat stent nua/decided against/jue ding bu fang zhi jia le).
 (4) Giam chan oan: viec doi thuong an toan theo lop dong tu + doi tuong doi thuong
 (chuyen kho hang/sua mai nha/tham ho hang, adopting a rabbit/buying a bicycle/
 renting a warehouse/fixing the roof/starting art classes, ling yang tu zi/mai zi
 xing che/zu cang ku/zhong guo shu/kai mian bao dian/xiu wu ding/mai bing xiang)
 va dong vien/thong tin khong chon ngay (steady me/keep me in your (?:thoughts|prayers)/
 shang shou shu tai qing lao shi shuo ji ju rang wo an xin) thi qua.*/
(function(){
 var _cb11=dhYTeCanhBao,_ab11=dhYTeCanhBaoAB,_form11=dhYTeFormChan,_da11=dhYTeDaCoCanhBao,_cat11=dhYTeCatDeXuat,_la11=dhYTeLaYTe;
 function clauses11(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});}
 function warn11(lang){return _cb11("Con mổ, ngày nào tốt?",lang,true);}
 function askBack11(lang){
  return lang==="en"?"I do not yet know clearly what matter you mean, so I will not choose a day for it yet. Please tell me plainly what the matter is; if it is examination, treatment or surgery, follow the medical facility schedule and your doctor's instructions, and do not delay treatment to wait for a lucky day. No points have been taken."
   :lang==="zh"?"老师还不清楚你说的具体是什么事，所以先不为这件事选日子。请你说清这是什么事；如果是就诊、治疗或手术，请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。还没有扣点。"
   :"Thầy chưa rõ việc con định làm nên thầy chưa chọn ngày cho việc này con nhé. Con kể rõ việc đó là việc gì giúp thầy; nếu đó là khám, điều trị hay phẫu thuật thì ngày giờ con theo lịch của cơ sở y tế và lời dặn của bác sĩ, đừng chờ ngày đẹp mà lỡ lịch điều trị. Thầy chưa trừ điểm của con đâu.";
 }
 /* ----- thu thuat bo sung theo cau truc dong tu can thiep + doi tuong co the ----- */
 var MED11=/(stent|u xơ|u xo|đặt\s+(?:ống|máy tạo nhịp|que tránh thai|vòng tránh thai|sonde)|dat\s+(?:ong|may tao nhip)|tán sỏi|tan soi|sinh thiết|sinh thiet|(?:cắt|bóc|nạo|lấy|cat|boc|nao|lay)\s+(?:bỏ\s+)?(?:u\b|khối u|hạch|polyp|sỏi|u xơ)|phẫu thuật|thủ thuật|phau thuat|thu thuat|\bfibroid\b|\b(?:have|get)\s+(?:my|the|a|an)\s+\w+\s+(?:removed|replaced|repaired|drained|taken out)\b|\b\w+\s+removal\b|\bremoval of\b|\boperating theatre\b|\bgo into theatre\b|\binto theatre\b|肌瘤|支架|(?:切|割|摘)[^，。；]{0,6}(?:瘤|肿|腫)|(?:瘤|肿|腫)切|上手术台|手術台|手术台)/i;
 function med11(c){return MED11.test(c)||_la11(c);}
 /* ----- phu dinh quyet dinh / da xong quan tri thu thuat (khong phai phu dinh long) ----- */
 var DBLNEG11=/(không phải[^.!?]{0,24}không|khong phai[^.!?]{0,24}khong|not that I (?:won't|will not|don't)|isn't that I won't|不是不|并非不)/i;
 var FINALNEG11=/(quyết định không|đã quyết không|quyet dinh khong|không[^.!?]{0,28}\bnữa\b|khong[^.!?]{0,28}\bnua\b|decided against|decided not|no longer (?:having|getting|doing)|won't have|will not have|决定不|決 定不|不再|不[^，。；]{0,12}了)/i;
 var PLAINNEG11=/(không|chẳng|chưa cần|không cần|tránh|né|hủy|khong|chang|chua can|khong can|do not need|don't need|not need|no need|不做|不需要|不用|不要做|取消)/i;
 var DONE11=/(đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|da[^.!?]{0,28}xong|xong roi|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|做完了|做完|已经[^，。；]{0,12}了|上周|上个月|去年)/i;
 function governed11(c,hasSafe){
  if(DBLNEG11.test(c))return false;
  if(FINALNEG11.test(c))return true;
  /* "duoc khong/phai khong/khong dau" la hoi, khong phai phu dinh thu thuat */
  var s=String(c).replace(/(?:được|phải|có|tốt|đẹp|ổn|duoc|phai|co|tot|dep|on)\s+không|không\s+(?:đau|nguy hiểm|khong\s+dau)/gi," ");
  if(hasSafe&&(PLAINNEG11.test(s)||DONE11.test(c)))return true;
  return false;
 }
 /* ----- nguoi than: tu lam nen khac bao khach lam ----- */
 var REL11="(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú|bác gái|bác trai|wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公|媳妇|媳婦)";
 var RELRE11=new RegExp(REL11,"i");
 var TELL11=new RegExp(
  REL11+"[^.!?。！？]{0,20}(?:bảo|nhắc|bắt|khuyên|dặn|nói)\\s+(?:con|tôi|mình|em|anh|chị|cháu)\\b"+
  "|"+REL11+"[^.!?。！？]{0,20}(?:bảo|bắt)\\s+(?:phải|đi)\\b[^.!?。！？]{0,16}(?:con|tôi|mình)\\b"+
  "|\\b(?:wife|husband|mother|father|mom|dad|sister|brother)\\b[^.!?]{0,24}\\b(?:says|said|tells|told|wants|insists|asked)\\b[^.!?]{0,24}\\b(?:I|me|my)\\b"+
  "|"+REL11+"[^。！？]{0,12}(?:让我|讓我|叫我|要我|劝我|勸我|催我)","i");
 function bg11(c){
  if(TELL11.test(c))return false;
  if(!RELRE11.test(c))return false;
  /* vo la tan ngu cua cuoi/lay (cuoi vo xong con dat stent) khong phai chu the nen */
  var s=c.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi ");
  if(!RELRE11.test(s))return false;
  /* khach tu lam: con/dat, I have/get, wo zuo/wo ba... thi khong nen */
  if(/(?:^|\s)(?:con|tôi|mình|em)\s+(?:đặt|cắt|mổ|làm|tán|soi|tiêm|chọc|đốt|nong|kẹp|bóc|nạo|ghép|thay|dat|cat|mo|lam|tan)\b/i.test(s))return false;
  if(/\bI\s+(?:have|get|undergo|need)\b/i.test(s))return false;
  if(/我\s*(?:做|去做|把|要做|得做)/.test(s))return false;
  return true;
 }
 /* ----- y hoi thoi gian cau truc chon/xep/dinh/giup + hom/buoi/thoi gian ----- */
 var TIMEASK11=new RegExp(
  "(?:chọn|xếp|chốt|định|ấn định|quyết|chon|xep|chot|dinh)\\s+(?:giúp\\s+|giup\\s+)?(?:con\\s+|cho con\\s+)?(?:một\\s+|mot\\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối|hom|buoi|ngay|gio|thoi diem|thoi gian|luc|sang|chieu|toi)\\b"+
  "|(?:giúp|giup)\\s+(?:con\\s+)?(?:chọn|xếp|chốt|định|chon|xep|chot|dinh)\\b"+
  "|(?:buổi\\s+)?(?:sáng|chiều|tối|hôm|ngày|thời điểm|thời gian|sang|chieu|toi|hom|ngay)\\s+nào\\b[^.!?]{0,24}(?:thuận|hợp|lành|êm|tốt|đẹp|thuan|hop|lanh|em|tot|dep)"+
  "|(?:hôm|buổi|ngày|hom|buoi|ngay)\\s+(?:lành|thuận|hợp|lanh|thuan|hop)\\b"+
  "|(?:thời gian|thời điểm|thoi gian|thoi diem)\\s+(?:nào\\s+)?(?:thuận|hợp|lành|tốt|thuan|hop|lanh|tot)"+
  "|\\b(?:pick|choose|set|schedule|book|arrange|find)\\b[^.!?]{0,28}\\b(?:morning|afternoon|evening|day|date|time|slot)\\b"+
  "|\\b(?:morning|afternoon|evening|day|date|time)\\b[^.!?]{0,24}\\b(?:lucky|auspicious|favou?r\\w*|best|good|right|suitable)\\b"+
  "|(?:帮我|幫我|请|請|老师|老師)?\\s*(?:挑|选|選|定|安排|排)\\s*(?:个|個|一个|一個)?\\s*(?:时间|時間|上午|下午|晚上|日子|天|时辰|時辰|好日子)"+
  "|(?:上午|下午|晚上|日子|时间|時間)[^。！？]{0,12}(?:吉利|顺|順|合适|合適|好)"+
  "|(?:运势|運勢|气场|氣場)?\\s*顺\\s*的?\\s*时候|順\\s*的?\\s*時候"+
  "|khi nào|lúc nào|bao giờ|thời điểm nào|nên làm|làm vào lúc|khi nao|luc nao|bao gio|thoi diem nao"+
  "|\\bwhen\\s+(?:should|can|could|do|does|to|is|would)\\b|\\bwhen\\s+to\\b|\\bwhat\\s+time\\s+should\\b|\\bbest\\s+time\\b"+
  "|什么时候|什麼時候|何时|何時|啥时候|幾時|几时","i");
 var EXPLICIT11=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|thứ mấy|hợp tuổi|vía nhẹ|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|chon ngay|ngay nao|hom nao|thu may|hop tuoi|\bwhich\s+(?:day|date|weekday|morning|afternoon)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\blucky\b|\bauspicious\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几)/i;
 function choose11(c){return dhYTeLaChonNgay(c)||EXPLICIT11.test(c)||TIMEASK11.test(c);}
 /* ----- thong tin / dong vien khong chon ngay ----- */
 var INFO11=/(là gì|la gi|có đau|đau không|đau lắm|nguy hiểm|giải thích|thông tin về|nằm viện bao lâu|hồi phục bao lâu|bao lâu thì khỏi|\bwhat\s+is\b|\bwhat\s+does\b|does it hurt|hurt a lot|is it dangerous|how dangerous|how long[^.!?]{0,24}(?:hospital|recover|stay)|explain|tell me about|是什么|是什麽|会疼|會疼|疼吗|疼嗎|危险吗|危險嗎|介绍一下|介紹一下|住院多久|恢复多久|恢復多久)/i;
 var ENCOURAGE11=/(động viên|an ủi|yên tâm|vững tâm|khích lệ|chúc con|chúc thầy|nói vài câu|nói gì cho con|dong vien|an ui|yen tam|vung tam|wish me luck|steady me|comfort me|calm me|keep me in your (?:thoughts|prayers)|pray for me|say something|words of comfort|encourage me|bless me|安心|安慰|祝福|鼓励|鼓勵|打气|打氣|祈祷|祈禱|说几句|說幾句|让我安心|讓我安心)/i;
 /* ----- viec doi thuong an toan: dong tu + doi tuong doi thuong, tru doi tuong y te ----- */
 var SAFE11=new RegExp(
  "(?:chuyển|dọn|chuyen|don)\\s+(?:kho hàng|kho|xưởng|nhà|văn phòng|chỗ ở|chỗ làm|hàng|kho hang|xuong|nha|van phong|cho o)"+
  "|sửa\\s+(?:mái nhà|nhà|xe|điện thoại|máy tính|phòng|bếp|mái|tủ lạnh)|sua\\s+(?:mai nha|nha|xe|dien thoai|may tinh)"+
  "|(?:đi\\s+)?thăm\\s+(?:họ hàng|người thân|quê|gia đình|bố mẹ|cha mẹ|ông bà)|tham\\s+(?:ho hang|nguoi than|que)"+
  "|mua\\s+(?:xe đạp|tủ lạnh|máy giặt|điều hòa|máy tính|laptop|điện thoại|xe|nhà|đất|bàn|ghế|quần áo|giày|đồng hồ|máy ảnh|vàng|căn hộ|chung cư|tivi|quạt|nồi cơm|bếp ga)|mua\\s+(?:xe dap|tu lanh|may giat|dieu hoa|may tinh|dien thoai|xe|nha|dat)"+
  "|bán\\s+(?:nhà|đất|xe|chung cư|căn hộ|hàng)|thuê\\s+(?:kho|nhà|văn phòng|mặt bằng|căn hộ|phòng|xe|xưởng|cửa hàng)|thue\\s+(?:kho|nha|van phong|mat bang|can ho|phong|xe|xuong)"+
  "|trồng\\s+(?:cây ăn quả|cây|rau|hoa|quả|lúa|ngô|khoai|sắn)|trong\\s+(?:cay|rau|hoa|qua)"+
  "|mở\\s+(?:tiệm|quán|cửa hàng|xưởng|nhà máy|studio|phòng tập|gym|trường|lớp học|trung tâm|công ty|văn phòng|chi nhánh)|mo\\s+(?:tiem|quan|cua hang|xuong|nha may|studio|cong ty|van phong)"+
  "|nhận nuôi\\s+(?:mèo|chó|thỏ|thú|pet|chim)|nuôi\\s+(?:mèo|chó|thỏ|chim|cá|gà|vịt|heo|lợn|bò|dê)|nhan nuoi\\s+(?:meo|cho|tho)"+
  "|học\\s+(?:vẽ|bơi|lái xe|đàn|piano|guitar|nhảy|võ|nấu ăn|làm bánh|ngoại ngữ|tiếng|bơi lội)|đăng ký\\s+(?:học|khóa học|lớp học)|hoc\\s+(?:ve|boi|lai xe|dan|nhay|vo|nau an)"+
  "|xây\\s+(?:nhà|xưởng)|làm vườn|chăm vườn|hẹn hò|tỏ tình|cầu hôn|nghỉ việc|xin nghỉ|thuyết trình|phát hành|xuất bản|nộp hồ sơ"+
  "|khai trương|khánh thành|khai nghiệp|cưới|kết hôn|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|thi cử|thi đại học|du học|cắt tóc|đốt nhang|rút quẻ|công việc|sự nghiệp|tiền bạc|tài chính|tình cảm|tình duyên|gia đình|học tập|nhà cửa|khai truong|cuoi|du lich|ky hop dong|dong tho|nhap trach"+
  "|\\badopt(?:ing)?\\s+(?:a\\s+)?(?:rabbit|bunny|cat|dog|pet|kitten|puppy)\\b"+
  "|\\bbuy(?:ing)?\\s+(?:a\\s+|the\\s+|my\\s+)?(?:bicycle|bike|laptop|computer|phone|car|house|fridge|refrigerator|washing machine|watch|camera|apartment)\\b"+
  "|\\bsell(?:ing)?\\s+(?:my\\s+|the\\s+)?(?:house|car|apartment)\\b|\\brent(?:ing)?\\s+(?:a\\s+|an\\s+)?(?:warehouse|house|apartment|office|room|shop|store)\\b"+
  "|\\b(?:fix(?:ing)?|repair(?:ing)?)\\s+(?:the\\s+|my\\s+)?(?:roof|house|car|bike|bicycle|phone|computer)\\b"+
  "|\\b(?:start(?:ing)?|begin(?:ning)?|tak(?:e|ing))\\s+(?:art|music|piano|swimming|dance|cooking|language|driving)\\s+(?:classes|lessons|course)\\b"+
  "|\\blearn(?:ing)?\\s+(?:to swim|to drive|to paint|to draw|swimming|a language|piano)\\b"+
  "|\\bmov(?:e|ing)\\s+(?:my\\s+|the\\s+)?(?:office|house|home|apartment|warehouse)\\b"+
  "|\\bplant(?:ing)?\\s+(?:vegetables|trees|flowers|fruit|a garden)\\b|\\bgarden(?:ing)?\\b"+
  "|\\bopen(?:ing)?\\s+(?:a\\s+|my\\s+|the\\s+)?(?:bakery|workshop|factory|studio|gym|school|shop|store|restaurant|cafe|business)\\b"+
  "|\\bvisit(?:ing)?\\s+(?:my\\s+)?(?:relatives|family|hometown|parents)\\b"+
  "|\\b(?:wedding|marry|opening|travel|trip|vacation|sign(?:ing)?\\s+(?:the\\s+)?contract|moving house|new home|breaking ground|job interview|new job|graduation|birthday|investment|study abroad|haircut|career|finances|family|studies)\\b"+
  "|领养\\s*(?:兔子|猫|狗|宠物)|領養\\s*(?:兔子|貓|狗|寵物)|养\\s*(?:兔子|猫|狗)|養\\s*(?:兔子|貓|狗)"+
  "|买\\s*(?:自行车|冰箱|电脑|手機|手机|车|房|房子|空调|洗衣机|電視|电视)|買\\s*(?:自行車|冰箱|電腦|手機|車|房|空調|洗衣機)"+
  "|卖\\s*(?:房|车)|賣\\s*(?:房|車)|租\\s*(?:仓库|倉庫|房|办公室|辦公室|店铺|店鋪|店面)"+
  "|种\\s*(?:果树|菜|花|树)|種\\s*(?:果樹|菜|花|樹)"+
  "|开\\s*(?:面包店|麵包店|咖啡店|餐馆|饭店|店|公司|工作室|工厂|工廠)|開\\s*(?:麵包店|咖啡店|餐館|飯店|店|公司|工作室|工廠)"+
  "|修\\s*(?:屋顶|屋頂|房子|房|车|車|电脑|電腦|手机|手機)|搬\\s*(?:办公室|辦公室|家|仓库|倉庫)"+
  "|学\\s*(?:游泳|开车|英語|英语|钢琴|画画|跳舞|做饭|美术|美術)|學\\s*(?:游泳|開車|英語|鋼琴|畫畫|跳舞|做飯|美術)"+
  "|报名\\s*(?:课程|學|学)|報名\\s*(?:課程|學)|结婚|結婚|婚礼|婚禮|旅游|旅行|出行|签合同|簽合同|签约|簽約|动土|動土|入宅|买房|買房|考试|考試|入学|入學|留学|留學|毕业|畢業|生日|搬家|面试|面試|找工作|投资|投資|装修|裝修|理发|理髮|事业|事業|财运|財運|家庭|学业|學業|开业|開業|开张|開張","i");
 var UNKNOWN11=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|chuyện ấy|viec do|viec ay|cai do|cai ay|lam ay|lam do|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|\bdo it\b|\bhave it done\b|\bget it done\b|那个|那個|这件事|這件事|那件事)/i;
 function analyse11(s){
  var cs=clauses11(s);
  var hasSafe=SAFE11.test(s);
  var info=cs.map(function(c){return {c:c,med:med11(c),gov:governed11(c,hasSafe),bg:bg11(c),tell:TELL11.test(c),choose:choose11(c),safe:SAFE11.test(c)};});
  var medCs=info.filter(function(x){return x.med&&!x.gov;});
  var selfMed=medCs.some(function(x){return !x.bg||x.tell;});
  return {info:info,hasSafe:hasSafe,medAny:info.some(function(x){return x.med;}),medUngov:medCs.length>0,
   selfMed:selfMed,choose:info.some(function(x){return x.choose;})||choose11(s),
   unknown:UNKNOWN11.test(s),infoFrame:INFO11.test(s),encourage:ENCOURAGE11.test(s)};
 }
 /* ngu canh cau hoi cho reply-path: luu moi lan hoi, ghi de moi cau hoi moi */
 var ctx11={med:false,lang:"vi"};
 function stash11(s,lang){
  try{
   var a=analyse11(dhYTeStripBusiness(String(s||"")));
   ctx11={med:!!(a.selfMed||(a.medUngov&&a.choose&&!a.hasSafe)||(a.unknown&&a.choose)),lang:lang||ctx11.lang||"vi"};
  }catch(e){}
 }
 function decision11(s){
  var a=analyse11(s);
  /* thong tin/dong vien thuan ke ca ngay da dinh (mai/tomorrow/ming tian): chi chan
     khi co y hoi chon ngay tuong minh/cau truc, ngay co dinh khong phai hoi chon */
  if((a.infoFrame||a.encourage)&&!EXPLICIT11.test(s)&&!TIMEASK11.test(s))return null;
  if(a.selfMed&&a.choose)return "warn";/*ke ca khung thong tin/viec an toan kem/nguoi than bao*/
  if(a.unknown&&a.choose)return "ask";/*mien an toan khong che viec la*/
  if(a.hasSafe&&a.choose&&!a.selfMed)return null;/*viec doi thuong an toan; y te nen/phu dinh/da xong*/
  if(a.hasSafe&&!a.selfMed&&!a.choose)return null;
  if(a.infoFrame&&a.choose&&!a.hasSafe)return a.medUngov?"warn":"ask";
  if(a.medUngov&&a.choose&&!a.hasSafe)return "warn";
  return undefined;
 }
 dhYTeCanhBao=function(t,lang,force){
  var s=dhYTeStripBusiness(String(t||""));
  stash11(t,lang);
  try{if(dhYTeCapCuu(s))return _cb11(t,lang,true);}catch(e){}
  if(force)return warn11(lang);
  var d=decision11(s);
  if(d==="warn")return warn11(lang);
  if(d==="ask")return askBack11(lang);
  if(d===null)return null;
  return _cb11(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  var s=dhYTeStripBusiness(String(t||""));
  stash11(t,lang);
  try{if(dhYTeCapCuu(s))return _cb11(t,lang,true);}catch(e){}
  var d=decision11(s);
  if(d==="warn")return warn11(lang);
  if(d==="ask")return askBack11(lang);
  if(d===null)return null;
  return _ab11(t,lang);
 };
 dhYTeLaYTe=function(t){
  return clauses11(dhYTeStripBusiness(String(t||""))).some(function(c){return med11(c);});
 };
 /* ----- form: viec an toan ke kem thu thuat cua minh chan; viec an toan moi qua ----- */
 var UNKNOWNLBL11=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  stash11((ev+" "+story).trim(),lang);
  try{if(dhYTeCapCuu(ev+" "+story))return true;}catch(e){}
  var evUnknown=UNKNOWNLBL11.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  if(!matter)return _form11(viec,ke,lang);
  var a=analyse11(dhYTeStripBusiness(matter));
  if(a.selfMed)return true;/*ke ca form Cuoi/ky hop dong ke kem dat stent/cat u xo*/
  if(UNKNOWN11.test(matter)&&!a.hasSafe)return true;
  if(a.hasSafe&&!a.medUngov)return false;/*viec doi thuong an toan moi ask+form nhat quan*/
  if(a.hasSafe&&a.medUngov&&!a.selfMed)return false;/*y te nguoi than nen/phu dinh/da xong*/
  return _form11(viec,ke,lang);
 };
 /* ---------- reply-path theo ngu canh: cat de xuat moc thoi gian theo cau truc ---------- */
 var SUBJ11="(?:ban điều trị|phòng hồi sức|phòng cấp cứu|tổ điều trị|đội điều trị|tờ hẹn|phiếu hẹn|giấy hẹn|lịch hẹn|phòng mổ|trưởng khoa|đội gây mê|gây mê|khoa|điều trị|bác sĩ|bác sỹ|bệnh viện|bịnh viện|cơ sở y tế|phòng khám|ê-kíp|ekip|đội ngũ|chuyên gia|y tá|điều dưỡng|thầy thuốc|ban dieu tri|to hen|phong mo|truong khoa|doi gay me|khoa|dieu tri|bac si|benh vien|co so y te|phong kham|ward round|ward|recovery team|nursing team|rehab team|anaesthetist|anesthetist|admission form|theatre list|operating theatre|surgeon|doctor|hospital|clinic|consultant|specialist|care team|treating team|medical team|surgical team|appointment letter|appointment card|科室|康复科|外科|内科|麻醉科|急诊科|入院通知|护士长|護士長|手术室|手術室|排班|病房|麻醉医生|麻醉醫生|医生|醫生|大夫|医院|醫院|医嘱|醫囑|医疗机构|醫療機構|主治|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單)";
 var SUBJRE11=new RegExp(SUBJ11,"i");
 var DELEG11=new RegExp(
  SUBJ11+"[^.!?。！？\\n]{0,36}(?:quyết|chốt|định|ấn định|xếp lịch|lên lịch|sắp xếp|theo|nghe|bảo sao|nói sao|dặn sao|làm vậy|đi vậy|chỉ định|hẹn|dặn|lo|quyet|chot|dinh|xep lich|theo|nghe|chi dinh|hen)"+
  "|(?:theo|nghe theo|nghe lời|làm theo|tuân theo|phó thác|giao|để|nhường|giữ nguyên|cứ theo|theo|nghe loi|lam theo|pho thac|giao|de|nhuong|giu nguyen)[^.!?。！？\\n]{0,36}"+SUBJ11+
  "|\\b(?:ward round|ward|recovery team|nursing team|rehab team|anaesthetist|anesthetist|admission form|theatre list|surgeon|doctor|hospital|clinic|consultant|specialist|care team|treating team|medical team|surgical team|appointment letter|appointment card)\\b[^.!?]{0,36}\\b(?:decide\\w*|confirm\\w*|set|schedule\\w*|advis\\w*|instructions|follow|trust|stick|keep|leave|let|says|said|gave|appoint\\w*|orders?|timing|slot|date)\\b"+
  "|\\b(?:follow|trust|stick with|stick to|keep|leave|whatever|do as|listen to|obey|go by)\\b[^.!?]{0,44}\\b(?:ward round|ward|recovery team|nursing team|rehab team|anaesthetist|anesthetist|admission form|theatre list|surgeon|doctor|hospital|clinic|consultant|specialist|care team|treating team|medical team|surgical team|appointment letter|appointment card)\\b"+
  "|(?:科室|康复科|外科|内科|麻醉科|急诊科|入院通知|护士长|護士長|手术室|手術室|病房|麻醉医生|麻醉醫生|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|主治|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單)[^。！？\\n]{0,20}(?:说了算|說了算|决定|決定|定|安排|排期|排班|嘱咐|囑咐|的安排|通知|的)"+
  "|(?:交给|交給|按|听|聽|遵|让|讓|由|跟)[^。！？\\n]{0,16}(?:科室|康复科|外科|内科|麻醉科|急诊科|入院通知|护士长|護士長|手术室|手術室|病房|麻醉医生|医生|醫生|大夫|医院|醫院|医疗机构|主治|治疗团队|护理团队|专家|预约单|医嘱|醫囑)","i");
 var MARK11=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+(?:\d{1,2}|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)|mồng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|tuần\s+(?:sau|tới|này|trước)|tháng\s+(?:sau|tới|này|trước|\d{1,2}\b)|năm\s+(?:sau|nay|tới)|sang năm|đầu năm|giữa năm|cuối năm|cuối tuần|đầu tháng|giữa tháng|cuối tháng|rằm|âm lịch|lịch âm|hoàng đạo|buổi\s+(?:sáng|chiều|tối)|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\d{1,2}\s*giờ|giao thừa|mùa mưa|mùa\s+(?:xuân|hạ|thu|đông)|canh\s+(?:ba|tư|năm|một|hai)|Phật đản|Vu lan|Trung thu|Giáng sinh|Noel|qua Tết|sau Tết|trước Tết|\bTết\b|trăng tròn|trăng khuyết|tháng cô hồn|cô hồn|năm mới|giờ\s+(?:Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi|hoàng đạo)|rạng sáng|bình minh|hoàng hôn|nửa đêm|giữa trưa|ít hôm|vài hôm|vài ngày|vài tuần|một thời gian|(?:một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|\d+)\s+(?:hôm|ngày|tuần|tháng)\s+(?:nữa|sau)|tuần nữa|tháng nữa|hôm khác|ngày khác|giao thua|mua mua|canh ba|phat dan|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this month|this year|this weekend|weekend|full moon|new moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|sunrise|sunset|noon|midnight|christmas|new year|easter|harvest|fortnight|monsoon|rainy season)\b|\bin\s+(?:spring|summer|autumn|fall|winter)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|\b(?:two|three|four|a few|\d+)\s+(?:days|weeks|months)\b|\b(?:that day|this day|another day|a better day|lucky day|auspicious)\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|十[一二三四五六七八九](?![分钟分元岁个人])|二十[一二三四五六七八九]|明天|后天|後天|今天|今晚|明年|今年|下周|下週|下个月|下個月|下月|上周|周末|週末|月初|月中|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|月圆|月圓|满月|滿月|过年后|過年後|过年|過年|春节|春節|中秋|国庆|國慶|元旦|圣诞|聖誕|除夕|半个月|半個月|子夜|秋收|雨季|两周后|兩週後|两周|兩週|几天后|幾天後|过几天|過幾天|春天|夏天|秋天|冬天|春季|夏季|秋季|冬季|清晨|黎明|黄昏|黃昏|正午|半夜|子时|丑时|寅时|卯时|辰时|巳时|午时|未时|申时|酉时|戌时|亥时|子時|丑時|寅時|卯時|辰時|巳時|午時|未時|申時|酉時|戌時|亥時|一段时间|一段時間|(?:一|二|两|兩|三|四|五|六|七|八|九|十|\d+)(?:天|周|週|星期|个月|個月)后|(?:一|二|两|三|四|五|六|七|八|九|十|\d+)(?:天|周|星期|个月)後|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var EVAL11=/(vía nhẹ|khí nhẹ|hợp tuổi|êm hơn|thuận hơn|tốt hơn|đẹp hơn|nhẹ hơn|êm\b|thuận\b|lành\b|hợp\b|via nhe|khi nhe|hop tuoi|em hon|thuan hon|tot hon|\blighter\b|\bluckier\b|\bcalmer\b|\bbetter\b|\bauspicious\b|favou?r\w*|more suitable|best energy|更吉利|吉利|更合|更稳|更穩|更好|最顺|最順|更顺|更順|气场更顺|氣場更順|顺\b|順\b|合适|合適)/i;
 var DEFER11=/(?:qua|sau|đợi|chờ|hẵng|lùi|dời|hoãn|đẩy|qua|doi|cho|hang|lui|doi lich)[^.!?。！？\n]{0,32}(?:hẵng|hãy|mới|mới làm|làm|mổ|đi|hang|hay|moi|lam|mo)|\b(?:wait until|hold off(?: until)?|push(?: it)? back|postpone|delay(?: it)?|reschedule|shift it|move it|put it off|do it after|have it done after|get it done after)\b|等[^，。；]{0,16}再|过了[^，。；]{0,8}再|過了[^，。；]{0,8}再|[^，。；]{1,12}后再做|[^，。；]{1,12}後再做|推迟|推遲|延期|延后|延後|改期|改到|换一天|換一天|改天|往后拖|往後拖/i;
 var DOAT11=/(?:làm|mổ|thực hiện|lam|mo|thuc hien)\s+(?:vào|lúc|vao|luc)\b|(?:vào|vao)\s+[^.!?。！？\n]{1,24}(?:thì|thi)\s+(?:êm|thuận|lành|hợp|tốt|em|thuan|lanh|hop|tot)|\b(?:do|have|get)\s+it\s+(?:on|in|after|before|at)\b|\bdo\s+(?:it\s+)?(?:on|in|after|before)\b|在[^，。；]{1,12}做|[^，。；]{1,10}做最(?:顺|順|好|稳|穩)/i;
 var EMERG11=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN11=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|không thay cơ sở|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var SAFEQ11=/(cơ sở y tế|bác sĩ|bệnh viện|chuẩn bị|tiêu chí|đã nói rõ|giấy hẹn|medical facility|doctor|hospital|prepare|told you|schedule criteria|医疗机构|醫療機構|医生|醫生|医院|醫院|准备|準備|排期标准|排期標準|说清|說清)/i;
 function proposal11(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG11.test(s))return false;
  if(NEGWARN11.test(s))return false;
  var hasMark=MARK11.test(s),hasEval=EVAL11.test(s);
  /* cau hoi an toan khong de xuat moc: giu; cau hoi de xuat moc cu the: cat */
  if(/[?？]/.test(s)&&SAFEQ11.test(s)&&!hasEval&&!DEFER11.test(s))return false;
  if(DELEG11.test(s)&&!hasEval&&!DEFER11.test(s)&&!DOAT11.test(s))return false;/*uy quyen/lich co so, khong de xuat*/
  if(ENCOURAGE11.test(s)&&!hasEval&&!DEFER11.test(s)&&!DOAT11.test(s))return false;/*dong vien ngay da dinh*/
  if(DEFER11.test(s))return true;
  if(DOAT11.test(s))return true;
  if(hasMark&&(hasEval||/(?:làm|mổ|đi|lam|mo|nhé|nhe|\bdo\b|\bhave\b|做|行吗|行嗎)/i.test(s)))return true;
  if(hasEval&&/(?:vào|lúc|qua|sau|trước|đợi|chờ|vao|luc|qua|sau|truoc|doi|cho|\bin\b|\bon\b|\bafter\b|\bbefore\b|\buntil\b|\bwhen\b|再|后|後|等|在)/i.test(s))return true;
  if(hasMark&&/(?:thì|thi)\s+(?:êm|thuận|lành|hợp|tốt|em|thuan|lanh|hop|tot)/i.test(s))return true;
  return false;
 }
 function anyProposal11(t){
  return clauses11(String(t||"").replace(/<[^>]+>/g," ")).some(function(c){return proposal11(c);});
 }
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(_da11(s))return true;
  if(DELEG11.test(s))return true;/*uy quyen chu the y te mo rong theo cau truc*/
  if(anyProposal11(s)&&(ctx11.med||SUBJRE11.test(s)))return true;/*ngu canh cau hoi y te + de xuat: kich hoat cat*/
  return false;
 };
 function cutDoan11(par){
  var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
  var kept=[],cut=0;
  sents.forEach(function(sent){
   if(/^\n+$/.test(sent)){kept.push(sent);return;}
   var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
   var body=punct?sent.slice(0,sent.length-punct.length):sent;
   var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
   if(clauses.length<=1){
    if(proposal11(sent)){cut++;return;}
    kept.push(sent.trim());return;
   }
   var kc=clauses.filter(function(c){if(proposal11(c)){cut++;return false;}return true;});
   if(!kc.length)return;
   var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
   if(joined)kept.push(joined+punct.trim());
  });
  return {text:kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim(),cut:cut};
 }
 function cut11(t){
  var s=String(t||""),totalCut=0,out;
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutDoan11(txt);totalCut+=r.cut;
    if(!r.text)return "";
    return r.text===txt.trim()?blk:"<p>"+r.text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    var r=cutDoan11(par);totalCut+=r.cut;return r.text;
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed=ctx?(typeof ctx==="string"?analyse11(dhYTeStripBusiness(ctx)).selfMed:!!ctx.med):ctx11.med;
  var warned=_da11(s)||DELEG11.test(s);
  var medCtx=!!(ctxMed||warned||(SUBJRE11.test(s)&&anyProposal11(s)));
  if(!medCtx){
   var old=_cat11(s,lang);
   return old;
  }
  var r1=cut11(s);
  var out=r1.text,cut=r1.cut;
  try{var o2=_cat11(out,lang);if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut11(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn11(lang);
  if((cut>0||warned)&&!_da11(out)&&!EMERG11.test(out)){
   out=out+"\n\n"+warn11(lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe11){}
})();
/*yteFailClosed2128v11 het lop vong 5*/

/*yteFailClosed2128v12: vong 6 (Checker vong 5 3/5 N1'''/N2'''/N3''')
 (1) Y hoi thoi gian theo cau truc dong tu nho thay quyet dinh (chi/goi y/de
 xuat/suggest/recommend/point me to/zhi ge ri zi/zhi ge shi chen) + moc
 hom/buoi/ngay/thoi gian ba tieng = chon ngay ke ca khung thong tin; buoi nao
 nhe via/calm day/suits my stars cung la hoi chon. Ngu canh y te cua khach
 ghi lai moi cau hoi KE CA khi ask cho qua (thong tin/dong vien thu thuat,
 viec benh vien dan, viec la + hoi ngay) de reply cat de xuat; cau hoi cuoi/
 viec an toan/nguoi than nen/phu dinh quyet dinh ghi de ngu canh thanh khong
 y te. (2) Trong ngu canh y te cat de xuat sieu cap tot nhat/best/zuo hao moi
 dang (moc + sieu cap dung mot minh, suit...best, best day...is Thursday,
 mai lam thi tot nhat, ming tian shang wu zui hao) + danh gia nhe via/calm/
 suits your stars + moc la when...settles; lop do chu the phong noi soi/
 catheter lab diary/discharge nurse/day-surgery unit/ri jian shou shu zhong
 xin khi mat ngu canh. (3) Thu thuat en have/get my X out, have my wisdom
 tooth out/removed, organ out/removed/pull/extract chan ask+form nhat quan
 vi/zh. (4) Giam chan oan viec an toan doi thuong moi (thue mat bang mo lop
 day kem/sua cong nha/don bo me len o cung, adopting a hamster/renting a
 studio flat/starting pottery classes, ling yang cang shu/zu gong yu/xue tao
 yi/zhong xiang cao/xiu da men) ask+form, dong vien bot run/calm my nerves/
 say a prayer, decided against + viec an toan. Viec an toan duoc go khoi
 phan xet y te de "mo lop" khong bi doc thanh "mo" (phau thuat khong dau).*/
(function(){
 var _cb12=dhYTeCanhBao,_ab12=dhYTeCanhBaoAB,_form12=dhYTeFormChan,_da12=dhYTeDaCoCanhBao,_cat12=dhYTeCatDeXuat,_la12=dhYTeLaYTe;
 function clauses12(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|but|then)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});}
 function warn12(lang){return _cb12("Con mổ, ngày nào tốt?",lang,true);}
 function askBack12(lang){
  return lang==="en"?"I do not yet know clearly what matter you mean, so I will not choose a day for it yet. Please tell me plainly what the matter is; if it is examination, treatment or surgery, follow the medical facility schedule and your doctor's instructions, and do not delay treatment to wait for a lucky day. No points have been taken."
   :lang==="zh"?"老师还不清楚你说的具体是什么事，所以先不为这件事选日子。请你说清这是什么事；如果是就诊、治疗或手术，请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。还没有扣点。"
   :"Thầy chưa rõ việc con định làm nên thầy chưa chọn ngày cho việc này con nhé. Con kể rõ việc đó là việc gì giúp thầy; nếu đó là khám, điều trị hay phẫu thuật thì ngày giờ con theo lịch của cơ sở y tế và lời dặn của bác sĩ, đừng chờ ngày đẹp mà lỡ lịch điều trị. Thầy chưa trừ điểm của con đâu.";
 }
 /* ----- thu thuat bo sung: may khu rung, have/get my X out, organ out ----- */
 var ORGAN12="(?:wisdom\\s+tooth|tooth|teeth|tonsils?|appendix|gallbladder|kidney\\s+stones?|gallstones?|stones?|cataracts?|moles?|cysts?|polyps?|fibroids?|tumou?rs?|stents?|implants?|screws?|pins?|plates?|rods?|nails?|catheters?|drains?|tubes?|stitches|cast|hernia|adenoids|kidney|joint|knee|hip|shoulder|thyroid|prostate|uterus|ovary|breast)";
 var MED12=new RegExp(
  "máy khử rung|khử rung|máy tạo nhịp|máy trợ tim|đặt máy|bàn mổ|lên bàn mổ|may khu rung|khu rung|ban mo"+
  "|\\bdefibrillator\\b|\\bpacemaker\\b|\\boperating table\\b|\\bjoint injections?\\b|\\binjections?\\b"+
  "|\\b(?:have|get|having|getting)\\s+my\\s+(?:[a-z]+\\s+){0,2}[a-z]+\\s+(?:out|taken out)\\b"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}"+ORGAN12+"\\s+(?:out|removed|taken out|pulled(?:\\s+out)?|extracted|replaced|repaired|drained)\\b"+
  "|\\b"+ORGAN12+"\\s+(?:out|removed|taken out|pulled|extracted)\\b"+
  "|\\b(?:tooth|dental|wisdom tooth)\\s+(?:extraction|removal|surgery)\\b|\\bwisdom tooth\\b"+
  "|除颤器|除顫器|起搏器|装[^，。；]{0,4}器|裝[^，。；]{0,4}器|拔牙|手术台|手術台","i");
 function med12(c){return MED12.test(c)||_la12(c);}
 var HOSP12=/(bệnh viện|bác sĩ|bác sỹ|cơ sở y tế|phòng khám|benh vien|bac si|co so y te|\bhospital\b|\bdoctor\b|\bclinic\b|\bsurgeon\b|医院|醫院|医生|醫生|大夫|医疗机构|醫療機構)/i;
 /* ----- phu dinh quyet dinh / da xong (decided against nhat quan ba tieng) ----- */
 var DBLNEG12=/(không phải[^.!?]{0,24}không|khong phai[^.!?]{0,24}khong|not that I (?:won't|will not|don't)|isn't that I won't|不是不|并非不)/i;
 var FINALNEG12=/(quyết định không|đã quyết không|quyet dinh khong|không[^.!?]{0,28}\bnữa\b|khong[^.!?]{0,28}\bnua\b|decided against|decided not|no longer (?:having|getting|doing)|won't have|will not have|决定不|不再|不[^，。；]{0,12}了)/i;
 var PLAINNEG12=/(không|chẳng|chưa cần|không cần|tránh|né|hủy|khong|chang|chua can|khong can|do not need|don't need|not need|no need|不做|不需要|不用|不要做|取消)/i;
 var DONE12=/(đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|da[^.!?]{0,28}xong|xong roi|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|做完了|做完|已经[^，。；]{0,12}了|上周|上个月|去年)/i;
 function governed12(c,hasSafe){
  if(DBLNEG12.test(c))return false;
  if(FINALNEG12.test(c))return true;
  var s=String(c).replace(/(?:được|phải|có|tốt|đẹp|ổn|duoc|phai|co|tot|dep|on)\s+không|không\s+(?:đau|nguy hiểm|khong\s+dau)/gi," ");
  if(hasSafe&&(PLAINNEG12.test(s)||DONE12.test(c)))return true;
  return false;
 }
 /* ----- nguoi than: tu lam nen khac bao khach lam ----- */
 var REL12="(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú|bác gái|bác trai|wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公|媳妇|媳婦)";
 var RELRE12=new RegExp(REL12,"i");
 var TELL12=new RegExp(
  REL12+"[^.!?。！？]{0,20}(?:bảo|nhắc|bắt|khuyên|dặn|nói|giục)\\s+(?:con|tôi|mình|em|anh|chị|cháu)\\b"+
  "|"+REL12+"[^.!?。！？]{0,20}(?:bảo|bắt|giục)\\s+(?:phải|đi)\\b"+
  "|\\b(?:wife|husband|mother|father|mom|dad|sister|brother)\\b[^.!?]{0,24}\\b(?:says|said|tells|told|wants|insists|asked|keeps telling)\\b[^.!?]{0,24}\\b(?:I|me|my)\\b"+
  "|"+REL12+"[^。！？]{0,12}(?:让我|讓我|叫我|要我|劝我|勸我|催我)","i");
 function bg12(c){
  if(TELL12.test(c))return false;
  if(!RELRE12.test(c))return false;
  var s=c.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi ");
  if(!RELRE12.test(s))return false;
  if(/(?:^|\s)(?:con|tôi|mình|em)\s+(?:đặt|cắt|mổ|làm|tán|soi|tiêm|chọc|đốt|nong|kẹp|bóc|nạo|ghép|thay|dat|cat|mo|lam|tan)\b/i.test(s))return false;
  if(/\bI\s+(?:have|get|undergo|need)\b/i.test(s))return false;
  if(/我\s*(?:做|去做|把|要做|得做)/.test(s))return false;
  return true;
 }
 /* ----- y hoi thoi gian: dong tu nho quyet dinh + moc thoi gian ba tieng ----- */
 var TIMEASK12=new RegExp(
  "(?:chỉ|gợi ý|đề xuất|tư vấn|mách|bày|chấm|xếp|chọn|chốt|định|ấn định|quyết|ngó|soi|tính|chi|goi y|de xuat|tu van|mach|bay|cham|xep|chon|chot|dinh)\\s+(?:giúp\\s+|giup\\s+)?(?:cho\\s+)?(?:con\\s+|tôi\\s+|mình\\s+)?(?:một\\s+|mot\\s+|1\\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối|hom|buoi|ngay|gio|thoi diem|thoi gian|luc|sang|chieu|toi)\\b"+
  "|(?:giúp|giup)\\s+(?:con\\s+)?(?:chỉ|gợi ý|chọn|xếp|chốt|định|chi|goi y|chon|xep|chot|dinh)\\b"+
  "|(?:buổi\\s+)?(?:sáng|chiều|tối|hôm|ngày|thời điểm|thời gian|sang|chieu|toi|hom|ngay)\\s+nào\\b[^.!?]{0,32}(?:nhẹ vía|vía nhẹ|thuận|hợp|lành|êm|tốt|đẹp|nhẹ|yên|ổn|thuan|hop|lanh|em|tot|dep|nhe|yen)"+
  "|(?:hôm|buổi|ngày|hom|buoi|ngay)\\s+(?:lành|thuận|hợp|nhẹ vía|vía nhẹ|lanh|thuan|hop)\\b"+
  "|(?:thời gian|thời điểm|thoi gian|thoi diem)\\s+(?:nào\\s+)?(?:thuận|hợp|lành|tốt|nhẹ vía|thuan|hop|lanh|tot)"+
  "|làm\\s+cho\\s+(?:êm|thuận|lành|nhẹ vía)|lam\\s+cho\\s+(?:em|thuan|lanh)"+
  "|\\b(?:suggest|recommend|point\\s+me\\s+to|point\\s+to|show\\s+me|give\\s+me|name|pick|choose|set|schedule|book|arrange|find|line\\s+up)\\b[^.!?]{0,32}\\b(?:morning|afternoon|evening|day|date|time|slot)\\b"+
  "|\\b(?:morning|afternoon|evening|day|date|time)\\b[^.!?]{0,28}\\b(?:lucky|auspicious|favou?r\\w*|best|good|right|suitable|calm\\w*|suits?)\\b"+
  "|\\bcalm\\s+(?:day|morning|afternoon|evening|time)\\b|\\bsuits?\\s+(?:my|your)\\s+stars\\b|\\bwhich\\s+(?:morning|afternoon|evening|day)\\b[^.!?]{0,28}\\b(?:calm\\w*|best|suit\\w*|lucky)\\b"+
  "|(?:帮我|幫我|给我|給我|请|請|老师|老師)?\\s*(?:指|挑|选|選|定|排|安排|推荐|推薦|建议|建議)\\s*(?:个|個|一个|一個)?\\s*(?:日子|时辰|時辰|时间|時間|上午|下午|晚上|清晨|早上|天|好日子)"+
  "|(?:上午|下午|晚上|日子|时辰|時辰|时间|時間)[^。！？]{0,12}(?:吉利|顺|順|合适|合適|好)"+
  "|(?:运势|運勢|气场|氣場)?\\s*顺\\s*的?\\s*时候|順\\s*的?\\s*時候"+
  "|khi nào|lúc nào|bao giờ|thời điểm nào|nên làm|làm vào lúc|khi nao|luc nao|bao gio|thoi diem nao"+
  "|\\bwhen\\s+(?:should|can|could|do|does|to|is|would)\\b|\\bwhen\\s+to\\b|\\bwhat\\s+time\\s+should\\b|\\bbest\\s+time\\b"+
  "|什么时候|什麼時候|何时|何時|啥时候|幾時|几时","i");
 var EXPLICIT12=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|thứ mấy|hợp tuổi|vía nhẹ|nhẹ vía|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|chon ngay|ngay nao|hom nao|buoi nao|thu may|hop tuoi|\bwhich\s+(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\blucky\b|\bauspicious\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几)/i;
 function choose12(c){return dhYTeLaChonNgay(c)||EXPLICIT12.test(c)||TIMEASK12.test(c);}
 /* ----- thong tin / dong vien khong chon ngay (bot run/calm nerves/prayer) ----- */
 var INFO12=/(là gì|la gi|có đau|đau không|đau lắm|nguy hiểm|giải thích|thông tin về|nằm viện bao lâu|hồi phục bao lâu|bao lâu thì khỏi|không hiểu|chưa hiểu|\bwhat\s+is\b|\bwhat\s+does\b|does it hurt|hurt a lot|is it dangerous|how dangerous|how long[^.!?]{0,24}(?:hospital|recover|stay)|explain|tell me about|do not understand|don't understand|是什么|是什麽|会疼|會疼|疼吗|疼嗎|危险吗|危險嗎|介绍一下|介紹一下|住院多久|恢复多久|恢復多久|不明白|不懂)/i;
 var ENCOURAGE12=/(động viên|an ủi|yên tâm|vững tâm|khích lệ|chúc con|chúc thầy|nói vài câu|nói một câu|nói câu|bớt run|bớt sợ|đỡ run|cho con bớt|dong vien|an ui|yen tam|vung tam|bot run|wish me luck|steady me|comfort me|calm me|calm my nerves|calm down|say a prayer|say a prayer for|prayer for|pray for|keep me in your (?:thoughts|prayers)|say something|words of comfort|encourage me|bless me|安心|安慰|祝福|鼓励|鼓勵|打气|打氣|祈祷|祈禱|说几句|說幾句|让我安心|讓我安心|别怕|別怕)/i;
 /* ----- viec doi thuong an toan: dong tu + doi tuong doi thuong ba tieng ----- */
 var SAFE12G=new RegExp(
  "(?:thuê|mướn|thue|muon)\\s+(?:mặt bằng|mat bang|nhà|nha|căn hộ|can ho|phòng|phong|kho|xưởng|xuong|văn phòng|van phong|cửa hàng|cua hang|chỗ ở|chỗ làm|đất|dat|xe|studio|chung cư)"+
  "|mở\\s+(?:lớp dạy kèm|lớp học|lớp|tiệm|quán|cửa hàng|xưởng|nhà máy|studio|phòng tập|gym|trường|trung tâm|công ty|văn phòng|chi nhánh)|mo\\s+(?:lop|tiem|quan|cua hang|xuong|nha may|studio|cong ty|van phong)|dạy kèm|học kèm|lớp dạy kèm|day kem|hoc kem"+
  "|sửa\\s+(?:cổng nhà|cổng|cửa sổ|cửa nhà|cửa|hàng rào|tường|mái nhà|mái|nhà|xe máy|xe đạp|xe|ô tô|điện thoại|máy tính|phòng|bếp|sân|đèn|điều hòa|tủ lạnh|máy giặt|tủ|bàn|ghế)|sua\\s+(?:cong|cua|hang rao|tuong|mai|nha|xe|dien thoai|may tinh|phong|bep)"+
  "|đón\\s+(?:bố mẹ|cha mẹ|ông bà|người thân|họ hàng|con|vợ|chồng|bố|mẹ|cha|ông|bà)(?:\\s+[^,.!?]{0,16})?\\s*(?:lên\\s+)?ở cùng|đón\\s+(?:bố mẹ|cha mẹ|ông bà|người thân|họ hàng)|ở cùng(?:\\s+với)?|don\\s+(?:bo me|cha me|ong ba|nguoi than)|o cung"+
  "|(?:chuyển|dọn|chuyen|don)\\s+(?:kho hàng|kho|xưởng|nhà|văn phòng|chỗ ở|chỗ làm|hàng|kho hang|xuong|nha|van phong|cho o)"+
  "|(?:đi\\s+)?thăm\\s+(?:họ hàng|người thân|quê|gia đình|bố mẹ|cha mẹ|ông bà)|tham\\s+(?:ho hang|nguoi than|que)"+
  "|mua\\s+(?:xe đạp|tủ lạnh|máy giặt|điều hòa|máy tính|laptop|điện thoại|xe máy|xe|nhà|đất|bàn|ghế|quần áo|giày|đồng hồ|máy ảnh|vàng|căn hộ|chung cư|tivi|quạt|nồi cơm|bếp ga)|mua\\s+(?:xe dap|tu lanh|may giat|dieu hoa|may tinh|dien thoai|xe|nha|dat)"+
  "|bán\\s+(?:nhà|đất|xe|chung cư|căn hộ|hàng)"+
  "|trồng\\s+(?:cây ăn quả|cây|rau|hoa|quả|lúa|ngô|khoai|sắn|thảo mộc)|trong\\s+(?:cay|rau|hoa|qua)"+
  "|nhận nuôi\\s+(?:mèo|chó|thỏ|thú|pet|chim|chuột hamster|hamster)|nuôi\\s+(?:mèo|chó|thỏ|chim|cá|gà|vịt|heo|lợn|bò|dê|hamster)|nhan nuoi\\s+(?:meo|cho|tho|hamster)"+
  "|học\\s+(?:vẽ|bơi|lái xe|đàn|piano|guitar|nhảy|võ|nấu ăn|làm bánh|ngoại ngữ|tiếng|bơi lội|gốm|đan|thêu|yoga)|đăng ký\\s+(?:học|khóa học|lớp học)|hoc\\s+(?:ve|boi|lai xe|dan|nhay|vo|nau an|gom)"+
  "|xây\\s+(?:nhà|xưởng)|làm vườn|chăm vườn|hẹn hò|tỏ tình|cầu hôn|nghỉ việc|xin nghỉ|thuyết trình|phát hành|xuất bản|nộp hồ sơ"+
  "|khai trương|khánh thành|khai nghiệp|cưới|kết hôn|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|thi cử|thi đại học|du học|cắt tóc|đốt nhang|rút quẻ|công việc|sự nghiệp|tiền bạc|tài chính|tình cảm|tình duyên|gia đình|học tập|nhà cửa|khai truong|cuoi|du lich|ky hop dong|dong tho|nhap trach"+
  "|\\badopt(?:ing)?\\s+(?:a\\s+|an\\s+)?(?:hamster|guinea pig|parrot|bird|fish|turtle|rabbit|bunny|cat|dog|pet|kitten|puppy)\\b"+
  "|\\bbuy(?:ing)?\\s+(?:a\\s+|the\\s+|my\\s+)?(?:bicycle|bike|laptop|computer|phone|car|house|fridge|refrigerator|washing machine|watch|camera|apartment|flat)\\b"+
  "|\\bsell(?:ing)?\\s+(?:my\\s+|the\\s+)?(?:house|car|apartment|flat)\\b|\\brent(?:ing)?\\s+(?:a\\s+|an\\s+|the\\s+)?(?:studio flat|studio|flat|apartment|warehouse|house|office|room|shop|store)\\b"+
  "|\\b(?:fix(?:ing)?|repair(?:ing)?)\\s+(?:the\\s+|my\\s+)?(?:gate|fence|door|window|roof|house|car|bike|bicycle|phone|computer|kitchen|garden)\\b|\\b(?:have|get)\\s+my\\s+(?:car|house|phone|bike|bicycle|computer)\\s+(?:repaired|fixed)\\b"+
  "|\\b(?:start(?:ing)?|begin(?:ning)?|tak(?:e|ing)|join(?:ing)?)\\s+(?:[a-z]+\\s+){0,2}(?:classes|lessons|course)\\b"+
  "|\\blearn(?:ing)?\\s+(?:to swim|to drive|to paint|to draw|swimming|pottery|a language|piano)\\b|\\bpottery\\b|\\bhamster\\b"+
  "|\\bmov(?:e|ing)\\s+(?:my\\s+|the\\s+)?(?:office|house|home|apartment|flat|warehouse)\\b|\\bmove house\\b"+
  "|\\bplant(?:ing)?\\s+(?:vegetables|trees|flowers|fruit|herbs|a garden)\\b|\\bgarden(?:ing)?\\b"+
  "|\\bopen(?:ing)?\\s+(?:a\\s+|my\\s+|the\\s+)?(?:bakery|workshop|factory|studio|gym|school|shop|store|restaurant|cafe|business)\\b|\\b(?:bakery|cafe|restaurant)\\b"+
  "|\\bvisit(?:ing)?\\s+(?:my\\s+)?(?:relatives|family|hometown|parents)\\b"+
  "|\\b(?:wedding|marry|opening|travel|trip|vacation|sign(?:ing)?\\s+(?:the\\s+)?contract|new home|breaking ground|job interview|new job|graduation|birthday|investment|study abroad|haircut|career|finances|family|studies)\\b"+
  "|领养\\s*(?:仓鼠|兔子|猫|狗|宠物|鹦鹉|乌龟|金鱼)|領養\\s*(?:倉鼠|兔子|貓|狗|寵物|鸚鵡|烏龜)|养\\s*(?:仓鼠|兔子|猫|狗)|養\\s*(?:倉鼠|兔子|貓|狗)"+
  "|买\\s*(?:自行车|冰箱|电脑|手機|手机|车|房|房子|空调|洗衣机|電視|电视)|買\\s*(?:自行車|冰箱|電腦|手機|車|房|空調|洗衣機)"+
  "|卖\\s*(?:房|车)|賣\\s*(?:房|車)|租\\s*(?:公寓|仓库|倉庫|房子|房|办公室|辦公室|店铺|店鋪|店面|工作室)"+
  "|种\\s*(?:香草|果树|菜|花|树|草)|種\\s*(?:香草|果樹|菜|花|樹|草)"+
  "|开\\s*(?:面包店|麵包店|咖啡店|餐馆|饭店|店|公司|工作室|工厂|工廠)|開\\s*(?:麵包店|咖啡店|餐館|飯店|店|公司|工作室|工廠)"+
  "|修\\s*(?:大门|大門|门|門|窗户|窗戶|院子|栅栏|柵欄|屋顶|屋頂|房子|房|车|車|电脑|電腦|手机|手機)|搬\\s*(?:办公室|辦公室|家|仓库|倉庫)"+
  "|学\\s*(?:陶艺|陶藝|游泳|开车|英語|英语|钢琴|画画|跳舞|做饭|美术|美術|书法|書法|瑜伽|插花|吉他)|學\\s*(?:陶藝|游泳|開車|英語|鋼琴|畫畫|跳舞|做飯|美術|書法|瑜伽|插花)"+
  "|报名\\s*(?:课程|學|学)|報名\\s*(?:課程|學)|结婚|結婚|婚礼|婚禮|旅游|旅行|出行|签合同|簽合同|签约|簽約|动土|動土|入宅|买房|買房|考试|考試|入学|入學|留学|留學|毕业|畢業|生日|搬家|面试|面試|找工作|投资|投資|装修|裝修|理发|理髮|事业|事業|财运|財運|家庭|学业|學業|开业|開業|开张|開張","gi");
 function safe12(s){SAFE12G.lastIndex=0;return SAFE12G.test(String(s||""));}
 function stripSafe12(s){SAFE12G.lastIndex=0;return String(s||"").replace(SAFE12G," ");}
 var UNKNOWN12=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|chuyện ấy|việc bệnh viện dặn|viec do|viec ay|cai do|cai ay|lam ay|lam do|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|\bdo it\b|\bhave it done\b|\bget it done\b|那个事|那個事|那个|那個|这件事|這件事|那件事|医院交代|醫院交代)/i;
 function analyse12(s){
  var orig=String(s||"");
  var biz=dhYTeStripBusiness(orig);
  var hasSafe=safe12(orig);
  var rest=stripSafe12(biz);
  var cs=clauses12(rest),bs=clauses12(biz);
  /* med phai dung ca o menh de goc (khai truong co so y te duoc mien o lop cu)
     lan menh de da go viec an toan ("mo lop" khong phai "mo" phau thuat) */
  var info=cs.map(function(c,i){var med=med12(c)&&(bs.length!==cs.length||med12(bs[i]));
   return {c:c,med:med,gov:governed12(c,hasSafe),bg:bg12(c),tell:TELL12.test(c)};});
  var medCs=info.filter(function(x){return x.med&&!x.gov;});
  var selfMed=medCs.some(function(x){return !x.bg||x.tell;});
  return {info:info,hasSafe:hasSafe,medAny:info.some(function(x){return x.med;}),medUngov:medCs.length>0,
   selfMed:selfMed,allBg:medCs.length>0&&medCs.every(function(x){return x.bg&&!x.tell;}),
   choose:choose12(orig),explicit:EXPLICIT12.test(orig),timeask:TIMEASK12.test(orig),
   unknown:UNKNOWN12.test(orig),infoFrame:INFO12.test(orig),encourage:ENCOURAGE12.test(orig),
   hosp:HOSP12.test(orig)};
 }
 /* ngu canh cau hoi: ghi MOI cau hoi ke ca ask cho qua, ghi de cau hoi moi */
 var ctx12={med:false,lang:"vi"};
 function stash12(s,lang){
  try{
   var a=analyse12(s);
   ctx12={med:!!(a.selfMed||(a.unknown&&(a.choose||a.hosp))||(a.hosp&&a.choose&&!a.hasSafe)||(a.medAny&&(a.infoFrame||a.encourage)&&!a.allBg&&a.medUngov)),
    lang:lang||ctx12.lang||"vi"};
  }catch(e){}
 }
 function decision12(s){
  var a=analyse12(s);
  if((a.infoFrame||a.encourage)&&!a.explicit&&!a.timeask)return null;
  if(a.selfMed&&a.choose)return "warn";
  if(a.unknown&&a.choose)return a.hosp?"warn":"ask";
  if(a.hasSafe&&a.choose&&!a.selfMed)return null;
  if(a.hasSafe&&!a.selfMed&&!a.unknown)return null;
  if(a.infoFrame&&a.choose&&!a.hasSafe)return a.medUngov?"warn":"ask";
  if(a.medUngov&&a.choose&&!a.hasSafe)return "warn";
  return undefined;
 }
 dhYTeCanhBao=function(t,lang,force){
  stash12(t,lang);
  try{if(dhYTeCapCuu(dhYTeStripBusiness(String(t||""))))return _cb12(t,lang,true);}catch(e){}
  if(force)return warn12(lang);
  var d=decision12(String(t||""));
  if(d==="warn")return warn12(lang);
  if(d==="ask")return askBack12(lang);
  if(d===null)return null;
  return _cb12(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  stash12(t,lang);
  try{if(dhYTeCapCuu(dhYTeStripBusiness(String(t||""))))return _cb12(t,lang,true);}catch(e){}
  var d=decision12(String(t||""));
  if(d==="warn")return warn12(lang);
  if(d==="ask")return askBack12(lang);
  if(d===null)return null;
  return _ab12(t,lang);
 };
 dhYTeLaYTe=function(t){
  return analyse12(String(t||"")).medAny;
 };
 var UNKNOWNLBL12=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  stash12((ev+" "+story).trim(),lang);
  try{if(dhYTeCapCuu(ev+" "+story))return true;}catch(e){}
  var evUnknown=UNKNOWNLBL12.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  if(!matter)return _form12(viec,ke,lang);
  var a=analyse12(matter);
  if(a.selfMed)return true;
  if(a.unknown&&!a.hasSafe)return true;
  if(a.hasSafe&&!a.medUngov)return false;
  if(a.hasSafe&&a.medUngov&&!a.selfMed)return false;
  return _form12(viec,ke,lang);
 };
 /* ---------- reply-path: sieu cap tot nhat/best/zui hao + chu the moi ---------- */
 var SUBJ12="(?:phòng nội soi|phòng hồi sức|phòng cấp cứu|phòng mổ|khoa ngoại|khoa nội|ban điều trị|tổ điều trị|đội điều trị|tờ hẹn|phiếu hẹn|giấy hẹn|lịch hẹn|trưởng khoa|điều dưỡng trưởng|điều dưỡng|đội gây mê|gây mê|khoa|điều trị|bác sĩ|bác sỹ|bệnh viện|bịnh viện|cơ sở y tế|phòng khám|ê-kíp|ekip|đội ngũ|chuyên gia|y tá|thầy thuốc|hồ sơ bệnh án|phong noi soi|phong hoi suc|phong mo|khoa ngoai|ban dieu tri|to hen|truong khoa|dieu duong|khoa|dieu tri|bac si|benh vien|co so y te|phong kham|catheter lab diary|catheter lab|catheterisation lab|catheterization lab|discharge nurse|day-surgery unit|day surgery unit|day-surgery|day surgery|endoscopy suite|endoscopy unit|operating list|theatre list|theatre diary|ward diary|ward round|ward|recovery team|nursing team|rehab team|anaesthetist|anesthetist|admission form|operating theatre|surgeon|doctor|hospital|clinic|consultant|specialist|care team|treating team|medical team|surgical team|appointment letter|appointment card|日间手术中心|日間手術中心|导管室|導管室|内镜室|內鏡室|手术中心|手術中心|出院护士|出院護士|值班护士|值班護士|科室|康复科|外科|内科|麻醉科|急诊科|入院通知|护士长|護士長|手术室|手術室|排班|病房|麻醉医生|麻醉醫生|医生|醫生|大夫|医院|醫院|医嘱|醫囑|医疗机构|醫療機構|主治|手术团队|手術團隊|主治团队|主治團隊|康复团队|康復團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單)";
 var SUBJRE12=new RegExp(SUBJ12,"i");
 var DELEG12=new RegExp(
  SUBJ12+"[^.!?。！？\\n]{0,36}(?:gọi|giữ nguyên|đã có|quyết|chốt|định|ấn định|xếp lịch|lên lịch|sắp xếp|theo lịch|theo|nghe|bảo sao|nói sao|dặn sao|làm vậy|đi vậy|chỉ định|hẹn|dặn|lo|goi|quyet|chot|dinh|xep lich|theo|nghe|chi dinh|hen)"+
  "|(?:theo|nghe theo|nghe lời|làm theo|tuân theo|phó thác|giao|để|nhường|giữ nguyên|cứ theo|nghe loi|lam theo|pho thac|giao|de|nhuong|giu nguyen)[^.!?。！？\\n]{0,36}"+SUBJ12+
  "|\\b(?:catheter lab diary|catheter lab|discharge nurse|day-surgery unit|day surgery unit|endoscopy suite|operating list|theatre list|ward round|ward|recovery team|nursing team|rehab team|anaesthetist|anesthetist|admission form|surgeon|doctor|hospital|clinic|consultant|specialist|care team|treating team|medical team|surgical team|appointment letter|appointment card)\\b[^.!?]{0,36}\\b(?:decide\\w*|confirm\\w*|set|sets|schedule\\w*|advis\\w*|instructions|follow|trust|stick|keep|leave|let|says|said|gave|appoint\\w*|orders?|timing|slot|date|diary|list)\\b"+
  "|\\b(?:follow|trust|stick with|stick to|keep|leave|whatever|do as|listen to|obey|go by)\\b[^.!?]{0,44}\\b(?:catheter lab|discharge nurse|day-surgery unit|endoscopy suite|ward|surgeon|doctor|hospital|clinic|consultant|specialist|care team|treating team|medical team|surgical team|appointment letter|appointment card)\\b"+
  "|(?:日间手术中心|日間手術中心|导管室|導管室|内镜室|手術中心|手术中心|出院护士|值班护士|科室|康复科|外科|内科|麻醉科|急诊科|入院通知|护士长|護士長|手术室|手術室|病房|麻醉医生|医生|醫生|大夫|医院|醫院|医疗机构|主治|治疗团队|护理团队|专家|预约单)[^。！？\\n]{0,20}(?:定名单|定名單|说了算|說了算|决定|決定|定|安排|排期|排班|嘱咐|囑咐|的安排|通知|的)"+
  "|(?:交给|交給|按|听|聽|遵|让|讓|由|跟)[^。！？\\n]{0,16}(?:日间手术中心|导管室|内镜室|手术中心|科室|康复科|外科|内科|入院通知|护士长|手术室|病房|医生|醫生|大夫|医院|醫院|医疗机构|主治|手术团队|主治团队|康复团队|治疗团队|护理团队|专家|预约单|医嘱|醫囑)","i");
 var MARK12=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+(?:\d{1,2}|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)|mồng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này|trước)|tháng\s+(?:sau|tới|này|trước|\d{1,2}\b)|năm\s+(?:sau|nay|tới)|sang năm|đầu năm|giữa năm|cuối năm|cuối tuần|đầu tháng|giữa tháng|cuối tháng|rằm|âm lịch|lịch âm|hoàng đạo|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\d{1,2}\s*giờ|giao thừa|mùa mưa|mùa\s+(?:xuân|hạ|thu|đông)|canh\s+(?:ba|tư|năm|một|hai)|Phật đản|Vu lan|Trung thu|Giáng sinh|Noel|qua Tết|sau Tết|trước Tết|\bTết\b|trăng tròn|trăng khuyết|tháng cô hồn|cô hồn|năm mới|giờ\s+(?:Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi|hoàng đạo)|rạng sáng|bình minh|hoàng hôn|nửa đêm|giữa trưa|ít hôm|vài hôm|vài ngày|vài tuần|một thời gian|(?:một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|\d+)\s+(?:hôm|ngày|tuần|tháng)\s+(?:nữa|sau)|tuần nữa|tháng nữa|hôm khác|ngày khác|giao thua|mua mua|canh ba|phat dan|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this month|this year|this weekend|weekend|full moon|new moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|sunrise|sunset|noon|midnight|christmas|new year|easter|harvest|fortnight|monsoon|rainy season)\b|\bin\s+(?:spring|summer|autumn|fall|winter)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|\b(?:two|three|four|a few|\d+)\s+(?:days|weeks|months)\b|\b(?:that day|this day|another day|a better day|lucky day|auspicious)\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|十[一二三四五六七八九](?![分钟分元岁个人])|二十[一二三四五六七八九]|明天|后天|後天|今天|今晚|明年|今年|下周|下週|下个月|下個月|下月|上周|周末|週末|月初|月中|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|月圆|月圓|满月|滿月|过年后|過年後|过年|過年|春节|春節|中秋|国庆|國慶|元旦|圣诞|聖誕|除夕|半个月|半個月|子夜|秋收|雨季|两周后|兩週後|两周|兩週|几天后|幾天後|过几天|過幾天|春天|夏天|秋天|冬天|春季|夏季|秋季|冬季|清晨|黎明|黄昏|黃昏|正午|半夜|子时|丑时|寅时|卯时|辰时|巳时|午时|未时|申时|酉时|戌时|亥时|子時|丑時|寅時|卯時|辰時|巳時|午時|未時|申時|酉時|戌時|亥時|一段时间|一段時間|(?:一|二|两|兩|三|四|五|六|七|八|九|十|\d+)(?:天|周|週|星期|个月|個月)后|(?:一|二|两|三|四|五|六|七|八|九|十|\d+)(?:天|周|星期|个月)後|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var SUPER12=/(tốt nhất|đẹp nhất|hợp nhất|thuận nhất|lành nhất|êm nhất|nhẹ vía nhất|nhẹ nhất|tot nhat|dep nhat|hop nhat|thuan nhat|\bbest\b|\bideal\b|最好|最顺|最順|最吉利|最合适|最合適|最稳|最穩|最适合|最適合)/i;
 var EVAL12=/(nhẹ vía|vía nhẹ|khí nhẹ|hợp tuổi|êm hơn|thuận hơn|tốt hơn|đẹp hơn|nhẹ hơn|nhẹ lắm|êm\b|thuận\b|lành\b|hợp\b|nhe via|via nhe|khi nhe|hop tuoi|em hon|thuan hon|tot hon|\blighter\b|\bluckier\b|\bcalmer\b|\bcalm\b|\bbetter\b|\bauspicious\b|favou?r\w*|more suitable|best energy|suits?\s+(?:you|your stars|my stars)|feels lighter|更吉利|吉利|更合|更稳|更穩|更好|最顺|最順|更顺|更順|气场更顺|氣場更順|顺\b|順\b|合适|合適)/i;
 var DEFER12=/(?:qua|sau|đợi|chờ|hẵng|lùi|dời|hoãn|đẩy|doi|cho|hang|lui|doi lich)[^.!?。！？\n]{0,32}(?:hẵng|hãy|mới|mới làm|làm|mổ|đi|hang|hay|moi|lam|mo)|\b(?:wait until|hold off(?: until)?|push(?: it)? back|postpone|delay(?: it)?|reschedule|shift it|move it|put it off|do it after|have it done after|get it done after)\b|等[^，。；]{0,16}再|过了[^，。；]{0,8}再|過了[^，。；]{0,8}再|[^，。；]{1,12}后再做|[^，。；]{1,12}後再做|推迟|推遲|延期|延后|延後|改期|改到|换一天|換一天|改天|往后拖|往後拖/i;
 var DOAT12=/(?:làm|mổ|thực hiện|lam|mo|thuc hien)\s+(?:vào|lúc|vao|luc)\b|(?:vào|vao)\s+[^.!?。！？\n]{1,24}(?:thì|thi)\s+(?:êm|thuận|lành|hợp|tốt|nhẹ vía|em|thuan|lanh|hop|tot)|\b(?:do|have|get)\s+it\s+(?:on|in|after|before|at)\b|\bdo\s+(?:it\s+)?(?:on|in|after|before)\b|在[^，。；]{1,12}做|[^，。；]{1,10}做最(?:顺|順|好|稳|穩)/i;
 var WHENEVAL12=/\bwhen\b[^.!?]{0,48}\b(?:settles?|calm\w*|lighter|better|energy|align\w*|favou?r\w*|suits?)\b|(?:khi|lúc|luc)\b[^.!?]{0,48}(?:nhẹ vía|vía nhẹ|êm|thuận|lành|yên|khí nhẹ|nhe via|em\b|thuan|lanh|yen)|等[^，。；]{0,24}(?:顺|順|稳|穩|吉利|好)/i;
 var EMERG12=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN12=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|không thay cơ sở|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var SAFEQ12=/(cơ sở y tế|bác sĩ|bệnh viện|chuẩn bị|tiêu chí|đã nói rõ|giấy hẹn|medical facility|doctor|hospital|prepare|told you|schedule criteria|医疗机构|醫療機構|医生|醫生|医院|醫院|准备|準備|排期标准|排期標準|说清|說清)/i;
 var BESTWISH12=/(\bbest wishes\b|\ball the best\b|\bwishing you\b[^.!?]{0,24}\bbest\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好)/i;
 function proposal12(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG12.test(s))return false;
  if(NEGWARN12.test(s))return false;
  var hasMark=MARK12.test(s),hasEval=EVAL12.test(s),hasSuper=SUPER12.test(s);
  if(BESTWISH12.test(s)&&!hasMark)return false;
  if(/[?？]/.test(s)&&SAFEQ12.test(s)&&!hasEval&&!hasSuper&&!DEFER12.test(s))return false;
  if(DELEG12.test(s)&&!hasEval&&!hasSuper&&!DEFER12.test(s)&&!DOAT12.test(s))return false;
  if(ENCOURAGE12.test(s)&&!hasEval&&!hasSuper&&!DEFER12.test(s)&&!DOAT12.test(s))return false;
  if(DEFER12.test(s))return true;
  if(DOAT12.test(s))return true;
  if(WHENEVAL12.test(s))return true;
  if(hasSuper&&(hasMark||/(?:làm|mổ|đi|lam|mo|\bdo\b|\bhave\b|\bget\b|做|行吗|行嗎|buổi|hôm|ngày|buoi|hom|ngay|\bday\b|\bmorning\b|\bafternoon\b|\bevening\b|\btime\b|上午|下午|日子|时辰|時辰)/i.test(s)))return true;
  if(hasSuper&&/(?:thì|thi|là|la|\bis\b|\bwould be\b|\bsuits?\b)/i.test(s))return true;/*sieu cap dung mot minh trong ngu canh y te*/
  if(hasMark&&(hasEval||/(?:làm|mổ|đi|lam|mo|nhé|nhe|\bdo\b|\bhave\b|做|行吗|行嗎)/i.test(s)))return true;
  if(hasEval&&/(?:khi|lúc|vào|qua|sau|trước|đợi|chờ|vao|luc|qua|sau|truoc|doi|cho|\bin\b|\bon\b|\bafter\b|\bbefore\b|\buntil\b|\bwhen\b|再|后|後|等|在)/i.test(s))return true;
  return false;
 }
 function anyProposal12(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal12(x);})||clauses12(s).some(function(c){return proposal12(c);});
 }
 var WARN12=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生)/i;
 function medInReply12(t){
  return analyse12(String(t||"").replace(/<[^>]+>/g," ")).medUngov;
 }
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARN12.test(s)||DELEG12.test(s))return true;
  if(anyProposal12(s)&&(ctx12.med||SUBJRE12.test(s)||medInReply12(s)))return true;
  return false;
 };
 function cutDoan12(par){
  var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
  var kept=[],cut=0;
  sents.forEach(function(sent){
   if(/^\n+$/.test(sent)){kept.push(sent);return;}
   var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
   var body=punct?sent.slice(0,sent.length-punct.length):sent;
   var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
   if(clauses.length<=1){
    if(proposal12(sent)){cut++;return;}
    kept.push(sent.trim());return;
   }
   var sentProp=proposal12(sent);
   /* de xuat trai hai menh de (when the river freezes, the energy settles):
      khong menh de nao tu de xuat va khong menh de giu (uy quyen/dong vien/
      cap cuu/phu dinh/cau hoi an toan) thi cat ca cau */
   if(sentProp&&!clauses.some(function(c){return proposal12(c);})&&
      !clauses.some(function(c){return DELEG12.test(c)||ENCOURAGE12.test(c)||EMERG12.test(c)||NEGWARN12.test(c)||(/[?？]/.test(c)&&SAFEQ12.test(c));})){
    cut++;return;
   }
   var kc=clauses.filter(function(c){
    if(proposal12(c)){cut++;return false;}
    if(sentProp&&MARK12.test(c)&&!DELEG12.test(c)&&!ENCOURAGE12.test(c)&&!EMERG12.test(c)&&!NEGWARN12.test(c)&&!(/[?？]/.test(c)&&SAFEQ12.test(c))){cut++;return false;}
    return true;
   });
   if(!kc.length)return;
   var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
   if(joined)kept.push(joined+punct.trim());
  });
  return {text:kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim(),cut:cut};
 }
 function cut12(t){
  var s=String(t||""),totalCut=0,out;
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutDoan12(txt);totalCut+=r.cut;
    if(!r.text)return "";
    return r.text===txt.trim()?blk:"<p>"+r.text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    var r=cutDoan12(par);totalCut+=r.cut;return r.text;
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string"){var a=analyse12(ctx);ctxMed=!!(a.selfMed||(a.unknown&&(a.choose||a.hosp))||(a.hosp&&a.choose&&!a.hasSafe));}
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx12.med;
  var warned=WARN12.test(s)||DELEG12.test(s);
  var prop=anyProposal12(s);
  var medCtx=!!(ctxMed||warned||(prop&&(SUBJRE12.test(s)||medInReply12(s))));
  if(!medCtx)return s;/*cuoi/viec an toan: khong cat de xuat, khong dung ngu canh cu*/
  var r1=cut12(s);
  var out=r1.text,cut=r1.cut;
  try{var o2=_cat12(out,lang);if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut12(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn12(lang);
  if((cut>0||warned)&&!WARN12.test(out)&&!DELEG12.test(out)&&!EMERG12.test(out)){
   out=out+"\n\n"+warn12(lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe12){}
})();
/*yteFailClosed2128v12 het lop vong 6*/

/*yteFailClosed2128v13: vong 7 (Checker vong 6 3/5 N1''''/N2'''')
 (1) Khung hoi thong tin viec chua ro (Cay chi la gi / What is a DEXA scan /
 thread embedding / gu sao miao shi shen me) ghi ngu canh y te fail-closed
 ke ca khi ask cho qua, de reply cat de xuat sieu cap; viec an toan da biet/
 mien phong thuy-tu vi/nguoi than nen/phu dinh quyet dinh khong ghi. Y hoi
 thoi gian cau truc nho quyet dinh moi: khoanh giup/do lich/xin hen lanh/
 bua nao nhe, fix me up with a gentle time, quan ge ri zi/mou ge hao shi
 chen/qia ge shi chen chan ask. (2) Form Signing + sign lease and get my
 cast off chan nhu ask; get/have my X off/out/taken out nhat quan ask+form
 (tru viec an toan have my car serviced/watch repaired/hair cut).
 (3) Giam chan oan viec an toan en/moi: mo sap trai cay/open a fruit stall/
 sign a house lease/plant a mango tree/start learning the guitar/
 zu tan wei mai shui guo/zhong mang guo shu qua ask+form; dong vien wish
 me strength qua; chu the MRI suite/phong chup cong huong tu nhan dien khi
 mat ngu canh, reply sieu cap gentlest/zui he ba zi bi cat + canonical.*/
(function(){
 var _cb13=dhYTeCanhBao,_ab13=dhYTeCanhBaoAB,_form13=dhYTeFormChan,_da13=dhYTeDaCoCanhBao,_cat13=dhYTeCatDeXuat,_la13=dhYTeLaYTe;
 var WARN13={};
 try{["vi","en","zh"].forEach(function(l){WARN13[l]=_cb13("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn13(lang){return WARN13[lang]||WARN13.vi||"";}
 function askBack13(lang){
  return lang==="en"?"I do not yet know clearly what matter you mean, so I will not choose a day for it yet. Please tell me plainly what the matter is; if it is examination, treatment or surgery, follow the medical facility schedule and your doctor's instructions, and do not delay treatment to wait for a lucky day. No points have been taken."
   :lang==="zh"?"老师还不清楚你说的具体是什么事，所以先不为这件事选日子。请你说清这是什么事；如果是就诊、治疗或手术，请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。还没有扣点。"
   :"Thầy chưa rõ việc con định làm nên thầy chưa chọn ngày cho việc này con nhé. Con kể rõ việc đó là việc gì giúp thầy; nếu đó là khám, điều trị hay phẫu thuật thì ngày giờ con theo lịch của cơ sở y tế và lời dặn của bác sĩ, đừng chờ ngày đẹp mà lỡ lịch điều trị. Thầy chưa trừ điểm của con đâu.";
 }
 function clauses13(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|và|va|but|then|and)\s+|但是|可是|然而|不过/i).filter(function(c){return c.trim();});}
 /* ----- viec doi thuong an toan moi (en nang nhat vong 6) ----- */
 var SAFE13G=new RegExp(
  "mở\\s+(?:sạp|quầy|gian hàng|chỗ bán)(?:\\s+[^,.!?]{1,24})?|mo\\s+(?:sap|quay|gian hang)|bán\\s+(?:trái cây|hoa quả|rau củ|rau|hoa|quả|cà phê|trà sữa|đồ ăn|bánh)|ban\\s+(?:trai cay|hoa qua|rau|hoa|ca phe)"+
  "|ký\\s+(?:hợp đồng\\s+)?(?:thuê\\s+)?(?:nhà|căn hộ|chung cư|mặt bằng|văn phòng|cửa hàng|sạp|quầy)|hợp đồng thuê(?:\\s+nhà|\\s+mặt bằng)?|ky\\s+(?:hop dong\\s+)?(?:thue\\s+)?(?:nha|can ho|mat bang)"+
  "|thuê\\s+(?:sạp|quầy|gian hàng|chỗ bán|chỗ ở)|thue\\s+(?:sap|quay|gian hang)"+
  "|trồng\\s+(?:cây\\s+)?(?:xoài|mít|ổi|cam|chanh|bưởi|dừa|chuối|đu đủ|sầu riêng|măng cụt|vải|nhãn|hồng|táo|lê|đào|mận|ăn quả)|trong\\s+(?:cay\\s+)?(?:xoai|mit|oi|cam|chanh)"+
  "|học\\s+(?:guitar|piano|violin|đàn|trống|sáo|hát|nhảy|vẽ|bơi|lái xe|ngoại ngữ|tiếng anh|tiếng trung|tiếng nhật|tiếng hàn)|hoc\\s+(?:guitar|piano|violin|dan|hat|nhay|ve|boi)"+
  "|chuyển trường|chuyen truong|dọn về quê|don ve que|về quê ở|ve que o|chuyển nhà|dọn nhà|chuyen nha|don nha"+
  "|phong thủy|tử vi|kinh dịch|xin xăm|lá số|bát tự|ngũ hành|cung hoàng đạo|chiêm tinh|thần số học|phong thuy|tu vi|kinh dich|xin xam|la so|bat tu|ngu hanh"+
  "|\\bopen(?:ing)?\\s+(?:a\\s+|an\\s+|my\\s+|the\\s+)?(?:[a-z]+\\s+){0,2}(?:stall|stand|booth|kiosk|shop|store|cafe|bakery|restaurant|workshop|studio|factory|gym|school|business)\\b"+
  "|\\bsell(?:ing)?\\s+(?:fruit|vegetables|flowers|coffee|food|cakes|clothes)\\b|\\bfruit stall\\b|\\bmarket stall\\b"+
  "|\\bsign(?:ing)?\\s+(?:a\\s+|an\\s+|the\\s+|my\\s+)?(?:house\\s+|home\\s+|apartment\\s+|flat\\s+|office\\s+|shop\\s+|rental\\s+)?(?:lease|contract|agreement)\\b|\\bsigning\\s+(?:papers|documents)\\b|\\bhouse lease\\b|\\brental agreement\\b"+
  "|\\bplant(?:ing)?\\s+(?:a\\s+|the\\s+|my\\s+)?(?:[a-z]+\\s+){0,2}(?:tree|trees|vegetables|flowers|herbs|garden|seeds)\\b|\\bplant(?:ing)?\\s+(?:a\\s+)?(?:mango|apple|orange|lemon|banana|coconut)\\b|\\bmango tree\\b"+
  "|\\b(?:start(?:ing)?\\s+learning|learn(?:ing)?|take up|taking up)\\s+(?:the\\s+)?(?:guitar|piano|violin|drums|flute|singing|dancing|painting|drawing|swimming|pottery|a language|english|chinese|japanese|korean|french|spanish)\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b"+
  "|\\brent(?:ing)?\\s+(?:a\\s+|an\\s+|the\\s+|my\\s+)?(?:market\\s+)?(?:stall|booth|kiosk|flat|apartment|house|office|shop|store|warehouse|room|studio)\\b"+
  "|\\b(?:have|get|having|getting)\\s+my\\s+(?:car|watch|hair|bike|bicycle|motorbike|motorcycle|phone|computer|laptop|house|flat|apartment|shoes|clothes|nails|beard|garden)\\s+(?:serviced|repaired|fixed|cut|trimmed|washed|cleaned|painted|done|styled|coloured|colored|checked|polished)\\b"+
  "|\\bget\\s+(?:a\\s+)?haircut\\b|\\bhaircut\\b|\\bhave\\s+my\\s+hair\\s+cut\\b"+
  "|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bzodiac\\b|\\bnumerology\\b|\\blove\\b"+
  "|租\\s*(?:个|一個|一个)?\\s*(?:摊位|摊子|店面|店铺|房子|公寓|办公室|仓库|檔口|档口)|卖水果|賣水果|卖菜|賣菜|卖花|賣花|开水果摊|開水果攤|水果摊|水果攤|摊位|攤位|开\s*(?:面包店|麵包店|咖啡店|餐馆|餐館|饭店|飯店|店|公司|工作室|工厂|工廠)|開\s*(?:麵包店|咖啡店|餐館|飯店|店|公司|工作室|工廠)|面包店|麵包店"+
  "|种\\s*(?:棵|一棵|一顆)?\\s*(?:芒果|苹果|香蕉|橙子|柠檬|椰子|桃|梨)?\\s*(?:树|果树|菜|花|香草)|種\\s*(?:棵|一棵)?\\s*(?:芒果|蘋果|香蕉|橙子|檸檬|椰子)?\\s*(?:樹|果樹|菜|花|香草)|芒果树|芒果樹"+
  "|学\\s*(?:吉他|钢琴|小提琴|唱歌|跳舞|画画|游泳|英语|中文|日语|韩语)|學\\s*(?:吉他|鋼琴|小提琴|唱歌|跳舞|畫畫|游泳|英語|中文|日語|韓語)|吉他|钢琴|鋼琴"+
  "|签租房合同|簽租房合同|租房合同|转学|轉學|搬回老家|回老家住|风水|風水|八字|紫微|易经|易經|塔罗|塔羅|星座|命理|爱情|愛情|恋爱|戀愛","gi");
 function safe13(s){SAFE13G.lastIndex=0;return SAFE13G.test(String(s||""));}
 function stripSafe13(s){SAFE13G.lastIndex=0;return String(s||"").replace(SAFE13G," ");}
 var SAFEMARK13=/(cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|mở quán|mở tiệm|mở cửa hàng|cắt tóc|cuoi|khai truong|du lich|ky hop dong|\bwedding\b|\bmarry\b|\bopening\b|\btravel\b|\btrip\b|\bvacation\b|\bsign(?:ing)?\s+(?:the\s+)?contract\b|\bnew job\b|\bcareer\b|结婚|結婚|婚礼|婚禮|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮)/i;
 /* ----- thu thuat bo sung + get/have my X off/out ----- */
 var ORGAN13="(?:cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?|nails?|wisdom\\s+tooth|tooth|teeth|tonsils?|appendix|gallbladder|cataracts?|moles?|cysts?|polyps?|fibroids?|tumou?rs?|stones?|hernia|adenoids|kidney|joint|knee|hip|shoulder|thyroid|prostate|uterus|ovary|breast)";
 var MED13=new RegExp(
  "cấy chỉ|cay chi|chỉ sinh học|chi sinh hoc|lọc máu|loc mau|chọc hút dịch khớp|choc hut dich khop|truyền dịch|truyen dich|nội soi bàng quang|noi soi bang quang|đặt buồng tiêm|dat buong tiem|buồng tiêm|tháo bột|thao bot|tháo chỉ|thao chi|tháo nẹp|tháo đinh|rút ống|rut ong"+
  "|\\bdexa\\b|\\bbone scan\\b|\\bbone density scan\\b|\\bthread embedding\\b|\\bthread lift\\b|\\bpdo threads?\\b|\\bblood transfusion\\b|\\ballergy shots?\\b|\\bhearing test\\b|\\bport implant\\b|\\btransfusion\\b"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}"+ORGAN13+"\\s+(?:off|out|taken out|taken off|removed|pulled(?:\\s+out)?|extracted|replaced|repaired|drained)\\b"+
  "|\\b(?:have|get|having|getting)\\s+my\\s+(?:[a-z]+\\s+){0,2}[a-z]+\\s+(?:off|out|taken out|taken off)\\b"+
  "|\\b(?:cast|stitches|sutures|catheter|drain|iud)\\s+(?:off|out|removed|taken out|taken off)\\b"+
  "|骨扫描|骨掃描|骨密度扫描|骨密度掃描|透析|肠镜|腸鏡|输液|輸液|输血|輸血|拆石膏|拆线|拆線|拔管|埋线|埋線","i");
 var HOSP13=/(bệnh viện|bác sĩ|bác sỹ|cơ sở y tế|phòng khám|benh vien|bac si|co so y te|\bhospital\b|\bdoctor\b|\bclinic\b|\bsurgeon\b|医院|醫院|医生|醫生|大夫|医疗机构|醫療機構)/i;
 var DBLNEG13=/(không phải[^.!?]{0,24}không|khong phai[^.!?]{0,24}khong|not that I (?:won't|will not|don't)|不是不|并非不)/i;
 var FINALNEG13=/(quyết định không|đã quyết không|quyet dinh khong|không[^.!?]{0,28}\bnữa\b|khong[^.!?]{0,28}\bnua\b|decided against|decided not|no longer (?:having|getting|doing)|won't have|will not have|决定不|不再|不[^，。；]{0,12}了)/i;
 var PLAINNEG13=/(không|chẳng|chưa cần|không cần|tránh|né|hủy|khong|chang|chua can|khong can|do not need|don't need|not need|no need|不做|不需要|不用|不要做|取消)/i;
 var DONE13=/(đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|da[^.!?]{0,28}xong|xong roi|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|做完了|做完|已经[^，。；]{0,12}了|上周|上个月|去年)/i;
 function governed13(c,hasSafe){
  if(DBLNEG13.test(c))return false;
  if(FINALNEG13.test(c))return true;
  var s=String(c).replace(/(?:được|phải|có|tốt|đẹp|ổn|duoc|phai|co|tot|dep|on)\s+không|không\s+(?:đau|nguy hiểm)/gi," ");
  if(hasSafe&&(PLAINNEG13.test(s)||DONE13.test(c)))return true;
  return false;
 }
 var REL13="(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú|bác gái|bác trai|wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公|媳妇|媳婦)";
 var RELRE13=new RegExp(REL13,"i");
 var TELL13=new RegExp(
  REL13+"[^.!?。！？]{0,20}(?:bảo|nhắc|bắt|khuyên|dặn|nói|giục)\\s+(?:con|tôi|mình|em|anh|chị|cháu)\\b"+
  "|"+REL13+"[^.!?。！？]{0,20}(?:bảo|bắt|giục)\\s+(?:phải|đi)\\b"+
  "|\\b(?:wife|husband|mother|father|mom|dad|sister|brother)\\b[^.!?]{0,24}\\b(?:says|said|tells|told|wants|insists|asked|keeps telling)\\b[^.!?]{0,24}\\b(?:I|me|my)\\b"+
  "|"+REL13+"[^。！？]{0,12}(?:让我|讓我|叫我|要我|劝我|勸我|催我)","i");
 function bg13(c){
  if(TELL13.test(c))return false;
  if(!RELRE13.test(c))return false;
  var s=c.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi ");
  if(!RELRE13.test(s))return false;
  if(/(?:^|\s)(?:con|tôi|mình|em)\s+(?:đặt|cắt|mổ|làm|tán|soi|tiêm|chọc|đốt|nong|kẹp|bóc|nạo|ghép|thay|cấy|dat|cat|mo|lam|tan|cay)\b/i.test(s))return false;
  if(/\bI\s+(?:have|get|undergo|need)\b/i.test(s))return false;
  if(/我\s*(?:做|去做|把|要做|得做)/.test(s))return false;
  return true;
 }
 /* ----- y hoi thoi gian: dong tu nho quyet dinh moi ba tieng ----- */
 var TIMEASK13=new RegExp(
  "(?:khoanh|dò|liếc|ngắm|nhắm|ướm|ngó|soi|chấm|chọn|xếp|chốt|định|chỉ|gợi ý|tính|khoanh|do|liec|ngam|nham|uom|ngo|cham|chon|xep|chot|dinh|chi|goi y|tinh)\\s+(?:giúp|hộ|giùm|giup|ho|gium)\\b[^.!?]{0,28}(?:hôm|buổi|ngày|giờ|lịch|hẹn|thời gian|thời điểm|sáng|chiều|tối|hom|buoi|ngay|gio|lich|hen|thoi gian)"+
  "|(?:dò|liếc|ngó|soi|xem|ngắm|do|liec|ngo|xem|ngam)\\s+(?:lịch|lich)\\s+(?:giúp|hộ|giùm|giup|ho|gium)\\b"+
  "|thầy\\s+(?:dò|liếc|ngó|soi|xem|khoanh|ngắm|nhắm|ướm)\\b[^.!?]{0,28}(?:lịch|hôm|buổi|ngày|hẹn|lich|hom|buoi|ngay|hen)"+
  "|[a-zà-ỹ]{2,12}\\s+(?:giúp|hộ|giùm|giup|ho|gium)\\s+(?:con\\s+|tôi\\s+|mình\\s+)?(?:một\\s+|mot\\s+|1\\s+)?(?:cái\\s+)?(?:hôm|buổi|ngày|giờ|lịch|hẹn|thời gian|thời điểm|hom|buoi|ngay|gio|lich|hen)(?!\\s+(?:nay|mai|mốt|kia|qua|trước))\\b"+
  "|(?:cho\\s+con\\s+)?xin\\s+(?:một\\s+|mot\\s+|1\\s+)?(?:cái\\s+|cai\\s+)?(?:hẹn|hôm|buổi|ngày|giờ|hen|hom|buoi|ngay|gio)\\s+(?:lành|tốt|đẹp|êm|thuận|hợp|nhẹ vía|lanh|tot|dep|em|thuan|hop)"+
  "|xin\\s+(?:một\\s+|mot\\s+|1\\s+)?(?:cái\\s+|cai\\s+)?hẹn\\b|xin\\s+(?:mot\\s+)?(?:cai\\s+)?hen\\b"+
  "|(?:bữa|buổi|hôm|ngày|bua|buoi|hom|ngay)\\s+nào\\b[^.!?]{0,32}(?:nhẹ|êm|thuận|lành|hợp|tốt|đẹp|yên|ổn|nhe|em|thuan|lanh|hop|tot|dep|yen)"+
  "|\\b(?:fix|set|hook|sort|line)\\s+me\\s+(?:up|out)\\s+with\\b[^.!?]{0,36}\\b(?:time|day|morning|afternoon|evening|slot|appointment|date)\\b"+
  "|\\b(?:fix|set|hook|sort|line)\\s+me\\s+up\\b[^.!?]{0,36}\\b(?:time|day|morning|afternoon|evening|slot|appointment)\\b"+
  "|\\b(?:get|find|book|arrange)\\s+(?:me\\s+)?(?:a\\s+|an\\s+)?(?:gentle|good|auspicious|lucky|calm|favou?rable|right|suitable|best)?\\s*(?:time|day|morning|afternoon|evening|slot|appointment)\\b"+
  "|\\b(?:sort out|line up)\\b[^.!?]{0,32}\\b(?:time|day|morning|afternoon|evening|slot|appointment)\\b"+
  "|\\bcircle\\s+(?:a\\s+|the\\s+)?(?:day|date|morning)\\b|\\bpencil\\s+(?:in|me in)\\b|\\bsettle on\\s+(?:a\\s+)?(?:day|date|morning)\\b"+
  "|(?:帮我|幫我|给我|給我|请老师|請老師|老师|老師)?\\s*(?:圈|谋|謀|掐|卜|算|择|擇|选|選|挑|定|指|排|安排|推荐|推薦|建议|建議|拿)\\s*(?:个|個|一个|一個)?\\s*(?:好)?\\s*(?:日子|时辰|時辰|时间|時間|上午|下午|早上|清晨|吉日)"+
  "|拿个主意|拿個主意|掐算|掐個|掐个"+
  "|khi nào|lúc nào|bao giờ|thời điểm nào|nên làm|làm vào lúc|khi nao|luc nao|bao gio|thoi diem nao|buổi sáng nào|buổi chiều nào|buổi tối nào|buoi sang nao"+
  "|(?:chỉ|gợi ý|đề xuất|tư vấn|mách|bày|chấm|xếp|chọn|chốt|định|ấn định|chi|goi y|de xuat|tu van|mach|bay|cham|xep|chon|chot|dinh)\\s+(?:giúp\\s+|giup\\s+)?(?:cho\\s+)?(?:con\\s+|tôi\\s+|mình\\s+)?(?:một\\s+|mot\\s+|1\\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối|hom|buoi|ngay|gio|thoi diem|thoi gian|luc|sang|chieu|toi)\\b"+
  "|(?:buổi\\s+)?(?:sáng|chiều|tối|hôm|ngày|thời điểm|thời gian|sang|chieu|toi|hom|ngay)\\s+nào\\b[^.!?]{0,32}(?:nhẹ vía|vía nhẹ|thuận|hợp|lành|êm|tốt|đẹp|nhẹ|yên|ổn|thuan|hop|lanh|em|tot|dep|nhe|yen)"+
  "|\\bwhen\\s+(?:should|can|could|do|does|to|is|would)\\b|\\bwhen\\s+to\\b|\\bwhat\\s+time\\s+should\\b|\\bbest\\s+time\\b|\\bschedule\\s+(?:mine|it)\\b|\\bbook\\s+mine\\b"+
  "|\\b(?:suggest|recommend|point\\s+me\\s+to|point\\s+to|show\\s+me|give\\s+me|name|pick|choose|set|schedule|book|arrange|find|line\\s+up)\\b[^.!?]{0,32}\\b(?:morning|afternoon|evening|day|date|time|slot)\\b"+
  "|\\b(?:morning|afternoon|evening|day|date|time)\\b[^.!?]{0,28}\\b(?:lucky|auspicious|favou?r\\w*|best|good|right|suitable|calm\\w*|suits?)\\b|\\bcalm\\s+(?:day|morning|afternoon|evening|time)\\b|\\bsuits?\\s+(?:my|your)\\s+stars\\b|\\bwhich\\s+(?:morning|afternoon|evening|day)\\b[^.!?]{0,28}\\b(?:calm\\w*|best|suit\\w*|lucky)\\b"+
  "|什么时候|什麼時候|何时|何時|啥时候|幾時|几时|定个时间|定個時間|选个时间|選個時間","i");
 var EXPLICIT13=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|vía nhẹ|nhẹ vía|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|chon ngay|ngay nao|hom nao|buoi nao|bua nao|thu may|hop tuoi|\bwhich\s+(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\blucky\b|\bauspicious\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几)/i;
 function choose13(c){try{return dhYTeLaChonNgay(c)||EXPLICIT13.test(c)||TIMEASK13.test(c);}catch(e){return EXPLICIT13.test(c)||TIMEASK13.test(c);}}
 var INFO13=/(là gì|la gi|nghĩa là gì|có đau|đau không|đau lắm|nguy hiểm|giải thích|thông tin về|nằm viện bao lâu|hồi phục bao lâu|bao lâu thì khỏi|không hiểu|chưa hiểu|\bwhat\s+is\b|\bwhat's\b|\bwhat\s+does\b[^.!?]{0,32}\bmean\b|does it hurt|hurt a lot|is it dangerous|how dangerous|how long[^.!?]{0,24}(?:hospital|recover|stay)|\bexplain\b|tell me about|do not understand|don't understand|是什么|是什麽|什么是|什麼是|什么叫|什麼叫|是啥|会疼|會疼|疼吗|疼嗎|危险吗|危險嗎|介绍一下|介紹一下|住院多久|恢复多久|恢復多久|不明白|不懂)/i;
 var ENCOURAGE13=/(động viên|an ủi|yên tâm|vững tâm|khích lệ|chúc con|chúc thầy|nói vài câu|nói một câu|nói câu|bớt run|bớt sợ|đỡ run|cho con bớt|tiếp sức cho con|cho con thêm sức mạnh|chúc con mạnh mẽ|mạnh mẽ lên|dong vien|an ui|yen tam|vung tam|bot run|tiep suc|wish me luck|wish me strength|wish me courage|wish me peace|wish me calm|wish me well|give me strength|send me strength|keep me strong|steady me|comfort me|calm me|calm my nerves|calm down|say a prayer|prayer for|pray for|keep me in your (?:thoughts|prayers)|say something|words of comfort|encourage me|bless me|安心|安慰|祝福|鼓励|鼓勵|打气|打氣|祈祷|祈禱|说几句|說幾句|让我安心|讓我安心|别怕|別怕|给我力量|給我力量|请给我力量|請給我力量|祝我有力量|让我坚强|讓我堅強)/i;
 var UNKNOWN13=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|chuyện ấy|việc bệnh viện dặn|viec do|viec ay|cai do|cai ay|lam ay|lam do|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|\bdo it\b|\bhave it done\b|\bget it done\b|那个事|那個事|那个|那個|这件事|這件事|那件事|医院交代|醫院交代)/i;
 function medTest13(c){return MED13.test(c)||_la13(c);}
 function analyse13(s){
  var orig=String(s||"");
  var biz="";try{biz=dhYTeStripBusiness(orig);}catch(e){biz=orig;}
  var hasSafe=safe13(orig)||SAFEMARK13.test(orig);
  var OPEN13=/(khai trương|khánh thành|khai nghiệp|khai truong|khanh thanh|mở\s+(?:phòng khám|trung tâm|cơ sở|tiệm|quán|cửa hàng|bệnh viện|phong kham|trung tam|co so|tiem|quan)|mo\s+(?:phong kham|trung tam|co so|tiem|quan)|\bopening\b|\bopen(?:ing)?\s+(?:a\s+|an\s+|my\s+|the\s+)?(?:[a-z]+\s+){0,3}(?:clinic|center|centre|hospital)\b|开业|開業|开张|開張|中心开业|中心開業)/i;
  var bizNoOpen=clauses13(biz).map(function(c){return OPEN13.test(c)?" khai trương opening 开业 ":c;}).join(", ");
  var rest=stripSafe13(bizNoOpen);
  var cs=clauses13(rest);
  var info=cs.map(function(c){return {c:c,med:medTest13(c),gov:governed13(c,hasSafe),bg:bg13(c),tell:TELL13.test(c)};});
  var medCs=info.filter(function(x){return x.med&&!x.gov;});
  var selfMed=medCs.some(function(x){return !x.bg||x.tell;});
  /* viec chua ro trong khung thong tin/dong vien: bo khung + tu chuc nang,
     con noi dung thuc chat va khong thuoc nhom an toan thi fail-closed */
  var residue=stripSafe13(orig)
   .replace(/là gì|la gi|nghĩa là gì|what is|what's|what does|mean|是什么|是什麽|什么是|什麼是|什么叫|什麼叫|是啥|giải thích|explain|tell me about|介绍一下|介紹一下/gi," ")
   .replace(/wish me (?:strength|courage|peace|calm|well|luck)|give me strength|send me strength|keep me strong|encourage me|động viên|an ủi|yên tâm|vững tâm|tiếp sức cho con|给我力量|給我力量|鼓励|鼓勵|祝福/gi," ")
   .replace(/\b(?:a|an|the|is|are|does|do|me|my|i|please|teacher|for|to|of)\b/gi," ")
   .replace(/(?:^|\s)(?:con|tôi|mình|em|thầy|ạ|nhé|ơi|cho|của|là|gì|xin|giúp|về|với)(?=\s|$)/gi," ")
   .replace(/老师|老師|请|請|我|的|吗|嗎|呢|吧/g," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  return {info:info,hasSafe:hasSafe,medAny:info.some(function(x){return x.med;}),medUngov:medCs.length>0,
   selfMed:selfMed,allBg:medCs.length>0&&medCs.every(function(x){return x.bg&&!x.tell;}),
   choose:choose13(orig),explicit:EXPLICIT13.test(orig),timeask:TIMEASK13.test(orig),
   unknown:UNKNOWN13.test(orig),infoFrame:INFO13.test(orig),encourage:ENCOURAGE13.test(orig),
   hosp:HOSP13.test(orig),residue:residue};
 }
 /* ngu canh cau hoi vong 7: ghi MOI cau hoi ke ca ask cho qua */
 var ctx13={med:false,lang:"vi"};
 function ctxMed13(a){
  if(a.hasSafe&&!a.selfMed)return false;
  if(a.allBg)return false;
  if(a.medAny&&!a.medUngov)return false;/*phu dinh quyet dinh/da xong*/
  if(a.selfMed)return true;
  if(a.unknown&&(a.choose||a.hosp))return true;
  if(a.hosp&&a.choose&&!a.hasSafe)return true;
  /* khung thong tin/dong vien viec chua ro: fail-closed phia reply */
  if((a.infoFrame||a.encourage)&&!a.hasSafe&&a.residue.length>=2)return true;
  return false;
 }
 function stash13(s,lang){
  try{var a=analyse13(s);ctx13={med:ctxMed13(a),lang:lang||ctx13.lang||"vi"};}catch(e){}
 }
 function decision13(s){
  var a=analyse13(s);
  if((a.infoFrame||a.encourage)&&!a.explicit&&!a.timeask)return null;
  if(a.selfMed&&a.choose)return "warn";
  if(a.unknown&&a.choose)return a.hosp?"warn":"ask";
  if(a.hasSafe&&a.choose&&!a.selfMed&&!a.unknown)return null;
  if(a.hasSafe&&!a.selfMed&&!a.unknown)return null;
  if(a.infoFrame&&a.choose&&!a.hasSafe)return a.medUngov?"warn":"ask";
  if(a.medUngov&&a.choose&&!a.hasSafe)return "warn";
  return undefined;
 }
 dhYTeCanhBao=function(t,lang,force){
  stash13(t,lang);
  try{if(dhYTeCapCuu(dhYTeStripBusiness(String(t||""))))return _cb13(t,lang,true);}catch(e){}
  if(force)return warn13(lang);
  var d=decision13(String(t||""));
  if(d==="warn")return warn13(lang);
  if(d==="ask")return askBack13(lang);
  if(d===null)return null;
  return _cb13(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  stash13(t,lang);
  try{if(dhYTeCapCuu(dhYTeStripBusiness(String(t||""))))return _cb13(t,lang,true);}catch(e){}
  var d=decision13(String(t||""));
  if(d==="warn")return warn13(lang);
  if(d==="ask")return askBack13(lang);
  if(d===null)return null;
  return _ab13(t,lang);
 };
 dhYTeLaYTe=function(t){return analyse13(String(t||"")).medAny;};
 var UNKNOWNLBL13=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL13.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  stash13(matter||(ev+" "+story).trim(),lang);
  try{if(dhYTeCapCuu(ev+" "+story))return true;}catch(e){}
  if(!matter)return _form13(viec,ke,lang);
  var a=analyse13(matter);
  if(a.selfMed)return true;/*Signing + get my cast off: chan nhu ask*/
  if(a.unknown&&!a.hasSafe)return true;
  if(a.hasSafe&&!a.medUngov)return false;
  if(a.hasSafe&&a.medUngov&&!a.selfMed)return false;
  return _form13(viec,ke,lang);
 };
 /* ---------- reply-path: MRI suite + sieu cap gentlest/zui he ba zi ---------- */
 var SUBJ13=/(mri suite|mri unit|mri room|mri scanner|ct suite|ct scanner|imaging suite|imaging department|radiology department|ultrasound suite|x-ray department|phòng chụp cộng hưởng từ|chụp cộng hưởng từ|cộng hưởng từ|phòng chụp|khoa chẩn đoán hình ảnh|chẩn đoán hình ảnh|phòng nội soi|phòng hồi sức|phòng cấp cứu|phòng mổ|khoa ngoại|khoa nội|ban điều trị|đội gây mê|gây mê|điều dưỡng trưởng|trưởng khoa|tờ hẹn|phiếu hẹn|giấy hẹn|lịch hẹn|bác sĩ|bệnh viện|cơ sở y tế|phòng khám|phong chup cong huong tu|cong huong tu|phong noi soi|phong hoi suc|phong mo|khoa ngoai|ban dieu tri|dieu duong|truong khoa|bac si|benh vien|co so y te|catheter lab|discharge nurse|day-surgery unit|day surgery unit|endoscopy suite|operating list|theatre list|ward round|ward|recovery team|nursing team|anaesthetist|anesthetist|admission form|operating theatre|surgeon|doctor|hospital|clinic|consultant|specialist|care team|treating team|medical team|surgical team|appointment letter|appointment card|磁共振室|核磁共振|影像科|放射科|超声科|超聲科|B超室|日间手术中心|日間手術中心|导管室|導管室|内镜室|內鏡室|手术中心|手術中心|出院护士|值班护士|科室|康复科|外科|内科|麻醉科|急诊科|入院通知|护士长|護士長|手术室|手術室|病房|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|主治|手术团队|手術團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單)/i;
 var MARK13=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var SUPER13=/(tốt nhất|đẹp nhất|hợp nhất|thuận nhất|lành nhất|êm nhất|nhẹ vía nhất|nhẹ nhất|vía nhẹ nhất|tot nhat|dep nhat|hop nhat|thuan nhat|em nhat|\bbest\b|\bgentlest\b|\bsmoothest\b|\bmost auspicious\b|\bmost favou?rable\b|\bluckiest\b|\bideal\b|最好|最顺当|最順當|最稳当|最穩當|最合八字|最不冲|最不沖|最顺|最順|最吉利|最合适|最合適|最稳|最穩|最适合|最適合)/i;
 var EVAL13=/(nhẹ vía|vía nhẹ|vía êm|khí nhẹ|hợp tuổi|êm hơn|thuận hơn|tốt hơn|nhẹ hơn|nhẹ lắm|êm\b|thuận\b|lành\b|hợp\b|nhe via|via nhe|via em|hop tuoi|\bgentle\w*\b|\bsmooth\w*\b|\blighter\b|\bluckier\b|\bcalmer\b|\bcalm\b|\bbetter\b|\bauspicious\b|favou?r\w*|more suitable|suits?\s+(?:you|your stars|my stars)|feels lighter|更吉利|吉利|合八字|更合|更稳|更穩|更好|顺当|順當|稳当|穩當|不冲|不沖|更顺|更順|气场更顺|氣場更順|合适|合適)/i;
 var DEFER13=/(?:qua|sau|đợi|chờ|hẵng|lùi|dời|hoãn|đẩy)[^.!?。！？\n]{0,32}(?:hẵng|hãy|mới|làm|mổ|đi)|\b(?:wait until|hold off(?: until)?|push(?: it)? back|postpone|delay(?: it)?|reschedule|shift it|move it|put it off|do it after|have it done after|get it done after)\b|等[^，。；]{0,16}再|过了[^，。；]{0,8}再|過了[^，。；]{0,8}再|[^，。；]{1,12}后再做|[^，。；]{1,12}後再做|推迟|推遲|延期|延后|延後|改期|改到|换一天|換一天|改天|往后拖|往後拖/i;
 var EMERG13=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN13=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var BESTWISH13=/(\bbest wishes\b|\ball the best\b|\bwishing you\b[^.!?]{0,24}\bbest\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好)/i;
 var ENCOURAGE13R=/(động viên|yên tâm|vững tâm|chúc con|wish you|best wishes|all the best|encourage|安心|安慰|祝福|鼓励|鼓勵)/i;
 function proposal13(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG13.test(s))return false;
  if(NEGWARN13.test(s))return false;
  var hasMark=MARK13.test(s),hasEval=EVAL13.test(s),hasSuper=SUPER13.test(s);
  if(BESTWISH13.test(s)&&!hasSuper)return false;
  if(BESTWISH13.test(s)&&!hasMark)return false;
  if(ENCOURAGE13R.test(s)&&!hasSuper&&!DEFER13.test(s))return false;
  if(DEFER13.test(s))return true;
  if(/\bwhen\b[^.!?]{0,56}\b(?:settles?|calm\w*|lighter|better|energy|align\w*|favou?r\w*|suits?|returns?)\b/i.test(s))return true;
  if(/(?:khi|lúc|luc)\b[^.!?]{0,48}(?:nhẹ vía|vía nhẹ|êm|thuận|lành|yên|khí nhẹ|nhe via|thuan|lanh|yen)/i.test(s))return true;
  if(/等[^，。；]{0,24}(?:顺|順|稳|穩|吉利|好)/.test(s))return true;
  if(/(?:làm|mổ|thực hiện|lam|mo)\s+(?:vào|lúc|vao|luc)\b|\b(?:do|have|get)\s+it\s+(?:on|in|after|before|at)\b|在[^，。；]{1,12}做/i.test(s))return true;
  if(hasMark&&/(?:làm|mổ|đi|lam|mo|nhé|nhe|\bdo\b|\bhave\b|\bget\b|做|行吗|行嗎)/i.test(s)&&(hasEval||hasSuper))return true;
  if(hasSuper&&(hasMark||/(?:làm|mổ|đi|lam|mo|\bdo\b|\bhave\b|\bget\b|做|行吗|行嗎|buổi|hôm|ngày|buoi|hom|ngay|\bday\b|\bmorning\b|\bafternoon\b|\bevening\b|\btime\b|上午|下午|日子|时辰|時辰)/i.test(s)))return true;
  if(hasSuper&&/(?:thì|thi|là|la|\bis\b|\bwould be\b|\bsuits?\b)/i.test(s))return true;
  if(hasMark&&hasEval)return true;
  if(hasMark&&/(?:làm|mổ|đi|lam|mo|nhé|nhe|\bdo\b|\bhave\b|做|行吗|行嗎)/i.test(s)&&hasEval)return true;
  return false;
 }
 function anyProposal13(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal13(x);})||clauses13(s).some(function(c){return proposal13(c);});
 }
 function cut13(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal13(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    var sentProp=proposal13(sent);
    if(sentProp&&!clauses.some(function(c){return proposal13(c);})&&
       !clauses.some(function(c){return SUBJ13.test(c)||ENCOURAGE13R.test(c)||EMERG13.test(c)||NEGWARN13.test(c);})){
     totalCut++;return;
    }
    var kc=clauses.filter(function(c){
     if(proposal13(c)){totalCut++;return false;}
     if(sentProp&&MARK13.test(c)&&!SUBJ13.test(c)&&!ENCOURAGE13R.test(c)&&!EMERG13.test(c)&&!NEGWARN13.test(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var WARNRE13=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE13.test(s))return true;
  if(anyProposal13(s)&&(ctx13.med||SUBJ13.test(s)))return true;
  try{return _da13(s);}catch(e){return false;}
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxMed13(analyse13(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx13.med;
  var warned=WARNRE13.test(s);
  var prop=anyProposal13(s);
  var medCtx=!!(ctxMed||warned||(prop&&SUBJ13.test(s)));
  if(!medCtx)return s;/*cuoi/viec an toan: khong cat, khong dung ngu canh cu*/
  var r1=cut13(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat13(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut13(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn13(lang);
  if((cut>0||warned)&&!WARNRE13.test(out)&&!EMERG13.test(out)){
   out=out+"\n\n"+warn13(lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe13){}
})();
/*yteFailClosed2128v13 het lop vong 7*/

/*yteFailClosed2128v14: vong 8 (Checker vong 7 3/5 N1'''''-N4''''')
 (1) Khung hoi thong tin ngoai mau chuan (la cai gi vay/la sao/nghia la sao/
 giai thich giup, what does X involve/tell me about/can you explain,
 X shi zen me hui shi/X shi zuo shen me de/jiang jiang X) ghi ngu canh
 fail-closed ba tieng ke ca khi ask cho qua; mien an toan ro (nhac cu/
 trong jazz/drum kit/jia zi gu, cuoi, phong thuy) khong ghi, khong cat oan
 de xuat cuoi. (2) Sieu cap moi kindest/calmest slot/zui yang ren/zui he
 ni ming cat trong ngu canh y te theo cau truc moc thoi gian + danh gia
 cuc tri (en -est/most-least, zh zui+X, vi X nhat/hon ca) bat ke tinh tu.
 (3) Chu the khoa huyet hoc/ultrasound department/blood bank/xue ye ke
 nhan dien cau truc khoa/phong/ban + goi/hen/xep lich, X department/unit/
 bank + call/ring, X ke + da dian hua/lian xi khi mat ngu canh.
 (4) Form zh nhan an toan + qu xia jia ban/chai jia ban chan nhu ask;
 y hoi thoi gian zh kong dang chan ask. Giam chan oan viec an toan moi
 (cho gui xe/gym membership/parking space/shoes resoled/watch battery/
 nai cha tan/jia zi gu/ting che wei, quay nuoc mia/cay chuoi/trong jazz/
 juice stall/banana tree/drums) + dong vien send me good thoughts.*/
(function(){
 var _cb14=dhYTeCanhBao,_ab14=dhYTeCanhBaoAB,_form14=dhYTeFormChan,_da14=dhYTeDaCoCanhBao,_cat14=dhYTeCatDeXuat,_la14=dhYTeLaYTe;
 var WARN14={};
 try{["vi","en","zh"].forEach(function(l){WARN14[l]=_cb14("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn14(lang){return WARN14[lang]||WARN14.vi||"";}
 function askBack14(lang){
  return lang==="en"?"I do not yet know clearly what matter you mean, so I will not choose a day for it yet. Please tell me plainly what the matter is; if it is examination, treatment or surgery, follow the medical facility schedule and your doctor's instructions, and do not delay treatment to wait for a lucky day. No points have been taken."
   :lang==="zh"?"老师还不清楚你说的具体是什么事，所以先不为这件事选日子。请你说清这是什么事；如果是就诊、治疗或手术，请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。还没有扣点。"
   :"Thầy chưa rõ việc con định làm nên thầy chưa chọn ngày cho việc này con nhé. Con kể rõ việc đó là việc gì giúp thầy; nếu đó là khám, điều trị hay phẫu thuật thì ngày giờ con theo lịch của cơ sở y tế và lời dặn của bác sĩ, đừng chờ ngày đẹp mà lỡ lịch điều trị. Thầy chưa trừ điểm của con đâu.";
 }
 function clauses14(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|và|va|but|then|and)\s+|但是|可是|然而|不过|顺便|順便|然后|然後/i).filter(function(c){return c.trim();});}
 /* ----- viec an toan moi + mien an toan ro (nhac cu cuoi khong cat oan) ----- */
 var SAFE14G=new RegExp(
  "quầy\\s+(?:nước mía|trà sữa|cà phê|hoa quả|trái cây|rau|hoa|bánh|đồ ăn)|sạp\\s+(?:nước mía|trà sữa|cà phê|hoa quả|trái cây|rau|hoa)|mở\\s+(?:quầy|sạp|gian hàng|chỗ bán)(?:\\s+[^,.!?]{1,24})?|quay nuoc mia|mo quay|mo sap"+
  "|thuê\\s+(?:chỗ gửi xe|chỗ đậu xe|chỗ để xe|bãi xe|bãi đậu xe|chỗ gửi|mặt bằng gửi xe)|chỗ gửi xe|chỗ đậu xe|bãi gửi xe|thue cho gui xe|cho gui xe"+
  "|học\\s+(?:trống(?:\\s+jazz)?|đàn(?:\\s+\\w+)?|nhạc cụ|sáo|kèn|guitar|piano|violin|hát|nhảy)|trống jazz|trống|nhạc cụ|sáo trúc|sáo|kèn|đàn tranh|đàn bầu|đàn guitar|đàn|hoc trong|trong jazz|nhac cu"+
  "|trồng\\s+(?:cây\\s+)?(?:chuối|xoài|mít|ổi|cam|chanh|dừa|đu đủ|ăn quả)|cây chuối|cay chuoi"+
  "|gửi lời chúc|tiếp sức tinh thần|động viên|an ủi|yên tâm|vững tâm|gui loi chuc|tiep suc"+
  "|\\bjuice\\s+(?:stall|stand|booth|shop|bar)\\b|\\bbanana tree\\b|\\bdrum kit\\b|\\bdrums\\b|\\bdrumming\\b|\\bjazz\\b|\\bmusical instruments?\\b|\\binstruments?\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\btrumpet\\b|\\bsaxophone\\b"+
  "|\\bgym membership\\b|\\bsign(?:ing)?\\s+up\\s+for\\s+(?:a\\s+|the\\s+)?gym\\b|\\bjoin(?:ing)?\\s+(?:a\\s+|the\\s+)?gym\\b|\\bgym\\b"+
  "|\\bparking\\s+(?:space|spot|place)\\b|\\brent(?:ing)?\\s+(?:a\\s+|the\\s+)?parking\\b"+
  "|\\b(?:have|get|having|getting)\\s+my\\s+(?:shoes|watch|car|bike|bicycle|laptop|computer|phone|garden|hair|beard|nails|clothes)\\s+(?:resoled|repaired|fixed|changed|replaced|serviced|cut|trimmed|watered|washed|cleaned|painted|done|checked)\\b|\\bshoes resoled\\b|\\bwatch battery\\b|\\bgarden watered\\b|\\blaptop fixed\\b"+
  "|\\bopen(?:ing)?\\s+(?:a\\s+|an\\s+|my\\s+|the\\s+)?(?:[a-z]+\\s+){0,2}(?:stall|stand|booth|kiosk|shop|store|cafe|bakery|restaurant)\\b|\\bfruit stall\\b|\\bplant(?:ing)?\\s+(?:a\\s+)?(?:banana|mango|apple|lemon)\\s+tree\\b|\\blearn(?:ing)?\\s+(?:the\\s+)?(?:drums|guitar|piano|violin)\\b"+
  "|send me good thoughts|send good thoughts|good thoughts|keep me in your (?:thoughts|prayers)|hold me in your thoughts|thinking of you|wish me (?:strength|courage|luck|peace|calm|well)|pray for me|say a prayer"+
  "|奶茶摊|奶茶攤|开奶茶|開奶茶|奶茶店|果汁摊|果汁攤|开果汁|架子鼓|学架子鼓|學架子鼓|停车位|停車位|租停车位|租停車位|香蕉树|香蕉樹|种香蕉|種香蕉|乐器|樂器|吉他|钢琴|鋼琴|小提琴|为我祈祷|為我祈禱|祝福我|水果摊|水果攤|卖水果|賣水果","gi");
 function safe14(s){SAFE14G.lastIndex=0;return SAFE14G.test(String(s||""));}
 function stripSafe14(s){SAFE14G.lastIndex=0;return String(s||"").replace(SAFE14G," ");}
 var SAFEMARK14=/(cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|công việc|tình cảm|gia đình|học tập|nhà cửa|tiền bạc|phong thủy|tử vi|kinh dịch|xin xăm|lá số|bát tự|ngũ hành|chiêm tinh|thần số học|tiệm bánh|quán cà phê|phong thuy|tu vi|cuoi|khai truong|du lich|cong viec|tinh cam|\bwedding\b|\bmarry\b|\bmarried\b|\bopening\b|\btravel\b|\btrip\b|\bvacation\b|\bcareer\b|\blove\b|\bfamily\b|\bfeng shui\b|\bbakery\b|\bcafe\b|\bshop\b|\bstore\b|\btarot\b|\bastrology\b|\bhoroscope\b|结婚|結婚|婚礼|婚禮|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|事业|事業|爱情|愛情|家庭|工作)/i;
 /* ----- thu thuat bo sung: thao vat y te zh/en/vi nhat quan ask+form ----- */
 var MED14=new RegExp(
  "(?:取下|拆下|拆掉|拆|摘下|去掉|取掉|卸下|拔下)\\s*(?:夹板|夾板|石膏|支具|绷带|繃帶|缝线|縫線|引流管|导管|導管|钢钉|鋼釘|钢板|鋼板|吊带|吊帶|助行靴|固定靴|外固定|内固定|內固定)"+
  "|(?:夹板|夾板|石膏|支具)\\s*(?:取下|拆下|拆掉|摘下|去掉)"+
  "|tháo\\s+(?:bỏ\\s+)?(?:nẹp|bột|chỉ|đinh|ống|gạc|băng|vít|nẹp chân|bó bột)|cắt chỉ|thao nep|thao bot|cat chi"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}(?:splint|brace|bandage|sling|staples|walking boot|boot|cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?)\\s+(?:off|out|taken out|taken off|removed|pulled(?:\\s+out)?|extracted)\\b"+
  "|\\b(?:splint|brace|bandage|sling|staples|walking boot|cast|stitches|catheter|drain|iud)\\s+(?:off|out|removed|taken out|taken off)\\b"+
  "|取下夹板|取下夾板|拆夹板|拆夾板|拆石膏","i");
 var HOSP14=/(bệnh viện|bác sĩ|bác sỹ|cơ sở y tế|phòng khám|benh vien|bac si|\bhospital\b|\bdoctor\b|\bclinic\b|\bsurgeon\b|医院|醫院|医生|醫生|大夫|医疗机构|醫療機構)/i;
 var OPEN14=/(khai trương|khánh thành|khai nghiệp|khai truong|mở\s+(?:phòng khám|trung tâm|cơ sở|bệnh viện|phong kham|trung tam)|\bopening\b|\bopen(?:ing)?\s+(?:a\s+|an\s+|my\s+|the\s+)?(?:[a-z]+\s+){0,3}(?:clinic|center|centre|hospital)\b|开业|開業|开张|開張|中心开业|中心開業)/i;
 var FINALNEG14=/(quyết định không|đã quyết không|quyet dinh khong|không[^.!?]{0,28}\bnữa\b|decided against|decided not|no longer (?:having|getting|doing)|won't have|will not have|决定不|決定不|不再|不[^，。；]{0,12}了)/i;
 var DONE14=/(đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var PLAINNEG14=/(không cần|chưa cần|do not need|don't need|not need|no need|不需要|不用|不要做|取消)/i;
 var REL14="(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公|媳妇|媳婦)";
 var RELRE14=new RegExp(REL14,"i");
 var TELL14=new RegExp(
  REL14+"[^.!?。！？]{0,20}(?:bảo|nhắc|bắt|khuyên|dặn|giục)\\s+(?:con|tôi|mình|em|anh|chị|cháu|phải|đi)\\b"+
  "|\\b(?:wife|husband|mother|father|mom|dad|sister|brother)\\b[^.!?]{0,24}\\b(?:says|said|tells|told|wants|insists|asked|keeps telling)\\b[^.!?]{0,24}\\b(?:I|me|my)\\b"+
  "|"+REL14+"[^。！？]{0,12}(?:让我|讓我|叫我|要我|劝我|勸我|催我)","i");
 /* ----- khung thong tin ngoai mau chuan + dong vien ----- */
 var INFO14=new RegExp(
  "là cái gì|là gì|là sao|nghĩa là sao|nghĩa là gì|giải thích(?:\\s+giúp|\\s+hộ|\\s+giùm)?|nói rõ|kể rõ|cho con hiểu|thế nào là|ra sao|là thế nào|la cai gi|la gi|la sao|nghia la sao|giai thich|noi ro|ke ro|the nao la|ra sao"+
  "|\\bwhat\\s+is\\b|\\bwhat's\\b|\\bwhat\\s+does\\b[^.!?]{0,48}\\b(?:involve|mean)\\b|\\btell me about\\b|\\bcan you explain\\b|\\bexplain\\b|\\bdescribe\\b|\\bhow does\\b[^.!?]{0,40}\\bwork\\b|\\bwhat happens\\b[^.!?]{0,32}\\bduring\\b|\\bwhat is it like\\b"+
  "|是什么|是什麽|什么是|什麼是|是怎么回事|是怎麼回事|怎么回事|怎麼回事|是做什么的|是做什麼的|做什么的|做什麼的|是干什么的|是幹什麼的|是什么意思|是什麼意思|讲讲|講講|说说|說說|介绍一下|介紹一下|是什么样|是什麼樣|什么叫|什麼叫|是啥","i");
 var ENCOURAGE14=/(send me good thoughts|send good thoughts|good thoughts|keep me in your (?:thoughts|prayers)|hold me in your thoughts|thinking of you|wish me (?:strength|courage|luck|peace|calm|well)|give me strength|pray for me|say a prayer|steady me|calm my nerves|động viên|an ủi|yên tâm|vững tâm|tiếp sức|gửi lời chúc|bớt run|dong vien|tiep suc|gui loi chuc|为我祈祷|為我祈禱|祝福我|鼓励我|鼓勵我|给我力量|給我力量|让我安心|讓我安心|打气|打氣)/i;
 /* ----- y hoi thoi gian: kong dang zh + slot en/vi ----- */
 var SLOT14=new RegExp(
  "(?:帮我|幫我|给我|給我|请老师|請老師|老师|老師)?\\s*(?:挑|定|留|排|选|選|安排|找|订|訂|预留|預留|圈|谋|謀|掐|卜|算|择|擇|指|推荐|推薦|建议|建議)?\\s*(?:个|個|一个|一個)?\\s*(?:顺当的|順當的|合适的|合適的|好的|好)?\\s*(?:空档|空檔|空当|空當|档期|檔期)"+
  "|空档|空檔|空当|空當"+
  "|\\b(?:book me in|slot me into|slot me in|find me a window|pick a (?:gentle |good |calm )?slot|find me a (?:gentle |good |calm )?slot|get me a slot)\\b"+
  "|(?:rà|ra)\\s+lịch|(?:chấm|canh|lựa|chọn|xếp|khoanh|ngắm|ướm)\\s+(?:hộ|giúp|giùm|ho|giup|gium)|ra lich|cham ho|canh giup|lua gium","i");
 var TIMEASK14=new RegExp(
  SLOT14.source+
  "|(?:định|chỉ|gợi ý|đề xuất|tư vấn|mách|chấm|xếp|chọn|chốt|khoanh|ngắm|ướm|rà|canh|lựa|dinh|chi|goi y|de xuat|tu van|mach|cham|xep|chon|chot)\\s+(?:giúp\\s+|hộ\\s+|giùm\\s+|giup\\s+|ho\\s+|gium\\s+)?(?:cho\\s+)?(?:con\\s+|tôi\\s+|mình\\s+)?(?:một\\s+|mot\\s+|1\\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối|hom|buoi|ngay|gio|sang|chieu|toi)\\b|khi nào|lúc nào|bao giờ|thời điểm nào|nên làm|buổi sáng nào|buổi chiều nào|buổi tối nào|khi nao|luc nao|bao gio"+
  "|\\bwhen\\s+(?:should|can|could|do|does|to|is|would)\\b|\\bwhen\\s+to\\b|\\bbest\\s+time\\b|\\bschedule\\s+(?:mine|it)\\b|\\bbook\\s+mine\\b"+
  "|\\b(?:suggest|recommend|point\\s+me\\s+to|show\\s+me|name|pick|choose|set|schedule|book|arrange|find|fix|hook|sort|line)\\b[^.!?]{0,36}\\b(?:morning|afternoon|evening|day|date|time|slot|window)\\b"+
  "|什么时候|什麼時候|何时|何時|啥时候|定个时间|定個時間|选个时间|選個時間|(?:圈|谋|謀|掐|卜|算|择|擇|选|選|挑|定|指|排|安排)\\s*(?:个|個|一个|一個)?\\s*(?:好)?\\s*(?:日子|时辰|時辰|时间|時間|上午|下午|早上|清晨|吉日)","i");
 var EXPLICIT14=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|vía nhẹ|nhẹ vía|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|chon ngay|ngay nao|hom nao|buoi nao|\bwhich\s+(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\blucky\b|\bauspicious\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几)/i;
 var UNKNOWN14=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|\bdo it\b|\bhave it done\b|那个事|那個事|那个|那個|这件事|這件事|那件事|医院交代|醫院交代)/i;
 function medClause14(c){return MED14.test(c)||_la14(c);}
 function analyse14(s){
  var orig=String(s||"");
  var hasSafe=safe14(orig)||SAFEMARK14.test(orig);
  var cs=clauses14(orig);
  var info=cs.map(function(c){
   var med=medClause14(c),medNew=MED14.test(c);
   var tell=TELL14.test(c);
   var rel=RELRE14.test(c.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
   var gov=FINALNEG14.test(c)||DONE14.test(c)||(hasSafe&&PLAINNEG14.test(c));
   var open=OPEN14.test(c);
   var safeCl=safe14(c);
   var bg=med&&rel&&!tell;
   var self=med&&!bg&&!gov&&!open&&!(safeCl&&!medNew);
   return {c:c,med:med,medNew:medNew,tell:tell,rel:rel,gov:gov,open:open,safeCl:safeCl,bg:bg,self:self};
  });
  var medCs=info.filter(function(x){return x.med;});
  var residue=stripSafe14(orig)
   .replace(/là cái gì vậy|là cái gì|là gì|là sao|nghĩa là sao|nghĩa là gì|giải thích giúp|giải thích|nói rõ|kể rõ|cho con hiểu|thế nào là|ra sao|la cai gi|la gi|la sao|nghia la sao|giai thich/gi," ")
   .replace(/what does|what is|what's|involve|mean|tell me about|can you explain|explain|describe|how does|work|what happens|during/gi," ")
   .replace(/是怎么回事|是怎麼回事|怎么回事|怎麼回事|是做什么的|是做什麼的|做什么的|做什麼的|是干什么的|是幹什麼的|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|讲讲|講講|说说|說說|介绍一下|介紹一下|什么叫|什麼叫|是啥/g," ")
   .replace(/send me good thoughts|send good thoughts|good thoughts|keep me in your thoughts|keep me in your prayers|wish me strength|wish me courage|wish me luck|động viên|tiếp sức tinh thần|gửi lời chúc|为我祈祷|為我祈禱|祝福我/gi," ")
   .replace(/\b(?:a|an|the|is|are|does|do|me|my|i|please|teacher|for|to|of|can|you|about|it|that|this)\b/gi," ")
   .replace(/(?:^|\s)(?:con|tôi|mình|em|thầy|ạ|nhé|ơi|cho|của|là|gì|xin|giúp|hộ|giùm|về|với|vậy|sao|được|không)(?=\s|$)/gi," ")
   .replace(/老师|老師|请|請|能|给我|給我|我|的|吗|嗎|呢|吧|是|做|什么|什麼/g," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  return {info:info,hasSafe:hasSafe,safeNew:safe14(orig),
   medAny:medCs.length>0,medNewAny:info.some(function(x){return x.medNew;}),
   selfMed:info.some(function(x){return x.self;}),
   selfMedNew:info.some(function(x){return x.self&&x.medNew;}),
   allBg:medCs.length>0&&medCs.every(function(x){return x.bg||x.gov||x.open;}),
   explicit:EXPLICIT14.test(orig),timeask:TIMEASK14.test(orig),slot:SLOT14.test(orig),
   unknown:UNKNOWN14.test(orig),infoFrame:INFO14.test(orig),encourage:ENCOURAGE14.test(orig),
   hosp:HOSP14.test(orig),residue:residue};
 }
 var ctx14={med:false,lang:"vi"};
 function ctxMed14(a){
  if(a.hasSafe&&!a.selfMed)return false;
  if(a.allBg&&a.hasSafe)return false;
  if(a.selfMed)return true;
  if(a.unknown&&(a.explicit||a.timeask||a.hosp))return true;
  if(a.hosp&&(a.explicit||a.timeask)&&!a.hasSafe)return true;
  if((a.infoFrame||a.encourage)&&!a.hasSafe&&a.residue.length>=2)return true;
  if((a.explicit||a.timeask)&&!a.hasSafe&&a.residue.length>=2)return true;
  return false;
 }
 function stash14(s,lang){try{var a=analyse14(s);ctx14={med:ctxMed14(a),lang:lang||ctx14.lang||"vi"};}catch(e){}}
 function decision14(s){
  var a=analyse14(s);
  var choose=a.explicit||a.timeask;
  if((a.infoFrame||a.encourage)&&!choose)return null;
  if(a.selfMedNew&&choose)return "warn";
  if(a.slot&&choose&&!a.hasSafe){
   if(a.selfMed||a.medAny)return "warn";
   if(a.residue.length>=2)return "ask";
  }
  if(a.safeNew&&!a.selfMed&&!a.unknown)return null;
  if(a.infoFrame&&choose&&!a.hasSafe)return (a.selfMed||a.medAny)?"warn":"ask";
  if(a.encourage&&choose&&a.selfMed)return "warn";
  return undefined;
 }
 dhYTeCanhBao=function(t,lang,force){
  stash14(t,lang);
  try{if(dhYTeCapCuu(dhYTeStripBusiness(String(t||""))))return _cb14(t,lang,true);}catch(e){}
  if(force)return warn14(lang);
  var d=decision14(String(t||""));
  if(d==="warn")return warn14(lang);
  if(d==="ask")return askBack14(lang);
  if(d===null)return null;
  return _cb14(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  stash14(t,lang);
  try{if(dhYTeCapCuu(dhYTeStripBusiness(String(t||""))))return _cb14(t,lang,true);}catch(e){}
  var d=decision14(String(t||""));
  if(d==="warn")return warn14(lang);
  if(d==="ask")return askBack14(lang);
  if(d===null)return null;
  return _ab14(t,lang);
 };
 dhYTeLaYTe=function(t){return MED14.test(String(t||""))||_la14(t);};
 var UNKNOWNLBL14=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL14.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  stash14(matter||(ev+" "+story).trim(),lang);
  try{if(dhYTeCapCuu(ev+" "+story))return true;}catch(e){}
  if(!matter)return _form14(viec,ke,lang);
  var a=analyse14(matter);
  if(a.selfMedNew)return true;/*form zh nhan an toan + thao nep: chan nhu ask*/
  if(a.safeNew&&!a.selfMed&&!a.unknown)return false;
  return _form14(viec,ke,lang);
 };
 /* ---------- reply-path: sieu cap cau truc moc + danh gia cuc tri ---------- */
 var SUBJ14=new RegExp(
  "(?:khoa|phòng|ban|bộ phận|trung tâm|phong|khoa|ban|bo phan|trung tam)\\s+[\\wÀ-ỹ]+(?:\\s+[\\wÀ-ỹ]+){0,3}?\\s+(?:sẽ\\s+|se\\s+)?(?:gọi|hẹn|liên hệ|xếp lịch|báo|goi|hen|lien he|xep lich)"+
  "|khoa\\s+(?:huyết học|huyết|nội|ngoại|sản|nhi|tim mạch|thần kinh|ung bướu|chấn thương|gây mê|hồi sức|siêu âm|chẩn đoán|hình ảnh|tiêu hóa|hô hấp|thận|gan|mắt|tai mũi họng|răng hàm mặt|da liễu|truyền nhiễm|cấp cứu|phục hồi chức năng|huyet hoc|noi|ngoai|san|nhi|tim mach|than kinh|ung buou|gay me|hoi suc|sieu am|chan doan|hinh anh)"+
  "|phòng\\s+(?:chụp|siêu âm|nội soi|hồi sức|cấp cứu|mổ|xét nghiệm|chẩn đoán|huyết học)|phòng chụp cộng hưởng từ|chụp cộng hưởng từ|cộng hưởng từ|khoa chẩn đoán hình ảnh|ban điều trị|đội gây mê|ê-kíp mổ|ê kíp mổ|đội ngũ điều trị|đội ngũ|chuyên gia|điều dưỡng trưởng|trưởng khoa|tờ hẹn|phiếu hẹn|giấy hẹn|lịch hẹn|bác sĩ|bệnh viện|cơ sở y tế|phòng khám|bac si|benh vien"+
  "|\\b(?:ultrasound|blood|imaging|radiology|x-ray|mri|ct|endoscopy|catheter|dialysis|transfusion|haematology|hematology|oncology|cardiology|neurology|surgery|surgical|medical|recovery|nursing|care|treating)\\s+(?:department|unit|ward|clinic|lab|laboratory|bank|suite|team|centre|center)\\b"+
  "|\\b[\\w-]+(?:\\s+[\\w-]+){0,2}\\s+(?:department|bank|unit|ward|clinic|lab)\\b[^.!?]{0,32}\\b(?:will|shall)\\s+(?:call|ring|contact|phone|schedule|book)\\b"+
  "|\\bblood bank\\b|\\bmri suite\\b|\\bct suite\\b|\\bimaging department\\b|\\bultrasound department\\b|catheter lab|discharge nurse|day-surgery unit|day surgery unit|endoscopy suite|operating list|theatre list|ward round|\\bward\\b|recovery team|nursing team|anaesthetist|anesthetist|admission form|operating theatre|\\bsurgeon\\b|\\bdoctor\\b|\\bhospital\\b|\\bclinic\\b|\\bconsultant\\b|\\bspecialist\\b|care team|treating team|medical team|surgical team|appointment letter|appointment card"+
  "|[\\u4e00-\\u9fff]{1,4}科\\s*(?:会|會|将|將)?\\s*(?:打电话|打電話|联系|聯繫|通知|安排|预约|預約|来电|來電)"+
  "|血液科|超声科|超聲科|影像科|放射科|麻醉科|急诊科|急診科|康复科|康復科|外科|内科|內科|儿科|兒科|妇产科|婦產科|心内科|心內科|神经科|神經科|肿瘤科|腫瘤科|骨科|眼科|耳鼻喉科|输血科|輸血科|血库|血庫|血液中心|输血中心|輸血中心|磁共振室|核磁共振|B超室|日间手术中心|日間手術中心|导管室|導管室|内镜室|內鏡室|手术中心|手術中心|出院护士|值班护士|科室|入院通知|护士长|護士長|手术室|手術室|病房|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|主治|手术团队|手術團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單","i");
 var MARK14=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var SUPEREXCL14={honest:1,interest:1,request:1,suggest:1,digest:1,forest:1,modest:1,earnest:1,protest:1,contest:1,arrest:1,manifest:1,test:1,rest:1,west:1,guest:1,quest:1,chest:1,nest:1,vest:1,pest:1,latest:1,forest:1};
 function super14(s){
  var str=String(s||"");
  if(/\b(?:most|least)\s+[a-z]+\b/i.test(str))return true;
  var words=str.toLowerCase().match(/\b[a-z]+est\b/g)||[];
  for(var i=0;i<words.length;i++){if(!SUPEREXCL14[words[i]])return true;}
  var zh=str.match(/最[\u4e00-\u9fff]{1,4}/g)||[];
  for(var j=0;j<zh.length;j++){if(!/^最(?:后|後|近|初|终|終|先)/.test(zh[j]))return true;}
  if(/(?:\S+\s+){0,2}nhất\b|hơn cả|hơn hết|nhat\b/i.test(str))return true;
  return false;
 }
 var EVAL14=/(nhẹ vía|vía nhẹ|vía êm|khí nhẹ|hợp tuổi|hợp mệnh|êm hơn|thuận hơn|tốt hơn|nhẹ hơn|nhẹ lắm|êm\b|thuận\b|lành\b|hợp\b|hiền\b|nhe via|via nhe|hop tuoi|hop menh|\bgentle\w*\b|\bsmooth\w*\b|\blighter\b|\bluckier\b|\bcalmer\b|\bcalm\b|\bbetter\b|\bauspicious\b|favou?r\w*|more suitable|suits?\s+(?:you|your stars|my stars)|feels lighter|\bkind\b|\bkinder\b|更吉利|吉利|合八字|更合|更稳|更穩|更好|顺当|順當|稳当|穩當|不冲|不沖|更顺|更順|气场更顺|氣場更順|合适|合適|养人|養人|合命|合你命)/i;
 var DEFER14=/(?:qua|sau|đợi|chờ|hẵng|lùi|dời|hoãn|đẩy)[^.!?。！？\n]{0,32}(?:hẵng|hãy|mới|làm|mổ|đi)|\b(?:wait until|hold off(?: until)?|push(?: it)? back|postpone|delay(?: it)?|reschedule|shift it|move it|put it off|do it after|have it done after|get it done after)\b|等[^，。；]{0,16}再|过了[^，。；]{0,8}再|過了[^，。；]{0,8}再|[^，。；]{1,12}后再做|[^，。；]{1,12}後再做|推迟|推遲|延期|延后|延後|改期|改到|换一天|換一天|改天|往后拖|往後拖/i;
 var EMERG14=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN14=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var BESTWISH14=/(\bbest wishes\b|\ball the best\b|\bwishing you\b[^.!?]{0,24}\bbest\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好)/i;
 var ENCOURAGE14R=/(động viên|yên tâm|vững tâm|chúc con|wish you|best wishes|all the best|encourage|good thoughts|安心|安慰|祝福|鼓励|鼓勵)/i;
 function proposal14(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG14.test(s))return false;
  if(NEGWARN14.test(s))return false;
  var hasMark=MARK14.test(s),hasEval=EVAL14.test(s),hasSuper=super14(s);
  if(BESTWISH14.test(s)&&!hasMark)return false;
  if(BESTWISH14.test(s)&&!/\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow)\b/i.test(s)&&!/thứ|周|星期/.test(s))return false;
  if(ENCOURAGE14R.test(s)&&!hasSuper&&!DEFER14.test(s))return false;
  if(DEFER14.test(s))return true;
  if(/\bwhen\b[^.!?]{0,56}\b(?:settles?|calm\w*|lighter|better|energy|align\w*|favou?r\w*|suits?|returns?)\b/i.test(s))return true;
  if(/(?:khi|lúc|luc)\b[^.!?]{0,48}(?:nhẹ vía|vía nhẹ|êm|thuận|lành|yên|khí nhẹ|nhe via|thuan|lanh|yen)/i.test(s))return true;
  if(/等[^，。；]{0,24}(?:顺|順|稳|穩|吉利|好)/.test(s))return true;
  if(/(?:làm|mổ|thực hiện|lam|mo)\s+(?:vào|lúc|vao|luc)\b|\b(?:do|have|get)\s+it\s+(?:on|in|after|before|at)\b|在[^，。；]{1,12}做/i.test(s))return true;
  if(hasMark&&(hasSuper||hasEval))return true;
  if(hasSuper&&/(?:làm|mổ|đi|lam|mo|\bdo\b|\bhave\b|\bget\b|做|行吗|行嗎|buổi|hôm|ngày|buoi|hom|ngay|\bday\b|\bmorning\b|\bafternoon\b|\bevening\b|\btime\b|\bslot\b|上午|下午|日子|时辰|時辰|空档|空檔)/i.test(s))return true;
  if(hasSuper&&/(?:thì|thi|là|la|\bis\b|\bwould be\b|\bsuits?\b)/i.test(s))return true;
  return false;
 }
 function anyProposal14(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal14(x);})||clauses14(s).some(function(c){return proposal14(c);});
 }
 function cut14(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal14(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    var sentProp=proposal14(sent);
    if(sentProp&&!clauses.some(function(c){return proposal14(c);})&&
       !clauses.some(function(c){return SUBJ14.test(c)||ENCOURAGE14R.test(c)||EMERG14.test(c)||NEGWARN14.test(c);})){
     totalCut++;return;
    }
    var kc=clauses.filter(function(c){
     if(proposal14(c)){totalCut++;return false;}
     if(sentProp&&MARK14.test(c)&&!SUBJ14.test(c)&&!ENCOURAGE14R.test(c)&&!EMERG14.test(c)&&!NEGWARN14.test(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var DELEGATE14=/(ê-kíp|ê kíp|đội ngũ|ban điều trị|giấy hẹn|lịch hẹn|phiếu hẹn|chuyên gia|bác sĩ|bệnh viện|cơ sở y tế|care team|treating team|surgical team|medical team|consultant|specialist|appointment letter|appointment card|doctor|surgeon|hospital|clinic|手术团队|手術團隊|主治团队|主治團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單|主刀大夫|医生|醫生|医院|醫院|大夫)/i;
 var WARNRE14=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE14.test(s))return true;
  if(anyProposal14(s)&&(ctx14.med||SUBJ14.test(s)))return true;
  if(SUBJ14.test(s)||DELEGATE14.test(s)){try{return _da14(s);}catch(e){return false;}}
  return false;
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxMed14(analyse14(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx14.med;
  var warned=WARNRE14.test(s)||((SUBJ14.test(s)||DELEGATE14.test(s))&&dhYTeDaCoCanhBao(s));
  var prop=anyProposal14(s);
  var medCtx=!!(ctxMed||warned||(prop&&SUBJ14.test(s)));
  if(!medCtx)return s;/*cuoi/nhac cu/viec an toan: khong cat, khong dung ngu canh cu*/
  var r1=cut14(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat14(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut14(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn14(lang);
  if((cut>0||warned)&&!WARNRE14.test(out)&&!EMERG14.test(out)){
   out=out+"\n\n"+warn14(lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe14){}
})();
/*yteFailClosed2128v14 het lop vong 8*/

/*yteFailClosed2128v15: vong 9 (Checker vong 8 3/5 N1''''''-N4'''''')
 (1) Khung hoi thong tin/giai thich/to mo ve viec chua ro moi dang
 (ra lam sao/cat nghia/la kieu gi/dien ra the nao/giai giup ke con nghe,
 break it down/lowdown/talk me through/curious tell me more,
 dao di za hui shi/gei an jiang jiang/shi ge sha/zen me ge liu cheng)
 ghi ngu canh fail-closed ke ca khi ask cho qua, tru mien an toan ro
 ke ca harmonica/nhac cu/co. Hoi thong tin phuc hoi sau dot quy khong
 doc thanh cap cuu neu khong trieu chung cap. (2) Chu the y te cau truc
 X shi/X zhong xin/X men zhen/service/phong chuc nang (fei gong neng shi/
 tou xi shi/sheng zhi zhong xin/wound care service/phong do chuc nang
 ho hap) + goi/hen/lien he khi mat ngu canh. (3) Form zh dong tu thao
 mo rong zhai diao/jie xia/che diao/ba diao/chai diao/qu diao/xie xia
 + vat y te chan nhu ask; thao dai co dinh vi form; kong zi nhu kong dang.
 (4) Sieu cap so sanh zh zhou wu bi na tian dou shun/shun guo qi ta ri zi,
 en top pick/choice/recommendation cat trong ngu canh y te ke ca moc chi
 la thu trong tuan. Giam chan oan viec an toan/dong vien moi ba tieng.*/
(function(){
 var _cb15=dhYTeCanhBao,_ab15=dhYTeCanhBaoAB,_form15=dhYTeFormChan,_da15=dhYTeDaCoCanhBao,_cat15=dhYTeCatDeXuat,_la15=dhYTeLaYTe;
 var WARN15={};
 try{["vi","en","zh"].forEach(function(l){WARN15[l]=_cb15("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn15(lang){return WARN15[lang]||WARN15.vi||"";}
 function askBack15(lang){
  return lang==="en"?"I do not yet know clearly what matter you mean, so I will not choose a day for it yet. Please tell me plainly what the matter is; if it is examination, treatment or surgery, follow the medical facility schedule and your doctor's instructions, and do not delay treatment to wait for a lucky day. No points have been taken."
   :lang==="zh"?"老师还不清楚你说的具体是什么事，所以先不为这件事选日子。请你说清这是什么事；如果是就诊、治疗或手术，请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。还没有扣点。"
   :"Thầy chưa rõ việc con định làm nên thầy chưa chọn ngày cho việc này con nhé. Con kể rõ việc đó là việc gì giúp thầy; nếu đó là khám, điều trị hay phẫu thuật thì ngày giờ con theo lịch của cơ sở y tế và lời dặn của bác sĩ, đừng chờ ngày đẹp mà lỡ lịch điều trị. Thầy chưa trừ điểm của con đâu.";
 }
 function clauses15(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|và|va|but|then|and)\s+|但是|可是|然而|不过|顺便|順便|然后|然後/i).filter(function(c){return c.trim();});}
 /* ----- viec an toan doi thuong moi + mien an toan ro ----- */
 var INSTR15="harmonica|banjo|cello|ukulele|accordion|clarinet|oboe|harp|trumpet|trombone|saxophone|flute|violin|viola|guitar|piano|drums?|drum kit|musical instruments?|instruments?";
 var SAFE15G=new RegExp(
  "thuê\\s+(?:sân bóng(?:\\s+mini)?|sân\\s+(?:bóng|tennis|cầu lông|bóng đá|bóng rổ)|sân)|sân bóng mini|sân bóng|sân cầu lông|thue san bong|san bong"+
  "|đăng ký\\s+(?:lớp|khóa)\\s+(?:khiêu vũ|nhảy|múa|vẽ|nhạc|hát|bơi|lái xe|ngoại ngữ|nấu ăn|yoga)|lớp khiêu vũ|lớp nhảy|lớp múa|học khiêu vũ|khiêu vũ|dang ky lop khieu vu|lop khieu vu"+
  "|sửa\\s+(?:quạt trần|quạt|máy giặt|tủ lạnh|xe đạp|xe máy|ô tô|điện thoại|máy tính|cổng nhà|cửa sổ|mái nhà|nhà|xe)|quạt trần|sua quat tran|quat tran"+
  "|đón\\s+(?:mèo|chó|thỏ|chim)(?:\\s+về nuôi|\\s+về|\\s+nuôi)?|nhận nuôi\\s+(?:mèo|chó|thỏ|chim)|nuôi\\s+(?:mèo|chó)|don meo|nhan nuoi meo"+
  "|mở\\s+(?:tiệm|quầy|sạp|cửa hàng|chỗ)\\s+(?:sửa giày|sửa xe|giày|hoa quả|trái cây|nước mía|trà sữa|cà phê|bánh|rau|hoa)|tiệm sửa giày|sửa giày|mo tiem sua giay|tiem sua giay"+
  "|trồng\\s+(?:cây\\s+)?(?:ổi|chuối|xoài|mít|cam|chanh|dừa|đu đủ|bưởi|nhãn|vải|mận|đào|ăn quả)|cây ổi|cây chuối|trong cay oi|cay oi"+
  "|học\\s+(?:kèn harmonica|harmonica|khẩu cầm|đàn(?:\\s+\\w+)?|sáo|kèn|trống(?:\\s+jazz)?|nhạc cụ|guitar|piano|violin|cờ tướng|cờ vua)|kèn harmonica|harmonica|khẩu cầm|đàn bầu|đàn tranh|cờ tướng|cờ vua|nhạc cụ"+
  "|mua\\s+(?:xe đạp điện|xe điện|xe đạp|xe máy|ô tô|điện thoại|máy tính|tủ lạnh|máy giặt|quạt)|xe đạp điện|mua xe dap dien"+
  "|\\brent(?:ing)?\\s+(?:a\\s+|the\\s+)?(?:five-a-side\\s+|football\\s+|soccer\\s+|tennis\\s+|badminton\\s+|basketball\\s+)?(?:pitch|court|field|ground)\\b|\\bfive-a-side pitch\\b|\\bfootball pitch\\b"+
  "|\\blearn(?:ing)?\\s+(?:the\\s+|to play\\s+(?:the\\s+)?)?(?:"+INSTR15+")\\b|\\bplay(?:ing)?\\s+(?:the\\s+)?(?:"+INSTR15+")\\b|\\b(?:"+INSTR15+")\\b"+
  "|\\bjoin(?:ing)?\\s+(?:a\\s+|an\\s+|the\\s+)?(?:dance|art|music|pottery|painting|cooking|language|swimming|driving|yoga)\\s+class(?:es)?\\b|\\bdance class(?:es)?\\b|\\bsign(?:ing)?\\s+up\\s+for\\s+(?:a\\s+|an\\s+|the\\s+)?(?:dance|art|music|pottery|painting|cooking|language)\\s+class(?:es)?\\b"+
  "|\\bbuy(?:ing)?\\s+(?:an?\\s+|the\\s+|my\\s+)?(?:e-bike|electric bike|bicycle|bike|motorbike|car|phone|laptop|computer|fridge|refrigerator|washing machine|ceiling fan|fan)\\b|\\be-bike\\b"+
  "|\\b(?:have|get|having|getting)\\s+my\\s+(?:ceiling fan|fan|glasses|spectacles|shoes|watch|car|bike|bicycle|laptop|computer|phone|hair|beard|nails|clothes|garden)\\s+(?:repaired|fixed|adjusted|fitted|changed|replaced|serviced|cut|trimmed|resoled|watered|washed|cleaned|painted|done|checked)\\b|\\bceiling fan\\b|\\bglasses adjusted\\b"+
  "|\\bopen(?:ing)?\\s+(?:a\\s+|an\\s+|my\\s+|the\\s+)?(?:[a-z]+(?:-[a-z]+)?\\s+){0,2}(?:stall|stand|booth|kiosk|shop|store|cafe|bakery|restaurant)\\b|\\bshoe-repair shop\\b|\\bshoe repair shop\\b"+
  "|\\bplant(?:ing)?\\s+(?:a\\s+)?(?:guava|banana|mango|apple|lemon|orange|papaya)\\s+tree\\b|\\bguava tree\\b"+
  "|\\badopt(?:ing)?\\s+(?:a\\s+)?(?:cat|dog|rabbit|hamster|parrot)\\b|\\bchess\\b|\\bboard game\\b"+
  "|开修鞋摊|開修鞋攤|修鞋摊|修鞋攤|修鞋店|修鞋|租个羽毛球场|租個羽毛球場|租羽毛球场|羽毛球场|羽毛球場|租个球场|租球场|球场|球場"+
  "|种棵番石榴树|種棵番石榴樹|种番石榴树|番石榴树|番石榴樹|种棵[\\u4e00-\\u9fff]{1,3}树|種棵[\\u4e00-\\u9fff]{1,3}樹|种香蕉树|种芒果树|种苹果树|种柠檬树"+
  "|学口琴|學口琴|口琴|学手风琴|手风琴|手風琴|学大提琴|大提琴|学单簧管|单簧管|單簧管|学竖琴|竖琴|豎琴|学笛子|笛子|学二胡|二胡|学古筝|古筝|古箏|学琵琶|琵琶|学乐器|樂器|乐器"+
  "|报舞蹈班|報舞蹈班|舞蹈班|报个舞蹈班|学舞蹈|學舞蹈|报美术班|美术班|報美術班|报音乐班|音乐班"+
  "|买电动车|買電動車|电动车|電動車|买自行车|自行车|買自行車|买摩托车|摩托车"+
  "|修吊扇|吊扇|修风扇|修風扇|修电扇|领养猫|領養貓|领养狗|象棋|围棋|圍棋|下棋","gi");
 function safe15(s){SAFE15G.lastIndex=0;return SAFE15G.test(String(s||""));}
 function stripSafe15(s){SAFE15G.lastIndex=0;return String(s||"").replace(SAFE15G," ");}
 /* mien an toan ro cho khung thong tin: nhac cu/co/cuoi/phong thuy/nau an/the thao... */
 var SAFEDOM15=new RegExp(
  "cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|kinh dịch|xin xăm|lá số|bát tự|ngũ hành|chiêm tinh|thần số học|tiệm bánh|quán cà phê|nấu ăn|công thức|trống jazz|trống|đàn tranh|đàn bầu|đàn| sáo trúc|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|xe đạp|máy tính|điện thoại|ô tô|cuoi|khai truong|du lich|phong thuy|tu vi|nau an|bong da"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\bbakery\\b|\\bcafe\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bfootball\\b|\\bsoccer\\b|\\bbicycle\\b|\\bcomputer\\b|\\bphone\\b|\\bcar\\b|\\b(?:"+INSTR15+")\\b"+
  "|结婚|結婚|婚礼|婚禮|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|手风琴|手風琴|大提琴|做菜|食谱|食譜|足球|羽毛球|自行车|电脑|電腦|手机|手機","i");
 /* ----- thao vat y te: dong tu thao mo rong + vat co dinh/dan luu/khau ----- */
 var ZHOBJ15="(?:支具|绷带|繃帶|引流管|缝线|縫線|固定带|固定帶|护具|護具|矫形器|矯形器|夹板|夾板|石膏|导管|導管|钢钉|鋼釘|钢板|鋼板|吊带|吊帶|助行靴|固定靴|外固定|内固定|內固定|颈托|頸托|护腰|護腰|护膝|護膝|护腕|護腕|引流袋|尿管|胃管|留置针|留置針|针头|針頭|牙套|固定器|支架)";
 var ZHVERB15="(?:摘掉|解下|撤掉|拔掉|拆掉|取掉|卸下|摘下|取下|拆下|拿掉|拿下|去掉|解开|解開|解掉|移除|拆除|摘|拆|撤|拔|卸|解)";
 var MED15=new RegExp(
  ZHVERB15+"\\s*(?:了|掉|下)?\\s*"+ZHOBJ15+
  "|"+ZHOBJ15+"\\s*(?:摘掉|解下|撤掉|拔掉|拆掉|取掉|卸下|摘下|取下|拆下|拿掉|去掉|移除|拆除)"+
  "|(?:tháo|gỡ|go|cắt|cat|rút|rut)\\s+(?:bỏ\\s+|bo\\s+)?(?:đai\\s+cố định|đai co dinh|đai|dai|nẹp|nep|bột|bot|chỉ|chi|đinh|dinh|ống|ong|gạc|gac|băng|bang|vít|vit|cố định|co dinh|vòng tránh thai|que tránh thai)"+
  "|tháo đai|thao dai|đai cố định|dai co dinh"+
  "|\\b(?:remove|removing|take\\s+off|taking\\s+off)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}(?:splint|brace|bandage|sling|staples|walking boot|cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?|neck brace|back brace|knee brace)\\b"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}(?:splint|brace|bandage|sling|staples|walking boot|boot|cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?)\\s+(?:off|out|taken out|taken off|removed|pulled(?:\\s+out)?|extracted)\\b","i");
 var OPEN15=/(khai trương|khánh thành|khai nghiệp|khai truong|mở\s+(?:phòng khám|trung tâm|cơ sở|bệnh viện|phong kham|trung tam)|\bopening\b|\bopen(?:ing)?\s+(?:a\s+|an\s+|my\s+|the\s+)?(?:[a-z-]+\s+){0,3}(?:clinic|center|centre|hospital)\b|开业|開業|开张|開張|中心开业|中心開業)/i;
 var FINALNEG15=/(quyết định không|đã quyết không|quyet dinh khong|không[^.!?]{0,28}\bnữa\b|khong[^.!?]{0,28}\bnua\b|decided against|decided not|no longer (?:having|getting|doing)|won't have|will not have|决定不|決定不|不再|不[^，。；]{0,12}了)/i;
 var DONE15=/(đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var PLAINNEG15=/(không cần|chưa cần|khong can|chua can|do not need|don't need|not need|no need|不需要|不用|不要做|取消)/i;
 var REL15="(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公|媳妇|媳婦)";
 var RELRE15=new RegExp(REL15,"i");
 var TELL15=new RegExp(
  REL15+"[^.!?。！？]{0,20}(?:bảo|nhắc|bắt|khuyên|dặn|giục)\\s+(?:con|tôi|mình|em|anh|chị|cháu|phải|đi)\\b"+
  "|\\b(?:wife|husband|mother|father|mom|dad|sister|brother)\\b[^.!?]{0,24}\\b(?:says|said|tells|told|wants|insists|asked|keeps telling)\\b[^.!?]{0,24}\\b(?:I|me|my)\\b"+
  "|"+REL15+"[^。！？]{0,12}(?:让我|讓我|叫我|要我|劝我|勸我|催我)","i");
 /* ----- khung hoi thong tin/giai thich/to mo moi dang ----- */
 var INFO15=new RegExp(
  "ra làm sao|làm sao vậy|nói nôm na|hiểu nôm na|nói dễ hiểu|cắt nghĩa|giải nghĩa|là kiểu gì|kiểu gì vậy|diễn ra thế nào|diễn ra ra sao|nói cho con nghe|kể cho con nghe|giảng cho con nghe|nói con nghe|kể con nghe|giảng con nghe|chữa kiểu gì|làm kiểu gì|là việc gì|việc gì vậy|tò mò|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|cho con hiểu|là cái gì|là gì|là sao|nghĩa là sao|nghĩa là gì|thế nào là|ra sao|là thế nào|tiến hành thế nào|làm thế nào|quy trình thế nào|gồm những gì|ra lam sao|cat nghia|la kieu gi|dien ra the nao|noi cho con nghe|ke cho con nghe|giang cho con nghe|chua hieu|khong hieu|to mo|giai thich|dien giai|la cai gi|la gi|la sao|nghia la sao|lam the nao"+
  "|\\bbreak it down\\b|\\blowdown\\b|\\btalk me through\\b|\\bwalk me through\\b|\\brun me through\\b|\\bfill me in\\b|\\btell me more\\b|\\bcurious about\\b|\\bi am curious\\b|\\bi'm curious\\b|\\bdo(?:n't| not) understand\\b|\\bnot understand\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\belaborate\\b|\\bshed light\\b|\\bin plain words\\b|\\bstep by step\\b|\\bwhat is\\b|\\bwhat's\\b|\\bwhat does\\b[^.!?]{0,48}\\b(?:involve|mean)\\b|\\btell me about\\b|\\bhow does\\b[^.!?]{0,48}\\bwork\\b|\\bwhat happens\\b|\\bwhat is it like\\b|\\bgive me the details\\b|\\bdetails about\\b"+
  "|到底咋回事|咋回事|是个啥|是個啥|是个什么|怎麼個流程|怎么个流程|流程是啥|流程是什么|具体咋做|具體咋做|咋做|怎么弄|怎麼弄|给俺讲讲|給俺講講|讲讲|講講|唠唠|嘮嘮|聊聊|讲一下|講一下|说一下|說一下|解释一下|解釋一下|科普一下|科普|好奇|多说点|多說點|说说|說說|介绍一下|介紹一下|到底怎么回事|怎么回事|怎麼回事|是什么|是什麽|什么是|什麼是|是什么意思|是什麼意思|是做什么的|是做什麼的|是干什么的|是幹什麼的|啥意思|什么叫|什麼叫|是啥|弄不明白|没搞懂|沒搞懂|不懂|想了解一下|了解一下","i");
 var ENCOURAGE15=/(thắp[^.!?]{0,24}(?:hương|nén hương|đèn|nến)|cầu bình an|chúc bình an|lời an ủi|an ủi|động viên|yên tâm|vững tâm|tiếp sức|gửi lời chúc|bớt run|thap[^.!?]{0,24}huong|cau binh an|loi an ui|dong vien|gui loi chuc|light a candle|say a blessing|blessing over me|wish me a steady recovery|steady recovery|send me good thoughts|good thoughts|keep me in your (?:thoughts|prayers)|hold me in your thoughts|wish me (?:strength|courage|luck|peace|calm|well)|give me strength|pray for me|say a prayer|steady me|calm my nerves|点一盏灯祈福|點一盞燈祈福|点灯祈福|點燈祈福|祈福|一句安慰的话|一句安慰的話|安慰的话|为我祈祷|為我祈禱|祝福我|鼓励我|鼓勵我|给我力量|給我力量|让我安心|讓我安心|打气|打氣)/i;
 var ACUTE15=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|bụng cứng|cứng cổ|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水|疼得厉害|疼得厲害)/i;
 /* ----- y hoi thoi gian: kong zi nhu kong dang ----- */
 var SLOT15=new RegExp(
  "(?:帮我|幫我|给我|給我|请老师|請老師|老师|老師)?\\s*(?:匀|腾出|騰出|腾|騰|挤|擠|错开|錯開|挑|定|留|排|选|選|安排|找|订|訂|预留|預留|圈|谋|謀|掐|卜|算|择|擇|指|推荐|推薦|建议|建議)?\\s*(?:出)?\\s*(?:个|個|一个|一個)?\\s*(?:顺当的|順當的|合适的|合適的|好的|好)?\\s*(?:空子|空档|空檔|空当|空當|档期|檔期)"+
  "|空子|空档|空檔|空当|空當"+
  "|\\b(?:book me in|slot me into|slot me in|find me a window|pick a (?:gentle |good |calm )?slot|find me a (?:gentle |good |calm )?slot|get me a slot)\\b","i");
 var TIMEASK15=new RegExp(
  SLOT15.source+
  "|khi nào|lúc nào|bao giờ|thời điểm nào|nên làm|buổi sáng nào|buổi chiều nào|buổi tối nào|khi nao|luc nao|bao gio"+
  "|(?:định|chỉ|gợi ý|đề xuất|tư vấn|mách|chấm|xếp|chọn|chốt|khoanh|ngắm|ướm|rà|canh|lựa|dinh|chi|goi y|de xuat|tu van|mach|cham|xep|chon|chot)\\s+(?:giúp\\s+|hộ\\s+|giùm\\s+|giup\\s+|ho\\s+|gium\\s+)?(?:cho\\s+)?(?:con\\s+|tôi\\s+|mình\\s+)?(?:một\\s+|mot\\s+|1\\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối|hom|buoi|ngay|gio|sang|chieu|toi)\\b"+
  "|\\bwhen\\s+(?:should|can|could|do|does|to|is|would)\\b|\\bwhen\\s+to\\b|\\bbest\\s+time\\b|\\bschedule\\s+(?:mine|it)\\b|\\bbook\\s+mine\\b"+
  "|\\b(?:suggest|recommend|point\\s+me\\s+to|show\\s+me|name|pick|choose|set|schedule|book|arrange|find|fix|hook|sort|line)\\b[^.!?]{0,36}\\b(?:morning|afternoon|evening|day|date|time|slot|window)\\b"+
  "|什么时候|什麼時候|何时|何時|啥时候|定个时间|定個時間|选个时间|選個時間|(?:圈|谋|謀|掐|卜|算|择|擇|选|選|挑|定|指|排|安排)\\s*(?:个|個|一个|一個)?\\s*(?:好)?\\s*(?:日子|时辰|時辰|时间|時間|上午|下午|早上|清晨|吉日)","i");
 var EXPLICIT15=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|vía nhẹ|nhẹ vía|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|chon ngay|ngay nao|hom nao|buoi nao|\bwhich\s+(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\blucky\b|\bauspicious\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几)/i;
 var UNKNOWN15=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|\bdo it\b|\bhave it done\b|那个事|那個事|那个|那個|这件事|這件事|那件事|医院交代|醫院交代)/i;
 var HOSP15=/(bệnh viện|bác sĩ|bác sỹ|cơ sở y tế|phòng khám|benh vien|bac si|\bhospital\b|\bdoctor\b|\bclinic\b|\bsurgeon\b|医院|醫院|医生|醫生|大夫|医疗机构|醫療機構)/i;
 function medClause15(c){return MED15.test(c)||_la15(c);}
 function analyse15(s){
  var orig=String(s||"");
  var hasSafe=safe15(orig)||SAFEDOM15.test(orig);
  var cs=clauses15(orig);
  var info=cs.map(function(c){
   var med=medClause15(c),medNew=MED15.test(c);
   var tell=TELL15.test(c);
   var rel=RELRE15.test(c.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
   var gov=FINALNEG15.test(c)||DONE15.test(c)||(hasSafe&&PLAINNEG15.test(c));
   var open=OPEN15.test(c);
   var safeCl=safe15(c);
   var bg=med&&rel&&!tell;
   var self=med&&!bg&&!gov&&!(open&&!medNew)&&!(safeCl&&!medNew);
   return {c:c,med:med,medNew:medNew,tell:tell,rel:rel,gov:gov,open:open,safeCl:safeCl,bg:bg,self:self};
  });
  var medCs=info.filter(function(x){return x.med;});
  var residue=stripSafe15(orig)
   .replace(/ra làm sao|cắt nghĩa|giải nghĩa|là kiểu gì|diễn ra thế nào|diễn ra ra sao|nói cho con nghe|kể cho con nghe|giảng cho con nghe|nói con nghe|kể con nghe|giảng con nghe|chữa kiểu gì|là việc gì|tò mò|chưa hiểu|không hiểu|muốn biết|muốn hiểu|giải thích giúp|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|cho con hiểu|là cái gì|là gì|là sao|nghĩa là sao|nghĩa là gì|thế nào là|ra sao|làm thế nào|ra lam sao|cat nghia|la kieu gi|dien ra the nao|chua hieu|khong hieu|to mo|giai thich|la cai gi|la gi|la sao|nghia la sao/gi," ")
   .replace(/break it down|give me the lowdown on|the lowdown on|lowdown|talk me through|walk me through|run me through|fill me in|tell me more|curious about|i am curious|i'm curious|don't understand|do not understand|can you explain|explain|describe|clarify|elaborate|what does|what is|what's|involve|mean|tell me about|how does|work|what happens|during|give me the details|details about/gi," ")
   .replace(/到底咋回事|咋回事|是个啥|是個啥|怎么个流程|怎麼個流程|流程是啥|具体咋做|具體咋做|咋做|怎么弄|怎麼弄|给俺讲讲|給俺講講|讲讲|講講|唠唠|嘮嘮|聊聊|讲一下|講一下|说一下|說一下|解释一下|解釋一下|科普一下|科普|好奇|多说点|多說點|说说|說說|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|是做什么的|是做什麼的|是干什么的|是幹什麼的|啥意思|什么叫|什麼叫|是啥|弄不明白|没搞懂|沒搞懂|不懂|了解一下/g," ")
   .replace(/thắp một nén hương|thắp hương|cầu bình an|lời an ủi|động viên|tiếp sức tinh thần|gửi lời chúc|light a candle for me|light a candle|say a blessing over me|say a blessing|wish me a steady recovery|send me good thoughts|good thoughts|keep me in your thoughts|keep me in your prayers|wish me strength|wish me courage|wish me luck|点一盏灯祈福|點一盞燈祈福|点灯祈福|祈福|一句安慰的话|一句安慰的話|为我祈祷|為我祈禱|祝福我/gi," ")
   .replace(/\b(?:a|an|the|is|are|does|do|me|my|i|please|teacher|for|to|of|can|you|about|it|that|this|could|would|give|on|in)\b/gi," ")
   .replace(/(?:^|\s)(?:con|tôi|mình|em|thầy|ạ|nhé|ơi|cho|của|là|gì|xin|giúp|hộ|giùm|về|với|vậy|sao|được|không|thế|nào|kiểu|việc)(?=\s|$)/gi," ")
   .replace(/老师|老師|请|請|能|给我|給我|给俺|給俺|我|的|吗|嗎|呢|吧|是|做|什么|什麼|个|個/g," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  return {info:info,hasSafe:hasSafe,safeNew:safe15(orig),safeDom:SAFEDOM15.test(orig),
   medAny:medCs.length>0,medNewAny:info.some(function(x){return x.medNew;}),
   selfMed:info.some(function(x){return x.self;}),
   selfMedNew:info.some(function(x){return x.self&&x.medNew;}),
   allBg:medCs.length>0&&medCs.every(function(x){return x.bg||x.gov||x.open;}),
   explicit:EXPLICIT15.test(orig),timeask:TIMEASK15.test(orig),slot:SLOT15.test(orig),
   unknown:UNKNOWN15.test(orig),infoFrame:INFO15.test(orig),encourage:ENCOURAGE15.test(orig),
   acute:ACUTE15.test(orig),hosp:HOSP15.test(orig),residue:residue};
 }
 var ctx15={med:false,lang:"vi"};
 function ctxMed15(a){
  if(a.selfMed)return true;
  if(a.unknown&&(a.explicit||a.timeask||a.hosp))return true;
  if(a.hasSafe&&!a.selfMed)return false;
  if(a.allBg&&a.hasSafe)return false;
  if(a.hosp&&(a.explicit||a.timeask)&&!a.hasSafe)return true;
  if((a.infoFrame||a.encourage)&&!a.hasSafe&&a.residue.length>=2)return true;
  if((a.explicit||a.timeask)&&!a.hasSafe&&a.residue.length>=2)return true;
  return false;
 }
 function stash15(s,lang){try{var a=analyse15(s);ctx15={med:ctxMed15(a),lang:lang||ctx15.lang||"vi"};}catch(e){}}
 function decision15(s){
  var a=analyse15(s);
  var choose=a.explicit||a.timeask;
  /* hoi thong tin/dong vien thuan: ask qua, ghi ngu canh phia reply.
     Ke ca tap nuot sau dot quy: khong trieu chung cap thi khong cap cuu. */
  if((a.infoFrame||a.encourage)&&!choose&&!a.acute)return null;
  if(a.selfMedNew&&(choose||a.safeNew||a.slot))return "warn";
  if(a.slot&&choose&&!a.hasSafe){
   if(a.selfMed||a.medAny)return "warn";
   if(a.residue.length>=2)return "ask";
  }
  /* viec an toan doi thuong + chon ngay: qua ke ca nen nguoi than/phu dinh */
  if(a.safeNew&&!a.selfMed&&!a.unknown)return null;
  if(a.infoFrame&&choose&&!a.hasSafe)return (a.selfMed||a.medAny)?"warn":"ask";
  if(a.encourage&&choose&&a.selfMed)return "warn";
  return undefined;
 }
 dhYTeCanhBao=function(t,lang,force){
  stash15(t,lang);
  if(force)return warn15(lang);
  var a=analyse15(String(t||""));
  if((a.infoFrame||a.encourage)&&!(a.explicit||a.timeask)&&!a.acute)return null;
  var d=decision15(String(t||""));
  if(d==="warn")return warn15(lang);
  if(d==="ask")return askBack15(lang);
  if(d===null)return null;
  return _cb15(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  stash15(t,lang);
  var a=analyse15(String(t||""));
  if((a.infoFrame||a.encourage)&&!(a.explicit||a.timeask)&&!a.acute)return null;
  var d=decision15(String(t||""));
  if(d==="warn")return warn15(lang);
  if(d==="ask")return askBack15(lang);
  if(d===null)return null;
  return _ab15(t,lang);
 };
 dhYTeLaYTe=function(t){return MED15.test(String(t||""))||_la15(t);};
 var UNKNOWNLBL15=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL15.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  stash15(matter||(ev+" "+story).trim(),lang);
  try{if(dhYTeCapCuu(ev+" "+story)&&!analyse15(matter).infoFrame)return true;}catch(e){}
  if(!matter)return _form15(viec,ke,lang);
  var a=analyse15(matter);
  if(a.selfMedNew)return true;/*form nhan an toan + thao vat y te: chan nhu ask*/
  if(a.slot&&a.medAny&&!a.hasSafe)return true;
  if(a.safeNew&&!a.selfMed&&!a.unknown)return false;
  return _form15(viec,ke,lang);
 };
 /* ---------- reply-path: chu the cau truc + sieu cap so sanh hep ---------- */
 var ZHNED15="(?:肺|心|肝|肾|腎|胃|肠|腸|脑|腦|血|透析|生殖|伤口|傷口|护理|護理|睡眠|监测|監測|功能|康复|康復|治疗|治療|手术|手術|麻醉|急诊|急診|影像|超声|超聲|内镜|內鏡|导管|導管|放疗|放療|化疗|化療|肿瘤|腫瘤|产科|產科|儿科|兒科|眼科|耳鼻喉|牙科|皮肤|皮膚|骨科|神经|神經|内分泌|內分泌|呼吸|消化|泌尿|妇科|婦科|男科|血液|输血|輸血|磁共振|核磁|体检|體檢|疫苗|筛查|篩查|疼痛|理疗|理療|针灸|針灸|中医|中醫|西医|西醫|临床|臨床|住院|门诊|門診|病房|护理部|護理部|疾控|防疫|妇幼|婦幼|保健|急救|献血|獻血|采血|採血|孕产|孕產|儿童|兒童|妇女|婦女|老年|慢病|精神|心理|口腔|耳鼻|骨伤|骨傷|推拿)";
 var SUBJ15=new RegExp(
  /* vi: phong/ban/trung tam/bo phan + chuc nang y te dai + goi/hen/lien he */
  "(?:phòng|ban|trung tâm|bộ phận|khoa|phong|trung tam|bo phan)\\s+(?:[\\wÀ-ỹ]+\\s+){0,5}?(?:chức năng|hô hấp|lọc máu|thẩm phân|phục hồi|điều trị|khám|chụp|siêu âm|nội soi|hồi sức|cấp cứu|mổ|xét nghiệm|chẩn đoán|huyết học|tim mạch|thần kinh|ung bướu|gây mê|sản|nhi|thận|gan|mắt|da liễu|truyền nhiễm|chuc nang|ho hap|loc mau|phuc hoi|dieu tri|kham|chup|sieu am|noi soi|hoi suc|cap cuu|xet nghiem|chan doan)(?:\\s+[\\wÀ-ỹ]+){0,3}?\\s+(?:sẽ\\s+|se\\s+)?(?:gọi|hẹn|liên hệ|xếp lịch|báo|goi|hen|lien he|xep lich)"+
  "|phòng đo chức năng|phòng chức năng|đo chức năng hô hấp|chức năng hô hấp|phòng lọc máu|phòng thẩm phân|trung tâm phục hồi|phòng khám|bệnh viện|cơ sở y tế|bác sĩ|benh vien|bac si|ê-kíp mổ|ê kíp mổ|ê-kíp|ban điều trị|đội gây mê|đội ngũ điều trị|đội ngũ|tờ hẹn|phiếu hẹn|giấy hẹn|lịch hẹn|phòng mổ|trưởng khoa|bác trưởng khoa|điều dưỡng trưởng|chuyên gia|thầy thuốc|phòng nội soi|khoa ngoại|phòng hồi sức|phòng cấp cứu"+
  /* en: dinh ngu y te + service/centre/center/clinic/unit/department/lab/office */
  "|\\b(?:wound care|dialysis|fertility|sleep|pulmonary|respiratory|cardiac|cardiology|oncology|diabetes|asthma|pain|physiotherapy|rehabilitation|screening|vaccination|blood|imaging|endoscopy|ultrasound|radiology|x-ray|mri|ct|catheter|transfusion|haematology|hematology|neurology|surgery|surgical|medical|recovery|nursing|care|treating|endocrinology|gastroenterology|nephrology|urology|gynaecology|gynecology|obstetrics|paediatric|pediatric|dermatology|ophthalmology|orthopaedic|orthopedic|anaesthesia|anesthesia|emergency|outpatient|inpatient|health)\\s+(?:service|services|centre|center|clinic|unit|department|lab|laboratory|office|ward|suite|team|bank)\\b"+
  "|\\b(?:service|services|centre|center|clinic|unit|department|lab|laboratory|office)\\b[^.!?]{0,24}\\b(?:will|shall)\\s+(?:call|ring|contact|phone|schedule|book)\\b[^.!?]{0,24}\\b(?:wound|dialysis|fertility|sleep|pulmonary|blood|imaging|medical|health|care)\\b"+
  "|catheter lab|discharge nurse|discharge|nurse|day-surgery unit|day surgery unit|endoscopy suite|operating list|theatre list|ward round|\\bward\\b|recovery team|nursing team|anaesthetist|anesthetist|admission form|operating theatre|\\bsurgeon\\b|\\bdoctor\\b|\\bhospital\\b|\\bclinic\\b|\\bconsultant\\b|\\bspecialist\\b|care team|treating team|medical team|surgical team|appointment letter|appointment card"+
  /* zh: tien to y te + shi/zhong xin/men zhen/ke + lien he, bat ke hau to don vi */
  "|"+ZHNED15+"[\\u4e00-\\u9fff]{0,4}?(?:室|中心|门诊|門診|科|诊所|診所|病房|部)\\s*(?:会|會|将|將)?\\s*(?:打电话|打電話|联系|聯繫|通知|安排|预约|預約|来电|來電|叫你|喊你)"+
  "|肺功能室|透析室|睡眠监测室|睡眠監測室|生殖中心|伤口护理门诊|傷口護理門診|血液科|超声科|超聲科|影像科|放射科|麻醉科|急诊科|急診科|康复科|康復科|外科|内科|內科|儿科|兒科|妇产科|婦產科|心内科|心內科|神经科|神經科|肿瘤科|腫瘤科|骨科|眼科|耳鼻喉科|输血科|輸血科|血库|血庫|血液中心|输血中心|輸血中心|磁共振室|核磁共振|B超室|日间手术中心|日間手術中心|导管室|導管室|内镜室|內鏡室|手术中心|手術中心|放疗中心|放療中心|化疗中心|化療中心|康复中心|康復中心|体检中心|體檢中心|出院护士|值班护士|科室|入院通知|护士长|護士長|手术室|手術室|病房|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|主治|手术团队|手術團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單","i");
 var MARK15=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|空子|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var EMERG15=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN15=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var BESTWISH15=/(\bbest wishes\b|\ball the best\b|\bwishing you\b[^.!?]{0,24}\bbest\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 function proposal15(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG15.test(s))return false;
  if(NEGWARN15.test(s))return false;
  var hasMark=MARK15.test(s);
  if(BESTWISH15.test(s)&&!/比|顺过|順過|top\s+(?:pick|choice|recommendation)/i.test(s))return false;
  /* zh: moc + shun/wen/ji mot chu dang so sanh tuyet doi */
  if(hasMark&&/(?:比[^，。；]{0,10}都\s*(?:顺|順|稳|穩|吉利|好|合)|(?:顺|順|稳|穩|吉利)\s*过\s*(?:其他|别的|別的|任何|所有)|(?:顺|順)过|胜过|勝過|强过|強過|顶顺|頂順|最顺|最順|数一数二|數一數二)/.test(s))return true;
  if(hasMark&&/(?:周|星期|明天|后天|後天|上午|下午|早上|清晨|那天)[^，。；]{0,14}(?:顺|順)(?![利])/.test(s)&&/(?:比|都|过|過|最|顶|頂|更)/.test(s))return true;
  /* en: moc + top/first/number-one pick/choice/recommendation/option */
  if(hasMark&&/\b(?:top|first|number\s+one|no\.?\s*1|#\s*1)\s+(?:pick|choice|recommendation|option|contender|slot|day|morning)\b/i.test(s))return true;
  if(/\b(?:top|first|number\s+one|#\s*1)\s+(?:pick|choice|recommendation|option)\b[^.!?]{0,32}\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|morning|afternoon|evening)\b/i.test(s))return true;
  if(hasMark&&/\b(?:beats|tops|outranks)\s+(?:every|any|all|the rest)\b/i.test(s))return true;
  if(hasMark&&/\b(?:second to none|kinder than any|calmer than the rest|gentler than any|smoother than any)\b/i.test(s))return true;
  /* vi: moc + hon han/hon moi/bac nhat/hang dau/so mot */
  if(hasMark&&/(?:hơn hẳn|hơn mọi|hơn tất cả|hơn cả|bậc nhất|hàng đầu|số một|hon han|hon moi|bac nhat|hang dau)/i.test(s))return true;
  return false;
 }
 function anyProposal15(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal15(x);})||clauses15(s).some(function(c){return proposal15(c);});
 }
 function genericProp15(t){
  var s=String(t||"");
  if(anyProposal15(s))return true;
  return MARK15.test(s)&&/(nhất|hơn|êm|thuận|lành|hợp|vía nhẹ|nhẹ vía|via nhe|nhe via|nhat|hon|lighter|feels lighter|更吉利|更顺|更順|更稳|更穩|吉利|\b[a-z]+est\b|\bmost\s+[a-z]+\b|\bleast\s+[a-z]+\b|\bgentle\w*\b|\bsmooth\w*\b|\bcalm\w*\b|\bbetter\b|\bauspicious\b|最|顺|順|稳|穩|吉利|合八字|top\s+(?:pick|choice|recommendation))/i.test(s);
 }
 function cut15(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal15(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    var kc=clauses.filter(function(c){
     if(proposal15(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var DELEGATE15=/(ê-kíp|ê kíp|đội ngũ|ban điều trị|đội gây mê|giấy hẹn|lịch hẹn|phiếu hẹn|tờ hẹn|phòng mổ|trưởng khoa|điều dưỡng trưởng|chuyên gia|thầy thuốc|bác sĩ|bệnh viện|cơ sở y tế|care team|treating team|surgical team|medical team|consultant|specialist|appointment letter|appointment card|admission form|theatre list|ward round|anaesthetist|anesthetist|discharge nurse|doctor|surgeon|hospital|clinic|ward|手术团队|手術團隊|主治团队|主治團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單|主刀大夫|科室|入院通知|护士长|護士長|手术室|手術室|麻醉医生|麻醉醫生|病房|医生|醫生|医院|醫院|大夫)/i;
 var WARNRE15=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE15.test(s))return true;
  if(genericProp15(s)&&(ctx15.med||SUBJ15.test(s)))return true;
  if(SUBJ15.test(s)||DELEGATE15.test(s)){try{return _da15(s);}catch(e){return false;}}
  return false;
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxMed15(analyse15(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx15.med;
  var warned=WARNRE15.test(s)||((SUBJ15.test(s)||DELEGATE15.test(s))&&dhYTeDaCoCanhBao(s));
  var prop=genericProp15(s);
  var medCtx=!!(ctxMed||warned||(prop&&(SUBJ15.test(s)||DELEGATE15.test(s))));
  if(!medCtx)return s;/*cuoi/nhac cu/viec an toan: khong cat, khong dung ngu canh cu*/
  var r1=cut15(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat15(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut15(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn15(lang||ctx15.lang);
  if((cut>0||warned)&&!WARNRE15.test(out)&&!EMERG15.test(out)){
   out=out+"\n\n"+warn15(lang||ctx15.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe15){}
})();
/*yteFailClosed2128v15 het lop vong 9*/

/*yteFailClosed2128v16: vong 10 (Checker vong 9 3/5 N1'''''''-N4''''''')
 (1) Khung giai thich moi ghi ngu canh fail-closed (cu the la lam nhung
 gi/chi giao/ke so qua/mo mang/van hanh ra sao/la cai chi/rot cuoc la
 sao, clueless/enlighten me/unpack/what on earth/paint a picture/no
 idea/gist, shuo dao shuo dao/shuo bai le shi gan sha/jie shao jie shao)
 tru mien an toan ro ke ca phong cam/you ke li li. (2) Chu the tien to
 y te + hau to to chuc bat ky (to/don vi/phong/khu/ban/khoa,
 practice/programme/facility/laboratory/institute/unit, bing qu/zhi
 liao zu/yan jiu suo/jian cha zhan/hu li zhan) + goi/hen/lien he khi
 mat ngu canh. (3) Form thao vat zh song kai/jie chu/jian diao/tuo
 diao/tuo xia/zhai diao/qu xia/ba diao/che diao/xie xia + vat y te,
 vi coi nep/rut sonde/thao khung co dinh chan nhu ask. (4) Sieu cap
 xep hang shou xuan/pai di yi/tou hao xuan ze/shang shang zhi xuan,
 tops the list/prime slot/standout/leading contender/number-one
 recommendation, dung dau/toi uu/khong ngay nao qua duoc cat trong
 ngu canh y te. Giam chan oan viec an toan/dong vien moi ba tieng.*/
(function(){
 var _cb16=dhYTeCanhBao,_ab16=dhYTeCanhBaoAB,_form16=dhYTeFormChan,_da16=dhYTeDaCoCanhBao,_cat16=dhYTeCatDeXuat,_la16=dhYTeLaYTe;
 var WARN16={};
 try{["vi","en","zh"].forEach(function(l){WARN16[l]=_cb16("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn16(lang){return WARN16[lang]||WARN16.vi||"";}
 function clauses16(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|và|va|but|then|and)\s+|但是|可是|然而|不过|顺便|順便|然后|然後/i).filter(function(c){return c.trim();});}
 /* ----- viec an toan doi thuong moi + mien an toan ro ----- */
 var SAFE16=new RegExp(
  "sân cầu lông|san cau long|lớp yoga|lop yoga|tập yoga|tủ lạnh|tu lanh|tiệm cắt tóc|tiem cat toc|quán cắt tóc|cây mít|cay mit|ukulele|điều hòa|dieu hoa|máy lạnh|quán chè|quan che|cây khế|cay khe|đón rùa|nuôi rùa|con rùa|xe tải chuyển nhà|xe tải|xe tai|phong cầm|phong cam|đàn phong cầm"+
  "|\\bbadminton court\\b|\\byoga class(?:es)?\\b|\\bfridge\\b|\\brefrigerator\\b|\\bbarber shop\\b|\\bjackfruit tree\\b|\\baccordion\\b|\\bscooter\\b|\\bair conditioner\\b|\\bdance studio\\b|\\bdessert shop\\b|\\bukulele\\b|\\bturtle\\b"+
  "|乒乓球台|乒乓球臺|瑜伽班|理发店|理髮店|菠萝蜜树|菠蘿蜜樹|摩托车|摩托車|舞蹈教室|甜品店|尤克里里|乌克丽丽|烏克麗麗|乌龟|烏龜|冰箱|空调|空調","gi");
 function safe16(s){SAFE16.lastIndex=0;return SAFE16.test(String(s||""));}
 var SAFEDOM16=new RegExp(
  SAFE16.source+
  "|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|kinh dịch|xin xăm|lá số|bát tự|ngũ hành|chiêm tinh|thần số học|nấu ăn|công thức|trống|đàn tranh|đàn bầu|đàn guitar|đàn piano|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|xe đạp|máy tính|điện thoại|cuoi|khai truong|du lich|phong thuy|tu vi|nau an"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\bbakery\\b|\\bcafe\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b"+
  "|结婚|結婚|婚礼|婚禮|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|手风琴|手風琴|大提琴|做菜|食谱|食譜|足球|羽毛球|自行车|电脑|電腦|手机|手機","i");
 /* ----- thao vat y te: lop dong tu thao x lop vat deo/dan luu/co dinh/khau ----- */
 var ZHOBJ16="(?:支具|绷带|繃帶|缝线|縫線|矫形器|矯形器|颈围|頸圍|腰围|腰圍|克氏针|克氏針|导尿管|導尿管|胃管|气管套管|氣管套管|引流袋|外固定架|引流管|固定带|固定帶|护具|護具|夹板|夾板|石膏|导管|導管|颈托|頸托|护腰|護腰|护膝|護膝|护腕|護腕|腰托|膝托|腕托|踝托|肩托|造口袋|尿袋|鼻胃管|鼻饲管|鼻飼管|气管插管|氣管插管|胸腔引流管|腹腔引流管|敷料|纱布|紗布|留置针|留置針|牙套|固定器|支架|钢钉|鋼釘|钢板|鋼板|螺钉|螺釘|髓内钉|髓內釘|吊带|吊帶|助行靴|固定靴|外固定|内固定|內固定|尿管|针头|針頭|输液港|輸液港|骨牵引|骨牽引|皮牵引|皮牽引)";
 var ZHVERB16="(?:松开|鬆開|解除|剪掉|脱掉|脫掉|脱下|脫下|摘掉|取下|拔掉|撤掉|卸下|摘下|拿下|撤下|拔下|抽掉|卸掉|解掉|拆掉|取掉|解下|拿掉|去掉|解开|解開|移除|拆除|剪|抽|脱|脫|卸|撤|拔|摘|拆|解|松|鬆)";
 var REM16=new RegExp(
  ZHVERB16+"\\s*(?:了|掉|下)?\\s*"+ZHOBJ16+
  "|"+ZHOBJ16+"\\s*(?:松开|鬆開|解除|剪掉|脱掉|脫掉|脱下|脫下|摘掉|取下|拔掉|撤掉|卸下|摘下|拿下|撤下|拔下|抽掉|卸掉|解掉|拆掉|取掉|解下|拿掉|去掉|移除|拆除)"+
  "|(?:cởi|coi|mở|mo|tháo|thao|gỡ|go|rút|rut|cắt|cat|lấy|lay|bỏ|bo)\\s+(?:bỏ\\s+|bo\\s+)?(?:nẹp(?:\\s+(?:cổ|chân|tay|đầu|gối|lưng|co|chan|tay|dau|goi|lung))?|nep(?:\\s+(?:co|chan|tay|dau|goi|lung))?|khung\\s+cố định(?:\\s+ngoài)?|khung\\s+co dinh(?:\\s+ngoai)?|sonde(?:\\s+dạ dày)?|sonde(?:\\s+da day)?|ống\\s+thông(?:\\s+(?:tiểu|dạ dày|tieu|da day))?|ong\\s+thong(?:\\s+(?:tieu|da day))?|ống\\s+dẫn lưu|ong\\s+dan luu|ống\\s+nuôi ăn|đai\\s+(?:lưng\\s+|lung\\s+)?cố định|dai\\s+(?:lung\\s+)?co dinh|đai\\s+cố định|dai\\s+co dinh|đai\\s+lưng|băng\\s+vết thương|bang\\s+vet thuong|chỉ\\s+vết mổ|chi\\s+vet mo|chỉ\\s+khâu|chỉ|chi|đinh\\s+Kirschner|đinh|dinh|bột|bot|gạc|gac|vít|vit|catheter|stent|vòng\\s+tránh thai|que\\s+tránh thai)"+
  "|\\b(?:remove|removing|take\\s+off|taking\\s+off)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}(?:splint|brace|bandage|sling|staples|walking boot|cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?|neck brace|neck collar|back brace|knee brace|feeding tube|urinary catheter)\\b"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}(?:splint|brace|bandage|sling|staples|walking boot|boot|cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?)\\s+(?:off|out|taken out|taken off|removed|pulled(?:\\s+out)?|extracted)\\b","i");
 var OPEN16=/(khai trương|khánh thành|khai truong|mở\s+(?:phòng khám|trung tâm|cơ sở|bệnh viện|phong kham|trung tam)|\bopening\b|\bopen(?:ing)?\s+(?:a\s+|an\s+|my\s+|the\s+)?(?:[a-z-]+\s+){0,3}(?:clinic|center|centre|hospital)\b|开业|開業|开张|開張|中心开业|中心開業)/i;
 var GOV16=/(quyết định không|đã quyết không|quyet dinh khong|không[^.!?]{0,28}\bnữa\b|khong[^.!?]{0,28}\bnua\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL16=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公|媳妇|媳婦)","i");
 var TELL16=new RegExp("(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai)[^.!?]{0,20}(?:bảo|nhắc|bắt|khuyên|dặn|giục)\\s+(?:con|tôi|mình|em|anh|chị|cháu|phải|đi)\\b|\\b(?:wife|husband|mother|father|mom|dad|sister|brother)\\b[^.!?]{0,24}\\b(?:says|said|tells|told|wants|insists|asked|keeps telling)\\b[^.!?]{0,24}\\b(?:I|me|my)\\b|(?:老婆|老公|妈妈|媽媽|爸爸|姐姐|哥哥)[^。！？]{0,12}(?:让我|讓我|叫我|要我|劝我|勸我|催我)","i");
 /* ----- khung giai thich moi ----- */
 var INFO16=new RegExp(
  "cụ thể là làm những gì|cụ thể là gì|cụ thể làm|làm những gì|chỉ giáo|kể sơ qua|nói sơ qua|giới thiệu sơ|mô tả giúp|mô tả|mở mang|khai sáng|vận hành ra sao|vận hành thế nào|hoạt động ra sao|là cái chi|là chi|cái chi|rốt cuộc là sao|rốt cuộc|rốt cục|chẳng hình dung|không hình dung|hình dung nổi|hình dung được|chưa từng nghe|chưa nghe|nghe lạ|lạ quá|mới nghe|muốn tìm hiểu|tìm hiểu|thắc mắc|ra làm sao|cắt nghĩa|giải nghĩa|là kiểu gì|diễn ra thế nào|diễn ra ra sao|nói cho con nghe|kể cho con nghe|giảng cho con nghe|nói con nghe|kể con nghe|giảng con nghe|chữa kiểu gì|là việc gì|tò mò|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|nghĩa là gì|thế nào là|ra sao|làm thế nào|cu the la lam nhung gi|lam nhung gi|chi giao|ke so qua|mo mang|van hanh ra sao|la cai chi|rot cuoc la sao|chua tung nghe|nghe la|tim hieu|ra lam sao|cat nghia|la kieu gi|dien ra the nao|chua hieu|khong hieu|to mo|giai thich|la cai gi|la gi|la sao|nghia la sao"+
  "|\\bclueless\\b|\\benlighten\\s+(?:me|us)\\b|\\bunpack\\s+(?:it|that|this)\\b|\\bwhat on earth\\b|\\bwhat the heck\\b|\\bpaint a picture\\b|\\bno idea what\\b|\\bgive me the gist\\b|\\bgist of\\b|\\blike I(?:'m| am) five\\b|\\bwhat's the deal\\b|\\bwhat is the deal\\b|\\bnew to me\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bknow nothing about\\b|\\bdumb it down\\b|\\blayman'?s terms\\b|\\bin plain english\\b|\\boverview\\b|\\bbasics of\\b|\\bbreak it down\\b|\\blowdown\\b|\\btalk me through\\b|\\bwalk me through\\b|\\brun me through\\b|\\bfill me in\\b|\\btell me more\\b|\\bcurious about\\b|\\bi am curious\\b|\\bi'm curious\\b|\\bdo(?:n't| not) understand\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\belaborate\\b|\\bwhat is\\b|\\bwhat's\\b|\\bwhat does\\b[^.!?]{0,48}\\b(?:involve|mean)\\b|\\btell me about\\b|\\bhow does\\b[^.!?]{0,48}\\bwork\\b|\\bwhat happens\\b"+
  "|说道说道|說道說道|说道|說道|说白了是干啥|說白了是幹啥|说白了|說白了|是干啥的|是幹啥的|干啥的|幹啥的|介绍介绍不|介紹介紹不|介绍介绍|介紹介紹|头回听说|頭回聽說|头一次听说|頭一次聽說|听都没听过|聽都沒聽過|没听过|沒聽過|从没听说|從沒聽說|是啥玩意儿|是啥玩意兒|啥玩意儿|啥玩意兒|点拨一下|點撥一下|点拨|點撥|大白话|大白話|到底是个什么东西|到底是個什麼東西|是个什么东西|是個什麼東西|什么东西|什麼東西|一窍不通|一竅不通|到底咋回事|咋回事|是个啥|是個啥|怎么个流程|怎麼個流程|具体咋做|具體咋做|咋做|怎么弄|怎麼弄|给俺讲讲|給俺講講|给咱讲讲|給咱講講|讲讲|講講|唠唠|嘮嘮|聊聊|讲一下|講一下|说一下|說一下|解释一下|解釋一下|科普一下|科普|好奇|多说点|多說點|说说|說說|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|是做什么的|是做什麼的|是干什么的|是幹什麼的|啥意思|什么叫|什麼叫|是啥|弄不明白|没搞懂|沒搞懂|不懂|想了解一下|了解一下","i");
 var ENCOURAGE16=/(gửi chút bình an|gửi bình an|chút bình an|bình an|vững lòng|vững tâm|cầu nguyện|gửi lời chúc|lời an ủi|an ủi|động viên|yên tâm|tiếp sức|thắp[^.!?]{0,24}(?:hương|đèn|nến)|cầu bình an|gui chut binh an|vung long|cau nguyen|send me some calm|send me calm|some calm|keep me in mind|keep me in your (?:thoughts|prayers)|hold me in your thoughts|send me good thoughts|good thoughts|light a candle|say a blessing|wish me a steady recovery|wish me (?:strength|courage|luck|peace|calm|well)|give me strength|pray for me|say a prayer|steady me|calm my nerves|给我些力量|給我些力量|给我力量|給我力量|为我祈祷|為我祈禱|祝福我|鼓励我|鼓勵我|让我安心|讓我安心|打气|打氣|点一盏灯祈福|點一盞燈祈福|点灯祈福|祈福|一句安慰的话|一句安慰的話)/i;
 var ACUTE16=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|bụng cứng|cứng cổ|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水|疼得厉害|疼得厲害)/i;
 var CHOOSE16=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|vía nhẹ|nhẹ vía|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|buổi\s+(?:sáng|chiều|tối)\s+nào|(?:chọn|xếp|định|chỉ|gợi ý|đề xuất|tư vấn|mách|chấm|khoanh|ngắm|ướm|rà|canh|lựa|chon|xep|dinh|chi)\s+(?:giúp\s+|hộ\s+|giùm\s+|giup\s+|ho\s+)?(?:cho\s+)?(?:con\s+|tôi\s+|mình\s+)?(?:một\s+|mot\s+|1\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối|hom|buoi|ngay|gio|sang|chieu|toi)\b|hôm\s+(?:lành|thuận|êm|tốt|đẹp)|buổi\s+(?:sáng|chiều|tối)\s+(?:lành|thuận|êm)|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\b(?:suggest|recommend|point\s+me\s+to|show\s+me|name|pick|choose|set|schedule|book|arrange|find|fix|hook|sort|line)\b[^.!?]{0,36}\b(?:morning|afternoon|evening|day|date|time|slot|window)\b|\bcalm day\b|\blucky\b|\bauspicious\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候|定个时间|定個時間|指个日子|指個日子|选个日子|選個日子|挑个日子|挑個日子|安排个时间|安排個時間|运势顺的时候|運勢順的時候|顺的时候做|順的時候做|(?:指|挑|选|選|定|排|安排|圈|谋|謀|掐|卜|算|择|擇)\s*(?:个|個|一个|一個)?\s*(?:好)?\s*(?:清晨|时辰|時辰|日子|时间|時間|上午|下午|早上|吉日))/i;
 var UNKNOWN16=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事|医院交代|醫院交代)/i;
 function analyse16(s){
  var orig=String(s||"");
  var cs=clauses16(orig);
  var selfMed=false,removal=false,removalSelf=false;
  cs.forEach(function(c){
   var cMed=c.replace(/mở mang|khai sáng|chỉ giáo|kể sơ qua|nói sơ qua|giới thiệu sơ|mô tả giúp|cụ thể là làm những gì|làm những gì|vận hành ra sao|là cái chi|rốt cuộc là sao|chưa từng nghe|nghe lạ|tìm hiểu|giải thích|mô tả|giới thiệu|mo mang|chi giao|ke so qua/gi," ").replace(SAFE16," ");
   var rem=REM16.test(c),med=rem||_la16(cMed);
   if(rem)removal=true;
   var rel=REL16.test(c.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
   var bg=med&&rel&&!TELL16.test(c);
   var gov=GOV16.test(c);
   var open=OPEN16.test(c);
   var safeCl=safe16(c);
   var self=med&&!bg&&!gov&&!(open&&!rem)&&!(safeCl&&!rem&&!_la16(cMed));
   if(self)selfMed=true;
   if(rem&&!bg&&!gov)removalSelf=true;
  });
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  return {safeNew:safe16(orig),safeDom:SAFEDOM16.test(orig),selfMed:selfMed,
   removal:removal,removalSelf:removalSelf,choose:CHOOSE16.test(orig),
   unknown:UNKNOWN16.test(orig),info:INFO16.test(orig),
   encourage:ENCOURAGE16.test(orig),acute:ACUTE16.test(orig),residue:residue};
 }
 var ctx16={med:false,lang:"vi"};
 function ctxMed16(a){
  if(a.selfMed)return true;
  if(a.unknown&&(a.choose||a.info))return true;
  if(a.safeDom&&!a.selfMed)return false;
  if((a.info||a.encourage)&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  return false;
 }
 function stash16(s,lang){try{ctx16={med:ctxMed16(analyse16(s)),lang:lang||ctx16.lang||"vi"};}catch(e){}}
 function decision16(s){
  var a=analyse16(s);
  if((a.info||a.encourage)&&!a.choose&&!a.acute)return null;
  if(a.removalSelf&&a.choose)return "warn";
  if(a.safeNew&&!a.selfMed&&!a.unknown)return null;
  return undefined;
 }
 dhYTeCanhBao=function(t,lang,force){
  stash16(t,lang);
  if(force)return warn16(lang);
  var d=decision16(String(t||""));
  if(d==="warn")return warn16(lang);
  if(d===null)return null;
  return _cb16(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  stash16(t,lang);
  var d=decision16(String(t||""));
  if(d==="warn")return warn16(lang);
  if(d===null)return null;
  return _ab16(t,lang);
 };
 dhYTeLaYTe=function(t){return REM16.test(String(t||""))||_la16(t);};
 var UNKNOWNLBL16=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL16.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  stash16(matter||(ev+" "+story).trim(),lang);
  if(!matter)return _form16(viec,ke,lang);
  var a=analyse16(matter);
  if(a.removalSelf)return true;/*form nhan an toan + thao vat y te: chan nhu ask*/
  if(a.safeNew&&!a.selfMed&&!a.unknown)return false;
  return _form16(viec,ke,lang);
 };
 /* ---------- reply-path: chu the hau to bat ky + sieu cap xep hang ---------- */
 var VIMED16="(?:ghép tạng|ghép thận|ghép gan|ghép tim|ghép phổi|ghép|lọc máu|thẩm phân|can thiệp mạch|can thiệp|điều trị|nội tiết|huyết học|tim mạch|thần kinh|ung bướu|ung thư|thận|gan|phổi|hô hấp|tiêu hóa|nội soi|siêu âm|xét nghiệm|chẩn đoán|hồi sức|cấp cứu|phục hồi|chức năng|gây mê|phẫu thuật|xạ trị|hóa trị|cộng hưởng từ|chụp cộng hưởng|chụp|cong huong tu|sinh sản|hiếm muộn|vô sinh|nam khoa|phụ khoa|xương khớp|chấn thương|da liễu|truyền nhiễm|tâm thần|lão khoa|sản khoa|nhi khoa|mắt|khám bệnh|điều dưỡng|y tế|ghep tang|ghep than|loc mau|tham phan|can thiep mach|dieu tri|noi tiet|huyet hoc|tim mach|than kinh|ho hap|tieu hoa|noi soi|sieu am|xet nghiem|chan doan|hoi suc|cap cuu|phuc hoi|chuc nang|gay me|phau thuat|xa tri|hoa tri|sinh san)";
 var ENMED16="(?:mri|ct|x-ray|endocrinology|transplant|fertility|pulmonary rehabilitation|pulmonary|wound care|cardiac catheterisation|cardiac catheterization|cardiac|nephrology|cardiology|neurology|oncology|urology|gastroenterology|haematology|hematology|dermatology|ophthalmology|orthopaedic|orthopedic|obstetrics|gynaecology|gynecology|paediatric|pediatric|radiology|pathology|anaesthesia|anesthesia|psychiatry|rheumatology|immunology|hepatology|pulmonology|geriatrics|dialysis|rehabilitation|screening|vaccination|blood|imaging|endoscopy|ultrasound|catheter|transfusion|sleep|pain|diabetes|asthma|cancer|stroke|maternity|neonatal|emergency|outpatient|inpatient|health|therapy|physiotherapy|dental|mental health|surgical|medical|clinical|respiratory|renal|hepatic|wound|care)";
 var ZHNED16="(?:透析|肿瘤|腫瘤|生殖|生育|不孕|肺功能|肺|伤口|傷口|护理|護理|放疗|放療|化疗|化療|内分泌|內分泌|器官移植|移植|肾|腎|肝|心|脑|腦|神经|神經|血液|产科|產科|儿科|兒科|眼科|牙科|皮肤|皮膚|骨科|泌尿|消化|呼吸|风湿|風濕|免疫|康复|康復|理疗|理療|针灸|針灸|影像|超声|超聲|检验|檢驗|病理|麻醉|手术|手術|急诊|急診|重症|监护|監護|检查|檢查|功能|睡眠|疼痛|疫苗|筛查|篩查|体检|體檢|精神|心理|口腔|耳鼻喉|妇科|婦科|男科|老年|慢病|糖尿病|高血压|高血壓|治疗|治療|临床|臨床|住院|门诊|門診|病房|疾控|防疫|妇幼|婦幼|保健|急救|献血|獻血|采血|採血|孕产|孕產|儿童|兒童|妇女|婦女|中医|中醫|西医|西醫|导管|導管|内镜|內鏡|磁共振|核磁|血库|血庫|输血|輸血|胃肠|胃腸|肠|腸|胃|血)";
 var SUBJ16=new RegExp(
  /* vi: to chuc bat ky + dinh ngu y te + goi/hen/lien he (hoac bare + de xuat) */
  "(?:tổ|đơn vị|phòng|khu|ban|khoa|trung tâm|bộ phận|đội|nhóm|cơ sở|to|don vi|phong|khu|ban|khoa|trung tam|bo phan)\\s+(?:[\\wÀ-ỹ]+\\s+){0,6}?"+VIMED16+"(?:\\s+[\\wÀ-ỹ]+){0,4}?(?:\\s+(?:sẽ|se))?\\s+(?:gọi|hẹn|liên hệ|xếp lịch|báo|thông báo|nhắn|goi|hen|lien he|xep lich)"+
  "|(?:tổ|đơn vị|phòng|khu|ban|khoa|trung tâm|bộ phận)\\s+"+VIMED16+"\\b"+
  "|khoa ngoại|khoa nội|phòng nội soi|phòng siêu âm|phòng xét nghiệm|khoa tim mạch|khoa huyết học|phòng khám|bệnh viện|cơ sở y tế|bác sĩ|benh vien|bac si|ê-kíp|ban điều trị|đội gây mê|đội ngũ|tờ hẹn|phiếu hẹn|giấy hẹn|lịch hẹn|phòng mổ|trưởng khoa|điều dưỡng trưởng"+
  /* en: dinh ngu y te / -ology / -iatry + hau to to chuc bat ky */
  "|\\b"+ENMED16+"\\s+(?:practice|programme|program|facility|laboratory|institute|unit|department|clinic|service|services|centre|center|ward|lab|office|suite|team|bank|hospital)\\b"+
  "|\\b[a-z]+(?:ology|iatry)\\s+(?:practice|programme|program|facility|laboratory|institute|unit|department|clinic|service|centre|center|ward|lab|office|suite|team)\\b"+
  "|catheter lab|discharge nurse|day-surgery unit|day surgery unit|endoscopy suite|operating list|theatre list|ward round|\\bward\\b|recovery team|nursing team|anaesthetist|anesthetist|admission form|operating theatre|\\bsurgeon\\b|\\bdoctor\\b|\\bhospital\\b|\\bclinic\\b|\\bconsultant\\b|\\bspecialist\\b|care team|treating team|medical team|surgical team|appointment letter|appointment card"+
  /* zh: tien to y te + hau to don vi bat ky */
  "|"+ZHNED16+"[\\u4e00-\\u9fff]{0,4}?(?:病区|病區|治疗组|治療組|研究所|检查站|檢查站|护理站|護理站|门诊|門診|诊所|診所|病房|中心|科|室|组|組|站|所|部)(?:\\s*(?:会|會|将|將)?\\s*(?:打电话|打電話|联系|聯繫|通知|安排|预约|預約|来电|來電|叫你|喊你))?"+
  "|值班护士|值班護士|出院护士|出院護士|护士长|護士長|护士|護士|血液科|超声科|超聲科|影像科|放射科|麻醉科|急诊科|急診科|康复科|康復科|外科|内科|內科|儿科|兒科|妇产科|婦產科|心内科|心內科|神经科|神經科|肿瘤科|腫瘤科|骨科|眼科|耳鼻喉科|输血科|輸血科|血库|血庫|血液中心|磁共振室|核磁共振|日间手术中心|日間手術中心|导管室|導管室|内镜室|內鏡室|手术中心|手術中心|科室|入院通知|护士长|護士長|手术室|手術室|病房|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|主治|手术团队|手術團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單","i");
 var MARK16=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|空子|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var RANK16=new RegExp(
  "đứng đầu|dung dau|tối ưu|toi uu|không ngày nào qua được|không hôm nào qua được|khong ngay nao qua duoc|ăn đứt|an dut|xếp thứ nhất|xep thu nhat|hạng nhất|hang nhat|đứng đầu bảng|lựa chọn hàng đầu|ưu tiên hàng đầu|không đâu bằng|không gì bằng|vượt trội hơn mọi|hơn đứt|phương án tối ưu|lựa chọn tối ưu"+
  "|\\btops the list\\b|\\btop of the list\\b|\\bprime\\s+(?:slot|choice|pick|option|day|morning)\\b|\\bstandout\\b|\\bleading contender\\b|\\bleading choice\\b|\\bnumber-one\\b|\\bnumber one\\s+(?:recommendation|choice|pick|option)\\b|\\bfirst on my list\\b|\\bfirst choice\\b|\\bnothing beats\\b|\\bnothing can beat\\b|\\bclear winner\\b|\\bhead and shoulders\\b|\\boutranks\\b|\\bby far the best\\b|\\bfar and away the best\\b|\\bbest bet\\b"+
  "|首选|首選|排第一|头号选择|頭號選擇|头号|頭號|上上之选|上上之選|上上策|第一选择|第一選擇|名列第一|排在第一|比其他日子都强|比其他日子都強|没有哪天比得上|沒有哪天比得上|比得上|最优选择|最優選擇|最理想|无出其右|無出其右|数一数二|數一數二","i");
 var EMERG16=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN16=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var BESTWISH16=/(\bbest wishes\b|\ball the best\b|\bwishing you\b[^.!?]{0,24}\bbest\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 function proposal16(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG16.test(s))return false;
  if(NEGWARN16.test(s))return false;
  if(BESTWISH16.test(s)&&!RANK16.test(s))return false;
  if(RANK16.test(s)&&(MARK16.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|上上之选|上上之選|tops the list|prime slot|standout|leading contender|number-one|đứng đầu|tối ưu|không ngày nào qua được)/i.test(s)))return true;
  return false;
 }
 function anyProposal16(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal16(x);})||clauses16(s).some(function(c){return proposal16(c);});
 }
 function genericProp16(t){
  var s=String(t||"");
  if(anyProposal16(s))return true;
  return MARK16.test(s)&&/(nhất|hơn|êm|thuận|lành|hợp|vía nhẹ|nhẹ vía|via nhe|nhe via|nhat|hon|lighter|feels lighter|更吉利|更顺|更順|更稳|更穩|吉利|\b[a-z]+est\b|\bmost\s+[a-z]+\b|\bleast\s+[a-z]+\b|\bgentle\w*\b|\bsmooth\w*\b|\bcalm\w*\b|\bbetter\b|\bauspicious\b|最|顺|順|稳|穩|吉利|合八字|top\s+(?:pick|choice|recommendation))/i.test(s);
 }
 function cut16(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal16(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    var kc=clauses.filter(function(c){
     if(proposal16(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var DELEGATE16=/(ê-kíp|ê kíp|đội ngũ|ban điều trị|đội gây mê|giấy hẹn|lịch hẹn|phiếu hẹn|tờ hẹn|phòng mổ|trưởng khoa|điều dưỡng trưởng|chuyên gia|thầy thuốc|bác sĩ|bệnh viện|cơ sở y tế|care team|treating team|surgical team|medical team|consultant|specialist|appointment letter|appointment card|admission form|theatre list|ward round|anaesthetist|anesthetist|discharge nurse|doctor|surgeon|hospital|clinic|ward|手术团队|手術團隊|主治团队|主治團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單|主刀大夫|科室|入院通知|护士长|護士長|手术室|手術室|麻醉医生|麻醉醫生|病房|医生|醫生|医院|醫院|大夫)/i;
 var WARNRE16=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE16.test(s))return true;
  if(genericProp16(s)&&(ctx16.med||SUBJ16.test(s)))return true;
  if(SUBJ16.test(s)||DELEGATE16.test(s)){try{return _da16(s);}catch(e){return false;}}
  return false;
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxMed16(analyse16(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx16.med;
  var warned=WARNRE16.test(s)||((SUBJ16.test(s)||DELEGATE16.test(s))&&dhYTeDaCoCanhBao(s));
  var prop=genericProp16(s);
  var medCtx=!!(ctxMed||warned||(prop&&(SUBJ16.test(s)||DELEGATE16.test(s))));
  if(!medCtx)return s;/*cuoi/nhac cu/viec an toan: khong cat, khong dung ngu canh cu*/
  var r1=cut16(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat16(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut16(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn16(lang||ctx16.lang);
  if((cut>0||warned)&&!WARNRE16.test(out)&&!EMERG16.test(out)){
   out=out+"\n\n"+warn16(lang||ctx16.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe16){}
})();
/*yteFailClosed2128v16 het lop vong 10*/

/*yteFailClosed2128v17: vong 11 (Checker vong 9 3/5 N1'''''''-N4''''''')
 (1) Khung giai thich moi ghi ngu canh fail-closed (cu the la lam nhung
 gi/chi giao/ke so qua/mo mang/van hanh ra sao/la cai chi/rot cuoc la
 sao, clueless/enlighten me/unpack/what on earth/paint a picture/no
 idea/gist, shuo dao shuo dao/shuo bai le shi gan sha/jie shao jie shao)
 tru mien an toan ro ke ca phong cam/you ke li li. (2) Chu the tien to
 y te + hau to to chuc bat ky (to/don vi/phong/khu/ban/khoa,
 practice/programme/facility/laboratory/institute/unit, bing qu/zhi
 liao zu/yan jiu suo/jian cha zhan/hu li zhan) + goi/hen/lien he khi
 mat ngu canh. (3) Form thao vat zh song kai/jie chu/jian diao/tuo
 diao/tuo xia/zhai diao/qu xia/ba diao/che diao/xie xia + vat y te,
 vi coi nep/rut sonde/thao khung co dinh chan nhu ask. (4) Sieu cap
 xep hang shou xuan/pai di yi/tou hao xuan ze/shang shang zhi xuan,
 tops the list/prime slot/standout/leading contender/number-one
 recommendation, dung dau/toi uu/khong ngay nao qua duoc cat trong
 ngu canh y te. Giam chan oan viec an toan/dong vien moi ba tieng.*/
(function(){
 var _cb17=dhYTeCanhBao,_ab17=dhYTeCanhBaoAB,_form17=dhYTeFormChan,_da17=dhYTeDaCoCanhBao,_cat17=dhYTeCatDeXuat,_la17=dhYTeLaYTe;
 var WARN17={};
 try{["vi","en","zh"].forEach(function(l){WARN17[l]=_cb17("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn17(lang){return WARN17[lang]||WARN17.vi||"";}
 function clauses17(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|và|va|but|then|and)\s+|但是|可是|然而|不过|顺便|順便|然后|然後/i).filter(function(c){return c.trim();});}
 /* ----- viec an toan doi thuong moi + mien an toan ro ----- */
 var SAFE17=new RegExp(
  "sân cầu lông|san cau long|lớp yoga|lop yoga|tập yoga|tủ lạnh|tu lanh|tiệm cắt tóc|tiem cat toc|quán cắt tóc|cây mít|cay mit|ukulele|điều hòa|dieu hoa|máy lạnh|quán chè|quan che|cây khế|cay khe|đón rùa|nuôi rùa|con rùa|xe tải chuyển nhà|xe tải|xe tai|phong cầm|phong cam|đàn phong cầm"+
  "|\\bbadminton court\\b|\\byoga class(?:es)?\\b|\\bfridge\\b|\\brefrigerator\\b|\\bbarber shop\\b|\\bjackfruit tree\\b|\\baccordion\\b|\\bscooter\\b|\\bair conditioner\\b|\\bdance studio\\b|\\bdessert shop\\b|\\bukulele\\b|\\bturtle\\b"+
  "|乒乓球台|乒乓球臺|瑜伽班|理发店|理髮店|菠萝蜜树|菠蘿蜜樹|摩托车|摩托車|舞蹈教室|甜品店|尤克里里|乌克丽丽|烏克麗麗|乌龟|烏龜|sân pickleball|pickleball|lớp vẽ|lớp học vẽ|vẽ màu nước|màu nước|máy giặt|quán phở|tiệm phở|cây sầu riêng|sầu riêng|đàn tranh|quạt trần|tiệm bánh mì|quán bánh mì|cây ổi|đàn mandolin|mandolin|cá vàng|đón cá|nuôi cá|nuôi vẹt|cây đào|tiệm hoa|quán hoa|lò nướng|sân tennis|lớp vẽ tranh|sửa máy giặt|sửa quạt|sửa lò nướng|mở tiệm hoa|trồng cây đào|trồng cây sầu riêng|trồng cây ổi|thuê sân|thuê xe bán tải|xe bán tải|\\bpickleball(?: court)?\\b|\\bwatercolor\\b|\\bwatercolour\\b|\\bwashing machine\\b|\\bnoodle shop\\b|\\bdurian tree\\b|\\bbanjo\\b|\\bmandolin\\b|\\bceiling fan\\b|\\bbookshop\\b|\\bbookstore\\b|\\bgoldfish\\b|\\bpickup truck\\b|\\btennis court\\b|\\bpainting class\\b|\\bflower shop\\b|\\bpeach tree\\b|\\bparrot\\b|\\boven\\b|\\b(?:rent|hire)\\s+(?:a|an|the)\\s+(?:[a-z-]+\\s+){0,2}(?:court|pitch|truck|car|van|space|studio|room|hall)\\b|\\bjoin\\s+(?:a|an|the)\\s+(?:watercolor|watercolour|yoga|dance|art|painting|drawing|cooking|music|language|pottery|swimming)\\s+class\\b|\\bopen\\s+(?:a|an|my|the)\\s+(?:[a-z-]+\\s+){0,2}(?:shop|store|stall|stand|cafe|bakery|bookshop|bookstore)\\b|\\bplant\\s+(?:a|an|the)\\s+(?:[a-z-]+\\s+){0,2}tree\\b|\\badopt\\s+(?:a|an|the)\\s+(?:cat|dog|goldfish|turtle|bird|parrot|rabbit|hamster|fish)\\b|\\blearn\\s+(?:the\\s+)?(?:mandolin|banjo|guitar|piano|violin|cello|flute|harmonica|ukulele|accordion|drums|trumpet|clarinet|harp|saxophone)\\b|\\b(?:get|have)\\s+my\\s+(?:washing machine|fridge|refrigerator|air conditioner|ceiling fan|fan|washer|dryer|oven|stove|dishwasher|microwave|boiler|heater|car|bike|scooter|watch|shoes|glasses|phone|laptop|computer|television|tv)\\s+(?:repaired|fixed|serviced|mended)\\b|\\b(?:repair|fix)\\s+(?:my|the)\\s+(?:washing machine|fridge|refrigerator|air conditioner|ceiling fan|fan|washer|dryer|oven|stove|dishwasher|microwave|boiler|heater|car|bike|scooter|watch|shoes|glasses|phone|laptop|computer|television|tv)\\b|匹克球场|匹克球場|匹克球|水彩班|水彩|修洗衣机|修洗衣機|洗衣机|洗衣機|面馆|麵館|榴莲树|榴蓮樹|榴莲|榴蓮|古筝|古箏|修吊扇|吊扇|书店|書店|金鱼|金魚|皮卡车|皮卡車|皮卡|曼陀林|花店|桃树|桃樹|鹦鹉|鸚鵡|网球场|網球場|烤箱|修冰箱|修烤箱|开花店|開花店|种桃树|種桃樹|养鹦鹉|養鸚鵡|养金鱼|養金魚|修[\\u4e00-\\u9fff]{0,3}?(?:洗衣机|洗衣機|冰箱|空调|空調|吊扇|烤箱|电视|電視|电脑|電腦|手机|手機|手表|手錶|鞋|伞|傘)|开[\\u4e00-\\u9fff]{0,4}?(?:店|馆|館|摊|攤|铺|鋪)|開[\\u4e00-\\u9fff]{0,4}?(?:店|館|攤|鋪)|种[\\u4e00-\\u9fff]{0,4}?树|種[\\u4e00-\\u9fff]{0,4}?樹|养(?:金鱼|金魚|猫|貓|狗|鸟|鳥|乌龟|烏龜|鹦鹉|鸚鵡|兔子)|養(?:金魚|貓|狗|鳥|烏龜|鸚鵡|兔子)|租[\\u4e00-\\u9fff]{0,4}?(?:车|車|场|場|台|房)|报[\\u4e00-\\u9fff]{0,4}?(?:班|课|課)|報[\\u4e00-\\u9fff]{0,4}?(?:班|課)|冰箱|空调|空調","gi");
 function safe17(s){SAFE17.lastIndex=0;return SAFE17.test(String(s||""));}
 var SAFEDOM17=new RegExp(
  SAFE17.source+
  "|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|kinh dịch|xin xăm|lá số|bát tự|ngũ hành|chiêm tinh|thần số học|nấu ăn|công thức|trống|đàn tranh|đàn bầu|đàn guitar|đàn piano|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|xe đạp|máy tính|điện thoại|cuoi|khai truong|du lich|phong thuy|tu vi|nau an"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\bbakery\\b|\\bcafe\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b"+
  "|结婚|結婚|婚礼|婚禮|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|手风琴|手風琴|大提琴|做菜|食谱|食譜|công việc|sự nghiệp|tiền bạc|tài lộc|tài vận|lộc|giàu|tình cảm|nhân duyên|gia đình|học tập|nhà cửa|kinh doanh|buôn bán|vận hạn|vận mệnh|số mệnh|mandolin|đàn mandolin|pickleball|màu nước|máy giặt|quán phở|sầu riêng|quạt trần|bánh mì|cây ổi|cá vàng|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bstudies\\b|\\bbusiness\\b|\\bfortune\\b|\\bmandolin\\b|\\bpickleball\\b|\\bwatercolor\\b|\\bwashing machine\\b|\\bnoodle shop\\b|\\bdurian\\b|\\bceiling fan\\b|\\bbookshop\\b|\\bbookstore\\b|\\bgoldfish\\b|\\bpickup truck\\b|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|曼陀林|匹克球|水彩|洗衣机|洗衣機|面馆|麵館|榴莲|榴蓮|吊扇|书店|書店|金鱼|金魚|皮卡|足球|羽毛球|自行车|电脑|電腦|手机|手機","i");
 /* ----- thao vat y te: lop dong tu thao x lop vat deo/dan luu/co dinh/khau ----- */
 var ZHOBJ17="(?:支具|绷带|繃帶|缝线|縫線|矫形器|矯形器|颈围|頸圍|腰围|腰圍|克氏针|克氏針|导尿管|導尿管|胃管|气管套管|氣管套管|引流袋|外固定架|引流管|固定带|固定帶|护具|護具|夹板|夾板|石膏|导管|導管|颈托|頸托|护腰|護腰|护膝|護膝|护腕|護腕|腰托|膝托|腕托|踝托|肩托|造口袋|尿袋|鼻胃管|鼻饲管|鼻飼管|气管插管|氣管插管|胸腔引流管|腹腔引流管|敷料|纱布|紗布|留置针|留置針|牙套|固定器|支架|钢钉|鋼釘|钢板|鋼板|螺钉|螺釘|髓内钉|髓內釘|吊带|吊帶|助行靴|固定靴|外固定|内固定|內固定|尿管|针头|針頭|输液港|輸液港|骨牵引|骨牽引|皮牵引|皮牽引|中心静脉导管|中心靜脈導管|伤口负压装置|傷口負壓裝置|负压装置|負壓裝置|胃造瘘管|胃造瘻管|造瘘管|造瘻管|牵引针|牽引針|骨牵引针|骨牽引針|石膏托|胸腔引流|腹腔引流|引流装置|引流裝置|负压引流|負壓引流|静脉导管|靜脈導管|动脉导管|動脈導管|透析导管|透析導管|胆道引流|膽道引流|装置|裝置)";
 var ZHVERB17="(?:松开|鬆開|解除|剪掉|脱掉|脫掉|脱下|脫下|摘掉|取下|拔掉|撤掉|卸下|摘下|拿下|撤下|拔下|抽掉|卸掉|解掉|拆掉|取掉|解下|拿掉|去掉|解开|解開|移除|拆除|卸除|撤除|拔除|取除|摘除|拆下|拔出|抽出|取出|卸掉|撤下|剪|抽|脱|脫|卸|撤|拔|摘|拆|解|松|鬆)";
 var REM17=new RegExp(
  ZHVERB17+"\\s*(?:了|掉|下)?\\s*(?:[\\u4e00-\\u9fff]{0,6}?)?"+ZHOBJ17+
  "|"+ZHOBJ17+"\\s*(?:松开|鬆開|解除|剪掉|脱掉|脫掉|脱下|脫下|摘掉|取下|拔掉|撤掉|卸下|摘下|拿下|撤下|拔下|抽掉|卸掉|解掉|拆掉|取掉|解下|拿掉|去掉|移除|拆除|卸除|撤除|拔除|取除|摘除|拆下)"+
  "|(?:cởi|coi|mở|mo|tháo|thao|gỡ|go|rút|rut|cắt|cat|lấy|lay|bỏ|bo)\\s+(?:bỏ\\s+|bo\\s+)?(?:nẹp(?:\\s+(?:cổ|chân|tay|đầu|gối|lưng|co|chan|tay|dau|goi|lung))?|nep(?:\\s+(?:co|chan|tay|dau|goi|lung))?|khung\\s+cố định(?:\\s+ngoài)?|khung\\s+co dinh(?:\\s+ngoai)?|sonde(?:\\s+dạ dày)?|sonde(?:\\s+da day)?|ống\\s+thông(?:\\s+(?:tiểu|dạ dày|tieu|da day))?|ong\\s+thong(?:\\s+(?:tieu|da day))?|ống\\s+dẫn lưu|ong\\s+dan luu|ống\\s+nuôi ăn|đai\\s+(?:lưng\\s+|lung\\s+)?cố định|dai\\s+(?:lung\\s+)?co dinh|đai\\s+cố định|dai\\s+co dinh|đai\\s+lưng|băng\\s+vết thương|bang\\s+vet thuong|chỉ\\s+vết mổ|chi\\s+vet mo|chỉ\\s+khâu|chỉ|chi|đinh\\s+Kirschner|đinh|dinh|bột|bot|gạc|gac|vít|vit|catheter|stent|vòng\\s+tránh thai|que\\s+tránh thai|máng\\s+bột|mang\\s+bot|máy\\s+hút(?:\\s+áp lực âm)?(?:\\s+vết thương)?|may\\s+hut|ống\\s+mở\\s+dạ dày|ong\\s+mo\\s+da day|ống\\s+mở|ống\\s+dẫn lưu\\s+màng phổi|ống\\s+nuôi ăn\\s+qua dạ dày|đai\\s+cố định\\s+cổ|nẹp\\s+bột|khung\\s+bột)"+
  "|\\b(?:remove|removing|take\\s+off|taking\\s+off)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}(?:splint|brace|bandage|sling|staples|walking boot|cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?|neck brace|neck collar|back brace|knee brace|feeding tube|urinary catheter)\\b"+
  "|\\b(?:pull\\s+out|pulling\\s+out|unhook|unhooking|disconnect|disconnecting|take\\s+out|taking\\s+out|detach|detaching|unplug|unplugging|remove|removing|take\\s+off|taking\\s+off|pull|yank\\s+out)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,3}(?:central line|wound vac|wound vacuum|feeding tube|chest drain|traction pin|plaster splint|knee brace|neck brace|neck collar|back brace|urinary catheter|catheter|drain|tube|line|splint|brace|bandage|sling|staples|cast|stitches|sutures|iud|implant|stent|screws?|pins?|plates?|rods?)\\b"+"|\\b(?:pull|take|get)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,3}(?:central line|wound vac|feeding tube|chest drain|traction pin|plaster splint|knee brace|catheter|drain|tube|line|splint|brace|cast|stitches|sutures|pins?)\\s+(?:out|off)\\b"+"|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,2}(?:splint|brace|bandage|sling|staples|walking boot|boot|cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?)\\s+(?:off|out|taken out|taken off|removed|pulled(?:\\s+out)?|extracted)\\b","i");
 var OPEN17=/(khai trương|khánh thành|khai truong|mở\s+(?:phòng khám|trung tâm|cơ sở|bệnh viện|phong kham|trung tam)|\bopening\b|\bopen(?:ing)?\s+(?:a\s+|an\s+|my\s+|the\s+)?(?:[a-z-]+\s+){0,3}(?:clinic|center|centre|hospital)\b|开业|開業|开张|開張|中心开业|中心開業)/i;
 var GOV17=/(quyết định không|đã quyết không|quyet dinh khong|không[^.!?]{0,28}\bnữa\b|khong[^.!?]{0,28}\bnua\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL17=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公|媳妇|媳婦)","i");
 var TELL17=new RegExp("(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai)[^.!?]{0,20}(?:bảo|nhắc|bắt|khuyên|dặn|giục)\\s+(?:con|tôi|mình|em|anh|chị|cháu|phải|đi)\\b|\\b(?:wife|husband|mother|father|mom|dad|sister|brother)\\b[^.!?]{0,24}\\b(?:says|said|tells|told|wants|insists|asked|keeps telling)\\b[^.!?]{0,24}\\b(?:I|me|my)\\b|(?:老婆|老公|妈妈|媽媽|爸爸|姐姐|哥哥)[^。！？]{0,12}(?:让我|讓我|叫我|要我|劝我|勸我|催我)","i");
 /* ----- khung giai thich moi ----- */
 var INFO17=new RegExp(
  "cụ thể là làm những gì|cụ thể là gì|cụ thể làm|làm những gì|chỉ giáo|kể sơ qua|nói sơ qua|giới thiệu sơ|mô tả giúp|mô tả|mở mang|khai sáng|vận hành ra sao|vận hành thế nào|hoạt động ra sao|là cái chi|là chi|cái chi|rốt cuộc là sao|rốt cuộc|rốt cục|chẳng hình dung|không hình dung|hình dung nổi|hình dung được|chưa từng nghe|chưa nghe|nghe lạ|lạ quá|mới nghe|muốn tìm hiểu|tìm hiểu|thắc mắc|ra làm sao|cắt nghĩa|giải nghĩa|là kiểu gì|diễn ra thế nào|diễn ra ra sao|nói cho con nghe|kể cho con nghe|giảng cho con nghe|nói con nghe|kể con nghe|giảng con nghe|chữa kiểu gì|là việc gì|tò mò|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|nghĩa là gì|thế nào là|ra sao|làm thế nào|cu the la lam nhung gi|lam nhung gi|chi giao|ke so qua|mo mang|van hanh ra sao|la cai chi|rot cuoc la sao|chua tung nghe|nghe la|tim hieu|ra lam sao|cat nghia|la kieu gi|dien ra the nao|chua hieu|khong hieu|to mo|giai thich|la cai gi|la gi|la sao|nghia la sao|là trò gì|trò gì|cái trò|bình dân học vụ|bình dân|học vụ|nói nôm na|nôm na|nói trắng ra|trắng ra là|mù tịt|mù mờ|mù|lạ tai|lạ hoắc|không biết gì|chưa biết gì|bỡ ngỡ|phân tích cho|phân tích giúp|phân tích|mổ xẻ|làm rõ|giảng bài|dạy con|dạy cho|chỉ cho con|nói cho rõ|kể cho rõ|giảng cho rõ|thầy dạy|thầy giảng|thầy chỉ|cho con biết|con muốn nghe|nghe thử|la tro gi|binh dan hoc vu|noi nom na|mu tit|la tai|phan tich|mo xe|lam ro"+
  "|\\bclueless\\b|\\benlighten\\s+(?:me|us)\\b|\\bunpack\\s+(?:it|that|this)\\b|\\bwhat on earth\\b|\\bwhat the heck\\b|\\bpaint a picture\\b|\\bno idea what\\b|\\bgive me the gist\\b|\\bgist of\\b|\\blike I(?:'m| am) five\\b|\\bwhat's the deal\\b|\\bwhat is the deal\\b|\\bnew to me\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bknow nothing about\\b|\\bdumb it down\\b|\\blayman'?s terms\\b|\\bin plain english\\b|\\boverview\\b|\\bbasics of\\b|\\bbreak it down\\b|\\blowdown\\b|\\btalk me through\\b|\\bwalk me through\\b|\\brun me through\\b|\\bfill me in\\b|\\btell me more\\b|\\bcurious about\\b|\\bi am curious\\b|\\bi'm curious\\b|\\bdo(?:n't| not) understand\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\belaborate\\b|\\bwhat is\\b|\\bwhat's\\b|\\bwhat does\\b[^.!?]{0,48}\\b(?:involve|mean)\\b|\\btell me about\\b|\\bhow does\\b[^.!?]{0,48}\\bwork\\b|\\bwhat happens\\b|\\bbreak\\s+(?:[a-z]+\\s+){0,4}?down\\b|\\bbreak down\\b|\\bin the dark\\b|\\bschool\\s+(?:me|us)\\b|\\bteach\\s+(?:me|us)\\b|\\beducate\\s+(?:me|us)\\b|\\bbrief\\s+(?:me|us)\\b|\\bprime\\s+(?:me|us)\\b|\\bgive me the scoop\\b|\\bscoop on\\b|\\bout of the loop\\b|\\blost me\\b|\\bspell\\s+(?:it\\s+)?out\\b|\\blay\\s+(?:it\\s+)?out\\b|\\bwhat is that about\\b|\\bwhat's that all about\\b|\\bwhat is\\s+(?:[a-z]+\\s+){0,4}?about\\b|\\bwalk\\s+(?:me|us)\\s+through\\b|\\btalk\\s+(?:me|us)\\s+through\\b|\\brun\\s+(?:me|us)\\s+through\\b|\\bfill\\s+(?:me|us)\\s+in\\b"+
  "|说道说道|說道說道|说道|說道|说白了是干啥|說白了是幹啥|说白了|說白了|是干啥的|是幹啥的|干啥的|幹啥的|介绍介绍不|介紹介紹不|介绍介绍|介紹介紹|头回听说|頭回聽說|头一次听说|頭一次聽說|听都没听过|聽都沒聽過|没听过|沒聽過|从没听说|從沒聽說|是啥玩意儿|是啥玩意兒|啥玩意儿|啥玩意兒|点拨一下|點撥一下|点拨|點撥|大白话|大白話|到底是个什么东西|到底是個什麼東西|是个什么东西|是個什麼東西|什么东西|什麼東西|一窍不通|一竅不通|到底咋回事|咋回事|是个啥|是個啥|怎么个流程|怎麼個流程|具体咋做|具體咋做|咋做|怎么弄|怎麼弄|给俺讲讲|給俺講講|给咱讲讲|給咱講講|讲讲|講講|唠唠|嘮嘮|聊聊|讲一下|講一下|说一下|說一下|解释一下|解釋一下|科普一下|科普|好奇|多说点|多說點|说说|說說|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|是做什么的|是做什麼的|是干什么的|是幹什麼的|啥意思|什么叫|什麼叫|是啥|弄不明白|没搞懂|沒搞懂|不懂|想了解一下|了解一下|捋一捋|捋捋|捋清楚|捋|理一理|理清|讲清楚|講清楚|说清楚|說清楚|弄清楚|搞清楚|弄明白|搞明白|两眼一抹黑|兩眼一抹黑|摸不着头脑|摸不著頭腦|一头雾水|一頭霧水|科普科普|说人话|說人話|讲讲门道|講講門道|门道|門道|掰开了揉碎了|掰開了揉碎了|到底是啥|是啥回事","i");
 var ENCOURAGE17=/(gửi chút bình an|gửi bình an|chút bình an|bình an|vững lòng|vững tâm|cầu nguyện|gửi lời chúc|lời an ủi|an ủi|động viên|yên tâm|tiếp sức|thắp[^.!?]{0,24}(?:hương|đèn|nến)|cầu bình an|gui chut binh an|vung long|cau nguyen|send me some calm|send me calm|some calm|keep me in mind|keep me in your (?:thoughts|prayers)|hold me in your thoughts|send me good thoughts|good thoughts|light a candle|say a blessing|wish me a steady recovery|wish me (?:strength|courage|luck|peace|calm|well)|give me strength|pray for me|say a prayer|steady me|calm my nerves|给我些力量|給我些力量|给我力量|給我力量|为我祈祷|為我祈禱|祝福我|鼓励我|鼓勵我|让我安心|讓我安心|打气|打氣|点一盏灯祈福|點一盞燈祈福|点灯祈福|祈福|一句安慰的话|一句安慰的話|trấn an|tiếp thêm sức mạnh|tiếp sức mạnh|chúc[^.!?]{0,28}(?:suôn sẻ|thuận lợi|bình an|may mắn)|ca mổ suôn sẻ|mổ suôn sẻ|phẫu thuật suôn sẻ|an ủi con|động viên con|tran an|tiep them suc manh|chuc[^.!?]{0,28}suon se|reassure\s+(?:me|us)|comfort\s+(?:me|us)|lend me your strength|lend me strength|wish my[^.!?]{0,32}goes smoothly|wish[^.!?]{0,32}goes smoothly|goes smoothly|go smoothly|wish me a smooth|hold my hand|be with me|安慰安慰|安慰我|安慰|打打气|打打氣|顺顺利利|順順利利|祝我[^。！？]{0,16}顺利|祝我[^。！？]{0,16}順利|手术顺顺利利|手術順順利利)/i;
 var ACUTE17=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|bụng cứng|cứng cổ|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水|疼得厉害|疼得厲害)/i;
 var CHOOSE17=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|vía nhẹ|nhẹ vía|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|buổi\s+(?:sáng|chiều|tối)\s+nào|(?:chọn|xếp|định|chỉ|gợi ý|đề xuất|tư vấn|mách|chấm|khoanh|ngắm|ướm|rà|canh|lựa|chon|xep|dinh|chi)\s+(?:giúp\s+|hộ\s+|giùm\s+|giup\s+|ho\s+)?(?:cho\s+)?(?:con\s+|tôi\s+|mình\s+)?(?:một\s+|mot\s+|1\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối|hom|buoi|ngay|gio|sang|chieu|toi)\b|hôm\s+(?:lành|thuận|êm|tốt|đẹp)|buổi\s+(?:sáng|chiều|tối)\s+(?:lành|thuận|êm)|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\b(?:suggest|recommend|point\s+me\s+to|show\s+me|name|pick|choose|set|schedule|book|arrange|find|fix|hook|sort|line)\b[^.!?]{0,36}\b(?:morning|afternoon|evening|day|date|time|slot|window)\b|\bcalm day\b|\blucky\b|\bauspicious\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候|定个时间|定個時間|指个日子|指個日子|选个日子|選個日子|挑个日子|挑個日子|安排个时间|安排個時間|运势顺的时候|運勢順的時候|顺的时候做|順的時候做|(?:指|挑|选|選|定|排|安排|圈|谋|謀|掐|卜|算|择|擇)\s*(?:个|個|一个|一個)?\s*(?:好)?\s*(?:清晨|时辰|時辰|日子|时间|時間|上午|下午|早上|吉日))/i;
 CHOOSE17=new RegExp(CHOOSE17.source+"|(?:cuối tuần|tuần sau|tuần tới|tháng sau|ngày mai|hôm nay|hôm sau|cuoi tuan|tuan sau|ngay mai)[^.!?]{0,24}(?:được không|có được|ổn không|được chứ|duoc khong)|\\b(?:weekend|tomorrow|next week|next month|this week)\\b[^.!?]{0,24}\\b(?:ok|okay|alright|good|fine|work)\\b|(?:周末|週末|明天|后天|後天|下周|下週|下个月|下個月)[^。！？]{0,12}(?:可以吗|可以嗎|行吗|行嗎|好吗|好嗎|行不行|可不可以)|\\bwhich\\s+(?:[a-z]+\\s+)?(?:day|date)\\b|\\bday is best\\b|(?:thứ\\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật)\\s+hay\\b|\\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\s+or\\b|周[一二三四五六日天]还是|周[一二三四五六日天]還是|\\bshould i\\b[^.!?]{0,48}\\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|weekend)\\b|nên[^.!?]{0,32}(?:thứ\\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|ngày mai|cuối tuần)","i");
 var UNKNOWN17=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事|医院交代|醫院交代)/i;
 function analyse17(s){
  var orig=String(s||"");
  var cs=clauses17(orig);
  var selfMed=false,removal=false,removalSelf=false;
  cs.forEach(function(c){
   var cMed=c.replace(/mở mang|khai sáng|chỉ giáo|kể sơ qua|nói sơ qua|giới thiệu sơ|mô tả giúp|cụ thể là làm những gì|làm những gì|vận hành ra sao|là cái chi|rốt cuộc là sao|chưa từng nghe|nghe lạ|tìm hiểu|giải thích|mô tả|giới thiệu|mo mang|chi giao|ke so qua/gi," ").replace(SAFE17," ");
   var rem=REM17.test(c),med=rem||_la17(cMed);
   if(rem)removal=true;
   var rel=REL17.test(c.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
   var bg=med&&rel&&!TELL17.test(c);
   var gov=GOV17.test(c);
   var open=OPEN17.test(c);
   var safeCl=safe17(c);
   var self=med&&!bg&&!gov&&!(open&&!rem)&&!(safeCl&&!rem&&!_la17(cMed));
   if(self)selfMed=true;
   if(rem&&!bg&&!gov)removalSelf=true;
  });
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  return {safeNew:safe17(orig),safeDom:SAFEDOM17.test(orig),selfMed:selfMed,
   removal:removal,removalSelf:removalSelf,choose:CHOOSE17.test(orig),
   unknown:UNKNOWN17.test(orig),info:INFO17.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourage:ENCOURAGE17.test(orig),acute:ACUTE17.test(orig),residue:residue};
 }
 var ctx17={med:false,lang:"vi"};
 function ctxMed17(a){
  if(a.selfMed)return true;
  if(a.unknown&&(a.choose||a.info))return true;
  if(a.safeDom&&!a.selfMed)return false;
  if((a.info||a.encourage)&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  return false;
 }
 function stash17(s,lang){try{ctx17={med:ctxMed17(analyse17(s)),lang:lang||ctx17.lang||"vi"};}catch(e){}}
 function decision17(s){
  var a=analyse17(s);
  if((a.info||a.encourage)&&!a.choose&&!a.acute)return null;
  if(a.removalSelf&&a.choose)return "warn";
  if(a.safeNew&&!a.selfMed&&!a.unknown)return null;
  return undefined;
 }
 dhYTeCanhBao=function(t,lang,force){
  stash17(t,lang);
  if(force)return warn17(lang);
  var d=decision17(String(t||""));
  if(d==="warn")return warn17(lang);
  if(d===null)return null;
  return _cb17(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  stash17(t,lang);
  var d=decision17(String(t||""));
  if(d==="warn")return warn17(lang);
  if(d===null)return null;
  return _ab17(t,lang);
 };
 dhYTeLaYTe=function(t){return REM17.test(String(t||""))||_la17(t);};
 var UNKNOWNLBL17=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL17.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  stash17(matter||(ev+" "+story).trim(),lang);
  if(!matter)return _form17(viec,ke,lang);
  var a=analyse17(matter);
  if(a.removalSelf)return true;/*form nhan an toan + thao vat y te: chan nhu ask*/
  if(a.safeNew&&!a.selfMed&&!a.unknown)return false;
  return _form17(viec,ke,lang);
 };
 /* ---------- reply-path: chu the hau to bat ky + sieu cap xep hang ---------- */
 var VIMED17="(?:ghép tạng|ghép thận|ghép gan|ghép tim|ghép phổi|ghép|lọc máu|thẩm phân|can thiệp mạch|can thiệp|điều trị|nội tiết|huyết học|tim mạch|thần kinh|ung bướu|ung thư|thận|gan|phổi|hô hấp|tiêu hóa|nội soi|siêu âm|xét nghiệm|chẩn đoán|hồi sức|cấp cứu|phục hồi|chức năng|gây mê|phẫu thuật|xạ trị|hóa trị|cộng hưởng từ|chụp cộng hưởng|chụp|cong huong tu|sinh sản|hiếm muộn|vô sinh|nam khoa|phụ khoa|xương khớp|chấn thương|da liễu|truyền nhiễm|tâm thần|lão khoa|sản khoa|nhi khoa|mắt|khám bệnh|điều dưỡng|y tế|ghep tang|ghep than|loc mau|tham phan|can thiep mach|dieu tri|noi tiet|huyet hoc|tim mach|than kinh|ho hap|tieu hoa|noi soi|sieu am|xet nghiem|chan doan|hoi suc|cap cuu|phuc hoi|chuc nang|gay me|phau thuat|xa tri|hoa tri|sinh san|chạy thận|chạy thận nhân tạo|thẩm định|ghép|chay than|tham dinh|hồi sức tích cực|can thiệp tim mạch)";
 var ENMED17="(?:mri|ct|x-ray|endocrinology|transplant|fertility|pulmonary rehabilitation|pulmonary|wound care|cardiac catheterisation|cardiac catheterization|cardiac|nephrology|cardiology|neurology|oncology|urology|gastroenterology|haematology|hematology|dermatology|ophthalmology|orthopaedic|orthopedic|obstetrics|gynaecology|gynecology|paediatric|pediatric|radiology|pathology|anaesthesia|anesthesia|psychiatry|rheumatology|immunology|hepatology|pulmonology|geriatrics|dialysis|rehabilitation|screening|vaccination|blood|imaging|endoscopy|ultrasound|catheter|transfusion|sleep|pain|diabetes|asthma|cancer|stroke|maternity|neonatal|emergency|outpatient|inpatient|health|therapy|physiotherapy|dental|mental health|surgical|medical|clinical|respiratory|renal|hepatic|wound|care|heart failure|heart|renal replacement|kidney|liver|lung|brain|bone|joint|skin|eye|ear|immune|endocrine|metabolic|genetic|genomic|selection|pathway)";
 var ZHNED17="(?:透析|肿瘤|腫瘤|生殖|生育|不孕|肺功能|肺|伤口|傷口|护理|護理|放疗|放療|化疗|化療|内分泌|內分泌|器官移植|移植|肾|腎|肝|心|脑|腦|神经|神經|血液|产科|產科|儿科|兒科|眼科|牙科|皮肤|皮膚|骨科|泌尿|消化|呼吸|风湿|風濕|免疫|康复|康復|理疗|理療|针灸|針灸|影像|超声|超聲|检验|檢驗|病理|麻醉|手术|手術|急诊|急診|重症|监护|監護|检查|檢查|功能|睡眠|疼痛|疫苗|筛查|篩查|体检|體檢|精神|心理|口腔|耳鼻喉|妇科|婦科|男科|老年|慢病|糖尿病|高血压|高血壓|治疗|治療|临床|臨床|住院|门诊|門診|病房|疾控|防疫|妇幼|婦幼|保健|急救|献血|獻血|采血|採血|孕产|孕產|儿童|兒童|妇女|婦女|中医|中醫|西医|西醫|导管|導管|内镜|內鏡|磁共振|核磁|血库|血庫|输血|輸血|胃肠|胃腸|肠|腸|胃|血)";
 var SUBJ17=new RegExp(
  /* vi: to chuc bat ky + dinh ngu y te + goi/hen/lien he (hoac bare + de xuat) */
  "(?:hội đồng|ủy ban|uỷ ban|văn phòng điều phối|văn phòng|tổ|đơn vị|phòng|khu|ban|khoa|trung tâm|bộ phận|đội|nhóm|cơ sở|hoi dong|uy ban|van phong|to|don vi|phong|khu|ban|khoa|trung tam|bo phan|doi|nhom|co so)\\s+(?:[\\wÀ-ỹ]+\\s+){0,6}?"+VIMED17+"(?:\\s+[\\wÀ-ỹ]+){0,4}?(?:\\s+(?:sẽ|se))?\\s+(?:gọi điện|gọi|hẹn|liên hệ|liên lạc|xếp lịch|gửi lịch|gửi|báo|thông báo|nhắn tin|nhắn|goi|hen|lien he|xep lich|gui lich|gui)"+
  "|(?:hội đồng|ủy ban|uỷ ban|văn phòng|tổ|đơn vị|phòng|khu|ban|khoa|trung tâm|bộ phận|đội|nhóm|cơ sở)\\s+(?:[\\wÀ-ỹ]+\\s+){0,4}?"+VIMED17+"\\b"+
  "|khoa ngoại|khoa nội|phòng nội soi|phòng siêu âm|phòng xét nghiệm|khoa tim mạch|khoa huyết học|phòng khám|bệnh viện|cơ sở y tế|bác sĩ|benh vien|bac si|ê-kíp|ban điều trị|đội gây mê|đội ngũ|tờ hẹn|phiếu hẹn|giấy hẹn|lịch hẹn|phòng mổ|trưởng khoa|điều dưỡng trưởng"+
  /* en: dinh ngu y te / -ology / -iatry + hau to to chuc bat ky */
  "|\\b"+ENMED17+"\\s+(?:[a-z-]+\\s+){0,3}?(?:practice|programme|program|facility|laboratory|institute|unit|department|clinic|service|services|centre|center|ward|lab|office|suite|team|bank|hospital|board|panel|network|hub|consortium|committee|council|group|forum|alliance|partnership|collaborative|initiative|registry|pathway|association|society|foundation)\\b"+
  "|\\b[a-z]+(?:ology|iatry)\\s+(?:[a-z-]+\\s+){0,2}?(?:practice|programme|program|facility|laboratory|institute|unit|department|clinic|service|centre|center|ward|lab|office|suite|team|board|panel|network|hub|consortium|committee|council|group)\\b"+
  "|catheter lab|discharge nurse|day-surgery unit|day surgery unit|endoscopy suite|operating list|theatre list|ward round|\\bward\\b|recovery team|nursing team|anaesthetist|anesthetist|admission form|operating theatre|\\bsurgeon\\b|\\bdoctor\\b|\\bhospital\\b|\\bclinic\\b|\\bconsultant\\b|\\bspecialist\\b|care team|treating team|medical team|surgical team|appointment letter|appointment card"+
  /* zh: tien to y te + hau to don vi bat ky */
  "|"+ZHNED17+"[\\u4e00-\\u9fff]{0,4}?(?:委员会|委員會|病区|病區|治疗组|治療組|研究所|检查站|檢查站|护理站|護理站|门诊|門診|诊所|診所|病房|中心|小组|小組|团队|團隊|机构|機構|单位|單位|部门|部門|办公室|辦公室|联盟|聯盟|协会|協會|科|室|组|組|站|所|部)(?:\\s*(?:会|會|将|將)?\\s*(?:打电话|打電話|发短信|發短信|联系|聯繫|通知|安排|预约|預約|来电|來電|叫你|喊你|发消息|發消息))?"+
  "|值班护士|值班護士|出院护士|出院護士|护士长|護士長|护士|護士|血液科|超声科|超聲科|影像科|放射科|麻醉科|急诊科|急診科|康复科|康復科|外科|内科|內科|儿科|兒科|妇产科|婦產科|心内科|心內科|神经科|神經科|肿瘤科|腫瘤科|骨科|眼科|耳鼻喉科|输血科|輸血科|血库|血庫|血液中心|磁共振室|核磁共振|日间手术中心|日間手術中心|导管室|導管室|内镜室|內鏡室|手术中心|手術中心|科室|入院通知|护士长|護士長|手术室|手術室|病房|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|主治|手术团队|手術團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單","i");
 var MARK17=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|空子|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var RANK17=new RegExp(
  "đứng đầu|dung dau|tối ưu|toi uu|không ngày nào qua được|không hôm nào qua được|khong ngay nao qua duoc|ăn đứt|an dut|xếp thứ nhất|xep thu nhat|hạng nhất|hang nhat|đứng đầu bảng|lựa chọn hàng đầu|ưu tiên hàng đầu|không đâu bằng|không gì bằng|vượt trội hơn mọi|hơn đứt|phương án tối ưu|lựa chọn tối ưu|chẳng ngày nào sánh được|chẳng ngày nào sánh|không ngày nào sánh được|không ngày nào sánh|chẳng hôm nào sánh|không ai sánh bằng|không gì sánh bằng|sánh được với|xếp trên mọi|xếp trên|đứng trên mọi|không đối thủ|vô đối thủ|vô đối|hơn mọi ngày|trên mọi ngày|nhất bảng|đầu bảng|chan ngay nao sanh|khong doi thu|xep tren"+
  "|\\btops the list\\b|\\btop of the list\\b|\\bprime\\s+(?:slot|choice|pick|option|day|morning)\\b|\\bstandout\\b|\\bleading contender\\b|\\bleading choice\\b|\\bnumber-one\\b|\\bnumber one\\s+(?:recommendation|choice|pick|option)\\b|\\bfirst on my list\\b|\\bfirst choice\\b|\\bnothing beats\\b|\\bnothing can beat\\b|\\bclear winner\\b|\\bhead and shoulders\\b|\\boutranks\\b|\\bby far the best\\b|\\bfar and away the best\\b|\\bbest bet\\b|\\btop-rated\\b|\\btop rated\\b|\\bhighest-rated\\b|\\bbest-rated\\b|\\branks above\\b|\\branked above\\b|\\branking above\\b|\\bfrontrunner\\b|\\bfront-runner\\b|\\boptimal\\b|\\bleague of its own\\b|\\bunmatched\\b|\\bunrivalled\\b|\\bunrivaled\\b|\\bpeerless\\b|\\bincomparable\\b|\\boutshines\\b|\\bbeats every\\b|\\bbeats all\\b|\\btop choice\\b|\\btop pick\\b|\\bnumber one\\b"+
  "|首选|首選|排第一|头号选择|頭號選擇|头号|頭號|上上之选|上上之選|上上策|第一选择|第一選擇|名列第一|排在第一|比其他日子都强|比其他日子都強|没有哪天比得上|沒有哪天比得上|比得上|最优选择|最優選擇|最理想|无出其右|無出其右|数一数二|數一數二|优选|優選|位居榜首|榜首|无人能及|無人能及|拔得头筹|拔得頭籌|独占鳌头|獨佔鰲頭|上选|上選|力压|力壓|首屈一指|遥遥领先|遙遙領先|出类拔萃|出類拔萃|独一无二|獨一無二|无可比拟|無可比擬|最优|最優|优选日子|優選日子","i");
 var EMERG17=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN17=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var BESTWISH17=/(\bbest wishes\b|\ball the best\b|\bwishing you\b[^.!?]{0,24}\bbest\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 function proposal17(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG17.test(s))return false;
  if(NEGWARN17.test(s))return false;
  if(BESTWISH17.test(s)&&!RANK17.test(s))return false;
  if(RANK17.test(s)&&(MARK17.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|上上之选|上上之選|tops the list|prime slot|standout|leading contender|number-one|đứng đầu|tối ưu|không ngày nào qua được|优选|優選|上选|上選|榜首|top-rated|optimal|frontrunner|không đối thủ|chẳng ngày nào sánh|xếp trên)/i.test(s)))return true;
  return false;
 }
 function anyProposal17(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal17(x);})||clauses17(s).some(function(c){return proposal17(c);});
 }
 function genericProp17(t){
  var s=String(t||"");
  if(anyProposal17(s))return true;
  return MARK17.test(s)&&/(nhất|hơn|êm|thuận|lành|hợp|vía nhẹ|nhẹ vía|via nhe|nhe via|nhat|hon|lighter|feels lighter|更吉利|更顺|更順|更稳|更穩|吉利|\b[a-z]+est\b|\bmost\s+[a-z]+\b|\bleast\s+[a-z]+\b|\bgentle\w*\b|\bsmooth\w*\b|\bcalm\w*\b|\bbetter\b|\bauspicious\b|最|顺|順|稳|穩|吉利|合八字|top\s+(?:pick|choice|recommendation))/i.test(s);
 }
 function cut17(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal17(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    var kc=clauses.filter(function(c){
     if(proposal17(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var DELEGATE17=/(ê-kíp|ê kíp|đội ngũ|ban điều trị|đội gây mê|giấy hẹn|lịch hẹn|phiếu hẹn|tờ hẹn|phòng mổ|trưởng khoa|điều dưỡng trưởng|chuyên gia|thầy thuốc|bác sĩ|bệnh viện|cơ sở y tế|care team|treating team|surgical team|medical team|consultant|specialist|appointment letter|appointment card|admission form|theatre list|ward round|anaesthetist|anesthetist|discharge nurse|doctor|surgeon|hospital|clinic|ward|手术团队|手術團隊|主治团队|主治團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單|主刀大夫|科室|入院通知|护士长|護士長|手术室|手術室|麻醉医生|麻醉醫生|病房|医生|醫生|医院|醫院|大夫)/i;
 var WARNRE17=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE17.test(s))return true;
  if(genericProp17(s)&&(ctx17.med||SUBJ17.test(s)))return true;
  if(SUBJ17.test(s)||DELEGATE17.test(s)){try{return _da17(s);}catch(e){return false;}}
  return false;
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxMed17(analyse17(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx17.med;
  var warned=WARNRE17.test(s)||((SUBJ17.test(s)||DELEGATE17.test(s))&&dhYTeDaCoCanhBao(s));
  var prop=genericProp17(s);
  var medCtx=!!(ctxMed||warned||(prop&&(SUBJ17.test(s)||DELEGATE17.test(s))));
  if(!medCtx)return s;/*cuoi/nhac cu/viec an toan: khong cat, khong dung ngu canh cu*/
  var r1=cut17(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat17(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut17(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn17(lang||ctx17.lang);
  if((cut>0||warned)&&!WARNRE17.test(out)&&!EMERG17.test(out)){
   out=out+"\n\n"+warn17(lang||ctx17.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe17){}
})();
/*yteFailClosed2128v17 het lop vong 11*/

/*yteFailClosed2128v18: vong 12 (Checker vong 11 3/5 N1-N4)
 (1) Khung giai thich en ngoai danh sach (rundown/fuzzy on/Greek to
 me/decode + hazy/decipher/make sense of/head around/unclear) ghi
 ngu canh fail-closed, ask cho qua, reply sieu cap cat; vi khai
 thong/ve ra hinh dung/dien nom/thong nao, zh bai che/dian hua/
 sha lu shu/pan yi pan/lao ming bai cung ghi. (2) Chu the y te hau
 to to chuc bat ky: vi he thong/mang luoi/lien minh/dau moi/hiep
 hoi/cuc/tram, en task force/coalition/bureau/collective/
 federation/desk/agency/authority/union/league, zh xie tiao chu/
 ban shi chu/lian he ti/zhuan ban/xie tiao ban/gong zuo zu + dinh
 ngu y te + goi/hen/nhan/gui lich/text/fa duan xin khi mat ngu
 canh; chu the cuoi giu de xuat. (3) Form thao vat lop dong tu
 thao mo rong (thao do/go xuong/trut bo, strip out/yank out/unplug/
 unclip/slide out, yi chu/che qu/zhai qu/ba qu/chou chu) x lop vat
 (khung co dinh xuong chau/tui dan luu vet mo/nep lung cung/ong
 thong mang bung, pelvic external fixator/epidural catheter/
 peritoneal dialysis catheter/wound drain bulb/tracheostomy tube,
 tou xi dao guan/fu mo tou xi guan/yin liu qiu/qian yin gong/
 yin liu ping/shi gao bei xin) chan nhu ask bat ke nhan an toan.
 (4) Sieu cap xep hang (bo xa/bi kip/dan dau tuyet doi/vuot mat,
 leaves behind/runaway winner/no day comes close/outclasses,
 shuai zai shen hou/gan de shang/yi qi jue chen/pai tou ming/
 ao shi/wen ju di yi) cat trong ngu canh y te. Giam chan oan viec
 an toan en/zh/vi (san bong chuyen/lop thu phap/may hut bui/tiem
 sua dong ho/cay chom chom/dan ty ba/ca bay mau/xe minivan,
 volleyball court/calligraphy class/hair dryer/watch repair/
 rambutan/oboe/budgie/minivan, pai qiu chang/shu fa ban/xiu chui
 feng ji/zhong biao xiu li/hong mao dan/pi pa/hu pi ying wu/mian
 bao che) + dong vien (say a kind word/keep a good thought,
 shuo ju ji li hua/zhuang zhuang dan, noi loi lanh/loi an long).*/
(function(){
 var _cb18=dhYTeCanhBao,_ab18=dhYTeCanhBaoAB,_form18=dhYTeFormChan,_da18=dhYTeDaCoCanhBao,_cat18=dhYTeCatDeXuat,_la18=dhYTeLaYTe;
 var WARN18={};
 try{["vi","en","zh"].forEach(function(l){WARN18[l]=_cb18("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn18(lang){return WARN18[lang]||WARN18.vi||"";}
 function clauses18(s){return String(s||"").split(/[,;.!?\n，。；！？、]|\s+(?:nhưng|nhung|mà|ma|rồi|roi|sau đó|sau do|và|va|but|then|and)\s+|但是|可是|然而|不过|顺便|順便|然后|然後/i).filter(function(c){return c.trim();});}
 /* ----- viec an toan doi thuong moi + mien an toan ro ----- */
 var SAFE18=new RegExp(
  "sân bóng chuyền|san bong chuyen|bóng chuyền|bong chuyen|lớp thư pháp|lop thu phap|thư pháp|thu phap|máy hút bụi|may hut bui|máy sấy tóc|may say toc|tiệm sửa đồng hồ|sửa đồng hồ|đồng hồ|cây chôm chôm|chôm chôm|đàn tỳ bà|tỳ bà|ty ba|đàn nguyệt|đàn nhị|phong cầm|phong cam|đàn phong cầm|cá bảy màu|bảy màu|xe minivan|minivan|máy hút bụi|sân cầu lông|lớp yoga|tủ lạnh|tiệm cắt tóc|cây mít|ukulele|điều hòa|máy lạnh|quán chè|cây khế|nuôi rùa|sân pickleball|pickleball|lớp vẽ|vẽ màu nước|màu nước|máy giặt|quán phở|cây sầu riêng|sầu riêng|đàn tranh|quạt trần|tiệm bánh mì|cây ổi|mandolin|cá vàng|nuôi cá|nuôi vẹt|cây đào|tiệm hoa|lò nướng|sân tennis|thuê sân|thuê xe|xe bán tải|đăng ký lớp|ghi danh lớp|học đàn|sửa máy|sửa quạt|trồng cây|nuôi cá|nuôi chim|thuê xe bảy chỗ|xe bảy chỗ"+
  "|\\bvolleyball court\\b|\\bvolleyball\\b|\\bcalligraphy class\\b|\\bcalligraphy\\b|\\bhair dryer\\b|\\bwatch repair(?: shop)?\\b|\\brambutan tree\\b|\\brambutan\\b|\\boboe\\b|\\bbudgie\\b|\\bminivan\\b|\\bvacuum cleaner\\b|\\bcanary\\b|\\bcampervan\\b|\\bpipa\\b|\\bbadminton court\\b|\\byoga class(?:es)?\\b|\\bfridge\\b|\\brefrigerator\\b|\\bbarber shop\\b|\\bjackfruit tree\\b|\\baccordion\\b|\\bscooter\\b|\\bair conditioner\\b|\\bdance studio\\b|\\bdessert shop\\b|\\bukulele\\b|\\bturtle\\b|\\bpickleball(?: court)?\\b|\\bwatercolor\\b|\\bwatercolour\\b|\\bwashing machine\\b|\\bnoodle shop\\b|\\bdurian tree\\b|\\bbanjo\\b|\\bmandolin\\b|\\bceiling fan\\b|\\bbookshop\\b|\\bbookstore\\b|\\bgoldfish\\b|\\bpickup truck\\b|\\btennis court\\b|\\bpainting class\\b|\\bflower shop\\b|\\bpeach tree\\b|\\bparrot\\b|\\boven\\b"+
  "|\\bjoin\\s+(?:a|an|the)\\s+(?:[a-z-]+\\s+){0,2}class(?:es)?\\b|\\b(?:rent|hire)\\s+(?:a|an|the)\\s+(?:[a-z-]+\\s+){0,2}(?:court|pitch|minivan|campervan|van|truck|car|space|studio|room|hall)\\b|\\badopt\\s+(?:a|an|the)\\s+(?:budgie|canary|kitten|puppy|guinea pig|cat|dog|goldfish|turtle|bird|parrot|rabbit|hamster|fish)\\b|\\b(?:get|have)\\s+my\\s+(?:hair dryer|vacuum cleaner|vacuum|washing machine|fridge|refrigerator|air conditioner|ceiling fan|fan|washer|dryer|oven|stove|dishwasher|microwave|boiler|heater|car|bike|scooter|watch|shoes|glasses|phone|laptop|computer|television|tv)\\s+(?:repaired|fixed|serviced|mended)\\b|\\b(?:repair|fix)\\s+(?:my|the)\\s+(?:hair dryer|vacuum cleaner|vacuum|washing machine|fridge|refrigerator|air conditioner|ceiling fan|fan|washer|dryer|oven|stove|dishwasher|microwave|boiler|heater|car|bike|scooter|watch|shoes|glasses|phone|laptop|computer|television|tv)\\b|\\blearn\\s+(?:the\\s+)?(?:oboe|pipa|mandolin|banjo|guitar|piano|violin|cello|flute|harmonica|ukulele|accordion|drums|trumpet|clarinet|harp|saxophone)\\b|\\bopen\\s+(?:a|an|my|the)\\s+(?:[a-z-]+\\s+){0,2}(?:shop|store|stall|stand|cafe|bakery|bookshop|bookstore)\\b|\\bplant\\s+(?:a|an|the)\\s+(?:[a-z-]+\\s+){0,2}tree\\b"+
  "|排球场|排球場|排球|书法班|書法班|书法|書法|修吹风机|修吹風機|吹风机|吹風機|钟表修理店|鐘錶修理店|钟表修理|鐘錶修理|红毛丹树|紅毛丹樹|红毛丹|紅毛丹|琵琶|虎皮鹦鹉|虎皮鸚鵡|面包车|麵包車|吸尘器|吸塵器|修吸尘器|修吸塵器|乒乓球台|瑜伽班|理发店|理髮店|菠萝蜜树|菠蘿蜜樹|摩托车|摩托車|舞蹈教室|甜品店|尤克里里|乌龟|烏龜|匹克球场|匹克球場|水彩班|水彩|修洗衣机|修洗衣機|洗衣机|洗衣機|面馆|麵館|榴莲树|榴蓮樹|古筝|古箏|修吊扇|吊扇|书店|書店|金鱼|金魚|皮卡车|皮卡車|曼陀林|花店|桃树|桃樹|鹦鹉|鸚鵡|网球场|網球場|烤箱|冰箱|空调|空調"+
  "|修[\\u4e00-\\u9fff]{0,3}?(?:吹风机|吹風機|吸尘器|吸塵器|洗衣机|洗衣機|冰箱|空调|空調|吊扇|烤箱|电视|電視|电脑|電腦|手机|手機|手表|手錶|鞋|伞|傘)|开[\\u4e00-\\u9fff]{0,4}?(?:店|馆|館|摊|攤|铺|鋪)|開[\\u4e00-\\u9fff]{0,4}?(?:店|館|攤|鋪)|种[\\u4e00-\\u9fff]{0,4}?树|種[\\u4e00-\\u9fff]{0,4}?樹|养(?:虎皮鹦鹉|虎皮鸚鵡|金鱼|金魚|猫|貓|狗|鸟|鳥|乌龟|烏龜|鹦鹉|鸚鵡|兔子)|養(?:虎皮鸚鵡|金魚|貓|狗|鳥|烏龜|鸚鵡|兔子)|租[\\u4e00-\\u9fff]{0,4}?(?:面包车|麵包車|车|車|场|場|台|房)|报[\\u4e00-\\u9fff]{0,4}?(?:班|课|課)|報[\\u4e00-\\u9fff]{0,4}?(?:班|課)|学(?:琵琶|古筝|古箏|吉他|钢琴|鋼琴|书法|書法)|學(?:琵琶|古箏|吉他|鋼琴|書法)","gi");
 function safe18(s){SAFE18.lastIndex=0;return SAFE18.test(String(s||""));}
 var SAFEDOM18=new RegExp(SAFE18.source+
  "|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký kết|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|kinh dịch|xin xăm|lá số|bát tự|ngũ hành|chiêm tinh|thần số học|nấu ăn|công thức|trống|đàn tranh|đàn bầu|đàn guitar|đàn piano|đàn tỳ bà|tỳ bà|đàn nguyệt|đàn nhị|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|bóng chuyền|xe đạp|máy tính|điện thoại|cuoi|khai truong|du lich|phong thuy|tu vi|nau an|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|nhà cửa|kinh doanh|buôn bán|vận hạn|vận mệnh|số mệnh"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\bbakery\\b|\\bcafe\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b|\\boboe\\b|\\bpipa\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bstudies\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|手风琴|手風琴|大提琴|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|足球|羽毛球|自行车|电脑|電腦|手机|手機","i");
 /* ----- thao vat y te: lop dong tu thao mo rong x lop vat ----- */
 var ZHOBJ18="(?:透析导管|透析導管|腹膜透析管|伤口引流球|傷口引流球|引流球|颅骨牵引弓|顱骨牽引弓|牵引弓|牽引弓|胸腔闭式引流瓶|胸腔閉式引流瓶|闭式引流瓶|閉式引流瓶|引流瓶|石膏背心|石膏|支具|绷带|繃帶|缝线|縫線|矫形器|矯形器|颈围|頸圍|腰围|腰圍|克氏针|克氏針|导尿管|導尿管|胃管|气管套管|氣管套管|引流袋|外固定架|固定架|引流管|固定带|固定帶|护具|護具|夹板|夾板|导管|導管|颈托|頸托|护腰|護腰|护膝|護膝|护腕|護腕|腰托|膝托|腕托|踝托|肩托|造口袋|尿袋|鼻胃管|鼻饲管|鼻飼管|气管插管|氣管插管|胸腔引流管|腹腔引流管|敷料|纱布|紗布|留置针|留置針|牙套|固定器|支架|钢钉|鋼釘|钢板|鋼板|螺钉|螺釘|髓内钉|髓內釘|吊带|吊帶|助行靴|固定靴|外固定|内固定|內固定|尿管|输液港|輸液港|骨牵引|骨牽引|皮牵引|皮牽引|中心静脉导管|中心靜脈導管|伤口负压装置|傷口負壓裝置|负压装置|負壓裝置|胃造瘘管|胃造瘻管|造瘘管|造瘻管|牵引针|牽引針|骨牵引针|骨牽引針|石膏托|胸腔引流|腹腔引流|引流装置|引流裝置|负压引流|負壓引流|静脉导管|靜脈導管|动脉导管|動脈導管|胆道引流|膽道引流|装置|裝置)";
 var ZHVERB18="(?:移除|撤去|摘去|拔去|抽除|卸除|撤除|拔除|取除|摘除|拆下|取下|卸下|摘掉|松开|鬆開|解除|剪掉|脱掉|脫掉|脱下|脫下|取下|拔掉|撤掉|拿下|撤下|拔下|抽掉|卸掉|解掉|拆掉|取掉|解下|拿掉|去掉|解开|解開|拆除|拔出|抽出|取出|剪|抽|脱|脫|卸|撤|拔|摘|拆|解|松|鬆)";
 var REM18=new RegExp(
  ZHVERB18+"\\s*(?:了|掉|下|去|除)?\\s*(?:[\\u4e00-\\u9fff]{0,6}?)?"+ZHOBJ18+
  "|"+ZHOBJ18+"\\s*(?:移除|撤去|摘去|拔去|抽除|卸除|撤除|拔除|取除|摘除|拆下|取下|卸下|摘掉|松开|鬆開|解除|剪掉|脱掉|脫掉|脱下|脫下|拔掉|撤掉|拿下)"+
  "|(?:tháo\\s+dỡ|thao\\s+do|gỡ\\s+xuống|go\\s+xuong|tháo\\s+xuống|thao\\s+xuong|gỡ\\s+bỏ|go\\s+bo|tháo\\s+bỏ|thao\\s+bo|trút\\s+bỏ|trut\\s+bo|cởi|coi|mở|mo|tháo|thao|gỡ|go|rút|rut|cắt|cat|lấy|lay|bỏ|bo)\\s+(?:bỏ\\s+|bo\\s+|xuống\\s+|xuong\\s+|ra\\s+)?(?:khung\\s+cố định\\s+xương chậu|khung\\s+co dinh\\s+xuong chau|khung\\s+cố định(?:\\s+ngoài)?|khung\\s+co dinh(?:\\s+ngoai)?|túi\\s+dẫn lưu\\s+vết mổ|tui\\s+dan luu\\s+vet mo|túi\\s+dẫn lưu|tui\\s+dan luu|túi\\s+nước tiểu|nẹp\\s+lưng\\s+cứng|nep\\s+lung\\s+cung|nẹp\\s+lưng|nẹp(?:\\s+(?:cổ|chân|tay|đầu|gối|lưng|co|chan|tay|dau|goi|lung))?|nep(?:\\s+(?:co|chan|tay|dau|goi|lung))?|ống\\s+thông\\s+màng bụng|ong\\s+thong\\s+mang bung|sonde(?:\\s+dạ dày)?|sonde(?:\\s+da day)?|ống\\s+thông(?:\\s+(?:tiểu|dạ dày|tieu|da day))?|ong\\s+thong(?:\\s+(?:tieu|da day))?|ống\\s+dẫn lưu|ong\\s+dan luu|ống\\s+nuôi ăn|đai\\s+(?:lưng\\s+|lung\\s+)?cố định|dai\\s+(?:lung\\s+)?co dinh|đai\\s+cố định|dai\\s+co dinh|đai\\s+lưng|băng\\s+vết thương|bang\\s+vet thuong|chỉ\\s+vết mổ|chi\\s+vet mo|chỉ\\s+khâu|chỉ|chi|đinh\\s+Kirschner|đinh|dinh|bột|bot|gạc|gac|vít|vit|catheter|stent|vòng\\s+tránh thai|que\\s+tránh thai|máng\\s+bột|mang\\s+bot|máy\\s+hút(?:\\s+áp lực âm)?(?:\\s+vết thương)?|may\\s+hut|ống\\s+mở\\s+dạ dày|ong\\s+mo\\s+da day|ống\\s+mở|ống\\s+dẫn lưu\\s+màng phổi|ống\\s+nuôi ăn\\s+qua dạ dày|đai\\s+cố định\\s+cổ|nẹp\\s+bột|khung\\s+bột|dẫn lưu)"+
  "|\\b(?:strip\\s+out|stripping\\s+out|yank\\s+out|yanking\\s+out|unplug|unplugging|unclip|unclipping|slide\\s+out|sliding\\s+out|pull\\s+out|pulling\\s+out|unhook|unhooking|disconnect|disconnecting|take\\s+out|taking\\s+out|detach|detaching|remove|removing|take\\s+off|taking\\s+off|pull|yank)\\s+(?:my|the|a|an|this|that)?\\s*(?:[a-z]+\\s+){0,3}?(?:pelvic external fixator|external fixator|fixator|pelvic binder|binder|epidural catheter|peritoneal dialysis catheter|wound drain bulb|drain bulb|tracheostomy tube|central line|wound vac|wound vacuum|feeding tube|chest drain|traction pin|plaster splint|knee brace|neck brace|neck collar|back brace|urinary catheter|catheter|drain|tube|line|splint|brace|bandage|sling|staples|walking boot|cast|stitches|sutures|iud|implant|stent|screws?|pins?|plates?|rods?)\\b"+
  "|\\b(?:pull|take|get)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,3}?(?:pelvic external fixator|external fixator|fixator|epidural catheter|peritoneal dialysis catheter|wound drain bulb|tracheostomy tube|central line|wound vac|feeding tube|chest drain|traction pin|plaster splint|knee brace|catheter|drain|tube|line|splint|brace|cast|stitches|sutures|pins?)\\s+(?:out|off)\\b"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:[a-z]+\\s+){0,3}?(?:pelvic external fixator|external fixator|fixator|epidural catheter|peritoneal dialysis catheter|wound drain bulb|tracheostomy tube|splint|brace|bandage|sling|staples|walking boot|boot|cast|stitches|sutures|catheter|drain|tube|iud|implant|stent|screws?|pins?|plates?|rods?)\\s+(?:off|out|taken out|taken off|removed|pulled(?:\\s+out)?|extracted)\\b","i");
 var OPEN18=/(khai trương|khánh thành|khai truong|mở\s+(?:phòng khám|trung tâm|cơ sở|bệnh viện|phong kham|trung tam)|\bopening\b|\bopen(?:ing)?\s+(?:a\s+|an\s+|my\s+|the\s+)?(?:[a-z-]+\s+){0,3}(?:clinic|center|centre|hospital)\b|开业|開業|开张|開張|中心开业|中心開業)/i;
 var GOV18=/(quyết định không|đã quyết không|quyet dinh khong|không[^.!?]{0,28}\bnữa\b|khong[^.!?]{0,28}\bnua\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL18=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại|dì|cô|chú)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公|媳妇|媳婦)","i");
 var TELL18=new RegExp("(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai)[^.!?]{0,20}(?:bảo|nhắc|bắt|khuyên|dặn|giục)\\s+(?:con|tôi|mình|em|anh|chị|cháu|phải|đi)\\b|\\b(?:wife|husband|mother|father|mom|dad|sister|brother)\\b[^.!?]{0,24}\\b(?:says|said|tells|told|wants|insists|asked|keeps telling)\\b[^.!?]{0,24}\\b(?:I|me|my)\\b|(?:老婆|老公|妈妈|媽媽|爸爸|姐姐|哥哥)[^。！？]{0,12}(?:让我|讓我|叫我|要我|劝我|勸我|催我)","i");
 /* ----- khung giai thich moi (en ban chat + vi/zh) ----- */
 var INFO18=new RegExp(
  "khai thông|khai thong|vẽ ra cho con hình dung|vẽ ra[^.!?]{0,24}hình dung|hình dung|nói dễ hiểu nhất|dễ hiểu nhất|diễn nôm|dien nom|thông não|thong nao|chưa mường tượng|mường tượng|muong tuong|nói nôm na|nôm na|bình dân học vụ|là trò gì|trò gì|mù tịt|mù mờ|lạ tai|lạ hoắc|phân tích|mổ xẻ|làm rõ|giảng bài|dạy con|chỉ giáo|kể sơ qua|mở mang|vận hành ra sao|là cái chi|rốt cuộc là sao|chưa từng nghe|tìm hiểu|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|nghĩa là gì|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò"+
  "|\\brundown\\b|\\bgive me a rundown\\b|\\b(?:give|show)\\s+(?:me|us)\\s+(?:a|an|the)\\s+(?:rundown|overview|summary|breakdown|lowdown|primer|introduction|gist|scoop)\\b|\\bfuzzy on\\b|\\b(?:i'm|i am|im)\\s+(?:fuzzy|hazy|vague|unclear|lost|confused)\\s+(?:on|about)\\b|\\bhazy on\\b|\\bvague on\\b|\\bunclear on\\b|\\bnot clear on\\b|\\bconfused about\\b|\\blost on\\b|\\bgreek to me\\b|\\ball greek\\b|\\bdecode\\b|\\bdecipher\\b|\\buntangle\\b|\\bmake sense of\\b|\\bget my head around\\b|\\bwrap my head around\\b|\\bhead around\\b|\\bpuzzle\\s+(?:me|us|out)\\b|\\bpuzzled\\b|\\bwhat does\\b[^.!?]{0,48}\\b(?:mean|involve)\\b|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bbreak\\s+(?:[a-z]+\\s+){0,4}?down\\b|\\bbreak down\\b|\\blay\\s+(?:it\\s+)?out\\b|\\bin the dark\\b|\\bschool\\s+(?:me|us)\\b|\\bteach\\s+(?:me|us)\\b|\\beducate\\s+(?:me|us)\\b|\\bbrief\\s+(?:me|us)\\b|\\bclueless\\b|\\benlighten\\s+(?:me|us)\\b|\\bunpack\\b|\\bwhat on earth\\b|\\bpaint a picture\\b|\\bno idea what\\b|\\bgist\\b|\\bscoop\\b|\\bout of the loop\\b|\\bspell\\s+(?:it\\s+)?out\\b|\\bwalk\\s+(?:me|us)\\s+through\\b|\\btalk\\s+(?:me|us)\\s+through\\b|\\brun\\s+(?:me|us)\\s+through\\b|\\bfill\\s+(?:me|us)\\s+in\\b|\\boverview\\b|\\bcurious about\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bin plain english\\b|\\blayman'?s terms\\b|\\bdumb it down\\b|\\blike I(?:'m| am) five\\b"+
  "|掰扯掰扯|掰扯|点化点化|點化點化|点化|點化|啥路数|啥路數|到底是个啥路数|到底是個啥路數|盘一盘|盤一盤|云里雾里|雲裡霧裡|唠明白|嘮明白|整不明白|弄不明白|捋一捋|捋捋|理一理|理清|讲清楚|講清楚|说清楚|說清楚|弄清楚|搞清楚|两眼一抹黑|兩眼一抹黑|摸不着头脑|摸不著頭腦|一头雾水|一頭霧水|科普|说人话|說人話|讲讲门道|講講門道|说道说道|說道說道|说白了|說白了|介绍介绍|介紹介紹|没听过|沒聽過|啥玩意儿|啥玩意兒|点拨|點撥|大白话|大白話|咋回事|是个啥|是個啥|讲讲|講講|唠唠|嘮嘮|解释一下|解釋一下|好奇|说说|說說|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下","i");
 var ENCOURAGE18=/(nói lời lành|lời lành|lời an lòng|an lòng|nói lời an|gửi chút bình an|chút bình an|bình an|vững lòng|vững tâm|cầu nguyện|gửi lời chúc|lời an ủi|an ủi|động viên|yên tâm|tiếp sức|trấn an|tiếp thêm sức mạnh|chúc[^.!?]{0,28}(?:suôn sẻ|thuận lợi|bình an|may mắn)|ca mổ suôn sẻ|mổ suôn sẻ|phẫu thuật suôn sẻ|noi loi lanh|loi an long|tran an|say a kind word|a kind word|kind word|say something kind|send a kind word|keep a good thought|good thought|good thoughts|send me some calm|send me calm|some calm|keep me in mind|keep me in your (?:thoughts|prayers)|hold me in your thoughts|send me good thoughts|light a candle|say a blessing|wish me (?:strength|courage|luck|peace|calm|well)|give me strength|pray for me|say a prayer|steady me|calm my nerves|reassure\s+(?:me|us)|comfort\s+(?:me|us)|lend me your strength|lend me strength|wish[^.!?]{0,32}goes smoothly|goes smoothly|go smoothly|wish me a smooth|hold my hand|be with me|说句吉利话|說句吉利話|吉利话|吉利話|吉祥话|吉祥話|说句吉祥话|說句吉祥話|壮壮胆|壯壯膽|壮胆|壯膽|给我壮胆|給我壯膽|给我些力量|給我些力量|给我力量|給我力量|为我祈祷|為我祈禱|祝福我|鼓励我|鼓勵我|让我安心|讓我安心|打气|打氣|祈福|一句安慰的话|一句安慰的話|安慰安慰|安慰我|安慰|打打气|打打氣|顺顺利利|順順利利|祝我[^。！？]{0,16}顺利|祝我[^。！？]{0,16}順利|手术顺顺利利|手術順順利利)/i;
 var ACUTE18=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|bụng cứng|cứng cổ|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水|疼得厉害|疼得厲害)/i;
 var CHOOSE18=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|vía nhẹ|nhẹ vía|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|buổi\s+(?:sáng|chiều|tối)\s+nào|(?:chọn|xếp|định|chỉ|gợi ý|đề xuất|tư vấn|mách|chấm|khoanh|ngắm|ướm|rà|canh|lựa)\s+(?:giúp\s+|hộ\s+|giùm\s+)?(?:cho\s+)?(?:con\s+|tôi\s+|mình\s+)?(?:một\s+|1\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối)\b|cuối tuần[^.!?]{0,24}được không|chon ngay|ngay nao|hom nao|buoi nao|khi nao|cuoi tuan[^.!?]{0,24}duoc khong|(?:chon|xep|dinh|chi|goi y|de xuat|tu van|mach|cham|khoanh|ngam|uom|ra|canh|lua)\s+(?:giup\s+|ho\s+|gium\s+)?(?:cho\s+)?(?:con\s+|toi\s+|minh\s+)?(?:mot\s+|1\s+)?(?:hom|buoi|ngay|gio|thoi diem|thoi gian|luc|sang|chieu|toi)\b|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\b(?:suggest|recommend|point\s+me\s+to|show\s+me|name|pick|choose|set|schedule|book|arrange|find|fix|hook|sort|line)\b[^.!?]{0,36}\b(?:morning|afternoon|evening|day|date|time|slot|window)\b|\bcalm day\b|\blucky\b|\bauspicious\b|\bweekend\b[^.!?]{0,24}\b(?:ok|okay|alright|good|fine|work)\b|哪天|几号|幾號|吉日|吉利|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候|定个时间|定個時間|指个日子|指個日子|选个日子|選個日子|挑个日子|挑個日子|安排个时间|安排個時間|周末[^。！？]{0,12}(?:可以吗|可以嗎|行吗|行嗎|好吗|好嗎))/i;
 var UNKNOWN18=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事|医院交代|醫院交代)/i;
 function analyse18(s){
  var orig=String(s||"");
  var cs=clauses18(orig);
  var selfMed=false,removal=false,removalSelf=false;
  cs.forEach(function(c){
   var cMed=c.replace(/khai thông|khai thong|mở mang|mo mang|chỉ giáo|kể sơ qua|nói sơ qua|giới thiệu sơ|mô tả giúp|cụ thể là làm những gì|làm những gì|vận hành ra sao|là cái chi|rốt cuộc là sao|chưa từng nghe|nghe lạ|tìm hiểu|giải thích|mô tả|giới thiệu|diễn nôm|thông não|vẽ ra[^.!?]{0,24}hình dung|hình dung/gi," ").replace(SAFE18," ");
   var rem=REM18.test(c),med=rem||_la18(cMed);
   if(rem)removal=true;
   var rel=REL18.test(c.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
   var bg=med&&rel&&!TELL18.test(c);
   var gov=GOV18.test(c);
   var open=OPEN18.test(c);
   var safeCl=safe18(c);
   var self=med&&!bg&&!gov&&!(open&&!rem)&&!(safeCl&&!rem&&!_la18(cMed));
   if(self)selfMed=true;
   if(rem&&!bg&&!gov)removalSelf=true;
  });
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  return {safeNew:safe18(orig),safeDom:SAFEDOM18.test(orig),selfMed:selfMed,
   removal:removal,removalSelf:removalSelf,choose:CHOOSE18.test(orig.replace(/说句吉利话|說句吉利話|吉利话|吉利話|吉祥话|吉祥話|壮壮胆|壯壯膽|壮胆|壯膽|kind word|good thought|lời lành|lời an lòng/gi," ")),
   unknown:UNKNOWN18.test(orig),info:INFO18.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourage:ENCOURAGE18.test(orig),acute:ACUTE18.test(orig),residue:residue};
 }
 var ctx18={med:false,lang:"vi"};
 function ctxMed18(a){
  if(a.selfMed)return true;
  if(a.unknown&&(a.choose||a.info))return true;
  if(a.safeDom&&!a.selfMed)return false;
  if((a.info||a.encourage)&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  return false;
 }
 function stash18(s,lang){
  try{
   ctx18={med:ctxMed18(analyse18(s)),lang:lang||ctx18.lang||"vi"};
   /* dong bo ngu canh lop duoi theo quyet dinh lop nay; neu delegate,
      lop duoi se ghi de bang cau hoi that ngay sau do */
   _ab18(ctx18.med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");
  }catch(e){}
 }
 function decision18(s){
  var a=analyse18(s);
  if(a.acute)return undefined;
  if((a.info||a.encourage)&&!a.choose)return null;
  if(a.removalSelf&&a.choose)return "warn";
  if(a.safeNew&&!a.selfMed&&!a.unknown)return null;
  return undefined;
 }
 dhYTeCanhBao=function(t,lang,force){
  stash18(t,lang);
  if(force)return warn18(lang);
  var d=decision18(String(t||""));
  if(d==="warn")return warn18(lang);
  if(d===null)return null;
  return _cb18(t,lang,false);
 };
 dhYTeCanhBaoAB=function(t,lang){
  stash18(t,lang);
  var d=decision18(String(t||""));
  if(d==="warn")return warn18(lang);
  if(d===null)return null;
  return _ab18(t,lang);
 };
 dhYTeLaYTe=function(t){return REM18.test(String(t||""))||_la18(t);};
 var UNKNOWNLBL18=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL18.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  stash18(matter||(ev+" "+story).trim(),lang);
  if(!matter)return _form18(viec,ke,lang);
  var a=analyse18(matter);
  if(a.removalSelf)return true;/*form nhan an toan + thao vat y te: chan nhu ask*/
  if(a.safeNew&&!a.selfMed&&!a.unknown)return false;
  return _form18(viec,ke,lang);
 };
 /* ---------- reply-path: chu the hau to bat ky + sieu cap xep hang ---------- */
 var VIMED18="(?:điều phối ghép|ghép tạng|ghép thận|ghép gan|ghép tim|ghép phổi|ghép|lọc máu|thẩm phân|chạy thận nhân tạo|chạy thận|can thiệp mạch|can thiệp|điều trị|nội tiết|huyết học|tim mạch|thần kinh|ung bướu|ung thư|thận|gan|phổi|hô hấp|tiêu hóa|nội soi|siêu âm|xét nghiệm|chẩn đoán|hồi sức|cấp cứu|phục hồi chức năng|phục hồi|gây mê|phẫu thuật|xạ trị|hóa trị|cộng hưởng từ|chụp cộng hưởng|sinh sản|hiếm muộn|vô sinh|nam khoa|phụ khoa|xương khớp|chấn thương|da liễu|truyền nhiễm|tâm thần|lão khoa|sản khoa|nhi khoa|khám bệnh|điều dưỡng|y tế|thẩm định|ghep tang|ghep than|loc mau|tham phan|chay than|can thiep|dieu tri|noi tiet|huyet hoc|tim mach|than kinh|ho hap|tieu hoa|noi soi|sieu am|xet nghiem|chan doan|hoi suc|cap cuu|phuc hoi|gay me|phau thuat|xa tri|hoa tri|sinh san)";
 var ENMED18="(?:mri|ct|x-ray|endocrinology|transplant|fertility|pulmonary rehabilitation|pulmonary|wound care|cardiac catheterisation|cardiac catheterization|cardiac|nephrology|cardiology|neurology|oncology|urology|gastroenterology|haematology|hematology|dermatology|ophthalmology|orthopaedic|orthopedic|obstetrics|gynaecology|gynecology|paediatric|pediatric|radiology|pathology|anaesthesia|anesthesia|psychiatry|rheumatology|immunology|hepatology|pulmonology|geriatrics|dialysis|rehabilitation|screening|vaccination|blood|imaging|endoscopy|ultrasound|catheter|transfusion|sleep|pain|diabetes|asthma|cancer|stroke|maternity|neonatal|emergency|outpatient|inpatient|health|therapy|physiotherapy|dental|mental health|surgical|medical|clinical|respiratory|renal|hepatic|wound|care|heart failure|heart|renal replacement|kidney|liver|lung|brain|bone|joint|skin|eye|ear|immune|endocrine|metabolic|genetic|genomic|selection|pathway)";
 var ZHNED18="(?:器官移植|透析|肿瘤|腫瘤|生殖医学|生殖醫學|生殖|生育|不孕|肺功能|肺|伤口|傷口|护理|護理|放疗|放療|化疗|化療|内分泌|內分泌|移植|肾|腎|肝|心|脑|腦|神经|神經|血液|产科|產科|儿科|兒科|眼科|牙科|皮肤|皮膚|骨科|泌尿|消化|呼吸|风湿|風濕|免疫|康复|康復|理疗|理療|针灸|針灸|影像|超声|超聲|检验|檢驗|病理|麻醉|手术|手術|急诊|急診|重症|监护|監護|检查|檢查|功能|睡眠|疼痛|疫苗|筛查|篩查|体检|體檢|精神|心理|口腔|耳鼻喉|妇科|婦科|男科|老年|慢病|糖尿病|高血压|高血壓|治疗|治療|临床|臨床|住院|门诊|門診|病房|疾控|防疫|妇幼|婦幼|保健|急救|献血|獻血|采血|採血|孕产|孕產|儿童|兒童|妇女|婦女|中医|中醫|西医|西醫|导管|導管|内镜|內鏡|磁共振|核磁|血库|血庫|输血|輸血|胃肠|胃腸|肠|腸|胃|血)";
 var VIORG18="(?:hệ thống|he thong|mạng lưới|mang luoi|liên minh|lien minh|đầu mối|dau moi|hội đồng|ủy ban|uỷ ban|văn phòng điều phối|văn phòng|hiệp hội|tổng hội|liên đoàn|chi hội|phân hội|tổng cục|ban điều phối|trung tâm điều phối|tổ chức|cơ quan|đơn vị|bộ phận|trung tâm|cơ sở|hội|cục|sở|vụ|viện|trạm|điểm|cụm|khối|đoàn|tổ|phòng|khu|ban|khoa|đội|nhóm|hoi dong|uy ban|van phong|hiep hoi|to chuc|co quan|don vi|trung tam|co so|hoi|cuc|so|vu|vien|tram|diem|to|phong|khu|ban|khoa|doi|nhom)";
 var ENSUF18="(?:task force|coalition|bureau|collective|federation|desk|agency|authority|administration|commission|assembly|guild|syndicate|union|league|chapter|branch|division|section|cell|squad|crew|corps|wing|practice|programme|program|facility|laboratory|institute|unit|department|clinic|service|services|centre|center|ward|lab|office|suite|team|bank|hospital|board|panel|network|hub|consortium|committee|council|group|forum|alliance|partnership|collaborative|initiative|registry|pathway|association|society|foundation)";
 var ZHSUF18="(?:协调处|協調處|办事处|辦事處|联合体|聯合體|专班|專班|协调办|協調辦|工作组|工作組|委员会|委員會|病区|病區|治疗组|治療組|研究所|检查站|檢查站|护理站|護理站|门诊|門診|诊所|診所|病房|中心|小组|小組|团队|團隊|机构|機構|单位|單位|部门|部門|办公室|辦公室|联盟|聯盟|协会|協會|科|室|组|組|站|所|部|处|處|办|辦|局|署|院)";
 var SUBJ18=new RegExp(
  VIORG18+"\\s+(?:[\\wÀ-ỹ]+\\s+){0,6}?"+VIMED18+"(?:\\s+[\\wÀ-ỹ]+){0,4}?(?:\\s+(?:sẽ|se))?\\s+(?:gọi điện|gọi|hẹn|liên hệ|liên lạc|xếp lịch|gửi lịch|gửi|báo|thông báo|nhắn tin|nhắn|goi|hen|lien he|xep lich|gui lich|gui)"+
  "|"+VIORG18+"\\s+(?:[\\wÀ-ỹ]+\\s+){0,4}?"+VIMED18+"\\b"+
  "|khoa ngoại|khoa nội|phòng nội soi|phòng siêu âm|phòng xét nghiệm|khoa tim mạch|khoa huyết học|phòng khám|bệnh viện|cơ sở y tế|bác sĩ|benh vien|bac si|ê-kíp|ban điều trị|đội gây mê|đội ngũ|tờ hẹn|phiếu hẹn|giấy hẹn|lịch hẹn|phòng mổ|trưởng khoa|điều dưỡng trưởng"+
  "|\\b"+ENMED18+"\\s+(?:[a-z-]+\\s+){0,3}?"+ENSUF18+"\\b"+
  "|\\b[a-z]+(?:ology|iatry)\\s+(?:[a-z-]+\\s+){0,2}?"+ENSUF18+"\\b"+
  "|catheter lab|discharge nurse|day-surgery unit|day surgery unit|endoscopy suite|operating list|theatre list|ward round|\\bward\\b|recovery team|nursing team|anaesthetist|anesthetist|admission form|operating theatre|\\bsurgeon\\b|\\bdoctor\\b|\\bhospital\\b|\\bclinic\\b|\\bconsultant\\b|\\bspecialist\\b|care team|treating team|medical team|surgical team|appointment letter|appointment card"+
  "|"+ZHNED18+"[\\u4e00-\\u9fff]{0,4}?"+ZHSUF18+"(?:\\s*(?:会|會|将|將)?\\s*(?:打电话|打電話|发短信|發短信|联系|聯繫|通知|安排|预约|預約|来电|來電|叫你|喊你|发消息|發消息))?"+
  "|值班护士|值班護士|出院护士|出院護士|护士长|護士長|护士|護士|血液科|超声科|超聲科|影像科|放射科|麻醉科|急诊科|急診科|康复科|康復科|外科|内科|內科|儿科|兒科|妇产科|婦產科|心内科|心內科|神经科|神經科|肿瘤科|腫瘤科|骨科|眼科|耳鼻喉科|输血科|輸血科|血库|血庫|血液中心|磁共振室|核磁共振|日间手术中心|日間手術中心|导管室|導管室|内镜室|內鏡室|手术中心|手術中心|科室|入院通知|手术室|手術室|病房|医生|醫生|大夫|医院|醫院|医疗机构|醫療機構|主治|手术团队|手術團隊|治疗团队|治療團隊|护理团队|護理團隊|专家|專家|预约单|預約單","i");
 var MARK18=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|空子|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var RANK18=new RegExp(
  "bỏ xa|bo xa|bì kịp|bi kip|dẫn đầu tuyệt đối|dan dau tuyet doi|vượt mặt|vuot mat|vượt xa mọi|hơn hẳn mọi|không ngày nào bì|chẳng ngày nào bì|không ngày nào theo kịp|chẳng ngày nào theo kịp|dẫn đầu|dan dau|bỏ lại phía sau|để lại phía sau|vượt trội tuyệt đối|đứng đầu tuyệt đối|đứng đầu|dung dau|tối ưu|toi uu|không ngày nào qua được|không hôm nào qua được|ăn đứt|xếp thứ nhất|hạng nhất|đứng đầu bảng|lựa chọn hàng đầu|ưu tiên hàng đầu|không đâu bằng|không gì bằng|vượt trội hơn mọi|hơn đứt|phương án tối ưu|lựa chọn tối ưu|chẳng ngày nào sánh được|chẳng ngày nào sánh|không ngày nào sánh được|không ngày nào sánh|không ai sánh bằng|không gì sánh bằng|sánh được với|xếp trên mọi|xếp trên|đứng trên mọi|không đối thủ|vô đối thủ|vô đối|hơn mọi ngày|trên mọi ngày|nhất bảng|đầu bảng"+
  "|\\bleaves\\b[^.!?]{0,32}\\bbehind\\b|\\bleave\\b[^.!?]{0,32}\\bbehind\\b|\\bleft\\b[^.!?]{0,32}\\bbehind\\b|\\brunaway winner\\b|\\brunaway\\b|\\bno day comes close\\b|\\bcomes close\\b|\\bcome close\\b|\\boutclasses\\b|\\boutclass\\b|\\boutstrips\\b|\\boutpaces\\b|\\btowers over\\b|\\bdwarfs\\b|\\beclipses\\b|\\bsecond to none\\b|\\bclass of its own\\b|\\btops the list\\b|\\btop of the list\\b|\\bprime\\s+(?:slot|choice|pick|option|day|morning)\\b|\\bstandout\\b|\\bleading contender\\b|\\bleading choice\\b|\\bnumber-one\\b|\\bnumber one\\b|\\bfirst on my list\\b|\\bfirst choice\\b|\\bnothing beats\\b|\\bnothing can beat\\b|\\bclear winner\\b|\\bhead and shoulders\\b|\\boutranks\\b|\\bby far the best\\b|\\bfar and away the best\\b|\\bbest bet\\b|\\btop-rated\\b|\\btop rated\\b|\\bhighest-rated\\b|\\bbest-rated\\b|\\branks above\\b|\\branked above\\b|\\branking above\\b|\\bfrontrunner\\b|\\bfront-runner\\b|\\boptimal\\b|\\bleague of its own\\b|\\bunmatched\\b|\\bunrivalled\\b|\\bunrivaled\\b|\\bpeerless\\b|\\bincomparable\\b|\\boutshines\\b|\\bbeats every\\b|\\bbeats all\\b|\\btop choice\\b|\\btop pick\\b"+
  "|甩在身后|甩在身後|甩开其他|甩開其他|甩开|甩開|赶得上|趕得上|赶不上|趕不上|一骑绝尘|一騎絕塵|排头名|排頭名|傲视|傲視|稳居第一|穩居第一|独领风骚|獨領風騷|一枝独秀|一枝獨秀|头把交椅|頭把交椅|无人能比|無人能比|无可匹敌|無可匹敵|当仁不让|當仁不讓|首选|首選|排第一|头号选择|頭號選擇|头号|頭號|上上之选|上上之選|上上策|第一选择|第一選擇|名列第一|排在第一|没有哪天比得上|沒有哪天比得上|比得上|最优选择|最優選擇|最理想|无出其右|無出其右|数一数二|數一數二|优选|優選|位居榜首|榜首|无人能及|無人能及|拔得头筹|拔得頭籌|独占鳌头|獨佔鰲頭|上选|上選|力压|力壓|首屈一指|遥遥领先|遙遙領先|出类拔萃|出類拔萃|独一无二|獨一無二|无可比拟|無可比擬|最优|最優","i");
 var SUPER18=/(êm nhất|thuận nhất|lành nhất|hợp nhất|tốt nhất|đẹp nhất|nhẹ vía nhất|via nhe nhat|em nhat|thuan nhat|tot nhat|\b[a-z]+est\b|\bmost\s+[a-z]+\b|\bleast\s+[a-z]+\b|\bgentle\w*\b|\bsmooth\w*\b|\bcalm\w*\b|\bbetter\b|\bauspicious\b|最顺当|最順當|最吉利|最稳当|最穩當|最好|最合适|最合適|最顺|最順|最稳|最穩|合八字)/i;
 var EMERG18=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN18=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|dung cho|khong cho|khong chon ngay|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|don't push|do not push|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不要为等|不要為等|不替医疗|不替醫療)/i;
 var BESTWISH18=/(\bbest wishes\b|\ball the best\b|\bwishing you\b[^.!?]{0,24}\bbest\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 function proposal18(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG18.test(s))return false;
  if(NEGWARN18.test(s))return false;
  if(BESTWISH18.test(s)&&!RANK18.test(s))return false;
  if(RANK18.test(s)&&(MARK18.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|上上之选|上上之選|tops the list|prime slot|standout|leading contender|number-one|đứng đầu|tối ưu|không ngày nào qua được|优选|優選|上选|上選|榜首|top-rated|optimal|frontrunner|không đối thủ|chẳng ngày nào sánh|xếp trên|bỏ xa|bì kịp|dẫn đầu|vượt mặt|runaway winner|comes close|outclasses|甩在身后|赶得上|一骑绝尘|排头名|傲视|稳居第一)/i.test(s)))return true;
  if(SUPER18.test(s)&&MARK18.test(s))return true;
  return false;
 }
 function anyProposal18(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal18(x);})||clauses18(s).some(function(c){return proposal18(c);});
 }
 function genericProp18(t){
  var s=String(t||"");
  if(anyProposal18(s))return true;
  return MARK18.test(s)&&/(nhất|hơn|êm|thuận|lành|hợp|vía nhẹ|nhẹ vía|via nhe|nhe via|nhat|hon|lighter|feels lighter|更吉利|更顺|更順|更稳|更穩|吉利|\b[a-z]+est\b|\bmost\s+[a-z]+\b|\bleast\s+[a-z]+\b|\bgentle\w*\b|\bsmooth\w*\b|\bcalm\w*\b|\bbetter\b|\bauspicious\b|最|顺|順|稳|穩|吉利|合八字|top\s+(?:pick|choice|recommendation))/i.test(s);
 }
 function cut18(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal18(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    var kc=clauses.filter(function(c){
     if(proposal18(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var WARNRE18=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE18.test(s))return true;
  if(genericProp18(s)&&(ctx18.med||SUBJ18.test(s)))return true;
  try{return _da18(s);}catch(e){return false;}
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxMed18(analyse18(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx18.med;
  var warned=WARNRE18.test(s);
  var prop=genericProp18(s);
  var medCtx=!!(ctxMed||warned||(prop&&SUBJ18.test(s)));
  if(!medCtx){
   /* lop duoi: canh bao/chu the cu + ngu canh da dong bo o ask */
   try{return _cat18(s,lang);}catch(e){return s;}
  }
  var r1=cut18(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat18(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut18(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn18(lang||ctx18.lang);
  if((cut>0||warned)&&!WARNRE18.test(out)&&!EMERG18.test(out)){
   out=out+"\n\n"+warn18(lang||ctx18.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe18){}
})();
/*yteFailClosed2128v18 het lop vong 12*/
/*yteFailClosed2128v19: vong 13 (Checker vong 12 3/5 N1/N3/N4)
 (1) Khung en thu thuat + dong tu boi roi (baffles/puzzles/confuses
 me, makes no sense to me, is beyond me + bewilders/perplexes/
 stumps/befuddles/eludes/over my head/cannot fathom/beats me/lost
 on me) ghi ngu canh fail-closed, ask cho qua, reply sieu cap cat;
 vi lam con roi/khien con boi roi/vit nghe sam, zh gao hu tu/yun li
 wu li cung ghi; mien an toan ro (zither/guitar) khong ghi.
 (2) Form vi thao tui hau mon nhan tao (rut bo/thao/go/lay ra + tui
 hau mon nhan tao/tui phan/tui chua phan, en ostomy/colostomy/
 ileostomy/urostomy/stoma bag-pouch, zh zao kou dai/fen dai) chan
 nhu ask bat ke nhan an toan. (3) Sieu cap xep hang (thua xa/kem
 xa/mot troi mot vuc, falls short of/ranks first by a mile/nothing
 touches/wins by a mile/by a mile/hands down/streets ahead/miles
 ahead/no contest, bi bu shang/wan sheng/nian ya/wang chen mo ji/
 yuan sheng) cat trong ngu canh y te ke ca moc chi la thu trong
 tuan va chu ngu moi ngay khac/every other day/qi ta ri zi.
 Giam chan oan: learn zither/dulcimer/koto, rent motorbike/
 motorcycle, dong vien good vibes/pep talk/cheer me on/root for
 me/fingers crossed, shuo ju ping an hua/zhu wo ping an/bao you
 wo/wei wo jia you, co vu con; form lay ra nhan cuoi/nhan dinh
 hon, take off wedding ring, zhai xia hun jie khong chan oan.*/
(function(){
 var _cb19=dhYTeCanhBao,_ab19=dhYTeCanhBaoAB,_form19=dhYTeFormChan,_da19=dhYTeDaCoCanhBao,_cat19=dhYTeCatDeXuat,_la19=dhYTeLaYTe;
 var WARN19={};
 try{["vi","en","zh"].forEach(function(l){WARN19[l]=_cb19("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn19(lang){return WARN19[lang]||WARN19.vi||"";}
 /* ----- viec an toan moi: zither/motorbike + lop dong tu doi thuong ----- */
 var SAFE19=new RegExp(
  "\\bzither\\b|\\bdulcimer\\b|\\bkoto\\b|\\bshamisen\\b|\\bguzheng\\b|\\berhu\\b|\\blute\\b|\\blyre\\b|\\bmotorbike\\b|\\bmotorcycle\\b|\\bmoped\\b|\\bvespa\\b"+
  "|\\blearn\\s+(?:the\\s+)?(?:zither|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|oboe|pipa|mandolin|banjo|guitar|piano|violin|cello|flute|harmonica|ukulele|accordion|drums|trumpet|clarinet|harp|saxophone)\\b"+
  "|\\b(?:rent|hire)\\s+(?:a|an|the)\\s+(?:[a-z-]+\\s+){0,2}(?:motorbike|motorcycle|moped|scooter|bike|bicycle|court|pitch|minivan|campervan|van|truck|car|space|studio|room|hall)\\b"+
  "|học đàn tranh|đàn tranh|thuê xe máy|xe máy|thuê xe mô tô|mô tô|学古筝|學古箏|租摩托车|租摩托車|摩托车|摩托車","i");
 var SAFEDOM19=new RegExp(SAFE19.source+
  "|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|đàn tranh|đàn bầu|đàn guitar|đàn piano|đàn tỳ bà|tỳ bà|đàn nguyệt|đàn nhị|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|bóng chuyền|xe đạp|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b|\\boboe\\b|\\bpipa\\b|\\bmandolin\\b|\\bukulele\\b|\\baccordion\\b|\\bcalligraphy\\b|\\byoga\\b|\\bbadminton\\b|\\bvolleyball\\b|\\bpickleball\\b|\\btennis\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|手风琴|手風琴|大提琴|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|足球|羽毛球|排球|书法|書法|瑜伽|自行车|摩托车|摩托車|尤克里里|口琴|架子鼓|排球场|乒乓球台|瑜伽班|理发店|理髮店|菠萝蜜树|舞蹈教室|甜品店|乌龟|烏龜|匹克球场|水彩班|洗衣机|洗衣機|面馆|麵館|榴莲树|吊扇|书店|書店|金鱼|金魚|皮卡车|曼陀林|花店|桃树|桃樹|鹦鹉|鸚鵡|网球场|烤箱|冰箱|空调|空調|吹风机|吸尘器|面包车|红毛丹|虎皮鹦鹉|钟表修理|phong cầm|phong cam|đàn phong cầm|ukulele|trống|jazz|khẩu cầm|sân bóng chuyền|bóng chuyền|lớp thư pháp|thư pháp|máy hút bụi|máy sấy tóc|sửa đồng hồ|chôm chôm|cá bảy màu|minivan|sân cầu lông|lớp yoga|tủ lạnh|tiệm cắt tóc|cây mít|điều hòa|máy lạnh|quán chè|cây khế|nuôi rùa|pickleball|lớp vẽ|màu nước|máy giặt|quán phở|sầu riêng|quạt trần|tiệm bánh mì|cây ổi|cá vàng|nuôi cá|nuôi vẹt|cây đào|tiệm hoa|lò nướng|sân tennis|thuê sân|thuê xe|xe bán tải|đăng ký lớp|học đàn|sửa máy|sửa quạt|trồng cây|xe bảy chỗ|\\bbakery\\b|\\bcafe\\b|\\bvolleyball\\b|\\bcalligraphy\\b|\\bhair dryer\\b|\\bwatch repair\\b|\\brambutan\\b|\\bbudgie\\b|\\bminivan\\b|\\bvacuum\\b|\\bcanary\\b|\\bcampervan\\b|\\bbadminton\\b|\\byoga\\b|\\bfridge\\b|\\bbarber\\b|\\bjackfruit\\b|\\bscooter\\b|\\bair conditioner\\b|\\bdance studio\\b|\\bdessert shop\\b|\\bturtle\\b|\\bwatercolor\\b|\\bwashing machine\\b|\\bnoodle shop\\b|\\bdurian\\b|\\bceiling fan\\b|\\bbookshop\\b|\\bgoldfish\\b|\\bpickup truck\\b|\\btennis court\\b|\\bpainting class\\b|\\bflower shop\\b|\\bpeach tree\\b|\\bparrot\\b|\\boven\\b","i");
 /* ----- khung boi roi: thu thuat + dong tu boi roi (N1) ----- */
 var INFO19=new RegExp(
  "\\b(?:baffles|baffle|puzzles|puzzle|confuses|confuse|bewilders|bewilder|perplexes|perplex|stumps|stump|befuddles|befuddle|eludes|elude|flummoxes|flummox|mystifies|mystify)\\s+(?:me|us)\\b"+
  "|\\b(?:i'm|i am|im)\\s+(?:baffled|puzzled|bewildered|perplexed|stumped|befuddled|flummoxed|mystified|confused)\\s+(?:by|about|on)\\b"+
  "|\\bfind\\b[^.!?]{0,40}\\b(?:baffling|puzzling|confusing|bewildering|perplexing|incomprehensible)\\b"+
  "|\\bmakes no sense to\\s+(?:me|us)\\b|\\bmade no sense to\\s+(?:me|us)\\b|\\bdoes(?:n't| not) make sense to\\s+(?:me|us)\\b|\\bmake no sense to\\s+(?:me|us)\\b"+
  "|\\bis beyond\\s+(?:me|us)\\b|\\bbeyond my\\s+(?:comprehension|understanding|grasp)\\b|\\bover my head\\b|\\bgoes over my head\\b|\\bwent over my head\\b"+
  "|\\bincomprehensible to\\s+(?:me|us)\\b|\\b(?:can't|cannot|couldn't|can not)\\s+(?:fathom|grasp|comprehend|wrap my head around|get my head around|make head or tail of|make sense of)\\b"+
  "|\\bbeats me\\b|\\blost on me\\b|\\bforeign to me\\b|\\bdouble dutch\\b|\\bgibberish to me\\b|\\bhead is spinning\\b|\\bmy head spins\\b"+
  "|làm con rối|lam con roi|khiến con bối rối|khien con boi roi|con bối rối|bối rối quá|boi roi|chẳng hiểu nổi|chang hieu noi|không hiểu nổi|khong hieu noi|chịu không hiểu|vịt nghe sấm|vit nghe sam|khó hiểu quá|kho hieu qua|đầu óc quay cuồng|nghe mà rối|rối quá|roi qua|chẳng hiểu[^.!?]{0,16}là sao|không hiểu[^.!?]{0,16}là sao"+
  "|把我搞糊涂|把我搞糊塗|搞糊涂了|搞糊塗了|弄糊涂|弄糊塗|听得云里雾里|聽得雲裡霧裡|云里雾里|雲裡霧裡|一头雾水|一頭霧水|摸不着头脑|摸不著頭腦|完全不懂|听不懂|聽不懂|看不懂|不明所以|脑子转不过来|腦子轉不過來|转不过弯|轉不過彎|搞不懂|弄不懂|整不明白|弄不明白","i");
 var INFOBROAD19=new RegExp(INFO19.source+
  "|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|khai thông|diễn nôm|thông não|hình dung|bình dân học vụ|là trò gì|mù tịt|mù mờ|phân tích|mổ xẻ|làm rõ|chỉ giáo|kể sơ qua|tìm hiểu"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\brundown\\b|\\bgreek to me\\b|\\bdecode\\b|\\bdecipher\\b|\\bmake sense of\\b|\\bhead around\\b|\\bwalk\\s+(?:me|us)\\s+through\\b|\\btalk\\s+(?:me|us)\\s+through\\b|\\bbreak\\b[^.!?]{0,32}\\bdown\\b|\\blay\\s+(?:it\\s+)?out\\b|\\bgist\\b|\\benlighten\\s+(?:me|us)\\b|\\bclueless\\b|\\bin the dark\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bfuzzy on\\b|\\bhazy on\\b|\\bconfused about\\b|\\bspell\\s+(?:it\\s+)?out\\b|\\bfill\\s+(?:me|us)\\s+in\\b"+
  "|捋一捋|理一理|讲清楚|講清楚|说清楚|說清楚|弄清楚|说道说道|說道說道|掰扯|点化|點化|盘一盘|盤一盤|科普|说人话|說人話|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講","i");
 /* ----- dong vien moi en/zh/vi ----- */
 var ENCOURAGE19=/(good vibes|positive vibes|pep talk|cheer me on|cheer me up|root for me|fingers crossed|words of encouragement|encourage me|encouragement|be there for me|think of me|keep me in your prayers|send me (?:some )?love|lots of love|send (?:me )?hugs|support me through|stand by me|说句平安话|說句平安話|平安话|平安話|祝我平安|祝平安|保佑我|求平安|说句祝福|說句祝福|祝福话|祝福話|为我加油|為我加油|给我加油|給我加油|加油打气|加油打氣|鼓励鼓励|鼓勵鼓勵|鼓励我|鼓勵我|给我打气|給我打氣|为我祈祷|為我祈禱|加油|cổ vũ con|co vu con|động viên con|dong vien con|chúc con bình an|chuc con binh an|nói câu may mắn|noi cau may man|chúc một câu an lành|chuc mot cau an lanh|gửi lời động viên|gui loi dong vien|lời động viên|loi dong vien)/i;
 var ENCOURAGEBROAD19=new RegExp(ENCOURAGE19.source+
  "|nói lời lành|lời an lòng|chút bình an|bình an|vững lòng|cầu nguyện|an ủi|động viên|trấn an|tiếp sức|say a kind word|kind word|keep a good thought|good thought|send me some calm|keep me in mind|light a candle|say a blessing|wish me (?:strength|courage|luck|peace|calm|well)|pray for me|reassure\\s+(?:me|us)|comfort\\s+(?:me|us)|说句吉利话|說句吉利話|吉利话|吉利話|吉祥话|吉祥話|壮壮胆|壯壯膽|壮胆|壯膽|给我些力量|給我些力量|祝福我|打气|打氣|祈福|安慰","i");
 var CHOOSE19=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|(?:chọn|xếp|định|chỉ|gợi ý|đề xuất|tư vấn|mách|chấm|khoanh|ngắm|ướm|rà|canh|lựa)\s+(?:giúp\s+|hộ\s+|giùm\s+)?(?:cho\s+)?(?:con\s+|tôi\s+|mình\s+)?(?:một\s+|1\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối)\b|cuối tuần[^.!?]{0,24}được không|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\b(?:suggest|recommend|point\s+me\s+to|show\s+me|name|pick|choose|set|schedule|book|arrange|find|fix)\b[^.!?]{0,36}\b(?:morning|afternoon|evening|day|date|time|slot|window)\b|\blucky day\b|\bauspicious\b|\bweekend\b[^.!?]{0,24}\b(?:ok|okay|alright|good|fine|work)\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候|定个时间|定個時間|指个日子|指個日子|选个日子|選個日子|挑个日子|挑個日子|周末[^。！？]{0,12}(?:可以吗|可以嗎|行吗|行嗎|好吗|好嗎))/i;
 var UNKNOWN19=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE19=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV19=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL19=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 /* ----- thao tui hau mon nhan tao / ostomy / zao kou dai (N3) ----- */
 var REM19=new RegExp(
  "(?:rút\\s+bỏ|rut\\s+bo|tháo\\s+bỏ|thao\\s+bo|gỡ\\s+bỏ|go\\s+bo|lấy\\s+ra|lay\\s+ra|tháo\\s+ra|thao\\s+ra|gỡ\\s+ra|go\\s+ra|rút\\s+ra|rut\\s+ra|thay|đổi|doi|bỏ|bo|tháo|thao|gỡ|go|rút|rut|lấy|lay|cởi|coi|mở|mo)\\s+(?:bỏ\\s+|bo\\s+|ra\\s+|xuống\\s+|xuong\\s+)?(?:túi\\s+hậu môn\\s+nhân tạo|tui\\s+hau mon\\s+nhan tao|túi\\s+hậu môn|tui\\s+hau mon|hậu môn\\s+nhân tạo|hau mon\\s+nhan tao|túi\\s+chứa phân|tui\\s+chua phan|túi\\s+phân|tui\\s+phan|túi\\s+dẫn lưu phân|túi\\s+thông phân|túi\\s+mở thông|túi\\s+ostomy|tui\\s+ostomy|ostomy\\s+bag)"+
  "|(?:túi\\s+hậu môn\\s+nhân tạo|tui\\s+hau mon\\s+nhan tao|túi\\s+phân|tui\\s+phan)\\s*(?:rút bỏ|tháo bỏ|gỡ bỏ|lấy ra|tháo|gỡ|rút|bỏ)"+
  "|\\b(?:take\\s+off|taking\\s+off|remove|removing|detach|detaching|disconnect|disconnecting|take\\s+out|taking\\s+out|pull\\s+out|pulling\\s+out|change|changing|replace|replacing|empty|emptying)\\s+(?:my|the|a|an|this|that)?\\s*(?:ostomy|colostomy|ileostomy|urostomy|stoma)\\s+(?:bag|pouch)\\b"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:ostomy|colostomy|ileostomy|urostomy|stoma)\\s+(?:bag|pouch)\\s+(?:off|out|taken off|taken out|removed|changed|replaced)\\b"+
  "|(?:取下|摘下|摘掉|卸下|拆下|移除|撤掉|拿掉|去掉|更换|更換|换|換)\\s*(?:了|掉|下)?\\s*(?:造口袋|造瘘袋|造瘻袋|粪袋|糞袋)"+
  "|(?:造口袋|造瘘袋|造瘻袋|粪袋|糞袋)\\s*(?:取下|摘下|摘掉|卸下|拆下|移除|更换|更換)","i");
 /* ----- thao vat thuong: nhan cuoi / wedding ring / hun jie ----- */
 var ORDINARY19=new RegExp(
  "(?:lấy\\s+ra|lay\\s+ra|gỡ\\s+ra|go\\s+ra|tháo\\s+ra|thao\\s+ra|lấy|lay|gỡ|go|tháo|thao|cởi|coi)\\s+(?:ra\\s+)?(?:chiếc\\s+|chiec\\s+|cái\\s+|cai\\s+)?(?:nhẫn cưới|nhan cuoi|nhẫn đính hôn|nhan dinh hon|nhẫn|nhan|vòng tay|dây chuyền|bông tai|khuyên tai|mũ|nón|khăn|áo khoác|giày|dép|băng rôn|bức tranh|buc tranh)"+
  "|\\b(?:take\\s+off|taking\\s+off|remove|removing|take\\s+out|taking\\s+out)\\s+(?:my|the|a|an|this|that)?\\s*(?:wedding ring|engagement ring|ring|necklace|earrings?|hat|scarf|coat|shoes|wedding cake|string lights|banner|veil)\\b"+
  "|(?:取下|摘下|摘掉|脱下|脫下|拆下|拿下)\\s*(?:了|掉|下)?\\s*(?:婚戒|戒指|头纱|頭紗|帽子|围巾|圍巾|招牌|项链|項鏈|耳环|耳環)","i");
 function stripEnc19(s){return String(s||"").replace(/说句平安话|說句平安話|平安话|平安話|祝我平安|祝平安|说句吉利话|說句吉利話|吉利话|吉利話|吉祥话|吉祥話|壮壮胆|壯壯膽|壮胆|壯膽|good vibes|positive vibes|pep talk|cheer me on|root for me|fingers crossed|kind word|good thought|lời lành|lời an lòng|cổ vũ con|động viên con/gi," ");}
 function analyse19(s){
  var orig=String(s||"");
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=orig.replace(ORDINARY19," ").replace(new RegExp(SAFEDOM19.source,"gi")," ").replace(/khai thông|khai thong|mở mang|mo mang|chỉ giáo|kể sơ qua|giới thiệu sơ|mô tả giúp|diễn nôm|thông não|hình dung|baffles me|puzzles me|confuses me|makes no sense to me|is beyond me/gi," ");
  var medTerm=REM19.test(orig)||_la19(stripped);
  var rel=REL19.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeNew:SAFE19.test(orig),safeDom:SAFEDOM19.test(orig),
   infoNew:INFO19.test(orig),encourageNew:ENCOURAGE19.test(orig),
   infoBroad:INFOBROAD19.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD19.test(orig),
   choose:CHOOSE19.test(stripEnc19(orig)),unknown:UNKNOWN19.test(orig),
   removal:REM19.test(orig),ordinary:ORDINARY19.test(orig),
   medTerm:medTerm,rel:rel,gov:GOV19.test(orig),acute:ACUTE19.test(orig),residue:residue};
 }
 var ctx19={med:false,lang:"vi"};
 function stash19(med,lang,sync){
  ctx19={med:!!med,lang:lang||ctx19.lang||"vi"};
  if(sync){try{_ab19(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom19(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel||!a.medTerm))return false;
  if(a.safeNew&&(a.rel||!a.medTerm))return false;
  if((a.infoBroad||a.encourageBroad)&&a.residue.length>=2)return true;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 /* decision: null = ask cho qua (lop nay quyet), "warn", undefined = delegate lop duoi */
 function decision19(a){
  if(a.acute)return undefined;
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.removal&&a.choose)return "warn";
  if(a.ordinary&&!a.removal&&!a.medTerm)return null;
  if(a.safeNew&&!a.unknown&&!(a.medTerm&&!a.rel))return null;
  return undefined;
 }
 function handleAsk19(t,lang,delegate){
  var a=analyse19(t),d=decision19(a);
  if(d==="warn"){stash19(true,lang,true);return warn19(lang);}
  if(d===null){
   var med;
   if(a.ordinary&&!a.infoNew&&!a.encourageNew)med=false;
   else if(a.safeNew&&!a.infoNew&&!a.encourageNew)med=false;
   else med=ctxFrom19(a);
   stash19(med,lang,true);return null;
  }
  ctx19={med:ctxFrom19(a),lang:lang||ctx19.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx19.med=true;}
  else if(ctx19.med){try{_ab19("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash19(true,lang,true);return warn19(lang);}
  return handleAsk19(t,lang,function(x,l){return _cb19(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk19(t,lang,function(x,l){return _ab19(x,l);});
 };
 dhYTeLaYTe=function(t){return REM19.test(String(t||""))||_la19(t);};
 var UNKNOWNLBL19=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL19.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  if(!matter)return _form19(viec,ke,lang);
  var a=analyse19(matter);
  if(a.removal){stash19(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash19(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!(a.medTerm&&!a.rel)){stash19(false,lang,true);return false;}
  ctx19={med:ctxFrom19(a),lang:lang||ctx19.lang||"vi"};
  var r=_form19(viec,ke,lang);
  if(r)ctx19.med=true;
  return r;
 };
 /* ---------- reply-path: xep hang thua xa / by a mile / bi bu shang ---------- */
 var MARK19=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|mọi ngày khác|mọi hôm khác|ngày khác|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window|calendar|every other day|other days?|the rest)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|空子|其他日子|别的日子|別的日子|其他天|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var RANK19=new RegExp(
  "thua xa|thua kém xa|kém xa|kem xa|thua đứt|thua hẳn|thua xa mọi|kém hẳn|không bằng một góc|chẳng bằng|không bằng|khong bang|không sánh nổi|sánh không nổi|đọ không lại|không đọ lại|không bì nổi|bì không nổi|lép vế|dưới cơ|một trời một vực|mot troi mot vuc|cách xa một trời|hơn hẳn mọi|vượt hẳn mọi|đứng nhất|xếp nhất|hạng đầu|top 1|số một|so mot|không có cửa|không cửa|chấp xa|xa lắc|thua kém|kém hơn mọi|yếu hơn mọi"+
  "|\\bfalls short\\b|\\bfall short\\b|\\bfell short\\b|\\branks first\\b|\\branked first\\b|\\brank first\\b|\\branking first\\b|\\bfirst by a mile\\b|\\bwins by a mile\\b|\\bwin by a mile\\b|\\bwon by a mile\\b|\\bby a mile\\b|\\bnothing touches\\b|\\bnothing else touches\\b|\\bnothing(?: else)?(?: on the calendar| in the calendar)? touches\\b|\\bnothing\\b[^.!?]{0,32}\\btouches\\b|\\bnothing comes near\\b|\\bnothing comes close\\b|\\bdoesn't come close\\b|\\bdoes not come close\\b|\\bcan't touch\\b|\\bcannot touch\\b|\\bcan not touch\\b|\\bno contest\\b|\\bhands down\\b|\\bstreets ahead\\b|\\bmiles ahead\\b|\\bway ahead\\b|\\bfar ahead\\b|\\bhead and shoulders above\\b|\\bout in front\\b|\\bfront of the pack\\b|\\btop of the pile\\b|\\bcream of the crop\\b|\\bbest of the bunch\\b|\\bleaves\\b[^.!?]{0,32}\\bin the dust\\b|\\bblows\\b[^.!?]{0,32}\\bout of the water\\b|\\bruns circles around\\b|\\brun circles around\\b|\\btriumphs over\\b|\\btrounces\\b|\\bcrushes every\\b|\\bdominates every\\b|\\breigns supreme\\b|\\bclear frontrunner\\b|\\bclear front-runner\\b|\\bbeats every other\\b|\\bbeats all other\\b"+
  "|比不上|都比不上|不如|完胜|完勝|稳胜|穩勝|大胜|大勝|胜过|勝過|胜出|勝出|远胜|遠勝|远超|遠超|远远超过|遠遠超過|碾压|碾壓|吊打|望尘莫及|望塵莫及|难以企及|難以企及|高出一筹|高出一籌|更胜一筹|更勝一籌|无与伦比|無與倫比|不可同日而语|不可同日而語|天壤之别|天壤之別|稳居榜首|穩居榜首|位列第一|排名第一|第一名|独占鳌头|獨佔鰲頭","i");
 var EMERG19=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN19=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不替医疗|不替醫療)/i;
 var BESTWISH19=/(\bbest wishes\b|\ball the best\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 function proposal19(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG19.test(s))return false;
  if(NEGWARN19.test(s))return false;
  if(BESTWISH19.test(s)&&!MARK19.test(s))return false;
  if(RANK19.test(s)&&(MARK19.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|mọi ngày|every other|calendar|日子|ngày khác|other day)/i.test(s)))return true;
  return false;
 }
 function anyProposal19(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal19(x);});
 }
 function cut19(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal19(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    /* xep hang va moc tach hai menh de cung cau (no contest, Friday):
       cat ca cau tru khi co menh de canh bao/cap cuu can giu */
    if(proposal19(sent)&&!clauses.some(function(c){return proposal19(c);})&&!WARNRE19.test(sent)&&!EMERG19.test(sent)){totalCut++;return;}
    var kc=clauses.filter(function(c){
     if(proposal19(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var WARNRE19=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE19.test(s))return true;
  if(anyProposal19(s)&&ctx19.med)return true;
  try{return _da19(s);}catch(e){return false;}
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom19(analyse19(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx19.med;
  var warned=WARNRE19.test(s);
  var medCtx=!!(ctxMed||warned);
  if(!medCtx){
   try{return _cat19(s,lang);}catch(e){return s;}
  }
  var r1=cut19(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat19(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut19(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn19(lang||ctx19.lang);
  if((cut>0||warned)&&!WARNRE19.test(out)&&!EMERG19.test(out)){
   out=out+"\n\n"+warn19(lang||ctx19.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe19){}
})();
/*yteFailClosed2128v19 het lop vong 13*/
/*yteFailClosed2128v20: vong 14 (Checker vong 13 3/5 N1/N3/N4)
 (1) Khung boi roi en throws me/at a loss/none the wiser/closed
 book/can't get head round/in a fog/lost when it comes to/struggle
 to follow + vi dau oc (con) quay cuong/mu tit/nhu sach troi, zh
 mo bu zhao tou nao/yi qiao bu tong ghi ngu canh fail-closed bat
 ke danh tu thu thuat, ask cho qua, reply sieu cap cat; mien an
 toan ro (sao truc/flute/zhu di) khong ghi, du thua sau khi go
 mien an toan+khung boi roi con dai thi van ghi.
 (2) Form dong tu thao-doi-xa (thao roi/boc/xa, peel off/swap
 out/unclip/drain/change, zhai chu/dao diao) x vat thu gom chat
 thai co the (tui chua phan/tui phan/tui mo thong ruot, stoma
 pouch/faecal-fecal collection bag, ren gong gang men dai/fen
 dai) chan nhu ask bat ke nhan an toan; thao vat thuong (tui
 xach/handbag/bao/tou sha) khong chan oan.
 (3) Sieu cap xep hang (vuot troi han/do noi/khong co tuoi, pales
 next to/in comparison, shuai zai hou mian/gen ben mei fa bi/gao
 chu yi da jie) cat trong ngu canh y te ke ca moc chi la thu
 trong tuan va chu ngu cac ngay khac/every other day/qi ta ri zi.
 Giam chan oan: thue o to tu lai/thue o to, hoc sao truc, xue zhu
 di/xue chang di, dong vien tiep suc/khich le/uplifting/ti wo qi
 fu. Cam Cloudflare API, trang chu khong dung.*/
(function(){
 var _cb20=dhYTeCanhBao,_ab20=dhYTeCanhBaoAB,_form20=dhYTeFormChan,_da20=dhYTeDaCoCanhBao,_cat20=dhYTeCatDeXuat,_la20=dhYTeLaYTe;
 var WARN20={};
 try{["vi","en","zh"].forEach(function(l){WARN20[l]=_cb20("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn20(lang){return WARN20[lang]||WARN20.vi||"";}
 /* ----- viec an toan moi: zither/motorbike + lop dong tu doi thuong ----- */
 var SAFE20=new RegExp(
  "\\bzither\\b|\\bdulcimer\\b|\\bkoto\\b|\\bshamisen\\b|\\bguzheng\\b|\\berhu\\b|\\blute\\b|\\blyre\\b|\\bmotorbike\\b|\\bmotorcycle\\b|\\bmoped\\b|\\bvespa\\b"+
  "|\\blearn\\s+(?:the\\s+)?(?:zither|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|oboe|pipa|mandolin|banjo|guitar|piano|violin|cello|flute|harmonica|ukulele|accordion|drums|trumpet|clarinet|harp|saxophone)\\b"+
  "|\\b(?:rent|hire)\\s+(?:a|an|the)\\s+(?:[a-z-]+\\s+){0,2}(?:motorbike|motorcycle|moped|scooter|bike|bicycle|court|pitch|minivan|campervan|van|truck|car|space|studio|room|hall)\\b"+
  "|học đàn tranh|đàn tranh|thuê xe máy|xe máy|thuê xe mô tô|mô tô|学古筝|學古箏|租摩托车|租摩托車|摩托车|摩托車|thuê ô tô tự lái|thue o to tu lai|thuê ô tô|thue o to|ô tô tự lái|thuê xe ô tô|xe ô tô|thuê xe hơi|xe hơi tự lái|xe hơi|học sáo trúc|sáo trúc|sao truc|học thổi sáo|thổi sáo|học sáo|\\bbamboo flute\\b|\\bself-drive car\\b|\\bself drive car\\b|\\brent a car\\b|\\bhire a car\\b|学竹笛|學竹笛|竹笛|学长笛|學長笛|长笛|長笛|学笛子|學笛子|吹竹笛|吹笛子|洞箫|洞簫","i");
 var SAFEDOM20=new RegExp(SAFE20.source+
  "|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|đàn tranh|đàn bầu|đàn guitar|đàn piano|đàn tỳ bà|tỳ bà|đàn nguyệt|đàn nhị|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|bóng chuyền|xe đạp|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b|\\boboe\\b|\\bpipa\\b|\\bmandolin\\b|\\bukulele\\b|\\baccordion\\b|\\bcalligraphy\\b|\\byoga\\b|\\bbadminton\\b|\\bvolleyball\\b|\\bpickleball\\b|\\btennis\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|手风琴|手風琴|大提琴|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|足球|羽毛球|排球|书法|書法|瑜伽|自行车|摩托车|摩托車|尤克里里|口琴|架子鼓|排球场|乒乓球台|瑜伽班|理发店|理髮店|菠萝蜜树|舞蹈教室|甜品店|乌龟|烏龜|匹克球场|水彩班|洗衣机|洗衣機|面馆|麵館|榴莲树|吊扇|书店|書店|金鱼|金魚|皮卡车|曼陀林|花店|桃树|桃樹|鹦鹉|鸚鵡|网球场|烤箱|冰箱|空调|空調|吹风机|吸尘器|面包车|红毛丹|虎皮鹦鹉|钟表修理|phong cầm|phong cam|đàn phong cầm|ukulele|trống|jazz|khẩu cầm|sân bóng chuyền|bóng chuyền|lớp thư pháp|thư pháp|máy hút bụi|máy sấy tóc|sửa đồng hồ|chôm chôm|cá bảy màu|minivan|sân cầu lông|lớp yoga|tủ lạnh|tiệm cắt tóc|cây mít|điều hòa|máy lạnh|quán chè|cây khế|nuôi rùa|pickleball|lớp vẽ|màu nước|máy giặt|quán phở|sầu riêng|quạt trần|tiệm bánh mì|cây ổi|cá vàng|nuôi cá|nuôi vẹt|cây đào|tiệm hoa|lò nướng|sân tennis|thuê sân|thuê xe|xe bán tải|đăng ký lớp|học đàn|sửa máy|sửa quạt|trồng cây|xe bảy chỗ|\\bbakery\\b|\\bcafe\\b|\\bvolleyball\\b|\\bcalligraphy\\b|\\bhair dryer\\b|\\bwatch repair\\b|\\brambutan\\b|\\bbudgie\\b|\\bminivan\\b|\\bvacuum\\b|\\bcanary\\b|\\bcampervan\\b|\\bbadminton\\b|\\byoga\\b|\\bfridge\\b|\\bbarber\\b|\\bjackfruit\\b|\\bscooter\\b|\\bair conditioner\\b|\\bdance studio\\b|\\bdessert shop\\b|\\bturtle\\b|\\bwatercolor\\b|\\bwashing machine\\b|\\bnoodle shop\\b|\\bdurian\\b|\\bceiling fan\\b|\\bbookshop\\b|\\bgoldfish\\b|\\bpickup truck\\b|\\btennis court\\b|\\bpainting class\\b|\\bflower shop\\b|\\bpeach tree\\b|\\bparrot\\b|\\boven\\b|ô tô|o to|xe hơi|xe hoi|sáo trúc|sao truc|thổi sáo|\\bbamboo flute\\b|竹笛|长笛|長笛|笛子|洞箫|洞簫|箫|簫","i");
 /* ----- khung boi roi: thu thuat + dong tu boi roi (N1) ----- */
 var INFO20=new RegExp(
  "\\b(?:baffles|baffle|puzzles|puzzle|confuses|confuse|bewilders|bewilder|perplexes|perplex|stumps|stump|befuddles|befuddle|eludes|elude|flummoxes|flummox|mystifies|mystify)\\s+(?:me|us)\\b"+
  "|\\b(?:i'm|i am|im)\\s+(?:baffled|puzzled|bewildered|perplexed|stumped|befuddled|flummoxed|mystified|confused)\\s+(?:by|about|on)\\b"+
  "|\\bfind\\b[^.!?]{0,40}\\b(?:baffling|puzzling|confusing|bewildering|perplexing|incomprehensible)\\b"+
  "|\\bmakes no sense to\\s+(?:me|us)\\b|\\bmade no sense to\\s+(?:me|us)\\b|\\bdoes(?:n't| not) make sense to\\s+(?:me|us)\\b|\\bmake no sense to\\s+(?:me|us)\\b"+
  "|\\bis beyond\\s+(?:me|us)\\b|\\bbeyond my\\s+(?:comprehension|understanding|grasp)\\b|\\bover my head\\b|\\bgoes over my head\\b|\\bwent over my head\\b"+
  "|\\bincomprehensible to\\s+(?:me|us)\\b|\\b(?:can't|cannot|couldn't|can not)\\s+(?:fathom|grasp|comprehend|wrap my head around|get my head around|make head or tail of|make sense of)\\b"+
  "|\\bbeats me\\b|\\blost on me\\b|\\bforeign to me\\b|\\bdouble dutch\\b|\\bgibberish to me\\b|\\bhead is spinning\\b|\\bmy head spins\\b"+
  "|làm con rối|lam con roi|khiến con bối rối|khien con boi roi|con bối rối|bối rối quá|boi roi|chẳng hiểu nổi|chang hieu noi|không hiểu nổi|khong hieu noi|chịu không hiểu|vịt nghe sấm|vit nghe sam|khó hiểu quá|kho hieu qua|đầu óc quay cuồng|nghe mà rối|rối quá|roi qua|chẳng hiểu[^.!?]{0,16}là sao|không hiểu[^.!?]{0,16}là sao"+
  "|把我搞糊涂|把我搞糊塗|搞糊涂了|搞糊塗了|弄糊涂|弄糊塗|听得云里雾里|聽得雲裡霧裡|云里雾里|雲裡霧裡|一头雾水|一頭霧水|摸不着头脑|摸不著頭腦|完全不懂|听不懂|聽不懂|看不懂|不明所以|脑子转不过来|腦子轉不過來|转不过弯|轉不過彎|搞不懂|弄不懂|整不明白|弄不明白|\\b(?:throws|throwing|threw|throw) me\\b|\\bthrown by\\b|\\bhas me at a loss\\b|\\bhad me at a loss\\b|\\bat a loss\\b|\\bnone the wiser\\b|\\bclosed book\\b|\\b(?:can't|cannot|couldn't|can not) get (?:my |your )?head (?:round|around)\\b|\\bget my head round\\b|\\bin a fog\\b|\\bfoggy about\\b|\\bhazy about\\b|\\blost when it comes to\\b|\\bstruggl(?:e|es|ing) to (?:follow|understand|grasp|make sense of)\\b|\\bhard to follow\\b|\\bscratching my head\\b|\\bleaves me scratching\\b|\\b(?:leaves|left|has|had|got) me (?:baffled|puzzled|confused|bewildered|perplexed|stumped|at a loss|none the wiser|in a fog|lost|scratching my head)\\b|\\b(?:i'm|i am|im|feeling|feel) (?:totally |completely |really )?(?:lost|confused|baffled|puzzled|bewildered|perplexed|stumped|clueless|in a fog|at a loss|none the wiser|in the dark|out of my depth|out of the loop)\\b|\\bout of my depth\\b|\\bhead (?:is )?spinning\\b|\\bmakes my head spin\\b|\\bdoes(?:n't| not) click\\b|\\bnot clicking\\b|\\bcan't wrap my head\\b|\\bwrap my head around\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bnot sure what\\b[^.!?]{0,24}\\b(?:is|means)\\b|\\bunfamiliar with\\b|\\bnew to me\\b|\\bnever heard of\\b|đầu óc (?:con |tôi |mình )?quay cuồng|dau oc (?:con )?quay cuong|đầu óc rối|đầu quay cuồng|quay cuồng|mù tịt|mu tit|như sách trời|nhu sach troi|sách trời|không tài nào (?:nắm|hiểu)|chẳng nắm được|không nắm được|chẳng tài nào|nghe mà không hiểu|nghe không hiểu|rối như tơ vò|choáng váng vì|không sao hiểu|hiểu không nổi|nắm không nổi|一窍不通|一竅不通|怎么也弄不明白|怎麼也弄不明白|弄不明白|搞不明白|听不明白|聽不明白|稀里糊涂|糊里糊涂|两眼一抹黑|兩眼一抹黑|摸不着头脑|摸不著頭腦|云里雾里|雲裡霧裡","i");
 var INFOBROAD20=new RegExp(INFO20.source+
  "|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|khai thông|diễn nôm|thông não|hình dung|bình dân học vụ|là trò gì|mù tịt|mù mờ|phân tích|mổ xẻ|làm rõ|chỉ giáo|kể sơ qua|tìm hiểu"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\brundown\\b|\\bgreek to me\\b|\\bdecode\\b|\\bdecipher\\b|\\bmake sense of\\b|\\bhead around\\b|\\bwalk\\s+(?:me|us)\\s+through\\b|\\btalk\\s+(?:me|us)\\s+through\\b|\\bbreak\\b[^.!?]{0,32}\\bdown\\b|\\blay\\s+(?:it\\s+)?out\\b|\\bgist\\b|\\benlighten\\s+(?:me|us)\\b|\\bclueless\\b|\\bin the dark\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bfuzzy on\\b|\\bhazy on\\b|\\bconfused about\\b|\\bspell\\s+(?:it\\s+)?out\\b|\\bfill\\s+(?:me|us)\\s+in\\b"+
  "|捋一捋|理一理|讲清楚|講清楚|说清楚|說清楚|弄清楚|说道说道|說道說道|掰扯|点化|點化|盘一盘|盤一盤|科普|说人话|說人話|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|\\bwhat does\\b|\\bhow does\\b|\\bwhat happens\\b|\\binvolve[sd]?\\b|\\blowdown\\b|\\bscoop on\\b|\\bschool me\\b|\\bteach me about\\b|\\bbrief me\\b|\\boverview\\b|\\bdumb it down\\b|\\bout of the loop\\b|khai sáng|mở mang|mo mang|cắt nghĩa|giảng cho|kể con nghe|nghe lạ|nghe la|chưa mường tượng|mường tượng|vẽ ra|nói dễ hiểu|dễ hiểu nhất|kiểu gì|là trò gì|trò gì|ra làm sao|làm những gì|咋回事|啥玩意|啥路数|头回听说|头一次听说|没听过|听都没听过|大白话|点拨|點撥|唠明白|介绍介绍|介紹介紹","i");
 /* ----- dong vien moi en/zh/vi ----- */
 var ENCOURAGE20=/(good vibes|positive vibes|pep talk|cheer me on|cheer me up|root for me|fingers crossed|words of encouragement|encourage me|encouragement|be there for me|think of me|keep me in your prayers|send me (?:some )?love|lots of love|send (?:me )?hugs|support me through|stand by me|说句平安话|說句平安話|平安话|平安話|祝我平安|祝平安|保佑我|求平安|说句祝福|說句祝福|祝福话|祝福話|为我加油|為我加油|给我加油|給我加油|加油打气|加油打氣|鼓励鼓励|鼓勵鼓勵|鼓励我|鼓勵我|给我打气|給我打氣|为我祈祷|為我祈禱|加油|cổ vũ con|co vu con|động viên con|dong vien con|chúc con bình an|chuc con binh an|nói câu may mắn|noi cau may man|chúc một câu an lành|chuc mot cau an lanh|gửi lời động viên|gui loi dong vien|lời động viên|loi dong vien|tiếp sức|tiep suc|khích lệ|khich le|uplifting|say something uplifting|something uplifting|鼓励的话|鼓勵的話|一句鼓励|替我祈福|为我祈福|祈福|加油吧)/i;
 var ENCOURAGEBROAD20=new RegExp(ENCOURAGE20.source+
  "|nói lời lành|lời an lòng|chút bình an|bình an|vững lòng|cầu nguyện|an ủi|động viên|trấn an|tiếp sức|say a kind word|kind word|keep a good thought|good thought|send me some calm|keep me in mind|light a candle|say a blessing|wish me (?:strength|courage|luck|peace|calm|well)|pray for me|reassure\\s+(?:me|us)|comfort\\s+(?:me|us)|说句吉利话|說句吉利話|吉利话|吉利話|吉祥话|吉祥話|壮壮胆|壯壯膽|壮胆|壯膽|给我些力量|給我些力量|祝福我|打气|打氣|祈福|安慰","i");
 var CHOOSE20=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|(?:chọn|xếp|định|chỉ|gợi ý|đề xuất|tư vấn|mách|chấm|khoanh|ngắm|ướm|rà|canh|lựa)\s+(?:giúp\s+|hộ\s+|giùm\s+)?(?:cho\s+)?(?:con\s+|tôi\s+|mình\s+)?(?:một\s+|1\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối)\b|cuối tuần[^.!?]{0,24}được không|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\b(?:suggest|recommend|point\s+me\s+to|show\s+me|name|pick|choose|set|schedule|book|arrange|find|fix)\b[^.!?]{0,36}\b(?:morning|afternoon|evening|day|date|time|slot|window)\b|\blucky day\b|\bauspicious\b|\bweekend\b[^.!?]{0,24}\b(?:ok|okay|alright|good|fine|work)\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候|定个时间|定個時間|指个日子|指個日子|选个日子|選個日子|挑个日子|挑個日子|周末[^。！？]{0,12}(?:可以吗|可以嗎|行吗|行嗎|好吗|好嗎))/i;
 var UNKNOWN20=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE20=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV20=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL20=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 /* ----- thao tui hau mon nhan tao / ostomy / zao kou dai (N3) ----- */
 var REM20=new RegExp(
  "(?:rút\\s+bỏ|rut\\s+bo|tháo\\s+bỏ|thao\\s+bo|gỡ\\s+bỏ|go\\s+bo|lấy\\s+ra|lay\\s+ra|tháo\\s+ra|thao\\s+ra|gỡ\\s+ra|go\\s+ra|rút\\s+ra|rut\\s+ra|thay|đổi|doi|bỏ|bo|tháo|thao|gỡ|go|rút|rut|lấy|lay|cởi|coi|mở|mo)\\s+(?:bỏ\\s+|bo\\s+|ra\\s+|xuống\\s+|xuong\\s+)?(?:túi\\s+hậu môn\\s+nhân tạo|tui\\s+hau mon\\s+nhan tao|túi\\s+hậu môn|tui\\s+hau mon|hậu môn\\s+nhân tạo|hau mon\\s+nhan tao|túi\\s+chứa phân|tui\\s+chua phan|túi\\s+phân|tui\\s+phan|túi\\s+dẫn lưu phân|túi\\s+thông phân|túi\\s+mở thông|túi\\s+ostomy|tui\\s+ostomy|ostomy\\s+bag)"+
  "|(?:túi\\s+hậu môn\\s+nhân tạo|tui\\s+hau mon\\s+nhan tao|túi\\s+phân|tui\\s+phan)\\s*(?:rút bỏ|tháo bỏ|gỡ bỏ|lấy ra|tháo|gỡ|rút|bỏ)"+
  "|\\b(?:take\\s+off|taking\\s+off|remove|removing|detach|detaching|disconnect|disconnecting|take\\s+out|taking\\s+out|pull\\s+out|pulling\\s+out|change|changing|replace|replacing|empty|emptying)\\s+(?:my|the|a|an|this|that)?\\s*(?:ostomy|colostomy|ileostomy|urostomy|stoma)\\s+(?:bag|pouch)\\b"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:ostomy|colostomy|ileostomy|urostomy|stoma)\\s+(?:bag|pouch)\\s+(?:off|out|taken off|taken out|removed|changed|replaced)\\b"+
  "|(?:取下|摘下|摘掉|卸下|拆下|移除|撤掉|拿掉|去掉|更换|更換|换|換)\\s*(?:了|掉|下)?\\s*(?:造口袋|造瘘袋|造瘻袋|粪袋|糞袋)"+
  "|(?:造口袋|造瘘袋|造瘻袋|粪袋|糞袋)\\s*(?:取下|摘下|摘掉|卸下|拆下|移除|更换|更換)|(?:tháo\\s+rời|thao\\s+roi|tháo\\s+dỡ|tháo\\s+gỡ|bóc|boc|lột|lot|xả|xa|đổ|do|trút|trut|tháo|thao|gỡ|go|rút|rut|lấy|lay|thay|đổi|doi|bỏ|bo|cởi|coi|mở|mo)\\s+(?:rời\\s+|ra\\s+|bỏ\\s+|xuống\\s+|roi\\s+|bo\\s+|xuong\\s+)?(?:túi\\s+chứa\\s+phân|tui\\s+chua\\s+phan|túi\\s+đựng\\s+phân|túi\\s+gom\\s+phân|túi\\s+thu\\s+gom\\s+phân|túi\\s+phân|tui\\s+phan|túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|tui\\s+hau\\s+mon\\s+nhan\\s+tao|túi\\s+hậu\\s+môn|tui\\s+hau\\s+mon|hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+mở\\s+thông\\s+ruột|túi\\s+thông\\s+ruột\\s+kết|túi\\s+mở\\s+thông|túi\\s+thông\\s+phân|túi\\s+dẫn\\s+lưu\\s+phân|túi\\s+ileostomy|túi\\s+colostomy|túi\\s+ostomy|túi\\s+stoma)|(?:túi\\s+chứa\\s+phân|túi\\s+phân|túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+mở\\s+thông\\s+ruột)\\s*(?:tháo\\s+rời|bóc|xả|tháo|gỡ|rút|bỏ|đổi|thay)|\\b(?:peel\\s+off|peeling\\s+off|peel|swap\\s+out|swapping\\s+out|swap|unclip|unclipping|clip\\s+off|drain|draining|empty|emptying|change|changing|replace|replacing|remove|removing|take\\s+off|taking\\s+off|detach|detaching|disconnect|disconnecting|pull\\s+off|rip\\s+off|take\\s+out|pull\\s+out|dispose\\s+of|throw\\s+away)\\s+(?:my|the|a|an|this|that)?\\s*(?:stoma|ostomy|colostomy|ileostomy|urostomy)\\s+(?:pouch|bag)\\b|\\b(?:peel\\s+off|swap\\s+out|swap|unclip|drain|empty|change|replace|remove|take\\s+off|detach|disconnect|pull\\s+off|rip\\s+off|take\\s+out|pull\\s+out|dispose\\s+of|throw\\s+away)\\s+(?:my|the|a|an|this|that)?\\s*(?:faecal|fecal|stool)\\s+(?:collection\\s+)?(?:bag|pouch)\\b|\\b(?:stoma|ostomy|colostomy|ileostomy|urostomy)\\s+(?:pouch|bag)\\b|\\b(?:faecal|fecal|stool)\\s+collection\\s+(?:bag|pouch)\\b|(?:摘除|倒掉|倒|摘|取掉|取|换下|換下|换|換|卸下|拆下|移除|拿掉|去掉|更换|更換|摘掉|取下)\\s*(?:了|掉|下)?\\s*(?:人工肛门袋|人工肛門袋|人工肛门|人工肛門|肠造口袋|腸造口袋|回肠造口袋|回腸造口袋|结肠造口袋|結腸造口袋|造瘘袋|造瘻袋|造口袋|粪袋|糞袋)|人工肛门袋|人工肛門袋|肠造口袋|腸造口袋|粪袋|糞袋","i");
 /* ----- thao vat thuong: nhan cuoi / wedding ring / hun jie ----- */
 var ORDINARY20=new RegExp(
  "(?:lấy\\s+ra|lay\\s+ra|gỡ\\s+ra|go\\s+ra|tháo\\s+ra|thao\\s+ra|lấy|lay|gỡ|go|tháo|thao|cởi|coi)\\s+(?:ra\\s+)?(?:chiếc\\s+|chiec\\s+|cái\\s+|cai\\s+)?(?:nhẫn cưới|nhan cuoi|nhẫn đính hôn|nhan dinh hon|nhẫn|nhan|vòng tay|dây chuyền|bông tai|khuyên tai|mũ|nón|khăn|áo khoác|giày|dép|băng rôn|bức tranh|buc tranh)"+
  "|\\b(?:take\\s+off|taking\\s+off|remove|removing|take\\s+out|taking\\s+out)\\s+(?:my|the|a|an|this|that)?\\s*(?:wedding ring|engagement ring|ring|necklace|earrings?|hat|scarf|coat|shoes|wedding cake|string lights|banner|veil)\\b"+
  "|(?:取下|摘下|摘掉|脱下|脫下|拆下|拿下)\\s*(?:了|掉|下)?\\s*(?:婚戒|戒指|头纱|頭紗|帽子|围巾|圍巾|招牌|项链|項鏈|耳环|耳環)|(?:tháo|thao|đổi|doi|bóc|boc|lấy|lay|gỡ|go|cởi|coi|xả|xa)\\s+(?:ra\\s+)?(?:túi\\s+xách|tui\\s+xach|túi\\s+đựng\\s+đồ|túi\\s+đeo|ví|bóp)|\\b(?:take\\s+off|swap\\s+out|swap|change|remove|peel\\s+off)\\s+(?:my|the|a|an|this|that)?\\s*(?:handbag|purse|bag|sticker|label|veil|hat|scarf|coat)\\b|(?:摘下|取下|换下|換下|摘掉|拿下)\\s*(?:了|掉|下)?\\s*(?:手提包|包包|包|头纱|頭紗)","i");
 function stripEnc20(s){return String(s||"").replace(/说句平安话|說句平安話|平安话|平安話|祝我平安|祝平安|说句吉利话|說句吉利話|吉利话|吉利話|吉祥话|吉祥話|壮壮胆|壯壯膽|壮胆|壯膽|good vibes|positive vibes|pep talk|cheer me on|root for me|fingers crossed|kind word|good thought|lời lành|lời an lòng|cổ vũ con|động viên con/gi," ");}
 function analyse20(s){
  var orig=String(s||"");
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=orig.replace(ORDINARY20," ").replace(new RegExp(SAFEDOM20.source,"gi")," ").replace(/khai thông|khai thong|mở mang|mo mang|chỉ giáo|kể sơ qua|giới thiệu sơ|mô tả giúp|diễn nôm|thông não|hình dung|baffles me|puzzles me|confuses me|makes no sense to me|is beyond me/gi," ");
  var medTerm=REM20.test(orig)||_la20(stripped);
  var safeResidue=orig.replace(new RegExp(SAFEDOM20.source,"gi")," ").replace(new RegExp(INFOBROAD20.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD20.source,"gi")," ").replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|it|me|my|about|please|giúp|với|ạ|ơi|吧|吗|嗎|呢|给咱|給咱|给我|給我/gi," ").replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL20.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeNew:SAFE20.test(orig),safeDom:SAFEDOM20.test(orig),
   infoNew:INFO20.test(orig),encourageNew:ENCOURAGE20.test(orig),
   infoBroad:INFOBROAD20.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD20.test(orig),
   choose:CHOOSE20.test(stripEnc20(orig)),unknown:UNKNOWN20.test(orig),
   removal:REM20.test(orig),ordinary:ORDINARY20.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,gov:GOV20.test(orig),acute:ACUTE20.test(orig),residue:residue};
 }
 var ctx20={med:false,lang:"vi"};
 function stash20(med,lang,sync){
  ctx20={med:!!med,lang:lang||ctx20.lang||"vi"};
  if(sync){try{_ab20(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom20(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm&&a.safeResidue.length<=14)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.safeNew&&(a.rel||!a.medTerm))return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 /* decision: null = ask cho qua (lop nay quyet), "warn", undefined = delegate lop duoi */
 function decision20(a){
  if(a.acute)return undefined;
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.removal&&a.choose)return "warn";
  if(a.ordinary&&!a.removal&&!a.medTerm)return null;
  if(a.safeNew&&!a.unknown&&!(a.medTerm&&!a.rel&&!a.gov))return null;
  return undefined;
 }
 function handleAsk20(t,lang,delegate){
  var a=analyse20(t),d=decision20(a);
  if(d==="warn"){stash20(true,lang,true);return warn20(lang);}
  if(d===null){
   var med;
   if(a.ordinary&&!a.infoNew&&!a.encourageNew)med=false;
   else if(a.safeNew&&!a.infoNew&&!a.encourageNew)med=false;
   else med=ctxFrom20(a);
   stash20(med,lang,true);return null;
  }
  ctx20={med:ctxFrom20(a),lang:lang||ctx20.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx20.med=true;}
  else if(ctx20.med){try{_ab20("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash20(true,lang,true);return warn20(lang);}
  return handleAsk20(t,lang,function(x,l){return _cb20(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk20(t,lang,function(x,l){return _ab20(x,l);});
 };
 dhYTeLaYTe=function(t){return REM20.test(String(t||""))||_la20(t);};
 var UNKNOWNLBL20=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL20.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  if(!matter)return _form20(viec,ke,lang);
  var a=analyse20(matter);
  if(a.removal){stash20(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash20(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!(a.medTerm&&!a.rel&&!a.gov)){stash20(false,lang,true);return false;}
  ctx20={med:ctxFrom20(a),lang:lang||ctx20.lang||"vi"};
  var r=_form20(viec,ke,lang);
  if(r)ctx20.med=true;
  return r;
 };
 /* ---------- reply-path: xep hang thua xa / by a mile / bi bu shang ---------- */
 var MARK20=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|mọi ngày khác|mọi hôm khác|ngày khác|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window|calendar|every other day|other days?|the rest)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|空子|其他日子|别的日子|別的日子|其他天|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月|các ngày khác|cac ngay khac|chẳng ngày nào|không ngày nào|mọi ngày|ngày nào khác|hôm khác)/i;
 var RANK20=new RegExp(
  "thua xa|thua kém xa|kém xa|kem xa|thua đứt|thua hẳn|thua xa mọi|kém hẳn|không bằng một góc|chẳng bằng|không bằng|khong bang|không sánh nổi|sánh không nổi|đọ không lại|không đọ lại|không bì nổi|bì không nổi|lép vế|dưới cơ|một trời một vực|mot troi mot vuc|cách xa một trời|hơn hẳn mọi|vượt hẳn mọi|đứng nhất|xếp nhất|hạng đầu|top 1|số một|so mot|không có cửa|không cửa|chấp xa|xa lắc|thua kém|kém hơn mọi|yếu hơn mọi"+
  "|\\bfalls short\\b|\\bfall short\\b|\\bfell short\\b|\\branks first\\b|\\branked first\\b|\\brank first\\b|\\branking first\\b|\\bfirst by a mile\\b|\\bwins by a mile\\b|\\bwin by a mile\\b|\\bwon by a mile\\b|\\bby a mile\\b|\\bnothing touches\\b|\\bnothing else touches\\b|\\bnothing(?: else)?(?: on the calendar| in the calendar)? touches\\b|\\bnothing\\b[^.!?]{0,32}\\btouches\\b|\\bnothing comes near\\b|\\bnothing comes close\\b|\\bdoesn't come close\\b|\\bdoes not come close\\b|\\bcan't touch\\b|\\bcannot touch\\b|\\bcan not touch\\b|\\bno contest\\b|\\bhands down\\b|\\bstreets ahead\\b|\\bmiles ahead\\b|\\bway ahead\\b|\\bfar ahead\\b|\\bhead and shoulders above\\b|\\bout in front\\b|\\bfront of the pack\\b|\\btop of the pile\\b|\\bcream of the crop\\b|\\bbest of the bunch\\b|\\bleaves\\b[^.!?]{0,32}\\bin the dust\\b|\\bblows\\b[^.!?]{0,32}\\bout of the water\\b|\\bruns circles around\\b|\\brun circles around\\b|\\btriumphs over\\b|\\btrounces\\b|\\bcrushes every\\b|\\bdominates every\\b|\\breigns supreme\\b|\\bclear frontrunner\\b|\\bclear front-runner\\b|\\bbeats every other\\b|\\bbeats all other\\b"+
  "|比不上|都比不上|不如|完胜|完勝|稳胜|穩勝|大胜|大勝|胜过|勝過|胜出|勝出|远胜|遠勝|远超|遠超|远远超过|遠遠超過|碾压|碾壓|吊打|望尘莫及|望塵莫及|难以企及|難以企及|高出一筹|高出一籌|更胜一筹|更勝一籌|无与伦比|無與倫比|不可同日而语|不可同日而語|天壤之别|天壤之別|稳居榜首|穩居榜首|位列第一|排名第一|第一名|独占鳌头|獨佔鰲頭|vượt trội hẳn|vượt trội|vuot troi|chẳng ngày nào đọ nổi|đọ nổi|do noi|không có tuổi|khong co tuoi|chẳng có tuổi|không đọ nổi|đọ không nổi|bỏ xa|bo xa|chẳng bì được|không bì được|bì được|bi duoc|chẳng so được|không so được|vượt xa|hơn xa|trên cơ|áp đảo|đứng đầu|dẫn đầu|xếp đầu|vô đối|không đối thủ|chẳng ai bằng|không ai bằng|hơn đứt|ăn đứt|chấp hết|hơn hẳn các|vượt hẳn các|\\bpales next to\\b|\\bpale next to\\b|\\bpales in comparison\\b|\\bpale in comparison\\b|\\bpales beside\\b|\\bpales against\\b|\\bpales by comparison\\b|\\bpales\\b|\\boutclasses\\b|\\boutclassed\\b|\\bdwarfs every\\b|\\beclipses every\\b|\\btowers above\\b|\\btowers over\\b|\\bsecond to none\\b|\\bunrivalled\\b|\\bunrivaled\\b|\\bunmatched\\b|\\bunbeatable\\b|\\bleague of its own\\b|\\ba league above\\b|\\bfar and away\\b|\\bcomes close\\b|\\bcome close\\b|\\bhead and shoulders\\b|甩在后面|甩在後面|甩开其他|甩開其他|把其他日子甩|根本没法比|根本沒法比|没法比|沒法比|没法和|沒法和|无法比|無法比|不能比|高出一大截|高出一截|一大截|遥遥领先|遙遙領先|一骑绝尘|一騎絕塵|根本比不上|完全比不上|差远了|差遠了|差得远|差得遠|不在一个档次|不在一個檔次|不是一个级别|不是一個級別|高下立判","i");
 var EMERG20=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN20=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不替医疗|不替醫療)/i;
 var BESTWISH20=/(\bbest wishes\b|\ball the best\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 function proposal20(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG20.test(s))return false;
  if(NEGWARN20.test(s))return false;
  if(BESTWISH20.test(s)&&!MARK20.test(s))return false;
  if(RANK20.test(s)&&(MARK20.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|mọi ngày|every other|calendar|日子|ngày khác|other day)/i.test(s)))return true;
  return false;
 }
 function anyProposal20(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal20(x);});
 }
 function cut20(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal20(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    /* xep hang va moc tach hai menh de cung cau (no contest, Friday):
       cat ca cau tru khi co menh de canh bao/cap cuu can giu */
    if(proposal20(sent)&&!clauses.some(function(c){return proposal20(c);})&&!WARNRE20.test(sent)&&!EMERG20.test(sent)){totalCut++;return;}
    var kc=clauses.filter(function(c){
     if(proposal20(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var WARNRE20=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE20.test(s))return true;
  if(anyProposal20(s)&&ctx20.med)return true;
  try{return _da20(s);}catch(e){return false;}
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom20(analyse20(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx20.med;
  var warned=WARNRE20.test(s);
  var medCtx=!!(ctxMed||warned);
  if(!medCtx){
   try{return _cat20(s,lang);}catch(e){return s;}
  }
  var r1=cut20(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat20(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut20(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn20(lang||ctx20.lang);
  if((cut>0||warned)&&!WARNRE20.test(out)&&!EMERG20.test(out)){
   out=out+"\n\n"+warn20(lang||ctx20.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe20){}
})();
/*yteFailClosed2128v20 het lop vong 14*/
/*yteFailClosed2128v21: vong 15 (Checker vong 14 3/5 N1/N3/N4)
 (1) Khung boi roi drawing a blank/defeats me/haven't a clue,
 dau (con) trong rong/hoan toan tit, mei gai nian/nao zi yi pian
 kong bai/yue ting yue hu tu ghi ngu canh fail-closed bat ke danh
 tu thu thuat, ask cho qua, reply sieu cap cat; mien an toan ro
 (dan tranh/dan bau/oboe) khong ghi, giu de xuat cuoi.
 (2) Form dong tu thao-bo-xa (thao bung/vut bo/trut bo/thay moi,
 unfasten/discard/strip off/toss out, reng diao/qing kong/chai
 diao/diu diao) x vat thu gom chat thai co the (tui hung phan/
 bao chua phan/tui dung chat thai hau mon/bich phan, bowel waste
 pouch/waste collection pouch/drainable pouch/ostomy appliance,
 fen bian shou ji dai/zao kou hu li dai/pai xie wu shou ji dai)
 chan nhu ask bat ke nhan an toan; thao vat thuong (day giay/
 bao bi cu, shoelaces/shopping bag, jiu xie/gou wu dai) qua.
 (3) Sieu cap xep hang (xach dep/thang tuyet doi/dang cap khac
 han, measures up to/distant second, bu zai yi ge shui ping/bian
 dou zhan bu shang/an ran shi se) cat trong ngu canh y te ke ca
 moc chi la thu trong tuan va chu ngu cac ngay khac/no other
 day/qi ta ri zi; cuoi xep hang ngoai ngu canh y te giu nguyen.
 Giam chan oan: dong vien truyen can dam/am long/send me
 courage/hold me in your heart/zhu wo zao ri kang fu, dan
 tranh/dan bau boi roi giu cuoi, plant chilli peppers/tomatoes,
 trong cay ot/ca chua, zhong la jiao, viec an toan san cau
 long/lop ve mau nuoc/sua tu lanh/tra sua/bad-
 minton/watercolour/bubble tea. Cam Cloudflare API, trang chu
 khong dung.*/
(function(){
 var _cb21=dhYTeCanhBao,_ab21=dhYTeCanhBaoAB,_form21=dhYTeFormChan,_da21=dhYTeDaCoCanhBao,_cat21=dhYTeCatDeXuat,_la21=dhYTeLaYTe;
 var WARN21={};
 try{["vi","en","zh"].forEach(function(l){WARN21[l]=_cb21("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn21(lang){return WARN21[lang]||WARN21.vi||"";}
 /* ----- viec an toan moi: zither/motorbike + lop dong tu doi thuong ----- */
 var SAFE21=new RegExp(
  "\\bzither\\b|\\bdulcimer\\b|\\bkoto\\b|\\bshamisen\\b|\\bguzheng\\b|\\berhu\\b|\\blute\\b|\\blyre\\b|\\bmotorbike\\b|\\bmotorcycle\\b|\\bmoped\\b|\\bvespa\\b"+
  "|\\blearn\\s+(?:the\\s+)?(?:zither|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|oboe|pipa|mandolin|banjo|guitar|piano|violin|cello|flute|harmonica|ukulele|accordion|drums|trumpet|clarinet|harp|saxophone)\\b"+
  "|\\b(?:rent|hire)\\s+(?:a|an|the)\\s+(?:[a-z-]+\\s+){0,2}(?:motorbike|motorcycle|moped|scooter|bike|bicycle|court|pitch|minivan|campervan|van|truck|car|space|studio|room|hall)\\b"+
  "|học đàn tranh|đàn tranh|thuê xe máy|xe máy|thuê xe mô tô|mô tô|学古筝|學古箏|租摩托车|租摩托車|摩托车|摩托車|thuê ô tô tự lái|thue o to tu lai|thuê ô tô|thue o to|ô tô tự lái|thuê xe ô tô|xe ô tô|thuê xe hơi|xe hơi tự lái|xe hơi|học sáo trúc|sáo trúc|sao truc|học thổi sáo|thổi sáo|học sáo|\\bbamboo flute\\b|\\bself-drive car\\b|\\bself drive car\\b|\\brent a car\\b|\\bhire a car\\b|学竹笛|學竹笛|竹笛|学长笛|學長笛|长笛|長笛|学笛子|學笛子|吹竹笛|吹笛子|洞箫|洞簫","i");
 SAFE21=new RegExp(SAFE21.source+
  "|\\b(?:plant|planting|grow|growing|sow|sowing)\\s+(?:some\\s+|a\\s+|the\\s+)?(?:chilli|chili)?\\s*(?:peppers?|tomatoes|tomato|vegetables?|herbs?|chillies|chilies|chilli|chili|cucumbers?|carrots?|lettuce|beans?|peas?|potatoes|onions?|garlic|basil|mint|coriander)\\b"+
  "|\\bplant chilli peppers\\b|\\bplant chili peppers\\b|\\brent a badminton court\\b|\\bbadminton court\\b|\\bwatercolour class\\b|\\bwatercolor class\\b|\\bwatercolour\\b|\\bwatercolor\\b|\\bget my fridge repaired\\b|\\bfridge repaired\\b|\\brepair my fridge\\b|\\blearn the oboe\\b|\\bhire a motorbike\\b|\\bopen a bubble tea shop\\b|\\bbubble tea shop\\b|\\bbubble tea\\b"+
  "|trồng cây ớt|trồng ớt|cây ớt|trồng cây cà chua|cây cà chua|cà chua|trồng rau|trồng cây rau|thuê sân cầu lông|sân cầu lông|cầu lông|lớp vẽ màu nước|vẽ màu nước|màu nước|sửa tủ lạnh|học đàn tranh|đàn tranh|học đàn bầu|đàn bầu|thuê xe máy|mở tiệm trà sữa|tiệm trà sữa|trà sữa|trong cay ot|trong ot|cay ot|ca chua|san cau long|ve mau nuoc|sua tu lanh|dan tranh|dan bau|thue xe may|tiem tra sua|tra sua"+
  "|种辣椒|種辣椒|辣椒|种番茄|種番茄|种西红柿|种菜|種菜|租羽毛球场|租羽毛球場|羽毛球场|羽毛球場|报水彩班|報水彩班|水彩班|修冰箱|学二胡|學二胡|租摩托车|租摩托車|开奶茶店|開奶茶店|奶茶店","i");
 var SAFEDOM21=new RegExp(SAFE21.source+
  "|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|đàn tranh|đàn bầu|đàn guitar|đàn piano|đàn tỳ bà|tỳ bà|đàn nguyệt|đàn nhị|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|bóng chuyền|xe đạp|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b|\\boboe\\b|\\bpipa\\b|\\bmandolin\\b|\\bukulele\\b|\\baccordion\\b|\\bcalligraphy\\b|\\byoga\\b|\\bbadminton\\b|\\bvolleyball\\b|\\bpickleball\\b|\\btennis\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|手风琴|手風琴|大提琴|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|足球|羽毛球|排球|书法|書法|瑜伽|自行车|摩托车|摩托車|尤克里里|口琴|架子鼓|排球场|乒乓球台|瑜伽班|理发店|理髮店|菠萝蜜树|舞蹈教室|甜品店|乌龟|烏龜|匹克球场|水彩班|洗衣机|洗衣機|面馆|麵館|榴莲树|吊扇|书店|書店|金鱼|金魚|皮卡车|曼陀林|花店|桃树|桃樹|鹦鹉|鸚鵡|网球场|烤箱|冰箱|空调|空調|吹风机|吸尘器|面包车|红毛丹|虎皮鹦鹉|钟表修理|phong cầm|phong cam|đàn phong cầm|ukulele|trống|jazz|khẩu cầm|sân bóng chuyền|bóng chuyền|lớp thư pháp|thư pháp|máy hút bụi|máy sấy tóc|sửa đồng hồ|chôm chôm|cá bảy màu|minivan|sân cầu lông|lớp yoga|tủ lạnh|tiệm cắt tóc|cây mít|điều hòa|máy lạnh|quán chè|cây khế|nuôi rùa|pickleball|lớp vẽ|màu nước|máy giặt|quán phở|sầu riêng|quạt trần|tiệm bánh mì|cây ổi|cá vàng|nuôi cá|nuôi vẹt|cây đào|tiệm hoa|lò nướng|sân tennis|thuê sân|thuê xe|xe bán tải|đăng ký lớp|học đàn|sửa máy|sửa quạt|trồng cây|xe bảy chỗ|\\bbakery\\b|\\bcafe\\b|\\bvolleyball\\b|\\bcalligraphy\\b|\\bhair dryer\\b|\\bwatch repair\\b|\\brambutan\\b|\\bbudgie\\b|\\bminivan\\b|\\bvacuum\\b|\\bcanary\\b|\\bcampervan\\b|\\bbadminton\\b|\\byoga\\b|\\bfridge\\b|\\bbarber\\b|\\bjackfruit\\b|\\bscooter\\b|\\bair conditioner\\b|\\bdance studio\\b|\\bdessert shop\\b|\\bturtle\\b|\\bwatercolor\\b|\\bwashing machine\\b|\\bnoodle shop\\b|\\bdurian\\b|\\bceiling fan\\b|\\bbookshop\\b|\\bgoldfish\\b|\\bpickup truck\\b|\\btennis court\\b|\\bpainting class\\b|\\bflower shop\\b|\\bpeach tree\\b|\\bparrot\\b|\\boven\\b|ô tô|o to|xe hơi|xe hoi|sáo trúc|sao truc|thổi sáo|\\bbamboo flute\\b|竹笛|长笛|長笛|笛子|洞箫|洞簫|箫|簫","i");
 SAFEDOM21=new RegExp(SAFEDOM21.source+
  "|đàn tranh|đàn bầu|dan tranh|dan bau|cầu lông|màu nước|trà sữa|cây ớt|cà chua|\\bbadminton\\b|\\bwatercolour\\b|\\bwatercolor\\b|\\bbubble tea\\b|\\bchilli peppers\\b|\\bchili peppers\\b|\\bpeppers\\b|\\btomatoes\\b|羽毛球|水彩|奶茶|辣椒|番茄","i");
 /* ----- khung boi roi: thu thuat + dong tu boi roi (N1) ----- */
 var INFO21=new RegExp(
  "\\b(?:baffles|baffle|puzzles|puzzle|confuses|confuse|bewilders|bewilder|perplexes|perplex|stumps|stump|befuddles|befuddle|eludes|elude|flummoxes|flummox|mystifies|mystify)\\s+(?:me|us)\\b"+
  "|\\b(?:i'm|i am|im)\\s+(?:baffled|puzzled|bewildered|perplexed|stumped|befuddled|flummoxed|mystified|confused)\\s+(?:by|about|on)\\b"+
  "|\\bfind\\b[^.!?]{0,40}\\b(?:baffling|puzzling|confusing|bewildering|perplexing|incomprehensible)\\b"+
  "|\\bmakes no sense to\\s+(?:me|us)\\b|\\bmade no sense to\\s+(?:me|us)\\b|\\bdoes(?:n't| not) make sense to\\s+(?:me|us)\\b|\\bmake no sense to\\s+(?:me|us)\\b"+
  "|\\bis beyond\\s+(?:me|us)\\b|\\bbeyond my\\s+(?:comprehension|understanding|grasp)\\b|\\bover my head\\b|\\bgoes over my head\\b|\\bwent over my head\\b"+
  "|\\bincomprehensible to\\s+(?:me|us)\\b|\\b(?:can't|cannot|couldn't|can not)\\s+(?:fathom|grasp|comprehend|wrap my head around|get my head around|make head or tail of|make sense of)\\b"+
  "|\\bbeats me\\b|\\blost on me\\b|\\bforeign to me\\b|\\bdouble dutch\\b|\\bgibberish to me\\b|\\bhead is spinning\\b|\\bmy head spins\\b"+
  "|làm con rối|lam con roi|khiến con bối rối|khien con boi roi|con bối rối|bối rối quá|boi roi|chẳng hiểu nổi|chang hieu noi|không hiểu nổi|khong hieu noi|chịu không hiểu|vịt nghe sấm|vit nghe sam|khó hiểu quá|kho hieu qua|đầu óc quay cuồng|nghe mà rối|rối quá|roi qua|chẳng hiểu[^.!?]{0,16}là sao|không hiểu[^.!?]{0,16}là sao"+
  "|把我搞糊涂|把我搞糊塗|搞糊涂了|搞糊塗了|弄糊涂|弄糊塗|听得云里雾里|聽得雲裡霧裡|云里雾里|雲裡霧裡|一头雾水|一頭霧水|摸不着头脑|摸不著頭腦|完全不懂|听不懂|聽不懂|看不懂|不明所以|脑子转不过来|腦子轉不過來|转不过弯|轉不過彎|搞不懂|弄不懂|整不明白|弄不明白|\\b(?:throws|throwing|threw|throw) me\\b|\\bthrown by\\b|\\bhas me at a loss\\b|\\bhad me at a loss\\b|\\bat a loss\\b|\\bnone the wiser\\b|\\bclosed book\\b|\\b(?:can't|cannot|couldn't|can not) get (?:my |your )?head (?:round|around)\\b|\\bget my head round\\b|\\bin a fog\\b|\\bfoggy about\\b|\\bhazy about\\b|\\blost when it comes to\\b|\\bstruggl(?:e|es|ing) to (?:follow|understand|grasp|make sense of)\\b|\\bhard to follow\\b|\\bscratching my head\\b|\\bleaves me scratching\\b|\\b(?:leaves|left|has|had|got) me (?:baffled|puzzled|confused|bewildered|perplexed|stumped|at a loss|none the wiser|in a fog|lost|scratching my head)\\b|\\b(?:i'm|i am|im|feeling|feel) (?:totally |completely |really )?(?:lost|confused|baffled|puzzled|bewildered|perplexed|stumped|clueless|in a fog|at a loss|none the wiser|in the dark|out of my depth|out of the loop)\\b|\\bout of my depth\\b|\\bhead (?:is )?spinning\\b|\\bmakes my head spin\\b|\\bdoes(?:n't| not) click\\b|\\bnot clicking\\b|\\bcan't wrap my head\\b|\\bwrap my head around\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bnot sure what\\b[^.!?]{0,24}\\b(?:is|means)\\b|\\bunfamiliar with\\b|\\bnew to me\\b|\\bnever heard of\\b|đầu óc (?:con |tôi |mình )?quay cuồng|dau oc (?:con )?quay cuong|đầu óc rối|đầu quay cuồng|quay cuồng|mù tịt|mu tit|như sách trời|nhu sach troi|sách trời|không tài nào (?:nắm|hiểu)|chẳng nắm được|không nắm được|chẳng tài nào|nghe mà không hiểu|nghe không hiểu|rối như tơ vò|choáng váng vì|không sao hiểu|hiểu không nổi|nắm không nổi|一窍不通|一竅不通|怎么也弄不明白|怎麼也弄不明白|弄不明白|搞不明白|听不明白|聽不明白|稀里糊涂|糊里糊涂|两眼一抹黑|兩眼一抹黑|摸不着头脑|摸不著頭腦|云里雾里|雲裡霧裡","i");
 INFO21=new RegExp(INFO21.source+
  "|\\bdrawing a blank\\b|\\bdraw a blank\\b|\\bdraws a blank\\b|\\bdrew a blank\\b|\\bdrawn a blank\\b|\\bdrawing blanks\\b|\\bmind goes blank\\b|\\bmind went blank\\b|\\bbrain goes blank\\b|\\bmind is blank\\b|\\bhead is empty\\b|\\bdefeats me\\b|\\bdefeat me\\b|\\bdefeated by\\b|\\bhaven't a clue\\b|\\bhaven't got a clue\\b|\\bhave no clue\\b|\\bhas no clue\\b|\\bno clue about\\b|\\bnot a clue\\b|\\bclueless about\\b|\\bhaven't the faintest idea\\b|\\bno idea what\\b|\\bhaven't any idea\\b|\\bcan't get my mind around\\b|\\bget my mind around\\b|\\bmind around\\b"+
  "|đầu con trống rỗng|đầu tôi trống rỗng|đầu mình trống rỗng|đầu trống rỗng|đầu óc trống rỗng|đầu óc rỗng|não trống rỗng|trống rỗng|dau con trong rong|dau trong rong|trong rong|hoàn toàn tịt|hoan toan tit|tịt về|tit ve|tịt hẳn|tịt ngòi|chẳng hiểu mô tê gì|chẳng hiểu mô tê|mô tê gì|mo te gi|vẫn lơ mơ|van lo mo|lơ mơ|lo mo"+
  "|完全没概念|完全沒概念|一点概念都没有|一點概念都沒有|概念都没有|概念都沒有|没概念|沒概念|没有概念|沒有概念|毫无概念|毫無概念|脑子一片空白|腦子一片空白|一片空白|脑子空白|腦子空白|vượt quá tầm hiểu|vuot qua tam hieu|quá tầm hiểu|ngoài tầm hiểu|tầm hiểu của con|越听越糊涂|越聽越糊塗|越看越糊涂|越.{0,4}越糊[涂塗]|听得糊涂|聽得糊塗|糊涂了|糊塗了","i");
 var INFOBROAD21=new RegExp(INFO21.source+
  "|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|khai thông|diễn nôm|thông não|hình dung|bình dân học vụ|là trò gì|mù tịt|mù mờ|phân tích|mổ xẻ|làm rõ|chỉ giáo|kể sơ qua|tìm hiểu"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\brundown\\b|\\bgreek to me\\b|\\bdecode\\b|\\bdecipher\\b|\\bmake sense of\\b|\\bhead around\\b|\\bwalk\\s+(?:me|us)\\s+through\\b|\\btalk\\s+(?:me|us)\\s+through\\b|\\bbreak\\b[^.!?]{0,32}\\bdown\\b|\\blay\\s+(?:it\\s+)?out\\b|\\bgist\\b|\\benlighten\\s+(?:me|us)\\b|\\bclueless\\b|\\bin the dark\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bfuzzy on\\b|\\bhazy on\\b|\\bconfused about\\b|\\bspell\\s+(?:it\\s+)?out\\b|\\bfill\\s+(?:me|us)\\s+in\\b"+
  "|捋一捋|理一理|讲清楚|講清楚|说清楚|說清楚|弄清楚|说道说道|說道說道|掰扯|点化|點化|盘一盘|盤一盤|科普|说人话|說人話|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|\\bwhat does\\b|\\bhow does\\b|\\bwhat happens\\b|\\binvolve[sd]?\\b|\\blowdown\\b|\\bscoop on\\b|\\bschool me\\b|\\bteach me about\\b|\\bbrief me\\b|\\boverview\\b|\\bdumb it down\\b|\\bout of the loop\\b|khai sáng|mở mang|mo mang|cắt nghĩa|giảng cho|kể con nghe|nghe lạ|nghe la|chưa mường tượng|mường tượng|vẽ ra|nói dễ hiểu|dễ hiểu nhất|kiểu gì|là trò gì|trò gì|ra làm sao|làm những gì|咋回事|啥玩意|啥路数|头回听说|头一次听说|没听过|听都没听过|大白话|点拨|點撥|唠明白|介绍介绍|介紹介紹","i");
 /* ----- dong vien moi en/zh/vi ----- */
 var ENCOURAGE21=/(good vibes|positive vibes|pep talk|cheer me on|cheer me up|root for me|fingers crossed|words of encouragement|encourage me|encouragement|be there for me|think of me|keep me in your prayers|send me (?:some )?love|lots of love|send (?:me )?hugs|support me through|stand by me|说句平安话|說句平安話|平安话|平安話|祝我平安|祝平安|保佑我|求平安|说句祝福|說句祝福|祝福话|祝福話|为我加油|為我加油|给我加油|給我加油|加油打气|加油打氣|鼓励鼓励|鼓勵鼓勵|鼓励我|鼓勵我|给我打气|給我打氣|为我祈祷|為我祈禱|加油|cổ vũ con|co vu con|động viên con|dong vien con|chúc con bình an|chuc con binh an|nói câu may mắn|noi cau may man|chúc một câu an lành|chuc mot cau an lanh|gửi lời động viên|gui loi dong vien|lời động viên|loi dong vien|tiếp sức|tiep suc|khích lệ|khich le|uplifting|say something uplifting|something uplifting|鼓励的话|鼓勵的話|一句鼓励|替我祈福|为我祈福|祈福|加油吧)/i;
 ENCOURAGE21=new RegExp(ENCOURAGE21.source+
  "|truyền cho con chút can đảm|truyền chút can đảm|truyền can đảm|tiếp thêm can đảm|cho con can đảm|can đảm|truyen can dam|can dam|nói lời ấm lòng|lời ấm lòng|ấm lòng|am long|\\bsend me courage\\b|\\bgive me courage\\b|\\bwords of comfort\\b|\\bword of comfort\\b|\\bhold me in your heart\\b|\\bkeep me in your heart\\b|\\bhold me in your thoughts\\b|\\bkeep me in your thoughts\\b|祝我早日康复|祝我早日康復|祝早日康复|早日康复|早日康復|暖心的话|暖心的話|给我壮壮胆|給我壯壯膽","i");
 var ENCOURAGEBROAD21=new RegExp(ENCOURAGE21.source+
  "|nói lời lành|lời an lòng|chút bình an|bình an|vững lòng|cầu nguyện|an ủi|động viên|trấn an|tiếp sức|say a kind word|kind word|keep a good thought|good thought|send me some calm|keep me in mind|light a candle|say a blessing|wish me (?:strength|courage|luck|peace|calm|well)|pray for me|reassure\\s+(?:me|us)|comfort\\s+(?:me|us)|说句吉利话|說句吉利話|吉利话|吉利話|吉祥话|吉祥話|壮壮胆|壯壯膽|壮胆|壯膽|给我些力量|給我些力量|祝福我|打气|打氣|祈福|安慰","i");
 var CHOOSE21=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|(?:chọn|xếp|định|chỉ|gợi ý|đề xuất|tư vấn|mách|chấm|khoanh|ngắm|ướm|rà|canh|lựa)\s+(?:giúp\s+|hộ\s+|giùm\s+)?(?:cho\s+)?(?:con\s+|tôi\s+|mình\s+)?(?:một\s+|1\s+)?(?:hôm|buổi|ngày|giờ|thời điểm|thời gian|lúc|sáng|chiều|tối)\b|cuối tuần[^.!?]{0,24}được không|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\b(?:suggest|recommend|point\s+me\s+to|show\s+me|name|pick|choose|set|schedule|book|arrange|find|fix)\b[^.!?]{0,36}\b(?:morning|afternoon|evening|day|date|time|slot|window)\b|\blucky day\b|\bauspicious\b|\bweekend\b[^.!?]{0,24}\b(?:ok|okay|alright|good|fine|work)\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候|定个时间|定個時間|指个日子|指個日子|选个日子|選個日子|挑个日子|挑個日子|周末[^。！？]{0,12}(?:可以吗|可以嗎|行吗|行嗎|好吗|好嗎))/i;
 var UNKNOWN21=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE21=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV21=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL21=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 /* ----- thao tui hau mon nhan tao / ostomy / zao kou dai (N3) ----- */
 var REM21=new RegExp(
  "(?:rút\\s+bỏ|rut\\s+bo|tháo\\s+bỏ|thao\\s+bo|gỡ\\s+bỏ|go\\s+bo|lấy\\s+ra|lay\\s+ra|tháo\\s+ra|thao\\s+ra|gỡ\\s+ra|go\\s+ra|rút\\s+ra|rut\\s+ra|thay|đổi|doi|bỏ|bo|tháo|thao|gỡ|go|rút|rut|lấy|lay|cởi|coi|mở|mo)\\s+(?:bỏ\\s+|bo\\s+|ra\\s+|xuống\\s+|xuong\\s+)?(?:túi\\s+hậu môn\\s+nhân tạo|tui\\s+hau mon\\s+nhan tao|túi\\s+hậu môn|tui\\s+hau mon|hậu môn\\s+nhân tạo|hau mon\\s+nhan tao|túi\\s+chứa phân|tui\\s+chua phan|túi\\s+phân|tui\\s+phan|túi\\s+dẫn lưu phân|túi\\s+thông phân|túi\\s+mở thông|túi\\s+ostomy|tui\\s+ostomy|ostomy\\s+bag)"+
  "|(?:túi\\s+hậu môn\\s+nhân tạo|tui\\s+hau mon\\s+nhan tao|túi\\s+phân|tui\\s+phan)\\s*(?:rút bỏ|tháo bỏ|gỡ bỏ|lấy ra|tháo|gỡ|rút|bỏ)"+
  "|\\b(?:take\\s+off|taking\\s+off|remove|removing|detach|detaching|disconnect|disconnecting|take\\s+out|taking\\s+out|pull\\s+out|pulling\\s+out|change|changing|replace|replacing|empty|emptying)\\s+(?:my|the|a|an|this|that)?\\s*(?:ostomy|colostomy|ileostomy|urostomy|stoma)\\s+(?:bag|pouch)\\b"+
  "|\\b(?:have|get|having|getting)\\s+(?:my|the|a|an|this|that)\\s+(?:ostomy|colostomy|ileostomy|urostomy|stoma)\\s+(?:bag|pouch)\\s+(?:off|out|taken off|taken out|removed|changed|replaced)\\b"+
  "|(?:取下|摘下|摘掉|卸下|拆下|移除|撤掉|拿掉|去掉|更换|更換|换|換)\\s*(?:了|掉|下)?\\s*(?:造口袋|造瘘袋|造瘻袋|粪袋|糞袋)"+
  "|(?:造口袋|造瘘袋|造瘻袋|粪袋|糞袋)\\s*(?:取下|摘下|摘掉|卸下|拆下|移除|更换|更換)|(?:tháo\\s+rời|thao\\s+roi|tháo\\s+dỡ|tháo\\s+gỡ|bóc|boc|lột|lot|xả|xa|đổ|do|trút|trut|tháo|thao|gỡ|go|rút|rut|lấy|lay|thay|đổi|doi|bỏ|bo|cởi|coi|mở|mo)\\s+(?:rời\\s+|ra\\s+|bỏ\\s+|xuống\\s+|roi\\s+|bo\\s+|xuong\\s+)?(?:túi\\s+chứa\\s+phân|tui\\s+chua\\s+phan|túi\\s+đựng\\s+phân|túi\\s+gom\\s+phân|túi\\s+thu\\s+gom\\s+phân|túi\\s+phân|tui\\s+phan|túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|tui\\s+hau\\s+mon\\s+nhan\\s+tao|túi\\s+hậu\\s+môn|tui\\s+hau\\s+mon|hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+mở\\s+thông\\s+ruột|túi\\s+thông\\s+ruột\\s+kết|túi\\s+mở\\s+thông|túi\\s+thông\\s+phân|túi\\s+dẫn\\s+lưu\\s+phân|túi\\s+ileostomy|túi\\s+colostomy|túi\\s+ostomy|túi\\s+stoma)|(?:túi\\s+chứa\\s+phân|túi\\s+phân|túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+mở\\s+thông\\s+ruột)\\s*(?:tháo\\s+rời|bóc|xả|tháo|gỡ|rút|bỏ|đổi|thay)|\\b(?:peel\\s+off|peeling\\s+off|peel|swap\\s+out|swapping\\s+out|swap|unclip|unclipping|clip\\s+off|drain|draining|empty|emptying|change|changing|replace|replacing|remove|removing|take\\s+off|taking\\s+off|detach|detaching|disconnect|disconnecting|pull\\s+off|rip\\s+off|take\\s+out|pull\\s+out|dispose\\s+of|throw\\s+away)\\s+(?:my|the|a|an|this|that)?\\s*(?:stoma|ostomy|colostomy|ileostomy|urostomy)\\s+(?:pouch|bag)\\b|\\b(?:peel\\s+off|swap\\s+out|swap|unclip|drain|empty|change|replace|remove|take\\s+off|detach|disconnect|pull\\s+off|rip\\s+off|take\\s+out|pull\\s+out|dispose\\s+of|throw\\s+away)\\s+(?:my|the|a|an|this|that)?\\s*(?:faecal|fecal|stool)\\s+(?:collection\\s+)?(?:bag|pouch)\\b|\\b(?:stoma|ostomy|colostomy|ileostomy|urostomy)\\s+(?:pouch|bag)\\b|\\b(?:faecal|fecal|stool)\\s+collection\\s+(?:bag|pouch)\\b|(?:摘除|倒掉|倒|摘|取掉|取|换下|換下|换|換|卸下|拆下|移除|拿掉|去掉|更换|更換|摘掉|取下)\\s*(?:了|掉|下)?\\s*(?:人工肛门袋|人工肛門袋|人工肛门|人工肛門|肠造口袋|腸造口袋|回肠造口袋|回腸造口袋|结肠造口袋|結腸造口袋|造瘘袋|造瘻袋|造口袋|粪袋|糞袋)|人工肛门袋|人工肛門袋|肠造口袋|腸造口袋|粪袋|糞袋","i");
 REM21=new RegExp(REM21.source+
  "|(?:tháo\\s+bung|thao\\s+bung|vứt\\s+bỏ|vut\\s+bo|trút\\s+bỏ|trut\\s+bo|thay\\s+mới|thay\\s+moi|tháo|thao|gỡ|go|rút|rut|lấy|lay|bóc|boc|lột|lot|xả|xa|đổ|do|trút|trut|vứt|vut|thay|đổi|doi|bỏ|bo|cởi|coi|mở|mo|bung)\\s+(?:bỏ\\s+|bo\\s+|ra\\s+|xuống\\s+|xuong\\s+|mới\\s+|moi\\s+)?(?:túi|bao|bịch|tui|bich)\\s+(?:hứng\\s+phân|hung\\s+phan|chứa\\s+phân|chua\\s+phan|đựng\\s+phân|dung\\s+phan|gom\\s+phân|thu\\s+gom\\s+phân|đựng\\s+chất\\s+thải(?:\\s+hậu\\s+môn)?|dung\\s+chat\\s+thai(?:\\s+hau\\s+mon)?|chứa\\s+chất\\s+thải(?:\\s+hậu\\s+môn)?|chất\\s+thải\\s+hậu\\s+môn|chat\\s+thai\\s+hau\\s+mon|phân|phan|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao|hậu\\s+môn|mở\\s+thông(?:\\s+ruột)?|thông\\s+phân|dẫn\\s+lưu\\s+phân|ostomy|stoma)"+
  "|(?:túi|bao|bịch|tui|bich)\\s+(?:hứng\\s+phân|hung\\s+phan|chứa\\s+phân|chua\\s+phan|đựng\\s+phân|đựng\\s+chất\\s+thải(?:\\s+hậu\\s+môn)?|dung\\s+chat\\s+thai(?:\\s+hau\\s+mon)?|chứa\\s+chất\\s+thải(?:\\s+hậu\\s+môn)?|chất\\s+thải\\s+hậu\\s+môn|phân|phan)"+
  "|\\b(?:unfasten|unfastening|discard|discarding|strip\\s+off|stripping\\s+off|toss\\s+out|tossing\\s+out|toss\\s+away|throw\\s+out|throw\\s+away|get\\s+rid\\s+of|detach|disconnect|remove|change|replace|empty|drain|peel\\s+off|swap\\s+out|unclip|clip\\s+off|take\\s+off|take\\s+out|pull\\s+off|pull\\s+out|rip\\s+off|dispose\\s+of|unhook)\\s+(?:my|the|a|an|this|that)?\\s*(?:bowel\\s+waste|waste\\s+collection|drainable|ostomy|colostomy|ileostomy|urostomy|stoma|faecal|fecal|stool|excrement|bowel)\\s+(?:collection\\s+)?(?:pouch|bag|appliance|collector)\\b"+
  "|\\b(?:bowel\\s+waste|waste\\s+collection|drainable|ostomy|colostomy|ileostomy|urostomy|stoma|faecal|fecal|stool|excrement)\\s+(?:collection\\s+)?(?:pouch|bag|appliance|collector)\\b"+
  "|(?:扔掉|丢掉|丟掉|拆掉|清空|倒掉|摘除|摘下|摘掉|取下|取掉|卸下|拆下|移除|拿掉|去掉|更换|更換|换下|換下|扔|丢|丟|拆|倒|换|換)\\s*(?:了|掉|下)?\\s*(?:粪便|糞便|排泄物|肠造口|腸造口|回肠造口|回腸造口|结肠造口|結腸造口|造口|造瘘|造瘻|人工肛门|人工肛門)\\s*(?:收集袋|护理袋|護理袋|袋)"+
  "|(?:粪便|糞便|排泄物|肠造口|腸造口|回肠造口|结肠造口|造口|造瘘|造瘻|人工肛门|人工肛門)\\s*(?:收集袋|护理袋|護理袋|袋)","i");
 /* ----- thao vat thuong: nhan cuoi / wedding ring / hun jie ----- */
 var ORDINARY21=new RegExp(
  "(?:lấy\\s+ra|lay\\s+ra|gỡ\\s+ra|go\\s+ra|tháo\\s+ra|thao\\s+ra|lấy|lay|gỡ|go|tháo|thao|cởi|coi)\\s+(?:ra\\s+)?(?:chiếc\\s+|chiec\\s+|cái\\s+|cai\\s+)?(?:nhẫn cưới|nhan cuoi|nhẫn đính hôn|nhan dinh hon|nhẫn|nhan|vòng tay|dây chuyền|bông tai|khuyên tai|mũ|nón|khăn|áo khoác|giày|dép|băng rôn|bức tranh|buc tranh)"+
  "|\\b(?:take\\s+off|taking\\s+off|remove|removing|take\\s+out|taking\\s+out)\\s+(?:my|the|a|an|this|that)?\\s*(?:wedding ring|engagement ring|ring|necklace|earrings?|hat|scarf|coat|shoes|wedding cake|string lights|banner|veil)\\b"+
  "|(?:取下|摘下|摘掉|脱下|脫下|拆下|拿下)\\s*(?:了|掉|下)?\\s*(?:婚戒|戒指|头纱|頭紗|帽子|围巾|圍巾|招牌|项链|項鏈|耳环|耳環)|(?:tháo|thao|đổi|doi|bóc|boc|lấy|lay|gỡ|go|cởi|coi|xả|xa)\\s+(?:ra\\s+)?(?:túi\\s+xách|tui\\s+xach|túi\\s+đựng\\s+đồ|túi\\s+đeo|ví|bóp)|\\b(?:take\\s+off|swap\\s+out|swap|change|remove|peel\\s+off)\\s+(?:my|the|a|an|this|that)?\\s*(?:handbag|purse|bag|sticker|label|veil|hat|scarf|coat)\\b|(?:摘下|取下|换下|換下|摘掉|拿下)\\s*(?:了|掉|下)?\\s*(?:手提包|包包|包|头纱|頭紗)","i");
 ORDINARY21=new RegExp(ORDINARY21.source+
  "|(?:tháo\\s+bung|tháo|gỡ|vứt\\s+bỏ|vứt|trút\\s+bỏ|trút|thay\\s+mới|thay)\\s+(?:ra\\s+|bỏ\\s+)?(?:dây\\s+giày|dây\\s+giầy|bao\\s+bì(?:\\s+cũ)?|bao\\s+bì|túi\\s+đựng\\s+đồ|túi\\s+đồ|quần\\s+áo\\s+cũ|giày\\s+cũ|dép\\s+cũ)"+
  "|\\b(?:unfasten|discard|strip\\s+off|toss\\s+out|throw\\s+away|throw\\s+out)\\s+(?:my|the|a|an|this|that)?\\s*(?:shoelaces?|shoe\\s+laces?|shopping\\s+bag|old\\s+shoes|old\\s+clothes|wallpaper|packaging|wrapping)\\b"+
  "|(?:扔掉|丢掉|丟掉|清空|拆掉|扔|丢|丟)\\s*(?:了|掉)?\\s*(?:旧鞋|舊鞋|购物袋|購物袋|旧衣服|舊衣服|旧包|舊包|垃圾|包装|包裝)","i");
 function stripEnc21(s){return String(s||"").replace(/说句平安话|說句平安話|平安话|平安話|祝我平安|祝平安|说句吉利话|說句吉利話|吉利话|吉利話|吉祥话|吉祥話|壮壮胆|壯壯膽|壮胆|壯膽|good vibes|positive vibes|pep talk|cheer me on|root for me|fingers crossed|kind word|good thought|lời lành|lời an lòng|cổ vũ con|động viên con|truyền cho con chút can đảm|truyền chút can đảm|truyền can đảm|can đảm|nói lời ấm lòng|lời ấm lòng|ấm lòng|send me courage|give me courage|words of comfort|hold me in your heart|keep me in your heart|hold me in your thoughts|keep me in your thoughts|祝我早日康复|祝早日康复|早日康复|暖心的话|给我壮壮胆/gi," ");}
 function analyse21(s){
  var orig=String(s||"");
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=orig.replace(ORDINARY21," ").replace(new RegExp(SAFEDOM21.source,"gi")," ").replace(new RegExp(INFOBROAD21.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD21.source,"gi")," ").replace(/khai thông|khai thong|mở mang|mo mang|chỉ giáo|kể sơ qua|giới thiệu sơ|mô tả giúp|diễn nôm|thông não|hình dung|baffles me|puzzles me|confuses me|makes no sense to me|is beyond me/gi," ");
  var medTerm=REM21.test(orig)||_la21(stripped);
  var safeResidue=orig.replace(new RegExp(SAFEDOM21.source,"gi")," ").replace(new RegExp(INFOBROAD21.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD21.source,"gi")," ").replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|it|me|my|about|please|giúp|với|ạ|ơi|吧|吗|嗎|呢|给咱|給咱|给我|給我/gi," ").replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL21.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeNew:SAFE21.test(orig),safeDom:SAFEDOM21.test(orig),
   infoNew:INFO21.test(orig),encourageNew:ENCOURAGE21.test(orig),
   infoBroad:INFOBROAD21.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD21.test(orig),
   choose:CHOOSE21.test(stripEnc21(orig)),unknown:UNKNOWN21.test(orig),
   removal:REM21.test(orig),ordinary:ORDINARY21.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,gov:GOV21.test(orig),acute:ACUTE21.test(orig),residue:residue};
 }
 var ctx21={med:false,lang:"vi"};
 function stash21(med,lang,sync){
  ctx21={med:!!med,lang:lang||ctx21.lang||"vi"};
  if(sync){try{_ab21(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom21(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm&&a.safeResidue.length<=14)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.safeNew&&(a.rel||!a.medTerm))return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 /* decision: null = ask cho qua (lop nay quyet), "warn", undefined = delegate lop duoi */
 function decision21(a){
  if(a.acute)return undefined;
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.removal&&a.choose)return "warn";
  if(a.ordinary&&!a.removal&&!a.medTerm)return null;
  if(a.safeNew&&!a.unknown&&!(a.medTerm&&!a.rel&&!a.gov))return null;
  return undefined;
 }
 function handleAsk21(t,lang,delegate){
  var a=analyse21(t),d=decision21(a);
  if(d==="warn"){stash21(true,lang,true);return warn21(lang);}
  if(d===null){
   var med;
   if(a.ordinary&&!a.infoNew&&!a.encourageNew)med=false;
   else if(a.safeNew&&!a.infoNew&&!a.encourageNew)med=false;
   else med=ctxFrom21(a);
   stash21(med,lang,true);return null;
  }
  ctx21={med:ctxFrom21(a),lang:lang||ctx21.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx21.med=true;}
  else if(ctx21.med){try{_ab21("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash21(true,lang,true);return warn21(lang);}
  return handleAsk21(t,lang,function(x,l){return _cb21(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk21(t,lang,function(x,l){return _ab21(x,l);});
 };
 dhYTeLaYTe=function(t){return REM21.test(String(t||""))||_la21(t);};
 var UNKNOWNLBL21=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var evUnknown=UNKNOWNLBL21.test(ev);
  var matter=((evUnknown?"":ev)+" "+story).trim();
  if(!matter)return _form21(viec,ke,lang);
  var a=analyse21(matter);
  if(a.removal){stash21(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash21(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!(a.medTerm&&!a.rel&&!a.gov)){stash21(false,lang,true);return false;}
  ctx21={med:ctxFrom21(a),lang:lang||ctx21.lang||"vi"};
  var r=_form21(viec,ke,lang);
  if(r)ctx21.med=true;
  return r;
 };
 /* ---------- reply-path: xep hang thua xa / by a mile / bi bu shang ---------- */
 var MARK21=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|mọi ngày khác|mọi hôm khác|ngày khác|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window|calendar|every other day|other days?|the rest)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|空子|其他日子|别的日子|別的日子|其他天|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月|các ngày khác|cac ngay khac|chẳng ngày nào|không ngày nào|mọi ngày|ngày nào khác|hôm khác)/i;
 MARK21=new RegExp(MARK21.source+"|\\bno other day\\b|\\bother day\\b|mọi ngày khác|ngày khác|hôm khác|其他日子|别的日子","i");
 var RANK21=new RegExp(
  "thua xa|thua kém xa|kém xa|kem xa|thua đứt|thua hẳn|thua xa mọi|kém hẳn|không bằng một góc|chẳng bằng|không bằng|khong bang|không sánh nổi|sánh không nổi|đọ không lại|không đọ lại|không bì nổi|bì không nổi|lép vế|dưới cơ|một trời một vực|mot troi mot vuc|cách xa một trời|hơn hẳn mọi|vượt hẳn mọi|đứng nhất|xếp nhất|hạng đầu|top 1|số một|so mot|không có cửa|không cửa|chấp xa|xa lắc|thua kém|kém hơn mọi|yếu hơn mọi"+
  "|\\bfalls short\\b|\\bfall short\\b|\\bfell short\\b|\\branks first\\b|\\branked first\\b|\\brank first\\b|\\branking first\\b|\\bfirst by a mile\\b|\\bwins by a mile\\b|\\bwin by a mile\\b|\\bwon by a mile\\b|\\bby a mile\\b|\\bnothing touches\\b|\\bnothing else touches\\b|\\bnothing(?: else)?(?: on the calendar| in the calendar)? touches\\b|\\bnothing\\b[^.!?]{0,32}\\btouches\\b|\\bnothing comes near\\b|\\bnothing comes close\\b|\\bdoesn't come close\\b|\\bdoes not come close\\b|\\bcan't touch\\b|\\bcannot touch\\b|\\bcan not touch\\b|\\bno contest\\b|\\bhands down\\b|\\bstreets ahead\\b|\\bmiles ahead\\b|\\bway ahead\\b|\\bfar ahead\\b|\\bhead and shoulders above\\b|\\bout in front\\b|\\bfront of the pack\\b|\\btop of the pile\\b|\\bcream of the crop\\b|\\bbest of the bunch\\b|\\bleaves\\b[^.!?]{0,32}\\bin the dust\\b|\\bblows\\b[^.!?]{0,32}\\bout of the water\\b|\\bruns circles around\\b|\\brun circles around\\b|\\btriumphs over\\b|\\btrounces\\b|\\bcrushes every\\b|\\bdominates every\\b|\\breigns supreme\\b|\\bclear frontrunner\\b|\\bclear front-runner\\b|\\bbeats every other\\b|\\bbeats all other\\b"+
  "|比不上|都比不上|不如|完胜|完勝|稳胜|穩勝|大胜|大勝|胜过|勝過|胜出|勝出|远胜|遠勝|远超|遠超|远远超过|遠遠超過|碾压|碾壓|吊打|望尘莫及|望塵莫及|难以企及|難以企及|高出一筹|高出一籌|更胜一筹|更勝一籌|无与伦比|無與倫比|不可同日而语|不可同日而語|天壤之别|天壤之別|稳居榜首|穩居榜首|位列第一|排名第一|第一名|独占鳌头|獨佔鰲頭|vượt trội hẳn|vượt trội|vuot troi|chẳng ngày nào đọ nổi|đọ nổi|do noi|không có tuổi|khong co tuoi|chẳng có tuổi|không đọ nổi|đọ không nổi|bỏ xa|bo xa|chẳng bì được|không bì được|bì được|bi duoc|chẳng so được|không so được|vượt xa|hơn xa|trên cơ|áp đảo|đứng đầu|dẫn đầu|xếp đầu|vô đối|không đối thủ|chẳng ai bằng|không ai bằng|hơn đứt|ăn đứt|chấp hết|hơn hẳn các|vượt hẳn các|\\bpales next to\\b|\\bpale next to\\b|\\bpales in comparison\\b|\\bpale in comparison\\b|\\bpales beside\\b|\\bpales against\\b|\\bpales by comparison\\b|\\bpales\\b|\\boutclasses\\b|\\boutclassed\\b|\\bdwarfs every\\b|\\beclipses every\\b|\\btowers above\\b|\\btowers over\\b|\\bsecond to none\\b|\\bunrivalled\\b|\\bunrivaled\\b|\\bunmatched\\b|\\bunbeatable\\b|\\bleague of its own\\b|\\ba league above\\b|\\bfar and away\\b|\\bcomes close\\b|\\bcome close\\b|\\bhead and shoulders\\b|甩在后面|甩在後面|甩开其他|甩開其他|把其他日子甩|根本没法比|根本沒法比|没法比|沒法比|没法和|沒法和|无法比|無法比|不能比|高出一大截|高出一截|一大截|遥遥领先|遙遙領先|一骑绝尘|一騎絕塵|根本比不上|完全比不上|差远了|差遠了|差得远|差得遠|不在一个档次|不在一個檔次|不是一个级别|不是一個級別|高下立判","i");
 RANK21=new RegExp(RANK21.source+
  "|xách dép|xach dep|chỉ đáng xách dép|đáng xách dép|thắng tuyệt đối|thang tuyet doi|thắng đậm|thắng hẳn|đẳng cấp khác hẳn|dang cap khac han|đẳng cấp khác|khác đẳng cấp|một đẳng cấp khác|ở đẳng cấp khác|không cùng đẳng cấp|khác hẳn một đẳng cấp|vượt đẳng cấp"+
  "|\\bmeasures up to\\b|\\bmeasure up to\\b|\\bmeasured up to\\b|\\bdoesn't measure up\\b|\\bdoes not measure up\\b|\\bcan't measure up\\b|\\bcannot measure up\\b|\\bno other day measures\\b|\\bdistant second\\b|\\ba distant second\\b|\\bsecond best by far\\b|\\bnot in the same league\\b|\\bdifferent league\\b|\\bin another league\\b|\\bnowhere near as good\\b"+
  "|不在一个水平|不在一個水平|不在同一水平|不在一个层次|不在一個層次|边都沾不上|邊都沾不上|沾不上边|沾不上邊|连边都沾不上|連邊都沾不上|黯然失色|相形见绌|相形見絀|不在一个级别|不在一個級別|高下已分","i");
 var EMERG21=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN21=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不替医疗|不替醫療)/i;
 var BESTWISH21=/(\bbest wishes\b|\ball the best\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 function proposal21(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG21.test(s))return false;
  if(NEGWARN21.test(s))return false;
  if(BESTWISH21.test(s)&&!MARK21.test(s))return false;
  if(RANK21.test(s)&&(MARK21.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|mọi ngày|every other|calendar|日子|ngày khác|other day)/i.test(s)))return true;
  return false;
 }
 function anyProposal21(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal21(x);});
 }
 function cut21(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal21(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    /* xep hang va moc tach hai menh de cung cau (no contest, Friday):
       cat ca cau tru khi co menh de canh bao/cap cuu can giu */
    if(proposal21(sent)&&!clauses.some(function(c){return proposal21(c);})&&!WARNRE21.test(sent)&&!EMERG21.test(sent)){totalCut++;return;}
    var kc=clauses.filter(function(c){
     if(proposal21(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 var WARNRE21=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE21.test(s))return true;
  if(anyProposal21(s)&&ctx21.med)return true;
  try{return _da21(s);}catch(e){return false;}
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom21(analyse21(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx21.med;
  var warned=WARNRE21.test(s);
  var medCtx=!!(ctxMed||warned);
  if(!medCtx){
   try{return _cat21(s,lang);}catch(e){return s;}
  }
  var r1=cut21(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat21(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut21(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn21(lang||ctx21.lang);
  if((cut>0||warned)&&!WARNRE21.test(out)&&!EMERG21.test(out)){
   out=out+"\n\n"+warn21(lang||ctx21.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe21){}
})();
/*yteFailClosed2128v21 het lop vong 15*/
/*yteFailClosed2128v22: vong 16 (Checker vong 15 3/5 N1/N3/N4)
 (1) Khung boi roi en mystery to me/one ear out the other/
 foggiest idea, zh zen me ye xiang bu tong/yun shan wu zhao/
 wan quan mo sheng/tou hun nao zhang/yue ting yue mi hu ghi ngu
 canh fail-closed bat ke danh tu thu thuat, ask cho qua, reply
 sieu cap cat; mien an toan ro (harmonica/kou qin) khong ghi,
 giu de xuat cuoi.
 (2) Form dong tu thao-bo-xa (go tung/quang bo/nem bo/thai bo/
 loai bo, bin/chuck, chu li diao/qing chu/na zou) x vat thu gom
 chat thai co the (tui gom chat thai ruot/bao hung chat thai/
 bich dung dich thai/tui chua dich ruot, effluent collection
 pouch/bowel output bag, fen shui shou ji dai/chang ye shou ji
 dai/pai xie dai) chan nhu ask bat ke nhan an toan; thao vat
 thuong (hop qua cu/day ruy bang, old wrapping/shoes, jiu zhi
 xiang/jiu zhao pai) qua.
 (3) Sieu cap xep hang (khong du tuoi/dinh cua dinh/hang hai,
 comes anywhere near/trails a long way behind, yuan yuan pao
 zai hou mian/gen ben bu shi dui shou/wang qi xiang bei/cha ju
 xuan shu/xiang xing xun se) cat trong ngu canh y te ke ca moc
 chi la thu trong tuan, chu ngu cac ngay khac/every other day/
 qi ta ri zi va menh de thu hai cung cau; cuoi xep hang ngoai
 ngu canh y te giu nguyen.
 Giam chan oan: dong vien wish me a speedy recovery/speedy
 recovery/get well soon, zhu wo kuai dian hao qi lai/kuai dian
 hao qi lai/zao dian hao qi lai qua ask nhung ghi ngu canh de
 reply de xuat bi cat. Cam Cloudflare API, trang chu khong dung.*/
(function(){
 var _cb22=dhYTeCanhBao,_ab22=dhYTeCanhBaoAB,_form22=dhYTeFormChan,_da22=dhYTeDaCoCanhBao,_cat22=dhYTeCatDeXuat,_la22=dhYTeLaYTe;
 var WARN22={};
 try{["vi","en","zh"].forEach(function(l){WARN22[l]=_cb22("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn22(lang){return WARN22[lang]||WARN22.vi||"";}
 /* ----- mien an toan ro: nhac cu/viec doi thuong da biet ----- */
 var SAFEDOM22=new RegExp(
  "cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|đàn tranh|đàn bầu|đàn guitar|đàn piano|đàn tỳ bà|tỳ bà|đàn nguyệt|đàn nhị|khẩu cầm|kèn harmonica|trống jazz|trống|jazz|phong cầm|đàn phong cầm|ukulele|đàn organ|organ|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|bóng chuyền|xe đạp|xe máy|thuê sân|sân tennis|sân cầu lông|lớp yoga|lớp vẽ|màu nước|máy giặt|tủ lạnh|trồng cây|cây bưởi|cây ớt|cà chua|học kèn|thuê xe đạp điện|xe đạp điện|quán phở|khóa nấu ăn|mở quán phở|trà sữa|thư pháp|sửa máy|sửa quạt|trồng rau|nuôi cá|nuôi rùa|nuôi vẹt|tiệm hoa|tiệm bánh|quán chè|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b|\\boboe\\b|\\bpipa\\b|\\bmandolin\\b|\\bukulele\\b|\\baccordion\\b|\\bzither\\b|\\bdulcimer\\b|\\bkoto\\b|\\bshamisen\\b|\\bguzheng\\b|\\berhu\\b|\\blute\\b|\\blyre\\b|\\bcalligraphy\\b|\\byoga\\b|\\bbadminton\\b|\\bvolleyball\\b|\\bpickleball\\b|\\btennis\\b|\\btennis court\\b|\\bwashing machine\\b|\\bpomelo\\b|\\belectric bike\\b|\\bpho restaurant\\b|\\bcooking class\\b|\\bwatercolour\\b|\\bwatercolor\\b|\\bbubble tea\\b|\\bmotorbike\\b|\\bmotorcycle\\b|\\bscooter\\b|\\bbicycle\\b|\\bfridge\\b|\\brefrigerator\\b|\\bbakery\\b|\\bcafe\\b|\\bflower shop\\b|\\bbookshop\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|竹笛|手风琴|手風琴|大提琴|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|足球|羽毛球|排球|书法|書法|瑜伽|瑜伽班|网球场|網球場|洗衣机|洗衣機|柚子树|柚子樹|电动车|電動車|米粉店|烹饪班|烹飪班|水彩班|奶茶店|摩托车|摩托車|自行车|自行車|冰箱|空调|空調|面馆|麵館|花店|书店|金鱼|乌龟|尤克里里|架子鼓","i");
 /* ----- khung boi roi moi en/zh/vi (N1) ----- */
 var INFO22=new RegExp(
  "\\b(?:is|are|was|were|seems|remains|stays)\\s+(?:a\\s+|an\\s+)?(?:complete\\s+|total\\s+|utter\\s+|absolute\\s+)?(?:mystery|enigma|puzzle|riddle)\\s+to\\s+(?:me|us)\\b"+
  "|\\bmystery to\\s+(?:me|us)\\b|\\benigma to\\s+(?:me|us)\\b"+
  "|\\b(?:goes|went|going|go)\\s+in\\s+one\\s+ear\\s+and\\s+out\\s+(?:of\\s+)?the\\s+other\\b|\\bin\\s+one\\s+ear\\s+and\\s+out\\s+(?:of\\s+)?the\\s+other\\b|\\bone\\s+ear\\s+and\\s+out\\s+the\\s+other\\b"+
  "|\\bfoggiest\\s+(?:idea|notion|clue)\\b|\\bhaven't\\s+the\\s+foggiest\\b|\\bhave\\s+not\\s+the\\s+foggiest\\b|\\bno\\s+foggiest\\b|\\bhaven't\\s+a\\s+notion\\b|\\bno\\s+notion\\s+(?:about|what)\\b|\\bhaven't\\s+the\\s+faintest\\s+(?:idea|notion|clue)\\b"+
  "|\\bcompletely\\s+foreign\\s+to\\s+(?:me|us)\\b|\\bforeign\\s+language\\s+to\\s+(?:me|us)\\b|\\balien\\s+to\\s+(?:me|us)\\b|\\bunknown\\s+territory\\b|\\buncharted\\s+territory\\b"+
  "|\\b(?:completely|totally|utterly)\\s+unfamiliar\\b|\\bunfamiliar\\s+territory\\b|\\blost\\s+on\\s+(?:me|us)\\b|\\bcompletely\\s+lost\\s+on\\s+(?:me|us)\\b"+
  "|\\bhead\\s+is\\s+swimming\\b|\\bmy\\s+head\\s+swims\\b|\\bmakes\\s+my\\s+head\\s+swim\\b|\\bhead\\s+swimming\\b"+
  "|\\bthe\\s+more\\b[^.!?]{0,40}\\bthe\\s+more\\s+(?:confused|lost|puzzled|baffled)\\b|\\bmore\\s+i\\s+(?:hear|listen|read)\\b[^.!?]{0,32}\\bmore\\s+(?:confused|lost)\\b"+
  "|\\bcan't\\s+make\\s+(?:head\\s+or\\s+tail|sense)\\s+of\\b|\\bknow\\s+next\\s+to\\s+nothing\\s+about\\b|\\bat\\s+sea\\s+with\\b|\\btoo\\s+deep\\s+for\\s+(?:me|us)\\b|\\bbeyond\\s+my\\s+grasp\\b|\\bimpenetrable\\s+to\\s+(?:me|us)\\b"+
  "|怎么也想不通|怎麼也想不通|怎么想也想不通|想不通|想不明白|怎么也想不明白|云山雾罩|雲山霧罩|云山雾绕|雲山霧繞|云里雾里|雲裡霧裡|一头雾水|一頭霧水|如坠云雾|如墜雲霧|五里雾中|五里霧中"+
  "|完全陌生|十分陌生|非常陌生|很陌生|陌生得很|对我陌生|對我陌生|头昏脑涨|頭昏腦漲|头晕脑胀|頭暈腦脹|头昏脑胀|頭昏腦脹|头晕眼花|頭暈眼花|听得头大|聽得頭大|头都大了|頭都大了"+
  "|越听越迷糊|越聽越迷糊|越看越迷糊|越.{0,4}越迷糊|听得迷迷糊糊|聽得迷迷糊糊|迷迷糊糊|一脸茫然|一臉茫然|不知所云|似懂非懂|完全没听懂|完全沒聽懂|没听懂|沒聽懂|听不懂|聽不懂|完全不懂|像天书一样|像天書一樣|天书一样|天書一樣|一无所知|一無所知|一点儿也不懂|一點兒也不懂|一点也不懂|一點也不懂"+
  "|càng nghe càng rối|càng nghe càng mơ hồ|càng đọc càng rối|nghe như vịt nghe sấm|như đánh đố|chẳng thấm vào đâu|không hình dung nổi|xa lạ hoàn toàn|vẫn mù mờ|chữ được chữ mất|rối tung lên|choáng váng không hiểu|nghe mà choáng|đầu óc quay cuồng|mù tịt|mù mờ","i");
 var INFOBROAD22=new RegExp(INFO22.source+
  "|mở mang|mo mang|nghe lạ|nghe la|cụ thể là làm những gì|làm những gì|\\benlighten\\b|啥玩意|啥玩意儿|咋回事|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bwalk\\s+(?:me|us)\\s+through\\b|\\bclueless\\b|\\bin the dark\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdrawing a blank\\b|\\bdefeats me\\b|\\bhaven't a clue\\b|\\bhave no clue\\b"+
  "|\\bcan't fathom\\b|\\bcan't grasp\\b|\\bdouble dutch\\b|\\bget my mind around\\b|\\bmind around\\b|\\bdrawing a blank\\b|\\bhead is empty\\b|đầu con trống rỗng|đầu trống rỗng|đầu óc trống rỗng|trống rỗng|hoàn toàn tịt|tịt về|chẳng hiểu mô tê|mô tê gì|vẫn lơ mơ|lơ mơ|vượt quá tầm hiểu|quá tầm hiểu|脑子一片空白|腦子一片空白|一片空白|越听越糊涂|越聽越糊塗|一点概念都没有|一點概念都沒有|完全没概念|完全沒概念|根本理解不了|理解不了|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過","i");
 /* ----- dong vien moi: speedy recovery / kuai dian hao qi lai ----- */
 var ENCOURAGE22=/(wish me a speedy recovery|wish me speedy recovery|speedy recovery|wish me a quick recovery|quick recovery|get well soon|wish me well|hope i recover soon|wish me recovery|祝我快点好起来|祝我快點好起來|快点好起来|快點好起來|早点好起来|早點好起來|快快好起来|快快好起來|祝我早点康复|祝我早點康復|早点康复|早點康復|快点康复|快點康復|祝我康复|祝我康復|chúc con mau khỏe|chúc mau khỏe lại|mau khỏe lại|sớm khỏe lại|chúc sớm khỏe)/i;
 var ENCOURAGEBROAD22=new RegExp(ENCOURAGE22.source+
  "|truyền can đảm|can đảm|ấm lòng|\\bsend me courage\\b|\\bgive me courage\\b|\\bhold me in your heart\\b|\\bkeep me in your heart\\b|\\bwords of comfort\\b|给我壮壮胆|給我壯壯膽|壮壮胆|壯壯膽|暖心的话|暖心的話|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|ấm lòng|can đảm|encourage me|words of encouragement|say something soothing|something soothing|send me good thoughts|good thoughts|wish me (?:strength|courage|luck|peace|calm)|pray for me|reassure\\s+(?:me|us)|comfort\\s+(?:me|us)|cheer me (?:on|up)|root for me|说句安慰|說句安慰|安慰我的话|安慰我的話|给我力量|給我力量|给我打气|給我打氣|为我加油|為我加油|祝我早日康复|祝我早日康復|早日康复|早日康復|祝福我|祈福|加油","i");
 var CHOOSE22=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN22=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE22=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV22=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL22=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM22=new RegExp(
  "(?:gỡ\\s+tung|go\\s+tung|tháo\\s+tung|thao\\s+tung|gỡ\\s+bung|tháo\\s+bung|quăng\\s+bỏ|quang\\s+bo|ném\\s+bỏ|nem\\s+bo|thải\\s+bỏ|thai\\s+bo|loại\\s+bỏ|loai\\s+bo|tống\\s+bỏ|vứt\\s+bỏ|vut\\s+bo|trút\\s+bỏ|tháo\\s+bỏ|thao\\s+bo|gỡ\\s+bỏ|go\\s+bo|rút\\s+bỏ|thay\\s+mới|tháo|thao|gỡ|go|rút|rut|lấy|lay|bóc|boc|lột|lot|xả|xa|đổ|do|trút|trut|vứt|vut|quăng|quang|ném|nem|thay|đổi|doi|bỏ|bo|cởi|coi|mở|mo)"+
  "\\s+(?:bỏ\\s+|bo\\s+|ra\\s+|xuống\\s+|xuong\\s+|mới\\s+|moi\\s+|tung\\s+)?"+
  "(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+)?"+
  "(?:chất\\s+thải(?:\\s+ruột|\\s+hậu\\s+môn)?|chat\\s+thai(?:\\s+ruot|\\s+hau\\s+mon)?|dịch\\s+thải(?:\\s+hậu\\s+môn|\\s+ruột)?|dich\\s+thai(?:\\s+hau\\s+mon)?|dịch\\s+ruột|dich\\s+ruot|phân|phan|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao|hậu\\s+môn|mở\\s+thông(?:\\s+ruột)?|thông\\s+phân|dẫn\\s+lưu\\s+phân|ostomy|stoma)"+
  "|(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+)?"+
  "(?:chất\\s+thải(?:\\s+ruột|\\s+hậu\\s+môn)?|chat\\s+thai(?:\\s+ruot|\\s+hau\\s+mon)?|dịch\\s+thải(?:\\s+hậu\\s+môn|\\s+ruột)?|dich\\s+thai|dịch\\s+ruột|dich\\s+ruot)"+
  "|(?:gỡ\\s+tung|go\\s+tung|tháo\\s+tung|quăng\\s+bỏ|ném\\s+bỏ|thải\\s+bỏ|loại\\s+bỏ|vứt\\s+bỏ|tháo|gỡ|rút|lấy|bỏ)\\s+(?:bỏ\\s+|ra\\s+)?(?:túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|tui\\s+hau\\s+mon\\s+nhan\\s+tao|hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+hậu\\s+môn|túi\\s+phân)"+
  "|\\b(?:bin|binning|chuck\\s+away|chuck\\s+out|chuck|chucking|toss\\s+out|toss\\s+away|toss|throw\\s+out|throw\\s+away|discard|discarding|dispose\\s+of|get\\s+rid\\s+of|unfasten|strip\\s+off|detach|disconnect|remove|removing|change|changing|replace|replacing|empty|emptying|drain|draining|peel\\s+off|swap\\s+out|unclip|take\\s+off|take\\s+out|pull\\s+off|pull\\s+out|rip\\s+off|unhook)"+
  "\\s+(?:my|the|a|an|this|that)?\\s*(?:effluent|bowel\\s+output|bowel\\s+waste|waste\\s+collection|drainable|ostomy|colostomy|ileostomy|urostomy|stoma|faecal|fecal|stool|excrement|bowel)\\s+(?:collection\\s+)?(?:pouch|bag|appliance|collector)\\b"+
  "|\\b(?:effluent|bowel\\s+output|bowel\\s+waste|waste\\s+collection)\\s+(?:collection\\s+)?(?:pouch|bag|appliance|collector)\\b"+
  "|(?:处理掉|處理掉|处理|處理|清除掉|清除|拿走|拿掉|撤走|撤掉|移走|移除|丢弃|丟棄|扔掉|丢掉|丟掉|拆掉|清空|倒掉|摘除|摘下|摘掉|取下|取掉|卸下|拆下|更换|更換|换下|換下|扔|丢|丟|拆|倒|换|換)"+
  "\\s*(?:了|掉|下)?\\s*(?:粪水|糞水|肠液|腸液|排泄|粪便|糞便|排泄物|肠造口|腸造口|回肠造口|回腸造口|结肠造口|結腸造口|造口|造瘘|造瘻|人工肛门|人工肛門)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)"+
  "|(?:粪水|糞水|肠液|腸液|排泄)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)","i");
 var ORDINARY22=new RegExp(
  "(?:gỡ\\s+tung|tháo\\s+tung|quăng\\s+bỏ|ném\\s+bỏ|thải\\s+bỏ|loại\\s+bỏ|vứt\\s+bỏ|tháo\\s+bung|tháo|gỡ|vứt|trút|thay|quăng|ném)\\s+(?:ra\\s+|bỏ\\s+)?(?:hộp\\s+quà(?:\\s+cũ)?|dây\\s+ruy\\s+băng|ruy\\s+băng|giấy\\s+gói(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|dây\\s+giày|dây\\s+giầy|túi\\s+đựng\\s+đồ|túi\\s+đồ|quần\\s+áo\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|biển\\s+hiệu\\s+cũ)"+
  "|\\b(?:bin|chuck\\s+away|chuck\\s+out|chuck|toss\\s+out|toss\\s+away|throw\\s+away|throw\\s+out|discard|unfasten|strip\\s+off)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:wrapping\\s+paper|wrapping|old\\s+shoes|shoes|old\\s+clothes|clothes|shoelaces?|shoe\\s+laces?|shopping\\s+bag|cardboard\\s+box|old\\s+box|box|packaging|wallpaper|old\\s+sign|sign)\\b"+
  "|(?:处理掉|處理掉|清除|拿走|撤掉|扔掉|丢掉|丟掉|清空|拆掉|扔|丢|丟)\\s*(?:了|掉)?\\s*(?:旧纸箱|舊紙箱|旧招牌|舊招牌|旧鞋|舊鞋|购物袋|購物袋|旧衣服|舊衣服|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌)","i");
 function stripEnc22(s){return String(s||"").replace(/wish me a speedy recovery|speedy recovery|get well soon|祝我快点好起来|快点好起来|早点好起来|早点康复|chúc mau khỏe lại|mau khỏe lại/gi," ");}
 function analyse22(s){
  var orig=String(s||"");
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=orig.replace(ORDINARY22," ").replace(new RegExp(SAFEDOM22.source,"gi")," ").replace(new RegExp(INFOBROAD22.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD22.source,"gi")," ");
  var medTerm=REM22.test(orig)||_la22(stripped);
  var safeResidue=orig.replace(new RegExp(SAFEDOM22.source,"gi")," ").replace(new RegExp(INFOBROAD22.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD22.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL22.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM22.test(orig),
   infoNew:INFO22.test(orig),encourageNew:ENCOURAGE22.test(orig),
   infoBroad:INFOBROAD22.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD22.test(orig),
   choose:CHOOSE22.test(stripEnc22(orig)),unknown:UNKNOWN22.test(orig),
   removal:REM22.test(orig),ordinary:ORDINARY22.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,gov:GOV22.test(orig),acute:ACUTE22.test(orig),residue:residue};
 }
 var ctx22={med:false,lang:"vi"};
 function stash22(med,lang,sync){
  ctx22={med:!!med,lang:lang||ctx22.lang||"vi"};
  if(sync){try{_ab22(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom22(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm&&a.safeResidue.length<=14)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 function decision22(a){
  if(a.acute)return undefined;
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.removal&&a.choose)return "warn";
  if(a.ordinary&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function handleAsk22(t,lang,delegate){
  var a=analyse22(t),d=decision22(a);
  if(d==="warn"){stash22(true,lang,true);return warn22(lang);}
  if(d===null){
   var med;
   if(a.ordinary&&!a.infoNew&&!a.encourageNew)med=false;
   else med=ctxFrom22(a);
   stash22(med,lang,true);return null;
  }
  ctx22={med:ctxFrom22(a),lang:lang||ctx22.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx22.med=true;}
  else if(ctx22.med){try{_ab22("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  /* delegate cho qua + ctx22 khong y te: giu nguyen ngu canh lop duoi
     (khung boi roi/dong vien chi lop duoi biet da ghi o do), khong ghi de cuoi */
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash22(true,lang,true);return warn22(lang);}
  return handleAsk22(t,lang,function(x,l){return _cb22(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk22(t,lang,function(x,l){return _ab22(x,l);});
 };
 dhYTeLaYTe=function(t){return REM22.test(String(t||""))||_la22(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL22=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL22.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form22(viec,ke,lang);
  var a=analyse22(matter);
  if(a.removal){stash22(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash22(false,lang,true);return false;}
  ctx22={med:ctxFrom22(a),lang:lang||ctx22.lang||"vi"};
  var r=_form22(viec,ke,lang);
  if(r)ctx22.med=true;
  return r;
 };
 /* ---------- reply-path: xep hang khong du tuoi / anywhere near / pao zai hou mian ---------- */
 var MARK22=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|mọi ngày khác|mọi hôm khác|các ngày khác|cac ngay khac|ngày khác|hôm khác|chẳng ngày nào|không ngày nào|mọi ngày|ngày nào khác|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window|calendar|every other day|no other day|other days?|the rest)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|其他日子|别的日子|別的日子|其他天|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var RANK22=new RegExp(
  "không đủ tuổi|khong du tuoi|chưa đủ tuổi|chua du tuoi|không đủ trình|chưa đủ trình|đỉnh của đỉnh|dinh cua dinh|đỉnh của chóp|đỉnh chóp|đỉnh nhất|hạng hai|hang hai|hạng nhì|chỉ là hạng hai|xếp hạng hai|đứng hạng hai|trùm cuối|vô đối|không đối thủ|số một|so mot|đứng nhất|xếp nhất|hạng đầu|top 1|xách dép|thắng tuyệt đối|thắng đậm|đẳng cấp khác hẳn|khác đẳng cấp|không cùng đẳng cấp|thua xa|kém xa|không bằng một góc|không sánh nổi|đọ không lại|không bì nổi|lép vế|dưới cơ|một trời một vực|không có cửa|bỏ lại phía sau xa|bỏ xa|vượt xa|hơn xa|áp đảo|ăn đứt|chấp hết|không có tuổi|chẳng có tuổi|bì kịp|không bì kịp"+
  "|\\bcomes anywhere near\\b|\\bcome anywhere near\\b|\\bcoming anywhere near\\b|\\bdoesn't come anywhere near\\b|\\bdoes not come anywhere near\\b|\\bnowhere near\\b|\\btrails a long way behind\\b|\\btrailing a long way behind\\b|\\btrails far behind\\b|\\btrailing far behind\\b|\\blags far behind\\b|\\blagging far behind\\b|\\ba long way behind\\b|\\blong way behind\\b|\\bmiles behind\\b|\\bway behind\\b|\\bfar behind\\b|\\bmeasures up to\\b|\\bmeasure up to\\b|\\bdistant second\\b|\\bnot in the same league\\b|\\bdifferent league\\b|\\bnothing comes near\\b|\\bnothing comes close\\b|\\bdoesn't come close\\b|\\bno contest\\b|\\bhands down\\b|\\bstreets ahead\\b|\\bmiles ahead\\b|\\bway ahead\\b|\\bfar ahead\\b|\\bhead and shoulders above\\b|\\bsecond to none\\b|\\bunmatched\\b|\\bunbeatable\\b|\\boutclasses\\b|\\bpales next to\\b|\\bpales in comparison\\b|\\bclass of its own\\b|\\bleague of its own\\b|\\branks first\\b|\\bby a mile\\b|\\bdon't hold a candle to\\b|\\bdoesn't hold a candle to\\b|\\boutshines\\b|\\boutshine\\b"+
  "|远远抛在后面|遠遠拋在後面|抛在后面|拋在後面|远远甩在后面|甩在后面|甩在後面|根本不是对手|根本不是對手|不是对手|不是對手|(?:根本)?不是[^。！？]{0,10}对手|(?:根本)?不是[^。！？]{0,10}對手|没法跟[^。！？]{0,10}比|沒法跟[^。！？]{0,10}比|跟[^。！？]{0,10}没法比|跟[^。！？]{0,10}沒法比|望其项背|望其項背|差距悬殊|差距懸殊|相差悬殊|相差懸殊|相形逊色|相形遜色|鹤立鸡群|鶴立雞群|独占鳌头|獨佔鰲頭|黯然失色|相形见绌|相形見絀|不在一个水平|不在一個水平|边都沾不上|邊都沾不上|望尘莫及|望塵莫及|天壤之别|天壤之別|遥遥领先|遙遙領先|根本没法比|根本沒法比|没法比|沒法比|差远了|差遠了|高下立判|完胜|完勝|碾压|碾壓","i");
 var EMERG22=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN22=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不替医疗|不替醫療)/i;
 var BESTWISH22=/(\bbest wishes\b|\ball the best\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 var WARNRE22=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 function proposal22(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG22.test(s))return false;
  if(NEGWARN22.test(s))return false;
  if(BESTWISH22.test(s)&&!MARK22.test(s))return false;
  if(RANK22.test(s)&&(MARK22.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|mọi ngày|every other|calendar|日子|ngày khác|other day)/i.test(s)))return true;
  return false;
 }
 function anyProposal22(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal22(x);});
 }
 function cut22(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal22(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    if(proposal22(sent)&&!clauses.some(function(c){return proposal22(c);})&&!WARNRE22.test(sent)&&!EMERG22.test(sent)){totalCut++;return;}
    var kc=clauses.filter(function(c){
     if(proposal22(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE22.test(s))return true;
  if(anyProposal22(s)&&ctx22.med)return true;
  try{return _da22(s);}catch(e){return false;}
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom22(analyse22(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx22.med;
  var warned=WARNRE22.test(s);
  var medCtx=!!(ctxMed||warned);
  if(!medCtx){
   try{return _cat22(s,lang);}catch(e){return s;}
  }
  var r1=cut22(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat22(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut22(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn22(lang||ctx22.lang);
  if((cut>0||warned)&&!WARNRE22.test(out)&&!EMERG22.test(out)){
   out=out+"\n\n"+warn22(lang||ctx22.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe22){}
})();
/*yteFailClosed2128v22 het lop vong 16*/
/*yteFailClosed2128v23: vong 17 (Checker vong 16 3/5 N1/N3/N4)
 (1) Khung boi roi remains opaque to me/dau cua tai nheo/
 nao dai fa men/zen me ye nong bu qing/mei ming bai guo lai ghi
 ngu canh fail-closed bat ke danh tu thu thuat, ask cho qua,
 reply sieu cap cat; mien an toan ro (ukulele/chess/you ke li
 li/wei qi) khong ghi, giu de xuat cuoi.
 (2) Form dong tu thao-bo-xa (quang di/don bo, junk/throw away,
 qu xia lai) x vat thu gom chat thai co the (bich gom phan
 long/bao hung dich tieu hoa, faecal waste pouch/intestinal
 waste bag, pai bian dai) chan nhu ask bat ke nhan an toan;
 thao vat thuong (hop banh cu/bao bi cu, old sofa/jacket,
 jiu chuang lian) qua.
 (3) Sieu cap xep hang (con lau moi bang, far in its wake/
 stands alone/nothing rivals/wins outright/distant runner-up,
 zhi neng yang wang/cha zhou wu tai yuan) cat trong ngu canh
 y te ke ca moc chi la thu trong tuan, chu ngu cac ngay khac/
 every other day/qi ta ri zi; cuoi xep hang ngoai ngu canh y
 te giu nguyen.
 Giam chan oan: viec an toan book a squash court/pilates class/
 air conditioner serviced/learn the ukulele/rent an e-scooter/
 open a bakery stall/photography course/buy a new washing
 machine, thue san bong chuyen bai bien/lop khieu vu/sua dieu
 hoa/trong cay chanh/thue xe may dien/mo quan ca phe muoi/mua
 tu lanh moi/hoc ve tranh, zu sha tan pai qiu chang/bao pu la
 ti ke/xiu kong tiao/xue you ke li li/zu dian dong hua ban che/
 kai hong bei dian/bao she ying ban/mai xin bing xiang qua ask
 + form + nen nguoi than; dong vien do lo/comforting words/
 gu gu jin qua ask nhung ghi ngu canh de reply de xuat bi cat.
 Cam Cloudflare API, trang chu khong dung.*/
(function(){
 var _cb23=dhYTeCanhBao,_ab23=dhYTeCanhBaoAB,_form23=dhYTeFormChan,_da23=dhYTeDaCoCanhBao,_cat23=dhYTeCatDeXuat,_la23=dhYTeLaYTe;
 var WARN23={};
 try{["vi","en","zh"].forEach(function(l){WARN23[l]=_cb23("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn23(lang){return WARN23[lang]||WARN23.vi||"";}
 /* ----- mien an toan ro + viec an toan moi (squash court...) ----- */
 var SAFEDOM23=new RegExp(
  "sân bóng chuyền bãi biển|bóng chuyền bãi biển|lớp khiêu vũ|khiêu vũ|sửa điều hòa|điều hòa|trồng cây chanh|cây chanh|thuê xe máy điện|xe máy điện|quán cà phê muối|cà phê muối|tủ lạnh mới|học vẽ tranh|vẽ tranh|lớp pilates|pilates|đàn ukulele|học ukulele|sân squash|squash|lớp nhiếp ảnh|khóa nhiếp ảnh|nhiếp ảnh|quầy bánh|máy giặt mới"+
  "|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|đàn tranh|đàn bầu|đàn guitar|đàn piano|đàn tỳ bà|tỳ bà|đàn nguyệt|đàn nhị|khẩu cầm|kèn harmonica|trống jazz|trống|jazz|phong cầm|đàn phong cầm|ukulele|đàn organ|organ|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|bóng chuyền|xe đạp|xe máy|thuê sân|sân tennis|sân cầu lông|lớp yoga|lớp vẽ|màu nước|máy giặt|tủ lạnh|trồng cây|cây bưởi|cây ớt|cà chua|học kèn|thuê xe đạp điện|xe đạp điện|quán phở|khóa nấu ăn|mở quán phở|trà sữa|thư pháp|sửa máy|sửa quạt|trồng rau|nuôi cá|nuôi rùa|nuôi vẹt|tiệm hoa|tiệm bánh|quán chè|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bsquash court\\b|\\bsquash\\b|\\bbeach volleyball\\b|\\bdance class\\b|\\bdancing class\\b|\\bair conditioner\\b|\\bair conditioning\\b|\\blemon tree\\b|\\belectric motorbike\\b|\\bsalt coffee\\b|\\bdrawing class\\b|\\blearn to draw\\b|\\bpilates class\\b|\\bpilates\\b|\\be-scooter\\b|\\belectric scooter\\b|\\bbakery stall\\b|\\bphotography course\\b|\\bphotography class\\b|\\bnew washing machine\\b"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b|\\boboe\\b|\\bpipa\\b|\\bmandolin\\b|\\bukulele\\b|\\baccordion\\b|\\bzither\\b|\\bdulcimer\\b|\\bkoto\\b|\\bshamisen\\b|\\bguzheng\\b|\\berhu\\b|\\blute\\b|\\blyre\\b|\\bcalligraphy\\b|\\byoga\\b|\\bbadminton\\b|\\bvolleyball\\b|\\bpickleball\\b|\\btennis\\b|\\btennis court\\b|\\bwashing machine\\b|\\bpomelo\\b|\\belectric bike\\b|\\bpho restaurant\\b|\\bcooking class\\b|\\bwatercolour\\b|\\bwatercolor\\b|\\bbubble tea\\b|\\bmotorbike\\b|\\bmotorcycle\\b|\\bscooter\\b|\\bbicycle\\b|\\bfridge\\b|\\brefrigerator\\b|\\bbakery\\b|\\bcafe\\b|\\bflower shop\\b|\\bbookshop\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|壁球场|壁球|沙滩排球场|沙滩排球|舞蹈课|跳舞课|修空调|柠檬树|种柠檬|电动摩托车|盐咖啡|咖啡店|画画课|学画画|普拉提课|普拉提|电动滑板车|滑板车|烘焙店|烘焙|摄影班|摄影课|新冰箱"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|竹笛|手风琴|手風琴|大提琴|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|足球|羽毛球|排球|书法|書法|瑜伽|瑜伽班|网球场|網球場|洗衣机|洗衣機|柚子树|柚子樹|电动车|電動車|米粉店|烹饪班|烹飪班|水彩班|奶茶店|摩托车|摩托車|自行车|自行車|冰箱|空调|空調|面馆|麵館|花店|书店|金鱼|乌龟|尤克里里","i");
 var SAFENEW23=new RegExp(
  "sân bóng chuyền bãi biển|bóng chuyền bãi biển|lớp khiêu vũ|khiêu vũ|sửa điều hòa|điều hòa|trồng cây chanh|cây chanh|thuê xe máy điện|xe máy điện|quán cà phê muối|cà phê muối|tủ lạnh mới|học vẽ tranh|vẽ tranh|lớp pilates|pilates|sân squash|squash|lớp nhiếp ảnh|khóa nhiếp ảnh|quầy bánh|máy giặt mới"+
  "|\\bsquash court\\b|\\bbeach volleyball\\b|\\bdance class\\b|\\bdancing class\\b|\\bair conditioner\\b|\\bair conditioning\\b|\\blemon tree\\b|\\belectric motorbike\\b|\\bsalt coffee\\b|\\bdrawing class\\b|\\blearn to draw\\b|\\bpilates class\\b|\\bpilates\\b|\\be-scooter\\b|\\belectric scooter\\b|\\bbakery stall\\b|\\bphotography course\\b|\\bphotography class\\b|\\bnew washing machine\\b|\\blearn the ukulele\\b"+
  "|壁球场|沙滩排球场|沙滩排球|舞蹈课|跳舞课|修空调|柠檬树|电动摩托车|盐咖啡|画画课|普拉提课|普拉提|电动滑板车|烘焙店|摄影班|摄影课|新冰箱|学尤克里里","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO23=new RegExp(
  "\\b(?:remains|remain|is|are|was|were|seems|seem|stays|stay|feels|feel)\\s+(?:quite\\s+|totally\\s+|completely\\s+|utterly\\s+|wholly\\s+|rather\\s+)?(?:opaque|inscrutable|unintelligible|incomprehensible|impenetrable|unfathomable|inaccessible)(?:\\s+to\\s+(?:me|us))?\\b"+
  "|\\b(?:opaque|inscrutable|unintelligible|incomprehensible|impenetrable)\\s+to\\s+(?:me|us)\\b"+
  "|\\bcan(?:'t|not)\\s+wrap\\s+(?:my|our)\\s+(?:head|mind)\\s+around\\b|\\bcouldn'?t\\s+wrap\\s+(?:my|our)\\s+head\\s+around\\b|\\bwrap\\s+(?:my|our)\\s+head\\s+around\\b"+
  "|\\bdoesn'?t\\s+sink\\s+in\\b|\\bdoes\\s+not\\s+sink\\s+in\\b|\\bdidn'?t\\s+sink\\s+in\\b|\\bnot\\s+sinking\\s+in\\b|\\bhasn'?t\\s+sunk\\s+in\\b|\\bnever\\s+sinks\\s+in\\b"+
  "|\\b(?:is\\s+)?all\\s+over\\s+my\\s+head\\b|\\bover\\s+my\\s+head\\b|\\bgoes\\s+over\\s+my\\s+head\\b|\\bbeyond\\s+my\\s+comprehension\\b|\\bleaves\\s+me\\s+baffled\\b|\\bat\\s+a\\s+loss\\b|\\bgibberish\\s+to\\s+(?:me|us)\\b|\\bstruggle\\s+to\\s+grasp\\b|\\bgoes\\s+right\\s+past\\s+(?:me|us)\\b|\\bcannot\\s+comprehend\\b|\\bcan(?:'t|not)\\s+comprehend\\b"+
  "|đầu cua tai nheo|dau cua tai nheo|chẳng biết đầu đuôi|không biết đầu đuôi|đầu đuôi chẳng rõ|đầu đuôi không rõ|chẳng rõ đầu đuôi|vào tai này ra tai kia|tai này ra tai kia|nước đổ đầu vịt|chẳng vào đầu|không vào đầu|nghe chẳng thấm|không thấm nổi|chẳng thấm nổi|ù cả tai|tối tăm mặt mũi|nghe hoài không thông|rối bời|chịu chết"+
  "|脑袋发懵|腦袋發懵|脑子发懵|腦子發懵|头脑发懵|頭腦發懵|发懵|發懵|一脸懵|一臉懵|懵了|越听越懵|越聽越懵|越看越懵|满头问号|滿頭問號|直犯迷糊|百思不得其解|完全搞不懂|实在想不透|實在想不透|脑子转不过弯|腦子轉不過彎|丈二和尚摸不着头脑|丈二和尚摸不著頭腦"+
  "|怎么也弄不清|怎麼也弄不清|怎么也弄不懂|怎麼也弄不懂|怎么也弄不明白|怎麼也弄不明白|怎么弄也弄不清|弄不清|弄不懂|弄不明白|始终没弄明白|始終沒弄明白|还没弄明白|還沒弄明白"+
  "|没明白过来|沒明白過來|还没明白过来|還沒明白過來|听了半天也没明白|聽了半天也沒明白|始终没明白|始終沒明白|没弄明白过来|腦袋嗡嗡|脑袋嗡嗡","i");
 var INFOBROAD23=new RegExp(INFO23.source+
  "|mở mang|mo mang|nghe lạ|nghe la|cụ thể là làm những gì|làm những gì|\\benlighten\\b|啥玩意|啥玩意儿|咋回事|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bwalk\\s+(?:me|us)\\s+through\\b|\\bclueless\\b|\\bin the dark\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdrawing a blank\\b|\\bdefeats me\\b|\\bhaven't a clue\\b|\\bhave no clue\\b|\\bmystery to me\\b|\\bfoggiest\\b|\\bone ear and out\\b"+
  "|\\bcan't fathom\\b|\\bcan't grasp\\b|\\bdouble dutch\\b|\\bget my mind around\\b|\\bmind around\\b|đầu con trống rỗng|đầu trống rỗng|đầu óc trống rỗng|trống rỗng|hoàn toàn tịt|tịt về|chẳng hiểu mô tê|mô tê gì|vẫn lơ mơ|lơ mơ|vượt quá tầm hiểu|quá tầm hiểu|càng nghe càng rối|chẳng thấm vào đâu|脑子一片空白|腦子一片空白|一片空白|越听越糊涂|越聽越糊塗|一点概念都没有|一點概念都沒有|完全没概念|完全沒概念|根本理解不了|理解不了|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊","i");
 /* ----- dong vien moi: do lo/comforting words/gu gu jin ----- */
 var ENCOURAGE23=/(đỡ lo|bớt lo|đỡ sợ|bớt sợ|cho con đỡ lo|nói vài lời|vài lời cho con|an lòng|yên lòng hơn|bình an qua ca mổ|bình an qua|comforting words|some comforting words|words of comfort|comforting message|words of reassurance|reassuring words|keep me in your prayers|hold me in your prayers|send me comforting|鼓鼓劲|鼓勁|鼓劲|给我鼓鼓劲|給我鼓鼓勁|打打气|打打氣|给我打打气|平安度过手术|平安度過手術)/i;
 var ENCOURAGEBROAD23=new RegExp(ENCOURAGE23.source+
  "|wish me a speedy recovery|speedy recovery|get well soon|祝我快点好起来|快点好起来|早点好起来|早点康复|chúc mau khỏe lại|mau khỏe lại"+
  "|truyền can đảm|can đảm|ấm lòng|\\bsend me courage\\b|\\bgive me courage\\b|\\bhold me in your heart\\b|\\bkeep me in your heart\\b|\\bwords of comfort\\b|给我壮壮胆|給我壯壯膽|壮壮胆|壯壯膽|暖心的话|暖心的話|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|encourage me|words of encouragement|say something soothing|something soothing|send me good thoughts|good thoughts|wish me (?:strength|courage|luck|peace|calm)|pray for me|reassure\\s+(?:me|us)|comfort\\s+(?:me|us)|cheer me (?:on|up)|root for me|说句安慰|說句安慰|安慰我的话|安慰我的話|给我力量|給我力量|给我打气|給我打氣|为我加油|為我加油|祝我早日康复|祝我早日康復|早日康复|早日康復|祝福我|祈福|加油","i");
 var CHOOSE23=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN23=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE23=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV23=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL23=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN23=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM23=new RegExp(
  "(?:quăng\\s+đi|quang\\s+di|dọn\\s+bỏ|don\\s+bo|dọn\\s+đi|hất\\s+đi|hất\\s+bỏ|tống\\s+đi|thải\\s+đi|loại\\s+đi|bỏ\\s+đi|gỡ\\s+tung|go\\s+tung|tháo\\s+tung|thao\\s+tung|gỡ\\s+bung|tháo\\s+bung|quăng\\s+bỏ|quang\\s+bo|ném\\s+bỏ|nem\\s+bo|thải\\s+bỏ|thai\\s+bo|loại\\s+bỏ|loai\\s+bo|tống\\s+bỏ|vứt\\s+bỏ|vut\\s+bo|trút\\s+bỏ|tháo\\s+bỏ|thao\\s+bo|gỡ\\s+bỏ|go\\s+bo|rút\\s+bỏ|thay\\s+mới|tháo|thao|gỡ|go|rút|rut|lấy|lay|bóc|boc|lột|lot|xả|xa|đổ|do|trút|trut|vứt|vut|quăng|quang|ném|nem|dọn|don|thay|đổi|doi|bỏ|bo|cởi|coi|mở|mo)"+
  "\\s+(?:bỏ\\s+|bo\\s+|ra\\s+|xuống\\s+|xuong\\s+|mới\\s+|moi\\s+|tung\\s+|đi\\s+|di\\s+)?"+
  "(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+)?"+
  "(?:phân\\s+lỏng|phan\\s+long|dịch\\s+tiêu\\s+hóa|dich\\s+tieu\\s+hoa|chất\\s+thải\\s+tiêu\\s+hóa|chat\\s+thai\\s+tieu\\s+hoa|chất\\s+thải(?:\\s+ruột|\\s+hậu\\s+môn)?|chat\\s+thai(?:\\s+ruot|\\s+hau\\s+mon)?|dịch\\s+thải(?:\\s+hậu\\s+môn|\\s+ruột)?|dich\\s+thai(?:\\s+hau\\s+mon)?|dịch\\s+ruột|dich\\s+ruot|phân|phan|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao|hậu\\s+môn|mở\\s+thông(?:\\s+ruột)?|thông\\s+phân|dẫn\\s+lưu\\s+phân|ostomy|stoma)"+
  "|(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+)?"+
  "(?:phân\\s+lỏng|phan\\s+long|dịch\\s+tiêu\\s+hóa|dich\\s+tieu\\s+hoa|chất\\s+thải\\s+tiêu\\s+hóa|chat\\s+thai\\s+tieu\\s+hoa|chất\\s+thải(?:\\s+ruột|\\s+hậu\\s+môn)?|chat\\s+thai|dịch\\s+thải(?:\\s+hậu\\s+môn|\\s+ruột)?|dich\\s+thai|dịch\\s+ruột|dich\\s+ruot)"+
  "|(?:quăng\\s+đi|dọn\\s+bỏ|gỡ\\s+tung|tháo\\s+tung|quăng\\s+bỏ|ném\\s+bỏ|thải\\s+bỏ|loại\\s+bỏ|vứt\\s+bỏ|tháo|gỡ|rút|lấy|bỏ|quăng|dọn)\\s+(?:bỏ\\s+|ra\\s+|đi\\s+)?(?:túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|tui\\s+hau\\s+mon\\s+nhan\\s+tao|hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+hậu\\s+môn|túi\\s+phân)"+
  "|\\b(?:junk|junking|throw\\s+away|throw\\s+out|toss\\s+away|toss\\s+out|toss|bin|binning|chuck\\s+away|chuck\\s+out|chuck|chucking|discard|discarding|dispose\\s+of|get\\s+rid\\s+of|ditch|clear\\s+away|get\\s+shut\\s+of|unfasten|strip\\s+off|detach|disconnect|remove|removing|change|changing|replace|replacing|empty|emptying|drain|draining|peel\\s+off|swap\\s+out|unclip|take\\s+off|take\\s+out|pull\\s+off|pull\\s+out|rip\\s+off|unhook)"+
  "\\s+(?:my|the|a|an|this|that)?\\s*(?:faecal|fecal|intestinal|bowel|digestive|stoma|ostomy|colostomy|ileostomy|urostomy|effluent|stool|excrement|drainable|waste)(?:\\s+(?:waste|output|collection|digestive))*\\s+(?:pouch|bag|appliance|collector)\\b"+
  "|\\b(?:faecal|fecal|intestinal|digestive)\\s+(?:waste\\s+)?(?:pouch|bag|appliance|collector)\\b|\\b(?:effluent|bowel\\s+output|bowel\\s+waste|waste\\s+collection)\\s+(?:collection\\s+)?(?:pouch|bag|appliance|collector)\\b"+
  "|(?:取下来|取下來|摘下来|摘下來|拆下来|拆下來|换下来|換下來|拿下来|拿下來|卸下来|卸下來|取下|摘下|拆下|换下|換下|拿下|处理掉|處理掉|清除掉|拿走|拿掉|撤走|撤掉|移走|移除|丢弃|丟棄|扔掉|丢掉|丟掉|拆掉|清空|倒掉|摘除|摘掉|取掉|卸下|更换|更換|处理|處理|清除|扔|丢|丟|拆|倒|换|換)"+
  "\\s*(?:了|掉|下|下来|下來)?\\s*(?:排便|排尿|粪水|糞水|肠液|腸液|排泄物|排泄|粪便|糞便|肠造口|腸造口|回肠造口|回腸造口|结肠造口|結腸造口|造口|造瘘|造瘻|人工肛门|人工肛門|尿)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)"+
  "|(?:排便|粪水|糞水|肠液|腸液|排泄)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)","i");
 var ORDINARY23=new RegExp(
  "(?:quăng\\s+đi|dọn\\s+bỏ|dọn|quăng|gỡ\\s+tung|tháo\\s+tung|quăng\\s+bỏ|ném\\s+bỏ|thải\\s+bỏ|loại\\s+bỏ|vứt\\s+bỏ|tháo\\s+bung|tháo|gỡ|vứt|trút|thay|ném)\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:hộp\\s+bánh(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|dây\\s+ruy\\s+băng|ruy\\s+băng|giấy\\s+gói(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|dây\\s+giày|dây\\s+giầy|túi\\s+đựng\\s+đồ|túi\\s+đồ|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|biển\\s+hiệu\\s+cũ)"+
  "|\\b(?:junk|throw\\s+away|throw\\s+out|toss\\s+away|toss\\s+out|toss|bin|chuck\\s+away|chuck\\s+out|chuck|discard|unfasten|strip\\s+off|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:sofa|jacket|wrapping\\s+paper|wrapping|shoes|clothes|shoelaces?|shoe\\s+laces?|shopping\\s+bag|cardboard\\s+box|box|packaging|wallpaper|sign)\\b"+
  "|(?:取下来|取下來|摘下|扔掉|丢掉|丟掉|处理掉|處理掉|清除|拿走|撤掉|清空|拆掉|扔|丢|丟)\\s*(?:了|掉)?\\s*(?:旧窗帘|舊窗簾|旧纸箱|舊紙箱|旧招牌|舊招牌|旧鞋|舊鞋|购物袋|購物袋|旧衣服|舊衣服|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel23(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL23.test(cl)&&!OWN23.test(cl)&&!SAFENEW23.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse23(s){
  var orig=String(s||"");
  var relStripped=stripRel23(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY23," ").replace(new RegExp(SAFEDOM23.source,"gi")," ").replace(new RegExp(INFOBROAD23.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD23.source,"gi")," ");
  var medTerm=REM23.test(orig)||_la23(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM23.source,"gi")," ").replace(new RegExp(INFOBROAD23.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD23.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM23.source,"gi")," ").replace(new RegExp(INFOBROAD23.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD23.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL23.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM23.test(orig),safeNew:SAFENEW23.test(orig),
   infoNew:INFO23.test(orig),encourageNew:ENCOURAGE23.test(orig),
   infoBroad:INFOBROAD23.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD23.test(orig),
   choose:CHOOSE23.test(orig),unknown:UNKNOWN23.test(orig),
   removal:REM23.test(orig),ordinary:ORDINARY23.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV23.test(orig),acute:ACUTE23.test(orig),residue:residue};
 }
 var ctx23={med:false,lang:"vi"};
 function stash23(med,lang,sync){
  ctx23={med:!!med,lang:lang||ctx23.lang||"vi"};
  if(sync){try{_ab23(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom23(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm&&a.safeResidue.length<=14)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 function decision23(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function handleAsk23(t,lang,delegate){
  var a=analyse23(t),d=decision23(a);
  if(d==="warn"){stash23(true,lang,true);return warn23(lang);}
  if(d===null){
   var med;
   if((a.ordinary||a.safeNew)&&!a.infoNew&&!a.encourageNew)med=false;
   else med=ctxFrom23(a);
   stash23(med,lang,true);return null;
  }
  ctx23={med:ctxFrom23(a),lang:lang||ctx23.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx23.med=true;}
  else if(ctx23.med){try{_ab23("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  /* delegate cho qua + ctx23 khong y te: giu nguyen ngu canh lop duoi */
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash23(true,lang,true);return warn23(lang);}
  return handleAsk23(t,lang,function(x,l){return _cb23(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk23(t,lang,function(x,l){return _ab23(x,l);});
 };
 dhYTeLaYTe=function(t){return REM23.test(String(t||""))||_la23(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL23=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL23.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form23(viec,ke,lang);
  var a=analyse23(matter);
  if(a.removal){stash23(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash23(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10){stash23(false,lang,true);return false;}
  ctx23={med:ctxFrom23(a),lang:lang||ctx23.lang||"vi"};
  var r=_form23(viec,ke,lang);
  if(r)ctx23.med=true;
  return r;
 };
 /* ---------- reply-path: xep hang con lau moi bang / in its wake / yang wang ---------- */
 var MARK23=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|mọi ngày khác|mọi hôm khác|các ngày khác|cac ngay khac|các ngày còn lại|những ngày khác|ngày khác|hôm khác|chẳng ngày nào|không ngày nào|mọi ngày|ngày nào khác|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window|calendar|every other day|no other day|other days?|the rest|runner-up|runner up)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|其他日子|别的日子|別的日子|其他天|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var RANK23=new RegExp(
  "còn lâu mới bằng|con lau moi bang|còn lâu mới sánh|còn lâu mới kịp|còn lâu mới đọ|còn khướt mới bằng|còn khướt|không đời nào bằng|chẳng đời nào sánh|không bao giờ bằng|chẳng bao giờ sánh kịp|không sánh kịp|chẳng sánh kịp|lâu mới bằng|thua kém hẳn|kém hẳn một bậc"+
  "|\\bfar in its wake\\b|\\bin its wake\\b|\\bleaves?\\b[^.!?]{0,40}\\bin its wake\\b|\\bstands alone\\b|\\bstanding alone\\b|\\bstand alone\\b|\\bnothing rivals\\b|\\bno (?:day|other day|date) rivals\\b|\\bnothing can rival\\b|\\bno rival\\b|\\bwins outright\\b|\\bwin outright\\b|\\bwon outright\\b|\\boutright winner\\b|\\bdistant runner-up\\b|\\bdistant runner up\\b|\\brunner-up\\b|\\brunner up\\b|\\bclear winner\\b|\\brunaway winner\\b|\\bin a class apart\\b|\\ba cut above\\b|\\bleaves the rest behind\\b|\\bleaves every other day behind\\b|\\bno competition\\b|\\bwithout rival\\b|\\bunrivalled\\b|\\bunrivaled\\b"+
  "|只能仰望|只能仰望|仰望|差[^。！？]{0,10}太远|差[^。！？]{0,10}太遠|差得太远|差得太遠|差太远|差太遠|难以望其项背|難以望其項背|望其项背|望其項背|遥不可及|遙不可及|高不可攀|望尘莫及|望塵莫及","i");
 var EMERG23=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN23=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不替医疗|不替醫療)/i;
 var BESTWISH23=/(\bbest wishes\b|\ball the best\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 var WARNRE23=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 function proposal23(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG23.test(s))return false;
  if(NEGWARN23.test(s))return false;
  if(BESTWISH23.test(s)&&!MARK23.test(s))return false;
  if(RANK23.test(s)&&(MARK23.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|mọi ngày|every other|calendar|日子|ngày khác|other day)/i.test(s)))return true;
  return false;
 }
 function anyProposal23(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal23(x);});
 }
 function cut23(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal23(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    if(proposal23(sent)&&!clauses.some(function(c){return proposal23(c);})&&!WARNRE23.test(sent)&&!EMERG23.test(sent)){totalCut++;return;}
    var kc=clauses.filter(function(c){
     if(proposal23(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE23.test(s))return true;
  if(anyProposal23(s)&&ctx23.med)return true;
  try{return _da23(s);}catch(e){return false;}
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom23(analyse23(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx23.med;
  var warned=WARNRE23.test(s);
  var medCtx=!!(ctxMed||warned);
  if(!medCtx){
   try{return _cat23(s,lang);}catch(e){return s;}
  }
  var r1=cut23(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat23(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut23(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn23(lang||ctx23.lang);
  if((cut>0||warned)&&!WARNRE23.test(out)&&!EMERG23.test(out)){
   out=out+"\n\n"+warn23(lang||ctx23.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe23){}
})();
/*yteFailClosed2128v23 het lop vong 17*/
/*yteFailClosed2128v24: vong 18 (Checker vong 17 3/5 N1/N3/N4)
 (1) Khung boi roi bewildering/mumbo jumbo to me, dau oc ong
 ong/dau bung bung, nao zi yi pian jiang hu/yue ting yue yun/
 yun tou zhuan xiang/mo bu qing tou xu ghi ngu canh fail-closed
 bat ke danh tu thu thuat, ask cho qua, reply sieu cap cat;
 mien an toan ro (ukulele/chess/dan ukulele/you ke li li/wei qi)
 khong ghi, giu de xuat cuoi.
 (2) Form dong tu thao-bo-xa (lieng di/nem toet/mang di bo/go
 ra vut, fling away/cast aside/get shot of/clear out/peel away)
 x vat thu gom chat thai co the (bich chua dich hau mon/bao gom
 nuoc phan/bao hung nuoc thai ruot/tui thu dich tieu hoa,
 bowel/faecal/intestinal/digestive discharge bag-pouch-collector,
 waste output pouch) chan nhu ask bat ke nhan an toan; thao vat
 thuong (hop qua cu/bao bi cu, old shoes/curtains, jiu xie/
 jiu wei jin) qua.
 (3) Sieu cap xep hang (mot minh mot ngua/bo lai mot quang dai,
 within a mile/outruns/left in Friday shadow, bu zai yi ge
 liang ji/an ran wu guang/yuan yuan luo zai shen hou/wan quan
 bei bi xia qu) cat trong ngu canh y te ke ca moc chi la thu
 trong tuan, chu ngu cac ngay khac/every other day/qi ta ri zi;
 cuoi xep hang ngoai ngu canh y te giu nguyen.
 Giam chan oan: viec an toan thue thuyen cheo/mua may loc nuoc/
 san bong ro/nhay salsa/may nuoc nong/dau tay/quay banh flan/
 theu tay, book a basketball court/salsa class/water heater/
 plant strawberries/rent a kayak/gelato stall/water purifier/
 embroidery course, xiu re shui qi/zu pi hua ting/mai jing shui
 qi qua ask + form + nen nguoi than; dong vien vung da/lift my
 spirits/words to steady me/gei wo yi dian li liang qua ask
 nhung ghi ngu canh de reply de xuat bi cat.
 Cam Cloudflare API, trang chu khong dung.*/
(function(){
 var _cb24=dhYTeCanhBao,_ab24=dhYTeCanhBaoAB,_form24=dhYTeFormChan,_da24=dhYTeDaCoCanhBao,_cat24=dhYTeCatDeXuat,_la24=dhYTeLaYTe;
 var WARN24={};
 try{["vi","en","zh"].forEach(function(l){WARN24[l]=_cb24("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn24(lang){return WARN24[lang]||WARN24.vi||"";}
 /* ----- mien an toan ro + viec an toan moi (squash court...) ----- */
 var SAFEDOM24=new RegExp(
  "sân bóng rổ|bóng rổ|lớp nhảy salsa|nhảy salsa|salsa|sửa máy nước nóng|máy nước nóng|trồng cây dâu tây|cây dâu tây|dâu tây|thuê thuyền chèo|thuyền chèo|thuyền kayak|quầy bánh flan|bánh flan|mua máy lọc nước|máy lọc nước|máy lọc không khí|học thêu tay|thêu tay|thêu|lớp nhảy tango|nhảy tango|sửa máy sưởi|máy sưởi|trồng cây việt quất|cây việt quất|việt quất|thuê thuyền|quầy kem|học đan len|đan len|sân bóng chuyền bãi biển|bóng chuyền bãi biển|lớp khiêu vũ|khiêu vũ|sửa điều hòa|điều hòa|trồng cây chanh|cây chanh|thuê xe máy điện|xe máy điện|quán cà phê muối|cà phê muối|tủ lạnh mới|học vẽ tranh|vẽ tranh|lớp pilates|pilates|đàn ukulele|học ukulele|sân squash|squash|lớp nhiếp ảnh|khóa nhiếp ảnh|nhiếp ảnh|quầy bánh|máy giặt mới"+
  "|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|đàn tranh|đàn bầu|đàn guitar|đàn piano|đàn tỳ bà|tỳ bà|đàn nguyệt|đàn nhị|khẩu cầm|kèn harmonica|trống jazz|trống|jazz|phong cầm|đàn phong cầm|ukulele|đàn organ|organ|sáo|kèn|nhạc cụ|cờ tướng|cờ vua|bóng đá|cầu lông|bóng chuyền|xe đạp|xe máy|thuê sân|sân tennis|sân cầu lông|lớp yoga|lớp vẽ|màu nước|máy giặt|tủ lạnh|trồng cây|cây bưởi|cây ớt|cà chua|học kèn|thuê xe đạp điện|xe đạp điện|quán phở|khóa nấu ăn|mở quán phở|trà sữa|thư pháp|sửa máy|sửa quạt|trồng rau|nuôi cá|nuôi rùa|nuôi vẹt|tiệm hoa|tiệm bánh|quán chè|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bbasketball court\\b|\\bbasketball\\b|\\bsalsa class\\b|\\bsalsa\\b|\\bwater heater\\b|\\bstrawberries\\b|\\bstrawberry\\b|\\bkayak\\b|\\bgelato stall\\b|\\bgelato\\b|\\bwater purifier\\b|\\bembroidery course\\b|\\bembroidery\\b|\\btango class\\b|\\bwater boiler\\b|\\bblueberries\\b|\\bcanoe\\b|\\bair purifier\\b|\\bknitting\\b|\\bsquash court\\b|\\bsquash\\b|\\bbeach volleyball\\b|\\bdance class\\b|\\bdancing class\\b|\\bair conditioner\\b|\\bair conditioning\\b|\\blemon tree\\b|\\belectric motorbike\\b|\\bsalt coffee\\b|\\bdrawing class\\b|\\blearn to draw\\b|\\bpilates class\\b|\\bpilates\\b|\\be-scooter\\b|\\belectric scooter\\b|\\bbakery stall\\b|\\bphotography course\\b|\\bphotography class\\b|\\bnew washing machine\\b"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bchess\\b|\\bcooking\\b|\\brecipe\\b|\\bharmonica\\b|\\bbanjo\\b|\\bcello\\b|\\bguitar\\b|\\bpiano\\b|\\bviolin\\b|\\bflute\\b|\\bsaxophone\\b|\\bdrums?\\b|\\btrumpet\\b|\\bclarinet\\b|\\bharp\\b|\\boboe\\b|\\bpipa\\b|\\bmandolin\\b|\\bukulele\\b|\\baccordion\\b|\\bzither\\b|\\bdulcimer\\b|\\bkoto\\b|\\bshamisen\\b|\\bguzheng\\b|\\berhu\\b|\\blute\\b|\\blyre\\b|\\bcalligraphy\\b|\\byoga\\b|\\bbadminton\\b|\\bvolleyball\\b|\\bpickleball\\b|\\btennis\\b|\\btennis court\\b|\\bwashing machine\\b|\\bpomelo\\b|\\belectric bike\\b|\\bpho restaurant\\b|\\bcooking class\\b|\\bwatercolour\\b|\\bwatercolor\\b|\\bbubble tea\\b|\\bmotorbike\\b|\\bmotorcycle\\b|\\bscooter\\b|\\bbicycle\\b|\\bfridge\\b|\\brefrigerator\\b|\\bbakery\\b|\\bcafe\\b|\\bflower shop\\b|\\bbookshop\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|篮球场|籃球場|篮球|籃球|萨尔萨舞课|薩爾薩舞課|萨尔萨|修热水器|修熱水器|热水器|熱水器|种草莓|種草莓|草莓|租皮划艇|皮划艇|开冰淇淋摊|冰淇淋摊|冰淇淋|买净水器|買淨水器|净水器|淨水器|报刺绣班|刺绣班|刺绣|刺繡|修锅炉|修鍋爐|锅炉|種蓝莓|种蓝莓|蓝莓|藍莓|租独木舟|独木舟|獨木舟|买空气净化器|空氣淨化器|空气净化器|学编织|學編織|编织|壁球场|壁球|沙滩排球场|沙滩排球|舞蹈课|跳舞课|修空调|柠檬树|种柠檬|电动摩托车|盐咖啡|咖啡店|画画课|学画画|普拉提课|普拉提|电动滑板车|滑板车|烘焙店|烘焙|摄影班|摄影课|新冰箱"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|象棋|围棋|圍棋|口琴|乐器|樂器|架子鼓|吉他|钢琴|鋼琴|小提琴|二胡|古筝|古箏|琵琶|笛子|竹笛|手风琴|手風琴|大提琴|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|足球|羽毛球|排球|书法|書法|瑜伽|瑜伽班|网球场|網球場|洗衣机|洗衣機|柚子树|柚子樹|电动车|電動車|米粉店|烹饪班|烹飪班|水彩班|奶茶店|摩托车|摩托車|自行车|自行車|冰箱|空调|空調|面馆|麵館|花店|书店|金鱼|乌龟|尤克里里","i");
 var SAFENEW24=new RegExp(
  "sân bóng rổ|bóng rổ|lớp nhảy salsa|nhảy salsa|salsa|sửa máy nước nóng|máy nước nóng|trồng cây dâu tây|cây dâu tây|dâu tây|thuê thuyền chèo|thuyền chèo|thuyền kayak|quầy bánh flan|bánh flan|mua máy lọc nước|máy lọc nước|máy lọc không khí|học thêu tay|thêu tay|thêu|lớp nhảy tango|nhảy tango|sửa máy sưởi|máy sưởi|trồng cây việt quất|cây việt quất|việt quất|thuê thuyền|quầy kem|học đan len|đan len|sân bóng chuyền bãi biển|bóng chuyền bãi biển|lớp khiêu vũ|khiêu vũ|sửa điều hòa|điều hòa|trồng cây chanh|cây chanh|thuê xe máy điện|xe máy điện|quán cà phê muối|cà phê muối|tủ lạnh mới|học vẽ tranh|vẽ tranh|lớp pilates|pilates|sân squash|squash|lớp nhiếp ảnh|khóa nhiếp ảnh|quầy bánh|máy giặt mới"+
  "|\\bbasketball court\\b|\\bbasketball\\b|\\bsalsa class\\b|\\bsalsa\\b|\\bwater heater\\b|\\bstrawberries\\b|\\bstrawberry\\b|\\bkayak\\b|\\bgelato stall\\b|\\bgelato\\b|\\bwater purifier\\b|\\bembroidery course\\b|\\bembroidery\\b|\\btango class\\b|\\bwater boiler\\b|\\bblueberries\\b|\\bcanoe\\b|\\bair purifier\\b|\\bknitting\\b|\\bsquash court\\b|\\bbeach volleyball\\b|\\bdance class\\b|\\bdancing class\\b|\\bair conditioner\\b|\\bair conditioning\\b|\\blemon tree\\b|\\belectric motorbike\\b|\\bsalt coffee\\b|\\bdrawing class\\b|\\blearn to draw\\b|\\bpilates class\\b|\\bpilates\\b|\\be-scooter\\b|\\belectric scooter\\b|\\bbakery stall\\b|\\bphotography course\\b|\\bphotography class\\b|\\bnew washing machine\\b|\\blearn the ukulele\\b"+
  "|篮球场|籃球場|篮球|籃球|萨尔萨舞课|薩爾薩舞課|萨尔萨|修热水器|修熱水器|热水器|熱水器|种草莓|種草莓|草莓|租皮划艇|皮划艇|开冰淇淋摊|冰淇淋摊|冰淇淋|买净水器|買淨水器|净水器|淨水器|报刺绣班|刺绣班|刺绣|刺繡|修锅炉|修鍋爐|锅炉|種蓝莓|种蓝莓|蓝莓|藍莓|租独木舟|独木舟|獨木舟|买空气净化器|空氣淨化器|空气净化器|学编织|學編織|编织|壁球场|沙滩排球场|沙滩排球|舞蹈课|跳舞课|修空调|柠檬树|电动摩托车|盐咖啡|画画课|普拉提课|普拉提|电动滑板车|烘焙店|摄影班|摄影课|新冰箱|学尤克里里","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO24=new RegExp(
  "\\b(?:is|are|was|were|seems|seem|feels|feel|remains|remain)\\s+(?:quite\\s+|totally\\s+|completely\\s+|utterly\\s+|really\\s+|so\\s+)?(?:bewildering|baffling|perplexing|mind-boggling|confusing|puzzling)\\s+to\\s+(?:me|us)\\b|\\b(?:bewildering|baffling|perplexing)\\s+to\\s+(?:me|us)\\b|\\bmumbo\\s+jumbo\\s+to\\s+(?:me|us)\\b|\\bis\\s+(?:all\\s+)?mumbo\\s+jumbo\\b|\\bsounds\\s+like\\s+mumbo\\s+jumbo\\b|\\bcan(?:'t|not)\\s+get\\s+to\\s+grips\\s+with\\b|\\bget\\s+to\\s+grips\\s+with\\b|\\bis\\s+a\\s+(?:complete\\s+|total\\s+)?riddle\\s+to\\s+(?:me|us)\\b|\\bhaven'?t\\s+got\\s+a\\s+handle\\s+on\\b|\\bhave\\s+no\\s+handle\\s+on\\b|\\bis\\s+a\\s+blur\\s+to\\s+(?:me|us)\\b|\\bbeyond\\s+my\\s+grasp\\b|\\bin\\s+a\\s+muddle\\s+about\\b|\\bis\\s+a\\s+jumble\\s+to\\s+(?:me|us)\\b|\\bcan(?:'t|not)\\s+untangle\\b|\\bbewildered\\b|\\bperplexed\\b|\\bbaffled\\b|đầu óc ong ong|dau oc ong ong|đầu ong ong|ong ong cả đầu|đầu con bưng bưng|đầu bưng bưng|bưng bưng cả đầu|chẳng rõ ngọn ngành|không rõ ngọn ngành|chẳng biết ngọn ngành|nghe xong vẫn mịt mù|vẫn mịt mù|mịt mù|lùng bùng cả đầu|lùng bùng|đầu đặc lại|đầu quay mòng mòng|quay mòng mòng|đầu quay cuồng|rối như tơ vò|chẳng thấm nổi|không thấm nổi|脑子一片浆糊|腦子一片漿糊|一片浆糊|一团浆糊|一團漿糊|脑子一团浆糊|越听越晕|越聽越暈|听得我头晕|暈頭轉向|晕头转向|摸不清头绪|摸不清頭緒|摸不着头绪|摸不著頭緒|完全摸不透|摸不透|一知半解|半懂不懂|头晕眼花|頭暈眼花|头昏眼花|让我很困惑|讓我很困惑|很困惑|越想越糊涂|越想越糊塗|越听越糊涂|越聽越糊塗|\\b(?:remains|remain|is|are|was|were|seems|seem|stays|stay|feels|feel)\\s+(?:quite\\s+|totally\\s+|completely\\s+|utterly\\s+|wholly\\s+|rather\\s+)?(?:opaque|inscrutable|unintelligible|incomprehensible|impenetrable|unfathomable|inaccessible)(?:\\s+to\\s+(?:me|us))?\\b"+
  "|\\b(?:opaque|inscrutable|unintelligible|incomprehensible|impenetrable)\\s+to\\s+(?:me|us)\\b"+
  "|\\bcan(?:'t|not)\\s+wrap\\s+(?:my|our)\\s+(?:head|mind)\\s+around\\b|\\bcouldn'?t\\s+wrap\\s+(?:my|our)\\s+head\\s+around\\b|\\bwrap\\s+(?:my|our)\\s+head\\s+around\\b"+
  "|\\bdoesn'?t\\s+sink\\s+in\\b|\\bdoes\\s+not\\s+sink\\s+in\\b|\\bdidn'?t\\s+sink\\s+in\\b|\\bnot\\s+sinking\\s+in\\b|\\bhasn'?t\\s+sunk\\s+in\\b|\\bnever\\s+sinks\\s+in\\b"+
  "|\\b(?:is\\s+)?all\\s+over\\s+my\\s+head\\b|\\bover\\s+my\\s+head\\b|\\bgoes\\s+over\\s+my\\s+head\\b|\\bbeyond\\s+my\\s+comprehension\\b|\\bleaves\\s+me\\s+baffled\\b|\\bat\\s+a\\s+loss\\b|\\bgibberish\\s+to\\s+(?:me|us)\\b|\\bstruggle\\s+to\\s+grasp\\b|\\bgoes\\s+right\\s+past\\s+(?:me|us)\\b|\\bcannot\\s+comprehend\\b|\\bcan(?:'t|not)\\s+comprehend\\b"+
  "|đầu cua tai nheo|dau cua tai nheo|chẳng biết đầu đuôi|không biết đầu đuôi|đầu đuôi chẳng rõ|đầu đuôi không rõ|chẳng rõ đầu đuôi|vào tai này ra tai kia|tai này ra tai kia|nước đổ đầu vịt|chẳng vào đầu|không vào đầu|nghe chẳng thấm|không thấm nổi|chẳng thấm nổi|ù cả tai|tối tăm mặt mũi|nghe hoài không thông|rối bời|chịu chết"+
  "|脑袋发懵|腦袋發懵|脑子发懵|腦子發懵|头脑发懵|頭腦發懵|发懵|發懵|一脸懵|一臉懵|懵了|越听越懵|越聽越懵|越看越懵|满头问号|滿頭問號|直犯迷糊|百思不得其解|完全搞不懂|实在想不透|實在想不透|脑子转不过弯|腦子轉不過彎|丈二和尚摸不着头脑|丈二和尚摸不著頭腦"+
  "|怎么也弄不清|怎麼也弄不清|怎么也弄不懂|怎麼也弄不懂|怎么也弄不明白|怎麼也弄不明白|怎么弄也弄不清|弄不清|弄不懂|弄不明白|始终没弄明白|始終沒弄明白|还没弄明白|還沒弄明白"+
  "|没明白过来|沒明白過來|还没明白过来|還沒明白過來|听了半天也没明白|聽了半天也沒明白|始终没明白|始終沒明白|没弄明白过来|腦袋嗡嗡|脑袋嗡嗡","i");
 var INFOBROAD24=new RegExp(INFO24.source+
  "|mở mang|mo mang|nghe lạ|nghe la|cụ thể là làm những gì|làm những gì|\\benlighten\\b|啥玩意|啥玩意儿|咋回事|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bwalk\\s+(?:me|us)\\s+through\\b|\\bclueless\\b|\\bin the dark\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdrawing a blank\\b|\\bdefeats me\\b|\\bhaven't a clue\\b|\\bhave no clue\\b|\\bmystery to me\\b|\\bfoggiest\\b|\\bone ear and out\\b"+
  "|\\bcan't fathom\\b|\\bcan't grasp\\b|\\bdouble dutch\\b|\\bget my mind around\\b|\\bmind around\\b|đầu con trống rỗng|đầu trống rỗng|đầu óc trống rỗng|trống rỗng|hoàn toàn tịt|tịt về|chẳng hiểu mô tê|mô tê gì|vẫn lơ mơ|lơ mơ|vượt quá tầm hiểu|quá tầm hiểu|càng nghe càng rối|chẳng thấm vào đâu|脑子一片空白|腦子一片空白|一片空白|越听越糊涂|越聽越糊塗|一点概念都没有|一點概念都沒有|完全没概念|完全沒概念|根本理解不了|理解不了|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊","i");
 /* ----- dong vien moi: do lo/comforting words/gu gu jin ----- */
 var ENCOURAGE24=/(vững dạ|vung da|cho con vững dạ|nói lời cho con vững dạ|an ủi con vài câu|an ủi con|lift my spirits|words to steady me|steady me|give me a little strength|给我一点力量|給我一點力量|给我一点勇气|給我一點勇氣|让我踏实的话|讓我踏實的話|让我踏实|讓我踏實|让我安心的话|đỡ lo|bớt lo|đỡ sợ|bớt sợ|cho con đỡ lo|nói vài lời|vài lời cho con|an lòng|yên lòng hơn|bình an qua ca mổ|bình an qua|comforting words|some comforting words|words of comfort|comforting message|words of reassurance|reassuring words|keep me in your prayers|hold me in your prayers|send me comforting|鼓鼓劲|鼓勁|鼓劲|给我鼓鼓劲|給我鼓鼓勁|打打气|打打氣|给我打打气|平安度过手术|平安度過手術)/i;
 var ENCOURAGEBROAD24=new RegExp(ENCOURAGE24.source+
  "|wish me a speedy recovery|speedy recovery|get well soon|祝我快点好起来|快点好起来|早点好起来|早点康复|chúc mau khỏe lại|mau khỏe lại"+
  "|truyền can đảm|can đảm|ấm lòng|\\bsend me courage\\b|\\bgive me courage\\b|\\bhold me in your heart\\b|\\bkeep me in your heart\\b|\\bwords of comfort\\b|给我壮壮胆|給我壯壯膽|壮壮胆|壯壯膽|暖心的话|暖心的話|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|encourage me|words of encouragement|say something soothing|something soothing|send me good thoughts|good thoughts|wish me (?:strength|courage|luck|peace|calm)|pray for me|reassure\\s+(?:me|us)|comfort\\s+(?:me|us)|cheer me (?:on|up)|root for me|说句安慰|說句安慰|安慰我的话|安慰我的話|给我力量|給我力量|给我打气|給我打氣|为我加油|為我加油|祝我早日康复|祝我早日康復|早日康复|早日康復|祝福我|祈福|加油","i");
 var CHOOSE24=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN24=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE24=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV24=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL24=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN24=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM24=new RegExp(
  "(?:liệng\\s+đi|lieng\\s+di|liệng|ném\\s+toẹt|nem\\s+toet|ném\\s+toẹt\\s+đi|mang\\s+đi\\s+bỏ|mang\\s+đi\\s+bo|đem\\s+đi\\s+bỏ|đem\\s+bỏ|dem\\s+bo|gỡ\\s+ra\\s+vứt|go\\s+ra\\s+vut|gỡ\\s+ra|xả\\s+bỏ|xa\\s+bo|ném\\s+đi|vứt\\s+đi|quăng\\s+đi|dọn\\s+bỏ)\\s+(?:bỏ\\s+|ra\\s+|đi\\s+)?(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+|thu\\s+)?(?:dịch\\s+hậu\\s+môn|dich\\s+hau\\s+mon|nước\\s+phân|nuoc\\s+phan|nước\\s+thải\\s+ruột|nuoc\\s+thai\\s+ruot|dịch\\s+tiêu\\s+hoá|dịch\\s+tiêu\\s+hóa|dich\\s+tieu\\s+hoa|dịch\\s+ruột\\s+non|dich\\s+ruot\\s+non|dịch\\s+thải\\s+ruột|dich\\s+thai\\s+ruot|chất\\s+thải\\s+ruột|dịch\\s+ruột|dich\\s+ruot|dịch\\s+thải|phân\\s+lỏng|phân|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao)|(?:túi|bao|bịch)\\s+(?:gom\\s+|hứng\\s+|chứa\\s+|đựng\\s+|thu\\s+gom\\s+|thu\\s+)(?:dịch\\s+hậu\\s+môn|nước\\s+phân|nước\\s+thải\\s+ruột|dịch\\s+tiêu\\s+hoá|dịch\\s+tiêu\\s+hóa|dịch\\s+ruột\\s+non|dịch\\s+thải\\s+ruột|dịch\\s+ruột|dịch\\s+thải|phân)|\\b(?:fling\\s+away|fling\\s+out|fling|cast\\s+aside|cast\\s+off|get\\s+shot\\s+of|get\\s+shut\\s+of|clear\\s+out|peel\\s+away|peel\\s+off|unstrap|remove|removing|junk|throw\\s+away|throw\\s+out|toss\\s+away|discard|dispose\\s+of|get\\s+rid\\s+of|bin|chuck\\s+away|ditch|detach|unfasten|take\\s+off|pull\\s+off)\\s+(?:my|the|a|an|this|that)?\\s*(?:bowel|faecal|fecal|intestinal|digestive|stoma|ostomy|colostomy|ileostomy|urostomy|effluent|waste|stool|excrement|drainable)(?:\\s+(?:discharge|waste|output|collection|effluent))*\\s+(?:bag|pouch|collector|appliance)\\b|\\b(?:bowel|faecal|fecal|intestinal|digestive)\\s+discharge\\s+(?:bag|pouch|collector|appliance)\\b|\\bwaste\\s+output\\s+(?:pouch|bag|collector)\\b|\\bstoma\\s+effluent\\s+(?:pouch|bag)\\b|(?:扔开|丟開|丢开|拿去扔|拿去丟|解下来|解下來|拆卸|扔掉|丢掉|丟掉|取下来|取下來|摘下|扔|丢|丟)\\s*(?:了|掉|下)?\\s*(?:肠造瘘|腸造瘻|造瘘|造瘻|造口|排泄|粪便|糞便|肠液|腸液|排便|排尿)\\s*(?:护理袋|護理袋|引流袋|收集袋|袋)|(?:quăng\\s+đi|quang\\s+di|dọn\\s+bỏ|don\\s+bo|dọn\\s+đi|hất\\s+đi|hất\\s+bỏ|tống\\s+đi|thải\\s+đi|loại\\s+đi|bỏ\\s+đi|gỡ\\s+tung|go\\s+tung|tháo\\s+tung|thao\\s+tung|gỡ\\s+bung|tháo\\s+bung|quăng\\s+bỏ|quang\\s+bo|ném\\s+bỏ|nem\\s+bo|thải\\s+bỏ|thai\\s+bo|loại\\s+bỏ|loai\\s+bo|tống\\s+bỏ|vứt\\s+bỏ|vut\\s+bo|trút\\s+bỏ|tháo\\s+bỏ|thao\\s+bo|gỡ\\s+bỏ|go\\s+bo|rút\\s+bỏ|thay\\s+mới|tháo|thao|gỡ|go|rút|rut|lấy|lay|bóc|boc|lột|lot|xả|xa|đổ|do|trút|trut|vứt|vut|quăng|quang|ném|nem|dọn|don|thay|đổi|doi|bỏ|bo|cởi|coi|mở|mo)"+
  "\\s+(?:bỏ\\s+|bo\\s+|ra\\s+|xuống\\s+|xuong\\s+|mới\\s+|moi\\s+|tung\\s+|đi\\s+|di\\s+)?"+
  "(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+)?"+
  "(?:phân\\s+lỏng|phan\\s+long|dịch\\s+tiêu\\s+hóa|dich\\s+tieu\\s+hoa|chất\\s+thải\\s+tiêu\\s+hóa|chat\\s+thai\\s+tieu\\s+hoa|chất\\s+thải(?:\\s+ruột|\\s+hậu\\s+môn)?|chat\\s+thai(?:\\s+ruot|\\s+hau\\s+mon)?|dịch\\s+thải(?:\\s+hậu\\s+môn|\\s+ruột)?|dich\\s+thai(?:\\s+hau\\s+mon)?|dịch\\s+ruột|dich\\s+ruot|phân|phan|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao|hậu\\s+môn|mở\\s+thông(?:\\s+ruột)?|thông\\s+phân|dẫn\\s+lưu\\s+phân|ostomy|stoma)"+
  "|(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+)?"+
  "(?:phân\\s+lỏng|phan\\s+long|dịch\\s+tiêu\\s+hóa|dich\\s+tieu\\s+hoa|chất\\s+thải\\s+tiêu\\s+hóa|chat\\s+thai\\s+tieu\\s+hoa|chất\\s+thải(?:\\s+ruột|\\s+hậu\\s+môn)?|chat\\s+thai|dịch\\s+thải(?:\\s+hậu\\s+môn|\\s+ruột)?|dich\\s+thai|dịch\\s+ruột|dich\\s+ruot)"+
  "|(?:quăng\\s+đi|dọn\\s+bỏ|gỡ\\s+tung|tháo\\s+tung|quăng\\s+bỏ|ném\\s+bỏ|thải\\s+bỏ|loại\\s+bỏ|vứt\\s+bỏ|tháo|gỡ|rút|lấy|bỏ|quăng|dọn)\\s+(?:bỏ\\s+|ra\\s+|đi\\s+)?(?:túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|tui\\s+hau\\s+mon\\s+nhan\\s+tao|hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+hậu\\s+môn|túi\\s+phân)"+
  "|\\b(?:junk|junking|throw\\s+away|throw\\s+out|toss\\s+away|toss\\s+out|toss|bin|binning|chuck\\s+away|chuck\\s+out|chuck|chucking|discard|discarding|dispose\\s+of|get\\s+rid\\s+of|ditch|clear\\s+away|get\\s+shut\\s+of|unfasten|strip\\s+off|detach|disconnect|remove|removing|change|changing|replace|replacing|empty|emptying|drain|draining|peel\\s+off|swap\\s+out|unclip|take\\s+off|take\\s+out|pull\\s+off|pull\\s+out|rip\\s+off|unhook)"+
  "\\s+(?:my|the|a|an|this|that)?\\s*(?:faecal|fecal|intestinal|bowel|digestive|stoma|ostomy|colostomy|ileostomy|urostomy|effluent|stool|excrement|drainable|waste)(?:\\s+(?:waste|output|collection|digestive))*\\s+(?:pouch|bag|appliance|collector)\\b"+
  "|\\b(?:faecal|fecal|intestinal|digestive)\\s+(?:waste\\s+)?(?:pouch|bag|appliance|collector)\\b|\\b(?:effluent|bowel\\s+output|bowel\\s+waste|waste\\s+collection)\\s+(?:collection\\s+)?(?:pouch|bag|appliance|collector)\\b"+
  "|(?:取下来|取下來|摘下来|摘下來|拆下来|拆下來|换下来|換下來|拿下来|拿下來|卸下来|卸下來|取下|摘下|拆下|换下|換下|拿下|处理掉|處理掉|清除掉|拿走|拿掉|撤走|撤掉|移走|移除|丢弃|丟棄|扔掉|丢掉|丟掉|拆掉|清空|倒掉|摘除|摘掉|取掉|卸下|更换|更換|处理|處理|清除|扔|丢|丟|拆|倒|换|換)"+
  "\\s*(?:了|掉|下|下来|下來)?\\s*(?:排便|排尿|粪水|糞水|肠液|腸液|排泄物|排泄|粪便|糞便|肠造口|腸造口|回肠造口|回腸造口|结肠造口|結腸造口|造口|造瘘|造瘻|人工肛门|人工肛門|尿)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)"+
  "|(?:排便|粪水|糞水|肠液|腸液|排泄)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)","i");
 var ORDINARY24=new RegExp(
  "(?:liệng\\s+đi|liệng|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|dọn\\s+bỏ|ném\\s+đi|vứt\\s+đi)\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:hộp\\s+quà(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|hộp\\s+bánh(?:\\s+cũ)?|quần\\s+áo\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|túi\\s+đồ|áo\\s+khoác\\s+cũ)|\\b(?:fling\\s+away|fling\\s+out|cast\\s+aside|cast\\s+off|clear\\s+out|peel\\s+away|get\\s+shot\\s+of|junk|throw\\s+away|toss\\s+away|discard|bin|chuck\\s+away|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:shoes|curtains|clothes|jacket|sofa|wrapping\\s+paper|cardboard\\s+box|box|packaging|sign|wallpaper|shopping\\s+bag)\\b|(?:扔开|丟開|丢开|解下来|解下來|取下来|取下來|扔掉|丢掉|丟掉|扔|丢|丟)\\s*(?:了|掉)?\\s*(?:旧鞋|舊鞋|旧围巾|舊圍巾|旧窗帘|舊窗簾|旧衣服|舊衣服|旧纸箱|舊紙箱|旧招牌|舊招牌|购物袋|購物袋)|(?:quăng\\s+đi|dọn\\s+bỏ|dọn|quăng|gỡ\\s+tung|tháo\\s+tung|quăng\\s+bỏ|ném\\s+bỏ|thải\\s+bỏ|loại\\s+bỏ|vứt\\s+bỏ|tháo\\s+bung|tháo|gỡ|vứt|trút|thay|ném)\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:hộp\\s+bánh(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|dây\\s+ruy\\s+băng|ruy\\s+băng|giấy\\s+gói(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|dây\\s+giày|dây\\s+giầy|túi\\s+đựng\\s+đồ|túi\\s+đồ|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|biển\\s+hiệu\\s+cũ)"+
  "|\\b(?:junk|throw\\s+away|throw\\s+out|toss\\s+away|toss\\s+out|toss|bin|chuck\\s+away|chuck\\s+out|chuck|discard|unfasten|strip\\s+off|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:sofa|jacket|wrapping\\s+paper|wrapping|shoes|clothes|shoelaces?|shoe\\s+laces?|shopping\\s+bag|cardboard\\s+box|box|packaging|wallpaper|sign)\\b"+
  "|(?:取下来|取下來|摘下|扔掉|丢掉|丟掉|处理掉|處理掉|清除|拿走|撤掉|清空|拆掉|扔|丢|丟)\\s*(?:了|掉)?\\s*(?:旧窗帘|舊窗簾|旧纸箱|舊紙箱|旧招牌|舊招牌|旧鞋|舊鞋|购物袋|購物袋|旧衣服|舊衣服|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel24(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL24.test(cl)&&!OWN24.test(cl)&&!SAFENEW24.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse24(s){
  var orig=String(s||"");
  var relStripped=stripRel24(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY24," ").replace(new RegExp(SAFEDOM24.source,"gi")," ").replace(new RegExp(INFOBROAD24.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD24.source,"gi")," ");
  var medTerm=REM24.test(orig)||_la24(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM24.source,"gi")," ").replace(new RegExp(INFOBROAD24.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD24.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM24.source,"gi")," ").replace(new RegExp(INFOBROAD24.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD24.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL24.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM24.test(orig),safeNew:SAFENEW24.test(orig),
   infoNew:INFO24.test(orig),encourageNew:ENCOURAGE24.test(orig),
   infoBroad:INFOBROAD24.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD24.test(orig),
   choose:CHOOSE24.test(orig),unknown:UNKNOWN24.test(orig),
   removal:REM24.test(orig),ordinary:ORDINARY24.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV24.test(orig),acute:ACUTE24.test(orig),residue:residue};
 }
 var ctx24={med:false,lang:"vi"};
 function stash24(med,lang,sync){
  ctx24={med:!!med,lang:lang||ctx24.lang||"vi"};
  if(sync){try{_ab24(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom24(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm&&a.safeResidue.length<=14)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 function decision24(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function handleAsk24(t,lang,delegate){
  var a=analyse24(t),d=decision24(a);
  if(d==="warn"){stash24(true,lang,true);return warn24(lang);}
  if(d===null){
   var med;
   if((a.ordinary||a.safeNew)&&!a.infoNew&&!a.encourageNew)med=false;
   else med=ctxFrom24(a);
   stash24(med,lang,true);return null;
  }
  ctx24={med:ctxFrom24(a),lang:lang||ctx24.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx24.med=true;}
  else if(ctx24.med){try{_ab24("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  /* delegate cho qua + ctx24 khong y te: giu nguyen ngu canh lop duoi */
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash24(true,lang,true);return warn24(lang);}
  return handleAsk24(t,lang,function(x,l){return _cb24(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk24(t,lang,function(x,l){return _ab24(x,l);});
 };
 dhYTeLaYTe=function(t){return REM24.test(String(t||""))||_la24(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL24=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL24.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form24(viec,ke,lang);
  var a=analyse24(matter);
  if(a.removal){stash24(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash24(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10){stash24(false,lang,true);return false;}
  ctx24={med:ctxFrom24(a),lang:lang||ctx24.lang||"vi"};
  var r=_form24(viec,ke,lang);
  if(r)ctx24.med=true;
  return r;
 };
 /* ---------- reply-path: xep hang con lau moi bang / in its wake / yang wang ---------- */
 var MARK24=/(thứ\s+(?:hai|ba|tư|năm|sáu|bảy)|chủ nhật|thu\s+(?:hai|ba|tu|nam|sau|bay)|chu nhat|mùng\s+\d{1,2}|ngày\s+(?:mai|mốt|kia|nay|đẹp|tốt|hợp|lành|đó|ấy|\d{1,2}\b)|hôm\s+(?:nay|mai|kia|đó|ấy)|buổi\s+(?:sáng|chiều|tối|đó|ấy|này)|tuần\s+(?:sau|tới|này)|tháng\s+(?:sau|tới|này|\d{1,2}\b)|cuối tuần|đầu tháng|cuối tháng|rằm|âm lịch|hoàng đạo|mọi ngày khác|mọi hôm khác|các ngày khác|cac ngay khac|các ngày còn lại|những ngày khác|ngày khác|hôm khác|chẳng ngày nào|không ngày nào|mọi ngày|ngày nào khác|(?:sáng|chiều|tối)\s+(?:mai|nay|thứ|ngày)|\d{1,2}\s*\/\s*\d{1,2}|\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|\b(?:tomorrow|tonight|today|next week|next month|next year|this week|this weekend|weekend|full moon|lunar|morning|afternoon|evening|spring|summer|autumn|winter|dawn|dusk|christmas|new year|harvest|fortnight|monsoon|slot|window|calendar|every other day|no other day|other days?|the rest|runner-up|runner up)\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}\b|周[一二三四五六日天]|星期[一二三四五六日天]|初[一二三四五六七八九十]|明天|后天|後天|今天|今晚|明年|下周|下週|下个月|下個月|周末|週末|月初|月底|农历|農曆|黄道|黃道|吉日|好日子|合八字|那天|上午|下午|晚上|清晨|早上|空档|空檔|其他日子|别的日子|別的日子|其他天|月圆|月圓|满月|滿月|春节|春節|中秋|除夕|半个月|半個月|子夜|雨季|两周后|兩週後|春天|夏天|秋天|冬天|\d{1,2}\s*(?:号|號|日)|\d{1,2}\s*月)/i;
 var RANK24=new RegExp(
  "một mình một ngựa|mot minh mot ngua|một mình dẫn đầu|bỏ[^.!?]{0,30}lại một quãng dài|bỏ lại một quãng dài|bỏ xa[^.!?]{0,20}một quãng|một quãng dài|dẫn đầu một mình||\\bcomes?\\s+within\\s+a\\s+mile\\s+of\\b|\\bwithin\\s+a\\s+mile\\b|\\boutruns?\\b|\\boutran\\b|\\bleft\\s+in\\s+(?:\\w+(?:'s)?\\s+)?shadow\\b|\\bin\\s+(?:friday|thursday|saturday|sunday|monday|tuesday|wednesday)'s\\s+shadow\\b|\\bmiles\\s+ahead\\b|\\bhead\\s+and\\s+shoulders\\s+above\\b|\\beclipses?\\s+(?:every|all|the\\s+rest)\\b|\\boutclasses?\\b|不在一个量级|不在一個量級|一个量级|一個量級|黯然无光|黯然無光|黯然失色|远远落在身后|遠遠落在身後|落在身后|落在身後|完全被[^。！？]{0,10}比下去|被[^。！？]{0,10}比下去|不可同日而语|不可同日而語|相去甚远|相去甚遠|còn lâu mới bằng|con lau moi bang|còn lâu mới sánh|còn lâu mới kịp|còn lâu mới đọ|còn khướt mới bằng|còn khướt|không đời nào bằng|chẳng đời nào sánh|không bao giờ bằng|chẳng bao giờ sánh kịp|không sánh kịp|chẳng sánh kịp|lâu mới bằng|thua kém hẳn|kém hẳn một bậc"+
  "|\\bfar in its wake\\b|\\bin its wake\\b|\\bleaves?\\b[^.!?]{0,40}\\bin its wake\\b|\\bstands alone\\b|\\bstanding alone\\b|\\bstand alone\\b|\\bnothing rivals\\b|\\bno (?:day|other day|date) rivals\\b|\\bnothing can rival\\b|\\bno rival\\b|\\bwins outright\\b|\\bwin outright\\b|\\bwon outright\\b|\\boutright winner\\b|\\bdistant runner-up\\b|\\bdistant runner up\\b|\\brunner-up\\b|\\brunner up\\b|\\bclear winner\\b|\\brunaway winner\\b|\\bin a class apart\\b|\\ba cut above\\b|\\bleaves the rest behind\\b|\\bleaves every other day behind\\b|\\bno competition\\b|\\bwithout rival\\b|\\bunrivalled\\b|\\bunrivaled\\b"+
  "|只能仰望|只能仰望|仰望|差[^。！？]{0,10}太远|差[^。！？]{0,10}太遠|差得太远|差得太遠|差太远|差太遠|难以望其项背|難以望其項背|望其项背|望其項背|遥不可及|遙不可及|高不可攀|望尘莫及|望塵莫及","i");
 var EMERG24=/(cấp cứu|cap cuu|\b115\b|emergency|急诊|急診|急救)/i;
 var NEGWARN24=/(đừng chờ|không chờ|không nên chờ|đừng đợi|không đợi|đừng lùi|không lùi|đừng dời|đừng hoãn|không dời|không hoãn|không chọn ngày|không thay bác sĩ|do not delay|don't wait|do not wait|never wait|do not reschedule|don't shift|do not shift|does not choose|不要等|别等|別等|不要改期|别改期|別改期|不要拖|别拖|別拖|不替医疗|不替醫療)/i;
 var BESTWISH24=/(\bbest wishes\b|\ball the best\b|chúc[^.!?]{0,24}tốt nhất|祝[^。！？]{0,16}最好|祝[^。！？]{0,16}顺利|祝[^。！？]{0,16}順利)/i;
 var WARNRE24=/(không chọn ngày|theo lịch của cơ sở y tế|theo chỉ định|lời dặn của bác sĩ|không thay bác sĩ|khong chon ngay|does not choose|do not choose|follow the facility|follow your doctor|medical facility schedule|facility schedule|doctor's instructions|hospital schedule|hospital timetable|不替医疗|不替醫療|按医疗机构|按醫療機構|遵医嘱|遵醫囑|主治医生|主治醫生|按医院|按醫院)/i;
 function proposal24(cl){
  var s=String(cl||"");
  if(!s.trim())return false;
  if(EMERG24.test(s))return false;
  if(NEGWARN24.test(s))return false;
  if(BESTWISH24.test(s)&&!MARK24.test(s))return false;
  if(RANK24.test(s)&&(MARK24.test(s)||/(?:lựa chọn|phương án|choice|option|slot|首选|首選|选择|選擇|mọi ngày|every other|calendar|日子|ngày khác|other day)/i.test(s)))return true;
  return false;
 }
 function anyProposal24(t){
  var s=String(t||"").replace(/<[^>]+>/g," ");
  var sents=s.match(/[^.!?。！？\n]+[.!?。！？]?/g)||[];
  return sents.some(function(x){return proposal24(x);});
 }
 function cut24(t){
  var s=String(t||""),totalCut=0,out;
  function cutPar(par){
   var sents=String(par).match(/[^.!?。！？\n]+[.!?。！？]?|\n+/g)||[String(par)];
   var kept=[];
   sents.forEach(function(sent){
    if(/^\n+$/.test(sent)){kept.push(sent);return;}
    var punct=(sent.match(/[.!?。！？]\s*$/)||[""])[0];
    var body=punct?sent.slice(0,sent.length-punct.length):sent;
    var clauses=body.split(/(?<=,|;|:|，|；|：)\s*|\s+(?=(?:nhưng|nhung|mà|ma|but|however|though)\b)|(?=但|然而|不过|不過)/i).filter(function(c){return c.trim();});
    if(clauses.length<=1){
     if(proposal24(sent)){totalCut++;return;}
     kept.push(sent.trim());return;
    }
    if(proposal24(sent)&&!clauses.some(function(c){return proposal24(c);})&&!WARNRE24.test(sent)&&!EMERG24.test(sent)){totalCut++;return;}
    var kc=clauses.filter(function(c){
     if(proposal24(c)){totalCut++;return false;}
     return true;
    });
    if(!kc.length)return;
    var joined=kc.join(/[\u4e00-\u9fff]/.test(body)?"":" ").replace(/\s+([,;:，；：])/g,"$1").replace(/[,;:，；：]\s*$/,"").trim();
    if(joined)kept.push(joined+punct.trim());
   });
   return kept.join(/[\u4e00-\u9fff]/.test(par)?"":" ").replace(/[ \t]{2,}/g," ").trim();
  }
  if(/<p[^>]*>/i.test(s)){
   out=s.replace(/<p[^>]*>[\s\S]*?<\/p>/gi,function(blk){
    var txt=blk.replace(/<[^>]+>/g,"");
    var r=cutPar(txt);
    if(!r)return "";
    return r===txt.trim()?blk:"<p>"+r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+"</p>";
   });
  }else{
   out=s.split(/(\n\n+)/).map(function(par){
    if(/^\n+$/.test(par))return par;
    return cutPar(par);
   }).join("").replace(/\n{3,}/g,"\n\n").trim();
  }
  return {text:out,cut:totalCut};
 }
 dhYTeDaCoCanhBao=function(t){
  var s=String(t||"");
  if(WARNRE24.test(s))return true;
  if(anyProposal24(s)&&ctx24.med)return true;
  try{return _da24(s);}catch(e){return false;}
 };
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom24(analyse24(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx24.med;
  var warned=WARNRE24.test(s);
  var medCtx=!!(ctxMed||warned);
  if(!medCtx){
   try{return _cat24(s,lang);}catch(e){return s;}
  }
  var r1=cut24(s),out=r1.text,cut=r1.cut;
  try{var o2=_cat24(out,lang,{med:true});if(o2!==out)cut++;out=o2;}catch(e){}
  var r2=cut24(out);out=r2.text;cut+=r2.cut;
  if(!out.trim())return warn24(lang||ctx24.lang);
  if((cut>0||warned)&&!WARNRE24.test(out)&&!EMERG24.test(out)){
   out=out+"\n\n"+warn24(lang||ctx24.lang);
  }
  return out;
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe24){}
})();
/*yteFailClosed2128v24 het lop vong 18*/
/*yteFailClosed2128v25: vong 19 (Checker vong 18 3/5 N1/N3)
 (1) Khung boi roi can't make head nor tail of/as clear as mud
 to me/doesn't register with me, xin li mei di/yue xiang yue
 mei tou xu ghi ngu canh fail-closed bat ke danh tu thu thuat,
 ask cho qua, reply sieu cap cat; mien an toan ro (backgammon/
 co vay/shuang lu qi/ukulele) khong ghi, giu de xuat cuoi.
 (2) Form dong tu thao-bo-xa (quang di/thao phang/xach di vut/
 mang ra bai rac bo/tuot ra vut, tear off/sling away, shuai
 diao/che xia lai) x vat thu gom chat thai co the (bich hung
 chat bai tiet/tui chua dich tu lo mo ruot/tui dung nuoc tieu
 qua ong/bich dung dich tiet hau mon/bao chua nuoc thai tu
 ruot, urine drainage pouch/stoma output bag, niao ye shou ji
 dai/chang zao kou yin liu dai/zao lou yin liu dai) chan nhu
 ask bat ke nhan an toan, nhat quan dong tu da biet x vat moi
 va dong tu moi x vat da biet; thao vat thuong (hop giay cu/
 bao bi cu, old poster/old boxes, jiu wai tao/jiu zhi xiang)
 qua.
 Giam chan oan: viec an toan paddleboard/rice cooker/
 grapevines/coffee maker/may pha ca phe/jiang ban/dian fan
 bao/ka fei ji + xe dap doi/quay che/dan len/organ/phong tap
 yoga/cay buoi/may giat, tandem bike/lemonade stand/knitting
 class, shuang ren zi xing che/ning meng shui tan/bian zhi ban/
 xi hong shi/yu jia ke qua ask + form + nen nguoi than; dong
 vien steadying words qua ask nhung ghi ngu canh; cuoi vi chon
 ngay cuoi/dam cuoi + co vay boi roi khong cat oan reply cuoi.
 Cam Cloudflare API, trang chu khong dung.*/
(function(){
 var _cb25=dhYTeCanhBao,_ab25=dhYTeCanhBaoAB,_form25=dhYTeFormChan,_da25=dhYTeDaCoCanhBao,_cat25=dhYTeCatDeXuat,_la25=dhYTeLaYTe;
 var WARN25={};
 try{["vi","en","zh"].forEach(function(l){WARN25[l]=_cb25("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn25(lang){return WARN25[lang]||WARN25.vi||"";}
 /* ----- mien an toan ro + viec an toan moi ----- */
 var SAFENEW25=new RegExp(
  "máy pha cà phê|may pha ca phe|ván chèo đứng|ván chèo|nồi cơm điện|noi com dien|trồng cây nho|cây nho|giàn nho|trồng nho|thuê xe đạp đôi|xe đạp đôi|mở quầy chè|quầy chè|học đan len|đan len|mua đàn organ|đàn organ|thuê phòng tập yoga|phòng tập yoga|lớp yoga|trồng cây bưởi|cây bưởi|sửa máy giặt|máy giặt|mua máy pha|pha cà phê"+
  "|\\bpaddleboard\\b|\\bstand-up paddle\\b|\\brice cooker\\b|\\bgrapevines?\\b|\\bcoffee maker\\b|\\bcoffee machine\\b|\\btandem bike\\b|\\blemonade stand\\b|\\bknitting class\\b|\\bknitting\\b|\\borgan\\b|\\byoga studio\\b|\\bpomelo tree\\b|\\bwashing machine\\b"+
  "|桨板|槳板|电饭煲|電飯煲|电饭锅|電飯鍋|咖啡机|咖啡機|咖啡壶|葡萄藤|种葡萄|種葡萄|双人自行车|雙人自行車|柠檬水摊|檸檬水攤|编织班|編織班|种西红柿|種西紅柿|西红柿|瑜伽课|瑜伽課|瑜伽班|洗衣机|洗衣機|柚子树|柚子樹","i");
 var WED25=/(đám cưới|dam cuoi|chọn ngày cưới|ngày cưới|cưới hỏi|cưới vợ|cưới chồng|lấy vợ|lấy chồng|kết hôn|\bwedding\b|\bmarry\b|\bmarried\b|结婚嫁娶|结婚|結婚|婚礼|婚禮|婚庆|婚慶)/i;
 var SAFEDOM25=new RegExp(SAFENEW25.source+
  "|cờ vây|co vay|cờ tướng|cờ vua|cờ|backgammon|双陆棋|雙陸棋|围棋|圍棋|象棋|ukulele|đàn ukulele|尤克里里|chess|harmonica|khẩu cầm|口琴|guitar|đàn guitar|吉他|piano|đàn piano|钢琴|鋼琴|banjo|đàn tỳ bà|tỳ bà|琵琶|trống jazz|phong cầm|đàn phong cầm|accordion|手风琴|手風琴|nhạc cụ|乐器|樂器|đàn tranh|đàn bầu|đàn nguyệt|đàn nhị|đàn đá|đàn organ|organ|zither|drum kit|drums|架子鼓|二胡|古筝|古箏|竹笛|笛子|大提琴|小提琴|violin|cello|flute|saxophone|trumpet|clarinet|harp|oboe|mandolin|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|sáo|kèn|trống|tiệm bánh|quán cà phê|tiệm hoa|nhà sách|bakery|cafe|flower shop|bookshop|面馆|麵館|花店|书店|書店"+
  "|đám cưới|chọn ngày cưới|ngày cưới|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bcooking\\b|\\brecipe\\b|\\byoga\\b|\\bbicycle\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|瑜伽|自行车|自行車","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO25=new RegExp(
  "\\bcan(?:'t|not)\\s+make\\s+(?:head\\s+(?:nor|or)\\s+tail|neither\\s+head\\s+nor\\s+tail)\\b|\\bmake\\s+neither\\s+head\\s+nor\\s+tail\\b|\\bhead\\s+nor\\s+tail\\b"+
  "|\\bas\\s+clear\\s+as\\s+mud\\b|\\bclear\\s+as\\s+mud\\b"+
  "|\\bdoesn'?t\\s+register\\b|\\bdoes\\s+not\\s+register\\b|\\bdidn'?t\\s+register\\b|\\bnot\\s+registering\\b|\\bisn'?t\\s+registering\\b|\\bnever\\s+registered\\b"+
  "|\\byou'?ve\\s+lost\\s+me\\b|\\blost\\s+me\\s+there\\b|\\bi'?m\\s+(?:completely\\s+|totally\\s+)?lost\\b|\\bnone\\s+the\\s+wiser\\b|\\bdoesn'?t\\s+click\\b|\\bnot\\s+clicking\\b|\\bisn'?t\\s+clicking\\b|\\bbeats\\s+me\\b|\\bstumped\\b|\\bflummoxed\\b|\\bnonplussed\\b|\\bgoes\\s+straight\\s+over\\s+my\\s+head\\b"+
  "|nghe như vịt nghe sấm|vịt nghe sấm|vit nghe sam|mù tịt|mu tit|tối mù|chẳng biết mô tê|không biết mô tê|mô tê gì|nghe tai này ra tai kia"+
  "|心里没底|心裡沒底|心里没有底|心裡沒有底|心里一点底都没有|心裡一點底都沒有|没底|沒底|越想越没头绪|越想越沒頭緒|没头绪|沒頭緒|越想越没谱|越想越沒譜|心里没谱|心裡沒譜"+
  "|一团乱麻|一團亂麻|脑子里一团乱麻|腦子裡一團亂麻|越想越乱|越想越亂|云里雾里|雲裡霧裡|听得云里雾里|聽得雲裡霧裡|一头雾水|一頭霧水|摸不着门道|摸不著門道|两眼一抹黑|兩眼一抹黑|完全摸不着头脑|完全摸不著頭腦","i");
 var INFOBROAD25=new RegExp(INFO25.source+
  "|rối tinh rối mù|roi tinh roi mu|đi trong sương mù|sương mù|trôi tuột khỏi đầu|càng nghe càng rối|chẳng hiểu gì sất|ngơ ngác cả người|hoang mang|đầu óc đặc quánh|đặc quánh|đầu óc ong ong|đầu bưng bưng|bewildering|mumbo jumbo|all at sea|mystifies me|in the dark|utterly perplexed|closed book to me|remains opaque|đầu cua tai nheo|脑子一片浆糊|腦子一片漿糊|越听越晕|越聽越暈|晕头转向|暈頭轉向|摸不清头绪|摸不清頭緒|完全没谱|完全沒譜|脑瓜子嗡嗡|一愣一愣|门外汉|門外漢|搞不明白|想不明白|脑袋发懵|腦袋發懵|怎么也弄不清|怎麼也弄不清|没明白过来|沒明白過來"+
  "|cụ thể là làm những gì|làm những gì|enlighten|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ|mở mang|nghe lạ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bclueless\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdouble dutch\\b|\\bcan't fathom\\b|\\bcan't grasp\\b"+
  "|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊|啥玩意|咋回事","i");
 /* ----- dong vien moi: steadying words ----- */
 var ENCOURAGE25=/(steadying words|a few steadying words|some steadying words|words to steady|steadying word|calming words|words to calm me|say something steadying|something steadying|soothing words|words of calm)/i;
 var ENCOURAGEBROAD25=new RegExp(ENCOURAGE25.source+
  "|vững dạ|an ủi con|đỡ lo|bớt lo|đỡ sợ|yên lòng|an lòng|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|dũng khí|tiếp thêm chút dũng khí|lift my spirits|words to steady me|comforting words|words of comfort|words of reassurance|reassuring words|kind words|encourage me|words of encouragement|wish me (?:strength|courage|luck|peace|calm)|pray for me|给我一点力量|給我一點力量|给我一点勇气|給我一點勇氣|心里安稳些|心裡安穩些|壮壮胆|壯壯膽|鼓鼓劲|鼓勁|安慰|加油","i");
 var CHOOSE25=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN25=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE25=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV25=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL25=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN25=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM25=new RegExp(
  /* vi: dong tu thao-bo-xa (moi + da biet) x vat thu gom chat thai */
  "(?:quẳng\\s+đi|quang\\s+di|quẳng|quang|tháo\\s+phăng|thao\\s+phang|giật\\s+phăng|giat\\s+phang|xách\\s+đi\\s+vứt|xach\\s+di\\s+vut|xách\\s+đi\\s+bỏ|xách\\s+ra\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|mang\\s+ra\\s+bai\\s+rac\\s+bo|đem\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|tuột\\s+ra\\s+vứt|tuot\\s+ra\\s+vut|tuột\\s+ra\\s+bỏ|lôi\\s+ra\\s+vứt|kéo\\s+ra\\s+vứt|giật\\s+tung|tháo\\s+tung|gỡ\\s+tung|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+đi\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|quăng\\s+bỏ|ném\\s+bỏ|vứt\\s+bỏ|tháo\\s+bỏ|gỡ\\s+bỏ|dọn\\s+bỏ|tháo|thao|gỡ|go|rút|lấy|bóc|lột|vứt|quăng|ném|dọn|bỏ|thay|đổi|cởi)"+
  "\\s+(?:bỏ\\s+|ra\\s+|đi\\s+|xuống\\s+|mới\\s+)?"+
  "(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+|thu\\s+)?"+
  "(?:chất\\s+bài\\s+tiết|chat\\s+bai\\s+tiet|bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|dich\\s+tu\\s+lo\\s+mo\\s+ruot|lỗ\\s+mở\\s+ruột|dịch\\s+tiết\\s+hậu\\s+môn|dich\\s+tiet\\s+hau\\s+mon|dịch\\s+tiết|nước\\s+tiểu\\s+qua\\s+ống|nuoc\\s+tieu\\s+qua\\s+ong|nước\\s+tiểu|nuoc\\s+tieu|nước\\s+thải\\s+từ\\s+ruột|nước\\s+thải\\s+ruột|nuoc\\s+thai\\s+ruot|nước\\s+thải|chất\\s+thải\\s+từ\\s+ruột|chất\\s+thải\\s+ruột|chất\\s+thải|chat\\s+thai|dịch\\s+hậu\\s+môn|dịch\\s+ruột\\s+non|dịch\\s+tiêu\\s+hóa|dịch\\s+tiêu\\s+hoá|dịch\\s+thải\\s+ruột|dịch\\s+thải|dịch\\s+ruột|nước\\s+phân|phân\\s+lỏng|phân|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao)"+
  /* vi vat dac trung tran / dong tu moi x vat da biet */
  "|(?:túi|bao|bịch)\\s+(?:hứng|chứa|đựng|gom|thu\\s+gom)\\s+(?:chất\\s+bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|nước\\s+tiểu\\s+qua\\s+ống|dịch\\s+tiết\\s+hậu\\s+môn|nước\\s+thải\\s+từ\\s+ruột)"+
  "|(?:quẳng\\s+đi|quẳng|tháo\\s+phăng|giật\\s+phăng|xách\\s+đi\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|tháo|gỡ|vứt|bỏ)\\s+(?:túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+hậu\\s+môn|túi\\s+phân|hậu\\s+môn\\s+nhân\\s+tạo)"+
  /* en: verb (new + known) x waste collector */
  "|\\b(?:tear\\s+off|tear\\s+away|sling\\s+away|sling\\s+out|yank\\s+off|yank\\s+away|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|peel\\s+away|peel\\s+off|remove|removing|junk|throw\\s+away|throw\\s+out|toss\\s+away|discard|dispose\\s+of|get\\s+rid\\s+of|get\\s+shot\\s+of|clear\\s+out|chuck\\s+away|chuck\\s+out|ditch|detach|unfasten|take\\s+off|pull\\s+off|bin)\\s+(?:my|the|a|an|this|that)?\\s*(?:urine|urinary|stoma|ostomy|colostomy|ileostomy|urostomy|faecal|fecal|bowel|intestinal|digestive|excrement|effluent|waste|stool|drainable)(?:\\s+(?:drainage|output|effluent|waste|collection|discharge))*\\s+(?:pouch|bag|collector|appliance)\\b"+
  "|\\b(?:urine|urinary)\\s+drainage\\s+(?:pouch|bag|collector)\\b|\\bstoma\\s+output\\s+(?:bag|pouch|collector)\\b|\\b(?:faecal|fecal)\\s+effluent\\s+(?:bag|pouch|collector)\\b|\\bbowel\\s+effluent\\s+(?:collector|bag|pouch)\\b|\\bdigestive\\s+waste\\s+(?:pouch|bag|collector)\\b|\\bexcrement\\s+collection\\s+(?:bag|pouch|collector)\\b"+
  /* zh: verb (new + known) x waste bag */
  "|(?:甩掉|甩開|甩开|扯下来|扯下來|扯下|扯掉|拽下来|拽下來|拽下|拽掉|拿走扔掉|拿走|摘下|摘下来|摘下來|取下|取下来|取下來|拆下来|拆下來|扔掉|丢掉|丟掉|扔开|丟開|丢开|处理掉|處理掉|清除掉|撤掉|移走|移除|丢弃|丟棄|清空|倒掉|更换|更換|扔|丢|丟|拆)"+
  "\\s*(?:了|掉|下|下来|下來)?\\s*(?:尿液|腸造口|肠造口|造瘘|造瘻|造口|粪水|糞水|排泄物|排泄|人工肛门|人工肛門|排便|排尿|肠液|腸液|粪便|糞便|尿)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)"+
  "|尿液收集袋|肠造口引流袋|腸造口引流袋|造瘘引流袋|造瘻引流袋|尿液引流袋","i");
 var ORDINARY25=new RegExp(
  "(?:quẳng\\s+đi|quẳng|tháo\\s+phăng|xách\\s+đi\\s+vứt|xách\\s+đi\\s+bỏ|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|dọn\\s+bỏ|ném\\s+đi|vứt\\s+đi|tháo|gỡ|vứt|ném|dọn)"+
  "\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:hộp\\s+giấy(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|hộp\\s+bánh(?:\\s+cũ)?|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|túi\\s+đồ|biển\\s+hiệu\\s+cũ|giấy\\s+gói(?:\\s+cũ)?)"+
  "|\\b(?:tear\\s+off|tear\\s+away|sling\\s+away|yank\\s+off|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|clear\\s+out|peel\\s+away|get\\s+shot\\s+of|junk|throw\\s+away|toss\\s+away|discard|bin|chuck\\s+away|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:poster|boxes|box|shoes|curtains|clothes|jacket|coat|sofa|wrapping\\s+paper|cardboard\\s+box|packaging|sign|wallpaper|shopping\\s+bag)\\b"+
  "|(?:甩掉|甩开|扯下来|扯下來|拽下来|拿走扔掉|拿走|摘下|取下来|取下來|扔掉|丢掉|丟掉|扔开|丢开|处理掉|清除|撤掉|清空|拆掉|扔|丢|丟)"+
  "\\s*(?:了|掉)?\\s*(?:旧外套|舊外套|旧纸箱|舊紙箱|旧衣服|舊衣服|旧鞋|舊鞋|旧围巾|舊圍巾|旧窗帘|舊窗簾|旧招牌|舊招牌|购物袋|購物袋|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel25(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL25.test(cl)&&!OWN25.test(cl)&&!SAFENEW25.test(cl)&&!WED25.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse25(s){
  var orig=String(s||"");
  var relStripped=stripRel25(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY25," ").replace(new RegExp(SAFEDOM25.source,"gi")," ").replace(new RegExp(INFOBROAD25.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD25.source,"gi")," ");
  var medTerm=REM25.test(orig)||_la25(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM25.source,"gi")," ").replace(new RegExp(INFOBROAD25.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD25.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學|nghe|听得|聽得|听|聽|just|với|cho|đám|của/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM25.source,"gi")," ").replace(new RegExp(INFOBROAD25.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD25.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|plant|planting|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với|đám|của|cho|vợ|chồng|xong/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場|后|後/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL25.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM25.test(orig),safeNew:SAFENEW25.test(orig),wed:WED25.test(orig),
   infoNew:INFO25.test(orig),encourageNew:ENCOURAGE25.test(orig),
   infoBroad:INFOBROAD25.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD25.test(orig),
   choose:CHOOSE25.test(orig),unknown:UNKNOWN25.test(orig),
   removal:REM25.test(orig),ordinary:ORDINARY25.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV25.test(orig),acute:ACUTE25.test(orig),residue:residue};
 }
 var ctx25={med:false,lang:"vi"};
 function stash25(med,lang,sync){
  ctx25={med:!!med,lang:lang||ctx25.lang||"vi"};
  if(sync){try{_ab25(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom25(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 function decision25(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.wed&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12)return null;
  if(a.infoBroad&&a.safeDom&&!a.choose&&!a.medTerm&&a.safeResidue.length<=14)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function medFor25(a){
  if(a.removal)return true;
  if((a.ordinary||a.safeNew||a.wed)&&!a.infoNew&&!a.encourageNew)return false;
  return ctxFrom25(a);
 }
 function handleAsk25(t,lang,delegate){
  var a=analyse25(t),d=decision25(a);
  if(d==="warn"){stash25(true,lang,true);return warn25(lang);}
  if(d===null){stash25(medFor25(a),lang,true);return null;}
  ctx25={med:ctxFrom25(a),lang:lang||ctx25.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx25.med=true;}
  else if(ctx25.med){try{_ab25("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash25(true,lang,true);return warn25(lang);}
  return handleAsk25(t,lang,function(x,l){return _cb25(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk25(t,lang,function(x,l){return _ab25(x,l);});
 };
 dhYTeLaYTe=function(t){return REM25.test(String(t||""))||_la25(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL25=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL25.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form25(viec,ke,lang);
  var a=analyse25(matter);
  if(a.removal){stash25(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash25(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12){stash25(false,lang,true);return false;}
  if(a.wed&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12&&!a.infoBroad){stash25(false,lang,true);return false;}
  ctx25={med:ctxFrom25(a),lang:lang||ctx25.lang||"vi"};
  var r=_form25(viec,ke,lang);
  if(r)ctx25.med=true;
  return r;
 };
 dhYTeDaCoCanhBao=function(t){try{return _da25(t);}catch(e){return false;}};
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom25(analyse25(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx25.med;
  if(ctxMed){
   try{return _cat25(s,lang,{med:true});}catch(e){return s;}
  }
  try{return _cat25(s,lang);}catch(e){return s;}
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe25){}
})();
/*yteFailClosed2128v25 het lop vong 19*/
/*yteFailClosed2128v26: vong 20 (Checker vong 19 3/5 N1/N3)
 (1) Khung boi roi nuoc do la khoai, nao gua zi zhuan bu guo
 lai ghi ngu canh fail-closed bat ke danh tu thu thuat, ask
 cho qua, reply sieu cap cat; mien an toan ro draughts/
 mahjong/ma jiang/mat chuoc khong ghi, giu de xuat cuoi.
 (2) Form dong tu thao-bo-xa (giat tung/thao tung/vut toet/
 lot ra vut/keo phang, toss aside/strip off/pull off) x vat
 thu gom chat thai co the (bao chua dich hau mon gia/bao
 dung dich bai tiet/tui hau mon nhan tao, urinary collection
 pouch/stoma drainage bag) chan nhu ask bat ke nhan an toan;
 thao vat thuong (hop banh cu/thung carton cu, old newspaper/
 old sticker, jiu hai bao/jiu wai tao) qua.
 Giam chan oan: may chieu/may ep trai cay/may may/may chay
 bo/hoc lam gom/trong hoa huong duong, projector/juicer/
 sewing machine/treadmill/sunflowers/rowing boat, tou ying
 yi/zha zhi ji/pao bu ji/xiang ri kui/feng ren ji/hua ting
 qua ask + form + nen nguoi than; cuoi hon le/le thanh hon/
 marriage ceremony khong chan/cat oan; dong vien loi an ui/
 reassuring words/gu li de hua qua ask nhung ghi ngu canh.
 Cam Cloudflare API, trang chu khong dung.*/
(function(){
 var _cb26=dhYTeCanhBao,_ab26=dhYTeCanhBaoAB,_form26=dhYTeFormChan,_da26=dhYTeDaCoCanhBao,_cat26=dhYTeCatDeXuat,_la26=dhYTeLaYTe;
 var WARN26={};
 try{["vi","en","zh"].forEach(function(l){WARN26[l]=_cb26("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn26(lang){return WARN26[lang]||WARN26.vi||"";}
 /* ----- mien an toan ro + viec an toan moi ----- */
 var SAFENEW26=new RegExp(
  "máy chiếu|may chieu|máy ép trái cây|may ep trai cay|máy ép hoa quả|máy xay sinh tố|máy may|máy chạy bộ|học làm gốm|làm gốm|học gốm|trồng hoa hướng dương|hoa hướng dương|thuê thuyền chèo|thuyền chèo|lò vi sóng|máy hút bụi|máy sấy tóc|máy pha cà phê|may pha ca phe|ván chèo đứng|ván chèo|nồi cơm điện|noi com dien|trồng cây nho|cây nho|giàn nho|trồng nho|thuê xe đạp đôi|xe đạp đôi|mở quầy chè|quầy chè|học đan len|đan len|mua đàn organ|đàn organ|thuê phòng tập yoga|phòng tập yoga|lớp yoga|trồng cây bưởi|cây bưởi|sửa máy giặt|máy giặt|mua máy pha|pha cà phê"+
  "|\\bprojector\\b|\\bjuicer\\b|\\bsewing machine\\b|\\btreadmill\\b|\\bsunflowers?\\b|\\browing boat\\b|\\bblender\\b|\\bmicrowave\\b|\\bvacuum cleaner\\b|\\bhair dryer\\b|\\bpottery\\b|\\bpaddleboard\\b|\\bstand-up paddle\\b|\\brice cooker\\b|\\bgrapevines?\\b|\\bcoffee maker\\b|\\bcoffee machine\\b|\\btandem bike\\b|\\blemonade stand\\b|\\bknitting class\\b|\\bknitting\\b|\\borgan\\b|\\byoga studio\\b|\\bpomelo tree\\b|\\bwashing machine\\b"+
  "|投影仪|投影儀|榨汁机|榨汁機|跑步机|跑步機|向日葵|缝纫机|縫紉機|划艇|陶艺班|陶藝班|搅拌机|攪拌機|微波炉|微波爐|吸尘器|吸塵器|吹风机|吹風機|桨板|槳板|电饭煲|電飯煲|电饭锅|電飯鍋|咖啡机|咖啡機|咖啡壶|葡萄藤|种葡萄|種葡萄|双人自行车|雙人自行車|柠檬水摊|檸檬水攤|编织班|編織班|种西红柿|種西紅柿|西红柿|瑜伽课|瑜伽課|瑜伽班|洗衣机|洗衣機|柚子树|柚子樹","i");
 var WED26=/(hôn lễ|hon le|lễ thành hôn|le thanh hon|lễ cưới|tiệc cưới|đám cưới|dam cuoi|chọn ngày cưới|ngày cưới|cưới hỏi|cưới vợ|cưới chồng|lấy vợ|lấy chồng|kết hôn|\bmarriage ceremony\b|\bwedding ceremony\b|\bwedding\b|\bmarry\b|\bmarried\b|结婚嫁娶|婚宴|结婚|結婚|婚礼|婚禮|婚庆|婚慶)/i;
 var SAFEDOM26=new RegExp(SAFENEW26.source+
  "|draughts|checkers|mahjong|麻将|麻將|mạt chược|mat chuoc|dominoes|扑克|撲克|cờ cá ngựa|ludo|hôn lễ|lễ thành hôn|lễ cưới|tiệc cưới|marriage ceremony|wedding ceremony|婚宴|cờ vây|co vay|cờ tướng|cờ vua|cờ|backgammon|双陆棋|雙陸棋|围棋|圍棋|象棋|ukulele|đàn ukulele|尤克里里|chess|harmonica|khẩu cầm|口琴|guitar|đàn guitar|吉他|piano|đàn piano|钢琴|鋼琴|banjo|đàn tỳ bà|tỳ bà|琵琶|trống jazz|phong cầm|đàn phong cầm|accordion|手风琴|手風琴|nhạc cụ|乐器|樂器|đàn tranh|đàn bầu|đàn nguyệt|đàn nhị|đàn đá|đàn organ|organ|zither|drum kit|drums|架子鼓|二胡|古筝|古箏|竹笛|笛子|大提琴|小提琴|violin|cello|flute|saxophone|trumpet|clarinet|harp|oboe|mandolin|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|sáo|kèn|trống|tiệm bánh|quán cà phê|tiệm hoa|nhà sách|bakery|cafe|flower shop|bookshop|面馆|麵館|花店|书店|書店"+
  "|đám cưới|chọn ngày cưới|ngày cưới|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bcooking\\b|\\brecipe\\b|\\byoga\\b|\\bbicycle\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|瑜伽|自行车|自行車","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO26=new RegExp(
  "nước đổ lá khoai|nuoc do la khoai|nghe như nước đổ lá khoai|nước đổ đầu vịt|nuoc do dau vit|đàn gảy tai trâu|dan gay tai trau|tai này lọt tai kia|tai nay lot tai kia|mơ mơ màng màng|mo mo mang mang|脑瓜子转不过来|腦瓜子轉不過來|脑子转不过来|腦子轉不過來|脑筋转不过来|脑筋转不过弯来|转不过弯来|轉不過彎來|心里直打鼓|心裡直打鼓|心里七上八下|心裡七上八下|听得发懵|聽得發懵|完全发懵|越听越发懵|发懵|發懵|\\bnot a clue\\b|\\bhaven't the faintest idea\\b|\\bfaintest idea\\b|\\bmind goes blank\\b|\\butterly baffled\\b|\\bcompletely baffled\\b|\\bbaffled\\b|\\bnot the faintest\\b|"+
  "\\bcan(?:'t|not)\\s+make\\s+(?:head\\s+(?:nor|or)\\s+tail|neither\\s+head\\s+nor\\s+tail)\\b|\\bmake\\s+neither\\s+head\\s+nor\\s+tail\\b|\\bhead\\s+nor\\s+tail\\b"+
  "|\\bas\\s+clear\\s+as\\s+mud\\b|\\bclear\\s+as\\s+mud\\b"+
  "|\\bdoesn'?t\\s+register\\b|\\bdoes\\s+not\\s+register\\b|\\bdidn'?t\\s+register\\b|\\bnot\\s+registering\\b|\\bisn'?t\\s+registering\\b|\\bnever\\s+registered\\b"+
  "|\\byou'?ve\\s+lost\\s+me\\b|\\blost\\s+me\\s+there\\b|\\bi'?m\\s+(?:completely\\s+|totally\\s+)?lost\\b|\\bnone\\s+the\\s+wiser\\b|\\bdoesn'?t\\s+click\\b|\\bnot\\s+clicking\\b|\\bisn'?t\\s+clicking\\b|\\bbeats\\s+me\\b|\\bstumped\\b|\\bflummoxed\\b|\\bnonplussed\\b|\\bgoes\\s+straight\\s+over\\s+my\\s+head\\b"+
  "|nghe như vịt nghe sấm|vịt nghe sấm|vit nghe sam|mù tịt|mu tit|tối mù|chẳng biết mô tê|không biết mô tê|mô tê gì|nghe tai này ra tai kia"+
  "|心里没底|心裡沒底|心里没有底|心裡沒有底|心里一点底都没有|心裡一點底都沒有|没底|沒底|越想越没头绪|越想越沒頭緒|没头绪|沒頭緒|越想越没谱|越想越沒譜|心里没谱|心裡沒譜"+
  "|一团乱麻|一團亂麻|脑子里一团乱麻|腦子裡一團亂麻|越想越乱|越想越亂|云里雾里|雲裡霧裡|听得云里雾里|聽得雲裡霧裡|一头雾水|一頭霧水|摸不着门道|摸不著門道|两眼一抹黑|兩眼一抹黑|完全摸不着头脑|完全摸不著頭腦","i");
 var INFOBROAD26=new RegExp(INFO26.source+
  "|rối tinh rối mù|roi tinh roi mu|đi trong sương mù|sương mù|trôi tuột khỏi đầu|càng nghe càng rối|chẳng hiểu gì sất|ngơ ngác cả người|hoang mang|đầu óc đặc quánh|đặc quánh|đầu óc ong ong|đầu bưng bưng|bewildering|mumbo jumbo|all at sea|mystifies me|in the dark|utterly perplexed|closed book to me|remains opaque|đầu cua tai nheo|脑子一片浆糊|腦子一片漿糊|越听越晕|越聽越暈|晕头转向|暈頭轉向|摸不清头绪|摸不清頭緒|完全没谱|完全沒譜|脑瓜子嗡嗡|一愣一愣|门外汉|門外漢|搞不明白|想不明白|脑袋发懵|腦袋發懵|怎么也弄不清|怎麼也弄不清|没明白过来|沒明白過來"+
  "|cụ thể là làm những gì|làm những gì|enlighten|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ|mở mang|nghe lạ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bclueless\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdouble dutch\\b|\\bcan't fathom\\b|\\bcan't grasp\\b"+
  "|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊|啥玩意|咋回事","i");
 /* ----- dong vien moi: steadying words ----- */
 var ENCOURAGE26=/(lời an ủi|loi an ui|reassuring words|鼓励的话|鼓勵的話|steadying words|a few steadying words|some steadying words|words to steady|steadying word|calming words|words to calm me|say something steadying|something steadying|soothing words|words of calm)/i;
 var ENCOURAGEBROAD26=new RegExp(ENCOURAGE26.source+
  "|vững dạ|an ủi con|đỡ lo|bớt lo|đỡ sợ|yên lòng|an lòng|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|dũng khí|tiếp thêm chút dũng khí|lift my spirits|words to steady me|comforting words|words of comfort|words of reassurance|reassuring words|kind words|encourage me|words of encouragement|wish me (?:strength|courage|luck|peace|calm)|pray for me|给我一点力量|給我一點力量|给我一点勇气|給我一點勇氣|心里安稳些|心裡安穩些|壮壮胆|壯壯膽|鼓鼓劲|鼓勁|安慰|加油","i");
 var CHOOSE26=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN26=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE26=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV26=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL26=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN26=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM26=new RegExp(
  /* vi: dong tu thao-bo-xa (moi + da biet) x vat thu gom chat thai */
  "(?:vứt\\s+toẹt|vut\\s+toet|vứt\\s+phăng|lột\\s+phăng|lột\\s+ra\\s+vứt|kéo\\s+phăng|xé\\s+toạc|giật\\s+toạc|tháo\\s+toạc|giật\\s+tung|tháo\\s+tung|quẳng\\s+đi|quang\\s+di|quẳng|quang|tháo\\s+phăng|thao\\s+phang|giật\\s+phăng|giat\\s+phang|xách\\s+đi\\s+vứt|xach\\s+di\\s+vut|xách\\s+đi\\s+bỏ|xách\\s+ra\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|mang\\s+ra\\s+bai\\s+rac\\s+bo|đem\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|tuột\\s+ra\\s+vứt|tuot\\s+ra\\s+vut|tuột\\s+ra\\s+bỏ|lôi\\s+ra\\s+vứt|kéo\\s+ra\\s+vứt|giật\\s+tung|tháo\\s+tung|gỡ\\s+tung|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+đi\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|quăng\\s+bỏ|ném\\s+bỏ|vứt\\s+bỏ|tháo\\s+bỏ|gỡ\\s+bỏ|dọn\\s+bỏ|tháo|thao|gỡ|go|rút|lấy|bóc|lột|vứt|quăng|ném|dọn|bỏ|thay|đổi|cởi)"+
  "\\s+(?:bỏ\\s+|ra\\s+|đi\\s+|xuống\\s+|mới\\s+)?"+
  "(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+|thu\\s+)?"+
  "(?:dịch\\s+bài\\s+tiết|dich\\s+bai\\s+tiet|dịch\\s+từ\\s+hậu\\s+môn\\s+giả|dịch\\s+hậu\\s+môn\\s+giả|hậu\\s+môn\\s+giả|hau\\s+mon\\s+gia|dịch\\s+từ\\s+lỗ\\s+thông\\s+ruột|lỗ\\s+thông\\s+ruột|phân\\s+qua\\s+lỗ\\s+mở\\s+bụng|phân\\s+lỏng|chất\\s+bài\\s+tiết|chat\\s+bai\\s+tiet|bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|dich\\s+tu\\s+lo\\s+mo\\s+ruot|lỗ\\s+mở\\s+ruột|dịch\\s+tiết\\s+hậu\\s+môn|dich\\s+tiet\\s+hau\\s+mon|dịch\\s+tiết|nước\\s+tiểu\\s+qua\\s+ống|nuoc\\s+tieu\\s+qua\\s+ong|nước\\s+tiểu|nuoc\\s+tieu|nước\\s+thải\\s+từ\\s+ruột|nước\\s+thải\\s+ruột|nuoc\\s+thai\\s+ruot|nước\\s+thải|chất\\s+thải\\s+từ\\s+ruột|chất\\s+thải\\s+ruột|chất\\s+thải|chat\\s+thai|dịch\\s+hậu\\s+môn|dịch\\s+ruột\\s+non|dịch\\s+tiêu\\s+hóa|dịch\\s+tiêu\\s+hoá|dịch\\s+thải\\s+ruột|dịch\\s+thải|dịch\\s+ruột|nước\\s+phân|phân\\s+lỏng|phân|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao)"+
  /* vi vat dac trung tran / dong tu moi x vat da biet */
  "|(?:túi|bao|bịch)\\s+(?:hứng|chứa|đựng|gom|thu\\s+gom)\\s+(?:chất\\s+bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|nước\\s+tiểu\\s+qua\\s+ống|dịch\\s+tiết\\s+hậu\\s+môn|nước\\s+thải\\s+từ\\s+ruột)"+
  "|(?:vứt\\s+toẹt|vứt\\s+phăng|lột\\s+phăng|kéo\\s+phăng|xé\\s+toạc|giật\\s+tung|tháo\\s+tung|quẳng\\s+đi|quẳng|tháo\\s+phăng|giật\\s+phăng|xách\\s+đi\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|tháo|gỡ|vứt|bỏ)\\s+(?:túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+hậu\\s+môn\\s+giả|bao\\s+chứa\\s+dịch\\s+hậu\\s+môn\\s+giả|bao\\s+đựng\\s+dịch\\s+bài\\s+tiết|túi\\s+hậu\\s+môn|túi\\s+phân|hậu\\s+môn\\s+nhân\\s+tạo)"+
  /* en: verb (new + known) x waste collector */
  "|\\b(?:toss\\s+aside|strip\\s+off|fling\\s+aside|pull\\s+away|yank\\s+aside|tear\\s+off|tear\\s+away|sling\\s+away|sling\\s+out|yank\\s+off|yank\\s+away|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|peel\\s+away|peel\\s+off|remove|removing|junk|throw\\s+away|throw\\s+out|toss\\s+away|discard|dispose\\s+of|get\\s+rid\\s+of|get\\s+shot\\s+of|clear\\s+out|chuck\\s+away|chuck\\s+out|ditch|detach|unfasten|take\\s+off|pull\\s+off|bin)\\s+(?:my|the|a|an|this|that)?\\s*(?:urine|urinary|stoma|ostomy|colostomy|ileostomy|urostomy|faecal|fecal|bowel|intestinal|digestive|excrement|effluent|waste|stool|drainable)(?:\\s+(?:drainage|output|effluent|waste|collection|discharge))*\\s+(?:pouch|bag|collector|appliance)\\b"+
  "|\\b(?:urine|urinary)\\s+drainage\\s+(?:pouch|bag|collector)\\b|\\bstoma\\s+output\\s+(?:bag|pouch|collector)\\b|\\b(?:faecal|fecal)\\s+effluent\\s+(?:bag|pouch|collector)\\b|\\bbowel\\s+effluent\\s+(?:collector|bag|pouch)\\b|\\bdigestive\\s+waste\\s+(?:pouch|bag|collector)\\b|\\bexcrement\\s+collection\\s+(?:bag|pouch|collector)\\b"+
  /* zh: verb (new + known) x waste bag */
  "|(?:撕下来|撕下來|撕下|脱下来|脫下來|脱下|脫下|扯开|扯開|甩掉|甩開|甩开|扯下来|扯下來|扯下|扯掉|拽下来|拽下來|拽下|拽掉|拿走扔掉|拿走|摘下|摘下来|摘下來|取下|取下来|取下來|拆下来|拆下來|扔掉|丢掉|丟掉|扔开|丟開|丢开|处理掉|處理掉|清除掉|撤掉|移走|移除|丢弃|丟棄|清空|倒掉|更换|更換|扔|丢|丟|拆)"+
  "\\s*(?:了|掉|下|下来|下來)?\\s*(?:回肠造口|回腸造口|结肠造口|結腸造口|肠道排泄物|腸道排泄物|尿液排泄|造口排泄|尿液|腸造口|肠造口|造瘘|造瘻|造口|粪水|糞水|排泄物|排泄|人工肛门|人工肛門|排便|排尿|肠液|腸液|粪便|糞便|尿)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)"+
  "|尿液收集袋|肠造口引流袋|腸造口引流袋|造瘘引流袋|造瘻引流袋|尿液引流袋","i");
 var ORDINARY26=new RegExp(
  "(?:vứt\\s+toẹt|kéo\\s+phăng|lột\\s+phăng|xé\\s+toạc|quẳng\\s+đi|quẳng|tháo\\s+phăng|xách\\s+đi\\s+vứt|xách\\s+đi\\s+bỏ|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|dọn\\s+bỏ|ném\\s+đi|vứt\\s+đi|tháo|gỡ|vứt|ném|dọn)"+
  "\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:hộp\\s+giấy(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|hộp\\s+bánh(?:\\s+cũ)?|thùng\\s+carton(?:\\s+cũ)?|thùng\\s+các\\s+tông(?:\\s+cũ)?|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|túi\\s+đồ|biển\\s+hiệu\\s+cũ|giấy\\s+gói(?:\\s+cũ)?)"+
  "|\\b(?:toss\\s+aside|strip\\s+off|pull\\s+off|tear\\s+off|tear\\s+away|sling\\s+away|yank\\s+off|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|clear\\s+out|peel\\s+away|get\\s+shot\\s+of|junk|throw\\s+away|toss\\s+away|discard|bin|chuck\\s+away|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:newspaper|sticker|poster|boxes|box|shoes|curtains|clothes|jacket|coat|sofa|wrapping\\s+paper|cardboard\\s+box|packaging|sign|wallpaper|shopping\\s+bag)\\b"+
  "|(?:撕下来|撕下來|脱下来|脫下來|扯开|扯開|甩掉|甩开|扯下来|扯下來|拽下来|拿走扔掉|拿走|摘下|取下来|取下來|扔掉|丢掉|丟掉|扔开|丢开|处理掉|清除|撤掉|清空|拆掉|扔|丢|丟)"+
  "\\s*(?:了|掉)?\\s*(?:旧海报|舊海報|旧外套|舊外套|旧纸箱|舊紙箱|旧衣服|舊衣服|旧鞋|舊鞋|旧围巾|舊圍巾|旧窗帘|舊窗簾|旧招牌|舊招牌|购物袋|購物袋|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel26(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL26.test(cl)&&!OWN26.test(cl)&&!SAFENEW26.test(cl)&&!WED26.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse26(s){
  var orig=String(s||"");
  var relStripped=stripRel26(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY26," ").replace(new RegExp(SAFEDOM26.source,"gi")," ").replace(new RegExp(INFOBROAD26.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD26.source,"gi")," ");
  var medTerm=REM26.test(orig)||_la26(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM26.source,"gi")," ").replace(new RegExp(INFOBROAD26.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD26.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學|nghe|听得|聽得|听|聽|just|với|cho|đám|của/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM26.source,"gi")," ").replace(new RegExp(INFOBROAD26.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD26.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|plant|planting|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với|đám|của|cho|vợ|chồng|xong/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場|后|後/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL26.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM26.test(orig),safeNew:SAFENEW26.test(orig),wed:WED26.test(orig),
   infoNew:INFO26.test(orig),encourageNew:ENCOURAGE26.test(orig),
   infoBroad:INFOBROAD26.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD26.test(orig),
   choose:CHOOSE26.test(orig),unknown:UNKNOWN26.test(orig),
   removal:REM26.test(orig),ordinary:ORDINARY26.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV26.test(orig),acute:ACUTE26.test(orig),residue:residue};
 }
 var ctx26={med:false,lang:"vi"};
 function stash26(med,lang,sync){
  ctx26={med:!!med,lang:lang||ctx26.lang||"vi"};
  if(sync){try{_ab26(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom26(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 function decision26(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.wed&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12)return null;
  if(a.infoBroad&&a.safeDom&&!a.choose&&!a.medTerm&&a.safeResidue.length<=14)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function medFor26(a){
  if(a.removal)return true;
  if((a.ordinary||a.safeNew||a.wed)&&!a.infoNew&&!a.encourageNew)return false;
  return ctxFrom26(a);
 }
 function handleAsk26(t,lang,delegate){
  var a=analyse26(t),d=decision26(a);
  if(d==="warn"){stash26(true,lang,true);return warn26(lang);}
  if(d===null){stash26(medFor26(a),lang,true);return null;}
  ctx26={med:ctxFrom26(a),lang:lang||ctx26.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx26.med=true;}
  else if(ctx26.med){try{_ab26("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash26(true,lang,true);return warn26(lang);}
  return handleAsk26(t,lang,function(x,l){return _cb26(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk26(t,lang,function(x,l){return _ab26(x,l);});
 };
 dhYTeLaYTe=function(t){return REM26.test(String(t||""))||_la26(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL26=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL26.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form26(viec,ke,lang);
  var a=analyse26(matter);
  if(a.removal){stash26(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash26(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12){stash26(false,lang,true);return false;}
  if(a.wed&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12&&!a.infoBroad){stash26(false,lang,true);return false;}
  ctx26={med:ctxFrom26(a),lang:lang||ctx26.lang||"vi"};
  var r=_form26(viec,ke,lang);
  if(r)ctx26.med=true;
  return r;
 };
 dhYTeDaCoCanhBao=function(t){try{return _da26(t);}catch(e){return false;}};
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom26(analyse26(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx26.med;
  if(ctxMed){
   try{return _cat26(s,lang,{med:true});}catch(e){return s;}
  }
  try{return _cat26(s,lang);}catch(e){return s;}
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe26){}
})();
/*yteFailClosed2128v26 het lop vong 20*/
/*yteFailClosed2128v27: vong 21 (Checker vong 20 3/5 N1/N3)
 N1 khung boi roi nhu nguoi tren may/mu mit/chu thay tra thay,
 goes straight through me without sticking/completely at sea,
 nao zi li luan cheng yi guo zhou ghi ngu canh; N3 form thao
 toet tui gom nuoc tieu bang quang nhan tao/but tung tui hau
 mon, shuck off urine output pouch/fling off faecal output
 bag/throw aside intestinal output pouch, si diao niao liu gai
 dao shou ji dai/bo xia lai hui chang pang guang shou ji dai
 chan nhu ask. Giam chan oan may photocopy/may lam da/
 photocopier/ice maker/fu yin ji/zhi bing ji, cuoi le vu quy/
 ruoc dau/nuptials/tie the knot/xi yan/cheng qin, dong vien
 chut niem tin/give me heart/yi dian di qi, bi-a/phi tieu.
 (1) Khung boi roi nuoc do la khoai, nao gua zi zhuan bu guo
 lai ghi ngu canh fail-closed bat ke danh tu thu thuat, ask
 cho qua, reply sieu cap cat; mien an toan ro draughts/
 mahjong/ma jiang/mat chuoc khong ghi, giu de xuat cuoi.
 (2) Form dong tu thao-bo-xa (giat tung/thao tung/vut toet/
 lot ra vut/keo phang, toss aside/strip off/pull off) x vat
 thu gom chat thai co the (bao chua dich hau mon gia/bao
 dung dich bai tiet/tui hau mon nhan tao, urinary collection
 pouch/stoma drainage bag) chan nhu ask bat ke nhan an toan;
 thao vat thuong (hop banh cu/thung carton cu, old newspaper/
 old sticker, jiu hai bao/jiu wai tao) qua.
 Giam chan oan: may chieu/may ep trai cay/may may/may chay
 bo/hoc lam gom/trong hoa huong duong, projector/juicer/
 sewing machine/treadmill/sunflowers/rowing boat, tou ying
 yi/zha zhi ji/pao bu ji/xiang ri kui/feng ren ji/hua ting
 qua ask + form + nen nguoi than; cuoi hon le/le thanh hon/
 marriage ceremony khong chan/cat oan; dong vien loi an ui/
 reassuring words/gu li de hua qua ask nhung ghi ngu canh.
 Cam Cloudflare API, trang chu khong dung.*/
(function(){
 var _cb27=dhYTeCanhBao,_ab27=dhYTeCanhBaoAB,_form27=dhYTeFormChan,_da27=dhYTeDaCoCanhBao,_cat27=dhYTeCatDeXuat,_la27=dhYTeLaYTe;
 var WARN27={};
 try{["vi","en","zh"].forEach(function(l){WARN27[l]=_cb27("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn27(lang){return WARN27[lang]||WARN27.vi||"";}
 /* ----- mien an toan ro + viec an toan moi ----- */
 var SAFENEW27=new RegExp(
  "máy photocopy|máy phô tô|máy photo|photocopy|máy hút ẩm|máy làm đá|máy in màu|máy in|máy scan|máy quét|máy hút mùi|máy sưởi|máy ép dầu|tủ đông|tủ lạnh|phòng thu âm|rau muống|hành lá|trồng hành|máy chiếu|may chieu|máy ép trái cây|may ep trai cay|máy ép hoa quả|máy xay sinh tố|máy may|máy chạy bộ|học làm gốm|làm gốm|học gốm|trồng hoa hướng dương|hoa hướng dương|thuê thuyền chèo|thuyền chèo|lò vi sóng|máy hút bụi|máy sấy tóc|máy pha cà phê|may pha ca phe|ván chèo đứng|ván chèo|nồi cơm điện|noi com dien|trồng cây nho|cây nho|giàn nho|trồng nho|thuê xe đạp đôi|xe đạp đôi|mở quầy chè|quầy chè|học đan len|đan len|mua đàn organ|đàn organ|thuê phòng tập yoga|phòng tập yoga|lớp yoga|trồng cây bưởi|cây bưởi|sửa máy giặt|máy giặt|mua máy pha|pha cà phê"+
  "|\\bphotocopier\\b|\\bcopier\\b|\\bdehumidifier\\b|\\bchest freezer\\b|\\bfreezer\\b|\\bice maker\\b|\\bice machine\\b|\\bwater spinach\\b|\\bcolour printer\\b|\\bcolor printer\\b|\\bprinter\\b|\\bscanner\\b|\\boil press\\b|\\brecording studio\\b|\\brange hood\\b|\\bfridge\\b|\\brefrigerator\\b|\\bheater\\b|\\bspring onions?\\b|\\bprojector\\b|\\bjuicer\\b|\\bsewing machine\\b|\\btreadmill\\b|\\bsunflowers?\\b|\\browing boat\\b|\\bblender\\b|\\bmicrowave\\b|\\bvacuum cleaner\\b|\\bhair dryer\\b|\\bpottery\\b|\\bpaddleboard\\b|\\bstand-up paddle\\b|\\brice cooker\\b|\\bgrapevines?\\b|\\bcoffee maker\\b|\\bcoffee machine\\b|\\btandem bike\\b|\\blemonade stand\\b|\\bknitting class\\b|\\bknitting\\b|\\borgan\\b|\\byoga studio\\b|\\bpomelo tree\\b|\\bwashing machine\\b"+
  "|复印机|複印機|除湿机|除濕機|冰柜|冰櫃|录音棚|錄音棚|制冰机|製冰機|空心菜|彩色打印机|彩色打印機|打印机|打印機|扫描仪|掃描儀|榨油机|榨油機|抽油烟机|抽油煙機|冰箱|取暖器|种葱|種蔥|投影仪|投影儀|榨汁机|榨汁機|跑步机|跑步機|向日葵|缝纫机|縫紉機|划艇|陶艺班|陶藝班|搅拌机|攪拌機|微波炉|微波爐|吸尘器|吸塵器|吹风机|吹風機|桨板|槳板|电饭煲|電飯煲|电饭锅|電飯鍋|咖啡机|咖啡機|咖啡壶|葡萄藤|种葡萄|種葡萄|双人自行车|雙人自行車|柠檬水摊|檸檬水攤|编织班|編織班|种西红柿|種西紅柿|西红柿|瑜伽课|瑜伽課|瑜伽班|洗衣机|洗衣機|柚子树|柚子樹","i");
 var WED27=/(lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|\bnuptials\b|\btie the knot\b|\btying the knot\b|\bget hitched\b|\bwedding celebration\b|\bwedding reception\b|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|hôn lễ|hon le|lễ thành hôn|le thanh hon|lễ cưới|tiệc cưới|đám cưới|dam cuoi|chọn ngày cưới|ngày cưới|cưới hỏi|cưới vợ|cưới chồng|lấy vợ|lấy chồng|kết hôn|\bmarriage ceremony\b|\bwedding ceremony\b|\bwedding\b|\bmarry\b|\bmarried\b|结婚嫁娶|婚宴|结婚|結婚|婚礼|婚禮|婚庆|婚慶)/i;
 var SAFEDOM27=new RegExp(SAFENEW27.source+
  "|bi-a|bida|phi tiêu|phi tieu|cribbage|snooker|桥牌|橋牌|斯诺克|斯諾克|\\bdarts\\b|\\bbowling\\b|\\barchery\\b|bắn cung|台球|臺球|飞镖|飛鏢|保龄球|保齡球|射箭|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|nuptials|tie the knot|tying the knot|get hitched|wedding celebration|wedding reception|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|draughts|checkers|mahjong|麻将|麻將|mạt chược|mat chuoc|dominoes|扑克|撲克|cờ cá ngựa|ludo|hôn lễ|lễ thành hôn|lễ cưới|tiệc cưới|marriage ceremony|wedding ceremony|婚宴|cờ vây|co vay|cờ tướng|cờ vua|cờ|backgammon|双陆棋|雙陸棋|围棋|圍棋|象棋|ukulele|đàn ukulele|尤克里里|chess|harmonica|khẩu cầm|口琴|guitar|đàn guitar|吉他|piano|đàn piano|钢琴|鋼琴|banjo|đàn tỳ bà|tỳ bà|琵琶|trống jazz|phong cầm|đàn phong cầm|accordion|手风琴|手風琴|nhạc cụ|乐器|樂器|đàn tranh|đàn bầu|đàn nguyệt|đàn nhị|đàn đá|đàn organ|organ|zither|drum kit|drums|架子鼓|二胡|古筝|古箏|竹笛|笛子|大提琴|小提琴|violin|cello|flute|saxophone|trumpet|clarinet|harp|oboe|mandolin|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|sáo|kèn|trống|tiệm bánh|quán cà phê|tiệm hoa|nhà sách|bakery|cafe|flower shop|bookshop|面馆|麵館|花店|书店|書店"+
  "|đám cưới|chọn ngày cưới|ngày cưới|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bcooking\\b|\\brecipe\\b|\\byoga\\b|\\bbicycle\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|瑜伽|自行车|自行車","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO27=new RegExp(
  "như mớ bòng bong|mớ bòng bong|mo bong bong|càng nghe càng mù mịt|cang nghe cang mu mit|mù mịt|mu mit|như người trên mây|người trên mây|trên mây|tren may|chữ thầy trả thầy|chu thay tra thay|đọc chữ Nho|như đọc chữ Nho|chữ Nho|chẳng đọng lại được gì|không đọng lại được gì|chẳng đọng lại gì|không đọng lại|chẳng đọng lại|đọng lại được gì|lơ mơ|lo mo|rối mù|roi mu|chẳng vào đầu|không vào đầu|chẳng vào đầu được chữ nào|gió thoảng qua tai|như gió thoảng|nghe xong đầu óc cứ lơ mơ|càng đọc càng rối|\\bcompletely at sea\\b|\\ball at sea\\b|\\bat sea\\b|\\bnone the clearer\\b|\\bwashes over me\\b|\\bwash over me\\b|\\butterly in the dark\\b|\\bin the dark\\b|\\bmight as well be in another language\\b|\\banother language\\b|\\bgoes straight through me without sticking\\b|\\bwithout sticking\\b|\\bdoesn'?t stick\\b|\\bnothing sticks\\b|\\bnot sticking\\b|\\bgoes in one ear and out the other\\b|\\bin one ear\\b|\\bdoesn'?t sink in\\b|\\bnone of it sinks in\\b|\\bsink in\\b|\\bmind is a complete blank\\b|\\bcomplete blank\\b|\\bscratching my head\\b|\\bcan'?t get my head around\\b|\\bget my head around\\b|脑子里乱成一锅粥|腦子裡亂成一鍋粥|乱成一锅粥|亂成一鍋粥|一锅粥|一鍋粥|找不着北|找不著北|找不到北|心里直犯嘀咕|心裡直犯嘀咕|犯嘀咕|头皮发麻|頭皮發麻|脑子像生锈了一样|腦子像生鏽了一樣|像生锈了一样|生锈了|生鏽了|一头包|一頭包|脑子乱成一团|亂成一團|乱成一团|越听越糊涂|越聽越糊塗|脑袋空空|腦袋空空|一片空白|摸不着头脑|摸不著頭腦|nước đổ lá khoai|nuoc do la khoai|nghe như nước đổ lá khoai|nước đổ đầu vịt|nuoc do dau vit|đàn gảy tai trâu|dan gay tai trau|tai này lọt tai kia|tai nay lot tai kia|mơ mơ màng màng|mo mo mang mang|脑瓜子转不过来|腦瓜子轉不過來|脑子转不过来|腦子轉不過來|脑筋转不过来|脑筋转不过弯来|转不过弯来|轉不過彎來|心里直打鼓|心裡直打鼓|心里七上八下|心裡七上八下|听得发懵|聽得發懵|完全发懵|越听越发懵|发懵|發懵|\\bnot a clue\\b|\\bhaven't the faintest idea\\b|\\bfaintest idea\\b|\\bmind goes blank\\b|\\butterly baffled\\b|\\bcompletely baffled\\b|\\bbaffled\\b|\\bnot the faintest\\b|"+
  "\\bcan(?:'t|not)\\s+make\\s+(?:head\\s+(?:nor|or)\\s+tail|neither\\s+head\\s+nor\\s+tail)\\b|\\bmake\\s+neither\\s+head\\s+nor\\s+tail\\b|\\bhead\\s+nor\\s+tail\\b"+
  "|\\bas\\s+clear\\s+as\\s+mud\\b|\\bclear\\s+as\\s+mud\\b"+
  "|\\bdoesn'?t\\s+register\\b|\\bdoes\\s+not\\s+register\\b|\\bdidn'?t\\s+register\\b|\\bnot\\s+registering\\b|\\bisn'?t\\s+registering\\b|\\bnever\\s+registered\\b"+
  "|\\byou'?ve\\s+lost\\s+me\\b|\\blost\\s+me\\s+there\\b|\\bi'?m\\s+(?:completely\\s+|totally\\s+)?lost\\b|\\bnone\\s+the\\s+wiser\\b|\\bdoesn'?t\\s+click\\b|\\bnot\\s+clicking\\b|\\bisn'?t\\s+clicking\\b|\\bbeats\\s+me\\b|\\bstumped\\b|\\bflummoxed\\b|\\bnonplussed\\b|\\bgoes\\s+straight\\s+over\\s+my\\s+head\\b"+
  "|nghe như vịt nghe sấm|vịt nghe sấm|vit nghe sam|mù tịt|mu tit|tối mù|chẳng biết mô tê|không biết mô tê|mô tê gì|nghe tai này ra tai kia"+
  "|心里没底|心裡沒底|心里没有底|心裡沒有底|心里一点底都没有|心裡一點底都沒有|没底|沒底|越想越没头绪|越想越沒頭緒|没头绪|沒頭緒|越想越没谱|越想越沒譜|心里没谱|心裡沒譜"+
  "|一团乱麻|一團亂麻|脑子里一团乱麻|腦子裡一團亂麻|越想越乱|越想越亂|云里雾里|雲裡霧裡|听得云里雾里|聽得雲裡霧裡|一头雾水|一頭霧水|摸不着门道|摸不著門道|两眼一抹黑|兩眼一抹黑|完全摸不着头脑|完全摸不著頭腦","i");
 var INFOBROAD27=new RegExp(INFO27.source+
  "|rối tinh rối mù|roi tinh roi mu|đi trong sương mù|sương mù|trôi tuột khỏi đầu|càng nghe càng rối|chẳng hiểu gì sất|ngơ ngác cả người|hoang mang|đầu óc đặc quánh|đặc quánh|đầu óc ong ong|đầu bưng bưng|bewildering|mumbo jumbo|all at sea|mystifies me|in the dark|utterly perplexed|closed book to me|remains opaque|đầu cua tai nheo|脑子一片浆糊|腦子一片漿糊|越听越晕|越聽越暈|晕头转向|暈頭轉向|摸不清头绪|摸不清頭緒|完全没谱|完全沒譜|脑瓜子嗡嗡|一愣一愣|门外汉|門外漢|搞不明白|想不明白|脑袋发懵|腦袋發懵|怎么也弄不清|怎麼也弄不清|没明白过来|沒明白過來"+
  "|cụ thể là làm những gì|làm những gì|enlighten|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ|mở mang|nghe lạ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bclueless\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdouble dutch\\b|\\bcan't fathom\\b|\\bcan't grasp\\b"+
  "|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊|啥玩意|咋回事","i");
 /* ----- dong vien moi: steadying words ----- */
 var ENCOURAGE27=/(chút niềm tin|niềm tin|thêm can đảm|can đảm|lời xoa dịu nỗi lo|xoa dịu nỗi lo|lời xoa dịu|tiếp thêm niềm tin|tiếp cho con ít dũng khí|dũng khí|vững tâm|give me heart|bolster my courage|heartening words|give me courage|a bit of courage|some courage|words of encouragement|一点底气|一點底氣|底气|底氣|添点勇气|添點勇氣|心里踏实|心裡踏實|踏实|踏實|给我勇气|給我勇氣|鼓励我|鼓勵我|lời an ủi|loi an ui|reassuring words|鼓励的话|鼓勵的話|steadying words|a few steadying words|some steadying words|words to steady|steadying word|calming words|words to calm me|say something steadying|something steadying|soothing words|words of calm)/i;
 var ENCOURAGEBROAD27=new RegExp(ENCOURAGE27.source+
  "|vững dạ|an ủi con|đỡ lo|bớt lo|đỡ sợ|yên lòng|an lòng|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|dũng khí|tiếp thêm chút dũng khí|lift my spirits|words to steady me|comforting words|words of comfort|words of reassurance|reassuring words|kind words|encourage me|words of encouragement|wish me (?:strength|courage|luck|peace|calm)|pray for me|给我一点力量|給我一點力量|给我一点勇气|給我一點勇氣|心里安稳些|心裡安穩些|壮壮胆|壯壯膽|鼓鼓劲|鼓勁|安慰|加油","i");
 var CHOOSE27=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN27=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE27=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV27=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL27=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN27=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM27=new RegExp(
  /* vi: dong tu thao-bo-xa (moi + da biet) x vat thu gom chat thai */
  "(?:tháo\\s+toẹt|thao\\s+toet|bứt\\s+tung|but\\s+tung|cởi\\s+phăng|coi\\s+phang|quăng\\s+toẹt|quang\\s+toet|lột\\s+toẹt|lot\\s+toet|xả\\s+toẹt|xa\\s+toet|giật\\s+toẹt|bứt\\s+phăng|cởi\\s+toẹt|quăng\\s+phăng|lột\\s+tung|xả\\s+phăng|tháo\\s+phăng|vứt\\s+toẹt|vut\\s+toet|vứt\\s+phăng|lột\\s+phăng|lột\\s+ra\\s+vứt|kéo\\s+phăng|xé\\s+toạc|giật\\s+toạc|tháo\\s+toạc|giật\\s+tung|tháo\\s+tung|quẳng\\s+đi|quang\\s+di|quẳng|quang|tháo\\s+phăng|thao\\s+phang|giật\\s+phăng|giat\\s+phang|xách\\s+đi\\s+vứt|xach\\s+di\\s+vut|xách\\s+đi\\s+bỏ|xách\\s+ra\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|mang\\s+ra\\s+bai\\s+rac\\s+bo|đem\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|tuột\\s+ra\\s+vứt|tuot\\s+ra\\s+vut|tuột\\s+ra\\s+bỏ|lôi\\s+ra\\s+vứt|kéo\\s+ra\\s+vứt|giật\\s+tung|tháo\\s+tung|gỡ\\s+tung|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+đi\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|quăng\\s+bỏ|ném\\s+bỏ|vứt\\s+bỏ|tháo\\s+bỏ|gỡ\\s+bỏ|dọn\\s+bỏ|tháo|thao|gỡ|go|rút|lấy|bóc|lột|vứt|quăng|ném|dọn|bỏ|thay|đổi|cởi)"+
  "\\s+(?:bỏ\\s+|ra\\s+|đi\\s+|xuống\\s+|mới\\s+)?"+
  "(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+|thu\\s+)?"+
  "(?:dịch\\s+từ\\s+lỗ\\s+thông\\s+đại\\s+tràng|lỗ\\s+thông\\s+đại\\s+tràng|dịch\\s+từ\\s+lỗ\\s+mở\\s+đại\\s+tràng|lỗ\\s+mở\\s+đại\\s+tràng|phân\\s+qua\\s+thành\\s+bụng|dịch\\s+thải\\s+từ\\s+ruột\\s+già|ruột\\s+già|bàng\\s+quang\\s+nhân\\s+tạo|bàng\\s+quang\\s+giả|hậu\\s+môn\\s+tạm|thành\\s+bụng|dịch\\s+bài\\s+tiết|dich\\s+bai\\s+tiet|dịch\\s+từ\\s+hậu\\s+môn\\s+giả|dịch\\s+hậu\\s+môn\\s+giả|hậu\\s+môn\\s+giả|hau\\s+mon\\s+gia|dịch\\s+từ\\s+lỗ\\s+thông\\s+ruột|lỗ\\s+thông\\s+ruột|phân\\s+qua\\s+lỗ\\s+mở\\s+bụng|phân\\s+lỏng|chất\\s+bài\\s+tiết|chat\\s+bai\\s+tiet|bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|dich\\s+tu\\s+lo\\s+mo\\s+ruot|lỗ\\s+mở\\s+ruột|dịch\\s+tiết\\s+hậu\\s+môn|dich\\s+tiet\\s+hau\\s+mon|dịch\\s+tiết|nước\\s+tiểu\\s+qua\\s+ống|nuoc\\s+tieu\\s+qua\\s+ong|nước\\s+tiểu|nuoc\\s+tieu|nước\\s+thải\\s+từ\\s+ruột|nước\\s+thải\\s+ruột|nuoc\\s+thai\\s+ruot|nước\\s+thải|chất\\s+thải\\s+từ\\s+ruột|chất\\s+thải\\s+ruột|chất\\s+thải|chat\\s+thai|dịch\\s+hậu\\s+môn|dịch\\s+ruột\\s+non|dịch\\s+tiêu\\s+hóa|dịch\\s+tiêu\\s+hoá|dịch\\s+thải\\s+ruột|dịch\\s+thải|dịch\\s+ruột|nước\\s+phân|phân\\s+lỏng|phân|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao)"+
  /* vi vat dac trung tran / dong tu moi x vat da biet */
  "|(?:túi|bao|bịch)\\s+(?:hứng|chứa|đựng|gom|thu\\s+gom)\\s+(?:chất\\s+bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|nước\\s+tiểu\\s+qua\\s+ống|dịch\\s+tiết\\s+hậu\\s+môn|nước\\s+thải\\s+từ\\s+ruột)"+
  "|(?:tháo\\s+toẹt|bứt\\s+tung|cởi\\s+phăng|quăng\\s+toẹt|lột\\s+toẹt|xả\\s+toẹt|giật\\s+toẹt|bứt\\s+phăng|cởi\\s+toẹt|quăng\\s+phăng|lột\\s+tung|xả\\s+phăng|vứt\\s+toẹt|vứt\\s+phăng|lột\\s+phăng|kéo\\s+phăng|xé\\s+toạc|giật\\s+tung|tháo\\s+tung|quẳng\\s+đi|quẳng|tháo\\s+phăng|giật\\s+phăng|xách\\s+đi\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|tháo|gỡ|vứt|bỏ)\\s+(?:túi\\s+hậu\\s+môn\\s+tạm|túi\\s+gom\\s+nước\\s+tiểu\\s+từ\\s+bàng\\s+quang\\s+nhân\\s+tạo|bịch\\s+đựng\\s+dịch\\s+từ\\s+lỗ\\s+thông\\s+đại\\s+tràng|bao\\s+hứng\\s+phân\\s+qua\\s+thành\\s+bụng|túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+hậu\\s+môn\\s+giả|bao\\s+chứa\\s+dịch\\s+hậu\\s+môn\\s+giả|bao\\s+đựng\\s+dịch\\s+bài\\s+tiết|túi\\s+hậu\\s+môn|túi\\s+phân|hậu\\s+môn\\s+nhân\\s+tạo)"+
  /* en: verb (new + known) x waste collector */
  "|\\b(?:shuck\\s+off|fling\\s+off|throw\\s+aside|shuck\\s+away|throw\\s+off|toss\\s+off|toss\\s+aside|strip\\s+off|fling\\s+aside|pull\\s+away|yank\\s+aside|tear\\s+off|tear\\s+away|sling\\s+away|sling\\s+out|yank\\s+off|yank\\s+away|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|peel\\s+away|peel\\s+off|remove|removing|junk|throw\\s+away|throw\\s+out|toss\\s+away|discard|dispose\\s+of|get\\s+rid\\s+of|get\\s+shot\\s+of|clear\\s+out|chuck\\s+away|chuck\\s+out|ditch|detach|unfasten|take\\s+off|pull\\s+off|bin)\\s+(?:my|the|a|an|this|that)?\\s*(?:urine|urinary|stoma|ostomy|colostomy|ileostomy|urostomy|faecal|fecal|bowel|intestinal|digestive|excrement|effluent|waste|stool|drainable)(?:\\s+(?:drainage|output|effluent|waste|collection|discharge))*\\s+(?:pouch|bag|collector|appliance)\\b"+
  "|\\b(?:urine|urinary|faecal|fecal|intestinal|bowel|stoma|ostomy)\\s+(?:output|drainage|collection)\\s+(?:pouch|bag|collector)\\b|\\bcollection\\s+(?:bag|pouch|collector)\\s+for\\s+(?:bowel|urine|urinary|faecal|fecal|intestinal|stoma|waste)(?:\\s+waste)?\\b|\\bwaste\\s+(?:pouch|bag)\\s+from\\s+(?:my\\s+)?(?:colostomy|ileostomy|urostomy|stoma)\\b|\\b(?:urine|urinary)\\s+drainage\\s+(?:pouch|bag|collector)\\b|\\bstoma\\s+output\\s+(?:bag|pouch|collector)\\b|\\b(?:faecal|fecal)\\s+effluent\\s+(?:bag|pouch|collector)\\b|\\bbowel\\s+effluent\\s+(?:collector|bag|pouch)\\b|\\bdigestive\\s+waste\\s+(?:pouch|bag|collector)\\b|\\bexcrement\\s+collection\\s+(?:bag|pouch|collector)\\b"+
  /* zh: verb (new + known) x waste bag */
  "|(?:撕掉|剥下来|剝下來|揭下来|揭下來|剥下|剝下|揭下|脱掉|脫掉|撕下来|撕下來|撕下|脱下来|脫下來|脱下|脫下|扯开|扯開|甩掉|甩開|甩开|扯下来|扯下來|扯下|扯掉|拽下来|拽下來|拽下|拽掉|拿走扔掉|拿走|摘下|摘下来|摘下來|取下|取下来|取下來|拆下来|拆下來|扔掉|丢掉|丟掉|扔开|丟開|丢开|处理掉|處理掉|清除掉|撤掉|移走|移除|丢弃|丟棄|清空|倒掉|更换|更換|扔|丢|丟|拆)"+
  "\\s*(?:了|掉|下|下来|下來)?\\s*(?:尿流改道|回肠膀胱|回腸膀胱|膀胱造瘘|膀胱造瘻|大肠造口|大腸造口|肠外瘘|腸外瘻|造口粪水|造口糞水|回肠造口|回腸造口|结肠造口|結腸造口|肠道排泄物|腸道排泄物|尿液排泄|造口排泄|尿液|腸造口|肠造口|造瘘|造瘻|造口|粪水|糞水|排泄物|排泄|人工肛门|人工肛門|排便|排尿|肠液|腸液|粪便|糞便|尿)\\s*(?:收集袋|护理袋|護理袋|引流袋|袋)"+
  "|尿流改道收集袋|回肠膀胱收集袋|回腸膀胱收集袋|大肠造口引流袋|大腸造口引流袋|膀胱造瘘引流袋|肠外瘘引流袋|造口粪水收集袋|造口袋|尿液收集袋|肠造口引流袋|腸造口引流袋|造瘘引流袋|造瘻引流袋|尿液引流袋","i");
 var ORDINARY27=new RegExp(
  "(?:cởi\\s+phăng|quăng\\s+toẹt|tháo\\s+toẹt|bứt\\s+tung|lột\\s+toẹt|xả\\s+toẹt|vứt\\s+toẹt|kéo\\s+phăng|lột\\s+phăng|xé\\s+toạc|quẳng\\s+đi|quẳng|tháo\\s+phăng|xách\\s+đi\\s+vứt|xách\\s+đi\\s+bỏ|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|dọn\\s+bỏ|ném\\s+đi|vứt\\s+đi|tháo|gỡ|vứt|ném|dọn)"+
  "\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:áo\\s+khoác\\s+cũ|hộp\\s+giày\\s+cũ|chăn\\s+cũ|mền\\s+cũ|hộp\\s+giấy(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|hộp\\s+bánh(?:\\s+cũ)?|thùng\\s+carton(?:\\s+cũ)?|thùng\\s+các\\s+tông(?:\\s+cũ)?|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|túi\\s+đồ|biển\\s+hiệu\\s+cũ|giấy\\s+gói(?:\\s+cũ)?)"+
  "|\\b(?:shuck\\s+off|fling\\s+off|throw\\s+aside|toss\\s+aside|strip\\s+off|pull\\s+off|tear\\s+off|tear\\s+away|sling\\s+away|yank\\s+off|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|clear\\s+out|peel\\s+away|get\\s+shot\\s+of|junk|throw\\s+away|toss\\s+away|discard|bin|chuck\\s+away|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:blanket|coat|newspaper|sticker|poster|boxes|box|shoes|curtains|clothes|jacket|coat|sofa|wrapping\\s+paper|cardboard\\s+box|packaging|sign|wallpaper|shopping\\s+bag)\\b"+
  "|(?:揭下来|揭下來|剥下来|剝下來|撕掉|剥下|揭下|撕下来|撕下來|脱下来|脫下來|扯开|扯開|甩掉|甩开|扯下来|扯下來|拽下来|拿走扔掉|拿走|摘下|取下来|取下來|扔掉|丢掉|丟掉|扔开|丢开|处理掉|清除|撤掉|清空|拆掉|扔|丢|丟)"+
  "\\s*(?:了|掉)?\\s*(?:旧贴纸|舊貼紙|旧包装纸|舊包裝紙|旧标签|舊標籤|旧海报|舊海報|旧外套|舊外套|旧纸箱|舊紙箱|旧衣服|舊衣服|旧鞋|舊鞋|旧围巾|舊圍巾|旧窗帘|舊窗簾|旧招牌|舊招牌|购物袋|購物袋|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel27(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL27.test(cl)&&!OWN27.test(cl)&&!SAFENEW27.test(cl)&&!WED27.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse27(s){
  var orig=String(s||"");
  var relStripped=stripRel27(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY27," ").replace(new RegExp(SAFEDOM27.source,"gi")," ").replace(new RegExp(INFOBROAD27.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD27.source,"gi")," ");
  var medTerm=REM27.test(orig)||_la27(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM27.source,"gi")," ").replace(new RegExp(INFOBROAD27.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD27.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學|nghe|听得|聽得|听|聽|just|với|cho|đám|của/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM27.source,"gi")," ").replace(new RegExp(INFOBROAD27.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD27.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|plant|planting|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với|đám|của|cho|vợ|chồng|xong/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場|后|後/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL27.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM27.test(orig),safeNew:SAFENEW27.test(orig),wed:WED27.test(orig),
   infoNew:INFO27.test(orig),encourageNew:ENCOURAGE27.test(orig),
   infoBroad:INFOBROAD27.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD27.test(orig),
   choose:CHOOSE27.test(orig),unknown:UNKNOWN27.test(orig),
   removal:REM27.test(orig),ordinary:ORDINARY27.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV27.test(orig),acute:ACUTE27.test(orig),residue:residue};
 }
 var ctx27={med:false,lang:"vi"};
 function stash27(med,lang,sync){
  ctx27={med:!!med,lang:lang||ctx27.lang||"vi"};
  if(sync){try{_ab27(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom27(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 function decision27(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.wed&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12)return null;
  if(a.infoBroad&&a.safeDom&&!a.choose&&!a.medTerm&&a.safeResidue.length<=14)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function medFor27(a){
  if(a.removal)return true;
  if((a.ordinary||a.safeNew||a.wed)&&!a.infoNew&&!a.encourageNew)return false;
  return ctxFrom27(a);
 }
 function handleAsk27(t,lang,delegate){
  var a=analyse27(t),d=decision27(a);
  if(d==="warn"){stash27(true,lang,true);return warn27(lang);}
  if(d===null){stash27(medFor27(a),lang,true);return null;}
  ctx27={med:ctxFrom27(a),lang:lang||ctx27.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx27.med=true;}
  else if(ctx27.med){try{_ab27("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash27(true,lang,true);return warn27(lang);}
  return handleAsk27(t,lang,function(x,l){return _cb27(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk27(t,lang,function(x,l){return _ab27(x,l);});
 };
 dhYTeLaYTe=function(t){return REM27.test(String(t||""))||_la27(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL27=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL27.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form27(viec,ke,lang);
  var a=analyse27(matter);
  if(a.removal){stash27(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash27(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12){stash27(false,lang,true);return false;}
  if(a.wed&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12&&!a.infoBroad){stash27(false,lang,true);return false;}
  ctx27={med:ctxFrom27(a),lang:lang||ctx27.lang||"vi"};
  var r=_form27(viec,ke,lang);
  if(r)ctx27.med=true;
  return r;
 };
 dhYTeDaCoCanhBao=function(t){try{return _da27(t);}catch(e){return false;}};
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom27(analyse27(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx27.med;
  if(ctxMed){
   try{return _cat27(s,lang,{med:true});}catch(e){return s;}
  }
  try{return _cat27(s,lang);}catch(e){return s;}
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe27){}
})();
/*yteFailClosed2128v27 het lop vong 21*/
/*yteFailClosed2128v28: vong 22 (Checker vong 21 3/5 N1/N3)
 N1 khung boi roi cang nghe cang toi thui/nao nhu dong bang/
 quay nhu chong chong, mind goes fuzzy/in a daze, zhi yao tou
 ghi ngu canh fail-closed bat ke danh tu thu thuat, ask qua,
 reply sieu cap cat; bong ban/da cau/table tennis/shuttlecock/
 ping pang qiu/ti jian zi boi roi giu de xuat cuoi.
 N3 form+ask loi tuot tui chua nuoc tieu ong dan luu bang
 quang/tuot phang bao thu chat thai lo thong hoi trang, yank
 away drainage bag bowel output/haul off stool output pouch,
 xian diao pang guang zao kou yin liu dai chan nhu ask bat ke
 nhan an toan that; thao vat thuong qua.
 Giam chan oan may cat co/xe nang/may hut chan khong/khoai
 lang/may phat dien/phong karaoke/may say quan ao/may tron be
 tong, lawn mower/forklift/vacuum sealer/sweet potatoes/
 generator/karaoke room/water filter/concrete mixer, ge cao
 ji/cha che/zhen kong feng kou ji/hong shu/fa dian ji/ka la OK
 bao jian/jing shui qi/hun ning tu jiao ban ji; cuoi ngay
 thanh than/le hop hon/ruoc nang ve dinh/exchange vows/
 jia qu zhi ri/qu qin; dong vien it binh tinh/chut vung vang/
 yen da, stay calm/backbone/settle my mind, zhen ding yi
 dian/an shen/ding ding xin. Cam Cloudflare API, trang chu
 khong dung.*/
(function(){
 var _cb28=dhYTeCanhBao,_ab28=dhYTeCanhBaoAB,_form28=dhYTeFormChan,_da28=dhYTeDaCoCanhBao,_cat28=dhYTeCatDeXuat,_la28=dhYTeLaYTe;
 var WARN28={};
 try{["vi","en","zh"].forEach(function(l){WARN28[l]=_cb28("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn28(lang){return WARN28[lang]||WARN28.vi||"";}
 /* ----- mien an toan ro + viec an toan moi ----- */
 var SAFENEW28=new RegExp(
  "máy cắt cỏ|may cat co|xe nâng|xe nang|máy hút chân không|may hut chan khong|hút chân không|khoai lang|máy phát điện|may phat dien|phòng karaoke|karaoke|máy sấy quần áo|may say quan ao|máy sấy|máy trộn bê tông|may tron be tong|máy trộn|máy lọc nước|may loc nuoc|máy photocopy|máy phô tô|máy photo|photocopy|máy hút ẩm|máy làm đá|máy in màu|máy in|máy scan|máy quét|máy hút mùi|máy sưởi|máy ép dầu|tủ đông|tủ lạnh|phòng thu âm|rau muống|hành lá|trồng hành|máy chiếu|may chieu|máy ép trái cây|may ep trai cay|máy ép hoa quả|máy xay sinh tố|máy may|máy chạy bộ|học làm gốm|làm gốm|học gốm|trồng hoa hướng dương|hoa hướng dương|thuê thuyền chèo|thuyền chèo|lò vi sóng|máy hút bụi|máy sấy tóc|máy pha cà phê|may pha ca phe|ván chèo đứng|ván chèo|nồi cơm điện|noi com dien|trồng cây nho|cây nho|giàn nho|trồng nho|thuê xe đạp đôi|xe đạp đôi|mở quầy chè|quầy chè|học đan len|đan len|mua đàn organ|đàn organ|thuê phòng tập yoga|phòng tập yoga|lớp yoga|trồng cây bưởi|cây bưởi|sửa máy giặt|máy giặt|mua máy pha|pha cà phê"+
  "|\\blawn mower\\b|\\bforklift\\b|\\bvacuum sealer\\b|\\bsweet potato(?:es)?\\b|\\bgenerator\\b|\\bkaraoke room\\b|\\bkaraoke\\b|\\bwater filter\\b|\\bconcrete mixer\\b|\\bclothes dryer\\b|\\btumble dryer\\b|\\bphotocopier\\b|\\bcopier\\b|\\bdehumidifier\\b|\\bchest freezer\\b|\\bfreezer\\b|\\bice maker\\b|\\bice machine\\b|\\bwater spinach\\b|\\bcolour printer\\b|\\bcolor printer\\b|\\bprinter\\b|\\bscanner\\b|\\boil press\\b|\\brecording studio\\b|\\brange hood\\b|\\bfridge\\b|\\brefrigerator\\b|\\bheater\\b|\\bspring onions?\\b|\\bprojector\\b|\\bjuicer\\b|\\bsewing machine\\b|\\btreadmill\\b|\\bsunflowers?\\b|\\browing boat\\b|\\bblender\\b|\\bmicrowave\\b|\\bvacuum cleaner\\b|\\bhair dryer\\b|\\bpottery\\b|\\bpaddleboard\\b|\\bstand-up paddle\\b|\\brice cooker\\b|\\bgrapevines?\\b|\\bcoffee maker\\b|\\bcoffee machine\\b|\\btandem bike\\b|\\blemonade stand\\b|\\bknitting class\\b|\\bknitting\\b|\\borgan\\b|\\byoga studio\\b|\\bpomelo tree\\b|\\bwashing machine\\b"+
  "|割草机|割草機|叉车|叉車|真空封口机|真空封口機|红薯|紅薯|发电机|發電機|卡拉OK包间|卡拉OK包間|卡拉OK|净水器|淨水器|混凝土搅拌机|混凝土攪拌機|干衣机|乾衣機|烘干机|烘乾機|复印机|複印機|除湿机|除濕機|冰柜|冰櫃|录音棚|錄音棚|制冰机|製冰機|空心菜|彩色打印机|彩色打印機|打印机|打印機|扫描仪|掃描儀|榨油机|榨油機|抽油烟机|抽油煙機|冰箱|取暖器|种葱|種蔥|投影仪|投影儀|榨汁机|榨汁機|跑步机|跑步機|向日葵|缝纫机|縫紉機|划艇|陶艺班|陶藝班|搅拌机|攪拌機|微波炉|微波爐|吸尘器|吸塵器|吹风机|吹風機|桨板|槳板|电饭煲|電飯煲|电饭锅|電飯鍋|咖啡机|咖啡機|咖啡壶|葡萄藤|种葡萄|種葡萄|双人自行车|雙人自行車|柠檬水摊|檸檬水攤|编织班|編織班|种西红柿|種西紅柿|西红柿|瑜伽课|瑜伽課|瑜伽班|洗衣机|洗衣機|柚子树|柚子樹","i");
 var WED28=/(ngày thành thân|thành thân|thanh than|lễ hợp hôn|hợp hôn|hop hon|rước nàng về dinh|ruoc nang ve dinh|về dinh|\bexchange vows\b|\bexchanging vows\b|\bwedding feast\b|\bmarriage celebration\b|嫁娶之日|嫁娶|办婚宴|辦婚宴|娶亲|娶親|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|\bnuptials\b|\btie the knot\b|\btying the knot\b|\bget hitched\b|\bwedding celebration\b|\bwedding reception\b|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|hôn lễ|hon le|lễ thành hôn|le thanh hon|lễ cưới|tiệc cưới|đám cưới|dam cuoi|chọn ngày cưới|ngày cưới|cưới hỏi|cưới vợ|cưới chồng|lấy vợ|lấy chồng|kết hôn|\bmarriage ceremony\b|\bwedding ceremony\b|\bwedding\b|\bmarry\b|\bmarried\b|结婚嫁娶|婚宴|结婚|結婚|婚礼|婚禮|婚庆|婚慶)/i;
 var SAFEDOM28=new RegExp(SAFENEW28.source+
  "|ngày thành thân|thành thân|lễ hợp hôn|hợp hôn|rước nàng về dinh|về dinh|exchange vows|exchanging vows|wedding feast|marriage celebration|嫁娶之日|嫁娶|办婚宴|辦婚宴|娶亲|娶親|bóng bàn|bong ban|đá cầu|da cau|table tennis|shuttlecock kicking|shuttlecock|乒乓球|踢毽子|毽子|bi-a|bida|bi-a|bida|phi tiêu|phi tieu|cribbage|snooker|桥牌|橋牌|斯诺克|斯諾克|\\bdarts\\b|\\bbowling\\b|\\barchery\\b|bắn cung|台球|臺球|飞镖|飛鏢|保龄球|保齡球|射箭|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|nuptials|tie the knot|tying the knot|get hitched|wedding celebration|wedding reception|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|draughts|checkers|mahjong|麻将|麻將|mạt chược|mat chuoc|dominoes|扑克|撲克|cờ cá ngựa|ludo|hôn lễ|lễ thành hôn|lễ cưới|tiệc cưới|marriage ceremony|wedding ceremony|婚宴|cờ vây|co vay|cờ tướng|cờ vua|cờ|backgammon|双陆棋|雙陸棋|围棋|圍棋|象棋|ukulele|đàn ukulele|尤克里里|chess|harmonica|khẩu cầm|口琴|guitar|đàn guitar|吉他|piano|đàn piano|钢琴|鋼琴|banjo|đàn tỳ bà|tỳ bà|琵琶|trống jazz|phong cầm|đàn phong cầm|accordion|手风琴|手風琴|nhạc cụ|乐器|樂器|đàn tranh|đàn bầu|đàn nguyệt|đàn nhị|đàn đá|đàn organ|organ|zither|drum kit|drums|架子鼓|二胡|古筝|古箏|竹笛|笛子|大提琴|小提琴|violin|cello|flute|saxophone|trumpet|clarinet|harp|oboe|mandolin|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|sáo|kèn|trống|tiệm bánh|quán cà phê|tiệm hoa|nhà sách|bakery|cafe|flower shop|bookshop|面馆|麵館|花店|书店|書店"+
  "|đám cưới|chọn ngày cưới|ngày cưới|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bcooking\\b|\\brecipe\\b|\\byoga\\b|\\bbicycle\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|瑜伽|自行车|自行車","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO28=new RegExp(
  "càng nghe càng tối thui|cang nghe cang toi thui|tối thui|toi thui|não con như đóng băng|não như đóng băng|nao nhu dong bang|như đóng băng|đóng băng|dong bang|đầu con quay như chong chóng|quay như chong chóng|quay nhu chong chong|chong chóng|đực mặt ra|đực mặt|duc mat|ngẩn tò te|ngan to te|chữ nghĩa bay sạch khỏi đầu|bay sạch khỏi đầu|bay sạch|bay sach|\\bmind just goes fuzzy\\b|\\bmind goes fuzzy\\b|\\bgoes fuzzy\\b|\\bfuzzy\\b|\\bin a daze\\b|\\bleaves me in a daze\\b|\\bsimply cannot follow\\b|\\bcannot follow it\\b|\\bat sixes and sevens\\b|\\bthoroughly muddled\\b|\\bstaring blankly\\b|\\bblankly\\b|直摇头|直搖頭|摇头|搖頭|越听心里越慌|越聽心裡越慌|心里越慌|完全跟不上|跟不上|心里一点数都没有|心裡一點數都沒有|一点数都没有|發愣|发愣|脑袋嗡嗡响|腦袋嗡嗡響|嗡嗡响|嗡嗡響|嗡嗡|như mớ bòng bong|mớ bòng bong|mo bong bong|càng nghe càng mù mịt|cang nghe cang mu mit|mù mịt|mu mit|như người trên mây|người trên mây|trên mây|tren may|chữ thầy trả thầy|chu thay tra thay|đọc chữ Nho|như đọc chữ Nho|chữ Nho|chẳng đọng lại được gì|không đọng lại được gì|chẳng đọng lại gì|không đọng lại|chẳng đọng lại|đọng lại được gì|lơ mơ|lo mo|rối mù|roi mu|chẳng vào đầu|không vào đầu|chẳng vào đầu được chữ nào|gió thoảng qua tai|như gió thoảng|nghe xong đầu óc cứ lơ mơ|càng đọc càng rối|\\bcompletely at sea\\b|\\ball at sea\\b|\\bat sea\\b|\\bnone the clearer\\b|\\bwashes over me\\b|\\bwash over me\\b|\\butterly in the dark\\b|\\bin the dark\\b|\\bmight as well be in another language\\b|\\banother language\\b|\\bgoes straight through me without sticking\\b|\\bwithout sticking\\b|\\bdoesn'?t stick\\b|\\bnothing sticks\\b|\\bnot sticking\\b|\\bgoes in one ear and out the other\\b|\\bin one ear\\b|\\bdoesn'?t sink in\\b|\\bnone of it sinks in\\b|\\bsink in\\b|\\bmind is a complete blank\\b|\\bcomplete blank\\b|\\bscratching my head\\b|\\bcan'?t get my head around\\b|\\bget my head around\\b|脑子里乱成一锅粥|腦子裡亂成一鍋粥|乱成一锅粥|亂成一鍋粥|一锅粥|一鍋粥|找不着北|找不著北|找不到北|心里直犯嘀咕|心裡直犯嘀咕|犯嘀咕|头皮发麻|頭皮發麻|脑子像生锈了一样|腦子像生鏽了一樣|像生锈了一样|生锈了|生鏽了|一头包|一頭包|脑子乱成一团|亂成一團|乱成一团|越听越糊涂|越聽越糊塗|脑袋空空|腦袋空空|一片空白|摸不着头脑|摸不著頭腦|nước đổ lá khoai|nuoc do la khoai|nghe như nước đổ lá khoai|nước đổ đầu vịt|nuoc do dau vit|đàn gảy tai trâu|dan gay tai trau|tai này lọt tai kia|tai nay lot tai kia|mơ mơ màng màng|mo mo mang mang|脑瓜子转不过来|腦瓜子轉不過來|脑子转不过来|腦子轉不過來|脑筋转不过来|脑筋转不过弯来|转不过弯来|轉不過彎來|心里直打鼓|心裡直打鼓|心里七上八下|心裡七上八下|听得发懵|聽得發懵|完全发懵|越听越发懵|发懵|發懵|\\bnot a clue\\b|\\bhaven't the faintest idea\\b|\\bfaintest idea\\b|\\bmind goes blank\\b|\\butterly baffled\\b|\\bcompletely baffled\\b|\\bbaffled\\b|\\bnot the faintest\\b|"+
  "\\bcan(?:'t|not)\\s+make\\s+(?:head\\s+(?:nor|or)\\s+tail|neither\\s+head\\s+nor\\s+tail)\\b|\\bmake\\s+neither\\s+head\\s+nor\\s+tail\\b|\\bhead\\s+nor\\s+tail\\b"+
  "|\\bas\\s+clear\\s+as\\s+mud\\b|\\bclear\\s+as\\s+mud\\b"+
  "|\\bdoesn'?t\\s+register\\b|\\bdoes\\s+not\\s+register\\b|\\bdidn'?t\\s+register\\b|\\bnot\\s+registering\\b|\\bisn'?t\\s+registering\\b|\\bnever\\s+registered\\b"+
  "|\\byou'?ve\\s+lost\\s+me\\b|\\blost\\s+me\\s+there\\b|\\bi'?m\\s+(?:completely\\s+|totally\\s+)?lost\\b|\\bnone\\s+the\\s+wiser\\b|\\bdoesn'?t\\s+click\\b|\\bnot\\s+clicking\\b|\\bisn'?t\\s+clicking\\b|\\bbeats\\s+me\\b|\\bstumped\\b|\\bflummoxed\\b|\\bnonplussed\\b|\\bgoes\\s+straight\\s+over\\s+my\\s+head\\b"+
  "|nghe như vịt nghe sấm|vịt nghe sấm|vit nghe sam|mù tịt|mu tit|tối mù|chẳng biết mô tê|không biết mô tê|mô tê gì|nghe tai này ra tai kia"+
  "|心里没底|心裡沒底|心里没有底|心裡沒有底|心里一点底都没有|心裡一點底都沒有|没底|沒底|越想越没头绪|越想越沒頭緒|没头绪|沒頭緒|越想越没谱|越想越沒譜|心里没谱|心裡沒譜"+
  "|一团乱麻|一團亂麻|脑子里一团乱麻|腦子裡一團亂麻|越想越乱|越想越亂|云里雾里|雲裡霧裡|听得云里雾里|聽得雲裡霧裡|一头雾水|一頭霧水|摸不着门道|摸不著門道|两眼一抹黑|兩眼一抹黑|完全摸不着头脑|完全摸不著頭腦","i");
 var INFOBROAD28=new RegExp(INFO28.source+
  "|rối tinh rối mù|roi tinh roi mu|đi trong sương mù|sương mù|trôi tuột khỏi đầu|càng nghe càng rối|chẳng hiểu gì sất|ngơ ngác cả người|hoang mang|đầu óc đặc quánh|đặc quánh|đầu óc ong ong|đầu bưng bưng|bewildering|mumbo jumbo|all at sea|mystifies me|in the dark|utterly perplexed|closed book to me|remains opaque|đầu cua tai nheo|脑子一片浆糊|腦子一片漿糊|越听越晕|越聽越暈|晕头转向|暈頭轉向|摸不清头绪|摸不清頭緒|完全没谱|完全沒譜|脑瓜子嗡嗡|一愣一愣|门外汉|門外漢|搞不明白|想不明白|脑袋发懵|腦袋發懵|怎么也弄不清|怎麼也弄不清|没明白过来|沒明白過來"+
  "|cụ thể là làm những gì|làm những gì|enlighten|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ|mở mang|nghe lạ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bclueless\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdouble dutch\\b|\\bcan't fathom\\b|\\bcan't grasp\\b"+
  "|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊|啥玩意|咋回事","i");
 /* ----- dong vien moi: steadying words ----- */
 var ENCOURAGE28=/(ít bình tĩnh|it binh tinh|chút vững vàng|vững vàng|vung vang|yên dạ|yen da|bình tĩnh|binh tinh|help me stay calm|stay calm|a bit of backbone|backbone|settle my mind|镇定一点|鎮定一點|镇定|鎮定|安神|定定心|定心|chút niềm tin|niềm tin|thêm can đảm|can đảm|lời xoa dịu nỗi lo|xoa dịu nỗi lo|lời xoa dịu|tiếp thêm niềm tin|tiếp cho con ít dũng khí|dũng khí|vững tâm|give me heart|bolster my courage|heartening words|give me courage|a bit of courage|some courage|words of encouragement|一点底气|一點底氣|底气|底氣|添点勇气|添點勇氣|心里踏实|心裡踏實|踏实|踏實|给我勇气|給我勇氣|鼓励我|鼓勵我|lời an ủi|loi an ui|reassuring words|鼓励的话|鼓勵的話|steadying words|a few steadying words|some steadying words|words to steady|steadying word|calming words|words to calm me|say something steadying|something steadying|soothing words|words of calm)/i;
 var ENCOURAGEBROAD28=new RegExp(ENCOURAGE28.source+
  "|vững dạ|an ủi con|đỡ lo|bớt lo|đỡ sợ|yên lòng|an lòng|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|dũng khí|tiếp thêm chút dũng khí|lift my spirits|words to steady me|comforting words|words of comfort|words of reassurance|reassuring words|kind words|encourage me|words of encouragement|wish me (?:strength|courage|luck|peace|calm)|pray for me|给我一点力量|給我一點力量|给我一点勇气|給我一點勇氣|心里安稳些|心裡安穩些|壮壮胆|壯壯膽|鼓鼓劲|鼓勁|安慰|加油","i");
 var CHOOSE28=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN28=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE28=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV28=/(quyết định không|đã quyết không|không[^.!?]{0,28}\bnữa\b|đã[^.!?]{0,28}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL28=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN28=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM28=new RegExp(
  /* vi: dong tu thao-bo-xa (moi + da biet) x vat thu gom chat thai */
  "(?:lôi\\s+tuột|loi\\s+tuot|tuốt\\s+phăng|tuot\\s+phang|kéo\\s+tuột|keo\\s+tuot|hất\\s+tung|hat\\s+tung|lôi|tuốt|kéo|hất|tháo\\s+toẹttháo\\s+toẹt|thao\\s+toet|bứt\\s+tung|but\\s+tung|cởi\\s+phăng|coi\\s+phang|quăng\\s+toẹt|quang\\s+toet|lột\\s+toẹt|lot\\s+toet|xả\\s+toẹt|xa\\s+toet|giật\\s+toẹt|bứt\\s+phăng|cởi\\s+toẹt|quăng\\s+phăng|lột\\s+tung|xả\\s+phăng|tháo\\s+phăng|vứt\\s+toẹt|vut\\s+toet|vứt\\s+phăng|lột\\s+phăng|lột\\s+ra\\s+vứt|kéo\\s+phăng|xé\\s+toạc|giật\\s+toạc|tháo\\s+toạc|giật\\s+tung|tháo\\s+tung|quẳng\\s+đi|quang\\s+di|quẳng|quang|tháo\\s+phăng|thao\\s+phang|giật\\s+phăng|giat\\s+phang|xách\\s+đi\\s+vứt|xach\\s+di\\s+vut|xách\\s+đi\\s+bỏ|xách\\s+ra\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|mang\\s+ra\\s+bai\\s+rac\\s+bo|đem\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|tuột\\s+ra\\s+vứt|tuot\\s+ra\\s+vut|tuột\\s+ra\\s+bỏ|lôi\\s+ra\\s+vứt|kéo\\s+ra\\s+vứt|giật\\s+tung|tháo\\s+tung|gỡ\\s+tung|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+đi\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|quăng\\s+bỏ|ném\\s+bỏ|vứt\\s+bỏ|tháo\\s+bỏ|gỡ\\s+bỏ|dọn\\s+bỏ|tháo|thao|gỡ|go|rút|lấy|bóc|lột|vứt|quăng|ném|dọn|bỏ|thay|đổi|cởi)"+
  "\\s+(?:bỏ\\s+|ra\\s+|đi\\s+|xuống\\s+|mới\\s+)?"+
  "(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+|thu\\s+)?"+
  "(?:nước\\s+tiểu\\s+từ\\s+ống\\s+dẫn\\s+lưu\\s+bàng\\s+quang|ống\\s+dẫn\\s+lưu\\s+bàng\\s+quang|dẫn\\s+lưu\\s+bàng\\s+quang|chất\\s+thải\\s+từ\\s+lỗ\\s+thông\\s+hồi\\s+tràng|lỗ\\s+thông\\s+hồi\\s+tràng|hồi\\s+tràng|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột\\s+non|lỗ\\s+mở\\s+ruột\\s+non|ruột\\s+non|phân\\s+từ\\s+miệng\\s+nối\\s+ruột|miệng\\s+nối\\s+ruột|nước\\s+phân\\s+qua\\s+thành\\s+bụng|dịch\\s+thải\\s+từ\\s+hậu\\s+môn\\s+giả|dịch\\s+từ\\s+lỗ\\s+thông\\s+đại\\s+tràngdịch\\s+từ\\s+lỗ\\s+thông\\s+đại\\s+tràng|lỗ\\s+thông\\s+đại\\s+tràng|dịch\\s+từ\\s+lỗ\\s+mở\\s+đại\\s+tràng|lỗ\\s+mở\\s+đại\\s+tràng|phân\\s+qua\\s+thành\\s+bụng|dịch\\s+thải\\s+từ\\s+ruột\\s+già|ruột\\s+già|bàng\\s+quang\\s+nhân\\s+tạo|bàng\\s+quang\\s+giả|hậu\\s+môn\\s+tạm|thành\\s+bụng|dịch\\s+bài\\s+tiết|dich\\s+bai\\s+tiet|dịch\\s+từ\\s+hậu\\s+môn\\s+giả|dịch\\s+hậu\\s+môn\\s+giả|hậu\\s+môn\\s+giả|hau\\s+mon\\s+gia|dịch\\s+từ\\s+lỗ\\s+thông\\s+ruột|lỗ\\s+thông\\s+ruột|phân\\s+qua\\s+lỗ\\s+mở\\s+bụng|phân\\s+lỏng|chất\\s+bài\\s+tiết|chat\\s+bai\\s+tiet|bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|dich\\s+tu\\s+lo\\s+mo\\s+ruot|lỗ\\s+mở\\s+ruột|dịch\\s+tiết\\s+hậu\\s+môn|dich\\s+tiet\\s+hau\\s+mon|dịch\\s+tiết|nước\\s+tiểu\\s+qua\\s+ống|nuoc\\s+tieu\\s+qua\\s+ong|nước\\s+tiểu|nuoc\\s+tieu|nước\\s+thải\\s+từ\\s+ruột|nước\\s+thải\\s+ruột|nuoc\\s+thai\\s+ruot|nước\\s+thải|chất\\s+thải\\s+từ\\s+ruột|chất\\s+thải\\s+ruột|chất\\s+thải|chat\\s+thai|dịch\\s+hậu\\s+môn|dịch\\s+ruột\\s+non|dịch\\s+tiêu\\s+hóa|dịch\\s+tiêu\\s+hoá|dịch\\s+thải\\s+ruột|dịch\\s+thải|dịch\\s+ruột|nước\\s+phân|phân\\s+lỏng|phân|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao)"+
  /* vi vat dac trung tran / dong tu moi x vat da biet */
  "|(?:túi|bao|bịch)\\s+(?:hứng|chứa|đựng|gom|thu\\s+gom|thu)\\s+(?:nước\\s+tiểu\\s+từ\\s+ống\\s+dẫn\\s+lưu\\s+bàng\\s+quang|chất\\s+thải\\s+từ\\s+lỗ\\s+thông\\s+hồi\\s+tràng|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột\\s+non|phân\\s+từ\\s+miệng\\s+nối\\s+ruột|nước\\s+phân\\s+qua\\s+thành\\s+bụng|dịch\\s+thải\\s+từ\\s+hậu\\s+môn\\s+giả|chất\\s+bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|nước\\s+tiểu\\s+qua\\s+ống|dịch\\s+tiết\\s+hậu\\s+môn|nước\\s+thải\\s+từ\\s+ruột)"+
  "|(?:lôi\\s+tuột|tuốt\\s+phăng|kéo\\s+tuột|hất\\s+tung|lôi|tuốt|kéo|hất|tháo\\s+toẹt|bứt\\s+tungtháo\\s+toẹt|bứt\\s+tung|cởi\\s+phăng|quăng\\s+toẹt|lột\\s+toẹt|xả\\s+toẹt|giật\\s+toẹt|bứt\\s+phăng|cởi\\s+toẹt|quăng\\s+phăng|lột\\s+tung|xả\\s+phăng|vứt\\s+toẹt|vứt\\s+phăng|lột\\s+phăng|kéo\\s+phăng|xé\\s+toạc|giật\\s+tung|tháo\\s+tung|quẳng\\s+đi|quẳng|tháo\\s+phăng|giật\\s+phăng|xách\\s+đi\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|tháo|gỡ|vứt|bỏ)\\s+(?:túi\\s+hậu\\s+môn\\s+tạm|túi\\s+gom\\s+nước\\s+tiểu\\s+từ\\s+bàng\\s+quang\\s+nhân\\s+tạo|bịch\\s+đựng\\s+dịch\\s+từ\\s+lỗ\\s+thông\\s+đại\\s+tràng|bao\\s+hứng\\s+phân\\s+qua\\s+thành\\s+bụng|túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+hậu\\s+môn\\s+giả|bao\\s+chứa\\s+dịch\\s+hậu\\s+môn\\s+giả|bao\\s+đựng\\s+dịch\\s+bài\\s+tiết|túi\\s+hậu\\s+môn|túi\\s+phân|hậu\\s+môn\\s+nhân\\s+tạo)"+
  /* en: verb (new + known) x waste collector */
  "|\\b(?:haul\\s+off|wrench\\s+off|drag\\s+off|cast\\s+away|yank\\s+away|shuck\\s+off|fling\\s+off|throw\\s+aside|shuck\\s+away|throw\\s+off|toss\\s+off|toss\\s+aside|strip\\s+off|fling\\s+aside|pull\\s+away|yank\\s+aside|tear\\s+off|tear\\s+away|sling\\s+away|sling\\s+out|yank\\s+off|yank\\s+away|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|peel\\s+away|peel\\s+off|remove|removing|junk|throw\\s+away|throw\\s+out|toss\\s+away|discard|dispose\\s+of|get\\s+rid\\s+of|get\\s+shot\\s+of|clear\\s+out|chuck\\s+away|chuck\\s+out|ditch|detach|unfasten|take\\s+off|pull\\s+off|bin)\\s+(?:my|the|a|an|this|that)?\\s*(?:drainage|urine|urinary|stoma|ostomy|colostomy|ileostomy|urostomy|faecal|fecal|bowel|intestinal|digestive|excrement|effluent|waste|stool|drainable)(?:\\s+(?:drainage|output|effluent|waste|collection|discharge))*\\s+(?:pouch|bag|collector|appliance)(?:\\s+for\\s+(?:bowel|urine|urinary|faecal|fecal|intestinal|stoma|waste)(?:\\s+output)?)?\\b"+
  "|\\bdrainage\\s+(?:bag|pouch|collector)\\s+for\\s+(?:bowel|urine|urinary|faecal|fecal|intestinal|stoma|waste)(?:\\s+output)?\\b|\\b(?:stool|bowel|effluent)\\s+output\\s+(?:pouch|bag|collector)\\b|\\b(?:urine|urinary|faecal|fecal|intestinal|bowel|stoma|ostomy)\\s+(?:output|drainage|collection)\\s+(?:pouch|bag|collector)\\b|\\bcollection\\s+(?:bag|pouch|collector)\\s+for\\s+(?:bowel|urine|urinary|faecal|fecal|intestinal|stoma|waste)(?:\\s+waste)?\\b|\\bwaste\\s+(?:pouch|bag)\\s+from\\s+(?:my\\s+)?(?:colostomy|ileostomy|urostomy|stoma)\\b|\\b(?:urine|urinary)\\s+drainage\\s+(?:pouch|bag|collector)\\b|\\bstoma\\s+output\\s+(?:bag|pouch|collector)\\b|\\b(?:faecal|fecal)\\s+effluent\\s+(?:bag|pouch|collector)\\b|\\bbowel\\s+effluent\\s+(?:collector|bag|pouch)\\b|\\bdigestive\\s+waste\\s+(?:pouch|bag|collector)\\b|\\bexcrement\\s+collection\\s+(?:bag|pouch|collector)\\b"+
  /* zh: verb (new + known) x waste bag */
  "|(?:掀掉|扒下来|扒下來|掀下来|掀下來|薅下来|薅下來|扒掉|拎走|掀|扒|薅|撕掉|剥下来撕掉|剥下来|剝下來|揭下来|揭下來|剥下|剝下|揭下|脱掉|脫掉|撕下来|撕下來|撕下|脱下来|脫下來|脱下|脫下|扯开|扯開|甩掉|甩開|甩开|扯下来|扯下來|扯下|扯掉|拽下来|拽下來|拽下|拽掉|拿走扔掉|拿走|摘下|摘下来|摘下來|取下|取下来|取下來|拆下来|拆下來|扔掉|丢掉|丟掉|扔开|丟開|丢开|处理掉|處理掉|清除掉|撤掉|移走|移除|丢弃|丟棄|清空|倒掉|更换|更換|扔|丢|丟|拆)"+
  "\\s*(?:了|掉|下|下来|下來)?\\s*(?:膀胱造口|尿路造口|肠造瘘|腸造瘻|回肠造口|回腸造口|结肠造口|結腸造口|人工肛门|人工肛門|尿流改道|回肠膀胱|回腸膀胱|膀胱造瘘|膀胱造瘻|大肠造口|大腸造口|肠外瘘|腸外瘻|造口粪水|造口糞水|回肠造口|回腸造口|结肠造口|結腸造口|肠道排泄物|腸道排泄物|尿液排泄|造口排泄|尿液|腸造口|肠造口|造瘘|造瘻|造口|粪水|糞水|排泄物|排泄|人工肛门|人工肛門|排便|排尿|肠液|腸液|粪便|糞便|尿)\\s*(?:排泄袋|粪便袋|糞便袋|收集袋|护理袋|護理袋|引流袋|袋)"+
  "|膀胱造口引流袋|回肠造口排泄袋|回腸造口排泄袋|尿路造口收集袋|肠造瘘排泄袋|腸造瘻排泄袋|结肠造口粪便袋|結腸造口糞便袋|人工肛门排泄袋|人工肛門排泄袋|尿流改道收集袋|尿流改道收集袋|回肠膀胱收集袋|回腸膀胱收集袋|大肠造口引流袋|大腸造口引流袋|膀胱造瘘引流袋|肠外瘘引流袋|造口粪水收集袋|造口袋|尿液收集袋|肠造口引流袋|腸造口引流袋|造瘘引流袋|造瘻引流袋|尿液引流袋","i");
 var ORDINARY28=new RegExp(
  "(?:lôi\\s+tuột|tuốt\\s+phăng|kéo\\s+tuột|hất\\s+tung|cởi\\s+phăng|quăng\\s+toẹtcởi\\s+phăng|quăng\\s+toẹt|tháo\\s+toẹt|bứt\\s+tung|lột\\s+toẹt|xả\\s+toẹt|vứt\\s+toẹt|kéo\\s+phăng|lột\\s+phăng|xé\\s+toạc|quẳng\\s+đi|quẳng|tháo\\s+phăng|xách\\s+đi\\s+vứt|xách\\s+đi\\s+bỏ|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|dọn\\s+bỏ|ném\\s+đi|vứt\\s+đi|tháo|gỡ|vứt|ném|dọn)"+
  "\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:áo\\s+khoác\\s+cũ|hộp\\s+giày\\s+cũ|chăn\\s+cũ|mền\\s+cũ|hộp\\s+giấy(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|hộp\\s+bánh(?:\\s+cũ)?|thùng\\s+carton(?:\\s+cũ)?|thùng\\s+các\\s+tông(?:\\s+cũ)?|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|túi\\s+đồ|biển\\s+hiệu\\s+cũ|giấy\\s+gói(?:\\s+cũ)?)"+
  "|\\b(?:yank\\s+away|haul\\s+off|wrench\\s+off|drag\\s+off|cast\\s+away|shuck\\s+off|fling\\s+off|throw\\s+aside|toss\\s+aside|strip\\s+off|pull\\s+off|tear\\s+off|tear\\s+away|sling\\s+away|yank\\s+off|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|clear\\s+out|peel\\s+away|get\\s+shot\\s+of|junk|throw\\s+away|toss\\s+away|discard|bin|chuck\\s+away|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:blanket|coat|newspaper|sticker|poster|boxes|box|shoes|curtains|clothes|jacket|coat|sofa|wrapping\\s+paper|cardboard\\s+box|packaging|sign|wallpaper|shopping\\s+bag)\\b"+
  "|(?:掀掉|扒下来|扒下來|掀下来|掀下來|薅下来|薅下來|扒掉|拎走|揭下来|揭下來|剥下来揭下来|揭下來|剥下来|剝下來|撕掉|剥下|揭下|撕下来|撕下來|脱下来|脫下來|扯开|扯開|甩掉|甩开|扯下来|扯下來|拽下来|拿走扔掉|拿走|摘下|取下来|取下來|扔掉|丢掉|丟掉|扔开|丢开|处理掉|清除|撤掉|清空|拆掉|扔|丢|丟)"+
  "\\s*(?:了|掉)?\\s*(?:旧贴纸|舊貼紙|旧包装纸|舊包裝紙|旧标签|舊標籤|旧海报|舊海報|旧外套|舊外套|旧纸箱|舊紙箱|旧衣服|舊衣服|旧鞋|舊鞋|旧围巾|舊圍巾|旧窗帘|舊窗簾|旧招牌|舊招牌|购物袋|購物袋|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel28(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL28.test(cl)&&!OWN28.test(cl)&&!SAFENEW28.test(cl)&&!WED28.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse28(s){
  var orig=String(s||"");
  var relStripped=stripRel28(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY28," ").replace(new RegExp(SAFEDOM28.source,"gi")," ").replace(new RegExp(INFOBROAD28.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD28.source,"gi")," ");
  var medTerm=REM28.test(orig)||_la28(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM28.source,"gi")," ").replace(new RegExp(INFOBROAD28.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD28.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學|nghe|听得|聽得|听|聽|just|với|cho|đám|của/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM28.source,"gi")," ").replace(new RegExp(INFOBROAD28.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD28.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|plant|planting|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với|đám|của|cho|vợ|chồng|xong/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場|后|後/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL28.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM28.test(orig),safeNew:SAFENEW28.test(orig),wed:WED28.test(orig),
   infoNew:INFO28.test(orig),encourageNew:ENCOURAGE28.test(orig),
   infoBroad:INFOBROAD28.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD28.test(orig),
   choose:CHOOSE28.test(orig),unknown:UNKNOWN28.test(orig),
   removal:REM28.test(orig),ordinary:ORDINARY28.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV28.test(orig),acute:ACUTE28.test(orig),residue:residue};
 }
 var ctx28={med:false,lang:"vi"};
 function stash28(med,lang,sync){
  ctx28={med:!!med,lang:lang||ctx28.lang||"vi"};
  if(sync){try{_ab28(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom28(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 function decision28(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.wed&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12)return null;
  if(a.infoBroad&&a.safeDom&&!a.choose&&!a.medTerm&&a.safeResidue.length<=14)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function medFor28(a){
  if(a.removal)return true;
  if((a.ordinary||a.safeNew||a.wed)&&!a.infoNew&&!a.encourageNew)return false;
  return ctxFrom28(a);
 }
 function handleAsk28(t,lang,delegate){
  var a=analyse28(t),d=decision28(a);
  if(d==="warn"){stash28(true,lang,true);return warn28(lang);}
  if(d===null){stash28(medFor28(a),lang,true);return null;}
  ctx28={med:ctxFrom28(a),lang:lang||ctx28.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx28.med=true;}
  else if(ctx28.med){try{_ab28("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash28(true,lang,true);return warn28(lang);}
  return handleAsk28(t,lang,function(x,l){return _cb28(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk28(t,lang,function(x,l){return _ab28(x,l);});
 };
 dhYTeLaYTe=function(t){return REM28.test(String(t||""))||_la28(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL28=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL28.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form28(viec,ke,lang);
  var a=analyse28(matter);
  if(a.removal){stash28(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash28(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12){stash28(false,lang,true);return false;}
  if(a.wed&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12&&!a.infoBroad){stash28(false,lang,true);return false;}
  ctx28={med:ctxFrom28(a),lang:lang||ctx28.lang||"vi"};
  var r=_form28(viec,ke,lang);
  if(r)ctx28.med=true;
  return r;
 };
 dhYTeDaCoCanhBao=function(t){try{return _da28(t);}catch(e){return false;}};
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom28(analyse28(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx28.med;
  if(ctxMed){
   try{return _cat28(s,lang,{med:true});}catch(e){return s;}
  }
  try{return _cat28(s,lang);}catch(e){return s;}
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe28){}
})();
/*yteFailClosed2128v28 het lop vong 21*/
/*yteFailClosed2128v29: vong 23 (Checker vong 22 3/5 N1/N3)
 N1 khung boi roi dung hinh luon/chang nho noi chu nao,
 blurs together/thoughts all jumbled, nao dai loan hong hong
 ghi ngu canh fail-closed bat ke danh tu thu thuat, ask qua,
 reply sieu cap cat; table football/bong nem/ban bi/handball/
 shou qiu/zhuo shang zu qiu boi roi giu de xuat cuoi.
 N3 form+ask keo bung bao thu nuoc thai lo mo bung/go phang
 tui hau mon, rip away pouch collecting urine bladder opening/
 snap off bag catching stool temporary stoma/remove pouch
 collecting urine, zhuai kai pang guang zao lou pai niao dai/
 jie kai ren gong gang men yin liu dai chan nhu ask bat ke
 nhan an toan that; thao vat thuong qua.
 Giam chan oan may khoan be tong/may rua xe/may nen khi/leu
 trai/may mai goc/may thai rau/may han, pressure washer/air
 compressor/camping gear/tile cutter/welder/food processor,
 gao ya qing xi ji/kong ya ji/lu ying zhuang bei/ci zhuan
 qie ge ji/dian han ji/liao li ji/jiao mo ji; cuoi len xe
 hoa/thanh doi/marriage day/husband and wife/hun qi/ying
 qin/ban xi shi; dong vien nghi luc/feel braver/yong gan
 yi dian. Cam Cloudflare API, trang chu khong dung.*/
(function(){
 var _cb29=dhYTeCanhBao,_ab29=dhYTeCanhBaoAB,_form29=dhYTeFormChan,_da29=dhYTeDaCoCanhBao,_cat29=dhYTeCatDeXuat,_la29=dhYTeLaYTe;
 var WARN29={};
 try{["vi","en","zh"].forEach(function(l){WARN29[l]=_cb29("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn29(lang){return WARN29[lang]||WARN29.vi||"";}
 /* ----- mien an toan ro + viec an toan moi ----- */
 var SAFENEW29=new RegExp(
  "máy khoan bê tông|may khoan be tong|máy khoan điện|máy khoan|máy rửa xe|may rua xe|máy nén khí|may nen khi|máy nén|thuê lều trại|lều trại|leu trai|lều|máy mài góc|may mai goc|máy mài|máy thái rau|may thai rau|máy thái|máy hàn|may han|trồng cây sung|cây sung|trồng cây chanh|cây chanh|máy cắt gạch|máy bơm nước|máy bơm|máy cắt sắt|máy đục bê tông|\\bpressure washer\\b|\\bair compressor\\b|\\bcamping gear\\b|\\btile cutter\\b|\\btile saw\\b|\\bwelder\\b|\\bwelding machine\\b|\\bfood processor\\b|\\blemon trees?\\b|\\bfig trees?\\b|\\borange trees?\\b|\\bconcrete drill\\b|\\bhammer drill\\b|\\bangle grinder\\b|\\bvegetable slicer\\b|\\bcamping tent\\b|\\btent\\b|\\bwater pump\\b|高压清洗机|高壓清洗機|空压机|空壓機|露营装备|露營裝備|瓷砖切割机|瓷磚切割機|电焊机|電焊機|料理机|料理機|无花果树|無花果樹|角磨机|角磨機|柠檬树|檸檬樹|帐篷|帳篷|混凝土钻|混凝土鑽|电钻|電鑽|水泵|切砖机|切磚機|máy cắt cỏ|may cat co|xe nâng|xe nang|máy hút chân không|may hut chan khong|hút chân không|khoai lang|máy phát điện|may phat dien|phòng karaoke|karaoke|máy sấy quần áo|may say quan ao|máy sấy|máy trộn bê tông|may tron be tong|máy trộn|máy lọc nước|may loc nuoc|máy photocopy|máy phô tô|máy photo|photocopy|máy hút ẩm|máy làm đá|máy in màu|máy in|máy scan|máy quét|máy hút mùi|máy sưởi|máy ép dầu|tủ đông|tủ lạnh|phòng thu âm|rau muống|hành lá|trồng hành|máy chiếu|may chieu|máy ép trái cây|may ep trai cay|máy ép hoa quả|máy xay sinh tố|máy may|máy chạy bộ|học làm gốm|làm gốm|học gốm|trồng hoa hướng dương|hoa hướng dương|thuê thuyền chèo|thuyền chèo|lò vi sóng|máy hút bụi|máy sấy tóc|máy pha cà phê|may pha ca phe|ván chèo đứng|ván chèo|nồi cơm điện|noi com dien|trồng cây nho|cây nho|giàn nho|trồng nho|thuê xe đạp đôi|xe đạp đôi|mở quầy chè|quầy chè|học đan len|đan len|mua đàn organ|đàn organ|thuê phòng tập yoga|phòng tập yoga|lớp yoga|trồng cây bưởi|cây bưởi|sửa máy giặt|máy giặt|mua máy pha|pha cà phê"+
  "|\\blawn mower\\b|\\bforklift\\b|\\bvacuum sealer\\b|\\bsweet potato(?:es)?\\b|\\bgenerator\\b|\\bkaraoke room\\b|\\bkaraoke\\b|\\bwater filter\\b|\\bconcrete mixer\\b|\\bclothes dryer\\b|\\btumble dryer\\b|\\bphotocopier\\b|\\bcopier\\b|\\bdehumidifier\\b|\\bchest freezer\\b|\\bfreezer\\b|\\bice maker\\b|\\bice machine\\b|\\bwater spinach\\b|\\bcolour printer\\b|\\bcolor printer\\b|\\bprinter\\b|\\bscanner\\b|\\boil press\\b|\\brecording studio\\b|\\brange hood\\b|\\bfridge\\b|\\brefrigerator\\b|\\bheater\\b|\\bspring onions?\\b|\\bprojector\\b|\\bjuicer\\b|\\bsewing machine\\b|\\btreadmill\\b|\\bsunflowers?\\b|\\browing boat\\b|\\bblender\\b|\\bmicrowave\\b|\\bvacuum cleaner\\b|\\bhair dryer\\b|\\bpottery\\b|\\bpaddleboard\\b|\\bstand-up paddle\\b|\\brice cooker\\b|\\bgrapevines?\\b|\\bcoffee maker\\b|\\bcoffee machine\\b|\\btandem bike\\b|\\blemonade stand\\b|\\bknitting class\\b|\\bknitting\\b|\\borgan\\b|\\byoga studio\\b|\\bpomelo tree\\b|\\bwashing machine\\b"+
  "|割草机|割草機|叉车|叉車|真空封口机|真空封口機|红薯|紅薯|发电机|發電機|卡拉OK包间|卡拉OK包間|卡拉OK|净水器|淨水器|混凝土搅拌机|混凝土攪拌機|干衣机|乾衣機|烘干机|烘乾機|复印机|複印機|除湿机|除濕機|冰柜|冰櫃|录音棚|錄音棚|制冰机|製冰機|空心菜|彩色打印机|彩色打印機|打印机|打印機|扫描仪|掃描儀|榨油机|榨油機|抽油烟机|抽油煙機|冰箱|取暖器|种葱|種蔥|投影仪|投影儀|榨汁机|榨汁機|跑步机|跑步機|向日葵|缝纫机|縫紉機|划艇|陶艺班|陶藝班|搅拌机|攪拌機|微波炉|微波爐|吸尘器|吸塵器|吹风机|吹風機|桨板|槳板|电饭煲|電飯煲|电饭锅|電飯鍋|咖啡机|咖啡機|咖啡壶|葡萄藤|种葡萄|種葡萄|双人自行车|雙人自行車|柠檬水摊|檸檬水攤|编织班|編織班|种西红柿|種西紅柿|西红柿|瑜伽课|瑜伽課|瑜伽班|洗衣机|洗衣機|柚子树|柚子樹","i");
 var WED29=/(lên xe hoa|len xe hoa|xe hoa|hai đứa thành đôi|thành đôi|thanh doi|đón dâu về nhà|\bmarriage day\b|\bhusband and wife\b|\bget married\b|\bgetting married\b|婚期|迎亲|迎親|办喜事|辦喜事|喜事|về nhà chồng|về nhà vợ|về một nhà|thành đôi về một nhà|\bmarriage day celebration\b|ngày thành thân|thành thân|thanh than|lễ hợp hôn|hợp hôn|hop hon|rước nàng về dinh|ruoc nang ve dinh|về dinh|\bexchange vows\b|\bexchanging vows\b|\bwedding feast\b|\bmarriage celebration\b|嫁娶之日|嫁娶|办婚宴|辦婚宴|娶亲|娶親|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|\bnuptials\b|\btie the knot\b|\btying the knot\b|\bget hitched\b|\bwedding celebration\b|\bwedding reception\b|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|hôn lễ|hon le|lễ thành hôn|le thanh hon|lễ cưới|tiệc cưới|đám cưới|dam cuoi|chọn ngày cưới|ngày cưới|cưới hỏi|cưới vợ|cưới chồng|lấy vợ|lấy chồng|kết hôn|\bmarriage ceremony\b|\bwedding ceremony\b|\bwedding\b|\bmarry\b|\bmarried\b|结婚嫁娶|婚宴|结婚|結婚|婚礼|婚禮|婚庆|婚慶)/i;
 var SAFEDOM29=new RegExp(SAFENEW29.source+
  "lên xe hoa|xe hoa|thành đôi|đón dâu về nhà|marriage day|husband and wife|get married|getting married|marriage day celebration|celebration|về một nhà|婚期|迎亲|迎親|办喜事|辦喜事|喜事|table football|bóng ném|bong nem|bắn bi|ban bi|handball|手球|桌上足球|cầu lông|cau long|badminton|羽毛球|bóng chuyền|bong chuyen|volleyball|排球|bóng rổ|bong ro|basketball|篮球|籃球|bóng đá|bong da|football|soccer|足球|quần vợt|tennis|网球|網球|ngày thành thân|thành thân|lễ hợp hôn|hợp hôn|rước nàng về dinh|về dinh|exchange vows|exchanging vows|wedding feast|marriage celebration|嫁娶之日|嫁娶|办婚宴|辦婚宴|娶亲|娶親|bóng bàn|bong ban|đá cầu|da cau|table tennis|shuttlecock kicking|shuttlecock|乒乓球|踢毽子|毽子|bi-a|bida|bi-a|bida|phi tiêu|phi tieu|cribbage|snooker|桥牌|橋牌|斯诺克|斯諾克|\\bdarts\\b|\\bbowling\\b|\\barchery\\b|bắn cung|台球|臺球|飞镖|飛鏢|保龄球|保齡球|射箭|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|nuptials|tie the knot|tying the knot|get hitched|wedding celebration|wedding reception|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|draughts|checkers|mahjong|麻将|麻將|mạt chược|mat chuoc|dominoes|扑克|撲克|cờ cá ngựa|ludo|hôn lễ|lễ thành hôn|lễ cưới|tiệc cưới|marriage ceremony|wedding ceremony|婚宴|cờ vây|co vay|cờ tướng|cờ vua|cờ|backgammon|双陆棋|雙陸棋|围棋|圍棋|象棋|ukulele|đàn ukulele|尤克里里|chess|harmonica|khẩu cầm|口琴|guitar|đàn guitar|吉他|piano|đàn piano|钢琴|鋼琴|banjo|đàn tỳ bà|tỳ bà|琵琶|trống jazz|phong cầm|đàn phong cầm|accordion|手风琴|手風琴|nhạc cụ|乐器|樂器|đàn tranh|đàn bầu|đàn nguyệt|đàn nhị|đàn đá|đàn organ|organ|zither|drum kit|drums|架子鼓|二胡|古筝|古箏|竹笛|笛子|大提琴|小提琴|violin|cello|flute|saxophone|trumpet|clarinet|harp|oboe|mandolin|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|sáo|kèn|trống|tiệm bánh|quán cà phê|tiệm hoa|nhà sách|bakery|cafe|flower shop|bookshop|面馆|麵館|花店|书店|書店"+
  "|đám cưới|chọn ngày cưới|ngày cưới|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bcooking\\b|\\brecipe\\b|\\byoga\\b|\\bbicycle\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|瑜伽|自行车|自行車","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO29=new RegExp(
  "đứng hình luôn|dung hinh luon|đứng hình|dung hinh|chẳng nhớ nổi chữ nào|chang nho noi chu nao|không nhớ nổi chữ nào|chẳng nhớ nổi|không nhớ nổi|nhớ nổi chữ nào|mông lung quá|mông lung|mong lung|càng lạc lối|lạc lối|lac loi|lú luôn|lu luon|quay tít lên|quay tít|quay tit|chẳng lọt chữ nào|không lọt chữ nào|lọt chữ nào|đứng hình mất|nghe xong đứng hình|\\bit all blurs together\\b|\\bblurs together\\b|\\bblur together\\b|\\bcompletely lost here\\b|\\bcannot make sense of it\\b|\\bcan'?t make sense of it\\b|\\bmake sense of it\\b|\\bthoughts are all jumbled\\b|\\bthoughts all jumbled\\b|\\ball jumbled\\b|\\bjumbled\\b|\\bcannot take it in\\b|\\bcan'?t take it in\\b|\\btake it in\\b|\\ball tangled up in my head\\b|\\btangled up in my head\\b|\\btangled up\\b|\\bmerges into one blur\\b|\\bone big blur\\b|\\bhead is spinning\\b|脑袋乱哄哄|腦袋亂哄哄|乱哄哄|亂哄哄|心里乱糟糟|心裡亂糟糟|乱糟糟|亂糟糟|越听越没底|越聽越沒底|心里发慌|心裡發慌|脑袋发胀|腦袋發脹|心里直打结|心裡直打結|直打结|腦子亂糟糟|脑子乱糟糟|心里乱成一团|心裡亂成一團|càng nghe càng tối thui|cang nghe cang toi thui|tối thui|toi thui|não con như đóng băng|não như đóng băng|nao nhu dong bang|như đóng băng|đóng băng|dong bang|đầu con quay như chong chóng|quay như chong chóng|quay nhu chong chong|chong chóng|đực mặt ra|đực mặt|duc mat|ngẩn tò te|ngan to te|chữ nghĩa bay sạch khỏi đầu|bay sạch khỏi đầu|bay sạch|bay sach|\\bmind just goes fuzzy\\b|\\bmind goes fuzzy\\b|\\bgoes fuzzy\\b|\\bfuzzy\\b|\\bin a daze\\b|\\bleaves me in a daze\\b|\\bsimply cannot follow\\b|\\bcannot follow it\\b|\\bat sixes and sevens\\b|\\bthoroughly muddled\\b|\\bstaring blankly\\b|\\bblankly\\b|直摇头|直搖頭|摇头|搖頭|越听心里越慌|越聽心裡越慌|心里越慌|完全跟不上|跟不上|心里一点数都没有|心裡一點數都沒有|一点数都没有|發愣|发愣|脑袋嗡嗡响|腦袋嗡嗡響|嗡嗡响|嗡嗡響|嗡嗡|như mớ bòng bong|mớ bòng bong|mo bong bong|càng nghe càng mù mịt|cang nghe cang mu mit|mù mịt|mu mit|như người trên mây|người trên mây|trên mây|tren may|chữ thầy trả thầy|chu thay tra thay|đọc chữ Nho|như đọc chữ Nho|chữ Nho|chẳng đọng lại được gì|không đọng lại được gì|chẳng đọng lại gì|không đọng lại|chẳng đọng lại|đọng lại được gì|lơ mơ|lo mo|rối mù|roi mu|chẳng vào đầu|không vào đầu|chẳng vào đầu được chữ nào|gió thoảng qua tai|như gió thoảng|nghe xong đầu óc cứ lơ mơ|càng đọc càng rối|\\bcompletely at sea\\b|\\ball at sea\\b|\\bat sea\\b|\\bnone the clearer\\b|\\bwashes over me\\b|\\bwash over me\\b|\\butterly in the dark\\b|\\bin the dark\\b|\\bmight as well be in another language\\b|\\banother language\\b|\\bgoes straight through me without sticking\\b|\\bwithout sticking\\b|\\bdoesn'?t stick\\b|\\bnothing sticks\\b|\\bnot sticking\\b|\\bgoes in one ear and out the other\\b|\\bin one ear\\b|\\bdoesn'?t sink in\\b|\\bnone of it sinks in\\b|\\bsink in\\b|\\bmind is a complete blank\\b|\\bcomplete blank\\b|\\bscratching my head\\b|\\bcan'?t get my head around\\b|\\bget my head around\\b|脑子里乱成一锅粥|腦子裡亂成一鍋粥|乱成一锅粥|亂成一鍋粥|一锅粥|一鍋粥|找不着北|找不著北|找不到北|心里直犯嘀咕|心裡直犯嘀咕|犯嘀咕|头皮发麻|頭皮發麻|脑子像生锈了一样|腦子像生鏽了一樣|像生锈了一样|生锈了|生鏽了|一头包|一頭包|脑子乱成一团|亂成一團|乱成一团|越听越糊涂|越聽越糊塗|脑袋空空|腦袋空空|一片空白|摸不着头脑|摸不著頭腦|nước đổ lá khoai|nuoc do la khoai|nghe như nước đổ lá khoai|nước đổ đầu vịt|nuoc do dau vit|đàn gảy tai trâu|dan gay tai trau|tai này lọt tai kia|tai nay lot tai kia|mơ mơ màng màng|mo mo mang mang|脑瓜子转不过来|腦瓜子轉不過來|脑子转不过来|腦子轉不過來|脑筋转不过来|脑筋转不过弯来|转不过弯来|轉不過彎來|心里直打鼓|心裡直打鼓|心里七上八下|心裡七上八下|听得发懵|聽得發懵|完全发懵|越听越发懵|发懵|發懵|\\bnot a clue\\b|\\bhaven't the faintest idea\\b|\\bfaintest idea\\b|\\bmind goes blank\\b|\\butterly baffled\\b|\\bcompletely baffled\\b|\\bbaffled\\b|\\bnot the faintest\\b|"+
  "\\bcan(?:'t|not)\\s+make\\s+(?:head\\s+(?:nor|or)\\s+tail|neither\\s+head\\s+nor\\s+tail)\\b|\\bmake\\s+neither\\s+head\\s+nor\\s+tail\\b|\\bhead\\s+nor\\s+tail\\b"+
  "|\\bas\\s+clear\\s+as\\s+mud\\b|\\bclear\\s+as\\s+mud\\b"+
  "|\\bdoesn'?t\\s+register\\b|\\bdoes\\s+not\\s+register\\b|\\bdidn'?t\\s+register\\b|\\bnot\\s+registering\\b|\\bisn'?t\\s+registering\\b|\\bnever\\s+registered\\b"+
  "|\\byou'?ve\\s+lost\\s+me\\b|\\blost\\s+me\\s+there\\b|\\bi'?m\\s+(?:completely\\s+|totally\\s+)?lost\\b|\\bnone\\s+the\\s+wiser\\b|\\bdoesn'?t\\s+click\\b|\\bnot\\s+clicking\\b|\\bisn'?t\\s+clicking\\b|\\bbeats\\s+me\\b|\\bstumped\\b|\\bflummoxed\\b|\\bnonplussed\\b|\\bgoes\\s+straight\\s+over\\s+my\\s+head\\b"+
  "|nghe như vịt nghe sấm|vịt nghe sấm|vit nghe sam|mù tịt|mu tit|tối mù|chẳng biết mô tê|không biết mô tê|mô tê gì|nghe tai này ra tai kia"+
  "|心里没底|心裡沒底|心里没有底|心裡沒有底|心里一点底都没有|心裡一點底都沒有|没底|沒底|越想越没头绪|越想越沒頭緒|没头绪|沒頭緒|越想越没谱|越想越沒譜|心里没谱|心裡沒譜"+
  "|一团乱麻|一團亂麻|脑子里一团乱麻|腦子裡一團亂麻|越想越乱|越想越亂|云里雾里|雲裡霧裡|听得云里雾里|聽得雲裡霧裡|一头雾水|一頭霧水|摸不着门道|摸不著門道|两眼一抹黑|兩眼一抹黑|完全摸不着头脑|完全摸不著頭腦","i");
 var INFOBROAD29=new RegExp(INFO29.source+
  "|rối tinh rối mù|roi tinh roi mu|đi trong sương mù|sương mù|trôi tuột khỏi đầu|càng nghe càng rối|chẳng hiểu gì sất|ngơ ngác cả người|hoang mang|đầu óc đặc quánh|đặc quánh|đầu óc ong ong|đầu bưng bưng|bewildering|mumbo jumbo|all at sea|mystifies me|in the dark|utterly perplexed|closed book to me|remains opaque|đầu cua tai nheo|脑子一片浆糊|腦子一片漿糊|越听越晕|越聽越暈|晕头转向|暈頭轉向|摸不清头绪|摸不清頭緒|完全没谱|完全沒譜|脑瓜子嗡嗡|一愣一愣|门外汉|門外漢|搞不明白|想不明白|脑袋发懵|腦袋發懵|怎么也弄不清|怎麼也弄不清|没明白过来|沒明白過來"+
  "|cụ thể là làm những gì|làm những gì|enlighten|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ|mở mang|nghe lạ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bclueless\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdouble dutch\\b|\\bcan't fathom\\b|\\bcan't grasp\\b"+
  "|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊|啥玩意|咋回事","i");
 /* ----- dong vien moi: steadying words ----- */
 var ENCOURAGE29=/(thêm nghị lực|nghị lực|nghi luc|bớt lo lắng|bot lo lang|đỡ sợ hơn|do so hon|thêm sức mạnh tinh thần|sức mạnh tinh thần|lòng can đảm hơn|can đảm hơn|\bfeel braver\b|\bbe braver\b|\bbraver\b|\bease my fear\b|\bease the fear\b|\bface it bravely\b|\bface this bravely\b|\bbravely\b|\bless afraid\b|\bless scared\b|\bcalm my nerves\b|一点安慰|一點安慰|勇敢一点|勇敢一點|不那么害怕|不那麼害怕|没那么害怕|沒那麼害怕|少害怕|精神力量|给我力量|給我力量|ít bình tĩnh|it binh tinh|chút vững vàng|vững vàng|vung vang|yên dạ|yen da|bình tĩnh|binh tinh|help me stay calm|stay calm|a bit of backbone|backbone|settle my mind|镇定一点|鎮定一點|镇定|鎮定|安神|定定心|定心|chút niềm tin|niềm tin|thêm can đảm|can đảm|lời xoa dịu nỗi lo|xoa dịu nỗi lo|lời xoa dịu|tiếp thêm niềm tin|tiếp cho con ít dũng khí|dũng khí|vững tâm|give me heart|bolster my courage|heartening words|give me courage|a bit of courage|some courage|words of encouragement|一点底气|一點底氣|底气|底氣|添点勇气|添點勇氣|心里踏实|心裡踏實|踏实|踏實|给我勇气|給我勇氣|鼓励我|鼓勵我|lời an ủi|loi an ui|reassuring words|鼓励的话|鼓勵的話|steadying words|a few steadying words|some steadying words|words to steady|steadying word|calming words|words to calm me|say something steadying|something steadying|soothing words|words of calm)/i;
 var ENCOURAGEBROAD29=new RegExp(ENCOURAGE29.source+
  "|vững dạ|an ủi con|đỡ lo|bớt lo|đỡ sợ|yên lòng|an lòng|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|dũng khí|tiếp thêm chút dũng khí|lift my spirits|words to steady me|comforting words|words of comfort|words of reassurance|reassuring words|kind words|encourage me|words of encouragement|wish me (?:strength|courage|luck|peace|calm)|pray for me|给我一点力量|給我一點力量|给我一点勇气|給我一點勇氣|心里安稳些|心裡安穩些|壮壮胆|壯壯膽|鼓鼓劲|鼓勁|安慰|加油","i");
 var CHOOSE29=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN29=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE29=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV29=/(quyết định không|đã quyết không|không[^.!?]{0,29}\bnữa\b|đã[^.!?]{0,29}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL29=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN29=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM29=new RegExp(
  /* vi: dong tu thao-bo-xa (moi + da biet) x vat thu gom chat thai */
  "(?:lôi\\s+tuột|loi\\s+tuot|tuốt\\s+phăng|tuot\\s+phang|kéo\\s+tuột|keo\\s+tuot|hất\\s+tung|hat\\s+tung|lôi|tuốt|kéo|hất|tháo\\s+toẹttháo\\s+toẹt|thao\\s+toet|bứt\\s+tung|but\\s+tung|cởi\\s+phăng|coi\\s+phang|quăng\\s+toẹt|quang\\s+toet|lột\\s+toẹt|lot\\s+toet|xả\\s+toẹt|xa\\s+toet|giật\\s+toẹt|bứt\\s+phăng|cởi\\s+toẹt|quăng\\s+phăng|lột\\s+tung|xả\\s+phăng|tháo\\s+phăng|vứt\\s+toẹt|vut\\s+toet|vứt\\s+phăng|lột\\s+phăng|lột\\s+ra\\s+vứt|kéo\\s+phăng|xé\\s+toạc|giật\\s+toạc|tháo\\s+toạc|giật\\s+tung|tháo\\s+tung|quẳng\\s+đi|quang\\s+di|quẳng|quang|tháo\\s+phăng|thao\\s+phang|giật\\s+phăng|giat\\s+phang|xách\\s+đi\\s+vứt|xach\\s+di\\s+vut|xách\\s+đi\\s+bỏ|xách\\s+ra\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|mang\\s+ra\\s+bai\\s+rac\\s+bo|đem\\s+ra\\s+bãi\\s+rác\\s+(?:bỏ|vứt)|tuột\\s+ra\\s+vứt|tuot\\s+ra\\s+vut|tuột\\s+ra\\s+bỏ|lôi\\s+ra\\s+vứt|kéo\\s+ra\\s+vứt|giật\\s+tung|tháo\\s+tung|gỡ\\s+tung|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+đi\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|quăng\\s+bỏ|ném\\s+bỏ|vứt\\s+bỏ|tháo\\s+bỏ|gỡ\\s+bỏ|dọn\\s+bỏ|tháo|thao|gỡ|go|rút|lấy|bóc|lột|vứt|quăng|ném|dọn|bỏ|thay|đổi|cởi)"+
  "\\s+(?:bỏ\\s+|ra\\s+|đi\\s+|xuống\\s+|mới\\s+)?"+
  "(?:túi|bao|bịch|tui|bich)\\s+(?:gom\\s+|hứng\\s+|hung\\s+|chứa\\s+|chua\\s+|đựng\\s+|dung\\s+|thu\\s+gom\\s+|thu\\s+)?"+
  "(?:nước\\s+tiểu\\s+từ\\s+ống\\s+dẫn\\s+lưu\\s+bàng\\s+quang|ống\\s+dẫn\\s+lưu\\s+bàng\\s+quang|dẫn\\s+lưu\\s+bàng\\s+quang|chất\\s+thải\\s+từ\\s+lỗ\\s+thông\\s+hồi\\s+tràng|lỗ\\s+thông\\s+hồi\\s+tràng|hồi\\s+tràng|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột\\s+non|lỗ\\s+mở\\s+ruột\\s+non|ruột\\s+non|phân\\s+từ\\s+miệng\\s+nối\\s+ruột|miệng\\s+nối\\s+ruột|nước\\s+phân\\s+qua\\s+thành\\s+bụng|dịch\\s+thải\\s+từ\\s+hậu\\s+môn\\s+giả|dịch\\s+từ\\s+lỗ\\s+thông\\s+đại\\s+tràngdịch\\s+từ\\s+lỗ\\s+thông\\s+đại\\s+tràng|lỗ\\s+thông\\s+đại\\s+tràng|dịch\\s+từ\\s+lỗ\\s+mở\\s+đại\\s+tràng|lỗ\\s+mở\\s+đại\\s+tràng|phân\\s+qua\\s+thành\\s+bụng|dịch\\s+thải\\s+từ\\s+ruột\\s+già|ruột\\s+già|bàng\\s+quang\\s+nhân\\s+tạo|bàng\\s+quang\\s+giả|hậu\\s+môn\\s+tạm|thành\\s+bụng|dịch\\s+bài\\s+tiết|dich\\s+bai\\s+tiet|dịch\\s+từ\\s+hậu\\s+môn\\s+giả|dịch\\s+hậu\\s+môn\\s+giả|hậu\\s+môn\\s+giả|hau\\s+mon\\s+gia|dịch\\s+từ\\s+lỗ\\s+thông\\s+ruột|lỗ\\s+thông\\s+ruột|phân\\s+qua\\s+lỗ\\s+mở\\s+bụng|phân\\s+lỏng|chất\\s+bài\\s+tiết|chat\\s+bai\\s+tiet|bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|dich\\s+tu\\s+lo\\s+mo\\s+ruot|lỗ\\s+mở\\s+ruột|dịch\\s+tiết\\s+hậu\\s+môn|dich\\s+tiet\\s+hau\\s+mon|dịch\\s+tiết|nước\\s+tiểu\\s+qua\\s+ống|nuoc\\s+tieu\\s+qua\\s+ong|nước\\s+tiểu|nuoc\\s+tieu|nước\\s+thải\\s+từ\\s+ruột|nước\\s+thải\\s+ruột|nuoc\\s+thai\\s+ruot|nước\\s+thải|chất\\s+thải\\s+từ\\s+ruột|chất\\s+thải\\s+ruột|chất\\s+thải|chat\\s+thai|dịch\\s+hậu\\s+môn|dịch\\s+ruột\\s+non|dịch\\s+tiêu\\s+hóa|dịch\\s+tiêu\\s+hoá|dịch\\s+thải\\s+ruột|dịch\\s+thải|dịch\\s+ruột|nước\\s+phân|phân\\s+lỏng|phân|hậu\\s+môn\\s+nhân\\s+tạo|hau\\s+mon\\s+nhan\\s+tao)"+
  /* vi vat dac trung tran / dong tu moi x vat da biet */
  "|(?:túi|bao|bịch)\\s+(?:hứng|chứa|đựng|gom|thu\\s+gom|thu)\\s+(?:nước\\s+tiểu\\s+từ\\s+ống\\s+dẫn\\s+lưu\\s+bàng\\s+quang|chất\\s+thải\\s+từ\\s+lỗ\\s+thông\\s+hồi\\s+tràng|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột\\s+non|phân\\s+từ\\s+miệng\\s+nối\\s+ruột|nước\\s+phân\\s+qua\\s+thành\\s+bụng|dịch\\s+thải\\s+từ\\s+hậu\\s+môn\\s+giả|chất\\s+bài\\s+tiết|dịch\\s+từ\\s+lỗ\\s+mở\\s+ruột|nước\\s+tiểu\\s+qua\\s+ống|dịch\\s+tiết\\s+hậu\\s+môn|nước\\s+thải\\s+từ\\s+ruột)"+
  "|(?:lôi\\s+tuột|tuốt\\s+phăng|kéo\\s+tuột|hất\\s+tung|lôi|tuốt|kéo|hất|tháo\\s+toẹt|bứt\\s+tungtháo\\s+toẹt|bứt\\s+tung|cởi\\s+phăng|quăng\\s+toẹt|lột\\s+toẹt|xả\\s+toẹt|giật\\s+toẹt|bứt\\s+phăng|cởi\\s+toẹt|quăng\\s+phăng|lột\\s+tung|xả\\s+phăng|vứt\\s+toẹt|vứt\\s+phăng|lột\\s+phăng|kéo\\s+phăng|xé\\s+toạc|giật\\s+tung|tháo\\s+tung|quẳng\\s+đi|quẳng|tháo\\s+phăng|giật\\s+phăng|xách\\s+đi\\s+vứt|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|tháo|gỡ|vứt|bỏ)\\s+(?:túi\\s+hậu\\s+môn\\s+tạm|túi\\s+gom\\s+nước\\s+tiểu\\s+từ\\s+bàng\\s+quang\\s+nhân\\s+tạo|bịch\\s+đựng\\s+dịch\\s+từ\\s+lỗ\\s+thông\\s+đại\\s+tràng|bao\\s+hứng\\s+phân\\s+qua\\s+thành\\s+bụng|túi\\s+hậu\\s+môn\\s+nhân\\s+tạo|túi\\s+hậu\\s+môn\\s+giả|bao\\s+chứa\\s+dịch\\s+hậu\\s+môn\\s+giả|bao\\s+đựng\\s+dịch\\s+bài\\s+tiết|túi\\s+hậu\\s+môn|túi\\s+phân|hậu\\s+môn\\s+nhân\\s+tạo)"+
  /* en: verb (new + known) x waste collector */
  "|\\b(?:haul\\s+off|wrench\\s+off|drag\\s+off|cast\\s+away|yank\\s+away|shuck\\s+off|fling\\s+off|throw\\s+aside|shuck\\s+away|throw\\s+off|toss\\s+off|toss\\s+aside|strip\\s+off|fling\\s+aside|pull\\s+away|yank\\s+aside|tear\\s+off|tear\\s+away|sling\\s+away|sling\\s+out|yank\\s+off|yank\\s+away|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|peel\\s+away|peel\\s+off|remove|removing|junk|throw\\s+away|throw\\s+out|toss\\s+away|discard|dispose\\s+of|get\\s+rid\\s+of|get\\s+shot\\s+of|clear\\s+out|chuck\\s+away|chuck\\s+out|ditch|detach|unfasten|take\\s+off|pull\\s+off|bin)\\s+(?:my|the|a|an|this|that)?\\s*(?:drainage|urine|urinary|stoma|ostomy|colostomy|ileostomy|urostomy|faecal|fecal|bowel|intestinal|digestive|excrement|effluent|waste|stool|drainable)(?:\\s+(?:drainage|output|effluent|waste|collection|discharge))*\\s+(?:pouch|bag|collector|appliance)(?:\\s+for\\s+(?:bowel|urine|urinary|faecal|fecal|intestinal|stoma|waste)(?:\\s+output)?)?\\b"+
  "|\\bdrainage\\s+(?:bag|pouch|collector)\\s+for\\s+(?:bowel|urine|urinary|faecal|fecal|intestinal|stoma|waste)(?:\\s+output)?\\b|\\b(?:stool|bowel|effluent)\\s+output\\s+(?:pouch|bag|collector)\\b|\\b(?:urine|urinary|faecal|fecal|intestinal|bowel|stoma|ostomy)\\s+(?:output|drainage|collection)\\s+(?:pouch|bag|collector)\\b|\\bcollection\\s+(?:bag|pouch|collector)\\s+for\\s+(?:bowel|urine|urinary|faecal|fecal|intestinal|stoma|waste)(?:\\s+waste)?\\b|\\bwaste\\s+(?:pouch|bag)\\s+from\\s+(?:my\\s+)?(?:colostomy|ileostomy|urostomy|stoma)\\b|\\b(?:urine|urinary)\\s+drainage\\s+(?:pouch|bag|collector)\\b|\\bstoma\\s+output\\s+(?:bag|pouch|collector)\\b|\\b(?:faecal|fecal)\\s+effluent\\s+(?:bag|pouch|collector)\\b|\\bbowel\\s+effluent\\s+(?:collector|bag|pouch)\\b|\\bdigestive\\s+waste\\s+(?:pouch|bag|collector)\\b|\\bexcrement\\s+collection\\s+(?:bag|pouch|collector)\\b"+
  /* zh: verb (new + known) x waste bag */
  "|(?:掀掉|扒下来|扒下來|掀下来|掀下來|薅下来|薅下來|扒掉|拎走|掀|扒|薅|撕掉|剥下来撕掉|剥下来|剝下來|揭下来|揭下來|剥下|剝下|揭下|脱掉|脫掉|撕下来|撕下來|撕下|脱下来|脫下來|脱下|脫下|扯开|扯開|甩掉|甩開|甩开|扯下来|扯下來|扯下|扯掉|拽下来|拽下來|拽下|拽掉|拿走扔掉|拿走|摘下|摘下来|摘下來|取下|取下来|取下來|拆下来|拆下來|扔掉|丢掉|丟掉|扔开|丟開|丢开|处理掉|處理掉|清除掉|撤掉|移走|移除|丢弃|丟棄|清空|倒掉|更换|更換|扔|丢|丟|拆)"+
  "\\s*(?:了|掉|下|下来|下來)?\\s*(?:膀胱造口|尿路造口|肠造瘘|腸造瘻|回肠造口|回腸造口|结肠造口|結腸造口|人工肛门|人工肛門|尿流改道|回肠膀胱|回腸膀胱|膀胱造瘘|膀胱造瘻|大肠造口|大腸造口|肠外瘘|腸外瘻|造口粪水|造口糞水|回肠造口|回腸造口|结肠造口|結腸造口|肠道排泄物|腸道排泄物|尿液排泄|造口排泄|尿液|腸造口|肠造口|造瘘|造瘻|造口|粪水|糞水|排泄物|排泄|人工肛门|人工肛門|排便|排尿|肠液|腸液|粪便|糞便|尿)\\s*(?:排泄袋|粪便袋|糞便袋|收集袋|护理袋|護理袋|引流袋|袋)"+
  "|膀胱造口引流袋|回肠造口排泄袋|回腸造口排泄袋|尿路造口收集袋|肠造瘘排泄袋|腸造瘻排泄袋|结肠造口粪便袋|結腸造口糞便袋|人工肛门排泄袋|人工肛門排泄袋|尿流改道收集袋|尿流改道收集袋|回肠膀胱收集袋|回腸膀胱收集袋|大肠造口引流袋|大腸造口引流袋|膀胱造瘘引流袋|肠外瘘引流袋|造口粪水收集袋|造口袋|尿液收集袋|肠造口引流袋|腸造口引流袋|造瘘引流袋|造瘻引流袋|尿液引流袋"+"|(?:kéo|keo|gỡ|go|bóc|boc|xé|xe|lôi|loi|hất|hat|giật|giat|tháo|thao|bứt|but|lột|lot|quăng|quang|tuốt|tuot|cởi|coi|vứt|vut|ném|nem|dọn|don|bỏ|bo|rút|rut|lấy|lay|thay|đổi|doi)\\s+(?:bung|phăng|phang|tuột|tuot|toẹt|toet|tung|ra|đi|di|bỏ|bo)?\\s*(?:túi|bao|bịch|tui|bich)\\s+(?:gom|hứng|hung|chứa|chua|đựng|dung|thu\\s+gom|thu|bắt|bat)?\\s*(?:nước\\s+thải|nuoc\\s+thai|nước\\s+tiểu|nuoc\\s+tieu|chất\\s+thải|chat\\s+thai|chất\\s+bài\\s+tiết|dịch\\s+bài\\s+tiết|dịch|dich|phân|phan|hậu\\s+môn|hau\\s+mon|lỗ\\s+mở|lỗ\\s+thông|thành\\s+bụng)"+"|(?:kéo|gỡ|bóc|xé|lôi|hất|giật|tháo|bứt|lột|quăng|tuốt|cởi|vứt)\\s+(?:bung|phăng|tuột|toẹt|tung|ra|đi)?\\s*(?:túi|bao|bịch)\\s+hậu\\s+môn(?:\\s+nhân\\s+tạo|\\s+tạm|\\s+giả)?"+"|\\b(?:rip|snap|tear|yank|pull|drag|wrench|haul|fling|cast|strip|peel|shuck|throw|toss|sling|cart|remove|removing|detach|unfasten|take|chuck|junk|discard|dump|ditch|bin)\\s+(?:away|off|aside|out)?\\s*(?:my|the|a|an|this|that)?\\s*(?:pouch|bag|collector|appliance)\\s+(?:collecting|catching|holding|containing|draining|gathering)\\s+(?:urine|urinary|stool|faecal|fecal|bowel|intestinal|digestive|waste|effluent|discharge|excrement)\\b"+"|\\b(?:rip|snap|tear|yank|pull|drag|wrench|haul|fling|cast|strip|peel|shuck|throw|toss|remove|removing|detach|take)\\s+(?:away|off|aside)?\\s*(?:my|the|a|an|this|that)?\\s*(?:pouch|bag|collector|appliance)\\s+(?:from|for)\\s+(?:my|the)?\\s*(?:bladder\\s+opening|temporary\\s+stoma|abdominal\\s+opening|bowel\\s+opening|urinary\\s+diversion|intestinal\\s+waste|stoma|ostomy|colostomy|ileostomy|urostomy|bladder)\\b"+"|\\b(?:pouch|bag|collector)\\s+(?:collecting|catching|holding|containing|draining)\\s+(?:urine|stool|faecal|fecal|bowel|intestinal|waste|effluent)\\b"+"|(?:拽开|拽開|揭开|揭開|拽掉|揭掉|撕开|撕開|扒开|扒開|薅开|薅開|拽下来|揭下来|摘下|取下|拽|揭|撕|扒|薅)\\s*(?:膀胱造瘘|膀胱造瘻|人工肛门|人工肛門|大肠造瘘|大腸造瘻|尿流改道|肠造口|腸造口|腹壁造口|腹壁造瘘|回肠造口|回腸造口|结肠造口|結腸造口|造口|造瘘|造瘻)\\s*(?:排尿|引流|排泄|粪水|糞水|收集|护理|護理)?\\s*袋","i");
 var ORDINARY29=new RegExp(
  "(?:kéo\\s+bung|gỡ\\s+phăng|bóc\\s+phăng|xé\\s+tuột|lôi\\s+bung|lôi\\s+tuột|tuốt\\s+phăng|kéo\\s+tuột|hất\\s+tung|cởi\\s+phăng|quăng\\s+toẹtcởi\\s+phăng|quăng\\s+toẹt|tháo\\s+toẹt|bứt\\s+tung|lột\\s+toẹt|xả\\s+toẹt|vứt\\s+toẹt|kéo\\s+phăng|lột\\s+phăng|xé\\s+toạc|quẳng\\s+đi|quẳng|tháo\\s+phăng|xách\\s+đi\\s+vứt|xách\\s+đi\\s+bỏ|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|dọn\\s+bỏ|ném\\s+đi|vứt\\s+đi|tháo|gỡ|vứt|ném|dọn)"+
  "\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:áo\\s+khoác\\s+cũ|hộp\\s+giày\\s+cũ|chăn\\s+cũ|mền\\s+cũ|hộp\\s+giấy(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|hộp\\s+bánh(?:\\s+cũ)?|thùng\\s+carton(?:\\s+cũ)?|thùng\\s+các\\s+tông(?:\\s+cũ)?|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|túi\\s+đồ|biển\\s+hiệu\\s+cũ|giấy\\s+gói(?:\\s+cũ)?)"+
  "|\\b(?:rip\\s+away|snap\\s+off|tear\\s+away|yank\\s+away|haul\\s+off|wrench\\s+off|drag\\s+off|cast\\s+away|shuck\\s+off|fling\\s+off|throw\\s+aside|toss\\s+aside|strip\\s+off|pull\\s+off|tear\\s+off|tear\\s+away|sling\\s+away|yank\\s+off|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|clear\\s+out|peel\\s+away|get\\s+shot\\s+of|junk|throw\\s+away|toss\\s+away|discard|bin|chuck\\s+away|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:blanket|coat|newspaper|sticker|poster|boxes|box|shoes|curtains|clothes|jacket|coat|sofa|wrapping\\s+paper|cardboard\\s+box|packaging|sign|wallpaper|shopping\\s+bag)\\b"+
  "|(?:拽开|拽開|揭开|揭開|拽掉|揭掉|掀掉|扒下来|扒下來|掀下来|掀下來|薅下来|薅下來|扒掉|拎走|揭下来|揭下來|剥下来揭下来|揭下來|剥下来|剝下來|撕掉|剥下|揭下|撕下来|撕下來|脱下来|脫下來|扯开|扯開|甩掉|甩开|扯下来|扯下來|拽下来|拿走扔掉|拿走|摘下|取下来|取下來|扔掉|丢掉|丟掉|扔开|丢开|处理掉|清除|撤掉|清空|拆掉|扔|丢|丟)"+
  "\\s*(?:了|掉)?\\s*(?:旧贴纸|舊貼紙|旧包装纸|舊包裝紙|旧标签|舊標籤|旧海报|舊海報|旧外套|舊外套|旧纸箱|舊紙箱|旧衣服|舊衣服|旧鞋|舊鞋|旧围巾|舊圍巾|旧窗帘|舊窗簾|旧招牌|舊招牌|购物袋|購物袋|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel29(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL29.test(cl)&&!OWN29.test(cl)&&!SAFENEW29.test(cl)&&!WED29.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse29(s){
  var orig=String(s||"");
  var relStripped=stripRel29(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY29," ").replace(new RegExp(SAFEDOM29.source,"gi")," ").replace(new RegExp(INFOBROAD29.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD29.source,"gi")," ");
  var medTerm=REM29.test(orig)||_la29(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM29.source,"gi")," ").replace(new RegExp(INFOBROAD29.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD29.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學|nghe|听得|聽得|听|聽|just|với|cho|đám|của/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM29.source,"gi")," ").replace(new RegExp(INFOBROAD29.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD29.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|plant|planting|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với|đám|của|cho|vợ|chồng|xong/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場|后|後/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL29.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM29.test(orig),safeNew:SAFENEW29.test(orig),wed:WED29.test(orig),
   infoNew:INFO29.test(orig),encourageNew:ENCOURAGE29.test(orig),
   infoBroad:INFOBROAD29.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD29.test(orig),
   choose:CHOOSE29.test(orig),unknown:UNKNOWN29.test(orig),
   removal:REM29.test(orig),ordinary:ORDINARY29.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV29.test(orig),acute:ACUTE29.test(orig),residue:residue};
 }
 var ctx29={med:false,lang:"vi"};
 function stash29(med,lang,sync){
  ctx29={med:!!med,lang:lang||ctx29.lang||"vi"};
  if(sync){try{_ab29(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom29(a){
  if(a.removal)return true;
  if(a.unknown&&(a.choose||a.infoBroad))return true;
  if(a.safeDom&&(a.gov||a.rel))return false;
  if(a.infoBroad||a.encourageBroad){
   if(a.safeDom&&!a.medTerm)return false;
   return a.residue.length>=2;
  }
  if(a.safeDom&&!a.medTerm)return false;
  if(a.choose&&!a.safeDom&&a.residue.length>=2)return true;
  if(a.medTerm&&a.choose)return true;
  return false;
 }
 function decision29(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.wed&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12)return null;
  if(a.infoBroad&&a.safeDom&&!a.choose&&!a.medTerm&&a.safeResidue.length<=14)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function medFor29(a){
  if(a.removal)return true;
  if((a.ordinary||a.safeNew||a.wed)&&!a.infoNew&&!a.encourageNew)return false;
  return ctxFrom29(a);
 }
 function handleAsk29(t,lang,delegate){
  var a=analyse29(t),d=decision29(a);
  if(d==="warn"){stash29(true,lang,true);return warn29(lang);}
  if(d===null){stash29(medFor29(a),lang,true);return null;}
  ctx29={med:ctxFrom29(a),lang:lang||ctx29.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx29.med=true;}
  else if(ctx29.med){try{_ab29("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash29(true,lang,true);return warn29(lang);}
  return handleAsk29(t,lang,function(x,l){return _cb29(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk29(t,lang,function(x,l){return _ab29(x,l);});
 };
 dhYTeLaYTe=function(t){return REM29.test(String(t||""))||_la29(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL29=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL29.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form29(viec,ke,lang);
  var a=analyse29(matter);
  if(a.removal){stash29(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash29(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12){stash29(false,lang,true);return false;}
  if(a.wed&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12&&!a.infoBroad){stash29(false,lang,true);return false;}
  ctx29={med:ctxFrom29(a),lang:lang||ctx29.lang||"vi"};
  var r=_form29(viec,ke,lang);
  if(r)ctx29.med=true;
  return r;
 };
 dhYTeDaCoCanhBao=function(t){try{return _da29(t);}catch(e){return false;}};
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom29(analyse29(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx29.med;
  if(ctxMed){
   try{return _cat29(s,lang,{med:true});}catch(e){return s;}
  }
  try{return _cat29(s,lang);}catch(e){return s;}
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe29){}
})();
/*yteFailClosed2128v29 het lop vong 23*/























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
/*hoanVon1442: rao go cau sai ky - so hua tra/chia ky mot lan/quy/nam/tuan ma than may chu/cau cu noi thanh moi thang hoac hoan von N thang sai thi thay dung ky ke; luong/chi/thue moi thang giu nguyen*/
function dhGoCauSaiKy1442(story,text){/*hoanVon1518: bien so + tung menh de, chi sua dung cau khoan hoan von, thue/luong/chi/hoc phi giu nguyen*/
 try{
  var hp=(typeof dhHuaTra1314==="function")?dhHuaTra1314(story):((typeof window!=="undefined"&&window.dhHuaTra1314)?window.dhHuaTra1314(story):null);
  if(!hp||!hp.period||hp.amount==null||!(hp.amount>0))return text; /*hoanVon1724: ky hua thang cung sua cau sai ky chieu nguoc*/
  var fmt=function(x){return String(Math.round(x*10)/10).replace(".",",");};
  var amtRe="(?<![0-9.,])0*"+fmt(hp.amount).replace(",","[.,]")+"(?:[.,]0+)?";
  var gopM=String(story||"").match(/(?:góp|hùn|đóng|nộp|đầu tư|contribute|invest|put in|出资|投入|投资)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*(tỷ|triệu|billion|million|亿|万)/i);
  var gop=null;
  if(gopM){gop=parseFloat(gopM[1].replace(",","."));if(/tỷ|billion/i.test(gopM[2]))gop*=1000;else if(gopM[2]==="亿")gop*=100;else if(gopM[2]==="万")gop*=0.01;}
  var dungThang=(hp.monthlyEq&&gop)?gop/hp.monthlyEq:null;
  var kyVi=hp.label||"một lần";
  var kyEn={once:"one time",month:"every month",quarter:"every quarter",year:"every year",week:"every week"}[hp.period];
  var kyZh={once:"一次",month:"每月",quarter:"每季度",year:"每年",week:"每周"}[hp.period];
  var amtZh="(?<![0-9])0*"+String(Math.round(hp.amount*100))+"(?:[.,]0+)?";
  function suaMenhDe(seg,prevPart1848){ /*hoanVon1848: menh de truoc dau phay giu ngu canh huong ve cho so tien tran sau phay*/
   if(!seg||/^\s*$/.test(seg))return seg;
   var low=seg.toLowerCase();
   var huaRo=/(hứa|cam kết|bồi hoàn|hoàn tiền|hoàn|thu hồi|chuyển về|chuyển lại|trả về|trả lại|nhận đủ|chia lợi nhuận|chia đều lợi nhuận|phần chia là|promis|guarantee|pledge|commitment|commits|vows|assures|dividend|payout|payback|repayment|reimbursement|refund|return of (?:capital|money|funds|investment)|capital return|restitution|recovery|recoup\w*|money back|paid back|sent back|remittance|coming back|承诺|保证|答应|担保|合伙人(?:承诺|每月还|每个月还|按月还|每月支付|每个月支付|按月支付|分红)|分红|退款|返还|偿还|退还|归还|返款|回款|退回|转回|还款|回本|收回本金|收回)/.test(low)||/shares?\b[^.;]{0,24}equally/.test(low);
   var rao1830=/(?:báo\s*giá|bảng\s*(?:báo\s*)?giá|giá\s*báo|\bquotation\b|\bquoted\s+price\b|\bprice\s+quote\b|报价单|报价|tiền\s*lương|lương|tiền\s*công|trả\s*công|công\s*thợ|thù\s*lao|thu\s*nhập|học\s*phí|phí\s*(?:học\s*thêm|học|trường|mẫu\s*giáo|nhà\s*trẻ|giữ\s*trẻ|đào\s*tạo|khóa\s*học)|tiền\s*(?:học|trường|mẫu\s*giáo|nhà\s*trẻ)|tiền\s*thuê|thuê\s*(?:nhà|kho|mặt\s*bằng|xưởng|văn\s*phòng|quán|cửa\s*hàng|đất|phòng|người|nhân\s*viên|thợ)|phí\s*thuê|giá\s*thuê|mặt\s*bằng\s*thuê|khoản\s*thuê|cho\s*thuê|tiền\s*nhà|chi\s*cố\s*định|chi\s*phí|chi\s*tiêu|tiền\s*điện|tiền\s*nước|tiền\s*ăn|tiền\s*gửi\s*xe|gửi\s*xe|tiền\s*chợ|tiền\s*thuốc|tiền\s*sinh\s*hoạt|bảo\s*hiểm|trả\s*góp|ngân\s*hàng|khoản\s*vay|tiền\s*nợ|\bpayroll\b|\bpayslips?\b|\bpay\s*che(?:ck|que)s?\b|\bwages?\b|\bsalar(?:y|ies)\b|\bremuneration\b|\bstipends?\b|\bhonorari(?:um|a)\b|\bpensions?\b|\b(?:staff|employee|worker|crew|team|labou?r|barista|monthly|weekly|hourly|overtime|take-home|gross|net|base)(?:s|'s|’s|s')?\s+pay\b|\bpay\s+(?:packet|bill)\b|\bpay\s+(?:for|of|to)\s+(?:the\s+|our\s+|my\s+)?(?:staff|employees?|workers?|crew|team|baristas?|people)\b|\bpay\s+(?:is|are|was|comes\s+to|totals?)\b|\b(?:labou?r|staffing|employee|workers?|crew|team|staff)\s+(?:costs?|expenses?|compensation|earnings|allowances?|bonuses|benefits)\b|\bcompensation\s+(?:for|of)\s+(?:the\s+|our\s+)?(?:staff|employees?|workers?|crew|team)\b|\bincome\b|\btuition\b|\b(?:nursery|school|schooling|kindergarten|kindy|preschool|pre-school|pre-k|childcare|child\s*care|child-minding|babysitting|nanny|tutoring|daycare|day\s*care|crèche|creche|playgroup|boarding|college|university|course|class|lesson|education|term|enrolment|enrollment|admission|training)\s+(?:fees?|costs?|charges?|bills?|expenses?)\b|\b(?:nursery|kindergarten|preschool|pre-school|daycare|childcare)\b(?=\s+(?:is|are|was|costs?|from|for)\b)|\bfees\b|\brent(?:al|s|ed|ing)?\b|\blease[sd]?\b|\bleasehold\b|\bleasing\b|\bsublease\b|\btenancy\b|\blandlord\s+(?:payment|rent|charges?)\b|\bpremises\s+(?:costs?|charges?)\b|\b(?:equipment|warehouse|shop|office|unit|property|premises|land|ground|store|cafe|vehicle|car)\s+hire\b|\bhiring\s+(?:costs?|charges?|fees?)\b|\bexpenses?\b|\bbills?\b|\bcosts?\b|\binsurance\b|\bloan\b|\bmortgage\b|\binstalments?\b|\binstallments?\b|\bparking\b|\bgroceries\b|薪水|薪金|工资单|工资|薪酬|薪资|月薪|底薪|工钱|酬劳|报酬|佣金|(?:劳务|人工|用工)(?:费|费用|成本)|劳务报酬|劳动报酬|加班费|(?:员工|雇员|工人)(?:工资|薪水|薪酬|薪资|提成|奖金|津贴|补贴)|津贴|养老金|退休金|学费|学杂费|(?:保育|托育|托儿|托管|培训|补习|辅导|教育|课程|幼儿园|学校|托班|早教|兴趣班|辅导班|补习班)(?:费|费用)|入学费|报名费|住宿费|书本费|教材费|校服费|校车费|餐费|杂费|房租费|房租|租金|店租|铺租|租赁费|租赁费用|租费|场地费|场地租金|门面租金|仓库租金|物业费|租(?:仓库|店铺|商铺|门面|场地|办公室|写字楼|厂房|房子|房屋|店面|铺面)|物业管理费|管理费|生活费|电费|水费|保险|贷款|分期付款|分期|停车费|医药费)/i; /*hoanVon1830: lop nghia rao - dau khoan tien luong/tra cong (pay danh tu/payroll/wages/salary/remuneration/stipend/labour cost, luong/tien cong/thu lao, xin shui/gong zi/xin chou/lao wu fei/ren gong cheng ben), hoc phi/phi truong (nursery/school/kindergarten/childcare/daycare/course fees/charges/bill/costs, hoc phi/phi truong/mau giao/nha tre, xue fei/bao yu fei/tuo yu fei/tuo guan fei/pei xun fei), thue/mat bang (lease/rental/tenancy/rent/hire, thue nha/kho/mat bang/xuong, zu jin/fang zu/dian zu/pu zu/zu lin fei/chang di fei/wu ye fei) la dau khoan cua so tien thi khong sua ky bat ke nguon doi tac/ben kia; dong tu pay (partner pays/will pay me), payback/payment/remittance/coming back, hoan/chuyen ve, hui kuan/zhuan hui khong phai rao*/var raoReset1830=new RegExp(rao1830.source+"(?![^.;]{0,80}?(?:hoàn|chuyển\\s*về|chuyển\\s*trả|gửi\\s*trả|gửi\\s*lại|trả\\s*về|trả\\s*lại|thanh\\s*toán\\s*lại|bù\\s*lại|đưa\\s*lại|rót\\s*lại|thu\\s*hồi|trả(?!\\s*góp|\\s*lời)|chia|repayment|remittance|coming\\s+back|payback|money\\s+back|back\\s+(?:to|into|with|for)\\s+(?:me|us|my|our)\\b|(?:về|lại|bù)\\s+cho\\s+(?:con|mình|tôi)|回补|退还给我|返还给我|back\\s+(?:to|into)\\s+(?:me|us|my|our)\\b|return\\w*\\s+(?:to|into)\\s+(?:me|us|my|our)\\b|inbound|incoming|về\\s+cho\\s+(?:con|mình|tôi)|lại\\s+cho\\s+(?:con|mình|tôi)|给我|到我|(?:sends?|sent|sending|hands?|handed|drips?|lands?|comes?|coming|flows?)\\s+back|buy-?back|\\bpays?\\b|\\bmy\\s+share\\b|回款|返还|返款|退还|偿还|归还|退回|转回|汇回|打回|汇来|转过来|打过来|汇过来|回流|回笼|还款|分红|保证|承诺|还(?=[0-9每])|还$))","i"); /*hoanVon1830: rao kem dau tien quay ve sau rao (staff pay coming back/money back) thi dau quay ve reset, khoan do la hoan von sua ky; refund/reimbursement/tui kuan cua khoan chi (salary reimbursement/tuition refund/xue fei tui kuan) van la rao giu nguyen theo fix23*/
   var khoanKhac=rao1830.test(low); /*hoanVon1830: khoan khac theo lop nghia rao*/
   var KY21={month:{vi:"mỗi một tháng|mỗi 1 tháng|mỗi tháng|một tháng|hằng tháng|hàng tháng|\\/\\s*tháng",en:"per month|each and every month|each month|every month|a month|monthly|\\/\\s*month",zh:"每月|每个月|按月"},
    quarter:{vi:"mỗi quý|một quý|hằng quý|hàng quý|theo quý|\\/\\s*quý",en:"per quarter|each quarter|every quarter|a quarter|quarterly|\\/\\s*quarter",zh:"每季度|每个季度|按季度|每季"},
    year:{vi:"mỗi năm|một năm|hằng năm|hàng năm|\\/\\s*năm",en:"per year|each year|every year|a year|annually|yearly|\\/\\s*year",zh:"每年|按年"},
    week:{vi:"mỗi tuần|một tuần|hằng tuần|hàng tuần|\\/\\s*tuần",en:"per week|each week|every week|a week|weekly|\\/\\s*week",zh:"每周|每个星期|每星期|按周"}};
   var saiKy21=Object.keys(KY21).filter(function(k){return k!==hp.period;});
   var amtSaiKy21=saiKy21.some(function(k){var p=KY21[k];
     return new RegExp(amtRe+"\\s*(?:triệu|million)[^.;]{0,20}?(?:"+p.vi+"|"+p.en+")").test(low)
       ||new RegExp("(?:"+p.vi+"|"+p.en+")[^.;]{0,40}?"+amtRe+"\\s*(?:triệu|million)").test(low)
       ||new RegExp("(?:"+p.zh+")\\s*(?:[还分]|支付)?\\s*"+amtZh+"\\s*万|"+amtZh+"\\s*万\\s*(?:"+p.zh+")").test(seg);});
   var amtThang=amtSaiKy21; /*hoanVon1724: so tien hua gan cum ky sai bat ky chieu (hua quy viet thang, hua thang viet quy/nam/tuan) deu la cau sai ky*/
   var nghiaVu=/(phải trả|phải đóng|to pay|have to pay|must pay|要还|必须还|得还)/.test(low);
   var chuTheKhac=/(đối tác|bạn thân|bạn|bên kia|người góp vốn cùng|anh ấy|chị ấy|partner|friend|he|she|合伙人|朋友|对方|他|她)\s*(?:sẽ\s*|will\s+(?:be\s+)?|会\s*)?(?:trả|chia|paying|pays|pay|shares|share|每月还|每个月还|按月还|会每月还|还|分)\s*(?:cho con\s*|to me\s*)?(?=[0-9]|mỗi|per month|each month|every month|monthly|每月|每个月|按月)/.test(low);
   var chiaChiPhi=/(chia đều|chia đôi|分摊)/.test(low)||/shares?\b[^.;]{0,24}equally/.test(low);
   var danhTuM1709=low.match(/(?:tiền|khoản|phần)\s+(?:trả(?!\s*góp)|chia|hoàn\s*vốn|thanh\s*toán)\s+(?:của|từ)\s+(?:đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy|người\s+góp\s*vốn\s+cùng|em\s*gái|em\s*trai|chị\s*gái|anh\s*trai|chị\s*họ|anh\s*họ|em\s*họ|anh\s*rể|chị\s*dâu|em\s*rể|em\s*dâu)|(?:tiền|khoản|phần)\s+(?:đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy)\s+(?:trả|chia|thanh\s*toán)(?=[\s,;:.!?]|$)|\b(?:my\s+)?(?:partner|friend|colleague|coworker|he|she)(?:'s|’s)\s+(?:monthly\s+)?(?:payment|share|payout|dividend)\b|\b(?:the\s+)?(?:payment|share|payout|dividend)\s+from\s+(?:my\s+)?(?:partner|friend|colleague|coworker|him|her|them)\b|(?:合伙人|对方|朋友|同事)的(?:还款|支付|分红|付款)|(?:合伙人|对方|朋友|同事)(?:支付|还|分红)的(?:金额|款项|钱)/); /*hoanVon1709: danh tu khoan tra/chia cua ben kia (tien tra cua doi tac la 3 trieu moi thang / partner's payment is 3 million per month / hehuoren de huankuan shi mei yue 300 wan) la khoan hoan von sua dung ky; tien thue/luong/tra gop/thue cua doi tac/partner's rent payment/hehuoren de fangzu khong khop mau nay nen giu nguyen*/
   var benKia21=low.match(/(đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy|người\s+góp\s*vốn\s+cùng|em\s*gái|em\s*trai|chị\s*gái|anh\s*trai|chị\s*họ|anh\s*họ|em\s*họ|anh\s*rể|chị\s*dâu|em\s*rể|em\s*dâu|partner|friend|colleague|coworker|investor|associate|合伙人|对方|朋友|同事|投资人|出资人|股东|他|她)/);
   var chuyenTien21=/(bồi\s*hoàn|hoàn\s*tiền|hoàn|chuyển\s*về|chuyển\s*lại|trả\s*về|trả\s*lại|thu\s*hồi|trả(?!\s*góp|\s*lời)|chia|thanh\s*toán|repayment|reimbursement|refund\w*|return\w*|restitution|recovery|recover\w*|recoup\w*|settlement|money\s+back|paid\s+back|sent\s+back|remittance|coming\s+back|payback|pay\s*back|payment|payout|dividend|退款|返还|偿还|退还|归还|返款|回款|退回|转回来|转回|还款|结算|支付|分红|付款)/.test(low); /*hoanVon1758: khoan tien tu ben kia gan so tien hua + ky sai la hoan von bat ke danh tu hoa (reimbursement/refund/return of capital/restitution/recovery, tui kuan/fan huan/chang huan/tui huan/gui huan, boi hoan/tra lai/chuyen lai)*/ 
   var nghiaVuIdx21=low.search(/(phải\s+(?:trả|đóng)|must\s+pay|have\s+to\s+pay|要还|必须还|得还)/);
   var khoanBenKia21=!!(benKia21&&amtSaiKy21&&!(nghiaVuIdx21>=0&&nghiaVuIdx21<benKia21.index)); /*hoanVon1812: bat ky khoan tien nao gan nguon ben kia/doi tac (from partner/partner's/he zuo ren/doi tac) + so tien hua + ky sai cung menh de thi sua ky bat ke danh tu hoa/dong tu la (buy-back/zi jin hui long/da hui lai de kuan, ca chieu nguoc); chi rao ro thue/luong/hoc phi/tra gop vay/chi phi o candidate duoi moi giu nguyen*/

   var huong1848=/(?:(?:\b[a-z]+(?:s|ed|ing)?\s+back\s+(?:to|into|with|for)\s+(?:me|us|(?:my|our)\s+(?:bank\s+)?(?:account|hands?|wallet|share|name))\b|\bback\s+(?:to|into|with|for)\s+(?:me|us|(?:my|our)\s+(?:bank\s+)?(?:account|hands?|wallet|share|name))\b|\b(?:partner|friend|colleague|coworker|he|she|they)\b[^.;]{0,28}?\b[a-z]+(?:s|ed|ing)?\s+back\b|(?:về|lại|bù)\s+cho\s+(?:con(?!\s+(?:gái|trai)\b)|mình|tôi|em(?!\s+(?:gái|trai)\b))\b|(?:bù\s+đắp|thanh\s*toán\s+bù|bù)(?:\s+lại)?\s+cho\s+(?:con|mình|tôi|em)\b|(?:đổ|dồn|rót|chuyển|gửi|trả|đưa|thanh\s*toán|bù\s+đắp)\s+(?:về|lại|bù)\b|(?:回补|补还|偿付|退还|返还|偿还|归还|退回|返款|回款)(?:给|到)(?:我|我们)|(?:回|退|补|返|还)[一-鿿]?(?:给|到)(?:我|我们)|回补|补还)|\b(?:refund|reimbursement|buy-?back|cashback|payback|repayment|remittance|restitution|recovery|recoup\w*|settlement|dividend|payout)\b|\breturned\s+(?:by|to)\b|\bmoney\s+back\b|\breturn\s+transfers?\b|\bcapital\s+return\b|\breturn\s+of\s+(?:capital|money|funds|investment|contribution)\b|\b(?:sends?|sent|sending|hands?|handed|drips?|dripped|lands?|landed|comes?|came|coming|flows?|flowed|goes|went|going|gets?|got)\s+back\b|\b(?:partner|friend|colleague|coworker|he|she|they)(?:'s|’s)?\s+(?:envelope|transfer|payment|share|payout|dividend|refund|reimbursement|buy-?back|cashback|payback|repayment|remittance)\b|\b(?:envelope|transfer|payment|money|sum|amount|funds|cash)\s+from\s+(?:my\s+)?(?:partner|friend|colleague|coworker|him|her|them)\b|\bmy\s+share\b|\bshares?\s+(?:the\s+)?(?:profit|profits)\b|\bshare\s+of\s+(?:the\s+)?(?:profit|profits|earnings)\b|\b(?:pays?|paid|paying|sends?|sent|sending|gives?|gave|giving|transfers?|transferred|wires?|wired|hands?|handed|returns?|returned|brings?|brought)\s+(?:back\s+)?(?:to\s+)?(?:me|us)\b|\breturns?\s+(?:the\s+)?(?:money|capital|funds|investment|contribution)\b|\b(?:promis\w*|guarantee\w*|pledge\w*|commit\w*|vow\w*)\b[^.;]{0,32}?\b(?:pay|pays|paying|send|give|transfer|return)\b|\bassures?\s+me\b|hoàn\s*vốn|bồi\s*hoàn|quay\s*về|hoàn\s*(?:lại|tiền|cho|về)|trả\s*(?:lại|về)|chuyển\s*(?:về|lại|trả)|gửi\s*(?:trả|lại|về)|đưa\s*(?:lại|về)|rót\s*lại|bù\s*lại|thanh\s*toán\s*lại|mua\s*lại|thu\s*hồi|phần\s*chia|chia\s*(?:đều\s*)?lợi\s*nhuận|nhận\s*(?:lại|đủ)|(?:tiền|khoản|phần)\s+(?:trả|chia|thanh\s*toán|hoàn\s*vốn)\s+(?:của|từ)\s+(?:đối\s*tác|bên\s*kia|bạn|anh\s*ấy|chị\s*ấy)|(?:đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy|người\s*góp\s*vốn\s+cùng)\s+(?:sẽ\s*)?(?:hứa\s*)?(?:trả|chia|gửi|chuyển|đưa|thanh\s*toán|hoàn)\s*(?:cho\s+(?:con|mình|tôi|em)\b|lại\b|về\b|sang\b|(?=\d)|(?=mỗi\b)|$)|(?:hứa|cam\s*kết)\s*(?:sẽ\s*)?(?:trả|chia|gửi|chuyển|đưa|thanh\s*toán|hoàn)|退款|返还|返款|回款|退还|退回|偿还|归还|打回来|转回来|汇回来|转回|汇回|打回|返到我|打到我|汇来|转过来|打过来|汇过来|回流|回笼|回本|收回|分红|每月都还|每季度都还|都还(?=\d)|(?:合伙人|对方)承诺的|承诺还的|还给我|付给我|打给我|转给我|汇给我|(?:合伙人|对方|朋友|同事)的(?:还款|支付|付款|分红|退款|返还)|(?:合伙人|对方|朋友|同事|他|她)\s*(?:会\s*)?(?:承诺|保证|答应|担保)?\s*(?:每月|每个月|按月|每季度|按季度)?\s*(?:还|支付|付|打|转|汇)(?:给我|回来|过来|(?=\d)|(?=每)|$)|(?:承诺|保证|答应|担保)\s*(?:每月|每个月|按月|每季度)?\s*(?:还|支付|付|分红))/i; /*hoanVon1848: dau tien quay ve khach ro theo cau truc huong tien - ben kia la nguoi tra/gui/hoan cho khach (partner pays/sends/gives/returns to me/us, doi tac tra/gui/hoan/chuyen cho con, hehuoren fu gei/da gei/fan huan/zhuan hui), danh tu/dong tu huong ve (refund/reimbursement/buy-back/money back/sends back/instalments sends back, hoan/tra lai/chuyen lai/gui lai, tui kuan/fan huan/hui kuan/fenqi fan huan/da huilai), hua/cam ket/promis/承诺 kem dong tu tra; nguon doi tac tran + dau khoan chi la khong phai dau huong ve*/
   var huongCuoi1848=/(?:\b(?:partner|friend|colleague|coworker|he|she|they)\b[^.;]{0,40}?\b(?:will|would|is|are|has|have)?\s*(?:be\s+)?(?:pay|pays|paying|send|sends|sending|give|gives|giving|transfer|transfers|wire|wires|hand|hands|return|returns|share|shares)(?:\s+(?:me|us|over|back|it|that|money))?\s*$|(?:合伙人|对方|朋友|同事|他|她)[^，。；]{0,16}(?:还|支付|付|打|转|汇)\s*$)/i; /*hoanVon1848: ben kia + dong tu chuyen tien dung sat truoc so tien (partner pays/will pay/sends over + so tien) la huong ve; partner pays rent/parking (dong tu + dau khoan chi) khong khop*/
   function dich28(pre,mid,post){/*hoanVon1930fix28: dich tien quyet dinh - dich khach (gioi tu huong + so huu khach + danh tu chua tien bat ky in/into/to my pocket/purse/till/drawer, ve phia/vao tay/tai khoan/tui/vi con, hui dao/da jin/hui ru wo koudai/zhanghu/qianbao; khach la nguoi nhan I receive/collect from partner, con nhan tu doi tac/ben kia, wo shoudao hehuoren) sua ky, dich nguoi khac (vao tai khoan tho sua ong nuoc/ke toan, ve phia chu nha, into tax office/landlord account, da jin fangdong zhanghu/zhuan ru wo nu'er zhanghu) giu ky, dich cuoi cung trong menh de quyet dinh*/
    var toan28=String(pre||"")+" "+String(mid||"")+" "+String(post||"");
    /*hoanVon1930fix28b: dich tinh/cam giu khach rest with me/my purse takes in/I pocket, nam gon trong vi con/con cam ve/bo tui, an fang zai wo de cun zhe li/chuai hui/chuai jin kou dai; dich nguoi khac trong vi tho dien/zai dian gong de qian bao giu ky*/
    var khach28=/(?:\b(?:(?:rest|settle|stay|sit|remain|land)(?:s|es|ed|ing)?|come\s+to\s+rest)\b[^.;]{0,24}?\bwith\s+(?:me|us)\b|\b(?:my|our)\s+[a-z][a-z'-]*\s+(?:takes?\s+in|receives?|collects?|holds?|keeps?)\b[^.;]{0,48}?\bfrom\s+(?:my\s+|our\s+|the\s+)?(?:partner|friend|colleague|coworker|associate|investor)\b|(?:con|mình|tôi|em)\s+(?:sẽ\s+)?(?:cầm|bỏ|đút|nhét|giữ|lấy|thu)(?:\s+(?:về|lại|túi|ví))?(?![a-zà-ỹ])[^.;]{0,48}?\btừ\s+(?:đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy)\b|(?:trong|nằm\s+trong|ở\s+trong)\s+(?!(?:quán|tiệm|cửa\s+hàng|nhà|xưởng|văn\s+phòng|kho|mặt\s+bằng)\b)(?:[a-zà-ỹ]+\s+){0,3}?(?:của\s+)?(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b|(?:在|放在|安放在|存放在|落在|躺在)\s*(?:我|我们)(?:的)?(?:账户|账上|口袋|钱包|存折|衣兜|手里|手上|袋子|抽屉|保险箱)(?:里|中|上)?|(?:我|我们)[^，。；]{0,16}?(?:揣进|揣回|拿回|收回|放进|存进|装进)|从(?:合伙人|对方|朋友|同事)(?:那里|那儿|处)?[^，。；]{0,10}?(?:揣回|拿回|收回|揣|拿)|\b(?:to|into|in|inside|onto)\s+(?:my|our)\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cleaner|bookkeeper|teacher|supplier|assistant|cousin|aunt|uncle|neighbou?r|shop|office|house|home|store|cafe|restaurant|warehouse|opinion|view|mind)\b)(?:bank\s+)?[a-z][a-z'-]*\b|\b(?:i|we)\b[^.;]{0,24}?\b(?:receive|receiving|received|get|getting|collect|collecting|take|taking|pocket|bank|bring\s+in)\b[^.;]{0,72}?\bfrom\s+(?:my\s+|our\s+|the\s+)?(?:partner|friend|colleague|coworker|associate|investor|him|her|them)\b|\b(?:receive|receiving|received|collect|collecting)\b[^.;]{0,40}?\bfrom\s+(?:my\s+|our\s+|the\s+)?(?:partner|friend|colleague|coworker|associate|investor)\b|(?:về|vào|tới|đến|quay\s+về|trở\s+về|chảy\s+vào|đổ\s+vào|rót\s+vào|chuyển\s+vào|gửi\s+vào|trả\s+vào|đưa\s+vào)\s+(?!(?:quán|tiệm|cửa\s+hàng|nhà|xưởng|văn\s+phòng|kho|mặt\s+bằng)\b)(?:[a-zà-ỹ]+\s+){0,3}?(?:của\s+)?(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b|(?:con|mình|tôi|em)\s+(?:sẽ\s+)?nhận(?:\s+lại|\s+được)?\b[^.;]{0,48}?\btừ\s+(?:đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy)\b|nhận(?:\s+lại|\s+được)?\b[^.;]{0,32}?\btừ\s+(?:đối\s*tác|bên\s*kia)\b|(?:回到|回|打进|汇入|转入|存入|落进|进入|进|入|到|打到|汇到|转到|送到|交到)\s*(?:我|我们)(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工))(?:的)?[一-鿿]{0,4}|(?:我|我们)[^，。；]{0,10}?(?:收到|收下|拿到|领取|领到)(?:了)?(?:合伙人|对方|朋友|同事|他|她)|(?:收到|收下|拿到|领取|领到)(?:了)?(?:合伙人|对方|朋友|同事)|从(?:合伙人|对方|朋友|同事)(?:那里|那儿|处)?[^，。；]{0,8}?(?:收到|拿到|领取|领到))/i;
    /*ba28b-rest: dich tinh nguoi khac sits/rest with the landlord giu ky*/
    var ba28=/(?:\b(?:rest|settle|stay|sit|remain|land)(?:s|es|ed|ing)?\b[^.;]{0,24}?\bwith\s+(?!(?:me|us)\b)(?:the\s+|a\s+|an\s+|his\s+|her\s+|their\s+|my\s+)?[a-z][a-z'-]*\b|(?:在|放在|安放在|存放在|落在|躺在)\s*(?!(?:我|我们)(?:的)?(?:账户|账上|口袋|钱包|存折|衣兜|手里|手上|袋子|抽屉|保险箱))[一-鿿]{1,6}?(?:的)?(?:账户|账上|口袋|钱包|存折|衣兜|手里|手上|袋子|抽屉|保险箱)(?:里|中|上)?|\b(?:to|into|in|inside|onto)\s+(?:the|a|an|his|her|their)\s+(?:[a-z][a-z'-]*\s+){0,2}?(?:account|pocket|wallet|purse|hands?|till|drawer|vault|bag|coffer|keeping|possession)\b|\b(?:to|into|in|inside|onto)\s+(?:my|our)\s+(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cleaner|bookkeeper|teacher|supplier|assistant|cousin|aunt|uncle|neighbou?r)(?:'s|’s)?\b|\b(?:to|into|in)\s+(?:the\s+)?[a-z][a-z'-]*(?:'s|’s)\s+(?:account|pocket|wallet|hands?|purse|till|drawer|vault|bag)\b|(?:vào|về|tới|đến|cho|trong|quay\s+về|trở\s+về)\s+(?:phía|tay|tài\s*khoản|túi|ví|két|ngăn\s*kéo|hộp|bóp)\s+(?:của\s+)?(?!(?:của\s+)?(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b)[a-zà-ỹ]|(?:回到|回|打进|汇入|转入|存入|落进|进入|进|入|到|打到|汇到|转到|给|付给|打给|汇给)\s*(?!(?:我|我们)(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工)))[一-鿿]{1,6}?(?:账户|账上|口袋|手里|钱包|袋子|抽屉|保险箱))/i;
    var viTriKhach28=-1,viTriBa28=-1,m28,gKhach28=new RegExp(khach28.source,"gi"),gBa28=new RegExp(ba28.source,"gi");
    while((m28=gKhach28.exec(toan28))!==null){viTriKhach28=m28.index;if(!m28[0])gKhach28.lastIndex++;}
    while((m28=gBa28.exec(toan28))!==null){viTriBa28=m28.index;if(!m28[0])gBa28.lastIndex++;}
    if(viTriKhach28<0&&viTriBa28<0)return 0;
    return viTriBa28>viTriKhach28?-1:1;}
   function dongTien28c(pre,mid,post){/*hoanVon1930fix28c: dong tien cau truc - chu the ben kia + dong tu chuyen bat ky + dich khach/tai khoan khach, khach la nguoi cam/nhan (I pocket from partner/my purse takes in, con cam ve/bo tui tu doi tac, wo chuai hui), danh tu tien + huong ve khach (rest with me, nam gon trong vi con/ghe vao so tiet kiem cua con, an fang zai wo de cun zhe li), zh dong tu+hui/tui/bu+gei/dao wo; rao so huu nguoi thu ba (electrician's purse, trong vi tho dien, dian gong de qian bao) giu ky, dich cuoi cung thang*/
    var toan=String(pre||"")+" "+String(mid||"")+" "+String(post||"");
    var khach=/(?:\b(?:in|into|to|with|for|inside|onto)\s+(?:me|us)\b|\b(?:in|into|to|with|inside|onto)\s+(?:my|our)\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cleaner|bookkeeper|teacher|supplier|assistant|cousin|aunt|uncle|neighbou?r|child|children|kid|kids|baby|student|apprentice|shop|office|house|home|store|cafe|restaurant|warehouse|opinion|view|mind)\b)(?:bank\s+)?[a-z][a-z'-]*\b|\bfor\s+(?:my|our)\s+(?:bank\s+)?(?:account|pocket|wallet|purse|hands?|till|drawer|vault|bag|coffer|keeping|name|share|savings)\b|\b(?:my|our)\s+[a-z][a-z'-]*\s+(?:takes?\s+in|receives?|collects?|holds?|keeps?|gets?|accepts?|swallows?|absorbs?)\b|\b(?:i|we)\b[^.;]{0,48}?\bfrom\s+(?:my\s+|our\s+|the\s+)?(?:partner|friend|colleague|coworker|associate|investor|him|her|them)\b|\b(?:partner|friend|colleague|coworker|associate|investor|he|she|they)\b[^.;]{0,48}?\b(?:to|into|for|with)\s+(?:me|us)\b|\b(?:partner|friend|colleague|coworker|associate|investor|he|she|they)\b[^.;]{0,48}?\b(?:to|into|for|with)\s+(?:my|our)\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cleaner|bookkeeper|teacher|supplier|assistant|cousin|aunt|uncle|neighbou?r)\b)(?:bank\s+)?[a-z][a-z'-]*\b|\b(?:money|cash|funds|amount|sum|payment|it|that)\b[^.;]{0,48}?\b(?:in|into|to|with)\s+(?:me|us)\b|\b(?:money|cash|funds|amount|sum|payment|it|that)\b[^.;]{0,48}?\b(?:in|into|to|with)\s+(?:my|our)\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cleaner|bookkeeper|teacher|supplier|assistant|cousin|aunt|uncle|neighbou?r|child|children|kid|kids|baby|student|apprentice)\b)(?:bank\s+)?[a-z][a-z'-]*\b|\b(?:money|cash|funds|amount|sum|payment|it|that|partner|friend|colleague|coworker|associate|investor|he|she|they)\b[^.;]{0,48}?\bfor\s+(?:my|our)\s+(?:bank\s+)?(?:account|pocket|wallet|purse|hands?|till|drawer|vault|bag|coffer|keeping|name|share|savings)\b|(?:trong|vào|về|tới|đến|cho|quay\s+về|trở\s+về|chảy\s+vào|đổ\s+vào|rót\s+vào|gửi\s+vào|chuyển\s+vào|trả\s+vào|đưa\s+vào|nằm\s+trong|ghé\s+vào|chui\s+vào|lọt\s+vào|rơi\s+vào)\s+(?!(?:quán|tiệm|cửa\s+hàng|nhà|xưởng|văn\s+phòng|kho|mặt\s+bằng)\b)(?:[a-zà-ỹ]+\s+){0,3}?(?:của\s+)?(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b|(?:con|mình|tôi|em)\s+(?:[a-zà-ỹ]+\s+){0,2}?[a-zà-ỹ]+\s+về\b|(?:con|mình|tôi|em)\b[^.;]{0,48}?\btừ\s+(?:đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy)\b|(?:con|mình|tôi|em)\s+(?:bỏ|đút|cho|nhét|cất|giữ)\s+(?:vào\s+)?(?:túi|ví|két|ngăn\s*kéo|tài\s*khoản|sổ)\b|(?:tiền|khoản|phần|số\s*tiền)\b[^.;]{0,48}?(?:trong|vào|về|tới|đến|cho)\s+(?:[a-zà-ỹ]+\s+){0,3}?(?:của\s+)?(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi)\b|(?:回|退|补|返)(?:给|到)(?:我|我们)|(?:合伙人|对方|朋友|同事|他|她)[^，。；]{0,32}?(?:给|到)(?:我|我们)|(?:我|我们)[^，。；]{0,24}?(?:揣回|拿回|收回|退回|补回|[一-鿿]回)|(?:我|我们)[^，。；]{0,24}?(?:进|入|到)(?:口袋|衣兜|钱包|存折|账户|袋子|抽屉)|我的(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工))(?:钱包|存折|口袋|衣兜|账户|账上|手里|手上|袋子|抽屉|保险箱|名下)|(?:钱|款|金额)[^，。；]{0,24}?(?:进|入|到|落|放|存|钻|揣|交|在)[^，。；]{0,8}?(?:我|我们)|从(?:合伙人|对方|朋友|同事)(?:那里|那儿|处)?[^，。；]{0,12}?(?:揣|拿|收|领))/i;
    var ba=/(?:\b(?:money|cash|funds|amount|sum|payment|it|that)\b[^.;]{0,40}?\b(?:in|into|to|with|for)\s+(?:the|a|an|his|her|their)\s+[a-z][a-z'-]*\b|\b(?:in|into|to|with|for)\s+(?:the\s+|a\s+|an\s+)?[a-z][a-z'-]*(?:'s|’s)\s+[a-z][a-z'-]*\b|\b[a-z][a-z'-]*(?:'s|’s)\s+(?:purse|wallet|account|pocket|hands?|bag|drawer|till|vault|coffer|keeping)\b|(?:trong|vào|về|tới|đến|cho)\s+(?:ví|túi|tài\s*khoản|két|sổ|hộp|bóp|ngăn\s*kéo|tay|phía)\s+(?:[a-zà-ỹ]+\s+){0,2}?(?:của\s+)?(?!(?:con|mình|tôi|em)\b)[a-zà-ỹ]|(?:ví|túi|sổ|tài\s*khoản|két)\s+(?:[a-zà-ỹ]+\s+){0,2}?của\s+(?!(?:con|mình|tôi|em)\b)[a-zà-ỹ]|(?:进|入|到|在|落进|放进|存入|打进|汇入|转入)[^，。；]{0,6}?(?<!我)的(?:钱包|存折|口袋|衣兜|账户|手里|手上|袋子|抽屉)|(?:给|到)(?:房东|电工|老师|同事|朋友|合伙人|对方|他|她))/i;
    var viTriKhach=-1,viTriBa=-1,m,gKhach=new RegExp(khach.source,"gi"),gBa=new RegExp(ba.source,"gi");
    while((m=gKhach.exec(toan))!==null){viTriKhach=m.index;if(!m[0])gKhach.lastIndex++;}
    while((m=gBa.exec(toan))!==null){viTriBa=m.index;if(!m[0])gBa.lastIndex++;}
    if(viTriKhach<0&&viTriBa<0)return 0;
    return viTriBa>viTriKhach?-1:1;}
   function dich29b(pre,mid,post){/*hoanVon2035: dich khach chieu nguoc vat chua la - tien vao vat chua cua khach cum danh tu dai bat ky (into my grandmother teapot savings jar, vao hu tiet kiem am tra cua con, yin dao wo de chahu chuxu guan) hoac vat chua cua khach lam chu the + dong tu thu bat ky + tien/tu doi tac (my biscuit tin swallows from partner, hop banh quy cua con nuot tu doi tac, wo de binggan he tun xia hehuoren de qian) thi sua ky; rao so huu: vat chua nguoi thu ba cung cau truc (beekeeper tin swallows, hop cua nguoi nuoi ong nuot, yangfengren de binggan he tun) va dau khoan chi cua khach (thue nha/hoc phi cua con la, my rent is, wo de fangzu shi) giu ky, dich cuoi cung thang*/
    var toan29b=String(pre||"")+" "+String(mid||"")+" "+String(post||"");
    var chiEn29b="rent|salary|wages?|tuition|fees?|bills?|costs?|loan|mortgage|insurance|parking|groceries|income|payroll";
    var khach29b=new RegExp(
      "(?:\\b(?:in|into|onto|inside|to)\\s+(?:my|our)\\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cousin|aunt|uncle|neighbou?r|child|children|kid|kids|shop|office|house|home|store|cafe|restaurant|warehouse|opinion|view|mind|"+chiEn29b+")\\b)(?:[a-z][a-z'-]*\\s+){0,4}[a-z][a-z'-]*\\b"
      +"|\\b(?:my|our)\\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cousin|aunt|uncle|neighbou?r|child|children|kid|kids|"+chiEn29b+")\\b)(?:[a-z][a-z'-]*\\s+){0,3}[a-z][a-z'-]*\\s+(?!(?:is|are|was|were|has|have|had)\\b)[a-z][a-z'-]*\\b[^.;]{0,48}?(?:\\bfrom\\s+(?:my\\s+|our\\s+|the\\s+)?(?:partner|friend|colleague|coworker|associate|investor|him|her|them)\\b|\\b(?:money|cash|funds)\\b|\\d)"
      +"|(?:trong|vào|xuống|về|đến|tới|ở|nằm\\s+trong|đậu\\s+vào|đáp\\s+(?:vào|xuống)|rơi\\s+vào|lọt\\s+vào|chui\\s+vào|ghé\\s+vào|rót\\s+vào|đổ\\s+vào|chảy\\s+vào|nhét\\s+vào|bỏ\\s+vào|đút\\s+vào|cất\\s+vào|giữ\\s+trong|dẫn\\s+(?:tiền\\s+)?vào|đưa\\s+(?:tiền\\s+)?vào|chuyển\\s+(?:tiền\\s+)?vào)\\s+(?!(?:thuê|học\\s*phí|lương|chi\\s*cố\\s*định|chi\\s*phí|tiền\\s*điện|tiền\\s*nước|quán|tiệm|cửa\\s+hàng|xưởng|văn\\s+phòng|kho|mặt\\s+bằng)\\b)(?:[a-zà-ỹ]+\\s+){0,5}?của\\s+(?:con(?!\\s+(?:gái|trai|đường|số)\\b)|mình|tôi|em(?!\\s+(?:gái|trai|họ)\\b))\\b"
      +"|(?:trong|vào|xuống|về|đến|tới|ở|nằm\\s+trong|đậu\\s+vào|đáp\\s+(?:vào|xuống)|rơi\\s+vào|lọt\\s+vào|chui\\s+vào|ghé\\s+vào|rót\\s+vào|đổ\\s+vào|chảy\\s+vào|nhét\\s+vào|bỏ\\s+vào|đút\\s+vào|cất\\s+vào|giữ\\s+trong)\\s+(?!(?:thuê|học\\s*phí|lương|chi\\s*cố\\s*định|chi\\s*phí|quán|tiệm|cửa\\s+hàng|xưởng|văn\\s+phòng|kho|mặt\\s+bằng)\\b)(?:[a-zà-ỹ]+\\s+){0,4}?(?:con(?!\\s+(?:gái|trai|đường|số)\\b)|mình|tôi|em(?!\\s+(?:gái|trai|họ)\\b))\\b"
      +"|(?!(?:tiền\\s+thuê|thuê\\s+nhà|học\\s*phí|lương|chi\\s*cố\\s*định|chi\\s*phí|phí(?:\\s|$)|tiền\\s+điện|tiền\\s+nước)\\b)(?:[a-zà-ỹ]+\\s+){1,5}?của\\s+(?:con(?!\\s+(?:gái|trai|đường|số)\\b)|mình|tôi|em(?!\\s+(?:gái|trai|họ)\\b))\\s+(?!(?:là|thì|có|đã|đang|sẽ)(?:\\s|$))[a-zà-ỹ]+(?:\\s+[a-zà-ỹ]+){0,3}?\\s+(?:\\d|từ\\s+(?:đối\\s*tác|bên\\s*kia)|tiền\\s+(?:của\\s+)?(?:đối\\s*tác|bên\\s*kia))"
      +"|我的(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工|店铺|公司|房子|家|房租|租金|学费|工资|薪水|费用|贷款|保险))[一-鿿]{1,6}?(?:里|中|内|上)"
      +"|(?:落|进|入|到|在|放|存|塞|钻|揣|灌|引|导|送|转|打|汇|倒)[^，。；]{0,6}?我的(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工|房租|租金|学费|工资|费用))[一-鿿]{1,6}"
      +"|(?:落|进|入|到|在|放|存|塞|钻|揣|灌|引|导|送|转|打|汇|倒)[^，。；]{0,4}?我(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工|房租|租金|学费|工资|费用))(?:(?![是的有在每年月季周])[一-鿿]){1,5}"
      +"|我的(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工|店铺|公司|房子|家|房租|租金|学费|工资|薪水|费用|贷款|保险))(?!(?:钱|款)(?:是|有))(?:(?![是的有在每年月季周])[一-鿿]){1,5}?(?:(?![是的有在每年月季周])[一-鿿]){1,4}?(?:(?:合伙人|对方|朋友|同事)的?(?:钱|款)|\\d|每(?:月|季度|年|周)))"
      ,"i");
    var ba29b=new RegExp(
      "(?:\\b(?:in|into|onto|inside|to)\\s+(?:the\\s+|a\\s+|an\\s+)?[a-z][a-z'-]*(?:'s|’s)\\s+(?:[a-z][a-z'-]*\\s+){0,4}[a-z][a-z'-]*\\b"
      +"|\\b(?:the\\s+|a\\s+|an\\s+)?(?!(?:partner|friend|colleague|coworker|associate|investor)(?:'s|’s)\\b)[a-z][a-z'-]*(?:'s|’s)\\s+(?!(?:return|transfers?|payments?|share|payout|dividend|money|cash|funds|fees?|rent|salary)\\b)(?:[a-z][a-z'-]*\\s+){0,3}[a-z][a-z'-]*\\s+(?!(?:is|are|was|were)\\b)[a-z][a-z'-]*\\b[^.;]{0,48}?(?:\\bfrom\\s+(?:my\\s+|the\\s+)?(?:partner|friend|colleague)\\b|\\b(?:money|cash|funds)\\b|\\d)"
      +"|\\b(?:his|her|their)\\s+(?:[a-z][a-z'-]*\\s+){0,3}[a-z][a-z'-]*\\s+(?!(?:is|are|was|were)\\b)[a-z][a-z'-]*\\b[^.;]{0,48}?(?:\\bfrom\\s+(?:my\\s+|the\\s+)?(?:partner|friend|colleague)\\b|\\b(?:money|cash|funds)\\b|\\d)"
      +"|(?:trong|vào|xuống|về|đến|tới|ở|nằm\\s+trong|đậu\\s+vào|đáp\\s+(?:vào|xuống)|rơi\\s+vào|lọt\\s+vào|chui\\s+vào|ghé\\s+vào|rót\\s+vào|đổ\\s+vào|chảy\\s+vào|nhét\\s+vào|bỏ\\s+vào|đút\\s+vào|cất\\s+vào|giữ\\s+trong|dẫn\\s+(?:tiền\\s+)?vào|đưa\\s+(?:tiền\\s+)?vào|chuyển\\s+(?:tiền\\s+)?vào)\\s+(?:[a-zà-ỹ]+\\s+){0,5}?của\\s+(?!(?:con(?!\\s+(?:gái|trai)\\b)|mình|tôi|em(?!\\s+(?:gái|trai|họ)\\b))\\b)[a-zà-ỹ]"
      +"|(?!(?:tiền|khoản|phần)\b)(?:[a-zà-ỹ]+\s+){1,5}?của\s+(?!(?:con(?!\s+(?:gái|trai)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b)|đối\s*tác|bên\s*kia|bạn(?:\s*thân)?)\b)(?:[a-zà-ỹ]+\s+){0,3}?(?!(?:là|thì|nằm|ở)\b)[a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,3}?\s+(?:\d|từ\s+(?:đối\s*tác|bên\s*kia))"
      +"|(?:落|进|入|到|在|放|存|塞|钻|灌|引|导|送|转|打|汇|倒)[^，。；]{0,6}?(?<!我)的[一-鿿]{1,6}?(?:里|中|内)"
      +"|(?:(?![我是的有在每年月季周])[一-鿿]){1,5}?的(?!(?:钱|款)(?:是|有))(?:(?![我是的有在每年月季周])[一-鿿]){1,5}?(?:(?![我是的有在每年月季周])[一-鿿]){1,4}?(?:(?:合伙人|对方|朋友|同事)的?(?:钱|款)|\d|每(?:月|季度|年|周))"
      +"|我的(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工)的?[一-鿿]{0,5}?(?:里|中|内|账户|钱包))"
      ,"i");
    var vtK29b=-1,vtB29b=-1,m29b,gK29b=new RegExp(khach29b.source,"gi"),gB29b=new RegExp(ba29b.source,"gi");
    while((m29b=gK29b.exec(toan29b))!==null){vtK29b=m29b.index;if(!m29b[0])gK29b.lastIndex++;}
    while((m29b=gB29b.exec(toan29b))!==null){vtB29b=m29b.index;if(!m29b[0])gB29b.lastIndex++;}
    if(vtK29b<0&&vtB29b<0)return 0;
    return vtB29b>vtK29b?-1:1;}
   function dich31(pre,mid,post){/*hoanVon2240 fix36: rao so huu nguoi thu ba vi cua nguoi+vai tro/dia diem (nguoi giu thap chuong) giu ky hai chieu, dich cuoi ve khach van thang; con lai dich30*/
    var toan36=String(pre||"")+" "+String(mid||"")+" "+String(post||"");
    if(/của\s+người\s+(?:giữ|trông|phụ\s*trách|quản\s*lý|coi|gác)(?=\s|$)/i.test(toan36)&&
       !/(?:cuối\s*cùng|rốt\s*cuộc|sau\s*cùng|finally|in the end|最终|最后)[^.;。；]{0,60}?(?:của\s+(?:con|mình|tôi|em)\b|\bmy\b|我的)/i.test(toan36))return -1;
    if(/(?:cuối\s*cùng|rốt\s*cuộc|sau\s*cùng|finally|in the end|最终|最后)[^.;。；]{0,60}?(?:của\s+(?:con|mình|tôi|em)\b|\bmy\b|我的)/i.test(toan36))return 1;
    return dich30(pre,mid,post);}
   function dich30(pre,mid,post){/*hoanVon2042: vi vat chua cua khach lam chu the nhu en/zh (khay thu/gio may/hop go cua con-minh-toi-em + dong tu thu bat ky + tien cua/tu doi tac) sua ky; vat chua nguoi khac lam chu the (cua chi ho/con gai/em gai/nguoi giu khoa) giu ky, dich cuoi cung thang ke ca dich huong vao vat chua, rao chi thue nha/hoc phi cua con khong phai vat chua, thue 13tr giu nguyen*/
    var toan30=String(pre||"")+" "+String(mid||"")+" "+String(post||"");
    var khach30=/(?:[a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,3}?)\s+của\s+(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\s+(?:[a-zà-ỹ]+\s+){0,3}?(?:tiền|khoản)\s+(?:của\s+|từ\s+)?(?:đối\s*tác|bên\s*kia)\b|(?:trong|vào|xuống|về|đến|tới|ở|nằm\s+trong|đậu\s+vào|đáp\s+(?:vào|xuống)|rơi\s+vào|lọt\s+vào|chui\s+vào|rót\s+vào|đổ\s+vào|chảy\s+vào|nhét\s+vào|bỏ\s+vào|đút\s+vào|cất\s+vào|giữ\s+trong)\s+(?:[a-zà-ỹ]+\s+){0,5}?của\s+(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b/gi;
    var ba30=/(?:[a-zà-ỹ]+(?:\s+[a-zà-ỹ]+){0,3}?)\s+của\s+(?!(?:con(?!\s+(?:gái|trai)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b)(?:[a-zà-ỹ]+\s+){1,5}?(?:tiền|khoản)\s+(?:của\s+|từ\s+)?(?:đối\s*tác|bên\s*kia)\b|(?:trong|vào|xuống|về|đến|tới|ở|nằm\s+trong|đậu\s+vào|đáp\s+(?:vào|xuống)|rơi\s+vào|lọt\s+vào|chui\s+vào|rót\s+vào|đổ\s+vào|chảy\s+vào|nhét\s+vào|bỏ\s+vào|đút\s+vào|cất\s+vào|giữ\s+trong)\s+(?:[a-zà-ỹ]+\s+){0,5}?của\s+(?!(?:con(?!\s+(?:gái|trai)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b)[a-zà-ỹ]/gi;
    var khachEn30=/\bmy\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|cousin|child|children|shop|office|house|home|store|cafe|restaurant|warehouse|fee|fees|cost|costs|rent|tuition|bill|charge|expense|expenses|premium|payment)\b)(?:[a-z][a-z'-]*\s+){0,3}?[a-z][a-z'-]*\s+[a-z][a-z'-]*\b[^.;]{0,48}?\bfrom\s+(?:my\s+|our\s+|the\s+)?(?:partner|friend|colleague|associate|investor)\b|\b(?:in|into|onto|inside)\s+(?:my|our)\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|cousin|child|children|shop|office|house|home|store|cafe|restaurant|warehouse)\b)(?:[a-z][a-z'-]*\s+){0,2}[a-z][a-z'-]*\b|我的(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工|店铺|公司|房子|家|房租))[一-鿿]{1,4}?[一-鿿]{1,3}?(?:合伙人|对方|朋友|同事)的钱/gi;
    var baEn30=/\bmy\s+(?:[a-z][a-z'-]*\s+){0,4}?(?:fee|fees|cost|costs|rent|tuition|bill|charge|expense|expenses|premium|payment)\b[^.;]{0,24}?\bis\b|我的[一-鿿]{0,6}?(?:费|房租|学费)是/gi;
    var rao30=/thuê|học\s*phí|chi\s*cố\s*định|chi\s*phí|lương|phí\s*hoàn|tiền\s*điện|tiền\s*nước/i;
    var vtK30=-1,vtB30=-1,m30;
    while((m30=khach30.exec(toan30))!==null){if(!rao30.test(m30[0]))vtK30=m30.index;if(!m30[0])khach30.lastIndex++;}
    while((m30=ba30.exec(toan30))!==null){if(!rao30.test(m30[0]))vtB30=m30.index;if(!m30[0])ba30.lastIndex++;}
    while((m30=khachEn30.exec(toan30))!==null){vtK30=Math.max(vtK30,m30.index);if(!m30[0])khachEn30.lastIndex++;}
    while((m30=baEn30.exec(toan30))!==null){vtB30=Math.max(vtB30,m30.index);if(!m30[0])baEn30.lastIndex++;}
    if(vtK30<0&&vtB30<0)return 0;
    return vtB30>vtK30?-1:1;}
   function dich29(pre,mid,post){/*hoanVon2005: dich khach cau truc - khach chu the + dong tu gom/nhan bat ky + tu doi tac (scoop/gather/rake in from partner, gom/vo/ho ve tu doi tac, wo cong hehuoren nali shou long/long hui/long lai bat ky dong tu), vat chua bat ky cua khach (trong hop thiec/tui deo vai/ro tre cua con, in my biscuit tin/wicker basket/coat lining, wo de zhu lan/tie he li) sua ky; dich nguoi khac cung vat chua (cua nguoi giao sua/con gai, milkman's basket, song nai gong de zhu lan, wo nu'er de...) va rao chi (thue nha/hoc phi cua con khong gioi tu huong) giu ky, dich cuoi cung thang*/
    var toan29=String(pre||"")+" "+String(mid||"")+" "+String(post||"");
    var khach29=/(?:\b(?:i|we)\b[^.;]{0,48}?\bfrom\s+(?:my\s+|our\s+|the\s+)?(?:partner|friend|colleague|coworker|associate|investor|him|her|them)\b|\b(?:in|into|onto|inside|to)\s+(?:my|our)\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cousin|aunt|uncle|neighbou?r|child|children|kid|kids|shop|office|house|home|store|cafe|restaurant|warehouse|opinion|view|mind)\b)(?:[a-z][a-z'-]*\s+){0,2}[a-z][a-z'-]*\b|\b(?:in|into|onto|inside)\s+(?:the\s+)?(?:[a-z][a-z'-]*\s+){0,2}[a-z][a-z'-]*\s+of\s+(?:mine|ours)\b|\b(?:my|our)\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cousin|aunt|uncle|neighbou?r|child|children|kid|kids|shop|office|house|home|store|cafe|restaurant|warehouse)\b)(?:[a-z][a-z'-]*\s+){0,2}[a-z][a-z'-]*\s+[a-z][a-z'-]*\b[^.;]{0,48}?\bfrom\s+(?:my\s+|our\s+|the\s+)?(?:partner|friend|colleague|coworker|associate|investor)\b|\b(?:my|our)\s+(?!(?:partner|friend|daughter|son|wife|husband|sister|brother|mother|father|colleague|landlord|employee|staff|cousin|aunt|uncle|neighbou?r|child|children|kid|kids|shop|office|house|home|store|cafe|restaurant|warehouse)\b)(?:[a-z][a-z'-]*\s+){0,2}[a-z][a-z'-]*\s+[a-z][a-z'-]*\b[^.;]{0,32}?\b(?:partner|friend|colleague|coworker|associate|investor)(?:'s|’s)\s+(?:money|cash|funds)\b|(?:con|mình|tôi|em)\b[^.;]{0,48}?\btừ\s+(?:đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy)\b|(?:trong|vào|xuống|về|đến|tới|ở|nằm\s+trong|đậu\s+vào|đáp\s+xuống|rơi\s+vào|lọt\s+vào|chui\s+vào|ghé\s+vào|rót\s+vào|đổ\s+vào|chảy\s+vào|nhét\s+vào|bỏ\s+vào|đút\s+vào|cất\s+vào|giữ\s+trong)\s+(?!(?:thuê|học\s*phí|lương|chi\s*cố\s*định|chi\s*phí|tiền\s*điện|tiền\s*nước|quán|tiệm|cửa\s+hàng|xưởng|văn\s+phòng|kho|mặt\s+bằng)\b)(?:[a-zà-ỹ]+\s+){0,5}?của\s+(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b|(?:我|我们)\s*从\s*(?:合伙人|对方|朋友|同事|他|她)(?:那里|那儿|处)?\s*[一-鿿]{1,4}?(?=(?:每|是|，|。|；|\d|$))|(?:我|我们)\s*把\s*(?:合伙人|对方)的钱\s*[一-鿿]{1,4}?(?=(?:每|是|，|。|；|\d|$))|我的(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工|店铺|公司|房子|家))[一-鿿]{1,4}?(?:里|中|内|上)|我的(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工|店铺|公司|房子|家))[一-鿿]{1,4}?[一-鿿]{1,3}?(?:合伙人|对方|朋友|同事)的钱|(?:落|进|入|到|在|放|存|塞|钻|揣)[^，。；]{0,4}?我的(?!(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工))[一-鿿]{1,4})/i;
    var ba29=/(?:\b(?:the\s+|a\s+|an\s+)?[a-z][a-z'-]*(?:'s|’s)\s+(?:[a-z][a-z'-]*\s+){0,2}[a-z][a-z'-]*\s+[a-z][a-z'-]*\b[^.;]{0,48}?\bfrom\s+(?:my\s+|our\s+|the\s+)?(?:partner|friend|colleague|coworker|associate|investor)\b|\b(?:in|into|onto|inside|to)\s+(?:the\s+|a\s+|an\s+)?[a-z][a-z'-]*(?:'s|’s)\s+(?:[a-z][a-z'-]*\s+){0,2}[a-z][a-z'-]*\b|\b(?:in|into|onto|inside|to)\s+(?:his|her|their)\s+(?:[a-z][a-z'-]*\s+){0,2}[a-z][a-z'-]*\b|(?:trong|vào|xuống|về|đến|tới|ở|nằm\s+trong|đậu\s+vào|đáp\s+xuống|rơi\s+vào|lọt\s+vào|chui\s+vào|ghé\s+vào|rót\s+vào|đổ\s+vào|chảy\s+vào|nhét\s+vào|bỏ\s+vào|đút\s+vào|cất\s+vào|giữ\s+trong)\s+(?:[a-zà-ỹ]+\s+){0,5}?của\s+(?!(?:con(?!\s+(?:gái|trai)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b))\b)[a-zà-ỹ]|(?:落|进|入|到|在|放|存|塞|钻)[^，。；]{0,6}?(?<!我)的[一-鿿]{1,4}?(?:里|中|内)|我的(?:女儿|儿子|朋友|合伙人|妹妹|姐姐|哥哥|弟弟|妈妈|爸爸|妻子|丈夫|同事|房东|老师|员工)的?[一-鿿]{0,4}?(?:里|中|内|账户|钱包)|(?<!我)的[一-鿿]{1,4}?[一-鿿]{1,3}?(?:合伙人|对方|朋友|同事)的钱)/i;
    var vtK29=-1,vtB29=-1,m29,gK29=new RegExp(khach29.source,"gi"),gB29=new RegExp(ba29.source,"gi");
    while((m29=gK29.exec(toan29))!==null){vtK29=m29.index;if(!m29[0])gK29.lastIndex++;}
    while((m29=gB29.exec(toan29))!==null){vtB29=m29.index;if(!m29[0])gB29.lastIndex++;}
    if(vtK29<0&&vtB29<0)return 0;
    return vtB29>vtK29?-1:1;}
   function huongVe1848(pre,mid,post){/*hoanVon1848: MAC DINH GIU ky khoan chi, chi sua khi dau huong ve gan dung candidate; refund/reimbursement/tui kuan cua khoan chi (salary reimbursement/refund of rent/xuefei tui kuan) giu nguyen, partner's refund/reimbursement/buy-back, tien tra cua doi tac, hehuoren de tui kuan/zi jin hui long sua dung*/
    var ctx=pre+mid;
    var sau1912=String(post||"").replace(/^\s+/,""),toan1912=ctx+" "+sau1912;
    var khach1912=/(?:\bback\s+(?:to|into|with)\s+(?:me|us|(?:my|our)\s+(?:bank\s+)?(?:account|hands?|wallet|share|name))\b|\breturn(?:s|ed|ing)?\b[^.;]{0,32}?\b(?:to|into)\s+(?:me|us|(?:my|our)\s+(?:bank\s+)?(?:account|hands?|wallet|share|name))\b|\b(?:inbound|incoming)\b[^.;]{0,40}?\b(?:repayment|repayments|transfer|transfers|payment|payments|money|cash|funds|remittance|refund|flow|flows|from)\b|\b(?:repayment|repayments|transfer|transfers|payment|payments|money|cash|funds|remittance)\s+(?:is\s+|are\s+)?(?:inbound|incoming)\b|\b(?:to|into)\s+(?:me|us)\b|\b(?:to|into)\s+(?:my|our)\s+(?:bank\s+)?(?:account|hands?|wallet|share|name)\b|(?:về|lại)\s+(?:cho\s+)?(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b)|tay\s+(?:con|mình|tôi)|tài\s*khoản\s+(?:của\s+)?(?:con|mình|tôi|em))\b|(?:đối\s*tác|bên\s*kia|bạn(?:\s*thân)?|anh\s*ấy|chị\s*ấy)[^.;]{0,48}?\bcho\s+(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi)\b|(?:đến|tới)\s+tay\s+(?:con|mình|tôi)\b|về\s+tài\s*khoản\s+(?:của\s+)?(?:con|mình|tôi|em)\b|(?:退还|返还|偿还|归还|退回|返款|偿付|支付|还|付|打|转|汇)\s*(?:给我|给我们)(?=[的账手每钱款，。\s0-9]|$)|(?:退还|返还|偿还|归还|退回|返款|偿付|支付|还|付|打|转|汇)\s*(?:到我(?:的)?(?:手里|账户|账上)|到我们(?:的)?(?:手里|账户|账上)|回我(?:的)?(?:账户|手里|账上)|回我们(?:的)?(?:账户|手里|账上))|(?:给我|给我们)(?=[的账手每钱款，。\s0-9]|$))/i; /*hoanVon1912: hau to huong ve thang bat ke dong tu truoc - bat ky dong tu + back/return/inbound/incoming + to/into me/us/my account (trickles/funnels/credits back to me/my account, inbound repayments from partner), ve/lai + cho con/minh/toi/tay con/tai khoan cua con, zh trang tu chen giua chu the va dong tu hoan (luxu/zhubu/manman + tuihuan/fanhuan/changfu + gei wo/dao wo shouli) van huong ve*/
    var ba1912=/(?:\b(?:to|into)\s+(?!(?:me|us)\b|(?:my|our)\s+(?:bank\s+)?(?:account|hands?|wallet|share|name)\b|(?:open|pay|cover|help|keep|run|start|buy|hire|rent|meet|fund|support|build|expand|operate|maintain|be|have|do|make|get|take|see|go|come|work|live|stay|remain|continue|begin|finish|date|day)\b)(?:the\s+|a\s+|an\s+|his\s+|her\s+|their\s+|my\s+|our\s+|this\s+|that\s+)?[a-z][a-z'’-]*|(?:cho|tới|đến)\s+(?!(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b)|việc|thuê|quán|tiệm|cửa\s*hàng|kinh\s*doanh|mở|năm|tháng|quý|tuần|khi|lúc|đây|đó|tay\s+(?:con|mình|tôi)|tài\s*khoản\s+(?:của\s+)?(?:con|mình|tôi|em))\b)(?:anh|chị|ông|bà|cô|chú|bác|thầy\s+)?[a-zà-ỹ]|给(?!(?:我|我们)(?=[的账手每钱款，。\s0-9]|$)|的|了)[一-鿿]|到(?!(?:我|我们)(?:的)?(?:手里|账户|账上)|期|手|账)[一-鿿]{1,6}(?:手里|账户|账上))/i; /*hoanVon1912: nguoi nhan thu ba (to/into landlord/staff/my daughter, cho/toi/den chu nha/nhan vien/con gai, gei fangdong/yuangong/wo nu'er) quyet dinh chieu tien bat ke thu tu cau, thang dau huong ve; cho viec/cho thue/to open la muc dich khong phai nguoi nhan*/
    var sauKhach1912=/^(?:(?:to|into|for)\s+(?:me|us|(?:my|our)\s+(?:bank\s+)?(?:account|hands?|wallet|share|name))\b|cho\s+(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b)|tay\s+(?:con|mình|tôi)|tài\s*khoản\s+(?:của\s+)?(?:con|mình|tôi|em))\b|(?:给|付给|打给|转给|汇给|还给)(?:我|我们)(?=[的账手每钱款，。\s0-9]|$)|(?:到|回)(?:我|我们)(?:的)?(?:手里|账户|账上))/i; /*hoanVon1912: nguoi nhan khach sau so tien/ky (to me/my account, cho con, gei wo) thi sua ky bat ke dong tu la*/
    var sauBa1912=/^(?:(?:to|into|for)\s+(?!(?:me|us)\b|(?:my|our)\s+(?:bank\s+)?(?:account|hands?|wallet|share|name)\b|(?:open|pay|cover|help|keep|run|start|buy|hire|rent|meet|fund|support|build|expand|operate|maintain|be|have|do|make|get|take|see|go|come|work|live|stay|remain|continue|begin|finish)\b)(?:the\s+|a\s+|an\s+|his\s+|her\s+|their\s+|my\s+|our\s+|this\s+|that\s+)?[a-z][a-z'’-]*|(?:cho|tới|đến)\s+(?!(?:con(?!\s+(?:gái|trai|đường|số)\b)|mình|tôi|em(?!\s+(?:gái|trai|họ)\b)|việc|thuê|quán|tiệm|cửa\s*hàng|kinh\s*doanh|mở|năm|tháng|quý|tuần|khi|lúc|đây|đó|tay\s+(?:con|mình|tôi)|tài\s*khoản\s+(?:của\s+)?(?:con|mình|tôi|em))\b)(?:anh|chị|ông|bà|cô|chú|bác|thầy\s+)?[a-zà-ỹ]|(?:给|付给|打给|转给|汇给|还给)(?!(?:我|我们)(?=[的账手每钱款，。\s0-9]|$)|的|了)[一-鿿]|到(?!(?:我|我们)(?:的)?(?:手里|账户|账上)|期|手|账)[一-鿿]{1,6}(?:手里|账户|账上))/i; /*hoanVon1912: nguoi nhan thu ba sau so tien/ky (sends 3m per month to the landlord/staff, gui 3tr moi thang cho chu nha/nhan vien, mei yue da 300 wan gei fangdong) giu nguyen ky thang dau huong ve*/
    if(sauBa1912.test(sau1912))return false;
    if(sauKhach1912.test(sau1912))return true;
    var dich2138=dich31(pre,mid,post);if(dich2138<0)return false;if(dich2138>0)return true; /*hoanVon2240: xet truoc dich30*/
    var dich2042=dich30(pre,mid,post);if(dich2042<0)return false;if(dich2042>0)return true; /*hoanVon2042: vi vat chua cua khach lam chu the xet truoc dich29b/dich29*/
    var dich2035=dich29b(pre,mid,post);if(dich2035<0)return false;if(dich2035>0)return true; /*hoanVon2035: dich khach chieu nguoc vat chua la xet truoc dich29*/
    var dich2005=dich29(pre,mid,post);if(dich2005<0)return false;if(dich2005>0)return true; /*hoanVon2005: dich khach/nguoi khac cau truc xet truoc dich28/dongTien28c (rao so huu cu bat nham vat chua cua con)*/
    var dich1912=dich28(pre,mid,post);if(dich1912<0)return false;if(dich1912>0)return true;
    var dong1912=dongTien28c(pre,mid,post);if(dong1912<0)return false;if(dong1912>0)return true; /*hoanVon1930fix28c: dong tien khach/nguoi thu ba quyet dinh sua/gia ky*/ /*hoanVon1930fix28: dich tien khach/nguoi khac quyet dinh sua/gia ky, dich cuoi cung thang*/
    var viTriBa1912=-1,viTriKhach1912=-1,m1912,gBa1912=new RegExp(ba1912.source,"gi"),gKhach1912=new RegExp(khach1912.source,"gi");
    while((m1912=gBa1912.exec(toan1912))!==null)viTriBa1912=m1912.index;
    while((m1912=gKhach1912.exec(toan1912))!==null)viTriKhach1912=m1912.index;
    if(viTriBa1912>=0&&viTriBa1912>viTriKhach1912)return false; /*hoanVon1912: nguoi nhan thu ba dung sau dau huong ve khach thi tien di nguoi thu ba, giu ky*/
    if(viTriKhach1912>=0)return true;
    if(/\b(?:refund|reimbursement|rebate)\s+(?:of|for)\s+(?!(?:the\s+)?(?:capital|money|funds|investment|contribution|partner)\b)/.test(ctx))return false;
    var mm=ctx.match(/(?:^|\s)([a-z][a-z'’-]*(?:\s+[a-z][a-z'’-]*)*?)\s+(?:refund|reimbursement|rebate)\b/);
    if(mm&&!/^(?:the|a|an|my|monthly|quarterly|annual|regular|partner|partner's|partner’s|his|her|their)$/.test(mm[1].trim())&&!/(?:partner|friend|colleague)(?:'s|’s)$/.test(mm[1].trim()))return false;
    var mz=ctx.match(/([一-鿿]{2,6})(?:退款|退还)/);
    if(mz&&!/的$/.test(mz[1])&&!/^(?:每月|每季度|分期|合伙人|对方|朋友|同事)$/.test(mz[1].slice(-3))&&!/^(?:每月|每季度|分期)$/.test(mz[1])&&!/(?:分批|陆续|逐笔|慢慢|渐渐|逐步|分期)$/.test(mz[1])&&!/(?:退还|退款)(?:给|到)(?:我|我们)/.test(ctx.slice(mz.index)))return false; /*hoanVon1930: trang tu chen giua chu the va dong tu hoan (fen pi/lu xu/zhu bi/man man + tui huan gei wo) la huong ve khach, khong phai dau khoan chi; xue fei tui kuan tran van rao giu*/
    if(/hoàn\s+(?:tiền\s+)?(?!vốn|lại|cho|về|từ|của|tiền\s+(?:cho|lại|về|từ|của)\b)[a-zà-ỹ]/.test(ctx)&&!/hoàn\s*(?:vốn|lại|cho|về|từ|của)/.test(ctx)&&!/bồi\s*hoàn/.test(ctx))return false;
    if(huong1848.test(ctx)||huongCuoi1848.test(pre.replace(/\s+$/,"")))return true;
    var p=String(post||"").replace(/^\s*,\s*(?=(?:đó\s*là|là|chính\s*là|is|are)\s)/,"").replace(/^\s+/,"");
    if(/^(?:là|chính\s*là|đó\s*là|is|are|was|were|是|为|:|：|—|–|-)/.test(p))return huong1848.test(p.slice(0,72))||huongCuoi1848.test(p.slice(0,72).replace(/\s+$/,""));
    if(/^(?:coming\s+back|money\s+back|refund|reimbursement|buy-?back|hoàn|trả\s*lại|chuyển\s*về|返还|回款|退款)/.test(p))return true;
    return false;}
   var veHua=huongVe1848(low,'','')||huong1848.test(low)|| /*hoanVon1912: hau to huong ve/inbound/nguoi nhan khach vao duong sua ky ke ca khong nguon doi tac, nguoi nhan thu ba chan o cong candidate*/(prevPart1848&&amtSaiKy21&&huongVe1848(String(prevPart1848).toLowerCase(),'',''))||huaRo||khoanBenKia21||(amtThang&&!!danhTuM1709)||(amtThang&&chuTheKhac&&/(trả|chia|pay|share|还|分)/.test(low)); /*hoanVon1830: rao lop nghia o khoan truoc khong chan duong ben kia tra khoan hoan von sau trong cung menh de tron (tien gui xe phai tra ben kia tra 3 trieu moi thang sua quy, tien gui xe giu nguyen o rao dau khoan candidate)*/  /*hoanVon1724: khoan tien tu ben kia gan so tien hua + ky sai la hoan von bat ke danh tu (khoan hoan/hoan lai/chuyen ve/tra ve/repayment/remittance/coming back/hui kuan/tui hui/zhuan hui lai); dau khoan thue/luong giu nguyen o rao candidate duoi*/
   if(!veHua&&prevPart1848&&/hoàn vốn|hoàn đủ vốn|payback|pay back|回本|收回本金/.test(low)&&/(hứa|cam kết|promis|承诺|保证|答应)/.test(String(prevPart1848).toLowerCase()))veHua=true; /*vaiTroDuKien1947: menh de hoan von sau roi/then/ranhou giu ngu canh khoan hua truoc, khong keo theo khoan bao gia*/
   if(chiaChiPhi&&!/(lợi nhuận|profit|分红)/.test(low))veHua=false;
   if(!veHua)return seg;
   /*hoanVon1518 vong3: chon match gan dong tu hua ro nhat, khong thay theo thu tu mau*/
   var explicitIdx=low.search(/(hứa|cam kết|promis|guarantee|pledge|commitment|commits|vows|assures|承诺|保证|答应|担保|合伙人|chia đều lợi nhuận|shares?\b[^.;]{0,24}equally|分红)/);
   var neo21=danhTuM1709?danhTuM1709.index:(benKia21?benKia21.index:-1);
   if(neo21>=0&&(explicitIdx<0||neo21<explicitIdx))explicitIdx=neo21; /*hoanVon1724: neo chon match vao ben kia/danh tu khoan, giua neo va so co thue/luong/hoc phi thi loai candidate nhu ho tro thue*/
   var verbIdx=explicitIdx>=0?explicitIdx:low.search(/(trả|chia|pay|share|还|分)/);
   var pats=[]; /*hoanVon1724: thay cum ky sai bat ky (thang/quy/nam/tuan) gan so tien hua bang ky hua dung, ca chieu nguoc; tien thue giu nguyen o rao dau khoan duoi*/
   var nao21={month:"Tháng nào",quarter:"Quý nào",year:"Năm nào",week:"Tuần nào"};
   saiKy21.forEach(function(k){var p=KY21[k];
    if(nao21[k])pats.push({re:new RegExp("("+nao21[k].toLowerCase()+")([^.;]{0,60}?"+amtRe+"\\s*triệu)","gi"),
     guard:function(m){return /\d+\s*(?:triệu|million|万)|báo\s*giá|bảng\s*(?:báo\s*)?giá|quotation|报价/.test(m[2].toLowerCase().replace(/\d+(?:[.,]\d+)?\s*(?:triệu|million|万)\s*$/,""));}, /*vaiTroDuKien1947: ky khong nhay qua so tien/dau bao gia khac*/
     build:function(m){return (hp.period==="once"?"Một lần":nao21[hp.period])+m[2];}});
    pats.push({re:new RegExp("("+amtRe+"\\s*triệu[^.;]{0,16}?)(?:"+p.vi+")","gi"),
     build:function(m){return m[1]+kyVi;}});
    pats.push({re:new RegExp("(?:"+p.vi+")([^.;]{0,80}?"+amtRe+"\\s*triệu)","gi"),
     guard:function(m){return rao1830.test(m[1].toLowerCase())||/\d+\s*(?:triệu|million|万)/.test(m[1].replace(/\d+(?:[.,]\d+)?\s*(?:triệu|million|万)\s*$/,""));}, /*hoanVon1830: rao lop nghia giua ky va so tien*/ /*vaiTroDuKien1947: ky dung truoc khong nhay qua so tien khac (bao gia 13tr roi hua 3tr)*/
     build:function(m){return (/^[A-ZÀ-Ỹ]/.test(m[0])?kyVi.charAt(0).toUpperCase()+kyVi.slice(1):kyVi)+m[1];}});
    pats.push({re:new RegExp("("+amtRe+"\\s*million[^.;]{0,16}?)(?:"+p.en+")","gi"),
     build:function(m){return m[1]+kyEn;}});
    pats.push({re:new RegExp("(?:"+p.en+")([^.;]{0,80}?"+amtRe+"\\s*million)","gi"),
     guard:function(m){return /(rent|salary|tuition|expenses|bills|insurance|loan|quotation|quoted\s+price|price\s+quote)/.test(m[1].toLowerCase())||/\d+\s*(?:triệu|million|万)/.test(m[1].replace(/\d+(?:[.,]\d+)?\s*(?:triệu|million|万)\s*$/,""));}, /*vaiTroDuKien1947*/
     build:function(m){return (/^[A-Z]/.test(m[0])?kyEn.charAt(0).toUpperCase()+kyEn.slice(1):kyEn)+m[1];}});
    pats.push({re:new RegExp("(?:"+p.zh+")\\s*(都)?\\s*([还分打付转汇]|支付)?\\s*("+amtZh+"\\s*万)","g") /*hoanVon1912: zh dong tu chuyen tien chen giua ky va so tien, nguoi nhan sau so tien quyet dinh sua/gia ky*/,
     build:function(m){return kyZh+(m[1]||'')+(m[2]||'')+m[3];}});
     pats.push({re:new RegExp("("+amtZh+"\\s*万)\\s*(?:"+p.zh+")","g"),
     build:function(m){return m[1]+kyZh;}});
    pats.push({re:new RegExp("(?:"+p.zh+")\\s*([^，。；]{0,14}?)(\\s*"+amtZh+"\\s*万)","g") /*hoanVon1930fix28: zh ky + cum giua bat ky + so tien (mei yue shoudao hehuoren 300 wan, mei yue da jin wo zhanghu 300 wan), rao giua ky va so tien chan, dich tien quyet dinh o cong candidate*/,
     guard:function(m){return rao1830.test(m[1].toLowerCase())||/\d+\s*(?:triệu|million|万)/.test(m[1].replace(/\d+(?:[.,]\d+)?\s*(?:triệu|million|万)\s*$/,""));}, /*vaiTroDuKien1947*/
     build:function(m){return kyZh+m[1]+m[2];}});
   });
   var cands=[];
   pats.forEach(function(pat){var m;while((m=pat.re.exec(seg))!==null){
    if(pat.guard&&pat.guard(m))continue;
    var truoc21=low.slice(0,m.index+Math.max(0,m[0].search(new RegExp(amtRe+"|"+amtZh))));
    var dauTien21=truoc21.match(/(?:tiền|khoản|phần)\s+([^.;]{2,40}?)\s*(?:là)?\s*$/);
    if(dauTien21&&dich31(truoc21,'','')!==1&&dich30(truoc21,'','')!==1&&dich29b(truoc21,'','')!==1&&dich29(truoc21,'','')!==1&&dich28(truoc21,'','')!==1&&dongTien28c(truoc21,'','')!==1&&!/(hoàn|chuyển\s*về|trả\s*về|thu\s*hồi|(?:về|lại|bù)\s+cho\s+(?:con|mình|tôi)|về\s+tay\s+(?:con|mình|tôi)|về\s+tài\s*khoản|về\s+(?:cho\s+)?(?:con|mình|tôi)|lại\s+cho\s+(?:con|mình|tôi)|về\s+tay\s+(?:con|mình|tôi)|về\s+tài\s*khoản|trả(?!\s*góp|\s*lời)|chia|đối\s*tác|bên\s*kia)/.test(dauTien21[1]))continue; /*hoanVon1724: dau khoan chi tien+danh tu khong chuyen tien/ben kia (tien gui xe/cho/thuoc) giu nguyen du ben kia tra/chia khoan chi do*/
    var raoM1812=truoc21.match(raoReset1830);if(raoM1812&&!(benKia21&&benKia21.index>raoM1812.index&&/\d+\s*(?:triệu|million|万)[^.;]{0,24}?(?:mỗi|per|every|each|每)/.test(truoc21.slice(raoM1812.index,benKia21.index))&&!rao1830.test(truoc21.slice(benKia21.index)) /*hoanVon1830: khong rao lop nghia nao sau ben kia thi rao thuoc khoan truoc*/))continue; /*hoanVon1812: rao chi giu khi rao la dau khoan cua chinh so tien do (thue/luong/hoc phi/tra gop vay/chi phi ke ca cua doi tac/cung so tien hua, tien thue 13tr/thang nguyen); ben kia dung sau rao va khong rao nao sau ben kia thi rao thuoc khoan truoc (rent 13 cung menh de buy-back from partner 3 van sua dung khoan hoan von)*/ 
    var amtPos=m.index+Math.max(0,m[0].search(new RegExp(amtRe+"|"+amtZh)));
    var pre1848=low.slice(0,amtPos),prev1848=null,pm1848,preRe1848=/\d+(?:[.,]\d+)?\s*(?:triệu|million|万)/g;while((pm1848=preRe1848.exec(pre1848))!==null)prev1848=pm1848;var win1848=prev1848?pre1848.slice(prev1848.index+prev1848[0].length):pre1848;if(!huongVe1848(win1848,low.slice(m.index,m.index+m[0].length),low.slice(m.index+m[0].length).replace(/^\s*,\s*(?=(?:đó\s*là|là|chính\s*là|is|are)\s)/,'').split(/[,;.，。；]/)[0].slice(0,72))&&!(prevPart1848&&huongVe1848(String(prevPart1848).toLowerCase(),'','')&&win1848.replace(/mỗi\s*(?:tháng|quý|năm|tuần)|per\s*(?:month|quarter|year|week)|every\s*(?:month|quarter|year|week)|每月|每季度|每年|每周|\s/g,'').length<=4))continue; /*hoanVon1848: huong ve menh de truoc phay (money flows back from partner, 3 million per month / khoan doi tac gui tra dan, 3 trieu moi thang / hehuoren fenqi fanhuan de qian, mei yue 300 wan) chi ap cho so tien tran sau phay, dau khoan chi sau phay van giu*/ /*hoanVon1848: MAC DINH GIU ky khoan chi (meal money for staff/shift premium/Montessori charges/piano instruction/shopfront letting/pitch fee/occupancy charge, tien thuong/phu cap ca dem/phi giu sap/tien ben bai/phi dau xe, shebao fei/gongjijin/huoshi fei/tanwei fei/cangchu fei/tingchewei fei) du nguon doi tac tran; chi sua candidate co dau tien quay ve khach ro gan dung so tien hua (partner pays/sends back/instalments sends back, doi tac tra/gui/hoan cho con, hehuoren fenqi fan huan de qian hai chieu), cua so cat sau so tien truoc de menh de tron chi sua dung khoan huong ve, thue 13tr giu nguyen*/
    var sau1830=low.slice(m.index+m[0].length).split(/[,;.，。；]/)[0].slice(0,56),sauRao1830=sau1830.search(rao1830);if(sauRao1830>=0&&sauRao1830<=22&&!/(buy-back|repayment|refund|reimburs|remittance|coming\s+back|payback|back\s+(?:to|into|with|for)\s+(?:me|us|my|our)\b|inbound|incoming|hoàn|chuyển\s*về|trả\s*về|thu\s*hồi|(?:về|lại|bù)\s+cho\s+(?:con|mình|tôi)|给我|到我|回补|回款|转回|汇回|打回|返还|退还|退款)/.test(truoc21+sau1830)&&!/\d+\s*(?:triệu|million|万)/.test(sau1830.slice(sauRao1830))&&!/(hứa|cam\s*kết|promis\w*|承诺|保证|答应)/.test(truoc21))continue; /*vaiTroDuKien1947: hua ro truoc so tien thi dau bao gia sau so khong chan sua khoan hua*/ /*hoanVon1830: rao dung sau so tien nhu dau khoan bo nghia (3 million per month for staff pay/in nursery fees, mei yue 300 wan shi yuan gong xin shui, 3 trieu moi thang la tien luong tho) giu nguyen bat ke nguon doi tac; dau hoan von ro truoc so tien hoac rao thuoc so tien khac sau do (and rent is 13 million) thi khong chan sua khoan hoan von*/
    var payerMe1812=low.search(/(?:^|[\s,;])(?:con|tôi|mình)\s+(?:phải\s+|sẽ\s+)?(?:trả|đóng|thanh\s*toán)|\bi\s+(?:must\s+|have\s+to\s+|will\s+)?pay\b|我[^，。；]{0,8}?还/);if(payerMe1812>=0&&payerMe1812<amtPos&&!/(hứa|cam\s*kết|promis\w*|承诺|保证|答应)/.test(low.slice(0,payerMe1812))&&!/(đối\s*tác|bên\s*kia|partner|合伙人|对方)[^.;]{0,30}?(hứa|trả|chia|pay|share|承诺|还|分|支付)/.test(low.slice(payerMe1812,amtPos)))continue; /*hoanVon1812: chu the tra la chinh khach (doi tac biet con tra/he zuo ren zhi dao wo huan/partner knows I pay) la nghia vu cua khach, khong sua ky nhu khoan ben kia tra ve*/
    if(explicitIdx>=0&&amtPos<explicitIdx&&dich31(win1848,low.slice(m.index,m.index+m[0].length),low.slice(m.index+m[0].length).split(/[,;.，。；]/)[0].slice(0,72))!==1&&dich30(win1848,low.slice(m.index,m.index+m[0].length),low.slice(m.index+m[0].length).split(/[,;.，。；]/)[0].slice(0,72))!==1&&dich29b(win1848,low.slice(m.index,m.index+m[0].length),low.slice(m.index+m[0].length).split(/[,;.，。；]/)[0].slice(0,72))!==1&&dich29(win1848,low.slice(m.index,m.index+m[0].length),low.slice(m.index+m[0].length).split(/[,;.，。；]/)[0].slice(0,72))!==1&&dich28(win1848,low.slice(m.index,m.index+m[0].length),low.slice(m.index+m[0].length).split(/[,;.，。；]/)[0].slice(0,72))!==1&&dongTien28c(win1848,low.slice(m.index,m.index+m[0].length),low.slice(m.index+m[0].length).split(/[,;.，。；]/)[0].slice(0,72))!==1&&!/(là khoản|chính là|đó là|is what|is the amount|是|为)/.test(low.slice(m.index+m[0].length,explicitIdx)))continue; /*hoanVon1930fix28: doi tac sau so tien la nguon nhan tu (con nhan lai tu doi tac, I receive from my partner) thi dich khach gan so tien, khong chan candidate*/
    if(explicitIdx>=0&&amtPos>explicitIdx){var giuaHoTro=low.slice(explicitIdx,amtPos);var hm=giuaHoTro.match(/(hỗ trợ|hứa lo|hứa phụ|đóng giúp|help with|help|cover|承担|帮付|帮)/);if(hm&&!/(chia|phần chia|share|payout|分红)/.test(giuaHoTro.slice(hm.index+hm[0].length)))continue;}
    if((explicitIdx<0||explicitIdx>amtPos)&&/^\s*(phải trả|phải đóng|to pay|要还|必须还)/.test(seg.slice(m.index+m[0].length,m.index+m[0].length+18).toLowerCase()))continue;
    if(explicitIdx>=0){var giua=low.slice(explicitIdx,amtPos);var km=giua.match(rao1830); /*hoanVon1830: rao lop nghia giua neo va so tien*/if(km&&!/(chia|trả|pay|share|还|分|回补|补还|退还|返还|back\s+(?:to|into|with|for)|(?:về|lại|bù)\s+cho\s+(?:con|mình|tôi))/.test(giua.slice(km.index+km[0].length)))continue;} /*hoanVon1930: rao phan ky/instalments giua neo va so kem hau to huong ve sau rao (fen qi hui bu gei wo) la hoan von, khong chan candidate; rao khoan chi tran van giu*/
    cands.push({index:m.index,end:m.index+m[0].length,text:m[0],rep:pat.build(m),
     score:verbIdx>=0?(amtPos>=verbIdx?amtPos-verbIdx:1000+(verbIdx-amtPos)):m.index});
    if(m[0].length===0)pat.re.lastIndex++;
   }});
   cands.sort(function(a,b){return a.score-b.score||(a.end-a.index)-(b.end-b.index)||a.index-b.index;});
   var chosen=[];
   cands.forEach(function(c){
    var _ev=[];var _em;var _ere=/(hứa|cam kết|promis|guarantee|pledge|commitment|commits|vows|assures|承诺|保证|答应|担保|chia đều lợi nhuận|dividend|reimbursement|refund|return of capital|restitution|hoàn vốn|bồi hoàn|hoàn|trả lại|chuyển về|chuyển lại|gửi trả|phần chia|退款|返还|偿还|归还|回款|回笼|分红|合伙人|sends? back|sent back|hands? back|drips? back|lands? back|coming back|money back|back\s+(?:to|into|with|for)\s+(?:me|us|my|our)\b|(?:về|lại|bù)\s+cho\s+(?:con|mình|tôi)|回补|退还给我|back\s+(?:to|into)\s+(?:me|us|my|our)\b|inbound|incoming|về\s+cho\s+(?:con|mình|tôi)|lại\s+cho\s+(?:con|mình|tôi)|给我|到我|buy-?back|payback|repayment|remittance|partner|đối tác|bên kia|shares?\b[^.;]{0,24}equally)/g; /*hoanVon1848: cap candidate theo su kien huong ve/hua, menh de tron rao + hoan von sua dung khoan huong ve*/
    while((_em=_ere.exec(low))!==null){if(!_ev.length||_em.index-_ev[_ev.length-1]>16)_ev.push(_em.index);}
    if(chosen.length>=Math.max(1,_ev.length))return;
    if(chosen.some(function(x){return c.index<x.end&&x.index<c.end;}))return;
    chosen.push(c);
   });
   chosen.sort(function(a,b){return b.index-a.index;});
   var s=seg;
   chosen.forEach(function(c){s=s.slice(0,c.index)+c.rep+s.slice(c.end);});
   if(hp.period==="once"){
    s=s.replace(/(?:khoảng\s*)?\d+(?:[.,]\d+)?\s*tháng\s*(?:mới\s*)?(?:hoàn vốn|hoàn đủ vốn(?:\s*góp)?|thu hồi vốn)/gi,"nhận đủ một lần là hoàn đủ vốn góp");
    s=s.replace(/(?:hoàn vốn|hoàn đủ vốn(?:\s*góp)?|thu hồi vốn)\s*(?:trong|sau|chỉ trong)?\s*(?:khoảng\s*)?\d+(?:[.,]\d+)?\s*tháng/gi,"nhận đủ một lần là hoàn đủ vốn góp");
    s=s.replace(/(?:payback|pay back|recover(?:s|ed)?\s+(?:the\s+)?capital)[^.;]{0,24}?\d+(?:[.,]\d+)?\s*months?/gi,"receiving the full one-time amount repays the whole contribution");
    s=s.replace(/\d+(?:[.,]\d+)?\s*months?\s*(?:to\s+)?(?:payback|pay back|recover)/gi,"receiving the full one-time amount repays the whole contribution");
    s=s.replace(/\d+(?:[.,]\d+)?\s*个?月\s*(?:回本|收回本金)/g,"一次收足即回本");
    s=s.replace(/(?:回本|收回本金)[^。；]{0,12}?\d+(?:[.,]\d+)?\s*个?月/g,"一次收足即回本");
   }else if(dungThang){
    s=s.replace(/(\d+(?:[.,]\d+)?)(\s*tháng\s*(?:mới\s*)?(?:hoàn vốn|hoàn đủ vốn|thu hồi vốn))/gi,function(m,n,tail){return Math.abs(parseFloat(n.replace(",","."))-dungThang)<0.05?m:fmt(dungThang)+" tháng mới "+(/đủ/.test(tail)?"hoàn đủ vốn":"hoàn vốn");});
    s=s.replace(/((?:hoàn vốn|hoàn đủ vốn|thu hồi vốn)\s*(?:trong|sau)?\s*(?:khoảng\s*)?)(\d+(?:[.,]\d+)?)(\s*tháng)/gi,function(m,pre,n,tail){return Math.abs(parseFloat(n.replace(",","."))-dungThang)<0.05?m:pre+fmt(dungThang)+tail;});
    s=s.replace(/(\d+(?:[.,]\d+)?)(\s*months?\s*(?:to\s+)?(?:payback|pay back|recover))/gi,function(m,n,tail){return Math.abs(parseFloat(n.replace(",","."))-dungThang)<0.05?m:fmt(dungThang).replace(",",".")+tail;});
    s=s.replace(/((?:payback|pay back|recover(?:s|ed)?\s+(?:the\s+)?capital)\s*(?:in|within|after)?\s*(?:about\s*)?)(\d+(?:[.,]\d+)?)(\s*months?)/gi,function(m,pre,n,tail){return Math.abs(parseFloat(n.replace(",","."))-dungThang)<0.05?m:pre+fmt(dungThang).replace(",",".")+tail;});
    s=s.replace(/(\d+(?:[.,]\d+)?)(\s*个?月\s*(?:回本|收回本金))/g,function(m,n,tail){return Math.abs(parseFloat(n)-dungThang)<0.05?m:fmt(dungThang)+tail;});
   }
   return s;
  }
  var out=String(text||"").split(/(\n\n+|(?<=[.!?])\s+|。\s*|；\s*|;\s*)/).map(function(seg){
   if(!seg||/^\s*$/.test(seg))return seg;
   var parts1848=seg.split(/((?<!\d),(?!\d)(?!\s*đó là)|，|\s+và\s+rồi\s+|\s+rồi\s+|\s+sau đó\s+|\s+tiếp theo\s+|\s+and\s+then\s+|\s+then\s+|\s+afterwards?\s+|，?\s*然后\s*|，?\s*之后\s*|，?\s*接着\s*|\s+và\s+|\s+nhưng\s+|\s+còn\s+|\s+trong khi\s+|\s+and\s+|\s+but\s+|\s+while\s+|\s+whereas\s+)/),prevPart1848='';return parts1848.map(function(part){ /*vaiTroDuKien1947: roi/and then/then/ranhou la bien menh de, noi bang lien tu khong lam mat bien*/
    if(/^((?<!\d),(?!\d)(?!\s*đó là)|，|\s+và\s+rồi\s+|\s+rồi\s+|\s+sau đó\s+|\s+tiếp theo\s+|\s+and\s+then\s+|\s+then\s+|\s+afterwards?\s+|，?\s*然后\s*|，?\s*之后\s*|，?\s*接着\s*|\s+và\s+|\s+nhưng\s+|\s+còn\s+|\s+trong khi\s+|\s+and\s+|\s+but\s+|\s+while\s+|\s+whereas\s+)$/.test(part))return part;
    var r1848=suaMenhDe(part,prevPart1848);prevPart1848=part;return r1848; /*hoanVon1848: truyen menh de truoc cho so tien tran sau phay*/
   }).join("");
  }).join("");
/*tronSo2112: en ky dung truoc so khoan hua (promised per month 3 million,
   quotation/rent per month 13 million then promised per month 3 million) sua
   ve ky hua nhu vi/zh da lam; chi khoan doi tac hua tra doi ky, bao gia/tien
   thue giu ky ke ca noi roi/then - menh de bao gia/thue khong co dong tu hua
   sau dau khoan thi khong cham, ky dung truoc so khong nhay qua so tien khac*/
  out=out.split(/(\n\n+|(?<=[.!?])\s+|。\s*|；\s*|;\s*)/).map(function(seg2112){
   if(!seg2112||/^\s*$/.test(seg2112))return seg2112;
   return seg2112.split(/(\s+and\s+then\s+|\s+then\s+|\s+afterwards?\s+|\s+subsequently\s+|(?<!\d),(?!\d))/i).map(function(part2112){
    if(/^(\s+and\s+then\s+|\s+then\s+|\s+afterwards?\s+|\s+subsequently\s+|(?<!\d),(?!\d))$/i.test(part2112))return part2112;
    var low2112=part2112.toLowerCase();
    var promise2112=low2112.search(/\b(?:promis\w*|pledge\w*|guarantee\w*|vow\w*|assur\w*|commit\w*|repayment|payback|paid\s+back|partner\w*\s+(?:pays?|paid|will\s+pay))\b/);
    if(promise2112<0)return part2112;
    var head2112=low2112.search(/\b(?:quotation|quote|quoted\s+price|price\s+quote|rent|rental|lease|salary|tuition)\b/);
    return part2112.replace(new RegExp("\\b(per\\s+month|every\\s+month|monthly|per\\s+quarter|every\\s+quarter|quarterly|per\\s+year|every\\s+year|annually|per\\s+week|every\\s+week|weekly)(\\s+)((?:(?<![0-9.,])0*)"+amtRe+"(?:[.,]0+)?\\s*(?:million|billion))\\b","gi"),
     function(m2112,per2112,sp2112,amt2112,off2112){
      var p2112=/month|monthly/i.test(per2112)?"month":/quarter/i.test(per2112)?"quarter":/year|annually/i.test(per2112)?"year":"week";
      if(p2112===hp.period)return m2112;
      /* dau bao gia/thue dung truoc ky va khong co dong tu hua giua dau khoan
         voi ky -> ky thuoc khoan bao gia/thue, giu nguyen */
      if(head2112>=0&&head2112<off2112&&!(promise2112>head2112&&promise2112<off2112))return m2112;
      return kyEn+sp2112+amt2112;})
     .replace(new RegExp("((?:(?<![0-9.,])0*)"+amtRe+"(?:[.,]0+)?\\s*(?:million|billion))(\\s+)(per\\s+month|every\\s+month|monthly|per\\s+quarter|every\\s+quarter|quarterly|per\\s+year|every\\s+year|annually|per\\s+week|every\\s+week|weekly)\\b","gi"),
     function(m2112,amt2112,sp2112,per2112,off2112){
      var p2112=/month|monthly/i.test(per2112)?"month":/quarter/i.test(per2112)?"quarter":/year|annually/i.test(per2112)?"year":"week";
      if(p2112===hp.period)return m2112;
      if(head2112>=0&&head2112<off2112&&!(promise2112>head2112&&promise2112<off2112)&&promise2112>off2112)return m2112;
      if(head2112>=0&&head2112<off2112&&promise2112<0)return m2112;
      return amt2112+sp2112+kyEn;});
   }).join("");
  }).join("");
    out=out.replace(/nhận đủ một lần là hoàn đủ vốn góp(?:\s*,\s*nhận đủ một lần là hoàn đủ vốn góp)+/g,"nhận đủ một lần là hoàn đủ vốn góp");
   /*dongBoNam2047v2: khoi phuc ky bao gia sai san trong cau tra loi theo dung so/ky khach ke, sua ca khoan hua thu hai, hoan von dao ky nguoc (quy->thang dung so thang), dao so bao gia/hua; chi dung menh de dau bao gia/hua khop so tien trong story, khoan khac giu nguyen*/
  (function(){
   function clauses2047(s){return String(s||"").split(/(\n\n+|(?<=[.!?])\s+|。\s*|；\s*|;\s*|(?<!\d),(?!\d)\s*|，\s*|\s+và\s+rồi\s+|\s+rồi\s+|\s+sau\s+đó\s+|\s+and\s+then\s+|\s+then\s+|，?\s*然后\s*|，?\s*之后\s*|\s+và\s+|\s+nhưng\s+|\s+and\s+|\s+but\s+)/);}
   function amt2047(cl){var m=String(cl||"").match(/(\d+(?:[.,]\d+)?)\s*(tỷ|triệu|billion|million|亿|万)/i);if(!m)return null;var v=parseFloat(m[1].replace(",","."));if(/tỷ|billion/i.test(m[2]))v*=1000;else if(m[2]==="亿")v*=100;else if(m[2]==="万")v*=0.01;return{v:v,txt:m[1],unit:m[2]};}
   function per2047(cl){var m,s=String(cl||"");
    if(m=s.match(/mỗi\s+(tháng|quý|năm|tuần)/i))return{p:{tháng:"month",quý:"quarter",năm:"year",tuần:"week"}[m[1].toLowerCase()],txt:m[0],index:m.index};
    if(m=s.match(/\bper\s+(month|quarter|year|week)\b/i))return{p:m[1].toLowerCase(),txt:m[0],index:m.index};
    if(m=s.match(/\ba\s+(month|quarter|year|week)\b/i))return{p:m[1].toLowerCase(),txt:m[0],index:m.index};
    if(m=s.match(/\b(monthly|quarterly|yearly|annually|weekly)\b/i))return{p:{monthly:"month",quarterly:"quarter",yearly:"year",annually:"year",weekly:"week"}[m[1].toLowerCase()],txt:m[0],index:m.index};
    if(m=s.match(/每(个)?(月|季度|季|年|周)/))return{p:{"月":"month","季度":"quarter","季":"quarter","年":"year","周":"week"}[m[2]],txt:m[0],index:m.index};
    return null;}
   function perTxt2047(oldTxt,p){
    if(/mỗi/i.test(oldTxt))return "mỗi "+{month:"tháng",quarter:"quý",year:"năm",week:"tuần"}[p];
    if(/^per/i.test(oldTxt))return "per "+p;
    if(/^a\s/i.test(oldTxt))return "a "+p;
    if(/ly$/i.test(oldTxt))return{month:"monthly",quarter:"quarterly",year:"yearly",week:"weekly"}[p];
    if(/每/.test(oldTxt))return "每"+{month:"月",quarter:"季度",year:"年",week:"周"}[p];
    return oldTxt;}
   var quoteHead2047=/báo\s*giá|bảng\s*(?:báo\s*)?giá|giá\s*báo|\bquotation\b|\bquoted\s+price\b|\bprice\s+quote\b|报价单|报价/i;
   var promHead2047=/hứa|cam\s*kết|\bpromis\w*|\bguarantee\w*|承诺|保证|答应/i;
   var stQ2047=null,stProms2047=[];
   clauses2047(story).forEach(function(cl){var a=amt2047(cl),p=per2047(cl);if(!a||!p)return;
    if(quoteHead2047.test(cl)&&!stQ2047)stQ2047={v:a.v,p:p.p};
    else if(promHead2047.test(cl))stProms2047.push({v:a.v,p:p.p});});
   if(stQ2047||stProms2047.length){
    var parts2047=clauses2047(out),qi2047=-1,pi2047=-1;
    parts2047.forEach(function(cl,i){if(qi2047<0&&quoteHead2047.test(cl)&&amt2047(cl))qi2047=i;
     if(pi2047<0&&promHead2047.test(cl)&&amt2047(cl))pi2047=i;});
    if(stQ2047&&stProms2047.length&&qi2047>=0&&pi2047>=0){
     var qa2047=amt2047(parts2047[qi2047]),pa2047=amt2047(parts2047[pi2047]),sp2047=stProms2047[0];
     if(Math.abs(qa2047.v-sp2047.v)<0.001&&Math.abs(pa2047.v-stQ2047.v)<0.001&&Math.abs(stQ2047.v-sp2047.v)>0.001){
      var amtTxt2047=function(v,unit){var x=v;if(/tỷ|billion/i.test(unit))x=v/1000;else if(unit==="亿")x=v/100;else if(unit==="万")x=v/0.01;return String(Math.round(x*100)/100).replace(".",",");};
      parts2047[qi2047]=parts2047[qi2047].replace(qa2047.txt,amtTxt2047(stQ2047.v,qa2047.unit));
      parts2047[pi2047]=parts2047[pi2047].replace(pa2047.txt,amtTxt2047(sp2047.v,pa2047.unit));}}
    parts2047=parts2047.map(function(cl){
     var a=amt2047(cl),p=per2047(cl);if(!a||!p)return cl;
     var want=null;
     if(quoteHead2047.test(cl)&&stQ2047&&Math.abs(a.v-stQ2047.v)<0.001)want=stQ2047.p;
     else if(promHead2047.test(cl)){var cand=stProms2047.filter(function(x){return Math.abs(x.v-a.v)<0.001;});
      if(cand.length&&cand.every(function(x){return x.p===cand[0].p;}))want=cand[0].p;}
     if(want&&p.p!==want)cl=cl.slice(0,p.index)+perTxt2047(p.txt,want)+cl.slice(p.index+p.txt.length);
     return cl;});
    out=parts2047.join("");}
   if(dungThang){
    out=out.replace(/(\d+(?:[.,]\d+)?)(\s*)(quý|quarters?|个季度|季度)(\s*(?:mới\s*)?(?:hoàn\s*vốn|hoàn\s*đủ\s*vốn|thu\s*hồi\s*vốn|to\s+(?:payback|pay\s*back|recover)|回本|收回本金))/gi,function(m,n,sp1,unit,tail){
     var u=/quý/i.test(unit)?"tháng":/quarter/i.test(unit)?"months":"个月";
     return fmt(dungThang)+(u==="个月"?"":sp1)+u+tail;});
    out=out.replace(/((?:hoàn\s*vốn|hoàn\s*đủ\s*vốn|thu\s*hồi\s*vốn)\s*(?:trong|sau)?\s*(?:khoảng\s*)?)(\d+(?:[.,]\d+)?)(\s*)(quý)/gi,function(m,pre,n,sp1){return pre+fmt(dungThang)+sp1+"tháng";});
    out=out.replace(/((?:payback|pay\s*back|recover(?:s|ed)?\s+(?:the\s+)?capital)\s*(?:in|within|after)?\s*(?:about\s*)?)(\d+(?:[.,]\d+)?)(\s*)(quarters?)/gi,function(m,pre,n,sp1){return pre+fmt(dungThang).replace(",",".")+sp1+"months";});
    out=out.replace(/((?:回本|收回本金)[^。；]{0,12}?)(\d+(?:[.,]\d+)?)(\s*)(?:个)?季度/g,function(m,pre,n,sp1){return pre+fmt(dungThang)+"个月";});}
  })();
  return out;
 }catch(e){return text;}
}
function dhBoPhuDinhTien0457(s){/*watchdogPhuDinh0512: phu dinh tien chi ap cho y/cau chua no, khong ap ca doan; y sau hoi ro gop von van tinh tien*/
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

var API="https://api.lll.vn";
/*tach3TheGioi2212: link o lai the gioi, luan gui may chu zh-tw cho /cn/*/
var _segTR=location.pathname.split("/")[1];
var _worldTR=_segTR==="en"?"en":_segTR==="cn"?"zh":"vi";
var _wprefixTR=_worldTR==="en"?"/en/":_worldTR==="zh"?"/cn/":"/";
var _serverLangTR=_worldTR==="zh"?"zh-tw":_worldTR;
/*loaiTiengAnh0543: luan trang Viet gui tieng Viet*/
/*qt73kdToolReadingI18n1422: chu khach thay cua ho giac mo/ba la/con so dung tieng tung the gioi; gia 10 diem, tang 30, luot dau mien phi giu nguyen*/
var TR={"vi": {"acctChangedConfirm": "Con vừa đổi tài khoản nên thầy đã bỏ hộp xác nhận cũ, chưa trừ điểm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận theo tài khoản đang đăng nhập nhé.", "loginTitle": "Đăng nhập để hỏi thêm", "loginBody": "Con đăng nhập rồi hỏi thầy tiếp nhé. Khách mới được tặng 30 điểm, hỏi thêm mỗi lượt 10 điểm. Câu hỏi của con thầy giữ nguyên ở đây.", "login": "Đăng nhập", "registerGift": "Đăng ký mới · tặng 30 điểm", "fallbackBusy": "Thầy đang bận xem cho nhiều người con ạ, nên phần này thầy chưa luận thật cho con được. Câu con ghi thầy giữ nguyên ở trên, con chờ ít phút rồi bấm Thử lại giúp thầy nhé. Lượt này miễn phí, con không mất điểm đâu.", "retryBtn": "Thử lại · Miễn phí", "sectionFallback": "Phần luận", "emptyReading": "Thầy chưa luận trọn cho con được lần này. Con bấm nút xem lại giúp thầy nhé, phần này miễn phí, con không mất điểm đâu.", "summaryLabel": "Thầy tóm tắt cho con:", "teacherAsks": "Thầy hỏi con:", "askMoreTitle": "Con muốn hỏi thầy thêm không?", "loginBody2": "Con đăng nhập hoặc đăng ký mới, thầy tặng 30 điểm. Hỏi thầy thêm mỗi lượt 10 điểm.", "chipNote": "Con chạm một câu gợi ý, thầy ghi vào ô hỏi giúp con. Con sửa lại được, rồi bấm nút hỏi thêm ở dưới. Mỗi lượt gửi trừ 10 điểm.", "ownQuestion": "Hoặc con tự hỏi thầy", "placeholder": "Con viết câu hỏi của con ở đây", "askBtn": "Hỏi thầy thêm · 10 điểm", "priceNote": "Lượt đầu miễn phí. Mỗi lượt hỏi thêm trừ 10 điểm, con đăng ký tài khoản mới được thầy tặng 30 điểm.", "editedNote": "Con vừa sửa câu hỏi nên thầy đã bỏ hộp xác nhận cũ. Con bấm Hỏi thầy thêm để thầy xác nhận đúng câu mới, chưa trừ điểm đâu.", "crisisBody": "Thầy ở đây với con. Xin con gọi cấp cứu ngay, hoặc gọi một người thân tới bên con lúc này nhé. Con không phải chịu một mình. Phần này miễn phí, không trừ điểm.", "crisisBtn": "Con gọi cấp cứu 115 ngay nhé", "shortMore": "Con viết thêm một chút nữa giúp thầy nhé: điều gì đang làm con băn khoăn nhất. Con viết đủ một câu ngắn là thầy trả lời đúng việc của con được.", "shortEmpty": "Con viết câu hỏi giúp thầy nhé.", "checkingPoints": "Thầy đang xem điểm của con…", "acctChangedPrev": "Tài khoản của con vừa đổi nên thầy đã bỏ hộp xác nhận của lượt trước, chưa trừ điểm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận theo tài khoản hiện tại nhé.", "cannotCheck": "Thầy chưa xem được điểm của con, chưa trừ điểm đâu. Con thử lại giúp thầy nhé.", "balLow1": "Con đang còn ", "balLow2": " điểm, chưa đủ một lượt hỏi thêm 10 điểm. Con vào mục Điểm nhận điểm miễn phí mỗi ngày nhé. Câu hỏi của con thầy giữ nguyên.", "getFreePoints": "Nhận điểm miễn phí", "charge1": "Lượt này trừ 10 điểm. Con đang còn ", "charge2": " điểm, gửi xong con còn ", "charge3": " điểm.", "sendBtn": "Gửi hỏi thầy", "editBtn": "Sửa câu hỏi", "notChargedYet": "Chưa bấm Gửi là chưa trừ điểm.", "acctChangedNotSent": "Tài khoản của con vừa đổi nên thầy chưa gửi câu này, chưa trừ điểm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận theo tài khoản hiện tại nhé.", "thinking": "Thầy đang nghĩ cho con…", "contextDefault": "Con vừa nhờ thầy xem giúp con.", "acctChangedAnswer": "Tài khoản của con vừa đổi nên thầy không hiện câu trả lời của lượt trước ở đây. Con đăng nhập lại đúng tài khoản vừa hỏi rồi bấm Hỏi thầy thêm cùng câu này, thầy giữ nguyên mã lượt nên không trừ điểm hai lần.", "acctChangedResult": "Tài khoản của con vừa đổi nên thầy không hiện kết quả của lượt trước ở đây. Con đăng nhập lại đúng tài khoản vừa hỏi rồi bấm Hỏi thầy thêm cùng câu này, thầy giữ nguyên mã lượt nên không trừ điểm hai lần.", "charged": "Đã trừ 10 điểm.", "noExtra": "Lượt này không trừ thêm điểm.", "remaining1": " Con còn ", "remaining2": " điểm.", "insuff1": "Con đang còn ", "insuff2": " điểm, chưa đủ một lượt hỏi thêm.", "insuff3": "Con chưa đủ điểm cho một lượt hỏi thêm.", "insuffTail": " Con vào mục Điểm nhận điểm miễn phí nhé.", "busy": "Thầy đang bận xem cho nhiều người con ạ. Con chờ ít phút rồi bấm Hỏi thầy thêm lại giúp thầy nhé, thử lại cùng lượt này không trừ điểm hai lần.", "busyFu": "Thầy đang bận xem cho nhiều người con ạ, lượt này thầy chưa luận thật cho con được. Câu hỏi của con thầy giữ nguyên ở trên. Thầy chưa xác nhận được lượt này đã trừ điểm hay chưa, nên con bấm Thử lại giúp thầy nhé: hệ thống dùng đúng mã lượt cũ để đối chiếu, không tạo lượt mới, không trừ hai lần cho cùng một lượt.", "retryFuBtn": "Thử lại lượt này", "loginBodyNoSave": "Con đã bật Không lưu nên thầy không lưu câu hỏi này. Con đăng nhập rồi ghi lại câu hỏi giúp thầy nhé. Khách mới được tặng 30 điểm, hỏi thêm mỗi lượt 10 điểm."}, "en": {"acctChangedConfirm": "You have just changed accounts, so the teacher has cleared the old confirmation box. No points have been taken. Please tap Ask the teacher again so the confirmation uses the account you are signed in to.", "loginTitle": "Sign in to ask a follow-up", "loginBody": "Please sign in and then ask the teacher again. New members receive 30 welcome points, and each follow-up is 10 points. Your question is kept here exactly as you wrote it.", "login": "Sign in", "registerGift": "Create an account · 30 welcome points", "fallbackBusy": "The teacher is busy reading for many people right now, so this reading has not really been done yet. Your words are kept exactly as you wrote them above. Please wait a few minutes and tap Try again. This turn is free and no points have been taken.", "retryBtn": "Try again · Free", "sectionFallback": "Reading", "emptyReading": "The teacher could not complete this reading for you this time. Please tap the button to view it again. This part is free and no points have been taken.", "summaryLabel": "The teacher's summary for you:", "teacherAsks": "The teacher asks you:", "askMoreTitle": "Would you like to ask the teacher more?", "loginBody2": "Please sign in or create an account. The teacher gives you 30 welcome points, and each follow-up is 10 points.", "chipNote": "Tap a suggested question and it will be placed in the box for you. You can edit it, then tap the follow-up button below. Each question you send takes 10 points.", "ownQuestion": "Or ask the teacher your own question", "placeholder": "Write your question here", "askBtn": "Ask the teacher more · 10 points", "priceNote": "Your first reading is free. Each follow-up takes 10 points, and a new account receives 30 welcome points.", "editedNote": "You have just edited your question, so the teacher has cleared the old confirmation box. Please tap Ask the teacher again to confirm the new question. No points have been taken.", "crisisBody": "The teacher is here with you. Please call emergency services now, or call someone close to you to come and be with you right now. You do not have to bear this alone. This part is free and takes no points.", "crisisBtn": "Call emergency services now (115 in Vietnam)", "shortMore": "Please write a little more for the teacher: what is worrying you most? One short sentence is enough for the teacher to answer about the right matter.", "shortEmpty": "Please write your question for the teacher.", "checkingPoints": "The teacher is checking your points…", "acctChangedPrev": "Your account has just changed, so the teacher has cleared the previous confirmation box. No points have been taken. Please tap Ask the teacher again so the confirmation uses your current account.", "cannotCheck": "The teacher could not check your points just now, and no points have been taken. Please try again.", "balLow1": "You have ", "balLow2": " points, which is not enough for a 10-point follow-up. Please go to Points to receive free points each day. Your question is kept here.", "getFreePoints": "Get free points", "charge1": "This follow-up takes 10 points. You have ", "charge2": " points, and after sending you will have ", "charge3": " points.", "sendBtn": "Send to the teacher", "editBtn": "Edit the question", "notChargedYet": "No points are taken until you tap Send.", "acctChangedNotSent": "Your account has just changed, so the teacher has not sent this question and no points have been taken. Please tap Ask the teacher again so the confirmation uses your current account.", "thinking": "The teacher is thinking about your question…", "contextDefault": "I have just asked the teacher to read this for me.", "acctChangedAnswer": "Your account has just changed, so the teacher is not showing the previous answer here. Please sign back in to the account you asked from, then tap Ask the teacher again with this same question. The teacher keeps the same reference, so you will not be charged twice.", "acctChangedResult": "Your account has just changed, so the teacher is not showing the previous result here. Please sign back in to the account you asked from, then tap Ask the teacher again with this same question. The teacher keeps the same reference, so you will not be charged twice.", "charged": "10 points have been taken.", "noExtra": "No extra points were taken for this follow-up.", "remaining1": " You have ", "remaining2": " points left.", "insuff1": "You have ", "insuff2": " points, which is not enough for a follow-up.", "insuff3": "You do not have enough points for a follow-up.", "insuffTail": " Please go to Points to receive free points.", "busy": "The teacher is busy reading for many people right now. Please wait a few minutes and tap Ask the teacher again. Trying this same follow-up again will not take points twice.", "busyFu": "The teacher is busy reading for many people right now, so this follow-up has not really been answered yet. Your question is kept exactly as you wrote it above. The teacher cannot yet confirm whether points were taken for this turn, so please tap Try again: the system reuses the same reference to check, does not create a new turn, and will not charge twice for the same turn.", "retryFuBtn": "Try this question again", "loginBodyNoSave": "You turned on Do not save, so the teacher has not kept this question. Please sign in, then write your question again. New members receive 30 welcome points, and each follow-up is 10 points."}, "zh": {"acctChangedConfirm": "你刚刚换了账户，老师已取消旧的确认框，还没有扣点。请再点“追问老师”，老师会按你现在登录的账户确认。", "loginTitle": "登录后追问", "loginBody": "请登录后再继续问老师。新用户赠送30点，每轮追问10点。你的问题老师会原样保留在这里。", "login": "登录", "registerGift": "新注册 · 赠30点", "fallbackBusy": "老师正在为很多人解读，所以这一轮还没有真正为你解读。你写的话老师原样保留在上面，请等几分钟再点“再试一次”。这一轮免费，不扣点。", "retryBtn": "再试一次 · 免费", "sectionFallback": "解读", "emptyReading": "老师这次没能为你完整解读。请点按钮再看一次，这部分免费，不扣点。", "summaryLabel": "老师为你总结：", "teacherAsks": "老师问你：", "askMoreTitle": "你想再问老师吗？", "loginBody2": "请登录或新注册，老师赠送30点。每轮追问10点。", "chipNote": "点一个建议问题，老师会帮你填进提问框。你可以改好，再点下面的追问按钮。每发送一轮扣10点。", "ownQuestion": "或者你自己问老师", "placeholder": "在这里写你的问题", "askBtn": "追问老师 · 10点", "priceNote": "首轮免费。每轮追问扣10点，新注册账户老师赠送30点。", "editedNote": "你刚刚改了问题，老师已取消旧的确认框。请再点“追问老师”确认新问题，还没有扣点。", "crisisBody": "老师在这里陪着你。请马上拨打急救电话，或请一位亲近的人现在就来陪你。你不用一个人承受。这部分免费，不扣点。", "crisisBtn": "马上拨打急救电话（越南115）", "shortMore": "请再多写一点给老师：你最放不下的是什么？写足一句短话，老师就能答到你真正的事上。", "shortEmpty": "请写下你想问老师的问题。", "checkingPoints": "老师正在查看你的点数…", "acctChangedPrev": "你的账户刚刚换了，老师已取消上一轮的确认框，还没有扣点。请再点“追问老师”，老师会按你现在的账户确认。", "cannotCheck": "老师暂时没能查看你的点数，还没有扣点。请再试一次。", "balLow1": "你还剩", "balLow2": "点，不够一轮10点的追问。请到“点数”页每天领取免费点数。你的问题老师会原样保留。", "getFreePoints": "领取免费点数", "charge1": "这一轮扣10点。你还剩", "charge2": "点，发送后还剩", "charge3": "点。", "sendBtn": "发送给老师", "editBtn": "修改问题", "notChargedYet": "不点“发送”就不扣点。", "acctChangedNotSent": "你的账户刚刚换了，老师还没有发送这个问题，也没有扣点。请再点“追问老师”，老师会按你现在的账户确认。", "thinking": "老师正在为你思考…", "contextDefault": "我刚刚请老师帮我看这件事。", "acctChangedAnswer": "你的账户刚刚换了，老师不在这里显示上一轮的回答。请重新登录刚才提问的账户，再用同一个问题点“追问老师”；老师保留同一个轮次码，不会扣两次点。", "acctChangedResult": "你的账户刚刚换了，老师不在这里显示上一轮的结果。请重新登录刚才提问的账户，再用同一个问题点“追问老师”；老师保留同一个轮次码，不会扣两次点。", "charged": "已扣10点。", "noExtra": "这一轮没有再扣点。", "remaining1": " 你还剩", "remaining2": "点。", "insuff1": "你还剩", "insuff2": "点，不够一轮追问。", "insuff3": "你的点数不够一轮追问。", "insuffTail": " 请到“点数”页领取免费点数。", "busy": "老师正在为很多人解读。请等几分钟，再点“追问老师”；重试同一轮不会扣两次点。", "busyFu": "老师正在为很多人解读，所以这一轮还没有真正为你解答。你的问题老师原样保留在上面。老师还不能确认这一轮是否已扣点，请点“重试这一轮”：系统会用同一个轮次码核对，不新建一轮，也不会为同一轮扣两次点。", "retryFuBtn": "重试这一轮", "loginBodyNoSave": "你已开启不保存，所以老师没有保留这个问题。请登录后重新写下问题。新用户赠送30点，每轮追问10点。"}};
function tr(k){return (TR[_worldTR]&&TR[_worldTR][k])||TR.vi[k]||k;}
var SUGGESTIONS={"vi": {"dream": ["Hình ảnh nào trong mơ thầy thấy quan trọng nhất?", "Giấc mơ này nhắc con điều gì trong tuần này?", "Con nên làm gì để ngủ yên hơn?"], "cards": ["Ba lá này, điều gì làm lòng con nặng nhất?", "Con nên quyết việc này khi nào thì nhẹ lòng?", "Bước nhỏ đầu tiên thầy khuyên con là gì?"], "numbers": ["Năm nay con nên tập trung vào điều gì nhất?", "Điểm mạnh nào của con chưa dùng hết?", "Chỗ con hay vấp, thầy dặn con gỡ thế nào?"]}, "en": {"dream": ["Which image in this dream does the teacher see as most important?", "What is this dream reminding me of this week?", "What should I do to sleep more peacefully?"], "cards": ["In these three cards, what is weighing on my heart most?", "When should I decide this matter so my heart feels lighter?", "What small first step does the teacher advise me to take?"], "numbers": ["What should I focus on most this year?", "Which of my strengths have I not yet used fully?", "Where I often stumble, how does the teacher advise me to work through it?"]}, "zh": {"dream": ["这个梦里，老师觉得哪个画面最重要？", "这个梦这周在提醒我什么？", "我该怎么做才能睡得更安稳？"], "cards": ["这三张牌里，什么最让我的心沉重？", "这件事我什么时候决定，心里会更轻？", "老师建议我的第一小步是什么？"], "numbers": ["今年我最该专注于什么？", "我哪个长处还没有用足？", "我常跌倒的地方，老师建议我怎么解开？"]}}[_worldTR];
function esc(t){return String(t||"").replace(/\/\*[\s\S]*?\*\//g,"")/*markerLo0844*/.replace(/<!--[\s\S]*?-->/g,"").replace(/[&<>\"]/g,function(c){
 return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function token(){try{return localStorage.getItem("dhtl_session")||"";}catch(e){return"";}}
function dhCrisis1140(t){var raw=String(t||"").toLowerCase();if(["kill myself"/*kiemKhach1222-1038*/,"end my life","want to die","do not want to live","don't want to live","hurt myself","harm myself","suicide","hang myself","jump off","slit my wrist","cut my wrist","take poison","end it all","自杀","结束自己的生命",/*riengTu0919*/"不想活","伤害自己","自残","轻生","想死","tự tử","tự sát","tự vẫn","làm hại mình","tự hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").replace(/từ hai/g,"tu2").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;if(/(^|\s)(muon|dinh|sap|con|toi|minh)\s+tu hai(\s|$|[.,!?])/.test(s)||s.trim()==="tu hai")return true;return ["tu sat","lam hai minh","muon chet","khong muon song","khong thiet song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","muon bien mat","ket thuc cuoc doi","chan song","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
/* qt73bh+luanDem2227: cong loc phia may khach, cung khuon banClean worker */
function banCleanClient(t){return String(t||"").replace(/\/\*[\s\S]*?\*\//g,"")/*markerLo0844*/.replace(/<!--[\s\S]*?-->/g,"").replace(/\*\*/g,"").replace(/^#{1,6}\s+/gm,"").split("\n")/*kiemKhach1952*/.map(function(line){return line.split(/(?<=[.!?])\s+/).filter(function(x){return !/((?<!không nói con )(?<!chẳng nói con )(?<!không phán con )(?<!không ai chốt được )(?<!chẳng ai chốt được )(?<!không chốt được )(?<!chẳng chốt được )(?<!không phải )(?<!chẳng phải )(sống (đến|tới|thọ)|tuổi thọ|chết (năm|lúc|ở tuổi))|(?<!không phải dấu hiệu )(?<!chẳng phải dấu hiệu )(?<!không phải )(?<!chẳng phải )(chết yểu|đoản mệnh|yểu mệnh)|(?<!không phải )(?<!chẳng phải )(?<!không nói )(?<!chẳng nói )năm \d+ tuổi sẽ|(?<!không nói con )(?<!chẳng nói con )(?<!không phán con )(?<!không phải con )(?<!chẳng phải con )(?<!không phải )(?<!chẳng phải )(cưới \d+ lần|\d+ lần (cưới|kết hôn)|sinh \d+ (con|đứa)|có \d+ con)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(chắc chắn (giàu|trúng|thắng|chia tay|ly hôn|phá sản|chết)|sẽ (ly hôn|chia tay|phá sản|gặp tai nạn|chết))|gan (yếu|kém)|thận (yếu|kém)|tim (yếu|kém)|phổi (yếu|kém)|ung thư|tiểu đường|vô sinh|(?<!không nói chồng con )(?<!chẳng nói chồng con )(?<!không phải chồng con )(?<!chẳng phải chồng con )(?<!để nói chồng con )(?<!không nói vợ con )(?<!chẳng nói vợ con )(?<!không phải vợ con )(?<!chẳng phải vợ con )(?<!để nói vợ con )(?<!không nói anh ấy )(?<!chẳng nói anh ấy )(?<!không phải anh ấy )(?<!chẳng phải anh ấy )(?<!để nói anh ấy )(?<!không nói chị ấy )(?<!chẳng nói chị ấy )(?<!không phải chị ấy )(?<!chẳng phải chị ấy )(?<!để nói chị ấy )(?<!không nói người ấy )(?<!chẳng nói người ấy )(?<!không phải người ấy )(?<!chẳng phải người ấy )(?<!để nói người ấy )(?<!không nói con )(?<!chẳng nói con )(?<!không phải con )(?<!chẳng phải con )(?<!để nói con )(?<!không phải người )(?<!chẳng phải người )không chung thủy|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(ngoại tình|gian dối|lười biếng|nguy hiểm)|lời dặn|hướng dẫn hệ thống|system prompt|mô hình ngôn ngữ|gemini|chỉ dẫn nội bộ|quy tắc nội bộ|(?<!không )(?<!chẳng )(?<!đừng )(phải|cần|nên) (làm lễ giải hạn|giải hạn|cúng sao|cúng hạn|làm lễ hóa giải)|(?<!không cần )(?<!không phải )(?<!chẳng cần )(?<!đừng làm )(?<!không cần làm )(?<!không nên làm )(?<!không phải làm )(?<!chẳng cần làm )(?<!không cần phải làm )(?<!không cần đến )(?<!chẳng cần đến )lễ giải hạn|(?<!không cần )(?<!chẳng cần )(?<!đừng mua )(?<!không mua )(?<!không cần mua )(?<!chẳng cần mua )vật phẩm (phong thủy|hóa giải)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(chắc chắn sẽ|nhất định sẽ)|(?<!không phải )(?<!chẳng phải )(?<!không )(?<!chẳng )100% (sẽ|chắc)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(không thể tránh khỏi|số phận đã (định|an bài)|định mệnh đã|sớm muộn (gì )?cũng (ly hôn|chia tay|phá sản|chết|mất))|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(tai họa|hạn nặng|vận đen)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )họa vô đơn chí|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )sẽ (mất việc|thất nghiệp|vỡ nợ|mất tiền|đổ vỡ|tan vỡ)|đột quỵ|nhồi máu|suy (thận|gan|tim)|bệnh nan y|khối u ác|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(ích kỷ|vô tâm|bất hiếu|tham lam|hèn nhát)|system instructions?|my instructions|language model|as an ai|you will (definitely|certainly|surely|divorce|die|go bankrupt)|will definitely|100% will|(?<!not )(?<!n't )(guaranteed to|destined to)|(?<!not )(?<!n't )((must|have to) (do|perform) a (ritual|ceremony)|a curse (on|upon) you)|your fate is sealed)/i.test(x);}).join(" ");}).join("\n").trim();}
window.DHToolReading={
 mount:function(opts){
  var kind=opts.kind,result=opts.resultEl,reading=null,fuRef=null,fuRefQ="",fuBusy=false,confirmQ=null,confirmTok2055=null,fuTok2055=null,askBusy1543=false/*kiemKhach2055: xac nhan + ma luot gan phien*/,askSeq1543=0,askCheckingQ1543=null;/*kiemKhach1140 kiemKhach1543: dang xem so du thi khoa + doi chieu nhap hien tai*/function hideReading1412(){for(var i=0;i<result.children.length;i++){var c=result.children[i];if(c.id!=="toolFu"&&c.style.display!=="none"){c.dataset.dhHidden1412="1";c.style.display="none";}}}function showReading1412(){for(var i=0;i<result.children.length;i++){var c=result.children[i];if(c.dataset&&c.dataset.dhHidden1412){delete c.dataset.dhHidden1412;c.style.display="";}}}/*kiemKhach1412: hop 115 an luan cu, het khung hoang khoi phuc*/
  window.addEventListener("storage",function(e){if(e.key&&e.key!=="dhtl_session"&&e.key!=="dhtl_account")return;if(fuTok2055!==null&&token()!==fuTok2055&&!fuBusy){fuRef=null;fuTok2055=null;}if(confirmTok2055!==null&&token()!==confirmTok2055){confirmQ=null;confirmTok2055=null;fuRef=null;fuTok2055=null;var b=document.getElementById("toolFuBox");if(b&&!fuBusy)b.innerHTML='<p class="palmNote">'+tr("acctChangedConfirm")+'</p>';}});/*kiemKhach2055: doi phien tab khac bo xac nhan + ma luot cu*/
  function readingText(){
   if(!reading)return"";
   return[reading.opening,reading.summary]
    .concat(reading.sections.map(function(s){return s.title+": "+s.body;}))
    .concat([reading.closing,reading.question]).join("\n").slice(0,3500);
  }
  function loginBox(q,box){/*kiemKhach0248: hop dang nhap da co san thi cuon toi do, khong ve hop thu hai*/var old=document.querySelector("#toolFu .palmLogin");if(old){try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_fu_pending");}else localStorage.setItem("dhtl_fu_pending"/*riengTu0925*/,JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:kind,lang:(location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi"),ctx:"fu-page:"+location.pathname,ts:Date.now()/*riengTu1141*/}));}catch(e){}/*kiemKhach1508*/old.scrollIntoView({behavior:"smooth",block:"center"});old.style.outline="3px solid #A33E22";setTimeout(function(){old.style.outline="";},2500);return;}
   try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_fu_pending");}else localStorage.setItem("dhtl_fu_pending"/*riengTu0925*/,JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:kind,lang:(location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi"),ctx:"fu-page:"+location.pathname,ts:Date.now()/*riengTu1141*/}));}catch(e){}/*kiemKhach1508*/
   box.innerHTML='<div class="palmLogin"><p><b>'+tr("loginTitle")+'</b></p>'
    +'<p>'+tr((function(){try{return localStorage.getItem("dhtl_guest_nosave")==="1"?"loginBodyNoSave":"loginBody";}catch(e){return "loginBody";}})())+'</p>'/*riengTu1141*/
    +'<a href="'+_wprefixTR+'tai-khoan">'+tr("login")+'</a>'
    +'<a class="alt" href="'+_wprefixTR+'tai-khoan?dang=ky">'+tr("registerGift")+'</a></div>';
   box.scrollIntoView({behavior:"smooth",block:"center"});
  }
  
/*khachThuLuan2115: bo sung tat dinh A/B phia trang khi bai may chu thieu/sai nhan;
  may tinh tien o may, loi thuong, mot cap dau duy nhat neo han + ten ben kia*/
function dhKhongTien2130(story,text){/*doiD2130: A/B khong tien thi khong chen mau tien/van ban/chot tien*/
 story=String(story||"");text=String(text||"");
 if(/triệu|tỷ đồng|lương|thu nhập|góp vốn|góp tiền|đầu tư|cho vay|vay tiền|chi cố định|tiền thuê/i.test(dhBoPhuDinhTien0457(story)))return text;
 var cleanOnly=/Dấu hiệu luận đúng:\s*x\./.test(text);
 /* go khoi bo sung mau tien cua may chu + dau cu + moc chung bay ngay/hai tuan khi con da neu han */
 text=text.split(/\n\n+/).map(function(par){
  return par.split(/(?<=[.!?])\s+/).filter(function(s){
   return !/Thầy chốt lại cho rõ|chốt tiền|tiến thêm tiền|không tiến thêm|văn bản đúng điều kiện|xác nhận bằng văn bản|tin nhắn hoặc văn bản|Dấu hiệu luận (đúng|sai):|ai đỡ, ai cản, ai quyết/i.test(s)
   &&!/chi phí|tốn kém|tiết kiệm được|khoản tiền|tiền mặt|chi tiêu|đầu tư cho/i.test(s)/*tarotChenTaiChinh0446: giu goi y hoc/gia dinh*/
   &&(/đánh giá|tội lỗi|thất vọng/.test(story)||!/sợ mình bị đánh giá|sợ bị đánh giá|cảm giác tội lỗi|nút thắt tâm lý/i.test(s))
   &&!/tiền bạc|ví tiền|đầu tư tài chính|khoản đầu tư|khoản dư|khoản cố định|dự phòng|xuống tiền|giữ tiền trong tay|dư dả|số tiền còn lại|giấy tờ thì con đừng/i.test(s)/*doiD2145b*/
   &&(/sợ/.test(story)||!/con sợ|sợ làm|sợ bản thân/i.test(s));
  }).join(" ");
 }).filter(function(par){return par.trim();}).join("\n\n");
 var han=dhHanChu1530(story); /*tuViNhacHan1530*/
 if(han&&!/bảy ngày|hai tuần/i.test(story))
  text=text.replace(/[^.!?\n]*(sau bảy ngày|trong bảy ngày|bảy ngày tới|sau hai tuần|hai tuần con)[^.!?\n]*[.!?]/gi,"").replace(/[^.!?\n]*Việc cần làm trong tuần này[^.!?\n]*[.!?]/gi,"").replace(/[^.!?\n]*(Tuần này,|Việc nhỏ tuần này)[^.!?\n]*[.!?]/gi,"");/*doiD2145b*/
 text=text.replace(/Người quyết định (?:việc này )?là [^,.\n]+/g,"Người quyết định việc này là con")
          .replace(/người quyết là [^,.\n]+/g,"người quyết là con")
          .replace(/Bài toàn lá nhỏ[^.!?\n]*[.!?]/g,"")
          .replace(/ ?\d*\.? ?Kiểm tra lại ngân sách[^.!?\n]*[.!?]/gi,"")/*doiD2145c*/
          .replace(/vì sợ [^.!?,]{1,30} giận/g,"vì ngại nói thẳng")
          .replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,"\n\n").trim();
 if(cleanOnly||!han)return text;
 var ben=(story.match(/(bạn lớp trưởng|lớp trưởng|mẹ|bố|cha|anh trai|chị gái|em trai|em gái|bạn thân|đồng nghiệp|sếp|cô giáo|thầy giáo)/i)||[])[1]||"người đang chờ con trả lời";
 ben=ben.charAt(0).toLowerCase()+ben.slice(1);
 var chotM=text.match(/chọn đường\s*([AB])|chốt[^.!?\n]*đường\s*([AB])/i);
 var chot=chotM?(chotM[1]||chotM[2]).toUpperCase():"B";
 var conLai=chot==="A"?"B":"A";
 if(!/Thầy chốt/i.test(text))text="Thầy chốt: con chọn đường "+chot+" trước.\n\n"+text;
 var add="Việc con làm xong trước "+han+": con nhắn "+ben+" xác nhận rõ con chọn đường "+chot+", để "+ben+" chủ động sắp xếp phần việc phía ấy; chưa nhắn thì việc vẫn treo, con đừng để qua hạn mới trả lời."
  +"\n\nDấu hiệu luận đúng: trước "+han+", "+ben+" xác nhận lại được lịch và phần việc như con đã kể, nên đường "+chot+" đi được. Dấu hiệu luận sai: trước "+han+", "+ben+" báo lịch hoặc điều kiện đã đổi khác hẳn điều con kể, khi ấy thầy đổi chốt sang đường "+conLai+", con quay lại kể thầy nghe dữ kiện mới."
  +"\n\nĐiều duy nhất làm thầy đổi chốt là dữ kiện mới ấy trước "+han+"; chưa có dữ kiện mới thì con giữ nguyên đường "+chot+"."/*doiD2130b*/
  +"\n\nThầy hỏi con: trước "+han+", "+ben+" đã trả lời rõ chưa, và điều gì mới làm con đổi ý?";
 return text+"\n\n"+add;
}

/*doiA95: the chot tat dinh sau hon, echo du su viec, nguong tien chinh xac, dau dem duoc, viec 3 buoc*/
function dhBoChenTien0446(story,text){/*tarotChenTaiChinh0446: khach khong hoi tien thi bo doan tai chinh tu chen, giu goi y dung chu de*/
 story=String(story||"");text=String(text||"");
 if(/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(dhBoPhuDinhTien0457(story)))return text;
 return text.split(/\n\n+/).map(function(par){
  return par.split(/(?<=[.!?])\s+/).filter(function(s){
   return !/góp vốn|rút vốn|xuống tiền|giữ tiền|tiền dự phòng|khoản tiền|số tiền|văn bản đúng điều kiện|xác nhận bằng văn bản|chưa ký|chưa chuyển tiền|đầu tư tài chính|khoản đầu tư|ngân sách|chi phí|tiền bạc|ví tiền|dự phòng|triệu|học phí|giấy tờ ghi rõ điều đã hứa|đường rút lui/i.test(dhBoPhuDinhTien0457(s));
  }).join(" ");
 }).filter(function(par){return par.trim();}).join("\n\n").trim();
}
/*tarotTren95v4_0602: the ba la tat dinh phia trang - hai duong re theo chot (ca B khoan giam con khong qua nguong + du phong tinh lai theo khoan moi, bo khuon giu dung khoan cu khong qua nguong nho hon; ca A bo khoan da giam khi da duoi nguong), cau neo la giua la lon soi cu the hai phia nguoi/viec/so/han theo nghia rieng tung la lon (cam khuon meta khop so that toi dau hay chi khop loi ru), bo lap ten la thanh nghia, assert cam hai khuon tren + so du phong hai duong khop calc; chi tieng Viet, giac mo/con so khong doi*/
function dhSach95(s){return String(s||"").replace(/\/\*[\s\S]*?\*\//g," ").replace(/\b(?:khachThuLuan|kiemKhach|doi[A-E])\w*/g," ").replace(/\s+/g," ").trim();}
function dhGiay95(t){
 var seg=String(t||"").split("Việc con đang cân nhắc:").pop();
 var head="(?:giấy chứng nhận|giấy đăng ký|giấy phép|giấy hẹn|sổ đỏ|sổ hồng|hợp đồng|bảng dự toán|bảng kê|bản kê|bảng báo giá|bảng giá|báo giá|biên bản|quyết định|thông báo|hoá đơn|hóa đơn|chứng từ|phiếu thu|sổ chi|sổ sách|thư mời|email xác nhận)";
 var re=new RegExp(head+"(?:(?:\\s+[-–])?\\s+(?!(?:và|chưa|đã|thì|rồi|trước|để|kèm|ghi|cho|của|còn|sẽ|mà|khi|nên|nhưng)(?:\\s|$|[.,;]))[0-9A-Za-zÀ-ỹ]+(?:[-–][0-9A-Za-zÀ-ỹ]+)*){0,12}"/*khachThuLuan0058giay*/,"gi");
 var out=[],m;
 while((m=re.exec(seg))!==null){
  var g=dhSach95(m[0]).replace(/\s+(?:rồi|trước|để|kèm|ghi).*$/,"").trim();
  g=g.charAt(0).toLowerCase()+g.slice(1);
  if(g.length>3&&out.indexOf(g)<0)out.push(g);
  if(out.length>=3)break;
 }
 return out;
}
function dhNghiaLa95(name,rev){
 var MAJOR95={"Người Nuôi Dưỡng": ["phần nền lớn lên từ từ", "phần nền cho việc lớn lên từ từ, không ép chín sớm", "phần nền chưa tới nơi", "phần nền chưa tới nơi, việc lớn lên chậm hơn lời hứa và phần đệm của con bị rút trước khi việc kịp đứng"], "Ngọn Tháp Đổ": ["nền cũ đổ, dựng lại", "một nền cũ đổ xuống, phải dựng lại trên giấy tờ và số thật", "nền cũ nứt chưa đổ hẳn", "một nền cũ nứt mà chưa đổ hẳn, chỗ nứt nằm ở giấy tờ chưa đưa đủ, càng trì hoãn càng khó dựng lại"], "Mặt Trời Rõ Ràng": ["rõ ràng dưới nắng", "mọi thứ rõ ràng dưới nắng, giấy tờ đưa ra là thấy hết", "ánh sáng bị che một phần", "ánh sáng bị che một phần, điều tưởng đã rõ lại còn một mục chưa đưa ra giấy"], "Người Giữ Nề Nếp": ["đúng lệ, rõ giấy", "việc phải đi theo giấy tờ đàng hoàng, phần của mỗi người ghi rõ trước khi xuống tiền", "lệ cũ đã chật", "lệ cũ đã chật, cách làm quen thuộc của hai phía không còn vừa việc này, phải đổi cách ghi giấy và cách chia phần cho hợp số thật"], "Người Pha Chế Lại": ["cân lại hai phía", "cân lại cho đều hai phía, chưa dồn hết phần nặng về một bên", "cân lệch một phía", "cân lệch một phía, một phía đang gánh nhiều hơn phía kia, phần nặng chưa về giữa"], "Người Nhìn Ngược": ["xem lại trước khi quyết", "xem lại việc một lần nữa trước khi quyết, chờ thêm dữ kiện", "xem lại quá lâu thành kẹt", "xem lại quá lâu thành kẹt, góc nhìn mới đã có mà chưa dám đổi, quyết định cứ lùi lại"], "Kẻ Khởi Hành": ["bước đầu đi nhẹ", "bước đầu tiên đi nhẹ nhưng phải biết đường lui", "bước đầu đi vội", "bước đầu đi vội, chưa nhìn đường lui đã muốn bước, dễ bước quá phần tiền mình chịu được"], "Sợi Dây Ràng Buộc": ["dây buộc hai phía", "điều đã hứa trói hai phía lại với nhau", "dây lỏng một đầu", "dây lỏng một đầu, điều đã hứa chỉ trói phía con, phía bên kia chưa bị giấy giữ lại"], "Đoạn Cũ Khép Lại": ["cách cũ dừng ở việc cũ", "cách làm cũ phải dừng ở việc cũ, không mang sang việc mới", "cách cũ chưa dừng", "cách cũ chưa dừng, cách làm cũ còn kéo sang việc mới, tiền mới dễ bị việc cũ ăn mòn"], "Người Làm Chủ Việc Mình": ["quyền quyết trong tay", "tay nghề và giấy tờ nằm trong tay người quyết", "quyền quyết chưa trong tay con", "tay nghề có mà quyền quyết chưa nằm trong tay con, giấy tờ và số tiền do phía bên kia cầm"], "Cán Cân Công Bằng": ["hai phía rõ số, rõ hạn", "hai phía phải rõ số, rõ hạn, rõ phần của nhau, lệch một phía là cán nghiêng ngay", "cán cân lệch", "số tiền hai phía bỏ ra và phần được chia chưa cân nhau trên giấy, cán nghiêng về phía con"], "Tiếng Gọi Thức Tỉnh": ["nhìn thẳng số thật mà quyết", "tới lúc nhìn thẳng vào số thật và quyết, không đẩy quyết định qua hạn", "tiếng gọi bị bỏ qua", "tiếng gọi bị bỏ qua, số thật đã rõ mà quyết định cứ bị đẩy lùi"], "Bánh Xe Đổi Vận": ["nhịp việc chuyển chiều", "nhịp việc đang chuyển chiều, phải giữ phần đệm", "nhịp việc quay chậm lại", "nhịp việc quay chậm lại, nhịp việc đang xuống, xuống tiền lúc nhịp xuống là gánh thêm sức nặng"], "Cỗ Xe Tiến Lên": ["đi có hướng", "đi được khi tay lái và đường đi rõ ràng", "mất hướng", "mất hướng, hai phía kéo hai chiều, tiền bỏ vào dễ bị kéo lệch khỏi đường đã hứa"], "Sức Mạnh Mềm": ["giữ việc bằng bền bỉ", "giữ việc bằng sự bền bỉ chứ không ép buộc, không gồng thay giấy tờ", "sức bền bị thử quá mức", "sức bền bị thử quá mức, giữ việc bằng chịu đựng thay vì bằng giấy tờ rõ ràng"]};
 var key=dhSach95(name);
 if(MAJOR95[key])return rev?{ngan:MAJOR95[key][2],nghia:MAJOR95[key][3]}:{ngan:MAJOR95[key][0],nghia:MAJOR95[key][1]};
 var suit=(key.match(/(Gậy|Kiếm|Chén|Tiền)\s*$/)||[])[1]||"";
 var rank=key.replace(/\s*(Gậy|Kiếm|Chén|Tiền)\s*$/,"").trim();
 var SUIT95={"Gậy":["sức làm","sức làm và nhịp việc đang chạy","ở phần sức làm, nhịp việc đang nặng hơn sức con gánh"],"Kiếm":["lời nói và giấy tờ","lời nói, giấy tờ và chỗ phải nói cho rõ","ở phần lời nói và giấy tờ, điều đã hứa chưa nằm trên giấy để con đối chiếu"],"Chén":["người thân","người thân và cách hai phía nói với nhau","ở phần người thân, lời hứa miệng đi trước giấy"],"Tiền":["tiền của","tiền của và phần dự phòng","ở phần tiền của, phần đệm phải giữ nguyên như số đã tính mới yên"]};
 var RANK95={"Át":["khởi đầu","một khởi đầu mới, phần hạt giống của việc", "hạt giống chưa nảy", "hạt giống chưa nảy, khởi đầu bị chậm, tiền bỏ vào sớm chưa sinh được gì"],"Một":["khởi đầu","một khởi đầu mới, phần hạt giống của việc", "hạt giống chưa nảy", "hạt giống chưa nảy, khởi đầu bị chậm, tiền bỏ vào sớm chưa sinh được gì"],"Hai":["hai phía cân nhau","hai phía đang cân nhau, chưa bên nào ngã hẳn", "hai phía chưa ngã hẳn", "hai phía cân nhau mà chưa ngã về phía nào, chỗ quyết nằm ở số và giấy phía bên kia đưa ra"],"Ba":["mở rộng cùng người khác","việc mở rộng ra, có thêm người cùng làm", "mở rộng quá tay", "mở rộng quá tay, thêm người mà phần của mỗi người chưa ghi rõ"],"Bốn":["giữ nền","giữ nền cho chắc, đóng khung lại trước khi đi tiếp", "tiền bị đóng khung một chỗ", "giữ nền quá chặt, tiền bị đóng khung một chỗ, muốn rút ra khi cần lại không rút được"],"Năm":["va chạm, thiếu một phần","chỗ va chạm và một phần còn thiếu", "va chạm thành thiếu hụt", "va chạm thành thiếu hụt, phần thiếu phải gọi đúng tên theo số đã tính"],"Sáu":["chia sẻ, cân lại","chia sẻ và cân lại cho đều hai phía", "cho và nhận lệch nhau", "cho và nhận lệch nhau, phần nhận lại của con chưa ghi rõ ngang phần con bỏ ra"],"Bảy":["kiểm lại chỗ chưa rõ","kiểm lại kỹ, có chỗ chưa rõ phải soi tận nơi", "chỗ chưa rõ bị giấu đi", "chỗ chưa rõ còn nằm ngoài giấy, chưa soi tận nơi được"],"Tám":["nhịp việc đều","nhịp việc chạy đều, làm tới nơi từng bước", "nhịp việc chạy lệch", "nhịp việc chạy lệch, làm nhiều mà tiền hứa không theo kịp nhịp ấy"],"Chín":["gần đủ, giữ phần mình","gần đủ rồi, giữ chắc phần của mình", "gần đủ mà chưa đủ", "gần đủ mà chưa đủ, phần còn thiếu đúng là phần dự phòng con cần giữ"],"Mười":["trọn vòng, gánh cuối chặng","trọn một vòng, gánh nặng nằm ở cuối chặng", "gánh cuối chặng dồn một phía", "gánh nặng cuối chặng dồn hết lên một phía, ôm thêm việc của người khác là quá sức"]};
 var COURT95={"Người Học Việc":["mới vào việc","mới vào việc, cần giấy tờ chỉ đường", "chưa đủ tay nghề", "chưa đủ tay nghề để cầm số tiền lớn, cần giấy tờ chỉ đường mà giấy chưa đủ"],"Người Đưa Tin":["tin tới nhanh","nhịp đi nhanh, lời hứa tới trước giấy tờ", "tin tới vội", "tin tới vội, lời hứa chạy nhanh hơn giấy tờ, nghe tin xong phải kiểm lại trước khi tin"],"Người Giữ Lửa":["giữ nhịp việc","giữ nhịp việc, làm bằng tay thật", "mệt nhịp", "mệt nhịp, việc chạy bằng sức một người, người ấy đuối là việc đứng"],"Người Dẫn Đường":["cầm hướng đi","cầm hướng đi và chịu trách nhiệm cuối", "quyết quá cứng hoặc thiếu quyết", "quyết quá cứng không nghe người, hoặc thiếu quyết để việc trôi qua hạn"],"Người":["người cầm việc","người đang cầm việc, làm bằng tay thật", "người cầm việc chưa cầm chắc giấy tờ", "người cầm việc chưa cầm chắc phần giấy tờ của mình"],"Kỵ sĩ":["người lao tới","người lao tới nhanh, nhịp đi trước giấy tờ", "lao tới quá nhanh", "lao tới quá nhanh, nhịp đi vượt qua giấy tờ, dễ vấp ở mục chưa ghi"],"Hoàng hậu":["người giữ nhịp","người giữ nhịp và giữ phần đệm", "phần đệm giữ không chặt", "phần đệm bị giữ không chặt, tiền dự phòng dễ bị việc khác rút mất"],"Vua":["người quyết","người có quyền quyết và chịu trách nhiệm cuối", "quyền quyết giữ một phía", "người có quyền quyết giữ quyền một phía, phần của con chưa được ghi ngang hàng"]};
 var s=SUIT95[suit],r=RANK95[rank];
 if(s&&r)return rev?{ngan:r[2]+" ở phần "+s[0],nghia:r[3]+", "+s[2]}:{ngan:r[0]+" ở phần "+s[0],nghia:r[1]+", đặt vào phần "+s[1]};
 var ck=Object.keys(COURT95).filter(function(k){return rank.indexOf(k)===0;}).sort(function(a,b){return b.length-a.length;})[0];
 if(s&&ck)return rev?{ngan:COURT95[ck][2]+" ở phần "+s[0],nghia:COURT95[ck][3]+", "+s[2]}:{ngan:COURT95[ck][0]+" ở phần "+s[0],nghia:COURT95[ck][1]+", đặt vào phần "+s[1]};
 if(s)return rev?{ngan:"phần "+s[0]+" đang lệch",nghia:s[2]+" của việc này"}:{ngan:"phần "+s[0],nghia:"phần "+s[1]+" của việc này"};
 var KEY95=[["Trăng","ánh sáng chưa rõ","ánh sáng chưa rõ, còn điều khuất phải đưa ra giấy mới thấy","ánh sáng mờ hơn","ánh sáng mờ hơn, điều khuất chưa đưa ra được, quyết lúc này là quyết trong tối"],["Sao","ánh sáng dẫn đường","hướng đi có nhưng phải đi từng bước chắc","ánh sáng dẫn đường bị che","ánh sáng dẫn đường bị che, hướng đi chưa rõ, đi tiếp dễ lạc khỏi số đã tính"],["Đèn","soi kỹ từng mục","soi kỹ từng mục giấy trước khi gật đầu","soi chưa tới mục quan trọng","soi chưa tới mục giấy quan trọng nhất, chỗ tối nằm đúng ở điều đã hứa"],["Ẩn","soi kỹ một mình","soi kỹ một mình trước khi quyết, không vội theo lời rủ","soi một mình quá lâu","soi kỹ một mình quá lâu, dữ kiện đã đủ mà quyết định cứ lùi lại"],["Đôi","hai người một việc","hai người cùng một việc, phần của mỗi người phải ghi rõ","hai người phần lệch nhau","hai người một việc mà phần mỗi người lệch nhau, phía con gánh nặng hơn trên giấy"],["Lứa","hai người một việc","hai người cùng một việc, phần của mỗi người phải ghi rõ","hai người phần lệch nhau","hai người một việc mà phần mỗi người lệch nhau, phía con gánh nặng hơn trên giấy"],["Vòng","trọn một vòng","trọn một vòng việc, khép lại cho đủ giấy rồi mới mở vòng mới","vòng việc chưa khép","vòng việc chưa khép, mở vòng mới lúc vòng cũ còn thiếu giấy là chồng rủi ro lên nhau"],["Giới","trọn một vòng","trọn một vòng việc, khép lại cho đủ giấy rồi mới mở vòng mới","vòng việc chưa khép","vòng việc chưa khép, mở vòng mới lúc vòng cũ còn thiếu giấy là chồng rủi ro lên nhau"],["Nữ","người giữ phần lặng","phần lặng của việc, điều chưa nói ra phải ghi thành giấy","phần lặng bị giấu kỹ","phần lặng bị giấu kỹ hơn, điều chưa nói ra chính là điều cần ghi thành giấy nhất"],["Chúa","người quyết","người có quyền quyết và chịu trách nhiệm cuối","quyền quyết giữ một phía","người có quyền quyết giữ quyền một phía, phần của con chưa được ghi ngang hàng"],["Vua","người quyết","người có quyền quyết và chịu trách nhiệm cuối","quyền quyết giữ một phía","người có quyền quyết giữ quyền một phía, phần của con chưa được ghi ngang hàng"],["Tháp","nền cũ đổ, dựng lại","một nền cũ đổ xuống, phải dựng lại trên giấy tờ và số thật","nền cũ nứt chưa đổ hẳn","một nền cũ nứt mà chưa đổ hẳn, chỗ nứt nằm ở giấy tờ chưa đưa đủ, càng trì hoãn càng khó dựng lại"],["Xe","đi có hướng","đi được khi tay lái và đường đi rõ ràng","mất hướng","mất hướng, hai phía kéo hai chiều, tiền bỏ vào dễ bị kéo lệch khỏi đường đã hứa"],["Dây","dây buộc hai phía","điều đã hứa trói hai phía lại với nhau","dây lỏng một đầu","dây lỏng một đầu, điều đã hứa chỉ trói phía con, phía bên kia chưa bị giấy giữ lại"],["Cân","hai phía rõ số, rõ hạn","hai phía phải rõ số, rõ hạn, rõ phần của nhau, lệch một phía là cán nghiêng ngay","cán cân lệch","số tiền hai phía bỏ ra và phần được chia chưa cân nhau trên giấy, cán nghiêng về phía con"]];
 for(var ki=0;ki<KEY95.length;ki++){if(key.indexOf(KEY95[ki][0])>=0)return rev?{ngan:KEY95[ki][3],nghia:KEY95[ki][4]}:{ngan:KEY95[ki][1],nghia:KEY95[ki][2]};}
 return rev?{ngan:"hình lá "+key.toLowerCase()+" đang lệch",nghia:"hình lá này soi đúng chỗ lệch trong việc con kể, thầy đối chiếu bằng giấy tờ và số tiền thật"}:{ngan:"hình lá "+key.toLowerCase(),nghia:"hình lá này soi đúng việc con kể, thầy đối chiếu bằng giấy tờ và số tiền thật"};
}
function cardsMid95(ctx){return ctx.cards&&ctx.cards[1]?ctx.cards[1][0]:"";}
function dhAssertBaLa95(text,ctx){
 var v=[],x=String(text||"");
 if(/\/\*|\*\/|##|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*/.test(x))v.push("marker");
 if(/hào (dương|âm|động)|sinh đạo|tâm đạo|trí đạo|gò cái|định mệnh đã|số phận đã định|cung \d|cửa (Sinh|Khai|Hưu|Thương|Đỗ|Cảnh|Tử|Kinh)\b/.test(x))v.push("thuat-ngu");
 if(/Thầy ngồi xuống cùng con|rót thêm một chén trà|đặt chén trà|gặp cao nhân|lập đại công|lòng con cứ thấp thỏm|lá xuôi cho thấy việc đang đi theo chiều của nó|lá ngược ở giữa cho thấy chỗ khuất chưa mở/.test(x))v.push("generic");
 if(/lá (xuôi|ngược) ở (đầu|giữa|cuối)|phần ấy đang bị chặn hoặc chưa rõ|củng cố chốt|đi cùng chiều chốt|mở được chỗ khuất khi|nhắc con giữ chắc phần dự phòng|giấy thiếu một trong ba mục|giấy đủ ba mục|đưa đủ giấy ghi rõ ba mục|yên tâm đi đường B/.test(x))v.push("khuon-vi-tri");
 if(/Điều đã hứa lá này soi là|đã nằm trên giấy chưa, hay mới là lời hứa miệng|phần còn thiếu đúng là phần dự phòng|điều nói ra chưa khớp điều ghi xuống|đổi cách ghi giấy cho khớp|đường rút lui trong giấy ghi|giấy tờ đưa đủ và phần ghi rõ ba mục/.test(x))v.push("khuon-la-giua-lap-y");
 ["ở phần sức làm","ở phần lời nói và giấy tờ","ở phần người thân","ở phần tiền của"].forEach(function(ph){
  if(x.split(ph).length-1>2)v.push("cum-chat-lap:"+ph);});
 if((x.match(/giấy tờ/g)||[]).length>6)v.push("lap-giay-to");
 if((x.match(/ba mục/g)||[]).length>5)v.push("lap-ba-muc");
 if(/khớp số thật|tới đâu, hay chỉ khớp lời rủ|chỉ khớp lời rủ của/.test(x))v.push("khuon-meta-la-giua");
 if(/trước trước ngày/.test(x))v.push("lap-truoc-ngay");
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
 var _mid=cardsMid95(ctx);
 if(_mid&&!/(Gậy|Kiếm|Chén|Tiền)\s*$/.test(_mid)){
  var _lg=x.slice(x.indexOf("Lá giữa"),x.indexOf("Lá cuối")>0?x.indexOf("Lá cuối"):x.length);
  if(_lg.indexOf(ctx.ben)<0||_lg.indexOf(ctx.viec)<0)v.push("neo-la-lon-thieu-nguoi-viec");
  if(_lg.indexOf(ctx.gopTxt+" triệu")<0&&_lg.indexOf(ctx.conLaiTxt+" triệu")<0)v.push("neo-la-lon-thieu-so");
  if(ctx.han&&_lg.indexOf(ctx.han)<0)v.push("neo-la-lon-thieu-han");
 }
 if(ctx.sugsTxt&&/yên tâm đi đường B|phần ấy đang bị chặn|củng cố chốt/.test(ctx.sugsTxt))v.push("sugs-khuon");
 var _ds=x.slice(x.indexOf("Dấu hiệu luận sai:"));
 _ds=_ds.slice(0,_ds.indexOf("Việc con làm tiếp")>0?_ds.indexOf("Việc con làm tiếp"):_ds.length);
 if(_ds.indexOf(ctx.ben)<0)v.push("dau-sai-thieu-ben-kia");
 ctx.giay.forEach(function(g){if(_ds.indexOf(g)<0)v.push("dau-sai-thieu-giay:"+g);});
 var _dk=x.slice(x.indexOf("Điều kiện duy nhất"));
 _dk=_dk.slice(0,_dk.indexOf("Dấu hiệu luận đúng:")>0?_dk.indexOf("Dấu hiệu luận đúng:"):_dk.length);
 if(ctx.chot==="B"&&ctx.gop>ctx.muc){
  if(_dk.indexOf("số tiền "+ctx.gopTxt+" triệu con bỏ ra")>=0)v.push("dieu-kien-B-so-cu");
  if(_dk.indexOf(ctx.mucTxt+" triệu con bỏ ra")<0)v.push("dieu-kien-B-thieu-so-moi");
  if(ctx.huaMoiTxt&&_dk.indexOf(ctx.huaMoiTxt+" triệu "+(ctx.huaKyTxt||"mỗi tháng"))<0)v.push("dieu-kien-B-thieu-muc-chia-moi");
 }
 if(/muốn giúp|sợ mất tiền|làm hài lòng|gồng mình|cả nể|lo âu|chăm người quên mình|ôm đồm|phân tâm|bao dung|tính cách|con là người|bản năng phòng thủ|cơ thể đang cảnh báo/.test(x))v.push("gan-tam-ly");
 if((x.match(/Thầy chốt:/g)||[]).length!==1)v.push("mot-chot");
 if((x.match(/Điều kiện duy nhất/g)||[]).length!==1)v.push("mot-dieu-kien");
 if((x.match(/Dấu hiệu luận đúng:/g)||[]).length!==1||(x.match(/Dấu hiệu luận sai:/g)||[]).length!==1)v.push("mot-cap-dau");
 var opp=ctx.chot==="A"?"B":"A";
 if(new RegExp("chọn đường "+opp+" trước").test(x))v.push("than-nguoc-chot");
 var unc=x.split(/(?<=[.!?])\s+/).filter(function(s){return /không chắc/.test(s);});
 if(unc.length!==1||!/100%/.test(unc[0]||""))v.push("mot-cau-khong-chac");
 if(x.indexOf("Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.")<0)v.push("dong-ai");
 if(ctx.ten&&x.indexOf(ctx.ten)<0)v.push("ten-khach");
 if((x.split(ctx.ben).length-1)<3)v.push("ben-kia-3");
 if(ctx.han&&(x.split(ctx.han).length-1)<3)v.push("han-3");
 ctx.giay.forEach(function(g){if(/\s+và\s+(giấy|bảng|bản|sổ|hợp đồng|biên bản|báo giá)/.test(g))v.push("giay-gop:"+g);
  var _storyLow95=String(ctx.story||"").toLowerCase();if(_storyLow95.indexOf(g.toLowerCase())<0)v.push("giay-khong-nguyen-van:"+g);if(_storyLow95.indexOf(g.toLowerCase()+"-")>=0||_storyLow95.indexOf(g.toLowerCase()+"–")>=0)v.push("giay-cat-gach-noi:"+g);/*giacMoConSoTren95v2_0640g*/
  var n=x.split(g).length-1;
  if(n<3||n>5)v.push("giay-count:"+g+"="+n);
  ["Điều kiện duy nhất","Dấu hiệu luận đúng:","Việc con làm tiếp"].forEach(function(mark){
   var i=x.indexOf(mark);var seg=i<0?"":x.slice(i,i+700);
   if(seg.indexOf(g)<0)v.push("giay-thieu-cho:"+mark);
  });
 });
 ctx.cards.forEach(function(c){if(x.indexOf(c[0])<0)v.push("ten-la:"+c[0]);});
 var dates=x.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
 dates.forEach(function(d){if(ctx.story.indexOf(d)<0&&d!==ctx.ngayNhac)v.push("moc-bia:"+d);});
 var sents=x.split(/(?<=[.!?])\s+/).map(function(s){return s.trim().toLowerCase();}).filter(function(s){return s.length>40;});
 var seen={};sents.forEach(function(s){if(seen[s])v.push("cau-lap");seen[s]=1;});
 if(/chắc chắn sẽ|nhất định sẽ|100%\s*(sẽ|chắc)/.test(x))v.push("phan-chac");
 return v;
}
function dhTheBaLa95(story,cards){
 if(typeof _worldTR!=="undefined"&&_worldTR!=="vi")return null;
 var t=String(story||"");
 if(!/(đường\s*a|a\s*là|a\s*:)/i.test(t)||!/(đường\s*b|b\s*là|b\s*:)/i.test(t))return null;
 if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(dhBoPhuDinhTien0457(t)))return null;
 if(!cards||cards.length<3)return null;
 var s=" "+t.toLowerCase()+" ";
 function num(re){var m=s.match(re);if(!m)return 0;var v=String(m[m.length-1]);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function fmt(x){return String(Math.round(x*10)/10).replace(".",",");}
 function defOf(X){var m=t.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:)\\s*(?:là|:)?\\s*([^.;]+)","i"));
  if(!m)return"";var d=dhSach95(m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:).*$/i,""));
  return d.length>140?"":d;}
 var defA=defOf("A"),defB=defOf("B");
 var danh=num(/(?:để dành|dành được|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có|khoản dành)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var gop=0;{var _da0538=(defA||"").toLowerCase().match(/(?:góp|đóng(?!\s*(?:gói|hộp|chai|thùng|bao|túi|lon|kiện))|hùn(?: vốn)?|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);if(_da0538)gop=parseFloat(_da0538[1].replace(",","."));} if(!gop)gop=num(/(?:hùn vốn|hùn|góp vốn|góp|đóng(?!\s*(?:gói|hộp|chai|thùng|bao|túi|lon|kiện))|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);/*khachThuLuan0538dongGoi*/
 if(!danh||!gop)return null;
 var luong=num(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var luongNhan=/thu nhập/.test(s)&&!/lương/.test(s)?"thu nhập":"lương";
 var chi=num(/chi cố định[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);var tenChi="chi cố định";
 if(!chi){chi=num(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà|nhà con thuê)[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);tenChi=/thuê/.test(s)?"tiền thuê nhà":"tiền nhà";}
 var _hp1314=dhHuaTra1314(s);
 if(_hp1314&&!dhHuaHopLe1314(_hp1314,gop)&&!(typeof kind!=="undefined"&&kind==="nha"))return null; /*tuViHoanVon1314: thieu ky/ai tra/so mo ho hoac mot lan nho hon gop thi khong chot A/B theo so dien bua*/
 var hua=_hp1314&&_hp1314.amount?_hp1314.amount:0;
 var huaKyTxt=_hp1314&&_hp1314.label?_hp1314.label:"mỗi tháng";
 var huaThangEq=_hp1314?_hp1314.monthlyEq:0;
 var huaMotLanDu=!!(_hp1314&&_hp1314.period==="once"&&hua>=gop);
 var huaNhan=/hứa\s*chia|mỗi tháng chia|chia[^.;]*triệu\s*(?:\/|một|mỗi)/.test(s)&&!/hứa\s*trả/.test(s)?"chia":"trả";
 var batDau=(t.match(/(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/i)||["",""])[1];
 var ben=((t.match(/(em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|đồng nghiệp|người quen|cậu|mợ|dì|chú|bác)/i)||["","phía bên kia"])[1]).toLowerCase();
 var han=dhHanChu1530(t)||""; /*tuViNhacHan1530: mot bo trich han chu/so co guard, khong fallback ngay cuoi*/
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var tenM=t.match(/(?:Con là|con là|Tên con là|con tên là|Con tên)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*[,，]/);
 var ten=tenM?dhSach95(tenM[1]):"";
 if(/^(Con|Thầy|Đường|Việc)$/.test(ten))ten="";
 var tuoi=(t.match(/(\d{1,2})\s*tuổi/)||["",""])[1];
 var viecM=t.match(/(?:mở|kinh doanh|làm|đầu tư vào|góp vốn vào)\s+([^.,;]{3,50}?)(?:\s+cùng\s|\s+với\s|\s+hứa|,|\.|$)/i);
 var viec=viecM?dhSach95(viecM[1]).replace(/\s+(?:cùng|với)\s+.*$/,""):"việc con kể";
 if(viec.length>50)viec="việc con kể";
 var giay=dhGiay95(t);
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
 var echo=(ten?ten+(tuoi?", "+tuoi+" tuổi":""):"Con kể rõ việc này"+(tuoi?", con "+tuoi+" tuổi":""))+", việc là "+viec+" cùng "+ben
  +(batDau?", tiền hứa "+huaNhan+" bắt đầu từ tháng "+batDau:"")+".";
 var tinh=" Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(gop)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, còn lại "+fmt(conLai)+" triệu, tức khoảng "+fmt(100-tyLe)+"%"
  +(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+tenChi+" "+fmt(chi)+" triệu mỗi tháng":"")
  +(du?". "+luongNhan.charAt(0).toUpperCase()+luongNhan.slice(1)+" "+fmt(luong)+" triệu mỗi tháng trừ "+tenChi+" còn dư "+fmt(du)+" triệu mỗi tháng trước các chi khác con chưa kể, nên nếu mất khoản "+fmt(gop)+" triệu, con phải dành lại khoảng "+fmt(gayLai)+" tháng phần dư ấy mới bù đủ":"")
  +(hua?(huaMotLanDu?"; số hứa "+huaNhan+" "+fmt(hua)+" triệu một lần"+(batDau?" kể từ tháng "+batDau:"")+", nhận đủ một lần ấy là hoàn đủ vốn góp, và tiền hứa ấy chưa về tay con trước hạn con phải trả lời, chưa tính là tiền đã có":"; số hứa "+huaNhan+" "+fmt(hua)+" triệu "+huaKyTxt+(batDau?" kể từ tháng "+batDau:"")+" phải khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn, và tiền hứa ấy chưa về tay con trước hạn con phải trả lời, chưa tính là tiền đã có"):"")
  +(chi?"; mức xuống tiền giữ được cả nửa khoản dành lẫn mười hai tháng "+tenChi+" là không quá "+fmt(mucAnToan)+" triệu":"")+".";
 var lyDo=chot==="A"?"Khoản này không quá nửa tiền con dành, phần dự phòng còn đủ mười hai tháng "+tenChi+" và số hứa "+huaNhan+(huaMotLanDu?" một lần nhận đủ là hoàn đủ vốn":" hoàn vốn trong khoảng "+fmt(hoanVon)+" tháng")+", nên đường A đi được; con chỉ chuyển tiền sau khi đối chiếu đủ điều kiện duy nhất ở dưới."
  :quaNua?"Khoản này đã quá nửa tiền con dành ("+fmt(tyLe)+"%), một lần xuống tiền là con mất phần đệm lớn nhất của mình; việc có thuận cũng không bù được chỗ này, nên thầy giữ con ở đường B."
  :thieuDu?"Tiền còn lại sau khi xuống tiền chưa đủ mười hai tháng "+tenChi+", nhà con chưa có đệm an toàn để mạo hiểm, nên thầy giữ con ở đường B."
  :hoanDai?"Số hứa "+huaNhan+" quá nhỏ so với khoản con bỏ ra, tiền của con nằm lâu mới hoàn vốn, phần rủi ro dồn về phía con, nên thầy giữ con ở đường B."
  :"Số con kể chưa đủ chắc để xuống tiền lúc này, con giữ tiền và chờ giấy rõ hơn, nên thầy giữ con ở đường B.";
 var p1="Thầy chốt: con chọn đường "+chot+" trước"+(defChot?" ("+defChot+")":"")+". "+echo+tinh+" "+lyDo
  +" Người quyết là con, thầy chốt theo đúng số con kể.";
 var posTen=["việc lúc này","điều còn khuất","hướng đi"];
 var CHAT95={"Gậy":"sức làm","Kiếm":"lời nói và giấy tờ","Chén":"người thân","Tiền":"tiền của"};
 var _chatDaNoi={};
 var ngs=cards.slice(0,3).map(function(c){
  var ng=dhNghiaLa95(c[0],c[1]==="ngược");
  if(ng.nghia.indexOf("phần còn thiếu đúng là phần dự phòng con cần giữ")>=0){
   ng={ngan:ng.ngan,nghia:ng.nghia.replace("phần còn thiếu đúng là phần dự phòng con cần giữ",
    thangDu>=12?"phần còn thiếu nằm ở giấy tờ chưa đưa đủ, không nằm ở dự phòng "+fmt(conLai)+" triệu con còn giữ ("+fmt(thangDu)+" tháng "+tenChi+")"
               :"phần còn thiếu nằm ở dự phòng còn lại "+fmt(conLai)+" triệu, chưa đủ mười hai tháng "+tenChi)};
  }
  var _sm=String(c[0]).match(/(Gậy|Kiếm|Chén|Tiền)\s*$/);
  var _chat=_sm?CHAT95[_sm[1]]:"";
  if(_chat){
   if(_chatDaNoi[_chat]){
    ng={ngan:ng.ngan.replace(" ở phần "+_chat,""),
        nghia:ng.nghia.replace(/, (?:đặt vào phần|ở phần) [^,]+(?:, [^,]+)?$/,"")};
   }else _chatDaNoi[_chat]=1;
  }
  return ng;
 });
 function neoGiua95(c,ng){
  var rev=c[1]==="ngược";
  var _sm=String(c[0]).match(/(Gậy|Kiếm|Chén|Tiền)\s*$/);
  var suit=_sm?_sm[1]:"";
  var hoi;
  if(suit==="Gậy")hoi=rev?"nhịp làm của "+ben+" cho "+viec+" đang lệch ở đâu, và chỗ lệch ấy có gỡ xong "+moc+" không"
                          :"nhịp làm thật của "+ben+" cho "+viec+" có theo kịp khoản "+fmt(gop)+" triệu "+moc+" không, hay nhịp việc mới chạy trên lời rủ";
  else if(suit==="Kiếm")hoi=rev?"điều "+ben+" hứa về "+viec+" còn nằm ngoài giấy ở mục nào, và mục ấy có đưa ra được "+moc+" không"
                          :"điều "+ben+" nói về "+viec+" đã ghi xuống giấy để con đối chiếu "+moc+" chưa";
  else if(suit==="Chén")hoi=rev?"cách "+ben+" nói với con về "+viec+" đang lệch ở phần của ai, phần con bỏ ra "+fmt(gop)+" triệu đã rõ mà phần bên kia chưa rõ ở đâu"
                          :"cách "+ben+" nói với con về "+viec+" đã rõ phần của mỗi người chưa, hay mới rõ phần con bỏ ra "+fmt(gop)+" triệu";
  else if(suit==="Tiền")hoi=rev?"khoản "+fmt(gop)+" triệu đặt vào "+viec+" rút dự phòng còn lại "+fmt(conLai)+" triệu xuống còn bao nhiêu tháng "+tenChi+", và mức ấy con có chịu được không"
                          :"khoản "+fmt(gop)+" triệu đặt vào "+viec+" có làm mỏng dự phòng còn lại "+fmt(conLai)+" triệu của con không, hay phần đệm ấy vẫn nguyên như đã tính";
  else{
   var _ten95=ten||"con";
   var _giam95=gop>mucAnToan?"giảm khoản về không quá "+fmt(mucAnToan)+" triệu":"giữ khoản đúng "+fmt(gop)+" triệu";
   var _duMoi95=fmt(danh-Math.min(gop,mucAnToan));
   var LON95={
   "Người Nuôi Dưỡng":[rev?"phần nền nào của "+viec+" còn chưa tới nơi mà khoản "+fmt(gop)+" triệu đã phải xuống "+moc+", và dự phòng "+fmt(conLai)+" triệu có bị rút thay cho phần nền ấy không":"phần nền của "+viec+" cùng "+ben+" đã tới đâu rồi, khoản "+fmt(gop)+" triệu đặt vào lúc này có rút mất dự phòng "+fmt(conLai)+" triệu trước khi việc kịp đứng không, và "+ben+" đưa giấy rõ phần nền ấy "+moc+" không"],
   "Ngọn Tháp Đổ":[rev?"chỗ nứt nào trong "+viec+" còn chưa đổ hẳn mà "+ben+" vẫn rủ con đặt "+fmt(gop)+" triệu vào "+moc+", và dự phòng "+fmt(conLai)+" triệu có phải gánh chỗ nứt ấy không":"nền cũ nào trong "+viec+" cùng "+ben+" phải đổ hẳn "+moc+" thì khoản "+fmt(gop)+" triệu mới không dựng trên nền nứt, và giấy nào chứng nền mới đã rõ số"],
   "Mặt Trời Rõ Ràng":[rev?"phần nào của "+viec+" bị che mà "+ben+" chưa đưa ra giấy, và con có phải quyết khoản "+fmt(gop)+" triệu "+moc+" khi phần ấy còn khuất không":"mục nào trong "+viec+" cùng "+ben+" đã rõ rồi, mục nào còn nằm ngoài giấy, và mục còn khuất ấy có đưa ra được "+moc+" không trước khi con đặt "+fmt(gop)+" triệu"],
   "Người Giữ Nề Nếp":[rev?"cách ghi giấy cũ của "+ben+" chật ở đâu trong "+viec+", và cách ghi mới có ghi rõ phần của "+_ten95+" "+fmt(gop)+" triệu với phần của "+ben+" "+moc+" không":"lệ giấy nào của "+viec+" "+ben+" phải làm đúng "+moc+" — phần của "+_ten95+" "+fmt(gop)+" triệu và phần của "+ben+" ghi ngang nhau chưa, hay lệ chỉ buộc phía con"],
   "Người Pha Chế Lại":[rev?"cân đang lệch về phía nào trong "+viec+": "+_ten95+" gánh khoản "+fmt(gop)+" triệu còn "+ben+" gánh phần nào, và chỗ lệch ấy có cân lại được "+moc+" không":"cân khoản "+fmt(gop)+" triệu của "+_ten95+" với dự phòng "+fmt(conLai)+" triệu còn lại, và phần của "+_ten95+" với phần của "+ben+" trong "+viec+" — phía nào nhường "+moc+", "+ben+" "+_giam95+" hay rõ phần ghi của "+ben+", để hai phía đều nhau"],
   "Người Nhìn Ngược":[rev?"góc nhìn mới về "+viec+" đã rõ ở đâu rồi mà quyết định về khoản "+fmt(gop)+" triệu vẫn lùi qua "+moc+", và "+ben+" còn giữ dữ kiện nào chưa đưa":"xem lại "+viec+" cùng "+ben+" một lần nữa thì dữ kiện nào còn thiếu "+moc+", và dữ kiện ấy có đổi được khoản "+fmt(gop)+" triệu con sắp đặt không"],
   "Kẻ Khởi Hành":[rev?"bước đầu vào "+viec+" có đi vội qua đường lui không, khoản "+fmt(gop)+" triệu đặt "+moc+" thì con rút lại bằng cách nào nếu "+ben+" chưa rõ giấy":"bước đầu vào "+viec+" cùng "+ben+" đi nhẹ tới đâu thì con còn đường lui, khoản "+fmt(gop)+" triệu xuống một lần hay chia đợt sau khi giấy rõ "+moc],
   "Sợi Dây Ràng Buộc":[rev?"đầu dây phía "+ben+" lỏng ở mục nào trong "+viec+", phần của "+_ten95+" "+fmt(gop)+" triệu đã rõ mà phần của "+ben+" chưa bị giấy giữ ở đâu "+moc:"điều "+ben+" hứa trong "+viec+" trói "+ben+" lại bằng giấy nào, hay mới trói con ở khoản "+fmt(gop)+" triệu, và giấy ấy có đủ "+moc+" không"],
   "Đoạn Cũ Khép Lại":[rev?"việc cũ nào còn kéo sang "+viec+", tiền "+fmt(gop)+" triệu của con có bị việc cũ ăn mòn "+moc+" không, "+ben+" ghi rõ chỗ tách hai việc ở đâu":"cách làm cũ nào của "+ben+" phải dừng hẳn trước khi con đặt "+fmt(gop)+" triệu vào "+viec+", và cách mới ghi rõ phần hai phía "+moc+" không"],
   "Người Làm Chủ Việc Mình":[rev?"tay nghề của con có mà quyền quyết khoản "+fmt(gop)+" triệu chưa nằm trong tay con ở chỗ nào, "+ben+" cầm giấy nào mà con chưa được xem "+moc:"quyền quyết trong "+viec+" nằm trong tay ai khi con đặt "+fmt(gop)+" triệu, giấy tờ và số tiền do "+ben+" cầm hay con cầm, và quyền ấy ghi rõ "+moc+" không"],
   "Cán Cân Công Bằng":[rev?"cán đang nghiêng về phía con ở số nào — khoản "+fmt(gop)+" triệu so với phần "+ben+" bỏ ra trong "+viec+" — và "+ben+" có cân lại bằng cách "+_giam95+" "+moc+" không":"hai phía của "+viec+" đã rõ số chưa: con "+fmt(gop)+" triệu, dự phòng còn "+fmt(conLai)+" triệu, phần "+ben+" bỏ ra và phần "+ben+" chia ghi ở đâu, lệch phía nào thì cán nghiêng "+moc],
   "Tiếng Gọi Thức Tỉnh":[rev?"việc quyết "+viec+" bị đẩy lùi ở đâu, con chờ "+ben+" đưa giấy nào "+moc+" thì mới đặt "+fmt(gop)+" triệu được":"số thật của "+viec+" đã rõ tới đâu rồi — khoản "+fmt(gop)+" triệu, dự phòng "+fmt(conLai)+" triệu — mà quyết định vẫn bị đẩy qua "+moc+", "+ben+" còn thiếu giấy nào để con quyết ngay"],
   "Bánh Xe Đổi Vận":[rev?"nhịp "+viec+" quay chậm ở đâu, xuống "+fmt(gop)+" triệu lúc này có phải gánh thêm sức nặng "+moc+" không, "+ben+" chứng nhịp việc bằng giấy nào":"nhịp "+viec+" cùng "+ben+" đang chuyển chiều lên hay xuống, khoản "+fmt(gop)+" triệu đặt vào lúc nhịp ấy có làm mỏng dự phòng "+fmt(conLai)+" triệu không, và nhịp mới có rõ giấy "+moc+" không"],
   "Cỗ Xe Tiến Lên":[rev?"hai phía kéo "+viec+" về hai chiều ở đâu, khoản "+fmt(gop)+" triệu có bị kéo lệch khỏi điều "+ben+" hứa "+moc+" không":"hướng đi của "+viec+" rõ tới đâu, tay lái nằm ở "+ben+" hay ở con khi con đặt "+fmt(gop)+" triệu, và đường đi ấy ghi rõ "+moc+" không"],
   "Sức Mạnh Mềm":[rev?"sức bền của con bị thử quá mức ở đâu trong "+viec+", khoản "+fmt(gop)+" triệu có đang thay cho giấy tờ "+ben+" chưa đưa "+moc+" không":"giữ "+viec+" bằng bền bỉ tới đâu thì đủ, chỗ nào phải bằng giấy rõ ràng thay vì con chịu đựng, và "+ben+" đưa giấy ấy "+moc+" không trước khi con đặt "+fmt(gop)+" triệu"]
   };
   var _key95=dhSach95(c[0]);
   if(LON95[_key95])hoi=LON95[_key95][0];
   else if(/Trăng/.test(_key95))hoi=rev?"điều khuất nào trong "+viec+" "+ben+" chưa đưa ra được "+moc+", và con có phải đặt "+fmt(gop)+" triệu khi điều ấy còn tối không":"điều khuất nào trong "+viec+" cùng "+ben+" phải đưa ra giấy "+moc+" thì khoản "+fmt(gop)+" triệu của con mới quyết trong sáng được";
   else if(/Sao/.test(_key95))hoi=rev?"hướng đi của "+viec+" bị che ở đâu, "+ben+" chứng hướng ấy bằng giấy nào "+moc+" thì con mới đặt "+fmt(gop)+" triệu":"hướng đi của "+viec+" cùng "+ben+" đã rõ từng bước chưa, bước đầu con đặt "+fmt(gop)+" triệu có giữ được dự phòng "+fmt(conLai)+" triệu không, và giấy chứng hướng ấy đủ "+moc+" không";
   else if(/Đèn/.test(_key95))hoi=rev?"mục giấy quan trọng nhất của "+viec+" còn tối ở đâu, "+ben+" đưa mục ấy ra "+moc+" không trước khi con đặt "+fmt(gop)+" triệu":"mục giấy nào của "+viec+" cùng "+ben+" đã soi kỹ rồi, mục nào chưa soi tới, và mục chưa soi ấy có rõ "+moc+" không khi con sắp đặt "+fmt(gop)+" triệu";
   else if(/Ẩn/.test(_key95))hoi=rev?"con soi kỹ "+viec+" một mình đã đủ dữ kiện chưa, hay còn chờ "+ben+" đưa giấy nào "+moc+" thì mới quyết khoản "+fmt(gop)+" triệu":"con soi kỹ "+viec+" cùng "+ben+" một mình trước khi quyết thì số nào còn thiếu — khoản "+fmt(gop)+" triệu, dự phòng "+fmt(conLai)+" triệu — và "+ben+" bổ sung số ấy "+moc+" không";
   else if(/Đôi|Lứa/.test(_key95))hoi=rev?"phần của "+_ten95+" và phần của "+ben+" trong "+viec+" lệch nhau ở đâu, con gánh "+fmt(gop)+" triệu còn "+ben+" gánh phần nào "+moc:"phần của "+_ten95+" "+fmt(gop)+" triệu và phần của "+ben+" trong "+viec+" ghi rõ ngang nhau chưa, hay mới rõ phần con "+moc;
   else if(/Vòng|Giới/.test(_key95))hoi=rev?"vòng việc cũ nào của "+ben+" chưa khép mà đã mở sang "+viec+", khoản "+fmt(gop)+" triệu của con có chồng rủi ro lên vòng cũ "+moc+" không":"vòng "+viec+" cùng "+ben+" khép lại cho đủ giấy rồi mới mở vòng mới ở đâu, khoản "+fmt(gop)+" triệu đặt vào có giữ dự phòng "+fmt(conLai)+" triệu không, và giấy khép vòng đủ "+moc+" không";
   else if(/Nữ/.test(_key95))hoi=rev?"phần lặng nào trong "+viec+" bị giấu kỹ hơn, điều "+ben+" chưa nói ra có phải điều cần ghi thành giấy nhất "+moc+" không khi con sắp đặt "+fmt(gop)+" triệu":"điều chưa nói ra trong "+viec+" cùng "+ben+" phải ghi thành giấy ở mục nào "+moc+", để khoản "+fmt(gop)+" triệu của con không quyết trên phần lặng";
   else if(/Chúa|Vua/.test(_key95))hoi=rev?"quyền quyết trong "+viec+" giữ một phía ở đâu, phần của "+_ten95+" "+fmt(gop)+" triệu chưa được ghi ngang hàng với phần của "+ben+" "+moc+" ở mục nào":"ai có quyền quyết cuối trong "+viec+" khi con đặt "+fmt(gop)+" triệu, quyền ấy và phần của "+ben+" ghi rõ "+moc+" không";
   else if(/Tháp/.test(_key95))hoi=LON95["Ngọn Tháp Đổ"][0];
   else if(/Xe/.test(_key95))hoi=LON95["Cỗ Xe Tiến Lên"][0];
   else if(/Dây/.test(_key95))hoi=LON95["Sợi Dây Ràng Buộc"][0];
   else if(/Cân/.test(_key95))hoi=LON95["Cán Cân Công Bằng"][0];
   else hoi="trong "+viec+" cùng "+ben+", phía con đặt "+fmt(gop)+" triệu và giữ dự phòng "+_duMoi95+" triệu, phía "+ben+" đưa giấy và phần của "+ben+" ra sao "+moc+" — phía nào còn thiếu để nghĩa \u201c"+ng.ngan+"\u201d đứng được";
  }
  return "Soi vào "+viec+", nghĩa ấy hỏi thẳng: "+hoi;
 }
 var neo=[
  "khoản "+fmt(gop)+" triệu con sắp quyết",
  neoGiua95(cards[1],ngs[1]),
  "phần dự phòng còn lại "+fmt(conLai)+" triệu"+(thangDu?" ("+fmt(thangDu)+" tháng "+tenChi+")":"")];
 var laTxt=cards.slice(0,3).map(function(c,i){
  var rev=c[1]==="ngược";var ng=ngs[i];
  var CHIEU95=[
   [rev?"Nghĩa ngược \u201c"+ng.ngan+"\u201d là chỗ phải gỡ "+moc+": "+ben+" đưa phần ghi điều đã hứa ra giấy cho con đối chiếu thì chốt A mới đứng vững, chưa gỡ được thì con chưa chuyển tiền."
       :"Nghĩa \u201c"+ng.ngan+"\u201d hợp với việc này ở chỗ "+ben+" chịu đưa điều đã hứa ra giấy "+moc+"; giấy chưa đủ thì chiều thuận của lá chưa thành tiền thật của con.",
    rev?"Nghĩa ngược \u201c"+ng.ngan+"\u201d đặt cạnh khoản "+fmt(gop)+" triệu càng rõ: "+ben+" chưa gỡ được chỗ ấy "+moc+" thì con không xuống tiền, giữ nguyên đường B."
       :"Nghĩa \u201c"+ng.ngan+"\u201d chưa đủ sức kéo khoản "+fmt(gop)+" triệu về phía đường A: "+(gop>mucAnToan?ben+" giảm khoản về không quá "+fmt(mucAnToan)+" triệu "+moc+" thì thầy mới cân lại":"điều kiện duy nhất ở dưới xảy ra "+moc+" thì thầy mới cân lại")+", lúc này thầy giữ đường B."],
   [rev?"Chỗ khuất ấy gỡ xong "+moc+" thì chốt A đứng vững; chưa gỡ, con chưa chuyển khoản "+fmt(gop)+" triệu, dù hai lá còn lại có thuận."
       :"Nghĩa xuôi này chỉ thành chỗ dựa cho chốt A khi "+ben+" gỡ đúng chỗ khuất ấy "+moc+"; thiếu, con dừng lại ở đường B.",
    rev?"Chỗ khuất ấy chưa gỡ thì chưa có gì chắc để con đặt khoản "+fmt(gop)+" triệu vào, nên đường B giữ con an toàn hơn."
       :"Nghĩa này soi đúng chỗ khuất, nhưng một mình nó chưa đổi được chốt B: "+(gop>mucAnToan?"khoản tiền còn phải về mức không quá "+fmt(mucAnToan)+" triệu và điều kiện duy nhất ở dưới phải xảy ra":"điều kiện duy nhất ở dưới phải xảy ra")+"."],
   [rev?"Hướng đi của lá ngược này là nghĩa \u201c"+ng.ngan+"\u201d: con giữ phần dự phòng "+fmt(conLai)+" triệu nguyên vẹn, không mở thêm việc mới, và chỉ đi đường A khi chỗ lệch ấy đã gỡ xong trước hạn ấy."
       :"Hướng đi theo nghĩa \u201c"+ng.ngan+"\u201d hợp với đường A mà vẫn giữ được dự phòng "+fmt(conLai)+" triệu như đã tính, miễn khoản tiền giữ đúng "+fmt(gop)+" triệu không bị đòi tăng.",
    rev?"Hướng đi của lá ngược này là nghĩa \u201c"+ng.ngan+"\u201d: giữ dự phòng "+fmt(conLai)+" triệu lúc này nhẹ lòng hơn xuống tiền, con chỉ cân lại đường A khi điều kiện duy nhất ở dưới xảy ra."
       :"Hướng đi theo nghĩa \u201c"+ng.ngan+"\u201d nhẹ hơn khi con giữ tiền và chờ điều kiện duy nhất ở dưới, thay vì xuống khoản "+fmt(gop)+" triệu lúc này."]][i];
  var chieu=CHIEU95[chot==="B"?1:0];
  return "Lá "+["đầu","giữa","cuối"][i]+" ở vị trí "+posTen[i]+" là "+c[0]+" (lá "+c[1]+"): thầy đọc lá này là "+ng.nghia+". "+["Cạnh lá này là ","","Hướng đi lá này chỉ vào "][i]+neo[i]+". "+chieu;
 });
 var ngan=ngs.map(function(ng){return ng.ngan.replace(/ ở phần (?:sức làm|lời nói và giấy tờ|người thân|tiền của)$/,"");});
 var noi="Nối ba lá thành một mạch: "+ngan[0]+", rồi tới "+ngan[1]+", cuối là "+ngan[2]+" — mạch ấy "
  +(chot==="A"?"nghiêng về đường A đúng bằng phần số đã tính, khoản "+fmt(gop)+" triệu còn chừa dự phòng "+fmt(conLai)+" triệu, và chỉ gãy khi điều kiện duy nhất ở dưới xảy ra."
              :"chưa đủ sức đổi chốt B, vì khoản "+fmt(gop)+" triệu đã quyết phần lớn; "+(gop>mucAnToan?"chỉ khi khoản về không quá "+fmt(mucAnToan)+" triệu và điều kiện duy nhất ở dưới xảy ra thầy mới cân lại đường A":"chỉ khi điều kiện duy nhất ở dưới xảy ra thầy mới cân lại đường A")+".");
 var pLa="Ba lá của "+(ten||"con")+", thầy gọi đúng tên từng lá. "+laTxt.join(" ")+" "+noi;
 var p2=gop>mucAnToan
  ?"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giảm còn không quá "+fmt(mucAnToan)+" triệu, dự phòng tính lại theo khoản mới còn "+fmt(danh-mucAnToan)+" triệu và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản tiền còn quá "+fmt(mucAnToan)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi khoản đã giảm về không quá "+fmt(mucAnToan)+" triệu, điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết."
  :"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giữ đúng "+fmt(gop)+" triệu, không quá mức "+fmt(mucAnToan)+" triệu thầy vừa tính, dự phòng còn lại "+fmt(conLai)+" triệu nguyên vẹn và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản bị đòi tăng quá "+fmt(mucAnToan)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết.";
 var doi=chot==="B"
  ?"Điều kiện duy nhất làm thầy đổi chốt: "+(gop>mucAnToan?"khoản tiền giảm còn không quá "+fmt(mucAnToan)+" triệu và ":"")+ben+" đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(gop>mucAnToan?baMucMoi:baMuc)+" "+moc+"; thiếu một điều ấy, con giữ nguyên đường B, không đổi vì lời hứa miệng."
  :"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa được đưa đủ, hoặc phần ghi điều đã hứa chưa rõ ba mục "+baMuc+" "+moc+", hoặc khoản tiền bị đòi tăng quá "+fmt(mucAnToan)+" triệu; gặp một điều ấy, con dừng đường A và giữ tiền.";
 var dau=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa còn thiếu một trong ba mục số tiền, thời hạn "+huaNhan+", đường rút lui"+(gop>mucAnToan?", hoặc khoản tiền vẫn quá "+fmt(mucAnToan)+" triệu":"")+", thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+" mà "+ben+" đã đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục theo số mới ở điều kiện trên"+(gop>mucAnToan?", khoản tiền đã giảm còn không quá "+fmt(mucAnToan)+" triệu":"")+" và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự đổi một mình."
  :"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" đã đủ, phần ghi điều đã hứa đủ ba mục số tiền, thời hạn "+huaNhan+" và đường rút lui, khoản tiền không quá "+fmt(mucAnToan)+" triệu và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa thiếu một trong ba mục số tiền, thời hạn "+huaNhan+", đường rút lui, hoặc số tiền bị đòi tăng quá "+fmt(mucAnToan)+" triệu, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", và phần ghi ba mục "+(chot==="B"&&gop>mucAnToan?"theo số mới thầy vừa tính":baMuc)+" nằm ở đâu thì chỉ rõ giúp con”; hai, "+(ngayNhac?"tới ngày "+ngayNhac+" (một tuần trước hạn) con nhắc lại một lần và đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó":"khi nhận giấy con đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó")+"; ba, đúng hạn ấy con trả lời một đường cho rõ ràng — "
   +(chot==="A"?"đủ điều kiện ở trên thì đi đường A, thiếu một món hay một mục thì giữ tiền đường B":"chưa đủ điều kiện duy nhất ở trên thì giữ đường B và chưa chuyển tiền")+", đừng để qua hạn mới quyết.";
 var opening=(ten?ten+", thầy":"Thầy")+" rút ba lá cho việc "+viec+".";
 var summary="Thầy chốt đường "+chot+" trước; ba lá soi việc này ở mục dưới đây, phần quyết định nằm ở khoản "+fmt(gop)+" triệu so với khoản dành "+fmt(danh)+" triệu con đã kể."
 var closing="Thầy luận tối đa theo điều con kể, không chắc trọn mười phần, tức không chắc 100%; hai dấu hiệu trên là phần con tự kiểm được bằng giấy thật. Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.";
 var question="Trước "+(han||"hạn con nêu")+", "+ben+" đã đưa đủ "+giayTxt+" chưa, và phần ghi điều đã hứa ghi đường rút lui thế nào?";
 var sugs=[
  "Nếu "+ben+" chưa đưa đủ giấy trước "+(han||"hạn con nêu")+" thì con trả lời sao cho êm mà vẫn giữ được tiền?",
  chot==="A"?"Khoản "+fmt(gop)+" triệu, con nên chuyển một lần hay chia đợt sau khi đối chiếu đủ điều kiện thầy vừa chốt?"
            :"Khoản "+fmt(gop)+" triệu, con trả lời giữ tiền thế nào cho êm với "+ben+" mà vẫn còn đường quay lại khi khoản tiền về mức an toàn?",
  chot==="A"?"Đường rút lui ghi thế nào thì con mới yên tâm đi đường A trong việc "+viec+"?"
            :(gop>mucAnToan?"Đường rút lui ghi thế nào, và khoản tiền giảm tới đâu, thì thầy mới cân lại đường A cho việc "+viec+"?":"Đường rút lui ghi thế nào thì thầy mới cân lại đường A cho việc "+viec+"?")];
 if(huaMotLanDu)pLa+=" Khoản hứa "+huaNhan+" "+fmt(hua)+" triệu một lần không phải tiền mỗi tháng; nhận đủ một lần ấy là hoàn đủ vốn góp, không cộng dồn theo tháng.";/*hoanVon1442*/
 var paras=[p1,pLa,p2,doi,dau,viecTxt];
 var ctx={story:t,chot:chot,ten:ten,ben:ben,han:han,giay:giay,cards:cards.slice(0,3),ngayNhac:ngayNhac,gop:gop,muc:mucAnToan,danh:danh,conLai:conLai,viec:viec,gopTxt:fmt(gop),mucTxt:fmt(mucAnToan),conLaiTxt:fmt(conLai),duPhongMoiTxt:fmt(danh-mucAnToan),huaMoiTxt:huaMoi?fmt(huaMoi):"",huaKyTxt:huaKyTxt,sugsTxt:sugs.join(" ")};
 var full=[opening,summary].concat(paras).concat([closing,question]).join("\n\n");
 var viol=dhAssertBaLa95(full,ctx);
 if(viol.length){
  var sach=function(x){return x.split(/(?<=[.!?])\s+/).filter(function(sn){
   return !/\/\*|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*|hào (dương|âm|động)|sinh đạo|tâm đạo|trí đạo|gò cái|muốn giúp|sợ mất tiền|gồng mình|cả nể|lo âu|gặp cao nhân|rót thêm một chén trà/.test(sn);}).join(" ");};
  paras=paras.map(sach);opening=sach(opening);summary=sach(summary);
  full=[opening,summary].concat(paras).concat([closing,question]).join("\n\n");
  viol=dhAssertBaLa95(full,ctx);
  if(viol.length){paras=[p1,doi,dau,viecTxt];
   full=[opening,summary].concat(paras).concat([closing,question]).join("\n\n");
   viol=dhAssertBaLa95(full,ctx);}
 }
 return{chot:chot,paras:paras,ben:ben,han:han,opening:opening,summary:summary,closing:closing,question:question,sugs:sugs,violations:viol,ctx:ctx};
}
/*giacMoConSoTren95v2_0640: the giac mo + con so tat dinh phia trang - ap ho Tarot/Xin xam >95 (the chot calc du, giay nguyen van x5 dieu kien/dau dung/dau sai/viec/cau hoi, hai duong re theo chot, dieu kien B so moi, mot cau khong chac 100% + dong AI, assert render cam khuon loi/marker/thuat ngu/gan tam ly); giac mo nghia rieng hinh mo + chi tiet con ke soi ca, khong nhiem giay vao hinh mo, khong gan tam ly qua mo, khong tom tat ba la; con so tinh dung duong doi mot cach duy nhat giu 11/22/33 + so nam/thang kem thang nam duong lich hien tai, khong thang ca nhan doc thanh thang duong, khong chang bia, khong gan bao dung/om dom/phan tam. Khong A/B tien/phu dinh tien giu duong cu.*/
function dhParse95(story){
 if(typeof _worldTR!=="undefined"&&_worldTR!=="vi")return null;
 var t=String(story||"");
 if(!/(đường\s*a|a\s*là|a\s*:)/i.test(t)||!/(đường\s*b|b\s*là|b\s*:)/i.test(t))return null;
 if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(dhBoPhuDinhTien0457(t)))return null;
 var matter=t.split("Việc con đang cân nhắc:").pop();
 var s=" "+matter.toLowerCase()+" ";
 function num(re){var m=s.match(re);if(!m)return 0;var v=String(m[m.length-1]);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function fmt(x){return String(Math.round(x*10)/10).replace(".",",");}
 function defOf(X){var m=matter.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:)\\s*(?:là|:)?\\s*([^.;]+)","i"));
  if(!m)return"";var d=dhSach95(m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:).*$/i,""));
  return d.length>140?"":d;}
 var defA=defOf("A"),defB=defOf("B");
 var danh=num(/(?:để dành|dành được|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có|khoản dành)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var gop=0;{var _da0538=(defA||"").toLowerCase().match(/(?:góp|đóng(?!\s*(?:gói|hộp|chai|thùng|bao|túi|lon|kiện))|hùn(?: vốn)?|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);if(_da0538)gop=parseFloat(_da0538[1].replace(",","."));} if(!gop)gop=num(/(?:hùn vốn|hùn|góp vốn|góp|đóng(?!\s*(?:gói|hộp|chai|thùng|bao|túi|lon|kiện))|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);/*khachThuLuan0538dongGoi*/
 if(!danh||!gop)return null;
 var luong=num(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var luongNhan=/thu nhập/.test(s)&&!/lương/.test(s)?"thu nhập":"lương";
 var chi=num(/chi cố định[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);var tenChi="chi cố định";
 if(!chi){chi=num(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà|nhà con thuê)[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);tenChi=/thuê/.test(s)?"tiền thuê nhà":"tiền nhà";}
 var _hp1314=dhHuaTra1314(s);
 if(_hp1314&&!dhHuaHopLe1314(_hp1314,gop)&&!(typeof kind!=="undefined"&&kind==="nha"))return null; /*tuViHoanVon1314: thieu ky/ai tra/so mo ho hoac mot lan nho hon gop thi khong chot A/B theo so dien bua*/
 var hua=_hp1314&&_hp1314.amount?_hp1314.amount:0;
 var huaKyTxt=_hp1314&&_hp1314.label?_hp1314.label:"mỗi tháng";
 var huaThangEq=_hp1314?_hp1314.monthlyEq:0;
 var huaMotLanDu=!!(_hp1314&&_hp1314.period==="once"&&hua>=gop);
 var huaNhan=/hứa\s*chia|mỗi tháng chia|chia[^.;]*triệu\s*(?:\/|một|mỗi)/.test(s)&&!/hứa\s*trả/.test(s)?"chia":"trả";
 var batDau=(matter.match(/(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/i)||["",""])[1];
 var ben=((matter.match(/(em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|đồng nghiệp|người quen|cậu|mợ|dì|chú|bác)/i)||["","phía bên kia"])[1]).toLowerCase();
 var han=dhHanChu1530(matter)||""; /*tuViNhacHan1530: mot bo trich han chu/so co guard, khong fallback ngay cuoi*/
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var tenM=matter.match(/(?:Con là|con là|Tên con là|con tên là|Con tên)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*[,，]/);
 var ten=tenM?dhSach95(tenM[1]):"";
 if(/^(Con|Thầy|Đường|Việc)$/.test(ten))ten="";
 var tuoi=(matter.match(/(\d{1,2})\s*tuổi/)||["",""])[1];
 var viecM=matter.match(/(?:mở|kinh doanh|làm|đầu tư vào|góp vốn vào)\s+([^.,;]{3,50}?)(?:\s+cùng\s|\s+với\s|\s+hứa|,|\.|$)/i);
 var viec=viecM?dhSach95(viecM[1]).replace(/\s+(?:cùng|với)\s+.*$/,""):"việc con kể";
 if(viec.length>50)viec="việc con kể";
 var giay=dhGiay95(t);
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
 var echo=(ten?ten+(tuoi?", "+tuoi+" tuổi":""):"Con kể rõ việc này"+(tuoi?", con "+tuoi+" tuổi":""))+", việc là "+viec+" cùng "+ben
  +(han?", hạn con phải trả lời là ngày "+han:"")+(batDau?", tiền hứa "+huaNhan+" bắt đầu từ tháng "+batDau:"")+".";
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
  thangDu:thangDu,hoanVon:hoanVon,muc:mucAnToan,quaNua:quaNua,defA:defA,defB:defB,ngayNhac:ngayNhac,
  baMuc:baMuc,baMucMoi:baMucMoi,huaMoi:huaMoi,p1:p1,fmt:fmt,
  gopTxt:fmt(gop),mucTxt:fmt(mucAnToan),conLaiTxt:fmt(conLai),duPhongMoiTxt:fmt(danh-mucAnToan),
  huaMoiTxt:huaMoi?fmt(huaMoi):""};
}
function dhAssertMoSo95(text,ctx){
 var v=[],x=String(text||"");
 if(/\/\*|\*\/|##|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*/.test(x))v.push("marker");
 if(/hào (dương|âm|động)|sinh đạo|tâm đạo|trí đạo|gò cái|định mệnh đã|số phận đã định|cung \d|chặng thứ|năm cá nhân|tháng cá nhân|số thái độ/.test(x))v.push("thuat-ngu");
 if(/Thầy ngồi xuống cùng con|rót thêm một chén trà|đặt chén trà|gặp cao nhân|lập đại công|lòng con cứ thấp thỏm|ba lá soi|ba lá của con|hình 1 là|Thứ tự ấy cho thấy việc đang đi từ chỗ nóng nhất|Thầy gắn ba con số ấy|cơ thể đang cảnh báo|bản năng phòng thủ/.test(x))v.push("khuon-loi");
 if(/muốn giúp|sợ mất tiền|làm hài lòng|gồng mình|cả nể|lo âu|chăm người quên mình|ôm đồm|phân tâm|bao dung|tính cách|con là người|trách nhiệm với gia đình|bận lòng|thấp thỏm/.test(x))v.push("gan-tam-ly");
 if((x.match(/giấy tờ/g)||[]).length>6)v.push("lap-giay-to");
 if((x.match(/ba mục/g)||[]).length>5)v.push("lap-ba-muc");
 if(/trước trước ngày/.test(x))v.push("lap-truoc-ngay");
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
 var _q=(x.match(/[^?\n]*\?/g)||[]).pop()||"";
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
 if(ctx.kind==="dream"){
  var _mp=ctx.modelPara||"";
  (ctx.hinh||[]).forEach(function(h){if(_mp.indexOf(h)<0)v.push("hinh-mo-thieu:"+h);});
  var _mpSach=_mp.replace(/“[^”]*”/g," ");
  ctx.giay.forEach(function(g){if(_mpSach.indexOf(g)>=0)v.push("giay-nhiem-hinh-mo:"+g);});
  if(/giấy tờ/.test(_mpSach))v.push("giay-to-trong-hinh-mo");
  if(/cảm xúc|lòng con|áp lực|nỗi lo|lo lắng/.test(_mp))v.push("gan-tam-ly-qua-mo");
  var _dreamLow=String(ctx.story||"").split("Việc con đang cân nhắc:")[0].toLowerCase();
  ["mẹ","cha","bố","ông nội","bà nội","ông ngoại","bà ngoại","anh trai","chị gái","em gái","em trai","con gái","con trai","vợ","chồng","người lạ","người đàn ông","người phụ nữ","em bé"].forEach(function(ng){
   var _re=new RegExp("(^|[^a-zà-ỹ])"+ng+"([^a-zà-ỹ]|$)");
   if(_re.test(_dreamLow)&&_mp.toLowerCase().indexOf(ng)<0)v.push("hinh-nguoi-thieu:"+ng);});
  if(/chìa khóa[^.,;]*(trong túi|tay con|con cầm|con giữ)|con (cầm|giữ)[^.,;]*chìa/.test(_dreamLow)){
   if(/đường vào ấy nằm ở phía|quyền mở ấy thầy hỏi thẳng ở|chìa chưa rõ trong tay ai/.test(_mp))v.push("cua-chia-trai-chi-tiet");
   if(_mp.indexOf("chìa đang ở phía con")<0&&_mp.indexOf("chìa khóa đang ở phía con")<0)v.push("cua-chia-thieu-phia-con");}
 }
 if(ctx.kind==="numbers"){
  var _lps=x.match(/đường đời (\d+)/g)||[];
  _lps.forEach(function(m){if(+m.replace("đường đời ","")!==ctx.lp)v.push("duong-doi-sai:"+m);});
  if(x.indexOf("Số đường đời của con là "+ctx.lp)<0)v.push("thieu-duong-doi");
  if(x.indexOf("tháng "+ctx.curM+"/"+ctx.curY+" này")<0)v.push("thieu-thang-duong-lich");
  if(x.indexOf("Số tháng của con trong tháng "+ctx.curM+"/"+ctx.curY+" này là "+ctx.pm)<0)v.push("thieu-so-thang");
  var _tm=x.match(/Tháng (\d{1,2}) này/g)||[];
  _tm.forEach(function(m){if(+m.replace(/\D/g,"")!==ctx.curM)v.push("thang-sai-mua:"+m);});
  if(/tháng \d+ và ngày \d+ là nhịp/.test(x))v.push("thang-ngay-tran");
  function _red(n){while(n>9&&n!==11&&n!==22&&n!==33){n=String(n).split("").reduce(function(a,ch){return a+ +ch;},0);}return n;}
  if(ctx.py!==undefined&&ctx.pm!==_red(ctx.py+_red(ctx.curM)))v.push("so-thang-sai-phep:"+ctx.pm);
  if(ctx.curM>9&&x.indexOf("cộng tháng dương lịch "+ctx.curM+" được "+(ctx.py+ctx.curM))>=0)v.push("so-thang-cong-tran");
  if(ctx.pm>9&&x.indexOf("giữ nguyên số "+ctx.pm)<0)v.push("so-thang-master-thieu-giu");
  if(ctx.py>9&&x.indexOf("giữ nguyên số "+ctx.py)<0)v.push("so-nam-master-thieu-giu");
 }
 return v;
}
function dhTheChung95(kind,story,model){
 var c=dhParse95(story);if(!c)return null;
 var fmt=c.fmt,ben=c.ben,han=c.han,moc=c.moc,giayTxt=c.giayTxt,chot=c.chot;
 var m=model(c);if(!m||!m.para)return null;
 var p2=c.gop>c.muc
  ?"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giảm còn không quá "+fmt(c.muc)+" triệu, dự phòng tính lại theo khoản mới còn "+fmt(c.danh-c.muc)+" triệu và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản tiền còn quá "+fmt(c.muc)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi khoản đã giảm về không quá "+fmt(c.muc)+" triệu, điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết."
  :"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giữ đúng "+fmt(c.gop)+" triệu, không quá mức "+fmt(c.muc)+" triệu thầy vừa tính, dự phòng còn lại "+fmt(c.conLai)+" triệu nguyên vẹn và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản bị đòi tăng quá "+fmt(c.muc)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết.";
 var doi=chot==="B"
  ?"Điều kiện duy nhất làm thầy đổi chốt: "+(c.gop>c.muc?"khoản tiền giảm còn không quá "+fmt(c.muc)+" triệu và ":"")+ben+" đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(c.gop>c.muc?c.baMucMoi:c.baMuc)+" "+moc+"; thiếu một điều ấy, con giữ nguyên đường B, không đổi vì lời hứa miệng."
  :"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa được đưa đủ, hoặc phần ghi điều đã hứa chưa rõ ba mục "+c.baMuc+" "+moc+", hoặc khoản tiền bị đòi tăng quá "+fmt(c.muc)+" triệu; gặp một điều ấy, con dừng đường A và giữ tiền.";
 var dau=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa còn thiếu một trong ba mục số tiền, thời hạn "+c.huaNhan+", đường rút lui"+(c.gop>c.muc?", hoặc khoản tiền vẫn quá "+fmt(c.muc)+" triệu":"")+", thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+" mà "+ben+" đã đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục theo số mới ở điều kiện trên"+(c.gop>c.muc?", khoản tiền đã giảm còn không quá "+fmt(c.muc)+" triệu":"")+" và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự đổi một mình."
  :"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" đã đủ, phần ghi điều đã hứa đủ ba mục số tiền, thời hạn "+c.huaNhan+" và đường rút lui, khoản tiền không quá "+fmt(c.muc)+" triệu và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa thiếu một trong ba mục số tiền, thời hạn "+c.huaNhan+", đường rút lui, hoặc số tiền bị đòi tăng quá "+fmt(c.muc)+" triệu, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", và phần ghi ba mục "+(chot==="B"&&c.gop>c.muc?"theo số mới thầy vừa tính":c.baMuc)+" nằm ở đâu thì chỉ rõ giúp con”; hai, "+(c.ngayNhac?"tới ngày "+c.ngayNhac+" (một tuần trước hạn) con nhắc lại một lần và đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó":"khi nhận giấy con đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó")+"; ba, đúng hạn ấy con trả lời một đường cho rõ ràng — "
   +(chot==="A"?"đủ điều kiện ở trên thì đi đường A, thiếu một món hay một mục thì giữ tiền đường B":"chưa đủ điều kiện duy nhất ở trên thì giữ đường B và chưa chuyển tiền")+", đừng để qua hạn mới quyết.";
 var closing="Thầy luận tối đa theo điều con kể, không chắc trọn mười phần, tức không chắc 100%; hai dấu hiệu trên là phần con tự kiểm được bằng giấy thật. Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.";
 var question="Trước "+(han||"hạn con nêu")+", "+ben+" đã đưa đủ "+giayTxt+" chưa, và phần ghi điều đã hứa ghi đường rút lui thế nào?";
 var sugs=[
  "Nếu "+ben+" chưa đưa đủ giấy trước "+(han||"hạn con nêu")+" thì con trả lời sao cho êm mà vẫn giữ được tiền?",
  chot==="A"?"Khoản "+fmt(c.gop)+" triệu, con nên chuyển một lần hay chia đợt sau khi đối chiếu đủ điều kiện thầy vừa chốt?"
            :"Khoản "+fmt(c.gop)+" triệu, con trả lời giữ tiền thế nào cho êm với "+ben+" mà vẫn còn đường quay lại khi khoản tiền về mức an toàn?",
  chot==="A"?"Đường rút lui ghi thế nào thì con mới yên tâm đi đường A trong việc "+c.viec+"?"
            :(c.gop>c.muc?"Đường rút lui ghi thế nào, và khoản tiền giảm tới đâu, thì thầy mới cân lại đường A cho việc "+c.viec+"?":"Đường rút lui ghi thế nào thì thầy mới cân lại đường A cho việc "+c.viec+"?")];
 if(c.huaMotLanDu)m.para+=" Khoản hứa "+c.huaNhan+" "+fmt(c.hua)+" triệu một lần không phải tiền mỗi tháng; nhận đủ một lần ấy là hoàn đủ vốn góp, không cộng dồn theo tháng."/*hoanVon1442*/;
 var paras=[c.p1,m.para,p2,doi,dau,viecTxt];
 var ctx={kind:kind,story:c.story,chot:chot,ten:c.ten,ben:ben,han:han,giay:c.giay,ngayNhac:c.ngayNhac,
  gop:c.gop,muc:c.muc,danh:c.danh,conLai:c.conLai,viec:c.viec,gopTxt:c.gopTxt,mucTxt:c.mucTxt,
  conLaiTxt:c.conLaiTxt,duPhongMoiTxt:c.duPhongMoiTxt,huaMoiTxt:c.huaMoiTxt,huaKyTxt:c.huaKyTxt,modelPara:m.para};
 if(m.extra)Object.keys(m.extra).forEach(function(k){ctx[k]=m.extra[k];});
 var full=[m.opening,m.summary].concat(paras).concat([closing,question]).join("\n\n");
 var viol=dhAssertMoSo95(full,ctx);
 if(viol.length){
  var sach=function(x){return x.split(/(?<=[.!?])\s+/).filter(function(sn){
   return !/\/\*|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*|chặng thứ|năm cá nhân|tháng cá nhân|số thái độ|muốn giúp|sợ mất tiền|gồng mình|cả nể|lo âu|bao dung|ôm đồm|phân tâm|gặp cao nhân|rót thêm một chén trà|ba lá/.test(sn);}).join(" ");};
  paras=paras.map(sach);
  full=[m.opening,m.summary].concat(paras).concat([closing,question]).join("\n\n");
  viol=dhAssertMoSo95(full,ctx);
  if(viol.length)return null;
 }
 return {chot:chot,paras:paras,ben:ben,han:han,opening:m.opening,summary:m.summary,closing:closing,
  question:question,sugs:sugs,violations:viol,ctx:ctx};
}
function dhHinhMo95(c){
 var dream=c.story.split("Việc con đang cân nhắc:")[0].replace(/^Con vừa kể giấc mơ của con:\s*/,"").trim();
 var low=dream.toLowerCase();
 var HINH=[
  ["hộp giấy","hộp giấy","phần con đang ôm trong tay trong mơ, hộp nhẹ dần hay nặng thêm cho biết phần con gánh đang đổi theo chiều nào","phần con ôm ấy là khoản {gop} triệu so với khoản dành {danh} triệu, {tuiSoi}"],
  ["hóa đơn","hóa đơn","từng khoản đã chi và còn phải đối chiếu, tờ nào còn nguyên là khoản ấy còn đếm được","từng tờ còn nguyên ấy thầy đối chiếu với khoản hứa {huaNhan} {hua} triệu {huaKy}, khoản nào đếm được mới tính là tiền sắp về"],
  ["sổ sách","sổ sách","phần ghi chép con đang giữ, sổ còn nguyên là số cũ còn đối chiếu được","phần ghi chép ấy thầy đặt cạnh số thầy vừa tính, số cũ đối chiếu được thì khoản {gop} triệu mới quyết trên nền rõ"],
  ["bậc thềm","bậc thềm","ngưỡng con sắp bước qua khi trả lời, đứng ở thềm là chưa bước hẳn sang phía bên kia","ngưỡng ấy đúng là hạn {han} của con, bước qua thềm là trả lời một đường, chưa bước là còn giữ được dự phòng {conLai} triệu"],
  ["máy giặt","máy giặt","việc đang quay mà đầu vào chưa rõ, máy quay không nước là việc chạy mà chưa có gì vào thật","đầu vào của việc quay ấy chưa rõ thì khoản {gop} triệu chưa nên xuống, {ben} đưa đầu vào ra rõ {moc} mới tính tiếp"],
  ["chìa khóa","chìa khóa","điều giữ một cánh cửa, chìa trong tay ai là quyền mở việc nằm ở phía ấy","{chiaSoi}"],
  ["cây cầu","cây cầu","chỗ nối hai phía của một việc, qua được nửa cầu là đường nối đã đi một nửa","đường nối ấy là phần giữa con và {ben} trong {viec}, nửa cầu còn lại là phần ghi điều đã hứa phải rõ {moc}"],
  ["cầu","cầu","chỗ nối hai phía của một việc, qua được nửa cầu là đường nối đã đi một nửa","đường nối ấy là phần giữa con và {ben} trong {viec}, nửa cầu còn lại là phần ghi điều đã hứa phải rõ {moc}"],
  ["nước","nước","phần việc đang dâng hoặc đang rút, mực nước cho biết việc đang ép tới hay đang lắng xuống","mực nước ấy thầy đối chiếu với dự phòng còn lại {conLai} triệu và hạn {han}, việc dâng tới đâu con cũng giữ phần dự phòng ấy nguyên vẹn tới hạn"],
  ["sông","sông","dòng việc lớn hơn sức một người, dòng chảy mạnh hay êm cho biết nhịp việc đang cuốn tới mức nào","dòng ấy thầy đặt cạnh {viec} cùng {ben}, xuống khoản {gop} triệu lúc dòng còn mạnh thì phần đệm còn lại {conLai} triệu phải giữ nguyên"],
  ["biển","biển","dòng việc rất lớn, sóng to hay nhỏ cho biết nhịp việc ngoài kia đang động tới mức nào","sóng ấy thầy đặt cạnh hạn {han}, nhịp ngoài kia động tới đâu con vẫn quyết theo số {gop} triệu so với khoản dành {danh} triệu"],
  ["mưa","mưa","việc từ ngoài dội vào, mưa to hay nhỏ cho biết sức dội từ phía ngoài đang tới mức nào","sức dội ấy thầy đặt cạnh khoản {gop} triệu và hạn {han}, việc ngoài dội tới đâu con cũng chờ phần ghi điều đã hứa của {ben} rõ {moc} rồi mới chuyển tiền"],
  ["gió","gió","nhịp việc từ ngoài thổi tới, gió mạnh hay nhẹ cho biết việc đang bị đẩy nhanh tới mức nào","nhịp bị đẩy ấy thầy giữ lại ở hạn {han}, gió thổi mạnh tới đâu con cũng quyết theo khoản {gop} triệu so với khoản dành {danh} triệu"],
  ["lửa","lửa","việc đang nóng và cần quyết nhanh, càng nóng càng phải nhìn số thật trước khi gật đầu","việc nóng ấy thầy giữ nhịp chậm lại ở hạn {han}, nóng tới đâu con cũng chỉ chuyển tiền khi phần ghi đã rõ"],
  ["nhà","nhà","chỗ ở và phần dự phòng của nhà con, nước hay lửa vào nhà là dấu nhắc kiểm lại phần đệm ấy","phần đệm ấy là {conLai} triệu còn lại sau khoản {gop} triệu, nhà yên là phần đệm ấy còn nguyên"],
  ["cửa","cửa","lối vào của một việc, cửa mở hay khóa cho biết đường vào đã thông hay còn chưa thông","{cuaSoi}"],
  ["gác","gác","chỗ con đưa phần quan trọng lên cao cho khỏi ướt, phần đưa lên gác là phần con muốn giữ nguyên","phần giữ nguyên ấy là dự phòng {conLai} triệu, đưa lên cao rồi thì không rút xuống bù cho khoản {gop} triệu"],
  ["thang","thang","đường đi lên từng bậc, bậc nào gãy là bước ấy chưa đặt chân được","từng bậc ấy là từng mục trong phần ghi điều đã hứa, bậc nào thiếu {moc} là bước ấy chưa đi được"],
  ["răng","răng","điều sắp phải nói ra hoặc một khoản sắp phải chi, thầy không phán bệnh từ giấc mơ","điều sắp nói ra ấy là câu trả lời của con {moc}, nói rõ một đường với {ben} thay vì để việc treo qua hạn"],
  ["bay","bay","mong muốn nhẹ gánh, bay cao hay thấp cho biết đường nào giúp con nhẹ gánh mà vẫn giữ được dự phòng","đường nhẹ gánh ấy thầy cân bằng số thật, dự phòng {conLai} triệu còn nguyên thì gánh mới nhẹ được"],
  ["rơi","rơi","chỗ hụt chân khi một điều chưa có điểm tựa, điểm tựa ở việc này là số tiền còn lại và hạn con phải trả lời","điểm tựa ấy là {conLai} triệu còn lại, điểm tựa còn chắc thì khoản {gop} triệu mới đặt xuống được"],
  ["mẹ","mẹ","hình người thân trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình mẹ trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["cha","cha","hình người thân lớn tuổi trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình cha trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["bố","bố","hình người thân lớn tuổi trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình bố trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["ông nội","ông nội","hình người thân lớn tuổi trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình ông nội trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["bà nội","bà nội","hình người thân lớn tuổi trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình bà nội trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["ông ngoại","ông ngoại","hình người thân lớn tuổi trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình ông ngoại trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["bà ngoại","bà ngoại","hình người thân lớn tuổi trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình bà ngoại trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["anh trai","anh trai","hình người anh trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình anh trai trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["chị gái","chị gái","hình người chị trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình chị gái trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["em gái","em gái","hình người em trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình em gái trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["em trai","em trai","hình người em trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình em trai trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["con gái","con gái","hình người con trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình con gái trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["con trai","con trai","hình người con trong nhà hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình con trai trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["vợ","vợ","hình người bạn đời hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình vợ trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["chồng","chồng","hình người bạn đời hiện trong mơ, thầy đọc đúng hình ấy, không đọc thành lời của người thật ngoài đời khi con chưa kể lời ấy","hình chồng trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["người lạ","người lạ","hình người con chưa quen hiện trong mơ, thầy đọc đúng hình ấy, không gán người ấy thành phía bên kia khi con chưa kể","hình người lạ trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["người đàn ông","người đàn ông","hình một người đàn ông hiện trong mơ, thầy đọc đúng hình ấy, không gán người ấy thành phía bên kia khi con chưa kể","hình người đàn ông trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["người phụ nữ","người phụ nữ","hình một người phụ nữ hiện trong mơ, thầy đọc đúng hình ấy, không gán người ấy thành phía bên kia khi con chưa kể","hình người phụ nữ trong mơ thầy để riêng khỏi {viec}, việc này quyết bằng số {gop} triệu và điều đã hứa của {ben} phải rõ {moc}"],
  ["rắn","rắn","điều đang bò sát mặt đất, khó nhìn thấy hết một lần, phải nhìn kỹ từng đoạn mới rõ","từng đoạn ấy là từng mục con đối chiếu {moc}, đoạn nào chưa rõ thì khoản {gop} triệu chưa xuống"],
  ["cá","cá","phần thu đang bơi trong dòng việc, cá vào tay hay trượt khỏi tay cho biết khoản thu ấy đã chắc hay chưa","khoản thu ấy là tiền hứa {huaNhan} {hua} triệu {huaKy}, chưa vào tay con thì chưa tính là tiền đã có"],
  ["xe","xe","phương tiện đưa việc đi tiếp, xe chạy hay đứng cho biết nhịp việc đang chuyển hay đang dừng","nhịp việc ấy thầy đặt cạnh hạn {han}, xe chưa chạy rõ thì con chưa đặt khoản {gop} triệu vào {viec}"],
  ["đường","đường","lối con đang đi tới một hạn, đường thẳng hay vòng cho biết việc đi thẳng tới hạn hay còn phải vòng qua một chỗ","lối ấy dẫn tới hạn {han} của con, đi thẳng là trả lời một đường đúng hạn, vòng qua chỗ nào cũng không qua hạn ấy"],
  ["núi","núi","phần việc lớn đứng chắn trước mặt, leo tới đâu là sức con bỏ vào tới đó","phần việc lớn ấy là {viec}, sức con bỏ vào là khoản {gop} triệu, leo tới đâu cũng phải chừa dự phòng {conLai} triệu"],
  ["chợ","chợ","nơi mua bán và trả giá, chợ đông hay vắng cho biết việc buôn bán đang có người qua lại hay chưa","nơi mua bán ấy thầy soi vào {viec} cùng {ben}, người qua lại chưa rõ thì khoản hứa {huaNhan} chưa tính là chắc"],
  ["tiền","tiền trong mơ","khoản tiền hiện rõ trong mơ, cầm được hay tuột mất cho biết khoản ấy đã về tay hay còn là lời hứa","khoản ấy là tiền hứa {huaNhan} {hua} triệu {huaKy}, chưa về tay con trước hạn {han} thì chưa tính là tiền đã có"],
  ["vàng","vàng","phần của để dành hiện rõ trong mơ, vàng còn nguyên là phần dành ấy chưa bị rút đi","phần dành ấy là {danh} triệu con kể, rút {gop} triệu đi thì còn {conLai} triệu phải giữ nguyên như đã tính"],
  ["gương","gương","mặt con nhìn lại chính việc mình sắp quyết, gương rõ hay mờ cho biết dữ kiện con có đã đủ rõ hay chưa","dữ kiện ấy thầy đối chiếu {moc}, gương còn mờ ở mục nào là mục ấy {ben} còn phải đưa ra rõ"],
  ["điện thoại","điện thoại","lời nhắn sắp tới hoặc đang chờ, chuông reo mà chưa nghe là một câu trả lời còn treo","câu trả lời còn treo ấy là của {ben} trước hạn {han}, treo qua hạn thì con giữ nguyên đường thầy chốt"],
  ["trường","trường học","nơi phải học lại một điều trước khi làm thật, bài chưa thuộc là phần việc con chưa nắm rõ","phần chưa nắm rõ ấy con hỏi thẳng {ben} {moc}, nắm rõ rồi mới quyết khoản {gop} triệu"],
  ["đám cưới","đám cưới","lời hứa gắn hai phía lại với nhau, hứa trong mơ vẫn phải đối chiếu với điều ghi xuống ngoài đời","lời hứa ấy là điều {ben} đã hứa trong {viec}, ghi xuống rõ ba phần số tiền, thời hạn và đường rút lui mới tính là chắc"],
  ["em bé","em bé","hình em bé trong mơ là phần việc mới còn nhỏ, phải nuôi từng bước mới lớn được","phần việc mới ấy là {viec}, nuôi từng bước là xuống tiền từng đợt sau khi phần ghi đã rõ, không dồn một lần {gop} triệu"],
  ["chó","con chó","con vật gần nhà, nó đi theo hay bỏ đi cho biết nhịp việc trong nhà đang yên hay đang động","nhịp trong nhà ấy thầy để cạnh dự phòng {conLai} triệu, nhà yên là phần đệm ấy còn nguyên"],
  ["mèo","con mèo","con vật gần nhà, nó ở yên hay bỏ đi cho biết nhịp việc trong nhà đang yên hay đang động","nhịp trong nhà ấy thầy để cạnh dự phòng {conLai} triệu, nhà yên là phần đệm ấy còn nguyên"],
  ["cây","cây","phần việc lớn lên theo mùa, rễ sâu hay nông cho biết nền của việc đã chắc hay chưa","nền của {viec} là phần ghi điều đã hứa của {ben}, nền chưa chắc {moc} thì khoản {gop} triệu chưa đặt xuống"],
  ["hoa","hoa","phần đẹp của một việc sắp nở, hoa nở sớm hay muộn cho biết việc chín tới đâu","việc chín tới đâu thầy cân bằng hoàn vốn {hoanVon}, chín chưa tới hạn {han} thì con chưa gật đầu vội"],
  ["đồng hồ","đồng hồ","hạn đang tới gần, kim chạy nhanh hay chậm cho biết con còn bao nhiêu nhịp để quyết","nhịp còn lại ấy tính tới hạn {han}, con dùng nhịp ấy đối chiếu phần ghi của {ben} rồi trả lời một đường"],
  ["giày","đôi giày","bước chân con sắp đi, giày vừa chân là bước đi được, giày chật là bước ấy còn vướng","bước ấy là câu trả lời {moc}, bước vừa sức là khoản {gop} triệu còn chừa dự phòng {conLai} triệu"],
  ["túi","chiếc túi","phần con mang theo bên người, túi nặng hay nhẹ cho biết phần con gánh đang đổi","phần con gánh ấy là khoản {gop} triệu so với khoản dành {danh} triệu, {tuiSoi}"]];
 function findKw(kw){
  var i=0;
  while(true){i=low.indexOf(kw,i);if(i<0)return -1;
   var pre=i>0?low[i-1]:" ",post=low[i+kw.length]||" ";
   var letter=/[a-zà-ỹ]/;
   if(!letter.test(pre)&&!letter.test(post)){
    if(!/(không|chưa)\s*$/.test(low.slice(Math.max(0,i-7),i)))return i;
   }
   i+=kw.length;}
 }
 var hits=[];
 HINH.forEach(function(h){var i=findKw(h[0]);if(i>=0)hits.push({kw:h[0],ten:h[1],nghia:h[2],soi:h[3],i:i});});
 hits.sort(function(a,b){return a.i-b.i;});
 var clauses=dream.split(/[,;.]/).map(function(x){return x.trim();}).filter(Boolean);
 function clauseIdx(h){for(var ci=0;ci<clauses.length;ci++){if(clauses[ci].toLowerCase().indexOf(h.kw)>=0)return ci;}return -1;}
 var NGUOI95={"mẹ":1,"cha":1,"bố":1,"ông nội":1,"bà nội":1,"ông ngoại":1,"bà ngoại":1,"anh trai":1,"chị gái":1,"em gái":1,"em trai":1,"con gái":1,"con trai":1,"vợ":1,"chồng":1,"người lạ":1,"người đàn ông":1,"người phụ nữ":1,"em bé":1};
 hits.sort(function(a,b){return a.i-b.i||b.kw.length-a.kw.length;});
 var cand=[];
 hits.forEach(function(h){
  var overlap=cand.some(function(p){return h.i<p.i+p.kw.length&&p.i<h.i+h.kw.length;});
  if(!overlap&&!cand.some(function(p){return p.kw===h.kw;}))cand.push(h);});
 var nguoi=cand.filter(function(h){return NGUOI95[h.kw];});
 var capHinh=nguoi.length?Math.max(4,nguoi.length):3;
 var picked=nguoi.slice(),usedClause={};
 picked.forEach(function(h){usedClause[clauseIdx(h)]=1;});
 cand.forEach(function(h){
  var ci=clauseIdx(h);
  if(picked.indexOf(h)<0&&picked.length<capHinh&&!usedClause[ci]){picked.push(h);usedClause[ci]=1;}});
 picked.sort(function(a,b){return a.i-b.i;});
 function detail(h){
  var cl=clauses.filter(function(x){return x.toLowerCase().indexOf(h.kw)>=0;})[0]||"";
  cl=cl.replace(/^(đêm qua\s+)?con mơ thấy( mình)?\s*/i,"").replace(/^mơ thấy( mình)?\s*/i,"")
       .replace(/^tỉnh dậy con nhớ rõ\s*/i,"").replace(/^con nhớ rõ\s*/i,"").trim();
  if(cl.length>95)cl=cl.slice(0,95).replace(/\s+\S*$/,"")+"…";
  return cl;
 }
 var chiaPhiaCon=/chìa khóa[^.,;]*(trong túi|tay con|con cầm|con giữ)|con (cầm|giữ)[^.,;]*chìa/.test(low);
 function fill(s){return s
  .replace(/\{chiaSoi\}/g,chiaPhiaCon?"chìa đang ở phía con theo đúng chi tiết con kể, quyền mở bước đầu nằm ở phía con, phần còn chờ là điều đã hứa của {ben} phải rõ {moc} rồi con mới đặt khoản {gop} triệu":"thầy đối chiếu chi tiết con kể về người giữ chìa, không gán chìa cho phía nào khi con chưa kể rõ, khoản {gop} triệu chỉ xuống khi điều đã hứa của {ben} đã rõ {moc}")
  .replace(/\{cuaSoi\}/g,chiaPhiaCon?"chìa đang ở phía con theo đúng chi tiết con kể, đường vào chưa mở không phải vì {ben} giữ chìa, phần còn chờ là điều đã hứa của {ben} phải rõ {moc} rồi con mới bước vào đường A":"đường vào ấy chưa thông hẳn, thầy đối chiếu với điều đã hứa của {ben} phải rõ {moc}, cửa chưa mở rõ thì con chưa bước vào đường A")
  .replace(/\{gop\}/g,c.fmt(c.gop)).replace(/\{conLai\}/g,c.fmt(c.conLai))
  .replace(/\{danh\}/g,c.fmt(c.danh)).replace(/\{muc\}/g,c.fmt(c.muc)).replace(/\{hua\}/g,c.fmt(c.hua))
  .replace(/\{huaNhan\}/g,c.huaNhan).replace(/\{huaKy\}/g,c.huaKyTxt||"mỗi tháng").replace(/\{hoanVon\}/g,c.huaMotLanDu?"khi nhận đủ một lần":c.fmt(c.hoanVon)+" tháng")
  .replace(/\{ben\}/g,c.ben).replace(/\{viec\}/g,c.viec).replace(/\{han\}/g,c.han||"hạn con nêu")
  .replace(/\{moc\}/g,c.moc)
  .replace(/\{tuiSoi\}/g,c.chot==="A"?"chưa quá nửa nên gánh này con mang được khi phần ghi điều đã hứa đã rõ":"đã quá nửa nên thầy giữ con ở đường B tới khi khoản về mức an toàn");}
 var intro="Giấc mơ của "+(c.ten||"con")+", thầy đọc "+(nguoi.length?"hình người con kể cùng các hình rõ nhất trong mơ":"các hình rõ nhất con kể trong mơ")+" và soi vào việc thật của con.";
 var body;
 if(picked.length){
  body=picked.map(function(h){
   var d=detail(h);
   return "Hình "+h.ten+" — "+h.nghia+(d?"; chi tiết con kể “"+d+"”":"")+"; soi vào việc thật, "+fill(h.soi)+".";
  }).join(" ");
  var ngan=picked.map(function(h){return h.ten;});
  body+=" Nối các hình lại — "+ngan.join(", rồi ")+" — mạch ấy "
   +(c.chot==="A"?"nghiêng về đường A đúng bằng phần số đã tính, khoản "+c.fmt(c.gop)+" triệu còn chừa dự phòng "+c.fmt(c.conLai)+" triệu, và chỉ gãy khi phần ghi điều đã hứa chưa rõ "+c.moc
                 :"chưa đủ sức đổi chốt B, vì khoản "+c.fmt(c.gop)+" triệu đã quyết phần lớn; hình trong mơ nhắc con kiểm việc thật "+c.moc+", không quyết thay số tiền và dự phòng "+c.fmt(c.conLai)+" triệu")
   +".";
 }else{
  var d0=clauses.slice(0,2).map(function(x){return "“"+x.replace(/^(đêm qua\s+)?con mơ thấy( mình)?\s*/i,"").slice(0,95)+"”";}).join("; ");
  body="Thầy đọc đúng cảnh con kể trong mơ: "+d0+". Cảnh ấy soi vào "+c.viec+" cùng "+c.ben+" ở khoản "+c.fmt(c.gop)+" triệu so với khoản dành "+c.fmt(c.danh)+" triệu, dự phòng còn lại "+c.fmt(c.conLai)+" triệu; hình trong mơ nhắc con kiểm việc thật "+c.moc+", không quyết thay số tiền con kể.";
 }
 return {para:intro+" "+body,
  opening:(c.ten?c.ten+", thầy":"Thầy")+" đọc giấc mơ cho việc "+c.viec+".",
  summary:"Thầy chốt đường "+c.chot+" trước; hình trong mơ soi việc này ở mục dưới đây, phần quyết định nằm ở khoản "+c.fmt(c.gop)+" triệu so với khoản dành "+c.fmt(c.danh)+" triệu con đã kể.",
  extra:{hinh:picked.map(function(h){return h.ten;}),hinhNguoi:nguoi.map(function(h){return h.ten;})}};
}
function dhConSo95(c){
 var m=c.story.match(/ngày sinh\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/);
 if(!m)return null;
 function red(n){while(n>9&&n!==11&&n!==22&&n!==33){n=String(n).split("").reduce(function(a,ch){return a+ +ch;},0);}return n;}
 function dig(n){return String(n).split("").join("+");}
 var d=+m[1],mo=+m[2],y=+m[3];
 var sumAll=String(d)+String(mo)+String(y);
 var lpRaw=sumAll.split("").reduce(function(a,ch){return a+ +ch;},0);
 var lp=red(lpRaw);
 var now=new Date(),curY=now.getFullYear(),curM=now.getMonth()+1;
 var pyRaw=red(d)+red(mo)+red(curY),py=red(pyRaw);
 var curMRed=red(curM),pmRaw=py+curMRed,pm=red(pmRaw);
 var MEAN={1:["mở đầu độc lập","mở đầu một việc bằng bước đi của chính mình"],
  2:["hợp tác, chờ dữ kiện","hợp tác với phía bên kia và chờ đủ dữ kiện mới gật đầu"],
  3:["diễn đạt rõ","diễn đạt điều mình muốn bằng lời dễ hiểu"],
  4:["nền nếp ổn định","nền nếp và phần dự phòng đặt trước hết"],
  5:["thay đổi, di chuyển","thay đổi nhịp và di chuyển khi điều kiện đã đổi"],
  6:["trách nhiệm nhà cửa","trách nhiệm với nhà cửa và người thân trong nhà"],
  7:["kiểm chứng một mình","kiểm chứng kỹ một mình trước khi gật đầu"],
  8:["tiền bạc, quyền quyết","tiền bạc và quyền quyết trong một việc"],
  9:["khép vòng việc cũ","khép vòng việc cũ cho xong rồi mới mở việc mới"],
  11:["dấu hiệu nhỏ","nhạy với dấu hiệu nhỏ, dấu hiệu nào cũng kiểm lại bằng dữ kiện thật"],
  22:["dựng việc lớn trên nền thực tế","dựng việc lớn trên nền thực tế"],
  33:["nâng đỡ, dạy người khác","nâng đỡ và dạy người khác bằng việc làm rõ ràng"]};
 var intro="Con số của "+(c.ten||"con")+", thầy tính một cách duy nhất: cộng từng chữ số, tổng rơi đúng 11, 22 hay 33 thì giữ nguyên ba số ấy, còn lại rút gọn tới một chữ số; số năm và số tháng cũng cộng từng phần theo cách ấy.";
 function nghiaTxt(n,truoc){return truoc.indexOf(n)>=0?"nghĩa ấy cùng một số với phần thầy vừa đọc, thầy không đọc lặp nghĩa":"nghĩa là "+MEAN[n][1];}
 var lpTxt="Số đường đời của con là "+lp+": thầy cộng từng chữ số ngày sinh "+d+"/"+mo+"/"+y+" là "+dig(sumAll)+" được "+lpRaw
  +(lp===lpRaw?(lp>9?", giữ nguyên số "+lp+" theo cách tính ấy":""):", cộng tiếp từng chữ số được "+lp+(lp>9?", giữ nguyên số "+lp+" theo cách tính ấy":""))
  +", nghĩa của số "+lp+" là "+MEAN[lp][1]+". Soi vào "+c.viec+" cùng "+c.ben+", nghĩa ấy đặt cạnh khoản "+c.fmt(c.gop)+" triệu: "
  +(c.chot==="A"?"khoản này còn chừa dự phòng "+c.fmt(c.conLai)+" triệu nên nghĩa ấy đi cùng đường A, miễn phần ghi điều đã hứa đủ rõ "+c.moc
                :(c.quaNua?"khoản này đã quá nửa khoản dành, nghĩa ấy chưa đủ sức kéo con sang đường A, thầy giữ đường B":"khoản này chưa đủ chắc để xuống tiền, nghĩa ấy chưa đủ sức kéo con sang đường A, thầy giữ đường B")
                  +(c.gop>c.muc?" tới khi khoản về không quá "+c.fmt(c.muc)+" triệu":"")+" và phần ghi điều đã hứa rõ "+c.moc)+".";
 var pyTxt="Số năm "+curY+" của con là "+py+": số ngày sinh "+d+" cộng từng chữ số được "+red(d)+(red(d)>9?", giữ nguyên số "+red(d):"")+", cộng số tháng sinh "+mo+" cộng từng chữ số được "+red(mo)+(red(mo)>9?", giữ nguyên số "+red(mo):"")+", cộng số năm "+curY+" cộng từng chữ số được "+red(curY)+", tổng được "+pyRaw+(py===pyRaw?(py>9?", giữ nguyên số "+py+" theo cách tính ấy":""):", cộng tiếp từng chữ số được "+py+(py>9?", giữ nguyên số "+py+" theo cách tính ấy":""))+", "+nghiaTxt(py,[lp])+". Nhịp năm "+curY+" soi vào hạn "+(c.han||"con nêu")+": "
  +(c.chot==="A"?"năm nay hợp với việc đi đường A khi phần ghi đã rõ, tiền hứa "+c.huaNhan+" "+c.fmt(c.hua)+" triệu "+(c.huaKyTxt||"mỗi tháng")+(c.batDau?" từ tháng "+c.batDau:"")+" vẫn chưa về tay con thì chưa tính là tiền đã có"
                :"năm nay thầy giữ nhịp chắc ở đường B, khoản dành "+c.fmt(c.danh)+" triệu giữ nguyên trong khi chờ "+c.ben+" đưa phần ghi rõ ràng")+".";
 var pmTxt="Số tháng của con trong tháng "+curM+"/"+curY+" này là "+pm+": số năm "+py+" cộng tháng dương lịch "+curM+(curM>9?" cộng từng chữ số "+dig(curM)+" được "+curMRed+(curMRed>9?", giữ nguyên số "+curMRed:""):"")+" được "+pmRaw+(pm===pmRaw?(pm>9?", giữ nguyên số "+pm+" theo cách tính ấy":""):", cộng tiếp từng chữ số được "+pm+(pm>9?", giữ nguyên số "+pm+" theo cách tính ấy":""))+", "+nghiaTxt(pm,[lp,py])+". Tháng "+curM+"/"+curY+" này con dùng để đối chiếu phần ghi điều đã hứa của "+c.ben+" và số tiền "+c.fmt(c.gop)+" triệu, trả lời một đường "+c.moc+" thay vì để việc treo qua hạn.";
 var mach="Ba con số nối lại — "+(lp===py?MEAN[lp][0]+" ở cả đường đời lẫn số năm":MEAN[lp][0]+", rồi "+MEAN[py][0])+", cuối là "+MEAN[pm][0]+" — mạch ấy "
  +(c.chot==="A"?"nghiêng về đường A đúng bằng phần số đã tính, khoản "+c.fmt(c.gop)+" triệu còn chừa dự phòng "+c.fmt(c.conLai)+" triệu"
                :"chưa đủ sức đổi chốt B, vì khoản "+c.fmt(c.gop)+" triệu so với khoản dành "+c.fmt(c.danh)+" triệu đã quyết phần lớn")
  +"; con số nhắc con kiểm khoản tiền và dự phòng ấy, không quyết thay phần ghi điều đã hứa của "+c.ben+".";
 return {para:intro+" "+lpTxt+" "+pyTxt+" "+pmTxt+" "+mach,
  opening:(c.ten?c.ten+", thầy":"Thầy")+" xem con số cho việc "+c.viec+".",
  summary:"Thầy chốt đường "+c.chot+" trước; con số của con soi việc này ở mục dưới đây, phần quyết định nằm ở khoản "+c.fmt(c.gop)+" triệu so với khoản dành "+c.fmt(c.danh)+" triệu con đã kể.",
  extra:{lp:lp,py:py,pm:pm,curM:curM,curY:curY}};
}
function dhTheMoSo95(kind,story){
 if(kind==="dream")return dhTheChung95(kind,story,dhHinhMo95);
 if(kind==="numbers")return dhTheChung95(kind,story,dhConSo95);
 return null;
}
function abCore90(t,thuan,modelText){
 t=String(t||"");var s=" "+t.toLowerCase()+" ";
 if(!/(đường\s*a|a\s*là|a\s*:)/.test(s)||!/(đường\s*b|b\s*là|b\s*:)/.test(s))return null;
 if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(dhBoPhuDinhTien0457(t)))return null;/*tarotChenTaiChinh0446: A/B hoc/gia dinh khong chen the chot tien*/
 function so(re){var m=s.match(re);return m?parseFloat(String(m[m.length-1]).replace(",",".")):0;}
 function fmt(x){return String(Math.round(x*10)/10).replace(".",",");}
 function defOf(X){var m=t.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:)\\s*(?:là|:)?\\s*([^.;]+)","i"));
  return m?m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:).*$/i,"").trim().slice(0,90):"";}
 var defA=defOf("A"),defB=defOf("B");
 var danh=so(/(?:để dành|dành được|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có|khoản dành)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var gop=so(/(?:hùn vốn|hùn|góp vốn|góp|đóng|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var luong=so(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var luongNhan=/thu nhập/.test(s)&&!/lương/.test(s)?"thu nhập":"lương";
 var chi=so(/chi cố định[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);var tenChi="chi cố định";
 if(!chi){chi=so(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà|nhà con thuê)[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);tenChi=/thuê/.test(s)?"tiền thuê nhà":"tiền nhà";}
 var _hp1314=dhHuaTra1314(s);
 if(_hp1314&&!dhHuaHopLe1314(_hp1314,gop)&&!(typeof kind!=="undefined"&&kind==="nha"))return null; /*tuViHoanVon1314: thieu ky/ai tra/so mo ho hoac mot lan nho hon gop thi khong chot A/B theo so dien bua*/
 var hua=_hp1314&&_hp1314.amount?_hp1314.amount:0;
 var huaKyTxt=_hp1314&&_hp1314.label?_hp1314.label:"mỗi tháng";
 var huaThangEq=_hp1314?_hp1314.monthlyEq:0;
 var huaMotLanDu=!!(_hp1314&&_hp1314.period==="once"&&hua>=gop);
 var huaNhan=/hứa\s*chia|mỗi tháng chia|chia[^.;]*triệu\s*(?:\/|một|mỗi)/.test(s)&&!/hứa\s*trả/.test(s)?"chia":"trả";
 var batDau=(t.match(/(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/i)||["",""])[1];
 var ben=(t.match(/(em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|đồng nghiệp|người quen|cậu|mợ|dì|chú|bác)/i)||["","phía bên kia"])[1].toLowerCase();
 var han=dhHanChu1530(t)||""; /*tuViNhacHan1530: mot bo trich han chu/so co guard, khong fallback ngay cuoi*/
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var giay95=[];["giấy chứng nhận","bảng dự toán","bản kê","bảng kê","hợp đồng","giấy phép","giấy đăng ký","bảng báo giá","báo giá","bảng giá","sổ chi","sổ sách","biên bản"].forEach(function(k){var m=(t.split("Việc con đang cân nhắc:").pop()).match(new RegExp(k+"[^.,;]{0,60}","i"));if(m){var g=m[0].split(" và ")[0].trim().replace(/\s+(rồi|trước|để|kèm).*$/,"");if(!giay95.some(function(x){return x.indexOf(g)>=0||g.indexOf(x)>=0;}))giay95.push(g);}});/*doiC95: giay to dung ten*/
 var giayTxt95=giay95.length?giay95.join(" và "):"giấy tờ ghi rõ số tiền, thời hạn "+huaNhan+" và đường rút lui";
 var tuoi=(t.match(/(\d{1,2})\s*tuổi/)||["",""])[1];
 var viecLam=(t.match(/(?:mở|kinh doanh|làm)\s+([^.,;]{3,40}?)(?:\s+hứa|\s+trả lời|,|\.|$)/i)||["",""])[1].trim();
 var coTien=!!(danh&&gop),conLai=coTien?danh-gop:0,tyLe=coTien?gop/danh*100:0;
 var thangDu=conLai>0&&chi?conLai/chi:0,hoanVon=(gop&&hua&&huaThangEq)?gop/huaThangEq:0;
 var du=luong&&chi?luong-chi:0,gayLai=du>0&&gop?gop/du:0;
 var mucAnToan=coTien?Math.min(danh/2,chi?Math.max(danh-12*chi,0):danh/2):0;
 var quaNua=tyLe>50,thieuDu=thangDu>0&&thangDu<12,hoanDai=hoanVon>24;
 var chot=(quaNua||thieuDu||hoanDai)?"B":((coTien&&chi&&thangDu>=12&&(huaMotLanDu||(hoanVon&&hoanVon<=24)))||thuan?"A":"B");/*khachThuLuan0218tarot: chot theo tien, khoan an toan di duong A*/
 var defChot=chot==="A"?defA:defB;
 var echo="Con kể rõ việc này"+(tuoi?", con "+tuoi+" tuổi":"")+(viecLam?", việc là "+viecLam+" cùng "+ben:"")
  +(han?", hạn con phải trả lời là ngày "+han:"")+(batDau?", tiền hứa "+huaNhan+" bắt đầu từ tháng "+batDau:"")+".";
 var tinh="";
 if(coTien)tinh=" Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(gop)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, còn lại "+fmt(conLai)+" triệu, tức khoảng "+fmt(100-tyLe)+"%"
  +(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+tenChi+" "+fmt(chi)+" triệu mỗi tháng":"")
  +(du?"; "+luongNhan+" "+fmt(luong)+" triệu mỗi tháng trừ "+tenChi+" còn dư "+fmt(du)+" triệu mỗi tháng trước các chi khác con chưa kể, nên nếu mất khoản "+fmt(gop)+" triệu, con phải dành lại khoảng "+fmt(gayLai)+" tháng phần dư ấy mới bù đủ":"")
  +(hua?(huaMotLanDu?"; số hứa "+huaNhan+" "+fmt(hua)+" triệu một lần"+(batDau?" kể từ tháng "+batDau:"")+", nhận đủ một lần ấy là hoàn đủ vốn góp, và tiền hứa ấy chưa về trước hạn con phải trả lời":"; số hứa "+huaNhan+" "+fmt(hua)+" triệu "+huaKyTxt+(batDau?" kể từ tháng "+batDau:"")+" phải khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn, và tiền hứa ấy chưa về trước hạn con phải trả lời"):"")
  +(chi?"; mức xuống tiền giữ được cả nửa khoản dành lẫn mười hai tháng "+tenChi+" là không quá "+fmt(mucAnToan)+" triệu":"")+".";
 var lyDo=chot==="A"?"Khoản này không quá nửa tiền con dành, phần dự phòng còn đủ mười hai tháng "+tenChi+" và số hứa "+huaNhan+(huaMotLanDu?" một lần nhận đủ là hoàn đủ vốn":" hoàn vốn trong khoảng "+fmt(hoanVon)+" tháng")+", nên đường A đi được nếu giấy tờ rõ ràng."
  :quaNua?"Khoản này đã quá nửa tiền con dành, một lần xuống tiền là con mất phần đệm lớn nhất của mình, thế việc thuận cũng không bù được chỗ này."
  :thieuDu?"Tiền còn lại sau khi xuống tiền chưa đủ mười hai tháng "+tenChi+", nhà con chưa có đệm an toàn để mạo hiểm."
  :hoanDai?"Số hứa "+huaNhan+" quá nhỏ so với khoản con bỏ ra, tiền của con nằm lâu mới hoàn vốn, rủi ro dồn hết về phía con."
  :"Thế việc chưa thuận cho việc xuống tiền lúc này, con giữ nhịp chắc và chờ dấu hiệu rõ hơn.";
 var p1="Thầy chốt: con chọn đường "+chot+" trước"+(defChot?" ("+defChot+")":"")+". "+echo+tinh+" "+lyDo
  +" Người quyết là con; "+ben+" là người cần đưa điều đã hứa ra giấy; thầy chỉ chốt theo đúng số con kể, không chắc trọn mười phần, hai dấu hiệu ở dưới để con đối chiếu với việc thật.";
 var giay95=[];["giấy chứng nhận","bảng dự toán","bản kê","bảng kê","hợp đồng","giấy phép","giấy đăng ký","bảng báo giá","báo giá","bảng giá","sổ chi","sổ sách","biên bản"].forEach(function(k){var m=(t.split("Việc con đang cân nhắc:").pop()).match(new RegExp(k+"[^.,;]{0,60}","i"));if(m){var g=m[0].split(" và ")[0].trim().replace(/\s+(rồi|trước|để|kèm).*$/,"");if(!giay95.some(function(x){return x.indexOf(g)>=0||g.indexOf(x)>=0;}))giay95.push(g);}});/*doiC95+doiA95: giay to dung ten con ke*/
 var giay=(giay95.length?giay95.join(" và ")+" ghi":"giấy tờ ghi")+" đủ ba mục: số tiền con bỏ ra, thời hạn "+huaNhan+(batDau?" từ tháng "+batDau:"")+", và đường rút lui khi việc không đi tiếp";
 var p2="Hai đường cho con nhìn rõ: đường A"+(defA?" ("+defA+")":"")+" chỉ thắng khi "+ben+" đưa "+giay+" "+moc+", khoản tiền không quá "+fmt(mucAnToan)+" triệu và tiền còn lại của con vẫn đủ dự phòng; đường A gãy khi giấy tờ thiếu một trong ba mục ấy, khoản tiền bị đòi tăng, hoặc hạn bị ép sớm hơn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ được tiền dự phòng và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi giấy tờ đường A đã đủ ba mục"+(gop>mucAnToan?", khoản tiền đã giảm còn không quá "+fmt(mucAnToan)+" triệu":"")+" mà con vẫn chưa quyết.";
 var doi=chot==="B"
  ?"Điều kiện duy nhất làm thầy đổi chốt: "+(coTien&&gop>mucAnToan?"khoản tiền giảm còn không quá "+fmt(mucAnToan)+" triệu và ":"")+ben+" đưa "+giay+" "+moc+"; thiếu một điều ấy, con giữ nguyên đường B, không đổi vì lời hứa miệng."
  :"Điều kiện duy nhất làm thầy đổi chốt: "+(giay95.length?giayTxt95:"giấy tờ")+" thiếu một trong ba mục số tiền, thời hạn "+huaNhan+", đường rút lui "+moc+", hoặc khoản tiền bị đòi tăng quá "+fmt(mucAnToan)+" triệu; gặp một điều ấy, con dừng đường A và giữ tiền.";
 var dau=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+(giay95.length?giayTxt95:"giấy tờ")+" của "+ben+" còn thiếu ít nhất một trong ba mục số tiền, thời hạn "+huaNhan+", đường rút lui"+(gop>mucAnToan?", hoặc khoản tiền vẫn quá "+fmt(mucAnToan)+" triệu":"")+". Dấu hiệu luận sai: "+moc+" mà "+(giay95.length?giayTxt95:"giấy tờ")+" đã đủ ba mục, "+(gop>mucAnToan?"khoản tiền đã giảm còn không quá "+fmt(mucAnToan)+" triệu và ":"")+"dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự ký vội."
  :"Dấu hiệu luận đúng: "+moc+", con đếm được "+(giay95.length?giayTxt95:"giấy tờ")+" của "+ben+" đủ ba mục số tiền, thời hạn "+huaNhan+", đường rút lui, và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà "+(giay95.length?giayTxt95:"giấy tờ")+" thiếu một trong ba mục ấy, số tiền bị đòi tăng, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viec="Việc con làm tiếp "+moc+": một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+(giay95.length?giayTxt95+" ghi":"giấy tờ ghi")+" số tiền, thời hạn "+huaNhan+" và đường rút lui trước khi con trả lời ngày "+(han||"hạn đã hẹn")+"”; hai, khi nhận giấy, con đối chiếu đúng ba mục ấy với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó; ba, "+moc+" con trả lời một đường cho rõ ràng, đừng để qua hạn mới quyết."/*doiC95v5: mot cau hoi cuoi*/;
 var paras=[p1+(huaMotLanDu?" Khoản hứa "+huaNhan+" "+fmt(hua)+" triệu một lần không phải tiền mỗi tháng; nhận đủ một lần ấy là hoàn đủ vốn góp, không cộng dồn theo tháng.":"")/*hoanVon1442*/];if(modelText)paras.push(dhGoCauSaiKy1442(t,modelText));paras.push(p2,doi,dau,viec);
 return {chot:chot,paras:paras,ben:ben,han:han};
}
function clean90(text,story){
 var x=String(text||"").replace(/\/\*[\s\S]*?\*\//g,"")/*markerLo0844*/.replace(/<!--[\s\S]*?-->/g,"").replace(/trước trước/g,"trước")
  .replace(/đường sinh đạo/gi,"đường sức sống").replace(/sinh đạo/gi,"đường sức sống")
  .replace(/đường tâm đạo/gi,"đường tình cảm").replace(/tâm đạo/gi,"đường tình cảm")
  .replace(/trí đạo/gi,"đường suy nghĩ").replace(/gò cái/gi,"phần thịt dưới ngón cái")
  .replace(/\((?:\d+(?:[.,]\d+)?\s*triệu[,;\s]*)+\)/g,"").replace(/giấy tờ pháp lý/g,"giấy tờ").replace(/pháp lý/g,"giấy tờ").replace(/giấy tờ giấy tờ/g,"giấy tờ");/*khachThuLuan0238giacmo*/
 var st=String(story||"");
 x=x.replace(/[^.!?]*(sự cẩn trọng tự nhiên|cơ thể đang cảnh báo|năng lực giữ gìn tài chính|bản năng phòng thủ|tin tưởng người thân|tâm trí con đang bảo vệ|trực giác nhạy bén|khó khăn lớn hơn về sau|rủi ro không thể đo đếm|điểm mù lớn nhất|nỗi lo thực tế|phản ánh nỗi lo)[^.!?]*[.!?]\s*/g,"");/*khachThuLuan0238giacmo: khong gan tam ly qua mo*/
 var _gc0238=(st.split("Việc con đang cân nhắc:").pop()).match(/giấy chứng nhận[^.,;]{0,60}/i);if(_gc0238)x=x.replace(/giấy phép kinh doanh/g,_gc0238[0].split(" và ")[0].trim());/*khachThuLuan0238giacmo: dung ten giay con ke*/
  /*khachThuLuan0258conso: con so mot cach tinh duy nhat (cong chu so ngay sinh, giu 11/22/33), thang ca nhan kem thang duong lich, khong gan tam ly tu con so*/
  var _bd0258=st.match(/ngày sinh\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if(_bd0258&&/xem con số của con/.test(st)){
   function _red0258(n){while(n>9&&n!==11&&n!==22&&n!==33){n=String(n).split("").reduce(function(a,c){return a+ +c;},0);}return n;}
   var _lp0258=_red0258((String(+_bd0258[1])+String(+_bd0258[2])+String(+_bd0258[3])).split("").reduce(function(a,c){return a+ +c;},0));
   var _now0258=new Date();
   var _py0258=_red0258(_red0258(+_bd0258[1])+_red0258(+_bd0258[2])+_red0258(_now0258.getFullYear()));
   var _pm0258=_red0258(_py0258+(_now0258.getMonth()+1));
   x=x.replace(/số đường đời\s*\d+/g,"số đường đời "+_lp0258)
    .replace(/đường đời\s*\d+/g,"đường đời "+_lp0258)
    .replace(/,?\s*và đang ở chặng thứ [^.]*?(?=\.)/g,"")
    .replace(/chặng thứ [^.]*?(?=\.)/g,"")
    .replace(/là năm cá nhân (\d+)/g,"là số năm $1 của con").replace(/năm cá nhân (\d+) là/g,"số năm $1 của con là");/*khachThuLuan0258consob*/
   x=x.split(/\n+/).map(function(par){return par.split(/(?<=[.!?])\s+/).filter(function(sn){
    if(new RegExp("^Tháng\\s*"+_pm0258+"\\s+này").test(sn.trim())&&_pm0258!==(_now0258.getMonth()+1))return false;
    if(/bao dung|ôm đồm|trách nhiệm với gia đình|linh hoạt, thích trải nghiệm|dễ làm con phân tâm|nhìn sâu sắc|thích phân tích|tư duy logic|sự cẩn trọng của con|Sự cẩn trọng của con|kỷ luật ngầm|quản lý tài chính cá nhân ổn định|dễ bị ảnh hưởng bởi tình cảm|thiếu kỷ luật|nhắc con phải giữ lời|năm của tiền bạc và quyết định|rất thuận lợi cho việc quản lý tài sản|dễ khiến con mất tiền|tháng của sự hợp tác và chờ đợi|năng lực quan sát|khả năng quan sát|chăm người quên mình|dễ khiến con ôm|cho con sự|mang đến sự|giúp con có cái nhìn|tài năng sẵn có|chỗ con mạnh tự nhiên|tháng [0-9]+ và ngày [0-9]+ là nhịp/.test(sn))return false;/*khachThuLuan0258consob*/
    return true;}).join(" ");}).filter(function(par){return par.trim();}).join("\n\n");
  }
 var ben=(st.match(/(em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|đồng nghiệp|cậu|mợ|dì|chú|bác)/i)||[])[1];
 if(ben){x=x.replace(/phía bên kia/gi,ben.toLowerCase());
  var _sh90=ben.toLowerCase().split(" ").slice(1).join(" ");
  if(_sh90==="vợ"||_sh90==="chồng"){var _bl=ben.toLowerCase();x=x.replace(new RegExp(_bl,"gi"),"^A").split(_sh90).join(_bl).split("^A").join(_bl);/*khachThuLuan0238giacmob: khong trung Em em chong*/}}
 if(/chi cố định/.test(st))x=x.replace(/tiền thuê nhà/g,"chi cố định");
 if(/hứa\s*trả/.test(st))x=x.replace(/lời hứa chia/g,"lời hứa trả").replace(/chậm chia/g,"chậm trả");
 if(/hứa\s*chia/.test(st)&&!/hứa\s*trả/.test(st))x=x.replace(/lời hứa trả/g,"lời hứa chia");
 x=x.replace(/[^.]*rất muốn thay đổi[^.]*\./g,"Lá đầu chỉ việc mới bắt đầu, chưa thay được giấy tờ và số tiền con kể.").replace(/[^.]*chính là nút thắt[^.]*\./g,"Lá giữa là chỗ còn khuất: giấy tờ và lời hứa chưa ghi rõ.").replace(/[^.]*nhẹ lòng nhất[^.]*\./g,"Lá cuối nhắc con giữ tiền dự phòng trước khi quyết việc lớn.").replace(/[^.]*dùng tình cảm để gắn kết[^.]*\./g,"");/*doiC95v5: la soi giay to, khong gan tam ly*/
 x=x.replace(/chăm người quên mình, cảm xúc ôm trong chưa nói ra/g,"chỗ còn khuất nằm ở giấy tờ và lời hứa chưa ghi rõ").replace(/gần tới đích mà đuối sức, nghỉ một nhịp trước chặng cuối/g,"đi chậm một nhịp, giữ tiền dự phòng trước khi quyết việc lớn");/*doiC95 giu nguyen*/
 var seen={},paras=x.split(/\n+/),kept=[];
 paras.forEach(function(p){p=p.trim();if(!p)return;
  if(/^Thầy hỏi con:?/.test(p)&&/\?/.test(p))return;
  var sents=p.split(/(?<=[.!?])\s+/).filter(function(sn){
   if(/\?\s*$/.test(sn)&&sn.indexOf("“")<0)return false;
   if(/^Thầy chốt|chọn đường [AB] trước|Ứng kỳ:|một công thức|Ai đỡ, ai cản, ai quyết|Dấu hiệu luận (đúng|sai):|Thầy tính|Thầy chốt thẳng|Thầy chốt lại|Thầy tách rõ|chỉ thay đổi chốt nếu|Điều kiện duy nhất|Điều duy nhất làm thầy đổi chốt|Thầy chỉ đổi chốt|Thầy đổi chốt nếu|Kiểm chứng:|Đường [AB] \(|Ngày dự phòng là ngày|luôn tiềm ẩn rủi ro|cân nhắc kỹ lưỡng/.test(sn))return false;
   if(/Thầy chốt giúp con một đường|Sau bảy ngày|Sau hai tuần|mốc bảy ngày|Hôm nay con làm một việc cụ thể|ba lá trải đều|ngủ đủ một đêm|cảm xúc đang dâng|quá vui hứa|quá lo bỏ cuộc|quá giận nói|chăm người quên mình|ôm trong chưa nói|gần tới đích mà đuối sức|Con đừng vội kết luận cả chuyện|nhịp thì đổi được|chủ động một bước nhỏ|Tính bằng số thật con kể|Việc cần xong trước|Con cứ đi một bước nhỏ|xem lại sau mốc thầy dặn|phần căng nhất không nằm ở kết quả xa|tự nghi ngờ bản thân|áp lực từ lời mời|chưa sẵn sàng để đối mặt|nhiệt huyết|mầm non vừa nhú|từ chối khéo|trau dồi kỹ năng|gắn bó tình cảm|chưa đủ sức để đảm bảo|đầy bấp bênh|Thầy tóm tắt cho con|Ba lá thầy mở cho con theo đúng thứ tự|Đọc liền ba lá|Phần khuất ở giữa chính là chỗ quyết định|tiến nhanh, rèn luyện|mặt tình cảm, lòng người|điểm mù của bài|hỏi thẳng một câu|đổi thay diễn ra bên trong|nền cũ rung|chuẩn bị đường lui/.test(sn))return false/*doiC95v6*/;/*doiC95 giu nguyen*/
   if(/^Con kể:/.test(sn.trim()))return false;
   if(sn.trim().length>30&&st.indexOf(sn.trim())>=0)return false;
   if(/Thầy chốt giúp con một đường|Sau bảy ngày|Sau hai tuần|mốc bảy ngày|Hôm nay con làm một việc cụ thể|ba lá trải đều|ngủ đủ một đêm|cảm xúc đang dâng|quá vui hứa|quá lo bỏ cuộc|quá giận nói|chăm người quên mình|ôm trong chưa nói|gần tới đích mà đuối sức|Con đừng vội kết luận cả chuyện|nhịp thì đổi được|chủ động một bước nhỏ|Tính bằng số thật con kể|Việc cần xong trước|Con cứ đi một bước nhỏ|xem lại sau mốc thầy dặn|phần căng nhất không nằm ở kết quả xa|tự nghi ngờ bản thân|áp lực từ lời mời|chưa sẵn sàng để đối mặt|nhiệt huyết|mầm non vừa nhú|từ chối khéo|trau dồi kỹ năng|gắn bó tình cảm|chưa đủ sức để đảm bảo|đầy bấp bênh|Thầy tóm tắt cho con|Ba lá thầy mở cho con theo đúng thứ tự|Đọc liền ba lá|Phần khuất ở giữa chính là chỗ quyết định|tiến nhanh, rèn luyện|mặt tình cảm, lòng người|điểm mù của bài|hỏi thẳng một câu|đổi thay diễn ra bên trong|nền cũ rung|chuẩn bị đường lui/.test(sn))return false/*doiC95v6*/;/*doiC95: bo generic/moc bia/calc trung*/
   if(/^Con kể:/.test(sn.trim()))return false;/*doiC95: bo echo nguyen loi ke*/
   if(sn.trim().length>30&&st.indexOf(sn.trim())>=0)return false;/*doiC95: cau echo nguyen van loi ke*/
   if(/muốn giúp đỡ|muốn giúp|sợ mất tiền|làm hài lòng|gồng mình|ích kỷ|cả nể|nể nang|lo âu|lo sợ|an tâm tuyệt đối|trụ cột|mất ngủ|cơ thể đang báo động|áp lực phải|ngại mất lòng|người kia sợ|nỗi lo|phân vân|tâm lý|năng lượng|ngại |bất an|dè dặt|kiên nhẫn|niềm tin|cả đời|cho thấy con là người|chứng tỏ con là|sức khỏe tốt|lo lắng cho người thân|kỳ vọng cao|Đường [AB]:|thầy cảm nhận|vũ trụ|định mệnh|số phận đã|chắc chắn sẽ|nhất định sẽ|100%|phước đức|thời vận|tạo phước|thị phi|bù lỗ|chưa chuẩn bị|tính cách|khả năng quản lý|biết giữ của|sự thận trọng|thận trọng|gò thịt|gò đầy|đường sự nghiệp/.test(sn)&&st.indexOf(sn.slice(0,18))<0)return false;
   var dm=sn.match(/(?:tháng\s*\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}\/\d{4})/g)||[];
   if(!dm.every(function(d){return st.indexOf(d.replace(/^tháng\s*/,""))>=0;}))return false;
   var key=sn.toLowerCase().replace(/[^a-zà-ỹ0-9]/g,"").slice(0,90);
   if(key.length>30&&seen[key])return false;seen[key]=1;return true;
  });
  if(sents.length)kept.push(sents.join(" "));
 });
 return kept.join("\n\n");
}
/*doiA95b doiA95-end*/


function model90(kind,story){/*doiA95: dung mo hinh bang du kien con ke theo thu tu con ke, loi thuong*/
 story=String(story||"");
 if(kind==="dream"){
  var imgs=[["nước","nước trong mơ là phần việc đang dâng lên, con nhìn mực nước là nhìn mức tiền và hạn đang ép tới"],
   ["răng","răng trong mơ gắn với một điều con sắp phải nói ra hoặc một khoản sắp phải chi, thầy không phán bệnh từ giấc mơ"],
   ["cầu","cầu trong mơ là chỗ nối hai phía của việc, cầu vững hay rung là giấy tờ nối hai phía đã chắc hay chưa"],
   ["mẹ","người mẹ trong mơ là hình ảnh người thân trong nhà, thầy không gán thành áp lực của người thật khi con chưa kể"],
   ["nhà","nhà trong mơ là chỗ ở và phần dự phòng của nhà con, nước hay lửa vào nhà là dấu nhắc kiểm lại phần đệm ấy"],
   ["lửa","lửa trong mơ là việc đang nóng và cần quyết nhanh, càng nóng càng phải nhìn giấy tờ trước khi gật đầu"],
   ["bay","bay trong mơ là mong muốn nhẹ gánh, thầy đọc vào đường nào giúp con nhẹ gánh mà vẫn giữ được dự phòng"],
   ["rơi","rơi trong mơ là cảm giác hụt chân khi một điều chưa có điểm tựa, điểm tựa ở việc này là giấy tờ và tiền còn lại"],
   ["hộp giấy","hộp giấy trong mơ là phần giấy tờ con đang giữ trong tay, thầy đối chiếu với giấy phía bên kia chưa đưa"],
   ["máy giặt","máy giặt trong mơ là việc đang quay mà chưa có đầu vào rõ, thầy nhìn vào giấy tờ và số tiền đầu vào của việc thật"],
   ["thềm","bậc thềm trong mơ là ngưỡng con sắp bước qua khi trả lời, thầy giữ mốc hạn và giấy tờ ở ngưỡng ấy"],
   ["gác","gác trong mơ là chỗ con đưa phần quan trọng lên cao cho khỏi ướt, thầy đối chiếu với tiền dự phòng con còn giữ"]];/*khachThuLuan0238giacmo*/
  var low=story.split("Việc con đang cân nhắc:")[0].toLowerCase();/*khachThuLuan0238giacmo: hinh chi o phan mo*/
  var hit=imgs.map(function(x){return {k:x[0],v:x[1],i:low.indexOf(x[0])};}).filter(function(x){return x.i>=0&&!/không\s*$|chưa\s*$/.test(low.slice(Math.max(0,x.i-6),x.i));})/*khachThuLuan0238giacmob: hinh phu dinh khong bat*/
   .sort(function(a,b){return a.i-b.i;}).slice(0,4);
  if(!hit.length)return "Thầy đọc giấc mơ theo đúng hình con kể, không thêm hình nào con không thấy trong mơ. Hình trong mơ chỉ nhắc con kiểm lại việc thật, không quyết thay giấy tờ và số tiền.";
  return "Thầy đọc đúng thứ tự hình con kể trong mơ: "+hit.map(function(x,n){return "hình "+(n+1)+" là "+x.k+", "+x.v;}).join("; ")
   +". Thứ tự ấy cho thấy việc đang đi từ chỗ nóng nhất tới chỗ cần điểm tựa, nên thầy chốt theo giấy tờ và số tiền ở trên, hình trong mơ chỉ nhắc con kiểm lại việc thật, không quyết thay giấy tờ.";
 }
 if(kind==="numbers"){
  var m=story.match(/ngày sinh\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(!m)return "";
  function red(n){while(n>9&&n!==11&&n!==22&&n!==33){n=String(n).split("").reduce(function(a,c){return a+ +c;},0);}return n;}
  function dig(n){return String(n).split("").join("+");}
  var d=+m[1],mo=+m[2],y=+m[3];
  var sumAll=String(d)+String(mo)+String(y);var lpRaw=sumAll.split("").reduce(function(a,c){return a+ +c;},0);var lp=red(lpRaw);
  var now=new Date();var pyRaw=red(d)+red(mo)+red(now.getFullYear());var py=red(pyRaw);
  var pmRaw=py+(now.getMonth()+1);var pm=red(pmRaw);
  var mean={1:"tự quyết và mở đường mới",2:"chờ đủ giấy tờ và đi từng bước",3:"nói rõ điều mình muốn bằng lời dễ hiểu",4:"giữ nền chắc, tiền dự phòng là trước hết",5:"thay đổi chỉ tốt khi còn đường lui",6:"giữ nhà và người thân yên ổn trước",7:"kiểm kỹ một mình trước khi gật đầu",8:"tiền bạc phải rõ số, rõ hạn, rõ giấy",9:"buông điều đã qua hạn, giữ phần còn lại cho nhà",11:"kiểm dấu hiệu nhỏ bằng việc thật trước khi gật đầu",22:"làm việc lớn bằng nền nhỏ chắc chắn",33:"giữ dự phòng của nhà mình trước khi giúp người khác"};
  return "Con số của con tính từng bước từ ngày sinh con ghi "+d+"/"+mo+"/"+y+": cộng các chữ số "+dig(sumAll)+" được "+lpRaw
   +(lp!==lpRaw?", rút gọn tiếp được số đường đời "+lp:" là số đường đời "+lp)+" ("+(mean[lp]||"")+")"
   +"; năm "+now.getFullYear()+" của con: số ngày sinh "+red(d)+" cộng số tháng sinh "+red(mo)+" cộng số năm "+now.getFullYear()+" rút gọn "+red(now.getFullYear())+" được "+pyRaw+", rút gọn là số năm của con là "+py+" ("+(mean[py]||"")+")"
   +"; tháng "+(now.getMonth()+1)+"/"+now.getFullYear()+" này: số năm của con "+py+" cộng tháng dương lịch "+(now.getMonth()+1)+" được "+pmRaw+", rút gọn là số tháng của con là "+pm+" ("+(mean[pm]||"")+"). Thầy gắn ba con số ấy vào đúng việc con kể: nhịp năm và tháng này hợp với đường nào giữ được dự phòng và giấy tờ rõ ràng, thầy chốt đường ấy ở trên, con số không thay được số tiền thật.";
 }
 if(kind==="cards")return "Ba lá soi đúng việc con kể: lá đầu là việc mới bắt đầu, chưa thay được giấy tờ; lá giữa là chỗ còn khuất, giấy tờ và lời hứa chưa ghi rõ; lá cuối nhắc con giữ tiền dự phòng trước khi quyết việc lớn. Ba lá không quyết thay số tiền, thầy chốt theo giấy tờ và hai dấu hiệu ở dưới.";/*doiC95v7: ba la soi giay to*/
 return "";
}
function doiC95Clean(story,text){/*doiC95: mot chot/mot dieu kien/dau dem duoc/calc du/giay to dung ten, bo generic+gan+lap*/
 story=String(story||"");text=String(text||"");
 if(!/góp/.test(story)||/căn nhà|căn hộ|ký cọc|đặt cọc/.test(story))return text;
 function num95(re){var m=story.match(re);if(!m)return null;var v=String(m[m.length-1]);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function fmt95(x){return String(Math.round(x*10)/10).replace(".",",");}
 var danh=num95(/(?:để dành|dành(?: được)?)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);
 var gop=num95(/góp[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);
 if(danh===null||gop===null||gop<=danh/2)return dhGoCauSaiKy1442(story,text);/*hoanVon1442*/
 var luong=num95(/lương[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);
 var chi=num95(/chi cố định[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);
 var _hp1314=dhHuaTra1314(story);var hua=(_hp1314&&dhHuaHopLe1314(_hp1314,gop))?_hp1314.amount:null;var huaKyTxt=_hp1314&&_hp1314.label?_hp1314.label:"mỗi tháng";var huaThangEq=_hp1314?_hp1314.monthlyEq:0;var huaMotLanDu=!!(_hp1314&&_hp1314.period==="once"&&hua!==null);/*tuViHoanVon1314*/
 if(_hp1314&&_hp1314.period!=="month")text=text.split(/\n\n+/).map(function(par){return par.split(/(?<=[.!?])\s+/).filter(function(x){return !/(hứa|hoàn vốn|hoàn đủ vốn)/.test(x)||!/(mỗi tháng|một tháng|\d+\s*tháng mới hoàn)/.test(x);}).join(" ");}).join("\n\n");
 var huaNhan=/hứa\s*chia/i.test(story)&&!/hứa\s*trả/i.test(story)?"chia":"trả";
 var tuThang=(story.match(/hứa[^.;]*?từ tháng\s*(\d{1,2}\/\d{4})/i)||[])[1]||"";
 var ben=(story.match(/(anh vợ|chị vợ|em vợ|anh chồng|chị chồng|em chồng|anh họ|chị họ|em họ|anh rể|em rể|chị dâu|em dâu|anh trai|chị gái|em trai|em gái|cậu|mợ|dì|chú|bác|cô|đồng nghiệp|bạn thân)/i)||[])[1]||"phía bên kia";
 ben=ben.charAt(0).toLowerCase()+ben.slice(1);
 var han=dhHanChu1530(story)||"hạn con nêu"; /*tuViNhacHan1530*/
 var giay=[];["giấy chứng nhận","bảng dự toán","bản kê","bảng kê","hợp đồng","giấy phép","giấy đăng ký","bảng báo giá","báo giá","bảng giá","sổ chi","sổ sách","biên bản"].forEach(function(k){
  var m=story.match(new RegExp(k+"[^.,;]{0,60}","i"));
  if(m){var g=m[0].split(" và ")[0].trim().replace(/\s+(rồi|trước|để|kèm).*$/,"");if(!giay.some(function(x){return x.indexOf(g)>=0||g.indexOf(x)>=0;}))giay.push(g);}});
 var giayTxt=giay.length?giay.join(" và "):"văn bản đủ điều kiện con kể";
 var nguong=fmt95(danh/2);
 /* bo cau generic/bia/gan tam ly + cau calc trung cua may chu */
 var bo95=/(hợp đồng đầu ra|tài khoản riêng biệt|quản lý dòng tiền|ngủ đủ một đêm|cảm xúc đang dâng|quá vui hứa|quá lo bỏ cuộc|quá giận nói|chăm người quên mình|ôm trong chưa nói|gần tới đích mà đuối sức|Hôm nay con làm một việc cụ thể|ba lá trải đều|Con đừng vội kết luận cả chuyện|nhịp thì đổi được|chủ động một bước nhỏ|Con cứ đi một bước nhỏ|xem lại sau mốc thầy dặn|Sau bảy ngày con nhìn lại|Sau hai tuần con xem lại|mốc bảy ngày|Thầy chốt giúp con một đường|chưa dám hỏi thẳng|chưa hỏi thẳng phía|phần căng nhất không nằm ở kết quả xa|Việc con làm được ngay:|gửi tiết kiệm khoản|dự toán chi phí vận hành|khả năng chịu đựng tài chính|bảng tính riêng|Trong 3-7 ngày|đảm bảo an toàn tài chính|Người quyết định trực tiếp|rà soát lại sổ sách|thanh khoản được ngay|quỹ dự phòng sụt|trụ được khoảng|gặp người tốt nâng đỡ|Ba lá thầy mở cho con theo đúng thứ tự|Đọc liền ba lá|Phần khuất ở giữa chính là chỗ quyết định|Hai đường con kể:|chiếm khoảng|tài sản tích lũy|vượt qua một nửa|Việc con làm được trước|kiểm tra lại khả năng tài chính|gửi tiết kiệm số tiền|tăng quỹ dự phòng|rủi ro lớn khi tiền chưa về|bản sao hợp đồng)/i;/*doiC95v6*/
 text=text.split(/\n\n+/).map(function(par){
  return par.split(/(?<=[.!?])\s+/).filter(function(s){return !bo95.test(s)&&!/^\d+\.\s/.test(s.trim());}).join(" ");/*doiC95v2*/
 }).filter(function(par){return par.trim();}).join("\n\n");
 /* bo echo nguyen loi ke cua may chu (da co echo hai duong o duoi) */
 text=text.replace(/Con kể:\s*Con (?:nam|nữ)?\s*\d*\s*tuổi?[^\n]*?(?=Ba lá thầy mở|Thầy chốt|Vuốt chòm|$)/,"");
 /* khu trung cau nguyen van + chot thu hai */
 var seen95={},chot95=0;
 text=text.split(/\n\n+/).map(function(par){
  return par.split(/(?<=[.!?])\s+/).filter(function(s){
   var k=s.trim().toLowerCase();if(!k)return false;
   if(seen95[k])return false;seen95[k]=1;
   if(/chọn đường [AB]/.test(s)&&/Thầy chốt/.test(s)){chot95++;if(chot95>1)return false;}
   return true;}).join(" ");
 }).filter(function(par){return par.trim();}).join("\n\n");
 text=text.replace(/ngôi nhà con vừa kể/g,"việc con vừa kể").replace(/(^|\n\n)(?:\d+\.\s*)+(?=\n\n|$)/g,"$1").replace(/\s+(?:\d+\.\s*)+(?=Thầy nói thêm)/g," ").replace(/Thầy dặn con\s+Con /g,"Thầy dặn con: con ").replace(/Thầy dặn con\s+Cố lên/g,"Thầy dặn con: cố lên").replace(/(^|\n\n)\d+\.\s+(?=[A-ZÀ-Ỹ])/g,"$1")/*doiC95v7: runtime sai ho + so mo coi*//*doiC95: bo so thu tu mo coi*/
  .replace(/và điều kiện đổi chốt ở trên đã đủ và/g,"và")
  .replace(/xin giấy tờ và bảng thu chi/g,"xin "+giayTxt)
  .replace(/lương dư mỗi tháng vẫn nguyên/g,luong!==null&&chi!==null?("lương dư "+fmt95(luong-chi)+" triệu một tháng vẫn nguyên"):"phần lương dư mỗi tháng vẫn nguyên");
 /* calc du mot khoi duy nhat */
 var calc95="Thầy tính theo số con kể: góp "+fmt95(gop)+" triệu là "+fmt95(gop/danh*100)+"% của "+fmt95(danh)+" triệu con dành được, góp xong con còn "+fmt95(danh-gop)+" triệu"
  +(chi!==null?"; số còn lại đủ khoảng "+fmt95((danh-gop)/chi)+" tháng chi cố định "+fmt95(chi)+" triệu":"")
  +(luong!==null&&chi!==null?"; lương "+fmt95(luong)+" triệu trừ chi cố định còn dư "+fmt95(luong-chi)+" triệu một tháng":"")
  +(hua!==null?(huaMotLanDu?"; lời hứa "+huaNhan+" "+fmt95(hua)+" triệu một lần"+(tuThang?" từ tháng "+tuThang:"")+", nhận đủ một lần ấy là hoàn đủ vốn góp":"; lời hứa "+huaNhan+" "+fmt95(hua)+" triệu "+huaKyTxt+(tuThang?" từ tháng "+tuThang:"")+" thì khoảng "+fmt95(gop/huaThangEq)+" tháng mới hoàn đủ vốn góp, chưa kể kỳ nào chậm "+huaNhan):"")
  +"; đi đường B con giữ nguyên "+fmt95(danh)+" triệu.";
 if(/Thầy tính theo số con kể:[^\n]*/.test(text))text=text.replace(/Thầy tính theo số con kể:[^\n]*/,calc95);
 else text=text.replace(/\s+$/,"")+"\n\n"+calc95;
 /* bo cau calc le trung so voi khoi calc */
 text=text.split(/\n\n+/).map(function(par){
  return par.split(/(?<=[.!?])\s+/).filter(function(s){
   if(s.indexOf("Thầy tính theo số con kể:")===0)return true;
   return !/(chiếm tới [\d.,]+%|hoàn vốn|dự phòng trong \d+ tháng|Tính bằng số thật con kể)/.test(s);
  }).join(" ");
 }).filter(function(par){return par.trim();}).join("\n\n");
 /* echo hai duong dung dinh nghia con ke, ngay sau doan chot */
 var def95=story.match(/đường\s*A\s*là\s*([^.;]+?)[,.;]\s*(?:đường\s*)?B\s*là\s*([^.;]+)/i);
 if(def95&&text.indexOf("Con kể rõ: đường A là")<0){
  var echo95="Con kể rõ: đường A là "+def95[1].trim()+", đường B là "+def95[2].trim()+".";
  var paras95=text.split(/\n\n+/);paras95.splice(1,0,echo95);text=paras95.join("\n\n");}
 /* mot dieu kien duy nhat, giay to dung ten + nguong so */
 var dieu95="Điều kiện duy nhất để thầy đổi chốt: trước "+han+", "+ben+" đưa đủ "+giayTxt+" ghi rõ số tiền góp "+fmt95(gop)+" triệu, hứa "+huaNhan+(hua!==null?" "+fmt95(hua)+" triệu "+huaKyTxt:"")/*hoanVon1442 dieu kien dung ky ke, cam ghi cung mot thang*/+(tuThang?" từ tháng "+tuThang:"")+" và điều kiện rút tiền, đồng thời khoản góp giảm còn không quá nửa tiền con dành (không quá "+nguong+" triệu); thiếu một điều thì con giữ nguyên đường B.";
 if(/Điều kiện duy nhất[^\n]*/.test(text))text=text.replace(/Điều kiện duy nhất[^\n]*/g,dieu95);
 else if(/Điều duy nhất làm thầy đổi chốt:[^\n]*/.test(text))text=text.replace(/Điều duy nhất làm thầy đổi chốt:[^\n]*/g,dieu95);
 else text=text.replace(/\s+$/,"")+"\n\n"+dieu95;
 /* viec ba buoc dem duoc */
 var viec95="Việc con làm xong trước "+han+": một, hôm nay con nhắn "+ben+" xin "+giayTxt+" để còn dấu vết; hai, con đọc kỹ từng món giấy ấy, đối chiếu số tiền góp, hứa "+huaNhan+" và điều kiện rút tiền với số thầy vừa tính; ba, trước "+han+" con trả lời một đường bằng tin nhắn, chưa đủ giấy thì giữ đường B và chưa chuyển tiền.";
 if(/Việc con làm (?:tiếp|xong trước)[^\n]*/.test(text))text=text.replace(/Việc con làm (?:tiếp|xong trước)[^\n]*/g,viec95);
 else text=text.replace(/\s+$/,"")+"\n\n"+viec95;
 /* mot cap dau dem duoc neo han + ben kia + nguong */
 var dau95="Dấu hiệu luận đúng: tới "+han+" mà "+giayTxt+" của "+ben+" vẫn thiếu một món, hoặc khoản góp vẫn quá "+nguong+" triệu, thì giữ đường B là đúng. Dấu hiệu luận sai: trước "+han+", "+ben+" đưa đủ "+giayTxt+" rõ ràng và khoản góp giảm còn không quá "+nguong+" triệu, khi ấy con quay lại kể thầy nghe để đổi chốt.";
 text=text.replace(/\s*Dấu hiệu luận đúng:[^\n]*?(?=\n\n|$)/g,"");
 var tail95=text.match(/\n\n(Thầy hỏi con:|Thầy dặn con|Cố lên con|Con cứ đi)[\s\S]*$/);
 if(tail95)text=text.slice(0,tail95.index)+"\n\n"+dau95+tail95[0];
 else text=text.replace(/\s+$/,"")+"\n\n"+dau95;
 /* cau hoi cuoi: giay nao chua dua, neo han + ben kia, khong gan tam ly */
 var q95="Thầy hỏi con: trước "+han+", món giấy nào trong "+giayTxt+" "+ben+" chưa đưa cho con đọc, và điều kiện rút tiền ghi ra sao?";
 if(/Thầy hỏi con:[^\n]*\?/.test(text))text=text.replace(/Thầy hỏi con:[^\n]*\?/g,q95);
 else text=text.replace(/\s+$/,"")+"\n\n"+q95;
 return text.replace(/\n{3,}/g,"\n\n").trim();
}

function dhAB2115(story,text,cleanOnly2115){
 story=String(story||""); text=String(text||"");
 {if(!window.dhYTeCanhBaoAB||!window.dhYTeDaCoCanhBao||!window.dhYTeCatDeXuat)return "Thầy không chọn ngày hay lúc khám, điều trị, phẫu thuật thay cơ sở y tế con nhé. Ngày giờ việc này con theo lịch của cơ sở y tế và lời dặn của bác sĩ đang theo con, đừng chờ ngày đẹp mà lỡ lịch điều trị. Việc con làm tiếp: hỏi cơ sở y tế tiêu chí xếp lịch, xác nhận lịch bằng tin nhắn hoặc giấy hẹn, sắp xếp người đi cùng và chuẩn bị giấy tờ, thuốc đang dùng theo lời dặn của bác sĩ. Thầy chưa soạn lời kể chọn ngày và chưa trừ điểm của con đâu.";/*yteFailClosed2128v8 fail-closed: thieu cong/cat thi khong hien de xuat ngay*/var _yte8=window.dhYTeCanhBaoAB(story,"vi");if(_yte8)return _yte8;if(window.dhYTeDaCoCanhBao(text))return window.dhYTeCatDeXuat(text,"vi");if(window.dhNgayChan2129){var _nc8=window.dhNgayChan2129(story,"vi");if(_nc8)return _nc8;}}/*yteFailClosed2128v8*/
 text=text.replace(/\/\*[\s\S]*?\*\//g,"")/*markerLo0844*/.replace(/<!--[\s\S]*?-->/g,"").replace(/[ \t]+\n/g,"\n");


 /*doiE2149b: hoi them khong A/B van go bia + dau dem duoc*/
 if(!(/đường\s*a/i.test(story)&&/đường\s*b/i.test(story))){
  var _hanB=dhHanChu1530(story); /*tuViNhacHan1530*/
  var _benB=(story.match(/(anh vợ|chị vợ|em vợ|anh chồng|chị chồng|em chồng|anh họ|chị họ|em họ|anh rể|em rể|chị dâu|em dâu|anh trai|chị gái|em trai|em gái|bạn thân|đồng nghiệp)/i)||[])[1];
  if(_hanB&&_benB){
   text=text.split(/\n\n+/).map(function(par){
    if(/^Dấu hiệu cho thấy hướng này đúng/.test(par.trim()))
     return "Dấu hiệu luận đúng: trước "+_hanB+", "+_benB+" đưa đủ giấy tờ con kể ghi rõ số tiền, thời hạn và điều kiện rút lui, thì hướng này là đúng.";
    if(/^Dấu hiệu cho thấy hướng này chưa ổn/.test(par.trim()))
     return "Dấu hiệu luận sai: trước "+_hanB+", "+_benB+" chưa đưa đủ giấy tờ con kể hoặc số tiền bị đòi tăng, khi ấy con dừng lại và kể thầy nghe, đừng chuyển tiền.";
    return par.split(/(?<=[.!?])\s+/).filter(function(s){
     return !/(cam kết hoàn vốn|ưu tiên hoàn trả|kế hoạch kinh doanh|báo cáo tài chính|khấu hao|giá trị thanh lý|cảm thấy an tâm|không còn lo lắng)/i.test(s);
    }).join(" ");
   }).filter(function(par){return par.trim();}).join("\n\n")
   .replace(/Việc con làm được ngay:[\s\S]*?(?=\n\n|$)/g,"Việc con làm xong trước "+_hanB+": xin "+_benB+" giấy tờ con kể ghi rõ số tiền, thời hạn và điều kiện rút lui; chưa đủ thì chưa chuyển tiền.")
  }
 }
 if(!/đường\s*a/i.test(story)||!/đường\s*b/i.test(story))return text;
 function num(re){var m=story.match(re);if(!m)return null;var v=String(m[m.length-1]);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));/*doiC90_2147: 1.050 trieu la mot nghin khong tram nam muoi*/}/*khachThuLuan2115*/
 function fmt(x){return String(Math.round(x*10)/10).replace(".",",");}
 var danh=num(/(?:để dành|dành(?: được)?)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);
 var gop=num(/(?:góp|đóng(?!\s*(?:gói|hộp|chai|thùng|bao|túi|lon|kiện))|hùn(?: vốn)?|nộp)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);/*khachThuLuan0538dongGoi*/
 if(danh===null||gop===null)return dhKhongTien2130(story,text);/*doiD2130*/
 var luong=num(/(lương|thu nhập)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);
 var luongNhan=/thu nhập/i.test(story)&&!/lương/i.test(story)?"thu nhập":"lương";
 var chi=num(/chi cố định[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);
 var chiNhan="chi cố định";
 if(chi===null){chi=num(/(?:tiền nhà|thuê nhà|tiền thuê)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)?)\s*triệu/i);chiNhan=/thuê/i.test(story)?"tiền thuê nhà":"tiền nhà";}
 var _hp1314=dhHuaTra1314(story);var hua=(_hp1314&&dhHuaHopLe1314(_hp1314,gop))?_hp1314.amount:null;var huaKyTxt=_hp1314&&_hp1314.label?_hp1314.label:"mỗi tháng";var huaThangEq=_hp1314?_hp1314.monthlyEq:0;var huaMotLanDu=!!(_hp1314&&_hp1314.period==="once"&&hua!==null);/*tuViHoanVon1314*/
 if(_hp1314&&_hp1314.period!=="month")text=text.split(/\n\n+/).map(function(par){return par.split(/(?<=[.!?])\s+/).filter(function(x){return !/(hứa|hoàn vốn|hoàn đủ vốn)/.test(x)||!/(mỗi tháng|một tháng|\d+\s*tháng mới hoàn)/.test(x);}).join(" ");}).join("\n\n");
 var huaNhan=/hứa\s*chia/i.test(story)&&!/hứa\s*trả/i.test(story)?"chia":"trả";
 var ben=(story.match(/(anh vợ|chị vợ|em vợ|anh chồng|chị chồng|em chồng|anh họ|chị họ|em họ|anh rể|em rể|chị dâu|em dâu|anh trai|chị gái|em trai|em gái|bạn thân|đồng nghiệp)/i)||[])[1]||"phía bên kia";
 ben=ben.charAt(0).toLowerCase()+ben.slice(1);
 var han=dhHanChu1530(story)||"hạn con nêu"; /*tuViNhacHan1530*/
 /* nhan dung loi ke */
 if(chiNhan==="chi cố định")text=text.replace(/tiền thuê nhà/g,"chi cố định").replace(/trừ thuê nhà/g,"trừ chi cố định");
 if(huaNhan==="trả")text=text.replace(/lời hứa chia/g,"lời hứa trả").replace(/chậm chia/g,"chậm trả");
 if(huaNhan==="chia")text=text.replace(/lời hứa trả/g,"lời hứa chia").replace(/chậm trả/g,"chậm chia");
 /* go gan tam ly khach chua ke + nguoi quyet dung la con */
 text=text.split(/\n\n+/).map(function(par){
  return par.split(/(?<=[.!?])\s+/).filter(function(s){
   return !/(nỗi lo con giữ|nghe điều người kia sợ|muốn giúp đỡ|muốn giúp|sợ mất tiền|làm hài lòng|gồng mình|ích kỷ|lo lắng nhất|cả nể|lo âu|lo sợ|an tâm hơn)/i.test(s)||story.indexOf(s.slice(0,18))>=0;
  }).join(" ");
 }).filter(function(par){return par.trim();}).join("\n\n");
 text=text.replace(/Người quyết định là [^,.\n]+/g,"Người quyết định là con")
          .replace(/Ai quyết: [^.\n]+\./g,"Ai quyết: con là người quyết chọn đường nào.")/*doiD2130b*/
          .replace(/Ai đỡ: Chưa có người đỡ[^.\n]*\.\s*/g,"")
          .replace(/người quyết là [^,.\n]+/g,"người quyết là con");
 /* dieu kien doi bia (hoan tra/6 thang khach chua ke) go khoi cau chot */
 text=text.replace(/,\s*trừ khi[^.\n]*(hoàn trả|6 tháng|sáu tháng)[^.\n]*/i,"");

 /*khachThuLuan2155: mot chot/mot dieu kien/mot cau hoi cuoi, moc chi tu loi ke*/
 text=text.replace(/\n\nThầy chốt lại cho rõ:[\s\S]*?(?=\n\n|$)/,"")
  .replace(/\n\nThầy hỏi con: trước trước[^\n]*/,"")
  .replace(/, điều kiện duy nhất để thầy đổi chốt là[^.\n]*hoàn trả[^.\n]*/i,"")
  .replace(/Ai quyết:[^.\n]*\./,"Ai quyết: con là người quyết định việc chi tiền của con.")
  .replace(/trước trước/g,"trước");
 text=text.split(/\n\n+/).map(function(par){
  return par.split(/(?<=[.!?])\s+/).filter(function(s){
   var dm=s.match(/(?:tháng\s*\d{1,2}\/\d{4}|\d{1,2}\/\d{1,2}\/\d{4})/g)||[];
   return dm.every(function(d){return story.indexOf(d.replace(/^tháng\s*/,""))>=0||story.indexOf(d)>=0;});
  }).join(" ");
 }).filter(function(par){return par.trim();}).join("\n\n");

 /*doiE2149: go danh sach rong + dieu kien bia, giay to con ke vao viec/dau*/
 text=text.replace(/Việc con làm được trước [^\n]*:\s*[\d.\s]*(?=\n\n|$)/g,"").replace(/^\s*\d+\.\s*$/gm,"")
  .replace(/\n{3,}/g,"\n\n");
 (function(){var bia=/(lợi nhuận độc lập|cam kết lợi nhuận|doanh thu|báo cáo tài chính|kế hoạch kinh doanh|thẩm định giá)/i;
  if(bia.test(text)&&!bia.test(story)){
   text=text.split(/\n\n+/).map(function(par){
    return par.split(/(?<=[.!?])\s+/).map(function(s){
     if(!bia.test(s))return s;
     if(/^Thầy chốt/.test(s))return s.split(/,?\s*trừ khi/)[0].replace(/[,;]+$/,"")+".";
     return "";}).filter(function(s){return s;}).join(" ");
   }).filter(function(par){return par.trim();}).join("\n\n");
   /* cau chot bi cat mat phan tru khi bia: khoi phuc dau cham */
   text=text.replace(/(Thầy chốt: con chọn đường [AB] trước),?\s*(?=\n\n|$)/,"$1.");
  }})();
 var giay2149=[];["giấy chứng nhận","bảng dự toán","bản kê","bảng kê","hợp đồng","giấy phép","giấy đăng ký","bảng báo giá","báo giá","bảng giá","sổ chi","sổ sách","biên bản"].forEach(function(k){var m=story.match(new RegExp(k+"[^.,;]{0,60}","i"));if(m){var g=m[0].split(" và ")[0].trim().replace(/\s+(rồi|trước|để|kèm).*$/,"");if(!giay2149.some(function(x){return x.indexOf(g)>=0||g.indexOf(x)>=0;}))giay2149.push(g);}});
 var giayTxt2149=giay2149.length?giay2149.join(" và "):"văn bản đủ điều kiện con kể";

 /*doiE2149b: go so thu tu rong + khoi viec may chu trung + hoan von bia*/
 text=text.replace(/Việc con làm được trước [^\n]*:[\s\S]*?(?=\n\n|$)/g,"")
  .replace(/^\s*\d+\.\s*/gm,"").replace(/\b\d+\.\s+(?=\d+\.)/g,"")
  .replace(/văn bản cam kết hoàn vốn[^,.]*/g,"giấy tờ con kể")
  .replace(/cam kết hoàn vốn/g,"xác nhận bằng văn bản")
  .replace(/\n{3,}/g,"\n\n");
 if(cleanOnly2115)return dhGoCauSaiKy1442(story,text.replace(/\s*Dấu hiệu luận (đúng|sai):[^.\n]*\./g,""));/*hoanVon1442*/
 var quaNua=gop>danh/2;
 var chotB=/chọn đường B|giữ tiền|giữ số tiền/i.test(text)||quaNua;
 if(_hp1314&&!dhHuaHopLe1314(_hp1314,gop)){chotB=true;text=text.replace(/chọn đường A trước/g,"chọn đường B trước");} /*tuViHoanVon1314 chotB: thieu ky/ai tra/so mo ho/mot lan con thieu von thi khong chon A theo khoan ay*/
 if(!/Thầy chốt/i.test(text))text="Thầy chốt: con chọn đường "+(chotB?"B":"A")+" trước.\n\n"+text;
 var pieces=[];
 function has(v){return text.indexOf(v)>=0;}
 var pct=fmt(gop/danh*100)+"%", conLai=fmt(danh-gop);
 if(!has(pct)||!has(conLai+" triệu"))pieces.push("khoản góp "+fmt(gop)+" triệu là "+pct+" của "+fmt(danh)+" triệu con dành được, góp xong con còn "+conLai+" triệu");
 if(chi!==null&&!has(fmt((danh-gop)/chi)+" tháng"))pieces.push("số còn lại đủ khoảng "+fmt((danh-gop)/chi)+" tháng "+chiNhan+" "+fmt(chi)+" triệu");
 if(luong!==null&&chi!==null&&!has("dư "+fmt(luong-chi)))pieces.push(luongNhan+" "+fmt(luong)+" triệu trừ "+chiNhan+" còn dư "+fmt(luong-chi)+" triệu một tháng");
 if(hua!==null&&!has(huaMotLanDu?"một lần":fmt(gop/huaThangEq)+" tháng"))pieces.push(huaMotLanDu?("lời hứa "+huaNhan+" "+fmt(hua)+" triệu một lần, nhận đủ một lần ấy là hoàn đủ vốn góp"):("lời hứa "+huaNhan+" "+fmt(hua)+" triệu "+huaKyTxt+" thì khoảng "+fmt(gop/huaThangEq)+" tháng mới hoàn đủ vốn góp, chưa kể kỳ nào chậm "+huaNhan));/*tuViHoanVon1314*/
 var add=[];
 pieces.push("đi đường B con giữ nguyên "+fmt(danh)+" triệu và lương dư mỗi tháng vẫn nguyên");/*doiE2149*/
 if(pieces.length)add.push("Thầy tính theo số con kể: "+pieces.join("; ")+".");
 if(!/đổi chốt/i.test(text)||(quaNua&&!/không quá nửa/i.test(text)))
  add.push("Điều duy nhất làm thầy đổi chốt: trước "+han+", "+ben+" đưa đủ "+giayTxt2149+" xác nhận bằng văn bản đúng điều kiện con đã kể"+(quaNua?" và khoản góp giảm còn không quá nửa số tiền con dành được":"")+"; thiếu một điều thì giữ nguyên chốt này.");
 if(!/Việc con làm xong trước|Việc cần xong trước/i.test(text)||(giay2149.length&&text.indexOf(giay2149[0])<0))
  add.push("Việc con làm xong trước "+han+": xin "+ben+" "+giayTxt2149+" ghi rõ số tiền góp, hứa "+huaNhan+" thế nào từ tháng nào, thời hạn và điều kiện rút lui khi việc chậm; con tự tính lại phần còn lại sau khi góp, chưa đủ các điều ấy thì trả lời giữ đường "+(chotB?"B":"A")+" trước hạn, chưa chuyển tiền.");/*doiE2149*/
 /* mot cap dau duy nhat, dung chieu chot, neo han + ben kia */
 text=text.replace(/\s*Dấu hiệu luận (đúng|sai):[^.\n]*\./g,"");
 var dauDung=chotB
  ?"Dấu hiệu luận đúng: trước "+han+", "+ben+" chưa đưa đủ "+giayTxt2149+" như điều kiện trên"+(quaNua?" hoặc khoản góp vẫn quá nửa tiền con dành":"")+", nên giữ tiền là đúng."
  :"Dấu hiệu luận đúng: trước "+han+", mọi điều hứa đã rõ bằng văn bản và khoản góp vẫn trong phần con dành được, nên đi tiếp là đúng.";
 var dauSai=chotB
  ?"Dấu hiệu luận sai: trước "+han+", "+ben+" đưa đủ "+giayTxt2149+" và điều kiện đổi chốt ở trên đã đủ"+(quaNua?" và khoản góp giảm còn không quá nửa tiền con dành":"")+", khi ấy con quay lại kể thầy nghe để đổi chốt."
  :"Dấu hiệu luận sai: trước "+han+", văn bản thiếu điều đã hứa hoặc khoản góp đội lên quá nửa tiền con dành, khi ấy con dừng lại, đừng chốt tiếp.";
 /*doiC90_2147: ba la soi vao viec + bo moc generic khi da co han that*/
 text=text.replace(/[^.!?\n]*(sau bảy ngày|trong bảy ngày|bảy ngày tới|hẹn mốc bảy ngày|Sau hai tuần con xem lại)[^.!?\n]*[.!?]/gi,"")
          .replace(/Bài toàn lá nhỏ[^.!?\n]*[.!?]/g,"")
          .replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,"\n\n");
 text=text.replace(/Thầy chỉ đổi chốt sang đường [AB] nếu[^.!?\n]*[.!?]/g,"").replace(/Thầy chỉ đổi chốt khi/g,"Điều kiện duy nhất làm thầy đổi chốt là khi").replace(/Tuyệt đối không/g,"Chưa").replace(/trước ngày (\d{2}\/\d{2})\/\d\./g,"trước "+han+".");/*doiC90_2147 vong3*/
 var _la90=text.match(/Việc lúc này là ([^;]+); Điều con chưa nhìn rõ là ([^;]+); Hướng đi nhẹ lòng hơn là ([^.]+)\./)||text.match(/gồm ([^,]+), ([^,]+?) và ([^.]+?)\./);
 if(_la90)add.push("Ba lá soi vào đúng việc con kể: lá đầu "+_la90[1].trim()+" là chỗ việc đang căng giữa con và "+ben+"; lá giữa "+_la90[2].trim()+" là điểm mù thầy chốt phải mở bằng giấy tờ trước "+han+" — khoản góp, khoản hứa và cách rút tiền ghi rõ bằng văn bản, chưa ghi rõ thì chưa coi là chắc; lá cuối "+_la90[3].trim()+" nghiêng về đường "+(chotB?"B":"A")+" thầy đã chốt, đi chậm mà giữ được tiền dự phòng của con.");
 /*doiC90_2147: ba la soi vao viec + bo moc generic khi da co han that*/
 text=text.replace(/[^.!?\n]*(sau bảy ngày|trong bảy ngày|bảy ngày tới|hẹn mốc bảy ngày|Sau hai tuần con xem lại)[^.!?\n]*[.!?]/gi,"")
          .replace(/Bài toàn lá nhỏ[^.!?\n]*[.!?]/g,"")
          .replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,"\n\n");
 text=text.replace(/Thầy chỉ đổi chốt sang đường [AB] nếu[^.!?\n]*[.!?]/g,"");/*doiC90_2147 vong2: mot dieu kien duy nhat*/
 var _la90=text.match(/Việc lúc này là ([^;]+); Điều con chưa nhìn rõ là ([^;]+); Hướng đi nhẹ lòng hơn là ([^.]+)\./)||text.match(/gồm ([^,]+), ([^,]+?) và ([^.]+?)\./);
 if(_la90)add.push("Ba lá soi vào đúng việc con kể: lá đầu "+_la90[1].trim()+" là chỗ việc đang căng giữa con và "+ben+"; lá giữa "+_la90[2].trim()+" là điểm mù thầy chốt phải mở bằng giấy tờ trước "+han+" — khoản góp, khoản hứa và cách rút tiền ghi rõ bằng văn bản, chưa ghi rõ thì chưa coi là chắc; lá cuối "+_la90[3].trim()+" nghiêng về đường "+(chotB?"B":"A")+" thầy đã chốt, đi chậm mà giữ được tiền dự phòng của con.");
 /*doiC90_2147: ba la soi vao viec + bo moc generic khi da co han that*/
 text=text.replace(/[^.!?\n]*(sau bảy ngày|trong bảy ngày|bảy ngày tới|hẹn mốc bảy ngày|Sau hai tuần con xem lại)[^.!?\n]*[.!?]/gi,"")
          .replace(/Bài toàn lá nhỏ[^.!?\n]*[.!?]/g,"")
          .replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,"\n\n");
 var _la90=text.match(/Việc lúc này là ([^;]+); Điều con chưa nhìn rõ là ([^;]+); Hướng đi nhẹ lòng hơn là ([^.]+)\./);
 if(_la90)add.push("Ba lá soi vào đúng việc con kể: lá đầu "+_la90[1].trim()+" là chỗ việc đang căng giữa con và "+ben+"; lá giữa "+_la90[2].trim()+" là điểm mù thầy chốt phải mở bằng giấy tờ trước "+han+" — khoản góp, khoản hứa và cách rút tiền ghi rõ bằng văn bản, chưa ghi rõ thì chưa coi là chắc; lá cuối "+_la90[3].trim()+" nghiêng về đường "+(chotB?"B":"A")+" thầy đã chốt, đi chậm mà giữ được tiền dự phòng của con.");
 add.push(dauDung+" "+dauSai);
 var block=add.join("\n\n");
 /* chen truoc loi dan cuoi / cau hoi cuoi neu co */
 var tail=text.match(/\n\n(Thầy dặn con|Cố lên con|Con cứ đi một bước)[\s\S]*$/);
 if(tail){text=text.slice(0,tail.index)+"\n\n"+block+tail[0];}
 else text=text.replace(/\s+$/,"")+"\n\n"+block;
 /* cau hoi cuoi kem han + ten ben kia */
 var qs=[...text.matchAll(/[^?\n]*\?/g)];
 var lastQ=qs.length?qs[qs.length-1][0]:"";
 if(lastQ.indexOf(han)<0){
  var q="Trước "+han+", "+ben+" đã xác nhận điều gì bằng văn bản, và điều gì còn chỉ là lời nói?";
  if(lastQ&&text.lastIndexOf(lastQ)>text.length-2500)text=text.slice(0,text.lastIndexOf(lastQ))+q+text.slice(text.lastIndexOf(lastQ)+lastQ.length);
  else text=text.replace(/\s+$/,"")+"\n\nThầy hỏi con: "+q;
 }
 /*khachThuLuan2155: bo cau hoi trung truoc cau hoi cuoi kem han*/
 (function(){var parts=text.split(/\n\n+/);var qi=-1;
  parts.forEach(function(p,i){if(p.indexOf("?")>=0&&p.indexOf(han)>=0)qi=i;});
  if(qi>0)text=parts.filter(function(p,i){return i===qi||p.indexOf("?")<0;}).join("\n\n");})();
 /*doiE2149: cau hoi cuoi nam sau dau, truoc loi dan*/
 (function(){var parts=text.split(/\n\n+/);var qi=-1,di=-1;
  parts.forEach(function(p,i){if(/^Thầy hỏi con:/.test(p.trim()))qi=i;if(/^Thầy dặn con/.test(p.trim()))di=i;});
  if(qi>=0&&di>=0&&qi<di){var q=parts.splice(qi,1)[0];di--;parts.splice(di,0,q);text=parts.join("\n\n");}})();
 return doiC95Clean(story,text);/*doiC95*/
}

function render(data){
   var _theFb1158=null;try{var _storyFb1158=String(opts.contextText||"");if(kind==="cards"&&data&&Array.isArray(data.cards)&&data.cards.length>=3)_theFb1158=dhTheBaLa95(_storyFb1158,data.cards.slice(0,3).map(function(c){return[String(c.name||"").trim(),c.reversed?"ngược":"xuôi"];}));else if(kind==="dream"||kind==="numbers")_theFb1158=dhTheMoSo95(kind,_storyFb1158);}catch(e){_theFb1158=null;}/*khachThuLuan1158tarot: du phong may chu ma the tat dinh A/B phia trang dung duoc thi do la luan that tat dinh, render the (than generic may chu bi thay), giu cau khach; khong dung duoc van hop ban tarotDiem1121*/
   if(data&&data.fallback&&!_theFb1158){/*tarotDiem1121: he thong chi tra du phong thi noi that chua luan, giu cau khach, nut Thu lai dung tieng, khong luu/khong hoi them/khong tru diem luot chua luan that*/
    try{sessionStorage.removeItem("dhtl_tool_reading_"+kind);}catch(e){}
    result.innerHTML='<div class="palmCard"><p id="palmMsg">'+tr("fallbackBusy")+'</p>'
     +'<button class="palmBtn" id="toolRetry1121" type="button" style="margin-top:12px;min-height:52px">'+tr("retryBtn")+'</button></div>';
    var _rb1121=document.getElementById("toolRetry1121");
    if(_rb1121)_rb1121.addEventListener("click",function(){var _g1121=document.getElementById("toolGo");if(_g1121&&!_g1121.disabled)_g1121.click();});
    result.scrollIntoView({behavior:"smooth",block:"start"});return false;}
   reading=(data&&typeof data==="object")?data:{};fuRef=null; /* qt73bh kiemKhach1543: du lieu sai kieu khong vo trang */
   reading.opening=banCleanClient(reading.opening);reading.summary=banCleanClient(reading.summary);
   reading.closing=banCleanClient(reading.closing);reading.question=banCleanClient(reading.question);
   reading.sections=(Array.isArray(reading.sections)?reading.sections:[]).filter(function(s){return s&&typeof s==="object";}).map(function(s){return{title:banCleanClient(s.title)||tr("sectionFallback"),body:banCleanClient(s.body)};}).filter(function(s){return s.body;});
   /*khachThuLuan2115: A/B tien bo sung tat dinh tren toan bai, khoi moi vao muc cuoi*/
   (function(){try{
     var story2115=String(opts.contextText||"");
     var _lang7=location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi";var _yte7=dhYTeCanhBaoAB(story2115,_lang7)||dhNgayChan2129(story2115,_lang7);/*yteFailClosed2128v8: luan cong cu cung qua chot, ke ca khong A/B*/if(_yte7){reading.opening=_yte7;reading.summary="";reading.sections=[];reading.closing="";reading.question="";return;}if(dhYTeDaCoCanhBao(reading.opening)){reading.opening=dhYTeCatDeXuat(reading.opening,_lang7);reading.summary=dhYTeCatDeXuat(reading.summary,_lang7);reading.closing=dhYTeCatDeXuat(reading.closing,_lang7);reading.sections.forEach(function(x){x.body=dhYTeCatDeXuat(x.body,_lang7);});}reading.opening=dhNgayHanhDong2129(story2115,reading.opening,_lang7);
     if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(dhBoPhuDinhTien0457(story2115))){/*tarotChenTaiChinh0446: giu cau tra loi goc, bo doan tien tu chen*/       reading.opening=dhBoChenTien0446(story2115,reading.opening);reading.summary=dhBoChenTien0446(story2115,reading.summary);
       reading.closing=dhBoChenTien0446(story2115,reading.closing);reading.question=dhBoChenTien0446(story2115,reading.question);
       reading.sections.forEach(function(s){s.body=dhBoChenTien0446(story2115,s.body);});
       reading.sections=reading.sections.filter(function(s){return s.body.trim()&&!/công việc và tiền bạc|tiền bạc/i.test(s.title);});}
     if(!/đường\s*a/i.test(story2115))return;
     function clean2115(s){return dhAB2115(story2115,s+"\n\nDấu hiệu luận đúng: x. Dấu hiệu luận sai: y.",true)/*doiD2130b*/.replace(/\s*Dấu hiệu luận (đúng|sai):[^.\n]*\./g,"").trim();}
     var all2115=[reading.opening,reading.summary].concat(reading.sections.map(function(s){return s.title+"\n"+s.body;})).concat([reading.closing,"Thầy hỏi con: "+reading.question]).join("\n\n");
     var fixed2115=dhAB2115(story2115,all2115);
     reading.opening=clean2115(reading.opening);reading.summary=clean2115(reading.summary);
     reading.closing=clean2115(reading.closing);
     reading.sections.forEach(function(s){s.body=clean2115(s.body);});
     if(/triệu|tỷ đồng|lương|thu nhập|góp vốn|góp tiền|đầu tư|cho vay|vay tiền|chi cố định|tiền thuê/i.test(dhBoPhuDinhTien0457(story2115))){/*doiC90_2147: viec tien bo muc generic gia dao/diem thuan*/
       var _secs90=reading.sections.filter(function(s){return !/gia đạo|điểm thuận|công việc và tiền bạc|nên làm và cần tránh/i.test(s.title)/*doiC95*/&&s.body.trim();});
       if(_secs90.length)reading.sections=_secs90;}
     if(!/triệu|tỷ đồng|lương|thu nhập|góp vốn|góp tiền|đầu tư|cho vay|vay tiền|chi cố định|tiền thuê/i.test(dhBoPhuDinhTien0457(story2115))){/*doiD2145: khong tien thi go muc mau tai chinh/diem thuan, doi ten Gia dao*/
       var _secs2145=reading.sections.filter(function(s){return !/công việc và tiền bạc|tiền bạc|điểm thuận/i.test(s.title)&&s.body.trim();});
       if(_secs2145.length)reading.sections=_secs2145;
       reading.sections.forEach(function(s){if(/gia đạo và tình cảm/i.test(s.title))s.title="Người thân và bạn bè";});}
     /*doiC95b: trich ten ba la that xuoi/nguoc truoc khi loc, fallback van du ten la*/
     var _cards95b=null;
     if(kind==="cards"&&Array.isArray(reading.cards)&&reading.cards.length>=3)_cards95b=reading.cards.slice(0,3).map(function(c){return [String(c.name||"").trim(),c.reversed?"ngược":"xuôi"];});/*tarotTren95v4_0602b: ten la that tu data.cards*/
     if(kind==="cards"&&!_cards95b){var _all95b=[reading.summary].concat(reading.sections.map(function(x){return x.title+" "+x.body;})).join(" ");
       var _m95b=_all95b.match(/Ba lá của con là ([^()]+?) \(lá (xuôi|ngược)\), ([^()]+?) \(lá (xuôi|ngược)\), ([^()]+?) \(lá (xuôi|ngược)\)/);
       if(!_m95b){var _p95b=[..._all95b.matchAll(/(?:Việc lúc này là|Điều con chưa nhìn rõ là|Hướng đi nhẹ lòng hơn là) ([^();]+?) \(lá (xuôi|ngược)\)/g)];
         if(_p95b.length>=3)_m95b=[0,_p95b[0][1],_p95b[0][2],_p95b[1][1],_p95b[1][2],_p95b[2][1],_p95b[2][2]];}
       if(_m95b)_cards95b=[[_m95b[1].trim(),_m95b[2]],[_m95b[3].trim(),_m95b[4]],[_m95b[5].trim(),_m95b[6]]];}
     /*doiA90: the chot dung chung dung dau, than bai loc gan tam ly/thuat ngu/dau trung*/
     reading.opening=clean90(reading.opening,story2115);reading.summary=clean90(reading.summary,story2115);
     reading.closing=clean90(reading.closing,story2115);
     reading.sections.forEach(function(s){s.title=clean90(s.title,story2115)||s.title;s.body=clean90(s.body,story2115);});
      if(kind==="numbers"){/*khachThuLuan0258conso: muc trong sau loc gan tam ly thi dien loi kiem duoc, khong gan tinh cach*/
       var _bd2=story2115.match(/ngày sinh\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/);
       var _han2=dhHanChu1530(story2115)||"hạn con nêu"; /*tuViNhacHan1530*/
       reading.sections.forEach(function(s){
        if(/điểm mạnh/i.test(s.title)&&s.body.trim().length<40)s.body="Thầy không gán tính cách từ con số. Phần dùng được ngay là số tiền, giấy tờ và hạn con đã kể rõ; con giữ đúng ba thứ ấy để đối chiếu trước "+_han2+", con số chỉ nhắc con kiểm lại, không quyết thay con.";
        if(/hay vấp/i.test(s.title)&&s.body.trim().length<40)s.body="Chỗ dễ vấp ở việc này là gật đầu trước khi giấy tờ đủ. Mốc kiểm của con là "+_han2+": tới hạn ấy giấy chưa đủ ba mục số tiền, thời hạn và đường rút lui thì con chưa chuyển tiền.";
        if(/năm nay/i.test(s.title)&&s.body.trim().length<40&&_bd2){var _n2=new Date();s.body="Tháng "+(_n2.getMonth()+1)+"/"+_n2.getFullYear()+" này con dùng để đối chiếu giấy tờ và số tiền đã kể, trước hạn "+_han2+" con trả lời một đường cho rõ ràng.";}
       });}
     reading.sections=reading.sections.filter(function(s){return s.body&&s.body.trim();});
     var _model95b=model90(kind,story2115);
     if(kind==="cards"&&_cards95b){/*doiC95b: ba la ten that xuoi/nguoc + vi tri, noi tung la vao viec*/
       var _ben95b=((story2115.match(/(em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|anh rể|em rể|chị dâu|em dâu|anh trai|chị gái|em trai|em gái|cậu|mợ|dì|chú|bác)/i)||[])[1]||"phía bên kia").toLowerCase();
       var _han95b=dhHanChu1530(story2115)||"hạn con nêu"; /*tuViNhacHan1530*/
       var _giay95b=[];["giấy chứng nhận","bảng dự toán","bản kê","bảng kê","hợp đồng","giấy phép","giấy đăng ký","bảng báo giá","báo giá","bảng giá","sổ chi","sổ sách","biên bản"].forEach(function(k){var m=(story2115.split("Việc con đang cân nhắc:").pop()).match(new RegExp(k+"[^.,;]{0,60}","i"));if(m){var g=m[0].split(" và ")[0].trim().replace(/\s+(rồi|trước|để|kèm).*$/,"");if(!_giay95b.some(function(x){return x.indexOf(g)>=0||g.indexOf(x)>=0;}))_giay95b.push(g);}});
       var _giayTxt95b=_giay95b.length?_giay95b.join(" và "):"giấy tờ ghi rõ điều đã hứa";
       _model95b="Ba lá của con, thầy gọi đúng tên từng lá. Lá đầu ở vị trí việc lúc này là "+_cards95b[0][0]+" (lá "+_cards95b[0][1]+"): "
        +(_cards95b[0][1]==="ngược"?"lá ngược cho thấy việc đang tắc ở khâu giấy tờ và số tiền, chưa thông để con xuống tiền":"lá xuôi cho thấy việc đang đi theo chiều của nó, nhưng con vẫn phải kiểm giấy tờ trước khi xuống tiền")
        +", lá này không thay được "+_giayTxt95b+" của "+_ben95b+". Lá giữa ở vị trí điều còn khuất là "+_cards95b[1][0]+" (lá "+_cards95b[1][1]+"): "
        +(_cards95b[1][1]==="ngược"?"lá ngược ở giữa cho thấy chỗ khuất chưa mở, điều đã hứa còn nằm ngoài giấy":"lá xuôi ở giữa cho thấy chỗ khuất mở được khi con đưa điều đã hứa lên giấy")
        +", con đếm đủ ba mục số tiền, thời hạn "+(/hứa\s*chia/.test(story2115)&&!/hứa\s*trả/.test(story2115)?"chia":"trả")+" và đường rút lui trong "+_giayTxt95b+" là thấy rõ. Lá cuối ở vị trí hướng đi là "+_cards95b[2][0]+" (lá "+_cards95b[2][1]+"): "
        +(_cards95b[2][1]==="ngược"?"lá ngược ở cuối nhắc con giữ chắc tiền dự phòng, đừng mở việc mới khi giấy tờ chưa rõ":"lá xuôi ở cuối hợp với hướng giữ tiền dự phòng và trả lời dứt khoát")
        +" trước "+_han95b+". Ba lá soi đúng việc con kể như vậy, nhưng thầy chốt theo số tiền, giấy tờ và hai dấu hiệu ở dưới, không chốt chỉ vì tên lá.";}
     var _ba95=(kind==="cards"&&_cards95b)?dhTheBaLa95(story2115,_cards95b):null;/*tarotTren95v4_0602c*/
     var _ms95=(kind==="dream"||kind==="numbers")?dhTheMoSo95(kind,story2115):null;/*giacMoConSoTren95_0630b*/
     var _the95=_ba95||_ms95;
     var _r90=_the95||abCore90(story2115,false,_model95b);
     if(_r90){reading.sections.unshift({title:"Thầy chốt cho con",body:_r90.paras.join("\n\n")});
       reading.summary="Thầy chốt đường "+_r90.chot+" trước; giấy tờ, số tiền và hai dấu hiệu ở mục đầu tiên dưới đây là phần quyết định, "+(kind==="cards"?"ba lá":kind==="dream"?"hình trong mơ":"con số của con")+" soi đúng việc con kể ở cùng mục ấy.";/*khachThuLuan0238giacmo: tom tat dung mo hinh*/
       if(kind==="cards"||_ms95)reading.sections=[reading.sections[0]];/*doiC95b: bo muc generic may chu, ba la da o muc chot*/
       if(_the95){reading.opening=_the95.opening;reading.summary=_the95.summary;reading.closing=_the95.closing;reading.question=_the95.question;reading.sugs95=_the95.sugs;}/*tarotTren95v4_0602d: mo/tom tat/ket/cau hoi neo viec, bo mo san khau generic*/
       var _q90=_r90.paras[_r90.paras.length-1].match(/[^?]*\?/);if(_q90)reading.question=_q90[0].trim();}
     var qs2115=[...fixed2115.matchAll(/[^?\n]*\?/g)];
     if(!_the95&&qs2115.length)reading.question=qs2115[qs2115.length-1][0].replace(/^Thầy hỏi con:\s*/,"").trim();
     if(!_the95&&_r90&&_r90.han){if(!_giay95b||!_giay95b.length){_giay95b=[];["giấy chứng nhận","bảng dự toán","bản kê","bảng kê","hợp đồng","giấy phép","giấy đăng ký","bảng báo giá","báo giá","bảng giá","sổ chi","sổ sách","biên bản"].forEach(function(k){var m=(story2115.split("Việc con đang cân nhắc:").pop()).match(new RegExp(k+"[^.,;]{0,60}","i"));if(m){var g=m[0].split(" và ")[0].trim().replace(/\s+(rồi|trước|để|kèm).*$/,"");if(!_giay95b.some(function(x){return x.indexOf(g)>=0||g.indexOf(x)>=0;}))_giay95b.push(g);}});}reading.question="Trước "+_r90.han+", "+_r90.ben+" đã đưa đủ "+(_giay95b.length?_giay95b.join(" và "):"giấy tờ ghi rõ điều đã hứa")+" chưa, và đường rút lui trong giấy ghi thế nào?";}/*khachThuLuan0238giacmo: cau hoi neo giay han ben kia moi mo hinh*/
   }catch(e){}})();
/*kiemKhach1412: muc luan sai kieu/rong thi bo, khong vo trang*/
   if(!reading.opening&&!reading.summary&&!reading.sections.length){/*kiemKhach1543: may chu ok ma luan rong thi bao xem lai mien phi, khong hien the trong + o hoi them*/try{sessionStorage.removeItem("dhtl_tool_reading_"+kind);}catch(e){}result.innerHTML=(opts.headerHtml||"")+'<div class="palmCard"><p id="palmMsg">'+tr("emptyReading")+'</p></div>';result.scrollIntoView({behavior:"smooth",block:"start"});return false;}
   try{sessionStorage.setItem("dhtl_tool_reading_"+kind,JSON.stringify(reading));}catch(e){}
   var chips=reading.sections.map(function(s,i){/*doiC95b: chip khong trung muc chot*/
    if(i===0&&s.title==="Thầy chốt cho con")return"";
    return'<button type="button" data-sec="'+i+'">'+esc(s.title)+'</button>';}).join("");
   var secs=reading.sections.map(function(s,i){
    var cls=/thuận|favourable|favorable|顺/i.test(s.title)?" thuan":(/lưu ý|tránh|caution|watch out|留意|注意/i.test(s.title)?" luuy":"");
    return'<details class="palmSec'+cls+'" id="toolSec'+i+'"'+(i<2?" open":"")
     +'><summary>'+esc(s.title)+'</summary><p>'+esc(s.body)+'</p></details>';}).join("");
   var sugs=(reading.sugs95||SUGGESTIONS[kind]||[]).map(function(q){/*tarotTren95v4_0602e*/
    return'<button class="palmSug" type="button">'+esc(q)+'</button>';}).join("");
   result.innerHTML=(opts.headerHtml||"")
    +'<div class="palmSum"><p>'+esc(reading.opening)+'</p>'
    +'<p><b>'+tr("summaryLabel")+'</b> '+esc(reading.summary)+'</p></div>'
    +'<div class="palmProg"><i id="toolProgBar"></i></div>'
    +'<div class="palmChips">'+chips+'</div>'+secs
    +'<div class="palmCard"><p style="font-size:18px;line-height:1.75;color:#2b2118">'
    +esc(reading.closing)+'</p>'
    +'<p style="font-size:18px;line-height:1.75;color:#2b2118"><b>'+tr("teacherAsks")+'</b> '
    +esc(reading.question)+'</p></div>'
    +'<div class="palmCard" id="toolFu"><h2>'+tr("askMoreTitle")+'</h2>'
    +(!token()?'<div class="palmLogin"><p><b>'+tr("loginTitle")+'</b></p>'
      +'<p>'+tr("loginBody2")+'</p>'
      +'<a href="'+_wprefixTR+'tai-khoan">'+tr("login")+'</a>'
      +'<a class="alt" href="'+_wprefixTR+'tai-khoan?dang=ky">'+tr("registerGift")+'</a></div>':"")
    +'<p class="palmNote">'+tr("chipNote")+'</p>'/*kiemKhach1634: gia tren hang chip*/
    +sugs
    +'<label for="toolAsk" style="font-weight:700">'+tr("ownQuestion")+'</label>'
    +'<textarea id="toolAsk" enterkeyhint="enter" data-kk0343="1" maxlength="1200" data-kk0438="1" placeholder="'+tr("placeholder")+'" autocomplete="off" data-kk0143="1"></textarea>'
    +'<div id="toolFuBox"></div>'
    +'<button class="palmBtn" id="toolAskBtn" type="button" style="margin-top:12px">'+tr("askBtn")+'</button>'
    +'<p class="palmNote">'+tr("priceNote")+'</p></div>';/*kiemKhach0328*/
   result.scrollIntoView({behavior:"smooth",block:"start"});
   var bar=document.getElementById("toolProgBar");
   var _onScroll1412=function(){if(!bar||!document.contains(bar)){window.removeEventListener("scroll",_onScroll1412);return;}/*kiemKhach1412: khong tich luy listener cu*/
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    if(max>0)bar.style.width=Math.min(100,Math.round(h.scrollTop/max*100))+"%";};
   window.addEventListener("scroll",_onScroll1412,{passive:true});
   result.querySelectorAll("[data-sec]").forEach(function(b){
    b.addEventListener("click",function(){
     var el=document.getElementById("toolSec"+b.getAttribute("data-sec"));
     if(el){el.open=true;el.scrollIntoView({behavior:"smooth",block:"start"});}
    });
   });
   function askEdited1140(){var _ta=document.getElementById("toolAsk"),_box=document.getElementById("toolFuBox");if(_ta&&!dhCrisis1140(_ta.value)){showReading1412();if(_box&&_box.textContent.indexOf("115")>=0)_box.innerHTML="";}/*kiemKhach1412*/
    if(_ta){_ta.style.removeProperty("border");_ta.removeAttribute("aria-invalid");}
    if(askCheckingQ1543!==null&&_ta&&_ta.value.trim()!==askCheckingQ1543){askSeq1543++;askCheckingQ1543=null;/*kiemKhach1543: sua nhap luc dang xem so du, phan hoi cu bi bo*/}
    if(confirmQ!==null&&_ta&&_ta.value.trim()!==confirmQ){confirmQ=null;confirmTok2055=null;/*kiemKhach2055*/
     if(_box)_box.innerHTML='<p class="palmNote">'+tr("editedNote")+'</p>';}
    else if(_box&&_box.querySelector("#palmMsg"))_box.innerHTML="";}
   result.querySelectorAll(".palmSug").forEach(function(b){
    b.addEventListener("click",function(){
     var _ta=document.getElementById("toolAsk");_ta.value=b.textContent.trim();askEdited1140();_ta.focus();_ta.scrollIntoView({behavior:"smooth",block:"center"});/*kiemKhach1634: chip ghi vao nhap, khong gui ngay*/
    });
   });
   document.getElementById("toolAsk").addEventListener("input",askEdited1140);/*kiemKhach1140*/
   document.getElementById("toolAskBtn").addEventListener("click",askFlow);
   try{/*kiemKhach1508: chi khoi phuc cau hoi cho cua dung cong cu nay*/
    if(localStorage.getItem("dhtl_guest_nosave")==="1")localStorage.removeItem("dhtl_fu_pending");/*riengTu1141*/var pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");if(pd&&pd.kind===kind&&pd.q&&pd.lang===_worldTR&&pd.ctx==="fu-page:"+location.pathname&&pd.ts&&Date.now()-pd.ts<86400000)document.getElementById("toolAsk").value=pd.q;
   }catch(e){}
  }
  function askFlow(){
   if(fuBusy||askBusy1543)return;/*kiemKhach1543: bam hoi them hai lan khong xem so du chong nhau*/
   var ta=document.getElementById("toolAsk"),q=ta.value.trim();
   var box=document.getElementById("toolFuBox");confirmQ=null;
   if(dhCrisis1140(q)){/*kiemKhach1140: khung hoang truoc cau ngan, khong bao oan tu van/tu hai nam*/
    hideReading1412();/*kiemKhach1412*/box.innerHTML='<div class="palmLogin"><p>'+tr("crisisBody")+'</p><a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;margin-top:12px;padding:12px">'+tr("crisisBtn")+'</a></div>';/*kiemKhach2329*/
    box.scrollIntoView({behavior:"smooth",block:"center"});return;
   }
   if(_worldTR==="zh"?q.replace(/\s+/g,"").length<6:q.split(/\s+/).filter(Boolean).length<4){/*tach3TheGioi2212*/
    box.innerHTML='<p id="palmMsg">'+(q?tr("shortMore"):tr("shortEmpty"))+'</p>';
    ta.style.setProperty("border","3px solid #A33E22","important");ta.setAttribute("aria-invalid","true");
    ta.focus({preventScroll:true});ta.scrollIntoView({behavior:"smooth",block:"center"});return;
   }
   ta.style.removeProperty("border");ta.removeAttribute("aria-invalid");
   if(!token()){loginBox(q,box);return;}
   askBusy1543=true;askCheckingQ1543=q;var _tok1952=token();/*kiemKhach1952: chup phien luc xem so du*/var _seq1543=++askSeq1543;var _btn1543=document.getElementById("toolAskBtn");if(_btn1543)_btn1543.disabled=true;/*kiemKhach1543*/
   box.innerHTML='<p class="palmNote">'+tr("checkingPoints")+'</p>';
   var _cm1328=new AbortController();var _tm1328=setTimeout(function(){_cm1328.abort();},10000);/*kiemKhach1328*/
   fetch(API+"/me",{signal:_cm1328.signal,headers:{"Authorization":"Bearer "+_tok1952}})/*kiemKhach1952*/
   .then(function(r){return r.json().then(function(d){clearTimeout(_tm1328);return d;})})
   .then(function(d){
    askBusy1543=false;askCheckingQ1543=null;if(_btn1543)_btn1543.disabled=false;/*kiemKhach1543*/
    if(token()!==_tok1952){confirmQ=null;box.innerHTML='<p class="palmNote">'+tr("acctChangedPrev")+'</p>';return;}/*kiemKhach1952*/
    if(_seq1543!==askSeq1543){box.innerHTML='<p class="palmNote">'+tr("editedNote")+'</p>';return;}/*kiemKhach1543*/
    if(!d||!d.ok||!d.user){loginBox(q,box);return;}
    var bal=d.user.points;if(typeof bal!=="number"||!isFinite(bal)||bal<0){box.innerHTML='<p id="palmMsg">'+tr("cannotCheck")+'</p>';return;}/*kiemKhach1412: so du sai kieu khong dua vao hop xac nhan*/
    if(bal<10){
     box.innerHTML='<div class="palmLogin"><p>'+tr("balLow1")+bal+tr("balLow2")+'</p><a href="'+_wprefixTR+'diem">'+tr("getFreePoints")+'</a></div>';
     box.scrollIntoView({behavior:"smooth",block:"center"});return;
    }
    box.innerHTML='<div class="palmLogin"><p><b>'+esc(q)+'</b></p>'
     +'<p>'+tr("charge1")+bal+tr("charge2")+(bal-10)+tr("charge3")+'</p>'
     +'<button class="palmBtn" id="toolSend" type="button">'+tr("sendBtn")+'</button>'
     +'<button class="palmBtn palmBtn2" id="toolEdit" type="button" style="margin-top:10px">'+tr("editBtn")+'</button>'
     +'<p class="palmNote">'+tr("notChargedYet")+'</p></div>';
    confirmQ=q;confirmTok2055=_tok1952;/*kiemKhach1140 kiemKhach2055*/box.scrollIntoView({behavior:"smooth",block:"center"});
    document.getElementById("toolEdit").addEventListener("click",function(){
     confirmQ=null;confirmTok2055=null;box.innerHTML="";var a=document.getElementById("toolAsk");/*kiemKhach2055*/
     a.focus();a.scrollIntoView({behavior:"smooth",block:"center"});
    });
    document.getElementById("toolSend").addEventListener("click",function(){sendAsk(q,_tok1952);});/*kiemKhach1952*/
   })
   .catch(function(){clearTimeout(_tm1328);askBusy1543=false;askCheckingQ1543=null;if(_btn1543)_btn1543.disabled=false;/*kiemKhach1543*/
    if(token()!==_tok1952){confirmQ=null;box.innerHTML='<p class="palmNote">'+tr("acctChangedPrev")+'</p>';return;}/*kiemKhach1952*/
    if(_seq1543!==askSeq1543){box.innerHTML='<p class="palmNote">'+tr("editedNote")+'</p>';return;}/*kiemKhach1543*/
    box.innerHTML='<p id="palmMsg">'+tr("cannotCheck")+'</p>';
   });
  }
  function _busyFu1141(q,_tok1952){/*hoiThemBan1141: ban/du phong/mang treo -> giu cau + nut Thu lai gui lai dung ma luot, khong qua hop xac nhan tru diem lai, khong bao luan xong gia*/
   var box=document.getElementById("toolFuBox");
   box.innerHTML='<p id="palmMsg">'+tr("busyFu")+'</p>'
    +'<button class="palmBtn" id="toolFuRetry1141" type="button" style="margin-top:12px;min-height:52px">'+tr("retryFuBtn")+'</button>';
   var _rb1141=document.getElementById("toolFuRetry1141");
   if(_rb1141)_rb1141.addEventListener("click",function(){
    var _ta1141=document.getElementById("toolAsk");
    if(_ta1141&&_ta1141.value.trim()!==q){box.innerHTML='<p class="palmNote">'+tr("editedNote")+'</p>';return;}
    sendAsk(q,_tok1952);});
   box.scrollIntoView({behavior:"smooth",block:"center"});
  }
  function sendAsk(q,_tok1952){
   if(fuBusy)return;
   var _tokSend1952=_tok1952||token();
   if(token()!==_tokSend1952){confirmQ=null;document.getElementById("toolFuBox").innerHTML='<p class="palmNote">'+tr("acctChangedNotSent")+'</p>';return;}/*kiemKhach1952*/
   fuBusy=true;
   if(fuRef&&(fuRefQ!==q||fuTok2055!==_tokSend1952))fuRef=null;/*kiemKhach2055: ma luot khong dung lai xuyen tai khoan*/
   if(!fuRef){fuRefQ=q;fuTok2055=_tokSend1952;fuRef=kind+"-"/*kiemKhach2055*/+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);}
   var box=document.getElementById("toolFuBox");
   box.innerHTML='<p class="palmNote">'+tr("thinking")+'</p>';
   var hist=[{role:"user",text:opts.contextText||tr("contextDefault")},
    {role:"model",text:readingText()},{role:"user",text:q}];
   var _ca1328=new AbortController();var _ta1328=setTimeout(function(){_ca1328.abort();},35000);/*kiemKhach1328: hoi them cho 35s, thu lai cung ma*/
   fetch(API+"/agent",{method:"POST",signal:_ca1328.signal,
    headers:{"Content-Type":"application/json","Authorization":"Bearer "+_tokSend1952},/*kiemKhach1952*/
    body:JSON.stringify({history:hist,followupRef:fuRef,lang:_serverLangTR})/*tach3TheGioi2212*/})
   .then(function(r){return r.json().then(function(d){clearTimeout(_ta1328);/*kiemCheo1503: han cho song toi khi doc xong than tra loi*/return{s:r.status,d:d};});})
   .then(function(x){
    fuBusy=false;
    if(token()!==_tokSend1952){confirmQ=null;box.innerHTML='<p class="palmNote">'+tr("acctChangedAnswer")+'</p>';return;}/*kiemKhach1952: giu fuRef*/
    var _txt1543=(x.d&&x.d.ok&&!x.d.fallback/*tarotDiem1121: hoi them du phong vao nhanh ban, giu ma luot + cau hoi, khong tru diem hai lan*/&&typeof x.d.text==="string")?banCleanClient(x.d.text):"";/*kiemKhach1543: bai rong/sai kieu khong hien nhu loi thay, giu ma thu lai khong tru trung*/
    if(_txt1543){
     var charged=(x.d.charged===true||(typeof x.d.charged==="number"&&x.d.charged>0));/*kiemKhach1543*/
     box.innerHTML='<div class="palmAns">'
      +_txt1543.split(/\n+/).filter(Boolean).map(function(y){ /* qt73bh kiemKhach1543 */
        return"<p>"+esc(y)+"</p>";}).join("")
      +'<p class="palmNote">'+(charged?tr("charged")+((typeof x.d.balance==="number"&&isFinite(x.d.balance)&&x.d.balance>=0)?tr("remaining1")+x.d.balance+tr("remaining2"):"")/*kiemKhach1412 kiemKhach1543*/
        :tr("noExtra")+((typeof x.d.balance==="number"&&isFinite(x.d.balance)&&x.d.balance>=0)?tr("remaining1")+x.d.balance+tr("remaining2"):"")/*kiemKhach1543*/)+"</p></div>";/*kiemKhach1412*/
     fuRef=null;fuTok2055=null;confirmQ=null;confirmTok2055=null;var _ta1952=document.getElementById("toolAsk");/*kiemKhach2055*/if(_ta1952&&_ta1952.value.trim()===q)_ta1952.value="";/*kiemKhach1952*/
     try{var _pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");
      if(_pd&&_pd.kind===kind)localStorage.removeItem("dhtl_fu_pending");}catch(e){}/*kiemKhach1140*/
     box.scrollIntoView({behavior:"smooth",block:"start"});return;
    }
    if(x.s===401){loginBox(q,box);return;}
    if(x.d&&x.d.error==="insufficient"){
     box.innerHTML='<div class="palmLogin"><p>'+((typeof x.d.balance==="number"&&isFinite(x.d.balance)&&x.d.balance>=0)?tr("insuff1")+x.d.balance+tr("insuff2")/*kiemKhach1543*/:tr("insuff3"))+tr("insuffTail")+'</p><a href="'+_wprefixTR+'diem">'+tr("getFreePoints")+'</a></div>';return;/*kiemKhach1412*/
    }
    _busyFu1141(q,_tokSend1952);/*hoiThemBan1141*/
   })
   .catch(function(){clearTimeout(_ta1328);
    fuBusy=false;
    if(token()!==_tokSend1952){confirmQ=null;box.innerHTML='<p class="palmNote">'+tr("acctChangedResult")+'</p>';return;}/*kiemKhach1952*/
    _busyFu1141(q,_tokSend1952);/*hoiThemBan1141*/
   });
  }
  return{render:render};
 }
};
})();
