/** Day 29: one Tet wish in Northern, Central and Southern voices. */
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import {FPS, T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, DARK, Full, GOLD, Person, PMood, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d29.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.4, 2.1); const {start: S, at, total} = tl;
export const D29_DURATION = sec(total);
type Reg = {k: string; n: string; v: string; bg: string; petal: string[]; shirt: string; cut: 'short' | 'long' | 'bun'; hat?: 'non' | 'khan'};
const REG: Reg[] = [
  {k: 'bac', n: 'Miền Bắc', v: 'Hiền Anh', bg: 'radial-gradient(circle at 510px 800px, #FF8FB8, #A81E4F 1150px)', petal: ['#FFC4DA', '#FF8FB8'], shirt: '#E8362F', cut: 'bun', hat: 'khan'},
  {k: 'trung', n: 'Miền Trung', v: 'Hoài An', bg: 'radial-gradient(circle at 510px 800px, #B08CFF, #45208F 1150px)', petal: ['#FFD23F', '#FFF1B8'], shirt: '#7A4BD1', cut: 'long', hat: 'non'},
  {k: 'nam', n: 'Miền Nam', v: 'Saigon Lily', bg: 'radial-gradient(circle at 510px 800px, #FFD84D, #E0701F 1150px)', petal: ['#FFD23F', '#FFB800'], shirt: '#19A97B', cut: 'long'}];
const Branch: React.FC<{c: string; flip?: boolean}> = ({c, flip}) => { const t = useT(); return <g transform={flip ? 'translate(1080 0) scale(-1 1)' : ''}><g transform={`rotate(${Math.sin(t * 1.3) * 2} 0 420)`}><path d="M-20 440 Q120 500 180 620 Q210 720 180 820 M120 520 Q190 500 250 530 M190 660 Q250 650 290 690" fill="none" stroke="#5B3220" strokeWidth={20} strokeLinecap="round" />{[[60, 480], [150, 560], [250, 530], [195, 650], [290, 690], [185, 740], [180, 825], [110, 520]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1.5 + (i % 3) * 0.35})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-14} rx={11} ry={15} fill={c} stroke={DARK} strokeWidth={2.5} transform={`rotate(${a})`} />)}<circle r={7} fill="#FFF1B8" /></g>)}</g></g>; };
/** Square cake (North), round cake log (Centre and South). */
const Cake: React.FC<{sq: boolean; x: number; y: number}> = ({sq, x, y}) => <g transform={`translate(${x} ${y})`}>{sq ? <><rect x={-95} y={-95} width={190} height={190} rx={20} fill="#3E9B4F" {...line} /><path d="M-32 -95 V95 M32 -95 V95 M-95 -32 H95 M-95 32 H95" stroke="#F6E3B0" strokeWidth={8} /></> : <><rect x={-150} y={-56} width={300} height={112} rx={52} fill="#3E9B4F" {...line} />{[-90, -30, 30, 90].map((d) => <path key={d} d={`M${d} -54 V54`} stroke="#F6E3B0" strokeWidth={8} />)}</>}</g>;
export const D29 = () => { const t = useT(); const i = REG.filter((r) => t > S[r.k] - 0.2).length - 1, end = S.e - 0.2;
  return <AbsoluteFill style={{fontFamily: T.sans, background: '#7E0D1E'}}>
  <Slide from={0} to={S.bac - 0.2} bg="radial-gradient(circle at 510px 800px, #F2443A, #7E0D1E 1150px)"><Rays c={GOLD} o={0.16} /><Full><Petals c={['#FFD23F', '#FF8FB8']} /></Full><Title a="1 lời chúc Tết" b="3 miền, 3 giọng!" /><Full>{REG.map((r, j) => <g key={r.k} transform={`translate(0 ${t > at('a', 'ba giọng') ? -34 * Math.max(0, Math.sin((t - at('a', 'ba giọng')) * 9 - j * 0.9)) : 0})`}><Person x={190 + j * 320} y={1130} k={0.8} shirt={r.shirt} cut={r.cut} hat={r.hat} mood="laugh" /></g>)}<path d="M-20 1156 H1100 V1940 H-20 Z" fill="#5E0A18" {...line} /></Full>{REG.map((r, j) => <Tag key={r.k} x={70 + j * 320} y={1182} from={0.05 + j * 0.02} size={42} bg={GOLD}>{r.n}</Tag>)}</Slide>
  {REG.map((r, j) => <Slide key={r.k} from={S[r.k] - 0.2} to={j < 2 ? S[REG[j + 1].k] - 0.2 : end} bg={r.bg}><Rays c="#fff" o={0.16} /><Full><Petals c={r.petal} /><Branch c={r.petal[0]} /><Branch c={r.petal[0]} flip /><Person x={510} y={1130} k={1.16} shirt={r.shirt} cut={r.cut} hat={r.hat} talk={on(D, tl, t, r.k)} mood="laugh" /><path d="M-20 1156 H1100 V1940 H-20 Z" fill="#8A3B1E" {...line} /><Cake sq={!j} x={170} y={1130} /><Cake sq={!j} x={850} y={1130} /></Full><Title a="Giọng" b={r.n} from={S[r.k] - 0.05} sb={128} /><AiLine y={1262}>Giọng AI trên ITERA: {r.v}</AiLine></Slide>)}
  <Slide from={end} bg="radial-gradient(circle at 510px 800px, #F2443A, #7E0D1E 1150px)"><Rays c={GOLD} o={0.18} spin={14} /><Full><Petals /></Full><Title a="Bạn ở miền nào?" b="Gửi về nhà nha! 💌" from={end + 0.1} sb={100} /><Full>{REG.map((r, j) => <Person key={r.k} x={190 + j * 320} y={1130} k={0.8} shirt={r.shirt} cut={r.cut} hat={r.hat} mood="laugh" />)}<path d="M-20 1156 H1100 V1940 H-20 Z" fill="#5E0A18" {...line} /><g transform={`translate(${-150 + 1300 * ease(t, S.e, total - 0.4, (x) => x)} ${580 + Math.sin(t * 4) * 30}) rotate(-8)`}><rect x={-90} y={-60} width={180} height={120} rx={12} fill="#fff" {...line} /><path d="M-90 -54 L0 20 L90 -54" fill="none" {...line} /><circle cy={14} r={20} fill="#E8362F" /></g></Full><AiLine y={1262} /></Slide>
  <Captions D={D} tl={tl} stroke={DARK} alt={['bac', 'trung', 'nam']} altC="#FFF1B8" /><Bed v={0.055} total={total} duck={(x) => x > S.bac && x < S.e} /><Voice dir="d29" tl={tl} />{[S.bac, S.trung, S.nam, S.e].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.2} v={0.22} />)}</AbsoluteFill>; };
