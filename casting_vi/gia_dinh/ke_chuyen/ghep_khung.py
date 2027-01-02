#!/usr/bin/env python3
"""ghep_khung.py KEY/canh.json VOICE_DIR : "framed picture" film: dark background, title on top, a wide picture in the middle with a slow
zoom, soft dissolves, one subtitle phrase at a time under it, one narrator. shots: {"pic", "y": centre of the crop 0..1, "y_end"?: move to there, "say": [[voice, "a|b"], ..]}"""
import json, subprocess as sp, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
P = Path(sys.argv[1]).resolve(); D = P.parent; G = D.parents[1]; V = Path(sys.argv[2]); J = json.loads(P.read_text())
X, GAP, W, H, TOP, FPS = .5, .22, 1080, 960, 440, 30
FONT = str(G.parent/"itera_kit/public/fonts/BeVietnamPro-Bold.ttf")
def voice(f):                      # start and end of the speech, without the silence around it
    import numpy as np
    x = np.frombuffer(sp.run(["ffmpeg","-v","error","-i",str(f),"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout, np.float32)
    e = np.abs(x[:len(x)//160*160].reshape(-1,160)).max(1); k = np.where(e > .012)[0]; return max(0,k[0]/100-.03), min(len(e)/100, k[-1]/100+.08)
t, say, subs, L = .15, [], [], []
for n, s in enumerate(J["shots"]):
    a = 0 if n == 0 else t - .12
    for v, x in s["say"]:
        p, q = voice(V/f"{v}.mp3"); pp = x.split("|"); z = sum(map(len, pp)); u = t; d = q-p; say.append((V/f"{v}.mp3", p, d, t))
        for c in pp: subs.append((u, u+d*len(c)/z, c)); u += d*len(c)/z
        t += d + GAP
    L.append(a)
end = t + J.get("tail", 2.5); L.append(end)
def pic(i):
    s = J["shots"][i]; im = Image.open(G/s["pic"]).convert("RGB"); w, h = im.size; ch = w*H/W; y = min(max(s["y"]*h-ch/2, 0), h-ch)
    y1 = min(max(s.get("y_end", s["y"])*h-ch/2, 0), h-ch); lo, hi = min(y, y1), max(y, y1)+ch
    im = im.crop((0, int(lo), w, int(hi))).resize((W*2, round(W*2*(int(hi)-int(lo))/w)), Image.LANCZOS); j = D/f"_p{i}.png"; im.save(j); o = D/f"_p{i}.mp4"; d = L[i+1]-L[i]+X; N = int(d*FPS)+2
    z = f"1+0.07*on/{N}" if i % 2 == 0 else f"1.07-0.07*on/{N}"
    if y1 != y:                    # slow move over a tall picture, e.g. from the faces down to the hands
        r = (im.size[1]-H*2); u = f"(1-cos(PI*min(t/{d-1.2:.2f},1)))/2"; u = u if y1 > y else f"(1-{u})"
        sp.run(["ffmpeg","-v","error","-y","-loop","1","-framerate",str(FPS),"-i",str(j),"-vf",f"crop={W*2}:{H*2}:0:'{r}*{u}',scale={W}:{H},setsar=1,format=yuv420p","-t",f"{d:.3f}","-c:v","libx264","-crf","12","-preset","veryfast",str(o)],check=True); j.unlink(); return o
    sp.run(["ffmpeg","-v","error","-y","-i",str(j),"-vf",f"zoompan=z='{z}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={N}:s={W}x{H}:fps={FPS},setsar=1,format=yuv420p","-t",f"{d:.3f}","-c:v","libx264","-crf","12","-preset","veryfast",str(o)],check=True); j.unlink(); return o
with ThreadPoolExecutor(2) as p: O = list(p.map(pic, range(len(J["shots"]))))
bg = Image.new("RGB", (1080, 1920)); px = ImageDraw.Draw(bg)
for y in range(1920): k = y/1919; px.line((0,y,1080,y), fill=tuple(int(a+(b-a)*k) for a, b in zip((38,44,58),(14,16,24))))
def mid(d, y, s, size, fill, box=None):
    f = ImageFont.truetype(FONT, size); w = d.textlength(s, font=f)
    if box: d.rounded_rectangle((540-w/2-28, y-14, 540+w/2+28, y+size*1.2+14), 16, fill=box)
    d.text((540, y+size*.6), s, font=f, fill=fill, anchor="mm")
mid(px, 170, J["title"][0], 80, "white"); mid(px, 298, J["title"][1], 80, (28,28,28), (242,179,61)); mid(px, 1838, "Nhân vật và giọng nói tạo bằng AI", 28, (200,200,205))
bg.save(D/"_bg.png"); a = ["ffmpeg","-v","error","-y","-loop","1","-framerate",str(FPS),"-i",str(D/"_bg.png")]; g = []; k = "1:v"
for o in O: a += ["-i", str(o)]
for i in range(1, len(O)): g.append(f"[{k}][{i+1}:v]xfade=fade:duration={X}:offset={L[i]:.3f}[x{i}]"); k = f"x{i}"
for i, (f, p, d, q) in enumerate(say): a += ["-i", str(f)]; g.append(f"[{len(O)+1+i}:a]atrim={p}:{p+d},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,adelay={int(q*1000)}:all=1[v{i}]")
dt = ""
for i, (p, q, c) in enumerate(subs):
    (D/f"_t{i}.txt").write_text(c.strip()); dt += f",drawtext=fontfile={FONT}:textfile={D}/_t{i}.txt:expansion=none:fontsize=50:fontcolor=white:x=(w-tw)/2:y=1470:enable='between(t,{p:.2f},{q:.2f})'"
g.append(f"[0:v][{k}]overlay=0:{TOP}:shortest=1{dt},fade=t=out:st={end-.7:.2f}:d=0.7,format=yuv420p[v]")
g.append("".join(f"[v{i}]" for i in range(len(say)))+f"amix=inputs={len(say)}:duration=longest:normalize=0,loudnorm=I=-15:TP=-1.5,aresample=48000,apad[a]")
sp.run(a+["-filter_complex",";".join(g),"-map","[v]","-map","[a]","-t",f"{end:.3f}","-c:v","libx264","-crf","19","-preset","veryfast","-c:a","aac","-b:a","192k","-movflags","+faststart",str(D/"film.mp4")],check=True)
for f in [*D.glob("_p*"), *D.glob("_t*"), D/"_bg.png"]: f.unlink()
print("length", round(end,1), "pictures at", [round(x,1) for x in L])
