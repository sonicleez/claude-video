/** Day 23: who ate the fish? A three-picture story that teases day 24. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, Hand, Sfx, ease, pop, useT} from '../LinkWorld';
import {Mic, Rays} from '../IteraNight';
import {Head, Scene, Shot} from '../IteraGuide';
import {AiLine, Bed, Captions, Chat, Cues, DARK, Full, GOLD, Person, Petals, Slide, Tag, Title, Voice, line, on} from './kit';
import raw from './d23.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.35, 1.9); const {start: S, at, total} = tl; const dur = (k: string) => S[k] + D[k].dur;
export const D23_DURATION = sec(total);
import {Pic} from '../IteraApi';
const B = [0, S.s2 - 0.2, S.s3 - 0.2, S.z - 0.2];
export const D23 = () => { const t = useT(); const i = Math.min(2, B.filter((b) => t >= b).length - 1); const gone = at('s2', 'cá đâu'), lip = at('s3', 'mép dính'), end = t > B[3]; const k = ease(t, B[i], B[i + 1], (x) => x); const hot = i === 2 && t > lip;
  return <AbsoluteFill style={{fontFamily: T.sans, background: ['radial-gradient(circle at 510px 800px, #FF9A3D, #A8321A 1150px)', 'radial-gradient(circle at 510px 800px, #4FA3D9, #1C3A7A 1150px)', 'radial-gradient(circle at 510px 800px, #5E54B8, #1C1846 1150px)'][i]}}><Rays c="#fff" o={0.12} />
  {!end && <><Title a={i === 2 ? 'Còn con mèo' : t > gone ? 'Quay lại thì' : 'Tối qua mình chiên'} b={i === 2 ? 'ngủ ngoan lắm 😴' : t > gone ? 'cá đâu rồi?!' : 'một con cá 🐟'} from={i === 2 ? B[2] : t > gone ? gone : -1} /><div key={i} style={{position: 'absolute', left: 70, top: 460, width: 880, height: 850, borderRadius: 56, overflow: 'hidden', border: `10px solid ${DARK}`, boxSizing: 'border-box', transform: `scale(${i ? 0.9 + 0.1 * pop(t, B[i], 11) : 1}) rotate(${[-1, 1, -0.6][i]}deg)`}}><div style={{transform: `scale(${1.03 + 0.1 * k + (hot ? 0.55 * ease(t, lip, lip + 0.35) : 0)}) translateX(${Math.sin(t * 70) * (i === 1 && t > gone && t < gone + 0.35 ? 12 : 0)}px)`, transformOrigin: i === 2 ? '32% 64%' : '45% 60%'}}><Pic i={i} w={880} r={0} /></div></div>
    <Tag x={600} y={500} from={i ? (i === 1 ? gone : B[2] + 0.5) : at('s1', 'thơm nức')} rot={7} bg={GOLD}>{t < B[1] ? 'Thơm quá!' : i === 1 ? 'Ủa?!' : 'Khò khò...'}</Tag><Tag x={120} y={1140} from={lip} rot={-5} bg="#FF5D73" c="#fff">Mép dính mỡ kìa! 👀</Tag></>}
  <Slide from={B[3]} bg="radial-gradient(circle at 510px 800px, #FFCB3D, #D9482B 1150px)"><Rays c="#fff" o={0.2} /><Title a="Thủ phạm" b="là ai? 🔎" from={B[3] + 0.1} />{[0, 1, 2].map((j) => { const big = j === 2 && t > at('z', 'là ai'); return <div key={j} style={{position: 'absolute', left: 60 + j * 305, top: 540 + (j === 1 ? -20 : 10), padding: 14, borderRadius: 36, background: '#fff', border: `9px solid ${DARK}`, zIndex: big ? 2 : 1, transform: `rotate(${[-6, 2, 6][j]}deg) scale(${pop(t, B[3] + 0.25 + j * 0.12, 9) * (big && t < at('z', 'mai mình') ? 1.15 : 1)})`}}><Pic i={j} w={238} r={22} /></div>; })}<div style={{position: 'absolute', left: 90, top: 950, width: 840, boxSizing: 'border-box', borderRadius: 50, background: '#fff', border: `9px solid ${DARK}`, color: DARK, textAlign: 'center', padding: '18px 20px 30px', fontSize: 70, fontWeight: 800, letterSpacing: -2.4, lineHeight: 1.15, transform: `scale(${pop(t, at('z', 'mai mình'), 9)})`}}>Mai: 3 tấm hình<br />thành 1 video!</div><AiLine y={1262} c={DARK} /></Slide>
  <Captions D={D} tl={tl} stroke={DARK} /><Bed v={0.05} total={total} src="getit_fb/music.wav" /><Voice dir="d23" tl={tl} />{B.slice(1).map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s} v={0.2} />)}{[at('s1', 'thơm nức'), lip, at('z', 'mai mình')].map((x) => <Sfx key={x} src="fx/pop.wav" t={x} v={0.3} />)}<Sfx src="fx/impact.wav" t={gone} v={0.3} /></AbsoluteFill>; };
