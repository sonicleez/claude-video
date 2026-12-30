"""python3 assets/songni/make.py voice|render 1 2 3 ...  (chạy trong itera_kit; cần API_Itera cho voice)
voice: mỗi ngày một file giọng đọc -> STT lấy mốc từ -> props. render: Remotion -> out/songni/ngayNN.mp4 (-14 LUFS)."""
import json, os, re, shutil, subprocess, sys, time, unicodedata, difflib, urllib.request, uuid
from concurrent.futures import ThreadPoolExecutor
B = "https://api.itera102.space"; UA = "tts-client/1.0"; VOICE = "56f7e4d6-d013-478e-851f-ca4ab5da70a0"  # MiniMax "Podcast nữ" (người dùng chọn 30/12/2026)
PLAN = {p["n"]: p for p in json.load(open("assets/songni/plan.json", encoding="utf-8"))}
SAY = [("SongNi", "Song Ni"), ("Tag ", "Tác ")]
def http(m, u, data=None, h=None):
    for i in range(6):
        try: return urllib.request.urlopen(urllib.request.Request(u, data=data, method=m, headers={"xi-api-key": os.environ["API_Itera"], "User-Agent": UA, **(h or {})}), timeout=120).read()
        except Exception:
            if i == 5 or (m == "POST" and "text-to-speech" in u): raise
            time.sleep(2*(i+1))
def wait(p):
    for _ in range(150):
        r = json.loads(http("GET", B+p))
        if r["status"] in ("completed", "failed"): return r
        time.sleep(2)
    raise TimeoutError(p)
def say(t):
    for a, b in SAY: t = t.replace(a, b)
    return t
norm = lambda w: re.sub(r"[^\w]", "", unicodedata.normalize("NFC", w).lower())
def stt(path):
    b = uuid.uuid4().hex
    body = b"".join(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in [("language_code","vi"),("tag_audio_events","false")])
    body += f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode() + open(path,"rb").read() + f"\r\n--{b}--\r\n".encode()
    r = wait("/v1/speech-to-text/" + json.loads(http("POST", B+"/v1/speech-to-text", body, {"Content-Type": f"multipart/form-data; boundary={b}"}))["task_id"])
    return r["result"]
def voice(n):
    p = PLAN[n]; w = f"assets/shorts/songni"; os.makedirs(w, exist_ok=True); os.makedirs("public/shorts/songni", exist_ok=True); os.makedirs("out/songni", exist_ok=True)
    f = f"{w}/{p['id']}.mp3"; cost = 0
    if p["old"] and not os.path.exists(f) and os.path.exists(o := f"{w}/ngay{p['old']:02d}.mp3"): shutil.copy(o, f)
    if not os.path.exists(f):
        r = json.loads(http("POST", f"{B}/v1/text-to-speech/{VOICE}", json.dumps({"text": say("\n\n".join(p["voice"])), "provider": "minimax", "model_id": "speech-2.8-hd", "language_code": "Vietnamese", "voice_settings": {"speed": 1.0, "pitch": 0, "vol": 1.0}}).encode(), {"Content-Type": "application/json"}))
        r = wait(f"/v1/history/{r['id']}")
        if r["status"] == "failed": return f"{n} TTS FAILED {r.get('error')}"
        open(f, "wb").write(http("GET", r["result"]["audio_url"])); cost = r.get("credits_deducted") or 0
    want = sum(len(say(v).split()) for v in p["voice"])
    for tr in range(4):  # STT đôi khi bịa câu "đăng ký kênh": nghe lại (đổi âm lượng) khi số từ hụt nhiều
        src = f
        if tr:
            src = f"out/songni/{p['id']}_stt{tr}.mp3"
            subprocess.run(["ffmpeg","-y","-loglevel","error","-i",f,"-af",f"adelay={tr*150}:all=1,volume={1-0.15*tr}",src], check=True)
        res = stt(src); heard = [x for x in res["words"] if x["type"] == "word"]
        for x in heard: x["start"] = max(0, x["start"]-tr*.15); x["end"] = max(0, x["end"]-tr*.15)
        if len(heard) > want*0.7: break
    else: return f"{n:02d} STT FAILED, chưa ghi props"
    wav = f"public/shorts/songni/{p['id']}.wav"
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",f,"-af","loudnorm=I=-16:TP=-1.5:LRA=11","-ar","48000",wav], check=True)
    dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",wav]))
    toks = [(t, k) for k, v in enumerate(p["voice"]) for t in say(v).split()]
    A = [norm(t) for t, _ in toks]; H = [norm(x["text"]) for x in heard]
    m = difflib.SequenceMatcher(None, A, H, autojunk=False); T = [None]*len(A)
    for a, b, l in m.get_matching_blocks():
        for i in range(l): T[a+i] = (heard[b+i]["start"], heard[b+i]["end"])
    ratio = sum(t is not None for t in T)/len(T)
    i = 0
    while i < len(T):  # nội suy các từ STT nghe lệch
        if T[i] is None:
            j = i
            while j < len(T) and T[j] is None: j += 1
            a = T[i-1][1] if i else 0.0; b = T[j][0] if j < len(T) else dur; b = max(b, a); st = (b-a)/(j-i)
            for q in range(i, j): T[q] = (a+st*(q-i), a+st*(q-i+1))
            i = j
        else: i += 1
    words, i = [], 0
    while i < len(toks):
        t, k = toks[i]; e = i
        if t == "Song" and i+1 < len(toks) and toks[i+1][0].startswith("Ni"): t = "SongNi" + toks[i+1][0][2:]; e = i+1
        if t == "Tác": t = "Tag"
        words.append({"t": t, "s": round(T[i][0],3), "e": round(T[e][1],3), "k": k}); i = e+1
    starts = [next(x["s"] for x in words if x["k"] == k) for k in range(len(p["voice"]))]; starts[0] = 0
    json.dump({**{k: v for k, v in p.items() if k != "voice"}, "words": words, "starts": starts, "dur": round(dur,3)}, open(f"out/songni/{p['id']}.json","w",encoding="utf-8"), ensure_ascii=False)
    miss = " ".join(f"{'/'.join(A[a:b])}->{'/'.join(H[c:d])}" for tag,a,b,c,d in m.get_opcodes() if tag != "equal")
    return f"{n:02d} {dur:.1f}s credits={cost} match={ratio:.0%} starts={starts} | {miss}"
BUNDLE = os.environ.get("SONGNI_BUNDLE", "src/songni/index.tsx")  # bundle dựng sẵn cho nhanh
def render(n):
    i = PLAN[n]["id"]; o = f"out/songni/{i}"
    subprocess.run(["npx","remotion","render",BUNDLE,"PhongThuy",f"{o}.raw.mp4",f"--props={o}.json","--crf=23","--log=error"], check=True)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",f"{o}.raw.mp4","-c:v","copy","-af","loudnorm=I=-14:TP=-1.5:LRA=11","-ar","48000","-c:a","aac","-b:a","160k","-movflags","+faststart",f"{o}.mp4"], check=True)
    os.remove(f"{o}.raw.mp4"); return f"{i} rendered"
if __name__ == "__main__":
    days = [int(x) for x in sys.argv[2:]]
    with ThreadPoolExecutor(4 if sys.argv[1] == "voice" else 1) as ex:
        for r in ex.map(voice if sys.argv[1] == "voice" else render, days): print(r, flush=True)
