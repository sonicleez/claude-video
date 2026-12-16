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

const RW = 135, RH = 240, K = 8, FLOOR = 192, DESK_Y = 160;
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
    pal: {k: '#17121f', h: '#1c1b24', s: '#f3c49d', S: '#ffffff', e: '#17121f', t: '#2b2d3a', T: '#d6283b', b: '#0e0d12', p: '#2b2d3a', o: '#0e0d12', G: '#2a3350', w: '#9fd8ff'}},
  hr: {rows: variant({0: '...rkkkkkr..', 7: '.khsssssshk.', 8: '.khhkSSSkhhk'}), mouth: '#d6406a',
    pal: {k: '#17121f', h: '#6b3524', s: '#f3c49d', S: '#d99c78', e: '#17121f', t: '#ff8fb1', T: '#ffffff', b: '#3a3346', p: '#3a3346', o: '#5a2a3a', r: '#ff4d7a'}},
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
  behindDesk?: string[]; lines: SkitLine[]; endAt: number; total: number; endTop: string; endBig: string;
};
export const fxSkitDuration = (p: FxSkitProps) => Math.ceil(p.total * FPS);

// ---------------- raster ----------------
const hexRGB = (c: string) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
class Ras {
  img = new ImageData(RW, RH);
  px(x: number, y: number, c: string) {x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= RW || y >= RH) return;
    const [r, g, b] = hexRGB(c), i = (y * RW + x) * 4; this.img.data[i] = r; this.img.data[i + 1] = g; this.img.data[i + 2] = b; this.img.data[i + 3] = 255;}
  rect(x: number, y: number, w: number, h: number, c: string) {for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c);}
  disc(cx: number, cy: number, r: number, c: string) {for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) this.px(cx + x, cy + y, c);}
}
function office(r: Ras, t: number) {
  r.rect(0, 0, RW, RH, '#dfe6f1');
  for (let x = 0; x < RW; x += 8) r.rect(x, 0, 1, 156, '#d3dcea');
  // window with city
  r.rect(6, 60, 48, 52, '#17121f'); r.rect(8, 62, 44, 48, '#9fd0ff');
  for (let i = 0; i < 6; i++) {const h = 12 + ((i * 37) % 24), x = 8 + i * 7.4; r.rect(x, 110 - h, 6, h, i % 2 ? '#6f8fc0' : '#5a78a8'); for (let y = 110 - h + 3; y < 108; y += 4) r.px(x + 3, y, '#ffe9a0');}
  r.rect(29, 62, 2, 48, '#17121f'); r.rect(8, 85, 44, 2, '#17121f');
  // poster (text is an overlay)
  r.rect(78, 62, 50, 28, '#17121f'); r.rect(80, 64, 46, 24, '#ffd34d');
  // clock
  r.disc(103, 104, 7, '#17121f'); r.disc(103, 104, 5, '#ffffff'); r.px(103, 101, '#17121f'); r.px(103, 102, '#17121f');
  r.px(103 + Math.round(Math.sin(t) * 3), 104 - Math.round(Math.cos(t) * 3), '#d6283b');
  // skirting + floor
  r.rect(0, 155, RW, 4, '#9aa6bb'); r.rect(0, 159, RW, RH - 159, '#c7a77c');
  for (let y = 159; y < RH; y += 6) r.rect(0, y, RW, 1, '#b4936a');
  // plant
  r.rect(121, 176, 10, 14, '#c4653a'); for (let i = 0; i < 7; i++) r.disc(122 + (i % 3) * 4, 166 - Math.floor(i / 2) * 4, 3, i % 2 ? '#3fae5f' : '#2f8a4c');
}
function desk(r: Ras) {
  const y = DESK_Y - 4;
  r.rect(62, y, 60, 6, '#17121f'); r.rect(63, y + 1, 58, 4, '#8a5a32'); r.rect(64, y + 5, 56, 28, '#6a4126'); r.rect(64, y + 5, 56, 2, '#17121f');
  r.rect(68, y + 10, 48, 20, '#7a4a2c'); r.rect(91, y + 10, 1, 20, '#5a3a22');
  r.rect(100, y - 10, 15, 10, '#17121f'); r.rect(101, y - 9, 13, 8, '#7fd3ff'); r.rect(104, y, 7, 1, '#17121f'); // laptop
  r.rect(70, y - 3, 11, 3, '#ffffff'); r.rect(71, y - 4, 9, 1, '#e6e6e6'); // papers
}
function drawRole(r: Ras, role: string, x: number, y: number, talk: boolean, t: number) {
  const R = ROLES[role], ox = Math.round(x) - 12, oy = Math.round(y) - 38;
  R.rows.forEach((row, j) => [...row].forEach((ch, i) => {if (ch !== '.') r.rect(ox + i * 2, oy + j * 2, 2, 2, R.pal[ch] ?? '#ff00ff');}));
  // 2x detail: eye glints, mouth
  if (role !== 'boss') {r.px(ox + 8, oy + 10, '#ffffff'); r.px(ox + 14, oy + 10, '#ffffff');}
  const open = talk && Math.floor(t * 9) % 2 === 0;
  r.rect(ox + 11, oy + 15, 3, open ? 2 : 1, R.mouth);
  // shadow
  for (let i = -9; i <= 9; i++) {const xx = Math.round(x) + i, yy = Math.round(y) + 1; if (xx >= 0 && xx < RW) {const k = (yy * RW + xx) * 4; for (let c = 0; c < 3; c++) r.img.data[k + c] *= 0.7;}}
}

const World: React.FC<{t: number; p: FxSkitProps; ready: boolean}> = ({t, p, ready}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv || !ready) return; const ctx = cv.getContext('2d')!; ctx.imageSmoothingEnabled = false;
    const r = new Ras(); office(r, t);
    const cur = (() => {let c = -1; p.lines.forEach((l, i) => {if (t >= l.start) c = i;}); return c;})();
    const speaking = (who: string) => p.lines.some((l) => l.who === who && t >= l.start && t < l.start + l.dur);
    const yOf = (who: string) => {
      let y = p.behindDesk?.includes(who) ? DESK_Y + 6 : FLOOR;
      for (const l of p.lines) if (l.fx && l.fx.on === who && (l.fx.name === 'pow' || l.fx.name === 'charmed')) {
        const a = l.start + (l.fx.name === 'pow' ? 0.4 : l.dur * 0.5); if (t > a && t < a + 0.5) y -= Math.round(Math.sin(((t - a) / 0.5) * Math.PI) * 10);
      }
      if (speaking(who)) y -= Math.floor(t * 6) % 2;
      return y;
    };
    const order = Object.keys(p.pos);
    for (const who of order) if (p.behindDesk?.includes(who)) drawRole(r, who, p.pos[who], yOf(who), speaking(who), t);
    desk(r);
    for (const who of order) if (!p.behindDesk?.includes(who)) drawRole(r, who, p.pos[who], yOf(who), speaking(who), t);
    ctx.putImageData(r.img, 0, 0);
    // pixelfx effects, same pixel grid
    const blit = (name: string, at: number, x: number, y: number) => {
      const s = SHEETS[name], im = IMGS[s.file]; if (!im) return;
      let f = Math.floor((t - at) * 30); if (f < 0) return; if (s.loop) f %= s.n; else if (f >= s.n) return;
      ctx.drawImage(im, (f % s.cols) * s.fw, Math.floor(f / s.cols) * s.fh, s.fw, s.fh, Math.round(x) - s.px, Math.round(y) - s.py, s.fw, s.fh);
    };
    p.lines.forEach((l, i) => {
      if (!l.fx) return;
      const fy = p.behindDesk?.includes(l.fx.on) ? DESK_Y + 6 : FLOOR, fx = p.pos[l.fx.on];
      if (l.fx.name === 'pow') {blit('pow', l.start + 0.3, RW / 2, 112); blit('coins', l.start + 0.6, 92, DESK_Y - 4); return;}
      const a = l.start + l.dur * 0.5, nx = p.lines.slice(i + 1).find((q) => q.fx);
      const b = nx ? (nx.fx!.on === l.fx.on && nx.fx!.name === l.fx.name ? -1 : nx.start + (nx.fx!.name === 'pow' ? 0.3 : nx.dur * 0.5)) : p.endAt + 1.5;
      if (b < 0) {if (t >= a && t < (nx!.start + nx!.dur * 0.5)) blit(l.fx.name, a, fx, fy); return;}
      if (t >= a && t < b) blit(l.fx.name, a, fx, fy);
    });
    void cur;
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
        boxShadow: '0 10px 0 #2a2440', fontFamily: T.sans, fontWeight: 800, fontSize: 46, lineHeight: 1.15, textAlign: 'center', color: '#2a2440', transform: `scale(${pop(t, 0.1)})`}}>{p.title}</div>
      <div style={{position: 'absolute', left: 80 * K, top: 64 * K, width: 46 * K, height: 24 * K, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.sans, fontWeight: 800, fontSize: 50, lineHeight: 1.05, color: '#2a2440', textAlign: 'center'}}>WE'RE<br/>HIRING</div>
      <Meter p={p} t={t} />
      {!end && <Caption p={p} t={t} />}
      {end && (<AbsoluteFill style={{background: `rgba(23,18,31,${Math.min(0.72, et * 1.2)})`}}>
        <div style={{position: 'absolute', left: 60, right: 60, top: 860, textAlign: 'center', fontFamily: T.sans, fontWeight: 800}}>
          <div style={{fontSize: 62, color: '#ffffff', transform: `scale(${pop(et, 0.2)})`}}>{p.endTop}</div>
          <div style={{fontSize: 110, color: '#ffd34d', marginTop: 30, WebkitTextStroke: '4px #17121f', transform: `scale(${pop(et, 0.9)})`}}>{p.endBig}</div>
        </div>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', right: 36, top: 36, fontFamily: T.sans, fontWeight: 600, fontSize: 26, color: 'rgba(42,36,64,.55)'}}>Giọng AI · ITERA · nhân vật & hiệu ứng: pixelfx</div>
    </AbsoluteFill>
  );
};
