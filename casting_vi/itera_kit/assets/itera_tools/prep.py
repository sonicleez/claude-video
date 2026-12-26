"""python3 -I prep.py OUT_DIR GUIDE_DIR menu dialogue clone srt : resize to 923x2000, blur the account block, paint over the browser bar.
The bar covered the bottom buttons on the dialogue and SRT pages, so the same buttons are put back from the other ITERA screenshots."""
import sys
from PIL import Image, ImageDraw, ImageFilter
out, guide = sys.argv[1:3]; BG = (8, 8, 13)
ed, dub = (Image.open(f"{guide}/{n}.jpg") for n in ("editor", "dub"))
for n, f in zip(("menu", "dialogue", "clone", "srt"), sys.argv[3:]):
    im = Image.open(f).convert("RGB").resize((923, 2000), Image.LANCZOS)
    if n == "menu":
        for a, b, c, d in [(20, 140, 520, 265), (15, 1585, 400, 1690)]: im.paste(im.crop((a, b, c, d)).filter(ImageFilter.GaussianBlur(24)), (a, b))
    if n in ("dialogue", "srt"):
        im.paste(BG, (0, 1760, 923, 2000))
        im.paste(ed.crop((28, 1700, 84, 1762)), (24, 1785)); im.paste(ed.crop((122, 1700, 178, 1762)), (102, 1785)); im.paste(dub.crop((16, 1690, 222, 1770)), (172, 1775))
        ImageDraw.Draw(im).rounded_rectangle((488, 1773, 905, 1859), 22, fill=(250, 250, 250)); im.paste(ed.crop((455, 1700, 750, 1762)), (549, 1785))
    else: im.paste(BG, (0, 1792, 923, 2000))
    im.save(f"{out}/{n}.jpg", quality=93)
