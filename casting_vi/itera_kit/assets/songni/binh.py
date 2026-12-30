"""Dây chuyền video Thầy Bình (chạy trong itera_kit): python3 assets/songni/binh.py voice|submit|poll|check|render N [N...]
voice: giọng Quang Linh + mốc chữ + cắt 5 đoạn; submit/poll: 5 clip Muse nhép miệng mỗi bài; render: ghép (SONGNI_BUNDLE). Bước nào xong rồi thì bỏ qua."""
import json, os, sys, subprocess, math, base64, time
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import muse
ns = {"__name__": "songni_make", "__file__": os.path.join(H, "make.py")}; exec(open(os.path.join(H, "make.py")).read(), ns)
P = {p["n"]: p for p in json.load(open(f"{H}/plan_binh.json", encoding="utf-8"))}
VOICE = "DCdt5iLtRpl9QTZD8I9F"  # Nguyễn Tuệ, người dùng chốt 30/12/2026
KF = "ABABA"
ACT = ["leans in slightly with a knowing smile, one hand gestures", "explains calmly, small nods, eyebrows lift", "nods and gestures with one open hand", "explains warmly, tilting his head a little", "smiles warmly and nods, hand opens toward the viewer"]
D = lambda i: f"public/songni/binh/{i}"
def voice(n):
    p = P[n]; i = p["id"]; f = f"assets/shorts/songni/{i}.mp3"; os.makedirs(D(i), exist_ok=True); cr = 0
    if not os.path.exists(f):
        r = json.loads(ns["http"]("POST", f"{ns['B']}/v1/text-to-speech/{VOICE}", json.dumps({"text": "\n\n".join(p["voice"]), "provider": "elevenlabs", "model_id": "eleven_v3", "language_code": "vi", "voice_settings": {"stability": 0.5, "speed": 0.95}}).encode(), {"Content-Type": "application/json"}))
        r = ns["wait"](f"/v1/history/{r['id']}")
        if r["status"] == "failed": return f"{i} LỖI GIỌNG {r.get('error')}"
        open(f, "wb").write(ns["http"]("GET", r["result"]["audio_url"])); cr = r.get("credits_deducted")
    ns["PLAN"][n] = {**p, "label": "", "old": None}; msg = ns["voice"](n)
    j = f"out/songni/{i}.json"; d = json.load(open(j)); B = d["starts"] + [d["dur"]]; d["sig"] = True
    d["clips"] = [{"src": f"songni/binh/{i}/c{k}.mp4", "at": max(0, B[k]-.12) if k else 0, "zoom": [1, 1, 1.1, 1, 1][k]} for k in range(5)]
    json.dump(d, open(j, "w"), ensure_ascii=False); secs = []
    for k in range(5):
        a = d["clips"][k]["at"]; b = d["clips"][k+1]["at"] if k < 4 else d["dur"] + .3; s = max(4, math.ceil(b - a)); secs.append(s)
        subprocess.run(["ffmpeg","-y","-v","error","-ss",str(a),"-t",str(b-a),"-i",f"public/shorts/songni/{i}.wav","-af",f"apad=whole_dur={s}","-ar","44100","-b:a","160k",f"{D(i)}/seg{k}.mp3"], check=True)
    json.dump(secs, open(f"{D(i)}/secs.json", "w")); return f"{msg} | credits={cr} | giây={secs}"
b64 = lambda f, m: f"data:{m};base64," + base64.b64encode(open(f, "rb").read()).decode()
def submit(t):
    i, k = t; o = f"{D(i)}/c{k}"
    if os.path.exists(o + ".mp4") or os.path.exists(o + ".id"): return f"{i}/{k} bỏ qua"
    body = {"model": "muse-video-2.0", "duration": json.load(open(f"{D(i)}/secs.json"))[k], "size": "9:16", "images": [{"url": b64(f"public/songni/binh/k{KF[k]}.jpg", "image/jpeg")}], "audios": [{"url": b64(f"{D(i)}/seg{k}.mp3", "audio/mpeg")}],
        "prompt": f"Start exactly from the given image as the first frame. The elderly Vietnamese man speaks to the camera in Vietnamese, saying exactly the words in @Audio1 with his lips precisely synchronized to @Audio1, starting immediately; when the voice ends he closes his mouth. He {ACT[k]}. Natural blinking and subtle breathing. His face, hair, goatee and clothes stay exactly the same. The golden goat is a rigid, inanimate metal statue: its head, eyes and body never move. Camera locked off, no zoom, no cut. Realistic documentary footage, natural light. Use @Audio1 as the only speech, no music, no added text."}
    try: j = json.loads(muse.http("POST", "/v1/videos", body))["id"]
    except Exception as e: return f"{i}/{k} LỖI GỬI {(getattr(e,'read',lambda: b'')() or repr(e).encode())[:200]}"
    open(o + ".id", "w").write(j); return f"{i}/{k} {j}"
def poll(ids, limit=50):
    q = [(i, k) for i in ids for k in range(5) if os.path.exists(f"{D(i)}/c{k}.id") and not os.path.exists(f"{D(i)}/c{k}.mp4")]; end = time.time() + limit
    while q and time.time() < end:
        for i, k in q[:]:
            o = f"{D(i)}/c{k}"; t = open(o + ".id").read(); s = json.loads(muse.http("GET", "/v1/videos/" + t)); st = s.get("status")
            if st in ("completed", "succeeded"):
                open(o + ".part", "wb").write(muse.http("GET", f"/v1/videos/{t}/content")); os.rename(o + ".part", o + ".mp4"); q.remove((i, k))
            elif st in ("failed", "error"): print(i, k, "LỖI", str(s.get("error"))[:200]); os.remove(o + ".id"); q.remove((i, k))
        if q: time.sleep(5)
    print("còn chờ:", q)
def env(f):
    import numpy as np
    a = np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","8000","-f","s16le","-"]), np.int16).astype(float); n = len(a)//80
    return np.sqrt((a[:n*80].reshape(n, 80)**2).mean(1))
def sync(i, k):
    """Tiếng trong clip phải trùng đoạn giọng đã gửi; Muse đôi khi tự đọc lại -> miệng lệch."""
    import numpy as np
    x, y = env(f"{D(i)}/seg{k}.mp3"), env(f"{D(i)}/c{k}.mp4"); n = min(len(x), len(y)); return float(np.corrcoef(x[:n], y[:n])[0, 1])
def check(ids):
    """Xóa clip lệch để submit tạo lại."""
    for i in ids:
        for k in range(5):
            o = f"{D(i)}/c{k}"
            if os.path.exists(o + ".mp4") and (c := sync(i, k)) < 0.95:
                os.remove(o + ".mp4"); os.path.exists(o + ".id") and os.remove(o + ".id"); print(f"{i}/{k} lệch tiếng ({c:.2f}), đã xóa")
def render(n):
    i = P[n]["id"]; o = f"out/songni/{i}"
    subprocess.run(["npx","remotion","render",os.environ.get("SONGNI_BUNDLE","src/songni/index.tsx"),"NguoiDan",f"{o}.raw.mp4",f"--props={o}.json","--crf=20","--log=error"], check=True)
    subprocess.run(["ffmpeg","-y","-v","error","-i",f"{o}.raw.mp4","-c:v","copy","-af","loudnorm=I=-14:TP=-1.5:LRA=11","-ar","48000","-c:a","aac","-b:a","192k","-movflags","+faststart",f"{o}.mp4"], check=True)
    os.remove(f"{o}.raw.mp4"); return f"{i} xong"
if __name__ == "__main__":
    N = [int(x) for x in sys.argv[2:]]; ids = [P[n]["id"] for n in N]; c = sys.argv[1]
    if c == "poll": poll(ids)
    elif c == "check": check(ids)
    else:
        with ThreadPoolExecutor({"voice": 3, "submit": 5, "render": 1}[c]) as ex:
            for r in ex.map({"voice": voice, "submit": submit, "render": render}[c], [(i, k) for i in ids for k in range(5)] if c == "submit" else N): print(r, flush=True)
