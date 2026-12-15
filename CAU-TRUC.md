# Cấu trúc chuẩn website Đồng Hành Tâm Linh

Định hình ngày 15/12/2026 theo lệnh của thầy: sửa tổng quan, chuẩn hóa cấu trúc,
thiết kế lại toàn bộ theo đúng cấu trúc này. Mọi trang/bài mới từ nay phải theo
chuẩn dưới đây; hội đồng kiểm tra trên trang thật như khách trước khi báo xong.

Trang live: https://vienridehcm-art.github.io/dong-hanh-tam-linh/

## 1. Sơ đồ trang

```
/                      Trang chủ
/baiviet/              Trang danh sách bài viết (tìm kiếm + lọc theo chủ đề)
/baiviet/<slug>.html   Từng bài viết (35 bài tại 15/12/2026, +20 bài/ngày)
HOI-DONG.md            Quy chế hội đồng
BIEN-BAN-01.md         Biên bản họp buổi đầu
CAU-TRUC.md            File này
sitemap.xml            Mọi địa chỉ trang/bài cho Google lập chỉ mục
robots.txt             Trỏ về sitemap
```

Mục neo trên trang chủ, theo đúng thứ tự hiển thị:

| Neo | Mục | Nội dung |
|---|---|---|
| (đầu trang) | Giới thiệu | Tiêu đề lớn, 2 nút hành động, huy hiệu tin cậy |
| `#cach` | Cách hoạt động | 3 bước ai cũng làm được |
| `#hoi` | Hỏi việc | Máy gieo quẻ Liên Hoa Độn (3 cách lấy số + giờ hiện tại) |
| `#hoc` | Trang học | Tự học từ phản hồi/kết quả, lưu trên máy khách |
| `#thu-vien` | Thư viện quẻ | 64 quẻ, ô tìm kiếm |
| `#nhat-ky` | Nhật ký | Tâm trạng + vài dòng mỗi ngày, lưu trên máy khách |
| `#thay-ai` | Ba thầy AI | Thầy Chánh / Minh / Hạnh, ghi rõ là AI |
| `#gia` | Giá | 0đ / 99.000đ / 199.000đ, ghi rõ chưa mở bán |
| `#bai-viet` | Bài viết nổi bật | Bài mới nhất + nút sang /baiviet/ |
| `#hoi-dap` | Hỏi đáp | Câu hỏi thường gặp |
| `#hoi-dong` | Hội đồng | Ai trông coi trang, liên kết quy chế/biên bản |

## 2. Khung chung mọi trang (bắt buộc, không ngoại lệ)

- **Đầu trang:** tên "Đồng Hành Tâm Linh" (bấm về trang chủ) + menu đủ 10 mục:
  Trang chủ · Cách hoạt động · Hỏi việc · Trang học · Thư viện quẻ · Nhật ký ·
  Giá · Bài viết · Hỏi đáp · **Hỏi ngay** (nút nổi bật).
  Trên trang chủ, các mục trỏ neo `#...`; trên trang con trỏ `../#...`.
  Menu dính trên cùng khi cuộn; trên điện thoại menu xuống dòng gọn gàng,
  **không ẩn menu, không tràn ngang**.
- **Chân trang:** giới thiệu ngắn ("không mê tín dị đoan, chỉ định hướng quyết
  định và chữa lành"), liên kết các mục chính, tuyên bố tôn trọng mọi niềm tin
  và miễn trừ (không thay thế tư vấn y tế/tâm lý/pháp lý/tài chính).
- Trang nào thiếu đầu trang/menu/chân trang là **không đạt**, không đăng.

## 3. Chuẩn hiển thị

- Màu nhất quán mọi trang: nền kem `#faf6ec`, xanh đậm `#101a3a`,
  vàng `#f3d98b`, chữ chính `#1c2340`, viền `#e7ddc4`.
- Chữ thân bài tối thiểu 17px, dòng cao 1.65–1.7, dễ đọc trên điện thoại
  màn hình nhỏ/mờ; nút bấm cao tối thiểu 46–52px.
- Tiêu đề phân cấp rõ: h1 một lần/trang, h2 cho mục, h3 cho mục con.
- Khối nội dung dạng thẻ trắng bo góc, khoảng cách đều; mục neo có
  `scroll-margin-top` để menu dính không che tiêu đề.
- Không tràn ngang ở bề rộng 360–390px; kiểm tra trước khi báo xong.

## 4. Chuẩn trang danh sách bài viết /baiviet/

- Cùng khung đầu/chân trang như trang chủ.
- Ô **tìm bài viết** theo tiêu đề/nội dung tóm tắt, chạy ngay khi gõ.
- Nút **lọc theo chủ đề**: Tất cả · Kinh Dịch · Tử vi · Phong thủy ·
  Chữa lành · Xem bói & tướng số.
- Thẻ bài đều nhau: tiêu đề, ngày + từ khoá, tóm tắt; bài mới nhất lên đầu.

## 5. Chuẩn từng bài viết

- Dài tối thiểu khoảng **1.200 từ** nội dung thật, lời dễ hiểu, không thuật ngữ
  khó hiểu cho khách.
- **Mục lục đầu bài** liên kết neo tới từng mục h2.
- Mở đầu trả lời thẳng câu hỏi; ít nhất 6 mục nội dung; "Bạn nên làm gì tiếp?";
  "Câu hỏi thường gặp"; hộp dẫn về trang hỏi việc.
- **Backlink nội bộ:** `../#hoi`, `../#thu-vien`, `../#nhat-ky`, `../#hoc`,
  `./` và ít nhất 4 bài liên quan; mọi liên kết trỏ tới file/mục có thật.
- Không hù doạ, không phán chắc, không bán giải hạn, không bịa số liệu.

## 6. Chuẩn chức năng trang chủ (không được làm mất khi sửa giao diện)

- Máy gieo quẻ Liên Hoa Độn: hai số tay phải/tay trái; số dài tách đôi cộng
  chữ số; ngày giờ âm lịch; không nhập gì thì tự lấy ngày giờ hiện tại
  (âm lịch Việt Nam) làm dữ kiện.
- Luận giải: quẻ chính / bên trong / xu hướng cuối + diễn biến Độn +
  luận đủ mọi mặt từ bảng quái kiện + 3 lớp Mai Hoa, Lục Hào, Kinh Dịch.
- Trang học tự học: lưu quẻ, phản hồi đúng/sai, kết quả sau 7 ngày,
  nhắc quẻ cũ, tải dữ liệu học (localStorage trên máy khách).
- Thư viện 64 quẻ tìm kiếm được; nhật ký lưu trên máy khách.
- Kiểm tra hồi quy: `test_cast.py` phải PASS toàn bộ trước khi đẩy.

## 7. Quy tắc kiểm tra trước khi báo xong

1. Đẩy GitHub xong, chờ trang dựng lại, mở **trang live như khách thật**
   (không đăng nhập), ưu tiên khung điện thoại hẹp.
2. Trang chủ: đủ menu 10 mục + đủ các mục theo thứ tự ở mục 1;
   bấm từng mục menu, neo phải tới đúng mục.
3. Hỏi thử 1 quẻ có số (7 và 3) và 1 quẻ không nhập số (giờ hiện tại):
   kết quả đủ các phần luận giải.
4. /baiviet/: tìm kiếm chạy, lọc chủ đề chạy, thẻ bài đều.
5. Mở ít nhất 2 bài: menu + mục lục bấm được + chân trang + backlink.
6. Không tràn ngang, chữ đọc được, nút bấm được trên điện thoại.
7. Còn lỗi thì sửa tiếp; chỉ báo xong khi mọi mục trên đạt.
