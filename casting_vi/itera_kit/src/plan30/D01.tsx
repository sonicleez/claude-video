/** Day 1: one New Year promise read by three AI voices; the viewer votes for the most believable one. */
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {T, sec} from '../brand';
import {Data, timeline} from '../timeline';
import {Burst, INK, Sfx, ease, pop, sh, useT} from '../LinkWorld';
import {Mic, Mood, Rays} from '../IteraNight';
import {AiLine, Bed, Captions, Voice} from './kit';
import raw from './d01.data.json';

const D = raw as unknown as Data; const tl = timeline(D, 0.4, 1.5); const {start: S, at, total} = tl;
export const D01_DURATION = sec(total);
const YEL = '#FFD84D';
const V: {k: string; bg: [string, string]; hue: number; a: Mood; b: Mood; tag: string}[] = [
  {k: 'v1', bg: ['#FF9A4D', '#E8475A'], hue: 0, a: 'happy', b: 'laugh', tag: 'Hớn hở'}, {k: 'v2', bg: ['#5AB6FF', '#2454C7'], hue: 200, a: 'happy', b: 'tired', tag: 'Tỉnh bơ'}, {k: 'v3', bg: ['#8C6BFF', '#3A1F8F'], hue: 95, a: 'hush', b: 'cry', tag: 'Thì thầm'}];
const Fall: React.FC<{from: number}> = ({from}) => { const t = useT(); return t < from ? null : <>{['🧋', '🍗', '🍕', '🍰', '🍜', '🍩', '🧋', '🍔'].map((e, i) => { const u = t - from - i * 0.05; if (u < 0) return null; const y = Math.min(1090 + (i % 2) * 60, -130 + u * u * 3400); return <div key={i} style={{position: 'absolute', left: 45 + i * 118, top: y, fontSize: 104, lineHeight: 1, transform: `rotate(${Math.sin(i * 2 + u * 3) * 14}deg)`}}>{e}</div>; })}</>; };
const Num: React.FC<{n: number; x: number; y: number; r: number; k?: number}> = ({n, x, y, r, k = 1}) => <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: YEL, border: `9px solid ${INK}`, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontSize: r * 1.15, fontWeight: 800, color: INK, paddingBottom: r * 0.1, boxShadow: sh(8), transform: `scale(${k})`}}>{n}</div>;
const Trio: React.FC<{from: number; vote?: boolean}> = ({from, vote}) => { const t = useT(); const beat = Math.floor(Math.max(0, t - S.e) / 0.45) % 3; return <>{V.map((v, i) => { const on = vote && t > S.e && beat === i; return <div key={v.k} style={{position: 'absolute', left: 50 + i * 312, top: 560, width: 292, height: 560, borderRadius: 48, border: `9px solid ${INK}`, boxSizing: 'border-box', background: `linear-gradient(${v.bg[0]}, ${v.bg[1]})`, boxShadow: sh(12), overflow: 'hidden', transform: `translateY(${on ? -26 : 0}px) scale(${from < 0 ? 1 : pop(t, from + i * 0.1, 10)})`}}>
    <div style={{position: 'absolute', inset: 0, filter: `hue-rotate(${v.hue}deg)`}}><Mic x={137} y={355} k={0.58} mood={vote ? (on ? 'groove' : v.a) : v.a} /></div><Num n={i + 1} x={137} y={462} r={60} k={on ? 1.15 : 1} /></div>; })}</>; };
const Solo: React.FC<{i: number}> = ({i}) => { const t = useT(); const v = V[i], a = S[v.k] - 0.25, b = i < 2 ? S[V[i + 1].k] - 0.25 : S.q - 0.25; if (t < a || t > b + 0.3) return null; const late = at(v.k, 'từ ngày'); const p = ease(t, a, a + 0.32, Easing.out(Easing.cubic));
  return <AbsoluteFill style={{background: `radial-gradient(circle at 510px 760px, ${v.bg[0]}, ${v.bg[1]} 1100px)`, clipPath: `circle(${p * 1500}px at ${206 + i * 312}px 840px)`}}><Rays c="#fff" o={0.14} />
    <Num n={i + 1} x={510} y={290} r={92} k={pop(t, a + 0.1, 9)} /><div style={{position: 'absolute', left: 0, width: 1020, top: 400, textAlign: 'center', fontSize: 76, fontWeight: 800, letterSpacing: -3, color: '#fff'}}>{v.tag}</div>
    <div style={{position: 'absolute', left: 120, top: 860, fontSize: 150, transform: `scale(${pop(t, a + 0.2, 9) * (1 - ease(t, late, late + 0.15))})`}}>🥗</div><div style={{position: 'absolute', left: 750, top: 860, fontSize: 150, transform: `scale(${pop(t, a + 0.3, 9) * (1 - ease(t, late, late + 0.15))})`}}>🏃</div>
    <AbsoluteFill style={{filter: `hue-rotate(${v.hue}deg)`}}><Mic x={510} y={1080} k={1.08} mood={t < late ? v.a : v.b} /></AbsoluteFill><Fall from={late} />
    {t > late && <div style={{position: 'absolute', left: 610, top: 530, background: '#fff', color: INK, border: `9px solid ${INK}`, borderRadius: 34, padding: '4px 32px 16px', fontSize: 78, fontWeight: 800, letterSpacing: -2.5, boxShadow: sh(9), transform: `scale(${pop(t, late, 6)}) rotate(7deg)`}}>MAI! 😅</div>}
  </AbsoluteFill>; };
const Title: React.FC<{a: string; b: string; from?: number}> = ({a, b, from = -1}) => { const t = useT(); return <div style={{position: 'absolute', left: 0, width: 1020, top: 220, textAlign: 'center', fontWeight: 800, letterSpacing: -4, lineHeight: 1.12, color: '#fff', whiteSpace: 'nowrap', WebkitTextStroke: `18px ${INK}`, paintOrder: 'stroke fill', transform: `scale(${from < 0 ? 1 : pop(t, from, 11)})`}}><div style={{fontSize: 92}}>{a}</div><div style={{fontSize: 118, color: YEL}}>{b}</div></div>; };
export const D01 = () => { const t = useT(); const end = t > S.q - 0.25; return <AbsoluteFill style={{fontFamily: T.sans, background: 'radial-gradient(circle at 510px 800px, #FF5A4D, #A3122B 1150px)'}}><Rays c="#FFD84D" o={0.16} />
  {!end ? <><Title a="Lời hứa năm mới" b="Tin giọng nào?" /><Trio from={-1} /></> : <><Title a="Cả 3 đều là AI!" b={t > S.e - 0.1 ? 'Chọn 1, 2, 3?' : 'Bạn tin ai?'} from={S.q} /><Trio from={S.q} vote /><Burst x={510} y={820} at={S.q} n={44} /><AiLine y={1215} /></>}
  {V.map((_, i) => <Solo key={i} i={i} />)}<Captions D={D} tl={tl} stroke={INK} />
  <Bed v={0.07} total={total} duck={(x) => x > S.v1 && x < S.q} /><Voice dir="d01" tl={tl} />
  {[...V.map((v) => S[v.k]), S.q].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.25} v={0.2} />)}{V.map((v) => <Sfx key={v.k} src="fx/pop.wav" t={at(v.k, 'từ ngày')} v={0.4} />)}
</AbsoluteFill>; };
