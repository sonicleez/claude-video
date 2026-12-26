"""python3 -I prep.py OUT_DIR shot1..shot5 : resize to 923x2000 and blur the browser address, plan usage, and other people's clip, title and link."""
import sys
from PIL import Image, ImageFilter
B = {1: [(0, 470, 923, 1350, 26), (800, 1010, 923, 1356, 14)], 2: [(30, 890, 890, 1035, 16), (60, 1815, 860, 1940, 22)], 3: [(30, 700, 890, 845, 16), (300, 925, 705, 1000, 13), (838, 925, 858, 1000, 9), (66, 1035, 775, 1085, 13), (60, 1815, 860, 1940, 22)],
     4: [(60, 1815, 860, 1940, 22)], 5: [(60, 800, 860, 935, 16), (66, 1118, 134, 1230, 9), (170, 1125, 770, 1172, 9)]}
for i, f in enumerate(sys.argv[2:], 1):
    im = Image.open(f).convert("RGB").resize((923, 2000), Image.LANCZOS)
    for a, b, c, d, r in B[i]: im.paste(im.crop((a, b, c, d)).filter(ImageFilter.GaussianBlur(r)), (a, b))
    im.save(f"{sys.argv[1]}/{i}.jpg", quality=93)
