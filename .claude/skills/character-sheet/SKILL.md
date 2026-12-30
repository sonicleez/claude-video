---
name: character-sheet
description: Tạo character sheet 3 khung ảnh thật (chân dung chéo, thân trước không đầu, thân sau) giữ đúng một khuôn mặt, đèn flash trực diện trên tường than. Dùng khi người dùng muốn character sheet, bảng nhân vật, hoặc khóa nhân dạng trước khi làm video.
---
# Character sheet 3 khung
Prompt mẫu do người dùng cung cấp (30/12/2026): giữ nguyên văn, chỉ thay phần trong `<...>` bằng những gì thấy rõ trong ảnh.
1. **Ảnh nền (image 1)**: toàn thân, đúng ánh sáng flash và tường than như prompt tả. Nếu ảnh nhân vật đang ở bối cảnh khác, tạo ảnh nền trước từ ảnh gốc và soi lại khuôn mặt.
2. **Sheet**: `cd casting_vi/itera_kit && python3 assets/songni/muse.py image out.webp "<prompt>" --size 16:9 --ref nen.jpg goc.jpg` (ảnh nền là image 1, ảnh gốc thêm sau để giữ mặt).
3. **Kiểm tra**: đúng 3 khung, chỉ 1 khuôn mặt, khung 2 cắt gọn ở cổ, khung 3 thấy gáy, trang phục giống nhau, không chữ. Sai thì tạo lại.

## Prompt
```
Photorealistic character reference sheet of the exact same <character> shown in image 1. Keep <her/his/its> identity exactly: <every identity feature visible in the final photo: face, eyes, scars, nose, mouth, ears, tusks or horns, head shape, hair or fur colours, hairstyle or topknot>.
Keep the lighting and setting of image 1 exactly in every panel: one hard direct on-camera flash from just right of the lens, flat bright frontal light on the figure, a crisp dark shadow of the figure on the matte near-black charcoal wall behind and to the left, the worn dusty grey concrete floor lit in a pool around the feet, fast falloff to near black at the edges and top of each panel, small hard specular highlights only on wet or polished surfaces, no rim light, no fill light, slight sensor noise, natural unsaturated colours. Do not change it into a studio, do not add soft light or a seamless backdrop.
Exactly three vertical panels in one horizontal row, left to right, with only 2 vertical dividers: 1) the only face in the sheet: one large head-and-shoulders close-up portrait in a slight three-quarter view, head turned about 30 degrees from the camera, both eyes visible, neutral expression; 2) headless full-body front view: standing straight, arms relaxed at sides, the figure from the neck down to the feet, the head removed completely - no face, no hair, no partial head, the frame cut cleanly at the neck; 3) full-body back view, same pose, the complete figure from behind including the back of <her/his/its> head and <hair, fur, fins, topknot>, no face visible. No 4th panel, no smile version, no extra close-up.
Outfit identical in both full-body views: <the full costume or covering, piece by piece, in exact materials, colours and wear, down to the feet>. <One accent> is the only bright colour.
Consistent scale and proportions between views, sharp detail, real materials, only one face close-up, clean layout, no text, no labels.
```
