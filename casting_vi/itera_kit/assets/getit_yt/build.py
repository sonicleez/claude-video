"""python3 assets/getit_yt/build.py, from casting_vi/itera_kit after gen.py -> public/getit_yt/{s*,mystery,knock,creak,clank}.wav + src/getit_yt.data.json
Clause times come from the pauses (silencedetect): re-measure them if a line is generated again."""
import json, subprocess as sp, wave
import numpy as np
P = {
 "s0": [("Suỵt!", .159, .5), ("Trong YouTube có một nút nhỏ xíu.", 1.249, 2.832), ("Bấm vào,", 3.527, 3.986), ("là mở được cánh cửa này.", 4.421, 5.503)],
 "s1": [("Manh mối một.", .166, .792), ("Mở video,", 1.522, 2.279), ("bấm chia sẻ.", 2.506, 3.333), ("Nó nằm ngay đây,", 3.891, 4.635), ("sao chép liên kết.", 4.9, 5.83)],
 "s2": [("Manh mối hai.", .137, .849), ("Mang chìa khóa này tới GetIt,", 1.699, 2.978), ("dán link vào ô,", 3.439, 4.437), ("rồi bấm lấy link.", 4.704, 5.465)],
 "s3": [("Có tiếng động rồi!", .175, .891), ("Bấm tải file của tôi,", 1.422, 2.391), ("rồi bấm tải về.", 2.765, 3.532)],
 "s4": [("Manh mối ba.", .162, .866), ("Mở file vừa tải,", 1.607, 2.645), ("bấm chia sẻ,", 2.964, 3.814), ("chọn lưu video.", 4.214, 5.123)],
 "s5": [("Và sau cánh cửa là...", .143, 1.63), ("video nằm gọn trong máy bạn,", 2.231, 3.676), ("miễn phí luôn!", 3.942, 4.651)],
 "s6": [("Nhớ chỉ tải video của mình,", .152, 1.581), ("hoặc được phép dùng nha.", 1.938, 2.989), ("Lưu lại,", 3.538, 3.973), ("kẻo mất dấu!", 4.202, 4.78)],
}
PAD = {"s5": .45}  # silence before the reveal
D = {}
for k, c in P.items():
    a, b, pad = c[0][1] - .06, c[-1][2] + .09, PAD.get(k, 0)
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", f"assets/getit_yt/{k}.mp3", "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={b-a-.04}:d=0.04,loudnorm=I=-16:TP=-1.5:LRA=11,adelay={int(pad*1000)}:all=1", "-ar", "48000", f"public/getit_yt/{k}.wav"], check=True)
    words, cues = [], []
    for txt, s, e in c:
        ws = txt.split(); t = s - a + pad; d = (e - s) / len(ws); cues.append({"t": txt, "s": round(t, 3)})
        for w in ws: words.append({"t": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d
    dur = round(b - a + pad, 3)
    for x, y in zip(cues, cues[1:] + [{"s": dur}]): x["e"] = y["s"]
    D[k] = {"dur": dur, "words": words, "cues": cues}
json.dump(D, open("src/getit_yt.data.json", "w"), ensure_ascii=False, indent=1)

# Original sound: suspense bed (minor plucks, clock, heartbeat) that turns major when the door opens, plus three effects.
SR = 48000; rng = np.random.default_rng(7)
starts, t = {}, .1
for k in D: starts[k] = t; t += D[k]["dur"] + .3
N = int((t + 3) * SR); mix = np.zeros(N); reveal = starts["s5"] + D["s5"]["cues"][1]["s"] - .1; hold = starts["s5"]
def add(buf, at, x, v):
    i = int(at * SR); x = x[:max(0, len(buf) - i)]; buf[i:i + len(x)] += v * x
def note(f, d, dec, h=(1, .5, .25, .12)):
    n = np.arange(int(d * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * (i + 1) * n) for i, a in enumerate(h)) * np.exp(-n * dec) * np.minimum(1, n * 300)
def noise(d, dec): n = np.arange(int(d * SR)) / SR; return rng.standard_normal(len(n)) * np.exp(-n * dec)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); q = 60 / 96
bars = [[45, 57, 60, 64], [45, 57, 60, 63], [41, 56, 60, 65], [40, 56, 59, 62]]; happy = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]]
b = 0
while b * q < t + 2:
    at = b * q; m = at >= reveal
    if hold <= at < reveal: b += .5; continue
    ch = (happy if m else bars)[int(b // 4) % 4]; s = b % 4
    if b % 1 == 0:
        add(mix, at, note(hz(ch[0]), .9, 4 if m else 3, (1, .4, .1)), .30 if s in (0, 2) else .12)
        add(mix, at, noise(.03, 220), .10)                       # clock
        if m: add(mix, at, np.sin(2 * np.pi * 55 * np.arange(9600) / SR) * np.exp(-np.arange(9600) / SR * 22), .5)
    add(mix, at, note(hz(ch[1 + int(b * 2) % 3] + (12 if m or int(b * 2) % 4 == 3 else 0)), .5, 9), .16)
    if not m and s in (0, .5): add(mix, at, note(46, .3, 16, (1,)), .5)  # heartbeat
    b += .5
n = np.arange(int((reveal - hold) * SR)) / SR; u = n / n[-1]
add(mix, hold, np.sin(2 * np.pi * np.cumsum(90 + 420 * u ** 2) / SR) * u ** 2 * .3 + rng.standard_normal(len(n)) * u ** 3 * .12, 1)
def save(name, x):
    x = np.clip(x / np.abs(x).max() * .8, -1, 1); w = wave.open(f"public/getit_yt/{name}.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes()); w.close()
save("mystery", mix)
k = np.zeros(int(.9 * SR))
for i, at in enumerate((0, .2, .4)): add(k, at, note(105 + 8 * i, .25, 26, (1, .6, .4)) + .4 * noise(.25, 90), 1)
save("knock", k)
n = np.arange(int(1.1 * SR)) / SR; f = 170 + 130 * np.sin(n * 3.1) + 25 * np.sin(n * 41); ph = np.cumsum(f) / SR
save("creak", ((ph % 1) * 2 - 1) * (.55 + .45 * np.sin(2 * np.pi * 27 * n)) * np.sin(np.pi * n / 1.1) ** .6)
save("clank", note(1240, .5, 12, (1, .1, .6, .3)) + .7 * note(1873, .5, 16) + .5 * noise(.5, 70))
