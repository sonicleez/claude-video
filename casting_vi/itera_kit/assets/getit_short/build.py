"""python3 assets/getit_short/build.py, from casting_vi/itera_kit after gen.py + prep.py -> public/getit_short/*.wav + src/getit_short.data.json
Clause times come from the pauses in each clip; re-measure them if a clip is regenerated."""
import json, subprocess as sp
P = {"s0": [("Tải clip từ YouTube Shorts về máy,", .175, 2.067), ("chỉ bốn bước thôi!", 2.519, 3.358)],
     "s1": [("Bước một.", .165, .546), ("Bấm chia sẻ,", 1.379, 2.314), ("rồi chọn sao chép liên kết.", 2.62, 3.965)],
     "s2": [("Bước hai.", .134, .595), ("Mở GetIt,", 1.264, 2.41), ("bấm nút dán.", 2.709, 3.398)],
     "s3": [("Bước ba.", .136, .636), ("Chọn chất lượng,", 1.585, 2.371), ("rồi bấm lấy link.", 2.698, 3.534)],
     "s4": [("Bước bốn.", .145, .649), ("Bấm tải file của tôi.", 1.322, 2.547)],
     "s5": [("Clip nằm trong bản tải về.", .186, 1.626), ("Mở ra,", 2.458, 3.123), ("bấm chia sẻ,", 3.354, 4.291), ("chọn lưu video là xong.", 4.605, 5.924)],
     "s6": [("Nhớ chỉ tải clip của mình,", .178, 1.623), ("hoặc clip được phép dùng nha!", 2.063, 3.442)]}
D = {}
for k, c in P.items():
    a, b = max(0, c[0][1] - .06), c[-1][2] + .08; d = b - a; words, cues = [], []
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", f"assets/getit_short/{k}.mp3", "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={d - .04}:d=0.04,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", f"public/getit_short/{k}.wav"], check=True)
    for i, (t, s, e) in enumerate(c):
        cues.append({"t": t, "s": round(s - a, 3), "e": round((c[i + 1][1] if i + 1 < len(c) else b) - a, 3)}); w = t.split(); n = (e - s) / len(w)
        words += [{"t": x, "s": round(s - a + j * n, 3), "e": round(s - a + (j + 1) * n, 3)} for j, x in enumerate(w)]
    D[k] = {"dur": round(d, 3), "words": words, "cues": cues}
json.dump(D, open("src/getit_short.data.json", "w"), ensure_ascii=False)
