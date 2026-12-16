/**
 * PixelfxSkit — a dialogue skit whose cast is pixelfx's stock HERO (src/core/actor.js, MIT) recoloured per role
 * and drawn at 2x (24 x 38, the size pixelfx's status effects are made for). Emotions are pixelfx sprite sheets
 * (status/confused, stunned, charmed, rage; explosions/cartoon-pow; spawn/coin-drop, poof) blitted into the same
 * 180 x 320 raster, so characters and effects share one pixel grid (x6 to 1080 x 1920).
 * Overlays: title card, a meter that moves after each line, captions with the speaker's name, a typing bubble.
 */
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';

const RW = 270, RH = 480, K = 4, FLOOR = 396, DESK_Y = 318, FXS = 2;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const pop = (t: number, a: number) => (t < a ? 0 : spring({frame: (t - a) * FPS, fps: FPS, config: {damping: 11, stiffness: 160}}));

// ---------------- pixelfx stock hero (src/core/actor.js) + role variants ----------------
const HERO = [
  '....kkkkk...', '..kkhhhhhk..', '.khhhhhhhhk.', '.khhhhhhhhhk', '.khhssssshhk', '.khsessesshk', '.khsessesshk',
  '..ksssssssk.', '...kkSSSkk..', '..kttttttk..', '.kttTttTttk.', '.ksttTTttsk.', '.kstttttttk.', '..kbbbbbbk..',
  '..kppkkppk..', '..kppk.kppk.', '..kppk.kppk.', '..koook.kook', '..kkkkk.kkkk',
];
const variant = (rows: Record<number, string>) => HERO.map((r, i) => rows[i] ?? r);
export const ROLES: Record<string, {rows: string[]; pal: Record<string, string>; mouth: string}> = {
  boss: {rows: variant({5: '.khkwGkwGkhk', 6: '.khskkskkshk'}), mouth: '#7a2f2a',
    pal: {k: '#17121f', h: '#1c1b24', s: '#f3c49d', S: '#ffffff', e: '#17121f', t: '#2b2d3a', T: '#2b2d3a', b: '#0e0d12', p: '#2b2d3a', o: '#0e0d12', G: '#2a3350', w: '#9fd8ff'}},
  hr: {rows: variant({0: '...rkkkkkr..', 7: '.khsssssshk.', 8: '.khhkSSSkhhk'}), mouth: '#d6406a',
    pal: {k: '#17121f', h: '#6b3524', s: '#f3c49d', S: '#d99c78', e: '#17121f', t: '#ff8fb1', T: '#ffffff', b: '#3a3346', p: '#3a3346', o: '#5a2a3a', r: '#ff4d7a'}},
  kid: {rows: variant({0: '...kkkkkk...', 1: '..kcccccck..', 2: '.kccccccccck', 3: 'kcckhhhhhhhk'}).filter((_, i) => i !== 15), mouth: '#7a2f2a',
    pal: {k: '#17121f', h: '#ff8a2a', c: '#e0303f', s: '#f3c49d', S: '#d99c78', e: '#17121f', t: '#7b5cff', T: '#ffffff', b: '#5b4ccf', p: '#3a5a9a', o: '#ffffff'}},
  heir: {rows: variant({3: '.kGGGkkGGGhk'}), mouth: '#7a2f2a',
    pal: {k: '#17121f', h: '#15131c', s: '#f3c49d', S: '#d99c78', e: '#17121f', t: '#f4f1ea', T: '#f4f1ea', b: '#c9a24a', p: '#d9d2c2', o: '#7a4a2c', G: '#2a2440'}},
  hero: {rows: HERO, mouth: '#7a2f2a',
    pal: {k: '#17121f', h: '#7a4128', s: '#f3c49d', S: '#c98b6c', e: '#17121f', t: '#5f6f94', T: '#46536f', b: '#8a5a32', p: '#38334a', o: '#6a4030'}},
};

// ---------------- pixelfx sheets ----------------
type Sheet = {file: string; fw: number; fh: number; px: number; py: number; cols: number; n: number; loop: boolean};
const SHEETS: Record<string, Sheet> = {
  confused: {file: 'confused', fw: 60, fh: 78, px: 30, py: 70, cols: 10, n: 72, loop: true},
  stunned: {file: 'stunned', fw: 60, fh: 64, px: 30, py: 56, cols: 8, n: 60, loop: true},
  charmed: {file: 'charmed', fw: 60, fh: 76, px: 30, py: 68, cols: 10, n: 72, loop: true},
  rage: {file: 'rage', fw: 80, fh: 80, px: 40, py: 70, cols: 6, n: 36, loop: true},
  pow: {file: 'cartoon-pow', fw: 184, fh: 144, px: 92, py: 72, cols: 6, n: 33, loop: false},
  coins: {file: 'coin-drop', fw: 160, fh: 88, px: 80, py: 78, cols: 8, n: 91, loop: false},
  poof: {file: 'poof', fw: 112, fh: 92, px: 56, py: 80, cols: 7, n: 49, loop: false},
};
const IMGS: Record<string, HTMLImageElement> = {};
const useSheets = () => {
  const [ready, setReady] = useState(Object.keys(IMGS).length === Object.keys(SHEETS).length);
  const [h] = useState(() => (ready ? null : delayRender('pixelfx sheets')));
  useEffect(() => {
    if (ready) return;
    Promise.all(Object.values(SHEETS).map((s) => new Promise<void>((res) => {
      const im = new Image(); im.onload = () => {IMGS[s.file] = im; res();}; im.onerror = () => res(); im.src = staticFile(`fx/pixel/${s.file}.png`);
    }))).then(() => {setReady(true); if (h !== null) continueRender(h);});
  }, []);
  return ready;
};

// ---------------- props ----------------
export type SkitLine = {who: string; text: string; start: number; dur: number; meter?: number; fx?: {on: string; name: string}};
export type FxSkitProps = {
  title: string; meterLabel: string; meter0: number; names: Record<string, string>; pos: Record<string, number>;
  behindDesk?: string[]; set?: string; lines: SkitLine[]; endAt: number; total: number; endTop: string; endBig: string;
};
export const fxSkitDuration = (p: FxSkitProps) => Math.ceil(p.total * FPS);

// ---------------- raster ----------------
const hexRGB = (c: string) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const rnd = (i: number) => {const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x);};
class Ras {
  img = new ImageData(RW, RH);
  px(x: number, y: number, c: string, a = 1) {x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= RW || y >= RH) return;
    const [r, g, b] = hexRGB(c), i = (y * RW + x) * 4, d = this.img.data;
    d[i] = d[i] * (1 - a) + r * a; d[i + 1] = d[i + 1] * (1 - a) + g * a; d[i + 2] = d[i + 2] * (1 - a) + b * a; d[i + 3] = 255;}
  rect(x: number, y: number, w: number, h: number, c: string, a = 1) {for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c, a);}
  disc(cx: number, cy: number, r: number, c: string, a = 1) {for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) this.px(cx + x, cy + y, c, a);}
  ell(cx: number, cy: number, rx: number, ry: number, c: string, a = 1) {for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1) this.px(cx + x, cy + y, c, a);}
  band(x0: number, y0: number, w: number, h: number, cA: string, cB: string) {
    for (let y = 0; y < h; y++) {const f = (y / Math.max(1, h - 1)) * 16; for (let x = 0; x < w; x++) this.px(x0 + x, y0 + y, f > BAYER[((y0 + y) & 3) * 4 + ((x0 + x) & 3)] ? cB : cA);}
  }
  line(x0: number, y0: number, x1: number, y1: number, c: string, a = 1) {const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) this.px(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, c, a);}
  shade(x: number, y: number, w: number, h: number, k: number) {for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {const X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= RW || Y >= RH) continue; const q = (Y * RW + X) * 4; for (let c = 0; c < 3; c++) this.img.data[q + c] *= k;}}
}
const INK = '#17121f';
function office(r: Ras, t: number) {
  // wall: soft vertical gradient + subtle panel stripes
  r.band(0, 0, RW, 312, '#eef2f8', '#d8e0ec');
  for (let x = 0; x < RW; x += 18) r.rect(x, 100, 1, 200, '#cfd8e6');
  r.rect(0, 268, RW, 40, '#c9d3e3'); r.rect(0, 268, RW, 2, '#b5c1d4'); for (let x = 6; x < RW; x += 30) r.rect(x, 274, 24, 28, '#d3dcea'); // wainscot panels
  // window: sky gradient, sun, clouds, skyline, frame and sill
  r.rect(14, 118, 102, 112, INK); r.band(17, 121, 96, 106, '#7cc4ff', '#cfe9ff');
  r.disc(92, 140, 9, '#fff4c4', 0.8); r.disc(92, 140, 14, '#fff4c4', 0.25);
  for (const [cx, cy] of [[40, 136], [70, 150]] as const) {const dx = (t * 2) % 120; for (const [ox, rr] of [[0, 6], [7, 8], [15, 5]]) r.disc(((cx + ox + dx - 17) % 96) + 17, cy, rr, '#ffffff', 0.85);}
  for (let i = 0; i < 9; i++) {const h = 30 + ((i * 53) % 46), w = 9 + (i % 3) * 2, x = 17 + i * 10.6;
    r.rect(x, 227 - h, w, h, i % 2 ? '#7d97c4' : '#6681b2'); r.rect(x, 227 - h, 1, h, '#9bb2d8');
    for (let y = 227 - h + 4; y < 223; y += 6) for (let xx = x + 2; xx < x + w - 2; xx += 3) if (rnd(i * 31 + y + xx) > 0.45) r.rect(xx, y, 2, 2, '#ffe9a0');}
  r.rect(63, 121, 4, 106, INK); r.rect(17, 172, 96, 4, INK); r.rect(10, 228, 110, 6, '#b5c1d4'); r.rect(10, 234, 110, 2, '#94a2b8');
  // sunlight patch on the floor + dust in the beam
  for (let y = 316; y < 420; y++) {const k = (y - 316) / 104, x0 = 30 + k * 70, x1 = 128 + k * 90; r.rect(x0, y, x1 - x0, 1, '#fff3c8', 0.16);}
  for (let i = 0; i < 14; i++) {const ph = t * 0.25 + rnd(i) * 7; const x = 40 + rnd(i + 9) * 120 + Math.sin(ph * 3) * 6, y = 240 + ((rnd(i + 3) * 140 + t * 6) % 150); r.px(x, y, '#ffffff', 0.55);}
  // poster (text is an overlay) with pins
  r.rect(150, 116, 106, 62, INK); r.band(153, 119, 100, 56, '#ffdf6e', '#ffc93d'); r.disc(156, 122, 2, '#ff4d5e'); r.disc(250, 122, 2, '#ff4d5e');
  // shelf with books, trophy and clock
  r.rect(150, 214, 80, 4, '#8a5a32'); r.rect(150, 218, 80, 2, '#5b3b22');
  const books = ['#ff6b6b', '#4aa9ff', '#3fae5f', '#ffd34d', '#9b6bff', '#ff8fb1'];
  books.forEach((c, i) => {const h = 16 + (i % 3) * 3; r.rect(154 + i * 6, 214 - h, 5, h, c); r.rect(154 + i * 6, 214 - h + 3, 5, 1, '#ffffff', 0.5);});
  r.rect(196, 204, 8, 10, '#e8b93a'); r.rect(194, 198, 12, 7, '#ffd34d'); r.rect(198, 212, 4, 2, '#a87a20');
  r.disc(232, 194, 15, INK); r.disc(232, 194, 13, '#ffffff'); r.disc(232, 194, 13, '#e6ecf5', 0.4);
  for (let k = 0; k < 12; k++) {const a = (k / 12) * Math.PI * 2; r.px(232 + Math.sin(a) * 11, 194 - Math.cos(a) * 11, INK);}
  r.line(232, 194, 232 + Math.sin(t * 0.1) * 6, 194 - Math.cos(t * 0.1) * 6, INK); r.line(232, 194, 232 + Math.sin(t) * 9, 194 - Math.cos(t) * 9, '#d6283b'); r.px(232, 194, INK);
  // baseboard + wooden floor with staggered planks
  r.rect(0, 306, RW, 8, '#9aa6bb'); r.rect(0, 306, RW, 1, '#b8c3d6');
  for (let y = 314, row = 0; y < RH; y += 12, row++) {
    r.rect(0, y, RW, 12, row % 2 ? '#c9a77a' : '#c19f72'); r.rect(0, y, RW, 1, '#a9875c');
    for (let x = (row * 37) % 60; x < RW; x += 60) r.rect(x, y, 1, 12, '#a9875c');
    for (let k = 0; k < 6; k++) r.rect(((row * 71 + k * 47) % RW), y + 4 + (k % 3) * 2, 6, 1, '#b8956a');
  }
  r.shade(0, 314, RW, 4, 0.85); r.shade(0, 318, RW, 4, 0.93);
  // rug
  r.ell(150, 408, 118, 30, '#2a4a7a'); r.ell(150, 408, 110, 26, '#3b6aa8'); r.ell(150, 408, 96, 20, '#4f80c0');
  for (let k = -3; k <= 3; k++) r.rect(150 + k * 24 - 3, 406, 6, 4, '#ffd34d', 0.7);
  // plant
  r.rect(236, 356, 24, 6, '#a84f2c'); r.rect(238, 362, 20, 28, '#c4653a'); r.rect(238, 362, 4, 28, '#d97b4c'); r.rect(236, 388, 24, 3, '#8a3f22');
  const leaf = (x: number, y: number, s: number, c: string) => r.ell(x, y, s, Math.ceil(s / 2.2), c);
  for (let i = 0; i < 12; i++) {const a = -0.4 + (i / 11) * 3.9, sw = Math.sin(t * 1.5 + i) * 1.2; leaf(248 + Math.cos(a) * 14 + sw, 340 - Math.abs(Math.sin(a)) * 18 - i * 0.6, 7, i % 2 ? '#3fae5f' : '#2f8a4c');}
  for (let i = 0; i < 6; i++) r.px(244 + i * 2, 332 - i * 3, '#7fe08f');
}
function startup(r: Ras, t: number) {
  // exposed brick wall with mortar, warm gradient light
  r.rect(0, 0, RW, 312, '#a6513a');
  for (let y = 0, row = 0; y < 312; y += 8, row++) {r.rect(0, y, RW, 1, '#7d3b2b'); for (let x = (row % 2) * 9; x < RW; x += 18) {r.rect(x, y, 1, 8, '#7d3b2b'); if (rnd(x * 7 + y) > 0.7) r.rect(x + 2, y + 2, 13, 5, '#b8604a'); if (rnd(x + y * 3) > 0.85) r.rect(x + 3, y + 3, 10, 3, '#8f4532');}}
  for (let y = 0; y < 312; y++) r.rect(0, y, RW, 1, '#ffcf8a', 0.06 + 0.1 * (1 - y / 312));
  // neon sign board (text is an overlay) with glow
  r.rect(36, 122, 198, 60, '#1b1530'); r.rect(38, 124, 194, 56, '#241c3d');
  const flick = Math.sin(t * 13) > -0.92 ? 1 : 0.4; r.rect(30, 116, 210, 72, '#ff4fd8', 0.07 * flick);
  // pendant lamps
  for (const lx of [70, 200]) {r.rect(lx, 100, 1, 96, '#1b1530'); r.rect(lx - 9, 196, 19, 8, '#2a2440'); r.rect(lx - 7, 204, 15, 2, '#ffe9a0'); r.disc(lx, 214, 16, '#fff1c0', 0.12); r.disc(lx, 222, 30, '#fff1c0', 0.05);}
  // whiteboard with sticky notes
  r.rect(150, 212, 92, 58, '#c7cbe0'); r.rect(152, 214, 88, 54, '#ffffff');
  const notes = ['#ffd34d', '#7fe0a8', '#ff8fb1', '#7fd3ff', '#ffd34d', '#ff8fb1'];
  notes.forEach((c, i) => {const x = 158 + (i % 3) * 26, y = 220 + Math.floor(i / 3) * 22; r.rect(x, y, 18, 16, c); r.rect(x + 3, y + 5, 11, 1, '#2a2440', 0.4); r.rect(x + 3, y + 9, 8, 1, '#2a2440', 0.4);});
  r.line(170, 262, 230, 250, '#4aa9ff');
  // polished concrete floor with reflections
  r.rect(0, 306, RW, 8, '#3a3346'); r.band(0, 314, RW, 166, '#8d8f99', '#6f717c');
  for (let k = 0; k < 40; k++) r.rect(rnd(k) * RW, 316 + rnd(k + 9) * 160, 2, 1, '#9fa1ab');
  for (const lx of [70, 200]) r.ell(lx, 340, 22, 5, '#fff1c0', 0.12);
  // bean bag + monstera + coffee machine
  r.ell(36, 392, 30, 16, '#ff7a4d'); r.ell(36, 386, 26, 12, '#ff9a6b'); r.rect(24, 380, 14, 2, '#ffd0b0');
  r.rect(244, 352, 22, 38, '#e8e3d8'); r.rect(244, 352, 22, 3, '#c9c3b4');
  for (let i = 0; i < 9; i++) {const a = -0.3 + (i / 8) * 3.8, sw = Math.sin(t * 1.4 + i) * 1.4; r.ell(255 + Math.cos(a) * 15 + sw, 330 - Math.abs(Math.sin(a)) * 20, 9, 5, i % 2 ? '#2f9b5a' : '#3fbf6f'); r.px(255 + Math.cos(a) * 15 + sw, 330 - Math.abs(Math.sin(a)) * 20, '#1f6b3c');}
  r.rect(8, 236, 26, 34, '#2a2440'); r.rect(11, 240, 20, 12, '#3b3358'); r.rect(17, 256, 8, 6, '#ffffff'); r.rect(6, 270, 30, 3, '#1b1530');
  for (let k = 0; k < 3; k++) {const ph = (t * 0.7 + k / 3) % 1; r.px(20 + k * 2 + Math.sin(ph * 8) * 2, 252 - ph * 18, '#ffffff', 0.5 * (1 - ph));}
}
function deskModern(r: Ras, t: number) {
  const y = DESK_Y - 8;
  r.rect(118, y, 132, 8, '#17121f'); r.rect(119, y + 1, 130, 5, '#f4f4f7'); r.rect(119, y + 1, 130, 1, '#ffffff');
  r.rect(124, y + 8, 4, 74, '#2a2440'); r.rect(240, y + 8, 4, 74, '#2a2440'); r.rect(128, y + 8, 112, 30, '#e3e5ee'); r.rect(128, y + 36, 112, 2, '#c7cbe0');
  r.rect(150, y + 18, 70, 3, '#ff4fd8', 0.5);
  // dual monitors, plant pot, mug
  {const mx = 212; r.rect(mx, y - 34, 36, 24, '#17121f'); r.band(mx + 2, y - 32, 32, 20, '#5b4ccf', '#ff4fd8'); r.rect(mx + 5, y - 28, 14, 2, '#ffffff', 0.6); r.rect(mx + 16, y - 10, 4, 4, '#2a2440');}
  r.rect(210, y - 6, 40, 2, '#2a2440'); r.disc(230, y - 22, 30, '#ff4fd8', 0.05);
  r.rect(130, y - 12, 10, 12, '#2a2440'); r.rect(140, y - 9, 3, 5, '#2a2440'); r.rect(131, y - 11, 8, 2, '#6b4a3a');
  for (let k = 0; k < 3; k++) {const ph = (t * 0.8 + k / 3) % 1; r.px(133 + k * 2 + Math.sin(ph * 9 + k) * 2, y - 16 - ph * 14, '#ffffff', 0.6 * (1 - ph));}
  r.rect(150, y - 10, 10, 10, '#e8e3d8'); r.disc(155, y - 14, 5, '#3fbf6f'); r.disc(151, y - 17, 3, '#2f9b5a');
}
function desk(r: Ras, t: number) {
  const y = DESK_Y - 8;
  r.rect(120, y, 128, 10, INK); r.rect(121, y + 1, 126, 7, '#a06c3e'); r.rect(121, y + 1, 126, 2, '#c08a55');
  r.rect(124, y + 10, 120, 70, '#6a4126'); r.rect(124, y + 10, 120, 3, INK);
  for (const dx of [130, 186]) {r.rect(dx, y + 18, 52, 26, '#7a4a2c'); r.rect(dx, y + 18, 52, 1, '#93603a'); r.rect(dx + 20, y + 29, 12, 3, '#e8c060');
    r.rect(dx, y + 48, 52, 26, '#7a4a2c'); r.rect(dx, y + 48, 52, 1, '#93603a'); r.rect(dx + 20, y + 59, 12, 3, '#e8c060');}
  for (let k = 0; k < 8; k++) r.rect(128 + ((k * 53) % 110), y + 15 + ((k * 17) % 60), 10, 1, '#5d3820');
  r.shade(124, y + 12, 8, 68, 0.8);
  // laptop with glow, mug with steam, papers, name plate
  r.rect(194, y - 26, 34, 24, INK); r.band(196, y - 24, 30, 20, '#7fd3ff', '#4a9fe0'); r.rect(198, y - 20, 18, 2, '#ffffff', 0.7); r.rect(198, y - 15, 12, 2, '#ffffff', 0.5);
  r.rect(188, y - 2, 46, 3, '#c7cbe0'); r.rect(188, y + 1, 46, 1, '#8a90a8'); r.disc(211, y - 14, 22, '#bfe8ff', 0.08);
  r.rect(140, y - 14, 12, 13, '#ffffff'); r.rect(140, y - 14, 12, 3, '#d6283b'); r.rect(152, y - 11, 3, 6, '#ffffff'); r.rect(140, y - 1, 12, 1, '#c7cbe0');
  for (let k = 0; k < 3; k++) {const ph = (t * 0.8 + k / 3) % 1; r.px(144 + k * 2 + Math.sin(ph * 9 + k) * 2, y - 18 - ph * 16, '#ffffff', 0.6 * (1 - ph));}
  r.rect(160, y - 5, 22, 4, '#ffffff'); r.rect(161, y - 7, 20, 2, '#eef0f6'); r.rect(162, y - 9, 18, 2, '#ffffff');
  r.rect(124, y + 80, 6, 6, INK); r.rect(238, y + 80, 6, 6, INK);
}

// ---------------- hero at 4x with real detail ----------------
type Grid = string[][];
const epx = (g: Grid): Grid => {
  const h = g.length, w = g[0].length, o: Grid = Array.from({length: h * 2}, () => new Array(w * 2).fill('.'));
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? '.' : g[y][x]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const P = g[y][x], A = at(x, y - 1), B = at(x + 1, y), C = at(x - 1, y), D = at(x, y + 1);
    o[2 * y][2 * x] = C === A && C !== D && A !== B ? A : P; o[2 * y][2 * x + 1] = A === B && A !== C && B !== D ? B : P;
    o[2 * y + 1][2 * x] = D === C && D !== B && C !== A ? C : P; o[2 * y + 1][2 * x + 1] = B === D && B !== A && D !== C ? D : P;
  }
  return o;
};
const SPRITES: Record<string, string[][]> = {};
function buildSprite(role: string) {
  if (SPRITES[role]) return SPRITES[role];
  const R = ROLES[role];
  let g: Grid = epx(epx(R.rows.map((r) => [...r])));
  const h = g.length, w = g[0].length;
  const fill = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && g[y][x] !== '.' && g[y][x] !== 'k';
  // thin the 4px outline to 2px
  g = g.map((row, y) => row.map((c, x) => {
    if (c !== 'k') return c;
    for (let d = 1; d <= 2; d++) for (let j = -d; j <= d; j++) for (let i = -d; i <= d; i++) if (fill(x + i, y + j)) return 'k';
    return '.';
  }));
  const col = g.map((row, y) => row.map((c, x) => {
    if (c === '.') return '';
    let v = c === 'k' ? INK : R.pal[c] ?? '#ff00ff';
    if ((c === 't' || c === 'p') && x >= 30) v = shadeHex(v, 0.78);             // body side shade
    if (c === 'h' && y >= 4 && y <= 9 && x >= 12 && x <= 24 && (x + y) % 3 !== 0) v = shadeHex(v, 1.6);  // hair shine
    if (c === 's' && x >= 33) v = shadeHex(v, 0.9);
    return v;
  }));
  SPRITES[role] = col; return col;
}
const shadeHex = (c: string, k: number) => {const [r, g, b] = hexRGB(c); const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k + (k > 1 ? 18 : 0)))).toString(16).padStart(2, '0'); return `#${f(r)}${f(g)}${f(b)}`;};

function drawRole(r: Ras, role: string, x: number, y: number, talk: boolean, t: number, shadow: boolean, mood: string) {
  const S = buildSprite(role), ox = Math.round(x) - 24, oy = Math.round(y) - S.length;
  if (shadow) r.ell(Math.round(x), Math.round(y) + 1, 20, 4, '#000000', 0.25);
  S.forEach((row, j) => row.forEach((c, i) => {if (c) r.px(ox + i, oy + j, c);}));
  const P = (dx: number, dy: number, w: number, h: number, c: string, a = 1) => r.rect(ox + dx, oy + dy, w, h, c, a);
  const blink = (t + (role === 'hr' ? 1.1 : 0)) % 3.6 < 0.12;
  if (role === 'boss') {
    // suit: shirt V, tie, lapels, pocket square
    for (let k = 0; k < 12; k++) P(20 + Math.floor(k / 3), 33 + k, 8 - 2 * Math.floor(k / 3), 1, '#ffffff');
    P(22, 33, 4, 3, '#b81d2e'); P(23, 36, 2, 10, '#d6283b'); P(22, 44, 4, 3, '#d6283b'); P(23, 37, 1, 8, '#ff5a68');
    P(18, 34, 1, 12, '#121219'); P(29, 34, 1, 12, '#121219'); P(31, 39, 4, 2, '#ffffff'); P(24, 48, 1, 1, '#e8c060');
    // sunglasses with glint
    P(14, 20, 8, 6, INK); P(26, 20, 8, 6, INK); P(15, 21, 6, 4, '#25304e'); P(27, 21, 6, 4, '#25304e'); P(22, 21, 4, 1, INK);
    const g = (t * 0.6) % 3; if (g < 0.5) {const gx = Math.floor(g * 12); P(15 + gx, 21, 1, 2, '#bfe8ff'); P(27 + gx, 21, 1, 2, '#bfe8ff');} else {P(16, 21, 2, 1, '#7fb0e0'); P(28, 21, 2, 1, '#7fb0e0');}
    P(14, 18, 8, 1, '#0c0b12'); P(26, 18, 8, 1, '#0c0b12');
  } else {
    if (role === 'heir') {
      for (let k = 0; k < 12; k++) P(20 + Math.floor(k / 3), 33 + k, 8 - 2 * Math.floor(k / 3), 1, '#ff8fb1');
      P(18, 34, 1, 13, '#c9c3b4'); P(29, 34, 1, 13, '#c9c3b4'); P(32, 40, 4, 1, '#c9c3b4');
      for (let k = 0; k < 7; k++) P(19 + k * 1.5, 34 + Math.round(Math.sin((k / 6) * Math.PI) * 4), 1, 1, '#ffd34d');
      P(22, 38, 3, 3, '#ffd34d'); P(5, 47, 4, 2, '#ffd34d'); P(6, 47, 2, 1, '#ffffff');
      P(14, 12, 8, 1, '#7fb0e0'); P(27, 12, 8, 1, '#7fb0e0');
    }
    // eyes: sclera, pupil, highlight, lashes
    for (const ex of [15, 27]) {
      P(ex, 20, 6, 7, '#f3c49d');
      if (blink) {P(ex, 24, 6, 1, INK);} else {P(ex, 20, 6, 1, INK); P(ex, 21, 6, 6, '#ffffff'); P(ex + 1, 22, 4, 5, mood === 'stunned' ? '#7a4a2c' : '#3b2a1e'); P(ex + 2, 23, 2, 3, INK); P(ex + 1, 22, 2, 2, '#ffffff');}
      if (role === 'hr') P(ex + (ex < 24 ? -1 : 5), 19, 2, 1, INK);
      if (role === 'kid' && !blink && mood !== 'stunned') P(ex, 21, 6, 2, '#f3c49d');
      P(ex, 17, 6, 1, shadeHex(ROLES[role].pal.h, 0.7));
    }
    if (role === 'kid') {P(13, 27, 1, 1, '#c97a4a'); P(15, 28, 1, 1, '#c97a4a'); P(32, 27, 1, 1, '#c97a4a'); P(34, 28, 1, 1, '#c97a4a');}
    else {P(12, 27, 4, 2, '#ff8fa8', 0.7); P(32, 27, 4, 2, '#ff8fa8', 0.7);}
    if (role === 'hr') {P(18, 34, 12, 2, '#ffffff'); P(18, 36, 3, 2, '#ffffff'); P(27, 36, 3, 2, '#ffffff'); for (let k = 0; k < 5; k++) P(19 + k * 2, 38 + (k === 2 ? 1 : 0), 1, 1, '#e8c060');}
  }
  // mouth
  const open = talk && Math.floor(t * 9) % 2 === 0, mc = ROLES[role].mouth;
  if (open) {P(21, 29, 6, 4, INK); P(22, 30, 4, 2, mc); P(22, 31, 4, 1, '#ff8fa8');}
  else if (role === 'boss' || (role === 'kid' && mood !== 'stunned')) {P(21, 30, 5, 1, INK); P(26, 29, 1, 1, INK);}
  else if (mood === 'stunned' || mood === 'confused') {P(22, 29, 4, 3, INK); P(23, 30, 2, 1, mc);}
  else {P(21, 29, 1, 1, INK); P(22, 30, 4, 1, INK); P(26, 29, 1, 1, INK);}
  // shoe shine
  P(10, S.length - 6, 3, 1, '#ffffff', 0.5); P(34, S.length - 6, 3, 1, '#ffffff', 0.5);
}

const World: React.FC<{t: number; p: FxSkitProps; ready: boolean}> = ({t, p, ready}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv || !ready) return; const ctx = cv.getContext('2d')!; ctx.imageSmoothingEnabled = false;
    const r = new Ras(); (p.set === 'startup' ? startup : office)(r, t);
    const speaking = (who: string) => p.lines.some((l) => l.who === who && t >= l.start && t < l.start + l.dur);
    const behind = (who: string) => !!p.behindDesk?.includes(who);
    const baseY = (who: string) => (behind(who) ? DESK_Y + 14 : FLOOR);
    const moodOf = (who: string) => {let m = ''; for (const l of p.lines) if (l.fx && l.fx.on === who && t >= l.start + l.dur * 0.5) m = l.fx.name; return m;};
    const yOf = (who: string) => {
      let y = baseY(who);
      for (const l of p.lines) if (l.fx && l.fx.on === who && (l.fx.name === 'pow' || l.fx.name === 'charmed')) {
        const a = l.start + (l.fx.name === 'pow' ? 0.4 : l.dur * 0.5); if (t > a && t < a + 0.5) y -= Math.round(Math.sin(((t - a) / 0.5) * Math.PI) * 18);
      }
      if (speaking(who)) y -= Math.floor(t * 6) % 2 * 2; else y -= Math.sin(t * 2.4 + who.length) > 0.6 ? 1 : 0;
      return y;
    };
    const order = Object.keys(p.pos);
    for (const who of order) if (behind(who)) drawRole(r, who, p.pos[who], yOf(who), speaking(who), t, false, moodOf(who));
    (p.set === 'startup' ? deskModern : desk)(r, t);
    for (const who of order) if (!behind(who)) drawRole(r, who, p.pos[who], yOf(who), speaking(who), t, true, moodOf(who));
    ctx.putImageData(r.img, 0, 0);
    // pixelfx effects drawn at 2x, matching the 4x hero (the sheets are made for the 2x hero)
    const blit = (name: string, at: number, x: number, y: number) => {
      const s = SHEETS[name], im = IMGS[s.file]; if (!im) return;
      let f = Math.floor((t - at) * 30); if (f < 0) return; if (s.loop) f %= s.n; else if (f >= s.n) return;
      const k = name === 'pow' ? 1.5 : FXS;
      ctx.drawImage(im, (f % s.cols) * s.fw, Math.floor(f / s.cols) * s.fh, s.fw, s.fh, Math.round(x - s.px * k), Math.round(y - s.py * k), s.fw * k, s.fh * k);
    };
    p.lines.forEach((l, i) => {
      if (!l.fx) return;
      const fy = baseY(l.fx.on), fx = p.pos[l.fx.on];
      if (l.fx.name === 'pow') {blit('pow', l.start + 0.3, RW / 2, 236); blit('coins', l.start + 0.6, 176, DESK_Y - 8); return;}
      const a = l.start + l.dur * 0.5, nx = p.lines.slice(i + 1).find((q) => q.fx);
      const b = nx ? (nx.fx!.on === l.fx.on && nx.fx!.name === l.fx.name ? -1 : nx.start + (nx.fx!.name === 'pow' ? 0.3 : nx.dur * 0.5)) : p.endAt + 1.5;
      if (b < 0) {if (t >= a && t < (nx!.start + nx!.dur * 0.5)) blit(l.fx.name, a, fx, fy); return;}
      if (t >= a && t < b) blit(l.fx.name, a, fx, fy);
    });
  }, [t, p, ready]);
  return <canvas ref={ref} width={RW} height={RH} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'}} />;
};

// ---------------- overlays ----------------
const meterAt = (p: FxSkitProps, t: number) => {
  let v = p.meter0;
  for (const ln of p.lines) if (ln.meter !== undefined) {const a = ln.start + ln.dur * 0.6; v = interpolate(t, [a, a + 0.6], [v, ln.meter], clamp);}
  return v;
};
const Meter: React.FC<{p: FxSkitProps; t: number}> = ({p, t}) => {
  const v = meterAt(p, t), col = v > 66 ? '#2fbf5f' : v > 30 ? '#f2b705' : '#ff4d5e';
  let shake = 0; for (const ln of p.lines) if (ln.meter !== undefined) {const a = ln.start + ln.dur * 0.6; if (t > a && t < a + 0.6) shake = Math.sin(t * 60) * 6;}
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 300, display: 'flex', alignItems: 'center', gap: 22, transform: `translateX(${shake}px)`}}>
      <div style={{fontFamily: T.sans, fontWeight: 800, fontSize: 36, color: '#2a2440', whiteSpace: 'nowrap'}}>{p.meterLabel}</div>
      <div style={{flex: 1, height: 40, borderRadius: 20, background: '#e3e6ef', border: '5px solid #2a2440', overflow: 'hidden'}}>
        <div style={{width: `${v}%`, height: '100%', background: col, borderRadius: 14}} />
      </div>
      <div style={{fontFamily: T.sans, fontWeight: 800, fontSize: 46, color: col, width: 130, textAlign: 'right', WebkitTextStroke: '2px #2a2440'}}>{Math.round(v)}%</div>
    </div>
  );
};
const NAMECOL = ['#ffd34d', '#ff8fb1', '#7fd3ff', '#3fe08f'];
const Caption: React.FC<{p: FxSkitProps; t: number}> = ({p, t}) => {
  const ln = p.lines.find((l) => t >= l.start - 0.05 && t < l.start + l.dur + 0.35);
  if (!ln) return null;
  const s = pop(t, ln.start - 0.05), ci = Object.keys(p.pos).indexOf(ln.who);
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: 1590, textAlign: 'center', transform: `scale(${0.85 + 0.15 * s})`, opacity: Math.min(1, s * 1.5)}}>
      <div style={{fontFamily: T.sans, fontWeight: 800, fontSize: 36, color: NAMECOL[ci] ?? '#fff', WebkitTextStroke: '2px #17121f', marginBottom: 2}}>{p.names[ln.who]}</div>
      <div style={{fontFamily: T.sans, fontWeight: 800, fontSize: 52, lineHeight: 1.18, color: '#ffffff', WebkitTextStroke: '3px #17121f', paintOrder: 'stroke fill'}}>{ln.text}</div>
    </div>
  );
};

export const PixelfxSkit: React.FC<FxSkitProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS, ready = useSheets();
  const end = t >= p.endAt, et = t - p.endAt;
  return (
    <AbsoluteFill style={{background: '#dfe6f1'}}>
      <World t={t} p={p} ready={ready} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 420, background: '#f3f5fa', borderBottom: '6px solid #2a2440'}} />
      <div style={{position: 'absolute', left: 70, right: 70, top: 100, padding: '24px 26px', borderRadius: 34, background: '#ffffff', border: '6px solid #2a2440',
        boxShadow: '0 10px 0 #2a2440', fontFamily: T.sans, fontWeight: 800, fontSize: Math.min(46, Math.floor(1750 / Math.max(1, [...p.title].length))), lineHeight: 1.15, textAlign: 'center', color: '#2a2440', transform: `scale(${pop(t, 0.1)})`}}>{p.title}</div>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, rgba(0,0,0,0) 55%, rgba(20,16,40,.28) 100%)'}} />
      {p.set === 'startup' ? <div style={{position: 'absolute', left: 38 * K, top: 124 * K, width: 194 * K, height: 56 * K, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: 96, letterSpacing: 6, color: '#ffe6fb', textShadow: '0 0 10px #ff4fd8, 0 0 28px #ff4fd8, 0 0 54px #ff4fd8', opacity: Math.sin(t * 13) > -0.92 ? 1 : 0.55}}>THINK BIG</div> : (
        <div style={{position: 'absolute', left: 153 * K, top: 119 * K, width: 100 * K, height: 56 * K, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: 72, lineHeight: 1.0, color: '#2a2440', textAlign: 'center', letterSpacing: 2}}>WE'RE<br/>HIRING</div>)}
      <Meter p={p} t={t} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: 'linear-gradient(180deg, rgba(23,18,31,0) 0%, rgba(23,18,31,.55) 45%, rgba(23,18,31,.7) 100%)'}} />
      {!end && <Caption p={p} t={t} />}
      {end && (<AbsoluteFill style={{background: `rgba(23,18,31,${Math.min(0.72, et * 1.2)})`}}>
        <div style={{position: 'absolute', left: 60, right: 60, top: 860, textAlign: 'center', fontFamily: T.sans, fontWeight: 800}}>
          <div style={{fontSize: 62, color: '#ffffff', transform: `scale(${pop(et, 0.2)})`}}>{p.endTop}</div>
          <div style={{fontSize: Math.min(110, Math.floor(1400 / Math.max(1, [...p.endBig].length))), whiteSpace: 'nowrap', color: '#ffd34d', marginTop: 30, WebkitTextStroke: '4px #17121f', transform: `scale(${pop(et, 0.9)})`}}>{p.endBig}</div>
        </div>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', right: 36, top: 36, fontFamily: T.sans, fontWeight: 600, fontSize: 26, color: 'rgba(42,36,64,.55)'}}>Giọng AI · ITERA · nhân vật & hiệu ứng: pixelfx</div>
    </AbsoluteFill>
  );
};
