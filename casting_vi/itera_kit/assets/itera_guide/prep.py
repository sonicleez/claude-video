"""python3 -I prep.py OUT_DIR menu eleven minimax editor dub : resize to 923x2000; blur the account name, email, photo, credits; paint over the browser bar."""
import sys
from PIL import Image, ImageFilter
B = {"menu": [(20, 140, 520, 265, 24), (15, 1585, 400, 1690, 20)]}
for n, f in zip(("menu", "eleven", "minimax", "editor", "dub"), sys.argv[2:]):
    im = Image.open(f).convert("RGB").resize((923, 2000), Image.LANCZOS)
    for a, b, c, d, r in B.get(n, []): im.paste(im.crop((a, b, c, d)).filter(ImageFilter.GaussianBlur(r)), (a, b))
    im.paste((8, 8, 13), (0, 1792, 923, 2000))
    im.save(f"{sys.argv[1]}/{n}.jpg", quality=93)
