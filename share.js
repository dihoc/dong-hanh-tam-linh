/* shareFB1946: nut Facebook tinh trong HTML + ensureBar du 4 nut, chong cache cu */
/* shareFB1735: tu chua du 4 nut Facebook/Zalo/TikTok/Sao chep ke ca khoi cu/cache cu, observer bat khoi chen muon */
/* share1218: tu bo sung nut Facebook neu khoi cu thieu, chong ban JS cu trong bo nho dem */
/* share1209: bo nen trang, khoi chia se trong suot lien mach nhu trang, tieu de theo nen trang */
/* share1117: tieu de muc ro !important, du 4 nut deu hang */
/* chanTrang2246: khoi chia se du 4 nut Facebook/Zalo/TikTok/Sao chep, hai hang deu cao, khong trong o */
/* banB2005: nut TikTok muc xanh tiep he mau giay, khong den lac tong; khoi chia se nen kem o CSS tung trang.
   Nut chia se lon o moi ket qua (thay phe 13:51 19/12/2026 khong thay nut
   chia se): Facebook, Zalo, TikTok, sao chep link. TikTok khong co duong
   chia se web truc tiep nen nut TikTok sao chep link roi mo trang dang
   video de con dan kem.
   zalo1826: CAM dung zalo.me/share?url= (duong khong ton tai, Zalo day
   sang App Store/Google Play ke ca khi da cai Zalo, thay bao 18:26
   19/12/2026). Dien thoai dung navigator.share (bang chia se cua may,
   chon Zalo trong do); may khong co bang chia se thi sao chep link +
   sao chep link + bao dan (button-share.zalo.me hong DNS, cam dung). */
(function () {
  /*kiemKhach1222-0745: trang chu en/cn khong nap ui.js nen ?moi= phai duoc giu o day, khong thi link moi EN/CN mat ma gioi thieu*/
  try { var _moi0745 = new URLSearchParams(location.search).get('moi');
    if (_moi0745 && /^DONGHANH-[A-Z0-9]{6}$/i.test(_moi0745)) localStorage.setItem('dhtl_ref', _moi0745.toUpperCase()); } catch (e) {}
  function shareUrl(bar) {
    try {
      /*kiemKhach2253: ma moi chi khi da dang nhap, khach chua dang nhap khong gan ma tu che vao link chia se*/
      /*kinhDichTarot1915: khach bo chon kem ma moi thi link sach o moi kenh*/
      var _cb1915 = bar ? bar.querySelector("[data-dh-invite1915]") : null;
      var code = (_cb1915 && (_cb1915.hidden || !_cb1915.checked)) ? null
        : (localStorage.getItem("dhtl_session") ? localStorage.getItem("dhtl_invite_code") : null);
      /*kiemKhach1013: chia se dung trang dang xem (bai viet/cong cu), bo query de khong lo cau hoi rieng, chi giu ma moi*/
      /*tach3TheGioi2212: pathname da la the gioi (/ /en/ /cn/), khong gan ?lang=*/
      var u = location.origin + location.pathname;
      var _qs = [];
      if (code) _qs.push("moi=" + encodeURIComponent(code));
      return _qs.length ? u + "?" + _qs.join("&") : u;
    } catch (e) { return "https://lll.vn/"; }
  }
  function copyText(t, done) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;/*kiemKhach1420: sao chep hong bao that, khong bao da sao chep*/
      try { ok = document.execCommand("copy"); } catch (e) {}
      ta.remove(); done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(function(){done(true);}, fallback);
    } else fallback();
  }
  function copyFailMsg(msg, url) {/*kiemKhach1420*/
    if (!msg) return;
    msg.textContent = (dhLang() === "vi"
      ? "Máy chưa sao chép được giúp con. Con chép link này gửi bạn bè nhé: "
      : dhLang() === "zh" ? "这台设备没能复制成功。请你自己复制这个链接："
      : "Copy did not work on this device. Please copy this link yourself: ") + url;/*tach3TheGioi2212*/
    var r = msg.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight - 96) msg.scrollIntoView({behavior:"smooth",block:"center"});
  }
  /*kiemKhach0024: loi bao chia se theo tieng cua trang, khong tieng Viet tren trang ngoai ngu*/
  /*tach3TheGioi2212: /en/ -> en, /cn/ -> zh, goc -> vi (?lang= chi du phong o goc)*/
  function dhLang(){try{var seg=location.pathname.split("/")[1];
   if(seg==="en")return "en";if(seg==="cn")return "zh";}catch(e){}return "vi";}/*loaiTiengAnh0543*/
  var DH_T={
   vi:{title:"Chia sẻ cho bạn bè cùng xem",copy:"Đã sao chép link. Con dán gửi bạn bè nhé.",invite:" Link này chưa kèm mã mời riêng của con; con đăng nhập rồi sao chép lại để nhận điểm khi người được mời tham gia nhé.",zalo:"Đã sao chép link. Nếu Zalo chưa mở đúng chỗ gửi, con dán link vào cuộc trò chuyện nhé.",pick:"Con chọn Zalo trong bảng chia sẻ nhé.",tiktok:"Đã sao chép link. TikTok chưa cho chia sẻ thẳng từ đây: con đăng nhập TikTok, đăng video của con rồi dán link này vào phần mô tả nhé.",fb:"Chia sẻ Facebook",zl:"Chia sẻ Zalo",tt:"Chia sẻ TikTok",cp:"Sao chép link"},
   en:{title:"Share with your friends",copy:"Link copied. Paste it to send to your friends.",invite:" This link does not carry your own invite code yet; sign in and copy again to earn points when your friend joins.",zalo:"Link copied. If Zalo did not open at the right place, paste the link into your chat.",pick:"Choose Zalo in the share sheet.",tiktok:"Link copied. TikTok does not allow direct sharing from here: sign in to TikTok, post your video, then paste this link into the description.",fb:"Share on Facebook",zl:"Share on Zalo",tt:"Share on TikTok",cp:"Copy link"},
   th:{title:"แชร์ให้เพื่อนดูด้วยกัน",copy:"คัดลอกลิงก์แล้ว วางส่งให้เพื่อนได้เลย",invite:" ลิงก์นี้ยังไม่มีรหัสเชิญของคุณ เข้าสู่ระบบแล้วคัดลอกอีกครั้งเพื่อรับคะแนนเมื่อเพื่อนเข้าร่วม",zalo:"คัดลอกลิงก์แล้ว หาก Zalo ไม่เปิดตรงจุดที่ต้องการ วางลิงก์ลงในแชทได้เลย",pick:"เลือก Zalo ในหน้าต่างแชร์",tiktok:"คัดลอกลิงก์แล้ว TikTok ยังแชร์ตรงจากที่นี่ไม่ได้ เข้าสู่ระบบ TikTok โพสต์วิดีโอของคุณ แล้ววางลิงก์นี้ในคำอธิบาย",fb:"แชร์ Facebook",zl:"แชร์ Zalo",tt:"แชร์ TikTok",cp:"คัดลอกลิงก์"},
   ko:{title:"친구와 함께 보도록 공유하세요",copy:"링크를 복사했습니다. 친구에게 붙여넣어 보내세요.",invite:" 이 링크에는 아직 내 초대 코드가 없습니다. 로그인한 뒤 다시 복사하면 친구가 참여할 때 포인트를 받습니다.",zalo:"링크를 복사했습니다. Zalo가 원하는 곳으로 열리지 않으면 대화에 링크를 붙여넣으세요.",pick:"공유 창에서 Zalo를 선택하세요.",tiktok:"링크를 복사했습니다. TikTok은 여기서 바로 공유할 수 없습니다. TikTok에 로그인해 영상을 올린 뒤 설명에 이 링크를 붙여넣으세요.",fb:"Facebook 공유",zl:"Zalo 공유",tt:"TikTok 공유",cp:"링크 복사"},
   ja:{title:"友だちにも見てもらえるよう共有しましょう",copy:"リンクをコピーしました。貼り付けて友だちに送ってください。",invite:" このリンクにはまだあなたの招待コードが入っていません。ログインしてコピーし直すと、友だちが参加したときにポイントがもらえます。",zalo:"リンクをコピーしました。Zaloが思う場所で開かないときは、トークにリンクを貼り付けてください。",pick:"共有シートでZaloを選んでください。",tiktok:"リンクをコピーしました。TikTokはここから直接共有できません。TikTokにログインして動画を投稿し、説明にこのリンクを貼り付けてください。",fb:"Facebookで共有",zl:"Zaloで共有",tt:"TikTokで共有",cp:"リンクをコピー"},
   es:{title:"Compártelo con tus amistades",copy:"Enlace copiado. Pégalo para enviarlo a tus amistades.",invite:" Este enlace aún no lleva tu código de invitación; inicia sesión y cópialo de nuevo para ganar puntos cuando tu amistad se una.",zalo:"Enlace copiado. Si Zalo no se abrió en el lugar correcto, pega el enlace en tu chat.",pick:"Elige Zalo en la hoja para compartir.",tiktok:"Enlace copiado. TikTok no permite compartir directamente desde aquí: inicia sesión en TikTok, publica tu video y pega este enlace en la descripción.",fb:"Compartir en Facebook",zl:"Compartir en Zalo",tt:"Compartir en TikTok",cp:"Copiar enlace"},
   fil:{title:"I-share sa mga kaibigan mo",copy:"Nakopya ang link. I-paste ito para ipadala sa mga kaibigan mo.",invite:" Wala pang sariling invite code ang link na ito; mag-sign in at kopyahin ulit para makakuha ng puntos kapag sumali ang kaibigan mo.",zalo:"Nakopya ang link. Kung hindi bumukas ang Zalo sa tamang lugar, i-paste ang link sa chat mo.",pick:"Piliin ang Zalo sa share sheet.",tiktok:"Nakopya ang link. Hindi pa puwedeng direktang mag-share sa TikTok mula rito: mag-sign in sa TikTok, i-post ang video mo, saka i-paste ang link na ito sa description.",fb:"I-share sa Facebook",zl:"I-share sa Zalo",tt:"I-share sa TikTok",cp:"Kopyahin ang link"},
   fr:{title:"Partagez avec vos amis",copy:"Lien copié. Collez-le pour l’envoyer à vos amis.",invite:" Ce lien ne porte pas encore votre code d’invitation ; connectez-vous et copiez-le à nouveau pour gagner des points quand votre ami nous rejoint.",zalo:"Lien copié. Si Zalo ne s’est pas ouvert au bon endroit, collez le lien dans votre conversation.",pick:"Choisissez Zalo dans la feuille de partage.",tiktok:"Lien copié. TikTok ne permet pas le partage direct depuis ici : connectez-vous à TikTok, publiez votre vidéo, puis collez ce lien dans la description.",fb:"Partager sur Facebook",zl:"Partager sur Zalo",tt:"Partager sur TikTok",cp:"Copier le lien"},
   hi:{title:"दोस्तों के साथ साझा करें",copy:"लिंक कॉपी हो गया। दोस्तों को भेजने के लिए इसे पेस्ट करें।",invite:" इस लिंक में अभी आपका अपना आमंत्रण कोड नहीं है; साइन इन करके फिर से कॉपी करें ताकि दोस्त के जुड़ने पर आपको अंक मिलें।",zalo:"लिंक कॉपी हो गया। अगर Zalo सही जगह नहीं खुला, तो लिंक को अपनी चैट में पेस्ट करें।",pick:"शेयर शीट में Zalo चुनें।",tiktok:"लिंक कॉपी हो गया। TikTok यहाँ से सीधे शेयर नहीं करने देता: TikTok में साइन इन करें, अपना वीडियो पोस्ट करें, फिर विवरण में यह लिंक पेस्ट करें।",fb:"Facebook पर शेयर करें",zl:"Zalo पर शेयर करें",tt:"TikTok पर शेयर करें",cp:"लिंक कॉपी करें"},
   pt:{title:"Compartilhe com seus amigos",copy:"Link copiado. Cole para enviar aos seus amigos.",invite:" Este link ainda não leva o seu código de convite; entre na conta e copie de novo para ganhar pontos quando seu amigo participar.",zalo:"Link copiado. Se o Zalo não abriu no lugar certo, cole o link na sua conversa.",pick:"Escolha o Zalo na folha de compartilhamento.",tiktok:"Link copiado. O TikTok não permite compartilhar direto daqui: entre no TikTok, poste seu vídeo e cole este link na descrição.",fb:"Compartilhar no Facebook",zl:"Compartilhar no Zalo",tt:"Compartilhar no TikTok",cp:"Copiar link"},
   "zh-tw":{title:"分享給朋友一起看",copy:"已複製連結，貼上傳給朋友吧。",invite:" 此連結尚未附上您的專屬邀請碼；登入後再複製一次，朋友加入時您就能得到點數。",zalo:"已複製連結。如果 Zalo 沒有開到正確位置，請把連結貼到對話裡。",pick:"請在分享選單中選擇 Zalo。",tiktok:"已複製連結。TikTok 目前無法直接從這裡分享：請登入 TikTok，發布您的影片，再把此連結貼到說明欄。",fb:"分享到 Facebook",zl:"分享到 Zalo",tt:"分享到 TikTok",cp:"複製連結"},/*kiemKhach0955*/
   zh:{title:"分享给朋友一起看",copy:"已复制链接，粘贴发送给朋友吧。",invite:" 此链接尚未附上你的专属邀请码；登录后再复制一次，朋友加入时你就能得到点数。",zalo:"已复制链接。如果 Zalo 没有打开到正确位置，请把链接粘贴到对话里。",pick:"请在分享菜单中选择 Zalo。",tiktok:"已复制链接。TikTok 目前无法直接从这里分享：请登录 TikTok，发布你的视频，再把此链接粘贴到说明栏。",fb:"分享到 Facebook",zl:"分享到 Zalo",tt:"分享到 TikTok",cp:"复制链接"}/*tach3TheGioi2212*/
  };
  var DH_PDF={vi:"Xuất PDF kết quả luận",en:"Export reading as PDF",th:"ส่งออกผลเป็น PDF",ko:"결과를 PDF로 내보내기",ja:"結果をPDFで保存",es:"Exportar resultado en PDF",fil:"I-export ang resulta bilang PDF",fr:"Exporter le résultat en PDF",hi:"परिणाम PDF में निकालें",pt:"Exportar resultado em PDF","zh-tw":"將結果匯出為 PDF",zh:"将结果导出为 PDF"};/*tach3TheGioi2212 xuatPdf1214*/
  var DH_VIDEO={vi:"Xuất video đăng Facebook / TikTok",en:"Make a video for Facebook / TikTok",zh:"制作视频发到 Facebook / TikTok"};/*xuatVideo0537*/
  var DH_AUDIO1406={vi:{btn:"▶ Nghe luận",pause:"Tạm dừng",resume:"Nghe tiếp",down:"Tải audio về máy",making:"Thầy đang chuẩn bị tiếng đọc, con giữ trang này mở nhé… đoạn ",of:"/",done:"Đọc xong rồi con nhé. Con bấm Nghe luận để nghe lại, hoặc tải audio về máy.",fail:"Giọng đọc chưa sẵn nên thầy chưa làm được audio, để tránh tiếng không đúng giọng thầy. Con thử lại sau ít phút nhé.",none:"Chưa có kết quả luận đang hiện để nghe con nhé. Con xem xong một lượt rồi bấm lại giúp thầy.",priv:"Tiếng đọc chỉ gồm phần luận. Chữ luận được gửi lên máy chủ giọng của thầy để tạo tiếng; file audio nằm trên máy của con, không tự đăng công khai."},
   en:{btn:"▶ Listen to the reading",pause:"Pause",resume:"Resume",down:"Download audio",making:"Preparing the reading voice, please keep this page open… part ",of:"/",done:"Finished. Tap Listen to hear it again, or download the audio.",fail:"The reading voice is not ready, so no audio was made. Please try again in a few minutes.",none:"There is no reading on screen to listen to yet. Finish a reading first, then tap again.",priv:"The audio contains only the reading. The reading text is sent to the voice server to make the sound; the audio file stays on your device and is not posted publicly."},
   zh:{btn:"▶ 听解读",pause:"暂停",resume:"继续听",down:"下载音频",making:"正在准备朗读声音，请保持此页面打开…第 ",of:"/",done:"朗读完毕。点“听解读”可重听，或下载音频。",fail:"朗读声音还没准备好，因此没有生成音频。请过几分钟再试。",none:"画面上还没有可听的解读。请先完成一次解读，再点按。",priv:"音频只包含解读正文。解读文字会发送到声音服务器生成语音；音频文件保存在你的设备上，不会自动公开。"}};/*ngheLuan1406*/
  var DH_PDF_LATEST1543={vi:"Xuất PDF lời luận đã hoàn tất gần nhất",en:"Export most recent completed reading as PDF",zh:"将最近完成的一篇解读导出为 PDF"};/*pdfDuLieu1543 pdfXinXamDuPhong1601: luot dang cho chua phai loi luan moi nhat*/
  var DH_PDF_ALL1543={vi:"Xuất PDF cả cuộc trò chuyện",en:"Export whole conversation as PDF",zh:"将整个对话导出为 PDF"};/*hoanTienPdf1904: tach Luu ban rieng khoi Chia se lien ket, nhac rieng tu truoc nut ca cuoc tro chuyen*/var DH_SAVE_HEAD1904={vi:"Lưu bản riêng",en:"Save your own copy",zh:"保存自己的副本"};var DH_SHARE_HEAD1904={vi:"Chia sẻ liên kết",en:"Share the link",zh:"分享链接"};var DH_PDF_PRIV1904={vi:"Bản cả cuộc trò chuyện có cả điều con đã kể. Con giữ riêng cho mình, đừng gửi cho người khác nếu trong đó có chuyện riêng tư.",en:"The whole-conversation copy includes everything you told me. Keep it for yourself; do not send it to others if it holds private matters.",zh:"整个对话的副本包含你讲述的全部内容。请自己保管；如涉及隐私，不要发给他人。"};
  function dhChatLog1543(){var log=document.getElementById("log");if(!log)return null;return (log.querySelector(".msg.user")&&log.querySelector(".msg.teacher"))?log:null;}
  /*pdfKetQua1625: thay 16:25 21/12 — chi xuat PDF khi co ket qua luan, trang thuong khong gan nut PDF*/
  function dhT(){return DH_T[dhLang()]||DH_T.vi;}
  /*kinhDichTarot1915: link chi mo trang nay, khong kem cau hoi/loi luan; ma moi chi kem khi khach chon*/
  var DH_SCOPE1915={vi:"Link chỉ mở trang này, không kèm câu hỏi hay lời luận của con.",en:"The link only opens this page. It does not include your question or your reading.",zh:"链接只打开本页，不包含你的问题或解读。"};
  var DH_INVITE1915={vi:"Kèm mã mời của con trong link",en:"Include my invite code in the link",zh:"在链接中附上我的邀请码"};
  var DH_COPIED_INVITE1915={vi:" Link đã kèm mã mời của con.",en:" The link includes your invite code.",zh:" 链接已附上你的邀请码。"};
  var DH_COPIED_NOINVITE1915={vi:" Link không kèm mã mời.",en:" The link does not include an invite code.",zh:" 链接未附邀请码。"};
  function dhInviteCode1915(){try{return localStorage.getItem("dhtl_session")?localStorage.getItem("dhtl_invite_code"):null;}catch(e){return null;}}
  function dhShareUrl1915(bar){var u=location.origin+location.pathname;var code=dhInviteCode1915();var cb=bar?bar.querySelector("[data-dh-invite1915]"):null;var want=cb?!cb.hidden&&cb.checked:!!code;return (code&&want)?u+"?moi="+encodeURIComponent(code):u;}
  function dhScopeHtml1915(){var code=dhInviteCode1915();return '<p data-dh-share-scope style="margin:0 0 10px;font-size:16px;line-height:1.55;color:#173831!important">'+(DH_SCOPE1915[dhLang()]||DH_SCOPE1915.vi)+'</p>'
    +'<label data-dh-invite-wrap style="display:'+(code?"flex":"none")+';align-items:center;gap:10px;min-height:48px;margin:0 0 10px;font-size:16px;line-height:1.45;color:#173831!important;cursor:pointer"><input type="checkbox" data-dh-invite1915 checked style="width:24px;height:24px;flex:0 0 auto;accent-color:#A33E22">'+(DH_INVITE1915[dhLang()]||DH_INVITE1915.vi)+'</label>';}

  var BTN = "display:flex;align-items:center;justify-content:center;min-height:56px;padding:10px 8px;border-radius:10px;font:inherit;font-size:17px;font-weight:800;text-decoration:none;cursor:pointer;border:0;color:#fff!important;text-align:center;opacity:1!important";
  window.dhShareBar = function (text, withPdf) {/*pdfKetQua1625: withPdf=false la khoi tinh trang thuong, khong nut PDF*/
    var u = shareUrl();
    var _def={vi:"Đồng Hành Tâm Linh — mỗi ngày một quẻ xăm miễn phí",en:"Calm Heart Guidance — a free reading every day",zh:"同行心灵 — 每天免费求一签"}[dhLang()];/*tach3TheGioi2212*/
    var q = encodeURIComponent(text || _def);
    var ue = encodeURIComponent(u);
    return '<div class="dhShare"' + (withPdf === false ? '' : ' data-dh-result="1"') + ' data-dh-text="' + q + '" style="margin:12px 0 4px;background:#FFFBF3;border:1px solid #e8dcc4;border-radius:14px;padding:14px 12px;color:#173831">' /*kiemKhach0832: khoi chia se tu mang the kem chu muc, tieu de khong tang hinh tren nen toi*/ /* tuongPhan2227: khoi chia se tu mang nen kem chu muc, khong phu thuoc nen the chua */
      + (withPdf === false ? '<div style="font-size:18px;font-weight:800;text-align:center;margin-bottom:10px;color:#173831!important;opacity:1!important">' + dhT().title + '</div>' : '<div data-dh-save-head style="font-size:18px;font-weight:800;text-align:center;margin-bottom:10px;color:#173831!important;opacity:1!important">' + (DH_SAVE_HEAD1904[dhLang()]||DH_SAVE_HEAD1904.vi) + '</div>') /*kiemKhach0128 hoanTienPdf1904*/
      + (withPdf === false ? '' : '<button type="button" data-dh-pdf style="'+BTN+';background:#A33E22;width:100%;min-height:60px;font-size:18px;margin-bottom:10px">'+(dhChatLog1543()?(DH_PDF_LATEST1543[dhLang()]||DH_PDF_LATEST1543.vi):(DH_PDF[dhLang()]||DH_PDF.vi))+'</button>')/*pdfKetQua1625 pdfDuLieu1543*/
      + (withPdf === false || !dhChatLog1543() ? '' : '<p data-dh-pdf-priv style="margin:0 0 10px;font-size:16px;line-height:1.55;color:#173831!important">' + (DH_PDF_PRIV1904[dhLang()]||DH_PDF_PRIV1904.vi) + '</p>')/*hoanTienPdf1904: nhac rieng tu truoc nut ca cuoc*/
      + (withPdf === false || !dhChatLog1543() ? '' : '<button type="button" data-dh-pdf-all style="'+BTN+';background:#fff;color:#A33E22!important;border:2px solid #A33E22;width:100%;min-height:60px;font-size:18px;margin-bottom:10px">'+(DH_PDF_ALL1543[dhLang()]||DH_PDF_ALL1543.vi)+'</button>')/*pdfDuLieu1543: nut rieng xuat ca cuoc tro chuyen*/
      + (withPdf === false ? '' : '<button type="button" data-dh-video style="'+BTN+';background:#173831;width:100%;min-height:60px;font-size:18px;margin-bottom:10px">'+(DH_VIDEO[dhLang()]||DH_VIDEO.vi)+'</button>')/*xuatVideo0537: video doc 720x1280 nhu mau thay gui, chi khi co luan that*/
      + (withPdf === false ? '' : '<button type="button" data-dh-audio1406 style="'+BTN+';background:#5A4A3A;width:100%;min-height:60px;font-size:18px;margin-bottom:6px">'+(DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi).btn+'</button><div data-dh-audio-box1406></div><p data-dh-audio-priv1406 style="margin:0 0 10px;font-size:15px;line-height:1.5;color:#173831!important">'+(DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi).priv+'</p>')/*ngheLuan1406*/
      + (withPdf === false ? '' : '<div data-dh-share-head style="font-size:18px;font-weight:800;text-align:center;margin:4px 0 10px;color:#173831!important;opacity:1!important">' + (DH_SHARE_HEAD1904[dhLang()]||DH_SHARE_HEAD1904.vi) + '</div>')/*hoanTienPdf1904*/
      + dhScopeHtml1915() /*kinhDichTarot1915*/
      + '<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:10px">'
      + '<a href="https://www.facebook.com/sharer/sharer.php?u=' + ue + '&quote=' + q + '" target="_blank" rel="noopener noreferrer" style="' + BTN + ';background:#1877f2">' + dhT().fb + '</a>'
      + '<button type="button" data-dh-zalo style="' + BTN + ';background:#0068ff">' + dhT().zl + '</button>'
      + '<button type="button" data-dh-tiktok style="' + BTN + ';background:#173831">' + dhT().tt + '</button>'
      + '<button type="button" data-dh-copy style="' + BTN + ';background:#8c2f22">' + dhT().cp + '</button>'
      + '</div>'
      + '<div data-dh-share-msg aria-live="polite" style="text-align:center;font-size:16px;margin-top:8px;min-height:20px;color:#173831;opacity:.92"></div>'
      + '</div>';
  };

  /*pdfKetQua1625: ket qua luan that dang hien + co chu moi co nut PDF; mau (samplePanel) khong tinh*/
  /*kiemKhach2130: tra ve chinh khoi ket qua de xuat PDF dung khoi do, khong chep nguyen main*/
  function dhReadingEl2130(){
    var sels=["#toolResult","#palmResult","#queResult","#sdtResult","#sdtComboResult","#laSoOut","#ket","#kq[data-done]","#log" /*khachThuLuan0438: ban xem truoc loi ke chon ngay chua phai ket qua luan, cam nut PDF*/,"#xamResult",".tk-open","#laDetail[data-done]","#laChotOut[data-done]","#luan2302[data-done]","#luan2342[data-done]"/*khachThuLuan2342: PDF bang tra chi sau khi co luan chot A/B*//*khachThuLuan2302: PDF nhat ky chi sau khi co luan A/B*//*khachThuLuan2138: PDF lich am chi sau khi khach chon ngay/chot ngay*/];
    for(var i=0;i<sels.length;i++){var els=document.querySelectorAll(sels[i]);
      for(var j=0;j<els.length;j++){var e=els[j];
        if(e.closest("#samplePanel"))continue;
        var t=(e.textContent||"").replace(/\s+/g," ").trim();
        if(e.id==="log"){/*pdfHoiThay2209: chat chon theo ma luot + trang thai hoan tat, khong nguong do dai; chi greeting hoac user+waiting thi chua co luan, cam nut PDF*/
          if(!dhTurnPdf2209(e).pick)continue;}
        else{
        if(t.length<100)continue;
        if(e.id==="laSoOut"&&t.length<600)continue;/*kiemKhach1222-1324: chu huong dan la so chua phai luan, cam nut PDF/video*/
        if(/Thầy đang xem|Thầy đang thử lại|Con chờ thầy/.test(t)&&!/Dấu hiệu luận|Thầy chốt/.test(t))continue;/*khachThuLuan0038: dang cho luan chua phai ket qua, chua nut PDF*/
        }
        var cs=window.getComputedStyle?getComputedStyle(e):null;
        if(e.hidden||(cs&&(cs.display==="none"||cs.visibility==="hidden")))continue;
        if(e.offsetParent===null&&cs&&cs.position!=="fixed")continue;
        return e;}}
    return null;
  }
  function dhHasReading1625(){return !!dhReadingEl2130();}
  /*shareFB1735*/
  function ensureBar(bar){
    if(!bar.getAttribute("data-dh-cream")){bar.setAttribute("data-dh-cream","1");bar.style.background="#FFFBF3";bar.style.color="#173831";bar.style.border="1px solid #e8dcc4";bar.style.borderRadius="14px";bar.style.padding="14px 12px";} /*kiemKhach0832: khoi tinh trong HTML cung the kem chu muc*/
    bar.querySelectorAll("div").forEach(function(d){if(!d.querySelector("a,button")&&d.textContent.trim()===dhT().title){d.style.setProperty("color","#173831","important");d.style.setProperty("opacity","1","important");}}); /*khachThuLuan0006: tieu de chia se khong tang hinh tren nen toi trang chu*/
    var grid=bar.querySelector('div[style*="grid"]')||bar;
    /*kinhDichTarot1915: khoi tinh cung co dong pham vi + chon kem ma moi, chen mot lan*/
    if(!bar.querySelector("[data-dh-share-scope]")){var _sc1915=document.createElement("div");_sc1915.innerHTML=dhScopeHtml1915();while(_sc1915.firstChild)bar.insertBefore(_sc1915.firstChild,grid);}
    var _wrap1915=bar.querySelector("[data-dh-invite-wrap]");if(_wrap1915){var _disp1915=dhInviteCode1915()?"flex":"none";if(_wrap1915.style.display!==_disp1915)_wrap1915.style.display=_disp1915;}
    var _cb1915b=bar.querySelector("[data-dh-invite1915]");if(_cb1915b&&!_cb1915b.getAttribute("data-bound1915")){_cb1915b.setAttribute("data-bound1915","1");_cb1915b.addEventListener("change",function(){ensureBar(bar);});}
    function mk(tag,attrs,text,bg){var e=document.createElement(tag);for(var k in attrs)e.setAttribute(k,attrs[k]);e.textContent=text;e.style.cssText=BTN+";background:"+bg;return e;}
    if(!bar.querySelector('a[href*="facebook.com/sharer"]'))
      grid.insertBefore(mk("a",{href:"https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(shareUrl(bar)),target:"_blank",rel:"noopener noreferrer"},dhT().fb,"#1877f2"),grid.firstChild);
    /*mattPocock1955: nut Facebook tinh trong HTML phai nhan lai href theo shareUrl() de khong mat ma moi*/
    var fb=bar.querySelector('a[href*="facebook.com/sharer"]');/*kiemKhach0720: chi ghi khi that doi, ghi vo dieu kien kich MutationObserver lap vo han sap trang*/if(fb){var _fu="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(shareUrl(bar));if(fb.href!==_fu)fb.href=_fu;}
    var _staticBar=!!bar.closest("[data-dh-share]");/*pdfKetQua1625*/
    var _wantPdf=!_staticBar||dhHasReading1625();/*pdfKetQua1625: trang thuong/khoi tinh chua co ket qua thi khong nut PDF*/
    var _pdfBtn=bar.querySelector("[data-dh-pdf]");
    var _chat1543=dhChatLog1543();/*pdfDuLieu1543*/
    var _pdfLabel1543=_chat1543?(DH_PDF_LATEST1543[dhLang()]||DH_PDF_LATEST1543.vi):(DH_PDF[dhLang()]||DH_PDF.vi);
    if(_wantPdf&&!_pdfBtn){var pb=mk("button",{type:"button","data-dh-pdf":""},_pdfLabel1543,"#A33E22");pb.style.width="100%";pb.style.minHeight="60px";pb.style.fontSize="18px";pb.style.marginBottom="10px";pb.onclick=function(ev){dhExportPdf(ev,false);};bar.insertBefore(pb,grid);_pdfBtn=pb;}
    else if(!_wantPdf&&_pdfBtn){_pdfBtn.remove();_pdfBtn=null;}/*pdfKetQua1625: ket qua an/rong thi go nut, khong de nut trang thuong*/
    else if(_pdfBtn){_pdfBtn.onclick=function(ev){dhExportPdf(ev,false);};if(_pdfBtn.textContent!==_pdfLabel1543)_pdfBtn.textContent=_pdfLabel1543;}
    var _pdfAllBtn=bar.querySelector("[data-dh-pdf-all]");/*pdfDuLieu1543*/
    if(_wantPdf&&_chat1543&&!_pdfAllBtn){var ab=mk("button",{type:"button","data-dh-pdf-all":""},DH_PDF_ALL1543[dhLang()]||DH_PDF_ALL1543.vi,"#fff");ab.style.width="100%";ab.style.minHeight="60px";ab.style.fontSize="18px";ab.style.marginBottom="10px";ab.style.setProperty("color","#A33E22","important");ab.style.setProperty("background","#fff","important");ab.style.border="2px solid #A33E22";/*khachThuLuan1638: BTN color:#fff!important de mau do thuong -> chu trang tren nen trang*/ab.onclick=function(ev){dhExportPdf(ev,true);};bar.insertBefore(ab,grid);}
    else if((!_wantPdf||!_chat1543)&&_pdfAllBtn){_pdfAllBtn.remove();}
    else if(_pdfAllBtn){_pdfAllBtn.style.setProperty("color","#A33E22","important");_pdfAllBtn.style.setProperty("background","#fff","important");/*khachThuLuan1638*/_pdfAllBtn.onclick=function(ev){dhExportPdf(ev,true);};var _al1543=DH_PDF_ALL1543[dhLang()]||DH_PDF_ALL1543.vi;if(_pdfAllBtn.textContent!==_al1543)_pdfAllBtn.textContent=_al1543;}
    /*hoanTienPdf1904: tieu de Luu ban rieng/Chia se lien ket + nhac rieng tu, di cung nut PDF*/
    var _saveHead=bar.querySelector("[data-dh-save-head]"),_shareHead=bar.querySelector("[data-dh-share-head]"),_pdfPriv=bar.querySelector("[data-dh-pdf-priv]");
    function _head1904(attr,text){var d=document.createElement("div");d.setAttribute(attr,"");d.textContent=text;d.style.cssText="font-size:18px;font-weight:800;text-align:center;margin-bottom:10px;color:#173831!important;opacity:1!important";return d;}
    if(_wantPdf&&!_saveHead){_saveHead=_head1904("data-dh-save-head",DH_SAVE_HEAD1904[dhLang()]||DH_SAVE_HEAD1904.vi);bar.insertBefore(_saveHead,bar.firstChild);}
    else if(!_wantPdf&&_saveHead){_saveHead.remove();_saveHead=null;}
    else if(_saveHead){var _sh1904=DH_SAVE_HEAD1904[dhLang()]||DH_SAVE_HEAD1904.vi;if(_saveHead.textContent!==_sh1904)_saveHead.textContent=_sh1904;}
    if(_wantPdf&&!_shareHead){_shareHead=_head1904("data-dh-share-head",DH_SHARE_HEAD1904[dhLang()]||DH_SHARE_HEAD1904.vi);_shareHead.style.marginTop="4px";bar.insertBefore(_shareHead,grid);}
    else if(!_wantPdf&&_shareHead){_shareHead.remove();_shareHead=null;}
    else if(_shareHead){var _lh1904=DH_SHARE_HEAD1904[dhLang()]||DH_SHARE_HEAD1904.vi;if(_shareHead.textContent!==_lh1904)_shareHead.textContent=_lh1904;}
    if(_wantPdf&&_chat1543&&!_pdfPriv){_pdfPriv=document.createElement("p");_pdfPriv.setAttribute("data-dh-pdf-priv","");_pdfPriv.textContent=DH_PDF_PRIV1904[dhLang()]||DH_PDF_PRIV1904.vi;_pdfPriv.style.cssText="margin:0 0 10px;font-size:16px;line-height:1.55;color:#173831!important";var _pa1904=bar.querySelector("[data-dh-pdf-all]");if(_pa1904)bar.insertBefore(_pdfPriv,_pa1904);else bar.insertBefore(_pdfPriv,grid);}
    else if((!_wantPdf||!_chat1543)&&_pdfPriv){_pdfPriv.remove();_pdfPriv=null;}
    else if(_pdfPriv){var _pv1904=DH_PDF_PRIV1904[dhLang()]||DH_PDF_PRIV1904.vi;if(_pdfPriv.textContent!==_pv1904)_pdfPriv.textContent=_pv1904;}
    var _vidBtn=bar.querySelector("[data-dh-video]");/*xuatVideo0537*/
    if(_wantPdf&&!_vidBtn){var vb=mk("button",{type:"button","data-dh-video":""},DH_VIDEO[dhLang()]||DH_VIDEO.vi,"#173831");vb.style.width="100%";vb.style.minHeight="60px";vb.style.fontSize="18px";vb.style.marginBottom="10px";vb.onclick=dhExportVideo;bar.insertBefore(vb,grid);}
    else if(!_wantPdf&&_vidBtn){_vidBtn.remove();}
    else if(_vidBtn){_vidBtn.onclick=dhExportVideo;if(_vidBtn.textContent!==(DH_VIDEO[dhLang()]||DH_VIDEO.vi))_vidBtn.textContent=DH_VIDEO[dhLang()]||DH_VIDEO.vi;}
    var _auBtn=bar.querySelector("[data-dh-audio1406]");/*ngheLuan1406*/
    if(_wantPdf&&!_auBtn){var _ab1406=mk("button",{type:"button","data-dh-audio1406":""},(DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi).btn,"#5A4A3A");_ab1406.style.width="100%";_ab1406.style.minHeight="60px";_ab1406.style.fontSize="18px";_ab1406.style.marginBottom="6px";_ab1406.onclick=dhNgheLuan1406;bar.insertBefore(_ab1406,grid);
      var _box1406=document.createElement("div");_box1406.setAttribute("data-dh-audio-box1406","");bar.insertBefore(_box1406,grid);
      var _pv1406=document.createElement("p");_pv1406.setAttribute("data-dh-audio-priv1406","");_pv1406.textContent=(DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi).priv;_pv1406.style.cssText="margin:0 0 10px;font-size:15px;line-height:1.5;color:#173831!important";bar.insertBefore(_pv1406,grid);}
    else if(!_wantPdf&&_auBtn){_auBtn.remove();var _b1406=bar.querySelector("[data-dh-audio-box1406]");if(_b1406)_b1406.remove();var _p1406=bar.querySelector("[data-dh-audio-priv1406]");if(_p1406)_p1406.remove();}
    else if(_auBtn){_auBtn.onclick=dhNgheLuan1406;var _al1406=(DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi).btn;if(_auBtn.textContent!==_al1406&&!_auBtn.getAttribute("data-playing1406"))_auBtn.textContent=_al1406;}
    /*tuViTon1424 CHAN-KHACH 15:23: Nghe luan + Tai audio NGAY TREN Xuat PDF trong khu Luu ban rieng*/
    if(_wantPdf){
      var _au2=bar.querySelector("[data-dh-audio1406]");
      if(_au2){_au2.style.minHeight="64px";_au2.style.fontSize="19px";}
      var _dl2=bar.querySelector("[data-dh-audio-down1424]");
      if(!_dl2){_dl2=mk("button",{type:"button","data-dh-audio-down1424":""},(DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi).down,"#fff");
        _dl2.style.width="100%";_dl2.style.minHeight="60px";_dl2.style.fontSize="18px";_dl2.style.marginBottom="10px";
        _dl2.style.setProperty("color","#5A4A3A","important");_dl2.style.border="2px solid #5A4A3A";
        _dl2.onclick=function(ev){dhAudioDownload1424(ev);};}
      var _anchor2=bar.querySelector("[data-dh-pdf]")||grid;
      var _box2=bar.querySelector("[data-dh-audio-box1406]");
      var _au3=bar.querySelector("[data-dh-audio1406]");
      var _chainOk=_au3&&_au3.nextSibling===_dl2&&(!_box2||_dl2.nextSibling===_box2)&&
        ((_box2?_box2.nextSibling:_dl2.nextSibling)===_anchor2);
      if(!_chainOk){/*tuViTon1424: chi doi khi chuoi au->dl->box->PDF chua dung, tranh vong lap observer*/
        if(_au3)bar.insertBefore(_au3,_anchor2);
        bar.insertBefore(_dl2,_anchor2);
        if(_box2)bar.insertBefore(_box2,_anchor2);}
    }else{var _dl3=bar.querySelector("[data-dh-audio-down1424]");if(_dl3)_dl3.remove();}
    if(!bar.querySelector("[data-dh-zalo]"))grid.appendChild(mk("button",{type:"button","data-dh-zalo":""},dhT().zl,"#0068ff"));
    if(!bar.querySelector("[data-dh-tiktok]"))grid.appendChild(mk("button",{type:"button","data-dh-tiktok":""},dhT().tt,"#173831"));
    if(!bar.querySelector("[data-dh-copy]"))grid.appendChild(mk("button",{type:"button","data-dh-copy":""},dhT().cp,"#8c2f22"));
    /*kiemKhach0128: nut tinh trong HTML cung doi nhan theo tieng trang*/
    var _t=dhT();var _fb=bar.querySelector('a[href*="facebook.com/sharer"]');if(_fb&&_fb.textContent!==_t.fb)_fb.textContent=_t.fb;
    var _zl=bar.querySelector("[data-dh-zalo]");if(_zl&&_zl.textContent!==_t.zl)_zl.textContent=_t.zl;
    var _tt=bar.querySelector("[data-dh-tiktok]");if(_tt&&_tt.textContent!==_t.tt)_tt.textContent=_t.tt;
    var _cp=bar.querySelector("[data-dh-copy]");if(_cp&&_cp.textContent!==_t.cp)_cp.textContent=_t.cp;
    var _hd=bar.querySelector(":scope > div");if(_hd&&!_hd.hasAttribute("data-dh-save-head")&&!_hd.querySelector("a,button")&&_hd.textContent!==_t.title)_hd.textContent=_t.title;/*hoanTienPdf1904*/
    if(!bar.querySelector("[data-dh-share-msg]")){var m=document.createElement("div");m.setAttribute("data-dh-share-msg","");m.setAttribute("aria-live","polite");m.style.cssText="text-align:center;font-size:16px;margin-top:8px;min-height:20px;color:#173831;opacity:.92";bar.appendChild(m);}
  }
  /*xuatPdf1214: ban in sach chi ket qua luan, khach luu PDF bang hop in cua may*/
  /*kiemKhach2130: chi chep khoi ket qua dang hien; khong co ket qua/popup bi chan thi bao tai cho, cam in ca trang*/
  var DH_PDF_T2130={
   vi:{save:"Lưu / In PDF",hint:"Trên điện thoại: bấm nút rồi chọn Lưu vào Tệp hoặc Chia sẻ → In.",none:"Chưa có kết quả luận đang hiện để xuất PDF con nhé. Con xem xong một lượt rồi bấm lại giúp thầy.",blocked:"Máy đang chặn cửa sổ in nên thầy chưa xuất được PDF. Con cho phép mở cửa sổ mới cho trang này rồi bấm lại nhé.",foot:"Kết quả tham khảo, không hứa chắc tương lai. Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo. lll.vn"},
   en:{save:"Save / Print PDF",hint:"On your phone: tap the button, then choose Save to Files or Share → Print.",none:"There is no reading on screen to export yet. Finish a reading first, then tap again.",blocked:"Your device blocked the print window, so the PDF was not made. Allow new windows for this page, then tap again.",foot:"For reflection only; the future is not promised. Drafted with artificial-intelligence support. lll.vn"},
   th:{save:"บันทึก / พิมพ์ PDF",hint:"บนโทรศัพท์: แตะปุ่ม แล้วเลือกบันทึกลงไฟล์หรือแชร์ → พิมพ์",none:"ยังไม่มีผลคำอ่านบนหน้าจอให้ส่งออก ทำคำอ่านให้เสร็จก่อนแล้วแตะอีกครั้ง",blocked:"เครื่องบล็อกหน้าต่างพิมพ์ จึงยังสร้าง PDF ไม่ได้ อนุญาตหน้าต่างใหม่สำหรับหน้านี้แล้วแตะอีกครั้ง",foot:"เพื่อการใคร่ครวญเท่านั้น ไม่รับประกันอนาคต จัดทำโดยมีปัญญาประดิษฐ์ช่วยร่าง lll.vn"},
   ko:{save:"PDF 저장 / 인쇄",hint:"휴대폰에서는 버튼을 누른 뒤 파일에 저장 또는 공유 → 인쇄를 선택하세요.",none:"아직 화면에 내보낼 결과가 없습니다. 먼저 결과를 본 뒤 다시 눌러 주세요.",blocked:"인쇄 창이 차단되어 PDF를 만들지 못했습니다. 이 페이지의 새 창을 허용한 뒤 다시 눌러 주세요.",foot:"참고용이며 미래를 약속하지 않습니다. 인공지능의 도움으로 작성되었습니다. lll.vn"},
   ja:{save:"PDFを保存 / 印刷",hint:"スマートフォンではボタンを押し、ファイルに保存、または共有→プリントを選んでください。",none:"まだ画面に書き出せる結果がありません。まず結果を見てから、もう一度押してください。",blocked:"印刷ウィンドウがブロックされ、PDFを作れませんでした。このページの新しいウィンドウを許可して、もう一度押してください。",foot:"参考用であり、未来を約束するものではありません。人工知能の支援で作成されています。lll.vn"},
   es:{save:"Guardar / Imprimir PDF",hint:"En el teléfono: toca el botón y elige Guardar en Archivos o Compartir → Imprimir.",none:"Todavía no hay una lectura en pantalla para exportar. Termina una lectura y toca de nuevo.",blocked:"Tu dispositivo bloqueó la ventana de impresión y no se creó el PDF. Permite ventanas nuevas en esta página y toca de nuevo.",foot:"Solo para reflexionar; no promete el futuro. Redactado con apoyo de inteligencia artificial. lll.vn"},
   fil:{save:"I-save / I-print ang PDF",hint:"Sa telepono: pindutin ang button, pagkatapos ay piliin ang Save to Files o Share → Print.",none:"Wala pang resultang nakikita para i-export. Tapusin muna ang isang reading, pagkatapos ay pindutin ulit.",blocked:"Hinarang ng device ang print window kaya hindi nagawa ang PDF. Payagan ang bagong window para sa page na ito, pagkatapos ay pindutin ulit.",foot:"Para sa pagninilay lamang; hindi nangangako ng hinaharap. Ginawa sa tulong ng artificial intelligence. lll.vn"},
   fr:{save:"Enregistrer / Imprimer le PDF",hint:"Sur le téléphone : touchez le bouton, puis choisissez Enregistrer dans Fichiers ou Partager → Imprimer.",none:"Il n’y a pas encore de lecture à l’écran à exporter. Terminez d’abord une lecture, puis touchez à nouveau.",blocked:"Votre appareil a bloqué la fenêtre d’impression, le PDF n’a donc pas été créé. Autorisez les nouvelles fenêtres pour cette page, puis touchez à nouveau.",foot:"À titre de réflexion seulement ; l’avenir n’est pas promis. Rédigé avec l’aide de l’intelligence artificielle. lll.vn"},
   hi:{save:"PDF सहेजें / प्रिंट करें",hint:"फ़ोन पर: बटन दबाएँ, फिर Save to Files या Share → Print चुनें।",none:"अभी स्क्रीन पर निर्यात करने के लिए कोई परिणाम नहीं है। पहले एक परिणाम पूरा करें, फिर दोबारा दबाएँ।",blocked:"आपके डिवाइस ने प्रिंट विंडो रोक दी, इसलिए PDF नहीं बना। इस पेज के लिए नई विंडो की अनुमति दें, फिर दोबारा दबाएँ।",foot:"केवल चिंतन के लिए; भविष्य का वादा नहीं है। कृत्रिम बुद्धिमत्ता की सहायता से तैयार किया गया। lll.vn"},
   pt:{save:"Guardar / Imprimir PDF",hint:"No telemóvel: toque no botão e escolha Guardar em Ficheiros ou Partilhar → Imprimir.",none:"Ainda não há uma leitura no ecrã para exportar. Conclua primeiro uma leitura e toque novamente.",blocked:"O seu dispositivo bloqueou a janela de impressão, por isso o PDF não foi criado. Permita janelas novas nesta página e toque novamente.",foot:"Apenas para reflexão; não promete o futuro. Redigido com apoio de inteligência artificial. lll.vn"},
   "zh-tw":{save:"儲存 / 列印 PDF",hint:"在手機上：點按按鈕，然後選擇「儲存到檔案」或「分享 → 列印」。",none:"畫面上還沒有可匯出的結果。請先完成一次解讀，再點按一次。",blocked:"您的裝置封鎖了列印視窗，因此尚未建立 PDF。請允許此頁面開啟新視窗，再點按一次。",foot:"僅供參考反思，不保證未來。由人工智慧協助撰寫。lll.vn"},
   zh:{save:"保存 / 打印 PDF",hint:"在手机上：点按按钮，然后选择“保存到文件”或“分享 → 打印”。",none:"画面上还没有可导出的结果。请先完成一次解读，再点按一次。",blocked:"你的设备拦截了打印窗口，因此尚未生成 PDF。请允许此页面打开新窗口，再点按一次。",foot:"仅供参考反思，不保证未来。由人工智能协助撰写。lll.vn"}/*tach3TheGioi2212*/
  };
  var DH_PDF_SCOPE1543={/*pdfDuLieu1543: ban xem truoc ghi ro pham vi truoc khi luu*/
   vi:{latest:"Bản xem trước này chỉ gồm lời luận đã hoàn tất gần nhất{time}, không gồm câu con đã gõ hay tin nhắn cũ.{pending} Tệp được tạo trên máy của con, không tự đăng công khai. Con kiểm tra rồi mới bấm Lưu / In PDF nhé.",doneAt:", hoàn tất lúc ",noTime:". Trang này chưa ghi lại thời điểm hoàn tất của lời luận đó",pending:" Lượt con vừa hỏi đang chờ trả lời nên chưa nằm trong tệp này.",all:"Bản xem trước này gồm cả câu con đã gõ và tin nhắn cũ trong cuộc trò chuyện. Tệp được tạo trên máy của con, không tự đăng công khai. Con kiểm tra kỹ phần riêng tư rồi mới bấm Lưu / In PDF nhé.",plain:"Bản xem trước này gồm kết quả luận đang hiện. Tệp được tạo trên máy của con, không tự đăng công khai. Con kiểm tra rồi mới bấm Lưu / In PDF nhé.",you:"Con hỏi",teacher:"Thầy luận"},
   en:{latest:"This preview contains only the most recent completed reading{time}, not what you typed or older messages.{pending} The file is made on your device and is not posted publicly. Please check it, then tap Save / Print PDF.",doneAt:", completed at ",noTime:". This page did not record when that reading was completed",pending:" The turn you just asked is still waiting for its reply, so it is not in this file.",all:"This preview contains what you typed and the older messages in this conversation. The file is made on your device and is not posted publicly. Please check it for anything private, then tap Save / Print PDF.",plain:"This preview contains the reading on screen. The file is made on your device and is not posted publicly. Please check it, then tap Save / Print PDF.",you:"You asked",teacher:"The reading"},
   zh:{latest:"这份预览只包含最近完成的一篇解读{time}，不包含你输入的内容或旧消息。{pending}文件在这台设备上生成，不会自动公开。请检查后再点“保存 / 打印 PDF”。",doneAt:"，完成于",noTime:"。此页面没有记录那篇解读的完成时间",pending:"你刚问的这一轮还在等待回复，因此不在这份文件里。",all:"这份预览包含你输入的内容和这段对话的旧消息。文件在这台设备上生成，不会自动公开。请仔细检查私人内容，再点“保存 / 打印 PDF”。",plain:"这份预览包含画面上的解读。文件在这台设备上生成，不会自动公开。请检查后再点“保存 / 打印 PDF”。",you:"你的问题",teacher:"老师的解读"}};
  var dhPdfInit1601=false;/*pdfHoiThay2209: ma luot + trang thai hoan tat thay nguong do dai*/
  function dhPdfWaiting1601(t){/*pdfHoiThay2209: waiting text ba tieng dung dau tin nhan cho; cau luan dai chua cum nay o giua van la luan*/
    return /^(?:Thầy đang (?:lắng nghe|trả lời|nghĩ|mở đường nghe|tiếp|thử lại|xem)\b|Con chờ thầy\b|(?:The )?teacher is (?:listening|replying)\b|please wait a moment\b|老师正在(?:听|回答|想)|请稍等)/i.test(String(t||"").replace(/\s+/g," ").trim());}
  function dhNonReadingPdf2209(m,t){/*pdfHoiThay2209: tin error/system khong phai luan, khong claimed luot (Checker 3/5): neo dau tin ba tieng busy/het diem/dang nhap/tai khoan thay doi/system/greeting da biet, hoac cau truc nut .retry/link nap-diem; luan chua cac cum nay o giua cau van la luan*/
    if(m&&m.querySelector&&(m.querySelector(".retry")||m.querySelector('a[href*="nap-diem"]')))return true;
    return /^(?:Thầy đang bận\b|Thầy đang tiếp nhiều\b|Con còn \d+ điểm\b|Con đăng nhập (?:giúp thầy|ở nút phía dưới)\b|Tài khoản vừa thay đổi\b|Con đang hỏi tiếp quẻ|Chào con thân mến[,.] (?:Thầy|Con hãy|con quay lại|Từ nay)|Thầy đã (?:bỏ liên kết|xoá hội thoại|quên)|(?:The )?teacher is (?:busy|with many people)\b|You have \d+ points\b|Please sign in\b|The account (?:just changed|changed on another page)\b|You are asking further about fortune stick\b|Dear friend, (?:tell the teacher|you are back|from now on|the guest conversation|the old story|everything old)|That link has been removed\b|老师正忙|老师同时接待|你还剩\s*\d+\s*点|请登录|请点下面的按钮登录|账户刚变更|账户在另一个页面刚变更|你正在追问观音灵签|亲爱的你好[。 ，](?:把心里|你回来了|从现在起|老师已)|老师已(?:解除|按你说的))/i.test(String(t||"").replace(/\s+/g," ").trim());}
  function dhTurnPdf2209(log){/*pdfHoiThay2209: gan ma luot on dinh theo thu tu xuat hien, giu nguyen khi wait element doi text; teacher completed khi khong rong, khong waiting/non-reading ba tieng, khong .typing/.retry/link nap, sau mot user va la teacher hoan tat dau tien cua luot user do (greeting/system truoc cau hoi hoac sau luan cu khong thanh luan); pick = completed moi nhat du ngan, pending = con luot user sau pick chua co luan hoan tat*/
    var msgs=Array.prototype.slice.call(log.querySelectorAll(".msg"));
    var next2209=0;
    msgs.forEach(function(m){var id2209=parseInt(m.getAttribute("data-dh-turn-id")||"",10);if(id2209>next2209)next2209=id2209;});
    msgs.forEach(function(m){if(!m.getAttribute("data-dh-turn-id"))m.setAttribute("data-dh-turn-id",String(++next2209));});
    var seenUser2209=false,claimed2209=false,pick2209=null;
    msgs.forEach(function(m){
      var t2209=(m.textContent||"").replace(/\s+/g," ").trim();
      var status2209="pending";
      if(m.classList.contains("user")){status2209="completed";seenUser2209=true;claimed2209=false;}
      else if(m.classList.contains("teacher")&&seenUser2209&&!claimed2209&&t2209&&!dhPdfWaiting1601(t2209)&&!dhNonReadingPdf2209(m,t2209)&&!(m.querySelector&&m.querySelector(".typing"))){
        status2209="completed";claimed2209=true;/*pdfHoiThay1145: pick theo ma luot hoan tat lon nhat, khong theo do dai/DOM order*/if(!pick2209||parseInt(m.getAttribute("data-dh-turn-id")||"0",10)>=parseInt(pick2209.getAttribute("data-dh-turn-id")||"0",10))pick2209=m;}
      m.setAttribute("data-dh-turn-status",status2209);
    });
    var pending2209=false;/*pdfHoiThay1145: pending khi co luot user ma lon hon pick*/
    if(pick2209){var pickId2209=parseInt(pick2209.getAttribute("data-dh-turn-id")||"0",10);
      pending2209=msgs.some(function(m){return m.classList.contains("user")&&
        parseInt(m.getAttribute("data-dh-turn-id")||"0",10)>pickId2209;});}
    return {msgs:msgs,pick:pick2209,pending:pending2209};}
  window.dhTurnPdf2209=dhTurnPdf2209;/*pdfHoiThay2209*/
  function dhStampPdf1601(initial){var log=document.getElementById("log");if(!log)return;
    dhTurnPdf2209(log).msgs.forEach(function(m){/*pdfHoiThay2209: dong dau hoan tat theo trang thai, khong theo do dai*/
      if(!initial&&m.classList.contains("teacher")&&!m.classList.contains("old")&&m.getAttribute("data-dh-turn-status")==="completed"&&!m.getAttribute("data-dh-done-at"))
        m.setAttribute("data-dh-done-at",String(Date.now()));});}
  function dhPdfMsg2130(ev,text){
    var btn=ev&&ev.currentTarget?ev.currentTarget:null;
    var bar=btn&&btn.closest?(btn.closest(".dhShare")||btn.closest("[data-dh-audio-top1424]")):null;/*tuViTon1424*/
    var msg=bar?bar.querySelector("[data-dh-share-msg]"):null;
    if(msg){msg.textContent=text;var r=msg.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight-96)msg.scrollIntoView({behavior:"smooth",block:"center"});}
  }
  function dhExportPdf(ev,all1543){/*pdfDuLieu1543: mac dinh chi loi luan moi nhat, all1543 moi lay ca cuoc tro chuyen*/
    var lang=dhLang();var T=DH_PDF_T2130[lang]||DH_PDF_T2130.vi;
    var SC1543=DH_PDF_SCOPE1543[lang]||DH_PDF_SCOPE1543.vi;
    var _log2209=document.getElementById("log");if(_log2209)dhTurnPdf2209(_log2209);/*pdfHoiThay2209: cap nhat ma luot/trang thai truoc khi chon*/
    var src=dhReadingEl2130();
    if(!src){dhPdfMsg2130(ev,T.none);return;}
    var c=src.cloneNode(true);/*markerLo0844-pdf*/(function(){var w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){n.nodeValue=n.nodeValue.replace(/\/\*[\s\S]*?\*\//g,"").replace(/<!--[\s\S]*?-->/g,"");}})();
    var scope1543=SC1543.plain;
    if(src.id==="log"){
      var msgs1543=Array.prototype.slice.call(c.querySelectorAll(".msg"));
      if(all1543){
        scope1543=SC1543.all;
        msgs1543.forEach(function(m){var lab=document.createElement("p");lab.style.cssText="font-weight:800;margin:18px 0 4px;color:#A33E22";lab.textContent=m.classList.contains("user")?SC1543.you:SC1543.teacher;m.parentNode.insertBefore(lab,m);m.removeAttribute("class");m.style.cssText="white-space:pre-line;margin:0 0 8px";});
      }else{
        scope1543=SC1543.latest;
        var _r2209=dhTurnPdf2209(c);/*pdfHoiThay2209: chon completed moi nhat theo ma luot/trang thai du ngan, khong nguong 100; pending dung khi con luot user sau pick*/
        var pick1543=_r2209.pick;var pending1601=_r2209.pending;
        if(!pick1543){dhPdfMsg2130(ev,T.none);return;}
        var doneAt1601=parseInt(pick1543.getAttribute("data-dh-done-at")||"",10);
        var time1601=SC1543.noTime||"";
        if(doneAt1601>0){var loc1601={vi:"vi-VN",en:"en-GB",zh:"zh-CN"}[lang]||"vi-VN";
          time1601=(SC1543.doneAt||"")+new Date(doneAt1601).toLocaleString(loc1601,{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric",timeZone:"Asia/Ho_Chi_Minh"});}
        scope1543=SC1543.latest.replace("{time}",time1601).replace("{pending}",pending1601?(SC1543.pending||""):"");
        msgs1543.forEach(function(m){if(m!==pick1543)m.remove();});
        pick1543.removeAttribute("class");pick1543.style.cssText="white-space:pre-line";
      }
    }
    c.querySelectorAll("script,style,nav,header,footer,form,button,input,select,textarea,label,canvas,video,.dhShare,[data-dh-share],.dt-topbar,#samplePanel,.dh-nap-trong,[id$='FuBox'],a[href*='diem']").forEach(function(e){e.remove();});
    c.querySelectorAll("details").forEach(function(d){d.open=true;});
    c.querySelectorAll("[hidden]").forEach(function(e){e.remove();});
    var title=((document.querySelector("h1")||{}).textContent||document.title||"Kết quả luận").replace(/\s+/g," ").trim();
    var escTitle=title.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
    var loc={vi:"vi-VN",en:"en-GB",th:"th-TH",ko:"ko-KR",ja:"ja-JP",es:"es-ES",fil:"fil-PH",fr:"fr-FR",hi:"hi-IN",pt:"pt-PT","zh-tw":"zh-TW",zh:"zh-CN"}[lang]||"vi-VN";/*tach3TheGioi2212*/
    var date=new Date().toLocaleDateString(loc);
    var w=window.open("","_blank");
    if(!w){dhPdfMsg2130(ev,T.blocked);return;}
    w.document.write('<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><title>'+escTitle+' — lll.vn</title><style>@page{margin:18mm}body{font-family:Georgia,serif;color:#173831;line-height:1.7;font-size:12pt;max-width:760px;margin:0 auto;padding:24px}h1{font-size:20pt;line-height:1.3}h2{font-size:15pt}h3{font-size:13pt}img{max-width:100%}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:6px}.head{text-align:center;border-bottom:2px solid #A33E22;padding-bottom:12px;margin-bottom:18px}.brand{font-weight:800;font-size:16pt}.slogan{color:#A33E22}.foot{margin-top:28px;border-top:1px solid #ccc;padding-top:10px;font-size:10pt;color:#555}.bar{position:sticky;top:0;background:#FFFBF3;padding:12px;text-align:center}.bar button{min-height:56px;padding:0 28px;font-size:17px;font-weight:800;background:#A33E22;color:#fff;border:0;border-radius:10px}@media print{.bar{display:none}body{padding:0}}</style></head><body><div class="bar"><button type="button" data-kk0423="1" onclick="window.print()">'+T.save+'</button><div>'+scope1543+'</div><div>'+T.hint+'</div></div><div class="head"><div class="brand">'+(lang==="en"?"Calm Heart Guidance":lang==="zh"?"同行心灵":"Đồng Hành Tâm Linh")+' · lll.vn</div><div class="slogan">'+(lang==="en"?"Listen · Reflect · Find calm":lang==="zh"?"倾听 · 解读 · 心安":"Lắng nghe · Luận giải · Lòng an")+'</div><div>'+date+'</div></div>'+c.innerHTML+'<div class="foot">'+T.foot+'</div></body></html>');
    w.document.close();
    try{w.focus();}catch(e){}/*pdfDuLieu1543: dung o ban xem truoc, khach kiem tra roi tu bam luu, khong tu mo hop in*/
  }
  window.dhExportPdf=dhExportPdf;
  /*xuatVideo0537: video doc 720x1280 theo mau thay gui 05:37 22/12 — canh chu lon,
    phu de duoi sang dan tung chu, giong doc neu may luan tra tieng, khong thi video
    chu de dang Facebook/TikTok. Chi chay khi co ket qua luan that dang hien. */
  var DH_VIDEO_T0537={
   vi:{confirm:"Video chỉ đọc đúng phần luận, không có tên quẻ, tóm tắt hay câu dẫn. Cuối video có thẻ lll.vn để người xem vào xem quẻ của mình. Con kiểm tra kỹ, bỏ phần riêng tư trước khi đăng công khai nhé. Thầy làm video dọc để con đăng Zalo, Facebook hoặc TikTok nhé?",none:"Chưa có kết quả luận đang hiện để làm video con nhé. Con xem xong một lượt rồi bấm lại giúp thầy.",making:"Thầy đang làm video dọc cho con, con giữ trang này mở nhé… ",done:"Video xong rồi con nhé. Con chọn Facebook hoặc TikTok trong bảng chia sẻ, hoặc mở tệp vừa tải về rồi đăng lên nhé.",fail:"Máy của con chưa ghi được video lúc này. Con bấm Xuất PDF để lưu lời luận, hoặc thử lại sau ít phút giúp thầy nhé.",brand:"Đồng Hành Tâm Linh",outro:"Mỗi ngày một quẻ miễn phí",voiceFail:"Giọng đọc chưa sẵn nên thầy chưa làm video, để tránh video không có tiếng. Con bấm Xuất video lại sau ít phút giúp thầy nhé.",caption:"Lời luận này dành cho ai đang chờ một dấu hiệu rõ ràng. Vào lll.vn xem quẻ miễn phí của mình hôm nay nhé."},
   en:{confirm:"The video shows and reads only the reading itself: no titles, summaries, framing lines or text around the result. Please check it and remove anything private before posting publicly. Make a vertical video for Facebook or TikTok?",none:"There is no reading on screen to make a video from yet. Finish a reading first, then tap again.",making:"Making your vertical video, please keep this page open… ",done:"Your video is ready. Choose Facebook or TikTok in the share sheet, or open the downloaded file and post it.",fail:"This device could not record the video. Export the PDF instead, or try again in a few minutes.",brand:"Calm Heart Guidance",outro:"A free reading every day",voiceFail:"The voice is not ready, so no silent video was made. Please tap Export video again in a few minutes.",caption:"For anyone waiting for a clear sign. Get your free reading today at lll.vn."},
   zh:{confirm:"视频只显示并朗读解读正文，不含标题、摘要、引言或结果周围的文字。公开前请仔细检查，去掉私人内容。制作竖屏视频发到 Facebook 或 TikTok 吗？",none:"画面上还没有可制作视频的解读。请先完成一次解读，再点按一次。",making:"正在制作竖屏视频，请保持此页面打开… ",done:"视频做好了。在分享菜单中选择 Facebook 或 TikTok，或打开下载的文件发布。",fail:"这台设备暂时无法录制视频。请先导出 PDF，或过几分钟再试。",brand:"同行心灵",outro:"每天免费求一签",voiceFail:"朗读声音还没准备好，因此没有生成无声视频。请过几分钟再点导出视频。",caption:"送给正在等待一个明确信号的人。今天到 lll.vn 免费求一签。"}
  };
  /*videoChiLuan0644: thay 06:44 22/12 — bo HOAN TOAN cau ngoai phan luan.
    Khung hinh va loi doc chi co than bai luan: cam thuong hieu, khau hieu,
    dia chi trang, dong mien tru, phu de trung, ten/hang que, tom tat, tieu
    de muc, cau dan, cau lap lai loi khach hoi, loi chao/cau chuc, cu chi
    dien ta, cau hoi cuoi, khai bao AI, gia/diem va loi keu goi chia se. */
  function dhVideoClean0600(t){
    t=String(t||"").replace(/\/\*[\s\S]*?\*\//g,"")/*markerLo0844*/.replace(/<!--[\s\S]*?-->/g,"").replace(/\*\*/g,"").replace(/^#{1,6}\s+/gm,"")
      .replace(/\s+/g," ").trim();
    /* Bo nhan muc dung truoc than luan, giu nguyen cau luan phia sau. */
    t=t.replace(/^(?:\d+[.)]\s*)?(?:Lời xăm nói gì|Lời luận(?: của thầy)?|Thầy mở lời|Thầy dặn con|Thầy tóm tắt(?: cho con)?|Ý chung(?: của lá xăm)?|Kết luận|Tóm tắt|Dấu hiệu luận đúng|Dấu hiệu luận sai|Việc con nên làm|Điều con cần tránh|Your reading|The reading|老师的解读|解读正文)\s*[.:]\s*/i,"");
    /* Bo menh de lap lai cau khach hoi truoc cho thay chot, giu ket luan. */
    t=t.replace(/^(?:con|bạn)\s+(?:khấn\s+)?(?:hỏi|kể|nói|muốn biết)[^:]{0,220}?(?:thầy\s+(?:xin\s+)?chốt|kết luận)\s*:\s*/i,"");
    t=t.replace(/^Thầy\s+(?:xin\s+)?chốt(?:\s+rằng)?\s*:\s*/i,"")
      .replace(/^Thầy\s+chốt\s+rằng\s+/i,"");
    return t?t.charAt(0).toUpperCase()+t.slice(1):t;
  }
  function dhVideoBad0600(t){
    return !t||t.length<18||/\?\s*$/.test(t)
      ||/Đồng Hành Tâm Linh|Lắng nghe\s*·\s*Luận giải\s*·\s*Lòng an|Calm Heart Guidance|Listen\s*·\s*Reflect\s*·\s*Find calm|同行心灵|倾听\s*·\s*解读\s*·\s*心安|lll\.vn|Mỗi ngày một quẻ miễn phí|A free reading every day|每天.*免费求一签/i.test(t)
      ||/trí tuệ nhân tạo hỗ trợ|artificial intelligence|人工智能.*(协助|撰写)|không thay lời khuyên|Kết quả tham khảo|không hứa chắc|for reflection only|future is not promised|仅供参考|不保证未来/i.test(t)
      ||/Mở đọc|Thu lại|Hỏi thầy thêm|Nạp điểm|Xuất PDF|Xuất video|Chia sẻ|Đăng nhập|đăng ký|theo dõi|bấm nút|bấm lại|chưa trừ điểm|trừ 10 điểm|tặng 30 điểm|mỗi lượt.*điểm|Top up|follow-up.*points|share this|follow us|subscribe|充值|追问.*点|分享|关注/i.test(t)
      ||/Thầy tóm tắt|Lá xăm số|Xăm số \d|hạng (Thượng|Trung|Hạ)|Ý chung của lá xăm|Điển tích|Bài thơ|Thơ rằng|Tích này|Thầy hỏi con|Thầy hỏi\s*:/i.test(t)
      ||/^(Chào con|Thầy chúc|Chúc con|Cầu mong|Nguyện cho|Thầy đang|Con chờ thầy|Con bấm|Con chạm|Con viết|Con đăng nhập|Con trả lời|Nếu con muốn)/i.test(t)
      ||/^Thầy\s+(?:thở|vuốt|mỉm cười|gật|nhìn|chậm rãi|nói chậm|khẽ|đưa tay|ngồi|đứng)(?=\s|[,.])/i.test(t)
      ||/^(?:con|bạn)\s+(?:khấn\s+)?(?:hỏi|kể|nói|muốn biết)(?=\s|[,.])/i.test(t)
      ||/việc con kể không gửi|không gửi đi đâu|luận ngay trên máy này|giữ nguyên ở đây/i.test(t);
  }
  function dhVideoSentences0600(texts){
    var out=[],seen={};
    texts.forEach(function(text){
      String(text||"").split(/\n+/).forEach(function(part){
        part.split(/(?<=[.!?…。！？])\s+/).forEach(function(raw){
          var t=dhVideoClean0600(raw);
          if(dhVideoBad0600(t))return;
          var key=t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"");
          if(!key||seen[key])return;seen[key]=1;out.push(t);
        });
      });
    });
    return out;
  }
  function dhVideoScenes0537(src,T){
    var c=src.cloneNode(true);
    c.querySelectorAll("script,style,nav,header,footer,form,button,input,select,textarea,label,canvas,video,table,summary,h1,h2,h3,h4,h5,h6,.dhShare,[data-dh-share],#samplePanel,.xamCard,.xaFrame,.xaSum,.xaAi,.xaChips,.palmSum,.banBSum,.decisionSum2018,.satSum,.bSummary,.mapSummary,.xqIntro,.xamHint,.luHint,.palmChips,.palmProg,.palmLogin,.palmNote,.ai-note1903,.dh-nap-trong,.msg.user,.msg.old,[id$='FuBox']").forEach(function(e){e.remove();});/*videoChiLuan0644: bo khung mo/ket va moi tieu de khoi than luan*/
    /* bo tron muc cau hoi cuoi: do la cau hoi, khong phai phan luan */
    c.querySelectorAll(".xaSec,details").forEach(function(sec){
      var h=sec.querySelector(".xaSecH,summary");
      if(h&&/Thầy hỏi|老师问|teacher asks/i.test(h.textContent||""))sec.remove();
    });
    var texts=[];
    if(src.id==="log"){
      var msgs=Array.prototype.slice.call(c.querySelectorAll(".msg.teacher"));
      for(var i=msgs.length-1;i>=0;i--){
        var mt=dhVideoClean0600(msgs[i].textContent);
        if(mt.length>=80&&!dhVideoBad0600(mt)){texts=[mt];break;}
      }
    }else{
      var specific=c.querySelectorAll("#xamReadBox .xaSecB p,.palmSec > p,.palmCard > p,.card.luan p,.luan p");/*videoChiLuan0644: chi than muc luan, khong khung mo/ket*/
      if(specific.length){
        specific.forEach(function(e){texts.push(e.textContent);});
      }else{
        c.querySelectorAll("p,li").forEach(function(e){
          if(e.querySelector("p,li"))return; /* chi la, khong boc trung long nhau */
          texts.push(e.textContent);
        });
      }
    }
    var sentences=dhVideoSentences0600(texts);
    /* Mot mach lien tuc tu dau than luan, chi cau tron ven: khong cat cau
       bang dau ba cham, khong chen cau dan de noi cac cau lai voi nhau. */
    /*videoCuon0651: trich doan keo nguoi xem o lai — cau chot mo dau,
      roi dieu kien/dau hieu/viec lam manh nhat trong chinh phan luan,
      giu thu tu goc, tong ngan de video 30-40 giay. Khong chen cau nao
      ngoai phan luan; doan con lai khach vao trang xem tiep. */
    function dhScore0651(t){
      var sc=0;
      if(/nghiêng|chốt|thắng|mở ra|quay về|thông suốt|khởi sắc|đổi chiều|bước ngoặt/i.test(t))sc+=5;
      if(/nếu|chỉ khi|miễn là|điều kiện|trừ khi/i.test(t))sc+=4;
      if(/dấu hiệu|trong vòng|\d+\s*(ngày|tuần|tháng|giờ)|trước ngày|sau ngày/i.test(t))sc+=4;
      if(/con nên|hãy|đừng|tránh|việc.*làm|bước đầu tiên/i.test(t))sc+=3;
      if(/tiền|công việc|tình|gia đạo|sức khỏe|người/i.test(t))sc+=1;
      if(t.length>170)sc-=3;
      return sc;
    }
    var pickedIdx=[],pickedTotal=0;
    if(sentences.length){pickedIdx.push(0);pickedTotal=sentences[0].length;}
    var cand=sentences.map(function(t,i){return{i:i,sc:dhScore0651(t)};})
      .filter(function(x){return x.i>0;})
      .sort(function(a,b){return b.sc-a.sc||a.i-b.i;});
    cand.forEach(function(x){
      if(pickedIdx.length>=5)return;
      if(pickedTotal+sentences[x.i].length+1>320)return;/*videoTrietDe1146*/
      pickedIdx.push(x.i);pickedTotal+=sentences[x.i].length+1;
    });
    for(var j=1;j<sentences.length&&pickedTotal<200;j++){
      if(pickedIdx.indexOf(j)>=0)continue;
      if(pickedTotal+sentences[j].length+1>320)continue;
      pickedIdx.push(j);pickedTotal+=sentences[j].length+1;
    }
    pickedIdx.sort(function(a,b){return a-b;});
    var picked=pickedIdx.map(function(i){return sentences[i];});
    /* Cau dai chia canh theo menh de de vua man; noi cac canh lai van dung
       nguyen cau luan, khong them chu mo/ket. */
    var scenes=[],cur="";
    function pushScene(){if(cur){scenes.push({label:"",text:cur});cur="";}}
    picked.forEach(function(t){
      var chunks=t.match(/[^,;:—]+[,;:—]?/g)||[t];
      chunks.forEach(function(chunk){
        chunk=chunk.trim();if(!chunk)return;
        if(cur&&cur.length+chunk.length+1>82)pushScene();
        cur=cur?cur+" "+chunk:chunk;
      });
    });
    pushScene();
    return scenes;
  }
  function dhWrapLines0537(ctx,text,maxW){
    var words=String(text).split(/\s+/),lines=[],line="";
    words.forEach(function(w){
      var t=line?line+" "+w:w;
      if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;
    });
    if(line)lines.push(line);
    return lines;
  }
  function dhRoundRect0636(ctx,x,y,w,h,r){/*videoGhi0636: Safari cu khong co roundRect, thieu la vo vong ve*/
    if(ctx.roundRect){ctx.beginPath();ctx.roundRect(x,y,w,h,r);return;}
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  }
  function dhDrawVideo0537(ctx,scenes,elapsed,total,T,bgVideo){/*nenVideo0934: nen video thay gui 09:34 22/12/2026*/
    /*videoCuon0651: video doc chuan Zalo/Facebook/TikTok — moc 3 giay dau
      bang cau chot, chu lon chay sang theo giong, vung an toan tren/duoi
      cho nut cua nen tang, the cuoi dan ve lll.vn (chi hinh, khong doc). */
    var W=720,H=1280,END=2.2,sceneTotal=Math.max(1,total-END);
    var hasBg=!!(bgVideo&&bgVideo.readyState>=2&&bgVideo.videoWidth>0&&bgVideo.videoHeight>0);
    if(hasBg){
      var bScale=Math.max(W/bgVideo.videoWidth,H/bgVideo.videoHeight);
      var bW=bgVideo.videoWidth*bScale,bH=bgVideo.videoHeight*bScale;
      try{ctx.drawImage(bgVideo,(W-bW)/2,(H-bH)/2,bW,bH);}catch(e){hasBg=false;}
    }
    if(hasBg){
      var shade=ctx.createLinearGradient(0,0,0,H);
      shade.addColorStop(0,"rgba(12,7,3,.34)");shade.addColorStop(.38,"rgba(12,7,3,.10)");
      shade.addColorStop(.68,"rgba(12,7,3,.42)");shade.addColorStop(1,"rgba(12,7,3,.72)");
      ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
      /* Mo toi nhe o diem lap 10 giay de khong giat hinh khi video quay lai dau. */
      var bt=bgVideo.currentTime||0,bd=bgVideo.duration||10;
      var loopFade=Math.max(0,1-Math.min(bt,Math.max(0,bd-bt))/.45);
      if(loopFade>0){ctx.fillStyle="rgba(12,7,3,"+(loopFade*.55)+")";ctx.fillRect(0,0,W,H);}
    }else{
    var g=ctx.createRadialGradient(360,500,80,360,640,900);
    g.addColorStop(0,"#3a2412");g.addColorStop(.5,"#1d130b");g.addColorStop(1,"#0f0906");
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.save();ctx.translate(360,600);
    ctx.strokeStyle="rgba(232,179,75,.20)";ctx.lineWidth=2;
    ctx.setLineDash([3,16]);ctx.lineDashOffset=-elapsed*14;
    ctx.beginPath();ctx.arc(0,0,272,0,7);ctx.stroke();
    ctx.setLineDash([]);ctx.strokeStyle="rgba(232,179,75,.10)";
    ctx.beginPath();ctx.arc(0,0,228,0,7);ctx.stroke();
    ctx.restore();
    for(var sm=0;sm<3;sm++){
      ctx.strokeStyle="rgba(243,223,174,"+(.10-sm*.025)+")";ctx.lineWidth=7-sm;
      ctx.beginPath();
      var bx=300+sm*60;
      ctx.moveTo(bx,1080);
      ctx.bezierCurveTo(bx-50+Math.sin(elapsed*.7+sm)*22,880,bx+55,760,bx-18+Math.sin(elapsed*.5+sm*2)*26,560);
      ctx.stroke();
    }
    for(var i=0;i<80;i++){
      var x=(i*137)%W,y=H-((i*251+elapsed*(18+(i%5)*7))%(H+40));
      ctx.globalAlpha=.08+((i*7)%10)/60;ctx.fillStyle="#f3dfae";
      ctx.beginPath();ctx.arc(x,y,1.6+(i%3),0,7);ctx.fill();
    }
    ctx.globalAlpha=1;
    }
    var weights=scenes.map(function(s){return s.dur1146?s.dur1146:Math.max(14,s.text.length)/14;});/*videoTrietDe1146: nhip canh theo dung tieng tung canh*/
    var wsum=weights.reduce(function(a,b){return a+b;},0),acc=0,idx=0,local=0,dur=sceneTotal,starts=[];
    for(var j=0;j<scenes.length;j++){
      var d=sceneTotal*weights[j]/wsum;starts.push(acc);
      if(elapsed<acc+d||j===scenes.length-1){idx=j;local=Math.max(0,elapsed-acc);dur=d;starts.push(acc+d);for(var k=j+1;k<scenes.length;k++){starts.push(starts[starts.length-1]+sceneTotal*weights[k]/wsum);}break;}
      acc+=d;
    }
    var segs=scenes.length+1,segW=(W-72-(segs-1)*8)/segs;
    for(var sg=0;sg<segs;sg++){
      ctx.fillStyle="rgba(243,223,174,.22)";
      dhRoundRect0636(ctx,36+sg*(segW+8),44,segW,7,4);ctx.fill();
      var sStart=sg<scenes.length?starts[sg]:sceneTotal;
      var sDur=sg<scenes.length?sceneTotal*weights[sg]/wsum:END;
      var fill=Math.max(0,Math.min(1,(elapsed-sStart)/sDur));
      if(fill>0){ctx.fillStyle="#e8b34b";dhRoundRect0636(ctx,36+sg*(segW+8),44,segW*fill,7,4);ctx.fill();}
    }
    ctx.textAlign="center";
    if(hasBg){ctx.fillStyle="rgba(18,11,6,.58)";dhRoundRect0636(ctx,292,68,136,52,26);ctx.fill();}
    ctx.font="700 30px Inter,Arial,sans-serif";ctx.fillStyle="rgba(243,223,174,.96)";
    ctx.fillText("lll.vn",W/2,104);
    if(elapsed>=sceneTotal){
      var ep=Math.min(1,(elapsed-sceneTotal)/.45);
      ctx.globalAlpha=ep;
      var rise=(1-ep)*30;
      if(hasBg){ctx.fillStyle="rgba(18,11,6,.66)";dhRoundRect0636(ctx,42,720+rise,636,430,30);ctx.fill();ctx.strokeStyle="rgba(232,179,75,.38)";ctx.lineWidth=2;ctx.stroke();}
      ctx.strokeStyle="rgba(232,179,75,.55)";ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(360,815+rise,64,0,7);ctx.stroke();
      ctx.font="800 64px Georgia,serif";ctx.fillStyle="#f3dfae";
      ctx.fillText("lll.vn",360,837+rise);
      ctx.font="800 52px Georgia,serif";ctx.fillStyle="#fff7e8";
      var bl=dhWrapLines0537(ctx,T.brand,590);
      bl.forEach(function(ln,k){ctx.fillText(ln,360,945+rise+k*64);});
      ctx.font="600 38px Inter,Arial,sans-serif";ctx.fillStyle="rgba(255,247,232,.88)";
      var ol=dhWrapLines0537(ctx,T.outro,590);
      ol.forEach(function(ln,k){ctx.fillText(ln,360,945+rise+bl.length*64+18+k*50);});
      ctx.globalAlpha=1;
      return;
    }
    var sc=scenes[idx],prog=Math.min(1,local/dur);
    var fade=Math.min(1,local/.3,(dur-local)/.25);
    var slide=(1-Math.min(1,local/.45))*42;
    ctx.globalAlpha=Math.max(0,fade);
    var fs=sc.text.length<=45?68:(sc.text.length<=78?60:52);
    ctx.font="800 "+fs+"px Georgia,serif";
    var lines=dhWrapLines0537(ctx,sc.text,560);
    /*videoSua3Loi1018: chu canh dai tran hai mep — tu thu nho chu toi khi
      moi dong nam gon trong khung an toan 560px*/
    while(fs>38&&lines.some(function(ln){return ctx.measureText(ln).width>560;})){
      fs-=4;ctx.font="800 "+fs+"px Georgia,serif";
      lines=dhWrapLines0537(ctx,sc.text,560);
    }
    var lh=fs*1.3,y0=(hasBg?905:620)-(lines.length-1)*lh/2+slide;/*videoSua3Loi1018: the chu ha xuong duoi, khong che rau/nguc thay*/
    var allWords=sc.text.split(/\s+/).filter(Boolean);
    var active=Math.min(allWords.length-1,Math.floor(prog*allWords.length));
    var wi=0;
    if(hasBg){
      var panelH=lines.length*lh+64;
      ctx.fillStyle="rgba(18,11,6,.68)";dhRoundRect0636(ctx,34,y0-lh/2-34,W-68,panelH,30);ctx.fill();
      ctx.strokeStyle="rgba(232,179,75,.42)";ctx.lineWidth=2;ctx.stroke();
    }
    ctx.shadowColor="rgba(0,0,0,.55)";ctx.shadowBlur=18;ctx.shadowOffsetY=4;
    lines.forEach(function(ln,k){
      var words=ln.split(/\s+/).filter(Boolean);
      var lineW=ctx.measureText(ln).width;
      var cx=W/2-lineW/2;
      ctx.textAlign="left";
      words.forEach(function(wd){
        ctx.fillStyle=wi===active?"#ffd166":(wi<active?"#fff7e8":"rgba(255,247,232,.80)"/*videoSua3Loi1018: chu chua doc du sang de doc*/);
        ctx.fillText(wd,cx,y0+k*lh);
        cx+=ctx.measureText(wd+" ").width;
        wi++;
      });
    });
    ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.textAlign="center";
    ctx.globalAlpha=1;
  }
  /*videoKhongTreo1046: thay bao 10:46 22/12/2026 iPhone Safari xuat video
    dung 0% khong chay. Goc: cho giong doc thu lai toi ~7 phut ma tien do
    dung nguyen 0%, khong nut huy, khong duong lui, AudioContext dung sau
    hop xac nhan thi bao hong thang. Nay: tien do chay that theo tung chang
    kem so giay da cho, nut Huy, giong cham/hong thi khach chon Thu lai giong
    doc hoac Lam video chu chay khong tieng, may khong ghi duoc thi tai anh
    + tieng rieng; tuyet doi khong treo 0% im lang. Quy tac 163 giu nguyen:
    chi than luan cho ca chu hien lan loi doc. */
  function dhExportVideo(ev){
    var lang=dhLang(),T=DH_VIDEO_T0537[lang]||DH_VIDEO_T0537.vi;
    var L={
      vi:{voice:"Thầy đang chuẩn bị giọng đọc cho con, con giữ trang này mở nhé… ",rec:"Thầy đang ghi video dọc cho con, con giữ trang này mở nhé… ",waited:" (đã chờ ",sec:" giây)",cancel:"Hủy làm video",cancelled:"Con đã hủy làm video. Con bấm Xuất video khi muốn làm lại nhé.",choice:"Giọng đọc đang chậm nên thầy chưa ghi được video có tiếng. Con chọn một cách dưới đây nhé: thử lại giọng đọc, hoặc làm video chữ chạy không tiếng ngay bây giờ.",retryVoice:"Thử lại giọng đọc",silent:"Làm video chữ chạy, không tiếng",poster:"Tải ảnh lời luận về máy",audio:"Tải tiếng đọc về máy",noRec:"Máy của con chưa ghi được video trực tiếp. Thầy để sẵn ảnh lời luận để con tải về đăng kèm nhé.",doneSilent:"Video chữ chạy xong rồi con nhé, video này không có tiếng. Con chọn Facebook hoặc TikTok trong bảng chia sẻ, hoặc mở tệp vừa tải về rồi đăng lên nhé."},
      en:{voice:"Preparing the reading voice, please keep this page open… ",rec:"Recording your vertical video, please keep this page open… ",waited:" (waited ",sec:"s)",cancel:"Cancel video",cancelled:"Video cancelled. Tap Export video whenever you want to try again.",choice:"The reading voice is slow, so the video with sound is not ready yet. Choose below: try the voice again, or make a silent video with moving text now.",retryVoice:"Try the voice again",silent:"Make silent video with moving text",poster:"Download the reading image",audio:"Download the reading audio",noRec:"This device cannot record video directly. Here is the reading image to download and post.",doneSilent:"Your silent video with moving text is ready. Choose Facebook or TikTok in the share sheet, or open the downloaded file and post it."},
      zh:{voice:"正在准备朗读声音，请保持此页面打开… ",rec:"正在录制竖屏视频，请保持此页面打开… ",waited:"（已等待 ",sec:" 秒）",cancel:"取消制作视频",cancelled:"已取消制作视频。想再试时点导出视频即可。",choice:"朗读声音较慢，带声音的视频还没准备好。请选择：再试一次声音，或现在制作无声文字视频。",retryVoice:"再试一次声音",silent:"制作无声文字视频",poster:"下载解读图片",audio:"下载朗读音频",noRec:"这台设备无法直接录制视频。这里有解读图片，可下载后发布。",doneSilent:"无声文字视频做好了。在分享菜单中选择 Facebook 或 TikTok，或打开下载的文件发布。"}
    }[lang]||null;
    if(!L)L={voice:T.making,rec:T.making,waited:" (",sec:"s)",cancel:"Cancel",cancelled:T.fail,choice:T.voiceFail,retryVoice:"Retry",silent:"Silent video",poster:"Download image",audio:"Download audio",noRec:T.fail,doneSilent:T.done};
    var btn=ev&&ev.currentTarget?ev.currentTarget:null;
    var bar=btn&&btn.closest?btn.closest(".dhShare"):null;
    var msg=bar?bar.querySelector("[data-dh-share-msg]"):null;
    var scrolled=false;
    function say(t){if(msg){msg.textContent=t;if(!scrolled){scrolled=true;var r=msg.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight-96)msg.scrollIntoView({behavior:"smooth",block:"center"});}}}
    var src=dhReadingEl2130();
    if(!src){say(T.none);return;}
    if(btn&&btn.disabled)return;
    var scenes=dhVideoScenes0537(src,T);
    if(!scenes.length){say(T.none);return;}
    var script=scenes.map(function(s){return s.text;}).join(" ");/*videoChiLuan0600*/
    var canRec=!!(window.MediaRecorder&&document.createElement("canvas").captureStream);
    /* Mo tieng ngay trong cu bam cua khach, truoc hop xac nhan. */
    var actx0=null,dest0=null,unlockOsc=null;
    try{
      actx0=new (window.AudioContext||window.webkitAudioContext)();
      dest0=actx0.createMediaStreamDestination();
      var ug=actx0.createGain();ug.gain.value=0;
      unlockOsc=actx0.createOscillator();unlockOsc.frequency.value=440;
      unlockOsc.connect(ug);ug.connect(dest0);ug.connect(actx0.destination);
      unlockOsc.start();
      if(actx0.resume)actx0.resume();
    }catch(e){actx0=null;dest0=null;}
    if(!window.confirm(T.confirm)){try{if(unlockOsc)unlockOsc.stop();}catch(e){} if(actx0&&actx0.close)actx0.close();return;}
    if(actx0&&actx0.resume)actx0.resume();
    if(btn)btn.disabled=true;
    var cancelled=false,finishedAll=false,abortCtrl=null,tickTimer=null,recRef=null,frameTimerRef=null,sourceRef=null;
    var scenesTotal=0;scenes.forEach(function(s){scenesTotal+=Math.max(2.2,Math.min(4.8,s.text.length/17));});
    var total=scenesTotal+2.2;
    var cv=document.createElement("canvas");cv.width=720;cv.height=1280;
    cv.style.cssText="display:block;width:min(100%,248px);aspect-ratio:9/16;height:auto;margin:10px auto 0;border-radius:12px;background:#000";
    var bgVideo=document.createElement("video");
    bgVideo.muted=true;bgVideo.defaultMuted=true;bgVideo.loop=true;bgVideo.playsInline=true;
    bgVideo.setAttribute("playsinline","");bgVideo.setAttribute("muted","");bgVideo.preload="auto";
    bgVideo.style.cssText="position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none";
    fetch("/assets/nen-video-luan.b64.txt?v=20261222nenVideo0934").then(function(r){
      if(!r.ok)throw new Error("bg");return r.text();
    }).then(function(b64){
      var bin=atob(b64.replace(/\s+/g,"")),bytes=new Uint8Array(bin.length);
      for(var bi=0;bi<bin.length;bi++)bytes[bi]=bin.charCodeAt(bi);
      bgVideo.src=URL.createObjectURL(new Blob([bytes],{type:"video/mp4"}));
      var bp=bgVideo.play();if(bp&&bp.catch)bp.catch(function(){});
    }).catch(function(){});
    var liveBox=null,choiceBox=null,cancelBtn=null,barEl=null;
    if(msg&&msg.parentNode){
      var oldLive=msg.parentNode.querySelector("[data-dh-video-live]");if(oldLive)oldLive.remove();
      var oldDone=msg.parentNode.querySelector("[data-dh-video-done]");if(oldDone)oldDone.remove();
      liveBox=document.createElement("div");liveBox.setAttribute("data-dh-video-live","");
      liveBox.style.cssText="position:relative;text-align:center;background:#FFFBF3!important;color:#173831!important;border:1px solid #e8dcc4;border-radius:14px;padding:12px;margin-top:10px";if(msg){msg.style.setProperty("color","#173831","important");msg.style.setProperty("background","#FFFBF3","important");msg.style.setProperty("padding","10px 12px","important");msg.style.setProperty("border-radius","10px","important");msg.setAttribute("aria-live","polite");}
      barEl=document.createElement("div");
      barEl.style.cssText="height:10px;border-radius:6px;background:rgba(127,127,127,.35);margin:10px 0 0;overflow:hidden";
      var fill=document.createElement("div");fill.setAttribute("data-dh-video-fill","");
      fill.style.cssText="height:100%;width:0%;background:#A33E22;border-radius:6px;transition:width .3s";
      barEl.appendChild(fill);
      cancelBtn=document.createElement("button");cancelBtn.type="button";cancelBtn.textContent=L.cancel;
      cancelBtn.style.cssText="display:block;width:100%;min-height:56px;margin-top:10px;padding:8px 12px;box-sizing:border-box;border:2px solid #A33E22;border-radius:12px;background:#FFFBF3!important;color:#A33E22!important;font-size:17px;font-weight:800;cursor:pointer";
      cancelBtn.onclick=function(){cancelAll();};
      barEl.setAttribute("role","progressbar");barEl.setAttribute("aria-valuemin","0");barEl.setAttribute("aria-valuemax","100");liveBox.appendChild(bgVideo);liveBox.appendChild(barEl);liveBox.appendChild(cancelBtn);liveBox.appendChild(cv);
      msg.parentNode.insertBefore(liveBox,msg.nextSibling);
    }
    var ctx=cv.getContext("2d");
    dhDrawVideo0537(ctx,scenes,0,total,T,bgVideo);
    bgVideo.addEventListener("loadeddata",function(){if(!finishedAll)dhDrawVideo0537(ctx,scenes,0,total,T,bgVideo);});
    function setPct(p){if(barEl){var f=barEl.querySelector("[data-dh-video-fill]");if(f)f.style.width=Math.max(0,Math.min(100,p))+"%";}}
    function cleanup(){
      if(tickTimer){clearInterval(tickTimer);tickTimer=null;}
      if(frameTimerRef){clearInterval(frameTimerRef);frameTimerRef=null;}
      try{if(sourceRef)sourceRef.stop();}catch(e){}sourceRef=null;
      if(actx0&&actx0.close)try{actx0.close();}catch(e){}actx0=null;dest0=null;
      try{if(unlockOsc)unlockOsc.stop();}catch(e){}
      try{bgVideo.pause();bgVideo.removeAttribute("src");bgVideo.load();}catch(e){}
      if(liveBox&&liveBox.parentNode)liveBox.remove();liveBox=null;
      if(choiceBox&&choiceBox.parentNode)choiceBox.remove();choiceBox=null;
      if(btn)btn.disabled=false;
    }
    function cancelAll(){
      if(finishedAll)return;cancelled=true;finishedAll=true;
      if(abortCtrl)try{abortCtrl.abort();}catch(e){}
      if(recRef&&recRef.state&&recRef.state!=="inactive")try{recRef.stop();}catch(e){}
      cleanup();say(L.cancelled);
    }
    function unwrapVoice0718(buf){
      try{
        var u=new Uint8Array(buf);
        function tag(o){return String.fromCharCode(u[o],u[o+1],u[o+2],u[o+3]);}
        if(u.length>74&&tag(0)==="RIFF"&&tag(44)==="RIFF"){
          var out=new Uint8Array(u.length-30);
          out.set(u.subarray(0,44),0);out.set(u.subarray(74),44);
          var dv=new DataView(out.buffer);
          dv.setUint32(4,out.length-8,true);dv.setUint32(40,out.length-44,true);
          return out.buffer;
        }
      }catch(e){}
      return buf;
    }
    /* Chang giong doc: tien do chay that + so giay da cho, toi da 2 lan goi
       45 giay, hong thi khach chon duong lui, khong dung 0% im lang. */
    var voiceBlob=null,decoded0706=null,voiceT0=0,playRate1146=1;/*videoTrietDe1146*/
    function fetchVoice(attempt,text1146){
      if(!voiceT0)voiceT0=Date.now();var t0=voiceT0;
      if(tickTimer)clearInterval(tickTimer);
      tickTimer=setInterval(function(){
        if(cancelled||finishedAll)return;
        var el=(Date.now()-t0)/1000;
        var p=Math.min(34,Math.round(el/50*34));
        setPct(p);say(L.voice+p+"%"+L.waited+Math.round(el)+L.sec);
      },300);
      abortCtrl=(window.AbortController?new AbortController():null);
      var timer=setTimeout(function(){if(abortCtrl)abortCtrl.abort();},45000);
      return fetch("https://api.lll.vn/agent/speak",{method:"POST",signal:abortCtrl?abortCtrl.signal:undefined,
        headers:{"Content-Type":"application/json"},body:JSON.stringify({text:text1146||script,lang:dhLang()})})
        .then(function(r){if(!r.ok){clearTimeout(timer);throw new Error("speak");}return r.blob();})/*p0p1ChuyenGia1252: han 45 giay giu toi khi tai het tieng*/
        .then(function(b){clearTimeout(timer);return b;})
        .then(function(b){if(!b||b.size<=2000)throw new Error("speak-empty");return b;})
        .catch(function(err){
          clearTimeout(timer);
          if(cancelled)throw err;
          if(attempt<1)return new Promise(function(r){setTimeout(r,5000);}).then(function(){if(cancelled||finishedAll)throw err;return fetchVoice(attempt+1,text1146);});
          throw err;
        });
    }
    function decodeVoice(blob){
      return blob.arrayBuffer().then(function(buf){
        buf=unwrapVoice0718(buf);
        return new Promise(function(resolve,reject){
          var done=false;var to=setTimeout(function(){if(!done){done=true;reject(new Error("decode-timeout"));}},15000);
          function ok(b){if(!done){done=true;clearTimeout(to);resolve(b);}}
          function bad(e){if(!done){done=true;clearTimeout(to);reject(e||new Error("decode"));}}
          try{
            var p=actx0.decodeAudioData(buf.slice(0),ok,bad);
            if(p&&p.then)p.then(ok,bad);
          }catch(e){bad(e);}
        });
      });
    }
    function showChoice(){
      if(cancelled||finishedAll)return;
      if(btn)btn.disabled=true;
      if(tickTimer){clearInterval(tickTimer);tickTimer=null;}
      setPct(0);say(L.choice);
      if(!msg||!msg.parentNode){cleanup();return;}
      if(choiceBox&&choiceBox.parentNode)choiceBox.remove();
      choiceBox=document.createElement("div");choiceBox.setAttribute("data-dh-video-choice","");choiceBox.style.cssText="background:#FFFBF3!important;color:#173831!important;border:1px solid #e8dcc4;border-radius:14px;padding:12px;margin-top:10px";
      function mkBtn(text,bg,fn){
        var b=document.createElement("button");b.type="button";b.textContent=text;
        b.style.cssText="display:block;width:100%;min-height:60px;margin-top:10px;padding:10px 14px;box-sizing:border-box;border:0;border-radius:12px;background:"+bg+"!important;color:#fff!important;font-size:18px;font-weight:800;cursor:pointer";
        b.onclick=fn;choiceBox.appendChild(b);return b;
      }
      mkBtn(L.retryVoice,"#A33E22",function(){
        if(choiceBox&&choiceBox.parentNode)choiceBox.remove();choiceBox=null;
        if(!actx0){try{actx0=new (window.AudioContext||window.webkitAudioContext)();dest0=actx0.createMediaStreamDestination();}catch(e){actx0=null;dest0=null;}}
        if(actx0&&actx0.resume)actx0.resume();/* cu bam cua khach mo lai tieng */
        startVoice();
      });
      if(canRec)mkBtn(L.silent,"#173831",function(){
        if(choiceBox&&choiceBox.parentNode)choiceBox.remove();choiceBox=null;
        startRec(false,0);
      });
      mkBtn(L.poster,"#5A4A3A",function(){downloadPoster();});
      if(voiceBlob)mkBtn(L.audio,"#5A4A3A",function(){downloadBlob(voiceBlob,"lll-vn-tieng-luan.mp3");});
      mkBtn(L.cancel,"#8c2f22",function(){cancelAll();});
      msg.parentNode.insertBefore(choiceBox,liveBox?liveBox.nextSibling:msg.nextSibling);
      choiceBox.scrollIntoView({behavior:"smooth",block:"center"});
    }
    function downloadBlob(blob,name){
      var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.target="_blank";a.rel="noopener noreferrer";
      document.body.appendChild(a);a.click();a.remove();
    }
    function downloadPoster(){
      dhDrawVideo0537(ctx,scenes,Math.min(1,total),total,T,bgVideo);
      if(cv.toBlob)cv.toBlob(function(b){if(b)downloadBlob(b,"lll-vn-anh-luan.png");},"image/png");
      else downloadBlob(new Blob([],{type:"image/png"}),"lll-vn-anh-luan.png");
    }
    function startVoice(){
      if(cancelled||finishedAll)return;
      voiceT0=0;
      if(!actx0||!dest0){showChoice();return;}
      /*videoTrietDe1146: giong dai mot lan hay hong het duong (kiem live
        11:48 doan 281 ky tu tra 503, cau ngan tra tieng tot). Nay lay giong
        tung canh ngan, ghep thanh mot ranh tieng lien tuc kem khoang nghi,
        nhip chu theo dung tieng tung canh — het nhanh, het lech, het cam. */
      var buffers=[];
      function nextScene(i){
        if(cancelled||finishedAll)return Promise.resolve(null);
        if(i>=scenes.length)return Promise.resolve(buffers);
        setPct(Math.round(5+30*i/scenes.length));
        return fetchVoice(0,scenes[i].text).then(function(blob){
          if(cancelled||finishedAll)return null;
          if(i===0)voiceBlob=blob;
          return decodeVoice(blob);
        }).then(function(decoded){
          if(!decoded||cancelled||finishedAll)return null;
          buffers.push(decoded);
          return nextScene(i+1);
        });
      }
      nextScene(0).then(function(bufs){
        if(!bufs||cancelled||finishedAll)return;
        if(tickTimer){clearInterval(tickTimer);tickTimer=null;}
        var gap=.28,rate=actx0.sampleRate,totalSamples=0;
        bufs.forEach(function(b,i){
          scenes[i].dur1146=Math.max(2.6,b.duration+gap);
          totalSamples+=Math.round(scenes[i].dur1146*rate);
        });
        var joined=actx0.createBuffer(1,totalSamples,rate),out=joined.getChannelData(0),off=0;
        bufs.forEach(function(b,i){
          var d=b.getChannelData(0),n=Math.min(d.length,Math.round(scenes[i].dur1146*rate));
          out.set(d.subarray(0,n),off);off+=Math.round(scenes[i].dur1146*rate);
        });
        decoded0706=joined;playRate1146=1;
        total=bufs.reduce(function(a,b,i){return a+scenes[i].dur1146;},0)+2.2;
        setPct(35);say(L.voice+"35%");
        var resumed=actx0.resume?actx0.resume():Promise.resolve();
        return Promise.race([resumed,new Promise(function(r){setTimeout(r,2000);})]).then(function(){
          if(cancelled||finishedAll)return;
          if(!canRec){finishedAll=true;cleanup();say(L.noRec);showDownloadsOnly();return;}
          if(actx0.state==="running"){startRec(true,0);return;}
          say(lang==="en"?"Voice ready. Tap the button below to record the video with sound.":lang==="zh"?"声音已准备好。点下方按钮录制带声音的视频。":"Giọng đã sẵn rồi con nhé. Con bấm nút dưới đây để thầy ghi video có tiếng.");
          if(liveBox){
            var recBtn=document.createElement("button");recBtn.type="button";
            recBtn.textContent=lang==="en"?"Record video with sound":lang==="zh"?"录制带声音的视频":"Ghi video có tiếng";
            recBtn.style.cssText="display:block;width:100%;min-height:60px;margin-top:10px;padding:10px 14px;box-sizing:border-box;border:0;border-radius:12px;background:#A33E22!important;color:#fff!important;font-size:18px;font-weight:800;cursor:pointer";
            recBtn.onclick=function(){
              recBtn.disabled=true;
              var rp=actx0.resume?actx0.resume():Promise.resolve();
              Promise.race([rp,new Promise(function(r){setTimeout(r,2000);})]).then(function(){
                if(cancelled||finishedAll)return;
                if(actx0.state!=="running"){recBtn.disabled=false;say(L.choice);return;}
                recBtn.remove();startRec(true,0);
              });
            };
            liveBox.insertBefore(recBtn,cv);
            recBtn.scrollIntoView({behavior:"smooth",block:"center"});
          }else showChoice();
        });
      }).catch(function(){
        if(cancelled||finishedAll)return;
        showChoice();
      });
    }
    function showDownloadsOnly(){
      if(!msg||!msg.parentNode)return;
      var box=document.createElement("div");box.setAttribute("data-dh-video-done","");
      function mkBtn(text,fn){
        var b=document.createElement("button");b.type="button";b.textContent=text;
        b.style.cssText="display:block;width:100%;min-height:60px;margin-top:10px;padding:10px 14px;box-sizing:border-box;border:0;border-radius:12px;background:#173831!important;color:#fff!important;font-size:18px;font-weight:800;cursor:pointer";
        b.onclick=fn;box.appendChild(b);
      }
      mkBtn(L.poster,function(){downloadPoster();});
      if(voiceBlob)mkBtn(L.audio,function(){downloadBlob(voiceBlob,"lll-vn-tieng-luan.mp3");});
      msg.parentNode.insertBefore(box,msg.nextSibling);
      box.scrollIntoView({behavior:"smooth",block:"center"});
    }
    function startRec(withAudio,candIdx){
      if(cancelled||finishedAll)return;
      if(tickTimer){clearInterval(tickTimer);tickTimer=null;}
      var pool=withAudio
        ?["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm",""]/*videoTrietDe1146: chot ro ranh tieng AAC, mp4 tran tren Safari ra video khong tieng*/
        :["video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm",""];
      var candidates=pool.filter(function(m){if(!m)return true;try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}});
      if(candIdx>=candidates.length){
        if(withAudio){showChoice();return;}
        finishedAll=true;cleanup();say(L.noRec);showDownloadsOnly();return;
      }
      var stream;
      /*videoTrietDe1146: goc chay nhanh — captureStream(30) ma con goi
        requestFrame moi rAF (60-120 lan/giay) + interval goi frame lan nua,
        khung bi day nhanh hon thoi gian that, tep ra ngan va tieng lech/mat.
        Nay: che do thu cong requestFrame dung 30 khung/giay; may khong ho tro
        thi captureStream(30) va tuyet doi khong requestFrame them. */
      try{stream=cv.captureStream(0);}catch(e){stream=null;}
      var vtrack=stream&&stream.getVideoTracks?stream.getVideoTracks()[0]:null;
      var manual1146=!!(vtrack&&vtrack.requestFrame);
      if(!manual1146){
        try{stream=cv.captureStream(30);}catch(e){finishedAll=true;cleanup();say(L.noRec);showDownloadsOnly();return;}
        vtrack=stream.getVideoTracks?stream.getVideoTracks()[0]:null;
      }
      if(withAudio&&dest0){
        dest0.stream.getAudioTracks().forEach(function(tr){if(stream.getAudioTracks().indexOf(tr)<0)stream.addTrack(tr);});
        if(!stream.getAudioTracks().length){showChoice();return;}
      }
      var mime=candidates[candIdx],rec=null;
      try{rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:2500000,audioBitsPerSecond:128000}:undefined);}
      catch(e){try{rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);}catch(e2){rec=null;}}
      if(!rec){startRec(withAudio,candIdx+1);return;}
      recRef=rec;mime=rec.mimeType||mime||"video/mp4";
      var chunks=[],done=false,startedAt=Date.now(),watchdog=null,frameTimer=null;
      function failNext(){
        if(done)return;done=true;
        try{if(rec.state!=="inactive")rec.stop();}catch(e){}
        try{if(sourceRef)sourceRef.stop();}catch(e){}sourceRef=null;
        if(frameTimer)clearInterval(frameTimer);
        if(watchdog)clearTimeout(watchdog);
        if(cancelled||finishedAll)return;
        startRec(withAudio,candIdx+1);
      }
      rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
      rec.onerror=function(){if(cancelled||finishedAll)return;if(!chunks.length&&Date.now()-startedAt<3000)failNext();else finishVideo();};
      var verified1146=false;
      function finishVideo(){
        if(done||cancelled||finishedAll)return;
        var blob=new Blob(chunks,{type:mime});
        if(!blob.size){failNext();return;}
        /*videoTrietDe1146: kiem tep vua ghi co tieng that + du dai truoc khi
          bao xong. Cam/ngan thi thu dinh dang ke tiep, het duong thi hien
          lua chon tai tieng rieng — tuyet doi khong trao video cam nhu da xong. */
        if(withAudio&&!verified1146){
          verified1146=true;
          var verifyDone=false;
          var verifyTo=setTimeout(function(){if(!verifyDone){verifyDone=true;present1146();}},8000);
          function present1146(){if(verifyDone&&arguments[0]!=="go")return;verifyDone=true;clearTimeout(verifyTo);finishVideo();}
          blob.arrayBuffer().then(function(buf){
            return actx0.decodeAudioData(buf.slice(0));
          }).then(function(ab){
            var rms=0,n=0;
            for(var ch=0;ch<ab.numberOfChannels;ch++){
              var d=ab.getChannelData(ch),step=Math.max(1,Math.floor(d.length/20000));
              for(var i=0;i<d.length;i+=step){rms+=d[i]*d[i];n++;}
            }
            rms=n?Math.sqrt(rms/n):0;
            if(rms<0.002||ab.duration<total*0.55){
              if(verifyDone)return;verifyDone=true;clearTimeout(verifyTo);
              if(candIdx+1<candidates.length){done=false;failNext();}
              else showChoice();
              return;
            }
            present1146("go");
          }).catch(function(){
            /* May khong giai ma lai duoc tep: chi trao khi tep du lon so voi
               do dai (hinh+tieng), tep nho bat thuong thi thu dinh dang khac. */
            if(blob.size<total*45000&&candIdx+1<candidates.length){
              if(verifyDone)return;verifyDone=true;clearTimeout(verifyTo);done=false;failNext();return;
            }
            present1146("go");
          });
          return;
        }
        done=true;finishedAll=true;
        if(frameTimer)clearInterval(frameTimer);
        if(watchdog)clearTimeout(watchdog);
        cleanup();
        setPct(100);
        var name="lll-vn-video-luan."+(mime.indexOf("mp4")>=0?"mp4":"webm");
        var file=null;try{file=new File([blob],name,{type:mime});}catch(e){}
        say(withAudio?T.done:L.doneSilent);
        if(!msg||!msg.parentNode)return;
        var old=msg.parentNode.querySelector("[data-dh-video-done]");if(old)old.remove();
        var box=document.createElement("div");box.setAttribute("data-dh-video-done","");
        box.style.cssText="margin-top:10px;text-align:center";
        var prev=document.createElement("video");
        prev.src=URL.createObjectURL(blob);prev.controls=true;prev.playsInline=true;
        prev.setAttribute("playsinline","");prev.preload="metadata";
        prev.style.cssText="display:block;width:min(100%,248px);aspect-ratio:9/16;height:auto;margin:0 auto;border-radius:12px;background:#000";
        box.appendChild(prev);
        var go=document.createElement("button");go.type="button";
        go.textContent=lang==="en"?"Share / save the video":lang==="zh"?"分享 / 保存视频":"Chia sẻ / lưu video này";
        go.style.cssText="display:block;width:100%;min-height:60px;margin-top:10px;border:0;border-radius:12px;background:#173831;color:#fff;font-size:18px;font-weight:800;cursor:pointer";
        go.onclick=function(){
          if(file&&navigator.canShare&&navigator.canShare({files:[file]})&&navigator.share){
            navigator.share({files:[file],title:T.brand,text:T.caption||T.outro}).then(function(){},function(err){
              if(err&&err.name==="AbortError")return;
              downloadBlob(blob,name);
            });
          }else downloadBlob(blob,name);
        };
        box.appendChild(go);
        var dl=document.createElement("a");dl.href=prev.src;dl.download=name;
        dl.textContent=lang==="en"?"Download the video file":lang==="zh"?"下载视频文件":"Tải tệp video về máy";
        dl.style.cssText="display:block;text-align:center;margin-top:8px;min-height:48px;line-height:48px;background:#FFFBF3!important;color:#A33E22!important;border-radius:10px;font-size:17px;font-weight:700";
        box.appendChild(dl);
        msg.parentNode.insertBefore(box,msg.nextSibling);
        box.scrollIntoView({behavior:"smooth",block:"center"});
      }
      rec.onstop=function(){if(!cancelled)finishVideo();};
      try{bgVideo.currentTime=0;var bp2=bgVideo.play();if(bp2&&bp2.catch)bp2.catch(function(){});}catch(e){}
      dhDrawVideo0537(ctx,scenes,0,total,T,bgVideo);
      if(manual1146)try{vtrack.requestFrame();}catch(e){}
      var source=null;
      if(withAudio){
        try{
          source=actx0.createBufferSource();source.buffer=decoded0706;source.playbackRate.value=playRate1146;/*videoTrietDe1146*/
          source.connect(dest0);
          var pull=actx0.createGain();pull.gain.value=0;
          source.connect(pull);pull.connect(actx0.destination);
        }catch(e){source=null;}
        sourceRef=source;
      }
      try{if(unlockOsc)unlockOsc.stop();}catch(e){}unlockOsc=null;
      try{rec.start(1000);}catch(e){failNext();return;}
      if(source){try{source.start(actx0.currentTime+0.15);}catch(e){}}
      var t0=performance.now(),lastPct=-1,stopped=false,lastDraw1146=0;
      function stopRec1146(){
        if(stopped)return;stopped=true;
        try{if(rec.requestData)rec.requestData();}catch(e){}
        setTimeout(function(){
          try{if(rec.state!=="inactive")rec.stop();else finishVideo();}catch(e){finishVideo();}
          watchdog=setTimeout(function(){finishVideo();},4000);
        },350);
      }
      function frame(now){
        if(done||cancelled||finishedAll)return;
        var el=(performance.now()-t0)/1000;
        if(el>=total){dhDrawVideo0537(ctx,scenes,total,total,T,bgVideo);if(manual1146)try{vtrack.requestFrame();}catch(e){}stopRec1146();return;}
        if(now-lastDraw1146>=33){/*videoTrietDe1146: dung 30 khung/giay*/
          lastDraw1146=now;
          dhDrawVideo0537(ctx,scenes,el,total,T,bgVideo);
          if(manual1146)try{vtrack.requestFrame();}catch(e){}
          var pct=35+Math.min(65,Math.round(el/total*65));
          if(pct!==lastPct){lastPct=pct;setPct(pct);say(L.rec+pct+"%");}
        }
      }
      /* interval chi canh gio dung han khi tab nen, khong ve/day khung */
      frameTimer=setInterval(function(){if(!done&&!cancelled&&!finishedAll&&(performance.now()-t0)/1000>=total)stopRec1146();},250);frameTimerRef=frameTimer;
      (function raf(now){if(!done&&!cancelled&&!finishedAll){frame(now||performance.now());requestAnimationFrame(raf);}})();
      frame(performance.now());
    }
    if(!canRec){
      /* May khong ghi video truc tiep: van lay tieng + anh de tai ve */
      say(L.voice+"0%");
      fetchVoice(0).then(function(blob){
        if(cancelled||finishedAll)return;
        voiceBlob=blob;finishedAll=true;cleanup();say(L.noRec);showDownloadsOnly();
      }).catch(function(){
        if(cancelled||finishedAll)return;
        finishedAll=true;cleanup();say(L.noRec);showDownloadsOnly();
      });
      return;
    }
    startVoice();
  }
  window.dhExportVideo=dhExportVideo;


  /*ngheLuan1406: nut Nghe luan + tai audio, chi than luan, chia doan theo muc/cung,
     giong server Thai Son nam mien Nam, loi thi bao that, CAM giong may du phong*/
  function dhAudioSegs1406(src){
    var c=src.cloneNode(true);
    if(src.id==="log"){var _pick1932=dhTurnPdf2209(c).pick;if(!_pick1932)return[];c.querySelectorAll(".msg").forEach(function(m){if(m!==_pick1932)m.remove();});}/*audioKhan1932: Hoi thay chi luan hien tai, khong cho/luan cu/chao*/
    c.querySelectorAll("script,style,nav,header,footer,form,button,input,select,textarea,label,canvas,video,table,.dhShare,[data-dh-share],#samplePanel,.msg.user,.msg.old,[id$='FuBox'],a[href*='diem']").forEach(function(e){e.remove();});
    var blocks=[];
    var _label1939=/^(?:▶\s*)?(?:Mở đọc|Thu lại|Hỏi thầy thêm|Nạp điểm|Xuất PDF|Xuất video|Nghe luận|Chia sẻ|Đăng nhập|Listen to the reading|Download audio|Export PDF|Log in|听解读|下载音频|导出 ?PDF|登录|登入|再问老师|充值)(?:\s|:|：|$)|^(?:▶\s*)?(?:Share|分享|展开|收起)\s*$/;/*audioZh1939: nhan nut 3 tieng khong doc, thay loc do dai*/
    c.querySelectorAll("h2,h3,h4,p,li,summary").forEach(function(e){
      if(e.closest("details")&&e.tagName!=="SUMMARY"&&!e.closest("details").open){/* van doc noi dung details dong: luan day du */}
      var t=(e.textContent||"").replace(/\s+/g," ").trim();
      t=t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/<!--[\s\S]*?-->/g,"").trim();
      if(!/[0-9A-Za-zÀ-ỹ\u3400-\u9fff]/.test(t))return;/*audioZh1939: loi ngan van doc, bo loc <12 nuot ca cau zh/en ngan*/
      if(_label1939.test(t))return;
      blocks.push(t);});/*tuViTon1424: khong khử trùng đoạn luận cố ý lặp*/
    if(!blocks.length){var t0=(c.textContent||"").replace(/\s+/g," ").trim();
      if(/[0-9A-Za-zÀ-ỹ\u3400-\u9fff]/.test(t0)&&!_label1939.test(t0))blocks=[t0];}/*audioZh1939: tong ngan <50 van doc, nhan nut van khong doc*/
    var segs=[],cur="";
    /*audioZh1939: quet tung ky tu, cat sau dau cau; dau Trung 。！？… khong can space
      (regex cu doi (?=\s|$) nen zh lien dau chi con cau cuoi, 911->11); dau .!? chi cat khi
      sau la space/cuoi/chu Han, so 004.02 khong cat; cau >700 cat tiep sau ；：、，;:,
      (dau Trung khong can space); ghep doan khong chen space giua chu Han/dau Trung.
      Phan chia theo thu tu, khong mat ky tu nao, cau cuoi khong dau cham giu nguyen.*/
    function _cut1939(s,clause){
      var out=[],start=0,i=0,n=s.length;
      while(i<n){var ch=s[i],isZh="。！？…".indexOf(ch)>=0,isAscii=".!?".indexOf(ch)>=0,
        isClauseZh="；：、，".indexOf(ch)>=0,isClauseAscii=";:,".indexOf(ch)>=0;
        var hit=clause?(isZh||isAscii||isClauseZh||isClauseAscii):(isZh||isAscii);
        if(!hit){i++;continue;}
        if((ch==="."||ch===",")&&i>0&&i+1<n&&/\d/.test(s[i-1])&&/\d/.test(s[i+1])){i++;continue;}
        var j=i+1;
        while(j<n&&"。！？…；：、，.!?;:,".indexOf(s[j])>=0)j++;
        while(j<n&&"\"'”’」』）)]".indexOf(s[j])>=0)j++;
        var next=j<n?s[j]:"";
        if(isZh||isClauseZh||next===""||/\s/.test(next)||/[\u3400-\u9fff]/.test(next)){
          var piece=s.slice(start,j).trim();if(piece)out.push(piece);
          start=j;while(start<n&&/\s/.test(s[start]))start++;i=start;
        }else i=j;}
      var tail=s.slice(start).trim();if(tail)out.push(tail);
      return out.length?out:[s];}
    function _join1939(a,b){if(!a)return b;
      return (/[。！？；：、，…]$/.test(a)||(/[\u3400-\u9fff]$/.test(a)&&/^[\u3400-\u9fff]/.test(b)))?a+b:a+" "+b;}
    blocks.forEach(function(b){
      var parts=b.length>700?_cut1939(b,false):[b];
      var flat=[];parts.forEach(function(p){
        if(p.length>700)flat=flat.concat(_cut1939(p,true));else flat.push(p);});
      flat.forEach(function(part){
        part=part.trim();if(!part)return;
        while(part.length>700){var cut=part.lastIndexOf(" ",700);if(cut<200)cut=700;
          if(cur){segs.push(cur);cur="";}
          segs.push(part.slice(0,cut).trim());part=part.slice(cut).trim();}
        if(_join1939(cur,part).length>700){if(cur)segs.push(cur);cur=part;}
        else cur=_join1939(cur,part);});});
    if(cur)segs.push(cur);
    return segs;}
  function dhWavMerge1406(blobs){
    return Promise.all(blobs.map(function(b){return b.arrayBuffer();})).then(function(bufs){
      var pcm=[],rate=48000,total=0;
      bufs.forEach(function(buf){
        var u=new Uint8Array(buf);
        if(u.length>74&&String.fromCharCode(u[0],u[1],u[2],u[3])==="RIFF"&&String.fromCharCode(u[44],u[45],u[46],u[47])==="RIFF")
          buf=buf.slice(0,44).constructor===ArrayBuffer?buf:buf;
        var dv=new DataView(buf);
        var off=12,dataOff=-1,dataLen=0;
        while(off+8<=buf.byteLength){var id=String.fromCharCode(dv.getUint8(off),dv.getUint8(off+1),dv.getUint8(off+2),dv.getUint8(off+3));
          var sz=dv.getUint32(off+4,true);
          if(id==="fmt ")rate=dv.getUint32(off+12,true);
          if(id==="data"){dataOff=off+8;dataLen=Math.min(sz,buf.byteLength-dataOff);break;}
          off+=8+sz+(sz%2);}
        if(dataOff<0)throw new Error("wav");
        var chunk=new Uint8Array(buf,dataOff,dataLen-(dataLen%2));
        pcm.push(chunk);total+=chunk.length;});
      var out=new ArrayBuffer(44+total),dv2=new DataView(out),u2=new Uint8Array(out);
      function ws(o,str){for(var i=0;i<str.length;i++)dv2.setUint8(o+i,str.charCodeAt(i));}
      ws(0,"RIFF");dv2.setUint32(4,36+total,true);ws(8,"WAVEfmt ");dv2.setUint32(16,16,true);
      dv2.setUint16(20,1,true);dv2.setUint16(22,1,true);dv2.setUint32(24,rate,true);
      dv2.setUint32(28,rate*2,true);dv2.setUint16(32,2,true);dv2.setUint16(34,16,true);
      ws(36,"data");dv2.setUint32(40,total,true);
      var pos=44;pcm.forEach(function(ch){u2.set(ch,pos);pos+=ch.length;});
      return new Blob([out],{type:"audio/wav"});});}
  var dhAudioState1406=null;var dhAudioDlGen1927=0;/*audioKhan1927*/

  function dhAudioPlayer1424(state,segs,T){/*tuViTon1424 mau Dan Tri 16:13: thanh audio dinh*/
    var old=document.querySelector("[data-dh-player1424]");if(old)old.remove();
    var bar=document.createElement("div");bar.setAttribute("data-dh-player1424","");
    bar.style.cssText="position:fixed;left:8px;right:8px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:999;background:#173831;color:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;align-items:center;gap:10px;flex-wrap:wrap";/*audioKhan1927*/
    var pp=document.createElement("button");pp.type="button";pp.setAttribute("data-dh-player-pp","");
    pp.setAttribute("aria-label",T.pause);pp.textContent="❚❚";
    pp.style.cssText="flex:0 0 auto;width:52px;height:52px;border-radius:50%;border:0;background:#fff;color:#173831;font-size:18px;font-weight:900;cursor:pointer";
    var slider=document.createElement("input");slider.type="range";slider.min="0";slider.max="1000";slider.value="0";
    slider.setAttribute("data-dh-player-seek","");slider.setAttribute("aria-label","seek");
    slider.style.cssText="flex:1 1 auto;min-width:90px;height:44px;accent-color:#f3d98b";
    var remain=document.createElement("span");remain.setAttribute("data-dh-player-remain","");
    remain.textContent="-0:00";remain.style.cssText="flex:0 0 auto;font-size:15px;font-weight:800;min-width:52px;text-align:right";
    var voice=document.createElement("select");voice.setAttribute("data-dh-player-voice","");
    voice.setAttribute("aria-label","voice");
    voice.style.cssText="flex:1 1 100%;order:5;height:48px;border-radius:8px;border:0;font-size:15px;font-weight:700;padding:0 10px";/*audioKhan1927: chon Nam mien Nam hang rieng, khong cat chu*/
    var lang=dhLang();
    var vname=lang==="en"?"Southern male (free)":lang==="zh"?"南方男声（免费）":"Nam miền Nam";
    voice.innerHTML='<option value="thai-son" selected>'+vname+'</option>';
    var x=document.createElement("button");x.type="button";x.setAttribute("data-dh-player-close","");
    x.setAttribute("aria-label","close");x.textContent="✕";
    x.style.cssText="flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:0;background:transparent;color:#fff;font-size:20px;font-weight:900;cursor:pointer";
    bar.appendChild(pp);bar.appendChild(slider);bar.appendChild(remain);bar.appendChild(voice);bar.appendChild(x);
    document.body.appendChild(bar);
    state.player1424={bar:bar,pp:pp,slider:slider,remain:remain};
    pp.onclick=function(){if(state.btn)state.btn.click();};
    x.onclick=function(){dhAudioCancel1424();};
    slider.addEventListener("change",function(){
      var frac=+slider.value/1000;
      var total=state.dur1424.reduce(function(a,b){return a+b},0)||1;
      var target=frac*total,acc=0,idx=0,off=0;
      for(var i=0;i<state.dur1424.length;i++){
        if(target<acc+state.dur1424[i]||i===state.dur1424.length-1){idx=i;off=target-acc;break;}
        acc+=state.dur1424[i];}
      state.seekOff1424=off;state.paused1406=false;state.gen1927=(state.gen1927||0)+1;state.frac1927=0;/*audioKhan1927*/
      if(state.src2222){try{state.src2222.onended=null;state.src2222.stop();}catch(e){}state.src2222=null;}/*audioIos2222*/
      if(state.ctx2222&&state.ctx2222.state==="suspended")state.ctx2222.resume();
      if(state.audio){try{state.audio.pause();}catch(e){}state.audio=null;}
      if(state.btn){state.btn.textContent=T.pause;state.btn.setAttribute("data-playing1406","1");}
      state.playSeg(idx);});
    return state.player1424;}
  function dhAudioTick1424(state,i,frac){/*tuViTon1424: slider + -mm:ss con lai*/
    var pl=state.player1424;if(!pl)return;
    var total=state.dur1424.reduce(function(a,b){return a+b},0)||1;
    var done=0;for(var k=0;k<i;k++)done+=state.dur1424[k]||0;
    done+=(state.dur1424[i]||0)*(frac||0);
    if(document.activeElement!==pl.slider)pl.slider.value=String(Math.round(done/total*1000));
    var left=Math.max(0,Math.round(total-done));
    pl.remain.textContent="-"+Math.floor(left/60)+":"+("0"+(left%60)).slice(-2);
    pl.pp.textContent=state.paused1406?"▶":"❚❚";}
  function dhNgheLuan1406(ev){
    var btn=ev&&ev.currentTarget?ev.currentTarget:null;
    var bar=btn&&btn.closest?btn.closest(".dhShare")||btn.closest("[data-dh-audio-top1424]"):null;
    var T=DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi;
    var msg=bar?bar.querySelector("[data-dh-share-msg]"):null;
    function say(t){if(msg)msg.textContent=t;}
    if(dhAudioState1406&&dhAudioState1406.btn===btn&&!dhAudioState1406.done1406){
      var st=dhAudioState1406;/*ngheLuan1406 pause ca luc dang tai doan*/
      if(st.paused1406){st.paused1406=false;btn.textContent=T.pause;dhAudioTick1424(st,st.idx||0,st.frac1927||0);
        if(st.ctx2222&&st.ctx2222.state==="suspended")st.ctx2222.resume();/*audioIos2222*/
        if(st.waiting1406){st.waiting1406=false;st.playSeg(st.idx);}
        else if(st.audio&&st.audio.paused&&!st.audio.ended)st.audio.play(); }
      else{st.paused1406=true;btn.textContent=T.resume;dhAudioTick1424(st,st.idx||0,st.frac1927||0);
        if(st.ctx2222&&st.ctx2222.state==="running")st.ctx2222.suspend();/*audioIos2222*/
        if(st.audio&&!st.audio.paused)st.audio.pause();}
      return;}
    if(dhAudioState1406)dhAudioCancel1424();/*tuViTon1424: bam nut khac huy phien cu, khong chong tieng*/
    var src=dhReadingEl2130();
    if(!src){say(T.none);return;}
    var segs=dhAudioSegs1406(src);
    if(!segs.length){say(T.none);return;}
    var box=bar?bar.querySelector("[data-dh-audio-box1406]"):null;
    if(box)box.innerHTML="";
    var barEl=document.createElement("div");
    barEl.style.cssText="height:12px;border-radius:6px;background:#e8dcc4;overflow:hidden;margin:4px 0 8px";
    var fill=document.createElement("div");
    fill.style.cssText="height:100%;width:0%;background:#A33E22;transition:width .3s";
    barEl.appendChild(fill);if(box)box.appendChild(barEl);
    var state={btn:btn,audio:null,blobs:[],idx:0,cancelled:false,dur1424:segs.map(function(x){return Math.max(2,x.length/14)}),seekOff1424:0,gen1927:0,frac1927:0,ctrls1927:[]};/*audioKhan1927*/
    dhAudioPlayer1424(state,segs,T);
    /*audioIos2118: iOS chi cho phat neu mo khoa trong cu cham dau; tao 1 audio dung chung, phat im lang ngay luc bam, doan sau tai xong dung lai phan tu nay (new Audio sau fetch bi Safari chan, thanh chay khong tieng)*/
    try{var AC=window.AudioContext||window.webkitAudioContext;state.ctx2222=new AC();/*audioIos2222 mo khoa WebAudio ngay trong cu cham*/
      var _b=state.ctx2222.createBuffer(1,1,22050),_src=state.ctx2222.createBufferSource();
      _src.buffer=_b;_src.connect(state.ctx2222.destination);_src.start(0);
      if(state.ctx2222.state==="suspended")state.ctx2222.resume();
      var _au=new Audio();_au.playsInline=true;_au.preload="auto";_au.controls=true;_au.style.cssText="flex:1 1 100%;order:6;width:100%;height:48px;display:none";
      _au.setAttribute("data-dh-native2222","");state.audioEl2118=_au;
      if(state.player1424)state.player1424.bar.appendChild(_au);}catch(e){state.ctx2222=null;state.audioEl2118=null;}
    dhAudioState1406=state;
    btn.setAttribute("data-playing1406","1");btn.textContent=T.pause;
    function progress(i,frac){state.frac1927=frac||0;fill.style.width=Math.round(((i+(frac||0))/segs.length)*100)+"%";dhAudioTick1424(state,i,frac);}
    function fetchSeg(i,silent1927){
      if(state.blobs[i])return Promise.resolve(state.blobs[i]);
      if(!silent1927)say(T.making+(i+1)+T.of+segs.length);/*audioKhan1927: prefetch im lang*/
      var ctrl=window.AbortController?new AbortController():null;
      if(ctrl)state.ctrls1927.push(ctrl);/*audioKhan1927: huy phien abort fetch*/
      var timer=setTimeout(function(){if(ctrl)ctrl.abort();},60000);
      return fetch("https://api.lll.vn/agent/speak",{method:"POST",signal:ctrl?ctrl.signal:undefined,
        headers:{"Content-Type":"application/json"},body:JSON.stringify({text:segs[i],lang:dhLang(),voice:"thai-son"})})/*audioKhan1927: Nam mien Nam*/
        .then(function(r){clearTimeout(timer);if(!r.ok)throw new Error("speak");return r.blob();})
        .then(function(b){if(!b||b.size<=2000)throw new Error("speak-empty");state.blobs[i]=b;return b;});}
    function playSeg(i){
      if(state.cancelled)return;
      if(i>=segs.length){state.done1406=true;btn.removeAttribute("data-playing1406");btn.textContent=T.btn;say(T.done);progress(segs.length,0);showDown();if(state.player1424)state.player1424.bar.remove();if(dhAudioState1406===state)dhAudioState1406=null;return;}/*audioKhan1932*/
      state.idx=i;progress(i,0);var gen1927=++state.gen1927;/*audioKhan1927*/
      fetchSeg(i).then(function(blob){
        if(state.cancelled||gen1927!==state.gen1927)return;
        if(state.paused1406){state.waiting1406=true;state.idx=i;return;}/*ngheLuan1406*/
        if(i+1<segs.length)fetchSeg(i+1,true).catch(function(){});
        say(T.making+(i+1)+T.of+segs.length);/*audioIos2222 WebAudio phat truc tiep, khong qua phan tu media bi Safari chan*/
        function nativeFallback(){
          var url=URL.createObjectURL(blob);var audio=state.audioEl2118||new Audio();state.audio=audio;
          audio.muted=false;audio.volume=1;audio.playsInline=true;audio.controls=true;audio.style.display="block";audio.src=url;
          if(state.player1424&&audio.parentNode!==state.player1424.bar)state.player1424.bar.appendChild(audio);
          audio.onloadedmetadata=function(){if(audio.duration&&isFinite(audio.duration))state.dur1424[i]=audio.duration;};
          audio.ontimeupdate=function(){if(audio.duration)progress(i,audio.currentTime/audio.duration);};
          audio.onended=function(){URL.revokeObjectURL(url);if(!state.cancelled&&gen1927===state.gen1927)playSeg(i+1);};
          state.paused1406=true;btn.textContent=T.resume;say(T.resume);}
        if(!state.ctx2222){nativeFallback();return;}
        blob.arrayBuffer().then(function(buf){return state.ctx2222.decodeAudioData(buf);}).then(function(ab){
          if(state.cancelled||gen1927!==state.gen1927)return;
          state.dur1424[i]=ab.duration;
          var off=Math.min(state.seekOff1424||0,Math.max(0,ab.duration-0.2));state.seekOff1424=0;
          var node=state.ctx2222.createBufferSource();node.buffer=ab;
          var gain=state.ctx2222.createGain();gain.gain.value=1;
          node.connect(gain);gain.connect(state.ctx2222.destination);
          state.src2222=node;state.start2222=state.ctx2222.currentTime;state.off2222=off;
          node.onended=function(){if(state.src2222===node)state.src2222=null;
            if(state.timer2222){clearInterval(state.timer2222);state.timer2222=null;}
            if(!state.cancelled&&gen1927===state.gen1927&&!state.paused1406)playSeg(i+1);};
          if(state.ctx2222.state==="suspended")state.ctx2222.resume();
          node.start(0,off);
          if(state.timer2222)clearInterval(state.timer2222);
          state.timer2222=setInterval(function(){
            if(state.cancelled||gen1927!==state.gen1927){clearInterval(state.timer2222);return;}
            var cur=off+(state.ctx2222.currentTime-state.start2222);
            progress(i,Math.min(1,cur/ab.duration));},250);
        }).catch(function(){if(!state.cancelled&&gen1927===state.gen1927)nativeFallback();});
      }).catch(function(){if(!state.cancelled&&gen1927===state.gen1927)fail();});}
    function fail(){if(dhAudioState1406!==state)return;/*audioKhan1932: loi cu muon khong dung phien moi*/state.cancelled=true;state.gen1927++;state.ctrls1927.forEach(function(c){try{c.abort();}catch(e){}});if(state.player1424&&state.player1424.bar)state.player1424.bar.remove();btn.removeAttribute("data-playing1406");btn.textContent=T.btn;say(T.fail);if(dhAudioState1406===state)dhAudioState1406=null;}/*audioKhan1927: loi thi go thanh, X khong chet*/
    function showDown(){
      if(!box||box.querySelector("[data-dh-audio-down1406]"))return;
      var d=document.createElement("button");d.type="button";d.setAttribute("data-dh-audio-down1406","");
      d.textContent=T.down;d.style.cssText=BTN+";background:#fff;color:#A33E22!important;border:2px solid #A33E22;width:100%;min-height:56px;font-size:17px;margin-bottom:10px";
      d.onclick=function(){
        dhWavMerge1406(state.blobs.filter(Boolean)).then(function(blob){
          var a=document.createElement("a");a.href=URL.createObjectURL(blob);
          a.download="lll-vn-nghe-luan.wav";document.body.appendChild(a);a.click();
          setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
        }).catch(function(){say(T.fail);});};
      box.appendChild(d);}
    state.playSeg=playSeg;playSeg(0);}
  function dhAudioCancel1424(){/*audioKhan1927: doi luan huy phien cu ngay, abort fetch, X luon dong duoc*/
    dhAudioDlGen1927++;
    var st=dhAudioState1406;dhAudioState1406=null;
    if(st){st.cancelled=true;st.gen1927=(st.gen1927||0)+1;
      (st.ctrls1927||[]).forEach(function(c){try{c.abort();}catch(e){}});
      if(st.timer2222){clearInterval(st.timer2222);st.timer2222=null;}/*audioIos2222*/
      if(st.src2222){try{st.src2222.onended=null;st.src2222.stop();}catch(e){}st.src2222=null;}
      if(st.ctx2222){try{st.ctx2222.close();}catch(e){}st.ctx2222=null;}
      if(st.audio){try{st.audio.pause();}catch(e){}st.audio=null;}
      if(st.btn){st.btn.removeAttribute("data-playing1406");
        st.btn.textContent=(DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi).btn;}
      if(st.player1424&&st.player1424.bar)st.player1424.bar.remove();}
    var _bar=document.querySelector("[data-dh-player1424]");if(_bar)_bar.remove();}
  var dhAudioHash1424="";
  function dhAudioHash1927(t){var x=5381;for(var i=0;i<t.length;i++)x=((x<<5)+x+t.charCodeAt(i))>>>0;return t.length+":"+x;}
  function dhAudioTop1424(){/*tuViTon1424 CHAN-KHACH: nut Nghe luan co dinh ngay dau ket qua*/
    var src=dhReadingEl2130();
    var old=document.querySelector("[data-dh-audio-top1424]");
    if(!src){dhAudioCancel1424();if(old)old.remove();dhAudioHash1424="";return;}/*audioKhan1927*/
    var _hsrc1932=src;if(src.id==="log"){var _pk1932=dhTurnPdf2209(src).pick;if(_pk1932)_hsrc1932=_pk1932;}/*audioKhan1932: hash tren pick*/
    var h=(_hsrc1932.textContent||"").replace(/\s+/g," ").trim();
    var hash=dhAudioHash1927(h);/*audioKhan1927: hash toan van, doi giua luan cung huy*/
    if(hash!==dhAudioHash1424){if(dhAudioHash1424)dhAudioCancel1424();dhAudioHash1424=hash;}
    if(old&&old.nextSibling===src)return;
    if(old)old.remove();
    var T=DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi;
    var wrap=document.createElement("div");
    wrap.setAttribute("data-dh-audio-top1424","");
    wrap.style.cssText="position:sticky;top:8px;z-index:30;margin:10px 0";
    var b=document.createElement("button");b.type="button";
    b.setAttribute("data-dh-audio1406","");b.textContent=T.btn;
    b.style.cssText=BTN+";background:#5A4A3A;width:100%;min-height:64px;font-size:19px;box-shadow:0 4px 14px rgba(0,0,0,.25)";
    b.onclick=dhNgheLuan1406;
    var box=document.createElement("div");box.setAttribute("data-dh-audio-box1406","");
    var priv=document.createElement("p");priv.setAttribute("data-dh-audio-priv1406","");
    priv.textContent=T.priv;
    priv.style.cssText="margin:6px 0 0;font-size:15px;line-height:1.5;color:#173831!important;background:#FFFBF3;border-radius:8px;padding:6px 8px";
    var msg=document.createElement("p");msg.setAttribute("data-dh-share-msg","");
    msg.setAttribute("aria-live","polite");
    msg.style.cssText="margin:4px 0 0;font-size:16px;font-weight:700;color:#173831!important";
    var dl=document.createElement("button");dl.type="button";
    dl.setAttribute("data-dh-audio-down1424","");dl.textContent=T.down;
    dl.style.cssText=BTN+";background:#fff;color:#5A4A3A!important;border:2px solid #5A4A3A;width:100%;min-height:56px;font-size:17px;margin-top:6px";
    dl.onclick=dhAudioDownload1424;
    wrap.appendChild(b);wrap.appendChild(dl);wrap.appendChild(box);wrap.appendChild(msg);wrap.appendChild(priv);
    src.parentNode.insertBefore(wrap,src);}
  function dhAudioDownload1424(ev){/*tuViTon1424: tai audio khong can nghe het truoc*/
    var btn=ev&&ev.currentTarget?ev.currentTarget:null;
    var bar=btn&&btn.closest?(btn.closest(".dhShare")||btn.closest("[data-dh-audio-top1424]")):null;
    var T=DH_AUDIO1406[dhLang()]||DH_AUDIO1406.vi;
    var msg=bar?bar.querySelector("[data-dh-share-msg]"):null;
    function say(t){if(msg)msg.textContent=t;}
    var src=dhReadingEl2130();if(!src){say(T.none);return;}
    var segs=dhAudioSegs1406(src);if(!segs.length){say(T.none);return;}
    dhAudioCancel1424();var dlGen1927=++dhAudioDlGen1927;/*audioKhan1927*/
    var blobs=[],i=0;
    function step(){
      if(dlGen1927!==dhAudioDlGen1927)return;/*audioKhan1927: luan doi thi dung tai cu*/
      if(i>=segs.length){
        dhWavMerge1406(blobs).then(function(blob){
          var a=document.createElement("a");a.href=URL.createObjectURL(blob);
          a.download="lll-vn-nghe-luan.wav";document.body.appendChild(a);a.click();
          setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
          say(T.done);}).catch(function(){say(T.fail);});
        return;}
      say(T.making+(i+1)+T.of+segs.length);
      fetch("https://api.lll.vn/agent/speak",{method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({text:segs[i],lang:dhLang(),voice:"thai-son"})})
        .then(function(r){if(!r.ok)throw new Error("speak");return r.blob();})
        .then(function(b){if(dlGen1927!==dhAudioDlGen1927)return;if(!b||b.size<=2000)throw new Error("empty");blobs.push(b);i++;step();})
        .catch(function(){if(dlGen1927===dhAudioDlGen1927)say(T.fail);});}
    step();}
  window.dhAudioDownload1424=dhAudioDownload1424;
  window.dhAudioCancel1424=dhAudioCancel1424;window.dhAudioTop1424=dhAudioTop1424;
  window.dhNgheLuan1406=dhNgheLuan1406;window.dhAudioSegs1406=dhAudioSegs1406;window.dhWavMerge1406=dhWavMerge1406;/*ngheLuan1406*/
  window.dhShareBind = function (root) {
    root = root || document;
    var bars = root.querySelectorAll ? root.querySelectorAll(".dhShare") : [];
    Array.prototype.forEach.call(bars, function (bar) {
      ensureBar(bar); /*shareFB1735*/
      if (bar.getAttribute("data-bound")) return;
      /*share1218: khoi cu thieu Facebook thi chen ngay dau luoi*/
      if(!bar.querySelector('a[href*="facebook.com/sharer"]')){
        var grid=bar.querySelector('div[style*="grid"]');
        if(grid){var a=document.createElement("a");a.href="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(shareUrl(bar));a.target="_blank";a.rel="noopener noreferrer";a.textContent=dhT().fb;a.style.cssText=BTN+";background:#1877f2";grid.insertBefore(a,grid.firstChild);}
      }
      bar.setAttribute("data-bound", "1");
      /*kiemKhach1844: href Facebook cap nhat tuoi ngay luc bam, khong mang ma moi cu sau dang xuat/doi tai khoan*/
      var _fbA = bar.querySelector('a[href*="facebook.com/sharer"]');
      if (_fbA && !_fbA.getAttribute("data-fb-fresh")) { _fbA.setAttribute("data-fb-fresh", "1");
        _fbA.addEventListener("click", function () { var _u = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(shareUrl(bar)); if (_fbA.href !== _u) _fbA.href = _u; }); }
      var msg = bar.querySelector("[data-dh-share-msg]");
      var pdfBtn = bar.querySelector("[data-dh-pdf]"); if(pdfBtn)pdfBtn.onclick=function(ev){dhExportPdf(ev,false);};/*xuatPdf1214 pdfDuLieu1543*/
      var pdfAllBtn = bar.querySelector("[data-dh-pdf-all]"); if(pdfAllBtn)pdfAllBtn.onclick=function(ev){dhExportPdf(ev,true);};/*pdfDuLieu1543*/
      var vidBtn = bar.querySelector("[data-dh-video]"); if(vidBtn)vidBtn.onclick=dhExportVideo;/*xuatVideo0537*/
      var copyBtn = bar.querySelector("[data-dh-copy]");
      if (copyBtn) copyBtn.onclick = function () {
        var _url1915 = shareUrl(bar); /*kinhDichTarot1915*/
        copyText(_url1915, function (ok) {
          if (!ok) { copyFailMsg(msg, _url1915); return; }/*kiemKhach1420*/
          if (msg) { msg.textContent = dhT().copy + (_url1915.indexOf("moi=") > -1 ? (DH_COPIED_INVITE1915[dhLang()]||DH_COPIED_INVITE1915.vi) : (dhInviteCode1915() ? (DH_COPIED_NOINVITE1915[dhLang()]||DH_COPIED_NOINVITE1915.vi) : dhT().invite)); /*kiemKhach1843*/ (function(){var r=msg.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight-96)msg.scrollIntoView({behavior:"smooth",block:"center"});})()/*kiemKhach0509: loi bao da trong man thi khong nhay trang*/; } /*kiemKhach2253b: loi bao cuon vao mat khach, khong nam duoi menu day*/
        });
      };
      var zl = bar.querySelector("[data-dh-zalo]");
      if (zl) zl.onclick = function () {
        var url = shareUrl(bar); /*kinhDichTarot1915*/
        var text = {vi:"Đồng Hành Tâm Linh — mỗi ngày một quẻ xăm miễn phí",en:"Calm Heart Guidance — a free reading every day",zh:"同行心灵 — 每天免费求一签"}[dhLang()];/*tach3TheGioi2212*/
        try { text = decodeURIComponent(bar.getAttribute("data-dh-text") || "") || text; } catch (e) {}
        function fallback() {
          /*kiemKhach2253: button-share.zalo.me hong DNS, khong mo trang chet; sao chep link de con dan vao Zalo*/
          copyText(url, function (ok) {
            if (!ok) { copyFailMsg(msg, url); return; }/*kiemKhach1420*/
            if (msg) { msg.textContent = dhT().zalo; (function(){var r=msg.getBoundingClientRect();if(r.top<0||r.bottom>window.innerHeight-96)msg.scrollIntoView({behavior:"smooth",block:"center"});})()/*kiemKhach0509: loi bao da trong man thi khong nhay trang*/; }
          });
        }
        if (navigator.share) {
          if (msg) msg.textContent = dhT().pick;
          navigator.share({ title: "Đồng Hành Tâm Linh", text: text, url: url }).then(function () {
            if (msg) msg.textContent = "";
          }, function (err) {
            if (err && err.name === "AbortError") { if (msg) msg.textContent = ""; return; }
            fallback();
          });
        } else fallback();
      };
      var tt = bar.querySelector("[data-dh-tiktok]");
      if (tt) tt.onclick = function () {
        window.open("https://www.tiktok.com/upload", "_blank", "noopener");/*kiemKhach1420: mo trong cu bam, cho sao chep xong moi mo bi chan popup*/
        var _ttUrl1915 = shareUrl(bar); /*kinhDichTarot1915*/
        copyText(_ttUrl1915, function (ok) {
          if (!ok) { copyFailMsg(msg, _ttUrl1915); return; }
          if (msg) msg.textContent = dhT().tiktok; /*kiemKhach1843*/
        });
      };
    });
  };
  function auto() {
    dhStampPdf1601(!dhPdfInit1601);dhPdfInit1601=true;/*pdfXinXamDuPhong1601*/
    var slots = document.querySelectorAll("[data-dh-share]");
    Array.prototype.forEach.call(slots, function (el) {
      /* tuongPhan2227: bo tieu de trung khi trang da co h2 cung chu */
      var sib = el.previousElementSibling;
      if (sib && /^H[12]$/.test(sib.tagName) && sib.textContent.trim() === "Chia sẻ cho bạn bè cùng xem") sib.remove();
      if (!el.innerHTML) el.innerHTML = window.dhShareBar(el.getAttribute("data-dh-share") || "", false);/*pdfKetQua1625: khoi tinh khong nut PDF, co ket qua ensureBar moi gan*/
    });
    window.dhShareBind(document);
    try{dhAudioTop1424();}catch(e){}/*tuViTon1424*/
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto);
  else auto();
  /*shareFB1735: khoi chia se chen sau (ket qua xin xam/bai viet) cung du 4 nut*/
  try{new MutationObserver(function(){auto();}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","data-done"]});/*khachThuLuan0618: luan an (hidden/data-done doi) thi go nut PDF/video, khong de nut treo*/}catch(e){}
  /*kiemKhach1844: doi/dang xuat o tab khac thi lam moi href Facebook ngay, khong doi tai lai trang*/
  try{window.addEventListener("storage",function(e){if(e.key==="dhtl_session"||e.key==="dhtl_invite_code"||e.key==="dhtl_account")auto();});}catch(e){}
  var dhShareTicks=0;var dhShareTimer=setInterval(function(){auto();if(++dhShareTicks>20)clearInterval(dhShareTimer);},500);
})();
