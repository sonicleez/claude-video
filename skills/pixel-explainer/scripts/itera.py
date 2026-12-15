"""Minimal ITERA API client (stdlib). Key from env API_Itera (or ITERA_API_KEY); never hard-code it."""
import json, os, time, urllib.request, uuid
B = os.environ.get("ITERA_BASE", "https://api.itera102.space")
K = os.environ.get("API_Itera") or os.environ.get("ITERA_API_KEY") or ""
UA = "tts-client/1.0"

def http(method, url, data=None, headers=None, timeout=120):
    for i in range(6):
        try:
            req = urllib.request.Request(url, data=data, method=method, headers={"xi-api-key": K, "User-Agent": UA, **(headers or {})})
            return urllib.request.urlopen(req, timeout=timeout).read()
        except Exception:
            if i == 5: raise
            time.sleep(2 * (i + 1))

def api(method, path, body=None):
    return json.loads(http(method, B + path, json.dumps(body).encode() if body else None, {"Content-Type": "application/json"}))

def wait(path):
    while True:
        r = api("GET", path)
        if r.get("status") in ("completed", "failed"): return r
        time.sleep(2)

def tts(voice_id, text, provider="elevenlabs", model_id="eleven_v4", language_code="vi", voice_settings=None):
    """Generate one clip; returns (mp3 bytes, credits)."""
    r = api("POST", f"/v1/text-to-speech/{voice_id}", {"text": text, "provider": provider, "model_id": model_id,
              "language_code": language_code, "voice_settings": voice_settings or {}})
    rid = r.get("history_id") or r.get("id") or r.get("task_id")
    res = wait(f"/v1/history/{rid}")
    if res.get("status") != "completed": raise RuntimeError(f"TTS failed: {res}")
    return http("GET", res["result"]["audio_url"]), res.get("credits_deducted") or 0

def stt(path, language_code="vi"):
    """Transcribe a clip (used to check pronunciation)."""
    bnd = uuid.uuid4().hex
    parts = [f'--{bnd}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in [("language_code", language_code), ("tag_audio_events", "false")]]
    parts.append(f'--{bnd}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode() + open(path, "rb").read() + b"\r\n")
    tid = json.loads(http("POST", B + "/v1/speech-to-text", b"".join(parts) + f"--{bnd}--\r\n".encode(), {"Content-Type": f"multipart/form-data; boundary={bnd}"}))["task_id"]
    return wait(f"/v1/speech-to-text/{tid}")["result"]
