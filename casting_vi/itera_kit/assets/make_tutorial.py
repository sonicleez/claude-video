"""App walkthrough video from screenshots + a screen recording. Usage: python3 assets/make_tutorial.py assets/tutorials/<id>.json
Spec: {"id","narrator"?,"music"?,"steps":[{"media","kind":"image|video","label","caption","say"?,"box"?:[x,y,w,h] (923x2000 space),"zoom"?}],
       "outro":{"caption","say"}}. Media files live in public/tutorial/<id>/. A video step plays its own sound after its line."""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
src = open(os.path.join(HERE, "make_short.py"), encoding="utf-8").read(); exec(src[:src.index("spec = json.load")])
spec = json.load(open(sys.argv[1], encoding="utf-8")); sid = spec["id"]; NARR = spec.get("narrator", "an_human")
work = f"assets/tutorials/{sid}"; pub = f"public/tutorial/{sid}"; os.makedirs(work, exist_ok=True); os.makedirs("out", exist_ok=True)
items = [(str(k), s["say"]) for k, s in enumerate(spec["steps"]) if s.get("say")] + [("o", spec["outro"]["say"])]
ids, credits = {}, 0
prov, voice, model, lang, vs = PRESET[NARR]
for key, text in items:
    if not os.path.exists(f"{work}/v{key}.mp3"):
        ids[key] = api("POST", f"/v1/text-to-speech/{voice}", {"text": speak(text), "provider": prov, "model_id": model, "language_code": lang, "voice_settings": vs})["id"]
for key, tid in ids.items():
    r = wait(f"/v1/history/{tid}")
    if r["status"] == "failed": sys.exit(f"TTS failed for {key}: {r.get('error')}")
    open(f"{work}/v{key}.mp3", "wb").write(http("GET", r["result"]["audio_url"])); credits += r.get("credits_deducted") or 0
def ff(*a): subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *a], check=True)
def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))
D = {}
for key, text in items:
    if not os.environ.get("SKIP_STT"):
        try: print(f"[v{key}] {stt(f'{work}/v{key}.mp3')['text']}")
        except Exception as e: print(f"[v{key}] STT failed: {e}")
    ff("-i", f"{work}/v{key}.mp3", "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", f"{pub}/v{key}.wav")
    D[key] = round(dur(f"{pub}/v{key}.wav"), 3)
steps = []
for k, s in enumerate(spec["steps"]):
    st = {kk: s[kk] for kk in ("media", "kind", "label", "caption", "box", "zoom") if kk in s}; st["voiceDur"] = D.get(str(k), 0)
    if s["kind"] == "video": st["playDur"] = round(dur(f"{pub}/{s['media']}"), 3)
    steps.append(st)
props = {"id": sid, "steps": steps, "outro": {"caption": spec["outro"]["caption"], "voiceDur": D["o"], **({"brand": spec["outro"]["brand"]} if "brand" in spec["outro"] else {})}, **({"logo": spec["logo"]} if "logo" in spec else {}), **({"music": spec["music"]} if spec.get("music") else {})}
json.dump(props, open(f"out/{sid}.props.json", "w", encoding="utf-8"), ensure_ascii=False)
subprocess.run(["npx", "remotion", "render", "Tutorial", f"out/{sid}.raw.mp4", f"--props=out/{sid}.props.json", "--crf=18", "--audio-bitrate=192k", "--log=error", "--concurrency=2"], check=True)
ff("-i", f"out/{sid}.raw.mp4", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"out/{sid}.mp4"); os.remove(f"out/{sid}.raw.mp4")
print(f"DONE out/{sid}.mp4 {dur(f'out/{sid}.mp4'):.1f}s credits={credits}")
