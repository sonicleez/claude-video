"""python3 assets/plan30/build.py d01 [d05 ...], from casting_vi/itera_kit after gen.py -> public/plan30/<day>/*.wav + src/plan30/<day>.data.json
jobs.json: text = what the voice says, show = caption lines. Line breaks are matched to the longest pauses in the clip. order.json (optional) = playing order;
items may be {"name", "from": "itera_guide/g1", "cues": [first, last]} to reuse part of an older clip, or {"name", "pad": seconds of silence after}."""
import json, re, subprocess as sp, sys
def sil(f):
    o = sp.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "silencedetect=n=-36dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
    h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", o).groups(); dur = int(h) * 3600 + int(m) * 60 + float(s)
    a = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", o)]; b = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", o)]
    return dur, list(zip(a, b + [dur] * (len(a) - len(b))))
for day in sys.argv[1:]:
    A = f"assets/plan30/{day}/"; J = {j["name"]: j for j in json.load(open(A + "jobs.json"))}; D = {}
    try: O = json.load(open(A + "order.json"))
    except FileNotFoundError: O = list(J)
    for it in O:
        it = it if isinstance(it, dict) else {"name": it}; k = it["name"]; pad = it.get("pad", 0)
        if "from" in it:
            d0, n = it["from"].split("/"); src = f"public/{d0}/{n}.wav"; v = json.load(open(f"src/{d0}.data.json"))[n]; q = v["cues"]; i, j = it.get("cues", [0, len(q) - 1])
            c = [(x["t"], x["s"], max(w["e"] for w in v["words"] if w["s"] < x["e"] - .01)) for x in q[i:j + 1]]
            if "times" in it: c = [(x[0], *y) for x, y in zip(c, it["times"])]  # hand-measured, when the older clip's cue times are loose
        else:
            src = f"{A}{k}.mp3"; dur, s = sil(src); show = J[k]["show"]
            st = next((b for a, b in s if a < .05), 0.0); en = next((a for a, b in s if b > dur - .06), dur)
            mid = sorted(sorted([x for x in s if x[0] > st + .05 and x[1] < en - .05], key=lambda x: x[0] - x[1])[:len(show) - 1]); assert len(mid) == len(show) - 1, (day, k)
            e = [a for a, b in mid] + [en]; b0 = [st] + [b for a, b in mid]; c = list(zip(show, b0, e))
        a, b = max(0, c[0][1] - .06), c[-1][2] + .09; d = b - a; words, cues = [], []
        sp.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-af", f"atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st={d - .05}:d=0.05,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", f"public/plan30/{day}/{k}.wav"], check=True)
        for i, (t, s0, e0) in enumerate(c):
            cues.append({"t": t, "s": round(s0 - a, 3), "e": round((c[i + 1][1] if i + 1 < len(c) else b) - a, 3)}); w = t.split(); n = (e0 - s0) / len(w)
            words += [{"t": x, "s": round(s0 - a + j * n, 3), "e": round(s0 - a + (j + 1) * n, 3)} for j, x in enumerate(w)]
        D[k] = {"dur": round(d + pad, 3), "words": words, "cues": cues}
    json.dump(D, open(f"src/plan30/{day}.data.json", "w"), ensure_ascii=False); print(day, round(sum(v["dur"] for v in D.values()), 1))
