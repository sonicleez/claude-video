#!/usr/bin/env python3
"""ITERA: khoá 1 giọng duy nhất, đổi 4 cảm xúc bằng thông số (MiniMax Speech 2.8 Turbo).

Cách dùng:
  python3 itera_cam_xuc.py <cam_xuc> "<câu cần đọc>" [file_ra.mp3]
  python3 itera_cam_xuc.py --list            # xem 4 cảm xúc và thông số

cam_xuc: vui | buon | so | kinhdi   (gõ có dấu cũng được: vui, buồn, sợ, kinh dị)

Cần biến môi trường API_Itera (không in ra). Chi phí ~ 0.6 credit/ký tự (MiniMax Turbo).
Mẹo viết câu: buồn/kinh dị dùng "..." để ngập ngừng; sợ hãi dùng câu ngắn + "?!".
Không gửi lại khi đang xử lý (sẽ bị trừ tiền 2 lần); script chỉ gửi 1 lần rồi chờ.
"""
import json, os, sys, time, unicodedata, urllib.request

# ---- GIỌNG KHOÁ CỐ ĐỊNH: đổi ở đây nếu muốn dùng giọng khác cho cả 4 cảm xúc ----
VOICE_ID = "Vietnamese_Articulate_Assistant_v1"   # "Articulate Assistant" (nữ, MiniMax)
PROVIDER = "minimax"
MODEL_ID = "speech-2.8-turbo"
LANGUAGE = "Vietnamese"

EMOTIONS = {  # tốc độ (0.5–2), cao độ (-12..12), âm lượng (0–10)
    "vui":    {"ten": "Vui vẻ, hào hứng",   "speed": 1.2,  "pitch": 2,  "vol": 3.0},
    "buon":   {"ten": "Buồn, trầm lặng",    "speed": 0.8,  "pitch": -3, "vol": 1.5},
    "so":     {"ten": "Kinh ngạc, sợ hãi",  "speed": 1.3,  "pitch": 4,  "vol": 3.5},
    "kinhdi": {"ten": "Kinh dị, ma mị",     "speed": 0.75, "pitch": -6, "vol": 1.2},
}

B = "https://api.itera102.space"
UA = {"User-Agent": "tts-client/1.0"}


def _key(s):
    s = unicodedata.normalize("NFD", s.lower()).replace("đ", "d")
    return "".join(c for c in s if unicodedata.category(c) != "Mn" and c.isalnum())


def _req(method, path, body=None):
    h = {"xi-api-key": os.environ["API_Itera"], "Content-Type": "application/json", **UA}
    r = urllib.request.Request(B + path, method=method, headers=h,
                               data=json.dumps(body).encode() if body else None)
    return json.load(urllib.request.urlopen(r, timeout=60))


def speak(cam_xuc, text, out=None, max_wait=1800):
    k = _key(cam_xuc)
    if k not in EMOTIONS:
        raise SystemExit(f"Cảm xúc không hợp lệ: {cam_xuc}. Chọn: {', '.join(EMOTIONS)}")
    e = EMOTIONS[k]
    job = _req("POST", f"/v1/text-to-speech/{VOICE_ID}", {
        "text": text, "provider": PROVIDER, "model_id": MODEL_ID, "language_code": LANGUAGE,
        "voice_settings": {"speed": e["speed"], "pitch": e["pitch"], "vol": e["vol"]},
        "export_transcript": False})
    jid = job["id"]
    print(f"Đã gửi ({e['ten']}): {jid}", flush=True)
    t0 = time.time()
    while time.time() - t0 < max_wait:
        h = _req("GET", f"/v1/history/{jid}")
        if h["status"] == "completed":
            out = out or f"{k}_{int(time.time())}.mp3"
            data = urllib.request.urlopen(urllib.request.Request(h["result"]["audio_url"], headers=UA), timeout=120).read()
            open(out, "wb").write(data)
            print(f"Xong: {out} · {h.get('credits_deducted')} credit · áp dụng {h.get('metadata', {}).get('voice_settings')}")
            return out
        if h["status"] == "failed":
            raise SystemExit(f"Lỗi: {h.get('error')} {h.get('detail_error')}")
        time.sleep(4)
    raise SystemExit(f"Vẫn đang xử lý. Kiểm tra lại sau: GET /v1/history/{jid} (đừng gửi lại)")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        print(__doc__); sys.exit(0)
    if a[0] == "--list":
        print(f"Giọng khoá: {VOICE_ID} ({PROVIDER}, {MODEL_ID})")
        for k, e in EMOTIONS.items():
            print(f"  {k:7} {e['ten']:20} tốc độ {e['speed']}x · cao độ {e['pitch']:+d} · âm lượng {e['vol']}")
        sys.exit(0)
    if len(a) < 2:
        raise SystemExit('Thiếu câu. Ví dụ: python3 itera_cam_xuc.py vui "Hôm nay vui quá!"')
    speak(a[0], a[1], a[2] if len(a) > 2 else None)
