"""python3 assets/itera_claude/build.py, from casting_vi/itera_kit after gen.py + prep.py -> public/itera_claude/*.wav + src/itera_claude.data.json
Clause times come from the pauses in each clip. PAD = silence before a clip (Claude "working" before the sample plays)."""
import json, subprocess as sp
A = "assets/itera_claude/"; PAD = {"r1": 1.5}
P = {"h0": [("Muốn Claude tự tạo giọng đọc cho bạn?", .161, 1.92), ("Nối với ITERA,", 2.643, 3.546), ("chỉ bốn bước thôi.", 3.947, 4.743)],
     "h1": [("Không cần biết lập trình,", .157, 1.353), ("cũng không cần cài gì thêm.", 1.859, 3.221)],
     "a0": [("Bước một,", .147, .554), ("sao chép địa chỉ.", .835, 1.892), ("Trong ITERA,", 2.699, 3.458), ("mở menu,", 3.651, 4.377), ("bấm Tài liệu API.", 4.576, 5.911)],
     "a1": [("Tìm phần kết nối trợ lý AI,", .16, 1.805), ("chọn thẻ Claude,", 2.463, 3.268), ("rồi bấm nút sao chép.", 3.74, 4.7)],
     "b0": [("Bước hai,", .123, .608), ("thêm vào Claude.", 1.04, 1.925), ("Mở Claude trên trình duyệt,", 2.747, 4.05), ("vào trang kết nối.", 4.574, 5.471)],
     "b1": [("Bấm nút thêm,", .155, .915), ("rồi chọn dòng", 1.462, 2.231), ("thêm kết nối tùy chỉnh.", 2.579, 3.885)],
     "b2": [("Dán địa chỉ vừa chép vào,", .164, 1.667), ("bấm tiếp tục,", 2.117, 2.698), ("rồi bấm thêm lần nữa.", 3.331, 4.431)],
     "c0": [("Bước ba,", .146, .635), ("đăng nhập.", .973, 1.33), ("Bấm kết nối,", 2.091, 2.81), ("đăng nhập ITERA,", 3.123, 4.133), ("rồi bấm cho phép.", 4.497, 5.242)],
     "c1": [("Không cần dán mã khóa nào hết.", .146, 1.801), ("Muốn ngắt lúc nào cũng được.", 2.496, 3.757)],
     "d0": [("Bước bốn,", .147, .67), ("dùng thử.", 1.073, 1.698), ("Mở cuộc trò chuyện,", 2.465, 3.418), ("bấm dấu cộng,", 3.709, 4.46), ("rồi bật ITERA lên.", 4.806, 5.862)],
     "d1": [("Xong thì cứ nhắn như nói chuyện bình thường.", .167, 2.101), ("Ví dụ nè!", 2.8, 3.424)],
     "u1": [("Claude ơi, đọc giúp mình câu chào khách, giọng nữ vui vẻ nha!", .146, 3.191)],
     "r1": [("Shop mở cửa rồi!", .138, 1.163), ("Mời cả nhà ghé chơi nha!", 1.349, 2.714)],
     "e1": [("Claude có xin phép,", .194, 1.123), ("thì đọc kỹ rồi hãy đồng ý.", 1.563, 3.021), ("Mỗi lần tạo giọng,", 3.677, 4.59), ("sẽ trừ credit ITERA của bạn.", 4.779, 6.526)],
     "e2": [("Còn gói Claude miễn phí,", .169, 1.446), ("thì chỉ thêm được một kết nối tùy chỉnh thôi nha.", 1.816, 4.2)],
     "z0": [("Vậy là xong rồi đó!", .132, .918), ("Lưu video này lại,", 1.496, 2.561), ("rồi làm theo từng bước nha!", 2.948, 4.114)]}
D = {}
for k, c in P.items():
    a, b = max(0, c[0][1] - .06), c[-1][2] + .09; d = b - a; pad = PAD.get(k, 0); a -= pad; words, cues = [], []
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", f"{A}{k}.mp3", "-af", f"atrim={a + pad}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={d - .05}:d=0.05,loudnorm=I=-16:TP=-1.5:LRA=11,adelay={round(pad * 1000)}:all=1", "-ar", "48000", "-ac", "1", f"public/itera_claude/{k}.wav"], check=True)
    for i, (t, s, e) in enumerate(c):
        cues.append({"t": t, "s": round(s - a, 3), "e": round((c[i + 1][1] if i + 1 < len(c) else b) - a, 3)}); w = t.split(); n = (e - s) / len(w)
        words += [{"t": x, "s": round(s - a + j * n, 3), "e": round(s - a + (j + 1) * n, 3)} for j, x in enumerate(w)]
    D[k] = {"dur": round(d + pad, 3), "words": words, "cues": cues}
json.dump(D, open("src/itera_claude.data.json", "w"), ensure_ascii=False)
