#!/usr/bin/env python3
"""lam.py KEY mo|a|b : Muse jobs of a two-clip film from KEY/canh.json.
mo = three tries of the opening picture, a = first clip (starts from KEY/mo.jpg), b = second clip (starts from KEY/cuoi_a.jpg, the last picture of a).
canh.json: {"place", "sound", "cast_extra": {who: text}, "mo": {"who", "prompt"}, "a": {"who", "sec", "scene", "timeline", "camera"}, "b": {...}}"""
import json, sys
from pathlib import Path
H = Path(__file__).resolve().parent; G = H.parent; D = H / sys.argv[1]; k = sys.argv[2]
CAST = json.loads((G / "cast_da_chon.json").read_text()); C = json.loads((D / "canh.json").read_text()); P = C[k]; who = P["who"]; n = len(who)
look = lambda c: CAST[c]["look"] + C.get("cast_extra", {}).get(c, "")
paths = [str(G / CAST[c]["ref"]) for c in who]
if k == "mo":
    extra = [str(G / r) for r in P.get("refs", [])]
    p = "Photorealistic vertical photo, a frame of a Vietnamese family film. " + " ".join(f"Image {i} is {look(c)}; keep the face, hair and clothes." for i, c in enumerate(who, 1)) + f" PLACE: {C['place']}. {P['prompt']} Nobody else in the foreground. No text, no logos."
    jobs = [{"name": f"mo_{i}", "kind": "image", "aspect": "9:16", "refs": paths + extra, "prompt": p} for i in (1, 2, 3)]
else:
    refs = "\n".join(f"- Image {i}: CHARACTER, {look(c)}. Take the face, hair, body and clothes from it; ignore its background. Speaks in {CAST[c]['voice']}." for i, c in enumerate(who, 1))
    refs += f"\n- Image {n+1}: LOCATION, {C['place']}. This is the only place in the film; it also shows the right positions, objects and sizes." + (" Start the film exactly from this picture." if k == "a" else "")
    paths.append(str(D / "mo.jpg"))
    if k == "b":
        refs += f"\n- Image {n+2}: FIRST FRAME, the last picture of the shot before. Start exactly from this picture: same camera position, light, people and objects. The film continues without a break. Do NOT start from image {n+1}: its camera distance is different."
        paths.append(str(D / "cuoi_a.jpg"))
    p = (f"Photorealistic vertical {P['sec']}-second film scene of a Vietnamese family.\nREFERENCES\n{refs}\n"
         f"LOCATION RULE: everything happens in this one place. Background, objects and daylight stay as in image {n+1} from the first to the last second.\n"
         f"SCENE: {P['scene']} Always the same faces and clothes.\nCAMERA: one single continuous take, no cuts. {P['camera']}\nTIMELINE\n{P['timeline']}\n"
         "SOUND: " + ("Vietnamese speech with accurate lip sync for the quoted lines only, each said once, word for word, by the named person. No narrator, no voice-over, no other words, no humming. " if '"' in P["timeline"] else "Nobody speaks, no words, no narrator, no humming. ")
         + f"{C['sound']} No music. No subtitles, no on-screen text.")
    jobs = [{"name": f"clip_{k}", "kind": "video", "aspect": "9:16", "seconds": P["sec"], "refs": paths, "prompt": p}]
(D / f"{k}.json").write_text(json.dumps(jobs, ensure_ascii=False, indent=1))
