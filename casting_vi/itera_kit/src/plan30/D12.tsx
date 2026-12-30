/** Day 12: a talking gym. The lifter, a dumbbell and a mirror bicker in three AI voices, then where the dialogue tool is. */
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {INK, Sfx, ease, pop, sh, useT} from '../LinkWorld';
import {GymToon} from '../GymToon';
import {Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, Voice} from './kit';
import raw from './d12.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.32, 2.5); const {start: S, at, total} = tl;
export const D12_DURATION = sec(total);
const YEL = '#FFD84D', TOOL = S.f - 0.2; const st = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const on = (t: number, ...k: string[]) => k.some((q) => t > S[q] - 0.05 && t < S[q] + D[q].dur);
const Face: React.FC<{x: number; y: number; k?: number; talk: boolean; brow?: number}> = ({x, y, k = 1, talk, brow = 0}) => { const t = useT(); const bl = (t * 0.37) % 1 > 0.95 ? 0.1 : 1; return <g transform={`translate(${x} ${y}) scale(${k})`}>{[-38, 38].map((e) => <g key={e}><ellipse cx={e} cy={0} rx={25} ry={29 * bl} fill="#fff" {...st} strokeWidth={7} /><circle cx={e + 5} cy={3} r={11 * bl} fill={INK} /><path d={`M${e - 26} ${-42 + (e < 0 ? -brow : brow)} L${e + 26} ${-42 + (e < 0 ? brow : -brow)}`} {...st} /></g>)}<ellipse cx={0} cy={54} rx={27} ry={talk ? 7 + 17 * Math.abs(Math.sin(t * 17)) : 5} fill="#8E1F3C" {...st} strokeWidth={7} /></g>; };
const Bell: React.FC<{talk: boolean}> = ({talk}) => { const t = useT(); return <svg viewBox="0 0 360 330" width="100%" height="100%"><g transform={`translate(180 ${165 + (talk ? -Math.abs(Math.sin(t * 9)) * 22 : 0)}) rotate(${talk ? Math.sin(t * 9) * 7 : 0})`}><rect x={-168} y={-46} width={30} height={92} rx={12} fill={YEL} {...st} /><rect x={138} y={-46} width={30} height={92} rx={12} fill={YEL} {...st} /><rect x={-140} y={-16} width={280} height={32} fill="#8FA3B8" {...st} /><rect x={-112} y={-112} width={224} height={224} rx={62} fill="#FF4D5E" {...st} /><Face x={0} y={-22} talk={talk} brow={9} /></g></svg>; };
const Mirror: React.FC<{talk: boolean}> = ({talk}) => { const t = useT(); return <svg viewBox="0 0 360 390" width="100%" height="100%"><g transform={`translate(180 195) rotate(${talk ? Math.sin(t * 8) * 5 : 0})`}><rect x={-128} y={-176} width={256} height={352} rx={92} fill="#FFB03D" {...st} /><rect x={-98} y={-146} width={196} height={292} rx={70} fill="#BFEAFF" {...st} /><path d="M-70 60 L40 -120 M-40 100 L70 -80" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.65} /><Face x={0} y={-22} talk={talk} brow={-7} /></g></svg>; };
const Panel: React.FC<{x: number; y: number; w: number; h: number; bg: string; live: boolean; name: string; children: React.ReactNode; from?: number}> = ({x, y, w, h, bg, live, name, children, from = -1}) => { const t = useT(); return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${(from < 0 ? 1 : pop(t, from, 9)) * (live ? 1.03 : 0.98)})`, zIndex: live ? 2 : 1, opacity: live ? 1 : 0.78}}><div style={{position: 'absolute', inset: 0, borderRadius: 48, overflow: 'hidden', background: bg, border: `10px solid ${live ? YEL : INK}`, boxSizing: 'border-box', boxShadow: sh(10)}}>{children}</div><div style={{position: 'absolute', left: 20, bottom: -14, background: live ? YEL : '#fff', color: INK, border: `7px solid ${INK}`, borderRadius: 28, padding: '0 20px 8px', fontSize: 42, fontWeight: 800, letterSpacing: -1.4}}>{name}</div></div>; };
const Trio = () => { const t = useT(); const e = t > S.e - 0.2; const a = on(t, 'a', 'c'), b = on(t, 'b'), d = on(t, 'd'); const n = [at('e', 'ba nhân'), at('e', 'ba giọng'), at('e', 'một người')];
  return <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 800px, #3FC1B0, #14536B 1150px)'}}><Rays c="#fff" o={0.1} />
    <div style={{position: 'absolute', left: 0, width: 1020, top: 170, textAlign: 'center', fontWeight: 800, letterSpacing: -4, lineHeight: 1.1, color: '#fff', whiteSpace: 'nowrap', WebkitTextStroke: `18px ${INK}`, paintOrder: 'stroke fill'}}><div style={{fontSize: 84}}>{e ? '3 nhân vật, 3 giọng' : 'Tập 3 ngày rồi,'}</div><div style={{fontSize: 108, color: YEL, transform: `scale(${e ? pop(t, n[2], 9) : 1})`}}>{e ? '1 người làm!' : 'sao chưa 6 múi?'}</div></div>
    <Panel x={60} y={440} w={490} h={840} bg="#2E6F7E" live={e || a} name={e ? '🎙️ Giọng 1' : 'Người tập'}><div style={{position: 'absolute', left: -10, top: -14, width: 490}}><GymToon tired={t < S.c} /></div></Panel>
    <Panel x={585} y={440} w={375} h={400} bg="#6C4BD8" live={e || d} name={e ? '🎙️ Giọng 3' : 'Tấm gương'}>{t > S.d - 0.4 || t < S.a + 0.1 || e ? <Mirror talk={d} /> : <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 170}}>🪞</div>}</Panel>
    <Panel x={585} y={880} w={375} h={400} bg="#2454C7" live={e || b} name={e ? '🎙️ Giọng 2' : 'Quả tạ'}><Bell talk={b} /></Panel>
    {t > at('b', 'trà sữa') && t < S.c && <div style={{position: 'absolute', left: 390, top: 800, fontSize: 190, lineHeight: 1, zIndex: 3, transform: `scale(${pop(t, at('b', 'trà sữa'), 7)}) rotate(${Math.sin(t * 9) * 12}deg)`}}>🧋</div>}
    {t > S.c && t < S.c + 1.7 && <div style={{position: 'absolute', left: 330, top: 470, zIndex: 3, background: '#fff', color: INK, border: `9px solid ${INK}`, borderRadius: 34, padding: '0 26px 12px', fontSize: 84, fontWeight: 800, transform: `scale(${pop(t, S.c, 6)}) rotate(8deg)`}}>ỦA?!</div>}
    {t > at('d', 'trốn tập') && t < S.e - 0.2 && <div style={{position: 'absolute', left: 90, top: 560, zIndex: 3, background: '#FF4D5E', color: '#fff', border: `9px solid ${INK}`, borderRadius: 34, padding: '0 28px 14px', fontSize: 80, fontWeight: 800, letterSpacing: -2.6, whiteSpace: 'nowrap', transform: `scale(${pop(t, at('d', 'trốn tập'), 6)}) rotate(-8deg)`}}>Trốn tập! 🏃</div>}
  </AbsoluteFill>; };
const Story = () => useT() > TOOL + 0.22 ? null : <Trio />;
const SC: Scene[] = [
  {from: TOOL, img: 'menu', part: 1, title: 'Mở mục Hội thoại', top: 480, hits: [[at('f', 'hội thoại'), 26, 717, 547, 78]]},
  {from: S.f + D.f.dur + 0.1, img: 'dialogue', part: 1, title: 'Mỗi dòng một giọng', top: 330, hits: [[S.f + D.f.dur + 0.5, 44, 396, 812, 104, 1]]},
];
const Tool = () => { const t = useT(); return t < TOOL ? null : <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 800px, #14536B, #0A0A0E 1150px)', zIndex: 5, opacity: ease(t, TOOL, TOOL + 0.2, Easing.linear)}}>{SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={total + 1} dir="itera_tools" />)}<Head scenes={SC} end={total + 1} steps={['Hội thoại trong ITERA']} /></AbsoluteFill>; };
export const D12 = () => <AbsoluteFill style={{fontFamily: T.sans, background: INK}}><Story /><Tool /><AbsoluteFill style={{zIndex: 6}}><Captions D={D} tl={tl} stroke={INK} alt={['b', 'd']} altC="#8FE3FF" /><Tail /></AbsoluteFill>
  <Bed v={0.06} total={total} /><Voice dir="d12" tl={tl} />{[S.b, S.d, S.e, TOOL].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.15} v={0.18} />)}{[at('b', 'trà sữa'), S.c, at('d', 'trốn tập'), at('f', 'hội thoại') + 0.12].map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.35} />)}
</AbsoluteFill>;
const Tail = () => { const t = useT(); return t < TOOL ? null : <AiLine y={1500} c="#C9D6E6" />; };
