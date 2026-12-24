"""python3 assets/getit_tt2/build.py, from casting_vi/itera_kit: new opening line + lines s1..s6 of the first TikTok tutorial.
Clause times of s0 come from its pauses (silencedetect): re-measure them if it is generated again."""
import json, shutil, subprocess as sp
P = [("Thấy video TikTok hay,", .189, 1.469), ("mà không biết tải về sao?", 1.744, 2.9), ("Chỉ cần dán link là xong,", 3.495, 4.711), ("miễn phí luôn nha!", 4.954, 5.88)]
a, b = P[0][1] - .06, 5.96
sp.run(["ffmpeg", "-y", "-v", "error", "-i", "assets/getit_tt2/s0.mp3", "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "public/getit_tt2/s0.wav"], check=True)
words, cues = [], []
for txt, s, e in P:
    ws = txt.split(); t = s - a; d = (e - s) / len(ws); cues.append({"t": txt, "s": round(t, 3)})
    for w in ws: words.append({"t": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d
for x, y in zip(cues, cues[1:] + [{"s": round(b - a, 3)}]): x["e"] = y["s"]
D = {"s0": {"dur": round(b - a, 3), "words": words, "cues": cues}}
for k, v in json.load(open("src/getit.data.json")).items():
    if k == "s0": continue
    w = []
    for x in v["words"]:
        if x["t"].startswith("It") and w and w[-1]["t"] == "Get": w[-1] = {"t": "Get" + x["t"], "s": w[-1]["s"], "e": x["e"]}
        else: w.append(x)
    D[k] = {**v, "words": w}; shutil.copy(f"public/getit/{k}.wav", f"public/getit_tt2/{k}.wav")
json.dump(D, open("src/getit_tt2.data.json", "w"), ensure_ascii=False, indent=1)
