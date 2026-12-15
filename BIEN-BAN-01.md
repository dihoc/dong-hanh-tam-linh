# Biên bản họp Hội đồng Đồng Hành — Buổi 01 (15/12/2026)

Chủ trì: Chủ tịch HĐ-ĐH. Tham dự: 9 ban (Sản phẩm/Định hướng, Liên Hoa Độn/Chuyên môn, Kỹ thuật/Dữ liệu, QA, An toàn/Pháp lý, Trải nghiệm, Nội dung/Cộng đồng, Chuyên gia/Thương mại, Học tập/Sửa lỗi). Phạm vi buổi họp: chỉ rà soát và xếp ưu tiên; không sửa website, không chia sẻ công khai, không thu tiền.

## 1. Tình trạng website hiện tại (bằng chứng đã có)
- QA điện thoại 390px PASS 10/10 luồng chính, lưu–reload–hiện lại đạt, audit không tràn ngang/không lỗi console (QT72fa).
- Liên Hoa Độn là lõi: nhập P/T trực tiếp + số dài tách đôi cộng chữ số từng nửa (thầy chốt 15/12); test hồi quy 7 ca + quét 4.096 cặp PASS; tên Chánh/Hổ/Biến tính từ hào, rà 576 tổ hợp khớp (QT72fb, QT72fc).
- An toàn PASS: nhãn AI mọi màn, khung khủng hoảng 115 (test từ khoá 19/19), không phán chắc/hứa y tế-tài chính, trung tính tôn giáo, disclaimer (QT72ew, QT72ex).
- Chức năng đã có: hồ sơ, vận ngày, ý định/check-in, chuỗi 7–21–49, Liên Hoa Độn + nhật ký quyết định hồi cứu, Tử Vi cơ bản, Chỉ Tay tự quan sát, chat 3 nhân cách AI theo quy tắc, thở 4-4-6, nhật ký cảm xúc, chuyên gia mẫu đặt lịch chưa thu tiền, gói 0đ/99k/199k đăng ký sớm chưa mở bán.
- Kết luận chung của hội đồng: đủ nền thử nghiệm hẹp/nội bộ; CHƯA đủ điều kiện mở công khai, tuyển chuyên gia thật hay thu tiền.

## 2. Bảng việc tồn theo ban + mức độ
Mức: BLOCKER = chặn mở công khai/thu tiền/tuyên bố chuẩn; MAJOR = sửa trước khi mở rộng người dùng; MINOR = cải tiến sau.

| Ban | Việc tồn chính | Mức |
|---|---|---|
| Sản phẩm/Định hướng | Chưa người dùng thật/KPI thật; chưa tài khoản + riêng tư/điều khoản/xoá dữ liệu; tài liệu còn thiên Kinh Dịch trong khi lõi là Liên Hoa Độn; PWA chưa phạm vi tối thiểu; giá chưa kiểm chứng; chưa đo phễu | BLOCKER ×3, MAJOR ×3, MINOR (thẻ chia sẻ/referral/đa ngôn ngữ) |
| Liên Hoa Độn/Chuyên môn | Luận giải chưa bộ chuẩn vàng (test mới chứng minh số học); nguồn lõi PDF/29 ảnh chưa kiểm chứng độc lập; Tử Vi mới can chi; Chỉ Tay chưa Vision AI; chat chưa LLM | BLOCKER ×2, MAJOR ×3, MINOR thuật ngữ P/T |
| Kỹ thuật/Dữ liệu | Chưa xuất/xoá dữ liệu + sao lưu/khôi phục kiểm chứng; chưa xác minh cô lập dữ liệu khi chưa tài khoản; chưa tài khoản/PWA/offline/KPI | BLOCKER ×2, MAJOR ×3, MINOR tài liệu cũ |
| QA | Ảnh Chỉ Tay chưa lái file thật trong web; khủng hoảng theo từ khoá; QA 10/10 chưa thành hồi quy lặp lại; biên P/T và biên thời gian chưa phủ | BLOCKER ×2, MAJOR ×3, MINOR checklist cũ |
| An toàn/Pháp lý | Chưa chính sách riêng tư/điều khoản/xoá dữ liệu; chưa cổng pháp lý thu tiền/quảng bá tâm linh; khủng hoảng ẩn dụ có thể lọt; nguy cơ phụ thuộc vào quẻ | BLOCKER ×2, MAJOR ×3, MINOR kiểm lại disclaimer mỗi tính năng mới |
| Trải nghiệm | Chưa thử người lớn tuổi/mắt kém; chưa đọc to/nhập giọng nói; tương phản kem/vàng chưa đo; nhãn riêng tư tại điểm nhập liệu | MAJOR ×4, MINOR thuật ngữ cũ |
| Nội dung/Cộng đồng | Thư viện mới dàn ý 20 chủ đề, chưa bài; chưa sổ tay biên tập an toàn; thiếu cụm bài Liên Hoa Độn; chưa quy tắc cộng đồng/thẻ chia sẻ an toàn | BLOCKER ×2, MAJOR ×3, MINOR đa ngôn ngữ |
| Chuyên gia/Thương mại | Chuyên gia chỉ là mẫu; chưa tiêu chí tuyển/kiểm duyệt; chưa quy tắc ứng xử/khiếu nại/hoàn tiền; chưa pháp lý thu tiền; chưa mô hình kinh tế đơn vị | BLOCKER ×4, MAJOR ×2, MINOR referral/tiếng Anh |
| Học tập/Sửa lỗi | Chưa vòng học từ kết quả thật (hỏi→luận→kết quả→sửa quy tắc); test chưa phủ luận giải; tài liệu chưa truy vết nguồn/phiên bản; chưa sổ lỗi dùng chung một trang | BLOCKER ×1, MAJOR ×3, MINOR sổ lỗi |

## 3. Thứ tự ưu tiên 1–10
1. **Riêng tư + dữ liệu người dùng** (kiểm kê dữ liệu, tối thiểu hoá số dài chỉ lưu tổng P/T, xuất/xoá dữ liệu, sao lưu/khôi phục, cô lập dữ liệu) — Ban Kỹ thuật + An toàn. Lý do: dữ liệu nhật ký/cảm xúc/số điện thoại là nhạy cảm nhất; chặn mọi mở rộng.
2. **Bộ chuẩn vàng luận Liên Hoa Độn 20–30 ca + kiểm nguồn lõi PDF/29 ảnh** — Ban Chuyên môn + Học tập. Lý do: lập quẻ đúng chưa đủ, luận đúng theo thầy mới là lõi sản phẩm.
3. **Đóng kiểm chứng ảnh Chỉ Tay bằng file thật** (chọn/xem trước/xoá/file hỏng/ảnh lớn/reload, ảnh không rời máy) — Ban QA + Kỹ thuật. Lý do: luồng riêng tư nhạy cảm nhất còn FAIL khâu công cụ.
4. **Mở rộng an toàn khủng hoảng ngoài từ khoá** (bộ ca nói vòng/không dấu/sai chính tả/phủ định) — Ban An toàn + QA. Lý do: an toàn người dùng là cổng cứng.
5. **Hồi quy hoá QA 10/10 + biên P/T, biên thời gian** — Ban QA. Lý do: ngăn tái phạm các lỗi đã sửa.
6. **Thống nhất Liên Hoa Độn trong tài liệu/nội dung, hạ nhãn đúng mức** (Can chi cơ bản, Chỉ Tay tự quan sát, trợ lý theo quy tắc) — Ban Sản phẩm + Chuyên môn + Nội dung. Lý do: tránh hiểu nhầm và thiết kế sai ở vòng sau; chi phí thấp.
7. **Thử nghiệm người dùng thật hẹp + đo KPI** (D1/D7, check-in, lập quẻ lần hai; thử cả người lớn tuổi/mắt kém) — Ban Sản phẩm + Trải nghiệm. Lý do: mọi quyết định PWA/app/giá cần dữ liệu thật.
8. **5 bài nội dung trụ cột + sổ tay biên tập an toàn** — Ban Nội dung (+ Chuyên môn/An toàn duyệt). Lý do: lý do quay lại hằng ngày, không viết dàn trải 20 bài.
9. **Tiêu chí tuyển/kiểm duyệt chuyên gia + quy tắc ứng xử/khiếu nại/hoàn tiền (dự thảo)** — Ban Chuyên gia/Thương mại. Lý do: soạn tiêu chí trước, mời người sau; chưa thu tiền.
10. **PWA tối thiểu** (manifest/icon/offline cơ bản, thông báo khi đồng ý) sau khi dữ liệu an toàn — Ban Kỹ thuật + Sản phẩm. Lý do: giữ chân rẻ hơn app native; app native chỉ khi D7 đạt ngưỡng.

## 4. Việc làm ngay, không cần thầy quyết
- Kiểm kê dữ liệu từng bảng + diễn tập sao lưu/khôi phục dữ liệu thử; đặc tả xuất/xoá dữ liệu.
- Lập bộ chuẩn vàng từ Đan cử/ca đã biết kết quả; gắn nguồn/phiên bản từng quy tắc; sổ lỗi một trang.
- Bộ ảnh thử không dữ liệu thật + bộ ca khủng hoảng mở rộng + ma trận hồi quy 10 luồng.
- Sửa tài liệu lỗi thời (checklist "tung xu", kế hoạch "Kinh Dịch gieo quẻ") sang Liên Hoa Độn; hạ nhãn Tử Vi/Chỉ Tay/Chat đúng mức.
- Từ điển KPI/sự kiện đo không chứa nội dung nhạy cảm; kịch bản thử 50–100 người + phỏng vấn 10 người; kịch bản thử mắt kém 15 phút, đo tương phản.
- Sổ tay biên tập + dàn ý chi tiết 5 bài trụ cột; mẫu thẻ chia sẻ không dữ liệu cá nhân.
- Dự thảo tiêu chí chuyên gia, quy tắc ứng xử, huỷ lịch/khiếu nại/hoàn tiền, mô hình tài chính giả định — tất cả chờ pháp lý, chưa mở bán.

## 5. Quyết định cần thầy chốt (tối đa 4)
1. Bảng giá 0đ/99k/199k: giữ làm giả thuyết thử nghiệm hay chỉnh?
2. Ưu tiên giai đoạn tới: thử nghiệm người dùng thật + PWA tối thiểu + 5 bài trụ cột (hội đồng đề xuất), hay đọc sâu 12 sổ NotebookLM còn lại trước?
3. Chuyên gia thật: hội đồng soạn tiêu chí/quy tắc trước rồi mới mời (đề xuất), hay thầy mời người quen trước?
4. Thầy phê duyệt bộ chuẩn vàng luận Liên Hoa Độn khi hội đồng soạn xong (chuẩn luận theo phương pháp của thầy) — việc chỉ thầy chốt được.
(Ghi chú: cách tách số dài đã chốt cộng chữ số, không hỏi lại. Thu tiền/quảng bá chờ ý kiến pháp lý chính thức.)
