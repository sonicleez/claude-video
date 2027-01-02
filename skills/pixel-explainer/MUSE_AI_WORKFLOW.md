# Quy trình tạo ảnh và video AI (Muse Video 2) cho Chuyện nhà Lan & Hùng · bản 2 (02/01/2027)

Mục tiêu: nâng hình ảnh từ chibi vẽ code lên **hoạt hình 3D chất lượng phim** cho các cảnh quan trọng, giữ chi phí thấp. Giọng vẫn dùng ITERA, dựng vẫn bằng Remotion + `make_explainer.py`.

## 0. Công cụ và giá (31/12/2026)

| Việc | Công cụ | Giá |
|---|---|---|
| Ảnh nhân vật / cảnh | vidIQ `vidiq_image_generate` | 12 credit vidIQ / ảnh (mặc định) |
| Ảnh nhân vật / cảnh (thay thế) | AVIS `avis_canvas_generate` / `avis_estimate` (GPT Image 2, Seedream 5) | ≈ 0,20 USD / ảnh 2K |
| Video có chuyển động | vidIQ **Muse Video 2** (`vidiq_generate_video`, `model: muse-video-2`, 720p, có âm thanh) | 65 credit / 5 giây, 104 credit / 8 giây (ảnh đầu + tham chiếu) |
| Giọng | ITERA (`make_explainer.py`) | như cũ |

Mọi lần tạo tốn credit đều báo giá và chờ đồng ý trước. Muse Video 2: phải gửi `expectedCredits` đúng bằng giá đã báo.

## 1. Casting (một lần cho cả mùa)

1. Dán `STYLE LOCK` + `LOCK` của nhân vật (xem `cast/CHARACTER_BIBLE.md`) vào prompt.
2. Vòng 1: 3 hướng phong cách, mỗi hướng một ảnh dàn 4 nhân vật chính → chọn phong cách.
3. Vòng 2: mỗi nhân vật một **bảng nhân vật** (thẳng, 3/4, cận mặt, 3 nét mặt: bình thường / giận / khóc) trên nền sạch, tỷ lệ 16:9.
4. Lưu ảnh chốt vào `remotion/public/cast/ai/<nhan_vat>.png` và ghim làm tham chiếu (vidIQ `pinReferenceImage`, AVIS workspace "Chuyện nhà Lan & Hùng").

## 2. Mỗi tập: chọn cảnh nào làm AI

Không làm AI toàn bộ tập (quá đắt). Mỗi tập chỉ **3 khoảnh khắc**:

| Khoảnh khắc | Ví dụ | Dạng |
|---|---|---|
| **Câu móc 0–3 giây** | Mẹ chồng đập bàn "Vàng cưới đâu?" | Muse 5 giây, ảnh đầu = khung cảnh + tham chiếu nhân vật |
| **Đỉnh điểm** | Ví ném xuống bàn, nhẫn bị nấu chảy | Muse 5 giây |
| **Khoảnh khắc ấm** | Mẹ chồng ngồi một mình nhìn tấm thẻ | Ảnh tĩnh + chuyển động máy quay trong Remotion (miễn phí) |

Các câu còn lại dùng ảnh tĩnh AI (mỗi tập 6–8 ảnh) hoặc cảnh chibi sẵn có.

**Chi phí ước tính mỗi tập:** 2 clip Muse 5 giây (130 credit vidIQ) + 6 ảnh (72 credit vidIQ hoặc ≈ 1,2 USD AVIS).

## 3. Mẫu prompt

**Ảnh cảnh (9:16):**
```
<STYLE LOCK>. <LOCK nhân vật 1>. <LOCK nhân vật 2>. Scene: <bối cảnh cố định>. Action: <một hành động>. Emotion: <một cảm xúc>. Camera: <medium shot / close-up>, vertical 9:16 composition, space at top for a title banner and at bottom for subtitles.
```

**Video Muse (từ ảnh cảnh):**
```
startFrameUrl = ảnh cảnh; ingredients = ảnh casting của nhân vật xuất hiện.
prompt: "<nhân vật> <một hành động rõ>, <chuyển động máy quay chậm>, keep faces and clothes exactly as the reference, warm cinematic lighting, no text."
voiceover: off_not_suited (giọng ITERA ghép sau), duration 5, aspectRatio 9:16.
```
Âm thanh gốc của Muse chỉ giữ tiếng động (cạch, rầm); tắt tiếng nói khi ghép.

## 4. Ghép vào Remotion

- Đặt clip/ảnh vào `remotion/public/ai/<tap>/<cau>.mp4|png`.
- Trong `SEQ` của tập dùng shot `ai:<file>` (OffthreadVideo hoặc Img với chuyển động Ken Burns), vẫn giữ băng tiêu đề, phụ đề, thẻ bài học, màn kết.
- Render như cũ, rồi `scripts/cut_short.py` ra bản 60–90 giây.

## 5. Kiểm tra trước khi đăng

- Mặt, tóc, quần áo khớp ảnh casting ở mọi cảnh.
- Không chữ lạ, không logo, không tay chân dị dạng (tạo lại cảnh lỗi).
- Chân video giữ: "Câu chuyện minh hoạ · Voice by ITERA · hình và giọng tạo bằng AI".


---

## 6. Bản 2: hoạt hình AI cho drama gia đình (cập nhật 02/01/2027)

### 6.1 Chọn hướng hình
Kênh có 3 lớp hình, chọn theo ngân sách từng tập:

| Lớp | Dùng cho | Chi phí |
|---|---|---|
| **Chibi vẽ code** (bộ Mùa 1) | Toàn bộ tập thường ngày | 0 |
| **Ảnh tĩnh hoạt hình AI** | 6–8 cảnh then chốt mỗi tập (mở đầu, cú lật, đỉnh điểm, kết ấm) | AVIS ≈ 0,20 USD/ảnh · vidIQ 12 credit/ảnh |
| **Clip Muse Video 2** | 1–2 khoảnh khắc đắt nhất (câu móc, đỉnh điểm) | 65 credit vidIQ / 5 giây |

### 6.2 STYLE LOCK hoạt hình (chọn một sau casting)
- **H1 · 3D hoạt hình phim:** `premium 3D animated feature film style, soft subsurface skin, expressive but natural faces, warm cinematic lighting, modern Vietnamese home, clean and trustworthy look, no text, no logo`
- **H2 · 2D anime mềm:** `soft 2D anime drama style, clean thin lineart, gentle cel shading, warm pastel palette, expressive eyes, modern Vietnamese home, clean and trustworthy look, no text, no logo`
- **H3 · Chibi 3D dễ thương:** `cute chibi 3D style, big heads, small bodies, glossy eyes, soft clay-like materials, warm lighting, modern Vietnamese home, no text, no logo`

LOCK từng nhân vật giữ nguyên ở `cast/CHARACTER_BIBLE.md` (trang phục Mùa 1: Lan blazer và váy đỏ rượu; Hùng kính tròn vàng, sơ mi xanh nhạt, gile xanh than; bà Hạnh búi vừa, cardigan tím mận, ngọc trai; ông Phúc tóc bạc, kính chữ nhật, áo len nâu; bé Na váy trắng, nơ đỏ).

### 6.3 Casting hoạt hình (mỗi mùa một lần)
1. **Vòng 1 (3 ảnh):** mỗi STYLE LOCK một ảnh dàn 4 người (Lan, Hùng, bà Hạnh, ông Phúc) → chọn hướng.
2. **Vòng 2 (4 ảnh):** 2 phương án Lan + 2 phương án Hùng theo hướng đã chọn → chọn gương mặt.
3. **Vòng 3 (9 ảnh):** bảng nhân vật cho 9 vai còn lại, dùng ảnh Lan/Hùng đã chọn làm tham chiếu để cùng nét vẽ.
4. Lưu vào `remotion/public/cast/ai2/<nhan_vat>.png`, ghim trong AVIS workspace "Chuyện nhà Lan & Hùng".

### 6.4 "Giao diện uy tín" cho mỗi tập
- Băng tiêu đề 2 dòng trên cùng, chữ trắng trên nền tối, dòng 2 là cú lật (màu vàng).
- Nhãn người nói nhỏ ngay trên phụ đề; phụ đề 1 dòng, tô vàng từ khoá.
- Chân video: "Câu chuyện minh hoạ · Voice by ITERA · hình và giọng tạo bằng AI".
- Thẻ bài học + ô A/B ở cuối, màn kết có logo nhà mái đỏ (`Signature.tsx`).
- Khung 9:16, chừa 220 px trên cho tiêu đề và 420 px dưới cho phụ đề khi tạo ảnh AI.

### 6.5 Giọng Mùa 1 (đã chốt)
Lan/người kể: Thảo Võ · Hùng: Minh Sơn · bà Hạnh: An (pitch 0,93) · ông Phúc: Trung Caha (pitch 0,97) · bé Na: An Nhiên (pitch 1,18) · cô Út: Nhuan Nguyen · Giang: Vinh. Tốc độ chung 1,1.

### 6.6 Quy trình một tập có AI
1. Viết kịch bản → tạo giọng (`make_explainer.py --skip-render`) → xem thời lượng từng câu.
2. Chọn 6–8 câu then chốt, viết prompt ảnh theo mẫu §3 với STYLE LOCK đã chọn + ảnh casting làm tham chiếu.
3. Báo giá (AVIS `avis_estimate` / vidIQ) → chờ đồng ý → tạo.
4. Chọn 1–2 ảnh làm khung đầu cho Muse (báo giá, gửi `expectedCredits`).
5. Đặt file vào `remotion/public/ai/<tap>/`, thêm shot `ai:<file>` vào `SEQ`; các câu còn lại dùng chibi.
6. Render → kiểm tra §5 → xuất bản.
