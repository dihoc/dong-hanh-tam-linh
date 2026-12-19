# Nguồn 3D / chuyển động — giấy phép rõ, thương mại được, 0 phí

Kiểm 19/12/2026.

| Repo / nguồn | Sao GitHub | Giấy phép | Dùng tại Đồng Hành |
|---|---:|---|---|
| mrdoob/three.js | 121.622 | MIT (LICENSE-three.txt) | Cảnh 3D ống xăm + hero xem quẻ/lá số, tự host `three.module.min.js` + `three.core.min.js` v0.180.0, RoomEnvironment từ three examples (MIT, sửa import về bản tự host) |
| greensock/GSAP | 32.514 | Giấy phép chuẩn GSAP: miễn phí kể cả thương mại từ 30/04/2025 (Webflow), không phải mã nguồn mở | Chuyển động toàn site, tự host `gsap.min.js` 3.13.0 |
| catdad/canvas-confetti | ~11.000 | MIT | Bụi vàng bung khi que xăm rơi, tự host `confetti.min.js` 1.9.3 (~11KB), tắt khi giảm chuyển động |
| Poly Haven — american_walnut_veneer | — | CC0, thương mại + phân phối lại được, không cần ghi công | Vân gỗ ống xăm/bàn thờ, thu nhỏ 512px, nhúng base64 trong `assets/dh3d.js` |

Repo nổi tiếng đã xét nhưng không chọn: BabylonJS/Babylon.js 26.709 sao Apache-2.0
(nặng hơn Three.js trên điện thoại), pmndrs/react-three-fiber 34.500 sao MIT +
pmndrs/drei 10.299 sao MIT (site không dùng React), google/model-viewer 8.424 sao
Apache-2.0 (chỉ xem mô hình sẵn, không dựng cảnh tương tác), airbnb/lottie-web
33.161 sao MIT (hoạt hình 2D), pixijs/pixijs 49.166 sao MIT (2D),
playcanvas/engine 17.526 sao MIT (máy game, nặng), theatre-js/theatre 13.338 sao
(studio AGPL, tránh), Spline (bản miễn phí có watermark, runtime nặng,
gỡ watermark từ 12 USD/tháng — trái quy tắc có phí là dẹp).


## Rà họ repo 3D/animation/reaction 19/12/2026 (thầy lệnh 07:06)
- Dựng cảnh: three.js (đã chọn). Hoạt hình: GSAP (đã chọn).
- Phản ứng chạm/vuốt/nghiêng: GSAP quickTo + pointer/deviceorientation tự viết; vanilla-tilt (MIT) trùng chức năng, không chất thêm.
- Hạt: bụi/khói Three.js tự dựng + canvas-confetti MIT cho khoảnh khắc que rơi; tsParticles (MIT) nặng và trùng, không chọn.
- Hậu kỳ: pmndrs/postprocessing (MIT) thêm ~100KB+ và tốn GPU iPhone; thay bằng ACES tone mapping + glow sprite + vignette CSS, 0KB thêm.
- Chuyển cảnh: View Transitions gốc trình duyệt + GSAP fade; Barba.js (MIT) thừa với site nhiều trang tĩnh, không chọn.
- Cuộn mượt: Lenis (MIT) can thiệp cuộn gốc iOS, rủi ro giật/kẹt, không chọn.

## Ra lai 19/12/2026 10:00 (thay lenh tim repo tieu chuan cao nhat, sao that qua GitHub API)
three.js 121.636 MIT (giu, cao nhat 3D web) · anime.js 76.131 MIT ·
pixijs 49.169 MIT (2D) · motion 36.940 MIT · lottie-web 33.171 MIT (2D) ·
GSAP 32.519 (giu, mien phi thuong mai) · Babylon.js 26.706 Apache-2.0 ·
theatre 13.340 Apache-2.0 · canvas-confetti 12.884 ISC (giu) ·
drei 10.299 MIT · model-viewer 8.426 Apache-2.0 · postprocessing 3.114 Zlib.
Ket luan: khong repo nao hon three.js+GSAP cho canh nay; anime/motion trung
chuc nang GSAP nen khong chat them, chi ap ky thuat: lo xo tat dan (spring
physics cua motion/anime) khi que dung giua + bong tiep xuc mem
(ContactShadows cua drei) tu dung trong dh3d, 0KB thu vien them.
