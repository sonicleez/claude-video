"""python3 assets/getit/build.py [getit|getit_fb], from casting_vi/itera_kit after `gen.py jobs.json`:
assets/<name>/s*.mp3+srt -> public/<name>/s*.wav + src/<name>.data.json.
Sentence times come from the TTS transcript; commas are snapped to real pauses, words are spread by length inside each clause."""
import json, re, subprocess as sp, sys
N = sys.argv[1] if len(sys.argv) > 1 else "getit"
A = f"assets/{N}/"; out = {}
sec = lambda x: sum(float(p) * m for p, m in zip(x.replace(",", ".").split(":"), (3600, 60, 1)))
SHOW = {"Get It": "GetIt"}
for j in json.load(open(A + "jobs.json", encoding="utf-8")):
    n = j["name"]; wav = f"public/{N}/{n}.wav"
    sp.run(["ffmpeg", "-y", "-v", "error", "-i", f"{A}{n}.mp3", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", wav], check=True)
    dur = float(sp.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]))
    log = sp.run(["ffmpeg", "-i", wav, "-af", "silencedetect=n=-34dB:d=0.09", "-f", "null", "-"], capture_output=True, text=True).stderr
    sil = list(zip(map(float, re.findall(r"silence_start: ([\d.]+)", log)), map(float, re.findall(r"silence_end: ([\d.]+)", log))))
    words, cues = [], []
    for b in open(f"{A}{n}.srt", encoding="utf-8").read().strip().split("\n\n"):
        l = b.split("\n"); s, e = map(sec, l[1].split(" --> ")); txt = " ".join(l[2:])
        cl = [c for c in re.split(r"(?<=[,.!?])\s+", txt) if c]; tot = sum(map(len, cl)); cur = s; done = 0
        for i, c in enumerate(cl):
            done += len(c); end = e; nxt = e
            if i < len(cl) - 1:
                est = s + (e - s) * done / tot
                cand = [x for x in sil if x[0] > cur + 0.15 and x[1] < e and abs((x[0] + x[1]) / 2 - est) < 0.6]
                end, nxt = max(cand, key=lambda x: (x[1] - x[0]) - 0.25 * abs((x[0] + x[1]) / 2 - est)) if cand else (est, est)
            ws = c.split(); L = sum(len(w) + 1 for w in ws); t = cur
            for w in ws:
                d = (end - cur) * (len(w) + 1) / L; words.append({"t": w, "s": round(t, 3), "e": round(t + d, 3)}); t += d
            show = c
            for a, r in SHOW.items(): show = show.replace(a, r)
            cues.append({"t": show, "s": round(cur, 3), "e": round(nxt, 3)}); cur = nxt
    m = []  # join very short cues ("Bước một.", "TikTok,") with the next one when it stays readable
    for c in cues:
        if m and (m[-1]["e"] - m[-1]["s"] < 0.9) and len(m[-1]["t"] + c["t"]) < 44: m[-1] = {"t": m[-1]["t"] + " " + c["t"], "s": m[-1]["s"], "e": c["e"]}
        else: m.append(c)
    for a, b in zip(m, m[1:]): a["e"] = b["s"]
    m[-1]["e"] = round(dur, 3)
    out[n] = {"dur": round(dur, 3), "words": words, "cues": m}; print(n, dur, [(c["t"], c["s"]) for c in m])
json.dump(out, open(f"src/{N}.data.json", "w"), ensure_ascii=False, indent=1)
print("total", sum(v["dur"] for v in out.values()))
