"""python3 -I prep.py OUT_DIR menu chat docs app : resize to 923x2000; blur the account block, paint over the browser bar. docs = public ITERA docs page."""
import sys
from PIL import Image, ImageFilter
out = sys.argv[1]
for n, f in zip(("menu", "chat", "docs", "app"), sys.argv[2:]):
    im = Image.open(f).convert("RGB"); im = im.resize((923, round(im.height * 923 / im.width)), Image.LANCZOS)
    if n == "menu":
        for a, b, c, d in [(20, 140, 520, 265), (15, 1585, 400, 1690)]: im.paste(im.crop((a, b, c, d)).filter(ImageFilter.GaussianBlur(24)), (a, b))
        im.paste((8, 8, 13), (0, 1792, 923, 2000))
    im.save(f"{out}/{n}.jpg", quality=93); print(n, im.size)
