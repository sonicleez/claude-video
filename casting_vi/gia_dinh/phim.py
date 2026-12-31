#!/usr/bin/env python3
"""Turn kich_ban.json into Muse jobs: phim.py FOLDER -> FOLDER/anh.json, FOLDER/clip.json"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ORDINAL = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth"]


def main():
    folder = Path(sys.argv[1]).resolve()
    script = json.loads((folder / "kich_ban.json").read_text())
    cast = json.loads((HERE / "cast_da_chon.json").read_text())
    up = "../" * len(folder.relative_to(HERE).parts)
    stills, clips = [], []
    base = base_name = ""   # each still is drawn alone, so "Same kitchen" must carry the shot that set the place up
    for s in script["scenes"]:
        if base and re.match(r"(Same|Close|The|They)\b", s["scene"]):
            like, what = s.get("like") or base_name, s.get("like_what")
            place = f"Same place, time of day and light as this earlier shot, unless said otherwise (do not add its other people): \"{base}\" "
        else:
            place, base, base_name = "", s["scene"], s["name"]
            like, what = s.get("like"), s.get("like_what")
        who = " ".join(f"The {ORDINAL[i]} reference is {cast[c]['look']}." for i, c in enumerate(s["cast"]))
        prop = s.get("prop")    # an object that must look the same in several shots: {"ref": path from this folder, "look": "..."}
        if prop:
            who += f" The {ORDINAL[len(s['cast'])]} reference is {prop['look']}; copy it exactly."
        if like:                # an earlier still of this film, drawn first
            n = ORDINAL[len(s["cast"]) + bool(prop)]
            who += (f" The {n} reference is only for {what}: copy that object exactly, ignore its people and place." if what else
                    f" The {n} reference is an earlier shot of the same film: same room, furniture, light and objects. "
                    "This is the NEXT shot, so do not copy its composition: clearly different camera distance and angle, people moved to the new "
                    "positions and poses described below, and none of its extra people.")
        stills.append({"name": s["name"], "kind": "image", "aspect": "9:16",
                       "refs": [up + cast[c]["ref"] for c in s["cast"]] + ([up + prop["ref"]] if prop else []) + ([like + ".jpg"] if like else []),
                       "prompt": f"Photorealistic vertical film still of a Vietnamese family. {who} Keep every face, hairstyle and outfit exactly "
                                 f"like the references. Exactly {len(s['cast'])} people. {s['scene']} {place}"
                                 f"{'' if s.get('to_camera') else 'Candid moment: they look at each other, nobody looks at the camera. '}Modest, lived-in Vietnamese setting, faces clearly "
                                 "visible in the middle of the frame, medium shot, warm natural light, real skin. "
                                 f"No {'other ' if prop else ''}text, no watermark."})
        if s.get("line"):
            talk = (f"{cast[s['speaker']]['look'].split(':')[0].capitalize()} says in Vietnamese, in {cast[s['speaker']]['voice']}: "
                    f"\"{s['line']}\" Natural lip sync; nobody else speaks.")
        else:
            talk = "Nobody speaks."
        clips.append({"name": s["name"], "kind": "video", "aspect": "9:16", "seconds": s.get("seconds", 6), "refs": [s["name"] + ".jpg"],
                      "prompt": f"Animate this exact image as the first frame; keep all faces, clothes and the room unchanged. One continuous shot, "
                                f"slow gentle push-in. {s['action']} {talk} Quiet room ambience, no music, no subtitles, no on-screen text."})
    for name, jobs in (("anh", stills), ("clip", clips)):
        (folder / f"{name}.json").write_text(json.dumps(jobs, ensure_ascii=False, indent=1) + "\n")


if __name__ == "__main__":
    main()
