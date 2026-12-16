# Sổ quản trị — Đồng Hành Tâm Linh

Bàn giao ngày **16/12/2026**: từ nay repo này do người quản trị kỹ thuật (AI, qua OpenCode)
trực tiếp theo dõi. Quy chế nền vẫn là `HOI-DONG.md` (11 ban, cổng chất lượng, leo thang 4 nhóm);
sổ này chỉ ghi phần **vận hành kỹ thuật hằng ngày** để không phải đọc lại toàn bộ quy chế.

Thầy vẫn giữ quyền quyết: tên/giá/mở bán/chuyên gia thật, mọi việc liên quan tiền,
và lệnh mới trái quy tắc đã chốt.

---

## 1. Đường ống phát hành (đã kiểm chứng 16/12/2026)

```
git push origin main  →  GitHub Pages (legacy build)  →  https://lll.vn/
```

| Hạng mục | Thực tế |
|---|---|
| Nhà cung cấp | GitHub Pages, `build_type: legacy`, nguồn `main` / |
| Tên miền | `lll.vn` + `www.lll.vn`, HTTPS bắt buộc, chứng chỉ hết hạn **15/03/2027** |
| Trang 404 | `404.html` (đã bật `custom_404`) |
| CI / kiểm tra tự động | **không có** — `.github/workflows` trống |
| Bảo vệ nhánh `main` | **không có** — đẩy thẳng vào `main` là lên live ngay |
| Nhánh khác | chỉ có `main`. Không có staging, không có bản xem trước |
| Issue / PR / Release / Tag | chưa dùng (0 bản ghi) |
| Email commit | `321637726+vienridehcm-art@users.noreply.github.com` |

**Hệ quả cần nhớ: mỗi lần đẩy `main` là đổi trang thật của khách ngay lập tức.**
Không có bước duyệt, không có chỗ thử. Vì vậy mục 3 là bắt buộc, không phải khuyến nghị.

### Chốt an toàn (rollback)
- Tag `v0.1-20261216` giữ đúng trạng thái bàn giao (commit `f1fe6ad`).
- Có sự cố: `git revert <commit>` hoặc `git reset --hard v0.1-20261216` rồi đẩy lại.
  GitHub Pages dựng lại trong ~1 phút.
- Trước mọi thay đổi lớn, tạo tag mới cùng ngày để quay lui được.

---

## 2. Hiện trạng kỹ thuật (đo 16/12/2026)

| Hạng mục | Số đo | Ghi chú |
|---|---|---|
| Trang HTML | 328 tệp | 290 bài viết trong `baiviet/` |
| Link nội bộ | 11.239 link đã kiểm | **0 link gãy** (QT26-12-16/a) |
| Link ngoài | 8 tên miền | chủ yếu `lll.vn` (594), vietqr, paypal, open-meteo |
| Sitemap | 325 URL | hreflang 11 tiếng |
| Kích thước repo | 11,4 MB (bản làm việc) | Pages báo 34 MB |
| Backend | `api.lll.vn` sống | trả 404 ở gốc, tức máy chủ có nhưng không có route `/` |

### Kích thước thật sau nén (đo qua HTTPS, 16/12/2026)

| Tệp | Thô | Sau nén | Ghi chú |
|---|---|---|---|
| `/index.html` | 244 KB | **75 KB** | nặng nhất trong số tệp khách luôn phải tải |
| `/baiviet/` | 186 KB | 36 KB | |
| `/i18n.js` | 1.735 KB | 424 KB | **chỉ tải khi khách chọn tiếng khác tiếng Việt** |
| `/chat.js` | 48 KB | 15 KB | |

### Đính chính một nhận định sai (ghi để không lặp lại)
Bản đầu của sổ này ghi `i18n.js` là "món nặng nhất chặn hiển thị". **Sai.** Kiểm lại thì
21 trang đã dùng bộ tải lười từ trước: khách tiếng Việt không tải `i18n.js` chút nào.
Chỉ `dieu-khoan.html` còn tải thẳng — đã sửa hôm nay. Bài học: **đo trước, sửa sau**;
tên tệp to không có nghĩa là khách phải tải nó.

### Điểm nặng thật còn lại
1. **`index.html` = 244 KB thô / 75 KB nén.** Cấu trúc: 140 KB JS viết thẳng trong trang,
   25 KB CSS viết thẳng, 49 KB HTML, 4 KB JSON-LD. Riêng bảng dữ liệu quẻ `TRI` là **55 KB**
   nhưng bị dùng ngay khi nạp trang (dòng 700 duyệt `for(const k in TRI)` để dựng bảng ngược),
   nên **không thể tách rời đơn giản** — cần sửa cả đoạn dựng bảng, phải kiểm kỹ.
2. **`baiviet/index.html` = 186 KB** — danh sách 290 bài dựng sẵn một lượt.
3. Phiên bản cache: đã thống nhất `ui.js?v=20261216g` cho cả 312 trang (16/12).
   Còn `pwa.js` có 5 trang không gắn phiên bản.

---

## 3. Quy tắc làm việc (áp dụng từ 17/12/2026)

1. **Kiểm trước khi đẩy.** Mọi thay đổi phải: mở trang thật ở khổ 390px, bấm đúng luồng vừa sửa,
   xem console không lỗi, rồi mới đẩy. Không đẩy "chắc là được".
2. **Một việc một commit**, thông điệp tiếng Việt không dấu như lịch sử đang dùng.
3. **Không đụng dữ liệu khách.** Toàn bộ dữ liệu nằm trong `localStorage` máy khách
   (`dhtl_*`). Đổi tên khoá hay đổi cấu trúc phải có hàm chuyển đổi, nếu không là mất nhật ký của khách.
4. **Giữ nguyên chuẩn mặt khách:** không thuật ngữ phương pháp/tên quẻ, giọng "bạn–mình",
   nhãn AI, khung 115, miễn trừ y tế–tài chính–pháp lý. Chạm vào là phải rà lại.
5. **Ghi sổ.** Việc đã làm ghi ở mục 6; quyết định ghi ở mục 7.

---

## 4. Đối chiếu 10 ưu tiên của Biên bản 01 (15/12) — tình hình 16/12

| # | Ưu tiên | Trạng thái | Ghi chú |
|---|---|---|---|
| 1 | Riêng tư + dữ liệu người dùng | **một phần** | Có `chinh-sach-rieng-tu.html`, `dieu-khoan.html`, `nguon-du-lieu.html`, `hoan-tien.html`, `tai-khoan.html`; `account.js` có hàm xuất dữ liệu. **Chưa thấy hàm xoá toàn bộ dữ liệu** — cần xác nhận, đây là quyền khách phải có |
| 2 | Bộ chuẩn vàng luận Liên Hoa Độn | **chưa** | Không có thư mục test/chuẩn vàng trong repo |
| 3 | Đóng kiểm chứng ảnh Chỉ Tay | **chưa rõ** | Có `tuong-tay.js`; chưa kiểm được luồng chọn/xoá/ảnh hỏng |
| 4 | An toàn khủng hoảng ngoài từ khoá | **một phần** | "115" xuất hiện 19 lần; chưa rõ đã phủ ca nói vòng/không dấu |
| 5 | Hồi quy hoá QA 10/10 | **chưa** | Không có `tests/`, không có script kiểm. Đã bổ sung kiểm link ở mục 8 |
| 6 | Thống nhất tài liệu, hạ nhãn đúng mức | **một phần** | `CAU-TRUC.md` đã cập nhật tới 16/12 11:54 |
| 7 | Thử người dùng thật + KPI | **chưa** | Chưa có công cụ đo |
| 8 | 5 bài nội dung trụ cột | **vượt xa** | 290 bài. Nhưng chất lượng theo "Chuẩn văn bài viết 16/12 09:24" chưa kiểm mẫu |
| 9 | Tiêu chí chuyên gia | **chưa** | Chưa có tệp tiêu chí/quy tắc ứng xử |
| 10 | PWA tối thiểu | **xong** | `manifest.webmanifest`, `sw.js`, `offline.html`, `pwa.js` đều có |

---

## 5. Rủi ro đã biết

| Mức | Rủi ro | Vì sao |
|---|---|---|
| CAO | **Hai phiên AI cùng ghi vào `main`** | Thầy xác nhận đang có phiên khác làm song song. Bên đẩy sau thắng, việc bên kia có thể mất âm thầm. Trước mỗi lần đẩy: `git fetch` rồi `git log HEAD..origin/main`, có mới thì rebase |
| CAO | Đẩy thẳng `main` là lên live, không CI | Một lỗi cú pháp JS là hỏng toàn site cho khách thật |
| VỪA | `index.html` 244 KB thô / 75 KB nén | Bảng dữ liệu quẻ 55 KB nằm trong trang, khó tách vì dùng ngay khi nạp |
| VỪA | Không có `tests/` | Lỗi đã sửa (tách số, tên quẻ) có thể quay lại mà không ai bắt |
| THẤP | `baiviet/index.html` 186 KB | Dựng sẵn 290 bài một lượt |
| THẤP | Chứng chỉ hết hạn 15/03/2027 | GitHub tự gia hạn, nhưng nên ghi lịch nhắc |

---

## 6. Sổ việc đã làm

| Ngày | Việc | Bằng chứng |
|---|---|---|
| 16/12/2026 | Nhận bàn giao: cài `gh`, đăng nhập `vienridehcm-art`, đặt `user.name/email`, clone repo | `gh auth status` OK |
| 16/12/2026 | Kiểm link toàn site 328 trang | 11.239 link, 0 gãy |
| 16/12/2026 | Gắn tag `v0.1-20261216` làm mốc quay lui | `git tag` |
| 16/12/2026 | Thêm `.gitignore`, lập sổ này | commit kèm theo |
| 16/12/2026 | Viết script kiểm link `_qa/check_links.py` | chạy được, tái dùng được |
| 16/12/2026 | `dieu-khoan.html`: bỏ tải thẳng `i18n.js` (1,7 MB thô / 424 KB nén cho **mọi** khách), chuyển sang tải theo nhu cầu như 19 trang khác | Kiểm bằng trình duyệt khổ điện thoại: khách Việt chỉ tải `ui.css` + `ui.js`; chọn English thì `i18n.js` tự tải, tiêu đề dịch đúng, console sạch |
| 16/12/2026 | Thống nhất `ui.js?v=20261216g` trên 312 trang (trước đó có 3 phiên bản `g`/`m`/`n` = 3 bản cache trùng) | Quét lại: chỉ còn một phiên bản |
| 16/12/2026 | `sw.js`: sửa danh sách nạp sẵn lệch phiên bản (`ui.css?v=o` trong khi trang dùng `p`, `chat.css?v=p` trong khi trang dùng `q`), nâng bộ nhớ đệm `v32`→`v33` | Đối chiếu tự động sw.js với 312 trang: 0 mục lệch; `node --check` hợp lệ |

---

## 7. Sổ quyết định

| Ngày | Quyết định | Ai |
|---|---|---|
| 16/12/2026 | Nhận quản trị repo, dùng đúng quy chế HĐ-ĐH, không tự mở thu tiền/chia sẻ công khai | thầy giao |
| 16/12/2026 | Chưa bật bảo vệ nhánh `main` (chờ thầy chọn cách làm việc) | chờ chốt |

---

## 8. Bộ kiểm tra tái dùng

`_qa/check_links.py` — quét toàn bộ HTML, báo link nội bộ gãy và thống kê tên miền ngoài.

```
python _qa/check_links.py .
```

Chạy trước mỗi lần đẩy có sửa link/đổi tên tệp. Thư mục bắt đầu bằng `_` nên Jekyll
không đưa lên trang live.
