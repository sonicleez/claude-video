/** "11 giờ đêm thu âm" – ITERA ad: a tired microphone keeps re-recording at night, then lets ITERA read instead.
 *  The middle section plays a real clip made in ITERA (user's screen recording). */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {BLUE, Burst, GREEN, Hand, INK, PAPER, PINK, Sfx, YEL, cl, ease, pop, sh, useT} from './LinkWorld';
import raw from './itera_night.data.json';

const D = raw as unknown as Data;
const {order, start: S, at, total} = timeline(D, 0.16, 1.5);
export const ITERANIGHT_DURATION = sec(total);
const RED = '#E5484D', NIGHT = '#1B1C46';
const B = {
  slip: at('a1', 'vấp'), bark: at('a1', 'chó'), redo: at('a1', 'lại thu'),
  on: S.a2, paste: at('a2', 'dán'), make: at('a2', 'tạo'),
  back: at('demo', 'lưng mình'), music: at('demo', 'lên nhạc'),
  tale: S.a4, sell: at('a4', 'bán hàng'), cast: at('a4', 'làm podcast'),
  dub: at('a5', 'lồng'), talk: at('a5', 'hội'), srt: at('a5', 'phụ đề'), clone: at('a5', 'nhân bản'), all: at('a5', 'có đủ'),
  bed: S.a6, go: at('a6', 'vào'), free: at('a6', 'bắt đầu'),
};
const during = (t: number, a: number, b: number) => t >= a && t < b;

// ---------- the microphone ----------
export type Mood = 'tired' | 'angry' | 'happy' | 'laugh' | 'hush' | 'cry' | 'sleep' | 'back' | 'groove';
export const Mic: React.FC<{x: number; y: number; k?: number; mood: Mood; rot?: number}> = ({x, y, k = 1, mood, rot = 0}) => {
  const t = useT(); const s = {stroke: INK, strokeWidth: 12, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const shake = mood === 'angry' ? Math.sin(t * 60) * 7 : mood === 'laugh' ? Math.sin(t * 38) * 6 : mood === 'cry' ? Math.sin(t * 44) * 3 : 0;
  const bob = mood === 'groove' ? -Math.abs(Math.sin(t * 9)) * 60 : mood === 'laugh' ? -Math.abs(Math.sin(t * 19)) * 26 : Math.sin(t * 2.6) * 6;
  const sway = mood === 'groove' ? Math.sin(t * 9) * 12 : mood === 'tired' ? 5 + Math.sin(t * 1.6) * 4 : 0;
  const blink = (t * 0.4) % 1 > 0.95 ? 0.1 : 1; const arm = Math.sin(t * 9) * 30;
  const head = mood === 'angry' ? '#FF8A7A' : mood === 'cry' ? '#9CC4FF' : '#D9DEF5';
  const closed = mood === 'laugh' || mood === 'groove'; const eyes = [-62, 62];
  return <svg width={10} height={10} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    <g transform={`scale(${k}) translate(${shake} ${bob}) rotate(${sway + rot})`}>
      <g {...s} fill="none" strokeWidth={16}>
        <path d="M-40 -10 v46 h-26 M40 -10 v46 h26" transform={`translate(0 ${-bob * 0.6})`} />
        {mood === 'hush' ? <path d="M-96 -150 q-60 10 -30 -100 M96 -150 q80 -30 0 -140" /> : mood === 'groove' || mood === 'happy' || mood === 'laugh'
          ? <><path d={`M-94 -150 q-80 -20 ${-92 - arm * 0.4} ${-110 + arm}`} /><path d={`M94 -150 q80 -20 ${92 - arm * 0.4} ${-110 - arm}`} /></> : <path d="M-94 -150 q-50 40 -40 100 M94 -150 q50 40 40 100" />}
      </g>
      <path d="M-104 -190 h208 l-34 176 q-4 20 -26 20 h-88 q-22 0 -26 -20 Z" fill={RED} {...s} />
      <rect x={-40} y={-120} width={80} height={52} rx={16} fill={mood === 'tired' || mood === 'angry' ? '#5B2230' : '#7CF5B4'} {...s} strokeWidth={9} />
      <path d="M-150 -330 a150 150 0 0 1 300 0 v60 a60 60 0 0 1 -60 60 h-180 a60 60 0 0 1 -60 -60 Z" fill={head} {...s} />
      <path d="M-112 -388 q24 -52 78 -62" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" />
      {[-90, -45, 0, 45, 90].map((v) => <path key={v} d={`M${v} -460 V-222`} stroke={INK} strokeWidth={4} opacity={0.13} />)}
      <rect x={-170} y={-232} width={340} height={44} rx={22} fill="#fff" {...s} />
      {mood === 'back' ? <g>{/* seen from behind, with a very handsome back */}
        <path d="M-70 -400 q70 34 140 0 M-84 -330 q84 40 168 0" fill="none" stroke={INK} strokeWidth={9} opacity={0.45} />
        {[[-120, -470, 0], [150, -420, 0.5], [120, -120, 0.9]].map(([sx, sy, o], i) => { const q = Math.abs(Math.sin(t * 5 + o * 4)); return <path key={i} transform={`translate(${sx} ${sy}) scale(${0.5 + q})`} d="M0 -44 L11 -11 L44 0 L11 11 L0 44 L-11 11 L-44 0 L-11 -11 Z" fill={YEL} {...s} strokeWidth={8} />; })}
      </g> : <g>
        {eyes.map((ex) => mood === 'sleep' ? <path key={ex} d={`M${ex - 30} -330 q30 26 60 0`} fill="none" {...s} /> : closed ? <path key={ex} d={`M${ex - 32} -318 q32 -48 64 0`} fill="none" {...s} strokeWidth={15} />
          : <g key={ex} transform={`translate(${ex} -330) scale(1 ${mood === 'angry' || mood === 'cry' ? 1 : blink})`}><ellipse rx={36} ry={40} fill="#fff" {...s} strokeWidth={10} /><circle cx={mood === 'hush' ? 14 : 0} cy={mood === 'cry' ? 8 : 4} r={17} fill={INK} /><circle cx={6} cy={-4} r={6} fill="#fff" />
            {mood === 'tired' && <><path d="M-38 -4 a38 40 0 0 1 76 0 Z" fill={head} {...s} strokeWidth={9} /><path d="M-26 54 q26 16 52 0" fill="none" stroke="#7C6BB0" strokeWidth={10} strokeLinecap="round" /></>}</g>)}
        {mood === 'angry' && <path d="M-104 -396 L-30 -368 M104 -396 L30 -368" {...s} strokeWidth={17} />}
        {mood === 'cry' && <path d="M-98 -374 L-36 -396 M98 -374 L36 -396" {...s} strokeWidth={13} />}
        {mood === 'happy' && <path d="M-34 -276 q34 46 68 0 Z" fill={PINK} {...s} strokeWidth={9} />}
        {closed && <path d="M-52 -286 h104 q-4 62 -52 62 q-48 0 -52 -62 Z" fill="#8E1F3C" {...s} strokeWidth={10} />}
        {(mood === 'tired' || mood === 'sleep') && <ellipse cx={0} cy={-258} rx={16} ry={mood === 'tired' ? 10 + 12 * Math.max(0, Math.sin(t * 3)) : 11} fill="#8E1F3C" {...s} strokeWidth={8} />}
        {mood === 'angry' && <path d="M-44 -252 l22 -18 l22 18 l22 -18 l22 18" fill="none" {...s} />}
        {mood === 'hush' && <><circle cx={0} cy={-262} r={12} fill="#8E1F3C" {...s} strokeWidth={8} /><rect x={-13} y={-288} width={26} height={86} rx={13} fill="#D9DEF5" {...s} strokeWidth={9} /></>}
        {mood === 'cry' && <><path d={`M-46 -246 q23 -34 46 -8 q23 -26 46 8`} fill="none" {...s} />
          {eyes.map((ex) => [0, 0.5].map((o) => { const u = (t * 1.5 + o + ex) % 1; const p = u < 0 ? u + 1 : u; return <path key={`${ex}${o}`} transform={`translate(${ex * 1.25 + Math.sign(ex) * p * 90} ${-290 + p * p * 260}) scale(${1.1 - p * 0.3})`} d="M0 -28 q24 32 0 46 q-24 -14 0 -46 Z" fill="#3E9BFF" {...s} strokeWidth={7} />; }))}</>}
      </g>}
    </g>
    {mood === 'sleep' && [0, 0.33, 0.66].map((o) => { const u = (t * 0.45 + o) % 1; return <text key={o} x={110 + u * 130} y={-330 * k - u * 220} fontSize={50 + u * 60} fontWeight={800} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>z</text>; })}
  </svg>;
};

// ---------- background ----------
export const Rays: React.FC<{c: string; o: number; spin?: number}> = ({c, o, spin = 8}) => { const t = useT();
  return <svg width={1080} height={1920} style={{position: 'absolute', opacity: o}}><g transform={`translate(540 860) rotate(${t * spin})`}>{Array.from({length: 14}, (_, i) => <path key={i} d="M0 0 L-150 -1700 L150 -1700 Z" fill={c} transform={`rotate(${(i * 360) / 14})`} />)}</g></svg>; };
const Room: React.FC<{lamp: number; lift?: number}> = ({lamp, lift = 0}) => { const t = useT();
  return <AbsoluteFill style={{background: NIGHT}}><svg width={1080} height={1920}>
    {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 124 - 10} y={0} width={62} height={1240} fill="#fff" opacity={0.035} />)}
    {/* window */}
    <g stroke={INK} strokeWidth={12}><rect x={72} y={520} width={320} height={360} rx={26} fill="#33408F" />
      <circle cx={300} cy={620} r={48} fill="#FFF0B3" /><circle cx={324} cy={604} r={42} fill="#33408F" stroke="none" />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={104 + (i * 83) % 270} cy={552 + (i * 61) % 280} r={4 + (i % 3)} fill="#fff" stroke="none" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />)}
      <path d="M232 520 V880 M72 700 H392" fill="none" /><rect x={52} y={868} width={360} height={36} rx={14} fill="#8C5A3C" /></g>
    <rect x={-20} y={1240} width={1120} height={700} fill="#4A2F5E" stroke={INK} strokeWidth={12} /><rect x={-20} y={1246} width={1120} height={36} fill="#fff" opacity={0.14} />
    {[1400, 1540, 1680, 1820].map((y) => <rect key={y} x={(y * 7) % 500} y={y} width={300} height={14} rx={7} fill="#fff" opacity={0.08} />)}
    {/* lamp */}
    <g transform={`translate(0 ${-lift * 460})`}><path d="M880 0 V300" stroke={INK} strokeWidth={12} /><path d="M790 390 a90 90 0 0 1 180 0 Z" fill={YEL} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <path d="M790 396 L560 1240 H1200 L970 396 Z" fill="#FFE9A3" opacity={0.2 * lamp} /><circle cx={880} cy={402} r={26} fill={lamp > 0.5 ? '#FFF6CF' : '#6B6480'} stroke={INK} strokeWidth={9} /></g>
  </svg></AbsoluteFill>; };

// ---------- small pieces ----------
const Head: React.FC<{text: string; from: number; c?: string; bg?: string; y?: number; size?: number}> = ({text, from, c = INK, bg = PAPER, y = 250, size = 88}) => {
  const t = useT(); const p = pop(t, from, 9); if (t < from) return null;
  return <div style={{position: 'absolute', left: 50, width: 980, top: y, display: 'flex', justifyContent: 'center'}}><div style={{background: bg, color: c, border: `11px solid ${INK}`, borderRadius: 34, boxShadow: sh(12), padding: '6px 38px 20px', fontSize: size, fontWeight: 800, letterSpacing: -3, lineHeight: 1.15, whiteSpace: 'nowrap', transform: `scale(${p}) rotate(-2deg)`}}>{text}</div></div>;
};
type Rect = [number, number, number, number]; // in 923x2000 screenshot space
export const Crop: React.FC<{img: string; r: Rect; w: number}> = ({img, r, w}) => { const k = w / r[2];
  return <div style={{width: w, height: r[3] * k, overflow: 'hidden', position: 'relative'}}><Img src={staticFile(`itera_night/${img}.jpg`)} style={{position: 'absolute', width: 923 * k, height: 2000 * k, left: -r[0] * k, top: -r[1] * k}} /></div>; };
export const Frame: React.FC<{children: React.ReactNode; x: number; y: number; from: number; tilt?: number; hit?: number; dir?: number}> = ({children, x, y, from, tilt = 0, hit = -9, dir = 1}) => {
  const t = useT(); if (t < from) return null; const p = pop(t, from, 12); const h = interpolate(t - hit, [0, 0.06, 0.24], [0, 1, 0], cl);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translateX(${(1 - p) * 1000 * dir}px) rotate(${tilt + (1 - p) * 16 * dir}deg) scale(${1 - h * 0.06})`}}><div style={{border: `10px solid ${INK}`, borderRadius: 40, overflow: 'hidden', boxShadow: sh(14), background: '#08080B'}}>{children}</div></div>; };

// ---------- scenes ----------
const Night = () => { const t = useT();
  const takes = 27 + (t >= B.slip + 0.35 ? 1 : 0) + (t >= B.redo ? 1 : 0); const last = t >= B.redo ? B.redo : t >= B.slip + 0.35 ? B.slip + 0.35 : 0;
  const mood: Mood = during(t, B.slip, B.bark) || t >= B.redo ? 'angry' : 'tired'; const dog = pop(t, B.bark - 0.12, 10); const flash = 1 - ease(t, B.slip, B.slip + 0.35);
  const bark = t > B.bark ? Math.abs(Math.sin((t - B.bark) * 11)) : 0; const jump = t >= B.bark ? -Math.abs(Math.sin(Math.min(1, (t - B.bark) / 0.35) * Math.PI)) * 90 : 0;
  return <AbsoluteFill><Room lamp={0.8 + 0.2 * (Math.sin(t * 23) > -0.8 ? 1 : 0)} />
    <Head text="Vẫn đang thu âm..." from={-1} size={86} />
    {/* clock */}
    <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform="translate(560 610)"><circle r={108} fill={PAPER} stroke={INK} strokeWidth={14} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -86 V-72" stroke={INK} strokeWidth={9} transform={`rotate(${i * 30})`} />)}
      <path d="M0 0 V-48" stroke={INK} strokeWidth={15} strokeLinecap="round" transform={`rotate(${330 + t * 2.2})`} /><path d="M0 0 V-70" stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 26})`} /><circle r={12} fill={INK} /></g>
      {/* dog in the window */}
      <g transform={`translate(232 ${905 + (1 - dog) * 380}) rotate(${-4 + bark * 8})`} opacity={dog > 0.01 ? 1 : 0} stroke={INK} strokeWidth={11} strokeLinejoin="round">
        <path d="M-100 -20 V-150 a100 90 0 0 1 200 0 V-20 Z" fill="#E9A45B" /><path d="M-96 -190 q-60 20 -44 110 q44 6 58 -60 Z M96 -190 q60 20 44 110 q-44 6 -58 -60 Z" fill="#9C5F2C" />
        <circle cx={-40} cy={-160} r={13} fill={INK} /><circle cx={40} cy={-160} r={13} fill={INK} /><ellipse cx={0} cy={-104} rx={56} ry={42} fill="#FBE3C2" /><ellipse cx={0} cy={-126} rx={20} ry={14} fill={INK} /><ellipse cx={0} cy={-84} rx={24} ry={5 + bark * 24} fill="#8E1F3C" strokeWidth={8} /></g>
    </svg>
    <Mic x={545} y={1225 + jump} k={0.92} mood={mood} />
    {/* take counter */}
    <div style={{position: 'absolute', left: 760, top: 700, width: 240, background: PAPER, border: `10px solid ${INK}`, borderRadius: 30, boxShadow: sh(10), textAlign: 'center', padding: '10px 0 16px', color: INK, fontWeight: 800, transform: `rotate(4deg) scale(${1 + 0.22 * (1 - ease(t, last, last + 0.3)) * (last ? 1 : 0)})`}}>
      <div style={{fontSize: 38, color: RED}}><span style={{opacity: (t * 1.6) % 1 > 0.5 ? 1 : 0.25}}>●</span> Lần thu</div><div style={{fontSize: 118, lineHeight: 1, letterSpacing: -5}}>{takes}</div></div>
    {t > B.slip && t < B.bark && <div style={{position: 'absolute', left: 690, top: 1050, fontSize: 92, fontWeight: 800, color: '#fff', WebkitTextStroke: `18px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${pop(t, B.slip, 8)}) rotate(-8deg)`}}>Vấp!</div>}
    {t > B.bark && <div style={{position: 'absolute', left: 90, top: 926, fontSize: 104, fontWeight: 800, color: YEL, WebkitTextStroke: `20px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${pop(t, B.bark, 7)}) rotate(-7deg)`}}>GÂU!</div>}
    {t > B.slip && <AbsoluteFill style={{background: RED, opacity: 0.4 * flash}} />}
  </AbsoluteFill>; };

const TEXT: Rect = [0, 262, 923, 316], MAKE: Rect = [270, 1662, 653, 136];
const Make = () => { const t = useT(); const wipe = ease(t, B.on - 0.05, B.on + 0.4, Easing.out(Easing.cubic)); const lines = ease(t, B.paste + 0.1, B.paste + 0.75, Easing.linear);
  return <AbsoluteFill style={{clipPath: `circle(${wipe * 2100}px at 880px 402px)`, background: '#FF6A5F'}}><Rays c="#fff" o={0.18} />
    <Head text="Để ITERA đọc cho!" from={B.on + 0.12} size={82} />
    {t < B.paste - 0.1 && <Mic x={540} y={1200} k={1.25} mood="happy" />}
    {t >= B.paste - 0.1 && <><Mic x={300} y={1262} k={0.42} mood="happy" /><Frame x={70} y={440} from={B.paste - 0.1} tilt={-2} dir={-1}><div style={{position: 'relative'}}><Crop img="editor" r={TEXT} w={920} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, top: `${lines * 100}%`, background: '#08080B'}} /></div></Frame>
      <Frame x={120} y={880} from={at('a2', 'rồi bấm') - 0.15} tilt={2} hit={B.make}><Crop img="editor" r={MAKE} w={800} /></Frame>
      <div style={{position: 'absolute', left: 0, top: 0}}><Hand x={560} y={985} at={B.make} /></div></>}
  </AbsoluteFill>; };

const Demo = () => { const t = useT(); const party = t >= B.music + 0.1; const n = Math.floor(t * 5);
  const mood: Mood = t < S.demo ? 'happy' : party ? 'groove' : t >= B.back - 0.15 ? 'back' : during(t, S.demo, at('demo', 'vậy')) ? 'tired' : during(t, at('demo', 'người ta'), at('demo', 'chứ')) ? 'hush' : 'happy';
  return <AbsoluteFill style={{background: party ? ['#6E3BFF', '#FF3D77', '#12B5A6', '#FFB020'][n % 4] : '#5B5BF0'}}><Rays c="#fff" o={party ? 0.35 : 0.13} spin={party ? 60 : 8} />
    <Head text={party ? 'Lên nhạc!' : 'Nghe thử nè'} from={party ? B.music + 0.1 : S.a3 - 0.05} size={104} bg={party ? YEL : PAPER} />
    <Frame x={90} y={430} from={S.a3} tilt={-1.5}><div style={{width: 880, height: 398}}><Sequence from={sec(S.demo)} layout="none"><OffthreadVideo muted src={staticFile('itera_night/player.mp4')} style={{width: 880, display: 'block'}} /></Sequence>{t < S.demo && <Img src={staticFile('itera_night/player0.jpg')} style={{width: 880, display: 'block'}} />}</div></Frame>
    <div style={{position: 'absolute', left: 110, top: 858, background: INK, color: '#fff', fontSize: 38, fontWeight: 700, borderRadius: 20, padding: '6px 24px 12px', transform: `scale(${pop(t, S.a3 + 0.25)}) rotate(-1.5deg)`}}>Giọng AI, tạo bằng ITERA</div>
    <Mic x={540} y={1262} k={0.66} mood={mood} />
    {party && <Burst x={540} y={900} at={B.music + 0.1} n={40} />}
  </AbsoluteFill>; };

const FEEL: {from: number; mood: Mood; text: string; bg: string; tag: string}[] = [
  {from: B.tale, mood: 'hush', text: 'Kể chuyện', bg: '#3A2F7D', tag: 'đêm khuya'}, {from: B.sell - 0.05, mood: 'laugh', text: 'Bán hàng', bg: '#FFC52E', tag: 'chốt đơn!'}, {from: B.cast - 0.05, mood: 'groove', text: 'Podcast', bg: '#12B5A6', tag: 'tập mới lên sóng'}];
const Feel = () => { const t = useT(); const f = [...FEEL].reverse().find((v) => t >= v.from) ?? FEEL[0]; const p = pop(t, f.from, 9); const hush = f.mood === 'hush';
  return <AbsoluteFill style={{background: f.bg}}><Rays c="#fff" o={hush ? 0.05 : 0.2} />
    {f.mood === 'laugh' && Array.from({length: 7}, (_, i) => { const u = ((t - f.from) * 0.9 + i / 7) % 1; return <div key={i} style={{position: 'absolute', left: 60 + ((i * 337) % 700), top: 1150 - u * 700, fontSize: 64, fontWeight: 800, color: '#fff', WebkitTextStroke: `16px ${INK}`, paintOrder: 'stroke fill', opacity: Math.sin(u * Math.PI), transform: `rotate(${(i % 2 ? 1 : -1) * 14}deg)`}}>Chốt!</div>; })}
    <div style={{position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center', fontSize: 180, fontWeight: 800, letterSpacing: -9, lineHeight: 1.15, color: '#fff', WebkitTextStroke: `26px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${p}) rotate(-4deg)`}}>{f.text}</div>
    <Mic x={540} y={1240} k={(hush ? 1.0 : 1.22) * (0.8 + 0.2 * p)} mood={f.mood} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center'}}><div style={{background: INK, color: YEL, fontWeight: 700, fontSize: 46, padding: '8px 28px 12px', borderRadius: 20, transform: `scale(${pop(t, f.from + 0.15)})`}}>{f.tag}</div></div>
    {hush && <AbsoluteFill style={{background: 'radial-gradient(circle at 540px 900px, transparent 420px, rgba(10,6,40,.75) 900px)'}} />}
  </AbsoluteFill>; };

const TOOLS: {y: number; at: number; c: string}[] = [{y: 755, at: B.talk, c: YEL}, {y: 841, at: B.srt, c: PINK}, {y: 1013, at: B.dub, c: GREEN}, {y: 1099, at: B.clone, c: BLUE}];
const Tools = () => { const t = useT();
  return <AbsoluteFill style={{background: '#17B8A6'}}><Rays c="#fff" o={0.18} /><Head text="Một chỗ, đủ đồ nghề" from={S.a5} size={82} />
    {TOOLS.map((v, i) => <React.Fragment key={v.y}><Frame x={i % 2 ? 190 : 80} y={440 + i * 190} from={v.at - 0.08} tilt={i % 2 ? 2 : -2} dir={i % 2 ? 1 : -1} hit={B.all + i * 0.06}><div style={{display: 'flex'}}><div style={{width: 34, background: v.c}} /><Crop img="menu" r={[34, v.y - 42, 400, 84]} w={720} /></div></Frame></React.Fragment>)}
    <Burst x={540} y={820} at={B.all} n={34} />
  </AbsoluteFill>; };

const Bed = () => { const t = useT(); const off = ease(t, B.bed + 0.75, B.bed + 0.85); const cta = pop(t, B.go, 9); const btn = pop(t, B.free - 0.35, 9); const h = interpolate(t - B.free, [0, 0.06, 0.24], [0, 1, 0], cl);
  return <AbsoluteFill><Room lamp={1 - off} lift={ease(t, B.go - 0.35, B.go + 0.1)} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}><g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={90} y={1130} width={900} height={120} rx={26} fill="#8C5A3C" /><rect x={130} y={1010} width={300} height={130} rx={60} fill="#fff" /></g></svg>
    <Mic x={620} y={1080} k={0.66} mood="sleep" rot={-78} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}><path d={`M430 1200 V${1010 + Math.sin(t * 2.4) * 8} q0 -60 60 -60 q230 ${-40 + Math.sin(t * 2.4) * 14} 420 0 q70 10 70 70 V1200 Z`} fill={RED} stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d="M440 1040 q260 -40 530 10" stroke="#fff" strokeWidth={22} fill="none" opacity={0.6} /></svg>
    <AbsoluteFill style={{background: '#0A0A2A', opacity: 0.45 * off}} />
    {t >= B.go && <div style={{position: 'absolute', left: 0, right: 0, top: 236, textAlign: 'center', transform: `scale(${cta}) rotate(-2deg)`, color: '#fff'}}><div style={{fontSize: 230, fontWeight: 800, letterSpacing: -8, lineHeight: 1.05, WebkitTextStroke: `26px ${INK}`, paintOrder: 'stroke fill'}}>ITERA</div><div style={{display: 'inline-block', background: YEL, color: INK, border: `10px solid ${INK}`, borderRadius: 26, fontSize: 58, fontWeight: 800, padding: '2px 34px 12px', letterSpacing: -1}}>itera102.space</div></div>}
    {t >= B.free - 0.35 && <div style={{position: 'absolute', left: 220, top: 660, width: 640, transform: `scale(${btn * (1 - h * 0.07)})`}}><div style={{border: `11px solid ${INK}`, borderRadius: 90, overflow: 'hidden', boxShadow: sh(12)}}><Crop img="home" r={[50, 1041, 436, 85]} w={618} /></div></div>}
    <Hand x={600} y={735} at={B.free + 0.1} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1530, textAlign: 'center', color: '#fff', fontSize: 36, fontWeight: 600, opacity: Math.min(1, cta)}}>Giọng này làm bằng ITERA (giọng AI)</div>
  </AbsoluteFill>; };

const Captions = () => { const t = useT();
  for (const k of order) for (const c of D[k].cues) { const s = S[k] + c.s; if (t < s || t >= S[k] + c.e + 0.05) continue;
    const words = D[k].words.filter((w) => w.s >= c.s - 0.002 && w.s < c.e - 0.002), demo = k === 'demo';
    return <div style={{position: 'absolute', left: 40, width: 940, top: 1342, display: 'flex', justifyContent: 'center'}}><div style={{background: demo ? INK : PAPER, border: `9px solid ${INK}`, borderRadius: 32, boxShadow: demo ? `9px 9px 0 ${RED}` : sh(9), padding: '10px 32px 18px', fontSize: 60, fontWeight: 800, lineHeight: 1.2, letterSpacing: -1, textAlign: 'center', textWrap: 'balance', transform: `scale(${interpolate(t, [s, s + 0.12], [0.88, 1], cl)})`}}>
      {words.map((w, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + w.s ? (demo ? YEL : '#E0263F') : demo ? '#fff' : INK}}>{w.t}</span>{' '}</React.Fragment>)}</div></div>; }
  return null; };

// ---------- funny mood tags, one per caption (null keeps the previous one) ----------
type Tag = [emoji: string, text: string, bg: string] | null;
const TAGS: Record<string, Tag[]> = {
  a0: [['😪', 'Buồn ngủ cấp 10', '#B9A4FF'], ['🔋', 'Còn 1% pin', '#B9A4FF']],
  a1: [['👅', 'Lưỡi đình công', '#FF8A7A'], ['🐶', 'Hàng xóm góp giọng', '#FFB35C']],
  a2: [['💡', 'Giác ngộ rồi', YEL], ['⚡', 'Tay nhanh hơn não', YEL], ['👆', 'Bấm cái rụp', '#7CF5B4']],
  a3: [['👂', 'Vểnh tai lên', '#7CF5B4']],
  demo: [['😮‍💨', 'Mệt mà vẫn ngầu', '#B9A4FF'], ['🤨', 'Hỏi khó ghê', '#FFB35C'], ['🧘', 'Triết lý nửa đêm', '#7CF5B4'], ['🤫', 'Hóng chuyện', '#FFB3C8'], ['💅', 'Lưng đẹp có quyền', YEL], ['🕺', 'Quẩy quên mệt', '#7CF5B4']],
  a4: [['👻', 'Nổi da gà nhẹ', '#B9A4FF'], ['🍬', 'Dẻo miệng như kẹo', '#FFB3C8'], ['🎧', 'Nói hoài không khát', YEL]],
  a5: [['🗣️', 'Tám một mình', '#FFB3C8'], ['🤯', 'Ủa, chữ biết nói', YEL], null, ['👯', 'Phân thân chi thuật', '#B9A4FF'], ['😎', 'Đủ đồ, hơi chảnh', '#FFB35C']],
  a6: [['😴', 'Ngủ là chân ái', '#B9A4FF'], ['🌙', 'Mơ thấy file xong', '#7CF5B4'], ['👉', 'Ngứa tay chưa?', YEL]],
};
const TAGLIST = order.flatMap((k) => D[k].cues.map((c, i) => ({s: S[k] + c.s, tag: TAGS[k][i]}))).filter((v) => v.tag) as {s: number; tag: NonNullable<Tag>}[];
const MoodTag = () => { const t = useT(); const i = TAGLIST.filter((v) => t >= v.s).length - 1; if (i < 0 || t > total - 1.6) return null;
  const {s, tag: [emoji, text, bg]} = TAGLIST[i]; const u = t - s, p = pop(t, s, 7), side = i % 2 ? 1 : -1;
  return <div style={{position: 'absolute', left: 40, width: 940, top: 1238, display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, background: bg, border: `8px solid ${INK}`, borderRadius: 50, padding: '2px 32px 8px 104px', position: 'relative', transform: `rotate(${side * 3 + side * Math.sin(u * 16) * 5 * Math.exp(-u * 3)}deg) scale(${p})`, boxShadow: sh(7)}}>
      <span style={{position: 'absolute', left: -26, top: -26, width: 112, height: 112, boxSizing: 'border-box', borderRadius: 56, background: '#fff', border: `8px solid ${INK}`, display: 'grid', placeItems: 'center', fontSize: 64, lineHeight: 1, transform: `scale(${1 + 0.16 * Math.abs(Math.sin(u * 7))}) rotate(${Math.sin(u * 9) * 12}deg)`}}>{emoji}</span>
      <span style={{fontSize: 52, fontWeight: 800, letterSpacing: -1.5, color: INK, whiteSpace: 'nowrap'}}>{text}</span></div></div>; };

const CUTS = [S.a3 - 0.08, S.a4 - 0.08, S.a5 - 0.08, S.a6 - 0.08];
export const IteraNight = () => { const f = useCurrentFrame(), t = f / FPS;
  return <AbsoluteFill style={{fontFamily: T.sans, background: NIGHT}}>
    {t < S.a2 + 0.45 && <Night />}{during(t, S.a2 - 0.05, CUTS[0]) && <Make />}{during(t, CUTS[0], CUTS[1]) && <Demo />}{during(t, CUTS[1], CUTS[2]) && <Feel />}{during(t, CUTS[2], CUTS[3]) && <Tools />}{t >= CUTS[3] && <Bed />}
    <Captions /><MoodTag />
    <Audio src={staticFile('getit_fb/music.wav')} volume={(n) => { const s = n / FPS; const bed = interpolate(s, [S.a2 - 0.1, S.a2 + 0.2, S.demo - 0.2, S.demo, B.music + 0.5, B.music + 0.8, S.a4 - 0.35, S.a4, S.a6, S.a6 + 1, total - 0.9, total], [0, 0.1, 0.1, 0.03, 0.03, 0.4, 0.4, 0.1, 0.1, 0.07, 0.07, 0], cl); return bed; }} />
    {order.map((k) => <Sfx key={k} src={`itera_night/${k}.wav`} t={S[k]} v={1} />)}
    <Sfx src="fx/glitch.wav" t={B.slip + 0.05} v={0.25} /><Sfx src="fx/bark.wav" t={B.bark - 0.38} v={0.4} /><Sfx src="fx/impact.wav" t={B.on} v={0.35} />
    {[B.make, B.free + 0.1, B.tale, B.sell, B.cast, ...TOOLS.map((v) => v.at)].map((s) => <Sfx key={s} src="fx/pop.wav" t={s} v={0.35} />)}
    {TAGLIST.map((v) => <Sfx key={v.s} src="fx/pop.wav" t={v.s} v={0.16} />)}
    {CUTS.map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.1} v={0.25} />)}<Sfx src="fx/impact.wav" t={B.go} v={0.28} />
  </AbsoluteFill>; };
