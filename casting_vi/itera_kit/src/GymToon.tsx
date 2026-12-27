/** Cartoon gym scene, seen from behind: a lifter doing step-back lunges with a barbell. Drawn in code; stands in for the user's real clip. */
import React from 'react';
import {useT} from './LinkWorld';

const INK = '#17131F', SKIN = '#F2B48C', TOP = '#8E7BFF', PANTS = '#2B2F55', STEEL = '#8FA3B8';
const st = {stroke: INK, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const Limb: React.FC<{d: string; w: number; c: string}> = ({d, w, c}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 13} /><path d={d} stroke={c} strokeWidth={w} /></g>;
const Plate: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g><rect x={x - 13} y={y - 62} width={26} height={124} rx={11} fill="#FF4D5E" {...st} /><rect x={x + s * 25 - 10} y={y - 44} width={20} height={88} rx={9} fill="#FFD84D" {...st} /></g>;
/** shine = seconds at which the back starts to sparkle; tired = more sweat. */
export const GymToon: React.FC<{shine?: number; tired?: boolean}> = ({shine = 1e9, tired}) => {
  const t = useT(); const P = 2.5, ph = (t % P) / P, rep = Math.floor(t / P); const d = (1 - Math.cos(ph * 2 * Math.PI)) / 2; const left = rep % 2 === 1;
  const y = 92 * d, cx = 245 + Math.sin(t * 9) * 1.4 * d, sh = 318 + y, hip = 492 + y, bar = sh - 22; const back = 62 * d, lift = 14 * Math.sin(Math.min(1, d * 1.2) * Math.PI);
  const leg = (s: number, moving: boolean) => { const hx = cx + s * 25, fx = 245 + s * (34 + (moving ? 8 * d : 0)), fy = 690 + (moving ? back - lift : 0); const ky = (hip + fy) / 2 + 4, kx = (hx + fx) / 2 + s * (4 + (moving ? 8 : 26) * d);
    return <g><Limb d={`M${hx} ${hip} Q${kx} ${ky - 20} ${kx} ${ky} Q${kx} ${ky + 26} ${fx} ${fy - 34}`} w={43} c={PANTS} /><Limb d={`M${fx} ${fy - 34} L${fx} ${fy - 10}`} w={28} c="#fff" /><path d={`M${fx - 25} ${fy + 14} Q${fx - 27} ${fy - 17} ${fx} ${fy - 17} Q${fx + 27} ${fy - 17} ${fx + 25} ${fy + 14} Z`} fill="#FFD84D" {...st} /><path d={`M${fx - 24} ${fy + 7} H${fx + 24}`} stroke="#fff" strokeWidth={6} /></g>; };
  const arm = (s: number) => <g><Limb d={`M${cx + s * 48} ${sh + 10} L${cx + s * 88} ${sh + 58} L${cx + s * 95} ${bar + 6}`} w={25} c={SKIN} /></g>;
  const drops = tired ? 4 : 2; const on = t >= shine;
  return <svg viewBox="0 0 490 870" width="100%" height="100%" style={{display: 'block'}}>
    <rect width={490} height={870} fill="#2E6F7E" /><rect y={0} width={490} height={120} fill="#25596A" />
    {[95, 245, 395].map((x) => <g key={x}><rect x={x - 46} y={34} width={92} height={18} rx={9} fill="#FFF4C4" {...st} strokeWidth={5} /><path d={`M${x - 40} 58 L${x - 95} 330 H${x + 95} L${x + 40} 58 Z`} fill="#fff" opacity={0.07} /></g>)}
    <rect x={125} y={122} width={240} height={58} rx={16} fill="#FFD84D" {...st} /><text x={245} y={162} textAnchor="middle" fontSize={33} fontWeight={800} fill={INK} letterSpacing={-1}>PHÒNG GYM</text>
    {[0, 1, 2].map((i) => <g key={i}>{[-1, 1].map((s) => { const x = 245 + s * (128 + i * 0), yy = 470 + i * 52; return <g key={s}><rect x={x - 30} y={yy - 6} width={60} height={12} fill={STEEL} {...st} strokeWidth={5} /><circle cx={x - 27} cy={yy} r={15} fill="#FF8A4C" {...st} strokeWidth={5} /><circle cx={x + 27} cy={yy} r={15} fill="#FF8A4C" {...st} strokeWidth={5} /></g>; })}</g>)}
    <rect y={630} width={490} height={240} fill="#4B3F72" /><path d="M0 630 H490" stroke={INK} strokeWidth={7} />{[-260, -120, 0, 120, 260].map((k) => <path key={k} d={`M${245 + k * 0.7} 630 L${245 + k * 1.7} 870`} stroke="#3E335F" strokeWidth={5} />)}<path d="M0 735 H490" stroke="#3E335F" strokeWidth={5} />
    {[42, 448].map((x) => <g key={x}><rect x={x - 15} y={96} width={30} height={620} rx={8} fill={STEEL} {...st} />{[180, 270, 360, 450, 540].map((k) => <circle key={k} cx={x} cy={k} r={5} fill={INK} />)}<rect x={x - 34} y={704} width={68} height={26} rx={10} fill="#5E7086" {...st} /></g>)}<rect x={26} y={84} width={438} height={28} rx={10} fill={STEEL} {...st} />
    <ellipse cx={245} cy={712} rx={118 - 12 * d} ry={17} fill={INK} opacity={0.35} />
    {leg(left ? 1 : -1, false)}{leg(left ? -1 : 1, true)}
    <path d={`M${cx - 47} ${hip - 32} Q${cx} ${hip - 44} ${cx + 47} ${hip - 32} L${cx + 50} ${hip + 14} Q${cx} ${hip + 36} ${cx - 50} ${hip + 14} Z`} fill={PANTS} {...st} />
    <path d={`M${cx - 62} ${sh - 4} Q${cx} ${sh - 28} ${cx + 62} ${sh - 4} Q${cx + 56} ${sh + 80} ${cx + 45} ${hip - 30} Q${cx} ${hip - 18} ${cx - 45} ${hip - 30} Q${cx - 56} ${sh + 80} ${cx - 62} ${sh - 4} Z`} fill={TOP} {...st} />
    <text x={cx} y={sh + 92} textAnchor="middle" fontSize={40}>💪</text>
    {[-1, 1].map((s) => <React.Fragment key={s}>{arm(s)}</React.Fragment>)}
    <rect x={cx - 15} y={sh - 48} width={30} height={42} rx={10} fill={SKIN} {...st} />
    <rect x={cx - 222} y={bar - 8} width={444} height={16} rx={8} fill="#DCE6F0" {...st} strokeWidth={6} /><Plate x={cx - 172} y={bar} s={-1} /><Plate x={cx + 172} y={bar} s={1} />
    {[-1, 1].map((s) => <rect key={s} x={cx + s * 95 - 17} y={bar - 17} width={34} height={34} rx={13} fill={SKIN} {...st} />)}
    <g transform={`rotate(${Math.sin(t * 5) * 2.5} ${cx} ${sh - 50})`}><circle cx={cx - 49} cy={sh - 84} r={11} fill={SKIN} {...st} /><circle cx={cx + 49} cy={sh - 84} r={11} fill={SKIN} {...st} /><circle cx={cx} cy={sh - 152 + Math.sin(t * 7) * 3} r={25} fill="#4A2B22" {...st} /><path d={`M${cx - 49} ${sh - 86} Q${cx - 50} ${sh - 140} ${cx} ${sh - 140} Q${cx + 50} ${sh - 140} ${cx + 49} ${sh - 86} Q${cx + 44} ${sh - 38} ${cx} ${sh - 38} Q${cx - 44} ${sh - 38} ${cx - 49} ${sh - 86} Z`} fill="#4A2B22" {...st} /><path d={`M${cx - 48} ${sh - 100} Q${cx} ${sh - 118} ${cx + 48} ${sh - 100}`} stroke="#FF4D5E" strokeWidth={13} fill="none" /></g>
    {Array.from({length: drops}, (_, i) => { const k = ((t * 1.1 + i / drops) % 1), s = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${cx + s * (58 + 46 * k)} ${sh - 96 - 34 * Math.sin(k * Math.PI) + 40 * k}) rotate(${s * -25})`} opacity={1 - k} d="M0 -15 Q12 3 0 10 Q-12 3 0 -15 Z" fill="#7FE3FF" stroke={INK} strokeWidth={4} />; })}
    {on && [[-88, 20, 34], [92, 70, 42], [-74, 128, 28], [70, -8, 26]].map(([x, yy, r], i) => { const k = 0.55 + 0.45 * Math.sin(t * 9 + i * 1.7); const R = r * k; return <path key={i} transform={`translate(${cx + x} ${sh + yy})`} d={`M0 ${-R} Q${R * 0.15} ${-R * 0.15} ${R} 0 Q${R * 0.15} ${R * 0.15} 0 ${R} Q${-R * 0.15} ${R * 0.15} ${-R} 0 Q${-R * 0.15} ${-R * 0.15} 0 ${-R} Z`} fill="#FFE96B" stroke={INK} strokeWidth={4} />; })}
  </svg>; };
