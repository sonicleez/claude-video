"""python3 -I assets/itera_capcut/toon.py STILL_JPG... : full-size 1080x1920 frames of the IteraCapcut opening (cartoon at 90,430 490x870) -> public/itera_capcut/{timeline,result}_toon.jpg, the CapCut screens with the real clip replaced by the cartoon."""
import sys
from PIL import Image, ImageDraw, ImageFont
G = [Image.open(f).convert("RGB").crop((92, 432, 578, 1298)) for f in sys.argv[1:]]
SQ = [g.crop((20, 180, 466, 626)).resize((107, 107), Image.LANCZOS) for g in G]
f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 17)
def mask(w, h, r): m = Image.new("L", (w * 4, h * 4), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w * 4 - 1, h * 4 - 1), r * 4, fill=255); return m.resize((w, h), Image.LANCZOS)
for n, x0, cov in (("timeline", 408, 236), ("result", 358, 187)):
    im = Image.open(f"public/itera_capcut/{n}.jpg").convert("RGB"); src = im.copy(); d = ImageDraw.Draw(im)
    im.paste(G[1].resize((548, 974), Image.LANCZOS), (187, 234))
    for x in (187, 679): d.rectangle((x, 1152, x + 55, 1207), fill="#4B3F72")  # square off the rounded cyan corners
    for i, x in enumerate(range(x0, 923, 107)): im.paste(SQ[i % len(SQ)], (x, 1365))
    d.rectangle((459, 1337, 463, 1500), fill="white")
    b = (841, 1386, 905, 1451); im.paste(src.crop(b), b[:2], mask(64, 65, 10))
    c = Image.blend(SQ[0], Image.new("RGB", (107, 107), "black"), .5); d.rectangle((cov - 1, 1364, cov + 108, 1473), fill=src.getpixel((cov - 8, 1420))); im.paste(c, (cov, 1365), mask(107, 107, 18))
    d.text((cov + 53, 1443), "Ảnh bìa", font=f, fill="#ddd", anchor="mm")
    im.save(f"public/itera_capcut/{n}_toon.jpg", quality=93)
