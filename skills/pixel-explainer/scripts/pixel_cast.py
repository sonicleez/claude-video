"""Detailed pixel-art cast + sets (Pillow, 270x480 native, shown at 4x).

Style follows the user's pixel-explainer pack: hard pixel polygons, 3-5 shades per material, dark 2px edge on the
shadow side, thin rim light. Light comes from the upper left.

  python3 pixel_cast.py <out_dir>

Writes busts <who>_<expr>_<0|1>.png (1 = mouth open) for who in lan, hung, binh and expr in
neutral, angry, shocked, nervous, smug; plus sets office.png, desk.png, factory.png, line_run.png, line_stop.png.
"""
import math, os, random, sys
from PIL import Image, ImageDraw

W, H = 270, 480
INK = (22, 16, 32)

def hx(s):
    s = s.lstrip('#'); return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))

def mix(a, b, f): return tuple(int(a[i] + (b[i] - a[i]) * f) for i in range(3))

class P:
    def __init__(self, im): self.im = im; self.d = ImageDraw.Draw(im)
    def poly(self, pts, c, edge=True):
        if edge:  # dark edge, thicker on the shadow side (right/bottom)
            self.d.polygon([(x + 2, y + 2) for x, y in pts], fill=INK)
            self.d.polygon([(x - 1, y - 1) for x, y in pts], fill=INK)
            self.d.polygon([(x + 1, y) for x, y in pts], fill=INK)
        self.d.polygon(pts, fill=c)
    def ell(self, box, c, edge=True):
        x0, y0, x1, y1 = box
        if edge:
            self.d.ellipse((x0 - 1, y0 - 1, x1 + 2, y1 + 2), fill=INK)
        self.d.ellipse(box, fill=c)
    def rect(self, box, c):
        x0, y0, x1, y1 = box; self.d.rectangle((min(x0, x1), min(y0, y1), max(x0, x1), max(y0, y1)), fill=c)
    def line(self, pts, c, w=1): self.d.line(pts, fill=c, width=w)

SKIN = [hx('#f9d2b0'), hx('#efb88f'), hx('#d9946c'), hx('#b56f4c')]
SKIN_OLD = [hx('#f2c8a4'), hx('#e0a983'), hx('#c48662'), hx('#9c6248')]

CAST = {
    'hung': dict(suit=['#3a5d9c', '#2c477c', '#1f3360', '#152447'], shirt='#f4f1ea', tie=['#ff9a3c', '#e0701a', '#b65310'],
                 hair=['#2a2230', '#1a1420', '#3d3346'], glasses=True, style='side', skin=SKIN, bun=False, badge=None),
    'lan': dict(suit=['#2f3a4f', '#232c3d', '#18202e', '#10161f'], shirt='#fbf7f0', tie=None,
                hair=['#2a1d24', '#1a1118', '#46323c'], glasses=False, style='bun', skin=SKIN, bun=True, badge='HR', accent='#3fe08f'),
    'binh': dict(suit=['#4f6f8f', '#3e5a76', '#2e465e', '#213447'], shirt='#d9e4ee', tie=['#26364a', '#1a2636', '#121b27'],
                 hair=['#d8d8d8', '#b0b0b4', '#f2f2f2'], glasses=False, style='cap', skin=SKIN_OLD, bun=False, badge=None, mustache=True),
}

def bust(who, expr, mouth):
    c = CAST[who]; im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); p = P(im)
    S = [hx(x) for x in c['suit']]; K = c['skin']; HA = [hx(x) for x in c['hair']]
    cx = 135
    # --- torso
    p.poly([(cx - 92, 480), (cx - 86, 350), (cx - 60, 318), (cx + 60, 318), (cx + 86, 350), (cx + 92, 480)], S[1])
    p.poly([(cx - 86, 352), (cx - 60, 320), (cx - 30, 316), (cx - 40, 480), (cx - 92, 480)], S[0], edge=False)
    p.poly([(cx + 40, 480), (cx + 30, 318), (cx + 60, 320), (cx + 86, 352), (cx + 92, 480)], S[2], edge=False)
    p.line([(cx - 84, 354), (cx - 60, 322), (cx - 34, 318)], mix(S[0], (255, 255, 255), .35))
    # shirt V + collar
    p.poly([(cx - 26, 318), (cx + 26, 318), (cx, 382)], hx(c['shirt']), edge=False)
    p.poly([(cx - 26, 318), (cx - 6, 330), (cx - 14, 344)], mix(hx(c['shirt']), INK, .1), edge=False)
    p.poly([(cx + 26, 318), (cx + 6, 330), (cx + 14, 344)], mix(hx(c['shirt']), INK, .18), edge=False)
    if c['tie']:
        T = [hx(x) for x in c['tie']]
        p.poly([(cx - 6, 330), (cx + 6, 330), (cx + 4, 338), (cx - 4, 338)], T[1])
        p.poly([(cx - 4, 338), (cx + 4, 338), (cx + 9, 384), (cx, 394), (cx - 9, 384)], T[0])
        p.poly([(cx + 1, 340), (cx + 4, 338), (cx + 9, 384), (cx, 394)], T[2], edge=False)
    else:  # blouse buttons + necklace
        for y in (344, 360): p.rect((cx - 1, y, cx + 1, y + 2), mix(hx(c['shirt']), INK, .3))
        p.line([(cx - 14, 322), (cx, 336), (cx + 14, 322)], hx('#e8c25a'))
        p.rect((cx - 2, 335, cx + 2, 339), hx('#ffe08a'))
    # lapels
    p.poly([(cx - 30, 316), (cx - 12, 344), (cx - 22, 352), (cx - 4, 400), (cx - 44, 340)], S[0])
    p.poly([(cx + 30, 316), (cx + 12, 344), (cx + 22, 352), (cx + 4, 400), (cx + 44, 340)], S[2])
    p.line([(cx - 30, 318), (cx - 42, 340)], mix(S[0], (255, 255, 255), .4))
    if c.get('badge'):
        A = hx(c['accent']); p.rect((cx + 46, 370, cx + 68, 384), INK); p.rect((cx + 47, 371, cx + 67, 383), (250, 250, 250))
        p.rect((cx + 47, 371, cx + 67, 374), A)
        p.rect((cx + 51, 377, cx + 52, 381), INK); p.rect((cx + 53, 379, cx + 55, 379), INK); p.rect((cx + 56, 377, cx + 57, 381), INK)
        p.rect((cx + 59, 377, cx + 60, 381), INK); p.rect((cx + 61, 377, cx + 62, 377), INK); p.rect((cx + 61, 379, cx + 62, 379), INK); p.rect((cx + 63, 380, cx + 64, 381), INK)
    if who == 'binh':  # guard patch
        p.rect((cx - 70, 360, cx - 52, 378), INK); p.rect((cx - 69, 361, cx - 53, 377), hx('#ffd34d'))
    # --- neck
    p.poly([(cx - 17, 290), (cx + 17, 290), (cx + 19, 322), (cx - 19, 322)], K[1])
    p.poly([(cx - 17, 292), (cx + 17, 292), (cx + 17, 304), (cx - 17, 300)], K[2], edge=False)
    # --- ears
    for sx in (-1, 1):
        p.ell((cx + sx * 46 - 7, 232, cx + sx * 46 + 7, 254), K[1] if sx < 0 else K[2])
        p.ell((cx + sx * 46 - 3, 237, cx + sx * 46 + 3, 249), K[2] if sx < 0 else K[3], edge=False)
    # --- head (rounded jaw)
    hp = [(cx - 44, 210), (cx - 46, 248), (cx - 38, 276), (cx - 22, 294), (cx, 300), (cx + 22, 294), (cx + 38, 276), (cx + 46, 248), (cx + 44, 210), (cx + 30, 176), (cx, 166), (cx - 30, 176)]
    p.poly(hp, K[0])
    p.poly([(cx + 14, 296), (cx + 36, 278), (cx + 44, 250), (cx + 44, 214), (cx + 30, 200), (cx + 38, 240), (cx + 30, 276)], K[1], edge=False)
    p.poly([(cx + 26, 288), (cx + 38, 272), (cx + 42, 252), (cx + 36, 280)], K[2], edge=False)
    p.line([(cx - 42, 214), (cx - 44, 246)], mix(K[0], (255, 255, 255), .5))
    # cheeks
    blush = hx('#ff8f8f') if expr != 'angry' else hx('#ff5d5d')
    for sx in (-1, 1): p.rect((cx + sx * 27 - 6, 262, cx + sx * 27 + 5, 265), mix(K[0], blush, .55 if expr == 'angry' else .35))
    # nose
    p.poly([(cx + 1, 244), (cx + 6, 262), (cx - 2, 264)], K[1], edge=False); p.rect((cx - 3, 263, cx + 4, 264), K[2])
    # --- eyes / brows
    ey = 240
    for sx in (-1, 1):
        ex = cx + sx * 20
        if expr == 'smug':
            p.rect((ex - 8, ey - 1, ex + 7, ey + 3), (250, 250, 250)); p.rect((ex - 3, ey, ex + 3, ey + 3), INK); p.rect((ex - 9, ey - 3, ex + 8, ey - 1), INK)
        else:
            hgt = 9 if expr == 'shocked' else 7
            p.rect((ex - 8, ey - hgt // 2 - 1, ex + 7, ey + hgt // 2 + 1), INK)
            p.rect((ex - 7, ey - hgt // 2, ex + 6, ey + hgt // 2), (250, 250, 250))
            pr = 2 if expr == 'shocked' else 4
            p.rect((ex - pr, ey - pr + 1, ex + pr - 1, ey + pr), hx('#3a2a22') if who != 'binh' else hx('#2a2a2a'))
            p.rect((ex - pr + 1, ey - pr + 1, ex - pr + 2, ey - pr + 2), (255, 255, 255))
            p.rect((ex - 8, ey - hgt // 2 - 2, ex + 7, ey - hgt // 2 - 1), INK)  # upper lid / lash
            if who == 'lan': p.rect((ex + sx * 7, ey - hgt // 2 - 4, ex + sx * 9, ey - hgt // 2 - 2), INK)
        # brows
        by = ey - 12
        if expr == 'angry': pts = [(ex - sx * 9, by - 3), (ex + sx * 9, by + 4)] if False else [(ex - 9 * sx, by - 2 if sx > 0 else by + 3), (ex + 9 * sx, by + 3 if sx > 0 else by - 2)]
        elif expr in ('nervous',): pts = [(ex - 9, by + (2 if sx < 0 else -3)), (ex + 9, by + (-3 if sx < 0 else 2))]
        elif expr == 'shocked': pts = [(ex - 9, by - 4), (ex + 9, by - 4)]
        elif expr == 'smug': pts = [(ex - 9, by - (3 if sx > 0 else 0)), (ex + 9, by - (3 if sx > 0 else 0))]
        else: pts = [(ex - 9, by), (ex + 9, by - 1)]
        if expr == 'angry':
            inner = ex - sx * 9; outer = ex + sx * 9
            pts = [(inner, by + 4), (outer, by - 3)]
        p.line(pts, HA[1] if who != 'binh' else hx('#9a9aa0'), 3)
    if c['glasses']:
        for sx in (-1, 1):
            ex = cx + sx * 20; p.d.rectangle((ex - 12, ey - 8, ex + 11, ey + 8), outline=INK, width=2)
            p.line([(ex - 9, ey - 5), (ex - 5, ey - 5)], (255, 255, 255))
        p.line([(cx - 8, ey - 2), (cx + 8, ey - 2)], INK, 2)
    # --- mouth
    my = 278
    if mouth or expr in ('shocked',):
        if expr in ('angry', 'shocked'):
            p.ell((cx - 9, my - 6, cx + 9, my + 8), hx('#7a1f2e')); p.rect((cx - 6, my - 5, cx + 6, my - 3), (250, 250, 250))
            p.rect((cx - 4, my + 3, cx + 4, my + 6), hx('#e05a6a'))
        else:
            p.ell((cx - 7, my - 3, cx + 7, my + 5), hx('#7a1f2e')); p.rect((cx - 4, my + 1, cx + 4, my + 3), hx('#e05a6a'))
    else:
        if expr == 'smug': p.line([(cx - 7, my + 1), (cx + 2, my + 1), (cx + 8, my - 2)], hx('#7a3a3a'), 2)
        elif expr == 'nervous':
            for i in range(-8, 8, 4): p.line([(cx + i, my + (0 if (i // 4) % 2 else 2)), (cx + i + 4, my + (2 if (i // 4) % 2 else 0))], hx('#7a3a3a'), 2)
        elif expr == 'angry': p.line([(cx - 8, my + 2), (cx, my - 1), (cx + 8, my + 2)], hx('#7a3a3a'), 2)
        else: p.line([(cx - 7, my), (cx, my + 2), (cx + 7, my)], hx('#7a3a3a'), 2)
    if c.get('mustache'):
        p.poly([(cx - 14, my - 6), (cx, my - 9), (cx + 14, my - 6), (cx + 12, my - 2), (cx, my - 5), (cx - 12, my - 2)], hx('#d0d0d4'))
    # --- hair
    if c['style'] == 'side':
        p.poly([(cx - 48, 222), (cx - 50, 190), (cx - 36, 166), (cx - 6, 154), (cx + 30, 158), (cx + 48, 176), (cx + 50, 214), (cx + 42, 200), (cx + 36, 184), (cx + 6, 190), (cx - 20, 186), (cx - 36, 196), (cx - 42, 226)], HA[0])
        p.poly([(cx - 30, 170), (cx + 10, 160), (cx + 40, 178), (cx + 8, 176), (cx - 22, 184)], HA[2], edge=False)
        p.line([(cx - 34, 172), (cx - 6, 160)], mix(HA[2], (255, 255, 255), .35))
        p.poly([(cx + 36, 184), (cx + 48, 178), (cx + 50, 214), (cx + 44, 204)], HA[1], edge=False)
    elif c['style'] == 'bun':
        A = hx(c['accent'])
        p.ell((cx + 6, 132, cx + 46, 170), HA[0]); p.ell((cx + 14, 138, cx + 30, 152), HA[2], edge=False)
        p.rect((cx + 8, 162, cx + 30, 168), A); p.rect((cx + 8, 162, cx + 30, 163), mix(A, (255, 255, 255), .5))
        p.poly([(cx - 50, 250), (cx - 52, 200), (cx - 38, 170), (cx - 4, 158), (cx + 34, 164), (cx + 50, 190), (cx + 50, 236), (cx + 42, 210), (cx + 30, 190), (cx + 4, 184), (cx - 22, 196), (cx - 40, 218), (cx - 42, 252)], HA[0])
        p.poly([(cx - 34, 178), (cx - 2, 166), (cx + 30, 172), (cx + 2, 180), (cx - 26, 192)], HA[2], edge=False)
        p.line([(cx - 36, 180), (cx - 8, 168)], mix(HA[2], (255, 255, 255), .3))
        for sx in (-1, 1): p.rect((cx + sx * 46 - 1, 256, cx + sx * 46 + 1, 260), hx('#ffe08a'))
    elif c['style'] == 'cap':
        p.poly([(cx - 48, 206), (cx - 44, 172), (cx - 20, 154), (cx + 20, 154), (cx + 44, 172), (cx + 48, 206)], hx('#2e465e'))
        p.poly([(cx - 54, 204), (cx + 54, 204), (cx + 62, 214), (cx - 40, 216)], hx('#1a2636'))
        p.rect((cx - 8, 170, cx + 8, 184), hx('#ffd34d')); p.rect((cx - 5, 173, cx + 5, 181), hx('#e0a820'))
        p.line([(cx - 40, 176), (cx - 18, 160)], hx('#5f7f9f'))
        for sx in (-1, 1): p.poly([(cx + sx * 44, 216), (cx + sx * 48, 216), (cx + sx * 46, 236)], HA[0])
    # --- extras
    if expr == 'nervous' or expr == 'shocked':
        p.poly([(cx + 52, 196), (cx + 57, 208), (cx + 52, 214), (cx + 47, 208)], hx('#8fd8ff'))
        p.rect((cx + 50, 204, cx + 51, 206), (255, 255, 255))
    if expr == 'angry':
        R = hx('#ff3b4f')
        for a, b in (((cx + 38, 150), (cx + 54, 166)), ((cx + 54, 150), (cx + 38, 166)), ((cx + 46, 146), (cx + 46, 170)), ((cx + 34, 158), (cx + 58, 158))):
            p.line([a, b], R, 3)
    return im

def office():
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im); rnd = random.Random(4)
    for y in range(H): d.line([(0, y), (W, y)], fill=mix(hx('#1b2540'), hx('#2a3a60'), y / H))
    for x in range(0, W, 30): d.line([(x, 0), (x, H)], fill=hx('#1f2a48'))
    wx0, wy0, wx1, wy1 = 18, 40, 252, 330
    d.rectangle((wx0 - 4, wy0 - 4, wx1 + 4, wy1 + 4), fill=INK); d.rectangle((wx0 - 2, wy0 - 2, wx1 + 2, wy1 + 2), fill=hx('#4a5a80'))
    for y in range(wy0, wy1 + 1): d.line([(wx0, y), (wx1, y)], fill=mix(hx('#0a1230'), hx('#3a4f86'), (y - wy0) / (wy1 - wy0)))
    for i in range(70): d.point((rnd.randint(wx0, wx1), rnd.randint(wy0, wy0 + 120)), fill=hx('#dfe8ff') if i % 3 else hx('#8f9fcf'))
    d.ellipse((196, 64, 222, 90), fill=hx('#fff2c4')); d.ellipse((190, 60, 214, 84), fill=hx('#1a2a58'))
    for layer, (col, lit, hmin, hmax, p) in enumerate([(hx('#16204a'), hx('#ffd88a'), 70, 210, .25), (hx('#0e1636'), hx('#ffe7a8'), 40, 140, .35)]):
        x = wx0
        while x < wx1:
            bw = rnd.randint(16, 34); bh = rnd.randint(hmin, hmax); top = wy1 - bh
            d.rectangle((x, top, min(wx1, x + bw), wy1), fill=col)
            d.line([(x, top), (min(wx1, x + bw), top)], fill=mix(col, (255, 255, 255), .2))
            for yy in range(top + 6, wy1 - 4, 7):
                for xx in range(x + 3, min(wx1, x + bw) - 2, 5):
                    if rnd.random() < p: d.rectangle((xx, yy, xx + 1, yy + 2), fill=lit)
            x += bw + rnd.randint(0, 4)
    for xx in (wx0 + 78, wx0 + 156): d.rectangle((xx - 2, wy0, xx + 2, wy1), fill=hx('#4a5a80')); d.line([(xx - 2, wy0), (xx - 2, wy1)], fill=INK)
    d.rectangle((wx0, 184, wx1, 187), fill=hx('#4a5a80'))
    d.rectangle((wx0 - 8, wy1 + 4, wx1 + 8, wy1 + 12), fill=hx('#56688f')); d.line([(wx0 - 8, wy1 + 12), (wx1 + 8, wy1 + 12)], fill=INK)
    # clock + frame
    d.ellipse((222, 6, 262, 46), fill=INK); d.ellipse((224, 8, 260, 44), fill=hx('#f4f1ea')); d.ellipse((226, 10, 258, 42), fill=hx('#ffffff'))
    for k in range(12):
        a = k / 12 * 2 * math.pi; d.point((242 + math.cos(a) * 13, 26 + math.sin(a) * 13), fill=INK)
    d.line([(242, 26), (242, 15)], fill=INK, width=2); d.line([(242, 26), (250, 30)], fill=INK, width=2)
    d.rectangle((4, 4, 46, 34), fill=INK); d.rectangle((6, 6, 44, 32), fill=hx('#c8a46a')); d.rectangle((9, 9, 41, 29), fill=hx('#7ab0e0'))
    d.polygon([(9, 29), (20, 16), (28, 24), (34, 18), (41, 29)], fill=hx('#4a8a5a')); d.ellipse((32, 11, 38, 17), fill=hx('#ffe08a'))
    # plant
    d.polygon([(232, 350), (262, 350), (258, 392), (236, 392)], fill=INK); d.polygon([(234, 352), (260, 352), (256, 390), (238, 390)], fill=hx('#c87a4a'))
    for k in range(7):
        a = -math.pi / 2 + (k - 3) * 0.35; x2 = 247 + math.cos(a) * 34; y2 = 350 + math.sin(a) * 40
        d.line([(247, 350), (x2, y2)], fill=hx('#2f7a46'), width=5); d.line([(247, 350), (x2, y2)], fill=hx('#4fb06a'), width=2)
    return im

def desk():
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle((0, 392, W, H), fill=INK)
    d.rectangle((0, 394, W, 404), fill=hx('#b07a4c')); d.line([(0, 395), (W, 395)], fill=hx('#d9a070'))
    d.rectangle((0, 405, W, H), fill=hx('#7a4c2e'))
    for y in range(412, H, 10): d.line([(0, y), (W, y)], fill=hx('#6a4026'))
    d.rectangle((0, 404, W, 407), fill=hx('#5a3620'))
    # mug + papers + nameplate
    d.rectangle((226, 366, 248, 394), fill=INK); d.rectangle((228, 368, 246, 393), fill=hx('#ff8a2a')); d.rectangle((228, 368, 232, 393), fill=hx('#ffb066'))
    d.rectangle((242, 368, 246, 393), fill=hx('#d8661a')); d.ellipse((244, 374, 256, 388), outline=INK, width=3)
    d.polygon([(30, 384), (86, 380), (92, 394), (24, 394)], fill=INK); d.polygon([(32, 386), (84, 382), (89, 393), (27, 393)], fill=hx('#f4f1ea'))
    for y in (386, 389): d.line([(38, y), (78, y - 2)], fill=hx('#b8b4ac'))
    return im

def factory():
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im); rnd = random.Random(2)
    for y in range(300): d.line([(0, y), (W, y)], fill=mix(hx('#6fc4ff'), hx('#ffe6b0'), y / 300))
    d.ellipse((190, 40, 240, 90), fill=hx('#fff0a0')); d.ellipse((196, 46, 234, 84), fill=hx('#ffe27a'))
    for (x, y, s) in ((30, 60, 1.0), (120, 100, .8), (210, 140, .7)):
        for dx, dy, r in ((0, 0, 12), (14, -6, 15), (30, 0, 11)): d.ellipse((x + dx * s - r * s, y + dy * s - r * s, x + dx * s + r * s, y + dy * s + r * s), fill=(255, 255, 255))
    d.rectangle((0, 190, W, 300), fill=INK); d.rectangle((0, 192, W, 300), fill=hx('#cdbd9c'))
    for i in range(6):
        x = i * 46 - 6; d.polygon([(x, 192), (x + 46, 192), (x + 46, 160)], fill=INK); d.polygon([(x + 2, 191), (x + 44, 191), (x + 44, 163)], fill=hx('#9a8a70'))
        d.polygon([(x + 30, 191), (x + 44, 191), (x + 44, 172)], fill=hx('#7fb8e0'))
    for i in range(5): d.rectangle((14 + i * 52, 214, 46 + i * 52, 238), fill=INK); d.rectangle((16 + i * 52, 216, 44 + i * 52, 236), fill=hx('#5d7fa8')); d.line([(17 + i * 52, 217), (30 + i * 52, 217)], fill=hx('#a8c8e8'))
    d.rectangle((70, 250, 200, 300), fill=hx('#8a7a62')); d.rectangle((74, 254, 196, 300), fill=hx('#6a5e4c'))
    for x in range(78, 196, 8): d.line([(x, 254), (x, 300)], fill=hx('#5a4e3c'))
    d.rectangle((0, 300, W, H), fill=hx('#9aa0a8')); d.line([(0, 300), (W, 300)], fill=INK)
    for x in range(0, W, 40): d.rectangle((x + 8, 420, x + 28, 424), fill=hx('#f4f1ea'))
    return im

def line_set(stopped):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H): d.line([(0, y), (W, y)], fill=mix(hx('#2c3446'), hx('#1a2030'), y / H))
    for mx in (20, 142):
        d.rectangle((mx - 3, 120, mx + 110, 300), fill=INK); d.rectangle((mx, 123, mx + 107, 297), fill=hx('#8a94a6'))
        d.rectangle((mx, 123, mx + 107, 128), fill=hx('#aab4c6')); d.rectangle((mx + 100, 123, mx + 107, 297), fill=hx('#6a7486'))
        d.rectangle((mx + 8, 134, mx + 99, 160), fill=INK); d.rectangle((mx + 10, 136, mx + 97, 158), fill=hx('#141a26'))
        col = hx('#ff4a5a') if stopped else hx('#3fe08f'); d.ellipse((mx + 16, 141, mx + 28, 153), fill=col)
        for k, (gx, gy, r, sp) in enumerate(((mx + 34, 220, 24, 1), (mx + 76, 214, 19, -1))):
            for j in range(10):
                a = j / 10 * 2 * math.pi; d.rectangle((gx + math.cos(a) * r - 4, gy + math.sin(a) * r - 4, gx + math.cos(a) * r + 4, gy + math.sin(a) * r + 4), fill=INK)
            d.ellipse((gx - r - 1, gy - r - 1, gx + r + 1, gy + r + 1), fill=INK); d.ellipse((gx - r, gy - r, gx + r, gy + r), fill=hx('#ff8a2a') if k == 0 else hx('#c7ccd6'))
            d.ellipse((gx - r * .4, gy - r * .4, gx + r * .4, gy + r * .4), fill=hx('#2a3040'))
    d.rectangle((0, 318, W, 340), fill=INK); d.rectangle((0, 321, W, 337), fill=hx('#3a4050'))
    for x in range(0, W, 16): d.ellipse((x + 2, 323, x + 12, 335), fill=hx('#8a90a0'))
    for i in range(4): d.rectangle((10 + i * 66, 290, 40 + i * 66, 320), fill=INK); d.rectangle((12 + i * 66, 292, 38 + i * 66, 318), fill=hx('#c98a4a')); d.line([(12 + i * 66, 300), (38 + i * 66, 300)], fill=hx('#a86a30'))
    d.rectangle((0, 340, W, H), fill=hx('#161a24'))
    return im

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for who in CAST:
        for expr in ('neutral', 'angry', 'shocked', 'nervous', 'smug'):
            for m in (0, 1): bust(who, expr, m).save(f'{out}/{who}_{expr}_{m}.png')
    office().save(f'{out}/office.png'); desk().save(f'{out}/desk.png'); factory().save(f'{out}/factory.png')
    line_set(False).save(f'{out}/line_run.png'); line_set(True).save(f'{out}/line_stop.png')
    print('ok', out)
