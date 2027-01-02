#!/usr/bin/env python3
"""ghep_canh.py KEY/canh.json VOICE_DIR : narrated film from pictures/clips we already have (their own sound is not used).
canh.json: {"title":[..2], "title_until":?, "tail": 4, "shots":[{"say":"a1","text":"..|..","pics":[["lich30/05a/c1.mp4",0.3,1.0], ...]}]}
pics = [file, start second, speed]; a .jpg gets a slow zoom. Several pics share the time of the line. Last shot without "say" = wordless end."""
import json, subprocess as sp, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
P = Path(sys.argv[1]).resolve(); D = P.parent; G = D.parents[1]; V = Path(sys.argv[2]); J = json.loads(P.read_text()); X, GAP = .4, .45
ln = lambda f: float(sp.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(f)],capture_output=True,text=True).stdout)
def wrap(t):
    if len(t) <= 26: return t
    w = t.split(); i = min(range(1, len(w)), key=lambda i: abs(len(" ".join(w[:i]))-len(" ".join(w[i:])))); return " ".join(w[:i])+"\n"+" ".join(w[i:])
t, subs, say, seg = .3, [], [], []
for n, s in enumerate(J["shots"]):
    a = 0 if n == 0 else t
    lines = [[s["say"], s["text"]]] if isinstance(s.get("say"), str) else s.get("say", [])      # "say" may also be [[voice, text], ..]
    for v, x in lines:
        f = V/f"{v}.mp3"; d = ln(f); say.append((f, t)); pp = x.split("|"); z = sum(map(len, pp)); u = t
        for q in pp: e = d*len(q)/z; subs.append([round(u,2), round(u+e,2), wrap(q)]); u += e
        t += d + J.get("gap", GAP)
    if s.get("tail") or not lines: t += s.get("tail", J.get("tail", 4))
    for m, c in enumerate(s["pics"]): seg.append((c, (t-a)/len(s["pics"])))
def cut(x):
    i, ((f, st, sd), d) = x; o = D/f"_s{i:02d}.mp4"; d += X; sz = "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,setsar=1"
    if f.endswith(".jpg"): a = ["-i", str(G/f)]; v = f"scale=1440:2560:force_original_aspect_ratio=increase,crop=1440:2560,zoompan=z='1+0.09*on/{int(d*24)}':x='iw/2-iw/zoom/2':y='ih*.45-ih*.45/zoom':d={int(d*24)+2}:s=720x1280:fps=24,setsar=1"
    else:
        have = (ln(G/f)-st)/sd; assert have > d-.15, (f, have, d)
        a = ["-ss", str(st), "-i", str(G/f)]; v = f"{sz},setpts=(PTS-STARTPTS)/{sd},framerate=fps=24,tpad=stop_mode=clone:stop_duration=1"
    sp.run(["ffmpeg","-v","error","-y",*a,"-vf",v+",format=yuv420p","-t",f"{d:.3f}","-an","-c:v","libx264","-crf","12","-preset","veryfast",str(o)],check=True); return o
with ThreadPoolExecutor(2) as p: O = list(p.map(cut, enumerate(seg)))
a = ["ffmpeg","-v","error","-y"]; g = []; k = "0:v"; at = 0
for o in O: a += ["-i", str(o)]
for i in range(1, len(O)): at += seg[i-1][1]; g.append(f"[{k}][{i}:v]xfade=fade:duration={X}:offset={at:.3f}[x{i}]"); k = f"x{i}"
for i, (f, q) in enumerate(say): a += ["-i", str(f)]; g.append(f"[{len(O)+i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(q*1000)}:all=1[v{i}]")
g.append("".join(f"[v{i}]" for i in range(len(say)))+f"amix=inputs={len(say)}:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5,aresample=48000,apad[a]")
sp.run(a+["-filter_complex",";".join(g),"-map",f"[{k}]","-map","[a]","-t",f"{t:.3f}","-c:v","libx264","-crf","13","-preset","veryfast","-c:a","pcm_s16le",str(D/"clip_noi.mov")],check=True)
for o in O: o.unlink()
(D/"clip_phim.json").write_text(json.dumps({"title":J["title"],"title_until":J.get("title_until"),"note":"Nhân vật và giọng nói tạo bằng AI","fade":1.6,"scenes":[{"clip":"clip_noi.mov","start":0,"end":t,"subs":subs}]},ensure_ascii=False,indent=1))
print("length", round(t,1), [(round(q,1), f.stem) for f, q in say])
sp.run([sys.executable,str(G/"dung_phim.py"),str(D/"clip_phim.json"),str(D/"film.mp4")],check=True)
