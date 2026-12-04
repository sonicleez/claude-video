import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
src = ImageOps.exif_transpose(Image.open(sys.argv[1])).convert("RGB"); W, H = src.size; s = W / 1500
R = lambda *v: [int(x * s) for x in v]
m = Image.new("L", (W, H), 0); d = ImageDraw.Draw(m)
for box in [(830, 790, 1040, 1165), (816, 930, 840, 1030), (972, 1165, 1040, 1290), (100, 400, 232, 590)]:
    d.rectangle(R(*box), fill=255)
m = m.filter(ImageFilter.MaxFilter(7)); M = np.asarray(m) > 0
A = np.asarray(src, np.float32); out = A.copy()
def runs(v):
    idx = np.flatnonzero(np.diff(np.concatenate([[0], v.astype(np.int8), [0]]))); return list(zip(idx[::2], idx[1::2]))
# column interpolation only (top and bottom are clean wall); average a few boundary pixels to avoid streaks
for x in range(W):
    for a, b in runs(M[:, x]):
        T = A[max(a - 12, 0):max(a - 3, 1), x].mean(0); B = A[min(b + 3, H - 2):min(b + 12, H - 1), x].mean(0)
        t = (np.arange(b - a) + 1)[:, None] / (b - a + 1); out[a:b, x] = T * (1 - t) + B * t
o = Image.fromarray(out.clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))
o = np.asarray(o, np.float32)
# add the marble's own fine grain (high-pass of a clean white-wall patch, mirrored to avoid an obvious copy)
p = src.crop(tuple(R(215, 760, 470, 1150))); hp = np.asarray(p, np.float32) - np.asarray(p.filter(ImageFilter.GaussianBlur(8)), np.float32)
hp = np.concatenate([hp, hp[:, ::-1]], 1); hp = np.concatenate([hp, hp[::-1]], 0)
tile = np.tile(hp, (H // hp.shape[0] + 1, W // hp.shape[1] + 1, 1))[:H, :W]
o += tile * 0.6
res = A.copy(); res[M] = o[M]
img = Image.composite(Image.fromarray(res.clip(0, 255).astype(np.uint8)), src, m.filter(ImageFilter.GaussianBlur(6)))
# crop away the right-side clutter (dryer, sink, pipes, bottle) to a 9:16 frame
x0, x1 = R(30, 1012)[0], R(30, 1012)[1]; w = x1 - x0; h = int(w * 16 / 9); y0 = max(0, min(H - h, int(120 * s)))
img.crop((x0, y0, x1, y0 + h)).save(sys.argv[2], quality=95)
print(img.crop((x0, y0, x1, y0 + h)).size)
