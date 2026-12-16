/**
 * PixelSkit — short dialogue skit in the pixel world (same rig as PixelExplainer).
 * One living-room set, a title card, a meter that moves after each line, captions with the
 * speaker's name, emoji reactions over heads, and an ending where one character walks out the door.
 */
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FPS, W, H, T} from './brand';
import {clamp, pop} from './StickExplainer';
import {R, drawChar, LW, LH, FLOOR, INK, St, Face, Who} from './PixelExplainer';

export type SkitLine = {
  who: Who; text: string; start: number; dur: number;
  meter?: number;              // meter value after this line (0..100)
  react?: {who: Who; emoji: string};
  pose?: Partial<Record<Who, {st?: St; face?: Face}>>;
};
export type SkitProps = {
  title: string; meterLabel: string; meter0: number; names: Record<string, string>;
  lines: SkitLine[]; exitAt: number; endAt: number; total: number;
  endTop: string; endBig: string;
};
export const skitDuration = (p: SkitProps) => Math.ceil(p.total * FPS);

const K = 5, Lx = (v: number) => v * K;
const POS: Record<Who, number> = {hung: 52, lan: 110, dad: 168};

function livingRoom(r: R, t: number) {
  r.rect(0, 0, LW, LH, '#f4e3c3');
  for (let x = 0; x < LW; x += 14) r.rect(x, 0, 6, 250, '#efd9b2');           // wallpaper stripes
  r.rect(0, 250, LW, 46, '#d9b88a'); r.rect(0, 250, LW, 3, '#b8915e');        // wainscot
  r.rect(0, 296, LW, LH - 296, '#9b6b43');                                     // floor
  for (let y = 296; y < LH; y += 8) r.rect(0, y, LW, 1, '#87593a');
  for (let y = 296; y < LH; y += 16) for (let x = (y / 16) % 2 ? 0 : 20; x < LW; x += 40) r.rect(x, y, 1, 8, '#87593a');
  // door with exit sign (left)
  r.rect(2, 168, 36, 128, INK); r.rect(4, 170, 32, 126, '#a8743f'); r.rect(8, 176, 24, 50, '#b98450'); r.rect(8, 234, 24, 52, '#b98450');
  r.disc(31, 236, 2, '#ffd34d'); r.rect(6, 156, 28, 9, '#2f9b5a'); r.rect(7, 157, 26, 7, '#3fe08f');
  // family photo frame
  r.rect(86, 120, 46, 36, '#7a4a28'); r.rect(89, 123, 40, 30, '#bfe3ff'); r.rect(89, 143, 40, 10, '#7fbf6a');
  r.disc(102, 138, 4, '#f3c49d'); r.disc(116, 138, 4, '#f3c49d'); r.rect(99, 142, 7, 8, '#a0643a'); r.rect(113, 142, 7, 8, '#3fe08f');
  // wall clock (hands turn)
  r.disc(182, 150, 11, INK); r.disc(182, 150, 9, '#ffffff');
  const a = t * 1.2, b = t * 0.1;
  r.line(182, 150, 182 + Math.sin(a) * 7, 150 - Math.cos(a) * 7, INK); r.line(182, 150, 182 + Math.sin(b) * 4, 150 - Math.cos(b) * 4, '#ff5d6c');
  // cabinet + vase
  r.rect(80, 256, 58, 40, '#6a4126'); r.rect(80, 256, 58, 4, '#8a5a32'); r.rect(84, 264, 24, 26, '#7a4a2c'); r.rect(110, 264, 24, 26, '#7a4a2c');
  r.rect(102, 236, 12, 20, '#4aa9ff'); r.rect(104, 228, 2, 10, '#2f9b5a'); r.rect(110, 226, 2, 12, '#2f9b5a'); r.disc(105, 226, 3, '#ff6b8a'); r.disc(111, 223, 3, '#ffd34d');
  // armchair (right)
  r.rect(176, 262, 40, 40, '#8a2f3f'); r.rect(174, 252, 10, 50, '#a83b4e'); r.rect(206, 252, 10, 50, '#a83b4e'); r.rect(178, 240, 36, 24, '#a83b4e');
  // plant (left of cabinet)
  r.rect(146, 278, 14, 18, '#c4653a'); for (let i = 0; i < 7; i++) r.disc(147 + (i % 4) * 4, 262 - Math.floor(i / 2) * 6, 5, i % 2 ? '#3fae5f' : '#2f8a4c');
}

const World: React.FC<{t: number; p: SkitProps}> = ({t, p}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current; if (!cv) return; const ctx = cv.getContext('2d')!;
    const r = new R(); livingRoom(r, t);
    let cur = -1; for (let i = 0; i < p.lines.length; i++) if (t >= p.lines[i].start) cur = i;
    const pose = (w: Who): {st: St; face: Face} => {
      const ln = cur >= 0 ? p.lines[cur] : undefined; const q = ln?.pose?.[w] ?? {};
      return {st: q.st ?? 'idle', face: q.face ?? (w === 'dad' ? 'flat' : 'smile')};
    };
    const dad = pose('dad'), lan = pose('lan'), hung = pose('hung');
    drawChar(r, {who: 'lan', x: POS.lan, y: FLOOR - 10, t, st: lan.st, face: lan.face});
    drawChar(r, {who: 'dad', x: POS.dad, t, st: dad.st, face: dad.face, flip: true});
    // Hung walks out through the door at the end
    const ex = t >= p.exitAt;
    const hx = ex ? interpolate(t, [p.exitAt, p.exitAt + 2.2], [POS.hung, 4], clamp) : POS.hung;
    const dim = ex ? interpolate(t, [p.exitAt + 1.6, p.exitAt + 2.3], [1, 0], clamp) : 1;
    if (dim > 0) drawChar(r, {who: 'hung', x: hx, t, st: ex ? 'walk' : hung.st, face: ex ? 'sad' : hung.face, flip: ex, dim});
    ctx.putImageData(new ImageData(new Uint8ClampedArray(r.d.buffer), LW, LH), 0, 0);
  }, [t, p]);
  return <canvas ref={ref} width={LW} height={LH} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'}} />;
};

const meterAt = (p: SkitProps, t: number) => {
  let v = p.meter0;
  for (const ln of p.lines) if (ln.meter !== undefined) {
    const a = ln.start + ln.dur * 0.6;
    v = interpolate(t, [a, a + 0.6], [v, ln.meter], clamp);
  }
  return v;
};

const Meter: React.FC<{p: SkitProps; t: number}> = ({p, t}) => {
  const v = meterAt(p, t), col = v > 66 ? '#2fbf5f' : v > 30 ? '#f2b705' : '#ff4d5e';
  let shake = 0; for (const ln of p.lines) if (ln.meter !== undefined) {const a = ln.start + ln.dur * 0.6; if (t > a && t < a + 0.6) shake = Math.sin(t * 60) * 6;}
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 300, display: 'flex', alignItems: 'center', gap: 22, transform: `translateX(${shake}px)`}}>
      <div style={{fontFamily: T.sans, fontWeight: 800, fontSize: 34, color: '#3a2a20', whiteSpace: 'nowrap'}}>{p.meterLabel}</div>
      <div style={{flex: 1, height: 40, borderRadius: 20, background: '#e6dccb', border: '5px solid #3a2a20', overflow: 'hidden'}}>
        <div style={{width: `${v}%`, height: '100%', background: col, borderRadius: 14}} />
      </div>
      <div style={{fontFamily: T.sans, fontWeight: 800, fontSize: 46, color: col, width: 120, textAlign: 'right', WebkitTextStroke: '2px #3a2a20'}}>{Math.round(v)}%</div>
    </div>
  );
};

const NAMECOL: Record<string, string> = {hung: '#4aa9ff', dad: '#ffb36b', lan: '#3fe08f'};
const Caption: React.FC<{p: SkitProps; t: number}> = ({p, t}) => {
  const ln = p.lines.find((l) => t >= l.start - 0.05 && t < l.start + l.dur + 0.35);
  if (!ln) return null;
  const s = pop(t, ln.start - 0.05);
  return (
    <div style={{position: 'absolute', left: 30, right: 30, top: 1668, textAlign: 'center', transform: `scale(${0.85 + 0.15 * s})`, opacity: Math.min(1, s * 1.5)}}>
      <div style={{fontFamily: T.sans, fontWeight: 800, fontSize: 36, color: NAMECOL[ln.who], WebkitTextStroke: '2px #17121f', marginBottom: 2}}>{p.names[ln.who]}</div>
      <div style={{fontFamily: T.sans, fontWeight: 800, fontSize: 50, lineHeight: 1.18, color: '#ffffff', WebkitTextStroke: '3px #17121f', paintOrder: 'stroke fill'}}>{ln.text}</div>
    </div>
  );
};

const Reactions: React.FC<{p: SkitProps; t: number}> = ({p, t}) => (<>
  {p.lines.map((ln, i) => {
    if (!ln.react) return null;
    const a = ln.start + ln.dur * 0.55, b = (p.lines[i + 1]?.start ?? p.exitAt) + 0.2;
    if (t < a || t > b) return null;
    const s = pop(t, a), x = Lx(POS[ln.react.who]) + 40, y = Lx(FLOOR - (ln.react.who === 'lan' ? 10 : 0) - 74) + Math.sin(t * 5) * 8;
    return <div key={i} style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, textAlign: 'center', fontSize: 100, transform: `scale(${s})`}}>{ln.react.emoji}</div>;
  })}
</>);

const Bubble: React.FC<{p: SkitProps; t: number}> = ({p, t}) => {
  const ln = p.lines.find((l) => t >= l.start && t < l.start + l.dur);
  if (!ln) return null;
  const x = Lx(POS[ln.who]), y = Lx(FLOOR - (ln.who === 'lan' ? 10 : 0) - 80);
  const dots = '•'.repeat(1 + (Math.floor(t * 5) % 3));
  return <div style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 80, borderRadius: 40, background: '#ffffff', border: '5px solid #17121f',
    fontFamily: T.sans, fontWeight: 800, fontSize: 44, color: '#17121f', textAlign: 'center', lineHeight: '70px'}}>{dots}</div>;
};

export const PixelSkit: React.FC<SkitProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  const end = t >= p.endAt, et = t - p.endAt;
  const ts = pop(t, 0.1);
  return (
    <AbsoluteFill style={{background: '#f4e3c3'}}>
      <World t={t} p={p} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 420, background: '#f6ecd8', borderBottom: '6px solid #3a2a20'}} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 110, padding: '26px 30px', borderRadius: 34, background: '#ffffff', border: '6px solid #3a2a20',
        boxShadow: '0 10px 0 #3a2a20', fontFamily: T.sans, fontWeight: 800, fontSize: 62, textAlign: 'center', color: '#3a2a20', transform: `scale(${ts})`}}>{p.title}</div>
      <div style={{position: 'absolute', left: Lx(6), top: Lx(156), width: Lx(28), height: Lx(9), fontFamily: T.sans, fontWeight: 800, fontSize: 28, color: '#0f3d22', textAlign: 'center', lineHeight: `${Lx(9)}px`}}>LỐI RA</div>
      <Meter p={p} t={t} />
      {!end && <Bubble p={p} t={t} />}
      <Reactions p={p} t={t} />
      {!end && <Caption p={p} t={t} />}
      {end && (<AbsoluteFill style={{background: `rgba(23,18,31,${Math.min(0.72, et * 1.2)})`}}>
        <div style={{position: 'absolute', left: 60, right: 60, top: 900, textAlign: 'center', fontFamily: T.sans, fontWeight: 800}}>
          <div style={{fontSize: 60, color: '#ffffff', transform: `scale(${pop(et, 0.2)})`}}>{p.endTop}</div>
          <div style={{fontSize: 78, color: '#ffd34d', marginTop: 30, WebkitTextStroke: '3px #17121f', transform: `scale(${pop(et, 0.9)})`}}>{p.endBig}</div>
        </div>
      </AbsoluteFill>)}
      <div style={{position: 'absolute', right: 40, top: 40, fontFamily: T.sans, fontWeight: 600, fontSize: 26, color: 'rgba(58,42,32,.6)'}}>Giọng AI · ITERA</div>
    </AbsoluteFill>
  );
};
