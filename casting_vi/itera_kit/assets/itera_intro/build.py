"""python3 assets/itera_intro/build.py, from casting_vi/itera_kit after gen.py -> public/itera_intro/*.wav + src/itera_intro.data.json.
Clause times come from the pauses in each clip (silencedetect): re-measure them if a line is generated again."""
import json, subprocess as sp
A = "assets/itera_intro/"
CLIPS = {  # clip: [(caption, start, end)]; "+" continues the previous caption
 "n0": [("Làm có một video ngắn,", .176, 1.432), ("mà ngồi thu âm cả tiếng đồng hồ?", 1.799, 3.549)],
 "n1": [("Nói vấp,", .166, .503), ("+thu lại.", 1.021, 1.498), ("Xe chạy ồn,", 2.015, 2.75), ("+thu lại.", 3.02, 3.502), ("Rồi lại,", 4.07, 4.484), ("+thu lại nữa!", 4.711, 5.337)],
 "n2": [("Thôi khỏi!", .152, .617), ("Mở ITERA lên,", 1.083, 1.94), ("dán kịch bản,", 2.209, 2.954), ("chọn giọng,", 3.202, 3.74), ("bấm tạo.", 3.967, 4.497), ("Xong!", 4.869, 5.173)],
 "n3": [("Muốn giọng cười?", .159, 1.04)], "v3": [("Ha ha ha!", .02, .714), ("+Trời ơi,", .963, 1.586), ("+có liền!", 1.778, 2.412)],
 "n4": [("Hay muốn thì thầm?", .166, 1.183)], "v4": [("Suỵt...", .203, .582), ("+có luôn nè.", 1.044, 1.703)],
 "n5": [("Muốn khóc?", .154, .548)], "v5": [("Hu hu...", .104, .876), ("+cũng có nữa...", 1.267, 2.125)],
 "n6": [("Làm tóm tắt phim hả?", .162, 1.372), ("Thả file phụ đề vào,", 1.993, 3.109), ("ITERA đọc thành giọng nói luôn.", 3.527, 5.064)],
 "n7": [("Khỏi cài phần mềm,", .16, 1.245), ("chạy ngay trên trình duyệt.", 1.638, 2.792)],
 "n8": [("Mà thích nhất là,", .164, 1.102), ("bắt đầu miễn phí!", 1.47, 2.327), ("Vào ITERA,", 2.914, 3.557), ("+thử liền nha!", 3.76, 4.395)],
}
D = {}
for n, parts in CLIPS.items():
    a, b = max(0, parts[0][1] - .05), parts[-1][2] + .08
    vol = -17 if n == "v4" else -15.5
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", f"{A}{n}.mp3", "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,loudnorm=I={vol}:TP=-1.5:LRA=11,apad=pad_dur=0.05", "-ar", "48000", f"public/itera_intro/{n}.wav"], check=True)
    words, cues = [], []
    for txt, s, e in parts:
        ws = txt.lstrip("+").split(); t = s - a
        if txt[0] == "+": cues[-1]["t"] += " " + txt[1:]
        else: cues.append({"t": txt, "s": round(t, 3)})
        d = (e - s) / len(ws)
        for w in ws: words.append({"t": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d
    for x, y in zip(cues, cues[1:]): x["e"] = y["s"]
    cues[-1]["e"] = round(b - a, 3); D[n] = {"dur": round(b - a, 3), "words": words, "cues": cues}
json.dump(D, open("src/itera_intro.data.json", "w"), ensure_ascii=False, indent=1); print(sum(v["dur"] for v in D.values()))
