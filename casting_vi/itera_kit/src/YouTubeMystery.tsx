/** YouTube -> GetIt tutorial told as a detective case: a locked door, three clues pinned to a wall, the copied link is the key,
 *  and what is behind the door is only shown at the end. Crops are real GetIt/iPhone screens; the Shorts player, cat and door are drawn. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Burst, Sfx, cl, ease, pop, useT} from './LinkWorld';
import raw from './getit_yt.data.json';

const D = raw as unknown as Data;
const {order, start: S, at, total} = timeline(D, 0.3, 1.7);
export const YOUTUBEMYSTERY_DURATION = sec(total);
const INK = '#0B0718', WALL = '#231546', AMBER = '#FFC247', RED = '#FF3448', PAPER = '#F6E9CB', LIME = '#DFFF5E';
const B = {
  secret: at('s0', 'trong youtube') - 0.1, door: at('s0', 'bấm vào') - 0.1, share: at('s1', 'chia sẻ'), copy: at('s1', 'sao chép') + 0.25,
  paste: at('s2', 'dán link') + 0.2, get: at('s2', 'lấy link'), knock: S.s3, file: at('s3', 'tải file'), dl: at('s3', 'tải về'),
  open: at('s4', 'mở file') + 0.3, save: at('s4', 'lưu video'), black: S.s5 - 0.15, reveal: at('s5', 'video nằm') - 0.1, free: at('s5', 'miễn phí'), keep: at('s6', 'lưu lại'),
};
const during = (t: number, a: number, b: number) => t >= a && t < b;
const file = (n: string) => staticFile(`getit_yt/${n}`);

// ---------- wall of clues ----------
const CW = 860, CX = 510, CY = 792;
type Card = {id: string; w: number; h: number; x: number; y: number; r: number; from: number; tap: {at: number; x: number; y: number}; at?: string};
const CARDS: Card[] = [ // w,h = crop size in screenshot units; tap in the same units; x,y = place on the wall
  {id: 'short', w: 860, h: 680, x: 0, y: 0, r: -2, from: S.s1, tap: {at: B.share, x: 700, y: 520}},
  {id: 'share', w: 889, h: 531, x: 1250, y: 240, r: 2, from: B.share + 0.42, tap: {at: B.copy, x: 235, y: 429}},
  {id: 'home', w: 844, h: 524, x: 2500, y: -40, r: -1.5, from: S.s2 - 0.1, tap: {at: B.paste, x: 735, y: 90}},
  {id: 'paste', w: 844, h: 714, x: 2500, y: 40, r: -1.5, from: B.paste + 0.32, tap: {at: B.get, x: 175, y: 420}, at: 'home'},
  {id: 'ready', w: 875, h: 392, x: 3750, y: 230, r: 2.5, from: B.knock + 0.75, tap: {at: B.file, x: 437, y: 266}},
  {id: 'ask', w: 844, h: 330, x: 3700, y: 900, r: -2, from: B.dl - 0.45, tap: {at: B.dl, x: 747, y: 264}},
  {id: 'files', w: 889, h: 358, x: 5000, y: 500, r: 2, from: S.s4 - 0.1, tap: {at: B.open, x: 400, y: 226}},
  {id: 'sheet', w: 923, h: 545, x: 6250, y: 150, r: -2, from: at('s4', 'bấm chia') - 0.05, tap: {at: B.save, x: 362, y: 385}},
];
const Icon: React.FC<{d: string; y: number; l: string; hot?: boolean}> = ({d, y, l, hot}) => <g transform={`translate(700 ${y})`}><path d={d} fill="none" stroke={hot ? AMBER : '#fff'} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" /><text y={68} textAnchor="middle" fill={hot ? AMBER : '#fff'} fontSize={28} fontWeight={700}>{l}</text></g>;
/** Drawn Shorts-style player: the video itself stays a mystery. */
const Short = () => { const t = useT(); return <svg width={860} height={680} viewBox="0 0 860 680" style={{display: 'block', background: '#160E30', fontFamily: T.sans}}>
  <defs><radialGradient id="ytg" cx=".42" cy=".5"><stop offset="0" stopColor="#7C4DDB" /><stop offset="1" stopColor="#1B1040" /></radialGradient></defs><rect width={860} height={680} fill="url(#ytg)" />
  {[0, 1, 2].map((i) => <circle key={i} cx={350} cy={330} r={((t * 90 + i * 110) % 330)} fill="none" stroke="#fff" strokeWidth={4} opacity={0.22 * (1 - ((t * 90 + i * 110) % 330) / 330)} />)}
  <path d={`M190 680 Q190 ${440 + Math.sin(t * 5) * 8} 350 440 Q510 ${440 - Math.sin(t * 5) * 8} 510 680 Z`} fill={INK} /><circle cx={350} cy={330 + Math.sin(t * 5) * 8} r={120} fill={INK} /><text x={350} y={385 + Math.sin(t * 5) * 8} textAnchor="middle" fontSize={160} fontWeight={800} fill={AMBER}>?</text>
  <g transform="translate(40 40)"><rect width={96} height={66} rx={20} fill="#FF0033" /><path d="M38 18 L64 33 L38 48 Z" fill="#fff" /><text x={116} y={48} fontSize={42} fontWeight={800} fill="#fff">Shorts</text></g>
  <Icon y={120} l="Thích" d="M0 24 C-52 -8 -34 -42 -12 -36 Q0 -32 0 -20 Q0 -32 12 -36 C34 -42 52 -8 0 24 Z" /><Icon y={260} l="Bình luận" d="M-34 -32 H34 V16 H8 L-8 32 V16 H-34 Z" /><Icon y={390} l="Lưu" d="M-24 -34 H24 V30 L0 10 L-24 30 Z" /><Icon y={515} l="Chia sẻ" hot d="M6 -34 L40 -2 L6 28 V10 Q-24 8 -38 30 Q-34 -12 6 -16 Z" />
</svg>; };
const Face: React.FC<{c: Card}> = ({c}) => c.id === 'short' ? <Short /> : <Img src={file(`${c.id}.jpg`)} style={{width: CW, height: CW * c.h / c.w, display: 'block'}} />;
const Lens: React.FC<{c: Card}> = ({c}) => { const t = useT() - c.tap.at; if (t < -0.6 || t > 0.62) return null; const k = CW / c.w, R = 150, M = 1.25, x = c.tap.x * k, y = c.tap.y * k;
  const p = ease(t, -0.6, -0.14, Easing.out(Easing.back(1.3))), o = ease(t, 0.4, 0.62), press = interpolate(t, [-0.06, 0.03, 0.22], [0, 1, 0], cl); const dx = (1 - p) * 420, dy = (1 - p) * 520 + o * 700;
  return <div style={{position: 'absolute', left: x - R + dx, top: y - R + dy, width: R * 2, height: R * 2, transform: `scale(${1 - press * 0.13}) rotate(${(1 - p) * 30}deg)`}}>
    <svg width={300} height={300} style={{position: 'absolute', overflow: 'visible'}}><path d="M248 248 L372 372" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M262 262 L372 372" stroke="#B4632B" strokeWidth={42} strokeLinecap="round" /></svg>
    <div style={{position: 'absolute', inset: 0, borderRadius: R, overflow: 'hidden', background: INK}}><div style={{position: 'absolute', left: R - (x + dx) * M, top: R - (y + dy) * M, width: CW, transform: `scale(${M})`, transformOrigin: '0 0'}}><Face c={c} /></div><div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,.35), transparent 38%)'}} />{press > 0 && <div style={{position: 'absolute', inset: 0, background: AMBER, opacity: press * 0.5}} />}</div>
    <div style={{position: 'absolute', inset: -14, borderRadius: R + 14, border: `22px solid ${AMBER}`, boxShadow: `0 0 0 7px ${INK}, inset 0 0 0 6px ${INK}`}} />
    {t > 0 && <div style={{position: 'absolute', inset: -14, borderRadius: R + 14, border: `12px solid ${LIME}`, opacity: 1 - ease(t, 0, 0.45), transform: `scale(${1 + ease(t, 0, 0.45, Easing.out(Easing.cubic)) * 0.7})`}} />}</div>; };
const Wall = () => { const t = useT(); if (t < S.s1 - 0.3 || t >= B.black) return null; const cur = Math.max(0, CARDS.filter((c) => t >= c.from).length - 1);
  let x = CARDS[0].x, y = CARDS[0].y, r = CARDS[0].r, dip = 0; CARDS.slice(1).forEach((c) => { const p = ease(t, c.from - 0.08, c.from + 0.42); x += (c.x - x) * p; y += (c.y - y) * p; r += (c.r - r) * p; if (!c.at) dip += Math.sin(Math.PI * p); });
  const shake = during(t, B.knock, B.knock + 0.75) ? Math.sin(t * 90) * 13 * Math.exp(-((t - B.knock) % 0.2) * 9) : 0; const c = CARDS[cur]; const close = interpolate(t - c.tap.at, [-0.5, 0, 0.4], [0, 1, 0], cl);
  const z = (1 - dip * 0.3) * (1 + close * 0.05) * interpolate(t, [S.s1 - 0.3, S.s1 + 0.3], [2.2, 1], {...cl, easing: Easing.out(Easing.cubic)}); const pins = CARDS.filter((k) => !k.at);
  const lx = CX + Math.sin(t * 1.7) * 26, ly = CY + Math.cos(t * 1.3) * 22;
  return <AbsoluteFill style={{background: INK, opacity: ease(t, S.s1 - 0.3, S.s1 - 0.05)}}>
    <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${CX + shake}px, ${CY + shake * 0.6}px) scale(${z}) rotate(${-r * 0.6 + Math.sin(t * 1.2) * 0.8}deg) translate(${-x}px, ${-y}px)`}}>
      <div style={{position: 'absolute', left: -1800, top: -2400, width: 9800, height: 5400, background: `repeating-linear-gradient(90deg, ${WALL} 0 120px, #2A1A54 120px 240px)`}} />
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>{Array.from({length: 26}, (_, i) => <text key={i} x={-600 + i * 300} y={(i % 2 ? 640 : -520) + (i * 97) % 160} fontSize={150 + (i % 3) * 60} fontWeight={800} fill={i % 4 === 1 ? RED : '#4B329A'} opacity={0.55} transform={`rotate(${(i * 37) % 50 - 25} ${-600 + i * 300} ${(i % 2 ? 640 : -520)})`} fontFamily={T.sans}>{['?', '!', '?', '🐾'][i % 4]}</text>)}</svg>
      {CARDS.map((k, i) => { if (t < k.from - 0.1 && i > 0 || i < cur - 2 || (k.at && t < k.from) || (k.id === 'home' && t > B.paste + 0.5)) return null; const h = CW * k.h / k.w;
        return <div key={k.id} style={{position: 'absolute', left: k.x - CW / 2 - 24, top: k.y - h / 2 - 24, padding: 24, background: PAPER, boxShadow: '0 30px 70px rgba(0,0,0,.6)', transform: `rotate(${k.r * 0.6}deg)`, opacity: k.at ? ease(t, k.from, k.from + 0.12) : 1}}><div style={{position: 'relative', width: CW, height: h}}><div style={{overflow: 'hidden', borderRadius: 14}}><Face c={k} /></div><Lens c={k} /></div></div>; })}
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>{pins.slice(1).map((k, i) => { const a = pins[i], top = (q: Card) => q.y - CW * q.h / q.w / 2 - 34; const p = ease(t, k.from - 0.15, k.from + 0.3); return p > 0 ? <path key={k.id} d={`M${a.x + 330} ${top(a)} Q ${(a.x + k.x) / 2} ${(top(a) + top(k)) / 2 + 120} ${k.x - 330} ${top(k)}`} fill="none" stroke={RED} strokeWidth={11} pathLength={1} strokeDasharray={`${p} 1`} /> : null; })}
        {pins.map((k) => [-330, 330].map((d) => <circle key={k.id + d} cx={k.x + d} cy={k.y - CW * k.h / k.w / 2 - 34} r={24} fill={RED} stroke={INK} strokeWidth={7} />))}</svg>
    </div>
    <AbsoluteFill style={{background: `radial-gradient(circle at ${lx}px ${ly}px, transparent 0, transparent 470px, rgba(11,7,24,.86) 760px)`}} />
    {during(t, B.knock, S.s3 + 1.15) && <div style={{position: 'absolute', left: 120, width: 780, top: 640, textAlign: 'center', whiteSpace: 'nowrap', fontSize: 165, fontWeight: 800, letterSpacing: -6, color: AMBER, WebkitTextStroke: `28px ${INK}`, paintOrder: 'stroke fill', transform: `translateX(${shake * 2}px) scale(${pop(t, B.knock, 7) * (1 - ease(t, S.s3 + 0.95, S.s3 + 1.15))}) rotate(-7deg)`}}>Cốc cốc!</div>}
  </AbsoluteFill>; };

// ---------- the key (= the copied link) ----------
const KeyShape = () => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M70 -20 H300 V60 H262 V28 H232 V48 H200 V20 H70 Z" fill={AMBER} /><circle r={82} fill={AMBER} /><circle r={36} fill={INK} /></g>;
const Key = () => { const t = useT(), a = B.copy + 0.12; if (t < a || t > B.paste + 0.45) return null; const p = pop(t, a, 8), d = ease(t, B.paste + 0.08, B.paste + 0.42, Easing.in(Easing.cubic));
  return <><svg style={{position: 'absolute', overflow: 'visible', left: interpolate(d, [0, 1], [380, 420]), top: interpolate(p, [0, 1], [880, 955]) + Math.sin(t * 5) * 14 * (1 - d) - d * 480, filter: `drop-shadow(0 0 34px ${AMBER})`}} width={1} height={1}><g transform={`scale(${p * (1 - d * 0.75)}) rotate(${Math.sin(t * 3.5) * 9 - d * 90})`}><KeyShape /><g transform="translate(-14 72) rotate(5)"><rect x={-30} y={20} width={440} height={76} rx={16} fill={PAPER} stroke={INK} strokeWidth={8} /><text x={190} y={73} textAnchor="middle" fontSize={40} fontWeight={800} fill={INK} fontFamily={T.sans}>youtube.com/shorts</text></g></g></svg><Burst x={510} y={1000} at={a} n={18} /></>; };

// ---------- padlocks + header ----------
const Lock: React.FC<{open: number; s: number}> = ({open, s}) => <svg width={s} height={s * 1.2} viewBox="-50 -66 100 120" style={{overflow: 'visible'}}><path d="M-26 -4 V-28 A26 26 0 0 1 26 -28 V-4" fill="none" stroke={open > 0.5 ? LIME : '#CFC6E8'} strokeWidth={14} transform={`translate(0 ${-open * 12}) rotate(${open * 32} 26 -4)`} /><rect x={-42} y={-8} width={84} height={62} rx={16} fill={open > 0.5 ? LIME : AMBER} stroke={INK} strokeWidth={6} /><path d={open > 0.5 ? 'M-16 22 L-4 34 L18 12' : 'M0 14 V32'} fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></svg>;
const DONE = [B.copy + 0.2, B.dl + 0.15, B.save + 0.15];
const CLUES = [{t: 'Sao chép link', from: S.s1, to: S.s2 - 0.1}, {t: 'Dán vào GetIt', from: S.s2 - 0.1, to: S.s4 - 0.1}, {t: 'Lưu vào iPhone', from: S.s4 - 0.1, to: B.black}];
const Header = () => { const t = useT(); const i = CLUES.findIndex((c) => during(t, c.from, c.to)); if (i < 0) return null; const c = CLUES[i], p = pop(t, c.from, 9);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 440, background: `linear-gradient(${INK} 78%, transparent)`}}><div style={{position: 'absolute', left: 70, top: 212, transform: `translateX(${(1 - p) * -500}px)`}}><span style={{display: 'inline-block', background: RED, color: '#fff', fontSize: 44, fontWeight: 800, padding: '0 24px 8px', borderRadius: 14, transform: 'rotate(-2deg)'}}>Manh mối {i + 1}</span><div style={{color: '#fff', fontSize: 80, fontWeight: 800, letterSpacing: -3, lineHeight: 1.15, whiteSpace: 'nowrap', marginTop: 6}}>{c.t}</div></div>
    <div style={{position: 'absolute', right: 120, top: 240, display: 'flex', gap: 14}}>{DONE.map((d, k) => <div key={k} style={{transform: `scale(${1 + 0.6 * interpolate(t - d, [0, 0.1, 0.35], [0, 1, 0], cl)})`}}><Lock open={pop(t, d, 8)} s={80} /></div>)}</div></div>; };

// ---------- the door ----------
const Rays: React.FC<{o: number}> = ({o}) => { const t = useT(); return <svg width={1080} height={1920} style={{position: 'absolute', opacity: o}}>{Array.from({length: 16}, (_, i) => { const a = i * 22.5 + t * 14; const q = (d: number) => `${510 + Math.cos((a + d) * Math.PI / 180) * 1700} ${800 + Math.sin((a + d) * Math.PI / 180) * 1700}`; return <path key={i} d={`M510 800 L${q(0)} L${q(10)} Z`} fill={i % 2 ? AMBER : '#FFE7A8'} opacity={0.55} />; })}</svg>; };
const Door: React.FC<{open: number; locks: number[]; glow: number; rattle: number}> = ({open, locks, glow, rattle}) => { const t = useT(); const blink = (t * 0.7) % 1 > 0.92 ? 0.1 : 1;
  return <div style={{position: 'absolute', left: 230, top: 430, width: 560, height: 800, perspective: 1500, perspectiveOrigin: '50% 45%'}}>
    <div style={{position: 'absolute', inset: -34, borderRadius: '300px 300px 0 0', background: '#4A2F1E', boxShadow: `0 0 ${60 + glow * 140}px ${glow * 22}px ${AMBER}`, border: `8px solid ${INK}`, boxSizing: 'border-box'}} /><div style={{position: 'absolute', inset: 0, borderRadius: '280px 280px 0 0', background: open > 0 ? '#FFF3CF' : AMBER}} />
    <div style={{position: 'absolute', inset: 5, borderRadius: '276px 276px 0 0', transformOrigin: '0 50%', transform: `translateX(${rattle}px) rotateY(${-open * 112}deg)`, background: 'repeating-linear-gradient(90deg,#6B2136 0 106px,#5A1A2E 106px 112px)', border: `8px solid ${INK}`, boxSizing: 'border-box'}}>
      <svg width={534} height={774} viewBox="0 0 534 774"><g fill="none" stroke="#8F3A50" strokeWidth={12}><path d="M70 330 V270 A197 197 0 0 1 464 270 V330 Z" /><rect x={70} y={560} width={394} height={150} /></g>
        <text x={267} y={278} textAnchor="middle" fontSize={210} fontWeight={800} fill={AMBER} fontFamily={T.sans}>?</text>
        <circle cx={455} cy={450} r={30} fill={AMBER} stroke={INK} strokeWidth={8} />
        {/* somebody looks out through the letter slot */}<rect x={150} y={600} width={234} height={70} rx={35} fill="#05030C" stroke={AMBER} strokeWidth={10} />{[-1, 1].map((d) => <g key={d} transform={`translate(${267 + d * 46} 635) scale(1 ${blink})`}><circle r={24} fill="#fff" /><circle cx={Math.sin(t * 2.2) * 11} r={11} fill={INK} /></g>)}</svg>
      <div style={{position: 'absolute', left: 60, top: 372, display: 'flex', gap: 14}}>{locks.map((l, i) => <div key={i} style={{transform: `translateY(${l * l * 1100}px) rotate(${l * 80 * (i - 1)}deg)`}}><Lock open={l > 0 ? 1 : 0} s={106} /></div>)}</div></div></div>; };
const Title: React.FC<{size: number; c?: string; children: React.ReactNode}> = ({size, c = '#fff', children}) => <div style={{fontSize: size, fontWeight: 800, letterSpacing: -size * 0.035, lineHeight: 1.1, color: c, WebkitTextStroke: `20px ${INK}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{children}</div>;
const night = `radial-gradient(900px 1000px at 510px 800px, #3A2378, ${INK} 85%)`;
const Hook = () => { const t = useT(); if (t >= S.s1) return null; const n = t < B.secret ? 0 : t < B.door ? 1 : 2; const from = [-1, B.secret, B.door][n]; const p = n ? pop(t, from, 9) : 1; const rattle = n === 2 ? Math.sin(t * 70) * 7 * (Math.sin(t * 9) > 0 ? 1 : 0) : 0; const zoom = 1 + ease(t, 0, S.s1, Easing.linear) * 0.07 + ease(t, S.s1 - 0.35, S.s1, Easing.in(Easing.cubic)) * 1.6;
  return <AbsoluteFill style={{background: night}}><AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '510px 900px'}}><Door open={0} locks={[0, 0, 0]} glow={0.45 + Math.sin(t * 5) * 0.25} rattle={rattle} /></AbsoluteFill>
    <AbsoluteFill style={{background: `radial-gradient(circle at ${510 + Math.sin(t * 1.5) * 200}px ${820 + Math.cos(t * 1.1) * 130}px, transparent 300px, rgba(11,7,24,.72) 640px)`}} />
    <div style={{position: 'absolute', left: 0, width: 1020, top: 214, textAlign: 'center', transform: `scale(${p}) rotate(${n === 0 ? Math.sin(t * 18) * 1.5 : 0}deg)`}}>{n === 0 ? <Title size={200} c={AMBER}>Suỵt!</Title> : n === 1 ? <><Title size={112}>Nút bí mật</Title><Title size={104} c="#FF6473">trong YouTube</Title></> : <><Title size={112}>Sau cánh cửa</Title><Title size={112} c={AMBER}>có gì?</Title></>}</div></AbsoluteFill>; };
const Reveal = () => { const t = useT(); if (!during(t, B.black, S.s6 - 0.05)) return null; const o = ease(t, B.reveal - 0.05, B.reveal + 0.6, Easing.out(Easing.cubic)), out = pop(t, B.reveal + 0.15, 11); const fall = [0, 1, 2].map((i) => ease(t, S.s5 + 0.45 + i * 0.36, S.s5 + 1.0 + i * 0.36, Easing.in(Easing.quad)));
  return <AbsoluteFill style={{background: night}}><Rays o={o} /><Door open={o} locks={fall} glow={0.3 + o + ease(t, S.s5, B.reveal) * 0.5} rattle={t < B.reveal ? Math.sin(t * 80) * 9 * ease(t, S.s5 + 0.3, B.reveal) : 0} />
    {t > B.reveal + 0.1 && <div style={{position: 'absolute', left: 285, top: 430, width: 450, height: 800, borderRadius: 60, border: `14px solid ${INK}`, boxShadow: '0 0 0 5px #fff, 0 40px 100px rgba(0,0,0,.6)', boxSizing: 'border-box', overflow: 'hidden', background: '#000', transform: `scale(${0.35 + out * 0.65}) rotate(${(1 - out) * -20 + Math.sin(t * 3) * 2}deg)`}}><Sequence from={sec(B.reveal + 0.1)} layout="none"><OffthreadVideo muted src={file('b.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence></div>}
    <div style={{position: 'absolute', left: 0, width: 1020, top: 214, textAlign: 'center', transform: `scale(${pop(t, t < B.reveal ? S.s5 + 0.3 : B.reveal, 8)})`}}>{t < B.reveal ? <Title size={108}>Sau cánh cửa là...</Title> : <><Title size={106}>Video nằm gọn</Title><Title size={106} c={LIME}>trong máy bạn!</Title></>}</div>
    {t > B.free && <div style={{position: 'absolute', left: 540, top: 960, background: RED, color: '#fff', border: `10px solid ${INK}`, borderRadius: 36, padding: '2px 38px 18px', fontSize: 92, fontWeight: 800, letterSpacing: -3, transform: `scale(${pop(t, B.free, 6)}) rotate(-8deg)`}}>Miễn phí!</div>}
    <Burst x={510} y={780} at={B.reveal + 0.15} n={50} /></AbsoluteFill>; };
const End = () => { const t = useT(); if (t < S.s6 - 0.05) return null; const l = (d: number) => ({opacity: ease(t, S.s6 + d, S.s6 + d + 0.25)});
  return <AbsoluteFill style={{background: night}}><Rays o={0.13} /><div style={{position: 'absolute', left: 0, width: 1020, top: 230, textAlign: 'center', fontSize: 220, fontWeight: 800, letterSpacing: -10, lineHeight: 1.1, color: '#fff', transform: `scale(${pop(t, S.s6 - 0.05, 8)})`}}>GetIt<span style={{color: LIME}}>.</span></div>
    <div style={{position: 'absolute', left: 90, top: 520, width: 840, boxSizing: 'border-box', background: PAPER, color: INK, padding: '22px 30px 34px', textAlign: 'center', boxShadow: '0 30px 70px rgba(0,0,0,.5)', transform: `rotate(-1.5deg) scale(${pop(t, S.s6 + 0.15, 10)})`}}><div style={{color: '#D41F35', fontSize: 46, fontWeight: 800}}>Luật của thám tử</div><div style={{fontSize: 56, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1.25}}>Chỉ tải video của bạn,<br />hoặc video được phép dùng</div></div>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 830, textAlign: 'center', color: '#fff', fontWeight: 600}}><div style={{fontSize: 48, fontWeight: 700, ...l(0.5)}}>Gói miễn phí: 20 lượt tải mỗi ngày</div><div style={{fontSize: 37, color: '#D5CCEE', marginTop: 10, ...l(0.7)}}>Một số video YouTube có thể không tải được</div><div style={{fontSize: 34, color: '#D5CCEE', marginTop: 10, ...l(0.9)}}>Giọng đọc AI làm bằng ITERA</div></div></AbsoluteFill>; };

// ---------- detective cat + captions ----------
const Cat: React.FC<{mood: number}> = ({mood}) => { const t = useT(); const bl = (t * 0.45) % 1 > 0.94 ? 0.1 : 1, look = Math.sin(t * 2) * 7; return <svg width={210} height={210} viewBox="-105 -120 210 210" style={{overflow: 'visible', transform: `rotate(${Math.sin(t * 3) * 3}deg)`}}>
  <path d="M-74 88 Q-84 30 0 34 Q84 30 74 88 Z" fill="#B98048" stroke={AMBER} strokeWidth={5} /><path d="M-70 -26 L-76 -84 L-34 -58 Q0 -68 34 -58 L76 -84 L70 -26 Q84 46 0 52 Q-84 46 -70 -26 Z" fill="#181026" stroke={AMBER} strokeWidth={6} strokeLinejoin="round" />
  {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 32} -6) scale(1 ${mood === 2 && d === 1 ? 0.12 : bl})`}><ellipse rx={mood === 1 ? 27 : 22} ry={mood === 1 ? 29 : 20} fill={LIME} /><ellipse cx={look} rx={mood === 1 ? 8 : 6} ry={mood === 1 ? 10 : 16} fill={INK} /></g>)}<path d="M-7 20 H7 L0 28 Z M0 28 Q-8 38 -18 32 M0 28 Q8 38 18 32" fill="#FF8FA0" stroke="#FF8FA0" strokeWidth={4} strokeLinecap="round" /><path d="M-52 22 L-92 14 M-52 30 L-92 36 M52 22 L92 14 M52 30 L92 36" stroke="#CFC6E8" strokeWidth={4} strokeLinecap="round" />
  <g transform={`translate(0 ${mood === 1 ? -16 : 0}) rotate(-5)`}><path d="M-52 -54 Q-50 -112 -16 -108 Q0 -98 16 -108 Q50 -112 52 -54 Z" fill="#B98048" stroke={INK} strokeWidth={6} /><path d="M-53 -68 H53 V-52 H-53 Z" fill={RED} /><ellipse cy={-50} rx={92} ry={14} fill="#B98048" stroke={INK} strokeWidth={6} /></g></svg>; };
const SAY: Record<string, string[]> = { // detective cat's aside for each caption
  s0: ['Nói nhỏ thôi', 'Ít ai để ý lắm', 'Hồi hộp ghê', 'Mở ra xem gì nào'], s1: ['Vào việc!', 'Có gì đó mờ ám', 'Dấu chân ở đây', 'Bắt được rồi!', 'Chìa khóa đây mà!'], s2: ['Đánh hơi tiếp', 'Meo theo mình', 'Tra vào ổ nè', 'Bấm nhẹ, tim đập mạnh'],
  s3: ['Ai gõ đó trời?', 'Run mà vẫn bấm', 'Sắp lộ diện rồi'], s4: ['Còn một ổ khóa', 'Nghi phạm đây rồi', 'Theo dấu mũi tên', 'Khóa cuối bung!'], s5: ['Nín thở nha...', 'Phá án thành công!', 'Khỏi tốn hạt nào'], s6: ['Thám tử nghiêm túc', 'Xin phép đàng hoàng', 'Lưu lẹ lẹ', 'Meo, hẹn vụ sau!'],
};
const CUES = order.flatMap((k) => D[k].cues.map((c, i) => ({k, c, s: S[k] + c.s, say: SAY[k][i]})));
const Lower = () => { const t = useT(); const v = CUES.filter((x) => t >= x.s - (x === CUES[0] ? 1 : 0)).pop(); if (!v) return null; const {k, c} = v; const words = D[k].words.filter((w) => w.s >= c.s - 0.02 && w.s < c.e - 0.02); const u = t - v.s; const mood = k === 's3' || (k === 's5' && t < B.reveal) ? 1 : k === 's6' ? 2 : 0;
  return <><div style={{position: 'absolute', left: 0, top: 1130, width: 1080, height: 420, background: `linear-gradient(transparent, rgba(11,7,24,.82) 45%, transparent)`}} />
    <div style={{position: 'absolute', left: 50, top: 1100 - Math.abs(Math.sin(Math.min(u, 0.35) / 0.35 * Math.PI)) * 34}}><Cat mood={mood} /></div>
    <div style={{position: 'absolute', left: 275, top: 1176, background: '#fff', color: INK, border: `7px solid ${INK}`, borderRadius: 36, padding: '4px 30px 14px', fontSize: 46, fontWeight: 800, letterSpacing: -1.3, whiteSpace: 'nowrap', transformOrigin: '0 60%', transform: `scale(${v === CUES[0] ? 1 : pop(t, v.s, 8)}) rotate(-1.5deg)`}}>{v.say}</div>
    <div style={{position: 'absolute', left: 50, width: 920, top: 1318, textAlign: 'center', textWrap: 'balance', fontSize: 74, fontWeight: 800, letterSpacing: -2, lineHeight: 1.18, WebkitTextStroke: `18px ${INK}`, paintOrder: 'stroke fill'}}>{words.map((w, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + w.s ? AMBER : '#fff'}}>{w.t}</span>{' '}</React.Fragment>)}</div></>; };

export const YouTubeMystery = () => <AbsoluteFill style={{fontFamily: T.sans, background: INK}}>
  <Hook /><Wall /><Header /><Key /><Reveal /><End /><Lower />
  <Audio src={file('mystery.wav')} volume={(n) => 0.2 * interpolate(n / FPS, [total - 0.9, total], [1, 0], cl)} />
  {order.map((k) => <Sfx key={k} src={`getit_yt/${k}.wav`} t={S[k]} v={1} />)}
  {[...CARDS.map((c) => c.tap.at), B.copy + 0.14].map((s) => <Sfx key={s} src="fx/pop.wav" t={s} v={0.36} />)}
  {[S.s1 - 0.35, ...CARDS.filter((c) => !c.at).slice(1).map((c) => c.from - 0.1)].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s} v={0.2} />)}
  {[...DONE, B.paste + 0.38, ...[0, 1, 2].map((i) => S.s5 + 0.45 + i * 0.36)].map((s) => <Sfx key={s} src="getit_yt/clank.wav" t={s} v={0.16} />)}
  {[B.door + 0.45, B.knock - 0.05].map((s) => <Sfx key={s} src="getit_yt/knock.wav" t={s} v={0.45} />)}<Sfx src="getit_yt/creak.wav" t={B.reveal - 0.35} v={0.16} />{[B.reveal + 0.1, S.s6 - 0.05].map((s) => <Sfx key={s} src="fx/impact.wav" t={s} v={0.34} />)}
</AbsoluteFill>;
