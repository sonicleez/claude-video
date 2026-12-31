#!/usr/bin/env python3
"""Make many films of the plan at once.

  san_xuat.py anh  02a 02b ...      stills (a still that copies an earlier one waits for it)
  san_xuat.py clip 02a 02b ...      clips
  san_xuat.py phim 02a 02b ...      listen to the clips, write phim.json, join film.mp4, report lines that sound different
Finished files are kept: delete a still or clip to make it again. LOOK at the stills before making clips.
With --cho a stage keeps running and takes every film that has a file KEY/duyet ("approved").
"""
import difflib, json, re, subprocess, sys, threading, time, urllib.error
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
import muse  # noqa: E402

JOBS = 6     # Muse answers 429 above this


def make(kind, keys, wait=False):
    """Works through every missing file, in film order. Job files are read again each time, so a corrected scene is
    redone by writing its new job and deleting the old file. A key with a file KEY/duyet is approved for clips."""
    ext, busy, bad, lock = (".jpg" if kind == "anh" else ".mp4"), set(), {}, threading.Lock()

    def pick():
        left = False
        for k in keys:
            if kind == "clip" and wait and not (HERE / k / "duyet").exists():
                left = True
                continue
            for j in json.loads((HERE / k / f"{kind}.json").read_text()):
                me = (k, j["name"])
                if (HERE / k / (j["name"] + ext)).exists() or bad.get(me, 0) >= 5:
                    continue
                left = True
                if me not in busy and all((HERE / k / r).exists() for r in j["refs"]) and not (busy & {(k, r[:-4]) for r in j["refs"]}):
                    busy.add(me)
                    return k, j
        return left

    def work():
        while True:
            with lock:
                try:
                    got = pick()
                except (json.JSONDecodeError, FileNotFoundError):     # job file being rewritten
                    got = True
            if got is False and not wait:
                return
            if isinstance(got, bool):
                time.sleep(5)
                continue
            k, j = got
            me, line, fails = (k, j["name"]), "", 1
            try:
                line = muse.run(j, HERE / k, HERE / k)
            except urllib.error.HTTPError as e:
                line = f"FAIL {j['name']}: HTTP {e.code} {e.read()[:200].decode(errors='replace')}"
                if e.code == 429 or e.code >= 500:   # refused or server down, nothing was started
                    fails = 0
                    time.sleep(10 if e.code == 429 else 60)
            except Exception as e:
                line = f"FAIL {j['name']}: {e!r}"
                fails = 5                   # unclear: look before sending twice
            if "cooling down" in line:          # accounts resting: wait, this is not the scene's fault
                fails = 0
                left = re.search(r"~(\d+)m", line)
                time.sleep(min(600, 60 * int(left[1]) if left else 60) + 5)
            with lock:
                busy.discard(me)
                if line.startswith("FAIL"):
                    bad[me] = bad.get(me, 0) + (5 if "timeout" in line else fails)
            if "429" not in line:
                print(k, line[:220], "GIVEN UP" if bad.get(me, 0) >= 5 else "", flush=True)

    ts = [threading.Thread(target=work) for _ in range(JOBS)]
    [t.start() for t in ts]
    [t.join() for t in ts]
    print("STOPPED", kind, flush=True)


def plain(t):
    return re.sub(r"[^\w ]", " ", t.lower()).split()


def wrap(t):
    if len(t) <= 31:
        return t
    cut = min((i for i, c in enumerate(t) if c == " "), key=lambda i: abs(i - len(t) / 2) - (6 if t[i - 1] in ",.?!" else 0))
    return t[:cut] + "\n" + t[cut + 1:]


def films(keys, wait=False):
    import numpy as np
    from faster_whisper import WhisperModel
    model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)

    def hear(f):
        cache = f.with_suffix(".words.json")
        if cache.exists() and cache.stat().st_mtime > f.stat().st_mtime:
            return json.loads(cache.read_text())
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True).stdout
        a = np.frombuffer(raw, np.int16).astype("float32") / 32768
        seg, _ = model.transcribe(a, language="vi", beam_size=5, word_timestamps=True)
        w = [[x.word.strip(), round(x.start, 2), round(x.end, 2)] for g in seg for x in g.words]
        cache.write_text(json.dumps([round(len(a) / 16000, 2), w], ensure_ascii=False))
        return json.loads(cache.read_text())

    def ready(k):
        d = HERE / k
        c = [d / f"c{i}.mp4" for i in range(1, 6)]
        if not (d / "duyet").exists() or not all(x.exists() for x in c):
            return False
        f, extra = d / "film.mp4", [d / "sua.json"] if (d / "sua.json").exists() else []
        return not f.exists() or f.stat().st_mtime < max(x.stat().st_mtime for x in c + extra)

    def queue():
        if not wait:
            yield from keys
            return
        while True:
            k = next((k for k in keys if ready(k)), None)
            if k:
                yield k
            else:
                time.sleep(5)

    for k in queue():
        d = HERE / k
        script, fix = json.loads((d / "kich_ban.json").read_text()), {}
        if (d / "sua.json").exists():       # hand corrections per scene, e.g. {"c5": {"hide_title": true}}
            fix = json.loads((d / "sua.json").read_text())
        scenes = []
        for s in script["scenes"]:
            dur, w = hear(d / f"{s['name']}.mp4")
            said, want = plain(" ".join(x[0] for x in w)), plain(s["line"])
            score = difflib.SequenceMatcher(None, said, want).ratio()
            if score < 0.999:
                print(f"{k}/{s['name']} {score:.2f} | {s['line']} | {' '.join(x[0] for x in w)}", flush=True)
            # babble after the line: keep the words that fit the script best and cut before the rest
            fit = max(range(1, len(w) + 1), key=lambda n: difflib.SequenceMatcher(None, plain(" ".join(x[0] for x in w[:n])), want).ratio(), default=0)
            stop = max(w[fit - 1][2] + 0.1, w[fit][1] - 0.1) if len(w) - fit >= 2 else dur
            if stop < dur:
                print(f"{k}/{s['name']} CUT at {stop:.2f} before: {' '.join(x[0] for x in w[fit:])}", flush=True)
                w = w[:fit]
            t0, t1 = (w[0][1], w[-1][2]) if w else (0, dur)
            start = max(0, round(t0 - 0.35, 2))
            end = min(stop, max(t1 + 1.3, start + 3.8))
            parts = re.findall(r"[^.?!]+[.?!]+[\"”]?|[^.?!]+$", s["line"])
            parts = [p.strip() for p in parts if p.strip()]
            rows = []                       # very short sentences share one subtitle
            for p in parts:
                if rows and len(plain(rows[-1] + p)) <= 7:
                    rows[-1] += " " + p
                else:
                    rows.append(p)
            total, seen, subs = len(want), 0, []
            for i, p in enumerate(rows):
                at = seen / total
                seen += len(plain(p))
                a = w[min(len(w) - 1, round(at * len(w)))][1] if w else 0
                subs.append([round(max(start, a - 0.05), 2), 0, wrap(p)])
            for i, x in enumerate(subs):
                x[1] = subs[i + 1][0] if i + 1 < len(subs) else round(min(end, t1 + 0.7), 2)
            scenes.append({"clip": s["name"] + ".mp4", "start": start, "end": round(end, 2), "subs": subs, **fix.get(s["name"], {})})
        (d / "phim.json").write_text(json.dumps({"title": script["title"], "note": "Nhân vật và giọng nói tạo bằng AI", "scenes": scenes},
                                                ensure_ascii=False, indent=1) + "\n")
        subprocess.run([sys.executable, HERE.parent / "dung_phim.py", d / "phim.json", d / "film.mp4"], check=True)
        n = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", d / "film.mp4"], capture_output=True, text=True)
        print("FILM", k, n.stdout.strip(), flush=True)


if __name__ == "__main__":
    what, keys, wait = sys.argv[1], [a for a in sys.argv[2:] if a != "--cho"], "--cho" in sys.argv   # --cho: keep waiting for approved films
    films(keys, wait) if what == "phim" else make(what, keys, wait)
