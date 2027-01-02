#!/usr/bin/env python3
"""noi_may.py KEY END SCALE X Y : hide a join where clip b starts a little closer than clip a ends.
Push in on the last 1.5 s of clip_a_goc.mp4 (kept to END seconds) to the crop window of size SCALE at X,Y (720x1280), blend 7 frames into clip_b_goc.mp4; writes clip_a.mp4 and clip_b.mp4."""
import subprocess as s, sys, cv2, numpy as np
k, end, sc, X, Y = sys.argv[1], *map(float, sys.argv[2:]); W, H, N = 720, 1280, 7
def frames(f, n): return np.frombuffer(s.run(["ffmpeg", "-v", "error", "-i", f, "-vf", "fps=24,scale=720:1280", "-frames:v", str(n), "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], capture_output=True).stdout, np.uint8).reshape(-1, H, W, 3)
n = round(end * 24); A = frames(f"{k}/clip_a_goc.mp4", n); B = frames(f"{k}/clip_b_goc.mp4", N); n = len(A); push = 36
enc = s.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "720x1280", "-r", "24", "-i", "-", "-i", f"{k}/clip_a_goc.mp4", "-i", f"{k}/clip_b_goc.mp4", "-filter_complex",
  f"[1:a]atrim=0:{n/24},asetpts=PTS-STARTPTS[a];[2:a]atrim=0:{N/24},asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d={N/24}[o]", "-map", "0:v", "-map", "[o]", "-c:v", "libx264", "-crf", "12", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", f"{k}/clip_a.mp4"], stdin=s.PIPE)
for i, f in enumerate(A):
    t = min(1, max(0, (i - (n - N - push)) / push)); t = t * t * (3 - 2 * t)
    if t > 0:
        z = 1 - (1 - sc) * t; f = cv2.warpAffine(f, np.float32([[1 / z, 0, -X * t / z], [0, 1 / z, -Y * t / z]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    j = i - (n - N)
    if j >= 0: f = cv2.addWeighted(f, 1 - (j + 1) / (N + 1), B[j], (j + 1) / (N + 1), 0)
    enc.stdin.write(f.tobytes())
enc.stdin.close(); enc.wait()
s.run(["ffmpeg", "-v", "error", "-y", "-i", f"{k}/clip_b_goc.mp4", "-filter_complex", f"[0:v]fps=24,trim=start_frame={N},setpts=PTS-STARTPTS[v];[0:a]atrim=start={N/24},asetpts=PTS-STARTPTS[a]", "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "12", "-preset", "veryfast", "-c:a", "aac", "-b:a", "256k", f"{k}/clip_b.mp4"], check=True)
