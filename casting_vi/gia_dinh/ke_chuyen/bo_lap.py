#!/usr/bin/env python3
"""bo_lap.py KEY/clip_x.mp4 I0 I1 J0 J1 [go] : remove a line that is said twice. Leaves the clip at a picture between I0..I1 s and
comes back at one between J0..J1 s, choosing the two most alike pictures; without "go" only prints the best pairs.
With "go": short dissolve (5 pictures) + sound blend; the original is kept as clip_x_du.mp4. Prints the new length and the cut.
Moving backgrounds (motorbike) ghost: there replace only the sound of the second line and let the narrator start on it (see k02v2)."""
import subprocess as s, sys, cv2, numpy as np
from pathlib import Path
p = Path(sys.argv[1]); a = [float(x) for x in sys.argv[2:6]]; K = 5
c = cv2.VideoCapture(str(p)); fps = c.get(5); F = []
while True:
    r, f = c.read()
    if not r: break
    F.append(f)
g = [cv2.GaussianBlur(cv2.cvtColor(cv2.resize(f, (180, 320)), cv2.COLOR_BGR2GRAY), (5, 5), 0).astype(np.float32) for f in F]
best = sorted((float(np.abs(g[i] - g[j]).mean()), i, j) for i in range(int(a[0]*fps), int(a[1]*fps)+1) for j in range(int(a[2]*fps), min(int(a[3]*fps), len(F)-1)+1))
d, i, j = best[0]; print(f"difference {d:.2f} (neighbours {np.abs(g[i]-g[i+1]).mean():.2f}) leave {i/fps:.2f} return {j/fps:.2f}")
if "go" in sys.argv:
    out = F[:i]
    for n in range(K):
        w = (n + 1) / (K + 1); out.append(cv2.addWeighted(F[i+n], 1-w, F[min(j+n, len(F)-1)], w, 0))
    out += F[j+K:]
    R = 48000; x = np.frombuffer(s.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "2", "-ar", str(R), "-f", "f32le", "-"], capture_output=True).stdout, np.float32).reshape(-1, 2)
    A, B, L = int(i/fps*R), int(j/fps*R), int(K/fps*R); e = np.linspace(0, 1, L, dtype=np.float32)[:, None]
    y = np.concatenate([x[:A], x[A:A+L]*(1-e) + x[B:B+L]*e, x[B+L:]]); raw = p.with_suffix(".f32"); y.astype(np.float32).tofile(raw)
    p.rename(p.with_name(p.stem + "_du.mp4")); h, w = F[0].shape[:2]
    q = s.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-", "-f", "f32le", "-ar", str(R), "-ac", "2", "-i", str(raw),
                 "-c:v", "libx264", "-crf", "12", "-preset", "fast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", str(p)], stdin=s.PIPE)
    for f in out: q.stdin.write(f.tobytes())
    q.stdin.close(); q.wait(); raw.unlink(); print(f"new length {len(out)/fps:.3f}, later times move by -{(j-i)/fps:.3f}")
