"""Cut a 60-90 s TikTok/Reels version from a rendered episode by keeping chosen lines.

usage: python3 cut_short.py <episode.mp4> <props.json> <out.mp4> 0,2,3,6,...
Each kept line k plays [scene_k.start, next scene start); the outro (endStart..total) is always appended.
"""
import json, subprocess, sys

src, props, out, keep = sys.argv[1], sys.argv[2], sys.argv[3], [int(x) for x in sys.argv[4].split(",")]
p = json.load(open(props)); st = [s["start"] for s in p["scenes"]] + [p["endStart"]]
segs = [(st[k], st[k + 1]) for k in keep] + [(p["endStart"], p["total"])]
F = 0.04
parts, labels = [], ""
for i, (a, b) in enumerate(segs):
    d = b - a
    parts.append(f"[0:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS[v{i}];"
                 f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d={F},afade=t=out:st={max(0, d - F):.3f}:d={F}[a{i}];")
    labels += f"[v{i}][a{i}]"
fc = "".join(parts) + f"{labels}concat=n={len(segs)}:v=1:a=1[v][a]"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-filter_complex", fc, "-map", "[v]", "-map", "[a]",
                "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                "-movflags", "+faststart", out], check=True)
print(out, round(sum(b - a for a, b in segs), 1), "s")
