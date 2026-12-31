#!/usr/bin/env python3
"""Join the scene clips into one 1080x1920 video with a title and subtitles.

  dung_phim.py phim.json OUT.mp4

phim.json: {"title": ["line 1", "line 2"], "note": "small line at the bottom",
            "scenes": [{"clip": "canh_01.mp4", "end"?: 5.5,
                        "subs": [[0.0, 2.6, "text"], ...]}]}
Paths are relative to phim.json.
"""
import json, subprocess, sys, tempfile
from pathlib import Path

FONT = Path(__file__).resolve().parents[1] / "itera_kit/public/fonts/BeVietnamPro-Bold.ttf"


def main():
    spec_path, out = Path(sys.argv[1]), Path(sys.argv[2])
    spec, root = json.loads(spec_path.read_text()), spec_path.parent
    with tempfile.TemporaryDirectory() as tmp:
        tmp, count = Path(tmp), 0

        def text(value, size, y, color="white", box=None, when=None):
            nonlocal count
            count += 1
            f = tmp / f"t{count}.txt"      # textfile avoids every quoting problem
            f.write_text(value)
            s = (f"drawtext=fontfile={FONT}:textfile={f}:expansion=none:fontsize={size}:fontcolor={color}"
                 f":x=(w-tw)/2:y={y}:line_spacing=10:text_align=C")
            s += f":box=1:boxcolor={box}:boxborderw=18" if box else ":borderw=5:bordercolor=black@0.75"
            return s + (f":enable='between(t,{when[0]},{when[1]})'" if when else "")

        args, graph = ["ffmpeg", "-v", "error", "-y"], []
        for i, sc in enumerate(spec["scenes"]):
            args += (["-t", str(sc["end"])] if sc.get("end") else []) + ["-i", str(root / sc["clip"])]
            chain = ["scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos", "crop=1080:1920",
                     "fps=30", "setsar=1"]
            chain += [text(t, 54, 1400, when=(a, b)) for a, b, t in sc.get("subs", [])]
            graph.append(f"[{i}:v]{','.join(chain)}[v{i}]")
            graph.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}]")
        n = len(spec["scenes"])
        graph.append("".join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[v][a]")
        over = [text(spec["title"][0], 58, 190)]
        if len(spec["title"]) > 1:
            over.append(text(spec["title"][1], 58, 285, "0x1c1c1c", "0xF2B33D"))
        if spec.get("note"):
            over.append(text(spec["note"], 28, 1560, "white@0.85"))
        graph.append(f"[v]{','.join(over)}[vo];[a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[ao]")
        args += ["-filter_complex", ";".join(graph), "-map", "[vo]", "-map", "[ao]", "-c:v", "libx264", "-crf", "19",
                 "-preset", "fast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(out)]
        subprocess.run(args, check=True)


if __name__ == "__main__":
    main()
