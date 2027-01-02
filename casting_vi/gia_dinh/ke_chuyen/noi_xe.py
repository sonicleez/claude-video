#!/usr/bin/env python3
"""noi_xe.py KEY [MUTE_FROM MUTE_TO] : join for a travelling shot where clip b starts a little wider than clip a ends.
Finds the zoom that lays the people of b's first picture on a's last one, starts b with that zoom, eases out in 2 s, dissolves 8 frames.
Engine noise is lowered; MUTE_FROM-MUTE_TO (seconds of b) is replaced by clean engine sound from b 3.0 s on. Reads clip_a_goc/clip_b_goc, writes clip_a/clip_b."""
import subprocess as s, sys, cv2, numpy as np
k = sys.argv[1]; W, H, N, OUT = 720, 1280, 8, 48; CL = "highpass=f=110,afftdn=nr=12:nf=-32"
def rd(f, *o): return np.frombuffer(s.run(["ffmpeg", "-v", "error", *o, "-i", f, "-vf", "fps=24,scale=720:1280", "-frames:v", "60", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], capture_output=True).stdout, np.uint8).reshape(-1, H, W, 3)
A = rd(f"{k}/clip_a_goc.mp4", "-sseof", "-1")[-N:]; B = rd(f"{k}/clip_b_goc.mp4")
o = cv2.ORB_create(4000); m = np.zeros((H, W), np.uint8); m[130:720, 30:680] = 255; g = lambda x: cv2.cvtColor(x, cv2.COLOR_BGR2GRAY)
p, d = o.detectAndCompute(g(A[N//2]), m); q, e = o.detectAndCompute(g(B[N//2]), m); M = cv2.BFMatcher(cv2.NORM_HAMMING, True).match(e, d)
T, inl = cv2.estimateAffinePartial2D(np.float32([q[t.queryIdx].pt for t in M]), np.float32([p[t.trainIdx].pt for t in M]), ransacReprojThreshold=5)
z, tx, ty = float(np.hypot(T[0, 0], T[1, 0])), T[0, 2], T[1, 2]; print("zoom %.3f shift %.0f %.0f inliers %d/%d" % (z, tx, ty, inl.sum(), len(M)))
def warp(f, i):
    t = 1 - min(1, max(0, i - N) / (OUT - N)); t = t * t * (3 - 2 * t); c = 1 + (z - 1) * t
    return cv2.warpAffine(f, np.float32([[c, 0, tx * t], [0, c, ty * t]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def enc(out, af, inputs):
    return s.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "720x1280", "-r", "24", "-i", "-", *inputs, "-filter_complex", af, "-map", "0:v", "-map", "[o]", "-c:v", "libx264", "-crf", "12", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", out], stdin=s.PIPE)
def stream(f): return s.Popen(["ffmpeg", "-v", "error", "-i", f, "-vf", "fps=24,scale=720:1280", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=s.PIPE)
n = int(s.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f"{k}/clip_a_goc.mp4"], capture_output=True, text=True).stdout.strip().strip(","))
x = enc(f"{k}/clip_a.mp4", f"[1:a]{CL}[a];[2:a]{CL},atrim=0:{N/24}[b];[a][b]acrossfade=d={N/24}[o]", ["-i", f"{k}/clip_a_goc.mp4", "-i", f"{k}/clip_b_goc.mp4"])
r = stream(f"{k}/clip_a_goc.mp4")
for i in range(n):
    b = r.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    f = np.frombuffer(b, np.uint8).reshape(H, W, 3); j = i - (n - N)
    if j >= 0: f = cv2.addWeighted(f, 1 - (j + 1) / (N + 1), warp(B[j], j), (j + 1) / (N + 1), 0)
    x.stdin.write(f.tobytes())
x.stdin.close(); x.wait()
# sound of b: cleaned, the muted part replaced by engine sound from 3.0 s on (0.15 s blends), first N frames are already in a
w = np.frombuffer(s.run(["ffmpeg", "-v", "error", "-i", f"{k}/clip_b_goc.mp4", "-af", CL, "-ac", "2", "-ar", "48000", "-f", "f32le", "-"], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
if len(sys.argv) > 3:
    u, v, c = int(float(sys.argv[2]) * 48000), int(float(sys.argv[3]) * 48000), 7200; L = v - u; e = np.ones((L, 1), np.float32); e[:c, 0] = np.linspace(0, 1, c); e[-c:, 0] = np.linspace(1, 0, c)
    w[u:v] = w[u:v] * (1 - e) + w[3 * 48000:3 * 48000 + L] * e
w = w[N * 2000:]; raw = f"{k}/b_tieng.f32"; w.tofile(raw)
x = enc(f"{k}/clip_b.mp4", "[1:a]anull[o]", ["-f", "f32le", "-ar", "48000", "-ac", "2", "-i", raw]); r = stream(f"{k}/clip_b_goc.mp4"); i = 0
while len(b := r.stdout.read(W * H * 3)) == W * H * 3:
    if i >= N: x.stdin.write((warp(np.frombuffer(b, np.uint8).reshape(H, W, 3), i).tobytes() if i < OUT else b))
    i += 1
x.stdin.close(); x.wait()
import os; os.remove(raw)
