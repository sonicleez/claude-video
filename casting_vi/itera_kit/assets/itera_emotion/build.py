"""python3 assets/itera_emotion/build.py, from casting_vi/itera_kit -> public/itera_emotion/*.wav + src/itera_emotion.data.json
dung.mp3 = the user's own take of the emotion script; dung.words.txt = its word times (whisper), boxes.json = where each word sits on the
923x2000 editor screenshot. n1..n4 = Podcast nữ, clause times from pauses. Re-measure both if the audio changes."""
import json, re, subprocess as sp
import numpy as np
A = "assets/itera_emotion/"; SR = 48000
raw = np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", A + "dung.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
w = [(m[0], float(m[1])) for m in re.findall(r"(\S+)@([\d.]+)", open(A + "dung.words.txt").read())]
times = [.05, .3, .55] + [s for t, s in w[2:]]                    # whisper merges the three "Ê ê ê"
boxes = json.load(open(A + "boxes.json")); toks, tag, i = [], None, 0
for b in boxes:
    if b["t"].startswith("[") or tag:
        tag = tag or []; tag.append(b)
        if b["t"].endswith("]"): toks.append({"tag": " ".join(x["t"] for x in tag), "b": tag, "i": i}); tag = None
    else: toks.append({"t": b["t"], "b": [b], "s": times[i]}); i += 1
assert i == len(times), (i, len(times))
rms = lambda a, b: float(np.sqrt((raw[int(a * SR):int(b * SR)] ** 2).mean()))
CUT = min(np.arange(34.72, 35.12, .01), key=lambda t: rms(t - .02, t + .02)); print("cut", CUT, rms(CUT - .02, CUT + .02))
CUES = """Ê ê ê...|Giọng này hay nha!|Mà ứng dụng được nhiều lắm nha!|Để coi... muốn giọng nào ta?|Giọng buồn hả?|Mình vẫn để dành phần cơm cho anh...|mà anh đâu có về nữa.|Giọng hài hước nè!|Em nói em ăn kiêng,|chứ em đâu có nói...|là kiêng tới mấy giờ!|Còn giọng kể chuyện...|Đêm đó, cả xóm đã ngủ say.|Bỗng có ai...|gõ cửa ba tiếng.|Giọng bán hàng đây!|Chị ơi, mẫu này mặc lên là tôn dáng liền!|Chốt lẹ đi chị,|em gói cho chị một cái nha!|Giọng tức giận hả?|Tôi nói bao nhiêu lần rồi!|Ăn xong là phải rửa chén!|Ủa... diễn thôi mà, đừng sợ!|Một giọng thôi,|mà vui buồn gì cũng có.|Bạn thích giọng nào nhất?|Bình luận cho mình biết nha!""".split("|")
plain = [t for t in toks if "t" in t]; ends = [x["s"] for x in plain[1:]] + [39.85]
for t, e in zip(plain, ends): t["e"] = min(e, t["s"] + .75)
D = {k: {"dur": 0, "words": [], "cues": []} for k in ("a", "n1", "n2", "n3", "b", "n4")}
D["a"]["dur"], D["b"]["dur"] = round(CUT, 3), round(39.88 - CUT, 3); j = 0
for c in CUES:
    ws = plain[j:j + len(c.split())]; assert " ".join(x["t"] for x in ws) == c, c; j += len(ws)
    k, o = ("a", 0) if ws[0]["s"] < CUT - .1 else ("b", CUT)
    D[k]["cues"].append({"t": c, "s": round(max(0, ws[0]["s"] - o - .04), 3)})
    D[k]["words"] += [{"t": x["t"], "s": round(max(0, x["s"] - o), 3), "e": round(x["e"] - o, 3)} for x in ws]
marks = [{"tag": t.get("tag", ""), "s": round(t["s"] if "s" in t else max(0, plain[min(t["i"], len(plain) - 1)]["s"] - .3), 3), "b": [[b["x"], b["y"], b["w"]] for b in t["b"]]} for t in toks]
def cut(src, a, b, out): sp.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.015,afade=t=out:st={b-a-.03}:d=0.03,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", out], check=True)
cut(A + "dung.mp3", 0, CUT, "public/itera_emotion/a.wav"); cut(A + "dung.mp3", CUT, 39.88, "public/itera_emotion/b.wav")
P = {"n1": [("Muốn giọng có cảm xúc như vậy hả?", .134, 1.774), ("Dán kịch bản,", 2.438, 3.256), ("bấm thêm thẻ cảm xúc,", 3.536, 4.589), ("rồi bấm tạo giọng nói.", 5.056, 6.286)],
     "n2": [("Không cần cài phần mềm,", .171, 1.387), ("mở trình duyệt là dùng.", 1.731, 2.925)],
     "n3": [("Kho hơn mười ngàn giọng.", .1, 1.394), ("Có cả hội thoại,", 2.026, 2.958), ("phụ đề thành giọng nói,", 3.233, 4.537), ("lồng tiếng,", 4.638, 5.332), ("nhân bản giọng.", 5.524, 6.326)],
     "n4": [("Vào ITERA,", .06, .748), ("bấm bắt đầu miễn phí nha!", 1.18, 2.4)]}
for k, c in P.items():
    a, b = max(0, c[0][1] - .06), c[-1][2] + .08; cut(f"{A}{k}.mp3", a, b, f"public/itera_emotion/{k}.wav"); D[k]["dur"] = round(b - a, 3)
    for txt, s, e in c:
        D[k]["cues"].append({"t": txt, "s": round(s - a, 3)}); t = s - a; d = (e - s) / len(txt.split())
        for x in txt.split(): D[k]["words"].append({"t": x, "s": round(t, 3), "e": round(t + d, 3)}); t += d
for v in D.values():
    for x, y in zip(v["cues"], v["cues"][1:] + [{"s": v["dur"]}]): x["e"] = y["s"]
env = [round(min(1, rms(f / 30, f / 30 + .05) / .16), 2) for f in range(int(39.8 * 30))]
json.dump({"clips": D, "marks": marks, "env": env, "cut": round(CUT, 3)}, open("src/itera_emotion.data.json", "w"), ensure_ascii=False)
