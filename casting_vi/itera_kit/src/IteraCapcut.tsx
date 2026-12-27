/** Guide: make a voice in ITERA instead of recording, download it, drop it into CapCut's audio track. Every app screen is the user's own screenshot. */
import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {FPS, T, sec} from './brand';
import {Data, timeline} from './timeline';
import {Sfx, cl, ease, pop, useT} from './LinkWorld';
import {Mic} from './IteraNight';
import {Head, List, Scene, Shot, YEL} from './IteraGuide';
import raw from './itera_capcut.data.json';

const D = raw as unknown as Data; const {order, start: S, at, total} = timeline(D, 0.55, 1.8);
export const ITERACAPCUT_DURATION = sec(total);
const BG = '#0A0A0E', CYAN = '#12D3E0', GO = S.demo - 0.25, END = S.z0 - 0.25;
const SC: Scene[] = [
  {from: S.a0 - 0.2, img: 'editor', part: 1, title: 'Tạo giọng', top: 130, hits: [[at('a0', 'menu'), 30, 156, 60, 60]]},
  {from: at('a0', 'chọn chuyển') - 0.25, img: 'menu', part: 1, title: 'Tạo giọng', top: 290, hits: [[at('a0', 'văn bản'), 26, 545, 547, 78]]},
  {from: S.a1 - 0.15, img: 'editor', part: 1, title: 'Dán lời vào', top: 130, hits: [[at('a1', 'dán lời') + 0.2, 14, 360, 860, 235, 1]]},
  {from: at('a1', 'rồi bấm') - 0.15, img: 'editor', part: 1, title: 'Bấm Tạo giọng nói', top: 1077, hits: [[at('a1', 'tạo giọng'), 486, 1772, 420, 88]]},
  {from: S.b0 - 0.2, img: 'history', part: 2, title: 'Tải giọng về', top: 290, hits: [[at('b0', 'lịch sử'), 228, 312, 175, 88], [at('b0', 'nút tải'), 783, 797, 77, 76], [at('b0', 'tải xuống'), 448, 893, 400, 70]]},
  {from: S.b1 - 0.15, img: 'dialog', part: 2, title: 'Bấm Tải về', top: 500, hits: [[at('b1', 'bấm tải'), 722, 1002, 130, 64]]},
  {from: at('b1', 'nhớ tải') - 0.15, img: 'history', part: 2, title: 'Tải liền nha!', top: 290, hits: [[at('b1', 'nhớ tải') + 0.1, 35, 433, 853, 123, 1]], chips: [{t: '⏰ 24 giờ là xóa', at: at('b1', 'tự xóa'), x: 220, y: 900, w: 580, c: YEL}]},
  {from: S.c0 - 0.2, img: 'timeline', part: 3, title: 'Mở CapCut', top: 1077, hits: [[at('c0', 'âm thanh'), 140, 1805, 110, 100]]},
  {from: S.c1 - 0.15, img: 'library', part: 3, title: 'Vào thư mục', top: 330, hits: [[at('c1', 'thư mục'), 300, 515, 110, 78], [at('c1', 'thiết bị'), 331, 736, 261, 166]]},
  {from: at('c1', 'rồi chọn') - 0.15, img: 'files', part: 3, title: 'Chọn file giọng', top: 150, hits: [[at('c1', 'vừa tải'), 345, 398, 232, 345]]},
  {from: S.c2 - 0.15, img: 'library', part: 3, title: 'Bấm dấu cộng', top: 780, hits: [[at('c2', 'dấu cộng'), 829, 1104, 60, 60]]},
  {from: at('c2', 'vậy là') - 0.2, img: 'result', part: 3, title: 'Gắn xong rồi!', top: 1040, hits: [[at('c2', 'giọng nằm'), 316, 1574, 607, 81, 1]], chips: [{t: '🎙️ Giọng ITERA nè!', at: at('c2', 'ngay dưới'), x: 190, y: 1130, w: 640, c: YEL}]},
];
/** The user's gym clip as a phone-shaped window. */
const Gym: React.FC<{x: number; y: number; w: number; from: number; r?: number; len: number}> = ({x, y, w, from, r = 48, len}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 1.775, borderRadius: r, overflow: 'hidden', background: BG, boxShadow: `0 0 0 8px ${CYAN}, 0 30px 80px rgba(0,0,0,0.7)`}}><Sequence from={sec(from)} durationInFrames={sec(len)} layout="none"><OffthreadVideo muted src={staticFile('itera_capcut/gym.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence></div>;
const Wave: React.FC<{x: number; y: number; w: number; n: number; from: number; to: number; live: boolean}> = ({x, y, w, n, from, to, live}) => { const t = useT(); return <div style={{position: 'absolute', left: x, top: y, width: w, height: 110, borderRadius: 30, background: '#0E4B52', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', boxSizing: 'border-box'}}>{Array.from({length: n}, (_, i) => <div key={i} style={{width: 9, borderRadius: 5, background: (t - from) / (to - from) > i / n ? '#fff' : CYAN, height: 18 + 66 * Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.7 + (live ? t * 7 : 0)))}} />)}</div>; };
const title = (a: string, b: string, y = 160) => <div style={{position: 'absolute', left: 0, width: 1020, top: y, textAlign: 'center', fontWeight: 800, letterSpacing: -3.6, lineHeight: 1.1, color: '#fff', whiteSpace: 'nowrap'}}><div style={{fontSize: 88}}>{a}</div><div style={{fontSize: 100, color: YEL}}>{b}</div></div>;
const Hook = () => { const t = useT(); const out = ease(t, S.a0 - 0.2, S.a0 + 0.15, Easing.in(Easing.cubic)); if (out >= 1) return null; const f = t > S.f0 - 0.2, on = t > S.h1; return <AbsoluteFill style={{transform: `translateX(${-out * 1080}px)`}}>{f ? title('Dùng thử', 'miễn phí nha!') : on ? title('ITERA đọc,', 'CapCut ghép!') : title('Ngại thu âm', 'giọng mình?')}
  <Gym x={90} y={430} w={490} from={0} len={13.9} />
  <div style={{position: 'absolute', left: 630, top: 440, width: 330, transform: `scale(${pop(t, on ? S.h1 : 0.2, 10)})`}}><div style={{position: 'absolute', left: -630, top: -440, width: 1080, height: 1920}}><Mic x={795} y={860} k={0.62} mood={on ? 'groove' : 'tired'} /></div></div>
  {!on && <div style={{position: 'absolute', left: 640, top: 900, width: 310, textAlign: 'center', fontSize: 58, fontWeight: 800, letterSpacing: -2, lineHeight: 1.15, color: '#fff'}}>Thu hoài<br />vẫn vấp 😵</div>}
  {on && !f && <div style={{position: 'absolute', left: 640, top: 900, width: 310, textAlign: 'center', fontSize: 58, fontWeight: 800, letterSpacing: -2, lineHeight: 1.15, color: YEL, transform: `scale(${pop(t, S.h1 + 0.2, 10)})`}}>Để đó<br />tui đọc cho!</div>}
  {f && <div style={{position: 'absolute', left: 625, top: 890, width: 340, borderRadius: 40, background: YEL, color: BG, padding: '26px 18px 32px', boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(t, S.f0, 10)})`}}><div style={{fontSize: 41, fontWeight: 800, letterSpacing: -1.6, lineHeight: 1.1, whiteSpace: 'nowrap'}}>🎁 Credit tặng</div><div style={{marginTop: 12, fontSize: 36, fontWeight: 600, lineHeight: 1.25}}>Cho tài khoản mới. Dùng hết thì mua thêm.</div></div>}</AbsoluteFill>; };
const Play = () => { const t = useT(); if (t < GO || t > END + 0.4) return null; const x = (1 - ease(t, GO, GO + 0.35, Easing.out(Easing.cubic))) * 1080 - ease(t, END, END + 0.35, Easing.out(Easing.cubic)) * 1080; const e = S.demo + D.demo.dur; return <AbsoluteFill style={{transform: `translateX(${x}px)`}}><div style={{position: 'absolute', left: 0, width: 1020, top: 160, textAlign: 'center', fontSize: 84, fontWeight: 800, letterSpacing: -3.4, color: YEL, whiteSpace: 'nowrap'}}>🔊 Giọng ITERA nè!</div>
  <Gym x={235} y={290} w={550} from={GO} len={13.9} /><Wave x={150} y={1200} w={720} n={40} from={S.demo} to={e} live={t > S.demo && t < e} /></AbsoluteFill>; };
const CARDS = [['📝', 'Tạo giọng', 'Dán lời vào ITERA'], ['⬇️', 'Tải về', 'Trong mục Lịch sử'], ['🎬', 'Gắn vào CapCut', 'Âm thanh, rồi Thiết bị']];
const End = () => { const t = useT(); if (t < END) return null; return <AbsoluteFill style={{transform: `translateX(${(1 - ease(t, END, END + 0.35, Easing.out(Easing.cubic))) * 1080}px)`}}>{title('Khỏi thu âm,', 'khỏi ngại giọng!')}<Mic x={510} y={690} k={0.5} mood="groove" /><List cards={CARDS} times={[0, 1, 2].map((i) => S.z0 + i * 0.12)} y={735} /><div style={{position: 'absolute', left: 0, width: 1020, top: 1290, textAlign: 'center', fontSize: 32, fontWeight: 600, color: '#B9B9C6'}}>Giọng đọc AI làm bằng ITERA</div></AbsoluteFill>; };
const CUES = order.flatMap((k) => D[k].cues.map((c) => ({k, c, s: S[k] + c.s})));
const Caption = () => { const t = useT(); const {k, c, s} = CUES.filter((x) => t >= x.s).pop() ?? CUES[0]; const w = D[k].words.filter((x) => x.s >= c.s - 0.01 && x.s < c.e - 0.01);
  return <div style={{position: 'absolute', left: 50, width: 920, top: 1350, textAlign: 'center', textWrap: 'balance', fontSize: 68, fontWeight: 800, letterSpacing: -2, lineHeight: 1.16, WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', transform: `scale(${interpolate(t - s, [0, 0.12], [0.93, 1], cl)})`}}>{w.map((x, i) => <React.Fragment key={i}><span style={{color: t >= S[k] + x.s ? (k === 'demo' ? '#7FF0F7' : YEL) : '#fff'}}>{x.t}</span>{' '}</React.Fragment>)}</div>; };
const POPS = [...SC.flatMap((s) => [...s.hits.filter((q) => !q[5]).map((q) => q[0] + 0.12), ...(s.chips ?? []).map((c) => c.at)]), S.h1, S.f0];
export const IteraCapcut = () => <AbsoluteFill style={{fontFamily: T.sans, background: `radial-gradient(circle at 510px 800px, #0F3A40, ${BG} 1150px)`}}>
  <Hook />{SC.map((_, i) => <Shot key={i} i={i} scenes={SC} end={GO} dir="itera_capcut" />)}<Head scenes={SC} end={GO} steps={['Tạo giọng', 'Tải về', 'Gắn CapCut']} /><Play /><End /><Caption />
  <Audio src={staticFile('getit_fb/music.wav')} loop volume={(n) => { const t = n / FPS; return (t > GO && t < END ? 0.035 : 0.065) * interpolate(t, [total - 1, total], [1, 0], cl); }} />
  {order.map((k) => <Sfx key={k} src={`itera_capcut/${k}.wav`} t={S[k]} v={1} />)}
  {[S.a0, S.b0, S.c0, S.demo, S.z0].map((s) => <Sfx key={s} src="fx/whoosh.wav" t={s - 0.2} v={0.2} />)}{[...new Set(POPS)].map((q) => <Sfx key={q} src="fx/pop.wav" t={q} v={0.28} />)}
</AbsoluteFill>;
