/**
 * Cartoon2D — trial: classic 2D cartoon cast (adult proportions, cel shading, clean outlines),
 * drawn in code (free). Costumes follow the Season-1 bible.
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AnimeChar} from './AnimeAssets';
const Ctx = React.createContext<{o: string; sw: number}>({o: '#2e2228', sw: 1});

const O = '#2e2228';
export type CE = 'neutral' | 'smile' | 'angry' | 'sad' | 'shocked' | 'cry';
type S = {skin: string; sh: string; hair: string; hhl: string; hsh: string; hs: 'long' | 'bun' | 'short' | 'silver' | 'pig' | 'bob' | 'side' | 'perm';
  top: string; topSh: string; jk?: string; jkSh: string; jkKind?: 'blazer' | 'vest' | 'cardigan' | 'sweater' | 'dress';
  low: string; lowSh: string; skirt?: boolean; shoe: string; iris: string; lip?: string; glasses?: 'round' | 'rect'; pearls?: boolean; wr?: boolean; kid?: boolean};
export const C2: Record<string, S> = {
  lan: {skin: '#f8d9c2', sh: '#e8b89c', hair: '#5a3424', hhl: '#8d5a3e', hsh: '#3e2218', hs: 'long', top: '#f6ebdd', topSh: '#ddcbb5', jk: '#8a2438', jkSh: '#64172a', jkKind: 'blazer', low: '#8a2438', lowSh: '#64172a', skirt: true, shoe: '#3a2228', iris: '#5b3a2a', lip: '#c4525e'},
  hung: {skin: '#f3d0b2', sh: '#dcae8c', hair: '#1c1820', hhl: '#4a4252', hsh: '#0e0c10', hs: 'short', top: '#bcd6f0', topSh: '#93b2d4', jk: '#25385e', jkSh: '#182643', jkKind: 'vest', low: '#d9c6a2', lowSh: '#bba681', shoe: '#4a3226', iris: '#2e2420', glasses: 'round'},
  me: {skin: '#f0cdb2', sh: '#d8aa8c', hair: '#8e8a94', hhl: '#c2bec8', hsh: '#66626c', hs: 'bun', top: '#f3e7d6', topSh: '#d8c7b0', jk: '#5c2b57', jkSh: '#421d3e', jkKind: 'cardigan', low: '#2e2a34', lowSh: '#1e1b22', shoe: '#2e2228', iris: '#3b2c26', lip: '#a8505a', pearls: true, wr: true},
  bo: {skin: '#ecc5a6', sh: '#d09f7e', hair: '#cfcfd6', hhl: '#f2f2f6', hsh: '#9c9ca6', hs: 'silver', top: '#efe9df', topSh: '#d4ccbd', jk: '#6b4631', jkSh: '#4f3222', jkKind: 'sweater', low: '#3a3630', lowSh: '#26231f', shoe: '#2e2420', iris: '#3b2c26', glasses: 'rect', wr: true},
  na: {skin: '#fbdcc6', sh: '#ecbca0', hair: '#3e2418', hhl: '#6e4430', hsh: '#28160e', hs: 'pig', top: '#ffffff', topSh: '#e6e2ea', jkSh: '#e6e2ea', jkKind: 'dress', low: '#ffffff', lowSh: '#e6e2ea', skirt: true, shoe: '#d94a5a', iris: '#4a2e22', kid: true},
};
const mx = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${400 - +x} ${y}`);
const P: React.FC<{d: string; f: string; w?: number; s?: string; o?: number}> = ({d, f, w = 3.4, s, o}) => { const c = React.useContext(Ctx); return <path d={d} fill={f} stroke={s ?? c.o} strokeWidth={w * c.sw} strokeLinejoin="round" strokeLinecap="round" opacity={o} />; };
const F: React.FC<{d: string; f: string; o?: number}> = ({d, f, o}) => <path d={d} fill={f} opacity={o} />;
const L: React.FC<{d: string; c?: string; w?: number; o?: number}> = ({d, c, w = 3, o}) => { const x = React.useContext(Ctx); const col = c ?? x.o; return <path d={d} fill="none" stroke={col} strokeWidth={col === x.o && w >= 3.9 ? w * Math.max(x.sw, 0.9) : w * x.sw} strokeLinecap="round" strokeLinejoin="round" opacity={o} />; };

const FACE = 'M 146 112 C 144 62 172 42 200 42 C 228 42 256 62 254 112 C 254 150 236 178 200 190 C 164 178 146 150 146 112 Z';

const Eyes: React.FC<{s: S; e: CE; id: string}> = ({s, e, id}) => {
  const one = (cx: number, side: 1 | -1) => {
    const y = 124;
    if (e === 'smile') return <L d={`M ${cx - 14} ${y + 2} Q ${cx} ${y - 12} ${cx + 14} ${y + 2}`} w={4} />;
    if (e === 'cry') return <g><L d={`M ${cx - 14} ${y} Q ${cx} ${y + 8} ${cx + 14} ${y}`} w={4} /><path d={`M ${cx - 2} ${y + 8} Q ${cx - 7} ${y + 30} ${cx - 2} ${y + 46} Q ${cx + 4} ${y + 30} ${cx + 3} ${y + 8} Z`} fill="#8fd0f2" stroke="#4a8fc0" strokeWidth={1.6} /></g>;
    const top = e === 'angry' ? `M ${cx - 15} ${y - (side > 0 ? 2 : 8)} L ${cx + 15} ${y - (side > 0 ? 8 : 2)}` : '';
    const white = `M ${cx - 15} ${y} Q ${cx} ${y - (e === 'shocked' ? 16 : 12)} ${cx + 15} ${y} Q ${cx} ${y + (e === 'shocked' ? 13 : 10)} ${cx - 15} ${y} Z`;
    const r = e === 'shocked' ? 6 : 8.5;
    return (<g>
      <clipPath id={`${id}${cx}`}><path d={white} />{e === 'angry' && <rect x={0} y={0} width={0} height={0} />}</clipPath>
      <path d={white} fill="#fffdfa" />
      <g clipPath={`url(#${id}${cx})`}>
        <circle cx={cx + (e === 'sad' ? -1 : 0)} cy={y + (e === 'sad' ? 2 : 0)} r={r} fill={s.iris} />
        <circle cx={cx} cy={y + 2} r={r * 0.62} fill="#1a1216" />
        <circle cx={cx + 3} cy={y - 3} r={2.8} fill="#fff" /><circle cx={cx - 3} cy={y + 4} r={1.3} fill="#fff" opacity={0.8} />
        {e === 'angry' && <path d={`${top} L ${cx + 20} ${y - 30} L ${cx - 20} ${y - 30} Z`} fill={s.skin} />}
        <path d={`M ${cx - 16} ${y - 20} L ${cx + 16} ${y - 20} L ${cx + 16} ${y - 7} Q ${cx} ${y - 14} ${cx - 16} ${y - 7} Z`} fill={s.sh} opacity={0.25} />
      </g>
      <path d={white} fill="none" stroke={O} strokeWidth={1.4} />
      <L d={e === 'angry' ? top : `M ${cx - 16} ${y + 1} Q ${cx} ${y - (e === 'shocked' ? 17 : 13)} ${cx + 16} ${y + 1}`} w={4.2} />
      {s.lip && e !== 'angry' && <L d={`M ${cx + side * 15} ${y} L ${cx + side * 20} ${y - 5}`} w={2.6} />}
    </g>);
  };
  const by = e === 'shocked' ? 92 : e === 'sad' || e === 'cry' ? 100 : 102;
  const brow = (cx: number, side: 1 | -1) => {
    const inner = cx - side * 14, outer = cx + side * 14;
    const iy = e === 'angry' ? by + 10 : e === 'sad' || e === 'cry' ? by - 6 : by, oy = e === 'sad' || e === 'cry' ? by + 6 : by - 2;
    return <P d={`M ${inner} ${iy} Q ${cx} ${Math.min(iy, oy) - 5} ${outer} ${oy} Q ${cx} ${Math.min(iy, oy) - 1} ${inner} ${iy + 3} Z`} f={s.hsh} w={1.4} />;
  };
  return <g>{one(176, -1)}{one(224, 1)}{brow(176, -1)}{brow(224, 1)}</g>;
};
const Mouth: React.FC<{s: S; e: CE}> = ({s, e}) => {
  const lip = s.lip ?? '#b8625e';
  if (e === 'smile') return <g><P d="M 182 160 Q 200 164 218 160 Q 214 178 200 179 Q 186 178 182 160 Z" f="#8a3040" w={2.4} /><F d="M 186 161 Q 200 164 214 161 L 212 166 Q 200 168 188 166 Z" f="#fff" /><F d="M 190 173 Q 200 169 210 173 Q 204 178 200 178 Q 196 178 190 173 Z" f="#e07a84" /></g>;
  if (e === 'angry') return <g><P d="M 180 168 Q 200 154 220 168 Q 214 182 200 182 Q 186 182 180 168 Z" f="#7a2636" w={2.4} /><F d="M 186 163 Q 200 157 214 163 L 212 167 Q 200 162 188 167 Z" f="#fff" /></g>;
  if (e === 'shocked') return <P d="M 200 158 C 210 158 212 166 212 172 C 212 180 206 184 200 184 C 194 184 188 180 188 172 C 188 166 190 158 200 158 Z" f="#7a2636" w={2.4} />;
  if (e === 'sad' || e === 'cry') return <L d="M 186 172 Q 200 162 214 172" w={3.4} c={e === 'cry' ? O : lip} />;
  return <g><L d="M 188 166 Q 200 172 212 166" w={3.2} c={s.lip ? lip : O} /></g>;
};
const Glasses: React.FC<{k: 'round' | 'rect'}> = ({k}) => k === 'round'
  ? <g fill="none" stroke="#b8893a" strokeWidth={3.2}><circle cx={175} cy={125} r={21} /><circle cx={225} cy={125} r={21} /><path d="M 196 123 Q 200 119 204 123" /><path d="M 154 122 L 146 118 M 246 122 L 254 118" /></g>
  : <g fill="none" stroke="#3a3032" strokeWidth={3.4}><rect x={153} y={110} width={42} height={28} rx={6} /><rect x={205} y={110} width={42} height={28} rx={6} /><path d="M 195 121 L 205 121 M 153 118 L 146 115 M 247 118 L 254 115" /></g>;

const HairBack: React.FC<{s: S}> = ({s}) => {
  if (s.hs === 'long') return <g><P f={s.hair} d="M 138 110 C 128 40 172 24 204 26 C 244 28 276 54 266 118 C 276 180 288 250 282 318 C 272 340 250 344 238 330 L 162 330 C 150 344 128 340 118 318 C 112 250 126 180 138 110 Z" /><F f={s.hsh} d="M 134 200 C 130 250 128 290 132 316 C 140 330 152 332 160 326 L 158 230 Z" o={0.6} /></g>;
  if (s.hs === 'bob') return <P f={s.hair} d="M 138 112 C 128 44 170 26 204 28 C 242 30 276 54 264 116 C 272 150 272 190 262 214 C 250 226 236 222 232 212 L 168 212 C 162 222 148 226 138 214 C 128 190 130 150 138 112 Z" />;
  if (s.hs === 'perm') return <g>{[[150, 90], [172, 60], [204, 50], [236, 62], [256, 92], [262, 124], [140, 124]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={24} fill={s.hair} stroke={O} strokeWidth={3} />)}</g>;
  if (s.hs === 'bun') return <g><ellipse cx={200} cy={30} rx={40} ry={30} fill={s.hair} stroke={O} strokeWidth={3.4} /><L d="M 172 24 Q 200 10 228 24" c={s.hhl} w={2.6} /><L d="M 232 18 L 262 2" c="#c9a24c" w={4} /><circle cx={264} cy={0} r={6} fill="#ecd48e" stroke={O} strokeWidth={1.8} /></g>;
  if (s.hs === 'pig') return <g>{[-1, 1].map((k) => <g key={k}><P f={s.hair} d={k < 0 ? 'M 146 96 C 112 100 96 140 104 180 C 110 206 126 214 136 206 C 128 180 132 140 152 118 Z' : mx('M 146 96 C 112 100 96 140 104 180 C 110 206 126 214 136 206 C 128 180 132 140 152 118 Z')} />
    <P f="#d83a4a" d={k < 0 ? 'M 144 92 L 122 76 L 120 106 Z M 146 94 L 166 78 L 168 106 Z' : mx('M 144 92 L 122 76 L 120 106 Z M 146 94 L 166 78 L 168 106 Z')} w={2.4} /><circle cx={k < 0 ? 145 : 255} cy={93} r={6} fill="#b82a3a" stroke={O} strokeWidth={2} /></g>)}</g>;
  return null;
};
const HairFront: React.FC<{s: S}> = ({s}) => {
  if (s.hs === 'long') return <g><P f={s.hair} d="M 140 120 C 136 56 172 34 204 34 C 240 34 268 60 262 122 C 258 100 250 84 238 72 C 230 92 206 100 168 98 C 156 104 146 112 140 120 Z" /><L d="M 176 50 Q 204 42 230 56" c={s.hhl} w={4} o={0.8} /><L d="M 238 72 C 244 90 250 104 254 120" c={s.hsh} w={2.4} /></g>;
  if (s.hs === 'bob') return <g><P f={s.hair} d="M 140 124 C 134 56 170 36 202 36 C 236 36 268 58 262 124 C 254 110 248 98 244 86 Q 200 102 156 86 C 150 100 146 112 140 124 Z" /><L d="M 170 58 Q 204 46 236 60" c={s.hhl} w={4} o={0.8} /><L d="M 184 88 L 180 100 M 214 90 L 218 100" c={s.hsh} w={2.2} /></g>;
  if (s.hs === 'side') return <g><P f={s.hair} d="M 142 116 C 132 52 166 28 206 30 C 246 32 272 60 258 112 C 250 88 232 70 206 66 C 186 78 162 92 142 116 Z" /><L d="M 168 50 Q 204 36 240 54" c={s.hhl} w={4} o={0.8} /><L d="M 206 66 C 196 50 182 42 166 44" c={s.hsh} w={2.4} /></g>;
  if (s.hs === 'perm') return <g>{[[160, 70], [186, 56], [214, 56], [240, 70], [176, 84], [226, 84]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={18} fill={s.hair} stroke={O} strokeWidth={2.6} />)}<L d="M 180 50 Q 200 44 220 50" c={s.hhl} w={3} /></g>;
  if (s.hs === 'bun') return <g><P f={s.hair} d="M 144 118 C 140 62 170 44 200 44 C 232 44 262 62 256 118 C 250 92 236 76 222 70 Q 200 80 178 70 C 162 78 150 94 144 118 Z" /><L d="M 170 56 Q 200 46 230 56" c={s.hhl} w={3.4} o={0.9} /><L d="M 200 46 L 200 72" c={s.hsh} w={2.4} /></g>;
  if (s.hs === 'short') return <g><P f={s.hair} d="M 142 116 C 132 52 166 28 204 30 C 244 32 270 56 258 116 C 256 96 248 80 236 72 C 222 86 196 90 168 84 C 154 90 146 102 142 116 Z" /><P f={s.hair} d="M 196 34 L 212 14 L 218 38 Z" w={2.6} /><L d="M 174 44 Q 204 34 234 48" c={s.hhl} w={4} o={0.8} /></g>;
  if (s.hs === 'silver') return <g><P f={s.hair} d="M 144 112 C 138 60 168 40 200 40 C 232 40 262 60 256 112 C 252 92 244 80 232 74 C 220 82 190 84 166 76 C 154 84 148 98 144 112 Z" /><L d="M 172 54 Q 200 46 228 54" c={s.hhl} w={3.4} /><F f={s.sh} d="M 180 74 Q 200 80 220 74 L 216 80 Q 200 84 184 80 Z" o={0.5} /></g>;
  return <g><P f={s.hair} d="M 142 118 C 136 56 170 36 200 36 C 232 36 264 56 258 118 C 252 96 242 82 228 74 C 220 88 202 92 184 82 C 166 88 150 100 142 118 Z" /><L d="M 174 50 Q 200 42 226 52" c={s.hhl} w={3.6} o={0.8} /></g>;
};
const Head: React.FC<{s: S; e: CE; id: string}> = ({s, e, id}) => (<g>
  <P f={s.skin} d="M 184 176 L 184 226 Q 200 234 216 226 L 216 176 Z" /><F f={s.sh} d="M 184 180 Q 200 204 216 180 L 216 200 Q 200 212 184 200 Z" />
  <ellipse cx={146} cy={126} rx={9} ry={14} fill={s.skin} stroke={O} strokeWidth={3} /><ellipse cx={254} cy={126} rx={9} ry={14} fill={s.skin} stroke={O} strokeWidth={3} />
  <clipPath id={`${id}f`}><path d={FACE} /></clipPath>
  <path d={FACE} fill={s.skin} />
  <g clipPath={`url(#${id}f)`}><F f={s.sh} d="M 226 40 C 258 90 256 150 212 196 L 270 196 L 270 40 Z" o={0.55} /><F f={s.sh} d="M 140 40 L 260 40 L 260 96 Q 200 86 140 96 Z" o={0.45} /></g>
  <path d={FACE} fill="none" stroke={O} strokeWidth={3.4} />
  {s.wr && <g opacity={0.5}><L d="M 152 136 Q 158 142 156 150" w={1.8} c={s.sh} /><L d="M 248 136 Q 242 142 244 150" w={1.8} c={s.sh} /><L d="M 180 158 Q 176 166 180 172 M 220 158 Q 224 166 220 172" w={2} c={s.sh} /></g>}
  <ellipse cx={166} cy={152} rx={13} ry={7} fill="#f08a8a" opacity={e === 'angry' ? 0.5 : 0.3} /><ellipse cx={234} cy={152} rx={13} ry={7} fill="#f08a8a" opacity={e === 'angry' ? 0.5 : 0.3} />
  <Eyes s={s} e={e} id={id} />
  <L d="M 202 136 Q 206 146 198 150" w={2.4} c={s.sh} />
  <Mouth s={s} e={e} />
  {s.glasses && <Glasses k={s.glasses} />}
  <HairFront s={s} />
  {e === 'angry' && <g transform="translate(262 62)"><L d="M -8 -8 Q 0 0 -8 8 M 8 -8 Q 0 0 8 8" c="#d83a4a" w={4.2} /></g>}
  {e === 'shocked' && <g><path d="M 262 70 Q 270 88 262 98 Q 254 88 262 70 Z" fill="#9fd8f6" stroke="#4a8fc0" strokeWidth={1.8} /></g>}
</g>);

const ARM = 'M 134 246 C 112 256 106 300 106 358 L 102 452 L 134 456 L 140 362 C 142 322 148 290 154 268 Z';
const Body: React.FC<{s: S; id: string}> = ({s, id}) => {
  const J = s.jk ?? s.top;
  const torso = 'M 134 240 Q 200 220 266 240 L 276 474 Q 200 492 124 474 Z';
  const hand = (x: number) => <g><ellipse cx={x} cy={474} rx={17} ry={22} fill={s.skin} stroke={O} strokeWidth={3} /><F f={s.sh} d={`M ${x + 4} 456 Q ${x + 18} 470 ${x + 8} 494 Q ${x + 14} 474 ${x + 4} 456 Z`} o={0.7} /></g>;
  return (<g>
    <g transform="translate(0 470) scale(1 0.8) translate(0 -470)"><ellipse cx={200} cy={948} rx={110} ry={18} fill="#000" opacity={0.14} />
    {s.skirt ? (<g>
      <P f={s.skin} d="M 162 640 L 160 918 L 188 918 L 192 640 Z" /><P f={s.skin} d="M 208 640 L 212 918 L 240 918 L 238 640 Z" />
      <F f={s.sh} d="M 180 650 L 186 916 L 188 916 L 190 650 Z" /><F f={s.sh} d="M 228 650 L 236 916 L 240 916 L 236 650 Z" />
      <P f={s.shoe} d="M 156 912 L 192 912 L 194 940 Q 170 948 150 940 Z" /><P f={s.shoe} d="M 208 912 L 244 912 L 250 940 Q 230 948 206 940 Z" />
    </g>) : (<g>
      <P f={s.low} d="M 150 470 L 146 914 L 194 914 L 198 528 L 202 528 L 206 914 L 254 914 L 250 470 Z" />
      <F f={s.lowSh} d="M 226 500 L 232 912 L 252 912 L 248 480 Z" /><L d="M 200 490 L 200 528" w={2.4} />
      <P f={s.shoe} d="M 142 908 L 196 908 L 198 940 Q 160 950 134 940 Z" /><P f={s.shoe} d="M 204 908 L 258 908 L 266 940 Q 240 950 202 940 Z" />
    </g>)}</g>
    <P f={s.jkKind === 'sweater' || s.jkKind === 'dress' ? J : s.jkKind === 'vest' ? s.top : J} d={ARM} /><P f={s.jkKind === 'sweater' || s.jkKind === 'dress' ? J : s.jkKind === 'vest' ? s.top : J} d={mx(ARM)} />
    <F f={s.jkKind === 'vest' ? s.topSh : s.jkSh} d="M 122 300 C 116 340 114 400 112 450 L 124 452 C 126 400 130 350 136 300 Z" o={0.8} />
    {hand(118)}{hand(282)}
    {s.skirt && s.jkKind !== 'dress' && <g><P f={s.low} d="M 140 466 L 126 652 Q 200 668 274 652 L 260 466 Z" /><F f={s.lowSh} d="M 226 470 L 246 660 L 272 652 L 258 468 Z" /><L d="M 200 476 L 200 660" w={2} o={0.5} /></g>}
    {s.jkKind === 'dress' ? (<g><P f={s.top} d="M 136 240 Q 200 222 264 240 L 268 430 L 290 650 Q 200 676 110 650 L 132 430 Z" /><F f={s.topSh} d="M 230 250 L 262 244 L 266 432 L 286 648 L 250 660 L 236 432 Z" /><P f="#f4a6b4" d="M 132 424 Q 200 440 268 424 L 268 446 Q 200 462 132 446 Z" w={2.6} /><P f="#d83a4a" d="M 200 436 L 178 422 L 178 454 Z M 200 436 L 222 422 L 222 454 Z" w={2.2} /></g>) : (<g>
      <P f={s.top} d={torso} />
      {s.jkKind === 'sweater' ? (<g><P f={J} d={torso} /><F f={s.jkSh} d="M 230 240 L 266 240 L 276 474 Q 252 480 232 482 Z" o={0.8} /><P f={s.top} d="M 176 226 L 200 262 L 224 226 Z" w={2.6} />{[0, 1, 2, 3].map((k) => <L key={k} d={`M 140 ${300 + k * 44} Q 200 ${294 + k * 44} 260 ${300 + k * 44}`} c={s.jkSh} w={2} o={0.55} />)}<P f={s.jkSh} d="M 128 456 Q 200 476 272 456 L 276 474 Q 200 492 124 474 Z" w={2.6} /></g>) : (<g>
        <F f={s.topSh} d="M 200 240 L 228 238 L 236 480 L 206 486 Z" o={0.6} />
        {s.jkKind === 'vest' && <g><L d="M 200 244 L 200 480" c="#8ea8c8" w={1.6} /><P f="#b8893a" d="M 196 250 L 204 250 L 206 270 L 194 270 Z" w={0} /></g>}
        <P f={J} d={s.jkKind === 'vest' ? 'M 140 256 Q 168 240 180 236 L 200 360 L 200 484 Q 160 482 128 472 Z' : 'M 134 240 Q 160 228 178 226 L 200 330 L 196 486 Q 158 484 124 474 Z'} />
        <P f={J} d={mx(s.jkKind === 'vest' ? 'M 140 256 Q 168 240 180 236 L 200 360 L 200 484 Q 160 482 128 472 Z' : 'M 134 240 Q 160 228 178 226 L 200 330 L 196 486 Q 158 484 124 474 Z')} />
        <F f={s.jkSh} d={mx('M 150 300 L 196 330 L 196 486 Q 170 484 146 480 Z')} o={0.7} />
        {s.jkKind === 'blazer' && <g><P f={s.jkSh} d="M 178 226 L 164 262 L 184 272 L 200 330 Z" w={2.4} /><P f={s.jkSh} d={mx('M 178 226 L 164 262 L 184 272 L 200 330 Z')} w={2.4} /><circle cx={210} cy={400} r={5} fill="#e8c86a" stroke={O} strokeWidth={1.8} /><circle cx={210} cy={434} r={5} fill="#e8c86a" stroke={O} strokeWidth={1.8} /></g>}
        {s.jkKind === 'vest' && <g>{[380, 416, 452].map((y) => <circle key={y} cx={208} cy={y} r={4.5} fill="#d8d8e0" stroke={O} strokeWidth={1.6} />)}<P f={s.top} d="M 178 226 L 200 248 L 222 226 L 214 218 L 200 236 L 186 218 Z" w={2.4} /></g>}
        {s.jkKind === 'cardigan' && <g>{[300, 350, 400, 450].map((y) => <circle key={y} cx={188} cy={y} r={4} fill="#f0e0c0" stroke={O} strokeWidth={1.4} />)}</g>}
      </g>)}
    </g>)}
    {s.pearls && <g>{[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={200 + k * 7.2} cy={232 + k * k * 0.9} r={4.2} fill="#f6f1e6" stroke="#9e958a" strokeWidth={1.2} />)}</g>}
  </g>);
};

type Opt = {soft?: boolean; chibi?: boolean; ov?: Partial<S>};
export const Toon2D: React.FC<{who: string; e?: CE; x?: number; y?: number; k?: number} & Opt> = ({who, e = 'neutral', x = 0, y = 0, k = 1, soft, chibi, ov}) => {
  const s: S = {...C2[who], ...(ov ?? {})}; const id = `t2${who}${e}${x}${y}${soft ? 's' : ''}${chibi ? 'c' : ''}${s.hs}`.replace(/[^a-z0-9]/gi, '');
  const ctx = soft ? {o: s.hsh === '#0e0c10' ? '#3a3044' : s.hsh, sw: 0.7} : {o: O, sw: 1};
  const kid = s.kid || chibi; const hs = chibi ? (s.kid ? 1.3 : 1.55) : 1.18, bx = chibi ? 0.92 : 0.9, by = chibi ? (s.kid ? 0.5 : 0.56) : 0.62;
  const head = (n: React.ReactNode) => <g transform={`translate(200 560) scale(${hs}) translate(-200 -228)`}>{n}</g>;
  return (<Ctx.Provider value={ctx}><g transform={`translate(${x} ${y}) scale(${k})`}>{kid ? (<>{head(<HairBack s={s} />)}<g transform={`translate(200 560) scale(${bx} ${by}) translate(-200 -230)`}><Body s={s} id={id} /></g>{head(<Head s={s} e={e} id={id} />)}</>) : (<><HairBack s={s} /><Body s={s} id={id} /><Head s={s} e={e} id={id} /></>)}</g></Ctx.Provider>);
};

const NAMES: [string, string, string][] = [['me', 'Bà Hạnh', 'mẹ chồng'], ['bo', 'Ông Phúc', 'bố chồng'], ['lan', 'Lan', 'người kể'], ['hung', 'Hùng', 'chồng'], ['na', 'Bé Na', '5 tuổi']];
const EX: CE[] = ['neutral', 'smile', 'angry', 'sad', 'shocked', 'cry'];
export const Cartoon2DBoard: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#fbf1e4,#f0dcc6)', fontFamily: 'Be Vietnam Pro, sans-serif'}}>
    <div style={{position: 'absolute', left: 60, top: 34, fontWeight: 900, fontSize: 52, color: '#5e1827'}}>Chuyện nhà Lan & Hùng · bản hoạt hình 2D (thử)</div>
    <svg width={1920} height={1220} viewBox="0 0 1920 1220" style={{position: 'absolute', left: 0, top: 0}}>
      {NAMES.map(([w], i) => <Toon2D key={w} who={w} e={w === 'lan' ? 'smile' : 'neutral'} x={40 + i * 370} y={w === 'na' ? 50 : 112} k={0.8} />)}
      {NAMES.map(([, n, r], i) => <g key={n}><text x={188 + i * 370} y={860} textAnchor="middle" fontSize={38} fontWeight={900} fill="#2e2228">{n}</text><text x={188 + i * 370} y={896} textAnchor="middle" fontSize={26} fontWeight={700} fill="#7a6068">{r}</text></g>)}
      {['lan', 'hung'].map((w, r) => EX.map((e, i) => <g key={w + e} transform={`translate(${60 + i * 150 + r * 930} 930)`}><rect x={0} y={0} width={140} height={190} rx={18} fill="#fffaf3" stroke="#e2cdb8" strokeWidth={3} /><svg x={0} y={6} width={140} height={170} viewBox="120 20 160 200"><Toon2D who={w} e={e} /></svg><text x={70} y={210} textAnchor="middle" fontSize={20} fontWeight={800} fill="#7a6068">{({neutral: 'bình thường', smile: 'vui', angry: 'giận', sad: 'buồn', shocked: 'sốc', cry: 'khóc'} as Record<string, string>)[e]}</text></g>))}
    </svg>
  </AbsoluteFill>
);

// ---------- casting: soft 2D vs chibi options
const OPTS: {t: string; sub: string; r: (w: string, e: CE) => React.ReactNode}[] = [
  {t: '1 · 2D mềm', sub: 'nét màu mảnh, tỉ lệ người lớn', r: (w, e) => <Toon2D who={w} e={e} soft />},
  {t: '2 · 2D mềm, tóc khác', sub: 'nét màu mảnh, kiểu tóc 2', r: (w, e) => <Toon2D who={w} e={e} soft ov={{hs: ({lan: 'bob', hung: 'side', me: 'perm'} as Record<string, S['hs']>)[w]}} />},
  {t: '3 · 2D nét đậm', sub: 'viền đen rõ (bản vừa gửi)', r: (w, e) => <Toon2D who={w} e={e} />},
  {t: '4 · Chibi mềm mới', sub: 'đầu to, nét màu mảnh', r: (w, e) => <Toon2D who={w} e={e} soft chibi />},
  {t: '5 · Chibi hiện tại', sub: 'bộ đang dùng Ngày 3–4', r: () => null},
];
const CHIBI: Record<string, string> = {lan: 'lanp', hung: 'hung', me: 'mc'};
const ROWS: [string, string][] = [['lan', 'LAN'], ['hung', 'HÙNG'], ['me', 'BÀ HẠNH']];
export const CastingSoftBoard: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#fbf3e8,#f1dfcb)', fontFamily: 'Be Vietnam Pro, sans-serif'}}>
    <div style={{position: 'absolute', left: 50, top: 24, fontWeight: 900, fontSize: 50, color: '#5e1827'}}>Casting · 2D mềm hay chibi?</div>
    {OPTS.map((o, i) => <div key={o.t} style={{position: 'absolute', left: 190 + i * 346, top: 96, width: 330, textAlign: 'center'}}><div style={{fontWeight: 900, fontSize: 32, color: '#2e2228'}}>{o.t}</div><div style={{fontWeight: 700, fontSize: 21, color: '#8a6e74'}}>{o.sub}</div></div>)}
    {ROWS.map(([w, n], r) => <React.Fragment key={w}>
      <div style={{position: 'absolute', left: 30, top: 300 + r * 560, width: 150, fontWeight: 900, fontSize: 40, color: '#5e1827'}}>{n}</div>
      {OPTS.map((o, i) => <div key={i} style={{position: 'absolute', left: 190 + i * 346, top: 180 + r * 560, width: 330, height: 540, background: '#fffaf3', borderRadius: 26, border: '3px solid #e5d0bb', overflow: 'hidden'}}>
        {i === 4 ? <svg width={210} height={520} viewBox="40 60 560 1580" style={{position: 'absolute', left: 0, top: 10}}><AnimeChar who={CHIBI[w] as any} e="neutral" open={false} s1 /></svg>
          : <svg width={210} height={520} viewBox={i === 3 ? '40 220 320 760' : '70 20 260 960'} style={{position: 'absolute', left: 0, top: 10}}>{o.r(w, 'neutral')}</svg>}
        {(['smile', 'angry', 'cry'] as CE[]).map((e, j) => <svg key={e} width={112} height={112} viewBox={i === 4 ? '150 250 340 380' : i === 3 ? '60 230 280 290' : '120 20 160 200'} style={{position: 'absolute', left: 210, top: 40 + j * 160, background: '#f3e6d6', borderRadius: 18}}>{i === 4 ? <AnimeChar who={CHIBI[w] as any} e={(e === 'smile' ? 'smug' : e) as any} open={e === 'angry'} s1 /> : o.r(w, e)}</svg>)}
      </div>)}
    </React.Fragment>)}
  </AbsoluteFill>
);

// ---------- free code preview of the 3 animated-AI directions (H1 3D film, H2 soft 2D anime, H3 chibi 3D)
const Puffy: React.FC<{id: string; k?: number}> = ({id, k = 1}) => (
  <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
    <feGaussianBlur in="SourceAlpha" stdDeviation={9 * k} result="b" />
    <feSpecularLighting in="b" surfaceScale={10} specularConstant={1.1} specularExponent={18} lightingColor="#fff6ea" result="s"><fePointLight x={-600} y={-900} z={900} /></feSpecularLighting>
    <feComposite in="s" in2="SourceAlpha" operator="in" result="sh" />
    <feGaussianBlur in="SourceAlpha" stdDeviation={14 * k} result="b2" /><feOffset in="b2" dx={-6} dy={-8} result="o" />
    <feComposite in="SourceAlpha" in2="o" operator="out" result="rim" /><feFlood floodColor="#3a2030" floodOpacity={0.35} /><feComposite in2="rim" operator="in" result="dark" />
    <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="dark" /><feMergeNode in="sh" /></feMerge>
  </filter>
);
const FOUR = ['lan', 'hung', 'me', 'bo'];
const DIRS: {t: string; sub: string; bg: string; mode: 'h1' | 'h2' | 'h3'}[] = [
  {t: 'H1 · 3D hoạt hình phim', sub: 'khối tròn, ánh sáng điện ảnh', bg: 'linear-gradient(180deg,#e9d3bb,#c9a587)', mode: 'h1'},
  {t: 'H2 · 2D anime mềm', sub: 'nét mảnh, màu pastel ấm', bg: 'linear-gradient(180deg,#fbeee4,#f3d9cf)', mode: 'h2'},
  {t: 'H3 · Chibi 3D dễ thương', sub: 'đầu to, mắt bóng, chất liệu mềm', bg: 'linear-gradient(180deg,#fff1dc,#f6d7b8)', mode: 'h3'},
];
export const AiDirectionsPreview: React.FC = () => (
  <AbsoluteFill style={{background: '#241a22', fontFamily: 'Be Vietnam Pro, sans-serif'}}>
    <div style={{position: 'absolute', left: 50, top: 26, fontWeight: 900, fontSize: 48, color: '#f6e6c8'}}>Casting hoạt hình AI · bản phác miễn phí (vẽ code)</div>
    <div style={{position: 'absolute', left: 52, top: 88, fontWeight: 700, fontSize: 24, color: '#c9b3a6'}}>Chỉ để chọn hướng. Ảnh AI thật sẽ mịn và chi tiết hơn nhiều.</div>
    {DIRS.map((d, i) => <div key={d.t} style={{position: 'absolute', left: 40 + i * 630, top: 140, width: 610, height: 900, borderRadius: 30, background: d.bg, overflow: 'hidden', border: '4px solid #5a4050'}}>
      <svg width={610} height={780} viewBox={d.mode === 'h3' ? '0 180 1600 2040' : '0 0 1600 2040'} style={{position: 'absolute', left: 0, top: 10}}>
        <defs><Puffy id={`pf${i}`} k={d.mode === 'h3' ? 1.2 : 1} /></defs>
        <rect x={0} y={1560} width={1600} height={600} fill="#000" opacity={0.07} />
        <g filter={d.mode === 'h2' ? undefined : `url(#pf${i})`}>
          {FOUR.map((w, j) => <Toon2D key={w} who={w} e={w === 'lan' ? 'smile' : w === 'me' ? 'angry' : 'neutral'} x={d.mode === 'h3' ? j * 380 - 110 : j * 380 - 70} y={d.mode === 'h3' ? 300 : 380} k={d.mode === 'h3' ? 1.45 : 1.3} soft={d.mode !== 'h1'} chibi={d.mode === 'h3'} />)}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center'}}><div style={{fontWeight: 900, fontSize: 38, color: '#2e2228'}}>{d.t}</div><div style={{fontWeight: 700, fontSize: 24, color: '#6e5560'}}>{d.sub}</div></div>
    </div>)}
  </AbsoluteFill>
);
