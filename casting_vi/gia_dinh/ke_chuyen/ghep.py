#!/usr/bin/env python3
"""ghep.py KEY/phim.json VOICE_DIR : joins the clips of a narrated film without a visible cut, lays the narrator over them
(clip sound goes down while the narrator speaks), then dung_phim.py adds title, subtitles and AI note -> KEY/film.mp4

phim.json: {"title": [..2], "clips": [["clip_a.mp4", 24.0], ["clip_b.mp4", 30.0]], "say": [["n1", 7.2, "text"], ...], "talk": [[0.3, 2.9, "text"], ...]}
"say" = narrator file name + start second in the joined film, "talk" = lines spoken inside the clips.
"""
import json, subprocess as sp, sys
from pathlib import Path
spec = json.loads(Path(sys.argv[1]).read_text()); D = Path(sys.argv[1]).resolve().parent; V = Path(sys.argv[2])
length = lambda f: float(sp.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)


def wrap(t):
    if len(t) <= 26: return t
    w = t.split(); i = min(range(1, len(w)), key=lambda i: abs(len(" ".join(w[:i])) - len(" ".join(w[i:]))))
    return " ".join(w[:i]) + "\n" + " ".join(w[i:])


total = sum(s for _, s in spec["clips"]); args = ["ffmpeg", "-v", "error", "-y"]; g = []
for c, s in spec["clips"]: args += ["-t", str(s), "-i", str(D / c)]
n = len(spec["clips"]); subs = [[a, b, wrap(t)] for a, b, t in spec["talk"]]; quiet = []
for i, (name, at, text) in enumerate(spec["say"]):
    f = V / f"{name}.mp3"; end = at + length(f); args += ["-i", str(f)]; quiet.append((at, end))
    g.append(f"[{n+i}:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-17:TP=-2:LRA=7,aresample=48000,adelay={int(at*1000)}:all=1[n{i}]")
    parts = [p.strip() for p in text.split("|")]; size = sum(map(len, parts)); t = at
    for p in parts:                                # "|" splits a long sentence into subtitle pages
        d = (end - at) * len(p) / size; subs.append([round(t, 2), round(t + d, 2), wrap(p)]); t += d
g.append("".join(f"[{i}:v][{i}:a]" for i in range(n)) + f"concat=n={n}:v=1:a=1[v][c]")
duck = "+".join(f"between(t,{a-.15:.2f},{b+.1:.2f})" for a, b in quiet) or "0"   # no narrator: nothing to lower
g.append(f"[c]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-19:TP=-2:LRA=11,aresample=48000,volume='if({duck},0.3,1)':eval=frame[q]")
g.append("[q]" + "".join(f"[n{i}]" for i in range(len(quiet))) + f"amix=inputs={len(quiet)+1}:duration=first:normalize=0[a]")
sp.run(args + ["-filter_complex", ";".join(g), "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "14", "-preset", "veryfast", "-c:a", "pcm_s16le", str(D / "clip_noi.mov")], check=True)
(D / "clip_phim.json").write_text(json.dumps({"title": spec["title"], "note": "Nhân vật và giọng nói tạo bằng AI", "fade": 1.6, "title_until": spec.get("title_until"),
    "scenes": [{"clip": "clip_noi.mov", "start": 0, "end": total, "subs": sorted(subs)}]}, ensure_ascii=False, indent=1))
sp.run([sys.executable, str(D.parents[1] / "dung_phim.py"), str(D / "clip_phim.json"), str(D / "film.mp4")], check=True)
