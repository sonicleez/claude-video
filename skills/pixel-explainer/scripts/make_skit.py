"""Build a pixel dialogue skit (PixelfxSkit: pixelfx stock-hero cast + pixelfx status effects) from a spec JSON.

  python3 make_skit.py <spec.json> [--skip-render]

Spec: {"id", "title", "meterLabel", "meter0", "cast": {role: {"name", "voice_id", "settings"?, "model_id"?}},
"pos"?: {role: x 0..180}, "behindDesk"?: [role], "lines": [{"who", "say" (may hold [audio tags]), "meter"?,
"fx"?: {"on": role, "name": confused|stunned|charmed|rage|pow}}], "endTop", "endBig", "music"?: path, "work"?: dir}
Roles drawn: boss, hr, hero (see ROLES in remotion/src/PixelfxSkit.tsx; add a variant there for a new look).
Steps: ITERA TTS per line (cached, STT printed) -> trim -> timeline (gap 0.45 s) -> voice/music mix with ducking
-> Remotion render -> mux. Output: <work>/<id>.mp4
"""
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SKILL = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import itera

def sh(*a): subprocess.run(a, check=True)
def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))

spec = json.load(open(sys.argv[1], encoding="utf-8")); sid = spec["id"]
work = os.path.abspath(spec.get("work") or os.path.join(os.getcwd(), "skit-out", sid)); os.makedirs(work, exist_ok=True)
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5,aresample=48000,aformat=channel_layouts=stereo"
credits = 0
for k, ln in enumerate(spec["lines"]):
    mp3 = f"{work}/v{k}.mp3"; c = spec["cast"][ln["who"]]
    if not os.path.exists(mp3):
        audio, cr = itera.tts(c["voice_id"], ln["say"], c.get("provider", "elevenlabs"), c.get("model_id", "eleven_v4"), c.get("language_code", "vi"), c.get("settings"))
        open(mp3, "wb").write(audio); credits += cr
        print(f"[v{k}] STT: {itera.stt(mp3).get('text')}", flush=True)
    sh("ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-af", TRIM, f"{work}/t{k}.wav")
print("credits this run:", credits)

clean = lambda s: re.sub(r"\[[^\]]*\]\s*", "", s).strip()
t, lines = 0.8, []
for k, ln in enumerate(spec["lines"]):
    d = dur(f"{work}/t{k}.wav")
    item = {"who": ln["who"], "text": ln.get("text") or clean(ln["say"]), "start": round(t, 3), "dur": round(d, 3)}
    for key in ("meter", "fx"):
        if key in ln: item[key] = ln[key]
    lines.append(item); t += d + 0.45 + (0.5 if (ln.get("fx") or {}).get("name") == "pow" else 0)
end_at = round(lines[-1]["start"] + lines[-1]["dur"] + 1.6, 3); total = round(end_at + 3.6, 3)
roles = list(spec["cast"].keys())
props = {"title": spec["title"], "meterLabel": spec.get("meterLabel", "TỈ LỆ"), "meter0": spec.get("meter0", 70),
         "names": {r: spec["cast"][r]["name"] for r in roles}, "pos": spec.get("pos") or {roles[0]: 70, roles[1]: 184},
         "behindDesk": spec.get("behindDesk", roles[1:2]), "lines": lines, "endAt": end_at, "total": total,
         "set": spec.get("set", "office"), "endTop": spec.get("endTop", ""), "endBig": spec.get("endBig", "")}
json.dump(props, open(f"{work}/props.json", "w"), ensure_ascii=False, indent=1)

music = spec.get("music")
if not music:
    music = f"{work}/lofi.wav"
    if not os.path.exists(music): sh(sys.executable, "-I", f"{HERE}/lofi_synth.py", music)
inp, fl = [], []
for k, l in enumerate(lines):
    inp += ["-i", f"{work}/t{k}.wav"]; ms = int(l["start"] * 1000); fl.append(f"[{k+1}:a]adelay={ms}|{ms}[v{k}]")
n = len(lines)
fc = (";".join(fl) + ";" + "".join(f"[v{k}]" for k in range(n)) + f"amix=inputs={n}:normalize=0,apad=whole_dur={total}[vo];[vo]asplit[a1][a2];"
      f"[0:a]aloop=loop=-1:size=2e9,atrim=0:{total},volume=0.3,afade=t=out:st={total-1.5}:d=1.5[m];"
      "[m][a1]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md];[md][a2]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]")
sh("ffmpeg", "-y", "-loglevel", "error", "-i", music, *inp, "-filter_complex", fc, "-map", "[o]", "-ar", "48000", "-b:a", "192k", f"{work}/mix.m4a")
if "--skip-render" in sys.argv: print("props + mix ready:", work); sys.exit(0)

rem = os.path.join(SKILL, "remotion")
if not os.path.isdir(os.path.join(rem, "node_modules")): subprocess.run(["npm", "install", "--no-audit", "--no-fund"], cwd=rem, check=True)
silent = f"{work}/silent.mp4"
subprocess.run(["npx", "remotion", "render", "src/index.ts", "PixelfxSkit", silent, f"--props={work}/props.json", "--crf=12", "--x264-preset=slow", "--log=error"], cwd=rem, check=True)
out = f"{work}/{sid}.mp4"
sh("ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", f"{work}/mix.m4a", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out)
print("DONE", out, f"{dur(out):.1f}s")
