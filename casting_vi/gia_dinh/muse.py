#!/usr/bin/env python3
"""Muse client (muse.itera103.space): images and videos with character references.

  muse.py batch jobs.json OUTDIR [-j 4] [--force]

jobs.json is a list of {"name", "kind": "image"|"video", "prompt", "aspect"?,
"seconds"?, "refs"?: [local paths, relative to jobs.json]}. Finished files are
skipped, so a failed batch can simply be run again. Auth is added by the
environment's proxy; set MUSE_API_KEY only when running somewhere else.
"""
import argparse, base64, json, mimetypes, os, subprocess, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

BASE = os.environ.get("MUSE_BASE", "https://muse.itera103.space")


def call(path, body=None, raw=False):
    url = path if path.startswith("http") else BASE + path
    headers = {"User-Agent": "family-video/1.0", "Content-Type": "application/json"}
    if os.environ.get("MUSE_API_KEY"):
        headers["Authorization"] = "Bearer " + os.environ["MUSE_API_KEY"]
    req = urllib.request.Request(url, json.dumps(body).encode() if body else None, headers)
    with urllib.request.urlopen(req, timeout=120) as r:
        data = r.read()
    return data if raw else json.loads(data)


def data_uri(path):
    mime = mimetypes.guess_type(str(path))[0] or "image/jpeg"
    return f"data:{mime};base64," + base64.b64encode(Path(path).read_bytes()).decode()


def run(job, root, out, force=False):
    video = job.get("kind", "image") == "video"
    dest = out / (job["name"] + (".mp4" if video else ".jpg"))
    if dest.exists() and not force:
        return f"skip {dest.name}"
    body = {"model": "muse-video-2.0" if video else "muse-image-2.0", "prompt": job["prompt"],
            "aspect_ratio": job.get("aspect", "9:16")}
    if job.get("refs"):
        body["images"] = [data_uri(root / r) for r in job["refs"]]
    if video:
        body["seconds"] = job.get("seconds", 6)
    else:
        body["async"] = True
    path = "/v1/videos" if video else "/v1/images/tasks"
    # Submit once: a retry after an unclear failure could start the job twice.
    task = call(path, body)
    tid = task.get("task_id") or task["id"]
    end = time.time() + (1500 if video else 480)
    while time.time() < end:
        time.sleep(8 if video else 4)
        try:
            state = call(f"{path}/{tid}")
        except OSError:             # network trouble while asking: the task itself goes on
            continue
        if state["status"] in ("completed", "succeeded", "success"):
            try:
                data = call(f"{path}/{tid}/content", raw=True)
            except OSError:
                continue
            tmp = dest.with_suffix(".part")
            tmp.write_bytes(data)
            if not video and not data.startswith(b"\xff\xd8"):   # Muse sometimes returns WebP or PNG
                jpg = dest.with_name(dest.stem + ".tmp.jpg")
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-frames:v", "1", "-q:v", "2", str(jpg)], check=True)
                jpg.replace(tmp)
            tmp.rename(dest)
            return f"ok {dest.name} {len(data) // 1024}KB"
        if state["status"] in ("failed", "error", "cancelled"):
            return f"FAIL {dest.name}: {json.dumps(state.get('error'), ensure_ascii=False)}"
    return f"FAIL {dest.name}: timeout, task {tid}"


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("cmd", choices=["batch"])
    p.add_argument("jobs", type=Path)
    p.add_argument("out", type=Path)
    p.add_argument("-j", type=int, default=4)
    p.add_argument("--only", help="comma-separated job names")
    p.add_argument("--force", action="store_true")
    a = p.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    jobs = json.loads(a.jobs.read_text())
    if a.only:
        jobs = [j for j in jobs if j["name"] in a.only.split(",")]
    failed = 0

    def safe(job):
        try:
            # A task that ended as failed made nothing, so it is safe to send again;
            # the service then picks another of its accounts. Timeouts are not resent.
            for _ in range(4):
                line = run(job, a.jobs.parent, a.out, a.force)
                if not (line.startswith("FAIL") and ("Session expired" in line or "disabled on this account" in line)):
                    break
            return line
        except urllib.error.HTTPError as e:
            return f"FAIL {job['name']}: HTTP {e.code} {e.read()[:300].decode(errors='replace')}"
        except Exception as e:
            return f"FAIL {job['name']}: {e!r}"

    with ThreadPoolExecutor(a.j) as ex:
        for line in ex.map(safe, jobs):
            print(line, flush=True)
            failed += line.startswith("FAIL")
    sys.exit(bool(failed))


if __name__ == "__main__":
    main()
