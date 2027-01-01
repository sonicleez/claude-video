#!/usr/bin/env python3
"""lam.py a|b : Muse jobs for the two joined clips of "Ai cũng hỏi mẹ". b starts from cuoi_a.jpg, the last picture of clip a."""
import json, sys
from pathlib import Path
D = Path(__file__).resolve().parent; G = D.parents[1]; CAST = json.loads((G / "cast_da_chon.json").read_text())
LOOK = ("LOCATION, a modest Vietnamese kitchen in soft daylight: white tiled wall, big barred window with herb pots, tiled counter with a steel sink "
        "and a flowered green curtain below, stove on the left, wooden table in the foreground")
PART = {
 "a": (["me", "con_gai", "bo"], 24,
  "The mother stands on the floor in front of the counter, washing bowls in the sink, seen in three-quarter back view with her face in profile. She never stops working.",
  """0-3s: The daughter leans in at the left edge with one bare foot and one sock on. Only the daughter speaks: "Mẹ ơi, tất con đâu?"
3-4s: The mother, without turning, points with a soapy finger at the floor on the left; the daughter bends down, picks up a small white sock and runs out of the picture to the left.
4-7s: The father steps in at the right edge patting his pockets. Only the father speaks: "Em ơi, chìa khóa xe anh đâu?"
7-9s: The mother takes a motorbike key from the window sill and hands it over without looking; he smiles and leaves to the right.
9-24s: NOBODY SPEAKS, all mouths closed. The mother is alone. She rinses a bowl and puts it in the rack, wipes the counter, then goes on washing. Her face slowly becomes tired and thoughtful; she looks out of the window for a moment, breathes out, and goes back to the bowls. At the end she stands at the sink with her back half turned to us, hands in the soapy water.""",
  "The camera moves in towards the mother very slowly during the whole take."),
 "b": (["me", "con_trai"], 30,
  "The mother stands on the floor in front of the sink washing a bowl, back half turned to us. The son comes in from the left and stands two steps behind her.",
  """0-3s: NOBODY SPEAKS. The mother washes the bowl. The camera glides slowly backwards and reveals the son, who has just come in on the left and hesitates, holding his own hands.
3-5s: Only the son speaks, shyly: "Mẹ ơi..."
5-8s: The mother keeps washing and does not turn round. Only the mother speaks, by habit: "Ở ngăn kéo thứ hai ấy con."
8-14s: The son shakes his head and looks up at her. Only the son speaks, slowly and softly: "Không ạ. Con hỏi là... hôm nay mẹ có mệt không?"
14-30s: NOBODY SPEAKS, all mouths closed. The mother's hands stop. She puts the bowl down and turns round slowly to face her son and the camera, white soap foam on her hands, surprised; her eyes become wet and she smiles. The son steps closer and wraps his arms around her waist; she holds her foamy hands away from his clothes, then rests her cheek on his hair and closes her eyes. They stay like that, still and warm, until the end.""",
  "It starts close behind the mother, glides back during the first 3 seconds to a medium-wide shot with both people in frame from the knees up, then stays there and rests."),
}
k = sys.argv[1]; who, sec, scene, line, cam = PART[k]; n = len(who)
refs = "\n".join(f"- Image {i}: CHARACTER, {CAST[c]['look']}. Take the face, hair, body and clothes from it; ignore its background. Speaks in {CAST[c]['voice']}." for i, c in enumerate(who, 1))
paths = [str(G / CAST[c]["ref"]) for c in who] + [str(D / "mo.jpg")]
refs += f"\n- Image {n+1}: {LOOK}. This is the only place in the film. It also shows where the mother stands: on the floor IN FRONT of the counter, between the camera and the counter, her whole body in front of it, never behind or inside the counter."
if k == "a":
    refs += " Start the film exactly from this picture."
if k == "b":
    refs += f"\n- Image {n+2}: FIRST FRAME, the last picture of the shot before. Start exactly from this picture: same camera position, same light, same mother at the sink, same objects. The film continues without a break."
    paths.append(str(D / "cuoi_a.jpg"))
p = (f"Photorealistic vertical {sec}-second film scene of a Vietnamese family.\nREFERENCES\n{refs}\n"
     f"LOCATION RULE: everything happens in this one kitchen. Walls, window, counter, objects and daylight stay as in image {n+1} from the first to the last second.\n"
     f"SCENE: {scene} Always the same faces and clothes.\nCAMERA: one single continuous take, no cuts, medium shot at eye level. {cam}\nTIMELINE\n{line}\n"
     "SOUND: Vietnamese speech with accurate lip sync for the quoted lines only, each said once, word for word, by the named person. No narrator, no voice-over, no other words, no humming. "
     "Natural kitchen sounds: water, bowls. No music. No subtitles, no on-screen text.")
(D / f"{k}.json").write_text(json.dumps([{"name": f"clip_{k}", "kind": "video", "aspect": "9:16", "seconds": sec, "refs": paths, "prompt": p}], ensure_ascii=False, indent=1))
