# Chuyện nhà Lan & Hùng: bộ nhận diện kênh

Kênh kể chuyện hoạt hình về hôn nhân và gia đình Việt: ở chung nhà, mẹ chồng nàng dâu, tiền bạc vợ chồng.
Mỗi tập là một câu chuyện có mâu thuẫn, kết thúc bằng một câu hỏi để người xem chọn phe.

## 1. Bộ nhận diện (dùng giống nhau ở mọi tập)

| Yếu tố | Quy định |
|---|---|
| Tên series | **CHUYỆN NHÀ LAN & HÙNG**, đánh số **TẬP N** |
| Logo | Mái nhà đỏ có trái tim (`HouseMark` trong `remotion/src/Signature.tsx`) |
| Huy hiệu | Góc trên giữa, có suốt video: logo + tên series + "TẬP N" (`SeriesBadge`). Phóng to trong 2 giây đầu, sau đó thu nhỏ |
| Màu chủ đạo | Cam đào `#f3c9a8`, đỏ son `#c8464f`, vàng `#e2bb4e`, mực `#2a1f2e`, kem `#fff6e8` |
| Bối cảnh | Phòng màu cam đào (`peach`): đèn thả trần, cửa sổ đêm, sàn gạch |
| Nhân vật cố định | **Lan** (tóc nâu gợn sóng, vest đỏ rượu), **Hùng** (kính tròn, sơ mi xanh, gile xanh than), **Mẹ chồng** (tóc búi muối tiêu, áo khoác tím), **Bố chồng** (tóc bạc, áo len nâu) |
| Giọng | Lan: Thảo Võ (`OsqRMPy9qCjnbNUxpLur`, eleven_v3, stability 0.5), kể chính và lời thoại của Lan. Hùng: Minh Sơn. Mẹ chồng: Nắng Xuân, đọc kiểu giận dữ ở câu gắt. Bố chồng: Hùng Phạm, hạ tông 0.96. Tốc độ đọc cả tập: `"tempo": 1.1` trong spec |
| Âm thanh nhận diện | `remotion/public/fx/signature_sting.wav`: 3 nốt chuông ấm, phát ở màn kết của mọi tập. Tự tổng hợp, không vướng bản quyền (`scripts/signature_sting.py`) |
| Câu chào cuối | Lan đọc: "Đây là Chuyện nhà Lan và Hùng. Hẹn bạn ở tập sau." |
| Màn kết 4 giây | Logo lớn, Lan và Hùng hai bên, hai thẻ **A / B**, dòng "Bình luận A hoặc B 👇", dòng "Theo dõi để xem Tập N+1" (`Outro`) |
| Phụ đề | Chữ trắng đậm, tô vàng chữ đang đọc, nhãn người nói ("LAN KỂ", "HÙNG", "MẸ", "BỐ") |
| Chân video | "Câu chuyện minh hoạ · Voice by ITERA · giọng đọc tạo bằng AI" |

## 2. Công thức một tập (2 phút 30 giây đến 3 phút)

1. **Câu mở đầu, giây 0 đến 3:** một câu thoại gây sốc của nhân vật gây áp lực (thường là mẹ chồng), kèm thẻ tiêu đề dạng câu hỏi: "Ở CHUNG VỚI BỐ MẸ / CHỒNG CÓ DÁM ĐỨNG RA?"
2. **Bối cảnh, khoảng 15 giây:** vì sao tình huống này khó (cưới bao lâu, tiền bạc). Cho nhà chồng có điểm tốt để người xem không ghét một chiều.
3. **Ba chi tiết leo thang:** liệt kê ba chuyện nhỏ, cụ thể, đời thường; mỗi chuyện có một chữ dán.
4. **Câu gắt nhất của mẹ chồng:** nền tia đỏ, chữ dán lớn.
5. **Người chồng im lặng:** đây là điểm người xem bức xúc nhất.
6. **Đỉnh điểm:** một hình ảnh mạnh (vali, túi du lịch, phòng tối).
7. **Cách xử lý của Lan hoặc Hùng:** bình tĩnh, cụ thể, có ranh giới rõ.
8. **Hậu quả thật:** không kết thúc có hậu trọn vẹn (lạnh nhạt hai tuần, không ai nói với ai).
9. **Hai phía đều có lý:** "Có người sẽ bảo… / Có người sẽ bảo…"
10. **Câu hỏi A/B**, câu chào cuối, màn kết.

## 3. Nhóm chủ đề (xoay vòng để kênh không nhàm)

| Nhóm | Ví dụ |
|---|---|
| Tiền bạc | tiền mừng cưới, sổ hồng, lương ai giữ, trả nợ nhà chồng |
| Ở chung | luật lệ ngầm, giờ giấc, việc nhà, quyền mua sắm |
| Người chồng | im lặng, đứng giữa, dám đứng ra |
| Con cái | dạy con, ông bà chiều cháu, sinh con trai |
| Nhà ngoại | bố mẹ vợ, gửi tiền về nhà ngoại, Tết nhà ai |

## 4. Tiêu đề, mô tả, hashtag

- **Tiêu đề:** `Tập N · <câu hỏi gây tranh cãi>`, ví dụ: `Tập 3 · Ở chung bố mẹ, chồng có dám đứng ra?`
- **Dòng đầu mô tả:** câu hỏi A/B, ví dụ: `A: Đứng ra / B: Im lặng. Bạn chọn gì?`
- **Hashtag:** `#chuyennhalanhung #mechongnangdau #giadinh #honnhan #lamdau #tap3`
- **Ghim bình luận đầu:** "A hay B? Mình đọc hết bình luận để làm tập sau 👇"

## 5. Lịch đăng gợi ý
- 1 tập mỗi ngày hoặc cách ngày, khung **19:00–22:00**.
- Tập nào có nhiều bình luận nhất thì làm **phần 2** (chuyện của chính cặp đó, 1 tuần sau).

## 6. Danh sách tập

| Tập | Tên | File |
|---|---|---|
| 1 | Nhà đứng tên tôi, tôi là người ở nhờ? | `Me_chong_nha_dung_ten_toi_Lan_Hung.mp4` |
| 2 | Tiền mừng cưới, mẹ giữ hộ? | `Tien_mung_cuoi_me_giu_ho_Lan_Hung_v2.mp4` |
| 3 | Ở chung bố mẹ, chồng có dám đứng ra? | `O_chung_bo_me_Tap3_Lan_Hung.mp4` |

Tập 1 và 2 làm trước khi có bộ nhận diện. Muốn đồng bộ thì thêm `SeriesBadge` và `Outro` vào `MotherInLaw.tsx` và `WeddingMoney.tsx`, thêm `"sting"` vào file cấu hình, rồi render lại (không tốn credit giọng).

## 7. Làm tập mới

1. Sao chép `examples/o-chung-bo-me.json`, đổi `id`, `work` và `lines`; đặt `series.ep` thành số tập mới.
2. Sao chép `remotion/src/SharedHome.tsx`, sửa `SERIES` (ep, a, b), `SEQ` (cảnh) và `FACE` (nét mặt); đăng ký trong `Root.tsx`.
3. `python3 scripts/make_explainer.py examples/<tap>.json`
