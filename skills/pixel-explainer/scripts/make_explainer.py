"""Build a pixel-world explainer from a spec JSON.

  python3 make_explainer.py <spec.json> [--skip-render]

Steps: ITERA TTS per line (cached) -> STT check printed -> trim silences -> music (spec "music" path, or an
original lo-fi bed from lofi_synth.py) -> librosa beat tracking -> scene cuts snapped to beats -> voice/music mix
with ducking -> Remotion render (remotion/) -> mux. Output: <work>/<id>.mp4

Spec: {"id", "template": "PixelExplainer"|"StickExplainer", "voice": {"voice_id","provider","model_id",
"language_code","voice_settings"}, "lines": [narration lines, one per scene; a line may be {"who","text"}
with "voices": {who: voice} for dialogue], "music"?: path, "work"?: dir}
The templates' scenes 0..8 are written for the savings story in examples/; for a new topic edit the
per-scene settings (paint) and overlays (Overlay) in remotion/src/PixelExplainer.tsx to match the new lines.
"""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SKILL = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import itera

def sh(*a): subprocess.run(a, check=True)
def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))

spec = json.load(open(sys.argv[1], encoding="utf-8")); sid = spec["id"]
work = os.path.abspath(spec.get("work") or os.path.join(os.getcwd(), "explainer-out", sid)); os.makedirs(work, exist_ok=True)
v = spec["voice"]; credits = 0
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5,aresample=48000,aformat=channel_layouts=stereo"
for k, line in enumerate(spec["lines"]):
    mp3 = f"{work}/v{k}.mp3"
    vv = v
    if isinstance(line, dict):  # dialogue line: {"who": "lan", "text": "..."} with spec["voices"][who]
        vv = spec.get("voices", {}).get(line.get("who"), v); line = line["text"]
    if not os.path.exists(mp3):
        audio, c = itera.tts(vv["voice_id"], line, vv.get("provider", "elevenlabs"), vv.get("model_id", "eleven_v4"), vv.get("language_code", "vi"), vv.get("voice_settings"))
        open(mp3, "wb").write(audio); credits += c
        if not os.environ.get("SKIP_STT"): print(f"[v{k}] STT: {itera.stt(mp3).get('text')}", flush=True)
    pf = vv.get("pitch")  # optional voice pitch factor (e.g. 1.15 for a child voice), duration kept
    tp = vv.get("tempo", spec.get("tempo"))  # optional speed-up (e.g. 1.1), pitch kept; per voice or for the whole spec
    af = (f"asetrate=44100*{pf},aresample=44100,atempo={1/pf:.4f}," if pf else "") + (f"atempo={tp}," if tp else "") + TRIM
    sh("ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-af", af, f"{work}/t{k}.wav")
print("credits this run:", credits)

music = spec.get("music")
if not music:
    music = f"{work}/lofi.wav"
    if not os.path.exists(music): sh(sys.executable, "-I", f"{HERE}/lofi_synth.py", music)
import librosa, numpy as np
y, sr = librosa.load(music, sr=22050)
_, beats = librosa.beat.beat_track(y=y, sr=sr); bt = librosa.frames_to_time(beats, sr=sr)

D = [dur(f"{work}/t{k}.wav") for k in range(len(spec["lines"]))]
def snap(want):
    c = bt[bt >= want]; return float(c[0]) if len(c) and c[0] - want < 0.6 else want
scenes, t = [], 0.0
for k, d in enumerate(D):
    cut = 0.0 if k == 0 else snap(t + 0.3)
    vs = cut + (0.4 if k == 0 else 0.3)
    scenes.append({"start": round(cut, 3), "voiceStart": round(vs, 3), "voiceDur": round(d, 3)}); t = vs + d
end = snap(t + 0.5); total = end + 4.0
props = {"scenes": scenes, "endStart": round(end, 3), "total": round(total, 3)}
json.dump(props, open(f"{work}/props.json", "w"), indent=1)

inp, fl = [], []
for k, s in enumerate(scenes):
    inp += ["-i", f"{work}/t{k}.wav"]; ms = int(s["voiceStart"] * 1000); fl.append(f"[{k+1}:a]adelay={ms}|{ms}[v{k}]")
n = len(scenes)
fc = (";".join(fl) + ";" + "".join(f"[v{k}]" for k in range(n)) + f"amix=inputs={n}:normalize=0,apad=whole_dur={total}[vo];[vo]asplit[a1][a2];"
      f"[0:a]aloop=loop=-1:size=2e9,atrim=0:{total},volume=0.55,afade=t=out:st={total-2.5}:d=2.5[m];"
      "[m][a2]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=450[md];"
      f"[a1][md]amix=inputs=2:normalize=0,alimiter=limit=0.95,atrim=0:{total}[o]")
sh("ffmpeg", "-y", "-loglevel", "error", "-i", music, *inp, "-filter_complex", fc, "-map", "[o]", "-ar", "48000", "-b:a", "192k", f"{work}/mix.m4a")
if spec.get("sting"):  # channel sound logo at the outro
    st = spec["sting"] if os.path.isabs(spec["sting"]) else os.path.join(SKILL, spec["sting"]); ms = int(end * 1000)
    sh("ffmpeg", "-y", "-loglevel", "error", "-i", f"{work}/mix.m4a", "-i", st, "-filter_complex", f"[1:a]adelay={ms}|{ms},volume=0.9[s];[0:a][s]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[o]", "-map", "[o]", "-ar", "48000", "-b:a", "192k", f"{work}/mix2.m4a")
    os.replace(f"{work}/mix2.m4a", f"{work}/mix.m4a")
if "--skip-render" in sys.argv: print("props + mix ready:", work); sys.exit(0)

rem = os.path.join(SKILL, "remotion")
if not os.path.isdir(os.path.join(rem, "node_modules")): sh("npm", "install", "--prefix", rem, "--no-audit", "--no-fund")
silent = f"{work}/silent.mp4"
subprocess.run(["npx", "remotion", "render", "src/index.ts", spec.get("template", "PixelExplainer"), silent, f"--props={work}/props.json", "--crf=12", "--x264-preset=slow", "--log=error"] + ([f"--scale={spec['scale']}"] if spec.get("scale") else []), cwd=rem, check=True)
out = f"{work}/{sid}.mp4"
sh("ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", f"{work}/mix.m4a", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out)
print("DONE", out, f"{dur(out):.1f}s")
