"""python3 assets/itera_night/build.py, from casting_vi/itera_kit after gen.py:
assets/itera_night/a*.mp3 -> public/itera_night/a*.wav + src/itera_night.data.json.
Clause times were read from the pauses in each clip (silencedetect): re-measure them if a line is generated again.
The demo clip (user's screen recording) uses word times from STT."""
import json, subprocess as sp
A = "assets/itera_night/"
# clip: [(caption text, start, end)]; a caption starting with "+" continues the previous one
CLIPS = {
 "a0": [("11 giờ đêm rồi,", .146, 1.322), ("mà vẫn còn ngồi thu âm...", 1.784, 3.318)],
 "a1": [("Nói vấp rồi,", .188, .824), ("+thu lại!", 1.10, 1.566), ("Chó sủa nữa,", 2.139, 2.844), ("+lại thu lại!", 3.085, 3.72)],
 "a2": [("Thôi,", .175, .442), ("+để ITERA đọc cho!", .727, 1.743), ("Dán kịch bản vào,", 2.443, 3.435), ("rồi bấm tạo giọng nói.", 3.722, 4.925)],
 "a3": [("Nghe thử nè!", .11, .736)],
 "a4": [("Kể chuyện đêm khuya nè!", .188, 1.265), ("Bán hàng nè!", 1.769, 2.479), ("Làm podcast,", 2.939, 3.745), ("+cũng được luôn!", 3.973, 4.596)],
 "a5": [("Làm hội thoại,", .158, .987), ("đổi phụ đề thành giọng nói,", 1.313, 2.776), ("lồng tiếng,", 2.995, 3.62), ("nhân bản giọng,", 3.87, 4.598), ("có đủ hết!", 4.867, 5.387)],
 "a6": [("Rồi,", .149, .36), ("+đi ngủ sớm thôi!", .732, 1.478), ("Vào ITERA,", 1.904, 2.629), ("bấm bắt đầu miễn phí nha.", 2.934, 4.109)],
}
DEMO = ["Mệt không? Mệt!", "Vậy sao không nghỉ?", "Vì... một ngày nào đó", "người ta nói xấu sau lưng,", "chứ không thể nói lưng mình xấu.", "Lên nhạc!"]
def pack(cues, words, dur):
    for a, b in zip(cues, cues[1:]): a["e"] = b["s"]
    cues[-1]["e"] = round(dur, 3); return {"dur": round(dur, 3), "words": words, "cues": cues}
D = {}
for n, parts in CLIPS.items():
    a, b = max(0, parts[0][1] - .06), parts[-1][2] + .08
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", f"{A}{n}.mp3", "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,loudnorm=I=-16:TP=-1.5:LRA=11,apad=pad_dur=0.05", "-ar", "48000", f"public/itera_night/{n}.wav"], check=True)
    words, cues = [], []
    for txt, s, e in parts:
        ws = txt.lstrip("+").split(); t = s - a
        if txt[0] == "+": cues[-1]["t"] += " " + txt[1:]
        else: cues.append({"t": txt, "s": round(t, 3)})
        for w in ws: d = (e - s) / len(ws); words.append({"t": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d
    D[n] = pack(cues, words, b - a)
    if n == "a3":
        stt = json.load(open(f"{A}demo.words.json"))[:27]; ws = [w for l in DEMO for w in l.split()]; assert len(ws) == len(stt)
        W = [{"t": w, "s": round(max(0, x["s"] - .85), 3), "e": round(max(0, x["e"] - .85), 3)} for w, x in zip(ws, stt)]; C, k = [], 0
        for l in DEMO: C.append({"t": l, "s": W[k]["s"]}); k += len(l.split())
        D["demo"] = pack(C, W, 8.93)
json.dump(D, open("src/itera_night.data.json", "w"), ensure_ascii=False, indent=1)
print(sum(v["dur"] for v in D.values()))
