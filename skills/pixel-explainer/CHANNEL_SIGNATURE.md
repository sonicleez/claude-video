# Chuyện nhà Lan & Hùng: bộ nhận diện kênh (bản 3)

Kênh kể chuyện hoạt hình về hôn nhân và gia đình Việt: ở chung nhà, mẹ chồng nàng dâu, tiền bạc vợ chồng, những tổn thương âm thầm trong hôn nhân.
Mỗi tập là **một tình huống cụ thể có cú lật**, kết bằng **một câu bài học** và **một câu hỏi A/B** để người xem chọn phe.

**Định vị:** "Chuyện nhà ai cũng có, kể bằng hoạt hình dễ thương, không ghét một chiều". Các video triệu view cùng thể loại thắng nhờ câu chuyện, không nhờ hình ảnh phức tạp (xem `plan/PHAN_TICH_DRAMA_TRIEU_VIEW.md`). Kênh mình giữ lợi thế là hoạt hình chibi riêng và giọng AI nhất quán.

## 1. Bộ nhận diện (dùng giống nhau ở mọi tập)

| Yếu tố | Quy định |
|---|---|
| Tên series | **CHUYỆN NHÀ LAN & HÙNG**. Có thể ghi "PHẦN 1/2" khi chia phần; không bắt buộc số tập |
| Logo | Mái nhà đỏ có trái tim (`HouseMark` trong `remotion/src/Signature.tsx`) |
| **Băng tiêu đề cố định (mới)** | Phía trên màn hình suốt video: dải nhỏ "CHUYỆN NHÀ LAN & HÙNG" + khung mực 2 dòng tiêu đề (dòng 1 trắng, dòng 2 vàng). Phóng to 2 giây đầu. `SeriesBadge title={[dòng1, dòng2]}` (trong SalaryEp đặt `TITLE` của tập) |
| **Thẻ bài học (mới)** | Màn kết: khung kem có dấu ngoặc kép đỏ, một câu bài học ≤ 20 chữ, trên phần bình chọn A/B. `Outro lesson="…"` (trong SalaryEp đặt `LESSON`) |
| Màu chủ đạo | Cam đào `#f3c9a8`, đỏ son `#c8464f`, vàng `#e2bb4e`, mực `#2a1f2e`, kem `#fff6e8` |
| Bối cảnh | Phòng có chuyển động (`LivelyRoom`: phòng khách, bếp, phòng ngủ), siêu thị, ngân hàng, quán cà phê khi cần |
| Nhân vật cố định | **Bộ chibi Mùa 1 (bản A, vẽ bằng code)**, xem `cast/free_trial/BANG_NHAN_VAT_MUA1_CHIBI.jpg`. Luôn vẽ bằng `AnimeChar … s1`. Lan (tóc nâu dài, blazer và váy đỏ rượu), Hùng (kính tròn gọng vàng, sơ mi xanh, gile xanh than, quần kaki be), bà Hạnh (búi cao vừa, trâm vàng, cardigan tím mận, ngọc trai), ông Phúc (kính chữ nhật, áo len nâu), Trinh, Giang, bà Thu, ông Tâm, Thảo, Cô Út, bé Na (khoá `trinh`, `giang`, `thu`, `tam`, `thao`, `ut`, `na1`) |
| Giọng | Lan: Thảo Võ (`OsqRMPy9qCjnbNUxpLur`, eleven_v3), kể chính và lời thoại của Lan. Hùng: Minh Sơn (eleven_v4). Mẹ chồng: **An** (`Q7XJO40lrbzqrkrnlA7V`, eleven_v3, giọng Bắc trầm, chín chắn), hạ tông 0.93. Bố chồng: **Trung Caha** (`ueSxRO0nLF1bj93J2hVt`, eleven_v3, giọng Bắc trung niên), hạ tông nhẹ 0.97. Có thẻ cảm xúc (`[angry]`, `[crying]`, `[sighs]`…). Tốc độ cả tập `"tempo": 1.1` |
| Âm thanh nhận diện | `remotion/public/fx/signature_sting.wav`: 3 nốt chuông ấm ở màn kết (`"sting"` trong spec) |
| Câu chào cuối | Lan đọc: "Đây là Chuyện nhà Lan và Hùng. Hẹn bạn ở tập sau." |
| Màn kết 4 giây | Logo, thẻ bài học, Lan và Hùng hai bên, hai thẻ **A / B**, "Bình luận A hoặc B 👇", "Theo dõi để xem tập sau" (Phần 1: "CÒN TIẾP… Xem tiếp Phần 2") |
| Phụ đề | Chữ trắng đậm, tô vàng chữ đang đọc, nhãn người nói ("LAN KỂ", "HÙNG", "MẸ", "BỐ") |
| Chân video | "Câu chuyện minh hoạ · Voice by ITERA · giọng đọc tạo bằng AI" |

## 1b. Bộ ảnh kênh (trong `cast/signature/`, vẽ bằng `remotion/src/ChannelKit.tsx`)

| File | Dùng cho | Composition |
|---|---|---|
| `ChannelAvatar.png` (1080×1080) | Ảnh đại diện TikTok, YouTube, Facebook | `ChannelAvatar` |
| `ChannelBanner.png` (2560×1440, chữ nằm trong vùng an toàn giữa) | Ảnh bìa YouTube, Facebook | `ChannelBanner` |
| `CoverTemplate.png` (1080×1920) | Ảnh thu nhỏ mỗi tập: tiêu đề 2 dòng, 2 nhân vật phản ứng, đồ vật, A/B | `CoverTemplate` với props `title`, `left`, `right`, `prop` |

## 2. Hai định dạng cho mỗi tập

| Bản | Độ dài | Nơi đăng | Cách làm |
|---|---|---|---|
| **Bản ngắn** (chủ lực) | **60–90 giây** | TikTok, Reels, YouTube Shorts | `scripts/cut_short.py <tập.mp4> <props.json> <ra.mp4> <các câu giữ lại>`: giữ câu móc, 3–4 nhịp leo thang, câu gắt, đỉnh điểm, cách xử lý, câu hỏi; luôn giữ màn kết |
| Bản đầy đủ | 2–3 phút | YouTube, Facebook | Render đầy đủ từ spec |

Lý do: trong 13 video triệu view đã phân tích, video ngắn chỉ dài 16–105 giây. Video dài chỉ thắng khi là tập tiếp của chuỗi đã có người theo dõi.

## 3. Công thức một tập (bản đầy đủ khoảng 2 phút)

1. **Giây 0–3, câu móc = chi tiết cụ thể + cú lật.** Một câu thoại gắt ("Vàng cưới đâu?") hoặc một câu kể có đồ vật ("Đi siêu thị, tôi quẹt thẻ của chồng… thẻ đã bị khóa"). Không mở bằng ý chung chung.
2. **Bối cảnh khoảng 10 giây:** vì sao khó; cho nhà chồng có điểm tốt để không ghét một chiều.
3. **Ba chi tiết leo thang**, nhỏ và đời thường, mỗi chi tiết một chữ dán.
4. **Câu gắt nhất** (nền tia đỏ, chữ dán lớn).
5. **Người im lặng** (chồng, bố chồng): điểm người xem bức xúc nhất.
6. **Đỉnh điểm:** một hình ảnh mạnh (ví ném xuống bàn, nhẫn nấu chảy, vali).
7. **Cách xử lý:** bình tĩnh, cụ thể, có ranh giới.
8. **Hậu quả thật + một khoảnh khắc ấm** (mẹ chồng ngồi một mình nhìn tấm thẻ).
9. **Câu bài học** (thẻ ở màn kết, có thể kèm câu đọc).
10. **Câu hỏi A/B**, câu chào cuối, chuông.

## 4. Đề tài (theo video triệu view)

| Nhóm | Tỷ lệ | Ví dụ |
|---|---|---|
| Tiền bạc nhà chồng | 30% | thẻ lương mẹ giữ, vàng cưới, cho em chồng vay, lương con dâu |
| **Vợ chồng âm thầm** (mới, mạnh nhất) | 25% | chồng đeo tai nghe trong bữa cơm, vợ thôi gọi điện, chồng mang đồ ăn thừa về, chồng chi tiền cho người ngoài |
| Ở chung, việc nhà | 15% | luật ngầm, giờ giấc, phòng không khóa |
| Đảo vai | 15% | Lan sai (giấu vàng, gửi tiền về ngoại), vợ thiên vị nhà ngoại |
| Con cái, ông bà | 10% | dạy con, đẻ con trai, ông bà chiều cháu |
| Ấm áp, cú lật dễ thương | 5–10% | mẹ chồng mắng vì con dâu mua quá nhiều đồ cho mẹ |

Nỗi đau âm thầm (im lặng, hy sinh không được ghi nhận) được chia sẻ nhiều hơn tiếng quát. Mẹ chồng gay gắt vẫn dùng, nhưng không tập nào chỉ có quát.

## 5. Tiêu đề, mô tả, hashtag

- **Tiêu đề = đồ vật / con số + cú lật**, không nêu chủ đề chung:
  - "Thẻ lương của chồng nằm trong ví mẹ 6 năm 😳"
  - "Bán vàng cưới không hỏi ai, tôi sai hay mẹ chồng làm quá?"
  - "Chồng đeo tai nghe trong bữa cơm suốt một tháng…"
- **Băng tiêu đề trên video** = cùng ý với tiêu đề, 2 dòng, dòng 2 là cú lật.
- **Dòng đầu mô tả:** câu hỏi A/B. **Dòng 2:** câu bài học.
- **Hashtag:** `#chuyennhalanhung #mechongnangdau #honnhan #giadinh #lamdau` + 1 hashtag đề tài (`#tienbac`, `#vochong`).
- **Ghim bình luận:** "A hay B? Mình đọc hết bình luận để làm tập sau 👇"

## 6. Lịch đăng

- **2 bản ngắn mỗi ngày: 19:00 và 21:30.** Tập 19:00 có thể là Phần 1, dừng ở đoạn căng nhất.
- Bản đầy đủ đăng YouTube/Facebook cùng ngày hoặc gộp cuối tuần.
- Tập nhiều bình luận nhất trong tuần → làm Phần 2 hoặc kể lại từ phía nhân vật còn lại.
- Sau 7 ngày, xem tỷ lệ xem hết của bản ngắn; nếu dưới 30%, rút bản ngắn còn 45–60 giây.

## 7. Danh sách tập

| Tập | Tên | File (trong `ITERA_video_long_tieng/`) |
|---|---|---|
| 1 | Nhà đứng tên tôi, tôi là người ở nhờ? | `Me_chong_nha_dung_ten_toi_Lan_Hung.mp4` |
| 2 | Tiền mừng cưới, mẹ giữ hộ? | `Tien_mung_cuoi_me_giu_ho_Lan_Hung_v2.mp4` |
| 3 | Ở chung bố mẹ, chồng có dám đứng ra? | `O_chung_bo_me_Tap3_Lan_Hung.mp4` |
| – | Lương con dâu, mẹ giữ hộ? (Phần 1, 2) | `Luong_con_dau_Phan{1,2}_nhanh.mp4` |
| – | Thẻ lương của chồng nằm trong ví mẹ 6 năm | `The_ATM_cua_chong_trong_vi_me_v2.mp4`, bản ngắn `..._ngan.mp4` |
| – | Bán vàng cưới không hỏi ai | `Vang_cuoi_di_dau_v2.mp4`, bản ngắn `..._ngan.mp4` |

Các tập làm trước bản 2 chưa có băng tiêu đề và thẻ bài học. Muốn đồng bộ: thêm `title` cho `SeriesBadge` và `lesson` cho `Outro`, render lại (không tốn credit giọng).

## 8. Làm tập mới

1. Sao chép `examples/the-atm-trong-vi-me.json`, đổi `id`, `work`, `lines`.
2. Trong `remotion/src/SalaryEp.tsx` thêm một đối tượng `Ep` (SPEAKER, CAPS, SEQ, FACE, ASK, **TITLE**, **LESSON**) rồi `export const X = make(ep, 0, 'A', 'B')`; đăng ký trong `Root.tsx`.
3. `python3 scripts/make_explainer.py examples/<tap>.json`
4. Cắt bản ngắn: `python3 scripts/cut_short.py <work>/<id>.mp4 <work>/props.json <ra>_ngan.mp4 0,2,3,...`

## Quyết định hình ảnh (02/01/2027)
- Giữ **chibi vẽ code (bản A)** cho mọi tập. Đây là kiểu dựng chính của kênh.
- Bản B (2D mềm, ảnh AI tách nền) bị loại cho video vì chuyển động còn cứng: chỉ một dáng, không cử động tay chân. Có thể dùng ảnh B cho ảnh bìa hoặc thumbnail nếu cần (`remotion/public/cast/ai2/`).
