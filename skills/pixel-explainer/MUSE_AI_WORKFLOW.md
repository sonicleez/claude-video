# Quy trình tạo ảnh và video AI (Muse Video 2) cho Chuyện nhà Lan & Hùng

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
