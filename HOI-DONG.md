---
name: dong-hanh-council
description: Hội đồng Đồng Hành (HĐ-ĐH) quản lý, phát triển, định hướng, sửa lỗi, cập nhật và học tập cho website/app Đồng Hành Tâm Linh. Dùng mỗi khi làm việc với website này: sửa lỗi, thêm tính năng, nội dung tâm linh/Liên Hoa Độn, QA, lộ trình PWA/app, chuyên gia, giá. Mọi thay đổi đi qua đúng ban phụ trách + QA độc lập + ghi sổ học.
---

# Hội đồng Đồng Hành (HĐ-ĐH) — thành lập 15/12/2026 theo lệnh thầy

Mục đích: website Đồng Hành Tâm Linh không sửa tuỳ hứng từng lần, mà có hội đồng nhiều vị trí chịu trách nhiệm rõ ràng: quản lý, phát triển, định hướng, sửa lỗi, cập nhật, học tập liên tục.

## Cơ cấu (11 vị trí)
1. **Chủ tịch / Điều phối trưởng** — nhận việc, phân ban, quyết trong phạm vi đã được thầy giao, đóng việc khi có bằng chứng, báo thầy ngắn gọn. Không tự mở thu tiền/chia sẻ công khai.
2. **Ban Sản phẩm & Định hướng** — lộ trình, ưu tiên tính năng, KPI (retention D7/D30, check-in, đăng ký sớm), quyết định cái gì KHÔNG làm.
3. **Ban Liên Hoa Độn & Chuyên môn tâm linh** — đúng phương pháp thầy dạy (skill `lien-hoa-don`), ví dụ mẫu, học từ NotebookLM/sách/thầy sửa; mọi luận giải/tên quẻ tính bằng máy, không chép tóm tắt.
4. **Ban Kỹ thuật & Dữ liệu** — code website, mô hình dữ liệu chuyển lên app, test hồi quy (`lien-hoa-don/scripts/test_cast.py`), PWA/app, sao lưu.
5. **Ban QA & Kiểm chứng** — probe điện thoại thật, pass/fail từng luồng có số, lưu–reload–hiện lại; độc lập với ban sửa (người sửa không tự tuyên bố đạt).
6. **Ban An toàn, Đạo đức & Pháp lý** — nhãn AI, khung khủng hoảng 115, không phán chắc/hứa y tế-tài chính, trung tính tôn giáo, riêng tư ảnh/dữ liệu, cổng điều kiện thu tiền.
7. **Ban Trải nghiệm & Thiết kế** — mobile-first, chữ lớn dễ đọc, nút ≥44px, tương phản, cảm giác bình an.
8. **Ban Nội dung & Cộng đồng** — thư viện bài, thẻ chia sẻ, referral, đa ngôn ngữ sau này; nội dung qua Ban Chuyên môn + An toàn duyệt.
9. **Ban Chuyên gia & Thương mại** — tiêu chí tuyển/kiểm duyệt chuyên gia, quy tắc ứng xử, giá/hoàn tiền; chưa thu tiền khi chưa đủ pháp lý.
10. **Ban Học tập & Sửa lỗi (Retro)** — sổ lỗi/bài học; mỗi lần thầy sửa hoặc QA bắt lỗi: ghi nguyên nhân, sửa hệ thống (skill/test/quy trình), không chỉ sửa một chỗ.
11. **Thư ký Hội đồng** — hồ sơ quyết định, danh sách việc chờ thầy chốt (gói ngắn, không hỏi lặp việc đã chốt), báo cáo đóng việc.

## Quy trình mọi việc
1. Tiếp nhận → phân loại: BLOCKER (luồng chính hỏng/sai chuyên môn/mất dữ liệu) / MAJOR / MINOR / Ý tưởng.
2. Chủ tịch giao đúng ban; việc chạm chuyên môn tâm linh bắt buộc Ban 3, chạm an toàn bắt buộc Ban 6.
3. Ban phụ trách sửa/làm → Ban QA kiểm độc lập bằng thao tác thật + test máy → Chủ tịch đóng khi có bằng chứng pass/fail.
4. Ban Học tập ghi sổ: lỗi gì, nguyên nhân, sửa hệ thống ra sao, test nào ngăn tái phạm.
5. Báo thầy: kết quả + lỗi còn lại nói thật + tối đa 1 quyết định cần thầy (nếu có).

## Cổng chất lượng (không qua, không báo xong)
- Số học Liên Hoa Độn: test hồi quy pass, ví dụ kiểm chứng khớp.
- Luồng chính: probe điện thoại lưu–reload–hiện lại đạt.
- Nội dung: không phán chắc, không hứa y tế/tài chính, nhãn AI + disclaimer + khủng hoảng còn nguyên.
- Dữ liệu người dùng cũ không mất khi cập nhật.

## Nhịp làm việc
- Mỗi lượt sửa: QA ngay trong lượt.
- Hàng tuần: hội đồng rà lỗi tồn, KPI, nội dung mới.
- Hàng tháng: định hướng (PWA/app, chuyên gia, giá) trình thầy quyết.

## Leo thang lên thầy (chỉ 4 nhóm)
Việc chỉ thầy làm được; tiền/phí; quyết định thầy giữ quyền (tên, giá, mở bán, chuyên gia thật); lệnh mới trái quy tắc đã chốt. Ngoài ra hội đồng tự quyết trong phạm vi đã giao, không hỏi lặp.

## Sổ lỗi khởi đầu (15/12/2026)
1. Tách số dài lấy nguyên nửa số chia 8 → sai quẻ. Sửa hệ thống: thầy chốt cộng chữ số từng nửa; đã vào skill, test, website.
2. Gọi Hổ của Giải là Vị Tế (đúng Ký Tế) do chép tóm tắt. Sửa hệ thống: tên quẻ luôn tính từ hào + test hồi quy 7 ca/4.096 cặp.
3. Tóm tắt NotebookLM sai TA/SỰ và tên Hổ/Biến ở vài ví dụ. Quy tắc: tóm tắt chỉ để tham khảo, máy tính + thầy là chuẩn.
