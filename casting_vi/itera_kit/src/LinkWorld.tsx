/** "Hành trình của chiếc link" – cartoon version of the Facebook download tutorial.
 *  A side-scrolling world: locked video -> Link hops out of the copy button -> dives into the GetIt machine ->
 *  comes out as Video -> walks to the photo album. Real screenshot crops are shown as sticker cards at every tap. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, interpolateColors, spring, staticFile, useCurrentFrame} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import raw from './getit_fb.data.json';

const D = raw as unknown as Data;
const {order, start: S, at, total} = timeline(D);
export const LINKWORLD_DURATION = sec(total);

export const INK = '#1D1A33', PAPER = '#FFFDF6', BLUE = '#2F6BFF', PINK = '#FF3D77', YEL = '#FFCB3D', GREEN = '#18B981', CORAL = '#FF6B4A';
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const useT = () => useCurrentFrame() / FPS;
export const pop = (t: number, from: number, damping = 11) => t < from ? 0 : spring({frame: (t - from) * FPS, fps: FPS, config: {damping, stiffness: 170, mass: 0.7}});
export const ease = (t: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {...cl, easing: e});
export const sh = (n = 10) => `${n}px ${n}px 0 ${INK}`;

// Beats of the story (seconds), all taken from the narration.
const B = {
  free: at('s0', 'dán link') - 0.05, gratis: at('s0', 'miễn phí'),
  share: at('s1', 'chia sẻ'), copy: at('s1', 'sao chép'),
  paste: at('s2', 'dán link') + 0.12, get: at('s2', 'lấy link'),
  file: at('s3', 'tải file'), dl: at('s3', 'tải về'),
  menu: at('s4', 'menu'), menuDl: at('s4', 'tải về'), open: at('s4', 'file vừa'),
  save: at('s5', 'lưu video'), album: at('s5', 'thư viện') - 0.5,
};
const READY = B.file - 0.35;       // the "file ready" card slides onto the machine screen
const DIALOG = at('s3', 'rồi bấm') - 0.1;
const OUT = B.dl + 0.3;            // Video pops out of the machine

// ---------- world ----------
const STEP = 1400, GROUND = 1240;
const STOPS = [0, S.s1, S.s2, S.s4, S.s6, S.s7];
const SKY = ['#6CC8FF', '#FFD65A', '#7FE0C3', '#FF9D7E', '#B9A4FF', '#2B2766'];
const LAND = ['#2FB36B', '#F08A3C', '#1F9E86', '#D9536B', '#6E57D9', '#17143F'];
const camX = (t: number) => STOPS.slice(1).reduce((x, s) => x + STEP * ease(t, s - 0.3, s + 0.35), 0);

const Bg = () => {
  const t = useT(); const x = camX(t), u = x / STEP; const idx = SKY.map((_, i) => i);
  const sky = interpolateColors(u, idx, SKY), land = interpolateColors(u, idx, LAND);
  const night = interpolate(u, [4.2, 5], [0, 1], cl);
  return <AbsoluteFill style={{background: sky, overflow: 'hidden'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {/* sunburst */}
      <g transform={`translate(500 860) rotate(${t * 7})`} opacity={0.2}>
        {Array.from({length: 14}, (_, i) => <path key={i} d="M0 0 L-150 -1700 L150 -1700 Z" fill="#fff" transform={`rotate(${(i * 360) / 14})`} />)}
      </g>
      {night > 0 && Array.from({length: 46}, (_, i) => <circle key={i} cx={(i * 397) % 1080} cy={(i * 271) % 1180} r={2 + (i % 4)} fill="#FFF3B0" opacity={night * (0.5 + 0.5 * Math.sin(t * 4 + i))} />)}
      {Array.from({length: 16}, (_, i) => {
        const cx = i * 520 - x * 0.35 - t * 22 + 100, cy = i % 2 ? 105 : 540 + ((i * 197) % 380), k = 0.75 + (i % 3) * 0.25;
        return cx > -300 && cx < 1380 ? <g key={i} transform={`translate(${cx} ${cy}) scale(${k})`} opacity={1 - night * 0.85} fill="#fff" stroke={INK} strokeWidth={7}>
          <path d="M-110 40 a45 45 0 0 1 20 -85 a70 70 0 0 1 130 -20 a50 50 0 0 1 70 60 a35 35 0 0 1 -10 45 Z" strokeLinejoin="round" /></g> : null;
      })}
      {Array.from({length: 24}, (_, i) => {
        const bx = i * 340 - x * 0.6, h = 170 + ((i * 131) % 230);
        return bx > -260 && bx < 1300 ? <g key={i} transform={`translate(${bx} ${GROUND - h})`}>
          <rect width={210} height={h + 20} rx={18} fill={land} stroke={INK} strokeWidth={7} />
          <rect width={210} height={h + 20} rx={18} fill="#fff" opacity={0.35} />
          {Array.from({length: 6}, (_, k) => <rect key={k} x={34 + (k % 2) * 86} y={34 + Math.floor(k / 2) * 62} width={52} height={36} rx={8} fill={(i + k) % 3 ? '#fff' : YEL} opacity={0.85} />)}</g> : null;
      })}
      <rect x={-20} y={GROUND} width={1120} height={720} fill={land} stroke={INK} strokeWidth={9} />
      <rect x={-20} y={GROUND + 5} width={1120} height={34} fill="#fff" opacity={0.28} />
      {Array.from({length: 60}, (_, i) => { const gx = i * 170 - x; return gx > -120 && gx < 1200 ? <rect key={i} x={gx} y={GROUND + 300 + (i % 3) * 90} width={90} height={20} rx={10} fill="#fff" opacity={0.25} /> : null; })}
    </svg>
  </AbsoluteFill>;
};

/** Children positioned in screen coordinates of station i. */
const Station: React.FC<{i: number; children: React.ReactNode}> = ({i, children}) => {
  const dx = i * STEP - camX(useT());
  return Math.abs(dx) > 1250 ? null : <div style={{position: 'absolute', width: 1080, height: 1920, transform: `translateX(${dx}px)`}}>{children}</div>;
};

// ---------- props ----------
type Rect = [number, number, number, number]; // x, y, w, h in 923x2000 screenshot space
const Crop: React.FC<{img: string; r: Rect; w: number}> = ({img, r, w}) => {
  const k = w / r[2];
  return <div style={{width: w, height: r[3] * k, overflow: 'hidden', position: 'relative'}}>
    <Img src={staticFile(`getit/${img}.jpg`)} style={{position: 'absolute', width: 923 * k, height: 2000 * k, left: -r[0] * k, top: -r[1] * k}} />
  </div>;
};
type TapT = {at: number; x: number; y: number; w: number; h: number};
/** Big cartoon hand that presses a target; (x, y) is the fingertip. */
export const Hand: React.FC<{x: number; y: number; at: number}> = ({x, y, at: a}) => {
  const t = useT() - a; if (t < -0.5 || t > 0.75) return null;
  const inn = ease(t, -0.5, -0.1, Easing.out(Easing.back(1.4))), out = ease(t, 0.42, 0.75, Easing.in(Easing.cubic));
  const press = interpolate(t, [-0.08, 0.03, 0.2], [0, 1, 0], cl);
  const d = (1 - inn + out) * 620 - press * 16 + 14;
  return <>
    {t > 0 && t < 0.4 && <svg style={{position: 'absolute', left: x - 150, top: y - 150, overflow: 'visible'}} width={300} height={300}>
      {Array.from({length: 10}, (_, i) => { const a1 = (i * Math.PI) / 5, r0 = 50 + t * 170, r1 = r0 + 50 * (1 - t / 0.4);
        return <line key={i} x1={150 + Math.cos(a1) * r0} y1={150 + Math.sin(a1) * r0} x2={150 + Math.cos(a1) * r1} y2={150 + Math.sin(a1) * r1} stroke={i % 2 ? PINK : YEL} strokeWidth={13} strokeLinecap="round" />; })}</svg>}
    <svg width={260} height={330} viewBox="0 0 260 330" style={{position: 'absolute', left: x - 62 + d * 0.55, top: y - 8 + d, overflow: 'visible', transform: `rotate(-14deg) scale(${1 - press * 0.07})`, transformOrigin: '62px 8px'}}>
      <g stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
        <path d="M62 8 c20 0 32 14 32 32 v98 c40 -14 74 -6 98 8 c26 14 34 34 32 66 l-8 66 h-138 c-14 -30 -44 -60 -58 -92 c-8 -22 12 -36 30 -20 l-20 -126 c-2 -18 12 -32 32 -32 Z" fill="#FFE0C2" transform="translate(0 0)" />
        <path d="M94 138 v34 M136 134 v34 M176 144 v32" fill="none" />
        <rect x={70} y={268} width={156} height={64} rx={16} fill={PINK} />
      </g>
    </svg>
  </>;
};
/** Screenshot crop as a sticker card: springs in, optional tap, flies away. */
const Card: React.FC<{img: string; r: Rect; w: number; x: number; y: number; from: number; to?: number; tilt?: number; tap?: TapT; dir?: number}> =
  ({img, r, w, x, y, from, to = 1e9, tilt = 0, tap, dir = 1}) => {
    const t = useT(); if (t < from || t > to + 0.4) return null;
    const p = pop(t, from), o = ease(t, to, to + 0.35, Easing.in(Easing.back(1.2))); const k = w / r[2];
    const hit = tap ? interpolate(t - tap.at, [0, 0.06, 0.22], [0, 1, 0], cl) : 0;
    const ring = tap ? pop(t, tap.at - 0.45, 9) : 0;
    const tx = tap ? (tap.x - r[0]) * k : 0, ty = tap ? (tap.y - r[1]) * k : 0;
    return <div style={{position: 'absolute', left: x, top: y, transform: `translate(${(1 - p) * 900 * dir - o * 900 * dir}px, ${o * -300}px) rotate(${tilt + (1 - p) * 14 * dir - o * 25 * dir}deg) scale(${1 - hit * 0.03})`}}>
      <div style={{border: `9px solid ${INK}`, borderRadius: 40, overflow: 'hidden', boxShadow: sh(14), background: '#000', width: w}}><Crop img={img} r={r} w={w} /></div>
      {tap && t > tap.at - 0.45 && <div style={{position: 'absolute', left: 9 + tx - (tap.w * k) / 2 - 10, top: 9 + ty - (tap.h * k) / 2 - 10, width: tap.w * k + 20, height: tap.h * k + 20, boxSizing: 'border-box', borderRadius: 28, border: `10px solid ${PINK}`, transform: `scale(${1.4 - 0.4 * ring})`, opacity: Math.min(1, ring)}} />}
      {tap && <Hand x={9 + tx} y={9 + ty} at={tap.at} />}
    </div>;
  };

const VIDEO: Rect = [0, 790, 820, 820]; // clean part of the reel
/** The two heroes: Link (blue chain link) and Video (the clip itself). Feet at (x, y). */
const Buddy: React.FC<{kind: 'link' | 'video'; x: number; y: number; k?: number; walk?: number; rot?: number; sx?: number; sy?: number; look?: number; wave?: boolean}> =
  ({kind, x, y, k = 1, walk = 0, rot = 0, sx = 1, sy = 1, look = 0, wave}) => {
    const t = useT(); const blink = (t * 0.45) % 1 > 0.95 ? 0.1 : 1; const l = Math.sin(t * 17) * 26 * walk; const arm = -125 + Math.sin(t * 15) * 26;
    const line = {stroke: INK, strokeWidth: 13, strokeLinecap: 'round' as const, fill: 'none'};
    return <div style={{position: 'absolute', left: x - 130, top: y - 300, width: 260, height: 300, transform: `scale(${k * sx}, ${k * sy}) rotate(${rot}deg)`, transformOrigin: '50% 100%'}}>
      <svg width={260} height={300} style={{overflow: 'visible', position: 'absolute'}}>
        <g {...line}><path d={`M100 222 L${96 + l} 288 h22`} /><path d={`M160 222 L${158 - l} 288 h22`} />
          {kind === 'video' && <g transform={`rotate(${-25 - l} 44 160)`}><path d="M44 160 v66" /></g>}{kind === 'video' && <g transform={`rotate(${wave ? arm : -25 + l} 216 160)`}><path d="M216 160 v66" /></g>}</g>
        {kind === 'link' && <g stroke={INK} strokeWidth={11}>
          {[-34, 176].map((rx) => <React.Fragment key={rx}><rect x={rx} y={100} width={118} height={84} rx={42} fill="none" stroke={INK} strokeWidth={42} /><rect x={rx} y={100} width={118} height={84} rx={42} fill="none" stroke="#8FB4FF" strokeWidth={21} /></React.Fragment>)}
          <rect x={36} y={66} width={188} height={160} rx={74} fill={BLUE} /><path d="M66 112 q14 -26 44 -28" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.7} /></g>}
      </svg>
      {kind === 'video' && <div style={{position: 'absolute', left: 30, top: 28, width: 200, border: `10px solid ${INK}`, borderRadius: 36, overflow: 'hidden', boxSizing: 'border-box', background: '#000', height: 200}}>
        <Crop img="fb1" r={VIDEO} w={180} /><div style={{position: 'absolute', inset: 0, background: 'rgba(255,255,255,.32)'}} /></div>}
      <svg width={260} height={300} style={{overflow: 'visible', position: 'absolute', left: 0}}>
        {[98, 162].map((ex) => <g key={ex} transform={`translate(${ex} 142) scale(1 ${blink})`}><ellipse rx={25} ry={29} fill="#fff" stroke={INK} strokeWidth={8} /><circle cx={look * 9} cy={3} r={12} fill={INK} /><circle cx={look * 9 + 4} cy={-3} r={4.5} fill="#fff" /></g>)}
        <path d="M106 184 q24 34 48 0 Z" fill={PINK} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {kind === 'video' && <g transform="translate(196 44)"><circle r={32} fill={CORAL} stroke={INK} strokeWidth={9} /><path d="M-9 -13 L14 0 L-9 13 Z" fill="#fff" /></g>}
      </svg>
    </div>;
  };
/** Position along a parabola plus squash on landing. */
const hop = (t: number, a: number, b: number, p: [number, number], q: [number, number], h: number) => {
  const u = interpolate(t, [a, b], [0, 1], cl); const land = interpolate(t - b, [0, 0.07, 0.26], [0, 1, 0], cl);
  return {x: p[0] + (q[0] - p[0]) * u, y: p[1] + (q[1] - p[1]) * u - 4 * h * u * (1 - u), sx: 1 + land * 0.2, sy: 1 - land * 0.24};
};

const Title: React.FC<{n: number; text: string; note?: string; from: number}> = ({n, text, note, from}) => {
  const t = useT(); const a = pop(t, from + 0.05), b = pop(t, from + 0.16);
  return <div style={{position: 'absolute', left: 70, top: 226, width: 860}}>
    <div style={{display: 'inline-block', background: INK, color: '#fff', fontSize: 42, fontWeight: 800, padding: '8px 30px 12px', borderRadius: 20, transform: `rotate(-4deg) scale(${a})`}}>Bước {n}{note ? `: ${note}` : ''}</div>
    <div style={{marginTop: 4, fontSize: 82, fontWeight: 800, letterSpacing: -3, color: INK, whiteSpace: 'nowrap', transform: `scale(${b})`, transformOrigin: 'left center'}}>{text}</div>
  </div>;
};
export const Burst: React.FC<{x: number; y: number; at: number; n?: number}> = ({x, y, at: a, n = 22}) => {
  const t = useT() - a; if (t < 0 || t > 1.1) return null;
  return <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={1} height={1}>
    {Array.from({length: n}, (_, i) => { const an = i * 2.4, v = 420 + ((i * 97) % 420); const px = Math.cos(an) * v * t, py = Math.sin(an) * v * t + 900 * t * t;
      return <rect key={i} x={-14} y={-9} width={28} height={18} rx={5} fill={[PINK, YEL, BLUE, GREEN, '#fff'][i % 5]} stroke={INK} strokeWidth={4} transform={`translate(${px} ${py}) rotate(${t * 500 + i * 40})`} opacity={1 - ease(t, 0.8, 1.1)} />; })}
  </svg>;
};

// ---------- stations ----------
const Chains: React.FC<{side: number}> = ({side}) => {
  const t = useT() - B.free; const go = Math.max(0, t); const shake = t < 0 && t > -0.35 ? Math.sin(t * 90) * 8 : 0;
  return <g transform={`translate(${side * go * 1500 + shake} ${go * go * 2200}) rotate(${side * go * 90})`}>
    <g transform={`rotate(${side * 38})`}>{Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${(i - 6) * 74} 0) rotate(${i % 2 ? 0 : 0})`}>
      <rect x={-46} y={i % 2 ? -11 : -27} width={92} height={i % 2 ? 22 : 54} rx={i % 2 ? 11 : 27} fill={i % 2 ? '#8C93B8' : 'none'} stroke={INK} strokeWidth={i % 2 ? 7 : 26} />
      {i % 2 === 0 && <rect x={-46} y={-27} width={92} height={54} rx={27} fill="none" stroke="#B9C0E0" strokeWidth={12} />}</g>)}</g>
  </g>;
};
const Hook = () => {
  const t = useT(); const after = t >= B.free; const p = after ? pop(t, B.free, 8) : 1; const k = Math.max(0, t - B.free);
  const strain = after ? 0 : Math.sin(t * 24) * 3 * (Math.sin(t * 3.2) > 0.2 ? 1 : 0);
  return <Station i={0}>
    <div style={{position: 'absolute', left: 70, top: 222, width: 900, fontWeight: 800, letterSpacing: -4, lineHeight: 1.08, color: INK}}>
      {after ? <div style={{fontSize: 150, transform: `scale(${0.6 + 0.4 * p}) rotate(-3deg)`, transformOrigin: 'left center'}}>Dán link<br /><span style={{color: '#fff', WebkitTextStroke: `18px ${INK}`, paintOrder: 'stroke fill'}}>là xong!</span></div>
        : <div style={{fontSize: 116}}>Video hay mà<br /><span style={{color: '#fff', WebkitTextStroke: `16px ${INK}`, paintOrder: 'stroke fill'}}>không tải được?</span></div>}
    </div>
    <div style={{position: 'absolute', left: 170, top: 575, transform: `rotate(${after ? Math.sin(t * 6) * 3 : -2 + strain * 0.5}deg) translateX(${strain}px) scale(${after ? 0.9 + 0.1 * p : 1})`}}>
      <div style={{border: `10px solid ${INK}`, borderRadius: 48, overflow: 'hidden', boxShadow: sh(16), width: 640}}><Crop img="fb1" r={VIDEO} w={640} /></div>
      <div style={{position: 'absolute', left: 40, top: -34, background: BLUE, color: '#fff', border: `8px solid ${INK}`, borderRadius: 24, padding: '2px 26px 8px', fontSize: 42, fontWeight: 800}}>Facebook</div>
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}><g transform="translate(500 905)">
      <Chains side={1} /><Chains side={-1} />
      <g transform={`translate(${k * 130 + strain * 2} ${-k * 500 + k * k * 2600}) rotate(${k * 200 + strain})`}>
        <path d={`M-62 -40 v-50 a62 62 0 0 1 124 0 v${after ? 10 : 50}`} fill="none" stroke={INK} strokeWidth={46} /><path d={`M-62 -40 v-50 a62 62 0 0 1 124 0 v${after ? 10 : 50}`} fill="none" stroke="#D5DAF0" strokeWidth={26} />
        <rect x={-105} y={-46} width={210} height={176} rx={36} fill={YEL} stroke={INK} strokeWidth={11} /><circle cy={30} r={22} fill={INK} /><rect x={-9} y={34} width={18} height={52} rx={9} fill={INK} /></g>
    </g></svg>
    <Burst x={500} y={880} at={B.free} n={34} />
    {t >= B.gratis && <div style={{position: 'absolute', left: 560, top: 1010, transform: `rotate(-10deg) scale(${pop(t, B.gratis, 7)})`, background: PINK, color: '#fff', border: `10px solid ${INK}`, boxShadow: sh(12), borderRadius: 34, padding: '8px 40px 18px', fontSize: 92, fontWeight: 800, letterSpacing: -2}}>Miễn phí!</div>}
  </Station>;
};

const StepOne = () => {
  const t = useT(); const born = B.copy + 0.22; const j = hop(t, born, born + 0.62, [283, 830], [240, GROUND + 6], 210);
  const next = hop(t, S.s2 - 0.42, S.s2 + 0.3, [240, GROUND + 6], [STEP + 130, GROUND + 6], 190); const b = t < S.s2 - 0.42 ? j : next;
  return <Station i={1}>
    <Title n={1} text="Sao chép link" from={S.s1} />
    <Card img="fb1" r={[400, 1130, 523, 590]} w={680} x={150} y={440} from={S.s1 - 0.05} to={B.share + 0.42} tilt={-3} tap={{at: B.share, x: 862, y: 1482, w: 96, h: 92}} />
    <Card img="fb2" r={[0, 1610, 880, 350]} w={840} x={70} y={610} from={B.share + 0.45} tilt={2} tap={{at: B.copy, x: 268, y: 1815, w: 150, h: 226}} />
    <Burst x={330} y={830} at={born} n={16} />
    {t >= born && <Buddy kind="link" {...b} k={Math.min(1, 0.2 + (t - born) * 2)} look={0.8} walk={t > S.s2 - 0.4 ? 1 : 0} wave={t > born + 0.7 && t < S.s2 - 0.42} />}
  </Station>;
};

const Gear: React.FC<{x: number; y: number; r: number; v: number; c: string}> = ({x, y, r, v, c}) => {
  const t = useT();
  return <g transform={`translate(${x} ${y}) rotate(${t * v})`} stroke={INK} strokeWidth={9}>
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-r * 0.2} y={-r * 1.3} width={r * 0.4} height={r * 0.5} rx={6} fill={c} transform={`rotate(${i * 45})`} />)}
    <circle r={r} fill={c} /><circle r={r * 0.36} fill={PAPER} /></g>;
};
const Screen: React.FC<{img: string; r: Rect; from: number; to: number; tap?: TapT}> = ({img, r, from, to, tap}) => {
  const t = useT(); if (t < from || t >= to) return null; const w = 720, k = w / r[2]; const p = pop(t, from, 14);
  const ring = tap ? pop(t, tap.at - 0.45, 9) : 0;
  return <div style={{position: 'absolute', left: 0, top: (420 - r[3] * k) / 2, transform: `translateY(${(1 - p) * 420}px)`}}><Crop img={img} r={r} w={w} />
    {tap && t > tap.at - 0.45 && <div style={{position: 'absolute', left: (tap.x - r[0] - tap.w / 2) * k - 9, top: (tap.y - r[1] - tap.h / 2) * k - 9, width: tap.w * k + 18, height: tap.h * k + 18, boxSizing: 'border-box', borderRadius: 26, border: `10px solid ${PINK}`, transform: `scale(${1.3 - 0.3 * ring})`}} />}</div>;
};
const Machine = () => {
  const t = useT(); const work = t > B.get && t < READY; const shake = work ? Math.sin(t * 70) * 6 : 0;
  const dive = hop(t, B.paste - 0.3, B.paste + 0.22, [130, GROUND + 6], [500, 660], 330);
  const gulp = interpolate(t - B.paste - 0.15, [0, 0.08, 0.3], [0, 1, 0], cl);
  const spit = hop(t, OUT, OUT + 0.55, [760, 1150], [560, GROUND + 10], 170);
  const leave = hop(t, S.s4 - 0.42, S.s4 + 0.3, [560, GROUND + 10], [STEP + 200, GROUND + 6], 190);
  const SX = 140, SY = 636; // screen origin
  const scr = (img: number, r: Rect, x: number, y: number) => { const k = 720 / r[2]; void img; return {x: SX + (x - r[0]) * k, y: SY + (420 - r[3] * k) / 2 + (y - r[1]) * k}; };
  const R1: Rect = [43, 1225, 838, 330], R2: Rect = [43, 1222, 838, 488], R3: Rect = [26, 556, 872, 390], R4: Rect = [43, 800, 838, 322];
  const h1 = scr(1, R1, 781, 1329), h2 = scr(2, R2, 660, 1640), h3 = scr(3, R3, 690, 832), h4 = scr(4, R4, 787, 1059);
  return <Station i={2}>
    <Title n={2} text="Dán vào GetIt" from={S.s2} />
    {t < B.paste + 0.22 && t > S.s2 + 0.3 && <Buddy kind="link" {...dive} x={dive.x} k={1 - 0.45 * ease(t, B.paste - 0.1, B.paste + 0.2)} rot={360 * ease(t, B.paste - 0.3, B.paste + 0.2)} look={1} />}
    <div style={{position: 'absolute', inset: 0, transform: `translate(${shake}px, ${work ? Math.abs(shake) * -1 : 0}px) scale(${1 + gulp * 0.05}, ${1 - gulp * 0.06})`, transformOrigin: `500px ${GROUND}px`}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        {work && Array.from({length: 7}, (_, i) => { const u = ((t * 1.5 + i / 7) % 1); return <circle key={i} cx={845 + Math.sin(i * 2 + t * 3) * 22} cy={520 - u * 230} r={18 + u * 38} fill="#fff" stroke={INK} strokeWidth={6} opacity={1 - u} />; })}
        <g stroke={INK} strokeWidth={11} strokeLinejoin="round">
          <rect x={810} y={510} width={72} height={90} rx={12} fill={CORAL} />
          <path d="M340 470 H660 L590 600 H410 Z" fill={YEL} /><rect x={320} y={446} width={360} height={36} rx={18} fill="#FFE08A" />
          <rect x={88} y={586} width={824} height={GROUND - 578} rx={56} fill={CORAL} />
          <rect x={120} y={1078} width={760} height={132} rx={30} fill="#FF8E70" />
          <rect x={690} y={1086} width={168} height={124} rx={24} fill={INK} />
          <rect x={SX - 14} y={SY - 14} width={748} height={448} rx={40} fill="#0B0C10" />
        </g>
        <Gear x={610} y={1144} r={34} v={work ? 420 : 50} c={YEL} /><Gear x={545} y={1144} r={24} v={work ? -560 : -70} c="#8FE3CF" />
        <text x={158} y={1172} fontSize={92} fontWeight={800} fill="#fff" stroke={INK} strokeWidth={14} style={{paintOrder: 'stroke', letterSpacing: -3}}>GetIt.</text>
      </svg>
      <div style={{position: 'absolute', left: SX, top: SY, width: 720, height: 420, borderRadius: 28, overflow: 'hidden', background: '#0B0C10'}}>
        <Screen img="1" r={R1} from={0} to={B.paste + 0.45} tap={{at: B.paste, x: 781, y: 1329, w: 124, h: 116}} />
        <Screen img="fb3" r={R2} from={B.paste + 0.45} to={B.get + 0.3} tap={{at: B.get, x: 461, y: 1626, w: 776, h: 118}} />
        {t >= B.get + 0.3 && t < READY && <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800, fontSize: 62}}>
          <div style={{textAlign: 'center'}}>Đang lấy video<div style={{marginTop: 30, width: 540, height: 58, borderRadius: 30, border: '7px solid #fff', overflow: 'hidden'}}>
            <div style={{height: '100%', width: `${100 * ease(t, B.get + 0.3, READY - 0.15, Easing.linear)}%`, background: `repeating-linear-gradient(110deg, ${GREEN} 0 34px, #5FE0B0 34px 68px)`, backgroundPositionX: t * 120}} /></div></div></div>}
        <Screen img="fb4" r={R3} from={READY} to={DIALOG} tap={{at: B.file, x: 461, y: 818, w: 804, h: 114}} />
        <Screen img="fb5" r={R4} from={DIALOG} to={1e9} tap={{at: B.dl, x: 787, y: 1059, w: 130, h: 74}} />
      </div>
    </div>
    <Burst x={500} y={470} at={B.paste + 0.2} n={18} /><Burst x={770} y={1140} at={OUT} n={20} />
    {t >= OUT && <Buddy kind="video" {...(t < S.s4 - 0.42 ? spit : leave)} k={Math.min(0.95, 0.35 + (t - OUT) * 1.6)} look={1} walk={t > S.s4 - 0.42 ? 1 : 0} />}
    <Hand {...h1} at={B.paste} /><Hand {...h2} at={B.get} /><Hand {...h3} at={B.file} /><Hand {...h4} at={B.dl} />
  </Station>;
};

const StepThree = () => {
  const t = useT(); const m2 = at('s4', 'chọn tải') - 0.25, m3 = at('s4', 'rồi mở') - 0.05, al = B.album - 0.45;
  const jump = hop(t, B.album - 0.1, B.album + 0.45, [200, GROUND + 6], [500, 1110], 520); const inside = t >= B.album + 0.45;
  const pa = pop(t, al, 10); const flash = interpolate(t - B.album - 0.45, [0, 0.05, 0.3], [0, 1, 0], cl);
  return <Station i={3}>
    <Title n={3} text="Lưu vào máy" note="iPhone, Safari" from={S.s4} />
    <Card img="fb4" r={[62, 1806, 806, 140]} w={850} x={65} y={680} from={S.s4} to={m2 - 0.05} tilt={-2} tap={{at: B.menu, x: 246, y: 1876, w: 96, h: 92}} />
    <Card img="fb6" r={[178, 1322, 535, 330]} w={760} x={110} y={490} from={m2} to={m3 - 0.05} tilt={2} dir={-1} tap={{at: B.menuDl, x: 445, y: 1381, w: 440, h: 104}} />
    <Card img="fb7" r={[18, 955, 888, 306]} w={850} x={65} y={620} from={m3} to={S.s5 - 0.1} tilt={-2} tap={{at: B.open, x: 461, y: 1172, w: 820, h: 138}} />
    <Card img="fb8" r={[62, 1076, 800, 216]} w={850} x={65} y={650} from={S.s5} to={al - 0.05} tilt={2} dir={-1} tap={{at: B.save, x: 362, y: 1180, w: 168, h: 206}} />
    {t >= al && <div style={{position: 'absolute', left: 130, top: 445, width: 740, height: 770, boxSizing: 'border-box', transform: `translateY(${(1 - pa) * 900}px) rotate(${(1 - pa) * 12}deg)`, background: PAPER, border: `10px solid ${INK}`, borderRadius: 48, boxShadow: sh(16), padding: 30}}>
      <div style={{fontSize: 58, fontWeight: 800, color: INK, lineHeight: 1}}>Thư viện ảnh</div>
      <div style={{marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16}}>
        {['#FFB3C8', '#A8D8FF', '#FFE08A', '#B7F0D4'].map((c, i) => <div key={c} style={{height: 176, borderRadius: 24, background: c, order: i, opacity: 0.8}} />)}
        <div style={{gridColumn: '1 / 4', height: 0, order: 5}} />
      </div>
      {inside && <div style={{position: 'absolute', left: 255, top: 300, width: 430, height: 430, border: `10px solid ${INK}`, borderRadius: 34, overflow: 'hidden', boxSizing: 'border-box', transform: `scale(${pop(t, B.album + 0.42, 8)}) rotate(-3deg)`, background: '#000'}}><Crop img="fb1" r={VIDEO} w={410} />
        <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} /></div>}
      {inside && <div style={{position: 'absolute', left: 60, top: 520, width: 170, height: 170, borderRadius: 90, background: GREEN, border: `10px solid ${INK}`, boxSizing: 'border-box', display: 'grid', placeItems: 'center', transform: `scale(${pop(t, B.album + 0.6, 7)})`}}>
        <svg width={96} height={96} viewBox="0 0 24 24"><path d="M4 12.5l5.2 5.2L20 6.8" stroke="#fff" strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
    </div>}
    <Burst x={560} y={930} at={B.album + 0.45} n={30} />
    {!inside && t > S.s4 + 0.3 && <Buddy kind="video" {...jump} k={0.95 - 0.3 * ease(t, B.album + 0.1, B.album + 0.45)} rot={360 * ease(t, B.album - 0.1, B.album + 0.42)} look={1} wave={t > B.save && t < B.album - 0.1} />}
  </Station>;
};

const Board: React.FC<{y: number; text: string; c: string; at: number; flip?: boolean}> = ({y, text, c, at: a, flip}) => {
  const t = useT(); const p = pop(t, a, 8); if (t < a) return null;
  return <div style={{position: 'absolute', left: flip ? 100 : 150, top: y, width: 760, height: 164, transform: `rotate(${(flip ? 2 : -2) + (1 - p) * (flip ? 50 : -50)}deg) scale(${Math.min(1.1, p)})`, transformOrigin: '50% 50%'}}>
    <svg width={760} height={164} style={{position: 'absolute', overflow: 'visible'}}><path d={flip ? 'M760 0 H80 L0 82 L80 164 H760 Z' : 'M0 0 H680 L760 82 L680 164 H0 Z'} fill={INK} transform="translate(12 12)" /><path d={flip ? 'M760 0 H80 L0 82 L80 164 H760 Z' : 'M0 0 H680 L760 82 L680 164 H0 Z'} fill={c} stroke={INK} strokeWidth={10} strokeLinejoin="round" /></svg>
    <div style={{position: 'absolute', left: flip ? 90 : 44, top: 40, fontSize: 62, fontWeight: 800, color: INK, letterSpacing: -2, whiteSpace: 'nowrap', lineHeight: 1.2}}>{text}</div>
  </div>;
};
const Signs = () => {
  const t = useT();
  const b1 = Math.abs(Math.sin(t * 7)) * 26;
  return <Station i={4}>
    <div style={{position: 'absolute', left: 70, top: 232, fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1.1, color: INK, transform: `scale(${pop(t, S.s6 + 0.05)})`, transformOrigin: 'left center'}}>Nhớ trước khi tải</div>
    <div style={{position: 'absolute', left: 482, top: 400, width: 46, height: GROUND - 396, background: '#B8743F', border: `10px solid ${INK}`, boxSizing: 'border-box', borderRadius: '20px 20px 0 0'}} />
    <Board y={430} text="Video để công khai" c={YEL} at={at('s6', 'video phải')} />
    <Board y={630} text="Video của bạn" c="#8FE3CF" at={at('s6', 'video của')} flip />
    <Board y={830} text="Hoặc được phép dùng" c="#FFB3C8" at={at('s6', 'hoặc')} />
    <Buddy kind="link" x={240} y={GROUND + 6 - b1} k={0.75} look={0.6} /><Buddy kind="video" x={750} y={GROUND + 6 - (26 - b1)} k={0.8} look={-0.6} />
  </Station>;
};
const Finale = () => {
  const t = useT(); const a = pop(t, S.s7, 8), b = pop(t, S.s7 + 0.35, 9); const j = (o: number) => Math.abs(Math.sin(t * 6 + o)) * 40;
  return <Station i={5}>
    <div style={{position: 'absolute', left: 110, top: 330, width: 780, height: 330, boxSizing: 'border-box', background: CORAL, border: `12px solid ${INK}`, borderRadius: 60, boxShadow: '0 0 90px rgba(255,203,61,.55)', transform: `scale(${a}) rotate(-3deg)`, display: 'grid', placeItems: 'center'}}>
      <div style={{fontSize: 210, fontWeight: 800, letterSpacing: -9, color: '#fff', WebkitTextStroke: `20px ${INK}`, paintOrder: 'stroke fill', lineHeight: 1}}>GetIt.</div>
      {Array.from({length: 22}, (_, i) => { const u = i / 22, per = 2 * (700 + 250), d = u * per; const [x, y] = d < 700 ? [d, 0] : d < 950 ? [700, d - 700] : d < 1650 ? [1650 - d, 250] : [0, 1900 - d];
        return <div key={i} style={{position: 'absolute', left: 16 + x, top: 16 + y, width: 26, height: 26, borderRadius: 13, background: (Math.floor(t * 5) + i) % 2 ? YEL : '#fff', border: `4px solid ${INK}`}} />; })}
    </div>
    <div style={{position: 'absolute', left: 60, width: 880, top: 706, display: 'flex', justifyContent: 'center'}}><div style={{background: YEL, color: INK, border: `10px solid ${INK}`, borderRadius: 34, padding: '14px 44px 22px', fontSize: 62, fontWeight: 800, letterSpacing: -2, transform: `scale(${b})`}}>Lưu lại để dùng khi cần</div></div>
    <div style={{position: 'absolute', left: 60, width: 880, top: 862, textAlign: 'center', color: '#fff', opacity: Math.min(1, b)}}><div style={{display: 'inline-block', background: INK, borderRadius: 24, padding: '6px 28px 12px', fontSize: 42, fontWeight: 700}}>Gói miễn phí: 1 lượt tải mỗi 5 phút</div></div>
    <Buddy kind="link" x={320} y={GROUND + 6 - j(0)} k={0.85} look={0.7} wave /><Buddy kind="video" x={690} y={GROUND + 6 - j(1.4)} k={0.85} look={-0.7} wave />
    <div style={{position: 'absolute', left: 60, width: 880, top: 1500, textAlign: 'center', color: '#fff', fontSize: 34, fontWeight: 600}}>Giọng đọc AI làm bằng ITERA</div>
  </Station>;
};

const Captions = () => {
  const t = useT();
  for (const k of order) for (const c of D[k].cues) {
    const s = S[k] + c.s; if (t < s || t >= S[k] + c.e) continue;
    const words = D[k].words.filter((w) => w.s >= c.s - 0.02 && w.s < c.e - 0.02);
    const p = interpolate(t, [s, s + 0.12], [0.88, 1], cl);
    return <div style={{position: 'absolute', left: 50, width: 900, top: 1316, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: PAPER, border: `9px solid ${INK}`, borderRadius: 32, boxShadow: sh(9), padding: '10px 32px 18px', fontSize: 56, fontWeight: 800, lineHeight: 1.22, letterSpacing: -1, textAlign: 'center', textWrap: 'balance', color: INK, transform: `scale(${p})`}}>
        {words.map((w, i) => { const g = w.t === 'Get' ? 'GetIt,' : w.t === 'It,' ? '' : w.t; return g ? <React.Fragment key={i}><span style={{color: t >= S[k] + w.s ? PINK : INK}}>{g}</span>{' '}</React.Fragment> : null; })}
      </div></div>;
  }
  return null;
};

export const Sfx: React.FC<{src: string; t: number; v: number}> = ({src, t, v}) => <Sequence from={Math.max(0, sec(t))}><Audio src={staticFile(src)} volume={v} /></Sequence>;
export const LinkWorld = () => (
  <AbsoluteFill style={{fontFamily: T.sans}}>
    <Bg /><Hook /><StepOne /><Machine /><StepThree /><Signs /><Finale /><Captions />
    <Audio src={staticFile('getit_fb/music.wav')} volume={(f) => 0.1 * interpolate(f, [LINKWORLD_DURATION - 25, LINKWORLD_DURATION], [1, 0], cl)} />
    {order.map((k) => <Sfx key={k} src={`getit_fb/${k}.wav`} t={S[k]} v={1} />)}
    {[B.share, B.copy, B.paste, B.get, B.file, B.dl, B.menu, B.menuDl, B.open, B.save].map((t) => <Sfx key={t} src="fx/pop.wav" t={t} v={0.4} />)}
    {STOPS.slice(1).map((t) => <Sfx key={t} src="fx/whoosh.wav" t={t - 0.3} v={0.25} />)}
    {[B.free, B.album + 0.45, S.s7].map((t) => <Sfx key={t} src="fx/impact.wav" t={t} v={0.32} />)}
    <Sfx src="fx/riser.wav" t={B.get + 0.3} v={0.15} /><Sfx src="fx/pop.wav" t={OUT} v={0.5} />
  </AbsoluteFill>
);
