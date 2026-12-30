/** Day 19: one Tet jam pitch, three AI voices; viewers pick the one that sells. */
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import {FPS, T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, DARK, Full, GOLD, Person, PMood, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d19.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.34, 1.9); const {start: S, at, total} = tl;
export const D19_DURATION = sec(total);
const V = [{k: 'v1', n: 'Hớn hở', e: '🤩', c: '#FF5D73'}, {k: 'v2', n: 'Ấm áp', e: '🥰', c: '#19A97B'}, {k: 'v3', n: 'Trầm lắng', e: '😌', c: '#3E6BE0'}];
export const D19 = () => { const t = useT(); const cur = V.filter((v) => t > S[v.k] - 0.15).length - 1, ask = t > S.q - 0.15; const who = Math.max(0, ask ? 0 : cur);
  return <AbsoluteFill style={{fontFamily: T.sans, background: 'radial-gradient(circle at 510px 800px, #F2443A, #7E0D1E 1150px)'}}><Rays c={GOLD} o={0.16} /><Full><Petals /></Full><Title a={ask ? 'Giọng nào làm bạn' : 'Bán mứt Tết'} b={ask ? 'muốn mua liền?' : 'chọn giọng nào?'} from={ask ? S.q - 0.15 : -1} />
  <Full><g transform={`translate(0 ${(1 - pop(t, cur < 0 || ask ? -1 : S[V[who].k] - 0.15, 12)) * 60 * (cur < 0 || ask ? 0 : 1)})`}><Person key={who} x={240} y={1130} k={1.08} shirt={V[who].c} cut={(['bun', 'long', 'short'] as const)[who]} talk={cur >= 0 && on(D, tl, t, V[who].k)} mood={who === 0 && cur >= 0 ? 'laugh' : 'happy'} look={1} /></g>
    <path d="M40 1130 H450 L410 1260 H80 Z" fill="#C9822F" {...line} /><ellipse cx={245} cy={1130} rx={206} ry={40} fill="#F6C667" {...line} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${80 + i * 30} ${1128 - (i % 3) * 16} q14 -44 34 -8`} stroke={['#fff', '#FFE58A', '#9BE3B4', '#FFB6CE'][i % 4]} strokeWidth={20} strokeLinecap="round" fill="none" />)}{who === 0 && [0, 1, 2].map((i) => <path key={i} d={`M${170 + i * 70} ${1050 - ((t * 50 + i * 20) % 60)} q-18 -22 0 -44 q18 -22 0 -44`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />)}</Full>
  {V.map((v, i) => { const live = on(D, tl, t, v.k), big = ask && t > S.q + 0.3 && Math.floor((t - S.q) * 3) % 3 === i; return <div key={v.k} style={{position: 'absolute', left: 490, top: 480 + i * 250, width: 475, height: 224, boxSizing: 'border-box', borderRadius: 48, background: live || big ? GOLD : '#fff', border: `9px solid ${DARK}`, opacity: live || ask || cur < 0 ? 1 : 0.72, padding: '18px 26px', transform: `scale(${live || big ? 1.05 : 1})`, color: DARK}}><div style={{display: 'flex', alignItems: 'center', gap: 13, whiteSpace: 'nowrap'}}><div style={{width: 84, height: 84, flex: 'none', borderRadius: 42, background: v.c, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 58, fontWeight: 800, paddingBottom: 6, boxSizing: 'border-box'}}>{i + 1}</div><div style={{fontSize: 47, fontWeight: 800, letterSpacing: -1.8}}>{v.n}</div><div style={{fontSize: 50}}>{v.e}</div></div><div style={{display: 'flex', alignItems: 'center', gap: 9, height: 84, marginTop: 6, paddingLeft: 8}}>{Array.from({length: 21}, (_, j) => <div key={j} style={{width: 10, borderRadius: 5, height: live ? 16 + 62 * Math.abs(Math.sin(t * 13 + j * 1.3) * Math.sin(j * 0.7 + t * 3)) : 14, background: live ? '#D9282F' : '#C9BFC9'}} />)}</div></div>; })}
  <AiLine y={1276} /><Captions D={D} tl={tl} stroke={DARK} alt={['v1', 'v2', 'v3']} altC="#FFE9A8" /><Bed v={0.055} total={total} duck={(x) => x > S.v1 - 0.2 && x < S.q} /><Voice dir="d19" tl={tl} />{V.map((v) => <Sfx key={v.k} src="fx/pop.wav" t={S[v.k] - 0.15} v={0.32} />)}<Sfx src="fx/whoosh.wav" t={S.q - 0.2} v={0.2} /></AbsoluteFill>; };
