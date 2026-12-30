---
name: songni-video
description: Tạo hình ảnh và video cho kênh phong thủy "SongNi Tài Lộc" (chú dê vàng, người dẫn, video dọc 9:16) với Muse AI, giọng MiniMax "Podcast nữ" và Remotion. Dùng khi làm, sửa, dựng lại hoặc gửi video SongNi.
---
# SongNi Tài Lộc
Chạy trong `casting_vi/itera_kit`. Mọi ảnh và video AI đều tạo bằng **Muse** (quyết định của người dùng 30/12/2026), không dùng AVIS.
1. **Kịch bản**: `assets/songni/plan.py` -> `plan.json` (15 ngày x 2 video: mẹo tài lộc và theo tuổi). Không ghi "Ngày x/15" lên hình.
2. **Giọng**: `make.py voice N...`. Tên kênh luôn đọc đủ "Song Ni Tài Lộc".
3. **Nhân vật**: ảnh casting -> người dùng chọn -> dùng chính ảnh đó làm khung đầu cho mọi video để giữ khuôn mặt. Người dẫn là nhân vật hư cấu.
   `python3 assets/songni/muse.py image|video out "prompt" --ref anh.jpg`. Video Muse ra 720p; clip cần tách nền thì đặt nền xanh dương trơn, máy quay khóa cứng, đầu cuối trùng dáng, rồi `key_goat.py`.
   Người dẫn đã chọn: **Thầy Bình** (nam, 63 tuổi, áo dài xám than). Ảnh mẫu ở `public/songni/binh/` (không có trên git): `goc.jpg`, `thay-binh-sheet-3-khung.png`. Làm nhân vật mới thì dùng skill `character-sheet`.
   **Nhép miệng (đã thử 30/12/2026, tiếng ra khớp 100%):** gửi `images` = khung đầu và `audios` = đoạn giọng của từng câu (đệm im lặng cho đủ số giây nguyên, tối thiểu 4), prompt nói rõ "saying exactly the words in @Audio1, lips precisely synchronized, starting immediately", máy quay khóa cứng, chú dê là tượng đứng yên. Mỗi câu một clip, xen kẽ khung trung và khung gần. Dựng bằng composition `NguoiDan` (props thêm `clips: [{src, at, zoom}]`).
   Giọng Thầy Bình trong video mẫu: ElevenLabs "Quang Linh" `sDrt8FFLqGOb0ptnVnpR` (eleven_v3, speed 0.95), chờ người dùng chốt.
4. **Kiểm tra**: xem bảng khung hình của từng clip (mặt, tay, chữ trên dây chuyền) trước khi ghép.
5. **Dựng**: `make.py render N...` -> `out/songni/vNN.mp4`; xem lại hình, tiếng và thời lượng.
Quy tắc: giữ dòng "Quan niệm dân gian, để tham khảo · Giọng đọc và hình bằng AI"; không hứa chắc giàu; không giới thiệu nhân vật AI như chuyên gia có thật; không đăng khi người dùng chưa đồng ý; không commit ảnh nhân vật, giọng, video hay khóa.
