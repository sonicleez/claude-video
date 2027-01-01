#!/usr/bin/env python3
"""One film from ONE long Muse clip (25-30 s, no joining).

  lien_mach.py jobs KEY...   KEY/lien.json (then: muse.py batch KEY/lien.json KEY)
  lien_mach.py phim KEY...   listen to KEY/lien.mp4, put title, subtitles and AI note on the uncut clip -> KEY/film_lien.mp4
"""
import difflib, json, re, subprocess, sys, unicodedata
from pathlib import Path

HERE = Path(__file__).resolve().parent
CAST = json.loads((HERE.parent / "cast_da_chon.json").read_text())
SECONDS, ENDING = 30, 5     # the last ENDING seconds have no words: the story settles, the camera pulls back


def script_of(k):
    """kich_ban.json plus KEY/lien_canh.json: one place for the whole film, what happens in each beat, changed lines"""
    d = HERE / k
    script, one = json.loads((d / "kich_ban.json").read_text()), json.loads((d / "lien_canh.json").read_text())
    if "script" in one:       # the whole film rewritten for one place: [{"speaker", "line", "beat"}]
        script["scenes"] = [{"cast": [x["speaker"]], **x} for x in one["script"]]
        one = {**one, "beats": [x["beat"] for x in one["script"]], "lines": {}}
        return script, one
    for i, s in enumerate(script["scenes"], 1):
        s["line"] = one["lines"].get(str(i), s["line"])
    script["scenes"] += one.get("more", [])         # closing answer: {"cast": [], "speaker": "ba", "line": "..."}
    return script, one


def jobs(k):
    """References = the characters + one empty picture of the place, each named in the prompt."""
    script, one = script_of(k)
    scenes = script["scenes"]
    who = list(dict.fromkeys(c for s in scenes for c in s["cast"]))
    role = {c: CAST[c]["look"].split(":")[0] for c in who}
    step, n = (SECONDS - ENDING) / len(scenes), len(who)
    refs = "\n".join(f"- Image {i}: CHARACTER, {CAST[c]['look']}. Take the face, hair, body and clothes from it; ignore its background. "
                     f"Speaks in {CAST[c]['voice']}." for i, c in enumerate(who, 1))
    beats = "\n".join(f"{i * step:.1f}-{(i + 1) * step:.1f}s: {b} Only {role[s['speaker']]} speaks: \"{s['line']}\""
                      for i, (s, b) in enumerate(zip(scenes, one["beats"])))
    prompt = (f"Photorealistic vertical {SECONDS}-second film scene of a Vietnamese family.\nREFERENCES\n{refs}\n"
              f"- Image {n + 1}: LOCATION, {one['look']}. This is the only place in the film. Put the characters inside it.\n"
              f"LOCATION RULE: the whole film happens in this one location. Walls, furniture, plants, objects and light stay exactly as in image {n + 1} "
              "from the first to the last second. Never change to another place, room, house or time of day.\n"
              f"SCENE: {one['set_up']} Exactly these {n} people in the foreground, always the same faces and clothes.\n"
              "CAMERA: one single continuous take, no cuts. Medium shot at eye level with everybody in frame, faces clearly visible; very slow, "
              "gentle camera movement that keeps the location recognisable behind them.\n"
              f"TIMELINE\n{beats}\n{SECONDS - ENDING}-{SECONDS}s, ENDING, nobody speaks: {one['ending']} {one.get('last_camera', 'The camera very slowly pulls back to show everybody and the whole place, then rests.')} "
              "Calm, complete, unhurried; the film ends on a still, warm picture, not in the middle of a movement.\n"
              "SOUND: Vietnamese speech with accurate lip sync. Each line is said once, word for word, by the named person only, in its own time "
              "slot, with a short pause after it. No line is repeated, no other words. Natural ambience, no music. No subtitles, no on-screen text.")
    up = "../../"
    (HERE / k / "lien.json").write_text(json.dumps([{"name": "lien", "kind": "video", "aspect": "9:16", "seconds": SECONDS,
        "refs": [up + CAST[c]["ref"] for c in who] + [up + one["place"]], "prompt": prompt}], ensure_ascii=False, indent=1) + "\n")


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
    (script, one), clip = script_of(k), d / "lien.mp4"
    raw = sp.run(["ffmpeg", "-v", "error", "-i", clip, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    seg, _ = model.transcribe(a, language="vi", word_timestamps=True, vad_filter=True, beam_size=5, condition_on_previous_text=False)
    w = [(x.word.strip(), x.start, x.end) for g in seg for x in g.words]
    dur = float(sp.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", clip], capture_output=True, text=True).stdout)
    dur = one.get("end", dur)       # stop before a flaw in the last seconds
    w = [x for x in w if x[1] < dur]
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
            # a first word long before the second is a wrong time mark: start just before the second
            begin = w[i + 1][1] - 0.5 if i + 1 < j and w[i + 1][1] - w[i][1] > 1.2 else w[i][1]
            subs.append([round(max(0, begin - 0.05), 2), w[j - 1][2] + 0.7, wrap(t)])
    for x, y in zip(subs, subs[1:] + [[dur]]):
        x[1] = round(min(x[1], y[0]), 2)
    (d / "phim_lien.json").write_text(json.dumps({"title": script["title"], "note": "Nhân vật và giọng nói tạo bằng AI", "fade": 1.6,
        "scenes": [{"clip": "lien.mp4", "start": 0, "end": round(dur, 2), "subs": subs}]}, ensure_ascii=False, indent=1) + "\n")
    subprocess.run([sys.executable, HERE.parent / "dung_phim.py", d / "phim_lien.json", d / "film_lien.mp4"], check=True)


if __name__ == "__main__":
    if sys.argv[1] == "jobs":
        [jobs(k) for k in sys.argv[2:]]
    else:
        from faster_whisper import WhisperModel
        m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
        [film(k, m) for k in sys.argv[2:]]
