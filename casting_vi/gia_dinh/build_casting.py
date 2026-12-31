#!/usr/bin/env python3
"""Write casting.json: two or three candidates for every family role."""
import json
from pathlib import Path

LOOK = ("Photorealistic casting portrait of one fictional person, waist-up, facing the camera. {who} "
        "Kinh Vietnamese from Vietnam, natural Vietnamese facial features, natural skin with real texture, "
        "no heavy makeup, no beauty filter. Friendly and sincere, someone a Vietnamese family would trust. "
        "Soft daylight from a window, plain warm beige backdrop, 85mm lens, eye level, modest everyday clothes. "
        "Only one person, no text, no logo, no watermark.")
CAST = {
    "bo_A": "A 40-year-old father, short neat black hair, thin moustache, laugh lines, warm tan skin, olive green polo shirt, calm gentle smile.",
    "bo_B": "A 38-year-old father, clean-shaven, slightly round face, thin-framed glasses, light blue button shirt with rolled sleeves, kind teacher-like smile.",
    "bo_C": "A 45-year-old father, lean face, a few grey hairs at the temples, sun-tanned skin, plain dark navy T-shirt, honest warm smile, hard-working look.",
    "me_A": "A 36-year-old mother, black hair in a low bun, oval face, dusty pink cotton blouse, gentle motherly smile.",
    "me_B": "A 34-year-old mother, shoulder-length black hair, round friendly face, cream knit cardigan over a white T-shirt, bright cheerful smile.",
    "me_C": "A 42-year-old mother, hair clipped back, soft lines around the eyes, simple brown linen shirt, calm wise expression with a slight smile.",
    "ong_A": "A 68-year-old grandfather, short silver hair, deep smile lines, white short-sleeve shirt, serene kind smile.",
    "ong_B": "A 72-year-old grandfather, thinning white hair, short white goatee, brown traditional ba ba shirt, humorous twinkling eyes.",
    "ba_A": "A 66-year-old grandmother, silver hair in a small bun, dark plum ba ba blouse, loving gentle smile.",
    "ba_B": "A 63-year-old grandmother, short permed greying hair, flower-print blouse, cheerful lively smile.",
    "con_trai_A": "A 9-year-old boy, short black hair, bright eyes, mustard yellow hoodie, slightly shy smile.",
    "con_trai_B": "A 9-year-old boy, slightly messy black hair, tan skin, orange crew-neck T-shirt, playful big smile.",
    "con_gai_A": "A 7-year-old girl, black hair in two low pigtails, straight fringe, red crew-neck T-shirt, sweet cheerful smile.",
    "con_gai_B": "A 12-year-old girl, long black hair in a neat ponytail, white Vietnamese school shirt with a red scarf, polite confident smile.",
}
jobs = [{"name": n, "kind": "image", "aspect": "3:4", "prompt": LOOK.format(who=w)} for n, w in CAST.items()]
Path(__file__).with_name("casting.json").write_text(json.dumps(jobs, ensure_ascii=False, indent=1) + "\n")
