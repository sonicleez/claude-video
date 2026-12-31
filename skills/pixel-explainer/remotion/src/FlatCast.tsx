/**
 * FlatCast — trial "version B": flat, soft, adult-proportioned vector cast for Chuyện nhà Lan & Hùng,
 * drawn in code (free). Costumes follow cast/CHARACTER_BIBLE.md (Season 1).
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AnimeChar} from './AnimeAssets';

const O = '#3a2a30', SW = 3.2;
export type FE = 'neutral' | 'smile' | 'sad' | 'angry' | 'shocked' | 'cry';
type Spec = {
  skin: string; skinSh: string; hair: string; hairHl: string; style: 'wavy' | 'bun' | 'short' | 'silver';
  top: string; topSh: string; outer?: string; outerSh?: string; outerKind?: 'blazer' | 'cardigan' | 'vest' | 'sweater';
  pants: string; shoe: string; female?: boolean; age?: number; glasses?: 'round' | 'rect'; pearls?: boolean; earrings?: boolean; rolled?: boolean; heels?: boolean;
};
export const CAST: Record<string, Spec> = {
  lan: {skin: '#f5d2b8', skinSh: '#e2b195', hair: '#6b3f2c', hairHl: '#94603f', style: 'wavy', top: '#f3e4d0', topSh: '#dcc7ad', outer: '#7d2335', outerSh: '#5e1827', outerKind: 'blazer', pants: '#26222b', shoe: '#1c181f', female: true, earrings: true, heels: true},
  hung: {skin: '#f1cba9', skinSh: '#d9a985', hair: '#1f1a22', hairHl: '#463d4e', style: 'short', top: '#b7d3ef', topSh: '#93b4d6', outer: '#263a63', outerSh: '#1b2a4a', outerKind: 'vest', pants: '#d8c4a0', shoe: '#6b4128', glasses: 'round', rolled: true},
  me: {skin: '#efc9ad', skinSh: '#d6a98b', hair: '#8c8790', hairHl: '#b9b4bd', style: 'bun', top: '#f1e4d4', topSh: '#d9c8b2', outer: '#5b2c55', outerSh: '#43203f', outerKind: 'cardigan', pants: '#2b2630', shoe: '#1d1a20', female: true, age: 1, pearls: true},
  bo: {skin: '#eac2a3', skinSh: '#cfa080', hair: '#c9c9cf', hairHl: '#ececf0', style: 'silver', top: '#efe9df', topSh: '#d8d0c2', outer: '#6a4630', outerSh: '#523422', outerKind: 'sweater', pants: '#3b3d44', shoe: '#4a2f20', age: 1, glasses: 'rect'},
};
const P: React.FC<{d: string; f: string; w?: number; s?: string; o?: number}> = ({d, f, w = SW, s = O, o}) => <path d={d} fill={f} stroke={s} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={o} />;
const L: React.FC<{d: string; c?: string; w?: number}> = ({d, c = O, w = 2.6}) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const mx = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${400 - +x} ${y}`);
const Both: React.FC<{d: string; f: string; w?: number}> = ({d, f, w}) => <><P d={d} f={f} w={w} /><P d={mx(d)} f={f} w={w} /></>;

// ---------- head (centre 200,130)
const HairBack: React.FC<{s: Spec}> = ({s}) => {
  if (s.style === 'wavy') return <P f={s.hair} d="M 126 128 C 118 52 166 28 204 30 C 250 30 286 60 280 132 C 290 170 296 206 288 236 C 296 258 282 284 262 290 C 266 268 256 252 252 236 L 150 236 C 146 254 136 270 140 292 C 116 284 104 258 112 236 C 104 204 112 168 126 128 Z" />;
  if (s.style === 'bun') return (<g><ellipse cx={200} cy={22} rx={46} ry={34} fill={s.hair} stroke={O} strokeWidth={SW} /><ellipse cx={200} cy={-14} rx={30} ry={24} fill={s.hair} stroke={O} strokeWidth={SW} />
    <L d="M 166 16 Q 200 -2 234 16" c={s.hairHl} w={2.4} /><L d="M 182 -22 Q 200 -32 218 -22" c={s.hairHl} w={2.2} />
    <L d="M 226 2 L 256 -18" c="#c9a24c" w={3.6} /><circle cx={258} cy={-20} r={5} fill="#e8d08a" stroke={O} strokeWidth={1.6} /><P f={s.hair} d="M 132 130 C 126 70 160 44 200 44 C 242 44 276 70 270 130 C 270 150 264 160 256 166 L 146 166 C 138 160 132 150 132 130 Z" /></g>);
  return null;
};
const Face: React.FC<{s: Spec; e: FE}> = ({s, e}) => {
  const fy = s.age ? 2 : 0;
  const eye = (cx: number) => {
    if (e === 'cry') return <g><L d={`M ${cx - 13} ${134} Q ${cx} ${140} ${cx + 13} ${134}`} w={3.2} /><P d={`M ${cx - 4} ${142} Q ${cx - 8} ${166} ${cx - 3} ${180} Q ${cx + 3} ${166} ${cx + 2} ${142} Z`} f="#a8dcf4" s="#5a98bc" w={1.6} /></g>;
    const ry = e === 'shocked' ? 11 : e === 'smile' ? 8 : 11.5, rx = e === 'shocked' ? 8.5 : 10.5;
    return (<g><ellipse cx={cx} cy={132 + fy} rx={rx + 3} ry={ry + 2} fill="#fffdf9" stroke={O} strokeWidth={1.8} />
      <ellipse cx={cx} cy={133 + fy} rx={rx - 1.5} ry={ry} fill="#5a3426" /><ellipse cx={cx} cy={135 + fy} rx={rx - 4.5} ry={ry - 3.5} fill="#2a1a16" /><circle cx={cx + 3} cy={128 + fy} r={3.4} fill="#fff" /><circle cx={cx - 3} cy={139 + fy} r={1.6} fill="#fff" />
      <L d={`M ${cx - rx - 4} ${126 + fy - ry * 0.5} Q ${cx} ${118 + fy - ry * 0.6} ${cx + rx + 4} ${126 + fy - ry * 0.5}`} w={3} />
      {e === 'smile' && <path d={`M ${cx - 13} ${137 + fy} Q ${cx} ${131 + fy} ${cx + 13} ${137 + fy} L ${cx + 13} ${144 + fy} L ${cx - 13} ${144 + fy} Z`} fill={s.skin} />}
      {e === 'sad' && <path d={`M ${cx - 14} ${119 + fy} L ${cx + 14} ${119 + fy} L ${cx + 14} ${126 + fy} Q ${cx} ${127 + fy} ${cx - 14} ${126 + fy} Z`} fill={s.skin} />}
      {e === 'angry' && <path d={cx < 200 ? `M ${cx - 14} ${118} L ${cx + 14} ${118} L ${cx + 14} ${130} L ${cx - 14} ${122} Z` : `M ${cx - 14} ${118} L ${cx + 14} ${118} L ${cx + 14} ${122} L ${cx - 14} ${130} Z`} fill={s.skin} />}
    </g>);
  };
  const browY = e === 'shocked' ? 104 : 110;
  const brow = (cx: number, side: number) => {
    const tilt = e === 'angry' ? 7 * side : e === 'sad' || e === 'cry' ? -6 * side : 0;
    return <L d={`M ${cx - 13} ${browY + fy - tilt * -1 * (side < 0 ? -1 : 1) * 0} ${'Q'} ${cx} ${browY + fy - 4} ${cx + 13} ${browY + fy + tilt}`} c={s.style === 'silver' || s.style === 'bun' ? '#7a7078' : '#3a2620'} w={s.female ? 3 : 4.2} />;
  };
  const mouth = () => {
    if (e === 'smile') return <P d="M 186 168 Q 200 182 214 168 Q 200 174 186 168 Z" f="#c9606a" w={2} />;
    if (e === 'angry') return <P d="M 184 172 Q 200 160 216 172 Q 214 186 200 186 Q 186 186 184 172 Z" f="#8a3040" w={2} />;
    if (e === 'shocked') return <P d="M 192 170 Q 200 162 208 170 Q 210 184 200 184 Q 190 184 192 170 Z" f="#8a3040" w={2} />;
    if (e === 'sad' || e === 'cry') return <L d="M 188 176 Q 200 168 212 176" w={2.6} />;
    return <L d="M 189 171 Q 200 176 211 171" w={2.4} />;
  };
  return (<g>
    <P f={s.skin} d="M 140 120 C 140 70 168 50 200 50 C 232 50 260 70 260 120 C 260 160 246 188 222 202 C 210 208 190 208 178 202 C 154 188 140 160 140 120 Z" />
    <path d="M 250 132 C 248 164 236 186 214 200 C 236 178 244 160 246 132 Z" fill={s.skinSh} />
    <P f={s.skin} d="M 142 124 C 130 120 130 146 144 150 Z" w={2.4} /><P f={s.skin} d={mx('M 142 124 C 130 120 130 146 144 150 Z')} w={2.4} />
    {s.age && <><L d="M 156 150 Q 160 160 166 164" c={s.skinSh} w={1.8} /><L d={mx('M 156 150 Q 160 160 166 164')} c={s.skinSh} w={1.8} /><L d="M 180 96 Q 200 92 220 96" c={s.skinSh} w={1.6} /></>}
    <ellipse cx={164} cy={156} rx={11} ry={5} fill="#f19a9a" opacity={0.45} /><ellipse cx={236} cy={156} rx={11} ry={5} fill="#f19a9a" opacity={0.45} />
    {eye(174)}{eye(226)}{brow(174, -1)}{brow(226, 1)}
    <L d="M 202 142 Q 206 154 198 158" c={s.skinSh} w={2.2} />
    {mouth()}
    {e === 'angry' && <g stroke="#c8464f" strokeWidth={3.4} strokeLinecap="round"><path d="M 254 66 L 262 74" /><path d="M 270 66 L 262 74" /><path d="M 254 82 L 262 74" /><path d="M 270 82 L 262 74" /></g>}
    {e === 'shocked' && <P d="M 262 92 C 270 106 272 116 264 120 C 256 116 258 106 262 92 Z" f="#9fd8f4" w={1.8} />}
    {s.earrings && <><circle cx={138} cy={154} r={4.5} fill="#fbf6ee" stroke={O} strokeWidth={1.6} /><circle cx={262} cy={154} r={4.5} fill="#fbf6ee" stroke={O} strokeWidth={1.6} /></>}
    {s.glasses === 'round' && <g fill="rgba(255,255,255,.14)" stroke="#b08a3a" strokeWidth={2.6}><circle cx={174} cy={133} r={19} /><circle cx={226} cy={133} r={19} /><path d="M 193 131 Q 200 126 207 131" fill="none" /><path d="M 155 130 L 142 126" fill="none" /><path d="M 245 130 L 258 126" fill="none" /></g>}
    {s.glasses === 'rect' && <g fill="rgba(255,255,255,.12)" stroke="#55505a" strokeWidth={2.4}><rect x={154} y={122} width={40} height={24} rx={7} /><rect x={206} y={122} width={40} height={24} rx={7} /><path d="M 194 130 L 206 130" fill="none" /></g>}
  </g>);
};
const HairFront: React.FC<{s: Spec}> = ({s}) => {
  if (s.style === 'wavy') return (<g><P f={s.hair} d="M 136 132 C 128 70 166 40 206 40 C 250 42 278 72 270 140 C 262 112 248 92 222 80 C 214 100 184 116 150 120 C 146 126 142 130 136 132 Z" />
    <L d="M 222 80 C 236 96 250 112 262 132" c={s.hairHl} w={2.4} /><L d="M 176 70 Q 196 62 214 66" c={s.hairHl} w={2.4} />
    <P f={s.hair} d="M 136 132 C 130 170 140 196 132 226 C 128 244 134 262 146 270 C 140 246 152 232 150 210 C 148 186 146 160 152 130 Z" />
    <P f={s.hair} d={mx('M 136 132 C 130 170 140 196 132 226 C 128 244 134 262 146 270 C 140 246 152 232 150 210 C 148 186 146 160 152 130 Z')} /></g>);
  if (s.style === 'bun') return (<g><P f={s.hair} d="M 140 124 C 136 70 166 48 200 48 C 236 48 264 70 260 124 C 254 98 234 74 200 70 C 166 74 146 98 140 124 Z" />
    <L d="M 152 106 Q 170 70 200 62" c={s.hairHl} w={2.2} /><L d="M 248 106 Q 230 70 200 62" c={s.hairHl} w={2.2} /><L d="M 170 100 Q 182 76 200 70" c={s.hairHl} w={1.8} /><L d="M 230 100 Q 218 76 200 70" c={s.hairHl} w={1.8} /></g>);
  if (s.style === 'short') return (<g><P f={s.hair} d="M 138 126 C 130 66 166 36 204 38 C 246 40 274 70 264 128 C 258 108 252 96 244 86 C 220 92 184 90 158 80 C 150 94 144 110 138 126 Z" />
    <L d="M 170 60 Q 200 50 236 60" c={s.hairHl} w={2.4} /></g>);
  return (<g><P f={s.hair} d="M 140 118 C 134 74 162 50 200 50 C 238 50 266 74 260 118 C 254 100 250 92 244 86 C 236 76 222 72 214 74 C 196 70 178 74 166 82 C 154 92 146 104 140 118 Z" />
    <L d="M 170 66 Q 200 58 230 66" c={s.hairHl} w={2.2} /></g>);
};
export const Head: React.FC<{s: Spec; e: FE}> = ({s, e}) => <g><HairBack s={s} /><Face s={s} e={e} /><HairFront s={s} /></g>;

// ---------- body (canvas 400 x 1000)
export const FlatChar: React.FC<{who: string; e?: FE}> = ({who, e = 'neutral'}) => {
  const s = CAST[who]; const f = !!s.female; const sh = f ? 72 : 84; // half shoulder width
  const hip = f ? 66 : 70;
  const torso = `M ${200 - sh} 252 C ${200 - sh + 4} 236 ${200 - 30} 228 200 228 C ${200 + 30} 228 ${200 + sh - 4} 236 ${200 + sh} 252 C ${200 + sh + 6} 320 ${200 + sh - 8} 420 ${200 + hip} 520 L ${200 - hip} 520 C ${200 - sh + 8} 420 ${200 - sh - 6} 320 ${200 - sh} 252 Z`;
  const arm = `M ${200 - sh + 2} 250 C ${200 - sh - 22} 262 ${200 - sh - 28} 330 ${200 - sh - 26} 400 C ${200 - sh - 26} 460 ${200 - sh - 22} 510 ${200 - sh - 16} 540 L ${200 - sh + 10} 540 C ${200 - sh + 8} 500 ${200 - sh + 10} 440 ${200 - sh + 14} 330 Z`;
  const leg = f ? `M 140 516 L 198 516 L 194 690 C 192 770 190 835 188 900 L 160 900 C 156 835 150 760 148 690 Z` : `M 132 516 L 198 516 L 196 690 C 194 770 192 835 190 900 L 152 900 C 148 835 142 760 140 690 Z`;
  const sleeve = s.outerKind === 'vest' ? s.top : (s.outer ?? s.top), sleeveSh = s.outerKind === 'vest' ? s.topSh : (s.outerSh ?? s.topSh);
  return (<g>
    {/* legs + shoes */}
    <P d={leg} f={s.pants} /><P d={mx(leg)} f={s.pants} />
    <path d={f ? 'M 182 540 L 194 540 L 190 896 L 184 896 Z' : 'M 182 540 L 196 540 L 192 896 L 184 896 Z'} fill="rgba(0,0,0,.12)" />
    {s.heels ? <Both d="M 156 896 L 192 896 C 194 910 190 920 176 922 C 160 922 150 914 152 906 Z" f={s.shoe} />
      : <Both d="M 148 894 L 194 894 C 198 912 194 924 172 926 C 150 926 136 920 140 908 Z" f={s.shoe} />}
    {s.pants === '#d8c4a0' && <Both d="M 150 870 L 192 870 L 192 894 L 150 894 Z" f="#cbb48c" />}
    {/* arms (back layer) */}
    <P d={arm} f={sleeve} /><P d={mx(arm)} f={sleeve} />
    <path d={arm} fill={sleeveSh} opacity={0.35} />
    {s.rolled && <><Both d={`M ${200 - sh - 27} 400 C ${200 - sh - 12} 406 ${200 - sh + 4} 406 ${200 - sh + 14} 400 L ${200 - sh + 13} 424 C ${200 - sh} 430 ${200 - sh - 14} 430 ${200 - sh - 27} 424 Z`} f={s.topSh} />
      <Both d={`M ${200 - sh - 25} 424 C ${200 - sh - 25} 470 ${200 - sh - 20} 510 ${200 - sh - 16} 540 L ${200 - sh + 10} 540 C ${200 - sh + 9} 500 ${200 - sh + 11} 460 ${200 - sh + 12} 424 Z`} f={s.skin} /></>}
    <Both d={`M ${200 - sh - 18} 536 C ${200 - sh - 24} 560 ${200 - sh - 14} 584 ${200 - sh - 2} 586 C ${200 - sh + 12} 586 ${200 - sh + 16} 562 ${200 - sh + 12} 536 Z`} f={s.skin} w={2.6} />
    {/* torso: inner top */}
    <P d={torso} f={s.top} />
    {s.outerKind === 'sweater' && <><P d={torso} f={s.outer!} /><path d={`M 200 228 C 230 228 ${200 + sh - 4} 236 ${200 + sh} 252 C ${200 + sh + 6} 320 ${200 + sh - 8} 420 ${200 + hip} 520 L 236 520 C 250 420 248 320 230 236 Z`} fill={s.outerSh} opacity={0.5} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <L key={i} d={`M ${200 - hip + 6 + i * 22} 500 L ${200 - hip + 6 + i * 22} 518`} c={s.outerSh} w={2} />)}
      <P d="M 172 232 Q 200 252 228 232 L 232 246 Q 200 268 168 246 Z" f={s.outerSh!} w={2.4} /><Both d="M 180 232 L 200 250 L 190 262 L 174 238 Z" f={s.top} w={2.2} /></>}
    {s.outerKind === 'vest' && <><Both d={`M 166 232 L 200 232 L 200 228 L 230 232 L 200 312 Z`} f={s.top} w={2.4} />
      <Both d="M 172 232 L 200 252 L 186 266 L 166 240 Z" f="#dbe9f7" w={2.2} />
      <P d={`M ${200 - sh + 14} 262 C ${200 - sh + 18} 330 ${200 - sh + 10} 430 ${200 - hip + 6} 512 L ${200 + hip - 6} 512 C ${200 + sh - 10} 430 ${200 + sh - 18} 330 ${200 + sh - 14} 262 C ${200 + 40} 252 222 248 210 248 L 200 318 L 190 248 C 178 248 160 252 ${200 - sh + 14} 262 Z`} f={s.outer!} />
      <path d={`M 236 300 C 248 380 250 450 ${200 + hip - 6} 512 L 230 512 C 236 440 236 370 228 300 Z`} fill={s.outerSh} opacity={0.6} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <L key={i} d={`M ${200 - hip + 14 + i * 16} 496 L ${200 - hip + 14 + i * 16} 510`} c={s.outerSh} w={1.8} />)}
      <L d="M 200 318 L 200 500" c={s.outerSh} w={2} /></>}
    {(s.outerKind === 'blazer' || s.outerKind === 'cardigan') && <>
      {s.female && <P d="M 176 232 L 200 300 L 224 232 C 216 228 208 228 200 228 C 192 228 184 228 176 232 Z" f={s.skin} w={2.4} />}
      <path d={`M 160 260 Q 200 300 240 260 L 240 330 Q 200 350 160 330 Z`} fill={s.topSh} opacity={0.4} />
      <Both d={`M 176 232 C 168 230 ${200 - sh + 6} 236 ${200 - sh} 252 C ${200 - sh - 6} 320 ${200 - sh + 8} 420 ${200 - hip - (s.outerKind === 'cardigan' ? 14 : 4)} ${s.outerKind === 'cardigan' ? 590 : 530} L ${s.outerKind === 'cardigan' ? 186 : 184} ${s.outerKind === 'cardigan' ? 590 : 530} C 186 440 188 360 196 300 Z`} f={s.outer!} />
      <path d={`M 224 232 C 232 230 ${200 + sh - 6} 236 ${200 + sh} 252 C ${200 + sh + 6} 320 ${200 + sh - 8} 420 ${200 + hip + (s.outerKind === 'cardigan' ? 14 : 4)} ${s.outerKind === 'cardigan' ? 590 : 530} L 250 ${s.outerKind === 'cardigan' ? 590 : 530} C 254 430 250 340 236 260 Z`} fill={s.outerSh} opacity={0.55} />
      {s.outerKind === 'blazer' && <><Both d="M 176 232 L 196 300 L 176 318 L 186 290 L 164 262 Z" f={s.outerSh!} w={2.4} /><circle cx={190} cy={420} r={4} fill="#2a1a20" /><Both d="M 150 410 L 174 410" f="none" w={2} /></>}
      {s.outerKind === 'cardigan' && <>{[330, 380, 430, 480].map((y) => <circle key={y} cx={188} cy={y} r={3.5} fill="#e9dcc8" stroke={O} strokeWidth={1.4} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <L key={i} d={`M ${130 + i * 10} 570 L ${130 + i * 10} 588`} c={s.outerSh} w={1.6} />)}</>}
      {s.pearls && Array.from({length: 13}).map((_, i) => {const a = Math.PI * (0.12 + 0.76 * i / 12); return <circle key={i} cx={200 - Math.cos(a) * 28} cy={238 + Math.sin(a) * 34} r={4} fill="#fbf6ee" stroke="#9a8e86" strokeWidth={1.2} />;})}
    </>}
    {/* neck */}
    <P d="M 182 196 L 218 196 L 220 236 Q 200 248 180 236 Z" f={s.skin} w={2.6} />
    <path d="M 182 206 Q 200 222 218 206 L 218 218 Q 200 232 182 218 Z" fill={s.skinSh} />
    {s.outerKind === 'vest' && <Both d="M 180 228 L 200 246 L 188 262 L 168 236 Z" f="#dbe9f7" w={2.2} />}
    {s.outerKind === 'sweater' && <Both d="M 182 230 L 200 248 L 190 258 L 174 236 Z" f={s.top} w={2.2} />}
    <Head s={s} e={e} />
  </g>);
};

// ---------- trial board
const N: Record<string, [string, string]> = {lan: ['LAN', 'Con dâu · 28'], hung: ['HÙNG', 'Chồng · 30'], me: ['BÀ HẠNH', 'Mẹ chồng · 58'], bo: ['ÔNG PHÚC', 'Bố chồng · 62']};
const EX: Record<string, FE[]> = {lan: ['smile', 'cry', 'angry'], hung: ['smile', 'sad', 'shocked'], me: ['angry', 'sad', 'smile'], bo: ['neutral', 'sad', 'smile']};
export const FlatCastBoard: React.FC = () => (
  <AbsoluteFill style={{background: '#fbf3e8', fontFamily: 'Be Vietnam Pro, sans-serif'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 120, background: '#2a1f2e', color: '#fff', padding: '22px 50px', fontSize: 50, fontWeight: 900}}>BẢN B · Hoạt hình phẳng vẽ bằng code <span style={{color: '#e2bb4e', fontSize: 34}}>· miễn phí</span></div>
    {Object.keys(CAST).map((w, i) => (
      <div key={w} style={{position: 'absolute', left: 30 + i * 470, top: 150, width: 440, height: 1000}}>
        <svg width={440} height={800} viewBox="0 -40 400 1000" style={{position: 'absolute', left: 0, top: 0}}><ellipse cx={200} cy={930} rx={90} ry={12} fill="rgba(0,0,0,.12)" /><FlatChar who={w} /></svg>
        <div style={{position: 'absolute', left: 0, top: 790, width: 440, display: 'flex', justifyContent: 'center', gap: 6}}>
          {EX[w].map((e, j) => <svg key={j} width={140} height={140} viewBox="110 -40 180 260" style={{background: '#efe3d2', borderRadius: 20}}><Head s={CAST[w]} e={e} /></svg>)}</div>
        <div style={{position: 'absolute', left: 0, top: 942, width: 440, textAlign: 'center'}}><span style={{background: '#c8464f', color: '#fff', fontWeight: 900, fontSize: 32, padding: '2px 18px', borderRadius: 12}}>{N[w][0]}</span> <span style={{fontSize: 26, fontWeight: 700, color: '#5a4a50'}}>{N[w][1]}</span></div>
      </div>))}
  </AbsoluteFill>
);

// ---------- trial board A: existing chibi cast with the Season-1 costume pass
const NA: [string, string, string][] = [['lanp', 'LAN', 'Con dâu · 28'], ['hung', 'HÙNG', 'Chồng · 30'], ['mc', 'BÀ HẠNH', 'Mẹ chồng · 58'], ['bo', 'ÔNG PHÚC', 'Bố chồng · 62']];
const EXA: Record<string, string[]> = {lanp: ['neutral', 'cry', 'angry'], hung: ['neutral', 'nervous', 'shocked'], mc: ['angry', 'closed', 'smug'], bo: ['neutral', 'closed', 'angry']};
export const ChibiS1Board: React.FC = () => (
  <AbsoluteFill style={{background: '#fbf3e8', fontFamily: 'Be Vietnam Pro, sans-serif'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 120, background: '#2a1f2e', color: '#fff', padding: '22px 50px', fontSize: 50, fontWeight: 900}}>BẢN A · Chibi hiện có, trang phục Mùa 1 <span style={{color: '#e2bb4e', fontSize: 34}}>· miễn phí</span></div>
    {NA.map(([w, nm, sub], i) => (
      <div key={w} style={{position: 'absolute', left: 30 + i * 470, top: 150, width: 440, height: 1000}}>
        <svg width={440} height={800} viewBox="0 60 640 1580" style={{position: 'absolute', left: 0, top: 0}}><ellipse cx={320} cy={1560} rx={150} ry={20} fill="rgba(0,0,0,.12)" /><AnimeChar who={w as any} e="neutral" open={false} s1 /></svg>
        <div style={{position: 'absolute', left: 0, top: 790, width: 440, display: 'flex', justifyContent: 'center', gap: 6}}>
          {EXA[w].map((e, j) => <svg key={j} width={140} height={140} viewBox="150 250 340 380" style={{background: '#efe3d2', borderRadius: 20}}><AnimeChar who={w as any} e={e as any} open={e === 'angry' || e === 'shocked'} s1 /></svg>)}</div>
        <div style={{position: 'absolute', left: 0, top: 942, width: 440, textAlign: 'center'}}><span style={{background: '#c8464f', color: '#fff', fontWeight: 900, fontSize: 32, padding: '2px 18px', borderRadius: 12}}>{nm}</span> <span style={{fontSize: 26, fontWeight: 700, color: '#5a4a50'}}>{sub}</span></div>
      </div>))}
  </AbsoluteFill>
);

// ---------- Season-1 cast board, version A (chosen): all 11 characters
const CAST11: [string, string, string][] = [['lanp', 'LAN', 'Con dâu · 28'], ['hung', 'HÙNG', 'Chồng · 30'], ['mc', 'BÀ HẠNH', 'Mẹ chồng · 58'], ['bo', 'ÔNG PHÚC', 'Bố chồng · 62'],
  ['trinh', 'TRINH', 'Chị chồng · 33'], ['giang', 'GIANG', 'Em chồng · 24'], ['thu', 'BÀ THU', 'Mẹ Lan · 55'], ['tam', 'ÔNG TÂM', 'Bố Lan · 58'],
  ['thao', 'THẢO', 'Bạn thân Lan · 28'], ['ut', 'CÔ ÚT', 'Họ hàng · 50'], ['na1', 'BÉ NA', 'Con gái · 5']];
export const ChibiS1Cast: React.FC = () => (
  <AbsoluteFill style={{background: '#fbf3e8', fontFamily: 'Be Vietnam Pro, sans-serif'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 150, background: '#2a1f2e', color: '#fff', padding: '18px 50px'}}>
      <div style={{fontSize: 30, fontWeight: 900, color: '#e2bb4e'}}>CHUYỆN NHÀ LAN & HÙNG</div>
      <div style={{fontSize: 56, fontWeight: 900}}>Bảng nhân vật Mùa 1 · chibi <span style={{fontSize: 32, color: '#f3c9a8'}}>· vẽ bằng code, miễn phí</span></div></div>
    {CAST11.map(([w, nm, sub], i) => {const row = i < 6 ? 0 : 1, col = row ? i - 6 : i, n = row ? 5 : 6; const cw = 1920 / n;
      return (<div key={w} style={{position: 'absolute', left: col * cw, top: 170 + row * 900, width: cw, height: 880}}>
        <svg width={cw} height={780} viewBox="0 60 640 1580" style={{position: 'absolute', left: 0, top: 0}}><ellipse cx={320} cy={1560} rx={150} ry={20} fill="rgba(0,0,0,.12)" /><AnimeChar who={w} e="neutral" open={false} s1 /></svg>
        <div style={{position: 'absolute', left: 0, top: 790, width: cw, textAlign: 'center'}}><span style={{background: '#c8464f', color: '#fff', fontWeight: 900, fontSize: 30, padding: '2px 16px', borderRadius: 12}}>{nm}</span>
          <div style={{fontSize: 24, fontWeight: 700, color: '#5a4a50', marginTop: 8}}>{sub}</div></div></div>);})}
  </AbsoluteFill>
);
