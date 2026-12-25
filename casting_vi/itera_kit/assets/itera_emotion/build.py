"""python3 assets/itera_emotion/build.py, from casting_vi/itera_kit -> public/itera_emotion/*.wav + src/itera_emotion.data.json
dung.mp3 = the user's own take of the emotion script; dung.words.txt = its word times (whisper), boxes.json = where each word sits on the
923x2000 editor screenshot. n1..n4 = Podcast nữ, clause times from pauses. Re-measure both if the audio changes."""
import json, re, subprocess as sp
import numpy as np
A = "assets/itera_emotion/"; SR = 48000
raw = np.frombuffer(sp.run(["ffmpeg", "-v", "error", "-i", A + "dung.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
# --- staging of the take: longer pauses, room and level per mood. Pitch, speed and words stay exactly as generated. ---
GAPS = [(6.62, .5), (9.95, .55), (15.35, .25), (16.9, .45), (19.5, .55), (22.2, 1.75), (29.52, .4), (32.5, .55)]      # (time in dung.mp3, silence added), all inside pauses
M = lambda t: t + sum(g for a, g in GAPS if a <= t)
def band(x, lo, hi):
    f = np.fft.rfftfreq(len(x), 1 / SR); X = np.fft.rfft(x); return np.fft.irfft(X / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4), len(x)).astype(np.float32)
rng = np.random.default_rng(7); noise = lambda n: rng.standard_normal(n).astype(np.float32)
def reverb(x, secs, wet, lo=250, hi=4500, pre=.025):
    n = int(secs * SR); ir = band(noise(n), lo, hi) * np.exp(-6.9 * np.arange(n) / n); ir = np.concatenate([np.zeros(int(pre * SR)), ir / np.sqrt((ir ** 2).sum())])
    L = len(x) + len(ir); return np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L).astype(np.float32) * wet
dry = raw; END = 39.88; raw = np.zeros(int((M(END) + 3) * SR), np.float32)
def put(buf, x, t):
    i = int(t * SR); n = min(len(x), len(buf) - i); buf[i:i + n] += x[:n]
edges = [0] + [g[0] for g in GAPS] + [END]
FX = {6.62: "sad", 16.9: "story", 19.5: "story", 9.95: "fun", 29.52: "angry"}
for a, b in zip(edges, edges[1:]):
    x = dry[int(a * SR):int(b * SR)].copy(); k = FX.get(a, ""); f = int(.012 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    if k == "angry": x = np.tanh(x * 2.6) * .62; put(raw, reverb(x, .5, .3), M(a))
    if k == "sad": x = band(x, 60, 6500) * .95; put(raw, reverb(x, 2.4, .42), M(a))
    if k == "story":
        x = x + band(x, 70, 260) * .5; put(raw, reverb(x, 2.6, .24, 250, 3200, .06), M(a))
        for i in (1, 2, 3): put(raw, band(x, 400, 2600) * .15 * .5 ** i, M(a) + .34 * i)
    if k == "fun": x = (x + band(x, 2500, 9000) * .35) * 1.12
    put(raw, x, M(a))
# --- music and ambience for the sad / story / angry scenes, on the same clock ---
bed = np.zeros_like(raw); tt = lambda d: np.arange(int(d * SR)) / SR
def note(m, d, v, kind="piano"):
    f = 440 * 2 ** ((m - 69) / 12); t = tt(d)
    if kind == "piano": y = sum(np.sin(2 * np.pi * f * h * t) / h ** 1.7 * np.exp(-t * (1.1 + .55 * h)) for h in range(1, 7)) * np.minimum(1, t / .006)
    else: y = sum(np.sin(2 * np.pi * f * c * t + i) for i, c in enumerate((1, 1.004, .996, 2.003))) * np.minimum(1, t / .9) * np.minimum(1, (d - t) / .9) / 2
    return (y * v).astype(np.float32)
s0, s1 = M(5.75), M(9.95) - .05; mel = np.zeros(int((s1 - s0 + 4) * SR), np.float32)            # sad: slow A minor piano, strings, rain
for i, (m, c) in enumerate([(76, 45), (72, 0), (71, 41), (69, 0), (67, 43), (64, 0), (69, 45)]):
    put(mel, note(m, 3, .075), i * .74)
    if c: put(mel, note(c, 3.5, .07), i * .74); put(mel, note(c + 12, 2.6, .012, "pad"), i * .74); put(mel, note(c + 19, 2.6, .01, "pad"), i * .74)
def seg(x, d, fi, fo): x = x[:int(d * SR)].copy(); a, b = int(fi * SR), int(fo * SR); x[:a] *= np.linspace(0, 1, a); x[-b:] *= np.linspace(1, 0, b); return x
put(bed, seg(mel + reverb(mel, 2.5, .5)[:len(mel)], s1 - s0 + .4, .2, .6), s0); put(bed, seg(band(noise(int(6 * SR)), 900, 6000) * .010, s1 - s0 + .3, .5, .5), s0)
k0, k1 = M(15.35) - .1, M(22.45) - .1; d = k1 - k0; t = tt(d)                                    # story: low drone, wind, heartbeat, glassy notes
dr = sum(np.sin(2 * np.pi * f * t + np.sin(t * .9 + f) * 2) for f in (55, 58.3, 82.4, 110.7)) * .022; wd = band(noise(len(t)), 250, 700) * (.05 + .05 * np.sin(t * 1.3) ** 2)
hb = np.zeros(len(t), np.float32); beat = (np.sin(2 * np.pi * 52 * tt(.22)) * np.exp(-tt(.22) * 18) * .3).astype(np.float32); u = .8
while u < d - 2.2: put(hb, beat, u); put(hb, beat * .6, u + .24); u += 1.05 if u < 5 else .72
gl = np.zeros(len(t), np.float32); [put(gl, note(m, 3, .022), x) for m, x in ((88, .4), (87, 1.7), (94, 3.4), (93, 5.0), (87, 6.4))]
put(bed, seg((dr + wd + hb + gl + reverb(gl, 3, .9)[:len(gl)]).astype(np.float32), d, .4, .35) * .72, k0)
a0, a1 = M(29.52) - .02, M(32.2) + .1; t = tt(.62)                                                   # angry: riser, boom, pounding drums and a growling bass
put(bed, (band(noise(len(t)), 500, 5000) * (t / .62) ** 3 * .16 + np.sin(2 * np.pi * (90 * t + 420 * t * t)) * (t / .62) ** 2 * .07).astype(np.float32), a0 - .6)
t = tt(1.6); put(bed, (np.sin(2 * np.pi * (38 * t + 9 * (1 - np.exp(-t * 9)))) * np.exp(-t * 3) * .55 + band(noise(len(t)), 60, 1800) * np.exp(-t * 6) * .4).astype(np.float32), a0)
t = tt(a1 - a0); saw = lambda f: 2 * ((f * t) % 1) - 1; put(bed, seg(band((np.tanh((saw(55) + saw(55.6) + saw(82.4)) * 2) * .075 * (.55 + .45 * (np.sin(2 * np.pi * 3.2 * t) > 0))).astype(np.float32), 40, 1100), a1 - a0, .02, .06), a0)
u = .32; h = tt(.3)
while u < a1 - a0 - .1: put(bed, (np.sin(2 * np.pi * (48 * h + 4 * (1 - np.exp(-h * 30)))) * np.exp(-h * 11) * .4 + band(noise(len(h)), 900, 6000) * np.exp(-h * 26) * .13).astype(np.float32), a0 + u); u += .3125
w = [(m[0], float(m[1])) for m in re.findall(r"(\S+)@([\d.]+)", open(A + "dung.words.txt").read())]
times = [.05, .3, .55] + [M(29.69 if t == "Tôi" else s) for t, s in w[2:]]        # whisper starts "Tôi" inside the pause                    # whisper merges the three "Ê ê ê"
boxes = json.load(open(A + "boxes.json")); toks, tag, i = [], None, 0
for b in boxes:
    if b["t"].startswith("[") or tag:
        tag = tag or []; tag.append(b)
        if b["t"].endswith("]"): toks.append({"tag": " ".join(x["t"] for x in tag), "b": tag, "i": i}); tag = None
    else: toks.append({"t": b["t"], "b": [b], "s": times[i]}); i += 1
assert i == len(times), (i, len(times))
rms = lambda a, b: float(np.sqrt((raw[int(a * SR):int(b * SR)] ** 2).mean()))
CUT = min(np.arange(M(34.86), M(35.12), .01), key=lambda t: rms(t - .02, t + .02)); print("cut", CUT, rms(CUT - .02, CUT + .02))
CUES = """Ê ê ê...|Giọng này hay nha!|Mà ứng dụng được nhiều lắm nha!|Để coi... muốn giọng nào ta?|Giọng buồn hả?|Mình vẫn để dành phần cơm cho anh...|mà anh đâu có về nữa.|Giọng hài hước nè!|Em nói em ăn kiêng,|chứ em đâu có nói...|là kiêng tới mấy giờ!|Còn giọng kể chuyện...|Đêm đó, cả xóm đã ngủ say.|Bỗng có ai...|gõ cửa ba tiếng.|Giọng bán hàng đây!|Chị ơi, mẫu này mặc lên là tôn dáng liền!|Chốt lẹ đi chị,|em gói cho chị một cái nha!|Giọng tức giận hả?|Tôi nói bao nhiêu lần rồi!|Ăn xong là phải rửa chén!|Ủa... diễn thôi mà, đừng sợ!|Một giọng thôi,|mà vui buồn gì cũng có.|Bạn thích giọng nào nhất?|Bình luận cho mình biết nha!""".split("|")
plain = [t for t in toks if "t" in t]; ends = [x["s"] for x in plain[1:]] + [M(39.85)]
for t, e in zip(plain, ends): t["e"] = min(e, t["s"] + .75)
D = {k: {"dur": 0, "words": [], "cues": []} for k in ("a", "n1", "n2", "n3", "b", "n4")}
D["a"]["dur"], D["b"]["dur"] = round(CUT, 3), round(M(39.88) - CUT, 3); j = 0
for c in CUES:
    ws = plain[j:j + len(c.split())]; assert " ".join(x["t"] for x in ws) == c, c; j += len(ws)
    k, o = ("a", 0) if ws[0]["s"] < CUT - .1 else ("b", CUT)
    D[k]["cues"].append({"t": c, "s": round(max(0, ws[0]["s"] - o - .04), 3)})
    D[k]["words"] += [{"t": x["t"], "s": round(max(0, x["s"] - o), 3), "e": round(x["e"] - o, 3)} for x in ws]
marks = [{"tag": t.get("tag", ""), "s": round(t["s"] if "s" in t else max(0, plain[min(t["i"], len(plain) - 1)]["s"] - .3), 3), "b": [[b["x"], b["y"], b["w"]] for b in t["b"]]} for t in toks]
def cut(src, a, b, out): sp.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.015,afade=t=out:st={b-a-.03}:d=0.03,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", out], check=True)
G = .13 / rms(M(0), M(5.4))                                        # level from the neutral opening, so angry stays louder and sad stays softer
def wav(x, out): sp.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "alimiter=limit=0.89:level=false:attack=2:release=60", out], input=x.astype(np.float32).tobytes(), check=True)
wav(raw[:int(CUT * SR)] * G, "public/itera_emotion/a.wav"); wav(raw[int(CUT * SR):int(M(39.88) * SR)] * G, "public/itera_emotion/b.wav"); wav(bed[:int(CUT * SR)], "public/itera_emotion/bed.wav")
for n, a, b in [("intro", 0, 5.4), ("sad", 6.7, 9.8), ("fun", 11.5, 15), ("story", 17.1, 21.9), ("sale", 22.5, 28), ("angry", 29.6, 32.1)]: print(n, "voice", round(rms(M(a), M(b)) * G, 3), "bed", round(float(np.sqrt((bed[int(M(a) * SR):int(M(b) * SR)] ** 2).mean())), 3))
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
env = [round(min(1, rms(f / 30, f / 30 + .05) / .16), 2) for f in range(int(M(39.8) * 30))]
json.dump({"clips": D, "marks": marks, "env": env, "cut": round(CUT, 3), "knock": round(M(22.0) + .1, 3), "boom": round(M(29.52), 3)}, open("src/itera_emotion.data.json", "w"), ensure_ascii=False)
