"""python3 assets/itera_start/build.py <screen-recording.mp4>, from casting_vi/itera_kit after gen.py -> public/itera_start/*.wav + src/itera_start.data.json
Clause times come from the pauses (silencedetect): re-measure them if a line is generated again. `demo` = real result in the user's recording."""
import json, subprocess as sp, sys
P = {
 "s0": [("Lần đầu dùng ITERA?", .144, 1.293), ("Chỉ hai bước,", 1.89, 2.551), ("là có giọng đọc ngay!", 2.762, 3.692)],
 "s1": [("Bước một,", .155, .547), ("đăng nhập.", .889, 1.243), ("Mở trang ITERA,", 1.957, 2.972), ("bấm bắt đầu miễn phí.", 3.364, 4.534)],
 "s2": [("Tích ô đồng ý,", .152, .951), ("rồi bấm đăng nhập với Google.", 1.308, 2.762), ("Vậy là vào được rồi!", 3.384, 4.204)],
 "s3": [("Bước hai,", .149, .644), ("tạo giọng.", 1.051, 1.546), ("Dán chữ vào đây,", 2.448, 3.313), ("chọn giọng mình thích,", 3.744, 4.522), ("rồi bấm tạo giọng nói.", 5.033, 6.267)],
 "s4": [("Đợi một xíu,", .162, .884), ("rồi bấm nghe thử nha.", 1.327, 2.325)],
 "demo": [("Mệt không?", .9, 1.6), ("Mệt!", 1.66, 2.1), ("Vậy sao không nghỉ?", 2.28, 3.36)],
 "s5": [("Ưng rồi thì bấm tải về.", .134, 1.4), ("Nhớ tải liền nha,", 1.903, 2.8), ("sau hai mươi bốn giờ,", 3.196, 4.34), ("file sẽ tự xóa đó!", 4.591, 5.732)],
 "s6": [("Dễ vậy thôi!", .131, .8), ("Lưu video này lại,", 1.394, 2.456), ("để làm theo nha.", 2.732, 3.484)],
}
D = {}
for k, c in P.items():
    a, b = (.75, 3.44) if k == "demo" else (c[0][1] - .06, c[-1][2] + .09)
    src = sys.argv[1] if k == "demo" else f"assets/itera_start/{k}.mp3"
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-vn", "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={b-a-.05}:d=0.05,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", f"public/itera_start/{k}.wav"], check=True)
    words, cues = [], []
    for txt, s, e in c:
        ws = txt.split(); t = s - a; d = (e - s) / len(ws); cues.append({"t": txt, "s": round(t, 3)})
        for w in ws: words.append({"t": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d
    dur = round(b - a, 3)
    for x, y in zip(cues, cues[1:] + [{"s": dur}]): x["e"] = y["s"]
    D[k] = {"dur": dur, "words": words, "cues": cues}
json.dump(D, open("src/itera_start.data.json", "w"), ensure_ascii=False, indent=1)
