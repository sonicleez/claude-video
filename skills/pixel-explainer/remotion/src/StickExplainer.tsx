/**
 * StickExplainer — stick-figure money explainer (9:16), night-city palette.
 * Figures follow the Lemo-Opuscar "stick-explainer" grammar (one stroke weight, continuous curved limbs,
 * round heads, one accent per idea). Coin/confetti sprites are pixelfx sheets (MIT) in public/fx/pixel.
 * Timing comes from props (scene cuts snapped to music beats with librosa); audio is muxed afterwards.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import {FPS, W, H, T} from './brand';

export type ExScene = {start: number; voiceStart: number; voiceDur: number};
export type ExProps = {scenes: ExScene[]; endStart: number; total: number};
export const exDuration = (p: ExProps) => Math.ceil(p.total * FPS);

export const C = {
  bg0: '#08112b', bg1: '#132253', city: '#0b1736', win: '#ffd76a', ink: '#e8eeff', dim: '#7d8bb8',
  lan: '#3fe08f', hung: '#4aa9ff', gold: '#ffd34d', red: '#ff5d6c', ground: '#2b3c78',
};
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const GROUND = 1600;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const prog = (t: number, a: number, d: number) => interpolate(t, [a, a + d], [0, 1], {...clamp, easing: ease});
export const pop = (t: number, a: number) => (t < a ? 0 : spring({frame: (t - a) * FPS, fps: FPS, config: {damping: 11, stiffness: 160}}));

// ---------- money model (6%/yr, monthly compounding) ----------
const r = 0.06 / 12;
const fv = (p: number, n: number) => (n <= 0 ? 0 : (p * ((1 + r) ** n - 1)) / r);
export const lanAt = (age: number) => fv(3e6, (age - 25) * 12);
export const hungAt = (age: number) => fv(6e6, (age - 35) * 12);
export const money = (v: number) => (v >= 1e9 ? `${(v / 1e9).toFixed(2).replace('.', ',')} tỷ` : `${Math.round(v / 1e6)} triệu`);

// ---------- background ----------
const rand = (i: number) => {const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x);};
const NightCity: React.FC<{t: number}> = ({t}) => {
  const stars = Array.from({length: 70}, (_, i) => ({x: rand(i) * W, y: rand(i + 99) * 1100, s: 1 + rand(i + 7) * 2.5, p: rand(i + 3) * 6}));
  const blds = Array.from({length: 14}, (_, i) => ({x: i * 82 - 20 + rand(i + 50) * 20, w: 70 + rand(i + 5) * 40, h: 160 + rand(i + 11) * 300}));
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg0} 0%, ${C.bg1} 78%)`}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#cfe0ff" opacity={0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.3 + s.p))} />)}
        {blds.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={GROUND - b.h} width={b.w} height={b.h + 600} fill={C.city} />
            {Array.from({length: Math.floor(b.h / 46)}, (_, j) => Array.from({length: 3}, (_, k) => (
              <rect key={`${j}-${k}`} x={b.x + 12 + k * (b.w - 24) / 3} y={GROUND - b.h + 18 + j * 46} width={12} height={18} rx={2}
                fill={C.win} opacity={rand(i * 31 + j * 7 + k) > 0.62 ? 0.55 : 0.07} />
            )))}
          </g>
        ))}
        <rect x={0} y={GROUND} width={W} height={H - GROUND} fill="#0a1430" />
        <line x1={0} x2={W} y1={GROUND} y2={GROUND} stroke={C.ground} strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- pixel characters (grammar of the pixelfx stock HERO: 1px dark outline, flat colours) ----------
type Pose = {armL?: number; armR?: number; walk?: number; lean?: number};
const HUNG_ROWS = [
  "......kkkkk.....",
  "....kkhhhhhk....",
  "...khhhhhhhhk...",
  "...khhhhhhhhhk..",
  "...khhssssshhk..",
  "...khsessesshk..",
  "...khsessesshk..",
  "....ksssmsssk...",
  ".....kkSSSkk....",
  "....kttttttk....",
  "...kttTttTttk...",
  "...ksttTTttsk...",
  "...kstttttttk...",
  "....kbbbbbbk....",
  "....kppkkppk....",
  "....kppk.kppk...",
  "....kppk.kppk...",
  "....koook.kook..",
  "....kkkkk.kkkk..",
];
const LAN_ROWS = [
  ".....kkkkkk.....",
  "....khhhhhhk....",
  "...khhhhhhhhk...",
  "...khhhhhhhhhk..",
  "...khhssssshhk..",
  "...khsessesshk..",
  "...khsessesshk..",
  "...khhsssmsshhk.",
  "...khhkSSSkhhk..",
  "...kkttttttkk...",
  "...kttTttTttk...",
  "...ksttTTttsk...",
  "...kstttttttk...",
  "...kttttttttk...",
  "....kssk.kssk...",
  "....kssk.kssk...",
  "....kssk.kssk...",
  "....koook.kook..",
  "....kkkkk.kkkk..",
];
const WALK_LEGS = (skin: boolean) => {const c = skin ? 's' : 'p'; return [
  `....k${c}${c}kk${c}${c}k....`, `...k${c}${c}k..k${c}${c}k...`, `..k${c}${c}k....k${c}${c}k..`, "..kook....kook..", "..kkkk....kkkk..",
];};
const PAL: Record<string, Record<string, string>> = {
  lan: {k: '#17121f', h: '#3a2418', s: '#f3c49d', S: '#c98b6c', e: '#17121f', m: '#c25a5a', t: '#3fe08f', T: '#23a866', b: '#8a5a32', p: '#38334a', o: '#d24f6b'},
  hung: {k: '#17121f', h: '#1d1a26', s: '#eab58d', S: '#bf8466', e: '#17121f', m: '#a3564a', t: '#4aa9ff', T: '#2f74c6', b: '#5b3b22', p: '#38334a', o: '#6a4030'},
};
const variant = (who: 'lan' | 'hung', frame: number, arms: 'down' | 'up' | 'point') => {
  let rows = (who === 'lan' ? LAN_ROWS : HUNG_ROWS).map((r) => r.split(''));
  if (frame % 2 === 1) {const w = WALK_LEGS(who === 'lan'); for (let i = 0; i < 5; i++) rows[14 + i] = w[i].split('');}
  const set = (y: number, x: number, c: string) => {if (rows[y] && x >= 0 && x < 16) rows[y][x] = c;};
  if (arms !== 'down') {
    for (const y of [11, 12]) {set(y, 4, 't'); set(y, 11, 't');}
    if (arms === 'up') {
      for (const [x, d] of [[2, -1], [13, 1]] as const) {
        for (let y = 4; y <= 10; y++) {set(y, x, 't'); set(y, x + d, 'k'); set(y, x - d, 'k');}
        set(2, x, 'k'); set(3, x, 's'); set(3, x + d, 'k'); set(3, x - d, 'k');
      }
    } else {
      for (let x = 12; x <= 15; x++) {set(9, x, 'k'); set(10, x, x === 15 ? 's' : 't'); set(11, x, 'k');}
    }
  }
  return rows;
};
const Stick: React.FC<{x: number; y?: number; h?: number; color: string; pose?: Pose; t: number; opacity?: number}> = ({x, y = GROUND, h = 380, color, pose = {} as Pose, t, opacity = 1}) => {
  const who = color === C.lan ? 'lan' : 'hung';
  const px = Math.max(6, Math.round(h / 22));
  const walking = (pose.walk ?? 0) !== 0;
  const frame = walking ? Math.floor(t * 8) : 0;
  const up = (pose.armL ?? 0) > 1.5 || (pose.armR ?? 0) < -2;
  const point = !up && (pose.armR ?? 0) < -1;
  const rows = variant(who, frame, up ? 'up' : point ? 'point' : 'down');
  const bob = walking ? (frame % 2) * px : (Math.floor(t * 2 + x) % 2) * Math.round(px / 2);
  const left = Math.round(x - 8 * px), top = Math.round(y - 19 * px - bob);
  const pal = PAL[who];
  return (
    <svg width={16 * px} height={19 * px} style={{position: 'absolute', left, top, opacity, shapeRendering: 'crispEdges', filter: 'drop-shadow(0 8px 0 rgba(0,0,0,.25))'}}>
      {rows.flatMap((r, j) => r.map((c, i) => (c === '.' ? null : <rect key={`${i}-${j}`} x={i * px} y={j * px} width={px} height={px} fill={pal[c]} />)))}
    </svg>
  );
};

// ---------- pixelfx sprite ----------
const SHEETS: Record<string, {w: number; h: number; cols: number; n: number}> = {
  'coin-drop': {w: 160, h: 88, cols: 8, n: 91}, confetti: {w: 200, h: 140, cols: 9, n: 103},
  'coin-collect': {w: 176, h: 116, cols: 8, n: 75}, 'coin-spin': {w: 56, h: 56, cols: 7, n: 48},
  poof: {w: 112, h: 92, cols: 7, n: 49}, 'cartoon-pow': {w: 184, h: 144, cols: 6, n: 33},
};
export const Sprite: React.FC<{name: string; t: number; at: number; x: number; y: number; scale?: number; loop?: boolean}> = ({name, t, at, x, y, scale = 4, loop}) => {
  const s = SHEETS[name]; if (t < at) return null;
  let fr = Math.floor((t - at) * 30); if (loop) fr %= s.n; if (fr >= s.n) return null;
  const cx = (fr % s.cols) * s.w, cy = Math.floor(fr / s.cols) * s.h;
  return (
    <div style={{position: 'absolute', left: x - (s.w * scale) / 2, top: y - s.h * scale, width: s.w * scale, height: s.h * scale, overflow: 'hidden'}}>
      <Img src={staticFile(`fx/pixel/${name}.png`)} style={{position: 'absolute', left: -cx * scale, top: -cy * scale, width: (s.cols * s.w) * scale, imageRendering: 'pixelated'}} />
    </div>
  );
};

// ---------- text pieces ----------
export const Txt: React.FC<{t: number; at: number; x?: number; y: number; size: number; color?: string; children: React.ReactNode; weight?: number; mono?: boolean}> = ({t, at, x = W / 2, y, size, color = C.ink, children, weight = 800, mono}) => {
  const p = pop(t, at); if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 1.6),
      fontFamily: mono ? T.mono : T.sans, fontWeight: weight, fontSize: size, color, whiteSpace: 'nowrap', textAlign: 'center', letterSpacing: -0.5,
      textShadow: '0 6px 24px rgba(0,0,0,.45)'}}>{children}</div>
  );
};
export const Pill: React.FC<{t: number; at: number; x: number; y: number; color: string; text: string; size?: number; dark?: boolean}> = ({t, at, x, y, color, text, size = 46, dark}) => {
  const p = pop(t, at); if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p})`, background: color, color: dark ? '#071027' : '#fff',
      fontFamily: T.sans, fontWeight: 800, fontSize: size, padding: `${size * 0.28}px ${size * 0.6}px`, borderRadius: size, whiteSpace: 'nowrap',
      boxShadow: `0 0 40px ${color}66`}}>{text}</div>
  );
};
export const Counter: React.FC<{t: number; at: number; dur?: number; to: number; x: number; y: number; color: string; size: number}> = ({t, at, dur = 1.4, to, x, y, color, size}) => {
  if (t < at) return null;
  const v = to * prog(t, at, dur);
  return <Txt t={t} at={at} x={x} y={y} size={size} color={color}>{money(v)}</Txt>;
};

// ---------- props ----------
const PIG = [
  "....kkkkkkkk....",
  "...kPPPkkPPPk.kk",
  "..kPPPPPPPPPPkPk",
  ".kPPPPPPPPPPPPPk",
  "kPPPPPPPPPPPeRPk",
  "kPPPPPPPPPPPPRRk",
  "kPPPPPPPPPPPPPkk",
  ".kPPPPPPPPPPPPk.",
  "..kPPkkkkkkPPk..",
  "..kPPk....kPPk..",
  "..kkkk....kkkk..",
];
const Piggy: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const px = Math.round(14 * s), pal: Record<string, string> = {k: '#17121f', P: '#ff8fb3', e: '#17121f', R: '#e0567f'};
  return (
    <svg width={16 * px} height={11 * px} style={{position: 'absolute', left: x - 8 * px, top: y - 11 * px, shapeRendering: 'crispEdges'}}>
      {PIG.flatMap((r, j) => [...r].map((c, i) => (c === '.' ? null : <rect key={`${i}-${j}`} x={i * px} y={j * px} width={px} height={px} fill={pal[c]} />)))}
    </svg>
  );
};

export const Timeline: React.FC<{t: number; at: number; y: number; showHung: boolean; hungAt: number}> = ({t, at, y, showHung, hungAt}) => {
  if (t < at) return null;
  const x0 = 140, x1 = 940, ax = (a: number) => x0 + ((a - 25) / 30) * (x1 - x0);
  const pl = prog(t, at, 2.2), ph = prog(t, hungAt, 1.8);
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={x0} x2={x1} y1={y} y2={y} stroke={C.dim} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      {[25, 35, 45, 55].map((a) => (
        <g key={a}><line x1={ax(a)} x2={ax(a)} y1={y - 14} y2={y + 14} stroke={C.dim} strokeWidth={4} />
          <text x={ax(a)} y={y + 64} fill={C.dim} fontSize={36} fontFamily={T.sans} fontWeight={700} textAnchor="middle">{a}</text></g>
      ))}
      <line x1={ax(25)} x2={ax(25 + 30 * pl)} y1={y - 34} y2={y - 34} stroke={C.lan} strokeWidth={18} strokeLinecap="round" />
      {showHung && t >= hungAt && <line x1={ax(35)} x2={ax(35 + 20 * ph)} y1={y - 70} y2={y - 70} stroke={C.hung} strokeWidth={18} strokeLinecap="round" />}
    </svg>
  );
};

export const Chart: React.FC<{t: number; from: number; to: number; at: number; dur: number}> = ({t, from, to, at, dur}) => {
  const x0 = 150, x1 = 950, y0 = 1250, y1 = 560, vmax = 3.2e9;
  const ax = (a: number) => x0 + ((a - 25) / 30) * (x1 - x0), ay = (v: number) => y0 - (v / vmax) * (y0 - y1);
  const upto = from + (to - from) * prog(t, at, dur);
  const path = (f: (a: number) => number, a0: number) => {
    let d = ''; for (let a = a0; a <= upto + 1e-6; a += 0.25) d += `${d ? 'L' : 'M'}${ax(a)},${ay(f(a))} `; return d;
  };
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={C.dim} strokeWidth={4} />
      {[1e9, 2e9, 3e9].map((v) => <g key={v}><line x1={x0} x2={x1} y1={ay(v)} y2={ay(v)} stroke={C.dim} strokeWidth={2} strokeDasharray="8 12" opacity={0.35} />
        <text x={x0 - 14} y={ay(v) + 12} fill={C.dim} fontSize={30} fontFamily={T.sans} fontWeight={700} textAnchor="end">{v / 1e9} tỷ</text></g>)}
      {[25, 35, 45, 55].map((a) => <text key={a} x={ax(a)} y={y0 + 56} fill={C.dim} fontSize={34} fontFamily={T.sans} fontWeight={700} textAnchor="middle">{a}</text>)}
      <path d={path(lanAt, 25)} fill="none" stroke={C.lan} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      {upto > 35 ? <path d={path(hungAt, 35)} fill="none" stroke={C.hung} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        : <line x1={ax(35)} x2={ax(Math.max(35, upto))} y1={y0} y2={y0} stroke={C.hung} strokeWidth={12} />}
      <circle cx={ax(upto)} cy={ay(lanAt(upto))} r={16} fill={C.lan} />
      {upto >= 35 && <circle cx={ax(upto)} cy={ay(hungAt(upto))} r={16} fill={C.hung} />}
    </svg>
  );
};

export const Footer: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', fontFamily: T.sans, fontWeight: 600, fontSize: 28, color: C.dim, opacity: 0.85}}>
    Số liệu minh hoạ · lãi giả định 6%/năm · chưa tính lạm phát<br />Giọng kể AI · ITERA
  </div>
);

// ---------- scenes ----------
const Scene: React.FC<{k: number; t: number}> = ({k, t}) => {
  switch (k) {
    case 0: return (<>
      <Txt t={t} at={0.3} y={330} size={96} color={C.lan}>TIẾT KIỆM SỚM</Txt>
      <Txt t={t} at={0.9} y={450} size={64} color={C.ink}>vs</Txt>
      <Txt t={t} at={1.4} y={570} size={96} color={C.hung}>TIẾT KIỆM MUỘN</Txt>
      <Stick x={380} color={C.lan} t={t} /><Stick x={700} color={C.hung} t={t} />
      <Txt t={t} at={3.0} x={380 + Math.sin(t * 4) * 6} y={1100} size={110} color={C.gold}>?</Txt>
      <Txt t={t} at={3.3} x={700 + Math.cos(t * 4) * 6} y={1100} size={110} color={C.gold}>?</Txt>
      <Pill t={t} at={4.6} x={W / 2} y={720} color={C.gold} dark text="Ai giàu hơn ở tuổi 55?" />
    </>);
    case 1: {
      const wx = interpolate(t, [0, 1.4], [-200, 330], {...clamp, easing: ease});
      return (<>
        <Pill t={t} at={0.5} x={W / 2} y={300} color={C.lan} dark text="LAN · 25 TUỔI" size={58} />
        <Timeline t={t} at={3.2} y={520} showHung={false} hungAt={99} />
        <Stick x={wx} color={C.lan} t={t} pose={{walk: t < 1.4 ? t * 9 : 0, armR: t > 2 ? -2.2 : undefined}} />
        <Piggy x={720} y={GROUND} />
        <Sprite name="coin-drop" t={t} at={2.2} x={720} y={GROUND - 150} scale={3} loop />
        <Pill t={t} at={2.4} x={720} y={1230} color={C.gold} dark text="3 TRIỆU / THÁNG" />
      </>);
    }
    case 2: {
      const wx = interpolate(t, [0, 1.4], [W + 200, 720], {...clamp, easing: ease});
      const shrug = t > 2.6 && t < 5.4;
      return (<>
        <Pill t={t} at={0.5} x={W / 2} y={300} color={C.hung} text="HÙNG · 35 TUỔI" size={58} />
        <Timeline t={t} at={0} y={520} showHung hungAt={5.6} />
        <Stick x={300} h={300} color={C.lan} t={t} opacity={0.45} />
        <Stick x={wx} color={C.hung} t={t} pose={{walk: t < 1.4 ? t * 9 : 0, armL: shrug ? 2.4 : undefined, armR: shrug ? -2.4 : undefined}} />
        {shrug && <Pill t={t} at={2.6} x={720} y={1070} color="#ffffff" dark text="Xài trước đã! 😎" size={44} />}
        <Pill t={t} at={5.6} x={720} y={1230} color={C.gold} dark text="6 TRIỆU / THÁNG" />
        <Txt t={t} at={6.2} x={930} y={1150} size={80} color={C.red}>×2</Txt>
      </>);
    }
    case 3: return (<>
      <Txt t={t} at={0.2} y={520} size={60} color={C.dim}>GIẢ SỬ CẢ HAI ĐỀU GỬI</Txt>
      <Txt t={t} at={0.8} y={720} size={190} color={C.gold}>6%</Txt>
      <Txt t={t} at={1.2} y={870} size={70}>MỖI NĂM</Txt>
      <Pill t={t} at={2.6} x={W / 2} y={1010} color="#24366e" text="Lãi nhập gốc hằng tháng" size={44} />
      {[0, 1, 2, 3, 4].map((i) => <Sprite key={i} name="coin-spin" t={t} at={1.6 + i * 0.15} x={260 + i * 140} y={1250} scale={3} loop />)}
    </>);
    case 4: {
      const bh = (v: number) => (v / 1.6e9) * 560;
      const pl = prog(t, 1.2, 1.2), ph = prog(t, 3.4, 1.2);
      return (<>
        <Txt t={t} at={0.2} y={300} size={72}>TIỀN GỐC BỎ RA</Txt>
        <svg width={W} height={H} style={{position: 'absolute'}}>
          <rect x={250} y={GROUND - 260 - bh(1.08e9) * pl} width={200} height={bh(1.08e9) * pl} rx={14} fill={C.lan} />
          <rect x={630} y={GROUND - 260 - bh(1.44e9) * ph} width={200} height={bh(1.44e9) * ph} rx={14} fill={C.hung} />
        </svg>
        <Counter t={t} at={1.2} to={1.08e9} x={350} y={GROUND - 310 - bh(1.08e9)} color={C.lan} size={52} />
        <Counter t={t} at={3.4} to={1.44e9} x={730} y={GROUND - 310 - bh(1.44e9)} color={C.hung} size={52} />
        <Pill t={t} at={5.4} x={730} y={GROUND - 420 - bh(1.44e9)} color={C.red} text="+360 TRIỆU" size={44} />
        <Stick x={350} h={220} color={C.lan} t={t} /><Stick x={730} h={220} color={C.hung} t={t} />
      </>);
    }
    case 5: return (<>
      <Txt t={t} at={0.2} y={330} size={64}>SỐ DƯ THEO TUỔI</Txt>
      <Chart t={t} from={25} to={35} at={0.4} dur={3} />
      <Pill t={t} at={0.4} x={W / 2} y={440} color="#24366e" text="Năm 35 tuổi" size={42} />
      <Counter t={t} at={2.4} dur={1.2} to={lanAt(35)} x={420} y={1000} color={C.lan} size={64} />
      <Txt t={t} at={2.6} x={420} y={1070} size={36} color={C.lan}>sổ của Lan</Txt>
      <Pill t={t} at={4.6} x={W / 2} y={1420} color={C.gold} dark text="Tiền bắt đầu đẻ ra tiền 💰" size={44} />
    </>);
    case 6: return (<>
      <Txt t={t} at={0} y={330} size={64}>SỐ DƯ THEO TUỔI</Txt>
      <Pill t={t} at={0} x={W / 2} y={440} color="#24366e" text="Năm 55 tuổi" size={42} />
      <Chart t={t} from={35} to={55} at={0} dur={3.2} />
      <Counter t={t} at={1.4} dur={1.4} to={hungAt(55)} x={760} y={820} color={C.hung} size={60} />
      <Counter t={t} at={3.4} dur={1.2} to={lanAt(55)} x={760} y={640} color={C.lan} size={72} />
      <Sprite name="confetti" t={t} at={4.4} x={420} y={600} scale={4} />
    </>);
    case 7: return (<>
      <Txt t={t} at={0.3} y={360} size={52} color={C.dim}>Lan góp ÍT hơn 360 triệu…</Txt>
      <Txt t={t} at={1.2} y={520} size={150} color={C.lan}>+241 TRIỆU</Txt>
      <Txt t={t} at={1.6} y={640} size={48}>nhiều hơn Hùng</Txt>
      <Pill t={t} at={4.2} x={W / 2} y={840} color={C.gold} dark text="BÍ MẬT = THỜI GIAN ⏳" size={58} />
      <Txt t={t} at={6.6} y={1010} size={56}>10 năm đi trước</Txt>
      <Txt t={t} at={7.2} y={1090} size={56} color={C.gold}>= 10 năm lãi chồng lãi</Txt>
      <Stick x={300} h={240} color={C.lan} t={t} pose={{armL: 2.6, armR: -2.6}} /><Stick x={780} h={240} color={C.hung} t={t} pose={{lean: -1}} />
    </>);
    case 8: return (<>
      <Txt t={t} at={0.4} y={420} size={64} color={C.dim}>Đừng chờ lương cao hơn</Txt>
      <Txt t={t} at={3.4} y={560} size={92} color={C.lan}>BẮT ĐẦU</Txt>
      <Txt t={t} at={3.8} y={670} size={92} color={C.lan}>TỪ HÔM NAY</Txt>
      <Txt t={t} at={5.0} y={790} size={46}>dù chỉ là một khoản nhỏ</Txt>
      <Stick x={330} color={C.hung} t={t} pose={{armR: t > 1.5 ? -1.6 : undefined}} />
      <Piggy x={680} y={GROUND} />
      <Sprite name="coin-drop" t={t} at={1.6} x={680} y={GROUND - 150} scale={3} loop />
    </>);
    default: return null;
  }
};

export const StickExplainer: React.FC<ExProps> = (p) => {
  const f = useCurrentFrame(), t = f / FPS;
  let k = p.scenes.length - 1; while (k > 0 && t < p.scenes[k].start) k--;
  const inEnd = t >= p.endStart;
  const local = t - p.scenes[k].start;
  const next = k + 1 < p.scenes.length ? p.scenes[k + 1].start : p.endStart;
  const fadeOut = interpolate(t, [next - 0.18, next], [1, 0], clamp);
  const fadeIn = interpolate(local, [0, 0.2], [0, 1], clamp);
  const et = t - p.endStart;
  return (
    <AbsoluteFill>
      <NightCity t={t} />
      {!inEnd && <AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut)}}><Scene k={k} t={local} /></AbsoluteFill>}
      {inEnd && (<AbsoluteFill style={{background: `rgba(5,10,28,${interpolate(et, [0, 0.4], [0, 0.75], clamp)})`}}>
        <Txt t={et} at={0.2} y={700} size={100} color={C.lan}>TIẾT KIỆM SỚM</Txt>
        <Txt t={et} at={0.7} y={830} size={72} color={C.gold}>= LÃI CHỒNG LÃI</Txt>
        <Sprite name="confetti" t={et} at={0.6} x={W / 2} y={1350} scale={5} />
      </AbsoluteFill>)}
      <Footer />
    </AbsoluteFill>
  );
};
