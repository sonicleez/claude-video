/**
 * AnimeAssets — anime-proportioned pixel-art cast and detailed sets for the "Cắt giảm nhân sự" skit.
 * Drawn as SVG in a 4x (sprites) / 3x (sets) viewBox and rasterised small with crispEdges, so every
 * shape lands on hard pixels. scripts/render_anime_assets.sh renders each frame to public/cast/anime/.
 */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

const OUT = '#33232d', SKIN = '#f6d4ba', SKIN_SH = '#e3ab8f', SKIN_HL = '#fde6d4', BLUSH = '#f19a9a', WHITE = '#fbfaf7';
const SW = 5;

type Who = 'hung' | 'lan' | 'nam' | 'binh' | 'tre' | 'bin' | 'na' | 'lanp' | 'lk1' | 'lk2' | 'lk3' | 'lk4' | 'lk5' | 'lk6' | 'bo' | 'mc';
const LK = ['lk1', 'lk2', 'lk3', 'lk4', 'lk5', 'lk6'];
const isLan = (w: string) => w === 'lan' || w === 'lanp' || LK.includes(w);
export type Expr = 'neutral' | 'angry' | 'shocked' | 'nervous' | 'smug' | 'closed' | 'cry';

export const SPRITES: [Who, Expr, 0 | 1][] = [];
for (const w of ['hung', 'lan'] as Who[]) for (const e of ['neutral', 'angry', 'shocked', 'nervous', 'smug', 'closed'] as Expr[]) {
  SPRITES.push([w, e, 0]); if (e !== 'closed') SPRITES.push([w, e, 1]);
}
SPRITES.push(['nam', 'nervous', 0], ['nam', 'nervous', 1], ['nam', 'smug', 0], ['binh', 'closed', 0], ['binh', 'neutral', 0], ['binh', 'neutral', 1],
  ['tre', 'smug', 0], ['tre', 'smug', 1], ['tre', 'neutral', 0]);
for (const e of ['neutral', 'angry', 'shocked', 'nervous', 'cry'] as Expr[]) SPRITES.push(['bin', e, 0], ['bin', e, 1]);
SPRITES.push(['lan', 'cry', 0], ['lan', 'cry', 1]);
for (const w of LK) SPRITES.push([w as Who, 'neutral', 0]);
SPRITES.push(['lk3', 'neutral', 1], ['nam', 'neutral', 0], ['nam', 'neutral', 1]);
for (const e of ['neutral', 'angry', 'nervous', 'closed'] as Expr[]) SPRITES.push(['bo', e, 0], ['bo', e, 1]);
for (const e of ['neutral', 'angry', 'smug', 'shocked', 'closed'] as Expr[]) SPRITES.push(['mc', e, 0], ['mc', e, 1]);
for (const e of ['neutral', 'angry', 'shocked', 'nervous', 'cry'] as Expr[]) SPRITES.push(['lanp', e, 0], ['lanp', e, 1]);
SPRITES.push(['lanp', 'closed', 0]);
SPRITES.push(['na', 'angry', 0], ['na', 'angry', 1], ['na', 'cry', 0], ['na', 'cry', 1], ['na', 'shocked', 0], ['na', 'neutral', 0]);
export const spriteName = (s: [Who, Expr, number]) => `${s[0]}_${s[1]}_${s[2]}`;
export const BGS = ['office', 'desk', 'factory', 'machines_run', 'machines_stop', 'road', 'car', 'rays_red', 'rays_gold', 'rays_purple', 'party', 'home', 'dinner', 'peach'] as const;

const HAIR: Record<Who, [string, string]> = {hung: ['#231c29', '#4a405c'], lan: ['#3a2726', '#6e4b45'], nam: ['#4d3427', '#7a5644'], binh: ['#b9b9c2', '#e2e2e8'], tre: ['#231c29', '#4a405c'], bin: ['#231c29', '#4a405c'], na: ['#4a2e26', '#7a5244'], lanp: ['#6a4232', '#9a6a52'],
  lk1: ['#2a1e22', '#5a4448'], lk2: ['#4a2e22', '#80563e'], lk3: ['#5a3a2a', '#94684c'], lk4: ['#1e1820', '#4a4050'], lk5: ['#3a2a22', '#6e5244'], lk6: ['#2a2230', '#6a5a80'], bo: ['#a8a8b2', '#d8d8e0'], mc: ['#77717f', '#bdb7c4']};
const IRIS: Record<Who, [string, string]> = {hung: ['#3a2c26', '#7a5a44'], lan: ['#5a2c2c', '#b0644e'], nam: ['#3a3026', '#7a6444'], binh: ['#3a3026', '#7a6444'], tre: ['#26303a', '#4a6a8a'], bin: ['#3a2c26', '#7a5a44'], na: ['#4a2c3a', '#a0608a'], lanp: ['#5a2c2c', '#b0644e'], lk1: ['#5a2c2c', '#b0644e'], lk2: ['#5a2c2c', '#b0644e'], lk3: ['#5a2c2c', '#b0644e'], lk4: ['#5a2c2c', '#b0644e'], lk5: ['#5a2c2c', '#b0644e'], lk6: ['#5a2c2c', '#b0644e'], bo: ['#3a3026', '#7a6444'], mc: ['#3a2c26', '#7a5a44']};

const P: React.FC<{d: string; f: string; s?: boolean; w?: number; o?: number}> = ({d, f, s = true, w = SW, o}) =>
  <path d={d} fill={f} stroke={s ? OUT : 'none'} strokeWidth={w} strokeLinejoin="round" opacity={o} />;
const L: React.FC<{d: string; c?: string; w?: number}> = ({d, c = OUT, w = 3.2}) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const mx = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${640 - +x} ${y}`); // mirror around x=320

// ---------- face parts
const Eye: React.FC<{who: Who; e: Expr; side: -1 | 1}> = ({who, e, side}) => {
  const cx = 320 + side * 40, cy = 206, [ir, ir2] = IRIS[who]; const id = `ec${side}`;
  if (e === 'cry') return (<g><L d={side < 0 ? `M ${cx - 26} ${cy - 14} L ${cx + 18} ${cy} L ${cx - 26} ${cy + 12}` : `M ${cx + 26} ${cy - 14} L ${cx - 18} ${cy} L ${cx + 26} ${cy + 12}`} w={7} />
    <path d={`M ${cx - 8} ${cy + 14} Q ${cx - 14} ${cy + 60} ${cx - 6} ${cy + 96} Q ${cx + 4} ${cy + 60} ${cx + 6} ${cy + 14} Z`} fill="#9fd8f4" stroke="#4a8ab0" strokeWidth={2.5} /></g>);
  if (e === 'closed') return <L d={side < 0 ? `M ${cx - 28} ${cy} Q ${cx} ${cy + 14} ${cx + 26} ${cy - 2}` : `M ${cx - 26} ${cy - 2} Q ${cx} ${cy + 14} ${cx + 28} ${cy}`} w={4.3} />;
  const white = `M ${cx - 30} ${cy + 2} C ${cx - 26} ${cy - 24} ${cx + 24} ${cy - 26} ${cx + 30} ${cy - 4} C ${cx + 26} ${cy + 20} ${cx - 22} ${cy + 24} ${cx - 30} ${cy + 2} Z`;
  const shock = e === 'shocked'; const look = e === 'nervous' ? -side * 0 + 6 : 0;
  const rx = shock ? 9 : 17, ry = shock ? 12 : 23;
  let lid: string | null = null;
  if (e === 'angry') lid = side < 0 ? `M ${cx - 40} ${cy - 40} L ${cx + 40} ${cy - 40} L ${cx + 40} ${cy - 2} L ${cx - 40} ${cy - 22} Z` : `M ${cx - 40} ${cy - 40} L ${cx + 40} ${cy - 40} L ${cx + 40} ${cy - 22} L ${cx - 40} ${cy - 2} Z`;
  if (e === 'smug') lid = `M ${cx - 40} ${cy - 40} L ${cx + 40} ${cy - 40} L ${cx + 40} ${cy - 6} L ${cx - 40} ${cy - 6} Z`;
  const cute = who === 'lanp' || who === 'hung';
  return (<g transform={`translate(${cx} ${cy + (cute ? 4 : 0)}) scale(${cute ? 1.3 : 1.16} ${cute ? 1.36 : 1.16}) translate(${-cx} ${-cy})`}>
    <defs><clipPath id={id}><path d={white} /></clipPath></defs>
    <path d={white} fill={WHITE} />
    <g clipPath={`url(#${id})`}>
      <ellipse cx={cx + look} cy={cy + 3} rx={rx} ry={ry} fill={ir} />
      <ellipse cx={cx + look} cy={cy + 11} rx={rx * 0.72} ry={ry * 0.5} fill={ir2} />
      <ellipse cx={cx + look} cy={cy + 2} rx={rx * 0.45} ry={ry * 0.45} fill="#1a1218" />
      <circle cx={cx + look - rx * 0.4} cy={cy - ry * 0.4} r={shock ? 3 : 7.5} fill="#fff" /><circle cx={cx + look + rx * 0.1} cy={cy - ry * 0.55} r={shock ? 0 : 3} fill="#fff" />
      <circle cx={cx + look + rx * 0.4} cy={cy + ry * 0.45} r={shock ? 2 : 3} fill="#fff" />
      {!cute && <path d={`M ${cx - 40} ${cy - 30} L ${cx + 40} ${cy - 30} L ${cx + 40} ${cy - 14} Q ${cx} ${cy - 22} ${cx - 40} ${cy - 14} Z`} fill="rgba(60,30,40,.18)" />}
      {cute && !shock && <circle cx={cx + look + rx * 0.05} cy={cy + ry * 0.1} r={4} fill="#fff" opacity={0.9} />}
      {lid && <path d={lid} fill={SKIN} />}
    </g>
    {e === 'angry' ? <L d={side < 0 ? `M ${cx - 34} ${cy - 18} L ${cx + 34} ${cy + 2}` : `M ${cx - 34} ${cy + 2} L ${cx + 34} ${cy - 18}`} w={5.6} />
      : e === 'smug' ? <L d={`M ${cx - 34} ${cy - 6} Q ${cx} ${cy - 12} ${cx + 34} ${cy - 6}`} w={5.6} />
      : <L d={side < 0 ? `M ${cx - 34} ${cy + 2} C ${cx - 28} ${cy - 26} ${cx + 18} ${cy - 28} ${cx + 26} ${cy - 12}` : `M ${cx + 34} ${cy + 2} C ${cx + 28} ${cy - 26} ${cx - 18} ${cy - 28} ${cx - 26} ${cy - 12}`} w={5.6} />}
    <L d={`M ${cx + side * 30} ${cy - 10} L ${cx + side * 42} ${cy - 18}`} w={3.7} />
    {isLan(who) && e !== 'smug' && e !== 'angry' && <><L d={`M ${cx + side * 22} ${cy - 22} L ${cx + side * 30} ${cy - 34}`} w={2.5} /><L d={`M ${cx + side * 10} ${cy - 26} L ${cx + side * 14} ${cy - 36}`} w={2.5} /></>}
    {!cute && <L d={`M ${cx - 22} ${cy + 20} Q ${cx} ${cy + 26} ${cx + 22} ${cy + 18}`} w={1.9} />}
  </g>);
};
const Brow: React.FC<{who: Who; e: Expr; side: -1 | 1}> = ({who, e, side}) => {
  const cx = 320 + side * 40, cy = 206, c = who === 'binh' || who === 'bo' ? '#8e8e98' : HAIR[who][0];
  const inner = side < 0 ? 1 : -1; // inner end direction
  let d = `M ${cx - 26} ${cy - 42} Q ${cx} ${cy - 52} ${cx + 26} ${cy - 44}`;
  if (e === 'angry') d = `M ${cx - inner * 26} ${cy - 54} L ${cx + inner * 24} ${cy - 36}`;
  if (e === 'nervous' || e === 'cry') d = `M ${cx - inner * 26} ${cy - 40} L ${cx + inner * 22} ${cy - 54}`;
  if (e === 'shocked') d = `M ${cx - 24} ${cy - 58} Q ${cx} ${cy - 70} ${cx + 24} ${cy - 58}`;
  if (e === 'smug') d = side < 0 ? `M ${cx - 26} ${cy - 44} Q ${cx} ${cy - 50} ${cx + 26} ${cy - 44}` : `M ${cx - 26} ${cy - 52} Q ${cx} ${cy - 62} ${cx + 26} ${cy - 50}`;
  return <L d={d} c={c} w={who === 'binh' || who === 'bo' ? 10 : 8} />;
};
const Mouth: React.FC<{e: Expr; open: boolean}> = ({e, open}) => {
  if (e === 'cry') return <g><path d={open ? 'M 290 258 Q 320 250 350 258 Q 352 306 320 310 Q 288 306 290 258 Z' : 'M 296 262 Q 320 256 344 262 Q 344 290 320 292 Q 296 290 296 262 Z'} fill="#6e2632" stroke={OUT} strokeWidth={3} strokeLinejoin="round" /><ellipse cx={320} cy={open ? 296 : 282} rx={12} ry={6} fill="#e46a78" /></g>;
  if (open || e === 'shocked') {
    if (e === 'shocked') return <g><ellipse cx={320} cy={280} rx={13} ry={17} fill="#6e2632" stroke={OUT} strokeWidth={3.1} /><ellipse cx={320} cy={290} rx={7} ry={5} fill="#e46a78" /></g>;
    const big = e === 'angry';
    return (<g><path d={big ? 'M 296 264 Q 320 258 344 264 Q 340 300 320 302 Q 300 300 296 264 Z' : 'M 302 266 Q 320 262 338 266 Q 334 292 320 294 Q 306 292 302 266 Z'} fill="#6e2632" stroke={OUT} strokeWidth={3.1} strokeLinejoin="round" />
      <path d={big ? 'M 300 266 L 340 266 L 338 274 L 302 274 Z' : 'M 305 268 L 335 268 L 333 274 L 307 274 Z'} fill="#fff" />
      <ellipse cx={320} cy={big ? 292 : 286} rx={big ? 12 : 9} ry={5} fill="#e46a78" /></g>);
  }
  if (e === 'angry') return <L d="M 302 278 Q 320 266 338 278" w={3.1} />;
  if (e === 'nervous') return <L d="M 300 274 L 308 268 L 316 276 L 324 268 L 332 276 L 340 270" w={2.5} />;
  if (e === 'smug') return <L d="M 302 270 Q 322 284 342 264" w={3.1} />;
  if (e === 'closed') return <L d="M 304 270 Q 320 282 336 270" w={3.1} />;
  return <L d="M 306 272 Q 320 280 334 272" w={3.1} />;
};

// ---------- hair
const HairBack: React.FC<{who: Who; hi?: boolean; hc?: [string, string]}> = ({who, hi, hc}) => {
  const [c, hl] = hc ?? HAIR[who];
  if (who === 'bo') return <P d="M 226 210 C 214 112 262 70 322 70 C 384 70 428 112 416 210 Z" f={c} />;
  if (who === 'lk1') return <P d="M 218 214 C 200 96 256 50 320 50 C 384 50 440 96 422 214 L 430 300 Q 420 318 398 314 L 242 314 Q 220 318 210 300 Z" f={c} />;
  if (who === 'lk2') return (<g><P d="M 222 214 C 206 100 258 54 320 54 C 382 54 434 100 418 214 Z" f={c} />
    <P d="M 382 74 C 450 60 486 120 470 210 C 460 270 432 330 446 400 C 404 360 400 290 416 220 C 426 170 414 120 380 100 Z" f={c} /><path d="M 452 120 Q 466 200 444 290" fill="none" stroke={hl} strokeWidth={6} strokeLinecap="round" /></g>);
  if (who === 'lk3') return (<g><P d="M 220 214 C 198 100 256 50 320 50 C 384 50 442 100 420 214 C 446 280 420 330 446 390 C 466 440 430 500 404 520 C 410 470 380 440 392 400 L 248 400 C 260 440 230 470 236 520 C 210 500 174 440 194 390 C 220 330 194 280 220 214 Z" f={c} />
    <path d="M 420 260 Q 446 320 420 380 Q 444 430 420 480" fill="none" stroke={hl} strokeWidth={6} strokeLinecap="round" /><path d="M 220 260 Q 194 320 220 380 Q 196 430 220 480" fill="none" stroke={hl} strokeWidth={6} strokeLinecap="round" /></g>);
  if (who === 'lk4') return (<g><P d="M 222 214 C 200 100 256 52 320 52 C 384 52 440 100 418 214 L 430 520 Q 380 560 320 556 Q 260 560 210 520 Z" f={c} />
    <path d="M 404 300 L 412 520" fill="none" stroke={hl} strokeWidth={6} strokeLinecap="round" /></g>);
  if (who === 'lk5') return <P d="M 222 214 C 206 100 258 54 320 54 C 382 54 434 100 418 214 L 410 270 L 230 270 Z" f={c} />;
  if (who === 'lk6') return <P d="M 226 200 C 214 96 262 58 322 58 C 384 58 428 96 416 200 L 410 236 L 232 236 Z" f={c} />;
  if (who === 'lanp') return (<g>
    <P d="M 216 214 C 194 96 254 46 322 46 C 390 46 448 96 426 214 C 452 260 438 300 456 340 C 470 376 446 410 422 420 C 430 392 410 372 414 350 L 228 350 C 232 372 212 392 220 420 C 196 410 172 376 186 340 C 204 300 190 260 216 214 Z" f={c} />
    <path d="M 428 250 Q 448 290 432 330 Q 446 360 430 396" fill="none" stroke={hl} strokeWidth={6} strokeLinecap="round" /><path d="M 212 250 Q 192 290 208 330 Q 194 360 210 396" fill="none" stroke={hl} strokeWidth={6} strokeLinecap="round" /></g>);
  if (hi) {const [c2, h2] = [c, hl]; return (<g>
    <ellipse cx={320} cy={34} rx={58} ry={46} fill={c2} stroke={OUT} strokeWidth={SW} />
    <L d="M 276 26 Q 320 0 364 26" c={h2} w={4.3} /><L d="M 272 50 Q 320 24 368 50" c={h2} w={3.7} />
    <L d="M 356 16 L 398 -10" c="#c9a24c" w={6} /><circle cx={400} cy={-12} r={8} fill="#e8d08a" stroke={OUT} strokeWidth={2.5} />
    <path d="M 226 214 C 208 104 258 64 320 64 C 382 64 432 104 414 214 Z" fill={c2} stroke={OUT} strokeWidth={SW} /></g>);}
  if (who === 'lan' || who === 'lanp' || who === 'mc') return (<g><circle cx={320} cy={58} r={52} fill={c} stroke={OUT} strokeWidth={SW} /><L d="M 290 40 Q 320 22 350 40" c={HAIR.lan[1]} w={4.3} />
    <path d="M 226 214 C 208 104 258 58 320 58 C 382 58 432 104 414 214 Z" fill={c} stroke={OUT} strokeWidth={SW} />
    <path d="M 282 100 L 358 100 L 352 116 L 288 116 Z" fill="#e8869e" stroke={OUT} strokeWidth={3.1} /></g>);
  if (who === 'na') return (<g><ellipse cx={206} cy={250} rx={40} ry={70} fill={c} stroke={OUT} strokeWidth={5} transform="rotate(18 206 250)" /><ellipse cx={434} cy={250} rx={40} ry={70} fill={c} stroke={OUT} strokeWidth={5} transform="rotate(-18 434 250)" />
    <path d="M 224 214 C 208 100 258 56 322 56 C 388 56 434 102 416 214 Z" fill={c} stroke={OUT} strokeWidth={5} /></g>);
  if (who === 'binh' || who === 'tre') return <path d="M 226 230 C 214 150 240 110 320 110 C 400 110 426 150 414 230 Z" fill={c} stroke={OUT} strokeWidth={SW} />;
  return <path d="M 224 214 C 208 100 258 56 322 56 C 388 56 434 102 416 214 Z" fill={c} stroke={OUT} strokeWidth={SW} />;
};
const HairFront: React.FC<{who: Who; hi?: boolean; hc?: [string, string]; noHat?: boolean; noLocks?: boolean}> = ({who, hi, hc, noHat, noLocks}) => {
  const [c, hl] = hc ?? HAIR[who];
  if (who === 'bo') return (<g><P d="M 230 206 C 222 118 266 76 322 74 C 382 76 422 118 412 206 L 402 170 C 392 142 372 126 346 120 C 316 132 282 140 252 150 C 242 166 236 184 234 206 Z" f={c} />
    <path d="M 270 108 Q 320 90 370 104" fill="none" stroke={hl} strokeWidth={8} strokeLinecap="round" /><path d="M 300 120 L 296 146" fill="none" stroke={OUT} strokeWidth={2.5} /></g>);
  if (who === 'lk1') return (<g><P d="M 224 220 C 214 110 262 62 320 62 C 380 62 428 110 416 220 L 418 300 Q 404 270 400 200 Q 400 168 392 156 Q 320 170 248 156 Q 240 168 240 200 Q 236 270 222 300 Z" f={c} />
    <path d="M 266 96 Q 320 80 374 96 L 370 108 Q 320 94 270 110 Z" fill={hl} /><path d="M 300 158 L 304 120 M 340 158 L 336 120" fill="none" stroke={OUT} strokeWidth={2.5} /></g>);
  if (who === 'lk2') return (<g><P d="M 228 214 C 218 116 262 64 320 62 C 380 64 424 116 412 214 L 402 190 C 396 160 380 136 356 122 C 330 150 290 168 244 172 C 238 186 234 200 232 216 Z" f={c} />
    <path d="M 270 98 Q 320 80 370 98 L 366 110 Q 320 94 274 112 Z" fill={hl} /><P d="M 372 82 L 396 70 L 404 92 L 382 104 Z" f="#f06a96" w={3} /></g>);
  if (who === 'lk3') return (<g><P d="M 226 214 C 216 116 262 62 320 60 C 380 62 426 116 414 214 L 404 252 C 400 190 372 140 320 128 C 268 140 240 190 236 252 Z" f={c} />
    <P d="M 238 132 Q 320 92 402 132 L 398 148 Q 320 110 242 148 Z" f="#ffffff" w={3} /><circle cx={392} cy={132} r={14} fill="#f4c2d8" stroke={OUT} strokeWidth={3} />
    <path d="M 270 100 Q 320 84 370 100" fill="none" stroke={hl} strokeWidth={8} strokeLinecap="round" /></g>);
  if (who === 'lk4') return (<g><P d="M 226 214 C 216 116 262 62 320 60 C 380 62 426 116 414 214 L 406 300 C 402 220 380 150 324 128 L 320 120 L 316 128 C 260 150 238 220 234 300 Z" f={c} />
    <path d="M 270 100 Q 320 84 370 100" fill="none" stroke={hl} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={404 + Math.cos(i * 1.256) * 12} cy={150 + Math.sin(i * 1.256) * 12} rx={10} ry={7} fill="#f6f0e2" stroke={OUT} strokeWidth={2} transform={`rotate(${i * 72} ${404 + Math.cos(i * 1.256) * 12} ${150 + Math.sin(i * 1.256) * 12})`} />)}<circle cx={404} cy={150} r={6} fill="#e8c24a" stroke={OUT} strokeWidth={2} /></g>);
  if (who === 'lk5') return (<g><P d="M 228 214 C 218 116 262 64 320 62 C 380 64 424 116 412 214 L 402 200 C 396 160 370 132 330 124 C 300 150 270 166 240 170 C 236 186 234 200 232 216 Z" f={c} />
    <path d="M 270 98 Q 320 80 370 98 L 366 110 Q 320 94 274 112 Z" fill={hl} />
    {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={404 + (i % 2 ? 8 : -6)} cy={250 + i * 42} rx={26} ry={26} fill={c} stroke={OUT} strokeWidth={4} />)}
    <P d="M 396 500 L 420 500 L 416 520 L 400 520 Z" f="#e9a98e" w={3} /><P d="M 398 520 Q 408 560 392 580 Q 412 570 422 520 Z" f={c} w={3} /></g>);
  if (who === 'lk6') return (<g><P d="M 228 200 C 220 108 264 64 322 62 C 384 64 426 108 414 200 L 404 176 C 380 140 340 126 290 130 C 270 150 250 170 236 200 Z" f={c} />
    <P d="M 300 70 C 330 40 400 50 420 110 C 390 96 350 100 312 120 Z" f={c} w={3.7} /><path d="M 330 72 Q 380 66 408 100" fill="none" stroke={hl} strokeWidth={7} strokeLinecap="round" />
    <circle cx={232} cy={262} r={6} fill="#d0d4de" stroke={OUT} strokeWidth={2} /><circle cx={408} cy={262} r={6} fill="#d0d4de" stroke={OUT} strokeWidth={2} /></g>);
  if (who === 'hung') return (<g>
    <P d="M 228 196 C 220 112 262 62 322 60 C 386 60 428 106 416 196 L 404 156 C 398 136 384 122 364 114 L 374 156 L 346 120 L 332 150 L 312 116 L 288 152 L 292 118 C 262 130 246 150 238 178 Z" f={c} />
    <P d="M 330 62 C 338 30 372 22 388 36 C 368 36 352 44 344 64 Z" f={c} w={3.7} />
    <path d="M 290 84 Q 320 76 350 82 L 348 90 Q 320 84 292 92 Z" fill={hl} />
    <path d="M 252 140 L 262 120 L 266 142 Z" fill={hl} /><path d="M 392 130 L 400 146 L 388 146 Z" fill={hl} />
  </g>);
  if (who === 'lanp') return (<g>
    <P d="M 224 220 C 212 112 262 60 322 58 C 384 60 430 112 418 220 L 410 262 C 408 214 400 174 384 148 C 360 132 330 128 300 138 C 330 118 352 100 360 88 C 320 104 270 140 246 196 C 240 220 238 246 238 270 Z" f={c} />
    <P d="M 222 200 C 204 250 210 300 222 330 C 214 300 230 270 238 250 C 240 230 236 210 232 196 Z" f={c} w={3.7} />
    <P d="M 418 200 C 436 250 430 300 418 330 C 426 300 412 270 404 250 C 400 230 404 210 410 196 Z" f={c} w={3.7} />
    <path d="M 276 96 Q 320 78 366 92" fill="none" stroke={hl} strokeWidth={9} strokeLinecap="round" />
    <path d="M 262 170 Q 300 126 352 100" fill="none" stroke={hl} strokeWidth={5} strokeLinecap="round" />
  </g>);
  if (hi) {const [c2, h2] = [c, hl]; return (<g>
    <P d="M 230 214 C 220 116 262 66 320 64 C 380 66 422 116 410 214 L 404 196 C 398 150 372 112 320 104 C 268 112 242 150 236 196 Z" f={c2} />
    <L d="M 250 150 Q 268 96 316 78" c={h2} w={3.7} /><L d="M 390 150 Q 372 96 324 78" c={h2} w={3.7} /><L d="M 272 96 Q 296 80 316 76" c={h2} w={3} /><L d="M 368 96 Q 344 80 324 76" c={h2} w={3} />
    <P d="M 232 196 C 226 214 228 232 236 244 C 240 230 240 214 238 200 Z" f={c2} w={3.1} /><P d={mx('M 232 196 C 226 214 228 232 236 244 C 240 230 240 214 238 200 Z')} f={c2} w={3.1} />
  </g>);}
  if (who === 'lan' || who === 'lanp' || who === 'mc') return (<g>
    <P d="M 228 214 C 218 118 262 66 320 64 C 380 66 424 118 412 214 L 400 262 C 398 210 390 160 366 128 C 356 160 336 176 310 186 C 324 160 326 136 320 118 C 300 150 276 170 246 180 C 240 204 238 234 242 264 Z" f={c} />
    {!noLocks && <><P d="M 230 180 C 220 240 224 300 238 336 C 246 300 248 240 248 196 Z" f={c} w={3.7} />
    <P d={mx('M 230 180 C 220 240 224 300 238 336 C 246 300 248 240 248 196 Z')} f={c} w={3.7} /></>}
    <path d="M 262 100 Q 320 80 378 100 L 374 112 Q 320 94 266 112 Z" fill={hl} />
    <path d="M 234 230 L 240 214 L 242 260 Z" fill={hl} />
  </g>);
  if (who === 'na') return (<g>
    <P d="M 228 214 C 218 116 262 66 320 64 C 380 66 424 116 412 214 L 404 166 Q 320 184 236 166 Z" f={c} />
    <path d="M 270 98 Q 320 82 370 98 L 366 108 Q 320 94 274 110 Z" fill={hl} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${320 + sd * 104} 178)`}><P d="M 0 0 L -30 -22 L -30 22 Z" f="#c8464f" /><P d="M 0 0 L 30 -22 L 30 22 Z" f="#c8464f" /><circle r={9} fill="#a83640" stroke={OUT} strokeWidth={3} /></g>)}
    {!noHat && <><P d="M 320 -40 L 268 76 Q 320 88 372 76 Z" f="#e2bb4e" /><path d="M 304 0 L 336 0 L 344 24 L 296 24 Z" fill="#c8464f" /><path d="M 288 40 L 352 40 L 360 62 L 280 62 Z" fill="#3e9468" /><circle cx={320} cy={-44} r={14} fill="#f2efe8" stroke={OUT} strokeWidth={3} /></>}
  </g>);
  if (who === 'nam' || who === 'bin') return (<g>
    <P d="M 228 200 C 216 110 262 60 322 58 C 388 60 430 110 414 200 L 398 150 L 392 176 L 370 130 L 360 160 L 336 124 L 322 156 L 300 124 L 290 158 L 268 130 L 260 170 L 246 146 Z" f={c} />
    <path d="M 266 94 Q 320 76 372 92 L 368 104 Q 320 88 270 106 Z" fill={hl} />
  </g>);
  if (who === 'binh') return (<g>
    <P d="M 222 168 C 222 34 418 34 418 168 Z" f="#2c3d63" />
    <P d="M 214 150 L 426 150 L 428 186 L 212 186 Z" f="#243356" />
    {[240, 270, 300, 330, 360, 390].map((x) => <L key={x} d={`M ${x} 154 L ${x} 182`} c="#1a2644" w={2.5} />)}
    <circle cx={320} cy={50} r={14} fill="#2c3d63" stroke={OUT} strokeWidth={3.7} />
    <P d="M 222 186 L 238 186 L 236 236 L 226 226 Z" f={c} w={3.1} /><P d={mx('M 222 186 L 238 186 L 236 236 L 226 226 Z')} f={c} w={3.1} />
  </g>);
  // tre: cap
  return (<g>
    <P d="M 226 176 C 226 40 414 40 414 176 Z" f="#2c3d63" />
    <P d="M 214 164 L 446 164 C 462 172 456 192 430 190 L 214 190 Z" f="#1d2a4a" />
    <P d="M 300 104 L 340 104 L 344 140 L 320 152 L 296 140 Z" f="#d9b44a" w={3.1} />
    <P d="M 222 190 L 240 190 L 238 230 L 228 220 Z" f={c} w={3.1} /><P d={mx('M 222 190 L 240 190 L 238 230 L 228 220 Z')} f={c} w={3.1} />
  </g>);
};

// ---------- outfits (torso, arms, legs)
type Fit = {noLocks?: boolean; noHat?: boolean; highBun?: boolean; noTie?: boolean; pearls?: boolean; rectGlasses?: boolean; goldGlasses?: boolean; top: string; topSh: string; sleeve: string; sleeveSh: string; cuff: string; pants: string; shoe: string; skirt?: string; shorts?: boolean; shortSleeve?: boolean};
const FIT: Record<Who, Fit> = {
  hung: {top: '#a9cbee', topSh: '#86a9cf', sleeve: '#a9cbee', sleeveSh: '#86a9cf', cuff: '#d6e7f8', pants: '#212b45', shoe: '#5a3a2a'},
  lan: {top: '#f19ab6', topSh: '#d77a98', sleeve: '#f19ab6', sleeveSh: '#d77a98', cuff: '#ffffff', pants: '#2b3552', shoe: '#2a2230', skirt: '#2b3552'},
  nam: {top: '#5f9a66', topSh: '#4a7d52', sleeve: '#5f9a66', sleeveSh: '#4a7d52', cuff: '#4a7d52', pants: '#3e5a86', shoe: '#e8e4dc'},
  binh: {top: '#3f5c8c', topSh: '#314a74', sleeve: '#3f5c8c', sleeveSh: '#314a74', cuff: '#314a74', pants: '#1f2a44', shoe: '#1a1a22'},
  bin: {top: '#e2b04a', topSh: '#c3912e', sleeve: '#e2b04a', sleeveSh: '#c3912e', cuff: '#c3912e', pants: '#3e6aa8', shoe: '#c8464f', shorts: true, shortSleeve: true},
  na: {top: '#f6f3ec', topSh: '#d9d2c4', sleeve: '#f6f3ec', sleeveSh: '#d9d2c4', cuff: '#d9d2c4', pants: '#f6f3ec', shoe: '#c8464f', skirt: '#f6f3ec', shortSleeve: true},
  lanp: {top: '#9e3d56', topSh: '#9e3d56', sleeve: '#9e3d56', sleeveSh: '#9e3d56', cuff: '#ffffff', pants: '#9e3d56', shoe: '#2a2230', skirt: '#9e3d56'},
  lk1: {top: '#efe6d6', topSh: '#d3c6ae', sleeve: '#efe6d6', sleeveSh: '#d3c6ae', cuff: '#ffffff', pants: '#2f3a56', shoe: '#2a2230'},
  lk2: {top: '#ffffff', topSh: '#dcd8d0', sleeve: '#ffffff', sleeveSh: '#dcd8d0', cuff: '#dcd8d0', pants: '#5a86c0', shoe: '#f2efe8', shorts: true, shortSleeve: true},
  lk3: {top: '#c7b2ee', topSh: '#a990d6', sleeve: '#c7b2ee', sleeveSh: '#a990d6', cuff: '#a990d6', pants: '#c7b2ee', shoe: '#ffffff', skirt: '#c7b2ee', shortSleeve: true},
  lk4: {top: '#9cc8ec', topSh: '#7aa8d2', sleeve: '#9cc8ec', sleeveSh: '#7aa8d2', cuff: '#7aa8d2', pants: '#ffffff', shoe: '#e8c9a8'},
  lk5: {top: '#f3e2c8', topSh: '#d9c2a2', sleeve: '#e9a98e', sleeveSh: '#cc8a70', cuff: '#cc8a70', pants: '#8fae9a', shoe: '#b48a6a', skirt: '#8fae9a'},
  lk6: {top: '#2c2a34', topSh: '#1a1820', sleeve: '#2c2a34', sleeveSh: '#1a1820', cuff: '#1a1820', pants: '#1e2232', shoe: '#14101a'},
  bo: {top: '#eef0f2', topSh: '#eef0f2', sleeve: '#8a6a50', sleeveSh: '#8a6a50', cuff: '#76583f', pants: '#4a4a52', shoe: '#3a2a22'},
  mc: {top: '#f1e6f2', topSh: '#d8c6dc', sleeve: '#7e4f9c', sleeveSh: '#653d82', cuff: '#653d82', pants: '#3a2f46', shoe: '#2a2230', skirt: '#3a2f46'},
  tre: {top: '#3f5c8c', topSh: '#314a74', sleeve: '#3f5c8c', sleeveSh: '#314a74', cuff: '#314a74', pants: '#1f2a44', shoe: '#1a1a22'},
};
const TORSO = 'M 204 362 C 232 342 282 336 320 336 C 358 336 408 342 436 362 C 466 374 472 402 468 440 C 462 520 452 580 446 620 C 440 680 438 720 434 752 Q 320 774 206 752 C 202 720 200 680 194 620 C 188 580 178 520 172 440 C 168 402 174 374 204 362 Z';
const Arm: React.FC<{f: Fit; side: -1 | 1; who: Who}> = ({f, side, who}) => {
  const tr = (d: string) => side < 0 ? d : mx(d);
  const path = 'M 206 392 C 184 470 172 540 176 602 C 180 680 184 740 186 792';
  if (f.shortSleeve) {const up = 'M 206 392 C 194 440 186 480 182 516';
    return (<g><path d={tr(path)} fill="none" stroke={OUT} strokeWidth={56} strokeLinecap="round" /><path d={tr(path)} fill="none" stroke={SKIN} strokeWidth={48} strokeLinecap="round" />
      <path d={tr('M 196 560 C 196 660 200 740 202 790')} fill="none" stroke={SKIN_SH} strokeWidth={10} strokeLinecap="round" />
      <path d={tr(up)} fill="none" stroke={OUT} strokeWidth={70} strokeLinecap="butt" /><path d={tr(up)} fill="none" stroke={f.sleeve} strokeWidth={62} strokeLinecap="butt" />
      <P d={tr('M 156 806 C 150 840 160 872 182 878 C 204 880 214 852 210 806 Z')} f={SKIN} w={4.3} /><P d={tr('M 206 820 C 222 826 226 846 214 856 L 204 842 Z')} f={SKIN} w={3.7} /></g>);}
  return (<g>
    <path d={tr(path)} fill="none" stroke={OUT} strokeWidth={62} strokeLinecap="round" />
    <path d={tr(path)} fill="none" stroke={f.sleeve} strokeWidth={54} strokeLinecap="round" />
    <path d={tr('M 218 410 C 200 480 194 540 196 602 C 200 680 202 740 202 790')} fill="none" stroke={f.sleeveSh} strokeWidth={8.7} strokeLinecap="round" />
    <L d={tr('M 150 590 Q 168 604 188 592')} w={2.5} /><L d={tr('M 152 612 Q 166 620 180 614')} c={f.sleeveSh} w={2.5} />
    <P d={tr('M 160 782 Q 160 774 170 774 L 202 774 Q 212 774 212 782 L 212 800 Q 212 808 202 808 L 170 808 Q 160 808 160 800 Z')} f={f.cuff} w={3.7} />
    {who === 'hung' && <circle cx={side < 0 ? 200 : 440} cy={791} r={5} fill="#fff" stroke={OUT} strokeWidth={1.9} />}
    <P d={tr('M 156 806 C 150 840 160 872 182 878 C 204 880 214 852 210 806 Z')} f={SKIN} w={4.3} />
    <P d={tr('M 206 820 C 222 826 226 846 214 856 L 204 842 Z')} f={SKIN} w={3.7} />
    {[166, 178, 190].map((x) => <L key={x} d={tr(`M ${x} 850 L ${x + 1} 872`)} c={SKIN_SH} w={2.5} />)}
  </g>);
};
const Legs: React.FC<{f: Fit; who: Who}> = (pp) => <g transform="translate(320 740) scale(1.2 0.6) translate(-320 -740)"><LegsRaw {...pp} /></g>;
const LegsRaw: React.FC<{f: Fit; who: Who}> = ({f, who}) => {
  const shoeL = 'M 238 1478 L 304 1478 L 306 1540 L 214 1544 C 204 1544 204 1520 222 1512 Z';
  if (who === 'lk3') return <LegsRaw f={f} who="lanp" />;
  if (who === 'lk4') return (<g>
    <P d="M 222 740 Q 272 730 318 740 Q 318 1100 314 1480 Q 270 1488 226 1480 Q 214 1100 222 740 Z" f={f.pants} /><P d={mx('M 222 740 Q 272 730 318 740 Q 318 1100 314 1480 Q 270 1488 226 1480 Q 214 1100 222 740 Z')} f={f.pants} />
    <P d={shoeL} f={f.shoe} /><P d={mx(shoeL)} f={f.shoe} />
    <P d="M 236 740 Q 320 752 404 740 Q 420 1100 428 1420 Q 320 1440 212 1420 Q 220 1100 236 740 Z" f={f.top} />
    <path d="M 370 750 Q 404 1000 408 1424 Q 386 1430 364 1432 Q 372 1100 370 750 Z" fill={f.topSh} />
    <path d="M 270 800 Q 260 1100 248 1400" fill="none" stroke="#c4e0f6" strokeWidth={9} strokeLinecap="round" />
    {[0, 1].map((i) => <g key={i} transform={`translate(${300 + i * 50} ${1000 + i * 200})`}><circle r={18} fill="#f6f0e2" stroke={OUT} strokeWidth={2.5} /><circle r={7} fill="#e8c24a" /></g>)}
  </g>);
  if (who === 'lk5') return (<g>
    <P d="M 246 1250 Q 276 1246 306 1250 Q 300 1370 296 1486 Q 277 1490 258 1486 Q 254 1370 246 1250 Z" f={SKIN} /><P d={mx('M 246 1250 Q 276 1246 306 1250 Q 300 1370 296 1486 Q 277 1490 258 1486 Q 254 1370 246 1250 Z')} f={SKIN} />
    <P d="M 252 1476 L 300 1476 L 304 1520 L 222 1540 C 210 1540 214 1518 232 1510 Z" f={f.shoe} /><P d={mx('M 252 1476 L 300 1476 L 304 1520 L 222 1540 C 210 1540 214 1518 232 1510 Z')} f={f.shoe} />
    <P d="M 210 700 Q 320 690 430 700 Q 456 1000 470 1290 Q 320 1316 170 1290 Q 184 1000 210 700 Z" f={f.skirt!} />
    <path d="M 380 712 Q 430 900 446 1296 Q 420 1302 396 1304 Q 394 1000 380 712 Z" fill="rgba(0,0,0,.15)" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${250 + i * 46} 760 Q ${236 + i * 54} 1000 ${214 + i * 66} 1296`} fill="none" stroke="rgba(0,0,0,.12)" strokeWidth={3} />)}
  </g>);
  if (who === 'lk6') return (<g>
    <P d="M 230 744 Q 272 734 316 740 Q 312 1000 306 1300 Q 300 1400 300 1440 L 250 1440 Q 244 1300 238 1100 Q 228 950 230 744 Z" f={f.pants} /><P d={mx('M 230 744 Q 272 734 316 740 Q 312 1000 306 1300 Q 300 1400 300 1440 L 250 1440 Q 244 1300 238 1100 Q 228 950 230 744 Z')} f={f.pants} />
    <path d="M 252 900 L 300 910 M 248 1120 L 296 1128" fill="none" stroke="#3a4260" strokeWidth={4} /><path d={mx('M 252 900 L 300 910 M 248 1120 L 296 1128')} fill="none" stroke="#3a4260" strokeWidth={4} />
    <P d="M 240 1380 L 308 1380 L 310 1540 L 210 1546 C 200 1546 200 1516 220 1508 Q 236 1460 240 1380 Z" f={f.shoe} /><P d={mx('M 240 1380 L 308 1380 L 310 1540 L 210 1546 C 200 1546 200 1516 220 1508 Q 236 1460 240 1380 Z')} f={f.shoe} />
    <L d="M 206 1536 L 310 1532" c="#5a5468" w={6} /><L d={mx('M 206 1536 L 310 1532')} c="#5a5468" w={6} />
  </g>);
  if (f.shorts) return (<g>
    <P d="M 246 1000 Q 276 996 306 1000 Q 306 1150 300 1250 Q 296 1370 296 1486 Q 277 1490 258 1486 Q 256 1370 250 1250 Q 242 1150 246 1000 Z" f={SKIN} /><P d={mx('M 246 1000 Q 276 996 306 1000 Q 306 1150 300 1250 Q 296 1370 296 1486 Q 277 1490 258 1486 Q 256 1370 250 1250 Q 242 1150 246 1000 Z')} f={SKIN} />
    <P d="M 254 1420 L 300 1420 L 298 1466 L 256 1466 Z" f="#f2efe8" w={3} /><P d={mx('M 254 1420 L 300 1420 L 298 1466 L 256 1466 Z')} f="#f2efe8" w={3} />
    <P d="M 222 740 Q 272 730 318 740 Q 318 900 314 1050 Q 270 1058 228 1050 Q 220 900 222 740 Z" f={f.pants} /><P d={mx('M 222 740 Q 272 730 318 740 Q 318 900 314 1050 Q 270 1058 228 1050 Q 220 900 222 740 Z')} f={f.pants} />
    <path d="M 290 760 L 314 760 L 312 1046 L 292 1046 Z" fill="rgba(0,0,0,.18)" /><path d={mx('M 290 760 L 314 760 L 312 1046 L 292 1046 Z')} fill="rgba(0,0,0,.18)" />
    <P d="M 238 1478 L 304 1478 L 306 1540 L 214 1544 C 204 1544 204 1520 222 1512 Z" f={f.shoe} /><P d={mx('M 238 1478 L 304 1478 L 306 1540 L 214 1544 C 204 1544 204 1520 222 1512 Z')} f={f.shoe} />
    <L d="M 214 1536 L 306 1532" c="#f2efe8" w={6} /><L d={mx('M 214 1536 L 306 1532')} c="#f2efe8" w={6} />
  </g>);
  if (f.skirt && who === 'na') return (<g>
    <P d="M 246 960 Q 276 956 306 960 Q 306 1150 300 1250 Q 296 1370 296 1486 Q 277 1490 258 1486 Q 256 1370 250 1250 Q 242 1150 246 960 Z" f={SKIN} /><P d={mx('M 246 960 Q 276 956 306 960 Q 306 1150 300 1250 Q 296 1370 296 1486 Q 277 1490 258 1486 Q 256 1370 250 1250 Q 242 1150 246 960 Z')} f={SKIN} />
    <P d="M 254 1420 L 300 1420 L 298 1466 L 256 1466 Z" f="#f2efe8" w={3} /><P d={mx('M 254 1420 L 300 1420 L 298 1466 L 256 1466 Z')} f="#f2efe8" w={3} />
    <P d="M 238 1478 L 304 1478 L 306 1540 L 214 1544 C 204 1544 204 1520 222 1512 Z" f={f.shoe} /><P d={mx('M 238 1478 L 304 1478 L 306 1540 L 214 1544 C 204 1544 204 1520 222 1512 Z')} f={f.shoe} />
    <L d="M 240 1494 L 300 1494" c="#33232d" w={4} /><L d={mx('M 240 1494 L 300 1494')} c="#33232d" w={4} />
    <P d="M 206 700 Q 320 690 434 700 Q 470 860 478 990 Q 320 1016 162 990 Q 170 860 206 700 Z" f={f.skirt} />
    <path d="M 380 712 Q 430 760 464 980 Q 430 990 400 994 Q 396 860 380 712 Z" fill="rgba(0,0,0,.15)" />
    <path d="M 162 990 Q 320 1016 478 990 L 478 1006 Q 320 1032 162 1006 Z" fill="#f0b8c8" stroke={OUT} strokeWidth={3} />
  </g>);
  if (f.skirt) return (<g>
    <P d="M 246 1050 Q 276 1046 306 1050 Q 306 1150 300 1250 Q 296 1370 296 1486 Q 277 1490 258 1486 Q 256 1370 250 1250 Q 242 1150 246 1050 Z" f={SKIN} /><P d={mx('M 246 1050 Q 276 1046 306 1050 Q 306 1150 300 1250 Q 296 1370 296 1486 Q 277 1490 258 1486 Q 256 1370 250 1250 Q 242 1150 246 1050 Z')} f={SKIN} />
    {who !== 'lanp' && <><path d="M 284 1060 L 298 1060 L 292 1480 L 286 1480 Z" fill={SKIN_SH} /><path d={mx('M 284 1060 L 298 1060 L 292 1480 L 286 1480 Z')} fill={SKIN_SH} /></>}
    <P d="M 252 1476 L 300 1476 L 304 1520 L 222 1540 C 210 1540 214 1518 232 1510 Z" f={f.shoe} /><P d={mx('M 252 1476 L 300 1476 L 304 1520 L 222 1540 C 210 1540 214 1518 232 1510 Z')} f={f.shoe} />
    <P d="M 292 1516 L 304 1516 L 304 1548 L 294 1548 Z" f={f.shoe} w={3.1} /><P d={mx('M 292 1516 L 304 1516 L 304 1548 L 294 1548 Z')} f={f.shoe} w={3.1} />
    <P d="M 212 700 Q 320 690 428 700 Q 440 880 442 1062 Q 320 1080 198 1062 Q 200 880 212 700 Z" f={f.skirt} />
    {who !== 'lanp' && <path d="M 380 712 Q 404 708 424 712 Q 434 880 436 1058 Q 418 1064 400 1066 Q 394 880 380 712 Z" fill="rgba(0,0,0,.18)" />}<L d="M 320 980 L 320 1068" w={3.1} />
  </g>);
  return (<g>
    <P d="M 226 744 Q 272 734 318 740 Q 316 950 312 1150 Q 308 1320 304 1488 Q 276 1494 246 1488 Q 240 1320 236 1150 Q 224 950 226 744 Z" f={f.pants} /><P d={mx('M 226 744 Q 272 734 318 740 Q 316 950 312 1150 Q 308 1320 304 1488 Q 276 1494 246 1488 Q 240 1320 236 1150 Q 224 950 226 744 Z')} f={f.pants} />
    <path d="M 290 760 L 314 760 L 306 1480 L 290 1480 Z" fill="rgba(0,0,0,.2)" /><path d={mx('M 290 760 L 314 760 L 306 1480 L 290 1480 Z')} fill="rgba(0,0,0,.2)" />
    <L d="M 262 800 L 258 1460" c="rgba(255,255,255,.12)" w={2.5} /><L d={mx('M 262 800 L 258 1460')} c="rgba(255,255,255,.12)" w={2.5} />
    {who === 'nam' && <><L d="M 250 1140 Q 272 1150 296 1140" c="#5a78a6" w={3.1} /><L d={mx('M 250 1140 Q 272 1150 296 1140')} c="#5a78a6" w={3.1} /></>}
    <P d={shoeL} f={f.shoe} /><P d={mx(shoeL)} f={f.shoe} />
    <L d="M 214 1536 L 306 1532" c={who === 'nam' ? '#b8b4ac' : '#14101a'} w={3.7} /><L d={mx('M 214 1536 L 306 1532')} c={who === 'nam' ? '#b8b4ac' : '#14101a'} w={3.7} />
    <path d="M 226 1500 L 244 1494 L 240 1506 Z" fill="rgba(255,255,255,.35)" /><path d={mx('M 226 1500 L 244 1494 L 240 1506 Z')} fill="rgba(255,255,255,.35)" />
  </g>);
};
const Torso: React.FC<{who: Who; f: Fit}> = ({who, f}) => {
  const shade = <path d="M 400 372 C 440 380 458 400 456 440 C 450 520 442 580 436 620 C 430 680 428 720 424 750 Q 400 758 380 760 C 386 640 396 500 400 372 Z" fill={f.topSh} />;
  if (who === 'bo' || who === 'mc') return <Torso who="lk5" f={f} />;
  if (who === 'lk1') return <Torso who="lan" f={f} />;
  if (who === 'lk3') return <Torso who="lanp" f={f} />;
  if (who === 'lk2') return (<g><P d={TORSO} f={f.top} />{shade}
    {[460, 540, 620, 700].map((y) => <path key={y} d={`M 178 ${y} Q 320 ${y + 16} 462 ${y}`} fill="none" stroke="#3e6aa8" strokeWidth={14} />)}
    <path d="M 278 340 Q 320 384 362 340" fill="none" stroke={f.topSh} strokeWidth={14} /><path d="M 278 340 Q 320 384 362 340" fill="none" stroke={OUT} strokeWidth={3} /></g>);
  if (who === 'lk4') return (<g><P d="M 204 362 C 232 342 282 336 320 336 C 358 336 408 342 436 362 C 466 374 472 402 468 440 C 456 520 444 580 440 640 C 438 690 436 730 434 760 L 206 760 C 204 730 202 690 200 640 C 196 580 184 520 172 440 C 168 402 174 374 204 362 Z" f={f.top} />{shade}
    <P d="M 284 318 L 356 318 L 360 352 Q 320 362 280 352 Z" f={f.top} w={3.7} /><L d="M 320 352 L 320 362" w={3} />
    <path d="M 320 362 Q 372 380 420 372" fill="none" stroke={f.topSh} strokeWidth={4} />{[384, 400, 416].map((x) => <circle key={x} cx={x} cy={376} r={4} fill="#ffffff" stroke={OUT} strokeWidth={1.6} />)}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${250 + i * 60} ${560 + (i % 2) * 70})`}><circle r={16} fill="#f6f0e2" stroke={OUT} strokeWidth={2.5} /><circle r={6} fill="#e8c24a" /></g>)}</g>);
  if (who === 'lk5') return (<g><P d={TORSO} f={f.top} />
    <P d="M 280 338 Q 302 344 320 362 Q 338 344 360 338 Q 372 352 368 366 Q 344 360 320 386 Q 296 360 272 366 Q 268 352 280 338 Z" f="#ffffff" w={3} />
    <P d="M 204 362 C 232 342 270 338 288 340 Q 300 500 292 760 L 206 752 C 200 680 194 600 186 520 C 178 440 176 392 204 362 Z" f={f.sleeve} /><P d={mx('M 204 362 C 232 342 270 338 288 340 Q 300 500 292 760 L 206 752 C 200 680 194 600 186 520 C 178 440 176 392 204 362 Z')} f={f.sleeve} />
    <path d="M 392 380 C 436 400 452 460 446 540 C 442 640 438 710 434 750 L 406 754 C 410 620 404 480 392 380 Z" fill={f.sleeveSh} />
    {[440, 520, 600, 680].map((y) => <circle key={y} cx={300} cy={y} r={6} fill="#f3e2c8" stroke={OUT} strokeWidth={1.9} />)}
    {[0, 1, 2, 3].map((i) => <L key={i} d={`M 214 ${470 + i * 70} L 276 ${470 + i * 70}`} c={f.sleeveSh} w={2.5} />)}</g>);
  if (who === 'lk6') return (<g><P d={TORSO} f="#f2efe8" />
    <P d="M 204 362 C 232 342 270 338 286 340 Q 300 470 290 760 L 206 752 C 200 680 194 600 186 520 C 178 440 176 392 204 362 Z" f={f.top} /><P d={mx('M 204 362 C 232 342 270 338 286 340 Q 300 470 290 760 L 206 752 C 200 680 194 600 186 520 C 178 440 176 392 204 362 Z')} f={f.top} />
    <P d="M 286 340 L 250 380 L 270 420 L 246 450 L 290 520 Z" f={f.topSh} w={3} /><P d={mx('M 286 340 L 250 380 L 270 420 L 246 450 L 290 520 Z')} f={f.topSh} w={3} />
    <L d="M 300 420 L 300 740" c="#b8bcc8" w={4} />{[480, 560].map((y) => <rect key={y} x={214} y={y} width={44} height={8} rx={3} fill="#b8bcc8" />)}
    <path d="M 300 380 Q 320 420 340 380" fill="none" stroke="#c8464f" strokeWidth={6} /></g>);
  if (who === 'hung') return (<g>
    <P d={TORSO} f={f.top} />{shade}
    <P d="M 288 332 Q 302 356 320 374 Q 310 388 300 396 Q 282 378 274 352 Q 280 340 288 332 Z" f="#d6e7f8" w={3.7} /><P d={mx('M 288 332 Q 302 356 320 374 Q 310 388 300 396 Q 282 378 274 352 Q 280 340 288 332 Z')} f="#d6e7f8" w={3.7} />
    {!f.noTie && <><P d="M 308 372 Q 320 368 332 372 Q 340 486 342 600 Q 332 616 320 628 Q 308 616 298 600 Q 300 486 308 372 Z" f="#e57a2c" w={3.7} />
    {[420, 470, 520, 570].map((y) => <L key={y} d={`M ${304 + (y - 400) * 0.04} ${y} L ${336 - (y - 400) * 0.04} ${y + 16}`} c="#b85a1e" w={3.1} />)}
    <P d="M 306 362 L 334 362 L 330 384 L 310 384 Z" f="#c8641f" w={3.7} /></>}
    <P d="M 210 404 Q 246 388 280 382 Q 298 460 320 530 Q 342 460 360 382 Q 394 388 430 404 C 446 480 452 560 450 620 C 448 680 444 720 440 742 Q 390 758 334 764 Q 326 750 320 742 Q 314 750 306 764 Q 250 758 200 742 C 196 720 192 680 190 620 C 188 560 194 480 210 404 Z" f="#202a44" />
    <path d="M 392 400 Q 414 402 430 408 C 446 480 450 560 448 620 C 446 680 442 716 438 738 Q 410 748 384 752 C 390 640 394 520 392 400 Z" fill="#171f36" />
    <L d="M 230 520 L 270 520" c="#3a4a6a" w={3.1} /><L d={mx('M 230 520 L 270 520')} c="#3a4a6a" w={3.1} />
    {[566, 616, 666, 716].map((y) => <circle key={y} cx={320} cy={y} r={7} fill="#cfa84e" stroke={OUT} strokeWidth={1.9} />)}
  </g>);
  if (who === 'lan') return (<g>
    <P d="M 206 362 C 232 342 282 336 320 336 C 358 336 408 342 434 362 C 462 374 468 402 464 440 C 456 520 444 572 440 610 C 436 650 440 682 432 706 Q 320 726 208 706 C 200 682 204 650 200 610 C 196 572 184 520 176 440 C 172 402 178 374 206 362 Z" f={f.top} />
    <path d="M 398 372 C 438 380 454 400 452 440 C 446 520 436 572 432 610 C 428 650 432 684 426 708 Q 404 714 384 716 C 388 600 394 480 398 372 Z" fill={f.topSh} />
    <P d="M 280 338 Q 320 330 360 338 Q 344 450 320 560 Q 296 450 280 338 Z" f="#ffffff" w={3.7} />
    <L d="M 292 352 Q 320 400 348 352" c="#d9b24a" w={2.5} /><P d="M 314 396 L 326 396 L 320 410 Z" f="#f3d47a" w={1.9} />
    <P d="M 282 336 Q 256 366 244 400 Q 262 418 274 436 Q 262 446 256 456 Q 288 512 316 566 Q 296 452 282 336 Z" f={f.topSh} w={3.7} /><P d={mx('M 282 336 Q 256 366 244 400 Q 262 418 274 436 Q 262 446 256 456 Q 288 512 316 566 Q 296 452 282 336 Z')} f={f.topSh} w={3.7} />
    {[600, 650].map((y) => <circle key={y} cx={320} cy={y} r={7} fill="#fff" stroke={OUT} strokeWidth={1.9} />)}
    <L d="M 232 560 L 282 560" c={f.topSh} w={3.1} /><L d={mx('M 232 560 L 282 560')} c={f.topSh} w={3.1} />
    <P d="M 362 470 L 412 470 L 412 502 L 362 502 Z" f="#ffffff" w={3.1} /><path d="M 370 480 L 404 480 L 404 492 L 370 492 Z" fill="#3a4a7a" />
  </g>);
  if (who === 'lanp') return (<g>
    <P d="M 206 362 C 232 342 282 336 320 336 C 358 336 408 342 434 362 C 462 374 468 402 464 440 C 456 520 444 572 440 610 C 436 650 440 682 432 706 Q 320 726 208 706 C 200 682 204 650 200 610 C 196 572 184 520 176 440 C 172 402 178 374 206 362 Z" f={f.top} />
    <path d="M 398 372 C 438 380 454 400 452 440 C 446 520 436 572 432 610 C 428 650 432 684 426 708 Q 404 714 384 716 C 388 600 394 480 398 372 Z" fill={f.topSh} />
    <P d="M 280 338 Q 320 330 360 338 Q 344 450 320 560 Q 296 450 280 338 Z" f="#ffffff" w={3.7} />
    <P d="M 290 336 L 320 372 L 300 392 L 276 352 Z" f="#ffffff" w={3} /><P d={mx('M 290 336 L 320 372 L 300 392 L 276 352 Z')} f="#ffffff" w={3} />
    <P d="M 282 336 Q 256 366 244 400 Q 262 418 274 436 Q 262 446 256 456 Q 288 512 316 566 Q 296 452 282 336 Z" f={f.topSh} w={3.7} /><P d={mx('M 282 336 Q 256 366 244 400 Q 262 418 274 436 Q 262 446 256 456 Q 288 512 316 566 Q 296 452 282 336 Z')} f={f.topSh} w={3.7} />
    {[600, 650].map((y) => <circle key={y} cx={320} cy={y} r={7} fill="#e3c06a" stroke={OUT} strokeWidth={1.9} />)}
    <L d="M 232 560 L 282 560" c={f.topSh} w={3.1} /><L d={mx('M 232 560 L 282 560')} c={f.topSh} w={3.1} />
  </g>);
  if (who === 'bin') return (<g><P d={TORSO} f={f.top} />{shade}
    <path d="M 278 340 Q 320 384 362 340" fill="none" stroke={f.topSh} strokeWidth={14} /><path d="M 278 340 Q 320 384 362 340" fill="none" stroke={OUT} strokeWidth={3} />
    <P d="M 320 470 L 334 506 L 372 508 L 342 532 L 352 570 L 320 548 L 288 570 L 298 532 L 268 508 L 306 506 Z" f="#f2efe8" w={3} /></g>);
  if (who === 'na') return (<g><P d={TORSO} f={f.top} />{shade}
    <P d="M 320 344 Q 286 330 262 348 Q 262 390 304 390 Q 318 380 320 360 Z" f="#f2efe8" w={3} /><P d={mx('M 320 344 Q 286 330 262 348 Q 262 390 304 390 Q 318 380 320 360 Z')} f="#f2efe8" w={3} />
    <P d="M 200 640 Q 320 660 440 640 L 442 680 Q 320 700 198 680 Z" f="#e68aa8" w={3} /><P d="M 300 650 L 270 700 L 300 690 Z" f="#e68aa8" w={3} /><P d="M 340 650 L 370 700 L 340 690 Z" f="#e68aa8" w={3} /></g>);
  if (who === 'nam') return (<g>
    <P d={TORSO} f={f.top} />{shade}
    <P d="M 280 338 Q 320 330 360 338 Q 356 560 352 762 Q 320 768 288 762 Q 284 560 280 338 Z" f="#f2efe8" w={3.7} />
    <P d="M 282 336 Q 262 376 252 420 Q 270 600 300 764 Q 258 762 210 754 C 200 640 196 520 204 420 Q 240 370 282 336 Z" f={f.top} w={3.7} /><P d={mx('M 282 336 Q 262 376 252 420 Q 270 600 300 764 Q 258 762 210 754 C 200 640 196 520 204 420 Q 240 370 282 336 Z')} f={f.top} w={3.7} />
    <L d="M 230 620 L 270 620" c={f.topSh} w={3.1} /><L d={mx('M 230 620 L 270 620')} c={f.topSh} w={3.1} />
  </g>);
  return (<g>
    <P d={TORSO} f={f.top} />{shade}
    <P d="M 286 334 Q 302 354 320 372 Q 308 384 296 392 Q 278 374 270 350 Q 276 340 286 334 Z" f={f.topSh} w={3.7} /><P d={mx('M 286 334 L 320 372 L 296 392 L 270 350 Z')} f={f.topSh} w={3.7} />
    <L d="M 320 372 L 320 700" c={f.topSh} w={3.1} />{[430, 500, 570, 640].map((y) => <circle key={y} cx={320} cy={y} r={6} fill="#cfd4de" stroke={OUT} strokeWidth={1.9} />)}
    <P d="M 234 440 Q 261 436 290 440 L 290 466 Q 261 488 232 466 Z" f={f.topSh} w={3.1} /><P d={mx('M 232 440 L 290 440 L 290 480 L 232 480 Z')} f={f.topSh} w={3.1} />
    <P d="M 362 410 L 410 410 L 406 438 L 366 438 Z" f="#d9b44a" w={3.1} />
    <P d="M 196 382 Q 222 368 250 362 Q 256 372 254 384 Q 228 392 202 402 Q 192 392 196 382 Z" f="#2a3d62" w={3.1} /><P d={mx('M 196 382 L 250 362 L 254 384 L 202 402 Z')} f="#2a3d62" w={3.1} />
    <P d="M 206 720 L 434 720 L 434 752 L 206 752 Z" f="#1a1a22" w={3.7} /><P d="M 302 716 L 338 716 L 338 756 L 302 756 Z" f="#cfd4de" w={3.1} />
  </g>);
};

// Season-1 costume pass (cast/CHARACTER_BIBLE.md): opt-in with s1 so older episodes keep their look
const S1FIT: Partial<Record<Who, Partial<Fit>>> = {
  hung: {pants: '#d8c4a0', shoe: '#6b4128', noTie: true, goldGlasses: true},
  mc: {top: '#f1e4d4', topSh: '#d9c8b2', sleeve: '#5b2c55', sleeveSh: '#43203f', cuff: '#43203f', skirt: undefined, pants: '#2b2630', pearls: true, highBun: true},
  bo: {top: '#6a4630', topSh: '#523422', sleeve: '#6a4630', sleeveSh: '#523422', cuff: '#523422', rectGlasses: true},
};
// Season-1 supporting cast built from existing bodies and hairstyles: body = outfit/face template, hair = hairstyle
export const S1ALIAS: Record<string, {body: Who; hair: Who; fit: Partial<Fit>; hc?: [string, string]; hi?: boolean}> = {
  trinh: {body: 'lk1', hair: 'lk1', hc: ['#18141c', '#463c4e'], fit: {top: '#7d808a', topSh: '#62656e', sleeve: '#7d808a', sleeveSh: '#62656e', cuff: '#62656e', pants: '#7d808a', skirt: '#7d808a', shoe: '#8a6a58'}},
  giang: {body: 'nam', hair: 'nam', hc: ['#1c1820', '#423a4a'], fit: {top: '#9a9ca4', topSh: '#7e8088', sleeve: '#9a9ca4', sleeveSh: '#7e8088', cuff: '#7e8088', pants: '#1f1f26', shoe: '#f2efe8'}},
  thu: {body: 'lk4', hair: 'mc', hc: ['#3a3236', '#7a7076'], fit: {noLocks: true, top: '#a9c8e6', topSh: '#88abcf', sleeve: '#a9c8e6', sleeveSh: '#88abcf', cuff: '#88abcf', pants: '#1f1c22', shoe: '#6a4a38'}},
  tam: {body: 'bo', hair: 'bo', hc: ['#5e5a60', '#9a969c'], fit: {top: '#f3f1ec', topSh: '#d9d5cc', sleeve: '#f3f1ec', sleeveSh: '#d9d5cc', cuff: '#d9d5cc', pants: '#2e3038', shoe: '#3a2a22'}},
  thao: {body: 'lk2', hair: 'lk2', hc: ['#2a1e1c', '#5a4440'], fit: {sleeve: '#7d9fcc', sleeveSh: '#6386b4', cuff: '#6386b4', pants: '#4f74a8', shorts: false, shortSleeve: false, shoe: '#f2efe8'}},
  ut: {body: 'mc', hair: 'lk6', hc: ['#1e1a20', '#4a4250'], fit: {top: '#f2c46a', topSh: '#d9a84e', sleeve: '#d9608a', sleeveSh: '#b8486e', cuff: '#b8486e', skirt: undefined, pants: '#2b2630', shoe: '#7a3a3a'}},
  na1: {body: 'na', hair: 'na', fit: {noHat: true}},
};
export const AnimeChar: React.FC<{who: Who | string; e: Expr; open: boolean; s1?: boolean}> = ({who: whoIn, e, open, s1}) => {
  const al = S1ALIAS[whoIn as string];
  const who: Who = al ? al.body : whoIn as Who, hairWho: Who = al ? al.hair : who, hc = al?.hc;
  const f: Fit = {...FIT[who], ...(s1 ? S1FIT[who] : {}), ...(al ? al.fit : {})};
  const kid = who === 'bin' || who === 'na';
  return (<g transform={`translate(0 ${kid ? 498 : 330})`}>
    <g transform="translate(320 300) scale(1.42) translate(-320 -300)"><HairBack who={hairWho} hi={f.highBun} hc={hc} /></g>
    <g transform={`translate(320 340) scale(${kid ? 0.8 : 0.9} ${kid ? 0.66 : 0.84}) translate(-320 -340)`}>
    <Legs f={f} who={who} />
    <g transform="translate(320 390) scale(1.04 0.8) translate(-320 -390)"><Arm f={f} side={-1} who={who} /><Arm f={f} side={1} who={who} /></g>
    <Torso who={who} f={f} />
    <P d="M 292 280 L 348 280 L 350 350 L 290 350 Z" f={SKIN} />
    {f.pearls && Array.from({length: 11}).map((_, i) => {const a = Math.PI * (0.1 + 0.8 * i / 10); return <circle key={i} cx={320 - Math.cos(a) * 46} cy={330 + Math.sin(a) * 40} r={7} fill="#fbf6ee" stroke="#8a7e76" strokeWidth={2} />;})}
    <path d="M 292 296 Q 320 336 348 296 L 348 324 Q 320 350 292 324 Z" fill={who === 'lanp' || who === 'hung' ? '#efc4a8' : SKIN_SH} />
    {who === 'hung' && <><P d="M 288 332 Q 302 356 320 374 Q 310 388 300 396 Q 282 378 274 352 Q 280 340 288 332 Z" f="#d6e7f8" w={3.7} /><P d={mx('M 288 332 Q 302 356 320 374 Q 310 388 300 396 Q 282 378 274 352 Q 280 340 288 332 Z')} f="#d6e7f8" w={3.7} />{!f.noTie && <P d="M 306 362 L 334 362 L 330 384 L 310 384 Z" f="#c8641f" w={3.7} />}</>}
    {who === 'lan' && <P d="M 282 336 Q 256 366 244 400 Q 262 418 274 436 Q 262 446 256 456 Q 288 512 316 566 Q 296 452 282 336 Z" f={f.topSh} w={3.7} />}
    {who === 'lan' && <P d={mx('M 282 336 Q 256 366 244 400 Q 262 418 274 436 Q 262 446 256 456 Q 288 512 316 566 Q 296 452 282 336 Z')} f={f.topSh} w={3.7} />}
    </g>
    <g transform="translate(320 300) scale(1.42) translate(-320 -300)">
    <P d="M 234 196 C 218 190 214 222 230 232 C 236 236 240 232 240 226 Z" f={SKIN} w={3.7} /><P d={mx('M 234 196 C 218 190 214 222 230 232 C 236 236 240 232 240 226 Z')} f={SKIN} w={3.7} />
    <P d="M 232 170 C 232 110 270 80 320 80 C 370 80 408 110 408 170 L 406 224 C 402 270 364 302 320 306 C 276 302 238 270 234 224 Z" f={SKIN} />
    {who !== 'lanp' && who !== 'hung' && <path d="M 400 214 C 396 256 362 292 320 302 C 352 286 382 256 390 216 Z" fill={SKIN_SH} />}
    <path d="M 252 236 L 262 230 L 262 244 Z" fill={SKIN_HL} />
    {(who === 'binh' || who === 'bo' || who === 'mc') && <><L d="M 286 128 Q 320 120 354 128" c={SKIN_SH} w={2.5} /><L d="M 292 140 Q 320 134 348 140" c={SKIN_SH} w={2.5} />
      <L d="M 236 214 L 246 220" c={SKIN_SH} w={2.5} /><L d="M 404 214 L 394 220" c={SKIN_SH} w={2.5} /></>}
    {who === 'lanp' || who === 'hung' ? <><ellipse cx={266} cy={250} rx={24} ry={11} fill="#f7a3ad" opacity={0.8} /><ellipse cx={374} cy={250} rx={24} ry={11} fill="#f7a3ad" opacity={0.8} /></>
      : <><ellipse cx={272} cy={246} rx={18} ry={7} fill={BLUSH} opacity={0.75} /><ellipse cx={368} cy={246} rx={18} ry={7} fill={BLUSH} opacity={0.75} /></>}
    {[262, 270, 278].map((x) => <L key={x} d={`M ${x} 242 L ${x - 4} 250`} c="#e07a80" w={1.2} />)}
    {[362, 370, 378].map((x) => <L key={x} d={`M ${x} 242 L ${x - 4} 250`} c="#e07a80" w={1.2} />)}
    <Eye who={who} e={e} side={-1} /><Eye who={who} e={e} side={1} />
    <Brow who={who} e={e} side={-1} /><Brow who={who} e={e} side={1} />
    {who === 'lanp' || who === 'hung' ? <L d="M 318 248 L 322 250" c="#d99a80" w={3} /> : <L d="M 324 236 L 318 252 L 327 254" c={SKIN_SH} w={2.5} />}
    {(who === 'binh' || who === 'bo') && <P d="M 288 262 C 300 248 316 252 320 258 C 324 252 340 248 352 262 C 340 266 330 264 320 266 C 310 264 300 266 288 262 Z" f="#d8d8de" w={2.5} />}
    <Mouth e={e} open={open} />
    <HairFront who={hairWho} hi={f.highBun} hc={hc} noHat={f.noHat} noLocks={f.noLocks} />
    {f.rectGlasses && <g fill="rgba(255,255,255,.12)" stroke="#55505a" strokeWidth={3.4}><rect x={240} y={184} width={74} height={46} rx={12} /><rect x={326} y={184} width={74} height={46} rx={12} /><path d="M 314 200 L 326 200" fill="none" /></g>}
    {who === 'hung' && <g fill="rgba(255,255,255,.12)" stroke={f.goldGlasses ? '#b08a3a' : '#2a2030'} strokeWidth={3.7}>
      {f.goldGlasses ? <><circle cx={276} cy={206} r={40} /><circle cx={364} cy={206} r={40} /></> : <><rect x={234} y={170} width={84} height={72} rx={30} /><rect x={322} y={170} width={84} height={72} rx={30} /></>}
      <path d="M 318 196 Q 320 190 322 196" fill="none" /><path d="M 234 196 L 222 190" fill="none" /><path d="M 406 196 L 418 190" fill="none" />
      <path d="M 252 186 L 266 186" stroke="#fff" strokeWidth={2.5} fill="none" /><path d="M 336 186 L 350 186" stroke="#fff" strokeWidth={2.5} fill="none" /></g>}
    {(e === 'nervous' || e === 'shocked') && <P d="M 414 120 C 426 140 430 156 418 162 C 406 156 408 140 414 120 Z" f="#8fd4f4" w={3.1} />}
    {e === 'angry' && <g stroke="#c8464f" strokeWidth={5.0} strokeLinecap="round"><path d="M 392 88 L 404 100" /><path d="M 418 88 L 406 100" /><path d="M 392 114 L 404 102" /><path d="M 418 114 L 406 102" /></g>}
    </g>
  </g>);
};

export const AnimeSprite: React.FC = () => {
  const f = useCurrentFrame(); const s = SPRITES[Math.min(f, SPRITES.length - 1)];
  return (<AbsoluteFill><svg width={320} height={800} viewBox="0 0 640 1600"><AnimeChar who={s[0]} e={s[1]} open={!!s[2]} /></svg></AbsoluteFill>);
};

// ---------- sets (viewBox 1080x1920 rendered at 360x640)
const rnd = (i: number) => {const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x);};

// natural forms: layered mountains with lit/shadow faces, pines and round-crown trees with light and shade
const Mtn: React.FC<{x: number; y: number; l: number; r: number; base: number; lit: string; sh: string; snow?: boolean}> = ({x, y, l, r, base, lit, sh, snow}) => {
  const j = (i: number, a: number) => (rnd(x + i * 7.3) - 0.5) * a;
  const left = `M ${x - l} ${base} L ${x - l * 0.62} ${y + (base - y) * 0.55 + j(1, 30)} L ${x - l * 0.35} ${y + (base - y) * 0.42 + j(2, 26)} L ${x - l * 0.14} ${y + (base - y) * 0.16 + j(3, 16)} L ${x} ${y}`;
  const right = `L ${x + r * 0.18} ${y + (base - y) * 0.2 + j(4, 16)} L ${x + r * 0.42} ${y + (base - y) * 0.38 + j(5, 26)} L ${x + r * 0.7} ${y + (base - y) * 0.6 + j(6, 30)} L ${x + r} ${base} Z`;
  return (<g><path d={left + right} fill={lit} />
    <path d={`M ${x} ${y} L ${x + r * 0.18} ${y + (base - y) * 0.2 + j(4, 16)} L ${x + r * 0.42} ${y + (base - y) * 0.38 + j(5, 26)} L ${x + r * 0.7} ${y + (base - y) * 0.6 + j(6, 30)} L ${x + r} ${base} L ${x + r * 0.08} ${base} L ${x + r * 0.12} ${y + (base - y) * 0.55} L ${x - r * 0.04} ${y + (base - y) * 0.25} Z`} fill={sh} />
    {[0.3, 0.5, 0.7].map((k, i) => <path key={i} d={`M ${x - l * k * 0.6} ${y + (base - y) * k} L ${x - l * k * 0.3} ${y + (base - y) * (k + 0.12)}`} stroke={sh} strokeWidth={3} opacity={0.6} />)}
    {snow && <path d={`M ${x - l * 0.14} ${y + (base - y) * 0.16} L ${x} ${y} L ${x + r * 0.18} ${y + (base - y) * 0.2} L ${x + r * 0.06} ${y + (base - y) * 0.15} L ${x - 6} ${y + (base - y) * 0.2} Z`} fill="#e9edf0" />}
  </g>);
};
const Pine: React.FC<{x: number; y: number; h: number; c?: string; d?: string}> = ({x, y, h, c = '#3f6a4a', d = '#2c4e38'}) => (<g>
  <rect x={x - h * 0.04} y={y - h * 0.18} width={h * 0.08} height={h * 0.2} fill="#5a3e2a" />
  {[0, 1, 2, 3].map((i) => {const w = h * (0.42 - i * 0.08), top = y - h * (0.18 + i * 0.2), tip = top - h * 0.34;
    return <g key={i}><path d={`M ${x - w} ${top} Q ${x - w * 0.4} ${top - h * 0.05} ${x} ${tip} Q ${x + w * 0.4} ${top - h * 0.05} ${x + w} ${top} Q ${x} ${top + h * 0.05} ${x - w} ${top} Z`} fill={c} />
      <path d={`M ${x} ${tip} Q ${x + w * 0.4} ${top - h * 0.05} ${x + w} ${top} Q ${x + w * 0.5} ${top + h * 0.03} ${x + w * 0.1} ${top + h * 0.02} Z`} fill={d} /></g>;})}
</g>);
const Tree: React.FC<{x: number; y: number; r: number; c?: string; d?: string; l?: string}> = ({x, y, r, c = '#4d7a54', d = '#36583e', l = '#6a9a6a'}) => (<g>
  <path d={`M ${x - r * 0.1} ${y} L ${x - r * 0.06} ${y - r * 0.9} L ${x + r * 0.06} ${y - r * 0.9} L ${x + r * 0.12} ${y} Z`} fill="#5a3e2a" /><path d={`M ${x} ${y - r * 0.7} L ${x - r * 0.3} ${y - r * 1.05}`} stroke="#5a3e2a" strokeWidth={r * 0.06} />
  {[[0, -1.4, 0.7], [-0.45, -1.15, 0.5], [0.45, -1.15, 0.52], [-0.2, -1.75, 0.5], [0.25, -1.7, 0.48]].map(([dx, dy, rr], i) => <circle key={i} cx={x + dx * r} cy={y + dy * r} r={rr * r} fill={c} />)}
  {[[0.3, -1.1, 0.45], [0.45, -1.5, 0.35], [0.1, -0.95, 0.4]].map(([dx, dy, rr], i) => <circle key={i} cx={x + dx * r} cy={y + dy * r} r={rr * r} fill={d} />)}
  {[[-0.35, -1.6, 0.22], [-0.5, -1.25, 0.18], [-0.05, -1.95, 0.2]].map(([dx, dy, rr], i) => <circle key={i} cx={x + dx * r} cy={y + dy * r} r={rr * r} fill={l} />)}
</g>);
const Grad: React.FC<{id: string; stops: [number, string][]}> = ({id, stops}) => <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>;
const City: React.FC<{x0: number; x1: number; y0: number; y1: number}> = ({x0, x1, y0, y1}) => {
  const far = [] as React.ReactNode[], near = [] as React.ReactNode[];
  for (let i = 0, x = x0; x < x1; i++) {const w = 50 + rnd(i) * 70, h = 160 + rnd(i + 50) * 320;
    far.push(<rect key={i} x={x} y={y1 - h - 120} width={w} height={h + 120} fill="#1d2546" />);
    for (let r = 0; r < h / 26; r++) for (let c = 0; c < w / 22 - 1; c++) if (rnd(i * 97 + r * 13 + c) > 0.72) far.push(<rect key={`${i}-${r}-${c}`} x={x + 8 + c * 22} y={y1 - h - 100 + r * 26} width={8} height={10} fill="#a8905a" />);
    x += w + 6;}
  for (let i = 0, x = x0 - 20; x < x1; i++) {const w = 90 + rnd(i + 200) * 110, h = 120 + rnd(i + 300) * 360;
    near.push(<rect key={i} x={x} y={y1 - h} width={w} height={h} fill={i % 3 ? '#283358' : '#2f3b64'} />);
    near.push(<rect key={`t${i}`} x={x} y={y1 - h} width={w} height={8} fill="#3d4a78" />);
    for (let r = 0; r < h / 34; r++) for (let c = 0; c < w / 30 - 1; c++) {const v = rnd(i * 71 + r * 7 + c * 3);
      if (v > 0.45) near.push(<rect key={`${i}-${r}-${c}`} x={x + 12 + c * 30} y={y1 - h + 20 + r * 34} width={14} height={18} fill={v > 0.92 ? '#86d0e4' : v > 0.6 ? '#e9c272' : '#b89656'} />);}
    if (i === 3) near.push(<rect key="neon" x={x + 14} y={y1 - h + 30} width={w - 28} height={26} fill="#c4508a" />);
    x += w + 4;}
  return <g>{far}{near}</g>;
};
const Office: React.FC = () => (<g>
  <defs><Grad id="sky" stops={[[0, '#0d1430'], [0.6, '#232a55'], [1, '#433660']]} /><Grad id="wall" stops={[[0, '#2a3150'], [1, '#232a44']]} /></defs>
  <rect width={1080} height={1920} fill="url(#wall)" />
  <rect width={1080} height={110} fill="#1b2034" />{[180, 540, 900].map((x) => <rect key={x} x={x - 90} y={40} width={180} height={30} fill="#d8dce8" />)}
  <rect x={130} y={210} width={820} height={880} fill="url(#sky)" />
  {Array.from({length: 40}).map((_, i) => <rect key={i} x={140 + rnd(i) * 800} y={220 + rnd(i + 9) * 300} width={4} height={4} fill="#c8cce0" />)}
  <circle cx={800} cy={330} r={60} fill="#33345e" /><circle cx={800} cy={330} r={40} fill="#e6e2cc" /><circle cx={812} cy={322} r={8} fill="#cfc9b0" />
  <City x0={130} x1={950} y0={210} y1={1090} />
  <path d="M 140 1090 L 420 210 L 520 210 L 240 1090 Z" fill="rgba(255,255,255,.05)" /><path d="M 560 1090 L 840 210 L 880 210 L 600 1090 Z" fill="rgba(255,255,255,.04)" />
  {Array.from({length: 11}).map((_, i) => <rect key={i} x={130} y={214 + i * 16} width={820} height={9} fill="#8b90a6" />)}
  <rect x={130} y={210} width={820} height={6} fill="#5a6078" />
  <rect x={110} y={190} width={860} height={24} fill="#141a2b" /><rect x={110} y={1086} width={860} height={30} fill="#141a2b" />
  <rect x={110} y={190} width={24} height={926} fill="#141a2b" /><rect x={946} y={190} width={24} height={926} fill="#141a2b" />
  <rect x={528} y={190} width={22} height={926} fill="#141a2b" /><rect x={110} y={640} width={860} height={16} fill="#141a2b" />
  <rect x={0} y={1116} width={1080} height={290} fill="#2e2a42" />{[0, 270, 540, 810].map((x) => <rect key={x} x={x + 20} y={1140} width={230} height={240} fill="none" stroke="#3b3654" strokeWidth={4.8} />)}
  <rect x={0} y={1110} width={1080} height={10} fill="#4a4462" />
  <rect x={980} y={120} width={100} height={990} fill="#3a2c26" />{Array.from({length: 5}).map((_, r) => <g key={r}><rect x={980} y={240 + r * 180} width={100} height={12} fill="#2a1e1a" />
    {Array.from({length: 4}).map((_, c) => <rect key={c} x={988 + c * 22} y={170 + r * 180 - rnd(r * 9 + c) * 30} width={18} height={70 + rnd(r * 9 + c) * 30} fill={['#7a3a3a', '#3a5a7a', '#c8a050', '#4a7a5a'][(r + c) % 4]} />)}</g>)}
  <rect x={20} y={980} width={90} height={130} fill="#8a5a3e" /><rect x={14} y={970} width={102} height={20} fill="#6a4430" />
  {Array.from({length: 9}).map((_, i) => <path key={i} d={`M 65 980 Q ${10 + i * 14} ${860 - rnd(i) * 160} ${-10 + i * 18} ${760 - rnd(i + 3) * 140}`} stroke={i % 2 ? '#4a7a52' : '#5f9466'} strokeWidth={15.6} fill="none" />)}
  <rect x={30} y={130} width={70} height={50} fill="#e8e2d2" stroke="#6a5a3a" strokeWidth={4.8} /><rect x={42} y={142} width={46} height={8} fill="#a8905a" />
</g>);
const Desk: React.FC = () => (<g>
  <rect x={0} y={1380} width={1080} height={56} fill="#8f5f40" /><rect x={0} y={1380} width={1080} height={10} fill="#b07a54" />
  {[1394, 1410, 1424].map((y, i) => <rect key={y} x={40 + i * 120} y={y} width={300 + i * 60} height={3} fill="#7a4e34" />)}
  <rect x={0} y={1436} width={1080} height={484} fill="#5a3825" />
  {[0, 360, 720].map((x) => <rect key={x} x={x + 30} y={1470} width={300} height={400} fill="#64402b" stroke="#4a2c1c" strokeWidth={4.8} />)}
  {Array.from({length: 14}).map((_, i) => <rect key={i} x={50 + rnd(i) * 900} y={1490 + rnd(i + 4) * 360} width={60 + rnd(i + 8) * 120} height={3} fill="#4e301f" />)}
  <rect x={0} y={1432} width={1080} height={6} fill="#33221a" />
  <rect x={470} y={1300} width={140} height={84} fill="#9aa0ae" stroke="#33232d" strokeWidth={4.8} /><rect x={530} y={1330} width={20} height={20} fill="#d8dce6" />
  <rect x={440} y={1374} width={200} height={12} fill="#7a808e" />
  <rect x={170} y={1300} width={64} height={82} fill="#cf6e2a" stroke="#33232d" strokeWidth={4.8} /><path d="M 234 1318 C 262 1318 262 1362 234 1362" stroke="#33232d" strokeWidth={6.0} fill="none" />
  <rect x={176} y={1306} width={14} height={60} fill="#e08a4a" />
  <rect x={700} y={1352} width={150} height={30} fill="#f2efe6" stroke="#33232d" strokeWidth={3.6} /><rect x={712} y={1340} width={140} height={14} fill="#e2ddd0" stroke="#33232d" strokeWidth={3.0} />
  <rect x={900} y={1310} width={40} height={72} fill="#3a4a6a" stroke="#33232d" strokeWidth={3.6} />{[906, 918, 930].map((x, i) => <rect key={x} x={x} y={1280 + i * 6} width={6} height={36} fill={['#c8464f', '#3a7ad8', '#222'][i]} />)}
  <rect x={250} y={1396} width={120} height={26} fill="#d8b45a" stroke="#33232d" strokeWidth={3.0} />
</g>);
const Factory: React.FC = () => (<g>
  <defs><Grad id="dsky" stops={[[0, '#7d9fbb'], [1, '#c9d6de']]} /></defs>
  <rect width={1080} height={1200} fill="url(#dsky)" />
  {[[120, 220], [560, 320], [880, 180]].map(([x, y], i) => <g key={i}>{[[0, 0, 50], [55, -22, 62], [120, -4, 52], [170, 12, 38], [-40, 14, 36]].map(([dx, dy, r], k) => <circle key={k} cx={x + dx} cy={y + dy} r={r} fill="#eef2f4" />)}
    <rect x={x - 76} y={y + 14} width={290} height={36} rx={18} fill="#dde4ea" /></g>)}
  <circle cx={880} cy={420} r={56} fill="#e2cf8e" />
  <Mtn x={300} y={820} l={420} r={380} base={1180} lit="#9fb2c4" sh="#8a9fb3" /><Mtn x={850} y={780} l={360} r={420} base={1180} lit="#a6b8c8" sh="#8a9fb3" />
  {Array.from({length: 12}).map((_, i) => <Tree key={i} x={i * 96 + rnd(i) * 30} y={1180} r={56 + rnd(i + 2) * 24} />)}
  <rect x={760} y={430} width={70} height={240} fill="#8a5444" stroke="#33232d" strokeWidth={4.8} />{[470, 520, 570, 620].map((y) => <rect key={y} x={760} y={y} width={70} height={6} fill="#6e4034" />)}
  {[0, 1, 2].map((i) => <rect key={i} x={770 + i * 30 - i * i * 4} y={370 - i * 60} width={60 + i * 20} height={50} fill="#dde2e6" opacity={0.8 - i * 0.2} />)}
  <path d="M 120 760 L 120 1180 L 900 1180 L 900 760 L 805 640 L 805 760 L 640 640 L 640 760 L 475 640 L 475 760 L 310 640 L 310 760 L 145 640 Z" fill="#a8735a" stroke="#33232d" strokeWidth={4.8} strokeLinejoin="round" />
  {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${145 + k * 165} 640 L ${145 + k * 165} 760 L ${310 + k * 165} 760 Z`} fill="#7d8794" stroke="#33232d" strokeWidth={3.6} />)}
  {Array.from({length: 13}).map((_, r) => <rect key={r} x={124} y={790 + r * 30} width={772} height={3} fill="#8e5e48" />)}
  {Array.from({length: 13}).map((_, r) => Array.from({length: 12}).map((_, c) => <rect key={`${r}${c}`} x={140 + c * 64 + (r % 2) * 32} y={790 + r * 30} width={3} height={30} fill="#8e5e48" />))}
  {[170, 320, 470, 760].map((x) => <g key={x}><rect x={x} y={830} width={110} height={80} fill="#4a5866" stroke="#33232d" strokeWidth={3.6} /><rect x={x + 8} y={838} width={44} height={64} fill="#9fb6c6" /><rect x={x + 58} y={838} width={44} height={64} fill="#8aa2b4" /><rect x={x + 12} y={842} width={8} height={40} fill="#d4e2ea" /></g>)}
  <rect x={580} y={950} width={170} height={230} fill="#7a8088" stroke="#33232d" strokeWidth={4.8} />{Array.from({length: 10}).map((_, i) => <rect key={i} x={584} y={960 + i * 22} width={162} height={4} fill="#5e646c" />)}
  <rect x={300} y={940} width={200} height={40} fill="#2f3f5a" stroke="#33232d" strokeWidth={3.0} /><rect x={316} y={952} width={168} height={8} fill="#d9b44a" />
  <rect x={0} y={1180} width={1080} height={740} fill="#6a6e76" /><rect x={0} y={1180} width={1080} height={14} fill="#8a8e96" />
  {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${rnd(i) * 1000} ${1240 + rnd(i + 5) * 600} l 40 12 l 30 -8 l 26 14`} stroke="#55585f" strokeWidth={2.4} fill="none" />)}
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 240 + 40} y={1700} width={140} height={14} fill="#d8d4c6" />)}
  <rect x={40} y={1000} width={190} height={190} fill="#d9d2c0" stroke="#33232d" strokeWidth={4.2} /><rect x={30} y={980} width={210} height={30} fill="#3f5c8c" stroke="#33232d" strokeWidth={3.6} />
  <rect x={70} y={1040} width={130} height={70} fill="#9fb6c6" stroke="#33232d" strokeWidth={3.0} /><rect x={78} y={1048} width={12} height={50} fill="#d4e2ea" />
  <Tree x={1010} y={1200} r={70} /><Tree x={40} y={1300} r={0} />
</g>);
const Machines: React.FC<{stop: boolean}> = ({stop}) => (<g>
  <rect width={1080} height={1920} fill="#2c3344" /><rect width={1080} height={120} fill="#1e2330" />
  {[60, 360, 660, 960].map((x) => <rect key={x} x={x} y={0} width={40} height={1150} fill="#252b3a" />)}
  {[300, 340].map((y) => <rect key={y} x={0} y={y} width={1080} height={22} fill="#6e7888" stroke="#1e2330" strokeWidth={2.4} />)}
  {[0, 1, 2].map((i) => <rect key={i} x={i * 400 + 150} y={290} width={30} height={84} fill="#5a6474" />)}
  {[110, 590].map((x) => <g key={x}>
    <rect x={x} y={520} width={380} height={560} fill="#8792a6" stroke="#33232d" strokeWidth={4.8} /><rect x={x} y={520} width={380} height={30} fill="#a2acbe" />
    <rect x={x + 30} y={580} width={200} height={110} fill="#1b2232" stroke="#33232d" strokeWidth={3.6} />
    {[0, 1, 2].map((k) => <rect key={k} x={x + 44} y={600 + k * 26} width={60 + rnd(x + k) * 100} height={12} fill={stop ? '#c8464f' : '#4ec08a'} />)}
    <circle cx={x + 290} cy={610} r={26} fill={stop ? '#c8464f' : '#3e9468'} stroke="#33232d" strokeWidth={3.6} /><circle cx={x + 340} cy={610} r={18} fill={stop ? '#6a3036' : '#cfa84e'} stroke="#33232d" strokeWidth={3.0} />
    <circle cx={x + 300} cy={690} r={36} fill="#e6e8ec" stroke="#33232d" strokeWidth={3.6} /><path d={`M ${x + 300} 690 L ${x + 300 + (stop ? -20 : 24)} ${690 - (stop ? 6 : 22)}`} stroke="#c8464f" strokeWidth={3.6} />
    {[[x + 120, 870, 90, '#cf6e2a'], [x + 280, 860, 66, '#c2c8d2']].map(([cx, cy, r, col], i) => <g key={i}>
      {Array.from({length: 10}).map((_, j) => <rect key={j} x={(cx as number) - 14} y={(cy as number) - (r as number) - 22} width={28} height={36} fill={col as string} stroke="#33232d" strokeWidth={3.0} transform={`rotate(${j * 36} ${cx} ${cy})`} />)}
      <circle cx={cx as number} cy={cy as number} r={r as number} fill={col as string} stroke="#33232d" strokeWidth={4.2} /><circle cx={cx as number} cy={cy as number} r={(r as number) * 0.35} fill="#2c3344" stroke="#33232d" strokeWidth={3.0} /></g>)}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={x + 20 + k * 90} y={1000} width={60} height={60} fill="#6e7888" stroke="#33232d" strokeWidth={2.4} />)}
  </g>)}
  <rect x={0} y={1080} width={1080} height={840} fill="#4a4f5a" />{Array.from({length: 12}).map((_, i) => <rect key={i} x={i * 100 - 20} y={1080} width={50} height={30} fill={i % 2 ? '#1e1e24' : '#d9b44a'} transform={`skewX(-30)`} />)}
  <rect x={0} y={1110} width={1080} height={70} fill="#1e2330" />{Array.from({length: 14}).map((_, i) => <circle key={i} cx={i * 80 + 20} cy={1145} r={18} fill="#7d8796" stroke="#33232d" strokeWidth={2.4} />)}
  {Array.from({length: 6}).map((_, i) => <rect key={i} x={rnd(i) * 1000} y={1240 + rnd(i + 2) * 500} width={80 + rnd(i + 4) * 80} height={4} fill="#3e434e" />)}
</g>);
const Road: React.FC = () => (<g>
  <defs><Grad id="rsky" stops={[[0, '#7d9fbb'], [1, '#d2dade']]} /></defs>
  <rect width={1080} height={1200} fill="url(#rsky)" />
  <circle cx={820} cy={330} r={56} fill="#e2cf8e" />
  <Mtn x={250} y={560} l={420} r={380} base={1110} lit="#9fb2c4" sh="#8499ae" snow /><Mtn x={760} y={500} l={380} r={460} base={1110} lit="#a6b8c8" sh="#8a9fb3" snow />
  <Mtn x={80} y={760} l={300} r={300} base={1110} lit="#7f97a8" sh="#687f92" /><Mtn x={560} y={720} l={320} r={340} base={1110} lit="#7a92a4" sh="#637a8e" /><Mtn x={1000} y={780} l={300} r={260} base={1110} lit="#7f97a8" sh="#687f92" />
  <path d="M -20 1110 C 160 930, 360 960, 520 1040 C 680 940, 900 930, 1100 1060 L 1100 1220 L -20 1220 Z" fill="#5f8a62" /><path d="M 520 1040 C 680 940, 900 930, 1100 1060 L 1100 1100 C 900 990, 700 990, 560 1070 Z" fill="#4e7654" />
  {Array.from({length: 18}).map((_, i) => <Pine key={i} x={i * 64 + 10 + rnd(i) * 20} y={1110 + rnd(i + 3) * 40 - (i > 8 ? 30 : 0)} h={60 + rnd(i + 9) * 50} c="#46704f" d="#335640" />)}
  <rect x={0} y={1150} width={1080} height={70} fill="#5b8a62" />
  {[60, 210, 880, 1010].map((x, i) => <Tree key={x} x={x} y={1200} r={52 + i * 6} />)}
  <rect x={0} y={1200} width={1080} height={30} fill="#9ca2aa" />{Array.from({length: 10}).map((_, i) => <rect key={i} x={i * 110 + 20} y={1170} width={12} height={50} fill="#c4c8ce" stroke="#33232d" strokeWidth={2.4} />)}
  <rect x={0} y={1176} width={1080} height={14} fill="#d2d6dc" stroke="#33232d" strokeWidth={2.4} />
  <rect x={0} y={1230} width={1080} height={300} fill="#4a4f5a" /><rect x={0} y={1230} width={1080} height={10} fill="#e8e4d8" /><rect x={0} y={1520} width={1080} height={10} fill="#e8e4d8" />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 240 + 40} y={1370} width={140} height={16} fill="#e8e4d8" />)}
  <rect x={0} y={1530} width={1080} height={390} fill="#5b8a62" />{Array.from({length: 30}).map((_, i) => <rect key={i} x={rnd(i) * 1060} y={1560 + rnd(i + 7) * 340} width={10} height={14} fill="#467052" />)}
</g>);
const Car: React.FC = () => (<g transform="translate(330 860) scale(1.0)">
  <path d="M 20 150 L 20 100 C 20 76 44 64 80 62 L 130 12 C 140 4 150 0 170 0 L 300 0 C 320 0 334 6 344 16 L 392 62 L 432 70 C 452 74 462 92 462 116 L 462 150 Z" fill="#c86a2c" stroke="#33232d" strokeWidth={5.4} strokeLinejoin="round" />
  <path d="M 150 18 L 226 18 L 226 62 L 108 62 Z" fill="#a8c4d6" stroke="#33232d" strokeWidth={3.6} /><path d="M 244 18 L 318 18 L 364 62 L 244 62 Z" fill="#a8c4d6" stroke="#33232d" strokeWidth={3.6} />
  <path d="M 160 24 L 176 24 L 150 56 L 134 56 Z" fill="#d8e6ee" /><rect x={234} y={70} width={6} height={70} fill="#33232d" /><rect x={260} y={92} width={30} height={8} fill="#33232d" />
  <path d="M 20 112 L 462 112" stroke="#a0521e" strokeWidth={3.6} /><rect x={440} y={84} width={22} height={18} fill="#f2e6a8" stroke="#33232d" strokeWidth={3.0} /><rect x={20} y={84} width={16} height={18} fill="#c8464f" stroke="#33232d" strokeWidth={3.0} />
  {[110, 370].map((x) => <g key={x}><circle cx={x} cy={152} r={46} fill="#222" stroke="#33232d" strokeWidth={3.6} /><circle cx={x} cy={152} r={24} fill="#c2c8d2" stroke="#33232d" strokeWidth={3.0} />
    {[0, 72, 144, 216, 288].map((a) => <rect key={a} x={x - 3} y={132} width={6} height={20} fill="#7d8796" transform={`rotate(${a} ${x} 152)`} />)}</g>)}
</g>);
const Rays: React.FC<{a: string; b: string}> = ({a, b}) => (<g>
  <rect width={1080} height={1920} fill={a} />
  <g transform="translate(540 800)">{Array.from({length: 20}).map((_, i) => <path key={i} d="M 0 0 L 1500 -110 L 1500 110 Z" fill={b} transform={`rotate(${i * 18})`} />)}</g>
  {Array.from({length: 40}).map((_, i) => {const ang = rnd(i) * Math.PI * 2, r0 = 520 + rnd(i + 3) * 200; return <path key={i} d={`M ${540 + Math.cos(ang) * r0} ${800 + Math.sin(ang) * r0} L ${540 + Math.cos(ang) * (r0 + 260)} ${800 + Math.sin(ang) * (r0 + 260)}`} stroke="rgba(255,255,255,.22)" strokeWidth={3.6} />;})}
</g>);


const Peach: React.FC = () => (<g>
  <defs><linearGradient id="pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d2b4" /><stop offset="1" stopColor="#ecb994" /></linearGradient>
    <linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8584a" /><stop offset="1" stopColor="#6e3430" /></linearGradient></defs>
  <rect width={1080} height={1300} fill="url(#pw)" /><ellipse cx={540} cy={420} rx={520} ry={420} fill="#fde6cc" opacity={0.55} />
  <rect x={0} y={1240} width={1080} height={70} fill="#d8a07c" /><rect x={0} y={1236} width={1080} height={8} fill="#b8805e" />
  <rect x={0} y={1300} width={1080} height={620} fill="url(#pf)" />
  {Array.from({length: 9}).map((_, i) => <line key={i} x1={540} y1={1300} x2={-1200 + i * 435} y2={1920} stroke="#5e2c28" strokeWidth={3} opacity={0.55} />)}
  {[1330, 1380, 1450, 1540, 1660, 1820].map((y) => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#5e2c28" strokeWidth={3} opacity={0.55} />)}
  <line x1={540} y1={0} x2={540} y2={170} stroke="#5a3a2c" strokeWidth={5} />
  <path d="M 470 230 Q 540 150 610 230 Z" fill="#e2604a" stroke="#33232d" strokeWidth={5} /><ellipse cx={540} cy={234} rx={36} ry={10} fill="#ffe9a8" />
  <path d="M 440 240 L 640 240 L 760 560 L 320 560 Z" fill="#fff1c8" opacity={0.18} />
  <rect x={100} y={300} width={250} height={300} rx={6} fill="#1e2446" stroke="#5a3a2c" strokeWidth={12} />
  {Array.from({length: 12}).map((_, i) => <rect key={i} x={112 + rnd(i + 31) * 226} y={312 + rnd(i + 51) * 140} width={4} height={4} fill="#d8dcf0" />)}
  <circle cx={290} cy={360} r={22} fill="#e6e2cc" /><circle cx={300} cy={354} r={19} fill="#1e2446" />
  {[0, 1, 2].map((i) => <g key={i}><rect x={112 + i * 78} y={600 - 80 - rnd(i + 2) * 90} width={70} height={160} fill={i % 2 ? '#262d55' : '#2e3762'} />{[0, 1, 2].map((r) => <rect key={r} x={124 + i * 78} y={600 - 64 - rnd(i + 2) * 90 + r * 36} width={14} height={16} fill="#e9c272" />)}</g>)}
  <rect x={219} y={300} width={12} height={300} fill="#5a3a2c" /><rect x={100} y={444} width={250} height={12} fill="#5a3a2c" />
  <rect x={800} y={330} width={150} height={120} rx={6} fill="#f6efe2" stroke="#5a3a2c" strokeWidth={10} />
  <path d="M 830 420 L 860 380 L 880 400 L 900 370 L 924 420 Z" fill="#8fae9a" stroke="#33232d" strokeWidth={3} /><circle cx={908} cy={356} r={9} fill="#e2b04a" />
  <rect x={0} y={0} width={1080} height={1920} fill="#2a1e3a" opacity={0.06} />
</g>);
const Home: React.FC<{table?: boolean}> = ({table}) => (<g>
  <rect width={1080} height={1920} fill="#d9c2a0" />{Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 130 + 40} y={0} width={4} height={1420} fill="#cbb18c" />)}
  <ellipse cx={420} cy={600} rx={560} ry={620} fill="#f0d8a8" opacity={0.35} />
  <rect x={0} y={1180} width={1080} height={240} fill="#b8916a" /><rect x={0} y={1176} width={1080} height={10} fill="#9a7552" />
  <rect x={0} y={1420} width={1080} height={500} fill="#8a6446" />{Array.from({length: 7}).map((_, i) => <rect key={i} x={0} y={1440 + i * 70} width={1080} height={3} fill="#734f36" />)}
  <rect x={600} y={250} width={400} height={500} fill="#1a2244" stroke="#4a3428" strokeWidth={12} />
  {Array.from({length: 16}).map((_, i) => <rect key={i} x={612 + rnd(i + 40) * 376} y={262 + rnd(i + 60) * 200} width={4} height={4} fill="#d8dcf0" />)}
  <circle cx={920} cy={330} r={30} fill="#e6e2cc" /><circle cx={934} cy={322} r={26} fill="#1a2244" />
  {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={612 + i * 78} y={750 - 90 - rnd(i + 8) * 150} width={70} height={250} fill={i % 2 ? '#242d52' : '#2c3660'} />{[0, 1, 2, 3].map((r) => [0, 1].map((c) => rnd(i * 7 + r * 3 + c) > 0.45 && <rect key={`${r}${c}`} x={622 + i * 78 + c * 30} y={750 - 70 - rnd(i + 8) * 150 + r * 42} width={14} height={18} fill="#e9c272" />))}</g>)}
  <rect x={794} y={250} width={12} height={500} fill="#4a3428" /><rect x={600} y={494} width={400} height={12} fill="#4a3428" />
  <path d="M 580 230 L 640 230 Q 610 500 640 780 L 580 780 Z" fill="#7a5a8a" stroke="#33232d" strokeWidth={4} /><path d="M 1020 230 L 960 230 Q 990 500 960 780 L 1020 780 Z" fill="#7a5a8a" stroke="#33232d" strokeWidth={4} />
  <rect x={120} y={300} width={260} height={190} rx={8} fill="#f2e6cc" stroke="#5a3e2c" strokeWidth={12} />
  {[[180, 410, '#c8464f'], [250, 400, '#3e6aa8'], [320, 410, '#e2b04a']].map(([x, y, c], i) => <g key={i}><circle cx={x as number} cy={(y as number) - 40} r={20} fill="#f6d4ba" stroke="#33232d" strokeWidth={3} /><path d={`M ${(x as number) - 26} ${(y as number) + 40} Q ${x} ${(y as number) - 20} ${(x as number) + 26} ${(y as number) + 40} Z`} fill={c as string} stroke="#33232d" strokeWidth={3} /></g>)}
  <circle cx={250} cy={620} r={56} fill="#f6f0e2" stroke="#5a3e2c" strokeWidth={10} /><path d="M 250 620 L 250 584 M 250 620 L 276 632" stroke="#33232d" strokeWidth={6} strokeLinecap="round" />
  <rect x={70} y={980} width={300} height={200} rx={10} fill="#6e4b36" stroke="#33232d" strokeWidth={5} /><rect x={92} y={1000} width={120} height={160} rx={6} fill="#5a3c2a" /><rect x={228} y={1000} width={120} height={160} rx={6} fill="#5a3c2a" />
  <path d="M 150 980 L 160 900 L 140 880 L 190 870 L 210 900 L 200 980 Z" fill="#4d7a54" stroke="#33232d" strokeWidth={4} /><rect x={140} y={950} width={80} height={34} rx={6} fill="#c8a272" stroke="#33232d" strokeWidth={4} />
  <rect x={880} y={960} width={14} height={220} fill="#4a3428" /><path d="M 836 960 L 938 960 L 916 890 L 858 890 Z" fill="#f0d090" stroke="#33232d" strokeWidth={4} /><ellipse cx={887} cy={980} rx={190} ry={130} fill="#ffe0a0" opacity={0.2} />
  {table && <g>
    <ellipse cx={540} cy={1560} rx={470} ry={70} fill="#00000022" />
    <rect x={90} y={1380} width={900} height={60} rx={14} fill="#a8764e" stroke="#33232d" strokeWidth={6} /><rect x={90} y={1430} width={900} height={20} fill="#8a5e3c" />
    <rect x={140} y={1450} width={34} height={300} fill="#8a5e3c" stroke="#33232d" strokeWidth={5} /><rect x={906} y={1450} width={34} height={300} fill="#8a5e3c" stroke="#33232d" strokeWidth={5} />
    <ellipse cx={540} cy={1376} rx={110} ry={26} fill="#f6f0e2" stroke="#33232d" strokeWidth={4} /><path d="M 470 1370 Q 540 1330 610 1370" fill="#e8963a" stroke="#33232d" strokeWidth={4} />
    {[[300, '#f6f0e2'], [780, '#f6f0e2']].map(([x], i) => <g key={i}><path d={`M ${(x as number) - 46} 1360 Q ${x} 1410 ${(x as number) + 46} 1360 Z`} fill="#eef4f8" stroke="#33232d" strokeWidth={4} /><ellipse cx={x as number} cy={1360} rx={46} ry={12} fill="#fbfaf7" stroke="#33232d" strokeWidth={3} /></g>)}
    <ellipse cx={400} cy={1372} rx={60} ry={16} fill="#5a9a5e" stroke="#33232d" strokeWidth={4} /><ellipse cx={680} cy={1372} rx={60} ry={16} fill="#c8643a" stroke="#33232d" strokeWidth={4} />
    <path d="M 230 1340 L 330 1320 M 236 1350 L 336 1330" stroke="#c8a272" strokeWidth={5} strokeLinecap="round" />
  </g>}
  <rect x={0} y={0} width={1080} height={1920} fill="#2a1e3a" opacity={0.1} />
</g>);
const Party: React.FC = () => (<g>
  <rect width={1080} height={1920} fill="#b89a74" />{Array.from({length: 14}).map((_, i) => <rect key={i} x={i * 80 + 20} y={0} width={28} height={1420} fill="#ad8f6a" />)}
  <ellipse cx={300} cy={700} rx={520} ry={600} fill="#d8b888" opacity={0.35} />
  <rect x={0} y={1180} width={1080} height={240} fill="#9c7f5c" /><rect x={0} y={1176} width={1080} height={10} fill="#86694a" />
  <rect x={620} y={240} width={380} height={520} fill="#1a2244" stroke="#4a3428" strokeWidth={10} />
  {Array.from({length: 18}).map((_, i) => <rect key={i} x={630 + rnd(i + 70) * 360} y={250 + rnd(i + 90) * 230} width={4} height={4} fill="#d8dcf0" />)}
  <circle cx={930} cy={320} r={34} fill="#e6e2cc" /><circle cx={944} cy={312} r={30} fill="#1a2244" />
  {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={630 + i * 64} y={760 - 80 - rnd(i + 3) * 160} width={58} height={240} fill={i % 2 ? '#242d52' : '#2c3660'} />{[0, 1, 2, 3].map((r) => [0, 1].map((c) => rnd(i * 9 + r * 3 + c) > 0.4 && <rect key={`${r}${c}`} x={640 + i * 64 + c * 24} y={760 - 60 - rnd(i + 3) * 160 + r * 40} width={12} height={16} fill="#e9c272" />))}</g>)}<rect x={806} y={240} width={10} height={520} fill="#6a5040" /><rect x={620} y={496} width={380} height={10} fill="#6a5040" />
  <path d="M 640 260 L 700 250 L 640 760 Z" fill="#ffffff" opacity={0.06} />
  <path d="M 600 220 Q 660 500 620 790 L 580 790 L 580 220 Z" fill="#8a3e46" /><path d="M 1020 220 Q 960 500 1000 790 L 1040 790 L 1040 220 Z" fill="#8a3e46" /><rect x={570} y={210} width={480} height={20} fill="#6a5040" />
  <path d="M 40 160 Q 300 280 560 160" fill="none" stroke="#6a5040" strokeWidth={4} />{Array.from({length: 9}).map((_, i) => {const x = 70 + i * 56, y = 160 + Math.sin((i + 0.5) / 9 * Math.PI) * 120 - 4;
    return <path key={i} d={`M ${x - 22} ${y} L ${x + 22} ${y} L ${x} ${y + 50} Z`} fill={['#c8464f', '#e2bb4e', '#3e9468', '#4a7ac8'][i % 4]} stroke="#33232d" strokeWidth={3} />;})}
  <rect x={120} y={360} width={400} height={84} rx={12} fill="#f4efe4" stroke="#6a5040" strokeWidth={6} /><text x={320} y={414} fontSize={34} fontWeight={900} textAnchor="middle" fill="#b5585e" fontFamily="Be Vietnam Pro, sans-serif">MỪNG SINH NHẬT NA</text>
  {[[90, 620, '#c8464f'], [170, 560, '#e2bb4e'], [250, 640, '#4a7ac8'], [960, 900, '#3e9468'], [1040, 840, '#c8464f']].map(([x, y, c], i) => <g key={i}>
    <path d={`M ${x} ${(y as number) + 70} Q ${(x as number) + 20} ${(y as number) + 200} ${(x as number) - 10} ${(y as number) + 380}`} stroke="#6a5040" strokeWidth={3} fill="none" />
    <ellipse cx={x as number} cy={y as number} rx={58} ry={70} fill={c as string} stroke="#33232d" strokeWidth={4} /><ellipse cx={(x as number) - 20} cy={(y as number) - 26} rx={12} ry={18} fill="#fff" opacity={0.45} /><path d={`M ${(x as number) - 8} ${(y as number) + 68} L ${(x as number) + 8} ${(y as number) + 68} L ${x} ${(y as number) + 80} Z`} fill={c as string} stroke="#33232d" strokeWidth={3} /></g>)}
  <rect x={60} y={900} width={460} height={20} fill="#8a5a3e" stroke="#33232d" strokeWidth={4} /><rect x={90} y={920} width={20} height={260} fill="#6a4430" /><rect x={470} y={920} width={20} height={260} fill="#6a4430" />
  <rect x={70} y={906} width={440} height={60} fill="#f4efe4" /><path d="M 70 966 Q 100 990 130 966 Q 160 990 190 966 Q 220 990 250 966 Q 280 990 310 966 Q 340 990 370 966 Q 400 990 430 966 Q 460 990 490 966 Q 500 980 510 966" fill="#f4efe4" stroke="#c8b8a0" strokeWidth={3} />
  <rect x={210} y={800} width={180} height={100} rx={10} fill="#f2e2d0" stroke="#33232d" strokeWidth={5} /><rect x={210} y={800} width={180} height={26} rx={10} fill="#e8a0b0" /><path d="M 210 826 Q 240 846 270 826 Q 300 846 330 826 Q 360 846 390 826" fill="#e8a0b0" />
  <rect x={296} y={756} width={10} height={44} fill="#4a7ac8" /><path d="M 301 740 Q 310 752 301 758 Q 292 752 301 740 Z" fill="#f2c14e" />
  <rect x={110} y={846} width={70} height={56} fill="#4a7ac8" stroke="#33232d" strokeWidth={4} /><rect x={140} y={846} width={10} height={56} fill="#e2bb4e" /><rect x={420} y={836} width={66} height={66} fill="#3e9468" stroke="#33232d" strokeWidth={4} /><rect x={420} y={862} width={66} height={10} fill="#c8464f" />
  <rect x={0} y={1420} width={1080} height={500} fill="#8a6446" />{Array.from({length: 7}).map((_, i) => <rect key={i} x={0} y={1460 + i * 66} width={1080} height={4} fill="#734f36" />)}
  {Array.from({length: 18}).map((_, i) => <rect key={i} x={(i * 173) % 1080} y={1424 + Math.floor(i / 3) * 66} width={4} height={62} fill="#734f36" />)}
  <rect x={0} y={1416} width={1080} height={8} fill="#7a5438" />
  <path d="M 0 120 Q 270 210 540 120 Q 810 210 1080 120" fill="none" stroke="#3a2a22" strokeWidth={3} />
  {Array.from({length: 22}).map((_, i) => {const x = i * 50 + 10, u = (x % 540) / 540, y = 120 + Math.sin(u * Math.PI) * 90; const c = ['#ffd77a', '#ff9a8a', '#9ad8ff', '#b8f0a0'][i % 4];
    return <g key={i}><circle cx={x} cy={y + 14} r={22} fill={c} opacity={0.25} /><circle cx={x} cy={y + 14} r={9} fill={c} /></g>;})}
  <rect x={540} y={1060} width={14} height={120} fill="#4a3428" /><path d="M 500 1060 L 594 1060 L 574 1000 L 520 1000 Z" fill="#f0d090" stroke="#33232d" strokeWidth={4} />
  <ellipse cx={547} cy={1080} rx={180} ry={120} fill="#ffe0a0" opacity={0.18} />
  {[[90, 620], [170, 560], [250, 640], [960, 900], [1040, 840]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={58} ry={70} fill="#1a1430" opacity={0.18} />)}
  <rect x={0} y={0} width={1080} height={1920} fill="#2a1e3a" opacity={0.12} />
</g>);
export const AnimeBg: React.FC = () => {
  const f = useCurrentFrame(); const n = BGS[Math.min(f, BGS.length - 1)];
  return (<AbsoluteFill><svg width={720} height={1280} viewBox="0 0 1080 1920">
    {n === 'office' && <Office />}{n === 'desk' && <Desk />}{n === 'factory' && <Factory />}
    {n === 'machines_run' && <Machines stop={false} />}{n === 'machines_stop' && <Machines stop />}{n === 'road' && <Road />}{n === 'car' && <Car />}
    {n === 'rays_red' && <Rays a="#8a3a45" b="#a24c57" />}{n === 'rays_gold' && <Rays a="#9a7038" b="#b48648" />}{n === 'rays_purple' && <Rays a="#44427a" b="#5a5794" />}{n === 'party' && <Party />}{n === 'home' && <Home />}{n === 'dinner' && <Home table />}{n === 'peach' && <Peach />}
  </svg></AbsoluteFill>);
};

// ---- Season-1 sprite sheet (version A chibi, s1 costumes): rendered to public/cast/s1/<who>_<e>_<0|1>.png
export const S1WHO = ['lanp', 'hung', 'mc', 'bo', 'trinh', 'giang', 'thu', 'tam', 'thao', 'ut', 'na1'];
export const S1EXPR: Expr[] = ['neutral', 'angry', 'shocked', 'nervous', 'smug', 'closed', 'cry'];
export const S1SPRITES: [string, Expr, number][] = S1WHO.flatMap((w) => S1EXPR.flatMap((e) => [[w, e, 0], [w, e, 1]] as [string, Expr, number][]));
export const AnimeSpriteS1: React.FC = () => {
  const f = useCurrentFrame(); const s = S1SPRITES[Math.min(f, S1SPRITES.length - 1)];
  return (<AbsoluteFill><svg width={320} height={800} viewBox="0 0 640 1600"><AnimeChar who={s[0]} e={s[1]} open={!!s[2]} s1 /></svg></AbsoluteFill>);
};
