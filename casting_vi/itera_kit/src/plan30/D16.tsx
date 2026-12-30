/** Day 16: he washed one bowl. Kitchen argument in two AI voices. */
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import {FPS, T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, DARK, Full, GOLD, Person, PMood, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d16.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.26, 1.7); const {start: S, at, total} = tl;
export const D16_DURATION = sec(total);
const TOOL = S.g - 0.2, END = at('g', 'nhà bạn') - 0.15;
const SC: Scene[] = [{from: TOOL, img: 'dialogue', part: 1, title: 'Mỗi dòng một giọng', top: 330, hits: [[TOOL + 0.5, 44, 396, 812, 104, 1]]}];
const Bowl: React.FC<{x: number; y: number; c: string; k?: number; dirty?: boolean}> = ({x, y, c, k = 1, dirty}) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-96 -46 H96 Q88 34 34 42 H-34 Q-88 34 -96 -46 Z" fill={c} {...line} /><path d="M-86 -22 H86" stroke="#fff" strokeWidth={10} opacity={0.6} />{dirty && <path d="M-60 -44 q8 34 22 0 M10 -44 q10 44 26 0" fill="#A8672B" {...line} strokeWidth={5} />}</g>;
const Kitchen = () => { const t = useT(); const pile = at('d', 'mười hai'); const H = (k: string[]) => on(D, tl, t, ...k); const hm: PMood = t > S.f ? 'shock' : t > S.d ? 'shy' : 'happy', wm: PMood = t > S.f ? 'laugh' : t > S.d && t < S.e ? 'angry' : t > S.b && t < S.d ? 'shock' : t > S.e ? 'angry' : 'happy';
  return <AbsoluteFill style={{background: '#FFE3B0'}}><Full>{Array.from({length: 70}, (_, i) => <rect key={i} x={(i % 7) * 160 - 20} y={Math.floor(i / 7) * 130} width={150} height={120} rx={10} fill={(i + Math.floor(i / 7)) % 2 ? '#FFD48A' : '#FFEBC8'} />)}<rect x={60} y={500} width={280} height={24} rx={8} fill="#A8622E" {...line} /><rect x={690} y={500} width={280} height={24} rx={8} fill="#A8622E" {...line} /><text x={90} y={492} fontSize={90}>🫙🌶️</text><text x={735} y={492} fontSize={90}>🍋🧄</text>
    <Person x={205} y={1180} k={1.02} shirt="#3E8BFF" talk={H(['a', 'c', 'e'])} mood={hm} look={1} /><Person x={815} y={1180} k={1.02} shirt="#FF5D73" cut="long" talk={H(['b', 'd', 'f'])} mood={wm} look={-1} />
    <rect x={-20} y={1200} width={1120} height={760} fill="#7A4A8C" {...line} /><rect x={-20} y={1186} width={1120} height={44} fill="#F6F1FF" {...line} />
    {t > pile && t < S.f + 0.4 && Array.from({length: 12}, (_, i) => { const a = pile + i * 0.055; return t > a ? <Bowl key={i} x={510 + Math.sin(i * 2.1) * 12 + Math.sin(t * 5 + i * 0.35) * i * 1.9} y={1150 - i * 53 - (1 - Math.min(1, pop(t, a, 14))) * 240} c={['#6FD3C7', '#FF9FB4', '#FFD84D', '#A7B8FF'][i % 4]} dirty k={0.94} /> : null; })}
    {t < pile && <g transform={`translate(0 ${t > S.c && t < S.d ? -70 * pop(t, S.c, 8) : 0})`}><Bowl x={510} y={1130} c="#fff" k={1.25} />{[0, 1, 2].map((i) => <text key={i} x={[390, 600, 500][i]} y={[1040, 1010, 950][i]} fontSize={74} opacity={0.5 + 0.5 * Math.sin(t * 6 + i * 2)}>✨</text>)}</g>}
    {t > S.f + 0.4 && <g transform={`translate(510 1130) scale(${1.5 * pop(t, S.f + 0.4, 9)})`}><Bowl x={0} y={0} c="#fff" /><path d="M-40 -90 q40 -34 80 0" stroke="#A9A9B4" strokeWidth={6} strokeDasharray="4 14" fill="none" /></g>}</Full>
    <Title a={t > S.f ? 'Tối nay' : 'Anh rửa chén rồi!'} b={t > S.f ? 'chồng nhịn đói 😂' : t > pile ? 'Còn 12 cái kia?!' : t > S.c ? 'Đúng 1 cái!' : 'Rửa mấy cái?'} from={t > S.f ? S.f : t > pile ? pile : t > S.c ? S.c : -1} hot={t > pile && t < S.f ? '#FF6B5E' : GOLD} /><Tag x={380} y={480} from={at('e', 'đỡ nhớ')} rot={-4}>{t < S.f ? 'Vì thương em 🥺' : 'Hả?!'}</Tag></AbsoluteFill>; };
export const D16 = () => { const t = useT(); return <AbsoluteFill style={{fontFamily: T.sans, background: '#0A0A0E'}}>{t < TOOL + 0.4 && <Kitchen />}
  <Slide from={TOOL} to={END} bg="radial-gradient(circle at 510px 800px, #43181D, #0A0A0E 1150px)"><Shot i={0} scenes={SC} end={END + 1} dir="itera_tools" /><Head scenes={SC} end={END + 1} steps={['Hội thoại trong ITERA']} /></Slide>
  <Slide from={END} bg="radial-gradient(circle at 510px 800px, #FF9A3D, #C2321F 1150px)"><Rays c="#fff" o={0.15} /><Title a="Nhà bạn" b="ai rửa chén? 🍽️" from={END + 0.1} /><Full>{[['👨', 'Chồng', '#3E8BFF'], ['👩', 'Vợ', '#FF5D73'], ['🐱', 'Con mèo', GOLD]].map(([e, l, c], i) => <g key={l} transform={`translate(${190 + i * 320} 840) scale(${pop(t, END + 0.25 + i * 0.16, 9)})`}><rect x={-140} y={-230} width={280} height={440} rx={54} fill={c} {...line} /><text y={20} textAnchor="middle" fontSize={180}>{e}</text><text y={146} textAnchor="middle" fontSize={60} fontWeight={800} letterSpacing={-2} fill={i === 2 ? DARK : '#fff'}>{l}</text></g>)}</Full><AiLine y={1180} /></Slide>
  <Captions D={D} tl={tl} stroke={DARK} alt={['b', 'd', 'f']} altC="#FFB3C1" /><Bed v={0.06} total={total} /><Voice dir="d16" tl={tl} />
  {[TOOL, END].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s} v={0.2} />)}{[S.c, at('e', 'đỡ nhớ'), S.f + 0.4].map((x) => <Sfx key={x} src="fx/pop.wav" t={x} v={0.3} />)}<Sfx src="fx/impact.wav" t={at('d', 'mười hai')} v={0.35} /></AbsoluteFill>; };
