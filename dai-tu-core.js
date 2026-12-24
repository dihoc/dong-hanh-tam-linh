/*daiTuCore pagespeed-tiep*/
(function(){
"use strict";
if(window.__daiTu1840)return;window.__daiTu1840=1;
var path=location.pathname;
/*tach3TheGioi2212: 3 the gioi rieng, lang tu pathname, link o lai the gioi*/
var _seg=path.split("/")[1];
var world=_seg==="en"?"en":_seg==="cn"?"zh":"vi";
var lang=world;/*loaiTiengAnh0543*/
var root=world==="en"?"/en/":world==="zh"?"/cn/":"/";
var inSub=/^\/(baiviet|en\/article|cn\/article)\//.test(path);
var DT={
 vi:{brand:"Đồng Hành Tâm Linh",navLabel:"Điều hướng chính",chipsLabel:"Riêng tư và chi phí",pages:["Trang chủ","Xem quẻ","Lá số","Hỏi thầy","Tài khoản của con"],
  search:"Tìm việc con muốn xem…",noHit:"Thầy chưa thấy việc nào khớp chữ con gõ. Con gõ ngắn lại, hoặc chọn một việc ở dưới nhé.",
  chips:[],
  steps:["1 · Ngày giờ sinh","2 · Kiểm tra lại","3 · Lá số của con"],
  artH:"Điều cần nhớ",artP:"Con đọc xong mà còn vướng, cứ hỏi thầy tiếp đúng việc trong bài. Lượt đầu miễn phí, hỏi thêm 10 điểm.",
  artBtn:"Hỏi thầy về bài này · Lượt đầu miễn phí, hỏi thêm 10 điểm",
  artPre:function(t){return "Thầy ơi, con vừa đọc bài "+t+", con muốn hỏi thêm ạ"}},
 en:{brand:"Calm Heart Guidance",navLabel:"Main navigation",chipsLabel:"Privacy and cost",pages:["Home","Readings","Birth chart","Ask","Account"],
  search:"Search what you would like to ask…",noHit:"Nothing matches what you typed yet. Try shorter words, or pick a topic below.",
  chips:[],
  steps:["1 · Birth date & time","2 · Check again","3 · Your birth chart"],
  artH:"Keep in mind",artP:"If something still feels unclear after reading, ask the teacher about this very matter. First question free, follow-ups 10 points.",
  artBtn:"Ask about this article · First question free, follow-ups 10 points",
  artPre:function(t){return "Teacher, I just read the article "+t+" and would like to ask more"}},
 zh:{brand:"同行心灵",navLabel:"主要导航",chipsLabel:"隐私与费用",pages:["首页","求签","命盘","问老师","账户"],
  search:"搜索你想问的事…",noHit:"还没有与你输入相符的事项。试着写短一点，或在下面选一项。",
  chips:[],
  steps:["1 · 出生日期与时辰","2 · 再核对一次","3 · 你的命盘"],
  artH:"记住这一点",artP:"读完若还有疑惑，就这篇文章的事继续问老师。第一问免费，追问 10 点。",
  artBtn:"就这篇文章问老师 · 第一问免费，追问 10 点",
  artPre:function(t){return "老师，我刚读完《"+t+"》，想再问问"}}}[lang];
function el(html){var d=document.createElement("div");d.innerHTML=html;return d.firstElementChild;}
/* thanh trên máy tính */
var pageFiles=["","xem-que","tu-vi-online","hoi-thay","tai-khoan"];/*tach3TheGioi2212*/
var pages=pageFiles.map(function(f,i){return [f,DT.pages[i]]});
var top=el('<header class="dt-topbar"><a class="dt-brand" href="'+root+'">'+DT.brand+'</a><nav aria-label="'+DT.navLabel+'">'+
  pages.map(function(p){var cur=p[0]?path.endsWith("/"+p[0]):(path===root||path===root+"./");
    return '<a href="'+root+p[0]+'"'+(cur?' aria-current="page"':'')+'>'+p[1]+"</a>";}).join("")+"</nav></header>");
if(!(path===root||path===root+"./"))document.body.insertBefore(top,document.body.firstChild);
/* xamCu1850: trang chủ chỉ nghi thức xin xăm, không khối lối tắt che/đẩy cảnh */
/* xem quẻ: tìm kiếm + nhóm theo việc */
if(/xem-que(?:\.html)?$/.test(path)){
  var h=document.querySelector("h1");
  if(h){var s=el('<div><input class="dt-search" type="search" maxlength="80" enterkeyhint="search" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="'+DT.search+'" aria-label="'+DT.search+'"/*tach3TheGioi2212*/ autocomplete="off" data-kk0143="1"></div>');
    h.parentNode.insertBefore(s,h.nextSibling);
    /*kiemKhach2200: tim theo chu trong the viec, co loi bao khi khong thay*/
    var msg=el('<p class="dt-search-msg" aria-live="polite" style="display:none;font-weight:700"></p>');
    s.appendChild(msg);
    function norm1420(x){return (x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");}/*kiemKhach1420: go khong dau van khop*/
    var SYN1510={"xin-que":"xin xam quan am que xam moi ngay oracle stick guanyin guan yin daily fortune 求签 观音灵签 每日一签 quan am xin xam guanyin 观音灵签 观音","bang-tra-100":"bang tra 100 que xam quan am tra que theo so y nghia que oracle sticks list guanyin 观音灵签 一百签 查签 quan am tra que guanyin 观音灵签 查签","la-so":"tu vi la so cung menh cung than gio sinh ngay sinh birth chart astrology ziwei 紫微斗数 命盘 八字 生辰 tu vi la so tu vi dau so ziwei 紫微斗数 紫微","hoi-viec":"hoi thay cau hoi phong van tim viec xin viec ung tuyen interview job ask question 面试 找工作 求职 提问 hoi thay ask teacher 问老师","viec-quyet-som":"phong van tim viec xin viec ung tuyen viec lam interview job 面试 找工作 mai hoa mai hoa dich so meihua 梅花易数 梅花","viec-nhieu-phia":"phong van tim viec xin viec ung tuyen viec lam interview job 面试 找工作 luc hao kinh dich gieo que ba dong xu sau hao iching i ching 六爻 易经 周易","ba-la-bai":"phong van tim viec xin viec ung tuyen interview job tarot 面试 找工作 塔罗","lich-am":"lich am ngay am can chi lunar calendar 黄历 农历 lich am am lich lunar calendar 黄历 农历","ngay-tot":"chon ngay tot xem ngay auspicious date 择日 黄道吉日 chon ngay xem ngay tot auspicious 择日 黄道吉日","ba-la-bai":"tarot ba la bai three cards 塔罗 tarot ba la bai three cards 塔罗 phong van tim viec xin viec ung tuyen interview job 面试 找工作","giac-mo":"giai mong giac mo dream 解梦 周公解梦 giai mong dream 解梦","ban-tay":"chi tay xem tay palm 手相 chi tay xem tay palmistry 手相","khuon-mat":"nhan tuong khuon mat face reading 面相 nhan tuong xem tuong physiognomy 面相","con-so":"than so hoc con so numerology 数字命理 than so hoc numerology 数字命理","so-dien-thoai":"so dien thoai phone number 手机号 so dien thoai phone 手机号","lap-ban":"ky mon ky mon don giap qimen 奇门遁甲 奇门"};/*seoQuanAmTuVi1510*/

    /*tuKhoaAn0529: tu khoa an ten cu Mai Hoa/Luc Hao/Kinh Dich/Ky Mon/Tarot/Tu Vi/Quan Am chi cho tim kiem, giao dien giu ten de hieu*/
    /*ra6Nhom0515: tim phong van/viec lam dua Hoi thay len dau, cong cu hop viec truoc lich/van nam*/
    var jobBox0515=el('<div id="xqJob0515" hidden style="margin:12px 0"></div>');
    s.parentNode.insertBefore(jobBox0515,s.nextSibling);
    var JOB0515={
     vi:[["Hỏi thầy về việc này · Lượt đầu miễn phí, hỏi thêm 10 điểm","hoi-thay"],["Việc cần quyết sớm","xem-que-mai-hoa"],["Việc nhiều phía, cần xem kỹ","xem-que-kinh-dich"],["Ba lá bài gợi ý","tarot-online"]],
     en:[["Ask the teacher about this · First question free, follow-ups 10 points","hoi-thay"],["A decision needed soon","xem-que-mai-hoa"],["A matter with many sides","xem-que-kinh-dich"],["Three-card guidance","tarot-online"]],
     zh:[["就这件事问老师 · 第一问免费，追问10点","hoi-thay"],["需要早做决定","xem-que-mai-hoa"],["事情牵涉多方","xem-que-kinh-dich"],["三张牌提示","tarot-online"]]}[lang]||[];
    function jobHit0515(q){return /(phong van|tim viec|xin viec|ung tuyen|viec lam|di lam|nghi viec|thang chuc|doi viec|interview|job hunt|apply for|career|resume|\bcv\b|面试|找工作|求职|升职|辞职|换工作)/.test(q);}
    function jobShow0515(q){var on=jobHit0515(q);jobBox0515.hidden=!on;
      if(on)jobBox0515.innerHTML=JOB0515.map(function(x,i){return '<a href="'+root+x[1]+'" style="display:flex;align-items:center;min-height:52px;padding:12px 14px;margin:0 0 8px;border:2px solid #A33E22;border-radius:14px;background:'+(i===0?"#173831":"#fff")+'!important;color:'+(i===0?"#FFF6E3":"#173831")+'!important;font-weight:800;font-size:17px;text-decoration:none">'+x[0]+'</a>';}).join("");}
    s.querySelector("input").addEventListener("input",function(e){if(typeof crisis==="function"&&crisis(e.target.value)){msg.style.display="none";msg.textContent="";jobBox0515.hidden=true;return;}/*kiemKhach1223-1313*/
      var q=norm1420(e.target.value.trim()).replace(/[^a-z0-9\u4e00-\u9fff]+/g," ").replace(/\s+/g," ").trim().replace(/cong viec/g,"viec"),shown=0;/*watchdog0542: dau gach/dau cau trong tu khoa (Mai-Hoa, i-ching, phong-van) van khop*/
      var toks=q.split(/\s+/).filter(function(w){return w.length>0;});/*kiemKhach1420: go 1 chu khong an het the*/
      document.querySelectorAll("main .xqThe, main .card").forEach(function(c){/*seoQuanAmTuVi1510: the that la xqThe, .card cu khong khop the nao*/
        var t=" "+norm1420((c.textContent||"")+" "+(SYN1510[c.getAttribute("data-xq")]||"")).replace(/[^a-z0-9\u4e00-\u9fff]+/g," ")+" ";
        var hit=toks.filter(function(w){return /[\u4e00-\u9fff]/.test(w)?t.indexOf(w)>=0:t.indexOf(" "+w+" ")>=0;}).length;
        var ok=!q||hit>=Math.max(1,Math.ceil(toks.length/2)); /*kiemKhach2200b: khop theo tung chu, "cong viec moi" van ra the viec can quyet som*/
        c.style.display=ok?"":"none";if(ok)shown++;
      });
      document.querySelectorAll("main .xqNhom").forEach(function(g){var any=false;g.querySelectorAll(".xqThe").forEach(function(c){if(c.style.display!=="none")any=true;});g.style.display=(!q||any)?"":"none";});/*seoQuanAmTuVi1510*/
      document.querySelectorAll("main .xqNhom").forEach(function(g){var any=false;g.querySelectorAll(".xqThe").forEach(function(c){if(c.style.display!=="none")any=true;});g.style.display=(!q||any)?"":"none";});/*seoQuanAmTuVi1510*/
      jobShow0515(q);if(jobHit0515(q))shown=Math.max(shown,1);/*ra6Nhom0515*/
      msg.style.display=q&&!shown?"block":"none";
      msg.textContent=q&&!shown?DT.noHit:"";/*tach3TheGioi2212*/
    });
    /*backTimKiem1743: quay lai sau khi xem the (bfcache hoac tai lai, trinh duyet khoi phuc chu trong o tim ma khong phat input) thi ap lai dung chu dang thay, dem dung ket qua, tieu diem ve the vua bam*/
    var _xqIn=s.querySelector("input");
    document.addEventListener("click",function(e){var a=e.target.closest?e.target.closest("main .xqThe a[href]"):null;if(a){try{sessionStorage.setItem("dhtl_xq_last1743",a.getAttribute("href"));}catch(_e){}}},true);
    function _xqBack1743(){
      if(_xqIn.value.trim())_xqIn.dispatchEvent(new Event("input",{bubbles:true}));
      var nav=(performance.getEntriesByType&&performance.getEntriesByType("navigation")[0])||{};
      if(nav.type!=="back_forward")return;
      var href="";try{href=sessionStorage.getItem("dhtl_xq_last1743")||"";}catch(_e){}
      if(!href)return;
      setTimeout(function(){var links=document.querySelectorAll("main .xqThe a[href]");for(var i=0;i<links.length;i++){if(links[i].getAttribute("href")===href&&links[i].offsetParent!==null){links[i].focus({preventScroll:true});links[i].scrollIntoView({block:"center"});break;}}},80);
    }
    window.addEventListener("pageshow",_xqBack1743);
    }
}
/*hoiThayGon0551: hoi thay man dau gon, khong vien thuoc rieng tu/chi phi; gia + rieng tu mot dong nho trong trang*/
/* lá số: bước rõ ràng */
if(/tu-vi-online(?:\.html)?$/.test(path)){
  var h1=document.querySelector("h1");
  if(h1){var st=el('<div class="dt-steps"><span class="on">'+DT.steps[0]+'</span><span>'+DT.steps[1]+'</span><span>'+DT.steps[2]+'</span></div>');/*tach3TheGioi2212*/
    h1.parentNode.insertBefore(st,h1.nextSibling);}
}
/* bài viết: hỏi tiếp đúng ngữ cảnh cuối bài */
if(/^\/(baiviet|en\/article|cn\/article)\/(?!index(?:\.html)?$).+(?:\.html)?$/.test(path)&&!/Không tìm thấy/.test(document.title)){/*tach3TheGioi2212*//*kiemKhach0727: 404 khong chen khoi bai viet*//*kiemKhach2122: danh muc baiviet/ khong chen hop cuoi bai vao the card dau tien*/
  var art=document.querySelector("article:not(.card)")||document.querySelector("main");/*kiemKhach2122*/
  if(art){var title=(document.querySelector("h1")||{}).textContent||"bài này";
    var box=el('<section class="dt-card"><h2>'+DT.artH+'</h2>'+
      '<p>'+DT.artP+'</p>'+
      '<p><a class="btn" href="'+root+'hoi-thay?hoi='+encodeURIComponent(DT.artPre(title.trim()))+
      '" style="display:inline-flex;align-items:center;min-height:52px;padding:10px 22px;background:#A33E22;color:#fff;text-decoration:none">'+DT.artBtn+'</a></p></section>');/*tach3TheGioi2212 kiemKhach2122*/
    art.appendChild(box);}
}

/*napNgang2055: nut nap nho ngang hang tieu de (thay 20:55 21/12)*/
/*napNgang2112: nap cung hang tieu de that, bo ban trung, ghi chu khong chen vao hang*/
(function(){var naps=document.querySelectorAll(".dh-nap-trong");if(!naps.length)return;
var nap=naps[0];for(var i=1;i<naps.length;i++)naps[i].remove();
var h1=document.querySelector("main h1");if(!h1||!h1.parentNode)return;
var row=document.createElement("div");row.className="dh-tieu-de-nap";
h1.parentNode.insertBefore(row,h1);row.appendChild(h1);row.appendChild(nap);})();
/*raSoatNgoai1652: nhan noi luu ngay gio sinh ngay tren form la so*/
if(/tu-vi-online(?:\.html)?$/.test(location.pathname)&&!document.querySelector(".dh-luu-sinh")){
 var st=document.querySelector("main .dt-steps,main h1");
 if(st){var note=document.createElement("p");note.className="dh-luu-sinh";
 var _sg=location.pathname.split("/")[1];/*tach3TheGioi2212*/
 note.textContent=_sg==="en"?"The birth date and time you enter are saved on this device; when you sign in, they are kept in your account so you do not need to enter them again.":_sg==="cn"?"你输入的出生日期与时辰会保存在本机；登录后会保存在你的账户里，下次不用再输入。":"Ngày giờ sinh con nhập được lưu trên máy này; khi con đăng nhập, thầy lưu trong tài khoản của con để lần sau khỏi nhập lại.";
 note.style.cssText="margin:10px 0;font-size:15.5px;line-height:1.55;color:#5A4A3A";
 var anchor=(st.parentNode&&st.parentNode.classList&&st.parentNode.classList.contains("dh-tieu-de-nap"))?st.parentNode:st;anchor.parentNode.insertBefore(note,anchor.nextSibling);/*napNgang2112*/}}


/*hoiThemTaiCho2152: thay 21:52 21/12 - hoi them giu nguyen mach tai cho, khong nhay sang trang Hoi thay, ket qua cu o tren de xem lai*/
(function(){
"use strict";
if(/(^|\/)(index\.html)?$/.test(location.pathname)||/hoi-thay(?:\.html)?$/.test(location.pathname))return;
var API="https://api.lll.vn";
/*tach3TheGioi2212: hop hoi them o lai the gioi, nhan theo tieng the gioi,
  luan gui may chu zh-tw cho /cn/ (may luan chua co zh gian the)*/
var _seg2=location.pathname.split("/")[1];
var world=_seg2==="en"?"en":_seg2==="cn"?"zh":"vi";
var lang=world;/*loaiTiengAnh0543*/
var wprefix=world==="en"?"/en/":world==="zh"?"/cn/":"/";
var serverLang=world==="zh"?"zh-tw":lang;
var T={
 vi:{h:"Hỏi thầy thêm ngay tại đây",intro:"Con hỏi tiếp đúng mạch này nhé. Kết quả ở trên thầy giữ nguyên để con xem lại. Mỗi lượt gửi trừ 10 điểm, thầy nói rõ số dư trước khi gửi.",
  label:"Câu hỏi của con",ph:"Con viết câu hỏi của con ở đây",btn:"Hỏi thầy thêm · 10 điểm",
  crisis:"<strong>Thầy ở đây với con.</strong> Xin con gọi cấp cứu ngay, hoặc gọi một người thân tới bên con lúc này nhé. Phần này miễn phí, không trừ điểm.",
  crisisBtn:"Con gọi cấp cứu 115 ngay nhé",
  short:"Con viết đủ một câu ngắn giúp thầy nhé: điều gì đang làm con băn khoăn nhất.",
  login:"<b>Đăng nhập để hỏi thêm.</b> Câu hỏi của con thầy giữ nguyên tại đây, đăng nhập xong con quay lại trang này hỏi tiếp nhé. Khách mới được tặng 30 điểm.",
  loginBtn:"Đăng nhập",regBtn:"Đăng ký mới · tặng 30 điểm",
  checking:"Thầy đang xem điểm của con…",changed:"Tài khoản của con vừa đổi nên thầy đã bỏ hộp xác nhận cũ, chưa trừ điểm đâu.",
  balErr:"Thầy chưa xem được điểm của con, chưa trừ điểm đâu. Con thử lại giúp thầy nhé.",
  notEnough:function(b){return "Con đang còn "+b+" điểm, chưa đủ một lượt hỏi thêm 10 điểm. Câu hỏi thầy giữ nguyên tại đây."},
  topup:"Nạp điểm",
  confirm:function(b){return "Lượt này trừ 10 điểm. Con đang còn "+b+" điểm, gửi xong con còn "+(b-10)+" điểm. Chưa bấm Gửi là chưa trừ điểm."},
  send:"Gửi hỏi thầy",edit:"Sửa câu hỏi",thinking:"Thầy đang nghĩ cho con…",
  youAsk:"Con hỏi:",charged:"Đã trừ 10 điểm.",notCharged:"Lượt này không trừ thêm điểm.",
  balance:function(b){return " Con còn "+b+" điểm."},
  more:"Con muốn hỏi tiếp đúng mạch này, con viết câu nữa ở ô dưới nhé. Kết quả và các câu đã hỏi thầy giữ nguyên ở đây để con xem lại.",
  relogin:"Con đăng nhập lại giúp thầy nhé, câu hỏi thầy giữ nguyên tại đây, chưa trừ điểm đâu.",
  insufficient:"Con chưa đủ điểm cho một lượt hỏi thêm. Câu hỏi thầy giữ nguyên tại đây.",
  busy:"Thầy đang bận xem cho nhiều người con ạ. Con chờ ít phút rồi bấm Gửi lại giúp thầy nhé, thử lại cùng lượt này không trừ điểm hai lần.",busyFu:"Thầy đang bận xem cho nhiều người con ạ, lượt này thầy chưa luận thật cho con được. Câu hỏi của con thầy giữ nguyên ở trên. Thầy chưa xác nhận được lượt này đã trừ điểm hay chưa, nên con bấm Thử lại giúp thầy nhé: hệ thống dùng đúng mã lượt cũ để đối chiếu, không tạo lượt mới, không trừ hai lần cho cùng một lượt.",retryFu:"Thử lại lượt này",editedFu:"Con vừa sửa câu hỏi nên thầy đã bỏ nút thử lại của câu cũ, chưa gửi gì thêm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận đúng câu mới nhé.",changedAns:"Tài khoản của con vừa đổi nên thầy không hiện câu trả lời của tài khoản trước ở đây. Nếu lượt này đã trừ điểm thì điểm trừ ở tài khoản đã gửi câu hỏi; con đăng nhập lại tài khoản đó rồi hỏi tiếp nhé, câu hỏi của con vẫn nguyên ở đây.",loginNoSave:"<b>Đăng nhập để hỏi thêm.</b> Con đã bật Không lưu nên thầy không lưu câu hỏi này; đăng nhập xong con ghi lại câu hỏi ở trang này giúp thầy nhé. Khách mới được tặng 30 điểm.",
  ctxPre:"Con vừa xem kết quả này, thầy luận tiếp đúng mạch giúp con: "},
 en:{h:"Ask a follow-up right here",intro:"Keep asking in this same thread. The result above stays here for you to re-read. Each send costs 10 points, and your balance is shown before you send.",
  label:"Your question",ph:"Write your question here",btn:"Ask a follow-up · 10 points",
  crisis:"<strong>The teacher is here with you.</strong> Please call emergency services now, or call someone close to come and be with you. This part is free and costs no points.",
  crisisBtn:"Call emergency services now (115 in Vietnam)",
  short:"Please write one full short sentence: what is weighing on you most?",
  login:"<b>Sign in to ask a follow-up.</b> Your question stays right here; after signing in, come back to this page to continue. New guests receive 30 points.",
  loginBtn:"Log in",regBtn:"Sign up · 30 free points",
  checking:"Checking your points…",changed:"Your account just changed, so the old confirmation was discarded. No points were charged.",
  balErr:"Your points could not be checked yet. No points were charged. Please try again.",
  notEnough:function(b){return "You have "+b+" points, not yet enough for a 10-point follow-up. Your question stays right here."},
  topup:"Top up points",
  confirm:function(b){return "This costs 10 points. You have "+b+" points; after sending you will have "+(b-10)+". Nothing is charged until you press Send."},
  send:"Send my question",edit:"Edit question",thinking:"The teacher is thinking for you…",
  youAsk:"You asked:",charged:"10 points charged.",notCharged:"No extra points were charged for this one.",
  balance:function(b){return " You have "+b+" points left."},
  more:"To keep asking in this thread, write another question below. The result and your earlier questions stay here for you to re-read.",
  relogin:"Please sign in again. Your question stays right here and no points were charged.",
  insufficient:"You do not have enough points for a follow-up yet. Your question stays right here.",
  busy:"The teacher is helping many people right now. Please wait a few minutes and press Send again; retrying this same question will not charge you twice.",busyFu:"The teacher is helping many people right now, so this follow-up has not really been answered yet. Your question is kept exactly as you wrote it above. The teacher cannot yet confirm whether points were charged for this turn, so please tap Try again: the system reuses the same reference to check, does not create a new turn, and will not charge twice for the same turn.",retryFu:"Try this question again",editedFu:"You just edited your question, so the retry button for the old question has been removed and nothing more was sent. Please tap Ask a follow-up to confirm the new question.",changedAns:"Your account just changed, so the previous account answer is not shown here. If points were charged for this turn, they were charged to the account that sent the question; please sign back into that account to continue. Your question is still here in full.",loginNoSave:"<b>Sign in to ask a follow-up.</b> You turned on Do not save, so the teacher has not kept this question; after signing in, please write it again on this page. New guests receive 30 points.",
  ctxPre:"I just saw this result; please continue in the same thread: "},
 zh:{h:"就在这里追问老师",intro:"沿着这一脉继续问吧。上面的结果会保留在这里供你回看。每次发送扣除 10 点，发送前会清楚告诉你余额。",
  label:"你的问题",ph:"在这里写下你的问题",btn:"追问老师 · 10 点",
  crisis:"<strong>老师在这里陪着你。</strong>请立即拨打急救电话，或请一位亲近的人现在来到你身边。这一部分免费，不扣点数。",
  crisisBtn:"立即拨打急救电话（越南 115）",
  short:"请写完整的一句短话：什么最让你放心不下？",
  login:"<b>登录后才能追问。</b>你的问题会保留在这里，登录后回到本页继续问。新客人赠送 30 点。",
  loginBtn:"登录",regBtn:"注册新账户 · 赠送 30 点",
  checking:"正在查看你的点数…",changed:"你的账户刚刚变更，旧的确认框已取消，没有扣除点数。",
  balErr:"暂时查看不到你的点数，没有扣除点数。请再试一次。",
  notEnough:function(b){return "你还剩 "+b+" 点，还不够一次 10 点的追问。你的问题会保留在这里。"},
  topup:"充值点数",
  confirm:function(b){return "这一轮扣除 10 点。你还剩 "+b+" 点，发送后还剩 "+(b-10)+" 点。不点发送就不会扣点。"},
  send:"发送给老师",edit:"修改问题",thinking:"老师正在为你思考…",
  youAsk:"你问：",charged:"已扣除 10 点。",notCharged:"这一轮没有再扣点数。",
  balance:function(b){return " 你还剩 "+b+" 点。"},
  more:"想沿着这一脉继续问，就在下面再写一个问题。结果和你问过的问题都会保留在这里供你回看。",
  relogin:"请重新登录。你的问题会保留在这里，没有扣除点数。",
  insufficient:"你的点数还不够一次追问。你的问题会保留在这里。",
  busy:"老师正在为很多人看事。请等几分钟再点发送；同一轮重试不会重复扣点。",busyFu:"老师正在为很多人看事，所以这一轮还没有真正为你解答。你的问题老师原样保留在上面。老师还不能确认这一轮是否已扣点，请点“重试这一轮”：系统会用同一个轮次码核对，不新建一轮，也不会为同一轮扣两次点。",retryFu:"重试这一轮",editedFu:"你刚刚改了问题，老师已取消旧问题的重试按钮，没有再发送任何内容。请点“追问老师”确认新问题。",changedAns:"你的账户刚刚换了，老师不在这里显示上一个账户的回答。如果这一轮已扣点，点数扣在发送问题的账户上；请重新登录那个账户再接着问，你的问题还完整保留在这里。",loginNoSave:"<b>登录后才能追问。</b>你已开启不保存，所以老师没有保留这个问题；登录后请在本页重新写下问题。新客人赠送 30 点。",
  ctxPre:"我刚看完这个结果，请沿着同一脉继续为我解说： "}}[lang];
function esc(t){return String(t||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function token(){try{return localStorage.getItem("dhtl_session")||"";}catch(e){return"";}}
function crisis(t){var raw=String(t||"").toLowerCase();if(["kill myself"/*kiemKhach1222-1038*/,"end my life","want to die","do not want to live","don't want to live","hurt myself","harm myself","suicide","hang myself","jump off","slit my wrist","cut my wrist","take poison","end it all","自杀","结束自己的生命",/*riengTu0919*/"不想活","伤害自己","自残","轻生","想死","tự tử","tự sát","tự vẫn","làm hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");return /(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu"||["tu sat","lam hai minh","muon chet","khong muon song","ket lieu","treo co","nhay lau","uong thuoc doc","rach tay","cat tay","ket thuc cuoc doi","giet minh"].some(function(w){return s.indexOf(w)>=0;});}

;(function(){/*kiemKhach1223-1313 o tim kiem go loi khung hoang hien hop 115 ngay, sua an toan an hop*/
 var okTxt1313={vi:"Con đã ổn hơn",en:"I feel steadier now",zh:"我好一些了"}[lang]||"Con đã ổn hơn";
 document.querySelectorAll('input[type="search"]').forEach(function(inp){
  if(inp.dataset.kk1313)return;inp.dataset.kk1313="1";
  var box=document.createElement("div");box.hidden=true;box.setAttribute("role","alert");
  box.style.cssText="border:2px solid #8c2415;border-radius:12px;padding:14px;margin:12px 0;background:#fff3ec;color:#3a1710;font-size:17px;line-height:1.6";
  inp.parentNode.insertBefore(box,inp.nextSibling);
  var shown=false;
  function upd1313(){
   if(crisis(inp.value)){
    if(!shown){shown=true;
     box.innerHTML='<p style="margin:0 0 10px">'+T.crisis+'</p><a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;padding:12px">'+T.crisisBtn+'</a><button type="button" style="width:100%;min-height:52px;margin-top:10px;border-radius:12px;border:2px solid #8c2415;background:#fff;color:#8c2415;font-weight:800;font-size:17px;cursor:pointer">'+okTxt1313+'</button>';
     box.querySelector("button").addEventListener("click",function(){shown=false;box.hidden=true;box.innerHTML="";inp.focus({preventScroll:true});});
     box.hidden=false;try{box.scrollIntoView({block:"center"});}catch(_e){}}
   }else if(shown){shown=false;box.hidden=true;box.innerHTML="";}
  }
  inp.addEventListener("input",upd1313);upd1313();
 });
})();document.addEventListener("click",function(ev){
 var a=ev.target.closest?ev.target.closest('a[href*="hoi-thay"]'):null;
 if(!a)return;
 var href=a.getAttribute("href")||"";
 if(href.indexOf("../")===0&&world==="vi")return;/*tach3TheGioi2212*/
 if(a.closest("nav,footer,.dt-bottomnav,#navAsk"))return;
 var label=(a.textContent||"").trim();
 if(/lượt đầu miễn phí|first question free|first reading free|第一问免费/i.test(label))return;/*tach3TheGioi2212 khachThuLuan2326*/
 if(!/hỏi thêm|Hỏi thầy thêm|ask a follow-up|ask more|追问|再问老师/i.test(label))return;/*tach3TheGioi2212 hoiThemTaiCho2205*/
 ev.preventDefault();ev.stopPropagation();
 var old=document.getElementById("dhHoiThemTaiCho");
 if(old){old.scrollIntoView({behavior:"smooth",block:"center"});var t0=old.querySelector("textarea");if(t0)t0.focus({preventScroll:true});return;}
 var pre="";try{var u=new URL(href,location.href);pre=u.searchParams.get("hoi")||"";}catch(e){}
 try{var draft=sessionStorage.getItem("dhtl_draft_hoi");if(draft&&localStorage.getItem("dhtl_guest_nosave")!=="1"){var _dp1141=JSON.parse(draft);if(_dp1141&&typeof _dp1141.q==="string"&&_dp1141.lang===lang&&String(_dp1141.ctx||"").indexOf("transfer:")===0&&_dp1141.ts&&Date.now()-_dp1141.ts<86400000)pre=_dp1141.q;}}catch(e){}/*riengTu1141: nhap chuyen trang dang goi chi mo dung tieng, Khong luu khong mo*/
 var ctxEl=a.closest("section,article,.card,main")||document.body;
 var context=(ctxEl.innerText||"").replace(/\s+/g," ").slice(0,3000);
 var panel=document.createElement("section");
 panel.id="dhHoiThemTaiCho";
 panel.style.cssText="background:#FFFBF3;color:#173831;border:2px solid #A33E22;border-radius:14px;padding:16px;margin:16px 0;font-size:17px;line-height:1.65";
 panel.innerHTML='<h2 style="margin:0 0 8px;font-size:21px">'+T.h+'</h2>'
  +'<p style="margin:0 0 10px">'+T.intro+'</p>'
  +'<div id="dhHoiThemMach"></div>'
  +'<label for="dhHoiThemText" style="font-weight:700">'+T.label+'</label>'
  +'<textarea id="dhHoiThemText" enterkeyhint="enter" data-kk0343="1" maxlength="1200" data-kk0438="1" rows="3" style="width:100%;box-sizing:border-box;font-size:17px;padding:12px;border-radius:10px;border:1px solid #8a7a63;margin:6px 0" placeholder="'+T.ph+'" autocomplete="off" data-kk0143="1"></textarea>'
  +'<div id="dhHoiThemBox"></div>'
  +'<button type="button" id="dhHoiThemBtn" style="width:100%;min-height:56px;font-size:18px;font-weight:800;background:#A33E22;color:#fff;border:0;border-radius:12px;cursor:pointer">'+T.btn+'</button>';/*tach3TheGioi2212*/
 a.parentNode.insertBefore(panel,a.nextSibling);
 var ta=panel.querySelector("#dhHoiThemText"),box=panel.querySelector("#dhHoiThemBox"),mach=panel.querySelector("#dhHoiThemMach"),btn=panel.querySelector("#dhHoiThemBtn");
 if(pre)ta.value=pre;
 function crisisTyping2258(){/*kiemKhach2258: go khung hoang hien 115 ngay, sua an toan khoi phuc*/var sh=document.querySelector("[data-dh-share]");if(crisis(ta.value)){if(box.dataset.crisis2258!=="1"){box.dataset.crisis2258="1";box.innerHTML='<p role="alert" style="background:#3a1710;color:#f5efe4;border:1px solid #b3543f;border-radius:12px;padding:14px 16px;line-height:1.55">'+T.crisis+'</p>'/*tach3TheGioi2212*/+'<a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;margin-top:12px;padding:12px">'+T.crisisBtn+'</a>'/*kiemKhach2329*/;box.scrollIntoView({behavior:"smooth",block:"center"});}if(sh)sh.style.display="none";btn.style.display="none";}else if(box.dataset.crisis2258==="1"){delete box.dataset.crisis2258;box.innerHTML="";if(sh)sh.style.display="";btn.style.display="";}}
 ta.addEventListener("input",crisisTyping2258);crisisTyping2258();
 var hist=[{role:"user",text:T.ctxPre+context}];/*tach3TheGioi2212*/
 var ref=null,refQ="",busy=false;
 panel.scrollIntoView({behavior:"smooth",block:"center"});ta.focus({preventScroll:true});
 btn.addEventListener("click",function(){
  if(busy)return;
  var q=ta.value.trim();box.innerHTML="";
  if(crisis(q)){box.innerHTML='<p>'+T.crisis+'</p><a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;margin-top:12px;padding:12px">'+T.crisisBtn+'</a>';/*tach3TheGioi2212*//*kiemKhach2329*/box.scrollIntoView({behavior:"smooth",block:"center"});return;}
  if(lang==="zh"?q.replace(/\s+/g,"").length<6:q.split(/\s+/).filter(Boolean).length<4){/*tach3TheGioi2212: tieng Hoa khong tach tu bang khoang trang*/box.innerHTML='<p style="color:#8c2415;font-weight:700">'+T.short+'</p>';ta.style.border="3px solid #A33E22";ta.focus();return;}
  ta.style.border="1px solid #8a7a63";
  if(!token()){try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_fu_pending");}else localStorage.setItem("dhtl_fu_pending"/*riengTu0925*/,JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:"fu",lang:(location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi"),ctx:"fu-page:"+location.pathname,ts:Date.now()/*riengTu1141*/}));}catch(e){}
   box.innerHTML='<p>'+(function(){try{return localStorage.getItem("dhtl_guest_nosave")==="1"?T.loginNoSave:T.login;}catch(e){return T.login;}})()+'</p><p>'/*riengTu1141*/+'<a href="'+wprefix+'tai-khoan" style="display:inline-flex;align-items:center;min-height:60px;font-weight:800">'+T.loginBtn+'</a> · <a href="'+wprefix+'tai-khoan?dang=ky" style="display:inline-flex;align-items:center;min-height:60px;font-weight:800">'+T.regBtn+'</a></p>';return;}/*tach3TheGioi2212*/
  busy=true;btn.disabled=true;box.innerHTML='<p>'+T.checking+'</p>';
  var tok=token();
  var _cm1503=new AbortController();var _tm1503=setTimeout(function(){_cm1503.abort();},20000);fetch(API+"/me",{signal:_cm1503.signal,headers:{"Authorization":"Bearer "+tok}}).then(function(r){return r.json().then(function(d){clearTimeout(_tm1503);return d;});}).then(function(d){
   busy=false;btn.disabled=false;
   if(token()!==tok){box.innerHTML='<p>'+T.changed+'</p>';return;}
   if(!d||!d.ok||!d.user){box.innerHTML='<p>'+T.balErr+'</p>';return;}
   var bal=d.user.points;
   if(typeof bal!=="number"||!isFinite(bal)||bal<0){box.innerHTML='<p>'+T.balErr+'</p>';return;}
   if(bal<10){box.innerHTML='<p>'+T.notEnough(bal)+'</p><p><a href="'+wprefix+'diem#nap-diem" style="display:inline-flex;align-items:center;min-height:56px;font-weight:800">'+T.topup+'</a></p>';return;}/*tach3TheGioi2212*/
   box.innerHTML='<p><b>'+esc(q)+'</b></p><p>'+T.confirm(bal)+'</p>'
    +'<button type="button" id="dhHoiThemSend" style="width:100%;min-height:56px;font-size:18px;font-weight:800;background:#173831;color:#fff;border:0;border-radius:12px;cursor:pointer">'+T.send+'</button>'
    +'<button type="button" id="dhHoiThemEdit" style="width:100%;min-height:52px;font-size:17px;font-weight:700;background:#fff;color:#173831;border:2px solid #173831;border-radius:12px;cursor:pointer;margin-top:10px">'+T.edit+'</button>';/*tach3TheGioi2212*/
   box.scrollIntoView({behavior:"smooth",block:"center"});
   panel.querySelector("#dhHoiThemEdit").addEventListener("click",function(){box.innerHTML="";ta.focus();ta.scrollIntoView({behavior:"smooth",block:"center"});});
   panel.querySelector("#dhHoiThemSend").addEventListener("click",function(){send(q,tok);});
  }).catch(function(){busy=false;btn.disabled=false;box.innerHTML='<p>'+T.balErr+'</p>';});
 });
 function busyRetry1141(q,tok){/*hoiThemBan1141: ban/du phong/mang treo -> giu cau + nut Thu lai dung ma luot cu*/
  box.innerHTML='<p>'+T.busyFu+'</p>'
   +'<button type="button" id="dhHoiThemRetry1141" style="width:100%;min-height:56px;font-size:18px;font-weight:800;background:#173831;color:#fff;border:0;border-radius:12px;cursor:pointer;margin-top:10px">'+T.retryFu+'</button>';
  var rb=panel.querySelector("#dhHoiThemRetry1141");
  if(rb)rb.addEventListener("click",function(){
   if(ta.value.trim()!==q){box.innerHTML='<p>'+T.editedFu+'</p>';ta.focus();return;}
   send(q,tok);});
  box.scrollIntoView({behavior:"smooth",block:"center"});
 }
 function send(q,tok){
  if(busy)return;
  if(token()!==tok){box.innerHTML='<p>'+T.changed+'</p>';return;}/*hoiThemBan1141: khong gui/thu lai bang phien tai khoan khac*/
  busy=true;
  if(!ref||refQ!==q){refQ=q;ref="fu-tai-cho-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);}
  box.innerHTML='<p>'+T.thinking+'</p>';
  var h=hist.concat([{role:"user",text:q}]);
  var _c1503=new AbortController();var _t1503=setTimeout(function(){_c1503.abort();},35000);/*kiemCheo1503: hoi them co han cho 35s song toi khi doc xong than tra loi, het han bao thu lai cung ma + giu cau hoi*/
  fetch(API+"/agent",{method:"POST",signal:_c1503.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+tok},body:JSON.stringify({history:h,followupRef:ref,lang:serverLang})/*tach3TheGioi2212*/})
  .then(function(r){return r.json().then(function(d){clearTimeout(_t1503);return{s:r.status,d:d};});})
  .then(function(x){
   busy=false;
   if(token()!==tok){box.innerHTML='<p>'+T.changedAns+'</p>';return;}/*hoiThemBan1141: dap an/so du tai khoan cu khong hien cho tai khoan moi*/
   var txt=(x.d&&x.d.ok&&!x.d.fallback/*hoiThemBan1141: du phong khong phai loi luan that, khong hien nhu da xong/khong xoa cau/khong bo ma luot*/&&typeof x.d.text==="string")?x.d.text.trim():"";
   if(txt){
    hist=h.concat([{role:"model",text:txt}]);
    mach.innerHTML+='<div style="border-top:1px solid #E4D9C4;padding:12px 0"><p style="margin:0 0 8px"><b>'+T.youAsk+'</b> '+esc(q)+'</p>'
     +txt.split(/\n+/).filter(Boolean).map(function(y){return '<p style="margin:0 0 8px">'+esc(y.replace(/\*\*/g,""))+'</p>';}).join("")
     +'<p style="margin:0;color:#5A4A3A">'+((x.d.charged===true||x.d.charged>0)?T.charged:T.notCharged)+((typeof x.d.balance==="number"&&isFinite(x.d.balance))?T.balance(x.d.balance):"")/*tach3TheGioi2212*/+'</p></div>';
    try{var _dr1946=sessionStorage.getItem("dhtl_draft_hoi");var _dq1141="";try{_dq1141=(JSON.parse(_dr1946)||{}).q||"";}catch(e){_dq1141=_dr1946||"";}if(_dq1141&&String(_dq1141).trim()===q.trim())sessionStorage.removeItem("dhtl_draft_hoi");/*riengTu1141*/var _pd1946=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");if(_pd1946&&_pd1946.kind==="fu"&&String(_pd1946.q||"").trim()===q.trim())localStorage.removeItem("dhtl_fu_pending");}catch(e){}/*nhapHoiThay1946: hoi them thanh cong xoa nhap trung cau vua gui*/ref=null;ta.value="";box.innerHTML='<p>'+T.more+'</p>';
    mach.lastElementChild.scrollIntoView({behavior:"smooth",block:"start"});return;
   }
   if(x.s===401){box.innerHTML='<p>'+T.relogin+'</p>';return;}
   if(x.d&&x.d.error==="insufficient"){box.innerHTML='<p>'+T.insufficient+'</p><p><a href="'+wprefix+'diem#nap-diem" style="display:inline-flex;align-items:center;min-height:56px;font-weight:800">'+T.topup+'</a></p>';return;/*tach3TheGioi2212*/}
   busyRetry1141(q,tok);
  }).catch(function(){clearTimeout(_t1503);busy=false;if(token()!==tok){box.innerHTML='<p>'+T.changedAns+'</p>';return;}busyRetry1141(q,tok);});/*hoiThemBan1141*/
 }
},true);
})();

;(function(){/*kiemKhach1222-0658: khach bat giam chuyen dong thi cuon thang, khong cuon muot gay chong mat*/try{if(window.__dhGiamCuon0658)return;window.__dhGiamCuon0658=1;var mq=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");if(!mq)return;var gocEl=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(o){if(mq.matches&&o&&typeof o==="object"&&o.behavior==="smooth"){o=Object.assign({},o,{behavior:"auto"});}return gocEl.call(this,o);};["scrollTo","scrollBy"].forEach(function(ten){var goc=window[ten];window[ten]=function(o){if(mq.matches&&o&&typeof o==="object"&&o.behavior==="smooth"){o=Object.assign({},o,{behavior:"auto"});return goc.call(window,o);}return goc.apply(window,arguments);};});}catch(e){}})();
})();
