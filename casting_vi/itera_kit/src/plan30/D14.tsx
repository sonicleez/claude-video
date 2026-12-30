/** Day 14: old clip, new voice. GetIt -> ITERA -> CapCut in three steps on real screens (d14/prep.sh collects them). */
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Sfx, ease, pop, useT} from '../LinkWorld';
import {GymToon} from '../GymToon';
import {Head, List, Scene, Shot, YEL} from '../IteraGuide';
import {AiLine, Bed, Captions, Voice} from './kit';
import raw from './d14.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.4, 1.8); const {start: S, at, total} = tl;
export const D14_DURATION = sec(total);
const BG = '#0A0A0E', GO = S.demo - 0.25, END = S.e - 0.25, LIME = '#D8FF5A';
const SC: Scene[] = [
  {from: S.b - 0.2, img: 'share', part: 1, title: 'Chép link clip', top: 1090, hits: [[at('b', 'chép link') + 0.4, 176, 1530, 116, 116]]},
  {from: at('b', 'dán vào') - 0.2, img: 'home', part: 1, title: 'Dán vào GetIt', top: 860, hits: [[at('b', 'getit') - 0.1, 712, 1108, 126, 84]]},
  {from: at('b', 'rồi tải') - 0.15, img: 'ready', part: 1, title: 'Tải clip về', top: 520, hits: [[at('b', 'tải về'), 64, 766, 794, 104]]},
  {from: S.c - 0.2, img: 'editor', part: 2, title: 'Dán lời vào ITERA', top: 130, hits: [[at('c', 'dán lời') + 0.2, 14, 360, 860, 235, 1]]},
  {from: at('c', 'tạo giọng') - 0.15, img: 'editor', part: 2, title: 'Tạo giọng nói', top: 1077, hits: [[at('c', 'giọng nói'), 486, 1772, 420, 88]]},
  {from: at('c', 'rồi tải') - 0.15, img: 'history', part: 2, title: 'Tải giọng về', top: 290, hits: [[at('c', 'tải về'), 448, 893, 400, 70]]},
  {from: S.d - 0.2, img: 'timeline_toon', part: 3, title: 'Bỏ clip vào CapCut', top: 1077, hits: [[at('d', 'clip vào'), 860, 1375, 74, 74]]},
  {from: at('d', 'thêm giọng') - 0.15, img: 'timeline_toon', part: 3, title: 'Thêm giọng vào', top: 1077, hits: [[at('d', 'âm thanh') - 0.2, 140, 1805, 110, 100]]},
];
const Phone: React.FC<{x: number; y: number; w: number; off: number; c: string; tired?: boolean}> = ({x, y, w, off, c, tired}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 1.775, borderRadius: 50, overflow: 'hidden', background: BG, boxShadow: `0 0 0 9px ${c}, 0 30px 80px rgba(0,0,0,0.7)`, filter: `grayscale(${off}) brightness(${1 - 0.45 * off})`}}><GymToon tired={tired} shine={0} /></div>;
const title = (a: string, b: string, s = 104) => <div style={{position: 'absolute', left: 0, width: 1020, top: 170, textAlign: 'center', fontWeight: 800, letterSpacing: -4, lineHeight: 1.12, color: '#fff', whiteSpace: 'nowrap'}}><div style={{fontSize: 86}}>{a}</div><div style={{fontSize: s, color: YEL}}>{b}</div></div>;
const Hook = () => { const t = useT(); const out = ease(t, S.b - 0.2, S.b + 0.15, Easing.in(Easing.cubic)); if (out >= 1) return null; const w = at('a', 'cho nó'); const off = 1 - ease(t, w, w + 0.35); return <AbsoluteFill style={{transform: `translateX(${-out * 1080}px)`}}>{title('Clip cũ,', 'giọng mới!', 124)}<Phone x={260} y={450} w={470} off={off} c={off > 0.5 ? '#55555F' : YEL} />
  {off > 0.5 ? [0, 0.33, 0.66].map((o) => { const u = (t * 0.45 + o) % 1; return <div key={o} style={{position: 'absolute', left: 650 + u * 150, top: 620 - u * 180, fontSize: 80 + u * 70, fontWeight: 800, color: '#fff', opacity: Math.sin(u * Math.PI)}}>z</div>; }) : <div style={{position: 'absolute', left: 590, top: 500, background: '#fff', color: BG, borderRadius: '44px 44px 44px 10px', padding: '6px 34px 20px', fontSize: 84, fontWeight: 800, letterSpacing: -3, whiteSpace: 'nowrap', transform: `scale(${pop(t, w + 0.1, 7)}) rotate(5deg)`}}>A lô! 🗣️</div>}</AbsoluteFill>; };
const Play = () => { const t = useT(); if (t < GO || t > END + 0.4) return null; const x = (1 - ease(t, GO, GO + 0.35, Easing.out(Easing.cubic))) * 1080 - ease(t, END, END + 0.35, Easing.out(Easing.cubic)) * 1080; const live = t > S.demo && t < S.demo + D.demo.dur; return <AbsoluteFill style={{transform: `translateX(${x}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 190, textAlign: 'center', fontSize: 92, fontWeight: 800, letterSpacing: -3.6, color: YEL}}>🔊 Nghe thử nè!</div><Phone x={250} y={340} w={490} off={0} c={LIME} tired />
  <div style={{position: 'absolute', left: 130, top: 1195, width: 760, height: 110, borderRadius: 34, background: '#24301A', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', boxSizing: 'border-box'}}>{Array.from({length: 40}, (_, i) => <div key={i} style={{width: 9, borderRadius: 5, background: LIME, height: 16 + 70 * Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.7 + (live ? t * 7 : 0)))}} />)}</div></AbsoluteFill>; };
const CARDS = [['⬇️', 'GetIt', 'Tải clip của mình về'], ['🎙️', 'ITERA', 'Tạo giọng đọc'], ['🎬', 'CapCut', 'Ghép giọng vào clip']];
const End = () => { const t = useT(); if (t < END) return null; return <AbsoluteFill style={{transform: `translateX(${(1 - ease(t, END, END + 0.35, Easing.out(Easing.cubic))) * 1080}px)`}}>{title('Clip cũ mà', 'nghe như mới!')}<List cards={CARDS} times={[0, 1, 2].map((i) => S.e + i * 0.15)} y={530} /><div style={{position: 'absolute', left: 0, width: 1020, top: 1140, textAlign: 'center', fontSize: 34, fontWeight: 600, lineHeight: 1.4, color: '#B9B9C6'}}>Chỉ tải clip của bạn hoặc được phép dùng<br />Giọng đọc AI làm bằng ITERA</div></AbsoluteFill>; };
export const D14 = () => <AbsoluteFill style={{fontFamily: T.sans, background: `radial-gradient(circle at 510px 800px, #2B3A17, ${BG} 1150px)`}}><Hook />{SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={GO} dir="plan30/d14" />)}<Head scenes={SC} end={GO} steps={['GetIt', 'ITERA', 'CapCut']} /><Play /><End />
  <Captions D={D} tl={tl} alt={['demo']} altC={LIME} /><Bed v={0.065} total={total} duck={(x) => x > GO && x < END} /><Voice dir="d14" tl={tl} />
  {[S.b, S.c, S.d, S.demo, S.e].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.2} v={0.2} />)}{[at('a', 'cho nó'), ...SC.flatMap((s) => s.hits.filter((q) => !q[5]).map((q) => q[0] + 0.12))].map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.28} />)}
</AbsoluteFill>;
