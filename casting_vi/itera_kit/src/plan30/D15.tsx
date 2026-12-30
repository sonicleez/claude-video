/** Day 15: a couple's funny dialogue, then how one person writes both voices. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, Chat, Cues, DARK, Full, GOLD, Person, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d15.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.3, 1.7); const {start: S, at, total} = tl; const dur = (k: string) => S[k] + D[k].dur;
export const D15_DURATION = sec(total);
const TOOL = S.a0 - 0.25, END = S.z - 0.2; const PLAY = [488, 1773, 417, 86], SET = [172, 1775, 206, 80];
const SC: Scene[] = [
  {from: TOOL, img: 'menu', part: 1, title: 'Mở mục Hội thoại', top: 480, hits: [[at('a0', 'chọn hội') + 0.3, 26, 717, 547, 78]]},
  {from: S.a1 - 0.15, img: 'dialogue', part: 1, title: 'Viết lời thoại', top: 330, hits: [[at('a1', 'tên nhân'), 44, 396, 152, 52, 1], [at('a1', 'lời thoại'), 44, 396, 812, 104, 1]], chips: [{t: 'Tên: lời thoại', at: at('a1', 'hai chấm'), x: 230, y: 960, w: 560, c: GOLD}]},
  {from: S.a2 - 0.15, img: 'dialogue', part: 2, title: 'Chọn giọng', top: 1100, hits: [[at('a2', 'cài đặt'), ...SET], [at('a2', 'tạo giọng'), ...PLAY]], chips: [{t: '👨 Speaker 1: giọng nam', at: at('a2', 'chọn giọng'), x: 130, y: 560, w: 760}, {t: '👩 Speaker 2: giọng nữ', at: at('a2', 'từng người'), x: 130, y: 705, w: 760, c: GOLD}]},
];
export const D15 = () => { const t = useT(); return <AbsoluteFill style={{fontFamily: T.sans, background: 'radial-gradient(circle at 510px 800px, #43181D, #0A0A0E 1150px)'}}>
  {t < TOOL + 0.4 && <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 800px, #FF9A3D, #C2321F 1150px)', transform: `translateX(${-1080 * ease(t, TOOL, TOOL + 0.35)}px)`}}><Rays c="#fff" o={0.14} /><Title a="Em ơi, cơm" b="chín chưa? 🍚" /><Chat D={D} tl={tl} b={1e9} lines={[{k: 'd1', who: '👨', name: 'Chồng'}, {k: 'd2', who: '👩', name: 'Vợ', right: true}, {k: 'd3', who: '👨', name: 'Chồng'}, {k: 'd4', who: '👩', name: 'Vợ', right: true}]} /></AbsoluteFill>}
  {SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={END} dir="itera_tools" />)}<Head scenes={SC} end={END} steps={['Viết lời', 'Chọn giọng']} />
  <Slide from={END} bg="radial-gradient(circle at 510px 800px, #7A5CFF, #2E1A78 1150px)"><Rays c="#fff" o={0.1} /><Title a="1 người viết" b="2 giọng đọc!" from={END + 0.1} /><Full><Person x={270} y={1180} k={1.15} shirt="#3E8BFF" mood={t > at('z', 'cãi nhau') ? 'shock' : 'happy'} look={1} /><Person x={750} y={1180} k={1.15} shirt="#FF5D73" cut="long" mood={t > at('z', 'cãi nhau') ? 'angry' : 'happy'} look={-1} /><rect y={1212} width={1080} height={16} fill={DARK} /></Full>{['🧦', '💸', '📱'].map((e, i) => t > at('z', 'cãi nhau') + i * 0.18 && <div key={e} style={{position: 'absolute', left: 300 + i * 150, top: 480 + (i % 2) * -40, fontSize: 116, lineHeight: 1.1, transform: `scale(${pop(t, at('z', 'cãi nhau') + i * 0.18, 7)}) rotate(${Math.sin(t * 7 + i) * 12}deg)`}}>{e}</div>)}<AiLine y={1240} /></Slide>
  <Captions D={D} tl={tl} stroke={DARK} hide={(k) => /^d/.test(k)} /><Bed v={0.065} total={total} duck={(x) => x < TOOL} /><Voice dir="d15" tl={tl} />
  {[TOOL, S.a2, END].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.05} v={0.2} />)}{[S.d2, S.d3, S.d4, at('a0', 'chọn hội') + 0.42, at('a1', 'hai chấm'), at('a2', 'tạo giọng') + 0.12, at('z', 'cãi nhau')].map((q) => <Sfx key={q} src="fx/pop.wav" t={q - 0.05} v={0.28} />)}</AbsoluteFill>; };
