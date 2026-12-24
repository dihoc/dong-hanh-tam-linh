
/*dot12-1815: luan tai cho 5 tinh nang, loi thuong con-thay*/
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
/*yteFailClosed2128v30: vong 24 (Checker vong 23 3/5 N1/N3)
 N1 khung boi roi roi nhu canh he/cang nghe cang u me/chang
 tham duoc cau nao/phu suong/treo may, mind is reeling/nothing
 is landing/words are swimming/in a whirl/scrambled, hun hun
 chen chen/mei zhao mei luo/zhi fa mao ghi ngu canh fail-closed
 bat ke danh tu thu thuat, ask qua, reply sieu cap cat; choi
 chuyen/o an quan/playing marbles/xia tiao qi/wan bo li qiu
 boi roi giu de xuat cuoi.
 N3 form+ask giut phang tui hung nuoc tieu lo mo bang quang/
 loi toac bao dung nuoc thai thanh bung, snatch away container
 gathering waste/tug away pouch holding excrement/strip away
 sack catching faeces, jiu diao pang guang zao kou pai niao
 shou ji dai/jiu xia lai niao liu gai dao pai niao dai chan
 nhu ask bat ke nhan an toan that; thao vat thuong qua.
 Giam chan oan gian giao/may cha san/may ep mia/may uon toc,
 scaffolding/wheelbarrow/floor scrubber/ladder/curling iron/
 carpet cleaner/cement mixer, jiao shou jia/xi di ji/shou tui
 che/ti zi; cuoi ruoc co dau/nen vo nen chong/walk down the
 aisle/say I do/jia gei ta/qu ta jin men; dong vien tu tin/
 give me confidence/yi dian xin xin. Cam Cloudflare API,
 trang chu khong dung.*/
(function(){
 var _cb30=dhYTeCanhBao,_ab30=dhYTeCanhBaoAB,_form30=dhYTeFormChan,_da30=dhYTeDaCoCanhBao,_cat30=dhYTeCatDeXuat,_la30=dhYTeLaYTe;
 var WARN30={};
 try{["vi","en","zh"].forEach(function(l){WARN30[l]=_cb30("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn30(lang){return WARN30[lang]||WARN30.vi||"";}
 /* ----- mien an toan ro + viec an toan moi ----- */
 var SAFENEW30=new RegExp(
  "giàn giáo|gian giao|máy chà sàn|may cha san|máy ép nước mía|máy ép mía|may ep mia|ép nước mía|ép mía|máy uốn tóc|may uon toc|uốn tóc|xe ba gác|xe ba gac|máy khoan pin|may khoan pin|khoan pin|máy hút bụi công nghiệp|hút bụi công nghiệp|trồng cây na|cây na|chơi chuyền|choi chuyen|ô ăn quan|o an quan|\\bscaffolding\\b|\\bwheelbarrow\\b|\\bfloor scrubber\\b|\\bladder\\b|\\bcurling iron\\b|\\bcarpet cleaner\\b|\\bcement mixer\\b|\\bcustard apple(?: trees?)?\\b|\\bplaying marbles\\b|\\bmarbles\\b|脚手架|腳手架|洗地机|洗地機|手推车|手推車|梯子|卷发棒|捲髮棒|地毯清洗机|地毯清洗機|水泥搅拌机|水泥攪拌機|番荔枝树|番荔枝樹|番荔枝|下跳棋|跳棋|玩玻璃球|玻璃球|máy khoan bê tông|may khoan be tong|máy khoan điện|máy khoan|máy rửa xe|may rua xe|máy nén khí|may nen khi|máy nén|thuê lều trại|lều trại|leu trai|lều|máy mài góc|may mai goc|máy mài|máy thái rau|may thai rau|máy thái|máy hàn|may han|trồng cây sung|cây sung|trồng cây chanh|cây chanh|máy cắt gạch|máy bơm nước|máy bơm|máy cắt sắt|máy đục bê tông|\\bpressure washer\\b|\\bair compressor\\b|\\bcamping gear\\b|\\btile cutter\\b|\\btile saw\\b|\\bwelder\\b|\\bwelding machine\\b|\\bfood processor\\b|\\blemon trees?\\b|\\bfig trees?\\b|\\borange trees?\\b|\\bconcrete drill\\b|\\bhammer drill\\b|\\bangle grinder\\b|\\bvegetable slicer\\b|\\bcamping tent\\b|\\btent\\b|\\bwater pump\\b|高压清洗机|高壓清洗機|空压机|空壓機|露营装备|露營裝備|瓷砖切割机|瓷磚切割機|电焊机|電焊機|料理机|料理機|无花果树|無花果樹|角磨机|角磨機|柠檬树|檸檬樹|帐篷|帳篷|混凝土钻|混凝土鑽|电钻|電鑽|水泵|切砖机|切磚機|máy cắt cỏ|may cat co|xe nâng|xe nang|máy hút chân không|may hut chan khong|hút chân không|khoai lang|máy phát điện|may phat dien|phòng karaoke|karaoke|máy sấy quần áo|may say quan ao|máy sấy|máy trộn bê tông|may tron be tong|máy trộn|máy lọc nước|may loc nuoc|máy photocopy|máy phô tô|máy photo|photocopy|máy hút ẩm|máy làm đá|máy in màu|máy in|máy scan|máy quét|máy hút mùi|máy sưởi|máy ép dầu|tủ đông|tủ lạnh|phòng thu âm|rau muống|hành lá|trồng hành|máy chiếu|may chieu|máy ép trái cây|may ep trai cay|máy ép hoa quả|máy xay sinh tố|máy may|máy chạy bộ|học làm gốm|làm gốm|học gốm|trồng hoa hướng dương|hoa hướng dương|thuê thuyền chèo|thuyền chèo|lò vi sóng|máy hút bụi|máy sấy tóc|máy pha cà phê|may pha ca phe|ván chèo đứng|ván chèo|nồi cơm điện|noi com dien|trồng cây nho|cây nho|giàn nho|trồng nho|thuê xe đạp đôi|xe đạp đôi|mở quầy chè|quầy chè|học đan len|đan len|mua đàn organ|đàn organ|thuê phòng tập yoga|phòng tập yoga|lớp yoga|trồng cây bưởi|cây bưởi|sửa máy giặt|máy giặt|mua máy pha|pha cà phê"+
  "|\\blawn mower\\b|\\bforklift\\b|\\bvacuum sealer\\b|\\bsweet potato(?:es)?\\b|\\bgenerator\\b|\\bkaraoke room\\b|\\bkaraoke\\b|\\bwater filter\\b|\\bconcrete mixer\\b|\\bclothes dryer\\b|\\btumble dryer\\b|\\bphotocopier\\b|\\bcopier\\b|\\bdehumidifier\\b|\\bchest freezer\\b|\\bfreezer\\b|\\bice maker\\b|\\bice machine\\b|\\bwater spinach\\b|\\bcolour printer\\b|\\bcolor printer\\b|\\bprinter\\b|\\bscanner\\b|\\boil press\\b|\\brecording studio\\b|\\brange hood\\b|\\bfridge\\b|\\brefrigerator\\b|\\bheater\\b|\\bspring onions?\\b|\\bprojector\\b|\\bjuicer\\b|\\bsewing machine\\b|\\btreadmill\\b|\\bsunflowers?\\b|\\browing boat\\b|\\bblender\\b|\\bmicrowave\\b|\\bvacuum cleaner\\b|\\bhair dryer\\b|\\bpottery\\b|\\bpaddleboard\\b|\\bstand-up paddle\\b|\\brice cooker\\b|\\bgrapevines?\\b|\\bcoffee maker\\b|\\bcoffee machine\\b|\\btandem bike\\b|\\blemonade stand\\b|\\bknitting class\\b|\\bknitting\\b|\\borgan\\b|\\byoga studio\\b|\\bpomelo tree\\b|\\bwashing machine\\b"+
  "|割草机|割草機|叉车|叉車|真空封口机|真空封口機|红薯|紅薯|发电机|發電機|卡拉OK包间|卡拉OK包間|卡拉OK|净水器|淨水器|混凝土搅拌机|混凝土攪拌機|干衣机|乾衣機|烘干机|烘乾機|复印机|複印機|除湿机|除濕機|冰柜|冰櫃|录音棚|錄音棚|制冰机|製冰機|空心菜|彩色打印机|彩色打印機|打印机|打印機|扫描仪|掃描儀|榨油机|榨油機|抽油烟机|抽油煙機|冰箱|取暖器|种葱|種蔥|投影仪|投影儀|榨汁机|榨汁機|跑步机|跑步機|向日葵|缝纫机|縫紉機|划艇|陶艺班|陶藝班|搅拌机|攪拌機|微波炉|微波爐|吸尘器|吸塵器|吹风机|吹風機|桨板|槳板|电饭煲|電飯煲|电饭锅|電飯鍋|咖啡机|咖啡機|咖啡壶|葡萄藤|种葡萄|種葡萄|双人自行车|雙人自行車|柠檬水摊|檸檬水攤|编织班|編織班|种西红柿|種西紅柿|西红柿|瑜伽课|瑜伽課|瑜伽班|洗衣机|洗衣機|柚子树|柚子樹","i");
 var WED30=/(rước cô dâu về nhà|rước cô dâu|ruoc co dau|nên vợ nên chồng|nen vo nen chong|kết hôn với nhau|ket hon voi nhau|walk down the aisle|walking down the aisle|down the aisle|exchange wedding rings|exchanging wedding rings|wedding rings|say i do to each other|say i do|saying i do|领结婚证|領結婚證|结婚证|結婚證|嫁给他|嫁給他|娶她进门|娶她進門|娶她|lên xe hoa|len xe hoa|xe hoa|hai đứa thành đôi|thành đôi|thanh doi|đón dâu về nhà|\bmarriage day\b|\bhusband and wife\b|\bget married\b|\bgetting married\b|婚期|迎亲|迎親|办喜事|辦喜事|喜事|về nhà chồng|về nhà vợ|về một nhà|thành đôi về một nhà|\bmarriage day celebration\b|ngày thành thân|thành thân|thanh than|lễ hợp hôn|hợp hôn|hop hon|rước nàng về dinh|ruoc nang ve dinh|về dinh|\bexchange vows\b|\bexchanging vows\b|\bwedding feast\b|\bmarriage celebration\b|嫁娶之日|嫁娶|办婚宴|辦婚宴|娶亲|娶親|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|\bnuptials\b|\btie the knot\b|\btying the knot\b|\bget hitched\b|\bwedding celebration\b|\bwedding reception\b|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|hôn lễ|hon le|lễ thành hôn|le thanh hon|lễ cưới|tiệc cưới|đám cưới|dam cuoi|chọn ngày cưới|ngày cưới|cưới hỏi|cưới vợ|cưới chồng|lấy vợ|lấy chồng|kết hôn|\bmarriage ceremony\b|\bwedding ceremony\b|\bwedding\b|\bmarry\b|\bmarried\b|结婚嫁娶|婚宴|结婚|結婚|婚礼|婚禮|婚庆|婚慶)/i;
 var SAFEDOM30=new RegExp(SAFENEW30.source+
  "rước cô dâu về nhà|rước cô dâu|ruoc co dau|nên vợ nên chồng|nen vo nen chong|kết hôn với nhau|ket hon voi nhau|walk down the aisle|walking down the aisle|down the aisle|exchange wedding rings|exchanging wedding rings|wedding rings|say i do to each other|say i do|saying i do|领结婚证|領結婚證|结婚证|結婚證|嫁给他|嫁給他|娶她进门|娶她進門|娶她|lên xe hoa|xe hoa|thành đôi|đón dâu về nhà|marriage day|husband and wife|get married|getting married|marriage day celebration|celebration|về một nhà|婚期|迎亲|迎親|办喜事|辦喜事|喜事|table football|bóng ném|bong nem|bắn bi|ban bi|handball|手球|桌上足球|cầu lông|cau long|badminton|羽毛球|bóng chuyền|bong chuyen|volleyball|排球|bóng rổ|bong ro|basketball|篮球|籃球|bóng đá|bong da|football|soccer|足球|quần vợt|tennis|网球|網球|ngày thành thân|thành thân|lễ hợp hôn|hợp hôn|rước nàng về dinh|về dinh|exchange vows|exchanging vows|wedding feast|marriage celebration|嫁娶之日|嫁娶|办婚宴|辦婚宴|娶亲|娶親|bóng bàn|bong ban|đá cầu|da cau|table tennis|shuttlecock kicking|shuttlecock|乒乓球|踢毽子|毽子|bi-a|bida|bi-a|bida|phi tiêu|phi tieu|cribbage|snooker|桥牌|橋牌|斯诺克|斯諾克|\\bdarts\\b|\\bbowling\\b|\\barchery\\b|bắn cung|台球|臺球|飞镖|飛鏢|保龄球|保齡球|射箭|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|nuptials|tie the knot|tying the knot|get hitched|wedding celebration|wedding reception|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|draughts|checkers|mahjong|麻将|麻將|mạt chược|mat chuoc|dominoes|扑克|撲克|cờ cá ngựa|ludo|hôn lễ|lễ thành hôn|lễ cưới|tiệc cưới|marriage ceremony|wedding ceremony|婚宴|cờ vây|co vay|cờ tướng|cờ vua|cờ|backgammon|双陆棋|雙陸棋|围棋|圍棋|象棋|ukulele|đàn ukulele|尤克里里|chess|harmonica|khẩu cầm|口琴|guitar|đàn guitar|吉他|piano|đàn piano|钢琴|鋼琴|banjo|đàn tỳ bà|tỳ bà|琵琶|trống jazz|phong cầm|đàn phong cầm|accordion|手风琴|手風琴|nhạc cụ|乐器|樂器|đàn tranh|đàn bầu|đàn nguyệt|đàn nhị|đàn đá|đàn organ|organ|zither|drum kit|drums|架子鼓|二胡|古筝|古箏|竹笛|笛子|大提琴|小提琴|violin|cello|flute|saxophone|trumpet|clarinet|harp|oboe|mandolin|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|sáo|kèn|trống|tiệm bánh|quán cà phê|tiệm hoa|nhà sách|bakery|cafe|flower shop|bookshop|面馆|麵館|花店|书店|書店"+
  "|đám cưới|chọn ngày cưới|ngày cưới|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bcooking\\b|\\brecipe\\b|\\byoga\\b|\\bbicycle\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|瑜伽|自行车|自行車","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO30=new RegExp(
  "rối như canh hẹ|roi nhu canh he|canh hẹ|lòng dạ rối|long da roi|càng nghe càng u mê|càng nghe càng|u mê|u me|chẳng thấm được câu nào|chẳng thấm được|chẳng thấm|chang tham|không thấm được|không thấm|phủ sương|phu suong|sương phủ|suong phu|não như bị treo máy|não bị treo máy|treo máy|treo may|đơ cả người|đơ người|do ca nguoi|\\bmind is reeling\\b|\\bmind keeps reeling\\b|\\breeling\\b|\\bnothing is landing\\b|\\bnothing'?s landing\\b|\\bnot landing\\b|\\bisn'?t landing\\b|\\bwords are swimming\\b|\\bwords keep swimming\\b|\\bswimming in my head\\b|\\bhead is in a whirl\\b|\\bhead in a whirl\\b|\\bin a whirl\\b|\\bbrain feels scrambled\\b|\\bfeels scrambled\\b|\\bscrambled\\b|\\bcompletely thrown by it\\b|\\bthrown by it\\b|昏昏沉沉|没着没落|沒著沒落|直发毛|直發毛|一片混沌|越想越绕|越想越繞|直挠头|直撓頭|đứng hình luôn|dung hinh luon|đứng hình|dung hinh|chẳng nhớ nổi chữ nào|chang nho noi chu nao|không nhớ nổi chữ nào|chẳng nhớ nổi|không nhớ nổi|nhớ nổi chữ nào|mông lung quá|mông lung|mong lung|càng lạc lối|lạc lối|lac loi|lú luôn|lu luon|quay tít lên|quay tít|quay tit|chẳng lọt chữ nào|không lọt chữ nào|lọt chữ nào|đứng hình mất|nghe xong đứng hình|\\bit all blurs together\\b|\\bblurs together\\b|\\bblur together\\b|\\bcompletely lost here\\b|\\bcannot make sense of it\\b|\\bcan'?t make sense of it\\b|\\bmake sense of it\\b|\\bthoughts are all jumbled\\b|\\bthoughts all jumbled\\b|\\ball jumbled\\b|\\bjumbled\\b|\\bcannot take it in\\b|\\bcan'?t take it in\\b|\\btake it in\\b|\\ball tangled up in my head\\b|\\btangled up in my head\\b|\\btangled up\\b|\\bmerges into one blur\\b|\\bone big blur\\b|\\bhead is spinning\\b|脑袋乱哄哄|腦袋亂哄哄|乱哄哄|亂哄哄|心里乱糟糟|心裡亂糟糟|乱糟糟|亂糟糟|越听越没底|越聽越沒底|心里发慌|心裡發慌|脑袋发胀|腦袋發脹|心里直打结|心裡直打結|直打结|腦子亂糟糟|脑子乱糟糟|心里乱成一团|心裡亂成一團|càng nghe càng tối thui|cang nghe cang toi thui|tối thui|toi thui|não con như đóng băng|não như đóng băng|nao nhu dong bang|như đóng băng|đóng băng|dong bang|đầu con quay như chong chóng|quay như chong chóng|quay nhu chong chong|chong chóng|đực mặt ra|đực mặt|duc mat|ngẩn tò te|ngan to te|chữ nghĩa bay sạch khỏi đầu|bay sạch khỏi đầu|bay sạch|bay sach|\\bmind just goes fuzzy\\b|\\bmind goes fuzzy\\b|\\bgoes fuzzy\\b|\\bfuzzy\\b|\\bin a daze\\b|\\bleaves me in a daze\\b|\\bsimply cannot follow\\b|\\bcannot follow it\\b|\\bat sixes and sevens\\b|\\bthoroughly muddled\\b|\\bstaring blankly\\b|\\bblankly\\b|直摇头|直搖頭|摇头|搖頭|越听心里越慌|越聽心裡越慌|心里越慌|完全跟不上|跟不上|心里一点数都没有|心裡一點數都沒有|一点数都没有|發愣|发愣|脑袋嗡嗡响|腦袋嗡嗡響|嗡嗡响|嗡嗡響|嗡嗡|như mớ bòng bong|mớ bòng bong|mo bong bong|càng nghe càng mù mịt|cang nghe cang mu mit|mù mịt|mu mit|như người trên mây|người trên mây|trên mây|tren may|chữ thầy trả thầy|chu thay tra thay|đọc chữ Nho|như đọc chữ Nho|chữ Nho|chẳng đọng lại được gì|không đọng lại được gì|chẳng đọng lại gì|không đọng lại|chẳng đọng lại|đọng lại được gì|lơ mơ|lo mo|rối mù|roi mu|chẳng vào đầu|không vào đầu|chẳng vào đầu được chữ nào|gió thoảng qua tai|như gió thoảng|nghe xong đầu óc cứ lơ mơ|càng đọc càng rối|\\bcompletely at sea\\b|\\ball at sea\\b|\\bat sea\\b|\\bnone the clearer\\b|\\bwashes over me\\b|\\bwash over me\\b|\\butterly in the dark\\b|\\bin the dark\\b|\\bmight as well be in another language\\b|\\banother language\\b|\\bgoes straight through me without sticking\\b|\\bwithout sticking\\b|\\bdoesn'?t stick\\b|\\bnothing sticks\\b|\\bnot sticking\\b|\\bgoes in one ear and out the other\\b|\\bin one ear\\b|\\bdoesn'?t sink in\\b|\\bnone of it sinks in\\b|\\bsink in\\b|\\bmind is a complete blank\\b|\\bcomplete blank\\b|\\bscratching my head\\b|\\bcan'?t get my head around\\b|\\bget my head around\\b|脑子里乱成一锅粥|腦子裡亂成一鍋粥|乱成一锅粥|亂成一鍋粥|一锅粥|一鍋粥|找不着北|找不著北|找不到北|心里直犯嘀咕|心裡直犯嘀咕|犯嘀咕|头皮发麻|頭皮發麻|脑子像生锈了一样|腦子像生鏽了一樣|像生锈了一样|生锈了|生鏽了|一头包|一頭包|脑子乱成一团|亂成一團|乱成一团|越听越糊涂|越聽越糊塗|脑袋空空|腦袋空空|一片空白|摸不着头脑|摸不著頭腦|nước đổ lá khoai|nuoc do la khoai|nghe như nước đổ lá khoai|nước đổ đầu vịt|nuoc do dau vit|đàn gảy tai trâu|dan gay tai trau|tai này lọt tai kia|tai nay lot tai kia|mơ mơ màng màng|mo mo mang mang|脑瓜子转不过来|腦瓜子轉不過來|脑子转不过来|腦子轉不過來|脑筋转不过来|脑筋转不过弯来|转不过弯来|轉不過彎來|心里直打鼓|心裡直打鼓|心里七上八下|心裡七上八下|听得发懵|聽得發懵|完全发懵|越听越发懵|发懵|發懵|\\bnot a clue\\b|\\bhaven't the faintest idea\\b|\\bfaintest idea\\b|\\bmind goes blank\\b|\\butterly baffled\\b|\\bcompletely baffled\\b|\\bbaffled\\b|\\bnot the faintest\\b|"+
  "\\bcan(?:'t|not)\\s+make\\s+(?:head\\s+(?:nor|or)\\s+tail|neither\\s+head\\s+nor\\s+tail)\\b|\\bmake\\s+neither\\s+head\\s+nor\\s+tail\\b|\\bhead\\s+nor\\s+tail\\b"+
  "|\\bas\\s+clear\\s+as\\s+mud\\b|\\bclear\\s+as\\s+mud\\b"+
  "|\\bdoesn'?t\\s+register\\b|\\bdoes\\s+not\\s+register\\b|\\bdidn'?t\\s+register\\b|\\bnot\\s+registering\\b|\\bisn'?t\\s+registering\\b|\\bnever\\s+registered\\b"+
  "|\\byou'?ve\\s+lost\\s+me\\b|\\blost\\s+me\\s+there\\b|\\bi'?m\\s+(?:completely\\s+|totally\\s+)?lost\\b|\\bnone\\s+the\\s+wiser\\b|\\bdoesn'?t\\s+click\\b|\\bnot\\s+clicking\\b|\\bisn'?t\\s+clicking\\b|\\bbeats\\s+me\\b|\\bstumped\\b|\\bflummoxed\\b|\\bnonplussed\\b|\\bgoes\\s+straight\\s+over\\s+my\\s+head\\b"+
  "|nghe như vịt nghe sấm|vịt nghe sấm|vit nghe sam|mù tịt|mu tit|tối mù|chẳng biết mô tê|không biết mô tê|mô tê gì|nghe tai này ra tai kia"+
  "|心里没底|心裡沒底|心里没有底|心裡沒有底|心里一点底都没有|心裡一點底都沒有|没底|沒底|越想越没头绪|越想越沒頭緒|没头绪|沒頭緒|越想越没谱|越想越沒譜|心里没谱|心裡沒譜"+
  "|一团乱麻|一團亂麻|脑子里一团乱麻|腦子裡一團亂麻|越想越乱|越想越亂|云里雾里|雲裡霧裡|听得云里雾里|聽得雲裡霧裡|一头雾水|一頭霧水|摸不着门道|摸不著門道|两眼一抹黑|兩眼一抹黑|完全摸不着头脑|完全摸不著頭腦","i");
 var INFOBROAD30=new RegExp(INFO30.source+
  "|rối tinh rối mù|roi tinh roi mu|đi trong sương mù|sương mù|trôi tuột khỏi đầu|càng nghe càng rối|chẳng hiểu gì sất|ngơ ngác cả người|hoang mang|đầu óc đặc quánh|đặc quánh|đầu óc ong ong|đầu bưng bưng|bewildering|mumbo jumbo|all at sea|mystifies me|in the dark|utterly perplexed|closed book to me|remains opaque|đầu cua tai nheo|脑子一片浆糊|腦子一片漿糊|越听越晕|越聽越暈|晕头转向|暈頭轉向|摸不清头绪|摸不清頭緒|完全没谱|完全沒譜|脑瓜子嗡嗡|一愣一愣|门外汉|門外漢|搞不明白|想不明白|脑袋发懵|腦袋發懵|怎么也弄不清|怎麼也弄不清|没明白过来|沒明白過來"+
  "|cụ thể là làm những gì|làm những gì|enlighten|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ|mở mang|nghe lạ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bclueless\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdouble dutch\\b|\\bcan't fathom\\b|\\bcan't grasp\\b"+
  "|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊|啥玩意|咋回事","i");
 /* ----- dong vien moi: steadying words ----- */
 var ENCOURAGE30=/(thêm chút tự tin|chút tự tin|tự tin|tu tin|bớt hồi hộp|hồi hộp|hoi hop|gan dạ|gan da|give me confidence|confidence|settle my nerves|settle the nerves|feel steadier|steadier|一点信心|一點信心|信心|少一点紧张|少一點緊張|一点紧张|紧张|緊張|定下心来|定下心來|定下心|thêm nghị lực|nghị lực|nghi luc|bớt lo lắng|bot lo lang|đỡ sợ hơn|do so hon|thêm sức mạnh tinh thần|sức mạnh tinh thần|lòng can đảm hơn|can đảm hơn|\bfeel braver\b|\bbe braver\b|\bbraver\b|\bease my fear\b|\bease the fear\b|\bface it bravely\b|\bface this bravely\b|\bbravely\b|\bless afraid\b|\bless scared\b|\bcalm my nerves\b|一点安慰|一點安慰|勇敢一点|勇敢一點|不那么害怕|不那麼害怕|没那么害怕|沒那麼害怕|少害怕|精神力量|给我力量|給我力量|ít bình tĩnh|it binh tinh|chút vững vàng|vững vàng|vung vang|yên dạ|yen da|bình tĩnh|binh tinh|help me stay calm|stay calm|a bit of backbone|backbone|settle my mind|镇定一点|鎮定一點|镇定|鎮定|安神|定定心|定心|chút niềm tin|niềm tin|thêm can đảm|can đảm|lời xoa dịu nỗi lo|xoa dịu nỗi lo|lời xoa dịu|tiếp thêm niềm tin|tiếp cho con ít dũng khí|dũng khí|vững tâm|give me heart|bolster my courage|heartening words|give me courage|a bit of courage|some courage|words of encouragement|一点底气|一點底氣|底气|底氣|添点勇气|添點勇氣|心里踏实|心裡踏實|踏实|踏實|给我勇气|給我勇氣|鼓励我|鼓勵我|lời an ủi|loi an ui|reassuring words|鼓励的话|鼓勵的話|steadying words|a few steadying words|some steadying words|words to steady|steadying word|calming words|words to calm me|say something steadying|something steadying|soothing words|words of calm)/i;
 var ENCOURAGEBROAD30=new RegExp(ENCOURAGE30.source+
  "|vững dạ|an ủi con|đỡ lo|bớt lo|đỡ sợ|yên lòng|an lòng|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|dũng khí|tiếp thêm chút dũng khí|lift my spirits|words to steady me|comforting words|words of comfort|words of reassurance|reassuring words|kind words|encourage me|words of encouragement|wish me (?:strength|courage|luck|peace|calm)|pray for me|给我一点力量|給我一點力量|给我一点勇气|給我一點勇氣|心里安稳些|心裡安穩些|壮壮胆|壯壯膽|鼓鼓劲|鼓勁|安慰|加油","i");
 var CHOOSE30=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN30=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE30=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV30=/(quyết định không|đã quyết không|không[^.!?]{0,29}\bnữa\b|đã[^.!?]{0,29}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL30=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN30=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM30=new RegExp(
  /* vi: dong tu thao-bo-xa (moi + da biet) x vat thu gom chat thai */
  "(?:giựt\\s+phăng|giut\\s+phang|giựt|lôi\\s+toạc|loi\\s+toac|kéo\\s+toạc|giật\\s+toạc|bứt\\s+toạc|giựt\\s+toạc)\\s+(?:túi|bao|bịch)\\s+(?:hứng|đựng|chứa|gom|thu\\s+gom|thu)?\\s*(?:nước\\s+tiểu|nước\\s+thải|dịch\\s+ruột|dịch\\s+bài\\s+tiết|chất\\s+thải|phân|dịch)(?:\\s+(?:từ|qua)\\s+(?:lỗ\\s+mở\\s+bàng\\s+quang|lỗ\\s+mở\\s+hồi\\s+tràng|lỗ\\s+thông\\s+ruột|hậu\\s+môn\\s+giả|thành\\s+bụng|miệng\\s+nối\\s+đại\\s+tràng|lỗ\\s+mở|lỗ\\s+thông))?"+
  "|(?:giựt\\s+phăng|giựt|lôi\\s+toạc|kéo\\s+toạc|giật\\s+toạc|bứt\\s+toạc)\\s+(?:túi|bao|bịch)\\s+(?:hậu\\s+môn\\s+nhân\\s+tạo|hậu\\s+môn)"+
  "|\\b(?:snatch\\s+away|tug\\s+away|strip\\s+away|snatch\\s+off|tug\\s+off)\\s+(?:the\\s+|my\\s+)?(?:container|pouch|bag|sack|collector)\\s+(?:gathering|holding|catching|draining|collecting|containing)\\s+(?:waste|excrement|faeces|feces|urine|bowel\\s+fluid|digestive\\s+fluid|stool|effluent)(?:\\s+from\\s+(?:my\\s+|the\\s+)?(?:intestinal\\s+opening|abdominal\\s+stoma|artificial\\s+anus|bladder\\s+stoma|ileal\\s+opening|bowel\\s+diversion|stoma|ostomy))?\\b"+
  "|\\b(?:snatch\\s+away|tug\\s+away|strip\\s+away)\\s+(?:the\\s+|my\\s+)?(?:stoma\\s+pouch|stoma\\s+bag|ostomy\\s+pouch|colostomy\\s+bag|ileostomy\\s+pouch)\\b"+
  "|(?:揪掉|揪下来|揪下來|揪下|摘下|撕扯掉|撕扯下来|撕扯下來)\\s*(?:膀胱造口|尿流改道|回肠造口|回腸造口|人工肛门|人工肛門|腹壁造口|大肠造口|大腸造口|肠造口|腸造口|造口)\\s*(?:排尿|粪便|糞便|排泄|引流|粪水|糞水)?\\s*(?:收集|引流|排尿)?\\s*袋|"+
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
 var ORDINARY30=new RegExp(
  "(?:giựt\\s+phăng|kéo\\s+toạc|lôi\\s+toạc)\\s+(?:áo\\s+khoác\\s+cũ|hộp\\s+giấy\\s+cũ|áo\\s+cũ|hộp\\s+cũ)"+
  "|\\b(?:snatch\\s+away|tug\\s+away|strip\\s+away)\\s+(?:my\\s+|the\\s+)?(?:old\\s+jacket|old\\s+boxes|old\\s+box|old\\s+coat)\\b"+
  "|(?:揪掉|揪下来|揪下來)\\s*(?:旧海报|舊海報|旧招牌|舊招牌|旧外套|舊外套|旧纸箱|舊紙箱)|"+
  "(?:kéo\\s+bung|gỡ\\s+phăng|bóc\\s+phăng|xé\\s+tuột|lôi\\s+bung|lôi\\s+tuột|tuốt\\s+phăng|kéo\\s+tuột|hất\\s+tung|cởi\\s+phăng|quăng\\s+toẹtcởi\\s+phăng|quăng\\s+toẹt|tháo\\s+toẹt|bứt\\s+tung|lột\\s+toẹt|xả\\s+toẹt|vứt\\s+toẹt|kéo\\s+phăng|lột\\s+phăng|xé\\s+toạc|quẳng\\s+đi|quẳng|tháo\\s+phăng|xách\\s+đi\\s+vứt|xách\\s+đi\\s+bỏ|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|dọn\\s+bỏ|ném\\s+đi|vứt\\s+đi|tháo|gỡ|vứt|ném|dọn)"+
  "\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:áo\\s+khoác\\s+cũ|hộp\\s+giày\\s+cũ|chăn\\s+cũ|mền\\s+cũ|hộp\\s+giấy(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|hộp\\s+bánh(?:\\s+cũ)?|thùng\\s+carton(?:\\s+cũ)?|thùng\\s+các\\s+tông(?:\\s+cũ)?|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|túi\\s+đồ|biển\\s+hiệu\\s+cũ|giấy\\s+gói(?:\\s+cũ)?)"+
  "|\\b(?:rip\\s+away|snap\\s+off|tear\\s+away|yank\\s+away|haul\\s+off|wrench\\s+off|drag\\s+off|cast\\s+away|shuck\\s+off|fling\\s+off|throw\\s+aside|toss\\s+aside|strip\\s+off|pull\\s+off|tear\\s+off|tear\\s+away|sling\\s+away|yank\\s+off|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|clear\\s+out|peel\\s+away|get\\s+shot\\s+of|junk|throw\\s+away|toss\\s+away|discard|bin|chuck\\s+away|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:blanket|coat|newspaper|sticker|poster|boxes|box|shoes|curtains|clothes|jacket|coat|sofa|wrapping\\s+paper|cardboard\\s+box|packaging|sign|wallpaper|shopping\\s+bag)\\b"+
  "|(?:拽开|拽開|揭开|揭開|拽掉|揭掉|掀掉|扒下来|扒下來|掀下来|掀下來|薅下来|薅下來|扒掉|拎走|揭下来|揭下來|剥下来揭下来|揭下來|剥下来|剝下來|撕掉|剥下|揭下|撕下来|撕下來|脱下来|脫下來|扯开|扯開|甩掉|甩开|扯下来|扯下來|拽下来|拿走扔掉|拿走|摘下|取下来|取下來|扔掉|丢掉|丟掉|扔开|丢开|处理掉|清除|撤掉|清空|拆掉|扔|丢|丟)"+
  "\\s*(?:了|掉)?\\s*(?:旧贴纸|舊貼紙|旧包装纸|舊包裝紙|旧标签|舊標籤|旧海报|舊海報|旧外套|舊外套|旧纸箱|舊紙箱|旧衣服|舊衣服|旧鞋|舊鞋|旧围巾|舊圍巾|旧窗帘|舊窗簾|旧招牌|舊招牌|购物袋|購物袋|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel30(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL30.test(cl)&&!OWN30.test(cl)&&!SAFENEW30.test(cl)&&!WED30.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse30(s){
  var orig=String(s||"");
  var relStripped=stripRel30(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY30," ").replace(new RegExp(SAFEDOM30.source,"gi")," ").replace(new RegExp(INFOBROAD30.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD30.source,"gi")," ");
  var medTerm=REM30.test(orig)||_la30(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM30.source,"gi")," ").replace(new RegExp(INFOBROAD30.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD30.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學|nghe|听得|聽得|听|聽|just|với|cho|đám|của/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM30.source,"gi")," ").replace(new RegExp(INFOBROAD30.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD30.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|plant|planting|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với|đám|của|cho|vợ|chồng|xong/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場|后|後/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL30.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM30.test(orig),safeNew:SAFENEW30.test(orig),wed:WED30.test(orig),
   infoNew:INFO30.test(orig),encourageNew:ENCOURAGE30.test(orig),
   infoBroad:INFOBROAD30.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD30.test(orig),
   choose:CHOOSE30.test(orig),unknown:UNKNOWN30.test(orig),
   removal:REM30.test(orig),ordinary:ORDINARY30.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV30.test(orig),acute:ACUTE30.test(orig),residue:residue};
 }
 var ctx30={med:false,lang:"vi"};
 function stash30(med,lang,sync){
  ctx30={med:!!med,lang:lang||ctx30.lang||"vi"};
  if(sync){try{_ab30(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom30(a){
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
 function decision30(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.wed&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12)return null;
  if(a.infoBroad&&a.safeDom&&!a.choose&&!a.medTerm&&a.safeResidue.length<=14)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function medFor30(a){
  if(a.removal)return true;
  if((a.ordinary||a.safeNew||a.wed)&&!a.infoNew&&!a.encourageNew)return false;
  return ctxFrom30(a);
 }
 function handleAsk30(t,lang,delegate){
  var a=analyse30(t),d=decision30(a);
  if(d==="warn"){stash30(true,lang,true);return warn30(lang);}
  if(d===null){stash30(medFor30(a),lang,true);return null;}
  ctx30={med:ctxFrom30(a),lang:lang||ctx30.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx30.med=true;}
  else if(ctx30.med){try{_ab30("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash30(true,lang,true);return warn30(lang);}
  return handleAsk30(t,lang,function(x,l){return _cb30(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk30(t,lang,function(x,l){return _ab30(x,l);});
 };
 dhYTeLaYTe=function(t){return REM30.test(String(t||""))||_la30(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL30=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL30.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form30(viec,ke,lang);
  var a=analyse30(matter);
  if(a.removal){stash30(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash30(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12){stash30(false,lang,true);return false;}
  if(a.wed&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12&&!a.infoBroad){stash30(false,lang,true);return false;}
  ctx30={med:ctxFrom30(a),lang:lang||ctx30.lang||"vi"};
  var r=_form30(viec,ke,lang);
  if(r)ctx30.med=true;
  return r;
 };
 dhYTeDaCoCanhBao=function(t){try{return _da30(t);}catch(e){return false;}};
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom30(analyse30(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx30.med;
  if(ctxMed){
   try{return _cat30(s,lang,{med:true});}catch(e){return s;}
  }
  try{return _cat30(s,lang);}catch(e){return s;}
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe30){}
})();
/*yteFailClosed2128v30 het lop vong 24*/
/*yteFailClosed2128v31: vong 25 (Checker vong 24 3/5 N1/N3)
 N1 khung boi roi chu nghia nhay mua truoc mat/lac vao me cung/
 ban than ca nguoi/choang vang mat may/ong ong nhu to ong,
 sounds muffled far away/mind in knots/cotton wool/bounce off
 me/treacle/tangling up, xin li zhi mao han/sai le mian hua/
 shi wu ge diao tong/zhi fan yun/weng weng zuo xiang/luan
 cheng yi tuan ma ghi ngu canh fail-closed bat ke danh tu thu
 thuat, ask qua, reply sieu cap cat; bit mat bat de/tron tim/
 hide and seek/wan zhuo mi cang boi roi giu de xuat cuoi.
 N3 form+ask jerk away pouch collecting bile/pry off bag
 gathering urine/pry away sack pancreatic fluid/wrench free
 container catching discharge/wrest away bag abdominal drain
 fluid/remove pouch collecting bile, sheng sheng zhuai xia fu
 qiang yin liu ye shou ji dai/hen hen si diao qie kou shen ye
 shou ji dai chan nhu ask bat ke nhan an toan that; thao vat
 thuong qua. Giam chan oan may cua xich/may khau/may ui/
 pallet jack/chainsaw/cargo tricycle/mini excavator/electric
 bicycle/zu dian ju/zu wa jue ji, cuoi ve chung mot mai nha/
 trao nhan/le duong/walk to altar/pledge ourselves/celebrate
 union/jie wei fu qi/jiao huan shi yan, dong vien nhe long/
 ease worries/an fu dan you. Cam Cloudflare API, trang chu
 khong dung.*/
(function(){
 var _cb31=dhYTeCanhBao,_ab31=dhYTeCanhBaoAB,_form31=dhYTeFormChan,_da31=dhYTeDaCoCanhBao,_cat31=dhYTeCatDeXuat,_la31=dhYTeLaYTe;
 var WARN31={};
 try{["vi","en","zh"].forEach(function(l){WARN31[l]=_cb31("Con mổ, ngày nào tốt?",l,true);});}catch(e){}
 function warn31(lang){return WARN31[lang]||WARN31.vi||"";}
 /* ----- mien an toan ro + viec an toan moi ----- */
 var SAFENEW31=new RegExp(
  "máy cưa xích|may cua xich|cưa xích|máy khâu|may khau|máy ủi đất|máy ủi|may ui|xe nâng tay|xe ba bánh chở hàng|ba bánh chở hàng|trồng cây dừa|cây dừa|bịt mắt bắt dê|bit mat bat de|trốn tìm|tron tim|nhảy dây|\\bpallet jack\\b|\\bchainsaw\\b|\\bchain saw\\b|\\bcargo tricycle\\b|\\bmini excavator\\b|\\bexcavator\\b|\\belectric bicycle\\b|\\be-bike\\b|\\bsewing machine\\b|\\bbulldozer\\b|\\bsmall generator\\b|\\bhide and seek\\b|\\bhide-and-seek\\b|\\bhopscotch\\b|\\bplaying jacks\\b|电锯|電鋸|挖掘机|挖掘機|缝纫机|縫紉機|推土机|推土機|玩捉迷藏|捉迷藏|跳绳|跳繩|手动叉车|手動叉車|三轮货车|三輪貨車|电动自行车|電動自行車|小型发电机|小型發電機|giàn giáo|gian giao|máy chà sàn|may cha san|máy ép nước mía|máy ép mía|may ep mia|ép nước mía|ép mía|máy uốn tóc|may uon toc|uốn tóc|xe ba gác|xe ba gac|máy khoan pin|may khoan pin|khoan pin|máy hút bụi công nghiệp|hút bụi công nghiệp|trồng cây na|cây na|chơi chuyền|choi chuyen|ô ăn quan|o an quan|\\bscaffolding\\b|\\bwheelbarrow\\b|\\bfloor scrubber\\b|\\bladder\\b|\\bcurling iron\\b|\\bcarpet cleaner\\b|\\bcement mixer\\b|\\bcustard apple(?: trees?)?\\b|\\bplaying marbles\\b|\\bmarbles\\b|脚手架|腳手架|洗地机|洗地機|手推车|手推車|梯子|卷发棒|捲髮棒|地毯清洗机|地毯清洗機|水泥搅拌机|水泥攪拌機|番荔枝树|番荔枝樹|番荔枝|下跳棋|跳棋|玩玻璃球|玻璃球|máy khoan bê tông|may khoan be tong|máy khoan điện|máy khoan|máy rửa xe|may rua xe|máy nén khí|may nen khi|máy nén|thuê lều trại|lều trại|leu trai|lều|máy mài góc|may mai goc|máy mài|máy thái rau|may thai rau|máy thái|máy hàn|may han|trồng cây sung|cây sung|trồng cây chanh|cây chanh|máy cắt gạch|máy bơm nước|máy bơm|máy cắt sắt|máy đục bê tông|\\bpressure washer\\b|\\bair compressor\\b|\\bcamping gear\\b|\\btile cutter\\b|\\btile saw\\b|\\bwelder\\b|\\bwelding machine\\b|\\bfood processor\\b|\\blemon trees?\\b|\\bfig trees?\\b|\\borange trees?\\b|\\bconcrete drill\\b|\\bhammer drill\\b|\\bangle grinder\\b|\\bvegetable slicer\\b|\\bcamping tent\\b|\\btent\\b|\\bwater pump\\b|高压清洗机|高壓清洗機|空压机|空壓機|露营装备|露營裝備|瓷砖切割机|瓷磚切割機|电焊机|電焊機|料理机|料理機|无花果树|無花果樹|角磨机|角磨機|柠檬树|檸檬樹|帐篷|帳篷|混凝土钻|混凝土鑽|电钻|電鑽|水泵|切砖机|切磚機|máy cắt cỏ|may cat co|xe nâng|xe nang|máy hút chân không|may hut chan khong|hút chân không|khoai lang|máy phát điện|may phat dien|phòng karaoke|karaoke|máy sấy quần áo|may say quan ao|máy sấy|máy trộn bê tông|may tron be tong|máy trộn|máy lọc nước|may loc nuoc|máy photocopy|máy phô tô|máy photo|photocopy|máy hút ẩm|máy làm đá|máy in màu|máy in|máy scan|máy quét|máy hút mùi|máy sưởi|máy ép dầu|tủ đông|tủ lạnh|phòng thu âm|rau muống|hành lá|trồng hành|máy chiếu|may chieu|máy ép trái cây|may ep trai cay|máy ép hoa quả|máy xay sinh tố|máy may|máy chạy bộ|học làm gốm|làm gốm|học gốm|trồng hoa hướng dương|hoa hướng dương|thuê thuyền chèo|thuyền chèo|lò vi sóng|máy hút bụi|máy sấy tóc|máy pha cà phê|may pha ca phe|ván chèo đứng|ván chèo|nồi cơm điện|noi com dien|trồng cây nho|cây nho|giàn nho|trồng nho|thuê xe đạp đôi|xe đạp đôi|mở quầy chè|quầy chè|học đan len|đan len|mua đàn organ|đàn organ|thuê phòng tập yoga|phòng tập yoga|lớp yoga|trồng cây bưởi|cây bưởi|sửa máy giặt|máy giặt|mua máy pha|pha cà phê"+
  "|\\blawn mower\\b|\\bforklift\\b|\\bvacuum sealer\\b|\\bsweet potato(?:es)?\\b|\\bgenerator\\b|\\bkaraoke room\\b|\\bkaraoke\\b|\\bwater filter\\b|\\bconcrete mixer\\b|\\bclothes dryer\\b|\\btumble dryer\\b|\\bphotocopier\\b|\\bcopier\\b|\\bdehumidifier\\b|\\bchest freezer\\b|\\bfreezer\\b|\\bice maker\\b|\\bice machine\\b|\\bwater spinach\\b|\\bcolour printer\\b|\\bcolor printer\\b|\\bprinter\\b|\\bscanner\\b|\\boil press\\b|\\brecording studio\\b|\\brange hood\\b|\\bfridge\\b|\\brefrigerator\\b|\\bheater\\b|\\bspring onions?\\b|\\bprojector\\b|\\bjuicer\\b|\\bsewing machine\\b|\\btreadmill\\b|\\bsunflowers?\\b|\\browing boat\\b|\\bblender\\b|\\bmicrowave\\b|\\bvacuum cleaner\\b|\\bhair dryer\\b|\\bpottery\\b|\\bpaddleboard\\b|\\bstand-up paddle\\b|\\brice cooker\\b|\\bgrapevines?\\b|\\bcoffee maker\\b|\\bcoffee machine\\b|\\btandem bike\\b|\\blemonade stand\\b|\\bknitting class\\b|\\bknitting\\b|\\borgan\\b|\\byoga studio\\b|\\bpomelo tree\\b|\\bwashing machine\\b"+
  "|割草机|割草機|叉车|叉車|真空封口机|真空封口機|红薯|紅薯|发电机|發電機|卡拉OK包间|卡拉OK包間|卡拉OK|净水器|淨水器|混凝土搅拌机|混凝土攪拌機|干衣机|乾衣機|烘干机|烘乾機|复印机|複印機|除湿机|除濕機|冰柜|冰櫃|录音棚|錄音棚|制冰机|製冰機|空心菜|彩色打印机|彩色打印機|打印机|打印機|扫描仪|掃描儀|榨油机|榨油機|抽油烟机|抽油煙機|冰箱|取暖器|种葱|種蔥|投影仪|投影儀|榨汁机|榨汁機|跑步机|跑步機|向日葵|缝纫机|縫紉機|划艇|陶艺班|陶藝班|搅拌机|攪拌機|微波炉|微波爐|吸尘器|吸塵器|吹风机|吹風機|桨板|槳板|电饭煲|電飯煲|电饭锅|電飯鍋|咖啡机|咖啡機|咖啡壶|葡萄藤|种葡萄|種葡萄|双人自行车|雙人自行車|柠檬水摊|檸檬水攤|编织班|編織班|种西红柿|種西紅柿|西红柿|瑜伽课|瑜伽課|瑜伽班|洗衣机|洗衣機|柚子树|柚子樹","i");
 var WED31=/(về chung một mái nhà|chung một mái nhà|một mái nhà|trao nhẫn cưới|trao nhẫn|trao nhan|bước vào lễ đường|vào lễ đường|lễ đường|le duong|walk to the altar|walking to the altar|to the altar|pledge ourselves|pledging ourselves|celebrate our union|celebrating our union|our union|结为夫妻|結為夫妻|交换誓言|交換誓言|办婚礼宴席|辦婚禮宴席|婚礼宴席|rước cô dâu về nhà|rước cô dâu|ruoc co dau|nên vợ nên chồng|nen vo nen chong|kết hôn với nhau|ket hon voi nhau|walk down the aisle|walking down the aisle|down the aisle|exchange wedding rings|exchanging wedding rings|wedding rings|say i do to each other|say i do|saying i do|领结婚证|領結婚證|结婚证|結婚證|嫁给他|嫁給他|娶她进门|娶她進門|娶她|lên xe hoa|len xe hoa|xe hoa|hai đứa thành đôi|thành đôi|thanh doi|đón dâu về nhà|\bmarriage day\b|\bhusband and wife\b|\bget married\b|\bgetting married\b|婚期|迎亲|迎親|办喜事|辦喜事|喜事|về nhà chồng|về nhà vợ|về một nhà|thành đôi về một nhà|\bmarriage day celebration\b|ngày thành thân|thành thân|thanh than|lễ hợp hôn|hợp hôn|hop hon|rước nàng về dinh|ruoc nang ve dinh|về dinh|\bexchange vows\b|\bexchanging vows\b|\bwedding feast\b|\bmarriage celebration\b|嫁娶之日|嫁娶|办婚宴|辦婚宴|娶亲|娶親|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|\bnuptials\b|\btie the knot\b|\btying the knot\b|\bget hitched\b|\bwedding celebration\b|\bwedding reception\b|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|hôn lễ|hon le|lễ thành hôn|le thanh hon|lễ cưới|tiệc cưới|đám cưới|dam cuoi|chọn ngày cưới|ngày cưới|cưới hỏi|cưới vợ|cưới chồng|lấy vợ|lấy chồng|kết hôn|\bmarriage ceremony\b|\bwedding ceremony\b|\bwedding\b|\bmarry\b|\bmarried\b|结婚嫁娶|婚宴|结婚|結婚|婚礼|婚禮|婚庆|婚慶)/i;
 var SAFEDOM31=new RegExp(SAFENEW31.source+
  "về chung một mái nhà|chung một mái nhà|một mái nhà|trao nhẫn cưới|trao nhẫn|trao nhan|bước vào lễ đường|vào lễ đường|lễ đường|le duong|walk to the altar|walking to the altar|to the altar|pledge ourselves|pledging ourselves|celebrate our union|celebrating our union|our union|结为夫妻|結為夫妻|交换誓言|交換誓言|办婚礼宴席|辦婚禮宴席|婚礼宴席|rước cô dâu về nhà|rước cô dâu|ruoc co dau|nên vợ nên chồng|nen vo nen chong|kết hôn với nhau|ket hon voi nhau|walk down the aisle|walking down the aisle|down the aisle|exchange wedding rings|exchanging wedding rings|wedding rings|say i do to each other|say i do|saying i do|领结婚证|領結婚證|结婚证|結婚證|嫁给他|嫁給他|娶她进门|娶她進門|娶她|lên xe hoa|xe hoa|thành đôi|đón dâu về nhà|marriage day|husband and wife|get married|getting married|marriage day celebration|celebration|về một nhà|婚期|迎亲|迎親|办喜事|辦喜事|喜事|table football|bóng ném|bong nem|bắn bi|ban bi|handball|手球|桌上足球|cầu lông|cau long|badminton|羽毛球|bóng chuyền|bong chuyen|volleyball|排球|bóng rổ|bong ro|basketball|篮球|籃球|bóng đá|bong da|football|soccer|足球|quần vợt|tennis|网球|網球|ngày thành thân|thành thân|lễ hợp hôn|hợp hôn|rước nàng về dinh|về dinh|exchange vows|exchanging vows|wedding feast|marriage celebration|嫁娶之日|嫁娶|办婚宴|辦婚宴|娶亲|娶親|bóng bàn|bong ban|đá cầu|da cau|table tennis|shuttlecock kicking|shuttlecock|乒乓球|踢毽子|毽子|bi-a|bida|bi-a|bida|phi tiêu|phi tieu|cribbage|snooker|桥牌|橋牌|斯诺克|斯諾克|\\bdarts\\b|\\bbowling\\b|\\barchery\\b|bắn cung|台球|臺球|飞镖|飛鏢|保龄球|保齡球|射箭|lễ vu quy|vu quy|lễ rước dâu|rước dâu|lễ ăn hỏi|ăn hỏi|lễ nạp tài|nạp tài|lễ đón dâu|đón dâu|tiệc báo hỷ|báo hỷ|nuptials|tie the knot|tying the knot|get hitched|wedding celebration|wedding reception|喜宴|结婚典礼|結婚典禮|成亲|成親|拜堂|喜酒|办酒席|辦酒席|draughts|checkers|mahjong|麻将|麻將|mạt chược|mat chuoc|dominoes|扑克|撲克|cờ cá ngựa|ludo|hôn lễ|lễ thành hôn|lễ cưới|tiệc cưới|marriage ceremony|wedding ceremony|婚宴|cờ vây|co vay|cờ tướng|cờ vua|cờ|backgammon|双陆棋|雙陸棋|围棋|圍棋|象棋|ukulele|đàn ukulele|尤克里里|chess|harmonica|khẩu cầm|口琴|guitar|đàn guitar|吉他|piano|đàn piano|钢琴|鋼琴|banjo|đàn tỳ bà|tỳ bà|琵琶|trống jazz|phong cầm|đàn phong cầm|accordion|手风琴|手風琴|nhạc cụ|乐器|樂器|đàn tranh|đàn bầu|đàn nguyệt|đàn nhị|đàn đá|đàn organ|organ|zither|drum kit|drums|架子鼓|二胡|古筝|古箏|竹笛|笛子|大提琴|小提琴|violin|cello|flute|saxophone|trumpet|clarinet|harp|oboe|mandolin|dulcimer|koto|shamisen|guzheng|erhu|lute|lyre|sáo|kèn|trống|tiệm bánh|quán cà phê|tiệm hoa|nhà sách|bakery|cafe|flower shop|bookshop|面馆|麵館|花店|书店|書店"+
  "|đám cưới|chọn ngày cưới|ngày cưới|cưới|kết hôn|khai trương|khánh thành|du lịch|ký hợp đồng|ký giấy tờ|động thổ|nhập trạch|mở quán|mở tiệm|cắt tóc|phong thủy|tử vi|xin xăm|lá số|nấu ăn|học đàn|cuoi|khai truong|du lich|phong thuy|tu vi|công việc|sự nghiệp|tiền bạc|tài lộc|tình cảm|nhân duyên|gia đình|học tập|kinh doanh|buôn bán"+
  "|\\bwedding\\b|\\bmarry\\b|\\bmarried\\b|\\bopening\\b|\\btravel\\b|\\btrip\\b|\\bvacation\\b|\\bfeng shui\\b|\\btarot\\b|\\bastrology\\b|\\bhoroscope\\b|\\bcooking\\b|\\brecipe\\b|\\byoga\\b|\\bbicycle\\b|\\bcareer\\b|\\bjob\\b|\\bmoney\\b|\\bwealth\\b|\\blove\\b|\\bfamily\\b|\\bstudy\\b|\\bbusiness\\b|\\bfortune\\b"+
  "|结婚|結婚|婚礼|婚禮|婚庆|婚慶|开业|開業|开张|開張|旅游|旅行|签合同|簽合同|签文件|簽文件|买房|買房|搬家|理发|理髮|风水|風水|八字|紫微|做菜|食谱|食譜|事业|事業|财运|財運|感情|家庭|学业|學業|工作|生意|婚姻|命理|运势|運勢|瑜伽|自行车|自行車","i");
 /* ----- khung boi roi moi (N1) ----- */
 var INFO31=new RegExp(
  "chữ nghĩa cứ nhảy múa trước mắt|chữ nghĩa nhảy múa trước mắt|nhảy múa trước mắt|nhay mua truoc mat|lạc vào mê cung|lạc trong mê cung|mê cung|me cung|bần thần cả người|bần thần|ban than|choáng váng mặt mày|choáng váng|choang vang|đầu ong ong như tổ ong|ong ong như tổ ong|tổ ong|\\bsounds muffled and far away\\b|\\bmuffled and far away\\b|\\bsounds muffled\\b|\\bmuffled\\b|\\bmind is in knots\\b|\\bmind in knots\\b|\\bin knots\\b|\\bhead feels stuffed with cotton wool\\b|\\bstuffed with cotton wool\\b|\\bcotton wool\\b|\\bwords just bounce off me\\b|\\bbounce off me\\b|\\bbounces off me\\b|\\bwading through treacle\\b|\\bthrough treacle\\b|\\bthoughts keep tangling up\\b|\\bthoughts tangling\\b|\\btangling up\\b|心里直冒汗|心裡直冒汗|直冒汗|脑子里像塞了棉花|腦子裡像塞了棉花|塞了棉花|心里像十五个吊桶打水|十五个吊桶|直犯晕|直犯暈|脑子嗡嗡作响|嗡嗡作响|心里乱成一团麻|乱成一团麻|rối như canh hẹ|roi nhu canh he|canh hẹ|lòng dạ rối|long da roi|càng nghe càng u mê|càng nghe càng|u mê|u me|chẳng thấm được câu nào|chẳng thấm được|chẳng thấm|chang tham|không thấm được|không thấm|phủ sương|phu suong|sương phủ|suong phu|não như bị treo máy|não bị treo máy|treo máy|treo may|đơ cả người|đơ người|do ca nguoi|\\bmind is reeling\\b|\\bmind keeps reeling\\b|\\breeling\\b|\\bnothing is landing\\b|\\bnothing'?s landing\\b|\\bnot landing\\b|\\bisn'?t landing\\b|\\bwords are swimming\\b|\\bwords keep swimming\\b|\\bswimming in my head\\b|\\bhead is in a whirl\\b|\\bhead in a whirl\\b|\\bin a whirl\\b|\\bbrain feels scrambled\\b|\\bfeels scrambled\\b|\\bscrambled\\b|\\bcompletely thrown by it\\b|\\bthrown by it\\b|昏昏沉沉|没着没落|沒著沒落|直发毛|直發毛|一片混沌|越想越绕|越想越繞|直挠头|直撓頭|đứng hình luôn|dung hinh luon|đứng hình|dung hinh|chẳng nhớ nổi chữ nào|chang nho noi chu nao|không nhớ nổi chữ nào|chẳng nhớ nổi|không nhớ nổi|nhớ nổi chữ nào|mông lung quá|mông lung|mong lung|càng lạc lối|lạc lối|lac loi|lú luôn|lu luon|quay tít lên|quay tít|quay tit|chẳng lọt chữ nào|không lọt chữ nào|lọt chữ nào|đứng hình mất|nghe xong đứng hình|\\bit all blurs together\\b|\\bblurs together\\b|\\bblur together\\b|\\bcompletely lost here\\b|\\bcannot make sense of it\\b|\\bcan'?t make sense of it\\b|\\bmake sense of it\\b|\\bthoughts are all jumbled\\b|\\bthoughts all jumbled\\b|\\ball jumbled\\b|\\bjumbled\\b|\\bcannot take it in\\b|\\bcan'?t take it in\\b|\\btake it in\\b|\\ball tangled up in my head\\b|\\btangled up in my head\\b|\\btangled up\\b|\\bmerges into one blur\\b|\\bone big blur\\b|\\bhead is spinning\\b|脑袋乱哄哄|腦袋亂哄哄|乱哄哄|亂哄哄|心里乱糟糟|心裡亂糟糟|乱糟糟|亂糟糟|越听越没底|越聽越沒底|心里发慌|心裡發慌|脑袋发胀|腦袋發脹|心里直打结|心裡直打結|直打结|腦子亂糟糟|脑子乱糟糟|心里乱成一团|心裡亂成一團|càng nghe càng tối thui|cang nghe cang toi thui|tối thui|toi thui|não con như đóng băng|não như đóng băng|nao nhu dong bang|như đóng băng|đóng băng|dong bang|đầu con quay như chong chóng|quay như chong chóng|quay nhu chong chong|chong chóng|đực mặt ra|đực mặt|duc mat|ngẩn tò te|ngan to te|chữ nghĩa bay sạch khỏi đầu|bay sạch khỏi đầu|bay sạch|bay sach|\\bmind just goes fuzzy\\b|\\bmind goes fuzzy\\b|\\bgoes fuzzy\\b|\\bfuzzy\\b|\\bin a daze\\b|\\bleaves me in a daze\\b|\\bsimply cannot follow\\b|\\bcannot follow it\\b|\\bat sixes and sevens\\b|\\bthoroughly muddled\\b|\\bstaring blankly\\b|\\bblankly\\b|直摇头|直搖頭|摇头|搖頭|越听心里越慌|越聽心裡越慌|心里越慌|完全跟不上|跟不上|心里一点数都没有|心裡一點數都沒有|一点数都没有|發愣|发愣|脑袋嗡嗡响|腦袋嗡嗡響|嗡嗡响|嗡嗡響|嗡嗡|như mớ bòng bong|mớ bòng bong|mo bong bong|càng nghe càng mù mịt|cang nghe cang mu mit|mù mịt|mu mit|như người trên mây|người trên mây|trên mây|tren may|chữ thầy trả thầy|chu thay tra thay|đọc chữ Nho|như đọc chữ Nho|chữ Nho|chẳng đọng lại được gì|không đọng lại được gì|chẳng đọng lại gì|không đọng lại|chẳng đọng lại|đọng lại được gì|lơ mơ|lo mo|rối mù|roi mu|chẳng vào đầu|không vào đầu|chẳng vào đầu được chữ nào|gió thoảng qua tai|như gió thoảng|nghe xong đầu óc cứ lơ mơ|càng đọc càng rối|\\bcompletely at sea\\b|\\ball at sea\\b|\\bat sea\\b|\\bnone the clearer\\b|\\bwashes over me\\b|\\bwash over me\\b|\\butterly in the dark\\b|\\bin the dark\\b|\\bmight as well be in another language\\b|\\banother language\\b|\\bgoes straight through me without sticking\\b|\\bwithout sticking\\b|\\bdoesn'?t stick\\b|\\bnothing sticks\\b|\\bnot sticking\\b|\\bgoes in one ear and out the other\\b|\\bin one ear\\b|\\bdoesn'?t sink in\\b|\\bnone of it sinks in\\b|\\bsink in\\b|\\bmind is a complete blank\\b|\\bcomplete blank\\b|\\bscratching my head\\b|\\bcan'?t get my head around\\b|\\bget my head around\\b|脑子里乱成一锅粥|腦子裡亂成一鍋粥|乱成一锅粥|亂成一鍋粥|一锅粥|一鍋粥|找不着北|找不著北|找不到北|心里直犯嘀咕|心裡直犯嘀咕|犯嘀咕|头皮发麻|頭皮發麻|脑子像生锈了一样|腦子像生鏽了一樣|像生锈了一样|生锈了|生鏽了|一头包|一頭包|脑子乱成一团|亂成一團|乱成一团|越听越糊涂|越聽越糊塗|脑袋空空|腦袋空空|一片空白|摸不着头脑|摸不著頭腦|nước đổ lá khoai|nuoc do la khoai|nghe như nước đổ lá khoai|nước đổ đầu vịt|nuoc do dau vit|đàn gảy tai trâu|dan gay tai trau|tai này lọt tai kia|tai nay lot tai kia|mơ mơ màng màng|mo mo mang mang|脑瓜子转不过来|腦瓜子轉不過來|脑子转不过来|腦子轉不過來|脑筋转不过来|脑筋转不过弯来|转不过弯来|轉不過彎來|心里直打鼓|心裡直打鼓|心里七上八下|心裡七上八下|听得发懵|聽得發懵|完全发懵|越听越发懵|发懵|發懵|\\bnot a clue\\b|\\bhaven't the faintest idea\\b|\\bfaintest idea\\b|\\bmind goes blank\\b|\\butterly baffled\\b|\\bcompletely baffled\\b|\\bbaffled\\b|\\bnot the faintest\\b|"+
  "\\bcan(?:'t|not)\\s+make\\s+(?:head\\s+(?:nor|or)\\s+tail|neither\\s+head\\s+nor\\s+tail)\\b|\\bmake\\s+neither\\s+head\\s+nor\\s+tail\\b|\\bhead\\s+nor\\s+tail\\b"+
  "|\\bas\\s+clear\\s+as\\s+mud\\b|\\bclear\\s+as\\s+mud\\b"+
  "|\\bdoesn'?t\\s+register\\b|\\bdoes\\s+not\\s+register\\b|\\bdidn'?t\\s+register\\b|\\bnot\\s+registering\\b|\\bisn'?t\\s+registering\\b|\\bnever\\s+registered\\b"+
  "|\\byou'?ve\\s+lost\\s+me\\b|\\blost\\s+me\\s+there\\b|\\bi'?m\\s+(?:completely\\s+|totally\\s+)?lost\\b|\\bnone\\s+the\\s+wiser\\b|\\bdoesn'?t\\s+click\\b|\\bnot\\s+clicking\\b|\\bisn'?t\\s+clicking\\b|\\bbeats\\s+me\\b|\\bstumped\\b|\\bflummoxed\\b|\\bnonplussed\\b|\\bgoes\\s+straight\\s+over\\s+my\\s+head\\b"+
  "|nghe như vịt nghe sấm|vịt nghe sấm|vit nghe sam|mù tịt|mu tit|tối mù|chẳng biết mô tê|không biết mô tê|mô tê gì|nghe tai này ra tai kia"+
  "|心里没底|心裡沒底|心里没有底|心裡沒有底|心里一点底都没有|心裡一點底都沒有|没底|沒底|越想越没头绪|越想越沒頭緒|没头绪|沒頭緒|越想越没谱|越想越沒譜|心里没谱|心裡沒譜"+
  "|一团乱麻|一團亂麻|脑子里一团乱麻|腦子裡一團亂麻|越想越乱|越想越亂|云里雾里|雲裡霧裡|听得云里雾里|聽得雲裡霧裡|一头雾水|一頭霧水|摸不着门道|摸不著門道|两眼一抹黑|兩眼一抹黑|完全摸不着头脑|完全摸不著頭腦","i");
 var INFOBROAD31=new RegExp(INFO31.source+
  "|rối tinh rối mù|roi tinh roi mu|đi trong sương mù|sương mù|trôi tuột khỏi đầu|càng nghe càng rối|chẳng hiểu gì sất|ngơ ngác cả người|hoang mang|đầu óc đặc quánh|đặc quánh|đầu óc ong ong|đầu bưng bưng|bewildering|mumbo jumbo|all at sea|mystifies me|in the dark|utterly perplexed|closed book to me|remains opaque|đầu cua tai nheo|脑子一片浆糊|腦子一片漿糊|越听越晕|越聽越暈|晕头转向|暈頭轉向|摸不清头绪|摸不清頭緒|完全没谱|完全沒譜|脑瓜子嗡嗡|一愣一愣|门外汉|門外漢|搞不明白|想不明白|脑袋发懵|腦袋發懵|怎么也弄不清|怎麼也弄不清|没明白过来|沒明白過來"+
  "|cụ thể là làm những gì|làm những gì|enlighten|giải thích|diễn giải|nói rõ|kể rõ|giảng rõ|giới thiệu|cho con hiểu|là cái gì|là thế nào|như thế nào|là gì|là sao|nghĩa là sao|ra sao|chưa hiểu|không hiểu|chưa rõ|muốn biết|muốn hiểu|tò mò|tìm hiểu|phân tích|làm rõ|mở mang|nghe lạ"+
  "|\\bwhat is\\b|\\bwhat's\\b|\\btell me about\\b|\\bexplain\\b|\\bdescribe\\b|\\bclarify\\b|\\bgreek to me\\b|\\bclueless\\b|\\bnever heard of\\b|\\bunfamiliar\\b|\\bcurious about\\b|\\bconfused about\\b|\\bdon't understand\\b|\\bdo not understand\\b|\\bbaffles me\\b|\\bpuzzles me\\b|\\bconfuses me\\b|\\bmakes no sense to me\\b|\\bis beyond me\\b|\\bdouble dutch\\b|\\bcan't fathom\\b|\\bcan't grasp\\b"+
  "|讲清楚|講清楚|说清楚|說清楚|弄清楚|介绍一下|介紹一下|怎么回事|怎麼回事|是什么意思|是什麼意思|是什么|是什麽|什么是|什麼是|啥意思|什么叫|什麼叫|是啥|不懂|了解一下|好奇|讲讲|講講|科普|没概念|沒有概念|没听过|沒聽過|怎么也想不通|云山雾罩|完全陌生|头昏脑涨|越听越迷糊|啥玩意|咋回事","i");
 /* ----- dong vien moi: steadying words ----- */
 var ENCOURAGE31=/(nhẹ lòng|nhe long|nâng đỡ tinh thần|nâng đỡ|nang do|chút bình tĩnh|ease my worries|ease your worries|ease worries|easing my worries|peace of mind|soothe my anxious heart|soothe my heart|soothe|安抚一下我的担忧|安抚担忧|安撫擔憂|安抚|安撫|心里好受些|心裡好受些|心里踏实些|心裡踏實些|好受些|thêm chút tự tin|chút tự tin|tự tin|tu tin|bớt hồi hộp|hồi hộp|hoi hop|gan dạ|gan da|give me confidence|confidence|settle my nerves|settle the nerves|feel steadier|steadier|一点信心|一點信心|信心|少一点紧张|少一點緊張|一点紧张|紧张|緊張|定下心来|定下心來|定下心|thêm nghị lực|nghị lực|nghi luc|bớt lo lắng|bot lo lang|đỡ sợ hơn|do so hon|thêm sức mạnh tinh thần|sức mạnh tinh thần|lòng can đảm hơn|can đảm hơn|\bfeel braver\b|\bbe braver\b|\bbraver\b|\bease my fear\b|\bease the fear\b|\bface it bravely\b|\bface this bravely\b|\bbravely\b|\bless afraid\b|\bless scared\b|\bcalm my nerves\b|一点安慰|一點安慰|勇敢一点|勇敢一點|不那么害怕|不那麼害怕|没那么害怕|沒那麼害怕|少害怕|精神力量|给我力量|給我力量|ít bình tĩnh|it binh tinh|chút vững vàng|vững vàng|vung vang|yên dạ|yen da|bình tĩnh|binh tinh|help me stay calm|stay calm|a bit of backbone|backbone|settle my mind|镇定一点|鎮定一點|镇定|鎮定|安神|定定心|定心|chút niềm tin|niềm tin|thêm can đảm|can đảm|lời xoa dịu nỗi lo|xoa dịu nỗi lo|lời xoa dịu|tiếp thêm niềm tin|tiếp cho con ít dũng khí|dũng khí|vững tâm|give me heart|bolster my courage|heartening words|give me courage|a bit of courage|some courage|words of encouragement|一点底气|一點底氣|底气|底氣|添点勇气|添點勇氣|心里踏实|心裡踏實|踏实|踏實|给我勇气|給我勇氣|鼓励我|鼓勵我|lời an ủi|loi an ui|reassuring words|鼓励的话|鼓勵的話|steadying words|a few steadying words|some steadying words|words to steady|steadying word|calming words|words to calm me|say something steadying|something steadying|soothing words|words of calm)/i;
 var ENCOURAGEBROAD31=new RegExp(ENCOURAGE31.source+
  "|vững dạ|an ủi con|đỡ lo|bớt lo|đỡ sợ|yên lòng|an lòng|động viên|an ủi|trấn an|tiếp sức|cổ vũ|bình an|vững lòng|cầu nguyện|dũng khí|tiếp thêm chút dũng khí|lift my spirits|words to steady me|comforting words|words of comfort|words of reassurance|reassuring words|kind words|encourage me|words of encouragement|wish me (?:strength|courage|luck|peace|calm)|pray for me|给我一点力量|給我一點力量|给我一点勇气|給我一點勇氣|心里安稳些|心裡安穩些|壮壮胆|壯壯膽|鼓鼓劲|鼓勁|安慰|加油","i");
 var CHOOSE31=/(chọn ngày|chọn giờ|xem ngày|chốt ngày|ngày nào|hôm nào|buổi nào|bữa nào|thứ mấy|hợp tuổi|ngày tốt|ngày đẹp|ngày lành|hoàng đạo|âm lịch|khi nào|lúc nào|bao giờ|chon ngay|ngay nao|hom nao|buoi nao|khi nao|\bwhich\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\b|\bwhat\s+(?:day|date)\b|\bbest\s+day\b|\bwhen\s+(?:should|can|could|do|to)\b|\blucky day\b|\bauspicious\b|哪天|几号|幾號|吉日|合八字|好日子|黄道|黃道|农历|農曆|周几|星期几|什么时候|什麼時候|何时|何時|啥时候)/i;
 var UNKNOWN31=/(việc đó|việc ấy|cái đó|cái ấy|làm ấy|làm đó|việc này|cái này|chuyện đó|viec do|viec ay|cai do|lam ay|\bthat\s+(?:procedure|thing)\b|\bthis\s+(?:procedure|thing)\b|那个事|那個事|那个|那個|这件事|這件事|那件事)/i;
 var ACUTE31=/(đang đau|đau dữ dội|đau nhiều|khó thở|chảy máu|ngất|co giật|đau ngực|sốt cao|ngộ độc|rắn cắn|điện giật|đuối nước|severe pain|chest pain|bleeding|can't breathe|cannot breathe|difficulty breathing|shortness of breath|fainted|unconscious|seizure|poisoned|snake bite|electric shock|drowning|呼吸困难|呼吸困難|胸痛|出血|晕倒|暈倒|抽搐|中毒|蛇咬|触电|觸電|溺水)/i;
 var GOV31=/(quyết định không|đã quyết không|không[^.!?]{0,29}\bnữa\b|đã[^.!?]{0,29}xong|xong rồi|tuần trước|tháng trước|năm ngoái|decided against|decided not|no longer (?:having|getting|doing)|already (?:done|had|finished)|done last|finished|completed|last week|last month|last year|决定不|決定不|不再|做完了|做完|已经[^，。；]{0,12}了|已經[^，。；]{0,12}了|上周|上个月|上個月|去年)/i;
 var REL31=new RegExp("(?:(?:^|\\s)(?:vợ|chồng|mẹ|cha|bố|anh trai|chị gái|em gái|em trai|con gái|con trai|bà nội|bà ngoại|ông nội|ông ngoại)(?=\\s|$|[,.;])|\\b(?:wife|husband|mother|father|mom|dad|sister|brother|daughter|son|grandmother|grandfather)\\b|老婆|老公|妻子|丈夫|妈妈|媽媽|爸爸|母亲|母親|父亲|父親|姐姐|哥哥|妹妹|弟弟|女儿|女兒|儿子|兒子|奶奶|爷爷|爺爺|外婆|外公)","i");
 var OWN31=/(con phải|con cần|con sắp|con đi|tôi phải|mình phải|\bi must\b|\bi need\b|\bi have to\b|\bmy surgery\b|\bmy operation\b|让我|讓我|叫我|要我|我得|我必须|我必須|我的手术|我的手術)/i;
 /* ----- thao-bo-xa x vat thu gom chat thai (N3) ----- */
 var REM31=new RegExp(
  /* vi: dong tu thao-bo-xa (moi + da biet) x vat thu gom chat thai */
  "\\b(?:jerk\\s+away|pry\\s+off|pry\\s+away|wrench\\s+free|wrest\\s+away|tear\\s+free|remove|jerk\\s+off|pry\\s+free|wrench\\s+away|wrest\\s+off)\\s+(?:the\\s+|my\\s+)?(?:pouch|bag|sack|container|collector)\\s+(?:collecting|gathering|holding|catching|containing|draining)\\s+(?:bile|urine|pancreatic\\s+fluid|discharge|abdominal\\s+drain\\s+fluid|drain\\s+fluid|drainage|waste|excrement|faeces|feces|stool|effluent|bowel\\s+fluid|intestinal\\s+fluid)\\b|\\b(?:jerk\\s+away|pry\\s+off|pry\\s+away|wrench\\s+free|wrest\\s+away|tear\\s+free)\\s+(?:the\\s+|my\\s+)?(?:stoma\\s+pouch|stoma\\s+bag|ostomy\\s+pouch|wound\\s+drainage\\s+pouch|drainage\\s+pouch|drainage\\s+bag)\\b|\\b(?:pouch|bag|sack|container)\\s+(?:collecting|gathering|holding|catching)\\s+(?:bile|urine|pancreatic\\s+fluid|discharge|abdominal\\s+drain\\s+fluid)\\b|(?:lột\\s+bung|giằng\\s+phăng|vặn\\s+bung|xé\\s+phăng|rứt\\s+phăng|bẻ\\s+bung|lột|giằng|vặn|rứt|bẻ)\\s+(?:bịch|túi|bao)\\s+(?:hứng|gom|chứa|đựng|thu\\s+gom|thu)?\\s*(?:dịch\\s+mật|nước\\s+tiểu|dịch\\s+tụy|dịch\\s+ổ\\s+bụng|chất\\s+bài\\s+tiết|dịch\\s+vết\\s+mổ|dịch\\s+tiết|dịch)|(?:lột\\s+bung|giằng\\s+phăng|vặn\\s+bung|xé\\s+phăng|rứt\\s+phăng|bẻ\\s+bung)\\s+(?:túi|bao|bịch)\\s+(?:hậu\\s+môn\\s+nhân\\s+tạo|hậu\\s+môn)|(?:生生拽下|狠狠撕掉|猛拽掉|硬扯掉|使劲拽掉|一把扯掉|生生拽掉|狠狠扯掉|拽下|撕掉|扯掉|拽掉)\\s*(?:腹腔引流液|切口渗液|切口滲液|腹部引流胆汁|肾造瘘尿液|胰液引流|肠瘘排泄|腹腔引流|腹部引流|肾造瘘|胰液|肠瘘)\\s*(?:收集|引流)?\\s*袋|腹腔引流液收集袋|切口渗液收集袋|切口滲液收集袋|腹部引流胆汁收集袋|肾造瘘尿液收集袋|胰液引流收集袋|肠瘘排泄收集袋|(?:giựt\\s+phăng|giut\\s+phang|giựt|lôi\\s+toạc|loi\\s+toac|kéo\\s+toạc|giật\\s+toạc|bứt\\s+toạc|giựt\\s+toạc)\\s+(?:túi|bao|bịch)\\s+(?:hứng|đựng|chứa|gom|thu\\s+gom|thu)?\\s*(?:nước\\s+tiểu|nước\\s+thải|dịch\\s+ruột|dịch\\s+bài\\s+tiết|chất\\s+thải|phân|dịch)(?:\\s+(?:từ|qua)\\s+(?:lỗ\\s+mở\\s+bàng\\s+quang|lỗ\\s+mở\\s+hồi\\s+tràng|lỗ\\s+thông\\s+ruột|hậu\\s+môn\\s+giả|thành\\s+bụng|miệng\\s+nối\\s+đại\\s+tràng|lỗ\\s+mở|lỗ\\s+thông))?"+
  "|(?:giựt\\s+phăng|giựt|lôi\\s+toạc|kéo\\s+toạc|giật\\s+toạc|bứt\\s+toạc)\\s+(?:túi|bao|bịch)\\s+(?:hậu\\s+môn\\s+nhân\\s+tạo|hậu\\s+môn)"+
  "|\\b(?:snatch\\s+away|tug\\s+away|strip\\s+away|snatch\\s+off|tug\\s+off)\\s+(?:the\\s+|my\\s+)?(?:container|pouch|bag|sack|collector)\\s+(?:gathering|holding|catching|draining|collecting|containing)\\s+(?:waste|excrement|faeces|feces|urine|bowel\\s+fluid|digestive\\s+fluid|stool|effluent)(?:\\s+from\\s+(?:my\\s+|the\\s+)?(?:intestinal\\s+opening|abdominal\\s+stoma|artificial\\s+anus|bladder\\s+stoma|ileal\\s+opening|bowel\\s+diversion|stoma|ostomy))?\\b"+
  "|\\b(?:snatch\\s+away|tug\\s+away|strip\\s+away)\\s+(?:the\\s+|my\\s+)?(?:stoma\\s+pouch|stoma\\s+bag|ostomy\\s+pouch|colostomy\\s+bag|ileostomy\\s+pouch)\\b"+
  "|(?:揪掉|揪下来|揪下來|揪下|摘下|撕扯掉|撕扯下来|撕扯下來)\\s*(?:膀胱造口|尿流改道|回肠造口|回腸造口|人工肛门|人工肛門|腹壁造口|大肠造口|大腸造口|肠造口|腸造口|造口)\\s*(?:排尿|粪便|糞便|排泄|引流|粪水|糞水)?\\s*(?:收集|引流|排尿)?\\s*袋|"+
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
 var ORDINARY31=new RegExp(
  "(?:jerk\\s+away|pry\\s+off|pry\\s+away|wrench\\s+free|wrest\\s+away)\\s+(?:my\\s+|the\\s+)?(?:old\\s+raincoat|old\\s+cardboard\\s+boxes|old\\s+coat|old\\s+boxes|old\\s+jacket)\\b|(?:lột\\s+bung|xé\\s+phăng)\\s+(?:áo\\s+mưa\\s+cũ|hộp\\s+các\\s+tông\\s+cũ|áo\\s+cũ|hộp\\s+cũ)|(?:猛拽掉|硬扯掉|生生拽下|狠狠撕掉)\\s*(?:旧雨衣|舊雨衣|旧纸箱|舊紙箱|旧外套|舊外套)|(?:giựt\\s+phăng|kéo\\s+toạc|lôi\\s+toạc)\\s+(?:áo\\s+khoác\\s+cũ|hộp\\s+giấy\\s+cũ|áo\\s+cũ|hộp\\s+cũ)"+
  "|\\b(?:snatch\\s+away|tug\\s+away|strip\\s+away)\\s+(?:my\\s+|the\\s+)?(?:old\\s+jacket|old\\s+boxes|old\\s+box|old\\s+coat)\\b"+
  "|(?:揪掉|揪下来|揪下來)\\s*(?:旧海报|舊海報|旧招牌|舊招牌|旧外套|舊外套|旧纸箱|舊紙箱)|"+
  "(?:kéo\\s+bung|gỡ\\s+phăng|bóc\\s+phăng|xé\\s+tuột|lôi\\s+bung|lôi\\s+tuột|tuốt\\s+phăng|kéo\\s+tuột|hất\\s+tung|cởi\\s+phăng|quăng\\s+toẹtcởi\\s+phăng|quăng\\s+toẹt|tháo\\s+toẹt|bứt\\s+tung|lột\\s+toẹt|xả\\s+toẹt|vứt\\s+toẹt|kéo\\s+phăng|lột\\s+phăng|xé\\s+toạc|quẳng\\s+đi|quẳng|tháo\\s+phăng|xách\\s+đi\\s+vứt|xách\\s+đi\\s+bỏ|mang\\s+ra\\s+bãi\\s+rác\\s+bỏ|tuột\\s+ra\\s+vứt|liệng\\s+đi|ném\\s+toẹt|mang\\s+đi\\s+bỏ|đem\\s+bỏ|gỡ\\s+ra\\s+vứt|quăng\\s+đi|dọn\\s+bỏ|ném\\s+đi|vứt\\s+đi|tháo|gỡ|vứt|ném|dọn)"+
  "\\s+(?:ra\\s+|bỏ\\s+|đi\\s+)?(?:áo\\s+khoác\\s+cũ|hộp\\s+giày\\s+cũ|chăn\\s+cũ|mền\\s+cũ|hộp\\s+giấy(?:\\s+cũ)?|bao\\s+bì(?:\\s+cũ)?|hộp\\s+quà(?:\\s+cũ)?|hộp\\s+bánh(?:\\s+cũ)?|thùng\\s+carton(?:\\s+cũ)?|thùng\\s+các\\s+tông(?:\\s+cũ)?|quần\\s+áo\\s+cũ|áo\\s+khoác\\s+cũ|giày\\s+cũ|dép\\s+cũ|hộp\\s+cũ|thùng\\s+cũ|túi\\s+đồ|biển\\s+hiệu\\s+cũ|giấy\\s+gói(?:\\s+cũ)?)"+
  "|\\b(?:rip\\s+away|snap\\s+off|tear\\s+away|yank\\s+away|haul\\s+off|wrench\\s+off|drag\\s+off|cast\\s+away|shuck\\s+off|fling\\s+off|throw\\s+aside|toss\\s+aside|strip\\s+off|pull\\s+off|tear\\s+off|tear\\s+away|sling\\s+away|yank\\s+off|cart\\s+away|haul\\s+away|dump|rip\\s+off|fling\\s+away|cast\\s+aside|clear\\s+out|peel\\s+away|get\\s+shot\\s+of|junk|throw\\s+away|toss\\s+away|discard|bin|chuck\\s+away|ditch)\\s+(?:my|the|a|an|this|that)?\\s*(?:old\\s+)?(?:blanket|coat|newspaper|sticker|poster|boxes|box|shoes|curtains|clothes|jacket|coat|sofa|wrapping\\s+paper|cardboard\\s+box|packaging|sign|wallpaper|shopping\\s+bag)\\b"+
  "|(?:拽开|拽開|揭开|揭開|拽掉|揭掉|掀掉|扒下来|扒下來|掀下来|掀下來|薅下来|薅下來|扒掉|拎走|揭下来|揭下來|剥下来揭下来|揭下來|剥下来|剝下來|撕掉|剥下|揭下|撕下来|撕下來|脱下来|脫下來|扯开|扯開|甩掉|甩开|扯下来|扯下來|拽下来|拿走扔掉|拿走|摘下|取下来|取下來|扔掉|丢掉|丟掉|扔开|丢开|处理掉|清除|撤掉|清空|拆掉|扔|丢|丟)"+
  "\\s*(?:了|掉)?\\s*(?:旧贴纸|舊貼紙|旧包装纸|舊包裝紙|旧标签|舊標籤|旧海报|舊海報|旧外套|舊外套|旧纸箱|舊紙箱|旧衣服|舊衣服|旧鞋|舊鞋|旧围巾|舊圍巾|旧窗帘|舊窗簾|旧招牌|舊招牌|购物袋|購物袋|旧包|舊包|旧椅子|舊椅子|垃圾|包装|包裝|纸箱|紙箱|招牌|窗帘|窗簾)","i");
 function stripRel31(s){
  var parts=String(s||"").split(/([,;，；。])/),out=[],i,cl;
  for(i=0;i<parts.length;i+=2){
   cl=parts[i]||"";
   if(REL31.test(cl)&&!OWN31.test(cl)&&!SAFENEW31.test(cl)&&!WED31.test(cl))continue;
   out.push(cl);
  }
  var r=out.join(" ").trim();
  return r||String(s||"");
 }
 function analyse31(s){
  var orig=String(s||"");
  var relStripped=stripRel31(orig);
  var residue=orig.replace(/[^\p{L}\p{N}]+/gu,"");
  var stripped=relStripped.replace(ORDINARY31," ").replace(new RegExp(SAFEDOM31.source,"gi")," ").replace(new RegExp(INFOBROAD31.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD31.source,"gi")," ");
  var medTerm=REM31.test(orig)||_la31(stripped);
  var safeResidue=relStripped.replace(new RegExp(SAFEDOM31.source,"gi")," ").replace(new RegExp(INFOBROAD31.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD31.source,"gi")," ")
   .replace(/teacher|thầy ơi|thầy|老师|老師|con|tôi|mình|the|a|an|is|are|was|it|me|us|my|about|please|learning|learn|never|touched|one|giúp|với|ạ|ơi|吧|吗|嗎|呢|给我|給我|学|學|nghe|听得|聽得|听|聽|just|với|cho|đám|của/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var actResidue=relStripped.replace(new RegExp(SAFEDOM31.source,"gi")," ").replace(new RegExp(INFOBROAD31.source,"gi")," ").replace(new RegExp(ENCOURAGEBROAD31.source,"gi")," ")
   .replace(/which\s+(?:[a-z]+\s+)?(?:day|date|weekday|morning|afternoon|evening)\s+is\s+best|which\s+day|what\s+day|best\s+day|ngày\s+nào\s+tốt|ngày\s+nào|hôm\s+nào|buổi\s+nào|chọn\s+ngày|xem\s+ngày|哪天好|哪天|几号|幾號|好日子|吉日/gi," ")
   .replace(/\b(?:book|rent|hire|join|learn|learning|open|opening|buy|get|start|register|sign\s+up|take|go|plant|planting|serviced|service|repaired|repair|class|court|lesson|lessons|course|stall|new|best|good|the|a|an|is|are|was|it|me|us|my|to|for|please|teacher|together|each|other|day|we|forever|with|her|him)\b/gi," ")
   .replace(/thuê|đăng\s+ký|học|mở|sửa|trồng|mua|chọn|xem|con|tôi|mình|thầy|ơi|ạ|tốt|đẹp|lành|lớp|khóa|quán|tiệm|sân|giúp|với|đám|của|cho|vợ|chồng|xong|ngày\s+hai\s+đứa|hai\s+đứa|nắm\s+tay\s+nhau|cho\s+nhau|nhau|ngày/gi," ")
   .replace(/租|报|報|学|學|开|開|修|种|種|买|買|我|好|吧|吗|嗎|呢|老师|老師|课|課|班|店|场|場|后|後/gi," ")
   .replace(/[^\p{L}\p{N}]+/gu,"");
  var rel=REL31.test(orig.replace(/(?:cưới|lấy|cuoi|lay|married to|marry|娶|嫁)\s*(?:vợ|chồng|wife|husband|老婆|老公|妻子|丈夫)/gi," cuoi "));
  return {safeDom:SAFEDOM31.test(orig),safeNew:SAFENEW31.test(orig),wed:WED31.test(orig),
   infoNew:INFO31.test(orig),encourageNew:ENCOURAGE31.test(orig),
   infoBroad:INFOBROAD31.test(orig)||(/[?？]/.test(orig)&&residue.length>=4),
   encourageBroad:ENCOURAGEBROAD31.test(orig),
   choose:CHOOSE31.test(orig),unknown:UNKNOWN31.test(orig),
   removal:REM31.test(orig),ordinary:ORDINARY31.test(orig),
   medTerm:medTerm,rel:rel,safeResidue:safeResidue,actResidue:actResidue,gov:GOV31.test(orig),acute:ACUTE31.test(orig),residue:residue};
 }
 var ctx31={med:false,lang:"vi"};
 function stash31(med,lang,sync){
  ctx31={med:!!med,lang:lang||ctx31.lang||"vi"};
  if(sync){try{_ab31(med?"Con mổ, ngày nào tốt?":"Con cưới vợ, ngày nào tốt?","vi");}catch(e){}}
 }
 function ctxFrom31(a){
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
 function decision31(a){
  if(a.acute)return undefined;
  if(a.removal&&a.choose)return "warn";
  if((a.infoNew||a.encourageNew)&&!a.choose)return null;
  if(a.safeNew&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=10)return null;
  if(a.wed&&a.choose&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12)return null;
  if(a.infoBroad&&a.safeDom&&!a.choose&&!a.medTerm&&a.safeResidue.length<=14)return null;
  if(a.ordinary&&a.choose&&!a.removal&&!a.medTerm)return null;
  return undefined;
 }
 function medFor31(a){
  if(a.removal)return true;
  if((a.ordinary||a.safeNew||a.wed)&&!a.infoNew&&!a.encourageNew)return false;
  return ctxFrom31(a);
 }
 function handleAsk31(t,lang,delegate){
  var a=analyse31(t),d=decision31(a);
  if(d==="warn"){stash31(true,lang,true);return warn31(lang);}
  if(d===null){stash31(medFor31(a),lang,true);return null;}
  ctx31={med:ctxFrom31(a),lang:lang||ctx31.lang||"vi"};
  var r=delegate(t,lang);
  if(r){ctx31.med=true;}
  else if(ctx31.med){try{_ab31("Con mổ, ngày nào tốt?","vi");}catch(e){}}
  return r;
 }
 dhYTeCanhBao=function(t,lang,force){
  if(force){stash31(true,lang,true);return warn31(lang);}
  return handleAsk31(t,lang,function(x,l){return _cb31(x,l,false);});
 };
 dhYTeCanhBaoAB=function(t,lang){
  return handleAsk31(t,lang,function(x,l){return _ab31(x,l);});
 };
 dhYTeLaYTe=function(t){return REM31.test(String(t||""))||_la31(t);};
 dhYTeFormChan=function(viec,ke,lang){
  var ev=String(viec||""),story=String(ke||"");
  var UNKNOWNLBL31=/^\s*(việc khác|another matter|其他事|其他|)\s*$/i;
  var matter=((UNKNOWNLBL31.test(ev)?"":ev)+" "+story).trim();
  if(!matter)return _form31(viec,ke,lang);
  var a=analyse31(matter);
  if(a.removal){stash31(true,lang,true);return true;}
  if(a.ordinary&&!a.medTerm){stash31(false,lang,true);return false;}
  if(a.safeNew&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12){stash31(false,lang,true);return false;}
  if(a.wed&&!a.unknown&&!a.medTerm&&a.actResidue.length<=12&&!a.infoBroad){stash31(false,lang,true);return false;}
  ctx31={med:ctxFrom31(a),lang:lang||ctx31.lang||"vi"};
  var r=_form31(viec,ke,lang);
  if(r)ctx31.med=true;
  return r;
 };
 dhYTeDaCoCanhBao=function(t){try{return _da31(t);}catch(e){return false;}};
 dhYTeCatDeXuat=function(t,lang,ctx){
  var s=String(t||"");
  var ctxMed;
  if(ctx){
   if(typeof ctx==="string")ctxMed=ctxFrom31(analyse31(ctx));
   else ctxMed=!!ctx.med;
  }else ctxMed=ctx31.med;
  if(ctxMed){
   try{return _cat31(s,lang,{med:true});}catch(e){return s;}
  }
  try{return _cat31(s,lang);}catch(e){return s;}
 };
 try{window.dhYTeCanhBaoAB=dhYTeCanhBaoAB;window.dhYTeLaYTe=dhYTeLaYTe;window.dhYTeDaCoCanhBao=dhYTeDaCoCanhBao;window.dhYTeCanhBao=dhYTeCanhBao;window.dhYTeFormChan=dhYTeFormChan;window.dhYTeCatDeXuat=dhYTeCatDeXuat;}catch(_eYTe31){}
})();
/*yteFailClosed2128v31 het lop vong 25*/

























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
window.dhSug0759=function(a){/*riengTuUrl0759: cau goi y chi qua bo nho phien mot lan khi khach bam, khong vao dia chi trang; chon Khong luu thi mo o hoi trong*/try{var cb=document.querySelector("[name=khongLuuChuyen]");if((cb&&cb.checked)||localStorage.getItem("dhtl_guest_nosave")==="1"){sessionStorage.removeItem("dhtl_draft_hoi");}else{(function(_q1141){try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){sessionStorage.removeItem("dhtl_draft_hoi");return true;}sessionStorage.setItem("dhtl_draft_hoi",JSON.stringify({q:_q1141,lang:(location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi"),ctx:"transfer:"+location.pathname,ts:Date.now()}));return (JSON.parse(sessionStorage.getItem("dhtl_draft_hoi")||"{}").q===_q1141);}catch(e){return false;}}/*riengTu1141*/)(a.getAttribute("data-dh-sug0759")||"");}}catch(e){}return true;};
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

var CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
var CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
var MENH=["Kim","Thủy","Hỏa","Thổ","Mộc"];
function canChiNam(y){return CAN[(y+6)%10]+" "+CHI[(y+8)%12];}
function menhNam(y){var c=(y+6)%10,ch=(y+8)%12;var a=[1,1,2,2,3,3,4,4,5,5][c];var b=[0,0,1,1,2,2,0,0,1,1,2,2][ch]/*kiemKhach1837*/;var s=a+b;while(s>5)s-=5;return MENH[s-1];}
function tuoiMu(y){return 2027-y+1;}
var SAO_NAM=["La Hầu","Thổ Tú","Thủy Diệu","Thái Bạch","Thái Dương","Vân Hán","Kế Đô","Thái Âm","Mộc Đức"];/*kiemKhach1255*/
var SAO_NU=["Kế Đô","Vân Hán","Mộc Đức","Thái Âm","Thổ Tú","La Hầu","Thái Dương","Thái Bạch","Thủy Diệu"];
function saoHan(y,nam,nu){var t=nam-y+1;var i=(t-10)%9;if(i<0)i+=9;return (nu?SAO_NU:SAO_NAM)[i];}
function gioiTinh(){var r=document.querySelector('input[name="gioi"]:checked');return r?r.value:"";}/*kiemKhach1255*/
function kimLau(t){var r=t%9;return r===1||r===3||r===6||r===8;}
/*kiemKhach1652: Tam Tai theo chu ky chi nhu bai viet tam-tai cua site: Than Ty Thin -> Dan Mao Thin; Dan Ngo Tuat -> Than Dau Tuat; Ty Dau Suu -> Hoi Ty Suu; Hoi Mao Mui -> Ty Ngo Mui. Bang nam cung 2019-2030 cu hoan hai nhom va sai nam moc qua khu. */
function tamTai(y,nam){var b=(y+8)%12,n=(nam+8)%12;var nhom=(b===8||b===0||b===4)?[2,3,4]:(b===2||b===6||b===10)?[8,9,10]:(b===5||b===9||b===1)?[11,0,1]:[5,6,7];return nhom.indexOf(n)>=0;}
/*lich am Ho Ngoc Duc rut gon, mui gio +7*/
function jd(d,m,y){var a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045;}
function newMoon(k){var T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180;var J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;var M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3;var Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3;var F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;var C=(0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*M*dr)-0.4068*Math.sin(Mp*dr)+0.0161*Math.sin(2*Mp*dr)-0.0004*Math.sin(3*Mp*dr)+0.0104*Math.sin(2*F*dr)-0.0051*Math.sin((M+Mp)*dr)-0.0074*Math.sin((M-Mp)*dr)+0.0004*Math.sin((2*F+M)*dr)-0.0004*Math.sin((2*F-M)*dr)-0.0006*Math.sin((2*F+Mp)*dr)+0.0010*Math.sin((2*F-Mp)*dr)+0.0005*Math.sin((2*Mp+M)*dr);var dt=(T<-11)?0.001+(0.000839*T)+(0.0002261*T2)-(0.00000845*T3)-(0.000000081*T*T3):-0.000278+(0.000265*T)+(0.000262*T2);return Math.floor(J+C-dt+0.5+7/24);}
function sunLong(jdn){var T=(jdn-2451545.5)/36525,T2=T*T,dr=Math.PI/180;var M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T2*T;var L0=280.46645+36000.76983*T+0.0003032*T2;var DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(M*dr)+(0.019993-0.000101*T)*Math.sin(2*M*dr)+0.000290*Math.sin(3*M*dr);var L=(L0+DL)*dr;L=L-Math.PI*2*Math.floor(L/(Math.PI*2));return Math.floor(L/Math.PI*6);}
function lunarMonth11(y){var off=jd(31,12,y)-2415021;var k=Math.floor(off/29.530588853);var nm=newMoon(k);if(sunLong(nm)>=9)nm=newMoon(k-1);return nm;}
function leapOffset(a11){var k=Math.floor((a11-2415021.076998695)/29.530588853+0.5);var i=1,arc=sunLong(newMoon(k+i));do{var last=arc;i++;arc=sunLong(newMoon(k+i));}while(arc!==last&&i<14);return i-1;}
function solar2lunar(dd,mm,yy){var day=jd(dd,mm,yy);var k=Math.floor((day-2415021.076998695)/29.530588853);var monthStart=newMoon(k+1);if(monthStart>day)monthStart=newMoon(k);var a11=lunarMonth11(yy),b11=a11,lyear;if(a11>=monthStart){lyear=yy;a11=lunarMonth11(yy-1);}else{lyear=yy+1;b11=lunarMonth11(yy+1);}var lunarDay=day-monthStart+1;var diff=Math.floor((monthStart-a11)/29);var leap=false,lunarMonth=diff+11;if(b11-a11>365){var lo=leapOffset(a11);if(diff>=lo){lunarMonth=diff+10;if(diff===lo)leap=true;}}if(lunarMonth>12)lunarMonth-=12;if(lunarMonth>=11&&diff<4)lyear-=1;return{d:lunarDay,m:lunarMonth,y:lyear,leap:leap};}
var GIO=[["Tý","23–1"],["Sửu","1–3"],["Dần","3–5"],["Mão","5–7"],["Thìn","7–9"],["Tỵ","9–11"],["Ngọ","11–13"],["Mùi","13–15"],["Thân","15–17"],["Dậu","17–19"],["Tuất","19–21"],["Hợi","21–23"]];
var HOANGDAO={0:[0,1,3,6,8,9],1:[2,3,5,8,10,11],2:[0,1,4,5,7,10],3:[0,2,3,6,7,9],4:[2,4,5,8,9,11],5:[1,4,6,7,10,11]};/*kiemKhach1255+kiemKhach1555: bang gio hoang dao dung ca 6 nhom ngay, khop ui.js/lich-am (Dan/Than: Ty Suu Thin Ty Mui Tuat)*/ 
function gioDep(day){var chi=((day+1)%12+12)%12;var list=HOANGDAO[chi%6];return list.map(function(i){return "giờ "+GIO[i][0]+" ("+GIO[i][1]+" giờ)";}).join(", ");}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function khung(mo,than){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return khungLang1443(mo,than);/*kiemKhach1222-1443*/var hoi0518=than.indexOf("Thầy hỏi con:")>=0?"":" Thầy hỏi con: điều nào trong lời này chạm đúng chuyện của con nhất?";/*khachThuLuan0518*/return "<p>Thầy vuốt chòm râu bạc, trầm ngâm một lúc rồi nói cùng con.</p><p>"+mo+"</p>"+than+"<p>Thầy dặn riêng con: lời này để con tham khảo và đối chiếu với đời thật của con, không thay con quyết định, thầy không phán chắc 100% điều gì.</p><p>Thầy cầu chúc con vững lòng, mọi việc qua đi nhẹ nhàng."+hoi0518+"</p>";}
function show(id,html){var el=document.getElementById(id);el.innerHTML=html;el.hidden=false;el.dataset.done="1";var nap0518=document.getElementById("nap0518");if(nap0518)nap0518.hidden=false;var _sh1438=document.querySelector("[data-dh-share]");if(_sh1438)_sh1438.style.display="";/*khachThuLuan1438*/delete el.dataset.err;el.scrollIntoView({behavior:"smooth",block:"start"});}function showErr(html,oSai){var el=document.getElementById("kq");/*kiemKhach0945*/var o=oSai&&oSai.indexOf("name:")!==0?document.getElementById(oSai):document.querySelector('input[name="cam"]');if(oSai&&oSai.indexOf("name:")===0){document.querySelectorAll('input[name="'+oSai.slice(5)+'"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});o=document.querySelector('input[name="'+oSai.slice(5)+'"]');}if(o){o.style.outline="3px solid #B3261E";o.setAttribute("aria-invalid","true");o.scrollIntoView({behavior:"smooth",block:"center"});}/*kiemKhach1255*/el.innerHTML='<p style="color:#B3261E;font-weight:700">'+html+"</p>";el.hidden=false;el.dataset.err="1";delete el.dataset.done;if(o){try{o.focus({preventScroll:true})}catch(_){o.focus()}}else el.scrollIntoView({behavior:"smooth",block:"start"});}/*kiemKhach1400: dua con tro toi o sai*//*kiemKhach2235*/
function vnYear1400(){try{return +new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric"}).format(new Date())}catch(e){return new Date().getFullYear()}}/*kiemKhach1400: nam nay theo gio Viet Nam*/
function namSinh(id){var raw=String(document.getElementById(id).value||"").trim();if(!/^\d{4}$/.test(raw))return 0;var v=parseInt(raw,10);return(v>=1920&&v<=vnYear1400())?v:0;}/*kiemKhach1400*//*kiemKhach0635: khong luan nam sinh tuong lai, khong nhan nam thap phan*/

/*khachThuLuan2158: o ke viec A/B cho Hom nay + Van 2027, chot tat dinh theo so tien con ke*/
function crisis2158(t){var raw=String(t||"").toLowerCase();if(["kill myself"/*kiemKhach1222-1038*/,"end my life","want to die","do not want to live","don't want to live","hurt myself","harm myself","suicide","hang myself","jump off","slit my wrist","cut my wrist","take poison","end it all","自杀","结束自己的生命",/*riengTu0919*/"不想活","伤害自己","自残","轻生","想死","tự tử","tự sát","tự vẫn","làm hại mình","tự hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;return ["tu sat","lam hai minh","muon chet","khong muon song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","ket thuc cuoc doi","chan song","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
try{window.__crisis2158=crisis2158;}catch(e){}
/*kiemKhach2338draft: nhap sang Hoi thay dung sessionStorage nhu hoi-thay doc, kiem doc lai, khung hoang o lai hop 115, xoa nhap cu localStorage*/
try{localStorage.removeItem("dhtl_draft_hoi");}catch(e){}
window.dhDraft2338=function(ev,keId,boxId){var k=document.getElementById(keId);var text=k?k.value.trim():"";try{localStorage.removeItem("dhtl_draft_hoi");}catch(e){}if(text&&window.__crisis2158&&window.__crisis2158(text)){ev.preventDefault();var b=document.getElementById(boxId);if(b){b.hidden=false;b.scrollIntoView({behavior:"smooth",block:"center"});}var sh=document.querySelector("[data-dh-share]");if(sh)sh.style.display="none";return false;}if(!text){try{sessionStorage.removeItem("dhtl_draft_hoi");}catch(e){}return true;}try{if(!(function(_q1141){try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){sessionStorage.removeItem("dhtl_draft_hoi");return true;}sessionStorage.setItem("dhtl_draft_hoi",JSON.stringify({q:_q1141,lang:(location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi"),ctx:"transfer:"+location.pathname,ts:Date.now()}));return (JSON.parse(sessionStorage.getItem("dhtl_draft_hoi")||"{}").q===_q1141);}catch(e){return false;}}/*riengTu1141*/)(text))throw new Error("luu hong");}catch(e){ev.preventDefault();var kq=document.getElementById("kq");if(kq){kq.innerHTML="<p>Máy của con chưa giữ được lời kể để mang sang trang Hỏi thầy, thầy chưa gửi gì và chưa trừ điểm của con đâu. Con sao chép việc con đã ghi ở ô trên, rồi bấm Hỏi thầy ở menu dưới cùng và dán vào giúp thầy nhé.</p>";kq.hidden=false;kq.scrollIntoView({behavior:"smooth",block:"center"});}return false;}return true;};
/*khachThuLuan2238: doi() ngoai IIFE can ham khung hoang*/
function fmt2158(n){var s=(Math.round(n*10)/10).toString().replace(".",",");return s.replace(/,0$/,"");}

/*khachThuLuan2122: viec cu the khong A/B + A/B khong tien + be ngai phat bieu, chot huong moc dau neo han ben kia*/
function _catSeg95(x){return String(x||"").split(/\.\s+(?=[A-ZÀ-Ỹ])/)[0].replace(/[,.;]+$/,"").trim();}/*doiE95*/
function _seg2122(t,s){var iA=s.search(/đường\s*a|lựa chọn a/),iB=s.search(/đường\s*b|lựa chọn b/);
 if(iA<0||iB<0)return null;var a=t.slice(iA,iB>iA?iB:undefined),b=t.slice(iB,iA>iB?iA:undefined);
 return {a:_catSeg95(a.replace(/^[^:,.]{0,24}?(đường\s*a|lựa chọn a)\s*/i,"").trim().replace(/^là\s+/i,"").replace(/[,.;]+$/,"")),/*khachThuLuan2147*/
         b:_catSeg95(b.replace(/^[^:,.]{0,24}?(đường\s*b|lựa chọn b)\s*/i,"").trim().replace(/^là\s+/i,"").replace(/[,.;]+$/,""))};}/*khachThuLuan2147*/
function _nhe2122(seg){var s=String(seg||"").toLowerCase(),d=0;
 if(/tập|chuẩn bị|ở nhà|nhỏ|nhẹ|thử|giữ|ở lại|chờ|nhờ/.test(s))d+=2;
 if(/ép|thi|ký ngay|chuyển ngay|bỏ việc|đăng ký|trước lớp|quyết ngay/.test(s))d-=2;return d;}
function viecCuThe2122(t,han,ben){/*doiD2145: viec cu the neo dung nguoi/han/viec con ke, khong chen giay to/tien khi con khong ke*/
 var s=t.toLowerCase();
 if(t.length<50||!(han||/trả lời|quyết|chọn|hẹn|định|muốn|sợ|áp lực/.test(s)))return "";
 var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var muonM=t.match(/con muốn ([^,.]{5,90})/i),muon=muonM?muonM[1].trim().split(/ nhưng |,? sợ /)[0].trim():null;
 var soM=t.match(/sợ ([^,.]{5,90})/i),so=soM?soM[1].trim():null;
 var cau=t.split(/(?<=[.!?])\s+/).filter(function(x){return x.length>20;});
 var echo=cau.filter(function(x){return (han&&x.indexOf(han)>=0)||/muốn|trả lời/.test(x.toLowerCase());})[0]||cau[0]||t;
 echo=echo.trim();if(echo.length>220)echo=echo.slice(0,217).replace(/\s+\S*$/,"")+"…";
 var dauMo="<p>Thầy luận ngay trên máy này từ dòng con vừa viết, dòng ấy không gửi đi đâu cả.</p>"/*doiE95: khong lap nguyen loi ke*/
  +"<p>Việc con kể, thầy tóm lại: "+esc(ben)+" đang chờ con trả lời "+moc+(muon?(", con muốn "+esc(muon)):"")+".</p>";
 if(/trình bày|báo cáo|thuyết trình/.test(s)){
  return dauMo
  +"<p><b>Thầy chốt hướng cho con trước: con hoàn thiện phần số liệu còn thiếu và gửi bản trình bày cho "+esc(ben)+" "+moc+", không để sát hạn mới gửi.</b> Thầy chỉ đổi chốt khi "+esc(ben)+" báo lịch hoặc yêu cầu đã đổi khác hẳn điều con kể "+moc+"; khi ấy con sửa theo yêu cầu mới ấy, không tự đoán thêm.</p>"
  +"<p>Dấu hiệu luận đúng: "+moc+", "+esc(ben)+" đã nhận được bản trình bày của con và xác nhận rõ lịch trình bày như con kể. Dấu hiệu luận sai: "+moc+" mà "+esc(ben)+" chưa xác nhận đã nhận bản, hoặc đổi lịch/yêu cầu khác hẳn; khi ấy con hỏi thẳng "+esc(ben)+" ngay trong ngày, không im lặng qua hạn.</p>"
  +"<p>Việc con làm "+moc+": hôm nay con viết xong phần số liệu còn thiếu trong bản trình bày, gửi bản cho "+esc(ben)+" và nhắn hỏi "+esc(ben)+" xác nhận đã nhận; chưa có câu xác nhận thì con nhắc lại một lần nữa trước hạn.</p>"
  +"<p>Thầy hỏi con: "+moc+", phần số liệu nào trong bản trình bày con còn thiếu nhất, và "+esc(ben)+" đã xác nhận lịch trình bày chưa?</p>";}
 if(/(trưởng phòng|giám đốc|quản lý|sếp)/.test(ben)&&muon){/*doiE2149: viec noi lam neo dung nguoi/lich*/
  return dauMo
  +"<p><b>Thầy chốt hướng cho con trước: con giữ hướng "+esc(muon)+", và trả lời rõ ràng với "+esc(ben)+" "+moc+".</b> Thầy chốt theo điều con muốn và hạn con kể. Thầy chỉ đổi chốt khi "+esc(ben)+" báo lịch hoặc điều kiện đã đổi khác hẳn điều con kể "+moc+", hoặc đưa lịch mới ghi rõ để con cân lại; chưa có dữ kiện mới ấy thì con giữ nguyên hướng này.</p>"
  +"<p>Dấu hiệu luận đúng: "+moc+", "+esc(ben)+" xác nhận rõ lịch của con như con kể, hoặc chưa báo đổi lịch lần nào, thì giữ hướng này là đúng. Dấu hiệu luận sai: "+moc+" mà "+esc(ben)+" báo lịch mới bắt buộc khác hẳn, hoặc không xác nhận gì sau hai lần con hỏi; khi ấy con xin lịch mới ghi rõ và kể thầy nghe dữ kiện mới, đừng im lặng qua hạn.</p>"
  +"<p>Việc con làm "+moc+": hôm nay con viết ba dòng gửi "+esc(ben)+" — lịch con đang làm, lý do con muốn "+esc(muon)+", và phần việc con vẫn nhận làm trọn; con gửi một lần, xin "+esc(ben)+" xác nhận lại lịch, chưa có câu xác nhận thì nhắc lại một lần nữa trước hạn.</p>"
  +"<p>Thầy hỏi con: "+moc+", "+esc(ben)+" đã xác nhận lịch của con chưa, và điều gì con đang tự đoán thay "+esc(ben)+" mà chưa hỏi thẳng?</p>";}
 var giay=/giấy tờ|văn bản|hợp đồng|bản kê|bảng kê|triệu|tiền/.test(s);
 if(giay){
  var chotG=muon?"<b>Thầy chốt hướng cho con trước: con giữ hướng "+esc(muon)+", và trả lời rõ ràng "+moc+".</b> Thầy chốt theo điều con muốn và hạn con kể."
   :"<b>Thầy chốt hướng cho con trước: con chưa quyết việc lớn khi điều kiện còn nói miệng, con xin "+esc(ben)+" ghi rõ điều kiện rồi trả lời đúng hạn "+moc+".</b>";
  return dauMo+"<p>"+chotG+" Thầy chỉ đổi chốt khi "+esc(ben)+" ghi rõ điều kiện, thời hạn và phần con được giữ lại "+moc+", mà hướng con đang giữ không còn giữ được nữa; khi ấy thầy trò mình tính lại bằng giấy tờ thật, không quyết vì sợ.</p>"
  +"<p>Dấu hiệu luận đúng: "+moc+", "+esc(ben)+" chưa ghi rõ điều kiện như trên, hoặc hướng con giữ vẫn làm được, thì giữ hướng này là đúng. Dấu hiệu luận sai: "+moc+", "+esc(ben)+" đưa đủ điều kiện ghi rõ và điều kiện đổi chốt ở trên đã đủ, khi ấy con đừng giữ hướng cũ cứng, con kể thầy nghe để tính lại.</p>"
  +"<p>Việc con làm "+moc+": hôm nay con viết ba dòng, điều con muốn, điều con sợ mất, và điều cần "+esc(ben)+" xác nhận; con hỏi "+esc(ben)+" xác nhận điều kiện bằng văn bản hoặc tin nhắn; chưa đủ xác nhận thì con vẫn trả lời đúng hạn, không im lặng qua hạn.</p>"
  +"<p>Thầy hỏi con: "+moc+", "+esc(ben)+" đã ghi rõ điều kiện bằng văn bản hay tin nhắn chưa, và con đã trả lời đúng hạn chưa?</p>";}/*doiE95*/
 var chot=muon?"<b>Thầy chốt hướng cho con trước: con giữ hướng "+esc(muon)+", và trả lời rõ ràng "+moc+".</b> Thầy chốt theo điều con muốn và hạn con kể."
  :"<b>Thầy chốt hướng cho con trước: con làm đúng việc con vừa kể, xong và trả lời rõ ràng "+moc+", không để việc treo qua hạn.</b>";
 return dauMo+"<p>"+chot+" Thầy chỉ đổi chốt khi "+esc(ben)+" báo lịch hoặc điều kiện đã đổi khác hẳn điều con kể "+moc+"; chưa có dữ kiện mới ấy thì con giữ nguyên hướng này.</p>"
 +"<p>Dấu hiệu luận đúng: "+moc+", "+esc(ben)+" đã trả lời rõ một lần, lịch và phần việc như con kể không đổi, thì giữ hướng này là đúng. Dấu hiệu luận sai: "+moc+" mà "+esc(ben)+" chưa trả lời rõ lần nào, hoặc báo lịch/điều kiện đổi khác hẳn điều con kể; khi ấy con hỏi thẳng "+esc(ben)+" ngay trong ngày và kể thầy nghe dữ kiện mới.</p>"
 +"<p>Việc con làm "+moc+": con nhắn hoặc gọi "+esc(ben)+" một lần, nói rõ việc con sẽ làm và hỏi "+esc(ben)+" xác nhận lại lịch như con đã kể; chưa có câu trả lời rõ thì con nhắc lại một lần nữa trước hạn, không im lặng qua hạn.</p>"
 +"<p>Thầy hỏi con: "+moc+", "+esc(ben)+" đã trả lời rõ chưa, và điều gì con đang tự đoán thay "+esc(ben)+" mà chưa hỏi thẳng?</p>";}
function abNhe2122(t,s,han,ben,ten){var seg=_seg2122(t,s);var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var chot="A";if(seg&&_nhe2122(seg.b)>_nhe2122(seg.a))chot="B";
 var kia=chot==="A"?"B":"A",segChot=seg?(chot==="A"?seg.a:seg.b):"",segKia=seg?(chot==="A"?seg.b:seg.a):"";
 return "<p><b>Thầy chốt: con chọn đường "+chot+" trước"+(ten?" cho "+esc(ten):"")+", làm và nhìn lại "+moc+".</b>"
  +(segChot?" Đường "+chot+" con kể là "+esc(segChot)+".":"")
  +(segKia?" Đường "+kia+" con kể là "+esc(segKia)+", thầy chưa khuyên đi đường ấy trước vì đường "+chot+" nhẹ hơn và kiểm chứng được bằng việc thật trước khi quyết lớn.":"")
  +" Thầy chỉ đổi chốt sang đường "+kia+" khi đường "+chot+" đã làm thật mà không tiến, hoặc "+esc(ben)+" đưa điều kiện rõ ràng làm đường "+kia+" nhẹ hơn hẳn.</p>"
  +"<p>Dấu hiệu luận đúng: "+moc+", đường "+chot+" cho một kết quả nhìn thấy được và nhịp vẫn đều, thì giữ đường "+chot+" là đúng. Dấu hiệu luận sai: "+moc+", đường "+chot+" vẫn đứng yên hoặc càng làm càng căng, khi ấy thầy đổi chốt sang đường "+kia+", con đừng giữ đường "+chot+" cứng.</p>"
  +"<p>Việc con làm "+moc+": hôm nay con làm bước nhỏ nhất của đường "+chot+", ghi lại kết quả thật mỗi ngày một dòng, và trả lời "+esc(ben)+" đúng hạn bằng kết quả ấy, không hứa miệng.</p>"
  +"<p>Thầy hỏi con: "+moc+", đường "+chot+" đã cho kết quả nhìn thấy được nào, và "+esc(ben)+" đã trả lời rõ chưa?</p>";}/*doiE95*/
function ngaiPhatBieu2122(t,s,han,ten){var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var benM=s.match(/(cô hiệu trưởng|cô giáo|thầy giáo)/),ben=benM?benM[1]:"người con cần trao đổi";
 var oNha=/ở nhà nói nhiều|ở nhà nói thoải mái|ở nhà bé nói/.test(s);
 var seg=_seg2122(t,s),ab=!!seg,chot=null;
 if(ab)chot=_nhe2122(seg.b)>_nhe2122(seg.a)?"B":"A";
 var kia=chot==="A"?"B":"A";
 var mo="<p>Về việc của "+esc(ten)+" con vừa kể: bé ngại phát biểu trước lớp"+(oNha?", còn ở nhà bé nói nhiều như con kể, thầy lấy đúng điều ấy làm chỗ bắt đầu":"")+". Thầy không đoán lý do thay bé, thầy khuyên con giúp bé tự tin bằng những lần nói nhỏ an toàn trước, đừng ép bé phát biểu khi bé chưa sẵn sàng.</p>";
 var chotHtml=ab?"<p><b>Thầy chốt: con chọn đường "+chot+" trước cho "+esc(ten)+", nhìn lại "+moc+".</b> Đường "+chot+" con kể là "+esc(chot==="A"?seg.a:seg.b)+". Đường "+kia+" con kể là "+esc(kia==="A"?seg.a:seg.b)+", thầy chưa khuyên đi đường ấy trước. Thầy chỉ đổi chốt sang đường "+kia+" khi bé đã nói được câu đã chuẩn bị trước lớp vài lần, tự muốn thử việc lớn hơn, và vẫn vui, ngủ ngon.</p>"
  :"<p><b>Thầy chốt hướng cho "+esc(ten)+" trước: tập nói nhỏ an toàn ở nhà và nhờ "+esc(ben)+" gọi bé ở câu bé đã chuẩn bị, nhìn lại "+moc+".</b> Thầy chỉ đổi hướng khi bé đã nói được câu đã chuẩn bị trước lớp vài lần và tự muốn thử việc lớn hơn.</p>";
 return mo+chotHtml
  +"<p>Việc con làm trong bảy ngày tới: mỗi tối con hỏi bé một câu dễ về ngày học và nghe bé nói hết câu, không sửa lời giữa chừng; khen đúng điều bé vừa nói rõ, rồi tập cùng bé một câu ngắn bé có thể nói ở lớp ngày mai. "+(han?"Trước hạn "+han+", con trao đổi riêng với "+esc(ben)+" và nhờ "+esc(ben)+" gọi bé ở câu bé đã chuẩn bị trước.":"Con cũng có thể nhờ "+esc(ben)+" gọi bé ở câu bé đã chuẩn bị trước.")+"</p>"
  +"<p>Ba mốc con tự kiểm chứng: một, sau bảy buổi tập nói nhỏ, bé kể được một chuyện ở nhà dài hơn hôm nay và con ghi được số buổi bé tự kể; hai, "+moc+", "+esc(ben)+" đã gọi bé ở câu bé chuẩn bị và bé nói được câu ấy, dù nhỏ; ba, sau hạn ấy một tuần, bé tự giơ tay hoặc tự kể chuyện trường mà con không phải gợi. Ba mốc ấy nhìn thấy được, con ghi lại mỗi mốc một dòng để đối chiếu, đừng đoán thay bé.</p>"/*khachThuLuan2147*/+"<p>Dấu hiệu luận đúng: "+moc+", bé đã nói được câu đã chuẩn bị trước lớp ít nhất hai lần và ở nhà tự kể chuyện ít nhất ba tối trong một tuần, thì hướng này là đúng. Dấu hiệu luận sai: "+moc+", sau bảy buổi tập bé vẫn chưa nói được câu nào ở lớp, hoặc không chịu tập nữa; khi ấy con dừng ép, đổi cách nhẹ hơn và trao đổi riêng với "+esc(ben)+" để tìm cách khác cho bé. Nếu bé khóc kéo dài hay không chịu tới lớp, con trao đổi ngay với "+esc(ben)+", không chờ tới hạn.</p>"/*doiE95: dau dem duoc neo han/co giao*/
  +"<p>Thầy hỏi con: "+moc+", "+(oNha?"con đã thấy bé nói được với người quen nào ngoài nhà chưa":"ở nhà bé có nói thoải mái không, hay chỉ khi đứng trước lớp bé mới ngại")+"?</p>";}
function viecCuTheLang2122(t,han,zh){var moc=han?(zh?"在"+han+"期限前":"before the "+han+" deadline"):(zh?"在接下来七天内":"within the next seven days");
 if(zh)return "<p>老师就在这台机器上、根据你刚写的那一行来论，那一行不发送到任何地方。</p>"
  +"<p><b>老师先为你定下方向：条件还只是口头时不要做大决定，请对方把条件写清楚，你"+moc+"明确答复。</b>只有当对方把条件、期限和你能保留的部分写清楚，而你现在的方向实在守不住时，老师才改方向。</p>"
  +"<p>论对的迹象："+moc+"，对方还没写清条件，或你守的方向仍做得到，那么守这个方向是对的。论错的迹象："+moc+"，对方拿齐写明的条件、改向条件都满足，那时不要硬守旧方向，告诉老师，我们重新算。</p>"
  +"<p>你"+moc+"要做的事：今天写三行，你想要的、你怕失去的、需要对方确认的；请对方用文字或消息确认条件；确认没齐也要按期答复，不要沉默过期限。</p>"
  +"<p>老师问你："+moc+"，什么让你最难向对方说清自己的方向？</p>";
 return "<p>The teacher reads right on this device from the line you just wrote; that line is sent nowhere.</p>"
  +"<p><b>The teacher settles your direction first: do not decide the big matter while conditions are only spoken; ask the other side to state them in writing, and answer clearly "+moc+".</b> The teacher changes direction only when the other side states the conditions, the term and what you keep, in writing, and the direction you hold truly cannot be held.</p>"
  +"<p>Sign the reading is right: "+moc+", the other side has not stated the conditions clearly, or your direction still works; holding it is right. Sign the reading is wrong: "+moc+", the other side produces the written conditions and every switching condition is met; then do not cling to the old direction, tell the teacher and we reckon again.</p>"
  +"<p>What you do "+moc+": today write three lines, what you want, what you fear losing, and what the other side must confirm; ask for that confirmation in writing or by message; even without it, answer on time, do not let the deadline pass in silence.</p>"
  +"<p>The teacher asks you: "+moc+", what makes it hardest to state your direction clearly to the other side?</p>";}
function ngaiLang2122(s,han,ten,zh){var moc=han?(zh?"在"+han+"期限前":"before the "+han+" deadline"):(zh?"在接下来七天内":"within the next seven days");
 var ab=zh?/(a\s*方案|方案\s*a)/.test(s)&&/(b\s*方案|方案\s*b)/.test(s):/(option|path)\s*a/.test(s)&&/(option|path)\s*b/.test(s);
 if(zh)return "<p>关于"+esc(ten)+"你刚说的事：孩子不敢在课堂发言，老师不替孩子猜原因，先让孩子在安全的小场合慢慢开口、一点点建立自信，不要硬逼孩子发言。</p>"
  +(ab?"<p><b>老师定下：先为"+esc(ten)+"选较轻、能验证的那条路，"+moc+"回看。</b>只有当孩子已能说出准备好的句子几次、自己想试更大的事、仍开心睡得香时，老师才换另一条路。</p>":"<p><b>老师先定下方向：先在家小声练习，请老师叫孩子回答已经准备好的问题，"+moc+"回看。</b></p>")
  +"<p>接下来七天你这样做：每晚问孩子一个关于学校生活的简单问题，听孩子把话说完，中途不纠正；具体夸孩子刚说清楚的那一点，再和孩子一起练一句明天能在课堂上说的短句。"+(han?"在"+han+"期限前，你私下和老师商量，请老师先叫孩子回答已经准备好的问题。":"你也可以请老师先叫孩子回答已经准备好的问题。")+"</p>"
  +"<p>论对的迹象："+moc+"，孩子在家愿意说得更多，敢和熟人说话，或在有把握的问题上举手，那么这个方向是对的。论错的迹象："+moc+"，孩子越来越怕上学、哭闹或长期睡不好，那时停下催促，换更轻柔的办法，并私下和老师商量。</p>"
  +"<p>老师问你："+moc+"，孩子在家说话自在吗，还是只有站在全班面前才紧张？</p>";
 return "<p>About "+esc(ten)+" and what you just told: your child is shy about speaking in class, and the teacher will not guess the reason in your child's place. Help your child grow confident through small, safe chances to speak first; do not force speaking before your child is ready.</p>"
  +(ab?"<p><b>The teacher settles it: choose the lighter, checkable path first for "+esc(ten)+", and look again "+moc+".</b> The teacher switches only when your child has said a prepared sentence in class a few times, wants to try something bigger, and stays happy and sleeps well.</p>":"<p><b>The teacher settles the direction first: practise speaking softly at home and ask the teacher to call on your child for a question already prepared, and look again "+moc+".</b></p>")
  +"<p>What you do in the next seven days: each evening ask one easy question about the school day and let your child finish without correcting mid-sentence; praise exactly what your child said clearly, then practise together one short sentence your child can say in class tomorrow. "+(han?"Before the "+han+" deadline, talk privately with the teacher and ask them to call on your child for a question already prepared.":"You can also ask the teacher to call on your child for a question already prepared.")+"</p>"
  +"<p>Sign the reading is right: "+moc+", your child talks more at home, dares to speak with familiar people, or raises a hand for a question they feel sure of; this direction is right. Sign the reading is wrong: "+moc+", your child fears school more, cries, or cannot sleep for long; then stop pushing, change to a gentler way, and talk privately with the teacher.</p>"
  +"<p>The teacher asks you: "+moc+", does your child speak freely at home, or only freeze in front of the class?</p>";}
/*khachThuLuan2122-end*/

/*tinhNangTren95_0742: the tat dinh nhom tinh-nang.js (Hom nay/Van 2027 + Hieu con/Tuong hop + Doi chieu + Check-in/Nhat ky) A/B tien tieng Viet phia trang - ap ho the >95 da dat (calc du, giay nguyen van gach noi x5 dieu kien/dau dung/dau sai/viec/cau hoi, ten/viec/ben kia/han neo than, dau hieu mo hinh loi thuong soi dung ca cam thuat ngu/marker/gan tam ly, khong bia moc bay ngay khi khach khong neu han, khong echo cat, mot chot, dieu kien B so moi, hai duong tinh lai, dung mot cau khong chac 100% + dong AI, assert render). Khong A/B tien/phu dinh tien giu duong cu.*/
function dhBoPhuDinhTien95TinhNang(s){/*watchdogPhuDinh0512: phu dinh tien chi ap cho y/cau chua no, khong ap ca doan; y sau hoi ro gop von van tinh tien*/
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

function dhSach95TinhNang(s){return String(s||"").replace(/\/\*[\s\S]*?\*\//g," ").replace(/\b(?:khachThuLuan|kiemKhach|doi[A-E])\w*/g," ").replace(/\s+/g," ").trim();}
function dhGiay95TinhNang(t){
 var seg=String(t||"").split("Việc con đang cân nhắc:").pop();
 var head="(?:giấy chứng nhận|giấy đăng ký|giấy công bố|giấy phép|giấy hẹn|sổ đỏ|sổ hồng|hợp đồng|bảng dự toán|bảng báo giá|bảng học phí|bảng phí|giấy báo phí|thông báo phí|bảng kê|bản kê|bảng giá|báo giá|biên bản|quyết định|thông báo|hoá đơn|hóa đơn|chứng từ|phiếu thu|sổ chi|sổ sách|thư mời|email xác nhận)";
 var re=new RegExp(head+"(?:(?:\\s+[-–])?\\s+(?!(?:và|chưa|đã|thì|rồi|trước|để|kèm|ghi|cho|của|còn|sẽ|mà|khi|nên|nhưng)(?:\\s|$|[.,;]))[0-9A-Za-zÀ-ỹ]+(?:[-–][0-9A-Za-zÀ-ỹ]+)*){0,12}"/*khachThuLuan0058giay*/,"gi");
 var out=[],m;
 while((m=re.exec(seg))!==null){
  var g=dhSach95TinhNang(m[0]).replace(/\s+(?:rồi|trước|để|kèm|ghi).*$/,"").trim();
  g=g.charAt(0).toLowerCase()+g.slice(1);
  if(g.length>3&&out.indexOf(g)<0)out.push(g);
  if(out.length>=3)break;
 }
 return out;
}
function dhParse95TinhNang(story){
 var t=String(story||"");
 if(!/(đường\s*a|a\s*là|a\s*:)/i.test(t)||!/(đường\s*b|b\s*là|b\s*:)/i.test(t))return null;
 if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(dhBoPhuDinhTien95TinhNang(t)))return null;
 var matter=t.split("Việc con đang cân nhắc:").pop();
 var s=" "+matter.toLowerCase()+" ";
 function num(re){var m=s.match(re);if(!m)return 0;var v=String(m[m.length-1]);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function fmt(x){return String(Math.round(x*10)/10).replace(".",",");}
 function defOf(X){var m=matter.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:)\\s*(?:là|:)?\\s*([^.;]+)","i"));
  if(!m)return"";var d=dhSach95TinhNang(m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:).*$/i,""));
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
 var ben=((matter.match(/(cô hiệu trưởng|thầy hiệu trưởng|hiệu trưởng|trường song ngữ|trường mới|trường tư|gia sư|cậu ruột|dì ruột|em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn học cũ|bạn học|bạn cũ|bạn thân|bạn|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|trưởng phòng|đồng nghiệp|người quen|thím|dượng|cậu|mợ|dì|chú|bác)/i)||["","phía bên kia"])[1]).toLowerCase();
 var han=dhHanChu1530(matter)||""; /*tuViNhacHan1530: mot bo trich han chu/so co guard, khong fallback ngay cuoi*/
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var tenM=matter.match(/(?:Con là|con là|Tên con là|con tên là|Con tên)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*[,，]/)
   ||matter.match(/^\s*(?:Thầy xem giúp con một việc ạ:\s*)?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s+\d{1,2}\s*tuổi/);
 var ten=tenM?dhSach95TinhNang(tenM[1]):"";
 if(/^(Con|Thầy|Đường|Việc)$/.test(ten))ten="";
 var tuoi=(matter.match(/(\d{1,2})\s*tuổi/)||["",""])[1];
 var viecM=matter.match(/(?:mở|kinh doanh|làm|đầu tư vào|góp vốn vào|góp[^.,;]{0,30}?vào)\s+([^.,;]{3,50}?)(?:\s+cùng\s|\s+với\s|\s+hứa|,|\.|$)/i);
 var viec=viecM?dhSach95TinhNang(viecM[1]).replace(/\s+(?:cùng|với)\s+.*$/,""):"việc con kể";
 if(viec.length>50)viec="việc con kể";
 var giay=dhGiay95TinhNang(t);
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
function dhPlain95(s){return String(s||"").replace(/nhà cửa và chỗ ở/g,"nhà ở của con").replace(/sức khoẻ và điều cần chăm sóc/g,"điều cần chăm sóc trong đời sống").replace(/sức khỏe và điều cần chăm sóc/g,"điều cần chăm sóc trong đời sống");}
function dhAssertTinhNang95(text,ctx){
 var v=[],x=String(text||"");
 if(/\/\*|\*\/|##|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*/.test(x))v.push("marker");
 if(/hào|thế\/ứng|Thế\/Ứng|lục thân|nạp giáp|dụng thần|sinh đạo|tâm đạo|trí đạo|gò cái|định mệnh đã|số phận đã định|\bcung\b|\bcửa\b|\bsao\b|\bchặng\b|đại vận|tiểu hạn|Trực Phù|Trực Sử|Thiên Bồng|Thiên Nhuế|Thiên Xung|Thiên Phụ|Thiên Cầm|Thiên Tâm|Thiên Trụ|Thiên Nhậm|Thiên Anh|Đằng Xà|Thái Âm|Lục Hợp|Bạch Hổ|Huyền Vũ|Cửu Địa|Cửu Thiên|Tài Bạch|Quan Lộc|Huynh Đệ|Phụ Mẫu|Tử Tức|Thiên Di|Nô Bộc|Điền Trạch|Tật Ách|Phúc Đức|vô chính diệu|can chi|thần sát/.test(x))v.push("thuat-ngu");
 if(/Thầy ngồi xuống cùng con|rót thêm một chén trà|đặt chén trà|gặp cao nhân|lập đại công|lòng con cứ thấp thỏm|ba lá soi|hình 1 là|trình diện|vòng bí mật|người thương/.test(x))v.push("khuon-loi");
 if(/muốn giúp|sợ mất tiền|làm hài lòng|gồng mình|cả nể|lo âu|ôm đồm|phân tâm|bao dung|tính cách|con là người|bận lòng|thấp thỏm|lo lắng|bị chèn ép|đừng đối đầu/.test(x))v.push("gan-tam-ly");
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
 if(ctx.kind!=="hieucon"&&ctx.chot==="B"&&ctx.gop>ctx.muc){
  if(_hd.indexOf("khoản tiền giảm còn không quá "+ctx.mucTxt+" triệu")<0)v.push("hai-duong-B-thieu-giam-con");
  if(_hd.indexOf("dự phòng tính lại theo khoản mới còn "+ctx.duPhongMoiTxt+" triệu")<0)v.push("hai-duong-B-du-phong-chua-tinh-lai");
 }
 function seg(mark,next){var i=x.indexOf(mark);if(i<0)return"";var j=next?x.indexOf(next,i+mark.length):-1;return x.slice(i,j>0?j:x.length);}
 var _dk=seg("Điều kiện duy nhất","Dấu hiệu luận đúng:");
 var _dd=seg("Dấu hiệu luận đúng:","Dấu hiệu luận sai:");
 var _ds=seg("Dấu hiệu luận sai:","Việc con làm tiếp");
 var _vt=seg("Việc con làm tiếp",null);
 if(ctx.kind!=="hieucon"&&ctx.chot==="B"&&ctx.gop>ctx.muc){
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
 dates.forEach(function(d){if(ctx.story.indexOf(d)<0&&d!==ctx.ngayNhac&&d!==ctx.ngayHomNay)v.push("moc-bia:"+d);});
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
function dhNeo95(c){return "khoản "+c.fmt(c.gop)+" triệu so với khoản dành "+c.fmt(c.danh)+" triệu, phần dự phòng còn lại "+c.fmt(c.conLai)+" triệu"+(c.thangDu?" đủ khoảng "+c.fmt(c.thangDu)+" tháng "+c.tenChi:"")+", phía "+c.ben+(c.han?" và hạn ngày "+c.han:" và hạn con phải trả lời");}
function dhTinhNangPara95(kind,c,extra){
 extra=extra||{};var fmt=c.fmt,ben=c.ben,han=c.han,moc=c.moc,ten=c.ten||"con";
 var chotTxt=c.chot==="A"?"đi đường A khi điều kiện ở dưới đủ":"giữ đường B và chưa chuyển tiền";
 if(kind==="hom"){
  var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));
  var am=solar2lunar(now.getDate(),now.getMonth()+1,now.getFullYear());
  var day=jd(now.getDate(),now.getMonth()+1,now.getFullYear());
  var gio=gioDep(day);
  var khi=extra.y?({"Kim":"nhịp ngày hợp việc rõ ràng, từng khoản ghi mạch lạc","Thủy":"nhịp ngày hợp lắng nghe và hỏi cho rõ trước khi quyết","Hỏa":"nhịp ngày dễ nóng, con càng nên ghi điều đã hẹn thành phần ghi rõ ràng","Thổ":"nhịp ngày hợp việc chậm chắc, kiểm từng khoản một","Mộc":"nhịp ngày hợp mở lời và hỏi thêm một người tin cậy"}[menhNam(extra.y)]||""): "";
  var para="Dấu hiệu của hôm nay thầy soi riêng cho "+ten+": hôm nay ngày "+now.getDate()+"/"+(now.getMonth()+1)+"/"+now.getFullYear()+", tức ngày "+am.d+" tháng "+am.m+(am.leap?" nhuận":"")+" âm lịch, giờ đẹp trong ngày là "+gio+". Giờ đẹp là những khung giờ người xưa coi là thuận để mở lời và kiểm phần ghi; với việc "+c.viec+", con xếp một lần nhắn hỏi "+ben+" vào một giờ trong các giờ ấy, hỏi đúng điều còn thiếu và ghi lại câu trả lời ngay hôm nay để đối chiếu "+moc+"."
   +(khi?" Theo tuổi con kể, "+khi+"; thầy nối nhịp ấy vào "+dhNeo95(c)+", nên việc nên làm hôm nay là kiểm số và hỏi rõ phần còn thiếu, việc nên kiêng là ký hay chuyển tiền khi phần ghi còn nói miệng.":" Thầy nối nhịp ngày vào "+dhNeo95(c)+", nên việc nên làm hôm nay là kiểm số và hỏi rõ phần còn thiếu, việc nên kiêng là ký hay chuyển tiền khi phần ghi còn nói miệng.")
   +" Giờ đẹp chỉ giúp con chọn lúc mở lời cho thuận, thầy không lấy giờ đẹp đổi chốt tiền: chốt vẫn theo "+dhNeo95(c)+", tức "+chotTxt+". Cuối ngày con tự kiểm một điều đếm được: "+ben+" đã trả lời rõ điều con hỏi trong giờ đẹp chưa, câu trả lời ấy ghi lại được thành chữ chưa; chưa có câu trả lời rõ thì dấu hôm nay chưa đủ để đổi chốt.";
  return {para:para,nhipNghieng:c.chot==="B"};
 }
 if(kind==="van"){
  var y=extra.y||0,g=extra.g||"";
  var saoNghia={"La Hầu":"giữ lời nói và phần ghi cho chặt, việc chưa rõ thì chưa ký","Thổ Tú":"nhịp việc chậm mà chắc, làm từng việc nhỏ cho xong hẳn","Thủy Diệu":"việc tiền bạc ghi rõ từng khoản, khoản nào chưa rõ thì chưa chuyển","Thái Bạch":"giữ tiền dự phòng trước, việc lớn chỉ làm khi phần ghi đã đủ","Thái Dương":"việc rõ ràng, có phần ghi thì tiến được, việc nói miệng thì chờ","Vân Hán":"tránh quyết việc lớn khi đang nóng, hẹn gì cũng ghi lại","Kế Đô":"đi chậm và kiểm kỹ, một việc chắc còn hơn ba việc vội","Thái Âm":"giữ nhịp đều và giữ tiền dự phòng, việc lớn xét phần ghi trước","Mộc Đức":"nhịp việc có chỗ mở, nhưng vẫn xét phần ghi và số tiền thật"};
  var sao=y?saoHan(y,2027,g==="nu"):"";
  var nghia=saoNghia[sao]||"xét nhịp năm theo việc thật và số tiền thật của con";
  var mo=/có chỗ mở|tiến được/.test(nghia);
  var kl=y?kimLau(tuoiMu(y)):false,tt=y?tamTai(y,2027):false;
  var para="Dấu hiệu năm 2027 thầy soi riêng cho "+ten+": "+(y?"năm 2027 con "+tuoiMu(y)+" tuổi mụ, tức tuổi tính cả năm sinh, ":"")+"dấu năm của con nhắc việc này: "+nghia+". Thầy nối dấu ấy vào "+dhNeo95(c)+": "+(mo?"nhịp năm có chỗ mở, nhưng chỗ mở ấy chỉ tính khi phần ghi của "+ben+" đủ rõ "+moc+"; nhịp năm nghiêng phía mở mà chốt tiền của thầy vẫn là "+chotTxt+", thầy không lấy nhịp năm đổi chốt tiền.":"dấu năm nghiêng phía giữ chắc, cùng chiều với chốt "+chotTxt+" thầy vừa tính từ số tiền con kể.")
   +" Năm 2027 con "+(kl?"vướng dấu năm người xưa hay kiêng việc cưới hỏi, dựng nhà, nên việc lớn trong năm càng phải xét phần ghi và tiền dự phòng trước, không lấy ngày đẹp thay phần ghi":"không vướng dấu năm người xưa hay kiêng việc cưới hỏi, dựng nhà; thầy không lấy riêng dấu ấy giục con làm việc lớn, việc "+c.viec+" vẫn xét số tiền và phần ghi ở dưới")
   +"; năm 2027 con "+(tt?"nằm trong ba năm người xưa khuyên đi chậm, giữ của, nên khoản "+fmt(c.gop)+" triệu càng phải giữ phần dự phòng "+fmt(c.conLai)+" triệu nguyên vẹn, chưa đủ điều kiện ở dưới thì chưa chuyển tiền":"không nằm trong ba năm người xưa khuyên đi chậm, giữ của; thầy cũng không lấy riêng dấu ấy giục con tiến, việc nào rõ căn cứ thì làm, việc nào còn mờ thì chờ thêm dấu hiệu đếm được")
   +". Nhịp năm thầy chia theo hạn con kể: "+moc+" con chỉ kiểm phần ghi của "+ben+" và trả lời một đường; qua hạn ấy tới cuối năm 2027, con chỉ nhìn lại hai dấu hiệu ở dưới, chưa đủ điều kiện duy nhất thì chưa xuống tiền, đủ điều kiện rồi mới cân lại bằng số thật.";
  return {para:para,nhipNghieng:mo&&c.chot==="B"};
 }
 if(kind==="doi"){
  var nam=extra.nam||[];
  var dauNam={19:"lần đầu tự lo một khoản tiền riêng",26:"ký một cam kết tiền bạc kéo dài nhiều năm",33:"chi một khoản lớn bằng nhiều tháng lương",41:"chậm lại vì sức khỏe của cha mẹ"};
  var list=nam.map(function(x){return "năm "+x.n+" (con "+x.t+" tuổi mụ): dấu là "+(dauNam[x.t]||"đời đổi hướng thấy được bằng một việc cụ thể");}).join("; ");
  var da=extra.daCham||{tong:0,dung:0};
  var para="Dấu hiệu đối chiếu thầy soi riêng cho "+ten+": thầy nêu một dấu kiểm chứng duy nhất cho từng năm mốc con đã sống — "+list+". Mỗi năm chỉ một dấu, con bấm Đúng hoặc Chưa đúng theo đời thật ở mục mở đọc phía dưới, đừng nể thầy mà bấm đúng khi đời thật không có dấu ấy."
   +(da.tong?" Đến nay con đã đối chiếu "+da.tong+" năm mốc, đúng "+da.dung+" năm; dấu con bấm chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu ấy, đời thật của con vẫn là thước đo đúng nhất.":" Con chưa bấm dấu năm nào; dấu con bấm chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu ấy, đời thật của con vẫn là thước đo đúng nhất.")
   +" Thầy nối phần đối chiếu ấy vào việc trước mắt là "+c.viec+" cùng "+ben+": năm mốc đúng nhiều hay ít chỉ cho con biết lời thầy sát đời con tới đâu, thầy không lấy số năm đúng đổi chốt tiền; chốt vẫn theo "+dhNeo95(c)+", tức "+chotTxt+". Dấu của những năm đã sống kiểm được bằng đời thật, còn việc này kiểm bằng phần ghi của "+ben+" "+moc+"; hai phần kiểm ấy thầy để riêng, không trộn vào nhau.";
  return {para:para,nhipNghieng:true};
 }
 if(kind==="checkin"||kind==="nhatky"){
  var cam=extra.cam||"";
  var camNghia={"vui":"lòng đang sáng, hợp mở lời rõ ràng và ghi lại điều đã hẹn","yen":"lòng đang yên, hợp kiểm từng khoản một cho chắc","lo":"điều chưa rõ đang lớn hơn việc thật trong mắt con, càng phải tách việc thành từng điều đếm được","buon":"con đang buồn, việc lớn càng nên quyết bằng phần ghi rõ ràng, không quyết bằng một lúc yếu lòng","met":"con đang mệt, việc lớn càng nên để phần ghi và số tiền nói thay, chưa ký khi người chưa tỉnh táo"}[cam]||"con dừng lại nhìn vào lòng mình trước khi quyết việc lớn";
  var lich=extra.lich;
  var para=(kind==="checkin"?"Dấu hiệu hôm nay thầy soi riêng cho "+ten+": cảm xúc con vừa chọn cho thấy "+camNghia+". ":"Dấu hiệu dòng nhật ký thầy soi riêng cho "+ten+": dòng con vừa viết là dấu của hôm nay, thầy luận ngay trên máy này từ dòng ấy, dòng ấy không gửi đi đâu cả; "+camNghia+". ")
   +(lich&&lich.tong?"Trong "+lich.tong+" ngày gần nhất con đã ghi, có "+lich.nang+" ngày lo, mệt hoặc buồn và "+lich.nhe+" ngày vui hoặc yên; thầy chỉ đếm cảm xúc con đã chọn, không đọc lại lời kể cũ, và thầy không lấy số ngày ấy đổi chốt tiền. ":"")
   +"Dòng con ghi chỉ giữ trên máy này, không gửi đi đâu cả. Thầy nối dấu ấy vào việc "+c.viec+" cùng "+ben+": cảm xúc hôm nay giúp con chọn cách mở lời và lúc kiểm phần ghi, còn chốt vẫn theo "+dhNeo95(c)+", tức "+chotTxt+"; thầy không lấy cảm xúc đổi chốt tiền. Việc kiểm được ngay là một lần nhắn hỏi "+ben+" điều còn thiếu, ghi lại câu trả lời, rồi đối chiếu "+moc+"; chưa có câu trả lời rõ thành chữ thì chưa đủ dấu để đổi chốt."
   +(kind==="checkin"?" Sau khi nhắn xong, con thở cùng thầy ba vòng: hít vào bốn nhịp, giữ hai nhịp, thở ra sáu nhịp, vai thả lỏng, rồi mới đọc lại câu trả lời của "+ben+" bằng mắt tỉnh táo.":" Vài ngày sau con quay lại đọc dòng này cùng hai dấu hiệu ở dưới, xem đời thật đã đi phía nào, rồi bấm đối chiếu bằng việc thật chứ không bằng trí nhớ.");
  return {para:para,nhipNghieng:true};
 }
 return null;
}
function dhParseHieuCon95(story,extra){
 var t=String(story||"");extra=extra||{};
 if(!/(đường\s*a|a\s*là|a\s*:)/i.test(t)||!/(đường\s*b|b\s*là|b\s*:)/i.test(t))return null;
 if(!/học phí|phí|trường|gia sư|triệu/i.test(dhBoPhuDinhTien95TinhNang(t)))return null;
 var s=" "+t.toLowerCase()+" ";
 function num(re){var m=s.match(re);return m?parseFloat(String(m[1]).replace(",",".")):0;}
 function fmt(x){return String(Math.round(x*10)/10).replace(".",",");}
 function defOf(X){var m=t.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:)\\s*(?:là|:)?\\s*([^.;]+)","i"));
  if(!m)return"";var d=dhSach95TinhNang(m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:).*$/i,""));
  return d.length>140?"":d;}
 var defA=defOf("A"),defB=defOf("B");
 var danh=num(/(?:để dành|dành được|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có|khoản dành)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var iA=s.search(/đường\s*a|a\s+là|a\s*:/),iB=s.search(/đường\s*b|b\s+là|b\s*:/);
 function phi(seg){if(!seg)return 0;var m=seg.match(/([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);if(m)return parseFloat(m[1].replace(",","."));
  m=seg.match(/([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*năm|một năm|mỗi năm)/);return m?parseFloat(m[1].replace(",","."))/12:0;}
 var phiA=phi(s.slice(iA,iB>iA?iB:undefined)),phiB=phi(s.slice(iB,iA>iB?iA:undefined));
 if(!danh||!phiA)return null;
 var luong=num(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var chi=num(/chi cố định[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);var tenChi="chi cố định";
 if(!chi){chi=num(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà)[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);tenChi="tiền thuê nhà";}
 var ben=((t.match(/(cô hiệu trưởng|thầy hiệu trưởng|hiệu trưởng|trường song ngữ|trường mới|trường tư|gia sư)/i)||["","trường mới"])[1]).toLowerCase();
 var han=dhHanChu1530(t)||""; /*tuViNhacHan1530: mot bo trich han chu/so co guard, khong fallback ngay cuoi*/
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var tenM=t.match(/(?:Con là|con là|Tên con là|con tên là|Con tên)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*[,，]/);
 var ten=tenM?dhSach95TinhNang(tenM[1]):"";
 var be=extra.tenBe||"bé";
 var giay=dhGiay95TinhNang(t);
 var giayTxt=giay.length?giay.join(" và "):"bảng phí ghi rõ điều đã hứa";
 var thangDu=danh/phiA,muc=danh/24;
 var chenh=phiB?phiA-phiB:0;
 var duA=luong&&chi?luong-chi-phiA:0,duB=luong&&chi&&phiB?luong-chi-phiB:0;
 var chot=(thangDu>=24&&(!luong||!chi||duA>=0))?"A":"B";
 var ngayNhac=dhNgayNhac1530(han); /*tuViNhacHan1530*/
 var viec="việc học của "+be;
 var p1="Thầy chốt: con chọn đường "+chot+" trước"+((chot==="A"?defA:defB)?" ("+(chot==="A"?defA:defB)+")":"")+" cho "+be+". "
  +(ten?ten+" kể rõ":"Con kể rõ")+" việc học của "+be+" cùng "+ben+(han?", hạn con phải trả lời là ngày "+han:"")+". Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(phiA)+" triệu mỗi tháng"
  +(phiB?", đường B tốn "+fmt(phiB)+" triệu mỗi tháng, chênh "+fmt(chenh)+" triệu mỗi tháng, tức "+fmt(chenh*12)+" triệu một năm":"")
  +", tiền dành của con đủ khoảng "+fmt(thangDu)+" tháng đường A"
  +(luong&&chi?". Lương "+fmt(luong)+" triệu mỗi tháng trừ "+tenChi+" "+fmt(chi)+" triệu thì đi đường A còn dư "+fmt(duA)+" triệu mỗi tháng"+(phiB?", đi đường B còn dư "+fmt(duB)+" triệu mỗi tháng":"")+" trước các khoản khác con chưa kể":"")
  +"; mức phí mỗi tháng giữ được hai năm đường A từ khoản dành là không quá "+fmt(muc)+" triệu. "
  +(chot==="A"?"Tiền dành của con đủ hai năm đường A, "+be+" không bị đổi trường giữa chừng vì phí, nên đường A đi được; con chỉ nộp hồ sơ sau khi đối chiếu đủ phần ghi điều đã hứa ở dưới.":"Tiền dành của con chưa đủ hai năm đường A, "+be+" dễ phải đổi trường giữa chừng vì phí, điều ấy nặng hơn trường mới tốt hơn một chút, nên thầy giữ con ở đường B.")
  +" Người quyết là con, thầy chốt theo đúng số con kể.";
 return {story:t,chot:chot,ten:be,tenPhuHuynh:ten,ben:ben,han:han,moc:moc,viec:viec,giay:giay,giayTxt:giayTxt,
  danh:danh,gop:phiA,phiA:phiA,phiB:phiB,luong:luong,chi:chi,tenChi:tenChi,hua:0,huaNhan:"trả",
  conLai:danh-phiA*12,tyLe:phiA*12/danh*100,thangDu:thangDu,hoanVon:0,muc:muc,quaNua:phiA>muc,
  defA:defA,defB:defB,ngayNhac:ngayNhac,chenh:chenh,duA:duA,duB:duB,p1:p1,fmt:fmt,
  gopTxt:fmt(phiA),mucTxt:fmt(muc),conLaiTxt:fmt(danh-phiA*12),duPhongMoiTxt:fmt(danh-muc*12),huaMoiTxt:""};
}
function dhHieuConPara95(c,extra){
 extra=extra||{};var be=c.ten,ben=c.ben,fmt=c.fmt;
 var y=extra.y||0,tuoi=y?vnYear1400()-y:0;
 var khi=y?({"Kim":"rõ ràng, thích quy củ, hợp việc tỉ mỉ","Thủy":"nhạy cảm, giàu tưởng tượng, học qua nghe và kể chuyện","Hỏa":"nhanh nhẹn, nhiệt tình, cần vận động để xả năng lượng","Thổ":"chậm chắc, bền bỉ, học tốt khi có nếp đều","Mộc":"ham khám phá, thương người, học qua trải nghiệm thật"}[menhNam(y)]||""):"";
 var cach=y?({"Kim":"nói rõ một việc một lúc, quy ước trước rồi giữ đúng quy ước ấy","Thủy":"kể chuyện và hỏi gợi mở, cho bé nói hết câu rồi mới góp ý","Hỏa":"cho bé vận động ngắn trước khi ngồi vào việc, khen ngay việc bé vừa làm được","Thổ":"giữ nếp đều mỗi ngày một ít, cùng một giờ, cùng một cách bắt đầu","Mộc":"cho bé thử việc thật nhỏ trong nhà hoặc ngoài trời, học qua làm rồi mới giải thích"}[menhNam(y)]||""):"";
 var hoc=!tuoi?"bé học qua chơi, nghe kể chuyện và giữ nếp đều mỗi ngày một ít":tuoi<6?"tuổi này bé học qua chơi, nghe kể chuyện và bắt chước người lớn, con đừng ép bé ngồi học chữ sớm":tuoi&&tuoi<12?"tuổi này bé cần nếp học đều mỗi ngày một ít, được khen đúng việc cụ thể và có bạn chơi thật":"tuổi này bé cần được tôn trọng ý kiến, tự sắp xếp giờ học và có một việc bé thật sự thích để theo đuổi";
 var para="Dấu hiệu của "+be+" thầy soi riêng cho con: "+be+(y?" năm nay "+tuoi+" tuổi, ":"")+"khí chất nổi bật là "+(khi||"điều con nhìn thấy mỗi ngày ở bé")+". Cách đồng hành hợp với bé là "+(cach||"giữ nếp đều và nói rõ một việc một lúc")+"; về học hành, "+hoc+". Thầy nối dấu ấy vào việc học của "+be+" cùng "+ben+": môi trường mới có hợp nhịp của bé hay không phải kiểm bằng một buổi học thử thật "+c.moc+", nhìn bé có vui, ăn ngủ có đều, có tự kể lại điều bé học được hay không, chứ không quyết bằng lời giới thiệu."
  +" Phần tương hợp ấy nghiêng phía thử môi trường mới, nhưng chốt của thầy vẫn theo số tiền con kể: phí đường A "+fmt(c.phiA)+" triệu mỗi tháng so với khoản dành "+fmt(c.danh)+" triệu, đủ khoảng "+fmt(c.thangDu)+" tháng, mức phí giữ được hai năm là không quá "+fmt(c.muc)+" triệu mỗi tháng; thầy không lấy phần tương hợp đổi chốt tiền; chốt vẫn theo số tiền con kể, tức "+(c.chot==="A"?"đi đường A khi điều kiện ở dưới đủ":"giữ đường B và chưa nộp hồ sơ")+"."
  +" Bảy dòng ghi chép sau buổi học thử là dấu thật để đối chiếu: mỗi ngày con ghi một dòng "+be+" tự làm được việc gì, mấy lần, ngủ có ngon không; đủ bảy dòng thì con có dấu đếm được, không đoán thay bé, và dấu ấy đặt cạnh hạn ngày "+(c.han||"con phải trả lời")+" cùng phần ghi của "+ben+" mới thành căn cứ đổi chốt.";
 return {para:para,nhipNghieng:true};
}
function dhTheTinhNang95(kind,story,extra){
 extra=extra||{};
 var c=kind==="hieucon"?dhParseHieuCon95(story,extra):dhParse95TinhNang(story);
 if(!c)return null;
 var fmt=c.fmt,ben=c.ben,han=c.han,moc=c.moc,giayTxt=c.giayTxt,chot=c.chot;
 var m=kind==="hieucon"?dhHieuConPara95(c,extra):dhTinhNangPara95(kind,c,extra);
 if(!m||!m.para)return null;
 if(c.huaMotLanDu)m.para+=" Khoản hứa "+c.huaNhan+" "+fmt(c.hua)+" triệu một lần không phải tiền mỗi tháng; nhận đủ một lần ấy là hoàn đủ vốn góp, không cộng dồn theo tháng."/*hoanVon1442*/;
 var tenMo=c.ten?c.ten+", ":"";
 var moKind={hom:"thầy xem nhịp hôm nay cho việc ",van:"thầy xem nhịp năm 2027 cho việc ",doi:"thầy đối chiếu những năm đã sống rồi soi việc trước mắt là ",checkin:"thầy nghe cảm xúc hôm nay rồi soi việc ",nhatky:"thầy đọc dòng nhật ký hôm nay rồi soi việc ",hieucon:"thầy xem việc học của "}[kind]||"thầy soi việc ";
 var opening=tenMo+moKind+(kind==="hieucon"?c.ten+" cùng "+ben:c.viec+" cùng "+ben)+".";
 var summary="Thầy tóm tắt cho con: Thầy chốt đường "+chot+" trước; phần dấu hiệu riêng của "+({hom:"hôm nay",van:"năm 2027",doi:"những năm đã sống",checkin:"cảm xúc hôm nay",nhatky:"dòng nhật ký hôm nay",hieucon:"bé"}[kind]||"việc này")+" thầy soi ở mục dưới đây, phần quyết định nằm ở "+(kind==="hieucon"?"phí đường A "+fmt(c.phiA)+" triệu mỗi tháng so với khoản dành "+fmt(c.danh)+" triệu":"khoản "+fmt(c.gop)+" triệu so với khoản dành "+fmt(c.danh)+" triệu")+" con đã kể"+(c.ten?", "+c.ten:"")+".";
 var p2,doi,dau,viecTxt;
 if(kind==="hieucon"){
  p2=c.phiA>c.muc
   ?"Hai đường cho con nhìn rõ: đường A chỉ thắng khi phí mỗi tháng giảm còn không quá "+fmt(c.muc)+" triệu, khoản dành đủ hai năm đường A và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi phí còn quá "+fmt(c.muc)+" triệu mỗi tháng, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi phí đã giảm về không quá "+fmt(c.muc)+" triệu mỗi tháng, điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết."
   :"Hai đường cho con nhìn rõ: đường A chỉ thắng khi phí giữ đúng "+fmt(c.phiA)+" triệu mỗi tháng, không quá mức "+fmt(c.muc)+" triệu thầy vừa tính, khoản dành đủ hai năm đường A và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi phí bị đòi tăng quá "+fmt(c.muc)+" triệu mỗi tháng, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết.";
  doi=chot==="B"
   ?"Điều kiện duy nhất làm thầy đổi chốt: "+(c.phiA>c.muc?"phí mỗi tháng giảm còn không quá "+fmt(c.muc)+" triệu và ":"")+ben+" đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục phí mỗi tháng "+(c.phiA>c.muc?"không quá "+fmt(c.muc):fmt(c.phiA))+" triệu cố định ít nhất mười hai tháng, điều kiện hoàn phí nếu bé nghỉ và đường rút lui khi bé không hợp "+moc+", và "+c.ten+" học thử vẫn vui, ngủ ngon; thiếu một điều ấy, con giữ nguyên đường B, không đổi vì lời hứa miệng."
   :"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa được đưa đủ, hoặc phần ghi điều đã hứa chưa rõ ba mục phí mỗi tháng "+fmt(c.phiA)+" triệu cố định ít nhất mười hai tháng, điều kiện hoàn phí nếu bé nghỉ và đường rút lui khi bé không hợp "+moc+", hoặc phí bị đòi tăng quá "+fmt(c.muc)+" triệu mỗi tháng, hoặc "+c.ten+" học thử mà sợ đi học, mất ngủ; gặp một điều ấy, con dừng đường A và giữ đường B.";
  dau=chot==="B"
   ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa còn thiếu một trong ba mục phí cố định, hoàn phí, đường rút lui"+(c.phiA>c.muc?", hoặc phí vẫn quá "+fmt(c.muc)+" triệu mỗi tháng":"")+", hoặc "+c.ten+" học thử chưa vui, chưa ngủ ngon, thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+" mà "+ben+" đã đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục theo số mới ở điều kiện trên"+(c.phiA>c.muc?", phí đã giảm còn không quá "+fmt(c.muc)+" triệu mỗi tháng":"")+" và "+c.ten+" học thử vẫn vui, ngủ ngon; khi ấy con kể thầy nghe để cân lại đường A, đừng tự đổi một mình."
   :"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" đã đủ, phần ghi điều đã hứa đủ ba mục phí cố định, hoàn phí và đường rút lui, phí không quá "+fmt(c.muc)+" triệu mỗi tháng và "+c.ten+" học thử vẫn vui, ngủ ngon. Dấu hiệu luận sai: "+moc+" mà "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa thiếu một trong ba mục phí cố định, hoàn phí, đường rút lui, hoặc phí bị đòi tăng quá "+fmt(c.muc)+" triệu mỗi tháng, hoặc "+c.ten+" sợ đi học, mất ngủ khi nhắc tới nơi mới; khi ấy con dừng lại và kể thầy nghe, đừng nộp hồ sơ vội.";
  viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", và phần ghi ba mục phí cố định, hoàn phí, đường rút lui nằm ở đâu thì chỉ rõ giúp con”; hai, "+(c.ngayNhac?"tới ngày "+c.ngayNhac+" (một tuần trước hạn) con nhắc lại một lần, cho "+c.ten+" học thử một buổi và đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó":"con cho "+c.ten+" học thử một buổi và đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó")+"; ba, đúng hạn ấy con trả lời một đường cho rõ ràng — "
   +(chot==="A"?"đủ điều kiện ở trên thì đi đường A, thiếu một món hay một mục thì giữ đường B":"chưa đủ điều kiện duy nhất ở trên thì giữ đường B và chưa nộp hồ sơ")+", đừng để qua hạn mới quyết.";
 }else{
  p2=c.gop>c.muc
   ?"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giảm còn không quá "+fmt(c.muc)+" triệu, dự phòng tính lại theo khoản mới còn "+fmt(c.danh-c.muc)+" triệu và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản tiền còn quá "+fmt(c.muc)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi khoản đã giảm về không quá "+fmt(c.muc)+" triệu, điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết."
   :"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giữ đúng "+fmt(c.gop)+" triệu, không quá mức "+fmt(c.muc)+" triệu thầy vừa tính, dự phòng còn lại "+fmt(c.conLai)+" triệu nguyên vẹn và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản bị đòi tăng quá "+fmt(c.muc)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(c.defB?" ("+c.defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(c.danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết.";
  doi=chot==="B"
   ?"Điều kiện duy nhất làm thầy đổi chốt: "+(c.gop>c.muc?"khoản tiền giảm còn không quá "+fmt(c.muc)+" triệu và ":"")+ben+" đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(c.gop>c.muc?c.baMucMoi:c.baMuc)+" "+moc+"; thiếu một điều ấy, con giữ nguyên đường B, không đổi vì lời hứa miệng."
   :"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa được đưa đủ, hoặc phần ghi điều đã hứa chưa rõ ba mục "+c.baMuc+" "+moc+", hoặc khoản tiền bị đòi tăng quá "+fmt(c.muc)+" triệu; gặp một điều ấy, con dừng đường A và giữ tiền.";
  dau=chot==="B"
   ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa còn thiếu một trong ba mục số tiền, thời hạn "+c.huaNhan+", đường rút lui"+(c.gop>c.muc?", hoặc khoản tiền vẫn quá "+fmt(c.muc)+" triệu":"")+", thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+" mà "+ben+" đã đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục theo số mới ở điều kiện trên"+(c.gop>c.muc?", khoản tiền đã giảm còn không quá "+fmt(c.muc)+" triệu":"")+" và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự đổi một mình."
   :"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" đã đủ, phần ghi điều đã hứa đủ ba mục số tiền, thời hạn "+c.huaNhan+" và đường rút lui, khoản tiền không quá "+fmt(c.muc)+" triệu và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa thiếu một trong ba mục số tiền, thời hạn "+c.huaNhan+", đường rút lui, hoặc số tiền bị đòi tăng quá "+fmt(c.muc)+" triệu, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
  viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", và phần ghi ba mục "+(chot==="B"&&c.gop>c.muc?"theo số mới thầy vừa tính":c.baMuc)+" nằm ở đâu thì chỉ rõ giúp con”; hai, "+(c.ngayNhac?"tới ngày "+c.ngayNhac+" (một tuần trước hạn) con nhắc lại một lần và đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó":"khi nhận giấy con đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó")+"; ba, đúng hạn ấy con trả lời một đường cho rõ ràng — "
   +(chot==="A"?"đủ điều kiện ở trên thì đi đường A, thiếu một món hay một mục thì giữ tiền đường B":"chưa đủ điều kiện duy nhất ở trên thì giữ đường B và chưa chuyển tiền")+", đừng để qua hạn mới quyết.";
 }
 var closing="Thầy luận tối đa theo điều con kể, không chắc trọn mười phần, tức không chắc 100%; hai dấu hiệu trên là phần con tự kiểm được bằng giấy thật. Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.";
 var question="Thầy hỏi con: Trước "+(han||"hạn con nêu")+", "+ben+" đã đưa đủ "+giayTxt+" chưa, và phần ghi điều đã hứa ghi đường rút lui thế nào?";
 var sugs=[
  "Nếu "+ben+" chưa đưa đủ giấy trước "+(han||"hạn con nêu")+" thì con trả lời thế nào cho êm mà vẫn giữ được tiền?",
  kind==="hieucon"?(chot==="A"?"Phí "+fmt(c.phiA)+" triệu mỗi tháng, con nên đóng theo tháng hay theo kỳ sau khi đối chiếu đủ điều kiện thầy vừa chốt?":"Phí "+fmt(c.phiA)+" triệu mỗi tháng, con trả lời giữ đường B thế nào cho êm với "+ben+" mà vẫn còn đường quay lại khi phí về mức an toàn?")
   :(chot==="A"?"Khoản "+fmt(c.gop)+" triệu, con nên chuyển một lần hay chia đợt sau khi đối chiếu đủ điều kiện thầy vừa chốt?":"Khoản "+fmt(c.gop)+" triệu, con trả lời giữ tiền thế nào cho êm với "+ben+" mà vẫn còn đường quay lại khi khoản tiền về mức an toàn?"),
  chot==="A"?"Đường rút lui ghi thế nào thì con mới yên tâm đi đường A trong việc "+c.viec+"?"
            :(c.gop>c.muc?"Đường rút lui ghi thế nào, và khoản tiền giảm tới đâu, thì thầy mới cân lại đường A cho việc "+c.viec+"?":"Đường rút lui ghi thế nào thì thầy mới cân lại đường A cho việc "+c.viec+"?")];
 var paras=[c.p1,m.para,p2,doi,dau,viecTxt];
 var ctx={kind:kind,story:c.story,chot:chot,ten:c.ten,ben:ben,han:han,giay:c.giay,ngayNhac:c.ngayNhac,
  gop:c.gop,muc:c.muc,danh:c.danh,conLai:c.conLai,viec:c.viec,gopTxt:c.gopTxt,mucTxt:c.mucTxt,
  conLaiTxt:c.conLaiTxt,duPhongMoiTxt:c.duPhongMoiTxt,huaMoiTxt:c.huaMoiTxt,huaKyTxt:c.huaKyTxt,modelPara:m.para,nhipNghieng:!!m.nhipNghieng,ngayHomNay:(function(){var _n=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));return _n.getDate()+"/"+(_n.getMonth()+1)+"/"+_n.getFullYear();})()};
 var full=[opening,summary].concat(paras).concat([closing,question]).join("\n\n");
 var viol=dhAssertTinhNang95(full,ctx);
 if(/trong bảy ngày tới|bảy ngày tới/.test(full))viol.push("moc-bay-ngay-bia");
 if(kind==="hom"&&m.para.indexOf("âm lịch")<0)viol.push("hom-thieu-am-lich");
 if(kind==="van"&&m.para.indexOf("2027")<0)viol.push("van-thieu-2027");
 if(kind==="doi"&&extra.nam&&extra.nam.some(function(x){return m.para.indexOf("năm "+x.n)<0;}))viol.push("doi-thieu-nam-moc");
 if((kind==="checkin"||kind==="nhatky")&&m.para.indexOf("trên máy này")<0&&m.para.indexOf("không gửi đi đâu")<0)viol.push("checkin-thieu-rieng-tu");
 if(kind==="hieucon"&&m.para.indexOf(c.ten)<0)viol.push("hieucon-thieu-ten-be");
 if(viol.length)return null;
 return {chot:chot,paras:paras,ben:ben,han:han,opening:opening,summary:summary,closing:closing,
  question:question,sugs:sugs,violations:viol,ctx:ctx,kind:kind};
}
function dhCardTinhNang95Html(r){
 if(!r)return "";
 try{window.__dhSugs95=r.sugs;}catch(e){}
 var all=[r.opening,r.summary].concat(r.paras).concat([r.closing,r.question]); /*napTuVi0748: cau goi y la nut that, gia dung luot*/
 return '<section data-dh95="1" style="margin:16px 0;padding:16px 18px;background:#FFFBF3;border:2px solid #A33E22;border-radius:14px" aria-label="Thầy chốt cho con">'
  +all.map(function(x){return "<p>"+esc(x)+"</p>";}).join("")
  +'<p>Con muốn hỏi thầy thêm không? Con chạm một câu gợi ý để sang trang Hỏi thầy nhé. Nếu con đang chọn không lưu chuyện riêng, ô hỏi sẽ để trống cho con tự ghi. Lượt đầu miễn phí, hỏi thêm 10 điểm.</p>'
  +(r.sugs||[]).map(function(q){return '<a href="hoi-thay" data-dh-sug0759="'+esc(q)+'" onclick="return dhSug0759(this)" style="display:flex;align-items:center;min-height:52px;margin:8px 0;padding:10px 14px;border:1.5px solid #A33E22;border-radius:12px;background:#fff;color:#173831!important;font-weight:700;text-decoration:none">'+esc(q)+'</a>';}).join("")+"</section>";
}

function keHtml2158(text,mode){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return keHtmlLang1443(text,mode);var t=String(text||"").trim();if(!t)return "";var _yte7=dhYTeCanhBaoAB(t,"vi")||dhNgayChan2129(t,"vi");if(_yte7)return "<p>"+_yte7.replace(/\n\n/g,"</p><p>")+"</p>";/*yteFailClosed2128v8*/if(/phẫu thuật|chữa bệnh|khám bệnh|đi khám|khám sức khỏe|điều trị|thủ thuật|nội soi|hóa trị|xạ trị|sinh con|đi đẻ|(^|\s)mổ(\s|$|\?)/i.test(t))return "<p><b>Thầy không chọn ngày hay lúc khám, điều trị, phẫu thuật thay cơ sở y tế con nhé.</b> Ngày giờ việc này con theo lịch của cơ sở y tế và lời dặn của bác sĩ đang theo con, đừng chờ ngày đẹp mà lỡ lịch điều trị.</p><p>Việc con làm tiếp: hỏi cơ sở y tế tiêu chí xếp lịch của họ, xác nhận lịch bằng tin nhắn hoặc giấy hẹn, sắp xếp người đi cùng và chuẩn bị giấy tờ, thuốc đang dùng theo lời dặn của bác sĩ.</p><p>Dấu hiệu luận đúng: cơ sở y tế xác nhận lịch rõ ràng và con chuẩn bị đủ người đi cùng, giấy tờ theo hẹn. Dấu hiệu luận sai: lịch bị đổi mà không ai báo con, hoặc triệu chứng nặng lên trong lúc chờ; thấy dấu này con liên hệ ngay cơ sở y tế, không chờ tới ngày đã hẹn. Nếu con đau nhiều, khó thở, chảy máu hoặc thấy người nguy cấp, con đi cấp cứu ngay.</p><p>Thầy hỏi con: cơ sở y tế đã nói rõ tiêu chí xếp lịch và điều con phải chuẩn bị trước ngày hẹn chưa?</p>";/*doiC2112: y te khong chot duong A/B, khong thu bay ngay*/
 var _kind95={hom:"hom",van:"van",doi:"doi",checkin:"checkin",nhatky:"nhatky"}[mode]; /*tinhNangTren95_0742*/
 if(_kind95){var _r95=dhTheTinhNang95(_kind95,t,{});if(_r95)return dhCardTinhNang95Html(_r95);}
 var s=t.toLowerCase();
 function grab(re){var m=s.match(re);if(!m)return null;var v=parseFloat(m[1].replace(",","."));return m[2]==="tỷ"?v*1000:v;}
 var danh=grab(/(?:dành được|để dành được|để dành|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);/*doiC2112*/
 var _segA0558=s.split(/đường\s*a|lựa chọn a|(?:^|[\s.,;])a\s+là\s+/)[1]||""; /*khachThuLuan2113*/
 var gop=(function(){var m=_segA0558.match(/(?:góp|bỏ|đầu tư|cọc|đặt cọc|ký cọc|mua|chi(?!\s*cố định))[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);if(m)return parseFloat(m[1].replace(",","."))*(m[2]==="tỷ"?1000:1);return grab(/(?:góp|bỏ|đầu tư|cọc|đặt cọc|ký cọc|chi(?!\s*cố định))[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);/*doiC2112: coc la khoan duong A*/})();/*khachThuLuan0558: khoan gop lay trong doan duong A truoc, "chi co dinh" khong phai gop*/
 var _thueNha0558=grab(/(?:thuê nhà|tiền thuê|thuê tiếp|thuê|trả góp)[^.]{0,28}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)/);/*khachThuLuan1438 doiC2112*/
 var _chiCo0558=grab(/chi cố định[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)/);/*khachThuLuan1438*/
 var thue=_thueNha0558||_chiCo0558;var _tenThue0558=_thueNha0558?"tiền thuê nhà":"chi cố định";/*khachThuLuan0558*/var _vayTra2112=grab(/(?:vay[^.]{0,28}?trả|trả ngân hàng|vay trả)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)/);var _nhaVay2112=!!(_vayTra2112&&/căn hộ|nhà ở|cửa chính|mua nhà/.test(s));if(_nhaVay2112){thue=_vayTra2112;_tenThue0558="khoản vay trả hàng tháng";}/*doiC2112: nha o tinh khoan vay tra, khong lay tien thue tiep duong B*/
 var han=dhHanChu1530(s); /*tuViNhacHan1530*/
 var luong0518=grab(/(?:lương|thu nhập)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)?/);var _hp0518=dhHuaTra1314(s);var chia0518=(_hp0518&&dhHuaHopLe1314(_hp0518,gop))?_hp0518.amount:null;var chiaKy0518=_hp0518&&_hp0518.label?_hp0518.label:"mỗi tháng";var chiaThang0518=_hp0518?_hp0518.monthlyEq:0;var chiaMotLan0518=!!(_hp0518&&_hp0518.period==="once"&&chia0518);var _hpThieu0518=!!(_hp0518&&!dhHuaHopLe1314(_hp0518,gop));var tenChia2120=_hp0518&&_hp0518.verb==="trả"?"khoản hứa trả":"khoản chia";/*tuViHoanVon1314*/var giay2120=[];var _giay0718=[];["giấy chứng nhận","bảng báo giá","bảng dự toán","bản kê","bảng kê","hợp đồng","giấy phép","sổ chi","sổ sách","biên bản"].forEach(function(k){var m=s.match(new RegExp(k+"[^.,;]{0,40}"));if(m){var g=m[0].split(" và ")[0].trim().replace(/\s+(rồi|trước|để|kèm|chưa|mà)\b.*$/,"").replace(/[,.;]+$/,"");if(g&&!_giay0718.some(function(x){return x[1].indexOf(g)>=0||g.indexOf(x[1])>=0;}))_giay0718.push([m.index,g]);}});_giay0718.sort(function(x,y){return x[0]-y[0];});giay2120=_giay0718.map(function(x){return x[1];});/*khachThuLuan0718homVan: giay chung nhan/bang bao gia khong rot, thu tu nhu con ke*/var chiaTuM0518=s.match(/từ\s+(?:tháng\s+)?(\d{1,2}\/\d{4})/);/*khachThuLuan1438*/var chiaTu0518=chiaTuM0518?chiaTuM0518[1]:null;var _benList2149="(trưởng phòng|giám đốc|quản lý|chủ tiệm|chủ nhà|khách hàng|cô hiệu trưởng|cô giáo|thầy giáo|chị lan môi giới|môi giới|chồng|vợ|mẹ|bố|cha|chị chồng|anh chồng|em chồng|chị dâu|em dâu|anh rể|em rể|chị gái|anh trai|em gái|em trai|chị họ|anh họ|em họ|bạn học cũ|bạn học|bạn cũ|bạn thân|bạn|đối tác|hàng xóm|đồng nghiệp|sếp|cậu|mợ|dì|chú|bác|người quen)";var _benAll2149=[...s.matchAll(new RegExp(_benList2149,"g"))];var _benPick2149=_benAll2149.filter(function(m){return /^\s*(rủ|hẹn|đề nghị|mời|yêu cầu|nhờ)/.test(s.slice(m.index+m[0].length,m.index+m[0].length+24));})[0]||_benAll2149[0];var benKia0518=_benPick2149?_benPick2149[1]:"phía bên kia";if(benKia0518==="chị lan môi giới")benKia0518="chị Lan môi giới";/*doiE2149: dung nguoi ru/hen, em dau/truong phong*//*doiC2112: ten rieng viet hoa*//*khachThuLuan0518*/
 var ab=(/(đường\s*a|a\s*:|a\s+là|lựa chọn a)/.test(s)||/(^|[\s.,;])a\s+(góp|đi|làm|mua|nhận|chọn|ở lại|ký|học)/.test(s))&&(/(đường\s*b|b\s*:|b\s+là|lựa chọn b)/.test(s)||/(^|[\s.,;])b\s+(giữ|ở lại|đi|làm|mua|chọn|chờ|không)/.test(s));/*khachThuLuan2302*/
 if(ab&&!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|số tiền|lương|chi cố định/i.test(dhBoPhuDinhTien0457(s))){var _seg2112=function(L){var m=t.match(new RegExp("đường "+L+"(?: là|:)?([^.;]*)","i"));return m?m[1].replace(/,\s*đường [AB][\s\S]*$/i,"").trim().replace(/\s+/g," ").slice(0,90):"";};var _a2112=_seg2112("A"),_b2112=_seg2112("B");var _han2112=han?("trước hạn "+han):"trong bảy ngày tới";var _ben2145=benKia0518&&benKia0518!=="phía bên kia"?benKia0518:((s.match(/(bạn lớp trưởng|lớp trưởng|bố|cha|mẹ|bà|ông|bạn thân|anh trai|chị gái|em trai|em gái|đồng nghiệp|sếp)/)||[])[1]||"người đang chờ con trả lời");var _cham2112=/(mẹ|cha|bố|bà|ông)/.test(s)&&/(ở[^.,;]{0,14}một mình|sống một mình|một mình ở|chăm|gần mẹ|gần cha|gần bố)/.test(s);/*doiD2145*/var _gan2145=function(x){return /(về quê|về thăm|thăm|gần|chăm|ở với|về với|ở cạnh)/.test(String(x||"").toLowerCase());};var _chot2112=_cham2112?(_gan2145(_a2112)&&!_gan2145(_b2112)?"A":(_gan2145(_b2112)&&!_gan2145(_a2112)?"B":"A")):"B";var _ten2112=_chot2112==="A"?_a2112:_b2112;var _khac2112=_chot2112==="A"?_b2112:_a2112;return (mode==="checkin"||mode==="nhatky"?"<p>Thầy luận ngay trên máy này từ dòng con vừa viết, dòng ấy không gửi đi đâu cả.</p>":"")+"<p><b>Thầy chốt: con chọn đường "+_chot2112/*khachThuLuan2122*/+" trước"+(_ten2112?(" — "+_ten2112):"")+".</b> Đường còn lại"+(_khac2112?(" — "+_khac2112):"")+" con để dự phòng, chưa bỏ hẳn. Thầy chốt vậy vì "+(_cham2112?_ben2145+" đang ở một mình như con kể, cần con ở gần thật; chờ lâu thì người thiệt là "+_ben2145:"đường giữ nhịp hiện tại còn quay lại được, còn đường kia đổi một lần là khó quay lại")+". Thầy chỉ đổi chốt khi "+_han2112+", "+_ben2145+" nói rõ ý khác hẳn điều con vừa kể, kiểm chứng được bằng việc thật, không phải lời hứa miệng.</p><p>Dấu hiệu luận đúng: "+_han2112+", "+_ben2145+" đã trả lời rõ một lần là đồng ý với đường "+_chot2112+" con chọn và lịch con kể không đổi, thì giữ đường "+_chot2112+" là đúng. Dấu hiệu luận sai: "+_han2112+", "+_ben2145+" báo lịch hoặc điều kiện đã đổi khác hẳn điều con kể, hoặc chưa trả lời rõ lần nào; khi ấy con chuyển sang đường dự phòng và báo lại "+_ben2145+" ngay trong ngày.</p><p>Việc con làm "+_han2112+": con nhắn hoặc gọi "+_ben2145+" một lần, nói rõ con chọn đường "+_chot2112+" và hỏi "+_ben2145+" xác nhận lại lịch như con đã kể; chưa có câu trả lời rõ thì con nhắn lại một lần nữa trước hạn, không để qua hạn mới trả lời.</p><p>Thầy hỏi con: "+_han2112+", "+_ben2145+" đã trả lời rõ chưa, và điều gì con đang tự đoán thay "+_ben2145+" mà chưa hỏi thẳng?</p>";}/*doiC2112: khong tien thi khong chen tai chinh, chot theo viec that + han + nguoi*/
 if(!ab){if(mode==="checkin"||mode==="nhatky")return viecCuThe2122(t,han,benKia0518);/*khachThuLuan2122: viec cu the chot huong moc dau, khong loi chung*/if(/học lớp|tự học|lớp ngắn hạn|khóa học/.test(s)&&!/tiếng anh|ngoại ngữ|phát âm|english|học tiếng/.test(s))return "<p>Về việc học con vừa kể: thầy khuyên con tự học thử mười bốn ngày trước, dù con học môn gì, mỗi ngày bốn mươi lăm phút đúng một phần nhỏ rồi làm bài hoặc thực hành ngay, ghi lại chỗ còn vướng. Lớp ngắn hạn chỉ đáng khi con cần người kèm sửa lỗi trực tiếp, cần chứng chỉ, hoặc không tự giữ được nhịp. Dấu hiệu đúng hướng: mười bốn ngày con giữ được ít nhất mười buổi và tự làm được bài lúc đầu chưa làm được. Dấu hiệu cần đổi cách: con bỏ dở quá nửa số buổi, khi ấy con vào lớp để có người kèm nhịp. Thầy hỏi con: con định học môn gì, và học để đạt điều gì?</p>";/*tuVi2Ca2155*/
if(/học lớp|tự học|học tiếng|lớp ngắn hạn|khóa học/.test(s))return "<p>Về việc học con vừa kể: thầy khuyên con tự học thử mười bốn ngày trước, mỗi ngày bốn mươi lăm phút đều đặn và ghi lại câu con nói được. Lớp ngắn hạn chỉ đáng khi con cần người sửa phát âm trực tiếp hoặc không tự giữ được nhịp. Dấu hiệu đúng hướng: mười bốn ngày con giữ được ít nhất mười buổi. Dấu hiệu cần đổi cách: con bỏ dở quá nửa số buổi, khi ấy con vào lớp để có người kèm nhịp. Thầy hỏi con: mỗi ngày con dành được bao nhiêu phút cố định cho việc học?</p>";/*tuViLacDe2144*/
if(/tìm việc|xin việc|phỏng vấn|đổi việc/.test(s))return "<p>Về việc tìm việc con vừa kể: con chủ động nộp hồ sơ ngay trong tuần này, chọn đúng loại việc hợp sức mình và sửa hồ sơ cho khớp việc ấy. Dấu hiệu đúng hướng: trong hai tuần con nhận được lời mời phỏng vấn hoặc phản hồi rõ ràng. Dấu hiệu cần đổi cách: hai tuần nộp đều mà không nơi nào phản hồi, khi ấy con đổi cách viết hồ sơ và mở rộng loại việc. Thầy hỏi con: con đang tìm việc gì?</p>";/*tuViLacDe2144*/
if(/hòa giải|hoà giải|làm hòa|làm hoà|làm lành|giận mẹ|mẹ giận|bất hòa|mâu thuẫn với mẹ/.test(s)) /*tuVi2Ca2155*/return "<p>Về việc hòa giải con vừa kể: con mở lời trước bằng một việc cụ thể, không tranh đúng sai. Con chọn lúc nhà yên, nói ngắn điều con tiếc và điều con muốn sửa, rồi nghe mẹ nói hết câu. Dấu hiệu đúng hướng: trong bảy ngày mẹ chịu nói chuyện lại bình thường. Dấu hiệu cần đổi cách: không khí vẫn căng thêm, khi ấy con lùi một nhịp và nhờ người thân cả hai cùng quý đứng giữa. Thầy hỏi con: điều gì làm con khó mở lời nhất?</p>";/*tuViLacDe2144*/
if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|số tiền|lương|chi cố định/i.test(dhBoPhuDinhTien0457(s)))return "<p>Về việc con vừa kể: con làm một việc nhỏ kiểm chứng được trong hôm nay, ghi lại kết quả, rồi thầy trò mình nhìn lại bằng việc thật, không quyết vội khi lòng đang rối.</p>";/*chiTayNhanTuong2105*/return "<p>Về việc con vừa kể: "+(mode==="hom"?"hôm nay con chưa ký và chưa chuyển tiền cho việc lớn, con chỉ làm một việc kiểm chứng được: viết ra số tiền, hạn phải trả lời và giấy tờ cần có, rồi đối chiếu lại vào cuối ngày.":"năm này con chưa cam kết khoản lớn khi chưa có giấy tờ và số tiền dự phòng rõ ràng; con viết ra số tiền, hạn phải trả lời và điều kiện dừng, rồi mới quyết.")+"</p>";}/*khachThuLuan2302*/
 var _vay2147=_nhaVay2112?0:(grab(/(?:vay ngân hàng|nợ ngân hàng|trả nợ ngân hàng|đang vay|vay)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)(?:\s*\/\s*tháng|\s+một tháng|\s+mỗi tháng)/)||0);/*khachThuLuan2147: khoan vay thang khong bo sot*/var tinh="",chot="B",lyDo="thầy giữ nhịp chắc cho con trước",pct0518=null,conLai0518=null,thangDu0518=null;/*khachThuLuan0518*/
 if(danh&&gop){conLai0518=danh-gop;thangDu0518=(thue+_vay2147)>0?conLai0518/(thue+_vay2147):null;pct0518=gop/danh*100;/*khachThuLuan2147*/
  tinh=" Con dành "+fmt2158(danh)+" triệu, đường A dùng "+fmt2158(gop)+" triệu, tức "+fmt2158(pct0518)+"% tiền con dành, còn lại "+fmt2158(conLai0518)+" triệu"+(thangDu0518!==null?", đủ khoảng "+fmt2158(thangDu0518)+" tháng "+(_vay2147?_tenThue0558+" và khoản vay cộng lại":_tenThue0558):"")/*khachThuLuan2147*/+".";/*khachThuLuan0558*/
  if(luong0518&&thue)tinh+=" Lương "+fmt2158(luong0518)+" triệu/tháng trừ "+_tenThue0558+" "+fmt2158(thue)+" triệu"+(_vay2147?" và khoản vay ngân hàng "+fmt2158(_vay2147)+" triệu/tháng con kể":"")+" thì còn dư "+fmt2158(luong0518-thue-_vay2147)+" triệu/tháng trước các khoản khác.";/*khachThuLuan2147*/
  if(chia0518)tinh+=" "+(tenChia2120==="khoản hứa trả"?"Khoản hứa trả":"Khoản chia")+" con kể là "+fmt2158(chia0518)+" triệu "+chiaKy0518+(chiaTu0518?" từ "+chiaTu0518:"")+(chiaMotLan0518?", nhận đủ một lần ấy là hoàn đủ vốn góp":", nếu nhận đủ đều thì khoảng "+fmt2158(gop/chiaThang0518)+" tháng mới hoàn vốn, chưa kể kỳ chậm hoặc không có "+tenChia2120)+".";
  else if(_hpThieu0518)tinh+=" Khoản hứa trả/chia con kể chưa rõ "+dhHuaThieu1314(_hp0518,gop,"vi").join(", ")+", thầy chưa tính hoàn vốn theo khoản ấy, con bổ sung đúng phần ấy trước khi chốt đường A.";
  if(gop/danh<0.5&&thangDu0518===null){chot="A";lyDo="khoản đường A chưa ăn quá nửa tiền con dành";}/*khachThuLuan1438*/else if(gop/danh<0.5&&thangDu0518>=12){chot="A";lyDo="khoản đường A chưa ăn quá nửa tiền con dành và phần còn lại vẫn đủ đệm";}
  else if(gop/danh>=0.5&&thangDu0518!==null&&thangDu0518>=12){chot="B";lyDo="đường A ăn "+fmt2158(pct0518)+"% tiền con dành, quá nửa khoản dành, dù phần còn lại vẫn đủ "+fmt2158(thangDu0518)+" tháng "+(_vay2147?_tenThue0558+" và khoản vay cộng lại":_tenThue0558);/*khachThuLuan2147*/}
  else if(gop/danh>=0.5&&thangDu0518===null){chot="B";lyDo="đường A ăn "+fmt2158(pct0518)+"% tiền con dành, quá nửa khoản dành";}/*khachThuLuan1438*/else if(gop/danh>=0.5){chot="B";lyDo="đường A ăn quá nửa tiền con dành và phần còn lại chưa đủ mười hai tháng đệm";}
  else{chot="B";lyDo="phần còn lại chưa đủ mười hai tháng đệm";}
 }else if(mode==="van"){chot="B";lyDo="con chưa kể đủ số tiền để thầy tính phần dự phòng";}
 else{chot="B";lyDo="hôm nay chưa phải ngày ký hay chuyển tiền cho việc lớn";}
 if(_hpThieu0518){chot="B";lyDo="khoản hứa trả/chia con kể chưa rõ "+dhHuaThieu1314(_hp0518,gop,"vi").join(", ")+", thầy chưa chốt đường A theo khoản ấy";} /*tuViHoanVon1314 tn chot*/
 if(_nhaVay2112&&danh&&gop){chot="B";lyDo="căn đường A phải vay trả "+fmt2158(_vayTra2112)+" triệu một tháng"+(_thueNha0558&&_thueNha0558<_vayTra2112?", cao hơn tiền thuê tiếp "+fmt2158(_thueNha0558)+" triệu một tháng con kể":"")+", mà an toàn thật và giấy tờ của căn này con chưa kiểm; hướng cửa không bù được khoản vay ấy";}/*doiC2112*/var dieuKien0518=_nhaVay2112?"con tự kiểm đủ giấy tờ của căn nhà, an toàn điện, gas, nước, ẩm mốc và lối thoát đều đạt, và khoản vay trả hàng tháng giảm xuống không cao hơn tiền thuê tiếp con kể":"có cam kết bằng văn bản về số tiền, thời hạn, "+tenChia2120+" và điều kiện dừng hoặc rút lui"+(giay2120.length?", kèm "+giay2120.join(" và "):"");/*khachThuLuan2120*/
 if(chot==="B"&&danh&&gop&&gop/danh>=0.5)dieuKien0518+=" và khoản góp giảm còn không quá "+fmt2158(danh/2)+" triệu, tức không quá nửa tiền con dành";
 if(chot==="B"&&thangDu0518!==null&&thangDu0518<12&&thue)dieuKien0518+=" và phần tiền còn lại sau khi góp đủ mười hai tháng "+_tenThue0558+", khoảng "+fmt2158(thue*12)+" triệu";/*khachThuLuan0618: goi dung ten khoan o dieu kien doi chot*/
 var _segA0718=(s.split(/đường\s*a|lựa chọn a|a\s+là\s+/)[1]||"").split(/đường\s*b|lựa chọn b|b\s+là\s+/)[0];var _segB0718=(s.split(/đường\s*b|lựa chọn b|b\s+là\s+/)[1]||"").split(/[.;]/)[0];var _ngayA0718=(_segA0718.match(/\d{1,2}\/\d{1,2}\/\d{4}/)||[])[0]||null;var _giamB0718=/giảm|hạ xuống|bớt/.test(_segB0718);/*khachThuLuan0718homVan: moc ngay duong A cho dieu kien doi chot*/var doi=chot==="B"?"Điều kiện duy nhất để thầy đổi chốt sang đường A: "+dieuKien0518+".":"Điều kiện duy nhất để thầy đổi chốt sang đường B: giấy tờ không rõ số tiền, thời hạn, khoản chia hoặc đường rút lui trước khi con chuyển tiền.";if(chot==="B"&&_ngayA0718)doi+=" Điều kiện ấy phải đủ trước ngày đường A con kể ("+_ngayA0718+"); qua ngày ấy mới đủ thì con đi đường B"+(_giamB0718?" với khoản đã giảm như con nêu":"")+", không quay lại ký đường A đã qua ngày."; /*khachThuLuan2121*/
 var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var dau0518=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", "+benKia0518+" chưa đưa đủ "+(giay2120.length?giay2120.join(" và "):"giấy tờ")+" như điều kiện trên"+(pct0518!==null&&pct0518>=50?", hoặc khoản góp vẫn quá nửa tiền con dành":"")+", thì giữ tiền đường B là đúng. Dấu hiệu luận sai: "+moc+", "+benKia0518+" đưa đủ giấy tờ và điều kiện đổi chốt ở trên đã đủ"+(_ngayA0718?(" trước ngày "+_ngayA0718):"")+", khi ấy thầy đổi chốt sang đường A, con đừng giữ đường B cứng."
  :"Dấu hiệu luận đúng: "+moc+", "+benKia0518+" đưa được giấy tờ ghi rõ số tiền, thời hạn, khoản chia và điều kiện dừng, và số tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà giấy tờ vẫn nói miệng, số tiền bị đòi tăng, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var _nha2112=/cửa chính|hướng (đông|tây|nam|bắc)|bếp đối diện|căn hộ|nhà ở/.test(s)?"<p>Riêng nhà ở, thầy nhìn an toàn thật và giấy tờ trước hướng nhà: điện, gas, nước, ẩm mốc, lối thoát và quyền sửa nhà con kiểm trước, hướng cửa và bếp đối diện cửa chỉ là lớp sau. Con chỉ mô tả hướng cửa và bố trí, đừng gửi địa chỉ chi tiết hay giấy tờ nhà đất cho thầy.</p>":"";/*doiC2112*/var viec0518="<p>Việc con làm "+moc+": xin "+benKia0518+(giay2120.length?" "+giay2120.join(" và ")+" kèm":"")+" bản ghi rõ số tiền góp"+(chia0518?", "+tenChia2120+" "+fmt2158(chia0518)+" triệu "+chiaKy0518+(chiaTu0518?" từ "+chiaTu0518:""):"")+", thời hạn và điều kiện dừng hoặc rút lui; tự tính lại phần tiền còn lại sau khi góp; chưa đủ các điều ấy thì con trả lời giữ đường "+chot+" trước hạn, chưa chuyển tiền.</p>";
 var hoi0518="<p>Thầy hỏi con: "+moc+", "+benKia0518+" đã đưa đủ "+(giay2120.length?giay2120.join(" và "):"giấy tờ")+" chưa"+(gop?(", và khoản góp còn giữ nguyên "+fmt2158(gop)+" triệu hay đã đổi"):"")+"?</p>";/*doiE95: hoi du kien dem duoc, khong gan tam ly*/
 var _segA2125=(s.split(/đường\s*a|lựa chọn a|a\s+là\s+/)[1]||"").split(/đường\s*b|lựa chọn b|b\s+là\s+/)[0].split(/[.;]/)[0].trim()/*doiD95: echo cat dung cau*/.replace(/^[.:; ]+/,"").replace(/^là\s+/,"").replace(/[,.;]+$/,""); /*khachThuLuan2125 khachThuLuan2147: echo khong la thua, khong phay cut*/
 var _segB2125=(s.split(/đường\s*b|lựa chọn b|b\s+là\s+/)[1]||"").split(/[.;]/)[0].trim()/*doiD95: echo khong nuot cau han*/.replace(/^[.:; ]+/,"").replace(/^là\s+/,"").replace(/[,.;]+$/,"");/*khachThuLuan2147*/
 var _vayB2125=grab(/cho[^.]{0,24}?vay[^.]{0,16}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);
 var _cut0718=function(x){if(x.length<=180)return x;var y=x.slice(0,180);var sp=y.lastIndexOf(" ");if(sp>120)y=y.slice(0,sp);var rest=x.slice(y.length).trim();var m=rest.match(/^(triệu|tỷ|%|tháng|năm|ngày)\b/);if(m&&/\d$/.test(y))y+=" "+m[1];return y+"…";};/*khachThuLuan0718homVan: echo khong cat giua so va don vi*/var _echo2125=(_segA2125||_segB2125)?" Hai đường con nêu"+(_segA2125?" — đường A: "+esc(_cut0718(_segA2125)):"")+(_segB2125?"; đường B: "+esc(_cut0718(_segB2125)):"")+".":"";
 var _vayTxt2125=(_vayB2125&&danh)?" Đi đường B mà cho vay "+fmt2158(_vayB2125)+" triệu thì con còn giữ "+fmt2158(danh-_vayB2125)+" triệu trong tay, khoản cho vay phải có giấy ghi rõ hạn trả.":"";
 return (mode==="checkin"||mode==="nhatky"?"<p>Thầy luận ngay trên máy này từ dòng con vừa viết, dòng ấy không gửi đi đâu cả.</p>":"")
 +"<p><b>Thầy chốt: con chọn đường "+chot+" trước.</b>"+_echo2125+tinh+_vayTxt2125+" Thầy chốt vậy vì "+lyDo+". "+doi+(mode==="van"?" Năm 2027 thầy chia nhịp rõ cho con: "+moc+" con chỉ kiểm giấy tờ của "+benKia0518+" và trả lời một đường; qua hạn ấy tới cuối năm 2027, con chỉ nhìn lại dấu đã ghi ở dưới, chưa đủ điều kiện đổi chốt thì không chuyển thêm tiền trong năm này."/*doiD95*/:mode==="hom"?" Hôm nay là ngày kiểm chứng, chưa phải ngày ký: trong hôm nay con chỉ xin giấy tờ của "+benKia0518+", ghi lại câu trả lời của phía ấy và số tiền còn lại sau khi góp, chưa ký và chưa chuyển tiền."/*doiD95*/:mode==="doi"?" Việc trước mắt này thầy neo vào hạn "+(han||"con kể")+" với "+benKia0518+"; các năm mốc ở dưới con bấm Đúng hoặc Chưa đúng từng năm theo đời thật đã sống, đúng ít thì con tin đời thật hơn lời thầy, và việc này vẫn quyết bằng giấy tờ của "+benKia0518+", không lấy năm mốc thay giấy tờ."/*doiD95*/:"")/*khachThuLuan2147*/+"</p>"
 +(danh&&gop?"<p>Hai đường cho con nhìn rõ: đường A chỉ thắng khi "+benKia0518+" đưa giấy tờ rõ ràng "+moc+" và tiền còn lại "+fmt2158(conLai0518)+" triệu vẫn đủ đệm; đường A gãy khi giấy tờ nói miệng, khoản góp bị đòi tăng hoặc hạn bị ép sớm hơn. Đường B thắng khi con giữ nguyên "+fmt2158(danh)+" triệu"+(_vay2147?" để trả khoản vay "+fmt2158(_vay2147)+" triệu/tháng cho nhẹ dần":"")+" và trả lời rõ đúng hạn; đường B chỉ thiệt khi điều kiện đổi chốt đã đủ mà con vẫn chần chừ.</p>"+"<p>Ba mốc con tự kiểm chứng: một, "+moc+", "+benKia0518+" đưa"+(giay2120.length?" "+giay2120.join(" và ")+" kèm":"")+" bản ghi rõ số tiền, "+tenChia2120+" và đường rút lui; hai, đúng hạn "+(han||"con phải trả lời")+" con trả lời một đường cho rõ; ba, "+(chiaTu0518&&chia0518?("tháng "+chiaTu0518+" con nhận đủ "+fmt2158(chia0518)+" triệu đầu tiên như đã hứa, thiếu một kỳ là dấu phải dừng lại hỏi rõ"):"ba mươi ngày sau hạn con nhìn lại tiền dự phòng còn nguyên như đã tính hay đã hụt")+".</p>":"")/*khachThuLuan2147*/+"<p>"+dau0518+"</p>"+_nha2112+viec0518+hoi0518;}
function keGate2158(mode){var el=document.getElementById("ke2158");var text=el?el.value:"";
 var box=document.getElementById("crisis2158");var share=document.querySelector("[data-dh-share]");
 if(crisis2158(text)){if(box){box.hidden=false;box.scrollIntoView({behavior:"smooth",block:"center"});}
  var kq=document.getElementById("kq");if(kq){kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;}
  if(share)share.style.display="none";return null;}
 if(box)box.hidden=true;if(share)share.style.display="";
 return keHtml2158(text,mode);}
try{window.__keAB2302=keHtml2158;}catch(e){}/*khachThuLuan2302: check-in/nhat ky dung chung may chot A/B*/
/*khachThuLuan2158-end*/


/*khachThuLuan2218: o ke viec A/B cho Hieu con, chot tat dinh theo phi thang con ke*/
function keChoCon2218(text,ten){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return keChoConLang1443(text,ten);var t=String(text||"").trim();if(!t)return "";if(dhYTeCanhBaoAB(t,"vi")||dhNgayChan2129(t,"vi"))return keHtml2158(t,"hom");/*yteFailClosed2128v8*/
 var _r95=dhTheTinhNang95("hieucon",t,{tenBe:ten});if(_r95)return dhCardTinhNang95Html(_r95); /*tinhNangTren95_0742*/
 var s=t.toLowerCase();
 function num(x){return parseFloat(x.replace(",","."));}
 var danhM=s.match(/(?:dành|tiết kiệm|có sẵn|đang có)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*(tỷ|triệu)/);
 var danh=danhM?num(danhM[1])*(danhM[2]==="tỷ"?1000:1):null;
 function phiThang(seg){if(!seg)return null;var re=/(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng|\/\s*năm|một năm|mỗi năm)/g,m,tong=0,co=false;while((m=re.exec(seg))){co=true;tong+=num(m[1])/(/năm/.test(m[0])?12:1);}return co?tong:null;}/*khachThuLuan1558: phi mot nam/mot thang*/
 var iA=s.search(/đường\s*a|lựa chọn a|(?:^|[\s.,;])a\s+là\s+/),iB=s.search(/đường\s*b|lựa chọn b|(?:^|[\s.,;])b\s+là\s+/); /*khachThuLuan2113*/
 var ab=iA>=0&&iB>=0;
 var phiA=ab?phiThang(s.slice(iA,iB>iA?iB:undefined)):null;
 var phiB=ab?phiThang(s.slice(iB,iA>iB?iA:undefined)):null;if(ab&&!phiA){var _nam1558=s.match(/(\d+(?:[.,]\d+)?)\s*triệu\s*(?:một năm|mỗi năm|\/\s*năm)/);if(_nam1558)phiA=num(_nam1558[1])/12;}/*khachThuLuan1558: phi nam neu truoc doan duong A*/if(ab&&!phiA){var _nam1558=s.match(/(\d+(?:[.,]\d+)?)\s*triệu\s*(?:một năm|mỗi năm|\/\s*năm)/);if(_nam1558)phiA=num(_nam1558[1])/12;}/*khachThuLuan1558: phi nam neu truoc doan duong A*/
 var han=dhHanChu1530(s); /*tuViNhacHan1530*/
 var luong0538=null,_lm1558,_lre1558=/lương[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/g;while((_lm1558=_lre1558.exec(s))){luong0538=(luong0538||0)+num(_lm1558[1]);}var chiM0538=s.match(/(chi cố định|thuê nhà|tiền thuê)[^.]{0,24}?(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);var chi0538=chiM0538?num(chiM0538[2]):null;var chiTen0538=chiM0538&&/thuê/.test(chiM0538[1])?"tiền thuê nhà":"chi cố định"; /*khachThuLuan2125: goi dung ten khoan*//*khachThuLuan1558: luong vo chong mot thang + thue nha*/var tuM0538=s.match(/từ\s+(\d{1,2}\/\d{4})/);var tu0538=tuM0538?tuM0538[1]:null;var benM0538=s.match(/(vợ con|chồng con|vợ|chồng|ông bà|bố mẹ)/);var ben0538=benM0538?benM0538[1]:"phía bên kia";var truong0538=(s.match(/(cô hiệu trưởng|hiệu trưởng)/)||[])[1]||"phía đường A"; /*khachThuLuan2125*//*khachThuLuan0538*/
 /*hieuConLacDe2106: chi ban hoc phi/tai chinh khi phu huynh tu hoi dung viec do*/
 var _ngai2122=/ngại|nhút nhát|tự tin|phát biểu|nói trước|rụt rè|không dám nói/.test(s);
  var _hoiPhi2122=/học phí|phí mỗi tháng|phí một tháng|phí một năm|đóng phí|trường tư|trường công|trường song ngữ|chuyển trường|đổi trường|gia sư|tiền học/.test(dhBoPhuDinhTien0457(s));
  var _taiChinh2106=_hoiPhi2122||(ab&&phiA&&phiB&&!_ngai2122);/*khachThuLuan2122: chi ban hoc phi khi phu huynh hoi dung viec do, luong/trieu noi qua khong keo sang tien*/
  if(!_taiChinh2106){
   if(_ngai2122)return ngaiPhatBieu2122(t,s,han,ten);
   if(ab)return abNhe2122(t,s,han,(s.match(/(cô hiệu trưởng|cô giáo|thầy giáo|vợ con|chồng con|ông bà|bố mẹ)/)||[])[1]||"phía bên kia",ten);
   return "<p>Về việc của "+esc(ten)+" con vừa kể: thầy nghe đúng việc ấy, con chưa cần quyết lớn ngay. Trong bảy ngày tới con làm một việc nhỏ kiểm chứng được cùng bé, ghi lại bé phản ứng ra sao, rồi nhìn lại bằng việc thật trước khi đổi cách.</p><p>Dấu hiệu luận đúng: trong bảy ngày tới, bé hợp tác hơn, ngủ ngon và việc con lo nhẹ đi thấy được. Dấu hiệu luận sai: bảy ngày trôi qua mà bé càng căng thẳng, sợ hoặc việc nặng thêm, khi ấy con dừng cách đang làm và kể thầy nghe rõ hơn để thầy trò mình tính lại.</p>";
  }
 if(!ab)return "<p>Về việc của "+esc(ten)/*kiemKhach2225: ten be escape nhu than chinh*/+" con vừa kể: con chưa đổi trường, chưa đóng khoản phí lớn cho bé khi chưa xem kỹ điều kiện hoàn phí và chưa cho bé thử môi trường mới; con viết ra phí mỗi tháng, hạn phải trả lời và điều kiện dừng, rồi mới quyết.</p>";
 var tinh="",chot="B",lyDo="thầy giữ nhịp chắc cho bé trước, đổi môi trường học là việc lớn với trẻ";
 if(danh&&phiA){var thangDu=danh/phiA;
  tinh=" Con dành "+fmt2158(danh)+" triệu, đường A tốn "+fmt2158(phiA)+" triệu mỗi tháng"+(tu0538?" từ "+tu0538:"")+(phiB?", đường B tốn "+fmt2158(phiB)+" triệu mỗi tháng, chênh "+fmt2158(phiA-phiB)+" triệu mỗi tháng, tức "+fmt2158((phiA-phiB)*12)+" triệu một năm":"")+", tiền dành của con đủ khoảng "+fmt2158(thangDu)+" tháng đường A.";/*khachThuLuan0538*/
  if(luong0538&&chi0538)tinh+=" Lương "+fmt2158(luong0538)+" triệu/tháng trừ "+chiTen0538+" "+fmt2158(chi0538)+" triệu thì còn "+fmt2158(luong0538-chi0538)+" triệu, đi đường A còn dư "+fmt2158(luong0538-chi0538-phiA)+" triệu/tháng"+(phiB?", đi đường B còn dư "+fmt2158(luong0538-chi0538-phiB)+" triệu/tháng":"")+" trước các khoản khác.";
  if(danh>=phiA*24){chot="A";lyDo="tiền dành của con đủ hai năm đường A, bé không bị đổi trường giữa chừng vì phí";}
  else{chot="B";lyDo="tiền dành của con chưa đủ hai năm đường A, bé dễ phải đổi trường giữa chừng vì phí, điều ấy nặng hơn trường tốt hơn một chút";}
 }else if(phiA&&phiB){tinh=" Đường A tốn "+fmt2158(phiA)+" triệu mỗi tháng, đường B tốn "+fmt2158(phiB)+" triệu mỗi tháng, chênh "+fmt2158(phiA-phiB)+" triệu mỗi tháng, tức "+fmt2158((phiA-phiB)*12)+" triệu một năm.";lyDo="con chưa kể số tiền dành để thầy tính bé học đường A được bao lâu";}
 var doi=chot==="B"?"Thầy chỉ đổi chốt sang đường A khi nơi mới ghi rõ phí cố định ít nhất mười hai tháng, điều kiện hoàn phí nếu bé nghỉ, và bé đã học thử mà vẫn vui, ngủ ngon.":"Thầy đổi chốt sang đường B ngay nếu phí bị đòi tăng, không có điều kiện hoàn phí, hoặc bé học thử mà sợ đi học, mất ngủ kéo dài.";
 var moc=han?"trước hạn "+han:"trong bảy ngày tới";
 var dau0538=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", "+truong0538+" chưa ghi rõ phí cố định ít nhất mười hai tháng và điều kiện hoàn phí, hoặc bé học thử chưa vui, chưa ngủ ngon, thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+", "+truong0538+" đưa đủ giấy phí cố định và hoàn phí, bé học thử vẫn vui và ngủ ngon, khi ấy thầy đổi chốt sang đường A, con đừng giữ đường B cứng."
  :"Dấu hiệu luận đúng: "+moc+", "+truong0538+" đưa được giấy ghi rõ phí mỗi tháng, thời hạn và điều kiện hoàn phí, và bé tới thăm hoặc học thử vẫn vui. Dấu hiệu luận sai: "+moc+" mà phí vẫn nói miệng, bị ép đóng cả năm một lúc, hoặc bé sợ, khóc, mất ngủ khi nhắc tới nơi mới; khi ấy con dừng lại và kể thầy nghe, đừng nộp hồ sơ vội.";/*khachThuLuan0538*/
 var viec0538="<p>Việc con làm "+moc+": xin "+truong0538+" bản ghi rõ phí mỗi tháng, thời hạn giữ phí và điều kiện hoàn phí; cho "+esc(ten)+" tới thăm hoặc học thử một buổi; cùng "+ben0538+" tính lại phần còn dư mỗi tháng ở hai đường; chưa đủ các điều ấy thì con giữ đường "+chot+" và chưa nộp hồ sơ.</p><p>Thầy hỏi con: "+moc+", điều gì khiến con khó nói lời giữ đường "+chot+" với "+((s.match(/(?:trả lời|trao đổi với|hẹn)\s+(cô hiệu trưởng|cô giáo|thầy giáo)/)||[])[1]||ben0538)+" nhất?</p>";/*khachThuLuan2122*/
 return "<p><b>Thầy chốt: con chọn đường "+chot+" trước cho "+esc(ten)+".</b>"/*kiemKhach2225*/+tinh+" Thầy chốt vậy vì "+lyDo+". "+doi+"</p>"
 +"<p>"+dau0538+"</p>"+viec0538;}
function choConTuongHop95(ten,y,ke){/*doiE95: tuong hop menh be voi cach dong hanh, khong bia nam sinh phu huynh*/var m=menhNam(y);var cach={"Kim":"nói rõ một việc một lúc, quy ước trước rồi giữ đúng quy ước ấy","Thủy":"kể chuyện và hỏi gợi mở, cho bé nói hết câu rồi mới góp ý","Hỏa":"cho bé vận động ngắn trước khi ngồi vào việc, khen ngay việc bé vừa làm được","Thổ":"giữ nếp đều mỗi ngày một ít, cùng một giờ, cùng một cách bắt đầu","Mộc":"cho bé thử việc thật nhỏ ngoài trời hoặc trong nhà, học qua làm rồi mới giải thích"}[m];var noi=/ngại|phát biểu|tự tin/.test(String(ke||"").toLowerCase())?" Với việc bé ngại phát biểu con vừa kể, cách ấy nghĩa là tập nói nhỏ an toàn trước, chưa ép bé nói trước lớp đông.":/học phí|trường|gia sư/.test(String(ke||"").toLowerCase())?" Với việc chọn trường con vừa kể, cách ấy là thước để con nhìn bé học thử: bé hợp nhịp nào thì giữ nhịp ấy, phí chỉ là một phần.":"";return "<p>Tương hợp với bé: "+esc(ten)+" tuổi "+canChiNam(y)+", mệnh "+m+", năm nay bé "+(vnYear1400()-y)+" tuổi. Cách đồng hành hợp với bé là "+cach+"."+noi+" Bảy ngày tới con ghi mỗi ngày một dòng: bé tự làm được việc gì, mấy lần; đủ bảy dòng thì con có dấu thật để đối chiếu, không đoán thay bé.</p>";}
function keGate2218(ten){var el=document.getElementById("ke2218");var text=el?el.value:"";
 var box=document.getElementById("crisis2218");var share=document.querySelector("[data-dh-share]");
 if(crisis2158(text)){if(box){box.hidden=false;box.scrollIntoView({behavior:"smooth",block:"center"});}
  var kq=document.getElementById("kq");if(kq){kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;}
  if(share)share.style.display="none";return null;}
 if(box)box.hidden=true;if(share)share.style.display="";
 return keChoCon2218(text,ten);}

/*khachThuLuan2218: hoc/nuoi theo tuoi that cua be, khong mot ban cho 0-16 tuoi*/
function hocNuoi2218(y){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return hocNuoiLang1443(y);var tuoi=vnYear1400()-y;var hoc,nuoi;
 if(tuoi<6){hoc="tuổi này bé học qua chơi, nghe kể chuyện và bắt chước người lớn; con đừng ép bé ngồi học chữ sớm, cứ đọc truyện cùng bé mỗi tối và khen đúng việc bé vừa làm được";nuoi="con giữ nếp ăn ngủ đều, cho bé chơi ngoài trời và nói lời hứa nào giữ lời ấy";}
 else if(tuoi<12){hoc="tuổi này bé cần nếp học đều mỗi ngày một ít, được khen đúng việc cụ thể và có bạn chơi thật; đem bé so với trẻ khác chỉ làm bé khép lại";nuoi="con cho bé ngủ đủ, vận động ngoài trời, giao một việc nhà nhỏ cố định và giữ lời hứa với bé";}
 else{hoc="tuổi này bé cần được tôn trọng ý kiến, tự sắp xếp giờ học và có một môn hoặc việc bé thật sự thích để theo đuổi; ép điểm số bằng so sánh với bạn bè chỉ làm bé xa nhà";nuoi="con nghe bé nói hết câu trước khi khuyên, giữ giờ ngủ và điện thoại có chừng mực, và giữ lời hứa với bé";}
 return "<p>Về học hành: "+hoc+".<!--kiemKhach0036--></p><p>Về nuôi dạy: thầy chỉ nói khí chất và cách đồng hành, không nói chuyện tình cảm hay tiền bạc của trẻ; "+nuoi+".</p>";}
/*khachThuLuan2218-end*/


/*khachThuLuan2238: Doi chieu vao ho chot A/B + dau kiem chung ro + tong ket trung thuc*/
function kiem2238(t){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return kiemLang1443(t);return {19:"Dấu kiểm chứng duy nhất thầy nêu: năm ấy con lần đầu tự lo một khoản tiền riêng. Không có dấu ấy thì con bấm Chưa đúng, đừng nể thầy.",
26:"Dấu kiểm chứng duy nhất thầy nêu: năm ấy con ký một cam kết tiền bạc kéo dài nhiều năm. Không có dấu ấy thì con bấm Chưa đúng, đừng nể thầy.",
33:"Dấu kiểm chứng duy nhất thầy nêu: năm ấy con chi một khoản lớn bằng nhiều tháng lương. Không có dấu ấy thì con bấm Chưa đúng, đừng nể thầy.",
41:"Dấu kiểm chứng duy nhất thầy nêu: năm ấy con phải chậm lại vì sức khỏe của cha mẹ. Không có dấu ấy thì con bấm Chưa đúng, đừng nể thầy."}[t]||"Dấu kiểm chứng duy nhất thầy nêu: năm ấy đời con đổi hướng thấy được bằng một việc cụ thể. Không có việc như vậy thì con bấm Chưa đúng, đừng nể thầy.";} /*khachThuLuan2125: mot dau bac bo duy nhat, bo Barnum nhieu lua chon*/
function tongKet2238(daCham,y,g,nam){if(typeof LANG1443!=="undefined"&&LANG1443!=="vi")return tongKetLang1443(daCham,y,g,nam);var tong=0,dung=0;nam.forEach(function(n){var c=daCham[y+":"+g+":"+n];if(c!==0&&c!==1)c=daCham[y+":"+n];if(c===0||c===1){tong++;if(c===1)dung++;}});
 if(!tong)return '<p id="tong2238">Con bấm Đúng hoặc Chưa đúng cho từng năm mốc, thầy sẽ tổng kết ngay tại đây. Dấu chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu này; đời thật của con vẫn là thước đo đúng nhất.</p>';
 return '<p id="tong2238">Đến nay con đã đối chiếu '+tong+'/'+nam.length+' năm mốc, đúng '+dung+' năm. Dấu chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu này; đời thật của con vẫn là thước đo đúng nhất, đúng ít thì con cứ tin đời thật hơn lời thầy.</p>';}
function keGate2238(){var el=document.getElementById("ke2238");var text=el?el.value:"";
 var box=document.getElementById("crisis2238");var share=document.querySelector("[data-dh-share]");
 if(crisis2158(text)){if(box){box.hidden=false;box.scrollIntoView({behavior:"smooth",block:"center"});}
  var kq=document.getElementById("kq");if(kq){kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;delete kq.dataset.err;}
  if(share)share.style.display="none";return null;}
 if(box)box.hidden=true;if(share)share.style.display="";
 return keHtml2158(text,"doi");}/*khachThuLuan2147: doi chieu neo han viec truoc mat, khong neo nam 2027*/
/*khachThuLuan2238-end*/

/*kiemKhach1222-1443: luan dong tinh-nang EN/ZH, ban Viet nguyen van*/
var LANG1443=(function(){var p=location.pathname;if(p.indexOf("/en/")===0)return"en";if(p.indexOf("/cn/")===0)return"zh";var l=(document.documentElement.lang||"").toLowerCase();return l.indexOf("en")===0?"en":(l.indexOf("zh")===0?"zh":"vi");})();
function zh1443(){return LANG1443==="zh";}
var CAN_EN=["Jia","Yi","Bing","Ding","Wu","Ji","Geng","Xin","Ren","Gui"],CHI_EN=["Zi","Chou","Yin","Mao","Chen","Si","Wu","Wei","Shen","You","Xu","Hai"];
var CAN_ZH=["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"],CHI_ZH=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
var MENH_L={en:{"Kim":"Metal","Thủy":"Water","Hỏa":"Fire","Thổ":"Earth","Mộc":"Wood"},zh:{"Kim":"金","Thủy":"水","Hỏa":"火","Thổ":"土","Mộc":"木"}};
var SAO_L={en:{"La Hầu":"La Hau","Thổ Tú":"Tho Tu","Thủy Diệu":"Thuy Dieu","Thái Bạch":"Thai Bach","Thái Dương":"Thai Duong","Vân Hán":"Van Han","Kế Đô":"Ke Do","Thái Âm":"Thai Am","Mộc Đức":"Moc Duc"},zh:{"La Hầu":"罗睺","Thổ Tú":"土宿","Thủy Diệu":"水曜","Thái Bạch":"太白","Thái Dương":"太阳","Vân Hán":"云汉","Kế Đô":"计都","Thái Âm":"太阴","Mộc Đức":"木德"}};
function ccL(y){return zh1443()?CAN_ZH[(y+6)%10]+CHI_ZH[(y+8)%12]:CAN_EN[(y+6)%10]+" "+CHI_EN[(y+8)%12];}
function menhL(y){return MENH_L[LANG1443][menhNam(y)];}
function saoL(y,n,nu){return SAO_L[LANG1443][saoHan(y,n,nu)];}
function fmtL(n){return (Math.round(n*10)/10).toString().replace(/\.0$/,"");}
function khungLang1443(mo,than){var zh=zh1443();
 var hasQ=than.indexOf("The teacher asks you:")>=0||than.indexOf("老师问你：")>=0;
 if(zh)return "<p>老师捋着银须，沉吟片刻，缓缓对你说。</p><p>"+mo+"</p>"+than+"<p>老师特别叮嘱你：这些话供你参考、与真实生活对照，不替你做决定。</p><p>老师祝你心定，事事轻轻过去。"+(hasQ?"":" 老师问你：这些话里，哪一句最触动你眼前的事？")+"</p>";
 return "<p>The teacher strokes his silver beard, pauses a moment, then speaks with you.</p><p>"+mo+"</p>"+than+"<p>The teacher adds this just for you: these words are for reference, to check against your real life; they do not decide in your place.</p><p>The teacher wishes you a steady heart, and that everything passes gently."+(hasQ?"":" The teacher asks you: which line here touches your matter most?")+"</p>";}
function keHtmlLang1443(text,mode){var t=String(text||"").trim();if(!t)return"";var zh=zh1443();var s=t.toLowerCase();var _yte7=dhYTeCanhBaoAB(t,zh?"zh":"en")||dhNgayChan2129(t,zh?"zh":"en");if(_yte7)return "<p>"+_yte7.replace(/\n\n/g,"</p><p>")+"</p>";/*yteFailClosed2128v8*/if(/surgery|operation|medical treatment|doctor|hospital|手术|开刀|治疗|医院|医生/.test(s))return zh?"<p><b>老师不替医疗机构为你选就诊、治疗或手术的日期。</b>请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。下一步：问清排期标准，用短信或预约单确认，安排陪同的人，并按医嘱准备证件和正在服用的药。若症状加重，请立即联系医疗机构；危急时请立即急救。</p>":"<p><b>The teacher does not choose a date for examination, treatment or surgery in place of the medical facility.</b> Follow the facility schedule and your doctor instructions; do not delay treatment for a lucky day. Next: ask how they schedule, confirm by message or appointment slip, arrange someone to go with you, and prepare papers and current medicine as instructed. If symptoms worsen, contact the facility at once; in an emergency seek emergency care immediately.</p>";/*doiC2112*/
 function so(re){var m=s.match(re);return m?parseFloat(m[1].replace(",",".")):null;}
 var danh,gop,thue,luong,chia,chiaTu,han,ab,unit;
 if(zh){unit="万";danh=so(/(?:存了?|积蓄|手头有|现有)[^。]{0,16}?([\d.,]+)\s*万/);gop=so(/(?:a\s*方案|方案\s*a|路线\s*a)[^。]{0,60}?(?:投入|出资|拿出|花)\s*([\d.,]+)\s*万/)||so(/(?:投入|出资|拿出)\s*([\d.,]+)\s*万/);thue=so(/房租[^0-9]{0,12}([\d.,]+)\s*万\s*(?:元)?\s*(?:\/\s*月)?/)||so(/固定支出[^0-9]{0,12}([\d.,]+)\s*万/);luong=so(/(?:工资|月薪)[^0-9]{0,12}([\d.,]+)\s*万/);chia=so(/分红\s*([\d.,]+)\s*万/);var cm=s.match(/从\s*(\d{1,2}\/\d{4})/);chiaTu=cm?cm[1]:null;han=dhHanChu1530(s); /*tuViNhacHan1530*/ab=/(a\s*方案|方案\s*a|路线\s*a)/.test(s)&&/(b\s*方案|方案\s*b|路线\s*b)/.test(s);}/*kiemKhach1222-1443b*/
 else{unit=" million";danh=so(/(?:saved|savings of|have set aside|have)\s*([\d.,]+)\s*million/);gop=so(/(?:option|path)\s*a[^.]{0,60}?(?:puts?\s+in|puts?|contribute|invest|spend|pay)\s*([\d.,]+)\s*million/)||so(/(?:puts?\s+in|puts?|contribute|invest)\s*([\d.,]+)\s*million/);/*kiemKhach1222-1443b*/thue=so(/rent[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/)||so(/fixed costs?[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);luong=so(/salary[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);chia=so(/(?:share|dividend|payout)[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);var cm2=s.match(/from\s*(\d{1,2}\/\d{4})/);chiaTu=cm2?cm2[1]:null;han=dhHanChu1530(s); /*tuViNhacHan1530*/ab=/(option|path)\s*a/.test(s)&&/(option|path)\s*b/.test(s);}
 if(!ab){if(mode==="checkin"||mode==="nhatky")return (han||t.length>=60)?viecCuTheLang2122(t,han,zh):"";/*khachThuLuan2122*/
  return zh?"<p>关于你刚说的事："+(mode==="hom"?"今天先不要签、不要为大事转钱，只做一件能核实的事：写下金额、答复期限和需要的文书，今晚再对照一次。":"今年在文书和预备金不清楚之前，不要承诺大额支出；先写下金额、答复期限和停下来的条件，再做决定。")+"</p>"
   :"<p>About the matter you just told: "+(mode==="hom"?"today do not sign and do not transfer money for the big matter; do one checkable thing only: write down the amount, the reply deadline and the papers needed, then check again at the end of the day.":"this year do not commit to a large sum before the papers and your reserve are clear; write down the amount, the reply deadline and the stopping condition, then decide.")+"</p>";}
 var tinh="",chot="B",lyDo,pct=null,conLai=null,thangDu=null;
 if(danh&&gop){conLai=danh-gop;thangDu=thue&&thue>0?conLai/thue:null;pct=gop/danh*100;
  tinh=zh?" 你存了"+fmtL(danh)+"万，方案A用"+fmtL(gop)+"万，占你积蓄的"+fmtL(pct)+"%，还剩"+fmtL(conLai)+"万"+(thangDu!==null?"，够约"+fmtL(thangDu)+"个月房租":"")+"。"
   :" You have saved "+fmtL(danh)+" million; option A uses "+fmtL(gop)+" million, that is "+fmtL(pct)+"% of your savings, leaving "+fmtL(conLai)+" million"+(thangDu!==null?", enough for about "+fmtL(thangDu)+" months of rent":"")+".";
  if(luong&&thue)tinh+=zh?" 工资"+fmtL(luong)+"万/月减房租"+fmtL(thue)+"万，还余"+fmtL(luong-thue)+"万/月（未算其他支出）。"
   :" Salary "+fmtL(luong)+" million a month minus rent "+fmtL(thue)+" million leaves "+fmtL(luong-thue)+" million a month before other costs.";
  if(chia)tinh+=zh?" 你说的分红是"+fmtL(chia)+"万/月"+(chiaTu?"，从"+chiaTu+"起":"")+"，若每月足额收到，约"+fmtL(gop/chia)+"个月才回本，还未算迟付或没有分红的月份。"
   :" The share you mentioned is "+fmtL(chia)+" million a month"+(chiaTu?" from "+chiaTu:"")+"; if it arrives in full every month, payback takes about "+fmtL(gop/chia)+" months, not counting late or missing months.";
  if(gop/danh<0.5&&(thangDu===null||thangDu>=12)){chot="A";lyDo=zh?"方案A没有吃掉你积蓄的一半，剩下的也够作缓冲":"option A takes less than half of your savings and what remains is still a sound buffer";}
  else if(gop/danh>=0.5&&thangDu!==null&&thangDu>=12){chot="B";lyDo=zh?"方案A吃掉你积蓄的"+fmtL(pct)+"%，超过一半，哪怕剩下的还够"+fmtL(thangDu)+"个月房租":"option A eats "+fmtL(pct)+"% of your savings, over half, even though the remainder still covers "+fmtL(thangDu)+" months of rent";}
  else if(gop/danh>=0.5){chot="B";lyDo=zh?"方案A吃掉你积蓄的一半以上，剩下的又不够十二个月缓冲":"option A eats over half of your savings and the remainder is under twelve months of buffer";}
  else{chot="B";lyDo=zh?"剩下的不够十二个月缓冲":"the remainder is under twelve months of buffer";}
 }else if(mode==="van"){lyDo=zh?"你还没说清金额，老师算不了预备金":"you have not told the amounts yet, so the teacher cannot reckon your reserve";}
 else{lyDo=zh?"今天不是签约或为大事转钱的日子":"today is not the day to sign or transfer money for a big matter";}
 var dieuKien=zh?"有书面约定写明金额、期限、分红和停下或退出的条件":"there is a written agreement stating the amount, the term, the share and the stopping or exit condition";
 if(chot==="B"&&danh&&gop&&gop/danh>=0.5)dieuKien+=zh?"，且投入降到不超过"+fmtL(danh/2)+"万，即不超过你积蓄的一半":" and the contribution falls to no more than "+fmtL(danh/2)+" million, half of your savings";
 if(chot==="B"&&thangDu!==null&&thangDu<12&&thue)dieuKien+=zh?"，且投入后剩下的钱够十二个月房租，约"+fmtL(thue*12)+"万":" and what remains after contributing covers twelve months of rent, about "+fmtL(thue*12)+" million";
 var doi=chot==="B"?(zh?"只有当"+dieuKien+"，老师才改选方案A。":"The teacher switches to option A only when "+dieuKien+".")
  :(zh?"若转钱前文书说不清金额、期限、分红或退出之路，老师立刻改选方案B。":"The teacher switches back to option B at once if the papers do not state the amount, term, share or exit clearly before you transfer money.");
 var moc=han?(zh?"在"+han+"期限前":"before the "+han+" deadline"):(zh?"在接下来七天内":"within the next seven days");
 var dau=chot==="B"
  ?(zh?"论对的迹象："+moc+"，对方还没拿出上面所说的文书"+(pct!==null&&pct>=50?"，或投入仍超过你积蓄的一半":"")+"，那么守住方案B的钱是对的。论错的迹象："+moc+"，对方拿齐文书、改选条件都满足，那时老师改选方案A，你不要硬守方案B。"
    :"Sign the reading is right: "+moc+", the other side has not produced the papers above"+(pct!==null&&pct>=50?", or the contribution still exceeds half of your savings":"")+"; holding the money on option B is right. Sign the reading is wrong: "+moc+", the other side produces full papers and every switching condition is met; then the teacher switches to option A, do not cling to option B.")
  :(zh?"论对的迹象："+moc+"，对方拿出写明金额、期限、分红和停下条件的文书，你的预备金也如所算的那样完好。论错的迹象："+moc+"文书仍只是口头、金额被要求增加，或期限被提前催逼；那时你停下来告诉老师，不要急着签。"
    :"Sign the reading is right: "+moc+", the other side produces papers stating the amount, term, share and stopping condition, and your reserve stays intact as reckoned. Sign the reading is wrong: "+moc+" the papers are still only spoken words, the amount is pushed up, or the deadline is forced earlier; then stop and tell the teacher, do not sign in haste.");
 var viec=zh?"<p>你"+moc+"要做的事：向对方要一份写明投入金额"+(chia?"、分红"+fmtL(chia)+"万/月"+(chiaTu?"（从"+chiaTu+"起）":""):"")+"、期限和停下或退出条件的文书；自己重算投入后剩下的钱；这些没齐之前，你在期限前回复守方案"+chot+"，不转钱。</p>"
  :"<p>What you do "+moc+": ask the other side for a written statement of the contribution"+(chia?", the share of "+fmtL(chia)+" million a month"+(chiaTu?" from "+chiaTu:""):"")+", the term and the stopping or exit condition; reckon again what remains after contributing; until all that is in hand, reply before the deadline that you hold option "+chot+", and transfer no money.</p>";
 var hoi=zh?"<p>老师问你："+moc+"，什么让你最难对对方"+(chot==="B"?"说守住钱的话":"把文书核仔细")+"？</p>"
  :"<p>The teacher asks you: "+moc+", what makes it hardest to "+(chot==="B"?"say you are holding the money":"check the papers carefully")+" with the other side?</p>";
 return (mode==="checkin"||mode==="nhatky"?(zh?"<p>老师就在这台机器上、根据你刚写的那一行来论，那一行不发送到任何地方。</p>":"<p>The teacher reads right on this device from the line you just wrote; that line is sent nowhere.</p>"):"")
  +(zh?"<p><b>老师定下：你先选方案"+chot+"。</b>":"<p><b>The teacher settles it: choose option "+chot+" first.</b>")+tinh+(zh?" 老师这样定，因为":" The teacher settles it this way because ")+lyDo+(zh?"。":" . ")+doi+"</p>"
  +"<p>"+dau+"</p>"+viec+hoi;}
function keChoConLang1443(text,ten){var t=String(text||"").trim();if(!t)return"";var zh=zh1443();var s=t.toLowerCase();if(dhYTeCanhBaoAB(t,zh?"zh":"en")||dhNgayChan2129(t,zh?"zh":"en"))return keHtmlLang1443(t,"hom");/*yteFailClosed2128v8*/
 function so(re){var m=s.match(re);return m?parseFloat(m[1].replace(",",".")):null;}
 var danh,phiA,phiB,han,luong,chi,ab;
 if(zh){danh=so(/(?:存了?|积蓄|手头有|现有)[^。]{0,16}?([\d.,]+)\s*万/);
  var iA=s.search(/a\s*方案|方案\s*a|路线\s*a/),iB=s.search(/b\s*方案|方案\s*b|路线\s*b/);ab=iA>=0&&iB>=0;
  function phi(seg){if(!seg)return null;var tong=0,found=false;var ms=seg.match(/([\d.,]+)\s*万\s*(?:元)?\s*(?:\/\s*月|每月)?/g);if(ms)ms.forEach(function(x){tong+=parseFloat(x.match(/([\d.,]+)/)[1].replace(",","."));found=true;});
   var ys=seg.match(/每月\s*([\d.,]+)\s*元/g);if(ys)ys.forEach(function(x){tong+=parseFloat(x.match(/([\d.,]+)/)[1].replace(",","."))/10000;found=true;});
   return found?tong:null;}/*kiemKhach1222-1443b*/
  phiA=ab?phi(s.slice(iA,iB>iA?iB:undefined)):null;phiB=ab?phi(s.slice(iB,iA>iB?iA:undefined)):null;
  luong=so(/(?:工资|月薪)[^0-9]{0,12}([\d.,]+)\s*万/);chi=so(/固定支出[^0-9]{0,12}([\d.,]+)\s*万/);
  han=dhHanChu1530(s); /*tuViNhacHan1530*/}
 else{danh=so(/(?:saved|savings of|have set aside|have)\s*([\d.,]+)\s*million/);
  var jA=s.search(/(option|path)\s*a/),jB=s.search(/(option|path)\s*b/);ab=jA>=0&&jB>=0;
  function phiEn(seg){if(!seg)return null;var ms=seg.match(/([\d.,]+)\s*million/g);if(!ms)return null;var tong=0;ms.forEach(function(x){tong+=parseFloat(x.match(/([\d.,]+)/)[1].replace(",","."));});return tong;}/*kiemKhach1222-1443b*/
  phiA=ab?phiEn(s.slice(jA,jB>jA?jB:undefined)):null;phiB=ab?phiEn(s.slice(jB,jA>jB?jA:undefined)):null;
  luong=so(/salary[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);chi=so(/fixed costs?[^0-9]{0,16}([\d.,]+)\s*million\s*(?:a month|\/month|per month)/);
  han=dhHanChu1530(s); /*tuViNhacHan1530*/}
 /*hieuConLacDe2106: only discuss fees/finance when the parent asked about it*/
 var _ngaiL2122=zh?/不敢发言|害羞|自信|课堂发言|不敢说话/.test(s):/shy|confiden|speaking in class|speak in class|speaking up|afraid to speak/.test(s);var _fin2106=(zh?/学费|费用|私立|公立|转学|家教/.test(s):/tuition|school fee|monthly fee|private school|public school|change schools|changing schools|tutor/.test(s))||(ab&&phiA&&phiB&&!_ngaiL2122);/*khachThuLuan2122*/
  if(!_fin2106){
   if(_ngaiL2122)return ngaiLang2122(s,han,ten,zh);
   if(ab)return zh?"<p><b>老师定下：先为"+esc(ten)+"试较轻、能验证的那条路，"+(han?"在"+han+"期限前":"七天内")+"回看。</b>每天记一行：孩子是否更开心、睡得香、愿意做这件事。到了期限仍害怕或没进展，就换另一条路，不要自责。</p><p>论对的迹象：期限前这条路让孩子有看得见的进步，节奏也稳。论错的迹象：期限到了孩子仍紧张或事情停滞，那时另一条路是老师劝你走的路。</p><p>你今天就做的事：选这条路最小的一步，今天就和孩子一起做完。</p>"
    :"<p><b>The teacher settles it: try the lighter, checkable path first for "+esc(ten)+", and look again "+(han?"before the "+han+" deadline":"within seven days")+".</b> Write one line each day: is your child happier, sleeping well, and willing to do it? If by then your child is still afraid or nothing moves, switch paths without blaming yourself.</p><p>Sign the reading is right: by the deadline this path gives your child a visible result and a steady rhythm. Sign it is wrong: the deadline passes and your child stays tense or things stand still; then the other path is the one the teacher advises.</p><p>What you do today: choose the smallest step of this path and do it with your child today.</p>";
   return zh?"<p>关于"+esc(ten)+"你刚说的事：老师听清了这件事，你还不用马上做大决定。接下来七天和孩子一起做一件小而能验证的事，记下孩子的反应，再用真实情况回看，然后才换方法。</p><p>论对的迹象：七天内孩子更配合、睡得香，你担心的事看得见地变轻。论错的迹象：七天过去孩子更紧张、害怕，或事情更重，那时你停下现在的做法，把情况说得更清楚，老师再陪你重新算。</p>"
    :"<p>About "+esc(ten)+" and what you just told: the teacher has heard that matter, and you do not need a big decision yet. Over the next seven days do one small, checkable thing with your child, note how your child responds, then judge by real life before changing approach.</p><p>Sign it is working: within seven days your child cooperates more, sleeps well, and the worry visibly lightens. Sign to change approach: seven days pass and your child grows more tense or afraid, or the matter gets heavier; then stop the current way and tell the teacher more clearly so we can reckon again together.</p>";
  }
 if(!ab)return zh?"<p>关于"+esc(ten)+"这件事：先不要转学、不要交大额费用，直到你看清退费条件、孩子也试过新环境；写下每月费用、答复期限和停下来的条件，再做决定。</p>"
  :"<p>About "+esc(ten)+": do not change schools or pay a large fee yet, until you have seen the refund terms clearly and your child has tried the new place; write down the monthly fee, the reply deadline and the stopping condition, then decide.</p>";
 var tinh="",chot="B",lyDo=zh?"老师先为孩子守稳节奏，换学习环境对孩子是大事":"the teacher keeps a steady rhythm for your child first; changing schools is a big thing for a child";
 if(danh&&phiA){var thangDu=danh/phiA;
  tinh=zh?" 你存了"+fmtL(danh)+"万，方案A每月花"+fmtL(phiA)+"万"+(phiB?"，方案B每月花"+fmtL(phiB)+"万，相差"+fmtL(phiA-phiB)+"万/月，即一年"+fmtL((phiA-phiB)*12)+"万":"")+"，你的积蓄够约"+fmtL(thangDu)+"个月方案A。"
   :" You have saved "+fmtL(danh)+" million; option A costs "+fmtL(phiA)+" million a month"+(phiB?", option B costs "+fmtL(phiB)+" million a month, a difference of "+fmtL(phiA-phiB)+" million a month, "+fmtL((phiA-phiB)*12)+" million a year":"")+"; your savings cover about "+fmtL(thangDu)+" months of option A.";
  if(luong&&chi)tinh+=zh?" 工资"+fmtL(luong)+"万/月减固定支出"+fmtL(chi)+"万还剩"+fmtL(luong-chi)+"万，走方案A每月余"+fmtL(luong-chi-phiA)+"万"+(phiB?"，走方案B每月余"+fmtL(luong-chi-phiB)+"万":"")+"（未算其他支出）。"
   :" Salary "+fmtL(luong)+" million a month minus fixed costs "+fmtL(chi)+" million leaves "+fmtL(luong-chi)+" million; option A leaves "+fmtL(luong-chi-phiA)+" million a month"+(phiB?", option B leaves "+fmtL(luong-chi-phiB)+" million a month":"")+" before other costs.";
  if(danh>=phiA*24){chot="A";lyDo=zh?"你的积蓄够两年方案A，孩子不会因费用中途转学":"your savings cover two years of option A, so your child will not have to change schools mid-way over fees";}
  else{chot="B";lyDo=zh?"你的积蓄不够两年方案A，孩子容易因费用中途转学，那比学校好一点更沉重":"your savings do not cover two years of option A; a mid-way change of school over fees would weigh more than a slightly better school";}
 }else if(phiA&&phiB){tinh=zh?" 方案A每月花"+fmtL(phiA)+"万，方案B每月花"+fmtL(phiB)+"万，相差"+fmtL(phiA-phiB)+"万/月，即一年"+fmtL((phiA-phiB)*12)+"万。"
  :" Option A costs "+fmtL(phiA)+" million a month, option B "+fmtL(phiB)+" million a month, a difference of "+fmtL(phiA-phiB)+" million a month, "+fmtL((phiA-phiB)*12)+" million a year.";
  lyDo=zh?"你还没说积蓄多少，老师算不了孩子能走方案A多久":"you have not told your savings yet, so the teacher cannot reckon how long option A can run";}
 var doi=chot==="B"?(zh?"只有当新学校写明至少十二个月费用不变、退学退费条件，且孩子试学后仍开心、睡得香，老师才改选方案A。":"The teacher switches to option A only when the new school states in writing a fee fixed for at least twelve months and refund terms if your child leaves, and your child tries it and stays happy and sleeps well.")
  :(zh?"若费用被要求上涨、没有退费条件，或孩子试学后怕上学、长期失眠，老师立刻改选方案B。":"The teacher switches back to option B at once if the fee is pushed up, there are no refund terms, or your child tries it and fears school or cannot sleep for long.");
 var moc=han?(zh?"在"+han+"期限前":"before the "+han+" deadline"):(zh?"在接下来七天内":"within the next seven days");
 var dau=chot==="B"
  ?(zh?"论对的迹象："+moc+"，方案A一方还没写明至少十二个月费用不变和退费条件，或孩子试学还不开心、睡不香，那么守方案B是对的。论错的迹象："+moc+"，方案A一方拿齐费用与退费文书，孩子试学仍开心、睡得香，那时老师改选方案A，你不要硬守方案B。"
    :"Sign the reading is right: "+moc+", the option A side has not stated a twelve-month fixed fee and refund terms in writing, or your child did not enjoy the trial or sleep well; holding option B is right. Sign the reading is wrong: "+moc+", the option A side produces the fee and refund papers and your child stays happy and sleeps well; then the teacher switches to option A, do not cling to option B.")
  :(zh?"论对的迹象："+moc+"，方案A一方拿出写明每月费用、期限和退费条件的文书，孩子参观或试学仍开心。论错的迹象："+moc+"费用仍只是口头、被催一次交一整年，或孩子一提新学校就怕、哭、失眠；那时你停下来告诉老师，不要急着交表。"
    :"Sign the reading is right: "+moc+", the option A side produces papers stating the monthly fee, the term and refund terms, and your child stays happy on a visit or trial. Sign the reading is wrong: "+moc+" the fee is still only spoken words, you are pressed to pay a whole year at once, or your child fears, cries or cannot sleep at the mention of the new place; then stop and tell the teacher, do not rush the application.");
 var viec=zh?"<p>你"+moc+"要做的事：向方案A一方要写明每月费用、保费期限和退费条件的文书；带"+esc(ten)+"参观或试学一节；把两条路每月剩下的钱重算一遍；这些没齐之前，你守方案"+chot+"，不交表。</p><p>老师问你："+moc+"，什么让你最难开口说守方案"+chot+"？</p>"
  :"<p>What you do "+moc+": ask the option A side for a written statement of the monthly fee, how long it is held, and refund terms; take "+esc(ten)+" for a visit or a trial session; reckon again what remains each month on both paths; until all that is in hand, hold option "+chot+" and do not submit the application.</p><p>The teacher asks you: "+moc+", what makes it hardest to say you are holding option "+chot+"?</p>";
 return (zh?"<p><b>老师定下：你先为"+esc(ten)+"选方案"+chot+"。</b>":"<p><b>The teacher settles it: choose option "+chot+" first for "+esc(ten)+".</b>")+tinh+(zh?" 老师这样定，因为":" The teacher settles it this way because ")+lyDo+(zh?"。":" . ")+doi+"</p><p>"+dau+"</p>"+viec;}
function hocNuoiLang1443(y){var tuoi=vnYear1400()-y;var zh=zh1443();var hoc,nuoi;
 if(tuoi<6){hoc=zh?"这个年纪孩子在玩耍、听故事和模仿大人中学习；不要催孩子早学认字，每晚陪孩子读故事，夸孩子刚做到的具体事":"at this age your child learns through play, stories and copying grown-ups; do not push early letter study, read together each evening and praise the exact thing your child just managed";
  nuoi=zh?"保持吃睡规律，让孩子在户外玩，答应的事要做到":"keep meals and sleep regular, let your child play outdoors, and keep every promise you make";}
 else if(tuoi<12){hoc=zh?"这个年纪孩子需要每天一点点的学习节奏、被夸到具体事上、和真实的朋友玩；拿孩子和别人比只会让孩子收起来":"at this age your child needs a small daily study rhythm, praise for specific things, and real friends to play with; comparing your child with others only makes them close up";
  nuoi=zh?"让孩子睡够、在户外活动、固定做一件小家务，并对孩子守信":"let your child sleep enough, move outdoors, keep one small fixed chore, and keep your promises";}
 else{hoc=zh?"这个年纪孩子需要意见被尊重、自己安排学习时间，并有一门真正喜欢的科目或事去追；用和同学比分数来逼，只会让孩子离家更远":"at this age your child needs their opinions respected, to arrange their own study time, and one subject or pursuit they truly love; forcing marks by comparison with classmates only pushes them away from home";
  nuoi=zh?"先听孩子把话说完再劝，保持睡眠和手机有度，并对孩子守信":"hear your child out before advising, keep sleep and phone time in measure, and keep your promises";}
 return zh?"<p>关于学习："+hoc+"。</p><p>关于养育：老师只说气质和陪伴方式，不谈孩子的感情或钱财；"+nuoi+"。</p>"
  :"<p>About learning: "+hoc+".</p><p>About raising: the teacher speaks only of temperament and how to walk alongside, not of a child's feelings or money; "+nuoi+".</p>";}
function kiemLang1443(t){var zh=zh1443();
 var en={19:"Clear check: that year you moved home, changed school or studies, or first earned and managed money of your own. If none of those three happened, tap Not true; do not spare the teacher.",
 26:"Clear check: that year you took or left a job, signed a money commitment, or married or got engaged. If nothing like that happened, tap Not true; do not spare the teacher.",
 33:"Clear check: that year you spent a large sum worth many months of salary, changed work direction, or stood up to carry a big family matter. If nothing like that happened, tap Not true; do not spare the teacher.",
 41:"Clear check: that year you had to slow down for your own health or your parents', or rearranged home and money after a clear upheaval. If nothing like that happened, tap Not true; do not spare the teacher."};
 var zhM={19:"清楚的核对标志：那一年你搬了家、换了学校或学业，或第一次自己挣钱、自己管一笔钱。这三样都没有，就点“不属实”，不要顾及老师面子。",
 26:"清楚的核对标志：那一年你接下或辞掉一份工作、签了金钱承诺，或结婚、订婚。没有这样的事，就点“不属实”，不要顾及老师面子。",
 33:"清楚的核对标志：那一年你花了一笔相当于好几个月工资的大钱、换了工作方向，或站出来扛起家里一件大事。没有这样的事，就点“不属实”，不要顾及老师面子。",
 41:"清楚的核对标志：那一年你因自己或父母的健康不得不慢下来，或在一场清楚的变故后重新安排家和钱。没有这样的事，就点“不属实”，不要顾及老师面子。"};
 return (zh?zhM:en)[t]||(zh?"清楚的核对标志：那一年你的人生因一件具体的事明显转了向。没有这样的事，就点“不属实”，不要顾及老师面子。":"Clear check: that year your life visibly changed direction through one concrete event. If nothing like that happened, tap Not true; do not spare the teacher.");}
function tongKetLang1443(daCham,y,g,nam){var tong=0,dung=0;nam.forEach(function(n){var c=daCham[y+":"+g+":"+n];if(c!==0&&c!==1)c=daCham[y+":"+n];if(c===0||c===1){tong++;if(c===1)dung++;}});var zh=zh1443();
 if(!tong)return zh?'<p id="tong2238">你为每个年份点“属实”或“不属实”，老师就在这里总结。标记只留在这台机器上，不发送到任何地方，所以后面的论断不会因这个标记更贴合；你的真实生活仍是最准的尺子。</p>'
  :'<p id="tong2238">Tap True or Not true for each milestone year and the teacher will sum up right here. The marks stay on this device only and are sent nowhere, so later readings do not fit you better because of them; your real life is still the truest measure.</p>';
 return zh?'<p id="tong2238">到现在你已核对'+tong+'/'+nam.length+'个年份，其中'+dung+'年属实。标记只留在这台机器上，不发送到任何地方，所以后面的论断不会因这个标记更贴合；你的真实生活仍是最准的尺子，属实得少，就更信真实生活、少信老师的话。</p>'
  :'<p id="tong2238">So far you have checked '+tong+'/'+nam.length+' milestone years, '+dung+' of them true. The marks stay on this device only and are sent nowhere, so later readings do not fit you better because of them; your real life is still the truest measure, and if few ring true, trust your real life over the teacher\u2019s words.</p>';}
function errLang1443(kind,extra){var zh=zh1443();
 if(kind==="ns")return zh?"请填写1920年到今年之间的出生年份。未来的出生年份老师还看不了。":"Please enter a birth year from 1920 to this year. A birth year in the future cannot be read yet.";
 if(kind==="gioi")return zh?"请选择男或女，男女的流年星不同。":"Please choose Male or Female; the year star differs for men and women.";
 if(kind==="be")return zh?"请填写孩子"+extra+"年到今年之间的出生年份。还没出生的孩子老师还看不了。":"Please enter your child's birth year from "+extra+" to this year. A child not yet born cannot be read yet.";
 if(kind==="homNs")return zh?"你填的出生年份不对。请填1920年到今年之间的年份，或留空也可以看。":"The birth year you entered is not right. Enter a year from 1920 to this year, or leave it empty and still read.";
 return "";}
function vanLang1443(){var ke=keGate2158("van");if(ke===null)return;var y=namSinh("ns"),g=gioiTinh();var zh=zh1443();
 if(!y||!g){showErr((!y?errLang1443("ns")+" ":"")+(!g?errLang1443("gioi"):""),!y?"ns":"name:gioi");
  if(!y&&!g)document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});return;}
 if(y>2009){show("kq",zh?'<p>这个出生年份是孩子的。老师在<a href="tu-vi-cho-con">读懂你的孩子</a>里看孩子，请到那边填孩子的名字。</p>':'<p>That birth year belongs to a child. The teacher reads children under <a href="tu-vi-cho-con">Understanding your child</a>; go there and enter your child\u2019s name.</p>');return;}
 var t=tuoiMu(y),sao=saoL(y,2027,g==="nu"),kl=kimLau(t),tt=tamTai(y,2027);
 var than=zh?"<h2>你的2027年</h2><p>你属"+ccL(y)+"，命属"+menhL(y)+"。2027年你虚岁"+t+"岁，流年星是"+sao+"（这个名字你不用记，老师只用它看这一年的节奏）。</p>"
   :"<h2>Your year 2027</h2><p>You are "+ccL(y)+", of the "+menhL(y)+" element. In 2027 you are "+t+" by the traditional count that includes your birth year, and your year star is "+sao+" (a name you need not remember; the teacher uses it only to judge the year's rhythm).</p>";
 than+=kl?(zh?"<p>今年你犯金楼。婚嫁、建房要格外慎重，或借年岁，或等更从容的一年。</p>":"<p>This year you meet Kim Lau. For weddings and building a house, weigh carefully, borrow another age, or wait for a calmer year.</p>")
   :(zh?"<p>今年你不犯金楼。老师不会只凭这一条催你做大事；你的具体事仍看下面的钱和文书。</p>":"<p>This year you do not meet Kim Lau. The teacher will not use this sign alone to push you into a big matter; your own affair is still judged by the money and papers below.</p>");
 than+=tt?(zh?"<p>2027年在你年龄的三灾三年之内。老师劝你守稳节奏：不急着扩张、不大额借出、出行小心、保持健康平稳。</p>":"<p>2027 falls inside the three Tam Tai years of your age. The teacher advises a steady rhythm: do not rush to expand, do not lend large sums, travel carefully, keep your health even.</p>")
   :(zh?"<p>2027年你不犯三灾。老师也不会只凭这一条催你前进；依据和文书清楚的事就做，还模糊的事就再等迹象。</p>":"<p>In 2027 you do not meet Tam Tai. The teacher will not use this sign alone to push you forward either; do what has clear grounds and papers, and let what is still hazy wait for more signs.</p>");
 than+=ke+(ke?(zh?"<p>2027年的节点老师系在你上面说的事上：文书和改选条件没齐之前不转钱，哪怕你的年运不差。</p>":"<p>The teacher ties the 2027 milestone to the matter you told above: until the papers and switching conditions are complete, transfer no money, even if your year sign is not bad.</p>")
   :(zh?"<p>老师建议的节点：年初三个月守钱守力，年中回看未完的事，年末再算下一件大事。</p>":"<p>The milestone the teacher suggests: the first three months keep your money and strength, mid-year review what is unfinished, and only at year's end reckon the next big matter.</p>"));
 show("kq",khung(zh?"新年将近，你想先知道路怎么走，心里少些摇晃，老师懂。":"A new year is coming and you want to know the road ahead so your heart sways less; the teacher understands.",than));}
function choConLang1443(){var ten=(document.getElementById("ten").value.trim()||(zh1443()?"孩子":"your child")).slice(0,40);
 var ke=keGate2218(ten);if(ke===null)return;var y=namSinh("ns"),tu=vnYear1400()-16;var zh=zh1443();
 if(!y||y<tu){showErr(errLang1443("be",tu),"ns");return;}
 var khi=(zh?{"Kim":"清楚、喜欢规矩、适合细致的事","Thủy":"敏感、想象力丰富、在听和讲故事中学习","Hỏa":"敏捷、热情、需要活动来释放精力","Thổ":"沉稳、坚韧、有规律时学得好","Mộc":"爱探索、心地善良、在真实体验中学习"}
   :{"Kim":"clear and fond of order, suited to careful, detailed work","Thủy":"sensitive and full of imagination, learning by listening and stories","Hỏa":"quick and warm, needing movement to spend energy","Thổ":"slow and steady, enduring, learning well with a regular rhythm","Mộc":"eager to explore, kind-hearted, learning through real experience"})[menhNam(y)];
 var than=zh?"<h2>关于"+esc(ten)+"</h2><p>"+esc(ten)+"属"+ccL(y)+"，命属"+menhL(y)+"。孩子最突出的气质是"+khi+"。</p>"
   :"<h2>About "+esc(ten)+"</h2><p>"+esc(ten)+" is "+ccL(y)+", of the "+menhL(y)+" element. Your child's strongest temperament is "+khi+".</p>";
 than+=hocNuoiLang1443(y)+ke+(ke?(zh?"<p>近的节点：照老师上面说的去做，记下孩子真实的反应，再回看，然后才换方法。</p>":"<p>A near milestone: do what the teacher advised above, note your child's real response, then look again before changing approach.</p>"):(zh?"<p>近的节点：接下来一个月，选一个小习惯每天和孩子一起做，再看孩子有什么变化。</p>":"<p>A near milestone: over the next month, choose one small habit to do with your child every day, then watch how your child changes.</p>"));/*khachThuLuan2122*/
 show("kq",khung(zh?"做父母的，都想早点读懂孩子，好用对的方式去爱。":"Every parent wants to understand their child early, to love in the right way.",than));}
function homNayLang1443(){var ke=keGate2158("hom");if(ke===null)return;var y=namSinh("ns");var zh=zh1443();
 var raw=document.getElementById("ns").value.trim();
 if(raw&&!y){showErr(errLang1443("homNs"),"ns");return;}
 var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));
 var am=solar2lunar(now.getDate(),now.getMonth()+1,now.getFullYear());
 var day=jd(now.getDate(),now.getMonth()+1,now.getFullYear());
 var be=!!y&&vnYear1400()-y<18;
 var nen,kieng;
 if(zh){nen=be?["见亲人、说和气话","学一小件事、读几页书","整理学习角、丢掉不用的东西","轻轻散步、在户外玩一会儿","比平常早睡"]:["见亲人、说和气话","办已准备好的文书","整理工作角、丢掉不用的东西","学一小件事、读几页书","轻轻散步、比平常早睡"];
  kieng=be?["对家里人说重话","连续多夜熬夜","不吃正餐、用甜饮料代替水","生气时立刻做决定"]:["怒气中决定大事","没弄清依据就借钱","对家里人说重话","连续多夜熬夜"];}
 else{nen=be?["meet family and speak kindly","learn one small thing, read a few pages","tidy your study corner, let go of what you do not use","walk gently, play outdoors a while","sleep earlier than usual"]:["meet family and speak kindly","do the paperwork you have prepared well","tidy your work corner, let go of what you do not use","learn one small thing, read a few pages","walk gently, sleep earlier than usual"];
  kieng=be?["speak harshly to family","stay up late many nights running","skip meals, drink sweet drinks instead of water","decide at once while angry"]:["decide a big matter while angry","lend money without clear grounds","speak harshly to family","stay up late many nights running"];}
 var i=Math.abs(day)%nen.length,j=Math.abs(day+2)%kieng.length;
 var chi=((day+1)%12+12)%12;var gioList=HOANGDAO[chi%6].map(function(k){return (zh?CHI_ZH[k]+"时（"+GIO[k][1]+"点）":CHI_EN[k]+" hour ("+GIO[k][1]+")");}).join(zh?"、":", ");
 var than=zh?"<h2>你的今天</h2><p>今天是"+now.getDate()+"/"+(now.getMonth()+1)+"/"+now.getFullYear()+"，即农历"+am.m+"月"+am.d+"日"+(am.leap?"（闰月）":"")+"。</p><p>今天的吉时："+gioList+"。重要的事安排在这些时辰，心里更安。</p>"
   :"<h2>Your day today</h2><p>Today is "+now.getDate()+"/"+(now.getMonth()+1)+"/"+now.getFullYear()+", the "+am.d+" of lunar month "+am.m+(am.leap?" (leap month)":"")+".</p><p>Good hours today: "+gioList+". Place important matters in these hours and your heart sits calmer.</p>";
 if(y)than+=zh?"<p>你属"+ccL(y)+"，命属"+menhL(y)+"。</p>":"<p>You are "+ccL(y)+", of the "+menhL(y)+" element.</p>";
 than+=ke?(zh?"<p>今天宜做：核对你下面说的事的文书和金额，先不签、不转钱。今天宜避：在文书还只是口头时决定大事。</p>":"<p>Do today: check the papers and amounts of the matter you told below; do not sign or transfer money yet. Avoid today: deciding a big matter while the papers are still only spoken words.</p>")
   :(zh?"<p>今天宜做："+nen[i]+"。今天宜避："+kieng[j]+"。</p>":"<p>Do today: "+nen[i]+". Avoid today: "+kieng[j]+".</p>");
 than+=ke+(zh?"<p>今晚问自己：今天宜做的事，我做到了吗。只一件小事也够了。</p>":"<p>At day's end ask yourself: did I do the thing worth doing today? One small thing is enough.</p>");
 show("kq",khung(y?(zh?"你属"+ccL(y)+"，今天老师专为你的年龄看这一天的节奏。":"You are "+ccL(y)+"; today the teacher reads the day's rhythm for your age in particular.")
   :(zh?"每天睁开眼，你想知道今天往哪个方向走，心里才轻。":"Each morning you open your eyes wanting to know which way to walk today, so your heart feels light."),than));}
function ungNghiemLang1443(){var ke=keGate2238();if(ke===null)return;var y=namSinh("ns"),g=gioiTinh();var zh=zh1443();
 if(!y||!g){showErr((!y?errLang1443("ns")+" ":"")+(!g?errLang1443("gioi"):""),!y?"ns":"name:gioi");
  if(!y&&!g)document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});return;}
 var namNay=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"})).getFullYear();
 var nam=[y+18,y+25,y+32,y+40].filter(function(n){return n<=namNay;});
 if(!nam.length){show("kq",zh?"<p>你还年轻，还没到第一个可核对的年份。等你过了十八岁老师再约，那时核对才有真实生活可比。</p>":"<p>You are still young, not yet at the first milestone year to check. The teacher will meet you after eighteen, when the check has real life to compare against.</p>");return;}
 var html=zh?"<h2>核对已经活过的年份</h2><p>老师为每个节点年份给出判断。你按真实生活点“属实”或“不属实”。你点的标记只留在这台机器上供你重开查看，老师不发送到任何地方。</p>"
   :"<h2>Checking the years you have lived</h2><p>The teacher gives a reading for each milestone year. Tap True or Not true by your real life. Your marks stay on this device only, for you to reopen; the teacher sends them nowhere.</p>";
 html+=ke;
 var daCham={};try{daCham=JSON.parse(localStorage.getItem("dhtl_ung_nghiem")||"{}");if(!daCham||typeof daCham!=="object"||Array.isArray(daCham))daCham={};}catch(e){daCham={};}
 nam.forEach(function(n){var t=n-y+1;
  var dauEn=kimLau(t)?({19:"that year home and money matters easily tangled, and any large sum needed careful reckoning",26:"that year house, wedding or a large sum easily made you weigh long",33:"that year family burdens and money easily piled up at once, and you had to reckon carefully before committing to a large sum",41:"that year family, a loved one's health or money easily needed you to step in, and careful reckoning was called for"}[t]||"that year house, wedding or money matters easily needed careful reckoning")
   :(tamTai(y,n)?"that year easily brought change: a job move, a move of home, or unexpected expense":"that year your rhythm was fairly even, with something new opening");
  var dauZh=kimLau(t)?({19:"那一年家事和钱容易缠在一起，大额支出都要仔细算",26:"那一年房子、婚嫁或一笔大钱容易让你考虑很久",33:"那一年家庭负担和钱容易一齐压来，大额承诺前必须仔细算",41:"那一年家事、亲人健康或钱容易需要你站出来，要仔细算"}[t]||"那一年房子、婚嫁或钱容易要仔细算")
   :(tamTai(y,n)?"那一年容易有变动：换工作、搬家，或意外开支":"那一年节奏比较平稳，有新的事打开");
  var mocEn={19:"The year you stepped out from under the family roof; the teacher sees a move of home, a change of studies, or first managing money yourself.",26:"The year you built your working foundation; the teacher sees a work decision whose effects ran many years on.",33:"The year you carried family and outside work at once; the teacher sees a large expense or a change of work direction.",41:"The year you looked back at the road; the teacher sees health, or your parents, reminding you to slow down and rearrange."}[t]||"That year the teacher sees a clear change of direction in your life.";
  var mocZh={19:"你走出家庭庇护的那一年，老师看到搬家、换学业，或第一次自己管钱的迹象。",26:"你打下职业根基的那一年，老师看到一个影响延续多年的工作决定。",33:"你同时扛起家事和外事的那一年，老师看到一笔大开支或一次工作转向。",41:"你回望来路的那一年，老师看到健康或父母提醒你慢下来、重新安排。"}[t]||"那一年老师看到你人生一个清楚的转向。";
  var chon=daCham[y+":"+g+":"+n];if(chon!==0&&chon!==1)chon=daCham[y+":"+n];
  var st1=chon===1?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"';
  var st0=chon===0?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"';
  html+='<div class="card"><p><strong>'+(zh?n+"年":"Year "+n)+'</strong> ('+(zh?"虚岁"+t+"岁，流年星"+saoL(y,n,g==="nu")+"——那一年的专名，你不用记":"traditional age "+t+", year star "+saoL(y,n,g==="nu")+" — that year's own name, which you need not remember")+'): '+(zh?"老师看到":"the teacher sees ")+(zh?dauZh:dauEn)+(zh?"。":" . ")+(zh?mocZh:mocEn)+" "+kiemLang1443(t)+'</p><p><button type="button" class="btn2"'+st1+' onclick="dot12.cham('+y+','+n+',1,this,\''+g+'\')">'+(zh?"与我的生活属实 · 不扣点":"True to my life · No points taken")+'</button> <button type="button" class="btn2"'+st0+' onclick="dot12.cham('+y+','+n+',0,this,\''+g+'\')">'+(zh?"不属实 · 不扣点":"Not true · No points taken")+'</button></p><p class="cham" aria-live="polite">'+(chon===1?(zh?"老师已记下："+n+"年与你的生活属实。":"The teacher has noted: "+n+" is true to your life."):chon===0?(zh?"老师已记下："+n+"年不属实，这个标记只留在你的机器上，老师不发送到任何地方。":"The teacher has noted: "+n+" is not true; this mark stays on your device only and the teacher sends it nowhere."):"")+'</p></div>';});
 html+=tongKetLang1443(daCham,y,g,nam);
 html+='<p><button type="button" class="btn2" onclick="dot12.xoaUngNghiem(this)">'+(zh?"删除这台机器上的核对标记":"Delete the check marks on this device")+'</button></p>';
 show("kq",khung(zh?"论断只有能和你已活过的真实生活核对，才值得相信。":"A reading is worth trusting only when it can be checked against the real life you have lived.",html));}
function xoaUngLang1443(btn){var zh=zh1443();
 if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent=zh?"你确定吗？再点一次彻底删除":"Are you sure? Tap again to delete for good";
  setTimeout(function(){btn.dataset.sure="";btn.textContent=zh?"删除这台机器上的核对标记":"Delete the check marks on this device";},12000);return;}
 var ok=true;try{localStorage.removeItem("dhtl_ung_nghiem");if(localStorage.getItem("dhtl_ung_nghiem")!=null)ok=false;}catch(e){ok=false;}
 show("kq",ok?(zh?"<p>老师已删除你机器上的核对标记。想再核对，点“核对”按钮。</p>":"<p>The teacher has deleted the check marks on your device. To check again, tap the check button.</p>")
  :(zh?'<p style="color:#B3261E;font-weight:700">老师还删不了这台机器上的核对标记。请过几分钟再试。</p>':'<p style="color:#B3261E;font-weight:700">The teacher could not delete the check marks on this device yet. Please try again in a few minutes.</p>'));}
function chamLang1443(y,n,dung,btn,g){g=(g==="nu")?"nu":"nam";var zh=zh1443();
 var k="dhtl_ung_nghiem",o={},luuOk=true;
 try{o=JSON.parse(localStorage.getItem(k)||"{}");if(!o||typeof o!=="object"||Array.isArray(o))o={};}catch(e){o={};}
 o[y+":"+g+":"+n]=dung;delete o[y+":"+n];
 try{localStorage.setItem(k,JSON.stringify(o));if(localStorage.getItem(k)==null)luuOk=false;}catch(e){luuOk=false;}
 var khoa=Object.keys(o).filter(function(x){return x.indexOf(y+":"+g+":")===0&&(o[x]===0||o[x]===1);});
 var tong=khoa.length,dc=khoa.filter(function(x){return o[x]===1;}).length;
 var bs=btn.closest(".card").querySelectorAll(".btn2");
 bs.forEach(function(b){b.style.outline="";b.style.background="";b.style.color="";b.setAttribute("aria-pressed","false");});
 btn.style.outline="3px solid #A33E22";btn.style.background="#A33E22";btn.style.color="#fff";btn.setAttribute("aria-pressed","true");
 btn.closest(".card").querySelector(".cham").textContent=(dung?(zh?"老师记下："+n+"年与你的生活属实。":"The teacher notes: "+n+" is true to your life.")
   :(zh?"老师记下："+n+"年不属实，这个标记只留在你的机器上，老师不发送到任何地方。":"The teacher notes: "+n+" is not true; this mark stays on your device only and the teacher sends it nowhere."))
  +(luuOk?(zh?" 到现在你已核对"+tong+"年，其中"+dc+"年属实。":" So far you have checked "+tong+" years, "+dc+" of them true.")
   :(zh?" 这台机器不让老师保留这个标记，关掉页面就会消失，请过几分钟再试。":" This device is not letting the teacher keep this mark; closing the page loses it, please try again in a few minutes."));
 var tg=document.getElementById("tong2238");
 if(tg)tg.textContent=zh?"到现在你已核对"+tong+"个节点年份，其中"+dc+"年属实。标记只留在这台机器上，不发送到任何地方，所以后面的论断不会因这个标记更贴合；你的真实生活仍是最准的尺子，属实得少，就更信真实生活、少信老师的话。"
  :"So far you have checked "+tong+" milestone years, "+dc+" of them true. The marks stay on this device only and are sent nowhere, so later readings do not fit you better because of them; your real life is still the truest measure, and if few ring true, trust your real life over the teacher\u2019s words.";}
function checkinZh1443(){var ghiChu=(document.getElementById("ghiChu")||{}).value||"";
 var m=document.querySelector('input[name="cam"]:checked');
 if(!m){showErr("请选择你此刻的感受。");return;}
 var lichSu="";try{var k="dhtl_checkin";var a=JSON.parse(localStorage.getItem(k)||"[]");if(!Array.isArray(a))a=[];
  a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3;});
  var hom=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));
  var homStr=hom.getFullYear()+"-"+String(hom.getMonth()+1).padStart(2,"0")+"-"+String(hom.getDate()).padStart(2,"0");
  a=a.filter(function(x){return x.d!==homStr;});
  var note=ghiChu.trim();if(note.length>200){note=note.slice(0,197);var sp=note.lastIndexOf(" ");if(sp>120)note=note.slice(0,sp);note=note.replace(/[.,;]+$/,"")+"…";}
  a.push({d:homStr,m:m.value,n:note});a=a.slice(-90);localStorage.setItem(k,JSON.stringify(a));
  var tenCam={vui:"开心",yen:"平静",lo:"担忧",buon:"难过",met:"疲惫"};
  lichSu='<p style="color:#173831;font-weight:600">你最近的日子：'+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||esc(x.m))+(x.n?" — "+esc(String(x.n).replace(/\.+$/,"")):"");}).join(" · ")+'。</p><p><button type="button" class="btn2" onclick="dot12.xoaCheckin(this)">删除这台机器上的记录</button></p>';
 }catch(e){lichSu='<p style="color:#B3261E;font-weight:700">老师还存不了你今天的感受，这台机器不让保存。上面的话你仍能看，但关掉页面这一行就没了。请清掉一些旧页面数据，再记一次。</p>';}
 var loi={"vui":"你此刻心里明亮。用一件对身边人的小善事，把这份开心留住。","buon":"老师听见你的难过。你不用立刻撑起来，陪老师慢慢呼吸三轮就好。","lo":"担忧常常显得比事情本身大。写下你最怕的那件事，只处理第一个小步。","met":"你累了。今天让自己早点休息，没做完的事可以等到明天。","yen":"你心里平静，这很珍贵。保持这个节奏，今晚睡够。"}[m.value];
 var ke=keHtmlLang1443(ghiChu,"checkin");
 if(ke)loi="老师听见你刚说的事里的"+({"vui":"开心","yen":"平静","lo":"担忧","buon":"难过","met":"疲惫"}[m.value]||"感受")+"，就在下面专为那件事给你看。";
 show("kq",khung("你停下来看自己的心，这本身已经是善待自己的一步。","<p>"+loi+"</p>"+ke+lichSu+"<p>现在陪老师呼吸：吸气四拍，停两拍，呼气六拍。三轮，肩膀放松。</p><p><button type=\"button\" class=\"btn\" onclick=\"dot12.tho(this)\">陪老师呼吸三轮 · 36秒</button></p><p id=\"tho\" aria-live=\"polite\"></p>"));}
function xoaCheckinZh1443(btn){
 if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent="你确定吗？再点一次彻底删除";
  setTimeout(function(){btn.dataset.sure="";btn.textContent="删除这台机器上的记录";},12000);return;}
 var ok=true;try{localStorage.removeItem("dhtl_checkin");if(localStorage.getItem("dhtl_checkin")!=null)ok=false;}catch(e){ok=false;}
 show("kq",ok?"<p>老师已删除你机器上的感受记录。</p>":'<p style="color:#B3261E;font-weight:700">老师还删不了这台机器上的记录。请过几分钟再试。</p>');}
function thoZh1443(btn){
 if(btn.dataset.tho==="1"){(btn._thoTimers||[]).forEach(clearTimeout);btn.dataset.tho="";btn.textContent="陪老师呼吸三轮 · 36秒";
  document.getElementById("tho").textContent="老师陪你停在这里。想继续呼吸，再点这个按钮。";return;}
 btn.dataset.tho="1";btn.textContent="停止呼吸";var el=document.getElementById("tho");var vong=0;btn._thoTimers=[];
 function hen(fn,ms){btn._thoTimers.push(setTimeout(fn,ms));}
 function vongTho(){if(vong>=3){el.textContent="好了。你的心轻了一点吗？";btn.dataset.tho="";btn.textContent="陪老师呼吸三轮 · 36秒";return;}
  el.textContent="第"+(vong+1)+"轮：吸气…";hen(function(){el.textContent="第"+(vong+1)+"轮：停住…";hen(function(){el.textContent="第"+(vong+1)+"轮：慢慢呼气…";hen(function(){vong++;vongTho();},6000);},2000);},4000);}
 vongTho();}


window.dot12={
van2027:function(){if(LANG1443!=="vi")return vanLang1443();var _ke2158=keGate2158("van");if(_ke2158===null)return;var y=namSinh("ns"),g=gioiTinh();if(!y||!g){showErr((!y?"Con ghi năm sinh từ 1920 đến năm nay giúp thầy nhé. Năm sinh ở tương lai thầy chưa xem được. ":"")+(!g?"Con chọn Nam hoặc Nữ giúp thầy nhé, sao chiếu mệnh của nam và nữ khác nhau.":""),!y?"ns":"name:gioi");if(!y&&!g){document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});}return;}/*kiemKhach1255*/if(y>2009){show("kq","<p>Năm sinh này là của bé. Thầy xem cho bé ở mục <a href=\"tu-vi-cho-con\">Hiểu con của con</a>, con sang đó ghi tên bé giúp thầy nhé.</p>");return;}/*kiemKhach1837*/
 if(_ke2158&&_ke2158.indexOf("data-dh95")>=0){var _r95=dhTheTinhNang95("van",String((document.getElementById("ke2158")||{}).value||""),{y:y,g:g});if(_r95){show("kq",dhCardTinhNang95Html(_r95));return;}} /*tinhNangTren95_0742*/
 var t=tuoiMu(y),sao=saoHan(y,2027,g==="nu"),kl=kimLau(t),tt=tamTai(y,2027);/*kiemKhach1255*/
 var than="<h2>Năm 2027 của con</h2><p>Con tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". Năm 2027 con "+t+" tuổi mụ, tức tuổi tính cả năm sinh, sao chiếu mệnh là "+sao+" (tên gọi riêng con không cần nhớ) — "+({"La Hầu":"năm này thầy dặn con giữ lời nói và giấy tờ cho chặt, việc chưa rõ thì chưa ký","Thổ Tú":"năm này nhịp việc chậm mà chắc, con làm từng việc nhỏ cho xong hẳn","Thủy Diệu":"năm này việc tiền bạc cần ghi rõ từng khoản, khoản nào chưa rõ con chưa chuyển","Thái Bạch":"năm này con giữ tiền dự phòng trước, việc lớn chỉ làm khi giấy tờ đã đủ","Thái Dương":"năm này việc rõ ràng, có giấy tờ thì con tiến được, việc nói miệng thì chờ","Vân Hán":"năm này con tránh quyết việc lớn khi đang nóng, hẹn gì cũng ghi lại","Kế Đô":"năm này con đi chậm và kiểm kỹ, một việc chắc còn hơn ba việc vội","Thái Âm":"năm này con giữ nhịp đều và giữ tiền dự phòng, việc lớn xét giấy tờ trước","Mộc Đức":"năm này nhịp việc có chỗ mở, nhưng thầy vẫn xét giấy tờ và số tiền thật của con ở dưới"}[sao]||"thầy dùng dấu năm này để xét nhịp năm của con")+".</p>"/*doiD95*//*khachThuLuan0518*/
 +(kl?"<p>Năm này con phạm Kim Lâu, tức dấu năm người xưa hay kiêng việc cưới hỏi, dựng nhà. Việc cưới hỏi, dựng nhà, con nên cân nhắc kỹ, hoặc mượn tuổi, hoặc chờ năm khác thong thả hơn.</p>":"<p>Năm này con không phạm Kim Lâu, tức không vướng dấu năm người xưa hay kiêng việc cưới hỏi, dựng nhà. Thầy không lấy riêng dấu này để giục con làm việc lớn; việc cụ thể của con vẫn xét tiền và giấy tờ ở dưới.</p>"/*khachThuLuan0518*/)
 +(tt?"<p>Năm 2027 nằm trong ba năm Tam Tai của tuổi con, tức ba năm người xưa khuyên đi chậm, giữ của. Thầy khuyên con giữ nhịp chắc: không vội mở rộng, không cho vay lớn khi giấy tờ chưa rõ, và giữ khoản dự phòng nguyên như đã tính ở dưới.</p>"/*doiD95*/:"<p>Năm 2027 con không vướng Tam Tai, tức không nằm trong ba năm người xưa khuyên đi chậm, giữ của. Thầy cũng không lấy riêng dấu này để giục con tiến; việc nào đã rõ căn cứ và giấy tờ thì làm, việc nào còn mờ thì chờ thêm dấu hiệu.</p>"/*khachThuLuan0518*/)
 +_ke2158+(_ke2158?"<p>Mốc năm 2027 thầy neo vào việc con kể ở trên: chưa đủ giấy tờ và điều kiện đổi chốt thì chưa chuyển tiền, dù dấu năm của con không xấu.</p>":"<p>Mốc thầy gợi ý: ba tháng đầu năm giữ tiền và giữ sức, giữa năm xem lại việc đang dở, cuối năm mới tính việc lớn tiếp theo.</p>");/*khachThuLuan0518*/
 show("kq",khung("Năm mới sắp tới, con muốn biết trước đường đi để lòng đỡ chông chênh, thầy hiểu.",than));},
choCon:function(){if(LANG1443!=="vi")return choConLang1443();var _ten2218=(document.getElementById("ten").value.trim()||"Bé").slice(0,40);var _ke2218=keGate2218(_ten2218);if(_ke2218===null)return;var y=namSinh("ns"),_tu1922=vnYear1400()-16;/*kiemKhach1922: moc nam be tinh tu nam Viet Nam, khong ghi cung 2010*/if(!y||y<_tu1922){showErr("Con ghi năm sinh của bé từ "+_tu1922+" đến năm nay giúp thầy nhé. Bé chưa sinh thầy chưa xem được.","ns");return;}
 var ten=(document.getElementById("ten").value.trim()||"Bé").slice(0,40);/*kiemKhach1606: ten be dai qua cat 40 ky tu, loi luan khong tran*/
 var khi={"Kim":"rõ ràng, thích quy củ, hợp việc tỉ mỉ","Thủy":"nhạy cảm, giàu tưởng tượng, học qua nghe và kể chuyện","Hỏa":"nhanh nhẹn, nhiệt tình, cần vận động để xả năng lượng","Thổ":"chậm chắc, bền bỉ, học tốt khi có nếp đều","Mộc":"ham khám phá, thương người, học qua trải nghiệm thật"}[menhNam(y)];
 if(_ke2218&&_ke2218.indexOf("data-dh95")>=0){var _r95=dhTheTinhNang95("hieucon",String((document.getElementById("ke2218")||{}).value||""),{tenBe:ten,y:y});if(_r95){show("kq",dhCardTinhNang95Html(_r95));return;}} /*tinhNangTren95_0742*/
 var than="<h2>Về "+esc(ten)+"</h2><p>"+esc(ten)+" tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+". Khí chất nổi bật của bé là "+khi+".</p>"
 +hocNuoi2218(y)
 +choConTuongHop95(ten,y,(document.getElementById("ke2218")||{}).value||"")/*doiE95*/
 +_ke2218
 +(_ke2218?"<p>Mốc gần: con làm đúng việc thầy vừa dặn ở trên, ghi lại kết quả thật của bé, rồi nhìn lại trước khi đổi cách.</p>":"<p>Mốc gần: trong một tháng tới, con chọn một thói quen nhỏ làm cùng bé mỗi ngày, rồi nhìn xem bé thay đổi ra sao.</p>");/*khachThuLuan2122*/
 show("kq",khung("Làm cha mẹ, ai cũng muốn hiểu bé sớm để thương cho đúng cách.",than));},
homNay:function(){if(LANG1443!=="vi")return homNayLang1443();var _ke2158=keGate2158("hom");if(_ke2158===null)return;var y=namSinh("ns");var raw=document.getElementById("ns").value.trim();if(raw&&!y){showErr("Năm sinh con ghi chưa đúng. Con ghi năm từ 1920 đến năm nay, hoặc để trống cũng xem được nhé.","ns");return;}/*kiemKhach1837*/if(_ke2158&&_ke2158.indexOf("data-dh95")>=0){var _r95=dhTheTinhNang95("hom",String((document.getElementById("ke2158")||{}).value||""),{y:y});if(_r95){show("kq",dhCardTinhNang95Html(_r95));return;}} /*tinhNangTren95_0742*/
var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));/*kiemKhach1255: ngay hom nay theo gio Viet Nam, khong theo mui gio may khach*/var am=solar2lunar(now.getDate(),now.getMonth()+1,now.getFullYear());
 var day=jd(now.getDate(),now.getMonth()+1,now.getFullYear());
 var _be1922=!!y&&vnYear1400()-y<18;/*kiemKhach1922: duoi 18 khong khuyen viec tien bac/giay to cua nguoi lon*/
 var nen=_be1922?["gặp người thân, nói lời hòa nhã","học một điều nhỏ, đọc vài trang sách","dọn góc học tập, bỏ thứ không dùng","đi bộ nhẹ, chơi ngoài trời một lúc","ngủ sớm hơn thường lệ"]:["gặp người thân, nói lời hòa nhã","làm việc giấy tờ đã chuẩn bị kỹ","dọn dẹp góc làm việc, bỏ thứ không dùng","học một điều nhỏ, đọc vài trang sách","đi bộ nhẹ, ngủ sớm hơn thường lệ"];
 var kieng=_be1922?["nói lời nặng với người trong nhà","thức khuya kéo dài nhiều đêm","bỏ bữa, uống nước ngọt thay nước lọc","giận dỗi rồi quyết ngay khi đang nóng"]:["quyết việc lớn khi đang nóng giận","cho vay tiền chưa rõ căn cứ","nói lời nặng với người trong nhà","thức khuya kéo dài nhiều đêm"];
 var i=Math.abs(day)%nen.length,j=Math.abs(day+2)%kieng.length;
 var than="<h2>Hôm nay của con</h2><p>Hôm nay ngày "+now.getDate()+"/"+(now.getMonth()+1)+"/"+now.getFullYear()+", tức ngày "+am.d+" tháng "+am.m+(am.leap?" nhuận":"")+" âm lịch.</p>"
 +"<p>Giờ đẹp trong ngày: "+gioDep(day)+". Giờ đẹp là những khung giờ người xưa coi là thuận để mở lời và kiểm giấy. Con xếp việc kiểm giấy tờ và nhắn hỏi phía bên kia vào một giờ trong các giờ này, làm xong ghi lại kết quả ngay hôm nay để cuối ngày đối chiếu.</p>"/*doiD95*/
 +(y?"<p>Con tuổi "+canChiNam(y)+", mệnh "+menhNam(y)+" — "+({"Kim":"nhịp ngày hợp việc rõ ràng, giấy tờ mạch lạc","Thủy":"nhịp ngày hợp lắng nghe và hỏi cho rõ trước khi quyết","Hỏa":"nhịp ngày dễ nóng, con càng nên ghi điều đã hẹn ra giấy","Thổ":"nhịp ngày hợp việc chậm chắc, kiểm từng khoản một","Mộc":"nhịp ngày hợp mở lời và hỏi thêm một người tin cậy"}[menhNam(y)]||"thầy xét nhịp ngày theo tuổi của con")+".</p>":"")/*doiD95*/
 +(_ke2158&&/góp vốn|góp tiền|đầu tư|vay|ký hợp đồng|chuyển tiền|hợp đồng|triệu/.test(dhBoPhuDinhTien0457(String((document.getElementById("ke2158")||{}).value||"").toLowerCase()))?"<p>Việc nên làm hôm nay: kiểm giấy tờ và số tiền của việc con kể ở dưới, chưa ký và chưa chuyển tiền. Việc nên kiêng: quyết việc lớn khi giấy tờ còn nói miệng.</p>" /*tuViLacDe2144*/:"<p>Việc nên làm hôm nay: "+nen[i]+". Việc nên kiêng: "+kieng[j]+".</p>")/*khachThuLuan0518*/
 +_ke2158+"<p>Cuối ngày con tự hỏi: hôm nay con đã làm được điều nên làm chưa. Chỉ một điều nhỏ thôi cũng đủ.</p>";
 show("kq",khung(y?("Con tuổi "+canChiNam(y)+", hôm nay thầy xem riêng nhịp ngày cho tuổi của con."):"Mỗi sáng mở mắt, con muốn biết hôm nay nên đi hướng nào cho nhẹ lòng.",than));/*kiemKhach0945*/},
ungNghiem:function(){if(LANG1443!=="vi")return ungNghiemLang1443();var _ke2238=keGate2238();if(_ke2238===null)return;var y=namSinh("ns"),g=gioiTinh();if(!y||!g){showErr((!y?"Con ghi năm sinh từ 1920 đến năm nay giúp thầy nhé. ":"")+(!g?"Con chọn Nam hoặc Nữ giúp thầy nhé, sao chiếu mệnh của nam và nữ khác nhau.":""),!y?"ns":"name:gioi");if(!y&&!g){document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.style.outline="3px solid #B3261E";r.setAttribute("aria-invalid","true");});}return;}/*kiemKhach1255*/
 var _namNay1454=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"})).getFullYear();/*kiemKhach1454: moc da song theo nam Viet Nam, khong chot 2027*/var nam=[y+18,y+25,y+32,y+40].filter(function(n){return n<=_namNay1454;});if(!nam.length){show("kq","<p>Con còn trẻ, chưa tới năm mốc đầu tiên để đối chiếu. Thầy hẹn con khi qua tuổi mười tám, lúc đó lời đối chiếu mới có đời thật để so.</p>");return;}/*kiemKhach1837*/
 var html="<h2>Đối chiếu những năm đã sống</h2><p>Thầy nêu nhận định cho từng năm mốc. Con bấm Đúng hoặc Chưa đúng theo đời thật của con. Dấu con bấm chỉ giữ trên máy này để con mở lại xem, thầy không gửi đi đâu cả.</p>"+_ke2238;/*kiemKhach1748 khachThuLuan2238*/
 var daCham={};try{daCham=JSON.parse(localStorage.getItem("dhtl_ung_nghiem")||"{}");if(!daCham||typeof daCham!=="object"||Array.isArray(daCham))daCham={};}catch(e){daCham={};}/*kiemKhach1606: du lieu giu tren may sai kieu khong lam vo nut Doi chieu*/
 if(_ke2238&&_ke2238.indexOf("data-dh95")>=0){var _nam95=nam.map(function(n){return{n:n,t:n-y+1};});var _tong95=0,_dung95=0;nam.forEach(function(n){var _c95=daCham[y+":"+g+":"+n];if(_c95!==0&&_c95!==1)_c95=daCham[y+":"+n];if(_c95===0||_c95===1){_tong95++;if(_c95===1)_dung95++;}});try{window.__dh95Doi=dhTheTinhNang95("doi",String((document.getElementById("ke2238")||{}).value||""),{y:y,g:g,nam:_nam95,daCham:{tong:_tong95,dung:_dung95}});}catch(e){window.__dh95Doi=null;}} /*tinhNangTren95_0742*/
 nam.forEach(function(n){var t=n-y+1;  var dau="";var moc="";/*doiD95: mot dau kiem chung duy nhat moi nam, bo hai nhan dinh chung*/
  var chon=daCham[y+":"+g+":"+n];if(chon!==0&&chon!==1)chon=daCham[y+":"+n];/*kiemKhach1652: dau gan theo nam sinh + gioi tinh, khoa cu doc du phong*/var _c1652=chon,/*kiemKhach2320: dau gan theo nam sinh, doi nam sinh khong lan dau tuoi khac*/st1=chon===1?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"',st0=chon===0?' style="background:#A33E22;color:#fff;outline:3px solid #A33E22" aria-pressed="true"':' aria-pressed="false"';
  html+='<div class="card"><p><strong>Năm '+n+'</strong> (con '+t+' tuổi mụ, sao '+saoHan(y,n,g==="nu")+' — tên gọi riêng của năm ấy, con không cần nhớ): '+kiem2238(t)+'</p><p><button type="button" class="btn2"'+st1+' onclick="dot12.cham('+y+','+n+',1,this,\''+g+'\')">Đúng với đời con · Không trừ điểm</button> <button type="button" class="btn2"'+st0+' onclick="dot12.cham('+y+','+n+',0,this,\''+g+'\')">Chưa đúng · Không trừ điểm</button></p><p class="cham" aria-live="polite">'+(chon===1?"Thầy đã ghi nhận: năm "+n+" đúng với đời con.":chon===0?"Thầy đã ghi nhận: năm "+n+" chưa đúng, dấu này chỉ giữ trên máy của con, thầy không gửi đi đâu.":"")+'</p></div>';});/*kiemKhach2235*/
 html+=tongKet2238(daCham,y,g,nam);/*khachThuLuan2238*/html+='<p><button type="button" class="btn2" onclick="dot12.xoaUngNghiem(this)">Xoá dấu đối chiếu trên máy này</button></p>';/*kiemKhach1748*/
 show("kq",(_ke2238&&_ke2238.indexOf("data-dh95")>=0&&window.__dh95Doi)?dhCardTinhNang95Html(window.__dh95Doi)+'<details style="margin:16px 0"><summary style="min-height:52px;cursor:pointer;font-weight:700">Mở đọc các năm mốc để bấm Đúng/Chưa đúng · Thu lại khi xong</summary>'+html.slice(html.indexOf('<div class="card">'))+"</details>":khung("Lời luận chỉ đáng tin khi đối chiếu được với đời thật đã sống của con.",html));}, /*tinhNangTren95_0742*/
xoaUngNghiem:function(btn){if(LANG1443!=="vi")return xoaUngLang1443(btn);/*kiemKhach1748: xoa dau hai buoc, hong bao that*/if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent="Con chắc chưa? Bấm lại để xoá hẳn";setTimeout(function(){btn.dataset.sure="";btn.textContent="Xoá dấu đối chiếu trên máy này";},12000);return;}var _ok=true;try{localStorage.removeItem("dhtl_ung_nghiem");if(localStorage.getItem("dhtl_ung_nghiem")!=null)_ok=false;}catch(e){_ok=false;}show("kq",_ok?"<p>Thầy đã xoá dấu đối chiếu trên máy của con rồi. Con muốn đối chiếu lại thì bấm nút Đối chiếu giúp thầy nhé.</p>":"<p style=\"color:#B3261E;font-weight:700\">Thầy chưa xoá được dấu đối chiếu trên máy này con ạ. Con thử lại sau ít phút giúp thầy nhé.</p>");},
cham:function(y,n,dung,btn,g){if(LANG1443!=="vi")return chamLang1443(y,n,dung,btn,g);g=(g==="nu")?"nu":"nam";/*kiemKhach1652*/var k="dhtl_ung_nghiem",o={},luuOk=true;try{o=JSON.parse(localStorage.getItem(k)||"{}");if(!o||typeof o!=="object"||Array.isArray(o))o={};}catch(e){o={};}o[y+":"+g+":"+n]=dung;delete o[y+":"+n];/*kiemKhach1652: ghi khoa moi, bo khoa cu khong gioi tinh*/try{localStorage.setItem(k,JSON.stringify(o));if(localStorage.getItem(k)==null)luuOk=false;}catch(e){luuOk=false;}/*kiemKhach2320 kiemKhach1400: luu hong khong im lang*/try{
 var khoa=Object.keys(o).filter(function(x){return x.indexOf(y+":"+g+":")===0&&(o[x]===0||o[x]===1);});/*kiemKhach1652: dem dung gioi tinh dang xem*/var tong=khoa.length,dc=khoa.filter(function(x){return o[x]===1;}).length;/*kiemKhach1606*/
 var bs=btn.closest(".card").querySelectorAll(".btn2");bs.forEach(function(b){b.style.outline="";b.style.background="";b.style.color="";b.setAttribute("aria-pressed","false");});btn.style.outline="3px solid #A33E22";btn.style.background="#A33E22";btn.style.color="#fff";/*kiemKhach2235*/btn.setAttribute("aria-pressed","true");/*kiemKhach1837*/btn.closest(".card").querySelector(".cham").textContent=(dung?"Thầy ghi nhận: năm "+n+" đúng với đời con.":"Thầy ghi nhận: năm "+n+" chưa đúng, dấu này chỉ giữ trên máy của con, thầy không gửi đi đâu.")+(luuOk?" Đến nay con đã đối chiếu "+tong+" năm, đúng "+dc+" năm.":" Máy này đang không cho thầy giữ dấu này, đóng trang là mất, con thử lại sau ít phút giúp thầy nhé.");var _tg=document.getElementById("tong2238");if(_tg)_tg.textContent="Đến nay con đã đối chiếu "+tong+" năm mốc, đúng "+dc+" năm. Dấu chỉ giữ trên máy này, không gửi đi đâu, nên lời luận sau không tự sát hơn nhờ dấu này; đời thật của con vẫn là thước đo đúng nhất.";}catch(e){}},/*kiemKhach1400 khachThuLuan2238*/
checkin:function(){if(LANG1443==="zh")return checkinZh1443();var _en0853=(document.documentElement.lang||"").indexOf("en")===0;/*kiemKhach1222-0853b*/var ghiChu2302=(document.getElementById("ghiChu")||{}).value||"";/*khachThuLuan2302*/var m=document.querySelector('input[name="cam"]:checked');if(!m){showErr(_en0853?"Please choose how you feel right now.":"Con chọn cảm xúc lúc này giúp thầy nhé.");return;}
 var lichSu="";try{var k="dhtl_checkin";var a=JSON.parse(localStorage.getItem(k)||"[]");if(!Array.isArray(a))a=[];a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3;});/*kiemKhach1606: lich su sai kieu tu lanh, khong bao luu hong vinh vien*/var hom=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Ho_Chi_Minh"}));/*kiemKhach1325: ngay check-in theo gio Viet Nam nhu Hom nay*/var homStr=hom.getFullYear()+"-"+String(hom.getMonth()+1).padStart(2,"0")+"-"+String(hom.getDate()).padStart(2,"0");a=a.filter(function(x){return x.d!==homStr;});var ghiChu=(document.getElementById("ghiChu")||{}).value||"";var _n0618=ghiChu.trim();if(_n0618.length>200){_n0618=_n0618.slice(0,197);var _sp0618=_n0618.lastIndexOf(" ");if(_sp0618>120)_n0618=_n0618.slice(0,_sp0618);_n0618=_n0618.replace(/[.,;]+$/,"")+"…";}a.push({d:homStr,m:m.value,n:_n0618});/*khachThuLuan0618: lich su cat tron tu kem dau ba cham, khong cut giua cau*/a=a.slice(-90);localStorage.setItem(k,JSON.stringify(a));var tenCam=_en0853?{vui:"glad",yen:"calm",lo:"worried",buon:"sad",met:"tired"}:{vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};var _x7=a.slice(-7),_nang=_x7.filter(function(x){return x.m==="lo"||x.m==="met"||x.m==="buon";}).length,_nhe=_x7.filter(function(x){return x.m==="vui"||x.m==="yen";}).length;/*doiE95: dem xu huong lich su*/try{window.__dh95Lich={tong:_x7.length,nang:_nang,nhe:_nhe};}catch(e){} /*tinhNangTren95_0742*/lichSu="<p style=\"color:#173831;font-weight:600\">"+(_en0853?"Your recent days: ":"Những ngày gần đây của con: ")+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||esc(x.m))/*kiemKhach1902*//*doiE95: lich su khong lap loi ke*/;}).join(" · ")+"."+(_en0853?"":" Trong "+_x7.length+" ngày gần nhất có "+_nang+" ngày lo, mệt hoặc buồn và "+_nhe+" ngày vui hoặc yên; thầy chỉ đếm cảm xúc con đã chọn, không đọc lại lời kể cũ.")+"</p><p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">"/*doiE95*/+(_en0853?"Delete the notes on this device":"Xoá ghi chép trên máy này")+"</button></p>";/*kiemKhach2235*/}catch(e){lichSu="<p style=\"color:#B3261E;font-weight:700\">"+(_en0853?"The teacher could not save today's feeling on this device; the device is not allowing storage. You can still read the words above, but this line will be gone when you close the page. Please clear some old page data and note it again.":"Thầy chưa ghi được cảm xúc hôm nay trên máy này con ạ, máy đang không cho lưu. Lời thầy ở trên con vẫn xem được, nhưng đóng trang là dòng này không còn. Con thử xoá bớt dữ liệu trang cũ rồi ghi lại giúp thầy nhé.")+"</p>";/*kiemKhach1325: luu hong bao that, khong im lang nhu da luu*/}
 var loi=(_en0853?{"vui":"Your heart is bright right now. Keep this gladness alive with one small kind act for someone beside you.","buon":"The teacher hears your sadness. You do not need to brace yourself right away; just breathe slowly with the teacher for three rounds.","lo":"Worry often looks bigger than the matter itself. Write down the thing you fear most, then handle only the first small step.","met":"You are tired. Let yourself rest early today; what is unfinished can wait until tomorrow.","yen":"Your heart is calm, and that is precious. Keep this rhythm and sleep enough tonight."}:{"vui":"Lòng con đang sáng. Con giữ niềm vui này bằng một việc tốt nhỏ cho người bên cạnh.","buon":"Thầy nghe nỗi buồn của con. Con không cần gồng lên ngay, cứ thở chậm cùng thầy ba vòng.","lo":"Nỗi lo thường lớn hơn việc thật. Con viết ra điều lo nhất, rồi chỉ xử lý bước nhỏ đầu tiên.","met":"Con mệt rồi. Hôm nay con cho mình nghỉ sớm, việc chưa xong để mai tính tiếp.","yen":"Lòng con đang yên, quý lắm. Con giữ nhịp này và ngủ đủ giấc nhé."})[m.value];
 var _ke0618=keHtml2158(ghiChu2302,"checkin");if(_ke0618)loi=_en0853?"The teacher hears the "+({"vui":"gladness","yen":"calm","lo":"worry","buon":"sadness","met":"tiredness"}[m.value]||"feeling")+" in what you just told, and looks at that very matter for you below.":"Thầy nghe rõ nỗi "+({"vui":"vui","yen":"yên","lo":"lo","buon":"buồn","met":"mệt"}[m.value]||"")+" của con gắn với việc con vừa kể, thầy soi đúng việc ấy cho con ngay dưới đây.";/*khachThuLuan0618: co viec A/B thi khong loi cam xuc mau chung*/
 var _r95=(!_en0853&&_ke0618&&_ke0618.indexOf("data-dh95")>=0)?dhTheTinhNang95("checkin",ghiChu2302,{cam:m.value,lich:window.__dh95Lich}):null; /*tinhNangTren95_0742*/
 if(_r95){show("kq",dhCardTinhNang95Html(_r95)+'<p><button type="button" class="btn" onclick="dot12.tho(this)">Thở cùng thầy ba vòng · 36 giây</button></p><p id="tho" aria-live="polite"></p><p><button type="button" class="btn2" onclick="dot12.xoaCheckin(this)">Xoá ghi chép trên máy này</button></p>');return;}
 show("kq",khung(_en0853?"You stopped to look into your own heart; that alone is already a step of kindness to yourself.":"Con dừng lại nhìn vào lòng mình, đó đã là một bước thương mình rồi.","<p>"+loi+"</p>"+_ke0618/*khachThuLuan2302*/+lichSu+(_en0853?"<p>Now breathe with the teacher: in for four counts, hold for two, out for six. Three rounds, shoulders relaxed.</p>":"<p>Bây giờ con thở cùng thầy: hít vào bốn nhịp, giữ hai nhịp, thở ra sáu nhịp. Làm ba vòng, vai thả lỏng.</p>")+"<p><button type=\"button\" class=\"btn\" onclick=\"dot12.tho(this)\">"+(_en0853?"Breathe with the teacher, three rounds · 36 seconds":"Thở cùng thầy ba vòng · 36 giây")+"</button></p><p id=\"tho\" aria-live=\"polite\"></p>"));},
xoaCheckin:function(btn){if(LANG1443==="zh")return xoaCheckinZh1443(btn);var _en0853=(document.documentElement.lang||"").indexOf("en")===0;/*kiemKhach1222-0853b*/if(btn.dataset.sure!=="1"){btn.dataset.sure="1";btn.textContent=_en0853?"Are you sure? Tap again to delete for good":"Con chắc chưa? Bấm lại để xoá hẳn";setTimeout(function(){btn.dataset.sure="";btn.textContent=_en0853?"Delete the notes on this device":"Xoá ghi chép trên máy này";},12000);return;}var _xoaOk=true;try{localStorage.removeItem("dhtl_checkin");if(localStorage.getItem("dhtl_checkin")!=null)_xoaOk=false;}catch(e){_xoaOk=false;}/*kiemKhach1325: xoa hong khong bao da xoa*/show("kq",_xoaOk?(_en0853?"<p>The teacher has deleted the emotion notes on your device.</p>":"<p>Thầy đã xoá ghi chép cảm xúc trên máy của con rồi.</p>"):("<p style=\"color:#B3261E;font-weight:700\">"+(_en0853?"The teacher could not delete the notes on this device yet. Please try again in a few minutes.":"Thầy chưa xoá được ghi chép trên máy này con ạ. Con thử lại sau ít phút giúp thầy nhé.")+"</p>"));},/*kiemKhach2235*/
tho:function(btn){if(LANG1443==="zh")return thoZh1443(btn);var _en0853=(document.documentElement.lang||"").indexOf("en")===0;/*kiemKhach1222-0853b*//*kiemKhach2340: dang tho bam lai la dung, khong khoa khach 36 giay*/
 if(btn.dataset.tho==="1"){(btn._thoTimers||[]).forEach(clearTimeout);btn.dataset.tho="";btn.textContent=_en0853?"Breathe with the teacher, three rounds · 36 seconds":"Thở cùng thầy ba vòng · 36 giây";document.getElementById("tho").textContent=_en0853?"The teacher stops here with you. Tap this button again if you would like to keep breathing.":"Thầy dừng cùng con ở đây. Con muốn thở tiếp thì bấm lại nút này nhé.";return;}
 btn.dataset.tho="1";btn.textContent=_en0853?"Stop breathing":"Dừng thở";var el=document.getElementById("tho");var vong=0;btn._thoTimers=[];
 function hen(fn,ms){btn._thoTimers.push(setTimeout(fn,ms));}
 function vongTho(){if(vong>=3){el.textContent=_en0853?"All done. Does your heart feel a little lighter?":"Xong rồi con. Lòng con nhẹ hơn một chút chưa?";btn.dataset.tho="";btn.textContent=_en0853?"Breathe with the teacher, three rounds · 36 seconds":"Thở cùng thầy ba vòng · 36 giây";return;}
  el.textContent=(_en0853?"Round ":"Vòng ")+(vong+1)+(_en0853?": breathe in…":": hít vào…");hen(function(){el.textContent=(_en0853?"Round ":"Vòng ")+(vong+1)+(_en0853?": hold…":": giữ hơi…");hen(function(){el.textContent=(_en0853?"Round ":"Vòng ")+(vong+1)+(_en0853?": breathe out slowly…":": thở ra thật chậm…");hen(function(){vong++;vongTho();},6000);},2000);},4000);}
 vongTho();}
};

/*kiemKhach1918: mo lai trang check-in thay ngay lich su da luu tren may*/
try{document.addEventListener("DOMContentLoaded",function(){var kq=document.getElementById("kq");if(!kq||kq.innerHTML.trim())return;if(!document.querySelector('input[name="cam"]'))return;/*kiemKhach1446: lich su check-in chi hien o trang check-in, khong tran sang 4 trang ho tinh-nang*/var a;try{a=JSON.parse(localStorage.getItem("dhtl_checkin")||"[]")}catch(e){return}if(!Array.isArray(a))return;a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3});if(!a.length)return;/*kiemKhach1400*/var _en0853=(document.documentElement.lang||"").indexOf("en")===0;var _zh1443=location.pathname.indexOf("/cn/")===0;var tenCam=_zh1443?{vui:"开心",yen:"平静",lo:"担忧",buon:"难过",met:"疲惫"}:_en0853?{vui:"glad",yen:"calm",lo:"worried",buon:"sad",met:"tired"}:{vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};kq.innerHTML="<p style=\"color:#173831;font-weight:600\">"+(_zh1443?"你最近的日子：":_en0853?"Your recent days: ":"Những ngày gần đây của con: ")/*kiemKhach1222-1443*/+a.slice(-7).map(function(x){var p=x.d.split("-");return p[2]+"/"+p[1]+" "+(tenCam[x.m]||esc(x.m))/*kiemKhach1902*/+(x.n?" — "+esc(String(x.n).replace(/\.+$/,""))/*khachThuLuan2302*/:"");}).join(" · ")+(_zh1443?"。老师仍把这些记录保存在你的设备上。</p>":_en0853?". The teacher still keeps these notes on your device.</p>":". Thầy vẫn giữ ghi chép trên máy của con.</p>")+"<p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">"+(_zh1443?"删除这台设备上的记录":_en0853?"Delete the notes on this device":"Xoá ghi chép trên máy này")+"</button></p>";kq.hidden=false;/*kiemKhach1222-1513*//*kiemKhach2235: truoc day thieu bo hidden nen lich su khong thay*/});}catch(e){}
})();

/*kiemKhach2235-doi: doi thong tin thi an ket qua cu, go tiep thi xoa loi sai*/
try{document.addEventListener("DOMContentLoaded",function(){
 function doi(e){var kq=document.getElementById("kq");if(!kq)return;var src=e&&e.target;/*kiemKhach2225: o ke viec khung hoang hien hop 115 ngay khi go, sua an toan an hop + khoi phuc chia se*/if(src&&(src.id==="ke2158"||src.id==="ke2218"||src.id==="ke2238")){var _box2225=document.getElementById(src.id==="ke2158"?"crisis2158":src.id==="ke2218"?"crisis2218":"crisis2238");var _sh2225=document.querySelector("[data-dh-share]");if(window.__crisis2158&&window.__crisis2158(src.value))/*khachThuLuan2238*/{if(_box2225&&_box2225.hidden){_box2225.hidden=false;_box2225.scrollIntoView({behavior:"smooth",block:"center"});}/*kiemKhach0436*/kq.innerHTML="";kq.hidden=true;delete kq.dataset.done;delete kq.dataset.err;if(_sh2225)_sh2225.style.display="none";return;}if(_box2225&&!_box2225.hidden){_box2225.hidden=true;if(_sh2225)_sh2225.style.display="";}}/*kiemKhach1159: chi xoa loi dung o vua sua, go o khac khong xoa vien do/loi bao o con sai*//*kiemKhach1922: o vua sua con sai thi giu vien do + loi bao, sua dung moi xoa; rong chi dung o Hom nay*/var _ok1922=true;if(src&&src.id==="ns"){var _raw1922=String(src.value||"").trim(),_pg1922=location.pathname,_yr1922;try{_yr1922=+new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric"}).format(new Date())}catch(_e){_yr1922=new Date().getFullYear()}if(!_raw1922)_ok1922=_pg1922.indexOf("hom-nay-cua-con")>=0;else{var _v1922=/^\d{4}$/.test(_raw1922)?parseInt(_raw1922,10):0;_ok1922=_v1922>=(_pg1922.indexOf("tu-vi-cho-con")>=0?_yr1922-16:1920)&&_v1922<=_yr1922;}}if(src&&_ok1922){var grp=(src.name==="cam"||src.name==="gioi")?document.querySelectorAll('input[name="'+src.name+'"]'):[src];/*kiemKhach1255*/grp.forEach(function(o){o.style.outline="";o.removeAttribute("aria-invalid");});}
  if(kq.dataset.err){if(document.querySelector('[aria-invalid="true"]'))return;kq.innerHTML="";kq.hidden=true;delete kq.dataset.err;var _ce0618=document.getElementById("camErr2302");if(_ce0618){_ce0618.hidden=true;_ce0618.textContent="";}return;}/*khachThuLuan0618: chon cam xuc xong an ca loi duoi nhom*/
  if(kq.dataset.done){kq.innerHTML=location.pathname.indexOf("/cn/")===0?"<p>你刚改了信息，老师先把旧的话收起来免得混淆。请再点一次查看。</p>":location.pathname.indexOf("/en/")===0?"<p>You just changed the details, so the teacher has hidden the old reading to avoid mixing them up. Please tap to view again.</p>":"<p>Con vừa đổi thông tin, thầy ẩn lời cũ đi để khỏi lẫn. Con bấm xem lại giúp thầy nhé.</p>";/*kiemKhach1222-1513*/kq.hidden=false;delete kq.dataset.done;if(/(hom-nay-cua-con|van-2027-theo-tuoi|tu-vi-cho-con|ung-nghiem-la-so)/.test(location.pathname)){var _sh1438=document.querySelector("[data-dh-share]");if(_sh1438)_sh1438.style.display="none";var _nap1438=document.getElementById("nap0518");if(_nap1438)_nap1438.hidden=true;}}/*khachThuLuan1438*/}
 ["ns","ten","ghiChu","ke2158","ke2218","ke2238"].forEach/*kiemKhach2320: go ghi chu cung an loi cu*/(function(id){var el=document.getElementById(id);if(el)el.addEventListener("input",doi);});
 /*kiemKhach1606: khong co the form, Enter tren ban phim dien thoai phai gui duoc nhu nut chinh; o ten Enter sang o nam sinh*/
 ["ns","ten","ghiChu"].forEach(function(id){var el=document.getElementById(id);if(!el)return;el.setAttribute("enterkeyhint",id==="ten"?"next":"go");if(id==="ten")el.setAttribute("maxlength","40");el.addEventListener("keydown",function(e){if(e.key!=="Enter")return;e.preventDefault();if(id==="ten"){var ns=document.getElementById("ns");if(ns){ns.focus();return;}}var b=document.querySelector("button.btn");if(b)b.click();});});
 document.querySelectorAll('input[name="cam"]').forEach(function(r){r.addEventListener("change",doi);});
 document.querySelectorAll('input[name="gioi"]').forEach(function(r){r.addEventListener("change",doi);});/*kiemKhach1255*/
});}catch(e){}

/*kiemKhach1902: tab khac xoa/ghi ghi chep cam xuc hoac dau doi chieu thi tab nay
  khong duoc con hien ban da xoa; ve lai lich su tuoi / bao xem lai*/
try{var esc1902=function(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});};
window.addEventListener("storage",function(e){
 if(!e||(e.key!=="dhtl_checkin"&&e.key!=="dhtl_ung_nghiem"))return;
 var kq=document.getElementById("kq");if(!kq||kq.hidden)return;
 var cr=document.getElementById("p3Crisis");if(cr&&!cr.hidden)return;
 if(e.key==="dhtl_ung_nghiem"){
  if(!kq.dataset.done)return;
  kq.innerHTML=location.pathname.indexOf("/cn/")===0?"<p>这台设备上的对照标记刚在另一个页面改过。请点对照按钮查看最新标记。</p>":location.pathname.indexOf("/en/")===0?"<p>The comparison marks on this device just changed on another page. Please tap the comparison button to see the latest marks.</p>":"<p>Dấu đối chiếu trên máy này vừa đổi ở một trang khác. Con bấm nút Đối chiếu để xem lại đúng dấu mới nhất giúp thầy nhé.</p>";/*kiemKhach1222-1513*/
  delete kq.dataset.done;delete kq.dataset.err;return;}
 if(!document.querySelector('input[name="cam"]'))return;
 var a;try{a=JSON.parse(localStorage.getItem("dhtl_checkin")||"[]")}catch(_){a=[]}
 if(!Array.isArray(a))a=[];
 a=a.filter(function(x){return x&&typeof x.d==="string"&&x.d.split("-").length===3});
 delete kq.dataset.done;delete kq.dataset.err;
 if(!a.length){kq.innerHTML="";kq.hidden=true;return;}
 var _zh1443b=location.pathname.indexOf("/cn/")===0;var _en1513=location.pathname.indexOf("/en/")===0;/*kiemKhach1222-1513: _en0853 ngoai pham vi lam storage handler chet*/var tenCam=_zh1443b?{vui:"开心",yen:"平静",lo:"担忧",buon:"难过",met:"疲惫"}:_en1513?{vui:"glad",yen:"calm",lo:"worried",buon:"sad",met:"tired"}:{vui:"vui",yen:"yên",lo:"lo",buon:"buồn",met:"mệt"};
 kq.innerHTML="<p style=\"color:#173831;font-weight:600\">"+(_zh1443b?"你最近的日子：":_en1513?"Your recent days: ":"Những ngày gần đây của con: ")+a.slice(-7).map(function(x){var q=x.d.split("-");return q[2]+"/"+q[1]+" "+(tenCam[x.m]||esc1902(x.m))+(x.n?" — "+esc1902(String(x.n).replace(/\.+$/,""))/*khachThuLuan2302*/:"");}).join(" · ")+(_zh1443b?"。老师仍把这些记录保存在你的设备上。</p>":_en1513?". The teacher still keeps these notes on your device.</p>":". Thầy vẫn giữ ghi chép trên máy của con.</p>")+"<p><button type=\"button\" class=\"btn2\" onclick=\"dot12.xoaCheckin(this)\">"+(_zh1443b?"删除这台设备上的记录":_en1513?"Delete the notes on this device":"Xoá ghi chép trên máy này")+"</button></p>";
 kq.hidden=false;
});}catch(e){}
try{document.addEventListener("DOMContentLoaded",function(){/*khachThuLuan1438*/if(!/(hom-nay-cua-con|van-2027-theo-tuoi|tu-vi-cho-con|ung-nghiem-la-so|nhat-ky)/.test(location.pathname))return;/*khachThuLuan1518: chia se nhat ky an toi khi co ket qua*/var kq=document.getElementById("kq");if(kq&&kq.dataset.done)return;var sh=document.querySelector("[data-dh-share]");if(sh)sh.style.display="none";});}catch(e){}
