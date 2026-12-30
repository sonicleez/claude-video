/** Day 18: a subtitle file reads itself aloud, then where the SRT tool is. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, Chat, Cues, DARK, Full, GOLD, Person, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d18.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.3, 1.7); const {start: S, at, total} = tl; const dur = (k: string) => S[k] + D[k].dur;
export const D18_DURATION = sec(total);
const TOOL = S.b0 - 0.25, END = S.z - 0.2; const PLAY = [488, 1773, 417, 86], SET = [172, 1775, 206, 80];
const SC: Scene[] = [
  {from: TOOL, img: 'menu', part: 1, title: 'SRT thành giọng nói', top: 480, hits: [[at('b0', 'chọn srt') + 0.4, 26, 802, 547, 78]]},
  {from: S.b1 - 0.15, img: 'srt', part: 1, title: 'Dán phụ đề', top: 460, hits: [[at('b1', 'dán phụ'), 40, 492, 836, 206, 1]]},
  {from: at('b1', 'hoặc tải') - 0.15, img: 'srt', part: 1, title: 'Hoặc tải file', top: 1100, hits: [[at('b1', 'tải file'), 22, 1783, 60, 66]], chips: [{t: 'File .srt hoặc .txt', at: at('b1', 'file'), x: 200, y: 720, w: 620, c: GOLD}]},
  {from: at('b1', 'giọng sẽ') - 0.15, img: 'srt', part: 1, title: 'Khớp mốc thời gian', top: 460, hits: [[at('b1', 'theo đúng'), 44, 546, 516, 50, 1], [at('b1', 'mốc thời'), 44, 804, 506, 50, 1]]},
  {from: S.b2 - 0.15, img: 'srt', part: 2, title: 'Tạo giọng nói', top: 1100, hits: [[at('b2', 'cài đặt'), ...SET], [at('b2', 'tạo giọng'), ...PLAY]]},
];
export const D18 = () => { const t = useT(); const q = at('z', 'nói chuyện'); return <AbsoluteFill style={{fontFamily: T.sans, background: 'radial-gradient(circle at 510px 800px, #14384A, #0A0A0E 1150px)'}}>
  {t < TOOL + 0.4 && <AbsoluteFill style={{background: 'radial-gradient(circle at 510px 800px, #35C3E8, #1B3F9C 1150px)', transform: `translateX(${-1080 * ease(t, TOOL, TOOL + 0.35)}px)`}}><Rays c="#fff" o={0.14} /><Title a="File phụ đề" b="biết nói luôn! 🔊" /><Cues D={D} tl={tl} b={1e9} ks={['f1', 'f2', 'f3']} /></AbsoluteFill>}
  {SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={END} dir="itera_tools" />)}<Head scenes={SC} end={END} steps={['Đưa phụ đề vào', 'Tạo giọng']} />
  <Slide from={END} bg="radial-gradient(circle at 510px 800px, #19C29A, #0B4C5E 1150px)"><Rays c="#fff" o={0.12} /><Title a="Phụ đề cũ" b="đem ra nói chuyện!" from={END + 0.1} sb={98} />
    {[0, 1].map((i) => { const a = i * 0.14; return <Full key={i}><g transform={`translate(${[300, 730][i]} ${860 - (t > q ? Math.abs(Math.sin(t * 8 + i * 1.5)) * 50 : 0)}) rotate(${[-7, 6][i]}) scale(${pop(t, END + 0.25 + a, 9)})`}><path d="M-150 -210 H80 L160 -130 V220 H-150 Z" fill="#fff" {...line} /><path d="M80 -210 V-130 H160" fill="#CFE6F5" {...line} /><text x={0} y={190} textAnchor="middle" fontSize={76} fontWeight={800} fill={DARK}>.SRT</text>{[-48, 48].map((e) => <circle key={e} cx={e} cy={-40} r={17} fill={DARK} />)}{t > q ? <ellipse cx={0} cy={42} rx={36} ry={10 + 24 * Math.abs(Math.sin(t * 15 + i * 2))} fill="#C5304B" {...line} /> : <path d="M-36 36 h72" {...line} />}</g></Full>; })}<Tag x={90} y={490} from={q} rot={-6} bg={GOLD}>Alo alo!</Tag><Tag x={610} y={500} from={q + 0.3} rot={5}>Nghe nè!</Tag><AiLine y={1240} /></Slide>
  <Captions D={D} tl={tl} stroke={DARK} hide={(k) => /^[fh]/.test(k)} /><Bed v={0.065} total={total} duck={(x) => x > S.f1 - 0.2 && x < TOOL} /><Voice dir="d18" tl={tl} />
  {[TOOL, S.b2, END].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.05} v={0.2} />)}{[S.f1, S.f2, S.f3, at('b0', 'chọn srt') + 0.52, at('b1', 'file'), at('b2', 'tạo giọng') + 0.12, q].map((x) => <Sfx key={x} src="fx/pop.wav" t={x - 0.05} v={0.28} />)}</AbsoluteFill>; };
