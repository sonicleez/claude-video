"""python3 assets/itera_api/build.py, from casting_vi/itera_kit after gen.py -> public/itera_api/*.wav + src/itera_api.data.json
Needs public/itera_api/{menu,chat,docs,home}.jpg (923x2000; menu + chat come from itera_claude/prep.py, docs = top of the public ITERA docs page).
PAD = silence before a clip, TAIL = silence after it (time to read the screen). SRC = clip cut from another recording."""
import json, subprocess as sp
A = "assets/itera_api/"; PAD = {"s1": 1.7}; TAIL = {"b1": 2.4, "b2": 1, "s3": .5}; SRC = {"c9": "c0"}
P = {"h0": [("Chỉ vài tấm hình,", .164, .966), ("là có ngay một video kể chuyện.", 1.344, 3.11), ("Làm trên app Claude luôn nha!", 3.869, 5.03)],
     "h1": [("Trước hết,", .199, .534), ("nối ITERA với Claude bằng khóa API.", .764, 3.56)],
     "a0": [("Bước một,", .148, .552), ("lấy khóa.", .921, 1.514), ("Đăng nhập ITERA,", 2.16, 3.133), ("mở Tài liệu API,", 3.434, 4.613), ("rồi bấm nút sao chép.", 5.052, 6.027)],
     "a1": [("Khóa này giống chìa khóa nhà.", .167, 1.78), ("Đừng gửi cho ai,", 2.518, 3.419), ("cũng đừng dán vào khung chat.", 3.902, 5.236)],
     "b0": [("Bước hai,", .146, .598), ("dán khóa thẳng vào app Claude luôn.", 1.047, 2.667), ("Khỏi cần vào cài đặt!", 3.041, 4.023)],
     "c0": [("Mở app Claude,", 1.016, 1.854), ("bấm vào thẻ Code,", 2.16, 3.01), ("rồi tạo phiên mới.", 3.406, 4.296)],
     "b1": [("Nhắn Claude nối ITERA giúp mình.", .163, 2.038), ("Claude sẽ hiện ra một ô để dán khóa.", 2.812, 4.947)],
     "b2": [("Dán khóa vào ô đó,", .172, 1.249), ("bấm lưu,", 1.597, 2.033), ("là xong!", 2.283, 2.705)],
     "c9": [("Bước ba,", .139, .706)],
     "c1": [("Bấm dấu cộng,", .162, .953), ("gửi vài tấm hình,", 1.225, 2.199), ("rồi nhắn một câu thôi.", 2.581, 3.629)],
     "u1": [("Dựng ba hình này thành chuyện vui,", .05, 1.7), ("lồng tiếng ITERA giúp mình nha!", 1.858, 3.389)],
     "s1": [("Tối qua, mình chiên một con cá...", .177, 2.335), ("thơm nức mũi!", 2.455, 3.3)], "s2": [("Vừa quay đi lấy chén...", .134, 1.351), ("ủa, cá đâu rồi?", 1.742, 2.969)],
     "s3": [("Còn con mèo hả?", .174, 1.133), ("Nó ngủ ngoan lắm...", 1.43, 2.405), ("mà mép dính đầy mỡ!", 2.646, 4.038)],
     "e1": [("Đó, có hình, có giọng,", .15, 1.914), ("thành video rồi!", 2.19, 2.998)],
     "e2": [("Cách này cần gói Claude trả phí.", .154, 2.122), ("Mỗi lần tạo giọng,", 2.827, 3.762), ("sẽ trừ credit ITERA của bạn.", 3.949, 5.732)],
     "z0": [("Lưu video này lại,", .179, 1.251), ("rồi thử với hình của bạn nha!", 1.647, 3.021)]}
D = {}
for k, c in P.items():
    a, b = max(0, c[0][1] - .06), c[-1][2] + .09; d = b - a; pad = PAD.get(k, 0); a -= pad; words, cues = [], []
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", f"{A}{SRC.get(k, k)}.mp3", "-af", f"atrim={a + pad}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={d - .05}:d=0.05,loudnorm=I=-16:TP=-1.5:LRA=11,adelay={round(pad * 1000)}:all=1", "-ar", "48000", "-ac", "1", f"public/itera_api/{k}.wav"], check=True)
    for i, (t, s, e) in enumerate(c):
        cues.append({"t": t, "s": round(s - a, 3), "e": round((c[i + 1][1] if i + 1 < len(c) else b) - a, 3)}); w = t.split(); n = (e - s) / len(w)
        words += [{"t": x, "s": round(s - a + j * n, 3), "e": round(s - a + (j + 1) * n, 3)} for j, x in enumerate(w)]
    D[k] = {"dur": round(d + pad + TAIL.get(k, 0), 3), "words": words, "cues": cues}
json.dump(D, open("src/itera_api.data.json", "w"), ensure_ascii=False)
