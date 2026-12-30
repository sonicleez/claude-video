"""Tạo ảnh/video bằng máy chủ Muse2API (MUSE2API_BASE_URL). Khóa: network secret của môi trường, hoặc MUSE2API_KEY trong .env ở gốc repo.
python3 assets/songni/muse.py image out.webp "prompt" [--size 9:16] [--ref anh.jpg ...]
python3 assets/songni/muse.py video out.mp4  "prompt" [--size 9:16] [--sec 6] [--ref khung_dau.jpg ...]   (4-30 giây; 1 ảnh = khung đầu)"""
import argparse, base64, hashlib, json, mimetypes, os, sys, time, urllib.request
ENV = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../../.env")
if os.path.exists(ENV):
    for l in open(ENV, encoding="utf-8"):
        k, _, v = l.strip().partition("=")
        if k.startswith("MUSE2API_") and v: os.environ.setdefault(k, v)
BASE = os.environ.get("MUSE2API_BASE_URL", "https://muse.itera103.space").rstrip("/")
def http(method, path, body=None, idem=None):
    h = {"User-Agent": "tts-client/1.0", "Content-Type": "application/json"}
    if os.environ.get("MUSE2API_KEY"): h["Authorization"] = "Bearer " + os.environ["MUSE2API_KEY"]
    if idem: h["Idempotency-Key"] = idem
    return urllib.request.urlopen(urllib.request.Request(BASE + path, data=json.dumps(body).encode() if body else None, method=method, headers=h), timeout=120).read()
def make(kind, out, prompt, size="9:16", sec=6, refs=()):
    b = {"model": f"muse-{kind}-2.0", "prompt": prompt, "size": size}
    if kind == "video": b["duration"] = sec
    if refs: b["images"] = [{"url": f"data:{mimetypes.guess_type(r)[0]};base64,{base64.b64encode(open(r,'rb').read()).decode()}"} for r in refs]
    p = "/v1/videos" if kind == "video" else "/v1/images/tasks"
    tid = json.loads(http("POST", p, b, hashlib.sha256((out + json.dumps(b)).encode()).hexdigest()[:32]))["id"]
    print(tid, flush=True)
    for _ in range(150):
        s = json.loads(http("GET", f"{p}/{tid}")); st = s.get("status")
        if st in ("completed", "succeeded"): open(out, "wb").write(http("GET", f"{p}/{tid}/content")); print("xong", out); return
        if st in ("failed", "error"): sys.exit(f"LỖI {s.get('error')}")
        time.sleep(4)
    sys.exit(f"Quá 10 phút, xem lại task {tid}")
if __name__ == "__main__":
    a = argparse.ArgumentParser(); a.add_argument("kind", choices=["image", "video"]); a.add_argument("out"); a.add_argument("prompt")
    a.add_argument("--size", default="9:16"); a.add_argument("--sec", type=int, default=6); a.add_argument("--ref", nargs="*", default=[])
    x = a.parse_args(); make(x.kind, x.out, x.prompt, x.size, x.sec, x.ref)
