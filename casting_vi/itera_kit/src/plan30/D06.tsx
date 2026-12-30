/** Day 6: the same sentence in an ElevenLabs and a MiniMax voice, the viewer picks; then how to choose a voice (screens from the long guide). */
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic} from '../IteraNight';
import {Head, Scene, Shot, YEL} from '../IteraGuide';
import {AiLine, Bed, Captions, Voice} from './kit';
import raw from './d06.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.35, 1.7); const {start: S, at, total} = tl;
export const D06_DURATION = sec(total);
const BG = '#0A0A0E', BLUE = '#5AC8FF', END = S.z - 0.25;
const SC: Scene[] = [
  {from: S.g1 - 0.2, img: 'editor', part: 1, title: 'Bấm Cài đặt', top: 1040, hits: [[at('g1', 'cài đặt'), 470, 1593, 435, 76]]},
  {from: at('g1', 'là thấy') - 0.1, img: 'eleven', part: 1, title: 'Chọn nguồn giọng', top: 330, hits: [[at('g1', 'nhà cung'), 28, 492, 868, 100, 1], [at('g2', 'elevenlabs'), 34, 501, 274, 81], [at('g3', 'bấm qua'), 325, 501, 273, 81]]},
  {from: at('g3', 'chỉnh được') - 0.15, img: 'minimax', part: 1, title: 'Chỉnh giọng MiniMax', top: 880, hits: [[at('g3', 'tốc độ'), 28, 1200, 868, 148, 1], [at('g3', 'cao độ'), 28, 1374, 868, 148, 1], [at('g3', 'âm lượng'), 28, 1548, 868, 148, 1]]},
  {from: S.g4 - 0.15, img: 'minimax', part: 2, title: 'Chọn giọng nói', top: 480, hits: [[at('g4', 'ô chọn'), 34, 678, 854, 88], [at('g4', 'ngôn ngữ'), 34, 1093, 854, 77]]},
  {from: S.g5 - 0.15, img: 'eleven', part: 3, title: 'Giọng cộng đồng', top: 330, hits: [[at('g5', 'giọng cộng'), 26, 770, 330, 56]], chips: [{t: '🔍 Gõ tên giọng cần tìm', at: at('g5', 'gõ tên'), x: 150, y: 1010, w: 720, c: YEL}]},
];
const Duel: React.FC<{names: number; vote?: boolean; from: number}> = ({names, vote, from}) => { const t = useT(); return <>{[['1', 'ElevenLabs', YEL, 'el', 'giọng 1'], ['2', 'MiniMax', BLUE, 'mm', 'giọng 2']].map(([n, name, c, k, ph], i) => { const on = vote ? Math.floor(Math.max(0, t - S.z) / 0.5) % 2 === i : t >= S[k] - 0.1 && t < S[k] + D[k].dur; const shown = vote || t > at('b', ph); const dim = !vote && t > S.el - 0.1 && t < S.b - 0.1 && !on;
  return <div key={n} style={{position: 'absolute', left: 60 + i * 460, top: 480, width: 440, height: 740, borderRadius: 60, background: '#1B1B22', border: `8px solid ${on ? c : '#3A3A46'}`, boxSizing: 'border-box', opacity: dim ? 0.45 : 1, overflow: 'hidden', transform: `scale(${(from < 0 ? 1 : pop(t, from + i * 0.12, 11)) * (on ? 1.02 : 0.97)})`}}>
    <div style={{textAlign: 'center', fontSize: 190, fontWeight: 800, letterSpacing: -8, lineHeight: 1.15, color: c}}>{n}</div><div style={{position: 'absolute', inset: 0, filter: i ? 'hue-rotate(200deg)' : undefined}}><Mic x={212} y={510} k={0.58} mood={on ? 'groove' : 'happy'} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, height: 120, display: 'grid', placeItems: 'center'}}>{shown && names ? <div style={{background: c, color: BG, borderRadius: 40, padding: '6px 28px 14px', fontSize: 52, fontWeight: 800, letterSpacing: -1.8, transform: `scale(${vote ? 1 : pop(t, at('b', ph), 8)})`}}>{name}</div> : <div style={{display: 'flex', gap: 9, alignItems: 'center', height: 110}}>{Array.from({length: 17}, (_, j) => <div key={j} style={{width: 11, borderRadius: 6, background: c, height: on ? 16 + 84 * Math.abs(Math.sin(t * 9 + j * 1.3) * Math.cos(t * 5.3 + j * 0.6)) : 14}} />)}</div>}</div></div>; })}</>; };
const title = (a: string, b: string) => <div style={{position: 'absolute', left: 0, width: 1020, top: 190, textAlign: 'center', fontWeight: 800, letterSpacing: -4, lineHeight: 1.12, color: '#fff', whiteSpace: 'nowrap'}}><div style={{fontSize: 88}}>{a}</div><div style={{fontSize: 112, color: YEL}}>{b}</div></div>;
const Hook = () => { const t = useT(); const out = ease(t, S.g1 - 0.2, S.g1 + 0.15, Easing.in(Easing.cubic)); return out >= 1 ? null : <AbsoluteFill style={{transform: `translateX(${-out * 1080}px)`}}>{title('Cùng một câu,', 'giọng 1 hay 2?')}<Duel names={1} from={-1} /></AbsoluteFill>; };
const End = () => { const t = useT(); return t < END ? null : <AbsoluteFill style={{transform: `translateX(${(1 - ease(t, END, END + 0.35, Easing.out(Easing.cubic))) * 1080}px)`}}>{title('Bạn chọn', 'giọng nào?')}<Duel names={1} vote from={END} /><AiLine y={1262} c="#B9B9C6" /></AbsoluteFill>; };
export const D06 = () => <AbsoluteFill style={{fontFamily: T.sans, background: `radial-gradient(circle at 510px 800px, #3A1A22, ${BG} 1150px)`}}><Hook />{SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={END} />)}<Head scenes={SC} end={END} steps={['Nguồn', 'Giọng', 'Cộng đồng']} /><End />
  <Captions D={D} tl={tl} alt={['el', 'mm']} /><Bed v={0.065} total={total} duck={(x) => x > S.el - 0.1 && x < S.b - 0.1} /><Voice dir="d06" tl={tl} />
  {[S.g1, S.g4, S.g5, S.z].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.2} v={0.2} />)}{[S.el, S.mm, at('b', 'giọng 1'), at('b', 'giọng 2'), ...SC.flatMap((s) => s.hits.filter((q) => !q[5]).map((q) => q[0] + 0.12))].map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.28} />)}
</AbsoluteFill>;
