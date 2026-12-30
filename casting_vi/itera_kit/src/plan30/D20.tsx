/** Day 20: a foreign clip turned Vietnamese, then the dubbing steps. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, Chat, Cues, DARK, Full, GOLD, Person, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d20.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.3, 1.8); const {start: S, at, total} = tl; const dur = (k: string) => S[k] + D[k].dur;
export const D20_DURATION = sec(total);
const TOOL = S.g10 - 0.25, END = S.z - 0.2;
const SC: Scene[] = [
  {from: TOOL, img: 'menu', part: 1, title: 'Mở mục Lồng tiếng', top: 480, hits: [[at('g10', 'chọn lồng') + 0.35, 26, 974, 547, 78]]},
  {from: S.g11 - 0.15, img: 'dub', part: 1, title: 'Tải video lên', top: 200, hits: [[at('g11', 'tải file'), 354, 604, 215, 84]], chips: [{t: 'MP4, MOV, MP3... tối đa 1 GB', at: at('g11', 'video'), x: 70, y: 1110, w: 880, c: GOLD}]},
  {from: S.g12 - 0.15, img: 'dub', part: 2, title: 'Chọn ngôn ngữ', top: 1040, hits: [[at('g12', 'cài đặt'), 18, 1692, 202, 80]], chips: [{t: 'Ngôn ngữ gốc', at: at('g12', 'ngôn ngữ gốc'), x: 190, y: 560, w: 640}, {t: 'Ngôn ngữ muốn lồng', at: at('g12', 'ngôn ngữ muốn'), x: 150, y: 705, w: 720, c: GOLD}, {t: 'Số người nói', at: at('g12', 'số người'), x: 190, y: 850, w: 640}]},
  {from: S.g13 - 0.15, img: 'dub', part: 3, title: 'Xem chi phí trước', top: 200, hits: [[at('g13', 'chi phí'), 120, 718, 682, 80, 1]], chips: [{t: '3.000 credit / phút', at: at('g13', '3000'), x: 190, y: 1110, w: 640, c: GOLD}]},
  {from: at('g13', 'rồi bấm') - 0.15, img: 'dub', part: 3, title: 'Tạo lồng tiếng', top: 1040, hits: [[at('g13', 'tạo lồng'), 637, 1687, 268, 86]]},
];
const TV: React.FC<{vi: boolean}> = ({vi}) => { const t = useT(); const TXT = vi ? ['Xin chào', 'mọi người!'] : ['Hello', 'everyone!']; return <Full><rect x={90} y={470} width={840} height={620} rx={60} fill="#2A2140" {...line} /><rect x={130} y={510} width={760} height={510} rx={34} fill={vi ? '#FFB03D' : '#7FC8FF'} {...line} /><Person x={510} y={1016} k={0.92} shirt={vi ? '#E8362F' : '#3A5BD9'} cut="bun" talk mood="happy" /><path d="M380 1090 L330 1180 M640 1090 L690 1180" {...line} strokeWidth={26} />{TXT.map((w, i) => <text key={w} x={[290, 742][i]} y={[620, 660][i]} textAnchor="middle" fontSize={[82, 72][i]} fontWeight={800} letterSpacing={-3} fill="#fff" stroke={DARK} strokeWidth={16} paintOrder="stroke" transform={`rotate(${[-8, 7][i]} ${[290, 742][i]} 640) `}>{w}</text>)}</Full>; };
export const D20 = () => { const t = useT(); const sw = at('h', 'tiếng việt') + 0.1; return <AbsoluteFill style={{fontFamily: T.sans, background: 'radial-gradient(circle at 510px 800px, #43181D, #0A0A0E 1150px)'}}>
  {t < TOOL + 0.4 && <AbsoluteFill style={{background: t > sw ? 'radial-gradient(circle at 510px 800px, #FF6B4A, #8E1436 1150px)' : 'radial-gradient(circle at 510px 800px, #5C7BE8, #1D2466 1150px)', transform: `translateX(${-1080 * ease(t, TOOL, TOOL + 0.35)}px)`}}><Rays c="#fff" o={0.13} /><Title a="Video tiếng nước ngoài" b={t > sw ? 'nói tiếng Việt!' : 'nghe sao đây?'} /><div style={{position: 'absolute', inset: 0, transform: `scale(${t > sw ? 0.94 + 0.06 * pop(t, sw, 7) : 1})`, transformOrigin: '510px 800px'}}><TV vi={t > sw} /></div><Burst x={510} y={780} at={sw} /></AbsoluteFill>}
  {SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={END} />)}<Head scenes={SC} end={END} steps={['Tải lên', 'Ngôn ngữ', 'Tạo']} />
  <Slide from={END} bg="radial-gradient(circle at 510px 800px, #7A5CFF, #2E1A78 1150px)"><Rays c="#fff" o={0.1} /><Title a="Lồng tiếng video" b="đúng quyền nha!" from={END + 0.1} />{[['✅', 'Video của mình', at('z', 'video của')], ['🤝', 'Video được phép dùng', at('z', 'được phép')]].map(([e, l, a], i) => <div key={i} style={{position: 'absolute', left: 90, top: 500 + i * 220, width: 840, height: 180, boxSizing: 'border-box', borderRadius: 50, background: i ? GOLD : '#fff', color: DARK, border: `9px solid ${DARK}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px 6px', fontSize: 56, fontWeight: 800, letterSpacing: -2, whiteSpace: 'nowrap', transform: `scale(${pop(t, a as number, 10)})`}}><span style={{fontSize: 90}}>{e}</span>{l}</div>)}<Mic x={510} y={1235} k={0.5} mood="happy" /><AiLine y={1262} /></Slide>
  <Captions D={D} tl={tl} stroke={DARK} /><Bed v={0.065} total={total} /><Voice dir="d20" tl={tl} />
  {[sw, TOOL, END].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.05} v={0.2} />)}{[at('g10', 'chọn lồng') + 0.47, at('g11', 'tải file') + 0.12, at('g12', 'cài đặt') + 0.12, at('g13', '3000'), at('g13', 'tạo lồng') + 0.12, at('z', 'video của'), at('z', 'được phép')].map((x) => <Sfx key={x} src="fx/pop.wav" t={x} v={0.28} />)}</AbsoluteFill>; };
