#!/usr/bin/env python3
"""One film from ONE long Muse clip (25-30 s, no joining).

  lien_mach.py jobs KEY...   KEY/lien.json (then: muse.py batch KEY/lien.json KEY)
  lien_mach.py phim KEY...   listen to KEY/lien.mp4, put title, subtitles and AI note on the uncut clip -> KEY/film_lien.mp4
"""
import difflib, json, re, subprocess, sys, unicodedata
from pathlib import Path

HERE = Path(__file__).resolve().parent
CAST = json.loads((HERE.parent / "cast_da_chon.json").read_text())
SECONDS = 28


def jobs(k):
    d = HERE / k
    scenes = json.loads((d / "kich_ban.json").read_text())["scenes"]
    who = list(dict.fromkeys(c for s in scenes for c in s["cast"]))
    role = {c: CAST[c]["look"].split(":")[0] for c in who}
    step, shots = SECONDS / len(scenes), []
    for i, s in enumerate(scenes):
        shots.append(f"Shot {i + 1} ({i * step:.0f}s-{(i + 1) * step:.0f}s), looks like reference image {i + 1}: {s['scene']} {s['action']} "
                     f"Only {role[s['speaker']]} speaks in this shot, starting about one second after the cut and finishing before the next cut: "
                     f"\"{s['line']}\" Then silence until the cut.")
    prompt = (f"A complete {SECONDS}-second vertical short film about a Vietnamese family, photorealistic, in {len(scenes)} shots with clean cuts. "
              "The reference images are the storyboard, in order: keep the same faces, hair, clothes, places and light in every shot. "
              "Characters: " + " ".join(f"{CAST[c]['look']}; speaks in {CAST[c]['voice']}." for c in who) + "\n" + "\n".join(shots) +
              "\nEach shot has only its own one line. Never say a line in an earlier or later shot and never repeat one. Each line is spoken exactly once, word for word, clearly and naturally, by the named person only, with lip sync and a short "
              "pause after it. No other words at all. The same voice for the same person throughout. Natural ambience, no music, "
              "no subtitles, no on-screen text.")
    (d / "lien.json").write_text(json.dumps([{"name": "lien", "kind": "video", "aspect": "9:16", "seconds": SECONDS,
                                              "refs": [s["name"] + ".jpg" for s in scenes], "prompt": prompt}], ensure_ascii=False, indent=1) + "\n")


def plain(t):
    return re.sub(r"[\W_]+", "", unicodedata.normalize("NFC", t).lower())


def wrap(t):
    if len(t) <= 26:
        return t
    w = t.split()
    i = min(range(1, len(w)), key=lambda i: abs(len(" ".join(w[:i])) - len(" ".join(w[i:]))))
    return " ".join(w[:i]) + "\n" + " ".join(w[i:])


def film(k, model):
    import subprocess as sp, numpy as np
    d = HERE / k
    script, clip = json.loads((d / "kich_ban.json").read_text()), d / "lien.mp4"
    raw = sp.run(["ffmpeg", "-v", "error", "-i", clip, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    seg, _ = model.transcribe(a, language="vi", word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    w = [(x.word.strip(), x.start, x.end) for g in seg for x in g.words]
    dur = float(sp.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", clip], capture_output=True, text=True).stdout)
    print(k, f"{dur:.1f}s heard:", " ".join(f"{x}@{s:.1f}" for x, s, _ in w))
    # split the heard words over the script lines: best total likeness, in order
    lines = [s["line"] for s in script["scenes"]]
    n, like = len(w), lambda i, j, t: difflib.SequenceMatcher(None, plain(" ".join(x[0] for x in w[i:j])), plain(t)).ratio() * len(t)
    best = {0: (0, [])}
    for t in lines:
        best = {j: max((best[i][0] + like(i, j, t), best[i][1] + [(i, j)]) for i in best if i <= j) for j in range(n + 1)}
    subs = []
    for t, (i, j) in zip(lines, best[n][1]):
        said = " ".join(x[0] for x in w[i:j])
        print(f"  {difflib.SequenceMatcher(None, plain(said), plain(t)).ratio():.2f} | {t} | {said}")
        if i < j:
            subs.append([round(max(0, w[i][1] - 0.05), 2), w[j - 1][2] + 0.7, wrap(t)])
    for x, y in zip(subs, subs[1:] + [[dur]]):
        x[1] = round(min(x[1], y[0]), 2)
    (d / "phim_lien.json").write_text(json.dumps({"title": script["title"], "note": "Nhân vật và giọng nói tạo bằng AI",
        "scenes": [{"clip": "lien.mp4", "start": 0, "end": round(dur, 2), "subs": subs}]}, ensure_ascii=False, indent=1) + "\n")
    subprocess.run([sys.executable, HERE.parent / "dung_phim.py", d / "phim_lien.json", d / "film_lien.mp4"], check=True)


if __name__ == "__main__":
    if sys.argv[1] == "jobs":
        [jobs(k) for k in sys.argv[2:]]
    else:
        from faster_whisper import WhisperModel
        m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
        [film(k, m) for k in sys.argv[2:]]
