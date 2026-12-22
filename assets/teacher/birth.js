"use strict";
/* Ngày giờ sinh của con — hỏi từng bước, thiếu giờ thì hỏi thêm điều con nhớ. */
(function(){
const API="https://api.lll.vn";
const $=id=>document.getElementById(id);
const BUOI=[["Sáng sớm, trời vừa sáng",["Dần","Mão","Thìn"]],["Buổi sáng",["Thìn","Tỵ"]],
 ["Buổi trưa",["Ngọ","Mùi"]],["Buổi chiều",["Thân","Dậu"]],["Buổi tối",["Tuất","Hợi"]],
 ["Đêm khuya",["Tý","Sửu"]]];
const MOC=[["Gà gáy, trời còn tối",["Dần"]],["Rõ mặt người, chợ sớm",["Mão"]],
 ["Bản tin sáng, người đi làm",["Thìn"]],["Tan chợ, nắng đã cao",["Tỵ"]],
 ["Gần bữa cơm trưa",["Ngọ"]],["Xế chiều, nắng dịu",["Thân"]],
 ["Gần bữa cơm tối",["Dậu","Tuất"]],["Khuya, nhà đã yên",["Hợi","Tý"]],
 ["Con không nhớ gì cả",[]]];
let birth=null;try{birth=JSON.parse(localStorage.getItem("dhtl_birth")||"null");}catch(e){}
let draft={},step=1;

const dlg=document.createElement("dialog");dlg.id="birthDlg";
dlg.innerHTML=`<h2>Ngày giờ sinh của con</h2>
<p class="privacy">Ngày giờ sinh là nền để thầy xem cả đời và từng giai đoạn của con.
Con cho thầy từng ý một, thiếu ý nào thầy hỏi ý đó, thầy không đoán. Con càng cung cấp nhiều thông tin, thầy càng có thể hỗ trợ cho con tốt hơn. Con an tâm, những thông tin của con sẽ được giữ bí mật và không chia sẻ với bất kỳ ai.</p>
<div id="birthStep"></div><div id="birthMsg" style="color:#8c2f22;min-height:22px;margin-top:8px"></div>
<div class="row"><button id="birthBack" type="button">Quay lại</button>
<button class="primary" id="birthNext" type="button">Tiếp tục</button></div>
<div class="row"><button id="birthClose" type="button">Đóng</button></div>`;
document.body.appendChild(dlg);
const box=dlg.querySelector("#birthStep"),msg=dlg.querySelector("#birthMsg");
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/*kiemKhach1222-2048: birth.js dung chung ba the gioi, chu khach thay theo lang trang*/
const LANG2048=/^en/i.test(document.documentElement.lang||"")?"en":/^zh/i.test(document.documentElement.lang||"")?"cn":"vi";
const TR2048=LANG2048==="en"?{"Ngày giờ sinh của con ✓": "Your birth date and time ✓", "Ngày giờ sinh của con": "Your birth date and time", "Ngày giờ sinh là nền để thầy xem cả đời và từng giai đoạn của con.": "Your birth date and time are the base the teacher uses to read your whole life and each stage of it.", "Con cho thầy từng ý một, thiếu ý nào thầy hỏi ý đó, thầy không đoán. Con càng cung cấp nhiều thông tin, thầy càng có thể hỗ trợ cho con tốt hơn. Con an tâm, những thông tin của con sẽ được giữ bí mật và không chia sẻ với bất kỳ ai.": "Give the teacher one detail at a time; whatever is missing, the teacher will ask, never guess. The more you share, the better the teacher can help. Rest assured, your details stay private and are never shared with anyone.", "Quay lại": "Back", "Tiếp tục": "Continue", "Đóng": "Close", "Lưu ngày giờ sinh của con": "Save my birth date and time", "Lưu lại ngày giờ sinh của con": "Save my birth date and time again", "Ngày sinh của con": "Your date of birth", "Con gõ ngày đủ 2 số, thầy tự chuyển sang tháng rồi năm giúp con.": "Type the day with 2 digits and the teacher moves you to the month, then the year.", "Ngày trên là lịch nào?": "Which calendar is that date in?", "Dương lịch": "Solar calendar", "Âm lịch": "Lunar calendar", "Hoặc bấm vào ô lịch dương này để chọn ngày": "Or tap this solar calendar box to pick the date", "Chọn ngày sinh dương lịch": "Choose your solar date of birth", "Con sinh vào tháng nhuận": "I was born in a leap month", "Con là": "You are", "Nam": "Male", "Nữ": "Female", "Con sinh vào lúc nào?": "When were you born?", "Con biết giờ sinh": "I know my birth time", "Con chỉ nhớ buổi": "I only remember the part of day", "Con không nhớ giờ": "I do not remember the time", "Giờ sinh (0–23 giờ) và phút": "Birth hour (0–23) and minute", "Con gõ giờ đủ 2 số, thầy tự chuyển sang phút giúp con. Giấy chứng sinh thường có ghi giờ. Sinh từ 23:00 đến 23:59, ngày lập lá số tính sang hôm sau. Sinh từ 00:00 đến 00:59, thầy tính đúng ngày con ghi.": "Type the hour with 2 digits and the teacher moves you to the minute. A birth certificate usually shows the time. Born 23:00–23:59, the chart day counts as the next day; born 00:00–00:59, it counts as the day you entered.", "Con sinh vào buổi nào?": "Which part of the day were you born in?", "Sáng sớm, trời vừa sáng": "Early morning, just getting light", "Buổi sáng": "Morning", "Buổi trưa": "Midday", "Buổi chiều": "Afternoon", "Buổi tối": "Evening", "Đêm khuya": "Late at night", "Không sao. Con hỏi người có mặt lúc con sinh, hoặc nhớ lại mốc này:": "That is fine. Ask someone who was there when you were born, or recall this moment:", "Lúc con sinh, nhà mình đang thế nào?": "When you were born, what was happening at home?", "Gà gáy, trời còn tối": "Roosters crowing, still dark", "Rõ mặt người, chợ sớm": "Faces clear, early market", "Bản tin sáng, người đi làm": "Morning news, people going to work", "Tan chợ, nắng đã cao": "Market over, sun already high", "Gần bữa cơm trưa": "Near lunch", "Xế chiều, nắng dịu": "Late afternoon, soft sun", "Gần bữa cơm tối": "Near dinner", "Khuya, nhà đã yên": "Late, the house quiet", "Con không nhớ gì cả": "I do not remember anything", "Nơi con sinh (tỉnh, thành hoặc nước)": "Where you were born (province, city or country)", "Ví dụ: Hà Nội": "Example: Hanoi", "Giờ sinh ở nơi đó theo múi giờ nào?": "Which time zone was that birthplace in?", "Con chưa rõ múi giờ nơi sinh": "I am not sure of the birthplace time zone", "giờ mùa đông": "winter time", "giờ mùa hè": "summer time", "Sinh ngoài Việt Nam, con chọn múi giờ nơi sinh ở ô trên. Thầy quy đổi giờ sinh ở nơi đó về giờ Việt Nam rồi mới lập lá số. Con chưa rõ múi giờ thì chọn ý cuối, thầy chưa lập lá số vội và không tự đoán múi giờ cho con. Con chọn múi giờ đúng vào ngày sinh nhé: nơi có giờ mùa hè thì vào mùa hè múi giờ cộng thêm một giờ so với mùa đông.": "If you were born outside Vietnam, choose the birthplace time zone above. The teacher converts your birth time to Vietnam time before casting the chart. If you are unsure, pick the last option; the teacher will not rush or guess your time zone. Choose the zone as it was on your birth date: places with summer time add one hour in summer.", "Hai, ba sự kiện lớn trong đời con, kèm năm (nếu con nhớ)": "Two or three big events in your life, with years (if you remember)", "Ví dụ: cưới năm 2015, đổi việc năm 2020": "Example: married 2015, changed job 2020", "Sự kiện lớn giúp thầy đối chiếu khi giờ sinh chưa rõ. Chưa nhớ thì để trống cũng được.": "Big events help the teacher cross-check when your birth time is unclear. Leave blank if you do not remember.", "Con cho thầy đủ ngày, tháng, năm sinh nhé. Ví dụ ngày 26, tháng 2, năm 1987.": "Please give the full day, month and year of birth. Example: day 26, month 2, year 1987.", "Ngày sinh này chưa đúng con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.": "That birth date does not look right. Please check the day, month and year.", "Ngày âm lịch này chưa có thật con ạ, có thể tháng đó chỉ có 29 ngày hoặc năm đó không có tháng nhuận như con đánh dấu. Con kiểm lại ngày, tháng, năm âm lịch giúp thầy nhé.": "That lunar date does not exist; that month may have only 29 days, or that year has no leap month as marked. Please check the lunar day, month and year.", "Ngày sinh con ghi đang ở tương lai, chưa tới ngày đó con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.": "The birth date you entered is in the future. Please check the day, month and year.", "Con cho thầy biết con là nam hay nữ nhé.": "Please tell the teacher whether you are male or female.", "Giờ sinh từ 0 đến 23, phút từ 0 đến 59, con kiểm lại giúp thầy nhé.": "Birth hour runs 0 to 23 and minute 0 to 59; please check.", "Con chọn một ý gần nhất, hoặc ý con không nhớ nhé.": "Please pick the closest option, or the one saying you do not remember.", "Thầy đang lưu ngày giờ sinh của con…": "The teacher is saving your birth date and time…", "Thầy giữ tạm ngày giờ sinh trên máy này, nhưng chưa lưu vào tài khoản của con được (": "The teacher kept your birth date and time on this device for now, but could not save it to your account yet (", "Máy này không cho thầy giữ tạm, mà thầy cũng chưa lưu vào tài khoản của con được (": "This device would not let the teacher keep it for now, and it could not be saved to your account yet (", "). Con kiểm mạng rồi bấm Lưu lại giúp thầy nhé, thầy chưa báo là đã lưu đâu.": "). Please check your connection and tap Save again; the teacher is not saying it is saved yet.", "mạng đang chậm, thầy chờ lâu chưa thấy trả lời": "the connection is slow and the teacher waited long with no reply", "mạng đang chập chờn": "the connection is unstable", "Thầy đã lưu ngày giờ sinh của con vào tài khoản.": "The teacher has saved your birth date and time to your account.", "Thầy đang giữ ngày giờ sinh của con trên máy này. Con đăng nhập thì thầy lưu vào tài khoản để đổi máy vẫn nhớ.": "The teacher is keeping your birth date and time on this device. Sign in and the teacher saves it to your account, so it is remembered on another device.", "Máy này không cho thầy giữ ngày giờ sinh, đóng trang là mất con ạ. Con đăng nhập rồi cho thầy lại ngày giờ sinh để thầy lưu vào tài khoản nhé.": "This device will not let the teacher keep your birth date and time; closing the page loses it. Please sign in and give it again so the teacher can save it to your account.", "Từ nay thầy xem giai đoạn đời con dựa trên nền này, không hỏi lại nữa.": "From now on the teacher reads your life stages from this base and will not ask again.", "Tìm giờ sinh cùng thầy": "Find your birth time with the teacher", "Xem lá số đầy đủ": "See your full chart", "Con chưa biết giờ sinh nên thầy chưa lập lá số được, vì thiếu giờ là thiếu một trụ. Con xem giấy chứng sinh, hỏi mẹ hoặc người có mặt lúc con sinh, hoặc nhớ lại sáng hay tối, gần bữa cơm nào rồi kể thầy nghe nhé.": "Without your birth time the teacher cannot cast the chart yet, because the hour is one of its pillars. Check your birth certificate, ask your mother or someone present at your birth, or recall morning or evening, near which meal, and tell the teacher.", "Thầy xem năm tới cho con": "Teacher, read my coming year", "Thầy xem năm tới cho con dựa trên ngày giờ sinh của con": "Teacher, read my coming year based on my birth date and time", "Hôm nay của con": "Your day today", "Con cho thầy ngày giờ sinh, mỗi ngày thầy sẽ nhắc con: cẩn thận gì, mặc màu gì, làm gì, giờ nào tốt. Con càng cung cấp nhiều thông tin, thầy càng có thể hỗ trợ cho con tốt hơn. Con an tâm, những thông tin của con sẽ được giữ bí mật và không chia sẻ với bất kỳ ai.": "Give the teacher your birth date and time, and each day the teacher reminds you what to be careful about, what colour to wear, what to do and which hours are good. The more you share, the better the teacher can help. Rest assured, your details stay private and are never shared with anyone.", "Con cho thầy ngày giờ sinh, mỗi ngày thầy nhắc con màu mặc, giờ tốt và điều cẩn thận nhé.": "Give the teacher your birth date and time, and each day the teacher reminds you of colours to wear, good hours and things to be careful about.", "Cho thầy dữ kiện sinh": "Give the teacher your birth details", "Giờ tốt nhất:": "Best hour:", "giờ tốt:": "good hours:", "Mặc:": "Wear:", "Cẩn thận:": "Be careful:", "Thầy nói thêm về hôm nay": "Teacher, tell me more about today", "Thầy nói thêm về hôm nay cho con: con mặc màu gì, giờ nào tốt, nên làm gì và cẩn thận gì?": "Teacher, tell me more about today: what colour should I wear, which hours are good, what should I do and what should I be careful about?", "Thầy đang bận xem cho nhiều người, thầy chưa xem hôm nay cho con được.": "The teacher is busy reading for many people and cannot read your day yet.", "Thử lại": "Try again", "Ngày": "Day", "Tháng": "Month", "Năm": "Year", "Giờ": "Hour", "Phút": "Minute", "âm lịch": "lunar calendar", "dương lịch": "solar calendar", "tức": "that is", "nhuận": "leap", "năm": "year", "canh": "watch"}:LANG2048==="cn"?{"Ngày giờ sinh của con ✓": "你的出生日期和时间 ✓", "Ngày giờ sinh của con": "你的出生日期和时间", "Ngày giờ sinh là nền để thầy xem cả đời và từng giai đoạn của con.": "出生日期和时间是老师看你一生和每个阶段的基础。", "Con cho thầy từng ý một, thiếu ý nào thầy hỏi ý đó, thầy không đoán. Con càng cung cấp nhiều thông tin, thầy càng có thể hỗ trợ cho con tốt hơn. Con an tâm, những thông tin của con sẽ được giữ bí mật và không chia sẻ với bất kỳ ai.": "请一次告诉老师一项，缺哪项老师就问哪项，绝不猜测。你提供得越多，老师越能帮你。请放心，你的信息会保密，不会分享给任何人。", "Quay lại": "返回", "Tiếp tục": "继续", "Đóng": "关闭", "Lưu ngày giờ sinh của con": "保存我的出生日期和时间", "Lưu lại ngày giờ sinh của con": "重新保存我的出生日期和时间", "Ngày sinh của con": "你的出生日期", "Con gõ ngày đủ 2 số, thầy tự chuyển sang tháng rồi năm giúp con.": "日填满2位后，老师会自动跳到月，再跳到年。", "Ngày trên là lịch nào?": "上面的日期是哪种历法？", "Dương lịch": "公历", "Âm lịch": "农历", "Hoặc bấm vào ô lịch dương này để chọn ngày": "或点这个公历框选择日期", "Chọn ngày sinh dương lịch": "选择你的公历出生日期", "Con sinh vào tháng nhuận": "我出生在闰月", "Con là": "你是", "Nam": "男", "Nữ": "女", "Con sinh vào lúc nào?": "你是什么时候出生的？", "Con biết giờ sinh": "我知道出生时间", "Con chỉ nhớ buổi": "我只记得时段", "Con không nhớ giờ": "我不记得时间", "Giờ sinh (0–23 giờ) và phút": "出生时（0–23）和分", "Con gõ giờ đủ 2 số, thầy tự chuyển sang phút giúp con. Giấy chứng sinh thường có ghi giờ. Sinh từ 23:00 đến 23:59, ngày lập lá số tính sang hôm sau. Sinh từ 00:00 đến 00:59, thầy tính đúng ngày con ghi.": "时填满2位后，老师会自动跳到分。出生证明上通常有时间。23:00–23:59出生，排盘日期算次日；00:00–00:59出生，按你填的日期算。", "Con sinh vào buổi nào?": "你出生在哪个时段？", "Sáng sớm, trời vừa sáng": "清晨，天刚亮", "Buổi sáng": "上午", "Buổi trưa": "中午", "Buổi chiều": "下午", "Buổi tối": "晚上", "Đêm khuya": "深夜", "Không sao. Con hỏi người có mặt lúc con sinh, hoặc nhớ lại mốc này:": "没关系。问问你出生时在场的人，或回忆这个时刻：", "Lúc con sinh, nhà mình đang thế nào?": "你出生时，家里是什么情形？", "Gà gáy, trời còn tối": "鸡鸣时，天还黑", "Rõ mặt người, chợ sớm": "能看清人脸，早市时分", "Bản tin sáng, người đi làm": "晨间新闻，人们去上班", "Tan chợ, nắng đã cao": "散市时，太阳已高", "Gần bữa cơm trưa": "接近午饭", "Xế chiều, nắng dịu": "傍晚前，阳光柔和", "Gần bữa cơm tối": "接近晚饭", "Khuya, nhà đã yên": "夜深，家里已安静", "Con không nhớ gì cả": "我什么都不记得", "Nơi con sinh (tỉnh, thành hoặc nước)": "你的出生地（省、市或国家）", "Ví dụ: Hà Nội": "例如：河内", "Giờ sinh ở nơi đó theo múi giờ nào?": "出生地当时是哪个时区？", "Con chưa rõ múi giờ nơi sinh": "我不清楚出生地的时区", "giờ mùa đông": "冬令时", "giờ mùa hè": "夏令时", "Sinh ngoài Việt Nam, con chọn múi giờ nơi sinh ở ô trên. Thầy quy đổi giờ sinh ở nơi đó về giờ Việt Nam rồi mới lập lá số. Con chưa rõ múi giờ thì chọn ý cuối, thầy chưa lập lá số vội và không tự đoán múi giờ cho con. Con chọn múi giờ đúng vào ngày sinh nhé: nơi có giờ mùa hè thì vào mùa hè múi giờ cộng thêm một giờ so với mùa đông.": "若出生在越南以外，请在上面选择出生地的时区。老师会把出生时间换算成越南时间再排盘。不清楚就选最后一项，老师不会催促，也不会猜你的时区。请按出生当天的时区选：有夏令时之处，夏季多一小时。", "Hai, ba sự kiện lớn trong đời con, kèm năm (nếu con nhớ)": "你人生中两三件大事，附年份（如记得）", "Ví dụ: cưới năm 2015, đổi việc năm 2020": "例如：2015年结婚，2020年换工作", "Sự kiện lớn giúp thầy đối chiếu khi giờ sinh chưa rõ. Chưa nhớ thì để trống cũng được.": "大事能帮助老师在出生时间不明时对照。不记得可以留空。", "Con cho thầy đủ ngày, tháng, năm sinh nhé. Ví dụ ngày 26, tháng 2, năm 1987.": "请填完整的出生日、月、年。例如：26日、2月、1987年。", "Ngày sinh này chưa đúng con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.": "这个出生日期不对。请检查日、月、年。", "Ngày âm lịch này chưa có thật con ạ, có thể tháng đó chỉ có 29 ngày hoặc năm đó không có tháng nhuận như con đánh dấu. Con kiểm lại ngày, tháng, năm âm lịch giúp thầy nhé.": "这个农历日期不存在；那个月可能只有29天，或那年没有你标的闰月。请检查农历日、月、年。", "Ngày sinh con ghi đang ở tương lai, chưa tới ngày đó con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.": "你填的出生日期在未来。请检查日、月、年。", "Con cho thầy biết con là nam hay nữ nhé.": "请告诉老师你是男是女。", "Giờ sinh từ 0 đến 23, phút từ 0 đến 59, con kiểm lại giúp thầy nhé.": "出生时为0到23，分0到59，请检查。", "Con chọn một ý gần nhất, hoặc ý con không nhớ nhé.": "请选择最接近的一项，或选不记得。", "Thầy đang lưu ngày giờ sinh của con…": "老师正在保存你的出生日期和时间…", "Thầy giữ tạm ngày giờ sinh trên máy này, nhưng chưa lưu vào tài khoản của con được (": "老师已暂存在这台设备上，但还没能存入你的账户（", "Máy này không cho thầy giữ tạm, mà thầy cũng chưa lưu vào tài khoản của con được (": "这台设备不让暂存，也还没能存入你的账户（", "). Con kiểm mạng rồi bấm Lưu lại giúp thầy nhé, thầy chưa báo là đã lưu đâu.": "）。请检查网络再点保存；老师还没说已保存。", "mạng đang chậm, thầy chờ lâu chưa thấy trả lời": "网络慢，老师等了很久没回应", "mạng đang chập chờn": "网络不稳定", "Thầy đã lưu ngày giờ sinh của con vào tài khoản.": "老师已把你的出生日期和时间存入账户。", "Thầy đang giữ ngày giờ sinh của con trên máy này. Con đăng nhập thì thầy lưu vào tài khoản để đổi máy vẫn nhớ.": "老师把你的出生日期和时间存在这台设备上。登录后老师会存入账户，换设备也记得。", "Máy này không cho thầy giữ ngày giờ sinh, đóng trang là mất con ạ. Con đăng nhập rồi cho thầy lại ngày giờ sinh để thầy lưu vào tài khoản nhé.": "这台设备不让老师保存出生日期和时间，关掉页面就没了。请登录后再告诉老师，以便存入账户。", "Từ nay thầy xem giai đoạn đời con dựa trên nền này, không hỏi lại nữa.": "从今以后老师以此为基础看你的人生阶段，不再重复问。", "Tìm giờ sinh cùng thầy": "和老师一起找出生时间", "Xem lá số đầy đủ": "查看完整命盘", "Con chưa biết giờ sinh nên thầy chưa lập lá số được, vì thiếu giờ là thiếu một trụ. Con xem giấy chứng sinh, hỏi mẹ hoặc người có mặt lúc con sinh, hoặc nhớ lại sáng hay tối, gần bữa cơm nào rồi kể thầy nghe nhé.": "不知道出生时间，老师还不能排盘，因为时辰是其中一柱。看看出生证明，问妈妈或出生时在场的人，或回忆是早上还是晚上、接近哪顿饭，再告诉老师。", "Thầy xem năm tới cho con": "老师，看看我来年", "Thầy xem năm tới cho con dựa trên ngày giờ sinh của con": "老师，根据我的出生日期和时间看看我来年", "Hôm nay của con": "你的今天", "Con cho thầy ngày giờ sinh, mỗi ngày thầy sẽ nhắc con: cẩn thận gì, mặc màu gì, làm gì, giờ nào tốt. Con càng cung cấp nhiều thông tin, thầy càng có thể hỗ trợ cho con tốt hơn. Con an tâm, những thông tin của con sẽ được giữ bí mật và không chia sẻ với bất kỳ ai.": "把出生日期和时间告诉老师，老师每天提醒你注意什么、穿什么颜色、做什么、哪个时辰好。你提供得越多，老师越能帮你。请放心，你的信息会保密，不会分享给任何人。", "Con cho thầy ngày giờ sinh, mỗi ngày thầy nhắc con màu mặc, giờ tốt và điều cẩn thận nhé.": "把出生日期和时间告诉老师，老师每天提醒你穿什么颜色、好时辰和注意事项。", "Cho thầy dữ kiện sinh": "告诉老师出生资料", "Giờ tốt nhất:": "最佳时辰：", "giờ tốt:": "好时辰：", "Mặc:": "穿：", "Cẩn thận:": "注意：", "Thầy nói thêm về hôm nay": "老师，再说说今天", "Thầy nói thêm về hôm nay cho con: con mặc màu gì, giờ nào tốt, nên làm gì và cẩn thận gì?": "老师，再说说今天：我该穿什么颜色，哪个时辰好，该做什么，要注意什么？", "Thầy đang bận xem cho nhiều người, thầy chưa xem hôm nay cho con được.": "老师正忙着为许多人看，还没能看你的今天。", "Thử lại": "重试", "Ngày": "日", "Tháng": "月", "Năm": "年", "Giờ": "时", "Phút": "分", "âm lịch": "农历", "dương lịch": "公历", "tức": "即", "nhuận": "闰", "năm": "年", "canh": "更"}:{};
function trStr2048(s){if(LANG2048==="vi"||typeof s!=="string")return s;let out=s;
 for(const k of Object.keys(TR2048).sort((a,b)=>b.length-a.length))out=out.split(k).join(TR2048[k]);return out;}
function tr2048(root){if(LANG2048==="vi"||!root)return;
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];
 while(walk.nextNode())nodes.push(walk.currentNode);
 for(const n of nodes){const v=trStr2048(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}
 const els=root.querySelectorAll?root.querySelectorAll("[placeholder],[aria-label],[title]"):[];
 for(const el of els)for(const a of ["placeholder","aria-label","title"]){
  const v=el.getAttribute(a);if(v){const t=trStr2048(v);if(t!==v)el.setAttribute(a,t);}}}
let trBusy2048=false;
function watch2048(el){if(LANG2048==="vi"||!el)return;tr2048(el);
 new MutationObserver(()=>{if(trBusy2048)return;trBusy2048=true;try{tr2048(el);}finally{trBusy2048=false;}})
 .observe(el,{childList:true,subtree:true,characterData:true});}
watch2048(dlg);

/*kiemKhach1355: ngay Viet Nam + han cho mang + vien do dung o cho ho so sinh*/
const vnToday1355=()=>{try{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()),o={};p.forEach(x=>o[x.type]=x.value);return o.year+"-"+o.month+"-"+o.day;}catch(e){const n=new Date();return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");}};
const fetch1355=(url,opt,ms)=>{const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);return fetch(url,Object.assign({},opt,{signal:c.signal})).finally(()=>clearTimeout(t));};
function markBad1355(els){els=els.filter(Boolean);els.forEach(el=>{el.setAttribute("aria-invalid","true");el.style.outline="3px solid #B3261E";el.style.outlineOffset="1px";const clear=()=>{el.removeAttribute("aria-invalid");el.style.outline="";el.style.outlineOffset="";};el.addEventListener("input",clear,{once:true});el.addEventListener("change",clear,{once:true});});const f=els[0];if(f){f.scrollIntoView({behavior:"smooth",block:"center"});try{f.focus({preventScroll:true});}catch(e){f.focus();}}}
function stash1355(){try{
  if(step===1){if($("bDay").value!=="")draft.day=Number($("bDay").value);if($("bMonth").value!=="")draft.month=Number($("bMonth").value);if($("bYear").value!=="")draft.year=Number($("bYear").value);
    draft.calendar=box.querySelectorAll('[name=bCal]')[1].checked?"lunar":"solar";draft.leap=draft.calendar==="lunar"&&$("bLeap").checked?1:0;
    const g=[...box.querySelectorAll('[name=bGender]')].findIndex(c=>c.checked);if(g>=0)draft.gender=g===1?"nu":"nam";}
  else if(step===2){const v=[...box.querySelectorAll('[name=bConf]')].findIndex(c=>c.checked);
    if(v===0){draft.hour_confidence="exact";draft.hour=$("bHour").value===""?"":Number($("bHour").value);draft.minute=$("bMinute").value===""?0:Number($("bMinute").value);}
    else if(v>0){const list=v===1?BUOI:MOC,name=v===1?"bBuoi":"bMoc";const i=[...box.querySelectorAll(`[name=${name}]`)].findIndex(c=>c.checked);
      draft.hour_confidence=v===1?"buoi":"khong_nho";if(i>=0)draft.candidates=list[i][1];}}
  else{draft.birthplace=$("bPlace").value.trim();draft.events=$("bEvents").value.trim();draft.tzOffset=$("bTz").value===""?null:+$("bTz").value;}
}catch(e){}}
function choices(list,name,label){ /*kiemKhach1222-2143: nhom radio co nhan nhom, aria-label dich qua TR2048*/
  return `<div role="radiogroup" aria-label="${esc(label||"")}">${list.map((c,i)=>`<label style="display:block;background:#fff;border:1px solid #ddd2bf;border-radius:7px;padding:13px 15px;margin:9px 0;font-size:17px;cursor:pointer">
  <input type="radio" name="${name}" value="${i}" style="width:auto;margin-right:10px">${esc(c[0])}</label>`).join("")}</div>`;
}
function render(){
  msg.textContent="";dlg.querySelector("#birthBack").style.visibility=step===1?"hidden":"visible";
  dlg.querySelector("#birthNext").textContent=step===3?"Lưu ngày giờ sinh của con":"Tiếp tục";
  if(step===1){
    box.innerHTML=`<label for="bDay">Ngày sinh của con</label>
    <div style="display:flex;gap:8px"><input id="bDay" aria-label="Ngày" type="text" inputmode="numeric" autocomplete="bday-day" enterkeyhint="next" maxlength="2" placeholder="Ngày" value="${draft.day||""}">
    <input id="bMonth" aria-label="Tháng" type="text" inputmode="numeric" autocomplete="bday-month" enterkeyhint="next" maxlength="2" placeholder="Tháng" value="${draft.month||""}">
    <input id="bYear" aria-label="Năm" type="text" inputmode="numeric" autocomplete="bday-year" enterkeyhint="done" maxlength="4" placeholder="Năm" value="${draft.year||""}"></div>
    <p class="privacy">Con gõ ngày đủ 2 số, thầy tự chuyển sang tháng rồi năm giúp con.</p>
    <label>Ngày trên là lịch nào?</label>
    <div role="group" aria-label="Loại lịch ngày sinh" style="display:flex;gap:0;border:1.5px solid #a33e22;border-radius:12px;overflow:hidden;margin:6px 0 10px">
    <label style="flex:1;order:2;position:relative;margin:0"><input type="radio" name="bCal" value="solar" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer"><span id="bSegSolar" style="display:flex;align-items:center;justify-content:center;min-height:52px;font-size:18px;font-weight:800;background:#173831;color:#fff">Dương lịch</span></label></div>
    <label style="flex:1;order:1;position:relative;margin:0"><input type="radio" name="bCal" value="lunar" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer"><span id="bSegLunar" style="display:flex;align-items:center;justify-content:center;min-height:52px;font-size:18px;font-weight:800;background:#fff;color:#173831">Âm lịch</span></label>
    <label id="bCalDateRow" style="display:block;margin:0 0 8px;font-size:16px">Hoặc bấm vào ô lịch dương này để chọn ngày<input type="date" id="bCalDate" enterkeyhint="done" data-kk0343="1" aria-label="Chọn ngày sinh dương lịch" style="display:block;width:100%;min-height:52px;box-sizing:border-box;font-size:17px;margin-top:6px;padding:10px 12px" autocomplete="bday" data-kk0143="1"></label>
    <label id="bLeapRow" style="display:none;align-items:center;gap:10px;min-height:52px;font-size:17px"><input type="checkbox" id="bLeap" style="width:26px;height:26px">Con sinh vào tháng nhuận</label>
    <label>Con là</label>${choices([["Nam"],["Nữ"]],"bGender","Con là")}`;
    const adv=(id,next,len)=>{const el=$(id);el.oninput=()=>{el.value=el.value.replace(/\D/g,"").slice(0,len);if(el.value.length===len&&next)$(next).focus();};};
    adv("bDay","bMonth",2);adv("bMonth","bYear",2);adv("bYear",null,4);
    /*amDuong2136: o lich duong hien that, cham truc tiep tren iPhone; huy chon giu nguyen*/
    $("bCalDate").max=vnToday1355();
    $("bCalDate").onchange=e=>{if(!e.target.value)return;const p=e.target.value.split("-");
      $("bDay").value=+p[2];$("bMonth").value=+p[1];$("bYear").value=p[0];
      const r=box.querySelectorAll('[name=bCal]');r[0].checked=true;r[1].checked=false;syncLeap();/*amDuong2136 duong=[0] nhu cu*/
      let both="dương lịch "+p[2]+"/"+p[1]+"/"+p[0];
      if(typeof solarToLunar==="function"){const l=solarToLunar(+p[2],+p[1],+p[0]);both+=", tức âm lịch "+String(l.day).padStart(2,"0")+"/"+String(l.month).padStart(2,"0")+"/"+l.year+(l.leap?" nhuận":"");}
      msg.style.color="#2e5b23";msg.textContent="Ngày sinh của con: "+both+".";};
    const cal=box.querySelectorAll('[name=bCal]'),gen=box.querySelectorAll('[name=bGender]');
    cal[draft.calendar==="lunar"?1:0].checked=true;
    const leapRow=$("bLeapRow"),leapBox=$("bLeap");leapBox.checked=!!draft.leap;
    const syncLeap=()=>{const lu=cal[1].checked;leapRow.style.display=lu?"flex":"none";if(!lu)leapBox.checked=false;const row=$("bCalDateRow");if(row)row.style.display=lu?"none":"block";const sl=$("bSegLunar"),ss=$("bSegSolar");if(sl){sl.style.background=lu?"#173831":"#fff";sl.style.color=lu?"#fff":"#173831";}if(ss){ss.style.background=lu?"#fff":"#173831";ss.style.color=lu?"#173831":"#fff";}};/*amDuong2136*/
    cal.forEach(c=>c.onchange=syncLeap);syncLeap();
    if(draft.gender)gen[draft.gender==="nu"?1:0].checked=true;
  }else if(step===2){
    box.innerHTML=`<label>Con sinh vào lúc nào?</label>
    ${choices([["Con biết giờ sinh"],["Con chỉ nhớ buổi"],["Con không nhớ giờ"]],"bConf","Con sinh vào lúc nào?")}
    <div id="bHourBox"></div>`;
    const conf=box.querySelectorAll('[name=bConf]');
    conf[draft.hour_confidence==="buoi"?1:draft.hour_confidence==="khong_nho"?2:0].checked=true;
    const show=()=>{
      const v=[...conf].findIndex(c=>c.checked),hb=$("bHourBox");
      if(v===0)hb.innerHTML=`<label for="bHour">Giờ sinh (0–23 giờ) và phút</label>
        <div style="display:flex;gap:8px"><input id="bHour" aria-label="Giờ" type="text" inputmode="numeric" enterkeyhint="next" maxlength="2" placeholder="Giờ" value="${draft.hour??""}" autocomplete="off" data-kk0143="1">
        <input id="bMinute" aria-label="Phút" type="text" inputmode="numeric" enterkeyhint="done" maxlength="2" placeholder="Phút" value="${draft.minute??0}" autocomplete="off" data-kk0143="1"></div>
        <p class="privacy">Con gõ giờ đủ 2 số, thầy tự chuyển sang phút giúp con. Giấy chứng sinh thường có ghi giờ. Sinh từ 23:00 đến 23:59, ngày lập lá số tính sang hôm sau. Sinh từ 00:00 đến 00:59, thầy tính đúng ngày con ghi.</p>`;
      else if(v===1)hb.innerHTML=`<label>Con sinh vào buổi nào?</label>${choices(BUOI,"bBuoi","Con sinh vào buổi nào?")}`;
      else hb.innerHTML=`<p class="privacy">Không sao. Con hỏi người có mặt lúc con sinh, hoặc nhớ lại mốc này:</p>
        <label>Lúc con sinh, nhà mình đang thế nào?</label>${choices(MOC,"bMoc","Lúc con sinh, nhà mình đang thế nào?")}`;
    };
    const wireHour=()=>{const hb2=$("bHour");if(hb2){hb2.oninput=()=>{hb2.value=hb2.value.replace(/\D/g,"").slice(0,2);if(hb2.value.length===2)$("bMinute").focus();};
      $("bMinute").oninput=e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,2);};}};
    conf.forEach(c=>c.onchange=()=>{show();wireHour();});show();wireHour();
  }else{
    box.innerHTML=`<label for="bPlace">Nơi con sinh (tỉnh, thành hoặc nước)</label>
    <input id="bPlace" type="text" maxlength="80" enterkeyhint="next" placeholder="Ví dụ: Hà Nội" value="${esc(draft.birthplace)}" autocomplete="off" data-kk0143="1">
    <label for="bTz">Giờ sinh ở nơi đó theo múi giờ nào?</label>
    <select id="bTz" style="width:100%;box-sizing:border-box;min-height:52px;font-size:17px;padding:10px 12px;margin:4px 0 8px" autocomplete="off" data-kk0143="1">
      <option value="7">Việt Nam, Thái Lan (UTC+7)</option>
      <option value="13">Samoa, Tonga (UTC+13)</option>
      <option value="12">New Zealand giờ mùa đông (UTC+12)</option>
      <option value="11">Úc phía đông giờ mùa hè, đảo Solomon (UTC+11)</option>
      <option value="10">Úc phía đông giờ mùa đông (UTC+10)</option>
      <option value="9.5">Úc miền giữa giờ mùa hè (UTC+9:30)</option>
      <option value="9">Nhật Bản, Hàn Quốc (UTC+9)</option>
      <option value="8">Trung Quốc, Singapore, Malaysia (UTC+8)</option>
      <option value="6.5">Myanmar (UTC+6:30)</option>
      <option value="6">Bangladesh (UTC+6)</option>
      <option value="5.75">Nepal (UTC+5:45)</option>
      <option value="5.5">Ấn Độ (UTC+5:30)</option>
      <option value="5">Pakistan (UTC+5)</option>
      <option value="4.5">Afghanistan (UTC+4:30)</option>
      <option value="4">Dubai, Azerbaijan (UTC+4)</option>
      <option value="3.5">Iran (UTC+3:30)</option>
      <option value="3">Nga (Moscow), Thổ Nhĩ Kỳ (UTC+3)</option>
      <option value="2">Ai Cập, Nam Phi; Đức, Pháp giờ mùa hè (UTC+2)</option>
      <option value="1">Đức, Pháp, Ba Lan giờ mùa đông (UTC+1)</option>
      <option value="0">Anh giờ mùa đông, Iceland (UTC+0)</option>
      <option value="-1">Quần đảo Azores giờ mùa đông (UTC-1)</option>
      <option value="-2">Đảo Fernando de Noronha, Brazil (UTC-2)</option>
      <option value="-3">Brazil, Argentina (UTC-3)</option>
      <option value="-3.5">Canada Newfoundland giờ mùa đông (UTC-3:30)</option>
      <option value="-4">Canada phía đông, Chile giờ mùa đông (UTC-4)</option>
      <option value="-5">Mỹ phía đông giờ mùa đông (UTC-5)</option>
      <option value="-6">Mỹ miền giữa giờ mùa đông (UTC-6)</option>
      <option value="-7">Mỹ miền núi giờ mùa đông (UTC-7)</option>
      <option value="-8">Mỹ phía tây giờ mùa đông (UTC-8)</option>
      <option value="-9">Alaska giờ mùa đông (UTC-9)</option>
      <option value="-10">Hawaii (UTC-10)</option>
      <option value="-11">Samoa thuộc Mỹ (UTC-11)</option>
      <option value="">Con chưa rõ múi giờ nơi sinh</option>
    </select><!--kiemKhach1728-->
    <p class="privacy">Sinh ngoài Việt Nam, con chọn múi giờ nơi sinh ở ô trên. Thầy quy đổi giờ sinh ở nơi đó về giờ Việt Nam rồi mới lập lá số. Con chưa rõ múi giờ thì chọn ý cuối, thầy chưa lập lá số vội và không tự đoán múi giờ cho con. Con chọn múi giờ đúng vào ngày sinh nhé: nơi có giờ mùa hè thì vào mùa hè múi giờ cộng thêm một giờ so với mùa đông.</p>
    <label for="bEvents">Hai, ba sự kiện lớn trong đời con, kèm năm (nếu con nhớ)</label>
    <input id="bEvents" type="text" maxlength="200" enterkeyhint="done" placeholder="Ví dụ: cưới năm 2015, đổi việc năm 2020" value="${esc(draft.events)}" autocomplete="off" data-kk0143="1">
    <p class="privacy">Sự kiện lớn giúp thầy đối chiếu khi giờ sinh chưa rõ. Chưa nhớ thì để trống cũng được.</p>
    <div id="bSummary"></div>`;
    $("bTz").value=(draft.tzOffset==null?"7":String(draft.tzOffset));
    preview();
  }
}
async function preview(){
  try{
    const r=await fetch1355(API+"/agent/birth/compute",{method:"POST",
      headers:{"Content-Type":"application/json"},body:JSON.stringify(draft)},10000);/*kiemKhach1355*/
    const d=await r.json().catch(()=>null);if(!r.ok||!d||!d.ok)return;
    const s=d.summary;
    $("bSummary").innerHTML=`<p class="privacy" style="font-size:16px;color:#2b2118">
      Ngày giờ sinh của con: âm lịch ${s.lunar.day}/${s.lunar.month}/${s.lunar.year}${s.lunar.leap?" nhuận":""},
      năm ${esc(s.canchiYear)}${s.canh?", canh "+esc(s.canh):""}. ${esc(s.confidenceText)}.${s.note?" "+esc(s.note):""}</p>`;
  }catch(e){}
}
function collect(){
  if(step===1){
    draft.day=Number($("bDay").value);draft.month=Number($("bMonth").value);draft.year=Number($("bYear").value);
    const vnYear1355=Number(vnToday1355().slice(0,4));
    if(!(draft.day>=1&&draft.day<=31&&draft.month>=1&&draft.month<=12&&draft.year>=1900&&draft.year<=vnYear1355)){
      msg.textContent="Con cho thầy đủ ngày, tháng, năm sinh nhé. Ví dụ ngày 26, tháng 2, năm 1987.";
      markBad1355([!(draft.day>=1&&draft.day<=31)&&$("bDay"),!(draft.month>=1&&draft.month<=12)&&$("bMonth"),!(draft.year>=1900&&draft.year<=vnYear1355)&&$("bYear")]);return false;}/*kiemKhach1355*/
    if(box.querySelectorAll('[name=bCal]')[0].checked){
      const dt=new Date(draft.year,draft.month-1,draft.day);
      const dStr1355=draft.year+"-"+String(draft.month).padStart(2,"0")+"-"+String(draft.day).padStart(2,"0");
      if(dt.getFullYear()!==draft.year||dt.getMonth()!==draft.month-1||dt.getDate()!==draft.day||dStr1355>vnToday1355()){
        msg.textContent="Ngày sinh này chưa đúng con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.";markBad1355([$("bDay"),$("bMonth"),$("bYear")]);return false;}}/*kiemKhach1355*/
    draft.calendar=box.querySelectorAll('[name=bCal]')[1].checked?"lunar":"solar";draft.leap=draft.calendar==="lunar"&&$("bLeap").checked?1:0;
    if(draft.calendar==="lunar"&&typeof solarToLunar==="function"){/*amDuong2136 ngay am phai co that ke ca thang nhuan*/
      let found=null;for(let k=0;k<500;k++){const dt2=new Date(draft.year-1,11,1+k);const l2=solarToLunar(dt2.getDate(),dt2.getMonth()+1,dt2.getFullYear());
        if(l2.day===draft.day&&l2.month===draft.month&&l2.year===draft.year&&!!l2.leap===!!draft.leap){found=dt2;break;}}
      if(!found||found>new Date()){msg.textContent=!found?"Ngày âm lịch này chưa có thật con ạ, có thể tháng đó chỉ có 29 ngày hoặc năm đó không có tháng nhuận như con đánh dấu. Con kiểm lại ngày, tháng, năm âm lịch giúp thầy nhé.":"Ngày sinh con ghi đang ở tương lai, chưa tới ngày đó con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.";markBad1355([$("bDay"),$("bMonth"),$("bYear")]);return false;}}
    const g=[...box.querySelectorAll('[name=bGender]')].findIndex(c=>c.checked);
    if(g<0){msg.textContent="Con cho thầy biết con là nam hay nữ nhé.";markBad1355([...box.querySelectorAll('[name=bGender]')]);return false;}/*kiemKhach1355*/
    draft.gender=g===1?"nu":"nam";
  }else if(step===2){
    const v=[...box.querySelectorAll('[name=bConf]')].findIndex(c=>c.checked);
    if(v===0){
      draft.hour_confidence="exact";draft.hour=Number($("bHour").value);draft.minute=Number($("bMinute").value||0);
      if($("bHour").value===""||!(draft.hour>=0&&draft.hour<=23&&draft.minute>=0&&draft.minute<=59)){
        msg.textContent="Giờ sinh từ 0 đến 23, phút từ 0 đến 59, con kiểm lại giúp thầy nhé.";
        markBad1355([($("bHour").value===""||!(draft.hour>=0&&draft.hour<=23))&&$("bHour"),!(draft.minute>=0&&draft.minute<=59)&&$("bMinute")]);return false;}/*kiemKhach1355*/
      draft.candidates=[];
    }else{
      const list=v===1?BUOI:MOC,name=v===1?"bBuoi":"bMoc";
      const i=[...box.querySelectorAll(`[name=${name}]`)].findIndex(c=>c.checked);
      if(i<0){msg.textContent="Con chọn một ý gần nhất, hoặc ý con không nhớ nhé.";markBad1355([...box.querySelectorAll(`[name=${name}]`)]);return false;}/*kiemKhach1355*/
      draft.hour_confidence=v===1?"buoi":"khong_nho";draft.hour=null;draft.minute=null;
      draft.candidates=list[i][1];
    }
  }else{
    draft.birthplace=$("bPlace").value.trim();draft.events=$("bEvents").value.trim();draft.tzOffset=$("bTz").value===""?null:+$("bTz").value;
  }
  return true;
}
async function save(){
  /* birth1832: kiem trang thai HTTP that, khong bao da luu khi chua luu duoc */
  birth={...draft};
  let localOk1355=true;try{localStorage.setItem("dhtl_birth",JSON.stringify(birth));}catch(e){localOk1355=false;}/*kiemKhach1355*/
  const token=localStorage.getItem("dhtl_session")||"";
  const nextBtn=dlg.querySelector("#birthNext");
  nextBtn.disabled=true;msg.textContent="Thầy đang lưu ngày giờ sinh của con…";
  let summary=null,serverOk=false,serverErr="";
  try{
    const r=await fetch1355(API+(token?"/agent/birth":"/agent/birth/compute"),{method:"POST",
      headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},
      body:JSON.stringify(birth)},20000);/*kiemKhach1355*/
    const d=await r.json().catch(()=>null);
    if(r.ok&&d&&d.ok){serverOk=true;summary=d.summary||null;}
    else serverErr=(d&&(d.message||d.error))||("mã "+r.status);
  }catch(e){serverErr=(e&&e.name==="AbortError")?"mạng đang chậm, thầy chờ lâu chưa thấy trả lời":"mạng đang chập chờn";}/*kiemKhach1355*/
  nextBtn.disabled=false;
  if(token&&!serverOk){
    msg.textContent=(localOk1355?"Thầy giữ tạm ngày giờ sinh trên máy này, nhưng chưa lưu vào tài khoản của con được (":"Máy này không cho thầy giữ tạm, mà thầy cũng chưa lưu vào tài khoản của con được (")+serverErr+"). Con kiểm mạng rồi bấm Lưu lại giúp thầy nhé, thầy chưa báo là đã lưu đâu.";/*kiemKhach1355*/
    nextBtn.textContent="Lưu lại ngày giờ sinh của con";
    updateBtn();
    if(window.DHTL_SUBJECT_REFRESH)DHTL_SUBJECT_REFRESH();
    return;
  }
  msg.textContent="";
  dlg.close();updateBtn();
  if(window.DHTL_SUBJECT_REFRESH)DHTL_SUBJECT_REFRESH();
  const log=$("log"),d=document.createElement("div");d.className="msg teacher";
  const where=token?"Thầy đã lưu ngày giờ sinh của con vào tài khoản.":(localOk1355?"Thầy đang giữ ngày giờ sinh của con trên máy này. Con đăng nhập thì thầy lưu vào tài khoản để đổi máy vẫn nhớ.":"Máy này không cho thầy giữ ngày giờ sinh, đóng trang là mất con ạ. Con đăng nhập rồi cho thầy lại ngày giờ sinh để thầy lưu vào tài khoản nhé.");/*kiemKhach1355*/
  const base=summary?where+" Âm lịch "+summary.lunar.day+"/"+summary.lunar.month+"/"+summary.lunar.year+", năm "+summary.canchiYear+(summary.canh?", canh "+summary.canh:"")+". "+summary.confidenceText+".":where;
  d.innerHTML="";
  d.appendChild(document.createTextNode(base+" Từ nay thầy xem giai đoạn đời con dựa trên nền này, không hỏi lại nữa. "));
  const a=document.createElement("a");a.textContent=birth.hour==null?"Tìm giờ sinh cùng thầy":"Xem lá số đầy đủ";
  if(birth.hour==null)d.appendChild(document.createTextNode("Con chưa biết giờ sinh nên thầy chưa lập lá số được, vì thiếu giờ là thiếu một trụ. Con xem giấy chứng sinh, hỏi mẹ hoặc người có mặt lúc con sinh, hoặc nhớ lại sáng hay tối, gần bữa cơm nào rồi kể thầy nghe nhé. "));
  a.style.cssText="color:#8c2f22;font-weight:700";
  /* Khong dua ngay gio sinh vao duong link: giu trong bo nho phien cua trinh duyet */
  a.href="tu-vi-online.html";
  a.onclick=()=>{try{sessionStorage.setItem("dhtl_laso_prefill",JSON.stringify({birth:birth,ts:Date.now()}));}catch(e){}};
  d.appendChild(a);
  tr2048(d);log.appendChild(d);log.scrollTop=log.scrollHeight;
}
dlg.querySelector("#birthNext").onclick=()=>{if(!collect())return;if(step<3){step++;render();}else save();};
dlg.querySelector("#birthBack").onclick=()=>{if(step>1){stash1355();step--;render();}};/*kiemKhach1355*/
dlg.querySelector("#birthClose").onclick=()=>dlg.close();
function openBirth(){draft=birth?{...birth}:{};step=1;render();dlg.showModal();}
const btn=document.createElement("button");btn.type="button";btn.id="birthBtn";
function updateBtn(){btn.textContent=trStr2048(birth?"Ngày giờ sinh của con ✓":"Ngày giờ sinh của con");}
updateBtn();btn.onclick=openBirth;
const sub=document.getElementById("subLinks");if(sub)sub.insertBefore(btn,sub.firstChild);
const chips=$("chips");
if(chips){const c=document.createElement("button");c.type="button";
  c.textContent=trStr2048("Thầy xem năm tới cho con");
  c.onclick=()=>{if(!birth){openBirth();return;}
    const input=$("input");input.value=trStr2048("Thầy xem năm tới cho con dựa trên ngày giờ sinh của con");
    $("form").requestSubmit();};
  chips.appendChild(c);}
/* Đã đăng nhập: lấy hồ sơ từ máy chủ nếu máy này chưa có */
(async()=>{const token=localStorage.getItem("dhtl_session")||"";if(!token||birth)return;
  try{const r=await fetch1355(API+"/agent/birth",{headers:{Authorization:"Bearer "+token}},10000);/*kiemKhach1355*/
    const d=await r.json().catch(()=>null);
    if(r.ok&&d&&d.ok&&d.birth&&(localStorage.getItem("dhtl_session")||"")===token){/*kiemKhach2058: ho so ve muon lech phien khong ghi ngay sinh nguoi truoc len may tai khoan moi*/birth=d.birth;localStorage.setItem("dhtl_birth",JSON.stringify(birth));updateBtn();if(window.DHTL_BIRTH&&DHTL_BIRTH.daily)DHTL_BIRTH.daily();}
  }catch(e){}})();
window.addEventListener("storage",e=>{if(!e||(e.key!=="dhtl_session"&&e.key!=="dhtl_birth"&&e.key!==null))return;/*kiemKhach2058: doi/dang xuat tai khoan o tab khac thi bo ngay sinh nguoi truoc, tai ho so tai khoan hien tai*/
 try{birth=JSON.parse(localStorage.getItem("dhtl_birth")||"null");}catch(_){birth=null;}
 updateBtn();if(typeof renderDaily==="function")renderDaily();
 const token2058=localStorage.getItem("dhtl_session")||"";
 if(token2058&&!birth){fetch1355(API+"/agent/birth",{headers:{Authorization:"Bearer "+token2058}},10000).then(r=>r.json().catch(()=>null).then(d=>({r,d}))).then(({r,d})=>{if(r.ok&&d&&d.ok&&d.birth&&(localStorage.getItem("dhtl_session")||"")===token2058){birth=d.birth;try{localStorage.setItem("dhtl_birth",JSON.stringify(birth));}catch(_){}updateBtn();if(typeof renderDaily==="function")renderDaily();}}).catch(()=>{});}});

/* Thẻ Hôm nay của con — đề xuất mỗi ngày từ ngày giờ sinh */
const dailyCard=document.createElement("section");dailyCard.id="dailyCard";
dailyCard.className="dailyCard";
const todayBox=document.getElementById("todayBox");if(todayBox)todayBox.appendChild(dailyCard);
async function renderDaily(){
  const token=localStorage.getItem("dhtl_session")||"";
  dailyCard.style.display=""; /* needsBirthFix */
  if(!birth){
    dailyCard.innerHTML=`<strong style="font-size:19px">Hôm nay của con</strong>
    <p style="margin:8px 0">Con cho thầy ngày giờ sinh, mỗi ngày thầy sẽ nhắc con: cẩn thận gì, mặc màu gì, làm gì, giờ nào tốt. Con càng cung cấp nhiều thông tin, thầy càng có thể hỗ trợ cho con tốt hơn. Con an tâm, những thông tin của con sẽ được giữ bí mật và không chia sẻ với bất kỳ ai.</p>`;
    const b=document.createElement("button");b.type="button";b.textContent="Cho thầy dữ kiện sinh";
    b.className="dailyBtn";
    b.onclick=openBirth;dailyCard.appendChild(b);return;
  }
  try{
    const r=await fetch1355(API+"/agent/daily",{method:"POST",
      headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},
      body:JSON.stringify({birth})},15000);/*kiemKhach1355*/
    const d=await r.json().catch(()=>null);if(!r.ok||!d||!d.ok||!d.daily)throw 0;
    const t=d.daily;
    if(t.needsBirth){birth=null;dailyCard.innerHTML='<strong style="font-size:19px">Hôm nay của con</strong><p style="margin:8px 0">Con cho thầy ngày giờ sinh, mỗi ngày thầy nhắc con màu mặc, giờ tốt và điều cẩn thận nhé.</p>';const b2=document.createElement("button");b2.type="button";b2.textContent="Cho thầy dữ kiện sinh";b2.className="dailyBtn";b2.onclick=openBirth;dailyCard.appendChild(b2);return;}
    dailyCard.innerHTML=`<strong style="font-size:19px">Hôm nay của con</strong>
    <div class="dailySub">${esc(t.date)} · ${esc(t.lunarText)} · ngày ${esc(t.dayCanChi)}</div>
    <p style="margin:10px 0 4px">🕐 Giờ tốt nhất: <strong>${esc(t.bestHour.canh)} ${esc(t.bestHour.gio)}</strong>
    <span class="dailySub">(giờ tốt: ${t.goodHours.map(g=>esc(g.gio)).join(", ")})</span></p>
    <p style="margin:4px 0">👕 Mặc: ${esc(t.colors)}</p>
    <p style="margin:4px 0">🌿 ${esc(t.shouldDo)}</p>
    <p style="margin:4px 0">🐢 ${esc(t.shouldSlow)}</p>
    <p style="margin:4px 0">⚠️ Cẩn thận: ${esc(t.care)}.</p>`;
    const b=document.createElement("button");b.type="button";b.textContent=trStr2048("Thầy nói thêm về hôm nay");
    b.className="dailyBtn";
    b.onclick=()=>{const input=$("input");
      input.value=trStr2048("Thầy nói thêm về hôm nay cho con: con mặc màu gì, giờ nào tốt, nên làm gì và cẩn thận gì?");
      $("form").requestSubmit();};
    dailyCard.appendChild(b);
  }catch(e){dailyCard.innerHTML='<strong style="font-size:19px">Hôm nay của con</strong><p style="margin:8px 0">Thầy đang bận xem cho nhiều người, thầy chưa xem hôm nay cho con được.</p>';const b3=document.createElement("button");b3.type="button";b3.textContent="Thử lại";b3.className="dailyBtn";b3.onclick=renderDaily;dailyCard.appendChild(b3);}
}
renderDaily();
const _save=save;save=async function(){await _save();renderDaily();};

watch2048(dailyCard);watch2048(btn);watch2048(document.getElementById("chips"));
window.DHTL_BIRTH={get:()=>birth,open:openBirth,daily:renderDaily};
})();

/*fixToanBo2121*/
