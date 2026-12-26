"""python3 assets/getit_short/build.py, from casting_vi/itera_kit after gen.py + prep.py -> public/getit_short/*.wav + src/getit_short.data.json
Clause times come from the pauses in each clip; re-measure them if a clip is regenerated."""
import json, subprocess as sp
P = {"s0": [("Tải clip từ YouTube Shorts về máy,", .175, 2.067), ("chỉ bốn bước thôi!", 2.519, 3.358)],
     "x0": [("Khỏi cài ứng dụng,", .149, 1.199), ("làm ngay trên điện thoại luôn.", 1.586, 2.928)],
     "s1": [("Bước một.", .165, .546), ("Bấm chia sẻ,", 1.379, 2.314), ("rồi chọn sao chép liên kết.", 2.62, 3.965)],
     "x1": [("Không thấy nút chia sẻ hả?", .157, 1.349), ("Nhìn bên phải video,", 2.091, 3.081), ("có hình mũi tên đó.", 3.486, 4.284)],
     "y2": [("Bước hai.", .15, .607), ("Mở GetIt,", 1.519, 2.155), ("chạm vào chữ dán,", 2.489, 3.407), ("link sẽ hiện ra.", 3.633, 4.571), ("Điện thoại có hỏi,", 5.231, 6.062), ("thì cứ cho phép dán.", 6.33, 7.259)],
     "y3": [("Bước ba.", .159, .722), ("Chọn chất lượng.", 1.475, 2.261), ("Muốn nét,", 2.906, 3.487), ("chọn 1080p.", 3.858, 5.249), ("Muốn nhẹ máy,", 5.777, 6.526), ("chọn 720p.", 6.785, 7.881)],
     "x4": [("Chỉ cần lấy tiếng?", .167, .822), ("Bấm qua âm thanh.", 1.664, 2.446), ("Xong rồi thì bấm lấy link.", 3.061, 4.636)],
     "s4": [("Bước bốn.", .145, .649), ("Bấm tải file của tôi.", 1.322, 2.547)],
     "x5": [("Link chỉ giữ khoảng ba giờ thôi,", .144, 1.781), ("nên tải liền cho chắc nha.", 2.217, 3.483)],
     "s5": [("Clip nằm trong bản tải về.", .186, 1.626), ("Mở ra,", 2.458, 3.123), ("bấm chia sẻ,", 3.354, 4.291), ("chọn lưu video là xong.", 4.605, 5.924)],
     "x6": [("Vậy là clip nằm gọn trong thư viện ảnh,", .126, 2.26), ("mở xem không cần mạng.", 2.586, 3.82)],
     "x7": [("Nhắc lại nè.", .155, .675), ("Sao chép,", 1.077, 1.602), ("dán,", 2.043, 2.461), ("lấy link,", 2.675, 3.226), ("tải file.", 3.454, 3.94)],
     "s6": [("Nhớ chỉ tải clip của mình,", .178, 1.623), ("hoặc clip được phép dùng nha!", 2.063, 3.442)],
     "x8": [("Lưu video này lại,", .165, 1.317), ("lúc cần thì mở ra làm theo nha!", 1.555, 3.18)]}
D = {}
for k, c in P.items():
    a, b = max(0, c[0][1] - .06), c[-1][2] + .08; d = b - a; words, cues = [], []
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", f"assets/getit_short/{k}.mp3", "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={d - .04}:d=0.04,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", f"public/getit_short/{k}.wav"], check=True)
    for i, (t, s, e) in enumerate(c):
        cues.append({"t": t, "s": round(s - a, 3), "e": round((c[i + 1][1] if i + 1 < len(c) else b) - a, 3)}); w = t.split(); n = (e - s) / len(w)
        words += [{"t": x, "s": round(s - a + j * n, 3), "e": round(s - a + (j + 1) * n, 3)} for j, x in enumerate(w)]
    D[k] = {"dur": round(d, 3), "words": words, "cues": cues}
json.dump(D, open("src/getit_short.data.json", "w"), ensure_ascii=False)
