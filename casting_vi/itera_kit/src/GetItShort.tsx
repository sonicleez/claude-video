/** Plain tutorial: download a clip from YouTube Shorts with GetIt. One real screenshot per step, a slow push-in to the button, a ring and a tap. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Hand, Sfx, cl, ease, pop, useT} from './LinkWorld';
import raw from './getit_short.data.json';

const D = raw as unknown as Data; const {order, start: S, at, total} = timeline(D, 0.34, 1.0);
export const GETITSHORT_DURATION = sec(total);
const LIME = '#DFFF5F', BG = '#0B0B0D';
/** Window on screen, and how each 923x2000 screenshot sits in it: top = first visible row, hits = [time, x, y, w, h] in screenshot pixels. */
const X = 60, Y = 400, W = 900, H = 900, K = W / 923;
type Step = {k: string; img: number; n: string; title: string; top: number; hits: number[][]};
const STEPS: Step[] = [
  {k: 's1', img: 1, n: '1', title: 'Sao chép liên kết', top: 1060, hits: [[at('s1', 'sao chép'), 32, 1765, 440, 118]]},
  {k: 's2', img: 2, n: '2', title: 'Dán link vào GetIt', top: 872, hits: [[at('s2', 'nút dán'), 700, 1096, 150, 106]]},
  {k: 's3', img: 3, n: '3', title: 'Bấm Lấy link', top: 760, hits: [[at('s3', 'chất lượng'), 632, 1092, 240, 106], [at('s3', 'lấy link'), 62, 1204, 800, 130]]},
  {k: 's4', img: 4, n: '4', title: 'Tải file của tôi', top: 500, hits: [[at('s4', 'tải file'), 60, 762, 804, 113]]},
  {k: 's5', img: 5, n: '✓', title: 'Mở Bản tải về', top: 800, hits: [[at('s5', 'mở ra'), 50, 1100, 824, 150]]},
];
const Shot: React.FC<{s: Step; i: number}> = ({s, i}) => { const t = useT(); const a = S[s.k] - 0.2, b = i < 4 ? S[STEPS[i + 1].k] - 0.2 : S.s6 - 0.2; if (t < a || t > b + 0.35) return null;
  const x = (1 - ease(t, a, a + 0.35, Easing.out(Easing.cubic))) * 1080 - ease(t, b, b + 0.35, Easing.out(Easing.cubic)) * 1080; const h = s.hits.filter((q) => t >= q[0] - 0.4).pop() ?? s.hits[0];
  const cx = (h[1] + h[3] / 2) * K, cy = (h[2] + h[4] / 2 - s.top) * K; const z = 1 + 0.07 * ease(t, a + 0.4, s.hits[s.hits.length - 1][0]); const last = s.hits[s.hits.length - 1]; const ox = (last[1] + last[3] / 2) * K, oy = (last[2] + last[4] / 2 - s.top) * K;
  const ring = h === s.hits[0] ? ease(t, h[0] - 0.75, h[0] - 0.45) : ease(t, h[0] - 0.4, h[0] - 0.2), P = 10;
  return <div style={{position: 'absolute', inset: 0, transform: `translateX(${x}px)`}}>
    <div style={{position: 'absolute', left: 0, width: 1020, top: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}><div style={{width: 118, height: 118, borderRadius: 60, background: LIME, color: BG, fontSize: 76, fontWeight: 800, display: 'grid', placeItems: 'center', paddingBottom: 6, boxSizing: 'border-box', flexShrink: 0}}>{s.n}</div><div style={{fontSize: 80, fontWeight: 800, letterSpacing: -3, color: '#fff', whiteSpace: 'nowrap'}}>{s.title}</div></div>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, borderRadius: 52, overflow: 'hidden', boxShadow: '0 0 0 5px #3A3A40, 0 40px 90px rgba(0,0,0,0.7)'}}><div style={{position: 'absolute', inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `scale(${z})`}}>
      <Img src={staticFile(`getit_short/${s.img}.jpg`)} style={{position: 'absolute', left: 0, top: -s.top * K, width: W, height: 2000 * K, maxWidth: 'none'}} />
      <div style={{position: 'absolute', left: h[1] * K - P, top: (h[2] - s.top) * K - P, width: h[3] * K + P * 2, height: h[4] * K + P * 2, boxSizing: 'border-box', borderRadius: 70, border: '9px solid #FF3B5C', boxShadow: '0 0 0 2000px rgba(0,0,0,0.42)', opacity: ring, transform: `scale(${1.18 - 0.18 * ring + 0.015 * Math.sin(t * 8)})`}} /></div></div>
    {i === 4 && [['Bấm Chia sẻ', at('s5', 'bấm chia')], ['Chọn Lưu video', at('s5', 'chọn lưu')]].map(([l, a1], j) => <div key={l} style={{position: 'absolute', left: 190, top: 930 + j * 165, width: 640, height: 132, boxSizing: 'border-box', borderRadius: 70, background: j ? LIME : '#fff', color: BG, fontSize: 62, fontWeight: 800, letterSpacing: -2, display: 'grid', placeItems: 'center', paddingBottom: 8, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', transform: `scale(${pop(t, (a1 as number) - 0.1, 10)})`}}>{l}</div>)}
    {s.hits.map((q) => { const gx = ox + ((q[1] + q[3] / 2) * K - ox) * z, gy = oy + ((q[2] + q[4] / 2 - s.top) * K - oy) * z; return <Hand key={q[0]} x={X + gx} y={Y + gy + 14} at={q[0] + 0.12} />; })}
  </div>; };
const Phone: React.FC<{img: number; x: number; y: number; w: number; r: number; from: number}> = ({img, x, y, w, r, from}) => { const t = useT(); return <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 2000 / 923, borderRadius: w * 0.12, overflow: 'hidden', boxShadow: '0 0 0 6px #47474F, 0 40px 80px rgba(0,0,0,0.7)', transform: `translateY(${(1 - pop(t, from, 13)) * 1300}px) rotate(${r}deg)`}}><Img src={staticFile(`getit_short/${img}.jpg`)} style={{width: '100%', height: '100%', display: 'block'}} /></div>; };
const Hook = () => { const t = useT(); const out = ease(t, S.s1 - 0.2, S.s1 + 0.15, Easing.in(Easing.cubic)); if (out >= 1) return null; return <AbsoluteFill style={{transform: `translateX(${-out * 1080}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 175, textAlign: 'center', fontWeight: 800, letterSpacing: -3.5, lineHeight: 1.1, color: '#fff', whiteSpace: 'nowrap'}}><div style={{fontSize: 88}}>Tải clip từ Shorts</div><div style={{fontSize: 108, color: LIME}}>chỉ 4 bước</div></div>
  <Phone img={1} x={70} y={560} w={330} r={-8} from={-0.25} /><Phone img={4} x={620} y={560} w={330} r={8} from={-0.2} /><Phone img={3} x={315} y={480} w={390} r={0} from={-0.3} /></AbsoluteFill>; };
const End = () => { const t = useT(); if (t < S.s6 - 0.2) return null; const x = (1 - ease(t, S.s6 - 0.2, S.s6 + 0.15, Easing.out(Easing.cubic))) * 1080; const L = ['Sao chép liên kết', 'Dán vào GetIt', 'Bấm Lấy link', 'Tải file của tôi']; return <AbsoluteFill style={{transform: `translateX(${x}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 190, textAlign: 'center', fontSize: 108, fontWeight: 800, letterSpacing: -4, color: LIME}}>Xong rồi đó!</div>
  {L.map((l, i) => <div key={l} style={{position: 'absolute', left: 90, top: 400 + i * 180, width: 840, height: 150, boxSizing: 'border-box', borderRadius: 44, background: '#1C1C21', border: '4px solid #3A3A40', display: 'flex', alignItems: 'center', gap: 34, padding: '0 32px', transform: `scale(${pop(t, S.s6 + i * 0.13, 12)})`}}><div style={{width: 92, height: 92, borderRadius: 50, background: LIME, color: BG, fontSize: 58, fontWeight: 800, display: 'grid', placeItems: 'center', paddingBottom: 4, boxSizing: 'border-box'}}>{i + 1}</div><div style={{fontSize: 64, fontWeight: 800, letterSpacing: -2, color: '#fff'}}>{l}</div></div>)}
  <div style={{position: 'absolute', left: 0, width: 1020, top: 1140, textAlign: 'center', fontSize: 36, fontWeight: 600, lineHeight: 1.4, color: '#B9B9C2'}}>Một số video YouTube có thể không tải được<br />Giọng đọc AI làm bằng ITERA</div></AbsoluteFill>; };
const CUES = order.flatMap((k) => D[k].cues.map((c) => ({k, c, s: S[k] + c.s})));
const Caption = () => { const t = useT(); const {k, c, s} = CUES.filter((x) => t >= x.s).pop() ?? CUES[0]; const w = D[k].words.filter((x) => x.s >= c.s - 0.01 && x.s < c.e - 0.05);
  return <div style={{position: 'absolute', left: 50, width: 920, top: 1345, textAlign: 'center', textWrap: 'balance', fontSize: 72, fontWeight: 800, letterSpacing: -2, lineHeight: 1.16, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', transform: `scale(${interpolate(t - s, [0, 0.12], [0.93, 1], cl)})`}}>{w.map((x, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + x.s ? LIME : '#fff'}}>{x.t}</span>{' '}</React.Fragment>)}</div>; };
export const GetItShort = () => <AbsoluteFill style={{fontFamily: T.sans, background: `radial-gradient(circle at 510px 850px, #2A2A31, ${BG} 1100px)`}}>
  <Hook />{STEPS.map((s, i) => <Shot key={s.k} s={s} i={i} />)}<End /><Caption />
  <Audio src={staticFile('getit_fb/music.wav')} volume={(n) => 0.07 * interpolate(n / FPS, [total - 0.9, total], [1, 0], cl)} />
  {order.map((k) => <Sfx key={k} src={`getit_short/${k}.wav`} t={S[k]} v={1} />)}
  {STEPS.map((s) => <Sfx key={s.k} src="fx/whoosh.wav" t={S[s.k] - 0.2} v={0.14} />)}{[...STEPS.flatMap((s) => s.hits.map((q) => q[0] + 0.12)), at('s5', 'bấm chia') - 0.1, at('s5', 'chọn lưu') - 0.1].map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.32} />)}
</AbsoluteFill>;
