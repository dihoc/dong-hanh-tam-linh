> **GIAI ĐOẠN 1 (thầy chốt 16/12/2026 08:23):** khách chỉ trao đổi qua tin nhắn (Nhắn tin xem nhanh là luồng chính). Trò chuyện trực tiếp bằng giọng nói với ông lão là giai đoạn 2, tạm ẩn khỏi mặt khách (mục #ong-lao hidden, menu/chân trang/bài viết không còn lời mời gõ cửa/micro); máy giọng/ông lão giữ nguyên trong code để mở giai đoạn 2. Nền lá số, agent bên dưới, chọn cách xem/khu vực, gói sắp mở, buổi sáng, nhật ký, bài viết, chia sẻ giữ nguyên.

# Cấu trúc chuẩn website Đồng Hành Tâm Linh

Định hình 15/12/2026, làm gọn cùng ngày theo lệnh thầy 20:06: **khách không cần
biết tên phương pháp**. Mọi thuật ngữ (Liên Hoa Độn, Mai Hoa, Lục Hào, Kinh Dịch,
tên quẻ, lục thân, bảng quái kiện...) chỉ nằm trong máy tính bên trong, tuyệt đối
không hiện ở mặt khách trên trang chủ và trong kết quả hỏi việc. Khách chỉ thấy
việc của họ, bằng lời thường ngày. Bài viết giữ nội dung theo từ khoá vì đó là
bài khách tự tìm đọc.

Trang live: https://lll.vn/

## 1. Sơ đồ trang

```
/                      Trang chủ gọn nhẹ
/baiviet/              Danh sách bài viết (tìm kiếm + lọc theo chủ đề)
/baiviet/<slug>.html   Từng bài viết (+20 bài/ngày)
sitemap.xml, robots.txt
```

Trang chủ chỉ còn, theo đúng thứ tự:

| Neo | Mục | Nội dung |
|---|---|---|
| (đầu trang) | Giới thiệu ngắn | Một câu nhẹ nhàng + nút Hỏi việc của tôi |
| `#hoi` | **Hỏi việc (trung tâm)** | Tên, ngày sinh (không bắt buộc), việc muốn xem, 3 lựa chọn đơn giản |
| `#cach` | Chỉ 3 bước | Cách dùng đơn giản |
| `#nhat-ky` | Nhật ký | Tâm trạng mỗi ngày + những việc đã hỏi, ghi kết quả sau 7 ngày |
| `#bai-viet` | Bài viết mới nhất | 6 bài + nút sang /baiviet/ |
| `#hoi-dap` | Hỏi đáp | Câu hỏi thường gặp |
| (chân trang) | Chân trang chuẩn | Liên kết mục chính + tôn trọng niềm tin + miễn trừ + 115 |

Đã ẩn khỏi mặt khách: thư viện quẻ, ba thầy AI, giá, trang học, hội đồng,
mọi tên phương pháp/tên quẻ/thuật ngữ. Máy tính bên trong giữ nguyên.

## 2. Form hỏi việc kiểu khách thật

- Tên của bạn (Ví dụ: Nam)
- Ngày sinh của bạn, không bắt buộc (Ví dụ: 01/01/1990)
- Việc bạn muốn xem (Ví dụ: Số điện thoại 0900 000 000 có tốt với tôi không?)
- Lựa chọn: **Chỉ cần câu hỏi của tôi** (mặc định, tự lấy ngày giờ hiện tại) /
  Tôi tự nghĩ hai số / Dùng số điện thoại hoặc biển số của tôi.
- Nhãn nào cũng có ví dụ, lời thường ngày.

## 3. Kết quả bằng lời thường

Xưng tên khách nếu có ("Chào Nam"). Chỉ các mục: Việc của bạn lúc này /
Điều đang ẩn bên trong / Xu hướng sắp tới / Diễn biến theo thời gian /
Bạn nên làm gì / Thời điểm nên chú ý. Không tên quẻ, không tên phương pháp,
không thuật ngữ. Bấm xem kết quả xong trang tự cuộn tới kết quả.
Sau kết quả hỏi "Kết quả này có đúng với bạn không?" và ghi kết quả thực tế
sau 7 ngày ở mục Nhật ký.

## 4. Khung chung mọi trang

- Đầu trang: tên "Đồng Hành Tâm Linh" + menu gọn: Trang chủ, Hỏi việc,
  Nhật ký, Bài viết, Hỏi đáp, nút Hỏi ngay. Nền đặc, không trong mờ.
  Menu hiện đầy đủ trên điện thoại, không ẩn, không tràn ngang.
- Chân trang chuẩn mọi trang.
- Neo menu/mục lục: `scroll-margin-top` đủ cao (190px, điện thoại 210px)
  để tiêu đề không bị đầu trang dính che.
- Nút lọc chủ đề ở /baiviet/ xoá ô tìm kiếm trước khi lọc.
- Màu: nền kem `#faf6ec`, xanh đậm `#101a3a`, vàng `#f3d98b`; chữ ≥17px,
  nút bấm lớn.

## 5. Chuẩn bài viết

Dài ≥1.200 từ, mục lục đầu bài, backlink nội bộ, bài liên quan, hộp hỏi việc,
khung menu gọn như trên. Nội dung bài giữ nguyên theo từ khoá.

## 6. Kiểm tra trước khi báo xong

Kiểm trên trang thật như khách (điện thoại): menu hiện đủ, bấm từng mục,
hỏi việc đủ 3 cách, kết quả không thuật ngữ và tự cuộn tới, tìm/lọc bài,
mục lục không bị che, không tràn ngang. Grep trang chủ: không chữ khách thấy
chứa tên phương pháp/tên quẻ/thuật ngữ.

## Logo + menu xổ (chuẩn 15/12/2026 20:11)
Logo hoa sen cách điệu SVG vàng #f3d98b trên xanh đậm #101a3a (`logo.svg`, cũng là favicon). Đầu trang một hàng: logo + tên bên trái, nút Menu 3 gạch bên phải; bấm xổ danh mục (Trang chủ, Hỏi việc, Nhật ký, Bài viết, Hỏi đáp, Hỏi ngay), bấm lại/bấm ra ngoài/chọn mục thì đóng. Không để hàng danh mục dài. Chân trang có logo nhỏ. scroll-margin-top 84px khớp đầu trang gọn.

## Chuẩn giọng văn (thầy chốt 15/12/2026 20:15)
Khẩu hiệu duy nhất toàn website: "Đồng hành nhẹ nhàng, giúp bạn vững lòng trước mỗi quyết định." Không dùng khẩu hiệu cũ ("Không mê tín dị đoan...", "Không hù doạ · Không phán chắc...") ở bất cứ chỗ khách nhìn thấy.
Giọng văn: nhẹ nhàng, ấm áp, như người bạn đồng hành hiền hoà; xưng "bạn", tự xưng "mình"; câu ngắn, dễ nghe; tránh mệnh lệnh khô (nhập/chọn/bấm lặp lại), tránh chữ cứng và kỹ thuật, không thuật ngữ phương pháp, không phán xét, không hù doạ. Ví dụ: "Điều bạn đang băn khoăn" thay cho "Việc bạn muốn xem"; nút "Nghe lời gợi ý cho mình" thay cho "Xem kết quả".

## Hỏi tiếp liên tục, mạch lạc (thầy lệnh 15/12/2026 20:27)
Sau mỗi kết quả có ô "Bạn muốn hỏi tiếp điều gì liên quan?" kèm câu gợi ý bấm nhanh và nút "Bắt đầu một điều mới". Khách hỏi tiếp không nhập lại tên/ngày sinh/số; hệ thống giữ ngữ cảnh cả mạch (tên, ngày sinh, các câu đã hỏi + ý chính), luận câu mới theo khoảnh khắc hỏi tiếp, mở đầu nối với câu trước, chỉ ra nhất quán/nét mới, không mâu thuẫn, không lặp nguyên văn. Hiển thị dòng trò chuyện liên tục (câu hỏi → lời gợi ý → hỏi tiếp), tự cuộn tới câu mới nhất. Nhật ký lưu cả mạch (turns) trong một bản ghi, ghi kết quả thực tế sau 7 ngày cho cả mạch; dữ liệu cũ không mất.

## Gợi ý mỗi ngày dành riêng cho từng người (thầy lệnh 15/12/2026 20:56)
Mục `#buoi-sang` "Buổi sáng của bạn" đầu trang chủ: khách nhập tên, ngày sinh, giờ sinh (không bắt buộc), nơi ở (không bắt buộc), lưu trên máy khách, lần sau tự hiện gợi ý hôm nay, sửa/xoá được. Máy bên trong tính tứ trụ từ ngày giờ sinh để ra điểm may mắn % (thang dịu 55–96, ghi rõ gợi ý tham khảo), điều cẩn trọng, màu đồ, giờ đẹp xuất hành, một việc nhỏ, câu chúc an lành; cùng người cùng ngày nhất quán. Thời tiết Open-Meteo miễn phí theo tên thành phố, không lấy được thì ẩn êm. Nút hỏi thêm về hôm nay nối mạch trò chuyện; đánh dấu việc nhỏ đã làm ghi vào nhật ký. Mặt khách không hiện tứ trụ/Bát tự/can chi/ngũ hành hay thuật ngữ nào.

## Ông lão đồng hành (bản mẫu, thầy lệnh 15/12/2026 21:08)
Mục `#ong-lao` đầu trang chủ: cảnh cổng vườn thiền, khói nhang, ông lão râu trắng áo trắng tĩnh toạ hoạt hình SVG/CSS (chớp mắt, thở, gật đầu, miệng mấp máy khi nói, vuốt râu khi nghĩ, chắp tay chào, vòng sáng khi thiền; biểu cảm cười từ bi/lắng nghe/nghiêm nhắc nhẹ/buồn cảm thông). Chỉ vị thầy cử động, khách không có trong cảnh/video. Nghi thức bỏ qua được: chuẩn bị tâm → gõ cửa → chọn lắc xúc xắc/lắc xăm/chọn số/chỉ cần câu hỏi → thiền kết nối → trả lời; khách quay lại vào thẳng. Trò chuyện trực tiếp: thầy hỏi tên, ngày sinh, điều băn khoăn; khách nói bằng micro (Web Speech tiếng Việt nếu trình duyệt hỗ trợ) hoặc gõ chữ; thầy đọc trả lời bằng giọng điện thoại, nút dừng/đọc lại; hỏi tiếp nối mạch, nối máy luận + hồ sơ buổi sáng. Nhãn nhân vật đồng hành AI, ẩn thuật ngữ, khách xưng con/thầy xưng ông. Sau kết quả: tạo video chia sẻ dọc ghi hình trên máy khách (dự phòng thẻ ảnh), mặc định không lộ tên/ngày sinh/số; đăng TikTok/YouTube gửi link tặng 3 lượt (bản mẫu ghi nhận trên máy khách).

## Hai dạng xem trên trang chủ (thầy lệnh 15/12/2026 21:13)
Đầu trang chủ có hai lựa chọn lớn: **Trò chuyện cùng thầy** (nghi thức + giọng nói với ông lão; BẮT BUỘC cung cấp thông tin cơ bản trước — tên, ngày sinh; giờ sinh/nơi ở không bắt buộc — lưu trên máy khách, lần sau không hỏi lại, sửa/xoá ở mục Buổi sáng) và **Nhắn tin xem nhanh** (gõ điều băn khoăn nhận lời gợi ý ngay, không bắt buộc thông tin). Hai dạng dùng chung hồ sơ/mạch/nhật ký: nhắn tin có điền tên+ngày sinh thì lưu chung hồ sơ, sang trò chuyện không nhập lại; kết quả nối mạch. Menu: Trang chủ, Trò chuyện cùng thầy, Nhắn tin xem nhanh, Buổi sáng của bạn, Nhật ký, Bài viết, Hỏi đáp, Hỏi ngay.

## Hài hoà toàn website (thầy lệnh 15/12/2026 21:55)
Thứ tự trang chủ: Trò chuyện cùng thầy → Nhắn tin xem nhanh → Buổi sáng của bạn → Ba bước → Nhật ký → Bài viết → Hỏi đáp. Mọi trang (gồm bài viết) cùng khung: logo, nút Chữ to hơn, menu xổ đủ hai dạng xem + buổi sáng, chân trang đủ mục, theme-color #101a3a. Bo góc/bóng/khoảng cách thống nhất, nút vàng đậm #8a6d1f cho tương phản, tôn trọng giảm chuyển động. Hội đồng mỗi lượt rà/sửa toàn diện, không dừng ở một hai mục nhỏ.

## Ngôn ngữ (thầy lệnh 15/12/2026 21:57)
10 ngôn ngữ thêm theo số liệu xem bói (Pew): English, ไทย, 한국어, 日本語, Español (live giao diện chính đợt đầu qua `i18n.js`, nút chọn cạnh Menu, nhớ lựa chọn, giọng đọc theo tiếng nếu trình duyệt có); हिन्दी, Filipino, Français, Português, 繁體中文 (trang chờ bản địa `/hi/ /fil/ /fr/ /pt/ /zh-tw/` có danh sách chờ). Thư mục `/en/ /th/ /ko/ /ja/ /es/` dẫn về `../?lang=<mã>`. Sitemap + hreflang đủ 11 tiếng gồm tiếng Việt. Không Hoa giản thể đại lục, không Ả Rập bói toán. Thân lời luận dài + bài viết vẫn tiếng Việt ở đợt đầu, dịch tiếp sau, không dịch máy ẩu. Bảng chọn: `NGON-NGU.md`.

## Chia sẻ nhận lượt, mã mời (thầy lệnh 15/12/2026 22:15)
Mục `#chia-se` sau Buổi sáng: chia sẻ Facebook nhận 1 lượt, đăng video TikTok/YouTube nhận 3 lượt, bạn bè dùng mã mời xem thử lần đầu xong người mời thêm 1 lượt. Hiện chưa thu tiền: lượt ghi nhận trước trên máy khách (`dhtl_share_credits`, chuyển từ `dhtl_video_credits` cũ), dùng khi mở bản trả phí; trần 9 lượt/tháng, hạn 90 ngày, mỗi bài một lần, chống trùng link, không ép khen. Mã mời riêng `DONGHANH-XXXXXX` lưu máy khách; liên kết `?moi=<mã>&chu-de=<chủ đề>#hoi` dẫn bạn bè vào đúng chủ đề, banner mời nhẹ nhàng, xem thử miễn phí không đăng ký; bạn xem xong ghi `dhtl_pending_invite.done`, đối chiếu +1 cho người mời khi có tài khoản/máy chủ. Sau kết quả nhắn tin và buổi sáng có nút tạo video dọc 8 giây (3 giây đầu câu chạm băn khoăn, ý chính, lời chúc, mã mời, nhãn AI) / thẻ ảnh, chữ sửa được, mặc định không tên/ngày sinh/số điện thoại. Menu/chân trang/hỏi đáp có mục chia sẻ; giao diện mục mới dịch 5 tiếng live đợt đầu. Chưa máy chủ xác thực link/tài khoản.

## Logic mạch khách (thầy phê 16/12/2026 05:49)
Trang chủ kể một câu chuyện duy nhất: giới thiệu đây là gì + chọn Cách 1/Cách 2 → Website hoạt động thế nào (3 bước) → Cách 1 Trò chuyện cùng thầy → Cách 2 Nhắn tin xem nhanh → Buổi sáng → Nhật ký → Bài viết → Chia sẻ nhận lượt (chỉ sau khi xem xong) → Hỏi đáp. Menu/chân trang mọi trang theo đúng thứ tự này, thêm mục Cách hoạt động. Tên mục khớp menu: Nhật ký của bạn, Bài viết cho lòng nhẹ hơn, Hỏi đáp thường gặp. Không dùng chữ "Dạng 1/Dạng 2".

## Logic xuyên suốt: nền tảng gốc -> giai đoạn -> việc nhỏ (16/12/2026 07:29)

Thầy chốt: lấy ngày giờ tháng năm sinh dựng tứ trụ, từ đó xem tử vi trọn
đời, lập lá số vận hạn từng giai đoạn làm cấu trúc cơ bản; sau đó dùng
Liên Hoa/Mai Hoa/Lục Hào xem sự việc nhỏ trong tháng tới. Hội đồng bổ sung
và triển khai `base.js` + mục `#nen-tang` "Nền tảng của bạn":

1. Hồ sơ gốc một lần: tên (không bắt buộc), ngày sinh, khoảng giờ sinh,
   nơi sinh, giới tính (không bắt buộc) — lưu `dhtl_base_profile`, đồng bộ
   hồ sơ buổi sáng/trò chuyện/nhắn tin, xoá được, chỉ ở máy khách.
2. Bộ dữ liệu gốc `dhtl_base_dataset`: tứ trụ năm/tháng/ngày/giờ, hành
   ngày sinh, đếm ngũ hành, nạp âm năm; lá số cơ bản trung thực
   (cung mệnh/thân, cục, đại vận 10 năm theo giới tính + can năm âm/dương,
   tuổi âm lịch, lưu niên/lưu nguyệt quan hệ hành). Chưa an sao đầy đủ,
   không phán sao hạn; trụ tháng theo tháng âm lịch, bản sâu tiết khí
   đang kiểm chứng. Thiếu giờ/giới tính thì ghi rõ, không bịa.
3. Định tuyến theo phạm vi: cả đời/giai đoạn -> nền; năm -> nền + nhịp
   năm; tháng/tuần -> nền + nhịp tháng + máy việc nhỏ; ngày/giờ -> nền +
   thời điểm; việc cụ thể -> nền + giai đoạn hiện tại + máy việc nhỏ.
   Agent (`agent.js`) và luồng nhắn tin/trò chuyện (`cast()`) đều chèn
   đoạn đối chiếu nền tảng bằng lời thường trước kết quả việc nhỏ.
4. Mặt khách ẩn thuật ngữ: "bức tranh cả đời", "nhịp từng giai đoạn",
   "việc cụ thể"; chào duy nhất "Chào con thân mến".

## Chuẩn văn bài viết (thầy phê 16/12/2026 09:24)
Bài viết là để người ngoài đọc hiểu ngay. Mở bài trả lời thẳng 3–4 câu ngắn.
Thuật ngữ dịch ngay tại chỗ bằng lời thường hoặc bỏ. Câu ngắn một ý (trên ~35 từ
phải tách). Ví dụ đời thường cụ thể, cấm sáo rỗng và văn khuôn lặp giữa các bài.
Trước khi đăng đọc lại như người chưa biết gì: không hiểu ngay là viết lại.
Chi tiết: skill dong-hanh-council, mục "Chuẩn văn bài viết".

## Nút đăng nhập/đăng ký đầu trang (16/12/2026 10:47)
Mọi trang: nút vàng `#authBtn` "Đăng nhập / Đăng ký" ngay đầu trang, không
cần mở menu (điện thoại một hàng riêng, cao ≥48px); đã đăng nhập đổi thành
"Tài khoản của bạn". Menu xổ + chân trang ghi "Đăng nhập / Đăng ký".

## Trang tài khoản riêng (16/12/2026 11:54)
Quản trị tài khoản chỉ ở `tai-khoan.html` (noindex). Trang chủ chỉ chat +
nút đăng nhập đầu trang dẫn sang đó; không đặt form tài khoản trong
index.html. Mọi link tài khoản toàn site trỏ `tai-khoan.html`, không trỏ
`#tai-khoan`; neo cũ `/#tai-khoan` tự chuyển sang trang riêng.
