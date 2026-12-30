"""python3 assets/songni/key_goat.py <ten> <clip.mp4>: tách nền xanh dương -> public/songni/goat/<ten>/NNN.webp
Clip 720x960, đế tượng nằm ở y=894 (đáy khung cắt), tượng rộng 576 bắt đầu từ x=72."""
import os, subprocess, sys
import numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageFilter
W, H, B = 720, 960, 894
def one(a):
    raw, out = a
    x = np.frombuffer(raw, np.uint8).reshape(H, W, 3)[:B].astype(np.float32)
    im = np.asarray(Image.fromarray(x.astype(np.uint8)).resize((1080, B * 3 // 2), Image.LANCZOS)).astype(np.float32)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]; m = np.maximum(r, g)
    al = np.clip(1 - (b - m - 18) / 110, 0, 1); al = np.clip((al - .12) / .8, 0, 1)
    b = np.minimum(b, m * .92 + 4)  # khử ánh xanh ở viền
    k = np.where(al > .05, 1 / np.maximum(al, .35), 1)  # viền bán trong: bù phần tối
    e = (al < .98); rgb = np.stack([np.where(e, np.minimum(c * k, 255), c) for c in (r, g, b)], -1)
    o = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(1.6, 70, 2)).convert("RGBA")
    A = Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.3)); o.putalpha(A); o.save(out, quality=88, method=2)
if __name__ == "__main__":
    n, f = sys.argv[1:]; d = f"public/songni/goat/{n}"; os.makedirs(d, exist_ok=True)
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", f, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]); s = W * H * 3
    with ProcessPoolExecutor(4) as ex: list(ex.map(one, [(raw[i*s:(i+1)*s], f"{d}/{i:03d}.webp") for i in range(len(raw)//s)]))
    print(n, len(raw)//s)
