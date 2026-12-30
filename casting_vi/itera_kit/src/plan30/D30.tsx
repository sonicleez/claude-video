/** Day 30: the month as a wall of 30 tiles; public/plan30/d30/thumbs/NN.jpg are frames of the finished videos. */
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import {FPS, T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, DARK, Full, GOLD, Person, PMood, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d30.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.34, 2); const {start: S, at, total} = tl;
export const D30_DURATION = sec(total);
const PICK: [string, number[]][] = [['chuyện cười', [10, 12, 16, 28]], ['truyện ma', [5, 21]], ['cả mẹo', [14, 19]]];
export const D30 = () => { const t = useT(); const hot = PICK.filter(([p]) => t > at('b', p) - 0.1).pop()?.[1] ?? []; const inB = t > S.b - 0.1 && t < S.c - 0.1, inC = t > S.c - 0.1, end = S.d - 0.2; const spot = inC ? 1 + Math.floor((t - S.c) * 9) * 7 % 30 : 0;
  return <AbsoluteFill style={{fontFamily: T.sans, background: 'radial-gradient(circle at 510px 800px, #5C3BD6, #17104A 1150px)'}}><Rays c="#fff" o={0.09} /><Title a={inC ? 'Bạn thích' : '30 ngày'} b={inC ? 'ngày số mấy?' : '30 video!'} from={inC ? S.c - 0.1 : -1} top={165} />
  <div style={{position: 'absolute', inset: 0, isolation: 'isolate'}}>{Array.from({length: 30}, (_, i) => { const n = i + 1, a = 0.1 + i * 0.05, h = inB ? hot.includes(n) : n === spot; return <div key={n} style={{position: 'absolute', left: 65 + (i % 5) * 179, top: 420 + Math.floor(i / 5) * 151, width: 170, height: 142, boxSizing: 'border-box', borderRadius: 26, overflow: 'hidden', border: `6px solid ${h ? GOLD : DARK}`, background: '#2B1F6B', zIndex: h ? 2 : 1, opacity: (inB && hot.length && !h) ? 0.32 : 1, transform: `scale(${(t < a ? 0.86 : 0.86 + 0.14 * pop(t, a, 9)) * (h ? 1.22 : 1)})`}}>{n < 30 ? <Img src={staticFile(`plan30/d30/thumbs/${String(n).padStart(2, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: t < a ? 0.35 : 1}} /> : <div style={{fontSize: 76, textAlign: 'center', lineHeight: '126px'}}>🎉</div>}<div style={{position: 'absolute', left: 6, bottom: 6, minWidth: 30, height: 42, borderRadius: 14, padding: '0 9px', background: h ? GOLD : '#fff', color: DARK, fontSize: 32, fontWeight: 800, display: 'grid', placeItems: 'center'}}>{n}</div></div>; })}</div>
  {t > at('a', 'mà không') && t < S.b - 0.1 && <div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${pop(t, at('a', 'mà không'), 9)})`, transformOrigin: '510px 1000px', zIndex: 5}}><Mic x={510} y={1180} k={1} mood="sleep" /><Tag x={560} y={560} from={at('a', 'mà không') + 0.25} rot={7}>Được nghỉ!</Tag></div>}
  <Slide from={end} bg="radial-gradient(circle at 510px 800px, #FF6F91, #7B1D6B 1150px)"><Rays c="#fff" o={0.14} /><Title a="Tháng sau" b="làm chủ đề gì?" from={end + 0.1} />{['👻 Thêm truyện ma', '😂 Chuyện vợ chồng', '🛒 Mẹo bán hàng', '💡 Ý của bạn?'].map((l, i) => <div key={l} style={{position: 'absolute', left: 110, top: 470 + i * 166, width: 800, height: 140, boxSizing: 'border-box', borderRadius: 46, background: i === 3 ? GOLD : '#fff', color: DARK, border: `9px solid ${DARK}`, display: 'grid', placeItems: 'center', paddingBottom: 8, fontSize: 64, fontWeight: 800, letterSpacing: -2, transform: `scale(${pop(t, end + 0.3 + i * 0.18, 9)})`}}>{l}</div>)}<AiLine y={1200} /></Slide>
  <Captions D={D} tl={tl} stroke={DARK} /><Bed v={0.07} total={total} /><Voice dir="d30" tl={tl} />{[S.c - 0.1, end].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s} v={0.22} />)}{[at('a', 'mà không'), ...PICK.map(([p]) => at('b', p))].map((x) => <Sfx key={x} src="fx/pop.wav" t={x} v={0.3} />)}</AbsoluteFill>; };
