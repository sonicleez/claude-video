/** TikTok -> GetIt tutorial, livelier cut: same steps and narration as GetIt.tsx (TikTok) with the real, uncropped screens
 *  on a 3D phone that zooms to every tap; the copied link travels from TikTok into GetIt; the user's clip really plays. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, interpolateColors, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Burst, Hand, Sfx, cl, ease, pop, useT} from './LinkWorld';
import raw from './getit_tt2.data.json';

const D = raw as unknown as Data;
const {order, start: S, at, total} = timeline(D, 0.2, 1.6);
export const TIKTOKLIVE_DURATION = sec(total);
const LIME = '#DFFF5E', INK = '#0A0B08', PINK = '#FE2C55', CYAN = '#25F4EE', BLUE = '#4D8DFF';
const B = {
  link: at('s0', 'chỉ cần') - 0.05, free: at('s0', 'miễn phí'), share: at('s1', 'chia sẻ'), copy: at('s1', 'sao chép'),
  paste: at('s2', 'dán link') + 0.1, get: at('s2', 'lấy link'), ready: S.s3 + 1.15, file: at('s3', 'tải file'), ask: at('s3', 'rồi bấm') - 0.1, dl: at('s3', 'tải về'),
  open: at('s4', 'mở file'), sheet: at('s4', 'bấm chia'), save: at('s4', 'lưu video'), saved: at('s4', 'vậy là') - 0.1, own: at('s5', 'nhớ'),
};
const during = (t: number, a: number, b: number) => t >= a && t < b;
const file = (n: string) => staticFile(`getit_tt2/${n}`);

// ---------- background ----------
const Note: React.FC<{x: number; y: number; k: number; c: string; r: number; heart: boolean}> = ({x, y, k, c, r, heart}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} fill={c}>
  {heart ? <path d="M0 34 C-60 -6 -40 -48 -14 -40 Q0 -36 0 -20 Q0 -36 14 -40 C40 -48 60 -6 0 34 Z" /> : <path d="M-8 -50 H8 Q12 -26 36 -22 V-6 Q18 -8 8 -16 V22 A24 24 0 1 1 -16 -2 L-12 -1 V14 A9 9 0 1 0 -8 22 Z" />}</g>;
const Bg = () => { const t = useT(); const stops = [0, S.s2 - 0.2, S.s2 + 0.3, S.s4 - 0.2, S.s4 + 0.3, S.s5, S.s5 + 0.4];
  const glow = interpolateColors(t, stops, [PINK, PINK, LIME, LIME, BLUE, BLUE, LIME]); const g2 = interpolateColors(t, stops, [CYAN, CYAN, '#7BE04A', '#7BE04A', '#9B6BFF', '#9B6BFF', '#7BE04A']);
  return <AbsoluteFill style={{background: INK}}>
    <div style={{position: 'absolute', left: -260 + Math.sin(t * 0.8) * 140, top: 100, width: 1000, height: 1000, borderRadius: 500, background: `radial-gradient(circle, ${glow} 0%, transparent 68%)`, opacity: 0.34}} />
    <div style={{position: 'absolute', left: 420 - Math.sin(t * 0.6) * 140, top: 760, width: 1000, height: 1000, borderRadius: 500, background: `radial-gradient(circle, ${g2} 0%, transparent 68%)`, opacity: 0.28}} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {[0, 1, 2].map((i) => <ellipse key={i} cx={510} cy={820} rx={640} ry={Math.max(20, Math.abs(Math.cos(t * 0.5 + i)) * 520)} fill="none" stroke={glow} strokeWidth={5} opacity={0.3} transform={`rotate(${i * 60 + t * 16} 510 820)`} />)}
      {Array.from({length: 14}, (_, i) => { const u = (t * (0.1 + (i % 4) * 0.03) + i * 0.173) % 1; return <Note key={i} x={(i * 263) % 1080 + Math.sin(t + i) * 30} y={1980 - u * 2100} k={0.7 + (i % 3) * 0.35} r={Math.sin(t * 1.4 + i) * 20} heart={i % 2 === 0} c={i % 3 ? glow : g2} />; }).map((n, i) => <g key={i} opacity={0.26}>{n}</g>)}
    </svg></AbsoluteFill>; };

// ---------- phone ----------
type Shot = {img: string; from: number; f: [number, number]; z: number; tap?: {at: number; x: number; y: number; w: number; h: number}};
const SHOTS: Shot[] = [ // f = point of the 923x2000 screenshot the camera centres on
  {img: 'watch', from: S.s1, f: [461, 960], z: 0.98},
  {img: 'watch', from: B.share - 0.6, f: [610, 1330], z: 1.4, tap: {at: B.share, x: 858, y: 1500, w: 90, h: 76}},
  {img: 'share', from: B.share + 0.4, f: [400, 1560], z: 1.3, tap: {at: B.copy, x: 234, y: 1588, w: 116, h: 116}},
  {img: 'home', from: S.s2, f: [461, 760], z: 0.98},
  {img: 'home', from: B.paste - 0.65, f: [520, 1230], z: 1.28, tap: {at: B.paste, x: 775, y: 1150, w: 126, h: 84}},
  {img: 'paste', from: B.paste + 0.35, f: [470, 800], z: 1.22, tap: {at: B.get, x: 461, y: 905, w: 790, h: 120}},
  {img: 'ready', from: B.ready, f: [461, 860], z: 1.2, tap: {at: B.file, x: 461, y: 818, w: 794, h: 104}},
  {img: 'ask', from: B.ask, f: [490, 960], z: 1.25, tap: {at: B.dl, x: 787, y: 1059, w: 120, h: 70}},
  {img: 'files', from: S.s4, f: [461, 1130], z: 1.18, tap: {at: B.open + 0.35, x: 461, y: 1172, w: 800, h: 130}},
  {img: 'sheet', from: B.sheet, f: [450, 1040], z: 1.22, tap: {at: B.save, x: 340, y: 1180, w: 130, h: 200}},
  {img: 'saved', from: B.saved, f: [461, 1000], z: 0.86},
];
const PW = 760, K = PW / 923, PH = 2000 * K, CX = 510, CY = 805;
const Shell: React.FC<{children: React.ReactNode}> = ({children}) => <>
  <div style={{position: 'absolute', inset: -14, borderRadius: 96, background: 'linear-gradient(120deg,#6A6D66,#1B1C19 30%,#2A2B27 70%,#8C9086)', boxShadow: '0 40px 120px rgba(0,0,0,.75)'}} /><div style={{position: 'absolute', inset: 0, borderRadius: 82, overflow: 'hidden', background: '#000'}}>{children}</div></>;
const Clip: React.FC<{n: string; from: number}> = ({n, from}) => <Sequence from={sec(from)} layout="none"><OffthreadVideo muted src={file(n)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>;
const Phone = () => { const t = useT(); if (t < S.s1 - 0.25 || t > S.s5 + 0.1) return null;
  let [fx, fy] = SHOTS[0].f, z = SHOTS[0].z;
  SHOTS.slice(1).forEach((s) => { const p = ease(t, s.from - 0.05, s.from + 0.45); fx += (s.f[0] - fx) * p; fy += (s.f[1] - fy) * p; z += (s.z - z) * p; });
  const cur = SHOTS.filter((s) => t >= s.from).length - 1, shot = SHOTS[Math.max(0, cur)];
  const spin = (a: number) => { const u = interpolate(t, [a - 0.24, a, a + 0.32], [0, 1, 2], cl); return u < 1 ? Easing.in(Easing.quad)(u) * 90 : -90 * (1 - Easing.out(Easing.cubic)(u - 1)); }; // half turn hidden at 90 degrees
  const ry = spin(S.s2) + spin(S.s4) + Math.sin(t * 1.3) * 5, rx = Math.cos(t * 1.1) * 3;
  const inn = pop(t, S.s1 - 0.25, 13), out = ease(t, S.s5 - 0.25, S.s5 + 0.1, Easing.in(Easing.cubic)); const bump = shot.tap ? interpolate(t - shot.tap.at, [0, 0.06, 0.25], [0, 1, 0], cl) : 0;
  const load = t > B.get + 0.3 && t < B.ready; const mask = 'linear-gradient(to bottom, transparent 415px, #000 455px, #000 1190px, rgba(0,0,0,.18) 1330px, rgba(0,0,0,.05) 1700px)';
  return <><AbsoluteFill style={{maskImage: mask, WebkitMaskImage: mask}}><div style={{position: 'absolute', inset: 0, perspective: 1700, perspectiveOrigin: `${CX}px ${CY}px`}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transformOrigin: '0 0', transform: `translate(${CX}px, ${CY + (1 - inn + out) * 1500}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${z * (1 - bump * 0.025)}) translate(${-fx * K}px, ${-fy * K}px)`}}>
      <Shell>{SHOTS.map((s, i) => { const o = i === 0 ? 1 : ease(t, s.from, s.from + (s.from === S.s2 || s.from === S.s4 ? 0.01 : 0.16)); return o > 0 && i >= cur - 1 && s.img !== 'saved' ? <Img key={i} src={file(`${s.img}.jpg`)} style={{position: 'absolute', width: '100%', height: '100%', opacity: o}} /> : null; })}
        {t >= B.saved && <AbsoluteFill style={{opacity: ease(t, B.saved, B.saved + 0.15)}}><Clip n="b.mp4" from={B.saved} /></AbsoluteFill>}</Shell>
      {shot.tap && t > shot.tap.at - 0.5 && t < shot.tap.at + 0.55 && <div style={{position: 'absolute', left: (shot.tap.x - shot.tap.w / 2) * K - 12, top: (shot.tap.y - shot.tap.h / 2) * K - 12, width: shot.tap.w * K + 24, height: shot.tap.h * K + 24, boxSizing: 'border-box', borderRadius: 60, border: `9px solid ${shot.img === 'watch' || shot.img === 'share' ? CYAN : shot.img === 'ready' || shot.img === 'paste' ? PINK : LIME}`, boxShadow: '0 0 40px rgba(255,255,255,.55)', transform: `scale(${1.5 - 0.5 * pop(t, shot.tap.at - 0.5, 9) + Math.sin(t * 14) * 0.02})`}} />}
      {shot.tap && <Hand x={shot.tap.x * K} y={shot.tap.y * K} at={shot.tap.at} />}
    </div></div></AbsoluteFill>
    {load && <Loader />}
    {t > B.saved && t < S.s5 && <div style={{position: 'absolute', left: 560, top: 520, background: LIME, color: INK, border: `9px solid ${INK}`, borderRadius: 40, padding: '6px 36px 18px', fontSize: 76, fontWeight: 800, letterSpacing: -2, transform: `scale(${pop(t, B.saved + 0.15, 7)}) rotate(7deg)`}}>✓ Đã lưu!</div>}
    <Burst x={510} y={820} at={B.saved + 0.1} n={44} /></>; };
const Loader = () => { const t = useT(); const u = ease(t, B.get + 0.35, B.ready - 0.12, Easing.inOut(Easing.quad)), p = pop(t, B.get + 0.3, 11);
  return <div style={{position: 'absolute', left: CX - 230, top: CY - 230, width: 460, height: 460, borderRadius: 90, background: 'rgba(10,11,8,.93)', border: `6px solid ${LIME}`, transform: `scale(${p})`, color: '#fff', textAlign: 'center'}}>
    <svg width={448} height={330}><circle cx={224} cy={180} r={118} fill="none" stroke="#33362B" strokeWidth={30} /><circle cx={224} cy={180} r={118} fill="none" stroke={LIME} strokeWidth={30} strokeLinecap="round" strokeDasharray={`${u * 741} 741`} transform="rotate(-90 224 180)" /><path d={`M224 ${128 + Math.sin(t * 10) * 10} v72 m-34 -32 l34 34 l34 -34`} fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></svg>
    <div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1}}>Đang lấy video</div></div>; };
/** The copied link: pops out of TikTok, rides along during the phone flip, dives into the paste box. */
const LinkChip = () => { const t = useT(); const a = B.copy + 0.12; if (t < a || t > B.paste + 0.36) return null; const p = pop(t, a, 8), d = ease(t, B.paste + 0.02, B.paste + 0.34, Easing.in(Easing.cubic));
  const x = interpolate(d, [0, 1], [510, 420]), y = interpolate(p, [0, 1], [830, 560]) + Math.sin(t * 5) * 14 * (1 - d) + d * 180;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p * (1 - d * 0.75)}) rotate(${Math.sin(t * 4) * 4}deg)`, background: LIME, color: INK, border: `9px solid ${INK}`, boxShadow: `0 0 0 5px ${LIME}, 0 24px 60px rgba(0,0,0,.6)`, borderRadius: 80, padding: '12px 40px 20px', fontSize: 50, fontWeight: 800, letterSpacing: -1.5, whiteSpace: 'nowrap'}}>🔗 vt.tiktok.com/ZSGK4oBAM</div>; };

// ---------- step header ----------
const STEPS = [{n: 1, t: 'Sao chép link TikTok', from: S.s1, to: S.s2, c: CYAN}, {n: 2, t: 'Dán vào GetIt', from: S.s2, to: S.s4, c: LIME}, {n: 3, t: 'Lưu vào iPhone', from: S.s4, to: S.s5, c: '#9DC1FF'}];
const Header = () => { const t = useT(); const s = STEPS.find((x) => during(t, x.from, x.to)); if (!s) return null; const p = pop(t, s.from, 9);
  return <><div style={{position: 'absolute', left: 80, top: 222, width: 900, display: 'flex', alignItems: 'center', gap: 28}}>
      <div style={{width: 128, height: 128, flexShrink: 0, borderRadius: 42, background: s.c, color: INK, fontSize: 92, fontWeight: 800, display: 'grid', placeItems: 'center', paddingBottom: 8, boxSizing: 'border-box', transform: `scale(${p}) rotate(${(1 - p) * -180 + Math.sin(t * 5) * 5}deg)`}}>{s.n}</div>
      <div style={{color: '#fff', fontSize: 74, fontWeight: 800, letterSpacing: -2.5, whiteSpace: 'nowrap', transform: `translateX(${(1 - p) * 500}px)`}}>{s.t}</div></div>
    <div style={{position: 'absolute', left: 80, top: 374, width: 860, display: 'flex', gap: 14}}>{STEPS.map((x) => <div key={x.n} style={{flex: 1, height: 16, borderRadius: 8, background: 'rgba(255,255,255,.18)', overflow: 'hidden'}}><div style={{height: 16, borderRadius: 8, width: `${ease(t, x.from, x.to, Easing.linear) * 100}%`, background: x.c}} /></div>)}</div></>; };

// ---------- opening, sources, ending ----------
const Big: React.FC<{size: number; c?: string; children: React.ReactNode}> = ({size, c = '#fff', children}) => <div style={{fontSize: size, fontWeight: 800, letterSpacing: -size * 0.035, lineHeight: 1.08, color: c, WebkitTextStroke: `20px ${INK}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{children}</div>;
const Hook = () => { const t = useT(); if (t >= S.s1) return null; const two = t >= B.link, a = pop(t, B.link, 8), out = ease(t, S.s1 - 0.25, S.s1, Easing.in(Easing.cubic)); const glitch = !two && (t * 1.3) % 1 > 0.82 ? 1 : 0;
  return <AbsoluteFill style={{perspective: 1700}}>
    <div style={{position: 'absolute', left: 215, top: 560, width: 590, height: 590 * 2000 / 923, transform: `translateY(${out * 1500}px) rotateY(${two ? 360 * (1 - a) + Math.sin(t * 1.6) * 9 : Math.sin(t * 1.6) * 14}deg) rotateZ(${two ? 0 : -4}deg) scale(${0.95 + Math.sin(t * 6) * 0.012})`}}><Shell><Clip n="a.mp4" from={0} />
      {/* TikTok-like side buttons, illustration */}
      {[['❤️', 330], ['💬', 430], ['↪️', 530]].map(([e, y], i) => <div key={i} style={{position: 'absolute', right: 20, top: y as number, fontSize: 66, transform: `scale(${1 + (i === 0 ? 0.25 : 0.06) * Math.abs(Math.sin(t * 6 + i))})`}}>{e}</div>)}
      {!two && t > 1.5 && <AbsoluteFill style={{background: 'rgba(0,0,0,.45)', display: 'grid', placeItems: 'center'}}><div style={{fontSize: 330, transform: `translateY(-190px) scale(${pop(t, 1.55, 7)}) rotate(${Math.sin(t * 20) * 5}deg)`}}>🔒</div></AbsoluteFill>}</Shell></div>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 222, textAlign: 'center', transform: `translateY(${-out * 700}px)`}}>
      {!two ? <div style={{position: 'relative', transform: `translateX(${glitch * 12}px)`, textShadow: glitch ? `-10px 0 ${CYAN}, 10px 0 ${PINK}` : 'none'}}><Big size={134}>Video hay quá!</Big><div style={{opacity: t > 1.45 ? 1 : 0, transform: `scale(${pop(t, 1.45, 8)})`}}><Big size={122} c={CYAN}>Tải sao đây?</Big></div></div>
        : <div style={{transform: `scale(${a}) rotate(-3deg)`}}><Big size={176}>Dán link</Big><Big size={176} c={LIME}>là xong!</Big></div>}</div>
    {t >= B.free && <div style={{position: 'absolute', left: 480, top: 700, background: PINK, color: '#fff', border: `10px solid ${INK}`, borderRadius: 40, padding: '4px 44px 20px', fontSize: 100, fontWeight: 800, letterSpacing: -3, transform: `translateY(${out * 1400}px) scale(${pop(t, B.free, 6)}) rotate(${-8 + Math.sin(t * 12) * 2}deg)`}}>Miễn phí!</div>}
    <Burst x={510} y={760} at={B.link} n={38} />
  </AbsoluteFill>; };
const APPS = [{n: 'YouTube', c: '#FF3B30', say: 'youtube'}, {n: 'TikTok', c: '#111', say: 'tiktok'}, {n: 'Facebook', c: '#1877F2', say: 'facebook'}, {n: 'Instagram', c: '#D62976', say: 'instagram'}];
const Sources = () => { const t = useT(); if (!during(t, S.s5, S.s6)) return null; const o = pop(t, B.own - 0.05, 9);
  return <AbsoluteFill><div style={{position: 'absolute', left: 0, width: 1020, top: 226, textAlign: 'center', transform: `scale(${pop(t, S.s5, 9)})`}}><Big size={110}>Link công khai</Big><Big size={110} c={LIME}>là dán được</Big></div>
    {APPS.map((a, i) => { const s = at('s5', a.say), p = pop(t, s, 7); return <div key={a.n} style={{position: 'absolute', left: i % 2 ? 525 : 75, top: 520 + Math.floor(i / 2) * 240, width: 420, height: 210, boxSizing: 'border-box', borderRadius: 60, background: a.c, border: '7px solid #fff', display: 'grid', placeItems: 'center', paddingBottom: 12, color: '#fff', fontSize: 78, fontWeight: 800, letterSpacing: -3, textShadow: a.n === 'TikTok' ? `-5px 0 ${CYAN}, 5px 0 ${PINK}` : 'none', transform: `scale(${p}) rotate(${(i % 2 ? 3 : -3) + Math.sin(t * 4 + i) * 2}deg) translateY(${Math.sin(t * 5 + i * 1.4) * 9}px)`}}>{a.n}<div style={{position: 'absolute', right: -14, top: -22, width: 78, height: 78, borderRadius: 40, background: LIME, color: INK, border: `6px solid ${INK}`, boxSizing: 'border-box', fontSize: 46, display: 'grid', placeItems: 'center', letterSpacing: 0, textShadow: 'none', transform: `scale(${pop(t, s + 0.15, 7)})`}}>✓</div></div>; })}
    {t > B.own - 0.05 && <div style={{position: 'absolute', left: 90, top: 1010, width: 840, boxSizing: 'border-box', textAlign: 'center', background: LIME, color: INK, borderRadius: 40, padding: '12px 20px 24px', fontSize: 50, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.25, transform: `scale(${o}) rotate(-1.5deg)`}}>Chỉ tải video của bạn,<br />hoặc video được phép dùng</div>}</AbsoluteFill>; };
const End = () => { const t = useT(); if (t < S.s6) return null; const a = pop(t, S.s6, 7), b = pop(t, S.s6 + 0.25, 8);
  return <AbsoluteFill style={{perspective: 1500}}>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 300, textAlign: 'center', fontSize: 250, fontWeight: 800, letterSpacing: -12, color: '#fff', lineHeight: 1.1, transform: `scale(${a}) rotateY(${(1 - a) * 180 + Math.sin(t * 2.4) * 14}deg)`}}>GetIt<span style={{color: LIME}}>.</span></div>
    <div style={{position: 'absolute', left: 60, width: 900, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: LIME, color: INK, borderRadius: 90, padding: '22px 56px 34px', fontSize: 74, fontWeight: 800, letterSpacing: -2.5, whiteSpace: 'nowrap', transform: `scale(${b * (1 + Math.sin(t * 8) * 0.02)})`, boxShadow: `0 0 ${60 + Math.sin(t * 8) * 30}px rgba(223,255,94,.6)`}}>🔖 Lưu lại khi cần</div></div>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 870, textAlign: 'center', color: '#fff', opacity: ease(t, S.s6 + 0.5, S.s6 + 0.8)}}><div style={{fontSize: 54, fontWeight: 700}}>Gói miễn phí: 20 lượt tải mỗi ngày</div><div style={{fontSize: 40, fontWeight: 500, color: '#C5C8BC', marginTop: 12}}>Mỗi lần gửi link cách nhau 2 phút</div><div style={{fontSize: 36, fontWeight: 500, color: '#C5C8BC', marginTop: 34}}>Giọng đọc AI làm bằng ITERA</div></div>
    <Burst x={510} y={460} at={S.s6 + 0.1} n={44} /></AbsoluteFill>; };

// ---------- mood tags + captions ----------
type Tag = [string, string, string] | null;
const TAG: Record<string, Tag[]> = {
  s0: [['😍', 'Mê quá trời', '#FF9DB1'], ['😭', 'Bất lực', '#9DC1FF'], ['💡', 'Dễ ẹc', LIME], ['🤑', 'Mắt sáng rỡ', LIME]],
  s1: [['👀', 'Lướt là dính', '#FF9DB1'], ['👉', 'Bấm nhẹ thôi', '#8FF5F1'], ['🔗', 'Bắt được link rồi', '#8FF5F1']],
  s2: [['🏃', 'Chạy qua GetIt', LIME], ['📋', 'Dán cái bụp', LIME], ['👆', 'Bấm cái rụp', LIME]],
  s3: [['🍵', 'Chưa kịp uống trà', '#FFCF6B'], ['🤩', 'Tới liền tới liền', LIME], ['📥', 'Về đội của em', LIME]],
  s4: [['📂', 'Mở hộp quà', '#9DC1FF'], ['👉', 'Sắp xong rồi', '#9DC1FF'], ['💾', 'Cất làm của', '#9DC1FF'], ['🥳', 'Ăn mừng thôi', LIME]],
  s5: [['😎', 'Chơi được hết', LIME], null, ['🌍', 'Công khai nha', LIME], ['🫡', 'Chơi đẹp', '#FFCF6B'], ['🤝', 'Xin phép đàng hoàng', '#FFCF6B']],
  s6: [['🔖', 'Lưu lẹ kẻo trôi', '#FF9DB1'], ['😌', 'Khỏi lo quên', LIME]],
};
const CUES = order.flatMap((k) => D[k].cues.map((c, i) => ({k, c, s: S[k] + c.s, tag: TAG[k][i]}))); const TAGS = CUES.filter((v) => v.tag);
const Lower = () => { const t = useT(); const cue = CUES.filter((v) => t >= v.s).pop(), g = TAGS.filter((v) => t >= v.s).pop(); if (!cue || !g?.tag || t > S[cue.k] + cue.c.e + 0.25) return null; const [emo, txt, bg] = g.tag; const u = t - g.s, side = TAGS.indexOf(g) % 2 ? 1 : -1, {k, c} = cue;
  const words = D[k].words.filter((w) => w.s >= c.s - 0.03 && w.s < c.e - 0.03);
  return <><div style={{position: 'absolute', left: 0, width: 1020, top: 1196, display: 'flex', justifyContent: 'center'}}><div style={{position: 'relative', background: bg, color: INK, border: `7px solid ${INK}`, borderRadius: 50, padding: '2px 34px 10px 98px', fontSize: 50, fontWeight: 800, letterSpacing: -1.5, whiteSpace: 'nowrap', transform: `scale(${pop(t, g.s, 7)}) rotate(${side * (2 + Math.sin(u * 16) * 5 * Math.exp(-u * 3))}deg)`}}><span style={{position: 'absolute', left: -22, top: -22, width: 104, height: 104, borderRadius: 52, background: '#fff', border: `7px solid ${INK}`, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontSize: 58, lineHeight: 1, transform: `rotate(${Math.sin(u * 9) * 12}deg)`}}>{emo}</span>{txt}</div></div>
    <div style={{position: 'absolute', left: 50, width: 920, top: 1308, textAlign: 'center', textWrap: 'balance', fontSize: 76, fontWeight: 800, letterSpacing: -2, lineHeight: 1.18, WebkitTextStroke: `18px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${interpolate(t - cue.s, [0, 0.12], [0.88, 1], cl)})`}}>{words.map((w, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + w.s ? LIME : '#fff'}}>{w.t}</span>{' '}</React.Fragment>)}</div></>; };

export const TikTokLive = () => <AbsoluteFill style={{fontFamily: T.sans, background: INK}}>
  <Bg /><Hook /><Phone /><LinkChip /><Header /><Sources /><End /><Lower />
  <Audio src={staticFile('getit_fb/music.wav')} volume={(n) => 0.11 * interpolate(n / FPS, [total - 0.9, total], [1, 0], cl)} />
  {order.map((k) => <Sfx key={k} src={`getit_tt2/${k}.wav`} t={S[k]} v={1} />)}
  {[...SHOTS.filter((s) => s.tap).map((s) => s.tap!.at), B.copy + 0.15, B.paste + 0.33, ...APPS.map((a) => at('s5', a.say))].map((s) => <Sfx key={s} src="fx/pop.wav" t={s} v={0.36} />)}
  {[S.s1 - 0.25, S.s2 - 0.2, S.s4 - 0.2, S.s5 - 0.15].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s} v={0.26} />)}
  {[B.link, B.saved + 0.1, S.s6].map((s) => <Sfx key={s} src="fx/impact.wav" t={s} v={0.32} />)}<Sfx src="fx/riser.wav" t={B.get + 0.3} v={0.14} />
</AbsoluteFill>;
