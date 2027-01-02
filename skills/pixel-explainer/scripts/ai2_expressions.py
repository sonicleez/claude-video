"""Paint sad / angry / shocked faces onto the casting-B cut-outs (free, no AI).
Writes remotion/public/cast/ai2/<who>_<expr>.png next to the neutral <who>.png."""
import os, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'remotion', 'public', 'cast', 'ai2')
# landmarks in cut-out pixels: eyes (x,y), brows (x0,x1,y) left/right, mouth (x0,x1,y)
LM = {
 'lan':  dict(eL=(138, 108), eR=(187, 110), bL=(129, 153, 85), bR=(179, 202, 91), m=(144, 170, 145), ew=12, line=(92, 52, 40), bry=4.5, bdy=0, brx=0),
 'hung': dict(eL=(160, 111), eR=(210, 107), bL=(139, 171, 93), bR=(197, 229, 89), m=(171, 208, 153), ew=11, line=(30, 26, 30), bry=8.5, bdy=0, brx=5),
 'me':   dict(eL=(132, 103), eR=(178, 110), bL=(119, 154, 85), bR=(169, 198, 90), m=(133, 167, 148), ew=11, line=(70, 66, 72), bry=6.5, bdy=0, brx=5),
 'bo':   dict(eL=(132, 102), eR=(178, 96), bL=(119, 144, 88), bR=(162, 198, 78), m=(140, 186, 145), ew=11, line=(110, 106, 112), bry=7.5, bdy=0, brx=5),
}
S = 4
def skin_at(a, x, y, r=10):
    p = a[max(0, y - r):y + r + 1, max(0, x - r):x + r + 1, :3].reshape(-1, 3).astype(int)
    lum = p.sum(1); p = p[lum >= np.percentile(lum, 60)]; return tuple(int(v) for v in np.median(p, 0))
def patch(base, cx, cy, rx, ry, col):
    m = Image.new('L', base.size, 0); ImageDraw.Draw(m).ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(S * 1.6)); lay = Image.new('RGBA', base.size, col + (255,)); lay.putalpha(m); base.alpha_composite(lay)
def brow(d, x0, x1, y0, y1, col, w):
    # tapered brow from (x0,y0) to (x1,y1)
    n = 24; pts_t = []; pts_b = []
    for i in range(n + 1):
        t = i / n; x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t - 2.2 * S * np.sin(np.pi * t)
        th = w * (0.55 + 0.45 * np.sin(np.pi * min(1, t * 1.3)))
        pts_t.append((x, y - th / 2)); pts_b.append((x, y + th / 2))
    d.polygon(pts_t + pts_b[::-1], fill=col)
def make(who, ex):
    L = LM[who]; im = Image.open(os.path.join(D, who + '.png')).convert('RGBA'); a = np.asarray(im)
    x0 = min(L['bL'][0], L['m'][0]) - 30; x1 = max(L['bR'][1], L['m'][1]) + 30; y0 = min(L['bL'][2], L['bR'][2]) - 30; y1 = L['m'][2] + 30
    reg = im.crop((x0, y0, x1, y1)).resize(((x1 - x0) * S, (y1 - y0) * S), Image.LANCZOS)
    P = lambda x, y: ((x - x0) * S, (y - y0) * S)
    line = L['line'] + (255,); ew = L['ew']
    # 1. cover brows and mouth with nearby skin
    for side in ('bL', 'bR'):
        bx0, bx1, by = L[side]; cx, cy = P((bx0 + bx1) / 2, by + L['bdy'])
        patch(reg, cx, cy, (bx1 - bx0) / 2 * S + L['brx'] * S, L['bry'] * S, skin_at(a, int((bx0 + bx1) / 2), by - 4, 9))
    mx0, mx1, my = L['m']; cx, cy = P((mx0 + mx1) / 2, my)
    patch(reg, cx, cy, (mx1 - mx0) / 2 * S + 4 * S, 7 * S, skin_at(a, int((mx0 + mx1) / 2), my, 12))
    d = ImageDraw.Draw(reg)
    # 2. brows
    inner = {'angry': 7, 'sad': -7, 'shock': -9}[ex]; outer = {'angry': -3, 'sad': 3, 'shock': -8}[ex]
    bxl0, bxl1, byl = L['bL']; bxr0, bxr1, byr = L['bR']
    brow(d, *P(bxl0, byl + outer), *P(bxl1, byl + inner)[0:1], P(bxl1, byl + inner)[1], line, 3.6 * S) if False else None
    (ax, ay), (bx, by) = P(bxl0, byl + outer), P(bxl1, byl + inner); brow(d, ax, bx, ay, by, line, 3.4 * S)
    (ax, ay), (bx, by) = P(bxr0, byr + inner), P(bxr1, byr + outer); brow(d, ax, bx, ay, by, line, 3.4 * S)
    # 3. eyes
    skinE = skin_at(a, L['eL'][0], L['eL'][1] - ew - 3) + (255,)
    for (ex_, ey), sgn in ((L['eL'], 1), (L['eR'], -1)):
        if ex == 'angry':  # heavy lid cutting the inner top of the eye
            o = (ex_ - sgn * ew, ey - ew * 0.75); i = (ex_ + sgn * ew, ey - ew * 0.05)
            d.line([P(*o), P(*i)], fill=line, width=int(3.0 * S))
        if ex == 'sad':
            d.arc([*P(ex_ - ew * 0.9, ey - ew * 0.2), *P(ex_ + ew * 0.9, ey + ew * 1.0)], 20, 160, fill=(120, 170, 220, 230), width=int(1.4 * S))
            tx = ex_ + sgn * ew * 0.35; ty = ey + ew * 0.9
            d.polygon([P(tx, ty), P(tx - 2.6, ty + 9), P(tx, ty + 12.5), P(tx + 2.6, ty + 9)], fill=(150, 205, 245, 235))
            d.ellipse([*P(tx - 2.7, ty + 7), *P(tx + 2.7, ty + 12.8)], fill=(150, 205, 245, 235), outline=(90, 150, 210, 255), width=S)
    # 4. mouth
    mw = (mx1 - mx0); cxm = (mx0 + mx1) / 2
    if ex == 'angry':
        top = [P(cxm + mw * 0.46 * np.cos(t), my + 3 - 7 * np.sin(t)) for t in np.linspace(0, np.pi, 20)]
        bot = [P(cxm - mw * 0.46 * np.cos(t), my + 3 + 5 * np.sin(t)) for t in np.linspace(0, np.pi, 20)]
        d.polygon(top + bot, fill=(120, 40, 48, 255), outline=line)
        d.polygon([P(cxm - mw * 0.3, my - 1.2), P(cxm + mw * 0.3, my - 1.2), P(cxm + mw * 0.26, my + 1.2), P(cxm - mw * 0.26, my + 1.2)], fill=(255, 255, 255, 240))
    if ex == 'sad':
        d.arc([*P(cxm - mw * 0.32, my - 1), *P(cxm + mw * 0.32, my + 9)], 200, 340, fill=line, width=int(1.8 * S))
    if ex == 'shock':
        d.ellipse([*P(cxm - 6, my - 5), *P(cxm + 6, my + 9)], fill=(120, 40, 48, 255), outline=line, width=int(1.2 * S))
    if ex == 'shock':  # sweat drop at the temple
        sx, sy = L['bR'][1] + 6, L['bR'][2] - 2
        d.polygon([P(sx, sy), P(sx - 3.5, sy + 9), P(sx, sy + 12), P(sx + 3.5, sy + 9)], fill=(160, 215, 250, 240), outline=(90, 150, 210, 255))
    small = reg.resize((x1 - x0, y1 - y0), Image.LANCZOS)
    out = im.copy(); mask = Image.fromarray(a[y0:y1, x0:x1, 3]); small.putalpha(Image.fromarray(np.minimum(np.asarray(small)[..., 3], a[y0:y1, x0:x1, 3])))
    out.paste(small, (x0, y0)); out.save(os.path.join(D, f'{who}_{ex}.png'))
for w in LM:
    for e in ('angry', 'sad', 'shock'): make(w, e)
print('ok')
