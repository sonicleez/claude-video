"""Pixel cast v2: the same people as pixel_cast.py drawn on a 2x finer grid (540x960, shown at 2x) with more
detail: shaded irises with two catch-lights, lashes and lid creases, tapered brows, two-tone lips, hair strands,
suit folds, a lens glare. Hard pixels only, light from the upper left.

  python3 pixel_cast2.py <out_dir>   ->  <who>_<expr>_<0|1>.png  (who: lan, hung, binh)
"""
import os, sys
from PIL import Image, ImageDraw

Z = 2; W, H = 270 * Z, 480 * Z
INK = (24, 17, 34)

def hx(s): s = s.lstrip('#'); return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
def mix(a, b, f): return tuple(int(a[i] + (b[i] - a[i]) * f) for i in range(3))
WHITE = (255, 255, 255)

class P:
    """Coordinates are given on the 270x480 grid (floats allowed) and drawn on the fine grid."""
    def __init__(self, im): self.d = ImageDraw.Draw(im)
    def _p(self, pts): return [(round(x * Z), round(y * Z)) for x, y in pts]
    def poly(self, pts, c, edge=True):
        q = self._p(pts)
        if edge:
            for dx, dy in ((3, 3), (2, 0), (0, 2), (-2, -1), (-1, -2), (-2, 1)): self.d.polygon([(x + dx, y + dy) for x, y in q], fill=INK)
        self.d.polygon(q, fill=c)
    def ell(self, box, c, edge=True):
        x0, y0, x1, y1 = [round(v * Z) for v in box]
        if edge: self.d.ellipse((x0 - 2, y0 - 2, x1 + 3, y1 + 3), fill=INK)
        self.d.ellipse((x0, y0, x1, y1), fill=c)
    def rect(self, box, c):
        x0, y0, x1, y1 = box; x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1))
        self.d.rectangle((round(x0 * Z), round(y0 * Z), round(x1 * Z) + Z - 1, round(y1 * Z) + Z - 1), fill=c)
    def fine(self, box, c):  # fine-grid rectangle in fine pixels
        self.d.rectangle(box, fill=c)
    def line(self, pts, c, w=1): self.d.line(self._p(pts), fill=c, width=max(1, round(w * Z)))
    def fline(self, pts, c, w=1): self.d.line(self._p(pts), fill=c, width=w)

SKIN = [hx('#fbdcc0'), hx('#f2c09a'), hx('#e0a07a'), hx('#bf7a56'), hx('#9a5a40')]
SKIN_OLD = [hx('#f4cfae'), hx('#e6b08c'), hx('#cc8e6a'), hx('#a86c4e'), hx('#80503a')]
CAST = {
    'hung': dict(suit=['#4a70b4', '#3a5d9c', '#2c477c', '#1f3360', '#152447'], shirt='#f7f4ee', tie=['#ffb05a', '#ff8a2a', '#e0701a', '#b65310'],
                 hair=['#3a3042', '#2a2230', '#1a1420', '#5a4e66'], glasses=True, style='side', skin=SKIN, iris='#5a3a2a'),
    'lan': dict(suit=['#4a556c', '#3a4558', '#2c3546', '#1f2633', '#141a24'], shirt='#fdfaf4', tie=None,
                hair=['#3a2830', '#2a1d24', '#1a1118', '#5e4450'], glasses=False, style='bun', skin=SKIN, iris='#4a2e24', accent='#3fe08f', lips='#e05a70'),
    'binh': dict(suit=['#6a8aaa', '#56789a', '#46647f', '#344d64', '#25384a'], shirt='#dfe8f0', tie=['#3a4a5e', '#2a3a4e', '#1f2c3c', '#141e2a'],
                 hair=['#e4e4e8', '#c4c4ca', '#a0a0a8', '#ffffff'], glasses=False, style='cap', skin=SKIN_OLD, iris='#3a3a3a', mustache=True),
    'nam': dict(suit=['#7aa06a', '#668a58', '#527248', '#3e5a36', '#2c4226'], shirt='#f4f1ea', tie=['#5a6a7a', '#465666', '#344452', '#24323e'],
                hair=['#3a2e26', '#2a201a', '#1a1410', '#5a4a3e'], glasses=False, style='side', skin=SKIN, iris='#4a2e24'),
    'tre': dict(suit=['#6a8aaa', '#56789a', '#46647f', '#344d64', '#25384a'], shirt='#dfe8f0', tie=['#3a4a5e', '#2a3a4e', '#1f2c3c', '#141e2a'],
                hair=['#3a2e36', '#2a2028', '#1a1218', '#5a4a56'], glasses=False, style='cap', skin=SKIN, iris='#3a2a22'),
}

def bust(who, expr, mouth):
    c = CAST[who]; im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); p = P(im)
    S = [hx(x) for x in c['suit']]; K = c['skin']; HA = [hx(x) for x in c['hair']]; SH = hx(c['shirt'])
    cx = 135
    # ---------- torso
    p.poly([(cx - 94, 480), (cx - 88, 352), (cx - 62, 318), (cx + 62, 318), (cx + 88, 352), (cx + 94, 480)], S[1])
    p.poly([(cx - 88, 354), (cx - 62, 320), (cx - 32, 316), (cx - 42, 480), (cx - 94, 480)], S[0], edge=False)
    p.poly([(cx + 42, 480), (cx + 32, 318), (cx + 62, 320), (cx + 88, 354), (cx + 94, 480)], S[2], edge=False)
    p.poly([(cx + 70, 480), (cx + 66, 380), (cx + 86, 360), (cx + 94, 480)], S[3], edge=False)
    p.poly([(cx - 90, 420), (cx - 70, 400), (cx - 78, 480), (cx - 94, 480)], S[1], edge=False)
    for a, b in (((cx - 70, 440), (cx - 56, 400)), ((cx + 60, 450), (cx + 72, 410)), ((cx - 50, 470), (cx - 44, 430))): p.fline([a, b], S[3], 2)
    p.fline([(cx - 86, 356), (cx - 62, 322), (cx - 34, 318)], mix(S[0], WHITE, .45), 2)
    # shirt + collar
    p.poly([(cx - 28, 318), (cx + 28, 318), (cx, 386)], SH, edge=False)
    p.poly([(cx + 6, 330), (cx + 28, 318), (cx, 386)], mix(SH, INK, .12), edge=False)
    p.poly([(cx - 28, 316), (cx - 6, 330), (cx - 16, 348)], mix(SH, WHITE, .3))
    p.poly([(cx + 28, 316), (cx + 6, 330), (cx + 16, 348)], mix(SH, INK, .15))
    if c['tie']:
        T = [hx(x) for x in c['tie']]
        p.poly([(cx - 7, 330), (cx + 7, 330), (cx + 5, 340), (cx - 5, 340)], T[2])
        p.poly([(cx - 5, 340), (cx + 5, 340), (cx + 10, 388), (cx, 398), (cx - 10, 388)], T[1])
        p.poly([(cx + 1, 342), (cx + 5, 340), (cx + 10, 388), (cx, 398)], T[2], edge=False)
        for y in range(348, 392, 9): p.fline([(cx - 6, y + 4), (cx + 6, y)], T[0], 2)
        p.fline([(cx - 4, 342), (cx - 7, 382)], T[0], 2)
    else:
        p.fline([(cx - 15, 322), (cx, 338), (cx + 15, 322)], hx('#e8c25a'), 2)
        p.ell((cx - 2.5, 336, cx + 2.5, 341), hx('#ffe08a'), edge=False); p.rect((cx - 1, 337, cx - 1, 337), WHITE)
        for y in (350, 366): p.ell((cx - 1.5, y, cx + 1.5, y + 3), mix(SH, INK, .25), edge=False)
    # lapels
    p.poly([(cx - 32, 316), (cx - 13, 346), (cx - 24, 354), (cx - 4, 404), (cx - 46, 342)], S[0])
    p.poly([(cx + 32, 316), (cx + 13, 346), (cx + 24, 354), (cx + 4, 404), (cx + 46, 342)], S[2])
    p.fline([(cx - 32, 318), (cx - 44, 342)], mix(S[0], WHITE, .5), 2)
    p.fline([(cx - 13, 348), (cx - 22, 354)], mix(S[0], WHITE, .3), 2)
    for y in (420, 446): p.ell((cx - 3, y, cx + 3, y + 6), S[3])
    if who == 'hung':  # pocket square
        p.poly([(cx - 70, 372), (cx - 50, 370), (cx - 52, 378), (cx - 68, 380)], hx('#ffb05a'))
    if c.get('accent'):
        A = hx(c['accent']); p.rect((cx + 46, 370, cx + 70, 386), INK); p.rect((cx + 47, 371, cx + 69, 385), (250, 250, 250)); p.rect((cx + 47, 371, cx + 69, 374), A)
        p.d.text((round((cx + 52) * Z), round(375 * Z)), 'HR', fill=INK)
    if who == 'binh':
        p.poly([(cx - 72, 360), (cx - 52, 360), (cx - 52, 380), (cx - 62, 386), (cx - 72, 380)], hx('#ffd34d'))
        p.poly([(cx - 66, 366), (cx - 58, 366), (cx - 58, 376), (cx - 62, 379), (cx - 66, 376)], hx('#e0a820'), edge=False)
    # ---------- neck
    p.poly([(cx - 18, 288), (cx + 18, 288), (cx + 20, 324), (cx - 20, 324)], K[1])
    p.poly([(cx - 18, 290), (cx + 18, 290), (cx + 18, 306), (cx, 310), (cx - 18, 302)], K[2], edge=False)
    p.poly([(cx + 8, 306), (cx + 18, 304), (cx + 20, 324), (cx + 12, 324)], K[2], edge=False)
    # ---------- ears
    for sx in (-1, 1):
        ex = cx + sx * 47
        p.ell((ex - 8, 230, ex + 8, 258), K[1] if sx < 0 else K[2])
        p.ell((ex - 4, 236, ex + 4, 252), K[2] if sx < 0 else K[3], edge=False)
        p.fline([(ex - sx * 2, 238), (ex + sx * 1, 250)], K[3] if sx < 0 else K[4], 2)
    # ---------- head
    hp = [(cx - 45, 208), (cx - 47, 248), (cx - 39, 277), (cx - 23, 295), (cx, 302), (cx + 23, 295), (cx + 39, 277), (cx + 47, 248), (cx + 45, 208), (cx + 31, 174), (cx, 163), (cx - 31, 174)]
    p.poly(hp, K[0])
    p.poly([(cx + 14, 298), (cx + 37, 279), (cx + 45, 250), (cx + 45, 212), (cx + 31, 198), (cx + 39, 240), (cx + 31, 277)], K[1], edge=False)
    p.poly([(cx + 26, 290), (cx + 39, 274), (cx + 43, 252), (cx + 37, 282)], K[2], edge=False)
    p.poly([(cx - 20, 294), (cx, 301), (cx + 20, 294), (cx + 10, 298), (cx - 10, 298)], K[1], edge=False)
    p.poly([(cx - 38, 268), (cx - 30, 282), (cx - 36, 276)], K[1], edge=False)
    p.fline([(cx - 43, 212), (cx - 45, 248)], mix(K[0], WHITE, .6), 2)
    # cheeks (dithered blush)
    blush = mix(K[0], hx('#ff6f7f'), .55 if expr == 'angry' else .32)
    for sx in (-1, 1):
        bx = cx + sx * 28
        for i in range(-6, 7, 2):
            for j in (0, 2): p.fine((round((bx + i) * Z) + j, round(263 * Z) + j, round((bx + i) * Z) + j + 1, round(263 * Z) + j + 1), blush)
        p.rect((bx - 5, 263.5, bx + 4, 264.5), blush)
    # nose
    p.poly([(cx + 1, 242), (cx + 7, 262), (cx + 1, 265), (cx - 3, 263)], K[1], edge=False)
    p.poly([(cx + 3, 252), (cx + 7, 262), (cx + 3, 264)], K[2], edge=False)
    p.fline([(cx - 1, 244), (cx - 2, 258)], mix(K[0], WHITE, .5), 1)
    p.rect((cx - 4, 264, cx - 3, 264), K[3]); p.rect((cx + 3, 264, cx + 4, 264), K[3])
    # ---------- eyes
    ey = 240
    for sx in (-1, 1):
        ex = cx + sx * 20
        if expr == 'smug':
            p.poly([(ex - 9, ey - 1), (ex + 8, ey - 1), (ex + 7, ey + 4), (ex - 8, ey + 4)], WHITE, edge=False)
            p.ell((ex - 4, ey - 2, ex + 4, ey + 5), hx(c['iris']), edge=False); p.rect((ex - 1, ey, ex, ey + 1), INK)
            p.fline([(ex - 10, ey - 1), (ex + 9, ey - 2)], INK, 4); p.fline([(ex - 8, ey + 5), (ex + 7, ey + 5)], K[3], 2)
        else:
            hh = 7 if expr == 'shocked' else 6
            p.poly([(ex - 9, ey), (ex - 6, ey - hh), (ex + 6, ey - hh), (ex + 9, ey), (ex + 6, ey + hh - 1), (ex - 6, ey + hh - 1)], WHITE, edge=False)
            p.poly([(ex + 2, ey - hh), (ex + 6, ey - hh), (ex + 9, ey), (ex + 6, ey + hh - 1)], hx('#e6e2f0'), edge=False)
            ir = 3 if expr == 'shocked' else 5.2; I = hx(c['iris'])
            p.ell((ex - ir, ey - ir + .5, ex + ir, ey + ir + .5), mix(I, INK, .45), edge=False)
            p.ell((ex - ir + .8, ey - ir + 1.3, ex + ir - .8, ey + ir - .3), I, edge=False)
            p.ell((ex - ir + 1.5, ey + .5, ex + ir - 1.5, ey + ir - .5), mix(I, hx('#e8b080'), .45), edge=False)
            p.ell((ex - 1.4, ey - .9, ex + 1.4, ey + 1.9), INK, edge=False)
            p.fine((round((ex - ir + 1.2) * Z), round((ey - ir + 1.5) * Z), round((ex - ir + 1.2) * Z) + 3, round((ey - ir + 1.5) * Z) + 3), WHITE)
            p.fine((round((ex + 1.6) * Z), round((ey + 1.6) * Z), round((ex + 1.6) * Z) + 1, round((ey + 1.6) * Z) + 1), WHITE)
            p.fline([(ex - 10, ey + 1), (ex - 6, ey - hh), (ex + 6, ey - hh), (ex + 10, ey - 1)], INK, 4)  # upper lash line
            p.fline([(ex - 7, ey + hh), (ex + 6, ey + hh)], K[3], 2)
            p.fline([(ex - 6, ey - hh - 3), (ex + 6, ey - hh - 3)], K[2], 2)  # lid crease
            if who == 'lan':
                p.fline([(ex + sx * 9, ey - 1), (ex + sx * 12, ey - 4)], INK, 3); p.fline([(ex + sx * 6, ey - hh), (ex + sx * 8, ey - hh - 3)], INK, 2)
        # brows (tapered)
        by = ey - 12; col = HA[2] if who != 'binh' else hx('#a4a4ac')
        if expr == 'angry': a, b = (ex - sx * 9, by + 4), (ex + sx * 9, by - 3)
        elif expr == 'nervous': a, b = (ex - sx * 9, by - 3), (ex + sx * 9, by + 2)
        elif expr == 'shocked': a, b = (ex - sx * 9, by - 5), (ex + sx * 9, by - 4)
        elif expr == 'smug': a, b = (ex - sx * 9, by - (0 if sx < 0 else 3)), (ex + sx * 9, by - (0 if sx < 0 else 2))
        else: a, b = (ex - sx * 9, by), (ex + sx * 9, by - 1)
        p.poly([a, (a[0], a[1] - 2.6), ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 2.4), (b[0], b[1] - 1), b, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + .6)], col, edge=False)
    if c['glasses']:
        for sx in (-1, 1):
            ex = cx + sx * 20
            p.d.rounded_rectangle((round((ex - 12.5) * Z), round((ey - 8.5) * Z), round((ex + 12) * Z), round((ey + 8.5) * Z)), radius=6, outline=INK, width=4)
            p.fline([(ex - 9, ey + 3), (ex - 3, ey - 6)], (255, 255, 255), 2); p.fline([(ex - 5, ey + 5), (ex - 1, ey - 1)], (230, 240, 255), 1)
        p.fline([(cx - 8, ey - 2), (cx + 8, ey - 2)], INK, 4)
        p.fline([(cx - 46, ey - 3), (cx - 33, ey - 3)], INK, 3); p.fline([(cx + 33, ey - 3), (cx + 46, ey - 3)], INK, 3)
    # ---------- mouth
    my = 279; LIP = hx(c.get('lips', '#c96a6a')); DARK = hx('#6a1a2a')
    if mouth or expr == 'shocked':
        if expr in ('angry', 'shocked'):
            p.ell((cx - 10, my - 7, cx + 10, my + 9), DARK); p.rect((cx - 7, my - 6, cx + 7, my - 4), WHITE)
            p.ell((cx - 6, my + 2, cx + 6, my + 8), hx('#e85a6e'), edge=False)
        else:
            p.ell((cx - 8, my - 3, cx + 8, my + 6), DARK); p.rect((cx - 5, my - 2.5, cx + 5, my - 1.5), WHITE)
            p.ell((cx - 4.5, my + 1.5, cx + 4.5, my + 5), hx('#e85a6e'), edge=False)
    else:
        if expr == 'smug': p.fline([(cx - 8, my + 1), (cx + 2, my + 1), (cx + 9, my - 3)], DARK, 3)
        elif expr == 'nervous':
            for i in range(-8, 8, 4): p.fline([(cx + i, my + (0 if (i // 4) % 2 else 2)), (cx + i + 4, my + (2 if (i // 4) % 2 else 0))], DARK, 3)
        elif expr == 'angry': p.fline([(cx - 9, my + 3), (cx, my - 1), (cx + 9, my + 3)], DARK, 3)
        else:
            p.poly([(cx - 8, my), (cx - 3, my - 2), (cx, my - 1), (cx + 3, my - 2), (cx + 8, my), (cx, my + 1)], LIP, edge=False)
            p.poly([(cx - 6, my + 1), (cx + 6, my + 1), (cx, my + 4)], mix(LIP, WHITE, .2), edge=False)
            p.fline([(cx - 8, my), (cx + 8, my)], DARK, 2)
            p.rect((cx - 2, my + 2, cx - 1, my + 2), mix(LIP, WHITE, .6))
    if c.get('mustache'):
        p.poly([(cx - 15, my - 6), (cx, my - 10), (cx + 15, my - 6), (cx + 13, my - 1), (cx, my - 5), (cx - 13, my - 1)], HA[1])
        for i in range(-12, 13, 4): p.fline([(cx + i, my - 7), (cx + i + 1, my - 3)], HA[2], 1)
    # ---------- hair
    if c['style'] == 'side':
        p.poly([(cx - 49, 224), (cx - 51, 190), (cx - 37, 165), (cx - 6, 152), (cx + 31, 156), (cx + 49, 175), (cx + 51, 216), (cx + 43, 200), (cx + 37, 184), (cx + 6, 190), (cx - 20, 186), (cx - 37, 196), (cx - 43, 228)], HA[1])
        p.poly([(cx - 31, 168), (cx + 10, 158), (cx + 41, 177), (cx + 8, 176), (cx - 23, 184)], HA[0], edge=False)
        p.poly([(cx + 37, 184), (cx + 49, 177), (cx + 51, 216), (cx + 45, 204)], HA[2], edge=False)
        for k in range(6): p.fline([(cx - 30 + k * 11, 168 - k * 1.5), (cx - 14 + k * 11, 184 - k * .5)], HA[2], 2)
        p.fline([(cx - 34, 170), (cx - 6, 158)], HA[3], 3); p.fline([(cx - 20, 166), (cx + 4, 160)], mix(HA[3], WHITE, .3), 2)
    elif c['style'] == 'bun':
        A = hx(c['accent'])
        p.ell((cx + 6, 130, cx + 48, 170), HA[1]); p.ell((cx + 12, 136, cx + 32, 152), HA[0], edge=False)
        for k in range(4): p.fline([(cx + 14 + k * 7, 140), (cx + 20 + k * 6, 164)], HA[2], 2)
        p.fline([(cx + 14, 140), (cx + 26, 136)], HA[3], 2)
        p.rect((cx + 8, 162, cx + 32, 169), A); p.rect((cx + 8, 162, cx + 32, 163), mix(A, WHITE, .5)); p.rect((cx + 26, 164, cx + 32, 169), mix(A, INK, .3))
        p.poly([(cx - 51, 252), (cx - 53, 200), (cx - 39, 169), (cx - 4, 156), (cx + 35, 162), (cx + 51, 190), (cx + 51, 238), (cx + 43, 210), (cx + 31, 190), (cx + 4, 184), (cx - 22, 196), (cx - 41, 218), (cx - 43, 254)], HA[1])
        p.poly([(cx - 35, 177), (cx - 2, 165), (cx + 31, 171), (cx + 2, 180), (cx - 26, 192)], HA[0], edge=False)
        for k in range(7): p.fline([(cx - 36 + k * 11, 172 - abs(k - 3)), (cx - 38 + k * 11, 186 - abs(k - 3) * 2)], HA[2], 2)
        for sx in (-1, 1): p.fline([(cx + sx * 46, 200), (cx + sx * 48, 246)], HA[2], 2)
        p.fline([(cx - 37, 179), (cx - 8, 167)], HA[3], 3); p.fline([(cx - 22, 174), (cx + 6, 168)], mix(HA[3], WHITE, .3), 2)
        for sx in (-1, 1): p.ell((cx + sx * 47 - 1.5, 257, cx + sx * 47 + 1.5, 262), hx('#ffe08a'), edge=False)
    elif c['style'] == 'cap':
        p.poly([(cx - 49, 206), (cx - 45, 172), (cx - 21, 152), (cx + 21, 152), (cx + 45, 172), (cx + 49, 206)], hx('#34506c'))
        p.poly([(cx - 40, 178), (cx - 20, 158), (cx, 156), (cx - 10, 176)], hx('#4a6a8a'), edge=False)
        p.poly([(cx - 56, 204), (cx + 56, 204), (cx + 64, 215), (cx - 42, 217)], hx('#1e2c3e'))
        p.fline([(cx - 52, 206), (cx + 54, 206)], hx('#3a5070'), 2)
        p.poly([(cx - 9, 168), (cx + 9, 168), (cx + 9, 182), (cx, 188), (cx - 9, 182)], hx('#ffd34d')); p.poly([(cx - 5, 172), (cx + 5, 172), (cx + 5, 180), (cx, 183), (cx - 5, 180)], hx('#e0a820'), edge=False)
        for sx in (-1, 1): p.poly([(cx + sx * 44, 216), (cx + sx * 49, 216), (cx + sx * 47, 238)], HA[1])
    # ---------- extras
    if expr in ('nervous', 'shocked'):
        p.poly([(cx + 53, 194), (cx + 59, 207), (cx + 53, 214), (cx + 47, 207)], hx('#8fd8ff'))
        p.rect((cx + 50, 203, cx + 51, 206), WHITE)
    if expr == 'angry':
        R = hx('#ff3b4f')
        for a, b in (((cx + 38, 148), (cx + 56, 166)), ((cx + 56, 148), (cx + 38, 166)), ((cx + 47, 144), (cx + 47, 170)), ((cx + 34, 157), (cx + 60, 157))):
            p.line([a, b], R, 3)
    return im

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for who in CAST:
        for expr in ('neutral', 'angry', 'shocked', 'nervous', 'smug'):
            for m in (0, 1): bust(who, expr, m).save(f'{out}/{who}_{expr}_{m}.png')
    print('ok', out)
