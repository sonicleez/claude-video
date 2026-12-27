"""python3 -I prep.py OUT_DIR menu editor history dialog library timeline files DIALOGUE_JPG : resize to 923x2000, blur account data, addresses and unrelated file names, paint over the browser bar.
DIALOGUE_JPG = itera_tools/dialogue.jpg, whose uncovered bottom buttons replace the ones hidden by the browser bar."""
import sys
from PIL import Image, ImageFilter
out = sys.argv[1]
BLUR = {"menu": [(20, 140, 520, 265), (15, 1585, 400, 1690)], "dialog": [(80, 905, 360, 962)], "files": [(40, 1500, 285, 1602), (345, 1950, 590, 2000), (640, 1950, 885, 2000)]}
for n, f in zip(("menu", "editor", "history", "dialog", "library", "timeline", "files"), sys.argv[2:]):
    im = Image.open(f).convert("RGB").resize((923, 2000), Image.LANCZOS)
    for a, b, c, d in BLUR.get(n, []): im.paste(im.crop((a, b, c, d)).filter(ImageFilter.GaussianBlur(24)), (a, b))
    if n in ("menu", "history", "dialog"): im.paste(im.getpixel((5, 1780)), (0, 1792, 923, 2000))
    if n == "editor": im.paste(Image.open(sys.argv[9]).convert("RGB").crop((0, 1560, 923, 2000)), (0, 1560))
    im.save(f"{out}/{n}.jpg", quality=93)
