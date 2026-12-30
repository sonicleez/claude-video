/**
 * LivelyRoom — animated home sets for "Chuyện nhà Lan & Hùng" (replaces the static peach PNG).
 * kind: 'living' (default), 'kitchen', 'bedroom'. Everything moves gently from the frame clock:
 * swaying curtains, twinkling stars, drifting cloud, city windows turning on and off, a ticking clock,
 * a swaying plant, a sleeping cat breathing on the windowsill, a swinging pendant lamp, dust in the light.
 * Layout keeps the existing contract: floor line at y≈1300, sticker band y≈380–440 left clear in the middle.
 */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

const FPS = 30;
const INK = '#33232d';
const r = (i: number) => {const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x);};

const Window: React.FC<{t: number; x: number; y: number; w: number; h: number}> = ({t, x, y, w, h}) => {
  const sway = Math.sin(t * 0.9) * 10, sway2 = Math.sin(t * 0.9 + 1.3) * 10;
  const cloudX = ((t * 18) % (w + 220)) - 160;
  return (<g>
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141a3a" /><stop offset="1" stopColor="#2e3a6e" /></linearGradient>
      <clipPath id="win"><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={8} fill="#6a4632" stroke={INK} strokeWidth={5} />
    <g clipPath="url(#win)">
      <rect x={x} y={y} width={w} height={h} fill="url(#sky)" />
      {Array.from({length: 22}).map((_, i) => {const o = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + r(i) * 1.6) + i)); return <rect key={i} x={x + 8 + r(i + 3) * (w - 16)} y={y + 8 + r(i + 9) * h * 0.45} width={4} height={4} fill="#e8ecff" opacity={o} />;})}
      <circle cx={x + w - 60} cy={y + 60} r={26} fill="#efe9cf" /><circle cx={x + w - 49} cy={y + 53} r={23} fill="#1a2146" />
      <g opacity={0.55} transform={`translate(${x + cloudX} ${y + 110})`}><ellipse cx={0} cy={0} rx={60} ry={16} fill="#5a6494" /><ellipse cx={34} cy={-10} rx={36} ry={14} fill="#5a6494" /></g>
      {Array.from({length: 5}).map((_, i) => {const bw = w / 5 - 4, bh = 90 + r(i + 21) * (h * 0.45), bx = x + i * (w / 5) + 2, by = y + h - bh; return (<g key={i}>
        <rect x={bx} y={by} width={bw} height={bh} fill={i % 2 ? '#222a52' : '#2a3462'} />
        {Array.from({length: 8}).map((_, k) => {const on = Math.sin(t * 0.35 + i * 3.1 + k * 1.7) > -0.3; return <rect key={k} x={bx + 6 + (k % 2) * (bw / 2 - 2)} y={by + 12 + Math.floor(k / 2) * 26} width={bw / 2 - 12} height={12} fill={on ? '#f2cf6a' : '#1c2246'} opacity={0.9} />;})}</g>);})}
    </g>
    <rect x={x + w / 2 - 5} y={y} width={10} height={h} fill="#6a4632" /><rect x={x} y={y + h * 0.48} width={w} height={10} fill="#6a4632" />
    <rect x={x - 30} y={y + h + 10} width={w + 60} height={22} rx={6} fill="#8a5e42" stroke={INK} strokeWidth={4} />
    <rect x={x - 60} y={y - 46} width={w + 120} height={12} rx={6} fill="#5a3a2c" />
    <path d={`M ${x - 54} ${y - 40} L ${x + 34} ${y - 40} Q ${x + 20 + sway} ${y + h * 0.55} ${x + 46 + sway * 1.6} ${y + h + 40} L ${x - 54} ${y + h + 40} Z`} fill="#c8646a" stroke={INK} strokeWidth={4} />
    <path d={`M ${x + w + 54} ${y - 40} L ${x + w - 34} ${y - 40} Q ${x + w - 20 + sway2} ${y + h * 0.55} ${x + w - 46 + sway2 * 1.6} ${y + h + 40} L ${x + w + 54} ${y + h + 40} Z`} fill="#c8646a" stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((k) => <line key={k} x1={x - 30 + k * 24} y1={y - 40} x2={x - 26 + k * 24 + sway * 0.6} y2={y + h + 36} stroke="#a8484f" strokeWidth={3} />)}
  </g>);
};

const Cat: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => {
  const b = 1 + Math.sin(t * 2.2) * 0.04; const tail = Math.sin(t * 1.4) * 12;
  return (<g transform={`translate(${x} ${y})`}>
    <path d={`M 44 -6 Q 80 ${-10 + tail} 78 ${-34 + tail}`} stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d={`M 44 -6 Q 80 ${-10 + tail} 78 ${-34 + tail}`} stroke="#e8a35a" strokeWidth={7} fill="none" strokeLinecap="round" />
    <g transform={`scale(1 ${b})`} style={{transformOrigin: '0px 0px'}}><ellipse cx={0} cy={-22} rx={56} ry={26} fill="#e8a35a" stroke={INK} strokeWidth={5} />
      <path d="M -30 -40 Q -10 -36 10 -42" stroke="#c4803e" strokeWidth={5} fill="none" /></g>
    <circle cx={-44} cy={-34} r={22} fill="#e8a35a" stroke={INK} strokeWidth={5} />
    <path d="M -62 -46 L -58 -66 L -46 -52 Z M -40 -54 L -30 -70 L -26 -50 Z" fill="#e8a35a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -54 -34 q 5 4 10 0 M -40 -34 q 5 4 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
    <text x={-10} y={-70 - ((t * 14) % 40)} fontSize={26} fontWeight={900} fill="#7a6a8a" opacity={1 - ((t * 14) % 40) / 40} fontFamily="sans-serif">z</text>
  </g>);
};

const Clock: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => {
  const sec = (Math.floor(t) % 60) * 6, min = 120 + t * 0.1;
  return (<g transform={`translate(${x} ${y})`}>
    <circle r={58} fill="#f7f0e2" stroke="#6a4632" strokeWidth={10} />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={-2} y={-48} width={4} height={i % 3 ? 7 : 12} fill={INK} transform={`rotate(${i * 30})`} />)}
    <rect x={-4} y={-30} width={8} height={32} rx={4} fill={INK} transform="rotate(300)" />
    <rect x={-3} y={-42} width={6} height={44} rx={3} fill={INK} transform={`rotate(${min})`} />
    <rect x={-1.5} y={-46} width={3} height={52} fill="#c8464f" transform={`rotate(${sec})`} /><circle r={6} fill="#c8464f" />
  </g>);
};

const Plant: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-50, -25, 0, 25, 50].map((a, i) => {const sw = Math.sin(t * 1.1 + i) * 4; return <path key={i} d={`M 0 0 Q ${a * 0.6} -60 ${a * 1.6 + sw} ${-130 - Math.abs(a) * 0.6}`} stroke="#3d6a48" strokeWidth={6} fill="none" />;})}
    {[-50, -25, 0, 25, 50].map((a, i) => {const sw = Math.sin(t * 1.1 + i) * 4; return <ellipse key={i} cx={a * 1.6 + sw} cy={-132 - Math.abs(a) * 0.6} rx={22} ry={44} fill={i % 2 ? '#5e9a64' : '#4e8a58'} stroke={INK} strokeWidth={4} transform={`rotate(${a * 0.8 + sw} ${a * 1.6 + sw} ${-132 - Math.abs(a) * 0.6})`} />;})}
    <path d="M -56 0 L 56 0 L 44 90 L -44 90 Z" fill="#d8875a" stroke={INK} strokeWidth={5} /><rect x={-62} y={-8} width={124} height={18} rx={6} fill="#c4744a" stroke={INK} strokeWidth={4} />
  </g>);

const Shelf: React.FC<{x: number; y: number}> = ({x, y}) => {
  const cols = ['#c8464f', '#3e6aa8', '#e2b04a', '#5e9a64', '#8a5aa8', '#e8835a', '#4a8a9a'];
  return (<g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={210} height={620} rx={8} fill="#8a5e42" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((row) => <g key={row}><rect x={12} y={20 + row * 150} width={186} height={130} fill="#6e4834" />
      {row !== 2 ? Array.from({length: 7}).map((_, i) => {const hh = 80 + r(row * 9 + i) * 40; return <rect key={i} x={18 + i * 25} y={150 + row * 150 - hh} width={22} height={hh} rx={3} fill={cols[(row * 3 + i) % cols.length]} stroke={INK} strokeWidth={3} />;})
        : <g><path d="M 50 150 L 70 300 L 30 300 Z" transform="translate(0 0)" fill="none" /><ellipse cx={60} cy={430 - 140} rx={30} ry={40} fill="#e8d6b8" stroke={INK} strokeWidth={4} /><rect x={110} y={250} width={74} height={50} rx={6} fill="#f3e6cc" stroke={INK} strokeWidth={4} /><circle cx={147} cy={275} r={14} fill="#c8464f" /></g>}
      <rect x={6} y={148 + row * 150} width={198} height={12} fill="#a8764e" stroke={INK} strokeWidth={3} /></g>)}
  </g>);
};

const Sofa: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x} ${y})`}>
  <rect x={0} y={0} width={420} height={120} rx={36} fill="#5a7aa0" stroke={INK} strokeWidth={6} />
  <rect x={-24} y={60} width={70} height={130} rx={24} fill="#4e6c90" stroke={INK} strokeWidth={6} /><rect x={374} y={60} width={70} height={130} rx={24} fill="#4e6c90" stroke={INK} strokeWidth={6} />
  <rect x={30} y={96} width={360} height={80} rx={18} fill="#6888ae" stroke={INK} strokeWidth={6} />
  <rect x={60} y={30} width={90} height={70} rx={18} fill="#e2b04a" stroke={INK} strokeWidth={5} transform="rotate(-8 105 65)" /><rect x={270} y={30} width={90} height={70} rx={18} fill="#e8835a" stroke={INK} strokeWidth={5} transform="rotate(7 315 65)" />
</g>);

const Frame: React.FC<{x: number; y: number}> = ({x, y}) => (<g transform={`translate(${x} ${y})`}>
  <rect x={0} y={0} width={170} height={130} rx={6} fill="#f6efe2" stroke="#6a4632" strokeWidth={10} />
  {[[45, '#c8464f'], [85, '#3e6aa8'], [125, '#e2b04a']].map(([cx, c], i) => <g key={i}><circle cx={cx as number} cy={58} r={15} fill="#f2c9a8" stroke={INK} strokeWidth={3} /><path d={`M ${(cx as number) - 20} 116 Q ${cx} 70 ${(cx as number) + 20} 116 Z`} fill={c as string} stroke={INK} strokeWidth={3} /></g>)}
</g>);

const Lamp: React.FC<{t: number}> = ({t}) => {
  const a = Math.sin(t * 0.7) * 2.5, glow = 0.16 + Math.sin(t * 3.1) * 0.015;
  return (<g transform={`rotate(${a} 540 0)`}>
    <line x1={540} y1={0} x2={540} y2={170} stroke="#5a3a2c" strokeWidth={5} />
    <path d="M 440 240 L 640 240 L 800 640 L 280 640 Z" fill="#fff1c8" opacity={glow} />
    <path d="M 470 230 Q 540 150 610 230 Z" fill="#e2604a" stroke={INK} strokeWidth={5} /><ellipse cx={540} cy={234} rx={36} ry={10} fill="#ffe9a8" />
  </g>);
};

const Dust: React.FC<{t: number}> = ({t}) => (<g>{Array.from({length: 18}).map((_, i) => {
  const x = 330 + r(i + 70) * 420 + Math.sin(t * 0.5 + i) * 30, y = 260 + ((r(i + 90) * 380 + t * (6 + r(i) * 8)) % 380);
  return <circle key={i} cx={x} cy={y} r={2 + r(i + 5) * 2.5} fill="#fff6d8" opacity={0.25 + 0.35 * Math.abs(Math.sin(t + i))} />;})}</g>);

const Walls: React.FC<{c1: string; c2: string; wains?: string}> = ({c1, c2, wains = '#c98f6c'}) => (<g>
  <defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient>
    <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8644a" /><stop offset="1" stopColor="#6e3830" /></linearGradient></defs>
  <rect width={1080} height={1310} fill="url(#wl)" />
  {Array.from({length: 18}).map((_, i) => <rect key={i} x={i * 62 + 20} y={0} width={14} height={1000} fill="#ffffff" opacity={0.06} />)}
  <ellipse cx={540} cy={420} rx={520} ry={420} fill="#fde6cc" opacity={0.45} />
  <rect x={0} y={1000} width={1080} height={300} fill={wains} />{Array.from({length: 8}).map((_, i) => <rect key={i} x={20 + i * 135} y={1030} width={110} height={230} rx={6} fill="none" stroke="#a8704e" strokeWidth={4} />)}
  <rect x={0} y={992} width={1080} height={14} fill="#a8704e" />
  <rect x={0} y={1300} width={1080} height={620} fill="url(#fl)" />
  {Array.from({length: 9}).map((_, i) => <line key={i} x1={540} y1={1300} x2={-1200 + i * 435} y2={1920} stroke="#5e2c28" strokeWidth={3} opacity={0.5} />)}
  {[1330, 1380, 1450, 1540, 1660, 1820].map((y) => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#5e2c28" strokeWidth={3} opacity={0.5} />)}
  <rect x={0} y={1290} width={1080} height={14} fill="#5a3a2c" />
</g>);

const Kitchen: React.FC<{t: number}> = ({t}) => (<g>
  <rect x={60} y={720} width={960} height={40} fill="#f3ead8" stroke={INK} strokeWidth={5} />
  {Array.from({length: 4}).map((_, i) => <rect key={i} x={80 + i * 240} y={520} width={220} height={190} rx={8} fill="#e6d2b0" stroke={INK} strokeWidth={5} />)}
  {Array.from({length: 14}).map((_, i) => Array.from({length: 5}).map((__, j) => <rect key={`${i}-${j}`} x={60 + i * 69} y={770 + j * 46} width={66} height={43} fill={(i + j) % 2 ? '#f0f4f4' : '#dde8ea'} />))}
  <rect x={60} y={1000} width={960} height={40} fill="#c9b08a" stroke={INK} strokeWidth={5} />
  <rect x={640} y={940} width={150} height={60} rx={8} fill="#8a8a96" stroke={INK} strokeWidth={4} />
  <g transform="translate(700 930)"><ellipse cx={0} cy={0} rx={56} ry={16} fill="#c8464f" stroke={INK} strokeWidth={4} /><path d="M -56 0 L -50 -50 L 50 -50 L 56 0 Z" fill="#c8464f" stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((k) => {const p = ((t * 0.6 + k / 3) % 1); return <path key={k} d={`M ${-20 + k * 20} -60 q 14 -20 0 -40 q -14 -20 0 -40`} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.5 * (1 - p)} transform={`translate(0 ${-p * 50})`} />;})}</g>
  {[200, 280, 360].map((x, i) => <g key={i}><line x1={x} y1={790} x2={x} y2={830} stroke={INK} strokeWidth={3} /><ellipse cx={x} cy={860 + Math.sin(t * 1.5 + i) * 2} rx={20} ry={30} fill={['#8a8a96', '#c8464f', '#e2b04a'][i]} stroke={INK} strokeWidth={4} transform={`rotate(${Math.sin(t * 1.2 + i) * 4} ${x} 830)`} /></g>)}
</g>);

const Bedroom: React.FC<{t: number}> = ({t}) => (<g>
  <rect x={560} y={980} width={480} height={190} rx={20} fill="#f3ead8" stroke={INK} strokeWidth={6} />
  <rect x={560} y={900} width={150} height={110} rx={30} fill="#ffffff" stroke={INK} strokeWidth={5} />
  <path d="M 700 1000 L 1040 990 L 1040 1170 L 690 1170 Z" fill="#8a9ad0" stroke={INK} strokeWidth={6} />
  <rect x={520} y={760} width={40} height={420} rx={10} fill="#8a5e42" stroke={INK} strokeWidth={5} />
  <g transform="translate(140 1000)"><rect x={-60} y={0} width={120} height={170} rx={8} fill="#8a5e42" stroke={INK} strokeWidth={5} /><rect x={-6} y={-90} width={12} height={90} fill="#5a3a2c" />
    <path d="M -46 -90 L 46 -90 L 30 -150 L -30 -150 Z" fill="#f0d090" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={-60} rx={170} ry={130} fill="#ffe8a8" opacity={0.18 + Math.sin(t * 2.4) * 0.03} /></g>
</g>);

export const LivelyRoom: React.FC<{kind?: 'living' | 'kitchen' | 'bedroom'; dark?: number}> = ({kind = 'living', dark}) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{filter: dark ? `brightness(${dark})` : undefined}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {kind === 'kitchen' ? <Walls c1="#f3dcc0" c2="#eac7a2" wains="#d4a27c" /> : kind === 'bedroom' ? <Walls c1="#e6cfe0" c2="#cfb0c8" wains="#b8909f" /> : <Walls c1="#f6d2b4" c2="#ecb994" />}
        <Window t={t} x={110} y={300} w={240} h={290} />
        <Cat t={t} x={300} y={628} />
        {kind === 'living' && <><Clock t={t} x={890} y={240} /><Frame x={800} y={330} /><Shelf x={850} y={670} /><Sofa x={330} y={1080} /><Plant t={t} x={110} y={1150} s={1.1} /></>}
        {kind === 'kitchen' && <><Clock t={t} x={890} y={240} /><Kitchen t={t} /></>}
        {kind === 'bedroom' && <><Frame x={800} y={330} /><Bedroom t={t} /><Plant t={t} x={420} y={1180} s={0.8} /></>}
        <ellipse cx={540} cy={1500} rx={420} ry={90} fill="#c8646a" opacity={0.5} /><ellipse cx={540} cy={1500} rx={360} ry={70} fill="none" stroke="#e8a35a" strokeWidth={6} opacity={0.6} />
        <Lamp t={t} />
        <Dust t={t} />
        <rect width={1080} height={1920} fill="#2a1e3a" opacity={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
