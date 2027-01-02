"""Casting-B faces, drawn in code (free): for each character and expression (neutral/angry/sad/shock)
write three frames: <who>[_ex].png (mouth shut), <who>[_ex]_t.png (talking), <who>[_ex]_b.png (blink).
Old brows/mouth/eyes are removed with a smooth harmonic fill of the surrounding skin, then new
features are drawn at 4x and blended back only where the face changed."""
import os, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
D = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'remotion', 'public', 'cast', 'ai2')
SRC = os.path.join(D, 'src'); os.makedirs(SRC, exist_ok=True)
LM = {
 'lan':  dict(eL=(138, 108), eR=(187, 110), bL=(129, 153, 85), bR=(179, 202, 91), m=(144, 170, 145), ew=12, line=(92, 52, 40), lip=(196, 110, 110), bry=4.5),
 'hung': dict(eL=(160, 111), eR=(210, 107), bL=(139, 171, 93), bR=(197, 229, 89), m=(171, 208, 153), ew=11, line=(30, 26, 30), lip=(190, 120, 110), bry=8.5),
 'me':   dict(eL=(132, 103), eR=(178, 110), bL=(119, 154, 85), bR=(169, 198, 90), m=(133, 167, 148), ew=11, line=(70, 66, 72), lip=(180, 110, 105), bry=6.5),
 'bo':   dict(eL=(132, 102), eR=(178, 96), bL=(119, 144, 88), bR=(162, 198, 78), m=(140, 186, 145), ew=11, line=(110, 106, 112), lip=(176, 118, 108), bry=7.5),
}
S = 4
def harmonic(rgb, m, it=700):
    out = rgb.copy(); k = m.copy()
    # init with nearest unmasked colour
    idx = ndi.distance_transform_edt(m, return_distances=False, return_indices=True); out[m] = rgb[tuple(i[m] for i in idx)]
    for _ in range(it):
        avg = (np.roll(out, 1, 0) + np.roll(out, -1, 0) + np.roll(out, 1, 1) + np.roll(out, -1, 1)) / 4
        out[k] = avg[k]
    return out
def ell(mask, cx, cy, rx, ry, ang=0):
    yy, xx = np.mgrid[:mask.shape[0], :mask.shape[1]]
    c, s = np.cos(ang), np.sin(ang); u = (xx - cx) * c + (yy - cy) * s; v = -(xx - cx) * s + (yy - cy) * c
    mask |= (u / rx) ** 2 + (v / ry) ** 2 <= 1
def brow(d, x0, y0, x1, y1, col, w, arch):
    n = 30; top = []; bot = []
    for i in range(n + 1):
        t = i / n; x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t - arch * np.sin(np.pi * t)
        th = w * (0.35 + 0.65 * np.sin(np.pi * (0.15 + 0.85 * t)) ** 0.6)
        top.append((x, y - th / 2)); bot.append((x, y + th / 2))
    d.polygon(top + bot[::-1], fill=col)
def build(who, ex, talk, blink, base):
    L = LM[who]; a = np.asarray(base).astype(float); rgb = a[..., :3]; al = a[..., 3]
    ew = L['ew']; m = np.zeros(al.shape, bool)
    changeBrow = ex != 'neutral'; changeMouth = ex != 'neutral' or talk
    if changeBrow:
        for k in ('bL', 'bR'):
            x0, x1, y = L[k]; ell(m, (x0 + x1) / 2, y, (x1 - x0) / 2 + (7 if who == 'hung' else 4), L['bry'])
    if changeMouth:
        x0, x1, y = L['m']; ell(m, (x0 + x1) / 2, y + 1, (x1 - x0) / 2 + 3, 7)
    if blink:
        for k in ('eL', 'eR'):
            cx, cy = L[k]; ell(m, cx, cy - 1, ew * 1.35, ew * 1.05)
    m &= al > 200
    out = rgb.copy()
    if m.any():
        cx_, cy_ = int((L['eL'][0] + L['eR'][0]) / 2), int((L['eL'][1] + L['m'][2]) / 2)
        ref = np.median(rgb[cy_ - 6:cy_ + 7, cx_ - 6:cx_ + 7].reshape(-1, 3), 0)
        skin = (np.sqrt(((rgb - ref) ** 2).sum(-1)) < 48) & (al > 200)
        ring = ndi.binary_dilation(m, iterations=10) & ~m & ~skin
        full = harmonic(rgb, m | ring)
        out = rgb.copy(); out[m] = full[m]
    # draw new features at S x on the face box
    ys, xs = np.where(m | (np.zeros_like(m))) if m.any() else (np.array([L['m'][2]]), np.array([L['m'][0]]))
    bx0 = min(L['bL'][0], L['eL'][0] - 2 * ew, L['m'][0]) - 24; bx1 = max(L['bR'][1], L['eR'][0] + 2 * ew, L['m'][1]) + 24
    by0 = min(L['bL'][2], L['bR'][2]) - 24; by1 = L['m'][2] + 24
    crop = Image.fromarray(np.dstack([out, al]).clip(0, 255).astype(np.uint8)).crop((bx0, by0, bx1, by1))
    big = crop.resize((crop.width * S, crop.height * S), Image.BICUBIC); lay = Image.new('RGBA', big.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    P = lambda x, y: ((x - bx0) * S, (y - by0) * S)
    line = L['line'] + (255,)
    if changeBrow:
        inner = {'angry': 6, 'sad': -6, 'shock': -8}[ex]; outer = {'angry': -3, 'sad': 3, 'shock': -8}[ex]; arch = {'angry': 0.6, 'sad': 1.2, 'shock': 2.6}[ex]
        x0, x1, y = L['bL']; (ax, ay), (bx, by) = P(x0, y + outer), P(x1, y + inner); brow(d, ax, ay, bx, by, line, 3.6 * S, arch * S)
        x0, x1, y = L['bR']; (ax, ay), (bx, by) = P(x0, y + inner), P(x1, y + outer); brow(d, ax, ay, bx, by, line, 3.6 * S, arch * S)
    if blink:
        for k, sg in (('eL', 1), ('eR', -1)):
            cx, cy = L[k]
            if ex == 'angry': pts = [P(cx - ew, cy - 1 + (3 if sg == 1 else -1)), P(cx + ew, cy - 1 + (-1 if sg == 1 else 3))]; d.line(pts, fill=line, width=int(2.6 * S))
            else: d.arc([*P(cx - ew, cy - ew * 0.8), *P(cx + ew, cy + ew * 0.6)], 20, 160, fill=line, width=int(2.4 * S))
            d.line([P(cx - sg * ew * 0.95, cy - 0.5), P(cx - sg * ew * 1.35, cy - 3)], fill=line, width=int(1.6 * S))
    mx0, mx1, my = L['m']; cx = (mx0 + mx1) / 2; mw = mx1 - mx0
    dark = (110, 38, 46, 255); tongue = (214, 112, 112, 255)
    if ex == 'sad' and not (talk and False):
        pass
    if changeMouth:
        if ex == 'neutral':   # talking smile
            d.chord([*P(cx - mw * 0.36, my - 5), *P(cx + mw * 0.36, my + 6)], 0, 180, fill=dark, outline=line, width=int(1.2 * S))
            d.chord([*P(cx - mw * 0.2, my + 1), *P(cx + mw * 0.2, my + 6)], 180, 360, fill=tongue)
        elif ex == 'angry':
            h = 7.5 if talk else 4.5; hw = mw * 0.4
            tt = np.linspace(-1, 1, 24)
            top = [P(cx + hw * u, my - 2.5 + 2.2 * u * u) for u in tt]
            bot = [P(cx - hw * u * 0.8, my + h - 0.8 * u * u) for u in tt]
            d.polygon(top + bot, fill=dark, outline=line)
            teeth = [P(cx + hw * 0.86 * u, my - 2.0 + 2.2 * u * u) for u in tt] + [P(cx - hw * 0.86 * u, my + 0.2 + 2.0 * u * u) for u in tt]
            d.polygon(teeth, fill=(255, 255, 255, 240))
        elif ex == 'sad':
            if talk: d.chord([*P(cx - mw * 0.24, my - 2), *P(cx + mw * 0.24, my + 8)], 180, 360, fill=dark, outline=line, width=int(1.2 * S)); d.line([P(cx - mw * 0.24, my + 3), P(cx + mw * 0.24, my + 3)], fill=dark, width=int(2 * S))
            else: d.arc([*P(cx - mw * 0.3, my - 1), *P(cx + mw * 0.3, my + 9)], 200, 340, fill=line, width=int(1.9 * S))
        elif ex == 'shock':
            r = 6.5 if talk else 4.5
            d.ellipse([*P(cx - r * 0.85, my - r), *P(cx + r * 0.85, my + r + 2)], fill=dark, outline=line, width=int(1.2 * S))
            d.ellipse([*P(cx - r * 0.45, my + r * 0.3), *P(cx + r * 0.45, my + r + 1.5)], fill=tongue)
    if ex == 'sad' and not blink:
        for k, sg in (('eL', 1), ('eR', -1)):
            ex_, ey = L[k]
            d.arc([*P(ex_ - ew * 0.9, ey - ew * 0.15), *P(ex_ + ew * 0.9, ey + ew * 1.0)], 25, 155, fill=(120, 175, 225, 200), width=int(1.3 * S))
            tx, ty = ex_ + sg * ew * 0.3, ey + ew * 0.95
            d.polygon([P(tx, ty), P(tx - 2.6, ty + 8.5), P(tx, ty + 12), P(tx + 2.6, ty + 8.5)], fill=(160, 210, 245, 225))
    if ex == 'shock':
        sx, sy = L['bR'][1] + 6, L['bR'][2] - 2
        d.polygon([P(sx, sy), P(sx - 3.3, sy + 8.5), P(sx, sy + 11.5), P(sx + 3.3, sy + 8.5)], fill=(170, 218, 250, 235), outline=(100, 160, 215, 255))
    big.alpha_composite(lay)
    small = np.asarray(big.resize(crop.size, Image.LANCZOS)).astype(float)
    # blend back only where something changed
    ch = np.asarray(lay.resize(crop.size, Image.LANCZOS))[..., 3] > 4
    mc = m[by0:by1, bx0:bx1] | ch
    w = ndi.gaussian_filter(ndi.binary_dilation(mc, iterations=2).astype(float), 1.0)[..., None]
    res = np.dstack([out, al]); reg = res[by0:by1, bx0:bx1]
    reg[..., :3] = reg[..., :3] * (1 - w) + small[..., :3] * w
    res[by0:by1, bx0:bx1] = reg
    return Image.fromarray(res.clip(0, 255).astype(np.uint8))
for who in LM:
    src = os.path.join(SRC, who + '.png')
    if not os.path.exists(src): Image.open(os.path.join(D, who + '.png')).save(src)
    base = Image.open(src).convert('RGBA'); base.save(os.path.join(D, who + '.png'))
    for ex in ('neutral', 'angry', 'sad', 'shock'):
        nm = who + ('' if ex == 'neutral' else '_' + ex)
        if ex != 'neutral': build(who, ex, False, False, base).save(os.path.join(D, nm + '.png'))
        build(who, ex, True, False, base).save(os.path.join(D, nm + '_t.png'))
        build(who, ex, False, True, base).save(os.path.join(D, nm + '_b.png'))
print('ok')
