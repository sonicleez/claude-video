"""python3 assets/itera_capcut/build.py, from casting_vi/itera_kit after gen.py + prep.py -> public/itera_capcut/*.wav + src/itera_capcut.data.json
demo = the user's own ITERA voice, cut from the earlier screen recording (public/itera_night/demo.wav). Also needed: public/itera_capcut/gym.mp4 (preview area of the CapCut recording, played forward and back)."""
import json, subprocess as sp
A = "assets/itera_capcut/"
P = {"h0": [("Quay video xong rồi,", .197, 1.358), ("mà ngại thu âm giọng mình hả?", 1.85, 3.299)],
     "h1": [("Để ITERA đọc cho,", .155, 1.364), ("rồi gắn thẳng vào CapCut!", 1.852, 3.355)],
     "f0": [("Tài khoản mới được tặng credit dùng thử,", .162, 2.272), ("nên làm thử khỏi tốn phí.", 2.76, 4.265)],
     "a0": [("Bước một,", .164, .611), ("tạo giọng.", 1.037, 1.554), ("Trong ITERA, mở menu,", 2.132, 3.925), ("chọn Chuyển văn bản thành giọng nói.", 4.124, 5.773)],
     "a1": [("Dán lời của bạn vào,", .158, 1.37), ("rồi bấm Tạo giọng nói.", 1.866, 3.157)],
     "b0": [("Bước hai,", .154, .685), ("tải về.", 1.098, 1.645), ("Mở Lịch sử,", 2.406, 3.127), ("bấm nút tải,", 3.462, 4.231), ("chọn Tải xuống âm thanh.", 4.625, 5.686)],
     "b1": [("Máy hỏi thì bấm Tải về.", .166, 1.592), ("Nhớ tải liền,", 2.322, 3.031), ("vì file tự xóa sau 24 giờ.", 3.529, 5.539)],
     "c0": [("Bước ba,", .139, .664), ("gắn vào video.", 1.019, 2.031), ("Mở CapCut,", 2.823, 3.475), ("bấm Âm thanh.", 4.004, 4.648)],
     "c1": [("Vào hình thư mục,", .163, .946), ("chọn Thiết bị,", 1.417, 2.19), ("rồi chọn file vừa tải.", 2.575, 3.869)],
     "c2": [("Bấm dấu cộng.", .157, .94), ("Vậy là giọng nằm ngay dưới video.", 1.632, 3.575)],
     "d0": [("Giờ nghe thử nè!", .05, .9)], "demo": None,
     "z0": [("Khỏi thu âm,", .148, .809), ("khỏi ngại giọng!", 1.088, 1.852), ("Lưu lại,", 2.43, 2.924), ("rồi làm thử nha!", 3.182, 3.965)]}
W = json.load(open("assets/itera_night/demo.words.json")); end = next(i for i, w in enumerate(W) if w["t"].startswith("xấu") and i > 20) + 1; W = W[:end]
D = {}
for k, c in P.items():
    src = f"{A}{k}.mp3"
    if k == "demo":
        src = "public/itera_night/demo.wav"; w = [dict(x) for x in W]; w[0]["t"], w[2]["t"], w[7]["t"], w[17]["t"] = "Mệt", "Mệt...", "Vì...", "lưng,"
        g = [(0, 3), (3, 7), (7, 12), (12, 18), (18, len(w))]; c = [(" ".join(x["t"] for x in w[i:j]), w[i]["s"], w[j - 1]["e"]) for i, j in g]
    a, b = max(0, c[0][1] - .06), c[-1][2] + .09; d = b - a; words, cues = [], []
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={d - .05}:d=0.05,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", f"public/itera_capcut/{k}.wav"], check=True)
    for i, (t, s, e) in enumerate(c):
        cues.append({"t": t, "s": round(s - a, 3), "e": round((c[i + 1][1] if i + 1 < len(c) else b) - a, 3)}); x = t.split(); n = (e - s) / len(x)
        if k != "demo": words += [{"t": y, "s": round(s - a + j * n, 3), "e": round(s - a + (j + 1) * n, 3)} for j, y in enumerate(x)]
    if k == "demo": words = [{"t": x["t"], "s": round(x["s"] - a, 3), "e": round(x["e"] - a, 3)} for x in w]
    D[k] = {"dur": round(d, 3), "words": words, "cues": cues}
json.dump(D, open("src/itera_capcut.data.json", "w"), ensure_ascii=False)
