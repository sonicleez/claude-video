/** Day 28: last-minute Tet order. Customer and shop owner in two AI voices, delivery box on foot. */
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import {FPS, T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, DARK, Full, GOLD, Person, PMood, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d28.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.26, 1.8); const {start: S, at, total} = tl;
export const D28_DURATION = sec(total);
const TOOL = S.e - 0.2, END = at('e', 'shop nào') - 0.15;
const SC: Scene[] = [{from: TOOL, img: 'dialogue', part: 1, title: 'Viết chữ, có giọng', top: 330, hits: [[TOOL + 0.5, 44, 396, 812, 104, 1]]}];
const Gift: React.FC<{x: number; y: number; k?: number; run?: boolean}> = ({x, y, k = 1, run}) => { const t = useT(); const s = Math.sin(t * 20); return <g transform={`translate(${x} ${y - (run ? Math.abs(s) * 24 : 0)}) scale(${k}) rotate(${run ? -7 : 0})`}>{run && <path d={`M-46 100 L${-46 + s * 56} 176 h-32 M46 100 L${46 - s * 56} 176 h-32`} fill="none" {...line} strokeWidth={15} />}<rect x={-120} y={-90} width={240} height={194} rx={16} fill="#E8362F" {...line} /><rect x={-24} y={-90} width={48} height={194} fill={GOLD} {...line} strokeWidth={6} /><rect x={-136} y={-128} width={272} height={58} rx={14} fill="#FF6B5E" {...line} /><path d="M0 -128 Q-90 -220 -84 -140 Q-60 -120 0 -128 Q90 -220 84 -140 Q60 -120 0 -128" fill={GOLD} {...line} />{[-62, 62].map((e) => <circle key={e} cx={e} cy={0} r={13} fill="#fff" />)}{run && <path d="M150 -30 h70 M160 20 h90 M150 66 h60" stroke="#fff" strokeWidth={12} strokeLinecap="round" />}</g>; };
const Shop = () => { const t = useT(); const run = at('d', 'em đang'), yr = at('b', 'tết năm'); const u = ease(t, run, S.e - 0.1, (x) => x);
  return <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 800px, #FFC24D, #E2572B 1150px)'}}><Rays c="#fff" o={0.14} /><Full><Petals n={12} /><path d="M-20 1186 H1100 V1940 H-20 Z" fill="#8E1F3C" {...line} />
    <Person x={205} y={1170} k={1.02} shirt="#7A5CFF" cut="bun" talk={on(D, tl, t, 'a', 'c')} mood={t > yr ? 'shock' : 'happy'} look={1} /><Person x={815} y={1170} k={1.02} shirt="#19A97B" cut="long" talk={on(D, tl, t, 'b', 'd')} mood={t > yr && t < S.c ? 'shy' : t > S.d ? 'laugh' : 'happy'} look={-1} />
    {t < run && <g transform={`translate(510 860) scale(${t < 0.2 ? 1 : 1 + 0.04 * Math.sin(t * 6)})`}><rect x={-125} y={-150} width={250} height={290} rx={26} fill="#fff" {...line} /><path d="M-125 -76 V-124 Q-125 -150 -99 -150 H99 Q125 -150 125 -124 V-76 Z" fill="#E8362F" {...line} /><text y={-92} textAnchor="middle" fontSize={44} fontWeight={800} fill="#fff">TẾT</text><text y={52} textAnchor="middle" fontSize={t > yr ? 96 : 130} fontWeight={800} letterSpacing={-5} fill={DARK}>{t > yr ? '2028' : '29'}</text><text y={112} textAnchor="middle" fontSize={t > yr ? 62 : 35} fontWeight={700} fill="#E8362F">{t > yr ? '???' : 'tháng Chạp'}</text></g>}
    <Gift x={t < run ? 510 : 1100 - 1000 * u} y={1110} k={t < run ? 0.62 : 1.2} run={t > run} /></Full>
    <Title a={t > run ? 'Ship hỏa tốc' : t > yr ? 'Tết năm nay' : 'Shop ơi, giờ này'} b={t > run ? 'bằng hai chân! 🏃' : t > yr ? 'hay năm sau? 😅' : 'kịp Tết không?'} from={t > run ? run : t > yr ? yr : -1} />{t < yr && <><Tag x={70} y={470} from={-1} rot={-4} size={46}>Khách</Tag></>}{t < yr && <Tag x={790} y={470} from={-1} rot={4} size={46} bg={GOLD}>Shop</Tag>}</AbsoluteFill>; };
export const D28 = () => { const t = useT(); return <AbsoluteFill style={{fontFamily: T.sans, background: '#0A0A0E'}}>{t < TOOL + 0.4 && <Shop />}
  <Slide from={TOOL} to={END} bg="radial-gradient(circle at 510px 800px, #43181D, #0A0A0E 1150px)"><Shot i={0} scenes={SC} end={END + 1} dir="itera_tools" /><Head scenes={SC} end={END + 1} steps={['Hội thoại trong ITERA']} /></Slide>
  <Slide from={END} bg="radial-gradient(circle at 510px 800px, #F2443A, #7E0D1E 1150px)"><Rays c={GOLD} o={0.16} /><Full><Petals n={14} /><Gift x={510} y={880} k={1.9} /></Full><Title a="Shop từng gặp khách này" b="điểm danh! ✋" from={END + 0.1} sa={74} /><AiLine y={1190}>Chuyện vui, không phải đơn hàng thật.<br />Giọng đọc AI làm bằng ITERA</AiLine></Slide>
  <Captions D={D} tl={tl} stroke={DARK} alt={['b', 'd']} altC="#A8F5D2" /><Bed v={0.06} total={total} /><Voice dir="d28" tl={tl} />{[at('d', 'em đang'), TOOL, END].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s} v={0.22} />)}{[at('b', 'tết năm'), S.c].map((x) => <Sfx key={x} src="fx/pop.wav" t={x} v={0.32} />)}</AbsoluteFill>; };
