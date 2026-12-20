/**
 * PixelExplainer — the "save early vs late" explainer rebuilt as a pixel world.
 * One 216x384 raster (scaled x5 to 1080x1920) holds a painted setting per scene and two rigged
 * pixel characters (outlined like the pixelfx stock hero): walk, jump-cheer, shrug, slump, point,
 * think, wave, relax, blink and three mouths. Text, numbers and the chart stay crisp on top.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H} from './brand';
import {ExProps, C, clamp, prog, Txt, Pill, Counter, Chart, Footer, Sprite, Timeline, lanAt, hungAt} from './StickExplainer';

export const LW = 216, LH = 384, K = 5, FLOOR = 330;

// ---------------- raster ----------------
const cache = new Map<string, number>();
const rgb = (hex: string) => {
  let v = cache.get(hex); if (v !== undefined) return v;
  const n = parseInt(hex.slice(1), 16); v = (0xff << 24) | ((n & 0xff) << 16) | (n & 0xff00) | ((n >> 16) & 0xff); v >>>= 0;
  cache.set(hex, v); return v;
};
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const SS = 5, RWW = LW * SS, RHH = LH * SS;   // raster 1080x1920: one raster px per output px, finest circles, dither and outlines
export class R {
  d = new Uint32Array(RWW * RHH);
  set(X: number, Y: number, c: string, a = 1) {
    if (X < 0 || Y < 0 || X >= RWW || Y >= RHH) return;
    const i = Y * RWW + X;
    if (a >= 1) {this.d[i] = rgb(c); return;}
    const s = rgb(c), b = this.d[i];
    const mix = (sh: number) => Math.round(((s >> sh) & 255) * a + ((b >> sh) & 255) * (1 - a)) << sh;
    this.d[i] = ((0xff << 24) | mix(16) | mix(8) | mix(0)) >>> 0;
  }
  px(x: number, y: number, c: string, a = 1) {this.rect(Math.round(x), Math.round(y), 1, 1, c, a);}
  rect(x: number, y: number, w: number, h: number, c: string, a = 1) {
    const X0 = Math.round(x * SS), Y0 = Math.round(y * SS), X1 = Math.round((x + w) * SS), Y1 = Math.round((y + h) * SS);
    for (let Y = Y0; Y < Y1; Y++) for (let X = X0; X < X1; X++) this.set(X, Y, c, a);
  }
  disc(cx: number, cy: number, r: number, c: string, a = 1) {
    const R2 = r * SS + 0.5, CX = Math.round(cx * SS) + 1, CY = Math.round(cy * SS) + 1;
    for (let Y = -Math.ceil(R2); Y <= R2; Y++) for (let X = -Math.ceil(R2); X <= R2; X++) if (X * X + Y * Y <= R2 * R2) this.set(CX + X, CY + Y, c, a);
  }
  band(y0: number, y1: number, cA: string, cB: string, x0 = 0, x1 = LW) {
    const Y0 = Math.round(y0 * SS), Y1 = Math.round(y1 * SS), XA = Math.round(x0 * SS), XB = Math.round(x1 * SS);
    for (let Y = Y0; Y < Y1; Y++) {const f = ((Y - Y0) / Math.max(1, Y1 - Y0)) * 16; for (let X = XA; X < XB; X++) this.set(X, Y, f > BAYER[(Y & 3) * 4 + (X & 3)] ? cB : cA);}
  }
  line(x0: number, y0: number, x1: number, y1: number, c: string) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) this.px(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, c);
  }
}
export const rnd = (i: number) => {const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x);};

// ---------------- character rig ----------------
export type St = 'idle' | 'walk' | 'cheer' | 'shrug' | 'sad' | 'point' | 'coin' | 'think' | 'wave' | 'relax' | 'ride';
export type Face = 'smile' | 'o' | 'sad' | 'flat';
export type Who = 'lan' | 'hung' | 'dad' | 'boy' | 'girl' | 'cam';
const PALS = {
  lan: {shirt: '#3fe08f', shade: '#22a866', low: '#2f7d5b', shoe: '#ff6b8a', hair: '#4a2a1c', hl: '#7a4630'},
  hung: {shirt: '#4aa9ff', shade: '#2f74c6', low: '#2c2f4a', shoe: '#e9eefc', hair: '#1d1a26', hl: '#3d3858'},
  boy: {shirt: '#f4f6ff', shade: '#c3c9e2', low: '#2c3a6e', shoe: '#2a2236', hair: '#1d1a26', hl: '#3d3858'},
  girl: {shirt: '#f4f6ff', shade: '#c3c9e2', low: '#2c3a6e', shoe: '#ff6b8a', hair: '#3a2216', hl: '#6a4030'},
  cam: {shirt: '#ff9a3c', shade: '#d9701c', low: '#2c2f4a', shoe: '#e9eefc', hair: '#3a2418', hl: '#6a4030'},
  dad: {shirt: '#a0643a', shade: '#7a4728', low: '#3a3346', shoe: '#2a2236', hair: '#9a97a8', hl: '#d8d5e2'},
};
const SKIN = '#f3c49d', SKIN2 = '#d99c78';
export const INK = '#17121f';
class Buf {
  w = 44; h = 76; c: (string | null)[] = new Array(44 * 76).fill(null);
  px(x: number, y: number, col: string) {x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.c[y * this.w + x] = col;}
  rect(x: number, y: number, w: number, h: number, col: string) {for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, col);}
  disc(cx: number, cy: number, r: number, col: string, f?: (x: number, y: number) => boolean) {
    for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) if (x * x + y * y <= r * r + r * 0.7 && (!f || f(x, y))) this.px(cx + x, cy + y, col);
  }
  limb(x0: number, y0: number, a: number, len: number, th: number, col: string) {
    const x1 = x0 + Math.sin(a) * len, y1 = y0 + Math.cos(a) * len, n = Math.ceil(len) * 2;
    for (let i = 0; i <= n; i++) {const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n; this.rect(Math.round(x - (th - 1) / 2), Math.round(y - (th - 1) / 2), th, th, col);}
    return [x1, y1];
  }
}
export type CharOpt = {who: Who; x: number; y?: number; t: number; st: St; face?: Face; old?: boolean; flip?: boolean; hold?: 'bags' | 'tea' | null; dim?: number; sc?: number; noShadow?: boolean};
export function drawChar(r: R, o: CharOpt) {
  const P = PALS[o.who], b = new Buf(), cx = 22, fy = 72, t = o.t;
  const G = o.who === 'lan' || o.who === 'girl', B = o.who === 'hung' || o.who === 'boy' || o.who === 'cam', KID = o.who === 'boy' || o.who === 'girl';
  let jump = 0, bob = 0, headDy = 0, slump = 0;
  let hipL = -0.08, kneeL = 0, hipR = 0.08, kneeR = 0;
  let shL = -0.18, elL = -0.05, shR = 0.18, elR = 0.05;
  const breathe = Math.sin(t * 2.6) > 0.5 ? 1 : 0;
  switch (o.st) {
    case 'walk': {const p = t * 9; hipL = Math.sin(p) * 0.5; kneeL = -Math.max(0, Math.sin(p + 1.7)) * 0.8; hipR = -hipL; kneeR = -Math.max(0, Math.sin(p + 1.7 + Math.PI)) * 0.8;
      bob = Math.round(Math.abs(Math.sin(p))); shL = -0.2 - Math.sin(p) * 0.45; shR = 0.2 - Math.sin(p) * 0.45; elL = -0.3; elR = 0.3; break;}
    case 'cheer': {const w = Math.sin(t * 12) * 0.25; jump = Math.round(Math.abs(Math.sin(t * 6.5)) * 7); shL = -2.75 + w; elL = -0.15; shR = 2.75 - w; elR = 0.15;
      if (jump > 2) {kneeL = -0.7; kneeR = -0.7; hipL = -0.35; hipR = 0.35;} break;}
    case 'shrug': shL = -1.25; elL = -1.35; shR = 1.25; elR = 1.35; headDy = Math.sin(t * 3) > 0 ? 1 : 0; break;
    case 'sad': shL = -0.04; shR = 0.04; elL = 0; elR = 0; headDy = 2; slump = 1; break;
    case 'point': shR = 1.55; elR = 0; break;
    case 'coin': shR = 1.0 + Math.max(0, Math.sin(t * 3)) * 0.4; elR = 0.5; break;
    case 'think': shR = 0.35; elR = -2.65; headDy = 0; break;
    case 'wave': shR = 2.5; elR = 0.5 * Math.sin(t * 11); break;
    case 'relax': shL = -2.35; elL = -1.6; shR = 2.35; elR = 1.6; break;
    case 'ride': hipL = 1.5; kneeL = -1.5; hipR = 1.35; kneeR = -1.35; shL = 1.0; elL = 0.45; shR = 1.15; elR = 0.35; bob = Math.sin(t * 9) > 0.6 ? 1 : 0; break;
  }
  if (o.st === 'idle') bob = breathe;
  const hipY = fy - 20 + slump, shY = hipY - 15 + slump + (o.st === 'idle' ? breathe : 0), hy = shY - 9 + headDy;
  const hair = o.old ? '#b9b6c6' : P.hair, hl = o.old ? '#e4e1ec' : P.hl;
  // back hair
  if (G) b.rect(cx - 9, hy - 2, 18, shY - hy + 6, hair);
  // legs
  const leg = (sx: number, hipA: number, kneeA: number) => {
    const [kx, ky] = b.limb(cx + sx, hipY, hipA, 10, 4, G ? SKIN : P.low);
    const [fx, fy2] = b.limb(kx, ky, hipA + kneeA, 9, 4, G ? SKIN : P.low);
    b.rect(Math.round(fx) - 2 + (sx > 0 ? 1 : 0), Math.round(fy2) - 1, 5, 3, P.shoe);
  };
  leg(-3, hipL, kneeL); leg(3, hipR, kneeR);
  // torso
  b.rect(cx - 6, shY, 12, hipY - shY + 1, P.shirt); b.rect(cx + 3, shY + 1, 3, hipY - shY, P.shade);
  b.rect(cx - 2, shY, 4, 2, SKIN);
  if (KID) {b.rect(cx - 4, shY, 8, 2, '#ff3b4a'); b.rect(cx - 1, shY + 2, 2, 4, '#ff3b4a');}
  if (G) {for (let j = 0; j < 7; j++) b.rect(cx - 6 - Math.floor(j / 2), hipY - 1 + j, 12 + 2 * Math.floor(j / 2), 1, j > 4 ? P.shade : P.low);}
  else {b.rect(cx - 6, hipY - 1, 12, 2, '#5b3b22'); b.px(cx, hipY - 1, '#e8c060');}
  // arms
  const arm = (sx: number, sa: number, ea: number, back = false) => {
    const [ex, ey] = b.limb(cx + sx, shY + 2, sa, 8, 3, back ? P.shade : P.shirt);
    const [hx, hy2] = b.limb(ex, ey, sa + ea, 7, 3, SKIN);
    b.rect(Math.round(hx) - 1, Math.round(hy2) - 1, 3, 3, SKIN);
    return [hx, hy2];
  };
  const [lhx, lhy] = arm(-7, shL, elL); const [rhx, rhy] = arm(7, shR, elR);
  if (o.hold === 'bags') {b.rect(Math.round(rhx) - 3, Math.round(rhy) + 1, 7, 8, '#ff5d6c'); b.rect(Math.round(rhx) - 3, Math.round(rhy) + 1, 7, 2, '#c43b4a');
    b.rect(Math.round(lhx) - 3, Math.round(lhy) + 1, 7, 7, '#ffd34d');}
  if (o.hold === 'tea') {b.rect(Math.round(rhx) - 2, Math.round(rhy) - 7, 5, 7, '#f1e3c8'); b.rect(Math.round(rhx) - 2, Math.round(rhy) - 4, 5, 3, '#a06a3c'); b.rect(Math.round(rhx), Math.round(rhy) - 10, 1, 3, '#ff6b8a');}
  // head
  b.disc(cx, hy, 8, SKIN); b.rect(cx + 4, hy + 2, 3, 4, SKIN2);
  // hair front
  b.disc(cx, hy - 1, 9, hair, (x, y) => y < -2 || (Math.abs(x) >= 8 && y < 2));
  if (B) {b.px(cx - 4, hy - 11, hair); b.px(cx - 3, hy - 11, hair); b.px(cx + 1, hy - 12, hair); b.px(cx + 2, hy - 11, hair); b.px(cx + 5, hy - 10, hair);
    b.rect(cx - 7, hy - 3, 9, 1, hair);}
  else if (G) {b.rect(cx - 7, hy - 3, 6, 2, hair); b.rect(cx + 2, hy - 3, 5, 1, hair); b.rect(cx + 4, hy - 7, 3, 3, '#ff6b8a');}
  else {b.rect(cx - 8, hy - 3, 5, 1, hair); b.rect(cx - 2, hy - 9, 1, 3, '#7d7a8c');}
  b.rect(cx - 4, hy - 8, 3, 1, hl); b.px(cx - 5, hy - 7, hl);
  // face
  const blink = (t + (G ? 0 : 1.3)) % 3.4 < 0.13;
  for (const ex of [cx - 4, cx + 2]) {if (blink) b.rect(ex, hy + 2, 2, 1, INK); else {b.rect(ex, hy, 2, 3, INK); b.px(ex, hy, '#ffffff');}}
  const f = o.face ?? 'smile', my = hy + 5;
  if (f === 'smile') {b.px(cx - 2, my, INK); b.rect(cx - 1, my + 1, 3, 1, INK); b.px(cx + 2, my, INK);}
  if (f === 'o') {b.rect(cx - 1, my, 2, 3, '#7a2333');}
  if (f === 'sad') {b.px(cx - 2, my + 1, INK); b.rect(cx - 1, my, 3, 1, INK); b.px(cx + 2, my + 1, INK);}
  if (f === 'flat') b.rect(cx - 1, my + 1, 3, 1, INK);
  if (o.who === 'dad') {b.rect(cx - 3, hy + 4, 7, 1, '#6b6878'); b.px(cx - 3, hy + 5, '#6b6878'); b.px(cx + 3, hy + 5, '#6b6878'); b.rect(cx - 5, hy - 1, 4, 1, INK); b.rect(cx + 1, hy - 1, 4, 1, INK);}
  if (G || (f === 'smile' && o.who !== 'dad')) {b.px(cx - 6, hy + 4, '#ff8fa8'); b.px(cx + 5, hy + 4, '#ff8fa8');}
  const sc = o.sc ?? 1, gy = o.y ?? FLOOR;
  const sw = Math.max(5, 11 - jump) * sc;          // shadow
  if (!o.noShadow) r.rect(o.x - sw, gy + 1, sw * 2, 1, '#000000', 0.35);
  // EPX three times (8x) for round curves, resample to the raster size, then draw a thin outline
  const epx = (src: (string | null)[], w: number, h: number) => {
    const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? null : src[y * w + x]);
    const W2 = w * 2, up: (string | null)[] = new Array(W2 * h * 2).fill(null);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const P = at(x, y), A = at(x, y - 1), B = at(x + 1, y), Cc = at(x - 1, y), D = at(x, y + 1);
      up[2 * y * W2 + 2 * x] = Cc === A && Cc !== D && A !== B ? A : P;
      up[2 * y * W2 + 2 * x + 1] = A === B && A !== Cc && B !== D ? B : P;
      up[(2 * y + 1) * W2 + 2 * x] = D === Cc && D !== B && Cc !== A ? Cc : P;
      up[(2 * y + 1) * W2 + 2 * x + 1] = B === D && B !== A && D !== Cc ? D : P;
    }
    return up;
  };
  const W4 = b.w * 8, H4 = b.h * 8, up4 = epx(epx(epx(b.c, b.w, b.h), b.w * 2, b.h * 2), b.w * 4, b.h * 4);   // 8x, fill only
  const k = SS * sc, TW = Math.round(b.w * k), TH = Math.round(b.h * k), ratio = W4 / TW;
  const X0 = Math.round(o.x * SS - cx * k), Y0 = Math.round(gy * SS - (fy + jump + bob) * k), a = o.dim ?? 1;
  const img: (string | null)[] = new Array(TW * TH).fill(null);
  for (let y = 0; y < TH; y++) {const sy = Math.min(H4 - 1, Math.floor((y + 0.5) * ratio));
    for (let x = 0; x < TW; x++) img[y * TW + x] = up4[sy * W4 + Math.min(W4 - 1, Math.floor((x + 0.5) * ratio))];}
  const OL = Math.max(2, Math.round(k * 0.45));                // thin, even outline drawn at output resolution
  for (let y = -OL; y < TH + OL; y++) for (let x = -OL; x < TW + OL; x++) {
    let c = x >= 0 && y >= 0 && x < TW && y < TH ? img[y * TW + x] : null;
    if (!c) {let hit = false;
      for (let j = -OL; j <= OL && !hit; j++) {const yy = y + j; if (yy < 0 || yy >= TH) continue;
        for (let i = -OL; i <= OL; i++) {const xx = x + i; if (xx >= 0 && xx < TW && i * i + j * j <= OL * OL + 1 && img[yy * TW + xx]) {hit = true; break;}}}
      if (hit) c = INK;}
    if (c) r.set(X0 + (o.flip ? TW - 1 - x : x), Y0 + y, c, a);}
}

// ---------------- props ----------------
export function piggy(r: R, x: number, y: number) {
  const rows = ['....kkkkkkkk....', '...kPPPkkPPPk.kk', '..kPPPPPPPPPPkPk', '.kPPPPPPPPPPPPPk', 'kPPPPPPPPPPPeRPk', 'kPPPPPPPPPPPPRRk', 'kPPWPPPPPPPPPPkk', '.kPPPPPPPPPPPPk.', '..kPPkkkkkkPPk..', '..kPPk....kPPk..', '..kkkk....kkkk..'];
  const pal: Record<string, string> = {k: INK, P: '#ff8fb3', e: INK, R: '#e0567f', W: '#ffd1e0'};
  rows.forEach((row, j) => [...row].forEach((c, i) => {if (c !== '.') r.px(x - 8 + i, y - 11 + j, pal[c]);}));
}
export function stars(r: R, t: number, n = 60, ymax = 200) {for (let i = 0; i < n; i++) {const tw = Math.sin(t * 2 + i) > 0.3; r.px(Math.floor(rnd(i) * LW), Math.floor(rnd(i + 50) * ymax), tw ? '#e8f0ff' : '#7f8fc0');}}
export function skyline(r: R, base: number, col: string, lit: string, seed: number, hmin = 30, hmax = 90, litP = 0.35, xa = 0, xb = LW) {
  const r0 = r; r = {rect: (x: number, y: number, w: number, h: number, c: string) => {const x0 = Math.max(x, xa), x1 = Math.min(x + w, xb); if (x1 > x0) r0.rect(x0, y, x1 - x0, h, c);}} as any;
  let x = xa - 4, i = 0;
  while (x < xb) {const w = 14 + Math.floor(rnd(seed + i) * 16), h = hmin + Math.floor(rnd(seed + i + 9) * (hmax - hmin));
    r.rect(x, base - h, w, h, col);
    for (let yy = base - h + 4; yy < base - 4; yy += 6) for (let xx = x + 3; xx < x + w - 3; xx += 5) if (rnd(seed * 3 + xx * 7 + yy) < litP) r.rect(xx, yy, 2, 3, lit);
    x += w + 1; i++;}
}
export function floorTiles(r: R, y: number, a: string, b2: string) {r.rect(0, y, LW, LH - y, a); for (let yy = y; yy < LH; yy += 6) for (let xx = (yy / 6) % 2 ? 0 : 12; xx < LW; xx += 24) r.rect(xx, yy, 12, 6, b2);}
export function coinStack(r: R, x: number, base: number, h: number) {
  for (let j = 0; j < h; j += 3) {const y = base - j; r.rect(x - 9, y - 2, 18, 3, '#e6a82e'); r.rect(x - 9, y - 2, 18, 1, '#ffe08a'); r.px(x - 10, y - 1, INK); r.px(x + 9, y - 1, INK);}
  if (h > 0) {r.rect(x - 9, base - h - 3, 18, 2, '#fff0b0');}
}

// ---------------- settings, one per scene ----------------
export function street(r: R, t: number) {r.band(0, 230, '#1b1745', '#6b3a6e'); r.band(230, 300, '#6b3a6e', '#e07a5f'); stars(r, t, 40, 150);
  r.disc(188, 22, 9, '#ffe9b0'); skyline(r, 300, '#2a1f4d', '#ffcf6a', 3, 40, 140, 0.4); skyline(r, 312, '#1d1638', '#ffd76a', 9, 20, 70, 0.25);
  floorTiles(r, 312, '#3a3550', '#433d5c'); r.rect(0, FLOOR + 2, LW, 2, '#5a5478');
  for (const lx of [24, 192]) {r.rect(lx, 250, 2, 80, '#2a2540'); r.rect(lx - 4, 246, 10, 4, '#2a2540'); r.disc(lx + 1, 252, 6, '#ffd76a', 0.25); r.rect(lx - 2, 250, 6, 2, '#fff3c4');}}
export function room(r: R, t: number) {r.rect(0, 0, LW, LH, '#3b3a6b'); r.band(0, 200, '#2c2b55', '#3b3a6b');
  for (let x = 0; x < LW; x += 12) r.rect(x, 0, 1, 270, '#35346280');
  r.rect(120, 150, 80, 70, INK); r.band(152, 218, '#0f1a44', '#26326e', 122, 198);
  skyline(r, 218, '#1a2350', '#ffd76a', 21, 14, 40, 0.4, 122, 198); for (let y = 0; y < LH; y++) {if (y >= 218) break;} r.rect(120, 150, 80, 2, '#8a6a4a'); r.rect(120, 184, 80, 2, '#8a6a4a'); r.rect(159, 150, 2, 70, '#8a6a4a');
  r.rect(0, 270, LW, LH - 270, '#6a4a34'); for (let y = 270; y < LH; y += 7) r.rect(0, y, LW, 1, '#5a3d2a');
  r.rect(0, 266, LW, 4, '#2a2540');
  r.rect(22, 150, 34, 40, '#f4efe2'); r.rect(22, 150, 34, 9, '#ff5d6c'); // calendar
  r.rect(130, 262, 74, 6, '#8a5a32'); r.rect(134, 268, 4, 62, '#5b3b22'); r.rect(196, 268, 4, 62, '#5b3b22'); // desk
  r.rect(150, 246, 28, 16, '#2f3650'); r.rect(152, 248, 24, 12, '#6fd3ff'); r.rect(146, 261, 36, 2, '#c7cbe0');
  r.rect(188, 240, 3, 22, '#2a2540'); r.rect(183, 236, 12, 5, '#ffd34d'); r.disc(189, 250, 12, '#ffd76a', 0.08);
  r.rect(60, 300, 26, 30, '#8a5a32'); r.rect(58, 296, 30, 5, '#a8724a');}
export function cafe(r: R, t: number) {r.rect(0, 0, LW, LH, '#2a1d3a'); r.band(0, 160, '#1e1530', '#2a1d3a');
  r.rect(16, 40, 184, 70, INK); r.rect(18, 42, 180, 66, '#3a2a55');
  const glow = Math.sin(t * 5) > -0.6 ? 1 : 0.5; r.rect(30, 52, 156, 3, '#ff5dd8', glow); r.rect(30, 95, 156, 3, '#5df0ff', glow);
  r.rect(0, 250, LW, 80, '#5a3d2a'); r.rect(0, 246, LW, 6, '#a8724a'); r.rect(0, 252, LW, 2, '#7a5236');
  for (let i = 0; i < 5; i++) {r.rect(20 + i * 40, 200, 14, 46, '#2f3650'); r.rect(22 + i * 40, 206, 10, 8, ['#ff5d6c', '#ffd34d', '#5df0ff', '#3fe08f', '#ff8fb3'][i]);}
  for (const [x, c] of [[30, '#ff5d6c'], [52, '#ffd34d'], [176, '#5df0ff']] as const) {r.rect(x, 310, 14, 20, c); r.rect(x + 3, 305, 8, 6, INK); r.rect(x + 4, 306, 6, 4, c);}
  floorTiles(r, FLOOR + 1, '#3b2a2a', '#4a3434');}
export function bank(r: R, t: number) {r.rect(0, 0, LW, LH, '#e9e2cf'); r.band(0, 120, '#d6ccb0', '#e9e2cf');
  r.rect(0, 116, LW, 8, '#b79b62'); for (const x of [10, 60, 140, 190]) {r.rect(x, 124, 16, 160, '#f7f2e4'); r.rect(x + 12, 124, 4, 160, '#d9cfb3'); r.rect(x - 3, 120, 22, 6, '#c9b37a'); r.rect(x - 3, 280, 22, 6, '#c9b37a');}
  r.disc(108, 200, 36, '#9aa3b5'); r.disc(108, 200, 30, '#c3cad8'); r.disc(108, 200, 8, '#6c7488');
  for (let i = 0; i < 6; i++) {const a = (i / 6) * Math.PI * 2 + t * 0.6; r.line(108, 200, 108 + Math.cos(a) * 26, 200 + Math.sin(a) * 26, '#6c7488');}
  r.rect(0, 286, LW, 44, '#7a5a3a'); r.rect(0, 284, LW, 4, '#b79b62');
  floorTiles(r, FLOOR + 1, '#b8ad92', '#c9bea2');}
export function vault(r: R, t: number) {r.rect(0, 0, LW, LH, '#2b2f45'); for (let y = 0; y < 300; y += 10) for (let x = (y / 10) % 2 ? 0 : 10; x < LW; x += 20) r.rect(x, y, 19, 9, '#32374f');
  r.band(0, 80, '#1d2033', '#2b2f45'); floorTiles(r, FLOOR + 1, '#23263a', '#292d44');
  for (let i = 0; i < 4; i++) {const x = 14 + i * 56; r.rect(x, 300, 22, 30, '#3a3f5a'); r.rect(x + 2, 296, 18, 5, '#e6a82e');}}
export function billboard(r: R, t: number) {r.band(0, 300, '#070d26', '#1a2556'); stars(r, t, 70, 90);
  skyline(r, FLOOR, '#121a3e', '#ffd76a', 31, 60, 230, 0.28);
  r.rect(14, 92, 188, 178, INK); r.rect(16, 94, 184, 174, '#2d3a6e'); r.rect(20, 98, 176, 166, '#0b1230');
  for (let y = 98; y < 264; y += 3) r.rect(20, y, 176, 1, '#0e1638');
  r.rect(60, 270, 6, 60, '#2a2f4a'); r.rect(150, 270, 6, 60, '#2a2f4a');
  floorTiles(r, FLOOR + 1, '#1a2040', '#20284c');}
export function beach(r: R, t: number) {r.band(0, 120, '#3a2a6e', '#ff7a6b'); r.band(120, 230, '#ff7a6b', '#ffcf7a');
  r.disc(108, 230, 26, '#fff0b0'); r.rect(0, 230, LW, 60, '#2a6fa0'); r.band(230, 290, '#3b7fc0', '#1f4f80');
  for (let i = 0; i < 14; i++) {const y = 236 + i * 4, w = 30 - i; r.rect(108 - w / 2 + Math.sin(t * 2 + i) * 3, y, w, 1, '#fff0b0');}
  r.band(290, LH, '#f2d39a', '#e2b874');
  r.rect(176, 200, 5, 100, '#7a5236'); for (let i = 0; i < 5; i++) {const a = -2.4 + i * 0.6 + Math.sin(t) * 0.05; r.line(178, 200, 178 + Math.cos(a) * 26, 200 + Math.sin(a) * 14 + 8, '#2f8f4a');}
  r.rect(30, 318, 34, 3, '#ff5d6c'); r.line(30, 318, 22, 330, '#7a5236'); r.line(64, 318, 70, 330, '#7a5236');}
export function sunrise(r: R, t: number) {r.band(0, 160, '#7fc8ff', '#ffd6a6'); r.band(160, 280, '#ffd6a6', '#ffb27a'); r.disc(60, 250, 22, '#fff4c4');
  skyline(r, 300, '#7d6a9a', '#ffe6a0', 41, 40, 120, 0.05); skyline(r, 312, '#5d4f7a', '#ffe6a0', 47, 20, 70, 0.03);
  floorTiles(r, 312, '#9a8fb0', '#a79cbd'); r.rect(0, FLOOR + 2, LW, 2, '#7d7298');
  r.rect(130, 312, 56, 4, '#8a5a32'); r.rect(134, 316, 3, 14, '#5b3b22'); r.rect(180, 316, 3, 14, '#5b3b22');
  r.rect(30, 240, 6, 90, '#6a4a34'); r.disc(33, 228, 20, '#3fa060'); r.disc(24, 238, 12, '#4fb872'); r.disc(44, 236, 12, '#2f8f4a');}
export function night(r: R, t: number) {r.band(0, LH, '#050a1c', '#121c44'); stars(r, t, 110, 384); r.disc(160, 80, 12, '#fff4d0'); r.disc(165, 76, 10, '#121c44');}

// ---------------- world per scene ----------------
function paint(r: R, k: number, t: number, inEnd: boolean, et: number) {
  if (inEnd) {night(r, et); return;}
  const walkTo = (a: number, b: number, d = 1.4) => interpolate(t, [0, d], [a, b], clamp);
  switch (k) {
    case 0: {street(r, t); const w = t < 1.5;
      drawChar(r, {who: 'lan', x: walkTo(-20, 78), t, st: w ? 'walk' : 'idle', face: t > 3 && t < 4.8 ? 'o' : 'smile'});
      drawChar(r, {who: 'hung', x: walkTo(240, 140), t, st: w ? 'walk' : t > 3 && t < 4.8 ? 'shrug' : 'idle', face: t > 3 && t < 4.8 ? 'o' : 'smile', flip: true}); break;}
    case 1: {room(r, t); piggy(r, 74, 296);
      const st: St = t < 1.6 ? 'walk' : t < 4.6 ? 'coin' : 'cheer';
      drawChar(r, {who: 'lan', x: interpolate(t, [0, 1.6], [-20, 52], clamp), t, st, face: 'smile'}); break;}
    case 2: {cafe(r, t);
      const st: St = t < 1.5 ? 'walk' : t < 5.4 ? 'shrug' : 'think';
      drawChar(r, {who: 'hung', x: interpolate(t, [0, 1.5], [240, 120], clamp), t, st, face: t < 5.4 ? 'smile' : 'flat', flip: true, hold: t < 2.6 || t > 5.4 ? 'bags' : null}); break;}
    case 3: {bank(r, t);
      drawChar(r, {who: 'lan', x: 62, t, st: t > 1.2 ? 'point' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: 156, t, st: t > 2.6 ? 'think' : 'idle', face: 'flat', flip: true}); break;}
    case 4: {vault(r, t);
      const hl = 150 * (1.08 / 1.44) * prog(t, 1.2, 1.2), hh = 150 * prog(t, 3.4, 1.2);
      coinStack(r, 64, 300, Math.round(hl)); coinStack(r, 152, 300, Math.round(hh));
      drawChar(r, {who: 'lan', x: 30, t, st: 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: 188, t, st: t > 5.4 ? 'shrug' : 'idle', face: t > 5.4 ? 'o' : 'smile', flip: true}); break;}
    case 5: {billboard(r, t);
      drawChar(r, {who: 'lan', x: 70, t, st: t > 4.5 ? 'cheer' : 'think', face: 'smile'});
      drawChar(r, {who: 'hung', x: 148, t, st: 'idle', face: 'flat', flip: true}); break;}
    case 6: {billboard(r, t);
      drawChar(r, {who: 'lan', x: 70, t, st: t > 3.4 ? 'cheer' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: 148, t, st: t > 1.6 && t < 3.4 ? 'point' : 'idle', face: t > 3.6 ? 'o' : 'flat', flip: true}); break;}
    case 7: {beach(r, t);
      drawChar(r, {who: 'lan', x: 48, t, st: t < 4 ? 'relax' : 'cheer', face: 'smile', old: true});
      drawChar(r, {who: 'hung', x: 140, t, st: t < 4 ? 'sad' : 'think', face: t < 4 ? 'sad' : 'flat', old: true, flip: true}); break;}
    case 8: {sunrise(r, t); piggy(r, 158, 312);
      drawChar(r, {who: 'lan', x: 40, t, st: t > 4 ? 'wave' : 'idle', face: 'smile'});
      drawChar(r, {who: 'hung', x: interpolate(t, [0.6, 2], [90, 134], clamp), t, st: t < 0.6 ? 'idle' : t < 2 ? 'walk' : t < 4.4 ? 'coin' : 'cheer', face: 'smile'}); break;}
  }
}

const World: React.FC<{k: number; t: number; inEnd: boolean; et: number}> = ({k, t, inEnd, et}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return; const ctx = cv.getContext('2d')!;
    const r = new R(); paint(r, k, t, inEnd, et);
    const img = new ImageData(new Uint8ClampedArray(r.d.buffer), RWW, RHH); ctx.putImageData(img, 0, 0);
  }, [k, t, inEnd, et]);
  return <canvas ref={ref} width={RWW} height={RHH} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'}} />;
};

// ---------------- crisp overlays ----------------
const L = (v: number) => v * K;
const Overlay: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.3} y={300} size={96} color={C.lan}>TIẾT KIỆM SỚM</Txt>
      <Txt t={t} at={0.9} y={410} size={60} color={C.ink}>vs</Txt>
      <Txt t={t} at={1.4} y={520} size={96} color={C.hung}>TIẾT KIỆM MUỘN</Txt>
      <Txt t={t} at={3.0} x={L(78) + Math.sin(t * 4) * 6} y={L(232)} size={110} color={C.gold}>?</Txt>
      <Txt t={t} at={3.3} x={L(140) + Math.cos(t * 4) * 6} y={L(232)} size={110} color={C.gold}>?</Txt>
      <Pill t={t} at={4.6} x={W / 2} y={680} color={C.gold} dark text="Ai giàu hơn ở tuổi 55?" />
    </>);
    case 1: return (<>
      <Pill t={t} at={0.4} x={W / 2} y={240} color={C.lan} dark text="LAN · 25 TUỔI" size={58} />
      <Txt t={t} at={0.6} x={L(39)} y={L(173)} size={64} color="#17121f">25</Txt>
      <Timeline t={t} at={3.2} y={480} showHung={false} hungAt={99} />
      <Sprite name="coin-drop" t={t} at={2.0} x={L(74)} y={L(272)} scale={3} loop />
      <Pill t={t} at={2.4} x={L(74)} y={L(250)} color={C.gold} dark text="3 TRIỆU / THÁNG" size={42} />
    </>);
    case 2: return (<>
      <Pill t={t} at={0.4} x={W / 2} y={240} color={C.hung} text="HÙNG · 35 TUỔI" size={58} />
      <Txt t={t} at={0.2} y={L(76)} size={64} color="#ffffff">SALE · CAFÉ · SHOP</Txt>
      <Timeline t={t} at={0} y={680} showHung hungAt={5.6} />
      {t > 2.6 && t < 5.4 && <Pill t={t} at={2.6} x={L(120)} y={L(232)} color="#ffffff" dark text="Xài trước đã! 😎" size={44} />}
      <Pill t={t} at={5.6} x={W / 2} y={L(232)} color={C.gold} dark text="35 tuổi: 6 TRIỆU / THÁNG" size={44} />
      <Txt t={t} at={6.2} x={930} y={L(212)} size={80} color={C.red}>×2</Txt>
    </>);
    case 3: return (<>
      <Txt t={t} at={0.1} y={L(30)} size={62} color="#5b3b22">NGÂN HÀNG</Txt>
      <Txt t={t} at={0.2} y={L(70)} size={52} color="#3a2a55">Giả sử cả hai đều gửi</Txt>
      <Txt t={t} at={0.8} y={L(200)} size={170} color="#7a3b10">6%</Txt>
      <Pill t={t} at={1.4} x={W / 2} y={L(250)} color="#2c2f4a" text="mỗi năm · lãi nhập gốc hằng tháng" size={40} />
    </>);
    case 4: {
      const yl = L(300 - 150 * (1.08 / 1.44) - 14), yh = L(300 - 150 - 14);
      return (<>
        <Txt t={t} at={0.2} y={300} size={72}>TIỀN GỐC BỎ RA</Txt>
        <Counter t={t} at={1.2} to={1.08e9} x={L(64)} y={yl} color={C.lan} size={52} />
        <Counter t={t} at={3.4} to={1.44e9} x={L(152)} y={yh} color={C.hung} size={52} />
        <Pill t={t} at={5.4} x={L(152)} y={yh - 90} color={C.red} text="+360 TRIỆU" size={44} />
      </>);
    }
    case 5: return (<>
      <Txt t={t} at={0.2} y={L(74)} size={60}>SỐ DƯ THEO TUỔI</Txt>
      <Chart t={t} from={25} to={35} at={0.4} dur={3} />
      <Pill t={t} at={0.4} x={W / 2} y={L(110)} color="#24366e" text="Năm 35 tuổi" size={40} />
      <Counter t={t} at={2.4} dur={1.2} to={lanAt(35)} x={420} y={980} color={C.lan} size={64} />
      <Txt t={t} at={2.6} x={420} y={1050} size={36} color={C.lan}>sổ của Lan</Txt>
      <Pill t={t} at={4.6} x={W / 2} y={230} color={C.gold} dark text="Tiền bắt đầu đẻ ra tiền 💰" size={42} />
    </>);
    case 6: return (<>
      <Txt t={t} at={0} y={L(74)} size={60}>SỐ DƯ THEO TUỔI</Txt>
      <Pill t={t} at={0} x={W / 2} y={L(110)} color="#24366e" text="Năm 55 tuổi" size={40} />
      <Chart t={t} from={35} to={55} at={0} dur={3.2} />
      <Counter t={t} at={1.4} dur={1.4} to={hungAt(55)} x={760} y={820} color={C.hung} size={60} />
      <Counter t={t} at={3.4} dur={1.2} to={lanAt(55)} x={760} y={640} color={C.lan} size={72} />
      <Sprite name="confetti" t={t} at={4.4} x={L(70)} y={L(270)} scale={4} />
    </>);
    case 7: return (<>
      <Pill t={t} at={0.2} x={W / 2} y={200} color="#3a2a6e" text="55 TUỔI" size={44} />
      <Txt t={t} at={0.4} y={320} size={50} color="#ffffff">Lan góp ÍT hơn 360 triệu…</Txt>
      <Txt t={t} at={1.2} y={460} size={140} color={C.lan}>+241 TRIỆU</Txt>
      <Txt t={t} at={1.6} y={570} size={46}>nhiều hơn Hùng</Txt>
      <Pill t={t} at={4.2} x={W / 2} y={720} color={C.gold} dark text="BÍ MẬT = THỜI GIAN ⏳" size={56} />
      <Txt t={t} at={6.6} y={L(210)} size={54} color="#ffffff">10 năm đi trước</Txt>
      <Pill t={t} at={7.2} x={W / 2} y={L(228)} color="#3a2a6e" text="= 10 năm lãi chồng lãi" size={50} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.4} y={330} size={60} color="#3a2a55">Đừng chờ lương cao hơn</Txt>
      <Txt t={t} at={3.0} y={470} size={96} color="#1f8a55">BẮT ĐẦU</Txt>
      <Txt t={t} at={3.4} y={590} size={96} color="#1f8a55">TỪ HÔM NAY</Txt>
      <Txt t={t} at={4.6} y={700} size={44} color="#3a2a55">dù chỉ là một khoản nhỏ</Txt>
      <Sprite name="coin-drop" t={t} at={2.2} x={L(158)} y={L(288)} scale={3} loop />
    </>);
    default: return null;
  }
};

export const PixelExplainer: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart, et = t - p.endStart;
  const local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart;
  // pixel iris wipe between scenes
  const wipe = Math.min(interpolate(local, [0, 0.25], [0, 1], clamp), interpolate(t, [next - 0.22, next], [1, 0], clamp));
  const rad = inEnd ? 2000 : wipe * 1300;
  return (
    <AbsoluteFill style={{background: '#050a1c'}}>
      <AbsoluteFill style={{clipPath: `circle(${rad}px at 50% 55%)`}}>
        <World k={k} t={local} inEnd={inEnd} et={et} />
        {!inEnd && <Overlay k={k} t={local} />}
      </AbsoluteFill>
      {inEnd && (<AbsoluteFill>
        <Txt t={et} at={0.2} y={700} size={100} color={C.lan}>TIẾT KIỆM SỚM</Txt>
        <Txt t={et} at={0.7} y={830} size={72} color={C.gold}>= LÃI CHỒNG LÃI</Txt>
        <Sprite name="confetti" t={et} at={0.6} x={W / 2} y={1350} scale={5} />
      </AbsoluteFill>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, height: 110, background: 'linear-gradient(180deg, rgba(5,10,28,0) 0%, rgba(5,10,28,.6) 40%)'}} />
      <Footer />
    </AbsoluteFill>
  );
};
